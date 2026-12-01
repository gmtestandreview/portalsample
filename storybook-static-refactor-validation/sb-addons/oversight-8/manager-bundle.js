try {
  (() => {
    var br = __REACT__,
      {
        Children: Sr,
        Component: kr,
        Fragment: v,
        Profiler: xr,
        PureComponent: Tr,
        StrictMode: wr,
        Suspense: Ir,
        __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: $r,
        act: Or,
        cloneElement: _r,
        createContext: Cr,
        createElement: o,
        createFactory: Pr,
        createRef: Ar,
        forwardRef: Mr,
        isValidElement: Nr,
        lazy: Dr,
        memo: Lr,
        startTransition: jr,
        unstable_act: Fr,
        useCallback: Br,
        useContext: zr,
        useDebugValue: Ur,
        useDeferredValue: Hr,
        useEffect: Q,
        useId: Wr,
        useImperativeHandle: qr,
        useInsertionEffect: Kr,
        useLayoutEffect: Yr,
        useMemo: Gr,
        useReducer: Vr,
        useRef: Jr,
        useState: X,
        useSyncExternalStore: Zr,
        useTransition: Qr,
        version: Xr,
      } = __REACT__;
    var nn = __STORYBOOK_API__,
      {
        ActiveTabs: on,
        Consumer: an,
        ManagerContext: sn,
        Provider: cn,
        RequestResponseError: ln,
        Tag: un,
        addons: A,
        combineParameters: dn,
        controlOrMetaKey: pn,
        controlOrMetaSymbol: fn,
        eventMatchesShortcut: mn,
        eventToShortcut: gn,
        experimental_MockUniversalStore: hn,
        experimental_UniversalStore: yn,
        experimental_getStatusStore: vn,
        experimental_getTestProviderStore: En,
        experimental_requestResponse: Rn,
        experimental_useStatusStore: bn,
        experimental_useTestProviderStore: Sn,
        experimental_useUniversalStore: kn,
        getService: ee,
        internal_checklistStore: xn,
        internal_fullStatusStore: Tn,
        internal_fullTestProviderStore: wn,
        internal_universalChecklistStore: In,
        internal_universalStatusStore: $n,
        internal_universalTestProviderStore: On,
        isMacLike: _n,
        isShortcutTaken: Cn,
        keyToSymbol: Pn,
        merge: An,
        mockChannel: Mn,
        optionOrAltSymbol: Nn,
        registerService: Dn,
        shortcutMatchesShortcut: Ln,
        shortcutToAriaKeyshortcuts: jn,
        shortcutToHumanString: Fn,
        types: te,
        useAddonState: Bn,
        useArgTypes: zn,
        useArgs: Un,
        useChannel: Hn,
        useGlobalTypes: Wn,
        useGlobals: qn,
        useParameter: Kn,
        useServiceCommand: Yn,
        useServiceQuery: Gn,
        useSharedState: Vn,
        useStoryPrepared: Jn,
        useStorybookApi: q,
        useStorybookState: re,
      } = __STORYBOOK_API__;
    var eo = __STORYBOOK_COMPONENTS__,
      {
        A: to,
        AbstractToolbar: ro,
        ActionBar: no,
        ActionList: oo,
        AddonPanel: ne,
        Badge: z,
        Bar: ao,
        Blockquote: io,
        Button: so,
        Card: co,
        ClipboardCode: lo,
        Code: uo,
        Collapsible: po,
        DL: fo,
        Div: mo,
        DocumentWrapper: go,
        EmptyTabContent: oe,
        ErrorFormatter: ho,
        FlexBar: yo,
        Form: vo,
        H1: Eo,
        H2: Ro,
        H3: bo,
        H4: So,
        H5: ko,
        H6: xo,
        HR: To,
        IconButton: wo,
        Img: Io,
        LI: $o,
        Link: Oo,
        ListItem: _o,
        Loader: Co,
        Modal: Po,
        ModalDecorator: Ao,
        OL: Mo,
        P: No,
        Placeholder: Do,
        Popover: Lo,
        PopoverProvider: jo,
        Pre: Fo,
        ProgressSpinner: Bo,
        ResetWrapper: zo,
        ScrollArea: Uo,
        Select: Ho,
        Separator: Wo,
        Spaced: qo,
        Span: Ko,
        StatelessTab: Yo,
        StatelessTabList: Go,
        StatelessTabPanel: Vo,
        StatelessTabsView: Jo,
        StorybookIcon: Zo,
        StorybookLogo: Qo,
        SyntaxHighlighter: Xo,
        TT: ea,
        TabBar: ta,
        TabButton: ra,
        TabList: na,
        TabPanel: oa,
        TabWrapper: aa,
        Table: ia,
        Tabs: sa,
        TabsState: ca,
        TabsView: la,
        ToggleButton: ua,
        Toolbar: da,
        Tooltip: pa,
        TooltipLinkList: fa,
        TooltipMessage: ma,
        TooltipNote: ae,
        TooltipProvider: ie,
        UL: ga,
        WithTooltip: ha,
        WithTooltipPure: ya,
        Zoom: va,
        codeCommon: Ea,
        components: Ra,
        convertToReactAriaPlacement: ba,
        createCopyToClipboardFunction: Sa,
        getStoryHref: ka,
        interleaveSeparators: xa,
        nameSpaceClassNames: Ta,
        resetComponents: wa,
        useCopyButton: Ia,
        useTabsState: $a,
        withReset: Oa,
      } = __STORYBOOK_COMPONENTS__;
    var Ma = __STORYBOOK_THEMING__,
      {
        CacheProvider: Na,
        ClassNames: Da,
        Global: La,
        ThemeProvider: ja,
        background: Fa,
        color: Ba,
        convert: za,
        create: Ua,
        createCache: Ha,
        createGlobal: Wa,
        createReset: qa,
        css: Ka,
        darken: Ya,
        ensure: Ga,
        getPreferredColorScheme: Va,
        ignoreSsrWarning: Ja,
        isPropValid: Za,
        jsx: Qa,
        keyframes: Xa,
        lighten: ei,
        srOnlyStyles: ti,
        srOnlyUnsetStyles: ri,
        styled: g,
        themes: ni,
        tokens: oi,
        typography: ai,
        useTheme: ii,
        withTheme: si,
      } = __STORYBOOK_THEMING__;
    function xe(e) {
      let t = e.v;
      return t == null
        ? { kind: 'inline' }
        : t === 0
          ? { kind: 'inline' }
          : t === 1
            ? { kind: 'ref' }
            : { kind: 'unsupported', version: t };
    }
    function D(e) {
      for (let t of (e ?? '').split(/\r?\n|\r/)) {
        let r = t.trim();
        if (r) return r;
      }
      return null;
    }
    var We = /^(File:\s*\S+|Error:)$/;
    function qe(e) {
      let t = null;
      for (let r of (e ?? '').split(/\r?\n|\r/)) {
        let n = r.trim();
        if (n) {
          if (We.test(n)) {
            t ??= n;
            continue;
          }
          return n;
        }
      }
      return t;
    }
    function se(e, t) {
      let r = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`(^|\\W)${r}(\\W|$)`).test(e);
    }
    function U(e, t) {
      let r = qe(t),
        n = D(e);
      return n === null
        ? r
        : r === null || se(n, r)
          ? n
          : se(r, n)
            ? r
            : `${n}: ${r}`;
    }
    function ce(e) {
      return typeof e == 'string' && e.trim() !== '' ? e : null;
    }
    function H(e) {
      return e.reactDocgen ?? e.reactDocgenTypescript ?? e.reactComponentMeta;
    }
    function G(e) {
      return e.filePath ?? e.definedInFile;
    }
    function le(e) {
      if (e == null) return null;
      if (typeof e == 'string') return e;
      if (typeof e == 'object') {
        let { message: t, name: r } = e;
        if (typeof t == 'string' && t) return t;
        if (typeof r == 'string' && r) return r;
      }
      return String(e);
    }
    function ue(e) {
      if (e !== null && typeof e == 'object') {
        let { name: t } = e;
        if (typeof t == 'string' && t) return t;
      }
      return null;
    }
    function Ke(e) {
      return e === !0 || e == null
        ? ''
        : Array.isArray(e)
          ? e.map((t) => (t === !0 || t == null ? '' : String(t))).join(`
`)
          : String(e);
    }
    function de(e) {
      let t = {};
      for (let [r, n] of Object.entries(e ?? {})) t[r] = Ke(n);
      return t;
    }
    function Ye(e) {
      for (let t of Object.values(e.components ?? {})) {
        let r = H(t);
        if (!r) continue;
        let n = G(r);
        if (n)
          for (let a of Object.values(r.props ?? {}))
            for (let c of a.declarations ?? []) {
              let s = c.fileName;
              if (s) {
                if (n === s) return '';
                if (n.endsWith(`/${s}`)) return n.slice(0, n.length - s.length);
              }
            }
      }
      return null;
    }
    function Ge(e) {
      let t = e.meta?.docgen;
      if (typeof t == 'string' && t.trim() !== '') return t.trim();
      let r = new Set();
      for (let n of Object.values(e.components ?? {}))
        n.reactDocgenTypescript
          ? r.add('react-docgen-typescript')
          : n.reactDocgen
            ? r.add('react-docgen')
            : n.reactComponentMeta && r.add('react-component-meta');
      return r.size === 1 ? [...r][0] : null;
    }
    function Y(e) {
      return e !== null && typeof e == 'object' && !Array.isArray(e);
    }
    function Ve(e) {
      let t = 0,
        r = !1,
        n = !1,
        a = !1,
        c = !1,
        s = [];
      for (let i of Object.values(e.components ?? {})) {
        let p = H(i);
        if (p) {
          ((r = !0), Y(p.props) && (n = !0));
          for (let d of Object.values(Y(p.props) ? p.props : {}))
            if (
              !(d === null || typeof d != 'object') &&
              ((t += 1),
              t === 1 && (s = Object.keys(d)),
              typeof d.description == 'string' && (a = !0),
              typeof d.required == 'boolean' && (c = !0),
              a && c)
            )
              return { propShape: 'known' };
        }
      }
      let l = (i) => ({
        propShape: 'unrecognized',
        issue: {
          componentId: null,
          expected:
            'a prop payload carrying "description" as a string and "required" as a boolean',
          got: `${i}. prop-descriptions-missing and required-prop-undocumented did not run`,
        },
      });
      if (r && !n) return l('no payload carries a "props" object');
      if (t === 0) return { propShape: 'known' };
      let m = [!a && 'a string "description"', !c && 'a boolean "required"']
        .filter(Boolean)
        .join(' and ');
      return l(
        `${t} prop${t === 1 ? '' : 's'}, none with ${m} (first prop's keys: ${s.join(', ') || 'none'})`,
      );
    }
    function Je(e) {
      let t = null;
      for (let { source: r, stories: n } of e) {
        let a = n.replace(/^\.\//, ''),
          c = a.slice(0, a.lastIndexOf('/')),
          s = r.slice(0, r.lastIndexOf('/'));
        if (!c || !s) continue;
        if (s === c) return null;
        let l = s.indexOf('/');
        if (l < 0 || s.slice(l + 1) !== c) continue;
        let m = s.slice(0, l + 1);
        if (t === null) t = m;
        else if (t !== m) return null;
      }
      return t;
    }
    function Ze(e, t) {
      return Object.values(e.components ?? {}).flatMap((r) => {
        let n = H(r),
          a = n ? G(n) : void 0;
        return !a || !r.path
          ? []
          : [
              {
                source: t && a.startsWith(t) ? a.slice(t.length) : a,
                stories: r.path,
              },
            ];
      });
    }
    function Qe(e) {
      let t = Ge(e),
        r = Ye(e),
        n = Je(Ze(e, r)),
        a = xe(e).kind === 'ref' ? 'ref' : 'inline',
        { propShape: c, issue: s } =
          a === 'ref' ? Ve(e) : { propShape: 'known' },
        l = [],
        m = [],
        i = [],
        p = s ? [s] : [],
        d = {};
      for (let [f, u] of Object.entries(e.components ?? {})) {
        let h = D(u.name) ?? f,
          R = u.path ?? '',
          k = H(u),
          y = u.refErrors?.length
            ? u.refErrors.join(`
`)
            : null;
        for (let S of u.stories ?? [])
          S.error != null &&
            i.push({
              componentId: f,
              storyId: S.id ?? '',
              storyName: S.name ?? S.id ?? '',
              error: le(S.error),
              errorName: ue(S.error),
            });
        let $ = de(u.jsDocTags);
        if (!k) {
          (Object.keys($).length > 0 && (d[f] = $),
            m.push({
              id: f,
              name: h,
              storiesFile: R,
              error: le(u.error) ?? y,
              errorName: ue(u.error),
            }));
          continue;
        }
        let j = {};
        for (let [S, B] of Object.entries(Y(k.props) ? k.props : {}))
          B === null ||
            typeof B != 'object' ||
            (j[S] = {
              description: ce(B.description),
              required: B.required === !0,
            });
        let O = G(k),
          F = O ? (r && O.startsWith(r) ? O.slice(r.length) : O) : null,
          ze = F && n && F.startsWith(n) ? F.slice(n.length) : F;
        l.push({
          id: f,
          name: h,
          description: ce(u.description),
          sourceFile: ze,
          sourcePath: O ?? null,
          storiesFile: R,
          props: j,
        });
        let J = D(y);
        J &&
          p.push({
            componentId: f,
            expected: 'every $ref on this entry to resolve',
            got: J.replace(/\.$/, ''),
          });
        let Z = { ...de(k.tags), ...$ };
        Object.keys(Z).length > 0 && (d[f] = Z);
      }
      return {
        extractor: t,
        format: a,
        propShape: c,
        components: l,
        failures: m,
        storyFailures: i,
        shapeIssues: p,
        tags: d,
      };
    }
    function Te(e) {
      let t = (e ?? '').trim();
      if (!t || t.startsWith('<') || t.length > 300) return;
      let r = D(t);
      if (r)
        return /experimentalDocgenServer/i.test(r)
          ? `${r}. It is written on "storybook build", not served in dev.`
          : r;
    }
    function Xe(e) {
      let t = e.indexOf('#');
      if (t === -1) return { refused: 'missing "#" fragment' };
      let r = e.slice(t + 1);
      if (r === '') return { refused: 'empty "#" fragment' };
      if (!r.startsWith('/'))
        return { refused: 'fragment is not a JSON pointer' };
      let n = e.slice(0, t);
      if (n === '') return { refused: 'missing file path' };
      if (n.startsWith('/')) return { refused: 'absolute path' };
      if (n.includes('\\')) return { refused: 'backslash in path' };
      if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(n)) return { refused: 'URL scheme' };
      let a = [],
        c = 0;
      for (let s of n.split('/'))
        if (!(s === '' || s === '.')) {
          if (s === '..') {
            a.length > 0 ? a.pop() : (c += 1);
            continue;
          }
          a.push(s);
        }
      return c > 1
        ? { refused: 'path escapes the build output' }
        : a.length === 0
          ? { refused: 'path resolves to no file' }
          : { path: c === 1 ? `../${a.join('/')}` : a.join('/'), pointer: r };
    }
    function et(e, t) {
      let r = e;
      for (let n of t.split('/').slice(1)) {
        let a = n.replace(/~1/g, '/').replace(/~0/g, '~');
        if (Array.isArray(r)) {
          if (!/^(0|[1-9]\d*)$/.test(a)) return;
          r = r[Number(a)];
        } else if (
          r !== null &&
          typeof r == 'object' &&
          Object.prototype.hasOwnProperty.call(r, a)
        )
          r = r[a];
        else return;
      }
      return r;
    }
    function tt(e) {
      let t = e?.code;
      return typeof t == 'string'
        ? ({
            ENOENT: 'no such file',
            EACCES: 'permission denied',
            EISDIR: 'not a file',
            ELOOP: 'too many symbolic links',
          }[t] ?? t)
        : e instanceof Error
          ? e.message
          : void 0;
    }
    async function rt(e, t) {
      let r;
      try {
        r = await e(t);
      } catch (n) {
        return { ok: !1, detail: tt(n) };
      }
      try {
        return { ok: !0, data: JSON.parse(r) };
      } catch {
        return { ok: !1, detail: r };
      }
    }
    function nt(e, t) {
      let r = Te(t);
      return r
        ? `Manifest ref "${e}" failed to load: ${r}`
        : `Manifest ref "${e}" failed to load.`;
    }
    function pe(e) {
      if (e === null || typeof e != 'object' || Array.isArray(e))
        return { isRef: !1 };
      if (!('$ref' in e)) return { isRef: !1 };
      let t = e.$ref;
      return { isRef: !0, ref: typeof t == 'string' ? t : void 0 };
    }
    async function fe(e, t) {
      if (e === void 0)
        return { error: 'Manifest ref refused: $ref is not a string.' };
      let r = Xe(e);
      if ('refused' in r)
        return { error: `Manifest ref "${e}" refused: ${r.refused}.` };
      let n = await t(r.path);
      if (!n.ok) return { error: nt(e, n.detail) };
      let a = et(n.data, r.pointer);
      return a === null || typeof a != 'object' || Array.isArray(a)
        ? { error: `Manifest ref "${e}" does not resolve in the loaded file.` }
        : { node: a };
    }
    function ot(e) {
      return (Array.isArray(e) ? e : Object.values(e)).filter(
        (r) => r !== null && typeof r == 'object',
      );
    }
    function we(e, t) {
      return e === null || typeof e != 'object'
        ? (t.push(
            `Entry "stories" is ${e === null ? 'null' : typeof e}, which carries no stories.`,
          ),
          [])
        : ot(e);
    }
    function at(e, t) {
      let r = e.stories;
      return r === void 0 || Array.isArray(r) ? e : { ...e, stories: we(r, t) };
    }
    function me(e, t, r) {
      (t.path !== void 0 && (e.path = t.path),
        t.description !== void 0 &&
          e.description === void 0 &&
          (e.description = t.description),
        t.jsDocTags !== void 0 && (e.jsDocTags = t.jsDocTags));
      let n = !1;
      for (let a of [
        'reactComponentMeta',
        'reactDocgenTypescript',
        'reactDocgen',
      ])
        t[a] !== void 0 && ((e[a] = t[a]), (n = !0));
      n ||
        r.push(
          'Docgen payload carries none of reactComponentMeta, reactDocgenTypescript or reactDocgen.',
        );
    }
    async function it(e, t) {
      let r = e.docgen,
        n = pe(r),
        a = pe(e.stories),
        c = [],
        s = { ...e };
      if ((delete s.docgen, n.isRef)) {
        let { node: l, error: m } = await fe(n.ref, t);
        (m && c.push(m), l && me(s, l, c));
      } else
        r !== null && typeof r == 'object' && !Array.isArray(r) && me(s, r, c);
      if (a.isRef) {
        delete s.stories;
        let { node: l, error: m } = await fe(a.ref, t);
        if ((m && c.push(m), l)) {
          let i = l;
          (i.stories !== void 0 && (s.stories = we(i.stories, c)),
            s.path === void 0 && i.path !== void 0 && (s.path = i.path));
        }
      }
      return (c.length > 0 && (s.refErrors = c), at(s, c));
    }
    async function Ie(e, t) {
      if (!e.components) return { ...e };
      let r = new Map(),
        n = (c) => {
          let s = r.get(c);
          return (s || ((s = rt(t, c)), r.set(c, s)), s);
        },
        a = {};
      for (let [c, s] of Object.entries(e.components)) a[c] = await it(s, n);
      return { ...e, components: a };
    }
    var $e = String.raw`\?path=\/(?:docs|story)\/([^/?&#)\s]+)`;
    function st() {
      return new RegExp($e, 'g');
    }
    function ct(e) {
      let t = new RegExp(`^${$e}$`).exec(e);
      return t ? t[1] : null;
    }
    var lt = {
        'docgen-missing': !0,
        'story-extraction-error': !0,
        'extractor-drift': !0,
        'component-description-missing': !0,
        'prop-descriptions-missing': !0,
        'props-unrecorded': !0,
        'required-prop-undocumented': !0,
        'docs-link-dangling': !0,
        'unknown-ignore-rule': !0,
        'deprecated-tag': !0,
        'prop-shape-unrecognized': !0,
        'ref-unresolved': !0,
      },
      ut = Object.keys(lt),
      dt = {
        'docgen-missing':
          "Check the export shape and the story's meta.component first, then typescript.reactDocgen.",
        'story-extraction-error':
          'Read the error the manifest records on that story, which says more than this summary.',
        'extractor-drift':
          'Check meta.docgen for the extractor that ran, then set the expectation to match.',
        'component-description-missing':
          'Add prose to the component JSDoc block, outside any tag.',
        'prop-descriptions-missing':
          'Add a JSDoc comment to each undocumented prop.',
        'props-unrecorded':
          'Document one prop and rebuild: if others appear with it, extraction was dropping them. If none do, the component takes none and @oversightIgnore props-unrecorded says so.',
        'required-prop-undocumented':
          'Add a JSDoc comment to each required prop.',
        'docs-link-dangling':
          'Point the link at an id the manifest has, or remove the link.',
        'unknown-ignore-rule':
          'Check each token against the rule names; an unrecognized one is usually a typo.',
        'deprecated-tag': null,
        'prop-shape-unrecognized':
          'Fix this one first: the prop rules do not run while it fires.',
        'ref-unresolved': "Resolve the entry's $ref before linting.",
      },
      E = (e) => dt[e] ?? void 0,
      pt = new Set(['off', 'error', 'warning', 'info']);
    function Oe(e) {
      return e
        .split(/[\s,]+/)
        .map((t) => t.trim())
        .filter(Boolean);
    }
    function ge(e, t) {
      if (e === void 0) return !1;
      let r = Oe(e);
      return r.length === 0 ? !0 : r.includes(t);
    }
    var ft = st();
    function mt(e, t = {}) {
      let r = t.expectedExtractor,
        n = typeof r == 'string' && r.trim() !== '' ? r.trim() : void 0,
        a = [];
      n !== void 0 &&
        (e.extractor === null
          ? a.push({
              rule: 'extractor-drift',
              hint: E('extractor-drift'),
              severity: 'warning',
              componentId: null,
              message: `Manifest does not record which extractor ran; this project expects "${n}".`,
            })
          : e.extractor !== n &&
            a.push({
              rule: 'extractor-drift',
              hint: E('extractor-drift'),
              severity: 'warning',
              componentId: null,
              message: `Manifest was extracted with "${e.extractor}" but this project expects "${n}".`,
            }));
      for (let i of e.failures)
        a.push({
          rule: 'docgen-missing',
          hint: E('docgen-missing'),
          severity: 'error',
          componentId: i.id,
          message: `Docgen extraction failed for ${i.name}: ${U(i.errorName, i.error) ?? 'unknown error'}`,
          ...(i.error ? { error: i.error } : {}),
          ...(i.errorName ? { errorName: i.errorName } : {}),
        });
      for (let i of e.storyFailures)
        a.push({
          rule: 'story-extraction-error',
          hint: E('story-extraction-error'),
          severity: 'warning',
          componentId: i.componentId,
          message: `Story "${i.storyName}" failed extraction: ${U(i.errorName, i.error) ?? 'unknown error'}`,
          ...(i.error ? { error: i.error } : {}),
          ...(i.errorName ? { errorName: i.errorName } : {}),
        });
      let c = new Set(),
        s = new Map();
      for (let i of [...e.components, ...e.failures])
        (c.add(i.id), s.set(i.id, i.name));
      for (let i of e.shapeIssues) {
        let p = i.componentId
            ? `${s.get(i.componentId) ?? i.componentId}: `
            : '',
          d =
            i.componentId === null
              ? 'prop-shape-unrecognized'
              : 'ref-unresolved';
        a.push({
          rule: d,
          hint: E(d),
          severity: d === 'prop-shape-unrecognized' ? 'error' : 'warning',
          componentId: i.componentId,
          message: `${p}expected ${i.expected}, got ${i.got}.`,
        });
      }
      function l(i, p, d) {
        if (!d) return;
        let f = new Set();
        for (let u of d.matchAll(ft)) {
          let h = u[1].split('--')[0];
          c.has(h) || f.add(u[1]);
        }
        f.size > 0 &&
          a.push({
            rule: 'docs-link-dangling',
            hint: E('docs-link-dangling'),
            severity: 'error',
            componentId: i,
            message: `${p} links to unknown manifest ids: ${[...f].join(', ')}.`,
            targets: [...f],
          });
      }
      for (let i of e.components) {
        let p = e.tags[i.id] ?? {};
        (i.description === null &&
          a.push({
            rule: 'component-description-missing',
            hint: E('component-description-missing'),
            severity: 'warning',
            componentId: i.id,
            message: `${i.name} has no description for the MCP or the Docs page to show.`,
          }),
          e.propShape === 'known' &&
            Object.keys(i.props).length === 0 &&
            !ge(p.oversightIgnore, 'props-unrecorded') &&
            a.push({
              rule: 'props-unrecorded',
              hint: E('props-unrecorded'),
              severity: 'warning',
              componentId: i.id,
              message: `${i.name} records no props, so the MCP describes it as taking none.`,
            }));
        let d =
          e.propShape === 'known'
            ? Object.entries(i.props)
                .filter(([, u]) => u.description === null)
                .map(([u]) => u)
            : [];
        if (d.length > 0) {
          a.push({
            rule: 'prop-descriptions-missing',
            hint: E('prop-descriptions-missing'),
            severity: 'warning',
            componentId: i.id,
            message: `${i.name} has ${d.length} undocumented prop${d.length === 1 ? '' : 's'}.`,
            props: d,
          });
          let u = d.filter((h) => i.props[h].required);
          u.length > 0 &&
            a.push({
              rule: 'required-prop-undocumented',
              hint: E('required-prop-undocumented'),
              severity: 'error',
              componentId: i.id,
              message: `${i.name} has required prop${u.length === 1 ? '' : 's'} without documentation.`,
              props: u,
            });
        }
        let f = p.deprecated;
        if (f !== void 0) {
          let u = D(f),
            h = u?.replace(/\.$/, '');
          a.push({
            rule: 'deprecated-tag',
            hint: E('deprecated-tag'),
            severity: 'info',
            componentId: i.id,
            message: `${i.name} is marked @deprecated${h ? `: ${h}` : ''}.`,
            ...(u !== null && f.trim() !== u ? { error: f } : {}),
          });
        }
        l(i.id, i.name, i.description);
      }
      for (let [i, p] of Object.entries(e.tags)) {
        if (p.oversightIgnore === void 0) continue;
        let d = Oe(p.oversightIgnore).filter((f) => !ut.includes(f));
        d.length > 0 &&
          a.push({
            rule: 'unknown-ignore-rule',
            hint: E('unknown-ignore-rule'),
            severity: 'warning',
            componentId: i,
            message: `${s.get(i) ?? i}'s @oversightIgnore lists unknown rule${d.length === 1 ? '' : 's'}: ${d.join(', ')}. Nothing is exempted by ${d.length === 1 ? 'it' : 'them'}.`,
          });
      }
      let m = t.rules ?? {};
      return a.flatMap((i) => {
        if (
          i.componentId !== null &&
          ge(e.tags[i.componentId]?.oversightIgnore, i.rule)
        )
          return [];
        let p = m[i.rule];
        return p === void 0 || !pt.has(p)
          ? [i]
          : p === 'off'
            ? []
            : [{ ...i, severity: p }];
      });
    }
    function gt(e, t) {
      let r = Qe(e),
        n = mt(r, t);
      return { result: r, findings: n };
    }
    function ht(e, t) {
      let r = e.result.components.find((a) => a.id === t),
        n = e.result.failures.find((a) => a.id === t);
      return {
        found: r !== void 0 || n !== void 0,
        component: r,
        failure: n,
        storyFailures: e.result.storyFailures.filter(
          (a) => a.componentId === t,
        ),
        findings: e.findings.filter((a) => a.componentId === t),
        manifestFindings: e.findings.filter((a) => a.componentId === null),
        propShape: e.result.propShape,
      };
    }
    function _e(e, t) {
      return e === t || e.startsWith(`${t}--`);
    }
    function yt(e) {
      let t,
        r,
        n = !1;
      async function a() {
        ((r = void 0), (n = !1));
        let s = await e.load();
        return (
          (r = s.unavailableReason), (n = s.parseFailed ?? !1), s.manifest
        );
      }
      function c() {
        return (
          (t ??= a().then(
            (s) => (s === null && (t = void 0), s),
            (s) => (
              (t = void 0),
              console.error(
                '[storybook-addon-oversight] the components manifest load threw',
                s,
              ),
              null
            ),
          )),
          t
        );
      }
      return {
        load: c,
        urlFor: e.urlFor,
        unavailableReason: () => r,
        parseFailed: () => n,
      };
    }
    function he(e, t) {
      let n = e?.queries?.[t];
      return typeof n?.loaded == 'function' ? n : void 0;
    }
    function x(e) {
      return e !== null && typeof e == 'object' && !Array.isArray(e);
    }
    async function vt(e) {
      let t;
      try {
        t = await fetch(e);
      } catch {
        return { kind: 'failed' };
      }
      if (!t.ok)
        return { kind: 'failed', reason: Te(await t.text().catch(() => '')) };
      try {
        return { kind: 'manifest', raw: await t.json() };
      } catch (r) {
        return (
          console.error(
            '[storybook-addon-oversight] the components manifest was served but could not be parsed',
            r,
          ),
          {
            kind: 'parse-failed',
            outcome: {
              manifest: null,
              parseFailed: !0,
              unavailableReason:
                'The components manifest was served but could not be parsed. See the browser console for details.',
            },
          }
        );
      }
    }
    function Et(e) {
      return async (t) => {
        let r = await fetch(new URL(t, e).href);
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.text();
      };
    }
    var Rt = { attempts: 6, delayMs: 250 },
      Ce = { attempts: 1, delayMs: 0 };
    function bt(e) {
      return e !== void 0 && /experimentalDocgenServer/i.test(e) ? Rt : Ce;
    }
    async function ye(e, t, r) {
      if (e)
        for (let n = 0; n < r.attempts; n += 1)
          try {
            return e(t);
          } catch {
            n < r.attempts - 1 &&
              (await new Promise((a) => setTimeout(a, r.delayMs)));
          }
    }
    async function St(e) {
      try {
        let t = await fetch(e.href);
        if (!t.ok) return null;
        let r = await t.json();
        if (!x(r.entries)) return null;
        let n = [];
        for (let a of Object.values(r.entries)) {
          if (!x(a)) continue;
          let { id: c, tags: s } = a;
          typeof c != 'string' ||
            !Array.isArray(s) ||
            n.push({ id: c, tags: s.filter((l) => typeof l == 'string') });
        }
        return n;
      } catch {
        return null;
      }
    }
    function kt(e, t) {
      return t.some((r) => _e(r.id, e) && r.tags.includes('manifest'));
    }
    async function xt(e, t, r) {
      let n = await ye(e, 'core/docgen', r),
        a = he(n, 'docgenForAllComponents');
      if (!a) return null;
      let c = a.loaded().catch((f) => {
          console.error(
            '[storybook-addon-oversight] the docgen service could not read the component index',
            f,
          );
        }),
        s = (async () => {
          let f = await ye(e, 'core/story-docs', Ce),
            u = he(f, 'storyDocsForAllComponents');
          if (!u) return {};
          try {
            let h = await u.loaded();
            return x(h) ? h : {};
          } catch {
            return {};
          }
        })(),
        l = St(new URL('../index.json', t)),
        [m, i, p] = await Promise.all([c, s, l]);
      if (!x(m)) return null;
      let d = {};
      for (let [f, u] of Object.entries(m)) {
        if (!x(u) || (p !== null && !kt(f, p))) continue;
        let h = {
            id: f,
            name: typeof u.name == 'string' ? u.name : void 0,
            docgen: u,
          },
          R = i[f];
        (x(R) &&
          (x(R.stories) && (h.stories = R.stories),
          typeof R.import == 'string' && (h.import = R.import)),
          (d[f] = h));
      }
      return Object.keys(d).length === 0 && Object.keys(m).length > 0
        ? null
        : Ie({ v: 1, components: d }, () => {
            throw new Error('unexpected $ref in a service payload');
          });
    }
    function Tt(e) {
      return async () => {
        let t = new URL(e.resolveUrl('components.json'), document.baseURI),
          r = await vt(t.href);
        if (r.kind === 'parse-failed') return r.outcome;
        if (r.kind === 'manifest')
          return xe(r.raw).kind !== 'ref'
            ? { manifest: r.raw }
            : { manifest: await Ie(r.raw, Et(t)) };
        let n = await xt(e.getService, t, e.serviceRetry ?? bt(r.reason));
        return n
          ? { manifest: n }
          : { manifest: null, unavailableReason: r.reason };
      };
    }
    function wt(e) {
      return yt({ urlFor: e.resolveUrl, load: Tt(e) });
    }
    var It = !0,
      W = 'storybook-addon-oversight',
      Pe = `${W}/panel`;
    function $t() {
      let e = window.location.pathname.replace(/index\.html$/, '');
      return `${e.endsWith('/') ? e : `${e}/`}manifests/`;
    }
    var Ot = ee,
      _t = (e) => `${$t()}${e}`,
      L = wt({ resolveUrl: _t, getService: Ot }),
      K;
    function Ct() {
      return (
        (K ??= L.load().then((e) => {
          if (e === null)
            return ((K = void 0), L.parseFailed() ? 'error' : null);
          let t = A.getConfig()[W] ?? {};
          return gt(e, t);
        })),
        K
      );
    }
    L.load();
    function Ae() {
      let [e, t] = X('loading'),
        r = A.getConfig()[W] ?? {},
        n = {
          debuggerUrl: L.urlFor('components.html'),
          showDebuggerLink: r.debuggerLink ?? It,
          unavailableReason: L.unavailableReason(),
        };
      Q(() => {
        let s = !1;
        return (
          Ct().then(
            (l) => {
              s || t(l);
            },
            (l) => {
              (console.error(
                '[storybook-addon-oversight] could not analyze the components manifest',
                l,
              ),
                s || t('error'));
            },
          ),
          () => {
            s = !0;
          }
        );
      }, []);
      let { storyId: a } = re();
      if (e === 'loading') return { status: 'loading', ...n };
      if (e === 'error') return { status: 'error', ...n };
      if (e === null) return { status: 'unavailable', ...n };
      if (!a) return { status: 'no-story', ...n };
      let c = [...e.result.components, ...e.result.failures]
        .map((s) => s.id)
        .find((s) => _e(a, s));
      return c === void 0
        ? { status: 'no-entry', ...n }
        : { status: 'ready', report: ht(e, c), ...n };
    }
    var V = {
      width: 14,
      height: 14,
      viewBox: '0 0 14 14',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.6,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
    };
    function Pt(e) {
      return o(
        'svg',
        { ...V, ...e },
        o('path', { d: 'M2.25 7.5 5.5 10.75 11.75 3.5' }),
      );
    }
    function At(e) {
      return o(
        'svg',
        { ...V, ...e },
        o('path', { d: 'M3.25 3.25 10.75 10.75M10.75 3.25 3.25 10.75' }),
      );
    }
    function Mt(e) {
      return o(
        'svg',
        { ...V, ...e },
        o('path', {
          d: 'M5.2 8.8a3.5 3.5 0 1 1 3.6 0c-.5.4-.7.9-.7 1.5H5.9c0-.6-.2-1.1-.7-1.5Z',
        }),
        o('path', { d: 'M5.9 12.2h2.2' }),
      );
    }
    var Nt = /\*\*([^*]+)\*\*|`([^`]+)`|\*([^*]+)\*|\[([^\]]+)\]\(([^)]+)\)/g;
    function Dt(e) {
      return /^https?:\/\//.test(e);
    }
    function Lt(e) {
      return e.startsWith('?path=/') || Dt(e);
    }
    function jt(e) {
      let t = [],
        r = 0,
        n = (a) => {
          a && t.push({ type: 'text', text: a });
        };
      for (let a of e.matchAll(Nt)) {
        let [c, s, l, m, i, p] = a;
        (i !== void 0 && !Lt(p)) ||
          (n(e.slice(r, a.index)),
          s !== void 0
            ? t.push({ type: 'bold', text: s })
            : l !== void 0
              ? t.push({ type: 'code', text: l })
              : m !== void 0
                ? t.push({ type: 'italic', text: m })
                : t.push({ type: 'link', label: i, target: p }),
          (r = a.index + c.length));
      }
      return (n(e.slice(r)), t);
    }
    function Ft(e) {
      return e
        .split(/\n\s*\n/)
        .map((t) => t.trim())
        .filter(Boolean);
    }
    var Me = ct,
      b = { fontSize: 'inherit' },
      w = 20,
      I = g.section(({ theme: e }) => ({
        padding: `${e.layoutMargin}px ${w}px`,
        fontSize: e.typography.size.s2,
        background: e.background.content,
        color: e.color.defaultText,
      })),
      Bt = g.div(({ theme: e }) => ({
        ...b,
        fontWeight: e.typography.weight.bold,
        marginBottom: 6,
      }));
    function T({ children: e }) {
      return o(Bt, { role: 'heading', 'aria-level': 3 }, e);
    }
    var Ne = g.span(({ theme: e }) => ({ ...b, color: e.fgColor.negative })),
      zt = g.span(({ theme: e }) => ({
        ...b,
        color: e.textMutedColor,
        fontStyle: 'italic',
      })),
      Ut = g.div(({ theme: e }) => ({
        color: e.color.defaultText,
        lineHeight: 1.5,
        '& p': { margin: '0 0 8px' },
        '& p:last-child': { margin: 0 },
        '& code': {
          fontFamily: e.typography.fonts.mono,
          fontSize: '0.92em',
          background: e.background.hoverable,
          padding: '0 4px',
          borderRadius: 3,
        },
      })),
      Ht = g.span(({ theme: e }) => ({
        ...b,
        color: e.fgColor.negative,
        whiteSpace: 'nowrap',
        '& s': { textDecorationColor: e.fgColor.negative },
      })),
      Wt = g.code(({ theme: e }) => ({
        '&&': {
          fontFamily: e.typography.fonts.mono,
          fontSize: '0.92em',
          color: e.fgColor.negative,
          background: e.bgColor.negative,
          textDecoration: 'line-through',
          textDecorationColor: e.fgColor.negative,
        },
      })),
      qt = g.span({ ...b, '& span': b }),
      ve = g.span(b),
      Kt = g.span(({ theme: e }) => ({
        ...b,
        color: e.fgColor.negative,
        marginLeft: 3,
        cursor: 'help',
      }));
    function De() {
      return o(
        Kt,
        {
          role: 'img',
          'aria-label': 'not in the manifest',
          title: 'not in the manifest',
        },
        '\u26A0',
      );
    }
    function Yt(e, t) {
      if (!t?.length) return e;
      let r = [...t]
        .sort((n, a) => a.length - n.length)
        .map((n) => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
      return e
        .split(new RegExp(`(${r.join('|')})`, 'g'))
        .map((n, a) =>
          t.includes(n)
            ? o(v, { key: a }, o(Wt, null, n), ' ', o(De, null))
            : n,
        );
    }
    var Gt = g.ul({ margin: '6px 0 0', paddingLeft: 18 }),
      Vt = g.div(({ theme: e }) => ({
        padding: `10px ${w}px`,
        color: e.textMutedColor,
        fontSize: e.typography.size.s1,
        '& a': { color: e.color.secondary },
      })),
      Jt = { error: 'negative', warning: 'warning', info: 'neutral' },
      Ee = { error: 0, warning: 1, info: 2 },
      Zt = g.div(({ theme: e }) => ({
        color: e.color.defaultText,
        fontSize: 'inherit',
        lineHeight: 1.4,
      })),
      Qt = g.button(({ theme: e }) => ({
        display: 'inline-flex',
        alignItems: 'center',
        verticalAlign: 'middle',
        height: 28,
        padding: '0 7px',
        border: 0,
        borderRadius: 4,
        background: 'none',
        color: e.textMutedColor,
        cursor: 'pointer',
        '&:hover': {
          color: e.color.secondary,
          background: `color-mix(in srgb, ${e.color.secondary} 14%, transparent)`,
        },
        '&:focus-visible': {
          outline: `2px solid ${e.color.secondary}`,
          outlineOffset: 2,
          color: e.color.secondary,
        },
        '& svg': { display: 'block' },
      }));
    function Xt({ hint: e }) {
      return o(
        ie,
        { placement: 'bottom', tooltip: o(ae, { note: e }) },
        o(Qt, { type: 'button', 'aria-label': `Hint: ${e}` }, o(Mt, null)),
      );
    }
    var er = g.code(({ theme: e }) => ({
        fontFamily: e.typography.fonts.mono,
        fontSize: '0.92em',
        color: e.color.defaultText,
        whiteSpace: 'nowrap',
      })),
      Le = g.span(({ theme: e }) => ({
        ...b,
        fontWeight: e.typography.weight.bold,
        color: e.color.defaultText,
      })),
      tr = g(Pt)(({ theme: e }) => ({
        display: 'block',
        color: e.fgColor.positive,
      })),
      rr = g(At)(({ theme: e }) => ({
        display: 'block',
        color: e.fgColor.negative,
      })),
      nr = g.div(({ theme: e }) => ({
        overflowX: 'auto',
        margin: `0 -${w}px`,
        '&:focus-visible': {
          outline: `2px solid ${e.color.secondary}`,
          outlineOffset: -2,
        },
      }));
    function je({ label: e, children: t }) {
      return o(nr, { tabIndex: 0, role: 'region', 'aria-label': e }, t);
    }
    var Fe = g.table(({ theme: e }) => ({
        '&&': {
          width: '100%',
          margin: 0,
          borderCollapse: 'collapse',
          fontSize: 13,
        },
        '&& th, && td': {
          textAlign: 'left',
          padding: `10px 0 10px ${w}px`,
          border: 'none',
          background: 'none',
          verticalAlign: 'middle',
        },
        '&& tr > :last-child': { paddingRight: w },
        '&& tr': { background: 'none', borderTop: 'none' },
        '&& thead th': {
          color: e.textMutedColor,
          fontWeight: e.typography.weight.bold,
          paddingRight: 15,
        },
        '&& tbody th, && tbody td': {
          color: e.color.defaultText,
          fontWeight: e.typography.weight.regular,
          borderTop: `1px solid ${e.appBorderColor}`,
        },
      })),
      or = g.div(({ theme: e }) => ({
        color: e.textMutedColor,
        fontSize: e.typography.size.s1,
        marginBottom: 8,
      })),
      ar = g.div(({ theme: e }) => ({
        padding: `12px ${w}px`,
        fontSize: e.typography.size.s2,
        lineHeight: 1.5,
        color: e.textMutedColor,
      })),
      ir = g.div(({ theme: e }) => ({
        fontWeight: e.typography.weight.bold,
        color: e.color.defaultText,
        marginBottom: 4,
      }));
    function M({ variant: e, title: t, description: r }) {
      return e === 'full'
        ? o(oe, { title: t, description: r })
        : o(ar, null, r === void 0 ? t : o(v, null, o(ir, null, t), r));
    }
    function Be({ findings: e, label: t }) {
      let r = [...e].sort((n, a) => Ee[n.severity] - Ee[a.severity]);
      return o(
        je,
        { label: t },
        o(
          Fe,
          null,
          o(
            'thead',
            null,
            o(
              'tr',
              null,
              o('th', { scope: 'col' }, 'Rule'),
              o('th', { scope: 'col' }, 'Severity'),
              o('th', { scope: 'col' }, 'Message'),
              o('th', { scope: 'col' }, 'Hint'),
            ),
          ),
          o(
            'tbody',
            null,
            r.map((n, a) =>
              o(
                'tr',
                { key: `${n.rule}-${a}` },
                o('th', { scope: 'row' }, o(er, null, n.rule)),
                o(
                  'td',
                  null,
                  o(z, { compact: !0, status: Jt[n.severity] }, n.severity),
                ),
                o(
                  'td',
                  null,
                  o(
                    Zt,
                    null,
                    Yt(n.message, n.targets),
                    n.props?.length
                      ? o(
                          v,
                          null,
                          ' (',
                          'props:',
                          ' ',
                          n.props.map((c, s) =>
                            o(v, { key: c }, s > 0 && ', ', o(Le, null, c)),
                          ),
                          ')',
                        )
                      : null,
                  ),
                ),
                o('td', null, n.hint !== void 0 && o(Xt, { hint: n.hint })),
              ),
            ),
          ),
        ),
      );
    }
    function Re({ findings: e }) {
      return o(
        I,
        null,
        e.length === 0
          ? o(
              qt,
              null,
              o(z, { compact: !0, status: 'positive' }, 'no findings'),
              ' ',
              o('span', { 'aria-hidden': 'true' }, '\u{1F44F}'),
            )
          : o(Be, { findings: e, label: 'Findings' }),
      );
    }
    function be({ findings: e }) {
      return e.length === 0
        ? null
        : o(
            I,
            null,
            o(T, null, 'Manifest'),
            o(or, null, 'Affects every component, not just this one.'),
            o(Be, { findings: e, label: 'Manifest findings' }),
          );
    }
    function sr({ text: e, LinkComponent: t, danglingTargets: r }) {
      return o(
        Ut,
        null,
        Ft(e).map((n, a) =>
          o(
            'p',
            { key: a },
            jt(n).map((c, s) => {
              switch (c.type) {
                case 'bold':
                  return o('strong', { key: s }, c.text);
                case 'italic':
                  return o('em', { key: s }, c.text);
                case 'code':
                  return o('code', { key: s }, c.text);
                case 'link': {
                  let l = Me(c.target);
                  return l && r?.has(l)
                    ? o(
                        Ht,
                        {
                          key: s,
                          title: `Broken link: ${c.target} is not in the manifest`,
                        },
                        o('s', null, c.label),
                        ' ',
                        o(De, null),
                      )
                    : t
                      ? o(t, { key: s, label: c.label, target: c.target })
                      : o(v, { key: s }, c.label);
                }
                default:
                  return o(v, { key: s }, c.text);
              }
            }),
          ),
        ),
      );
    }
    function Se({ storyFailures: e }) {
      return o(
        I,
        null,
        o(T, null, 'Stories'),
        o(
          Gt,
          null,
          e.map((t) => {
            let r = U(t.errorName, t.error);
            return o(
              'li',
              { key: t.storyId || t.storyName },
              o('code', null, t.storyName),
              ' ',
              o(Ne, null, 'failed extraction', r ? `: ${r}` : '.'),
            );
          }),
        ),
      );
    }
    function cr({ description: e, LinkComponent: t, danglingTargets: r }) {
      return o(
        I,
        null,
        o(T, null, 'Description'),
        e === null
          ? o(zt, null, 'None')
          : o(sr, { text: e, LinkComponent: t, danglingTargets: r }),
      );
    }
    function ke({ debuggerUrl: e, componentId: t }) {
      let r = t ? `${e}#${t}` : e;
      return o(
        Vt,
        null,
        o(
          'a',
          { href: r, target: '_blank', rel: 'noreferrer' },
          'manifest debugger',
        ),
      );
    }
    var N = {
      loading: 'Loading the components manifest\u2026',
      error: 'Manifest could not be parsed',
      unavailable: 'Components manifest unavailable',
      'no-story': 'Select a story to see its coverage.',
      'no-entry': 'No manifest entry for this component.',
    };
    function lr({
      status: e,
      report: t,
      debuggerUrl: r,
      variant: n = 'full',
      LinkComponent: a,
      showDebuggerLink: c = !0,
      unavailableReason: s,
    }) {
      if (e === 'loading') return o(M, { variant: n, title: N.loading });
      if (e === 'error')
        return o(M, {
          variant: n,
          title: N.error,
          description:
            'The components manifest loaded but its format could not be parsed. It may be unsupported or malformed. See the browser console for details.',
        });
      if (e === 'unavailable')
        return o(M, {
          variant: n,
          title: N.unavailable,
          description:
            s ??
            '/manifests/components.json did not load. Enable the manifest feature (e.g. @storybook/addon-mcp).',
        });
      if (e === 'no-story') return o(M, { variant: n, title: N['no-story'] });
      if (e === 'no-entry' || !t)
        return o(M, { variant: n, title: N['no-entry'] });
      let {
          component: l,
          failure: m,
          storyFailures: i,
          findings: p,
          manifestFindings: d,
          propShape: f,
        } = t,
        u = l?.id ?? m?.id ?? '',
        h = p.some((y) => y.rule === 'story-extraction-error') && i.length > 0;
      if (m) {
        let y = U(m.errorName, m.error);
        return o(
          v,
          null,
          o(be, { findings: d }),
          o(Re, { findings: p }),
          o(
            I,
            null,
            o(T, null, 'Extraction'),
            o(Ne, null, 'Docgen extraction failed', y ? `: ${y}` : '.'),
          ),
          h && o(Se, { storyFailures: i }),
          c && o(ke, { debuggerUrl: r, componentId: u }),
        );
      }
      if (!l) return null;
      let R = Object.keys(l.props),
        k = new Set(
          p
            .filter((y) => y.rule === 'docs-link-dangling')
            .flatMap((y) => y.targets ?? []),
        );
      return o(
        v,
        null,
        o(be, { findings: d }),
        o(cr, {
          description: l.description,
          LinkComponent: a,
          danglingTargets: k,
        }),
        o(Re, { findings: p }),
        o(
          I,
          null,
          f === 'unrecognized'
            ? o(
                v,
                null,
                o(T, null, 'Props'),
                o(
                  ve,
                  null,
                  'The prop rules did not run: this manifest records props in a shape Oversight does not recognize.',
                ),
              )
            : R.length === 0
              ? o(
                  v,
                  null,
                  o(T, null, 'Props'),
                  o(ve, null, 'No props extracted.'),
                )
              : o(
                  je,
                  { label: 'Props' },
                  o(
                    Fe,
                    null,
                    o(
                      'thead',
                      null,
                      o(
                        'tr',
                        null,
                        o('th', { scope: 'col' }, 'Prop'),
                        o('th', { scope: 'col' }, 'Required'),
                        o('th', { scope: 'col' }, 'Documented'),
                      ),
                    ),
                    o(
                      'tbody',
                      null,
                      R.map((y) => {
                        let { required: $, description: j } = l.props[y];
                        return o(
                          'tr',
                          { key: y },
                          o('th', { scope: 'row' }, o(Le, null, y)),
                          o('td', null, $ ? 'Yes' : 'No'),
                          o(
                            'td',
                            null,
                            j === null
                              ? o(rr, {
                                  role: 'img',
                                  'aria-label': `${y} is undocumented`,
                                })
                              : o(tr, {
                                  role: 'img',
                                  'aria-label': `${y} is documented`,
                                }),
                          ),
                        );
                      }),
                    ),
                  ),
                ),
        ),
        h && o(Se, { storyFailures: i }),
        c && o(ke, { debuggerUrl: r, componentId: u }),
      );
    }
    var ur = g.a(({ theme: e }) => ({
      color: e.color.secondary,
      textDecoration: 'underline',
      textDecorationStyle: 'dotted',
      textDecorationColor: e.appBorderColor,
      textUnderlineOffset: 2,
      '&:hover': {
        textDecorationStyle: 'solid',
        textDecorationColor: e.color.secondary,
      },
    }));
    function dr({ label: e, target: t }) {
      let r = q(),
        n = Me(t);
      return o(
        ur,
        {
          href: t,
          onClick: (a) => {
            if (
              !(
                a.metaKey ||
                a.ctrlKey ||
                a.shiftKey ||
                a.altKey ||
                a.button !== 0
              ) &&
              n
            )
              try {
                (r.selectStory(n), a.preventDefault());
              } catch {}
          },
        },
        e,
      );
    }
    function pr({ active: e }) {
      let {
        status: t,
        report: r,
        debuggerUrl: n,
        showDebuggerLink: a,
        unavailableReason: c,
      } = Ae();
      return o(
        ne,
        { active: e ?? !1 },
        o(lr, {
          status: t,
          report: r,
          debuggerUrl: n,
          variant: 'full',
          LinkComponent: dr,
          showDebuggerLink: a,
          unavailableReason: c,
        }),
      );
    }
    var fr = g.span({
      position: 'absolute',
      width: 1,
      height: 1,
      padding: 0,
      margin: -1,
      overflow: 'hidden',
      clip: 'rect(0 0 0 0)',
      whiteSpace: 'nowrap',
      border: 0,
    });
    function mr() {
      let e = q(),
        { status: t, report: r } = Ae(),
        n = t === 'ready' ? (r?.findings.length ?? 0) : 0;
      return o(
        'div',
        { style: { display: 'flex', alignItems: 'center', gap: 6 } },
        o('span', null, 'Oversight'),
        n > 0 &&
          o(
            z,
            {
              compact: !0,
              status: e.getSelectedPanel() === Pe ? 'active' : 'neutral',
            },
            n,
            o(fr, null, n === 1 ? ' finding' : ' findings'),
          ),
      );
    }
    A.register(W, () => {
      A.add(Pe, {
        type: te.PANEL,
        title: mr,
        match: ({ viewMode: e }) => e === 'story',
        render: ({ active: e }) => o(pr, { active: e }),
      });
    });
  })();
} catch (e) {
  console.error(
    '[Storybook] One of your manager-entries failed: ' + import.meta.url,
    e,
  );
}
