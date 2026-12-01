import { describe, expect, it } from 'vitest';
import type { AttachmentDto } from '@/api/web-api-client';
import {
  CATEGORY_OPTIONS,
  categoryPath,
  createMutationGate,
  matchesSnapshot,
  readAttachments,
  remainingUnlockedCount,
  sameUnidentifiedAttachment,
  snapshotAttachments,
  validateSelection,
} from '@/components/Inputs/RhfAttachment/attachmentContracts';

const identifiedAttachment = (
  id: string,
  attachmentCategory = 'Manual',
): AttachmentDto => ({
  id,
  attachmentName: 'manual.pdf',
  attachmentCategory,
  documentBytes: 'JVBERi0xLjQ=',
});

const unidentifiedAttachment = (
  attachmentCategory = 'Manual',
): AttachmentDto => ({
  attachmentName: 'manual.pdf',
  attachmentCategory,
  documentBytes: 'JVBERi0xLjQ=',
});

const file = (name: string) => new File(['content'], name);

describe('attachment contracts', () => {
  it('keeps the attachment categories and accepts scalar, list, and empty values', () => {
    expect.hasAssertions();

    expect(
      CATEGORY_OPTIONS.map(({ displayText, value }) => [displayText, value]),
    ).toStrictEqual([
      ['Test Report', 'Test Report'],
      ['Certificate', 'Certificate'],
      ['Specification', 'Specification'],
      ['Manual', 'Manual'],
      ['Photo or diagram', 'Photo or Diagram'],
      ['Other', 'Other'],
    ]);

    const attachment = identifiedAttachment('doc-1');

    expect(readAttachments(null)).toStrictEqual({
      valid: true,
      items: [],
      scalar: false,
    });
    expect(readAttachments(attachment)).toStrictEqual({
      valid: true,
      items: [attachment],
      scalar: true,
    });
    expect(readAttachments([attachment])).toStrictEqual({
      valid: true,
      items: [attachment],
      scalar: false,
    });
    expect(readAttachments([])).toStrictEqual({
      valid: true,
      items: [],
      scalar: false,
    });
  });

  it.each([
    { name: 'null rows', value: [null] },
    { name: 'string rows', value: ['manual.pdf'] },
    { name: 'a non-string id', value: { id: 42 } },
    {
      name: 'a non-numeric size',
      value: [{ id: 'doc-2', attachmentSize: false }],
    },
    {
      name: 'a non-boolean lock',
      value: [{ id: 'doc-2', documentLocked: 'yes' }],
    },
    {
      name: 'a non-date modified value',
      value: [{ id: 'doc-2', attachmentModifiedDate: 42 }],
    },
  ])('rejects rows with $name', ({ value }) => {
    expect.hasAssertions();

    expect(readAttachments(value)).toStrictEqual({
      valid: false,
      items: [],
      scalar: false,
    });
  });

  it('accepts distinct rows that have no identifier', () => {
    expect.hasAssertions();

    const first = unidentifiedAttachment();
    const second = unidentifiedAttachment('Certificate');

    expect(readAttachments([first, second])).toStrictEqual({
      valid: true,
      items: [first, second],
      scalar: false,
    });
  });

  it('rejects repeated attachment objects and identifiers', () => {
    expect.hasAssertions();

    const attachment = identifiedAttachment('doc-1');

    expect(readAttachments([attachment, attachment])).toStrictEqual({
      valid: false,
      items: [],
      scalar: false,
    });
    expect(
      readAttachments([attachment, identifiedAttachment('doc-1')]),
    ).toStrictEqual({
      valid: false,
      items: [],
      scalar: false,
    });
  });

  it('builds category paths for scalar and list values and counts only other unlocked files', () => {
    expect.hasAssertions();

    expect(categoryPath('attachments', 2, true)).toBe(
      'attachments.attachmentCategory',
    );
    expect(categoryPath('attachments', 2, false)).toBe(
      'attachments.2.attachmentCategory',
    );

    expect(
      remainingUnlockedCount(
        [
          identifiedAttachment('selected'),
          identifiedAttachment('available'),
          { ...identifiedAttachment('locked'), documentLocked: true },
        ],
        'selected',
      ),
    ).toBe(1);
  });

  it('validates accepted extensions and enforces single or multiple selection limits', () => {
    expect.hasAssertions();

    expect(
      validateSelection(
        [file('manual.pdf'), file('diagram.jpg')],
        '.pdf, .jpg',
        2,
        true,
      ),
    ).toStrictEqual([]);
    expect(validateSelection([file('readme')], '.pdf', 1, true)).toStrictEqual([
      'File must be of the following type: .pdf',
    ]);
  });

  it('reports plural file type errors and the multiple-selection limit', () => {
    expect.hasAssertions();

    expect(
      validateSelection(
        [file('invalid.gif'), file('manual.pdf'), file('diagram.jpg')],
        '.pdf, .jpg',
        2,
        true,
      ),
    ).toStrictEqual([
      'Files must be one of the following types: .pdf, .jpg',
      'The files selected have not been uploaded as you have selected more files than the maximum number allowed - (2).',
    ]);
    expect(
      validateSelection(
        [file('first.pdf'), file('second.pdf')],
        '.pdf',
        4,
        false,
      ),
    ).toStrictEqual([
      'The files selected have not been uploaded as you have selected more files than the maximum number allowed - (1).',
    ]);
  });

  it('detects attachment edits and list changes from a shallow snapshot', () => {
    expect.hasAssertions();

    const attachments = [
      identifiedAttachment('doc-1'),
      identifiedAttachment('doc-2'),
    ];
    const snapshot = snapshotAttachments(attachments);

    expect(matchesSnapshot(snapshot, attachments)).toBe(true);
    expect(matchesSnapshot(snapshot, [...attachments].reverse())).toBe(false);
    expect(
      matchesSnapshot(snapshot, [
        identifiedAttachment('doc-1'),
        identifiedAttachment('doc-2', 'Photo'),
      ]),
    ).toBe(false);
    expect(matchesSnapshot(snapshot, attachments.slice(0, 1))).toBe(false);
  });

  it('matches unidentified rows while ignoring their editable category only', () => {
    expect.hasAssertions();

    const original = unidentifiedAttachment();

    expect(
      sameUnidentifiedAttachment(
        original,
        unidentifiedAttachment('Certificate'),
      ),
    ).toBe(true);
    expect(
      sameUnidentifiedAttachment(original, {
        ...unidentifiedAttachment('Certificate'),
        attachmentName: 'other.pdf',
      }),
    ).toBe(false);
    expect(
      sameUnidentifiedAttachment(original, identifiedAttachment('doc-1')),
    ).toBe(false);
  });

  it('allows one active mutation until the gate is released', () => {
    expect.hasAssertions();

    const gate = createMutationGate();

    expect(gate.acquire()).toBe(true);

    expect(gate.acquire()).toBe(false);

    gate.release();

    expect(gate.acquire()).toBe(true);
  });
});
