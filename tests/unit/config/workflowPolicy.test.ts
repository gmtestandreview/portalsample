import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

/**
 * Policy characterization for the PR workflow's test partitioning (Task A1) and
 * for the Node/Actions runtime contracts (Task D3).
 *
 * Each test environment must run as its own job so that one failing partition
 * never hides another's result. The workflow is asserted as text because the
 * contract being protected is the literal workflow shape GitHub reads, not a
 * derived object: an immutable action SHA, an unconditional upload, and a
 * strict missing-file policy all lose their meaning once normalised away.
 * `jobBlock` scopes a text assertion to one job so that a guarantee proved for
 * one job cannot be satisfied by a different job's text.
 */

const workflow = readFileSync('.github/workflows/pr.yml', 'utf8');
const releaseWorkflow = readFileSync('.github/workflows/release.yml', 'utf8');
const claudeWorkflow = readFileSync('.github/workflows/claude.yml', 'utf8');
const dependabot = readFileSync('.github/dependabot.yml', 'utf8');
const chromaticWorkflowPath = '.github/workflows/chromatic.yml';
const chromaticWorkflow = existsSync(chromaticWorkflowPath)
  ? readFileSync(chromaticWorkflowPath, 'utf8')
  : '';
const packageJson = JSON.parse(readFileSync('package.json', 'utf8')) as {
  engines: { node: string };
  devEngines: { runtime: { version: string; onFail: string } };
  scripts: Record<string, string>;
};

const occurrences = (needle: string, haystack: string = workflow): number =>
  haystack.split(needle).length - 1;

const nodeVersions = (contents: string): string[] =>
  [...contents.matchAll(/node-version:\s*["']?([^"'\s]+)["']?/g)].flatMap(
    (match) => (match[1] === undefined ? [] : [match[1]]),
  );

/**
 * Slice one job's YAML out of a workflow. A job identifier is the only key at
 * two-space indent immediately followed by a newline; every key inside a job is
 * indented further.
 *
 * Returns an empty slice for a job that does not exist rather than throwing:
 * describe bodies run at collection time, so a throw here would abort the whole
 * file and hide every other job's result.
 */
const jobBlock = (contents: string, jobId: string): string => {
  const start = contents.indexOf(`\n  ${jobId}:\n`);

  if (start === -1) return '';

  const rest = contents.slice(start + 1);
  const next = rest.slice(1).search(/\n {2}[a-z0-9-]+:\n/);

  return next === -1 ? rest : rest.slice(0, next + 1);
};

/** Extract top-level workflow steps without treating nested run-script lines as steps. */
const stepBlocks = (contents: string): string[] => {
  const lines = contents.split('\n');
  const stepIndent = lines
    .map((line) => /^(\s+)-\s+(?:name|uses|run):/.exec(line)?.[1]?.length)
    .find((indent) => indent !== undefined);

  if (stepIndent === undefined) return [];

  const starts = lines.flatMap((line, index) => {
    const step = line.slice(stepIndent);
    const characterAfterDash = step[1];

    return line.slice(0, stepIndent).trim() === '' &&
      step.startsWith('-') &&
      characterAfterDash?.trim() === ''
      ? [index]
      : [];
  });

  return starts.map((start, index) =>
    lines.slice(start, starts[index + 1] ?? lines.length).join('\n'),
  );
};

const hasAlwaysGuard = (step: string): boolean =>
  step
    .split('\n')
    .some((line) => /^\s*if:\s*always\(\)(?:\s*&&|\s*$)/.test(line));

