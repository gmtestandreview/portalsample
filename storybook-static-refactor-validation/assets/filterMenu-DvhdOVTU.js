'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { dt as t, ht as n } from './iframe-CffCyD2k.js';
import { r, t as i } from './hooks-U-__0z3o.js';
import { n as a, t as o } from './types-DELf2zEt.js';
import {
  i as s,
  n as c,
  r as l,
  t as u,
} from './useFilterMenuController-DVvFx2We.js';
var d;
function f() {
  return (f = e(() => {
    (n(),
      a(),
      i(),
      l(),
      u(),
      (d = (e) => {
        let {
            containerClassName: n = ``,
            initialFilters: i,
            setInitialFilters: a,
            setCurrentPage: l,
          } = e,
          u = r(),
          {
            show: d,
            setShow: f,
            closeBtnRef: p,
            formValues: m,
            methods: h,
            onSubmit: g,
            handleClose: _,
            handleResetFilters: v,
          } = c({
            initialFilters: i,
            setInitialFilters: a,
            setCurrentPage: l,
            saveProfile: async (e) => {
              await u?.setUserProfile({ testingCalibrationDashboard: e });
            },
          }),
          y = [
            {
              label: `Show all statuses`,
              value: `allStatuses`,
              id: `filterStatusType-All`,
            },
            {
              label: `Quote request submitted`,
              value: t.Submitted,
              id: `filterStatusType-submitted`,
            },
            {
              label: `Awaiting customer action`,
              value: t.AwaitingClientInformation,
              id: `filterStatusType-awaiting`,
            },
            {
              label: `Quote offer is available`,
              value: t.QuoteAvailable,
              id: `filterStatusType-offer`,
            },
            {
              label: `Report is available`,
              value: t.ReportIssued,
              id: `filterStatusType-report-available`,
            },
          ];
        return s({
          containerClassName: n,
          initialFilters: i,
          formValues: m,
          methods: h,
          filterStatus: y,
          filterYear: [
            {
              label: `Show all years`,
              value: `allYears`,
              id: `filterYearType-All`,
            },
            {
              label: `Current year - 2025`,
              value: `2025`,
              id: `filterYearType-2025`,
            },
            {
              label: `Previous year - 2024`,
              value: `2024`,
              id: `filterYearType-2024`,
            },
          ],
          show: d,
          setShow: f,
          closeBtnRef: p,
          statusFilterDisabled:
            i?.filterActiveTab === o.Drafts ||
            i?.filterActiveTab === o.Instruments,
          yearClassName: `my-2`,
          handleClose: _,
          handleResetFilters: v,
          onSubmit: g,
        });
      }));
    try {
      ((d.displayName = `filterMenu`),
        (d.__docgenInfo = {
          description: `Provides filter controls for dashboard requests.`,
          displayName: `filterMenu`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/SearchFilter/filterMenu.tsx`,
          methods: [],
          props: {
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                  name: `SearchFilterProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                name: `SearchFilterProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                  name: `SearchFilterProps`,
                },
              ],
              description: ``,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                name: `SearchFilterProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            initialFilters: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                  name: `SearchFilterProps`,
                },
              ],
              description: ``,
              name: `initialFilters`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                name: `SearchFilterProps`,
              },
              required: !0,
              tags: {},
              type: { name: `UserProfile | undefined` },
            },
            setInitialFilters: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                  name: `SearchFilterProps`,
                },
              ],
              description: ``,
              name: `setInitialFilters`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                name: `SearchFilterProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `Dispatch<SetStateAction<UserProfile | undefined>>`,
              },
            },
            setCurrentPage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                  name: `SearchFilterProps`,
                },
              ],
              description: ``,
              name: `setCurrentPage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                name: `SearchFilterProps`,
              },
              required: !0,
              tags: {},
              type: { name: `Dispatch<SetStateAction<number>>` },
            },
            placeholder: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                  name: `SearchFilterProps`,
                },
              ],
              description: ``,
              name: `placeholder`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/types.ts`,
                name: `SearchFilterProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { f as n, d as t };
