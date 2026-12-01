'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { et as t, ht as n } from './iframe-CffCyD2k.js';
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
              await u?.setUserProfile({ patternApprovalDashboard: e });
            },
          }),
          y = [
            {
              label: `Show all statuses`,
              value: `allStatuses`,
              id: `filterStatusType-All`,
            },
            {
              label: `On hold - waiting on customer`,
              value: t.OnHold,
              id: `filterStatusType-awaiting`,
            },
            {
              label: `In progress - with NMI`,
              value: t.InProgress,
              id: `filterStatusType-inprogress`,
            },
            {
              label: `Completed`,
              value: t.Completed,
              id: `filterStatusType-completed`,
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
              label: `Within 2 years`,
              value: `withintwoyears`,
              id: `filterYearType-withintwoyears`,
            },
            {
              label: `Older than 2 years`,
              value: `olderthantwoyears`,
              id: `filterYearType-olderthantwoyears`,
            },
          ],
          show: d,
          setShow: f,
          closeBtnRef: p,
          statusFilterDisabled: i?.filterActiveTab === o.Drafts,
          handleClose: _,
          handleResetFilters: v,
          onSubmit: g,
        });
      }));
    try {
      ((d.displayName = `paFilterMenu`),
        (d.__docgenInfo = {
          description: `Provides filter controls for pattern approval dashboard requests.`,
          displayName: `paFilterMenu`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/SearchFilter/TypeApproval/paFilterMenu.tsx`,
          methods: [],
          props: {
            containerClassName: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/TypeApproval/paFilterMenuProps.ts`,
                  name: `PaFilterMenuProps`,
                },
              ],
              description: ``,
              name: `containerClassName`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/TypeApproval/paFilterMenuProps.ts`,
                name: `PaFilterMenuProps`,
              },
              required: !1,
              tags: {},
              type: { name: `string | undefined` },
            },
            initialFilters: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/TypeApproval/paFilterMenuProps.ts`,
                  name: `PaFilterMenuProps`,
                },
              ],
              description: ``,
              name: `initialFilters`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/TypeApproval/paFilterMenuProps.ts`,
                name: `PaFilterMenuProps`,
              },
              required: !0,
              tags: {},
              type: { name: `PatternApprovalDashboardDto | undefined` },
            },
            setInitialFilters: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/TypeApproval/paFilterMenuProps.ts`,
                  name: `PaFilterMenuProps`,
                },
              ],
              description: ``,
              name: `setInitialFilters`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/TypeApproval/paFilterMenuProps.ts`,
                name: `PaFilterMenuProps`,
              },
              required: !0,
              tags: {},
              type: {
                name: `Dispatch<SetStateAction<PatternApprovalDashboardDto | undefined>>`,
              },
            },
            setCurrentPage: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/TypeApproval/paFilterMenuProps.ts`,
                  name: `PaFilterMenuProps`,
                },
              ],
              description: ``,
              name: `setCurrentPage`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/SearchFilter/TypeApproval/paFilterMenuProps.ts`,
                name: `PaFilterMenuProps`,
              },
              required: !0,
              tags: {},
              type: { name: `Dispatch<SetStateAction<number>>` },
            },
          },
          tags: {},
        }));
    } catch {}
  }))();
}
export { f as n, d as t };
