import preview from '../../../../.storybook/preview';
import { useState } from 'react';
import type { ComponentProps } from 'react';
import { expect, fn, waitFor } from 'storybook/test';
import SlateEditor from './SlateEditor';
import {
  isBreakTag,
  isEmptyParagraphContent,
  serializeToHtml,
  type CustomElement,
} from './slateHtml';

/**
 * `SlateEditor` is the rich-text message composer used in the type-approval messaging
 * thread. It provides Bold/Italic/Underline marks, a live character counter against a
 * `maxCharacters` budget, and a Send action. Content is sanitised (DOMPurify) and
 * serialised to HTML on submit. The stories wrap it in local state so the editor is
 * controlled, mirroring its real usage.
 */
const initialValue: CustomElement[] = [
  {
    type: 'paragraph',
    children: [{ text: 'Thanks for the update on the application.' }],
  },
];
const emptyMessageSubmit = fn();
const limitedMessageSubmit = fn();

const SlateEditorStory = (args: ComponentProps<typeof SlateEditor>) => {
  const [value, setValue] = useState(args.value);

  const handleValueChange = (next: CustomElement[]) => {
    setValue(next);
    args.setValue(next);
  };

  return <SlateEditor {...args} value={value} setValue={handleValueChange} />;
};

const meta = preview.meta({
  title: 'Components/SlateEditor',
  component: SlateEditor,
  parameters: {
    layout: 'padded',
  },
  args: {
    value: initialValue,
    setValue: fn(),
    onSubmit: fn(),
    placeholder: 'Type your message…',
    maxCharacters: 500,
  },
  render: SlateEditorStory,
});

export const Default = meta.story({
  play: async ({ canvas, userEvent }) => {
    // The Slate Editable surface is exposed as a textbox. Slate renders a contenteditable
    // div, which takes no accessible name from its placeholder the way a native input
    // would, so the name is asserted by role rather than just the element's presence.
    await expect(
      canvas.getByRole('textbox', { name: 'Type your message…' }),
    ).toBeVisible();
    await expect(canvas.getByRole('button', { name: /send/i })).toBeVisible();
    // Formatting controls are present.
    await expect(canvas.getByRole('button', { name: /bold/i })).toBeVisible();

    // Typing is what drives Slate's Editable through act; the three assertions above are
    // static chrome, so without an interaction the editor kept updating after the story
    // had ended and the warning surfaced against whichever story ran next.
    await userEvent.type(canvas.getByRole('textbox'), ' Noted.');

    await expect(
      canvas.getByText('Thanks for the update on the application. Noted.'),
    ).toBeVisible();
    // The counter measures serialised HTML length, not visible characters: the 48
    // characters above plus the <p></p> wrapper.
    await expect(canvas.getByText(/55\s*\/\s*500/)).toBeVisible();
  },
});

export const Empty = meta.story({
  args: {
    value: [{ type: 'paragraph', children: [{ text: '' }] }],
    onSubmit: emptyMessageSubmit,
  },
  beforeEach: () => {
    emptyMessageSubmit.mockClear();
  },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText(/0\s*\/\s*500/)).toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: /send/i }));
    await expect(
      canvas.getByText('Message cannot be empty or spaces only'),
    ).toBeVisible();

    await canvas.findByText('Type your message…');
    const textbox = canvas.getByRole('textbox');
    // Cover an already-focused empty editor. type()'s default synthetic click
    // can put its caret in Slate's noneditable placeholder; offset 0 targets
    // the editable text instead.
    textbox.focus();
    await userEvent.pointer({
      target: textbox,
      offset: 0,
      keys: '[MouseLeft]',
    });
    await userEvent.keyboard('Hi');

    // Slate commits typed text through a deferred render, so a one-shot getByText
    // can run first under CI load; findByText retries until it lands.
    await expect(canvas.findByText('Hi')).resolves.toBeVisible();
    await expect(canvas.findByText(/9\s*\/\s*500/)).resolves.toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: /send/i }));
    await waitFor(() => expect(emptyMessageSubmit).toHaveBeenCalledOnce());
  },
});