const withoutComments = (contents: string): string =>
  contents
    .split('\n')
    .filter((line) => !/^\s*#/.test(line))
    .join('\n');

const isWordCharacter = (character: string | undefined): boolean =>
  character !== undefined && /\w/.test(character);

const hasScannerReferenceAfter = (line: string, start: number): boolean => {
  const scannerReference = '@sonar/scan';
  let searchStart = start;

  while (searchStart < line.length) {
    const scannerIndex = line.indexOf(scannerReference, searchStart);

    if (scannerIndex === -1) return false;

    if (!isWordCharacter(line[scannerIndex + scannerReference.length])) {
      return true;
    }

    searchStart = scannerIndex + scannerReference.length;
  }

  return false;
};

const hasNpxScannerInvocation = (line: string): boolean => {
  const npx = 'npx';
  let searchStart = 0;

  while (searchStart < line.length) {
    const npxIndex = line.indexOf(npx, searchStart);

    if (npxIndex === -1) return false;

    if (
      !isWordCharacter(line[npxIndex - 1]) &&
      !isWordCharacter(line[npxIndex + npx.length]) &&
      hasScannerReferenceAfter(line, npxIndex + npx.length)
    ) {
      return true;
    }

    searchStart = npxIndex + npx.length;
  }

  return false;
};

/** Immutable pins, each verified against the upstream tag object (Task D3). */
const CHECKOUT_PIN =
  'actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1';
const SETUP_NODE_PIN =
  'actions/setup-node@949feb2413d6458794dcd2491c4babbbce0c15c1';
const UPLOAD_ARTIFACT_PIN =
  'actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9';
const DOWNLOAD_ARTIFACT_PIN =
  'actions/download-artifact@9000827ccba6bdab643e8b6fd33ac0654aef8333';
const CHROMATIC_ACTION_PIN =
  'chromaui/action@2b75e3340bcec86b4ae38c6a10f14831114e8137';

const testCommands = [
  { name: 'unit', command: 'npm run test:ci:unit' },
  { name: 'storybook', command: 'npm run test:ci:storybook' },
  { name: 'quality', command: 'npm run test:ci:quality' },
];

/**
 * The PR workflow's job identifiers. `vitest` fans out through the retained
 * matrix into the long-running `vitest-*` statuses, while quality-node24 owns
 * the static, fast regression, build, docs, and scoped helper evidence.
 */
const declaredJobs = [
  'detect-changes',
  'quality-node24',
  'vitest',
  'e2e-node24',
  'lower-bound-node24',
  'webapp-testing-python',
];

const evidenceJobs = [
  'quality-node24',
  'vitest',
  'e2e-node24',
  'lower-bound-node24',
];

describe('pR workflow runs each test environment as its own partition', () => {
  it('declares the partition matrix without fail-fast', () => {
    expect.hasAssertions();

    expect(occurrences('fail-fast: false')).toBeGreaterThanOrEqual(1);
  });

  it.each(testCommands)(
    'invokes $command exactly once through the PR gate',
    ({ command }) => {
      expect.hasAssertions();

      expect(occurrences(command)).toBe(1);
    },
  );

  it.each(testCommands)(
    'writes the $name JUnit report to its own path exactly once',
    ({ name }) => {
      expect.hasAssertions();

      expect(occurrences(`reports/vitest/${name}-junit.xml`)).toBe(1);
    },
  );

  it.each([
    ['pull request', workflow],
    ['release', releaseWorkflow],
  ])(
    'no longer runs the monolithic aggregate in the %s workflow',
    (_name, contents) => {
      expect.hasAssertions();

      expect(contents).not.toMatch(/run: npm run test:ci\s*$/m);
      expect(contents).not.toContain('npm run test:ci\n');
    },
  );

  it('does not route CI coverage through the aggregate root config', () => {
    expect.hasAssertions();

    expect(workflow).not.toContain('reports/vitest/junit.xml');
  });
});

describe('the PR workflow keeps slow surfaces independently named', () => {
  it.each(declaredJobs)('declares the %s job', (jobId) => {
    expect.hasAssertions();

    expect(workflow).toContain(`\n  ${jobId}:\n`);
  });

  it('renders the long-running vitest statuses from the retained matrix', () => {
    expect.hasAssertions();

    expect(jobBlock(workflow, 'vitest')).toContain(
      'name: vitest-${{ matrix.partition.name }}',
    );
    expect(jobBlock(workflow, 'vitest')).not.toContain(
      'npm run test:ci:quality',
    );
  });

  it.each([
    'static-quality-node24',
    'build-node24',
    'agent-tooling',
    'date-timezone',
    'static-quality',
    'test-partition',
    'build',
    'dependency-security-node24',
    'dependency-security-node20',
    'lower-bound-node22',
  ])('retains no superseded %s identifier', (jobId) => {
    expect.hasAssertions();

    expect(workflow).not.toContain(`\n  ${jobId}:\n`);
  });

  it('gives every job an explicit timeout', () => {
    expect.hasAssertions();

    expect(occurrences('timeout-minutes:')).toBe(declaredJobs.length);
  });

  it('pipes step output through a shell that fails on a broken pipe', () => {
    // GitHub's default runner shell is `bash -e`, which has no pipefail; an
    // explicit `shell: bash` restores it so `| tee` cannot mask a failure.
    expect.hasAssertions();

    expect(workflow).toContain('shell: bash');
  });
});

describe('a new push supersedes the in-flight PR run', () => {
  it('scopes a cancel-in-progress concurrency group to the ref', () => {
    expect.hasAssertions();

    expect(workflow).toContain(
      'group: ${{ github.workflow }}-${{ github.ref }}',
    );
    expect(workflow).toContain('cancel-in-progress: true');
  });
});

describe('path-gated jobs stay off the critical path until their tree changes', () => {
  const detect = jobBlock(workflow, 'detect-changes');
  const quality = jobBlock(workflow, 'quality-node24');

  it("classifies the PR's changed files against the merge base", () => {
    expect.hasAssertions();

    expect(detect).toContain('fetch-depth: 0');
    expect(detect).toContain(
      'git diff --name-only "${{ github.event.pull_request.base.sha }}" HEAD',
    );
  });

  it('exposes one boolean output per gated job', () => {
    expect.hasAssertions();

    expect(detect).toContain(
      'agent-tooling: ${{ steps.scope.outputs.agent-tooling }}',
    );
    expect(detect).toContain(
      'date-logic: ${{ steps.scope.outputs.date-logic }}',
    );
    expect(detect).toContain('deps: ${{ steps.scope.outputs.deps }}');
  });

  it('runs the agent-orchestration checks only when their trees change', () => {
    expect.hasAssertions();

    expect(quality).toContain('needs: detect-changes');
    expect(quality).toContain(
      "needs.detect-changes.outputs.agent-tooling == 'true'",
    );
    expect(quality).toContain('python3 tests/hooks/test_pre_tool_use.py');
    expect(quality).toContain('python3 tests/hooks/test_watcher_pid.py');
  });

  it('does not create skipped helper statuses for scoped checks', () => {
    expect.hasAssertions();

    expect(workflow).not.toContain('\n  agent-tooling:\n');
    expect(workflow).not.toContain('\n  date-timezone:\n');
  });

  it('keeps the classifier and consolidated quality job bounded', () => {
    expect.hasAssertions();

    expect(detect).toContain('timeout-minutes:');
    expect(quality).toContain('timeout-minutes:');
  });
});

describe('workflows pin every action to an immutable commit', () => {
  const nodeWorkflows = [
    ['pull request', workflow],
    ['release', releaseWorkflow],
    ['Chromatic', chromaticWorkflow],
  ] as const;
  const allWorkflows = [...nodeWorkflows, ['Claude', claudeWorkflow]] as const;
  const pinnedActionWorkflows = allWorkflows;

  it.each(pinnedActionWorkflows)(
    'pins checkout in the %s workflow',
    (_name, contents) => {
      expect.hasAssertions();

      expect(contents).toContain(`uses: ${CHECKOUT_PIN} # v7`);
    },
  );

  it.each(nodeWorkflows)(
    'pins setup-node in the %s workflow',
    (_name, contents) => {
      expect.hasAssertions();

      expect(contents).toContain(`uses: ${SETUP_NODE_PIN} # v7`);
    },
  );

  it.each(pinnedActionWorkflows)(
    'pins every remote action in the %s workflow to a full commit SHA',
    (_name, contents) => {
      expect.hasAssertions();

      const actionRefs = [
        ...contents.matchAll(/uses:\s*[^\s#]+@([^\s#]+)/g),
      ].flatMap((match) => (match[1] === undefined ? [] : [match[1]]));

      expect(actionRefs.length).toBeGreaterThan(0);
      expect(
        actionRefs.every((reference) => /^[0-9a-f]{40}$/.test(reference)),
      ).toBe(true);
    },
  );

  it('keeps explicit npm cache ownership on every setup-node', () => {
    // setup-node v7 auto-detects a package manager; the explicit input keeps
    // cache ownership where A1 put it rather than letting the major change it.
    expect.hasAssertions();

    expect(occurrences(`uses: ${SETUP_NODE_PIN}`)).toBe(
      occurrences("cache: 'npm'"),
    );
  });
});

describe('every partition reports its evidence unconditionally', () => {
  const artifactUploads = stepBlocks(workflow).filter((step) =>
    step.includes(`uses: ${UPLOAD_ARTIFACT_PIN}`),
  );
  // Report paths identify the artifacts covered by this evidence policy. An
  // unrelated diagnostic artifact can therefore choose its own metadata.
  const evidenceUploads = artifactUploads.filter((step) =>
    step.includes('reports/'),
  );

  it('pins upload-artifact to an immutable commit rather than a floating tag', () => {
    expect.hasAssertions();

    expect(artifactUploads.length).toBeGreaterThanOrEqual(2);
    expect(
      artifactUploads.every((step) =>
        step.includes(`uses: ${UPLOAD_ARTIFACT_PIN}`),
      ),
    ).toBe(true);
    expect(workflow).not.toMatch(/actions\/upload-artifact@v\d/);
  });

  it('uploads evidence even when the partition failed', () => {
    expect.hasAssertions();

    expect(evidenceUploads.length).toBeGreaterThan(0);
    expect(evidenceUploads.every(hasAlwaysGuard)).toBe(true);
  });

  it('fails the job when an expected artifact is missing', () => {
    expect.hasAssertions();

    expect(
      evidenceUploads.every((step) =>
        /if-no-files-found:\s*error\b/.test(step),
      ),
    ).toBe(true);
  });

  it('retains evidence for 14 days', () => {
    expect.hasAssertions();

    expect(
      evidenceUploads.every((step) => /retention-days:\s*14\b/.test(step)),
    ).toBe(true);
  });

  it('uploads the matrix report and unit coverage as separate evidence', () => {
    expect.hasAssertions();

    expect(workflow).toContain('${{ matrix.partition.report }}');
    expect(workflow).toContain('reports/coverage/unit');
  });

  it.each(evidenceJobs)('uploads evidence from the %s job', (jobId) => {
    expect.hasAssertions();

    expect(jobBlock(workflow, jobId)).toContain(`uses: ${UPLOAD_ARTIFACT_PIN}`);
  });
});

describe('the scoped date-timezone step re-runs the focused date suite off UTC', () => {
  const block = jobBlock(workflow, 'quality-node24');

  it('runs under Australia/Sydney, set through step env', () => {
    // vitest-unit already exercises these files in the runner's default zone
    // (UTC). This leg adds the "east of UTC, date already rolled over" edge for
    // dateOnly.ts's deliberate local/UTC split - one zone, not a matrix, and set
    // through job env rather than a shell-specific script.
    expect.hasAssertions();

    expect(block).toContain('TZ: Australia/Sydney');
    expect(block).not.toContain('matrix');
    expect(packageJson.scripts).not.toHaveProperty('test:tz');
  });

  it('is path-gated, not run on every PR', () => {
    expect.hasAssertions();

    expect(block).toContain('needs: detect-changes');
    expect(block).toContain(
      "needs.detect-changes.outputs.date-logic == 'true'",
    );
  });

  it('writes a single JUnit report for the Sydney run', () => {
    expect.hasAssertions();

    expect(block).toContain(
      '--outputFile.junit=reports/vitest/date-sydney-junit.xml',
    );
  });

  it('runs the focused date files rather than the whole unit partition', () => {
    expect.hasAssertions();

    expect(block).toContain(
      'tests/unit/components/inputs/datePickerWrapper.test.tsx',
    );
    expect(block).toContain('tests/unit/routes/requestForQuote/props.test.ts');
    expect(block).toContain(
      'tests/unit/routes/requestForQuote/validation.test.ts',
    );
    expect(block).toContain('tests/unit/utils/dateOnly.test.ts');
    expect(block).not.toContain('npm run test:ci:unit');
  });
});

describe('the e2e job runs the full Playwright contract', () => {
  const block = jobBlock(workflow, 'e2e-node24');

  it('runs the aggregate e2e script', () => {
    expect.hasAssertions();

    expect(block).toContain('npm run test:e2e');
  });

  it('covers both the app and Storybook projects through that script', () => {
    expect.hasAssertions();

    expect(packageJson.scripts['test:e2e:browser']).toBe(
      'npm run test:e2e:app && npm run build-storybook && npm run test:e2e:storybook',
    );
    expect(packageJson.scripts['test:e2e']).toBe(
      'npm run test:e2e:browser && npm run test:storybook:coverage',
    );
    expect(packageJson.scripts['test:e2e']).not.toContain('storybook:closure');
  });

  it('installs Chromium, which a fresh runner does not provide', () => {
    expect.hasAssertions();

    expect(block).toContain('playwright install --with-deps chromium');
  });

  it('uploads the HTML report, traces, and screenshots', () => {
    expect.hasAssertions();

    expect(block).toContain('reports/playwright');
    expect(block).toContain('reports/test-results');
  });
});

describe('the lower-bound job proves the declared Node floor', () => {
  const block = jobBlock(workflow, 'lower-bound-node24');

  it('runs only when dependency or workflow files change', () => {
    // The floor-install result is a property of the dependency tree and the CI
    // install path, not the app source, so it is path-gated rather than run on
    // every PR.
    expect.hasAssertions();

    expect(block).toContain('needs: detect-changes');
    expect(block).toContain("if: needs.detect-changes.outputs.deps == 'true'");
  });

  it('installs on the exact floor rather than the latest 24', () => {
    expect.hasAssertions();

    expect(block).toContain("node-version: '24.21.0'");
  });

  it('refuses to silently resolve a conflicting peer', () => {
    expect.hasAssertions();

    expect(block).toContain('ci --strict-peer-deps');
  });

  it('runs the policy tests and app build at the Node floor', () => {
    expect.hasAssertions();

    expect(block).toContain('tests/unit/config/dependencySecurity.test.ts');
    expect(block).toContain('tests/unit/security/dompurify.regression.test.ts');
    expect(block).toContain('tests/unit/runtime/trustedtypes.test.ts');
    expect(block).toContain('npm run build');
  });

  it('keeps shared static checks in quality-node24', () => {
    expect.hasAssertions();

    const quality = jobBlock(workflow, 'quality-node24');

    expect(quality).toContain('npm run format:check');
    expect(quality).toContain('npm run type-check');
    expect(quality).toContain('npm run lint');
    expect(quality).toContain('npm run lint:mdx');
  });

  it('omits shared static checks from the lower-bound job', () => {
    expect.hasAssertions();

    expect(block).not.toContain('npm run format:check');
    expect(block).not.toContain('npm run type-check');
    expect(block).not.toContain('npm run lint');
    expect(block).not.toContain('npm run lint:mdx');
  });

  it('keeps browser suites out of the floor job', () => {
    expect.hasAssertions();

    expect(block).not.toContain('playwright install');
  });
});

describe('the sonarcloud job analyses what SonarCloud actually needs', () => {
  // Lives in release.yml, not pr.yml: pull_request withholds secrets
  // (including SONAR_TOKEN) from fork-originated runs, which is how this
  // repo's PRs are treated, so the scan runs on push: main instead.
  const block = jobBlock(releaseWorkflow, 'sonarcloud');

  const sonarCloudChecks = [
    {
      name: 'checks out full history so blame can attribute new code',
      verify: () => {
        // SonarCloud decides what counts as new code from SCM blame dates. A
        // shallow clone leaves it no history to read, so the new-code period -
        // and every quality gate condition built on it - becomes meaningless.
        expect(block).toContain('fetch-depth: 0');
      },
    },
    {
      name: "reuses the unit partition's coverage instead of re-running the suite",
      verify: () => {
        // Each test environment runs exactly once, through the matrix. Re-running
        // the unit suite here would duplicate several minutes per PR and could
        // report a different result than the partition that owns that status.
        expect(block).toContain(`uses: ${DOWNLOAD_ARTIFACT_PIN}`);
        expect(block).toContain('release-unit-coverage');
        expect(block).not.toContain('npm run test:ci:unit');
      },
    },
    {
      name: 'restores coverage before the scan rather than scanning bare',
      verify: () => {
        const download = block.indexOf(DOWNLOAD_ARTIFACT_PIN);
        const scan = block.indexOf('uses: SonarSource/sonarqube-scan-action@');

        expect(download).toBeGreaterThan(-1);
        expect(scan).toBeGreaterThan(download);
      },
    },
  ] as const;

  it.each(sonarCloudChecks)('$name', ({ verify }) => {
    expect.hasAssertions();

    verify();
  });

  it('waits for the partition that produces the coverage it consumes', () => {
    expect.hasAssertions();

    expect(block).toContain('needs: quality-gate');
  });

  it('uploads its evidence via the shared upload-artifact pin', () => {
    expect.hasAssertions();

    expect(block).toContain(`uses: ${UPLOAD_ARTIFACT_PIN}`);
  });

  it('uses the official scanner action at the intended immutable commit', () => {
    expect.hasAssertions();

    const scannerReferences = block.split('\n').flatMap((line) => {
      const reference =
        /^\s*uses:\s*SonarSource\/sonarqube-scan-action@([^\s#]+)/.exec(
          line,
        )?.[1];
      return reference === undefined ? [] : [reference];
    });

    expect(scannerReferences.length).toBeGreaterThan(0);
    expect(scannerReferences).toStrictEqual([
      '59202af334b4ba7b5db01b701b8e79f8b3bef0f4',
    ]);
    expect(
      scannerReferences.every((reference) => /^[0-9a-f]{40}$/.test(reference)),
    ).toBe(true);
  });

  it('does not execute the scanner through runtime npm resolution', () => {
    expect.hasAssertions();

    const scannerRunSteps = stepBlocks(block).filter((step) =>
      (() => {
        const lines = withoutComments(step).split('\n');

        return (
          lines.some((line) => line.trimStart().startsWith('run:')) &&
          lines.some(hasNpxScannerInvocation)
        );
      })(),
    );

    expect(scannerRunSteps).toStrictEqual([]);
  });

  it('authenticates from a secret, never an inline token', () => {
    expect.hasAssertions();

    expect(block).toContain('SONAR_TOKEN: ${{ secrets.SONAR_TOKEN }}');
    expect(block).not.toMatch(/sonar\.token=/);
  });

  it('waits for the quality gate so a red gate fails the build', () => {
    // Without this the scanner uploads and exits 0 whatever the verdict, and
    // the gate can never block a merge.
    expect.hasAssertions();

    expect(block).toContain('sonar.qualitygate.wait=true');
  });
});

describe('no partition may mask a failure', () => {
  it('never uses continue-on-error', () => {
    expect.hasAssertions();

    expect(workflow).not.toContain('continue-on-error');
    expect(releaseWorkflow).not.toContain('continue-on-error');
  });

  it('keeps the Chromium install that a fresh runner requires', () => {
    expect.hasAssertions();

    expect(workflow).toContain('playwright install');
  });

  it('provisions npm through corepack, not an npx-installed copy', () => {
    // `npx --yes npm@X` fetches npm at CI time and runs its lifecycle scripts -
    // for the sonarcloud job, in a step that holds SONAR_TOKEN. corepack
    // resolves the version from package.json's packageManager field instead, and
    // must not stall on its download prompt in CI.
    expect.hasAssertions();

    for (const contents of [workflow, releaseWorkflow]) {
      expect(contents).not.toMatch(/npx\s+--yes\s+npm@/);
      expect(contents).toContain('run: corepack enable');
      expect(contents).toContain("COREPACK_ENABLE_DOWNLOAD_PROMPT: '0'");
    }

    // One corepack activation per PR job that installs dependencies.
    expect(occurrences('run: corepack enable')).toBe(4);
  });

  it('invokes the installed Playwright binary directly, not via npx', () => {
    expect.hasAssertions();

    for (const contents of [workflow, releaseWorkflow]) {
      expect(contents).not.toContain('npx playwright');
      expect(contents).toContain(
        './node_modules/.bin/playwright install --with-deps chromium',
      );
    }
  });

  it('preserves the Rolldown optional-binding workaround', () => {
    // Deduplicated from seven inline copies into a local composite action. Every
    // job that installs dependencies calls it, and the action still
    // force-reinstalls the exact binding the lockfile pins.
    expect.hasAssertions();

    const action = readFileSync(
      '.github/actions/verify-rolldown-binding/action.yml',
      'utf8',
    );

    expect(workflow).toContain(
      'uses: ./.github/actions/verify-rolldown-binding',
    );
    expect(releaseWorkflow).toContain(
      'uses: ./.github/actions/verify-rolldown-binding',
    );
    expect(action).toContain('@rolldown/binding-linux-x64-gnu');
    expect(action).toContain('--no-save --force');
    expect(action).not.toContain('npx');
  });
});

describe('storybook documentation is a CI quality gate', () => {
  it.each([
    ['pull request', workflow],
    ['release', releaseWorkflow],
  ])('verifies docs structure in the %s workflow', (_name, contents) => {
    expect.hasAssertions();

    expect(contents).toContain('npm run storybook:verify:docs');
  });

  it.each([
    ['pull request', workflow],
    ['release', releaseWorkflow],
  ])('runs Storybook BDD in the %s workflow', (_name, contents) => {
    expect.hasAssertions();

    expect(contents).toContain('npm run test:e2e');
  });
});

describe("cI uses the repository's enforced Node runtime", () => {
  it('keeps engines and devEngines on the same Node 24 floor', () => {
    expect.hasAssertions();

    expect(packageJson.engines.node).toBe('>=24.21.0');
    expect(packageJson.devEngines.runtime.version).toBe('>=24.21.0');
    expect(packageJson.devEngines.runtime.onFail).toBe('error');
  });

  it.each([
    ['pull request', workflow],
    ['release', releaseWorkflow],
  ])('runs every %s job on Node 24', (_name, contents) => {
    expect.hasAssertions();

    const configuredVersions = nodeVersions(contents);

    expect(configuredVersions.length).toBeGreaterThan(0);
    expect(
      configuredVersions.every((version) => /^24(?:\.|$)/.test(version)),
    ).toBe(true);
  });

  it.each([
    ['pull request', workflow],
    ['release', releaseWorkflow],
  ])(
    'retains no retired Node 20 runtime in the %s workflow',
    (_name, contents) => {
      expect.hasAssertions();

      expect(contents).not.toMatch(/node-version:\s*["']?20/);
      expect(contents).not.toContain('node20');
      expect(contents).not.toContain('20.19');
    },
  );
});

describe('cI is explicitly migrated ahead of the Ubuntu 26 latest rollover', () => {
  const workflows = [
    ['pull request', workflow],
    ['release', releaseWorkflow],
    ['Chromatic', chromaticWorkflow],
    ['Claude', claudeWorkflow],
  ] as const;

  it.each(workflows)('pins %s jobs to Ubuntu 26.04', (_name, contents) => {
    expect.hasAssertions();

    expect(contents).toContain('runs-on: ubuntu-26.04');
    expect(contents).not.toContain('runs-on: ubuntu-latest');
  });
});

describe('dependabot owns the lint cohort as one reviewable group', () => {
  it('keeps the weekly GitHub Actions ecosystem entry', () => {
    expect.hasAssertions();

    expect(dependabot).toContain('package-ecosystem: github-actions');
  });

  it('groups the whole ESLint family into a single pull request', () => {
    expect.hasAssertions();

    expect(dependabot).toContain('eslint-family:');

    for (const pattern of [
      "'eslint'",
      "'@eslint/js'",
      "'typescript-eslint'",
      "'@eslint-react/*'",
      "'eslint-plugin-react-hooks'",
      "'@stylistic/*'",
      "'globals'",
    ]) {
      expect(dependabot).toContain(pattern);
    }
  });

  it('keeps npm major upgrades review-only', () => {
    expect.hasAssertions();

    expect(dependabot).toContain("'version-update:semver-major'");
  });
});

describe('chromatic publishing reports asynchronously through GitHub', () => {
  it('publishes every pushed branch with complete Git history', () => {
    expect.hasAssertions();

    expect(chromaticWorkflow).toContain('push:');
    expect(chromaticWorkflow).toContain('fetch-depth: 0');
  });

  it("uses the repository's enforced Node 24 runtime", () => {
    expect.hasAssertions();

    expect(nodeVersions(chromaticWorkflow)).toStrictEqual(['24.21.0']);
  });

  it('provisions npm through corepack before installing dependencies', () => {
    expect.hasAssertions();

    const corepack = chromaticWorkflow.indexOf('run: corepack enable');
    const install = chromaticWorkflow.indexOf('run: npm ci');

    expect(chromaticWorkflow).toContain("COREPACK_ENABLE_DOWNLOAD_PROMPT: '0'");
    expect(corepack).toBeGreaterThan(-1);
    expect(install).toBeGreaterThan(corepack);
  });

  it('pins the Chromatic action and reads its protected repository secret', () => {
    expect.hasAssertions();

    expect(chromaticWorkflow).toContain(`uses: ${CHROMATIC_ACTION_PIN}`);
    expect(chromaticWorkflow).toContain(
      'projectToken: ${{ secrets.CHROMATIC_PROJECT_TOKEN }}',
    );
    expect(chromaticWorkflow).not.toMatch(/chpt_[a-zA-Z0-9]+/);
  });

  it('exits after upload instead of waiting for cloud test results', () => {
    expect.hasAssertions();

    expect(chromaticWorkflow).toContain('exitOnceUploaded: true');
  });
});
