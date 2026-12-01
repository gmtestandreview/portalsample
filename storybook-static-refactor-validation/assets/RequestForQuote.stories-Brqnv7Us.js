'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { a as t, n, r, s as i } from './iframe-CffCyD2k.js';
import { g as a } from './react-runtime-CRRwjgl8.js';
import {
  i as o,
  n as s,
  r as c,
  t as l,
} from './instrumentAndRequest-C5SUE54l.js';
var u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (n(),
      o(),
      s(),
      t(),
      (u = a()),
      ({ within: d, expect: f, waitFor: p } = __STORYBOOK_MODULE_TEST__),
      (m = r.meta({
        title: `Routes/RequestForQuote`,
        component: c,
        decorators: [i],
        parameters: {
          layout: `padded`,
          portal: {
            initialEntries: [`/request-for-quote/123/organisation-and-contact`],
            rhf: {
              defaultValues: {
                sourceReferenceId: `RFQ-2023-000123`,
                name: `Storybook Organisation`,
                businessOrTradingName: `Precision Testing`,
                branchOrLocationName: `Sydney Laboratory`,
                abn: `12345678901`,
                organisationCount: `2`,
                isCorrectBranchOrLocation: `No`,
                isPrincipalContact: `Yes`,
                currentContact: {
                  title: `Ms`,
                  firstName: `Taylor`,
                  lastName: `Nguyen`,
                  email: `taylor.nguyen@example.com`,
                },
                contact: {
                  title: `Ms`,
                  firstName: `Taylor`,
                  lastName: `Nguyen`,
                  email: `taylor.nguyen@example.com`,
                  businessPhone: `02 1234 5678`,
                },
                hasSerialNumber: `Yes`,
                serialNumber: `THERM-001`,
                manufacturer: `Fluke`,
                model: `1524`,
                description: `Reference thermometer for onsite validation.`,
                numberOfItems: `2`,
                measurementCategory: `electrical`,
                instrumentOrArtefactType: `digital-thermometer`,
                previousQuoteOrReportNumber: `Q230123`,
                testingAndCalibrationRequirements: `Calibrate across the range used for field verification.`,
                preferredInstrumentOrArtefactAvailabilityDate: `2026-06-01T00:00:00+00:00`,
                measurementReportAndCertificateRequired: `MeasurementReportOnly`,
              },
            },
          },
        },
      })),
      (h = m.story({ render: () => (0, u.jsx)(c, {}) })),
      (g = m.story({
        render: () => (0, u.jsx)(l, {}),
        parameters: {
          portal: {
            initialEntries: [`/request-for-quote/123/instrument-and-request`],
            rhf: {
              defaultValues: {
                hasSerialNumber: `Yes`,
                serialNumber: `THERM-001`,
                manufacturer: `Fluke`,
                model: `1524`,
                description: `Reference thermometer for onsite validation.`,
                numberOfItems: `2`,
                measurementCategory: `electrical`,
                instrumentOrArtefactType: `digital-thermometer`,
                previousQuoteOrReportNumber: `Q230123`,
                testingAndCalibrationRequirements: `Calibrate across the range used for field verification.`,
                preferredInstrumentOrArtefactAvailabilityDate: `2026-06-01T00:00:00+00:00`,
                measurementReportAndCertificateRequired: `MeasurementReportOnly`,
              },
            },
          },
        },
        play: async ({ canvasElement: e }) => {
          let t = d(e),
            n = await t.findByRole(`heading`, {
              name: `Instrument/artefact details`,
            });
          (await f(n).toBeVisible(),
            await f(
              t.getByRole(`option`, { name: `Electrical` }),
            ).toBeInTheDocument(),
            await f(
              t.getByRole(`option`, { name: `Digital thermometer` }),
            ).toBeInTheDocument(),
            await p(() =>
              f(
                t.getByLabelText(
                  `Preferred Instrument/artefact availability date (optional)`,
                ),
              ).toHaveValue(`01/06/2026`),
            ));
        },
      })),
      (_ = [`OrganisationAndContactStep`, `InstrumentAndRequestStep`]),
      (h.input.parameters = {
        ...h.input.parameters,
        docs: {
          ...h.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  render: () => <OrganisationAndContact />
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
  render: () => <InstrumentAndRequest />,
  parameters: {
    portal: {
      initialEntries: ['/request-for-quote/123/instrument-and-request'],
      rhf: {
        defaultValues: {
          hasSerialNumber: 'Yes',
          serialNumber: 'THERM-001',
          manufacturer: 'Fluke',
          model: '1524',
          description: 'Reference thermometer for onsite validation.',
          numberOfItems: '2',
          measurementCategory: 'electrical',
          instrumentOrArtefactType: 'digital-thermometer',
          previousQuoteOrReportNumber: 'Q230123',
          testingAndCalibrationRequirements: 'Calibrate across the range used for field verification.',
          preferredInstrumentOrArtefactAvailabilityDate: '2026-06-01T00:00:00+00:00',
          measurementReportAndCertificateRequired: 'MeasurementReportOnly'
        }
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    // The component renders a BlockUISpinner until both lookup setters have run, so
    // awaiting this heading is the settled-state contract: it cannot appear before
    // /api/lookup has resolved into measurementCategories and artefactTypesSelected.
    const heading = await canvas.findByRole('heading', {
      name: 'Instrument/artefact details'
    });
    await expect(heading).toBeVisible();
    // Both lookups reached the DOM: the category list, and the artefact types filtered
    // to the story's initial 'electrical' category.
    await expect(canvas.getByRole('option', {
      name: 'Electrical'
    })).toBeInTheDocument();
    await expect(canvas.getByRole('option', {
      name: 'Digital thermometer'
    })).toBeInTheDocument();
    await waitFor(() => expect(canvas.getByLabelText('Preferred Instrument/artefact availability date (optional)')).toHaveValue('01/06/2026'));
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
  g as InstrumentAndRequestStep,
  h as OrganisationAndContactStep,
  _ as __namedExportsOrder,
};
