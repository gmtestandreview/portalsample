import preview from '../../.storybook/preview';
import { expect } from 'storybook/test';
import { TrustedTypes } from './trustedtypes';

type PolicyOptions = NonNullable<
  Parameters<TrustedTypePolicyFactory['createPolicy']>[1]
>;

const replaceTrustedTypes = (factory: unknown) => {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'trustedTypes');
  Object.defineProperty(globalThis, 'trustedTypes', {
    configurable: true,
    value: factory,
  });
  return () => {
    if (original) Object.defineProperty(globalThis, 'trustedTypes', original);
    else Reflect.deleteProperty(globalThis, 'trustedTypes');
  };
};

const TrustedTypesHarness = () => (
  <output>Trusted Types policy initialization completed.</output>
);

const meta = preview.meta({ component: TrustedTypesHarness });

export const InitializesTrustedTypesPolicy = meta.story({
  play: async ({ canvas }) => {
    TrustedTypes.createTrustedTypePolicy();
    await expect(
      canvas.getByText('Trusted Types policy initialization completed.'),
    ).toBeVisible();
  },
});

export const SanitizesTrustedValues = meta.story({
  play: async () => {
    let options: PolicyOptions | undefined;
    const restore = replaceTrustedTypes({
      createPolicy: (_name: string, policyOptions: PolicyOptions) => {
        options = policyOptions;
        return {} as TrustedTypePolicy;
      },
    });
    try {
      TrustedTypes.createTrustedTypePolicy();
      const policy = options;
      const createHTML = policy?.createHTML;
      const createScriptURL = policy?.createScriptURL;
      const createScript = policy?.createScript;
      if (!createHTML || !createScriptURL || !createScript) {
        throw new Error('Expected all Trusted Types policy callbacks.');
      }
      await expect(createHTML('<img src=x onerror=alert(1)>')).not.toContain(
        'onerror',
      );
      await expect(createScriptURL('https://measurement.gov.au/policy')).toBe(
        'https://measurement.gov.au/policy',
      );
      await expect(() => createScript('inline code')).toThrow(
        'Inline script creation is not allowed by the NMI TrustedTypes policy.',
      );
    } finally {
      restore();
    }
  },
});

export const SkipsPolicyWhenTrustedTypesIsUnavailable = meta.story({
  play: async () => {
    const restore = replaceTrustedTypes(undefined);
    try {
      await expect(() => {
        TrustedTypes.createTrustedTypePolicy();
      }).not.toThrow();
    } finally {
      restore();
    }
  },
});
