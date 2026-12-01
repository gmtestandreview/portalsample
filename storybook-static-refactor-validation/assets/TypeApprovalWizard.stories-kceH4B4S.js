'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import {
  _t as t,
  a as n,
  gt as r,
  n as ee,
  r as i,
  s as te,
} from './iframe-CffCyD2k.js';
import { g as ne } from './react-runtime-CRRwjgl8.js';
import { o as a, s as re } from './browser-X-SPwIES.js';
import { n as o, t as s } from './ta-D7U8B3da.js';
var c,
  l,
  u,
  d,
  f,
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
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q;
function $() {
  return ($ = e(() => {
    (t(),
      re(),
      ee(),
      o(),
      n(),
      (c = ne()),
      ({ expect: l, waitFor: u, within: d } = __STORYBOOK_MODULE_TEST__),
      (f = `TA-2024-000555`),
      (p = `/ta/${f}`),
      (m = {
        abn: `12345678901`,
        name: `Gauge Makers Pty Ltd`,
        businessOrTradingName: `Gauge Makers`,
        branchOrLocationName: `Melbourne`,
        organisationCount: 1,
        isManufacturer: `Yes`,
        isPrincipalContact: `Yes`,
        isPrincipalInvoiceContact: `Yes`,
        currentContact: {
          title: `Ms`,
          firstName: `Taylor`,
          lastName: `Nguyen`,
          email: `taylor.nguyen@example.com`,
        },
        contact: {},
        invoiceContact: {},
      }),
      (h = [
        { id: `cat-weigh`, label: `Weighing instruments` },
        { id: `cat-meter`, label: `Utility meters` },
        { id: `cat-none`, label: `No measurement` },
      ]),
      (g = [
        {
          id: `type-scale`,
          label: `Non-automatic scale`,
          parentId: `cat-weigh`,
        },
        { id: `type-belt`, label: `Belt weigher`, parentId: `cat-weigh` },
        { id: `type-elec`, label: `Electricity meter`, parentId: `cat-meter` },
        { id: `type-none`, label: `No instrument`, parentId: `cat-none` },
      ]),
      (_ = [
        { id: `cert-1`, lookupName: `S 1/6A/91B` },
        { id: `cert-2`, lookupName: `S 2/6A/92C` },
      ]),
      (v = {
        patternApprovalType: `NewCertificate`,
        newSubOptions: [`CertificateofApproval`],
        instrumentCategory: `cat-weigh`,
        instrumentType: `type-scale`,
        make: `Acme`,
        model: `A-100`,
        summary: `A new scale`,
      }),
      (y = {
        form: {
          documents: [
            {
              id: `doc-1`,
              attachmentName: `drawing.pdf`,
              attachmentCategory: `Drawings`,
              attachmentMimeType: `application/pdf`,
              attachmentSize: `12 KB`,
            },
          ],
        },
      }),
      (b = {
        organisationAndContact: m,
        applicationAndInstrument: v,
        supportingDocuments: y,
      }),
      (x = {
        observed: {
          organisationBodies: [],
          applicationBodies: [],
          documentBodies: [],
          submitBodies: [],
        },
      }),
      (S = () => {
        x.observed = {
          organisationBodies: [],
          applicationBodies: [],
          documentBodies: [],
          submitBodies: [],
        };
      }),
      (C = (...e) =>
        r.get(`/api/request-for-pattern-approval/:id/step-statuses`, () =>
          a.json(e.map((e) => ({ status: e }))),
        )),
      (w =
        (e) =>
        async ({ request: t }) => (
          e.push(await t.json()),
          new a(null, { status: 204 })
        )),
      (T = ({
        organisation: e = m,
        application: t = v,
        documents: n = y,
      } = {}) => [
        r.get(`/api/lookup`, ({ request: e }) => {
          let t = new URL(e.url).searchParams.get(`LookupType`);
          return a.json(t === `PAPortalCategory` ? h : g);
        }),
        r.get(`/api/lookup/all-info-panel-content`, () => a.json([])),
        r.get(`/api/lookup/nmi-application`, () => a.json(_)),
        r.get(
          `/api/request-for-pattern-approval/:id/organisation-and-contact`,
          () => a.json(e),
        ),
        r.put(
          `/api/request-for-pattern-approval/:id/organisation-and-contact`,
          w(x.observed.organisationBodies),
        ),
        r.get(
          `/api/request-for-pattern-approval/:id/application-and-instrument`,
          () => a.json(t),
        ),
        r.put(
          `/api/request-for-pattern-approval/:id/application-and-instrument`,
          w(x.observed.applicationBodies),
        ),
        r.get(
          `/api/request-for-pattern-approval/:id/supporting-documents`,
          () => a.json(n),
        ),
        r.put(
          `/api/request-for-pattern-approval/:id/supporting-documents`,
          w(x.observed.documentBodies),
        ),
        r.get(`/api/request-for-pattern-approval/:id/summary`, () => a.json(b)),
        r.put(
          `/api/request-for-pattern-approval/:id/submit`,
          w(x.observed.submitBodies),
        ),
      ]),
      (E = i.meta({
        title: `Routes/TypeApproval/Wizard`,
        component: s,
        decorators: [te],
        beforeEach: () => (S(), S),
        parameters: {
          layout: `fullscreen`,
          docs: { story: { inline: !1 } },
          portal: {
            authenticated: !0,
            routePath: `/ta/:id/*`,
            initialEntries: [`${p}/organisation-details`],
            destinationRoutes: [
              {
                path: `/`,
                element: (0, c.jsx)(`h1`, { children: `Exit destination` }),
              },
              {
                path: `/ta/type-approval-success/:id`,
                element: (0, c.jsx)(`h1`, {
                  children: `Submitted destination`,
                }),
              },
              {
                path: `/not-found`,
                element: (0, c.jsx)(`h1`, {
                  children: `Not found destination`,
                }),
              },
            ],
          },
        },
      })),
      (D = async (e) => {
        await u(() =>
          l(e.getByRole(`radio`, { name: /^Manufacturer/ })).toBeChecked(),
        );
      }),
      (O = [`NotStarted`, `NotStarted`, `NotStarted`, `NotStarted`]),
      (k = [`Completed`, `NotStarted`, `NotStarted`, `NotStarted`]),
      (A = E.story({
        beforeEach({ msw: e }) {
          (e.use(C(...O)), e.use(...T()));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await D(e),
            await t.click(
              await e.findByRole(`button`, { name: `Save and next` }),
            ),
            await l(
              await e.findByRole(`heading`, { name: `Application details` }),
            ).toBeVisible(),
            await l(x.observed.organisationBodies).toHaveLength(1),
            await l(x.observed.organisationBodies[0]).toEqual({
              applicationId: f,
              isCompletingStep: !0,
              formStep: m,
            }));
        },
      })),
      (j = E.story({
        beforeEach({ msw: e }) {
          (e.use(C(...O)), e.use(...T()));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await D(e),
            await t.click(
              await e.findByRole(`button`, {
                name: `Save and exit`,
                hidden: !0,
              }),
            ),
            await l(
              await e.findByRole(`heading`, { name: `Exit destination` }),
            ).toBeVisible(),
            await l(x.observed.organisationBodies).toHaveLength(1),
            await l(x.observed.organisationBodies[0]).toEqual({
              applicationId: f,
              isCompletingStep: !1,
              formStep: m,
            }));
        },
      })),
      (M = {
        ...m,
        isManufacturer: `No`,
        authorisedAgent: { manufacturerName: `Agent Co`, abn: `11223344556` },
      }),
      (N = E.story({
        beforeEach({ msw: e }) {
          (e.use(C(...O)), e.use(...T({ organisation: M })));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await u(() =>
            l(
              e.getByRole(`radio`, { name: /^Authorised Agent/ }),
            ).toBeChecked(),
          ),
            await l(e.getByLabelText(`Manufacturer name`)).toHaveValue(
              `Agent Co`,
            ),
            await l(e.getByLabelText(`Company Identifier`)).toHaveValue(
              `11 223 344 556`,
            ),
            await t.click(e.getByRole(`radio`, { name: /^Manufacturer/ })),
            await l(e.queryByLabelText(`Manufacturer name`)).toBeNull(),
            await t.click(
              e.getByRole(`button`, { name: `Save and exit`, hidden: !0 }),
            ),
            await u(() => l(x.observed.organisationBodies).toHaveLength(1)),
            await l(x.observed.organisationBodies[0]).toEqual({
              applicationId: f,
              isCompletingStep: !1,
              formStep: { ...M, isManufacturer: `Yes` },
            }));
        },
      })),
      (P = E.story({
        beforeEach({ msw: e }) {
          (e.use(C(...O)), e.use(...T({ organisation: M })));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await u(() =>
            l(
              e.getByRole(`radio`, { name: /^Authorised Agent/ }),
            ).toBeChecked(),
          ),
            await t.type(e.getByLabelText(`Manufacturer name`), ` Ltd`),
            await t.click(
              e.getByRole(`button`, { name: `Save and exit`, hidden: !0 }),
            ),
            await u(() => l(x.observed.organisationBodies).toHaveLength(1)),
            await l(x.observed.organisationBodies[0]).toEqual({
              applicationId: f,
              isCompletingStep: !1,
              formStep: {
                ...M,
                authorisedAgent: {
                  manufacturerName: `Agent Co Ltd`,
                  abn: `11223344556`,
                },
              },
            }));
        },
      })),
      (F = E.story({
        beforeEach({ msw: e }) {
          (e.use(C(...O)),
            e.use(
              ...T({
                organisation: { ...m, isPrincipalContact: `No`, contact: {} },
              }),
            ));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await u(() =>
            l(
              e.getAllByRole(`radio`, {
                name: /A different contact person/,
              })[0],
            ).toBeChecked(),
          ),
            await t.click(
              await e.findByRole(`button`, { name: `Save and next` }),
            ),
            await l(
              await e.findByRole(`link`, { name: /First name/ }),
            ).toBeVisible(),
            await l(x.observed.organisationBodies).toHaveLength(0),
            await l(
              await e.findByRole(`link`, { name: /Last name/ }),
            ).toBeVisible(),
            await l(
              await e.findByRole(`link`, { name: /Email/ }),
            ).toBeVisible());
        },
      })),
      (I = E.story({
        beforeEach({ msw: e }) {
          (e.use(C(...O)),
            e.use(
              ...T({
                organisation: { ...m, isPrincipalContact: `No`, contact: {} },
              }),
            ));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await u(() =>
            l(
              e.getAllByRole(`radio`, {
                name: /A different contact person/,
              })[0],
            ).toBeChecked(),
          ),
            await t.click(
              await e.findByRole(`button`, { name: `Save and next` }),
            ),
            await e.findByRole(`link`, { name: /First name/ }));
          for (let [t, n] of [
            [`First name`, /First name/i],
            [`Last name`, /Last name/i],
            [`Email`, /Email/i],
          ]) {
            let r = e.getAllByLabelText(t, { exact: !1 })[0];
            (await u(() => l(r).toHaveAttribute(`aria-invalid`, `true`)),
              await l(r).toHaveAccessibleDescription(n));
          }
        },
      })),
      (L = E.story({
        parameters: {
          portal: { initialEntries: [`${p}/application-details`] },
        },
        beforeEach({ msw: e }) {
          (e.use(C(...k)), e.use(...T()));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByRole(`heading`, { name: `Instrument details` }),
            await u(() =>
              l(e.getByLabelText(`Instrument make (optional)`)).toHaveValue(
                `Acme`,
              ),
            ),
            await l(
              e.getByRole(`checkbox`, {
                name: /NMI Pattern Approval Certificate/,
              }),
            ).toBeChecked(),
            await t.click(
              e.getByRole(`checkbox`, { name: /Conversion Certificate/ }),
            ),
            await t.click(e.getByRole(`button`, { name: `Save and next` })),
            await l(
              await e.findByRole(`heading`, { name: `Supporting documents` }),
            ).toBeVisible(),
            await l(x.observed.applicationBodies).toEqual([
              {
                applicationId: f,
                isCompletingStep: !0,
                formStep: {
                  ...v,
                  newSubOptions: [
                    `CertificateofApproval`,
                    `ConversionCertificate`,
                  ],
                },
              },
            ]));
        },
      })),
      (R = E.story({
        parameters: {
          portal: { initialEntries: [`${p}/application-details`] },
        },
        beforeEach({ msw: e }) {
          (e.use(C(...k)), e.use(...T()));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByRole(`heading`, { name: `Instrument details` }),
            await u(() =>
              l(
                e.getByLabelText(`Select the type of your instrument`),
              ).toHaveValue(`type-scale`),
            ),
            await t.selectOptions(
              e.getByLabelText(`Select the category of your instrument`),
              `cat-meter`,
            ),
            await l(
              e.getByLabelText(`Select the type of your instrument`),
            ).toHaveValue(``),
            await t.selectOptions(
              e.getByLabelText(`Select the category of your instrument`),
              `cat-none`,
            ));
          let n = await e.findByRole(`textbox`, {
            name: `Select the type of your instrument`,
          });
          (await l(n).toHaveAttribute(`readonly`),
            await l(n).toHaveValue(`No instrument`),
            await t.click(
              e.getByRole(`button`, { name: `Save and exit`, hidden: !0 }),
            ),
            await u(() => l(x.observed.applicationBodies).toHaveLength(1)),
            await l(x.observed.applicationBodies[0]).toEqual({
              applicationId: f,
              isCompletingStep: !1,
              formStep: {
                ...v,
                instrumentCategory: `cat-none`,
                instrumentType: `type-none`,
              },
            }));
        },
      })),
      (z = E.story({
        parameters: {
          portal: { initialEntries: [`${p}/application-details`] },
        },
        beforeEach({ msw: e }) {
          (e.use(C(...k)), e.use(...T()));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByRole(`heading`, { name: `Instrument details` }),
            await u(() =>
              l(
                e.getByLabelText(`Select the type of your instrument`),
              ).toHaveValue(`type-scale`),
            ),
            await t.selectOptions(
              e.getByLabelText(`Select the category of your instrument`),
              `cat-meter`,
            ),
            await t.click(
              e.getByLabelText(`Select the type of your instrument`),
            ),
            await t.tab());
          let n = e.getByLabelText(`Select the type of your instrument`);
          (await u(() => l(n).toHaveAccessibleDescription(/instrument type/i)),
            await t.selectOptions(
              e.getByLabelText(`Select the category of your instrument`),
              `cat-weigh`,
            ),
            await u(() =>
              l(
                e.getByLabelText(`Select the type of your instrument`),
              ).not.toHaveAccessibleDescription(/instrument type/i),
            ),
            await l(
              e.getByLabelText(`Select the type of your instrument`),
            ).toHaveValue(``));
        },
      })),
      (B = E.story({
        parameters: {
          portal: { initialEntries: [`${p}/application-details`] },
        },
        beforeEach({ msw: e }) {
          (e.use(C(...k)), e.use(...T()));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByRole(`heading`, { name: `Instrument details` }),
            await u(() =>
              l(e.getByLabelText(`Summary of application`)).toHaveValue(
                `A new scale`,
              ),
            ),
            await t.clear(e.getByLabelText(`Summary of application`)),
            await t.click(e.getByRole(`button`, { name: `Save and next` })),
            await l(
              await e.findByRole(`link`, { name: /Summary/ }),
            ).toBeVisible(),
            await l(x.observed.applicationBodies).toHaveLength(0),
            await t.click(
              e.getByRole(`radio`, {
                name: /Variation or request a minor edit/,
              }),
            ),
            await u(() =>
              l(e.queryByRole(`link`, { name: /Summary/ })).toBeNull(),
            ),
            await l(
              e.getByRole(`radio`, { name: /New Certificate of Approval/ }),
            ).toBeChecked(),
            await l(e.getByLabelText(`Summary of application`)).toHaveValue(
              `A new scale`,
            ));
        },
      })),
      (V = E.story({
        parameters: {
          portal: { initialEntries: [`${p}/application-details`] },
        },
        beforeEach({ msw: e }) {
          (e.use(C(...k)), e.use(...T()));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByRole(`heading`, { name: `Instrument details` }),
            await u(() =>
              l(e.getByLabelText(`Summary of application`)).toHaveValue(
                `A new scale`,
              ),
            ),
            await t.click(e.getByRole(`radio`, { name: /Other options/ })),
            await l(
              e.getByRole(`radio`, { name: /Other options/ }),
            ).toBeChecked(),
            await t.click(
              e.getByRole(`button`, { name: `Save and exit`, hidden: !0 }),
            ),
            await u(() => l(x.observed.applicationBodies).toHaveLength(1)),
            await l(x.observed.applicationBodies[0]).toEqual({
              applicationId: f,
              isCompletingStep: !1,
              formStep: { ...v, patternApprovalType: `OtherApproval` },
            }));
        },
      })),
      (H = E.story({
        parameters: {
          portal: { initialEntries: [`${p}/application-details`] },
        },
        beforeEach({ msw: e }) {
          (e.use(C(...k)), e.use(...T({ application: {} })));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByRole(`heading`, { name: `Instrument details` }),
            await l(
              e.getByRole(`radio`, { name: /New Certificate of Approval/ }),
            ).toBeChecked(),
            await t.click(
              e.getByRole(`button`, { name: `Save and exit`, hidden: !0 }),
            ),
            await u(() => l(x.observed.applicationBodies).toHaveLength(1)),
            await l(x.observed.applicationBodies[0]).toEqual({
              applicationId: f,
              isCompletingStep: !1,
              formStep: { patternApprovalType: `NewCertificate` },
            }));
        },
      })),
      (U = E.story({
        parameters: {
          portal: { initialEntries: [`${p}/application-details`] },
        },
        beforeEach({ msw: e }) {
          (e.use(C(...k)),
            e.use(
              ...T({
                application: {
                  patternApprovalType: `Variation`,
                  varSubOptions: [`VariationtoanExistingCoA`],
                  summary: `Add a model`,
                },
              }),
            ));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByRole(`heading`, {
            name: `Variation details`,
            hidden: !0,
          }),
            await t.type(e.getByLabelText(`Certificate number`), `S 1/6A`),
            await t.click(
              e.getByRole(`button`, { name: `Save and exit`, hidden: !0 }),
            ),
            await u(() => l(x.observed.applicationBodies).toHaveLength(1)),
            await l(x.observed.applicationBodies[0]).toEqual({
              applicationId: f,
              isCompletingStep: !1,
              formStep: {
                patternApprovalType: `Variation`,
                varSubOptions: [`VariationtoanExistingCoA`],
                summary: `Add a model`,
                certificateNumber: `S 1/6A`,
              },
            }));
        },
      })),
      (W = E.story({
        parameters: {
          portal: { initialEntries: [`${p}/application-details`] },
        },
        beforeEach({ msw: e }) {
          (e.use(C(...k)),
            e.use(
              ...T({
                application: {
                  patternApprovalType: `Variation`,
                  varSubOptions: [`VariationtoanExistingCoA`],
                  summary: `Add a model`,
                },
              }),
            ));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByRole(`heading`, {
            name: `Variation details`,
            hidden: !0,
          }),
            await t.type(
              e.getByLabelText(`Certificate number`),
              `S 1/6A{Enter}`,
            ),
            await u(() => l(x.observed.applicationBodies).toHaveLength(1)),
            await l(x.observed.applicationBodies[0]).toEqual({
              applicationId: f,
              isCompletingStep: !0,
              formStep: {
                patternApprovalType: `Variation`,
                varSubOptions: [`VariationtoanExistingCoA`],
                summary: `Add a model`,
                certificateNumber: `S 1/6A`,
              },
            }));
        },
      })),
      (G = [`Completed`, `Completed`, `NotStarted`, `NotStarted`]),
      (K = [`Completed`, `Completed`, `Completed`, `NotStarted`]),
      (q = E.story({
        parameters: {
          portal: { initialEntries: [`${p}/supporting-documents`] },
        },
        beforeEach({ msw: e }) {
          (e.use(C(...G)), e.use(...T()));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await l(await e.findByText(`drawing.pdf`)).toBeVisible(),
            await t.click(
              e.getByRole(`button`, { name: `Save and exit`, hidden: !0 }),
            ),
            await u(() => l(x.observed.documentBodies).toHaveLength(1)),
            await l(x.observed.documentBodies[0]).toEqual({
              applicationId: f,
              isCompletingStep: !1,
              formStep: y,
            }));
        },
      })),
      (J = E.story({
        parameters: {
          portal: { initialEntries: [`${p}/supporting-documents`] },
        },
        beforeEach({ msw: e }) {
          (e.use(C(...G)),
            e.use(...T({ documents: { form: { documents: [] } } })));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByRole(`heading`, { name: `Supporting documents` }),
            await t.click(
              await e.findByRole(`button`, { name: `Save and next` }),
            ),
            await l(
              await e.findByRole(`heading`, { name: `Summary and submit` }),
            ).toBeVisible(),
            await l(x.observed.documentBodies).toEqual([
              { applicationId: f, isCompletingStep: !0, formStep: {} },
            ]));
        },
      })),
      (Y = E.story({
        parameters: { portal: { initialEntries: [`${p}/summary`] } },
        beforeEach({ msw: e }) {
          (e.use(C(...K)), e.use(...T()));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await l(await e.findByText(`Acme`)).toBeInTheDocument(),
            await t.click(await e.findByRole(`button`, { name: `Submit` })),
            await u(async () =>
              l(
                await d(document.body).findByText(
                  `Are you sure you want to submit this request?`,
                ),
              ).toBeVisible(),
            ),
            await l(x.observed.submitBodies).toHaveLength(0),
            await t.click(
              await d(document.body).findByRole(`button`, {
                name: `Yes, submit`,
              }),
            ),
            await l(
              await e.findByRole(`heading`, { name: `Submitted destination` }),
            ).toBeVisible(),
            await l(x.observed.submitBodies).toHaveLength(1),
            await l(x.observed.submitBodies[0]).toMatchObject({
              applicationId: f,
              isCompletingStep: !0,
              formStep: b,
            }),
            await l(x.observed.submitBodies[0]).not.toHaveProperty(
              `formStep.acceptNMIP106`,
            ));
        },
      })),
      (X = E.story({
        parameters: { portal: { initialEntries: [`${p}/summary`] } },
        beforeEach({ msw: e }) {
          (e.use(C(...K)), e.use(...T()));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          await l(await e.findByText(`Acme`)).toBeInTheDocument();
          let n = await e.findByRole(`checkbox`, {
            name: /I have read NMI P 106/,
          });
          (await t.click(n),
            await t.click(n),
            await t.click(e.getByRole(`button`, { name: `Submit` })),
            await l(
              (
                await e.findAllByText(
                  /You must accept NMI P 106 before submitting/,
                )
              )[0],
            ).toBeVisible(),
            await l(
              d(document.body).queryByText(
                `Are you sure you want to submit this request?`,
              ),
            ).toBeNull(),
            await l(x.observed.submitBodies).toHaveLength(0));
        },
      })),
      (Z = E.story({
        parameters: {
          portal: { initialEntries: [`${p}/application-details`] },
        },
        beforeEach({ msw: e }) {
          (e.use(C(...k)), e.use(...T()));
        },
        play: async ({ canvas: e, userEvent: t }) => {
          (await e.findByRole(`heading`, { name: `Instrument details` }),
            await u(() =>
              l(e.getByLabelText(`Summary of application`)).toHaveValue(
                `A new scale`,
              ),
            ),
            await t.click(e.getByRole(`link`, { name: `Back` })),
            await l(
              await e.findByRole(
                `radio`,
                { name: /^Manufacturer/ },
                { timeout: 5e3 },
              ),
            ).toBeVisible(),
            await l(
              e.queryByRole(`heading`, { name: `Instrument details` }),
            ).toBeNull());
        },
      })),
      (Q = [
        `OrganisationStepSavesAndMovesOn`,
        `OrganisationStepSaveAndExitSavesDraft`,
        `AuthorisedAgentFieldsFollowOrganisationType`,
        `AuthorisedAgentPayloadKeepsAgentFields`,
        `DifferentContactRequiresContactDetails`,
        `DifferentContactShowsInlineErrors`,
        `ApplicationStepSavesPayloadWithSubOptions`,
        `CategoryChangeResetsTypeAndLocksOnNoMeasurement`,
        `CategoryChangeUntouchesInstrumentType`,
        `ApplicationTypeChangeAfterFailedSubmitResetsToLoadedValues`,
        `ApplicationTypeChangeBeforeSubmitKeepsOtherValues`,
        `NewApplicationDefaultsToNewCertificateInPayload`,
        `VariationCertificateLookupSavesNumberAndId`,
        `VariationCertificateLookupEnterKeepsTextWithoutId`,
        `SupportingDocumentsStepSavesLoadedDocuments`,
        `SupportingDocumentsStepWithoutDocumentsStillSaves`,
        `SummarySubmitsAfterConfirmation`,
        `SummaryRejectsAnAcceptanceThatWasUnticked`,
        `BackLinkReturnsToPreviousStep`,
      ]),
      (A.input.parameters = {
        ...A.input.parameters,
        docs: {
          ...A.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  beforeEach({
    msw
  }) {
    msw.use(statuses(...orgSteps));
    msw.use(...wizardHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await waitForOrganisationLoaded(canvas);
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Save and next'
    }));
    await expect(await canvas.findByRole('heading', {
      name: 'Application details'
    })).toBeVisible();
    await expect(state.observed.organisationBodies).toHaveLength(1);
    await expect(state.observed.organisationBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: true,
      formStep: orgValues
    });
  }
})`,
            ...A.input.parameters?.docs?.source,
          },
        },
      }),
      (j.input.parameters = {
        ...j.input.parameters,
        docs: {
          ...j.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  beforeEach({
    msw
  }) {
    msw.use(statuses(...orgSteps));
    msw.use(...wizardHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await waitForOrganisationLoaded(canvas);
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
      formStep: orgValues
    });
  }
})`,
            ...j.input.parameters?.docs?.source,
          },
        },
      }),
      (N.input.parameters = {
        ...N.input.parameters,
        docs: {
          ...N.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  beforeEach({
    msw
  }) {
    msw.use(statuses(...orgSteps));
    msw.use(...wizardHandlers({
      organisation: agentValues
    }));
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await waitFor(() => expect(canvas.getByRole('radio', {
      name: /^Authorised Agent/
    })).toBeChecked());
    await expect(canvas.getByLabelText('Manufacturer name')).toHaveValue('Agent Co');
    await expect(canvas.getByLabelText('Company Identifier')).toHaveValue('11 223 344 556');
    await userEvent.click(canvas.getByRole('radio', {
      name: /^Manufacturer/
    }));
    await expect(canvas.queryByLabelText('Manufacturer name')).toBeNull();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save and exit',
      hidden: true
    }));
    await waitFor(() => expect(state.observed.organisationBodies).toHaveLength(1));
    await expect(state.observed.organisationBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: false,
      // Hidden agent fields are not stripped from the payload.
      formStep: {
        ...agentValues,
        isManufacturer: 'Yes'
      }
    });
  }
})`,
            ...N.input.parameters?.docs?.source,
          },
        },
      }),
      (P.input.parameters = {
        ...P.input.parameters,
        docs: {
          ...P.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  beforeEach({
    msw
  }) {
    msw.use(statuses(...orgSteps));
    msw.use(...wizardHandlers({
      organisation: agentValues
    }));
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await waitFor(() => expect(canvas.getByRole('radio', {
      name: /^Authorised Agent/
    })).toBeChecked());
    await userEvent.type(canvas.getByLabelText('Manufacturer name'), ' Ltd');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save and exit',
      hidden: true
    }));
    await waitFor(() => expect(state.observed.organisationBodies).toHaveLength(1));
    await expect(state.observed.organisationBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: false,
      formStep: {
        ...agentValues,
        authorisedAgent: {
          manufacturerName: 'Agent Co Ltd',
          abn: '11223344556'
        }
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
  beforeEach({
    msw
  }) {
    msw.use(statuses(...orgSteps));
    msw.use(...wizardHandlers({
      organisation: {
        ...orgValues,
        isPrincipalContact: 'No',
        contact: {}
      }
    }));
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await waitFor(() => expect(canvas.getAllByRole('radio', {
      name: /A different contact person/
    })[0]).toBeChecked());
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Save and next'
    }));
    await expect(await canvas.findByRole('link', {
      name: /First name/
    })).toBeVisible();
    await expect(state.observed.organisationBodies).toHaveLength(0);
    await expect(await canvas.findByRole('link', {
      name: /Last name/
    })).toBeVisible();
    await expect(await canvas.findByRole('link', {
      name: /Email/
    })).toBeVisible();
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
  beforeEach({
    msw
  }) {
    msw.use(statuses(...orgSteps));
    msw.use(...wizardHandlers({
      organisation: {
        ...orgValues,
        isPrincipalContact: 'No',
        contact: {}
      }
    }));
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await waitFor(() => expect(canvas.getAllByRole('radio', {
      name: /A different contact person/
    })[0]).toBeChecked());
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Save and next'
    }));
    await canvas.findByRole('link', {
      name: /First name/
    });
    for (const [label, message] of [['First name', /First name/i], ['Last name', /Last name/i], ['Email', /Email/i]] as const) {
      const field = canvas.getAllByLabelText(label, {
        exact: false
      })[0];
      await waitFor(() => expect(field).toHaveAttribute('aria-invalid', 'true'));
      await expect(field).toHaveAccessibleDescription(message);
    }
  }
})`,
            ...I.input.parameters?.docs?.source,
          },
          description: {
            story: `RHF deviation from the previous shell, which showed these fields in the error summary only:\r
each missing contact field now also carries \`aria-invalid\` and an accessible\r
description naming the problem.`,
            ...I.input.parameters?.docs?.description,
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
      initialEntries: [\`\${BASE}/application-details\`]
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(statuses(...appSteps));
    msw.use(...wizardHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByRole('heading', {
      name: 'Instrument details'
    });
    await waitFor(() => expect(canvas.getByLabelText('Instrument make (optional)')).toHaveValue('Acme'));
    await expect(canvas.getByRole('checkbox', {
      name: /NMI Pattern Approval Certificate/
    })).toBeChecked();
    await userEvent.click(canvas.getByRole('checkbox', {
      name: /Conversion Certificate/
    }));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save and next'
    }));
    await expect(await canvas.findByRole('heading', {
      name: 'Supporting documents'
    })).toBeVisible();
    await expect(state.observed.applicationBodies).toEqual([{
      applicationId: APPLICATION_ID,
      isCompletingStep: true,
      formStep: {
        ...applicationValues,
        newSubOptions: ['CertificateofApproval', 'ConversionCertificate']
      }
    }]);
  }
})`,
            ...L.input.parameters?.docs?.source,
          },
        },
      }),
      (R.input.parameters = {
        ...R.input.parameters,
        docs: {
          ...R.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: [\`\${BASE}/application-details\`]
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(statuses(...appSteps));
    msw.use(...wizardHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByRole('heading', {
      name: 'Instrument details'
    });
    await waitFor(() => expect(canvas.getByLabelText('Select the type of your instrument')).toHaveValue('type-scale'));
    await userEvent.selectOptions(canvas.getByLabelText('Select the category of your instrument'), 'cat-meter');
    await expect(canvas.getByLabelText('Select the type of your instrument')).toHaveValue('');
    await userEvent.selectOptions(canvas.getByLabelText('Select the category of your instrument'), 'cat-none');
    const lockedType = await canvas.findByRole('textbox', {
      name: 'Select the type of your instrument'
    });
    await expect(lockedType).toHaveAttribute('readonly');
    await expect(lockedType).toHaveValue('No instrument');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save and exit',
      hidden: true
    }));
    await waitFor(() => expect(state.observed.applicationBodies).toHaveLength(1));
    await expect(state.observed.applicationBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: false,
      formStep: {
        ...applicationValues,
        instrumentCategory: 'cat-none',
        instrumentType: 'type-none'
      }
    });
  }
})`,
            ...R.input.parameters?.docs?.source,
          },
        },
      }),
      (z.input.parameters = {
        ...z.input.parameters,
        docs: {
          ...z.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: [\`\${BASE}/application-details\`]
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(statuses(...appSteps));
    msw.use(...wizardHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByRole('heading', {
      name: 'Instrument details'
    });
    await waitFor(() => expect(canvas.getByLabelText('Select the type of your instrument')).toHaveValue('type-scale'));
    await userEvent.selectOptions(canvas.getByLabelText('Select the category of your instrument'), 'cat-meter');
    await userEvent.click(canvas.getByLabelText('Select the type of your instrument'));
    await userEvent.tab();
    const typeSelect = canvas.getByLabelText('Select the type of your instrument');
    await waitFor(() => expect(typeSelect).toHaveAccessibleDescription(/instrument type/i));
    await userEvent.selectOptions(canvas.getByLabelText('Select the category of your instrument'), 'cat-weigh');
    await waitFor(() => expect(canvas.getByLabelText('Select the type of your instrument')).not.toHaveAccessibleDescription(/instrument type/i));
    await expect(canvas.getByLabelText('Select the type of your instrument')).toHaveValue('');
  }
})`,
            ...z.input.parameters?.docs?.source,
          },
          description: {
            story: `Changing the category clears the type and untouches it, so a message shown for\r
the touched, empty type goes away until the field is touched again.`,
            ...z.input.parameters?.docs?.description,
          },
        },
      }),
      (B.input.parameters = {
        ...B.input.parameters,
        docs: {
          ...B.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: [\`\${BASE}/application-details\`]
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(statuses(...appSteps));
    msw.use(...wizardHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByRole('heading', {
      name: 'Instrument details'
    });
    await waitFor(() => expect(canvas.getByLabelText('Summary of application')).toHaveValue('A new scale'));
    await userEvent.clear(canvas.getByLabelText('Summary of application'));
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save and next'
    }));
    await expect(await canvas.findByRole('link', {
      name: /Summary/
    })).toBeVisible();
    await expect(state.observed.applicationBodies).toHaveLength(0);
    await userEvent.click(canvas.getByRole('radio', {
      name: /Variation or request a minor edit/
    }));
    await waitFor(() => expect(canvas.queryByRole('link', {
      name: /Summary/
    })).toBeNull());
    await expect(canvas.getByRole('radio', {
      name: /New Certificate of Approval/
    })).toBeChecked();
    await expect(canvas.getByLabelText('Summary of application')).toHaveValue('A new scale');
  }
})`,
            ...B.input.parameters?.docs?.source,
          },
          description: {
            story: `Pinned legacy quirk (design Q3): after a failed submit, picking another\r
application type calls \`resetForm({errors:{}, touched:{}})\`, which clears the\r
errors but also reverts every value (including the chosen type) to the loaded\r
values. The RHF shell must match until a change is approved.`,
            ...B.input.parameters?.docs?.description,
          },
        },
      }),
      (V.input.parameters = {
        ...V.input.parameters,
        docs: {
          ...V.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: [\`\${BASE}/application-details\`]
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(statuses(...appSteps));
    msw.use(...wizardHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByRole('heading', {
      name: 'Instrument details'
    });
    await waitFor(() => expect(canvas.getByLabelText('Summary of application')).toHaveValue('A new scale'));
    await userEvent.click(canvas.getByRole('radio', {
      name: /Other options/
    }));
    await expect(canvas.getByRole('radio', {
      name: /Other options/
    })).toBeChecked();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save and exit',
      hidden: true
    }));
    await waitFor(() => expect(state.observed.applicationBodies).toHaveLength(1));
    await expect(state.observed.applicationBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: false,
      formStep: {
        ...applicationValues,
        patternApprovalType: 'OtherApproval'
      }
    });
  }
})`,
            ...V.input.parameters?.docs?.source,
          },
          description: {
            story: `Without a failed submit the chosen type simply replaces the old one.`,
            ...V.input.parameters?.docs?.description,
          },
        },
      }),
      (H.input.parameters = {
        ...H.input.parameters,
        docs: {
          ...H.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: [\`\${BASE}/application-details\`]
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(statuses(...appSteps));
    msw.use(...wizardHandlers({
      application: {}
    }));
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByRole('heading', {
      name: 'Instrument details'
    });
    await expect(canvas.getByRole('radio', {
      name: /New Certificate of Approval/
    })).toBeChecked();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save and exit',
      hidden: true
    }));
    await waitFor(() => expect(state.observed.applicationBodies).toHaveLength(1));
    await expect(state.observed.applicationBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: false,
      formStep: {
        patternApprovalType: 'NewCertificate'
      }
    });
  }
})`,
            ...H.input.parameters?.docs?.source,
          },
        },
      }),
      (U.input.parameters = {
        ...U.input.parameters,
        docs: {
          ...U.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: [\`\${BASE}/application-details\`]
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(statuses(...appSteps));
    msw.use(...wizardHandlers({
      application: {
        patternApprovalType: 'Variation',
        varSubOptions: ['VariationtoanExistingCoA'],
        summary: 'Add a model'
      }
    }));
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByRole('heading', {
      name: 'Variation details',
      hidden: true
    });
    await userEvent.type(canvas.getByLabelText('Certificate number'), 'S 1/6A');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save and exit',
      hidden: true
    }));
    await waitFor(() => expect(state.observed.applicationBodies).toHaveLength(1));
    await expect(state.observed.applicationBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: false,
      formStep: {
        patternApprovalType: 'Variation',
        varSubOptions: ['VariationtoanExistingCoA'],
        summary: 'Add a model',
        certificateNumber: 'S 1/6A'
      }
    });
  }
})`,
            ...U.input.parameters?.docs?.source,
          },
        },
      }),
      (W.input.parameters = {
        ...W.input.parameters,
        docs: {
          ...W.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: [\`\${BASE}/application-details\`]
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(statuses(...appSteps));
    msw.use(...wizardHandlers({
      application: {
        patternApprovalType: 'Variation',
        varSubOptions: ['VariationtoanExistingCoA'],
        summary: 'Add a model'
      }
    }));
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByRole('heading', {
      name: 'Variation details',
      hidden: true
    });
    await userEvent.type(canvas.getByLabelText('Certificate number'), 'S 1/6A{Enter}');
    // Enter submits the step (Save and next) with the typed text and no id.
    await waitFor(() => expect(state.observed.applicationBodies).toHaveLength(1));
    await expect(state.observed.applicationBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: true,
      formStep: {
        patternApprovalType: 'Variation',
        varSubOptions: ['VariationtoanExistingCoA'],
        summary: 'Add a model',
        certificateNumber: 'S 1/6A'
      }
    });
  }
})`,
            ...W.input.parameters?.docs?.source,
          },
          description: {
            story: `Recorded deviation: the previous shell committed Enter on free text as the certificate id too.\r
The RHF lookup keeps the typed text only; an id is sent only for a chosen suggestion.`,
            ...W.input.parameters?.docs?.description,
          },
        },
      }),
      (q.input.parameters = {
        ...q.input.parameters,
        docs: {
          ...q.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: [\`\${BASE}/supporting-documents\`]
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(statuses(...docSteps));
    msw.use(...wizardHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await expect(await canvas.findByText('drawing.pdf')).toBeVisible();
    await userEvent.click(canvas.getByRole('button', {
      name: 'Save and exit',
      hidden: true
    }));
    await waitFor(() => expect(state.observed.documentBodies).toHaveLength(1));
    await expect(state.observed.documentBodies[0]).toEqual({
      applicationId: APPLICATION_ID,
      isCompletingStep: false,
      formStep: documentsValues
    });
  }
})`,
            ...q.input.parameters?.docs?.source,
          },
        },
      }),
      (J.input.parameters = {
        ...J.input.parameters,
        docs: {
          ...J.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: [\`\${BASE}/supporting-documents\`]
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(statuses(...docSteps));
    msw.use(...wizardHandlers({
      documents: {
        form: {
          documents: []
        }
      }
    }));
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByRole('heading', {
      name: 'Supporting documents'
    });
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Save and next'
    }));
    await expect(await canvas.findByRole('heading', {
      name: 'Summary and submit'
    })).toBeVisible();
    await expect(state.observed.documentBodies).toEqual([{
      applicationId: APPLICATION_ID,
      isCompletingStep: true,
      formStep: {}
    }]);
  }
})`,
            ...J.input.parameters?.docs?.source,
          },
          description: {
            story: `Pinned legacy behaviour: the wizard step does not block "Save and next" when no\r
document has been uploaded (the required-document message is only raised by the\r
upload controls themselves), so the empty list is saved and the summary opens.`,
            ...J.input.parameters?.docs?.description,
          },
        },
      }),
      (Y.input.parameters = {
        ...Y.input.parameters,
        docs: {
          ...Y.input.parameters?.docs,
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
    msw.use(statuses(...summarySteps));
    msw.use(...wizardHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await expect(await canvas.findByText('Acme')).toBeInTheDocument();
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Submit'
    }));
    await waitFor(async () => expect(await within(document.body).findByText('Are you sure you want to submit this request?')).toBeVisible());
    await expect(state.observed.submitBodies).toHaveLength(0);
    await userEvent.click(await within(document.body).findByRole('button', {
      name: 'Yes, submit'
    }));
    await expect(await canvas.findByRole('heading', {
      name: 'Submitted destination'
    })).toBeVisible();
    await expect(state.observed.submitBodies).toHaveLength(1);
    // The loaded summary also carries the instrument lookup lists, which the form
    // sends back as part of the step.
    await expect(state.observed.submitBodies[0]).toMatchObject({
      applicationId: APPLICATION_ID,
      isCompletingStep: true,
      formStep: summaryValues
    });
    await expect(state.observed.submitBodies[0]).not.toHaveProperty('formStep.acceptNMIP106');
  }
})`,
            ...Y.input.parameters?.docs?.source,
          },
          description: {
            story: `Pinned legacy behaviour: the acceptance rules are \`boolean().oneOf([true])\`, which\r
passes an acceptance that was never touched, so an untouched summary submits after\r
the confirmation dialog and the payload carries no acceptance flags.`,
            ...Y.input.parameters?.docs?.description,
          },
        },
      }),
      (X.input.parameters = {
        ...X.input.parameters,
        docs: {
          ...X.input.parameters?.docs,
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
    msw.use(statuses(...summarySteps));
    msw.use(...wizardHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await expect(await canvas.findByText('Acme')).toBeInTheDocument();
    const nmiP106 = await canvas.findByRole('checkbox', {
      name: /I have read NMI P 106/
    });
    await userEvent.click(nmiP106);
    await userEvent.click(nmiP106);
    await userEvent.click(canvas.getByRole('button', {
      name: 'Submit'
    }));
    await expect((await canvas.findAllByText(/You must accept NMI P 106 before submitting/))[0]).toBeVisible();
    await expect(within(document.body).queryByText('Are you sure you want to submit this request?')).toBeNull();
    await expect(state.observed.submitBodies).toHaveLength(0);
  }
})`,
            ...X.input.parameters?.docs?.source,
          },
        },
      }),
      (Z.input.parameters = {
        ...Z.input.parameters,
        docs: {
          ...Z.input.parameters?.docs,
          source: {
            originalSource: `meta.story({
  parameters: {
    portal: {
      initialEntries: [\`\${BASE}/application-details\`]
    }
  },
  beforeEach({
    msw
  }) {
    msw.use(statuses(...appSteps));
    msw.use(...wizardHandlers());
  },
  play: async ({
    canvas,
    userEvent
  }) => {
    await canvas.findByRole('heading', {
      name: 'Instrument details'
    });
    await waitFor(() => expect(canvas.getByLabelText('Summary of application')).toHaveValue('A new scale'));
    await userEvent.click(canvas.getByRole('link', {
      name: 'Back'
    }));
    await expect(await canvas.findByRole('radio', {
      name: /^Manufacturer/
    }, {
      timeout: 5000
    })).toBeVisible();
    await expect(canvas.queryByRole('heading', {
      name: 'Instrument details'
    })).toBeNull();
  }
})`,
            ...Z.input.parameters?.docs?.source,
          },
        },
      }));
  }))();
}
$();
export {
  L as ApplicationStepSavesPayloadWithSubOptions,
  B as ApplicationTypeChangeAfterFailedSubmitResetsToLoadedValues,
  V as ApplicationTypeChangeBeforeSubmitKeepsOtherValues,
  N as AuthorisedAgentFieldsFollowOrganisationType,
  P as AuthorisedAgentPayloadKeepsAgentFields,
  Z as BackLinkReturnsToPreviousStep,
  R as CategoryChangeResetsTypeAndLocksOnNoMeasurement,
  z as CategoryChangeUntouchesInstrumentType,
  F as DifferentContactRequiresContactDetails,
  I as DifferentContactShowsInlineErrors,
  H as NewApplicationDefaultsToNewCertificateInPayload,
  j as OrganisationStepSaveAndExitSavesDraft,
  A as OrganisationStepSavesAndMovesOn,
  X as SummaryRejectsAnAcceptanceThatWasUnticked,
  Y as SummarySubmitsAfterConfirmation,
  q as SupportingDocumentsStepSavesLoadedDocuments,
  J as SupportingDocumentsStepWithoutDocumentsStillSaves,
  W as VariationCertificateLookupEnterKeepsTextWithoutId,
  U as VariationCertificateLookupSavesNumberAndId,
  Q as __namedExportsOrder,
};
