'use client';
import { n as e, r as t } from './rolldown-runtime-DDwgbJsN.js';
import { n, r } from './iframe-CffCyD2k.js';
import { g as i } from './react-runtime-CRRwjgl8.js';
import { n as a, r as o, t as s } from './Accordion-Dio9L3m1.js';
var c = t({
    SingleSection: () => f,
    WithSubHeading: () => p,
    __namedExportsOrder: () => m,
  }),
  l,
  u,
  d,
  f,
  p,
  m;
function h() {
  return (h = e(() => {
    (n(),
      o(),
      (l = i()),
      ({ expect: u } = __STORYBOOK_MODULE_TEST__),
      (d = r.meta({ component: s })),
      (f = d.story({
        render: (e) =>
          (0, l.jsx)(s, {
            ...e,
            children: (0, l.jsx)(a, {
              id: `quote-step`,
              eventKey: `0`,
              name: `Quote request details`,
              children: `This section is visible when the accordion renders.`,
            }),
          }),
        args: { id: `wizard-accordion-single` },
        play: async ({ canvas: e }) => {
          await u(e.getByText(`Quote request details`)).toBeVisible();
        },
      })),
      (p = d.story({
        render: (e) =>
          (0, l.jsx)(s, {
            ...e,
            children: (0, l.jsx)(a, {
              id: `contact-step`,
              eventKey: `0`,
              name: `Contact details`,
              namePartTwo: `Complete all required fields`,
              namePartTwoClassName: `text-body`,
              children: `Contact details content.`,
            }),
          }),
        args: { id: `wizard-accordion-subheading` },
      })),
      (m = [`SingleSection`, `WithSubHeading`]),
      (f.input.parameters = {
        ...f.input.parameters,
        docs: {
          ...f.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: args => <CustomAccordion {...args}>\r
      <CustomAccordionBody id='quote-step' eventKey='0' name='Quote request details'>\r
        This section is visible when the accordion renders.\r
      </CustomAccordionBody>\r
    </CustomAccordion>,
  args: {
    id: 'wizard-accordion-single'
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText('Quote request details')).toBeVisible();
  }
})`,
            ...f.input.parameters?.docs?.source,
          },
        },
      }),
      (p.input.parameters = {
        ...p.input.parameters,
        docs: {
          ...p.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: args => <CustomAccordion {...args}>\r
      <CustomAccordionBody id='contact-step' eventKey='0' name='Contact details' namePartTwo='Complete all required fields' namePartTwoClassName='text-body'>\r
        Contact details content.\r
      </CustomAccordionBody>\r
    </CustomAccordion>,
  args: {
    id: 'wizard-accordion-subheading'
  }
})`,
            ...p.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
export { h as n, c as t };
