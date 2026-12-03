import path from 'node:path';
import { describe, expect, it } from 'vitest';

import { readTextFileSync } from '../../helpers/safeTestFilesystem';

const repositoryRoot = path.resolve(__dirname, '../../..');
const stylesDirectory = path.join(repositoryRoot, 'ClientApp/src/styles');
const MINIMUM_TEXT_CONTRAST = 4.5;
const BANNER_SELECTOR = '.default-banner-background';
const HEX_PATTERN = /^#[0-9a-f]{6}$/i;
const MAX_ALIAS_DEPTH = 5;

/** Text tokens that render on top of the banner (title, breadcrumbs, tabs). */
const BANNER_TEXT_TOKENS = [
  'nmi-blue',
  'body-color',
  'text-muted',
  'breadcrumb-active-color',
] as const;

const readStyles = (fileName: string) =>
  readTextFileSync(path.join(stylesDirectory, fileName), repositoryRoot);

const tokenValues = new Map(
  [...readStyles('_variables.scss').matchAll(/^\$([\w-]+): ([^\s;]+)/gm)].map(
    (match) => [match[1] ?? '', match[2] ?? ''] as const,
  ),
);
const layoutSource = readStyles('_layout.scss');

const resolveToken = (token: string, depth = 0): string => {
  const value = tokenValues.get(token);

  if (value === undefined || depth > MAX_ALIAS_DEPTH) {
    throw new Error(`Cannot resolve SCSS token $${token}`);
  }

  return value.startsWith('$')
    ? resolveToken(value.slice(1), depth + 1)
    : value;
};

/** Walks a SCSS rule and returns the text at each brace depth in one pass. */
const splitByDepth = (block: string) => {
  const ownText: string[] = [];
  let depth = 0;

  for (const character of block) {
    depth += character === '{' ? 1 : 0;
    ownText.push(depth === 1 ? character : '');
    depth -= character === '}' ? 1 : 0;
  }

  return ownText.join('');
};

const readBalancedBlock = (source: string, selector: string) => {
  const start = source.indexOf(`${selector} {`);
  let depth = 0;

  for (let index = start; index < source.length; index++) {
    const character = source.charAt(index);

    depth += character === '{' ? 1 : 0;
    depth -= character === '}' ? 1 : 0;

    if (depth === 0 && character === '}') {
      return source.slice(start, index + 1);
    }
  }

  throw new Error(`Unbalanced block for ${selector}`);
};

const toLinearChannel = (channel: number) =>
  channel <= 0.039_28 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;

const relativeLuminance = (hex: string) => {
  const [red = 0, green = 0, blue = 0] = [1, 3, 5].map((offset) =>
    toLinearChannel(Number.parseInt(hex.slice(offset, offset + 2), 16) / 255),
  );

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

const contrastRatio = (foreground: string, background: string) => {
  const [lighter = 0, darker = 0] = [foreground, background]
    .map((hex) => relativeLuminance(hex))
    .sort((first, second) => second - first);

  return (lighter + 0.05) / (darker + 0.05);
};

const bannerBlock = readBalancedBlock(layoutSource, BANNER_SELECTOR);
const gradientStopTokens = [
  ...new Set(
    [...bannerBlock.matchAll(/\$(nmi-gray-\d+)/g)].map(
      (match) => match[1] ?? '',
    ),
  ),
];

describe('default banner contrast guard', () => {
  it('keeps the gradient off the banner element so axe reads a solid colour', () => {
    expect.hasAssertions();

    // Depth 1 is the banner rule itself; nested rules sit at depth 2 or more.
    const ownDeclarations = splitByDepth(bannerBlock);

    expect(ownDeclarations).toMatch(/background-color:\s*\$nmi-gray-100/);
    expect(ownDeclarations).not.toMatch(/gradient/);
    expect(bannerBlock).toMatch(/&::before\s*\{[^}]*linear-gradient/);
  });

  it('resolves every gradient stop to a hex colour', () => {
    expect.hasAssertions();
    expect(gradientStopTokens.length).toBeGreaterThan(1);

    for (const token of gradientStopTokens) {
      expect(resolveToken(token)).toMatch(HEX_PATTERN);
    }
  });

  describe.each(BANNER_TEXT_TOKENS)('text token $%s', (textToken) => {
    it.each(gradientStopTokens)(
      `meets ${MINIMUM_TEXT_CONTRAST}:1 on gradient stop $%s`,
      (stopToken) => {
        expect.hasAssertions();

        const ratio = contrastRatio(
          resolveToken(textToken),
          resolveToken(stopToken),
        );

        expect(ratio).toBeGreaterThanOrEqual(MINIMUM_TEXT_CONTRAST);
      },
    );
  });
});
