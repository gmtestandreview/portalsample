import { execFileSync } from 'node:child_process';
import { extname, relative, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

import ts from 'typescript';

const BASELINE_PATH = 'quality/bootstrap-ratchet-baseline.json';
const SASS_SHIM = 'ClientApp/src/styles/_bootstrap-import.scss';
const PACKAGE_NAMES = new Set(['bootstrap', 'react-bootstrap']);
const SCANNED_EXTENSIONS = new Set([
  '.cjs',
  '.css',
  '.cts',
  '.js',
  '.jsx',
  '.mdx',
  '.mjs',
  '.mts',
  '.sass',
  '.scss',
  '.ts',
  '.tsx',
]);
const MDX_CODE_LANGUAGES = new Set([
  'js',
  'jsx',
  'javascript',
  'mjs',
  'cjs',
  'ts',
  'tsx',
  'typescript',
  'mts',
  'cts',
]);
const SKIPPED_DIRECTORIES = new Set([
  '.git',
  '.tokensave',
  '.worktrees',
  'coverage',
  'dist',
  'node_modules',
  'reports',
  'storybook-static',
]);
const SCAN_INCLUDE_PATHS = [
  'ClientApp/src/**/*',
  'tests/**/*',
  'scripts/**/*',
  'analysis/**/*',
  '.storybook/**/*',
  '.github/**/*',
  '**/*.mdx',
  ...[...SCANNED_EXTENSIONS].map((extension) => `*.${extension.slice(1)}`),
  'package.json',
];

const IMPORT_GUIDANCE =
  'Use governed NMI components, React Aria, or native HTML/CSS.';
const CLASS_GUIDANCE =
  'Replace Bootstrap utility classes with semantic HTML/CSS and existing NMI Sass theme values.';

const normalizePath = (file) => file.replaceAll('\\', '/').replace(/^\.\//, '');
const isBootstrapSpecifier = (specifier) =>
  [...PACKAGE_NAMES].some(
    (name) => specifier === name || specifier.startsWith(`${name}/`),
  );

export { isBootstrapSpecifier };

const emptySnapshot = () => ({ imports: [], classes: [], errors: [] });
const compareStrings = (left, right) => {
  if (left < right) return -1;
  if (left > right) return 1;
  return 0;
};

const importKey = ({ file, specifier, form }) =>
  `${file}\0${specifier}\0${form}`;

const classKey = ({ file, token }) => `${file}\0${token}`;

const sortImportedNames = (names) => [...new Set(names)].sort();

const sortEntries = (snapshot) => {
  snapshot.imports.sort(
    (left, right) =>
      compareStrings(left.file, right.file) ||
      compareStrings(left.specifier, right.specifier) ||
      compareStrings(left.form, right.form),
  );
  snapshot.classes.sort(
    (left, right) =>
      compareStrings(left.file, right.file) ||
      compareStrings(left.token, right.token),
  );
  return snapshot;
};

const recordImport = (snapshot, entry) => {
  const key = importKey(entry);
  const existing = snapshot.imports.find(
    (candidate) => importKey(candidate) === key,
  );
  if (existing) {
    existing.count += 1;
    existing.importedNames = sortImportedNames([
      ...existing.importedNames,
      ...entry.importedNames,
    ]);
    return;
  }
  snapshot.imports.push({
    ...entry,
    importedNames: sortImportedNames(entry.importedNames),
  });
};

const recordClass = (snapshot, file, token) => {
  const key = classKey({ file, token });
  const existing = snapshot.classes.find(
    (candidate) => classKey(candidate) === key,
  );
  if (existing) {
    existing.count += 1;
    return;
  }
  snapshot.classes.push({ file, token, count: 1 });
};

const stringValue = (node) =>
  node && ts.isStringLiteralLike(node) ? node.text : undefined;

const importClauseNames = (clause) => {
  if (!clause) return [];
  const names = clause.name ? ['default'] : [];
  const bindings = clause.namedBindings;
  if (!bindings) return names;
  if (ts.isNamespaceImport(bindings)) return [...names, '*'];
  return [
    ...names,
    ...bindings.elements.map((element) => {
      const importedName = element.propertyName?.text ?? element.name.text;
      return element.isTypeOnly ? `type:${importedName}` : importedName;
    }),
  ];
};

const exportClauseNames = (clause) => {
  if (!clause || ts.isNamespaceExport(clause)) return ['*'];
  return clause.elements.map(
    (element) => element.propertyName?.text ?? element.name.text,
  );
};

const typeQuerySpecifier = (node) => {
  const argument = node.argument;
  if (!ts.isLiteralTypeNode(argument)) return undefined;
  return stringValue(argument.literal);
};

const requiredNames = (declaration) => {
  if (ts.isIdentifier(declaration.name)) return ['*'];
  return declaration.name.elements.flatMap((element) => {
    if (!ts.isBindingElement(element)) return [];
    if (ts.isIdentifier(element.name)) {
      const property = element.propertyName;
      return [
        property && ts.isIdentifier(property)
          ? property.text
          : element.name.text,
      ];
    }
    return [];
  });
};

const mockCall = (expression) =>
  ts.isPropertyAccessExpression(expression) &&
  ['vi', 'jest'].includes(expression.expression.getText()) &&
  ['mock', 'doMock'].includes(expression.name.text);

const recordCall = (snapshot, file, node) => {
  if (!ts.isCallExpression(node)) return;
  const specifier = stringValue(node.arguments[0]);
  if (!specifier || !isBootstrapSpecifier(specifier)) return;
  if (node.expression.kind === ts.SyntaxKind.ImportKeyword) {
    recordImport(snapshot, {
      file,
      specifier,
      form: 'dynamic-import',
      importedNames: [],
      count: 1,
    });
    return;
  }
  if (ts.isIdentifier(node.expression) && node.expression.text === 'require') {
    const parent = node.parent;
    const names = ts.isVariableDeclaration(parent) ? requiredNames(parent) : [];
    recordImport(snapshot, {
      file,
      specifier,
      form: 'require',
      importedNames: names,
      count: 1,
    });
    return;
  }
  if (mockCall(node.expression)) {
    const library = node.expression.expression.getText();
    recordImport(snapshot, {
      file,
      specifier,
      form: `${library}.mock`,
      importedNames: [],
      count: 1,
    });
  }
};

const recordNode = (snapshot, file, node) => {
  if (ts.isImportDeclaration(node))
    recordImportDeclaration(snapshot, file, node);
  if (ts.isExportDeclaration(node))
    recordExportDeclaration(snapshot, file, node);
  if (ts.isImportTypeNode(node)) recordImportType(snapshot, file, node);
  if (ts.isImportEqualsDeclaration(node))
    recordImportEquals(snapshot, file, node);
  recordCall(snapshot, file, node);
};

const recordImportDeclaration = (snapshot, file, node) => {
  const specifier = stringValue(node.moduleSpecifier);
  if (!specifier || !isBootstrapSpecifier(specifier)) return;
  const form = node.importClause?.isTypeOnly ? 'type-import' : 'static-import';
  recordImport(snapshot, {
    file,
    specifier,
    form,
    importedNames: importClauseNames(node.importClause),
    count: 1,
  });
};

const recordExportDeclaration = (snapshot, file, node) => {
  const specifier = stringValue(node.moduleSpecifier);
  if (!specifier || !isBootstrapSpecifier(specifier)) return;
  const form = node.isTypeOnly ? 'type-re-export' : 're-export';
  recordImport(snapshot, {
    file,
    specifier,
    form,
    importedNames: exportClauseNames(node.exportClause),
    count: 1,
  });
};

const recordImportType = (snapshot, file, node) => {
  const specifier = typeQuerySpecifier(node);
  if (!specifier || !isBootstrapSpecifier(specifier)) return;
  recordImport(snapshot, {
    file,
    specifier,
    form: 'import-type-query',
    importedNames: [],
    count: 1,
  });
};

const recordImportEquals = (snapshot, file, node) => {
  if (!ts.isExternalModuleReference(node.moduleReference)) return;
  const specifier = stringValue(node.moduleReference.expression);
  if (!specifier || !isBootstrapSpecifier(specifier)) return;
  recordImport(snapshot, {
    file,
    specifier,
    form: 'import-equals',
    importedNames: [node.name.text],
    count: 1,
  });
};

const literalTexts = (node) => {
  const texts = [];
  const visit = (current) => {
    if (ts.isStringLiteralLike(current)) texts.push(current.text);
    if (ts.isTemplateLiteralToken(current)) texts.push(current.text);
    ts.forEachChild(current, visit);
  };
  visit(node);
  return texts;
};

const recordClassName = (snapshot, file, node, classNames) => {
  const tokens = literalTexts(node).flatMap((text) => text.split(/\s+/u));
  tokens
    .filter((token) => classNames.has(token))
    .forEach((token) => recordClass(snapshot, file, token));
};

const recordJsxClass = (snapshot, file, node, classNames) => {
  if (!ts.isJsxAttribute(node) || node.name.getText() !== 'className') return;
  if (node.initializer && ts.isStringLiteralLike(node.initializer)) {
    recordClassName(snapshot, file, node.initializer, classNames);
  } else if (
    node.initializer &&
    ts.isJsxExpression(node.initializer) &&
    node.initializer.expression
  ) {
    recordClassName(snapshot, file, node.initializer.expression, classNames);
  }
};

const scriptKind = (file) => {
  const extension = extname(file).toLowerCase();
  if (['.tsx', '.jsx', '.mdx'].includes(extension)) return ts.ScriptKind.TSX;
  if (['.js', '.mjs', '.cjs'].includes(extension)) return ts.ScriptKind.JS;
  return ts.ScriptKind.TS;
};

const scanJavaScript = (
  snapshot,
  file,
  source,
  classNames,
  reportParseErrors = true,
) => {
  const sourceFile = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    scriptKind(file),
  );
  if (reportParseErrors && sourceFile.parseDiagnostics.length) {
    snapshot.errors.push(
      `${file}: TypeScript parser could not read this source file.`,
    );
  }
  const visit = (node) => {
    recordNode(snapshot, file, node);
    recordJsxClass(snapshot, file, node, classNames);
    ts.forEachChild(node, visit);
  };
  visit(sourceFile);
};

const directiveName = (scanner) => {
  scanner.scan();
  return scanner.getTokenValue();
};

const endsSassDirective = (
  file,
  source,
  lastSourceEnd,
  tokenStart,
  continues,
) =>
  extname(file).toLowerCase() === '.sass' &&
  source.slice(lastSourceEnd, tokenStart).includes('\n') &&
  !continues;

const resetSassDirective = (state) => {
  state.activeDirective = undefined;
  state.sourceSeen = false;
  state.importContinues = false;
};

const recordSassSpecifier = (snapshot, file, specifier, state) => {
  if (isBootstrapSpecifier(specifier)) {
    recordImport(snapshot, {
      file,
      specifier,
      form: `sass-${state.activeDirective}`,
      importedNames: [],
      count: 1,
    });
  }
};

const startSassDirective = (scanner, state) => {
  const directive = directiveName(scanner);
  state.activeDirective = ['use', 'forward', 'import'].includes(directive ?? '')
    ? directive
    : undefined;
  state.sourceSeen = false;
  state.importContinues = false;
};

const recordSassToken = (snapshot, file, scanner, state) => {
  if (!state.activeDirective) return;
  recordSassSpecifier(snapshot, file, scanner.getTokenValue(), state);
  state.sourceSeen = true;
  state.lastSourceEnd = scanner.getTextPos();
  state.importContinues = false;
};

const continueSassImport = (state) => {
  if (state.activeDirective === 'import' && state.sourceSeen)
    state.importContinues = true;
};

const scanSassToken = (snapshot, file, source, scanner, state) => {
  const token = scanner.getToken();
  const endsStatement = endsSassDirective(
    file,
    source,
    state.lastSourceEnd,
    scanner.getTokenPos(),
    state.importContinues,
  );
  if (state.activeDirective && state.sourceSeen && endsStatement)
    resetSassDirective(state);
  switch (token) {
    case ts.SyntaxKind.AtToken:
      startSassDirective(scanner, state);
      break;
    case ts.SyntaxKind.StringLiteral:
      recordSassToken(snapshot, file, scanner, state);
      break;
    case ts.SyntaxKind.Comma:
      continueSassImport(state);
      break;
    case ts.SyntaxKind.Semicolon:
      resetSassDirective(state);
      break;
    default:
      break;
  }
};

const scanSass = (snapshot, file, source) => {
  const scanner = ts.createScanner(
    ts.ScriptTarget.Latest,
    false,
    ts.LanguageVariant.Standard,
    source,
  );
  const state = {
    activeDirective: undefined,
    importContinues: false,
    lastSourceEnd: 0,
    sourceSeen: false,
  };
  while (scanner.scan() !== ts.SyntaxKind.EndOfFileToken)
    scanSassToken(snapshot, file, source, scanner, state);
};

const hasModuleSpecifier = (source) => {
  const parsed = ts.createSourceFile(
    'snippet.tsx',
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  return parsed.statements.some(
    (statement) =>
      (ts.isImportDeclaration(statement) ||
        ts.isExportDeclaration(statement)) &&
      Boolean(stringValue(statement.moduleSpecifier)),
  );
};

const scanMdxEsm = (snapshot, file, lines, start, classNames) => {
  const statementLines = [];
  for (const [offset, line] of lines.slice(start).entries()) {
    const index = start + offset;
    if (
      index > start &&
      (!line.trim() || line.startsWith('#') || line.startsWith('```'))
    )
      break;
    statementLines.push(line);
    const statement = statementLines.join('\n');
    if (hasModuleSpecifier(statement)) {
      scanJavaScript(snapshot, file, statement, classNames, false);
      return index;
    }
  }
  return start;
};

const codeFenceLanguage = (line) => {
  const match = line.match(/^\s*(`{3,}|~{3,})\s*([\w-]*)/u);
  return match
    ? { marker: match[1], language: match[2].toLowerCase() }
    : undefined;
};

const scanMdxFence = (snapshot, file, language, source, classNames) => {
  if (!MDX_CODE_LANGUAGES.has(language)) return;
  scanJavaScript(snapshot, file, source, classNames, false);
};

const scanMdx = (snapshot, file, source, classNames) => {
  const lines = source.split(/\r?\n/u);
  let fence;
  let fenceSource = [];
  let esmEnd = -1;
  let index = 0;
  for (const line of lines) {
    index += 1;
    const lineNumber = index - 1;
    if (lineNumber <= esmEnd) continue;
    const candidate = codeFenceLanguage(line);
    if (fence) {
      if (candidate?.marker.startsWith(fence.marker)) {
        scanMdxFence(
          snapshot,
          file,
          fence.language,
          fenceSource.join('\n'),
          classNames,
        );
        fence = undefined;
        fenceSource = [];
      } else {
        fenceSource.push(line);
      }
    } else if (candidate) {
      fence = candidate;
    } else if (/^\s*(?:import|export)\b/u.test(line)) {
      esmEnd = scanMdxEsm(snapshot, file, lines, lineNumber, classNames);
    }
  }
  if (fence)
    scanMdxFence(
      snapshot,
      file,
      fence.language,
      fenceSource.join('\n'),
      classNames,
    );
};

const packageEntries = (snapshot, file, source) => {
  let manifest;
  try {
    manifest = JSON.parse(source);
  } catch {
    snapshot.errors.push(`${file}: package manifest is not valid JSON.`);
    return;
  }
  const dependencySections = [
    manifest.dependencies,
    manifest.devDependencies,
    manifest.optionalDependencies,
    manifest.peerDependencies,
  ];
  for (const section of dependencySections) {
    for (const name of Object.keys(section ?? {})) {
      if (PACKAGE_NAMES.has(name)) {
        recordImport(snapshot, {
          file,
          specifier: name,
          form: 'package-dependency',
          importedNames: [],
          count: 1,
        });
      }
    }
  }
};

export const scanSourceText = (
  filePath,
  source,
  bootstrapClassNames = new Set(),
) => {
  const snapshot = emptySnapshot();
  const file = normalizePath(filePath);
  const extension = extname(file).toLowerCase();
  if (file === 'package.json') packageEntries(snapshot, file, source);
  else if (['.css', '.sass', '.scss'].includes(extension))
    scanSass(snapshot, file, source);
  else if (extension === '.mdx')
    scanMdx(snapshot, file, source, bootstrapClassNames);
  else scanJavaScript(snapshot, file, source, bootstrapClassNames);
  return sortEntries(snapshot);
};

const sameImport = (left, right) =>
  left.count === right.count &&
  left.file === right.file &&
  left.specifier === right.specifier &&
  left.form === right.form &&
  JSON.stringify(left.importedNames) === JSON.stringify(right.importedNames);

const sameClass = (left, right) =>
  left.count === right.count &&
  left.file === right.file &&
  left.token === right.token;

const describeImport = (entry) =>
  `${entry.file} — ${entry.specifier} — imported names: [${entry.importedNames.join(', ')}] (${entry.form})`;

const guidanceForImport = (entry) =>
  entry.form.startsWith('sass-')
    ? 'Use the Bootstrap Sass shim at ClientApp/src/styles/_bootstrap-import.scss only.'
    : IMPORT_GUIDANCE;

const validateSassBoundary = (imports) =>
  imports.flatMap((entry) => {
    if (
      !entry.form.startsWith('sass-') ||
      !isBootstrapSpecifier(entry.specifier)
    )
      return [];
    const allowed =
      entry.file === SASS_SHIM &&
      entry.form === 'sass-import' &&
      entry.specifier === 'bootstrap/scss/bootstrap';
    return allowed
      ? []
      : [
          `Bootstrap Sass reference is outside the approved shim: ${describeImport(entry)}.`,
        ];
  });

const validEntryKeys = (entry, keys) =>
  isRecord(entry) &&
  Object.keys(entry).every((key) => keys.includes(key)) &&
  keys.every((key) => Object.hasOwn(entry, key));

const isRecord = (value) =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

const validSortedUnique = (values) =>
  values.every((value, index) => index === 0 || values[index - 1] < value);

const validImportEntry = (entry) =>
  validEntryKeys(entry, [
    'file',
    'specifier',
    'form',
    'importedNames',
    'count',
  ]) &&
  Array.isArray(entry.importedNames) &&
  validSortedUnique(entry.importedNames) &&
  Number.isInteger(entry.count) &&
  entry.count > 0;

const validClassEntry = (entry) =>
  validEntryKeys(entry, ['file', 'token', 'count']) &&
  Number.isInteger(entry.count) &&
  entry.count > 0;

const entriesSortedAndUnique = (entries, keyForEntry) =>
  validSortedUnique(entries.map(keyForEntry));

export const validateBaselineFormat = (baseline) => {
  if (
    !isRecord(baseline) ||
    baseline.version !== 1 ||
    !Array.isArray(baseline.imports) ||
    !Array.isArray(baseline.classes)
  ) {
    return [
      'Bootstrap ratchet baseline must have version 1 with imports and classes arrays.',
    ];
  }
  if (
    Object.keys(baseline).some(
      (key) => !['version', 'imports', 'classes'].includes(key),
    )
  ) {
    return [
      'Bootstrap ratchet baseline contains an unsupported top-level field.',
    ];
  }
  if (
    !baseline.imports.every(validImportEntry) ||
    !baseline.classes.every(validClassEntry)
  ) {
    return [
      'Bootstrap ratchet entries must use the documented fields and sorted imported names.',
    ];
  }
  if (
    !entriesSortedAndUnique(baseline.imports, importKey) ||
    !entriesSortedAndUnique(baseline.classes, classKey)
  ) {
    return [
      'Bootstrap ratchet baseline entries must be uniquely sorted by file and specifier/token.',
    ];
  }
  return [];
};

const entryMap = (entries, keyForEntry) =>
  new Map(entries.map((entry) => [keyForEntry(entry), entry]));

const validateImportBaseline = (current, baseline) => {
  const currentByKey = entryMap(current.imports, importKey);
  const baselineByKey = entryMap(baseline.imports, importKey);
  const unbaselined = current.imports.flatMap((entry) => {
    const known = baselineByKey.get(importKey(entry));
    if (known && sameImport(entry, known)) return [];
    return [
      `Bootstrap reference does not match baseline: ${describeImport(entry)}. ${guidanceForImport(entry)}`,
    ];
  });
  const stale = baseline.imports.flatMap((entry) => {
    if (currentByKey.has(importKey(entry))) return [];
    return [
      `Stale bootstrap-ratchet entry: ${describeImport(entry)}; delete this entry.`,
    ];
  });
  return [...unbaselined, ...stale];
};

const validateClassBaseline = (current, baseline) => {
  const currentByKey = entryMap(current.classes, classKey);
  const baselineByKey = entryMap(baseline.classes, classKey);
  const unbaselined = current.classes.flatMap((entry) => {
    const known = baselineByKey.get(classKey(entry));
    if (known && sameClass(entry, known)) return [];
    return [
      `Bootstrap utility class is not baselined: ${entry.file} — ${entry.token}. ${CLASS_GUIDANCE}`,
    ];
  });
  const stale = baseline.classes.flatMap((entry) => {
    if (currentByKey.has(classKey(entry))) return [];
    return [
      `Stale bootstrap class-ratchet entry: ${entry.file} — ${entry.token}; delete this entry.`,
    ];
  });
  return [...unbaselined, ...stale];
};

export const validateBaseline = (current, baseline) => [
  ...current.errors,
  ...validateImportBaseline(current, baseline),
  ...validateClassBaseline(current, baseline),
  ...validateSassBoundary(current.imports),
];

const mainImportMap = (main) => entryMap(main.imports, importKey);
const mainClassMap = (main) => entryMap(main.classes, classKey);

const importLooseningErrors = (baseline, main) => {
  const mainEntries = mainImportMap(main);
  return baseline.imports.flatMap((entry) => {
    const original = mainEntries.get(importKey(entry));
    const addedNames = entry.importedNames.filter(
      (name) => !original?.importedNames.includes(name),
    );
    if (!original || addedNames.length || entry.count > original.count) {
      return [
        `Baseline adds a Bootstrap import absent from main: ${describeImport({ ...entry, importedNames: addedNames.length ? addedNames : entry.importedNames })}. ${guidanceForImport(entry)}`,
      ];
    }
    return [];
  });
};

const classLooseningErrors = (baseline, main) => {
  const mainEntries = mainClassMap(main);
  return baseline.classes.flatMap((entry) => {
    const original = mainEntries.get(classKey(entry));
    if (!original || entry.count > original.count) {
      return [
        `Baseline adds a Bootstrap class absent from main: ${entry.file} — ${entry.token}. ${CLASS_GUIDANCE}`,
      ];
    }
    return [];
  });
};

export const validateNoLoosening = (baseline, main) => [
  ...(main.errors ?? []),
  ...importLooseningErrors(baseline, main),
  ...classLooseningErrors(baseline, main),
];

const isScopedPath = (file) => {
  const normalized = normalizePath(file);
  const extension = extname(normalized).toLowerCase();
  const inSourceScope = [
    'ClientApp/src/',
    'tests/',
    'scripts/',
    'analysis/',
    '.storybook/',
    '.github/',
  ].some((prefix) => normalized.startsWith(prefix));
  const rootSource =
    !normalized.includes('/') && SCANNED_EXTENSIONS.has(extension);
  return (
    normalized === 'package.json' ||
    extension === '.mdx' ||
    (inSourceScope && SCANNED_EXTENSIONS.has(extension)) ||
    rootSource
  );
};

const bootstrapClassNames = (root) => {
  const stylesheet = resolve(
    root,
    'node_modules/bootstrap/dist/css/bootstrap.css',
  );
  if (!ts.sys.fileExists(stylesheet)) return new Set();
  const source = ts.sys.readFile(stylesheet) ?? '';
  return new Set(
    [...source.matchAll(/\.([a-zA-Z][\w-]*)/gu)].map((match) => match[1]),
  );
};

const scanFiles = (files, classNames) => {
  const combined = emptySnapshot();
  for (const [file, source] of files) {
    const scanned = scanSourceText(file, source, classNames);
    combined.imports.push(...scanned.imports);
    combined.classes.push(...scanned.classes);
    combined.errors.push(...scanned.errors);
  }
  return sortEntries(combined);
};

const scanWorkspace = (root, classNames) => {
  const excluded = [...SKIPPED_DIRECTORIES].map(
    (directory) => `**/${directory}/**`,
  );
  const files = [
    ...ts.sys.readDirectory(
      root,
      [...SCANNED_EXTENSIONS],
      excluded,
      SCAN_INCLUDE_PATHS,
    ),
    resolve(root, 'package.json'),
  ]
    .map((file) => normalizePath(relative(root, file)))
    .filter(isScopedPath);
  return scanFiles(
    files.map((file) => [file, readSourceFile(resolve(root, file))]),
    classNames,
  );
};

const readSourceFile = (file) => {
  const source = ts.sys.readFile(file);
  if (source === undefined) throw new Error(`Could not read ${file}.`);
  return source;
};

const mainRef = (root) => {
  const refs = ['origin/main', 'main'];
  for (const ref of refs) {
    try {
      execFileSync(gitExecutable(), ['rev-parse', '--verify', '--quiet', ref], {
        cwd: root,
        stdio: 'ignore',
      });
      return ref;
    } catch {
      continue;
    }
  }
  throw new Error(
    'Cannot verify the Bootstrap ratchet against main; fetch the main ref and retry.',
  );
};

const readMainBaseline = (root, ref) => {
  const git = gitExecutable();
  const path = execFileSync(
    git,
    ['ls-tree', '--name-only', ref, '--', BASELINE_PATH],
    { cwd: root, encoding: 'utf8' },
  );
  if (!path.trim()) return undefined;
  return execFileSync(git, ['show', `${ref}:${BASELINE_PATH}`], {
    cwd: root,
    encoding: 'utf8',
  });
};

const gitExecutable = () => {
  const candidates =
    process.platform === 'win32'
      ? [
          'C:/Program Files/Git/cmd/git.exe',
          'C:/Program Files/Git/bin/git.exe',
          'C:/Program Files (x86)/Git/cmd/git.exe',
        ]
      : ['/usr/bin/git', '/bin/git'];
  const executable = candidates.find(ts.sys.fileExists);
  if (!executable)
    throw new Error('Could not find Git in a standard install path.');
  return executable;
};

const baselineJson = (snapshot) =>
  `${JSON.stringify(
    {
      version: 1,
      imports: snapshot.imports,
      classes: snapshot.classes,
    },
    null,
    2,
  )}\n`;

const loadBaseline = (root) =>
  JSON.parse(readSourceFile(resolve(root, BASELINE_PATH)));

const writeBaseline = (root, snapshot) =>
  ts.sys.writeFile(resolve(root, BASELINE_PATH), baselineJson(snapshot));

const reportErrors = (errors) => {
  errors.forEach((error) => process.stderr.write(`${error}\n`));
  return errors.length > 0;
};

const run = () => {
  const root = process.cwd();
  const classNames = bootstrapClassNames(root);
  const current = scanWorkspace(root, classNames);
  if (reportErrors(current.errors)) {
    process.exitCode = 1;
    return;
  }
  if (process.argv.includes('--write-baseline')) {
    writeBaseline(root, current);
    process.stdout.write(
      `Wrote ${current.imports.length} import and ${current.classes.length} class entries.\n`,
    );
    return;
  }
  const baseline = loadBaseline(root);
  const formatErrors = validateBaselineFormat(baseline);
  if (reportErrors(formatErrors)) {
    process.exitCode = 1;
    return;
  }
  const currentErrors = validateBaseline(current, baseline);
  if (reportErrors(currentErrors)) process.exitCode = 1;
  const ref = mainRef(root);
  const mainBaseline = readMainBaseline(root, ref);
  let guardDescription = `${ref} baseline`;
  if (mainBaseline === undefined) {
    guardDescription = `initial inventory; future entries checked against ${ref}`;
    process.stdout.write(
      `Initial Bootstrap ratchet baseline; future baseline changes are checked against ${ref}.\n`,
    );
  } else {
    const main = JSON.parse(mainBaseline);
    const mainFormatErrors = validateBaselineFormat(main);
    if (reportErrors(mainFormatErrors)) {
      process.exitCode = 1;
      return;
    }
    const loosening = validateNoLoosening(baseline, main);
    if (reportErrors(loosening)) process.exitCode = 1;
  }
  if (!process.exitCode) {
    process.stdout.write(
      `Bootstrap ratchet passed: ${current.imports.length} import and ${current.classes.length} class entries; ${guardDescription}.\n`,
    );
  }
};

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  try {
    run();
  } catch (error) {
    process.stderr.write(
      `${error instanceof Error ? error.message : String(error)}\n`,
    );
    process.exitCode = 1;
  }
}
