export interface ImportEntry {
  file: string;
  specifier: string;
  form: string;
  importedNames: string[];
  count: number;
}

export interface ClassEntry {
  file: string;
  token: string;
  count: number;
}

export interface RatchetSnapshot {
  imports: ImportEntry[];
  classes: ClassEntry[];
  errors?: string[];
}

export function isBootstrapSpecifier(specifier: string): boolean;
export function scanSourceText(
  file: string,
  source: string,
  bootstrapClassNames?: Set<string>,
): RatchetSnapshot;
export function validateBaseline(
  current: RatchetSnapshot,
  baseline: RatchetSnapshot,
): string[];
export function validateBaselineFormat(baseline: unknown): string[];
export function validateNoLoosening(
  baseline: RatchetSnapshot,
  main: RatchetSnapshot,
): string[];
