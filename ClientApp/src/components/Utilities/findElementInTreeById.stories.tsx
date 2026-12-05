import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import findElementInTreeById from './findElementInTreeById';

const TreeLookupHarness = () => (
  <output>Tree lookup cases are checked in play.</output>
);

const meta = preview.meta({
  component: TreeLookupHarness,
  tags: ['!autodocs'],
});

export const FindsAncestorsAndHandlesMissingNodes = meta.story({
  play: async ({ canvas }) => {
    const root = document.createElement('div');
    const branch = document.createElement('section');
    const target = document.createElement('button');
    root.id = 'root';
    root.append(branch);
    branch.append(target);
    target.id = 'target';

    await expect(findElementInTreeById(target, 'target')).toBe(true);
    await expect(findElementInTreeById(target, 'root')).toBe(true);
    await expect(findElementInTreeById(target, 'missing')).toBe(false);
    await expect(findElementInTreeById(null, 'target')).toBe(false);
    await expect(
      canvas.getByText('Tree lookup cases are checked in play.'),
    ).toBeVisible();
  },
});
