import preview from '../../../../.storybook/preview';
import { expect } from 'storybook/test';
import { useState } from 'react';
import { getIn, isObject, setIn } from './formPath';

type PathScenario =
  | {
      operation: 'get';
      path: string | string[];
      source?: Record<string, unknown>;
    }
  | {
      operation: 'set';
      path: string;
      source?: Record<string, unknown>;
      value?: unknown;
    }
  | { operation: 'isObject'; value?: unknown };

const PathHarness = ({ scenario }: { scenario: PathScenario }) => {
  const [result, setResult] = useState('Ready');

  const runScenario = () => {
    const source = 'source' in scenario ? (scenario.source ?? {}) : {};
    let value: unknown;

    switch (scenario.operation) {
      case 'get':
        value = getIn(source, scenario.path, 'missing');
        break;
      case 'set':
        value = setIn(source, scenario.path, scenario.value);
        break;
      case 'isObject':
        value = isObject(scenario.value);
        break;
    }

    setResult(
      value === source && scenario.operation === 'set'
        ? 'unchanged'
        : JSON.stringify(value),
    );
  };

  return (
    <section>
      <button type='button' onClick={runScenario}>
        Run form path operation
      </button>
      <output aria-label='Path result'>{result}</output>
    </section>
  );
};

const meta = preview.meta({
  title: 'Components/Forms/Form path helpers',
  tags: ['!autodocs'],
  component: PathHarness,
  args: { scenario: { operation: 'get', path: 'value', source: { value: 1 } } },
});

export const ReadsNestedAndQuotedKeys = meta.story({
  args: {
    scenario: {
      operation: 'get',
      path: `records[0]["branch.name"]`,
      source: { records: [{ 'branch.name': 'Sydney' }] },
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(canvas.getByLabelText('Path result')).toHaveTextContent(
      'Sydney',
    );
  },
});

export const ReadsLeadingAndEmptyKeys = meta.story({
  args: {
    scenario: {
      operation: 'get',
      path: '.account..name',
      source: { '': { account: { '': { name: 'NMI' } } } },
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(canvas.getByLabelText('Path result')).toHaveTextContent('NMI');
  },
});

export const ReadsArrayPathAndFallback = meta.story({
  args: {
    scenario: {
      operation: 'get',
      path: ['items', '4', 'name'],
      source: { items: [] },
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(canvas.getByLabelText('Path result')).toHaveTextContent(
      'missing',
    );
  },
});

export const CreatesNestedArrayPath = meta.story({
  args: {
    scenario: {
      operation: 'set',
      path: 'items[0].name',
      source: {},
      value: 'Certificate',
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(canvas.getByLabelText('Path result')).toHaveTextContent(
      'Certificate',
    );
  },
});

export const PreservesUnchangedValue = meta.story({
  args: {
    scenario: {
      operation: 'set',
      path: 'name',
      source: { name: 'NMI' },
      value: 'NMI',
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(canvas.getByLabelText('Path result')).toHaveTextContent(
      'unchanged',
    );
  },
});

export const RemovesUndefinedValue = meta.story({
  args: {
    scenario: { operation: 'set', path: 'name', source: { name: 'NMI' } },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(canvas.getByLabelText('Path result')).toHaveTextContent('{}');
  },
});

export const ClonesExistingArray = meta.story({
  args: {
    scenario: {
      operation: 'set',
      path: 'items[0].name',
      source: { items: [{ name: 'Old certificate' }] },
      value: 'New certificate',
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(canvas.getByLabelText('Path result')).toHaveTextContent(
      'New certificate',
    );
  },
});

export const RecognizesObjectsAndRejectsPrimitives = meta.story({
  args: {
    scenario: { operation: 'isObject', value: null },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button'));
    await expect(canvas.getByLabelText('Path result')).toHaveTextContent(
      'false',
    );
  },
});
