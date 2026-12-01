'use client';
import {
  a as e,
  n as t,
  o as n,
  r,
  t as i,
} from './rolldown-runtime-DDwgbJsN.js';
import { y as a } from './react-runtime-CRRwjgl8.js';
var o = i((e) => {
    var t;
    ((function (e) {
      ((e.Root = `root`),
        (e.Text = `text`),
        (e.Directive = `directive`),
        (e.Comment = `comment`),
        (e.Script = `script`),
        (e.Style = `style`),
        (e.Tag = `tag`),
        (e.CDATA = `cdata`),
        (e.Doctype = `doctype`));
    })((t ||= {})),
      t.Root,
      t.Text,
      t.Directive,
      t.Comment,
      t.Script,
      t.Style,
      t.Tag,
      t.CDATA,
      t.Doctype,
      Object.defineProperty(e, 'ElementType', {
        enumerable: !0,
        get: function () {
          return t;
        },
      }),
      (e.isTag = function (e) {
        return e.type === t.Tag || e.type === t.Script || e.type === t.Style;
      }));
  }),
  s = i((e) => {
    var t = o(),
      n = class {
        parent = null;
        prev = null;
        next = null;
        startIndex = null;
        endIndex = null;
        get parentNode() {
          return this.parent;
        }
        set parentNode(e) {
          this.parent = e;
        }
        get previousSibling() {
          return this.prev;
        }
        set previousSibling(e) {
          this.prev = e;
        }
        get nextSibling() {
          return this.next;
        }
        set nextSibling(e) {
          this.next = e;
        }
        cloneNode(e = !1) {
          return v(this, e);
        }
      },
      r = class extends n {
        data;
        constructor(e) {
          (super(), (this.data = e));
        }
        get nodeValue() {
          return this.data;
        }
        set nodeValue(e) {
          this.data = e;
        }
      },
      i = class extends r {
        type = t.ElementType.Text;
        get nodeType() {
          return 3;
        }
      },
      a = class extends r {
        type = t.ElementType.Comment;
        get nodeType() {
          return 8;
        }
      },
      s = class extends r {
        type = t.ElementType.Directive;
        name;
        constructor(e, t) {
          (super(t), (this.name = e));
        }
        get nodeType() {
          return 1;
        }
        'x-name';
        'x-publicId';
        'x-systemId';
      },
      c = class extends n {
        children;
        constructor(e) {
          (super(), (this.children = e));
        }
        get firstChild() {
          return this.children[0] ?? null;
        }
        get lastChild() {
          return this.children.length > 0
            ? this.children[this.children.length - 1]
            : null;
        }
        get childNodes() {
          return this.children;
        }
        set childNodes(e) {
          this.children = e;
        }
      },
      l = class extends c {
        type = t.ElementType.CDATA;
        get nodeType() {
          return 4;
        }
      },
      u = class extends c {
        type = t.ElementType.Root;
        get nodeType() {
          return 9;
        }
      },
      d = class extends c {
        name;
        attribs;
        type;
        constructor(
          e,
          n,
          r = [],
          i = e === `script`
            ? t.ElementType.Script
            : e === `style`
              ? t.ElementType.Style
              : t.ElementType.Tag,
        ) {
          (super(r), (this.name = e), (this.attribs = n), (this.type = i));
        }
        get nodeType() {
          return 1;
        }
        get tagName() {
          return this.name;
        }
        set tagName(e) {
          this.name = e;
        }
        get attributes() {
          return Object.keys(this.attribs).map((e) => ({
            name: e,
            value: this.attribs[e],
            namespace: this[`x-attribsNamespace`]?.[e],
            prefix: this[`x-attribsPrefix`]?.[e],
          }));
        }
        namespace;
        'x-attribsNamespace';
        'x-attribsPrefix';
      };
    function f(e) {
      return t.isTag(e);
    }
    function p(e) {
      return e.type === t.ElementType.CDATA;
    }
    function m(e) {
      return e.type === t.ElementType.Text;
    }
    function h(e) {
      return e.type === t.ElementType.Comment;
    }
    function g(e) {
      return e.type === t.ElementType.Directive;
    }
    function _(e) {
      return e.type === t.ElementType.Root;
    }
    function v(e, t = !1) {
      let n;
      if (m(e)) n = new i(e.data);
      else if (h(e)) n = new a(e.data);
      else if (f(e)) {
        let r = t ? y(e.children) : [],
          i = new d(e.name, { ...e.attribs }, r);
        for (let e of r) e.parent = i;
        (e.namespace != null && (i.namespace = e.namespace),
          e[`x-attribsNamespace`] &&
            (i[`x-attribsNamespace`] = { ...e[`x-attribsNamespace`] }),
          e[`x-attribsPrefix`] &&
            (i[`x-attribsPrefix`] = { ...e[`x-attribsPrefix`] }),
          (n = i));
      } else if (p(e)) {
        let r = t ? y(e.children) : [],
          i = new l(r);
        for (let e of r) e.parent = i;
        n = i;
      } else if (_(e)) {
        let r = t ? y(e.children) : [],
          i = new u(r);
        for (let e of r) e.parent = i;
        (e[`x-mode`] && (i[`x-mode`] = e[`x-mode`]), (n = i));
      } else if (g(e)) {
        let t = new s(e.name, e.data);
        (e[`x-name`] != null &&
          ((t[`x-name`] = e[`x-name`]),
          (t[`x-publicId`] = e[`x-publicId`]),
          (t[`x-systemId`] = e[`x-systemId`])),
          (n = t));
      } else throw Error(`Not implemented yet: ${e.type}`);
      return (
        (n.startIndex = e.startIndex),
        (n.endIndex = e.endIndex),
        e.sourceCodeLocation != null &&
          (n.sourceCodeLocation = e.sourceCodeLocation),
        n
      );
    }
    function y(e) {
      let t = e.map((e) => v(e, !0));
      for (let e = 1; e < t.length; e++)
        ((t[e].prev = t[e - 1]), (t[e - 1].next = t[e]));
      return t;
    }
    ((e.CDATA = l),
      (e.Comment = a),
      (e.DataNode = r),
      (e.Document = u),
      (e.Element = d),
      (e.Node = n),
      (e.NodeWithChildren = c),
      (e.ProcessingInstruction = s),
      (e.Text = i),
      (e.cloneNode = v),
      (e.isCDATA = p),
      (e.isComment = h),
      (e.isDirective = g),
      (e.isDocument = _),
      (e.isTag = f),
      (e.isText = m));
  }),
  c = i((e) => {
    var t =
        `animateMotion.animateTransform.clipPath.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDropShadow.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.foreignObject.linearGradient.radialGradient.textPath`.split(
          `.`,
        ),
      n = t.reduce((e, t) => ((e[t.toLowerCase()] = t), e), {});
    ((e.CASE_SENSITIVE_TAG_NAMES = t), (e.CASE_SENSITIVE_TAG_NAMES_MAP = n));
  }),
  l = i((e) => {
    var t = s(),
      n = c(),
      r = `\r`,
      i = new RegExp(r, `g`),
      a = `__HTML_DOM_PARSER_CARRIAGE_RETURN_PLACEHOLDER_${Date.now().toString()}__`,
      o = new RegExp(a, `g`);
    function l(e) {
      return n.CASE_SENSITIVE_TAG_NAMES_MAP[e];
    }
    function u(e) {
      let t = {},
        n = 0,
        r = e.length;
      for (; n < r; n++) {
        let r = e[n];
        t[r.name] = r.value;
      }
      return t;
    }
    function d(e) {
      return ((e = e.toLowerCase()), l(e) || e);
    }
    function f(e) {
      return e.replace(o, r);
    }
    function p(e, n = null, r) {
      let i = [],
        a,
        o = 0,
        s = e.length;
      for (; o < s; o++) {
        let r = e[o];
        switch (r.nodeType) {
          case 1: {
            let e = d(r.nodeName);
            ((a = new t.Element(e, u(r.attributes))),
              (a.children = p(
                e === `template` ? r.content.childNodes : r.childNodes,
                a,
              )));
            break;
          }
          case 3:
            a = new t.Text(f(r.nodeValue ?? ``));
            break;
          case 8:
            a = new t.Comment(r.nodeValue ?? ``);
            break;
          default:
            continue;
        }
        let s = i[o - 1] ?? null;
        (s && (s.next = a),
          (a.parent = n),
          (a.prev = s),
          (a.next = null),
          i.push(a));
      }
      return (
        r &&
          ((a = new t.ProcessingInstruction(
            r.substring(0, r.indexOf(` `)).toLowerCase(),
            r,
          )),
          (a.next = i[0] ?? null),
          (a.parent = n),
          i.unshift(a),
          i[1] && (i[1].prev = i[0])),
        i
      );
    }
    ((e.escapeSpecialCharacters = function (e) {
      return e.replace(i, a);
    }),
      (e.formatDOM = p),
      (e.hasOpenTag = function (e, t) {
        let n = `<` + t,
          r = e.toLowerCase().indexOf(n);
        if (r === -1) return !1;
        let i = e[r + n.length];
        return (
          i === `>` ||
          i === ` ` ||
          i === `	` ||
          i ===
            `
` ||
          i === `\r` ||
          i === `/`
        );
      }),
      (e.revertEscapedCharacters = f));
  }),
  u = i((e) => {
    var t = l(),
      n = `html`,
      r = `head`,
      i = `body`,
      a = /<([a-zA-Z]+[0-9]?)/;
    function o(e, t) {
      return t ? t.createHTML(e) : e;
    }
    var s = (e, t, n) => {
        throw Error(
          'This browser does not support `document.implementation.createHTMLDocument`',
        );
      },
      c = (e, t, n) => {
        throw Error(
          'This browser does not support `DOMParser.prototype.parseFromString`',
        );
      },
      u = typeof window == `object` && window.DOMParser;
    if (typeof u == `function`) {
      let e = new u();
      ((c = (t, n, r) => (
        n && (t = `<${n}>${t}</${n}>`),
        e.parseFromString(t, `text/html`)
      )),
        (s = c));
    }
    if (typeof document == `object` && document.implementation) {
      let e = document.implementation.createHTMLDocument();
      s = function (t, n, r) {
        if (n) {
          let i = e.documentElement.querySelector(n);
          return (i && (i.innerHTML = o(t, r)), e);
        }
        return ((e.documentElement.innerHTML = o(t, r)), e);
      };
    }
    var d = typeof document == `object` && document.createElement(`template`),
      f;
    d &&
      d.content &&
      (f = (e, t) => ((d.innerHTML = o(e, t)), d.content.childNodes));
    var p = () => document.createDocumentFragment().childNodes;
    ((e.default = function (e, o) {
      e = t.escapeSpecialCharacters(e);
      let l = a.exec(e)?.[1]?.toLowerCase();
      switch (l) {
        case n: {
          let a = c(e);
          if (!t.hasOpenTag(e, r)) {
            let e = a.querySelector(r);
            e?.parentNode?.removeChild(e);
          }
          if (!t.hasOpenTag(e, i)) {
            let e = a.querySelector(i);
            e?.parentNode?.removeChild(e);
          }
          return a.querySelectorAll(n);
        }
        case r:
        case i: {
          let n = s(e, void 0, o).querySelectorAll(l);
          return t.hasOpenTag(e, i) && t.hasOpenTag(e, r)
            ? (n[0].parentNode?.childNodes ?? p())
            : n;
        }
        default:
          return f ? f(e, o) : (s(e, i, o).querySelector(i)?.childNodes ?? p());
      }
    }),
      (e.getHTMLForInnerHTML = o));
  }),
  d = i((e) => {
    Object.defineProperties(e, {
      __esModule: { value: !0 },
      [Symbol.toStringTag]: { value: `Module` },
    });
    var t = l(),
      n = u(),
      r = /<(![a-zA-Z\s]+)>/;
    e.default = function (e, i) {
      if (typeof e != `string`)
        throw TypeError(`First argument must be a string`);
      if (!e) return [];
      let a = r.exec(e),
        o = a ? a[1] : void 0;
      return t.formatDOM(n.default(e, i?.trustedTypePolicy), null, o);
    };
  }),
  f = i((e) => {
    ((e.SAME = 0),
      (e.CAMELCASE = 1),
      (e.possibleStandardNames = {
        accept: 0,
        acceptCharset: 1,
        'accept-charset': `acceptCharset`,
        accessKey: 1,
        action: 0,
        allowFullScreen: 1,
        alt: 0,
        as: 0,
        async: 0,
        autoCapitalize: 1,
        autoComplete: 1,
        autoCorrect: 1,
        autoFocus: 1,
        autoPlay: 1,
        autoSave: 1,
        capture: 0,
        cellPadding: 1,
        cellSpacing: 1,
        challenge: 0,
        charSet: 1,
        checked: 0,
        children: 0,
        cite: 0,
        class: `className`,
        classID: 1,
        className: 1,
        cols: 0,
        colSpan: 1,
        content: 0,
        contentEditable: 1,
        contextMenu: 1,
        controls: 0,
        controlsList: 1,
        coords: 0,
        crossOrigin: 1,
        dangerouslySetInnerHTML: 1,
        data: 0,
        dateTime: 1,
        default: 0,
        defaultChecked: 1,
        defaultValue: 1,
        defer: 0,
        dir: 0,
        disabled: 0,
        disablePictureInPicture: 1,
        disableRemotePlayback: 1,
        download: 0,
        draggable: 0,
        encType: 1,
        enterKeyHint: 1,
        for: `htmlFor`,
        form: 0,
        formMethod: 1,
        formAction: 1,
        formEncType: 1,
        formNoValidate: 1,
        formTarget: 1,
        frameBorder: 1,
        headers: 0,
        height: 0,
        hidden: 0,
        high: 0,
        href: 0,
        hrefLang: 1,
        htmlFor: 1,
        httpEquiv: 1,
        'http-equiv': `httpEquiv`,
        icon: 0,
        id: 0,
        innerHTML: 1,
        inputMode: 1,
        integrity: 0,
        is: 0,
        itemID: 1,
        itemProp: 1,
        itemRef: 1,
        itemScope: 1,
        itemType: 1,
        keyParams: 1,
        keyType: 1,
        kind: 0,
        label: 0,
        lang: 0,
        list: 0,
        loop: 0,
        low: 0,
        manifest: 0,
        marginWidth: 1,
        marginHeight: 1,
        max: 0,
        maxLength: 1,
        media: 0,
        mediaGroup: 1,
        method: 0,
        min: 0,
        minLength: 1,
        multiple: 0,
        muted: 0,
        name: 0,
        noModule: 1,
        nonce: 0,
        noValidate: 1,
        open: 0,
        optimum: 0,
        pattern: 0,
        placeholder: 0,
        playsInline: 1,
        poster: 0,
        preload: 0,
        profile: 0,
        radioGroup: 1,
        readOnly: 1,
        referrerPolicy: 1,
        rel: 0,
        required: 0,
        reversed: 0,
        role: 0,
        rows: 0,
        rowSpan: 1,
        sandbox: 0,
        scope: 0,
        scoped: 0,
        scrolling: 0,
        seamless: 0,
        selected: 0,
        shape: 0,
        size: 0,
        sizes: 0,
        span: 0,
        spellCheck: 1,
        src: 0,
        srcDoc: 1,
        srcLang: 1,
        srcSet: 1,
        start: 0,
        step: 0,
        style: 0,
        summary: 0,
        tabIndex: 1,
        target: 0,
        title: 0,
        type: 0,
        useMap: 1,
        value: 0,
        width: 0,
        wmode: 0,
        wrap: 0,
        about: 0,
        accentHeight: 1,
        'accent-height': `accentHeight`,
        accumulate: 0,
        additive: 0,
        alignmentBaseline: 1,
        'alignment-baseline': `alignmentBaseline`,
        allowReorder: 1,
        alphabetic: 0,
        amplitude: 0,
        arabicForm: 1,
        'arabic-form': `arabicForm`,
        ascent: 0,
        attributeName: 1,
        attributeType: 1,
        autoReverse: 1,
        azimuth: 0,
        baseFrequency: 1,
        baselineShift: 1,
        'baseline-shift': `baselineShift`,
        baseProfile: 1,
        bbox: 0,
        begin: 0,
        bias: 0,
        by: 0,
        calcMode: 1,
        capHeight: 1,
        'cap-height': `capHeight`,
        clip: 0,
        clipPath: 1,
        'clip-path': `clipPath`,
        clipPathUnits: 1,
        clipRule: 1,
        'clip-rule': `clipRule`,
        color: 0,
        colorInterpolation: 1,
        'color-interpolation': `colorInterpolation`,
        colorInterpolationFilters: 1,
        'color-interpolation-filters': `colorInterpolationFilters`,
        colorProfile: 1,
        'color-profile': `colorProfile`,
        colorRendering: 1,
        'color-rendering': `colorRendering`,
        contentScriptType: 1,
        contentStyleType: 1,
        cursor: 0,
        cx: 0,
        cy: 0,
        d: 0,
        datatype: 0,
        decelerate: 0,
        descent: 0,
        diffuseConstant: 1,
        direction: 0,
        display: 0,
        divisor: 0,
        dominantBaseline: 1,
        'dominant-baseline': `dominantBaseline`,
        dur: 0,
        dx: 0,
        dy: 0,
        edgeMode: 1,
        elevation: 0,
        enableBackground: 1,
        'enable-background': `enableBackground`,
        end: 0,
        exponent: 0,
        externalResourcesRequired: 1,
        fill: 0,
        fillOpacity: 1,
        'fill-opacity': `fillOpacity`,
        fillRule: 1,
        'fill-rule': `fillRule`,
        filter: 0,
        filterRes: 1,
        filterUnits: 1,
        floodOpacity: 1,
        'flood-opacity': `floodOpacity`,
        floodColor: 1,
        'flood-color': `floodColor`,
        focusable: 0,
        fontFamily: 1,
        'font-family': `fontFamily`,
        fontSize: 1,
        'font-size': `fontSize`,
        fontSizeAdjust: 1,
        'font-size-adjust': `fontSizeAdjust`,
        fontStretch: 1,
        'font-stretch': `fontStretch`,
        fontStyle: 1,
        'font-style': `fontStyle`,
        fontVariant: 1,
        'font-variant': `fontVariant`,
        fontWeight: 1,
        'font-weight': `fontWeight`,
        format: 0,
        from: 0,
        fx: 0,
        fy: 0,
        g1: 0,
        g2: 0,
        glyphName: 1,
        'glyph-name': `glyphName`,
        glyphOrientationHorizontal: 1,
        'glyph-orientation-horizontal': `glyphOrientationHorizontal`,
        glyphOrientationVertical: 1,
        'glyph-orientation-vertical': `glyphOrientationVertical`,
        glyphRef: 1,
        gradientTransform: 1,
        gradientUnits: 1,
        hanging: 0,
        horizAdvX: 1,
        'horiz-adv-x': `horizAdvX`,
        horizOriginX: 1,
        'horiz-origin-x': `horizOriginX`,
        ideographic: 0,
        imageRendering: 1,
        'image-rendering': `imageRendering`,
        in2: 0,
        in: 0,
        inlist: 0,
        intercept: 0,
        k1: 0,
        k2: 0,
        k3: 0,
        k4: 0,
        k: 0,
        kernelMatrix: 1,
        kernelUnitLength: 1,
        kerning: 0,
        keyPoints: 1,
        keySplines: 1,
        keyTimes: 1,
        lengthAdjust: 1,
        letterSpacing: 1,
        'letter-spacing': `letterSpacing`,
        lightingColor: 1,
        'lighting-color': `lightingColor`,
        limitingConeAngle: 1,
        local: 0,
        markerEnd: 1,
        'marker-end': `markerEnd`,
        markerHeight: 1,
        markerMid: 1,
        'marker-mid': `markerMid`,
        markerStart: 1,
        'marker-start': `markerStart`,
        markerUnits: 1,
        markerWidth: 1,
        mask: 0,
        maskContentUnits: 1,
        maskUnits: 1,
        mathematical: 0,
        mode: 0,
        numOctaves: 1,
        offset: 0,
        opacity: 0,
        operator: 0,
        order: 0,
        orient: 0,
        orientation: 0,
        origin: 0,
        overflow: 0,
        overlinePosition: 1,
        'overline-position': `overlinePosition`,
        overlineThickness: 1,
        'overline-thickness': `overlineThickness`,
        paintOrder: 1,
        'paint-order': `paintOrder`,
        panose1: 0,
        'panose-1': `panose1`,
        pathLength: 1,
        patternContentUnits: 1,
        patternTransform: 1,
        patternUnits: 1,
        pointerEvents: 1,
        'pointer-events': `pointerEvents`,
        points: 0,
        pointsAtX: 1,
        pointsAtY: 1,
        pointsAtZ: 1,
        prefix: 0,
        preserveAlpha: 1,
        preserveAspectRatio: 1,
        primitiveUnits: 1,
        property: 0,
        r: 0,
        radius: 0,
        refX: 1,
        refY: 1,
        renderingIntent: 1,
        'rendering-intent': `renderingIntent`,
        repeatCount: 1,
        repeatDur: 1,
        requiredExtensions: 1,
        requiredFeatures: 1,
        resource: 0,
        restart: 0,
        result: 0,
        results: 0,
        rotate: 0,
        rx: 0,
        ry: 0,
        scale: 0,
        security: 0,
        seed: 0,
        shapeRendering: 1,
        'shape-rendering': `shapeRendering`,
        slope: 0,
        spacing: 0,
        specularConstant: 1,
        specularExponent: 1,
        speed: 0,
        spreadMethod: 1,
        startOffset: 1,
        stdDeviation: 1,
        stemh: 0,
        stemv: 0,
        stitchTiles: 1,
        stopColor: 1,
        'stop-color': `stopColor`,
        stopOpacity: 1,
        'stop-opacity': `stopOpacity`,
        strikethroughPosition: 1,
        'strikethrough-position': `strikethroughPosition`,
        strikethroughThickness: 1,
        'strikethrough-thickness': `strikethroughThickness`,
        string: 0,
        stroke: 0,
        strokeDasharray: 1,
        'stroke-dasharray': `strokeDasharray`,
        strokeDashoffset: 1,
        'stroke-dashoffset': `strokeDashoffset`,
        strokeLinecap: 1,
        'stroke-linecap': `strokeLinecap`,
        strokeLinejoin: 1,
        'stroke-linejoin': `strokeLinejoin`,
        strokeMiterlimit: 1,
        'stroke-miterlimit': `strokeMiterlimit`,
        strokeWidth: 1,
        'stroke-width': `strokeWidth`,
        strokeOpacity: 1,
        'stroke-opacity': `strokeOpacity`,
        suppressContentEditableWarning: 1,
        suppressHydrationWarning: 1,
        surfaceScale: 1,
        systemLanguage: 1,
        tableValues: 1,
        targetX: 1,
        targetY: 1,
        textAnchor: 1,
        'text-anchor': `textAnchor`,
        textDecoration: 1,
        'text-decoration': `textDecoration`,
        textLength: 1,
        textRendering: 1,
        'text-rendering': `textRendering`,
        to: 0,
        transform: 0,
        typeof: 0,
        u1: 0,
        u2: 0,
        underlinePosition: 1,
        'underline-position': `underlinePosition`,
        underlineThickness: 1,
        'underline-thickness': `underlineThickness`,
        unicode: 0,
        unicodeBidi: 1,
        'unicode-bidi': `unicodeBidi`,
        unicodeRange: 1,
        'unicode-range': `unicodeRange`,
        unitsPerEm: 1,
        'units-per-em': `unitsPerEm`,
        unselectable: 0,
        vAlphabetic: 1,
        'v-alphabetic': `vAlphabetic`,
        values: 0,
        vectorEffect: 1,
        'vector-effect': `vectorEffect`,
        version: 0,
        vertAdvY: 1,
        'vert-adv-y': `vertAdvY`,
        vertOriginX: 1,
        'vert-origin-x': `vertOriginX`,
        vertOriginY: 1,
        'vert-origin-y': `vertOriginY`,
        vHanging: 1,
        'v-hanging': `vHanging`,
        vIdeographic: 1,
        'v-ideographic': `vIdeographic`,
        viewBox: 1,
        viewTarget: 1,
        visibility: 0,
        vMathematical: 1,
        'v-mathematical': `vMathematical`,
        vocab: 0,
        widths: 0,
        wordSpacing: 1,
        'word-spacing': `wordSpacing`,
        writingMode: 1,
        'writing-mode': `writingMode`,
        x1: 0,
        x2: 0,
        x: 0,
        xChannelSelector: 1,
        xHeight: 1,
        'x-height': `xHeight`,
        xlinkActuate: 1,
        'xlink:actuate': `xlinkActuate`,
        xlinkArcrole: 1,
        'xlink:arcrole': `xlinkArcrole`,
        xlinkHref: 1,
        'xlink:href': `xlinkHref`,
        xlinkRole: 1,
        'xlink:role': `xlinkRole`,
        xlinkShow: 1,
        'xlink:show': `xlinkShow`,
        xlinkTitle: 1,
        'xlink:title': `xlinkTitle`,
        xlinkType: 1,
        'xlink:type': `xlinkType`,
        xmlBase: 1,
        'xml:base': `xmlBase`,
        xmlLang: 1,
        'xml:lang': `xmlLang`,
        xmlns: 0,
        'xml:space': `xmlSpace`,
        xmlnsXlink: 1,
        'xmlns:xlink': `xmlnsXlink`,
        xmlSpace: 1,
        y1: 0,
        y2: 0,
        y: 0,
        yChannelSelector: 1,
        z: 0,
        zoomAndPan: 1,
      }));
  }),
  p = i((e) => {
    var t = 0,
      n = 1,
      r = 2,
      i = 3,
      a = 4,
      o = 5,
      s = 6;
    function c(e, t, n, o, s, c, l) {
      ((this.acceptsBooleans = t === r || t === i || t === a),
        (this.attributeName = o),
        (this.attributeNamespace = s),
        (this.mustUseProperty = n),
        (this.propertyName = e),
        (this.type = t),
        (this.sanitizeURL = c),
        (this.removeEmptyString = l));
    }
    var l = {};
    ([
      `children`,
      `dangerouslySetInnerHTML`,
      `defaultValue`,
      `defaultChecked`,
      `innerHTML`,
      `suppressContentEditableWarning`,
      `suppressHydrationWarning`,
      `style`,
    ].forEach((e) => {
      l[e] = new c(e, t, !1, e, null, !1, !1);
    }),
      [
        [`acceptCharset`, `accept-charset`],
        [`className`, `class`],
        [`htmlFor`, `for`],
        [`httpEquiv`, `http-equiv`],
      ].forEach(([e, t]) => {
        l[e] = new c(e, n, !1, t, null, !1, !1);
      }),
      [`contentEditable`, `draggable`, `spellCheck`, `value`].forEach((e) => {
        l[e] = new c(e, r, !1, e.toLowerCase(), null, !1, !1);
      }),
      [
        `autoReverse`,
        `externalResourcesRequired`,
        `focusable`,
        `preserveAlpha`,
      ].forEach((e) => {
        l[e] = new c(e, r, !1, e, null, !1, !1);
      }),
      [
        `allowFullScreen`,
        `async`,
        `autoFocus`,
        `autoPlay`,
        `controls`,
        `default`,
        `defer`,
        `disabled`,
        `disablePictureInPicture`,
        `disableRemotePlayback`,
        `formNoValidate`,
        `hidden`,
        `loop`,
        `noModule`,
        `noValidate`,
        `open`,
        `playsInline`,
        `readOnly`,
        `required`,
        `reversed`,
        `scoped`,
        `seamless`,
        `itemScope`,
      ].forEach((e) => {
        l[e] = new c(e, i, !1, e.toLowerCase(), null, !1, !1);
      }),
      [`checked`, `multiple`, `muted`, `selected`].forEach((e) => {
        l[e] = new c(e, i, !0, e, null, !1, !1);
      }),
      [`capture`, `download`].forEach((e) => {
        l[e] = new c(e, a, !1, e, null, !1, !1);
      }),
      [`cols`, `rows`, `size`, `span`].forEach((e) => {
        l[e] = new c(e, s, !1, e, null, !1, !1);
      }),
      [`rowSpan`, `start`].forEach((e) => {
        l[e] = new c(e, o, !1, e.toLowerCase(), null, !1, !1);
      }));
    var u = /[\-\:]([a-z])/g,
      d = (e) => e[1].toUpperCase();
    (`accent-height.alignment-baseline.arabic-form.baseline-shift.cap-height.clip-path.clip-rule.color-interpolation.color-interpolation-filters.color-profile.color-rendering.dominant-baseline.enable-background.fill-opacity.fill-rule.flood-color.flood-opacity.font-family.font-size.font-size-adjust.font-stretch.font-style.font-variant.font-weight.glyph-name.glyph-orientation-horizontal.glyph-orientation-vertical.horiz-adv-x.horiz-origin-x.image-rendering.letter-spacing.lighting-color.marker-end.marker-mid.marker-start.overline-position.overline-thickness.paint-order.panose-1.pointer-events.rendering-intent.shape-rendering.stop-color.stop-opacity.strikethrough-position.strikethrough-thickness.stroke-dasharray.stroke-dashoffset.stroke-linecap.stroke-linejoin.stroke-miterlimit.stroke-opacity.stroke-width.text-anchor.text-decoration.text-rendering.underline-position.underline-thickness.unicode-bidi.unicode-range.units-per-em.v-alphabetic.v-hanging.v-ideographic.v-mathematical.vector-effect.vert-adv-y.vert-origin-x.vert-origin-y.word-spacing.writing-mode.xmlns:xlink.x-height`
      .split(`.`)
      .forEach((e) => {
        let t = e.replace(u, d);
        l[t] = new c(t, n, !1, e, null, !1, !1);
      }),
      [
        `xlink:actuate`,
        `xlink:arcrole`,
        `xlink:role`,
        `xlink:show`,
        `xlink:title`,
        `xlink:type`,
      ].forEach((e) => {
        let t = e.replace(u, d);
        l[t] = new c(t, n, !1, e, `http://www.w3.org/1999/xlink`, !1, !1);
      }),
      [`xml:base`, `xml:lang`, `xml:space`].forEach((e) => {
        let t = e.replace(u, d);
        l[t] = new c(
          t,
          n,
          !1,
          e,
          `http://www.w3.org/XML/1998/namespace`,
          !1,
          !1,
        );
      }),
      [`tabIndex`, `crossOrigin`].forEach((e) => {
        l[e] = new c(e, n, !1, e.toLowerCase(), null, !1, !1);
      }));
    var p = `xlinkHref`;
    ((l[p] = new c(
      `xlinkHref`,
      n,
      !1,
      `xlink:href`,
      `http://www.w3.org/1999/xlink`,
      !0,
      !1,
    )),
      [`src`, `href`, `action`, `formAction`].forEach((e) => {
        l[e] = new c(e, n, !1, e.toLowerCase(), null, !0, !0);
      }));
    var { CAMELCASE: m, SAME: h, possibleStandardNames: g } = f(),
      _ = RegExp.prototype.test.bind(
        RegExp(
          `^(data|aria)-[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`,
        ),
      ),
      v = Object.keys(g).reduce((e, t) => {
        let n = g[t];
        return (
          n === h
            ? (e[t] = t)
            : n === m
              ? (e[t.toLowerCase()] = t)
              : (e[t] = n),
          e
        );
      }, {});
    ((e.BOOLEAN = i),
      (e.BOOLEANISH_STRING = r),
      (e.NUMERIC = o),
      (e.OVERLOADED_BOOLEAN = a),
      (e.POSITIVE_NUMERIC = s),
      (e.RESERVED = t),
      (e.STRING = n),
      (e.getPropertyInfo = function (e) {
        return l.hasOwnProperty(e) ? l[e] : null;
      }),
      (e.isCustomAttribute = _),
      (e.possibleStandardNames = v));
  }),
  m = i((e, t) => {
    var n = /\/\*(?:[^*]|\*(?!\/))*\*\//g,
      r = /\n/g,
      i = /^\s*/,
      a = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,
      o = /^:\s*/,
      s =
        /^((?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|url\((?:'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|[^)]*)\)|[^};])+)/,
      c = /^[;\s]*/;
    t.exports = function (e, t) {
      if (typeof e != `string`)
        throw TypeError(`First argument must be a string`);
      if (!e) return [];
      t ||= {};
      var l = 1,
        u = 1;
      function d(e) {
        var t = e.match(r);
        t && (l += t.length);
        var n = e.lastIndexOf(`
`);
        u = ~n ? e.length - n : u + e.length;
      }
      function f() {
        var e = { line: l, column: u };
        return function (t) {
          return ((t.position = new p(e)), g(), t);
        };
      }
      function p(e) {
        ((this.start = e),
          (this.end = { line: l, column: u }),
          (this.source = t.source));
      }
      p.prototype.content = e;
      function m(n) {
        var r = Error(t.source + `:` + l + `:` + u + `: ` + n);
        if (
          ((r.reason = n),
          (r.filename = t.source),
          (r.line = l),
          (r.column = u),
          (r.source = e),
          !t.silent)
        )
          throw r;
      }
      function h(t) {
        var n = t.exec(e);
        if (n) {
          var r = n[0];
          return (d(r), (e = e.slice(r.length)), n);
        }
      }
      function g() {
        h(i);
      }
      function _(e) {
        for (var t; (t = v());) e.push(t);
        return e;
      }
      function v() {
        var t = f();
        if (e.charAt(0) == `/` && e.charAt(1) == `*`) {
          for (
            var n = 2;
            e.charAt(n) != `` && (e.charAt(n) != `*` || e.charAt(n + 1) != `/`);
          )
            ++n;
          if (((n += 2), e.charAt(n - 1) === ``))
            return m(`End of comment missing`);
          var r = e.slice(2, n - 2);
          return (
            (u += 2),
            d(r),
            (e = e.slice(n)),
            (u += 2),
            t({ type: `comment`, comment: r })
          );
        }
      }
      function y() {
        var e = f(),
          t = h(a);
        if (t) {
          if ((v(), !h(o))) return m(`property missing ':'`);
          var r = h(s),
            i = e({
              type: `declaration`,
              property: t[0].replace(n, ``).trim(),
              value: r ? r[0].replace(n, ``).trim() : ``,
            });
          return (h(c), i);
        }
      }
      function b() {
        var e = [];
        _(e);
        for (var t; (t = y());) (e.push(t), _(e));
        return e;
      }
      return (g(), b());
    };
  }),
  h = i((e, t) => {
    var n = Object.create,
      r = Object.defineProperty,
      i = Object.getOwnPropertyDescriptor,
      a = Object.getOwnPropertyNames,
      o = Object.getPrototypeOf,
      s = Object.prototype.hasOwnProperty,
      c = (e, t, n, o) => {
        if ((t && typeof t == `object`) || typeof t == `function`)
          for (var c = a(t), l = 0, u = c.length, d; l < u; l++)
            ((d = c[l]),
              !s.call(e, d) &&
                d !== n &&
                r(e, d, {
                  get: ((e) => t[e]).bind(null, d),
                  enumerable: !(o = i(t, d)) || o.enumerable,
                }));
        return e;
      },
      l = (e, t, i) => (
        (i = e == null ? {} : n(o(e))),
        c(
          t || !e || !e.__esModule
            ? r(i, `default`, { value: e, enumerable: !0 })
            : i,
          e,
        )
      ),
      u = m();
    ((u = l(u)),
      (t.exports = function (e, t) {
        let n = null;
        if (!e || typeof e != `string`) return n;
        let r = (0, u.default)(e),
          i = typeof t == `function`;
        return (
          r.forEach((e) => {
            if (e.type !== `declaration`) return;
            let { property: r, value: a } = e;
            i ? t(r, a, e) : a && ((n ??= {}), (n[r] = a));
          }),
          n
        );
      }));
  }),
  g = i((e, t) => {
    var n = Object.create,
      r = Object.defineProperty,
      i = Object.getOwnPropertyDescriptor,
      a = Object.getOwnPropertyNames,
      o = Object.getPrototypeOf,
      s = Object.prototype.hasOwnProperty,
      c = (e, t, n, o) => {
        if ((t && typeof t == `object`) || typeof t == `function`)
          for (var c = a(t), l = 0, u = c.length, d; l < u; l++)
            ((d = c[l]),
              !s.call(e, d) &&
                d !== n &&
                r(e, d, {
                  get: ((e) => t[e]).bind(null, d),
                  enumerable: !(o = i(t, d)) || o.enumerable,
                }));
        return e;
      },
      l = (e, t, i) => (
        (i = e == null ? {} : n(o(e))),
        c(
          t || !e || !e.__esModule
            ? r(i, `default`, { value: e, enumerable: !0 })
            : i,
          e,
        )
      ),
      u = h();
    u = l(u);
    var d = /^--[a-zA-Z0-9_-]+$/,
      f = /-([a-z])/g,
      p = /^[^-]+$/,
      m = /^-(webkit|moz|ms|o|khtml)-/,
      g = /^-(ms)-/,
      _ = (e) => !e || p.test(e) || d.test(e),
      v = (e, t) => t.toUpperCase(),
      y = (e, t) => `${t}-`,
      b = (e, t = {}) =>
        _(e)
          ? e
          : ((e = e.toLowerCase()),
            (e = t.reactCompat ? e.replace(g, y) : e.replace(m, y)),
            e.replace(f, v));
    t.exports = function (e, t) {
      let n = {};
      return (
        !e ||
          typeof e != `string` ||
          (0, u.default)(e, (e, r) => {
            e && r && (n[b(e, t)] = r);
          }),
        n
      );
    };
  }),
  _ = i((e, t, n) => {
    var r =
      (n && n.__importDefault) ||
      function (e) {
        return e && e.__esModule ? e : { default: e };
      };
    (Object.defineProperty(e, '__esModule', { value: !0 }),
      (e.returnFirstArg =
        e.canTextBeChildOfNode =
        e.ELEMENTS_WITH_NO_TEXT_CHILDREN =
        e.PRESERVE_CUSTOM_ATTRIBUTES =
          void 0),
      (e.isCustomComponent = c),
      (e.setStyleProp = u));
    var i = a(),
      o = r(g()),
      s = new Set([
        `annotation-xml`,
        `color-profile`,
        `font-face`,
        `font-face-src`,
        `font-face-uri`,
        `font-face-format`,
        `font-face-name`,
        `missing-glyph`,
      ]);
    function c(e, t) {
      return e.includes(`-`) ? !s.has(e) : !!(t && typeof t.is == `string`);
    }
    var l = { reactCompat: !0 };
    function u(e, t) {
      if (typeof e == `string`) {
        if (!e.trim()) t.style = {};
        else
          try {
            t.style = (0, o.default)(e, l);
          } catch {
            t.style = {};
          }
      }
    }
    ((e.PRESERVE_CUSTOM_ATTRIBUTES = Number(i.version.split(`.`)[0]) >= 16),
      (e.ELEMENTS_WITH_NO_TEXT_CHILDREN = new Set([
        `tr`,
        `tbody`,
        `thead`,
        `tfoot`,
        `colgroup`,
        `table`,
        `head`,
        `html`,
        `frameset`,
      ])),
      (e.canTextBeChildOfNode = (t) =>
        !e.ELEMENTS_WITH_NO_TEXT_CHILDREN.has(t.name)),
      (e.returnFirstArg = (e) => e));
  }),
  v = i((e) => {
    (Object.defineProperty(e, '__esModule', { value: !0 }), (e.default = o));
    var t = p(),
      n = _(),
      r = [`checked`, `value`],
      i = [`input`, `select`, `textarea`],
      a = { reset: !0, submit: !0 };
    function o(e = {}, o) {
      let c = {},
        l = !!(e.type && a[e.type]);
      for (let a in e) {
        let u = e[a];
        if ((0, t.isCustomAttribute)(a)) {
          c[a] = u;
          continue;
        }
        let d = a.toLowerCase(),
          f = s(d);
        if (f) {
          let e = (0, t.getPropertyInfo)(f);
          switch (
            (r.includes(f) && i.includes(o) && !l && (f = s(`default` + d)),
            (c[f] = u),
            f === `style` && (0, n.setStyleProp)(u, c),
            e?.type)
          ) {
            case t.BOOLEAN:
              c[f] = !0;
              break;
            case t.OVERLOADED_BOOLEAN:
              u === `` && (c[f] = !0);
          }
        } else n.PRESERVE_CUSTOM_ATTRIBUTES && (c[a] = u);
      }
      return c;
    }
    function s(e) {
      return t.possibleStandardNames[e];
    }
  });
function y(e) {
  return e.type === b.Tag || e.type === b.Script || e.type === b.Style;
}
var b,
  x = t(() => {
    ((function (e) {
      ((e.Root = `root`),
        (e.Text = `text`),
        (e.Directive = `directive`),
        (e.Comment = `comment`),
        (e.Script = `script`),
        (e.Style = `style`),
        (e.Tag = `tag`),
        (e.CDATA = `cdata`),
        (e.Doctype = `doctype`));
    })((b ||= {})),
      b.Root,
      b.Text,
      b.Directive,
      b.Comment,
      b.Script,
      b.Style,
      b.Tag,
      b.CDATA,
      b.Doctype);
  });
function S(e) {
  return y(e);
}
function C(e) {
  return e.type === b.CDATA;
}
function w(e) {
  return e.type === b.Text;
}
function T(e) {
  return e.type === b.Comment;
}
function E(e) {
  return e.type === b.Directive;
}
function D(e) {
  return e.type === b.Root;
}
function O(e) {
  return Object.hasOwn(e, `children`);
}
function k(e, t = !1) {
  let n;
  if (w(e)) n = new N(e.data);
  else if (T(e)) n = new P(e.data);
  else if (S(e)) {
    let r = t ? A(e.children) : [],
      i = new z(e.name, { ...e.attribs }, r);
    for (let e of r) e.parent = i;
    (e.namespace != null && (i.namespace = e.namespace),
      e[`x-attribsNamespace`] &&
        (i[`x-attribsNamespace`] = { ...e[`x-attribsNamespace`] }),
      e[`x-attribsPrefix`] &&
        (i[`x-attribsPrefix`] = { ...e[`x-attribsPrefix`] }),
      (n = i));
  } else if (C(e)) {
    let r = t ? A(e.children) : [],
      i = new L(r);
    for (let e of r) e.parent = i;
    n = i;
  } else if (D(e)) {
    let r = t ? A(e.children) : [],
      i = new R(r);
    for (let e of r) e.parent = i;
    (e[`x-mode`] && (i[`x-mode`] = e[`x-mode`]), (n = i));
  } else if (E(e)) {
    let t = new F(e.name, e.data);
    (e[`x-name`] != null &&
      ((t[`x-name`] = e[`x-name`]),
      (t[`x-publicId`] = e[`x-publicId`]),
      (t[`x-systemId`] = e[`x-systemId`])),
      (n = t));
  } else throw Error(`Not implemented yet: ${e.type}`);
  return (
    (n.startIndex = e.startIndex),
    (n.endIndex = e.endIndex),
    e.sourceCodeLocation != null &&
      (n.sourceCodeLocation = e.sourceCodeLocation),
    n
  );
}
function A(e) {
  let t = e.map((e) => k(e, !0));
  for (let e = 1; e < t.length; e++)
    ((t[e].prev = t[e - 1]), (t[e - 1].next = t[e]));
  return t;
}
var j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B = t(() => {
    (x(),
      (j = class {
        parent = null;
        prev = null;
        next = null;
        startIndex = null;
        endIndex = null;
        get parentNode() {
          return this.parent;
        }
        set parentNode(e) {
          this.parent = e;
        }
        get previousSibling() {
          return this.prev;
        }
        set previousSibling(e) {
          this.prev = e;
        }
        get nextSibling() {
          return this.next;
        }
        set nextSibling(e) {
          this.next = e;
        }
        cloneNode(e = !1) {
          return k(this, e);
        }
      }),
      (M = class extends j {
        data;
        constructor(e) {
          (super(), (this.data = e));
        }
        get nodeValue() {
          return this.data;
        }
        set nodeValue(e) {
          this.data = e;
        }
      }),
      (N = class extends M {
        type = b.Text;
        get nodeType() {
          return 3;
        }
      }),
      (P = class extends M {
        type = b.Comment;
        get nodeType() {
          return 8;
        }
      }),
      (F = class extends M {
        type = b.Directive;
        name;
        constructor(e, t) {
          (super(t), (this.name = e));
        }
        get nodeType() {
          return 1;
        }
        'x-name';
        'x-publicId';
        'x-systemId';
      }),
      (I = class extends j {
        children;
        constructor(e) {
          (super(), (this.children = e));
        }
        get firstChild() {
          return this.children[0] ?? null;
        }
        get lastChild() {
          return this.children.length > 0
            ? this.children[this.children.length - 1]
            : null;
        }
        get childNodes() {
          return this.children;
        }
        set childNodes(e) {
          this.children = e;
        }
      }),
      (L = class extends I {
        type = b.CDATA;
        get nodeType() {
          return 4;
        }
      }),
      (R = class extends I {
        type = b.Root;
        get nodeType() {
          return 9;
        }
      }),
      (z = class extends I {
        name;
        attribs;
        type;
        constructor(
          e,
          t,
          n = [],
          r = e === `script` ? b.Script : e === `style` ? b.Style : b.Tag,
        ) {
          (super(n), (this.name = e), (this.attribs = t), (this.type = r));
        }
        get nodeType() {
          return 1;
        }
        get tagName() {
          return this.name;
        }
        set tagName(e) {
          this.name = e;
        }
        get attributes() {
          return Object.keys(this.attribs).map((e) => ({
            name: e,
            value: this.attribs[e],
            namespace: this[`x-attribsNamespace`]?.[e],
            prefix: this[`x-attribsPrefix`]?.[e],
          }));
        }
        namespace;
        'x-attribsNamespace';
        'x-attribsPrefix';
      }));
  }),
  V = r({
    CDATA: () => L,
    Comment: () => P,
    DataNode: () => M,
    Document: () => R,
    DomHandler: () => U,
    Element: () => z,
    Node: () => j,
    NodeWithChildren: () => I,
    ProcessingInstruction: () => F,
    Text: () => N,
    cloneNode: () => k,
    default: () => U,
    hasChildren: () => O,
    isCDATA: () => C,
    isComment: () => T,
    isDirective: () => E,
    isDocument: () => D,
    isTag: () => S,
    isText: () => w,
  }),
  H,
  U,
  W = t(() => {
    (x(),
      B(),
      B(),
      (H = { withStartIndices: !1, withEndIndices: !1, xmlMode: !1 }),
      (U = class {
        dom = [];
        root = new R(this.dom);
        callback;
        options;
        elementCB;
        done = !1;
        tagStack = [this.root];
        lastNode = null;
        parser = null;
        constructor(e, t, n) {
          (typeof t == `function` && ((n = t), (t = H)),
            typeof e == `object` && ((t = e), (e = void 0)),
            (this.callback = e ?? null),
            (this.options = t ?? H),
            (this.elementCB = n ?? null));
        }
        onparserinit(e) {
          this.parser = e;
        }
        onreset() {
          ((this.dom = []),
            (this.root = new R(this.dom)),
            (this.done = !1),
            (this.tagStack = [this.root]),
            (this.lastNode = null),
            (this.parser = null));
        }
        onend() {
          this.done ||
            ((this.done = !0), (this.parser = null), this.handleCallback(null));
        }
        onerror(e) {
          this.handleCallback(e);
        }
        onclosetag() {
          this.lastNode = null;
          let e = this.tagStack.pop();
          (this.options.withEndIndices &&
            this.parser &&
            (e.endIndex = this.parser.endIndex),
            this.elementCB && this.elementCB(e));
        }
        onopentag(e, t) {
          let n = this.options.xmlMode ? b.Tag : void 0,
            r = new z(e, t, void 0, n);
          (this.addNode(r), this.tagStack.push(r));
        }
        ontext(e) {
          let { lastNode: t } = this;
          if (t && t.type === b.Text)
            ((t.data += e),
              this.options.withEndIndices &&
                this.parser &&
                (t.endIndex = this.parser.endIndex));
          else {
            let t = new N(e);
            (this.addNode(t), (this.lastNode = t));
          }
        }
        oncomment(e) {
          if (this.lastNode && this.lastNode.type === b.Comment) {
            this.lastNode.data += e;
            return;
          }
          let t = new P(e);
          (this.addNode(t), (this.lastNode = t));
        }
        oncommentend() {
          this.lastNode = null;
        }
        oncdatastart() {
          let e = new N(``),
            t = new L([e]);
          (this.addNode(t), (e.parent = t), (this.lastNode = e));
        }
        oncdataend() {
          this.lastNode = null;
        }
        onprocessinginstruction(e, t) {
          let n = new F(e, t);
          this.addNode(n);
        }
        handleCallback(e) {
          if (typeof this.callback == `function`) this.callback(e, this.dom);
          else if (e) throw e;
        }
        addNode(e) {
          let t = this.tagStack[this.tagStack.length - 1],
            n = t.children[t.children.length - 1];
          (this.options.withStartIndices &&
            this.parser &&
            (e.startIndex = this.parser.startIndex),
            this.options.withEndIndices &&
              this.parser &&
              (e.endIndex = this.parser.endIndex),
            t.children.push(e),
            n && ((e.prev = n), (n.next = e)),
            (e.parent = t),
            (this.lastNode = null));
        }
      }));
  }),
  G = i((t, n, r) => {
    var i =
      (r && r.__importDefault) ||
      function (e) {
        return e && e.__esModule ? e : { default: e };
      };
    (Object.defineProperty(t, '__esModule', { value: !0 }), (t.default = d));
    var o = (W(), e(V)),
      s = a(),
      c = i(v()),
      l = _(),
      u = {
        cloneElement: s.cloneElement,
        createElement: s.createElement,
        isValidElement: s.isValidElement,
      };
    function d(e, t = {}) {
      let n = [],
        r = typeof t.replace == `function`,
        i = t.transform ?? l.returnFirstArg,
        {
          cloneElement: a,
          createElement: o,
          isValidElement: s,
        } = t.library ?? u,
        m = e.length;
      f(e);
      for (let u = 0; u < m; u++) {
        let f = e[u];
        if (r) {
          let e = t.replace?.call(t, f, u);
          if (s(e)) {
            (m > 1 && (e = a(e, { key: e.key ?? u })), n.push(i(e, f, u)));
            continue;
          }
        }
        if (f.type === `text`) {
          let e = !f.data.trim().length;
          if (
            (e && f.parent && !(0, l.canTextBeChildOfNode)(f.parent)) ||
            (t.trim && e)
          )
            continue;
          n.push(i(f.data, f, u));
          continue;
        }
        let h = f,
          g = {};
        p(h)
          ? ((0, l.setStyleProp)(h.attribs.style, h.attribs), (g = h.attribs))
          : h.attribs && (g = (0, c.default)(h.attribs, h.name));
        let _;
        switch (f.type) {
          case `script`:
          case `style`:
            f.children[0] &&
              (g.dangerouslySetInnerHTML = { __html: f.children[0].data });
            break;
          case `tag`:
            f.name === `textarea` && f.children[0]
              ? (g.defaultValue = f.children[0].data)
              : f.children?.length && (_ = d(f.children, t));
            break;
          default:
            continue;
        }
        (m > 1 && (g.key = u), n.push(i(o(f.name, g, _), f, u)));
      }
      return n.length === 1 ? n[0] : n;
    }
    function f(e) {
      for (let t of e)
        switch (t.type) {
          case `tag`:
          case `script`:
          case `style`:
            (Object.setPrototypeOf(t, o.Element.prototype), f(t.children));
            break;
          case `text`:
            Object.setPrototypeOf(t, o.Text.prototype);
            break;
          case `comment`:
            Object.setPrototypeOf(t, o.Comment.prototype);
        }
    }
    function p(e) {
      return (
        l.PRESERVE_CUSTOM_ATTRIBUTES &&
        e.type === `tag` &&
        (0, l.isCustomComponent)(e.name, e.attribs)
      );
    }
  }),
  K = i((t, n, r) => {
    var i =
      (r && r.__importDefault) ||
      function (e) {
        return e && e.__esModule ? e : { default: e };
      };
    (Object.defineProperty(t, '__esModule', { value: !0 }),
      (t.htmlToDOM =
        t.domToReact =
        t.attributesToProps =
        t.Text =
        t.ProcessingInstruction =
        t.Element =
        t.Comment =
          void 0),
      (t.default = l));
    var a = i(d());
    ((t.htmlToDOM = a.default), (t.attributesToProps = i(v()).default));
    var o = i(G());
    t.domToReact = o.default;
    var s = (W(), e(V));
    (Object.defineProperty(t, 'Comment', {
      enumerable: !0,
      get: function () {
        return s.Comment;
      },
    }),
      Object.defineProperty(t, 'Element', {
        enumerable: !0,
        get: function () {
          return s.Element;
        },
      }),
      Object.defineProperty(t, 'ProcessingInstruction', {
        enumerable: !0,
        get: function () {
          return s.ProcessingInstruction;
        },
      }),
      Object.defineProperty(t, 'Text', {
        enumerable: !0,
        get: function () {
          return s.Text;
        },
      }));
    var c = { lowerCaseAttributeNames: !1 };
    function l(e, t) {
      if (typeof e != `string`)
        throw TypeError(`First argument must be a string`);
      if (!e) return [];
      let n = Object.assign(Object.assign({}, t?.htmlparser2 ?? c), {
        trustedTypePolicy: t?.trustedTypePolicy,
      });
      return (0, o.default)((0, a.default)(e, n), t);
    }
  }),
  q,
  J;
function Y() {
  return (Y = t(() => {
    ((q = n(K(), 1)), K(), (J = q.default.default || q.default));
  }))();
}
var X, Z;
function Q() {
  return (Q = t(() => {
    ((X = (e) => {
      let t = {
        '&': `&amp;`,
        '<': `&lt;`,
        '>': `&gt;`,
        '"': `&quot;`,
        "'": `&#39;`,
      };
      return e.replace(/[&<>"']/g, (e) => t[e]);
    }),
      (Z = (e) =>
        e
          .map(
            (e) =>
              `<p>` +
              e.children
                .map((e) => {
                  let t = X(e.text);
                  return (
                    e.bold && (t = `<strong>` + t + `</strong>`),
                    e.italic && (t = `<em>` + t + `</em>`),
                    e.underline && (t = `<u>` + t + `</u>`),
                    t
                  );
                })
                .join(``) +
              `</p>`,
          )
          .join(``)));
  }))();
}
export { Y as i, Z as n, J as r, Q as t };
