'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { n as a, t as o } from './RhfAttachment-CrePaV7S.js';
var s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (n(),
      t(),
      a(),
      ({
        within: s,
        expect: c,
        fn: l,
        userEvent: u,
      } = __STORYBOOK_MODULE_TEST__),
      (d = {
        id: `doc-1`,
        attachmentName: `saved.pdf`,
        attachmentSize: `12345`,
        attachmentCategory: `Certificate`,
      }),
      (f = r.meta({
        title: `Components/Inputs/Attachment/RhfAttachment`,
        component: o,
        decorators: [i],
        parameters: {
          layout: `padded`,
          portal: { rhf: { defaultValues: { documents: [] } } },
        },
        args: {
          id: `documents`,
          name: `documents`,
          label: `Drag and drop files here`,
          ariaLabel: `Upload supporting documents`,
          buttonTitle: `Browse files`,
          allowMultiple: !0,
          maxFiles: 5,
          allowedTypes: `.pdf,.jpg,.png`,
          maxSizeInMB: 10,
          inlineHelp: `Accepted formats: PDF, JPG, PNG.`,
          setErrors: l(),
          onUploadFiles: l(() =>
            Promise.resolve([
              {
                id: `doc-1`,
                attachmentName: `saved.pdf`,
                attachmentSize: `12345`,
                attachmentCategory: `Certificate`,
              },
            ]),
          ),
          onDeleteFile: l(),
        },
      })),
      (p = f.story({
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          (await c(t.getByText(`Drag and drop files here`)).toBeVisible(),
            await c(
              t.getByRole(`button`, { name: `Browse files` }),
            ).toBeEnabled());
        },
      })),
      (m = f.story({
        play: async ({ canvasElement: e, args: t }) => {
          let n = s(e),
            r = new File([`pdf`], `saved.pdf`, { type: `application/pdf` });
          (await u.upload(n.getByTestId(`drag-upload-documents`), r),
            await c(await n.findByText(`saved.pdf`)).toBeVisible(),
            await c(t.onUploadFiles).toHaveBeenCalledTimes(1),
            await c(n.getByRole(`combobox`, { name: `Category` })).toHaveValue(
              `Certificate`,
            ));
        },
      })),
      (h = f.story({
        parameters: { portal: { rhf: { defaultValues: { documents: [d] } } } },
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          (await c(t.getByText(`saved.pdf`)).toBeVisible(),
            await c(
              t.getByRole(`heading`, { name: `1 files uploaded` }),
            ).toBeVisible());
        },
      })),
      (g = f.story({
        args: { isSummary: !0 },
        parameters: { portal: { rhf: { defaultValues: { documents: [d] } } } },
        play: async ({ canvasElement: e }) => {
          let t = s(e);
          (await c(t.getByText(`saved.pdf`)).toBeVisible(),
            await c(
              t.queryByRole(`button`, { name: `Browse files` }),
            ).not.toBeInTheDocument());
        },
      })),
      (_ = [`EmptyUploader`, `UploadsAFile`, `WithSavedDocument`, `Summary`]),
      (p.input.parameters = {
        ...p.input.parameters,
        docs: {
          ...p.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('Drag and drop files here')).toBeVisible();
    await expect(canvas.getByRole('button', {
      name: 'Browse files'
    })).toBeEnabled();
  }
})`,
            ...p.input.parameters?.docs?.source,
          },
        },
      }),
      (m.input.parameters = {
        ...m.input.parameters,
        docs: {
          ...m.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    const file = new File(['pdf'], 'saved.pdf', {
      type: 'application/pdf'
    });
    await userEvent.upload(canvas.getByTestId('drag-upload-documents'), file);
    await expect(await canvas.findByText('saved.pdf')).toBeVisible();
    await expect(args.onUploadFiles).toHaveBeenCalledTimes(1);
    await expect(canvas.getByRole('combobox', {
      name: 'Category'
    })).toHaveValue('Certificate');
  }
})`,
            ...m.input.parameters?.docs?.source,
          },
        },
      }),
      (h.input.parameters = {
        ...h.input.parameters,
        docs: {
          ...h.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          documents: [savedDocument]
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('saved.pdf')).toBeVisible();
    await expect(canvas.getByRole('heading', {
      name: '1 files uploaded'
    })).toBeVisible();
  }
})`,
            ...h.input.parameters?.docs?.source,
          },
        },
      }),
      (g.input.parameters = {
        ...g.input.parameters,
        docs: {
          ...g.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  args: {
    isSummary: true
  },
  parameters: {
    portal: {
      rhf: {
        defaultValues: {
          documents: [savedDocument]
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText('saved.pdf')).toBeVisible();
    await expect(canvas.queryByRole('button', {
      name: 'Browse files'
    })).not.toBeInTheDocument();
  }
})`,
            ...g.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
v();
export {
  p as EmptyUploader,
  g as Summary,
  m as UploadsAFile,
  h as WithSavedDocument,
  _ as __namedExportsOrder,
};
