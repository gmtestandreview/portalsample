import { describe, expect, it } from 'vitest';
import type { AttachmentDto } from '@/api/web-api-client';
import type {
  AttachmentProps,
  UploadProgress,
} from '@/components/Inputs/RhfAttachment/types';
import type { RhfCheckboxProps } from '@/components/Inputs/RhfCheckbox/types';
import type { RhfCheckboxGroupProps } from '@/components/Inputs/RhfCheckboxGroup/types';
import type { RhfTextAreaInputProps } from '@/components/Inputs/RhfTextAreaInput/types';
import type { RhfTextInputProps } from '@/components/Inputs/RhfTextInput/types';

describe('rhf input prop contracts', () => {
  it('uses string values and no-argument blur callbacks for text inputs', () => {
    expect.hasAssertions();

    const events: string[] = [];
    const props = {
      label: 'Name',
      name: 'name',
      onChange: (value) => events.push(`change:${value}`),
      onBlur: () => events.push('blur'),
    } satisfies RhfTextInputProps;

    props.onChange('NMI');
    props.onBlur();

    expect(events).toStrictEqual(['change:NMI', 'blur']);
  });

  it('accepts the supported multi-line input options', () => {
    expect.hasAssertions();

    const props = {
      label: 'Description',
      name: 'description',
      rows: 4,
      maxCharacters: 800,
      placeholder: 'Describe the item',
    } satisfies RhfTextAreaInputProps;

    expect([props.rows, props.maxCharacters, props.placeholder]).toStrictEqual([
      4,
      800,
      'Describe the item',
    ]);
  });

  it('reports a single checkbox state as a boolean', () => {
    expect.hasAssertions();

    const states: boolean[] = [];
    const props = {
      label: 'Accept terms',
      name: 'accepted',
      isRequired: true,
      onChange: (checked) => states.push(checked),
    } satisfies RhfCheckboxProps;

    props.onChange(true);
    props.onChange(false);

    expect(states).toStrictEqual([true, false]);
  });

  it('preserves the option value type through checkbox group changes', () => {
    expect.hasAssertions();

    type Status = 'draft' | 'published';
    const changes: Status[][] = [];
    const props = {
      name: 'statuses',
      legend: 'Statuses',
      options: [
        { value: 'draft', label: 'Draft' },
        { value: 'published', label: 'Published', disabled: true },
      ],
      onChange: (selected) => changes.push(selected),
    } satisfies RhfCheckboxGroupProps<Status>;

    props.onChange(['draft', 'published']);

    expect(changes).toStrictEqual([['draft', 'published']]);
    expect(props.options[1]?.disabled).toBe(true);
  });

  it('types attachment progress and upload callbacks at their use site', async () => {
    expect.hasAssertions();

    const uploaded: AttachmentDto = {
      id: 'doc-1',
      attachmentName: 'manual.pdf',
      attachmentCategory: 'Manual',
      documentBytes: 'JVBERi0xLjQ=',
    };
    const progress: UploadProgress = {
      status: 'Uploading',
      percent: 50,
      completedFiles: 1,
      totalFiles: 2,
    };
    const deleted: string[] = [];
    const props = {
      name: 'attachments',
      maxFiles: 2,
      allowedTypes: '.pdf',
      maxSizeInMB: 1,
      progress,
      setErrors: () => undefined,
      onUploadFiles: (files) => {
        expect(files[0]).toBeInstanceOf(File);

        return Promise.resolve(uploaded);
      },
      onDeleteFile: (id) => {
        deleted.push(id);
        return Promise.resolve();
      },
    } satisfies AttachmentProps;

    const result = await props.onUploadFiles([
      new File(['content'], 'manual.pdf'),
    ]);
    await props.onDeleteFile('doc-1');

    expect(result).toBe(uploaded);
    expect(deleted).toStrictEqual(['doc-1']);
  });
});
