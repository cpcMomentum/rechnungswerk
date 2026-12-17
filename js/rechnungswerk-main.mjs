import { $ as e, $n as t, $t as n, A as r, An as i, At as a, B as o, Bn as s, Bt as c, C as l, Cn as u, Ct as d, D as f, Dn as p, Dt as m, E as h, En as g, Et as _, F as v, Fn as y, Ft as ee, G as b, Gn as x, Gt as S, H as te, Hn as ne, Ht as C, I as re, In as w, J as ie, Jn as T, Jt as E, K as D, Kn as ae, Kt as O, L as oe, Ln as se, Lt as k, Mn as ce, Mt as le, Nn as A, Nt as ue, O as de, On as fe, Ot as pe, Pn as me, Pt as he, Q as ge, Qt as j, R as M, Rn as N, S as _e, Sn as ve, St as ye, T as P, Tn as be, Tt as xe, U as Se, Un as Ce, Ut as we, V as Te, Vn as Ee, Vt as De, W as Oe, Wn as ke, Wt as Ae, X as je, Xn as Me, Xt as F, Y as Ne, Yn as Pe, Yt as Fe, Z as Ie, Zn as Le, Zt as Re, _ as ze, _n as Be, _t as I, a as Ve, an as L, ar as He, at as Ue, bn as We, bt as Ge, cn as Ke, ct as qe, dn as Je, dt as Ye, en as R, et as z, f as Xe, fn as Ze, ft as B, g as Qe, gn as $e, gt as et, h as tt, hn as nt, ht as rt, i as it, in as V, ir as at, it as ot, j as st, jt as ct, k as lt, kt as ut, ln as dt, lt as ft, m as pt, mn as mt, mt as ht, n as gt, nn as H, nr as U, nt as _t, o as vt, on as W, or as G, ot as yt, p as bt, pn as K, pt as xt, q as St, qn as Ct, qt as wt, r as Tt, rr as q, rt as Et, s as Dt, sn as Ot, st as kt, t as At, tn as J, tr as jt, tt as Mt, un as Nt, ut as Pt, v as Ft, vn as It, vt as Lt, w as Rt, wn as zt, wt as Bt, xn as Y, xt as Vt, y as Ht, yn as Ut, yt as Wt, z as Gt, zn as X, zt as Kt } from "./NcSelect-Bte5RCQf.chunk.mjs";
// node_modules/pinia/dist/pinia.js
var qt = typeof window < "u", Jt, Yt = (e) => Jt = e, Xt = Symbol();
function Zt(e) {
	return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var Qt = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof global == "object" && global.global === global ? global : typeof globalThis == "object" ? globalThis : { HTMLElement: null };
function $t(e, { autoBom: t = !1 } = {}) {
	return t && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob(["﻿", e], { type: e.type }) : e;
}
function en(e, t, n) {
	let r = new XMLHttpRequest();
	r.open("GET", e), r.responseType = "blob", r.onload = function() {
		on(r.response, t, n);
	}, r.onerror = function() {
		console.error("could not download file");
	}, r.send();
}
function tn(e) {
	let t = new XMLHttpRequest();
	t.open("HEAD", e, !1);
	try {
		t.send();
	} catch {}
	return t.status >= 200 && t.status <= 299;
}
function nn(e) {
	try {
		e.dispatchEvent(new MouseEvent("click"));
	} catch {
		let t = new MouseEvent("click", {
			bubbles: !0,
			cancelable: !0,
			view: window,
			detail: 0,
			screenX: 80,
			screenY: 20,
			clientX: 80,
			clientY: 20,
			ctrlKey: !1,
			altKey: !1,
			shiftKey: !1,
			metaKey: !1,
			button: 0,
			relatedTarget: null
		});
		e.dispatchEvent(t);
	}
}
var rn = typeof navigator == "object" ? navigator : { userAgent: "" }, an = /Macintosh/.test(rn.userAgent) && /AppleWebKit/.test(rn.userAgent) && !/Safari/.test(rn.userAgent), on = qt ? typeof HTMLAnchorElement < "u" && "download" in HTMLAnchorElement.prototype && !an ? sn : "msSaveOrOpenBlob" in rn ? cn : ln : () => {};
function sn(e, t = "download", n) {
	let r = document.createElement("a");
	r.download = t, r.rel = "noopener", typeof e == "string" ? (r.href = e, r.origin === location.origin ? nn(r) : tn(r.href) ? en(e, t, n) : (r.target = "_blank", nn(r))) : (r.href = URL.createObjectURL(e), setTimeout(function() {
		URL.revokeObjectURL(r.href);
	}, 4e4), setTimeout(function() {
		nn(r);
	}, 0));
}
function cn(e, t = "download", n) {
	if (typeof e == "string") {
		if (tn(e)) en(e, t, n);
		else {
			let t = document.createElement("a");
			t.href = e, t.target = "_blank", setTimeout(function() {
				nn(t);
			});
		}
	} else navigator.msSaveOrOpenBlob($t(e, n), t);
}
function ln(e, t, n, r) {
	if (r ||= open("", "_blank"), r && (r.document.title = r.document.body.innerText = "downloading..."), typeof e == "string") return en(e, t, n);
	let i = e.type === "application/octet-stream", a = /constructor/i.test(String(Qt.HTMLElement)) || "safari" in Qt, o = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((o || i && a || an) && typeof FileReader < "u") {
		let t = new FileReader();
		t.onloadend = function() {
			let e = t.result;
			if (typeof e != "string") throw r = null, Error("Wrong reader.result type");
			e = o ? e : e.replace(/^data:[^;]*;/, "data:attachment/file;"), r ? r.location.href = e : location.assign(e), r = null;
		}, t.readAsDataURL(e);
	} else {
		let t = URL.createObjectURL(e);
		r ? r.location.assign(t) : location.href = t, r = null, setTimeout(function() {
			URL.revokeObjectURL(t);
		}, 4e4);
	}
}
var { assign: un } = Object;
function dn() {
	let e = s(!0), t = e.run(() => T({})), n = [], r = [], i = x({
		install(e) {
			Yt(i), i._a = e, e.provide(Xt, i), e.config.globalProperties.$pinia = i, r.forEach((e) => n.push(e)), r = [];
		},
		use(e) {
			return this._a ? n.push(e) : r.push(e), this;
		},
		_p: n,
		_a: null,
		_e: e,
		_s: /* @__PURE__ */ new Map(),
		state: t
	});
	return i;
}
var fn = () => {};
function pn(e, t, n, r = fn) {
	e.add(t);
	let i = () => {
		e.delete(t) && r();
	};
	return !n && Ee() && ae(i), i;
}
function mn(e, ...t) {
	e.forEach((e) => {
		e(...t);
	});
}
var hn = (e) => e(), gn = Symbol(), _n = Symbol();
function vn(e, t) {
	e instanceof Map && t instanceof Map ? t.forEach((t, n) => e.set(n, t)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
	for (let n in t) {
		if (!Object.hasOwn(t, n)) continue;
		let r = t[n], i = e[n];
		if (Zt(i) && Zt(r) && Object.hasOwn(e, n) && !Ce(r) && !ne(r)) {
			e[n] = vn(i, r);
			let t = Le(e)[n];
			Ce(t) && ke(t) && jt(t);
		} else e[n] = r;
	}
	return e;
}
var yn = Symbol();
function bn(e) {
	return !e || typeof e != "object" || !Object.hasOwn(e, yn);
}
var { assign: xn } = Object;
function Sn(e) {
	return !!(Ce(e) && e.effect);
}
function Cn(e, n, r, i) {
	let { state: a, actions: o, getters: s } = n, c = r.state.value[e];
	function l() {
		return c || 
		/* istanbul ignore if */
		(r.state.value[e] = a ? a() : {}), xn(t(r.state.value[e]), o, Object.keys(s || {}).reduce((t, n) => (t[n] = x(j(() => {
			Yt(r);
			let t = r._s.get(e);
			return s[n].call(t, t);
		})), t), {}));
	}
	return wn(e, l, n, r, i, !0);
}
function wn(e, t, n = {}, r, i, a) {
	let o, c = xn({ actions: {} }, n), l = { deep: !0 }, u, d, f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), m, h = r.state.value[e];
	!a && !h && 
	/* istanbul ignore if */
	(r.state.value[e] = {});
	let g;
	function _(t) {
		let n;
		u = d = !1, typeof t == "function" ? (t(r.state.value[e]), n = {
			type: "patch function",
			storeId: e,
			events: m
		}) : (vn(r.state.value[e], t), n = {
			type: "patch object",
			payload: t,
			storeId: e,
			events: m
		});
		let i = g = Symbol();
		mt().then(() => {
			g === i && (u = !0);
		}), d = !0, mn(f, n, r.state.value[e]);
	}
	let v = a ? function() {
		let { state: e } = n, t = e ? e() : {};
		this.$patch((e) => {
			xn(e, t);
		});
	} : fn;
	function y() {
		o.stop(), f.clear(), p.clear(), r._s.delete(e);
	}
	let ee = (t, n = "") => {
		if (gn in t) return t[_n] = n, t;
		let i = function() {
			Yt(r);
			let n = Array.from(arguments), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
			function s(e) {
				a.add(e);
			}
			function c(e) {
				o.add(e);
			}
			mn(p, {
				args: n,
				name: i[_n],
				store: x,
				after: s,
				onError: c
			});
			let l;
			try {
				l = t.apply(this && this.$id === e ? this : x, n);
			} catch (e) {
				throw mn(o, e), e;
			}
			return l instanceof Promise ? l.then((e) => (mn(a, e), e)).catch((e) => (mn(o, e), Promise.reject(e))) : (mn(a, l), l);
		};
		return i[gn] = !0, i[_n] = n, i;
	}, b = {
		_p: r,
		$id: e,
		$onAction: pn.bind(null, p),
		$patch: _,
		$reset: v,
		$subscribe(t, n = {}) {
			if (f.has(t)) return fn;
			let i = pn(f, t, n.detached, () => a()), a = o.run(() => w(() => r.state.value[e], (r) => {
				(n.flush === "sync" ? d : u) && t({
					storeId: e,
					type: "direct",
					events: m
				}, r);
			}, xn({}, l, n)));
			return i;
		},
		$dispose: y
	}, x = Ct(b);
	r._s.set(e, x);
	let S = (r._a && r._a.runWithContext || hn)(() => r._e.run(() => (o = s()).run(() => t({ action: ee }))));
	for (let t in S) {
		let n = S[t];
		Ce(n) && !Sn(n) || ne(n) ? a || (h && bn(n) && (Ce(n) ? n.value = h[t] : ((n instanceof Set || n instanceof Map) && n.clear(), vn(n, h[t]))), r.state.value[e][t] = n) : typeof n == "function" && (S[t] = ee(n, t), c.actions[t] = n);
	}
	return xn(x, S), xn(Le(x), S), Object.defineProperty(x, "$state", {
		get: () => r.state.value[e],
		set: (e) => {
			_((t) => {
				xn(t, e);
			});
		}
	}), r._p.forEach((e) => {
		let t = o.run(() => e({
			store: x,
			app: r._a,
			pinia: r,
			options: c
		}));
		xn(x, t);
	}), h && a && n.hydrate && n.hydrate(x.$state, h), u = !0, d = !0, x;
}
function Tn(e, t, n) {
	let r, i = typeof t == "function";
	r = i ? n : t;
	function a(n, a) {
		let o = Nt();
		return n ||= o ? Je(Xt, null) : null, n && Yt(n), n = Jt, n._s.has(e) || (i ? wn(e, t, r, n) : Cn(e, r, n)), n._s.get(e);
	}
	return a.$id = e, a;
}
// node_modules/vue-router/dist/RouterLink-dc81c628.js
var En = typeof document < "u", Dn = /#/g, On = /&/g, kn = /\//g, An = /=/g, jn = /\?/g, Mn = /\+/g, Nn = /'/g, Pn = /%5B/g, Fn = /%5D/g, In = /%5E/g, Ln = /%60/g, Rn = /%7B/g, zn = /%7C/g, Bn = /%7D/g, Vn = /%20/g;
function Hn(e) {
	return e == null ? "" : encodeURI("" + e).replace(zn, "|").replace(Pn, "[").replace(Fn, "]");
}
function Un(e) {
	return Hn(e).replace(Rn, "{").replace(Bn, "}").replace(In, "^");
}
function Wn(e) {
	return Hn(e).replace(Mn, "%2B").replace(Vn, "+").replace(Dn, "%23").replace(On, "%26").replace(Nn, "%27").replace(Ln, "`").replace(Rn, "{").replace(Bn, "}").replace(In, "^");
}
function Gn(e) {
	return Wn(e).replace(An, "%3D");
}
function Kn(e) {
	return Hn(e).replace(Dn, "%23").replace(jn, "%3F");
}
function qn(e) {
	return Kn(e).replace(kn, "%2F");
}
function Jn(e) {
	if (e == null) return null;
	try {
		return decodeURIComponent("" + e);
	} catch {}
	return "" + e;
}
var Yn = /\/$/, Xn = (e) => e.replace(Yn, "");
function Zn(e, t, n = "/") {
	let r, i = {}, a = "", o = "", s = t.indexOf("#"), c = t.indexOf("?");
	return c = s >= 0 && c > s ? -1 : c, c >= 0 && (r = t.slice(0, c), a = t.slice(c, s > 0 ? s : t.length), i = e(a.slice(1))), s >= 0 && (r ??= t.slice(0, s), o = t.slice(s, t.length)), r = ar(r ?? t, n), {
		fullPath: r + a + o,
		path: r,
		query: i,
		hash: Jn(o)
	};
}
function Qn(e, t) {
	let n = t.query ? e(t.query) : "";
	return t.path + (n && "?") + n + (t.hash || "");
}
function $n(e, t) {
	return !t || !e.toLowerCase().startsWith(t.toLowerCase()) ? e : e.slice(t.length) || "/";
}
function er(e, t, n) {
	let r = t.matched.length - 1, i = n.matched.length - 1;
	return r > -1 && r === i && tr(t.matched[r], n.matched[i]) && nr(t.params, n.params) && e(t.query) === e(n.query) && t.hash === n.hash;
}
function tr(e, t) {
	return (e.aliasOf || e) === (t.aliasOf || t);
}
function nr(e, t) {
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (var n in e) if (!rr(e[n], t[n])) return !1;
	return !0;
}
function rr(e, t) {
	return Ge(e) ? ir(e, t) : Ge(t) ? ir(t, e) : (e && e.valueOf()) === (t && t.valueOf());
}
function ir(e, t) {
	return Ge(t) ? e.length === t.length && e.every((e, n) => e === t[n]) : e.length === 1 && e[0] === t;
}
function ar(e, t) {
	if (Wt(e)) return e;
	if (!e) return t;
	let n = t.split("/"), r = e.split("/"), i = r[r.length - 1];
	(i === ".." || i === ".") && r.push("");
	let a = n.length - 1, o, s;
	for (o = 0; o < r.length; o++) if (s = r[o], s !== ".") {
		if (s === "..") a > 1 && a--;
		else break;
	}
	return n.slice(0, a).join("/") + "/" + r.slice(o).join("/");
}
var or = {
	path: "/",
	name: void 0,
	params: {},
	query: {},
	hash: "",
	fullPath: "/",
	matched: [],
	meta: {},
	redirectedFrom: void 0
};
function sr(e) {
	let t = {};
	for (let n in or) Object.defineProperty(t, n, {
		get: () => e.value[n],
		enumerable: !0
	});
	return Pe(t);
}
function cr(e) {
	return typeof e == "string" || e && typeof e == "object";
}
function lr(e) {
	return typeof e == "string" || typeof e == "symbol";
}
function ur(e) {
	let t = Je(pe), n = Je(m), r = j(() => {
		let n = U(e.to);
		return t.resolve(n);
	}), i = j(() => {
		let { matched: e } = r.value, { length: t } = e, i = e[t - 1], a = n.matched;
		if (!i || !a.length) return -1;
		let o = a.findIndex(tr.bind(null, i));
		if (o > -1) return o;
		let s = gr(e[t - 2]);
		return t > 1 && gr(i) === s && a[a.length - 1].path !== s ? a.findIndex(tr.bind(null, e[t - 2])) : o;
	}), a = j(() => i.value > -1 && hr(n.params, r.value.params)), o = j(() => i.value > -1 && i.value === n.matched.length - 1 && nr(n.params, r.value.params));
	function s(n = {}) {
		if (mr(n)) {
			n.preventDefault?.();
			let r = t[U(e.replace) ? "replace" : "push"](U(e.to)).catch(_);
			return e.viewTransition && typeof document < "u" && "startViewTransition" in document && document.startViewTransition(() => r), r;
		}
		return Promise.resolve();
	}
	return {
		route: r,
		href: j(() => r.value.href),
		isActive: a,
		isExactActive: o,
		navigate: s
	};
}
function dr(e) {
	return e.length === 1 ? e[0] : e;
}
var fr = /* @__PURE__ */ W({
	name: "RouterLink",
	compatConfig: { MODE: 3 },
	props: {
		to: {
			type: [String, Object],
			required: !0
		},
		replace: Boolean,
		activeClass: String,
		exactActiveClass: String,
		custom: Boolean,
		ariaCurrentValue: {
			type: String,
			default: "page"
		},
		viewTransition: Boolean
	},
	useLink: ur,
	setup(e, { slots: t }) {
		let n = Ct(ur(e)), { options: r } = Je(pe), i = j(() => ({
			[_r(e.activeClass, r.linkActiveClass, "router-link-active")]: n.isActive,
			[_r(e.exactActiveClass, r.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
		}));
		return () => {
			let r = t.default && dr(t.default(n));
			return e.custom ? r : dt("a", {
				"aria-current": n.isExactActive ? e.ariaCurrentValue : null,
				href: n.href,
				onClick: n.navigate,
				class: i.value
			}, r);
		};
	}
}), pr = /\b_blank\b/i;
function mr(e, t = e.currentTarget) {
	return !(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || e.defaultPrevented || e.button || pr.test(t?.getAttribute?.("target") || ""));
}
function hr(e, t) {
	for (let n in t) {
		let r = t[n], i = e[n];
		if (Ge(r)) {
			if (!Ge(i) || i.length !== r.length || r.some((e, t) => e.valueOf() !== i[t].valueOf())) return !1;
		} else if (r !== i) return !1;
	}
	return !0;
}
function gr(e) {
	return e ? e.aliasOf ? e.aliasOf.path : e.path : "";
}
var _r = (e, t, n) => e ?? t ?? n;
// node_modules/vue-router/dist/devtools-74d8a8cd.js
function vr(e) {
	if (!e) {
		if (En) {
			let t = document.querySelector("base");
			e = t && t.getAttribute("href") || "/", e = e.replace(/^\w+:\/\/[^/]+/, "");
		} else e = "/";
	}
	return e[0] !== "/" && e[0] !== "#" && (e = "/" + e), Xn(e);
}
var yr = /^[^#]+#/;
function br(e, t) {
	return e.replace(yr, "#") + t;
}
function xr(e, t) {
	let n = document.documentElement.getBoundingClientRect(), r = e.getBoundingClientRect();
	return {
		behavior: t.behavior,
		left: r.left - n.left - (t.left || 0),
		top: r.top - n.top - (t.top || 0)
	};
}
function Sr(e) {
	let t;
	if ("el" in e) {
		let n = e.el, r = typeof n == "string" && n.startsWith("#"), i = typeof n == "string" ? r ? document.getElementById(n.slice(1)) : document.querySelector(n) : n;
		if (!i) return;
		t = xr(i, e);
	} else t = e;
	"scrollBehavior" in document.documentElement.style ? window.scrollTo(t) : window.scrollTo(t.left == null ? window.scrollX : t.left, t.top == null ? window.scrollY : t.top);
}
var Cr = "vue-router:scroll";
function wr() {
	try {
		return I({}, JSON.parse(sessionStorage[Cr]));
	} catch {
		return {};
	}
}
var Tr = /*#__PURE__*/ wr();
function Er() {
	try {
		sessionStorage[Cr] = JSON.stringify(Tr);
	} catch {}
}
function Dr(e, t) {
	let n = history.state?.position ?? window.navigation?.currentEntry?.index;
	return (n == null ? -1 : n - t) + e;
}
function Or(e, t = 0) {
	history.scrollRestoration === "manual" && (Tr[Dr(e, t)] = {
		left: window.scrollX,
		top: window.scrollY
	}, Er());
}
function kr(e) {
	let t = Dr(e, 0), n = Tr[t];
	return delete Tr[t], Er(), n;
}
function Ar(e, t = !1) {
	for (let n in Tr) {
		let r = parseInt(n, 10);
		(r === e || !t && r > e) && delete Tr[n];
	}
	Er();
}
function jr(e, t) {
	let { pathname: n, search: r, hash: i } = t, a = e.indexOf("#");
	if (a > -1) {
		let t = i.includes(e.slice(a)) ? e.slice(a).length : 1, n = i.slice(t);
		return n[0] !== "/" && (n = "/" + n), $n(n, "");
	}
	return $n(n, e) + r + i;
}
function Mr(e, t, n, r) {
	let i = [], a = [], o = null, s = ({ state: a }) => {
		let s = jr(e, location), c = n.value, l = t.value, u = 0;
		if (a) {
			if (n.value = s, t.value = a, o && o === c) {
				o = null;
				return;
			}
			u = l ? a.position - l.position : 0;
		} else t.value = I({}, l, {
			back: c,
			forward: null,
			position: l.position + 1
		}), r(s);
		i.forEach((e) => {
			e(n.value, c, {
				delta: u,
				type: "pop",
				direction: u ? u > 0 ? "forward" : "back" : ""
			});
		});
	};
	function c() {
		o = n.value;
	}
	function l(e) {
		i.push(e);
		let t = () => {
			let t = i.indexOf(e);
			t > -1 && i.splice(t, 1);
		};
		return a.push(t), t;
	}
	function u() {
		Or(n.value);
	}
	function d() {
		for (let e of a) e();
		a = [], window.removeEventListener("popstate", s), window.removeEventListener("pagehide", u);
	}
	return window.addEventListener("popstate", s), window.addEventListener("pagehide", u), {
		pauseListeners: c,
		listen: l,
		destroy: d
	};
}
function Nr(e, t, n, r = !1) {
	return {
		back: e,
		current: t,
		forward: n,
		replaced: r,
		position: window.history.length
	};
}
function Pr(e) {
	let { history: t, location: n } = window, r = { value: jr(e, n) }, i = { value: t.state };
	i.value || a(r.value, {
		back: null,
		current: r.value,
		forward: null,
		position: t.length - 1,
		replaced: !0
	}, !0);
	function a(r, a, o) {
		let s = e.indexOf("#"), c = s > -1 ? (n.host && document.querySelector("base") ? e : e.slice(s)) + r : "/." + e + r;
		try {
			t[o ? "replaceState" : "pushState"](a, "", c), i.value = a;
		} catch (e) {
			console.error(e), n[o ? "replace" : "assign"](c);
		}
	}
	function o(e, n) {
		let o = I({}, t.state, Nr(i.value.back, e, i.value.forward, !0), n, { position: i.value.position });
		a(e, o, !0), Ar(o.position, !0), r.value = e;
	}
	function s(e, n) {
		let o = I({}, i.value, t.state, { forward: e });
		a(o.current, o, !0), Ar(o.position), Or(o.current), a(e, I({}, Nr(r.value, e, null), { position: o.position + 1 }, n), !1), r.value = e;
	}
	return {
		location: r,
		state: i,
		push: s,
		replace: o
	};
}
function Fr(e) {
	e = vr(e);
	let t = Pr(e), n = Mr(e, t.state, t.location, t.replace);
	function r(e, t = !0) {
		t || n.pauseListeners(), history.go(e);
	}
	let i = I({
		location: "",
		base: e,
		go: r,
		createHref: br.bind(null, e)
	}, t, n);
	return Object.defineProperty(i, "location", {
		enumerable: !0,
		get: () => t.location.value
	}), Object.defineProperty(i, "state", {
		enumerable: !0,
		get: () => t.state.value
	}), i;
}
var Ir = {
	type: 0,
	value: ""
}, Lr = /[a-zA-Z0-9_]/;
function Rr(e) {
	if (!e) return [[]];
	if (e === "/") return [[Ir]];
	if (!Wt(e)) throw Error(`Invalid path "${e}"`);
	function t(e) {
		throw Error(`ERR (${n})/"${l}": ${e}`);
	}
	let n = 0, r = n, i = [], a;
	function o() {
		a && i.push(a), a = [];
	}
	let s = 0, c, l = "", u = "";
	function d() {
		if (!l) return;
		let r = a[a.length - 1];
		if (r?.type === 1 && r.repeatable) throw /* @__PURE__ */ SyntaxError(`Invalid path "${e}"`);
		if (n === 0) a.push({
			type: 0,
			value: l
		});
		else if (n === 1 || n === 2 || n === 3) {
			if (a.length && (c === "*" || c === "+")) throw /* @__PURE__ */ SyntaxError(`Invalid path "${e}"`);
			a.push({
				type: 1,
				value: l,
				regexp: u,
				repeatable: c === "*" || c === "+",
				optional: c === "*" || c === "?"
			});
		} else t("Invalid state to consume buffer");
		l = "";
	}
	function f() {
		l += c;
	}
	for (; s < e.length;) switch (c = e[s++], n) {
		case 0:
			c === "\\" ? (r = n, n = 4) : c === "/" ? (l && d(), o()) : c === ":" ? (d(), n = 1) : f();
			break;
		case 4:
			f(), n = r;
			break;
		case 1:
			c === "(" ? n = 2 : Lr.test(c) ? f() : (d(), n = 0, c !== "*" && c !== "?" && c !== "+" && s--);
			break;
		case 2:
			c === ")" ? u[u.length - 1] == "\\" ? u = u.slice(0, -1) + c : n = 3 : u += c;
			break;
		case 3:
			d(), n = 0, c !== "*" && c !== "?" && c !== "+" && s--, u = "";
			break;
		default: t("Unknown state");
	}
	return n === 2 && t(`Unfinished custom RegExp for param "${l}"`), d(), o(), i;
}
function zr(e) {
	let t = {};
	if (e === "" || e === "?") return t;
	let n = (e[0] === "?" ? e.slice(1) : e).split("&");
	for (let e = 0; e < n.length; ++e) {
		let r = n[e].replace(Mn, " "), i = r.indexOf("="), a = Jn(i < 0 ? r : r.slice(0, i)), o = i < 0 ? null : Jn(r.slice(i + 1));
		if (a in t) {
			let e = t[a];
			Ge(e) || (e = t[a] = [e]), e.push(o);
		} else t[a] = o;
	}
	return t;
}
function Br(e) {
	let t = "";
	for (let n in e) {
		let r = e[n];
		n = Gn(n), r == null ? r !== void 0 && (t += (t.length ? "&" : "") + n) : (Ge(r) ? r.map((e) => e && Wn(e)) : [r && Wn(r)]).forEach((e) => {
			e !== void 0 && (t += (t.length ? "&" : "") + n, e != null && (t += "=" + e));
		});
	}
	return t;
}
function Vr(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[n] = Ge(r) ? r.map((e) => e == null ? null : "" + e) : r == null ? r : "" + r);
	}
	return t;
}
function Hr() {
	let e = [];
	function t(t) {
		return e.push(t), () => {
			let n = e.indexOf(t);
			n > -1 && e.splice(n, 1);
		};
	}
	function n() {
		e = [];
	}
	return {
		add: t,
		list: () => e.slice(),
		reset: n
	};
}
function Ur(e, t, n) {
	if (Je(fe, null)) return;
	let r = e.value;
	if (!r) return;
	let i = r, a = () => {
		i[t].delete(n);
	};
	We(a), It(a), nt(() => {
		let r = e.value;
		r && (i = r), i[t].add(n);
	}), i[t].add(n);
}
function Wr(e) {
	Ur(Je(Bt, {}), "leaveGuards", e);
}
function Gr(e) {
	Ur(Je(Bt, {}), "updateGuards", e);
}
function Kr(e, t, n, r, i, a = (e) => e()) {
	let o = r && (r.enterCallbacks[i] = r.enterCallbacks[i] || []);
	return () => new Promise((s, c) => {
		let l = (e) => {
			e === !1 ? c(Lt(4, {
				from: n,
				to: t
			})) : e instanceof Error ? c(e) : cr(e) ? c(Lt(2, {
				from: t,
				to: e
			})) : (o && r.enterCallbacks[i] === o && typeof e == "function" && o.push(e), s());
		}, u = a(() => e.call(r ? r.instances[i] : void 0, t, n, l)), d = Promise.resolve(u);
		e.length < 3 && (d = d.then(l)), d.catch((e) => c(e));
	});
}
function qr(e, t) {
	return e.__vapor ? void 0 : (e.__vccOpts || e)[t];
}
function Jr(e, t, n, r, i = (e) => e()) {
	let a = [];
	for (let o of e) for (let e in o.components) {
		let s = o.components[e];
		if (t === "beforeRouteEnter" || o.instances[e]) {
			if (d(s)) {
				let c = qr(s, t);
				c && a.push(Kr(c, n, r, o, e, i));
			} else {
				let c = s();
				a.push(() => c.then((a) => {
					if (!a) throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);
					let s = Vt(a) ? a.default : a;
					o.mods[e] = a, o.components[e] = s;
					let c = qr(s, t);
					return c && Kr(c, n, r, o, e, i)();
				}));
			}
		}
	}
	return a;
}
function Yr(e, t) {
	let n = [], r = [], i = [], a = Math.max(t.matched.length, e.matched.length);
	for (let o = 0; o < a; o++) {
		let a = t.matched[o];
		a && (e.matched.find((e) => tr(e, a)) ? r.push(a) : n.push(a));
		let s = e.matched[o];
		s && (t.matched.find((e) => tr(e, s)) || i.push(s));
	}
	return [
		n,
		r,
		i
	];
}
// node_modules/vue-router/dist/RouterView-454b8f9c.js
var Xr = {
	name: {
		type: String,
		default: "default"
	},
	route: Object
};
function Zr(e) {
	let t = Je(ut), n = j(() => e.route || t.value), r = Je(ct, 0), i = j(() => {
		let e = U(r), { matched: t } = n.value, i;
		for (; (i = t[e]) && !i.components;) e++;
		return e;
	}), o = j(() => n.value.matched[i.value]);
	ve(ct, j(() => i.value + 1)), ve(Bt, o), ve(ut, n), ve(m, sr(n));
	let s = /* @__PURE__ */ new Set();
	ve(a, s);
	let c = Me(), l = or;
	return w(() => [
		c.value,
		o.value,
		e.name
	], ([e, t, n], [r, i, a]) => {
		t && i && i !== t && e && e === r && (t.leaveGuards.size || (t.leaveGuards = i.leaveGuards), t.updateGuards.size || (t.updateGuards = i.updateGuards)), !e || !t || i && tr(t, i) && r || (t.enterCallbacks[n] || []).forEach((t) => t(e));
	}, { flush: "post" }), [
		n,
		o,
		c,
		(e) => {
			if (l !== e && n.value === e) {
				let t = l;
				l = e;
				for (let n of s) n(e, t);
			}
		}
	];
}
var Qr = /*#__PURE__*/ W({
	name: "RouterView",
	inheritAttrs: !1,
	props: Xr,
	compatConfig: { MODE: 3 },
	setup(e, { attrs: t, slots: n }) {
		let [r, i, a, o, s] = Zr(e), { app: c } = Ot().appContext;
		return () => {
			let s = r.value, l = e.name, u = i.value, d = u && u.components[l];
			if (!d) return $r(n.default, {
				Component: d,
				route: s
			});
			let f = (e) => {
				u.instances[l] = a.value, mt(() => {
					for (; !e.el && e.component;) e = e.component.subTree;
					e.el?.getRootNode() === c._container.getRootNode() && o(s);
				});
			}, p = u.props[l], m = p ? p === !0 ? s.params : typeof p == "function" ? p(s) : p : null, h = dt(d, I({}, m, t, {
				onVnodeUnmounted: (e) => {
					e.component.isUnmounted && (u.instances[l] = null);
				},
				onVnodeMounted: f,
				onVnodeUpdated: f,
				ref: a
			}));
			return $r(n.default, {
				Component: h,
				route: s
			}) || h;
		};
	}
});
function $r(e, t) {
	if (!e) return null;
	let n = e(t);
	return n.length === 1 ? n[0] : n;
}
var ei = Qr;
// node_modules/vue-router/dist/useApi-d90e6499.js
function ti() {
	return Je(pe);
}
function ni(e) {
	return Je(m);
}
// node_modules/vue-router/dist/vue-router.js
function ri(e) {
	return e = location.host ? e || location.pathname + location.search : "", e.includes("#") || (e += "#"), Fr(e);
}
var ii = "[^/]+?", ai = {
	sensitive: !1,
	strict: !1,
	start: !0,
	end: !0
}, oi = /[.+*?^${}()[\]/\\|]/g;
function si(e, t) {
	let n = I({}, ai, t), r = [], i = n.start ? "^" : "", a = [], o = e.some((e) => e.some((e) => e.type === 1 && /\\[1-9k]/.test(e.regexp || "")));
	for (let t of e) {
		let e = t.length ? [] : [90];
		n.strict && !t.length && (i += "/");
		for (let r = 0; r < t.length; r++) {
			let s = t[r], c = 40 + (n.sensitive ? .25 : 0);
			if (s.type === 0) r || (i += "/"), i += s.value.replace(oi, "\\$&"), c += 40;
			else if (s.type === 1) {
				let { value: e, repeatable: n, optional: l, regexp: u } = s;
				a.push({
					name: e,
					repeatable: n,
					optional: l
				});
				let d = u || ii;
				if (d !== ii) {
					c += 10;
					try {
						RegExp(`(${d})`);
					} catch (t) {
						throw Error(`Invalid custom RegExp for param "${e}" (${d}): ` + t.message);
					}
				}
				let f = n && d !== ".+" && d !== ".*" ? `((?:${d})(?:/(?:${d}))*)` : `(${d})`, p = t[r + 1], m = t[r + 2];
				o || u || n || !m || m.type !== 1 || m.regexp || p.type !== 0 || (f = `([^/](?:(?!${p.value.replace(oi, "\\$&")})[^/])*)`), r || (f = l && t.length < 2 ? `(?:/${f})` : "/" + f), l && (f += "?"), i += f, c += 20, l && (c += -8), n && (c += -20), d === ".*" && (c += -50);
			}
			e.push(c);
		}
		r.push(e);
	}
	if (n.strict && n.end) {
		let e = r.length - 1;
		r[e][r[e].length - 1] += .7000000000000001;
	}
	n.strict || (i += "/?"), n.end ? i += "$" : n.strict && !i.endsWith("/") && (i += "(?:/|$)");
	let s = new RegExp(i, n.sensitive ? "" : "i");
	function c(e) {
		let t = e.match(s), n = {};
		if (!t) return null;
		for (let e = 1; e < t.length; e++) {
			let r = t[e] || "", i = a[e - 1];
			n[i.name] = r && i.repeatable ? r.split("/") : r;
		}
		return n;
	}
	function l(t) {
		let n = "", r = !1;
		for (let i of e) {
			r && n.endsWith("/") || (n += "/"), r = !1;
			for (let e of i) if (e.type === 0) n += e.value;
			else if (e.type === 1) {
				let { value: a, repeatable: o, optional: s } = e, c = a in t ? t[a] : "";
				if (Ge(c) && !o) throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);
				let l = Ge(c) ? c.join("/") : c;
				if (!l) {
					if (s) i.length < 2 && (n.endsWith("/") ? n = n.slice(0, -1) : r = !0);
					else throw Error(`Missing required param "${a}"`);
				}
				n += l;
			}
		}
		return n || "/";
	}
	return {
		re: s,
		score: r,
		keys: a,
		parse: c,
		stringify: l
	};
}
function ci(e, t) {
	let n = 0;
	for (; n < e.length && n < t.length;) {
		let r = t[n] - e[n];
		if (r) return r;
		n++;
	}
	return e.length < t.length ? e.length === 1 && e[0] === 80 ? -1 : 1 : e.length > t.length ? t.length === 1 && t[0] === 80 ? 1 : -1 : 0;
}
function li(e, t) {
	let n = 0, r = e.score, i = t.score;
	for (; n < r.length && n < i.length;) {
		let e = ci(r[n], i[n]);
		if (e) return e;
		n++;
	}
	if (Math.abs(i.length - r.length) === 1) {
		if (ui(r)) return 1;
		if (ui(i)) return -1;
	}
	return i.length - r.length;
}
function ui(e) {
	let t = e[e.length - 1];
	return e.length > 0 && t[t.length - 1] < 0;
}
var di = {
	strict: !1,
	end: !0,
	sensitive: !1
};
function fi(e, t, n) {
	let r = si(Rr(e.path), n), i = I(r, {
		record: e,
		parent: t,
		children: [],
		alias: []
	});
	return t && !i.record.aliasOf == !t.record.aliasOf && t.children.push(i), i;
}
function pi(e, t) {
	let n = [], r = /* @__PURE__ */ new Map();
	t = xe(di, t);
	function i(e) {
		return r.get(e);
	}
	function a(e, n, r) {
		let i = !r, s = hi(e);
		s.aliasOf = r && r.record;
		let l = xe(t, e), u = [s];
		if ("alias" in e) {
			let t = typeof e.alias == "string" ? [e.alias] : e.alias;
			for (let e of t) u.push(hi(I({}, s, {
				components: r ? r.record.components : s.components,
				path: e,
				aliasOf: r ? r.record : s
			})));
		}
		let d, f;
		for (let t of u) {
			let { path: u } = t;
			if (n && !Wt(u)) {
				let e = n.record.path, r = e[e.length - 1] === "/" ? "" : "/";
				t.path = n.record.path + (u && r + u);
			}
			if (d = fi(t, n, l), r ? r.alias.push(d) : (f ||= d, f !== d && f.alias.push(d), i && e.name && !_i(d) && o(e.name)), Si(d) && c(d), s.children) {
				let e = s.children;
				for (let t = 0; t < e.length; t++) a(e[t], d, r && r.children[t]);
			}
			r ||= d;
		}
		return f ? () => {
			o(f);
		} : _;
	}
	function o(e) {
		if (lr(e)) {
			let t = r.get(e);
			t && (r.delete(e), n.splice(n.indexOf(t), 1), t.children.forEach(o), t.alias.forEach(o));
		} else {
			let t = n.indexOf(e);
			t > -1 && (n.splice(t, 1), e.record.name && r.delete(e.record.name)), e.children.forEach(o), e.alias.forEach(o);
		}
	}
	function s() {
		return n;
	}
	function c(e) {
		let t = bi(e, n);
		n.splice(t, 0, e), e.record.name && !_i(e) && r.set(e.record.name, e);
	}
	function l(e, t) {
		let i, a = {}, o, s;
		if ("name" in e && e.name) {
			if (i = r.get(e.name), !i) throw Lt(1, { location: e });
			s = i.record.name;
			let n = mi(t.params, i.keys.filter((e) => !e.optional).concat(i.parent ? i.parent.keys.filter((e) => e.optional) : []).map((e) => e.name));
			a = I({}, n, e.params && mi(e.params, i.keys.map((e) => e.name))), yi(i, a, n), o = i.stringify(a);
		} else if (e.path != null) o = e.path, i = n.find((e) => e.re.test(o)), i && (a = i.parse(o), s = i.record.name, i.keys.forEach((e) => {
			e.optional && !a[e.name] && delete a[e.name];
		}));
		else {
			if (i = t.name ? r.get(t.name) : n.find((e) => e.re.test(t.path)), !i) throw Lt(1, {
				location: e,
				currentLocation: t
			});
			s = i.record.name, a = I({}, t.params, e.params), yi(i, a, t.params), o = i.stringify(a);
		}
		let c = [], l = i;
		for (; l;) c.unshift(l.record), l = l.parent;
		return {
			name: s,
			path: o,
			params: a,
			matched: c,
			meta: vi(c)
		};
	}
	e.forEach((e) => a(e));
	function u() {
		n.length = 0, r.clear();
	}
	return {
		addRoute: a,
		resolve: l,
		removeRoute: o,
		clearRoutes: u,
		getRoutes: s,
		getRecordMatcher: i
	};
}
function mi(e, t) {
	let n = {};
	for (let r of t) r in e && (n[r] = e[r]);
	return n;
}
function hi(e) {
	let t = {
		path: e.path,
		redirect: e.redirect,
		name: e.name,
		meta: e.meta || {},
		aliasOf: e.aliasOf,
		beforeEnter: e.beforeEnter,
		props: gi(e),
		children: e.children || [],
		instances: {},
		leaveGuards: /* @__PURE__ */ new Set(),
		updateGuards: /* @__PURE__ */ new Set(),
		enterCallbacks: {},
		components: "components" in e ? e.components || null : e.component && { default: e.component }
	};
	return Object.defineProperty(t, "mods", { value: {} }), t;
}
function gi(e) {
	let t = {}, n = e.props || !1;
	if ("component" in e) t.default = n;
	else for (let r in e.components) t[r] = typeof n == "object" ? n[r] : n;
	return t;
}
function _i(e) {
	for (; e;) {
		if (e.record.aliasOf) return !0;
		e = e.parent;
	}
	return !1;
}
function vi(e) {
	return e.reduce((e, t) => I(e, t.meta), {});
}
function yi(e, t, n) {
	for (let r in t) if (t[r] == null) {
		let i = e.keys.find((e) => e.name === r);
		i && !i.optional && r in n ? t[r] = n[r] : delete t[r];
	}
}
function bi(e, t) {
	let n = 0, r = t.length;
	for (; n !== r;) {
		let i = n + r >> 1;
		li(e, t[i]) < 0 ? r = i : n = i + 1;
	}
	let i = xi(e);
	return i && (r = t.lastIndexOf(i, r - 1)), r;
}
function xi(e) {
	let t = e;
	for (; t = t.parent;) if (Si(t) && li(e, t) === 0) return t;
}
function Si({ record: e }) {
	return !!(e.name || e.components && Object.keys(e.components).length || e.redirect);
}
function Ci(e) {
	let t = e.matcher || pi(e.routes, e), n = e.parseQuery || zr, r = e.stringifyQuery || Br, i = e.history, a = Hr(), o = Hr(), s = Hr(), c = Me(or), l = Me(0), u = or;
	En && e.scrollBehavior && "scrollRestoration" in history && (history.scrollRestoration = "manual");
	let d = et.bind(null, (e) => "" + e), f = et.bind(null, (e) => e == null ? e : qn(e)), p = et.bind(null, Jn);
	function h(e, n) {
		let r, i;
		lr(e) ? (r = t.getRecordMatcher(e), i = n) : i = e;
		let a = t.addRoute(i, r);
		return l.value++, () => {
			a(), l.value++;
		};
	}
	function g(e) {
		let n = t.getRecordMatcher(e);
		n && (t.removeRoute(n), l.value++);
	}
	function v() {
		t.clearRoutes(), l.value++;
	}
	function y() {
		return t.getRoutes().map((e) => e.record);
	}
	function ee(e) {
		return !!t.getRecordMatcher(e);
	}
	function b(e, a) {
		if (l.value, typeof e == "string") {
			a ||= e.startsWith("/") ? or : c.value;
			let r = Zn(n, e, a.path), o = t.resolve({ path: r.path }, a), s = i.createHref(r.fullPath);
			return I(r, o, {
				params: p(o.params),
				redirectedFrom: void 0,
				href: s
			});
		}
		a = I({}, a || (e.path != null && e.path.startsWith("/") && !("name" in e && e.name) ? or : c.value));
		let o;
		e.path == null ? (o = I({}, e, { params: f(e.params) }), a.params = f(a.params)) : o = I({}, e, { path: Zn(n, e.path, a.path).path });
		let s = t.resolve(o, a), u = e.hash || "";
		s.params = d(p(s.params));
		let m = Qn(r, I({}, e, {
			hash: Un(u),
			path: s.path
		})), h = i.createHref(m);
		return I({
			fullPath: m,
			hash: u,
			query: r === Br ? Vr(e.query) : e.query || {}
		}, s, {
			redirectedFrom: void 0,
			href: h
		});
	}
	function x(e) {
		return typeof e == "string" ? Zn(n, e, c.value.path) : I({}, e);
	}
	function S(e, t) {
		if (u !== e) return Lt(8, {
			from: t,
			to: e
		});
	}
	function te(e) {
		return re(e);
	}
	function ne(e) {
		return te(I(x(e), { replace: !0 }));
	}
	function C(e, t) {
		let n = e.matched[e.matched.length - 1];
		if (n && n.redirect) {
			let { redirect: r } = n, i = typeof r == "function" ? r(e, t) : r;
			return typeof i == "string" && (i = i.includes("?") || i.includes("#") ? i = x(i) : { path: i }, i.params = {}), I({
				query: e.query,
				hash: e.hash,
				params: i.path == null ? e.params : {}
			}, i);
		}
	}
	function re(e, t) {
		let n = u = b(e), i = c.value, a = e.state, o = e.force, s = e.replace === !0, l = C(n, i);
		if (l) return re(I(x(l), {
			state: typeof l == "object" ? I({}, a, l.state) : a,
			force: o,
			replace: s
		}), t || n);
		let d = n;
		d.redirectedFrom = t;
		let f;
		return !o && er(r, i, n) && (f = Lt(16, {
			to: d,
			from: i
		}), ue(i, i)), (f ? Promise.resolve(f) : T(d, i)).catch((e) => ye(e) ? ye(e, 2) ? e : A(e) : ce(e, d, i)).then((e) => {
			if (e) {
				if (ye(e, 2)) return re(I({ replace: s }, x(e.to), {
					state: typeof e.to == "object" ? I({}, a, e.to.state) : a,
					force: o
				}), t || d);
			} else e = D(d, i, !0, s, a);
			return E(d, i, e), e;
		});
	}
	function w(e, t) {
		let n = S(e, t);
		return n ? Promise.reject(n) : Promise.resolve();
	}
	function ie(e) {
		let t = me.values().next().value;
		return t && typeof t.runWithContext == "function" ? t.runWithContext(e) : e();
	}
	function T(e, t) {
		let n, [r, i, s] = Yr(e, t);
		n = Jr(r.reverse(), "beforeRouteLeave", e, t);
		for (let i of r) i.leaveGuards.forEach((r) => {
			n.push(Kr(r, e, t));
		});
		let c = w.bind(null, e, t);
		return n.push(c), ge(n).then(() => {
			n = [];
			for (let r of a.list()) n.push(Kr(r, e, t));
			return n.push(c), ge(n);
		}).then(() => {
			n = Jr(i, "beforeRouteUpdate", e, t);
			for (let r of i) r.updateGuards.forEach((r) => {
				n.push(Kr(r, e, t));
			});
			return n.push(c), ge(n);
		}).then(() => {
			n = [];
			for (let r of s) if (r.beforeEnter) {
				if (Ge(r.beforeEnter)) for (let i of r.beforeEnter) n.push(Kr(i, e, t));
				else n.push(Kr(r.beforeEnter, e, t));
			}
			return n.push(c), ge(n);
		}).then(() => (e.matched.forEach((e) => e.enterCallbacks = {}), n = Jr(s, "beforeRouteEnter", e, t, ie), n.push(c), ge(n))).then(() => {
			n = [];
			for (let r of o.list()) n.push(Kr(r, e, t));
			return n.push(c), ge(n);
		}).catch((e) => ye(e, 8) ? e : Promise.reject(e));
	}
	function E(e, t, n) {
		s.list().forEach((r) => ie(() => r(e, t, n)));
	}
	function D(e, t, n, r, a) {
		let o = S(e, t);
		if (o) return o;
		let s = t === or, l = En && (s || !n) && kr(e.fullPath);
		n && (r || s ? i.replace(e.fullPath, a) : i.push(e.fullPath, a)), c.value = e, ue(e, t, l), A();
	}
	let ae;
	function O() {
		ae ||= i.listen((e, t, n) => {
			if (!he.listening) return;
			let r = b(e), a = C(r, he.currentRoute.value);
			if (a) {
				re(I(a, {
					replace: !0,
					force: !0
				}), r).catch(_);
				return;
			}
			u = r;
			let o = c.value;
			En && n.delta && Or(o.fullPath, n.delta), T(r, o).catch((e) => ye(e, 12) ? e : ye(e, 2) ? (re(I(x(e.to), { force: !0 }), r).then((e) => {
				ye(e, 20) && !n.delta && n.type === "pop" && i.go(-1, !1);
			}).catch(_), Promise.reject()) : (n.delta && i.go(-n.delta, !1), ce(e, r, o))).then((e) => {
				e ||= D(r, o, !1), e && (n.delta && !ye(e, 8) ? i.go(-n.delta, !1) : n.type === "pop" && ye(e, 20) && i.go(-1, !1)), E(r, o, e);
			}).catch(_);
		});
	}
	let oe = Hr(), se = Hr(), k;
	function ce(e, t, n) {
		A(e);
		let r = se.list();
		return r.length ? r.forEach((r) => r(e, t, n)) : console.error(e), Promise.reject(e);
	}
	function le() {
		return k && c.value !== or ? Promise.resolve() : new Promise((e, t) => {
			oe.add([e, t]);
		});
	}
	function A(e) {
		return k || (k = !e, O(), oe.list().forEach(([t, n]) => e ? n(e) : t()), oe.reset()), e;
	}
	function ue(t, n, r) {
		let { scrollBehavior: i } = e;
		return !En || !i ? Promise.resolve() : mt().then(() => i(t, n, r || null)).then((e) => t === c.value && e && Sr(e)).catch((e) => t === c.value && ce(e, t, n));
	}
	let de = (e) => i.go(e), fe, me = /* @__PURE__ */ new Set(), he = {
		currentRoute: c,
		listening: !0,
		addRoute: h,
		removeRoute: g,
		clearRoutes: v,
		hasRoute: ee,
		getRoutes: y,
		resolve: b,
		options: e,
		push: te,
		replace: ne,
		go: de,
		back: () => de(-1),
		forward: () => de(1),
		beforeEach: a.add,
		beforeResolve: o.add,
		afterEach: s.add,
		onError: se.add,
		isReady: le,
		install(e) {
			e.vapor || (e.component("RouterLink", fr), e.component("RouterView", ei)), e.config.globalProperties.$router = he, Object.defineProperty(e.config.globalProperties, "$route", {
				enumerable: !0,
				get: () => U(c)
			}), En && !fe && c.value === or && (fe = !0, te(i.location).catch((e) => {})), e.provide(pe, he), e.provide(m, sr(c)), e.provide(ut, c);
			let t = e.unmount;
			me.add(e), e.unmount = function() {
				me.delete(e), me.size < 1 && (u = or, ae && ae(), ae = null, c.value = or, fe = !1, k = !1), t();
			};
		}
	};
	function ge(e) {
		return e.reduce((e, t) => e.then(() => ie(t)), Promise.resolve());
	}
	return he;
}
// node_modules/@nextcloud/vue/dist/chunks/constants2.mjs
var wi = /* @__PURE__ */ Symbol.for("NcContent:setHasAppNavigation"), Ti = /* @__PURE__ */ Symbol.for("NcContent:selector");
// node_modules/@nextcloud/vue/dist/chunks/NcContent.mjs
e(qe);
var Ei = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM140 44C132.268 44 126 50.268 126 58V292C126 299.732 132.268 306 140 306H372C379.732 306 386 299.732 386 292V58C386 50.268 379.732 44 372 44H140Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", Di = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM112 44C119.732 44 126 50.268 126 58V292C126 299.732 119.732 306 112 306H20C12.268 306 6 299.732 6 292V58C6 50.268 12.268 44 20 44H112Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", Oi = { class: "vue-skip-actions__container" }, ki = { class: "vue-skip-actions__headline" }, Ai = { class: "vue-skip-actions__buttons" }, ji = /* @__PURE__ */ xt(/* @__PURE__ */ W({
	__name: "NcContent",
	props: { appName: {} },
	setup(e) {
		let t = e;
		ve(wi, c), ve(Ti, "#content-vue"), ve("appName", j(() => t.appName));
		let r = Pt(), i = T(!1), a = T(), o = j(() => a.value === "navigation" ? Di : Ei);
		$e(() => {
			let e = document.getElementById("skip-actions");
			e && (e.innerHTML = "", e.classList.add("vue-skip-actions"));
		});
		function s() {
			le("toggle-navigation", { open: !0 }), mt(() => {
				window.location.hash = "app-navigation-vue", document.getElementById("app-navigation-vue").focus();
			});
		}
		function c(e) {
			i.value = e, a.value ||= "navigation";
		}
		return (t, c) => (Y(), H("div", {
			id: "content-vue",
			class: q(["content", [`app-${e.appName.toLowerCase()}`, { "content--legacy": U(rt) }]])
		}, [(Y(), R(Re, { to: "#skip-actions" }, [n("div", Oi, [
			n("div", ki, G(U(z)("Keyboard navigation help")), 1),
			n("div", Ai, [X(L(B, {
				href: "#app-navigation-vue",
				variant: "tertiary",
				onClick: Fe(s, ["prevent"]),
				onFocusin: c[0] ||= (e) => a.value = "navigation",
				onMouseover: c[1] ||= (e) => a.value = "navigation"
			}, {
				default: N(() => [V(G(U(z)("Skip to app navigation")), 1)]),
				_: 1
			}, 512), [[wt, i.value]]), L(B, {
				href: "#app-content-vue",
				variant: "tertiary",
				onFocusin: c[2] ||= (e) => a.value = "content",
				onMouseover: c[3] ||= (e) => a.value = "content"
			}, {
				default: N(() => [V(G(U(z)("Skip to main content")), 1)]),
				_: 1
			})]),
			X(L(Ye, {
				class: "vue-skip-actions__image",
				svg: o.value,
				size: "auto"
			}, null, 8, ["svg"]), [[wt, !U(r)]])
		])])), zt(t.$slots, "default", {}, void 0, !0)], 2));
	}
}), [["__scopeId", "data-v-8ad15cd8"]]), Mi = { name: "NcAppNavigationList" }, Ni = { class: "app-navigation-list" };
function Pi(e, t, n, r, i, a) {
	return Y(), H("ul", Ni, [zt(e.$slots, "default", {}, void 0, !0)]);
}
var Fi = /* @__PURE__ */ xt(Mi, [["render", Pi], ["__scopeId", "data-v-d72957ed"]]);
// node_modules/@nextcloud/vue/dist/chunks/NcAppNavigation.mjs
e(Et);
var Ii = { class: "app-navigation-toggle-wrapper" }, Li = /* @__PURE__ */ xt(/* @__PURE__ */ W({
	__name: "NcAppNavigationToggle",
	props: {
		open: {
			type: Boolean,
			required: !0
		},
		openModifiers: {}
	},
	emits: ["update:open"],
	setup(e) {
		let t = ce(e, "open"), n = j(() => t.value ? z("Close navigation") : z("Open navigation"));
		return (e, r) => (Y(), H("div", Ii, [L(U(B), {
			class: "app-navigation-toggle",
			"aria-controls": "app-navigation-vue",
			"aria-expanded": t.value ? "true" : "false",
			"aria-label": n.value,
			title: n.value,
			variant: "tertiary",
			onClick: r[0] ||= (e) => t.value = !t.value
		}, {
			icon: N(() => [L(Ye, {
				path: U(ie),
				directional: ""
			}, null, 8, ["path"])]),
			_: 1
		}, 8, [
			"aria-expanded",
			"aria-label",
			"title"
		])]));
	}
}), [["__scopeId", "data-v-e8177cc7"]]), Ri = [
	"aria-hidden",
	"aria-label",
	"aria-labelledby",
	"inert"
], zi = { class: "app-navigation__search" }, Bi = /* @__PURE__ */ xt(/* @__PURE__ */ W({
	__name: "NcAppNavigation",
	props: {
		ariaLabel: {},
		ariaLabelledby: {}
	},
	setup(e) {
		let t = e, r, i = Je(wi, () => y("NcAppNavigation is not mounted inside NcContent, this is probably an error."), !1), a = me("appNavigationContainer"), s = Pt(), c = T(!s.value), l = j(() => s.value && c.value);
		se(() => {
			!t.ariaLabel && !t.ariaLabelledby && y("NcAppNavigation requires either `ariaLabel` or `ariaLabelledby` to be set for accessibility.");
		}), w(s, (e) => {
			c.value = !e, le("navigation-toggled", { open: c.value });
		}), w(l, () => {
			f();
		}), Ut(() => {
			i(!0), ue("toggle-navigation", d), le("navigation-toggled", { open: c.value }), r = ge(a.value, {
				allowOutsideClick: !0,
				clickOutsideDeactivates: () => (s.value && (r.deactivate({ returnFocus: !1 }), u(!1)), !1),
				fallbackFocus: a.value,
				trapStack: o(),
				escapeDeactivates: !1
			}), f();
		}), We(() => {
			i(!1), he("toggle-navigation", d), r.deactivate();
		});
		function u(e) {
			if (c.value === e) {
				le("navigation-toggled", { open: c.value });
				return;
			}
			c.value = e === void 0 ? !c.value : e;
			let t = getComputedStyle(document.body), n = parseInt(t.getPropertyValue("--animation-slow")) || 200;
			setTimeout(() => {
				le("navigation-toggled", { open: c.value });
			}, 1.5 * n);
		}
		function d({ open: e }) {
			return u(e);
		}
		function f() {
			l.value ? r.activate() : r.deactivate();
		}
		function p() {
			s.value && u(!1);
		}
		return (t, r) => (Y(), H("div", {
			ref: "appNavigationContainer",
			class: q(["app-navigation", {
				"app-navigation--closed": !c.value,
				"app-navigation--legacy": U(rt)
			}])
		}, [n("nav", {
			id: "app-navigation-vue",
			"aria-hidden": c.value ? "false" : "true",
			"aria-label": e.ariaLabel || void 0,
			"aria-labelledby": e.ariaLabelledby || void 0,
			class: "app-navigation__content",
			inert: !c.value || void 0,
			onKeydown: E(p, ["esc"])
		}, [
			n("div", zi, [zt(t.$slots, "search", {}, void 0, !0)]),
			n("div", { class: q(["app-navigation__body", { "app-navigation__body--no-list": !t.$slots.list }]) }, [zt(t.$slots, "default", {}, void 0, !0)], 2),
			t.$slots.list ? (Y(), R(Fi, {
				key: 0,
				class: "app-navigation__list"
			}, {
				default: N(() => [zt(t.$slots, "list", {}, void 0, !0)]),
				_: 3
			})) : J("", !0),
			zt(t.$slots, "footer", {}, void 0, !0)
		], 40, Ri), L(Li, {
			open: c.value,
			"onUpdate:open": u
		}, null, 8, ["open"])], 2));
	}
}), [["__scopeId", "data-v-afbf8e82"]]), Vi = {
	name: "ChevronUpIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Hi = ["aria-hidden", "aria-label"], Ui = [
	"fill",
	"width",
	"height"
], Wi = { key: 0 };
function Gi(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-up-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Wi, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, Ui))], 16, Hi);
}
var Ki = /* @__PURE__ */ xt(Vi, [["render", Gi]]), qi = {
	name: "ArrowRightIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Ji = ["aria-hidden", "aria-label"], Yi = [
	"fill",
	"width",
	"height"
], Xi = { key: 0 };
function Zi(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Xi, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z" }, null, -1)], 8, Yi))], 16, Ji);
}
var Qi = /* @__PURE__ */ xt(qi, [["render", Zi]]);
// node_modules/@nextcloud/vue/dist/chunks/NcInputConfirmCancel.mjs
e(_t);
var $i = {
	name: "NcInputConfirmCancel",
	components: {
		IconArrowRight: Qi,
		IconClose: M,
		NcButton: B
	},
	props: {
		primary: {
			default: !1,
			type: Boolean
		},
		placeholder: {
			default: "",
			type: String
		},
		modelValue: {
			default: "",
			type: String
		}
	},
	emits: [
		"cancel",
		"confirm",
		"update:modelValue"
	],
	setup() {
		return { isLegacy34: rt };
	},
	data() {
		return {
			labelConfirm: z("Confirm changes"),
			labelCancel: z("Cancel changes")
		};
	},
	computed: { valueModel: {
		get() {
			return this.modelValue;
		},
		set(e) {
			this.$emit("update:modelValue", e);
		}
	} },
	methods: {
		confirm() {
			this.$emit("confirm");
		},
		cancel() {
			this.$emit("cancel");
		},
		focusInput() {
			this.$refs.input.focus();
		}
	}
}, ea = ["placeholder"];
function ta(e, t, r, i, a, o) {
	let s = be("IconArrowRight"), c = be("NcButton"), l = be("IconClose");
	return Y(), H("div", { class: q(["app-navigation-input-confirm", { "app-navigation-input-confirm--legacy": i.isLegacy34 }]) }, [n("form", {
		onSubmit: t[1] ||= Fe((...e) => o.confirm && o.confirm(...e), ["prevent"]),
		onKeydown: t[2] ||= E(Fe((...e) => o.cancel && o.cancel(...e), [
			"exact",
			"stop",
			"prevent"
		]), ["esc"]),
		onClick: t[3] ||= Fe(() => {}, ["stop", "prevent"])
	}, [
		X(n("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.valueModel = e,
			type: "text",
			class: "app-navigation-input-confirm__input",
			placeholder: r.placeholder
		}, null, 8, ea), [[O, o.valueModel]]),
		L(c, {
			"aria-label": a.labelConfirm,
			type: "submit",
			variant: "primary",
			onClick: Fe(o.confirm, ["stop", "prevent"])
		}, {
			icon: N(() => [L(s, { size: 20 })]),
			_: 1
		}, 8, ["aria-label", "onClick"]),
		L(c, {
			"aria-label": a.labelCancel,
			type: "reset",
			variant: r.primary ? "primary" : "tertiary",
			onClick: Fe(o.cancel, ["stop", "prevent"])
		}, {
			icon: N(() => [L(l, { size: 20 })]),
			_: 1
		}, 8, [
			"aria-label",
			"variant",
			"onClick"
		])
	], 32)], 2);
}
var na = /* @__PURE__ */ xt($i, [["render", ta], ["__scopeId", "data-v-6926a0b8"]]), ra = /* @__PURE__ */ W({
	__name: "NcVNodes",
	props: { vnodes: {} },
	setup(e) {
		let t = e, n = A();
		function r() {
			let e = t.vnodes || n.default?.({});
			return Array.isArray(e) ? i(e) : e;
		}
		function i(e) {
			return e.length === 1 ? e[0] : e;
		}
		return (e, t) => (Y(), R(p(r)));
	}
}), ia = {
	name: "PencilIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, aa = ["aria-hidden", "aria-label"], oa = [
	"fill",
	"width",
	"height"
], sa = { key: 0 };
function ca(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon pencil-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", sa, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z" }, null, -1)], 8, oa))], 16, aa);
}
var la = /* @__PURE__ */ xt(ia, [["render", ca]]), ua = {
	name: "UndoIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, da = ["aria-hidden", "aria-label"], fa = [
	"fill",
	"width",
	"height"
], pa = { key: 0 };
function ma(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon undo-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", pa, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z" }, null, -1)], 8, fa))], 16, da);
}
var ha = /* @__PURE__ */ xt(ua, [["render", ma]]);
e(ot);
var ga = {
	name: "NcAppNavigationIconCollapsible",
	components: {
		NcButton: B,
		ChevronDown: Gt,
		ChevronUp: Ki
	},
	props: {
		open: {
			type: Boolean,
			required: !0
		},
		active: {
			type: Boolean,
			required: !0
		}
	},
	emits: ["click"],
	setup() {
		return { isLegacy34: rt };
	},
	computed: { labelButton() {
		return this.open ? z("Collapse menu") : z("Open menu");
	} },
	methods: { onClick(e) {
		this.$emit("click", e);
	} }
};
function _a(e, t, n, r, i, a) {
	let o = be("ChevronUp"), s = be("ChevronDown"), c = be("NcButton");
	return Y(), R(c, {
		class: q(["icon-collapse", {
			"icon-collapse--active": n.active,
			"icon-collapse--open": n.open
		}]),
		"aria-label": a.labelButton,
		variant: n.active && r.isLegacy34 ? "tertiary-on-primary" : "tertiary",
		onClick: a.onClick
	}, {
		icon: N(() => [n.open ? (Y(), R(o, {
			key: 0,
			size: 20
		})) : (Y(), R(s, {
			key: 1,
			size: 20
		}))]),
		_: 1
	}, 8, [
		"class",
		"aria-label",
		"variant",
		"onClick"
	]);
}
var va = /* @__PURE__ */ xt(ga, [["render", _a], ["__scopeId", "data-v-cfbd3794"]]);
e(Ue, ft);
var ya = {
	name: "NcAppNavigationItem",
	components: {
		NcActions: de,
		NcActionButton: re,
		NcAppNavigationIconCollapsible: va,
		NcInputConfirmCancel: na,
		NcLoadingIcon: f,
		NcVNodes: ra,
		Pencil: la,
		Undo: ha
	},
	props: {
		active: {
			type: Boolean,
			default: !1
		},
		name: {
			type: String,
			required: !0
		},
		title: {
			type: String,
			default: null
		},
		id: {
			type: String,
			default: () => oe(),
			validator: (e) => e.trim() !== ""
		},
		icon: {
			type: String,
			default: ""
		},
		loading: {
			type: Boolean,
			default: !1
		},
		to: {
			type: [String, Object],
			default: null
		},
		href: {
			type: String,
			default: null
		},
		allowCollapse: {
			type: Boolean,
			default: !1
		},
		editable: {
			type: Boolean,
			default: !1
		},
		editLabel: {
			type: String,
			default: ""
		},
		editPlaceholder: {
			type: String,
			default: ""
		},
		pinned: {
			type: Boolean,
			default: !1
		},
		undo: {
			type: Boolean,
			default: !1
		},
		open: {
			type: Boolean,
			default: !1
		},
		menuOpen: {
			type: Boolean,
			default: !1
		},
		forceMenu: {
			type: Boolean,
			default: !1
		},
		menuIcon: {
			type: String,
			default: void 0
		},
		menuPlacement: {
			type: String,
			default: "bottom"
		},
		ariaDescription: {
			type: String,
			default: null
		},
		forceDisplayActions: {
			type: Boolean,
			default: !1
		},
		inlineActions: {
			type: Number,
			default: 0
		}
	},
	emits: [
		"update:menuOpen",
		"update:open",
		"update:name",
		"click",
		"undo"
	],
	setup() {
		return {
			isMobile: Pt(),
			isLegacy34: rt
		};
	},
	data() {
		return {
			actionsBoundariesElement: void 0,
			editingValue: "",
			opened: this.open,
			editingActive: !1,
			menuOpenLocalValue: !1,
			focused: !1
		};
	},
	computed: {
		isRouterLink() {
			return this.to && !this.href;
		},
		canHaveChildren() {
			return this.$parent.$options._componentTag !== "AppNavigationItem";
		},
		editButtonAriaLabel() {
			return this.editLabel ? this.editLabel : z("Edit item");
		},
		undoButtonAriaLabel() {
			return z("Undo changes");
		}
	},
	watch: { open(e) {
		this.opened = e;
	} },
	mounted() {
		this.actionsBoundariesElement = document.querySelector("#content-vue") || void 0;
	},
	methods: {
		onMenuToggle(e) {
			this.$emit("update:menuOpen", e), this.menuOpenLocalValue = e;
		},
		toggleCollapse() {
			this.opened = !this.opened, this.$emit("update:open", this.opened);
		},
		onClick(e, t, n) {
			this.$emit("click", e), this.to === null && this.href === null && this.allowCollapse && this.$slots.default && (this.toggleCollapse(), e.preventDefault()), e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || n && (t?.(e), e.preventDefault(), this.isMobile && le("toggle-navigation", { open: !1 }));
		},
		handleEdit() {
			this.editingValue = this.name, this.editingActive = !0, this.onMenuToggle(!1), this.$nextTick(() => {
				this.$refs.editingInput.focusInput();
			});
		},
		cancelEditing() {
			this.editingActive = !1;
		},
		handleEditingDone() {
			this.$emit("update:name", this.editingValue), this.editingValue = "", this.editingActive = !1;
		},
		handleUndo() {
			this.$emit("undo");
		},
		handleFocus() {
			this.focused = !0;
		},
		handleBlur() {
			this.focused = !1;
		},
		handleTab(e) {
			if (this.editingActive) return;
			let t = this.$el?.querySelector(".app-navigation-entry__utils");
			if (!t) return;
			let n = t.querySelector("button");
			this.focused && n && (e.preventDefault(), n.focus(), this.focused = !1);
		},
		isExternal(e) {
			return e && e.match(/[a-z]+:\/\//i);
		}
	}
}, ba = ["id"], xa = [
	"aria-current",
	"aria-description",
	"aria-expanded",
	"href",
	"target",
	"title",
	"onClick"
], Sa = {
	key: 0,
	class: "editingContainer"
}, Ca = {
	key: 1,
	class: "app-navigation-entry__deleted"
}, wa = { class: "app-navigation-entry__deleted-description" }, Ta = {
	key: 0,
	class: "app-navigation-entry__counter-wrapper"
}, Ea = {
	key: 0,
	class: "app-navigation-entry__children"
};
function Da(e, t, r, i, a, o) {
	let s = be("NcLoadingIcon"), c = be("NcInputConfirmCancel"), l = be("Pencil"), u = be("NcActionButton"), d = be("Undo"), f = be("NcActions"), m = be("NcAppNavigationIconCollapsible");
	return Y(), H("li", {
		id: r.id,
		class: q([{
			"app-navigation-entry--opened": a.opened,
			"app-navigation-entry--pinned": r.pinned,
			"app-navigation-entry--collapsible": r.allowCollapse && !!e.$slots.default
		}, "app-navigation-entry-wrapper"])
	}, [(Y(), R(p(o.isRouterLink ? "router-link" : "NcVNodes"), at(Ke({ ...o.isRouterLink && {
		custom: !0,
		to: r.to
	} })), {
		default: N(({ href: p, navigate: h, isActive: g }) => [n("div", { class: q(["app-navigation-entry", {
			"app-navigation-entry--editing": a.editingActive,
			"app-navigation-entry--deleted": r.undo,
			"app-navigation-entry--legacy": i.isLegacy34,
			active: r.to && g || r.active
		}]) }, [
			r.undo ? J("", !0) : (Y(), H("a", {
				key: 0,
				class: "app-navigation-entry-link",
				"aria-current": r.active || r.to && g ? "page" : void 0,
				"aria-description": r.ariaDescription,
				"aria-expanded": e.$slots.default ? a.opened.toString() : void 0,
				href: r.href || p || "#",
				target: o.isExternal(r.href) ? "_blank" : void 0,
				title: r.title || r.name,
				onBlur: t[1] ||= (...e) => o.handleBlur && o.handleBlur(...e),
				onClick: (e) => o.onClick(e, h, p),
				onFocus: t[2] ||= (...e) => o.handleFocus && o.handleFocus(...e),
				onKeydown: t[3] ||= E(Fe((...e) => o.handleTab && o.handleTab(...e), ["exact"]), ["tab"])
			}, [
				n("div", { class: q(["app-navigation-entry-icon", { [r.icon]: r.icon }]) }, [r.loading ? (Y(), R(s, { key: 0 })) : zt(e.$slots, "icon", { active: r.active || r.to && g }, void 0, !0, 1)], 2),
				n("span", { class: q(["app-navigation-entry__name", { "hidden-visually": a.editingActive }]) }, G(r.name), 3),
				a.editingActive ? (Y(), H("div", Sa, [L(c, {
					ref: "editingInput",
					modelValue: a.editingValue,
					"onUpdate:modelValue": t[0] ||= (e) => a.editingValue = e,
					placeholder: r.editPlaceholder === "" ? r.name : r.editPlaceholder,
					primary: r.to && g || r.active,
					onCancel: o.cancelEditing,
					onConfirm: o.handleEditingDone
				}, null, 8, [
					"modelValue",
					"placeholder",
					"primary",
					"onCancel",
					"onConfirm"
				])])) : J("", !0)
			], 40, xa)),
			r.undo ? (Y(), H("div", Ca, [n("div", wa, G(r.name), 1)])) : J("", !0),
			(e.$slots.actions || e.$slots.counter || r.editable || r.undo) && !a.editingActive ? (Y(), H("div", {
				key: 2,
				class: q(["app-navigation-entry__utils", { "app-navigation-entry__utils--display-actions": r.forceDisplayActions || a.menuOpenLocalValue || r.menuOpen }])
			}, [e.$slots.counter ? (Y(), H("div", Ta, [zt(e.$slots, "counter", {}, void 0, !0)])) : J("", !0), e.$slots.actions || r.editable && !a.editingActive || r.undo ? (Y(), R(f, {
				key: 1,
				ref: "actions",
				class: "app-navigation-entry__actions",
				container: "#app-navigation-vue",
				boundariesElement: a.actionsBoundariesElement,
				inline: r.inlineActions,
				placement: r.menuPlacement,
				open: r.menuOpen,
				forceMenu: r.forceMenu,
				defaultIcon: r.menuIcon,
				variant: "tertiary",
				"onUpdate:open": o.onMenuToggle
			}, {
				icon: N(() => [zt(e.$slots, "menu-icon", {}, void 0, !0)]),
				default: N(() => [
					r.editable && !a.editingActive ? (Y(), R(u, {
						key: 0,
						"aria-label": o.editButtonAriaLabel,
						onClick: o.handleEdit
					}, {
						icon: N(() => [L(l, { size: 20 })]),
						default: N(() => [V(" " + G(r.editLabel), 1)]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : J("", !0),
					r.undo ? (Y(), R(u, {
						key: 1,
						"aria-label": o.undoButtonAriaLabel,
						onClick: o.handleUndo
					}, {
						icon: N(() => [L(d, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : J("", !0),
					zt(e.$slots, "actions", {}, void 0, !0)
				]),
				_: 3
			}, 8, [
				"boundariesElement",
				"inline",
				"placement",
				"open",
				"forceMenu",
				"defaultIcon",
				"onUpdate:open"
			])) : J("", !0)], 2)) : J("", !0),
			r.allowCollapse && e.$slots.default ? (Y(), R(m, {
				key: 3,
				active: r.to && g || r.active,
				open: a.opened,
				onClick: Fe(o.toggleCollapse, ["prevent", "stop"])
			}, null, 8, [
				"active",
				"open",
				"onClick"
			])) : J("", !0),
			zt(e.$slots, "extra", {}, void 0, !0)
		], 2)]),
		_: 3
	}, 16)), o.canHaveChildren && e.$slots.default ? (Y(), H("ul", Ea, [zt(e.$slots, "default", {}, void 0, !0)])) : J("", !0)], 10, ba);
}
var Oa = /* @__PURE__ */ xt(ya, [["render", Da], ["__scopeId", "data-v-b0315290"]]), ka = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
	__name: "splitpanes",
	props: {
		horizontal: {
			type: Boolean,
			default: !1
		},
		pushOtherPanes: {
			type: Boolean,
			default: !0
		},
		maximizePanes: {
			type: Boolean,
			default: !0
		},
		rtl: {
			type: Boolean,
			default: !1
		},
		firstSplitter: {
			type: Boolean,
			default: !1
		},
		keyboardStep: {
			type: Number,
			default: 5
		}
	},
	emits: [
		"ready",
		"resize",
		"resized",
		"pane-click",
		"pane-maximize",
		"pane-add",
		"pane-remove",
		"splitter-click",
		"splitter-dblclick",
		"direction-changed"
	],
	setup(e, { emit: t }) {
		let n = t, r = e, a = i(), o = A(), s = T([]), c = j(() => s.value.reduce((e, t) => (e[~~t.id] = t) && e, {})), l = j(() => s.value.length), u = T(null), d = T(!1), f = T({
			mouseDown: !1,
			dragging: !1,
			activeSplitter: null,
			cursorOffset: 0
		}), m = T({
			splitter: null,
			timeoutId: null
		}), h = j(() => ({
			[`splitpanes splitpanes--${r.horizontal ? "horizontal" : "vertical"}`]: !0,
			"splitpanes--dragging": f.value.dragging,
			"splitpanes--ready": d.value
		})), g = () => {
			document.addEventListener("mousemove", y, { passive: !1 }), document.addEventListener("mouseup", ee), "ontouchstart" in window && (document.addEventListener("touchmove", y, { passive: !1 }), document.addEventListener("touchend", ee));
		}, _ = () => {
			document.removeEventListener("mousemove", y, { passive: !1 }), document.removeEventListener("mouseup", ee), "ontouchstart" in window && (document.removeEventListener("touchmove", y, { passive: !1 }), document.removeEventListener("touchend", ee));
		}, v = (e, t) => {
			let n = e.target.closest(".splitpanes__splitter");
			if (n) {
				let { left: t, top: i } = n.getBoundingClientRect(), { clientX: a, clientY: o } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
				f.value.cursorOffset = r.horizontal ? o - i : a - t;
			}
			g(), f.value.mouseDown = !0, f.value.activeSplitter = t, document.documentElement.style.cursor = r.horizontal ? "row-resize" : "col-resize";
		}, y = (e) => {
			f.value.mouseDown && (e.preventDefault(), f.value.dragging || (window.getSelection()?.removeAllRanges(), f.value.dragging = !0), requestAnimationFrame(() => {
				re(ne(e)), _e("resize", { event: e }, !0);
			}));
		}, ee = (e) => {
			f.value.dragging && (window.getSelection()?.removeAllRanges(), _e("resized", { event: e }, !0)), f.value.mouseDown = !1, f.value.activeSplitter = null, setTimeout(() => {
				f.value.dragging = !1, _(), document.documentElement.style.cursor = "";
			}, 100);
		}, b = (e, t) => {
			"ontouchstart" in window && (e.preventDefault(), m.value.splitter === t ? (clearTimeout(m.value.timeoutId), m.value.timeoutId = null, x(e, t), m.value.splitter = null) : (m.value.splitter = t, m.value.timeoutId = setTimeout(() => m.value.splitter = null, 500))), f.value.dragging || _e("splitter-click", {
				event: e,
				index: t
			}, !0);
		}, x = (e, t) => {
			if (_e("splitter-dblclick", {
				event: e,
				index: t
			}, !0), r.maximizePanes) {
				let n = 0;
				s.value = s.value.map((e, r) => (e.size = r === t ? e.max : e.min, r !== t && (n += e.min), e)), s.value[t].size -= n, _e("pane-maximize", {
					event: e,
					index: t,
					pane: s.value[t]
				}), _e("resized", {
					event: e,
					index: t
				}, !0);
			}
		}, S = (e, t) => {
			if (!r.keyboardStep) return;
			let n = r.horizontal ? e.key === "ArrowDown" : e.key === "ArrowRight", i = r.horizontal ? e.key === "ArrowUp" : e.key === "ArrowLeft";
			if (!n && !i) return;
			e.preventDefault(), f.value.activeSplitter = t;
			let a = (n ? 1 : -1) * (r.rtl && !r.horizontal ? -1 : 1), o = D(t) + s.value[t].size;
			ie(Math.min(Math.max(o + a * r.keyboardStep, 0), 100)), _e("resize", { event: e }, !0), _e("resized", { event: e }, !0), f.value.activeSplitter = null;
		}, te = (e, t) => {
			let n = c.value[t];
			n && _e("pane-click", {
				event: e,
				index: n.index,
				pane: n
			});
		}, ne = (e) => {
			let t = u.value.getBoundingClientRect(), { clientX: n, clientY: i } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
			return {
				x: n - (r.horizontal ? 0 : f.value.cursorOffset) - t.left,
				y: i - (r.horizontal ? f.value.cursorOffset : 0) - t.top
			};
		}, C = (e) => {
			e = e[r.horizontal ? "y" : "x"];
			let t = u.value[r.horizontal ? "clientHeight" : "clientWidth"];
			return r.rtl && !r.horizontal && (e = t - e), e * 100 / t;
		}, re = (e) => {
			ie(C(e));
		}, ie = (e) => {
			let t = f.value.activeSplitter;
			if (t === null || t >= s.value.length - 1) return;
			let n = {
				prevPanesSize: D(t),
				nextPanesSize: ae(t),
				prevReachedMinPanes: 0,
				nextReachedMinPanes: 0
			}, i = 0 + (r.pushOtherPanes ? 0 : n.prevPanesSize), a = 100 - (r.pushOtherPanes ? 0 : n.nextPanesSize);
			e = Math.max(Math.min(e, a), i);
			let o = [t, t + 1], c = s.value[o[0]] || null, l = s.value[o[1]] || null, u = c !== null && c.max < 100 && e >= c.max + n.prevPanesSize, d = l !== null && l.max < 100 && e <= 100 - (l.max + ae(t + 1));
			if (u || d) u ? (c.size = c.max, l.size = Math.min(Math.max(100 - c.max - n.prevPanesSize - n.nextPanesSize, l.min), l.max)) : (c.size = Math.min(Math.max(100 - l.max - n.prevPanesSize - ae(t + 1), c.min), c.max), l.size = l.max);
			else {
				if (r.pushOtherPanes) {
					let t = E(n, e);
					if (!t) return;
					({sums: n, panesToResize: o} = t), c = s.value[o[0]] || null, l = s.value[o[1]] || null;
				}
				c !== null && (c.size = Math.min(Math.max(e - n.prevPanesSize - n.prevReachedMinPanes, c.min), c.max)), l !== null && (l.size = Math.min(Math.max(100 - e - n.nextPanesSize - n.nextReachedMinPanes, l.min), l.max));
			}
		}, E = (e, t) => {
			let n = f.value.activeSplitter, r = [n, n + 1];
			if (t < e.prevPanesSize + s.value[r[0]].min) {
				if (r[0] = O(n).index, e.prevReachedMinPanes = 0, r[0] < n && s.value.forEach((t, i) => {
					i > r[0] && i <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), r[0] === void 0) return e.prevReachedMinPanes = 0, s.value[0].size = s.value[0].min, s.value.forEach((t, r) => {
					r > 0 && r <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), s.value[r[1]].size = 100 - e.prevReachedMinPanes - s.value[0].min - e.prevPanesSize - e.nextPanesSize, null;
				e.prevPanesSize = D(r[0]);
			}
			return t > 100 - e.nextPanesSize - s.value[r[1]].min && (r[1] = oe(n).index, e.nextReachedMinPanes = 0, r[1] > n + 1 && s.value.forEach((t, i) => {
				i > n && i < r[1] && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), e.nextPanesSize = r[1] === void 0 ? 0 : ae(r[1] - 1), r[1] === void 0) ? (e.nextReachedMinPanes = 0, s.value.forEach((t, r) => {
				r >= n + 1 && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), r[0] !== void 0 && (s.value[r[0]].size = 100 - e.prevPanesSize - ae(r[0] - 1)), null) : {
				sums: e,
				panesToResize: r
			};
		}, D = (e) => s.value.reduce((t, n, r) => t + (r < e ? n.size : 0), 0), ae = (e) => s.value.reduce((t, n, r) => t + (r > e + 1 ? n.size : 0), 0), O = (e) => [...s.value].reverse().find((t) => t.index < e && t.size > t.min) || {}, oe = (e) => s.value.find((t) => t.index > e + 1 && t.size > t.min) || {}, se = () => {
			let e = Array.from(u.value?.children || []);
			for (let t of e) {
				let e = t.classList.contains("splitpanes__pane"), n = t.classList.contains("splitpanes__splitter");
				!e && !n && (t.remove(), console.warn("Splitpanes: Only <pane> elements are allowed at the root of <splitpanes>. One of your DOM nodes was removed."));
			}
		}, k = (e, t, n = !1) => {
			let i = e - 1, a = document.createElement("div");
			a.classList.add("splitpanes__splitter"), n || (a.onmousedown = (e) => v(e, i), typeof window < "u" && "ontouchstart" in window && (a.ontouchstart = (e) => v(e, i)), a.onclick = (e) => b(e, i + 1), r.keyboardStep && (a.setAttribute("tabindex", "0"), a.setAttribute("role", "separator"), a.setAttribute("aria-orientation", r.horizontal ? "horizontal" : "vertical"), a.onkeydown = (e) => S(e, i))), a.ondblclick = (e) => x(e, i + 1), t.parentNode.insertBefore(a, t);
		}, ce = (e) => {
			e.onmousedown = null, e.onclick = null, e.ondblclick = null, e.onkeydown = null, e.remove();
		}, le = () => {
			let e = Array.from(u.value?.children || []);
			for (let t of e) t.className.includes("splitpanes__splitter") && ce(t);
			let t = 0;
			for (let n of e) n.className.includes("splitpanes__pane") && (!t && r.firstSplitter ? k(t, n, !0) : t && k(t, n), t++);
		}, ue = ({ uid: e, ...t }) => {
			let n = c.value[e];
			for (let [e, r] of Object.entries(t)) n[e] = r;
		}, de = !1, fe = (e) => {
			let t = -1;
			Array.from(u.value?.children || []).some((n) => (n.className.includes("splitpanes__pane") && t++, n.isSameNode(e.el))), s.value.splice(t, 0, {
				...e,
				index: t
			}), s.value.forEach((e, t) => e.index = t), d.value && !de && (de = !0, mt(() => {
				le(), me({ addedPane: s.value[t] }), _e("pane-add", { pane: s.value[t] }), de = !1;
			}));
		}, pe = (e) => {
			let t = s.value.findIndex((t) => t.id === e);
			s.value[t].el = null;
			let n = s.value.splice(t, 1)[0];
			s.value.forEach((e, t) => e.index = t), mt(() => {
				le(), _e("pane-remove", { pane: n }), me({ removedPane: {
					...n,
					index: t
				} });
			});
		}, me = (e = {}) => {
			!e.addedPane && !e.removedPane ? ge() : s.value.some((e) => e.givenSize !== null || e.min || e.max < 100) ? M(e) : he(), d.value && _e("resized");
		}, he = () => {
			let e = 100 / l.value, t = 100, n = [], r = [];
			for (let i of s.value) i.size = Math.max(Math.min(e, i.max), i.min), t -= i.size, i.size >= i.max && n.push(i.id), i.size <= i.min && r.push(i.id);
			Math.abs(t) > .1 && N(t, n, r);
		}, ge = () => {
			let e = 100, t = [], n = [], r = 0;
			for (let i of s.value) e -= i.size, i.givenSize !== null && r++, i.size >= i.max && t.push(i.id), i.size <= i.min && n.push(i.id);
			let i = 100;
			if (e > .1) {
				for (let t of s.value) t.givenSize === null && (t.size = Math.max(Math.min(e / (l.value - r), t.max), t.min)), i -= t.size;
				i > .1 && N(i, t, n);
			}
		}, M = ({ addedPane: e, removedPane: t } = {}) => {
			let n = s.value.reduce((e, t) => e + (t.givenSize === null ? 0 : t.givenSize), 0), r = s.value.filter((e) => e.givenSize === null).length, i = r > 0 ? (100 - n) / r : 0, a = 0, o = [], c = [];
			for (let e of s.value) a -= e.size, e.size >= e.max && o.push(e.id), e.size <= e.min && c.push(e.id);
			if (!(Math.abs(a) < .1)) {
				a = 100;
				for (let e of s.value) e.givenSize === null && (e.size = Math.max(Math.min(i, e.max), e.min)), a -= e.size, e.size >= e.max && o.push(e.id), e.size <= e.min && c.push(e.id);
				Math.abs(a) > .1 && N(a, o, c);
			}
		}, N = (e, t, n) => {
			let r;
			r = e > 0 ? e / (l.value - t.length) : e / (l.value - n.length), s.value.forEach((i, a) => {
				if (e > 0 && !t.includes(i.id)) {
					let t = Math.max(Math.min(i.size + r, i.max), i.min), n = t - i.size;
					e -= n, i.size = t;
				} else if (!n.includes(i.id)) {
					let t = Math.max(Math.min(i.size + r, i.max), i.min), n = t - i.size;
					e -= n, i.size = t;
				}
			}), Math.abs(e) > .1 && d.value && console.warn("Splitpanes: Could not resize panes correctly due to their constraints.");
		}, _e = (e, t = void 0, i = !1) => {
			let a = t?.index ?? f.value.activeSplitter ?? null;
			n(e, {
				...t,
				...a !== null && { index: a },
				...i && a !== null && {
					prevPane: s.value[a - +!!r.firstSplitter],
					nextPane: s.value[a + +!r.firstSplitter]
				},
				panes: s.value.map((e) => ({
					min: e.min,
					max: e.max,
					size: e.size
				}))
			});
		};
		w(() => r.firstSplitter, () => le()), w(() => r.horizontal, (e) => mt(() => {
			n("direction-changed", {
				horizontal: e,
				panes: s.value.map((e) => ({
					min: e.min,
					max: e.max,
					size: e.size
				}))
			});
		})), Ut(() => {
			se(), le(), me(), _e("ready"), d.value = !0;
		}), Be(() => d.value = !1);
		let ye = () => {
			let { class: e, ...t } = a;
			return dt("div", {
				ref: u,
				class: [h.value, e],
				...t
			}, o.default?.());
		};
		return ve("panes", s), ve("indexedPanes", c), ve("horizontal", j(() => r.horizontal)), ve("requestUpdate", ue), ve("onPaneAdd", fe), ve("onPaneRemove", pe), ve("onPaneClick", te), (e, t) => (Y(), R(p(ye)));
	}
}), Aa = {
	__name: "pane",
	props: {
		size: { type: [Number, String] },
		minSize: {
			type: [Number, String],
			default: 0
		},
		maxSize: {
			type: [Number, String],
			default: 100
		}
	},
	setup(e) {
		let t = e, n = Je("requestUpdate"), r = Je("onPaneAdd"), i = Je("horizontal"), a = Je("onPaneRemove"), o = Je("onPaneClick"), s = Ot()?.uid, c = Je("indexedPanes"), l = j(() => c.value[s]), u = T(null), d = j(() => {
			let e = isNaN(t.size) || t.size === void 0 ? 0 : parseFloat(t.size);
			return Math.max(Math.min(e, p.value), f.value);
		}), f = j(() => {
			let e = parseFloat(t.minSize);
			return isNaN(e) ? 0 : e;
		}), p = j(() => {
			let e = parseFloat(t.maxSize);
			return isNaN(e) ? 100 : e;
		}), m = j(() => {
			let e = l.value?.size ?? (t.size === void 0 ? void 0 : d.value);
			return e === void 0 ? "" : `${i.value ? "height" : "width"}: ${e}%`;
		});
		return w(() => d.value, (e) => n({
			uid: s,
			size: e
		})), w(() => f.value, (e) => n({
			uid: s,
			min: e
		})), w(() => p.value, (e) => n({
			uid: s,
			max: e
		})), Ut(() => {
			r({
				id: s,
				el: u.value,
				min: f.value,
				max: p.value,
				givenSize: t.size === void 0 ? null : d.value,
				size: d.value
			});
		}), Be(() => a(s)), (e, t) => (Y(), H("div", {
			ref_key: "paneEl",
			ref: u,
			class: "splitpanes__pane",
			onClick: t[0] ||= (t) => U(o)(t, e._.uid),
			style: He(m.value)
		}, [zt(e.$slots, "default")], 4));
	}
};
// node_modules/@nextcloud/vue/dist/chunks/appName.mjs
function ja(e) {
	let t = !1, n;
	return (...r) => (t || (t = !0, n = e(...r)), n);
}
var Ma = "missing-app-name";
try {
	Ma = "rechnungswerk";
} catch {
	st.error("The `@nextcloud/vue` library was used without setting / replacing the `appName`.");
}
var Na = Ma;
function Pa() {
	return U(Je("appName", Na));
}
var Fa = ja(() => {
	let e = Rt("core", "apps", []), t = Pa();
	return e.find(({ id: e }) => e === t)?.name ?? t;
});
// node_modules/@nextcloud/vue/dist/chunks/NcAppContent.mjs
e(kt);
var Ia = /* @__PURE__ */ xt(/* @__PURE__ */ W({
	__name: "NcAppContentDetailsToggle",
	setup(e) {
		let t = Pt();
		w(t, n), Ut(() => {
			n(t.value);
		}), Be(() => {
			t.value && n(!1);
		});
		function n(e = !0) {
			let t = document.querySelector(".app-navigation .app-navigation-toggle");
			t && (t.style.display = e ? "none" : "", e === !0 && le("toggle-navigation", { open: !1 }));
		}
		return (e, n) => (Y(), R(U(B), {
			"aria-label": U(z)("Go back to the list"),
			class: q(["app-details-toggle", { "app-details-toggle--mobile": U(t) }]),
			title: U(z)("Go back to the list"),
			variant: "tertiary"
		}, {
			icon: N(() => [L(U(Ye), {
				directional: "",
				path: U(Oe)
			}, null, 8, ["path"])]),
			_: 1
		}, 8, [
			"aria-label",
			"class",
			"title"
		]));
	}
}), [["__scopeId", "data-v-a28923a1"]]), La = {
	key: 0,
	class: "hidden-visually"
}, Ra = { class: "app-content-wrapper__list" }, za = {
	key: 1,
	class: "app-content-wrapper"
}, Ba = v("nextcloud").persist().build(), Va = l().theming?.name ?? "Nextcloud", Ha = /* @__PURE__ */ xt(/* @__PURE__ */ W({
	__name: "NcAppContent",
	props: /* @__PURE__ */ Ze({
		disableSwipe: {
			type: Boolean,
			default: !1
		},
		listSize: { default: 20 },
		listMinWidth: { default: 15 },
		listMaxWidth: { default: 40 },
		paneConfigKey: { default: "" },
		layout: { default: "vertical-split" },
		pageHeading: { default: () => void 0 },
		pageTitle: { default: () => void 0 }
	}, {
		showDetails: {
			type: Boolean,
			default: !0
		},
		showDetailsModifiers: {}
	}),
	emits: /* @__PURE__ */ Ze(["resizeList", "update:showDetails"], ["update:showDetails"]),
	setup(e, { emit: t }) {
		let i = ce(e, "showDetails"), a = t, o = Pa(), s = Fa(), c = Pt(), l = P(), u = h(() => e.disableSwipe ? void 0 : l.value, { onSwipeEnd(e, t) {
			Math.abs(u.lengthX.value) > 70 && (u.coordsStart.x < 150 && t === "right" ? le("toggle-navigation", { open: !0 }) : u.coordsStart.x < 450 && t === "left" && le("toggle-navigation", { open: !1 }));
		} }), d = T(), f = j(() => e.paneConfigKey === "" ? `pane-list-size-${o}` : `pane-list-size-${e.paneConfigKey}`), p = j(() => ({
			list: {
				size: e.listSize,
				min: e.listMinWidth,
				max: e.listMaxWidth
			},
			details: {
				size: 100 - e.listSize,
				min: 100 - e.listMaxWidth,
				max: 100 - e.listMinWidth
			}
		})), m = j(() => d.value ? 100 - d.value : p.value.details.size), g = j(() => {
			let t = /* @__PURE__ */ new Set();
			if (e.pageTitle) for (let n of e.pageTitle.split(" - ")) t.add(n);
			else if (e.pageHeading) {
				for (let n of e.pageHeading.split(" - ")) t.add(n);
				t.size > 0 && t.add(s);
			} else return null;
			return t.add(Va), [...t.values()].join(" - ");
		});
		w(g, () => {
			g.value !== null && (document.title = g.value);
		}, { immediate: !0 }), w(() => e.paneConfigKey, v, { immediate: !0 }), Ut(v);
		function _(e) {
			let t = Math.trunc(e.panes[0].size);
			Ba.setItem(f.value, JSON.stringify(t)), d.value = t, a("resizeList", { size: t }), st.debug("[NcAppContent] pane config", { listPaneSize: t });
		}
		function v() {
			let e = parseInt(Ba.getItem(f.value) ?? "", 10);
			!isNaN(e) && e !== d.value && (st.debug("[NcAppContent] pane config", { listPaneSize: e }), d.value = e);
		}
		return (t, a) => (Y(), H("main", {
			id: "app-content-vue",
			class: q(["app-content no-snapper", { "app-content--has-list": !!t.$slots.list }])
		}, [
			e.pageHeading ? (Y(), H("h1", La, G(e.pageHeading), 1)) : J("", !0),
			t.$slots.list ? (Y(), H(F, { key: 1 }, [U(c) || e.layout === "no-split" ? (Y(), H("div", {
				key: 0,
				class: q(["app-content-wrapper app-content-wrapper--no-split", {
					"app-content-wrapper--show-details": i.value,
					"app-content-wrapper--show-list": !i.value,
					"app-content-wrapper--mobile": U(c)
				}])
			}, [
				i.value ? (Y(), R(Ia, {
					key: 0,
					onClick: a[0] ||= Fe((e) => i.value = !1, ["stop", "prevent"])
				})) : J("", !0),
				X(n("div", Ra, [zt(t.$slots, "list", {}, void 0, !0)], 512), [[wt, !i.value]]),
				i.value ? zt(t.$slots, "default", {}, void 0, !0, 1) : J("", !0)
			], 2)) : e.layout === "vertical-split" || e.layout === "horizontal-split" ? (Y(), H("div", za, [L(U(ka), {
				horizontal: e.layout === "horizontal-split",
				class: q(["default-theme", {
					"splitpanes--horizontal": e.layout === "horizontal-split",
					"splitpanes--vertical": e.layout === "vertical-split"
				}]),
				rtl: U(r),
				onResized: _
			}, {
				default: N(() => [L(U(Aa), {
					class: "splitpanes__pane-list",
					size: d.value || p.value.list.size,
					minSize: p.value.list.min,
					maxSize: p.value.list.max
				}, {
					default: N(() => [zt(t.$slots, "list", {}, void 0, !0)]),
					_: 3
				}, 8, [
					"size",
					"minSize",
					"maxSize"
				]), L(U(Aa), {
					class: "splitpanes__pane-details",
					size: m.value,
					minSize: p.value.details.min,
					maxSize: p.value.details.max
				}, {
					default: N(() => [zt(t.$slots, "default", {}, void 0, !0)]),
					_: 3
				}, 8, [
					"size",
					"minSize",
					"maxSize"
				])]),
				_: 3
			}, 8, [
				"horizontal",
				"class",
				"rtl"
			])])) : J("", !0)], 64)) : J("", !0),
			t.$slots.list ? J("", !0) : zt(t.$slots, "default", {}, void 0, !0, 2)
		], 2));
	}
}), [["__scopeId", "data-v-5de09463"]]), Z = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Ua = {
	name: "FileDocumentIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Wa = ["aria-hidden", "aria-label"], Ga = [
	"fill",
	"width",
	"height"
], Ka = { key: 0 };
function qa(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-document-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Ka, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M13,9H18.5L13,3.5V9M6,2H14L20,8V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V4C4,2.89 4.89,2 6,2M15,18V16H6V18H15M18,14V12H6V14H18Z" }, null, -1)], 8, Ga))], 16, Wa);
}
var Ja = /*#__PURE__*/ Z(Ua, [["render", qa]]), Ya = {
	name: "FileDocumentOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Xa = ["aria-hidden", "aria-label"], Za = [
	"fill",
	"width",
	"height"
], Qa = { key: 0 };
function $a(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-document-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Qa, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M6,2A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2H6M6,4H13V9H18V20H6V4M8,12V14H16V12H8M8,16V18H13V16H8Z" }, null, -1)], 8, Za))], 16, Xa);
}
var eo = /*#__PURE__*/ Z(Ya, [["render", $a]]), to = {
	name: "AccountGroupIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, no = ["aria-hidden", "aria-label"], ro = [
	"fill",
	"width",
	"height"
], io = { key: 0 };
function ao(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon account-group-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", io, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z" }, null, -1)], 8, ro))], 16, no);
}
var oo = /*#__PURE__*/ Z(to, [["render", ao]]), so = {
	name: "PackageVariantIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, co = ["aria-hidden", "aria-label"], lo = [
	"fill",
	"width",
	"height"
], uo = { key: 0 };
function fo(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon package-variant-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", uo, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M2,10.96C1.5,10.68 1.35,10.07 1.63,9.59L3.13,7C3.24,6.8 3.41,6.66 3.6,6.58L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.66,6.72 20.82,6.88 20.91,7.08L22.36,9.6C22.64,10.08 22.47,10.69 22,10.96L21,11.54V16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V10.96C2.7,11.13 2.32,11.14 2,10.96M12,4.15V4.15L12,10.85V10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V12.69L14,15.59C13.67,15.77 13.3,15.76 13,15.6V19.29L19,15.91M13.85,13.36L20.13,9.73L19.55,8.72L13.27,12.35L13.85,13.36Z" }, null, -1)], 8, lo))], 16, co);
}
var po = /*#__PURE__*/ Z(so, [["render", fo]]), mo = {
	name: "TextBoxIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, ho = ["aria-hidden", "aria-label"], go = [
	"fill",
	"width",
	"height"
], _o = { key: 0 };
function vo(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon text-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", _o, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M14,17H7V15H14M17,13H7V11H17M17,9H7V7H17M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, go))], 16, ho);
}
var yo = /*#__PURE__*/ Z(mo, [["render", vo]]), bo = {
	name: "BullhornOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, xo = ["aria-hidden", "aria-label"], So = [
	"fill",
	"width",
	"height"
], Co = { key: 0 };
function wo(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bullhorn-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Co, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,8H4A2,2 0 0,0 2,10V14A2,2 0 0,0 4,16H5V20A1,1 0 0,0 6,21H8A1,1 0 0,0 9,20V16H12L17,20V4L12,8M15,15.6L13,14H4V10H13L15,8.4V15.6M21.5,12C21.5,13.71 20.54,15.26 19,16V8C20.53,8.75 21.5,10.3 21.5,12Z" }, null, -1)], 8, So))], 16, xo);
}
var To = /*#__PURE__*/ Z(bo, [["render", wo]]), Eo = {
	name: "ChartBarIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Do = ["aria-hidden", "aria-label"], Oo = [
	"fill",
	"width",
	"height"
], ko = { key: 0 };
function Ao(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chart-bar-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", ko, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z" }, null, -1)], 8, Oo))], 16, Do);
}
var jo = /*#__PURE__*/ Z(Eo, [["render", Ao]]), Mo = {
	name: "CogIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, No = ["aria-hidden", "aria-label"], Po = [
	"fill",
	"width",
	"height"
], Fo = { key: 0 };
function Io(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon cog-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Fo, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" }, null, -1)], 8, Po))], 16, No);
}
var Lo = /*#__PURE__*/ Z(Mo, [["render", Io]]), Ro = {
	name: "ShieldAccountIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, zo = ["aria-hidden", "aria-label"], Bo = [
	"fill",
	"width",
	"height"
], Vo = { key: 0 };
function Ho(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon shield-account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Vo, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,5A3,3 0 0,1 15,8A3,3 0 0,1 12,11A3,3 0 0,1 9,8A3,3 0 0,1 12,5M17.13,17C15.92,18.85 14.11,20.24 12,20.92C9.89,20.24 8.08,18.85 6.87,17C6.53,16.5 6.24,16 6,15.47C6,13.82 8.71,12.47 12,12.47C15.29,12.47 18,13.79 18,15.47C17.76,16 17.47,16.5 17.13,17Z" }, null, -1)], 8, Bo))], 16, zo);
}
var Uo = /*#__PURE__*/ Z(Ro, [["render", Ho]]), Wo = {
	name: "HistoryIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Go = ["aria-hidden", "aria-label"], Ko = [
	"fill",
	"width",
	"height"
], qo = { key: 0 };
function Jo(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon history-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", qo, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3" }, null, -1)], 8, Ko))], 16, Go);
}
var Yo = /*#__PURE__*/ Z(Wo, [["render", Jo]]), Xo = {
	name: "LockIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Zo = ["aria-hidden", "aria-label"], Qo = [
	"fill",
	"width",
	"height"
], $o = { key: 0 };
function es(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon lock-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", $o, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z" }, null, -1)], 8, Qo))], 16, Zo);
}
var ts = /*#__PURE__*/ Z(Xo, [["render", es]]), ns = {
	name: "BankTransferInIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, rs = ["aria-hidden", "aria-label"], is = [
	"fill",
	"width",
	"height"
], as = { key: 0 };
function os(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bank-transfer-in-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", as, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M2,15V12H5V10L9,13.5L5,17V15H2M22,8.7V10H10V8.7L16,5L22,8.7M10,17H22V19H10V17M15,11H17V16H15V11M11,11H13V16H11V11M19,11H21V16H19V11Z" }, null, -1)], 8, is))], 16, rs);
}
var ss = /*#__PURE__*/ Z(ns, [["render", os]]), cs = {
	name: "CounterIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, ls = ["aria-hidden", "aria-label"], us = [
	"fill",
	"width",
	"height"
], ds = { key: 0 };
function fs(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon counter-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", ds, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M4,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M4,6V18H11V6H4M20,18V6H18.76C19,6.54 18.95,7.07 18.95,7.13C18.88,7.8 18.41,8.5 18.24,8.75L15.91,11.3L19.23,11.28L19.24,12.5L14.04,12.47L14,11.47C14,11.47 17.05,8.24 17.2,7.95C17.34,7.67 17.91,6 16.5,6C15.27,6.05 15.41,7.3 15.41,7.3L13.87,7.31C13.87,7.31 13.88,6.65 14.25,6H13V18H15.58L15.57,17.14L16.54,17.13C16.54,17.13 17.45,16.97 17.46,16.08C17.5,15.08 16.65,15.08 16.5,15.08C16.37,15.08 15.43,15.13 15.43,15.95H13.91C13.91,15.95 13.95,13.89 16.5,13.89C19.1,13.89 18.96,15.91 18.96,15.91C18.96,15.91 19,17.16 17.85,17.63L18.37,18H20M8.92,16H7.42V10.2L5.62,10.76V9.53L8.76,8.41H8.92V16Z" }, null, -1)], 8, us))], 16, ls);
}
var ps = /*#__PURE__*/ Z(cs, [["render", fs]]), ms = {
	name: "EmailIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, hs = ["aria-hidden", "aria-label"], gs = [
	"fill",
	"width",
	"height"
], _s = { key: 0 };
function vs(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon email-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", _s, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, gs))], 16, hs);
}
var ys = /*#__PURE__*/ Z(ms, [["render", vs]]), bs = {
	name: "FolderIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, xs = ["aria-hidden", "aria-label"], Ss = [
	"fill",
	"width",
	"height"
], Cs = { key: 0 };
function ws(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon folder-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Cs, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6H12L10,4Z" }, null, -1)], 8, Ss))], 16, xs);
}
var Ts = /*#__PURE__*/ Z(bs, [["render", ws]]), Es = {
	name: "MagnifyIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Ds = ["aria-hidden", "aria-label"], Os = [
	"fill",
	"width",
	"height"
], ks = { key: 0 };
function As(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon magnify-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", ks, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z" }, null, -1)], 8, Os))], 16, Ds);
}
var js = /*#__PURE__*/ Z(Es, [["render", As]]), Ms = {
	name: "StarIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Ns = ["aria-hidden", "aria-label"], Ps = [
	"fill",
	"width",
	"height"
], Fs = { key: 0 };
function Is(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon star-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Fs, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" }, null, -1)], 8, Ps))], 16, Ns);
}
var Ls = /*#__PURE__*/ Z(Ms, [["render", Is]]), Rs = {
	name: "TranslateIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, zs = ["aria-hidden", "aria-label"], Bs = [
	"fill",
	"width",
	"height"
], Vs = { key: 0 };
function Hs(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon translate-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Vs, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12.87,15.07L10.33,12.56L10.36,12.53C12.1,10.59 13.34,8.36 14.07,6H17V4H10V2H8V4H1V6H12.17C11.5,7.92 10.44,9.75 9,11.35C8.07,10.32 7.3,9.19 6.69,8H4.69C5.42,9.63 6.42,11.17 7.67,12.56L2.58,17.58L4,19L9,14L12.11,17.11L12.87,15.07M18.5,10H16.5L12,22H14L15.12,19H19.87L21,22H23L18.5,10M15.88,17L17.5,12.67L19.12,17H15.88Z" }, null, -1)], 8, Bs))], 16, zs);
}
var Us = /*#__PURE__*/ Z(Rs, [["render", Hs]]);
// src/api/client.ts
function Ws(e) {
	return Kt(`/apps/rechnungswerk/api/v1${e}`);
}
function Gs(e) {
	let t = e, n = t.response?.status ?? 0, r = t.response?.data?.error ?? t.message ?? "Unknown error", i = t.response?.data?.code, a = i ? {
		status: n,
		message: r,
		code: i
	} : {
		status: n,
		message: r
	};
	return t.response?.data?.werkplusLimit === !0 && (a.werkplusLimit = !0), a;
}
async function Ks(e) {
	try {
		let { data: t } = await Ft.get(Ws(e));
		return t;
	} catch (e) {
		throw Gs(e);
	}
}
async function qs(e, t) {
	try {
		let { data: n } = await Ft.post(Ws(e), t);
		return n;
	} catch (e) {
		throw Gs(e);
	}
}
async function Js(e, t) {
	try {
		let { data: n } = await Ft.patch(Ws(e), t);
		return n;
	} catch (e) {
		throw Gs(e);
	}
}
async function Ys(e, t) {
	try {
		let { data: n } = await Ft.put(Ws(e), t);
		return n;
	} catch (e) {
		throw Gs(e);
	}
}
async function Xs(e) {
	try {
		let { data: t } = await Ft.delete(Ws(e));
		return t;
	} catch (e) {
		throw Gs(e);
	}
}
async function Zs(e, t, n) {
	try {
		let r = new FormData();
		r.append("file", t);
		let { data: i } = await Ft.post(Ws(e), r, { onUploadProgress: (e) => {
			n !== void 0 && e.total !== void 0 && e.total > 0 && n(Math.round(e.loaded / e.total * 100));
		} });
		return i;
	} catch (e) {
		throw Gs(e);
	}
}
// src/api/whatsnew.ts
var Qs = () => Ks("/whatsnew"), $s = () => Ks("/whatsnew/all"), ec = () => qs("/whatsnew/seen", {});
// src/utils/modalEsc.ts
function tc(e, t) {
	e.target?.closest?.(".v-select.vs--open") || t();
}
// src/werkplusLinks.ts
function nc() {
	return Rt("rechnungswerk", "werkplusLinks", {
		buy: "",
		features: "",
		trial: ""
	});
}
// src/components/WhatsNewDialog.vue?vue&type=script&setup=true&lang.ts
var rc = { class: "whatsnew" }, ic = {
	key: 0,
	class: "whatsnew__empty"
}, ac = { class: "whatsnew__version" }, oc = { class: "whatsnew__icon" }, sc = { class: "whatsnew__body" }, cc = { class: "whatsnew__entry-title" }, lc = {
	key: 0,
	class: "whatsnew__badge"
}, uc = { class: "whatsnew__entry-text" }, dc = {
	key: 0,
	class: "whatsnew__where"
}, fc = { key: 0 }, pc = ["href"], mc = { class: "actions" }, hc = "whatsnew-title", gc = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "WhatsNewDialog",
	setup(e, { expose: t }) {
		let r = nc(), i = {
			"account-group": oo,
			"chart-bar": jo,
			cog: Lo,
			counter: ps,
			email: ys,
			"file-document": Ja,
			folder: Ts,
			magnify: js,
			star: Ls,
			translate: Us
		}, a = T(!1), o = T([]), s = T(!1), c = k("rechnungswerk", "Was ist neu in RechnungsWerk");
		function l(e) {
			return i[e] ?? Ls;
		}
		Ut(async () => {
			try {
				let e = await Qs();
				e.entries.length > 0 && (o.value = [{
					version: e.version,
					entries: e.entries
				}], s.value = !1, a.value = !0);
			} catch {}
		});
		async function d() {
			try {
				let e = await $s();
				if (a.value && !s.value) return;
				o.value = e.versions, s.value = !0, a.value = !0;
			} catch {}
		}
		async function f() {
			if (a.value = !1, !s.value) try {
				await ec();
			} catch {}
		}
		return t({ openArchive: d }), (e, t) => a.value ? (Y(), R(U(Ht), {
			key: 0,
			labelId: hc,
			onKeydown: t[0] ||= E((e) => U(tc)(e, f), ["esc"]),
			onClose: f
		}, {
			default: N(() => [n("div", rc, [
				n("h2", { id: hc }, G(U(c)), 1),
				s.value && o.value.length === 0 ? (Y(), H("p", ic, G(U(k)("rechnungswerk", "Noch keine Neuerungen.")), 1)) : J("", !0),
				(Y(!0), H(F, null, u(o.value, (e) => (Y(), H("div", {
					key: e.version,
					class: "whatsnew__group"
				}, [n("p", ac, G(U(k)("rechnungswerk", "Version {version}", { version: e.version })), 1), (Y(!0), H(F, null, u(e.entries, (t, i) => (Y(), H("div", {
					key: e.version + "-" + i,
					class: "whatsnew__entry"
				}, [n("div", oc, [(Y(), R(p(l(t.icon)), { size: 22 }))]), n("div", sc, [
					n("h3", cc, [V(G(t.title) + " ", 1), t.plus ? (Y(), H("span", lc, "WerkPlus")) : J("", !0)]),
					n("p", uc, G(t.text), 1),
					t.where ? (Y(), H("p", dc, [
						V(G(U(k)("rechnungswerk", "Zu finden unter")) + " ", 1),
						n("b", null, G(t.where), 1),
						t.adminOnly ? (Y(), H("span", fc, G(" " + U(k)("rechnungswerk", "(nur für Administratoren)")), 1)) : J("", !0)
					])) : J("", !0),
					t.plus ? (Y(), H("a", {
						key: 1,
						class: "whatsnew__link",
						href: U(r).features,
						target: "_blank",
						rel: "noreferrer noopener"
					}, G(U(k)("rechnungswerk", "Mehr zu WerkPlus")), 9, pc)) : J("", !0)
				])]))), 128))]))), 128)),
				n("div", mc, [L(U(B), {
					variant: "primary",
					onClick: f
				}, {
					default: N(() => [V(G(s.value ? U(k)("rechnungswerk", "Schließen") : U(k)("rechnungswerk", "Alles klar")), 1)]),
					_: 1
				})])
			])]),
			_: 1
		})) : J("", !0);
	}
}), [["__scopeId", "data-v-20e2cd4c"]]), _c = () => Ks("/permission-info"), vc = () => Ks("/permissions"), yc = (e) => Ys("/permissions", e), bc = (e) => Ks(`/principals/search?query=${encodeURIComponent(e)}`), xc = Tn("permissions", () => {
	let e = T(null), t = T(!1);
	async function n() {
		try {
			e.value = await _c();
		} catch {
			e.value = {
				isAdmin: !1,
				isNextcloudAdmin: !1,
				hasAccess: !1,
				canEdit: !1
			};
		} finally {
			t.value = !0;
		}
	}
	return {
		info: e,
		loaded: t,
		fetch: n
	};
});
// src/werkplusFeatures.ts
function Sc() {
	return Rt("rechnungswerk", "sepaEnabled", !1) === !0;
}
function Cc() {
	return Rt("rechnungswerk", "sepaOpenBatches", !1) === !0;
}
// src/App.vue
var wc = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "App",
	setup(e) {
		let t = xc(), n = j(() => t.info?.hasAccess ?? !1), r = Sc(), i = j(() => t.info?.isAdmin ?? !1), a = T(null);
		function o(e) {
			e?.preventDefault(), a.value?.openArchive();
		}
		return Ut(() => {
			t.fetch();
		}), (e, s) => {
			let c = be("router-view");
			return Y(), R(U(ji), { appName: "rechnungswerk" }, {
				default: N(() => [U(t).loaded ? n.value ? (Y(), H(F, { key: 2 }, [
					L(U(Bi), null, {
						footer: N(() => [
							L(U(Oa), {
								name: U(k)("rechnungswerk", "Protokoll"),
								to: { name: "audit" }
							}, {
								icon: N(() => [L(Yo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(U(Oa), {
								name: U(k)("rechnungswerk", "Neuerungen"),
								onClick: o
							}, {
								icon: N(() => [L(To, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(U(Oa), {
								name: U(k)("rechnungswerk", "Einstellungen"),
								to: { name: "my-contact" }
							}, {
								icon: N(() => [L(Lo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							i.value ? (Y(), R(U(Oa), {
								key: 0,
								name: U(k)("rechnungswerk", "Verwaltung"),
								to: { name: "settings" }
							}, {
								icon: N(() => [L(Uo, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : J("", !0)
						]),
						default: N(() => [
							L(U(Oa), {
								name: U(k)("rechnungswerk", "Rechnungen"),
								to: { name: "invoices" }
							}, {
								icon: N(() => [L(Ja, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							U(r) || U(Cc)() ? (Y(), R(U(Oa), {
								key: 0,
								name: U(k)("rechnungswerk", "Lastschriften"),
								to: { name: "sepa-batches" }
							}, {
								icon: N(() => [L(ss, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : J("", !0),
							L(U(Oa), {
								name: U(k)("rechnungswerk", "Angebote"),
								to: { name: "quotes" }
							}, {
								icon: N(() => [L(eo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(U(Oa), {
								name: U(k)("rechnungswerk", "Kunden"),
								to: { name: "customers" }
							}, {
								icon: N(() => [L(oo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(U(Oa), {
								name: U(k)("rechnungswerk", "Produkte"),
								to: { name: "products" }
							}, {
								icon: N(() => [L(po, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(U(Oa), {
								name: U(k)("rechnungswerk", "Textbausteine"),
								to: { name: "text-snippets" }
							}, {
								icon: N(() => [L(yo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(U(Oa), {
								name: U(k)("rechnungswerk", "Auswertung"),
								to: { name: "reports" }
							}, {
								icon: N(() => [L(jo, { size: 20 })]),
								_: 1
							}, 8, ["name"])
						]),
						_: 1
					}),
					L(U(Ha), null, {
						default: N(() => [L(c)]),
						_: 1
					}),
					L(gc, {
						ref_key: "whatsNew",
						ref: a
					}, null, 512)
				], 64)) : (Y(), R(U(Ha), { key: 1 }, {
					default: N(() => [L(U(_e), {
						name: U(k)("rechnungswerk", "Kein Zugriff"),
						description: U(k)("rechnungswerk", "Du bist für RechnungsWerk nicht freigeschaltet. Wende dich an einen Administrator.")
					}, {
						icon: N(() => [L(ts, { size: 20 })]),
						_: 1
					}, 8, ["name", "description"])]),
					_: 1
				})) : (Y(), R(U(Ha), { key: 0 }, {
					default: N(() => [L(U(f), {
						class: "rw-app-loading",
						size: 44
					})]),
					_: 1
				}))]),
				_: 1
			});
		};
	}
}), [["__scopeId", "data-v-c457386e"]]);
// node_modules/@nextcloud/vue/dist/functions/dialog/index.mjs
function Tc(e, t = {}, n = {}) {
	let { container: r } = n;
	"container" in t && typeof t.container == "string" && (r ??= t.container);
	let i = (typeof r == "string" && document.querySelector(r) || document.body).appendChild(document.createElement("div"));
	return new Promise((n, r) => {
		let a = C(e, {
			...t,
			container: null,
			onClose(...e) {
				let t = e.length > 1 ? e : e[0];
				a.unmount(), i.remove(), n(t);
			},
			"onVue:unmounted": () => {
				a.unmount(), i.remove(), r(/* @__PURE__ */ Error("Dialog was unmounted without close event"));
			}
		});
		a.mount(i);
	});
}
// node_modules/@nextcloud/vue/dist/chunks/NcNoteCard.mjs
var Ec = ["role"], Dc = { class: "notecard__content" }, Oc = {
	key: 0,
	class: "notecard__heading"
}, kc = { class: "notecard__text" }, Ac = {
	key: 0,
	class: "notecard__actions"
}, Q = /* @__PURE__ */ xt(/* @__PURE__ */ W({
	__name: "NcNoteCard",
	props: {
		heading: { default: void 0 },
		showAlert: { type: Boolean },
		text: { default: void 0 },
		type: { default: "warning" }
	},
	setup(e) {
		let t = e, r = A(), i = j(() => t.showAlert || t.type === "error"), a = j(() => {
			switch (t.type) {
				case "error": return te;
				case "success": return D;
				case "info": return je;
				case "neutral": return Ie;
				default: return Te;
			}
		});
		return (t, o) => (Y(), H("div", {
			class: q(["notecard", {
				[`notecard--${e.type}`]: e.type,
				"notecard--legacy": U(ht),
				"notecard--with-actions": r.actions
			}]),
			role: i.value ? "alert" : "note"
		}, [
			zt(t.$slots, "icon", {}, () => [L(U(Ye), {
				path: a.value,
				class: q(["notecard__icon", { "notecard__icon--heading": e.heading }]),
				inline: ""
			}, null, 8, ["path", "class"])], !0),
			n("div", Dc, [e.heading ? (Y(), H("p", Oc, G(e.heading), 1)) : J("", !0), zt(t.$slots, "default", {}, () => [n("p", kc, G(e.text), 1)], !0)]),
			r.actions ? (Y(), H("div", Ac, [zt(t.$slots, "actions", {}, void 0, !0)])) : J("", !0)
		], 10, Ec));
	}
}), [["__scopeId", "data-v-c0e644a0"]]), jc = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-move\" viewBox=\"0 0 24 24\"><path d=\"M14,18V15H10V11H14V8L19,13M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z\" /></svg>", Mc = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-multiple\" viewBox=\"0 0 24 24\"><path d=\"M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z\" /></svg>", Nc = class extends Error {}, Pc = class {
	title;
	multiSelect;
	mimeTypeFilter;
	directoriesAllowed;
	noMenu;
	buttons;
	path;
	filter;
	canPick;
	container;
	disabledNavigation;
	constructor(e, t, n, r, i, a, o, s, c, l, u = !1) {
		this.title = e, this.multiSelect = t, this.mimeTypeFilter = n, this.directoriesAllowed = r, this.noMenu = i, this.path = o, this.filter = s, this.canPick = c, this.buttons = a, this.container = l, this.disabledNavigation = u;
	}
	async pickNodes() {
		let { default: e } = await import("./FilePicker-qWi4RBGN-CDnS2uBF.chunk.mjs"), t = await Tc(e, {
			allowPickDirectory: this.directoriesAllowed,
			noMenu: this.noMenu,
			buttons: this.buttons,
			name: this.title,
			path: this.path,
			mimetypeFilter: this.mimeTypeFilter,
			multiselect: this.multiSelect,
			filterFn: this.filter,
			canPickFn: this.canPick,
			disabledNavigation: this.disabledNavigation
		}, { container: this.container });
		if (!Array.isArray(t) || t.length === 0) throw new Nc("FilePicker: No nodes selected");
		return t;
	}
	async pick() {
		let e = await this.pickNodes();
		return this.multiSelect ? e.map((e) => e.path) : e[0]?.path ?? "/";
	}
}, Fc = class {
	title;
	multiSelect = !1;
	mimeTypeFilter = [];
	directoriesAllowed = !1;
	noMenu = !1;
	path;
	filter;
	canPick;
	buttons = [];
	container;
	disabledNavigation = !1;
	constructor(e) {
		this.title = e;
	}
	setContainer(e) {
		return this.container = e, this;
	}
	setMultiSelect(e) {
		return this.multiSelect = e, this;
	}
	addMimeTypeFilter(e) {
		return this.mimeTypeFilter.push(e), this;
	}
	setMimeTypeFilter(e) {
		return this.mimeTypeFilter = e, this;
	}
	addButton(e) {
		return typeof this.buttons == "function" && (Xe.warn("FilePicker buttons were set to factory, now overwritten with button object."), this.buttons = []), this.buttons.push(e), this;
	}
	setButtonFactory(e) {
		return this.buttons = e, this;
	}
	setType(e) {
		return this.buttons = (t, n) => {
			let r = [], i = t[0]?.displayname || Dt(n);
			if (e === 1) {
				let e = ze("Choose");
				t.length === 1 ? e = ze("Choose {file}", { file: i }) : this.multiSelect && (e = bt("Choose %n file", "Choose %n files", t.length)), r.push({
					callback: () => {},
					label: e,
					variant: "primary"
				});
			}
			return (e === 4 || e === 3) && r.push({
				callback: () => {},
				label: i ? ze("Copy to {target}", { target: i }) : ze("Copy"),
				icon: Mc,
				variant: e === 3 ? "primary" : "secondary"
			}), (e === 4 || e === 2) && r.push({
				callback: () => {},
				label: i ? ze("Move to {target}", { target: i }) : ze("Move"),
				icon: jc,
				variant: "primary"
			}), r;
		}, this;
	}
	allowDirectories(e = !0) {
		return this.directoriesAllowed = e, this;
	}
	setNoMenu(e = !0) {
		return this.noMenu = e, this;
	}
	startAt(e) {
		return this.path = e, this;
	}
	setFilter(e) {
		return this.filter = e, this;
	}
	setCanPick(e) {
		return this.canPick = e, this;
	}
	disableNavigation() {
		return this.disabledNavigation = !0, this;
	}
	build() {
		return new Pc(this.title, this.multiSelect, this.mimeTypeFilter, this.directoriesAllowed, this.noMenu, this.buttons, this.path, this.filter, this.canPick, this.container, this.disabledNavigation);
	}
};
function Ic(e) {
	return new Fc(e);
}
// node_modules/vue-material-design-icons/InformationOutline.vue
var Lc = {
	name: "InformationOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Rc = ["aria-hidden", "aria-label"], zc = [
	"fill",
	"width",
	"height"
], Bc = { key: 0 };
function Vc(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon information-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Bc, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z" }, null, -1)], 8, zc))], 16, Rc);
}
var Hc = /*#__PURE__*/ Z(Lc, [["render", Vc]]), Uc = { class: "info-icon-wrapper" }, Wc = {
	class: "info-popup",
	tabindex: "0"
}, Gc = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "InfoIcon",
	setup(e) {
		return (e, t) => (Y(), H("span", Uc, [L(U(lt), {
			popupRole: "tooltip",
			noFocusTrap: ""
		}, {
			trigger: N(() => [L(Hc, {
				class: "info-icon",
				size: 14,
				tabindex: "0"
			})]),
			default: N(() => [n("div", Wc, [zt(e.$slots, "default", {}, void 0, !0)])]),
			_: 3
		})]));
	}
}), [["__scopeId", "data-v-6c57a620"]]), Kc = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "DebitStatusChip",
	props: {
		status: {},
		paid: { type: Boolean },
		cancelled: { type: Boolean }
	},
	setup(e) {
		let t = e, n = j(() => t.status === "scheduled" ? k("rechnungswerk", "Lastschrift eingeplant") : t.status === "submitted" ? k("rechnungswerk", "Lastschrift eingereicht") : k("rechnungswerk", "Rücklastschrift"));
		return (t, r) => e.status && !e.cancelled ? (Y(), H("span", {
			key: 0,
			class: q([
				"rw-pill",
				"rw-debit-chip",
				e.status === "returned" && e.paid ? "rw-debit-chip--settled" : `rw-debit-chip--${e.status}`
			])
		}, G(n.value), 3)) : J("", !0);
	}
}), [["__scopeId", "data-v-e26971ad"]]), qc = {
	name: "PlusIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Jc = ["aria-hidden", "aria-label"], Yc = [
	"fill",
	"width",
	"height"
], Xc = { key: 0 };
function Zc(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon plus-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Xc, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" }, null, -1)], 8, Yc))], 16, Jc);
}
var Qc = /*#__PURE__*/ Z(qc, [["render", Zc]]), $c = {
	name: "DownloadIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, el = ["aria-hidden", "aria-label"], tl = [
	"fill",
	"width",
	"height"
], nl = { key: 0 };
function rl(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon download-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", nl, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z" }, null, -1)], 8, tl))], 16, el);
}
var il = /*#__PURE__*/ Z($c, [["render", rl]]), al = {
	name: "ContentCopyIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, ol = ["aria-hidden", "aria-label"], sl = [
	"fill",
	"width",
	"height"
], cl = { key: 0 };
function ll(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon content-copy-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", cl, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z" }, null, -1)], 8, sl))], 16, ol);
}
var ul = /*#__PURE__*/ Z(al, [["render", ll]]), dl = {
	name: "PencilOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, fl = ["aria-hidden", "aria-label"], pl = [
	"fill",
	"width",
	"height"
], ml = { key: 0 };
function hl(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon pencil-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", ml, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z" }, null, -1)], 8, pl))], 16, fl);
}
var gl = /*#__PURE__*/ Z(dl, [["render", hl]]), _l = {
	name: "CloseCircleIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, vl = ["aria-hidden", "aria-label"], yl = [
	"fill",
	"width",
	"height"
], bl = { key: 0 };
function xl(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon close-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", bl, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z" }, null, -1)], 8, yl))], 16, vl);
}
var Sl = /*#__PURE__*/ Z(_l, [["render", xl]]), Cl = {
	name: "CheckCircleIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, wl = ["aria-hidden", "aria-label"], Tl = [
	"fill",
	"width",
	"height"
], El = { key: 0 };
function Dl(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon check-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", El, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" }, null, -1)], 8, Tl))], 16, wl);
}
var Ol = /*#__PURE__*/ Z(Cl, [["render", Dl]]), kl = {
	name: "ClockOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Al = ["aria-hidden", "aria-label"], jl = [
	"fill",
	"width",
	"height"
], Ml = { key: 0 };
function Nl(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon clock-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Ml, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z" }, null, -1)], 8, jl))], 16, Al);
}
var Pl = /*#__PURE__*/ Z(kl, [["render", Nl]]), Fl = {
	name: "HelpCircleOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Il = ["aria-hidden", "aria-label"], Ll = [
	"fill",
	"width",
	"height"
], Rl = { key: 0 };
function zl(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon help-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Rl, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z" }, null, -1)], 8, Ll))], 16, Il);
}
var Bl = /*#__PURE__*/ Z(Fl, [["render", zl]]), Vl = {
	name: "AlertCircleOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Hl = ["aria-hidden", "aria-label"], Ul = [
	"fill",
	"width",
	"height"
], Wl = { key: 0 };
function Gl(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon alert-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Wl, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z" }, null, -1)], 8, Ul))], 16, Hl);
}
var Kl = /*#__PURE__*/ Z(Vl, [["render", Gl]]), ql = {
	name: "CheckboxBlankOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Jl = ["aria-hidden", "aria-label"], Yl = [
	"fill",
	"width",
	"height"
], Xl = { key: 0 };
function Zl(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon checkbox-blank-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Xl, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,5V19H5V5H19Z" }, null, -1)], 8, Yl))], 16, Jl);
}
var Ql = /*#__PURE__*/ Z(ql, [["render", Zl]]), $l = {
	name: "CheckboxMarkedIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, eu = ["aria-hidden", "aria-label"], tu = [
	"fill",
	"width",
	"height"
], nu = { key: 0 };
function ru(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon checkbox-marked-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", nu, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M10,17L5,12L6.41,10.58L10,14.17L17.59,6.58L19,8M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, tu))], 16, eu);
}
var iu = /*#__PURE__*/ Z($l, [["render", ru]]), au = {
	name: "CheckIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, ou = ["aria-hidden", "aria-label"], su = [
	"fill",
	"width",
	"height"
], cu = { key: 0 };
function lu(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon check-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", cu, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" }, null, -1)], 8, su))], 16, ou);
}
var uu = /*#__PURE__*/ Z(au, [["render", lu]]), du = {
	name: "CloseIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, fu = ["aria-hidden", "aria-label"], pu = [
	"fill",
	"width",
	"height"
], mu = { key: 0 };
function hu(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon close-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", mu, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" }, null, -1)], 8, pu))], 16, fu);
}
var gu = /*#__PURE__*/ Z(du, [["render", hu]]), _u = () => Ks("/invoices"), vu = (e) => Ks(`/invoices/${e}`), yu = (e) => qs("/invoices", { data: e }), bu = (e, t) => Js(`/invoices/${e}`, { data: t }), xu = (e) => Xs(`/invoices/${e}`), Su = (e) => qs(`/invoices/${e}/commit`, {}), Cu = (e) => qs(`/invoices/${e}/cancel`, {}), wu = (e) => qs(`/invoices/${e}/duplicate`, {}), Tu = (e, t) => qs(`/invoices/${e}/pay`, t ? { date: t } : {}), Eu = (e) => qs(`/invoices/${e}/unpay`, {}), Du = (e) => Ws(`/invoices/${e}/pdf`), Ou = (e) => Ws(`/invoices/${e}/preview`) + "?t=" + Date.now(), ku = (e) => {
	let t = document.createElement("a");
	t.href = Du(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, Au = (e, t) => qs(`/invoices/${e}/send`, t), ju = (e) => qs(`/invoices/${e}/datev`, {}), Mu = Tn("invoice", () => {
	let e = T([]), t = T(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await _u();
		} finally {
			t.value = !1;
		}
	}
	let r = (e) => vu(e);
	async function i(e) {
		let t = await yu(e);
		return await n(), t;
	}
	async function a(e, t) {
		let r = await bu(e, t);
		return await n(), r;
	}
	async function o(t) {
		await xu(t), e.value = e.value.filter((e) => e.id !== t);
	}
	async function s(e) {
		let t = await Su(e);
		return await n(), t;
	}
	async function c(e) {
		let t = await Cu(e);
		return await n(), t;
	}
	async function l(e) {
		let t = await wu(e);
		return await n(), t;
	}
	async function u(e, t) {
		let r = await Tu(e, t);
		return await n(), r;
	}
	async function d(e) {
		let t = await Eu(e);
		return await n(), t;
	}
	return {
		invoices: e,
		loading: t,
		fetchAll: n,
		get: r,
		create: i,
		update: a,
		remove: o,
		commit: s,
		cancel: c,
		duplicate: l,
		markPaid: u,
		markUnpaid: d
	};
}), Nu = [
	"C62",
	"HUR",
	"DAY",
	"MON",
	"KGM",
	"LS",
	"KWH",
	"LTR",
	"MTR",
	"KMT",
	"MTK",
	"GRM",
	"TNE"
], Pu = {
	C62: "Stück",
	HUR: "Stunde",
	DAY: "Tag",
	MON: "Monat",
	KGM: "kg",
	LS: "Pauschal",
	KWH: "kWh",
	LTR: "Liter",
	MTR: "Meter",
	KMT: "Kilometer",
	MTK: "m²",
	GRM: "Gramm",
	TNE: "Tonne"
}, Fu = [
	1900,
	700,
	0
], Iu = "Gem. § 19 UStG enthält der Rechnungsbetrag keine Umsatzsteuer.", Lu = {
	invoice: "Rechnung",
	quote: "Angebot"
}, Ru = {
	opening: "Anrede & Einleitung",
	closing: "Schlusstext"
}, zu = {
	draft: "Entwurf",
	committed: "Festgeschrieben",
	cancelled: "Storniert"
}, Bu = {
	invoice: "Rechnung",
	cancellation: "Storno",
	quote: "Angebot"
}, Vu = {
	draft: "Entwurf",
	open: "Offen",
	expired: "Abgelaufen",
	accepted: "Angenommen",
	rejected: "Abgelehnt",
	converted: "Übernommen",
	superseded: "Revidiert"
}, Hu = [
	"customerNumber",
	"contactPerson",
	"orderNumber",
	"referenceNumber",
	"buyerReference",
	"contractNumber",
	"projectReference",
	"supplierNumber"
], Uu = (e) => qs("/smtp/test", e), Wu = () => Ks("/settings"), Gu = (e) => Ys("/settings", { data: e }), Ku = (e) => Ys("/settings/logo", { path: e }), qu = () => Xs("/settings/logo"), Ju = (e) => `${Ws("/settings/logo")}?v=${e}`, Yu = (e) => Ys("/settings/archive-folder", { path: e }), Xu = () => Xs("/settings/archive-folder"), Zu = Tn("settings", () => {
	let e = T(null), t = T(!1), n = T(!1), r = j(() => {
		let t = e.value?.taxRates;
		return Array.isArray(t) && t.length > 0 ? t : Fu.map((e) => ({
			rateBp: e,
			label: null
		}));
	});
	async function i() {
		t.value = !0;
		try {
			e.value = await Wu();
		} finally {
			t.value = !1;
		}
	}
	async function a(t) {
		n.value = !0;
		try {
			return e.value = await Gu(t), e.value;
		} finally {
			n.value = !1;
		}
	}
	function o(e) {
		let t = r.value;
		return e === null || t.some((t) => t.rateBp === e) ? t : [...t, {
			rateBp: e,
			label: null
		}];
	}
	return {
		settings: e,
		loading: t,
		saving: n,
		taxRateOptions: r,
		rateOptions: o,
		fetch: i,
		save: a
	};
});
function Qu(e) {
	return e.includes(".") ? /^\d{1,3}(\.\d{3})+$/.test(e) : /^\d*$/.test(e);
}
function $u(e, t, n) {
	if (e == null) return null;
	let r = String(e).replace(/[\s  ]+/g, "");
	if (r === "") return null;
	let i = !1;
	if (r.startsWith("-") ? (i = !0, r = r.slice(1)) : r.startsWith("+") && (r = r.slice(1)), r === "" || !/^[0-9.,]+$/.test(r)) return null;
	let a = r.indexOf(","), o, s;
	if (a >= 0) {
		if (r.includes(",", a + 1) || (o = r.slice(0, a), s = r.slice(a + 1), s.includes("."))) return null;
	} else o = r, s = "";
	if (!Qu(o) || (o = o.split(".").join(""), o === "" && s === "") || (o === "" && (o = "0"), !/^\d+$/.test(o)) || s !== "" && !/^\d+$/.test(s) || s.length > t || (o = o.replace(/^0+/, ""), o === "" && (o = "0"), o.length > n)) return null;
	s = s.replace(/0+$/, "");
	let c = o + (s === "" ? "" : "." + s);
	return i && c !== "0" ? "-" + c : c;
}
function ed(e) {
	return e == null || String(e).trim() === "" ? "1" : $u(e, 3, 9);
}
function td(e) {
	return e == null || String(e).trim() === "" ? "0" : $u(e, 4, 9);
}
function nd(e) {
	if (e === null) return "";
	let [t, n] = e.split("."), r = t.startsWith("-") ? "-" : "";
	return r + (r ? t.slice(1) : t).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (n ? "," + n : "");
}
function rd(e) {
	if (e == null) return "";
	let t = String(e).trim();
	if (t === "") return "";
	if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(t)) return t;
	let n = t.startsWith("-");
	(n || t.startsWith("+")) && (t = t.slice(1));
	let [r, i = ""] = t.split("."), a = r.replace(/^0+/, "") || "0", o = i.replace(/0+$/, "");
	return nd((n && (a !== "0" || o !== "") ? "-" : "") + a + (o === "" ? "" : "." + o));
}
// src/utils/money.ts
function id(e) {
	return e == null ? "" : nd((e / 1e4).toFixed(4).replace(/(\.\d\d)(\d*?)0+$/, "$1$2"));
}
function ad(e) {
	let t = td(e);
	return t === null ? 0 : Math.round(Number.parseFloat(t) * 1e4);
}
function od(e) {
	let t = (e ?? 0) / 1e4;
	return new Intl.NumberFormat(void 0, {
		style: "currency",
		currency: "EUR",
		minimumFractionDigits: 2,
		maximumFractionDigits: 4
	}).format(t);
}
function $(e) {
	let t = (e ?? 0) / 100;
	return new Intl.NumberFormat(void 0, {
		style: "currency",
		currency: "EUR"
	}).format(t);
}
function sd(e) {
	let t = e / 100;
	return `${Number.isInteger(t) ? t : t.toFixed(1).replace(".", ",")} %`;
}
function cd(e) {
	let t = e.trim().replace(",", ".");
	return t === "" || !/^\d{1,2}(\.\d)?$/.test(t) ? null : Math.round(Number(t) * 100);
}
function ld(e) {
	let t = e / 100;
	return Number.isInteger(t) ? String(t) : t.toFixed(1).replace(".", ",");
}
// src/views/InvoicesView.vue?vue&type=script&setup=true&lang.ts
var ud = { class: "rw-view" }, dd = { class: "rw-view__head" }, fd = { key: 2 }, pd = { class: "rw-filterbar" }, md = ["onClick"], hd = { class: "rw-chip__n" }, gd = {
	key: 0,
	class: "rw-chip rw-chip--sum"
}, _d = { class: "rw-table-wrap" }, vd = { class: "rw-table" }, yd = { class: "rw-th-info" }, bd = { class: "rw-info-popup" }, xd = { class: "rw-info-popup__hint" }, Sd = { class: "rw-info-popup__group" }, Cd = { class: "rw-legend__label" }, wd = { class: "rw-legend__item" }, Td = { class: "rw-legend__item" }, Ed = { class: "rw-legend__item" }, Dd = {
	key: 0,
	class: "rw-info-popup__group"
}, Od = { class: "rw-legend__label" }, kd = { class: "rw-legend__item" }, Ad = { class: "rw-legend__item" }, jd = { class: "rw-legend__item" }, Md = { class: "rw-legend__item" }, Nd = { class: "rw-legend__item" }, Pd = { class: "num" }, Fd = { class: "rw-col-paid" }, Id = ["onClick"], Ld = { class: "rw-status-cell" }, Rd = { class: "rw-nowrap" }, zd = {
	key: 0,
	class: "rw-pill"
}, Bd = { class: "num" }, Vd = ["aria-label", "onKeyup"], Hd = ["title", "onClick"], Ud = { class: "rw-col-paid" }, Wd = [
	"aria-label",
	"title",
	"onClick"
], Gd = { class: "rw-col-actions" }, Kd = { class: "rw-actions" }, qd = 864e5, Jd = /* @__PURE__ */ W({
	__name: "InvoicesView",
	setup(e) {
		let t = ti(), r = Mu(), i = Zu(), a = T(""), o = j(() => !!i.settings?.imapHost), s = j(() => r.invoices.some((e) => !!e.datevStatus)), c = j(() => o.value || s.value), l = [
			{
				key: "all",
				label: "Alle"
			},
			{
				key: "open",
				label: "Offen"
			},
			{
				key: "overdue",
				label: "Überfällig"
			},
			{
				key: "paid",
				label: "Bezahlt"
			}
		], d = T("all"), f = (e) => e.paymentStatus === "unpaid" || e.paymentStatus === "overdue", m = j(() => {
			let e = {
				all: r.invoices.length,
				open: 0,
				overdue: 0,
				paid: 0
			};
			for (let t of r.invoices) f(t) && e.open++, t.paymentStatus === "overdue" && e.overdue++, t.paymentStatus === "paid" && e.paid++;
			return e;
		}), h = j(() => r.invoices.reduce((e, t) => e + (f(t) ? t.totalCents : 0), 0)), _ = j(() => {
			switch (d.value) {
				case "open": return r.invoices.filter(f);
				case "overdue": return r.invoices.filter((e) => e.paymentStatus === "overdue");
				case "paid": return r.invoices.filter((e) => e.paymentStatus === "paid");
				default: return r.invoices;
			}
		});
		function v(e) {
			return e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e);
		}
		function y(e) {
			let t = v(e);
			t.setHours(0, 0, 0, 0);
			let n = /* @__PURE__ */ new Date();
			return n.setHours(0, 0, 0, 0), Math.round((t.getTime() - n.getTime()) / qd);
		}
		function ee(e) {
			return e ? v(e).toLocaleDateString(void 0, {
				day: "numeric",
				month: "numeric"
			}) : "";
		}
		let b = (e) => e.paymentStatus === "overdue" ? "rw-amt-overdue" : e.paymentStatus === "paid" ? "rw-amt-paid" : "";
		function x(e) {
			if (e.paymentStatus === "paid") return e.paidAt ? k("rechnungswerk", "bezahlt am {date}", { date: ee(e.paidAt) }) : k("rechnungswerk", "bezahlt");
			if (!e.dueDate) return "";
			let t = y(e.dueDate);
			if (e.paymentStatus === "overdue") {
				let e = -t;
				return e === 1 ? k("rechnungswerk", "1 Tag überfällig") : k("rechnungswerk", "{days} Tage überfällig", { days: String(e) });
			}
			return e.paymentStatus === "unpaid" ? t <= 0 ? k("rechnungswerk", "fällig heute") : t === 1 ? k("rechnungswerk", "fällig morgen ({date})", { date: ee(e.dueDate) }) : k("rechnungswerk", "fällig in {days} Tagen ({date})", {
				days: String(t),
				date: ee(e.dueDate)
			}) : "";
		}
		let S = (e) => e.paymentStatus === "paid" ? k("rechnungswerk", "Als unbezahlt markieren") : k("rechnungswerk", "Als bezahlt markieren");
		function te(e) {
			return e.paymentStatus === "paid" ? e.paidAt ? k("rechnungswerk", "Bezahlt am {date} – klicken, um die Zahlung zurückzunehmen", { date: ee(e.paidAt) }) : k("rechnungswerk", "Bezahlt – klicken, um die Zahlung zurückzunehmen") : k("rechnungswerk", "Als bezahlt markieren");
		}
		async function ne(e) {
			a.value = "";
			try {
				e.paymentStatus === "paid" ? await r.markUnpaid(e.id) : await r.markPaid(e.id);
			} catch (e) {
				a.value = e.message ?? k("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden");
			}
		}
		let C = T(null), re = T("");
		function w(e) {
			let t = e ? v(e) : /* @__PURE__ */ new Date(), n = String(t.getMonth() + 1).padStart(2, "0"), r = String(t.getDate()).padStart(2, "0");
			return `${t.getFullYear()}-${n}-${r}`;
		}
		function ie(e) {
			a.value = "", re.value = w(e.paidAt), C.value = e.id;
		}
		function D() {
			C.value = null;
		}
		async function ae(e) {
			if (!re.value) D();
			else {
				a.value = "";
				try {
					await r.markPaid(e.id, re.value), C.value = null;
				} catch (e) {
					a.value = e.message ?? k("rechnungswerk", "Zahldatum konnte nicht geändert werden");
				}
			}
		}
		let oe = {
			draft: gl,
			committed: ts,
			cancelled: Sl
		}, se = {
			pending: Pl,
			confirmed: Ol,
			unknown: Bl,
			failed: Sl,
			send_failed: Kl,
			sending: Bl
		}, ce = (e) => oe[e] ?? Ja, le = (e) => e ? se[e] ?? null : null, A = {
			pending: k("rechnungswerk", "An DATEV gesendet – Bestätigung ausstehend"),
			confirmed: k("rechnungswerk", "Von DATEV bestätigt (Beleg angenommen)"),
			unknown: k("rechnungswerk", "DATEV-Antwort prüfen"),
			failed: k("rechnungswerk", "Von DATEV abgelehnt"),
			send_failed: k("rechnungswerk", "Nicht an DATEV gesendet, im Editor nachsenden"),
			sending: k("rechnungswerk", "DATEV-Versand unklar, nach 20 Minuten im Editor erneut senden")
		}, ue = (e) => A[e] ?? "", de = (e) => k("rechnungswerk", zu[e] ?? e), fe = (e) => k("rechnungswerk", Bu[e] ?? e), pe = (e) => e.relatedNumber ? k("rechnungswerk", "{type} zu Rechnung {number}", {
			type: fe(e.invoiceType),
			number: e.relatedNumber
		}) : fe(e.invoiceType);
		function me(e) {
			return e ? new Date(e).toLocaleDateString() : "—";
		}
		Ut(() => {
			r.fetchAll().catch((e) => {
				a.value = e.message ?? k("rechnungswerk", "Laden fehlgeschlagen");
			}), i.fetch().catch(() => {});
		});
		function he() {
			t.push({ name: "invoice-new" });
		}
		function ge(e) {
			t.push({
				name: "invoice-detail",
				params: { id: String(e) }
			});
		}
		function M(e) {
			ku(e);
		}
		async function ve(e) {
			a.value = "";
			try {
				let n = await r.duplicate(e);
				n.warnings?.includes("DIRECT_DEBIT_RESET_TO_TRANSFER") && Qe(k("rechnungswerk", "Die Kopie wird per Überweisung bezahlt: Das Mandat der Vorlage ist nicht mehr verwendbar.")), t.push({
					name: "invoice-detail",
					params: { id: String(n.id) }
				});
			} catch (e) {
				a.value = e.message ?? k("rechnungswerk", "Duplizieren fehlgeschlagen");
			}
		}
		return (e, t) => {
			let i = g("tooltip");
			return Y(), H("div", ud, [
				n("div", dd, [n("h2", null, G(U(k)("rechnungswerk", "Rechnungen")), 1), L(U(B), {
					variant: "primary",
					onClick: he
				}, {
					icon: N(() => [L(Qc, { size: 20 })]),
					default: N(() => [V(" " + G(U(k)("rechnungswerk", "Neue Rechnung")), 1)]),
					_: 1
				})]),
				a.value ? (Y(), R(U(Q), {
					key: 0,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : J("", !0),
				!U(r).loading && U(r).invoices.length === 0 ? (Y(), R(U(_e), {
					key: 1,
					name: U(k)("rechnungswerk", "Noch keine Rechnungen"),
					description: U(k)("rechnungswerk", "Lege deine erste Rechnung an.")
				}, {
					icon: N(() => [L(Ja, { size: 20 })]),
					_: 1
				}, 8, ["name", "description"])) : U(r).invoices.length > 0 ? (Y(), H("div", fd, [n("div", pd, [(Y(), H(F, null, u(l, (e) => n("button", {
					key: e.key,
					class: q(["rw-chip", {
						"rw-chip--active": d.value === e.key,
						"rw-chip--overdue": e.key === "overdue"
					}]),
					onClick: (t) => d.value = e.key
				}, [V(G(U(k)("rechnungswerk", e.label)) + " ", 1), n("span", hd, G(m.value[e.key]), 1)], 10, md)), 64)), h.value > 0 ? (Y(), H("span", gd, [V(G(U(k)("rechnungswerk", "Offen gesamt:")) + " ", 1), n("strong", null, G(U($)(h.value)), 1)])) : J("", !0)]), n("div", _d, [n("table", vd, [n("thead", null, [n("tr", null, [
					n("th", null, [n("span", yd, [V(G(U(k)("rechnungswerk", "Status")) + " ", 1), L(Gc, null, {
						default: N(() => [n("div", bd, [
							n("p", xd, G(U(k)("rechnungswerk", "Pro Zeile: links der Rechnungsstatus, rechts (falls vorhanden) der DATEV-Status.")), 1),
							n("div", Sd, [
								n("span", Cd, G(U(k)("rechnungswerk", "Rechnung")), 1),
								n("span", wd, [L(ts, {
									size: 16,
									class: "rw-sicon rw-sicon--committed"
								}), V(" " + G(U(k)("rechnungswerk", "Festgeschrieben")), 1)]),
								n("span", Td, [L(gl, {
									size: 16,
									class: "rw-sicon rw-sicon--draft"
								}), V(" " + G(U(k)("rechnungswerk", "Entwurf")), 1)]),
								n("span", Ed, [L(Sl, {
									size: 16,
									class: "rw-sicon rw-sicon--cancelled"
								}), V(" " + G(U(k)("rechnungswerk", "Storniert")), 1)])
							]),
							c.value ? (Y(), H("div", Dd, [
								n("span", Od, G(U(k)("rechnungswerk", "DATEV-Übergabe")), 1),
								n("span", kd, [L(Ol, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-confirmed"
								}), V(" " + G(U(k)("rechnungswerk", "bestätigt")), 1)]),
								n("span", Ad, [L(Pl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-pending"
								}), V(" " + G(U(k)("rechnungswerk", "gesendet")), 1)]),
								n("span", jd, [L(Bl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-unknown"
								}), V(" " + G(U(k)("rechnungswerk", "Antwort prüfen")), 1)]),
								n("span", Md, [L(Kl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-send_failed"
								}), V(" " + G(U(k)("rechnungswerk", "nicht gesendet")), 1)]),
								n("span", Nd, [L(Bl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-sending"
								}), V(" " + G(U(k)("rechnungswerk", "Versand unklar")), 1)])
							])) : J("", !0)
						])]),
						_: 1
					})])]),
					n("th", null, G(U(k)("rechnungswerk", "Nummer")), 1),
					n("th", null, G(U(k)("rechnungswerk", "Empfänger")), 1),
					n("th", null, G(U(k)("rechnungswerk", "Datum")), 1),
					n("th", Pd, G(U(k)("rechnungswerk", "Brutto")), 1),
					n("th", Fd, G(U(k)("rechnungswerk", "Bezahlt")), 1),
					t[2] ||= n("th", { class: "rw-col-actions" }, null, -1)
				])]), n("tbody", null, [(Y(!0), H(F, null, u(_.value, (e) => (Y(), H("tr", {
					key: e.id,
					class: q(["rw-row-clickable", { "rw-row--overdue": e.paymentStatus === "overdue" }]),
					onClick: (t) => ge(e.id)
				}, [
					n("td", null, [n("span", Ld, [(Y(), R(p(ce(e.status)), {
						size: 20,
						class: q(["rw-sicon", `rw-sicon--${e.status}`]),
						title: de(e.status)
					}, null, 8, ["class", "title"])), c.value && e.datevStatus && le(e.datevStatus) ? (Y(), R(p(le(e.datevStatus)), {
						key: 0,
						size: 18,
						class: q(["rw-sicon", `rw-sicon--datev-${e.datevStatus}`]),
						title: ue(e.datevStatus)
					}, null, 8, ["class", "title"])) : J("", !0)])]),
					n("td", Rd, [
						V(G(e.number ?? U(k)("rechnungswerk", "(Entwurf)")) + " ", 1),
						e.invoiceType === "invoice" ? J("", !0) : X((Y(), H("span", zd, [V(G(fe(e.invoiceType)), 1)])), [[i, pe(e)]]),
						L(Kc, {
							status: e.directDebit?.status,
							paid: e.paidAt !== null,
							cancelled: e.status === "cancelled"
						}, null, 8, [
							"status",
							"paid",
							"cancelled"
						])
					]),
					n("td", null, G(e.recipientName ?? "—"), 1),
					n("td", null, G(me(e.issueDate ?? e.createdAt)), 1),
					n("td", Bd, [n("span", { class: q(b(e)) }, G(U($)(e.totalCents)), 3), C.value === e.id ? (Y(), H("div", {
						key: 0,
						class: "rw-paid-edit",
						onClick: t[1] ||= Fe(() => {}, ["stop"])
					}, [
						X(n("input", {
							"onUpdate:modelValue": t[0] ||= (e) => re.value = e,
							type: "date",
							class: "rw-input rw-paid-input",
							"aria-label": U(k)("rechnungswerk", "Zahldatum"),
							onKeyup: [E((t) => ae(e), ["enter"]), E(D, ["esc"])]
						}, null, 40, Vd), [[O, re.value]]),
						L(U(B), {
							variant: "primary",
							"aria-label": U(k)("rechnungswerk", "Zahldatum speichern"),
							title: U(k)("rechnungswerk", "Zahldatum speichern"),
							onClick: Fe((t) => ae(e), ["stop"])
						}, {
							icon: N(() => [L(uu, { size: 18 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						]),
						L(U(B), {
							variant: "tertiary",
							"aria-label": U(k)("rechnungswerk", "Abbrechen"),
							title: U(k)("rechnungswerk", "Abbrechen"),
							onClick: Fe(D, ["stop"])
						}, {
							icon: N(() => [L(gu, { size: 18 })]),
							_: 1
						}, 8, ["aria-label", "title"])
					])) : e.paymentStatus === "paid" ? (Y(), H("button", {
						key: 1,
						type: "button",
						class: "rw-subline rw-subline--editable",
						title: U(k)("rechnungswerk", "Zahldatum ändern"),
						onClick: Fe((t) => ie(e), ["stop"])
					}, G(x(e)), 9, Hd)) : x(e) ? (Y(), H("div", {
						key: 2,
						class: q(["rw-subline", { "rw-subline--overdue": e.paymentStatus === "overdue" }])
					}, G(x(e)), 3)) : J("", !0)]),
					n("td", Ud, [e.paymentStatus ? (Y(), H("button", {
						key: 0,
						class: q(["rw-paybox", e.paymentStatus === "paid" ? "rw-paybox--paid" : "rw-paybox--open"]),
						"aria-label": S(e),
						title: te(e),
						onClick: Fe((t) => ne(e), ["stop"])
					}, [(Y(), R(p(e.paymentStatus === "paid" ? iu : Ql), { size: 22 }))], 10, Wd)) : J("", !0)]),
					n("td", Gd, [n("div", Kd, [e.invoiceType === "cancellation" ? J("", !0) : (Y(), R(U(B), {
						key: 0,
						variant: "tertiary",
						"aria-label": U(k)("rechnungswerk", "Duplizieren"),
						title: U(k)("rechnungswerk", "Als Vorlage für neue Rechnung duplizieren"),
						onClick: Fe((t) => ve(e.id), ["stop"])
					}, {
						icon: N(() => [L(ul, { size: 20 })]),
						_: 1
					}, 8, [
						"aria-label",
						"title",
						"onClick"
					])), e.status === "draft" ? J("", !0) : (Y(), R(U(B), {
						key: 1,
						variant: "tertiary",
						"aria-label": U(k)("rechnungswerk", "PDF herunterladen"),
						title: U(k)("rechnungswerk", "PDF herunterladen"),
						onClick: Fe((t) => M(e.id), ["stop"])
					}, {
						icon: N(() => [L(il, { size: 20 })]),
						_: 1
					}, 8, [
						"aria-label",
						"title",
						"onClick"
					]))])])
				], 10, Id))), 128))])])])])) : J("", !0)
			]);
		};
	}
}), Yd = {
	name: "DeleteIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Xd = ["aria-hidden", "aria-label"], Zd = [
	"fill",
	"width",
	"height"
], Qd = { key: 0 };
function $d(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon delete-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Qd, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" }, null, -1)], 8, Zd))], 16, Xd);
}
var ef = /*#__PURE__*/ Z(Yd, [["render", $d]]), tf = {
	name: "SendIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, nf = ["aria-hidden", "aria-label"], rf = [
	"fill",
	"width",
	"height"
], af = { key: 0 };
function of(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon send-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", af, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M2,21L23,12L2,3V10L17,12L2,14V21Z" }, null, -1)], 8, rf))], 16, nf);
}
var sf = /*#__PURE__*/ Z(tf, [["render", of]]), cf = {
	name: "UploadIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, lf = ["aria-hidden", "aria-label"], uf = [
	"fill",
	"width",
	"height"
], df = { key: 0 };
function ff(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon upload-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", df, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M9,16V10H5L12,3L19,10H15V16H9M5,20V18H19V20H5Z" }, null, -1)], 8, uf))], 16, lf);
}
var pf = /*#__PURE__*/ Z(cf, [["render", ff]]), mf = {
	name: "EyeOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, hf = ["aria-hidden", "aria-label"], gf = [
	"fill",
	"width",
	"height"
], _f = { key: 0 };
function vf(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon eye-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", _f, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z" }, null, -1)], 8, gf))], 16, hf);
}
var yf = /*#__PURE__*/ Z(mf, [["render", vf]]), bf = {
	name: "FileMoveOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, xf = ["aria-hidden", "aria-label"], Sf = [
	"fill",
	"width",
	"height"
], Cf = { key: 0 };
function wf(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-move-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Cf, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 20.41 4.12 20.8 4.34 21.12C4.41 21.23 4.5 21.33 4.59 21.41C4.95 21.78 5.45 22 6 22H13.53C13 21.42 12.61 20.75 12.35 20H6V4H13V9H18V12C18.7 12 19.37 12.12 20 12.34V8L14 2M18 23L23 18.5L20 15.8L18 14V17H14V20H18V23Z" }, null, -1)], 8, Sf))], 16, xf);
}
var Tf = /*#__PURE__*/ Z(bf, [["render", wf]]), Ef = {
	name: "FileEditOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Df = ["aria-hidden", "aria-label"], Of = [
	"fill",
	"width",
	"height"
], kf = { key: 0 };
function Af(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-edit-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", kf, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M10 20H6V4H13V9H18V12.1L20 10.1V8L14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H10V20M20.2 13C20.3 13 20.5 13.1 20.6 13.2L21.9 14.5C22.1 14.7 22.1 15.1 21.9 15.3L20.9 16.3L18.8 14.2L19.8 13.2C19.9 13.1 20 13 20.2 13M20.2 16.9L14.1 23H12V20.9L18.1 14.8L20.2 16.9Z" }, null, -1)], 8, Of))], 16, Df);
}
var jf = /*#__PURE__*/ Z(Ef, [["render", Af]]), Mf = (e) => Ks(`/contacts/search?q=${encodeURIComponent(e)}`), Nf = () => Ks("/me"), Pf = { class: "contact-picker" }, Ff = ["value", "placeholder"], If = {
	key: 0,
	class: "contact-picker__list"
}, Lf = ["onMousedown"], Rf = {
	key: 0,
	class: "muted"
}, zf = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "ContactPicker",
	props: { modelValue: {} },
	emits: ["update:modelValue", "select"],
	setup(e, { emit: t }) {
		let r = t, i = T([]), a = T(!1), o = null;
		function s(e) {
			r("update:modelValue", e), o && clearTimeout(o), e.trim().length < 2 ? (i.value = [], a.value = !1) : o = setTimeout(async () => {
				try {
					i.value = await Mf(e.trim()), a.value = i.value.length > 0;
				} catch {
					i.value = [], a.value = !1;
				}
			}, 300);
		}
		function c(e) {
			r("update:modelValue", e.name), r("select", e), a.value = !1, i.value = [];
		}
		function l() {
			setTimeout(() => {
				a.value = !1;
			}, 150);
		}
		return Be(() => {
			o && clearTimeout(o);
		}), (t, r) => (Y(), H("div", Pf, [n("input", {
			value: e.modelValue,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: U(k)("rechnungswerk", "Name eingeben oder Kontakt wählen\xA0…"),
			onInput: r[0] ||= (e) => s(e.target.value),
			onFocus: r[1] ||= (e) => a.value = i.value.length > 0,
			onBlur: l
		}, null, 40, Ff), a.value && i.value.length > 0 ? (Y(), H("ul", If, [(Y(!0), H(F, null, u(i.value, (e, t) => (Y(), H("li", {
			key: t,
			class: "contact-picker__item",
			onMousedown: Fe((t) => c(e), ["prevent"])
		}, [n("strong", null, G(e.name), 1), e.email ? (Y(), H("span", Rf, G(e.email), 1)) : J("", !0)], 40, Lf))), 128))])) : J("", !0)]));
	}
}), [["__scopeId", "data-v-23f7f625"]]), Bf = null, Vf = () => (Bf === null && (Bf = Ks("/countries").catch((e) => {
	throw Bf = null, e;
})), Bf), Hf = ["disabled", "title"], Uf = ["value"], Wf = ["value"], Gf = /* @__PURE__ */ W({
	__name: "CountrySelect",
	props: /*@__PURE__*/ Ze({
		selectClass: { default: "rw-input" },
		disabled: {
			type: Boolean,
			default: !1
		}
	}, {
		modelValue: { required: !0 },
		modelModifiers: {}
	}),
	emits: ["update:modelValue"],
	setup(e) {
		let t = ce(e, "modelValue"), n = T([]), r = j(() => {
			let e = n.value.find((e) => e.code === t.value);
			return e ? `${e.label} (${e.code})` : t.value ?? "";
		}), i = j(() => {
			let e = t.value ?? "";
			return e === "" || n.value.length === 0 ? e : n.value.some((t) => t.code === e) ? "" : e;
		});
		return Ut(async () => {
			try {
				n.value = await Vf();
			} catch {
				n.value = [];
			}
		}), (a, o) => X((Y(), H("select", {
			"onUpdate:modelValue": o[0] ||= (e) => t.value = e,
			class: q(e.selectClass),
			disabled: e.disabled,
			title: r.value
		}, [i.value === "" ? J("", !0) : (Y(), H("option", {
			key: 0,
			value: i.value
		}, G(i.value), 9, Uf)), (Y(!0), H(F, null, u(n.value, (e) => (Y(), H("option", {
			key: e.code,
			value: e.code
		}, G(e.label) + " (" + G(e.code) + ")", 9, Wf))), 128))], 10, Hf)), [[S, t.value]]);
	}
}), Kf = () => Ks("/customers"), qf = (e) => qs("/customers", { data: e }), Jf = (e, t) => Js(`/customers/${e}`, { data: t }), Yf = (e) => Xs(`/customers/${e}`), Xf = Tn("customer", () => {
	let e = T([]), t = T(!1);
	function n() {
		e.value.sort((e, t) => e.name.localeCompare(t.name));
	}
	async function r() {
		t.value = !0;
		try {
			e.value = await Kf();
		} finally {
			t.value = !1;
		}
	}
	async function i(t) {
		let r = await qf(t);
		return e.value.push(r), n(), r;
	}
	async function a(t, r) {
		let i = await Jf(t, r), a = e.value.findIndex((e) => e.id === t);
		return a >= 0 && (e.value[a] = i), n(), i;
	}
	async function o(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await Yf(t);
		} catch (t) {
			throw r && n >= 0 && e.value.splice(n, 0, r), t;
		}
	}
	return {
		customers: e,
		loading: t,
		fetchAll: r,
		create: i,
		update: a,
		remove: o
	};
}), Zf = { class: "customer-picker" }, Qf = ["value", "placeholder"], $f = {
	key: 0,
	class: "customer-picker__list"
}, ep = ["onMousedown"], tp = { class: "muted" }, np = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "CustomerPicker",
	emits: ["select"],
	setup(e, { emit: t }) {
		let r = t, i = Xf(), a = T(""), o = T([]), s = T(!1);
		Ut(() => {
			i.customers.length === 0 && i.fetchAll().catch((e) => console.error("[rechnungswerk] customer picker:", e));
		});
		function c(e) {
			a.value = e;
			let t = e.trim().toLowerCase();
			t === "" ? (o.value = [], s.value = !1) : (o.value = i.customers.filter((e) => `${e.name} ${e.customerNumber} ${e.city ?? ""} ${e.vatId ?? ""}`.toLowerCase().includes(t)).slice(0, 20), s.value = o.value.length > 0);
		}
		function l(e) {
			a.value = "", o.value = [], s.value = !1, r("select", e);
		}
		function d() {
			setTimeout(() => {
				s.value = !1;
			}, 150);
		}
		return (e, t) => (Y(), H("div", Zf, [n("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: U(k)("rechnungswerk", "Kunde suchen oder anlegen\xA0…"),
			onInput: t[0] ||= (e) => c(e.target.value),
			onFocus: t[1] ||= (e) => s.value = o.value.length > 0,
			onBlur: d
		}, null, 40, Qf), s.value && o.value.length > 0 ? (Y(), H("ul", $f, [(Y(!0), H(F, null, u(o.value, (e) => (Y(), H("li", {
			key: e.id,
			class: "customer-picker__item",
			onMousedown: Fe((t) => l(e), ["prevent"])
		}, [n("strong", null, G(e.name), 1), n("span", tp, G([
			e.customerNumber,
			[e.postalCode, e.city].filter(Boolean).join(" "),
			e.vatId
		].filter(Boolean).join(" · ")), 1)], 40, ep))), 128))])) : J("", !0)]));
	}
}), [["__scopeId", "data-v-32669ce5"]]), rp = { class: "product-picker" }, ip = ["value", "placeholder"], ap = {
	key: 0,
	class: "product-picker__panel"
}, op = { class: "product-picker__head" }, sp = { class: "product-picker__list" }, cp = ["onMousedown"], lp = { class: "muted" }, up = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "ProductPicker",
	props: { products: {} },
	emits: ["select"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = T(""), o = T([]), s = T(!1), c = null, l = j(() => a.value.trim() === "" ? k("rechnungswerk", "Alle Produkte ({gesamt})", { gesamt: r.products.length }) : k("rechnungswerk", "{treffer} Treffer", { treffer: o.value.length }));
		function d(e) {
			return [`${id(e.defaultPriceE4)} €`, e.defaultUnitLabel || k("rechnungswerk", Pu[e.defaultUnitCode])].filter(Boolean).join(" · ");
		}
		function f(e) {
			let t = e.trim().toLowerCase();
			return t === "" ? r.products : r.products.filter((e) => `${e.name} ${e.description ?? ""}`.toLowerCase().includes(t));
		}
		function p(e) {
			a.value = e, o.value = f(e), s.value = o.value.length > 0;
		}
		function m() {
			c !== null && (clearTimeout(c), c = null), o.value = f(a.value), s.value = o.value.length > 0;
		}
		function h(e) {
			a.value = "", o.value = [], s.value = !1, i("select", e);
		}
		function g() {
			c = window.setTimeout(() => {
				s.value = !1, c = null;
			}, 150);
		}
		return (e, t) => (Y(), H("div", rp, [n("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: U(k)("rechnungswerk", "Produkt wählen oder suchen\xA0…"),
			onInput: t[0] ||= (e) => p(e.target.value),
			onFocus: m,
			onClick: m,
			onBlur: g
		}, null, 40, ip), s.value && o.value.length > 0 ? (Y(), H("div", ap, [n("div", op, G(l.value), 1), n("ul", sp, [(Y(!0), H(F, null, u(o.value, (e) => (Y(), H("li", {
			key: e.id,
			class: "product-picker__item",
			onMousedown: Fe((t) => h(e), ["prevent"])
		}, [n("strong", null, G(e.name), 1), n("span", lp, G(d(e)), 1)], 40, cp))), 128))])])) : J("", !0)]));
	}
}), [["__scopeId", "data-v-defbe2a7"]]);
// src/types/editor.ts
function dp(e = 1900) {
	return {
		productId: null,
		name: "",
		description: "",
		quantity: "1",
		unitCode: "C62",
		unitLabel: "",
		priceInput: "0,00",
		taxRateBp: e
	};
}
function fp(e, t) {
	return {
		productId: e.id,
		name: e.name,
		description: e.description ?? "",
		quantity: "1",
		unitCode: e.defaultUnitCode,
		unitLabel: e.defaultUnitLabel ?? "",
		priceInput: id(e.defaultPriceE4),
		taxRateBp: t ? 0 : e.defaultTaxRateBp
	};
}
function pp(e) {
	return {
		productId: e.productId,
		name: e.name,
		description: e.description ?? "",
		quantity: rd(e.quantity),
		unitCode: e.unitCode,
		unitLabel: e.unitLabel ?? "",
		priceInput: id(e.unitPriceE4),
		taxRateBp: e.taxRateBp
	};
}
// src/utils/invoiceCalc.ts
function mp(e, t) {
	let n = ed(e);
	if (n === null) return 0;
	let r = Math.round(Number(n) * 1e3);
	return Math.round(r * t / 1e5);
}
function hp(e, t = !1, n = 0) {
	let r = /* @__PURE__ */ new Map(), i = 0;
	for (let t of e) {
		let e = Number(t.taxRateBp), n = Number(t.lineTotalCents);
		i += n, r.set(e, (r.get(e) ?? 0) + n);
	}
	let a = [...r.entries()].sort((e, t) => e[0] - t[0]).map(([e, n]) => ({
		rateBp: e,
		netCents: n,
		taxCents: t ? 0 : Math.round(n * e / 1e4)
	})), o = a.reduce((e, t) => e + t.taxCents, 0);
	return {
		subtotalCents: i,
		taxBreakdown: a,
		totalCents: i + o + n,
		roundingAdjustmentCents: n
	};
}
// src/components/InvoiceItemsTable.vue?vue&type=script&setup=true&lang.ts
var gp = { class: "rw-table-wrap" }, _p = { class: "rw-table rw-table--positions" }, vp = {
	key: 0,
	class: "rw-col-actions"
}, yp = { class: "num" }, bp = { class: "num" }, xp = { class: "num" }, Sp = { class: "rw-sum" }, Cp = { key: 0 }, wp = { class: "rw-pos-main" }, Tp = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], Ep = { class: "num" }, Dp = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], Op = ["onUpdate:modelValue", "disabled"], kp = ["value"], Ap = { class: "num" }, jp = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], Mp = { class: "num" }, Np = ["onUpdate:modelValue", "disabled"], Pp = ["value"], Fp = { class: "rw-sum" }, Ip = {
	key: 0,
	class: "num"
}, Lp = {
	key: 0,
	class: "rw-pos-desc"
}, Rp = ["colspan"], zp = { class: "rw-sub-row" }, Bp = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder",
	"title"
], Vp = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], Hp = { key: 0 }, Up = ["colspan"], Wp = {
	key: 1,
	class: "rw-toolbar"
}, Gp = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "InvoiceItemsTable",
	props: /*@__PURE__*/ Ze({
		products: {},
		readonly: { type: Boolean },
		smallBusiness: { type: Boolean },
		specialTaxCase: {},
		defaultTaxRateBp: {}
	}, {
		items: { required: !0 },
		itemsModifiers: {}
	}),
	emits: ["update:items"],
	setup(e) {
		let t = ce(e, "items"), r = Zu(), i = e, a = j(() => t.value.some((e) => e.taxRateBp === 0)), o = (e) => mp(e.quantity, ad(e.priceInput));
		function s(e) {
			let t = ed(e.quantity);
			t !== null && (e.quantity = nd(t));
		}
		function c(e) {
			td(e.priceInput) !== null && (e.priceInput = id(ad(e.priceInput)));
		}
		w(() => i.smallBusiness, (e) => {
			if (e) for (let e of t.value) e.taxRateBp = 0;
		}, { immediate: !0 });
		let l = ti();
		function d() {
			l.push({ name: "products" });
		}
		function f(e) {
			return e.name.trim() === "" && e.description.trim() === "";
		}
		function p() {
			let e = t.value.length - 1;
			return e >= 0 && f(t.value[e]) ? e : -1;
		}
		function m() {
			p() === -1 && t.value.push(dp(i.smallBusiness ? 0 : i.defaultTaxRateBp ?? 1900));
		}
		function h(e) {
			let n = fp(e, i.smallBusiness ?? !1), r = p();
			r === -1 ? t.value.push(n) : t.value.splice(r, 1, n);
		}
		function g(e) {
			t.value.splice(e, 1);
		}
		return (i, l) => (Y(), H("div", null, [
			n("div", gp, [n("table", _p, [
				n("colgroup", null, [
					l[0] ||= n("col", null, null, -1),
					l[1] ||= n("col", { class: "rw-col-qty" }, null, -1),
					l[2] ||= n("col", { class: "rw-col-unit" }, null, -1),
					l[3] ||= n("col", { class: "rw-col-price" }, null, -1),
					l[4] ||= n("col", { class: "rw-col-tax" }, null, -1),
					l[5] ||= n("col", { class: "rw-col-sum" }, null, -1),
					e.readonly ? J("", !0) : (Y(), H("col", vp))
				]),
				n("thead", null, [n("tr", null, [
					n("th", null, G(U(k)("rechnungswerk", "Bezeichnung")), 1),
					n("th", yp, G(U(k)("rechnungswerk", "Menge")), 1),
					n("th", null, G(U(k)("rechnungswerk", "Einheit")), 1),
					n("th", bp, G(U(k)("rechnungswerk", "Einzelpreis (€)")), 1),
					n("th", xp, G(U(k)("rechnungswerk", "USt")), 1),
					n("th", Sp, G(U(k)("rechnungswerk", "Summe netto")), 1),
					e.readonly ? J("", !0) : (Y(), H("th", Cp))
				])]),
				n("tbody", null, [(Y(!0), H(F, null, u(t.value, (t, i) => (Y(), H(F, { key: i }, [n("tr", wp, [
					n("td", null, [X(n("input", {
						"onUpdate:modelValue": (e) => t.name = e,
						class: "rw-input",
						type: "text",
						readonly: e.readonly,
						placeholder: U(k)("rechnungswerk", "Leistung")
					}, null, 8, Tp), [[O, t.name]])]),
					n("td", Ep, [X(n("input", {
						"onUpdate:modelValue": (e) => t.quantity = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => s(t)
					}, null, 40, Dp), [[O, t.quantity]])]),
					n("td", null, [X(n("select", {
						"onUpdate:modelValue": (e) => t.unitCode = e,
						class: "rw-input",
						disabled: e.readonly
					}, [(Y(!0), H(F, null, u(U(Nu), (e) => (Y(), H("option", {
						key: e,
						value: e
					}, G(U(k)("rechnungswerk", U(Pu)[e])), 9, kp))), 128))], 8, Op), [[S, t.unitCode]])]),
					n("td", Ap, [X(n("input", {
						"onUpdate:modelValue": (e) => t.priceInput = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => c(t)
					}, null, 40, jp), [[O, t.priceInput]])]),
					n("td", Mp, [X(n("select", {
						"onUpdate:modelValue": (e) => t.taxRateBp = e,
						class: "rw-input",
						disabled: e.readonly || e.smallBusiness
					}, [(Y(!0), H(F, null, u(U(r).rateOptions(t.taxRateBp), (e) => (Y(), H("option", {
						key: e.rateBp,
						value: e.rateBp
					}, G(e.rateBp === 0 ? U(k)("rechnungswerk", "0 % (Nullsteuersatz)") : U(sd)(e.rateBp)), 9, Pp))), 128))], 8, Np), [[
						S,
						t.taxRateBp,
						void 0,
						{ number: !0 }
					]])]),
					n("td", Fp, G(U($)(o(t))), 1),
					e.readonly ? J("", !0) : (Y(), H("td", Ip, [L(U(B), {
						variant: "tertiary",
						"aria-label": U(k)("rechnungswerk", "Position entfernen"),
						onClick: (e) => g(i)
					}, {
						icon: N(() => [L(ef, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])]))
				]), !e.readonly || t.description || t.unitLabel ? (Y(), H("tr", Lp, [n("td", { colspan: e.readonly ? 6 : 7 }, [n("div", zp, [!e.readonly || t.unitLabel ? X((Y(), H("input", {
					key: 0,
					"onUpdate:modelValue": (e) => t.unitLabel = e,
					class: "rw-input rw-input--sub rw-unit-label",
					type: "text",
					maxlength: "64",
					readonly: e.readonly,
					placeholder: U(k)("rechnungswerk", "eigene Einheit"),
					title: U(k)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF; in der E-Rechnung wird die Einheit generisch (Stück) abgebildet.")
				}, null, 8, Bp)), [[O, t.unitLabel]]) : J("", !0), !e.readonly || t.description ? X((Y(), H("input", {
					key: 1,
					"onUpdate:modelValue": (e) => t.description = e,
					class: "rw-input rw-input--sub rw-desc",
					type: "text",
					readonly: e.readonly,
					placeholder: U(k)("rechnungswerk", "Beschreibung (optional)")
				}, null, 8, Vp)), [[O, t.description]]) : J("", !0)])], 8, Rp)])) : J("", !0)], 64))), 128)), t.value.length === 0 ? (Y(), H("tr", Hp, [n("td", {
					colspan: e.readonly ? 6 : 7,
					class: "rw-muted empty-row"
				}, G(U(k)("rechnungswerk", "Noch keine Positionen.")), 9, Up)])) : J("", !0)])
			])]),
			!e.readonly && !e.smallBusiness && !e.specialTaxCase && a.value ? (Y(), R(U(Q), {
				key: 0,
				type: "info",
				text: U(k)("rechnungswerk", "0 % ist der Nullsteuersatz (z. B. Photovoltaik nach § 12 Abs. 3 UStG). Für steuerfreie Umsätze den Steuerfall „Steuerfrei im Inland“ wählen.")
			}, null, 8, ["text"])) : J("", !0),
			e.readonly ? J("", !0) : (Y(), H("div", Wp, [L(U(B), { onClick: m }, {
				icon: N(() => [L(Qc, { size: 20 })]),
				default: N(() => [V(" " + G(U(k)("rechnungswerk", "Position hinzufügen")), 1)]),
				_: 1
			}), e.products.length > 0 ? (Y(), R(up, {
				key: 0,
				products: e.products,
				onSelect: h
			}, null, 8, ["products"])) : (Y(), R(U(B), {
				key: 1,
				variant: "tertiary",
				onClick: d
			}, {
				icon: N(() => [L(po, { size: 20 })]),
				default: N(() => [V(" " + G(U(k)("rechnungswerk", "Noch keine Produkte angelegt")), 1)]),
				_: 1
			}))]))
		]));
	}
}), [["__scopeId", "data-v-7006ffdd"]]), Kp = { class: "confirm-dialog" }, qp = { class: "confirm-dialog__message" }, Jp = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "ConfirmDialog",
	props: {
		open: { type: Boolean },
		name: {},
		message: {},
		confirmLabel: {},
		cancelLabel: {},
		destructive: { type: Boolean }
	},
	emits: ["close", "confirm"],
	setup(e, { emit: t }) {
		let r = t;
		function i(e) {
			e || r("close");
		}
		return (t, r) => (Y(), R(U(vt), {
			open: e.open,
			name: e.name,
			"onUpdate:open": i
		}, {
			actions: N(() => [L(U(B), {
				variant: "secondary",
				onClick: r[0] ||= (e) => t.$emit("close")
			}, {
				default: N(() => [V(G(e.cancelLabel || U(k)("rechnungswerk", "Abbrechen")), 1)]),
				_: 1
			}), L(U(B), {
				variant: e.destructive ? "error" : "primary",
				onClick: r[1] ||= (e) => t.$emit("confirm")
			}, {
				default: N(() => [V(G(e.confirmLabel || U(k)("rechnungswerk", "Bestätigen")), 1)]),
				_: 1
			}, 8, ["variant"])]),
			default: N(() => [n("div", Kp, [n("p", qp, G(e.message), 1), zt(t.$slots, "default", {}, void 0, !0)])]),
			_: 3
		}, 8, ["open", "name"]));
	}
}), [["__scopeId", "data-v-aa305e87"]]), Yp = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"aria-valuenow"
], Xp = ["height", "width"], Zp = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], Qp = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], $p = {
	key: 1,
	class: "progress-bar-container"
}, em = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"value"
], tm = {
	key: 0,
	"aria-hidden": "true",
	class: "progress-bar__value"
}, nm = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-grid-baseline")), rm = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-clickable-area")), im = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--clickable-area-small")), am = /* @__PURE__ */ xt(/* @__PURE__ */ W({
	__name: "NcProgressBar",
	props: {
		ariaLabel: { default: void 0 },
		ariaLabelledby: { default: void 0 },
		ariaDescribedby: { default: void 0 },
		value: { default: 0 },
		size: { default: "small" },
		error: { type: Boolean },
		type: { default: "linear" },
		color: { default: "var(--color-primary-element)" },
		showValue: {
			type: Boolean,
			default: !1
		}
	},
	setup(e) {
		we((e) => ({
			v737c16c0: e.color,
			v0630ed12: a.value
		}));
		let t = e, r = j(() => Math.max(0, Math.min(100, t.value)) / 100), i = j(() => typeof t.size == "number" ? Math.round(t.size) : t.type === "circular" ? t.size === "medium" ? rm : im : t.size === "medium" ? 1.5 * nm : nm), a = j(() => `${i.value}px`), o = j(() => Math.max(nm, i.value / rm * nm)), s = j(() => i.value / 2), c = j(() => i.value / 2 - o.value), l = j(() => c.value * 2 * Math.PI);
		return (t, a) => e.type === "circular" ? (Y(), H("span", {
			key: 0,
			class: q(["progress-bar progress-bar--circular", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			"aria-valuenow": e.value,
			role: "progressbar"
		}, [(Y(), H("svg", {
			height: i.value,
			width: i.value
		}, [n("circle", {
			stroke: "currentColor",
			fill: "transparent",
			"stroke-dasharray": `${r.value * l.value} ${(1 - r.value) * l.value}`,
			"stroke-dashoffset": .25 * l.value,
			"stroke-width": o.value,
			r: c.value,
			cx: s.value,
			cy: s.value
		}, null, 8, Zp), n("circle", {
			stroke: "var(--color-background-darker)",
			fill: "transparent",
			"stroke-dasharray": `${(1 - r.value) * l.value} ${r.value * l.value}`,
			"stroke-dashoffset": (.25 - r.value) * l.value,
			"stroke-width": o.value,
			r: c.value,
			cx: s.value,
			cy: s.value
		}, null, 8, Qp)], 8, Xp))], 10, Yp)) : (Y(), H("div", $p, [n("progress", {
			class: q(["progress-bar progress-bar--linear vue", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			value: e.value,
			max: "100"
		}, null, 10, em), e.showValue ? (Y(), H("span", tm, G(e.value) + "%", 1)) : J("", !0)]));
	}
}), [["__scopeId", "data-v-461c5031"]]), om = {
	name: "PaperclipIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, sm = ["aria-hidden", "aria-label"], cm = [
	"fill",
	"width",
	"height"
], lm = { key: 0 };
function um(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon paperclip-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", lm, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M16.5,6V17.5A4,4 0 0,1 12.5,21.5A4,4 0 0,1 8.5,17.5V5A2.5,2.5 0 0,1 11,2.5A2.5,2.5 0 0,1 13.5,5V15.5A1,1 0 0,1 12.5,16.5A1,1 0 0,1 11.5,15.5V6H10V15.5A2.5,2.5 0 0,0 12.5,18A2.5,2.5 0 0,0 15,15.5V5A4,4 0 0,0 11,1A4,4 0 0,0 7,5V17.5A5.5,5.5 0 0,0 12.5,23A5.5,5.5 0 0,0 18,17.5V6H16.5Z" }, null, -1)], 8, cm))], 16, sm);
}
var dm = /*#__PURE__*/ Z(om, [["render", um]]);
// src/api/attachments.ts
function fm(e, t) {
	return e === "quote" ? `/quotes/${t}/attachments` : `/invoices/${t}/attachments`;
}
var pm = (e, t) => Ks(fm(e, t)), mm = (e, t, n, r) => Zs(fm(e, t), n, r), hm = (e, t, n) => Xs(`${fm(e, t)}?name=${encodeURIComponent(n)}`), gm = [
	"B",
	"kB",
	"MB",
	"GB",
	"TB"
];
function _m(e) {
	if (!Number.isFinite(e) || e <= 0) return `0 ${gm[0]}`;
	let t = e, n = 0;
	for (; t >= 1024 && n < gm.length - 1;) t /= 1024, n++;
	return `${new Intl.NumberFormat(ee(), { maximumFractionDigits: n === 0 ? 0 : 1 }).format(t)} ${gm[n]}`;
}
// src/stores/attachmentStore.ts
function vm(e, t) {
	return `${e}:${t}`;
}
function ym(e, t) {
	return e.name.localeCompare(t.name);
}
function bm(e) {
	let t = e?.message;
	return t !== void 0 && t !== "" ? t : k("rechnungswerk", "Der Vorgang ist fehlgeschlagen.");
}
var xm = Tn("attachments", () => {
	let e = T({}), t = T(null), n = T({}), r = T({}), i = T({});
	function a(t, n) {
		return e.value[vm(t, n)] ?? [];
	}
	function o(e, t) {
		return r.value[vm(e, t)] ?? "";
	}
	function s(e, t) {
		return i.value[vm(e, t)] === !0;
	}
	function c(e, t) {
		return (n.value[vm(e, t)] ?? []).length > 0;
	}
	function l(e, t) {
		return n.value[vm(e, t)] ?? [];
	}
	async function u(n, a) {
		let o = vm(n, a);
		i.value[o] = !0;
		try {
			let i = await pm(n, a);
			e.value[o] = [...i.attachments].sort(ym), t.value = i.limits, delete r.value[o];
		} catch (e) {
			r.value[o] = bm(e);
		} finally {
			i.value[o] = !1;
		}
	}
	async function d(i, a, o) {
		let s = vm(i, a);
		for (let c of o) {
			let o = c.name.includes(".") ? c.name.split(".").pop().toLowerCase() : "";
			if (t.value !== null && !t.value.extensions.includes(o)) {
				r.value[s] = k("rechnungswerk", "Dieser Dateityp ist nicht erlaubt.");
				continue;
			}
			if (t.value !== null && c.size > t.value.maxFileSize) {
				r.value[s] = k("rechnungswerk", "Die Datei überschreitet die Grenze von {size}.", { size: _m(t.value.maxFileSize) });
				continue;
			}
			n.value[s] = [...n.value[s] ?? [], {
				fileName: c.name,
				progress: 0
			}];
			let l = n.value[s][n.value[s].length - 1];
			try {
				let t = await mm(i, a, c, (e) => {
					l.progress = e;
				});
				e.value[s] = [...e.value[s] ?? [], t].sort(ym), delete r.value[s];
			} catch (e) {
				let t = e;
				r.value[s] = t.status === 413 ? k("rechnungswerk", "Die Datei überschreitet die Grenze des Servers.") : bm(e);
			} finally {
				n.value[s] = n.value[s].filter((e) => e !== l);
			}
		}
	}
	async function f(t, n, i) {
		let a = vm(t, n);
		try {
			await hm(t, n, i), e.value[a] = (e.value[a] ?? []).filter((e) => e.name !== i), delete r.value[a];
		} catch (e) {
			r.value[a] = bm(e);
		}
	}
	return {
		byDocument: e,
		limits: t,
		uploads: n,
		errors: r,
		attachmentsFor: a,
		errorsFor: o,
		isLoading: s,
		isUploading: c,
		pendingUploadsFor: l,
		load: u,
		upload: d,
		remove: f
	};
}), Sm = { class: "attachments" }, Cm = {
	key: 1,
	class: "attachments__list"
}, wm = { class: "attachments__name" }, Tm = { class: "attachments__size" }, Em = {
	key: 2,
	class: "attachments__hint"
}, Dm = {
	key: 3,
	class: "attachments__pending"
}, Om = { class: "attachments__name" }, km = {
	key: 5,
	class: "attachments__limits"
}, Am = ["accept"], jm = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "DocumentAttachments",
	props: {
		kind: {},
		documentId: {}
	},
	setup(e) {
		let t = e, r = xm(), i = T(null), a = j(() => r.attachmentsFor(t.kind, t.documentId)), o = j(() => r.pendingUploadsFor(t.kind, t.documentId)), s = j(() => r.errorsFor(t.kind, t.documentId)), c = j(() => r.isLoading(t.kind, t.documentId)), l = j(() => (r.limits?.extensions ?? []).map((e) => `.${e}`).join(","));
		w(() => t.documentId, () => {
			r.load(t.kind, t.documentId);
		}, { immediate: !0 });
		function d() {
			i.value?.click();
		}
		function p(e) {
			let n = e.target, i = Array.from(n.files ?? []);
			n.value = "", i.length > 0 && r.upload(t.kind, t.documentId, i);
		}
		function m(e) {
			r.remove(t.kind, t.documentId, e);
		}
		return (e, t) => (Y(), H("div", Sm, [
			c.value ? (Y(), R(U(f), {
				key: 0,
				size: 22
			})) : a.value.length > 0 ? (Y(), H("ul", Cm, [(Y(!0), H(F, null, u(a.value, (e) => (Y(), H("li", {
				key: e.name,
				class: "attachments__item"
			}, [
				n("span", wm, G(e.name), 1),
				n("span", Tm, G(U(_m)(e.size)), 1),
				L(U(B), {
					variant: "tertiary",
					"aria-label": U(k)("rechnungswerk", "Anhang {name} entfernen", { name: e.name }),
					onClick: (t) => m(e.name)
				}, {
					icon: N(() => [L(ef, { size: 20 })]),
					_: 1
				}, 8, ["aria-label", "onClick"])
			]))), 128))])) : s.value ? J("", !0) : (Y(), H("p", Em, G(U(k)("rechnungswerk", "Noch keine Anhänge. Sie werden bei jedem Kundenversand als zusätzliche Dateien mitgesendet.")), 1)),
			o.value.length > 0 ? (Y(), H("div", Dm, [(Y(!0), H(F, null, u(o.value, (e) => (Y(), H("div", {
				key: e.fileName,
				class: "attachments__pending-row"
			}, [n("span", Om, G(e.fileName), 1), L(U(am), {
				value: e.progress,
				size: 8
			}, null, 8, ["value"])]))), 128))])) : J("", !0),
			s.value ? (Y(), R(U(Q), {
				key: 4,
				type: "error",
				text: s.value
			}, null, 8, ["text"])) : J("", !0),
			U(r).limits === null ? J("", !0) : (Y(), H("p", km, G(U(k)("rechnungswerk", "Je Beleg höchstens {count} Anhänge, zusammen {total}; pro Datei maximal {size}.", {
				count: U(r).limits.maxCount,
				total: U(_m)(U(r).limits.maxTotalSize),
				size: U(_m)(U(r).limits.maxFileSize)
			})), 1)),
			L(U(B), {
				variant: "secondary",
				onClick: d
			}, {
				icon: N(() => [L(dm, { size: 20 })]),
				default: N(() => [V(" " + G(U(k)("rechnungswerk", "Datei hinzufügen")), 1)]),
				_: 1
			}),
			n("input", {
				ref_key: "fileInput",
				ref: i,
				type: "file",
				multiple: "",
				class: "attachments__file-input",
				accept: l.value,
				onChange: p
			}, null, 40, Am)
		]));
	}
}), [["__scopeId", "data-v-cc2ca6b6"]]), Mm = {
	invoice: "Rechnung",
	quote: "Angebot",
	cancellation: "Stornorechnung"
}, Nm = {
	invoice: "Ihre Rechnung",
	quote: "Ihr Angebot",
	cancellation: "Ihre Stornorechnung"
};
function Pm(e, t) {
	let n = (t ?? "").trim();
	return n === "" ? Nm[e] : `${Mm[e]} ${n}`;
}
function Fm(e) {
	return e ? "anbei erhalten Sie unser Angebot als PDF." : "anbei erhalten Sie Ihre Rechnung als E-Rechnung (ZUGFeRD-PDF).";
}
// src/components/SendInvoiceDialog.vue?vue&type=script&setup=true&lang.ts
var Im = { class: "send-modal" }, Lm = { class: "send-modal__hint" }, Rm = { class: "field" }, zm = { class: "field" }, Bm = { class: "field" }, Vm = {
	key: 0,
	class: "attachments-block"
}, Hm = { class: "attachments-block__label" }, Um = { class: "actions" }, Wm = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "SendInvoiceDialog",
	props: {
		open: { type: Boolean },
		invoice: {},
		defaultBody: {},
		saving: { type: Boolean },
		kind: {}
	},
	emits: ["close", "send"],
	setup(e, { emit: t }) {
		let r = e, i = xm(), a = j(() => r.kind === "quote"), o = j(() => a.value ? "quote" : "invoice"), s = j(() => r.invoice?.id ?? null), c = j(() => s.value === null ? 0 : i.attachmentsFor(o.value, s.value).length), l = j(() => s.value !== null && i.isUploading(o.value, s.value)), u = j(() => a.value ? k("rechnungswerk", "Angebot an Kunde senden") : k("rechnungswerk", "Rechnung an Kunde senden")), d = j(() => c.value === 1 ? a.value ? k("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu 1 weiterer Anhang.") : k("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu 1 weiterer Anhang.") : c.value > 1 ? a.value ? k("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : k("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : a.value ? k("rechnungswerk", "Das Angebot wird als PDF angehängt.") : k("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt.")), f = t, p = T(null), m = Ct({
			to: "",
			subject: "",
			body: ""
		}), h = j(() => /\S+@\S+\.\S+/.test(m.to.trim()) && m.subject.trim() !== "");
		w(() => r.open, (e) => {
			if (!e) return;
			let t = r.invoice;
			m.to = t?.recipientEmail ?? "", m.subject = Pm(t?.invoiceType ?? (a.value ? "quote" : "invoice"), t?.number), m.body = r.defaultBody, mt(() => p.value?.focus());
		}, { immediate: !0 });
		function g() {
			h.value && f("send", {
				to: m.to.trim(),
				subject: m.subject.trim(),
				body: m.body
			});
		}
		return (t, r) => e.open ? (Y(), R(U(Ht), {
			key: 0,
			name: u.value,
			onKeydown: r[4] ||= E((e) => U(tc)(e, () => t.$emit("close")), ["esc"]),
			onClose: r[5] ||= (e) => t.$emit("close")
		}, {
			default: N(() => [n("div", Im, [
				n("h2", null, G(u.value), 1),
				n("p", Lm, G(d.value), 1),
				n("label", Rm, [n("span", null, G(U(k)("rechnungswerk", "Empfänger-E-Mail")) + " *", 1), X(n("input", {
					ref_key: "toInput",
					ref: p,
					"onUpdate:modelValue": r[0] ||= (e) => m.to = e,
					class: "input",
					type: "email"
				}, null, 512), [[O, m.to]])]),
				n("label", zm, [n("span", null, G(U(k)("rechnungswerk", "Betreff")) + " *", 1), X(n("input", {
					"onUpdate:modelValue": r[1] ||= (e) => m.subject = e,
					class: "input",
					type: "text"
				}, null, 512), [[O, m.subject]])]),
				n("label", Bm, [n("span", null, G(U(k)("rechnungswerk", "Nachricht")), 1), X(n("textarea", {
					"onUpdate:modelValue": r[2] ||= (e) => m.body = e,
					class: "input",
					rows: "6"
				}, null, 512), [[O, m.body]])]),
				s.value === null ? J("", !0) : (Y(), H("div", Vm, [n("span", Hm, G(U(k)("rechnungswerk", "Anhänge für den Kundenversand")), 1), L(jm, {
					kind: o.value,
					documentId: s.value
				}, null, 8, ["kind", "documentId"])])),
				n("div", Um, [L(U(B), { onClick: r[3] ||= (e) => t.$emit("close") }, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(U(B), {
					variant: "primary",
					disabled: e.saving || !h.value || l.value,
					onClick: g
				}, {
					icon: N(() => [L(sf, { size: 20 })]),
					default: N(() => [V(" " + G(U(k)("rechnungswerk", "Senden")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : J("", !0);
	}
}), [["__scopeId", "data-v-dc9c3951"]]), Gm = (e) => Ks(`/mandates?customerId=${encodeURIComponent(String(e))}`), Km = async (e, t = "") => {
	let n = (e) => {
		let n = new URLSearchParams({
			...e,
			status: "active",
			limit: "500"
		});
		return t.trim() !== "" && n.set("q", t.trim()), Ks(`/mandates?${n.toString()}`);
	};
	return (await Promise.all([...e === null ? [] : [n({ customerId: String(e) })], n({ withoutCustomer: "1" })])).flat().filter((e) => e.status === "active");
}, qm = (e) => qs(`/mandates/${e}/revoke`, {}), Jm = { class: "rw-payment-method" }, Ym = {
	key: 0,
	class: "rw-payment-method__frozen"
}, Xm = { class: "rw-payment-method__status" }, Zm = { class: "rw-form-row" }, Qm = { class: "rw-field" }, $m = ["value"], eh = ["value"], th = {
	key: 0,
	class: "rw-field"
}, nh = ["value"], rh = { value: "" }, ih = ["value"], ah = {
	key: 0,
	class: "rw-field rw-payment-method__search"
}, oh = {
	key: 1,
	class: "rw-hint rw-payment-method__warn"
}, sh = {
	key: 2,
	class: "rw-hint rw-payment-method__warn"
}, ch = {
	key: 3,
	class: "rw-hint"
}, lh = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "PaymentMethodField",
	props: {
		method: {},
		mandateId: {},
		customerId: {},
		paymentTermDays: {},
		prenoticeDays: {},
		readonly: { type: Boolean },
		directDebit: {},
		canRecordReturn: { type: Boolean }
	},
	emits: [
		"update:method",
		"update:mandateId",
		"update:paymentTermDays",
		"update:discountTerms",
		"recordReturn"
	],
	setup(e, { emit: t }) {
		let r = e, i = t, a = T([]), o = T(!1), s = T(!1), c = T(""), l = T(!1), d = !1, f = 0, p, m = j(() => Sc() || r.method === "sepa_dd" ? [
			"transfer",
			"cash",
			"sepa_dd"
		] : ["transfer", "cash"]);
		function h(e) {
			return e === "sepa_dd" ? k("rechnungswerk", "SEPA-Lastschrift") : e === "cash" ? k("rechnungswerk", "Bargeld") : k("rechnungswerk", "Überweisung");
		}
		function g(e) {
			return e === "scheduled" ? k("rechnungswerk", "In einer offenen Sammeldatei eingeplant") : e === "submitted" ? k("rechnungswerk", "Bei der Bank eingereicht") : k("rechnungswerk", "Zurückgegeben (Rücklastschrift)");
		}
		function _(e) {
			let t = e.scheme === "B2B" ? k("rechnungswerk", "Firmenlastschrift") : k("rechnungswerk", "Basislastschrift");
			return `${e.reference} · ${e.accountHolder} · ${e.ibanMasked} · ${t}`;
		}
		function v(e) {
			if (i("update:method", e), e !== "sepa_dd") {
				i("update:mandateId", null);
				return;
			}
			d = !0, i("update:discountTerms", "");
			let t = Number.parseInt(String(r.paymentTermDays), 10);
			(Number.isNaN(t) || t < r.prenoticeDays) && i("update:paymentTermDays", r.prenoticeDays);
		}
		function y(e) {
			i("update:mandateId", e === "" ? null : Number(e));
		}
		async function ee() {
			if (r.readonly || r.method !== "sepa_dd") return;
			let e = ++f;
			o.value = !1;
			let t;
			try {
				t = await Km(r.customerId, c.value);
			} catch {
				e === f && (s.value = !0, o.value = !0);
				return;
			}
			if (e !== f) return;
			s.value = !1, a.value = t, o.value = !0;
			let n = d;
			d = !1;
			let l = c.value.trim() === "" && t.length < 500 && r.mandateId !== null && !t.some((e) => e.id === r.mandateId), u = t.length === 1 && t[0].customerId === r.customerId ? t[0].id : null;
			n && (r.mandateId === null || l) && u !== null ? i("update:mandateId", u) : l && i("update:mandateId", null);
		}
		return w(() => [r.method, r.customerId], (e, t) => {
			t !== void 0 && e[1] !== t[1] && (d = !0), ee();
		}, { immediate: !0 }), w(c, (e) => {
			e.trim() !== "" && (l.value = !0), clearTimeout(p), p = setTimeout(ee, 300);
		}), We(() => clearTimeout(p)), (t, r) => (Y(), H("div", Jm, [e.readonly ? (Y(), H("p", Ym, [
			n("span", null, G(U(k)("rechnungswerk", "Zahlungsart")) + ": " + G(h(e.method)), 1),
			e.method === "sepa_dd" && e.directDebit ? (Y(), H(F, { key: 0 }, [r[4] ||= n("br", null, null, -1), V(" " + G(U(k)("rechnungswerk", "Mandat {reference}, Konto {iban}, Gläubiger-ID {creditor}", {
				reference: e.directDebit.mandateReference ?? "—",
				iban: e.directDebit.ibanMasked ?? "—",
				creditor: e.directDebit.creditorId ?? "—"
			})), 1)], 64)) : J("", !0),
			e.method === "sepa_dd" && e.directDebit?.status ? (Y(), H(F, { key: 1 }, [
				r[5] ||= n("br", null, null, -1),
				n("span", Xm, G(g(e.directDebit.status)), 1),
				e.canRecordReturn && e.directDebit.status === "submitted" ? (Y(), R(U(B), {
					key: 0,
					class: "rw-return",
					variant: "tertiary",
					onClick: r[0] ||= (e) => i("recordReturn")
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Als Rücklastschrift erfassen")), 1)]),
					_: 1
				})) : J("", !0)
			], 64)) : J("", !0)
		])) : (Y(), H(F, { key: 1 }, [
			n("div", Zm, [n("label", Qm, [n("span", null, G(U(k)("rechnungswerk", "Zahlungsart")), 1), n("select", {
				class: "rw-input",
				value: e.method,
				onChange: r[1] ||= (e) => v(e.target.value)
			}, [(Y(!0), H(F, null, u(m.value, (e) => (Y(), H("option", {
				key: e,
				value: e
			}, G(h(e)), 9, eh))), 128))], 40, $m)]), e.method === "sepa_dd" ? (Y(), H("label", th, [n("span", null, G(U(k)("rechnungswerk", "Mandat")), 1), n("select", {
				class: "rw-input",
				value: e.mandateId ?? "",
				onChange: r[2] ||= (e) => y(e.target.value)
			}, [n("option", rh, G(U(k)("rechnungswerk", "— Mandat wählen —")), 1), (Y(!0), H(F, null, u(a.value, (e) => (Y(), H("option", {
				key: e.id,
				value: e.id
			}, G(_(e)), 9, ih))), 128))], 40, nh)])) : J("", !0)]),
			e.method === "sepa_dd" && (e.customerId === null || l.value || a.value.length >= U(500)) ? (Y(), H("label", ah, [n("span", null, G(U(k)("rechnungswerk", "Mandat suchen (Referenz oder Kontoinhaber)")), 1), X(n("input", {
				"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
				class: "rw-input",
				type: "search",
				maxlength: "70"
			}, null, 512), [[O, c.value]])])) : J("", !0),
			e.method === "sepa_dd" && s.value ? (Y(), H("p", oh, G(U(k)("rechnungswerk", "Die Mandate konnten nicht geladen werden. Die bisherige Auswahl bleibt erhalten.")), 1)) : e.method === "sepa_dd" && o.value && a.value.length === 0 ? (Y(), H("p", sh, G(U(k)("rechnungswerk", "Kein verwendbares Mandat für diesen Empfänger. Mandate kommen über die Schnittstelle herein.")), 1)) : J("", !0),
			e.method === "sepa_dd" ? (Y(), H("p", ch, G(U(k)("rechnungswerk", "Die Rechnung kündigt den Einzug an; eingezogen wird am Fälligkeitstag. Er muss mindestens {days} Tage nach dem Rechnungsdatum liegen.", { days: e.prenoticeDays })), 1)) : J("", !0)
		], 64))]));
	}
}), [["__scopeId", "data-v-345e0da7"]]), uh = { class: "rw-field rw-return-field" }, dh = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "DebitReturnDialog",
	props: {
		open: { type: Boolean },
		number: {},
		sequenceType: {}
	},
	emits: ["close", "confirm"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = T("");
		w(() => r.open, (e) => {
			e && (a.value = "");
		});
		let o = j(() => {
			let e = k("rechnungswerk", "Die Lastschrift für Rechnung {number} ist zurückgekommen? Die Rechnung wird wieder fällig, ein erfasster Zahlungseingang wird zurückgenommen. Das Mandat wird nicht verändert.", { number: r.number ?? "" });
			return r.sequenceType === "OOFF" || r.sequenceType === "FNAL" ? e + " " + k("rechnungswerk", "Es war ein einmaliger oder letztmaliger Einzug: Ein erneuter Einzug ist nicht möglich, es bleiben eine Überweisung durch den Kunden oder der Storno.") : e;
		});
		return (t, r) => (Y(), R(Jp, {
			open: e.open,
			name: U(k)("rechnungswerk", "Rücklastschrift erfassen"),
			message: o.value,
			confirmLabel: U(k)("rechnungswerk", "Erfassen"),
			onClose: r[1] ||= (e) => i("close"),
			onConfirm: r[2] ||= (e) => i("confirm", a.value)
		}, {
			default: N(() => [n("label", uh, [n("span", null, G(U(k)("rechnungswerk", "Grund (optional, z. B. Rückgabecode der Bank)")), 1), X(n("input", {
				"onUpdate:modelValue": r[0] ||= (e) => a.value = e,
				class: "rw-input rw-return-reason",
				type: "text",
				maxlength: "140"
			}, null, 512), [[O, a.value]])])]),
			_: 1
		}, 8, [
			"open",
			"name",
			"message",
			"confirmLabel"
		]));
	}
}), [["__scopeId", "data-v-c5195574"]]), fh = (e = "") => Ks("/direct-debits/due" + (e === "" ? "" : `?until=${encodeURIComponent(e)}`)), ph = () => Ks("/sepa-batches"), mh = (e) => Ks(`/sepa-batches/${e}`), hh = (e, t) => qs("/sepa-batches", { data: {
	invoiceIds: e,
	scheme: t
} }), gh = (e) => qs(`/sepa-batches/${e}/submit`, {}), _h = (e) => qs(`/sepa-batches/${e}/discard`, {}), vh = (e) => {
	let t = document.createElement("a");
	t.href = Ws(`/sepa-batches/${e}/xml`), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, yh = (e, t) => qs(`/invoices/${e}/debit-return`, { data: { reason: t.trim() === "" ? null : t.trim() } });
// src/utils/debitReturn.ts
async function bh(e, t, n) {
	let r = await yh(e, n), i = t ?? `#${e}`;
	return r.cancelled ? k("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist storniert; ein erfasster Zahlungseingang bleibt stehen.", { number: i }) : r.paymentCleared ? k("rechnungswerk", "Rücklastschrift für {number} erfasst; der Zahlungseingang ist zurückgenommen. Die Rechnung ist wieder fällig.", { number: i }) : k("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist wieder fällig.", { number: i });
}
var xh = /* @__PURE__ */ new Set([
	"",
	"send_failed",
	"unknown"
]);
function Sh(e, t = Date.now()) {
	return e.status !== "committed" || e.invoiceType === "quote" || !e.hasUploadMail ? !1 : e.datevStatus === "sending" ? Ch(e.datevStatusAt ?? null, t) : xh.has(e.datevStatus ?? "");
}
function Ch(e, t) {
	let n = e ? Date.parse(e) : NaN;
	return Number.isNaN(n) || t - n > 12e5;
}
// src/api/audit.ts
var wh = (e) => Ks(`/audit/documents/${e}`), Th = (e, t, n) => Ks(`/audit?number=${encodeURIComponent(e)}&limit=${t}&offset=${n}`);
// src/utils/auditLabels.ts
function Eh(e) {
	switch (e) {
		case "create": return k("rechnungswerk", "Angelegt");
		case "update": return k("rechnungswerk", "Geändert");
		case "delete": return k("rechnungswerk", "Gelöscht");
		case "commit": return k("rechnungswerk", "Festgeschrieben");
		case "send": return k("rechnungswerk", "Versendet");
		case "pay": return k("rechnungswerk", "Als bezahlt markiert");
		case "unpay": return k("rechnungswerk", "Als unbezahlt markiert");
		case "cancel": return k("rechnungswerk", "Storniert");
		case "cancel_document": return k("rechnungswerk", "Als Storno angelegt");
		case "duplicate": return k("rechnungswerk", "Als Kopie angelegt");
		case "revise": return k("rechnungswerk", "Als Überarbeitung angelegt");
		case "accept": return k("rechnungswerk", "Als angenommen markiert");
		case "reject": return k("rechnungswerk", "Als abgelehnt markiert");
		case "convert": return k("rechnungswerk", "In Rechnung übernommen");
		case "convert_document": return k("rechnungswerk", "Aus Angebot angelegt");
		case "supersede": return k("rechnungswerk", "Durch Überarbeitung ersetzt");
		case "datev_send": return k("rechnungswerk", "An DATEV gesendet");
		case "datev_send_failed": return k("rechnungswerk", "DATEV-Versand fehlgeschlagen");
		case "datev_confirm": return k("rechnungswerk", "Von DATEV bestätigt");
		case "datev_unknown": return k("rechnungswerk", "DATEV-Antwort prüfen");
		case "debit_scheduled": return k("rechnungswerk", "In Lastschrift-Sammeldatei eingeplant");
		case "debit_submitted": return k("rechnungswerk", "Lastschrift bei der Bank eingereicht");
		case "debit_discarded": return k("rechnungswerk", "Lastschrift-Sammeldatei verworfen");
		case "debit_returned": return k("rechnungswerk", "Rücklastschrift erfasst");
		default: return e;
	}
}
function Dh(e) {
	let t = e.userDisplayName ?? k("rechnungswerk", "System");
	if (e.apiKeyId === null) return t;
	let n = e.apiKeyName ?? `#${e.apiKeyId}`;
	return k("rechnungswerk", "{person} über API-Schlüssel „{key}“", {
		person: t,
		key: n
	}, void 0, { escape: !1 });
}
function Oh(e) {
	return e.documentNumber ? e.documentNumber : e.documentType === "quote" ? k("rechnungswerk", "Angebotsentwurf {id}", { id: e.documentId }) : k("rechnungswerk", "Rechnungsentwurf {id}", { id: e.documentId });
}
function kh(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(ee(), {
		dateStyle: "short",
		timeStyle: "short"
	});
}
// src/components/AuditTrail.vue?vue&type=script&setup=true&lang.ts
var Ah = { class: "rw-audit-trail" }, jh = {
	key: 1,
	class: "rw-hint"
}, Mh = {
	key: 2,
	class: "rw-audit-trail__list"
}, Nh = { class: "rw-audit-trail__time" }, Ph = { class: "rw-audit-trail__action" }, Fh = { class: "rw-muted" }, Ih = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "AuditTrail",
	props: {
		documentId: {},
		refreshKey: {}
	},
	setup(e) {
		let t = e, r = T([]), i = T(!1), a = T(""), o = 0;
		async function s() {
			let e = ++o;
			a.value = "";
			try {
				let n = await wh(t.documentId);
				e === o && (r.value = n);
			} catch {
				e === o && (a.value = k("rechnungswerk", "Der Verlauf konnte nicht geladen werden."));
			} finally {
				e === o && (i.value = !0);
			}
		}
		return w(() => [t.documentId, t.refreshKey], s, { immediate: !0 }), (e, t) => (Y(), H("div", Ah, [a.value ? (Y(), R(U(Q), {
			key: 0,
			type: "error",
			text: a.value
		}, null, 8, ["text"])) : i.value && r.value.length === 0 ? (Y(), H("p", jh, G(U(k)("rechnungswerk", "Noch keine Einträge. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1)) : (Y(), H("ul", Mh, [(Y(!0), H(F, null, u(r.value, (e) => (Y(), H("li", {
			key: e.id,
			class: "rw-audit-trail__item"
		}, [
			n("span", Nh, G(U(kh)(e.createdAt)), 1),
			n("span", Ph, G(U(Eh)(e.action)), 1),
			n("span", Fh, G(U(Dh)(e)), 1)
		]))), 128))]))]));
	}
}), [["__scopeId", "data-v-080f49f3"]]), Lh = () => Ks("/quotes"), Rh = (e) => Ks(`/quotes/${e}`), zh = (e) => qs("/quotes", { data: e }), Bh = (e, t) => Js(`/quotes/${e}`, { data: t }), Vh = (e) => Xs(`/quotes/${e}`), Hh = (e) => qs(`/quotes/${e}/commit`, {}), Uh = (e) => qs(`/quotes/${e}/accept`, {}), Wh = (e) => qs(`/quotes/${e}/reject`, {}), Gh = (e) => qs(`/quotes/${e}/convert`, {}), Kh = (e) => qs(`/quotes/${e}/revise`, {}), qh = (e) => Ws(`/quotes/${e}/pdf`), Jh = (e) => Ws(`/quotes/${e}/preview`) + "?t=" + Date.now(), Yh = (e) => {
	let t = document.createElement("a");
	t.href = qh(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, Xh = (e, t) => qs(`/quotes/${e}/send`, t), Zh = Tn("quote", () => {
	let e = T([]), t = T(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await Lh();
		} finally {
			t.value = !1;
		}
	}
	let r = (e) => Rh(e);
	async function i(e) {
		let t = await zh(e);
		return await n(), t;
	}
	async function a(e, t) {
		let r = await Bh(e, t);
		return await n(), r;
	}
	async function o(t) {
		await Vh(t), e.value = e.value.filter((e) => e.id !== t);
	}
	async function s(e) {
		let t = await Hh(e);
		return await n(), t;
	}
	async function c(e) {
		let t = await Uh(e);
		return await n(), t;
	}
	async function l(e) {
		let t = await Wh(e);
		return await n(), t;
	}
	async function u(e) {
		let t = await Gh(e);
		return await n(), t;
	}
	async function d(e) {
		let t = await Kh(e);
		return await n(), t;
	}
	return {
		quotes: e,
		loading: t,
		fetchAll: n,
		get: r,
		create: i,
		update: a,
		remove: o,
		commit: s,
		accept: c,
		reject: l,
		convert: u,
		revise: d
	};
}), Qh = () => Ks("/products"), $h = (e) => qs("/products", { data: e }), eg = (e, t) => Js(`/products/${e}`, { data: t }), tg = (e) => Xs(`/products/${e}`), ng = Tn("product", () => {
	let e = T([]), t = T(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await Qh();
		} finally {
			t.value = !1;
		}
	}
	async function r(t) {
		let n = await $h(t);
		return e.value.push(n), e.value.sort((e, t) => e.name.localeCompare(t.name)), n;
	}
	async function i(t, n) {
		let r = await eg(t, n), i = e.value.findIndex((e) => e.id === t);
		return i >= 0 && (e.value[i] = r), e.value.sort((e, t) => e.name.localeCompare(t.name)), r;
	}
	async function a(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await tg(t);
		} catch (t) {
			throw r && n >= 0 && e.value.splice(n, 0, r), t;
		}
	}
	return {
		products: e,
		loading: t,
		fetchAll: n,
		create: r,
		update: i,
		remove: a
	};
}), rg = () => Ks("/text-snippets"), ig = (e) => qs("/text-snippets", { data: e }), ag = (e, t) => Js(`/text-snippets/${e}`, { data: t }), og = (e) => Xs(`/text-snippets/${e}`);
// src/stores/textSnippetStore.ts
function sg(e) {
	e.sort((e, t) => e.docType.localeCompare(t.docType) || e.slot.localeCompare(t.slot) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
}
var cg = Tn("textSnippet", () => {
	let e = T([]), t = T(!1), n = T(!1);
	async function r() {
		t.value = !0;
		try {
			e.value = await rg(), n.value = !0;
		} finally {
			t.value = !1;
		}
	}
	async function i() {
		!n.value && !t.value && await r();
	}
	function a(t) {
		if (t.isDefault) for (let n of e.value) n.id !== t.id && n.docType === t.docType && n.slot === t.slot && (n.isDefault = !1);
	}
	async function o(t) {
		let n = await ig(t);
		return e.value.push(n), a(n), sg(e.value), n;
	}
	async function s(t, n) {
		let r = await ag(t, n), i = e.value.findIndex((e) => e.id === t);
		return i >= 0 && (e.value[i] = r), a(r), sg(e.value), r;
	}
	async function c(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await og(t);
		} catch (t) {
			throw r && n >= 0 && e.value.splice(n, 0, r), t;
		}
	}
	function l(t, n) {
		return e.value.filter((e) => e.docType === t && e.slot === n).sort((e, t) => Number(t.isDefault) - Number(e.isDefault) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
	}
	function u(t, n) {
		return e.value.find((e) => e.docType === t && e.slot === n && e.isDefault)?.content ?? "";
	}
	return {
		snippets: e,
		loading: t,
		loaded: n,
		fetchAll: r,
		ensureLoaded: i,
		create: o,
		update: s,
		remove: c,
		forSlot: l,
		defaultContent: u
	};
}), lg = () => Ks("/me/contact"), ug = (e) => Ys("/me/contact", { data: e }), dg = { class: "rw-view rw-view--narrow" }, fg = { class: "rw-editor-head" }, pg = {
	key: 0,
	class: "rw-status-group"
}, mg = { class: "rw-status-tag" }, hg = {
	key: 0,
	class: "rw-pill"
}, gg = {
	key: 1,
	class: "rw-pill"
}, _g = ["title"], vg = { class: "rw-section" }, yg = { class: "rw-form-row" }, bg = { class: "rw-field invoice-no" }, xg = ["value"], Sg = { class: "rw-field" }, Cg = ["readonly"], wg = { class: "rw-field" }, Tg = ["readonly"], Eg = { class: "rw-hint" }, Dg = ["open"], Og = { class: "rw-form-row" }, kg = { class: "rw-field" }, Ag = ["readonly"], jg = { class: "rw-field" }, Mg = ["readonly"], Ng = {
	key: 0,
	class: "rw-field"
}, Pg = ["readonly", "placeholder"], Fg = {
	key: 1,
	class: "rw-field",
	"aria-hidden": "true"
}, Ig = { class: "rw-form-row" }, Lg = { class: "rw-field" }, Rg = ["readonly"], zg = { class: "rw-field" }, Bg = ["readonly"], Vg = { class: "rw-section" }, Hg = {
	key: 0,
	class: "rw-form-row"
}, Ug = { class: "rw-field" }, Wg = { class: "rw-hint" }, Gg = { class: "rw-form-row" }, Kg = { class: "rw-field" }, qg = ["value"], Jg = { class: "rw-field" }, Yg = ["readonly"], Xg = { class: "rw-form-row" }, Zg = { class: "rw-field" }, Qg = ["readonly"], $g = { class: "rw-hint" }, e_ = { class: "rw-form-row" }, t_ = { class: "rw-field" }, n_ = ["readonly"], r_ = { class: "rw-field rw-field--narrow" }, i_ = ["readonly"], a_ = { class: "rw-field" }, o_ = ["readonly"], s_ = { class: "rw-field rw-field--country" }, c_ = { class: "rw-form-row" }, l_ = { class: "rw-field" }, u_ = ["readonly"], d_ = { class: "rw-field" }, f_ = ["readonly"], p_ = { class: "rw-field" }, m_ = ["readonly"], h_ = { class: "rw-form-row" }, g_ = { class: "rw-field" }, __ = ["readonly"], v_ = { class: "rw-field" }, y_ = ["readonly"], b_ = { class: "rw-section" }, x_ = { class: "rw-form-row" }, S_ = { class: "rw-field" }, C_ = ["readonly"], w_ = { class: "rw-field" }, T_ = ["readonly"], E_ = { class: "rw-field" }, D_ = ["readonly"], O_ = { class: "rw-hint" }, k_ = { class: "rw-section" }, A_ = { class: "rw-section-head" }, j_ = { class: "rw-field" }, M_ = ["readonly", "placeholder"], N_ = { class: "rw-section" }, P_ = { class: "rw-section" }, F_ = { class: "rw-form-row" }, I_ = { class: "rw-field" }, L_ = ["disabled"], R_ = { value: "" }, z_ = { value: "reverse_charge" }, B_ = { value: "intra_community" }, V_ = { value: "export" }, H_ = { value: "exempt_domestic" }, U_ = {
	key: 0,
	class: "rw-form-row"
}, W_ = { class: "rw-field" }, G_ = ["disabled"], K_ = { class: "rw-form-row" }, q_ = { class: "rw-field" }, J_ = ["readonly", "placeholder"], Y_ = { class: "rw-totals" }, X_ = { class: "rw-kpi-card" }, Z_ = { class: "rw-kpi-row" }, Q_ = {
	key: 0,
	class: "rw-kpi-row"
}, $_ = {
	key: 1,
	class: "rw-kpi-row rw-kpi-row--muted"
}, e1 = { class: "rw-kpi-row rw-kpi-row--grand" }, t1 = {
	key: 4,
	class: "rw-section"
}, n1 = { class: "rw-form-row" }, r1 = { class: "rw-field payterm-days" }, i1 = ["readonly"], a1 = { class: "rw-field" }, o1 = ["value"], s1 = {
	key: 0,
	class: "rw-field"
}, c1 = ["readonly", "placeholder"], l1 = {
	key: 5,
	class: "rw-section"
}, u1 = { class: "rw-form-row" }, d1 = { class: "rw-field payterm-days" }, f1 = ["readonly"], p1 = { class: "rw-field rw-checkbox-field" }, m1 = { class: "rw-checkbox-row" }, h1 = ["disabled"], g1 = { class: "rw-hint" }, _1 = { class: "rw-section" }, v1 = { class: "rw-section-head" }, y1 = { class: "rw-field" }, b1 = ["readonly", "placeholder"], x1 = {
	key: 6,
	class: "rw-section"
}, S1 = [
	"onUpdate:modelValue",
	"readonly",
	"aria-label"
], C1 = { class: "rw-hint" }, w1 = { class: "rw-section" }, T1 = {
	key: 1,
	class: "rw-hint"
}, E1 = {
	key: 7,
	class: "rw-section"
}, D1 = { class: "rw-action-bar" }, O1 = ["src", "title"], k1 = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "InvoiceEditorView",
	props: { id: {} },
	setup(e) {
		let t = e, r = ni(), i = ti(), a = Mu(), o = Zh(), s = ng(), c = Zu(), l = cg(), d = j(() => typeof r.name == "string" && r.name.startsWith("quote")), f = j(() => d.value ? o : a), m = j(() => d.value ? "quote" : "invoice"), h = j(() => l.forSlot(m.value, "opening")), _ = j(() => l.forSlot(m.value, "closing"));
		function v(e) {
			M.greeting = e.content ?? "";
		}
		function y(e) {
			M.extraText = e.content ?? "";
		}
		let ee = j(() => d.value ? "quotes" : "invoices"), b = j(() => d.value ? "quote-detail" : "invoice-detail"), x = T(null), te = T(0);
		w(x, () => {
			te.value++;
		});
		let ne = T([dp()]), C = T([]), ie = T(""), E = T(""), D = T(!1), ae = T(!1), oe = T(!1), se = T(!1), ce = T(!1), le = T(""), A = T(null), ue = xc(), fe = T(!1), pe = null, me = T(!1), he = T([]), ge = () => ({
			customerId: null,
			recipientName: "",
			recipientEmail: "",
			recipientAddressAddition: "",
			recipientAddress: "",
			recipientPostalCode: "",
			recipientCity: "",
			recipientCountry: "DE",
			recipientVatId: "",
			supplierNumber: "",
			recipientCustomerNumber: "",
			recipientContactId: "",
			recipientContactPerson: "",
			recipientPhone: "",
			sellerContactPerson: "",
			sellerContactPhone: "",
			sellerContactEmail: "",
			performanceDate: "",
			performancePeriodStart: "",
			performancePeriodEnd: "",
			referenceNumber: "",
			orderNumber: "",
			buyerReference: "",
			contractNumber: "",
			projectReference: "",
			specialTaxCase: "",
			taxExemptionReason: "",
			greeting: "",
			extraText: "",
			paymentTermDays: "",
			discountTerms: "",
			paymentMethod: "transfer",
			mandateId: null,
			roundingAdjustmentCents: "",
			validUntil: "",
			offerFreeform: !1
		}), M = Ct(ge()), _e = [
			"reverse_charge",
			"intra_community",
			"export",
			"exempt_domestic"
		], ve = j(() => (c.settings?.smallBusiness ?? !1) || _e.includes(M.specialTaxCase));
		w(() => M.specialTaxCase, (e) => {
			if (e === "exempt_domestic" && M.taxExemptionReason.trim() === "") {
				let e = (c.settings?.exemptDomesticReasonDefault ?? "").trim();
				e !== "" && (M.taxExemptionReason = e);
			}
		});
		let ye = j(() => {
			let e = Number.parseInt(String(M.paymentTermDays), 10);
			if (Number.isNaN(e)) return "";
			let t = (e) => /* @__PURE__ */ new Date(`${e}T12:00:00`);
			if (x.value?.dueDate) return t(x.value.dueDate).toLocaleDateString();
			let n = x.value?.issueDate ? t(x.value.issueDate) : /* @__PURE__ */ new Date();
			return n.setDate(n.getDate() + e), n.toLocaleDateString();
		}), P = j(() => x.value !== null && x.value.status !== "draft"), be = j(() => !P.value && M.paymentMethod === "sepa_dd" && he.value.includes("PAYMENT_TERM_BELOW_PRENOTICE")), xe = {
			draft: gl,
			committed: ts,
			cancelled: Sl
		}, Se = {
			pending: Pl,
			confirmed: Ol,
			unknown: Bl,
			failed: Sl,
			send_failed: Kl,
			sending: Bl
		}, Ce = (e) => xe[e] ?? gl, we = (e) => Se[e] ?? Bl, Te = j(() => x.value ? d.value && x.value.quoteStatus ? k("rechnungswerk", Vu[x.value.quoteStatus] ?? x.value.status) : k("rechnungswerk", zu[x.value.status]) : ""), Ee = j(() => x.value ? k("rechnungswerk", Bu[x.value.invoiceType]) : ""), De = j(() => {
			let e = {
				pending: k("rechnungswerk", "DATEV: gesendet"),
				confirmed: k("rechnungswerk", "DATEV: bestätigt"),
				failed: k("rechnungswerk", "DATEV: abgelehnt"),
				unknown: k("rechnungswerk", "DATEV: Antwort prüfen"),
				send_failed: k("rechnungswerk", "DATEV: nicht gesendet"),
				sending: k("rechnungswerk", "DATEV: Versand unklar")
			}, t = x.value?.datevStatus;
			return t ? e[t] ?? "" : "";
		}), Oe = T(Date.now()), ke = window.setInterval(() => {
			Oe.value = Date.now();
		}, 3e4), je = j(() => x.value ? Sh({
			status: x.value.status,
			invoiceType: x.value.invoiceType,
			datevStatus: x.value.datevStatus,
			datevStatusAt: x.value.datevStatusAt,
			hasUploadMail: !!(c.settings?.datevUploadMail ?? "").trim()
		}, Oe.value) : !1), Me = j(() => x.value ? x.value.relatedNumber ? k("rechnungswerk", "{type} zu Rechnung {number}", {
			type: Ee.value,
			number: x.value.relatedNumber
		}) : Ee.value : ""), Ne = j(() => {
			let e = c.settings;
			return !d.value && !!e && !e.vatId?.trim() && !e.registerNumber?.trim();
		}), Pe = j(() => {
			if (d.value) return k("rechnungswerk", "Das Angebot erhält seine endgültige Nummer und ist danach unveränderbar.");
			let e = k("rechnungswerk", "Die Rechnung erhält ihre endgültige Nummer und kann danach nur noch storniert werden."), t = c.settings;
			return t?.datevAutoSend && t.datevUploadMail ? e + " " + k("rechnungswerk", "Sie wird automatisch an DATEV übergeben.") : e;
		}), Fe = j(() => {
			let e = (x.value?.greeting ?? l.defaultContent(m.value, "opening")).trim(), t = (x.value?.extraText ?? l.defaultContent(m.value, "closing")).trim(), n = Fm(d.value);
			return [e === "" ? n : e, t].filter((e) => e !== "").join("\n\n");
		}), Ie = j(() => x.value ? x.value.number ?? k("rechnungswerk", "Entwurf") : d.value ? k("rechnungswerk", "Neues Angebot") : k("rechnungswerk", "Neue Rechnung")), Le = j(() => {
			if (M.roundingAdjustmentCents === "") return 0;
			let e = Number(M.roundingAdjustmentCents), t = Math.round(e * 100);
			return Number.isSafeInteger(t) ? t : 0;
		}), Re = j(() => Math.abs(Le.value) > 99), ze = j(() => hp(ne.value.map((e) => ({
			taxRateBp: e.taxRateBp,
			lineTotalCents: mp(e.quantity, ad(e.priceInput))
		})), ve.value, Le.value)), Be = j(() => ze.value.taxBreakdown.reduce((e, t) => e + t.taxCents, 0)), I = 0;
		Ut(async () => {
			let e = ++I;
			try {
				if (await Promise.all([
					s.fetchAll(),
					c.fetch(),
					l.ensureLoaded()
				]), e !== I) return;
				t.id ? await Ge(Number(t.id), e) : await Ue(e);
			} catch (e) {
				Dt(e, k("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}), w(() => [r.name, t.id], async ([, e]) => {
			let t = ++I;
			try {
				if (!e) He(), await Ue(t);
				else {
					let n = x.value !== null && x.value.invoiceType === "quote" !== d.value;
					(x.value?.id !== Number(e) || n) && (He(), await Ge(Number(e), t));
				}
			} catch (e) {
				Dt(e, k("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function He() {
			x.value = null, ne.value = [dp()], C.value = [], ie.value = "", E.value = "", se.value = !1, ce.value = !1, le.value = "", A.value = null, fe.value = !1, Object.assign(M, ge()), pe = null, me.value = !1, he.value = [];
		}
		async function Ue(e = I) {
			let t = c.settings;
			M.greeting = l.defaultContent(m.value, "opening"), M.extraText = l.defaultContent(m.value, "closing"), M.paymentTermDays = d.value ? "" : t?.defaultPaymentTermDays ?? "";
			let n = {
				person: "",
				phone: "",
				email: ""
			};
			try {
				n = await lg();
			} catch {}
			e === I && (M.sellerContactPerson = n.person || (t?.contactPerson ?? ""), M.sellerContactPhone = n.phone || (t?.contactPhone ?? ""), M.sellerContactEmail = n.email || (t?.contactEmail ?? ""), Ze());
		}
		async function Ge(e, t = I) {
			let n = await f.value.get(e);
			t === I && (x.value = n, M.customerId = n.customerId ?? null, M.recipientName = n.recipientName ?? "", M.recipientEmail = n.recipientEmail ?? "", M.recipientAddressAddition = n.recipientAddressAddition ?? "", M.recipientAddress = n.recipientAddress ?? "", M.recipientPostalCode = n.recipientPostalCode ?? "", M.recipientCity = n.recipientCity ?? "", M.recipientCountry = n.recipientCountry ?? "DE", M.recipientVatId = n.recipientVatId ?? "", M.supplierNumber = n.supplierNumber ?? "", M.recipientCustomerNumber = n.recipientCustomerNumber ?? "", M.recipientContactId = n.recipientContactId ?? "", M.recipientContactPerson = n.recipientContactPerson ?? "", M.recipientPhone = n.recipientPhone ?? "", M.sellerContactPerson = n.sellerContactPerson ?? "", M.sellerContactPhone = n.sellerContactPhone ?? "", M.sellerContactEmail = n.sellerContactEmail ?? "", M.performancePeriodStart = n.performancePeriodStart ?? n.performanceDate ?? "", M.performancePeriodEnd = n.performancePeriodEnd ?? "", M.referenceNumber = n.referenceNumber ?? "", M.orderNumber = n.orderNumber ?? "", M.buyerReference = n.buyerReference ?? "", M.contractNumber = n.contractNumber ?? "", M.projectReference = n.projectReference ?? "", fe.value = [
				M.referenceNumber,
				M.orderNumber,
				d.value ? "" : M.buyerReference,
				M.contractNumber,
				M.projectReference
			].some((e) => e.trim() !== ""), C.value = [...n.notes ?? []], M.specialTaxCase = n.specialTaxCase ?? "", M.taxExemptionReason = n.taxExemptionReason ?? "", M.greeting = n.greeting ?? "", M.extraText = n.extraText ?? "", M.paymentTermDays = n.paymentTermDays ?? "", M.paymentMethod = n.paymentMethod ?? "transfer", M.mandateId = n.mandateId ?? null, M.roundingAdjustmentCents = n.roundingAdjustmentCents ? (n.roundingAdjustmentCents / 100).toFixed(2) : "", M.discountTerms = n.discountTerms ?? "", M.validUntil = n.validUntil ?? "", M.offerFreeform = n.offerFreeform ?? !1, ne.value = n.items.length > 0 ? n.items.map(pp) : [dp()], Ze());
		}
		function Ke() {
			C.value.push("");
		}
		function qe(e) {
			C.value.splice(e, 1);
		}
		function Je(e) {
			M.customerId = e.id, M.recipientName = e.name, M.recipientContactId = "", M.recipientEmail = e.email ?? "", M.recipientAddressAddition = e.addressAddition ?? "", M.recipientAddress = e.address ?? "", M.recipientPostalCode = e.postalCode ?? "", M.recipientCity = e.city ?? "", M.recipientCountry = e.country ?? "DE", M.recipientVatId = e.vatId ?? "", M.supplierNumber = e.supplierNumber ?? "", M.recipientCustomerNumber = e.customerNumber ?? "", M.recipientContactPerson = e.contactPerson ?? "", M.recipientPhone = e.phone ?? "", e.defaultPaymentTermDays != null && (M.paymentTermDays = e.defaultPaymentTermDays);
		}
		function Ye(e) {
			M.customerId = null, M.recipientName = e.name, M.recipientEmail = e.email, e.phone && (M.recipientPhone = e.phone), M.recipientAddressAddition = "", M.supplierNumber = "", M.recipientCustomerNumber = "", M.recipientAddress = e.address, M.recipientPostalCode = e.postalCode, M.recipientCity = e.city, e.country && (M.recipientCountry = e.country);
		}
		function z() {
			let e = M.performancePeriodStart, t = M.performancePeriodEnd, n = e && t ? {
				performanceDate: "",
				performancePeriodStart: e,
				performancePeriodEnd: t
			} : {
				performanceDate: e || t || "",
				performancePeriodStart: "",
				performancePeriodEnd: ""
			}, r = {
				...M,
				...n,
				paymentTermDays: M.paymentTermDays === "" ? null : Number(M.paymentTermDays),
				roundingAdjustmentCents: Le.value,
				notes: C.value.map((e) => e.trim()).filter((e) => e !== ""),
				items: ne.value.filter((e) => e.name.trim() !== "").map((e) => ({
					productId: e.productId,
					name: e.name.trim(),
					description: e.description.trim() === "" ? null : e.description.trim(),
					quantity: e.quantity,
					unitCode: e.unitCode,
					unitLabel: e.unitLabel.trim() === "" ? null : e.unitLabel.trim(),
					unitPriceInput: e.priceInput,
					taxRateBp: e.taxRateBp
				}))
			};
			return d.value ? (r.validUntil = M.validUntil === "" ? null : M.validUntil, r.offerFreeform = M.offerFreeform, r.paymentTermDays = null, r.discountTerms = null) : (delete r.validUntil, delete r.offerFreeform), r;
		}
		let Xe = null;
		function Ze(e = JSON.stringify(z())) {
			pe = e, me.value = !0;
		}
		function Qe() {
			return !P.value && pe !== null && JSON.stringify(z()) !== pe;
		}
		function $e(e) {
			return !Qe() || (Xe = e.fullPath, A.value = "leave", !1);
		}
		function et(e) {
			A.value = null;
			let t = Xe;
			Xe = null, e && t !== null && (pe = null, i.push(t));
		}
		Wr($e), Gr($e);
		function tt(e) {
			Qe() && e.preventDefault();
		}
		Ut(() => window.addEventListener("beforeunload", tt)), We(() => {
			window.removeEventListener("beforeunload", tt), window.clearInterval(ke);
		});
		async function nt() {
			ie.value = "", D.value = !0;
			try {
				let e = z(), t = !x.value, n = x.value ? await f.value.update(x.value.id, e) : await f.value.create(e);
				return x.value = n, he.value = n.warnings ?? [], Ze(JSON.stringify(e)), t && i.replace({
					name: b.value,
					params: { id: String(n.id) }
				}), n;
			} catch (e) {
				return Dt(e, k("rechnungswerk", "Speichern fehlgeschlagen")), null;
			} finally {
				D.value = !1;
			}
		}
		async function rt() {
			let e = await nt();
			e && (le.value = d.value ? Jh(e.id) : Ou(e.id), ce.value = !0);
		}
		function at(e) {
			e || (ce.value = !1, le.value = "");
		}
		function ot() {
			A.value = "finalize";
		}
		function st() {
			A.value = "delete";
		}
		function ct() {
			A.value = "cancel";
		}
		function lt() {
			A.value = "convert";
		}
		function ut() {
			A.value = "revise";
		}
		let dt = j(() => d.value && x.value?.status === "committed" && !["converted", "superseded"].includes(x.value?.quoteStatus ?? "")), ft = j(() => d.value && x.value?.status === "committed" && [
			"open",
			"expired",
			"accepted"
		].includes(x.value?.quoteStatus ?? "")), pt = j(() => d.value && x.value?.status === "committed" && ["open", "expired"].includes(x.value?.quoteStatus ?? ""));
		function mt() {
			x.value && (d.value ? Yh(x.value.id) : ku(x.value.id));
		}
		async function ht() {
			A.value = null;
			let e = await nt();
			if (e) {
				D.value = !0;
				try {
					let t = await f.value.commit(e.id);
					if (x.value = t, E.value = "", d.value) E.value = k("rechnungswerk", "Angebot festgeschrieben.");
					else {
						let e = t.datevMailSent;
						e === !0 ? E.value = k("rechnungswerk", "Festgeschrieben. E-Rechnung wurde automatisch an DATEV gesendet.") : e === null && (ie.value = k("rechnungswerk", "Rechnung festgeschrieben, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich die Rechnung nachsenden."));
					}
				} catch (e) {
					Dt(e, k("rechnungswerk", "Festschreiben fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		async function gt() {
			if (x.value) {
				D.value = !0, ie.value = "";
				try {
					x.value = await o.accept(x.value.id), E.value = k("rechnungswerk", "Angebot als angenommen markiert.");
				} catch (e) {
					Dt(e, k("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		async function _t() {
			if (x.value) {
				D.value = !0, ie.value = "";
				try {
					x.value = await o.reject(x.value.id), E.value = k("rechnungswerk", "Angebot als abgelehnt markiert.");
				} catch (e) {
					Dt(e, k("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		async function W() {
			if (A.value = null, x.value) {
				D.value = !0, ie.value = "";
				try {
					let e = await o.convert(x.value.id);
					i.push({
						name: "invoice-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					Dt(e, k("rechnungswerk", "Übernahme fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		async function yt() {
			if (A.value = null, x.value) {
				D.value = !0, ie.value = "";
				try {
					let e = await o.revise(x.value.id);
					i.push({
						name: "quote-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					Dt(e, k("rechnungswerk", "Revidieren fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		async function bt(e) {
			if (x.value) {
				ae.value = !0, ie.value = "";
				try {
					let t = d.value ? await Xh(x.value.id, e) : await Au(x.value.id, e);
					te.value++, se.value = !1, E.value = sendNotice(d.value, e.to, t.attachments?.length ?? 0);
				} catch (e) {
					Dt(e, k("rechnungswerk", "Versand fehlgeschlagen"));
				} finally {
					ae.value = !1;
				}
			}
		}
		async function K() {
			if (A.value = null, !x.value) Et();
			else {
				D.value = !0;
				try {
					await f.value.remove(x.value.id), pe = null, Et();
				} catch (e) {
					Dt(e, k("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		function xt() {
			A.value = "debitReturn";
		}
		async function St(e) {
			if (A.value = null, x.value) {
				D.value = !0;
				try {
					let t = await bh(x.value.id, x.value.number, e);
					await Ge(x.value.id), E.value = t;
				} catch (e) {
					Dt(e, k("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		async function wt() {
			if (A.value = null, x.value) {
				D.value = !0;
				try {
					let e = await a.cancel(x.value.id), t = e.datevMailSent;
					await Ge(e.id), E.value = "", t === !0 ? E.value = k("rechnungswerk", "Storniert. Der Stornobeleg wurde automatisch an DATEV gesendet.") : t === null && (ie.value = k("rechnungswerk", "Storno erstellt, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich der Stornobeleg nachsenden."));
				} catch (e) {
					Dt(e, k("rechnungswerk", "Stornieren fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		async function Tt() {
			if (x.value) {
				oe.value = !0, ie.value = "", E.value = "";
				try {
					let e = await ju(x.value.id);
					await Ge(x.value.id), e.sent ? E.value = k("rechnungswerk", "Rechnung wurde an DATEV gesendet.") : ie.value = k("rechnungswerk", "Der DATEV-Versand ist fehlgeschlagen.");
				} catch (e) {
					Dt(e, k("rechnungswerk", "DATEV-Versand fehlgeschlagen"));
				} finally {
					oe.value = !1;
				}
			}
		}
		function Et() {
			i.push({ name: ee.value });
		}
		function Dt(e, t) {
			ie.value = e.message ?? t, console.error("[rechnungswerk] editor:", e);
		}
		return (e, t) => {
			let r = g("tooltip");
			return Y(), H("div", dg, [
				n("div", fg, [L(U(it), null, {
					default: N(() => [L(U(Ve), {
						name: d.value ? U(k)("rechnungswerk", "Angebote") : U(k)("rechnungswerk", "Rechnungen"),
						to: { name: ee.value }
					}, null, 8, ["name", "to"]), L(U(Ve), { name: Ie.value }, null, 8, ["name"])]),
					_: 1
				}), x.value ? (Y(), H("span", pg, [
					n("span", mg, [(Y(), R(p(Ce(x.value.status)), {
						size: 18,
						class: q(["rw-sicon", `rw-sicon--${x.value.status}`])
					}, null, 8, ["class"])), V(" " + G(Te.value), 1)]),
					!d.value && x.value.invoiceType !== "invoice" ? X((Y(), H("span", hg, [V(G(Ee.value), 1)])), [[r, Me.value]]) : J("", !0),
					d.value && x.value.relatedQuoteNumber ? (Y(), H("span", gg, G(U(k)("rechnungswerk", "Revision von {number}", { number: x.value.relatedQuoteNumber })), 1)) : J("", !0),
					x.value.datevStatus && De.value ? (Y(), H("span", {
						key: 2,
						class: "rw-status-tag",
						title: U(k)("rechnungswerk", "DATEV-Übergabe")
					}, [(Y(), R(p(we(x.value.datevStatus)), {
						size: 18,
						class: q(["rw-sicon", `rw-sicon--datev-${x.value.datevStatus}`])
					}, null, 8, ["class"])), V(" " + G(De.value), 1)], 8, _g)) : J("", !0)
				])) : J("", !0)]),
				ie.value ? (Y(), R(U(Q), {
					key: 0,
					type: "error",
					text: ie.value
				}, null, 8, ["text"])) : J("", !0),
				E.value ? (Y(), R(U(Q), {
					key: 1,
					type: "success",
					text: E.value
				}, null, 8, ["text"])) : J("", !0),
				P.value ? (Y(), R(U(Q), {
					key: 2,
					type: "info",
					text: d.value ? U(k)("rechnungswerk", "Dieses Angebot ist festgeschrieben und kann nicht mehr geändert werden.") : U(k)("rechnungswerk", "Diese Rechnung ist festgeschrieben und kann nicht mehr geändert werden.")
				}, null, 8, ["text"])) : J("", !0),
				!d.value && x.value?.documentBackfilled ? (Y(), R(U(Q), {
					key: 3,
					type: "info",
					text: U(k)("rechnungswerk", "Dieser Beleg wurde nicht beim Festschreiben abgelegt, sondern später aus dem Datensatz erzeugt. Beträge, Positionen und Steuerausweis stimmen; Firmendaten und Layout entsprechen dem heutigen Stand, nicht dem von damals.")
				}, null, 8, ["text"])) : J("", !0),
				n("section", vg, [
					n("h3", null, G(d.value ? U(k)("rechnungswerk", "Angebotsdaten") : U(k)("rechnungswerk", "Rechnungsdaten")), 1),
					n("div", yg, [
						n("label", bg, [n("span", null, G(d.value ? U(k)("rechnungswerk", "Angebotsnummer") : U(k)("rechnungswerk", "Rechnungsnummer")), 1), n("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: x.value?.number ?? U(k)("rechnungswerk", "(wird vergeben)")
						}, null, 8, xg)]),
						n("label", Sg, [n("span", null, G(d.value ? U(k)("rechnungswerk", "Geplanter Leistungszeitraum (optional)") : U(k)("rechnungswerk", "Leistungsdatum /-zeitraum")), 1), X(n("input", {
							"onUpdate:modelValue": t[0] ||= (e) => M.performancePeriodStart = e,
							class: "rw-input",
							type: "date",
							readonly: P.value
						}, null, 8, Cg), [[O, M.performancePeriodStart]])]),
						n("label", wg, [n("span", null, G(U(k)("rechnungswerk", "bis (optional)")), 1), X(n("input", {
							"onUpdate:modelValue": t[1] ||= (e) => M.performancePeriodEnd = e,
							class: "rw-input",
							type: "date",
							readonly: P.value
						}, null, 8, Tg), [[O, M.performancePeriodEnd]])])
					]),
					n("p", Eg, G(d.value ? U(k)("rechnungswerk", "Optional: geplanter Termin oder Zeitraum der Leistung. Nur das erste Feld → Datum, beide Felder → Zeitraum. Für ein Angebot nicht verpflichtend.") : U(k)("rechnungswerk", "Pflichtangabe nach § 14 UStG: Nur das erste Feld ausfüllen → Leistungsdatum. Beide Felder → Leistungszeitraum.")), 1),
					n("details", {
						class: "more",
						open: fe.value,
						onToggle: t[7] ||= (e) => fe.value = e.target.open
					}, [
						n("summary", null, G(d.value ? U(k)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt)") : U(k)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt, Leitweg-ID)")), 1),
						n("div", Og, [
							n("label", kg, [n("span", null, G(U(k)("rechnungswerk", "Referenznummer")), 1), X(n("input", {
								"onUpdate:modelValue": t[2] ||= (e) => M.referenceNumber = e,
								class: "rw-input",
								type: "text",
								readonly: P.value
							}, null, 8, Ag), [[O, M.referenceNumber]])]),
							n("label", jg, [n("span", null, G(U(k)("rechnungswerk", "Bestellnummer")), 1), X(n("input", {
								"onUpdate:modelValue": t[3] ||= (e) => M.orderNumber = e,
								class: "rw-input",
								type: "text",
								readonly: P.value
							}, null, 8, Mg), [[O, M.orderNumber]])]),
							d.value ? (Y(), H("span", Fg)) : (Y(), H("label", Ng, [n("span", null, G(U(k)("rechnungswerk", "Käuferreferenz / Leitweg-ID (BT-10)")), 1), X(n("input", {
								"onUpdate:modelValue": t[4] ||= (e) => M.buyerReference = e,
								class: "rw-input",
								type: "text",
								readonly: P.value,
								placeholder: U(k)("rechnungswerk", "nur für öffentliche Auftraggeber")
							}, null, 8, Pg), [[O, M.buyerReference]])]))
						]),
						n("div", Ig, [
							n("label", Lg, [n("span", null, G(U(k)("rechnungswerk", "Vertragsnummer (BT-12)")), 1), X(n("input", {
								"onUpdate:modelValue": t[5] ||= (e) => M.contractNumber = e,
								class: "rw-input",
								type: "text",
								readonly: P.value
							}, null, 8, Rg), [[O, M.contractNumber]])]),
							n("label", zg, [n("span", null, G(U(k)("rechnungswerk", "Objekt-/Projektkennung (BT-18)")), 1), X(n("input", {
								"onUpdate:modelValue": t[6] ||= (e) => M.projectReference = e,
								class: "rw-input",
								type: "text",
								readonly: P.value
							}, null, 8, Bg), [[O, M.projectReference]])]),
							t[48] ||= n("span", {
								class: "rw-field",
								"aria-hidden": "true"
							}, null, -1)
						])
					], 40, Dg)
				]),
				n("section", Vg, [
					n("h3", null, G(U(k)("rechnungswerk", "Empfänger")), 1),
					P.value ? J("", !0) : (Y(), H("div", Hg, [n("label", Ug, [
						n("span", null, G(U(k)("rechnungswerk", "Kunde übernehmen")), 1),
						L(np, { onSelect: Je }),
						n("span", Wg, G(U(k)("rechnungswerk", "Kunde auswählen, um die Empfängerdaten automatisch zu übernehmen.")), 1)
					])])),
					n("div", Gg, [n("label", Kg, [n("span", null, G(U(k)("rechnungswerk", "Name")), 1), P.value ? (Y(), H("input", {
						key: 1,
						class: "rw-input",
						type: "text",
						readonly: "",
						value: M.recipientName
					}, null, 8, qg)) : (Y(), R(zf, {
						key: 0,
						modelValue: M.recipientName,
						"onUpdate:modelValue": t[8] ||= (e) => M.recipientName = e,
						onSelect: Ye
					}, null, 8, ["modelValue"]))]), n("label", Jg, [n("span", null, G(U(k)("rechnungswerk", "E-Mail")), 1), X(n("input", {
						"onUpdate:modelValue": t[9] ||= (e) => M.recipientEmail = e,
						class: "rw-input",
						type: "email",
						readonly: P.value
					}, null, 8, Yg), [[O, M.recipientEmail]])])]),
					n("div", Xg, [n("label", Zg, [
						n("span", null, G(U(k)("rechnungswerk", "Adresszusatz")), 1),
						X(n("input", {
							"onUpdate:modelValue": t[10] ||= (e) => M.recipientAddressAddition = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, Qg), [[O, M.recipientAddressAddition]]),
						n("span", $g, G(U(k)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					])]),
					n("div", e_, [
						n("label", t_, [n("span", null, G(U(k)("rechnungswerk", "Straße")), 1), X(n("input", {
							"onUpdate:modelValue": t[11] ||= (e) => M.recipientAddress = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, n_), [[O, M.recipientAddress]])]),
						n("label", r_, [n("span", null, G(U(k)("rechnungswerk", "PLZ")), 1), X(n("input", {
							"onUpdate:modelValue": t[12] ||= (e) => M.recipientPostalCode = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, i_), [[O, M.recipientPostalCode]])]),
						n("label", a_, [n("span", null, G(U(k)("rechnungswerk", "Ort")), 1), X(n("input", {
							"onUpdate:modelValue": t[13] ||= (e) => M.recipientCity = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, o_), [[O, M.recipientCity]])]),
						n("label", s_, [n("span", null, G(U(k)("rechnungswerk", "Land")), 1), L(Gf, {
							modelValue: M.recipientCountry,
							"onUpdate:modelValue": t[14] ||= (e) => M.recipientCountry = e,
							disabled: P.value
						}, null, 8, ["modelValue", "disabled"])])
					]),
					n("div", c_, [
						n("label", l_, [n("span", null, G(U(k)("rechnungswerk", "USt-IdNr. (optional)")), 1), X(n("input", {
							"onUpdate:modelValue": t[15] ||= (e) => M.recipientVatId = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, u_), [[O, M.recipientVatId]])]),
						n("label", d_, [n("span", null, G(U(k)("rechnungswerk", "Ansprechpartner (optional)")), 1), X(n("input", {
							"onUpdate:modelValue": t[16] ||= (e) => M.recipientContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, f_), [[O, M.recipientContactPerson]])]),
						n("label", p_, [n("span", null, G(U(k)("rechnungswerk", "Telefon (optional)")), 1), X(n("input", {
							"onUpdate:modelValue": t[17] ||= (e) => M.recipientPhone = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, m_), [[O, M.recipientPhone]])])
					]),
					n("div", h_, [n("label", g_, [n("span", null, G(U(k)("rechnungswerk", "Kundennummer (optional)")), 1), X(n("input", {
						"onUpdate:modelValue": t[18] ||= (e) => M.recipientCustomerNumber = e,
						class: "rw-input",
						type: "text",
						readonly: P.value
					}, null, 8, __), [[O, M.recipientCustomerNumber]])]), n("label", v_, [n("span", null, G(U(k)("rechnungswerk", "Lieferantennummer (optional)")), 1), X(n("input", {
						"onUpdate:modelValue": t[19] ||= (e) => M.supplierNumber = e,
						class: "rw-input",
						type: "text",
						readonly: P.value
					}, null, 8, y_), [[O, M.supplierNumber]])])])
				]),
				n("section", b_, [
					n("h3", null, G(d.value ? U(k)("rechnungswerk", "Ansprechpartner (für dieses Angebot)") : U(k)("rechnungswerk", "Ansprechpartner (für diese Rechnung)")), 1),
					n("div", x_, [
						n("label", S_, [n("span", null, G(U(k)("rechnungswerk", "Name")), 1), X(n("input", {
							"onUpdate:modelValue": t[20] ||= (e) => M.sellerContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, C_), [[O, M.sellerContactPerson]])]),
						n("label", w_, [n("span", null, G(U(k)("rechnungswerk", "Telefon")), 1), X(n("input", {
							"onUpdate:modelValue": t[21] ||= (e) => M.sellerContactPhone = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, T_), [[O, M.sellerContactPhone]])]),
						n("label", E_, [n("span", null, G(U(k)("rechnungswerk", "E-Mail")), 1), X(n("input", {
							"onUpdate:modelValue": t[22] ||= (e) => M.sellerContactEmail = e,
							class: "rw-input",
							type: "email",
							readonly: P.value
						}, null, 8, D_), [[O, M.sellerContactEmail]])])
					]),
					n("p", O_, G(d.value ? U(k)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für dieses Angebot änderbar; leer lassen → Firmenkontakt.") : U(k)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für diese Rechnung änderbar; leer lassen → Firmenkontakt.")), 1)
				]),
				n("section", k_, [n("div", A_, [n("h3", null, G(U(k)("rechnungswerk", "Anrede & Einleitung")), 1), !P.value && h.value.length > 0 ? (Y(), R(U(de), {
					key: 0,
					menuName: U(k)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: N(() => [L(yo, { size: 18 })]),
					default: N(() => [(Y(!0), H(F, null, u(h.value, (e) => (Y(), R(U(re), {
						key: e.id,
						onClick: (t) => v(e)
					}, {
						default: N(() => [V(G(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : J("", !0)]), n("label", j_, [n("span", null, G(U(k)("rechnungswerk", "Anrede & Einleitung")), 1), X(n("textarea", {
					"onUpdate:modelValue": t[23] ||= (e) => M.greeting = e,
					class: "rw-input",
					rows: "3",
					readonly: P.value,
					placeholder: U(k)("rechnungswerk", "Anrede und Einleitung – Vorgabe aus den Textbausteinen")
				}, null, 8, M_), [[O, M.greeting]])])]),
				n("section", N_, [n("h3", null, G(U(k)("rechnungswerk", "Positionen")), 1), L(Gp, {
					items: ne.value,
					"onUpdate:items": t[24] ||= (e) => ne.value = e,
					products: U(s).products,
					readonly: P.value,
					smallBusiness: U(c).settings?.smallBusiness ?? !1,
					specialTaxCase: M.specialTaxCase,
					defaultTaxRateBp: U(c).settings?.defaultTaxRateBp ?? 1900
				}, null, 8, [
					"items",
					"products",
					"readonly",
					"smallBusiness",
					"specialTaxCase",
					"defaultTaxRateBp"
				])]),
				n("section", P_, [
					n("h3", null, G(U(k)("rechnungswerk", "Steuer & Summen")), 1),
					n("div", F_, [n("label", I_, [n("span", null, G(U(k)("rechnungswerk", "Steuerfall")), 1), X(n("select", {
						"onUpdate:modelValue": t[25] ||= (e) => M.specialTaxCase = e,
						class: "rw-input",
						disabled: P.value
					}, [
						n("option", R_, G(U(k)("rechnungswerk", "Regelbesteuerung")), 1),
						n("option", z_, G(U(k)("rechnungswerk", "Reverse Charge (§ 13b – Steuerschuldnerschaft des Leistungsempfängers)")), 1),
						n("option", B_, G(U(k)("rechnungswerk", "Innergemeinschaftliche Lieferung (steuerfrei)")), 1),
						n("option", V_, G(U(k)("rechnungswerk", "Ausfuhrlieferung Drittland (steuerfrei)")), 1),
						n("option", H_, G(U(k)("rechnungswerk", "Steuerfrei im Inland (z. B. § 4 UStG)")), 1)
					], 8, L_), [[S, M.specialTaxCase]])]), t[49] ||= n("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)]),
					M.specialTaxCase === "exempt_domestic" ? (Y(), H("div", U_, [n("label", W_, [n("span", null, G(U(k)("rechnungswerk", "Befreiungsgrund")), 1), X(n("input", {
						"onUpdate:modelValue": t[26] ||= (e) => M.taxExemptionReason = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						disabled: P.value
					}, null, 8, G_), [[O, M.taxExemptionReason]])]), t[50] ||= n("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)])) : J("", !0),
					M.specialTaxCase === "" ? J("", !0) : (Y(), R(U(Q), {
						key: 1,
						type: "info",
						text: U(k)("rechnungswerk", "Für diesen Steuerfall wird keine Umsatzsteuer berechnet (0 %). Ein entsprechender Hinweis erscheint auf der Rechnung.")
					}, null, 8, ["text"])),
					n("div", K_, [n("label", q_, [n("span", null, G(U(k)("rechnungswerk", "Rundungsausgleich")), 1), X(n("input", {
						"onUpdate:modelValue": t[27] ||= (e) => M.roundingAdjustmentCents = e,
						class: "rw-input",
						type: "number",
						step: "0.01",
						readonly: P.value,
						placeholder: U(k)("rechnungswerk", "z. B. 0,01 für einen festen Endbetrag")
					}, null, 8, J_), [[O, M.roundingAdjustmentCents]])]), t[51] ||= n("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)]),
					Re.value ? (Y(), R(U(Q), {
						key: 2,
						type: "error",
						text: U(k)("rechnungswerk", "Der Rundungsausgleich muss zwischen -0,99 € und 0,99 € liegen.")
					}, null, 8, ["text"])) : J("", !0),
					n("div", Y_, [n("div", X_, [
						n("div", Z_, [n("span", null, G(U(k)("rechnungswerk", "Zwischensumme (netto)")), 1), n("strong", null, G(U($)(ze.value.subtotalCents)), 1)]),
						(Y(!0), H(F, null, u(ze.value.taxBreakdown, (e) => (Y(), H("div", {
							key: e.rateBp,
							class: "rw-kpi-row rw-kpi-row--muted"
						}, [n("span", null, G(U(k)("rechnungswerk", "USt {rate}", { rate: U(sd)(e.rateBp) })) + " (" + G(U($)(e.netCents)) + ")", 1), n("span", null, G(U($)(e.taxCents)), 1)]))), 128)),
						ze.value.roundingAdjustmentCents === 0 ? J("", !0) : (Y(), H("div", Q_, [n("span", null, G(U(k)("rechnungswerk", "Gesamtbetrag")), 1), n("strong", null, G(U($)(ze.value.subtotalCents + Be.value)), 1)])),
						ze.value.roundingAdjustmentCents === 0 ? J("", !0) : (Y(), H("div", $_, [n("span", null, G(U(k)("rechnungswerk", "Rundungsausgleich")), 1), n("span", null, G(U($)(ze.value.roundingAdjustmentCents)), 1)])),
						n("div", e1, [n("span", null, G(ze.value.roundingAdjustmentCents === 0 ? U(k)("rechnungswerk", "Gesamt (brutto)") : U(k)("rechnungswerk", "Zahlbetrag")), 1), n("strong", null, G(U($)(ze.value.totalCents)), 1)])
					])])
				]),
				d.value ? (Y(), H("section", l1, [
					n("h3", null, G(U(k)("rechnungswerk", "Gültigkeit")), 1),
					n("div", u1, [n("label", d1, [n("span", null, G(U(k)("rechnungswerk", "Gültig bis")), 1), X(n("input", {
						"onUpdate:modelValue": t[34] ||= (e) => M.validUntil = e,
						class: "rw-input",
						type: "date",
						readonly: P.value
					}, null, 8, f1), [[O, M.validUntil]])]), n("label", p1, [n("span", m1, [X(n("input", {
						"onUpdate:modelValue": t[35] ||= (e) => M.offerFreeform = e,
						type: "checkbox",
						disabled: P.value
					}, null, 8, h1), [[Ae, M.offerFreeform]]), V(" " + G(U(k)("rechnungswerk", "Freibleibendes Angebot (unverbindlich)")), 1)])])]),
					n("p", g1, G(U(k)("rechnungswerk", "„Gültig bis“ setzt eine klare Annahmefrist (§ 148 BGB). „Freibleibend“ (§ 145 BGB) kennzeichnet das Angebot als unverbindlich – ein entsprechender Hinweis erscheint auf dem PDF.")), 1)
				])) : (Y(), H("section", t1, [
					n("h3", null, G(U(k)("rechnungswerk", "Zahlungsbedingungen")), 1),
					me.value ? (Y(), R(lh, {
						key: 0,
						method: M.paymentMethod,
						"onUpdate:method": t[28] ||= (e) => M.paymentMethod = e,
						mandateId: M.mandateId,
						"onUpdate:mandateId": t[29] ||= (e) => M.mandateId = e,
						paymentTermDays: M.paymentTermDays,
						"onUpdate:paymentTermDays": t[30] ||= (e) => M.paymentTermDays = e,
						discountTerms: M.discountTerms,
						"onUpdate:discountTerms": t[31] ||= (e) => M.discountTerms = e,
						customerId: M.customerId,
						prenoticeDays: U(c).settings?.sepaPrenoticeDays ?? 14,
						readonly: P.value,
						directDebit: x.value?.directDebit ?? null,
						canRecordReturn: U(ue).info?.canEdit === !0,
						onRecordReturn: xt
					}, null, 8, [
						"method",
						"mandateId",
						"paymentTermDays",
						"discountTerms",
						"customerId",
						"prenoticeDays",
						"readonly",
						"directDebit",
						"canRecordReturn"
					])) : J("", !0),
					n("div", n1, [
						n("label", r1, [n("span", null, G(U(k)("rechnungswerk", "Zahlungsziel (Tage)")), 1), X(n("input", {
							"onUpdate:modelValue": t[32] ||= (e) => M.paymentTermDays = e,
							class: "rw-input",
							type: "number",
							min: "0",
							step: "1",
							readonly: P.value
						}, null, 8, i1), [[O, M.paymentTermDays]])]),
						n("label", a1, [n("span", null, G(U(k)("rechnungswerk", "Fällig am")), 1), n("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: ye.value || "—"
						}, null, 8, o1)]),
						M.paymentMethod === "sepa_dd" ? J("", !0) : (Y(), H("label", s1, [n("span", null, G(U(k)("rechnungswerk", "Skonto")), 1), X(n("input", {
							"onUpdate:modelValue": t[33] ||= (e) => M.discountTerms = e,
							class: "rw-input",
							type: "text",
							readonly: P.value,
							placeholder: U(k)("rechnungswerk", "z. B. 2 % bei Zahlung bis\xA0…")
						}, null, 8, c1), [[O, M.discountTerms]])]))
					]),
					be.value ? (Y(), R(U(Q), {
						key: 1,
						type: "warning",
						text: U(k)("rechnungswerk", "Das Zahlungsziel ist kürzer als die Vorabankündigungsfrist von {days} Tagen. So lässt sich die Lastschrift-Rechnung nicht festschreiben.", { days: U(c).settings?.sepaPrenoticeDays ?? 14 })
					}, null, 8, ["text"])) : J("", !0)
				])),
				n("section", _1, [n("div", v1, [n("h3", null, G(U(k)("rechnungswerk", "Schlusstext")), 1), !P.value && _.value.length > 0 ? (Y(), R(U(de), {
					key: 0,
					menuName: U(k)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: N(() => [L(yo, { size: 18 })]),
					default: N(() => [(Y(!0), H(F, null, u(_.value, (e) => (Y(), R(U(re), {
						key: e.id,
						onClick: (t) => y(e)
					}, {
						default: N(() => [V(G(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : J("", !0)]), n("label", y1, [n("span", null, G(U(k)("rechnungswerk", "Schlusstext / Anmerkungen")), 1), X(n("textarea", {
					"onUpdate:modelValue": t[36] ||= (e) => M.extraText = e,
					class: "rw-input",
					rows: "3",
					readonly: P.value,
					placeholder: U(k)("rechnungswerk", "Schlusstext – Vorgabe aus den Textbausteinen")
				}, null, 8, b1), [[O, M.extraText]])])]),
				!P.value || C.value.length > 0 ? (Y(), H("section", x1, [
					n("h3", null, G(d.value ? U(k)("rechnungswerk", "Notizen / Hinweise auf dem Angebot") : U(k)("rechnungswerk", "Notizen / Hinweise auf der Rechnung")), 1),
					(Y(!0), H(F, null, u(C.value, (e, t) => (Y(), H("div", {
						key: t,
						class: "rw-note-row"
					}, [X(n("input", {
						"onUpdate:modelValue": (e) => C.value[t] = e,
						class: "rw-input",
						type: "text",
						readonly: P.value,
						"aria-label": U(k)("rechnungswerk", "Notiz {index}", { index: t + 1 })
					}, null, 8, S1), [[O, C.value[t]]]), P.value ? J("", !0) : (Y(), R(U(B), {
						key: 0,
						variant: "tertiary",
						"aria-label": U(k)("rechnungswerk", "Notiz entfernen"),
						onClick: (e) => qe(t)
					}, {
						icon: N(() => [L(ef, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"]))]))), 128)),
					P.value ? J("", !0) : (Y(), R(U(B), {
						key: 0,
						variant: "tertiary",
						onClick: Ke
					}, {
						icon: N(() => [L(Qc, { size: 20 })]),
						default: N(() => [V(" " + G(U(k)("rechnungswerk", "Notiz hinzufügen")), 1)]),
						_: 1
					})),
					n("p", C1, G(d.value ? U(k)("rechnungswerk", "Erscheint als Freitext auf dem Angebot – kein strukturiertes Datenfeld.") : U(k)("rechnungswerk", "Erscheint als Freitext auf der Rechnung und in der E-Rechnung (Notiz, BT-22) – kein strukturiertes Datenfeld.")), 1)
				])) : J("", !0),
				n("section", w1, [n("h3", null, G(U(k)("rechnungswerk", "Anhänge für den Kundenversand")), 1), x.value ? (Y(), R(jm, {
					key: 0,
					kind: d.value ? "quote" : "invoice",
					documentId: x.value.id
				}, null, 8, ["kind", "documentId"])) : (Y(), H("p", T1, G(U(k)("rechnungswerk", "Anhänge lassen sich nach dem ersten Speichern hinzufügen.")), 1))]),
				x.value ? (Y(), H("section", E1, [n("h3", null, G(U(k)("rechnungswerk", "Verlauf")), 1), L(Ih, {
					documentId: x.value.id,
					refreshKey: te.value
				}, null, 8, ["documentId", "refreshKey"])])) : J("", !0),
				n("div", D1, [P.value ? x.value ? (Y(), H(F, { key: 1 }, [
					L(U(B), { onClick: mt }, {
						icon: N(() => [L(il, { size: 20 })]),
						default: N(() => [V(" " + G(U(k)("rechnungswerk", "PDF herunterladen")), 1)]),
						_: 1
					}),
					L(U(B), {
						variant: d.value ? "secondary" : "primary",
						disabled: ae.value,
						onClick: t[38] ||= (e) => se.value = !0
					}, {
						icon: N(() => [L(sf, { size: 20 })]),
						default: N(() => [V(" " + G(U(k)("rechnungswerk", "An Kunde senden")), 1)]),
						_: 1
					}, 8, ["variant", "disabled"]),
					je.value ? (Y(), R(U(B), {
						key: 0,
						disabled: oe.value,
						onClick: Tt
					}, {
						icon: N(() => [L(pf, { size: 20 })]),
						default: N(() => [V(" " + G(U(k)("rechnungswerk", "An DATEV senden")), 1)]),
						_: 1
					}, 8, ["disabled"])) : J("", !0),
					x.value.invoiceType === "invoice" && x.value.status === "committed" ? (Y(), R(U(B), {
						key: 1,
						variant: "error",
						disabled: D.value,
						onClick: ct
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Stornieren")), 1)]),
						_: 1
					}, 8, ["disabled"])) : J("", !0),
					d.value ? (Y(), H(F, { key: 2 }, [
						pt.value ? (Y(), R(U(B), {
							key: 0,
							disabled: D.value,
							onClick: gt
						}, {
							icon: N(() => [L(uu, { size: 20 })]),
							default: N(() => [V(" " + G(U(k)("rechnungswerk", "Annehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : J("", !0),
						pt.value ? (Y(), R(U(B), {
							key: 1,
							disabled: D.value,
							onClick: _t
						}, {
							icon: N(() => [L(gu, { size: 20 })]),
							default: N(() => [V(" " + G(U(k)("rechnungswerk", "Ablehnen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : J("", !0),
						dt.value ? (Y(), R(U(B), {
							key: 2,
							disabled: D.value,
							onClick: ut
						}, {
							icon: N(() => [L(jf, { size: 20 })]),
							default: N(() => [V(" " + G(U(k)("rechnungswerk", "Revidieren")), 1)]),
							_: 1
						}, 8, ["disabled"])) : J("", !0),
						ft.value ? (Y(), R(U(B), {
							key: 3,
							variant: "primary",
							disabled: D.value,
							onClick: lt
						}, {
							icon: N(() => [L(Tf, { size: 20 })]),
							default: N(() => [V(" " + G(U(k)("rechnungswerk", "In Rechnung übernehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : J("", !0)
					], 64)) : J("", !0)
				], 64)) : J("", !0) : (Y(), H(F, { key: 0 }, [
					L(U(B), {
						disabled: D.value,
						onClick: t[37] ||= (e) => nt()
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Speichern")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					L(U(B), {
						disabled: D.value,
						onClick: rt
					}, {
						icon: N(() => [L(yf, { size: 20 })]),
						default: N(() => [V(" " + G(U(k)("rechnungswerk", "Vorschau")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					L(U(B), {
						variant: "primary",
						disabled: D.value,
						onClick: ot
					}, {
						icon: N(() => [L(ts, { size: 20 })]),
						default: N(() => [V(" " + G(U(k)("rechnungswerk", "Festschreiben")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					x.value ? (Y(), R(U(B), {
						key: 0,
						variant: "error",
						disabled: D.value,
						onClick: st
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : J("", !0)
				], 64))]),
				L(Jp, {
					open: A.value === "finalize",
					name: d.value ? U(k)("rechnungswerk", "Angebot festschreiben") : U(k)("rechnungswerk", "Rechnung festschreiben"),
					message: Pe.value,
					confirmLabel: U(k)("rechnungswerk", "Festschreiben"),
					onClose: t[39] ||= (e) => A.value = null,
					onConfirm: ht
				}, {
					default: N(() => [Ne.value ? (Y(), R(U(Q), {
						key: 0,
						type: "warning",
						heading: U(k)("rechnungswerk", "Hinweis zur E-Rechnung"),
						text: U(k)("rechnungswerk", "Es ist weder eine USt-IdNr. noch eine Registernummer hinterlegt. Die Rechnung ist steuerlich in Ordnung, Prüfprogramme beim Empfänger melden aber einen Fehler und können sie zurückweisen.")
					}, null, 8, ["heading", "text"])) : J("", !0)]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(Jp, {
					open: A.value === "delete",
					name: d.value ? U(k)("rechnungswerk", "Angebot löschen") : U(k)("rechnungswerk", "Entwurf löschen"),
					message: d.value ? U(k)("rechnungswerk", "Diesen Angebots-Entwurf wirklich löschen?") : U(k)("rechnungswerk", "Diesen Entwurf wirklich löschen?"),
					confirmLabel: U(k)("rechnungswerk", "Löschen"),
					destructive: "",
					onClose: t[40] ||= (e) => A.value = null,
					onConfirm: K
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(Jp, {
					open: A.value === "cancel",
					name: U(k)("rechnungswerk", "Rechnung stornieren"),
					message: U(k)("rechnungswerk", "Es wird ein Stornobeleg erstellt und diese Rechnung als storniert markiert. Fortfahren?"),
					confirmLabel: U(k)("rechnungswerk", "Stornorechnung erstellen"),
					destructive: "",
					onClose: t[41] ||= (e) => A.value = null,
					onConfirm: wt
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(dh, {
					open: A.value === "debitReturn",
					number: x.value?.number ?? null,
					sequenceType: null,
					onClose: t[42] ||= (e) => A.value = null,
					onConfirm: St
				}, null, 8, ["open", "number"]),
				L(Jp, {
					open: A.value === "convert",
					name: U(k)("rechnungswerk", "In Rechnung übernehmen"),
					message: U(k)("rechnungswerk", "Aus diesem Angebot wird ein neuer Rechnungs-Entwurf mit denselben Positionen erstellt. Das Angebot wird als „übernommen“ markiert. Fortfahren?"),
					confirmLabel: U(k)("rechnungswerk", "Rechnung erstellen"),
					onClose: t[43] ||= (e) => A.value = null,
					onConfirm: W
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(Jp, {
					open: A.value === "revise",
					name: U(k)("rechnungswerk", "Angebot revidieren"),
					message: U(k)("rechnungswerk", "Es wird eine überarbeitbare Kopie als neue Angebots-Revision erstellt. Beim Festschreiben erhält sie eine Revisionsnummer (z. B. AN-…-1) und dieses Angebot wird als „revidiert“ markiert. Fortfahren?"),
					confirmLabel: U(k)("rechnungswerk", "Revision erstellen"),
					onClose: t[44] ||= (e) => A.value = null,
					onConfirm: yt
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(Jp, {
					open: A.value === "leave",
					name: U(k)("rechnungswerk", "Ungespeicherte Änderungen"),
					message: U(k)("rechnungswerk", "Deine Änderungen sind noch nicht gespeichert. Wenn du die Seite verlässt, gehen sie verloren."),
					cancelLabel: U(k)("rechnungswerk", "Weiter bearbeiten"),
					confirmLabel: U(k)("rechnungswerk", "Verwerfen"),
					destructive: "",
					onClose: t[45] ||= (e) => et(!1),
					onConfirm: t[46] ||= (e) => et(!0)
				}, null, 8, [
					"open",
					"name",
					"message",
					"cancelLabel",
					"confirmLabel"
				]),
				L(Wm, {
					open: se.value,
					invoice: x.value,
					defaultBody: Fe.value,
					saving: ae.value,
					kind: d.value ? "quote" : "invoice",
					onClose: t[47] ||= (e) => se.value = !1,
					onSend: bt
				}, null, 8, [
					"open",
					"invoice",
					"defaultBody",
					"saving",
					"kind"
				]),
				L(U(vt), {
					open: ce.value,
					name: U(k)("rechnungswerk", "Vorschau (Entwurf)"),
					size: "large",
					"onUpdate:open": at
				}, {
					default: N(() => [le.value ? (Y(), H("iframe", {
						key: 0,
						src: le.value,
						class: "preview-frame",
						title: U(k)("rechnungswerk", "Vorschau (Entwurf)")
					}, null, 8, O1)) : J("", !0)]),
					_: 1
				}, 8, ["open", "name"])
			]);
		};
	}
}), [["__scopeId", "data-v-025ad39d"]]), A1 = { class: "rw-view" }, j1 = { class: "rw-view__head" }, M1 = { key: 2 }, N1 = { class: "rw-filterbar" }, P1 = ["onClick"], F1 = { class: "rw-chip__n" }, I1 = { class: "rw-table-wrap" }, L1 = { class: "rw-table" }, R1 = { class: "num" }, z1 = ["onClick"], B1 = { class: "rw-status-cell" }, V1 = { class: "rw-qstatus-text" }, H1 = { class: "rw-nowrap" }, U1 = { class: "num" }, W1 = { class: "rw-col-actions" }, G1 = { class: "rw-actions" }, K1 = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "QuotesView",
	setup(e) {
		let t = ti(), r = Zh(), i = T(""), a = [
			{
				key: "all",
				label: "Alle"
			},
			{
				key: "open",
				label: "Offen"
			},
			{
				key: "accepted",
				label: "Angenommen"
			},
			{
				key: "rejected",
				label: "Abgelehnt"
			},
			{
				key: "converted",
				label: "Übernommen"
			}
		], o = T("all"), s = (e) => e.quoteStatus === "open" || e.quoteStatus === "expired", c = j(() => {
			let e = {
				all: r.quotes.length,
				open: 0,
				accepted: 0,
				rejected: 0,
				converted: 0
			};
			for (let t of r.quotes) s(t) && e.open++, t.quoteStatus === "accepted" && e.accepted++, t.quoteStatus === "rejected" && e.rejected++, t.quoteStatus === "converted" && e.converted++;
			return e;
		}), l = j(() => {
			switch (o.value) {
				case "open": return r.quotes.filter(s);
				case "accepted": return r.quotes.filter((e) => e.quoteStatus === "accepted");
				case "rejected": return r.quotes.filter((e) => e.quoteStatus === "rejected");
				case "converted": return r.quotes.filter((e) => e.quoteStatus === "converted");
				default: return r.quotes;
			}
		}), d = (e) => e.status === "committed" && (e.quoteStatus === "open" || e.quoteStatus === "expired" || e.quoteStatus === "accepted"), f = {
			draft: gl,
			open: Pl,
			expired: Kl,
			accepted: Ol,
			rejected: Sl,
			converted: Tf,
			superseded: jf
		}, m = (e) => e ? f[e] ?? gl : gl, h = (e) => e ? k("rechnungswerk", Vu[e] ?? e) : "";
		function g(e) {
			return e ? (e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e)).toLocaleDateString() : "—";
		}
		Ut(() => {
			r.fetchAll().catch((e) => {
				i.value = e.message ?? k("rechnungswerk", "Laden fehlgeschlagen");
			});
		});
		function _() {
			t.push({ name: "quote-new" });
		}
		function v(e) {
			t.push({
				name: "quote-detail",
				params: { id: String(e) }
			});
		}
		function y(e) {
			Yh(e);
		}
		async function ee(e) {
			i.value = "";
			try {
				let n = await r.convert(e);
				t.push({
					name: "invoice-detail",
					params: { id: String(n.id) }
				});
			} catch (e) {
				i.value = e.message ?? k("rechnungswerk", "Übernahme fehlgeschlagen");
			}
		}
		return (e, t) => (Y(), H("div", A1, [
			n("div", j1, [n("h2", null, G(U(k)("rechnungswerk", "Angebote")), 1), L(U(B), {
				variant: "primary",
				onClick: _
			}, {
				icon: N(() => [L(Qc, { size: 20 })]),
				default: N(() => [V(" " + G(U(k)("rechnungswerk", "Neues Angebot")), 1)]),
				_: 1
			})]),
			i.value ? (Y(), R(U(Q), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : J("", !0),
			!U(r).loading && U(r).quotes.length === 0 ? (Y(), R(U(_e), {
				key: 1,
				name: U(k)("rechnungswerk", "Noch keine Angebote"),
				description: U(k)("rechnungswerk", "Lege dein erstes Angebot an.")
			}, {
				icon: N(() => [L(eo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : U(r).quotes.length > 0 ? (Y(), H("div", M1, [n("div", N1, [(Y(), H(F, null, u(a, (e) => n("button", {
				key: e.key,
				class: q(["rw-chip", { "rw-chip--active": o.value === e.key }]),
				onClick: (t) => o.value = e.key
			}, [V(G(U(k)("rechnungswerk", e.label)) + " ", 1), n("span", F1, G(c.value[e.key]), 1)], 10, P1)), 64))]), n("div", I1, [n("table", L1, [n("thead", null, [n("tr", null, [
				n("th", null, G(U(k)("rechnungswerk", "Status")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Nummer")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Empfänger")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Datum")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Gültig bis")), 1),
				n("th", R1, G(U(k)("rechnungswerk", "Brutto")), 1),
				t[0] ||= n("th", { class: "rw-col-actions" }, null, -1)
			])]), n("tbody", null, [(Y(!0), H(F, null, u(l.value, (e) => (Y(), H("tr", {
				key: e.id,
				class: q(["rw-row-clickable", { "rw-row--overdue": e.quoteStatus === "expired" }]),
				onClick: (t) => v(e.id)
			}, [
				n("td", null, [n("span", B1, [(Y(), R(p(m(e.quoteStatus)), {
					size: 20,
					class: q(["rw-sicon", `rw-qsicon--${e.quoteStatus}`]),
					title: h(e.quoteStatus)
				}, null, 8, ["class", "title"])), n("span", V1, G(h(e.quoteStatus)), 1)])]),
				n("td", H1, G(e.number ?? U(k)("rechnungswerk", "(Entwurf)")), 1),
				n("td", null, G(e.recipientName ?? "—"), 1),
				n("td", null, G(g(e.issueDate ?? e.createdAt)), 1),
				n("td", null, [n("span", { class: q({ "rw-amt-overdue": e.quoteStatus === "expired" }) }, G(g(e.validUntil)), 3)]),
				n("td", U1, G(U($)(e.totalCents)), 1),
				n("td", W1, [n("div", G1, [d(e) ? (Y(), R(U(B), {
					key: 0,
					variant: "tertiary",
					"aria-label": U(k)("rechnungswerk", "In Rechnung übernehmen"),
					title: U(k)("rechnungswerk", "In Rechnung übernehmen"),
					onClick: Fe((t) => ee(e.id), ["stop"])
				}, {
					icon: N(() => [L(Tf, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])) : J("", !0), e.status === "draft" ? J("", !0) : (Y(), R(U(B), {
					key: 1,
					variant: "tertiary",
					"aria-label": U(k)("rechnungswerk", "PDF herunterladen"),
					title: U(k)("rechnungswerk", "PDF herunterladen"),
					onClick: Fe((t) => y(e.id), ["stop"])
				}, {
					icon: N(() => [L(il, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				]))])])
			], 10, z1))), 128))])])])])) : J("", !0)
		]));
	}
}), [["__scopeId", "data-v-c26e3d67"]]), q1 = {
	name: "ChevronLeftIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, J1 = ["aria-hidden", "aria-label"], Y1 = [
	"fill",
	"width",
	"height"
], X1 = { key: 0 };
function Z1(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-left-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", X1, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" }, null, -1)], 8, Y1))], 16, J1);
}
var Q1 = /*#__PURE__*/ Z(q1, [["render", Z1]]), $1 = {
	name: "ChevronRightIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, e0 = ["aria-hidden", "aria-label"], t0 = [
	"fill",
	"width",
	"height"
], n0 = { key: 0 };
function r0(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", n0, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" }, null, -1)], 8, t0))], 16, e0);
}
var i0 = /*#__PURE__*/ Z($1, [["render", r0]]), a0 = {
	name: "FileDelimitedIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, o0 = ["aria-hidden", "aria-label"], s0 = [
	"fill",
	"width",
	"height"
], c0 = { key: 0 };
function l0(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-delimited-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", c0, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2M15 16L13 20H10L12 16H9V11H15V16M13 9V3.5L18.5 9H13Z" }, null, -1)], 8, s0))], 16, o0);
}
var u0 = /*#__PURE__*/ Z(a0, [["render", l0]]), d0 = {
	name: "FilePdfBoxIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, f0 = ["aria-hidden", "aria-label"], p0 = [
	"fill",
	"width",
	"height"
], m0 = { key: 0 };
function h0(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-pdf-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", m0, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z" }, null, -1)], 8, p0))], 16, f0);
}
var g0 = /*#__PURE__*/ Z(d0, [["render", h0]]), _0 = (e) => "?" + new URLSearchParams({
	from: e.from,
	to: e.to,
	basis: e.basis
}).toString(), v0 = (e) => Ks("/reports" + _0(e)), y0 = (e, t) => {
	let n = document.createElement("a");
	n.href = Ws(`/reports/${e}`) + _0(t), n.download = "", n.rel = "noopener", n.style.display = "none", document.body.appendChild(n), n.click(), n.remove();
};
// src/utils/reportPeriod.ts
function b0(e) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${String(e.getFullYear()).padStart(4, "0")}-${t}-${n}`;
}
function x0(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r, 12);
}
function S0(e, t) {
	let n = t.getFullYear(), r = t.getMonth();
	switch (e) {
		case "year": return {
			from: b0(new Date(n, 0, 1, 12)),
			to: b0(new Date(n, 11, 31, 12))
		};
		case "quarter": {
			let e = r - r % 3;
			return {
				from: b0(new Date(n, e, 1, 12)),
				to: b0(new Date(n, e + 3, 0, 12))
			};
		}
		case "month": return {
			from: b0(new Date(n, r, 1, 12)),
			to: b0(new Date(n, r + 1, 0, 12))
		};
		case "week": {
			let e = (t.getDay() + 6) % 7, i = new Date(n, r, t.getDate() - e, 12), a = new Date(i.getFullYear(), i.getMonth(), i.getDate() + 6, 12);
			return {
				from: b0(i),
				to: b0(a)
			};
		}
	}
}
function C0(e, t, n) {
	let r = x0(t.from);
	switch (e) {
		case "year": return S0(e, new Date(r.getFullYear() + n, 0, 1, 12));
		case "quarter": return S0(e, new Date(r.getFullYear(), r.getMonth() + 3 * n, 1, 12));
		case "month": return S0(e, new Date(r.getFullYear(), r.getMonth() + n, 1, 12));
		case "week": return S0(e, new Date(r.getFullYear(), r.getMonth(), r.getDate() + 7 * n, 12));
	}
}
function w0(e) {
	let t = new Date(e.getFullYear(), e.getMonth(), e.getDate() + 3 - (e.getDay() + 6) % 7, 12), n = t.getFullYear(), r = new Date(n, 0, 1, 12), i = Math.round((t.getTime() - r.getTime()) / 864e5);
	return {
		week: Math.floor(i / 7) + 1,
		year: n
	};
}
function T0(e) {
	return Math.floor(e.getMonth() / 3) + 1;
}
// src/views/ReportsView.vue?vue&type=script&setup=true&lang.ts
var E0 = { class: "rw-view" }, D0 = { class: "rw-view__head" }, O0 = { class: "rw-toolbar" }, k0 = ["aria-label"], A0 = ["aria-pressed", "onClick"], j0 = ["aria-label"], M0 = ["aria-pressed", "onClick"], N0 = {
	key: 0,
	class: "rw-toolbar__nav"
}, P0 = ["aria-label"], F0 = ["aria-label"], I0 = {
	key: 1,
	class: "rw-toolbar__nav"
}, L0 = {
	class: "rw-period",
	"aria-live": "polite"
}, R0 = { class: "rw-period__label" }, z0 = { class: "rw-hint" }, B0 = { class: "rw-hint" }, V0 = ["aria-busy"], H0 = { class: "rw-kpi" }, U0 = { class: "rw-kpi__lab" }, W0 = { class: "rw-kpi__num" }, G0 = { class: "rw-kpi" }, K0 = { class: "rw-kpi__lab" }, q0 = { class: "rw-kpi__num" }, J0 = { class: "rw-kpi" }, Y0 = { class: "rw-kpi__lab" }, X0 = { class: "rw-kpi__num" }, Z0 = { class: "rw-kpi" }, Q0 = { class: "rw-kpi__lab" }, $0 = { class: "rw-kpi__num" }, ev = ["aria-busy"], tv = { class: "rw-section" }, nv = { class: "rw-table-wrap" }, rv = { class: "rw-table" }, iv = { class: "num" }, av = { class: "num" }, ov = { class: "num" }, sv = { class: "num" }, cv = { class: "num" }, lv = { class: "num" }, uv = { class: "rw-report-sum" }, dv = { class: "num" }, fv = { class: "num" }, pv = { class: "num" }, mv = {
	key: 0,
	class: "rw-section"
}, hv = { class: "rw-table-wrap" }, gv = { class: "rw-table" }, _v = { class: "num" }, vv = { class: "num" }, yv = { class: "num" }, bv = { class: "num" }, xv = { class: "num" }, Sv = { class: "num" }, Cv = { class: "num" }, wv = { class: "num" }, Tv = { class: "rw-section" }, Ev = { class: "rw-table-wrap" }, Dv = { class: "rw-table" }, Ov = { class: "num" }, kv = { class: "num" }, Av = { class: "num" }, jv = ["onClick"], Mv = {
	key: 0,
	class: "rw-pill"
}, Nv = {
	key: 1,
	class: "rw-pill"
}, Pv = {
	key: 0,
	class: "rw-subline"
}, Fv = { class: "num" }, Iv = { class: "num" }, Lv = { class: "num" }, Rv = /* @__PURE__ */ W({
	__name: "ReportsView",
	setup(e) {
		let t = [
			{
				key: "year",
				label: "Jahr"
			},
			{
				key: "quarter",
				label: "Quartal"
			},
			{
				key: "month",
				label: "Monat"
			},
			{
				key: "week",
				label: "Woche"
			},
			{
				key: "custom",
				label: "Zeitraum"
			}
		], r = [{
			key: "issue",
			label: "Nach Rechnungsdatum"
		}, {
			key: "payment",
			label: "Nach Zahlungseingang"
		}], i = ti(), a = Zu(), o = T(/* @__PURE__ */ new Date()), s = T("year"), c = T("issue"), l = T(S0("year", o.value)), d = T(l.value.from), p = T(l.value.to), m = T(null), h = T(!1), g = T(""), _ = j(() => s.value === "custom" ? !d.value || !p.value || d.value > p.value ? null : {
			from: d.value,
			to: p.value,
			basis: c.value
		} : {
			...l.value,
			basis: c.value
		}), v = j(() => s.value === "custom" && !!d.value && !!p.value && d.value > p.value), y = j(() => _.value !== null && !!m.value && m.value.rows.length > 0);
		function ee(e) {
			e === "custom" ? s.value !== "custom" && (d.value = l.value.from, p.value = l.value.to) : l.value = S0(e, o.value), s.value = e;
		}
		function b(e) {
			s.value !== "custom" && (l.value = C0(s.value, l.value, e));
		}
		let x = j(() => s.value === "custom" || l.value.from === S0(s.value, o.value).from), S = (e) => x0(e).toLocaleDateString();
		function te(e) {
			return x0(`${e}-01`).toLocaleDateString(void 0, {
				month: "long",
				year: "numeric"
			});
		}
		let ne = j(() => {
			let e = x0(l.value.from);
			switch (s.value) {
				case "year": return String(e.getFullYear());
				case "quarter": return k("rechnungswerk", "{quarter}. Quartal {year}", {
					quarter: String(T0(e)),
					year: String(e.getFullYear())
				});
				case "month": return te(l.value.from.slice(0, 7));
				case "week": {
					let { week: t, year: n } = w0(e);
					return k("rechnungswerk", "KW {week}/{year}", {
						week: String(t),
						year: String(n)
					});
				}
				default: return "";
			}
		}), C = j(() => `${S(l.value.from)} – ${S(l.value.to)}`), ie = j(() => c.value === "payment" ? k("rechnungswerk", "Was im Zeitraum bezahlt wurde (Ist-Versteuerung, EÜR).") : k("rechnungswerk", "Was im Zeitraum in Rechnung gestellt wurde, Stornos abgezogen.")), E = j(() => c.value === "payment" ? k("rechnungswerk", "In diesem Zeitraum ist keine Rechnung als bezahlt markiert.") : k("rechnungswerk", "In diesem Zeitraum wurde keine Rechnung festgeschrieben.")), D = 0;
		async function ae() {
			let e = _.value;
			if (e === null) return;
			let t = ++D;
			h.value = !0, g.value = "";
			try {
				let n = await v0(e);
				t === D && (m.value = n);
			} catch (e) {
				t === D && (m.value = null, g.value = e.message ?? k("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				t === D && (h.value = !1);
			}
		}
		Ut(async () => {
			try {
				await a.fetch();
			} catch {}
			let e = a.settings?.today;
			e && (o.value = x0(e), s.value !== "custom" && (l.value = S0(s.value, o.value))), w(_, ae), await ae();
		});
		function oe(e) {
			_.value !== null && y0(e, _.value);
		}
		function se(e) {
			i.push({
				name: "invoice-detail",
				params: { id: String(e) }
			});
		}
		return (e, i) => (Y(), H("div", E0, [
			n("div", D0, [n("h2", null, G(U(k)("rechnungswerk", "Auswertung")), 1), L(U(de), {
				menuName: U(k)("rechnungswerk", "Exportieren"),
				disabled: !y.value
			}, {
				icon: N(() => [L(il, { size: 20 })]),
				default: N(() => [L(U(re), {
					closeAfterClick: !0,
					onClick: i[0] ||= (e) => oe("csv")
				}, {
					icon: N(() => [L(u0, { size: 20 })]),
					default: N(() => [V(" " + G(U(k)("rechnungswerk", "Als CSV")), 1)]),
					_: 1
				}), L(U(re), {
					closeAfterClick: !0,
					onClick: i[1] ||= (e) => oe("pdf")
				}, {
					icon: N(() => [L(g0, { size: 20 })]),
					default: N(() => [V(" " + G(U(k)("rechnungswerk", "Als PDF")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, ["menuName", "disabled"])]),
			n("div", O0, [
				n("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": U(k)("rechnungswerk", "Zeitraum")
				}, [(Y(), H(F, null, u(t, (e) => n("button", {
					key: e.key,
					type: "button",
					class: q(["rw-seg__btn", { active: s.value === e.key }]),
					"aria-pressed": s.value === e.key,
					onClick: (t) => ee(e.key)
				}, G(U(k)("rechnungswerk", e.label)), 11, A0)), 64))], 8, k0),
				n("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": U(k)("rechnungswerk", "Grundlage")
				}, [(Y(), H(F, null, u(r, (e) => n("button", {
					key: e.key,
					type: "button",
					class: q(["rw-seg__btn", { active: c.value === e.key }]),
					"aria-pressed": c.value === e.key,
					onClick: (t) => c.value = e.key
				}, G(U(k)("rechnungswerk", e.label)), 11, M0)), 64))], 8, j0),
				s.value === "custom" ? (Y(), H("div", N0, [
					X(n("input", {
						"onUpdate:modelValue": i[2] ||= (e) => d.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": U(k)("rechnungswerk", "Von")
					}, null, 8, P0), [[O, d.value]]),
					i[7] ||= n("span", null, "–", -1),
					X(n("input", {
						"onUpdate:modelValue": i[3] ||= (e) => p.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": U(k)("rechnungswerk", "Bis")
					}, null, 8, F0), [[O, p.value]])
				])) : (Y(), H("div", I0, [
					L(U(B), {
						variant: "tertiary",
						"aria-label": U(k)("rechnungswerk", "Vorheriger Zeitraum"),
						title: U(k)("rechnungswerk", "Vorheriger Zeitraum"),
						onClick: i[4] ||= (e) => b(-1)
					}, {
						icon: N(() => [L(Q1, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					n("div", L0, [n("span", R0, G(ne.value), 1), n("span", z0, G(C.value), 1)]),
					L(U(B), {
						variant: "tertiary",
						"aria-label": U(k)("rechnungswerk", "Nächster Zeitraum"),
						title: U(k)("rechnungswerk", "Nächster Zeitraum"),
						onClick: i[5] ||= (e) => b(1)
					}, {
						icon: N(() => [L(i0, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					x.value ? J("", !0) : (Y(), R(U(B), {
						key: 0,
						variant: "tertiary",
						onClick: i[6] ||= (e) => ee(s.value)
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Heute")), 1)]),
						_: 1
					}))
				]))
			]),
			n("p", B0, G(ie.value), 1),
			c.value === "payment" ? (Y(), R(U(Q), {
				key: 0,
				type: "info",
				text: U(k)("rechnungswerk", "Hier zählen nur Rechnungen, die als bezahlt markiert sind. Ohne gepflegtes Zahldatum fehlt eine Rechnung in dieser Ansicht.")
			}, null, 8, ["text"])) : J("", !0),
			v.value ? (Y(), R(U(Q), {
				key: 1,
				type: "warning",
				text: U(k)("rechnungswerk", "Der Beginn des Zeitraums liegt nach seinem Ende.")
			}, null, 8, ["text"])) : J("", !0),
			g.value ? (Y(), R(U(Q), {
				key: 2,
				type: "error",
				text: g.value
			}, null, 8, ["text"])) : J("", !0),
			h.value && !m.value ? (Y(), R(U(f), {
				key: 3,
				size: 44,
				class: "rw-report-loading"
			})) : J("", !0),
			m.value ? (Y(), H(F, { key: 4 }, [n("div", {
				class: q(["rw-kpis", { "rw-report--stale": h.value || v.value }]),
				"aria-busy": h.value
			}, [
				n("div", H0, [n("div", U0, G(U(k)("rechnungswerk", "Netto")), 1), n("div", W0, G(U($)(m.value.totals.netCents)), 1)]),
				n("div", G0, [n("div", K0, G(U(k)("rechnungswerk", "USt")), 1), n("div", q0, G(U($)(m.value.totals.taxCents)), 1)]),
				n("div", J0, [n("div", Y0, G(U(k)("rechnungswerk", "Brutto")), 1), n("div", X0, G(U($)(m.value.totals.grossCents)), 1)]),
				n("div", Z0, [n("div", Q0, G(U(k)("rechnungswerk", "Belege")), 1), n("div", $0, G(m.value.totals.count), 1)])
			], 10, V0), m.value.rows.length === 0 ? (Y(), R(U(_e), {
				key: 0,
				name: U(k)("rechnungswerk", "Keine Belege im Zeitraum."),
				description: E.value
			}, {
				icon: N(() => [L(jo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : (Y(), H("div", {
				key: 1,
				class: q({ "rw-report--stale": h.value || v.value }),
				"aria-busy": h.value
			}, [
				n("section", tv, [n("h3", null, G(U(k)("rechnungswerk", "Nach Steuersatz")), 1), n("div", nv, [n("table", rv, [n("thead", null, [n("tr", null, [
					n("th", null, G(U(k)("rechnungswerk", "Steuerfall")), 1),
					n("th", iv, G(U(k)("rechnungswerk", "Netto")), 1),
					n("th", av, G(U(k)("rechnungswerk", "USt")), 1),
					n("th", ov, G(U(k)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(Y(!0), H(F, null, u(m.value.taxGroups, (e) => (Y(), H("tr", { key: `${e.category}:${e.rateBp}` }, [
					n("td", null, G(e.label), 1),
					n("td", sv, G(U($)(e.netCents)), 1),
					n("td", cv, G(U($)(e.taxCents)), 1),
					n("td", lv, G(U($)(e.netCents + e.taxCents)), 1)
				]))), 128)), n("tr", uv, [
					n("td", null, G(U(k)("rechnungswerk", "Summe")), 1),
					n("td", dv, G(U($)(m.value.totals.netCents)), 1),
					n("td", fv, G(U($)(m.value.totals.taxCents)), 1),
					n("td", pv, G(U($)(m.value.totals.grossCents)), 1)
				])])])])]),
				m.value.months.length > 1 ? (Y(), H("section", mv, [n("h3", null, G(U(k)("rechnungswerk", "Nach Monat")), 1), n("div", hv, [n("table", gv, [n("thead", null, [n("tr", null, [
					n("th", null, G(U(k)("rechnungswerk", "Monat")), 1),
					n("th", _v, G(U(k)("rechnungswerk", "Belege")), 1),
					n("th", vv, G(U(k)("rechnungswerk", "Netto")), 1),
					n("th", yv, G(U(k)("rechnungswerk", "USt")), 1),
					n("th", bv, G(U(k)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(Y(!0), H(F, null, u(m.value.months, (e) => (Y(), H("tr", { key: e.month }, [
					n("td", null, G(te(e.month)), 1),
					n("td", xv, G(e.count), 1),
					n("td", Sv, G(U($)(e.netCents)), 1),
					n("td", Cv, G(U($)(e.taxCents)), 1),
					n("td", wv, G(U($)(e.grossCents)), 1)
				]))), 128))])])])])) : J("", !0),
				n("section", Tv, [n("h3", null, G(U(k)("rechnungswerk", "Belege")), 1), n("div", Ev, [n("table", Dv, [n("thead", null, [n("tr", null, [
					n("th", null, G(c.value === "payment" ? U(k)("rechnungswerk", "Zahldatum") : U(k)("rechnungswerk", "Rechnungsdatum")), 1),
					n("th", null, G(U(k)("rechnungswerk", "Nummer")), 1),
					n("th", null, G(U(k)("rechnungswerk", "Empfänger")), 1),
					n("th", Ov, G(U(k)("rechnungswerk", "Netto")), 1),
					n("th", kv, G(U(k)("rechnungswerk", "USt")), 1),
					n("th", Av, G(U(k)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(Y(!0), H(F, null, u(m.value.rows, (e) => (Y(), H("tr", {
					key: e.id,
					class: "rw-row-clickable",
					onClick: (t) => se(e.id)
				}, [
					n("td", null, G(S(e.date)), 1),
					n("td", null, [V(G(e.number) + " ", 1), e.invoiceType === "cancellation" ? (Y(), H("span", Mv, G(U(k)("rechnungswerk", "Storno")), 1)) : e.status === "cancelled" ? (Y(), H("span", Nv, G(U(k)("rechnungswerk", "Storniert")), 1)) : J("", !0)]),
					n("td", null, [V(G(e.recipientName ?? "—") + " ", 1), e.taxLabel ? (Y(), H("div", Pv, G(e.taxLabel), 1)) : J("", !0)]),
					n("td", Fv, G(U($)(e.netCents)), 1),
					n("td", Iv, G(U($)(e.taxCents)), 1),
					n("td", Lv, G(U($)(e.grossCents)), 1)
				], 8, jv))), 128))])])])])
			], 10, ev))], 64)) : J("", !0)
		]));
	}
}), zv = { class: "product-modal" }, Bv = { class: "field" }, Vv = { class: "field" }, Hv = { class: "field-row" }, Uv = { class: "field" }, Wv = ["value"], Gv = { class: "field" }, Kv = { class: "field" }, qv = ["value"], Jv = { class: "field" }, Yv = ["placeholder"], Xv = { class: "hint" }, Zv = { class: "actions" }, Qv = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "ProductEditModal",
	props: {
		open: { type: Boolean },
		product: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = Zu(), i = e, a = t, o = T(null), s = Ct({
			name: "",
			description: "",
			defaultUnitCode: "C62",
			defaultUnitLabel: "",
			defaultTaxRateBp: 1900
		}), c = T("0,00");
		function l() {
			td(c.value) !== null && (c.value = id(ad(c.value)));
		}
		let d = j(() => i.product ? k("rechnungswerk", "Produkt bearbeiten") : k("rechnungswerk", "Produkt anlegen")), f = j(() => s.name.trim() !== "");
		w(() => i.open, (e) => {
			if (!e) return;
			let t = i.product;
			s.name = t?.name ?? "", s.description = t?.description ?? "", s.defaultUnitCode = t?.defaultUnitCode ?? "C62", s.defaultUnitLabel = t?.defaultUnitLabel ?? "", s.defaultTaxRateBp = t?.defaultTaxRateBp ?? 1900, c.value = id(t?.defaultPriceE4 ?? 0), mt(() => o.value?.focus());
		}, { immediate: !0 });
		function p() {
			f.value && a("save", {
				name: s.name.trim(),
				description: s.description.trim() === "" ? null : s.description.trim(),
				defaultUnitCode: s.defaultUnitCode,
				defaultUnitLabel: s.defaultUnitLabel.trim() === "" ? null : s.defaultUnitLabel.trim(),
				defaultPriceInput: c.value,
				defaultTaxRateBp: s.defaultTaxRateBp
			});
		}
		return (t, i) => e.open ? (Y(), R(U(Ht), {
			key: 0,
			name: d.value,
			onKeydown: i[7] ||= E((e) => U(tc)(e, () => t.$emit("close")), ["esc"]),
			onClose: i[8] ||= (e) => t.$emit("close")
		}, {
			default: N(() => [n("div", zv, [
				n("h2", null, G(d.value), 1),
				n("label", Bv, [n("span", null, G(U(k)("rechnungswerk", "Name")) + " *", 1), X(n("input", {
					ref_key: "nameInput",
					ref: o,
					"onUpdate:modelValue": i[0] ||= (e) => s.name = e,
					class: "input",
					type: "text"
				}, null, 512), [[O, s.name]])]),
				n("label", Vv, [n("span", null, G(U(k)("rechnungswerk", "Beschreibung")), 1), X(n("textarea", {
					"onUpdate:modelValue": i[1] ||= (e) => s.description = e,
					class: "input",
					rows: "2"
				}, null, 512), [[O, s.description]])]),
				n("div", Hv, [
					n("label", Uv, [n("span", null, G(U(k)("rechnungswerk", "Einheit")), 1), X(n("select", {
						"onUpdate:modelValue": i[2] ||= (e) => s.defaultUnitCode = e,
						class: "input"
					}, [(Y(!0), H(F, null, u(U(Nu), (e) => (Y(), H("option", {
						key: e,
						value: e
					}, G(U(k)("rechnungswerk", U(Pu)[e])), 9, Wv))), 128))], 512), [[S, s.defaultUnitCode]])]),
					n("label", Gv, [n("span", null, G(U(k)("rechnungswerk", "Standard-Preis (€)")), 1), X(n("input", {
						"onUpdate:modelValue": i[3] ||= (e) => c.value = e,
						class: "input",
						type: "text",
						inputmode: "decimal",
						onBlur: l
					}, null, 544), [[O, c.value]])]),
					n("label", Kv, [n("span", null, G(U(k)("rechnungswerk", "USt-Satz")), 1), X(n("select", {
						"onUpdate:modelValue": i[4] ||= (e) => s.defaultTaxRateBp = e,
						class: "input"
					}, [(Y(!0), H(F, null, u(U(r).rateOptions(s.defaultTaxRateBp), (e) => (Y(), H("option", {
						key: e.rateBp,
						value: e.rateBp
					}, G(U(sd)(e.rateBp)), 9, qv))), 128))], 512), [[
						S,
						s.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])
				]),
				n("label", Jv, [
					n("span", null, G(U(k)("rechnungswerk", "Eigene Einheit (optional)")), 1),
					X(n("input", {
						"onUpdate:modelValue": i[5] ||= (e) => s.defaultUnitLabel = e,
						class: "input",
						type: "text",
						maxlength: "64",
						placeholder: U(k)("rechnungswerk", "z. B. Personen, Sitzung")
					}, null, 8, Yv), [[O, s.defaultUnitLabel]]),
					n("span", Xv, G(U(k)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF. In der E-Rechnung wird die Einheit generisch (Stück) abgebildet, damit sie gültig bleibt.")), 1)
				]),
				n("div", Zv, [L(U(B), { onClick: i[6] ||= (e) => t.$emit("close") }, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(U(B), {
					variant: "primary",
					disabled: e.saving || !f.value,
					onClick: p
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : J("", !0);
	}
}), [["__scopeId", "data-v-03ba6684"]]), $v = { class: "rw-view" }, ey = { class: "rw-view__head" }, ty = {
	key: 2,
	class: "rw-table-wrap"
}, ny = { class: "rw-table" }, ry = { class: "num" }, iy = { class: "num" }, ay = ["onClick"], oy = {
	key: 0,
	class: "rw-muted"
}, sy = { class: "num" }, cy = { class: "num" }, ly = { class: "rw-col-actions" }, uy = { class: "rw-actions" }, dy = /* @__PURE__ */ W({
	__name: "ProductsView",
	setup(e) {
		let t = ng(), r = T(!1), i = T(null), a = T(null), o = T(""), s = (e) => Pu[e] ?? e;
		function c(e, t) {
			let n = e.message ?? t;
			o.value = n, console.error("[rechnungswerk] products:", e);
		}
		Ut(() => {
			t.fetchAll().catch((e) => c(e, k("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function l() {
			i.value = null, r.value = !0;
		}
		function d(e) {
			i.value = e, r.value = !0;
		}
		async function f(e) {
			o.value = "";
			try {
				i.value ? await t.update(i.value.id, e) : await t.create(e), r.value = !1;
			} catch (e) {
				c(e, k("rechnungswerk", "Speichern fehlgeschlagen"));
			}
		}
		function p(e) {
			a.value = e;
		}
		async function m() {
			let e = a.value;
			if (a.value = null, e) {
				o.value = "";
				try {
					await t.remove(e.id);
				} catch (e) {
					c(e, k("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, c) => (Y(), H("div", $v, [
			n("div", ey, [n("h2", null, G(U(k)("rechnungswerk", "Produkte")), 1), L(U(B), {
				variant: "primary",
				onClick: l
			}, {
				icon: N(() => [L(Qc, { size: 20 })]),
				default: N(() => [V(" " + G(U(k)("rechnungswerk", "Produkt anlegen")), 1)]),
				_: 1
			})]),
			o.value ? (Y(), R(U(Q), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : J("", !0),
			!U(t).loading && U(t).products.length === 0 ? (Y(), R(U(_e), {
				key: 1,
				name: U(k)("rechnungswerk", "Noch keine Produkte"),
				description: U(k)("rechnungswerk", "Pflege wiederkehrende Leistungen, um sie schnell in Rechnungen zu übernehmen.")
			}, {
				icon: N(() => [L(po, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : U(t).products.length > 0 ? (Y(), H("div", ty, [n("table", ny, [n("thead", null, [n("tr", null, [
				n("th", null, G(U(k)("rechnungswerk", "Name")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Einheit")), 1),
				n("th", ry, G(U(k)("rechnungswerk", "Preis")), 1),
				n("th", iy, G(U(k)("rechnungswerk", "USt")), 1),
				c[2] ||= n("th", { class: "num" }, null, -1)
			])]), n("tbody", null, [(Y(!0), H(F, null, u(U(t).products, (e) => (Y(), H("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => d(e)
			}, [
				n("td", null, [V(G(e.name) + " ", 1), e.description ? (Y(), H("div", oy, G(e.description), 1)) : J("", !0)]),
				n("td", null, G(e.defaultUnitLabel || U(k)("rechnungswerk", s(e.defaultUnitCode))), 1),
				n("td", sy, G(U(od)(e.defaultPriceE4)), 1),
				n("td", cy, G(U(sd)(e.defaultTaxRateBp)), 1),
				n("td", ly, [n("div", uy, [L(U(B), {
					variant: "tertiary",
					"aria-label": U(k)("rechnungswerk", "Löschen"),
					title: U(k)("rechnungswerk", "Löschen"),
					onClick: Fe((t) => p(e), ["stop"])
				}, {
					icon: N(() => [L(ef, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, ay))), 128))])])])) : J("", !0),
			L(Qv, {
				open: r.value,
				product: i.value,
				saving: U(t).loading,
				onClose: c[0] ||= (e) => r.value = !1,
				onSave: f
			}, null, 8, [
				"open",
				"product",
				"saving"
			]),
			L(Jp, {
				open: a.value !== null,
				name: U(k)("rechnungswerk", "Produkt löschen"),
				message: a.value ? U(k)("rechnungswerk", "„{name}“ wirklich löschen?", { name: a.value.name }) : "",
				confirmLabel: U(k)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: c[1] ||= (e) => a.value = null,
				onConfirm: m
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), fy = {
	name: "StarOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, py = ["aria-hidden", "aria-label"], my = [
	"fill",
	"width",
	"height"
], hy = { key: 0 };
function gy(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon star-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", hy, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z" }, null, -1)], 8, my))], 16, py);
}
var _y = /*#__PURE__*/ Z(fy, [["render", gy]]), vy = { class: "snippet-modal" }, yy = { class: "field" }, by = ["placeholder"], xy = { class: "field-row" }, Sy = { class: "field" }, Cy = ["value"], wy = { class: "field" }, Ty = ["value"], Ey = { class: "field" }, Dy = { class: "hint" }, Oy = { class: "actions" }, ky = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "TextSnippetEditModal",
	props: {
		open: { type: Boolean },
		snippet: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = ["invoice", "quote"], i = ["opening", "closing"], a = e, o = t, s = T(null), c = Ct({
			label: "",
			docType: "invoice",
			slot: "opening",
			content: "",
			isDefault: !1
		}), l = j(() => a.snippet ? k("rechnungswerk", "Textbaustein bearbeiten") : k("rechnungswerk", "Textbaustein anlegen")), d = j(() => c.label.trim() !== "");
		w(() => a.open, (e) => {
			if (!e) return;
			let t = a.snippet;
			c.label = t?.label ?? "", c.docType = t?.docType ?? "invoice", c.slot = t?.slot ?? "opening", c.content = t?.content ?? "", c.isDefault = t?.isDefault ?? !1, mt(() => s.value?.focus());
		}, { immediate: !0 });
		function f() {
			d.value && o("save", {
				label: c.label.trim(),
				docType: c.docType,
				slot: c.slot,
				content: c.content.trim() === "" ? null : c.content,
				isDefault: c.isDefault
			});
		}
		return (t, a) => e.open ? (Y(), R(U(Ht), {
			key: 0,
			name: l.value,
			onKeydown: a[6] ||= E((e) => U(tc)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[7] ||= (e) => t.$emit("close")
		}, {
			default: N(() => [n("div", vy, [
				n("h2", null, G(l.value), 1),
				n("label", yy, [n("span", null, G(U(k)("rechnungswerk", "Name")) + " *", 1), X(n("input", {
					ref_key: "nameInput",
					ref: s,
					"onUpdate:modelValue": a[0] ||= (e) => c.label = e,
					class: "input",
					type: "text",
					placeholder: U(k)("rechnungswerk", "z. B. Neukunde, Mahnfreundlich")
				}, null, 8, by), [[O, c.label]])]),
				n("div", xy, [n("label", Sy, [n("span", null, G(U(k)("rechnungswerk", "Dokument")), 1), X(n("select", {
					"onUpdate:modelValue": a[1] ||= (e) => c.docType = e,
					class: "input"
				}, [(Y(), H(F, null, u(r, (e) => n("option", {
					key: e,
					value: e
				}, G(U(k)("rechnungswerk", U(Lu)[e])), 9, Cy)), 64))], 512), [[S, c.docType]])]), n("label", wy, [n("span", null, G(U(k)("rechnungswerk", "Textbereich")), 1), X(n("select", {
					"onUpdate:modelValue": a[2] ||= (e) => c.slot = e,
					class: "input"
				}, [(Y(), H(F, null, u(i, (e) => n("option", {
					key: e,
					value: e
				}, G(U(k)("rechnungswerk", U(Ru)[e])), 9, Ty)), 64))], 512), [[S, c.slot]])])]),
				n("label", Ey, [n("span", null, G(U(k)("rechnungswerk", "Text")), 1), X(n("textarea", {
					"onUpdate:modelValue": a[3] ||= (e) => c.content = e,
					class: "input",
					rows: "6"
				}, null, 512), [[O, c.content]])]),
				L(U(Tt), {
					modelValue: c.isDefault,
					"onUpdate:modelValue": a[4] ||= (e) => c.isDefault = e
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Als Standard für neue Dokumente verwenden")), 1)]),
					_: 1
				}, 8, ["modelValue"]),
				n("p", Dy, G(U(k)("rechnungswerk", "Der Standard-Baustein füllt neue Dokumente dieses Typs automatisch vor. Je Dokument und Textbereich gibt es genau einen Standard.")), 1),
				n("div", Oy, [L(U(B), { onClick: a[5] ||= (e) => t.$emit("close") }, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(U(B), {
					variant: "primary",
					disabled: e.saving || !d.value,
					onClick: f
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : J("", !0);
	}
}), [["__scopeId", "data-v-b60fbea6"]]), Ay = { class: "rw-view" }, jy = { class: "rw-view__head" }, My = { class: "rw-muted rw-intro" }, Ny = {
	key: 2,
	class: "rw-snippet-groups"
}, Py = { class: "rw-snippet-group__head" }, Fy = { class: "rw-table-wrap" }, Iy = { class: "rw-table" }, Ly = ["onClick"], Ry = {
	key: 0,
	class: "rw-muted rw-snippet-content"
}, zy = { class: "rw-snippet-actions" }, By = { class: "rw-actions" }, Vy = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "TextSnippetsView",
	setup(e) {
		let t = cg(), r = ["invoice", "quote"], i = ["opening", "closing"], a = j(() => {
			let e = [];
			for (let n of r) for (let r of i) {
				let i = t.snippets.filter((e) => e.docType === n && e.slot === r).sort((e, t) => Number(t.isDefault) - Number(e.isDefault) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
				i.length > 0 && e.push({
					key: `${n}-${r}`,
					docType: n,
					slot: r,
					items: i
				});
			}
			return e;
		}), o = T(!1), s = T(null), c = T(null), l = T("");
		function d(e, t) {
			let n = e.message ?? t;
			l.value = n, console.error("[rechnungswerk] text-snippets:", e);
		}
		Ut(() => {
			t.fetchAll().catch((e) => d(e, k("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function f() {
			s.value = null, o.value = !0;
		}
		function p(e) {
			s.value = e, o.value = !0;
		}
		async function m(e) {
			if (!e.isDefault) {
				l.value = "";
				try {
					await t.update(e.id, { isDefault: !0 });
				} catch (e) {
					d(e, k("rechnungswerk", "Speichern fehlgeschlagen"));
				}
			}
		}
		async function h(e) {
			l.value = "";
			try {
				s.value ? await t.update(s.value.id, e) : await t.create(e), o.value = !1;
			} catch (e) {
				d(e, k("rechnungswerk", "Speichern fehlgeschlagen"));
			}
		}
		function g(e) {
			c.value = e;
		}
		async function _() {
			let e = c.value;
			if (c.value = null, e) {
				l.value = "";
				try {
					await t.remove(e.id);
				} catch (e) {
					d(e, k("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, r) => (Y(), H("div", Ay, [
			n("div", jy, [n("h2", null, G(U(k)("rechnungswerk", "Textbausteine")), 1), L(U(B), {
				variant: "primary",
				onClick: f
			}, {
				icon: N(() => [L(Qc, { size: 20 })]),
				default: N(() => [V(" " + G(U(k)("rechnungswerk", "Textbaustein anlegen")), 1)]),
				_: 1
			})]),
			n("p", My, G(U(k)("rechnungswerk", "Pflege wiederverwendbare Anrede-/Einleitungs- und Schlusstexte – getrennt für Rechnungen und Angebote. Beim Anlegen eines Dokuments füllt der jeweilige Standard-Baustein die Texte vor; weitere Bausteine lassen sich im Editor per Klick einfügen.")), 1),
			l.value ? (Y(), R(U(Q), {
				key: 0,
				type: "error",
				text: l.value
			}, null, 8, ["text"])) : J("", !0),
			!U(t).loading && U(t).snippets.length === 0 ? (Y(), R(U(_e), {
				key: 1,
				name: U(k)("rechnungswerk", "Noch keine Textbausteine"),
				description: U(k)("rechnungswerk", "Lege wiederkehrende Einleitungs- und Schlusstexte an, um sie schnell in Dokumente zu übernehmen.")
			}, {
				icon: N(() => [L(yo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : U(t).snippets.length > 0 ? (Y(), H("div", Ny, [(Y(!0), H(F, null, u(a.value, (e) => (Y(), H("section", {
				key: e.key,
				class: "rw-snippet-group"
			}, [n("h3", Py, [
				V(G(U(k)("rechnungswerk", U(Lu)[e.docType])) + " ", 1),
				r[2] ||= n("span", { class: "rw-snippet-group__sep" }, "–", -1),
				V(" " + G(U(k)("rechnungswerk", U(Ru)[e.slot])), 1)
			]), n("div", Fy, [n("table", Iy, [n("tbody", null, [(Y(!0), H(F, null, u(e.items, (e) => (Y(), H("tr", {
				key: e.id,
				class: "rw-row-clickable rw-snippet-row",
				onClick: (t) => p(e)
			}, [n("td", null, [n("strong", null, G(e.label), 1), e.content ? (Y(), H("div", Ry, G(e.content), 1)) : J("", !0)]), n("td", zy, [n("div", By, [L(U(B), {
				variant: "tertiary",
				"aria-label": e.isDefault ? U(k)("rechnungswerk", "Standard-Vorlage") : U(k)("rechnungswerk", "Als Standard festlegen"),
				title: e.isDefault ? U(k)("rechnungswerk", "Standard-Vorlage") : U(k)("rechnungswerk", "Als Standard festlegen"),
				onClick: Fe((t) => m(e), ["stop"])
			}, {
				icon: N(() => [e.isDefault ? (Y(), R(Ls, {
					key: 0,
					size: 20,
					class: "rw-star rw-star--active"
				})) : (Y(), R(_y, {
					key: 1,
					size: 20,
					class: "rw-star"
				}))]),
				_: 2
			}, 1032, [
				"aria-label",
				"title",
				"onClick"
			]), L(U(B), {
				variant: "tertiary",
				"aria-label": U(k)("rechnungswerk", "Löschen"),
				title: U(k)("rechnungswerk", "Löschen"),
				onClick: Fe((t) => g(e), ["stop"])
			}, {
				icon: N(() => [L(ef, { size: 20 })]),
				_: 1
			}, 8, [
				"aria-label",
				"title",
				"onClick"
			])])])], 8, Ly))), 128))])])])]))), 128))])) : J("", !0),
			L(ky, {
				open: o.value,
				snippet: s.value,
				saving: U(t).loading,
				onClose: r[0] ||= (e) => o.value = !1,
				onSave: h
			}, null, 8, [
				"open",
				"snippet",
				"saving"
			]),
			L(Jp, {
				open: c.value !== null,
				name: U(k)("rechnungswerk", "Textbaustein löschen"),
				message: c.value ? U(k)("rechnungswerk", "„{name}“ wirklich löschen?", { name: c.value.label }) : "",
				confirmLabel: U(k)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: r[1] ||= (e) => c.value = null,
				onConfirm: _
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-c438c8e2"]]), Hy = {
	name: "AccountArrowRightIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Uy = ["aria-hidden", "aria-label"], Wy = [
	"fill",
	"width",
	"height"
], Gy = { key: 0 };
function Ky(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon account-arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Gy, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14" }, null, -1)], 8, Wy))], 16, Uy);
}
var qy = /*#__PURE__*/ Z(Hy, [["render", Ky]]), Jy = { class: "rw-mandates" }, Yy = {
	key: 1,
	class: "rw-mandates__wrap"
}, Xy = { class: "rw-mandates__table" }, Zy = { class: "rw-mandates__muted" }, Qy = { class: "rw-mandates__iban" }, $y = {
	key: 2,
	class: "rw-mandates__muted"
}, e2 = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "CustomerMandates",
	props: { customerId: {} },
	setup(e) {
		let t = e, r = T([]), i = T(!1), a = T(!1), o = T(""), s = T(null);
		function c(e) {
			return e === "B2B" ? k("rechnungswerk", "Firmenlastschrift") : k("rechnungswerk", "Basislastschrift");
		}
		function l(e) {
			return e === "revoked" ? k("rechnungswerk", "Widerrufen") : e === "expired" ? k("rechnungswerk", "Abgelaufen") : e === "completed" ? k("rechnungswerk", "Beendet") : k("rechnungswerk", "Aktiv");
		}
		function d(e) {
			let [t, n, r] = e.split("-").map(Number);
			return new Date(t, n - 1, r).toLocaleDateString();
		}
		async function f() {
			try {
				r.value = await Gm(t.customerId), o.value = "";
			} catch (e) {
				o.value = e.message ?? k("rechnungswerk", "Mandate konnten nicht geladen werden.");
			} finally {
				i.value = !0;
			}
		}
		async function p() {
			let e = s.value;
			if (s.value = null, e !== null) {
				a.value = !0;
				try {
					await qm(e.id), await f();
				} catch (e) {
					o.value = e.message ?? k("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					a.value = !1;
				}
			}
		}
		return w(() => t.customerId, f), Ut(f), (e, t) => (Y(), H("div", Jy, [
			o.value ? (Y(), R(U(Q), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : J("", !0),
			r.value.length > 0 ? (Y(), H("div", Yy, [n("table", Xy, [n("thead", null, [n("tr", null, [
				n("th", null, G(U(k)("rechnungswerk", "Referenz")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Art")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Konto")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Unterschrift")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Status")), 1)
			])]), n("tbody", null, [(Y(!0), H(F, null, u(r.value, (e) => (Y(), H("tr", {
				key: e.id,
				class: q({ "rw-mandates__row--inactive": e.status !== "active" })
			}, [
				n("td", null, G(e.reference), 1),
				n("td", null, [V(G(c(e.scheme)) + " ", 1), n("div", Zy, G(e.recurring ? U(k)("rechnungswerk", "wiederkehrend") : U(k)("rechnungswerk", "einmalig")), 1)]),
				n("td", null, [V(G(e.accountHolder) + " ", 1), n("div", Qy, G(e.ibanMasked), 1)]),
				n("td", null, G(d(e.signedAt)), 1),
				n("td", null, [V(G(l(e.status)) + " ", 1), e.status !== "revoked" && e.status !== "completed" ? (Y(), R(U(B), {
					key: 0,
					variant: "tertiary",
					disabled: a.value,
					onClick: (t) => s.value = e
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])) : J("", !0)])
			], 2))), 128))])])])) : i.value ? (Y(), H("p", $y, G(U(k)("rechnungswerk", "Für diesen Kunden sind keine SEPA-Mandate hinterlegt.")), 1)) : J("", !0),
			L(Jp, {
				open: s.value !== null,
				name: U(k)("rechnungswerk", "Mandat widerrufen"),
				message: s.value ? U(k)("rechnungswerk", "Mandat {reference} widerrufen? Danach wird darüber nichts mehr eingezogen. Ein Widerruf lässt sich nicht rückgängig machen.", { reference: s.value.reference }) : "",
				confirmLabel: U(k)("rechnungswerk", "Widerrufen"),
				destructive: "",
				onClose: t[0] ||= (e) => s.value = null,
				onConfirm: p
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-4c6d9efd"]]), t2 = { class: "customer-modal" }, n2 = { class: "form-section" }, r2 = { class: "row" }, i2 = { class: "field" }, a2 = { class: "field" }, o2 = { class: "row" }, s2 = { class: "field" }, c2 = { class: "field" }, l2 = { class: "hint" }, u2 = { class: "form-section" }, d2 = { class: "field" }, f2 = ["placeholder"], p2 = { class: "hint" }, m2 = { class: "field" }, h2 = { class: "row" }, g2 = { class: "field" }, _2 = { class: "field" }, v2 = { class: "row" }, y2 = { class: "field" }, b2 = { class: "form-section" }, x2 = { class: "row" }, S2 = { class: "field" }, C2 = { class: "field" }, w2 = { class: "field" }, T2 = { class: "form-section" }, E2 = { class: "field" }, D2 = { class: "row" }, O2 = { class: "field" }, k2 = { class: "field" }, A2 = { class: "field" }, j2 = {
	key: 0,
	class: "form-section"
}, M2 = { class: "hint" }, N2 = { class: "form-section" }, P2 = { class: "row" }, F2 = { class: "field" }, I2 = { class: "field" }, L2 = { value: "" }, R2 = ["value"], z2 = { class: "field" }, B2 = { class: "actions" }, V2 = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "CustomerEditModal",
	props: {
		open: { type: Boolean },
		customer: {},
		saving: { type: Boolean },
		takenNumbers: {},
		prefill: {}
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = Zu(), i = Sc(), a = e, o = t, s = T(null), c = () => ({
			customerNumber: "",
			name: "",
			vatId: "",
			supplierNumber: "",
			addressAddition: "",
			address: "",
			postalCode: "",
			city: "",
			country: "DE",
			contactPerson: "",
			phone: "",
			email: "",
			bankAccountHolder: "",
			iban: "",
			bic: "",
			bankName: "",
			note: ""
		}), l = Ct(c()), d = T(""), f = T(""), p = j(() => a.customer ? k("rechnungswerk", "Kunde bearbeiten") : k("rechnungswerk", "Kunde anlegen")), m = j(() => {
			let e = l.customerNumber.trim().toLowerCase();
			return e !== "" && (a.takenNumbers ?? []).includes(e);
		}), h = j(() => l.customerNumber.trim() !== "" && l.name.trim() !== "" && !m.value);
		w(() => a.open, (e) => {
			if (!e) return;
			let t = a.customer;
			Object.assign(l, c()), t ? (l.customerNumber = t.customerNumber ?? "", l.name = t.name ?? "", l.vatId = t.vatId ?? "", l.supplierNumber = t.supplierNumber ?? "", l.addressAddition = t.addressAddition ?? "", l.address = t.address ?? "", l.postalCode = t.postalCode ?? "", l.city = t.city ?? "", l.country = t.country ?? "DE", l.contactPerson = t.contactPerson ?? "", l.phone = t.phone ?? "", l.email = t.email ?? "", l.bankAccountHolder = t.bankAccountHolder ?? "", l.iban = t.iban ?? "", l.bic = t.bic ?? "", l.bankName = t.bankName ?? "", l.note = t.note ?? "", d.value = t.defaultPaymentTermDays == null ? "" : String(t.defaultPaymentTermDays), f.value = t.defaultTaxRateBp == null ? "" : String(t.defaultTaxRateBp)) : a.prefill && Object.assign(l, {
				...c(),
				...g(a.prefill)
			}), mt(() => s.value?.focus());
		}, { immediate: !0 });
		function g(e) {
			let t = {};
			for (let [n, r] of Object.entries(e)) typeof r == "string" && (t[n] = r);
			return t;
		}
		function _(e) {
			let t = e.trim();
			return t === "" ? null : t;
		}
		function v() {
			h.value && o("save", {
				customerNumber: l.customerNumber.trim(),
				name: l.name.trim(),
				vatId: _(l.vatId),
				supplierNumber: _(l.supplierNumber),
				addressAddition: _(l.addressAddition),
				address: _(l.address),
				postalCode: _(l.postalCode),
				city: _(l.city),
				country: l.country.trim() === "" ? "DE" : l.country.trim().toUpperCase(),
				contactPerson: _(l.contactPerson),
				phone: _(l.phone),
				email: _(l.email),
				bankAccountHolder: _(l.bankAccountHolder),
				iban: _(l.iban),
				bic: _(l.bic),
				bankName: _(l.bankName),
				defaultPaymentTermDays: String(d.value).trim() === "" ? null : Math.max(0, Number(d.value)),
				defaultTaxRateBp: f.value === "" ? null : Number(f.value),
				note: _(l.note)
			});
		}
		return (t, a) => e.open ? (Y(), R(U(Ht), {
			key: 0,
			name: p.value,
			onKeydown: a[20] ||= E((e) => U(tc)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[21] ||= (e) => t.$emit("close")
		}, {
			default: N(() => [n("div", t2, [
				n("h2", null, G(p.value), 1),
				n("div", n2, [
					n("h3", null, G(U(k)("rechnungswerk", "Stammdaten")), 1),
					n("div", r2, [n("label", i2, [n("span", null, G(U(k)("rechnungswerk", "Kundennr.")) + " *", 1), X(n("input", {
						ref_key: "numberInput",
						ref: s,
						"onUpdate:modelValue": a[0] ||= (e) => l.customerNumber = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.customerNumber]])]), n("label", a2, [n("span", null, G(U(k)("rechnungswerk", "Name / Firma")) + " *", 1), X(n("input", {
						"onUpdate:modelValue": a[1] ||= (e) => l.name = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.name]])])]),
					m.value ? (Y(), R(U(Q), {
						key: 0,
						type: "error",
						text: U(k)("rechnungswerk", "Die Kundennummer {number} ist bereits vergeben. Bitte eine andere wählen.", { number: l.customerNumber.trim() })
					}, null, 8, ["text"])) : J("", !0),
					n("div", o2, [n("label", s2, [n("span", null, G(U(k)("rechnungswerk", "USt-IdNr.")), 1), X(n("input", {
						"onUpdate:modelValue": a[2] ||= (e) => l.vatId = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.vatId]])]), n("label", c2, [
						n("span", null, G(U(k)("rechnungswerk", "Lieferantennummer")), 1),
						X(n("input", {
							"onUpdate:modelValue": a[3] ||= (e) => l.supplierNumber = e,
							class: "input",
							type: "text"
						}, null, 512), [[O, l.supplierNumber]]),
						n("span", l2, G(U(k)("rechnungswerk", "Die Nummer, unter der dieser Kunde uns als Lieferanten führt. Erscheint auf Rechnung und Angebot und in der E-Rechnung.")), 1)
					])])
				]),
				n("div", u2, [
					n("h3", null, G(U(k)("rechnungswerk", "Anschrift")), 1),
					n("label", d2, [
						n("span", null, G(U(k)("rechnungswerk", "Adresszusatz")), 1),
						X(n("input", {
							"onUpdate:modelValue": a[4] ||= (e) => l.addressAddition = e,
							class: "input",
							type: "text",
							placeholder: U(k)("rechnungswerk", "z. Hd. Frau Meyer, Gebäude B, c/o\xA0…")
						}, null, 8, f2), [[O, l.addressAddition]]),
						n("span", p2, G(U(k)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					]),
					n("label", m2, [n("span", null, G(U(k)("rechnungswerk", "Straße & Hausnummer")), 1), X(n("input", {
						"onUpdate:modelValue": a[5] ||= (e) => l.address = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.address]])]),
					n("div", h2, [n("label", g2, [n("span", null, G(U(k)("rechnungswerk", "PLZ")), 1), X(n("input", {
						"onUpdate:modelValue": a[6] ||= (e) => l.postalCode = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.postalCode]])]), n("label", _2, [n("span", null, G(U(k)("rechnungswerk", "Ort")), 1), X(n("input", {
						"onUpdate:modelValue": a[7] ||= (e) => l.city = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.city]])])]),
					n("div", v2, [n("label", y2, [n("span", null, G(U(k)("rechnungswerk", "Land")), 1), L(Gf, {
						modelValue: l.country,
						"onUpdate:modelValue": a[8] ||= (e) => l.country = e,
						selectClass: "input"
					}, null, 8, ["modelValue"])])])
				]),
				n("div", b2, [
					n("h3", null, G(U(k)("rechnungswerk", "Ansprechpartner & Kontakt")), 1),
					n("div", x2, [n("label", S2, [n("span", null, G(U(k)("rechnungswerk", "Ansprechpartner")), 1), X(n("input", {
						"onUpdate:modelValue": a[9] ||= (e) => l.contactPerson = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.contactPerson]])]), n("label", C2, [n("span", null, G(U(k)("rechnungswerk", "Telefon")), 1), X(n("input", {
						"onUpdate:modelValue": a[10] ||= (e) => l.phone = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.phone]])])]),
					n("label", w2, [n("span", null, G(U(k)("rechnungswerk", "E-Mail (für Rechnungsversand)")), 1), X(n("input", {
						"onUpdate:modelValue": a[11] ||= (e) => l.email = e,
						class: "input",
						type: "email"
					}, null, 512), [[O, l.email]])])
				]),
				n("div", T2, [
					n("h3", null, G(U(k)("rechnungswerk", "Bankverbindung")), 1),
					n("label", E2, [n("span", null, G(U(k)("rechnungswerk", "Kontoinhaber")), 1), X(n("input", {
						"onUpdate:modelValue": a[12] ||= (e) => l.bankAccountHolder = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.bankAccountHolder]])]),
					n("div", D2, [n("label", O2, [n("span", null, G(U(k)("rechnungswerk", "IBAN")), 1), X(n("input", {
						"onUpdate:modelValue": a[13] ||= (e) => l.iban = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.iban]])]), n("label", k2, [n("span", null, G(U(k)("rechnungswerk", "BIC")), 1), X(n("input", {
						"onUpdate:modelValue": a[14] ||= (e) => l.bic = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.bic]])])]),
					n("label", A2, [n("span", null, G(U(k)("rechnungswerk", "Bank")), 1), X(n("input", {
						"onUpdate:modelValue": a[15] ||= (e) => l.bankName = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.bankName]])])
				]),
				e.customer && U(i) ? (Y(), H("div", j2, [
					n("h3", null, G(U(k)("rechnungswerk", "SEPA-Mandate")), 1),
					n("p", M2, G(U(k)("rechnungswerk", "Mandate kommen über die Schnittstelle herein. Hier lassen sie sich ansehen und widerrufen.")), 1),
					L(e2, { customerId: e.customer.id }, null, 8, ["customerId"])
				])) : J("", !0),
				n("div", N2, [
					n("h3", null, G(U(k)("rechnungswerk", "Vorgaben für neue Rechnungen")), 1),
					n("div", P2, [n("label", F2, [n("span", null, G(U(k)("rechnungswerk", "Zahlungsziel (Tage)")), 1), X(n("input", {
						"onUpdate:modelValue": a[16] ||= (e) => d.value = e,
						class: "input",
						type: "number",
						min: "0",
						inputmode: "numeric"
					}, null, 512), [[O, d.value]])]), n("label", I2, [n("span", null, G(U(k)("rechnungswerk", "Standard-Steuersatz")), 1), X(n("select", {
						"onUpdate:modelValue": a[17] ||= (e) => f.value = e,
						class: "input"
					}, [n("option", L2, G(U(k)("rechnungswerk", "— keine Vorgabe —")), 1), (Y(!0), H(F, null, u(U(r).rateOptions(f.value === "" ? null : Number(f.value)), (e) => (Y(), H("option", {
						key: e.rateBp,
						value: String(e.rateBp)
					}, G(U(sd)(e.rateBp)), 9, R2))), 128))], 512), [[S, f.value]])])]),
					n("label", z2, [n("span", null, G(U(k)("rechnungswerk", "Notiz (intern, nicht auf der Rechnung)")), 1), X(n("textarea", {
						"onUpdate:modelValue": a[18] ||= (e) => l.note = e,
						class: "input",
						rows: "2"
					}, null, 512), [[O, l.note]])])
				]),
				n("div", B2, [L(U(B), { onClick: a[19] ||= (e) => t.$emit("close") }, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(U(B), {
					variant: "primary",
					disabled: e.saving || !h.value,
					onClick: v
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : J("", !0);
	}
}), [["__scopeId", "data-v-51384b8f"]]), H2 = { class: "rw-view" }, U2 = { class: "rw-view__head" }, W2 = { class: "rw-view__actions" }, G2 = {
	key: 2,
	class: "rw-table-wrap"
}, K2 = { class: "rw-table" }, q2 = ["onClick"], J2 = { class: "rw-muted" }, Y2 = {
	key: 0,
	class: "rw-muted"
}, X2 = { class: "rw-col-actions" }, Z2 = { class: "rw-actions" }, Q2 = { class: "rw-import" }, $2 = { class: "rw-muted" }, e4 = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "CustomersView",
	setup(e) {
		let t = Xf(), r = T(!1), i = T(null), a = T(null), o = T(null), s = T(!1), c = T(""), l = T(""), d = T(!1), f = j(() => t.customers.filter((e) => e.id !== i.value?.id).map((e) => e.customerNumber.trim().toLowerCase()));
		function p(e, t) {
			l.value = e.message ?? t, console.error("[rechnungswerk] customers:", e);
		}
		Ut(() => {
			t.fetchAll().catch((e) => p(e, k("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function m() {
			i.value = null, a.value = null, r.value = !0;
		}
		function h(e) {
			i.value = e, a.value = null, r.value = !0;
		}
		function g() {
			c.value = "", s.value = !0;
		}
		function _(e) {
			s.value = !1, i.value = null, a.value = {
				name: e.name,
				email: e.email || null,
				phone: e.phone || null,
				address: e.address || null,
				postalCode: e.postalCode || null,
				city: e.city || null,
				country: e.country || "DE"
			}, r.value = !0;
		}
		async function v(e) {
			l.value = "", d.value = !0;
			try {
				i.value ? await t.update(i.value.id, e) : await t.create(e), r.value = !1, a.value = null;
			} catch (e) {
				p(e, k("rechnungswerk", "Speichern fehlgeschlagen"));
			} finally {
				d.value = !1;
			}
		}
		function y(e) {
			o.value = e;
		}
		async function ee() {
			let e = o.value;
			if (o.value = null, e) {
				l.value = "";
				try {
					await t.remove(e.id);
				} catch (e) {
					p(e, k("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, p) => (Y(), H("div", H2, [
			n("div", U2, [n("h2", null, G(U(k)("rechnungswerk", "Kunden")), 1), n("div", W2, [L(U(B), { onClick: g }, {
				icon: N(() => [L(qy, { size: 20 })]),
				default: N(() => [V(" " + G(U(k)("rechnungswerk", "Aus Kontakten importieren")), 1)]),
				_: 1
			}), L(U(B), {
				variant: "primary",
				onClick: m
			}, {
				icon: N(() => [L(Qc, { size: 20 })]),
				default: N(() => [V(" " + G(U(k)("rechnungswerk", "Neuer Kunde")), 1)]),
				_: 1
			})])]),
			l.value ? (Y(), R(U(Q), {
				key: 0,
				type: "error",
				text: l.value
			}, null, 8, ["text"])) : J("", !0),
			!U(t).loading && U(t).customers.length === 0 ? (Y(), R(U(_e), {
				key: 1,
				name: U(k)("rechnungswerk", "Noch keine Kunden"),
				description: U(k)("rechnungswerk", "Lege Kunden an oder übernimm sie aus deinen Nextcloud-Kontakten, um sie schnell in Rechnungen auszuwählen.")
			}, {
				icon: N(() => [L(oo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : U(t).customers.length > 0 ? (Y(), H("div", G2, [n("table", K2, [n("thead", null, [n("tr", null, [
				n("th", null, G(U(k)("rechnungswerk", "Kundennr.")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Kunde")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Ort")), 1),
				p[5] ||= n("th", { class: "num" }, null, -1)
			])]), n("tbody", null, [(Y(!0), H(F, null, u(U(t).customers, (e) => (Y(), H("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => h(e)
			}, [
				n("td", J2, G(e.customerNumber), 1),
				n("td", null, [V(G(e.name) + " ", 1), e.contactPerson || e.vatId ? (Y(), H("div", Y2, G([e.contactPerson, e.vatId].filter(Boolean).join(" · ")), 1)) : J("", !0)]),
				n("td", null, G([e.postalCode, e.city].filter(Boolean).join(" ")), 1),
				n("td", X2, [n("div", Z2, [L(U(B), {
					variant: "tertiary",
					"aria-label": U(k)("rechnungswerk", "Löschen"),
					title: U(k)("rechnungswerk", "Löschen"),
					onClick: Fe((t) => y(e), ["stop"])
				}, {
					icon: N(() => [L(ef, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, q2))), 128))])])])) : J("", !0),
			L(V2, {
				open: r.value,
				customer: i.value,
				saving: d.value,
				takenNumbers: f.value,
				prefill: a.value,
				onClose: p[0] ||= (e) => r.value = !1,
				onSave: v
			}, null, 8, [
				"open",
				"customer",
				"saving",
				"takenNumbers",
				"prefill"
			]),
			s.value ? (Y(), R(U(Ht), {
				key: 3,
				name: U(k)("rechnungswerk", "Aus Nextcloud-Kontakten übernehmen"),
				onKeydown: p[2] ||= E((e) => U(tc)(e, () => s.value = !1), ["esc"]),
				onClose: p[3] ||= (e) => s.value = !1
			}, {
				default: N(() => [n("div", Q2, [n("p", $2, G(U(k)("rechnungswerk", "Einmaliger Import als Kopie – danach ist der Kunde unabhängig in RechnungsWerk. Kein automatischer Abgleich.")), 1), L(zf, {
					modelValue: c.value,
					"onUpdate:modelValue": p[1] ||= (e) => c.value = e,
					onSelect: _
				}, null, 8, ["modelValue"])])]),
				_: 1
			}, 8, ["name"])) : J("", !0),
			L(Jp, {
				open: o.value !== null,
				name: U(k)("rechnungswerk", "Kunde löschen"),
				message: o.value ? U(k)("rechnungswerk", "„{name}“ wirklich löschen?", { name: o.value.name }) : "",
				confirmLabel: U(k)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: p[4] ||= (e) => o.value = null,
				onConfirm: ee
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-1eff74a5"]]), t4 = {
	name: "ContentSaveIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, n4 = ["aria-hidden", "aria-label"], r4 = [
	"fill",
	"width",
	"height"
], i4 = { key: 0 };
function a4(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon content-save-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", i4, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z" }, null, -1)], 8, r4))], 16, n4);
}
var o4 = /*#__PURE__*/ Z(t4, [["render", a4]]), s4 = {
	name: "AccountIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, c4 = ["aria-hidden", "aria-label"], l4 = [
	"fill",
	"width",
	"height"
], u4 = { key: 0 };
function d4(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", u4, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" }, null, -1)], 8, l4))], 16, c4);
}
var f4 = /*#__PURE__*/ Z(s4, [["render", d4]]), p4 = {
	name: "CardAccountDetailsIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, m4 = ["aria-hidden", "aria-label"], h4 = [
	"fill",
	"width",
	"height"
], g4 = { key: 0 };
function _4(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon card-account-details-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", g4, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M2,3H22C23.05,3 24,3.95 24,5V19C24,20.05 23.05,21 22,21H2C0.95,21 0,20.05 0,19V5C0,3.95 0.95,3 2,3M14,6V7H22V6H14M14,8V9H21.5L22,9V8H14M14,10V11H21V10H14M8,13.91C6,13.91 2,15 2,17V18H14V17C14,15 10,13.91 8,13.91M8,6A3,3 0 0,0 5,9A3,3 0 0,0 8,12A3,3 0 0,0 11,9A3,3 0 0,0 8,6Z" }, null, -1)], 8, h4))], 16, m4);
}
var v4 = /*#__PURE__*/ Z(p4, [["render", _4]]), y4 = {
	name: "RobotOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, b4 = ["aria-hidden", "aria-label"], x4 = [
	"fill",
	"width",
	"height"
], S4 = { key: 0 };
function C4(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon robot-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", S4, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M17.5 15.5C17.5 16.61 16.61 17.5 15.5 17.5S13.5 16.61 13.5 15.5 14.4 13.5 15.5 13.5 17.5 14.4 17.5 15.5M8.5 13.5C7.4 13.5 6.5 14.4 6.5 15.5S7.4 17.5 8.5 17.5 10.5 16.61 10.5 15.5 9.61 13.5 8.5 13.5M23 15V18C23 18.55 22.55 19 22 19H21V20C21 21.11 20.11 22 19 22H5C3.9 22 3 21.11 3 20V19H2C1.45 19 1 18.55 1 18V15C1 14.45 1.45 14 2 14H3C3 10.13 6.13 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2S14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C17.87 7 21 10.13 21 14H22C22.55 14 23 14.45 23 15M21 16H19V14C19 11.24 16.76 9 14 9H10C7.24 9 5 11.24 5 14V16H3V17H5V20H19V17H21V16Z" }, null, -1)], 8, x4))], 16, b4);
}
var w4 = /*#__PURE__*/ Z(y4, [["render", C4]]), T4 = ["aria-label"], E4 = { class: "rw-subnav__group" }, D4 = ["aria-current", "onClick"], O4 = /* @__PURE__ */ W({
	__name: "RwSettingsNav",
	props: {
		groups: {},
		modelValue: {},
		ariaLabel: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let r = t;
		return (t, i) => (Y(), H("nav", {
			class: "rw-subnav",
			"aria-label": e.ariaLabel || U(k)("rechnungswerk", "Bereiche")
		}, [(Y(!0), H(F, null, u(e.groups, (t) => (Y(), H(F, { key: t.label }, [n("div", E4, G(t.label), 1), (Y(!0), H(F, null, u(t.items, (t) => (Y(), H("button", {
			key: t.key,
			type: "button",
			class: q(["rw-subnav__item", { "rw-subnav__item--active": e.modelValue === t.key }]),
			"aria-current": e.modelValue === t.key ? "page" : void 0,
			onClick: (e) => r("update:modelValue", t.key)
		}, [(Y(), R(p(t.icon), { size: 18 })), V(" " + G(t.label), 1)], 10, D4))), 128))], 64))), 128))], 8, T4));
	}
}), k4 = class extends Error {
	constructor() {
		super(k("rechnungswerk", "Die Passwortbestätigung wurde abgebrochen.")), this.name = "PasswordConfirmationCancelled";
	}
};
async function A4() {
	let e = globalThis.OC?.PasswordConfirmation;
	e?.requirePasswordConfirmation !== void 0 && await new Promise((t, n) => {
		e.requirePasswordConfirmation(t, {}, () => n(new k4()));
	});
}
// src/api/mcpKeys.ts
var j4 = Kt("/apps/rechnungswerk/api/v1/mcp/keys"), M4 = {
	async list() {
		return (await Ft.get(j4)).data;
	},
	async create(e, t) {
		return await A4(), (await Ft.post(j4, {
			name: e,
			readOnly: t
		})).data;
	},
	async revoke(e) {
		await Ft.delete(`${j4}/${e}`);
	}
};
// src/utils/mcpUi.ts
async function N4(e) {
	try {
		await navigator.clipboard.writeText(e), tt(k("rechnungswerk", "In die Zwischenablage kopiert"));
	} catch {
		pt(k("rechnungswerk", "Kopieren nicht möglich, bitte manuell markieren"));
	}
}
function P4(e) {
	return e == null ? "" : (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString(ee(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
	});
}
// src/components/WerkPlusUnlockLink.vue?vue&type=script&setup=true&lang.ts
var F4 = ["href"], I4 = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "WerkPlusUnlockLink",
	setup(e) {
		let t = nc().buy;
		return (e, n) => U(t) ? (Y(), H("a", {
			key: 0,
			class: "rw-werkplus-unlock",
			href: U(t),
			target: "_blank",
			rel: "noopener noreferrer"
		}, G(U(k)("rechnungswerk", "Mit WerkPlus freischalten")), 9, F4)) : J("", !0);
	}
}), [["__scopeId", "data-v-08e4816d"]]), L4 = { class: "mcp-keys" }, R4 = { class: "mcp-keys__hint" }, z4 = { class: "mcp-keys__block" }, B4 = {
	class: "mcp-keys__label",
	for: "mcp-keys-url"
}, V4 = { class: "mcp-keys__row" }, H4 = { class: "mcp-keys__subheading" }, U4 = { class: "mcp-keys__row" }, W4 = { class: "mcp-keys__block" }, G4 = {
	class: "mcp-keys__label",
	for: "mcp-keys-name"
}, K4 = { class: "mcp-keys__hint" }, q4 = { class: "mcp-keys__subheading" }, J4 = {
	key: 4,
	class: "mcp-keys__hint"
}, Y4 = {
	key: 5,
	class: "mcp-keys__scroll"
}, X4 = { class: "mcp-keys__table" }, Z4 = { scope: "col" }, Q4 = { scope: "col" }, $4 = { scope: "col" }, e3 = { scope: "col" }, t3 = { class: "hidden-visually" }, n3 = { scope: "row" }, r3 = { class: "mcp-keys__sub" }, i3 = { class: "mcp-keys__sub" }, a3 = {
	key: 0,
	class: "mcp-keys__expired"
}, o3 = { class: "mcp-keys__hint" }, s3 = { class: "mcp-keys__subheading" }, c3 = { class: "mcp-keys__hint" }, l3 = { class: "mcp-keys__code" }, u3 = { class: "mcp-keys__code" }, d3 = { class: "mcp-keys__hint" }, f3 = { key: 0 }, p3 = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "McpKeysSettings",
	setup(e) {
		let t = T(null), r = T(!1), i = T(""), a = T(""), o = T(""), s = T(!1), c = T(""), l = T(null), d = j(() => k("rechnungswerk", "DEIN_SCHLÜSSEL")), f = j(() => `claude mcp add --transport http rechnungswerk ${t.value?.url ?? ""} --header "Authorization: Bearer ${d.value}"`), p = j(() => JSON.stringify({ mcpServers: { rechnungswerk: {
			url: t.value?.url ?? "",
			headers: { Authorization: `Bearer ${d.value}` }
		} } }, null, 2));
		function m(e) {
			let t = e.response;
			return {
				status: t?.status,
				message: t?.data?.error ?? e.message
			};
		}
		async function h() {
			try {
				t.value = await M4.list();
			} catch (e) {
				let { status: t, message: n } = m(e);
				i.value = t === 403 && n ? n : k("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}
		async function g() {
			try {
				t.value = await M4.list();
			} catch {
				pt(k("rechnungswerk", "Die Liste konnte nicht aktualisiert werden."));
			}
		}
		async function _() {
			if (!(r.value || o.value.trim() === "")) {
				r.value = !0, a.value = "";
				try {
					let e = await M4.create(o.value.trim(), s.value);
					c.value = e.token, o.value = "", s.value = !1, await g();
				} catch (e) {
					let { status: t, message: n } = m(e);
					e instanceof k4 ? a.value = e.message : t !== void 0 && [
						400,
						402,
						403,
						409
					].includes(t) && n ? a.value = n : pt(k("rechnungswerk", "Schlüssel konnte nicht erzeugt werden"));
				} finally {
					r.value = !1;
				}
			}
		}
		async function v() {
			let e = l.value;
			if (!(r.value || e === null)) {
				r.value = !0;
				try {
					await M4.revoke(e.id), l.value = null, await g();
				} catch {
					pt(k("rechnungswerk", "Schlüssel konnte nicht widerrufen werden"));
				} finally {
					r.value = !1;
				}
			}
		}
		return Ut(h), Be(() => {
			c.value = "";
		}), (e, m) => (Y(), H("div", L4, [
			n("p", R4, G(U(k)("rechnungswerk", "Ein KI-Werkzeug wie Claude Code oder Cursor arbeitet mit deinem Schlüssel in deinem Namen. Es sieht und darf genau das, was du in RechnungsWerk siehst und darfst. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			i.value ? (Y(), R(U(Q), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : J("", !0),
			t.value ? (Y(), H(F, { key: 1 }, [
				t.value.licensed ? t.value.enabled ? J("", !0) : (Y(), R(U(Q), {
					key: 1,
					type: "info",
					text: U(k)("rechnungswerk", "Der KI-Zugriff ist noch nicht eingeschaltet. Bitte deine Administration, ihn in der Verwaltung freizugeben.")
				}, null, 8, ["text"])) : (Y(), R(U(Q), {
					key: 0,
					type: "info"
				}, {
					default: N(() => [n("p", null, G(U(k)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von KI-Werkzeugen ab.")), 1), L(I4)]),
					_: 1
				})),
				n("div", z4, [n("label", B4, G(U(k)("rechnungswerk", "Server-Adresse")), 1), n("div", V4, [L(U(gt), {
					id: "mcp-keys-url",
					modelValue: t.value.url,
					labelOutside: !0,
					label: U(k)("rechnungswerk", "Server-Adresse"),
					readonly: ""
				}, null, 8, ["modelValue", "label"]), L(U(B), {
					disabled: t.value.url === "",
					onClick: m[0] ||= (e) => U(N4)(t.value.url)
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Kopieren")), 1)]),
					_: 1
				}, 8, ["disabled"])])]),
				n("h4", H4, G(U(k)("rechnungswerk", "Neuen Schlüssel erzeugen")), 1),
				c.value === "" ? J("", !0) : (Y(), R(U(Q), {
					key: 2,
					type: "success"
				}, {
					default: N(() => [n("p", null, G(U(k)("rechnungswerk", "Kopiere den Schlüssel jetzt. Er wird nur dieses eine Mal angezeigt.")), 1), n("div", U4, [
						L(U(gt), {
							modelValue: c.value,
							labelOutside: !0,
							label: U(k)("rechnungswerk", "Neuer Schlüssel"),
							readonly: ""
						}, null, 8, ["modelValue", "label"]),
						L(U(B), { onClick: m[1] ||= (e) => U(N4)(c.value) }, {
							default: N(() => [V(G(U(k)("rechnungswerk", "Kopieren")), 1)]),
							_: 1
						}),
						L(U(B), { onClick: m[2] ||= (e) => c.value = "" }, {
							default: N(() => [V(G(U(k)("rechnungswerk", "Schließen")), 1)]),
							_: 1
						})
					])]),
					_: 1
				})),
				a.value ? (Y(), R(U(Q), {
					key: 3,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : J("", !0),
				n("div", W4, [n("label", G4, G(U(k)("rechnungswerk", "Name des Schlüssels")), 1), L(U(gt), {
					id: "mcp-keys-name",
					modelValue: o.value,
					"onUpdate:modelValue": m[3] ||= (e) => o.value = e,
					class: "mcp-keys__name",
					labelOutside: !0,
					label: U(k)("rechnungswerk", "Name des Schlüssels"),
					placeholder: U(k)("rechnungswerk", "z. B. Claude Code auf dem Laptop"),
					maxlength: 64,
					disabled: r.value,
					onKeydown: E(_, ["enter"])
				}, null, 8, [
					"modelValue",
					"label",
					"placeholder",
					"disabled"
				])]),
				L(U(Tt), {
					modelValue: s.value,
					"onUpdate:modelValue": m[4] ||= (e) => s.value = e,
					type: "switch",
					disabled: r.value
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Nur lesen")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				n("p", K4, G(U(k)("rechnungswerk", "Das Werkzeug kann dann nichts ändern.")), 1),
				L(U(B), {
					variant: "primary",
					disabled: r.value || o.value.trim() === "",
					onClick: _
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Schlüssel erzeugen")), 1)]),
					_: 1
				}, 8, ["disabled"]),
				n("h4", q4, G(U(k)("rechnungswerk", "Deine Schlüssel")), 1),
				t.value.keys.length === 0 ? (Y(), H("p", J4, G(U(k)("rechnungswerk", "Du hast noch keinen Schlüssel.")), 1)) : (Y(), H("div", Y4, [n("table", X4, [n("thead", null, [n("tr", null, [
					n("th", Z4, G(U(k)("rechnungswerk", "Name")), 1),
					n("th", Q4, G(U(k)("rechnungswerk", "Läuft ab")), 1),
					n("th", $4, G(U(k)("rechnungswerk", "Zuletzt benutzt")), 1),
					n("th", e3, [n("span", t3, G(U(k)("rechnungswerk", "Aktionen")), 1)])
				])]), n("tbody", null, [(Y(!0), H(F, null, u(t.value.keys, (e) => (Y(), H("tr", { key: e.id }, [
					n("th", n3, [
						V(G(e.name) + " ", 1),
						n("span", r3, G(e.readOnly ? U(k)("rechnungswerk", "Nur lesen") : U(k)("rechnungswerk", "Lesen und schreiben")), 1),
						n("span", i3, G(U(k)("rechnungswerk", "Erstellt")) + " " + G(U(P4)(e.createdAt)), 1)
					]),
					n("td", null, [e.expired ? (Y(), H("span", a3, G(U(k)("rechnungswerk", "Abgelaufen")), 1)) : (Y(), H(F, { key: 1 }, [V(G(U(P4)(e.expiresAt)), 1)], 64))]),
					n("td", null, G(e.lastUsedAt === null ? U(k)("rechnungswerk", "Noch nie") : U(P4)(e.lastUsedAt)), 1),
					n("td", null, [L(U(B), {
						disabled: r.value,
						onClick: (t) => l.value = e
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Widerrufen")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])])
				]))), 128))])])])),
				n("p", o3, G(U(k)("rechnungswerk", "Höchstens {count} gültige Schlüssel gleichzeitig.", { count: String(t.value.maxKeys) })) + " " + G(U(k)("rechnungswerk", "Gültigkeit eines neuen Schlüssels in Tagen: {days}", { days: String(t.value.keyDays) })), 1),
				n("h4", s3, G(U(k)("rechnungswerk", "Werkzeug einrichten")), 1),
				n("p", c3, G(U(k)("rechnungswerk", "Ersetze {placeholder} durch den Schlüssel, den du oben erzeugt hast.", { placeholder: d.value })), 1),
				m[7] ||= n("h5", { class: "mcp-keys__tool" }, " Claude Code ", -1),
				n("pre", l3, G(f.value), 1),
				m[8] ||= n("h5", { class: "mcp-keys__tool" }, " Cursor (~/.cursor/mcp.json) ", -1),
				n("pre", u3, G(p.value), 1),
				m[9] ||= n("h5", { class: "mcp-keys__tool" }, " claude.ai ", -1),
				n("p", d3, G(U(k)("rechnungswerk", "claude.ai verbindet sich ohne Schlüssel über die Anmeldung mit deinem Nextcloud-Konto, wenn deine Administration das eingerichtet hat.")), 1)
			], 64)) : J("", !0),
			L(U(vt), {
				open: l.value !== null,
				name: U(k)("rechnungswerk", "Schlüssel widerrufen?"),
				size: "normal",
				"onUpdate:open": m[6] ||= (e) => l.value = null
			}, {
				actions: N(() => [L(U(B), {
					disabled: r.value,
					onClick: m[5] ||= (e) => l.value = null
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}, 8, ["disabled"]), L(U(B), {
					variant: "error",
					disabled: r.value,
					onClick: v
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				default: N(() => [l.value === null ? J("", !0) : (Y(), H("p", f3, G(U(k)("rechnungswerk", "Schlüssel „{name}“ widerrufen? Werkzeuge mit diesem Schlüssel verlieren sofort den Zugriff.", { name: l.value.name })), 1))]),
				_: 1
			}, 8, ["open", "name"])
		]));
	}
}), [["__scopeId", "data-v-697b0cdb"]]), m3 = { class: "rw-view rw-view--narrow" }, h3 = { class: "rw-mysettings-title" }, g3 = {
	key: 1,
	class: "rw-settingspage"
}, _3 = { class: "rw-settingspage__content" }, v3 = { class: "rw-section" }, y3 = { class: "rw-hint" }, b3 = { class: "rw-form-row" }, x3 = { class: "rw-field" }, S3 = { class: "rw-field" }, C3 = { class: "rw-field" }, w3 = { class: "rw-mysettings-actions" }, T3 = { class: "rw-section" }, E3 = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "MyContactView",
	setup(e) {
		let t = T(null), r = T(""), i = T(""), a = T(!1), o = T("ansprechpartner"), s = [{
			label: k("rechnungswerk", "Persönlich"),
			items: [{
				key: "ansprechpartner",
				label: k("rechnungswerk", "Ansprechpartner"),
				icon: v4
			}, {
				key: "ki",
				label: k("rechnungswerk", "KI-Zugriff"),
				icon: w4
			}]
		}];
		Ut(async () => {
			try {
				t.value = await lg();
			} catch (e) {
				r.value = e.message ?? k("rechnungswerk", "Laden fehlgeschlagen");
			}
		});
		async function c() {
			r.value = "";
			try {
				let e = await Nf();
				t.value = {
					person: e.person,
					phone: e.phone,
					email: e.email
				};
			} catch (e) {
				r.value = e.message ?? k("rechnungswerk", "Nextcloud-Konto konnte nicht geladen werden.");
			}
		}
		async function l() {
			if (t.value) {
				r.value = "", i.value = "", a.value = !0;
				try {
					t.value = await ug(t.value), i.value = k("rechnungswerk", "Gespeichert.");
				} catch (e) {
					r.value = e.message ?? k("rechnungswerk", "Speichern fehlgeschlagen");
				} finally {
					a.value = !1;
				}
			}
		}
		return (e, u) => (Y(), H("div", m3, [
			n("h2", h3, G(U(k)("rechnungswerk", "Einstellungen")), 1),
			r.value ? (Y(), R(U(Q), {
				key: 0,
				type: "error",
				text: r.value
			}, null, 8, ["text"])) : J("", !0),
			t.value ? (Y(), H("div", g3, [L(O4, {
				groups: s,
				modelValue: o.value,
				ariaLabel: U(k)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": u[0] ||= (e) => o.value = e
			}, null, 8, ["modelValue", "ariaLabel"]), n("div", _3, [X(n("section", v3, [
				n("h3", null, G(U(k)("rechnungswerk", "Ansprechpartner")), 1),
				n("p", y3, G(U(k)("rechnungswerk", "Diese Kontaktdaten füllen deine neuen Rechnungen automatisch vor (nur für dich). Ohne Angabe greift der zentrale Firmenkontakt. Pro Rechnung bleibt eine Änderung möglich.")), 1),
				i.value ? (Y(), R(U(Q), {
					key: 0,
					type: "success",
					text: i.value
				}, null, 8, ["text"])) : J("", !0),
				n("div", b3, [
					n("label", x3, [n("span", null, G(U(k)("rechnungswerk", "Name")), 1), X(n("input", {
						"onUpdate:modelValue": u[1] ||= (e) => t.value.person = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, t.value.person]])]),
					n("label", S3, [n("span", null, G(U(k)("rechnungswerk", "Telefon")), 1), X(n("input", {
						"onUpdate:modelValue": u[2] ||= (e) => t.value.phone = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, t.value.phone]])]),
					n("label", C3, [n("span", null, G(U(k)("rechnungswerk", "E-Mail")), 1), X(n("input", {
						"onUpdate:modelValue": u[3] ||= (e) => t.value.email = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[O, t.value.email]])])
				]),
				n("div", w3, [L(U(B), {
					variant: "primary",
					disabled: a.value,
					onClick: l
				}, {
					icon: N(() => [L(o4, { size: 20 })]),
					default: N(() => [V(" " + G(U(k)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"]), L(U(B), {
					variant: "tertiary",
					onClick: c
				}, {
					icon: N(() => [L(f4, { size: 20 })]),
					default: N(() => [V(" " + G(U(k)("rechnungswerk", "Aus meinem Nextcloud-Konto übernehmen")), 1)]),
					_: 1
				})])
			], 512), [[wt, o.value === "ansprechpartner"]]), X(n("section", T3, [n("h3", null, G(U(k)("rechnungswerk", "KI-Zugriff")), 1), L(p3)], 512), [[wt, o.value === "ki"]])])])) : J("", !0)
		]));
	}
}), [["__scopeId", "data-v-214b5472"]]);
// node_modules/@ckpack/vue-color/libs/style-inject.es-746bb8ed.js
function D3(e, t) {
	t === void 0 && (t = {});
	var n = t.insertAt;
	if (e && typeof document < "u") {
		var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
		i.type = "text/css", n === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = e : i.appendChild(document.createTextNode(e));
	}
}
// node_modules/@ckpack/vue-color/libs/utils/compoent.js
var O3 = function(e, t) {
	let { componentPrefix: n = "" } = t || {};
	e.component(`${n}${this.name}`, this);
}, k3 = {}, A3 = {
	name: "Checkboard",
	props: {
		size: {
			type: [Number, String],
			default: 8
		},
		white: {
			type: String,
			default: "#fff"
		},
		grey: {
			type: String,
			default: "#e6e6e6"
		}
	},
	computed: { bgStyle() {
		return { "background-image": `url(${M3(this.white, this.grey, this.size)})` };
	} }
};
function j3(e, t, n) {
	if (typeof document > "u") return null;
	let r = document.createElement("canvas");
	r.width = r.height = n * 2;
	let i = r.getContext("2d");
	return i ? (i.fillStyle = e, i.fillRect(0, 0, r.width, r.height), i.fillStyle = t, i.fillRect(0, 0, n, n), i.translate(n, n), i.fillRect(0, 0, n, n), r.toDataURL()) : null;
}
function M3(e, t, n) {
	let r = `${e},${t},${n}`;
	if (k3[r]) return k3[r];
	let i = j3(e, t, n);
	return k3[r] = i, i;
}
D3(".vc-checkerboard{background-size:contain;bottom:0;left:0;position:absolute;right:0;top:0}"), A3.render = function(e, t, n, r, i, a) {
	return Y(), H("div", {
		class: "vc-checkerboard",
		style: He(a.bgStyle)
	}, null, 4);
}, A3.__file = "src/components/checkboard/checkboard.vue", A3.install = O3;
// node_modules/@ckpack/vue-color/libs/components/alpha/index.js
var N3 = {
	name: "Alpha",
	components: { Checkboard: A3 },
	props: {
		value: Object,
		onChange: Function
	},
	computed: {
		colors() {
			return this.value;
		},
		gradientColor() {
			let { rgba: e } = this.colors, t = [
				e.r,
				e.g,
				e.b
			].join(",");
			return `linear-gradient(to right, rgba(${t}, 0) 0%, rgba(${t}, 1) 100%)`;
		}
	},
	methods: {
		handleChange(e, t) {
			!t && e.preventDefault();
			let { container: n } = this.$refs;
			if (!n) return;
			let r = n.clientWidth, i = n.getBoundingClientRect().left + window.pageXOffset, a = (e.pageX || (e.touches ? e.touches[0].pageX : 0)) - i, o;
			o = a < 0 ? 0 : a > r ? 1 : Math.round(a * 100 / r) / 100, this.colors.a !== o && this.$emit("change", {
				h: this.colors.hsl.h,
				s: this.colors.hsl.s,
				l: this.colors.hsl.l,
				a: o,
				source: "rgba"
			});
		},
		handleMouseDown(e) {
			this.handleChange(e, !0), window.addEventListener("mousemove", this.handleChange), window.addEventListener("mouseup", this.handleMouseUp);
		},
		handleMouseUp() {
			this.unbindEventListeners();
		},
		unbindEventListeners() {
			window.removeEventListener("mousemove", this.handleChange), window.removeEventListener("mouseup", this.handleMouseUp);
		}
	}
}, P3 = { class: "vc-alpha" }, F3 = { class: "vc-alpha-checkboard-wrap" }, I3 = [/* @__PURE__ */ n("div", { class: "vc-alpha-picker" }, null, -1)];
D3(".vc-alpha,.vc-alpha-checkboard-wrap{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-checkboard-wrap{overflow:hidden}.vc-alpha-gradient{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-container{cursor:pointer;height:100%;margin:0 3px;position:relative;z-index:2}.vc-alpha-pointer{position:absolute;z-index:2}.vc-alpha-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), N3.render = function(e, t, r, i, a, o) {
	let s = be("Checkboard");
	return Y(), H("div", P3, [
		n("div", F3, [L(s)]),
		n("div", {
			class: "vc-alpha-gradient",
			style: He({ background: o.gradientColor })
		}, null, 4),
		n("div", {
			ref: "container",
			class: "vc-alpha-container",
			onMousedown: t[0] ||= (...e) => o.handleMouseDown && o.handleMouseDown(...e),
			onTouchmove: t[1] ||= (...e) => o.handleChange && o.handleChange(...e),
			onTouchstart: t[2] ||= (...e) => o.handleChange && o.handleChange(...e)
		}, [n("div", {
			class: "vc-alpha-pointer",
			style: He({ left: `${o.colors.a * 100}%` })
		}, I3, 4)], 544)
	]);
}, N3.__file = "src/components/alpha/alpha.vue", N3.install = O3;
// node_modules/@ctrl/tinycolor/dist/module/util.js
function L3(e, t) {
	z3(e) && (e = "100%");
	var n = B3(e);
	return e = t === 360 ? e : Math.min(t, Math.max(0, parseFloat(e))), n && (e = parseInt(String(e * t), 10) / 100), Math.abs(e - t) < 1e-6 ? 1 : e = t === 360 ? (e < 0 ? e % t + t : e % t) / parseFloat(String(t)) : e % t / parseFloat(String(t));
}
function R3(e) {
	return Math.min(1, Math.max(0, e));
}
function z3(e) {
	return typeof e == "string" && e.indexOf(".") !== -1 && parseFloat(e) === 1;
}
function B3(e) {
	return typeof e == "string" && e.indexOf("%") !== -1;
}
function V3(e) {
	return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e;
}
function H3(e) {
	return e <= 1 ? `${Number(e) * 100}%` : e;
}
function U3(e) {
	return e.length === 1 ? "0" + e : String(e);
}
// node_modules/@ctrl/tinycolor/dist/module/conversion.js
function W3(e, t, n) {
	return {
		r: L3(e, 255) * 255,
		g: L3(t, 255) * 255,
		b: L3(n, 255) * 255
	};
}
function G3(e, t, n) {
	e = L3(e, 255), t = L3(t, 255), n = L3(n, 255);
	var r = Math.max(e, t, n), i = Math.min(e, t, n), a = 0, o = 0, s = (r + i) / 2;
	if (r === i) o = 0, a = 0;
	else {
		var c = r - i;
		switch (o = s > .5 ? c / (2 - r - i) : c / (r + i), r) {
			case e:
				a = (t - n) / c + (t < n ? 6 : 0);
				break;
			case t:
				a = (n - e) / c + 2;
				break;
			case n: a = (e - t) / c + 4;
		}
		a /= 6;
	}
	return {
		h: a,
		s: o,
		l: s
	};
}
function K3(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * (6 * n) : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function q3(e, t, n) {
	var r, i, a;
	if (e = L3(e, 360), t = L3(t, 100), n = L3(n, 100), t === 0) i = n, a = n, r = n;
	else {
		var o = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - o;
		r = K3(s, o, e + 1 / 3), i = K3(s, o, e), a = K3(s, o, e - 1 / 3);
	}
	return {
		r: r * 255,
		g: i * 255,
		b: a * 255
	};
}
function J3(e, t, n) {
	e = L3(e, 255), t = L3(t, 255), n = L3(n, 255);
	var r = Math.max(e, t, n), i = Math.min(e, t, n), a = 0, o = r, s = r - i, c = r === 0 ? 0 : s / r;
	if (r === i) a = 0;
	else {
		switch (r) {
			case e:
				a = (t - n) / s + (t < n ? 6 : 0);
				break;
			case t:
				a = (n - e) / s + 2;
				break;
			case n: a = (e - t) / s + 4;
		}
		a /= 6;
	}
	return {
		h: a,
		s: c,
		v: o
	};
}
function Y3(e, t, n) {
	e = L3(e, 360) * 6, t = L3(t, 100), n = L3(n, 100);
	var r = Math.floor(e), i = e - r, a = n * (1 - t), o = n * (1 - i * t), s = n * (1 - (1 - i) * t), c = r % 6, l = [
		n,
		o,
		a,
		a,
		s,
		n
	][c], u = [
		s,
		n,
		n,
		o,
		a,
		a
	][c], d = [
		a,
		a,
		s,
		n,
		n,
		o
	][c];
	return {
		r: l * 255,
		g: u * 255,
		b: d * 255
	};
}
function X3(e, t, n, r) {
	var i = [
		U3(Math.round(e).toString(16)),
		U3(Math.round(t).toString(16)),
		U3(Math.round(n).toString(16))
	];
	return r && i[0].startsWith(i[0].charAt(1)) && i[1].startsWith(i[1].charAt(1)) && i[2].startsWith(i[2].charAt(1)) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) : i.join("");
}
function Z3(e, t, n, r, i) {
	var a = [
		U3(Math.round(e).toString(16)),
		U3(Math.round(t).toString(16)),
		U3(Math.round(n).toString(16)),
		U3(Q3(r))
	];
	return i && a[0].startsWith(a[0].charAt(1)) && a[1].startsWith(a[1].charAt(1)) && a[2].startsWith(a[2].charAt(1)) && a[3].startsWith(a[3].charAt(1)) ? a[0].charAt(0) + a[1].charAt(0) + a[2].charAt(0) + a[3].charAt(0) : a.join("");
}
function Q3(e) {
	return Math.round(parseFloat(e) * 255).toString(16);
}
function $3(e) {
	return e6(e) / 255;
}
function e6(e) {
	return parseInt(e, 16);
}
function t6(e) {
	return {
		r: e >> 16,
		g: (e & 65280) >> 8,
		b: e & 255
	};
}
// node_modules/@ctrl/tinycolor/dist/module/css-color-names.js
var n6 = {
	aliceblue: "#f0f8ff",
	antiquewhite: "#faebd7",
	aqua: "#00ffff",
	aquamarine: "#7fffd4",
	azure: "#f0ffff",
	beige: "#f5f5dc",
	bisque: "#ffe4c4",
	black: "#000000",
	blanchedalmond: "#ffebcd",
	blue: "#0000ff",
	blueviolet: "#8a2be2",
	brown: "#a52a2a",
	burlywood: "#deb887",
	cadetblue: "#5f9ea0",
	chartreuse: "#7fff00",
	chocolate: "#d2691e",
	coral: "#ff7f50",
	cornflowerblue: "#6495ed",
	cornsilk: "#fff8dc",
	crimson: "#dc143c",
	cyan: "#00ffff",
	darkblue: "#00008b",
	darkcyan: "#008b8b",
	darkgoldenrod: "#b8860b",
	darkgray: "#a9a9a9",
	darkgreen: "#006400",
	darkgrey: "#a9a9a9",
	darkkhaki: "#bdb76b",
	darkmagenta: "#8b008b",
	darkolivegreen: "#556b2f",
	darkorange: "#ff8c00",
	darkorchid: "#9932cc",
	darkred: "#8b0000",
	darksalmon: "#e9967a",
	darkseagreen: "#8fbc8f",
	darkslateblue: "#483d8b",
	darkslategray: "#2f4f4f",
	darkslategrey: "#2f4f4f",
	darkturquoise: "#00ced1",
	darkviolet: "#9400d3",
	deeppink: "#ff1493",
	deepskyblue: "#00bfff",
	dimgray: "#696969",
	dimgrey: "#696969",
	dodgerblue: "#1e90ff",
	firebrick: "#b22222",
	floralwhite: "#fffaf0",
	forestgreen: "#228b22",
	fuchsia: "#ff00ff",
	gainsboro: "#dcdcdc",
	ghostwhite: "#f8f8ff",
	goldenrod: "#daa520",
	gold: "#ffd700",
	gray: "#808080",
	green: "#008000",
	greenyellow: "#adff2f",
	grey: "#808080",
	honeydew: "#f0fff0",
	hotpink: "#ff69b4",
	indianred: "#cd5c5c",
	indigo: "#4b0082",
	ivory: "#fffff0",
	khaki: "#f0e68c",
	lavenderblush: "#fff0f5",
	lavender: "#e6e6fa",
	lawngreen: "#7cfc00",
	lemonchiffon: "#fffacd",
	lightblue: "#add8e6",
	lightcoral: "#f08080",
	lightcyan: "#e0ffff",
	lightgoldenrodyellow: "#fafad2",
	lightgray: "#d3d3d3",
	lightgreen: "#90ee90",
	lightgrey: "#d3d3d3",
	lightpink: "#ffb6c1",
	lightsalmon: "#ffa07a",
	lightseagreen: "#20b2aa",
	lightskyblue: "#87cefa",
	lightslategray: "#778899",
	lightslategrey: "#778899",
	lightsteelblue: "#b0c4de",
	lightyellow: "#ffffe0",
	lime: "#00ff00",
	limegreen: "#32cd32",
	linen: "#faf0e6",
	magenta: "#ff00ff",
	maroon: "#800000",
	mediumaquamarine: "#66cdaa",
	mediumblue: "#0000cd",
	mediumorchid: "#ba55d3",
	mediumpurple: "#9370db",
	mediumseagreen: "#3cb371",
	mediumslateblue: "#7b68ee",
	mediumspringgreen: "#00fa9a",
	mediumturquoise: "#48d1cc",
	mediumvioletred: "#c71585",
	midnightblue: "#191970",
	mintcream: "#f5fffa",
	mistyrose: "#ffe4e1",
	moccasin: "#ffe4b5",
	navajowhite: "#ffdead",
	navy: "#000080",
	oldlace: "#fdf5e6",
	olive: "#808000",
	olivedrab: "#6b8e23",
	orange: "#ffa500",
	orangered: "#ff4500",
	orchid: "#da70d6",
	palegoldenrod: "#eee8aa",
	palegreen: "#98fb98",
	paleturquoise: "#afeeee",
	palevioletred: "#db7093",
	papayawhip: "#ffefd5",
	peachpuff: "#ffdab9",
	peru: "#cd853f",
	pink: "#ffc0cb",
	plum: "#dda0dd",
	powderblue: "#b0e0e6",
	purple: "#800080",
	rebeccapurple: "#663399",
	red: "#ff0000",
	rosybrown: "#bc8f8f",
	royalblue: "#4169e1",
	saddlebrown: "#8b4513",
	salmon: "#fa8072",
	sandybrown: "#f4a460",
	seagreen: "#2e8b57",
	seashell: "#fff5ee",
	sienna: "#a0522d",
	silver: "#c0c0c0",
	skyblue: "#87ceeb",
	slateblue: "#6a5acd",
	slategray: "#708090",
	slategrey: "#708090",
	snow: "#fffafa",
	springgreen: "#00ff7f",
	steelblue: "#4682b4",
	tan: "#d2b48c",
	teal: "#008080",
	thistle: "#d8bfd8",
	tomato: "#ff6347",
	turquoise: "#40e0d0",
	violet: "#ee82ee",
	wheat: "#f5deb3",
	white: "#ffffff",
	whitesmoke: "#f5f5f5",
	yellow: "#ffff00",
	yellowgreen: "#9acd32"
};
// node_modules/@ctrl/tinycolor/dist/module/format-input.js
function r6(e) {
	var t = {
		r: 0,
		g: 0,
		b: 0
	}, n = 1, r = null, i = null, a = null, o = !1, s = !1;
	return typeof e == "string" && (e = c6(e)), typeof e == "object" && (l6(e.r) && l6(e.g) && l6(e.b) ? (t = W3(e.r, e.g, e.b), o = !0, s = String(e.r).substr(-1) === "%" ? "prgb" : "rgb") : l6(e.h) && l6(e.s) && l6(e.v) ? (r = H3(e.s), i = H3(e.v), t = Y3(e.h, r, i), o = !0, s = "hsv") : l6(e.h) && l6(e.s) && l6(e.l) && (r = H3(e.s), a = H3(e.l), t = q3(e.h, r, a), o = !0, s = "hsl"), Object.prototype.hasOwnProperty.call(e, "a") && (n = e.a)), n = V3(n), {
		ok: o,
		format: e.format || s,
		r: Math.min(255, Math.max(t.r, 0)),
		g: Math.min(255, Math.max(t.g, 0)),
		b: Math.min(255, Math.max(t.b, 0)),
		a: n
	};
}
var i6 = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)", a6 = `[\\s|\\(]+(${i6})[,|\\s]+(${i6})[,|\\s]+(${i6})\\s*\\)?`, o6 = `[\\s|\\(]+(${i6})[,|\\s]+(${i6})[,|\\s]+(${i6})[,|\\s]+(${i6})\\s*\\)?`, s6 = {
	CSS_UNIT: new RegExp(i6),
	rgb: RegExp("rgb" + a6),
	rgba: RegExp("rgba" + o6),
	hsl: RegExp("hsl" + a6),
	hsla: RegExp("hsla" + o6),
	hsv: RegExp("hsv" + a6),
	hsva: RegExp("hsva" + o6),
	hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
	hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
};
function c6(e) {
	if (e = e.trim().toLowerCase(), e.length === 0) return !1;
	var t = !1;
	if (n6[e]) e = n6[e], t = !0;
	else if (e === "transparent") return {
		r: 0,
		g: 0,
		b: 0,
		a: 0,
		format: "name"
	};
	var n = s6.rgb.exec(e);
	return n ? {
		r: n[1],
		g: n[2],
		b: n[3]
	} : (n = s6.rgba.exec(e)) ? {
		r: n[1],
		g: n[2],
		b: n[3],
		a: n[4]
	} : (n = s6.hsl.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3]
	} : (n = s6.hsla.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3],
		a: n[4]
	} : (n = s6.hsv.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3]
	} : (n = s6.hsva.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3],
		a: n[4]
	} : (n = s6.hex8.exec(e)) ? {
		r: e6(n[1]),
		g: e6(n[2]),
		b: e6(n[3]),
		a: $3(n[4]),
		format: t ? "name" : "hex8"
	} : (n = s6.hex6.exec(e)) ? {
		r: e6(n[1]),
		g: e6(n[2]),
		b: e6(n[3]),
		format: t ? "name" : "hex"
	} : (n = s6.hex4.exec(e)) ? {
		r: e6(n[1] + n[1]),
		g: e6(n[2] + n[2]),
		b: e6(n[3] + n[3]),
		a: $3(n[4] + n[4]),
		format: t ? "name" : "hex8"
	} : (n = s6.hex3.exec(e)) ? {
		r: e6(n[1] + n[1]),
		g: e6(n[2] + n[2]),
		b: e6(n[3] + n[3]),
		format: t ? "name" : "hex"
	} : !1;
}
function l6(e) {
	return !!s6.CSS_UNIT.exec(String(e));
}
// node_modules/@ctrl/tinycolor/dist/module/index.js
var u6 = function() {
	function e(t, n) {
		if (t === void 0 && (t = ""), n === void 0 && (n = {}), t instanceof e) return t;
		typeof t == "number" && (t = t6(t)), this.originalInput = t;
		var r = r6(t);
		this.originalInput = t, this.r = r.r, this.g = r.g, this.b = r.b, this.a = r.a, this.roundA = Math.round(100 * this.a) / 100, this.format = n.format ?? r.format, this.gradientType = n.gradientType, this.r < 1 && (this.r = Math.round(this.r)), this.g < 1 && (this.g = Math.round(this.g)), this.b < 1 && (this.b = Math.round(this.b)), this.isValid = r.ok;
	}
	return e.prototype.isDark = function() {
		return this.getBrightness() < 128;
	}, e.prototype.isLight = function() {
		return !this.isDark();
	}, e.prototype.getBrightness = function() {
		var e = this.toRgb();
		return (e.r * 299 + e.g * 587 + e.b * 114) / 1e3;
	}, e.prototype.getLuminance = function() {
		var e = this.toRgb(), t, n, r, i = e.r / 255, a = e.g / 255, o = e.b / 255;
		return t = i <= .03928 ? i / 12.92 : ((i + .055) / 1.055) ** 2.4, n = a <= .03928 ? a / 12.92 : ((a + .055) / 1.055) ** 2.4, r = o <= .03928 ? o / 12.92 : ((o + .055) / 1.055) ** 2.4, .2126 * t + .7152 * n + .0722 * r;
	}, e.prototype.getAlpha = function() {
		return this.a;
	}, e.prototype.setAlpha = function(e) {
		return this.a = V3(e), this.roundA = Math.round(100 * this.a) / 100, this;
	}, e.prototype.isMonochrome = function() {
		return this.toHsl().s === 0;
	}, e.prototype.toHsv = function() {
		var e = J3(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			v: e.v,
			a: this.a
		};
	}, e.prototype.toHsvString = function() {
		var e = J3(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.v * 100);
		return this.a === 1 ? `hsv(${t}, ${n}%, ${r}%)` : `hsva(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHsl = function() {
		var e = G3(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			l: e.l,
			a: this.a
		};
	}, e.prototype.toHslString = function() {
		var e = G3(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.l * 100);
		return this.a === 1 ? `hsl(${t}, ${n}%, ${r}%)` : `hsla(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHex = function(e) {
		return e === void 0 && (e = !1), X3(this.r, this.g, this.b, e);
	}, e.prototype.toHexString = function(e) {
		return e === void 0 && (e = !1), "#" + this.toHex(e);
	}, e.prototype.toHex8 = function(e) {
		return e === void 0 && (e = !1), Z3(this.r, this.g, this.b, this.a, e);
	}, e.prototype.toHex8String = function(e) {
		return e === void 0 && (e = !1), "#" + this.toHex8(e);
	}, e.prototype.toHexShortString = function(e) {
		return e === void 0 && (e = !1), this.a === 1 ? this.toHexString(e) : this.toHex8String(e);
	}, e.prototype.toRgb = function() {
		return {
			r: Math.round(this.r),
			g: Math.round(this.g),
			b: Math.round(this.b),
			a: this.a
		};
	}, e.prototype.toRgbString = function() {
		var e = Math.round(this.r), t = Math.round(this.g), n = Math.round(this.b);
		return this.a === 1 ? `rgb(${e}, ${t}, ${n})` : `rgba(${e}, ${t}, ${n}, ${this.roundA})`;
	}, e.prototype.toPercentageRgb = function() {
		var e = function(e) {
			return `${Math.round(L3(e, 255) * 100)}%`;
		};
		return {
			r: e(this.r),
			g: e(this.g),
			b: e(this.b),
			a: this.a
		};
	}, e.prototype.toPercentageRgbString = function() {
		var e = function(e) {
			return Math.round(L3(e, 255) * 100);
		};
		return this.a === 1 ? `rgb(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%)` : `rgba(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%, ${this.roundA})`;
	}, e.prototype.toName = function() {
		if (this.a === 0) return "transparent";
		if (this.a < 1) return !1;
		for (var e = "#" + X3(this.r, this.g, this.b, !1), t = 0, n = Object.entries(n6); t < n.length; t++) {
			var r = n[t], i = r[0];
			if (e === r[1]) return i;
		}
		return !1;
	}, e.prototype.toString = function(e) {
		var t = !!e;
		e ??= this.format;
		var n = !1, r = this.a < 1 && this.a >= 0;
		return !t && r && (e.startsWith("hex") || e === "name") ? e === "name" && this.a === 0 ? this.toName() : this.toRgbString() : (e === "rgb" && (n = this.toRgbString()), e === "prgb" && (n = this.toPercentageRgbString()), (e === "hex" || e === "hex6") && (n = this.toHexString()), e === "hex3" && (n = this.toHexString(!0)), e === "hex4" && (n = this.toHex8String(!0)), e === "hex8" && (n = this.toHex8String()), e === "name" && (n = this.toName()), e === "hsl" && (n = this.toHslString()), e === "hsv" && (n = this.toHsvString()), n || this.toHexString());
	}, e.prototype.toNumber = function() {
		return (Math.round(this.r) << 16) + (Math.round(this.g) << 8) + Math.round(this.b);
	}, e.prototype.clone = function() {
		return new e(this.toString());
	}, e.prototype.lighten = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.l += t / 100, n.l = R3(n.l), new e(n);
	}, e.prototype.brighten = function(t) {
		t === void 0 && (t = 10);
		var n = this.toRgb();
		return n.r = Math.max(0, Math.min(255, n.r - Math.round(255 * -(t / 100)))), n.g = Math.max(0, Math.min(255, n.g - Math.round(255 * -(t / 100)))), n.b = Math.max(0, Math.min(255, n.b - Math.round(255 * -(t / 100)))), new e(n);
	}, e.prototype.darken = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.l -= t / 100, n.l = R3(n.l), new e(n);
	}, e.prototype.tint = function(e) {
		return e === void 0 && (e = 10), this.mix("white", e);
	}, e.prototype.shade = function(e) {
		return e === void 0 && (e = 10), this.mix("black", e);
	}, e.prototype.desaturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s -= t / 100, n.s = R3(n.s), new e(n);
	}, e.prototype.saturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s += t / 100, n.s = R3(n.s), new e(n);
	}, e.prototype.greyscale = function() {
		return this.desaturate(100);
	}, e.prototype.spin = function(t) {
		var n = this.toHsl(), r = (n.h + t) % 360;
		return n.h = r < 0 ? 360 + r : r, new e(n);
	}, e.prototype.mix = function(t, n) {
		n === void 0 && (n = 50);
		var r = this.toRgb(), i = new e(t).toRgb(), a = n / 100;
		return new e({
			r: (i.r - r.r) * a + r.r,
			g: (i.g - r.g) * a + r.g,
			b: (i.b - r.b) * a + r.b,
			a: (i.a - r.a) * a + r.a
		});
	}, e.prototype.analogous = function(t, n) {
		t === void 0 && (t = 6), n === void 0 && (n = 30);
		var r = this.toHsl(), i = 360 / n, a = [this];
		for (r.h = (r.h - (i * t >> 1) + 720) % 360; --t;) r.h = (r.h + i) % 360, a.push(new e(r));
		return a;
	}, e.prototype.complement = function() {
		var t = this.toHsl();
		return t.h = (t.h + 180) % 360, new e(t);
	}, e.prototype.monochromatic = function(t) {
		t === void 0 && (t = 6);
		for (var n = this.toHsv(), r = n.h, i = n.s, a = n.v, o = [], s = 1 / t; t--;) o.push(new e({
			h: r,
			s: i,
			v: a
		})), a = (a + s) % 1;
		return o;
	}, e.prototype.splitcomplement = function() {
		var t = this.toHsl(), n = t.h;
		return [
			this,
			new e({
				h: (n + 72) % 360,
				s: t.s,
				l: t.l
			}),
			new e({
				h: (n + 216) % 360,
				s: t.s,
				l: t.l
			})
		];
	}, e.prototype.onBackground = function(t) {
		var n = this.toRgb(), r = new e(t).toRgb(), i = n.a + r.a * (1 - n.a);
		return new e({
			r: (n.r * n.a + r.r * r.a * (1 - n.a)) / i,
			g: (n.g * n.a + r.g * r.a * (1 - n.a)) / i,
			b: (n.b * n.a + r.b * r.a * (1 - n.a)) / i,
			a: i
		});
	}, e.prototype.triad = function() {
		return this.polyad(3);
	}, e.prototype.tetrad = function() {
		return this.polyad(4);
	}, e.prototype.polyad = function(t) {
		for (var n = this.toHsl(), r = n.h, i = [this], a = 360 / t, o = 1; o < t; o++) i.push(new e({
			h: (r + o * a) % 360,
			s: n.s,
			l: n.l
		}));
		return i;
	}, e.prototype.equals = function(t) {
		return this.toRgbString() === new e(t).toRgbString();
	}, e;
}();
// node_modules/@ckpack/vue-color/libs/mixin/color.js
function d6(...e) {
	return new u6(...e);
}
function f6(e, t) {
	let n = e && e.a, r;
	r = e && e.hsl ? d6(e.hsl) : e && e.hex && e.hex.length > 0 ? d6(e.hex) : e && e.hsv ? d6(e.hsv) : e && e.rgba ? d6(e.rgba) : e && e.rgb ? d6(e.rgb) : d6(e), r && (r._a === void 0 || r._a === null) && r.setAlpha(n || r.getAlpha());
	let i = r.toHsl(), a = r.toHsv();
	return i.s === 0 && (a.h = i.h = e.h || e.hsl && e.hsl.h || t || 0), a.v < .0164 && (a.h = e.h || e.hsv && e.hsv.h || 0, a.s = e.s || e.hsv && e.hsv.s || 0), i.l < .01 && (i.h = e.h || e.hsl && e.hsl.h || 0, i.s = e.s || e.hsl && e.hsl.s || 0), {
		hsl: i,
		hex: r.toHexString().toUpperCase(),
		hex8: r.toHex8String().toUpperCase(),
		rgba: r.toRgb(),
		hsv: a,
		oldHue: e.h || t || i.h,
		source: e.source,
		a: r.getAlpha()
	};
}
var p6 = {
	model: {
		prop: "modelValue",
		event: "update:modelValue"
	},
	props: ["modelValue"],
	data() {
		return { val: f6(this.modelValue) };
	},
	computed: { colors: {
		get() {
			return this.val;
		},
		set(e) {
			this.val = e, this.$emit("update:modelValue", e);
		}
	} },
	watch: { modelValue(e) {
		this.val = f6(e);
	} },
	methods: {
		colorChange(e, t) {
			this.oldHue = this.colors.hsl.h, this.colors = f6(e, t || this.oldHue);
		},
		isValidHex(e) {
			return d6(e).isValid;
		},
		simpleCheckForValidColor(e) {
			let t = [
				"r",
				"g",
				"b",
				"a",
				"h",
				"s",
				"l",
				"v"
			], n = 0, r = 0;
			for (let i = 0; i < t.length; i++) {
				let a = t[i];
				e[a] && (n++, isNaN(e[a]) || r++);
			}
			if (n === r) return e;
		},
		paletteUpperCase(e) {
			return e.map((e) => e.toUpperCase());
		},
		isTransparent(e) {
			return d6(e).getAlpha() === 0;
		}
	}
}, m6 = {
	name: "EditableInput",
	props: {
		label: String,
		labelText: String,
		desc: String,
		value: [String, Number],
		max: Number,
		min: Number,
		arrowOffset: {
			type: Number,
			default: 1
		}
	},
	computed: {
		val: {
			get() {
				return this.value;
			},
			set(e) {
				if (this.max !== void 0 && +e > this.max) this.$refs.input.value = this.max;
				else return e;
			}
		},
		labelId() {
			return `input__label__${this.label}__${Math.random().toString().slice(2, 5)}`;
		},
		labelSpanText() {
			return this.labelText || this.label;
		}
	},
	methods: {
		update(e) {
			this.handleChange(e.target.value);
		},
		handleChange(e) {
			let t = {};
			t[this.label] = e, (t.hex === void 0 && t["#"] === void 0 || e.length > 5) && this.$emit("change", t);
		},
		handleKeyDown(e) {
			let { val: t } = this, n = Number(t);
			if (n) {
				let r = this.arrowOffset || 1;
				e.keyCode === 38 && (t = n + r, this.handleChange(t), e.preventDefault()), e.keyCode === 40 && (t = n - r, this.handleChange(t), e.preventDefault());
			}
		}
	}
}, h6 = { class: "vc-editable-input" }, g6 = ["aria-labelledby"], _6 = ["id", "for"], v6 = { class: "vc-input__desc" };
D3(".vc-editable-input{position:relative}.vc-input__input{border:0;outline:none;padding:0}.vc-input__label{text-transform:capitalize}"), m6.render = function(e, t, r, i, a, o) {
	return Y(), H("div", h6, [
		X(n("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.val = e,
			"aria-labelledby": o.labelId,
			class: "vc-input__input",
			onKeydown: t[1] ||= (...e) => o.handleKeyDown && o.handleKeyDown(...e),
			onInput: t[2] ||= (...e) => o.update && o.update(...e)
		}, null, 40, g6), [[O, o.val]]),
		n("span", {
			id: o.labelId,
			for: r.label,
			class: "vc-input__label"
		}, G(o.labelSpanText), 9, _6),
		n("span", v6, G(r.desc), 1)
	]);
}, m6.__file = "src/components/editable-input/editable-input.vue", m6.install = O3;
// node_modules/@ckpack/vue-color/libs/utils/utils.js
function y6(e, t, n) {
	return t < n ? e < t ? t : e > n ? n : e : e < n ? n : e > t ? t : e;
}
// node_modules/@ckpack/vue-color/libs/components/saturation/index.js
var b6 = {
	name: "Saturation",
	props: { value: Object },
	computed: {
		colors() {
			return this.value;
		},
		bgColor() {
			return `hsl(${this.colors.hsv.h}, 100%, 50%)`;
		},
		pointerTop() {
			return `${-(this.colors.hsv.v * 100) + 1 + 100}%`;
		},
		pointerLeft() {
			return `${this.colors.hsv.s * 100}%`;
		}
	},
	methods: {
		handleChange(e, t) {
			!t && e.preventDefault();
			let { container: n } = this.$refs;
			if (!n) return;
			let r = n.clientWidth, i = n.clientHeight, a = n.getBoundingClientRect().left + window.pageXOffset, o = n.getBoundingClientRect().top + window.pageYOffset, s = e.pageX || (e.touches ? e.touches[0].pageX : 0), c = e.pageY || (e.touches ? e.touches[0].pageY : 0), l = y6(s - a, 0, r), u = y6(c - o, 0, i), d = l / r, f = y6(-(u / i) + 1, 0, 1);
			this.onChange({
				h: this.colors.hsv.h,
				s: d,
				v: f,
				a: this.colors.hsv.a,
				source: "hsva"
			});
		},
		onChange(e) {
			this.$emit("change", e);
		},
		handleMouseDown(e) {
			window.addEventListener("mousemove", this.handleChange), window.addEventListener("mouseup", this.handleChange), window.addEventListener("mouseup", this.handleMouseUp);
		},
		handleMouseUp(e) {
			this.unbindEventListeners();
		},
		unbindEventListeners() {
			window.removeEventListener("mousemove", this.handleChange), window.removeEventListener("mouseup", this.handleChange), window.removeEventListener("mouseup", this.handleMouseUp);
		}
	}
}, x6 = /*#__PURE__*/ n("div", { class: "vc-saturation--white" }, null, -1), S6 = /*#__PURE__*/ n("div", { class: "vc-saturation--black" }, null, -1), C6 = [/* @__PURE__ */ n("div", { class: "vc-saturation-circle" }, null, -1)];
D3(".vc-saturation,.vc-saturation--black,.vc-saturation--white{bottom:0;cursor:pointer;left:0;position:absolute;right:0;top:0}.vc-saturation--white{background:linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.vc-saturation--black{background:linear-gradient(0deg,#000,transparent)}.vc-saturation-pointer{cursor:pointer;position:absolute}.vc-saturation-circle{border-radius:50%;box-shadow:0 0 0 1.5px #fff,inset 0 0 1px 1px rgba(0,0,0,.3),0 0 1px 2px rgba(0,0,0,.4);cursor:head;height:4px;transform:translate(-2px,-2px);width:4px}"), b6.render = function(e, t, r, i, a, o) {
	return Y(), H("div", {
		ref: "container",
		class: "vc-saturation",
		style: He({ background: o.bgColor }),
		onMousedown: t[0] ||= (...e) => o.handleMouseDown && o.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => o.handleChange && o.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => o.handleChange && o.handleChange(...e)
	}, [
		x6,
		S6,
		n("div", {
			class: "vc-saturation-pointer",
			style: He({
				top: o.pointerTop,
				left: o.pointerLeft
			})
		}, C6, 4)
	], 36);
}, b6.__file = "src/components/saturation/saturation.vue", b6.install = O3;
// node_modules/@ckpack/vue-color/libs/components/hue/index.js
var w6 = {
	name: "Hue",
	props: {
		value: Object,
		direction: {
			type: String,
			default: "horizontal"
		}
	},
	data() {
		return {
			oldHue: 0,
			pullDirection: ""
		};
	},
	computed: {
		colors() {
			return this.value;
		},
		directionClass() {
			return {
				"vc-hue--horizontal": this.direction === "horizontal",
				"vc-hue--vertical": this.direction === "vertical"
			};
		},
		pointerTop() {
			return this.direction === "vertical" ? this.colors.hsl.h === 0 && this.pullDirection === "right" ? 0 : `${-(this.colors.hsl.h * 100 / 360) + 100}%` : 0;
		},
		pointerLeft() {
			return this.direction === "vertical" ? 0 : this.colors.hsl.h === 0 && this.pullDirection === "right" ? "100%" : `${this.colors.hsl.h * 100 / 360}%`;
		}
	},
	watch: { value: {
		handler(e, t) {
			let { h: n } = e.hsl;
			n !== 0 && n - this.oldHue > 0 && (this.pullDirection = "right"), n !== 0 && n - this.oldHue < 0 && (this.pullDirection = "left"), this.oldHue = n;
		},
		deep: !0,
		immediate: !0
	} },
	methods: {
		handleChange(e, t) {
			!t && e.preventDefault();
			let { container: n } = this.$refs;
			if (!n) return;
			let r = n.clientWidth, i = n.clientHeight, a = n.getBoundingClientRect().left + window.pageXOffset, o = n.getBoundingClientRect().top + window.pageYOffset, s = e.pageX || (e.touches ? e.touches[0].pageX : 0), c = e.pageY || (e.touches ? e.touches[0].pageY : 0), l = s - a, u = c - o, d, f;
			this.direction === "vertical" ? (u < 0 ? d = 360 : u > i ? d = 0 : (f = -(u * 100 / i) + 100, d = 360 * f / 100), this.colors.hsl.h !== d && this.$emit("change", {
				h: d,
				s: this.colors.hsl.s,
				l: this.colors.hsl.l,
				a: this.colors.hsl.a,
				source: "hsl"
			})) : (l < 0 ? d = 0 : l > r ? d = 360 : (f = l * 100 / r, d = 360 * f / 100), this.colors.hsl.h !== d && this.$emit("change", {
				h: d,
				s: this.colors.hsl.s,
				l: this.colors.hsl.l,
				a: this.colors.hsl.a,
				source: "hsl"
			}));
		},
		handleMouseDown(e) {
			this.handleChange(e, !0), window.addEventListener("mousemove", this.handleChange), window.addEventListener("mouseup", this.handleChange), window.addEventListener("mouseup", this.handleMouseUp);
		},
		handleMouseUp(e) {
			this.unbindEventListeners();
		},
		unbindEventListeners() {
			window.removeEventListener("mousemove", this.handleChange), window.removeEventListener("mouseup", this.handleChange), window.removeEventListener("mouseup", this.handleMouseUp);
		}
	}
}, T6 = ["aria-valuenow"], E6 = [/* @__PURE__ */ n("div", { class: "vc-hue-picker" }, null, -1)];
D3(".vc-hue{border-radius:2px;bottom:0;left:0;position:absolute;right:0;top:0}.vc-hue--horizontal{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue--vertical{background:linear-gradient(0deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue-container{cursor:pointer;height:100%;margin:0 2px;position:relative}.vc-hue-pointer{position:absolute;z-index:2}.vc-hue-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), w6.render = function(e, t, r, i, a, o) {
	return Y(), H("div", { class: q(["vc-hue", [o.directionClass]]) }, [n("div", {
		ref: "container",
		class: "vc-hue-container",
		role: "slider",
		"aria-valuenow": o.colors.hsl.h,
		"aria-valuemin": "0",
		"aria-valuemax": "360",
		onMousedown: t[0] ||= (...e) => o.handleMouseDown && o.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => o.handleChange && o.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => o.handleChange && o.handleChange(...e)
	}, [n("div", {
		class: "vc-hue-pointer",
		style: He({
			top: o.pointerTop,
			left: o.pointerLeft
		}),
		role: "presentation"
	}, E6, 4)], 40, T6)], 2);
}, w6.__file = "src/components/hue/hue.vue", w6.install = O3;
// node_modules/@ckpack/vue-color/libs/components/chrome/index.js
var D6 = {
	name: "Chrome",
	components: {
		Saturation: b6,
		Hue: w6,
		Alpha: N3,
		EdIn: m6,
		Checkboard: A3
	},
	mixins: [p6],
	props: {
		disableAlpha: {
			type: Boolean,
			default: !1
		},
		disableFields: {
			type: Boolean,
			default: !1
		},
		format: {
			type: String,
			default: "hex"
		}
	},
	data() {
		return {
			fieldsIndex: "hex",
			highlight: !1
		};
	},
	computed: {
		hsl() {
			let { h: e, s: t, l: n } = this.colors.hsl;
			return {
				h: e.toFixed(),
				s: `${(t * 100).toFixed()}%`,
				l: `${(n * 100).toFixed()}%`
			};
		},
		activeColor() {
			let { rgba: e } = this.colors;
			return `rgba(${[
				e.r,
				e.g,
				e.b,
				e.a
			].join(",")})`;
		},
		hasAlpha() {
			return this.colors.a < 1;
		}
	},
	watch: { format: {
		handler(e) {
			this.fieldsIndex = e;
		},
		immediate: !0
	} },
	methods: {
		childChange(e) {
			this.colorChange(e);
		},
		inputChange(e) {
			if (e) {
				if (e.hex) this.isValidHex(e.hex) && this.colorChange({
					hex: e.hex,
					source: "hex"
				});
				else if (e.r || e.g || e.b || e.a) this.colorChange({
					r: e.r || this.colors.rgba.r,
					g: e.g || this.colors.rgba.g,
					b: e.b || this.colors.rgba.b,
					a: e.a || this.colors.rgba.a,
					source: "rgba"
				});
				else if (e.h || e.s || e.l) {
					let t = e.s ? e.s.replace("%", "") / 100 : this.colors.hsl.s, n = e.l ? e.l.replace("%", "") / 100 : this.colors.hsl.l;
					this.colorChange({
						h: e.h || this.colors.hsl.h,
						s: t,
						l: n,
						source: "hsl"
					});
				}
			}
		},
		toggleViews() {
			switch (this.fieldsIndex) {
				case "hex":
					this.fieldsIndex = `rgb${this.disableAlpha ? "" : "a"}`;
					break;
				case "rgb":
				case "rgba":
					this.fieldsIndex = `hsl${this.disableAlpha ? "" : "a"}`;
					break;
				default: this.fieldsIndex = "hex";
			}
			this.$emit("update:format", this.fieldsIndex);
		},
		showHighlight() {
			this.highlight = !0;
		},
		hideHighlight() {
			this.highlight = !1;
		}
	}
}, O6 = { class: "vc-chrome-saturation-wrap" }, k6 = { class: "vc-chrome-body" }, A6 = { class: "vc-chrome-controls" }, j6 = { class: "vc-chrome-color-wrap" }, M6 = ["aria-label"], N6 = { class: "vc-chrome-sliders" }, P6 = { class: "vc-chrome-hue-wrap" }, F6 = {
	key: 0,
	class: "vc-chrome-alpha-wrap"
}, I6 = {
	key: 0,
	class: "vc-chrome-fields-wrap"
}, L6 = { class: "vc-chrome-fields" }, R6 = { class: "vc-chrome-field" }, z6 = { class: "vc-chrome-fields" }, B6 = { class: "vc-chrome-field" }, V6 = { class: "vc-chrome-field" }, H6 = { class: "vc-chrome-field" }, U6 = {
	key: 0,
	class: "vc-chrome-field"
}, W6 = { class: "vc-chrome-fields" }, G6 = { class: "vc-chrome-field" }, K6 = { class: "vc-chrome-field" }, q6 = { class: "vc-chrome-field" }, J6 = {
	key: 0,
	class: "vc-chrome-field"
}, Y6 = { class: "vc-chrome-toggle-icon" }, X6 = [/* @__PURE__ */ n("path", {
	fill: "#333",
	d: "M12,18.17L8.83,15L7.42,16.41L12,21L16.59,16.41L15.17,15M12,5.83L15.17,9L16.58,7.59L12,3L7.41,7.59L8.83,9L12,5.83Z"
}, null, -1)], Z6 = { class: "vc-chrome-toggle-icon-highlight" };
// node_modules/@nextcloud/vue/dist/chunks/colors.mjs
D3(".vc-chrome{background:#fff;background-color:#fff;border-radius:2px;box-shadow:0 0 2px rgba(0,0,0,.3),0 4px 8px rgba(0,0,0,.3);box-sizing:initial;font-family:Menlo;width:225px}.vc-chrome-controls{display:flex}.vc-chrome-color-wrap{position:relative;width:36px}.vc-chrome-active-color{border-radius:15px;height:30px;overflow:hidden;position:relative;width:30px;z-index:1}.vc-chrome-color-wrap .vc-checkerboard{background-size:auto;border-radius:15px;height:30px;width:30px}.vc-chrome-sliders{flex:1}.vc-chrome-fields-wrap{display:flex;padding-top:16px}.vc-chrome-fields{display:flex;flex:1;margin-left:-6px}.vc-chrome-field{padding-left:6px;width:100%}.vc-chrome-toggle-btn{position:relative;text-align:right;width:32px}.vc-chrome-toggle-icon{cursor:pointer;margin-right:-4px;margin-top:12px;position:relative;z-index:2}.vc-chrome-toggle-icon-highlight{background:#eee;border-radius:4px;height:28px;left:12px;position:absolute;top:10px;width:24px}.vc-chrome-hue-wrap{margin-bottom:8px}.vc-chrome-alpha-wrap,.vc-chrome-hue-wrap{height:10px;position:relative}.vc-chrome-alpha-wrap .vc-alpha-gradient,.vc-chrome-hue-wrap .vc-hue{border-radius:2px}.vc-chrome-alpha-wrap .vc-alpha-picker,.vc-chrome-hue-wrap .vc-hue-picker{background-color:#f8f8f8;border-radius:6px;box-shadow:0 1px 4px 0 rgba(0,0,0,.37);height:12px;transform:translate(-6px,-2px);width:12px}.vc-chrome-body{background-color:#fff;padding:16px 16px 12px}.vc-chrome-saturation-wrap{border-radius:2px 2px 0 0;overflow:hidden;padding-bottom:55%;position:relative;width:100%}.vc-chrome-saturation-wrap .vc-saturation-circle{height:12px;width:12px}.vc-chrome-fields .vc-input__input{border:none;border-radius:2px;box-shadow:inset 0 0 0 1px #dadada;color:#333;font-size:11px;height:21px;text-align:center;width:100%}.vc-chrome-fields .vc-input__label{color:#969696;display:block;font-size:11px;line-height:11px;margin-top:12px;text-align:center;text-transform:uppercase}.vc-chrome__disable-alpha .vc-chrome-active-color{height:18px;width:18px}.vc-chrome__disable-alpha .vc-chrome-color-wrap{width:30px}.vc-chrome__disable-alpha .vc-chrome-hue-wrap{margin-bottom:4px;margin-top:4px}"), D6.render = function(e, t, r, i, a, o) {
	let s = be("Saturation"), c = be("Checkboard"), l = be("Hue"), u = be("Alpha"), d = be("EdIn");
	return Y(), H("div", {
		role: "application",
		"aria-label": "Chrome color picker",
		class: q(["vc-chrome", [r.disableAlpha ? "vc-chrome__disable-alpha" : ""]])
	}, [n("div", O6, [L(s, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), n("div", k6, [n("div", A6, [n("div", j6, [n("div", {
		"aria-label": `current color is ${e.colors.hex}`,
		class: "vc-chrome-active-color",
		style: He({ background: o.activeColor })
	}, null, 12, M6), r.disableAlpha ? J("v-if", !0) : (Y(), R(c, { key: 0 }))]), n("div", N6, [n("div", P6, [L(l, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), r.disableAlpha ? J("v-if", !0) : (Y(), H("div", F6, [L(u, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]))])]), r.disableFields ? J("v-if", !0) : (Y(), H("div", I6, [
		X(n("div", L6, [J(" hex "), n("div", R6, [o.hasAlpha ? J("v-if", !0) : (Y(), R(d, {
			key: 0,
			label: "hex",
			value: e.colors.hex,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])), o.hasAlpha ? (Y(), R(d, {
			key: 1,
			label: "hex",
			value: e.colors.hex8,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])) : J("v-if", !0)])], 512), [[wt, a.fieldsIndex === "hex"]]),
		X(n("div", z6, [
			J(" rgba "),
			n("div", B6, [L(d, {
				label: "r",
				value: e.colors.rgba.r,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", V6, [L(d, {
				label: "g",
				value: e.colors.rgba.g,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", H6, [L(d, {
				label: "b",
				value: e.colors.rgba.b,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? J("v-if", !0) : (Y(), H("div", U6, [L(d, {
				label: "a",
				value: e.colors.a,
				"arrow-offset": .01,
				max: 1,
				onChange: o.inputChange
			}, null, 8, [
				"value",
				"arrow-offset",
				"onChange"
			])]))
		], 512), [[wt, ["rgb", "rgba"].includes(a.fieldsIndex)]]),
		X(n("div", W6, [
			J(" hsla "),
			n("div", G6, [L(d, {
				label: "h",
				value: o.hsl.h,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", K6, [L(d, {
				label: "s",
				value: o.hsl.s,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", q6, [L(d, {
				label: "l",
				value: o.hsl.l,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? J("v-if", !0) : (Y(), H("div", J6, [L(d, {
				label: "a",
				value: e.colors.a,
				"arrow-offset": .01,
				max: 1,
				onChange: o.inputChange
			}, null, 8, [
				"value",
				"arrow-offset",
				"onChange"
			])]))
		], 512), [[wt, ["hsl", "hsla"].includes(a.fieldsIndex)]]),
		J(" btn "),
		n("div", {
			class: "vc-chrome-toggle-btn",
			role: "button",
			"aria-label": "Change another color definition",
			onClick: t[3] ||= (...e) => o.toggleViews && o.toggleViews(...e)
		}, [n("div", Y6, [(Y(), H("svg", {
			style: {
				width: "24px",
				height: "24px"
			},
			viewBox: "0 0 24 24",
			onMouseover: t[0] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseenter: t[1] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseout: t[2] ||= (...e) => o.hideHighlight && o.hideHighlight(...e)
		}, X6, 32))]), X(n("div", Z6, null, 512), [[wt, a.highlight]])]),
		J(" btn ")
	]))])], 2);
}, D6.__file = "src/components/chrome/chrome.vue", D6.install = O3, e(yt);
var Q6 = class {
	constructor(e, t, n, r) {
		this.r = e, this.g = t, this.b = n, this.name = r, this.r = Math.min(e, 255), this.g = Math.min(t, 255), this.b = Math.min(n, 255), this.name = r;
	}
	r;
	g;
	b;
	name;
	get color() {
		let e = (e) => `00${e.toString(16)}`.slice(-2);
		return `#${e(this.r)}${e(this.g)}${e(this.b)}`;
	}
}, $6 = new Q6(182, 70, 157, z("Purple")), eb = new Q6(221, 203, 85, z("Gold")), tb = new Q6(0, 130, 201, z("Nextcloud blue")), nb = new Q6(0, 0, 0, z("Black")), rb = new Q6(255, 255, 255, z("White")), ib = [
	$6,
	new Q6(191, 103, 139, z("Rosy brown")),
	new Q6(201, 136, 121, z("Feldspar")),
	new Q6(211, 169, 103, z("Whiskey")),
	eb,
	new Q6(165, 184, 114, z("Olivine")),
	new Q6(110, 166, 143, z("Acapulco")),
	new Q6(55, 148, 172, z("Boston Blue")),
	tb,
	new Q6(45, 115, 190, z("Mariner")),
	new Q6(91, 100, 179, z("Blue Violet")),
	new Q6(136, 85, 168, z("Deluge"))
];
// node_modules/@nextcloud/vue/dist/chunks/NcColorPicker.mjs
e(Mt);
var ab = ["aria-label"], ob = {
	key: 0,
	class: "color-picker__simple"
}, sb = [
	"aria-label",
	"name",
	"checked",
	"onClick"
], cb = ["title"], lb = [
	"aria-label",
	"name",
	"checked"
], ub = {
	key: 0,
	class: "color-picker__navigation"
}, db = /* @__PURE__ */ xt(/* @__PURE__ */ W({
	__name: "NcColorPicker",
	props: /* @__PURE__ */ Ze({
		advancedFields: { type: Boolean },
		clearable: { type: Boolean },
		container: { default: "body" },
		palette: { default: () => [] },
		paletteOnly: { type: Boolean }
	}, {
		modelValue: { required: !0 },
		modelModifiers: {},
		open: { type: Boolean },
		openModifiers: {}
	}),
	emits: /* @__PURE__ */ Ze(["submit", "closed"], ["update:modelValue", "update:open"]),
	setup(e, { emit: t }) {
		let r = ce(e, "modelValue"), i = ce(e, "open"), a = e, o = t, s = /^#([a-f0-9]{3}|[a-f0-9]{6})$/i, c = oe(), l = T(!1), d = j(() => {
			let e = a.palette;
			for (let t of e) if (typeof t == "string" && !t.match(s) || typeof t == "object" && !t.color?.match(s)) {
				st.error("[NcColorPicker] Invalid palette passed", { color: t }), e = [];
				break;
			}
			return e.length === 0 && (e = a.clearable ? [
				...ib,
				nb,
				rb
			] : [...ib]), e.map((e) => ({
				color: typeof e == "object" ? e.color : e,
				name: typeof e == "object" && e.name ? e.name : z("A color with a HEX value {hex}", { hex: typeof e == "string" ? e : e.color })
			}));
		});
		function f(e) {
			o("submit", r.value), e(), l.value = !1;
		}
		function p(e) {
			e = typeof e == "string" ? e : e.color, a.clearable && r.value === e ? r.value = void 0 : r.value = e;
		}
		function m(e) {
			r.value = e.hex;
		}
		function h(e) {
			return g(e) > .5 ? nb.color : rb.color;
		}
		function g(e) {
			let [t, n, r] = _(e);
			return (.2126 * t + .7152 * n + .0722 * r) / 255;
		}
		function _(e) {
			let t = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(e);
			return t ? [
				parseInt(t[1], 16),
				parseInt(t[2], 16),
				parseInt(t[3], 16)
			] : [
				0,
				0,
				0
			];
		}
		return (t, a) => (Y(), R(U(lt), {
			shown: i.value,
			"onUpdate:shown": a[3] ||= (e) => i.value = e,
			container: e.container,
			popupRole: "dialog",
			onApplyHide: a[4] ||= (e) => o("closed")
		}, {
			trigger: N((e) => [zt(t.$slots, "default", at(Ke(e)), void 0, !0)]),
			default: N((t) => [n("div", {
				role: "dialog",
				class: q(["color-picker", {
					"color-picker--advanced-fields": l.value && e.advancedFields,
					"color-picker--clearable": e.clearable
				}]),
				"aria-modal": "true",
				"aria-label": U(z)("Color picker")
			}, [L(De, {
				name: "slide",
				mode: "out-in"
			}, {
				default: N(() => [l.value ? (Y(), R(U(D6), {
					key: 1,
					class: "color-picker__advanced",
					disableAlpha: "",
					disableFields: !e.advancedFields,
					modelValue: r.value ?? "#000000",
					"onUpdate:modelValue": m
				}, null, 8, ["disableFields", "modelValue"])) : (Y(), H("div", ob, [(Y(!0), H(F, null, u(d.value, ({ color: e, name: t }, i) => (Y(), H("label", {
					key: i,
					class: q(["color-picker__simple-color-circle", { "color-picker__simple-color-circle--active": e === r.value }]),
					style: He({
						backgroundColor: e,
						color: h(e)
					})
				}, [e === r.value ? (Y(), R(U(Ye), {
					key: 0,
					path: U(b)
				}, null, 8, ["path"])) : J("", !0), n("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": t,
					name: `color-picker-${U(c)}`,
					checked: e === r.value,
					onClick: (t) => p(e)
				}, null, 8, sb)], 6))), 128)), e.clearable ? (Y(), H("label", {
					key: 0,
					class: "color-picker__clear",
					title: U(z)("No color")
				}, [L(U(Ye), {
					size: r.value ? 28 : 34,
					path: U(St)
				}, null, 8, ["size", "path"]), n("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": U(z)("No color"),
					name: `color-picker-${U(c)}`,
					checked: !r.value,
					onClick: a[0] ||= (e) => r.value = void 0
				}, null, 8, lb)], 8, cb)) : J("", !0)]))]),
				_: 1
			}), e.paletteOnly ? J("", !0) : (Y(), H("div", ub, [l.value ? (Y(), R(U(B), {
				key: 0,
				"aria-label": U(z)("Back"),
				title: U(z)("Back"),
				variant: "tertiary",
				onClick: a[1] ||= (e) => l.value = !1
			}, {
				icon: N(() => [L(U(Ye), {
					directional: "",
					path: U(Se)
				}, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])) : (Y(), R(U(B), {
				key: 1,
				"aria-label": U(z)("More options"),
				title: U(z)("More options"),
				variant: "tertiary",
				onClick: a[2] ||= (e) => l.value = !0
			}, {
				icon: N(() => [L(U(Ye), { path: U(Ne) }, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])), L(U(B), {
				variant: "primary",
				onClick: (e) => f(t.hide)
			}, {
				default: N(() => [V(G(U(z)("Choose")), 1)]),
				_: 1
			}, 8, ["onClick"])]))], 10, ab)]),
			_: 3
		}, 8, ["shown", "container"]));
	}
}), [["__scopeId", "data-v-fab7cffe"]]);
// src/utils/infoFields.ts
function fb(e, t, n) {
	let r = e.filter((e) => e !== t);
	return n ? r : [...r, t];
}
// node_modules/vue-material-design-icons/OfficeBuilding.vue
var pb = {
	name: "OfficeBuildingIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, mb = ["aria-hidden", "aria-label"], hb = [
	"fill",
	"width",
	"height"
], gb = { key: 0 };
function _b(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon office-building-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", gb, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M5,3V21H11V17.5H13V21H19V3H5M7,5H9V7H7V5M11,5H13V7H11V5M15,5H17V7H15V5M7,9H9V11H7V9M11,9H13V11H11V9M15,9H17V11H15V9M7,13H9V15H7V13M11,13H13V15H11V13M15,13H17V15H15V13M7,17H9V19H7V17M15,17H17V19H15V17Z" }, null, -1)], 8, hb))], 16, mb);
}
var vb = /*#__PURE__*/ Z(pb, [["render", _b]]), yb = {
	name: "BankIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, bb = ["aria-hidden", "aria-label"], xb = [
	"fill",
	"width",
	"height"
], Sb = { key: 0 };
function Cb(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bank-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Sb, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M11.5,1L2,6V8H21V6M16,10V17H19V10M2,22H21V19H2M10,10V17H13V10M4,10V17H7V10H4Z" }, null, -1)], 8, xb))], 16, bb);
}
var wb = /*#__PURE__*/ Z(yb, [["render", Cb]]), Tb = {
	name: "PaletteIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Eb = ["aria-hidden", "aria-label"], Db = [
	"fill",
	"width",
	"height"
], Ob = { key: 0 };
function kb(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon palette-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Ob, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z" }, null, -1)], 8, Db))], 16, Eb);
}
var Ab = /*#__PURE__*/ Z(Tb, [["render", kb]]), jb = {
	name: "FileSignIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Mb = ["aria-hidden", "aria-label"], Nb = [
	"fill",
	"width",
	"height"
], Pb = { key: 0 };
function Fb(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-sign-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Pb, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M19.7 12.9L14 18.6H11.7V16.3L17.4 10.6L19.7 12.9M23.1 12.1C23.1 12.4 22.8 12.7 22.5 13L20 15.5L19.1 14.6L21.7 12L21.1 11.4L20.4 12.1L18.1 9.8L20.3 7.7C20.5 7.5 20.9 7.5 21.2 7.7L22.6 9.1C22.8 9.3 22.8 9.7 22.6 10C22.4 10.2 22.2 10.4 22.2 10.6C22.2 10.8 22.4 11 22.6 11.2C22.9 11.5 23.2 11.8 23.1 12.1M3 20V4H10V9H15V10.5L17 8.5V8L11 2H3C1.9 2 1 2.9 1 4V20C1 21.1 1.9 22 3 22H15C16.1 22 17 21.1 17 20H3M11 17.1C10.8 17.1 10.6 17.2 10.5 17.2L10 15H8.5L6.4 16.7L7 14H5.5L4.5 19H6L8.9 16.4L9.5 18.7H10.5L11 18.6V17.1Z" }, null, -1)], 8, Nb))], 16, Mb);
}
var Ib = /*#__PURE__*/ Z(jb, [["render", Fb]]), Lb = {
	name: "TextBoxOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Rb = ["aria-hidden", "aria-label"], zb = [
	"fill",
	"width",
	"height"
], Bb = { key: 0 };
function Vb(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon text-box-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Bb, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z" }, null, -1)], 8, zb))], 16, Rb);
}
var Hb = /*#__PURE__*/ Z(Lb, [["render", Vb]]), Ub = {
	name: "PercentIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Wb = ["aria-hidden", "aria-label"], Gb = [
	"fill",
	"width",
	"height"
], Kb = { key: 0 };
function qb(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon percent-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Kb, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M18.5,3.5L3.5,18.5L5.5,20.5L20.5,5.5M7,4A3,3 0 0,0 4,7A3,3 0 0,0 7,10A3,3 0 0,0 10,7A3,3 0 0,0 7,4M17,14A3,3 0 0,0 14,17A3,3 0 0,0 17,20A3,3 0 0,0 20,17A3,3 0 0,0 17,14Z" }, null, -1)], 8, Gb))], 16, Wb);
}
var Jb = /*#__PURE__*/ Z(Ub, [["render", qb]]), Yb = {
	name: "CreditCardOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, Xb = ["aria-hidden", "aria-label"], Zb = [
	"fill",
	"width",
	"height"
], Qb = { key: 0 };
function $b(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon credit-card-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", Qb, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M20,8H4V6H20M20,18H4V12H20M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, Zb))], 16, Xb);
}
var e8 = /*#__PURE__*/ Z(Yb, [["render", $b]]), t8 = {
	name: "EmailOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, n8 = ["aria-hidden", "aria-label"], r8 = [
	"fill",
	"width",
	"height"
], i8 = { key: 0 };
function a8(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon email-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", i8, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M22 6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6M20 6L12 11L4 6H20M20 18H4V8L12 13L20 8V18Z" }, null, -1)], 8, r8))], 16, n8);
}
var o8 = /*#__PURE__*/ Z(t8, [["render", a8]]), s8 = {
	name: "ServerNetworkIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, c8 = ["aria-hidden", "aria-label"], l8 = [
	"fill",
	"width",
	"height"
], u8 = { key: 0 };
function d8(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon server-network-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", u8, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z" }, null, -1)], 8, l8))], 16, c8);
}
var f8 = /*#__PURE__*/ Z(s8, [["render", d8]]), p8 = {
	name: "EmailSyncOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, m8 = ["aria-hidden", "aria-label"], h8 = [
	"fill",
	"width",
	"height"
], g8 = { key: 0 };
function _8(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon email-sync-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", g8, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M3 4C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H13.5A6.5 6.5 0 0 1 13 18H3V8L11 13L19 8V11A6.5 6.5 0 0 1 19.5 11A6.5 6.5 0 0 1 21 11.18V6C21 4.9 20.1 4 19 4H3M3 6H19L11 11L3 6M19 12L16.75 14.25L19 16.5V15C20.38 15 21.5 16.12 21.5 17.5C21.5 17.9 21.41 18.28 21.24 18.62L22.33 19.71C22.75 19.08 23 18.32 23 17.5C23 15.29 21.21 13.5 19 13.5V12M15.67 15.29C15.25 15.92 15 16.68 15 17.5C15 19.71 16.79 21.5 19 21.5V23L21.25 20.75L19 18.5V20C17.62 20 16.5 18.88 16.5 17.5C16.5 17.1 16.59 16.72 16.76 16.38L15.67 15.29Z" }, null, -1)], 8, h8))], 16, m8);
}
var v8 = /*#__PURE__*/ Z(p8, [["render", _8]]), y8 = {
	name: "FolderOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, b8 = ["aria-hidden", "aria-label"], x8 = [
	"fill",
	"width",
	"height"
], S8 = { key: 0 };
function C8(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon folder-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", S8, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M20,18H4V8H20M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z" }, null, -1)], 8, x8))], 16, b8);
}
var w8 = /*#__PURE__*/ Z(y8, [["render", C8]]), T8 = {
	name: "ShieldAccountOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, E8 = ["aria-hidden", "aria-label"], D8 = [
	"fill",
	"width",
	"height"
], O8 = { key: 0 };
function k8(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon shield-account-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", O8, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,3.18L19,6.3V11.22C19,12.92 18.5,14.65 17.65,16.17C16,14.94 13.26,14.5 12,14.5C10.74,14.5 8,14.94 6.35,16.17C5.5,14.65 5,12.92 5,11.22V6.3L12,3.18M12,6A3.5,3.5 0 0,0 8.5,9.5A3.5,3.5 0 0,0 12,13A3.5,3.5 0 0,0 15.5,9.5A3.5,3.5 0 0,0 12,6M12,8A1.5,1.5 0 0,1 13.5,9.5A1.5,1.5 0 0,1 12,11A1.5,1.5 0 0,1 10.5,9.5A1.5,1.5 0 0,1 12,8M12,16.5C13.57,16.5 15.64,17.11 16.53,17.84C15.29,19.38 13.7,20.55 12,21C10.3,20.55 8.71,19.38 7.47,17.84C8.37,17.11 10.43,16.5 12,16.5Z" }, null, -1)], 8, D8))], 16, E8);
}
var A8 = /*#__PURE__*/ Z(T8, [["render", k8]]), j8 = {
	name: "KeyOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, M8 = ["aria-hidden", "aria-label"], N8 = [
	"fill",
	"width",
	"height"
], P8 = { key: 0 };
function F8(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon key-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", P8, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M21 18H15V15H13.3C12.2 17.4 9.7 19 7 19C3.1 19 0 15.9 0 12S3.1 5 7 5C9.7 5 12.2 6.6 13.3 9H24V15H21V18M17 16H19V13H22V11H11.9L11.7 10.3C11 8.3 9.1 7 7 7C4.2 7 2 9.2 2 12S4.2 17 7 17C9.1 17 11 15.7 11.7 13.7L11.9 13H17V16M7 15C5.3 15 4 13.7 4 12S5.3 9 7 9 10 10.3 10 12 8.7 15 7 15M7 11C6.4 11 6 11.4 6 12S6.4 13 7 13 8 12.6 8 12 7.6 11 7 11Z" }, null, -1)], 8, N8))], 16, M8);
}
var I8 = /*#__PURE__*/ Z(j8, [["render", F8]]), L8 = {
	name: "RobotIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, R8 = ["aria-hidden", "aria-label"], z8 = [
	"fill",
	"width",
	"height"
], B8 = { key: 0 };
function V8(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon robot-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", B8, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2M7.5,13A2.5,2.5 0 0,0 5,15.5A2.5,2.5 0 0,0 7.5,18A2.5,2.5 0 0,0 10,15.5A2.5,2.5 0 0,0 7.5,13M16.5,13A2.5,2.5 0 0,0 14,15.5A2.5,2.5 0 0,0 16.5,18A2.5,2.5 0 0,0 19,15.5A2.5,2.5 0 0,0 16.5,13Z" }, null, -1)], 8, z8))], 16, R8);
}
var H8 = /*#__PURE__*/ Z(L8, [["render", V8]]), U8 = () => Ks("/api-keys"), W8 = (e, t, n = null) => qs("/api-keys", { data: {
	name: e,
	scopes: t,
	rateLimit: n
} }), G8 = (e) => Xs(`/api-keys/${e}`);
// src/apiKeyScopes.ts
function K8() {
	let e = Rt("rechnungswerk", "apiKeyScopes", []);
	return Array.isArray(e) ? e.filter((e) => typeof e == "string") : [];
}
// src/components/ApiKeysSection.vue?vue&type=script&setup=true&lang.ts
var q8 = { class: "rw-api-keys" }, J8 = { class: "rw-hint" }, Y8 = { class: "rw-api-keys__plaintext" }, X8 = {
	key: 2,
	class: "rw-api-keys__table"
}, Z8 = { class: "rw-api-keys__actions-head" }, Q8 = { class: "rw-api-keys__scopes" }, $8 = {
	key: 3,
	class: "rw-hint"
}, ex = { class: "rw-api-keys__modal" }, tx = { class: "field" }, nx = ["placeholder"], rx = { class: "rw-hint" }, ix = { class: "field" }, ax = ["value"], ox = { class: "field" }, sx = ["placeholder"], cx = { class: "rw-api-keys__actions" }, lx = 1e4, ux = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "ApiKeysSection",
	setup(e) {
		let t = K8(), r = {
			"invoices:create": k("rechnungswerk", "Rechnungen anlegen"),
			"invoices:commit": k("rechnungswerk", "Festschreiben"),
			"invoices:send": k("rechnungswerk", "Versenden"),
			"invoices:pay": k("rechnungswerk", "Als bezahlt markieren"),
			"invoices:cancel": k("rechnungswerk", "Stornieren"),
			"invoices:read": k("rechnungswerk", "Rechnungen lesen"),
			"invoices:pdf": k("rechnungswerk", "PDF abrufen"),
			"invoices:delete": k("rechnungswerk", "Eigene Entwürfe löschen"),
			"mandates:create": k("rechnungswerk", "Mandate anlegen"),
			"mandates:read": k("rechnungswerk", "Alle Mandate lesen"),
			"mandates:revoke": k("rechnungswerk", "Selbst angelegte Mandate widerrufen")
		}, i = T([]), a = T(!1), o = T(""), s = T([]), c = T(""), l = T(!1), d = T(""), f = T(""), p = T(!1), m = T(""), h = T(!1), g = T(null), _ = T(null), v = j(() => o.value.trim() !== "" && s.value.length > 0);
		function y(e) {
			return r[e] ?? e;
		}
		function ee(e) {
			return e.map(y);
		}
		function b(e) {
			return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString();
		}
		async function x() {
			try {
				i.value = await U8(), d.value = "";
			} catch (e) {
				d.value = e.message ?? k("rechnungswerk", "API-Schlüssel konnten nicht geladen werden.");
			}
		}
		async function S() {
			l.value = !0, f.value = "", p.value = !1;
			try {
				let e = c.value === "" ? null : Number(c.value), t = await W8(o.value.trim(), [...s.value], e);
				m.value = t.plaintext, h.value = !1, a.value = !1, o.value = "", s.value = [], c.value = "", await x();
			} catch (e) {
				let { message: t, werkplusLimit: n } = e;
				f.value = t ?? k("rechnungswerk", "Anlegen fehlgeschlagen."), p.value = n === !0;
			} finally {
				l.value = !1;
			}
		}
		async function te() {
			let e = g.value;
			if (g.value = null, e !== null) {
				l.value = !0;
				try {
					await G8(e), await x();
				} catch (e) {
					d.value = e.message ?? k("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					l.value = !1;
				}
			}
		}
		async function ne() {
			try {
				await navigator.clipboard.writeText(m.value);
			} catch {}
			h.value = !0;
		}
		return Ut(x), (e, r) => (Y(), H("div", q8, [
			n("p", J8, G(U(k)("rechnungswerk", "Ein API-Schlüssel erlaubt anderen Programmen Zugriff auf diese RechnungsWerk-Instanz, ohne eine Anmeldung. Der Schlüssel wird nur einmalig angezeigt.")), 1),
			d.value ? (Y(), R(U(Q), {
				key: 0,
				type: "error",
				text: d.value
			}, null, 8, ["text"])) : J("", !0),
			m.value ? (Y(), R(U(Q), {
				key: 1,
				type: "success"
			}, {
				default: N(() => [
					n("p", null, G(U(k)("rechnungswerk", "Das ist dein neuer API-Schlüssel:")), 1),
					n("p", null, [n("code", Y8, G(m.value), 1)]),
					n("p", null, G(U(k)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er wird nie wieder angezeigt.")), 1),
					L(U(B), { onClick: ne }, {
						default: N(() => [V(G(h.value ? U(k)("rechnungswerk", "Kopiert") : U(k)("rechnungswerk", "Kopieren")), 1)]),
						_: 1
					})
				]),
				_: 1
			})) : J("", !0),
			i.value.length > 0 ? (Y(), H("table", X8, [n("thead", null, [n("tr", null, [
				n("th", null, G(U(k)("rechnungswerk", "Name")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Schlüssel")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Rechte")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Anfragen pro Minute")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Zuletzt verwendet")), 1),
				n("th", null, [n("span", Z8, G(U(k)("rechnungswerk", "Aktionen")), 1)])
			])]), n("tbody", null, [(Y(!0), H(F, null, u(i.value, (e) => (Y(), H("tr", {
				key: e.id,
				class: q({ "rw-api-keys__row--revoked": e.revokedAt !== null })
			}, [
				n("td", null, G(e.name), 1),
				n("td", null, [n("code", null, G(e.keyPrefix) + "…", 1)]),
				n("td", null, [n("span", Q8, G(ee(e.scopes).join(", ")), 1)]),
				n("td", null, G(e.rateLimit ?? U(k)("rechnungswerk", "Standard (60)")), 1),
				n("td", null, [e.revokedAt === null ? e.lastUsedAt ? (Y(), H(F, { key: 1 }, [V(G(b(e.lastUsedAt)), 1)], 64)) : (Y(), H(F, { key: 2 }, [V(G(U(k)("rechnungswerk", "nie")), 1)], 64)) : (Y(), H(F, { key: 0 }, [V(G(U(k)("rechnungswerk", "Widerrufen")), 1)], 64))]),
				n("td", null, [e.revokedAt === null ? (Y(), R(U(B), {
					key: 0,
					variant: "tertiary",
					disabled: l.value,
					onClick: (t) => g.value = e.id
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])) : J("", !0)])
			], 2))), 128))])])) : (Y(), H("p", $8, G(U(k)("rechnungswerk", "Noch kein API-Schlüssel angelegt.")), 1)),
			L(U(B), {
				variant: "primary",
				disabled: l.value,
				onClick: r[0] ||= (e) => a.value = !0
			}, {
				default: N(() => [V(G(U(k)("rechnungswerk", "API-Schlüssel anlegen")), 1)]),
				_: 1
			}, 8, ["disabled"]),
			a.value ? (Y(), R(U(Ht), {
				key: 4,
				name: U(k)("rechnungswerk", "API-Schlüssel anlegen"),
				onClose: r[5] ||= (e) => a.value = !1
			}, {
				default: N(() => [n("div", ex, [
					n("h3", null, G(U(k)("rechnungswerk", "API-Schlüssel anlegen")), 1),
					n("label", tx, [
						n("span", null, G(U(k)("rechnungswerk", "Name")), 1),
						X(n("input", {
							ref_key: "nameInput",
							ref: _,
							"onUpdate:modelValue": r[1] ||= (e) => o.value = e,
							class: "input",
							type: "text",
							maxlength: "64",
							placeholder: U(k)("rechnungswerk", "z. B. WerkPlus")
						}, null, 8, nx), [[O, o.value]]),
						n("span", rx, G(U(k)("rechnungswerk", "Der Name ist im Protokoll für alle App-Nutzer sichtbar.")), 1)
					]),
					n("div", ix, [n("span", null, G(U(k)("rechnungswerk", "Rechte")), 1), (Y(!0), H(F, null, u(U(t), (e) => (Y(), H("label", {
						key: e,
						class: "rw-api-keys__scope"
					}, [X(n("input", {
						"onUpdate:modelValue": r[2] ||= (e) => s.value = e,
						type: "checkbox",
						value: e
					}, null, 8, ax), [[Ae, s.value]]), V(" " + G(y(e)), 1)]))), 128))]),
					n("label", ox, [n("span", null, G(U(k)("rechnungswerk", "Anfragen pro Minute")), 1), X(n("input", {
						"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
						class: "input",
						type: "number",
						min: "1",
						max: lx,
						placeholder: U(k)("rechnungswerk", "Standard: 60")
					}, null, 8, sx), [[O, c.value]])]),
					f.value ? (Y(), R(U(Q), {
						key: 0,
						type: "error"
					}, {
						default: N(() => [n("p", null, G(f.value), 1), p.value ? (Y(), R(I4, { key: 0 })) : J("", !0)]),
						_: 1
					})) : J("", !0),
					n("div", cx, [L(U(B), { onClick: r[4] ||= (e) => a.value = !1 }, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Abbrechen")), 1)]),
						_: 1
					}), L(U(B), {
						variant: "primary",
						disabled: l.value || !v.value,
						onClick: S
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Anlegen")), 1)]),
						_: 1
					}, 8, ["disabled"])])
				])]),
				_: 1
			}, 8, ["name"])) : J("", !0),
			L(Jp, {
				open: g.value !== null,
				name: U(k)("rechnungswerk", "API-Schlüssel widerrufen"),
				message: U(k)("rechnungswerk", "Programme mit diesem Schlüssel verlieren sofort den Zugang. Widerrufen lässt sich ein Schlüssel nicht rückgängig machen. Fortfahren?"),
				confirmLabel: U(k)("rechnungswerk", "Widerrufen"),
				onClose: r[6] ||= (e) => g.value = null,
				onConfirm: te
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-a208c446"]]), dx = Kt("/apps/rechnungswerk/api/v1/settings/mcp"), fx = {
	async get() {
		return (await Ft.get(dx)).data;
	},
	async setSwitchedOn(e) {
		return (await Ft.put(dx, { switchedOn: e })).data;
	},
	async setKeyDays(e) {
		return (await Ft.put(dx, { keyDays: e })).data;
	},
	async blockAccess(e) {
		return (await Ft.post(`${dx}/accesses/${e}/block`)).data;
	},
	async unblockAccess(e) {
		return (await Ft.post(`${dx}/accesses/${e}/unblock`)).data;
	}
}, px = { class: "mcp" }, mx = { class: "mcp__hint" }, hx = { class: "mcp__hint mcp__hint--small" }, gx = {
	class: "mcp__link",
	href: "https://github.com/cpcMomentum/rechnungswerk/blob/main/docs/mcp.md",
	target: "_blank",
	rel: "noopener noreferrer"
}, _x = { class: "mcp__subheading" }, vx = { class: "mcp__row" }, yx = { class: "mcp__hint mcp__hint--small" }, bx = { class: "mcp__subheading" }, xx = {
	key: 5,
	class: "mcp__hint"
}, Sx = {
	key: 6,
	class: "mcp__scroll"
}, Cx = { class: "mcp__table" }, wx = { scope: "col" }, Tx = { scope: "col" }, Ex = { scope: "col" }, Dx = { scope: "col" }, Ox = { scope: "col" }, kx = { class: "hidden-visually" }, Ax = { scope: "row" }, jx = { class: "mcp__sub" }, Mx = {
	key: 0,
	class: "mcp__blocked"
}, Nx = { class: "mcp__hint mcp__hint--small" }, Px = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "McpSettings",
	setup(e) {
		let t = T(null), r = T(!1), i = T(""), a = T(!1), o = T(""), s = T(""), c = T("");
		async function l() {
			try {
				t.value = await fx.get(), s.value = String(t.value.keyDays);
			} catch (e) {
				e.response?.status === 403 ? a.value = !0 : i.value = k("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}
		async function d(e) {
			r.value = !0, o.value = "";
			try {
				t.value = await fx.setSwitchedOn(e);
			} catch (e) {
				o.value = f(e);
			} finally {
				r.value = !1;
			}
		}
		function f(e) {
			return e.response?.data?.error ?? k("rechnungswerk", "Die Einstellung konnte nicht gespeichert werden.");
		}
		async function p() {
			c.value = "";
			let e = Number(s.value);
			if (s.value.trim() === "" || !Number.isInteger(e)) c.value = k("rechnungswerk", "Bitte eine ganze Zahl eingeben.");
			else {
				r.value = !0;
				try {
					t.value = await fx.setKeyDays(e), s.value = String(t.value.keyDays);
				} catch (e) {
					c.value = f(e);
				} finally {
					r.value = !1;
				}
			}
		}
		function m(e) {
			if (e.via === "key") return e.keyName === null ? k("rechnungswerk", "Schlüssel (gelöscht)") : k("rechnungswerk", "Schlüssel „{name}“", { name: e.keyName });
			let t = e.credential.length > 16 ? `${e.credential.slice(0, 16)}…` : e.credential;
			return k("rechnungswerk", "OAuth-Client {id}", { id: t });
		}
		async function h(e, n) {
			r.value = !0, o.value = "";
			try {
				t.value = n ? await fx.blockAccess(e.id) : await fx.unblockAccess(e.id);
			} catch (e) {
				o.value = f(e);
			} finally {
				r.value = !1;
			}
		}
		return Ut(l), (e, l) => (Y(), H("div", px, [
			n("p", mx, G(U(k)("rechnungswerk", "Claude kann RechnungsWerk über MCP lesen, Rechnungsentwürfe anlegen, festschreiben, stornieren und versenden, immer mit den Rechten der angemeldeten Person. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			a.value ? (Y(), R(U(Q), {
				key: 0,
				type: "info",
				text: U(k)("rechnungswerk", "Diesen Bereich verwalten Nextcloud-Server-Administratoren.")
			}, null, 8, ["text"])) : J("", !0),
			i.value ? (Y(), R(U(Q), {
				key: 1,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : J("", !0),
			t.value ? (Y(), H(F, { key: 2 }, [
				t.value.licensed ? J("", !0) : (Y(), R(U(Q), {
					key: 0,
					type: "info"
				}, {
					default: N(() => [n("p", null, G(U(k)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von Claude ab, die Einstellungen bleiben gespeichert.")), 1), L(I4)]),
					_: 1
				})),
				L(U(Tt), {
					modelValue: t.value.switchedOn,
					disabled: r.value || !t.value.licensed && !t.value.switchedOn,
					type: "switch",
					"onUpdate:modelValue": d
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "MCP-Endpunkt eingeschaltet")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				o.value ? (Y(), R(U(Q), {
					key: 1,
					type: "error",
					text: o.value
				}, null, 8, ["text"])) : J("", !0),
				t.value.switchedOn && t.value.ready ? (Y(), R(U(Q), {
					key: 2,
					type: "success"
				}, {
					default: N(() => [n("p", null, G(U(k)("rechnungswerk", "Der Endpunkt ist eingerichtet. In Claude wird diese Adresse eingetragen:")), 1), n("p", null, [n("code", null, G(t.value.resourceUrl), 1)])]),
					_: 1
				})) : t.value.switchedOn && t.value.problems.length ? (Y(), R(U(Q), {
					key: 3,
					type: "warning"
				}, {
					default: N(() => [(Y(!0), H(F, null, u(t.value.problems, (e) => (Y(), H("p", {
						key: e,
						class: "mcp__problem"
					}, G(e), 1))), 128))]),
					_: 1
				})) : J("", !0),
				n("p", hx, [V(G(U(k)("rechnungswerk", "Für Schlüssel ist kein occ nötig: Die Endpunkt-URL wird beim Einschalten automatisch gesetzt, und die Nutzer erzeugen ihre Schlüssel selbst in RechnungsWerk unter Einstellungen › KI-Zugriff. Nur die zugelassenen oidc-Clients für claude.ai werden weiterhin per occ eingetragen. Die Schritte stehen in der Anleitung.")) + " ", 1), n("a", gx, G(U(k)("rechnungswerk", "Anleitung öffnen")), 1)]),
				n("h4", _x, G(U(k)("rechnungswerk", "Gültigkeit neuer Schlüssel")), 1),
				c.value ? (Y(), R(U(Q), {
					key: 4,
					type: "error",
					text: c.value
				}, null, 8, ["text"])) : J("", !0),
				n("div", vx, [L(U(gt), {
					id: "mcp-key-days",
					modelValue: s.value,
					"onUpdate:modelValue": l[0] ||= (e) => s.value = e,
					class: "mcp__days",
					type: "number",
					min: t.value.minKeyDays,
					max: t.value.maxKeyDays,
					labelOutside: !0,
					label: U(k)("rechnungswerk", "Gültigkeit neuer Schlüssel (Tage)"),
					disabled: r.value
				}, null, 8, [
					"modelValue",
					"min",
					"max",
					"label",
					"disabled"
				]), L(U(B), {
					disabled: r.value || s.value === String(t.value.keyDays),
					onClick: p
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				n("p", yx, G(U(k)("rechnungswerk", "Zwischen {min} und {max} Tagen. Gilt für Schlüssel, die danach erzeugt werden.", {
					min: String(t.value.minKeyDays),
					max: String(t.value.maxKeyDays)
				})), 1),
				n("h4", bx, G(U(k)("rechnungswerk", "Zugänge")), 1),
				t.value.accesses.length === 0 ? (Y(), H("p", xx, G(U(k)("rechnungswerk", "Noch keine Verbindungen.")), 1)) : (Y(), H("div", Sx, [n("table", Cx, [n("thead", null, [n("tr", null, [
					n("th", wx, G(U(k)("rechnungswerk", "Person")), 1),
					n("th", Tx, G(U(k)("rechnungswerk", "Seit")), 1),
					n("th", Ex, G(U(k)("rechnungswerk", "Zuletzt benutzt")), 1),
					n("th", Dx, G(U(k)("rechnungswerk", "Status")), 1),
					n("th", Ox, [n("span", kx, G(U(k)("rechnungswerk", "Aktionen")), 1)])
				])]), n("tbody", null, [(Y(!0), H(F, null, u(t.value.accesses, (e) => (Y(), H("tr", { key: e.id }, [
					n("th", Ax, [V(G(e.displayName) + " ", 1), n("span", jx, G(m(e)), 1)]),
					n("td", null, G(U(P4)(e.firstSeen)), 1),
					n("td", null, G(U(P4)(e.lastUsed)), 1),
					n("td", null, [e.blockedAt === null ? (Y(), H(F, { key: 1 }, [V(G(U(k)("rechnungswerk", "Aktiv")), 1)], 64)) : (Y(), H("span", Mx, G(U(k)("rechnungswerk", "Gesperrt")), 1))]),
					n("td", null, [e.blockedAt === null ? (Y(), R(U(B), {
						key: 1,
						disabled: r.value,
						onClick: (t) => h(e, !0)
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Sperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : (Y(), R(U(B), {
						key: 0,
						disabled: r.value,
						onClick: (t) => h(e, !1)
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Entsperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"]))])
				]))), 128))])])])),
				n("p", Nx, G(U(k)("rechnungswerk", "Alle Zugänge auf einmal sperrst du, indem du den MCP-Endpunkt ausschaltest.")), 1)
			], 64)) : J("", !0)
		]));
	}
}), [["__scopeId", "data-v-53604882"]]), Fx = () => Ks("/license"), Ix = (e) => Ys("/license", { key: e }), Lx = () => qs("/license/trial", {}), Rx = () => qs("/license/refresh", {}), zx = () => Xs("/license"), Bx = { class: "rw-werkplus" }, Vx = { class: "rw-hint" }, Hx = ["href"], Ux = { key: 0 }, Wx = { key: 1 }, Gx = ["href"], Kx = {
	key: 6,
	class: "rw-werkplus__facts"
}, qx = {
	key: 7,
	class: "rw-hint"
}, Jx = {
	key: 8,
	class: "rw-field"
}, Yx = ["placeholder"], Xx = {
	key: 9,
	class: "rw-hint"
}, Zx = { class: "rw-werkplus__actions" }, Qx = { class: "rw-werkplus__privacy" }, $x = { class: "rw-werkplus__label" }, e5 = { class: "rw-hint" }, t5 = { class: "rw-hint" }, n5 = { class: "rw-hint" }, r5 = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "WerkPlusSettings",
	setup(e) {
		let t = nc(), r = T(null), i = T(""), a = T(!1), o = T(""), s = T(""), c = T(""), l = T(""), u = T(""), d = T(!1), f = T(!1), p = ["TRIAL_ALREADY_USED"], m = j(() => r.value?.canManage === !0 && !r.value.storeTooNew), h = j(() => r.value?.state === "valid" || r.value?.state === "grace"), g = j(() => r.value?.trial === !0 && h.value), _ = j(() => r.value?.trialEnded === !0 || r.value?.trial === !0 && r.value.state === "expired"), v = j(() => r.value?.tier === "werkplus" ? r.value.trial ? k("rechnungswerk", "WerkPlus – Testzeitraum") : "WerkPlus" : k("rechnungswerk", "Frei")), y = j(() => {
			let e = r.value;
			return !e || e.storeTooNew ? "" : e.keySet ? g.value || _.value ? k("rechnungswerk", "Jetzt kaufen") : "" : k("rechnungswerk", "WerkPlus kaufen");
		}), ee = j(() => g.value || _.value), b = j(() => {
			let e = r.value?.licenseValidUntil, t = e ? Math.max(0, Math.ceil((new Date(e).getTime() - Date.now()) / 864e5)) : 0;
			return t === 1 ? k("rechnungswerk", "noch 1 Tag") : k("rechnungswerk", "noch {days} Tage", { days: t });
		}), x = j(() => {
			let e = r.value;
			if (!e) return null;
			if (_.value) return {
				type: "warning",
				text: k("rechnungswerk", "Der Testzeitraum ist beendet. RechnungsWerk arbeitet im freien Umfang weiter, deine Daten bleiben erhalten.")
			};
			switch (e.state) {
				case "valid": return {
					type: "success",
					text: k("rechnungswerk", "WerkPlus ist aktiv.")
				};
				case "grace": return {
					type: "warning",
					text: k("rechnungswerk", "Die Lizenz ist abgelaufen und konnte noch nicht erneuert werden. Die Funktionen bleiben bis {date} erhalten.", { date: e.graceUntil ? S(e.graceUntil) : "" })
				};
				case "expired": return {
					type: "error",
					text: k("rechnungswerk", "Die Lizenz ist abgelaufen. RechnungsWerk arbeitet im freien Umfang weiter.")
				};
				case "invalid": return {
					type: "error",
					text: k("rechnungswerk", "Der gespeicherte Lizenznachweis ist ungültig. Bitte prüfe die Lizenz erneut.")
				};
				default: return null;
			}
		});
		function S(e) {
			return new Date(e).toLocaleDateString();
		}
		function te(e) {
			return new Date(e).getTime() <= Date.now();
		}
		function ne(e) {
			return new Date(e).toLocaleString();
		}
		async function C() {
			try {
				r.value = await Fx(), o.value = "";
			} catch (e) {
				o.value = e.message ?? k("rechnungswerk", "Lizenzstatus konnte nicht geladen werden.");
			}
		}
		async function re(e) {
			a.value = !0, s.value = "", c.value = "", l.value = "";
			try {
				r.value = await e(), i.value = "";
			} catch (e) {
				let { message: t, code: n } = e, r = t ?? k("rechnungswerk", "WerkPlus hat einen Fehler gemeldet. Bitte versuche es später erneut.");
				n && p.includes(n) ? l.value = r : (s.value = r, c.value = n ?? ""), await C();
			} finally {
				a.value = !1;
			}
		}
		function w() {
			return u.value = "", re(() => Ix(i.value.trim()));
		}
		function ie() {
			return f.value = !1, u.value = "", re(async () => {
				let e = await Lx();
				return u.value = e.key, e.status;
			});
		}
		function E() {
			return re(Rx);
		}
		function D() {
			return d.value = !1, u.value = "", re(zx);
		}
		return Ut(C), (e, p) => (Y(), H("div", Bx, [
			n("p", Vx, [V(G(U(k)("rechnungswerk", "Mit einem WerkPlus-Schlüssel schaltet RechnungsWerk zusätzliche Funktionen frei. Ohne Schlüssel bleibt alles, wie es ist.")) + " " + G(U(k)("rechnungswerk", "Der Schlüssel gilt für alle Werk-Apps dieser Nextcloud und muss nur in einer davon eingetragen werden.")) + " ", 1), U(t).features ? (Y(), H("a", {
				key: 0,
				class: "rw-werkplus__link",
				href: U(t).features,
				target: "_blank",
				rel: "noopener noreferrer"
			}, G(U(k)("rechnungswerk", "Welche Funktionen WerkPlus bietet")), 9, Hx)) : J("", !0)]),
			o.value ? (Y(), R(U(Q), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : J("", !0),
			r.value ? (Y(), H(F, { key: 1 }, [
				r.value.storeTooNew ? (Y(), R(U(Q), {
					key: 0,
					type: "warning",
					text: U(k)("rechnungswerk", "Eine andere Werk-App hat die Lizenz in einem neueren Format gespeichert. Bitte aktualisiere RechnungsWerk.")
				}, null, 8, ["text"])) : J("", !0),
				x.value ? (Y(), R(U(Q), {
					key: 1,
					type: x.value.type,
					text: x.value.text
				}, null, 8, ["type", "text"])) : J("", !0),
				u.value ? (Y(), R(U(Q), {
					key: 2,
					type: "success",
					class: "rw-werkplus__trial-key"
				}, {
					default: N(() => [
						h.value ? (Y(), H("p", Ux, G(U(k)("rechnungswerk", "Der Testzeitraum läuft. Das ist dein WerkPlus-Schlüssel:")), 1)) : (Y(), H("p", Wx, G(U(k)("rechnungswerk", "Der Testzeitraum ist gestartet, die Lizenz konnte aber noch nicht geprüft werden. Mit „Jetzt prüfen“ versuchst du es erneut. Das ist dein WerkPlus-Schlüssel:")), 1)),
						n("p", null, [n("code", null, G(u.value), 1)]),
						n("p", null, G(U(k)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er ist hinterlegt, wird aber nur jetzt vollständig angezeigt.")), 1)
					]),
					_: 1
				})) : J("", !0),
				l.value ? (Y(), R(U(Q), {
					key: 3,
					type: "info",
					text: l.value
				}, null, 8, ["text"])) : J("", !0),
				s.value ? (Y(), R(U(Q), {
					key: 4,
					type: "error"
				}, {
					default: N(() => [n("p", null, G(s.value), 1), c.value === "TRIAL_UNAVAILABLE" && U(t).trial ? (Y(), H("a", {
						key: 0,
						class: "rw-werkplus__link",
						href: U(t).trial,
						target: "_blank",
						rel: "noopener noreferrer"
					}, G(U(k)("rechnungswerk", "Testzeitraum auf werkwolke.de")), 9, Gx)) : J("", !0)]),
					_: 1
				})) : r.value.lastError && !_.value ? (Y(), R(U(Q), {
					key: 5,
					type: "warning",
					text: r.value.lastError.message
				}, null, 8, ["text"])) : J("", !0),
				r.value.keySet ? (Y(), H("dl", Kx, [
					n("dt", null, G(U(k)("rechnungswerk", "Tarif")), 1),
					n("dd", null, G(v.value), 1),
					g.value && r.value.licenseValidUntil ? (Y(), H(F, { key: 0 }, [n("dt", null, G(U(k)("rechnungswerk", "Testzeitraum läuft bis")), 1), n("dd", null, G(S(r.value.licenseValidUntil)) + " (" + G(b.value) + ")", 1)], 64)) : !r.value.trial && r.value.licenseValidUntil && h.value ? (Y(), H(F, { key: 1 }, [te(r.value.licenseValidUntil) ? (Y(), H(F, { key: 0 }, [n("dt", null, G(U(k)("rechnungswerk", "Laufzeit")), 1), n("dd", null, G(U(k)("rechnungswerk", "abgelaufen, Karenz bis {date}", { date: r.value.graceUntil ? S(r.value.graceUntil) : "" })), 1)], 64)) : (Y(), H(F, { key: 1 }, [n("dt", null, G(U(k)("rechnungswerk", "Laufzeit bis")), 1), n("dd", null, G(S(r.value.licenseValidUntil)), 1)], 64))], 64)) : J("", !0),
					r.value.licensedEmployees ? (Y(), H(F, { key: 2 }, [n("dt", null, G(U(k)("rechnungswerk", "Lizenzierte Mitarbeitende")), 1), n("dd", null, G(r.value.licensedEmployees), 1)], 64)) : J("", !0),
					n("dt", null, G(U(k)("rechnungswerk", "Letzte erfolgreiche Prüfung")), 1),
					n("dd", null, G(r.value.lastCheckAt ? ne(r.value.lastCheckAt) : U(k)("rechnungswerk", "noch keine")), 1),
					n("dt", null, G(U(k)("rechnungswerk", "Schlüssel")), 1),
					n("dd", null, G(r.value.keyHint), 1)
				])) : J("", !0),
				!r.value.canManage && !r.value.storeTooNew ? (Y(), H("p", qx, G(U(k)("rechnungswerk", "Den Schlüssel können nur Nextcloud-Admins eintragen oder entfernen, weil er für alle Werk-Apps dieser Nextcloud gilt.")), 1)) : J("", !0),
				m.value ? (Y(), H("label", Jx, [n("span", null, G(U(k)("rechnungswerk", "WerkPlus-Schlüssel")), 1), X(n("input", {
					"onUpdate:modelValue": p[0] ||= (e) => i.value = e,
					class: "rw-input",
					type: "text",
					autocomplete: "off",
					spellcheck: "false",
					placeholder: r.value.keySet ? U(k)("rechnungswerk", "gespeichert, leer lassen") : "wp_…"
				}, null, 8, Yx), [[O, i.value]])])) : J("", !0),
				ee.value ? (Y(), H("p", Xx, G(U(k)("rechnungswerk", "Mit dem Kauf bekommst du einen eigenen Schlüssel. Trage ihn hier ein, er ersetzt den Testschlüssel.")), 1)) : J("", !0),
				n("div", Zx, [
					m.value ? (Y(), R(U(B), {
						key: 0,
						variant: "primary",
						disabled: a.value || !i.value.trim() && !r.value.keySet,
						onClick: w
					}, {
						default: N(() => [V(G(r.value.keySet ? U(k)("rechnungswerk", "Speichern und prüfen") : U(k)("rechnungswerk", "Schlüssel prüfen und speichern")), 1)]),
						_: 1
					}, 8, ["disabled"])) : J("", !0),
					m.value && !r.value.keySet ? (Y(), R(U(B), {
						key: 1,
						disabled: a.value,
						onClick: p[1] ||= (e) => f.value = !0
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "30 Tage testen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : J("", !0),
					y.value && U(t).buy ? (Y(), R(U(B), {
						key: 2,
						href: U(t).buy,
						target: "_blank"
					}, {
						default: N(() => [V(G(y.value), 1)]),
						_: 1
					}, 8, ["href"])) : J("", !0),
					r.value.keySet && !r.value.storeTooNew ? (Y(), R(U(B), {
						key: 3,
						disabled: a.value,
						onClick: E
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Jetzt prüfen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : J("", !0),
					m.value && r.value.keySet ? (Y(), R(U(B), {
						key: 4,
						variant: "tertiary",
						disabled: a.value,
						onClick: p[2] ||= (e) => d.value = !0
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Schlüssel entfernen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : J("", !0)
				]),
				n("div", Qx, [
					n("span", $x, G(U(k)("rechnungswerk", "Was an WerkPlus übertragen wird")), 1),
					n("p", e5, G(U(k)("rechnungswerk", "Eine aus dieser Nextcloud abgeleitete Kennung, die Versionen der aktivierten Werk-Apps und, sobald vorhanden, der Schlüssel. Nicht übertragen werden Rechnungen, Kunden oder andere Belegdaten, Personendaten, Nextcloud-Benutzer- oder Datei-IDs.")), 1),
					n("p", t5, G(U(k)("rechnungswerk", "Die Lizenz wird auf diesem Server geprüft. Ist WerkPlus nicht erreichbar, arbeitet RechnungsWerk normal weiter.")), 1),
					n("p", n5, [V(G(U(k)("rechnungswerk", "Kennung dieser Nextcloud:")) + " ", 1), n("code", null, G(r.value.instanceUuid), 1)])
				])
			], 64)) : J("", !0),
			L(Jp, {
				open: f.value,
				name: U(k)("rechnungswerk", "WerkPlus 30 Tage testen"),
				message: U(k)("rechnungswerk", "Der Testzeitraum läuft 30 Tage, braucht keine Zahlungsdaten, gilt für alle Werk-Apps dieser Nextcloud und ist je Nextcloud nur einmal möglich. Jetzt starten?"),
				confirmLabel: U(k)("rechnungswerk", "Testzeitraum starten"),
				onClose: p[3] ||= (e) => f.value = !1,
				onConfirm: ie
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(Jp, {
				open: d.value,
				name: U(k)("rechnungswerk", "WerkPlus-Schlüssel entfernen"),
				message: U(k)("rechnungswerk", "Der Schlüssel wird für alle Werk-Apps dieser Nextcloud entfernt, sie arbeiten danach im freien Umfang. Den Schlüssel kannst du jederzeit wieder eintragen. Fortfahren?"),
				confirmLabel: U(k)("rechnungswerk", "Entfernen"),
				onClose: p[4] ||= (e) => d.value = !1,
				onConfirm: D
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-6a87e4b9"]]);
function i5(e) {
	if (typeof e != "string") return null;
	let t = e.trim().replace(/^#/, "");
	if (t.length === 3 && (t = t.split("").map((e) => e + e).join("")), !/^[0-9a-fA-F]{6}$/.test(t)) return null;
	let n = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, r = parseInt(t, 16);
	return .2126 * n(r >> 16 & 255) + .7152 * n(r >> 8 & 255) + .0722 * n(r & 255);
}
function a5(e, t) {
	let [n, r] = e > t ? [e, t] : [t, e];
	return (n + .05) / (r + .05);
}
function o5(e) {
	let t = i5(e);
	return t === null ? "#000000" : a5(t, 1) >= a5(t, 0) ? "#ffffff" : "#000000";
}
function s5(e) {
	let t = i5(e);
	return t !== null && a5(t, 1) < 4.5;
}
// src/utils/invoiceNumber.ts
function c5(e, t, n, r, i) {
	return e.replace(/\{YYYY\}/g, String(n).padStart(4, "0")).replace(/\{YY\}/g, String(n % 100).padStart(2, "0")).replace(/\{MM\}/g, String(r).padStart(2, "0")).replace(/\{DD\}/g, String(i).padStart(2, "0")).replace(/\{(#+)\}/g, (e, n) => String(t).padStart(n.length, "0"));
}
// src/utils/fileName.ts
var l5 = {
	ä: "ae",
	ö: "oe",
	ü: "ue",
	ß: "ss",
	Ä: "Ae",
	Ö: "Oe",
	Ü: "Ue"
};
function u5(e, t) {
	let n = (e) => String(e).padStart(2, "0"), r = {
		"{nummer}": t.nummer,
		"{YYYY}": String(t.date.getFullYear()),
		"{MM}": n(t.date.getMonth() + 1),
		"{DD}": n(t.date.getDate()),
		"{kunde}": t.kunde.replace(/[äöüßÄÖÜ]/g, (e) => l5[e] ?? e),
		"{typ}": t.typ
	}, i = e.replace(/\{nummer\}|\{YYYY\}|\{MM\}|\{DD\}|\{kunde\}|\{typ\}/g, (e) => r[e]);
	return i = i.replace(/[/\\:*?"<>|]/g, "-").replace(/\s+/g, " ").replace(/^[\s.]+|[\s.]+$/g, "").slice(0, 120), (i || "rechnung-1") + ".pdf";
}
// src/utils/settingsAccess.ts
var d5 = ["mcp"];
function f5(e, t) {
	return !d5.includes(e) || t?.isNextcloudAdmin === !0;
}
// src/views/SettingsView.vue?vue&type=script&setup=true&lang.ts
var p5 = { class: "rw-view rw-view--narrow" }, m5 = { class: "rw-settings-title" }, h5 = {
	key: 0,
	class: "rw-settingspage"
}, g5 = { class: "rw-settingspage__content" }, _5 = { class: "rw-section" }, v5 = { class: "rw-field" }, y5 = { class: "rw-field" }, b5 = { class: "rw-form-row" }, x5 = { class: "rw-field" }, S5 = { class: "rw-field" }, C5 = { class: "rw-form-row" }, w5 = { class: "rw-field" }, T5 = ["placeholder"], E5 = { class: "rw-field" }, D5 = ["placeholder"], O5 = { class: "rw-form-row" }, k5 = { class: "rw-field" }, A5 = ["placeholder"], j5 = { class: "rw-field" }, M5 = ["placeholder"], N5 = { class: "rw-field" }, P5 = ["placeholder"], F5 = { class: "rw-hint" }, I5 = { class: "rw-form-row" }, L5 = { class: "rw-field" }, R5 = { class: "rw-field" }, z5 = { class: "rw-field" }, B5 = { class: "rw-hint" }, V5 = { class: "rw-field" }, H5 = ["value"], U5 = { class: "rw-hint" }, W5 = { class: "rw-section" }, G5 = { class: "rw-form-row" }, K5 = { class: "rw-field" }, q5 = { class: "rw-field" }, J5 = { class: "rw-field" }, Y5 = { class: "rw-hint" }, X5 = { class: "rw-field" }, Z5 = ["placeholder"], Q5 = { class: "rw-form-row" }, $5 = { class: "rw-field" }, e7 = { class: "rw-field" }, t7 = { class: "rw-hint" }, n7 = { class: "rw-section" }, r7 = { class: "rw-field rw-field--inline" }, i7 = { class: "rw-accent" }, a7 = ["aria-label"], o7 = { class: "rw-field" }, s7 = { class: "rw-accent-preview" }, c7 = { class: "rw-hint" }, l7 = {
	key: 0,
	class: "rw-hint"
}, u7 = { class: "rw-field" }, d7 = { class: "rw-logo" }, f7 = ["src", "alt"], p7 = {
	key: 1,
	class: "rw-logo__empty"
}, m7 = { class: "rw-logo__actions" }, h7 = { class: "rw-hint" }, g7 = { class: "rw-field" }, _7 = { class: "rw-hint" }, v7 = { class: "rw-field" }, y7 = { class: "rw-hint" }, b7 = { class: "rw-field" }, x7 = ["placeholder"], S7 = { class: "rw-hint" }, C7 = { class: "rw-section" }, w7 = { class: "rw-field" }, T7 = { class: "rw-hint" }, E7 = { class: "rw-field" }, D7 = { class: "rw-hint" }, O7 = { class: "rw-field rw-reset-mode" }, k7 = { class: "rw-hint" }, A7 = { class: "rw-section" }, j7 = { class: "rw-field" }, M7 = { class: "rw-hint" }, N7 = { class: "rw-field rw-reset-mode" }, P7 = { class: "rw-hint" }, F7 = { class: "rw-section" }, I7 = { class: "rw-field" }, L7 = { class: "rw-hint" }, R7 = { class: "rw-section" }, z7 = {
	key: 0,
	class: "rw-field"
}, B7 = ["placeholder"], V7 = { class: "rw-hint" }, H7 = {
	key: 1,
	class: "rw-field tax-rate-field"
}, U7 = ["value"], W7 = { class: "rw-field" }, G7 = ["onUpdate:modelValue", "aria-label"], K7 = ["onUpdate:modelValue", "placeholder"], q7 = { class: "rw-hint" }, J7 = { class: "rw-field" }, Y7 = ["placeholder"], X7 = { class: "rw-section" }, Z7 = { class: "rw-field rw-field--narrow" }, Q7 = { class: "rw-hint" }, $7 = { class: "rw-section" }, e9 = { class: "rw-field" }, t9 = { class: "rw-hint" }, n9 = { class: "rw-form-row" }, r9 = { class: "rw-field" }, i9 = { class: "rw-field" }, a9 = { class: "rw-section" }, o9 = { class: "rw-field" }, s9 = { class: "rw-archive-folder" }, c9 = {
	key: 0,
	class: "rw-archive-folder__path"
}, l9 = {
	key: 1,
	class: "rw-archive-folder__empty"
}, u9 = { class: "rw-field" }, d9 = ["placeholder"], f9 = { class: "rw-hint" }, p9 = { class: "rw-section" }, m9 = { class: "rw-hint" }, h9 = { class: "rw-form-row" }, g9 = { class: "rw-field" }, _9 = { class: "rw-field rw-field--narrow" }, v9 = { class: "rw-field rw-field--narrow" }, y9 = { value: "none" }, b9 = { class: "rw-form-row" }, x9 = { class: "rw-field" }, S9 = { class: "rw-field" }, C9 = ["placeholder"], w9 = { class: "smtp-test" }, T9 = { class: "rw-section" }, E9 = { class: "rw-hint" }, D9 = { class: "rw-form-row" }, O9 = { class: "rw-field" }, k9 = { class: "rw-field rw-field--narrow" }, A9 = { class: "rw-field rw-field--narrow" }, j9 = { class: "rw-form-row" }, M9 = { class: "rw-field" }, N9 = { class: "rw-field" }, P9 = ["placeholder"], F9 = { class: "rw-section" }, I9 = { class: "rw-hint" }, L9 = { class: "rw-section" }, R9 = { class: "rw-hint rw-access-intro" }, z9 = { class: "rw-access-group" }, B9 = { class: "rw-access-label" }, V9 = { class: "rw-hint rw-access-desc" }, H9 = { class: "rw-access-group" }, U9 = { class: "rw-access-label" }, W9 = { class: "rw-hint rw-access-desc" }, G9 = { class: "rw-section" }, K9 = { class: "rw-section" }, q9 = {
	key: 0,
	class: "rw-section"
}, J9 = { class: "rw-action-bar" }, Y9 = /*#__PURE__*/ Z(/* @__PURE__ */ W({
	__name: "SettingsView",
	setup(e) {
		let t = ti(), r = Zu(), i = xc(), a = Sc(), o = (e) => f5(e, i.info), s = T([]);
		w(() => r.settings, () => {
			if (r.settings === null) return;
			let e = r.taxRateOptions;
			s.value = e.map((e) => ({
				percentInput: ld(e.rateBp),
				label: e.label ?? ""
			}));
		}, { immediate: !0 });
		let c = T(null), l = [
			{
				value: "left",
				label: k("rechnungswerk", "Links")
			},
			{
				value: "center",
				label: k("rechnungswerk", "Mittig")
			},
			{
				value: "right",
				label: k("rechnungswerk", "Rechts")
			}
		], d = {
			customerNumber: k("rechnungswerk", "Kundennummer"),
			contactPerson: k("rechnungswerk", "Ansprechpartner"),
			orderNumber: k("rechnungswerk", "Bestellnummer"),
			referenceNumber: k("rechnungswerk", "Referenznummer"),
			buyerReference: k("rechnungswerk", "Leitweg-ID"),
			contractNumber: k("rechnungswerk", "Vertragsnummer"),
			projectReference: k("rechnungswerk", "Projekt"),
			supplierNumber: k("rechnungswerk", "Lieferantennummer")
		}, f = Hu.map((e) => ({
			value: e,
			label: d[e]
		}));
		function p(e, t) {
			c.value && (c.value.infoHidden = fb(c.value.infoHidden, e, t));
		}
		let m = T([]), h = j(() => {
			let e = m.value, t = c.value?.timezone ?? "";
			return t !== "" && !e.includes(t) && (e = [t, ...e]), [{
				id: "",
				label: k("rechnungswerk", "Automatisch")
			}, ...e.map((e) => ({
				id: e,
				label: e
			}))];
		}), g = j({
			get: () => c.value?.timezone ?? "",
			set(e) {
				c.value && (c.value.timezone = e || null);
			}
		}), _ = j(() => !!c.value?.vatId?.trim() || !!c.value?.registerNumber?.trim()), v = j(() => [
			{
				label: k("rechnungswerk", "Firma"),
				items: [
					{
						key: "firma",
						label: k("rechnungswerk", "Firma"),
						icon: vb
					},
					{
						key: "bank",
						label: k("rechnungswerk", "Bankverbindung"),
						icon: wb
					},
					{
						key: "branding",
						label: k("rechnungswerk", "Branding"),
						icon: Ab
					}
				]
			},
			{
				label: k("rechnungswerk", "Belege"),
				items: [
					{
						key: "rechnungsnummer",
						label: k("rechnungswerk", "Rechnungsnummer"),
						icon: ps
					},
					{
						key: "angebotsnummer",
						label: k("rechnungswerk", "Angebotsnummer"),
						icon: Ib
					},
					{
						key: "dateiname",
						label: k("rechnungswerk", "PDF-Dateiname"),
						icon: eo
					},
					{
						key: "texte",
						label: k("rechnungswerk", "Standardtexte"),
						icon: Hb
					}
				]
			},
			{
				label: k("rechnungswerk", "Buchhaltung"),
				items: [{
					key: "steuer",
					label: k("rechnungswerk", "Steuer"),
					icon: Jb
				}, {
					key: "zahlung",
					label: k("rechnungswerk", "Zahlung"),
					icon: e8
				}]
			},
			{
				label: k("rechnungswerk", "Versand"),
				items: [
					{
						key: "versand",
						label: k("rechnungswerk", "Versand"),
						icon: o8
					},
					{
						key: "smtp",
						label: k("rechnungswerk", "Eigenes SMTP-Konto"),
						icon: f8
					},
					{
						key: "datev",
						label: k("rechnungswerk", "DATEV-Rückmeldung"),
						icon: v8
					}
				]
			},
			{
				label: k("rechnungswerk", "Ablage & Zugriff"),
				items: [{
					key: "ablage",
					label: k("rechnungswerk", "Ablage in Nextcloud"),
					icon: w8
				}, {
					key: "zugriff",
					label: k("rechnungswerk", "Zugriff & Administration"),
					icon: A8
				}]
			},
			{
				label: k("rechnungswerk", "Lizenz"),
				items: [
					{
						key: "werkplus",
						label: k("rechnungswerk", "WerkPlus"),
						icon: I8
					},
					{
						key: "apikeys",
						label: k("rechnungswerk", "API-Schlüssel"),
						icon: H8
					},
					{
						key: "mcp",
						label: k("rechnungswerk", "KI-Zugriff über MCP"),
						icon: w4
					}
				]
			}
		].map((e) => ({
			...e,
			items: e.items.filter((e) => o(e.key))
		}))), y = T("firma");
		function ee() {
			t.push({ name: "text-snippets" });
		}
		let b = T(null), x = T(!1), te = T(""), ne = T(null);
		async function C(e) {
			te.value = e, await mt(), ne.value?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}
		let re = T(!1), ie = T(!1), E = T(!1), D = T(!1), ae = T(!1), oe = T(0), se = T((/* @__PURE__ */ new Date()).getFullYear()), ce = T((/* @__PURE__ */ new Date()).getMonth() + 1), le = T((/* @__PURE__ */ new Date()).getDate()), A = T(null), ue = T(0), de = T(null), fe = T(null), pe = j(() => c.value?.accentColor || "#2c3e50"), me = j(() => ({
			background: pe.value,
			color: o5(pe.value)
		})), he = j(() => s5(pe.value));
		function ge(e) {
			c.value && (c.value.accentColor = e ?? null);
		}
		let M = T([]), _e = T([]), ve = T([]), ye = T(!1), P = T(!1), be = T(""), xe = null, Se = T(""), Ce = T(""), we = T(!1), Te = T(""), Ee = T(!1), De = T(!1), Oe = j(() => c.value?.logoFileId ? Ju(c.value.logoFileId) : ""), ke = j(() => ye.value ? k("rechnungswerk", "Suche läuft\xA0…") : be.value.trim().length < 2 ? k("rechnungswerk", "Tippe einen Namen (mind. 2 Zeichen), um Nutzer oder Gruppen zu finden.") : k("rechnungswerk", "Keine Treffer.")), Ae = j(() => c.value?.numberResetMode === "continuous" || se.value === A.value ? oe.value : 0), je = j(() => Ae.value + 1), Me = j(() => {
			if (!c.value) return "";
			let e = fe.value && fe.value > 0 ? fe.value : je.value;
			return c5(c.value.numberFormat || "RE-{YYYY}-{####}", e, se.value, ce.value, le.value);
		}), Ne = j(() => {
			if (!c.value) return "";
			let e = c.value.quoteNumberResetMode === "continuous" || se.value === de.value ? ue.value : 0;
			return c5(c.value.quoteNumberFormat || "AN-{YYYY}-{####}", e + 1, se.value, ce.value, le.value);
		}), Pe = j(() => c.value ? u5(c.value.fileNameFormat || "{nummer}", {
			nummer: Me.value,
			date: /* @__PURE__ */ new Date(),
			kunde: "Muster GmbH",
			typ: "Rechnung"
		}) : "");
		Ut(async () => {
			try {
				await r.fetch(), Le();
				let e = await vc();
				M.value = Fe(e.admins), _e.value = Fe(e.users);
			} catch (e) {
				$e(e, k("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function Fe(e) {
			return e.map((e) => ({
				id: e,
				type: e.startsWith("group:") ? "group" : "user",
				displayName: e.replace(/^(user|group):/, "")
			}));
		}
		function Ie(e) {
			be.value = e, xe && clearTimeout(xe), e.trim().length < 2 ? (ve.value = [], ye.value = !1) : (ye.value = !0, xe = setTimeout(async () => {
				try {
					ve.value = await bc(e.trim());
				} catch {
					ve.value = [];
				} finally {
					ye.value = !1;
				}
			}, 300));
		}
		function Le() {
			let e = r.settings;
			if (e) {
				oe.value = e.numberCounter, A.value = e.numberCounterYear, ue.value = e.quoteNumberCounter, de.value = e.quoteNumberCounterYear;
				{
					let t = e.numberResetMode === "continuous" || se.value === e.numberCounterYear ? e.numberCounter : 0;
					fe.value = t + 1;
				}
				b.value = e.archiveFolderPath ?? null, m.value = e.timezones ?? [], c.value = {
					companyName: e.companyName,
					companyAddress: e.companyAddress,
					vatId: e.vatId,
					taxNumber: e.taxNumber,
					registerNumber: e.registerNumber,
					timezone: e.timezone,
					iban: e.iban,
					bic: e.bic,
					bankName: e.bankName,
					contactPerson: e.contactPerson,
					contactPhone: e.contactPhone,
					contactEmail: e.contactEmail,
					logoFileId: e.logoFileId,
					accentColor: e.accentColor,
					management: e.management,
					registeredOffice: e.registeredOffice,
					registerCourt: e.registerCourt,
					website: e.website,
					footerText: e.footerText,
					logoPosition: e.logoPosition ?? "right",
					infoHidden: [...e.infoHidden ?? []],
					numberFormat: e.numberFormat,
					numberResetMode: e.numberResetMode,
					quoteNumberFormat: e.quoteNumberFormat,
					quoteNumberResetMode: e.quoteNumberResetMode,
					fileNameFormat: e.fileNameFormat,
					archiveEnabled: e.archiveEnabled,
					archiveFolderId: e.archiveFolderId,
					archiveSubfolder: e.archiveSubfolder,
					girocodeEnabled: e.girocodeEnabled,
					smallBusiness: e.smallBusiness,
					smallBusinessNote: e.smallBusinessNote,
					exemptDomesticReasonDefault: e.exemptDomesticReasonDefault,
					defaultTaxRateBp: e.defaultTaxRateBp,
					defaultPaymentTermDays: e.defaultPaymentTermDays,
					datevUploadMail: e.datevUploadMail,
					datevAutoSend: e.datevAutoSend,
					smtpFromName: e.smtpFromName,
					smtpFromEmail: e.smtpFromEmail,
					smtpHost: e.smtpHost,
					smtpPort: e.smtpPort,
					smtpSecurity: e.smtpSecurity || "starttls",
					smtpUser: e.smtpUser,
					smtpPasswordSet: e.smtpPasswordSet,
					imapHost: e.imapHost,
					imapPort: e.imapPort,
					imapSecurity: e.imapSecurity || "ssl",
					imapUser: e.imapUser,
					imapPasswordSet: e.imapPasswordSet,
					imapCleanup: e.imapCleanup,
					greetingDefault: e.greetingDefault,
					introDefault: e.introDefault,
					closingDefault: e.closingDefault,
					...a ? {
						sepaCreditorId: e.sepaCreditorId ?? "",
						sepaPrenoticeDays: e.sepaPrenoticeDays,
						sepaLeadDays: e.sepaLeadDays
					} : {}
				};
			}
		}
		function Re(e) {
			c.value && (e ? re.value = !0 : c.value.smallBusiness = !1);
		}
		function ze() {
			re.value = !1, c.value && (c.value.smallBusiness = !0);
		}
		function Be(e) {
			c.value && (e ? ie.value = !0 : c.value.datevAutoSend = !1);
		}
		function I() {
			ie.value = !1, c.value && (c.value.datevAutoSend = !0);
		}
		function Ve(e) {
			c.value && (e ? E.value = !0 : c.value.archiveEnabled = !1);
		}
		function Ue() {
			E.value = !1, c.value && (c.value.archiveEnabled = !0);
		}
		function We(e) {
			c.value && e !== c.value.numberResetMode && (e === "continuous" ? D.value = !0 : c.value.numberResetMode = "yearly");
		}
		function Ge() {
			D.value = !1, c.value && (c.value.numberResetMode = "continuous");
		}
		function Ke(e) {
			c.value && e !== c.value.quoteNumberResetMode && (e === "continuous" ? ae.value = !0 : c.value.quoteNumberResetMode = "yearly");
		}
		function qe() {
			ae.value = !1, c.value && (c.value.quoteNumberResetMode = "continuous");
		}
		async function Je() {
			let e;
			try {
				e = await Ic(k("rechnungswerk", "Zielordner für die Ablage wählen")).setMultiSelect(!1).setMimeTypeFilter(["httpd/unix-directory"]).allowDirectories(!0).addButton({
					label: k("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof Nc) return;
				$e(e, k("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				x.value = !0, te.value = "";
				try {
					let t = await Yu(e);
					c.value && (c.value.archiveFolderId = t.archiveFolderId), b.value = t.archiveFolderPath;
				} catch (e) {
					$e(e, k("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				} finally {
					x.value = !1;
				}
			}
		}
		async function Ye() {
			x.value = !0, te.value = "";
			try {
				await Xu(), c.value && (c.value.archiveFolderId = null, c.value.archiveEnabled = !1), b.value = null;
			} catch (e) {
				$e(e, k("rechnungswerk", "Zielordner konnte nicht entfernt werden."));
			} finally {
				x.value = !1;
			}
		}
		async function z() {
			let e;
			try {
				e = await Ic(k("rechnungswerk", "Firmenlogo wählen")).setMultiSelect(!1).setMimeTypeFilter([
					"image/png",
					"image/jpeg",
					"image/gif"
				]).addButton({
					label: k("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof Nc) return;
				$e(e, k("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				De.value = !0, te.value = "";
				try {
					let t = await Ku(e);
					c.value && (c.value.logoFileId = t.logoFileId);
				} catch (e) {
					$e(e, k("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				} finally {
					De.value = !1;
				}
			}
		}
		async function Xe() {
			De.value = !0, te.value = "";
			try {
				await qu(), c.value && (c.value.logoFileId = null);
			} catch (e) {
				$e(e, k("rechnungswerk", "Logo konnte nicht entfernt werden."));
			} finally {
				De.value = !1;
			}
		}
		async function Ze() {
			if (!c.value) return;
			te.value = "";
			let e = (c.value.numberFormat || "").trim();
			if (c.value.numberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(e)) {
				C(k("rechnungswerk", "Bei jährlichem Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let t = fe.value;
			if (t == null || !Number.isInteger(t) || t < 1) {
				C(k("rechnungswerk", "Die nächste Rechnungsnummer muss eine ganze Zahl ab 1 sein."));
				return;
			}
			if (t < je.value) {
				C(k("rechnungswerk", "Die nächste Rechnungsnummer muss mindestens {min} sein, da bereits die Nummer {issued} vergeben wurde.", {
					min: je.value,
					issued: Ae.value
				}));
				return;
			}
			let n = (c.value.quoteNumberFormat || "").trim();
			if (c.value.quoteNumberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(n)) {
				C(k("rechnungswerk", "Bei jährlichem Angebots-Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let i = (c.value.fileNameFormat || "").trim();
			if (i !== "" && !i.includes("{nummer}")) {
				C(k("rechnungswerk", "Das Dateinamen-Schema muss den Platzhalter {nummer} enthalten, damit Dateinamen eindeutig bleiben."));
				return;
			}
			let a = [
				{
					value: c.value.contactEmail,
					label: k("rechnungswerk", "Kontakt-E-Mail")
				},
				{
					value: c.value.smtpFromEmail,
					label: k("rechnungswerk", "Absender-E-Mail")
				},
				{
					value: c.value.datevUploadMail,
					label: k("rechnungswerk", "DATEV-Upload-Mail")
				}
			];
			for (let { value: e, label: t } of a) {
				let n = (e || "").trim();
				if (n !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n)) {
					C(k("rechnungswerk", "Bitte eine gültige E-Mail-Adresse angeben ({field}).", { field: t }));
					return;
				}
			}
			let o = [];
			for (let e of s.value) {
				let t = cd(e.percentInput);
				if (t === null) {
					C(k("rechnungswerk", "Steuersätze bitte mit höchstens einer Nachkommastelle angeben (0 bis 99,9 %)."));
					return;
				}
				let n = e.label.trim();
				o.push({
					rateBp: t,
					label: n === "" ? null : n
				});
			}
			if (!c.value.smallBusiness && !o.some((e) => e.rateBp === c.value.defaultTaxRateBp)) C(k("rechnungswerk", "Der Standard-USt-Satz muss einer der konfigurierten Steuersätze sein."));
			else {
				P.value = !0;
				try {
					let e = { ...c.value };
					e.taxRates = o, t > je.value && (e.numberCounter = t - 1), delete e.logoFileId, delete e.archiveFolderId, Se.value !== "" && (e.smtpPassword = Se.value), Ce.value !== "" && (e.imapPassword = Ce.value);
					try {
						await r.save(e);
					} catch (e) {
						$e(e, k("rechnungswerk", "Speichern der Einstellungen fehlgeschlagen."));
						return;
					}
					try {
						await yc({
							admins: M.value.map((e) => e.id),
							users: _e.value.map((e) => e.id)
						});
					} catch (e) {
						$e(e, k("rechnungswerk", "Einstellungen gespeichert, aber die Zugriffsrechte konnten nicht gespeichert werden. Bitte erneut speichern."));
						return;
					}
					Se.value = "", Ce.value = "", Le();
				} finally {
					P.value = !1;
				}
			}
		}
		async function Qe() {
			if (c.value?.smtpHost) {
				we.value = !0, Te.value = "";
				try {
					await Uu({
						host: c.value.smtpHost,
						port: c.value.smtpPort ?? 587,
						security: c.value.smtpSecurity || "starttls",
						user: c.value.smtpUser ?? "",
						password: Se.value
					}), Ee.value = !0, Te.value = k("rechnungswerk", "Verbindung erfolgreich.");
				} catch (e) {
					Ee.value = !1, Te.value = e.message ?? k("rechnungswerk", "Verbindung fehlgeschlagen.");
				} finally {
					we.value = !1;
				}
			}
		}
		function $e(e, t) {
			C(e.message ?? t), console.error("[rechnungswerk] settings:", e);
		}
		return (e, t) => (Y(), H("div", p5, [
			n("h2", m5, G(U(k)("rechnungswerk", "Verwaltung")), 1),
			n("div", {
				ref_key: "errorAnchor",
				ref: ne
			}, [te.value ? (Y(), R(U(Q), {
				key: 0,
				type: "error",
				text: te.value
			}, null, 8, ["text"])) : J("", !0)], 512),
			c.value ? (Y(), H("div", h5, [L(O4, {
				groups: v.value,
				modelValue: y.value,
				ariaLabel: U(k)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": t[0] ||= (e) => y.value = e
			}, null, 8, [
				"groups",
				"modelValue",
				"ariaLabel"
			]), n("div", g5, [
				X(n("section", _5, [
					n("h3", null, G(U(k)("rechnungswerk", "Firma")), 1),
					n("label", v5, [n("span", null, G(U(k)("rechnungswerk", "Firmenname")), 1), X(n("input", {
						"onUpdate:modelValue": t[1] ||= (e) => c.value.companyName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, c.value.companyName]])]),
					n("label", y5, [n("span", null, G(U(k)("rechnungswerk", "Adresse")), 1), X(n("textarea", {
						"onUpdate:modelValue": t[2] ||= (e) => c.value.companyAddress = e,
						class: "rw-input",
						rows: "3"
					}, null, 512), [[O, c.value.companyAddress]])]),
					n("div", b5, [n("label", x5, [n("span", null, G(U(k)("rechnungswerk", "USt-IdNr.")), 1), X(n("input", {
						"onUpdate:modelValue": t[3] ||= (e) => c.value.vatId = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, c.value.vatId]])]), n("label", S5, [n("span", null, G(U(k)("rechnungswerk", "Steuernummer")), 1), X(n("input", {
						"onUpdate:modelValue": t[4] ||= (e) => c.value.taxNumber = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, c.value.taxNumber]])])]),
					n("div", C5, [n("label", w5, [n("span", null, G(U(k)("rechnungswerk", "Registergericht")), 1), X(n("input", {
						"onUpdate:modelValue": t[5] ||= (e) => c.value.registerCourt = e,
						class: "rw-input",
						type: "text",
						placeholder: U(k)("rechnungswerk", "z. B. Amtsgericht Stuttgart")
					}, null, 8, T5), [[O, c.value.registerCourt]])]), n("label", E5, [n("span", null, G(U(k)("rechnungswerk", "Registernummer")), 1), X(n("input", {
						"onUpdate:modelValue": t[6] ||= (e) => c.value.registerNumber = e,
						class: "rw-input",
						type: "text",
						placeholder: U(k)("rechnungswerk", "z. B. HRB 12345")
					}, null, 8, D5), [[O, c.value.registerNumber]])])]),
					n("div", O5, [n("label", k5, [n("span", null, G(U(k)("rechnungswerk", "Sitz")), 1), X(n("input", {
						"onUpdate:modelValue": t[7] ||= (e) => c.value.registeredOffice = e,
						class: "rw-input",
						type: "text",
						placeholder: U(k)("rechnungswerk", "z. B. Stuttgart")
					}, null, 8, A5), [[O, c.value.registeredOffice]])]), n("label", j5, [n("span", null, G(U(k)("rechnungswerk", "Webseite")), 1), X(n("input", {
						"onUpdate:modelValue": t[8] ||= (e) => c.value.website = e,
						class: "rw-input",
						type: "text",
						placeholder: U(k)("rechnungswerk", "z. B. www.beispiel.de")
					}, null, 8, M5), [[O, c.value.website]])])]),
					n("label", N5, [n("span", null, G(U(k)("rechnungswerk", "Geschäftsführung oder Vorstand")), 1), X(n("input", {
						"onUpdate:modelValue": t[9] ||= (e) => c.value.management = e,
						class: "rw-input",
						type: "text",
						placeholder: U(k)("rechnungswerk", "z. B. Geschäftsführer: Max Mustermann")
					}, null, 8, P5), [[O, c.value.management]])]),
					n("p", F5, G(U(k)("rechnungswerk", "Pflichtangaben im Fuß: GmbH, UG und AG nennen Sitz, Registergericht und Registernummer, dazu GmbH und UG alle Geschäftsführer, eine AG alle Vorstandsmitglieder und den Vorsitz des Vorstands, jeweils mit ausgeschriebenem Vornamen. Gibt es einen Aufsichtsrat, gehört dessen Vorsitz in den zusätzlichen Text im Fuß. Eine GmbH & Co. KG nennt dort zusätzlich Firma, Sitz, Registergericht, Registernummer und Geschäftsführer der Komplementärin. Eingetragene Kaufleute, OHG und KG nennen Sitz, Registergericht und Registernummer. Der Sitz ist der Ort laut Handelsregister und steht zusätzlich zur Anschrift, auch wenn der Ort derselbe ist. Leere Felder erscheinen nicht auf der Rechnung.")), 1),
					_.value ? J("", !0) : (Y(), R(U(Q), {
						key: 0,
						type: "warning",
						heading: U(k)("rechnungswerk", "Deine E-Rechnungen lösen bei Prüfprogrammen einen Fehler aus."),
						text: U(k)("rechnungswerk", "Ohne USt-IdNr. oder Registernummer (z. B. Handelsregister) meldet die Prüfung nach EN 16931 einen Fehler. Steuerlich ist das unschädlich, die Steuernummer reicht als Pflichtangabe. Manche Unternehmen weisen solche Rechnungen aber automatisch zurück. Trage für Rechnungen an Unternehmen deshalb eines der beiden Felder ein. Eine USt-IdNr. kannst du kostenlos beim Bundeszentralamt für Steuern beantragen, auch als Kleinunternehmer.")
					}, null, 8, ["heading", "text"])),
					n("div", I5, [
						n("label", L5, [n("span", null, G(U(k)("rechnungswerk", "Ansprechpartner")), 1), X(n("input", {
							"onUpdate:modelValue": t[10] ||= (e) => c.value.contactPerson = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[O, c.value.contactPerson]])]),
						n("label", R5, [n("span", null, G(U(k)("rechnungswerk", "Telefon")), 1), X(n("input", {
							"onUpdate:modelValue": t[11] ||= (e) => c.value.contactPhone = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[O, c.value.contactPhone]])]),
						n("label", z5, [n("span", null, G(U(k)("rechnungswerk", "Kontakt-E-Mail")), 1), X(n("input", {
							"onUpdate:modelValue": t[12] ||= (e) => c.value.contactEmail = e,
							class: "rw-input",
							type: "email"
						}, null, 512), [[O, c.value.contactEmail]])])
					]),
					n("p", B5, G(U(k)("rechnungswerk", "Ansprechpartner und Kontaktdaten erscheinen auf jeder Rechnung (für Rückfragen des Kunden).")), 1),
					n("label", V5, [n("span", null, G(U(k)("rechnungswerk", "Zeitzone")), 1), X(n("select", {
						"onUpdate:modelValue": t[13] ||= (e) => g.value = e,
						class: "rw-input"
					}, [(Y(!0), H(F, null, u(h.value, (e) => (Y(), H("option", {
						key: e.id,
						value: e.id
					}, G(e.label), 9, H5))), 128))], 512), [[S, g.value]])]),
					n("p", U5, G(U(k)("rechnungswerk", "Bestimmt, welcher Tag „heute“ ist: Rechnungsdatum, Jahr der Rechnungsnummer, Fälligkeit und Zahlungsdatum. Automatisch nimmt die Zeitzone des Servers, ist dort keine eingestellt, Europe/Berlin.")), 1)
				], 512), [[wt, y.value === "firma"]]),
				X(n("section", W5, [
					n("h3", null, G(U(k)("rechnungswerk", "Bankverbindung")), 1),
					n("div", G5, [n("label", K5, [n("span", null, G(U(k)("rechnungswerk", "IBAN")), 1), X(n("input", {
						"onUpdate:modelValue": t[14] ||= (e) => c.value.iban = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, c.value.iban]])]), n("label", q5, [n("span", null, G(U(k)("rechnungswerk", "BIC")), 1), X(n("input", {
						"onUpdate:modelValue": t[15] ||= (e) => c.value.bic = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, c.value.bic]])])]),
					n("label", J5, [n("span", null, G(U(k)("rechnungswerk", "Bankname")), 1), X(n("input", {
						"onUpdate:modelValue": t[16] ||= (e) => c.value.bankName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, c.value.bankName]])]),
					L(U(Tt), {
						type: "switch",
						modelValue: c.value.girocodeEnabled,
						disabled: !c.value.iban && !c.value.girocodeEnabled,
						"onUpdate:modelValue": t[17] ||= (e) => {
							c.value && (c.value.girocodeEnabled = e);
						}
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Girocode (Bezahl-QR-Code) auf Rechnungen anzeigen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("p", Y5, G(U(k)("rechnungswerk", "Druckt einen EPC-QR-Code neben die Bankverbindung: Kunden scannen ihn mit der Banking-App, Empfänger, Betrag und Verwendungszweck sind vorausgefüllt. Erscheint nur auf Rechnungen zum Überweisen mit positivem Betrag, nicht auf Stornobelegen, Lastschrift- oder Bar-Rechnungen.")), 1),
					U(a) ? (Y(), H(F, { key: 0 }, [
						n("h3", null, G(U(k)("rechnungswerk", "SEPA-Lastschrift")), 1),
						n("label", X5, [n("span", null, G(U(k)("rechnungswerk", "Gläubiger-ID")), 1), X(n("input", {
							"onUpdate:modelValue": t[18] ||= (e) => c.value.sepaCreditorId = e,
							class: "rw-input",
							type: "text",
							maxlength: "35",
							placeholder: U(k)("rechnungswerk", "z. B. DE98ZZZ09999999999")
						}, null, 8, Z5), [[O, c.value.sepaCreditorId]])]),
						n("div", Q5, [n("label", $5, [n("span", null, G(U(k)("rechnungswerk", "Vorabankündigung (Kalendertage)")), 1), X(n("input", {
							"onUpdate:modelValue": t[19] ||= (e) => c.value.sepaPrenoticeDays = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "60",
							step: "1"
						}, null, 512), [[
							O,
							c.value.sepaPrenoticeDays,
							void 0,
							{ number: !0 }
						]])]), n("label", e7, [n("span", null, G(U(k)("rechnungswerk", "Einreichungsvorlauf (Bankarbeitstage)")), 1), X(n("input", {
							"onUpdate:modelValue": t[20] ||= (e) => c.value.sepaLeadDays = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "10",
							step: "1"
						}, null, 512), [[
							O,
							c.value.sepaLeadDays,
							void 0,
							{ number: !0 }
						]])])]),
						n("p", t7, G(U(k)("rechnungswerk", "Eingezogen wird auf das Konto oben. Die Rechnung kündigt den Einzug an; 14 Tage sind die Regel, kürzer nur, wenn es mit dem Kunden vereinbart ist. Der Vorlauf gibt an, wie viele Bankarbeitstage vor dem Einzugsdatum die Datei bei der Bank sein muss.")), 1)
					], 64)) : J("", !0)
				], 512), [[wt, y.value === "bank"]]),
				X(n("section", n7, [
					n("h3", null, G(U(k)("rechnungswerk", "Branding")), 1),
					n("div", r7, [n("span", null, G(U(k)("rechnungswerk", "Akzentfarbe")), 1), n("div", i7, [L(U(db), {
						modelValue: pe.value,
						advancedFields: "",
						"onUpdate:modelValue": ge
					}, {
						default: N(() => [n("button", {
							type: "button",
							class: "rw-accent__trigger",
							"aria-label": U(k)("rechnungswerk", "Akzentfarbe") + ": " + pe.value.toUpperCase(),
							style: He(me.value)
						}, G(pe.value.toUpperCase()), 13, a7)]),
						_: 1
					}, 8, ["modelValue"]), c.value.accentColor ? (Y(), R(U(B), {
						key: 0,
						variant: "tertiary",
						onClick: t[21] ||= (e) => c.value.accentColor = null
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Zurücksetzen")), 1)]),
						_: 1
					})) : J("", !0)])]),
					n("div", o7, [
						n("table", s7, [n("thead", null, [n("tr", { style: He(me.value) }, [...t[55] ||= [
							n("th", null, "Beschreibung", -1),
							n("th", { class: "num" }, "Menge", -1),
							n("th", { class: "num" }, "Einzelpreis", -1),
							n("th", { class: "num" }, "Betrag", -1)
						]], 4)]), t[56] ||= n("tbody", null, [n("tr", null, [
							n("td", null, "Beratungsleistung"),
							n("td", { class: "num" }, "2"),
							n("td", { class: "num" }, "95,00 €"),
							n("td", { class: "num" }, "190,00 €")
						])], -1)]),
						n("p", c7, G(U(k)("rechnungswerk", "So erscheint die Kopfzeile der Positionstabelle auf der Rechnung.")), 1),
						he.value ? (Y(), H("p", l7, G(U(k)("rechnungswerk", "Auf dieser Farbe wäre weiße Schrift zu blass, deshalb steht sie schwarz auf der Rechnung. Die Farbe selbst bleibt unverändert.")), 1)) : J("", !0)
					]),
					n("div", u7, [
						n("span", null, G(U(k)("rechnungswerk", "Firmenlogo")), 1),
						n("div", d7, [c.value.logoFileId ? (Y(), H("img", {
							key: 0,
							src: Oe.value,
							alt: U(k)("rechnungswerk", "Firmenlogo"),
							class: "rw-logo__preview"
						}, null, 8, f7)) : (Y(), H("span", p7, G(U(k)("rechnungswerk", "Kein Logo gewählt")), 1)), n("div", m7, [L(U(B), {
							disabled: De.value,
							onClick: z
						}, {
							default: N(() => [V(G(c.value.logoFileId ? U(k)("rechnungswerk", "Logo ändern") : U(k)("rechnungswerk", "Logo wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]), c.value.logoFileId ? (Y(), R(U(B), {
							key: 0,
							variant: "tertiary",
							disabled: De.value,
							onClick: Xe
						}, {
							default: N(() => [V(G(U(k)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : J("", !0)])]),
						n("p", h7, G(U(k)("rechnungswerk", "Wird oben auf der Rechnung angezeigt. PNG, JPEG oder GIF.")), 1)
					]),
					n("div", g7, [
						n("span", null, G(U(k)("rechnungswerk", "Position des Logos")), 1),
						(Y(), H(F, null, u(l, (e) => L(U(Tt), {
							key: e.value,
							type: "radio",
							name: "rw-logo-position",
							value: e.value,
							modelValue: c.value.logoPosition,
							"onUpdate:modelValue": t[22] ||= (e) => {
								c.value && (c.value.logoPosition = e);
							}
						}, {
							default: N(() => [V(G(e.label), 1)]),
							_: 2
						}, 1032, ["value", "modelValue"])), 64)),
						n("p", _7, G(U(k)("rechnungswerk", "Ohne Logo steht an dieser Stelle der Firmenname.")), 1)
					]),
					n("div", v7, [
						n("span", null, G(U(k)("rechnungswerk", "Angaben im Infoblock")), 1),
						(Y(!0), H(F, null, u(U(f), (e) => (Y(), R(U(Tt), {
							key: e.value,
							modelValue: !c.value.infoHidden.includes(e.value),
							"onUpdate:modelValue": (t) => p(e.value, t)
						}, {
							default: N(() => [V(G(e.label), 1)]),
							_: 2
						}, 1032, ["modelValue", "onUpdate:modelValue"]))), 128)),
						n("p", y7, G(U(k)("rechnungswerk", "Eingeschaltete Angaben erscheinen rechts neben der Anschrift, wenn sie auf der Rechnung ausgefüllt sind. Rechnungsnummer, Datum, Leistungszeitraum und Fälligkeit stehen immer dort. Die USt-IdNr. des Kunden erscheint bei innergemeinschaftlichen Lieferungen und Reverse Charge, wo sie Pflicht ist. In der E-Rechnung bleiben alle Angaben enthalten.")), 1)
					]),
					n("label", b7, [n("span", null, G(U(k)("rechnungswerk", "Zusätzlicher Text im Fuß")), 1), X(n("textarea", {
						"onUpdate:modelValue": t[23] ||= (e) => c.value.footerText = e,
						class: "rw-input",
						rows: "2",
						maxlength: "300",
						placeholder: U(k)("rechnungswerk", "z. B. Vorstand: Erika Muster (Vorsitzende), Max Beispiel")
					}, null, 8, x7), [[O, c.value.footerText]])]),
					n("p", S7, G(U(k)("rechnungswerk", "Erscheint unter den Firmenangaben im Fuß jeder Seite, etwa für den Vorstand eines Vereins oder den Vorsitz des Aufsichtsrats.")), 1)
				], 512), [[wt, y.value === "branding"]]),
				X(n("section", C7, [
					n("h3", null, G(U(k)("rechnungswerk", "Rechnungsnummer")), 1),
					n("label", w7, [n("span", null, G(U(k)("rechnungswerk", "Format")), 1), X(n("input", {
						"onUpdate:modelValue": t[24] ||= (e) => c.value.numberFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, c.value.numberFormat]])]),
					n("p", T7, [
						V(G(U(k)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[57] ||= n("br", null, null, -1),
						V(" " + G(U(k)("rechnungswerk", "Vorschau: {preview}", { preview: Me.value })), 1)
					]),
					n("label", E7, [n("span", null, G(U(k)("rechnungswerk", "Nächste Rechnungsnummer")), 1), X(n("input", {
						"onUpdate:modelValue": t[25] ||= (e) => fe.value = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1"
					}, null, 512), [[
						O,
						fe.value,
						void 0,
						{ number: !0 }
					]])]),
					n("p", D7, G(U(k)("rechnungswerk", "Die laufende Nummer der nächsten Rechnung. Zum Einstieg in eine bestehende Nummernfolge hier den gewünschten Wert setzen. Nummern lassen sich nur vorwärts setzen, nie unter eine bereits vergebene.")), 1),
					n("div", O7, [
						n("span", null, G(U(k)("rechnungswerk", "Nummernkreis")), 1),
						L(U(Tt), {
							type: "radio",
							name: "rw-reset-mode",
							value: "yearly",
							modelValue: c.value.numberResetMode,
							"onUpdate:modelValue": We
						}, {
							default: N(() => [V(G(U(k)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						L(U(Tt), {
							type: "radio",
							name: "rw-reset-mode",
							value: "continuous",
							modelValue: c.value.numberResetMode,
							"onUpdate:modelValue": We
						}, {
							default: N(() => [V(G(U(k)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					n("p", k7, G(U(k)("rechnungswerk", "Bei „Jährlich zurücksetzen“ muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten, sonst entstehen doppelte Rechnungsnummern. „Fortlaufend“ kommt ohne Jahr aus.")), 1)
				], 512), [[wt, y.value === "rechnungsnummer"]]),
				X(n("section", A7, [
					n("h3", null, G(U(k)("rechnungswerk", "Angebotsnummer")), 1),
					n("label", j7, [n("span", null, G(U(k)("rechnungswerk", "Format")), 1), X(n("input", {
						"onUpdate:modelValue": t[26] ||= (e) => c.value.quoteNumberFormat = e,
						class: "rw-input",
						type: "text",
						placeholder: "AN-{YYYY}-{####}"
					}, null, 512), [[O, c.value.quoteNumberFormat]])]),
					n("p", M7, [
						V(G(U(k)("rechnungswerk", "Eigener, von den Rechnungen unabhängiger Nummernkreis. Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[58] ||= n("br", null, null, -1),
						V(" " + G(U(k)("rechnungswerk", "Vorschau: {preview}", { preview: Ne.value })), 1)
					]),
					n("div", N7, [
						n("span", null, G(U(k)("rechnungswerk", "Nummernkreis")), 1),
						L(U(Tt), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "yearly",
							modelValue: c.value.quoteNumberResetMode,
							"onUpdate:modelValue": Ke
						}, {
							default: N(() => [V(G(U(k)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						L(U(Tt), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "continuous",
							modelValue: c.value.quoteNumberResetMode,
							"onUpdate:modelValue": Ke
						}, {
							default: N(() => [V(G(U(k)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					n("p", P7, G(U(k)("rechnungswerk", "Angebote haben keine gesetzliche Nummernkreis-Pflicht; Lücken sind erlaubt. Bei „Jährlich zurücksetzen“ muss das Format dennoch eine Jahreskomponente enthalten.")), 1)
				], 512), [[wt, y.value === "angebotsnummer"]]),
				X(n("section", F7, [
					n("h3", null, G(U(k)("rechnungswerk", "PDF-Dateiname")), 1),
					n("label", I7, [n("span", null, G(U(k)("rechnungswerk", "Schema")), 1), X(n("input", {
						"onUpdate:modelValue": t[27] ||= (e) => c.value.fileNameFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, c.value.fileNameFormat]])]),
					n("p", L7, [
						V(G(U(k)("rechnungswerk", "Gilt für Download, Kundenmail und DATEV-Mail. Platzhalter: {nummer} Rechnungsnummer, {YYYY}/{MM}/{DD} Rechnungsdatum, {kunde} Kundenname, {typ} Rechnung/Storno. {nummer} ist Pflicht.")) + " ", 1),
						t[59] ||= n("br", null, null, -1),
						V(" " + G(U(k)("rechnungswerk", "Vorschau: {preview}", { preview: Pe.value })), 1)
					])
				], 512), [[wt, y.value === "dateiname"]]),
				X(n("section", R7, [
					n("h3", null, G(U(k)("rechnungswerk", "Steuer")), 1),
					L(U(Tt), {
						type: "switch",
						modelValue: c.value.smallBusiness,
						"onUpdate:modelValue": Re
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Kleinunternehmer nach §19 UStG (kein USt-Ausweis)")), 1)]),
						_: 1
					}, 8, ["modelValue"]),
					c.value.smallBusiness ? (Y(), H("label", z7, [
						n("span", null, G(U(k)("rechnungswerk", "Hinweistext auf der Rechnung (§ 19 UStG)")), 1),
						X(n("textarea", {
							"onUpdate:modelValue": t[28] ||= (e) => c.value.smallBusinessNote = e,
							class: "rw-input",
							rows: "2",
							placeholder: U(Iu)
						}, null, 8, B7), [[O, c.value.smallBusinessNote]]),
						n("span", V7, G(U(k)("rechnungswerk", "Erscheint bei aktiviertem Kleinunternehmer-Status auf der Rechnung. Leer lassen für den Standardtext.")), 1)
					])) : J("", !0),
					c.value.smallBusiness ? J("", !0) : (Y(), H("label", H7, [n("span", null, G(U(k)("rechnungswerk", "Standard-USt-Satz")), 1), X(n("select", {
						"onUpdate:modelValue": t[29] ||= (e) => c.value.defaultTaxRateBp = e,
						class: "rw-input"
					}, [(Y(!0), H(F, null, u(U(r).rateOptions(c.value.defaultTaxRateBp), (e) => (Y(), H("option", {
						key: e.rateBp,
						value: e.rateBp
					}, G(U(sd)(e.rateBp)), 9, U7))), 128))], 512), [[
						S,
						c.value.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])),
					n("div", W7, [
						n("span", null, G(U(k)("rechnungswerk", "Steuersätze")), 1),
						(Y(!0), H(F, null, u(s.value, (e, t) => (Y(), H("div", {
							key: t,
							class: "rw-taxrate-row"
						}, [
							X(n("input", {
								"onUpdate:modelValue": (t) => e.percentInput = t,
								class: "rw-input",
								type: "text",
								inputmode: "decimal",
								"aria-label": U(k)("rechnungswerk", "Satz in Prozent, Zeile {n}", { n: t + 1 })
							}, null, 8, G7), [[O, e.percentInput]]),
							X(n("input", {
								"onUpdate:modelValue": (t) => e.label = t,
								class: "rw-input",
								type: "text",
								maxlength: "80",
								placeholder: U(k)("rechnungswerk", "Beschriftung für die Steuerzeile (optional)")
							}, null, 8, K7), [[O, e.label]]),
							L(U(B), {
								variant: "tertiary",
								disabled: s.value.length <= 1,
								"aria-label": U(k)("rechnungswerk", "Satz entfernen"),
								onClick: (e) => s.value.splice(t, 1)
							}, {
								icon: N(() => [L(ef, { size: 20 })]),
								_: 1
							}, 8, [
								"disabled",
								"aria-label",
								"onClick"
							])
						]))), 128)),
						L(U(B), {
							variant: "tertiary",
							onClick: t[30] ||= (e) => s.value.push({
								percentInput: "",
								label: ""
							})
						}, {
							icon: N(() => [L(Qc, { size: 20 })]),
							default: N(() => [V(" " + G(U(k)("rechnungswerk", "Satz hinzufügen")), 1)]),
							_: 1
						}),
						n("span", q7, G(U(k)("rechnungswerk", "Satz in Prozent mit einer Nachkommastelle, z. B. 7,8. Die Beschriftung erscheint in der Steuerzeile des Belegs und in der E-Rechnung.")), 1)
					]),
					n("label", J7, [n("span", null, G(U(k)("rechnungswerk", "Vorbelegung Befreiungsgrund (steuerfrei Inland)")), 1), X(n("input", {
						"onUpdate:modelValue": t[31] ||= (e) => c.value.exemptDomesticReasonDefault = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						placeholder: U(k)("rechnungswerk", "Steuerfrei nach § 4 Nr. 12 Buchst. a UStG")
					}, null, 8, Y7), [[O, c.value.exemptDomesticReasonDefault]])])
				], 512), [[wt, y.value === "steuer"]]),
				X(n("section", X7, [
					n("h3", null, G(U(k)("rechnungswerk", "Zahlung")), 1),
					n("label", Z7, [n("span", null, G(U(k)("rechnungswerk", "Standard-Zahlungsziel (Tage)")), 1), X(n("input", {
						"onUpdate:modelValue": t[32] ||= (e) => c.value.defaultPaymentTermDays = e,
						class: "rw-input",
						type: "number",
						min: "0",
						step: "1",
						placeholder: "14"
					}, null, 512), [[
						O,
						c.value.defaultPaymentTermDays,
						void 0,
						{ number: !0 }
					]])]),
					n("p", Q7, G(U(k)("rechnungswerk", "Wird bei neuen Rechnungen als Zahlungsziel vorbelegt. Leer lassen für kein Standardziel.")), 1)
				], 512), [[wt, y.value === "zahlung"]]),
				X(n("section", $7, [
					n("h3", null, G(U(k)("rechnungswerk", "Versand")), 1),
					n("label", e9, [n("span", null, G(U(k)("rechnungswerk", "DATEV-Upload-Mail")), 1), X(n("input", {
						"onUpdate:modelValue": t[33] ||= (e) => c.value.datevUploadMail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[O, c.value.datevUploadMail]])]),
					L(U(Tt), {
						type: "switch",
						modelValue: c.value.datevAutoSend,
						disabled: !c.value.datevUploadMail,
						"onUpdate:modelValue": Be
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "E-Rechnung beim Festschreiben automatisch an DATEV senden")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("p", t9, G(U(k)("rechnungswerk", "Sendet bei jedem Festschreiben automatisch eine E-Mail mit der ZUGFeRD-PDF an die DATEV-Upload-Mail.")), 1),
					n("div", n9, [n("label", r9, [n("span", null, G(U(k)("rechnungswerk", "Absender-Name")), 1), X(n("input", {
						"onUpdate:modelValue": t[34] ||= (e) => c.value.smtpFromName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, c.value.smtpFromName]])]), n("label", i9, [n("span", null, G(U(k)("rechnungswerk", "Absender-E-Mail")), 1), X(n("input", {
						"onUpdate:modelValue": t[35] ||= (e) => c.value.smtpFromEmail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[O, c.value.smtpFromEmail]])])])
				], 512), [[wt, y.value === "versand"]]),
				X(n("section", a9, [
					n("h3", null, G(U(k)("rechnungswerk", "Ablage in Nextcloud")), 1),
					n("div", o9, [n("span", null, G(U(k)("rechnungswerk", "Zielordner")), 1), n("div", s9, [
						b.value ? (Y(), H("span", c9, G(b.value), 1)) : (Y(), H("span", l9, G(U(k)("rechnungswerk", "Kein Ordner gewählt")), 1)),
						L(U(B), {
							disabled: x.value,
							onClick: Je
						}, {
							default: N(() => [V(G(b.value ? U(k)("rechnungswerk", "Ordner ändern") : U(k)("rechnungswerk", "Ordner wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						b.value ? (Y(), R(U(B), {
							key: 2,
							variant: "tertiary",
							disabled: x.value,
							onClick: Ye
						}, {
							default: N(() => [V(G(U(k)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : J("", !0)
					])]),
					L(U(Tt), {
						type: "switch",
						modelValue: c.value.archiveEnabled,
						disabled: !c.value.archiveFolderId,
						"onUpdate:modelValue": Ve
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "ZUGFeRD-PDF beim Festschreiben automatisch im Zielordner ablegen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("label", u9, [n("span", null, G(U(k)("rechnungswerk", "Unterordner (optional)")), 1), X(n("input", {
						"onUpdate:modelValue": t[36] ||= (e) => c.value.archiveSubfolder = e,
						class: "rw-input",
						type: "text",
						placeholder: U(k)("rechnungswerk", "z. B. {YYYY}")
					}, null, 8, d9), [[O, c.value.archiveSubfolder]])]),
					n("p", f9, [
						V(G(U(k)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {MM} Monat, {DD} Tag (Rechnungsdatum). Unterordner werden bei Bedarf angelegt. Vorhandene Dateien werden nie überschrieben.")) + " ", 1),
						t[60] ||= n("br", null, null, -1),
						V(" " + G(U(k)("rechnungswerk", "Komfort-Ablage für den Team-Zugriff. Kein revisionssicheres Archiv, die GoBD-Archivierung erfolgt über DATEV bzw. Steuerberater.")), 1)
					])
				], 512), [[wt, y.value === "ablage"]]),
				X(n("section", p9, [
					n("h3", null, G(U(k)("rechnungswerk", "Eigenes SMTP-Konto (optional)")), 1),
					n("p", m9, G(U(k)("rechnungswerk", "Ohne eigenes Konto wird der globale Nextcloud-Mailserver genutzt. Mit eigenem Konto gehen Rechnungs-Mails über diesen Server – nutze ein Konto, das die Absenderadresse besitzt (SPF/DMARC).")), 1),
					n("div", h9, [
						n("label", g9, [n("span", null, G(U(k)("rechnungswerk", "Server (Host)")), 1), X(n("input", {
							"onUpdate:modelValue": t[37] ||= (e) => c.value.smtpHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "smtp.example.com"
						}, null, 512), [[O, c.value.smtpHost]])]),
						n("label", _9, [n("span", null, G(U(k)("rechnungswerk", "Port")), 1), X(n("input", {
							"onUpdate:modelValue": t[38] ||= (e) => c.value.smtpPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "587"
						}, null, 512), [[
							O,
							c.value.smtpPort,
							void 0,
							{ number: !0 }
						]])]),
						n("label", v9, [n("span", null, G(U(k)("rechnungswerk", "Verschlüsselung")), 1), X(n("select", {
							"onUpdate:modelValue": t[39] ||= (e) => c.value.smtpSecurity = e,
							class: "rw-input"
						}, [
							t[61] ||= n("option", { value: "starttls" }, "STARTTLS", -1),
							t[62] ||= n("option", { value: "ssl" }, "SSL/TLS", -1),
							n("option", y9, G(U(k)("rechnungswerk", "Keine")), 1)
						], 512), [[S, c.value.smtpSecurity]])])
					]),
					n("div", b9, [n("label", x9, [n("span", null, G(U(k)("rechnungswerk", "Benutzer")), 1), X(n("input", {
						"onUpdate:modelValue": t[40] ||= (e) => c.value.smtpUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, c.value.smtpUser]])]), n("label", S9, [n("span", null, G(U(k)("rechnungswerk", "Passwort")), 1), X(n("input", {
						"onUpdate:modelValue": t[41] ||= (e) => Se.value = e,
						class: "rw-input",
						type: "password",
						placeholder: c.value.smtpPasswordSet ? U(k)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, C9), [[O, Se.value]])])]),
					n("div", w9, [L(U(B), {
						disabled: !c.value.smtpHost || we.value,
						onClick: Qe
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Verbindung testen")), 1)]),
						_: 1
					}, 8, ["disabled"]), Te.value ? (Y(), H("span", {
						key: 0,
						class: q(["smtp-test__result", Ee.value ? "rw-ok" : "rw-err"])
					}, G(Te.value), 3)) : J("", !0)])
				], 512), [[wt, y.value === "smtp"]]),
				X(n("section", T9, [
					n("h3", null, G(U(k)("rechnungswerk", "DATEV-Rückmeldung (IMAP, optional)")), 1),
					n("p", E9, G(U(k)("rechnungswerk", "DATEV bestätigt hochgeladene Belege per Antwort-Mail an die Absenderadresse. Mit diesem IMAP-Konto wird das Postfach periodisch geprüft und der Status (gesendet → bestätigt) automatisch gesetzt. In der Regel dasselbe Postfach wie der SMTP-Absender.")), 1),
					n("div", D9, [
						n("label", O9, [n("span", null, G(U(k)("rechnungswerk", "Server (Host)")), 1), X(n("input", {
							"onUpdate:modelValue": t[42] ||= (e) => c.value.imapHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "imap.example.com"
						}, null, 512), [[O, c.value.imapHost]])]),
						n("label", k9, [n("span", null, G(U(k)("rechnungswerk", "Port")), 1), X(n("input", {
							"onUpdate:modelValue": t[43] ||= (e) => c.value.imapPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "993"
						}, null, 512), [[
							O,
							c.value.imapPort,
							void 0,
							{ number: !0 }
						]])]),
						n("label", A9, [n("span", null, G(U(k)("rechnungswerk", "Verschlüsselung")), 1), X(n("select", {
							"onUpdate:modelValue": t[44] ||= (e) => c.value.imapSecurity = e,
							class: "rw-input"
						}, [...t[63] ||= [
							n("option", { value: "ssl" }, "SSL/TLS", -1),
							n("option", { value: "starttls" }, "STARTTLS", -1),
							n("option", { value: "tls" }, "TLS", -1)
						]], 512), [[S, c.value.imapSecurity]])])
					]),
					n("div", j9, [n("label", M9, [n("span", null, G(U(k)("rechnungswerk", "Benutzer")), 1), X(n("input", {
						"onUpdate:modelValue": t[45] ||= (e) => c.value.imapUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, c.value.imapUser]])]), n("label", N9, [n("span", null, G(U(k)("rechnungswerk", "Passwort")), 1), X(n("input", {
						"onUpdate:modelValue": t[46] ||= (e) => Ce.value = e,
						class: "rw-input",
						type: "password",
						placeholder: c.value.imapPasswordSet ? U(k)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, P9), [[O, Ce.value]])])]),
					L(U(Tt), {
						modelValue: c.value.imapCleanup,
						disabled: !c.value.imapHost,
						"onUpdate:modelValue": t[47] ||= (e) => c.value.imapCleanup = e
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Bestätigte DATEV-Quittungen nach Verarbeitung in den Papierkorb verschieben (nur eigene, bestätigte Mails)")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"])
				], 512), [[wt, y.value === "datev"]]),
				X(n("section", F9, [
					n("h3", null, G(U(k)("rechnungswerk", "Standardtexte")), 1),
					n("p", I9, G(U(k)("rechnungswerk", "Anrede-, Einleitungs- und Schlusstexte werden jetzt als Textbausteine verwaltet – getrennt für Rechnungen und Angebote, mit mehreren Vorlagen je Textbereich.")), 1),
					L(U(B), { onClick: ee }, {
						icon: N(() => [L(yo, { size: 20 })]),
						default: N(() => [V(" " + G(U(k)("rechnungswerk", "Textbausteine verwalten")), 1)]),
						_: 1
					})
				], 512), [[wt, y.value === "texte"]]),
				X(n("section", L9, [
					n("h3", null, G(U(k)("rechnungswerk", "Zugriff & Administration")), 1),
					n("p", R9, G(U(k)("rechnungswerk", "Lege fest, wer RechnungsWerk nutzen darf. Nextcloud-Server-Administratoren sind immer Admin.")), 1),
					n("div", z9, [
						n("span", B9, G(U(k)("rechnungswerk", "App-Administratoren")), 1),
						n("p", V9, G(U(k)("rechnungswerk", "Dürfen Firmendaten, Nummernkreis, DATEV und den Zugriff festlegen.")), 1),
						L(U(At), {
							modelValue: M.value,
							"onUpdate:modelValue": t[48] ||= (e) => M.value = e,
							options: ve.value,
							loading: ye.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: U(k)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: Ie
						}, {
							"no-options": N(() => [V(G(ke.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					]),
					n("div", H9, [
						n("span", U9, G(U(k)("rechnungswerk", "Berechtigte Nutzer")), 1),
						n("p", W9, G(U(k)("rechnungswerk", "Dürfen Rechnungen anlegen, sehen, herunterladen und versenden.")), 1),
						L(U(At), {
							modelValue: _e.value,
							"onUpdate:modelValue": t[49] ||= (e) => _e.value = e,
							options: ve.value,
							loading: ye.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: U(k)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: Ie
						}, {
							"no-options": N(() => [V(G(ke.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					])
				], 512), [[wt, y.value === "zugriff"]]),
				X(n("section", G9, [n("h3", null, G(U(k)("rechnungswerk", "WerkPlus")), 1), L(r5)], 512), [[wt, y.value === "werkplus"]]),
				X(n("section", K9, [n("h3", null, G(U(k)("rechnungswerk", "API-Schlüssel")), 1), L(ux)], 512), [[wt, y.value === "apikeys"]]),
				o("mcp") ? X((Y(), H("section", q9, [n("h3", null, G(U(k)("rechnungswerk", "KI-Zugriff über MCP")), 1), L(Px)], 512)), [[wt, y.value === "mcp"]]) : J("", !0),
				X(n("div", J9, [L(U(B), {
					variant: "primary",
					disabled: U(r).saving || P.value,
					onClick: Ze
				}, {
					icon: N(() => [L(o4, { size: 20 })]),
					default: N(() => [V(" " + G(U(k)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])], 512), [[wt, !["werkplus", "mcp"].includes(y.value)]])
			])])) : J("", !0),
			L(Jp, {
				open: re.value,
				name: U(k)("rechnungswerk", "Kleinunternehmer §19 aktivieren"),
				message: U(k)("rechnungswerk", "Damit werden künftige Rechnungen ohne Umsatzsteuer ausgewiesen (§19 UStG). Bestehende festgeschriebene Rechnungen bleiben unverändert. Fortfahren?"),
				confirmLabel: U(k)("rechnungswerk", "Aktivieren"),
				onClose: t[50] ||= (e) => re.value = !1,
				onConfirm: ze
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(Jp, {
				open: ie.value,
				name: U(k)("rechnungswerk", "Automatischen DATEV-Versand aktivieren"),
				message: U(k)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben automatisch eine E-Mail mit der E-Rechnung an die hinterlegte DATEV-Upload-Mail gesendet. Fortfahren?"),
				confirmLabel: U(k)("rechnungswerk", "Aktivieren"),
				onClose: t[51] ||= (e) => ie.value = !1,
				onConfirm: I
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(Jp, {
				open: E.value,
				name: U(k)("rechnungswerk", "Automatische Ablage aktivieren"),
				message: U(k)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben die ZUGFeRD-PDF automatisch im gewählten Ordner abgelegt. Alle Personen mit Zugriff auf den Ordner können die Rechnungen sehen. Fortfahren?"),
				confirmLabel: U(k)("rechnungswerk", "Aktivieren"),
				onClose: t[52] ||= (e) => E.value = !1,
				onConfirm: Ue
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(Jp, {
				open: D.value,
				name: U(k)("rechnungswerk", "Nummernkreis auf „Fortlaufend“ stellen"),
				message: U(k)("rechnungswerk", "Der Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Der Modus wirkt sich auf alle künftig festgeschriebenen Rechnungen aus. Fortfahren?"),
				confirmLabel: U(k)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[53] ||= (e) => D.value = !1,
				onConfirm: Ge
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(Jp, {
				open: ae.value,
				name: U(k)("rechnungswerk", "Angebots-Nummernkreis auf „Fortlaufend“ stellen"),
				message: U(k)("rechnungswerk", "Der Angebots-Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Fortfahren?"),
				confirmLabel: U(k)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[54] ||= (e) => ae.value = !1,
				onConfirm: qe
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-a913772d"]]), X9 = { class: "rw-view" }, Z9 = { class: "rw-view__head" }, Q9 = { class: "rw-view__actions" }, $9 = ["placeholder", "aria-label"], eS = { class: "rw-hint" }, tS = {
	key: 2,
	class: "rw-table-wrap"
}, nS = { class: "rw-table" }, rS = { class: "rw-muted" }, iS = 50, aS = /* @__PURE__ */ W({
	__name: "AuditView",
	setup(e) {
		let t = T([]), r = T(""), i = T(!1), a = T(!1), o = T(!1), s = T("");
		function c(e) {
			return {
				name: e.documentType === "quote" ? "quote-detail" : "invoice-detail",
				params: { id: String(e.documentId) }
			};
		}
		let l = 0;
		async function d(e) {
			let n = ++l;
			i.value = !0, s.value = "";
			try {
				let i = await Th(r.value.trim(), iS, e);
				if (n !== l) return;
				let a = new Set(t.value.map((e) => e.id));
				t.value = e === 0 ? i : [...t.value, ...i.filter((e) => !a.has(e.id))], o.value = i.length === iS;
			} catch {
				n === l && (s.value = k("rechnungswerk", "Das Protokoll konnte nicht geladen werden."));
			} finally {
				n === l && (i.value = !1, a.value = !0);
			}
		}
		function f() {
			d(t.value.length);
		}
		let p;
		return w(r, () => {
			clearTimeout(p), p = setTimeout(() => d(0), 300);
		}), Ut(() => d(0)), (e, l) => {
			let d = be("router-link");
			return Y(), H("div", X9, [
				n("div", Z9, [n("h2", null, G(U(k)("rechnungswerk", "Protokoll")), 1), n("div", Q9, [X(n("input", {
					"onUpdate:modelValue": l[0] ||= (e) => r.value = e,
					class: "rw-input",
					type: "search",
					placeholder: U(k)("rechnungswerk", "Nach Nummer filtern"),
					"aria-label": U(k)("rechnungswerk", "Nach Nummer filtern")
				}, null, 8, $9), [[O, r.value]])])]),
				n("p", eS, G(U(k)("rechnungswerk", "Wer was an Rechnungen und Angeboten getan hat, auch über API-Schlüssel. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1),
				s.value ? (Y(), R(U(Q), {
					key: 0,
					type: "error",
					text: s.value
				}, null, 8, ["text"])) : J("", !0),
				a.value && t.value.length === 0 && !s.value ? (Y(), R(U(_e), {
					key: 1,
					name: U(k)("rechnungswerk", "Keine Einträge")
				}, {
					icon: N(() => [L(Yo, { size: 20 })]),
					_: 1
				}, 8, ["name"])) : t.value.length > 0 ? (Y(), H("div", tS, [n("table", nS, [n("thead", null, [n("tr", null, [
					n("th", null, G(U(k)("rechnungswerk", "Zeitpunkt")), 1),
					n("th", null, G(U(k)("rechnungswerk", "Beleg")), 1),
					n("th", null, G(U(k)("rechnungswerk", "Vorgang")), 1),
					n("th", null, G(U(k)("rechnungswerk", "Durch")), 1)
				])]), n("tbody", null, [(Y(!0), H(F, null, u(t.value, (e) => (Y(), H("tr", { key: e.id }, [
					n("td", rS, G(U(kh)(e.createdAt)), 1),
					n("td", null, [e.documentExists ? (Y(), R(d, {
						key: 0,
						to: c(e)
					}, {
						default: N(() => [V(G(U(Oh)(e)), 1)]),
						_: 2
					}, 1032, ["to"])) : (Y(), H(F, { key: 1 }, [V(G(U(Oh)(e)), 1)], 64))]),
					n("td", null, G(U(Eh)(e.action)), 1),
					n("td", null, G(U(Dh)(e)), 1)
				]))), 128))])])])) : J("", !0),
				o.value ? (Y(), R(U(B), {
					key: 3,
					disabled: i.value,
					onClick: f
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Mehr laden")), 1)]),
					_: 1
				}, 8, ["disabled"])) : J("", !0)
			]);
		};
	}
}), oS = {
	name: "ChevronDownIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, sS = ["aria-hidden", "aria-label"], cS = [
	"fill",
	"width",
	"height"
], lS = { key: 0 };
function uS(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-down-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", lS, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z" }, null, -1)], 8, cS))], 16, sS);
}
var dS = /*#__PURE__*/ Z(oS, [["render", uS]]), fS = {
	name: "ChevronUpIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, pS = ["aria-hidden", "aria-label"], mS = [
	"fill",
	"width",
	"height"
], hS = { key: 0 };
function gS(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-up-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", hS, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, mS))], 16, pS);
}
var _S = /*#__PURE__*/ Z(fS, [["render", gS]]), vS = {
	name: "BankCheckIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, yS = ["aria-hidden", "aria-label"], bS = [
	"fill",
	"width",
	"height"
], xS = { key: 0 };
function SS(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bank-check-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", xS, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M17.8 21.2L15 18.2L16.2 17L17.8 18.6L21.4 15L22.6 16.4L17.8 21.2M13 10H10V17H12.1C12.2 16.2 12.6 15.4 13 14.7V10M16 10V12.3C16.6 12.1 17.3 12 18 12C18.3 12 18.7 12 19 12.1V10H16M12.1 19H2V22H13.5C12.8 21.2 12.3 20.1 12.1 19M21 6L11.5 1L2 6V8H21V6M7 17V10H4V17H7Z" }, null, -1)], 8, bS))], 16, yS);
}
var CS = /*#__PURE__*/ Z(vS, [["render", SS]]), wS = {
	name: "DeleteOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, TS = ["aria-hidden", "aria-label"], ES = [
	"fill",
	"width",
	"height"
], DS = { key: 0 };
function OS(e, t, r, i, a, o) {
	return Y(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon delete-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), H("title", DS, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z" }, null, -1)], 8, ES))], 16, TS);
}
var kS = /*#__PURE__*/ Z(wS, [["render", OS]]);
// src/utils/dateFormat.ts
function AS(e) {
	return e ? new Intl.DateTimeFormat(ee(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		timeZone: "UTC"
	}).format(/* @__PURE__ */ new Date(e + "T00:00:00Z")) : "—";
}
function jS(e) {
	return new Intl.DateTimeFormat(ee(), {
		dateStyle: "short",
		timeStyle: "short"
	}).format(/* @__PURE__ */ new Date(e * 1e3));
}
// src/views/SepaBatchesView.vue?vue&type=script&setup=true&lang.ts
var MS = { class: "rw-view" }, NS = { class: "rw-view__head" }, PS = { class: "rw-skipped" }, FS = { class: "rw-section" }, IS = { class: "rw-toolbar" }, LS = ["aria-label"], RS = [
	"data-scheme",
	"aria-pressed",
	"onClick"
], zS = { class: "rw-field rw-until-field" }, BS = { class: "rw-hint" }, VS = {
	key: 1,
	class: "rw-hint"
}, HS = {
	key: 2,
	class: "rw-table-wrap"
}, US = { class: "rw-table" }, WS = { class: "rw-col-check" }, GS = { class: "hidden-visually" }, KS = { class: "num" }, qS = { class: "rw-due" }, JS = { class: "rw-col-check" }, YS = [
	"checked",
	"disabled",
	"aria-label",
	"onChange"
], XS = { class: "rw-nowrap" }, ZS = { class: "rw-nowrap" }, QS = {
	key: 0,
	class: "rw-subline"
}, $S = { class: "rw-nowrap" }, eC = { class: "rw-nowrap" }, tC = ["title"], nC = { class: "hidden-visually" }, rC = { class: "num" }, iC = { class: "rw-due-actions" }, aC = { class: "rw-chip rw-chip--sum rw-due-sum" }, oC = {
	key: 0,
	class: "rw-section"
}, sC = { class: "rw-hint" }, cC = { class: "rw-table-wrap" }, lC = { class: "rw-table" }, uC = { class: "num" }, dC = { class: "rw-problems" }, fC = { class: "rw-nowrap" }, pC = { class: "rw-nowrap" }, mC = { class: "rw-nowrap" }, hC = { class: "rw-problem-reason" }, gC = { class: "num" }, _C = { class: "rw-section" }, vC = {
	key: 0,
	class: "rw-hint"
}, yC = {
	key: 1,
	class: "rw-table-wrap"
}, bC = { class: "rw-table" }, xC = { class: "num" }, SC = { class: "num" }, CC = { class: "rw-batches" }, wC = { class: "rw-batch" }, TC = { class: "rw-nowrap" }, EC = { class: "rw-subline" }, DC = { class: "rw-nowrap" }, OC = { class: "num" }, kC = { class: "num" }, AC = {
	key: 0,
	class: "rw-subline"
}, jC = { class: "rw-col-actions" }, MC = { class: "rw-actions" }, NC = {
	key: 0,
	class: "rw-batch-items"
}, PC = { colspan: "7" }, FC = {
	key: 1,
	class: "rw-table rw-table--nested"
}, IC = { class: "num" }, LC = { class: "rw-nowrap" }, RC = { class: "rw-nowrap" }, zC = { class: "num" }, BC = { class: "rw-subline" }, VC = { class: "rw-col-actions" }, HC = [
	{
		path: "/",
		redirect: { name: "invoices" }
	},
	{
		path: "/invoices",
		name: "invoices",
		component: Jd
	},
	{
		path: "/invoices/new",
		name: "invoice-new",
		component: k1
	},
	{
		path: "/invoices/:id",
		name: "invoice-detail",
		component: k1,
		props: !0
	},
	{
		path: "/quotes",
		name: "quotes",
		component: K1
	},
	{
		path: "/quotes/new",
		name: "quote-new",
		component: k1
	},
	{
		path: "/quotes/:id",
		name: "quote-detail",
		component: k1,
		props: !0
	},
	{
		path: "/sepa-batches",
		name: "sepa-batches",
		component: /* @__PURE__ */ Z(/* @__PURE__ */ W({
			__name: "SepaBatchesView",
			setup(e) {
				let t = ["CORE", "B2B"], r = Sc(), i = xc(), a = j(() => i.info?.canEdit === !0), o = T(null), s = T([]), c = T("CORE"), l = T(""), d = T(/* @__PURE__ */ new Set()), p = T(!1), m = T(!1), h = T(""), g = T(""), _ = T([]), v = T(null), y = j(() => (o.value?.items ?? []).filter((e) => e.problem === null && e.scheme === c.value)), ee = j(() => (o.value?.items ?? []).filter((e) => e.problem !== null)), b = T(null), x = T([]), S = T(!1), te = T(null), ne = j(() => y.value.filter((e) => d.value.has(e.invoiceId)).map((e) => e.invoiceId)), C = j(() => y.value.filter((e) => d.value.has(e.invoiceId)).reduce((e, t) => e + t.totalCents, 0));
				function w(e) {
					return e === "B2B" ? k("rechnungswerk", "Firmenlastschrift") : k("rechnungswerk", "Basislastschrift");
				}
				function ie(e) {
					return e === "FNAL" ? k("rechnungswerk", "Letztmalig, beendet das Mandat") : k("rechnungswerk", "Einmalig, beendet das Mandat");
				}
				function E(e) {
					return e === "submitted" ? k("rechnungswerk", "Eingereicht") : e === "discarded" ? k("rechnungswerk", "Verworfen") : k("rechnungswerk", "Offen");
				}
				let D = AS;
				function ae(e) {
					return e.status === "submitted" && e.submittedAt !== null ? k("rechnungswerk", "am {date} von {user}", {
						date: jS(e.submittedAt),
						user: e.submittedByName ?? e.submittedBy ?? "—"
					}) : e.status === "discarded" && e.discardedAt !== null ? k("rechnungswerk", "am {date} von {user}", {
						date: jS(e.discardedAt),
						user: e.discardedByName ?? e.discardedBy ?? "—"
					}) : "";
				}
				function oe(e) {
					let t = e.returnedAt === null ? "—" : jS(e.returnedAt);
					return e.returnReason ? k("rechnungswerk", "{reason}, erfasst am {date}", {
						reason: e.returnReason,
						date: t
					}) : k("rechnungswerk", "erfasst am {date}", { date: t });
				}
				async function se(e) {
					S.value = !0;
					try {
						let t = (await mh(e)).items;
						b.value === e && (x.value = t);
					} catch (t) {
						b.value === e && (fe(t, k("rechnungswerk", "Laden fehlgeschlagen")), x.value = []);
					} finally {
						b.value === e && (S.value = !1);
					}
				}
				async function ce(e) {
					b.value === e.id ? b.value = null : (b.value = e.id, await se(e.id));
				}
				async function le(e) {
					let t = te.value;
					if (te.value = null, t !== null) {
						m.value = !0, h.value = "", g.value = "";
						try {
							g.value = await bh(t.invoiceId, t.number, e);
						} catch (e) {
							fe(e, k("rechnungswerk", "Aktion fehlgeschlagen"));
						} finally {
							m.value = !1;
						}
						await ve();
					}
				}
				function A(e) {
					let t = D(e.collectionDateMin);
					return e.collectionDateMax && e.collectionDateMax !== e.collectionDateMin ? `${t} – ${D(e.collectionDateMax)}` : t;
				}
				function ue(e, t) {
					let n = new Set(d.value);
					t ? n.add(e) : n.delete(e), d.value = n;
				}
				function fe(e, t) {
					h.value = e.message ?? t;
				}
				async function pe() {
					p.value = !0;
					try {
						let e = await fh(l.value);
						o.value = e, l.value = e.until, d.value = new Set(e.items.filter((e) => e.problem === null).map((e) => e.invoiceId));
					} catch (e) {
						fe(e, k("rechnungswerk", "Laden fehlgeschlagen"));
					} finally {
						p.value = !1;
					}
				}
				async function me() {
					try {
						s.value = await ph();
					} catch (e) {
						fe(e, k("rechnungswerk", "Laden fehlgeschlagen"));
					}
				}
				let he = j(() => {
					switch (v.value?.kind) {
						case "submit": return k("rechnungswerk", "Als eingereicht markieren");
						case "discard": return k("rechnungswerk", "Sammeldatei verwerfen");
						default: return k("rechnungswerk", "Sammeldatei erzeugen");
					}
				}), ge = j(() => {
					let e = v.value;
					return e === null ? "" : e.kind === "create" ? k("rechnungswerk", "In eine Sammeldatei übernehmen? Anzahl: {count}, Summe: {sum}, {scheme}. Die Rechnungen sind danach eingeplant und lassen sich erst wieder stornieren, wenn die Datei verworfen ist.", {
						count: ne.value.length,
						sum: $(C.value),
						scheme: w(c.value)
					}) : e.kind === "submit" ? k("rechnungswerk", "Erst markieren, wenn die Datei bei der Bank hochgeladen ist. Danach zählt der Einzug am Mandat, letztmalige und einmalige Mandate enden, und die Datei lässt sich nicht mehr verwerfen.") : k("rechnungswerk", "Nur verwerfen, wenn die Datei nicht bei der Bank eingereicht wurde. Die Rechnungen sind danach wieder fällig; ein erneutes Einreichen der alten Datei würde doppelt einziehen.");
				}), M = j(() => {
					switch (v.value?.kind) {
						case "submit": return k("rechnungswerk", "Eingereicht");
						case "discard": return k("rechnungswerk", "Verwerfen");
						default: return k("rechnungswerk", "Erzeugen");
					}
				});
				async function _e() {
					let e = v.value;
					if (v.value = null, e !== null) {
						m.value = !0, h.value = "", g.value = "", _.value = [];
						try {
							if (e.kind === "create") {
								let e = await hh(ne.value, c.value);
								_.value = e.skipped, g.value = k("rechnungswerk", "Sammeldatei erzeugt, Anzahl Lastschriften: {count}. Jetzt herunterladen und bei der Bank einreichen.", { count: e.batch.txCount });
							} else if (e.kind === "submit") {
								let t = await gh(e.batch.id), n = Array.isArray(t.warnings) ? [] : t.warnings.revokedMandates ?? [];
								g.value = n.length > 0 ? k("rechnungswerk", "Als eingereicht markiert. Achtung, inzwischen widerrufen oder verfallen: {mandates}. Diese Einzüge bitte mit der Bank klären.", { mandates: n.join(", ") }) : k("rechnungswerk", "Als eingereicht markiert.");
							} else await _h(e.batch.id), g.value = k("rechnungswerk", "Sammeldatei verworfen. Die Rechnungen sind wieder fällig.");
						} catch (e) {
							fe(e, k("rechnungswerk", "Aktion fehlgeschlagen"));
						} finally {
							m.value = !1;
						}
						await ve();
					}
				}
				async function ve() {
					await Promise.all(r ? [pe(), me()] : [me()]), b.value !== null && await se(b.value);
				}
				return Ut(async () => {
					await Promise.all(r ? [pe(), me()] : [me()]);
				}), (e, i) => {
					let T = be("router-link");
					return Y(), H("div", MS, [
						n("div", NS, [n("h2", null, G(U(k)("rechnungswerk", "Lastschriften")), 1)]),
						h.value ? (Y(), R(U(Q), {
							key: 0,
							type: "error",
							text: h.value
						}, null, 8, ["text"])) : J("", !0),
						g.value ? (Y(), R(U(Q), {
							key: 1,
							type: "success",
							text: g.value
						}, null, 8, ["text"])) : J("", !0),
						_.value.length > 0 ? (Y(), R(U(Q), {
							key: 2,
							type: "warning",
							text: U(k)("rechnungswerk", "Nicht in die Datei aufgenommen:")
						}, {
							default: N(() => [n("ul", PS, [(Y(!0), H(F, null, u(_.value, (e) => (Y(), H("li", { key: e.invoiceId }, G(e.number ?? `#${e.invoiceId}`) + ": " + G(e.message), 1))), 128))])]),
							_: 1
						}, 8, ["text"])) : J("", !0),
						U(r) ? J("", !0) : (Y(), R(U(Q), {
							key: 3,
							type: "warning",
							text: U(k)("rechnungswerk", "Neue Sammeldateien erfordern eine aktive WerkPlus-Lizenz. Offene Dateien lassen sich weiter herunterladen, als eingereicht markieren oder verwerfen.")
						}, null, 8, ["text"])),
						U(r) ? (Y(), H(F, { key: 4 }, [n("section", FS, [
							n("h3", null, G(U(k)("rechnungswerk", "Fällige Lastschriften")), 1),
							(Y(!0), H(F, null, u(o.value?.blocking ?? [], (e) => (Y(), R(U(Q), {
								key: e,
								type: "error",
								text: e
							}, null, 8, ["text"]))), 128)),
							n("div", IS, [n("div", {
								class: "rw-seg",
								role: "group",
								"aria-label": U(k)("rechnungswerk", "Lastschriftart")
							}, [(Y(), H(F, null, u(t, (e) => n("button", {
								key: e,
								type: "button",
								"data-scheme": e,
								class: q(["rw-seg__btn", { active: c.value === e }]),
								"aria-pressed": c.value === e,
								onClick: (t) => c.value = e
							}, G(w(e)), 11, RS)), 64))], 8, LS), n("label", zS, [n("span", null, G(U(k)("rechnungswerk", "Fällig bis")), 1), X(n("input", {
								"onUpdate:modelValue": i[0] ||= (e) => l.value = e,
								class: "rw-input rw-until",
								type: "date",
								onChange: pe
							}, null, 544), [[O, l.value]])])]),
							n("p", BS, G(U(k)("rechnungswerk", "Eingezogen wird am Fälligkeitstag, frühestens am {date} (Einreichungsvorlauf). Eine Datei enthält nur eine Lastschriftart.", { date: U(D)(o.value?.earliestCollection ?? null) })), 1),
							p.value && !o.value ? (Y(), R(U(f), {
								key: 0,
								size: 32
							})) : y.value.length === 0 ? (Y(), H("p", VS, G(U(k)("rechnungswerk", "Keine fälligen Lastschriften dieser Art.")), 1)) : (Y(), H("div", HS, [n("table", US, [n("thead", null, [n("tr", null, [
								n("th", WS, [n("span", GS, G(U(k)("rechnungswerk", "Auswahl")), 1)]),
								n("th", null, G(U(k)("rechnungswerk", "Nummer")), 1),
								n("th", null, G(U(k)("rechnungswerk", "Empfänger")), 1),
								n("th", null, G(U(k)("rechnungswerk", "Mandat")), 1),
								n("th", null, G(U(k)("rechnungswerk", "Fällig")), 1),
								n("th", null, G(U(k)("rechnungswerk", "Einzug")), 1),
								n("th", KS, G(U(k)("rechnungswerk", "Betrag")), 1)
							])]), n("tbody", qS, [(Y(!0), H(F, null, u(y.value, (e) => (Y(), H("tr", { key: e.invoiceId }, [
								n("td", JS, [n("input", {
									type: "checkbox",
									checked: d.value.has(e.invoiceId),
									disabled: !a.value,
									"aria-label": U(k)("rechnungswerk", "Rechnung {number} einziehen", { number: e.number ?? "" }),
									onChange: (t) => ue(e.invoiceId, t.target.checked)
								}, null, 40, YS)]),
								n("td", XS, G(e.number), 1),
								n("td", null, G(e.recipientName ?? "—"), 1),
								n("td", ZS, [V(G(e.mandateReference ?? "—") + " ", 1), e.sequenceType && e.sequenceType !== "RCUR" ? (Y(), H("div", QS, G(ie(e.sequenceType)), 1)) : J("", !0)]),
								n("td", $S, G(U(D)(e.dueDate)), 1),
								n("td", eC, [V(G(U(D)(e.collectionDate)) + " ", 1), e.dueDate && e.collectionDate > e.dueDate ? (Y(), H(F, { key: 0 }, [n("span", {
									class: "rw-later",
									"aria-hidden": "true",
									title: U(k)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")
								}, "*", 8, tC), n("span", nC, G(U(k)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")), 1)], 64)) : J("", !0)]),
								n("td", rC, G(U($)(e.totalCents)), 1)
							]))), 128))])])])),
							n("div", iC, [n("span", aC, [V(G(U(k)("rechnungswerk", "{count} ausgewählt:", { count: ne.value.length })) + " ", 1), n("strong", null, G(U($)(C.value)), 1)]), a.value ? (Y(), R(U(B), {
								key: 0,
								class: "rw-create",
								variant: "primary",
								disabled: ne.value.length === 0 || (o.value?.blocking.length ?? 0) > 0 || m.value,
								onClick: i[1] ||= (e) => v.value = { kind: "create" }
							}, {
								default: N(() => [V(G(U(k)("rechnungswerk", "Sammeldatei erzeugen")), 1)]),
								_: 1
							}, 8, ["disabled"])) : J("", !0)])
						]), ee.value.length > 0 ? (Y(), H("section", oC, [
							n("h3", null, G(U(k)("rechnungswerk", "Probleme")), 1),
							n("p", sC, G(U(k)("rechnungswerk", "Diese fälligen Lastschrift-Rechnungen können derzeit nicht eingezogen werden. Der Grund steht in der Zeile.")), 1),
							n("div", cC, [n("table", lC, [n("thead", null, [n("tr", null, [
								n("th", null, G(U(k)("rechnungswerk", "Nummer")), 1),
								n("th", null, G(U(k)("rechnungswerk", "Empfänger")), 1),
								n("th", null, G(U(k)("rechnungswerk", "Mandat")), 1),
								n("th", null, G(U(k)("rechnungswerk", "Fällig")), 1),
								n("th", null, G(U(k)("rechnungswerk", "Grund")), 1),
								n("th", uC, G(U(k)("rechnungswerk", "Betrag")), 1)
							])]), n("tbody", dC, [(Y(!0), H(F, null, u(ee.value, (e) => (Y(), H("tr", { key: e.invoiceId }, [
								n("td", fC, [L(T, {
									class: "rw-doc-link",
									to: {
										name: "invoice-detail",
										params: { id: String(e.invoiceId) }
									}
								}, {
									default: N(() => [V(G(e.number), 1)]),
									_: 2
								}, 1032, ["to"])]),
								n("td", null, G(e.recipientName ?? "—"), 1),
								n("td", pC, G(e.mandateReference ?? "—"), 1),
								n("td", mC, G(U(D)(e.dueDate)), 1),
								n("td", hC, G(e.problem?.message), 1),
								n("td", gC, G(U($)(e.totalCents)), 1)
							]))), 128))])])])
						])) : J("", !0)], 64)) : J("", !0),
						n("section", _C, [n("h3", null, G(U(k)("rechnungswerk", "Sammeldateien")), 1), s.value.length === 0 ? (Y(), H("p", vC, G(U(k)("rechnungswerk", "Noch keine Sammeldatei erzeugt.")), 1)) : (Y(), H("div", yC, [n("table", bC, [n("thead", null, [n("tr", null, [
							n("th", null, G(U(k)("rechnungswerk", "Erzeugt")), 1),
							n("th", null, G(U(k)("rechnungswerk", "Art")), 1),
							n("th", null, G(U(k)("rechnungswerk", "Einzug")), 1),
							n("th", xC, G(U(k)("rechnungswerk", "Anzahl")), 1),
							n("th", SC, G(U(k)("rechnungswerk", "Summe")), 1),
							n("th", null, G(U(k)("rechnungswerk", "Status")), 1),
							i[4] ||= n("th", { class: "rw-col-actions" }, null, -1)
						])]), n("tbody", CC, [(Y(!0), H(F, null, u(s.value, (e) => (Y(), H(F, { key: e.id }, [n("tr", wC, [
							n("td", TC, [V(G(U(jS)(e.createdAt)) + " ", 1), n("div", EC, G(e.msgId), 1)]),
							n("td", null, G(w(e.scheme)), 1),
							n("td", DC, G(A(e)), 1),
							n("td", OC, G(e.txCount), 1),
							n("td", kC, G(U($)(e.totalCents)), 1),
							n("td", null, [V(G(E(e.status)) + " ", 1), ae(e) ? (Y(), H("div", AC, G(ae(e)), 1)) : J("", !0)]),
							n("td", jC, [n("div", MC, [
								L(U(B), {
									class: "rw-positions",
									variant: "tertiary",
									"aria-expanded": b.value === e.id ? "true" : "false",
									"aria-label": b.value === e.id ? U(k)("rechnungswerk", "Positionen ausblenden") : U(k)("rechnungswerk", "Positionen"),
									title: b.value === e.id ? U(k)("rechnungswerk", "Positionen ausblenden") : U(k)("rechnungswerk", "Positionen"),
									onClick: (t) => ce(e)
								}, {
									icon: N(() => [b.value === e.id ? (Y(), R(_S, {
										key: 0,
										size: 20
									})) : (Y(), R(dS, {
										key: 1,
										size: 20
									}))]),
									_: 2
								}, 1032, [
									"aria-expanded",
									"aria-label",
									"title",
									"onClick"
								]),
								e.status === "discarded" ? J("", !0) : (Y(), R(U(B), {
									key: 0,
									class: "rw-download",
									variant: "tertiary",
									"aria-label": U(k)("rechnungswerk", "Herunterladen"),
									title: U(k)("rechnungswerk", "Herunterladen"),
									onClick: (t) => U(vh)(e.id)
								}, {
									icon: N(() => [L(il, { size: 20 })]),
									_: 1
								}, 8, [
									"aria-label",
									"title",
									"onClick"
								])),
								a.value && e.status === "created" ? (Y(), R(U(de), {
									key: 1,
									disabled: m.value,
									"aria-label": U(k)("rechnungswerk", "Aktionen")
								}, {
									default: N(() => [L(U(re), {
										class: "rw-submit",
										closeAfterClick: !0,
										onClick: (t) => v.value = {
											kind: "submit",
											batch: e
										}
									}, {
										icon: N(() => [L(CS, { size: 20 })]),
										default: N(() => [V(" " + G(U(k)("rechnungswerk", "Als eingereicht markieren")), 1)]),
										_: 1
									}, 8, ["onClick"]), L(U(re), {
										class: "rw-discard",
										closeAfterClick: !0,
										onClick: (t) => v.value = {
											kind: "discard",
											batch: e
										}
									}, {
										icon: N(() => [L(kS, { size: 20 })]),
										default: N(() => [V(" " + G(U(k)("rechnungswerk", "Verwerfen")), 1)]),
										_: 1
									}, 8, ["onClick"])]),
									_: 2
								}, 1032, ["disabled", "aria-label"])) : J("", !0)
							])])
						]), b.value === e.id ? (Y(), H("tr", NC, [n("td", PC, [S.value ? (Y(), R(U(f), {
							key: 0,
							size: 24
						})) : (Y(), H("table", FC, [n("thead", null, [n("tr", null, [
							n("th", null, G(U(k)("rechnungswerk", "Rechnung")), 1),
							n("th", null, G(U(k)("rechnungswerk", "Zahler")), 1),
							n("th", null, G(U(k)("rechnungswerk", "Mandat")), 1),
							n("th", IC, G(U(k)("rechnungswerk", "Betrag")), 1),
							n("th", null, G(U(k)("rechnungswerk", "Stand")), 1),
							i[5] ||= n("th", { class: "rw-col-actions" }, null, -1)
						])]), n("tbody", null, [(Y(!0), H(F, null, u(x.value, (t) => (Y(), H("tr", {
							key: t.id,
							class: "rw-item"
						}, [
							n("td", LC, [L(T, {
								class: "rw-doc-link",
								to: {
									name: "invoice-detail",
									params: { id: String(t.invoiceId) }
								}
							}, {
								default: N(() => [V(G(t.invoiceNumber), 1)]),
								_: 2
							}, 1032, ["to"])]),
							n("td", null, G(t.debtorName ?? "—"), 1),
							n("td", RC, G(t.mandateReference), 1),
							n("td", zC, G(U($)(t.amountCents)), 1),
							n("td", null, [t.status === "returned" ? (Y(), H(F, { key: 0 }, [V(G(U(k)("rechnungswerk", "Zurückgegeben")) + " ", 1), n("div", BC, G(oe(t)), 1)], 64)) : (Y(), H(F, { key: 1 }, [V(G(e.status === "submitted" ? U(k)("rechnungswerk", "Eingereicht") : U(k)("rechnungswerk", "In der Datei")), 1)], 64))]),
							n("td", VC, [a.value && e.status === "submitted" && t.status === "included" ? (Y(), R(U(B), {
								key: 0,
								class: "rw-return",
								variant: "tertiary",
								disabled: m.value,
								onClick: (e) => te.value = {
									invoiceId: t.invoiceId,
									number: t.invoiceNumber,
									sequenceType: t.sequenceType
								}
							}, {
								default: N(() => [V(G(U(k)("rechnungswerk", "Als Rücklastschrift erfassen")), 1)]),
								_: 1
							}, 8, ["disabled", "onClick"])) : J("", !0)])
						]))), 128))])]))])])) : J("", !0)], 64))), 128))])])]))]),
						L(Jp, {
							open: v.value !== null,
							name: he.value,
							message: ge.value,
							confirmLabel: M.value,
							destructive: v.value?.kind === "discard",
							onClose: i[2] ||= (e) => v.value = null,
							onConfirm: _e
						}, null, 8, [
							"open",
							"name",
							"message",
							"confirmLabel",
							"destructive"
						]),
						L(dh, {
							open: te.value !== null,
							number: te.value?.number ?? null,
							sequenceType: te.value?.sequenceType ?? null,
							onClose: i[3] ||= (e) => te.value = null,
							onConfirm: le
						}, null, 8, [
							"open",
							"number",
							"sequenceType"
						])
					]);
				};
			}
		}), [["__scopeId", "data-v-a997f564"]])
	},
	{
		path: "/customers",
		name: "customers",
		component: e4
	},
	{
		path: "/reports",
		name: "reports",
		component: Rv
	},
	{
		path: "/products",
		name: "products",
		component: dy
	},
	{
		path: "/text-snippets",
		name: "text-snippets",
		component: Vy
	},
	{
		path: "/me",
		name: "my-contact",
		component: E3
	},
	{
		path: "/audit",
		name: "audit",
		component: aS
	},
	{
		path: "/settings",
		name: "settings",
		component: Y9
	}
], UC = Ci({
	history: ri(),
	routes: HC
});
// src/main.js
document.addEventListener("DOMContentLoaded", () => {
	let e = C(wc);
	e.use(dn()), e.use(UC), e.use(c, { themes: { tooltip: { delay: {
		show: 100,
		hide: 0
	} } } }), e.mount(".app-rechnungswerk");
});