export const FormattingControlsToggleMarks = meta.story({
  play: async ({ canvas, userEvent }) => {
    const textbox = canvas.getByRole('textbox');
    textbox.focus();
    await userEvent.pointer({
      target: textbox,
      offset: 0,
      keys: '[MouseLeft]',
    });
    await userEvent.click(canvas.getByRole('button', { name: 'Bold' }));
    await userEvent.keyboard('Bold');
    await expect(textbox.querySelector('strong')).toHaveTextContent('Bold');
    await userEvent.click(canvas.getByRole('button', { name: 'Bold' }));
    await userEvent.keyboard(' plain');
    await expect(textbox).toHaveTextContent(/Bold plain/);

    await userEvent.click(canvas.getByRole('button', { name: 'Italic' }));
    await userEvent.keyboard(' italic');
    await expect(textbox.querySelector('em')).toHaveTextContent('italic');
    await userEvent.click(canvas.getByRole('button', { name: 'Underline' }));
    await userEvent.keyboard(' underline');
    await expect(textbox.querySelector('u')).toHaveTextContent('underline');
  },
});

export const CharacterLimitPreventsSendingAndClearsWhenCorrected = meta.story({
  args: {
    value: [{ type: 'paragraph', children: [{ text: '' }] }],
    maxCharacters: 10,
    onSubmit: limitedMessageSubmit,
  },
  beforeEach: () => {
    limitedMessageSubmit.mockClear();
  },
  play: async ({ canvas, userEvent }) => {
    const textbox = canvas.getByRole('textbox');
    textbox.focus();
    await userEvent.pointer({
      target: textbox,
      offset: 0,
      keys: '[MouseLeft]',
    });
    await userEvent.keyboard('Hello');
    await expect(
      canvas.findByText(
        'Message cannot exceed 10 characters (including formatting)',
      ),
    ).resolves.toBeVisible();
    await userEvent.click(canvas.getByRole('button', { name: /send/i }));
    await expect(limitedMessageSubmit).not.toHaveBeenCalled();

    textbox.focus();
    await userEvent.pointer({
      target: textbox,
      offset: 0,
      keys: '[MouseLeft]',
    });
    await userEvent.keyboard('{Control>}a{/Control}Hi');
    await expect(
      canvas.queryByText(
        'Message cannot exceed 10 characters (including formatting)',
      ),
    ).toBeNull();
    await userEvent.click(canvas.getByRole('button', { name: /send/i }));
    await waitFor(() => expect(limitedMessageSubmit).toHaveBeenCalledOnce());
  },
});

export const UsesTheDefaultLimitWithoutAnEditorSelection = meta.story({
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Bold' }));
    await expect(canvas.getByText(/0\s*\/\s*500/)).toBeVisible();
  },
});

export const CoversSlateHtmlConversionHelpers = meta.story({
  play: async () => {
    const html = serializeToHtml([
      {
        type: 'paragraph',
        children: [
          { text: `&<>"'`, bold: true, italic: true, underline: true },
          { text: 'plain' },
        ],
      },
    ]);

    await expect(html).toBe(
      '<p><u><em><strong>&amp;&lt;&gt;&quot;&#39;</strong></em></u>plain</p>',
    );
    await expect(serializeToHtml([])).toBe('');
    await expect(isBreakTag('<br>')).toBe(true);
    await expect(isBreakTag('<br/>')).toBe(true);
    await expect(isBreakTag('<br class="line">')).toBe(false);
    await expect(isBreakTag('plain text')).toBe(false);
    await expect(isBreakTag('<br')).toBe(false);
    await expect(isEmptyParagraphContent(' &nbsp;&#xFEFF;<br><BR />')).toBe(
      true,
    );
    await expect(isEmptyParagraphContent('<br')).toBe(false);
    await expect(isEmptyParagraphContent('<br class="line">')).toBe(false);
    await expect(isEmptyParagraphContent('content')).toBe(false);
  },
});
