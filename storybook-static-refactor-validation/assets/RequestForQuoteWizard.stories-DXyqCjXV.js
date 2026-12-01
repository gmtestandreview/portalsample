'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  _t as t,
  a as n,
  gt as r,
  n as i,
  r as a,
  s as o,
} from './iframe-CffCyD2k.js';
import { g as s } from './react-runtime-CRRwjgl8.js';
import { o as c, s as l } from './browser-X-SPwIES.js';
import { n as u, t as d } from './requestForQuote-Caoqw4Cf.js';
var f,
  p,
  m,
  h,
  g,
  _,
  v,
  y,
  b,
  x,
  S,
  C,
  w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R;
function z() {
  return (z = e(() => {
    (t(),
      l(),
      i(),
      u(),
      n(),
      (f = s()),
      ({ expect: p, waitFor: m, within: h } = __STORYBOOK_MODULE_TEST__),
      (g = `RFQ-2024-000777`),
      (_ = `/request-for-quote/${g}`),
      (v = {
        abn: `12345678901`,
        name: `Calibration Services Pty Ltd`,
        businessOrTradingName: `Calibration Services`,
        branchOrLocationName: `Sydney Laboratory`,
        organisationCount: 1,
        isPrincipalContact: `Yes`,
        currentContact: {
          title: `Ms`,
          firstName: `Taylor`,
          lastName: `Nguyen`,
          email: `taylor.nguyen@example.com`,
        },
        contact: {},
      }),
      (y = {
        hasSerialNumber: `Yes`,
        serialNumber: `SN-100`,
        manufacturer: `Fluke`,
        model: `1524`,
        description: `Reference thermometer`,
        numberOfItems: 2,
        measurementCategory: `electrical`,
        instrumentOrArtefactType: `digital-thermometer`,
        preferredInstrumentOrArtefactAvailabilityDate: `2099-06-01T00:00:00Z`,
        previousQuoteOrReportNumber: `Q230123`,
        testingAndCalibrationRequirements: `Calibrate across the field range`,
        measurementReportAndCertificateRequired: `MeasurementReportOnly`,
      }),
      (b = {
        organisationAndContact: {
          ...v,
          isPrincipalContact: `No`,
          contact: {
            title: `Other`,
            titleOther: `Dr`,
            firstName: `Sam`,
            lastName: `Lee`,
            email: `sam.lee@example.com`,
            businessPhone: `02 1234 5678`,
          },
        },
        instrumentAndRequest: {
          ...y,
          preferredInstrumentOrArtefactAvailabilityDate: `2099-06-01T00:00:00Z`,
        },
      }),
      (x = {
        observed: {
          organisationBodies: [],
          instrumentBodies: [],
          submitBodies: [],
        },
      }),
      (S = () => {
        x.observed = {
          organisationBodies: [],
          instrumentBodies: [],
          submitBodies: [],
        };
      }),
      (C = (...e) =>
        r.get(`/api/request-for-quote/:id/step-statuses`, () =>
          c.json(e.map((e) => ({ status: e }))),
        )),
      (w =
        (e, t = () => new c(null, { status: 204 })) =>
        async ({ request: n }) => (e.push(await n.json()), t())),
      (T = (e = v, t = y) => [
        r.get(`/api/request-for-quote/:id/organisation-and-contact`, () =>
          c.json(e),
        ),
        r.put(
          `/api/request-for-quote/:id/organisation-and-contact`,
          w(x.observed.organisationBodies),
        ),
        r.get(`/api/request-for-quote/:id/instrument-and-request`, () =>
          c.json(t),
        ),
        r.put(
          `/api/request-for-quote/:id/instrument-and-request`,
          w(x.observed.instrumentBodies),
        ),
        r.get(`/api/request-for-quote/:id/summary`, () => c.json(b)),
        r.put(`/api/request-for-quote/:id/submit`, w(x.observed.submitBodies)),
      ]),
      (E = a.meta({
        title: `Routes/RequestForQuote/Wizard`,
        component: d,
        decorators: [o],
        beforeEach: () => (S(), S),
        parameters: {
          layout: `fullscreen`,
          docs: { story: { inline: !1 } },
          portal: {
            authenticated: !0,
            routePath: `/request-for-quote/:id/*`,
            initialEntries: [`${_}/organisation-and-contact`],
            destinationRoutes: [
              {
                path: `/`,
                element: (0, f.jsx)(`h1`, { children: `Exit destination` }),
              },
              {
                path: `/request-for-quote-success/:id`,
                element: (0, f.jsx)(`h1`, {
                  children: `Submitted destination`,
                }),
              },
              {
                path: `/not-found`,
                element: (0, f.jsx)(`h1`, {
                  children: `Not found destination`,
                }),
              },
            ],
          },
        },
      })),
      (D = E.story({
        beforeEach({ msw: e }) {
          (e.use(C(`NotStarted`, `NotStarted`, `NotStarted`)), e.use(...T()));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await p(
            await e.findByText(`Calibration Services Pty Ltd`),
          ).toBeVisible(),
            await t.click(
              await e.findByRole(`button`, { name: `Save and next` }),
            ),
            await p(
              await e.findByRole(`heading`, {
                name: `Instrument/artefact details`,
              }),
            ).toBeVisible(),
            await p(x.observed.organisationBodies).toHaveLength(1),
            await p(x.observed.organisationBodies[0]).toEqual({
              applicationId: g,
              isCompletingStep: !0,
              formStep: v,
            }));
        },
      })),
      (O = E.story({
        beforeEach({ msw: e }) {
          (e.use(C(`NotStarted`, `NotStarted`, `NotStarted`)), e.use(...T()));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByText(`Calibration Services Pty Ltd`),
            await t.click(
              await e.findByRole(`button`, {
                name: `Save and exit`,
                hidden: !0,
              }),
            ),
            await p(
              await e.findByRole(`heading`, { name: `Exit destination` }),
            ).toBeVisible(),
            await p(x.observed.organisationBodies).toHaveLength(1),
            await p(x.observed.organisationBodies[0]).toEqual({
              applicationId: g,
              isCompletingStep: !1,
              formStep: v,
            }));
        },
      })),
      (k = E.story({
        beforeEach({ msw: e }) {
          (e.use(C(`NotStarted`, `NotStarted`, `NotStarted`)),
            e.use(...T({ ...v, isPrincipalContact: `No`, contact: {} })));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByText(`Calibration Services Pty Ltd`),
            await t.click(
              await e.findByRole(`button`, { name: `Save and next` }),
            ),
            await p(
              await e.findByRole(`link`, { name: /First name/ }),
            ).toBeVisible(),
            await p(x.observed.organisationBodies).toHaveLength(0),
            await Promise.all(
              [
                [`First name`, /First name is required/],
                [`Last name`, /Last name is required/],
                [`Email`, /Email address is required/],
              ].map(async ([t, n]) => {
                let r = e.getByLabelText(t, { exact: !1 });
                (await m(() => p(r).toHaveAttribute(`aria-invalid`, `true`)),
                  await p(r).toHaveAccessibleDescription(n));
              }),
            ));
        },
      })),
      (A = E.story({
        beforeEach({ msw: e }) {
          (e.use(C(`NotStarted`, `NotStarted`, `NotStarted`)),
            e.use(...T({ ...v, organisationCount: 2 })));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByText(`Calibration Services Pty Ltd`),
            await t.click(
              await e.findByRole(`button`, { name: `Save and next` }),
            ),
            await p(
              await e.findByRole(`link`, { name: /correct branch\/location/ }),
            ).toBeVisible());
          let n = e.getByRole(`radiogroup`, {
            name: /correct branch or location/,
          });
          (await m(() => p(n).toHaveAttribute(`aria-invalid`, `true`)),
            await p(n).toHaveAccessibleDescription(
              /Please confirm this is the correct branch\/location\./,
            ),
            await p(x.observed.organisationBodies).toHaveLength(0),
            await t.click(
              e.getByRole(`radio`, { name: /Yes, this is the correct/ }),
            ),
            await t.click(e.getByRole(`button`, { name: `Save and next` })),
            await p(
              await e.findByRole(`heading`, {
                name: `Instrument/artefact details`,
              }),
            ).toBeVisible(),
            await p(x.observed.organisationBodies).toHaveLength(1));
        },
      })),
      (j = E.story({
        parameters: {
          portal: { initialEntries: [`${_}/instrument-and-request`] },
        },
        beforeEach({ msw: e }) {
          (e.use(C(`Completed`, `NotStarted`, `NotStarted`)), e.use(...T()));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByRole(`heading`, {
            name: `Instrument/artefact details`,
          }),
            await m(() =>
              p(e.getByLabelText(`Manufacturer`)).toHaveValue(`Fluke`),
            ),
            await p(
              e.getByLabelText(
                `Preferred Instrument/artefact availability date (optional)`,
              ),
            ).toHaveValue(`01/06/2099`),
            await t.click(e.getByRole(`button`, { name: `Save and next` })),
            await p(
              await e.findByRole(`heading`, { name: `Summary and submit` }),
            ).toBeVisible(),
            await p(x.observed.instrumentBodies).toEqual([
              {
                applicationId: g,
                isCompletingStep: !0,
                formStep: {
                  ...y,
                  preferredInstrumentOrArtefactAvailabilityDate: `2099-06-01T00:00:00.000Z`,
                },
              },
            ]));
        },
      })),
      (M = E.story({
        parameters: {
          portal: { initialEntries: [`${_}/instrument-and-request`] },
        },
        beforeEach({ msw: e }) {
          (e.use(C(`Completed`, `NotStarted`, `NotStarted`)), e.use(...T()));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByRole(`heading`, {
            name: `Instrument/artefact details`,
          }),
            await m(() =>
              p(e.getByLabelText(`Instrument/artefact type`)).toHaveValue(
                `digital-thermometer`,
              ),
            ),
            await t.selectOptions(
              e.getByLabelText(`Measurement category`),
              `mass`,
            ),
            await p(e.getByLabelText(`Instrument/artefact type`)).toHaveValue(
              ``,
            ),
            await t.selectOptions(
              e.getByLabelText(`Measurement category`),
              `no-measurement`,
            ));
          let n = await e.findByRole(`textbox`, {
            name: `Instrument/artefact type`,
          });
          (await p(n).toHaveAttribute(`readonly`),
            await p(n).toHaveValue(`No instrument/artefact type available`),
            await t.click(
              e.getByRole(`button`, { name: `Save and exit`, hidden: !0 }),
            ),
            await m(() => p(x.observed.instrumentBodies).toHaveLength(1)),
            await p(x.observed.instrumentBodies[0]).toEqual({
              applicationId: g,
              isCompletingStep: !1,
              formStep: {
                ...y,
                measurementCategory: `no-measurement`,
                instrumentOrArtefactType: `no-instrument`,
                preferredInstrumentOrArtefactAvailabilityDate: `2099-06-01T00:00:00.000Z`,
              },
            }));
        },
      })),
      (N = E.story({
        parameters: {
          portal: { initialEntries: [`${_}/instrument-and-request`] },
        },
        beforeEach({ msw: e }) {
          (e.use(C(`Completed`, `NotStarted`, `NotStarted`)), e.use(...T()));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByRole(`heading`, {
            name: `Instrument/artefact details`,
          }),
            await m(() =>
              p(e.getByLabelText(`Instrument/artefact type`)).toHaveValue(
                `digital-thermometer`,
              ),
            ),
            await t.selectOptions(
              e.getByLabelText(`Measurement category`),
              `mass`,
            ),
            await t.click(e.getByLabelText(`Instrument/artefact type`)),
            await t.tab());
          let n = e.getByLabelText(`Instrument/artefact type`);
          (await m(() =>
            p(n).toHaveAccessibleDescription(/Instrument or artefact type/),
          ),
            await t.selectOptions(
              e.getByLabelText(`Measurement category`),
              `electrical`,
            ),
            await m(() =>
              p(
                e.getByLabelText(`Instrument/artefact type`),
              ).not.toHaveAccessibleDescription(/Instrument or artefact type/),
            ),
            await p(e.getByLabelText(`Instrument/artefact type`)).toHaveValue(
              ``,
            ));
        },
      })),
      (P = E.story({
        parameters: {
          portal: { initialEntries: [`${_}/instrument-and-request`] },
        },
        beforeEach({ msw: e }) {
          (e.use(C(`Completed`, `NotStarted`, `NotStarted`)), e.use(...T()));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByRole(`heading`, {
            name: `Instrument/artefact details`,
          }),
            await m(() =>
              p(e.getByLabelText(`Serial number`)).toHaveValue(`SN-100`),
            ),
            await t.click(e.getByRole(`radio`, { name: `No` })),
            await p(e.queryByLabelText(`Serial number`)).toBeNull(),
            await t.click(e.getByRole(`button`, { name: `Save and next` })),
            await m(() => p(x.observed.instrumentBodies).toHaveLength(1)),
            await p(x.observed.instrumentBodies[0]).toEqual({
              applicationId: g,
              isCompletingStep: !0,
              formStep: {
                ...y,
                serialNumber: void 0,
                hasSerialNumber: `No`,
                preferredInstrumentOrArtefactAvailabilityDate: `2099-06-01T00:00:00.000Z`,
              },
            }));
        },
      })),
      (F = E.story({
        parameters: {
          portal: { initialEntries: [`${_}/instrument-and-request`] },
        },
        beforeEach({ msw: e }) {
          (e.use(C(`Completed`, `NotStarted`, `NotStarted`)),
            e.use(
              ...T(v, {
                ...y,
                manufacturer: ``,
                preferredInstrumentOrArtefactAvailabilityDate: `2001-01-01T00:00:00Z`,
              }),
            ));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByRole(`heading`, {
            name: `Instrument/artefact details`,
          }),
            await m(() => p(e.getByLabelText(`Model`)).toHaveValue(`1524`)),
            await t.click(e.getByRole(`button`, { name: `Save and next` })),
            await p(
              await e.findByRole(`link`, { name: /Manufacturer/ }),
            ).toBeVisible(),
            await p(
              await e.findByRole(`link`, { name: /earlier than today/ }),
            ).toBeVisible(),
            await p(x.observed.instrumentBodies).toHaveLength(0));
          let n = e.getByLabelText(`Manufacturer`);
          (await m(() => p(n).toHaveAttribute(`aria-invalid`, `true`)),
            await p(n).toHaveAccessibleDescription(/Enter a manufacturer\./));
          let r = e.getByLabelText(
            `Preferred Instrument/artefact availability date (optional)`,
          );
          (await p(r).toHaveClass(`is-invalid`),
            await p(r).toHaveAccessibleDescription(
              /Cannot select a date earlier than today/,
            ));
        },
      })),
      (I = E.story({
        parameters: { portal: { initialEntries: [`${_}/summary`] } },
        beforeEach({ msw: e }) {
          (e.use(C(`Completed`, `Completed`, `NotStarted`)), e.use(...T()));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await p(await e.findByText(`Sam`)).toBeInTheDocument(),
            await p(await e.findByText(`Request details`)).toBeInTheDocument(),
            await p(e.getByText(`Dr`)).toBeInTheDocument(),
            await p(e.getByText(`Fluke`)).toBeInTheDocument(),
            await t.click(e.getByRole(`button`, { name: `Submit` })),
            await t.click(
              h(await h(document.body).findByRole(`dialog`)).getByRole(
                `button`,
                { name: `Yes, submit` },
              ),
            ),
            await p(
              await e.findByRole(`heading`, { name: `Submitted destination` }),
            ).toBeVisible(),
            await p(x.observed.submitBodies).toHaveLength(1),
            await p(x.observed.submitBodies[0]).toEqual({
              applicationId: g,
              isCompletingStep: !0,
              formStep: b,
            }));
        },
      })),
      (L = E.story({
        parameters: {
          portal: { initialEntries: [`${_}/instrument-and-request`] },
        },
        beforeEach({ msw: e }) {
          (e.use(C(`Completed`, `NotStarted`, `NotStarted`)), e.use(...T()));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByRole(`heading`, {
            name: `Instrument/artefact details`,
          }),
            await t.click(e.getByRole(`link`, { name: `Back` })),
            await p(
              await e.findByRole(`heading`, { name: `Organisation details` }),
            ).toBeVisible());
        },
      })),
      (R = [
        `OrganisationStepSavesAndMovesOn`,
        `OrganisationStepSaveAndExitSavesDraft`,
        `DifferentContactRequiresContactDetails`,
        `BranchAnswerIsRequiredForAnOrganisationWithSeveralBranches`,
        `InstrumentStepSavesPayloadWithApiDate`,
        `InstrumentCategoryChangeResetsTypeAndLocksOnNoMeasurement`,
        `CategoryChangeUntouchesInstrumentType`,
        `SerialNumberIsHiddenAndOmittedWhenNotAvailable`,
        `InstrumentStepBlocksInvalidSubmit`,
        `SummaryShowsAnswersAndSubmitsAfterConfirmation`,
        `BackLinkReturnsToPreviousStep`,
      ]),
      (D.input.parameters = {
        ...D.input.parameters,
        docs: {
          ...D.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  beforeEach({
    msw
  }) {
    msw.use(statuses('NotStarted', 'NotStarted', 'NotStarted'));
    msw.use(...wizardHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await expect(await canvas.findByText('Calibration Services Pty Ltd')).toBeVisible();
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Save and next'
    }));
    await expect(await canvas.findByRole('heading', {
      name: 'Instrument/artefact details'
    })).toBeVisible();
    await expect(state.observed.organisationBodies).toHaveLength(1);
    await expect(state.observed.organisationBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: true,
      formStep: organisationValues
    });
  }
})`,
            ...D.input.parameters?.docs?.source,
          },
        },
      }),
      (O.input.parameters = {
        ...O.input.parameters,
        docs: {
          ...O.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  beforeEach({
    msw
  }) {
    msw.use(statuses('NotStarted', 'NotStarted', 'NotStarted'));
    msw.use(...wizardHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByText('Calibration Services Pty Ltd');
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Save and exit',
      hidden: true
    }));
    await expect(await canvas.findByRole('heading', {
      name: 'Exit destination'
    })).toBeVisible();
    await expect(state.observed.organisationBodies).toHaveLength(1);
    await expect(state.observed.organisationBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: false,
      formStep: organisationValues
    });
  }
})`,
            ...O.input.parameters?.docs?.source,
          },
        },
      }),
      (k.input.parameters = {
        ...k.input.parameters,
        docs: {
          ...k.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  beforeEach({
    msw
  }) {
    msw.use(statuses('NotStarted', 'NotStarted', 'NotStarted'));
    msw.use(...wizardHandlers({
      ...organisationValues,
      isPrincipalContact: 'No',
      contact: {}
    }));
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByText('Calibration Services Pty Ltd');
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Save and next'
    }));
    await expect(await canvas.findByRole('link', {
      name: /First name/
    })).toBeVisible();
    await expect(state.observed.organisationBodies).toHaveLength(0);

    // Each missing contact field shows its message inline and is marked invalid.
    const requiredContactFields = [['First name', /First name is required/], ['Last name', /Last name is required/], ['Email', /Email address is required/]] as const;
    await Promise.all(requiredContactFields.map(async ([label, message]) => {
      const field = canvas.getByLabelText(label, {
        exact: false
      });
      await waitFor(() => expect(field).toHaveAttribute('aria-invalid', 'true'));
      await expect(field).toHaveAccessibleDescription(message);
    }));
  }
})`,
            ...k.input.parameters?.docs?.source,
          },
        },
      }),
      (A.input.parameters = {
        ...A.input.parameters,
        docs: {
          ...A.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  beforeEach({
    msw
  }) {
    msw.use(statuses('NotStarted', 'NotStarted', 'NotStarted'));
    msw.use(...wizardHandlers({
      ...organisationValues,
      organisationCount: 2
    }));
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByText('Calibration Services Pty Ltd');
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Save and next'
    }));
    await expect(await canvas.findByRole('link', {
      name: /correct branch\\/location/
    })).toBeVisible();
    const branchGroup = canvas.getByRole('radiogroup', {
      name: /correct branch or location/
    });
    await waitFor(() => expect(branchGroup).toHaveAttribute('aria-invalid', 'true'));
    await expect(branchGroup).toHaveAccessibleDescription(/Please confirm this is the correct branch\\/location\\./);
    await expect(state.observed.organisationBodies).toHaveLength(0);
    await userEvent.click(canvas.getByRole('radio', {
      name: /Yes, this is the correct/
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save and next'
    }));
    await expect(await canvas.findByRole('heading', {
      name: 'Instrument/artefact details'
    })).toBeVisible();
    await expect(state.observed.organisationBodies).toHaveLength(1);
  }
})`,
            ...A.input.parameters?.docs?.source,
          },
          description: {
            story: `With several branches the user must answer the branch radio; the answer is\r
not required when the organisation has a single branch (the other stories).`,
            ...A.input.parameters?.docs?.description,
          },
        },
      }),
      (j.input.parameters = {
        ...j.input.parameters,
        docs: {
          ...j.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: [\`\${BASE}/instrument-and-request\`]
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(statuses('Completed', 'NotStarted', 'NotStarted'));
    msw.use(...wizardHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByRole('heading', {
      name: 'Instrument/artefact details'
    });
    await waitFor(() => expect(canvas.getByLabelText('Manufacturer')).toHaveValue('Fluke'));
    await expect(canvas.getByLabelText('Preferred Instrument/artefact availability date (optional)')).toHaveValue('01/06/2099');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save and next'
    }));
    await expect(await canvas.findByRole('heading', {
      name: 'Summary and submit'
    })).toBeVisible();
    await expect(state.observed.instrumentBodies).toEqual([{
      applicationId: APPLICATION_ID,
      isCompletingStep: true,
      formStep: {
        ...instrumentValues,
        preferredInstrumentOrArtefactAvailabilityDate: '2099-06-01T00:00:00.000Z'
      }
    }]);
  }
})`,
            ...j.input.parameters?.docs?.source,
          },
        },
      }),
      (M.input.parameters = {
        ...M.input.parameters,
        docs: {
          ...M.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: [\`\${BASE}/instrument-and-request\`]
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(statuses('Completed', 'NotStarted', 'NotStarted'));
    msw.use(...wizardHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByRole('heading', {
      name: 'Instrument/artefact details'
    });
    await waitFor(() => expect(canvas.getByLabelText('Instrument/artefact type')).toHaveValue('digital-thermometer'));
    await userEvent.selectOptions(canvas.getByLabelText('Measurement category'), 'mass');
    await expect(canvas.getByLabelText('Instrument/artefact type')).toHaveValue('');
    await userEvent.selectOptions(canvas.getByLabelText('Measurement category'), 'no-measurement');
    const readOnlyType = await canvas.findByRole('textbox', {
      name: 'Instrument/artefact type'
    });
    await expect(readOnlyType).toHaveAttribute('readonly');
    await expect(readOnlyType).toHaveValue('No instrument/artefact type available');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save and exit',
      hidden: true
    }));
    await waitFor(() => expect(state.observed.instrumentBodies).toHaveLength(1));
    await expect(state.observed.instrumentBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: false,
      formStep: {
        ...instrumentValues,
        measurementCategory: 'no-measurement',
        instrumentOrArtefactType: 'no-instrument',
        preferredInstrumentOrArtefactAvailabilityDate: '2099-06-01T00:00:00.000Z'
      }
    });
  }
})`,
            ...M.input.parameters?.docs?.source,
          },
        },
      }),
      (N.input.parameters = {
        ...N.input.parameters,
        docs: {
          ...N.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: [\`\${BASE}/instrument-and-request\`]
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(statuses('Completed', 'NotStarted', 'NotStarted'));
    msw.use(...wizardHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByRole('heading', {
      name: 'Instrument/artefact details'
    });
    await waitFor(() => expect(canvas.getByLabelText('Instrument/artefact type')).toHaveValue('digital-thermometer'));
    await userEvent.selectOptions(canvas.getByLabelText('Measurement category'), 'mass');
    await userEvent.click(canvas.getByLabelText('Instrument/artefact type'));
    await userEvent.tab();
    const typeSelect = canvas.getByLabelText('Instrument/artefact type');
    await waitFor(() => expect(typeSelect).toHaveAccessibleDescription(/Instrument or artefact type/));
    await userEvent.selectOptions(canvas.getByLabelText('Measurement category'), 'electrical');
    await waitFor(() => expect(canvas.getByLabelText('Instrument/artefact type')).not.toHaveAccessibleDescription(/Instrument or artefact type/));
    await expect(canvas.getByLabelText('Instrument/artefact type')).toHaveValue('');
  }
})`,
            ...N.input.parameters?.docs?.source,
          },
          description: {
            story: `Changing the category clears the type and untouches it, so a message shown for\r
the touched, empty type goes away until the field is touched again.`,
            ...N.input.parameters?.docs?.description,
          },
        },
      }),
      (P.input.parameters = {
        ...P.input.parameters,
        docs: {
          ...P.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: [\`\${BASE}/instrument-and-request\`]
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(statuses('Completed', 'NotStarted', 'NotStarted'));
    msw.use(...wizardHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByRole('heading', {
      name: 'Instrument/artefact details'
    });
    await waitFor(() => expect(canvas.getByLabelText('Serial number')).toHaveValue('SN-100'));
    await userEvent.click(canvas.getByRole('radio', {
      name: 'No'
    }));
    await expect(canvas.queryByLabelText('Serial number')).toBeNull();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save and next'
    }));
    await waitFor(() => expect(state.observed.instrumentBodies).toHaveLength(1));
    await expect(state.observed.instrumentBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: true,
      formStep: {
        ...instrumentValues,
        // toEqual treats undefined as absent: the key must be omitted.
        serialNumber: undefined,
        hasSerialNumber: 'No',
        preferredInstrumentOrArtefactAvailabilityDate: '2099-06-01T00:00:00.000Z'
      }
    });
  }
})`,
            ...P.input.parameters?.docs?.source,
          },
        },
      }),
      (F.input.parameters = {
        ...F.input.parameters,
        docs: {
          ...F.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: [\`\${BASE}/instrument-and-request\`]
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(statuses('Completed', 'NotStarted', 'NotStarted'));
    msw.use(...wizardHandlers(organisationValues, {
      ...instrumentValues,
      manufacturer: '',
      preferredInstrumentOrArtefactAvailabilityDate: '2001-01-01T00:00:00Z'
    }));
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByRole('heading', {
      name: 'Instrument/artefact details'
    });
    await waitFor(() => expect(canvas.getByLabelText('Model')).toHaveValue('1524'));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save and next'
    }));
    await expect(await canvas.findByRole('link', {
      name: /Manufacturer/
    })).toBeVisible();
    await expect(await canvas.findByRole('link', {
      name: /earlier than today/
    })).toBeVisible();
    await expect(state.observed.instrumentBodies).toHaveLength(0);

    // The errors stay inline on their fields after the lookups have settled.
    const manufacturer = canvas.getByLabelText('Manufacturer');
    await waitFor(() => expect(manufacturer).toHaveAttribute('aria-invalid', 'true'));
    await expect(manufacturer).toHaveAccessibleDescription(/Enter a manufacturer\\./);
    const availability = canvas.getByLabelText('Preferred Instrument/artefact availability date (optional)');

    // The date input flags the error with Bootstrap's invalid class, not
    // aria-invalid (unchanged from the earlier date picker).
    await expect(availability).toHaveClass('is-invalid');
    await expect(availability).toHaveAccessibleDescription(/Cannot select a date earlier than today/);
  }
})`,
            ...F.input.parameters?.docs?.source,
          },
        },
      }),
      (I.input.parameters = {
        ...I.input.parameters,
        docs: {
          ...I.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: [\`\${BASE}/summary\`]
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(statuses('Completed', 'Completed', 'NotStarted'));
    msw.use(...wizardHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    // The summary form mounts with empty values under the loading overlay and fills
    // them once the step has loaded, so wait for loaded data rather than for a heading
    // that is always rendered.
    await expect(await canvas.findByText('Sam')).toBeInTheDocument();
    await expect(await canvas.findByText('Request details')).toBeInTheDocument();
    await expect(canvas.getByText('Dr')).toBeInTheDocument();
    await expect(canvas.getByText('Fluke')).toBeInTheDocument();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Submit'
    }));
    await userEvent.click(within(await within(document.body).findByRole('dialog')).getByRole('button', {
      name: 'Yes, submit'
    }));
    await expect(await canvas.findByRole('heading', {
      name: 'Submitted destination'
    })).toBeVisible();
    await expect(state.observed.submitBodies).toHaveLength(1);
    await expect(state.observed.submitBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: true,
      formStep: summaryValues
    });
  }
})`,
            ...I.input.parameters?.docs?.source,
          },
        },
      }),
      (L.input.parameters = {
        ...L.input.parameters,
        docs: {
          ...L.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: [\`\${BASE}/instrument-and-request\`]
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(statuses('Completed', 'NotStarted', 'NotStarted'));
    msw.use(...wizardHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByRole('heading', {
      name: 'Instrument/artefact details'
    });
    await userEvent.click(canvas.getByRole('link', {
      name: 'Back'
    }));
    await expect(await canvas.findByRole('heading', {
      name: 'Organisation details'
    })).toBeVisible();
  }
})`,
            ...L.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
z();
export {
  L as BackLinkReturnsToPreviousStep,
  A as BranchAnswerIsRequiredForAnOrganisationWithSeveralBranches,
  N as CategoryChangeUntouchesInstrumentType,
  k as DifferentContactRequiresContactDetails,
  M as InstrumentCategoryChangeResetsTypeAndLocksOnNoMeasurement,
  F as InstrumentStepBlocksInvalidSubmit,
  j as InstrumentStepSavesPayloadWithApiDate,
  O as OrganisationStepSaveAndExitSavesDraft,
  D as OrganisationStepSavesAndMovesOn,
  P as SerialNumberIsHiddenAndOmittedWhenNotAvailable,
  I as SummaryShowsAnswersAndSubmitsAfterConfirmation,
  R as __namedExportsOrder,
};
