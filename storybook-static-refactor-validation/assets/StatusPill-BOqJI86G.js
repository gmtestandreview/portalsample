'use client';
import { n as e } from './rolldown-runtime-DDwgbJsN.js';
import { L as t, M as n, P as r } from './iframe-CffCyD2k.js';
import { g as i } from './react-runtime-CRRwjgl8.js';
var a, o, s, c;
function l() {
  return (l = e(() => {
    (t(),
      (a = i()),
      (o = new Map([
        [
          `Withdrawn`,
          {
            background: `bg-secondary`,
            text: `text-light`,
            label: n.ReportWithdrawn,
            tone: `neutral`,
          },
        ],
        ...[`Quote offer is accepted`, `Quote - Accepted`].map((e) => [
          e,
          {
            background: `bg-success-dark`,
            text: `text-light`,
            label: n.QuoteAccepted,
            tone: `success`,
          },
        ]),
        ...[`Report is available`, `Report - Issued`, `Issued`].map((e) => [
          e,
          {
            background: `bg-success-dark`,
            text: `text-light`,
            label: n.ReportIssued,
            tone: `success`,
          },
        ]),
        ...[`Report is in-progress`, `Report - In progress`].map((e) => [
          e,
          {
            background: `bg-success-dark`,
            text: `text-light`,
            label: n.ReportInProgress,
            tone: `success`,
          },
        ]),
        ...[`Instrument/Artefact received`, `Artefact - Received`].map((e) => [
          e,
          {
            background: `bg-success-dark`,
            text: `text-light`,
            label: n.ArtifactReceived,
            tone: `success`,
          },
        ]),
        [
          `Quote request drafted`,
          {
            background: `bg-light`,
            text: `text-dark`,
            label: n.QuoteDrafted,
            tone: `neutral`,
          },
        ],
        ...[`Quote offer is available`, `Quote - Available`].map((e) => [
          e,
          {
            background: `bg-info`,
            text: `text-light`,
            label: n.QuoteAvailable,
            tone: `neutral`,
          },
        ]),
        ...[`Quote offer declined`, `Quote - Declined`].map((e) => [
          e,
          {
            background: `bg-danger`,
            text: `text-light`,
            label: n.QuoteDeclined,
            tone: `warning`,
          },
        ]),
        ...[`Quote offer expired`, `Quote - Expired`].map((e) => [
          e,
          {
            background: `bg-danger-light`,
            text: `text-dark`,
            label: n.QuoteExpired,
            tone: `warning`,
          },
        ]),
        ...[`Quote request submitted`, `Submitted`].map((e) => [
          e,
          {
            background: `bg-info`,
            text: `text-light`,
            label: n.QuoteSubmitted,
            tone: `neutral`,
          },
        ]),
        ...[`Report is withdrawn`, `Report - Withdrawn`].map((e) => [
          e,
          {
            background: `bg-success-dark`,
            text: `text-light`,
            label: n.ReportWithdrawn,
            tone: `success`,
          },
        ]),
        [
          `Draft`,
          {
            background: `bg-light`,
            text: `text-dark`,
            label: r.PaDraft,
            tone: `neutral`,
          },
        ],
      ])),
      (s = (e) =>
        o.get(e) ?? {
          background: `bg-info`,
          text: `text-light`,
          label: e,
          tone: `neutral`,
        }),
      (c = ({ status: e, className: t }) => {
        let n = s(e),
          r = [`badge`, `rounded-pill`, n.background, n.text, t]
            .filter(Boolean)
            .join(` `);
        return (0, a.jsx)(`span`, {
          className: r,
          'data-tone': n.tone,
          children: n.label,
        });
      }));
    try {
      ((c.displayName = `StatusPill`),
        (c.__docgenInfo = {
          description: `Presents a compact, colour-coded label for request, quote, report, and
pattern-approval workflow states.`,
          displayName: `StatusPill`,
          filePath: `C:/Users/gregm/offline-site-robots-off/portal.measurement.gov.au/source-map-capture/portal.measurement.gov.au/.worktrees/w4-account-contact/ClientApp/src/components/Pill/StatusPill.tsx`,
          methods: [],
          props: {
            status: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Pill/StatusPill.tsx`,
                  name: `StatusPillProps`,
                },
              ],
              description: `Workflow status whose label and semantic colour are displayed. Unknown strings use the informational treatment.`,
              name: `status`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Pill/StatusPill.tsx`,
                name: `StatusPillProps`,
              },
              required: !0,
              tags: {},
              type: { name: `string` },
            },
            className: {
              defaultValue: null,
              declarations: [
                {
                  fileName: `w4-account-contact/ClientApp/src/components/Pill/StatusPill.tsx`,
                  name: `StatusPillProps`,
                },
              ],
              description: `Optional CSS classes applied to the rendered badge.`,
              name: `className`,
              parent: {
                fileName: `w4-account-contact/ClientApp/src/components/Pill/StatusPill.tsx`,
                name: `StatusPillProps`,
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
export { l as n, c as t };
