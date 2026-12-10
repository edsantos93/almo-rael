import {
  setupQuoteForm,
  setupSolutionCarousels,
  renderPhoto,
  renderPhotoCarousel,
} from "./interactions-4249a48bfefd.js";

(function () {
  const e = document.createElement("link").relList;
  if (e && e.supports && e.supports("modulepreload")) return;
  for (const i of document.querySelectorAll('link[rel="modulepreload"]')) r(i);
  new MutationObserver((i) => {
    for (const n of i)
      if (n.type === "childList")
        for (const s of n.addedNodes)
          s.tagName === "LINK" && s.rel === "modulepreload" && r(s);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(i) {
    const n = {};
    return (
      i.integrity && (n.integrity = i.integrity),
      i.referrerPolicy && (n.referrerPolicy = i.referrerPolicy),
      i.crossOrigin === "use-credentials"
        ? (n.credentials = "include")
        : i.crossOrigin === "anonymous"
          ? (n.credentials = "omit")
          : (n.credentials = "same-origin"),
      n
    );
  }
  function r(i) {
    if (i.ep) return;
    i.ep = !0;
    const n = t(i);
    fetch(i.href, n);
  }
})();
const Ll = "modulepreload",
  Il = function (a) {
    return "/" + a;
  },
  go = {},
  zl = function (e, t, r) {
    let i = Promise.resolve();
    if (t && t.length > 0) {
      let s = function (c) {
        return Promise.all(
          c.map((u) =>
            Promise.resolve(u).then(
              (h) => ({ status: "fulfilled", value: h }),
              (h) => ({ status: "rejected", reason: h }),
            ),
          ),
        );
      };
      document.getElementsByTagName("link");
      const o = document.querySelector("meta[property=csp-nonce]"),
        l =
          (o == null ? void 0 : o.nonce) ||
          (o == null ? void 0 : o.getAttribute("nonce"));
      i = s(
        t.map((c) => {
          if (((c = Il(c)), c in go)) return;
          go[c] = !0;
          const u = c.endsWith(".css"),
            h = u ? '[rel="stylesheet"]' : "";
          if (document.querySelector(`link[href="${c}"]${h}`)) return;
          const d = document.createElement("link");
          if (
            ((d.rel = u ? "stylesheet" : Ll),
            u || (d.as = "script"),
            (d.crossOrigin = ""),
            (d.href = c),
            l && d.setAttribute("nonce", l),
            document.head.appendChild(d),
            u)
          )
            return new Promise((f, _) => {
              (d.addEventListener("load", f),
                d.addEventListener("error", () =>
                  _(new Error(`Unable to preload CSS for ${c}`)),
                ));
            });
        }),
      );
    }
    function n(s) {
      const o = new Event("vite:preloadError", { cancelable: !0 });
      if (((o.payload = s), window.dispatchEvent(o), !o.defaultPrevented))
        throw s;
    }
    return i.then((s) => {
      for (const o of s || []) o.status === "rejected" && n(o.reason);
      return e().catch(n);
    });
  };
function ir(a) {
  if (a === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return a;
}
function ia(a, e) {
  ((a.prototype = Object.create(e.prototype)),
    (a.prototype.constructor = a),
    (a.__proto__ = e));
}
/*!
 * GSAP 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */ var Tt = {
    autoSleep: 120,
    force3D: "auto",
    nullTargetWarn: 1,
    units: { lineHeight: "" },
  },
  bi = { duration: 0.5, overwrite: !1, delay: 0 },
  Vs,
  Ve,
  oe,
  Et = 1e8,
  re = 1 / Et,
  bs = Math.PI * 2,
  Nl = bs / 4,
  Fl = 0,
  na = Math.sqrt,
  $l = Math.cos,
  Bl = Math.sin,
  Re = function (e) {
    return typeof e == "string";
  },
  pe = function (e) {
    return typeof e == "function";
  },
  cr = function (e) {
    return typeof e == "number";
  },
  js = function (e) {
    return typeof e > "u";
  },
  Jt = function (e) {
    return typeof e == "object";
  },
  lt = function (e) {
    return e !== !1;
  },
  Gs = function () {
    return typeof window < "u";
  },
  mn = function (e) {
    return pe(e) || Re(e);
  },
  sa =
    (typeof ArrayBuffer == "function" && ArrayBuffer.isView) || function () {},
  je = Array.isArray,
  xs = /(?:-?\.?\d|\.)+/gi,
  oa = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,
  fi = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g,
  is = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,
  aa = /[+-]=-?[.\d]+/,
  la = /[^,'"\[\]\s]+/gi,
  ql = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,
  ce,
  Vt,
  Ts,
  Ws,
  wt = {},
  Bn = {},
  ca,
  ua = function (e) {
    return (Bn = Kr(e, wt)) && dt;
  },
  Hs = function (e, t) {
    return console.warn(
      "Invalid property",
      e,
      "set to",
      t,
      "Missing plugin? gsap.registerPlugin()",
    );
  },
  Ji = function (e, t) {
    return !t && console.warn(e);
  },
  fa = function (e, t) {
    return (e && (wt[e] = t) && Bn && (Bn[e] = t)) || wt;
  },
  en = function () {
    return 0;
  },
  Yl = { suppressEvents: !0, isStart: !0, kill: !1 },
  Dn = { suppressEvents: !0, kill: !1 },
  Ul = { suppressEvents: !0 },
  Ks = {},
  wr = [],
  ws = {},
  da,
  vt = {},
  ns = {},
  vo = 30,
  Mn = [],
  Qs = "",
  Zs = function (e) {
    var t = e[0],
      r,
      i;
    if ((Jt(t) || pe(t) || (e = [e]), !(r = (t._gsap || {}).harness))) {
      for (i = Mn.length; i-- && !Mn[i].targetTest(t););
      r = Mn[i];
    }
    for (i = e.length; i--;)
      (e[i] && (e[i]._gsap || (e[i]._gsap = new za(e[i], r)))) ||
        e.splice(i, 1);
    return e;
  },
  Ur = function (e) {
    return e._gsap || Zs(Ct(e))[0]._gsap;
  },
  pa = function (e, t, r) {
    return (r = e[t]) && pe(r)
      ? e[t]()
      : (js(r) && e.getAttribute && e.getAttribute(t)) || r;
  },
  ct = function (e, t) {
    return (e = e.split(",")).forEach(t) || e;
  },
  ve = function (e) {
    return Math.round(e * 1e5) / 1e5 || 0;
  },
  Me = function (e) {
    return Math.round(e * 1e7) / 1e7 || 0;
  },
  hi = function (e, t) {
    var r = t.charAt(0),
      i = parseFloat(t.substr(2));
    return (
      (e = parseFloat(e)),
      r === "+" ? e + i : r === "-" ? e - i : r === "*" ? e * i : e / i
    );
  },
  Xl = function (e, t) {
    for (var r = t.length, i = 0; e.indexOf(t[i]) < 0 && ++i < r;);
    return i < r;
  },
  qn = function () {
    var e = wr.length,
      t = wr.slice(0),
      r,
      i;
    for (ws = {}, wr.length = 0, r = 0; r < e; r++)
      ((i = t[r]),
        i && i._lazy && (i.render(i._lazy[0], i._lazy[1], !0)._lazy = 0));
  },
  ha = function (e, t, r, i) {
    (wr.length && !Ve && qn(),
      e.render(t, r, Ve && t < 0 && (e._initted || e._startAt)),
      wr.length && !Ve && qn());
  },
  _a = function (e) {
    var t = parseFloat(e);
    return (t || t === 0) && (e + "").match(la).length < 2
      ? t
      : Re(e)
        ? e.trim()
        : e;
  },
  ma = function (e) {
    return e;
  },
  Dt = function (e, t) {
    for (var r in t) r in e || (e[r] = t[r]);
    return e;
  },
  Vl = function (e) {
    return function (t, r) {
      for (var i in r)
        i in t || (i === "duration" && e) || i === "ease" || (t[i] = r[i]);
    };
  },
  Kr = function (e, t) {
    for (var r in t) e[r] = t[r];
    return e;
  },
  yo = function a(e, t) {
    for (var r in t)
      r !== "__proto__" &&
        r !== "constructor" &&
        r !== "prototype" &&
        (e[r] = Jt(t[r]) ? a(e[r] || (e[r] = {}), t[r]) : t[r]);
    return e;
  },
  Yn = function (e, t) {
    var r = {},
      i;
    for (i in e) i in t || (r[i] = e[i]);
    return r;
  },
  qi = function (e) {
    var t = e.parent || ce,
      r = e.keyframes ? Vl(je(e.keyframes)) : Dt;
    if (lt(e.inherit))
      for (; t;) (r(e, t.vars.defaults), (t = t.parent || t._dp));
    return e;
  },
  jl = function (e, t) {
    for (var r = e.length, i = r === t.length; i && r-- && e[r] === t[r];);
    return r < 0;
  },
  ga = function (e, t, r, i, n) {
    var s = e[i],
      o;
    if (n) for (o = t[n]; s && s[n] > o;) s = s._prev;
    return (
      s ? ((t._next = s._next), (s._next = t)) : ((t._next = e[r]), (e[r] = t)),
      t._next ? (t._next._prev = t) : (e[i] = t),
      (t._prev = s),
      (t.parent = t._dp = e),
      t
    );
  },
  Zn = function (e, t, r, i) {
    (r === void 0 && (r = "_first"), i === void 0 && (i = "_last"));
    var n = t._prev,
      s = t._next;
    (n ? (n._next = s) : e[r] === t && (e[r] = s),
      s ? (s._prev = n) : e[i] === t && (e[i] = n),
      (t._next = t._prev = t.parent = null));
  },
  Pr = function (e, t) {
    (e.parent &&
      (!t || e.parent.autoRemoveChildren) &&
      e.parent.remove &&
      e.parent.remove(e),
      (e._act = 0));
  },
  Xr = function (e, t) {
    if (e && (!t || t._end > e._dur || t._start < 0))
      for (var r = e; r;) ((r._dirty = 1), (r = r.parent));
    return e;
  },
  Gl = function (e) {
    for (var t = e.parent; t && t.parent;)
      ((t._dirty = 1), t.totalDuration(), (t = t.parent));
    return e;
  },
  Ss = function (e, t, r, i) {
    return (
      e._startAt &&
      (Ve
        ? e._startAt.revert(Dn)
        : (e.vars.immediateRender && !e.vars.autoRevert) ||
          e._startAt.render(t, !0, i))
    );
  },
  Wl = function a(e) {
    return !e || (e._ts && a(e.parent));
  },
  bo = function (e) {
    return e._repeat ? xi(e._tTime, (e = e.duration() + e._rDelay)) * e : 0;
  },
  xi = function (e, t) {
    var r = Math.floor((e /= t));
    return e && r === e ? r - 1 : r;
  },
  Un = function (e, t) {
    return (
      (e - t._start) * t._ts +
      (t._ts >= 0 ? 0 : t._dirty ? t.totalDuration() : t._tDur)
    );
  },
  Jn = function (e) {
    return (e._end = Me(
      e._start + (e._tDur / Math.abs(e._ts || e._rts || re) || 0),
    ));
  },
  es = function (e, t) {
    var r = e._dp;
    return (
      r &&
        r.smoothChildTiming &&
        e._ts &&
        ((e._start = Me(
          r._time -
            (e._ts > 0
              ? t / e._ts
              : ((e._dirty ? e.totalDuration() : e._tDur) - t) / -e._ts),
        )),
        Jn(e),
        r._dirty || Xr(r, e)),
      e
    );
  },
  va = function (e, t) {
    var r;
    if (
      ((t._time ||
        (!t._dur && t._initted) ||
        (t._start < e._time && (t._dur || !t.add))) &&
        ((r = Un(e.rawTime(), t)),
        (!t._dur || fn(0, t.totalDuration(), r) - t._tTime > re) &&
          t.render(r, !0)),
      Xr(e, t)._dp && e._initted && e._time >= e._dur && e._ts)
    ) {
      if (e._dur < e.duration())
        for (r = e; r._dp;)
          (r.rawTime() >= 0 && r.totalTime(r._tTime), (r = r._dp));
      e._zTime = -re;
    }
  },
  Gt = function (e, t, r, i) {
    return (
      t.parent && Pr(t),
      (t._start = Me(
        (cr(r) ? r : r || e !== ce ? At(e, r, t) : e._time) + t._delay,
      )),
      (t._end = Me(
        t._start + (t.totalDuration() / Math.abs(t.timeScale()) || 0),
      )),
      ga(e, t, "_first", "_last", e._sort ? "_start" : 0),
      As(t) || (e._recent = t),
      i || va(e, t),
      e._ts < 0 && es(e, e._tTime),
      e
    );
  },
  ya = function (e, t) {
    return (
      (wt.ScrollTrigger || Hs("scrollTrigger", t)) &&
      wt.ScrollTrigger.create(t, e)
    );
  },
  ba = function (e, t, r, i, n) {
    if ((eo(e, t, n), !e._initted)) return 1;
    if (
      !r &&
      e._pt &&
      !Ve &&
      ((e._dur && e.vars.lazy !== !1) || (!e._dur && e.vars.lazy)) &&
      da !== yt.frame
    )
      return (wr.push(e), (e._lazy = [n, i]), 1);
  },
  Hl = function a(e) {
    var t = e.parent;
    return t && t._ts && t._initted && !t._lock && (t.rawTime() < 0 || a(t));
  },
  As = function (e) {
    var t = e.data;
    return t === "isFromStart" || t === "isStart";
  },
  Kl = function (e, t, r, i) {
    var n = e.ratio,
      s =
        t < 0 ||
        (!t &&
          ((!e._start && Hl(e) && !(!e._initted && As(e))) ||
            ((e._ts < 0 || e._dp._ts < 0) && !As(e))))
          ? 0
          : 1,
      o = e._rDelay,
      l = 0,
      c,
      u,
      h;
    if (
      (o &&
        e._repeat &&
        ((l = fn(0, e._tDur, t)),
        (u = xi(l, o)),
        e._yoyo && u & 1 && (s = 1 - s),
        u !== xi(e._tTime, o) &&
          ((n = 1 - s), e.vars.repeatRefresh && e._initted && e.invalidate())),
      s !== n || Ve || i || e._zTime === re || (!t && e._zTime))
    ) {
      if (!e._initted && ba(e, t, i, r, l)) return;
      for (
        h = e._zTime,
          e._zTime = t || (r ? re : 0),
          r || (r = t && !h),
          e.ratio = s,
          e._from && (s = 1 - s),
          e._time = 0,
          e._tTime = l,
          c = e._pt;
        c;
      )
        (c.r(s, c.d), (c = c._next));
      (t < 0 && Ss(e, t, r, !0),
        e._onUpdate && !r && xt(e, "onUpdate"),
        l && e._repeat && !r && e.parent && xt(e, "onRepeat"),
        (t >= e._tDur || t < 0) &&
          e.ratio === s &&
          (s && Pr(e, 1),
          !r &&
            !Ve &&
            (xt(e, s ? "onComplete" : "onReverseComplete", !0),
            e._prom && e._prom())));
    } else e._zTime || (e._zTime = t);
  },
  Ql = function (e, t, r) {
    var i;
    if (r > t)
      for (i = e._first; i && i._start <= r;) {
        if (i.data === "isPause" && i._start > t) return i;
        i = i._next;
      }
    else
      for (i = e._last; i && i._start >= r;) {
        if (i.data === "isPause" && i._start < t) return i;
        i = i._prev;
      }
  },
  Ti = function (e, t, r, i) {
    var n = e._repeat,
      s = Me(t) || 0,
      o = e._tTime / e._tDur;
    return (
      o && !i && (e._time *= s / e._dur),
      (e._dur = s),
      (e._tDur = n ? (n < 0 ? 1e10 : Me(s * (n + 1) + e._rDelay * n)) : s),
      o > 0 && !i && es(e, (e._tTime = e._tDur * o)),
      e.parent && Jn(e),
      r || Xr(e.parent, e),
      e
    );
  },
  xo = function (e) {
    return e instanceof rt ? Xr(e) : Ti(e, e._dur);
  },
  Zl = { _start: 0, endTime: en, totalDuration: en },
  At = function a(e, t, r) {
    var i = e.labels,
      n = e._recent || Zl,
      s = e.duration() >= Et ? n.endTime(!1) : e._dur,
      o,
      l,
      c;
    return Re(t) && (isNaN(t) || t in i)
      ? ((l = t.charAt(0)),
        (c = t.substr(-1) === "%"),
        (o = t.indexOf("=")),
        l === "<" || l === ">"
          ? (o >= 0 && (t = t.replace(/=/, "")),
            (l === "<" ? n._start : n.endTime(n._repeat >= 0)) +
              (parseFloat(t.substr(1)) || 0) *
                (c ? (o < 0 ? n : r).totalDuration() / 100 : 1))
          : o < 0
            ? (t in i || (i[t] = s), i[t])
            : ((l = parseFloat(t.charAt(o - 1) + t.substr(o + 1))),
              c && r && (l = (l / 100) * (je(r) ? r[0] : r).totalDuration()),
              o > 1 ? a(e, t.substr(0, o - 1), r) + l : s + l))
      : t == null
        ? s
        : +t;
  },
  Yi = function (e, t, r) {
    var i = cr(t[1]),
      n = (i ? 2 : 1) + (e < 2 ? 0 : 1),
      s = t[n],
      o,
      l;
    if ((i && (s.duration = t[1]), (s.parent = r), e)) {
      for (o = s, l = r; l && !("immediateRender" in o);)
        ((o = l.vars.defaults || {}), (l = lt(l.vars.inherit) && l.parent));
      ((s.immediateRender = lt(o.immediateRender)),
        e < 2 ? (s.runBackwards = 1) : (s.startAt = t[n - 1]));
    }
    return new Se(t[0], s, t[n + 1]);
  },
  kr = function (e, t) {
    return e || e === 0 ? t(e) : t;
  },
  fn = function (e, t, r) {
    return r < e ? e : r > t ? t : r;
  },
  Xe = function (e, t) {
    return !Re(e) || !(t = ql.exec(e)) ? "" : t[1];
  },
  Jl = function (e, t, r) {
    return kr(r, function (i) {
      return fn(e, t, i);
    });
  },
  Os = [].slice,
  xa = function (e, t) {
    return (
      e &&
      Jt(e) &&
      "length" in e &&
      ((!t && !e.length) || (e.length - 1 in e && Jt(e[0]))) &&
      !e.nodeType &&
      e !== Vt
    );
  },
  ec = function (e, t, r) {
    return (
      r === void 0 && (r = []),
      e.forEach(function (i) {
        var n;
        return (Re(i) && !t) || xa(i, 1)
          ? (n = r).push.apply(n, Ct(i))
          : r.push(i);
      }) || r
    );
  },
  Ct = function (e, t, r) {
    return oe && !t && oe.selector
      ? oe.selector(e)
      : Re(e) && !r && (Ts || !wi())
        ? Os.call((t || Ws).querySelectorAll(e), 0)
        : je(e)
          ? ec(e, r)
          : xa(e)
            ? Os.call(e, 0)
            : e
              ? [e]
              : [];
  },
  Ps = function (e) {
    return (
      (e = Ct(e)[0] || Ji("Invalid scope") || {}),
      function (t) {
        var r = e.current || e.nativeElement || e;
        return Ct(
          t,
          r.querySelectorAll
            ? r
            : r === e
              ? Ji("Invalid scope") || Ws.createElement("div")
              : e,
        );
      }
    );
  },
  Ta = function (e) {
    return e.sort(function () {
      return 0.5 - Math.random();
    });
  },
  wa = function (e) {
    if (pe(e)) return e;
    var t = Jt(e) ? e : { each: e },
      r = Vr(t.ease),
      i = t.from || 0,
      n = parseFloat(t.base) || 0,
      s = {},
      o = i > 0 && i < 1,
      l = isNaN(i) || o,
      c = t.axis,
      u = i,
      h = i;
    return (
      Re(i)
        ? (u = h = { center: 0.5, edges: 0.5, end: 1 }[i] || 0)
        : !o && l && ((u = i[0]), (h = i[1])),
      function (d, f, _) {
        var p = (_ || t).length,
          g = s[p],
          v,
          b,
          x,
          y,
          w,
          A,
          S,
          E,
          O;
        if (!g) {
          if (((O = t.grid === "auto" ? 0 : (t.grid || [1, Et])[1]), !O)) {
            for (
              S = -Et;
              S < (S = _[O++].getBoundingClientRect().left) && O < p;
            );
            O < p && O--;
          }
          for (
            g = s[p] = [],
              v = l ? Math.min(O, p) * u - 0.5 : i % O,
              b = O === Et ? 0 : l ? (p * h) / O - 0.5 : (i / O) | 0,
              S = 0,
              E = Et,
              A = 0;
            A < p;
            A++
          )
            ((x = (A % O) - v),
              (y = b - ((A / O) | 0)),
              (g[A] = w = c ? Math.abs(c === "y" ? y : x) : na(x * x + y * y)),
              w > S && (S = w),
              w < E && (E = w));
          (i === "random" && Ta(g),
            (g.max = S - E),
            (g.min = E),
            (g.v = p =
              (parseFloat(t.amount) ||
                parseFloat(t.each) *
                  (O > p
                    ? p - 1
                    : c
                      ? c === "y"
                        ? p / O
                        : O
                      : Math.max(O, p / O)) ||
                0) * (i === "edges" ? -1 : 1)),
            (g.b = p < 0 ? n - p : n),
            (g.u = Xe(t.amount || t.each) || 0),
            (r = r && p < 0 ? Ra(r) : r));
        }
        return (
          (p = (g[d] - g.min) / g.max || 0),
          Me(g.b + (r ? r(p) : p) * g.v) + g.u
        );
      }
    );
  },
  Es = function (e) {
    var t = Math.pow(10, ((e + "").split(".")[1] || "").length);
    return function (r) {
      var i = Me(Math.round(parseFloat(r) / e) * e * t);
      return (i - (i % 1)) / t + (cr(r) ? 0 : Xe(r));
    };
  },
  Sa = function (e, t) {
    var r = je(e),
      i,
      n;
    return (
      !r &&
        Jt(e) &&
        ((i = r = e.radius || Et),
        e.values
          ? ((e = Ct(e.values)), (n = !cr(e[0])) && (i *= i))
          : (e = Es(e.increment))),
      kr(
        t,
        r
          ? pe(e)
            ? function (s) {
                return ((n = e(s)), Math.abs(n - s) <= i ? n : s);
              }
            : function (s) {
                for (
                  var o = parseFloat(n ? s.x : s),
                    l = parseFloat(n ? s.y : 0),
                    c = Et,
                    u = 0,
                    h = e.length,
                    d,
                    f;
                  h--;
                )
                  (n
                    ? ((d = e[h].x - o), (f = e[h].y - l), (d = d * d + f * f))
                    : (d = Math.abs(e[h] - o)),
                    d < c && ((c = d), (u = h)));
                return (
                  (u = !i || c <= i ? e[u] : s),
                  n || u === s || cr(s) ? u : u + Xe(s)
                );
              }
          : Es(e),
      )
    );
  },
  Aa = function (e, t, r, i) {
    return kr(je(e) ? !t : r === !0 ? !!(r = 0) : !i, function () {
      return je(e)
        ? e[~~(Math.random() * e.length)]
        : (r = r || 1e-5) &&
            (i = r < 1 ? Math.pow(10, (r + "").length - 2) : 1) &&
            Math.floor(
              Math.round((e - r / 2 + Math.random() * (t - e + r * 0.99)) / r) *
                r *
                i,
            ) / i;
    });
  },
  tc = function () {
    for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++)
      t[r] = arguments[r];
    return function (i) {
      return t.reduce(function (n, s) {
        return s(n);
      }, i);
    };
  },
  rc = function (e, t) {
    return function (r) {
      return e(parseFloat(r)) + (t || Xe(r));
    };
  },
  ic = function (e, t, r) {
    return Pa(e, t, 0, 1, r);
  },
  Oa = function (e, t, r) {
    return kr(r, function (i) {
      return e[~~t(i)];
    });
  },
  nc = function a(e, t, r) {
    var i = t - e;
    return je(e)
      ? Oa(e, a(0, e.length), t)
      : kr(r, function (n) {
          return ((i + ((n - e) % i)) % i) + e;
        });
  },
  sc = function a(e, t, r) {
    var i = t - e,
      n = i * 2;
    return je(e)
      ? Oa(e, a(0, e.length - 1), t)
      : kr(r, function (s) {
          return ((s = (n + ((s - e) % n)) % n || 0), e + (s > i ? n - s : s));
        });
  },
  tn = function (e) {
    for (var t = 0, r = "", i, n, s, o; ~(i = e.indexOf("random(", t));)
      ((s = e.indexOf(")", i)),
        (o = e.charAt(i + 7) === "["),
        (n = e.substr(i + 7, s - i - 7).match(o ? la : xs)),
        (r +=
          e.substr(t, i - t) + Aa(o ? n : +n[0], o ? 0 : +n[1], +n[2] || 1e-5)),
        (t = s + 1));
    return r + e.substr(t, e.length - t);
  },
  Pa = function (e, t, r, i, n) {
    var s = t - e,
      o = i - r;
    return kr(n, function (l) {
      return r + (((l - e) / s) * o || 0);
    });
  },
  oc = function a(e, t, r, i) {
    var n = isNaN(e + t)
      ? 0
      : function (f) {
          return (1 - f) * e + f * t;
        };
    if (!n) {
      var s = Re(e),
        o = {},
        l,
        c,
        u,
        h,
        d;
      if ((r === !0 && (i = 1) && (r = null), s))
        ((e = { p: e }), (t = { p: t }));
      else if (je(e) && !je(t)) {
        for (u = [], h = e.length, d = h - 2, c = 1; c < h; c++)
          u.push(a(e[c - 1], e[c]));
        (h--,
          (n = function (_) {
            _ *= h;
            var p = Math.min(d, ~~_);
            return u[p](_ - p);
          }),
          (r = t));
      } else i || (e = Kr(je(e) ? [] : {}, e));
      if (!u) {
        for (l in t) Js.call(o, e, l, "get", t[l]);
        n = function (_) {
          return io(_, o) || (s ? e.p : e);
        };
      }
    }
    return kr(r, n);
  },
  To = function (e, t, r) {
    var i = e.labels,
      n = Et,
      s,
      o,
      l;
    for (s in i)
      ((o = i[s] - t),
        o < 0 == !!r && o && n > (o = Math.abs(o)) && ((l = s), (n = o)));
    return l;
  },
  xt = function (e, t, r) {
    var i = e.vars,
      n = i[t],
      s = oe,
      o = e._ctx,
      l,
      c,
      u;
    if (n)
      return (
        (l = i[t + "Params"]),
        (c = i.callbackScope || e),
        r && wr.length && qn(),
        o && (oe = o),
        (u = l ? n.apply(c, l) : n.call(c)),
        (oe = s),
        u
      );
  },
  Li = function (e) {
    return (
      Pr(e),
      e.scrollTrigger && e.scrollTrigger.kill(!!Ve),
      e.progress() < 1 && xt(e, "onInterrupt"),
      e
    );
  },
  di,
  Ea = [],
  Ca = function (e) {
    if (e)
      if (((e = (!e.name && e.default) || e), Gs() || e.headless)) {
        var t = e.name,
          r = pe(e),
          i =
            t && !r && e.init
              ? function () {
                  this._props = [];
                }
              : e,
          n = {
            init: en,
            render: io,
            add: Js,
            kill: Tc,
            modifier: xc,
            rawVars: 0,
          },
          s = {
            targetTest: 0,
            get: 0,
            getSetter: ro,
            aliases: {},
            register: 0,
          };
        if ((wi(), e !== i)) {
          if (vt[t]) return;
          (Dt(i, Dt(Yn(e, n), s)),
            Kr(i.prototype, Kr(n, Yn(e, s))),
            (vt[(i.prop = t)] = i),
            e.targetTest && (Mn.push(i), (Ks[t] = 1)),
            (t =
              (t === "css" ? "CSS" : t.charAt(0).toUpperCase() + t.substr(1)) +
              "Plugin"));
        }
        (fa(t, i), e.register && e.register(dt, i, ut));
      } else Ea.push(e);
  },
  te = 255,
  Ii = {
    aqua: [0, te, te],
    lime: [0, te, 0],
    silver: [192, 192, 192],
    black: [0, 0, 0],
    maroon: [128, 0, 0],
    teal: [0, 128, 128],
    blue: [0, 0, te],
    navy: [0, 0, 128],
    white: [te, te, te],
    olive: [128, 128, 0],
    yellow: [te, te, 0],
    orange: [te, 165, 0],
    gray: [128, 128, 128],
    purple: [128, 0, 128],
    green: [0, 128, 0],
    red: [te, 0, 0],
    pink: [te, 192, 203],
    cyan: [0, te, te],
    transparent: [te, te, te, 0],
  },
  ss = function (e, t, r) {
    return (
      (e += e < 0 ? 1 : e > 1 ? -1 : 0),
      ((e * 6 < 1
        ? t + (r - t) * e * 6
        : e < 0.5
          ? r
          : e * 3 < 2
            ? t + (r - t) * (2 / 3 - e) * 6
            : t) *
        te +
        0.5) |
        0
    );
  },
  ka = function (e, t, r) {
    var i = e ? (cr(e) ? [e >> 16, (e >> 8) & te, e & te] : 0) : Ii.black,
      n,
      s,
      o,
      l,
      c,
      u,
      h,
      d,
      f,
      _;
    if (!i) {
      if ((e.substr(-1) === "," && (e = e.substr(0, e.length - 1)), Ii[e]))
        i = Ii[e];
      else if (e.charAt(0) === "#") {
        if (
          (e.length < 6 &&
            ((n = e.charAt(1)),
            (s = e.charAt(2)),
            (o = e.charAt(3)),
            (e =
              "#" +
              n +
              n +
              s +
              s +
              o +
              o +
              (e.length === 5 ? e.charAt(4) + e.charAt(4) : ""))),
          e.length === 9)
        )
          return (
            (i = parseInt(e.substr(1, 6), 16)),
            [i >> 16, (i >> 8) & te, i & te, parseInt(e.substr(7), 16) / 255]
          );
        ((e = parseInt(e.substr(1), 16)),
          (i = [e >> 16, (e >> 8) & te, e & te]));
      } else if (e.substr(0, 3) === "hsl") {
        if (((i = _ = e.match(xs)), !t))
          ((l = (+i[0] % 360) / 360),
            (c = +i[1] / 100),
            (u = +i[2] / 100),
            (s = u <= 0.5 ? u * (c + 1) : u + c - u * c),
            (n = u * 2 - s),
            i.length > 3 && (i[3] *= 1),
            (i[0] = ss(l + 1 / 3, n, s)),
            (i[1] = ss(l, n, s)),
            (i[2] = ss(l - 1 / 3, n, s)));
        else if (~e.indexOf("="))
          return ((i = e.match(oa)), r && i.length < 4 && (i[3] = 1), i);
      } else i = e.match(xs) || Ii.transparent;
      i = i.map(Number);
    }
    return (
      t &&
        !_ &&
        ((n = i[0] / te),
        (s = i[1] / te),
        (o = i[2] / te),
        (h = Math.max(n, s, o)),
        (d = Math.min(n, s, o)),
        (u = (h + d) / 2),
        h === d
          ? (l = c = 0)
          : ((f = h - d),
            (c = u > 0.5 ? f / (2 - h - d) : f / (h + d)),
            (l =
              h === n
                ? (s - o) / f + (s < o ? 6 : 0)
                : h === s
                  ? (o - n) / f + 2
                  : (n - s) / f + 4),
            (l *= 60)),
        (i[0] = ~~(l + 0.5)),
        (i[1] = ~~(c * 100 + 0.5)),
        (i[2] = ~~(u * 100 + 0.5))),
      r && i.length < 4 && (i[3] = 1),
      i
    );
  },
  Da = function (e) {
    var t = [],
      r = [],
      i = -1;
    return (
      e.split(Sr).forEach(function (n) {
        var s = n.match(fi) || [];
        (t.push.apply(t, s), r.push((i += s.length + 1)));
      }),
      (t.c = r),
      t
    );
  },
  wo = function (e, t, r) {
    var i = "",
      n = (e + i).match(Sr),
      s = t ? "hsla(" : "rgba(",
      o = 0,
      l,
      c,
      u,
      h;
    if (!n) return e;
    if (
      ((n = n.map(function (d) {
        return (
          (d = ka(d, t, 1)) &&
          s +
            (t ? d[0] + "," + d[1] + "%," + d[2] + "%," + d[3] : d.join(",")) +
            ")"
        );
      })),
      r && ((u = Da(e)), (l = r.c), l.join(i) !== u.c.join(i)))
    )
      for (c = e.replace(Sr, "1").split(fi), h = c.length - 1; o < h; o++)
        i +=
          c[o] +
          (~l.indexOf(o)
            ? n.shift() || s + "0,0,0,0)"
            : (u.length ? u : n.length ? n : r).shift());
    if (!c)
      for (c = e.split(Sr), h = c.length - 1; o < h; o++) i += c[o] + n[o];
    return i + c[h];
  },
  Sr = (function () {
    var a =
        "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",
      e;
    for (e in Ii) a += "|" + e + "\\b";
    return new RegExp(a + ")", "gi");
  })(),
  ac = /hsl[a]?\(/,
  Ma = function (e) {
    var t = e.join(" "),
      r;
    if (((Sr.lastIndex = 0), Sr.test(t)))
      return (
        (r = ac.test(t)),
        (e[1] = wo(e[1], r)),
        (e[0] = wo(e[0], r, Da(e[1]))),
        !0
      );
  },
  rn,
  yt = (function () {
    var a = Date.now,
      e = 500,
      t = 33,
      r = a(),
      i = r,
      n = 1e3 / 240,
      s = n,
      o = [],
      l,
      c,
      u,
      h,
      d,
      f,
      _ = function p(g) {
        var v = a() - i,
          b = g === !0,
          x,
          y,
          w,
          A;
        if (
          ((v > e || v < 0) && (r += v - t),
          (i += v),
          (w = i - r),
          (x = w - s),
          (x > 0 || b) &&
            ((A = ++h.frame),
            (d = w - h.time * 1e3),
            (h.time = w = w / 1e3),
            (s += x + (x >= n ? 4 : n - x)),
            (y = 1)),
          b || (l = c(p)),
          y)
        )
          for (f = 0; f < o.length; f++) o[f](w, d, A, g);
      };
    return (
      (h = {
        time: 0,
        frame: 0,
        tick: function () {
          _(!0);
        },
        deltaRatio: function (g) {
          return d / (1e3 / (g || 60));
        },
        wake: function () {
          ca &&
            (!Ts &&
              Gs() &&
              ((Vt = Ts = window),
              (Ws = Vt.document || {}),
              (wt.gsap = dt),
              (Vt.gsapVersions || (Vt.gsapVersions = [])).push(dt.version),
              ua(Bn || Vt.GreenSockGlobals || (!Vt.gsap && Vt) || {}),
              Ea.forEach(Ca)),
            (u = typeof requestAnimationFrame < "u" && requestAnimationFrame),
            l && h.sleep(),
            (c =
              u ||
              function (g) {
                return setTimeout(g, (s - h.time * 1e3 + 1) | 0);
              }),
            (rn = 1),
            _(2));
        },
        sleep: function () {
          ((u ? cancelAnimationFrame : clearTimeout)(l), (rn = 0), (c = en));
        },
        lagSmoothing: function (g, v) {
          ((e = g || 1 / 0), (t = Math.min(v || 33, e)));
        },
        fps: function (g) {
          ((n = 1e3 / (g || 240)), (s = h.time * 1e3 + n));
        },
        add: function (g, v, b) {
          var x = v
            ? function (y, w, A, S) {
                (g(y, w, A, S), h.remove(x));
              }
            : g;
          return (h.remove(g), o[b ? "unshift" : "push"](x), wi(), x);
        },
        remove: function (g, v) {
          ~(v = o.indexOf(g)) && o.splice(v, 1) && f >= v && f--;
        },
        _listeners: o,
      }),
      h
    );
  })(),
  wi = function () {
    return !rn && yt.wake();
  },
  K = {},
  lc = /^[\d.\-M][\d.\-,\s]/,
  cc = /["']/g,
  uc = function (e) {
    for (
      var t = {},
        r = e.substr(1, e.length - 3).split(":"),
        i = r[0],
        n = 1,
        s = r.length,
        o,
        l,
        c;
      n < s;
      n++
    )
      ((l = r[n]),
        (o = n !== s - 1 ? l.lastIndexOf(",") : l.length),
        (c = l.substr(0, o)),
        (t[i] = isNaN(c) ? c.replace(cc, "").trim() : +c),
        (i = l.substr(o + 1).trim()));
    return t;
  },
  fc = function (e) {
    var t = e.indexOf("(") + 1,
      r = e.indexOf(")"),
      i = e.indexOf("(", t);
    return e.substring(t, ~i && i < r ? e.indexOf(")", r + 1) : r);
  },
  dc = function (e) {
    var t = (e + "").split("("),
      r = K[t[0]];
    return r && t.length > 1 && r.config
      ? r.config.apply(
          null,
          ~e.indexOf("{") ? [uc(t[1])] : fc(e).split(",").map(_a),
        )
      : K._CE && lc.test(e)
        ? K._CE("", e)
        : r;
  },
  Ra = function (e) {
    return function (t) {
      return 1 - e(1 - t);
    };
  },
  La = function a(e, t) {
    for (var r = e._first, i; r;)
      (r instanceof rt
        ? a(r, t)
        : r.vars.yoyoEase &&
          (!r._yoyo || !r._repeat) &&
          r._yoyo !== t &&
          (r.timeline
            ? a(r.timeline, t)
            : ((i = r._ease),
              (r._ease = r._yEase),
              (r._yEase = i),
              (r._yoyo = t))),
        (r = r._next));
  },
  Vr = function (e, t) {
    return (e && (pe(e) ? e : K[e] || dc(e))) || t;
  },
  ti = function (e, t, r, i) {
    (r === void 0 &&
      (r = function (l) {
        return 1 - t(1 - l);
      }),
      i === void 0 &&
        (i = function (l) {
          return l < 0.5 ? t(l * 2) / 2 : 1 - t((1 - l) * 2) / 2;
        }));
    var n = { easeIn: t, easeOut: r, easeInOut: i },
      s;
    return (
      ct(e, function (o) {
        ((K[o] = wt[o] = n), (K[(s = o.toLowerCase())] = r));
        for (var l in n)
          K[
            s + (l === "easeIn" ? ".in" : l === "easeOut" ? ".out" : ".inOut")
          ] = K[o + "." + l] = n[l];
      }),
      n
    );
  },
  Ia = function (e) {
    return function (t) {
      return t < 0.5 ? (1 - e(1 - t * 2)) / 2 : 0.5 + e((t - 0.5) * 2) / 2;
    };
  },
  os = function a(e, t, r) {
    var i = t >= 1 ? t : 1,
      n = (r || (e ? 0.3 : 0.45)) / (t < 1 ? t : 1),
      s = (n / bs) * (Math.asin(1 / i) || 0),
      o = function (u) {
        return u === 1 ? 1 : i * Math.pow(2, -10 * u) * Bl((u - s) * n) + 1;
      },
      l =
        e === "out"
          ? o
          : e === "in"
            ? function (c) {
                return 1 - o(1 - c);
              }
            : Ia(o);
    return (
      (n = bs / n),
      (l.config = function (c, u) {
        return a(e, c, u);
      }),
      l
    );
  },
  as = function a(e, t) {
    t === void 0 && (t = 1.70158);
    var r = function (s) {
        return s ? --s * s * ((t + 1) * s + t) + 1 : 0;
      },
      i =
        e === "out"
          ? r
          : e === "in"
            ? function (n) {
                return 1 - r(1 - n);
              }
            : Ia(r);
    return (
      (i.config = function (n) {
        return a(e, n);
      }),
      i
    );
  };
ct("Linear,Quad,Cubic,Quart,Quint,Strong", function (a, e) {
  var t = e < 5 ? e + 1 : e;
  ti(
    a + ",Power" + (t - 1),
    e
      ? function (r) {
          return Math.pow(r, t);
        }
      : function (r) {
          return r;
        },
    function (r) {
      return 1 - Math.pow(1 - r, t);
    },
    function (r) {
      return r < 0.5
        ? Math.pow(r * 2, t) / 2
        : 1 - Math.pow((1 - r) * 2, t) / 2;
    },
  );
});
K.Linear.easeNone = K.none = K.Linear.easeIn;
ti("Elastic", os("in"), os("out"), os());
(function (a, e) {
  var t = 1 / e,
    r = 2 * t,
    i = 2.5 * t,
    n = function (o) {
      return o < t
        ? a * o * o
        : o < r
          ? a * Math.pow(o - 1.5 / e, 2) + 0.75
          : o < i
            ? a * (o -= 2.25 / e) * o + 0.9375
            : a * Math.pow(o - 2.625 / e, 2) + 0.984375;
    };
  ti(
    "Bounce",
    function (s) {
      return 1 - n(1 - s);
    },
    n,
  );
})(7.5625, 2.75);
ti("Expo", function (a) {
  return a ? Math.pow(2, 10 * (a - 1)) : 0;
});
ti("Circ", function (a) {
  return -(na(1 - a * a) - 1);
});
ti("Sine", function (a) {
  return a === 1 ? 1 : -$l(a * Nl) + 1;
});
ti("Back", as("in"), as("out"), as());
K.SteppedEase =
  K.steps =
  wt.SteppedEase =
    {
      config: function (e, t) {
        e === void 0 && (e = 1);
        var r = 1 / e,
          i = e + (t ? 0 : 1),
          n = t ? 1 : 0,
          s = 1 - re;
        return function (o) {
          return (((i * fn(0, s, o)) | 0) + n) * r;
        };
      },
    };
bi.ease = K["quad.out"];
ct(
  "onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",
  function (a) {
    return (Qs += a + "," + a + "Params,");
  },
);
var za = function (e, t) {
    ((this.id = Fl++),
      (e._gsap = this),
      (this.target = e),
      (this.harness = t),
      (this.get = t ? t.get : pa),
      (this.set = t ? t.getSetter : ro));
  },
  nn = (function () {
    function a(t) {
      ((this.vars = t),
        (this._delay = +t.delay || 0),
        (this._repeat = t.repeat === 1 / 0 ? -2 : t.repeat || 0) &&
          ((this._rDelay = t.repeatDelay || 0),
          (this._yoyo = !!t.yoyo || !!t.yoyoEase)),
        (this._ts = 1),
        Ti(this, +t.duration, 1, 1),
        (this.data = t.data),
        oe && ((this._ctx = oe), oe.data.push(this)),
        rn || yt.wake());
    }
    var e = a.prototype;
    return (
      (e.delay = function (r) {
        return r || r === 0
          ? (this.parent &&
              this.parent.smoothChildTiming &&
              this.startTime(this._start + r - this._delay),
            (this._delay = r),
            this)
          : this._delay;
      }),
      (e.duration = function (r) {
        return arguments.length
          ? this.totalDuration(
              this._repeat > 0 ? r + (r + this._rDelay) * this._repeat : r,
            )
          : this.totalDuration() && this._dur;
      }),
      (e.totalDuration = function (r) {
        return arguments.length
          ? ((this._dirty = 0),
            Ti(
              this,
              this._repeat < 0
                ? r
                : (r - this._repeat * this._rDelay) / (this._repeat + 1),
            ))
          : this._tDur;
      }),
      (e.totalTime = function (r, i) {
        if ((wi(), !arguments.length)) return this._tTime;
        var n = this._dp;
        if (n && n.smoothChildTiming && this._ts) {
          for (es(this, r), !n._dp || n.parent || va(n, this); n && n.parent;)
            (n.parent._time !==
              n._start +
                (n._ts >= 0
                  ? n._tTime / n._ts
                  : (n.totalDuration() - n._tTime) / -n._ts) &&
              n.totalTime(n._tTime, !0),
              (n = n.parent));
          !this.parent &&
            this._dp.autoRemoveChildren &&
            ((this._ts > 0 && r < this._tDur) ||
              (this._ts < 0 && r > 0) ||
              (!this._tDur && !r)) &&
            Gt(this._dp, this, this._start - this._delay);
        }
        return (
          (this._tTime !== r ||
            (!this._dur && !i) ||
            (this._initted && Math.abs(this._zTime) === re) ||
            (!r && !this._initted && (this.add || this._ptLookup))) &&
            (this._ts || (this._pTime = r), ha(this, r, i)),
          this
        );
      }),
      (e.time = function (r, i) {
        return arguments.length
          ? this.totalTime(
              Math.min(this.totalDuration(), r + bo(this)) %
                (this._dur + this._rDelay) || (r ? this._dur : 0),
              i,
            )
          : this._time;
      }),
      (e.totalProgress = function (r, i) {
        return arguments.length
          ? this.totalTime(this.totalDuration() * r, i)
          : this.totalDuration()
            ? Math.min(1, this._tTime / this._tDur)
            : this.rawTime() > 0
              ? 1
              : 0;
      }),
      (e.progress = function (r, i) {
        return arguments.length
          ? this.totalTime(
              this.duration() *
                (this._yoyo && !(this.iteration() & 1) ? 1 - r : r) +
                bo(this),
              i,
            )
          : this.duration()
            ? Math.min(1, this._time / this._dur)
            : this.rawTime() > 0
              ? 1
              : 0;
      }),
      (e.iteration = function (r, i) {
        var n = this.duration() + this._rDelay;
        return arguments.length
          ? this.totalTime(this._time + (r - 1) * n, i)
          : this._repeat
            ? xi(this._tTime, n) + 1
            : 1;
      }),
      (e.timeScale = function (r, i) {
        if (!arguments.length) return this._rts === -re ? 0 : this._rts;
        if (this._rts === r) return this;
        var n =
          this.parent && this._ts ? Un(this.parent._time, this) : this._tTime;
        return (
          (this._rts = +r || 0),
          (this._ts = this._ps || r === -re ? 0 : this._rts),
          this.totalTime(fn(-Math.abs(this._delay), this._tDur, n), i !== !1),
          Jn(this),
          Gl(this)
        );
      }),
      (e.paused = function (r) {
        return arguments.length
          ? (this._ps !== r &&
              ((this._ps = r),
              r
                ? ((this._pTime =
                    this._tTime || Math.max(-this._delay, this.rawTime())),
                  (this._ts = this._act = 0))
                : (wi(),
                  (this._ts = this._rts),
                  this.totalTime(
                    this.parent && !this.parent.smoothChildTiming
                      ? this.rawTime()
                      : this._tTime || this._pTime,
                    this.progress() === 1 &&
                      Math.abs(this._zTime) !== re &&
                      (this._tTime -= re),
                  ))),
            this)
          : this._ps;
      }),
      (e.startTime = function (r) {
        if (arguments.length) {
          this._start = r;
          var i = this.parent || this._dp;
          return (
            i && (i._sort || !this.parent) && Gt(i, this, r - this._delay),
            this
          );
        }
        return this._start;
      }),
      (e.endTime = function (r) {
        return (
          this._start +
          (lt(r) ? this.totalDuration() : this.duration()) /
            Math.abs(this._ts || 1)
        );
      }),
      (e.rawTime = function (r) {
        var i = this.parent || this._dp;
        return i
          ? r &&
            (!this._ts ||
              (this._repeat && this._time && this.totalProgress() < 1))
            ? this._tTime % (this._dur + this._rDelay)
            : this._ts
              ? Un(i.rawTime(r), this)
              : this._tTime
          : this._tTime;
      }),
      (e.revert = function (r) {
        r === void 0 && (r = Ul);
        var i = Ve;
        return (
          (Ve = r),
          (this._initted || this._startAt) &&
            (this.timeline && this.timeline.revert(r),
            this.totalTime(-0.01, r.suppressEvents)),
          this.data !== "nested" && r.kill !== !1 && this.kill(),
          (Ve = i),
          this
        );
      }),
      (e.globalTime = function (r) {
        for (var i = this, n = arguments.length ? r : i.rawTime(); i;)
          ((n = i._start + n / (Math.abs(i._ts) || 1)), (i = i._dp));
        return !this.parent && this._sat ? this._sat.globalTime(r) : n;
      }),
      (e.repeat = function (r) {
        return arguments.length
          ? ((this._repeat = r === 1 / 0 ? -2 : r), xo(this))
          : this._repeat === -2
            ? 1 / 0
            : this._repeat;
      }),
      (e.repeatDelay = function (r) {
        if (arguments.length) {
          var i = this._time;
          return ((this._rDelay = r), xo(this), i ? this.time(i) : this);
        }
        return this._rDelay;
      }),
      (e.yoyo = function (r) {
        return arguments.length ? ((this._yoyo = r), this) : this._yoyo;
      }),
      (e.seek = function (r, i) {
        return this.totalTime(At(this, r), lt(i));
      }),
      (e.restart = function (r, i) {
        return this.play().totalTime(r ? -this._delay : 0, lt(i));
      }),
      (e.play = function (r, i) {
        return (r != null && this.seek(r, i), this.reversed(!1).paused(!1));
      }),
      (e.reverse = function (r, i) {
        return (
          r != null && this.seek(r || this.totalDuration(), i),
          this.reversed(!0).paused(!1)
        );
      }),
      (e.pause = function (r, i) {
        return (r != null && this.seek(r, i), this.paused(!0));
      }),
      (e.resume = function () {
        return this.paused(!1);
      }),
      (e.reversed = function (r) {
        return arguments.length
          ? (!!r !== this.reversed() &&
              this.timeScale(-this._rts || (r ? -re : 0)),
            this)
          : this._rts < 0;
      }),
      (e.invalidate = function () {
        return ((this._initted = this._act = 0), (this._zTime = -re), this);
      }),
      (e.isActive = function () {
        var r = this.parent || this._dp,
          i = this._start,
          n;
        return !!(
          !r ||
          (this._ts &&
            this._initted &&
            r.isActive() &&
            (n = r.rawTime(!0)) >= i &&
            n < this.endTime(!0) - re)
        );
      }),
      (e.eventCallback = function (r, i, n) {
        var s = this.vars;
        return arguments.length > 1
          ? (i
              ? ((s[r] = i),
                n && (s[r + "Params"] = n),
                r === "onUpdate" && (this._onUpdate = i))
              : delete s[r],
            this)
          : s[r];
      }),
      (e.then = function (r) {
        var i = this;
        return new Promise(function (n) {
          var s = pe(r) ? r : ma,
            o = function () {
              var c = i.then;
              ((i.then = null),
                pe(s) && (s = s(i)) && (s.then || s === i) && (i.then = c),
                n(s),
                (i.then = c));
            };
          (i._initted && i.totalProgress() === 1 && i._ts >= 0) ||
          (!i._tTime && i._ts < 0)
            ? o()
            : (i._prom = o);
        });
      }),
      (e.kill = function () {
        Li(this);
      }),
      a
    );
  })();
Dt(nn.prototype, {
  _time: 0,
  _start: 0,
  _end: 0,
  _tTime: 0,
  _tDur: 0,
  _dirty: 0,
  _repeat: 0,
  _yoyo: !1,
  parent: null,
  _initted: !1,
  _rDelay: 0,
  _ts: 1,
  _dp: 0,
  ratio: 0,
  _zTime: -re,
  _prom: 0,
  _ps: !1,
  _rts: 1,
});
var rt = (function (a) {
  ia(e, a);
  function e(r, i) {
    var n;
    return (
      r === void 0 && (r = {}),
      (n = a.call(this, r) || this),
      (n.labels = {}),
      (n.smoothChildTiming = !!r.smoothChildTiming),
      (n.autoRemoveChildren = !!r.autoRemoveChildren),
      (n._sort = lt(r.sortChildren)),
      ce && Gt(r.parent || ce, ir(n), i),
      r.reversed && n.reverse(),
      r.paused && n.paused(!0),
      r.scrollTrigger && ya(ir(n), r.scrollTrigger),
      n
    );
  }
  var t = e.prototype;
  return (
    (t.to = function (i, n, s) {
      return (Yi(0, arguments, this), this);
    }),
    (t.from = function (i, n, s) {
      return (Yi(1, arguments, this), this);
    }),
    (t.fromTo = function (i, n, s, o) {
      return (Yi(2, arguments, this), this);
    }),
    (t.set = function (i, n, s) {
      return (
        (n.duration = 0),
        (n.parent = this),
        qi(n).repeatDelay || (n.repeat = 0),
        (n.immediateRender = !!n.immediateRender),
        new Se(i, n, At(this, s), 1),
        this
      );
    }),
    (t.call = function (i, n, s) {
      return Gt(this, Se.delayedCall(0, i, n), s);
    }),
    (t.staggerTo = function (i, n, s, o, l, c, u) {
      return (
        (s.duration = n),
        (s.stagger = s.stagger || o),
        (s.onComplete = c),
        (s.onCompleteParams = u),
        (s.parent = this),
        new Se(i, s, At(this, l)),
        this
      );
    }),
    (t.staggerFrom = function (i, n, s, o, l, c, u) {
      return (
        (s.runBackwards = 1),
        (qi(s).immediateRender = lt(s.immediateRender)),
        this.staggerTo(i, n, s, o, l, c, u)
      );
    }),
    (t.staggerFromTo = function (i, n, s, o, l, c, u, h) {
      return (
        (o.startAt = s),
        (qi(o).immediateRender = lt(o.immediateRender)),
        this.staggerTo(i, n, o, l, c, u, h)
      );
    }),
    (t.render = function (i, n, s) {
      var o = this._time,
        l = this._dirty ? this.totalDuration() : this._tDur,
        c = this._dur,
        u = i <= 0 ? 0 : Me(i),
        h = this._zTime < 0 != i < 0 && (this._initted || !c),
        d,
        f,
        _,
        p,
        g,
        v,
        b,
        x,
        y,
        w,
        A,
        S;
      if (
        (this !== ce && u > l && i >= 0 && (u = l), u !== this._tTime || s || h)
      ) {
        if (
          (o !== this._time &&
            c &&
            ((u += this._time - o), (i += this._time - o)),
          (d = u),
          (y = this._start),
          (x = this._ts),
          (v = !x),
          h && (c || (o = this._zTime), (i || !n) && (this._zTime = i)),
          this._repeat)
        ) {
          if (
            ((A = this._yoyo),
            (g = c + this._rDelay),
            this._repeat < -1 && i < 0)
          )
            return this.totalTime(g * 100 + i, n, s);
          if (
            ((d = Me(u % g)),
            u === l
              ? ((p = this._repeat), (d = c))
              : ((p = ~~(u / g)),
                p && p === u / g && ((d = c), p--),
                d > c && (d = c)),
            (w = xi(this._tTime, g)),
            !o &&
              this._tTime &&
              w !== p &&
              this._tTime - w * g - this._dur <= 0 &&
              (w = p),
            A && p & 1 && ((d = c - d), (S = 1)),
            p !== w && !this._lock)
          ) {
            var E = A && w & 1,
              O = E === (A && p & 1);
            if (
              (p < w && (E = !E),
              (o = E ? 0 : u % c ? c : u),
              (this._lock = 1),
              (this.render(o || (S ? 0 : Me(p * g)), n, !c)._lock = 0),
              (this._tTime = u),
              !n && this.parent && xt(this, "onRepeat"),
              this.vars.repeatRefresh && !S && (this.invalidate()._lock = 1),
              (o && o !== this._time) ||
                v !== !this._ts ||
                (this.vars.onRepeat && !this.parent && !this._act))
            )
              return this;
            if (
              ((c = this._dur),
              (l = this._tDur),
              O &&
                ((this._lock = 2),
                (o = E ? c : -1e-4),
                this.render(o, !0),
                this.vars.repeatRefresh && !S && this.invalidate()),
              (this._lock = 0),
              !this._ts && !v)
            )
              return this;
            La(this, S);
          }
        }
        if (
          (this._hasPause &&
            !this._forcing &&
            this._lock < 2 &&
            ((b = Ql(this, Me(o), Me(d))), b && (u -= d - (d = b._start))),
          (this._tTime = u),
          (this._time = d),
          (this._act = !x),
          this._initted ||
            ((this._onUpdate = this.vars.onUpdate),
            (this._initted = 1),
            (this._zTime = i),
            (o = 0)),
          !o && d && !n && !p && (xt(this, "onStart"), this._tTime !== u))
        )
          return this;
        if (d >= o && i >= 0)
          for (f = this._first; f;) {
            if (
              ((_ = f._next), (f._act || d >= f._start) && f._ts && b !== f)
            ) {
              if (f.parent !== this) return this.render(i, n, s);
              if (
                (f.render(
                  f._ts > 0
                    ? (d - f._start) * f._ts
                    : (f._dirty ? f.totalDuration() : f._tDur) +
                        (d - f._start) * f._ts,
                  n,
                  s,
                ),
                d !== this._time || (!this._ts && !v))
              ) {
                ((b = 0), _ && (u += this._zTime = -re));
                break;
              }
            }
            f = _;
          }
        else {
          f = this._last;
          for (var P = i < 0 ? i : d; f;) {
            if (((_ = f._prev), (f._act || P <= f._end) && f._ts && b !== f)) {
              if (f.parent !== this) return this.render(i, n, s);
              if (
                (f.render(
                  f._ts > 0
                    ? (P - f._start) * f._ts
                    : (f._dirty ? f.totalDuration() : f._tDur) +
                        (P - f._start) * f._ts,
                  n,
                  s || (Ve && (f._initted || f._startAt)),
                ),
                d !== this._time || (!this._ts && !v))
              ) {
                ((b = 0), _ && (u += this._zTime = P ? -re : re));
                break;
              }
            }
            f = _;
          }
        }
        if (
          b &&
          !n &&
          (this.pause(),
          (b.render(d >= o ? 0 : -re)._zTime = d >= o ? 1 : -1),
          this._ts)
        )
          return ((this._start = y), Jn(this), this.render(i, n, s));
        (this._onUpdate && !n && xt(this, "onUpdate", !0),
          ((u === l && this._tTime >= this.totalDuration()) || (!u && o)) &&
            (y === this._start || Math.abs(x) !== Math.abs(this._ts)) &&
            (this._lock ||
              ((i || !c) &&
                ((u === l && this._ts > 0) || (!u && this._ts < 0)) &&
                Pr(this, 1),
              !n &&
                !(i < 0 && !o) &&
                (u || o || !l) &&
                (xt(
                  this,
                  u === l && i >= 0 ? "onComplete" : "onReverseComplete",
                  !0,
                ),
                this._prom &&
                  !(u < l && this.timeScale() > 0) &&
                  this._prom()))));
      }
      return this;
    }),
    (t.add = function (i, n) {
      var s = this;
      if ((cr(n) || (n = At(this, n, i)), !(i instanceof nn))) {
        if (je(i))
          return (
            i.forEach(function (o) {
              return s.add(o, n);
            }),
            this
          );
        if (Re(i)) return this.addLabel(i, n);
        if (pe(i)) i = Se.delayedCall(0, i);
        else return this;
      }
      return this !== i ? Gt(this, i, n) : this;
    }),
    (t.getChildren = function (i, n, s, o) {
      (i === void 0 && (i = !0),
        n === void 0 && (n = !0),
        s === void 0 && (s = !0),
        o === void 0 && (o = -Et));
      for (var l = [], c = this._first; c;)
        (c._start >= o &&
          (c instanceof Se
            ? n && l.push(c)
            : (s && l.push(c), i && l.push.apply(l, c.getChildren(!0, n, s)))),
          (c = c._next));
      return l;
    }),
    (t.getById = function (i) {
      for (var n = this.getChildren(1, 1, 1), s = n.length; s--;)
        if (n[s].vars.id === i) return n[s];
    }),
    (t.remove = function (i) {
      return Re(i)
        ? this.removeLabel(i)
        : pe(i)
          ? this.killTweensOf(i)
          : (Zn(this, i),
            i === this._recent && (this._recent = this._last),
            Xr(this));
    }),
    (t.totalTime = function (i, n) {
      return arguments.length
        ? ((this._forcing = 1),
          !this._dp &&
            this._ts &&
            (this._start = Me(
              yt.time -
                (this._ts > 0
                  ? i / this._ts
                  : (this.totalDuration() - i) / -this._ts),
            )),
          a.prototype.totalTime.call(this, i, n),
          (this._forcing = 0),
          this)
        : this._tTime;
    }),
    (t.addLabel = function (i, n) {
      return ((this.labels[i] = At(this, n)), this);
    }),
    (t.removeLabel = function (i) {
      return (delete this.labels[i], this);
    }),
    (t.addPause = function (i, n, s) {
      var o = Se.delayedCall(0, n || en, s);
      return (
        (o.data = "isPause"),
        (this._hasPause = 1),
        Gt(this, o, At(this, i))
      );
    }),
    (t.removePause = function (i) {
      var n = this._first;
      for (i = At(this, i); n;)
        (n._start === i && n.data === "isPause" && Pr(n), (n = n._next));
    }),
    (t.killTweensOf = function (i, n, s) {
      for (var o = this.getTweensOf(i, s), l = o.length; l--;)
        vr !== o[l] && o[l].kill(i, n);
      return this;
    }),
    (t.getTweensOf = function (i, n) {
      for (var s = [], o = Ct(i), l = this._first, c = cr(n), u; l;)
        (l instanceof Se
          ? Xl(l._targets, o) &&
            (c
              ? (!vr || (l._initted && l._ts)) &&
                l.globalTime(0) <= n &&
                l.globalTime(l.totalDuration()) > n
              : !n || l.isActive()) &&
            s.push(l)
          : (u = l.getTweensOf(o, n)).length && s.push.apply(s, u),
          (l = l._next));
      return s;
    }),
    (t.tweenTo = function (i, n) {
      n = n || {};
      var s = this,
        o = At(s, i),
        l = n,
        c = l.startAt,
        u = l.onStart,
        h = l.onStartParams,
        d = l.immediateRender,
        f,
        _ = Se.to(
          s,
          Dt(
            {
              ease: n.ease || "none",
              lazy: !1,
              immediateRender: !1,
              time: o,
              overwrite: "auto",
              duration:
                n.duration ||
                Math.abs(
                  (o - (c && "time" in c ? c.time : s._time)) / s.timeScale(),
                ) ||
                re,
              onStart: function () {
                if ((s.pause(), !f)) {
                  var g =
                    n.duration ||
                    Math.abs(
                      (o - (c && "time" in c ? c.time : s._time)) /
                        s.timeScale(),
                    );
                  (_._dur !== g && Ti(_, g, 0, 1).render(_._time, !0, !0),
                    (f = 1));
                }
                u && u.apply(_, h || []);
              },
            },
            n,
          ),
        );
      return d ? _.render(0) : _;
    }),
    (t.tweenFromTo = function (i, n, s) {
      return this.tweenTo(n, Dt({ startAt: { time: At(this, i) } }, s));
    }),
    (t.recent = function () {
      return this._recent;
    }),
    (t.nextLabel = function (i) {
      return (i === void 0 && (i = this._time), To(this, At(this, i)));
    }),
    (t.previousLabel = function (i) {
      return (i === void 0 && (i = this._time), To(this, At(this, i), 1));
    }),
    (t.currentLabel = function (i) {
      return arguments.length
        ? this.seek(i, !0)
        : this.previousLabel(this._time + re);
    }),
    (t.shiftChildren = function (i, n, s) {
      s === void 0 && (s = 0);
      for (var o = this._first, l = this.labels, c; o;)
        (o._start >= s && ((o._start += i), (o._end += i)), (o = o._next));
      if (n) for (c in l) l[c] >= s && (l[c] += i);
      return Xr(this);
    }),
    (t.invalidate = function (i) {
      var n = this._first;
      for (this._lock = 0; n;) (n.invalidate(i), (n = n._next));
      return a.prototype.invalidate.call(this, i);
    }),
    (t.clear = function (i) {
      i === void 0 && (i = !0);
      for (var n = this._first, s; n;) ((s = n._next), this.remove(n), (n = s));
      return (
        this._dp && (this._time = this._tTime = this._pTime = 0),
        i && (this.labels = {}),
        Xr(this)
      );
    }),
    (t.totalDuration = function (i) {
      var n = 0,
        s = this,
        o = s._last,
        l = Et,
        c,
        u,
        h;
      if (arguments.length)
        return s.timeScale(
          (s._repeat < 0 ? s.duration() : s.totalDuration()) /
            (s.reversed() ? -i : i),
        );
      if (s._dirty) {
        for (h = s.parent; o;)
          ((c = o._prev),
            o._dirty && o.totalDuration(),
            (u = o._start),
            u > l && s._sort && o._ts && !s._lock
              ? ((s._lock = 1), (Gt(s, o, u - o._delay, 1)._lock = 0))
              : (l = u),
            u < 0 &&
              o._ts &&
              ((n -= u),
              ((!h && !s._dp) || (h && h.smoothChildTiming)) &&
                ((s._start += u / s._ts), (s._time -= u), (s._tTime -= u)),
              s.shiftChildren(-u, !1, -1 / 0),
              (l = 0)),
            o._end > n && o._ts && (n = o._end),
            (o = c));
        (Ti(s, s === ce && s._time > n ? s._time : n, 1, 1), (s._dirty = 0));
      }
      return s._tDur;
    }),
    (e.updateRoot = function (i) {
      if ((ce._ts && (ha(ce, Un(i, ce)), (da = yt.frame)), yt.frame >= vo)) {
        vo += Tt.autoSleep || 120;
        var n = ce._first;
        if ((!n || !n._ts) && Tt.autoSleep && yt._listeners.length < 2) {
          for (; n && !n._ts;) n = n._next;
          n || yt.sleep();
        }
      }
    }),
    e
  );
})(nn);
Dt(rt.prototype, { _lock: 0, _hasPause: 0, _forcing: 0 });
var pc = function (e, t, r, i, n, s, o) {
    var l = new ut(this._pt, e, t, 0, 1, Ya, null, n),
      c = 0,
      u = 0,
      h,
      d,
      f,
      _,
      p,
      g,
      v,
      b;
    for (
      l.b = r,
        l.e = i,
        r += "",
        i += "",
        (v = ~i.indexOf("random(")) && (i = tn(i)),
        s && ((b = [r, i]), s(b, e, t), (r = b[0]), (i = b[1])),
        d = r.match(is) || [];
      (h = is.exec(i));
    )
      ((_ = h[0]),
        (p = i.substring(c, h.index)),
        f ? (f = (f + 1) % 5) : p.substr(-5) === "rgba(" && (f = 1),
        _ !== d[u++] &&
          ((g = parseFloat(d[u - 1]) || 0),
          (l._pt = {
            _next: l._pt,
            p: p || u === 1 ? p : ",",
            s: g,
            c: _.charAt(1) === "=" ? hi(g, _) - g : parseFloat(_) - g,
            m: f && f < 4 ? Math.round : 0,
          }),
          (c = is.lastIndex)));
    return (
      (l.c = c < i.length ? i.substring(c, i.length) : ""),
      (l.fp = o),
      (aa.test(i) || v) && (l.e = 0),
      (this._pt = l),
      l
    );
  },
  Js = function (e, t, r, i, n, s, o, l, c, u) {
    pe(i) && (i = i(n || 0, e, s));
    var h = e[t],
      d =
        r !== "get"
          ? r
          : pe(h)
            ? c
              ? e[
                  t.indexOf("set") || !pe(e["get" + t.substr(3)])
                    ? t
                    : "get" + t.substr(3)
                ](c)
              : e[t]()
            : h,
      f = pe(h) ? (c ? vc : Ba) : to,
      _;
    if (
      (Re(i) &&
        (~i.indexOf("random(") && (i = tn(i)),
        i.charAt(1) === "=" &&
          ((_ = hi(d, i) + (Xe(d) || 0)), (_ || _ === 0) && (i = _))),
      !u || d !== i || Cs)
    )
      return !isNaN(d * i) && i !== ""
        ? ((_ = new ut(
            this._pt,
            e,
            t,
            +d || 0,
            i - (d || 0),
            typeof h == "boolean" ? bc : qa,
            0,
            f,
          )),
          c && (_.fp = c),
          o && _.modifier(o, this, e),
          (this._pt = _))
        : (!h && !(t in e) && Hs(t, i),
          pc.call(this, e, t, d, i, f, l || Tt.stringFilter, c));
  },
  hc = function (e, t, r, i, n) {
    if (
      (pe(e) && (e = Ui(e, n, t, r, i)),
      !Jt(e) || (e.style && e.nodeType) || je(e) || sa(e))
    )
      return Re(e) ? Ui(e, n, t, r, i) : e;
    var s = {},
      o;
    for (o in e) s[o] = Ui(e[o], n, t, r, i);
    return s;
  },
  Na = function (e, t, r, i, n, s) {
    var o, l, c, u;
    if (
      vt[e] &&
      (o = new vt[e]()).init(
        n,
        o.rawVars ? t[e] : hc(t[e], i, n, s, r),
        r,
        i,
        s,
      ) !== !1 &&
      ((r._pt = l = new ut(r._pt, n, e, 0, 1, o.render, o, 0, o.priority)),
      r !== di)
    )
      for (c = r._ptLookup[r._targets.indexOf(n)], u = o._props.length; u--;)
        c[o._props[u]] = l;
    return o;
  },
  vr,
  Cs,
  eo = function a(e, t, r) {
    var i = e.vars,
      n = i.ease,
      s = i.startAt,
      o = i.immediateRender,
      l = i.lazy,
      c = i.onUpdate,
      u = i.runBackwards,
      h = i.yoyoEase,
      d = i.keyframes,
      f = i.autoRevert,
      _ = e._dur,
      p = e._startAt,
      g = e._targets,
      v = e.parent,
      b = v && v.data === "nested" ? v.vars.targets : g,
      x = e._overwrite === "auto" && !Vs,
      y = e.timeline,
      w,
      A,
      S,
      E,
      O,
      P,
      N,
      C,
      U,
      M,
      L,
      F,
      I;
    if (
      (y && (!d || !n) && (n = "none"),
      (e._ease = Vr(n, bi.ease)),
      (e._yEase = h ? Ra(Vr(h === !0 ? n : h, bi.ease)) : 0),
      h &&
        e._yoyo &&
        !e._repeat &&
        ((h = e._yEase), (e._yEase = e._ease), (e._ease = h)),
      (e._from = !y && !!i.runBackwards),
      !y || (d && !i.stagger))
    ) {
      if (
        ((C = g[0] ? Ur(g[0]).harness : 0),
        (F = C && i[C.prop]),
        (w = Yn(i, Ks)),
        p &&
          (p._zTime < 0 && p.progress(1),
          t < 0 && u && o && !f ? p.render(-1, !0) : p.revert(u && _ ? Dn : Yl),
          (p._lazy = 0)),
        s)
      ) {
        if (
          (Pr(
            (e._startAt = Se.set(
              g,
              Dt(
                {
                  data: "isStart",
                  overwrite: !1,
                  parent: v,
                  immediateRender: !0,
                  lazy: !p && lt(l),
                  startAt: null,
                  delay: 0,
                  onUpdate:
                    c &&
                    function () {
                      return xt(e, "onUpdate");
                    },
                  stagger: 0,
                },
                s,
              ),
            )),
          ),
          (e._startAt._dp = 0),
          (e._startAt._sat = e),
          t < 0 && (Ve || (!o && !f)) && e._startAt.revert(Dn),
          o && _ && t <= 0 && r <= 0)
        ) {
          t && (e._zTime = t);
          return;
        }
      } else if (u && _ && !p) {
        if (
          (t && (o = !1),
          (S = Dt(
            {
              overwrite: !1,
              data: "isFromStart",
              lazy: o && !p && lt(l),
              immediateRender: o,
              stagger: 0,
              parent: v,
            },
            w,
          )),
          F && (S[C.prop] = F),
          Pr((e._startAt = Se.set(g, S))),
          (e._startAt._dp = 0),
          (e._startAt._sat = e),
          t < 0 && (Ve ? e._startAt.revert(Dn) : e._startAt.render(-1, !0)),
          (e._zTime = t),
          !o)
        )
          a(e._startAt, re, re);
        else if (!t) return;
      }
      for (
        e._pt = e._ptCache = 0, l = (_ && lt(l)) || (l && !_), A = 0;
        A < g.length;
        A++
      ) {
        if (
          ((O = g[A]),
          (N = O._gsap || Zs(g)[A]._gsap),
          (e._ptLookup[A] = M = {}),
          ws[N.id] && wr.length && qn(),
          (L = b === g ? A : b.indexOf(O)),
          C &&
            (U = new C()).init(O, F || w, e, L, b) !== !1 &&
            ((e._pt = E =
              new ut(e._pt, O, U.name, 0, 1, U.render, U, 0, U.priority)),
            U._props.forEach(function (G) {
              M[G] = E;
            }),
            U.priority && (P = 1)),
          !C || F)
        )
          for (S in w)
            vt[S] && (U = Na(S, w, e, L, O, b))
              ? U.priority && (P = 1)
              : (M[S] = E =
                  Js.call(e, O, S, "get", w[S], L, b, 0, i.stringFilter));
        (e._op && e._op[A] && e.kill(O, e._op[A]),
          x &&
            e._pt &&
            ((vr = e),
            ce.killTweensOf(O, M, e.globalTime(t)),
            (I = !e.parent),
            (vr = 0)),
          e._pt && l && (ws[N.id] = 1));
      }
      (P && Ua(e), e._onInit && e._onInit(e));
    }
    ((e._onUpdate = c),
      (e._initted = (!e._op || e._pt) && !I),
      d && t <= 0 && y.render(Et, !0, !0));
  },
  _c = function (e, t, r, i, n, s, o, l) {
    var c = ((e._pt && e._ptCache) || (e._ptCache = {}))[t],
      u,
      h,
      d,
      f;
    if (!c)
      for (
        c = e._ptCache[t] = [], d = e._ptLookup, f = e._targets.length;
        f--;
      ) {
        if (((u = d[f][t]), u && u.d && u.d._pt))
          for (u = u.d._pt; u && u.p !== t && u.fp !== t;) u = u._next;
        if (!u)
          return (
            (Cs = 1),
            (e.vars[t] = "+=0"),
            eo(e, o),
            (Cs = 0),
            l ? Ji(t + " not eligible for reset") : 1
          );
        c.push(u);
      }
    for (f = c.length; f--;)
      ((h = c[f]),
        (u = h._pt || h),
        (u.s = (i || i === 0) && !n ? i : u.s + (i || 0) + s * u.c),
        (u.c = r - u.s),
        h.e && (h.e = ve(r) + Xe(h.e)),
        h.b && (h.b = u.s + Xe(h.b)));
  },
  mc = function (e, t) {
    var r = e[0] ? Ur(e[0]).harness : 0,
      i = r && r.aliases,
      n,
      s,
      o,
      l;
    if (!i) return t;
    n = Kr({}, t);
    for (s in i)
      if (s in n) for (l = i[s].split(","), o = l.length; o--;) n[l[o]] = n[s];
    return n;
  },
  gc = function (e, t, r, i) {
    var n = t.ease || i || "power1.inOut",
      s,
      o;
    if (je(t))
      ((o = r[e] || (r[e] = [])),
        t.forEach(function (l, c) {
          return o.push({ t: (c / (t.length - 1)) * 100, v: l, e: n });
        }));
    else
      for (s in t)
        ((o = r[s] || (r[s] = [])),
          s === "ease" || o.push({ t: parseFloat(e), v: t[s], e: n }));
  },
  Ui = function (e, t, r, i, n) {
    return pe(e)
      ? e.call(t, r, i, n)
      : Re(e) && ~e.indexOf("random(")
        ? tn(e)
        : e;
  },
  Fa = Qs + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",
  $a = {};
ct(Fa + ",id,stagger,delay,duration,paused,scrollTrigger", function (a) {
  return ($a[a] = 1);
});
var Se = (function (a) {
  ia(e, a);
  function e(r, i, n, s) {
    var o;
    (typeof i == "number" && ((n.duration = i), (i = n), (n = null)),
      (o = a.call(this, s ? i : qi(i)) || this));
    var l = o.vars,
      c = l.duration,
      u = l.delay,
      h = l.immediateRender,
      d = l.stagger,
      f = l.overwrite,
      _ = l.keyframes,
      p = l.defaults,
      g = l.scrollTrigger,
      v = l.yoyoEase,
      b = i.parent || ce,
      x = (je(r) || sa(r) ? cr(r[0]) : "length" in i) ? [r] : Ct(r),
      y,
      w,
      A,
      S,
      E,
      O,
      P,
      N;
    if (
      ((o._targets = x.length
        ? Zs(x)
        : Ji(
            "GSAP target " + r + " not found. https://gsap.com",
            !Tt.nullTargetWarn,
          ) || []),
      (o._ptLookup = []),
      (o._overwrite = f),
      _ || d || mn(c) || mn(u))
    ) {
      if (
        ((i = o.vars),
        (y = o.timeline =
          new rt({
            data: "nested",
            defaults: p || {},
            targets: b && b.data === "nested" ? b.vars.targets : x,
          })),
        y.kill(),
        (y.parent = y._dp = ir(o)),
        (y._start = 0),
        d || mn(c) || mn(u))
      ) {
        if (((S = x.length), (P = d && wa(d)), Jt(d)))
          for (E in d) ~Fa.indexOf(E) && (N || (N = {}), (N[E] = d[E]));
        for (w = 0; w < S; w++)
          ((A = Yn(i, $a)),
            (A.stagger = 0),
            v && (A.yoyoEase = v),
            N && Kr(A, N),
            (O = x[w]),
            (A.duration = +Ui(c, ir(o), w, O, x)),
            (A.delay = (+Ui(u, ir(o), w, O, x) || 0) - o._delay),
            !d &&
              S === 1 &&
              A.delay &&
              ((o._delay = u = A.delay), (o._start += u), (A.delay = 0)),
            y.to(O, A, P ? P(w, O, x) : 0),
            (y._ease = K.none));
        y.duration() ? (c = u = 0) : (o.timeline = 0);
      } else if (_) {
        (qi(Dt(y.vars.defaults, { ease: "none" })),
          (y._ease = Vr(_.ease || i.ease || "none")));
        var C = 0,
          U,
          M,
          L;
        if (je(_))
          (_.forEach(function (F) {
            return y.to(x, F, ">");
          }),
            y.duration());
        else {
          A = {};
          for (E in _)
            E === "ease" || E === "easeEach" || gc(E, _[E], A, _.easeEach);
          for (E in A)
            for (
              U = A[E].sort(function (F, I) {
                return F.t - I.t;
              }),
                C = 0,
                w = 0;
              w < U.length;
              w++
            )
              ((M = U[w]),
                (L = {
                  ease: M.e,
                  duration: ((M.t - (w ? U[w - 1].t : 0)) / 100) * c,
                }),
                (L[E] = M.v),
                y.to(x, L, C),
                (C += L.duration));
          y.duration() < c && y.to({}, { duration: c - y.duration() });
        }
      }
      c || o.duration((c = y.duration()));
    } else o.timeline = 0;
    return (
      f === !0 && !Vs && ((vr = ir(o)), ce.killTweensOf(x), (vr = 0)),
      Gt(b, ir(o), n),
      i.reversed && o.reverse(),
      i.paused && o.paused(!0),
      (h ||
        (!c &&
          !_ &&
          o._start === Me(b._time) &&
          lt(h) &&
          Wl(ir(o)) &&
          b.data !== "nested")) &&
        ((o._tTime = -re), o.render(Math.max(0, -u) || 0)),
      g && ya(ir(o), g),
      o
    );
  }
  var t = e.prototype;
  return (
    (t.render = function (i, n, s) {
      var o = this._time,
        l = this._tDur,
        c = this._dur,
        u = i < 0,
        h = i > l - re && !u ? l : i < re ? 0 : i,
        d,
        f,
        _,
        p,
        g,
        v,
        b,
        x,
        y;
      if (!c) Kl(this, i, n, s);
      else if (
        h !== this._tTime ||
        !i ||
        s ||
        (!this._initted && this._tTime) ||
        (this._startAt && this._zTime < 0 !== u)
      ) {
        if (((d = h), (x = this.timeline), this._repeat)) {
          if (((p = c + this._rDelay), this._repeat < -1 && u))
            return this.totalTime(p * 100 + i, n, s);
          if (
            ((d = Me(h % p)),
            h === l
              ? ((_ = this._repeat), (d = c))
              : ((_ = ~~(h / p)),
                _ && _ === Me(h / p) && ((d = c), _--),
                d > c && (d = c)),
            (v = this._yoyo && _ & 1),
            v && ((y = this._yEase), (d = c - d)),
            (g = xi(this._tTime, p)),
            d === o && !s && this._initted && _ === g)
          )
            return ((this._tTime = h), this);
          _ !== g &&
            (x && this._yEase && La(x, v),
            this.vars.repeatRefresh &&
              !v &&
              !this._lock &&
              this._time !== p &&
              this._initted &&
              ((this._lock = s = 1),
              (this.render(Me(p * _), !0).invalidate()._lock = 0)));
        }
        if (!this._initted) {
          if (ba(this, u ? i : d, s, n, h)) return ((this._tTime = 0), this);
          if (o !== this._time && !(s && this.vars.repeatRefresh && _ !== g))
            return this;
          if (c !== this._dur) return this.render(i, n, s);
        }
        if (
          ((this._tTime = h),
          (this._time = d),
          !this._act && this._ts && ((this._act = 1), (this._lazy = 0)),
          (this.ratio = b = (y || this._ease)(d / c)),
          this._from && (this.ratio = b = 1 - b),
          d && !o && !n && !_ && (xt(this, "onStart"), this._tTime !== h))
        )
          return this;
        for (f = this._pt; f;) (f.r(b, f.d), (f = f._next));
        ((x && x.render(i < 0 ? i : x._dur * x._ease(d / this._dur), n, s)) ||
          (this._startAt && (this._zTime = i)),
          this._onUpdate &&
            !n &&
            (u && Ss(this, i, n, s), xt(this, "onUpdate")),
          this._repeat &&
            _ !== g &&
            this.vars.onRepeat &&
            !n &&
            this.parent &&
            xt(this, "onRepeat"),
          (h === this._tDur || !h) &&
            this._tTime === h &&
            (u && !this._onUpdate && Ss(this, i, !0, !0),
            (i || !c) &&
              ((h === this._tDur && this._ts > 0) || (!h && this._ts < 0)) &&
              Pr(this, 1),
            !n &&
              !(u && !o) &&
              (h || o || v) &&
              (xt(this, h === l ? "onComplete" : "onReverseComplete", !0),
              this._prom && !(h < l && this.timeScale() > 0) && this._prom())));
      }
      return this;
    }),
    (t.targets = function () {
      return this._targets;
    }),
    (t.invalidate = function (i) {
      return (
        (!i || !this.vars.runBackwards) && (this._startAt = 0),
        (this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0),
        (this._ptLookup = []),
        this.timeline && this.timeline.invalidate(i),
        a.prototype.invalidate.call(this, i)
      );
    }),
    (t.resetTo = function (i, n, s, o, l) {
      (rn || yt.wake(), this._ts || this.play());
      var c = Math.min(this._dur, (this._dp._time - this._start) * this._ts),
        u;
      return (
        this._initted || eo(this, c),
        (u = this._ease(c / this._dur)),
        _c(this, i, n, s, o, u, c, l)
          ? this.resetTo(i, n, s, o, 1)
          : (es(this, 0),
            this.parent ||
              ga(
                this._dp,
                this,
                "_first",
                "_last",
                this._dp._sort ? "_start" : 0,
              ),
            this.render(0))
      );
    }),
    (t.kill = function (i, n) {
      if ((n === void 0 && (n = "all"), !i && (!n || n === "all")))
        return ((this._lazy = this._pt = 0), this.parent ? Li(this) : this);
      if (this.timeline) {
        var s = this.timeline.totalDuration();
        return (
          this.timeline.killTweensOf(i, n, vr && vr.vars.overwrite !== !0)
            ._first || Li(this),
          this.parent &&
            s !== this.timeline.totalDuration() &&
            Ti(this, (this._dur * this.timeline._tDur) / s, 0, 1),
          this
        );
      }
      var o = this._targets,
        l = i ? Ct(i) : o,
        c = this._ptLookup,
        u = this._pt,
        h,
        d,
        f,
        _,
        p,
        g,
        v;
      if ((!n || n === "all") && jl(o, l))
        return (n === "all" && (this._pt = 0), Li(this));
      for (
        h = this._op = this._op || [],
          n !== "all" &&
            (Re(n) &&
              ((p = {}),
              ct(n, function (b) {
                return (p[b] = 1);
              }),
              (n = p)),
            (n = mc(o, n))),
          v = o.length;
        v--;
      )
        if (~l.indexOf(o[v])) {
          ((d = c[v]),
            n === "all"
              ? ((h[v] = n), (_ = d), (f = {}))
              : ((f = h[v] = h[v] || {}), (_ = n)));
          for (p in _)
            ((g = d && d[p]),
              g &&
                ((!("kill" in g.d) || g.d.kill(p) === !0) && Zn(this, g, "_pt"),
                delete d[p]),
              f !== "all" && (f[p] = 1));
        }
      return (this._initted && !this._pt && u && Li(this), this);
    }),
    (e.to = function (i, n) {
      return new e(i, n, arguments[2]);
    }),
    (e.from = function (i, n) {
      return Yi(1, arguments);
    }),
    (e.delayedCall = function (i, n, s, o) {
      return new e(n, 0, {
        immediateRender: !1,
        lazy: !1,
        overwrite: !1,
        delay: i,
        onComplete: n,
        onReverseComplete: n,
        onCompleteParams: s,
        onReverseCompleteParams: s,
        callbackScope: o,
      });
    }),
    (e.fromTo = function (i, n, s) {
      return Yi(2, arguments);
    }),
    (e.set = function (i, n) {
      return ((n.duration = 0), n.repeatDelay || (n.repeat = 0), new e(i, n));
    }),
    (e.killTweensOf = function (i, n, s) {
      return ce.killTweensOf(i, n, s);
    }),
    e
  );
})(nn);
Dt(Se.prototype, { _targets: [], _lazy: 0, _startAt: 0, _op: 0, _onInit: 0 });
ct("staggerTo,staggerFrom,staggerFromTo", function (a) {
  Se[a] = function () {
    var e = new rt(),
      t = Os.call(arguments, 0);
    return (t.splice(a === "staggerFromTo" ? 5 : 4, 0, 0), e[a].apply(e, t));
  };
});
var to = function (e, t, r) {
    return (e[t] = r);
  },
  Ba = function (e, t, r) {
    return e[t](r);
  },
  vc = function (e, t, r, i) {
    return e[t](i.fp, r);
  },
  yc = function (e, t, r) {
    return e.setAttribute(t, r);
  },
  ro = function (e, t) {
    return pe(e[t]) ? Ba : js(e[t]) && e.setAttribute ? yc : to;
  },
  qa = function (e, t) {
    return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e6) / 1e6, t);
  },
  bc = function (e, t) {
    return t.set(t.t, t.p, !!(t.s + t.c * e), t);
  },
  Ya = function (e, t) {
    var r = t._pt,
      i = "";
    if (!e && t.b) i = t.b;
    else if (e === 1 && t.e) i = t.e;
    else {
      for (; r;)
        ((i =
          r.p +
          (r.m ? r.m(r.s + r.c * e) : Math.round((r.s + r.c * e) * 1e4) / 1e4) +
          i),
          (r = r._next));
      i += t.c;
    }
    t.set(t.t, t.p, i, t);
  },
  io = function (e, t) {
    for (var r = t._pt; r;) (r.r(e, r.d), (r = r._next));
  },
  xc = function (e, t, r, i) {
    for (var n = this._pt, s; n;)
      ((s = n._next), n.p === i && n.modifier(e, t, r), (n = s));
  },
  Tc = function (e) {
    for (var t = this._pt, r, i; t;)
      ((i = t._next),
        (t.p === e && !t.op) || t.op === e
          ? Zn(this, t, "_pt")
          : t.dep || (r = 1),
        (t = i));
    return !r;
  },
  wc = function (e, t, r, i) {
    i.mSet(e, t, i.m.call(i.tween, r, i.mt), i);
  },
  Ua = function (e) {
    for (var t = e._pt, r, i, n, s; t;) {
      for (r = t._next, i = n; i && i.pr > t.pr;) i = i._next;
      ((t._prev = i ? i._prev : s) ? (t._prev._next = t) : (n = t),
        (t._next = i) ? (i._prev = t) : (s = t),
        (t = r));
    }
    e._pt = n;
  },
  ut = (function () {
    function a(t, r, i, n, s, o, l, c, u) {
      ((this.t = r),
        (this.s = n),
        (this.c = s),
        (this.p = i),
        (this.r = o || qa),
        (this.d = l || this),
        (this.set = c || to),
        (this.pr = u || 0),
        (this._next = t),
        t && (t._prev = this));
    }
    var e = a.prototype;
    return (
      (e.modifier = function (r, i, n) {
        ((this.mSet = this.mSet || this.set),
          (this.set = wc),
          (this.m = r),
          (this.mt = n),
          (this.tween = i));
      }),
      a
    );
  })();
ct(
  Qs +
    "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",
  function (a) {
    return (Ks[a] = 1);
  },
);
wt.TweenMax = wt.TweenLite = Se;
wt.TimelineLite = wt.TimelineMax = rt;
ce = new rt({
  sortChildren: !1,
  defaults: bi,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0,
});
Tt.stringFilter = Ma;
var jr = [],
  Rn = {},
  Sc = [],
  So = 0,
  Ac = 0,
  ls = function (e) {
    return (Rn[e] || Sc).map(function (t) {
      return t();
    });
  },
  ks = function () {
    var e = Date.now(),
      t = [];
    e - So > 2 &&
      (ls("matchMediaInit"),
      jr.forEach(function (r) {
        var i = r.queries,
          n = r.conditions,
          s,
          o,
          l,
          c;
        for (o in i)
          ((s = Vt.matchMedia(i[o]).matches),
            s && (l = 1),
            s !== n[o] && ((n[o] = s), (c = 1)));
        c && (r.revert(), l && t.push(r));
      }),
      ls("matchMediaRevert"),
      t.forEach(function (r) {
        return r.onMatch(r, function (i) {
          return r.add(null, i);
        });
      }),
      (So = e),
      ls("matchMedia"));
  },
  Xa = (function () {
    function a(t, r) {
      ((this.selector = r && Ps(r)),
        (this.data = []),
        (this._r = []),
        (this.isReverted = !1),
        (this.id = Ac++),
        t && this.add(t));
    }
    var e = a.prototype;
    return (
      (e.add = function (r, i, n) {
        pe(r) && ((n = i), (i = r), (r = pe));
        var s = this,
          o = function () {
            var c = oe,
              u = s.selector,
              h;
            return (
              c && c !== s && c.data.push(s),
              n && (s.selector = Ps(n)),
              (oe = s),
              (h = i.apply(s, arguments)),
              pe(h) && s._r.push(h),
              (oe = c),
              (s.selector = u),
              (s.isReverted = !1),
              h
            );
          };
        return (
          (s.last = o),
          r === pe
            ? o(s, function (l) {
                return s.add(null, l);
              })
            : r
              ? (s[r] = o)
              : o
        );
      }),
      (e.ignore = function (r) {
        var i = oe;
        ((oe = null), r(this), (oe = i));
      }),
      (e.getTweens = function () {
        var r = [];
        return (
          this.data.forEach(function (i) {
            return i instanceof a
              ? r.push.apply(r, i.getTweens())
              : i instanceof Se &&
                  !(i.parent && i.parent.data === "nested") &&
                  r.push(i);
          }),
          r
        );
      }),
      (e.clear = function () {
        this._r.length = this.data.length = 0;
      }),
      (e.kill = function (r, i) {
        var n = this;
        if (
          (r
            ? (function () {
                for (var o = n.getTweens(), l = n.data.length, c; l--;)
                  ((c = n.data[l]),
                    c.data === "isFlip" &&
                      (c.revert(),
                      c.getChildren(!0, !0, !1).forEach(function (u) {
                        return o.splice(o.indexOf(u), 1);
                      })));
                for (
                  o
                    .map(function (u) {
                      return {
                        g:
                          u._dur ||
                          u._delay ||
                          (u._sat && !u._sat.vars.immediateRender)
                            ? u.globalTime(0)
                            : -1 / 0,
                        t: u,
                      };
                    })
                    .sort(function (u, h) {
                      return h.g - u.g || -1 / 0;
                    })
                    .forEach(function (u) {
                      return u.t.revert(r);
                    }),
                    l = n.data.length;
                  l--;
                )
                  ((c = n.data[l]),
                    c instanceof rt
                      ? c.data !== "nested" &&
                        (c.scrollTrigger && c.scrollTrigger.revert(), c.kill())
                      : !(c instanceof Se) && c.revert && c.revert(r));
                (n._r.forEach(function (u) {
                  return u(r, n);
                }),
                  (n.isReverted = !0));
              })()
            : this.data.forEach(function (o) {
                return o.kill && o.kill();
              }),
          this.clear(),
          i)
        )
          for (var s = jr.length; s--;) jr[s].id === this.id && jr.splice(s, 1);
      }),
      (e.revert = function (r) {
        this.kill(r || {});
      }),
      a
    );
  })(),
  Oc = (function () {
    function a(t) {
      ((this.contexts = []), (this.scope = t), oe && oe.data.push(this));
    }
    var e = a.prototype;
    return (
      (e.add = function (r, i, n) {
        Jt(r) || (r = { matches: r });
        var s = new Xa(0, n || this.scope),
          o = (s.conditions = {}),
          l,
          c,
          u;
        (oe && !s.selector && (s.selector = oe.selector),
          this.contexts.push(s),
          (i = s.add("onMatch", i)),
          (s.queries = r));
        for (c in r)
          c === "all"
            ? (u = 1)
            : ((l = Vt.matchMedia(r[c])),
              l &&
                (jr.indexOf(s) < 0 && jr.push(s),
                (o[c] = l.matches) && (u = 1),
                l.addListener
                  ? l.addListener(ks)
                  : l.addEventListener("change", ks)));
        return (
          u &&
            i(s, function (h) {
              return s.add(null, h);
            }),
          this
        );
      }),
      (e.revert = function (r) {
        this.kill(r || {});
      }),
      (e.kill = function (r) {
        this.contexts.forEach(function (i) {
          return i.kill(r, !0);
        });
      }),
      a
    );
  })(),
  Xn = {
    registerPlugin: function () {
      for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++)
        t[r] = arguments[r];
      t.forEach(function (i) {
        return Ca(i);
      });
    },
    timeline: function (e) {
      return new rt(e);
    },
    getTweensOf: function (e, t) {
      return ce.getTweensOf(e, t);
    },
    getProperty: function (e, t, r, i) {
      Re(e) && (e = Ct(e)[0]);
      var n = Ur(e || {}).get,
        s = r ? ma : _a;
      return (
        r === "native" && (r = ""),
        e &&
          (t
            ? s(((vt[t] && vt[t].get) || n)(e, t, r, i))
            : function (o, l, c) {
                return s(((vt[o] && vt[o].get) || n)(e, o, l, c));
              })
      );
    },
    quickSetter: function (e, t, r) {
      if (((e = Ct(e)), e.length > 1)) {
        var i = e.map(function (u) {
            return dt.quickSetter(u, t, r);
          }),
          n = i.length;
        return function (u) {
          for (var h = n; h--;) i[h](u);
        };
      }
      e = e[0] || {};
      var s = vt[t],
        o = Ur(e),
        l = (o.harness && (o.harness.aliases || {})[t]) || t,
        c = s
          ? function (u) {
              var h = new s();
              ((di._pt = 0),
                h.init(e, r ? u + r : u, di, 0, [e]),
                h.render(1, h),
                di._pt && io(1, di));
            }
          : o.set(e, l);
      return s
        ? c
        : function (u) {
            return c(e, l, r ? u + r : u, o, 1);
          };
    },
    quickTo: function (e, t, r) {
      var i,
        n = dt.to(
          e,
          Kr(((i = {}), (i[t] = "+=0.1"), (i.paused = !0), i), r || {}),
        ),
        s = function (l, c, u) {
          return n.resetTo(t, l, c, u);
        };
      return ((s.tween = n), s);
    },
    isTweening: function (e) {
      return ce.getTweensOf(e, !0).length > 0;
    },
    defaults: function (e) {
      return (e && e.ease && (e.ease = Vr(e.ease, bi.ease)), yo(bi, e || {}));
    },
    config: function (e) {
      return yo(Tt, e || {});
    },
    registerEffect: function (e) {
      var t = e.name,
        r = e.effect,
        i = e.plugins,
        n = e.defaults,
        s = e.extendTimeline;
      ((i || "").split(",").forEach(function (o) {
        return (
          o && !vt[o] && !wt[o] && Ji(t + " effect requires " + o + " plugin.")
        );
      }),
        (ns[t] = function (o, l, c) {
          return r(Ct(o), Dt(l || {}, n), c);
        }),
        s &&
          (rt.prototype[t] = function (o, l, c) {
            return this.add(ns[t](o, Jt(l) ? l : (c = l) && {}, this), c);
          }));
    },
    registerEase: function (e, t) {
      K[e] = Vr(t);
    },
    parseEase: function (e, t) {
      return arguments.length ? Vr(e, t) : K;
    },
    getById: function (e) {
      return ce.getById(e);
    },
    exportRoot: function (e, t) {
      e === void 0 && (e = {});
      var r = new rt(e),
        i,
        n;
      for (
        r.smoothChildTiming = lt(e.smoothChildTiming),
          ce.remove(r),
          r._dp = 0,
          r._time = r._tTime = ce._time,
          i = ce._first;
        i;
      )
        ((n = i._next),
          (t ||
            !(
              !i._dur &&
              i instanceof Se &&
              i.vars.onComplete === i._targets[0]
            )) &&
            Gt(r, i, i._start - i._delay),
          (i = n));
      return (Gt(ce, r, 0), r);
    },
    context: function (e, t) {
      return e ? new Xa(e, t) : oe;
    },
    matchMedia: function (e) {
      return new Oc(e);
    },
    matchMediaRefresh: function () {
      return (
        jr.forEach(function (e) {
          var t = e.conditions,
            r,
            i;
          for (i in t) t[i] && ((t[i] = !1), (r = 1));
          r && e.revert();
        }) || ks()
      );
    },
    addEventListener: function (e, t) {
      var r = Rn[e] || (Rn[e] = []);
      ~r.indexOf(t) || r.push(t);
    },
    removeEventListener: function (e, t) {
      var r = Rn[e],
        i = r && r.indexOf(t);
      i >= 0 && r.splice(i, 1);
    },
    utils: {
      wrap: nc,
      wrapYoyo: sc,
      distribute: wa,
      random: Aa,
      snap: Sa,
      normalize: ic,
      getUnit: Xe,
      clamp: Jl,
      splitColor: ka,
      toArray: Ct,
      selector: Ps,
      mapRange: Pa,
      pipe: tc,
      unitize: rc,
      interpolate: oc,
      shuffle: Ta,
    },
    install: ua,
    effects: ns,
    ticker: yt,
    updateRoot: rt.updateRoot,
    plugins: vt,
    globalTimeline: ce,
    core: {
      PropTween: ut,
      globals: fa,
      Tween: Se,
      Timeline: rt,
      Animation: nn,
      getCache: Ur,
      _removeLinkedListItem: Zn,
      reverting: function () {
        return Ve;
      },
      context: function (e) {
        return (e && oe && (oe.data.push(e), (e._ctx = oe)), oe);
      },
      suppressOverwrites: function (e) {
        return (Vs = e);
      },
    },
  };
ct("to,from,fromTo,delayedCall,set,killTweensOf", function (a) {
  return (Xn[a] = Se[a]);
});
yt.add(rt.updateRoot);
di = Xn.to({}, { duration: 0 });
var Pc = function (e, t) {
    for (var r = e._pt; r && r.p !== t && r.op !== t && r.fp !== t;)
      r = r._next;
    return r;
  },
  Ec = function (e, t) {
    var r = e._targets,
      i,
      n,
      s;
    for (i in t)
      for (n = r.length; n--;)
        ((s = e._ptLookup[n][i]),
          s &&
            (s = s.d) &&
            (s._pt && (s = Pc(s, i)),
            s && s.modifier && s.modifier(t[i], e, r[n], i)));
  },
  cs = function (e, t) {
    return {
      name: e,
      rawVars: 1,
      init: function (i, n, s) {
        s._onInit = function (o) {
          var l, c;
          if (
            (Re(n) &&
              ((l = {}),
              ct(n, function (u) {
                return (l[u] = 1);
              }),
              (n = l)),
            t)
          ) {
            l = {};
            for (c in n) l[c] = t(n[c]);
            n = l;
          }
          Ec(o, n);
        };
      },
    };
  },
  dt =
    Xn.registerPlugin(
      {
        name: "attr",
        init: function (e, t, r, i, n) {
          var s, o, l;
          this.tween = r;
          for (s in t)
            ((l = e.getAttribute(s) || ""),
              (o = this.add(
                e,
                "setAttribute",
                (l || 0) + "",
                t[s],
                i,
                n,
                0,
                0,
                s,
              )),
              (o.op = s),
              (o.b = l),
              this._props.push(s));
        },
        render: function (e, t) {
          for (var r = t._pt; r;)
            (Ve ? r.set(r.t, r.p, r.b, r) : r.r(e, r.d), (r = r._next));
        },
      },
      {
        name: "endArray",
        init: function (e, t) {
          for (var r = t.length; r--;)
            this.add(e, r, e[r] || 0, t[r], 0, 0, 0, 0, 0, 1);
        },
      },
      cs("roundProps", Es),
      cs("modifiers"),
      cs("snap", Sa),
    ) || Xn;
Se.version = rt.version = dt.version = "3.12.5";
ca = 1;
Gs() && wi();
K.Power0;
K.Power1;
K.Power2;
K.Power3;
K.Power4;
K.Linear;
K.Quad;
K.Cubic;
K.Quart;
K.Quint;
K.Strong;
K.Elastic;
K.Back;
K.SteppedEase;
K.Bounce;
K.Sine;
K.Expo;
K.Circ;
/*!
 * CSSPlugin 3.12.5
 * https://gsap.com
 *
 * Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */ var Ao,
  yr,
  _i,
  no,
  qr,
  Oo,
  so,
  Cc = function () {
    return typeof window < "u";
  },
  ur = {},
  Fr = 180 / Math.PI,
  mi = Math.PI / 180,
  oi = Math.atan2,
  Po = 1e8,
  oo = /([A-Z])/g,
  kc = /(left|right|width|margin|padding|x)/i,
  Dc = /[\s,\(]\S/,
  Wt = {
    autoAlpha: "opacity,visibility",
    scale: "scaleX,scaleY",
    alpha: "opacity",
  },
  Ds = function (e, t) {
    return t.set(t.t, t.p, Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u, t);
  },
  Mc = function (e, t) {
    return t.set(
      t.t,
      t.p,
      e === 1 ? t.e : Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u,
      t,
    );
  },
  Rc = function (e, t) {
    return t.set(
      t.t,
      t.p,
      e ? Math.round((t.s + t.c * e) * 1e4) / 1e4 + t.u : t.b,
      t,
    );
  },
  Lc = function (e, t) {
    var r = t.s + t.c * e;
    t.set(t.t, t.p, ~~(r + (r < 0 ? -0.5 : 0.5)) + t.u, t);
  },
  Va = function (e, t) {
    return t.set(t.t, t.p, e ? t.e : t.b, t);
  },
  ja = function (e, t) {
    return t.set(t.t, t.p, e !== 1 ? t.b : t.e, t);
  },
  Ic = function (e, t, r) {
    return (e.style[t] = r);
  },
  zc = function (e, t, r) {
    return e.style.setProperty(t, r);
  },
  Nc = function (e, t, r) {
    return (e._gsap[t] = r);
  },
  Fc = function (e, t, r) {
    return (e._gsap.scaleX = e._gsap.scaleY = r);
  },
  $c = function (e, t, r, i, n) {
    var s = e._gsap;
    ((s.scaleX = s.scaleY = r), s.renderTransform(n, s));
  },
  Bc = function (e, t, r, i, n) {
    var s = e._gsap;
    ((s[t] = r), s.renderTransform(n, s));
  },
  ue = "transform",
  ft = ue + "Origin",
  qc = function a(e, t) {
    var r = this,
      i = this.target,
      n = i.style,
      s = i._gsap;
    if (e in ur && n) {
      if (((this.tfm = this.tfm || {}), e !== "transform"))
        ((e = Wt[e] || e),
          ~e.indexOf(",")
            ? e.split(",").forEach(function (o) {
                return (r.tfm[o] = nr(i, o));
              })
            : (this.tfm[e] = s.x ? s[e] : nr(i, e)),
          e === ft && (this.tfm.zOrigin = s.zOrigin));
      else
        return Wt.transform.split(",").forEach(function (o) {
          return a.call(r, o, t);
        });
      if (this.props.indexOf(ue) >= 0) return;
      (s.svg &&
        ((this.svgo = i.getAttribute("data-svg-origin")),
        this.props.push(ft, t, "")),
        (e = ue));
    }
    (n || t) && this.props.push(e, t, n[e]);
  },
  Ga = function (e) {
    e.translate &&
      (e.removeProperty("translate"),
      e.removeProperty("scale"),
      e.removeProperty("rotate"));
  },
  Yc = function () {
    var e = this.props,
      t = this.target,
      r = t.style,
      i = t._gsap,
      n,
      s;
    for (n = 0; n < e.length; n += 3)
      e[n + 1]
        ? (t[e[n]] = e[n + 2])
        : e[n + 2]
          ? (r[e[n]] = e[n + 2])
          : r.removeProperty(
              e[n].substr(0, 2) === "--"
                ? e[n]
                : e[n].replace(oo, "-$1").toLowerCase(),
            );
    if (this.tfm) {
      for (s in this.tfm) i[s] = this.tfm[s];
      (i.svg &&
        (i.renderTransform(),
        t.setAttribute("data-svg-origin", this.svgo || "")),
        (n = so()),
        (!n || !n.isStart) &&
          !r[ue] &&
          (Ga(r),
          i.zOrigin &&
            r[ft] &&
            ((r[ft] += " " + i.zOrigin + "px"),
            (i.zOrigin = 0),
            i.renderTransform()),
          (i.uncache = 1)));
    }
  },
  Wa = function (e, t) {
    var r = { target: e, props: [], revert: Yc, save: qc };
    return (
      e._gsap || dt.core.getCache(e),
      t &&
        t.split(",").forEach(function (i) {
          return r.save(i);
        }),
      r
    );
  },
  Ha,
  Ms = function (e, t) {
    var r = yr.createElementNS
      ? yr.createElementNS(
          (t || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"),
          e,
        )
      : yr.createElement(e);
    return r && r.style ? r : yr.createElement(e);
  },
  Qt = function a(e, t, r) {
    var i = getComputedStyle(e);
    return (
      i[t] ||
      i.getPropertyValue(t.replace(oo, "-$1").toLowerCase()) ||
      i.getPropertyValue(t) ||
      (!r && a(e, Si(t) || t, 1)) ||
      ""
    );
  },
  Eo = "O,Moz,ms,Ms,Webkit".split(","),
  Si = function (e, t, r) {
    var i = t || qr,
      n = i.style,
      s = 5;
    if (e in n && !r) return e;
    for (
      e = e.charAt(0).toUpperCase() + e.substr(1);
      s-- && !(Eo[s] + e in n);
    );
    return s < 0 ? null : (s === 3 ? "ms" : s >= 0 ? Eo[s] : "") + e;
  },
  Rs = function () {
    Cc() &&
      window.document &&
      ((Ao = window),
      (yr = Ao.document),
      (_i = yr.documentElement),
      (qr = Ms("div") || { style: {} }),
      Ms("div"),
      (ue = Si(ue)),
      (ft = ue + "Origin"),
      (qr.style.cssText =
        "border-width:0;line-height:0;position:absolute;padding:0"),
      (Ha = !!Si("perspective")),
      (so = dt.core.reverting),
      (no = 1));
  },
  us = function a(e) {
    var t = Ms(
        "svg",
        (this.ownerSVGElement && this.ownerSVGElement.getAttribute("xmlns")) ||
          "http://www.w3.org/2000/svg",
      ),
      r = this.parentNode,
      i = this.nextSibling,
      n = this.style.cssText,
      s;
    if (
      (_i.appendChild(t),
      t.appendChild(this),
      (this.style.display = "block"),
      e)
    )
      try {
        ((s = this.getBBox()),
          (this._gsapBBox = this.getBBox),
          (this.getBBox = a));
      } catch {}
    else this._gsapBBox && (s = this._gsapBBox());
    return (
      r && (i ? r.insertBefore(this, i) : r.appendChild(this)),
      _i.removeChild(t),
      (this.style.cssText = n),
      s
    );
  },
  Co = function (e, t) {
    for (var r = t.length; r--;)
      if (e.hasAttribute(t[r])) return e.getAttribute(t[r]);
  },
  Ka = function (e) {
    var t;
    try {
      t = e.getBBox();
    } catch {
      t = us.call(e, !0);
    }
    return (
      (t && (t.width || t.height)) || e.getBBox === us || (t = us.call(e, !0)),
      t && !t.width && !t.x && !t.y
        ? {
            x: +Co(e, ["x", "cx", "x1"]) || 0,
            y: +Co(e, ["y", "cy", "y1"]) || 0,
            width: 0,
            height: 0,
          }
        : t
    );
  },
  Qa = function (e) {
    return !!(e.getCTM && (!e.parentNode || e.ownerSVGElement) && Ka(e));
  },
  Qr = function (e, t) {
    if (t) {
      var r = e.style,
        i;
      (t in ur && t !== ft && (t = ue),
        r.removeProperty
          ? ((i = t.substr(0, 2)),
            (i === "ms" || t.substr(0, 6) === "webkit") && (t = "-" + t),
            r.removeProperty(
              i === "--" ? t : t.replace(oo, "-$1").toLowerCase(),
            ))
          : r.removeAttribute(t));
    }
  },
  br = function (e, t, r, i, n, s) {
    var o = new ut(e._pt, t, r, 0, 1, s ? ja : Va);
    return ((e._pt = o), (o.b = i), (o.e = n), e._props.push(r), o);
  },
  ko = { deg: 1, rad: 1, turn: 1 },
  Uc = { grid: 1, flex: 1 },
  Er = function a(e, t, r, i) {
    var n = parseFloat(r) || 0,
      s = (r + "").trim().substr((n + "").length) || "px",
      o = qr.style,
      l = kc.test(t),
      c = e.tagName.toLowerCase() === "svg",
      u = (c ? "client" : "offset") + (l ? "Width" : "Height"),
      h = 100,
      d = i === "px",
      f = i === "%",
      _,
      p,
      g,
      v;
    if (i === s || !n || ko[i] || ko[s]) return n;
    if (
      (s !== "px" && !d && (n = a(e, t, r, "px")),
      (v = e.getCTM && Qa(e)),
      (f || s === "%") && (ur[t] || ~t.indexOf("adius")))
    )
      return (
        (_ = v ? e.getBBox()[l ? "width" : "height"] : e[u]),
        ve(f ? (n / _) * h : (n / 100) * _)
      );
    if (
      ((o[l ? "width" : "height"] = h + (d ? s : i)),
      (p =
        ~t.indexOf("adius") || (i === "em" && e.appendChild && !c)
          ? e
          : e.parentNode),
      v && (p = (e.ownerSVGElement || {}).parentNode),
      (!p || p === yr || !p.appendChild) && (p = yr.body),
      (g = p._gsap),
      g && f && g.width && l && g.time === yt.time && !g.uncache)
    )
      return ve((n / g.width) * h);
    if (f && (t === "height" || t === "width")) {
      var b = e.style[t];
      ((e.style[t] = h + i), (_ = e[u]), b ? (e.style[t] = b) : Qr(e, t));
    } else
      ((f || s === "%") &&
        !Uc[Qt(p, "display")] &&
        (o.position = Qt(e, "position")),
        p === e && (o.position = "static"),
        p.appendChild(qr),
        (_ = qr[u]),
        p.removeChild(qr),
        (o.position = "absolute"));
    return (
      l && f && ((g = Ur(p)), (g.time = yt.time), (g.width = p[u])),
      ve(d ? (_ * n) / h : _ && n ? (h / _) * n : 0)
    );
  },
  nr = function (e, t, r, i) {
    var n;
    return (
      no || Rs(),
      t in Wt &&
        t !== "transform" &&
        ((t = Wt[t]), ~t.indexOf(",") && (t = t.split(",")[0])),
      ur[t] && t !== "transform"
        ? ((n = on(e, i)),
          (n =
            t !== "transformOrigin"
              ? n[t]
              : n.svg
                ? n.origin
                : jn(Qt(e, ft)) + " " + n.zOrigin + "px"))
        : ((n = e.style[t]),
          (!n || n === "auto" || i || ~(n + "").indexOf("calc(")) &&
            (n =
              (Vn[t] && Vn[t](e, t, r)) ||
              Qt(e, t) ||
              pa(e, t) ||
              (t === "opacity" ? 1 : 0))),
      r && !~(n + "").trim().indexOf(" ") ? Er(e, t, n, r) + r : n
    );
  },
  Xc = function (e, t, r, i) {
    if (!r || r === "none") {
      var n = Si(t, e, 1),
        s = n && Qt(e, n, 1);
      s && s !== r
        ? ((t = n), (r = s))
        : t === "borderColor" && (r = Qt(e, "borderTopColor"));
    }
    var o = new ut(this._pt, e.style, t, 0, 1, Ya),
      l = 0,
      c = 0,
      u,
      h,
      d,
      f,
      _,
      p,
      g,
      v,
      b,
      x,
      y,
      w;
    if (
      ((o.b = r),
      (o.e = i),
      (r += ""),
      (i += ""),
      i === "auto" &&
        ((p = e.style[t]),
        (e.style[t] = i),
        (i = Qt(e, t) || i),
        p ? (e.style[t] = p) : Qr(e, t)),
      (u = [r, i]),
      Ma(u),
      (r = u[0]),
      (i = u[1]),
      (d = r.match(fi) || []),
      (w = i.match(fi) || []),
      w.length)
    ) {
      for (; (h = fi.exec(i));)
        ((g = h[0]),
          (b = i.substring(l, h.index)),
          _
            ? (_ = (_ + 1) % 5)
            : (b.substr(-5) === "rgba(" || b.substr(-5) === "hsla(") && (_ = 1),
          g !== (p = d[c++] || "") &&
            ((f = parseFloat(p) || 0),
            (y = p.substr((f + "").length)),
            g.charAt(1) === "=" && (g = hi(f, g) + y),
            (v = parseFloat(g)),
            (x = g.substr((v + "").length)),
            (l = fi.lastIndex - x.length),
            x ||
              ((x = x || Tt.units[t] || y),
              l === i.length && ((i += x), (o.e += x))),
            y !== x && (f = Er(e, t, p, x) || 0),
            (o._pt = {
              _next: o._pt,
              p: b || c === 1 ? b : ",",
              s: f,
              c: v - f,
              m: (_ && _ < 4) || t === "zIndex" ? Math.round : 0,
            })));
      o.c = l < i.length ? i.substring(l, i.length) : "";
    } else o.r = t === "display" && i === "none" ? ja : Va;
    return (aa.test(i) && (o.e = 0), (this._pt = o), o);
  },
  Do = { top: "0%", bottom: "100%", left: "0%", right: "100%", center: "50%" },
  Vc = function (e) {
    var t = e.split(" "),
      r = t[0],
      i = t[1] || "50%";
    return (
      (r === "top" || r === "bottom" || i === "left" || i === "right") &&
        ((e = r), (r = i), (i = e)),
      (t[0] = Do[r] || r),
      (t[1] = Do[i] || i),
      t.join(" ")
    );
  },
  jc = function (e, t) {
    if (t.tween && t.tween._time === t.tween._dur) {
      var r = t.t,
        i = r.style,
        n = t.u,
        s = r._gsap,
        o,
        l,
        c;
      if (n === "all" || n === !0) ((i.cssText = ""), (l = 1));
      else
        for (n = n.split(","), c = n.length; --c > -1;)
          ((o = n[c]),
            ur[o] && ((l = 1), (o = o === "transformOrigin" ? ft : ue)),
            Qr(r, o));
      l &&
        (Qr(r, ue),
        s &&
          (s.svg && r.removeAttribute("transform"),
          on(r, 1),
          (s.uncache = 1),
          Ga(i)));
    }
  },
  Vn = {
    clearProps: function (e, t, r, i, n) {
      if (n.data !== "isFromStart") {
        var s = (e._pt = new ut(e._pt, t, r, 0, 0, jc));
        return ((s.u = i), (s.pr = -10), (s.tween = n), e._props.push(r), 1);
      }
    },
  },
  sn = [1, 0, 0, 1, 0, 0],
  Za = {},
  Ja = function (e) {
    return e === "matrix(1, 0, 0, 1, 0, 0)" || e === "none" || !e;
  },
  Mo = function (e) {
    var t = Qt(e, ue);
    return Ja(t) ? sn : t.substr(7).match(oa).map(ve);
  },
  ao = function (e, t) {
    var r = e._gsap || Ur(e),
      i = e.style,
      n = Mo(e),
      s,
      o,
      l,
      c;
    return r.svg && e.getAttribute("transform")
      ? ((l = e.transform.baseVal.consolidate().matrix),
        (n = [l.a, l.b, l.c, l.d, l.e, l.f]),
        n.join(",") === "1,0,0,1,0,0" ? sn : n)
      : (n === sn &&
          !e.offsetParent &&
          e !== _i &&
          !r.svg &&
          ((l = i.display),
          (i.display = "block"),
          (s = e.parentNode),
          (!s || !e.offsetParent) &&
            ((c = 1), (o = e.nextElementSibling), _i.appendChild(e)),
          (n = Mo(e)),
          l ? (i.display = l) : Qr(e, "display"),
          c &&
            (o
              ? s.insertBefore(e, o)
              : s
                ? s.appendChild(e)
                : _i.removeChild(e))),
        t && n.length > 6 ? [n[0], n[1], n[4], n[5], n[12], n[13]] : n);
  },
  Ls = function (e, t, r, i, n, s) {
    var o = e._gsap,
      l = n || ao(e, !0),
      c = o.xOrigin || 0,
      u = o.yOrigin || 0,
      h = o.xOffset || 0,
      d = o.yOffset || 0,
      f = l[0],
      _ = l[1],
      p = l[2],
      g = l[3],
      v = l[4],
      b = l[5],
      x = t.split(" "),
      y = parseFloat(x[0]) || 0,
      w = parseFloat(x[1]) || 0,
      A,
      S,
      E,
      O;
    (r
      ? l !== sn &&
        (S = f * g - _ * p) &&
        ((E = y * (g / S) + w * (-p / S) + (p * b - g * v) / S),
        (O = y * (-_ / S) + w * (f / S) - (f * b - _ * v) / S),
        (y = E),
        (w = O))
      : ((A = Ka(e)),
        (y = A.x + (~x[0].indexOf("%") ? (y / 100) * A.width : y)),
        (w = A.y + (~(x[1] || x[0]).indexOf("%") ? (w / 100) * A.height : w))),
      i || (i !== !1 && o.smooth)
        ? ((v = y - c),
          (b = w - u),
          (o.xOffset = h + (v * f + b * p) - v),
          (o.yOffset = d + (v * _ + b * g) - b))
        : (o.xOffset = o.yOffset = 0),
      (o.xOrigin = y),
      (o.yOrigin = w),
      (o.smooth = !!i),
      (o.origin = t),
      (o.originIsAbsolute = !!r),
      (e.style[ft] = "0px 0px"),
      s &&
        (br(s, o, "xOrigin", c, y),
        br(s, o, "yOrigin", u, w),
        br(s, o, "xOffset", h, o.xOffset),
        br(s, o, "yOffset", d, o.yOffset)),
      e.setAttribute("data-svg-origin", y + " " + w));
  },
  on = function (e, t) {
    var r = e._gsap || new za(e);
    if ("x" in r && !t && !r.uncache) return r;
    var i = e.style,
      n = r.scaleX < 0,
      s = "px",
      o = "deg",
      l = getComputedStyle(e),
      c = Qt(e, ft) || "0",
      u,
      h,
      d,
      f,
      _,
      p,
      g,
      v,
      b,
      x,
      y,
      w,
      A,
      S,
      E,
      O,
      P,
      N,
      C,
      U,
      M,
      L,
      F,
      I,
      G,
      J,
      m,
      ie,
      Ge,
      Mt,
      fe,
      Le;
    return (
      (u = h = d = p = g = v = b = x = y = 0),
      (f = _ = 1),
      (r.svg = !!(e.getCTM && Qa(e))),
      l.translate &&
        ((l.translate !== "none" ||
          l.scale !== "none" ||
          l.rotate !== "none") &&
          (i[ue] =
            (l.translate !== "none"
              ? "translate3d(" +
                (l.translate + " 0 0").split(" ").slice(0, 3).join(", ") +
                ") "
              : "") +
            (l.rotate !== "none" ? "rotate(" + l.rotate + ") " : "") +
            (l.scale !== "none"
              ? "scale(" + l.scale.split(" ").join(",") + ") "
              : "") +
            (l[ue] !== "none" ? l[ue] : "")),
        (i.scale = i.rotate = i.translate = "none")),
      (S = ao(e, r.svg)),
      r.svg &&
        (r.uncache
          ? ((G = e.getBBox()),
            (c = r.xOrigin - G.x + "px " + (r.yOrigin - G.y) + "px"),
            (I = ""))
          : (I = !t && e.getAttribute("data-svg-origin")),
        Ls(e, I || c, !!I || r.originIsAbsolute, r.smooth !== !1, S)),
      (w = r.xOrigin || 0),
      (A = r.yOrigin || 0),
      S !== sn &&
        ((N = S[0]),
        (C = S[1]),
        (U = S[2]),
        (M = S[3]),
        (u = L = S[4]),
        (h = F = S[5]),
        S.length === 6
          ? ((f = Math.sqrt(N * N + C * C)),
            (_ = Math.sqrt(M * M + U * U)),
            (p = N || C ? oi(C, N) * Fr : 0),
            (b = U || M ? oi(U, M) * Fr + p : 0),
            b && (_ *= Math.abs(Math.cos(b * mi))),
            r.svg && ((u -= w - (w * N + A * U)), (h -= A - (w * C + A * M))))
          : ((Le = S[6]),
            (Mt = S[7]),
            (m = S[8]),
            (ie = S[9]),
            (Ge = S[10]),
            (fe = S[11]),
            (u = S[12]),
            (h = S[13]),
            (d = S[14]),
            (E = oi(Le, Ge)),
            (g = E * Fr),
            E &&
              ((O = Math.cos(-E)),
              (P = Math.sin(-E)),
              (I = L * O + m * P),
              (G = F * O + ie * P),
              (J = Le * O + Ge * P),
              (m = L * -P + m * O),
              (ie = F * -P + ie * O),
              (Ge = Le * -P + Ge * O),
              (fe = Mt * -P + fe * O),
              (L = I),
              (F = G),
              (Le = J)),
            (E = oi(-U, Ge)),
            (v = E * Fr),
            E &&
              ((O = Math.cos(-E)),
              (P = Math.sin(-E)),
              (I = N * O - m * P),
              (G = C * O - ie * P),
              (J = U * O - Ge * P),
              (fe = M * P + fe * O),
              (N = I),
              (C = G),
              (U = J)),
            (E = oi(C, N)),
            (p = E * Fr),
            E &&
              ((O = Math.cos(E)),
              (P = Math.sin(E)),
              (I = N * O + C * P),
              (G = L * O + F * P),
              (C = C * O - N * P),
              (F = F * O - L * P),
              (N = I),
              (L = G)),
            g &&
              Math.abs(g) + Math.abs(p) > 359.9 &&
              ((g = p = 0), (v = 180 - v)),
            (f = ve(Math.sqrt(N * N + C * C + U * U))),
            (_ = ve(Math.sqrt(F * F + Le * Le))),
            (E = oi(L, F)),
            (b = Math.abs(E) > 2e-4 ? E * Fr : 0),
            (y = fe ? 1 / (fe < 0 ? -fe : fe) : 0)),
        r.svg &&
          ((I = e.getAttribute("transform")),
          (r.forceCSS = e.setAttribute("transform", "") || !Ja(Qt(e, ue))),
          I && e.setAttribute("transform", I))),
      Math.abs(b) > 90 &&
        Math.abs(b) < 270 &&
        (n
          ? ((f *= -1), (b += p <= 0 ? 180 : -180), (p += p <= 0 ? 180 : -180))
          : ((_ *= -1), (b += b <= 0 ? 180 : -180))),
      (t = t || r.uncache),
      (r.x =
        u -
        ((r.xPercent =
          u &&
          ((!t && r.xPercent) ||
            (Math.round(e.offsetWidth / 2) === Math.round(-u) ? -50 : 0)))
          ? (e.offsetWidth * r.xPercent) / 100
          : 0) +
        s),
      (r.y =
        h -
        ((r.yPercent =
          h &&
          ((!t && r.yPercent) ||
            (Math.round(e.offsetHeight / 2) === Math.round(-h) ? -50 : 0)))
          ? (e.offsetHeight * r.yPercent) / 100
          : 0) +
        s),
      (r.z = d + s),
      (r.scaleX = ve(f)),
      (r.scaleY = ve(_)),
      (r.rotation = ve(p) + o),
      (r.rotationX = ve(g) + o),
      (r.rotationY = ve(v) + o),
      (r.skewX = b + o),
      (r.skewY = x + o),
      (r.transformPerspective = y + s),
      (r.zOrigin = parseFloat(c.split(" ")[2]) || (!t && r.zOrigin) || 0) &&
        (i[ft] = jn(c)),
      (r.xOffset = r.yOffset = 0),
      (r.force3D = Tt.force3D),
      (r.renderTransform = r.svg ? Wc : Ha ? el : Gc),
      (r.uncache = 0),
      r
    );
  },
  jn = function (e) {
    return (e = e.split(" "))[0] + " " + e[1];
  },
  fs = function (e, t, r) {
    var i = Xe(t);
    return ve(parseFloat(t) + parseFloat(Er(e, "x", r + "px", i))) + i;
  },
  Gc = function (e, t) {
    ((t.z = "0px"),
      (t.rotationY = t.rotationX = "0deg"),
      (t.force3D = 0),
      el(e, t));
  },
  zr = "0deg",
  Di = "0px",
  Nr = ") ",
  el = function (e, t) {
    var r = t || this,
      i = r.xPercent,
      n = r.yPercent,
      s = r.x,
      o = r.y,
      l = r.z,
      c = r.rotation,
      u = r.rotationY,
      h = r.rotationX,
      d = r.skewX,
      f = r.skewY,
      _ = r.scaleX,
      p = r.scaleY,
      g = r.transformPerspective,
      v = r.force3D,
      b = r.target,
      x = r.zOrigin,
      y = "",
      w = (v === "auto" && e && e !== 1) || v === !0;
    if (x && (h !== zr || u !== zr)) {
      var A = parseFloat(u) * mi,
        S = Math.sin(A),
        E = Math.cos(A),
        O;
      ((A = parseFloat(h) * mi),
        (O = Math.cos(A)),
        (s = fs(b, s, S * O * -x)),
        (o = fs(b, o, -Math.sin(A) * -x)),
        (l = fs(b, l, E * O * -x + x)));
    }
    (g !== Di && (y += "perspective(" + g + Nr),
      (i || n) && (y += "translate(" + i + "%, " + n + "%) "),
      (w || s !== Di || o !== Di || l !== Di) &&
        (y +=
          l !== Di || w
            ? "translate3d(" + s + ", " + o + ", " + l + ") "
            : "translate(" + s + ", " + o + Nr),
      c !== zr && (y += "rotate(" + c + Nr),
      u !== zr && (y += "rotateY(" + u + Nr),
      h !== zr && (y += "rotateX(" + h + Nr),
      (d !== zr || f !== zr) && (y += "skew(" + d + ", " + f + Nr),
      (_ !== 1 || p !== 1) && (y += "scale(" + _ + ", " + p + Nr),
      (b.style[ue] = y || "translate(0, 0)"));
  },
  Wc = function (e, t) {
    var r = t || this,
      i = r.xPercent,
      n = r.yPercent,
      s = r.x,
      o = r.y,
      l = r.rotation,
      c = r.skewX,
      u = r.skewY,
      h = r.scaleX,
      d = r.scaleY,
      f = r.target,
      _ = r.xOrigin,
      p = r.yOrigin,
      g = r.xOffset,
      v = r.yOffset,
      b = r.forceCSS,
      x = parseFloat(s),
      y = parseFloat(o),
      w,
      A,
      S,
      E,
      O;
    ((l = parseFloat(l)),
      (c = parseFloat(c)),
      (u = parseFloat(u)),
      u && ((u = parseFloat(u)), (c += u), (l += u)),
      l || c
        ? ((l *= mi),
          (c *= mi),
          (w = Math.cos(l) * h),
          (A = Math.sin(l) * h),
          (S = Math.sin(l - c) * -d),
          (E = Math.cos(l - c) * d),
          c &&
            ((u *= mi),
            (O = Math.tan(c - u)),
            (O = Math.sqrt(1 + O * O)),
            (S *= O),
            (E *= O),
            u &&
              ((O = Math.tan(u)),
              (O = Math.sqrt(1 + O * O)),
              (w *= O),
              (A *= O))),
          (w = ve(w)),
          (A = ve(A)),
          (S = ve(S)),
          (E = ve(E)))
        : ((w = h), (E = d), (A = S = 0)),
      ((x && !~(s + "").indexOf("px")) || (y && !~(o + "").indexOf("px"))) &&
        ((x = Er(f, "x", s, "px")), (y = Er(f, "y", o, "px"))),
      (_ || p || g || v) &&
        ((x = ve(x + _ - (_ * w + p * S) + g)),
        (y = ve(y + p - (_ * A + p * E) + v))),
      (i || n) &&
        ((O = f.getBBox()),
        (x = ve(x + (i / 100) * O.width)),
        (y = ve(y + (n / 100) * O.height))),
      (O =
        "matrix(" + w + "," + A + "," + S + "," + E + "," + x + "," + y + ")"),
      f.setAttribute("transform", O),
      b && (f.style[ue] = O));
  },
  Hc = function (e, t, r, i, n) {
    var s = 360,
      o = Re(n),
      l = parseFloat(n) * (o && ~n.indexOf("rad") ? Fr : 1),
      c = l - i,
      u = i + c + "deg",
      h,
      d;
    return (
      o &&
        ((h = n.split("_")[1]),
        h === "short" && ((c %= s), c !== c % (s / 2) && (c += c < 0 ? s : -s)),
        h === "cw" && c < 0
          ? (c = ((c + s * Po) % s) - ~~(c / s) * s)
          : h === "ccw" && c > 0 && (c = ((c - s * Po) % s) - ~~(c / s) * s)),
      (e._pt = d = new ut(e._pt, t, r, i, c, Mc)),
      (d.e = u),
      (d.u = "deg"),
      e._props.push(r),
      d
    );
  },
  Ro = function (e, t) {
    for (var r in t) e[r] = t[r];
    return e;
  },
  Kc = function (e, t, r) {
    var i = Ro({}, r._gsap),
      n = "perspective,force3D,transformOrigin,svgOrigin",
      s = r.style,
      o,
      l,
      c,
      u,
      h,
      d,
      f,
      _;
    i.svg
      ? ((c = r.getAttribute("transform")),
        r.setAttribute("transform", ""),
        (s[ue] = t),
        (o = on(r, 1)),
        Qr(r, ue),
        r.setAttribute("transform", c))
      : ((c = getComputedStyle(r)[ue]),
        (s[ue] = t),
        (o = on(r, 1)),
        (s[ue] = c));
    for (l in ur)
      ((c = i[l]),
        (u = o[l]),
        c !== u &&
          n.indexOf(l) < 0 &&
          ((f = Xe(c)),
          (_ = Xe(u)),
          (h = f !== _ ? Er(r, l, c, _) : parseFloat(c)),
          (d = parseFloat(u)),
          (e._pt = new ut(e._pt, o, l, h, d - h, Ds)),
          (e._pt.u = _ || 0),
          e._props.push(l)));
    Ro(o, i);
  };
ct("padding,margin,Width,Radius", function (a, e) {
  var t = "Top",
    r = "Right",
    i = "Bottom",
    n = "Left",
    s = (e < 3 ? [t, r, i, n] : [t + n, t + r, i + r, i + n]).map(function (o) {
      return e < 2 ? a + o : "border" + o + a;
    });
  Vn[e > 1 ? "border" + a : a] = function (o, l, c, u, h) {
    var d, f;
    if (arguments.length < 4)
      return (
        (d = s.map(function (_) {
          return nr(o, _, c);
        })),
        (f = d.join(" ")),
        f.split(d[0]).length === 5 ? d[0] : f
      );
    ((d = (u + "").split(" ")),
      (f = {}),
      s.forEach(function (_, p) {
        return (f[_] = d[p] = d[p] || d[((p - 1) / 2) | 0]);
      }),
      o.init(l, f, h));
  };
});
var tl = {
  name: "css",
  register: Rs,
  targetTest: function (e) {
    return e.style && e.nodeType;
  },
  init: function (e, t, r, i, n) {
    var s = this._props,
      o = e.style,
      l = r.vars.startAt,
      c,
      u,
      h,
      d,
      f,
      _,
      p,
      g,
      v,
      b,
      x,
      y,
      w,
      A,
      S,
      E;
    (no || Rs(),
      (this.styles = this.styles || Wa(e)),
      (E = this.styles.props),
      (this.tween = r));
    for (p in t)
      if (p !== "autoRound" && ((u = t[p]), !(vt[p] && Na(p, t, r, i, e, n)))) {
        if (
          ((f = typeof u),
          (_ = Vn[p]),
          f === "function" && ((u = u.call(r, i, e, n)), (f = typeof u)),
          f === "string" && ~u.indexOf("random(") && (u = tn(u)),
          _)
        )
          _(this, e, p, u, r) && (S = 1);
        else if (p.substr(0, 2) === "--")
          ((c = (getComputedStyle(e).getPropertyValue(p) + "").trim()),
            (u += ""),
            (Sr.lastIndex = 0),
            Sr.test(c) || ((g = Xe(c)), (v = Xe(u))),
            v ? g !== v && (c = Er(e, p, c, v) + v) : g && (u += g),
            this.add(o, "setProperty", c, u, i, n, 0, 0, p),
            s.push(p),
            E.push(p, 0, o[p]));
        else if (f !== "undefined") {
          if (
            (l && p in l
              ? ((c = typeof l[p] == "function" ? l[p].call(r, i, e, n) : l[p]),
                Re(c) && ~c.indexOf("random(") && (c = tn(c)),
                Xe(c + "") ||
                  c === "auto" ||
                  (c += Tt.units[p] || Xe(nr(e, p)) || ""),
                (c + "").charAt(1) === "=" && (c = nr(e, p)))
              : (c = nr(e, p)),
            (d = parseFloat(c)),
            (b = f === "string" && u.charAt(1) === "=" && u.substr(0, 2)),
            b && (u = u.substr(2)),
            (h = parseFloat(u)),
            p in Wt &&
              (p === "autoAlpha" &&
                (d === 1 && nr(e, "visibility") === "hidden" && h && (d = 0),
                E.push("visibility", 0, o.visibility),
                br(
                  this,
                  o,
                  "visibility",
                  d ? "inherit" : "hidden",
                  h ? "inherit" : "hidden",
                  !h,
                )),
              p !== "scale" &&
                p !== "transform" &&
                ((p = Wt[p]), ~p.indexOf(",") && (p = p.split(",")[0]))),
            (x = p in ur),
            x)
          ) {
            if (
              (this.styles.save(p),
              y ||
                ((w = e._gsap),
                (w.renderTransform && !t.parseTransform) ||
                  on(e, t.parseTransform),
                (A = t.smoothOrigin !== !1 && w.smooth),
                (y = this._pt =
                  new ut(this._pt, o, ue, 0, 1, w.renderTransform, w, 0, -1)),
                (y.dep = 1)),
              p === "scale")
            )
              ((this._pt = new ut(
                this._pt,
                w,
                "scaleY",
                w.scaleY,
                (b ? hi(w.scaleY, b + h) : h) - w.scaleY || 0,
                Ds,
              )),
                (this._pt.u = 0),
                s.push("scaleY", p),
                (p += "X"));
            else if (p === "transformOrigin") {
              (E.push(ft, 0, o[ft]),
                (u = Vc(u)),
                w.svg
                  ? Ls(e, u, 0, A, 0, this)
                  : ((v = parseFloat(u.split(" ")[2]) || 0),
                    v !== w.zOrigin && br(this, w, "zOrigin", w.zOrigin, v),
                    br(this, o, p, jn(c), jn(u))));
              continue;
            } else if (p === "svgOrigin") {
              Ls(e, u, 1, A, 0, this);
              continue;
            } else if (p in Za) {
              Hc(this, w, p, d, b ? hi(d, b + u) : u);
              continue;
            } else if (p === "smoothOrigin") {
              br(this, w, "smooth", w.smooth, u);
              continue;
            } else if (p === "force3D") {
              w[p] = u;
              continue;
            } else if (p === "transform") {
              Kc(this, u, e);
              continue;
            }
          } else p in o || (p = Si(p) || p);
          if (x || ((h || h === 0) && (d || d === 0) && !Dc.test(u) && p in o))
            ((g = (c + "").substr((d + "").length)),
              h || (h = 0),
              (v = Xe(u) || (p in Tt.units ? Tt.units[p] : g)),
              g !== v && (d = Er(e, p, c, v)),
              (this._pt = new ut(
                this._pt,
                x ? w : o,
                p,
                d,
                (b ? hi(d, b + h) : h) - d,
                !x && (v === "px" || p === "zIndex") && t.autoRound !== !1
                  ? Lc
                  : Ds,
              )),
              (this._pt.u = v || 0),
              g !== v && v !== "%" && ((this._pt.b = c), (this._pt.r = Rc)));
          else if (p in o) Xc.call(this, e, p, c, b ? b + u : u);
          else if (p in e) this.add(e, p, c || e[p], b ? b + u : u, i, n);
          else if (p !== "parseTransform") {
            Hs(p, u);
            continue;
          }
          (x || (p in o ? E.push(p, 0, o[p]) : E.push(p, 1, c || e[p])),
            s.push(p));
        }
      }
    S && Ua(this);
  },
  render: function (e, t) {
    if (t.tween._time || !so())
      for (var r = t._pt; r;) (r.r(e, r.d), (r = r._next));
    else t.styles.revert();
  },
  get: nr,
  aliases: Wt,
  getSetter: function (e, t, r) {
    var i = Wt[t];
    return (
      i && i.indexOf(",") < 0 && (t = i),
      t in ur && t !== ft && (e._gsap.x || nr(e, "x"))
        ? r && Oo === r
          ? t === "scale"
            ? Fc
            : Nc
          : (Oo = r || {}) && (t === "scale" ? $c : Bc)
        : e.style && !js(e.style[t])
          ? Ic
          : ~t.indexOf("-")
            ? zc
            : ro(e, t)
    );
  },
  core: { _removeProperty: Qr, _getMatrix: ao },
};
dt.utils.checkPrefix = Si;
dt.core.getStyleSaver = Wa;
(function (a, e, t, r) {
  var i = ct(a + "," + e + "," + t, function (n) {
    ur[n] = 1;
  });
  (ct(e, function (n) {
    ((Tt.units[n] = "deg"), (Za[n] = 1));
  }),
    (Wt[i[13]] = a + "," + e),
    ct(r, function (n) {
      var s = n.split(":");
      Wt[s[1]] = i[s[0]];
    }));
})(
  "x,y,z,scale,scaleX,scaleY,xPercent,yPercent",
  "rotation,rotationX,rotationY,skewX,skewY",
  "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",
  "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY",
);
ct(
  "x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",
  function (a) {
    Tt.units[a] = "px";
  },
);
dt.registerPlugin(tl);
var ge = dt.registerPlugin(tl) || dt;
ge.core.Tween;
function Qc(a, e) {
  for (var t = 0; t < e.length; t++) {
    var r = e[t];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      "value" in r && (r.writable = !0),
      Object.defineProperty(a, r.key, r));
  }
}
function Zc(a, e, t) {
  return (e && Qc(a.prototype, e), a);
}
/*!
 * Observer 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */ var Ne,
  Ln,
  bt,
  xr,
  Tr,
  gi,
  rl,
  $r,
  Xi,
  il,
  or,
  $t,
  nl,
  sl = function () {
    return (
      Ne ||
      (typeof window < "u" && (Ne = window.gsap) && Ne.registerPlugin && Ne)
    );
  },
  ol = 1,
  pi = [],
  j = [],
  Zt = [],
  Vi = Date.now,
  Is = function (e, t) {
    return t;
  },
  Jc = function () {
    var e = Xi.core,
      t = e.bridge || {},
      r = e._scrollers,
      i = e._proxies;
    (r.push.apply(r, j),
      i.push.apply(i, Zt),
      (j = r),
      (Zt = i),
      (Is = function (s, o) {
        return t[s](o);
      }));
  },
  Ar = function (e, t) {
    return ~Zt.indexOf(e) && Zt[Zt.indexOf(e) + 1][t];
  },
  ji = function (e) {
    return !!~il.indexOf(e);
  },
  Ze = function (e, t, r, i, n) {
    return e.addEventListener(t, r, { passive: i !== !1, capture: !!n });
  },
  Qe = function (e, t, r, i) {
    return e.removeEventListener(t, r, !!i);
  },
  gn = "scrollLeft",
  vn = "scrollTop",
  zs = function () {
    return (or && or.isPressed) || j.cache++;
  },
  Gn = function (e, t) {
    var r = function i(n) {
      if (n || n === 0) {
        ol && (bt.history.scrollRestoration = "manual");
        var s = or && or.isPressed;
        ((n = i.v = Math.round(n) || (or && or.iOS ? 1 : 0)),
          e(n),
          (i.cacheID = j.cache),
          s && Is("ss", n));
      } else
        (t || j.cache !== i.cacheID || Is("ref")) &&
          ((i.cacheID = j.cache), (i.v = e()));
      return i.v + i.offset;
    };
    return ((r.offset = 0), e && r);
  },
  it = {
    s: gn,
    p: "left",
    p2: "Left",
    os: "right",
    os2: "Right",
    d: "width",
    d2: "Width",
    a: "x",
    sc: Gn(function (a) {
      return arguments.length
        ? bt.scrollTo(a, Pe.sc())
        : bt.pageXOffset || xr[gn] || Tr[gn] || gi[gn] || 0;
    }),
  },
  Pe = {
    s: vn,
    p: "top",
    p2: "Top",
    os: "bottom",
    os2: "Bottom",
    d: "height",
    d2: "Height",
    a: "y",
    op: it,
    sc: Gn(function (a) {
      return arguments.length
        ? bt.scrollTo(it.sc(), a)
        : bt.pageYOffset || xr[vn] || Tr[vn] || gi[vn] || 0;
    }),
  },
  at = function (e, t) {
    return (
      ((t && t._ctx && t._ctx.selector) || Ne.utils.toArray)(e)[0] ||
      (typeof e == "string" && Ne.config().nullTargetWarn !== !1
        ? console.warn("Element not found:", e)
        : null)
    );
  },
  Cr = function (e, t) {
    var r = t.s,
      i = t.sc;
    ji(e) && (e = xr.scrollingElement || Tr);
    var n = j.indexOf(e),
      s = i === Pe.sc ? 1 : 2;
    (!~n && (n = j.push(e) - 1), j[n + s] || Ze(e, "scroll", zs));
    var o = j[n + s],
      l =
        o ||
        (j[n + s] =
          Gn(Ar(e, r), !0) ||
          (ji(e)
            ? i
            : Gn(function (c) {
                return arguments.length ? (e[r] = c) : e[r];
              })));
    return (
      (l.target = e),
      o || (l.smooth = Ne.getProperty(e, "scrollBehavior") === "smooth"),
      l
    );
  },
  Ns = function (e, t, r) {
    var i = e,
      n = e,
      s = Vi(),
      o = s,
      l = t || 50,
      c = Math.max(500, l * 3),
      u = function (_, p) {
        var g = Vi();
        p || g - s > l
          ? ((n = i), (i = _), (o = s), (s = g))
          : r
            ? (i += _)
            : (i = n + ((_ - n) / (g - o)) * (s - o));
      },
      h = function () {
        ((n = i = r ? 0 : i), (o = s = 0));
      },
      d = function (_) {
        var p = o,
          g = n,
          v = Vi();
        return (
          (_ || _ === 0) && _ !== i && u(_),
          s === o || v - o > c
            ? 0
            : ((i + (r ? g : -g)) / ((r ? v : s) - p)) * 1e3
        );
      };
    return { update: u, reset: h, getVelocity: d };
  },
  Mi = function (e, t) {
    return (
      t && !e._gsapAllow && e.preventDefault(),
      e.changedTouches ? e.changedTouches[0] : e
    );
  },
  Lo = function (e) {
    var t = Math.max.apply(Math, e),
      r = Math.min.apply(Math, e);
    return Math.abs(t) >= Math.abs(r) ? t : r;
  },
  al = function () {
    ((Xi = Ne.core.globals().ScrollTrigger), Xi && Xi.core && Jc());
  },
  ll = function (e) {
    return (
      (Ne = e || sl()),
      !Ln &&
        Ne &&
        typeof document < "u" &&
        document.body &&
        ((bt = window),
        (xr = document),
        (Tr = xr.documentElement),
        (gi = xr.body),
        (il = [bt, xr, Tr, gi]),
        Ne.utils.clamp,
        (nl = Ne.core.context || function () {}),
        ($r = "onpointerenter" in gi ? "pointer" : "mouse"),
        (rl = ye.isTouch =
          bt.matchMedia &&
          bt.matchMedia("(hover: none), (pointer: coarse)").matches
            ? 1
            : "ontouchstart" in bt ||
                navigator.maxTouchPoints > 0 ||
                navigator.msMaxTouchPoints > 0
              ? 2
              : 0),
        ($t = ye.eventTypes =
          (
            "ontouchstart" in Tr
              ? "touchstart,touchmove,touchcancel,touchend"
              : "onpointerdown" in Tr
                ? "pointerdown,pointermove,pointercancel,pointerup"
                : "mousedown,mousemove,mouseup,mouseup"
          ).split(",")),
        setTimeout(function () {
          return (ol = 0);
        }, 500),
        al(),
        (Ln = 1)),
      Ln
    );
  };
it.op = Pe;
j.cache = 0;
var ye = (function () {
  function a(t) {
    this.init(t);
  }
  var e = a.prototype;
  return (
    (e.init = function (r) {
      (Ln || ll(Ne) || console.warn("Please gsap.registerPlugin(Observer)"),
        Xi || al());
      var i = r.tolerance,
        n = r.dragMinimum,
        s = r.type,
        o = r.target,
        l = r.lineHeight,
        c = r.debounce,
        u = r.preventDefault,
        h = r.onStop,
        d = r.onStopDelay,
        f = r.ignore,
        _ = r.wheelSpeed,
        p = r.event,
        g = r.onDragStart,
        v = r.onDragEnd,
        b = r.onDrag,
        x = r.onPress,
        y = r.onRelease,
        w = r.onRight,
        A = r.onLeft,
        S = r.onUp,
        E = r.onDown,
        O = r.onChangeX,
        P = r.onChangeY,
        N = r.onChange,
        C = r.onToggleX,
        U = r.onToggleY,
        M = r.onHover,
        L = r.onHoverEnd,
        F = r.onMove,
        I = r.ignoreCheck,
        G = r.isNormalizer,
        J = r.onGestureStart,
        m = r.onGestureEnd,
        ie = r.onWheel,
        Ge = r.onEnable,
        Mt = r.onDisable,
        fe = r.onClick,
        Le = r.scrollSpeed,
        We = r.capture,
        be = r.allowClicks,
        He = r.lockAxis,
        Fe = r.onLockAxis;
      ((this.target = o = at(o) || Tr),
        (this.vars = r),
        f && (f = Ne.utils.toArray(f)),
        (i = i || 1e-9),
        (n = n || 0),
        (_ = _ || 1),
        (Le = Le || 1),
        (s = s || "wheel,touch,pointer"),
        (c = c !== !1),
        l || (l = parseFloat(bt.getComputedStyle(gi).lineHeight) || 22));
      var fr,
        Ke,
        Rt,
        Q,
        he,
        ot,
        pt,
        T = this,
        ht = 0,
        er = 0,
        dr = r.passive || !u,
        xe = Cr(o, it),
        pr = Cr(o, Pe),
        Dr = xe(),
        ri = pr(),
        Ee =
          ~s.indexOf("touch") &&
          !~s.indexOf("pointer") &&
          $t[0] === "pointerdown",
        hr = ji(o),
        _e = o.ownerDocument || xr,
        Lt = [0, 0, 0],
        St = [0, 0, 0],
        tr = 0,
        Oi = function () {
          return (tr = Vi());
        },
        Te = function (z, Z) {
          return (
            ((T.event = z) && f && ~f.indexOf(z.target)) ||
            (Z && Ee && z.pointerType !== "touch") ||
            (I && I(z, Z))
          );
        },
        pn = function () {
          (T._vx.reset(), T._vy.reset(), Ke.pause(), h && h(T));
        },
        _r = function () {
          var z = (T.deltaX = Lo(Lt)),
            Z = (T.deltaY = Lo(St)),
            k = Math.abs(z) >= i,
            q = Math.abs(Z) >= i;
          (N && (k || q) && N(T, z, Z, Lt, St),
            k &&
              (w && T.deltaX > 0 && w(T),
              A && T.deltaX < 0 && A(T),
              O && O(T),
              C && T.deltaX < 0 != ht < 0 && C(T),
              (ht = T.deltaX),
              (Lt[0] = Lt[1] = Lt[2] = 0)),
            q &&
              (E && T.deltaY > 0 && E(T),
              S && T.deltaY < 0 && S(T),
              P && P(T),
              U && T.deltaY < 0 != er < 0 && U(T),
              (er = T.deltaY),
              (St[0] = St[1] = St[2] = 0)),
            (Q || Rt) && (F && F(T), Rt && (b(T), (Rt = !1)), (Q = !1)),
            ot && !(ot = !1) && Fe && Fe(T),
            he && (ie(T), (he = !1)),
            (fr = 0));
        },
        ii = function (z, Z, k) {
          ((Lt[k] += z),
            (St[k] += Z),
            T._vx.update(z),
            T._vy.update(Z),
            c ? fr || (fr = requestAnimationFrame(_r)) : _r());
        },
        ni = function (z, Z) {
          (He &&
            !pt &&
            ((T.axis = pt = Math.abs(z) > Math.abs(Z) ? "x" : "y"), (ot = !0)),
            pt !== "y" && ((Lt[2] += z), T._vx.update(z, !0)),
            pt !== "x" && ((St[2] += Z), T._vy.update(Z, !0)),
            c ? fr || (fr = requestAnimationFrame(_r)) : _r());
        },
        mr = function (z) {
          if (!Te(z, 1)) {
            z = Mi(z, u);
            var Z = z.clientX,
              k = z.clientY,
              q = Z - T.x,
              R = k - T.y,
              $ = T.isDragging;
            ((T.x = Z),
              (T.y = k),
              ($ ||
                Math.abs(T.startX - Z) >= n ||
                Math.abs(T.startY - k) >= n) &&
                (b && (Rt = !0),
                $ || (T.isDragging = !0),
                ni(q, R),
                $ || (g && g(T))));
          }
        },
        Mr = (T.onPress = function (B) {
          Te(B, 1) ||
            (B && B.button) ||
            ((T.axis = pt = null),
            Ke.pause(),
            (T.isPressed = !0),
            (B = Mi(B)),
            (ht = er = 0),
            (T.startX = T.x = B.clientX),
            (T.startY = T.y = B.clientY),
            T._vx.reset(),
            T._vy.reset(),
            Ze(G ? o : _e, $t[1], mr, dr, !0),
            (T.deltaX = T.deltaY = 0),
            x && x(T));
        }),
        V = (T.onRelease = function (B) {
          if (!Te(B, 1)) {
            Qe(G ? o : _e, $t[1], mr, !0);
            var z = !isNaN(T.y - T.startY),
              Z = T.isDragging,
              k =
                Z &&
                (Math.abs(T.x - T.startX) > 3 || Math.abs(T.y - T.startY) > 3),
              q = Mi(B);
            (!k &&
              z &&
              (T._vx.reset(),
              T._vy.reset(),
              u &&
                be &&
                Ne.delayedCall(0.08, function () {
                  if (Vi() - tr > 300 && !B.defaultPrevented) {
                    if (B.target.click) B.target.click();
                    else if (_e.createEvent) {
                      var R = _e.createEvent("MouseEvents");
                      (R.initMouseEvent(
                        "click",
                        !0,
                        !0,
                        bt,
                        1,
                        q.screenX,
                        q.screenY,
                        q.clientX,
                        q.clientY,
                        !1,
                        !1,
                        !1,
                        !1,
                        0,
                        null,
                      ),
                        B.target.dispatchEvent(R));
                    }
                  }
                })),
              (T.isDragging = T.isGesturing = T.isPressed = !1),
              h && Z && !G && Ke.restart(!0),
              v && Z && v(T),
              y && y(T, k));
          }
        }),
        Rr = function (z) {
          return (
            z.touches &&
            z.touches.length > 1 &&
            (T.isGesturing = !0) &&
            J(z, T.isDragging)
          );
        },
        It = function () {
          return (T.isGesturing = !1) || m(T);
        },
        zt = function (z) {
          if (!Te(z)) {
            var Z = xe(),
              k = pr();
            (ii((Z - Dr) * Le, (k - ri) * Le, 1),
              (Dr = Z),
              (ri = k),
              h && Ke.restart(!0));
          }
        },
        Nt = function (z) {
          if (!Te(z)) {
            ((z = Mi(z, u)), ie && (he = !0));
            var Z =
              (z.deltaMode === 1 ? l : z.deltaMode === 2 ? bt.innerHeight : 1) *
              _;
            (ii(z.deltaX * Z, z.deltaY * Z, 0), h && !G && Ke.restart(!0));
          }
        },
        Lr = function (z) {
          if (!Te(z)) {
            var Z = z.clientX,
              k = z.clientY,
              q = Z - T.x,
              R = k - T.y;
            ((T.x = Z),
              (T.y = k),
              (Q = !0),
              h && Ke.restart(!0),
              (q || R) && ni(q, R));
          }
        },
        si = function (z) {
          ((T.event = z), M(T));
        },
        rr = function (z) {
          ((T.event = z), L(T));
        },
        Pi = function (z) {
          return Te(z) || (Mi(z, u) && fe(T));
        };
      ((Ke = T._dc = Ne.delayedCall(d || 0.25, pn).pause()),
        (T.deltaX = T.deltaY = 0),
        (T._vx = Ns(0, 50, !0)),
        (T._vy = Ns(0, 50, !0)),
        (T.scrollX = xe),
        (T.scrollY = pr),
        (T.isDragging = T.isGesturing = T.isPressed = !1),
        nl(this),
        (T.enable = function (B) {
          return (
            T.isEnabled ||
              (Ze(hr ? _e : o, "scroll", zs),
              s.indexOf("scroll") >= 0 && Ze(hr ? _e : o, "scroll", zt, dr, We),
              s.indexOf("wheel") >= 0 && Ze(o, "wheel", Nt, dr, We),
              ((s.indexOf("touch") >= 0 && rl) || s.indexOf("pointer") >= 0) &&
                (Ze(o, $t[0], Mr, dr, We),
                Ze(_e, $t[2], V),
                Ze(_e, $t[3], V),
                be && Ze(o, "click", Oi, !0, !0),
                fe && Ze(o, "click", Pi),
                J && Ze(_e, "gesturestart", Rr),
                m && Ze(_e, "gestureend", It),
                M && Ze(o, $r + "enter", si),
                L && Ze(o, $r + "leave", rr),
                F && Ze(o, $r + "move", Lr)),
              (T.isEnabled = !0),
              B && B.type && Mr(B),
              Ge && Ge(T)),
            T
          );
        }),
        (T.disable = function () {
          T.isEnabled &&
            (pi.filter(function (B) {
              return B !== T && ji(B.target);
            }).length || Qe(hr ? _e : o, "scroll", zs),
            T.isPressed &&
              (T._vx.reset(), T._vy.reset(), Qe(G ? o : _e, $t[1], mr, !0)),
            Qe(hr ? _e : o, "scroll", zt, We),
            Qe(o, "wheel", Nt, We),
            Qe(o, $t[0], Mr, We),
            Qe(_e, $t[2], V),
            Qe(_e, $t[3], V),
            Qe(o, "click", Oi, !0),
            Qe(o, "click", Pi),
            Qe(_e, "gesturestart", Rr),
            Qe(_e, "gestureend", It),
            Qe(o, $r + "enter", si),
            Qe(o, $r + "leave", rr),
            Qe(o, $r + "move", Lr),
            (T.isEnabled = T.isPressed = T.isDragging = !1),
            Mt && Mt(T));
        }),
        (T.kill = T.revert =
          function () {
            T.disable();
            var B = pi.indexOf(T);
            (B >= 0 && pi.splice(B, 1), or === T && (or = 0));
          }),
        pi.push(T),
        G && ji(o) && (or = T),
        T.enable(p));
    }),
    Zc(a, [
      {
        key: "velocityX",
        get: function () {
          return this._vx.getVelocity();
        },
      },
      {
        key: "velocityY",
        get: function () {
          return this._vy.getVelocity();
        },
      },
    ]),
    a
  );
})();
ye.version = "3.12.5";
ye.create = function (a) {
  return new ye(a);
};
ye.register = ll;
ye.getAll = function () {
  return pi.slice();
};
ye.getById = function (a) {
  return pi.filter(function (e) {
    return e.vars.id === a;
  })[0];
};
sl() && Ne.registerPlugin(ye);
/*!
 * ScrollTrigger 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */ var D,
  ci,
  H,
  le,
  Bt,
  ne,
  cl,
  Wn,
  an,
  Gi,
  zi,
  yn,
  Ye,
  ts,
  Fs,
  et,
  Io,
  zo,
  ui,
  ul,
  ds,
  fl,
  Je,
  $s,
  dl,
  pl,
  gr,
  Bs,
  lo,
  vi,
  co,
  Hn,
  qs,
  ps,
  bn = 1,
  Ue = Date.now,
  hs = Ue(),
  kt = 0,
  Ni = 0,
  No = function (e, t, r) {
    var i = gt(e) && (e.substr(0, 6) === "clamp(" || e.indexOf("max") > -1);
    return ((r["_" + t + "Clamp"] = i), i ? e.substr(6, e.length - 7) : e);
  },
  Fo = function (e, t) {
    return t && (!gt(e) || e.substr(0, 6) !== "clamp(")
      ? "clamp(" + e + ")"
      : e;
  },
  eu = function a() {
    return Ni && requestAnimationFrame(a);
  },
  $o = function () {
    return (ts = 1);
  },
  Bo = function () {
    return (ts = 0);
  },
  jt = function (e) {
    return e;
  },
  Fi = function (e) {
    return Math.round(e * 1e5) / 1e5 || 0;
  },
  hl = function () {
    return typeof window < "u";
  },
  _l = function () {
    return D || (hl() && (D = window.gsap) && D.registerPlugin && D);
  },
  Zr = function (e) {
    return !!~cl.indexOf(e);
  },
  ml = function (e) {
    return (
      (e === "Height" ? co : H["inner" + e]) ||
      Bt["client" + e] ||
      ne["client" + e]
    );
  },
  gl = function (e) {
    return (
      Ar(e, "getBoundingClientRect") ||
      (Zr(e)
        ? function () {
            return (($n.width = H.innerWidth), ($n.height = co), $n);
          }
        : function () {
            return sr(e);
          })
    );
  },
  tu = function (e, t, r) {
    var i = r.d,
      n = r.d2,
      s = r.a;
    return (s = Ar(e, "getBoundingClientRect"))
      ? function () {
          return s()[i];
        }
      : function () {
          return (t ? ml(n) : e["client" + n]) || 0;
        };
  },
  ru = function (e, t) {
    return !t || ~Zt.indexOf(e)
      ? gl(e)
      : function () {
          return $n;
        };
  },
  Ht = function (e, t) {
    var r = t.s,
      i = t.d2,
      n = t.d,
      s = t.a;
    return Math.max(
      0,
      (r = "scroll" + i) && (s = Ar(e, r))
        ? s() - gl(e)()[n]
        : Zr(e)
          ? (Bt[r] || ne[r]) - ml(i)
          : e[r] - e["offset" + i],
    );
  },
  xn = function (e, t) {
    for (var r = 0; r < ui.length; r += 3)
      (!t || ~t.indexOf(ui[r + 1])) && e(ui[r], ui[r + 1], ui[r + 2]);
  },
  gt = function (e) {
    return typeof e == "string";
  },
  nt = function (e) {
    return typeof e == "function";
  },
  $i = function (e) {
    return typeof e == "number";
  },
  Br = function (e) {
    return typeof e == "object";
  },
  Ri = function (e, t, r) {
    return e && e.progress(t ? 0 : 1) && r && e.pause();
  },
  _s = function (e, t) {
    if (e.enabled) {
      var r = e._ctx
        ? e._ctx.add(function () {
            return t(e);
          })
        : t(e);
      r && r.totalTime && (e.callbackAnimation = r);
    }
  },
  ai = Math.abs,
  vl = "left",
  yl = "top",
  uo = "right",
  fo = "bottom",
  Gr = "width",
  Wr = "height",
  Wi = "Right",
  Hi = "Left",
  Ki = "Top",
  Qi = "Bottom",
  we = "padding",
  Ot = "margin",
  Ai = "Width",
  po = "Height",
  Oe = "px",
  Pt = function (e) {
    return H.getComputedStyle(e);
  },
  iu = function (e) {
    var t = Pt(e).position;
    e.style.position = t === "absolute" || t === "fixed" ? t : "relative";
  },
  qo = function (e, t) {
    for (var r in t) r in e || (e[r] = t[r]);
    return e;
  },
  sr = function (e, t) {
    var r =
        t &&
        Pt(e)[Fs] !== "matrix(1, 0, 0, 1, 0, 0)" &&
        D.to(e, {
          x: 0,
          y: 0,
          xPercent: 0,
          yPercent: 0,
          rotation: 0,
          rotationX: 0,
          rotationY: 0,
          scale: 1,
          skewX: 0,
          skewY: 0,
        }).progress(1),
      i = e.getBoundingClientRect();
    return (r && r.progress(0).kill(), i);
  },
  Kn = function (e, t) {
    var r = t.d2;
    return e["offset" + r] || e["client" + r] || 0;
  },
  bl = function (e) {
    var t = [],
      r = e.labels,
      i = e.duration(),
      n;
    for (n in r) t.push(r[n] / i);
    return t;
  },
  nu = function (e) {
    return function (t) {
      return D.utils.snap(bl(e), t);
    };
  },
  ho = function (e) {
    var t = D.utils.snap(e),
      r =
        Array.isArray(e) &&
        e.slice(0).sort(function (i, n) {
          return i - n;
        });
    return r
      ? function (i, n, s) {
          s === void 0 && (s = 0.001);
          var o;
          if (!n) return t(i);
          if (n > 0) {
            for (i -= s, o = 0; o < r.length; o++) if (r[o] >= i) return r[o];
            return r[o - 1];
          } else for (o = r.length, i += s; o--;) if (r[o] <= i) return r[o];
          return r[0];
        }
      : function (i, n, s) {
          s === void 0 && (s = 0.001);
          var o = t(i);
          return !n || Math.abs(o - i) < s || o - i < 0 == n < 0
            ? o
            : t(n < 0 ? i - e : i + e);
        };
  },
  su = function (e) {
    return function (t, r) {
      return ho(bl(e))(t, r.direction);
    };
  },
  Tn = function (e, t, r, i) {
    return r.split(",").forEach(function (n) {
      return e(t, n, i);
    });
  },
  De = function (e, t, r, i, n) {
    return e.addEventListener(t, r, { passive: !i, capture: !!n });
  },
  ke = function (e, t, r, i) {
    return e.removeEventListener(t, r, !!i);
  },
  wn = function (e, t, r) {
    ((r = r && r.wheelHandler), r && (e(t, "wheel", r), e(t, "touchmove", r)));
  },
  Yo = {
    startColor: "green",
    endColor: "red",
    indent: 0,
    fontSize: "16px",
    fontWeight: "normal",
  },
  Sn = { toggleActions: "play", anticipatePin: 0 },
  Qn = { top: 0, left: 0, center: 0.5, bottom: 1, right: 1 },
  In = function (e, t) {
    if (gt(e)) {
      var r = e.indexOf("="),
        i = ~r ? +(e.charAt(r - 1) + 1) * parseFloat(e.substr(r + 1)) : 0;
      (~r && (e.indexOf("%") > r && (i *= t / 100), (e = e.substr(0, r - 1))),
        (e =
          i +
          (e in Qn
            ? Qn[e] * t
            : ~e.indexOf("%")
              ? (parseFloat(e) * t) / 100
              : parseFloat(e) || 0)));
    }
    return e;
  },
  An = function (e, t, r, i, n, s, o, l) {
    var c = n.startColor,
      u = n.endColor,
      h = n.fontSize,
      d = n.indent,
      f = n.fontWeight,
      _ = le.createElement("div"),
      p = Zr(r) || Ar(r, "pinType") === "fixed",
      g = e.indexOf("scroller") !== -1,
      v = p ? ne : r,
      b = e.indexOf("start") !== -1,
      x = b ? c : u,
      y =
        "border-color:" +
        x +
        ";font-size:" +
        h +
        ";color:" +
        x +
        ";font-weight:" +
        f +
        ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
    return (
      (y += "position:" + ((g || l) && p ? "fixed;" : "absolute;")),
      (g || l || !p) &&
        (y += (i === Pe ? uo : fo) + ":" + (s + parseFloat(d)) + "px;"),
      o &&
        (y +=
          "box-sizing:border-box;text-align:left;width:" +
          o.offsetWidth +
          "px;"),
      (_._isStart = b),
      _.setAttribute("class", "gsap-marker-" + e + (t ? " marker-" + t : "")),
      (_.style.cssText = y),
      (_.innerText = t || t === 0 ? e + "-" + t : e),
      v.children[0] ? v.insertBefore(_, v.children[0]) : v.appendChild(_),
      (_._offset = _["offset" + i.op.d2]),
      zn(_, 0, i, b),
      _
    );
  },
  zn = function (e, t, r, i) {
    var n = { display: "block" },
      s = r[i ? "os2" : "p2"],
      o = r[i ? "p2" : "os2"];
    ((e._isFlipped = i),
      (n[r.a + "Percent"] = i ? -100 : 0),
      (n[r.a] = i ? "1px" : 0),
      (n["border" + s + Ai] = 1),
      (n["border" + o + Ai] = 0),
      (n[r.p] = t + "px"),
      D.set(e, n));
  },
  X = [],
  Ys = {},
  ln,
  Uo = function () {
    return Ue() - kt > 34 && (ln || (ln = requestAnimationFrame(ar)));
  },
  li = function () {
    (!Je || !Je.isPressed || Je.startX > ne.clientWidth) &&
      (j.cache++,
      Je ? ln || (ln = requestAnimationFrame(ar)) : ar(),
      kt || ei("scrollStart"),
      (kt = Ue()));
  },
  ms = function () {
    ((pl = H.innerWidth), (dl = H.innerHeight));
  },
  Bi = function () {
    (j.cache++,
      !Ye &&
        !fl &&
        !le.fullscreenElement &&
        !le.webkitFullscreenElement &&
        (!$s ||
          pl !== H.innerWidth ||
          Math.abs(H.innerHeight - dl) > H.innerHeight * 0.25) &&
        Wn.restart(!0));
  },
  Jr = {},
  ou = [],
  xl = function a() {
    return ke(Y, "scrollEnd", a) || Yr(!0);
  },
  ei = function (e) {
    return (
      (Jr[e] &&
        Jr[e].map(function (t) {
          return t();
        })) ||
      ou
    );
  },
  mt = [],
  Tl = function (e) {
    for (var t = 0; t < mt.length; t += 5)
      (!e || (mt[t + 4] && mt[t + 4].query === e)) &&
        ((mt[t].style.cssText = mt[t + 1]),
        mt[t].getBBox && mt[t].setAttribute("transform", mt[t + 2] || ""),
        (mt[t + 3].uncache = 1));
  },
  _o = function (e, t) {
    var r;
    for (et = 0; et < X.length; et++)
      ((r = X[et]),
        r && (!t || r._ctx === t) && (e ? r.kill(1) : r.revert(!0, !0)));
    ((Hn = !0), t && Tl(t), t || ei("revert"));
  },
  wl = function (e, t) {
    (j.cache++,
      (t || !tt) &&
        j.forEach(function (r) {
          return nt(r) && r.cacheID++ && (r.rec = 0);
        }),
      gt(e) && (H.history.scrollRestoration = lo = e));
  },
  tt,
  Hr = 0,
  Xo,
  au = function () {
    if (Xo !== Hr) {
      var e = (Xo = Hr);
      requestAnimationFrame(function () {
        return e === Hr && Yr(!0);
      });
    }
  },
  Sl = function () {
    (ne.appendChild(vi),
      (co = (!Je && vi.offsetHeight) || H.innerHeight),
      ne.removeChild(vi));
  },
  Vo = function (e) {
    return an(
      ".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end",
    ).forEach(function (t) {
      return (t.style.display = e ? "none" : "block");
    });
  },
  Yr = function (e, t) {
    if (kt && !e && !Hn) {
      De(Y, "scrollEnd", xl);
      return;
    }
    (Sl(),
      (tt = Y.isRefreshing = !0),
      j.forEach(function (i) {
        return nt(i) && ++i.cacheID && (i.rec = i());
      }));
    var r = ei("refreshInit");
    (ul && Y.sort(),
      t || _o(),
      j.forEach(function (i) {
        nt(i) && (i.smooth && (i.target.style.scrollBehavior = "auto"), i(0));
      }),
      X.slice(0).forEach(function (i) {
        return i.refresh();
      }),
      (Hn = !1),
      X.forEach(function (i) {
        if (i._subPinOffset && i.pin) {
          var n = i.vars.horizontal ? "offsetWidth" : "offsetHeight",
            s = i.pin[n];
          (i.revert(!0, 1), i.adjustPinSpacing(i.pin[n] - s), i.refresh());
        }
      }),
      (qs = 1),
      Vo(!0),
      X.forEach(function (i) {
        var n = Ht(i.scroller, i._dir),
          s = i.vars.end === "max" || (i._endClamp && i.end > n),
          o = i._startClamp && i.start >= n;
        (s || o) &&
          i.setPositions(
            o ? n - 1 : i.start,
            s ? Math.max(o ? n : i.start + 1, n) : i.end,
            !0,
          );
      }),
      Vo(!1),
      (qs = 0),
      r.forEach(function (i) {
        return i && i.render && i.render(-1);
      }),
      j.forEach(function (i) {
        nt(i) &&
          (i.smooth &&
            requestAnimationFrame(function () {
              return (i.target.style.scrollBehavior = "smooth");
            }),
          i.rec && i(i.rec));
      }),
      wl(lo, 1),
      Wn.pause(),
      Hr++,
      (tt = 2),
      ar(2),
      X.forEach(function (i) {
        return nt(i.vars.onRefresh) && i.vars.onRefresh(i);
      }),
      (tt = Y.isRefreshing = !1),
      ei("refresh"));
  },
  Us = 0,
  Nn = 1,
  Zi,
  ar = function (e) {
    if (e === 2 || (!tt && !Hn)) {
      ((Y.isUpdating = !0), Zi && Zi.update(0));
      var t = X.length,
        r = Ue(),
        i = r - hs >= 50,
        n = t && X[0].scroll();
      if (
        ((Nn = Us > n ? -1 : 1),
        tt || (Us = n),
        i &&
          (kt && !ts && r - kt > 200 && ((kt = 0), ei("scrollEnd")),
          (zi = hs),
          (hs = r)),
        Nn < 0)
      ) {
        for (et = t; et-- > 0;) X[et] && X[et].update(0, i);
        Nn = 1;
      } else for (et = 0; et < t; et++) X[et] && X[et].update(0, i);
      Y.isUpdating = !1;
    }
    ln = 0;
  },
  Xs = [
    vl,
    yl,
    fo,
    uo,
    Ot + Qi,
    Ot + Wi,
    Ot + Ki,
    Ot + Hi,
    "display",
    "flexShrink",
    "float",
    "zIndex",
    "gridColumnStart",
    "gridColumnEnd",
    "gridRowStart",
    "gridRowEnd",
    "gridArea",
    "justifySelf",
    "alignSelf",
    "placeSelf",
    "order",
  ],
  Fn = Xs.concat([
    Gr,
    Wr,
    "boxSizing",
    "max" + Ai,
    "max" + po,
    "position",
    Ot,
    we,
    we + Ki,
    we + Wi,
    we + Qi,
    we + Hi,
  ]),
  lu = function (e, t, r) {
    yi(r);
    var i = e._gsap;
    if (i.spacerIsNative) yi(i.spacerState);
    else if (e._gsap.swappedIn) {
      var n = t.parentNode;
      n && (n.insertBefore(e, t), n.removeChild(t));
    }
    e._gsap.swappedIn = !1;
  },
  gs = function (e, t, r, i) {
    if (!e._gsap.swappedIn) {
      for (var n = Xs.length, s = t.style, o = e.style, l; n--;)
        ((l = Xs[n]), (s[l] = r[l]));
      ((s.position = r.position === "absolute" ? "absolute" : "relative"),
        r.display === "inline" && (s.display = "inline-block"),
        (o[fo] = o[uo] = "auto"),
        (s.flexBasis = r.flexBasis || "auto"),
        (s.overflow = "visible"),
        (s.boxSizing = "border-box"),
        (s[Gr] = Kn(e, it) + Oe),
        (s[Wr] = Kn(e, Pe) + Oe),
        (s[we] = o[Ot] = o[yl] = o[vl] = "0"),
        yi(i),
        (o[Gr] = o["max" + Ai] = r[Gr]),
        (o[Wr] = o["max" + po] = r[Wr]),
        (o[we] = r[we]),
        e.parentNode !== t &&
          (e.parentNode.insertBefore(t, e), t.appendChild(e)),
        (e._gsap.swappedIn = !0));
    }
  },
  cu = /([A-Z])/g,
  yi = function (e) {
    if (e) {
      var t = e.t.style,
        r = e.length,
        i = 0,
        n,
        s;
      for ((e.t._gsap || D.core.getCache(e.t)).uncache = 1; i < r; i += 2)
        ((s = e[i + 1]),
          (n = e[i]),
          s
            ? (t[n] = s)
            : t[n] && t.removeProperty(n.replace(cu, "-$1").toLowerCase()));
    }
  },
  On = function (e) {
    for (var t = Fn.length, r = e.style, i = [], n = 0; n < t; n++)
      i.push(Fn[n], r[Fn[n]]);
    return ((i.t = e), i);
  },
  uu = function (e, t, r) {
    for (var i = [], n = e.length, s = r ? 8 : 0, o; s < n; s += 2)
      ((o = e[s]), i.push(o, o in t ? t[o] : e[s + 1]));
    return ((i.t = e.t), i);
  },
  $n = { left: 0, top: 0 },
  jo = function (e, t, r, i, n, s, o, l, c, u, h, d, f, _) {
    (nt(e) && (e = e(l)),
      gt(e) &&
        e.substr(0, 3) === "max" &&
        (e = d + (e.charAt(4) === "=" ? In("0" + e.substr(3), r) : 0)));
    var p = f ? f.time() : 0,
      g,
      v,
      b;
    if ((f && f.seek(0), isNaN(e) || (e = +e), $i(e)))
      (f &&
        (e = D.utils.mapRange(
          f.scrollTrigger.start,
          f.scrollTrigger.end,
          0,
          d,
          e,
        )),
        o && zn(o, r, i, !0));
    else {
      nt(t) && (t = t(l));
      var x = (e || "0").split(" "),
        y,
        w,
        A,
        S;
      ((b = at(t, l) || ne),
        (y = sr(b) || {}),
        (!y || (!y.left && !y.top)) &&
          Pt(b).display === "none" &&
          ((S = b.style.display),
          (b.style.display = "block"),
          (y = sr(b)),
          S ? (b.style.display = S) : b.style.removeProperty("display")),
        (w = In(x[0], y[i.d])),
        (A = In(x[1] || "0", r)),
        (e = y[i.p] - c[i.p] - u + w + n - A),
        o && zn(o, A, i, r - A < 20 || (o._isStart && A > 20)),
        (r -= r - A));
    }
    if ((_ && ((l[_] = e || -0.001), e < 0 && (e = 0)), s)) {
      var E = e + r,
        O = s._isStart;
      ((g = "scroll" + i.d2),
        zn(
          s,
          E,
          i,
          (O && E > 20) ||
            (!O && (h ? Math.max(ne[g], Bt[g]) : s.parentNode[g]) <= E + 1),
        ),
        h &&
          ((c = sr(o)),
          h && (s.style[i.op.p] = c[i.op.p] - i.op.m - s._offset + Oe)));
    }
    return (
      f &&
        b &&
        ((g = sr(b)),
        f.seek(d),
        (v = sr(b)),
        (f._caScrollDist = g[i.p] - v[i.p]),
        (e = (e / f._caScrollDist) * d)),
      f && f.seek(p),
      f ? e : Math.round(e)
    );
  },
  fu = /(webkit|moz|length|cssText|inset)/i,
  Go = function (e, t, r, i) {
    if (e.parentNode !== t) {
      var n = e.style,
        s,
        o;
      if (t === ne) {
        ((e._stOrig = n.cssText), (o = Pt(e)));
        for (s in o)
          !+s &&
            !fu.test(s) &&
            o[s] &&
            typeof n[s] == "string" &&
            s !== "0" &&
            (n[s] = o[s]);
        ((n.top = r), (n.left = i));
      } else n.cssText = e._stOrig;
      ((D.core.getCache(e).uncache = 1), t.appendChild(e));
    }
  },
  Al = function (e, t, r) {
    var i = t,
      n = i;
    return function (s) {
      var o = Math.round(e());
      return (
        o !== i &&
          o !== n &&
          Math.abs(o - i) > 3 &&
          Math.abs(o - n) > 3 &&
          ((s = o), r && r()),
        (n = i),
        (i = s),
        s
      );
    };
  },
  Pn = function (e, t, r) {
    var i = {};
    ((i[t.p] = "+=" + r), D.set(e, i));
  },
  Wo = function (e, t) {
    var r = Cr(e, t),
      i = "_scroll" + t.p2,
      n = function s(o, l, c, u, h) {
        var d = s.tween,
          f = l.onComplete,
          _ = {};
        c = c || r();
        var p = Al(r, c, function () {
          (d.kill(), (s.tween = 0));
        });
        return (
          (h = (u && h) || 0),
          (u = u || o - c),
          d && d.kill(),
          (l[i] = o),
          (l.inherit = !1),
          (l.modifiers = _),
          (_[i] = function () {
            return p(c + u * d.ratio + h * d.ratio * d.ratio);
          }),
          (l.onUpdate = function () {
            (j.cache++, s.tween && ar());
          }),
          (l.onComplete = function () {
            ((s.tween = 0), f && f.call(d));
          }),
          (d = s.tween = D.to(e, l)),
          d
        );
      };
    return (
      (e[i] = r),
      (r.wheelHandler = function () {
        return n.tween && n.tween.kill() && (n.tween = 0);
      }),
      De(e, "wheel", r.wheelHandler),
      Y.isTouch && De(e, "touchmove", r.wheelHandler),
      n
    );
  },
  Y = (function () {
    function a(t, r) {
      (ci ||
        a.register(D) ||
        console.warn("Please gsap.registerPlugin(ScrollTrigger)"),
        Bs(this),
        this.init(t, r));
    }
    var e = a.prototype;
    return (
      (e.init = function (r, i) {
        if (
          ((this.progress = this.start = 0),
          this.vars && this.kill(!0, !0),
          !Ni)
        ) {
          this.update = this.refresh = this.kill = jt;
          return;
        }
        r = qo(gt(r) || $i(r) || r.nodeType ? { trigger: r } : r, Sn);
        var n = r,
          s = n.onUpdate,
          o = n.toggleClass,
          l = n.id,
          c = n.onToggle,
          u = n.onRefresh,
          h = n.scrub,
          d = n.trigger,
          f = n.pin,
          _ = n.pinSpacing,
          p = n.invalidateOnRefresh,
          g = n.anticipatePin,
          v = n.onScrubComplete,
          b = n.onSnapComplete,
          x = n.once,
          y = n.snap,
          w = n.pinReparent,
          A = n.pinSpacer,
          S = n.containerAnimation,
          E = n.fastScrollEnd,
          O = n.preventOverlaps,
          P =
            r.horizontal || (r.containerAnimation && r.horizontal !== !1)
              ? it
              : Pe,
          N = !h && h !== 0,
          C = at(r.scroller || H),
          U = D.core.getCache(C),
          M = Zr(C),
          L =
            ("pinType" in r
              ? r.pinType
              : Ar(C, "pinType") || (M && "fixed")) === "fixed",
          F = [r.onEnter, r.onLeave, r.onEnterBack, r.onLeaveBack],
          I = N && r.toggleActions.split(" "),
          G = "markers" in r ? r.markers : Sn.markers,
          J = M ? 0 : parseFloat(Pt(C)["border" + P.p2 + Ai]) || 0,
          m = this,
          ie =
            r.onRefreshInit &&
            function () {
              return r.onRefreshInit(m);
            },
          Ge = tu(C, M, P),
          Mt = ru(C, M),
          fe = 0,
          Le = 0,
          We = 0,
          be = Cr(C, P),
          He,
          Fe,
          fr,
          Ke,
          Rt,
          Q,
          he,
          ot,
          pt,
          T,
          ht,
          er,
          dr,
          xe,
          pr,
          Dr,
          ri,
          Ee,
          hr,
          _e,
          Lt,
          St,
          tr,
          Oi,
          Te,
          pn,
          _r,
          ii,
          ni,
          mr,
          Mr,
          V,
          Rr,
          It,
          zt,
          Nt,
          Lr,
          si,
          rr;
        if (
          ((m._startClamp = m._endClamp = !1),
          (m._dir = P),
          (g *= 45),
          (m.scroller = C),
          (m.scroll = S ? S.time.bind(S) : be),
          (Ke = be()),
          (m.vars = r),
          (i = i || r.animation),
          "refreshPriority" in r &&
            ((ul = 1), r.refreshPriority === -9999 && (Zi = m)),
          (U.tweenScroll = U.tweenScroll || {
            top: Wo(C, Pe),
            left: Wo(C, it),
          }),
          (m.tweenTo = He = U.tweenScroll[P.p]),
          (m.scrubDuration = function (k) {
            ((Rr = $i(k) && k),
              Rr
                ? V
                  ? V.duration(k)
                  : (V = D.to(i, {
                      ease: "expo",
                      totalProgress: "+=0",
                      inherit: !1,
                      duration: Rr,
                      paused: !0,
                      onComplete: function () {
                        return v && v(m);
                      },
                    }))
                : (V && V.progress(1).kill(), (V = 0)));
          }),
          i &&
            ((i.vars.lazy = !1),
            (i._initted && !m.isReverted) ||
              (i.vars.immediateRender !== !1 &&
                r.immediateRender !== !1 &&
                i.duration() &&
                i.render(0, !0, !0)),
            (m.animation = i.pause()),
            (i.scrollTrigger = m),
            m.scrubDuration(h),
            (mr = 0),
            l || (l = i.vars.id)),
          y &&
            ((!Br(y) || y.push) && (y = { snapTo: y }),
            "scrollBehavior" in ne.style &&
              D.set(M ? [ne, Bt] : C, { scrollBehavior: "auto" }),
            j.forEach(function (k) {
              return (
                nt(k) &&
                k.target === (M ? le.scrollingElement || Bt : C) &&
                (k.smooth = !1)
              );
            }),
            (fr = nt(y.snapTo)
              ? y.snapTo
              : y.snapTo === "labels"
                ? nu(i)
                : y.snapTo === "labelsDirectional"
                  ? su(i)
                  : y.directional !== !1
                    ? function (k, q) {
                        return ho(y.snapTo)(
                          k,
                          Ue() - Le < 500 ? 0 : q.direction,
                        );
                      }
                    : D.utils.snap(y.snapTo)),
            (It = y.duration || { min: 0.1, max: 2 }),
            (It = Br(It) ? Gi(It.min, It.max) : Gi(It, It)),
            (zt = D.delayedCall(y.delay || Rr / 2 || 0.1, function () {
              var k = be(),
                q = Ue() - Le < 500,
                R = He.tween;
              if (
                (q || Math.abs(m.getVelocity()) < 10) &&
                !R &&
                !ts &&
                fe !== k
              ) {
                var $ = (k - Q) / xe,
                  Ce = i && !N ? i.totalProgress() : $,
                  W = q ? 0 : ((Ce - Mr) / (Ue() - zi)) * 1e3 || 0,
                  me = D.utils.clamp(-$, 1 - $, (ai(W / 2) * W) / 0.185),
                  $e = $ + (y.inertia === !1 ? 0 : me),
                  de,
                  se,
                  ee = y,
                  Ft = ee.onStart,
                  ae = ee.onInterrupt,
                  _t = ee.onComplete;
                if (
                  ((de = fr($e, m)),
                  $i(de) || (de = $e),
                  (se = Math.round(Q + de * xe)),
                  k <= he && k >= Q && se !== k)
                ) {
                  if (R && !R._initted && R.data <= ai(se - k)) return;
                  (y.inertia === !1 && (me = de - $),
                    He(
                      se,
                      {
                        duration: It(
                          ai(
                            (Math.max(ai($e - Ce), ai(de - Ce)) * 0.185) /
                              W /
                              0.05 || 0,
                          ),
                        ),
                        ease: y.ease || "power3",
                        data: ai(se - k),
                        onInterrupt: function () {
                          return zt.restart(!0) && ae && ae(m);
                        },
                        onComplete: function () {
                          (m.update(),
                            (fe = be()),
                            i &&
                              (V
                                ? V.resetTo(
                                    "totalProgress",
                                    de,
                                    i._tTime / i._tDur,
                                  )
                                : i.progress(de)),
                            (mr = Mr =
                              i && !N ? i.totalProgress() : m.progress),
                            b && b(m),
                            _t && _t(m));
                        },
                      },
                      k,
                      me * xe,
                      se - k - me * xe,
                    ),
                    Ft && Ft(m, He.tween));
                }
              } else m.isActive && fe !== k && zt.restart(!0);
            }).pause())),
          l && (Ys[l] = m),
          (d = m.trigger = at(d || (f !== !0 && f))),
          (rr = d && d._gsap && d._gsap.stRevert),
          rr && (rr = rr(m)),
          (f = f === !0 ? d : at(f)),
          gt(o) && (o = { targets: d, className: o }),
          f &&
            (_ === !1 ||
              _ === Ot ||
              (_ =
                !_ &&
                f.parentNode &&
                f.parentNode.style &&
                Pt(f.parentNode).display === "flex"
                  ? !1
                  : we),
            (m.pin = f),
            (Fe = D.core.getCache(f)),
            Fe.spacer
              ? (pr = Fe.pinState)
              : (A &&
                  ((A = at(A)),
                  A && !A.nodeType && (A = A.current || A.nativeElement),
                  (Fe.spacerIsNative = !!A),
                  A && (Fe.spacerState = On(A))),
                (Fe.spacer = Ee = A || le.createElement("div")),
                Ee.classList.add("pin-spacer"),
                l && Ee.classList.add("pin-spacer-" + l),
                (Fe.pinState = pr = On(f))),
            r.force3D !== !1 && D.set(f, { force3D: !0 }),
            (m.spacer = Ee = Fe.spacer),
            (ni = Pt(f)),
            (Oi = ni[_ + P.os2]),
            (_e = D.getProperty(f)),
            (Lt = D.quickSetter(f, P.a, Oe)),
            gs(f, Ee, ni),
            (ri = On(f))),
          G)
        ) {
          ((er = Br(G) ? qo(G, Yo) : Yo),
            (T = An("scroller-start", l, C, P, er, 0)),
            (ht = An("scroller-end", l, C, P, er, 0, T)),
            (hr = T["offset" + P.op.d2]));
          var Pi = at(Ar(C, "content") || C);
          ((ot = this.markerStart = An("start", l, Pi, P, er, hr, 0, S)),
            (pt = this.markerEnd = An("end", l, Pi, P, er, hr, 0, S)),
            S && (si = D.quickSetter([ot, pt], P.a, Oe)),
            !L &&
              !(Zt.length && Ar(C, "fixedMarkers") === !0) &&
              (iu(M ? ne : C),
              D.set([T, ht], { force3D: !0 }),
              (pn = D.quickSetter(T, P.a, Oe)),
              (ii = D.quickSetter(ht, P.a, Oe))));
        }
        if (S) {
          var B = S.vars.onUpdate,
            z = S.vars.onUpdateParams;
          S.eventCallback("onUpdate", function () {
            (m.update(0, 0, 1), B && B.apply(S, z || []));
          });
        }
        if (
          ((m.previous = function () {
            return X[X.indexOf(m) - 1];
          }),
          (m.next = function () {
            return X[X.indexOf(m) + 1];
          }),
          (m.revert = function (k, q) {
            if (!q) return m.kill(!0);
            var R = k !== !1 || !m.enabled,
              $ = Ye;
            R !== m.isReverted &&
              (R &&
                ((Nt = Math.max(be(), m.scroll.rec || 0)),
                (We = m.progress),
                (Lr = i && i.progress())),
              ot &&
                [ot, pt, T, ht].forEach(function (Ce) {
                  return (Ce.style.display = R ? "none" : "block");
                }),
              R && ((Ye = m), m.update(R)),
              f &&
                (!w || !m.isActive) &&
                (R ? lu(f, Ee, pr) : gs(f, Ee, Pt(f), Te)),
              R || m.update(R),
              (Ye = $),
              (m.isReverted = R));
          }),
          (m.refresh = function (k, q, R, $) {
            if (!((Ye || !m.enabled) && !q)) {
              if (f && k && kt) {
                De(a, "scrollEnd", xl);
                return;
              }
              (!tt && ie && ie(m),
                (Ye = m),
                He.tween && !R && (He.tween.kill(), (He.tween = 0)),
                V && V.pause(),
                p && i && i.revert({ kill: !1 }).invalidate(),
                m.isReverted || m.revert(!0, !0),
                (m._subPinOffset = !1));
              var Ce = Ge(),
                W = Mt(),
                me = S ? S.duration() : Ht(C, P),
                $e = xe <= 0.01,
                de = 0,
                se = $ || 0,
                ee = Br(R) ? R.end : r.end,
                Ft = r.endTrigger || d,
                ae = Br(R)
                  ? R.start
                  : r.start || (r.start === 0 || !d ? 0 : f ? "0 0" : "0 100%"),
                _t = (m.pinnedContainer =
                  r.pinnedContainer && at(r.pinnedContainer, m)),
                qt = (d && Math.max(0, X.indexOf(m))) || 0,
                Ie = qt,
                ze,
                Be,
                Ir,
                hn,
                qe,
                Ae,
                Yt,
                rs,
                mo,
                Ei,
                Ut,
                Ci,
                _n;
              for (
                G &&
                Br(R) &&
                ((Ci = D.getProperty(T, P.p)), (_n = D.getProperty(ht, P.p)));
                Ie--;
              )
                ((Ae = X[Ie]),
                  Ae.end || Ae.refresh(0, 1) || (Ye = m),
                  (Yt = Ae.pin),
                  Yt &&
                    (Yt === d || Yt === f || Yt === _t) &&
                    !Ae.isReverted &&
                    (Ei || (Ei = []), Ei.unshift(Ae), Ae.revert(!0, !0)),
                  Ae !== X[Ie] && (qt--, Ie--));
              for (
                nt(ae) && (ae = ae(m)),
                  ae = No(ae, "start", m),
                  Q =
                    jo(
                      ae,
                      d,
                      Ce,
                      P,
                      be(),
                      ot,
                      T,
                      m,
                      W,
                      J,
                      L,
                      me,
                      S,
                      m._startClamp && "_startClamp",
                    ) || (f ? -0.001 : 0),
                  nt(ee) && (ee = ee(m)),
                  gt(ee) &&
                    !ee.indexOf("+=") &&
                    (~ee.indexOf(" ")
                      ? (ee = (gt(ae) ? ae.split(" ")[0] : "") + ee)
                      : ((de = In(ee.substr(2), Ce)),
                        (ee = gt(ae)
                          ? ae
                          : (S
                              ? D.utils.mapRange(
                                  0,
                                  S.duration(),
                                  S.scrollTrigger.start,
                                  S.scrollTrigger.end,
                                  Q,
                                )
                              : Q) + de),
                        (Ft = d))),
                  ee = No(ee, "end", m),
                  he =
                    Math.max(
                      Q,
                      jo(
                        ee || (Ft ? "100% 0" : me),
                        Ft,
                        Ce,
                        P,
                        be() + de,
                        pt,
                        ht,
                        m,
                        W,
                        J,
                        L,
                        me,
                        S,
                        m._endClamp && "_endClamp",
                      ),
                    ) || -0.001,
                  de = 0,
                  Ie = qt;
                Ie--;
              )
                ((Ae = X[Ie]),
                  (Yt = Ae.pin),
                  Yt &&
                    Ae.start - Ae._pinPush <= Q &&
                    !S &&
                    Ae.end > 0 &&
                    ((ze =
                      Ae.end -
                      (m._startClamp ? Math.max(0, Ae.start) : Ae.start)),
                    ((Yt === d && Ae.start - Ae._pinPush < Q) || Yt === _t) &&
                      isNaN(ae) &&
                      (de += ze * (1 - Ae.progress)),
                    Yt === f && (se += ze)));
              if (
                ((Q += de),
                (he += de),
                m._startClamp && (m._startClamp += de),
                m._endClamp &&
                  !tt &&
                  ((m._endClamp = he || -0.001), (he = Math.min(he, Ht(C, P)))),
                (xe = he - Q || ((Q -= 0.01) && 0.001)),
                $e && (We = D.utils.clamp(0, 1, D.utils.normalize(Q, he, Nt))),
                (m._pinPush = se),
                ot &&
                  de &&
                  ((ze = {}),
                  (ze[P.a] = "+=" + de),
                  _t && (ze[P.p] = "-=" + be()),
                  D.set([ot, pt], ze)),
                f && !(qs && m.end >= Ht(C, P)))
              )
                ((ze = Pt(f)),
                  (hn = P === Pe),
                  (Ir = be()),
                  (St = parseFloat(_e(P.a)) + se),
                  !me &&
                    he > 1 &&
                    ((Ut = (M ? le.scrollingElement || Bt : C).style),
                    (Ut = {
                      style: Ut,
                      value: Ut["overflow" + P.a.toUpperCase()],
                    }),
                    M &&
                      Pt(ne)["overflow" + P.a.toUpperCase()] !== "scroll" &&
                      (Ut.style["overflow" + P.a.toUpperCase()] = "scroll")),
                  gs(f, Ee, ze),
                  (ri = On(f)),
                  (Be = sr(f, !0)),
                  (rs = L && Cr(C, hn ? it : Pe)()),
                  _
                    ? ((Te = [_ + P.os2, xe + se + Oe]),
                      (Te.t = Ee),
                      (Ie = _ === we ? Kn(f, P) + xe + se : 0),
                      Ie &&
                        (Te.push(P.d, Ie + Oe),
                        Ee.style.flexBasis !== "auto" &&
                          (Ee.style.flexBasis = Ie + Oe)),
                      yi(Te),
                      _t &&
                        X.forEach(function (ki) {
                          ki.pin === _t &&
                            ki.vars.pinSpacing !== !1 &&
                            (ki._subPinOffset = !0);
                        }),
                      L && be(Nt))
                    : ((Ie = Kn(f, P)),
                      Ie &&
                        Ee.style.flexBasis !== "auto" &&
                        (Ee.style.flexBasis = Ie + Oe)),
                  L &&
                    ((qe = {
                      top: Be.top + (hn ? Ir - Q : rs) + Oe,
                      left: Be.left + (hn ? rs : Ir - Q) + Oe,
                      boxSizing: "border-box",
                      position: "fixed",
                    }),
                    (qe[Gr] = qe["max" + Ai] = Math.ceil(Be.width) + Oe),
                    (qe[Wr] = qe["max" + po] = Math.ceil(Be.height) + Oe),
                    (qe[Ot] =
                      qe[Ot + Ki] =
                      qe[Ot + Wi] =
                      qe[Ot + Qi] =
                      qe[Ot + Hi] =
                        "0"),
                    (qe[we] = ze[we]),
                    (qe[we + Ki] = ze[we + Ki]),
                    (qe[we + Wi] = ze[we + Wi]),
                    (qe[we + Qi] = ze[we + Qi]),
                    (qe[we + Hi] = ze[we + Hi]),
                    (Dr = uu(pr, qe, w)),
                    tt && be(0)),
                  i
                    ? ((mo = i._initted),
                      ds(1),
                      i.render(i.duration(), !0, !0),
                      (tr = _e(P.a) - St + xe + se),
                      (_r = Math.abs(xe - tr) > 1),
                      L && _r && Dr.splice(Dr.length - 2, 2),
                      i.render(0, !0, !0),
                      mo || i.invalidate(!0),
                      i.parent || i.totalTime(i.totalTime()),
                      ds(0))
                    : (tr = xe),
                  Ut &&
                    (Ut.value
                      ? (Ut.style["overflow" + P.a.toUpperCase()] = Ut.value)
                      : Ut.style.removeProperty("overflow-" + P.a)));
              else if (d && be() && !S)
                for (Be = d.parentNode; Be && Be !== ne;)
                  (Be._pinOffset &&
                    ((Q -= Be._pinOffset), (he -= Be._pinOffset)),
                    (Be = Be.parentNode));
              (Ei &&
                Ei.forEach(function (ki) {
                  return ki.revert(!1, !0);
                }),
                (m.start = Q),
                (m.end = he),
                (Ke = Rt = tt ? Nt : be()),
                !S && !tt && (Ke < Nt && be(Nt), (m.scroll.rec = 0)),
                m.revert(!1, !0),
                (Le = Ue()),
                zt && ((fe = -1), zt.restart(!0)),
                (Ye = 0),
                i &&
                  N &&
                  (i._initted || Lr) &&
                  i.progress() !== Lr &&
                  i.progress(Lr || 0, !0).render(i.time(), !0, !0),
                ($e || We !== m.progress || S || p) &&
                  (i &&
                    !N &&
                    i.totalProgress(
                      S && Q < -0.001 && !We ? D.utils.normalize(Q, he, 0) : We,
                      !0,
                    ),
                  (m.progress = $e || (Ke - Q) / xe === We ? 0 : We)),
                f && _ && (Ee._pinOffset = Math.round(m.progress * tr)),
                V && V.invalidate(),
                isNaN(Ci) ||
                  ((Ci -= D.getProperty(T, P.p)),
                  (_n -= D.getProperty(ht, P.p)),
                  Pn(T, P, Ci),
                  Pn(ot, P, Ci - ($ || 0)),
                  Pn(ht, P, _n),
                  Pn(pt, P, _n - ($ || 0))),
                $e && !tt && m.update(),
                u && !tt && !dr && ((dr = !0), u(m), (dr = !1)));
            }
          }),
          (m.getVelocity = function () {
            return ((be() - Rt) / (Ue() - zi)) * 1e3 || 0;
          }),
          (m.endAnimation = function () {
            (Ri(m.callbackAnimation),
              i &&
                (V
                  ? V.progress(1)
                  : i.paused()
                    ? N || Ri(i, m.direction < 0, 1)
                    : Ri(i, i.reversed())));
          }),
          (m.labelToScroll = function (k) {
            return (
              (i &&
                i.labels &&
                (Q || m.refresh() || Q) + (i.labels[k] / i.duration()) * xe) ||
              0
            );
          }),
          (m.getTrailing = function (k) {
            var q = X.indexOf(m),
              R = m.direction > 0 ? X.slice(0, q).reverse() : X.slice(q + 1);
            return (
              gt(k)
                ? R.filter(function ($) {
                    return $.vars.preventOverlaps === k;
                  })
                : R
            ).filter(function ($) {
              return m.direction > 0 ? $.end <= Q : $.start >= he;
            });
          }),
          (m.update = function (k, q, R) {
            if (!(S && !R && !k)) {
              var $ = tt === !0 ? Nt : m.scroll(),
                Ce = k ? 0 : ($ - Q) / xe,
                W = Ce < 0 ? 0 : Ce > 1 ? 1 : Ce || 0,
                me = m.progress,
                $e,
                de,
                se,
                ee,
                Ft,
                ae,
                _t,
                qt;
              if (
                (q &&
                  ((Rt = Ke),
                  (Ke = S ? be() : $),
                  y && ((Mr = mr), (mr = i && !N ? i.totalProgress() : W))),
                g &&
                  f &&
                  !Ye &&
                  !bn &&
                  kt &&
                  (!W && Q < $ + (($ - Rt) / (Ue() - zi)) * g
                    ? (W = 1e-4)
                    : W === 1 &&
                      he > $ + (($ - Rt) / (Ue() - zi)) * g &&
                      (W = 0.9999)),
                W !== me && m.enabled)
              ) {
                if (
                  (($e = m.isActive = !!W && W < 1),
                  (de = !!me && me < 1),
                  (ae = $e !== de),
                  (Ft = ae || !!W != !!me),
                  (m.direction = W > me ? 1 : -1),
                  (m.progress = W),
                  Ft &&
                    !Ye &&
                    ((se = W && !me ? 0 : W === 1 ? 1 : me === 1 ? 2 : 3),
                    N &&
                      ((ee =
                        (!ae && I[se + 1] !== "none" && I[se + 1]) || I[se]),
                      (qt =
                        i &&
                        (ee === "complete" || ee === "reset" || ee in i)))),
                  O &&
                    (ae || qt) &&
                    (qt || h || !i) &&
                    (nt(O)
                      ? O(m)
                      : m.getTrailing(O).forEach(function (Ir) {
                          return Ir.endAnimation();
                        })),
                  N ||
                    (V && !Ye && !bn
                      ? (V._dp._time - V._start !== V._time &&
                          V.render(V._dp._time - V._start),
                        V.resetTo
                          ? V.resetTo("totalProgress", W, i._tTime / i._tDur)
                          : ((V.vars.totalProgress = W),
                            V.invalidate().restart()))
                      : i && i.totalProgress(W, !!(Ye && (Le || k)))),
                  f)
                ) {
                  if ((k && _ && (Ee.style[_ + P.os2] = Oi), !L))
                    Lt(Fi(St + tr * W));
                  else if (Ft) {
                    if (
                      ((_t = !k && W > me && he + 1 > $ && $ + 1 >= Ht(C, P)),
                      w)
                    )
                      if (!k && ($e || _t)) {
                        var Ie = sr(f, !0),
                          ze = $ - Q;
                        Go(
                          f,
                          ne,
                          Ie.top + (P === Pe ? ze : 0) + Oe,
                          Ie.left + (P === Pe ? 0 : ze) + Oe,
                        );
                      } else Go(f, Ee);
                    (yi($e || _t ? Dr : ri),
                      (_r && W < 1 && $e) ||
                        Lt(St + (W === 1 && !_t ? tr : 0)));
                  }
                }
                (y && !He.tween && !Ye && !bn && zt.restart(!0),
                  o &&
                    (ae || (x && W && (W < 1 || !ps))) &&
                    an(o.targets).forEach(function (Ir) {
                      return Ir.classList[$e || x ? "add" : "remove"](
                        o.className,
                      );
                    }),
                  s && !N && !k && s(m),
                  Ft && !Ye
                    ? (N &&
                        (qt &&
                          (ee === "complete"
                            ? i.pause().totalProgress(1)
                            : ee === "reset"
                              ? i.restart(!0).pause()
                              : ee === "restart"
                                ? i.restart(!0)
                                : i[ee]()),
                        s && s(m)),
                      (ae || !ps) &&
                        (c && ae && _s(m, c),
                        F[se] && _s(m, F[se]),
                        x && (W === 1 ? m.kill(!1, 1) : (F[se] = 0)),
                        ae || ((se = W === 1 ? 1 : 3), F[se] && _s(m, F[se]))),
                      E &&
                        !$e &&
                        Math.abs(m.getVelocity()) > ($i(E) ? E : 2500) &&
                        (Ri(m.callbackAnimation),
                        V
                          ? V.progress(1)
                          : Ri(i, ee === "reverse" ? 1 : !W, 1)))
                    : N && s && !Ye && s(m));
              }
              if (ii) {
                var Be = S ? ($ / S.duration()) * (S._caScrollDist || 0) : $;
                (pn(Be + (T._isFlipped ? 1 : 0)), ii(Be));
              }
              si && si((-$ / S.duration()) * (S._caScrollDist || 0));
            }
          }),
          (m.enable = function (k, q) {
            m.enabled ||
              ((m.enabled = !0),
              De(C, "resize", Bi),
              M || De(C, "scroll", li),
              ie && De(a, "refreshInit", ie),
              k !== !1 && ((m.progress = We = 0), (Ke = Rt = fe = be())),
              q !== !1 && m.refresh());
          }),
          (m.getTween = function (k) {
            return k && He ? He.tween : V;
          }),
          (m.setPositions = function (k, q, R, $) {
            if (S) {
              var Ce = S.scrollTrigger,
                W = S.duration(),
                me = Ce.end - Ce.start;
              ((k = Ce.start + (me * k) / W), (q = Ce.start + (me * q) / W));
            }
            (m.refresh(
              !1,
              !1,
              {
                start: Fo(k, R && !!m._startClamp),
                end: Fo(q, R && !!m._endClamp),
              },
              $,
            ),
              m.update());
          }),
          (m.adjustPinSpacing = function (k) {
            if (Te && k) {
              var q = Te.indexOf(P.d) + 1;
              ((Te[q] = parseFloat(Te[q]) + k + Oe),
                (Te[1] = parseFloat(Te[1]) + k + Oe),
                yi(Te));
            }
          }),
          (m.disable = function (k, q) {
            if (
              m.enabled &&
              (k !== !1 && m.revert(!0, !0),
              (m.enabled = m.isActive = !1),
              q || (V && V.pause()),
              (Nt = 0),
              Fe && (Fe.uncache = 1),
              ie && ke(a, "refreshInit", ie),
              zt && (zt.pause(), He.tween && He.tween.kill() && (He.tween = 0)),
              !M)
            ) {
              for (var R = X.length; R--;)
                if (X[R].scroller === C && X[R] !== m) return;
              (ke(C, "resize", Bi), M || ke(C, "scroll", li));
            }
          }),
          (m.kill = function (k, q) {
            (m.disable(k, q), V && !q && V.kill(), l && delete Ys[l]);
            var R = X.indexOf(m);
            (R >= 0 && X.splice(R, 1),
              R === et && Nn > 0 && et--,
              (R = 0),
              X.forEach(function ($) {
                return $.scroller === m.scroller && (R = 1);
              }),
              R || tt || (m.scroll.rec = 0),
              i &&
                ((i.scrollTrigger = null),
                k && i.revert({ kill: !1 }),
                q || i.kill()),
              ot &&
                [ot, pt, T, ht].forEach(function ($) {
                  return $.parentNode && $.parentNode.removeChild($);
                }),
              Zi === m && (Zi = 0),
              f &&
                (Fe && (Fe.uncache = 1),
                (R = 0),
                X.forEach(function ($) {
                  return $.pin === f && R++;
                }),
                R || (Fe.spacer = 0)),
              r.onKill && r.onKill(m));
          }),
          X.push(m),
          m.enable(!1, !1),
          rr && rr(m),
          i && i.add && !xe)
        ) {
          var Z = m.update;
          ((m.update = function () {
            ((m.update = Z), Q || he || m.refresh());
          }),
            D.delayedCall(0.01, m.update),
            (xe = 0.01),
            (Q = he = 0));
        } else m.refresh();
        f && au();
      }),
      (a.register = function (r) {
        return (
          ci ||
            ((D = r || _l()), hl() && window.document && a.enable(), (ci = Ni)),
          ci
        );
      }),
      (a.defaults = function (r) {
        if (r) for (var i in r) Sn[i] = r[i];
        return Sn;
      }),
      (a.disable = function (r, i) {
        ((Ni = 0),
          X.forEach(function (s) {
            return s[i ? "kill" : "disable"](r);
          }),
          ke(H, "wheel", li),
          ke(le, "scroll", li),
          clearInterval(yn),
          ke(le, "touchcancel", jt),
          ke(ne, "touchstart", jt),
          Tn(ke, le, "pointerdown,touchstart,mousedown", $o),
          Tn(ke, le, "pointerup,touchend,mouseup", Bo),
          Wn.kill(),
          xn(ke));
        for (var n = 0; n < j.length; n += 3)
          (wn(ke, j[n], j[n + 1]), wn(ke, j[n], j[n + 2]));
      }),
      (a.enable = function () {
        if (
          ((H = window),
          (le = document),
          (Bt = le.documentElement),
          (ne = le.body),
          D &&
            ((an = D.utils.toArray),
            (Gi = D.utils.clamp),
            (Bs = D.core.context || jt),
            (ds = D.core.suppressOverwrites || jt),
            (lo = H.history.scrollRestoration || "auto"),
            (Us = H.pageYOffset),
            D.core.globals("ScrollTrigger", a),
            ne))
        ) {
          ((Ni = 1),
            (vi = document.createElement("div")),
            (vi.style.height = "100vh"),
            (vi.style.position = "absolute"),
            Sl(),
            eu(),
            ye.register(D),
            (a.isTouch = ye.isTouch),
            (gr =
              ye.isTouch &&
              /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent)),
            ($s = ye.isTouch === 1),
            De(H, "wheel", li),
            (cl = [H, le, Bt, ne]),
            D.matchMedia
              ? ((a.matchMedia = function (l) {
                  var c = D.matchMedia(),
                    u;
                  for (u in l) c.add(u, l[u]);
                  return c;
                }),
                D.addEventListener("matchMediaInit", function () {
                  return _o();
                }),
                D.addEventListener("matchMediaRevert", function () {
                  return Tl();
                }),
                D.addEventListener("matchMedia", function () {
                  (Yr(0, 1), ei("matchMedia"));
                }),
                D.matchMedia("(orientation: portrait)", function () {
                  return (ms(), ms);
                }))
              : console.warn("Requires GSAP 3.11.0 or later"),
            ms(),
            De(le, "scroll", li));
          var r = ne.style,
            i = r.borderTopStyle,
            n = D.core.Animation.prototype,
            s,
            o;
          for (
            n.revert ||
              Object.defineProperty(n, "revert", {
                value: function () {
                  return this.time(-0.01, !0);
                },
              }),
              r.borderTopStyle = "solid",
              s = sr(ne),
              Pe.m = Math.round(s.top + Pe.sc()) || 0,
              it.m = Math.round(s.left + it.sc()) || 0,
              i ? (r.borderTopStyle = i) : r.removeProperty("border-top-style"),
              yn = setInterval(Uo, 250),
              D.delayedCall(0.5, function () {
                return (bn = 0);
              }),
              De(le, "touchcancel", jt),
              De(ne, "touchstart", jt),
              Tn(De, le, "pointerdown,touchstart,mousedown", $o),
              Tn(De, le, "pointerup,touchend,mouseup", Bo),
              Fs = D.utils.checkPrefix("transform"),
              Fn.push(Fs),
              ci = Ue(),
              Wn = D.delayedCall(0.2, Yr).pause(),
              ui = [
                le,
                "visibilitychange",
                function () {
                  var l = H.innerWidth,
                    c = H.innerHeight;
                  le.hidden
                    ? ((Io = l), (zo = c))
                    : (Io !== l || zo !== c) && Bi();
                },
                le,
                "DOMContentLoaded",
                Yr,
                H,
                "load",
                Yr,
                H,
                "resize",
                Bi,
              ],
              xn(De),
              X.forEach(function (l) {
                return l.enable(0, 1);
              }),
              o = 0;
            o < j.length;
            o += 3
          )
            (wn(ke, j[o], j[o + 1]), wn(ke, j[o], j[o + 2]));
        }
      }),
      (a.config = function (r) {
        "limitCallbacks" in r && (ps = !!r.limitCallbacks);
        var i = r.syncInterval;
        ((i && clearInterval(yn)) || ((yn = i) && setInterval(Uo, i)),
          "ignoreMobileResize" in r &&
            ($s = a.isTouch === 1 && r.ignoreMobileResize),
          "autoRefreshEvents" in r &&
            (xn(ke) || xn(De, r.autoRefreshEvents || "none"),
            (fl = (r.autoRefreshEvents + "").indexOf("resize") === -1)));
      }),
      (a.scrollerProxy = function (r, i) {
        var n = at(r),
          s = j.indexOf(n),
          o = Zr(n);
        (~s && j.splice(s, o ? 6 : 2),
          i && (o ? Zt.unshift(H, i, ne, i, Bt, i) : Zt.unshift(n, i)));
      }),
      (a.clearMatchMedia = function (r) {
        X.forEach(function (i) {
          return i._ctx && i._ctx.query === r && i._ctx.kill(!0, !0);
        });
      }),
      (a.isInViewport = function (r, i, n) {
        var s = (gt(r) ? at(r) : r).getBoundingClientRect(),
          o = s[n ? Gr : Wr] * i || 0;
        return n
          ? s.right - o > 0 && s.left + o < H.innerWidth
          : s.bottom - o > 0 && s.top + o < H.innerHeight;
      }),
      (a.positionInViewport = function (r, i, n) {
        gt(r) && (r = at(r));
        var s = r.getBoundingClientRect(),
          o = s[n ? Gr : Wr],
          l =
            i == null
              ? o / 2
              : i in Qn
                ? Qn[i] * o
                : ~i.indexOf("%")
                  ? (parseFloat(i) * o) / 100
                  : parseFloat(i) || 0;
        return n ? (s.left + l) / H.innerWidth : (s.top + l) / H.innerHeight;
      }),
      (a.killAll = function (r) {
        if (
          (X.slice(0).forEach(function (n) {
            return n.vars.id !== "ScrollSmoother" && n.kill();
          }),
          r !== !0)
        ) {
          var i = Jr.killAll || [];
          ((Jr = {}),
            i.forEach(function (n) {
              return n();
            }));
        }
      }),
      a
    );
  })();
Y.version = "3.12.5";
Y.saveStyles = function (a) {
  return a
    ? an(a).forEach(function (e) {
        if (e && e.style) {
          var t = mt.indexOf(e);
          (t >= 0 && mt.splice(t, 5),
            mt.push(
              e,
              e.style.cssText,
              e.getBBox && e.getAttribute("transform"),
              D.core.getCache(e),
              Bs(),
            ));
        }
      })
    : mt;
};
Y.revert = function (a, e) {
  return _o(!a, e);
};
Y.create = function (a, e) {
  return new Y(a, e);
};
Y.refresh = function (a) {
  return a ? Bi() : (ci || Y.register()) && Yr(!0);
};
Y.update = function (a) {
  return ++j.cache && ar(a === !0 ? 2 : 0);
};
Y.clearScrollMemory = wl;
Y.maxScroll = function (a, e) {
  return Ht(a, e ? it : Pe);
};
Y.getScrollFunc = function (a, e) {
  return Cr(at(a), e ? it : Pe);
};
Y.getById = function (a) {
  return Ys[a];
};
Y.getAll = function () {
  return X.filter(function (a) {
    return a.vars.id !== "ScrollSmoother";
  });
};
Y.isScrolling = function () {
  return !!kt;
};
Y.snapDirectional = ho;
Y.addEventListener = function (a, e) {
  var t = Jr[a] || (Jr[a] = []);
  ~t.indexOf(e) || t.push(e);
};
Y.removeEventListener = function (a, e) {
  var t = Jr[a],
    r = t && t.indexOf(e);
  r >= 0 && t.splice(r, 1);
};
Y.batch = function (a, e) {
  var t = [],
    r = {},
    i = e.interval || 0.016,
    n = e.batchMax || 1e9,
    s = function (c, u) {
      var h = [],
        d = [],
        f = D.delayedCall(i, function () {
          (u(h, d), (h = []), (d = []));
        }).pause();
      return function (_) {
        (h.length || f.restart(!0),
          h.push(_.trigger),
          d.push(_),
          n <= h.length && f.progress(1));
      };
    },
    o;
  for (o in e)
    r[o] =
      o.substr(0, 2) === "on" && nt(e[o]) && o !== "onRefreshInit"
        ? s(o, e[o])
        : e[o];
  return (
    nt(n) &&
      ((n = n()),
      De(Y, "refresh", function () {
        return (n = e.batchMax());
      })),
    an(a).forEach(function (l) {
      var c = {};
      for (o in r) c[o] = r[o];
      ((c.trigger = l), t.push(Y.create(c)));
    }),
    t
  );
};
var Ho = function (e, t, r, i) {
    return (
      t > i ? e(i) : t < 0 && e(0),
      r > i ? (i - t) / (r - t) : r < 0 ? t / (t - r) : 1
    );
  },
  vs = function a(e, t) {
    (t === !0
      ? e.style.removeProperty("touch-action")
      : (e.style.touchAction =
          t === !0
            ? "auto"
            : t
              ? "pan-" + t + (ye.isTouch ? " pinch-zoom" : "")
              : "none"),
      e === Bt && a(ne, t));
  },
  En = { auto: 1, scroll: 1 },
  du = function (e) {
    var t = e.event,
      r = e.target,
      i = e.axis,
      n = (t.changedTouches ? t.changedTouches[0] : t).target,
      s = n._gsap || D.core.getCache(n),
      o = Ue(),
      l;
    if (!s._isScrollT || o - s._isScrollT > 2e3) {
      for (
        ;
        n &&
        n !== ne &&
        ((n.scrollHeight <= n.clientHeight && n.scrollWidth <= n.clientWidth) ||
          !(En[(l = Pt(n)).overflowY] || En[l.overflowX]));
      )
        n = n.parentNode;
      ((s._isScroll =
        n &&
        n !== r &&
        !Zr(n) &&
        (En[(l = Pt(n)).overflowY] || En[l.overflowX])),
        (s._isScrollT = o));
    }
    (s._isScroll || i === "x") && (t.stopPropagation(), (t._gsapAllow = !0));
  },
  Ol = function (e, t, r, i) {
    return ye.create({
      target: e,
      capture: !0,
      debounce: !1,
      lockAxis: !0,
      type: t,
      onWheel: (i = i && du),
      onPress: i,
      onDrag: i,
      onScroll: i,
      onEnable: function () {
        return r && De(le, ye.eventTypes[0], Qo, !1, !0);
      },
      onDisable: function () {
        return ke(le, ye.eventTypes[0], Qo, !0);
      },
    });
  },
  pu = /(input|label|select|textarea)/i,
  Ko,
  Qo = function (e) {
    var t = pu.test(e.target.tagName);
    (t || Ko) && ((e._gsapAllow = !0), (Ko = t));
  },
  hu = function (e) {
    (Br(e) || (e = {}),
      (e.preventDefault = e.isNormalizer = e.allowClicks = !0),
      e.type || (e.type = "wheel,touch"),
      (e.debounce = !!e.debounce),
      (e.id = e.id || "normalizer"));
    var t = e,
      r = t.normalizeScrollX,
      i = t.momentum,
      n = t.allowNestedScroll,
      s = t.onRelease,
      o,
      l,
      c = at(e.target) || Bt,
      u = D.core.globals().ScrollSmoother,
      h = u && u.get(),
      d =
        gr &&
        ((e.content && at(e.content)) ||
          (h && e.content !== !1 && !h.smooth() && h.content())),
      f = Cr(c, Pe),
      _ = Cr(c, it),
      p = 1,
      g =
        (ye.isTouch && H.visualViewport
          ? H.visualViewport.scale * H.visualViewport.width
          : H.outerWidth) / H.innerWidth,
      v = 0,
      b = nt(i)
        ? function () {
            return i(o);
          }
        : function () {
            return i || 2.8;
          },
      x,
      y,
      w = Ol(c, e.type, !0, n),
      A = function () {
        return (y = !1);
      },
      S = jt,
      E = jt,
      O = function () {
        ((l = Ht(c, Pe)),
          (E = Gi(gr ? 1 : 0, l)),
          r && (S = Gi(0, Ht(c, it))),
          (x = Hr));
      },
      P = function () {
        ((d._gsap.y = Fi(parseFloat(d._gsap.y) + f.offset) + "px"),
          (d.style.transform =
            "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " +
            parseFloat(d._gsap.y) +
            ", 0, 1)"),
          (f.offset = f.cacheID = 0));
      },
      N = function () {
        if (y) {
          requestAnimationFrame(A);
          var G = Fi(o.deltaY / 2),
            J = E(f.v - G);
          if (d && J !== f.v + f.offset) {
            f.offset = J - f.v;
            var m = Fi((parseFloat(d && d._gsap.y) || 0) - f.offset);
            ((d.style.transform =
              "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " +
              m +
              ", 0, 1)"),
              (d._gsap.y = m + "px"),
              (f.cacheID = j.cache),
              ar());
          }
          return !0;
        }
        (f.offset && P(), (y = !0));
      },
      C,
      U,
      M,
      L,
      F = function () {
        (O(),
          C.isActive() &&
            C.vars.scrollY > l &&
            (f() > l ? C.progress(1) && f(l) : C.resetTo("scrollY", l)));
      };
    return (
      d && D.set(d, { y: "+=0" }),
      (e.ignoreCheck = function (I) {
        return (
          (gr && I.type === "touchmove" && N()) ||
          (p > 1.05 && I.type !== "touchstart") ||
          o.isGesturing ||
          (I.touches && I.touches.length > 1)
        );
      }),
      (e.onPress = function () {
        y = !1;
        var I = p;
        ((p = Fi(((H.visualViewport && H.visualViewport.scale) || 1) / g)),
          C.pause(),
          I !== p && vs(c, p > 1.01 ? !0 : r ? !1 : "x"),
          (U = _()),
          (M = f()),
          O(),
          (x = Hr));
      }),
      (e.onRelease = e.onGestureStart =
        function (I, G) {
          if ((f.offset && P(), !G)) L.restart(!0);
          else {
            j.cache++;
            var J = b(),
              m,
              ie;
            (r &&
              ((m = _()),
              (ie = m + (J * 0.05 * -I.velocityX) / 0.227),
              (J *= Ho(_, m, ie, Ht(c, it))),
              (C.vars.scrollX = S(ie))),
              (m = f()),
              (ie = m + (J * 0.05 * -I.velocityY) / 0.227),
              (J *= Ho(f, m, ie, Ht(c, Pe))),
              (C.vars.scrollY = E(ie)),
              C.invalidate().duration(J).play(0.01),
              ((gr && C.vars.scrollY >= l) || m >= l - 1) &&
                D.to({}, { onUpdate: F, duration: J }));
          }
          s && s(I);
        }),
      (e.onWheel = function () {
        (C._ts && C.pause(), Ue() - v > 1e3 && ((x = 0), (v = Ue())));
      }),
      (e.onChange = function (I, G, J, m, ie) {
        if (
          (Hr !== x && O(),
          G && r && _(S(m[2] === G ? U + (I.startX - I.x) : _() + G - m[1])),
          J)
        ) {
          f.offset && P();
          var Ge = ie[2] === J,
            Mt = Ge ? M + I.startY - I.y : f() + J - ie[1],
            fe = E(Mt);
          (Ge && Mt !== fe && (M += fe - Mt), f(fe));
        }
        (J || G) && ar();
      }),
      (e.onEnable = function () {
        (vs(c, r ? !1 : "x"),
          Y.addEventListener("refresh", F),
          De(H, "resize", F),
          f.smooth &&
            ((f.target.style.scrollBehavior = "auto"),
            (f.smooth = _.smooth = !1)),
          w.enable());
      }),
      (e.onDisable = function () {
        (vs(c, !0),
          ke(H, "resize", F),
          Y.removeEventListener("refresh", F),
          w.kill());
      }),
      (e.lockAxis = e.lockAxis !== !1),
      (o = new ye(e)),
      (o.iOS = gr),
      gr && !f() && f(1),
      gr && D.ticker.add(jt),
      (L = o._dc),
      (C = D.to(o, {
        ease: "power4",
        paused: !0,
        inherit: !1,
        scrollX: r ? "+=0.1" : "+=0",
        scrollY: "+=0.1",
        modifiers: {
          scrollY: Al(f, f(), function () {
            return C.pause();
          }),
        },
        onUpdate: ar,
        onComplete: L.vars.onComplete,
      })),
      o
    );
  };
Y.sort = function (a) {
  return X.sort(
    a ||
      function (e, t) {
        return (
          (e.vars.refreshPriority || 0) * -1e6 +
          e.start -
          (t.start + (t.vars.refreshPriority || 0) * -1e6)
        );
      },
  );
};
Y.observe = function (a) {
  return new ye(a);
};
Y.normalizeScroll = function (a) {
  if (typeof a > "u") return Je;
  if (a === !0 && Je) return Je.enable();
  if (a === !1) {
    (Je && Je.kill(), (Je = a));
    return;
  }
  var e = a instanceof ye ? a : hu(a);
  return (
    Je && Je.target === e.target && Je.kill(),
    Zr(e.target) && (Je = e),
    e
  );
};
Y.core = {
  _getVelocityProp: Ns,
  _inputObserver: Ol,
  _scrollers: j,
  _proxies: Zt,
  bridge: {
    ss: function () {
      (kt || ei("scrollStart"), (kt = Ue()));
    },
    ref: function () {
      return Ye;
    },
  },
};
_l() && D.registerPlugin(Y);
/*!
 * ScrollToPlugin 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */ var st,
  Pl,
  lr,
  Kt,
  Or,
  El,
  Cl,
  Cn,
  kl = function () {
    return typeof window < "u";
  },
  Dl = function () {
    return st || (kl() && (st = window.gsap) && st.registerPlugin && st);
  },
  Ml = function (e) {
    return typeof e == "string";
  },
  Zo = function (e) {
    return typeof e == "function";
  },
  cn = function (e, t) {
    var r = t === "x" ? "Width" : "Height",
      i = "scroll" + r,
      n = "client" + r;
    return e === lr || e === Kt || e === Or
      ? Math.max(Kt[i], Or[i]) - (lr["inner" + r] || Kt[n] || Or[n])
      : e[i] - e["offset" + r];
  },
  un = function (e, t) {
    var r = "scroll" + (t === "x" ? "Left" : "Top");
    return (
      e === lr &&
        (e.pageXOffset != null
          ? (r = "page" + t.toUpperCase() + "Offset")
          : (e = Kt[r] != null ? Kt : Or)),
      function () {
        return e[r];
      }
    );
  },
  _u = function (e, t, r, i) {
    if ((Zo(e) && (e = e(t, r, i)), typeof e != "object"))
      return Ml(e) && e !== "max" && e.charAt(1) !== "="
        ? { x: e, y: e }
        : { y: e };
    if (e.nodeType) return { y: e, x: e };
    var n = {},
      s;
    for (s in e) n[s] = s !== "onAutoKill" && Zo(e[s]) ? e[s](t, r, i) : e[s];
    return n;
  },
  Rl = function (e, t) {
    if (((e = El(e)[0]), !e || !e.getBoundingClientRect))
      return (
        console.warn("scrollTo target doesn't exist. Using 0") || { x: 0, y: 0 }
      );
    var r = e.getBoundingClientRect(),
      i = !t || t === lr || t === Or,
      n = i
        ? {
            top:
              Kt.clientTop -
              (lr.pageYOffset || Kt.scrollTop || Or.scrollTop || 0),
            left:
              Kt.clientLeft -
              (lr.pageXOffset || Kt.scrollLeft || Or.scrollLeft || 0),
          }
        : t.getBoundingClientRect(),
      s = { x: r.left - n.left, y: r.top - n.top };
    return (!i && t && ((s.x += un(t, "x")()), (s.y += un(t, "y")())), s);
  },
  Jo = function (e, t, r, i, n) {
    return !isNaN(e) && typeof e != "object"
      ? parseFloat(e) - n
      : Ml(e) && e.charAt(1) === "="
        ? parseFloat(e.substr(2)) * (e.charAt(0) === "-" ? -1 : 1) + i - n
        : e === "max"
          ? cn(t, r) - n
          : Math.min(cn(t, r), Rl(e, t)[r] - n);
  },
  ea = function () {
    ((st = Dl()),
      kl() &&
        st &&
        typeof document < "u" &&
        document.body &&
        ((lr = window),
        (Or = document.body),
        (Kt = document.documentElement),
        (El = st.utils.toArray),
        st.config({ autoKillThreshold: 7 }),
        (Cl = st.config()),
        (Pl = 1)));
  },
  dn = {
    version: "3.12.5",
    name: "scrollTo",
    rawVars: 1,
    register: function (e) {
      ((st = e), ea());
    },
    init: function (e, t, r, i, n) {
      Pl || ea();
      var s = this,
        o = st.getProperty(e, "scrollSnapType");
      ((s.isWin = e === lr),
        (s.target = e),
        (s.tween = r),
        (t = _u(t, i, e, n)),
        (s.vars = t),
        (s.autoKill = !!t.autoKill),
        (s.getX = un(e, "x")),
        (s.getY = un(e, "y")),
        (s.x = s.xPrev = s.getX()),
        (s.y = s.yPrev = s.getY()),
        Cn || (Cn = st.core.globals().ScrollTrigger),
        st.getProperty(e, "scrollBehavior") === "smooth" &&
          st.set(e, { scrollBehavior: "auto" }),
        o &&
          o !== "none" &&
          ((s.snap = 1),
          (s.snapInline = e.style.scrollSnapType),
          (e.style.scrollSnapType = "none")),
        t.x != null
          ? (s.add(s, "x", s.x, Jo(t.x, e, "x", s.x, t.offsetX || 0), i, n),
            s._props.push("scrollTo_x"))
          : (s.skipX = 1),
        t.y != null
          ? (s.add(s, "y", s.y, Jo(t.y, e, "y", s.y, t.offsetY || 0), i, n),
            s._props.push("scrollTo_y"))
          : (s.skipY = 1));
    },
    render: function (e, t) {
      for (
        var r = t._pt,
          i = t.target,
          n = t.tween,
          s = t.autoKill,
          o = t.xPrev,
          l = t.yPrev,
          c = t.isWin,
          u = t.snap,
          h = t.snapInline,
          d,
          f,
          _,
          p,
          g;
        r;
      )
        (r.r(e, r.d), (r = r._next));
      ((d = c || !t.skipX ? t.getX() : o),
        (f = c || !t.skipY ? t.getY() : l),
        (_ = f - l),
        (p = d - o),
        (g = Cl.autoKillThreshold),
        t.x < 0 && (t.x = 0),
        t.y < 0 && (t.y = 0),
        s &&
          (!t.skipX && (p > g || p < -g) && d < cn(i, "x") && (t.skipX = 1),
          !t.skipY && (_ > g || _ < -g) && f < cn(i, "y") && (t.skipY = 1),
          t.skipX &&
            t.skipY &&
            (n.kill(),
            t.vars.onAutoKill &&
              t.vars.onAutoKill.apply(n, t.vars.onAutoKillParams || []))),
        c
          ? lr.scrollTo(t.skipX ? d : t.x, t.skipY ? f : t.y)
          : (t.skipY || (i.scrollTop = t.y), t.skipX || (i.scrollLeft = t.x)),
        u &&
          (e === 1 || e === 0) &&
          ((f = i.scrollTop),
          (d = i.scrollLeft),
          h
            ? (i.style.scrollSnapType = h)
            : i.style.removeProperty("scroll-snap-type"),
          (i.scrollTop = f + 1),
          (i.scrollLeft = d + 1),
          (i.scrollTop = f),
          (i.scrollLeft = d)),
        (t.xPrev = t.x),
        (t.yPrev = t.y),
        Cn && Cn.update());
    },
    kill: function (e) {
      var t = e === "scrollTo",
        r = this._props.indexOf(e);
      return (
        (t || e === "scrollTo_x") && (this.skipX = 1),
        (t || e === "scrollTo_y") && (this.skipY = 1),
        r > -1 && this._props.splice(r, 1),
        !this._props.length
      );
    },
  };
dn.max = cn;
dn.getOffset = Rl;
dn.buildGetter = un;
Dl() && st.registerPlugin(dn);
const mu = "5521999473143",
  gu = new Set([
    11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34, 35,
    37, 38, 41, 42, 43, 44, 45, 46, 47, 48, 49, 51, 53, 54, 55, 61, 62, 63, 64,
    65, 66, 67, 68, 69, 71, 73, 74, 75, 77, 79, 81, 82, 83, 84, 85, 86, 87, 88,
    89, 91, 92, 93, 94, 95, 96, 97, 98, 99,
  ]);
function vu(a) {
  let e = String(a || "").replace(/\D/g, "");
  if (
    ((e.length === 11 || e.length === 12 || e.length === 13) &&
      e.startsWith("0") &&
      (e = e.slice(1)),
    /^(\d)\1+$/.test(e) ||
      (e.length !== 10 && e.length !== 11) ||
      !gu.has(Number(e.slice(0, 2))))
  )
    return !1;
  const t = e.slice(2);
  return e.length === 11 ? t.startsWith("9") : /^[2-5]/.test(t);
}
function yu(a) {
  const e = (r) => String(a.get(r) || "").trim(),
    t = [
      e("height") ? `Altura: ${e("height")} m` : "Altura: a definir",
      e("width") ? `largura: ${e("width")} m` : "largura: a definir",
    ].join(" × ");
  return [
    "Olá, Almo Rael! Quero um orçamento personalizado.",
    "",
    `Nome: ${e("name")}`,
    `E-mail: ${e("email")}`,
    `Telefone: ${e("phone")}`,
    `Perfil: ${e("profile")}`,
    `Ambiente: ${e("environment")}`,
    `Medidas estimadas: ${t}`,
    `Bairro / cidade: ${e("location")}`,
    `Solução: ${e("solution")}`,
    `Sobre o projeto: ${e("message") || "Gostaria de orientação da equipe."}`,
  ].join(`
`);
}
function bu(a) {
  return `https://wa.me/${mu}?text=${encodeURIComponent(yu(a))}`;
}
ge.registerPlugin(Y, dn);
function xu() {
  var g;
  const a = window.matchMedia("(prefers-reduced-motion: reduce)"),
    e = [],
    t = ge.matchMedia(),
    r = [];
  let i = !1;
  const n = [...document.querySelectorAll(".faq-answer")],
    s = [...document.querySelectorAll(".magnetic")],
    o = document.querySelector(".header"),
    l = document.querySelector(".nav"),
    c = document.querySelector(".menu-button");
  function u(v, b, x, y) {
    (v.addEventListener(b, x, y), e.push(() => v.removeEventListener(b, x, y)));
  }
  const h = () => {
    (c.setAttribute("aria-expanded", "false"),
      c.setAttribute("aria-label", "Abrir menu"),
      l.classList.remove("open"));
  };
  (u(c, "click", () => {
    const v = c.getAttribute("aria-expanded") !== "true";
    (c.setAttribute("aria-expanded", String(v)),
      c.setAttribute("aria-label", v ? "Fechar menu" : "Abrir menu"),
      l.classList.toggle("open", v));
  }),
    u(document, "keydown", (v) => {
      v.key === "Escape" && l.classList.contains("open") && (h(), c.focus());
    }),
    document.querySelectorAll('a[href^="#"]').forEach((v) => {
      u(v, "click", (b) => {
        const x = document.querySelector(v.getAttribute("href"));
        if (!x) return;
        (b.preventDefault(), h());
        const y = v.getAttribute("href"),
          w = () => {
            (x.hasAttribute("tabindex") || x.setAttribute("tabindex", "-1"),
              x.focus({ preventScroll: !0 }),
              history.replaceState(null, "", y));
          };
        a.matches
          ? (window.scrollTo({
              top: x.getBoundingClientRect().top + window.scrollY - 82,
            }),
            w())
          : ge.to(window, {
              duration: 0.95,
              scrollTo: { y: x, offsetY: 82, autoKill: !0 },
              ease: "power3.inOut",
              onComplete: w,
            });
      });
    }),
    u(
      window,
      "scroll",
      () => o.classList.toggle("scrolled", window.scrollY > 24),
      { passive: !0 },
    ),
    o.classList.toggle("scrolled", window.scrollY > 24));
  const d = [...document.querySelectorAll(".faq-item")];
  function f(v, b) {
    const x = v.querySelector(".faq-answer");
    (ge.killTweensOf(x),
      b
        ? ((v.open = !0),
          a.matches ||
            ge.fromTo(
              x,
              { height: 0, opacity: 0.3 },
              {
                height: x.scrollHeight,
                opacity: 1,
                duration: 0.35,
                clearProps: "height,opacity",
                ease: "power2.out",
                onComplete: () => Y.refresh(),
              },
            ))
        : a.matches
          ? (v.open = !1)
          : ge.to(x, {
              height: 0,
              opacity: 0,
              duration: 0.25,
              onComplete: () => {
                ((v.open = !1),
                  ge.set(x, { clearProps: "height,opacity" }),
                  Y.refresh());
              },
            }));
  }
  d.forEach((v) =>
    u(v.querySelector("summary"), "click", (b) => {
      b.preventDefault();
      const x = !v.open;
      (x && d.filter((y) => y !== v && y.open).forEach((y) => f(y, !1)),
        f(v, x));
    }),
  );
  setupQuoteForm();
  setupSolutionCarousels(a.matches);
  return (
    t.add(
      {
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 801px)",
        pointer: "(pointer: fine)",
      },
      (v) => {
        const { motion: b, pointer: x } = v.conditions;
        if (
          (ge.to(".page-progress", {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: document.body,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.2,
            },
          }),
          !b)
        )
          return;
        (ge
          .timeline({ defaults: { ease: "power3.out" } })
          .from(".hero-overline", { opacity: 0, y: 15, duration: 0.7 })
          .from(
            ".line-mask > span",
            { yPercent: 110, duration: 1.1, stagger: 0.13 },
            0.1,
          )
          .from(
            ".hero-description, .hero-actions, .hero-location",
            { opacity: 0, y: 20, duration: 0.8, stagger: 0.1 },
            0.5,
          )
          .from(".hero-media", { opacity: 0, scale: 0.96, duration: 1.2 }, 0.2)
          .from(".hero-bottom", { opacity: 0, duration: 0.8 }, 0.9),
          ge.utils.toArray("[data-reveal]").forEach((A) => {
            ge.from(A, {
              y: 28,
              opacity: 0,
              duration: 0.8,
              ease: "power2.out",
              scrollTrigger: { trigger: A, start: "top 92%", once: !0 },
            });
          }),
          ge.from(".process-track-line", {
            scaleX: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ".process-track",
              start: "top 82%",
              end: "bottom 50%",
              scrub: 0.6,
            },
          }),
          ge.to(".ambient-light", {
            yPercent: 25,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          }));
        const w = [];
        return (
          x &&
            document.querySelectorAll(".magnetic").forEach((A) => {
              const S = (O) => {
                  const P = A.getBoundingClientRect();
                  ge.to(A, {
                    x: (O.clientX - P.left - P.width / 2) * 0.1,
                    y: (O.clientY - P.top - P.height / 2) * 0.14,
                    duration: 0.3,
                    ease: "power2.out",
                  });
                },
                E = () =>
                  ge.to(A, {
                    x: 0,
                    y: 0,
                    duration: 0.6,
                    ease: "elastic.out(1,.5)",
                  });
              (A.addEventListener("pointermove", S),
                A.addEventListener("pointerleave", E),
                w.push(() => {
                  (A.removeEventListener("pointermove", S),
                    A.removeEventListener("pointerleave", E),
                    ge.killTweensOf(A),
                    ge.set(A, { clearProps: "transform" }));
                }));
            }),
          () => w.forEach((A) => A())
        );
      },
    ),
    zl(async () => {
      const { mountLedScene: v } = await import("./led-scene-B-cxDlzE.js");
      return { mountLedScene: v };
    }, [])
      .then(({ mountLedScene: v }) => {
        if (i) return;
        const engineering = v(document.querySelector("#engineering-scene"), {
          reducedMotion: a.matches,
          variant: "engineering",
        });
        r.push(engineering);
        engineering.setExplode(0);
        document
          .querySelectorAll(".engineering-step, .technical-scale [data-layer]")
          .forEach((element) => element.classList.add("active"));
        Y.refresh();
      })
      .catch((v) => {
        (console.warn(
          "Experiência 3D indisponível; conteúdo e orçamento permanecem disponíveis.",
          v,
        ),
          document.querySelectorAll(".scene-host").forEach((x) => {
            x.dataset.webgl = "unavailable";
          }));
        const b = document.querySelector(".scene-control");
        b && (b.hidden = !0);
      }),
    (g = document.fonts) == null ||
      g.ready.then(() => {
        i || Y.refresh();
      }),
    () => {
      ((i = !0),
        t.revert(),
        ge.killTweensOf(window),
        n.forEach((v) => ge.killTweensOf(v)),
        s.forEach((v) => ge.killTweensOf(v)),
        e.forEach((v) => v()),
        r.forEach((v) => v.destroy()));
    }
  );
}
const kn =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.5"/></svg>',
  Xt =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 18 18 6M6 6h12v12" stroke="currentColor" stroke-width="1.5"/></svg>',
  ta =
    '<img class="brand-logo" src="/almo-rael/assets/logo-letra.png" alt="Almo Rael" />',
  ys =
    "https://wa.me/5521999473143?text=" +
    encodeURIComponent(
      "Olá, Almo Rael! Quero conversar sobre um projeto de tela de LED sob medida.",
    ),
  ra = [
    "Home cinema",
    "Piscinas & lazer",
    "Fachadas",
    "Totens",
    "Projetos especiais",
    "Telas chanfradas",
    "Fabricação própria",
    "Instalação",
  ],
  Tu = [
    ["/almo-rael/assets/images/projetos-especiais/museu-tunel.jpg", "Túnel imersivo"],
    ["/almo-rael/assets/images/projetos-especiais/chanfrada.jpg", "Tela chanfrada"],
    ["/almo-rael/assets/images/projetos-especiais/carro.jpg", "LED no carro"],
  ],
  wu = [
    [
      "/almo-rael/assets/images/acervo/producao.jpg",
      "01",
      "Fabricação própria",
      "A qualidade começa na seleção dos LEDs, do fornecedor do sistema de configuração, das placas, fontes e demais componentes. Desenvolvimento e montagem sob controle da Almo Rael.",
    ],
    [
      "/almo-rael/assets/images/illustrative/estrutura-aluminio-painel.webp",
      "02",
      "Estruturas em alumínio",
      "Fabricação própria de estruturas em alumínio: leveza, resistência e acabamento definidos conforme cada projeto.",
    ],
    [
      "/almo-rael/assets/images/diferenciais/instalacao.jpg",
      "03",
      "Instalação",
      "Instalação, configuração de imagem e orientação de uso, com acompanhamento técnico.",
    ],
    [
      "/almo-rael/assets/images/acervo/configuracao.jpg",
      "04",
      "Configuração",
      "Nossa equipe configura a imagem, ajusta o sistema e orienta o uso. A sua tela é entregue pronta para funcionar no seu espaço.",
    ],
    [
      "/almo-rael/assets/images/acervo/acabamento-acm.jpg",
      "05",
      "Personalização dos acabamentos",
      "Borda aparente, sem borda aparente ou revestimento em ACM na cor do projeto. Acabamentos que integram a tela à arquitetura e à identidade visual do ambiente.",
    ],
  ],
  Su = [
    {
      img: "/almo-rael/assets/images/comercial/natuzzi.jpg",
      top: !0,
      brand: "NATUZZI EDITIONS",
      title: "Casa Shopping",
      type: "TELA PRO INDOOR PERSONALIZADA",
      copy: "Display interno sob medida para valorizar o ambiente de loja e destacar a coleção da marca.",
    },
    {
      img: "/almo-rael/assets/images/projetos-especiais/museu-telas6.jpg",
      top: !1,
      brand: "MUSEU DO AMANHÃ",
      title: "Expo Celular50",
      type: "TELAS P4.0 PRO · TÚNEL, QUADROS E LUMINÁRIAS",
      copy: "Projeto especial com telas personalizadas — túnel imersivo, quadros e luminárias de LED — para a exposição.",
    },
  ],
  Au = [
    [
      "A tela pode ter a medida do meu espaço?",
      "Sim. A Almo Rael desenvolve telas personalizadas. Medidas, formato, resolução, acabamento e fixação são definidos com a equipe conforme o ambiente e a viabilidade técnica do projeto.",
    ],
    [
      "A instalação e a configuração estão inclusas?",
      "A solução completa contempla fabricação, instalação especializada, configuração e orientação de uso. As condições de infraestrutura e responsabilidades de preparação do local são detalhadas na proposta.",
    ],
    [
      "Como funcionam a garantia e o suporte?",
      "Há assistência técnica presencial durante o período de garantia e acompanhamento pós-venda. O prazo e a cobertura são especificados na proposta e na contratação, de acordo com o equipamento.",
    ],
    [
      "Qual é o investimento e o prazo?",
      "Cada projeto tem uma proposta personalizada. Ambiente, medidas, características técnicas, acabamento e instalação influenciam o investimento e o prazo. Consulte a equipe sobre as condições de pagamento disponíveis.",
    ],
    [
      "Vocês fazem locação de telas?",
      "Não. A Almo Rael trabalha com a venda de telas de LED e soluções personalizadas, com desenvolvimento, fabricação e instalação.",
    ],
  ];
document.querySelector("#root").innerHTML = `
  <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>
  <div class="page-progress" aria-hidden="true"></div>
  <header class="header">
    <a class="brand" href="#inicio" aria-label="Almo Rael — início">${ta}</a>
    <nav class="nav" id="navigation" aria-label="Navegação principal">
      <a href="#solucoes">Soluções</a><a href="#engenharia">Nossa tecnologia</a><a href="#projetos">Projetos</a>
    </nav>
    <a class="header-cta" href="#contato">Vamos projetar ${Xt}</a>
    <button class="menu-button" aria-label="Abrir menu" aria-controls="navigation" aria-expanded="false"><span></span><span></span></button>
  </header>
  <main id="conteudo">
    <section class="hero" id="inicio">
      <div class="ambient-light" aria-hidden="true"></div>
      <div class="hero-overline mono"><span class="status-dot"></span> LED SOB MEDIDA. POSSIBILIDADES SEM LIMITES.</div>
      <div class="hero-main">
        <div class="hero-copy">
          <h1><span class="line-mask"><span>Seu espaço.</span></span><span class="line-mask"><span>Sua ideia.</span></span><span class="line-mask"><span class="accent">Nossa tecnologia.</span></span></h1>
          <p class="hero-description"><span class="hero-description__sentence">Telas de LED sob medida para <strong>casas e empresas.</strong></span> <span class="hero-description__sentence">Fabricação própria no Rio de Janeiro, instalação e suporte em todo o Brasil.</span></p>
          <div class="hero-actions"><a class="button button-red magnetic" href="#contato">Projetar minha tela ${kn}</a><a class="hero-secondary" href="${ys}" target="_blank" rel="noopener noreferrer">Falar com especialista ${Xt}</a></div>
          <p class="hero-location mono">FABRICAÇÃO NO RIO DE JANEIRO · ATENDIMENTO NACIONAL</p>
        </div>
        <div class="hero-media">
          <div class="video-frame">
            <img class="hero-photo" src="/almo-rael/assets/images/hero/residencial-piscina-ampla.webp" alt="Painel de LED junto à piscina, com jardim, varanda e área de estar ao redor" width="921" height="1228" fetchpriority="high" decoding="async" />
            <span class="video-frame__badge">RESIDENCIAL OUTDOOR · PISCINA E LAZER</span>
          </div>
        </div>
      </div>
      <div class="hero-bottom"><span class="mono">TECNOLOGIA PARA SER VISTA.<br/>DESIGN PARA SER SENTIDO.</span><a href="#solucoes" class="scroll-invite"><span class="mono">EXPLORE AS POSSIBILIDADES</span><span class="scroll-arrow">↓</span></a><span class="mono hero-index">01 — 08</span></div>
    </section>

    <div class="marquee" aria-hidden="true"><div class="marquee__track">${ra.map((a) => `<span>${a}</span><span class="marquee__dot">·</span>`).join("")}${ra.map((a) => `<span>${a}</span><span class="marquee__dot">·</span>`).join("")}</div></div>

    <section class="credentials" aria-label="Sobre a Almo Rael"><div><strong>20<span>+</span></strong><p>Anos de trajetória<br/>da empresa</p></div><div><strong>~10</strong><p>Anos de experiência<br/>no mercado de LED</p></div><div><strong>Sob medida</strong><p>A tela se adapta ao espaço.<br/>Não o contrário.</p></div><div class="credential-caption mono">DA PRIMEIRA IDEIA<br/>AO SUPORTE PÓS-VENDA ${Xt}</div></section>

    <section class="solutions section light" id="solucoes">
      <div class="section-meta mono"><span>01 / POSSIBILIDADES</span><span>FEITO PARA O SEU CONTEXTO</span></div>
      <div class="section-heading"><h2 data-reveal>Não é só uma tela.<br/>É uma <em>nova dimensão.</em></h2><p data-reveal>Para viver melhor, comunicar com força ou criar o que ainda não existe. Uma solução completa para cada ideia.</p></div>
      <div class="solucoes">
        <article class="card">
          ${renderPhotoCarousel("solution-track-1", "Aplicações residenciais", [
            {
              src: "/almo-rael/assets/images/hero/residencial-piscina.png",
              caption: "Piscina e área de lazer",
              position: "50% 32%",
            },
            {
              src: "/almo-rael/assets/images/residencial/home-cinema.jpg",
              caption: "Home cinema",
            },
            {
              src: "/almo-rael/assets/images/residencial/outdoor-mastercasa.jpg",
              caption: "Outdoor residencial · Mastercasa",
              position: "50% 40%",
            },
            {
              src: "/almo-rael/assets/images/acervo/slim-motion-piscina.jpg",
              caption: "Slim Motion · IGUI Conceito",
              position: "50% 12%",
            },
          ])}
          <div class="card__body">
            <span class="card__num">01</span>
            <h3>Para sua casa</h3>
            <div class="card__list">
              <div class="card__item"><strong>Indoor</strong><p>Salas, home cinemas e espaços sociais com integração ao design do ambiente.</p></div>
              <div class="card__item"><strong>Outdoor</strong><p>Piscinas, varandas e áreas gourmet. Alto brilho e estruturas em alumínio para ambientes externos.</p></div>
              <div class="card__item"><strong>Soluções exclusivas</strong><p>Slim Motion, sistema Lift e tela de enrolar automática: tecnologia que aparece quando você precisa.</p></div>
            </div>
          </div>
        </article>
        <article class="card">
          ${renderPhotoCarousel("solution-track-2", "Aplicações comerciais", [
            {
              src: "/almo-rael/assets/images/acervo/poste.png",
              caption: "Tela outdoor com poste",
              position: "50% 15%",
            },
            {
              src: "/almo-rael/assets/images/acervo/fachada.jpg",
              caption: "Fachada comercial · GayLussac",
              position: "50% 62%",
            },
            {
              src: "/almo-rael/assets/videos/hero/poster.jpg",
              caption: "Fachada comercial · Esquina da Via",
            },
          ])}
          <div class="card__body">
            <span class="card__num">02</span>
            <h3>Para seu negócio</h3>
            <div class="pill-group"><span class="pill">Fachadas</span><span class="pill">Vitrines</span><span class="pill">Totem Robust</span><span class="pill">Totem Slim</span><span class="pill">Tela com poste</span><span class="pill">Telas em estabelecimentos</span><span class="pill">Comunicação visual</span></div>
            <p>Aplicações que transformam pontos de contato em pontos de atenção.</p>
          </div>
        </article>
        <article class="card">
          ${renderPhotoCarousel("solution-track-3", "Projetos sob medida", [
            {
              src: "/almo-rael/assets/images/projetos-especiais/chanfrada.jpg",
              caption: "Tela chanfrada",
            },
            {
              src: "/almo-rael/assets/images/projetos-especiais/museu-tunel.jpg",
              caption: "Túnel imersivo",
            },
          ])}
          <div class="card__body">
            <span class="card__num">03</span>
            <h3>Para seu projeto</h3>
            <div class="pill-group"><span class="pill">Formatos especiais</span><span class="pill">Telas curvas · chanfradas</span><span class="pill">Teto curvo</span><span class="pill">Globos · LED transparente</span></div>
            <p>Sua ideia não precisa caber em uma tela convencional.</p>
          </div>
        </article>
      </div>
      <p class="section-note" data-reveal>Uma ideia diferente? É exatamente por isso que somos uma fábrica. <a href="#contato" class="text-link">Projetar minha solução ${kn}</a></p>
    </section>

    <section class="projetos section" id="projetos">
      <div class="section-meta mono"><span>02 / PROJETOS ESPECIAIS</span><span>TECNOLOGIA FORA DO PADRÃO</span></div>
      <div class="section-heading"><h2 data-reveal>Tecnologia aplicada a<br/>ideias <em>fora do padrão.</em></h2><p data-reveal>Desenvolvimento e fabricação brasileira para ideias que vão além dos formatos convencionais.</p></div>
      <div class="gallery">${[
        {
          src: "/almo-rael/assets/images/acervo/slim-motion-bracci.png",
          caption: "Slim Motion · BRACCI Casa Shopping",
          position: "50% 52%",
        },
        {
          src: "/almo-rael/assets/images/projetos-especiais/museu-tunel.jpg",
          caption: "Túnel imersivo",
        },
        {
          src: "/almo-rael/assets/images/projetos-especiais/chanfrada.jpg",
          caption: "Tela chanfrada",
        },
        {
          src: "/almo-rael/assets/images/projetos-especiais/carro.jpg",
          caption: "LED no carro",
        },
        {
          src: "/almo-rael/assets/images/acervo/slim-motion-piscina.jpg",
          caption: "Slim Motion · IGUI Conceito",
          position: "50% 12%",
        },
        {
          src: "/almo-rael/assets/images/projetos-especiais/museu-telas6.jpg",
          caption: "Experiência imersiva · Museu do Amanhã",
        },
      ]
        .map((photo) => renderPhoto(photo, "tile"))
        .join("")}</div>
      <div class="special-applications"><p class="mono">SOB MEDIDA, TAMBÉM NO MOVIMENTO E NO FORMATO</p><div class="pill-group"><span class="pill">Sistema Lift</span><span class="pill">Slim Motion</span><span class="pill">Guarda-corpo de LED</span><span class="pill">LED para carro</span><span class="pill">Tela chanfrada de shopping</span><span class="pill">Telas curvas e flexíveis</span></div></div>
    </section>

    <section class="diferenciais section light" id="diferenciais">
      <div class="section-meta mono"><span>03 / DIFERENCIAIS</span><span>QUALIDADE DE DENTRO PARA FORA</span></div>
      <div class="section-heading"><h2 data-reveal>O que você vê começa<br/>onde você <em>não vê.</em></h2></div>
      <div class="diff">${wu.map(([a, e, t, r]) => `<article class="diff__item">${renderPhoto({ src: a, alt: e === "01" ? "Produção de estruturas: operador executando soldagem" : e === "02" ? "Ilustração da estrutura traseira de um painel de LED, com perfis internos de alumínio e acabamento externo preto" : t, caption: e === "02" ? "Imagem ilustrativa" : undefined, position: e === "01" ? "50% 65%" : e === "05" ? "50% 25%" : "50% 50%" }, "media media--small")}<span class="diff__num">${e}</span><h3>${t}</h3><p>${r}</p></article>`).join("")}</div>
      <div class="finish-examples"><div class="finish-examples__head"><h3>Um acabamento para cada projeto.</h3><p>Borda aparente, sem borda aparente ou revestimento em ACM: o acabamento acompanha o seu projeto. Veja aplicações reais e toque na foto para ampliar.</p></div>${renderPhotoCarousel(
        "finish-track",
        "Opções de acabamento",
        [
          {
            src: "/almo-rael/assets/images/residencial/home-cinema.jpg",
            caption: "Tela integrada ao ambiente · Home cinema",
            position: "50% 20%",
          },
          {
            src: "/almo-rael/assets/images/acervo/slim-motion-piscina.jpg",
            caption: "Borda aparente · Slim Motion IGUI Conceito",
            position: "50% 12%",
          },
        ],
      )}</div>
    </section>

    <section class="engineering" id="engenharia">
      <div class="engineering-inner section">
        <div class="section-meta mono"><span>04 / ENGENHARIA DO IMPACTO</span><span>ARRASTE A PÁGINA. DESCUBRA AS CAMADAS.</span></div>
        <div class="engineering-content"><div class="engineering-visual"><div class="technical-grid" aria-hidden="true"></div><div class="scene-host" id="engineering-scene" role="img" aria-label="Visualização conceitual 3D de um painel horizontal, um painel vertical e faixas de cubos LED"><div class="scene-fallback" aria-hidden="true"><div class="fallback-panel"></div></div></div><div class="technical-scale mono"><span data-layer="0" class="active">PAINEL HORIZONTAL</span><i></i><span data-layer="1">PAINEL VERTICAL</span><i></i><span data-layer="2">CUBOS LED</span></div><p class="engineering-disclaimer mono">ESTUDO VISUAL 3D · AS ESPECIFICAÇÕES VARIAM POR PROJETO</p></div><div class="engineering-copy"><span class="eyebrow mono">TECNOLOGIA POR CAMADAS</span><h2 data-reveal>Cada camada<br/><em>importa.</em></h2><div class="engineering-steps"><article class="engineering-step active"><span class="mono">01</span><div><h3>Estrutura que faz a diferença.</h3><p>Fabricação própria com estruturas em alumínio. Leveza, resistência e acabamento pensados para o seu ambiente.</p></div></article><article class="engineering-step"><span class="mono">02</span><div><h3>Imagem que enfrenta o ambiente.</h3><p>Módulos selecionados para brilho, qualidade de imagem e condições de uso — inclusive em um país tropical.</p></div></article><article class="engineering-step"><span class="mono">03</span><div><h3>Pronta para impressionar.</h3><p>Instalação, configuração de imagem e orientação de uso. Acompanhamento técnico e assistência presencial na garantia.</p></div></article></div></div></div>
      </div>
    </section>

    <section class="process section light" id="processo"><div class="section-meta mono"><span>05 / UMA SOLUÇÃO COMPLETA</span><span>UM SÓ TIME. TODAS AS ETAPAS.</span></div><div class="section-heading"><h2 data-reveal>Você imagina.<br/><em>A gente realiza.</em></h2><p data-reveal>Sem procurar um fornecedor para cada etapa. Do desenvolvimento ao pós-venda, assumimos a responsabilidade pelo resultado.</p></div><div class="process-track"><div class="process-track-line" aria-hidden="true"></div>${[
      [
        "Escutamos",
        "Objetivo, ambiente, medidas e necessidades. Tudo começa entendendo o seu projeto.",
      ],
      [
        "Desenvolvemos",
        "Projeto e proposta personalizados. Visita técnica quando necessária.",
      ],
      [
        "Fabricamos & instalamos",
        "Produção própria, montagem, configuração completa e orientação de uso.",
      ],
      [
        "Continuamos por perto",
        "Suporte técnico e acompanhamento pós-venda. A entrega não é o fim da conversa.",
      ],
    ]
      .map(
        ([a, e], t) =>
          `<article data-reveal><span class="process-node mono">0${t + 1}</span><h3>${a}</h3><p>${e}</p></article>`,
      )
      .join(
        "",
      )}</div><div class="process-banner"><span class="mono">NÃO VENDEMOS APENAS EQUIPAMENTOS.</span><p>Entregamos <strong>segurança para o seu projeto.</strong></p>${Xt}</div></section>

    <section class="cases section" id="cases"><div class="section-meta mono"><span>06 / FORA DA SIMULAÇÃO</span><span>PROJETOS ALMO RAEL</span></div><div class="section-heading"><h2 data-reveal>O nosso trabalho<br/>acontece no<br/><em>mundo real.</em></h2><p data-reveal>Instalações reais da Almo Rael: espaços residenciais, ambientes de marca, mostras e projetos especiais, com soluções desenvolvidas para cada contexto.</p></div>${Su.map((a) => `<article class="case"><figure class="media case__media"><img class="${a.top ? "img--top" : ""}" src="${a.img}" alt="${a.title}" loading="lazy" /></figure><div class="case__body"><span class="case__brand">${a.brand}</span><h3>${a.title}</h3><span class="case__type">${a.type}</span><p>${a.copy}</p></div></article>`).join("")}<div class="portfolio-grid">${[
      {
        src: "/almo-rael/assets/images/acervo/mastercasa-piscina.jpeg",
        brand: "MASTERCASA 2025",
        title: "Espaço Rodolfo",
        copy: "Tela de LED outdoor integrada ao espaço de piscina e lazer.",
        position: "50% 40%",
      },
      {
        src: "/almo-rael/assets/images/acervo/mastercasa-home-cinema.jpeg",
        brand: "MASTERCASA",
        title: "Espaço Patrick Siqueira",
        copy: "Home cinema com tela de LED no projeto de interiores.",
        position: "50% 50%",
      },
      {
        src: "/almo-rael/assets/images/acervo/dw-2025.jpg",
        brand: "DW! 2025",
        title: "Semana Design · Casa Shopping",
        copy: "Tecnologia LED presente no espaço da semana de design.",
        position: "50% 39%",
      },
      {
        src: "/almo-rael/assets/images/acervo/casa-cor-reenquadrada.jpg",
        brand: "CASA COR",
        title: "Sophia Abraham",
        copy: "Tela touch integrada ao ambiente do projeto.",
        position: "50% 25%",
      },
    ]
      .map(
        (photo) =>
          `<article class="portfolio-card">${renderPhoto({ src: photo.src, alt: photo.brand + " · " + photo.title, position: photo.position }, "media")}<div class="portfolio-card__body"><span class="portfolio-card__eyebrow mono">${photo.brand}</span><h3>${photo.title}</h3><p>${photo.copy}</p></div></article>`,
      )
      .join(
        "",
      )}</div><div class="portfolio-index"><p class="mono">PROJETOS, MOSTRAS E EXPERIÊNCIAS</p><div class="pill-group"><span class="pill">Mastercasa</span><span class="pill">Morar Mais</span><span class="pill">Black Home Sul</span><span class="pill">DW! 2025 e 2026</span><span class="pill">Casa Cor</span><span class="pill">Drift Rio 2025</span><span class="pill">Expo Franchising ABF 2024, 2025 e 2026</span></div></div></section>

    <section class="faq section light" id="duvidas"><div class="section-meta mono"><span>07 / SEM PONTAS SOLTAS</span><span>PERGUNTAS FREQUENTES</span></div><div class="faq-layout"><div><h2 data-reveal>Boa tecnologia.<br/><em>Decisão tranquila.</em></h2><p>Respostas claras para o próximo passo.</p></div><div class="faq-list">${Au.map(([a, e], t) => `<details class="faq-item"><summary><span class="mono">0${t + 1}</span><h3>${a}</h3><span class="faq-plus" aria-hidden="true">+</span></summary><div class="faq-answer"><p>${e}</p></div></details>`).join("")}</div></div></section>

    <section class="contact section" id="contato"><div class="section-meta mono"><span>08 / SEU PROJETO COMEÇA AQUI</span><span>FALE DIRETO COM A FÁBRICA</span></div><div class="contact-layout"><div class="contact-copy"><span class="eyebrow mono"><span class="status-dot"></span> VAMOS CRIAR ALGO EXTRAORDINÁRIO?</span><h2 data-reveal>Seu espaço<br/>tem potencial.<br/><em>Vamos acender?</em></h2><p>Conte a sua ideia. Nossa equipe vai ajudar a encontrar a solução de LED ideal para o seu ambiente.</p><a class="button button-red magnetic" href="${ys}" target="_blank" rel="noopener noreferrer">Conversar pelo WhatsApp ${Xt}</a><div class="direct-contacts"><a href="tel:+552126685096"><span class="mono">TELEFONE</span>(21) 2668-5096 ${Xt}</a><a href="mailto:vendas@almorael.com.br"><span class="mono">E-MAIL</span>vendas@almorael.com.br ${Xt}</a></div><p class="contact-reassurance mono">DESENVOLVIMENTO · FABRICAÇÃO · INSTALAÇÃO · PÓS-VENDA</p></div><form class="form form--single" id="form-orcamento" action="https://formsubmit.co/vendas@almorael.com.br" method="POST">
      <div class="form__head"><p class="form__title">ORÇAMENTO PERSONALIZADO</p><p class="form__intro">Conte sobre o seu projeto.</p></div>
      <input type="hidden" name="_subject" value="Solicitação de orçamento — Almo Rael" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_url" value="https://edsantos93.github.io/almo-rael/" />
      <label class="form__honeypot" aria-hidden="true">Website<input type="text" name="company_website" tabindex="-1" autocomplete="off" /></label>
      <div class="form__grid">
        <label><span>Seu nome *</span><input type="text" name="name" autocomplete="name" maxlength="120" placeholder="Como podemos chamar você?" required /></label>
        <label><span>Telefone / WhatsApp *</span><input type="tel" name="phone" autocomplete="tel" maxlength="24" placeholder="(21) 99999-9999" title="Informe um telefone brasileiro válido com DDD." required /></label>
        <label class="form__full"><span>E-mail *</span><input type="email" name="email" autocomplete="email" maxlength="180" placeholder="voce@email.com" required /></label>
        <label><span>Bairro da instalação *</span><input type="text" name="neighborhood" autocomplete="address-level3" maxlength="100" placeholder="Ex.: Barra da Tijuca" required /></label>
        <label><span>Cidade da instalação *</span><input type="text" name="city" autocomplete="address-level2" maxlength="100" placeholder="Ex.: Rio de Janeiro / RJ" required /></label>
        <label class="form__full"><span>Aplicação da tela *</span><select name="application" required><option value="">Selecione a aplicação</option><option>Piscina / área de lazer</option><option>Home cinema / sala</option><option>Área gourmet / varanda</option><option>Auditório</option><option>Fachada</option><option>Vitrine / estabelecimento</option><option>Totem</option><option>Projeto especial</option><option>Outros / preciso de orientação</option></select></label>
        <label><span>Altura aproximada (m)</span><input type="number" name="height" min="0.1" max="1000" step="0.01" placeholder="Opcional · ex.: 2,00" /></label>
        <label><span>Largura aproximada (m)</span><input type="number" name="width" min="0.1" max="1000" step="0.01" placeholder="Opcional · ex.: 3,50" /></label>
        <label class="form__full"><span>Conte um pouco sobre a sua ideia</span><textarea name="message" rows="3" maxlength="2500" placeholder="Opcional: ambiente, medidas ou o que você quer realizar."></textarea></label>
      </div>
      <div class="form__actions"><button type="submit" name="channel" value="email" class="button button-red">Enviar solicitação de orçamento ${kn}</button><button type="submit" name="channel" value="whatsapp" class="button button-dark">Continuar no WhatsApp ${Xt}</button></div>
      <p class="form__hint">* Campos obrigatórios. Envie sua solicitação por e-mail diretamente à nossa equipe ou revise a mensagem no WhatsApp antes de enviar.</p>
      <p class="form__privacy">Seus dados serão usados para responder à solicitação. O envio por e-mail é processado pelo <a href="https://formsubmit.co/privacy.pdf" target="_blank" rel="noopener noreferrer">FormSubmit</a>.</p>
      <p class="form__status" role="status" aria-live="polite"></p>
    </form></div></section>
  <section class="evolution section light" id="evolucao" aria-labelledby="evolution-heading"><div class="section-meta mono"><span>SEMPRE EM MOVIMENTO</span><span>PESQUISA · APRENDIZADO · EVOLUÇÃO</span></div><div class="section-heading"><h2 id="evolution-heading" data-reveal>A próxima ideia<br/>começa com <em>curiosidade.</em></h2><p data-reveal>Do Rio de Janeiro para projetos em todo o Brasil. Um olhar atento ao mundo para desenvolver soluções que fazem sentido no seu espaço.</p></div><div class="evolution-visit">${renderPhoto({ src: "/almo-rael/assets/images/acervo/isle-china.jpg", alt: "Feira de tecnologia LED ISLE, na China", position: "50% 50%" }, "media")}<div><span class="mono">ISLE · CHINA</span><h3>Repertório que atravessa fronteiras.</h3><p>Registro do acervo da Almo Rael em uma feira internacional de tecnologia LED. Pesquisa e contato com novas aplicações ampliam as possibilidades dos projetos desenvolvidos no Brasil.</p></div></div><div class="evolution-grid"><article><span class="mono">01 / REPERTÓRIO</span><h3>Olhar para o mundo.</h3><p>Viagens e feiras internacionais ampliam o contato com novas tecnologias, materiais e possibilidades para o LED.</p></article><article><span class="mono">02 / APRENDIZADO</span><h3>Aprender para criar.</h3><p>Pesquisa e troca de conhecimento alimentam o desenvolvimento e a evolução contínua das nossas soluções.</p></article><article><span class="mono">03 / FABRICAÇÃO BRASILEIRA</span><h3>Trazer para o seu projeto.</h3><p>Desenvolvimento e fabricação própria no Rio de Janeiro, com instalação e suporte para atender todo o território nacional.</p></article></div></section>
  </main>
  <footer class="footer"><div class="footer-top"><a class="brand" href="#inicio" aria-label="Almo Rael — início">${ta}</a><span>Tecnologia com propósito.<br/>Design com presença.</span><div class="footer-social"><a href="https://www.instagram.com/almorael/" target="_blank" rel="noopener noreferrer">Instagram ${Xt}</a><a href="https://www.youtube.com/@almoraeltecnologiaedesign" target="_blank" rel="noopener noreferrer">YouTube ${Xt}</a></div></div><div class="footer-bottom mono"><span>© ${new Date().getFullYear()} ALMO RAEL TECNOLOGIA & DESIGN</span><span>VENDA DE SOLUÇÕES PERSONALIZADAS · NÃO REALIZAMOS LOCAÇÃO</span><a href="#inicio">VOLTAR AO TOPO ↑</a></div></footer>
  <a class="floating-contact" href="${ys}" target="_blank" rel="noopener noreferrer" aria-label="Conversar no WhatsApp da Almo Rael"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-8 8c-1.4 0-2.7-.35-3.8-1L4 20l1.4-4.2a8 8 0 1 1 14.6-4.3Z" stroke="currentColor" stroke-width="1.5"/><path d="M8.5 8c1 4 3 6 7 7" stroke="currentColor" stroke-width="1.5"/></svg><span>Vamos conversar</span>${Xt}</a>
`;
xu();
