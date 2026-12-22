import { $ as e, $n as t, $t as n, A as r, An as i, At as a, B as o, Bn as s, Bt as c, C as l, Cn as u, Ct as d, D as f, Dn as p, Dt as m, E as h, En as g, Et as _, F as v, Fn as y, Ft as ee, G as b, Gn as x, Gt as S, H as te, Hn as C, Ht as w, I as ne, In as T, J as re, Jn as E, Jt as ie, K as ae, Kn as oe, Kt as D, L as se, Ln as ce, Lt as O, Mn as le, Mt as k, Nn as ue, Nt as de, O as fe, On as pe, Ot as me, Pn as he, Pt as ge, Q as A, Qt as j, R as _e, Rn as M, S as ve, Sn as ye, St as be, T as xe, Tn as Se, Tt as N, U as Ce, Un as we, Ut as Te, V as Ee, Vn as De, Vt as Oe, W as ke, Wn as P, Wt as Ae, X as je, Xn as Me, Xt as F, Y as Ne, Yn as Pe, Yt as I, Z as Fe, Zn as L, Zt as Ie, _ as Le, _n as Re, _t as ze, a as Be, an as R, ar as Ve, at as He, bn as Ue, bt as We, cn as Ge, ct as Ke, dn as qe, dt as Je, en as z, et as B, f as Ye, fn as Xe, ft as V, g as Ze, gn as Qe, gt as $e, h as et, hn as tt, ht as nt, i as rt, in as H, ir as it, it as at, j as ot, jt as st, k as ct, kt as lt, ln as ut, lt as dt, m as ft, mn as pt, mt, n as ht, nn as U, nr as W, nt as gt, o as _t, on as G, or as K, ot as vt, p as yt, pn as q, pt as bt, q as xt, qn as St, qt as Ct, r as wt, rn as Tt, rr as J, rt as Et, s as Dt, sn as Ot, st as kt, t as At, tn as Y, tr as jt, tt as Mt, un as Nt, ut as Pt, v as Ft, vn as It, vt as Lt, w as Rt, wn as zt, wt as Bt, xn as X, xt as Vt, y as Ht, yn as Ut, yt as Wt, z as Gt, zn as Z, zt as Kt } from "./NcSelect-Bte5RCQf.chunk.mjs";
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
	let e = s(!0), t = e.run(() => E({})), n = [], r = [], i = x({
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
	return !n && De() && oe(i), i;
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
		if (Zt(i) && Zt(r) && Object.hasOwn(e, n) && !we(r) && !C(r)) {
			e[n] = vn(i, r);
			let t = L(e)[n];
			we(t) && P(t) && jt(t);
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
	return !!(we(e) && e.effect);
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
		pt().then(() => {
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
			let i = pn(f, t, n.detached, () => a()), a = o.run(() => T(() => r.state.value[e], (r) => {
				(n.flush === "sync" ? d : u) && t({
					storeId: e,
					type: "direct",
					events: m
				}, r);
			}, xn({}, l, n)));
			return i;
		},
		$dispose: y
	}, x = St(b);
	r._s.set(e, x);
	let S = (r._a && r._a.runWithContext || hn)(() => r._e.run(() => (o = s()).run(() => t({ action: ee }))));
	for (let t in S) {
		let n = S[t];
		we(n) && !Sn(n) || C(n) ? a || (h && bn(n) && (we(n) ? n.value = h[t] : ((n instanceof Set || n instanceof Map) && n.clear(), vn(n, h[t]))), r.state.value[e][t] = n) : typeof n == "function" && (S[t] = ee(n, t), c.actions[t] = n);
	}
	return xn(x, S), xn(L(x), S), Object.defineProperty(x, "$state", {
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
		return n ||= o ? qe(Xt, null) : null, n && Yt(n), n = Jt, n._s.has(e) || (i ? wn(e, t, r, n) : Cn(e, r, n)), n._s.get(e);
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
	return We(e) ? ir(e, t) : We(t) ? ir(t, e) : (e && e.valueOf()) === (t && t.valueOf());
}
function ir(e, t) {
	return We(t) ? e.length === t.length && e.every((e, n) => e === t[n]) : e.length === 1 && e[0] === t;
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
	let t = qe(me), n = qe(m), r = j(() => {
		let n = W(e.to);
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
			let r = t[W(e.replace) ? "replace" : "push"](W(e.to)).catch(_);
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
var fr = /* @__PURE__ */ G({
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
		let n = St(ur(e)), { options: r } = qe(me), i = j(() => ({
			[_r(e.activeClass, r.linkActiveClass, "router-link-active")]: n.isActive,
			[_r(e.exactActiveClass, r.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
		}));
		return () => {
			let r = t.default && dr(t.default(n));
			return e.custom ? r : ut("a", {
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
		if (We(r)) {
			if (!We(i) || i.length !== r.length || r.some((e, t) => e.valueOf() !== i[t].valueOf())) return !1;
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
		return ze({}, JSON.parse(sessionStorage[Cr]));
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
		} else t.value = ze({}, l, {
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
		let o = ze({}, t.state, Nr(i.value.back, e, i.value.forward, !0), n, { position: i.value.position });
		a(e, o, !0), Ar(o.position, !0), r.value = e;
	}
	function s(e, n) {
		let o = ze({}, i.value, t.state, { forward: e });
		a(o.current, o, !0), Ar(o.position), Or(o.current), a(e, ze({}, Nr(r.value, e, null), { position: o.position + 1 }, n), !1), r.value = e;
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
	let i = ze({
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
			We(e) || (e = t[a] = [e]), e.push(o);
		} else t[a] = o;
	}
	return t;
}
function Br(e) {
	let t = "";
	for (let n in e) {
		let r = e[n];
		n = Gn(n), r == null ? r !== void 0 && (t += (t.length ? "&" : "") + n) : (We(r) ? r.map((e) => e && Wn(e)) : [r && Wn(r)]).forEach((e) => {
			e !== void 0 && (t += (t.length ? "&" : "") + n, e != null && (t += "=" + e));
		});
	}
	return t;
}
function Vr(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[n] = We(r) ? r.map((e) => e == null ? null : "" + e) : r == null ? r : "" + r);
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
	if (qe(pe, null)) return;
	let r = e.value;
	if (!r) return;
	let i = r, a = () => {
		i[t].delete(n);
	};
	Ue(a), It(a), tt(() => {
		let r = e.value;
		r && (i = r), i[t].add(n);
	}), i[t].add(n);
}
function Wr(e) {
	Ur(qe(Bt, {}), "leaveGuards", e);
}
function Gr(e) {
	Ur(qe(Bt, {}), "updateGuards", e);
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
	let t = qe(lt), n = j(() => e.route || t.value), r = qe(st, 0), i = j(() => {
		let e = W(r), { matched: t } = n.value, i;
		for (; (i = t[e]) && !i.components;) e++;
		return e;
	}), o = j(() => n.value.matched[i.value]);
	ye(st, j(() => i.value + 1)), ye(Bt, o), ye(lt, n), ye(m, sr(n));
	let s = /* @__PURE__ */ new Set();
	ye(a, s);
	let c = Me(), l = or;
	return T(() => [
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
var Qr = /*#__PURE__*/ G({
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
				u.instances[l] = a.value, pt(() => {
					for (; !e.el && e.component;) e = e.component.subTree;
					e.el?.getRootNode() === c._container.getRootNode() && o(s);
				});
			}, p = u.props[l], m = p ? p === !0 ? s.params : typeof p == "function" ? p(s) : p : null, h = ut(d, ze({}, m, t, {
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
	return qe(me);
}
function ni(e) {
	return qe(m);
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
	let n = ze({}, ai, t), r = [], i = n.start ? "^" : "", a = [], o = e.some((e) => e.some((e) => e.type === 1 && /\\[1-9k]/.test(e.regexp || "")));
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
				if (We(c) && !o) throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);
				let l = We(c) ? c.join("/") : c;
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
	let r = si(Rr(e.path), n), i = ze(r, {
		record: e,
		parent: t,
		children: [],
		alias: []
	});
	return t && !i.record.aliasOf == !t.record.aliasOf && t.children.push(i), i;
}
function pi(e, t) {
	let n = [], r = /* @__PURE__ */ new Map();
	t = N(di, t);
	function i(e) {
		return r.get(e);
	}
	function a(e, n, r) {
		let i = !r, s = hi(e);
		s.aliasOf = r && r.record;
		let l = N(t, e), u = [s];
		if ("alias" in e) {
			let t = typeof e.alias == "string" ? [e.alias] : e.alias;
			for (let e of t) u.push(hi(ze({}, s, {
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
			a = ze({}, n, e.params && mi(e.params, i.keys.map((e) => e.name))), yi(i, a, n), o = i.stringify(a);
		} else if (e.path != null) o = e.path, i = n.find((e) => e.re.test(o)), i && (a = i.parse(o), s = i.record.name, i.keys.forEach((e) => {
			e.optional && !a[e.name] && delete a[e.name];
		}));
		else {
			if (i = t.name ? r.get(t.name) : n.find((e) => e.re.test(t.path)), !i) throw Lt(1, {
				location: e,
				currentLocation: t
			});
			s = i.record.name, a = ze({}, t.params, e.params), yi(i, a, t.params), o = i.stringify(a);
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
	return e.reduce((e, t) => ze(e, t.meta), {});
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
	let d = $e.bind(null, (e) => "" + e), f = $e.bind(null, (e) => e == null ? e : qn(e)), p = $e.bind(null, Jn);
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
			return ze(r, o, {
				params: p(o.params),
				redirectedFrom: void 0,
				href: s
			});
		}
		a = ze({}, a || (e.path != null && e.path.startsWith("/") && !("name" in e && e.name) ? or : c.value));
		let o;
		e.path == null ? (o = ze({}, e, { params: f(e.params) }), a.params = f(a.params)) : o = ze({}, e, { path: Zn(n, e.path, a.path).path });
		let s = t.resolve(o, a), u = e.hash || "";
		s.params = d(p(s.params));
		let m = Qn(r, ze({}, e, {
			hash: Un(u),
			path: s.path
		})), h = i.createHref(m);
		return ze({
			fullPath: m,
			hash: u,
			query: r === Br ? Vr(e.query) : e.query || {}
		}, s, {
			redirectedFrom: void 0,
			href: h
		});
	}
	function x(e) {
		return typeof e == "string" ? Zn(n, e, c.value.path) : ze({}, e);
	}
	function S(e, t) {
		if (u !== e) return Lt(8, {
			from: t,
			to: e
		});
	}
	function te(e) {
		return ne(e);
	}
	function C(e) {
		return te(ze(x(e), { replace: !0 }));
	}
	function w(e, t) {
		let n = e.matched[e.matched.length - 1];
		if (n && n.redirect) {
			let { redirect: r } = n, i = typeof r == "function" ? r(e, t) : r;
			return typeof i == "string" && (i = i.includes("?") || i.includes("#") ? i = x(i) : { path: i }, i.params = {}), ze({
				query: e.query,
				hash: e.hash,
				params: i.path == null ? e.params : {}
			}, i);
		}
	}
	function ne(e, t) {
		let n = u = b(e), i = c.value, a = e.state, o = e.force, s = e.replace === !0, l = w(n, i);
		if (l) return ne(ze(x(l), {
			state: typeof l == "object" ? ze({}, a, l.state) : a,
			force: o,
			replace: s
		}), t || n);
		let d = n;
		d.redirectedFrom = t;
		let f;
		return !o && er(r, i, n) && (f = Lt(16, {
			to: d,
			from: i
		}), de(i, i)), (f ? Promise.resolve(f) : E(d, i)).catch((e) => be(e) ? be(e, 2) ? e : ue(e) : le(e, d, i)).then((e) => {
			if (e) {
				if (be(e, 2)) return ne(ze({ replace: s }, x(e.to), {
					state: typeof e.to == "object" ? ze({}, a, e.to.state) : a,
					force: o
				}), t || d);
			} else e = ae(d, i, !0, s, a);
			return ie(d, i, e), e;
		});
	}
	function T(e, t) {
		let n = S(e, t);
		return n ? Promise.reject(n) : Promise.resolve();
	}
	function re(e) {
		let t = he.values().next().value;
		return t && typeof t.runWithContext == "function" ? t.runWithContext(e) : e();
	}
	function E(e, t) {
		let n, [r, i, s] = Yr(e, t);
		n = Jr(r.reverse(), "beforeRouteLeave", e, t);
		for (let i of r) i.leaveGuards.forEach((r) => {
			n.push(Kr(r, e, t));
		});
		let c = T.bind(null, e, t);
		return n.push(c), A(n).then(() => {
			n = [];
			for (let r of a.list()) n.push(Kr(r, e, t));
			return n.push(c), A(n);
		}).then(() => {
			n = Jr(i, "beforeRouteUpdate", e, t);
			for (let r of i) r.updateGuards.forEach((r) => {
				n.push(Kr(r, e, t));
			});
			return n.push(c), A(n);
		}).then(() => {
			n = [];
			for (let r of s) if (r.beforeEnter) {
				if (We(r.beforeEnter)) for (let i of r.beforeEnter) n.push(Kr(i, e, t));
				else n.push(Kr(r.beforeEnter, e, t));
			}
			return n.push(c), A(n);
		}).then(() => (e.matched.forEach((e) => e.enterCallbacks = {}), n = Jr(s, "beforeRouteEnter", e, t, re), n.push(c), A(n))).then(() => {
			n = [];
			for (let r of o.list()) n.push(Kr(r, e, t));
			return n.push(c), A(n);
		}).catch((e) => be(e, 8) ? e : Promise.reject(e));
	}
	function ie(e, t, n) {
		s.list().forEach((r) => re(() => r(e, t, n)));
	}
	function ae(e, t, n, r, a) {
		let o = S(e, t);
		if (o) return o;
		let s = t === or, l = En && (s || !n) && kr(e.fullPath);
		n && (r || s ? i.replace(e.fullPath, a) : i.push(e.fullPath, a)), c.value = e, de(e, t, l), ue();
	}
	let oe;
	function D() {
		oe ||= i.listen((e, t, n) => {
			if (!ge.listening) return;
			let r = b(e), a = w(r, ge.currentRoute.value);
			if (a) {
				ne(ze(a, {
					replace: !0,
					force: !0
				}), r).catch(_);
				return;
			}
			u = r;
			let o = c.value;
			En && n.delta && Or(o.fullPath, n.delta), E(r, o).catch((e) => be(e, 12) ? e : be(e, 2) ? (ne(ze(x(e.to), { force: !0 }), r).then((e) => {
				be(e, 20) && !n.delta && n.type === "pop" && i.go(-1, !1);
			}).catch(_), Promise.reject()) : (n.delta && i.go(-n.delta, !1), le(e, r, o))).then((e) => {
				e ||= ae(r, o, !1), e && (n.delta && !be(e, 8) ? i.go(-n.delta, !1) : n.type === "pop" && be(e, 20) && i.go(-1, !1)), ie(r, o, e);
			}).catch(_);
		});
	}
	let se = Hr(), ce = Hr(), O;
	function le(e, t, n) {
		ue(e);
		let r = ce.list();
		return r.length ? r.forEach((r) => r(e, t, n)) : console.error(e), Promise.reject(e);
	}
	function k() {
		return O && c.value !== or ? Promise.resolve() : new Promise((e, t) => {
			se.add([e, t]);
		});
	}
	function ue(e) {
		return O || (O = !e, D(), se.list().forEach(([t, n]) => e ? n(e) : t()), se.reset()), e;
	}
	function de(t, n, r) {
		let { scrollBehavior: i } = e;
		return !En || !i ? Promise.resolve() : pt().then(() => i(t, n, r || null)).then((e) => t === c.value && e && Sr(e)).catch((e) => t === c.value && le(e, t, n));
	}
	let fe = (e) => i.go(e), pe, he = /* @__PURE__ */ new Set(), ge = {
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
		replace: C,
		go: fe,
		back: () => fe(-1),
		forward: () => fe(1),
		beforeEach: a.add,
		beforeResolve: o.add,
		afterEach: s.add,
		onError: ce.add,
		isReady: k,
		install(e) {
			e.vapor || (e.component("RouterLink", fr), e.component("RouterView", ei)), e.config.globalProperties.$router = ge, Object.defineProperty(e.config.globalProperties, "$route", {
				enumerable: !0,
				get: () => W(c)
			}), En && !pe && c.value === or && (pe = !0, te(i.location).catch((e) => {})), e.provide(me, ge), e.provide(m, sr(c)), e.provide(lt, c);
			let t = e.unmount;
			he.add(e), e.unmount = function() {
				he.delete(e), he.size < 1 && (u = or, oe && oe(), oe = null, c.value = or, pe = !1, O = !1), t();
			};
		}
	};
	function A(e) {
		return e.reduce((e, t) => e.then(() => re(t)), Promise.resolve());
	}
	return ge;
}
// node_modules/@nextcloud/vue/dist/chunks/constants2.mjs
var wi = /* @__PURE__ */ Symbol.for("NcContent:setHasAppNavigation"), Ti = /* @__PURE__ */ Symbol.for("NcContent:selector");
// node_modules/@nextcloud/vue/dist/chunks/NcContent.mjs
e(Ke);
var Ei = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM140 44C132.268 44 126 50.268 126 58V292C126 299.732 132.268 306 140 306H372C379.732 306 386 299.732 386 292V58C386 50.268 379.732 44 372 44H140Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", Di = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM112 44C119.732 44 126 50.268 126 58V292C126 299.732 119.732 306 112 306H20C12.268 306 6 299.732 6 292V58C6 50.268 12.268 44 20 44H112Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", Oi = { class: "vue-skip-actions__container" }, ki = { class: "vue-skip-actions__headline" }, Ai = { class: "vue-skip-actions__buttons" }, ji = /* @__PURE__ */ bt(/* @__PURE__ */ G({
	__name: "NcContent",
	props: { appName: {} },
	setup(e) {
		let t = e;
		ye(wi, c), ye(Ti, "#content-vue"), ye("appName", j(() => t.appName));
		let r = Pt(), i = E(!1), a = E(), o = j(() => a.value === "navigation" ? Di : Ei);
		Qe(() => {
			let e = document.getElementById("skip-actions");
			e && (e.innerHTML = "", e.classList.add("vue-skip-actions"));
		});
		function s() {
			k("toggle-navigation", { open: !0 }), pt(() => {
				window.location.hash = "app-navigation-vue", document.getElementById("app-navigation-vue").focus();
			});
		}
		function c(e) {
			i.value = e, a.value ||= "navigation";
		}
		return (t, c) => (X(), U("div", {
			id: "content-vue",
			class: J(["content", [`app-${e.appName.toLowerCase()}`, { "content--legacy": W(nt) }]])
		}, [(X(), z(Ie, { to: "#skip-actions" }, [n("div", Oi, [
			n("div", ki, K(W(B)("Keyboard navigation help")), 1),
			n("div", Ai, [Z(R(V, {
				href: "#app-navigation-vue",
				variant: "tertiary",
				onClick: I(s, ["prevent"]),
				onFocusin: c[0] ||= (e) => a.value = "navigation",
				onMouseover: c[1] ||= (e) => a.value = "navigation"
			}, {
				default: M(() => [H(K(W(B)("Skip to app navigation")), 1)]),
				_: 1
			}, 512), [[Ct, i.value]]), R(V, {
				href: "#app-content-vue",
				variant: "tertiary",
				onFocusin: c[2] ||= (e) => a.value = "content",
				onMouseover: c[3] ||= (e) => a.value = "content"
			}, {
				default: M(() => [H(K(W(B)("Skip to main content")), 1)]),
				_: 1
			})]),
			Z(R(Je, {
				class: "vue-skip-actions__image",
				svg: o.value,
				size: "auto"
			}, null, 8, ["svg"]), [[Ct, !W(r)]])
		])])), zt(t.$slots, "default", {}, void 0, !0)], 2));
	}
}), [["__scopeId", "data-v-8ad15cd8"]]), Mi = { name: "NcAppNavigationList" }, Ni = { class: "app-navigation-list" };
function Pi(e, t, n, r, i, a) {
	return X(), U("ul", Ni, [zt(e.$slots, "default", {}, void 0, !0)]);
}
var Fi = /* @__PURE__ */ bt(Mi, [["render", Pi], ["__scopeId", "data-v-d72957ed"]]);
// node_modules/@nextcloud/vue/dist/chunks/NcAppNavigation.mjs
e(Et);
var Ii = { class: "app-navigation-toggle-wrapper" }, Li = /* @__PURE__ */ bt(/* @__PURE__ */ G({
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
		let t = le(e, "open"), n = j(() => t.value ? B("Close navigation") : B("Open navigation"));
		return (e, r) => (X(), U("div", Ii, [R(W(V), {
			class: "app-navigation-toggle",
			"aria-controls": "app-navigation-vue",
			"aria-expanded": t.value ? "true" : "false",
			"aria-label": n.value,
			title: n.value,
			variant: "tertiary",
			onClick: r[0] ||= (e) => t.value = !t.value
		}, {
			icon: M(() => [R(Je, {
				path: W(re),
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
], zi = { class: "app-navigation__search" }, Bi = /* @__PURE__ */ bt(/* @__PURE__ */ G({
	__name: "NcAppNavigation",
	props: {
		ariaLabel: {},
		ariaLabelledby: {}
	},
	setup(e) {
		let t = e, r, i = qe(wi, () => y("NcAppNavigation is not mounted inside NcContent, this is probably an error."), !1), a = he("appNavigationContainer"), s = Pt(), c = E(!s.value), l = j(() => s.value && c.value);
		ce(() => {
			!t.ariaLabel && !t.ariaLabelledby && y("NcAppNavigation requires either `ariaLabel` or `ariaLabelledby` to be set for accessibility.");
		}), T(s, (e) => {
			c.value = !e, k("navigation-toggled", { open: c.value });
		}), T(l, () => {
			f();
		}), Ut(() => {
			i(!0), de("toggle-navigation", d), k("navigation-toggled", { open: c.value }), r = A(a.value, {
				allowOutsideClick: !0,
				clickOutsideDeactivates: () => (s.value && (r.deactivate({ returnFocus: !1 }), u(!1)), !1),
				fallbackFocus: a.value,
				trapStack: o(),
				escapeDeactivates: !1
			}), f();
		}), Ue(() => {
			i(!1), ge("toggle-navigation", d), r.deactivate();
		});
		function u(e) {
			if (c.value === e) {
				k("navigation-toggled", { open: c.value });
				return;
			}
			c.value = e === void 0 ? !c.value : e;
			let t = getComputedStyle(document.body), n = parseInt(t.getPropertyValue("--animation-slow")) || 200;
			setTimeout(() => {
				k("navigation-toggled", { open: c.value });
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
		return (t, r) => (X(), U("div", {
			ref: "appNavigationContainer",
			class: J(["app-navigation", {
				"app-navigation--closed": !c.value,
				"app-navigation--legacy": W(nt)
			}])
		}, [n("nav", {
			id: "app-navigation-vue",
			"aria-hidden": c.value ? "false" : "true",
			"aria-label": e.ariaLabel || void 0,
			"aria-labelledby": e.ariaLabelledby || void 0,
			class: "app-navigation__content",
			inert: !c.value || void 0,
			onKeydown: ie(p, ["esc"])
		}, [
			n("div", zi, [zt(t.$slots, "search", {}, void 0, !0)]),
			n("div", { class: J(["app-navigation__body", { "app-navigation__body--no-list": !t.$slots.list }]) }, [zt(t.$slots, "default", {}, void 0, !0)], 2),
			t.$slots.list ? (X(), z(Fi, {
				key: 0,
				class: "app-navigation__list"
			}, {
				default: M(() => [zt(t.$slots, "list", {}, void 0, !0)]),
				_: 3
			})) : Y("", !0),
			zt(t.$slots, "footer", {}, void 0, !0)
		], 40, Ri), R(Li, {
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
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-up-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Wi, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, Ui))], 16, Hi);
}
var Ki = /* @__PURE__ */ bt(Vi, [["render", Gi]]), qi = {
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
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Xi, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z" }, null, -1)], 8, Yi))], 16, Ji);
}
var Qi = /* @__PURE__ */ bt(qi, [["render", Zi]]);
// node_modules/@nextcloud/vue/dist/chunks/NcInputConfirmCancel.mjs
e(gt);
var $i = {
	name: "NcInputConfirmCancel",
	components: {
		IconArrowRight: Qi,
		IconClose: _e,
		NcButton: V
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
		return { isLegacy34: nt };
	},
	data() {
		return {
			labelConfirm: B("Confirm changes"),
			labelCancel: B("Cancel changes")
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
	let s = Se("IconArrowRight"), c = Se("NcButton"), l = Se("IconClose");
	return X(), U("div", { class: J(["app-navigation-input-confirm", { "app-navigation-input-confirm--legacy": i.isLegacy34 }]) }, [n("form", {
		onSubmit: t[1] ||= I((...e) => o.confirm && o.confirm(...e), ["prevent"]),
		onKeydown: t[2] ||= ie(I((...e) => o.cancel && o.cancel(...e), [
			"exact",
			"stop",
			"prevent"
		]), ["esc"]),
		onClick: t[3] ||= I(() => {}, ["stop", "prevent"])
	}, [
		Z(n("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.valueModel = e,
			type: "text",
			class: "app-navigation-input-confirm__input",
			placeholder: r.placeholder
		}, null, 8, ea), [[D, o.valueModel]]),
		R(c, {
			"aria-label": a.labelConfirm,
			type: "submit",
			variant: "primary",
			onClick: I(o.confirm, ["stop", "prevent"])
		}, {
			icon: M(() => [R(s, { size: 20 })]),
			_: 1
		}, 8, ["aria-label", "onClick"]),
		R(c, {
			"aria-label": a.labelCancel,
			type: "reset",
			variant: r.primary ? "primary" : "tertiary",
			onClick: I(o.cancel, ["stop", "prevent"])
		}, {
			icon: M(() => [R(l, { size: 20 })]),
			_: 1
		}, 8, [
			"aria-label",
			"variant",
			"onClick"
		])
	], 32)], 2);
}
var na = /* @__PURE__ */ bt($i, [["render", ta], ["__scopeId", "data-v-6926a0b8"]]), ra = /* @__PURE__ */ G({
	__name: "NcVNodes",
	props: { vnodes: {} },
	setup(e) {
		let t = e, n = ue();
		function r() {
			let e = t.vnodes || n.default?.({});
			return Array.isArray(e) ? i(e) : e;
		}
		function i(e) {
			return e.length === 1 ? e[0] : e;
		}
		return (e, t) => (X(), z(p(r)));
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
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon pencil-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", sa, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z" }, null, -1)], 8, oa))], 16, aa);
}
var la = /* @__PURE__ */ bt(ia, [["render", ca]]), ua = {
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
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon undo-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", pa, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z" }, null, -1)], 8, fa))], 16, da);
}
var ha = /* @__PURE__ */ bt(ua, [["render", ma]]);
e(at);
var ga = {
	name: "NcAppNavigationIconCollapsible",
	components: {
		NcButton: V,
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
		return { isLegacy34: nt };
	},
	computed: { labelButton() {
		return this.open ? B("Collapse menu") : B("Open menu");
	} },
	methods: { onClick(e) {
		this.$emit("click", e);
	} }
};
function _a(e, t, n, r, i, a) {
	let o = Se("ChevronUp"), s = Se("ChevronDown"), c = Se("NcButton");
	return X(), z(c, {
		class: J(["icon-collapse", {
			"icon-collapse--active": n.active,
			"icon-collapse--open": n.open
		}]),
		"aria-label": a.labelButton,
		variant: n.active && r.isLegacy34 ? "tertiary-on-primary" : "tertiary",
		onClick: a.onClick
	}, {
		icon: M(() => [n.open ? (X(), z(o, {
			key: 0,
			size: 20
		})) : (X(), z(s, {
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
var va = /* @__PURE__ */ bt(ga, [["render", _a], ["__scopeId", "data-v-cfbd3794"]]);
e(He, dt);
var ya = {
	name: "NcAppNavigationItem",
	components: {
		NcActions: fe,
		NcActionButton: ne,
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
			default: () => se(),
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
			isLegacy34: nt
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
			return this.editLabel ? this.editLabel : B("Edit item");
		},
		undoButtonAriaLabel() {
			return B("Undo changes");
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
			this.$emit("click", e), this.to === null && this.href === null && this.allowCollapse && this.$slots.default && (this.toggleCollapse(), e.preventDefault()), e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || n && (t?.(e), e.preventDefault(), this.isMobile && k("toggle-navigation", { open: !1 }));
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
	let s = Se("NcLoadingIcon"), c = Se("NcInputConfirmCancel"), l = Se("Pencil"), u = Se("NcActionButton"), d = Se("Undo"), f = Se("NcActions"), m = Se("NcAppNavigationIconCollapsible");
	return X(), U("li", {
		id: r.id,
		class: J([{
			"app-navigation-entry--opened": a.opened,
			"app-navigation-entry--pinned": r.pinned,
			"app-navigation-entry--collapsible": r.allowCollapse && !!e.$slots.default
		}, "app-navigation-entry-wrapper"])
	}, [(X(), z(p(o.isRouterLink ? "router-link" : "NcVNodes"), it(Ge({ ...o.isRouterLink && {
		custom: !0,
		to: r.to
	} })), {
		default: M(({ href: p, navigate: h, isActive: g }) => [n("div", { class: J(["app-navigation-entry", {
			"app-navigation-entry--editing": a.editingActive,
			"app-navigation-entry--deleted": r.undo,
			"app-navigation-entry--legacy": i.isLegacy34,
			active: r.to && g || r.active
		}]) }, [
			r.undo ? Y("", !0) : (X(), U("a", {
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
				onKeydown: t[3] ||= ie(I((...e) => o.handleTab && o.handleTab(...e), ["exact"]), ["tab"])
			}, [
				n("div", { class: J(["app-navigation-entry-icon", { [r.icon]: r.icon }]) }, [r.loading ? (X(), z(s, { key: 0 })) : zt(e.$slots, "icon", { active: r.active || r.to && g }, void 0, !0, 1)], 2),
				n("span", { class: J(["app-navigation-entry__name", { "hidden-visually": a.editingActive }]) }, K(r.name), 3),
				a.editingActive ? (X(), U("div", Sa, [R(c, {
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
				])])) : Y("", !0)
			], 40, xa)),
			r.undo ? (X(), U("div", Ca, [n("div", wa, K(r.name), 1)])) : Y("", !0),
			(e.$slots.actions || e.$slots.counter || r.editable || r.undo) && !a.editingActive ? (X(), U("div", {
				key: 2,
				class: J(["app-navigation-entry__utils", { "app-navigation-entry__utils--display-actions": r.forceDisplayActions || a.menuOpenLocalValue || r.menuOpen }])
			}, [e.$slots.counter ? (X(), U("div", Ta, [zt(e.$slots, "counter", {}, void 0, !0)])) : Y("", !0), e.$slots.actions || r.editable && !a.editingActive || r.undo ? (X(), z(f, {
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
				icon: M(() => [zt(e.$slots, "menu-icon", {}, void 0, !0)]),
				default: M(() => [
					r.editable && !a.editingActive ? (X(), z(u, {
						key: 0,
						"aria-label": o.editButtonAriaLabel,
						onClick: o.handleEdit
					}, {
						icon: M(() => [R(l, { size: 20 })]),
						default: M(() => [H(" " + K(r.editLabel), 1)]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : Y("", !0),
					r.undo ? (X(), z(u, {
						key: 1,
						"aria-label": o.undoButtonAriaLabel,
						onClick: o.handleUndo
					}, {
						icon: M(() => [R(d, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : Y("", !0),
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
			])) : Y("", !0)], 2)) : Y("", !0),
			r.allowCollapse && e.$slots.default ? (X(), z(m, {
				key: 3,
				active: r.to && g || r.active,
				open: a.opened,
				onClick: I(o.toggleCollapse, ["prevent", "stop"])
			}, null, 8, [
				"active",
				"open",
				"onClick"
			])) : Y("", !0),
			zt(e.$slots, "extra", {}, void 0, !0)
		], 2)]),
		_: 3
	}, 16)), o.canHaveChildren && e.$slots.default ? (X(), U("ul", Ea, [zt(e.$slots, "default", {}, void 0, !0)])) : Y("", !0)], 10, ba);
}
var Oa = /* @__PURE__ */ bt(ya, [["render", Da], ["__scopeId", "data-v-b0315290"]]), ka = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
		let n = t, r = e, a = i(), o = ue(), s = E([]), c = j(() => s.value.reduce((e, t) => (e[~~t.id] = t) && e, {})), l = j(() => s.value.length), u = E(null), d = E(!1), f = E({
			mouseDown: !1,
			dragging: !1,
			activeSplitter: null,
			cursorOffset: 0
		}), m = E({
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
				ne(C(e)), ve("resize", { event: e }, !0);
			}));
		}, ee = (e) => {
			f.value.dragging && (window.getSelection()?.removeAllRanges(), ve("resized", { event: e }, !0)), f.value.mouseDown = !1, f.value.activeSplitter = null, setTimeout(() => {
				f.value.dragging = !1, _(), document.documentElement.style.cursor = "";
			}, 100);
		}, b = (e, t) => {
			"ontouchstart" in window && (e.preventDefault(), m.value.splitter === t ? (clearTimeout(m.value.timeoutId), m.value.timeoutId = null, x(e, t), m.value.splitter = null) : (m.value.splitter = t, m.value.timeoutId = setTimeout(() => m.value.splitter = null, 500))), f.value.dragging || ve("splitter-click", {
				event: e,
				index: t
			}, !0);
		}, x = (e, t) => {
			if (ve("splitter-dblclick", {
				event: e,
				index: t
			}, !0), r.maximizePanes) {
				let n = 0;
				s.value = s.value.map((e, r) => (e.size = r === t ? e.max : e.min, r !== t && (n += e.min), e)), s.value[t].size -= n, ve("pane-maximize", {
					event: e,
					index: t,
					pane: s.value[t]
				}), ve("resized", {
					event: e,
					index: t
				}, !0);
			}
		}, S = (e, t) => {
			if (!r.keyboardStep) return;
			let n = r.horizontal ? e.key === "ArrowDown" : e.key === "ArrowRight", i = r.horizontal ? e.key === "ArrowUp" : e.key === "ArrowLeft";
			if (!n && !i) return;
			e.preventDefault(), f.value.activeSplitter = t;
			let a = (n ? 1 : -1) * (r.rtl && !r.horizontal ? -1 : 1), o = ae(t) + s.value[t].size;
			re(Math.min(Math.max(o + a * r.keyboardStep, 0), 100)), ve("resize", { event: e }, !0), ve("resized", { event: e }, !0), f.value.activeSplitter = null;
		}, te = (e, t) => {
			let n = c.value[t];
			n && ve("pane-click", {
				event: e,
				index: n.index,
				pane: n
			});
		}, C = (e) => {
			let t = u.value.getBoundingClientRect(), { clientX: n, clientY: i } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
			return {
				x: n - (r.horizontal ? 0 : f.value.cursorOffset) - t.left,
				y: i - (r.horizontal ? f.value.cursorOffset : 0) - t.top
			};
		}, w = (e) => {
			e = e[r.horizontal ? "y" : "x"];
			let t = u.value[r.horizontal ? "clientHeight" : "clientWidth"];
			return r.rtl && !r.horizontal && (e = t - e), e * 100 / t;
		}, ne = (e) => {
			re(w(e));
		}, re = (e) => {
			let t = f.value.activeSplitter;
			if (t === null || t >= s.value.length - 1) return;
			let n = {
				prevPanesSize: ae(t),
				nextPanesSize: oe(t),
				prevReachedMinPanes: 0,
				nextReachedMinPanes: 0
			}, i = 0 + (r.pushOtherPanes ? 0 : n.prevPanesSize), a = 100 - (r.pushOtherPanes ? 0 : n.nextPanesSize);
			e = Math.max(Math.min(e, a), i);
			let o = [t, t + 1], c = s.value[o[0]] || null, l = s.value[o[1]] || null, u = c !== null && c.max < 100 && e >= c.max + n.prevPanesSize, d = l !== null && l.max < 100 && e <= 100 - (l.max + oe(t + 1));
			if (u || d) u ? (c.size = c.max, l.size = Math.min(Math.max(100 - c.max - n.prevPanesSize - n.nextPanesSize, l.min), l.max)) : (c.size = Math.min(Math.max(100 - l.max - n.prevPanesSize - oe(t + 1), c.min), c.max), l.size = l.max);
			else {
				if (r.pushOtherPanes) {
					let t = ie(n, e);
					if (!t) return;
					({sums: n, panesToResize: o} = t), c = s.value[o[0]] || null, l = s.value[o[1]] || null;
				}
				c !== null && (c.size = Math.min(Math.max(e - n.prevPanesSize - n.prevReachedMinPanes, c.min), c.max)), l !== null && (l.size = Math.min(Math.max(100 - e - n.nextPanesSize - n.nextReachedMinPanes, l.min), l.max));
			}
		}, ie = (e, t) => {
			let n = f.value.activeSplitter, r = [n, n + 1];
			if (t < e.prevPanesSize + s.value[r[0]].min) {
				if (r[0] = D(n).index, e.prevReachedMinPanes = 0, r[0] < n && s.value.forEach((t, i) => {
					i > r[0] && i <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), r[0] === void 0) return e.prevReachedMinPanes = 0, s.value[0].size = s.value[0].min, s.value.forEach((t, r) => {
					r > 0 && r <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), s.value[r[1]].size = 100 - e.prevReachedMinPanes - s.value[0].min - e.prevPanesSize - e.nextPanesSize, null;
				e.prevPanesSize = ae(r[0]);
			}
			return t > 100 - e.nextPanesSize - s.value[r[1]].min && (r[1] = se(n).index, e.nextReachedMinPanes = 0, r[1] > n + 1 && s.value.forEach((t, i) => {
				i > n && i < r[1] && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), e.nextPanesSize = r[1] === void 0 ? 0 : oe(r[1] - 1), r[1] === void 0) ? (e.nextReachedMinPanes = 0, s.value.forEach((t, r) => {
				r >= n + 1 && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), r[0] !== void 0 && (s.value[r[0]].size = 100 - e.prevPanesSize - oe(r[0] - 1)), null) : {
				sums: e,
				panesToResize: r
			};
		}, ae = (e) => s.value.reduce((t, n, r) => t + (r < e ? n.size : 0), 0), oe = (e) => s.value.reduce((t, n, r) => t + (r > e + 1 ? n.size : 0), 0), D = (e) => [...s.value].reverse().find((t) => t.index < e && t.size > t.min) || {}, se = (e) => s.value.find((t) => t.index > e + 1 && t.size > t.min) || {}, ce = () => {
			let e = Array.from(u.value?.children || []);
			for (let t of e) {
				let e = t.classList.contains("splitpanes__pane"), n = t.classList.contains("splitpanes__splitter");
				!e && !n && (t.remove(), console.warn("Splitpanes: Only <pane> elements are allowed at the root of <splitpanes>. One of your DOM nodes was removed."));
			}
		}, O = (e, t, n = !1) => {
			let i = e - 1, a = document.createElement("div");
			a.classList.add("splitpanes__splitter"), n || (a.onmousedown = (e) => v(e, i), typeof window < "u" && "ontouchstart" in window && (a.ontouchstart = (e) => v(e, i)), a.onclick = (e) => b(e, i + 1), r.keyboardStep && (a.setAttribute("tabindex", "0"), a.setAttribute("role", "separator"), a.setAttribute("aria-orientation", r.horizontal ? "horizontal" : "vertical"), a.onkeydown = (e) => S(e, i))), a.ondblclick = (e) => x(e, i + 1), t.parentNode.insertBefore(a, t);
		}, le = (e) => {
			e.onmousedown = null, e.onclick = null, e.ondblclick = null, e.onkeydown = null, e.remove();
		}, k = () => {
			let e = Array.from(u.value?.children || []);
			for (let t of e) t.className.includes("splitpanes__splitter") && le(t);
			let t = 0;
			for (let n of e) n.className.includes("splitpanes__pane") && (!t && r.firstSplitter ? O(t, n, !0) : t && O(t, n), t++);
		}, de = ({ uid: e, ...t }) => {
			let n = c.value[e];
			for (let [e, r] of Object.entries(t)) n[e] = r;
		}, fe = !1, pe = (e) => {
			let t = -1;
			Array.from(u.value?.children || []).some((n) => (n.className.includes("splitpanes__pane") && t++, n.isSameNode(e.el))), s.value.splice(t, 0, {
				...e,
				index: t
			}), s.value.forEach((e, t) => e.index = t), d.value && !fe && (fe = !0, pt(() => {
				k(), he({ addedPane: s.value[t] }), ve("pane-add", { pane: s.value[t] }), fe = !1;
			}));
		}, me = (e) => {
			let t = s.value.findIndex((t) => t.id === e);
			s.value[t].el = null;
			let n = s.value.splice(t, 1)[0];
			s.value.forEach((e, t) => e.index = t), pt(() => {
				k(), ve("pane-remove", { pane: n }), he({ removedPane: {
					...n,
					index: t
				} });
			});
		}, he = (e = {}) => {
			!e.addedPane && !e.removedPane ? A() : s.value.some((e) => e.givenSize !== null || e.min || e.max < 100) ? _e(e) : ge(), d.value && ve("resized");
		}, ge = () => {
			let e = 100 / l.value, t = 100, n = [], r = [];
			for (let i of s.value) i.size = Math.max(Math.min(e, i.max), i.min), t -= i.size, i.size >= i.max && n.push(i.id), i.size <= i.min && r.push(i.id);
			Math.abs(t) > .1 && M(t, n, r);
		}, A = () => {
			let e = 100, t = [], n = [], r = 0;
			for (let i of s.value) e -= i.size, i.givenSize !== null && r++, i.size >= i.max && t.push(i.id), i.size <= i.min && n.push(i.id);
			let i = 100;
			if (e > .1) {
				for (let t of s.value) t.givenSize === null && (t.size = Math.max(Math.min(e / (l.value - r), t.max), t.min)), i -= t.size;
				i > .1 && M(i, t, n);
			}
		}, _e = ({ addedPane: e, removedPane: t } = {}) => {
			let n = s.value.reduce((e, t) => e + (t.givenSize === null ? 0 : t.givenSize), 0), r = s.value.filter((e) => e.givenSize === null).length, i = r > 0 ? (100 - n) / r : 0, a = 0, o = [], c = [];
			for (let e of s.value) a -= e.size, e.size >= e.max && o.push(e.id), e.size <= e.min && c.push(e.id);
			if (!(Math.abs(a) < .1)) {
				a = 100;
				for (let e of s.value) e.givenSize === null && (e.size = Math.max(Math.min(i, e.max), e.min)), a -= e.size, e.size >= e.max && o.push(e.id), e.size <= e.min && c.push(e.id);
				Math.abs(a) > .1 && M(a, o, c);
			}
		}, M = (e, t, n) => {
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
		}, ve = (e, t = void 0, i = !1) => {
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
		T(() => r.firstSplitter, () => k()), T(() => r.horizontal, (e) => pt(() => {
			n("direction-changed", {
				horizontal: e,
				panes: s.value.map((e) => ({
					min: e.min,
					max: e.max,
					size: e.size
				}))
			});
		})), Ut(() => {
			ce(), k(), he(), ve("ready"), d.value = !0;
		}), Re(() => d.value = !1);
		let be = () => {
			let { class: e, ...t } = a;
			return ut("div", {
				ref: u,
				class: [h.value, e],
				...t
			}, o.default?.());
		};
		return ye("panes", s), ye("indexedPanes", c), ye("horizontal", j(() => r.horizontal)), ye("requestUpdate", de), ye("onPaneAdd", pe), ye("onPaneRemove", me), ye("onPaneClick", te), (e, t) => (X(), z(p(be)));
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
		let t = e, n = qe("requestUpdate"), r = qe("onPaneAdd"), i = qe("horizontal"), a = qe("onPaneRemove"), o = qe("onPaneClick"), s = Ot()?.uid, c = qe("indexedPanes"), l = j(() => c.value[s]), u = E(null), d = j(() => {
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
		return T(() => d.value, (e) => n({
			uid: s,
			size: e
		})), T(() => f.value, (e) => n({
			uid: s,
			min: e
		})), T(() => p.value, (e) => n({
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
		}), Re(() => a(s)), (e, t) => (X(), U("div", {
			ref_key: "paneEl",
			ref: u,
			class: "splitpanes__pane",
			onClick: t[0] ||= (t) => W(o)(t, e._.uid),
			style: Ve(m.value)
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
	ot.error("The `@nextcloud/vue` library was used without setting / replacing the `appName`.");
}
var Na = Ma;
function Pa() {
	return W(qe("appName", Na));
}
var Fa = ja(() => {
	let e = Rt("core", "apps", []), t = Pa();
	return e.find(({ id: e }) => e === t)?.name ?? t;
});
// node_modules/@nextcloud/vue/dist/chunks/NcAppContent.mjs
e(kt);
var Ia = /* @__PURE__ */ bt(/* @__PURE__ */ G({
	__name: "NcAppContentDetailsToggle",
	setup(e) {
		let t = Pt();
		T(t, n), Ut(() => {
			n(t.value);
		}), Re(() => {
			t.value && n(!1);
		});
		function n(e = !0) {
			let t = document.querySelector(".app-navigation .app-navigation-toggle");
			t && (t.style.display = e ? "none" : "", e === !0 && k("toggle-navigation", { open: !1 }));
		}
		return (e, n) => (X(), z(W(V), {
			"aria-label": W(B)("Go back to the list"),
			class: J(["app-details-toggle", { "app-details-toggle--mobile": W(t) }]),
			title: W(B)("Go back to the list"),
			variant: "tertiary"
		}, {
			icon: M(() => [R(W(Je), {
				directional: "",
				path: W(ke)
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
}, Ba = v("nextcloud").persist().build(), Va = l().theming?.name ?? "Nextcloud", Ha = /* @__PURE__ */ bt(/* @__PURE__ */ G({
	__name: "NcAppContent",
	props: /* @__PURE__ */ Xe({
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
	emits: /* @__PURE__ */ Xe(["resizeList", "update:showDetails"], ["update:showDetails"]),
	setup(e, { emit: t }) {
		let i = le(e, "showDetails"), a = t, o = Pa(), s = Fa(), c = Pt(), l = xe(), u = h(() => e.disableSwipe ? void 0 : l.value, { onSwipeEnd(e, t) {
			Math.abs(u.lengthX.value) > 70 && (u.coordsStart.x < 150 && t === "right" ? k("toggle-navigation", { open: !0 }) : u.coordsStart.x < 450 && t === "left" && k("toggle-navigation", { open: !1 }));
		} }), d = E(), f = j(() => e.paneConfigKey === "" ? `pane-list-size-${o}` : `pane-list-size-${e.paneConfigKey}`), p = j(() => ({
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
		T(g, () => {
			g.value !== null && (document.title = g.value);
		}, { immediate: !0 }), T(() => e.paneConfigKey, v, { immediate: !0 }), Ut(v);
		function _(e) {
			let t = Math.trunc(e.panes[0].size);
			Ba.setItem(f.value, JSON.stringify(t)), d.value = t, a("resizeList", { size: t }), ot.debug("[NcAppContent] pane config", { listPaneSize: t });
		}
		function v() {
			let e = parseInt(Ba.getItem(f.value) ?? "", 10);
			!isNaN(e) && e !== d.value && (ot.debug("[NcAppContent] pane config", { listPaneSize: e }), d.value = e);
		}
		return (t, a) => (X(), U("main", {
			id: "app-content-vue",
			class: J(["app-content no-snapper", { "app-content--has-list": !!t.$slots.list }])
		}, [
			e.pageHeading ? (X(), U("h1", La, K(e.pageHeading), 1)) : Y("", !0),
			t.$slots.list ? (X(), U(F, { key: 1 }, [W(c) || e.layout === "no-split" ? (X(), U("div", {
				key: 0,
				class: J(["app-content-wrapper app-content-wrapper--no-split", {
					"app-content-wrapper--show-details": i.value,
					"app-content-wrapper--show-list": !i.value,
					"app-content-wrapper--mobile": W(c)
				}])
			}, [
				i.value ? (X(), z(Ia, {
					key: 0,
					onClick: a[0] ||= I((e) => i.value = !1, ["stop", "prevent"])
				})) : Y("", !0),
				Z(n("div", Ra, [zt(t.$slots, "list", {}, void 0, !0)], 512), [[Ct, !i.value]]),
				i.value ? zt(t.$slots, "default", {}, void 0, !0, 1) : Y("", !0)
			], 2)) : e.layout === "vertical-split" || e.layout === "horizontal-split" ? (X(), U("div", za, [R(W(ka), {
				horizontal: e.layout === "horizontal-split",
				class: J(["default-theme", {
					"splitpanes--horizontal": e.layout === "horizontal-split",
					"splitpanes--vertical": e.layout === "vertical-split"
				}]),
				rtl: W(r),
				onResized: _
			}, {
				default: M(() => [R(W(Aa), {
					class: "splitpanes__pane-list",
					size: d.value || p.value.list.size,
					minSize: p.value.list.min,
					maxSize: p.value.list.max
				}, {
					default: M(() => [zt(t.$slots, "list", {}, void 0, !0)]),
					_: 3
				}, 8, [
					"size",
					"minSize",
					"maxSize"
				]), R(W(Aa), {
					class: "splitpanes__pane-details",
					size: m.value,
					minSize: p.value.details.min,
					maxSize: p.value.details.max
				}, {
					default: M(() => [zt(t.$slots, "default", {}, void 0, !0)]),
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
			])])) : Y("", !0)], 64)) : Y("", !0),
			t.$slots.list ? Y("", !0) : zt(t.$slots, "default", {}, void 0, !0, 2)
		], 2));
	}
}), [["__scopeId", "data-v-5de09463"]]), Q = (e, t) => {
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
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-document-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Ka, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M13,9H18.5L13,3.5V9M6,2H14L20,8V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V4C4,2.89 4.89,2 6,2M15,18V16H6V18H15M18,14V12H6V14H18Z" }, null, -1)], 8, Ga))], 16, Wa);
}
var Ja = /*#__PURE__*/ Q(Ua, [["render", qa]]), Ya = {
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
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-document-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Qa, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M6,2A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2H6M6,4H13V9H18V20H6V4M8,12V14H16V12H8M8,16V18H13V16H8Z" }, null, -1)], 8, Za))], 16, Xa);
}
var eo = /*#__PURE__*/ Q(Ya, [["render", $a]]), to = {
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
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon account-group-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", io, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z" }, null, -1)], 8, ro))], 16, no);
}
var oo = /*#__PURE__*/ Q(to, [["render", ao]]), so = {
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
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon package-variant-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", uo, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M2,10.96C1.5,10.68 1.35,10.07 1.63,9.59L3.13,7C3.24,6.8 3.41,6.66 3.6,6.58L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.66,6.72 20.82,6.88 20.91,7.08L22.36,9.6C22.64,10.08 22.47,10.69 22,10.96L21,11.54V16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V10.96C2.7,11.13 2.32,11.14 2,10.96M12,4.15V4.15L12,10.85V10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V12.69L14,15.59C13.67,15.77 13.3,15.76 13,15.6V19.29L19,15.91M13.85,13.36L20.13,9.73L19.55,8.72L13.27,12.35L13.85,13.36Z" }, null, -1)], 8, lo))], 16, co);
}
var po = /*#__PURE__*/ Q(so, [["render", fo]]), mo = {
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
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon text-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", _o, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M14,17H7V15H14M17,13H7V11H17M17,9H7V7H17M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, go))], 16, ho);
}
var yo = /*#__PURE__*/ Q(mo, [["render", vo]]), bo = {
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
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bullhorn-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Co, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,8H4A2,2 0 0,0 2,10V14A2,2 0 0,0 4,16H5V20A1,1 0 0,0 6,21H8A1,1 0 0,0 9,20V16H12L17,20V4L12,8M15,15.6L13,14H4V10H13L15,8.4V15.6M21.5,12C21.5,13.71 20.54,15.26 19,16V8C20.53,8.75 21.5,10.3 21.5,12Z" }, null, -1)], 8, So))], 16, xo);
}
var To = /*#__PURE__*/ Q(bo, [["render", wo]]), Eo = {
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
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chart-bar-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", ko, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z" }, null, -1)], 8, Oo))], 16, Do);
}
var jo = /*#__PURE__*/ Q(Eo, [["render", Ao]]), Mo = {
	name: "FileCheckOutlineIcon",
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
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-check-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Fo, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M23.5 17L18.5 22L15 18.5L16.5 17L18.5 19L22 15.5L23.5 17M13.09 20H6V4H13V9H18V13.09C18.33 13.04 18.66 13 19 13S19.67 13.04 20 13.09V8L14 2H6C4.89 2 4 2.9 4 4V20C4 21.11 4.89 22 6 22H13.81C13.46 21.39 13.21 20.72 13.09 20Z" }, null, -1)], 8, Po))], 16, No);
}
var Lo = /*#__PURE__*/ Q(Mo, [["render", Io]]), Ro = {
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
}, zo = ["aria-hidden", "aria-label"], Bo = [
	"fill",
	"width",
	"height"
], Vo = { key: 0 };
function Ho(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon cog-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Vo, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" }, null, -1)], 8, Bo))], 16, zo);
}
var Uo = /*#__PURE__*/ Q(Ro, [["render", Ho]]), Wo = {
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
}, Go = ["aria-hidden", "aria-label"], Ko = [
	"fill",
	"width",
	"height"
], qo = { key: 0 };
function Jo(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon shield-account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", qo, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,5A3,3 0 0,1 15,8A3,3 0 0,1 12,11A3,3 0 0,1 9,8A3,3 0 0,1 12,5M17.13,17C15.92,18.85 14.11,20.24 12,20.92C9.89,20.24 8.08,18.85 6.87,17C6.53,16.5 6.24,16 6,15.47C6,13.82 8.71,12.47 12,12.47C15.29,12.47 18,13.79 18,15.47C17.76,16 17.47,16.5 17.13,17Z" }, null, -1)], 8, Ko))], 16, Go);
}
var Yo = /*#__PURE__*/ Q(Wo, [["render", Jo]]), Xo = {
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
}, Zo = ["aria-hidden", "aria-label"], Qo = [
	"fill",
	"width",
	"height"
], $o = { key: 0 };
function es(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon history-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", $o, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3" }, null, -1)], 8, Qo))], 16, Zo);
}
var ts = /*#__PURE__*/ Q(Xo, [["render", es]]), ns = {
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
}, rs = ["aria-hidden", "aria-label"], is = [
	"fill",
	"width",
	"height"
], as = { key: 0 };
function os(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon lock-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", as, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z" }, null, -1)], 8, is))], 16, rs);
}
var ss = /*#__PURE__*/ Q(ns, [["render", os]]), cs = {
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
}, ls = ["aria-hidden", "aria-label"], us = [
	"fill",
	"width",
	"height"
], ds = { key: 0 };
function fs(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bank-transfer-in-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", ds, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M2,15V12H5V10L9,13.5L5,17V15H2M22,8.7V10H10V8.7L16,5L22,8.7M10,17H22V19H10V17M15,11H17V16H15V11M11,11H13V16H11V11M19,11H21V16H19V11Z" }, null, -1)], 8, us))], 16, ls);
}
var ps = /*#__PURE__*/ Q(cs, [["render", fs]]), ms = {
	name: "CalendarClockOutlineIcon",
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
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon calendar-clock-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", _s, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M6 1V3H5C3.89 3 3 3.89 3 5V19C3 20.1 3.89 21 5 21H11.1C12.36 22.24 14.09 23 16 23C19.87 23 23 19.87 23 16C23 14.09 22.24 12.36 21 11.1V5C21 3.9 20.11 3 19 3H18V1H16V3H8V1M5 5H19V7H5M5 9H19V9.67C18.09 9.24 17.07 9 16 9C12.13 9 9 12.13 9 16C9 17.07 9.24 18.09 9.67 19H5M16 11.15C18.68 11.15 20.85 13.32 20.85 16C20.85 18.68 18.68 20.85 16 20.85C13.32 20.85 11.15 18.68 11.15 16C11.15 13.32 13.32 11.15 16 11.15M15 13V16.69L18.19 18.53L18.94 17.23L16.5 15.82V13Z" }, null, -1)], 8, gs))], 16, hs);
}
var ys = /*#__PURE__*/ Q(ms, [["render", vs]]), bs = {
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
}, xs = ["aria-hidden", "aria-label"], Ss = [
	"fill",
	"width",
	"height"
], Cs = { key: 0 };
function ws(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon counter-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Cs, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M4,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M4,6V18H11V6H4M20,18V6H18.76C19,6.54 18.95,7.07 18.95,7.13C18.88,7.8 18.41,8.5 18.24,8.75L15.91,11.3L19.23,11.28L19.24,12.5L14.04,12.47L14,11.47C14,11.47 17.05,8.24 17.2,7.95C17.34,7.67 17.91,6 16.5,6C15.27,6.05 15.41,7.3 15.41,7.3L13.87,7.31C13.87,7.31 13.88,6.65 14.25,6H13V18H15.58L15.57,17.14L16.54,17.13C16.54,17.13 17.45,16.97 17.46,16.08C17.5,15.08 16.65,15.08 16.5,15.08C16.37,15.08 15.43,15.13 15.43,15.95H13.91C13.91,15.95 13.95,13.89 16.5,13.89C19.1,13.89 18.96,15.91 18.96,15.91C18.96,15.91 19,17.16 17.85,17.63L18.37,18H20M8.92,16H7.42V10.2L5.62,10.76V9.53L8.76,8.41H8.92V16Z" }, null, -1)], 8, Ss))], 16, xs);
}
var Ts = /*#__PURE__*/ Q(bs, [["render", ws]]), Es = {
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
}, Ds = ["aria-hidden", "aria-label"], Os = [
	"fill",
	"width",
	"height"
], ks = { key: 0 };
function As(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon email-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", ks, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, Os))], 16, Ds);
}
var js = /*#__PURE__*/ Q(Es, [["render", As]]), Ms = {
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
}, Ns = ["aria-hidden", "aria-label"], Ps = [
	"fill",
	"width",
	"height"
], Fs = { key: 0 };
function Is(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon folder-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Fs, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6H12L10,4Z" }, null, -1)], 8, Ps))], 16, Ns);
}
var Ls = /*#__PURE__*/ Q(Ms, [["render", Is]]), Rs = {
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
}, zs = ["aria-hidden", "aria-label"], Bs = [
	"fill",
	"width",
	"height"
], Vs = { key: 0 };
function Hs(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon magnify-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Vs, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z" }, null, -1)], 8, Bs))], 16, zs);
}
var Us = /*#__PURE__*/ Q(Rs, [["render", Hs]]), Ws = {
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
}, Gs = ["aria-hidden", "aria-label"], Ks = [
	"fill",
	"width",
	"height"
], qs = { key: 0 };
function Js(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon star-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", qs, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" }, null, -1)], 8, Ks))], 16, Gs);
}
var Ys = /*#__PURE__*/ Q(Ws, [["render", Js]]), Xs = {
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
}, Zs = ["aria-hidden", "aria-label"], Qs = [
	"fill",
	"width",
	"height"
], $s = { key: 0 };
function ec(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon translate-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", $s, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12.87,15.07L10.33,12.56L10.36,12.53C12.1,10.59 13.34,8.36 14.07,6H17V4H10V2H8V4H1V6H12.17C11.5,7.92 10.44,9.75 9,11.35C8.07,10.32 7.3,9.19 6.69,8H4.69C5.42,9.63 6.42,11.17 7.67,12.56L2.58,17.58L4,19L9,14L12.11,17.11L12.87,15.07M18.5,10H16.5L12,22H14L15.12,19H19.87L21,22H23L18.5,10M15.88,17L17.5,12.67L19.12,17H15.88Z" }, null, -1)], 8, Qs))], 16, Zs);
}
var tc = /*#__PURE__*/ Q(Xs, [["render", ec]]);
// src/api/client.ts
function nc(e) {
	return Kt(`/apps/rechnungswerk/api/v1${e}`);
}
function rc(e) {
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
async function ic(e) {
	try {
		let { data: t } = await Ft.get(nc(e));
		return t;
	} catch (e) {
		throw rc(e);
	}
}
async function ac(e, t, n) {
	try {
		let { data: r } = n === void 0 ? await Ft.post(nc(e), t) : await Ft.post(nc(e), t, n);
		return r;
	} catch (e) {
		throw rc(e);
	}
}
async function oc(e, t) {
	try {
		let { data: n } = await Ft.patch(nc(e), t);
		return n;
	} catch (e) {
		throw rc(e);
	}
}
async function sc(e, t) {
	try {
		let { data: n } = await Ft.put(nc(e), t);
		return n;
	} catch (e) {
		throw rc(e);
	}
}
async function cc(e) {
	try {
		let { data: t } = await Ft.delete(nc(e));
		return t;
	} catch (e) {
		throw rc(e);
	}
}
async function lc(e, t, n) {
	try {
		let r = new FormData();
		r.append("file", t);
		let { data: i } = await Ft.post(nc(e), r, { onUploadProgress: (e) => {
			n !== void 0 && e.total !== void 0 && e.total > 0 && n(Math.round(e.loaded / e.total * 100));
		} });
		return i;
	} catch (e) {
		throw rc(e);
	}
}
// src/api/whatsnew.ts
var uc = () => ic("/whatsnew"), dc = () => ic("/whatsnew/all"), fc = () => ac("/whatsnew/seen", {});
// src/utils/modalEsc.ts
function pc(e, t) {
	e.target?.closest?.(".v-select.vs--open") || t();
}
// src/werkplusLinks.ts
function mc() {
	return Rt("rechnungswerk", "werkplusLinks", {
		buy: "",
		features: "",
		trial: "",
		source: ""
	});
}
// src/components/WhatsNewDialog.vue?vue&type=script&setup=true&lang.ts
var hc = { class: "whatsnew" }, gc = {
	key: 0,
	class: "whatsnew__empty"
}, _c = { class: "whatsnew__version" }, vc = { class: "whatsnew__icon" }, yc = { class: "whatsnew__body" }, bc = { class: "whatsnew__entry-title" }, xc = {
	key: 0,
	class: "whatsnew__badge"
}, Sc = { class: "whatsnew__entry-text" }, Cc = {
	key: 0,
	class: "whatsnew__where"
}, wc = { key: 0 }, Tc = ["href"], Ec = { class: "actions" }, Dc = "whatsnew-title", Oc = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "WhatsNewDialog",
	setup(e, { expose: t }) {
		let r = mc(), i = {
			"account-group": oo,
			"chart-bar": jo,
			cog: Uo,
			counter: Ts,
			email: js,
			"file-document": Ja,
			folder: Ls,
			magnify: Us,
			star: Ys,
			translate: tc
		}, a = E(!1), o = E([]), s = E(!1), c = O("rechnungswerk", "Was ist neu in RechnungsWerk");
		function l(e) {
			return i[e] ?? Ys;
		}
		Ut(async () => {
			try {
				let e = await uc();
				e.entries.length > 0 && (o.value = [{
					version: e.version,
					entries: e.entries
				}], s.value = !1, a.value = !0);
			} catch {}
		});
		async function d() {
			try {
				let e = await dc();
				if (a.value && !s.value) return;
				o.value = e.versions, s.value = !0, a.value = !0;
			} catch {}
		}
		async function f() {
			if (a.value = !1, !s.value) try {
				await fc();
			} catch {}
		}
		return t({ openArchive: d }), (e, t) => a.value ? (X(), z(W(Ht), {
			key: 0,
			labelId: Dc,
			onKeydown: t[0] ||= ie((e) => W(pc)(e, f), ["esc"]),
			onClose: f
		}, {
			default: M(() => [n("div", hc, [
				n("h2", { id: Dc }, K(W(c)), 1),
				s.value && o.value.length === 0 ? (X(), U("p", gc, K(W(O)("rechnungswerk", "Noch keine Neuerungen.")), 1)) : Y("", !0),
				(X(!0), U(F, null, u(o.value, (e) => (X(), U("div", {
					key: e.version,
					class: "whatsnew__group"
				}, [n("p", _c, K(W(O)("rechnungswerk", "Version {version}", { version: e.version })), 1), (X(!0), U(F, null, u(e.entries, (t, i) => (X(), U("div", {
					key: e.version + "-" + i,
					class: "whatsnew__entry"
				}, [n("div", vc, [(X(), z(p(l(t.icon)), { size: 22 }))]), n("div", yc, [
					n("h3", bc, [H(K(t.title) + " ", 1), t.plus ? (X(), U("span", xc, "WerkPlus")) : Y("", !0)]),
					n("p", Sc, K(t.text), 1),
					t.where ? (X(), U("p", Cc, [
						H(K(W(O)("rechnungswerk", "Zu finden unter")) + " ", 1),
						n("b", null, K(t.where), 1),
						t.adminOnly ? (X(), U("span", wc, K(" " + W(O)("rechnungswerk", "(nur für Administratoren)")), 1)) : Y("", !0)
					])) : Y("", !0),
					t.plus ? (X(), U("a", {
						key: 1,
						class: "whatsnew__link",
						href: W(r).features,
						target: "_blank",
						rel: "noreferrer noopener"
					}, K(W(O)("rechnungswerk", "Mehr zu WerkPlus")), 9, Tc)) : Y("", !0)
				])]))), 128))]))), 128)),
				n("div", Ec, [R(W(V), {
					variant: "primary",
					onClick: f
				}, {
					default: M(() => [H(K(s.value ? W(O)("rechnungswerk", "Schließen") : W(O)("rechnungswerk", "Alles klar")), 1)]),
					_: 1
				})])
			])]),
			_: 1
		})) : Y("", !0);
	}
}), [["__scopeId", "data-v-20e2cd4c"]]), kc = {
	name: "SourceRepositoryIcon",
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
}, Ac = ["aria-hidden", "aria-label"], jc = [
	"fill",
	"width",
	"height"
], Mc = { key: 0 };
function Nc(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon source-repository-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Mc, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12.75,13.5C15.5,13.5 16.24,11.47 16.43,10.4C17.34,10.11 18,9.26 18,8.25C18,7 17,6 15.75,6C14.5,6 13.5,7 13.5,8.25C13.5,9.19 14.07,10 14.89,10.33C14.67,11 14,12 12,12C10.62,12 9.66,12.35 9,12.84V8.87C9.87,8.56 10.5,7.73 10.5,6.75C10.5,5.5 9.5,4.5 8.25,4.5C7,4.5 6,5.5 6,6.75C6,7.73 6.63,8.56 7.5,8.87V15.13C6.63,15.44 6,16.27 6,17.25C6,18.5 7,19.5 8.25,19.5C9.5,19.5 10.5,18.5 10.5,17.25C10.5,16.32 9.94,15.5 9.13,15.18C9.41,14.5 10.23,13.5 12.75,13.5M8.25,16.5A0.75,0.75 0 0,1 9,17.25A0.75,0.75 0 0,1 8.25,18A0.75,0.75 0 0,1 7.5,17.25A0.75,0.75 0 0,1 8.25,16.5M8.25,6A0.75,0.75 0 0,1 9,6.75A0.75,0.75 0 0,1 8.25,7.5A0.75,0.75 0 0,1 7.5,6.75A0.75,0.75 0 0,1 8.25,6M15.75,7.5A0.75,0.75 0 0,1 16.5,8.25A0.75,0.75 0 0,1 15.75,9A0.75,0.75 0 0,1 15,8.25A0.75,0.75 0 0,1 15.75,7.5Z" }, null, -1)], 8, jc))], 16, Ac);
}
var Pc = /*#__PURE__*/ Q(kc, [["render", Nc]]), Fc = /* @__PURE__ */ G({
	__name: "SourceCodeLink",
	setup(e) {
		let t = mc().source, n = E(null);
		return Ut(() => {
			n.value?.$el?.querySelector("a")?.setAttribute("rel", "noopener noreferrer");
		}), (e, r) => W(t) ? (X(), z(W(Oa), {
			key: 0,
			ref_key: "item",
			ref: n,
			name: W(O)("rechnungswerk", "Quellcode (AGPL)"),
			href: W(t)
		}, {
			icon: M(() => [R(Pc, { size: 20 })]),
			_: 1
		}, 8, ["name", "href"])) : Y("", !0);
	}
}), Ic = () => ic("/permission-info"), Lc = () => ic("/permissions"), Rc = (e) => sc("/permissions", e), zc = (e) => ic(`/principals/search?query=${encodeURIComponent(e)}`), Bc = Tn("permissions", () => {
	let e = E(null), t = E(!1);
	async function n() {
		try {
			e.value = await Ic();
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
function Vc() {
	return Rt("rechnungswerk", "sepaEnabled", !1) === !0;
}
function Hc() {
	return Rt("rechnungswerk", "sepaOpenBatches", !1) === !0;
}
function Uc() {
	return Rt("rechnungswerk", "recurringEnabled", !1) === !0;
}
// src/App.vue
var Wc = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "App",
	setup(e) {
		let t = Bc(), n = j(() => t.info?.hasAccess ?? !1), r = Vc(), i = j(() => t.info?.isAdmin ?? !1), a = E(null);
		function o(e) {
			e?.preventDefault(), a.value?.openArchive();
		}
		return Ut(() => {
			t.fetch();
		}), (e, s) => {
			let c = Se("router-view");
			return X(), z(W(ji), { appName: "rechnungswerk" }, {
				default: M(() => [W(t).loaded ? n.value ? (X(), U(F, { key: 2 }, [
					R(W(Bi), null, {
						footer: M(() => [
							R(W(Oa), {
								name: W(O)("rechnungswerk", "Protokoll"),
								to: { name: "audit" }
							}, {
								icon: M(() => [R(ts, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(W(Oa), {
								name: W(O)("rechnungswerk", "Neuerungen"),
								onClick: o
							}, {
								icon: M(() => [R(To, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(W(Oa), {
								name: W(O)("rechnungswerk", "Einstellungen"),
								to: { name: "my-contact" }
							}, {
								icon: M(() => [R(Uo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							i.value ? (X(), z(W(Oa), {
								key: 0,
								name: W(O)("rechnungswerk", "Verwaltung"),
								to: { name: "settings" }
							}, {
								icon: M(() => [R(Yo, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : Y("", !0),
							R(Fc)
						]),
						default: M(() => [
							R(W(Oa), {
								name: W(O)("rechnungswerk", "Rechnungen"),
								to: { name: "invoices" }
							}, {
								icon: M(() => [R(Ja, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							W(r) || W(Hc)() ? (X(), z(W(Oa), {
								key: 0,
								name: W(O)("rechnungswerk", "Lastschriften"),
								to: { name: "sepa-batches" }
							}, {
								icon: M(() => [R(ps, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : Y("", !0),
							R(W(Oa), {
								name: W(O)("rechnungswerk", "Serienrechnungen"),
								to: { name: "recurring" }
							}, {
								icon: M(() => [R(ys, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(W(Oa), {
								name: W(O)("rechnungswerk", "Angebote"),
								to: { name: "quotes" }
							}, {
								icon: M(() => [R(eo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(W(Oa), {
								name: W(O)("rechnungswerk", "Kunden"),
								to: { name: "customers" }
							}, {
								icon: M(() => [R(oo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(W(Oa), {
								name: W(O)("rechnungswerk", "Produkte"),
								to: { name: "products" }
							}, {
								icon: M(() => [R(po, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(W(Oa), {
								name: W(O)("rechnungswerk", "Textbausteine"),
								to: { name: "text-snippets" }
							}, {
								icon: M(() => [R(yo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(W(Oa), {
								name: W(O)("rechnungswerk", "Auswertung"),
								to: { name: "reports" }
							}, {
								icon: M(() => [R(jo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(W(Oa), {
								name: W(O)("rechnungswerk", "E-Rechnung prüfen"),
								to: { name: "einvoice-check" }
							}, {
								icon: M(() => [R(Lo, { size: 20 })]),
								_: 1
							}, 8, ["name"])
						]),
						_: 1
					}),
					R(W(Ha), null, {
						default: M(() => [R(c)]),
						_: 1
					}),
					R(Oc, {
						ref_key: "whatsNew",
						ref: a
					}, null, 512)
				], 64)) : (X(), z(W(Ha), { key: 1 }, {
					default: M(() => [R(W(ve), {
						name: W(O)("rechnungswerk", "Kein Zugriff"),
						description: W(O)("rechnungswerk", "Du bist für RechnungsWerk nicht freigeschaltet. Wende dich an einen Administrator.")
					}, {
						icon: M(() => [R(ss, { size: 20 })]),
						_: 1
					}, 8, ["name", "description"])]),
					_: 1
				})) : (X(), z(W(Ha), { key: 0 }, {
					default: M(() => [R(W(f), {
						class: "rw-app-loading",
						size: 44
					})]),
					_: 1
				}))]),
				_: 1
			});
		};
	}
}), [["__scopeId", "data-v-dc8391ee"]]);
// node_modules/@nextcloud/vue/dist/functions/dialog/index.mjs
function Gc(e, t = {}, n = {}) {
	let { container: r } = n;
	"container" in t && typeof t.container == "string" && (r ??= t.container);
	let i = (typeof r == "string" && document.querySelector(r) || document.body).appendChild(document.createElement("div"));
	return new Promise((n, r) => {
		let a = w(e, {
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
var Kc = ["role"], qc = { class: "notecard__content" }, Jc = {
	key: 0,
	class: "notecard__heading"
}, Yc = { class: "notecard__text" }, Xc = {
	key: 0,
	class: "notecard__actions"
}, $ = /* @__PURE__ */ bt(/* @__PURE__ */ G({
	__name: "NcNoteCard",
	props: {
		heading: { default: void 0 },
		showAlert: { type: Boolean },
		text: { default: void 0 },
		type: { default: "warning" }
	},
	setup(e) {
		let t = e, r = ue(), i = j(() => t.showAlert || t.type === "error"), a = j(() => {
			switch (t.type) {
				case "error": return te;
				case "success": return ae;
				case "info": return je;
				case "neutral": return Fe;
				default: return Ee;
			}
		});
		return (t, o) => (X(), U("div", {
			class: J(["notecard", {
				[`notecard--${e.type}`]: e.type,
				"notecard--legacy": W(mt),
				"notecard--with-actions": r.actions
			}]),
			role: i.value ? "alert" : "note"
		}, [
			zt(t.$slots, "icon", {}, () => [R(W(Je), {
				path: a.value,
				class: J(["notecard__icon", { "notecard__icon--heading": e.heading }]),
				inline: ""
			}, null, 8, ["path", "class"])], !0),
			n("div", qc, [e.heading ? (X(), U("p", Jc, K(e.heading), 1)) : Y("", !0), zt(t.$slots, "default", {}, () => [n("p", Yc, K(e.text), 1)], !0)]),
			r.actions ? (X(), U("div", Xc, [zt(t.$slots, "actions", {}, void 0, !0)])) : Y("", !0)
		], 10, Kc));
	}
}), [["__scopeId", "data-v-c0e644a0"]]), Zc = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-move\" viewBox=\"0 0 24 24\"><path d=\"M14,18V15H10V11H14V8L19,13M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z\" /></svg>", Qc = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-multiple\" viewBox=\"0 0 24 24\"><path d=\"M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z\" /></svg>", $c = class extends Error {}, el = class {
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
		let { default: e } = await import("./FilePicker-qWi4RBGN-CDnS2uBF.chunk.mjs"), t = await Gc(e, {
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
		if (!Array.isArray(t) || t.length === 0) throw new $c("FilePicker: No nodes selected");
		return t;
	}
	async pick() {
		let e = await this.pickNodes();
		return this.multiSelect ? e.map((e) => e.path) : e[0]?.path ?? "/";
	}
}, tl = class {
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
		return typeof this.buttons == "function" && (Ye.warn("FilePicker buttons were set to factory, now overwritten with button object."), this.buttons = []), this.buttons.push(e), this;
	}
	setButtonFactory(e) {
		return this.buttons = e, this;
	}
	setType(e) {
		return this.buttons = (t, n) => {
			let r = [], i = t[0]?.displayname || Dt(n);
			if (e === 1) {
				let e = Le("Choose");
				t.length === 1 ? e = Le("Choose {file}", { file: i }) : this.multiSelect && (e = yt("Choose %n file", "Choose %n files", t.length)), r.push({
					callback: () => {},
					label: e,
					variant: "primary"
				});
			}
			return (e === 4 || e === 3) && r.push({
				callback: () => {},
				label: i ? Le("Copy to {target}", { target: i }) : Le("Copy"),
				icon: Qc,
				variant: e === 3 ? "primary" : "secondary"
			}), (e === 4 || e === 2) && r.push({
				callback: () => {},
				label: i ? Le("Move to {target}", { target: i }) : Le("Move"),
				icon: Zc,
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
		return new el(this.title, this.multiSelect, this.mimeTypeFilter, this.directoriesAllowed, this.noMenu, this.buttons, this.path, this.filter, this.canPick, this.container, this.disabledNavigation);
	}
};
function nl(e) {
	return new tl(e);
}
// node_modules/vue-material-design-icons/InformationOutline.vue
var rl = {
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
}, il = ["aria-hidden", "aria-label"], al = [
	"fill",
	"width",
	"height"
], ol = { key: 0 };
function sl(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon information-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", ol, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z" }, null, -1)], 8, al))], 16, il);
}
var cl = /*#__PURE__*/ Q(rl, [["render", sl]]), ll = { class: "info-icon-wrapper" }, ul = {
	class: "info-popup",
	tabindex: "0"
}, dl = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "InfoIcon",
	setup(e) {
		return (e, t) => (X(), U("span", ll, [R(W(ct), {
			popupRole: "tooltip",
			noFocusTrap: ""
		}, {
			trigger: M(() => [R(cl, {
				class: "info-icon",
				size: 14,
				tabindex: "0"
			})]),
			default: M(() => [n("div", ul, [zt(e.$slots, "default", {}, void 0, !0)])]),
			_: 3
		})]));
	}
}), [["__scopeId", "data-v-6c57a620"]]), fl = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "DebitStatusChip",
	props: {
		status: {},
		paid: { type: Boolean },
		cancelled: { type: Boolean }
	},
	setup(e) {
		let t = e, n = j(() => t.status === "scheduled" ? O("rechnungswerk", "Lastschrift eingeplant") : t.status === "submitted" ? O("rechnungswerk", "Lastschrift eingereicht") : O("rechnungswerk", "Rücklastschrift"));
		return (t, r) => e.status && !e.cancelled ? (X(), U("span", {
			key: 0,
			class: J([
				"rw-pill",
				"rw-debit-chip",
				e.status === "returned" && e.paid ? "rw-debit-chip--settled" : `rw-debit-chip--${e.status}`
			])
		}, K(n.value), 3)) : Y("", !0);
	}
}), [["__scopeId", "data-v-e26971ad"]]), pl = {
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
}, ml = ["aria-hidden", "aria-label"], hl = [
	"fill",
	"width",
	"height"
], gl = { key: 0 };
function _l(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon plus-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", gl, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" }, null, -1)], 8, hl))], 16, ml);
}
var vl = /*#__PURE__*/ Q(pl, [["render", _l]]), yl = {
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
}, bl = ["aria-hidden", "aria-label"], xl = [
	"fill",
	"width",
	"height"
], Sl = { key: 0 };
function Cl(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon download-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Sl, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z" }, null, -1)], 8, xl))], 16, bl);
}
var wl = /*#__PURE__*/ Q(yl, [["render", Cl]]), Tl = {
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
}, El = ["aria-hidden", "aria-label"], Dl = [
	"fill",
	"width",
	"height"
], Ol = { key: 0 };
function kl(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon content-copy-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Ol, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z" }, null, -1)], 8, Dl))], 16, El);
}
var Al = /*#__PURE__*/ Q(Tl, [["render", kl]]), jl = {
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
}, Ml = ["aria-hidden", "aria-label"], Nl = [
	"fill",
	"width",
	"height"
], Pl = { key: 0 };
function Fl(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon pencil-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Pl, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z" }, null, -1)], 8, Nl))], 16, Ml);
}
var Il = /*#__PURE__*/ Q(jl, [["render", Fl]]), Ll = {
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
}, Rl = ["aria-hidden", "aria-label"], zl = [
	"fill",
	"width",
	"height"
], Bl = { key: 0 };
function Vl(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon close-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Bl, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z" }, null, -1)], 8, zl))], 16, Rl);
}
var Hl = /*#__PURE__*/ Q(Ll, [["render", Vl]]), Ul = {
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
}, Wl = ["aria-hidden", "aria-label"], Gl = [
	"fill",
	"width",
	"height"
], Kl = { key: 0 };
function ql(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon check-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Kl, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" }, null, -1)], 8, Gl))], 16, Wl);
}
var Jl = /*#__PURE__*/ Q(Ul, [["render", ql]]), Yl = {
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
}, Xl = ["aria-hidden", "aria-label"], Zl = [
	"fill",
	"width",
	"height"
], Ql = { key: 0 };
function $l(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon clock-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Ql, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z" }, null, -1)], 8, Zl))], 16, Xl);
}
var eu = /*#__PURE__*/ Q(Yl, [["render", $l]]), tu = {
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
}, nu = ["aria-hidden", "aria-label"], ru = [
	"fill",
	"width",
	"height"
], iu = { key: 0 };
function au(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon help-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", iu, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z" }, null, -1)], 8, ru))], 16, nu);
}
var ou = /*#__PURE__*/ Q(tu, [["render", au]]), su = {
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
}, cu = ["aria-hidden", "aria-label"], lu = [
	"fill",
	"width",
	"height"
], uu = { key: 0 };
function du(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon alert-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", uu, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z" }, null, -1)], 8, lu))], 16, cu);
}
var fu = /*#__PURE__*/ Q(su, [["render", du]]), pu = {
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
}, mu = ["aria-hidden", "aria-label"], hu = [
	"fill",
	"width",
	"height"
], gu = { key: 0 };
function _u(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon checkbox-blank-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", gu, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,5V19H5V5H19Z" }, null, -1)], 8, hu))], 16, mu);
}
var vu = /*#__PURE__*/ Q(pu, [["render", _u]]), yu = {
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
}, bu = ["aria-hidden", "aria-label"], xu = [
	"fill",
	"width",
	"height"
], Su = { key: 0 };
function Cu(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon checkbox-marked-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Su, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M10,17L5,12L6.41,10.58L10,14.17L17.59,6.58L19,8M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, xu))], 16, bu);
}
var wu = /*#__PURE__*/ Q(yu, [["render", Cu]]), Tu = {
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
}, Eu = ["aria-hidden", "aria-label"], Du = [
	"fill",
	"width",
	"height"
], Ou = { key: 0 };
function ku(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon check-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Ou, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" }, null, -1)], 8, Du))], 16, Eu);
}
var Au = /*#__PURE__*/ Q(Tu, [["render", ku]]), ju = {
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
}, Mu = ["aria-hidden", "aria-label"], Nu = [
	"fill",
	"width",
	"height"
], Pu = { key: 0 };
function Fu(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon close-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Pu, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" }, null, -1)], 8, Nu))], 16, Mu);
}
var Iu = /*#__PURE__*/ Q(ju, [["render", Fu]]), Lu = () => ic("/invoices"), Ru = (e) => ic(`/invoices/${e}`), zu = (e) => ac("/invoices", { data: e }), Bu = (e, t) => oc(`/invoices/${e}`, { data: t }), Vu = (e) => cc(`/invoices/${e}`), Hu = (e) => ac(`/invoices/${e}/commit`, {}), Uu = (e) => ac(`/invoices/${e}/cancel`, {}), Wu = (e) => ac(`/invoices/${e}/duplicate`, {}), Gu = (e, t) => ac(`/invoices/${e}/pay`, t ? { date: t } : {}), Ku = (e) => ac(`/invoices/${e}/unpay`, {}), qu = (e) => nc(`/invoices/${e}/pdf`), Ju = (e) => nc(`/invoices/${e}/preview`) + "?t=" + Date.now(), Yu = (e) => {
	let t = document.createElement("a");
	t.href = qu(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, Xu = (e, t) => ac(`/invoices/${e}/send`, t), Zu = (e) => ac(`/invoices/${e}/datev`, {}), Qu = Tn("invoice", () => {
	let e = E([]), t = E(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await Lu();
		} finally {
			t.value = !1;
		}
	}
	let r = (e) => Ru(e);
	async function i(e) {
		let t = await zu(e);
		return await n(), t;
	}
	async function a(e, t) {
		let r = await Bu(e, t);
		return await n(), r;
	}
	async function o(t) {
		await Vu(t), e.value = e.value.filter((e) => e.id !== t);
	}
	async function s(e) {
		let t = await Hu(e);
		return await n(), t;
	}
	async function c(e) {
		let t = await Uu(e);
		return await n(), t;
	}
	async function l(e) {
		let t = await Wu(e);
		return await n(), t;
	}
	async function u(e, t) {
		let r = await Gu(e, t);
		return await n(), r;
	}
	async function d(e) {
		let t = await Ku(e);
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
}), $u = [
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
], ed = {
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
}, td = [
	1900,
	700,
	0
], nd = "Gem. § 19 UStG enthält der Rechnungsbetrag keine Umsatzsteuer.", rd = {
	invoice: "Rechnung",
	quote: "Angebot"
}, id = {
	opening: "Anrede & Einleitung",
	closing: "Schlusstext"
}, ad = {
	draft: "Entwurf",
	committed: "Festgeschrieben",
	cancelled: "Storniert"
}, od = {
	invoice: "Rechnung",
	cancellation: "Storno",
	quote: "Angebot",
	recurring_template: "Serienvorlage"
}, sd = {
	draft: "Entwurf",
	open: "Offen",
	expired: "Abgelaufen",
	accepted: "Angenommen",
	rejected: "Abgelehnt",
	converted: "Übernommen",
	superseded: "Revidiert"
}, cd = [
	"customerNumber",
	"contactPerson",
	"orderNumber",
	"referenceNumber",
	"buyerReference",
	"contractNumber",
	"projectReference",
	"supplierNumber"
], ld = (e) => ac("/smtp/test", e), ud = () => ic("/settings"), dd = (e) => sc("/settings", { data: e }), fd = (e) => sc("/settings/logo", { path: e }), pd = () => cc("/settings/logo"), md = (e) => `${nc("/settings/logo")}?v=${e}`, hd = (e) => sc("/settings/archive-folder", { path: e }), gd = () => cc("/settings/archive-folder"), _d = Tn("settings", () => {
	let e = E(null), t = E(!1), n = E(!1), r = j(() => {
		let t = e.value?.taxRates;
		return Array.isArray(t) && t.length > 0 ? t : td.map((e) => ({
			rateBp: e,
			label: null
		}));
	});
	async function i() {
		t.value = !0;
		try {
			e.value = await ud();
		} finally {
			t.value = !1;
		}
	}
	async function a(t) {
		n.value = !0;
		try {
			return e.value = await dd(t), e.value;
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
function vd(e) {
	return e.includes(".") ? /^\d{1,3}(\.\d{3})+$/.test(e) : /^\d*$/.test(e);
}
function yd(e, t, n) {
	if (e == null) return null;
	let r = String(e).replace(/[\s  ]+/g, "");
	if (r === "") return null;
	let i = !1;
	if (r.startsWith("-") ? (i = !0, r = r.slice(1)) : r.startsWith("+") && (r = r.slice(1)), r === "" || !/^[0-9.,]+$/.test(r)) return null;
	let a = r.indexOf(","), o, s;
	if (a >= 0) {
		if (r.includes(",", a + 1) || (o = r.slice(0, a), s = r.slice(a + 1), s.includes("."))) return null;
	} else o = r, s = "";
	if (!vd(o) || (o = o.split(".").join(""), o === "" && s === "") || (o === "" && (o = "0"), !/^\d+$/.test(o)) || s !== "" && !/^\d+$/.test(s) || s.length > t || (o = o.replace(/^0+/, ""), o === "" && (o = "0"), o.length > n)) return null;
	s = s.replace(/0+$/, "");
	let c = o + (s === "" ? "" : "." + s);
	return i && c !== "0" ? "-" + c : c;
}
function bd(e) {
	return e == null || String(e).trim() === "" ? "1" : yd(e, 3, 9);
}
function xd(e) {
	return e == null || String(e).trim() === "" ? "0" : yd(e, 4, 9);
}
function Sd(e) {
	if (e === null) return "";
	let [t, n] = e.split("."), r = t.startsWith("-") ? "-" : "";
	return r + (r ? t.slice(1) : t).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (n ? "," + n : "");
}
function Cd(e) {
	if (e == null) return "";
	let t = String(e).trim();
	if (t === "") return "";
	if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(t)) return t;
	let n = t.startsWith("-");
	(n || t.startsWith("+")) && (t = t.slice(1));
	let [r, i = ""] = t.split("."), a = r.replace(/^0+/, "") || "0", o = i.replace(/0+$/, "");
	return Sd((n && (a !== "0" || o !== "") ? "-" : "") + a + (o === "" ? "" : "." + o));
}
// src/utils/money.ts
function wd(e) {
	return e == null ? "" : Sd((e / 1e4).toFixed(4).replace(/(\.\d\d)(\d*?)0+$/, "$1$2"));
}
function Td(e) {
	let t = xd(e);
	return t === null ? 0 : Math.round(Number.parseFloat(t) * 1e4);
}
function Ed(e) {
	let t = (e ?? 0) / 1e4;
	return new Intl.NumberFormat(void 0, {
		style: "currency",
		currency: "EUR",
		minimumFractionDigits: 2,
		maximumFractionDigits: 4
	}).format(t);
}
function Dd(e) {
	let t = (e ?? 0) / 100;
	return new Intl.NumberFormat(void 0, {
		style: "currency",
		currency: "EUR"
	}).format(t);
}
function Od(e) {
	let t = e / 100;
	return `${Number.isInteger(t) ? t : t.toFixed(1).replace(".", ",")} %`;
}
function kd(e) {
	let t = e.trim().replace(",", ".");
	return t === "" || !/^\d{1,2}(\.\d)?$/.test(t) ? null : Math.round(Number(t) * 100);
}
function Ad(e) {
	let t = e / 100;
	return Number.isInteger(t) ? String(t) : t.toFixed(1).replace(".", ",");
}
// src/views/InvoicesView.vue?vue&type=script&setup=true&lang.ts
var jd = { class: "rw-view" }, Md = { class: "rw-view__head" }, Nd = { key: 2 }, Pd = { class: "rw-filterbar" }, Fd = ["onClick"], Id = { class: "rw-chip__n" }, Ld = {
	key: 0,
	class: "rw-chip rw-chip--sum"
}, Rd = { class: "rw-table-wrap" }, zd = { class: "rw-table" }, Bd = { class: "rw-th-info" }, Vd = { class: "rw-info-popup" }, Hd = { class: "rw-info-popup__hint" }, Ud = { class: "rw-info-popup__group" }, Wd = { class: "rw-legend__label" }, Gd = { class: "rw-legend__item" }, Kd = { class: "rw-legend__item" }, qd = { class: "rw-legend__item" }, Jd = {
	key: 0,
	class: "rw-info-popup__group"
}, Yd = { class: "rw-legend__label" }, Xd = { class: "rw-legend__item" }, Zd = { class: "rw-legend__item" }, Qd = { class: "rw-legend__item" }, $d = { class: "rw-legend__item" }, ef = { class: "rw-legend__item" }, tf = { class: "num" }, nf = { class: "rw-col-paid" }, rf = ["onClick"], af = { class: "rw-status-cell" }, of = { class: "rw-nowrap" }, sf = {
	key: 0,
	class: "rw-pill"
}, cf = { class: "num" }, lf = ["aria-label", "onKeyup"], uf = ["title", "onClick"], df = { class: "rw-col-paid" }, ff = [
	"aria-label",
	"title",
	"onClick"
], pf = { class: "rw-col-actions" }, mf = { class: "rw-actions" }, hf = 864e5, gf = /* @__PURE__ */ G({
	__name: "InvoicesView",
	setup(e) {
		let t = ti(), r = Qu(), i = _d(), a = E(""), o = j(() => !!i.settings?.imapHost), s = j(() => r.invoices.some((e) => !!e.datevStatus)), c = j(() => o.value || s.value), l = [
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
		], d = E("all"), f = (e) => e.paymentStatus === "unpaid" || e.paymentStatus === "overdue", m = j(() => {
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
			return n.setHours(0, 0, 0, 0), Math.round((t.getTime() - n.getTime()) / hf);
		}
		function ee(e) {
			return e ? v(e).toLocaleDateString(void 0, {
				day: "numeric",
				month: "numeric"
			}) : "";
		}
		let b = (e) => e.paymentStatus === "overdue" ? "rw-amt-overdue" : e.paymentStatus === "paid" ? "rw-amt-paid" : "";
		function x(e) {
			if (e.paymentStatus === "paid") return e.paidAt ? O("rechnungswerk", "bezahlt am {date}", { date: ee(e.paidAt) }) : O("rechnungswerk", "bezahlt");
			if (!e.dueDate) return "";
			let t = y(e.dueDate);
			if (e.paymentStatus === "overdue") {
				let e = -t;
				return e === 1 ? O("rechnungswerk", "1 Tag überfällig") : O("rechnungswerk", "{days} Tage überfällig", { days: String(e) });
			}
			return e.paymentStatus === "unpaid" ? t <= 0 ? O("rechnungswerk", "fällig heute") : t === 1 ? O("rechnungswerk", "fällig morgen ({date})", { date: ee(e.dueDate) }) : O("rechnungswerk", "fällig in {days} Tagen ({date})", {
				days: String(t),
				date: ee(e.dueDate)
			}) : "";
		}
		let S = (e) => e.paymentStatus === "paid" ? O("rechnungswerk", "Als unbezahlt markieren") : O("rechnungswerk", "Als bezahlt markieren");
		function te(e) {
			return e.paymentStatus === "paid" ? e.paidAt ? O("rechnungswerk", "Bezahlt am {date} – klicken, um die Zahlung zurückzunehmen", { date: ee(e.paidAt) }) : O("rechnungswerk", "Bezahlt – klicken, um die Zahlung zurückzunehmen") : O("rechnungswerk", "Als bezahlt markieren");
		}
		async function C(e) {
			a.value = "";
			try {
				e.paymentStatus === "paid" ? await r.markUnpaid(e.id) : await r.markPaid(e.id);
			} catch (e) {
				a.value = e.message ?? O("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden");
			}
		}
		let w = E(null), ne = E("");
		function T(e) {
			let t = e ? v(e) : /* @__PURE__ */ new Date(), n = String(t.getMonth() + 1).padStart(2, "0"), r = String(t.getDate()).padStart(2, "0");
			return `${t.getFullYear()}-${n}-${r}`;
		}
		function re(e) {
			a.value = "", ne.value = T(e.paidAt), w.value = e.id;
		}
		function ae() {
			w.value = null;
		}
		async function oe(e) {
			if (!ne.value) ae();
			else {
				a.value = "";
				try {
					await r.markPaid(e.id, ne.value), w.value = null;
				} catch (e) {
					a.value = e.message ?? O("rechnungswerk", "Zahldatum konnte nicht geändert werden");
				}
			}
		}
		let se = {
			draft: Il,
			committed: ss,
			cancelled: Hl
		}, ce = {
			pending: eu,
			confirmed: Jl,
			unknown: ou,
			failed: Hl,
			send_failed: fu,
			sending: ou
		}, le = (e) => se[e] ?? Ja, k = (e) => e ? ce[e] ?? null : null, ue = {
			pending: O("rechnungswerk", "An DATEV gesendet – Bestätigung ausstehend"),
			confirmed: O("rechnungswerk", "Von DATEV bestätigt (Beleg angenommen)"),
			unknown: O("rechnungswerk", "DATEV-Antwort prüfen"),
			failed: O("rechnungswerk", "Von DATEV abgelehnt"),
			send_failed: O("rechnungswerk", "Nicht an DATEV gesendet, im Editor nachsenden"),
			sending: O("rechnungswerk", "DATEV-Versand unklar, nach 20 Minuten im Editor erneut senden")
		}, de = (e) => ue[e] ?? "", fe = (e) => O("rechnungswerk", ad[e] ?? e), pe = (e) => O("rechnungswerk", od[e] ?? e), me = (e) => e.relatedNumber ? O("rechnungswerk", "{type} zu Rechnung {number}", {
			type: pe(e.invoiceType),
			number: e.relatedNumber
		}) : pe(e.invoiceType);
		function he(e) {
			return e ? new Date(e).toLocaleDateString() : "—";
		}
		Ut(() => {
			r.fetchAll().catch((e) => {
				a.value = e.message ?? O("rechnungswerk", "Laden fehlgeschlagen");
			}), i.fetch().catch(() => {});
		});
		function ge() {
			t.push({ name: "invoice-new" });
		}
		function A(e) {
			t.push({
				name: "invoice-detail",
				params: { id: String(e) }
			});
		}
		function _e(e) {
			Yu(e);
		}
		async function ye(e) {
			a.value = "";
			try {
				let n = await r.duplicate(e);
				n.warnings?.includes("DIRECT_DEBIT_RESET_TO_TRANSFER") && Ze(O("rechnungswerk", "Die Kopie wird per Überweisung bezahlt: Das Mandat der Vorlage ist nicht mehr verwendbar.")), t.push({
					name: "invoice-detail",
					params: { id: String(n.id) }
				});
			} catch (e) {
				a.value = e.message ?? O("rechnungswerk", "Duplizieren fehlgeschlagen");
			}
		}
		return (e, t) => {
			let i = g("tooltip");
			return X(), U("div", jd, [
				n("div", Md, [n("h2", null, K(W(O)("rechnungswerk", "Rechnungen")), 1), R(W(V), {
					variant: "primary",
					onClick: ge
				}, {
					icon: M(() => [R(vl, { size: 20 })]),
					default: M(() => [H(" " + K(W(O)("rechnungswerk", "Neue Rechnung")), 1)]),
					_: 1
				})]),
				a.value ? (X(), z(W($), {
					key: 0,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : Y("", !0),
				!W(r).loading && W(r).invoices.length === 0 ? (X(), z(W(ve), {
					key: 1,
					name: W(O)("rechnungswerk", "Noch keine Rechnungen"),
					description: W(O)("rechnungswerk", "Lege deine erste Rechnung an.")
				}, {
					icon: M(() => [R(Ja, { size: 20 })]),
					_: 1
				}, 8, ["name", "description"])) : W(r).invoices.length > 0 ? (X(), U("div", Nd, [n("div", Pd, [(X(), U(F, null, u(l, (e) => n("button", {
					key: e.key,
					class: J(["rw-chip", {
						"rw-chip--active": d.value === e.key,
						"rw-chip--overdue": e.key === "overdue"
					}]),
					onClick: (t) => d.value = e.key
				}, [H(K(W(O)("rechnungswerk", e.label)) + " ", 1), n("span", Id, K(m.value[e.key]), 1)], 10, Fd)), 64)), h.value > 0 ? (X(), U("span", Ld, [H(K(W(O)("rechnungswerk", "Offen gesamt:")) + " ", 1), n("strong", null, K(W(Dd)(h.value)), 1)])) : Y("", !0)]), n("div", Rd, [n("table", zd, [n("thead", null, [n("tr", null, [
					n("th", null, [n("span", Bd, [H(K(W(O)("rechnungswerk", "Status")) + " ", 1), R(dl, null, {
						default: M(() => [n("div", Vd, [
							n("p", Hd, K(W(O)("rechnungswerk", "Pro Zeile: links der Rechnungsstatus, rechts (falls vorhanden) der DATEV-Status.")), 1),
							n("div", Ud, [
								n("span", Wd, K(W(O)("rechnungswerk", "Rechnung")), 1),
								n("span", Gd, [R(ss, {
									size: 16,
									class: "rw-sicon rw-sicon--committed"
								}), H(" " + K(W(O)("rechnungswerk", "Festgeschrieben")), 1)]),
								n("span", Kd, [R(Il, {
									size: 16,
									class: "rw-sicon rw-sicon--draft"
								}), H(" " + K(W(O)("rechnungswerk", "Entwurf")), 1)]),
								n("span", qd, [R(Hl, {
									size: 16,
									class: "rw-sicon rw-sicon--cancelled"
								}), H(" " + K(W(O)("rechnungswerk", "Storniert")), 1)])
							]),
							c.value ? (X(), U("div", Jd, [
								n("span", Yd, K(W(O)("rechnungswerk", "DATEV-Übergabe")), 1),
								n("span", Xd, [R(Jl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-confirmed"
								}), H(" " + K(W(O)("rechnungswerk", "bestätigt")), 1)]),
								n("span", Zd, [R(eu, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-pending"
								}), H(" " + K(W(O)("rechnungswerk", "gesendet")), 1)]),
								n("span", Qd, [R(ou, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-unknown"
								}), H(" " + K(W(O)("rechnungswerk", "Antwort prüfen")), 1)]),
								n("span", $d, [R(fu, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-send_failed"
								}), H(" " + K(W(O)("rechnungswerk", "nicht gesendet")), 1)]),
								n("span", ef, [R(ou, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-sending"
								}), H(" " + K(W(O)("rechnungswerk", "Versand unklar")), 1)])
							])) : Y("", !0)
						])]),
						_: 1
					})])]),
					n("th", null, K(W(O)("rechnungswerk", "Nummer")), 1),
					n("th", null, K(W(O)("rechnungswerk", "Empfänger")), 1),
					n("th", null, K(W(O)("rechnungswerk", "Datum")), 1),
					n("th", tf, K(W(O)("rechnungswerk", "Brutto")), 1),
					n("th", nf, K(W(O)("rechnungswerk", "Bezahlt")), 1),
					t[2] ||= n("th", { class: "rw-col-actions" }, null, -1)
				])]), n("tbody", null, [(X(!0), U(F, null, u(_.value, (e) => (X(), U("tr", {
					key: e.id,
					class: J(["rw-row-clickable", { "rw-row--overdue": e.paymentStatus === "overdue" }]),
					onClick: (t) => A(e.id)
				}, [
					n("td", null, [n("span", af, [(X(), z(p(le(e.status)), {
						size: 20,
						class: J(["rw-sicon", `rw-sicon--${e.status}`]),
						title: fe(e.status)
					}, null, 8, ["class", "title"])), c.value && e.datevStatus && k(e.datevStatus) ? (X(), z(p(k(e.datevStatus)), {
						key: 0,
						size: 18,
						class: J(["rw-sicon", `rw-sicon--datev-${e.datevStatus}`]),
						title: de(e.datevStatus)
					}, null, 8, ["class", "title"])) : Y("", !0)])]),
					n("td", of, [
						H(K(e.number ?? W(O)("rechnungswerk", "(Entwurf)")) + " ", 1),
						e.invoiceType === "invoice" ? Y("", !0) : Z((X(), U("span", sf, [H(K(pe(e.invoiceType)), 1)])), [[i, me(e)]]),
						R(fl, {
							status: e.directDebit?.status,
							paid: e.paidAt !== null,
							cancelled: e.status === "cancelled"
						}, null, 8, [
							"status",
							"paid",
							"cancelled"
						])
					]),
					n("td", null, K(e.recipientName ?? "—"), 1),
					n("td", null, K(he(e.issueDate ?? e.createdAt)), 1),
					n("td", cf, [n("span", { class: J(b(e)) }, K(W(Dd)(e.totalCents)), 3), w.value === e.id ? (X(), U("div", {
						key: 0,
						class: "rw-paid-edit",
						onClick: t[1] ||= I(() => {}, ["stop"])
					}, [
						Z(n("input", {
							"onUpdate:modelValue": t[0] ||= (e) => ne.value = e,
							type: "date",
							class: "rw-input rw-paid-input",
							"aria-label": W(O)("rechnungswerk", "Zahldatum"),
							onKeyup: [ie((t) => oe(e), ["enter"]), ie(ae, ["esc"])]
						}, null, 40, lf), [[D, ne.value]]),
						R(W(V), {
							variant: "primary",
							"aria-label": W(O)("rechnungswerk", "Zahldatum speichern"),
							title: W(O)("rechnungswerk", "Zahldatum speichern"),
							onClick: I((t) => oe(e), ["stop"])
						}, {
							icon: M(() => [R(Au, { size: 18 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						]),
						R(W(V), {
							variant: "tertiary",
							"aria-label": W(O)("rechnungswerk", "Abbrechen"),
							title: W(O)("rechnungswerk", "Abbrechen"),
							onClick: I(ae, ["stop"])
						}, {
							icon: M(() => [R(Iu, { size: 18 })]),
							_: 1
						}, 8, ["aria-label", "title"])
					])) : e.paymentStatus === "paid" ? (X(), U("button", {
						key: 1,
						type: "button",
						class: "rw-subline rw-subline--editable",
						title: W(O)("rechnungswerk", "Zahldatum ändern"),
						onClick: I((t) => re(e), ["stop"])
					}, K(x(e)), 9, uf)) : x(e) ? (X(), U("div", {
						key: 2,
						class: J(["rw-subline", { "rw-subline--overdue": e.paymentStatus === "overdue" }])
					}, K(x(e)), 3)) : Y("", !0)]),
					n("td", df, [e.paymentStatus ? (X(), U("button", {
						key: 0,
						class: J(["rw-paybox", e.paymentStatus === "paid" ? "rw-paybox--paid" : "rw-paybox--open"]),
						"aria-label": S(e),
						title: te(e),
						onClick: I((t) => C(e), ["stop"])
					}, [(X(), z(p(e.paymentStatus === "paid" ? wu : vu), { size: 22 }))], 10, ff)) : Y("", !0)]),
					n("td", pf, [n("div", mf, [e.invoiceType === "cancellation" ? Y("", !0) : (X(), z(W(V), {
						key: 0,
						variant: "tertiary",
						"aria-label": W(O)("rechnungswerk", "Duplizieren"),
						title: W(O)("rechnungswerk", "Als Vorlage für neue Rechnung duplizieren"),
						onClick: I((t) => ye(e.id), ["stop"])
					}, {
						icon: M(() => [R(Al, { size: 20 })]),
						_: 1
					}, 8, [
						"aria-label",
						"title",
						"onClick"
					])), e.status === "draft" ? Y("", !0) : (X(), z(W(V), {
						key: 1,
						variant: "tertiary",
						"aria-label": W(O)("rechnungswerk", "PDF herunterladen"),
						title: W(O)("rechnungswerk", "PDF herunterladen"),
						onClick: I((t) => _e(e.id), ["stop"])
					}, {
						icon: M(() => [R(wl, { size: 20 })]),
						_: 1
					}, 8, [
						"aria-label",
						"title",
						"onClick"
					]))])])
				], 10, rf))), 128))])])])])) : Y("", !0)
			]);
		};
	}
}), _f = {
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
}, vf = ["aria-hidden", "aria-label"], yf = [
	"fill",
	"width",
	"height"
], bf = { key: 0 };
function xf(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon delete-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", bf, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" }, null, -1)], 8, yf))], 16, vf);
}
var Sf = /*#__PURE__*/ Q(_f, [["render", xf]]), Cf = {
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
}, wf = ["aria-hidden", "aria-label"], Tf = [
	"fill",
	"width",
	"height"
], Ef = { key: 0 };
function Df(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon send-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Ef, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M2,21L23,12L2,3V10L17,12L2,14V21Z" }, null, -1)], 8, Tf))], 16, wf);
}
var Of = /*#__PURE__*/ Q(Cf, [["render", Df]]), kf = {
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
}, Af = ["aria-hidden", "aria-label"], jf = [
	"fill",
	"width",
	"height"
], Mf = { key: 0 };
function Nf(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon upload-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Mf, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M9,16V10H5L12,3L19,10H15V16H9M5,20V18H19V20H5Z" }, null, -1)], 8, jf))], 16, Af);
}
var Pf = /*#__PURE__*/ Q(kf, [["render", Nf]]), Ff = {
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
}, If = ["aria-hidden", "aria-label"], Lf = [
	"fill",
	"width",
	"height"
], Rf = { key: 0 };
function zf(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon eye-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Rf, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z" }, null, -1)], 8, Lf))], 16, If);
}
var Bf = /*#__PURE__*/ Q(Ff, [["render", zf]]), Vf = {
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
}, Hf = ["aria-hidden", "aria-label"], Uf = [
	"fill",
	"width",
	"height"
], Wf = { key: 0 };
function Gf(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-move-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Wf, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 20.41 4.12 20.8 4.34 21.12C4.41 21.23 4.5 21.33 4.59 21.41C4.95 21.78 5.45 22 6 22H13.53C13 21.42 12.61 20.75 12.35 20H6V4H13V9H18V12C18.7 12 19.37 12.12 20 12.34V8L14 2M18 23L23 18.5L20 15.8L18 14V17H14V20H18V23Z" }, null, -1)], 8, Uf))], 16, Hf);
}
var Kf = /*#__PURE__*/ Q(Vf, [["render", Gf]]), qf = {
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
}, Jf = ["aria-hidden", "aria-label"], Yf = [
	"fill",
	"width",
	"height"
], Xf = { key: 0 };
function Zf(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-edit-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Xf, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M10 20H6V4H13V9H18V12.1L20 10.1V8L14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H10V20M20.2 13C20.3 13 20.5 13.1 20.6 13.2L21.9 14.5C22.1 14.7 22.1 15.1 21.9 15.3L20.9 16.3L18.8 14.2L19.8 13.2C19.9 13.1 20 13 20.2 13M20.2 16.9L14.1 23H12V20.9L18.1 14.8L20.2 16.9Z" }, null, -1)], 8, Yf))], 16, Jf);
}
var Qf = /*#__PURE__*/ Q(qf, [["render", Zf]]), $f = (e) => ic(`/contacts/search?q=${encodeURIComponent(e)}`), ep = () => ic("/me"), tp = { class: "contact-picker" }, np = ["value", "placeholder"], rp = {
	key: 0,
	class: "contact-picker__list"
}, ip = ["onMousedown"], ap = {
	key: 0,
	class: "muted"
}, op = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "ContactPicker",
	props: { modelValue: {} },
	emits: ["update:modelValue", "select"],
	setup(e, { emit: t }) {
		let r = t, i = E([]), a = E(!1), o = null;
		function s(e) {
			r("update:modelValue", e), o && clearTimeout(o), e.trim().length < 2 ? (i.value = [], a.value = !1) : o = setTimeout(async () => {
				try {
					i.value = await $f(e.trim()), a.value = i.value.length > 0;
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
		return Re(() => {
			o && clearTimeout(o);
		}), (t, r) => (X(), U("div", tp, [n("input", {
			value: e.modelValue,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: W(O)("rechnungswerk", "Name eingeben oder Kontakt wählen\xA0…"),
			onInput: r[0] ||= (e) => s(e.target.value),
			onFocus: r[1] ||= (e) => a.value = i.value.length > 0,
			onBlur: l
		}, null, 40, np), a.value && i.value.length > 0 ? (X(), U("ul", rp, [(X(!0), U(F, null, u(i.value, (e, t) => (X(), U("li", {
			key: t,
			class: "contact-picker__item",
			onMousedown: I((t) => c(e), ["prevent"])
		}, [n("strong", null, K(e.name), 1), e.email ? (X(), U("span", ap, K(e.email), 1)) : Y("", !0)], 40, ip))), 128))])) : Y("", !0)]));
	}
}), [["__scopeId", "data-v-23f7f625"]]), sp = null, cp = () => (sp === null && (sp = ic("/countries").catch((e) => {
	throw sp = null, e;
})), sp), lp = ["disabled", "title"], up = ["value"], dp = ["value"], fp = /* @__PURE__ */ G({
	__name: "CountrySelect",
	props: /*@__PURE__*/ Xe({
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
		let t = le(e, "modelValue"), n = E([]), r = j(() => {
			let e = n.value.find((e) => e.code === t.value);
			return e ? `${e.label} (${e.code})` : t.value ?? "";
		}), i = j(() => {
			let e = t.value ?? "";
			return e === "" || n.value.length === 0 ? e : n.value.some((t) => t.code === e) ? "" : e;
		});
		return Ut(async () => {
			try {
				n.value = await cp();
			} catch {
				n.value = [];
			}
		}), (a, o) => Z((X(), U("select", {
			"onUpdate:modelValue": o[0] ||= (e) => t.value = e,
			class: J(e.selectClass),
			disabled: e.disabled,
			title: r.value
		}, [i.value === "" ? Y("", !0) : (X(), U("option", {
			key: 0,
			value: i.value
		}, K(i.value), 9, up)), (X(!0), U(F, null, u(n.value, (e) => (X(), U("option", {
			key: e.code,
			value: e.code
		}, K(e.label) + " (" + K(e.code) + ")", 9, dp))), 128))], 10, lp)), [[S, t.value]]);
	}
}), pp = () => ic("/customers"), mp = (e) => ac("/customers", { data: e }), hp = (e, t) => oc(`/customers/${e}`, { data: t }), gp = (e) => cc(`/customers/${e}`), _p = Tn("customer", () => {
	let e = E([]), t = E(!1);
	function n() {
		e.value.sort((e, t) => e.name.localeCompare(t.name));
	}
	async function r() {
		t.value = !0;
		try {
			e.value = await pp();
		} finally {
			t.value = !1;
		}
	}
	async function i(t) {
		let r = await mp(t);
		return e.value.push(r), n(), r;
	}
	async function a(t, r) {
		let i = await hp(t, r), a = e.value.findIndex((e) => e.id === t);
		return a >= 0 && (e.value[a] = i), n(), i;
	}
	async function o(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await gp(t);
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
}), vp = { class: "customer-picker" }, yp = ["value", "placeholder"], bp = {
	key: 0,
	class: "customer-picker__list"
}, xp = ["onMousedown"], Sp = { class: "muted" }, Cp = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "CustomerPicker",
	emits: ["select"],
	setup(e, { emit: t }) {
		let r = t, i = _p(), a = E(""), o = E([]), s = E(!1);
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
		return (e, t) => (X(), U("div", vp, [n("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: W(O)("rechnungswerk", "Kunde suchen oder anlegen\xA0…"),
			onInput: t[0] ||= (e) => c(e.target.value),
			onFocus: t[1] ||= (e) => s.value = o.value.length > 0,
			onBlur: d
		}, null, 40, yp), s.value && o.value.length > 0 ? (X(), U("ul", bp, [(X(!0), U(F, null, u(o.value, (e) => (X(), U("li", {
			key: e.id,
			class: "customer-picker__item",
			onMousedown: I((t) => l(e), ["prevent"])
		}, [n("strong", null, K(e.name), 1), n("span", Sp, K([
			e.customerNumber,
			[e.postalCode, e.city].filter(Boolean).join(" "),
			e.vatId
		].filter(Boolean).join(" · ")), 1)], 40, xp))), 128))])) : Y("", !0)]));
	}
}), [["__scopeId", "data-v-32669ce5"]]), wp = { class: "product-picker" }, Tp = ["value", "placeholder"], Ep = {
	key: 0,
	class: "product-picker__panel"
}, Dp = { class: "product-picker__head" }, Op = { class: "product-picker__list" }, kp = ["onMousedown"], Ap = { class: "muted" }, jp = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "ProductPicker",
	props: { products: {} },
	emits: ["select"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = E(""), o = E([]), s = E(!1), c = null, l = j(() => a.value.trim() === "" ? O("rechnungswerk", "Alle Produkte ({gesamt})", { gesamt: r.products.length }) : O("rechnungswerk", "{treffer} Treffer", { treffer: o.value.length }));
		function d(e) {
			return [`${wd(e.defaultPriceE4)} €`, e.defaultUnitLabel || O("rechnungswerk", ed[e.defaultUnitCode])].filter(Boolean).join(" · ");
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
		return (e, t) => (X(), U("div", wp, [n("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: W(O)("rechnungswerk", "Produkt wählen oder suchen\xA0…"),
			onInput: t[0] ||= (e) => p(e.target.value),
			onFocus: m,
			onClick: m,
			onBlur: g
		}, null, 40, Tp), s.value && o.value.length > 0 ? (X(), U("div", Ep, [n("div", Dp, K(l.value), 1), n("ul", Op, [(X(!0), U(F, null, u(o.value, (e) => (X(), U("li", {
			key: e.id,
			class: "product-picker__item",
			onMousedown: I((t) => h(e), ["prevent"])
		}, [n("strong", null, K(e.name), 1), n("span", Ap, K(d(e)), 1)], 40, kp))), 128))])])) : Y("", !0)]));
	}
}), [["__scopeId", "data-v-defbe2a7"]]);
// src/types/editor.ts
function Mp(e = 1900) {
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
function Np(e, t) {
	return {
		productId: e.id,
		name: e.name,
		description: e.description ?? "",
		quantity: "1",
		unitCode: e.defaultUnitCode,
		unitLabel: e.defaultUnitLabel ?? "",
		priceInput: wd(e.defaultPriceE4),
		taxRateBp: t ? 0 : e.defaultTaxRateBp
	};
}
function Pp(e) {
	return {
		productId: e.productId,
		name: e.name,
		description: e.description ?? "",
		quantity: Cd(e.quantity),
		unitCode: e.unitCode,
		unitLabel: e.unitLabel ?? "",
		priceInput: wd(e.unitPriceE4),
		taxRateBp: e.taxRateBp
	};
}
// src/utils/invoiceCalc.ts
function Fp(e, t) {
	let n = bd(e);
	if (n === null) return 0;
	let r = Math.round(Number(n) * 1e3);
	return Math.round(r * t / 1e5);
}
function Ip(e, t = !1, n = 0) {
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
var Lp = { class: "rw-table-wrap" }, Rp = { class: "rw-table rw-table--positions" }, zp = {
	key: 0,
	class: "rw-col-actions"
}, Bp = { class: "num" }, Vp = { class: "num" }, Hp = { class: "num" }, Up = { class: "rw-sum" }, Wp = { key: 0 }, Gp = { class: "rw-pos-main" }, Kp = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], qp = { class: "num" }, Jp = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], Yp = ["onUpdate:modelValue", "disabled"], Xp = ["value"], Zp = { class: "num" }, Qp = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], $p = { class: "num" }, em = ["onUpdate:modelValue", "disabled"], tm = ["value"], nm = { class: "rw-sum" }, rm = {
	key: 0,
	class: "num"
}, im = {
	key: 0,
	class: "rw-pos-desc"
}, am = ["colspan"], om = { class: "rw-sub-row" }, sm = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder",
	"title"
], cm = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], lm = { key: 0 }, um = ["colspan"], dm = {
	key: 1,
	class: "rw-toolbar"
}, fm = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "InvoiceItemsTable",
	props: /*@__PURE__*/ Xe({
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
		let t = le(e, "items"), r = _d(), i = e, a = j(() => t.value.some((e) => e.taxRateBp === 0)), o = (e) => Fp(e.quantity, Td(e.priceInput));
		function s(e) {
			let t = bd(e.quantity);
			t !== null && (e.quantity = Sd(t));
		}
		function c(e) {
			xd(e.priceInput) !== null && (e.priceInput = wd(Td(e.priceInput)));
		}
		T(() => i.smallBusiness, (e) => {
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
			p() === -1 && t.value.push(Mp(i.smallBusiness ? 0 : i.defaultTaxRateBp ?? 1900));
		}
		function h(e) {
			let n = Np(e, i.smallBusiness ?? !1), r = p();
			r === -1 ? t.value.push(n) : t.value.splice(r, 1, n);
		}
		function g(e) {
			t.value.splice(e, 1);
		}
		return (i, l) => (X(), U("div", null, [
			n("div", Lp, [n("table", Rp, [
				n("colgroup", null, [
					l[0] ||= n("col", null, null, -1),
					l[1] ||= n("col", { class: "rw-col-qty" }, null, -1),
					l[2] ||= n("col", { class: "rw-col-unit" }, null, -1),
					l[3] ||= n("col", { class: "rw-col-price" }, null, -1),
					l[4] ||= n("col", { class: "rw-col-tax" }, null, -1),
					l[5] ||= n("col", { class: "rw-col-sum" }, null, -1),
					e.readonly ? Y("", !0) : (X(), U("col", zp))
				]),
				n("thead", null, [n("tr", null, [
					n("th", null, K(W(O)("rechnungswerk", "Bezeichnung")), 1),
					n("th", Bp, K(W(O)("rechnungswerk", "Menge")), 1),
					n("th", null, K(W(O)("rechnungswerk", "Einheit")), 1),
					n("th", Vp, K(W(O)("rechnungswerk", "Einzelpreis (€)")), 1),
					n("th", Hp, K(W(O)("rechnungswerk", "USt")), 1),
					n("th", Up, K(W(O)("rechnungswerk", "Summe netto")), 1),
					e.readonly ? Y("", !0) : (X(), U("th", Wp))
				])]),
				n("tbody", null, [(X(!0), U(F, null, u(t.value, (t, i) => (X(), U(F, { key: i }, [n("tr", Gp, [
					n("td", null, [Z(n("input", {
						"onUpdate:modelValue": (e) => t.name = e,
						class: "rw-input",
						type: "text",
						readonly: e.readonly,
						placeholder: W(O)("rechnungswerk", "Leistung")
					}, null, 8, Kp), [[D, t.name]])]),
					n("td", qp, [Z(n("input", {
						"onUpdate:modelValue": (e) => t.quantity = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => s(t)
					}, null, 40, Jp), [[D, t.quantity]])]),
					n("td", null, [Z(n("select", {
						"onUpdate:modelValue": (e) => t.unitCode = e,
						class: "rw-input",
						disabled: e.readonly
					}, [(X(!0), U(F, null, u(W($u), (e) => (X(), U("option", {
						key: e,
						value: e
					}, K(W(O)("rechnungswerk", W(ed)[e])), 9, Xp))), 128))], 8, Yp), [[S, t.unitCode]])]),
					n("td", Zp, [Z(n("input", {
						"onUpdate:modelValue": (e) => t.priceInput = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => c(t)
					}, null, 40, Qp), [[D, t.priceInput]])]),
					n("td", $p, [Z(n("select", {
						"onUpdate:modelValue": (e) => t.taxRateBp = e,
						class: "rw-input",
						disabled: e.readonly || e.smallBusiness
					}, [(X(!0), U(F, null, u(W(r).rateOptions(t.taxRateBp), (e) => (X(), U("option", {
						key: e.rateBp,
						value: e.rateBp
					}, K(e.rateBp === 0 ? W(O)("rechnungswerk", "0 % (Nullsteuersatz)") : W(Od)(e.rateBp)), 9, tm))), 128))], 8, em), [[
						S,
						t.taxRateBp,
						void 0,
						{ number: !0 }
					]])]),
					n("td", nm, K(W(Dd)(o(t))), 1),
					e.readonly ? Y("", !0) : (X(), U("td", rm, [R(W(V), {
						variant: "tertiary",
						"aria-label": W(O)("rechnungswerk", "Position entfernen"),
						onClick: (e) => g(i)
					}, {
						icon: M(() => [R(Sf, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])]))
				]), !e.readonly || t.description || t.unitLabel ? (X(), U("tr", im, [n("td", { colspan: e.readonly ? 6 : 7 }, [n("div", om, [!e.readonly || t.unitLabel ? Z((X(), U("input", {
					key: 0,
					"onUpdate:modelValue": (e) => t.unitLabel = e,
					class: "rw-input rw-input--sub rw-unit-label",
					type: "text",
					maxlength: "64",
					readonly: e.readonly,
					placeholder: W(O)("rechnungswerk", "eigene Einheit"),
					title: W(O)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF; in der E-Rechnung wird die Einheit generisch (Stück) abgebildet.")
				}, null, 8, sm)), [[D, t.unitLabel]]) : Y("", !0), !e.readonly || t.description ? Z((X(), U("input", {
					key: 1,
					"onUpdate:modelValue": (e) => t.description = e,
					class: "rw-input rw-input--sub rw-desc",
					type: "text",
					readonly: e.readonly,
					placeholder: W(O)("rechnungswerk", "Beschreibung (optional)")
				}, null, 8, cm)), [[D, t.description]]) : Y("", !0)])], 8, am)])) : Y("", !0)], 64))), 128)), t.value.length === 0 ? (X(), U("tr", lm, [n("td", {
					colspan: e.readonly ? 6 : 7,
					class: "rw-muted empty-row"
				}, K(W(O)("rechnungswerk", "Noch keine Positionen.")), 9, um)])) : Y("", !0)])
			])]),
			!e.readonly && !e.smallBusiness && !e.specialTaxCase && a.value ? (X(), z(W($), {
				key: 0,
				type: "info",
				text: W(O)("rechnungswerk", "0 % ist der Nullsteuersatz (z. B. Photovoltaik nach § 12 Abs. 3 UStG). Für steuerfreie Umsätze den Steuerfall „Steuerfrei im Inland“ wählen.")
			}, null, 8, ["text"])) : Y("", !0),
			e.readonly ? Y("", !0) : (X(), U("div", dm, [R(W(V), { onClick: m }, {
				icon: M(() => [R(vl, { size: 20 })]),
				default: M(() => [H(" " + K(W(O)("rechnungswerk", "Position hinzufügen")), 1)]),
				_: 1
			}), e.products.length > 0 ? (X(), z(jp, {
				key: 0,
				products: e.products,
				onSelect: h
			}, null, 8, ["products"])) : (X(), z(W(V), {
				key: 1,
				variant: "tertiary",
				onClick: d
			}, {
				icon: M(() => [R(po, { size: 20 })]),
				default: M(() => [H(" " + K(W(O)("rechnungswerk", "Noch keine Produkte angelegt")), 1)]),
				_: 1
			}))]))
		]));
	}
}), [["__scopeId", "data-v-7006ffdd"]]), pm = { class: "confirm-dialog" }, mm = { class: "confirm-dialog__message" }, hm = /*#__PURE__*/ Q(/* @__PURE__ */ G({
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
		return (t, r) => (X(), z(W(_t), {
			open: e.open,
			name: e.name,
			"onUpdate:open": i
		}, {
			actions: M(() => [R(W(V), {
				variant: "secondary",
				onClick: r[0] ||= (e) => t.$emit("close")
			}, {
				default: M(() => [H(K(e.cancelLabel || W(O)("rechnungswerk", "Abbrechen")), 1)]),
				_: 1
			}), R(W(V), {
				variant: e.destructive ? "error" : "primary",
				onClick: r[1] ||= (e) => t.$emit("confirm")
			}, {
				default: M(() => [H(K(e.confirmLabel || W(O)("rechnungswerk", "Bestätigen")), 1)]),
				_: 1
			}, 8, ["variant"])]),
			default: M(() => [n("div", pm, [n("p", mm, K(e.message), 1), zt(t.$slots, "default", {}, void 0, !0)])]),
			_: 3
		}, 8, ["open", "name"]));
	}
}), [["__scopeId", "data-v-aa305e87"]]), gm = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"aria-valuenow"
], _m = ["height", "width"], vm = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], ym = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], bm = {
	key: 1,
	class: "progress-bar-container"
}, xm = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"value"
], Sm = {
	key: 0,
	"aria-hidden": "true",
	class: "progress-bar__value"
}, Cm = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-grid-baseline")), wm = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-clickable-area")), Tm = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--clickable-area-small")), Em = /* @__PURE__ */ bt(/* @__PURE__ */ G({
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
		Te((e) => ({
			v737c16c0: e.color,
			v0630ed12: a.value
		}));
		let t = e, r = j(() => Math.max(0, Math.min(100, t.value)) / 100), i = j(() => typeof t.size == "number" ? Math.round(t.size) : t.type === "circular" ? t.size === "medium" ? wm : Tm : t.size === "medium" ? 1.5 * Cm : Cm), a = j(() => `${i.value}px`), o = j(() => Math.max(Cm, i.value / wm * Cm)), s = j(() => i.value / 2), c = j(() => i.value / 2 - o.value), l = j(() => c.value * 2 * Math.PI);
		return (t, a) => e.type === "circular" ? (X(), U("span", {
			key: 0,
			class: J(["progress-bar progress-bar--circular", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			"aria-valuenow": e.value,
			role: "progressbar"
		}, [(X(), U("svg", {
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
		}, null, 8, vm), n("circle", {
			stroke: "var(--color-background-darker)",
			fill: "transparent",
			"stroke-dasharray": `${(1 - r.value) * l.value} ${r.value * l.value}`,
			"stroke-dashoffset": (.25 - r.value) * l.value,
			"stroke-width": o.value,
			r: c.value,
			cx: s.value,
			cy: s.value
		}, null, 8, ym)], 8, _m))], 10, gm)) : (X(), U("div", bm, [n("progress", {
			class: J(["progress-bar progress-bar--linear vue", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			value: e.value,
			max: "100"
		}, null, 10, xm), e.showValue ? (X(), U("span", Sm, K(e.value) + "%", 1)) : Y("", !0)]));
	}
}), [["__scopeId", "data-v-461c5031"]]), Dm = {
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
}, Om = ["aria-hidden", "aria-label"], km = [
	"fill",
	"width",
	"height"
], Am = { key: 0 };
function jm(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon paperclip-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Am, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M16.5,6V17.5A4,4 0 0,1 12.5,21.5A4,4 0 0,1 8.5,17.5V5A2.5,2.5 0 0,1 11,2.5A2.5,2.5 0 0,1 13.5,5V15.5A1,1 0 0,1 12.5,16.5A1,1 0 0,1 11.5,15.5V6H10V15.5A2.5,2.5 0 0,0 12.5,18A2.5,2.5 0 0,0 15,15.5V5A4,4 0 0,0 11,1A4,4 0 0,0 7,5V17.5A5.5,5.5 0 0,0 12.5,23A5.5,5.5 0 0,0 18,17.5V6H16.5Z" }, null, -1)], 8, km))], 16, Om);
}
var Mm = /*#__PURE__*/ Q(Dm, [["render", jm]]);
// src/api/attachments.ts
function Nm(e, t) {
	return `/${{
		invoice: "invoices",
		quote: "quotes",
		recurring: "recurring"
	}[e]}/${t}/attachments`;
}
var Pm = (e, t) => ic(Nm(e, t)), Fm = (e, t, n, r) => lc(Nm(e, t), n, r), Im = (e, t, n) => cc(`${Nm(e, t)}?name=${encodeURIComponent(n)}`), Lm = [
	"B",
	"kB",
	"MB",
	"GB",
	"TB"
];
function Rm(e) {
	if (!Number.isFinite(e) || e <= 0) return `0 ${Lm[0]}`;
	let t = e, n = 0;
	for (; t >= 1024 && n < Lm.length - 1;) t /= 1024, n++;
	return `${new Intl.NumberFormat(ee(), { maximumFractionDigits: n === 0 ? 0 : 1 }).format(t)} ${Lm[n]}`;
}
// src/stores/attachmentStore.ts
function zm(e, t) {
	return `${e}:${t}`;
}
function Bm(e, t) {
	return e.name.localeCompare(t.name);
}
function Vm(e) {
	let t = e?.message;
	return t !== void 0 && t !== "" ? t : O("rechnungswerk", "Der Vorgang ist fehlgeschlagen.");
}
var Hm = Tn("attachments", () => {
	let e = E({}), t = E(null), n = E({}), r = E({}), i = E({});
	function a(t, n) {
		return e.value[zm(t, n)] ?? [];
	}
	function o(e, t) {
		return r.value[zm(e, t)] ?? "";
	}
	function s(e, t) {
		return i.value[zm(e, t)] === !0;
	}
	function c(e, t) {
		return (n.value[zm(e, t)] ?? []).length > 0;
	}
	function l(e, t) {
		return n.value[zm(e, t)] ?? [];
	}
	async function u(n, a) {
		let o = zm(n, a);
		i.value[o] = !0;
		try {
			let i = await Pm(n, a);
			e.value[o] = [...i.attachments].sort(Bm), t.value = i.limits, delete r.value[o];
		} catch (e) {
			r.value[o] = Vm(e);
		} finally {
			i.value[o] = !1;
		}
	}
	async function d(i, a, o) {
		let s = zm(i, a);
		for (let c of o) {
			let o = c.name.includes(".") ? c.name.split(".").pop().toLowerCase() : "";
			if (t.value !== null && !t.value.extensions.includes(o)) {
				r.value[s] = O("rechnungswerk", "Dieser Dateityp ist nicht erlaubt.");
				continue;
			}
			if (t.value !== null && c.size > t.value.maxFileSize) {
				r.value[s] = O("rechnungswerk", "Die Datei überschreitet die Grenze von {size}.", { size: Rm(t.value.maxFileSize) });
				continue;
			}
			n.value[s] = [...n.value[s] ?? [], {
				fileName: c.name,
				progress: 0
			}];
			let l = n.value[s][n.value[s].length - 1];
			try {
				let t = await Fm(i, a, c, (e) => {
					l.progress = e;
				});
				e.value[s] = [...e.value[s] ?? [], t].sort(Bm), delete r.value[s];
			} catch (e) {
				let t = e;
				r.value[s] = t.status === 413 ? O("rechnungswerk", "Die Datei überschreitet die Grenze des Servers.") : Vm(e);
			} finally {
				n.value[s] = n.value[s].filter((e) => e !== l);
			}
		}
	}
	async function f(t, n, i) {
		let a = zm(t, n);
		try {
			await Im(t, n, i), e.value[a] = (e.value[a] ?? []).filter((e) => e.name !== i), delete r.value[a];
		} catch (e) {
			r.value[a] = Vm(e);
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
}), Um = { class: "attachments" }, Wm = {
	key: 1,
	class: "attachments__list"
}, Gm = { class: "attachments__name" }, Km = { class: "attachments__size" }, qm = {
	key: 2,
	class: "attachments__hint"
}, Jm = {
	key: 3,
	class: "attachments__pending"
}, Ym = { class: "attachments__name" }, Xm = {
	key: 5,
	class: "attachments__limits"
}, Zm = ["accept"], Qm = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "DocumentAttachments",
	props: {
		kind: {},
		documentId: {},
		readonly: { type: Boolean }
	},
	setup(e) {
		let t = e, r = Hm(), i = E(null), a = j(() => r.attachmentsFor(t.kind, t.documentId)), o = j(() => r.pendingUploadsFor(t.kind, t.documentId)), s = j(() => r.errorsFor(t.kind, t.documentId)), c = j(() => r.isLoading(t.kind, t.documentId)), l = j(() => (r.limits?.extensions ?? []).map((e) => `.${e}`).join(","));
		T(() => t.documentId, () => {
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
		return (t, h) => (X(), U("div", Um, [
			c.value ? (X(), z(W(f), {
				key: 0,
				size: 22
			})) : a.value.length > 0 ? (X(), U("ul", Wm, [(X(!0), U(F, null, u(a.value, (t) => (X(), U("li", {
				key: t.name,
				class: "attachments__item"
			}, [
				n("span", Gm, K(t.name), 1),
				n("span", Km, K(W(Rm)(t.size)), 1),
				e.readonly ? Y("", !0) : (X(), z(W(V), {
					key: 0,
					variant: "tertiary",
					"aria-label": W(O)("rechnungswerk", "Anhang {name} entfernen", { name: t.name }),
					onClick: (e) => m(t.name)
				}, {
					icon: M(() => [R(Sf, { size: 20 })]),
					_: 1
				}, 8, ["aria-label", "onClick"]))
			]))), 128))])) : s.value ? Y("", !0) : (X(), U("p", qm, K(W(O)("rechnungswerk", "Noch keine Anhänge. Sie werden bei jedem Kundenversand als zusätzliche Dateien mitgesendet.")), 1)),
			o.value.length > 0 ? (X(), U("div", Jm, [(X(!0), U(F, null, u(o.value, (e) => (X(), U("div", {
				key: e.fileName,
				class: "attachments__pending-row"
			}, [n("span", Ym, K(e.fileName), 1), R(W(Em), {
				value: e.progress,
				size: 8
			}, null, 8, ["value"])]))), 128))])) : Y("", !0),
			s.value ? (X(), z(W($), {
				key: 4,
				type: "error",
				text: s.value
			}, null, 8, ["text"])) : Y("", !0),
			!e.readonly && W(r).limits !== null ? (X(), U("p", Xm, K(W(O)("rechnungswerk", "Je Beleg höchstens {count} Anhänge, zusammen {total}; pro Datei maximal {size}.", {
				count: W(r).limits.maxCount,
				total: W(Rm)(W(r).limits.maxTotalSize),
				size: W(Rm)(W(r).limits.maxFileSize)
			})), 1)) : Y("", !0),
			e.readonly ? Y("", !0) : (X(), z(W(V), {
				key: 6,
				variant: "secondary",
				onClick: d
			}, {
				icon: M(() => [R(Mm, { size: 20 })]),
				default: M(() => [H(" " + K(W(O)("rechnungswerk", "Datei hinzufügen")), 1)]),
				_: 1
			})),
			n("input", {
				ref_key: "fileInput",
				ref: i,
				type: "file",
				multiple: "",
				class: "attachments__file-input",
				accept: l.value,
				onChange: p
			}, null, 40, Zm)
		]));
	}
}), [["__scopeId", "data-v-23d048aa"]]), $m = {
	invoice: "Rechnung",
	quote: "Angebot",
	cancellation: "Stornorechnung",
	recurring_template: "Serienvorlage"
}, eh = {
	invoice: "Ihre Rechnung",
	quote: "Ihr Angebot",
	cancellation: "Ihre Stornorechnung",
	recurring_template: "Ihre Serienvorlage"
};
function th(e, t) {
	let n = (t ?? "").trim();
	return n === "" ? eh[e] : `${$m[e]} ${n}`;
}
var nh = th("invoice", "{rechnungsnummer}");
function rh(e) {
	return e ? "anbei erhalten Sie unser Angebot als PDF." : "anbei erhalten Sie Ihre Rechnung als E-Rechnung (ZUGFeRD-PDF).";
}
// src/components/SendInvoiceDialog.vue?vue&type=script&setup=true&lang.ts
var ih = { class: "send-modal" }, ah = { class: "send-modal__hint" }, oh = { class: "field" }, sh = { class: "field" }, ch = { class: "field" }, lh = {
	key: 0,
	class: "attachments-block"
}, uh = { class: "attachments-block__label" }, dh = { class: "actions" }, fh = /*#__PURE__*/ Q(/* @__PURE__ */ G({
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
		let r = e, i = Hm(), a = j(() => r.kind === "quote"), o = j(() => a.value ? "quote" : "invoice"), s = j(() => r.invoice?.id ?? null), c = j(() => s.value === null ? 0 : i.attachmentsFor(o.value, s.value).length), l = j(() => s.value !== null && i.isUploading(o.value, s.value)), u = j(() => a.value ? O("rechnungswerk", "Angebot an Kunde senden") : O("rechnungswerk", "Rechnung an Kunde senden")), d = j(() => c.value === 1 ? a.value ? O("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu 1 weiterer Anhang.") : O("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu 1 weiterer Anhang.") : c.value > 1 ? a.value ? O("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : O("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : a.value ? O("rechnungswerk", "Das Angebot wird als PDF angehängt.") : O("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt.")), f = t, p = E(null), m = St({
			to: "",
			subject: "",
			body: ""
		}), h = j(() => /\S+@\S+\.\S+/.test(m.to.trim()) && m.subject.trim() !== "");
		T(() => r.open, (e) => {
			if (!e) return;
			let t = r.invoice;
			m.to = t?.recipientEmail ?? "", m.subject = th(t?.invoiceType ?? (a.value ? "quote" : "invoice"), t?.number), m.body = r.defaultBody, pt(() => p.value?.focus());
		}, { immediate: !0 });
		function g() {
			h.value && f("send", {
				to: m.to.trim(),
				subject: m.subject.trim(),
				body: m.body
			});
		}
		return (t, r) => e.open ? (X(), z(W(Ht), {
			key: 0,
			name: u.value,
			onKeydown: r[4] ||= ie((e) => W(pc)(e, () => t.$emit("close")), ["esc"]),
			onClose: r[5] ||= (e) => t.$emit("close")
		}, {
			default: M(() => [n("div", ih, [
				n("h2", null, K(u.value), 1),
				n("p", ah, K(d.value), 1),
				n("label", oh, [n("span", null, K(W(O)("rechnungswerk", "Empfänger-E-Mail")) + " *", 1), Z(n("input", {
					ref_key: "toInput",
					ref: p,
					"onUpdate:modelValue": r[0] ||= (e) => m.to = e,
					class: "input",
					type: "email"
				}, null, 512), [[D, m.to]])]),
				n("label", sh, [n("span", null, K(W(O)("rechnungswerk", "Betreff")) + " *", 1), Z(n("input", {
					"onUpdate:modelValue": r[1] ||= (e) => m.subject = e,
					class: "input",
					type: "text"
				}, null, 512), [[D, m.subject]])]),
				n("label", ch, [n("span", null, K(W(O)("rechnungswerk", "Nachricht")), 1), Z(n("textarea", {
					"onUpdate:modelValue": r[2] ||= (e) => m.body = e,
					class: "input",
					rows: "6"
				}, null, 512), [[D, m.body]])]),
				s.value === null ? Y("", !0) : (X(), U("div", lh, [n("span", uh, K(W(O)("rechnungswerk", "Anhänge für den Kundenversand")), 1), R(Qm, {
					kind: o.value,
					documentId: s.value
				}, null, 8, ["kind", "documentId"])])),
				n("div", dh, [R(W(V), { onClick: r[3] ||= (e) => t.$emit("close") }, {
					default: M(() => [H(K(W(O)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), R(W(V), {
					variant: "primary",
					disabled: e.saving || !h.value || l.value,
					onClick: g
				}, {
					icon: M(() => [R(Of, { size: 20 })]),
					default: M(() => [H(" " + K(W(O)("rechnungswerk", "Senden")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : Y("", !0);
	}
}), [["__scopeId", "data-v-dc9c3951"]]), ph = { class: "rw-form-row" }, mh = { class: "rw-field" }, hh = ["value", "disabled"], gh = { value: "draft" }, _h = { value: "commit" }, vh = { value: "commit_send" }, yh = { class: "rw-form-row" }, bh = { class: "rw-field" }, xh = ["value", "readonly"], Sh = { class: "rw-form-row" }, Ch = { class: "rw-field" }, wh = ["value", "readonly"], Th = { class: "rw-hint" }, Eh = { class: "rw-hint" }, Dh = /* @__PURE__ */ G({
	__name: "RecurringModeFields",
	props: {
		mode: {},
		mailSubject: {},
		mailBody: {},
		defaultSubject: {},
		defaultBody: {},
		recipientEmail: {},
		datev: { type: Boolean },
		readonly: { type: Boolean }
	},
	emits: [
		"update:mode",
		"update:mailSubject",
		"update:mailBody"
	],
	setup(e, { emit: t }) {
		let r = e, i = t, a = j(() => [
			r.mode === "commit_send" ? O("rechnungswerk", "Zu jedem Termin wird die Rechnung ohne weitere Prüfung festgeschrieben und an den Kunden gesendet.") : O("rechnungswerk", "Zu jedem Termin wird die Rechnung ohne weitere Prüfung festgeschrieben."),
			O("rechnungswerk", "Sie erhält ihre endgültige Nummer und kann danach nur noch storniert werden."),
			...r.datev ? [O("rechnungswerk", "Sie wird automatisch an DATEV übergeben.")] : [],
			O("rechnungswerk", "Nachgeholte Termine bleiben Entwürfe.")
		].join(" "));
		function o(e) {
			i("update:mode", e), e === "commit_send" && (r.mailSubject?.trim() || i("update:mailSubject", r.defaultSubject), r.mailBody?.trim() || i("update:mailBody", r.defaultBody));
		}
		return (t, r) => (X(), U("div", null, [
			n("div", ph, [n("label", mh, [n("span", null, K(W(O)("rechnungswerk", "Zum Termin")), 1), n("select", {
				class: "rw-input",
				"data-test": "recurring-mode",
				value: e.mode,
				disabled: e.readonly,
				onChange: r[0] ||= (e) => o(e.target.value)
			}, [
				n("option", gh, K(W(O)("rechnungswerk", "Nur Entwurf anlegen")), 1),
				n("option", _h, K(W(O)("rechnungswerk", "Rechnung festschreiben")), 1),
				n("option", vh, K(W(O)("rechnungswerk", "Rechnung festschreiben und an den Kunden senden")), 1)
			], 40, hh)])]),
			e.mode === "draft" ? (X(), z(W($), {
				key: 0,
				type: "info",
				text: W(O)("rechnungswerk", "Zu jedem Termin entsteht automatisch ein Rechnungsentwurf. Eine Person prüft ihn und schreibt ihn fest.")
			}, null, 8, ["text"])) : (X(), z(W($), {
				key: 1,
				type: "warning",
				text: a.value
			}, null, 8, ["text"])),
			e.mode === "commit_send" ? (X(), U(F, { key: 2 }, [
				e.recipientEmail.trim() === "" ? (X(), z(W($), {
					key: 0,
					type: "error",
					text: W(O)("rechnungswerk", "Zum automatischen Senden fehlt die E-Mail-Adresse des Empfängers.")
				}, null, 8, ["text"])) : Y("", !0),
				n("div", yh, [n("label", bh, [n("span", null, K(W(O)("rechnungswerk", "Betreff der E-Mail")), 1), n("input", {
					class: "rw-input",
					type: "text",
					maxlength: "255",
					"data-test": "recurring-mail-subject",
					value: e.mailSubject ?? "",
					readonly: e.readonly,
					onInput: r[1] ||= (e) => i("update:mailSubject", e.target.value)
				}, null, 40, xh)])]),
				n("div", Sh, [n("label", Ch, [n("span", null, K(W(O)("rechnungswerk", "Nachricht")), 1), n("textarea", {
					class: "rw-input",
					rows: "6",
					maxlength: "10000",
					"data-test": "recurring-mail-body",
					value: e.mailBody ?? "",
					readonly: e.readonly,
					onInput: r[2] ||= (e) => i("update:mailBody", e.target.value)
				}, null, 40, wh)])]),
				n("p", Th, K(W(O)("rechnungswerk", "Bei einem verknüpften Kunden geht die E-Mail an die Adresse, die am Termin im Kundenstamm steht.")), 1),
				n("p", Eh, K(W(O)("rechnungswerk", "Platzhalter wie im Zeitplan, dazu {placeholder}. Bleibt ein Feld leer, gilt der Wortlaut des Versanddialogs.", { placeholder: "{rechnungsnummer}" })), 1)
			], 64)) : Y("", !0)
		]));
	}
}), Oh = (e) => ic(`/mandates?customerId=${encodeURIComponent(String(e))}`), kh = async (e, t = "") => {
	let n = (e) => {
		let n = new URLSearchParams({
			...e,
			status: "active",
			limit: "500"
		});
		return t.trim() !== "" && n.set("q", t.trim()), ic(`/mandates?${n.toString()}`);
	};
	return (await Promise.all([...e === null ? [] : [n({ customerId: String(e) })], n({ withoutCustomer: "1" })])).flat().filter((e) => e.status === "active");
}, Ah = (e) => ac(`/mandates/${e}/revoke`, {}), jh = { class: "rw-payment-method" }, Mh = {
	key: 0,
	class: "rw-payment-method__frozen"
}, Nh = { class: "rw-payment-method__status" }, Ph = { class: "rw-form-row" }, Fh = { class: "rw-field" }, Ih = ["value"], Lh = ["value"], Rh = {
	key: 0,
	class: "rw-field"
}, zh = ["value"], Bh = { value: "" }, Vh = ["value"], Hh = {
	key: 0,
	class: "rw-field rw-payment-method__search"
}, Uh = {
	key: 1,
	class: "rw-hint rw-payment-method__warn"
}, Wh = {
	key: 2,
	class: "rw-hint rw-payment-method__warn"
}, Gh = {
	key: 3,
	class: "rw-hint"
}, Kh = /*#__PURE__*/ Q(/* @__PURE__ */ G({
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
		let r = e, i = t, a = E([]), o = E(!1), s = E(!1), c = E(""), l = E(!1), d = !1, f = 0, p, m = j(() => Vc() || r.method === "sepa_dd" ? [
			"transfer",
			"cash",
			"sepa_dd"
		] : ["transfer", "cash"]);
		function h(e) {
			return e === "sepa_dd" ? O("rechnungswerk", "SEPA-Lastschrift") : e === "cash" ? O("rechnungswerk", "Bargeld") : O("rechnungswerk", "Überweisung");
		}
		function g(e) {
			return e === "scheduled" ? O("rechnungswerk", "In einer offenen Sammeldatei eingeplant") : e === "submitted" ? O("rechnungswerk", "Bei der Bank eingereicht") : O("rechnungswerk", "Zurückgegeben (Rücklastschrift)");
		}
		function _(e) {
			let t = e.scheme === "B2B" ? O("rechnungswerk", "Firmenlastschrift") : O("rechnungswerk", "Basislastschrift");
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
				t = await kh(r.customerId, c.value);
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
		return T(() => [r.method, r.customerId], (e, t) => {
			t !== void 0 && e[1] !== t[1] && (d = !0), ee();
		}, { immediate: !0 }), T(c, (e) => {
			e.trim() !== "" && (l.value = !0), clearTimeout(p), p = setTimeout(ee, 300);
		}), Ue(() => clearTimeout(p)), (t, r) => (X(), U("div", jh, [e.readonly ? (X(), U("p", Mh, [
			n("span", null, K(W(O)("rechnungswerk", "Zahlungsart")) + ": " + K(h(e.method)), 1),
			e.method === "sepa_dd" && e.directDebit ? (X(), U(F, { key: 0 }, [r[4] ||= n("br", null, null, -1), H(" " + K(W(O)("rechnungswerk", "Mandat {reference}, Konto {iban}, Gläubiger-ID {creditor}", {
				reference: e.directDebit.mandateReference ?? "—",
				iban: e.directDebit.ibanMasked ?? "—",
				creditor: e.directDebit.creditorId ?? "—"
			})), 1)], 64)) : Y("", !0),
			e.method === "sepa_dd" && e.directDebit?.status ? (X(), U(F, { key: 1 }, [
				r[5] ||= n("br", null, null, -1),
				n("span", Nh, K(g(e.directDebit.status)), 1),
				e.canRecordReturn && e.directDebit.status === "submitted" ? (X(), z(W(V), {
					key: 0,
					class: "rw-return",
					variant: "tertiary",
					onClick: r[0] ||= (e) => i("recordReturn")
				}, {
					default: M(() => [H(K(W(O)("rechnungswerk", "Als Rücklastschrift erfassen")), 1)]),
					_: 1
				})) : Y("", !0)
			], 64)) : Y("", !0)
		])) : (X(), U(F, { key: 1 }, [
			n("div", Ph, [n("label", Fh, [n("span", null, K(W(O)("rechnungswerk", "Zahlungsart")), 1), n("select", {
				class: "rw-input",
				value: e.method,
				onChange: r[1] ||= (e) => v(e.target.value)
			}, [(X(!0), U(F, null, u(m.value, (e) => (X(), U("option", {
				key: e,
				value: e
			}, K(h(e)), 9, Lh))), 128))], 40, Ih)]), e.method === "sepa_dd" ? (X(), U("label", Rh, [n("span", null, K(W(O)("rechnungswerk", "Mandat")), 1), n("select", {
				class: "rw-input",
				value: e.mandateId ?? "",
				onChange: r[2] ||= (e) => y(e.target.value)
			}, [n("option", Bh, K(W(O)("rechnungswerk", "— Mandat wählen —")), 1), (X(!0), U(F, null, u(a.value, (e) => (X(), U("option", {
				key: e.id,
				value: e.id
			}, K(_(e)), 9, Vh))), 128))], 40, zh)])) : Y("", !0)]),
			e.method === "sepa_dd" && (e.customerId === null || l.value || a.value.length >= W(500)) ? (X(), U("label", Hh, [n("span", null, K(W(O)("rechnungswerk", "Mandat suchen (Referenz oder Kontoinhaber)")), 1), Z(n("input", {
				"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
				class: "rw-input",
				type: "search",
				maxlength: "70"
			}, null, 512), [[D, c.value]])])) : Y("", !0),
			e.method === "sepa_dd" && s.value ? (X(), U("p", Uh, K(W(O)("rechnungswerk", "Die Mandate konnten nicht geladen werden. Die bisherige Auswahl bleibt erhalten.")), 1)) : e.method === "sepa_dd" && o.value && a.value.length === 0 ? (X(), U("p", Wh, K(W(O)("rechnungswerk", "Kein verwendbares Mandat für diesen Empfänger. Mandate kommen über die Schnittstelle herein.")), 1)) : Y("", !0),
			e.method === "sepa_dd" ? (X(), U("p", Gh, K(W(O)("rechnungswerk", "Die Rechnung kündigt den Einzug an; eingezogen wird am Fälligkeitstag. Er muss mindestens {days} Tage nach dem Rechnungsdatum liegen.", { days: e.prenoticeDays })), 1)) : Y("", !0)
		], 64))]));
	}
}), [["__scopeId", "data-v-3131a6fc"]]), qh = { class: "rw-field rw-return-field" }, Jh = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "DebitReturnDialog",
	props: {
		open: { type: Boolean },
		number: {},
		sequenceType: {}
	},
	emits: ["close", "confirm"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = E("");
		T(() => r.open, (e) => {
			e && (a.value = "");
		});
		let o = j(() => {
			let e = O("rechnungswerk", "Die Lastschrift für Rechnung {number} ist zurückgekommen? Die Rechnung wird wieder fällig, ein erfasster Zahlungseingang wird zurückgenommen. Das Mandat wird nicht verändert.", { number: r.number ?? "" });
			return r.sequenceType === "OOFF" || r.sequenceType === "FNAL" ? e + " " + O("rechnungswerk", "Es war ein einmaliger oder letztmaliger Einzug: Ein erneuter Einzug ist nicht möglich, es bleiben eine Überweisung durch den Kunden oder der Storno.") : e;
		});
		return (t, r) => (X(), z(hm, {
			open: e.open,
			name: W(O)("rechnungswerk", "Rücklastschrift erfassen"),
			message: o.value,
			confirmLabel: W(O)("rechnungswerk", "Erfassen"),
			onClose: r[1] ||= (e) => i("close"),
			onConfirm: r[2] ||= (e) => i("confirm", a.value)
		}, {
			default: M(() => [n("label", qh, [n("span", null, K(W(O)("rechnungswerk", "Grund (optional, z. B. Rückgabecode der Bank)")), 1), Z(n("input", {
				"onUpdate:modelValue": r[0] ||= (e) => a.value = e,
				class: "rw-input rw-return-reason",
				type: "text",
				maxlength: "140"
			}, null, 512), [[D, a.value]])])]),
			_: 1
		}, 8, [
			"open",
			"name",
			"message",
			"confirmLabel"
		]));
	}
}), [["__scopeId", "data-v-c5195574"]]), Yh = ["href"], Xh = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "WerkPlusUnlockLink",
	setup(e) {
		let t = mc().buy;
		return (e, n) => W(t) ? (X(), U("a", {
			key: 0,
			class: "rw-werkplus-unlock",
			href: W(t),
			target: "_blank",
			rel: "noopener noreferrer"
		}, K(W(O)("rechnungswerk", "Mit WerkPlus freischalten")), 9, Yh)) : Y("", !0);
	}
}), [["__scopeId", "data-v-08e4816d"]]), Zh = (e = "") => ic("/direct-debits/due" + (e === "" ? "" : `?until=${encodeURIComponent(e)}`)), Qh = () => ic("/sepa-batches"), $h = (e) => ic(`/sepa-batches/${e}`), eg = (e, t) => ac("/sepa-batches", { data: {
	invoiceIds: e,
	scheme: t
} }), tg = (e) => ac(`/sepa-batches/${e}/submit`, {}), ng = (e) => ac(`/sepa-batches/${e}/discard`, {}), rg = (e) => {
	let t = document.createElement("a");
	t.href = nc(`/sepa-batches/${e}/xml`), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, ig = (e, t) => ac(`/invoices/${e}/debit-return`, { data: { reason: t.trim() === "" ? null : t.trim() } });
// src/utils/debitReturn.ts
async function ag(e, t, n) {
	let r = await ig(e, n), i = t ?? `#${e}`;
	return r.cancelled ? O("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist storniert; ein erfasster Zahlungseingang bleibt stehen.", { number: i }) : r.paymentCleared ? O("rechnungswerk", "Rücklastschrift für {number} erfasst; der Zahlungseingang ist zurückgenommen. Die Rechnung ist wieder fällig.", { number: i }) : O("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist wieder fällig.", { number: i });
}
// src/utils/sendNotice.ts
function og(e, t, n) {
	return e ? n === 1 ? O("rechnungswerk", "Angebot mit 1 Anhang an {to} gesendet.", { to: t }) : n > 1 ? O("rechnungswerk", "Angebot mit {count} Anhängen an {to} gesendet.", {
		to: t,
		count: n
	}) : O("rechnungswerk", "Angebot an {to} gesendet.", { to: t }) : n === 1 ? O("rechnungswerk", "Rechnung mit 1 Anhang an {to} gesendet.", { to: t }) : n > 1 ? O("rechnungswerk", "Rechnung mit {count} Anhängen an {to} gesendet.", {
		to: t,
		count: n
	}) : O("rechnungswerk", "Rechnung an {to} gesendet.", { to: t });
}
var sg = /* @__PURE__ */ new Set([
	"",
	"send_failed",
	"unknown"
]);
function cg(e, t = Date.now()) {
	return e.status !== "committed" || e.invoiceType === "quote" || !e.hasUploadMail ? !1 : e.datevStatus === "sending" ? lg(e.datevStatusAt ?? null, t) : sg.has(e.datevStatus ?? "");
}
function lg(e, t) {
	let n = e ? Date.parse(e) : NaN;
	return Number.isNaN(n) || t - n > 12e5;
}
// src/api/audit.ts
var ug = (e, t) => ic(`/audit/documents/${e}?type=${encodeURIComponent(t)}`), dg = (e, t, n) => ic(`/audit?number=${encodeURIComponent(e)}&limit=${t}&offset=${n}`);
// src/utils/auditLabels.ts
function fg(e) {
	switch (e) {
		case "create": return O("rechnungswerk", "Angelegt");
		case "update": return O("rechnungswerk", "Geändert");
		case "delete": return O("rechnungswerk", "Gelöscht");
		case "recurring_pause": return O("rechnungswerk", "Serie angehalten");
		case "recurring_create": return O("rechnungswerk", "Rechnung aus Serie angelegt");
		case "recurring_automatic": return O("rechnungswerk", "Automatische Verarbeitung durch die Serie");
		case "recurring_takeover": return O("rechnungswerk", "Serie übernommen");
		case "recurring_resume": return O("rechnungswerk", "Serie fortgesetzt");
		case "recurring_end": return O("rechnungswerk", "Serie beendet");
		case "commit": return O("rechnungswerk", "Festgeschrieben");
		case "send": return O("rechnungswerk", "Versendet");
		case "pay": return O("rechnungswerk", "Als bezahlt markiert");
		case "unpay": return O("rechnungswerk", "Als unbezahlt markiert");
		case "cancel": return O("rechnungswerk", "Storniert");
		case "cancel_document": return O("rechnungswerk", "Als Storno angelegt");
		case "duplicate": return O("rechnungswerk", "Als Kopie angelegt");
		case "revise": return O("rechnungswerk", "Als Überarbeitung angelegt");
		case "accept": return O("rechnungswerk", "Als angenommen markiert");
		case "reject": return O("rechnungswerk", "Als abgelehnt markiert");
		case "convert": return O("rechnungswerk", "In Rechnung übernommen");
		case "convert_document": return O("rechnungswerk", "Aus Angebot angelegt");
		case "supersede": return O("rechnungswerk", "Durch Überarbeitung ersetzt");
		case "datev_send": return O("rechnungswerk", "An DATEV gesendet");
		case "datev_send_failed": return O("rechnungswerk", "DATEV-Versand fehlgeschlagen");
		case "datev_confirm": return O("rechnungswerk", "Von DATEV bestätigt");
		case "datev_unknown": return O("rechnungswerk", "DATEV-Antwort prüfen");
		case "debit_scheduled": return O("rechnungswerk", "In Lastschrift-Sammeldatei eingeplant");
		case "debit_submitted": return O("rechnungswerk", "Lastschrift bei der Bank eingereicht");
		case "debit_discarded": return O("rechnungswerk", "Lastschrift-Sammeldatei verworfen");
		case "debit_returned": return O("rechnungswerk", "Rücklastschrift erfasst");
		default: return e;
	}
}
function pg(e) {
	let t = e.userDisplayName ?? O("rechnungswerk", "System");
	if (e.apiKeyId === null) return t;
	let n = e.apiKeyName ?? `#${e.apiKeyId}`;
	return O("rechnungswerk", "{person} über API-Schlüssel „{key}“", {
		person: t,
		key: n
	}, void 0, { escape: !1 });
}
function mg(e) {
	return e.documentNumber ? e.documentNumber : e.documentType === "recurring" ? O("rechnungswerk", "Serie {id}", { id: e.documentId }) : e.documentType === "recurring_template" ? O("rechnungswerk", "Serienvorlage {id}", { id: e.documentId }) : e.documentType === "quote" ? O("rechnungswerk", "Angebotsentwurf {id}", { id: e.documentId }) : O("rechnungswerk", "Rechnungsentwurf {id}", { id: e.documentId });
}
function hg(e) {
	return e.documentType === "recurring_template" ? null : {
		name: e.documentType === "recurring" ? "recurring-detail" : e.documentType === "quote" ? "quote-detail" : "invoice-detail",
		params: { id: String(e.documentId) }
	};
}
function gg(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(ee(), {
		dateStyle: "short",
		timeStyle: "short"
	});
}
// src/components/AuditTrail.vue?vue&type=script&setup=true&lang.ts
var _g = { class: "rw-audit-trail" }, vg = {
	key: 1,
	class: "rw-hint"
}, yg = {
	key: 2,
	class: "rw-audit-trail__list"
}, bg = { class: "rw-audit-trail__time" }, xg = { class: "rw-audit-trail__action" }, Sg = { class: "rw-muted" }, Cg = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "AuditTrail",
	props: {
		documentId: {},
		documentType: {},
		refreshKey: {}
	},
	setup(e) {
		let t = e, r = E([]), i = E(!1), a = E(""), o = 0;
		async function s() {
			let e = ++o;
			a.value = "";
			try {
				let n = await ug(t.documentId, t.documentType);
				e === o && (r.value = n);
			} catch {
				e === o && (a.value = O("rechnungswerk", "Der Verlauf konnte nicht geladen werden."));
			} finally {
				e === o && (i.value = !0);
			}
		}
		return T(() => [
			t.documentId,
			t.documentType,
			t.refreshKey
		], s, { immediate: !0 }), (e, t) => (X(), U("div", _g, [a.value ? (X(), z(W($), {
			key: 0,
			type: "error",
			text: a.value
		}, null, 8, ["text"])) : i.value && r.value.length === 0 ? (X(), U("p", vg, K(W(O)("rechnungswerk", "Noch keine Einträge. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1)) : (X(), U("ul", yg, [(X(!0), U(F, null, u(r.value, (e) => (X(), U("li", {
			key: e.id,
			class: "rw-audit-trail__item"
		}, [
			n("span", bg, K(W(gg)(e.createdAt)), 1),
			n("span", xg, K(W(fg)(e.action)), 1),
			n("span", Sg, K(W(pg)(e)), 1)
		]))), 128))]))]));
	}
}), [["__scopeId", "data-v-841678e1"]]), wg = () => ic("/quotes"), Tg = (e) => ic(`/quotes/${e}`), Eg = (e) => ac("/quotes", { data: e }), Dg = (e, t) => oc(`/quotes/${e}`, { data: t }), Og = (e) => cc(`/quotes/${e}`), kg = (e) => ac(`/quotes/${e}/commit`, {}), Ag = (e) => ac(`/quotes/${e}/accept`, {}), jg = (e) => ac(`/quotes/${e}/reject`, {}), Mg = (e) => ac(`/quotes/${e}/convert`, {}), Ng = (e) => ac(`/quotes/${e}/revise`, {}), Pg = (e) => nc(`/quotes/${e}/pdf`), Fg = (e) => nc(`/quotes/${e}/preview`) + "?t=" + Date.now(), Ig = (e) => {
	let t = document.createElement("a");
	t.href = Pg(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, Lg = (e, t) => ac(`/quotes/${e}/send`, t), Rg = Tn("quote", () => {
	let e = E([]), t = E(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await wg();
		} finally {
			t.value = !1;
		}
	}
	let r = (e) => Tg(e);
	async function i(e) {
		let t = await Eg(e);
		return await n(), t;
	}
	async function a(e, t) {
		let r = await Dg(e, t);
		return await n(), r;
	}
	async function o(t) {
		await Og(t), e.value = e.value.filter((e) => e.id !== t);
	}
	async function s(e) {
		let t = await kg(e);
		return await n(), t;
	}
	async function c(e) {
		let t = await Ag(e);
		return await n(), t;
	}
	async function l(e) {
		let t = await jg(e);
		return await n(), t;
	}
	async function u(e) {
		let t = await Mg(e);
		return await n(), t;
	}
	async function d(e) {
		let t = await Ng(e);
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
}), zg = (e = {}) => {
	let t = new URLSearchParams();
	for (let n of [
		"status",
		"customerId",
		"limit",
		"offset"
	]) {
		let r = e[n];
		r != null && r !== "" && t.set(n, String(r));
	}
	return ic(`/recurring${t.size > 0 ? `?${t.toString()}` : ""}`);
}, Bg = (e) => ic(`/recurring/${e}`), Vg = (e, t) => ac("/recurring", { data: e }, t ? { headers: { "Idempotency-Key": t } } : void 0), Hg = (e, t) => oc(`/recurring/${e}`, { data: t }), Ug = (e) => cc(`/recurring/${e}`), Wg = (e) => ac(`/recurring/${e}/pause`, {}), Gg = (e, t) => ac(`/recurring/${e}/resume`, { data: { catchUp: t } }), Kg = (e) => ac(`/recurring/${e}/end`, {}), qg = (e) => ic(`/recurring/${e}/preview`), Jg = (e, t = {}) => {
	let n = new URLSearchParams();
	for (let e of ["limit", "offset"]) {
		let r = t[e];
		r != null && n.set(e, String(r));
	}
	return ic(`/recurring/${e}/runs${n.size > 0 ? `?${n.toString()}` : ""}`);
}, Yg = Tn("recurring", () => {
	let e = E([]), t = E(!1);
	function n(t) {
		let n = e.value.findIndex((e) => e.id === t.id);
		n === -1 ? e.value.push(t) : e.value[n] = {
			openFailure: e.value[n].openFailure,
			...t
		};
	}
	async function r(n = {}) {
		let r = n.limit ?? 100, i = n.offset ?? 0, a = [];
		t.value = !0;
		try {
			for (;;) {
				let e = await zg({
					...n,
					limit: r,
					offset: i
				});
				if (a.push(...e), e.length === 0 || e.length < r) break;
				i += e.length;
			}
			e.value = a;
		} finally {
			t.value = !1;
		}
	}
	let i = (e) => Bg(e);
	async function a(e) {
		let t = await Vg(e);
		return n(t), t;
	}
	async function o(e, t) {
		let r = await Hg(e, t);
		return n(r), r;
	}
	async function s(t) {
		await Ug(t), e.value = e.value.filter((e) => e.id !== t);
	}
	async function c(e) {
		let t = await Wg(e);
		return n(t), t;
	}
	async function l(e, t) {
		let r = await Gg(e, t);
		return n(r), r;
	}
	async function u(e) {
		let t = await Kg(e);
		return n(t), t;
	}
	return {
		series: e,
		loading: t,
		fetchAll: r,
		get: i,
		create: a,
		update: o,
		remove: s,
		pause: c,
		resume: l,
		end: u,
		preview: (e) => qg(e),
		runs: (e, t = {}) => Jg(e, t)
	};
}), Xg = () => ic("/products"), Zg = (e) => ac("/products", { data: e }), Qg = (e, t) => oc(`/products/${e}`, { data: t }), $g = (e) => cc(`/products/${e}`), e_ = Tn("product", () => {
	let e = E([]), t = E(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await Xg();
		} finally {
			t.value = !1;
		}
	}
	async function r(t) {
		let n = await Zg(t);
		return e.value.push(n), e.value.sort((e, t) => e.name.localeCompare(t.name)), n;
	}
	async function i(t, n) {
		let r = await Qg(t, n), i = e.value.findIndex((e) => e.id === t);
		return i >= 0 && (e.value[i] = r), e.value.sort((e, t) => e.name.localeCompare(t.name)), r;
	}
	async function a(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await $g(t);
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
}), t_ = () => ic("/text-snippets"), n_ = (e) => ac("/text-snippets", { data: e }), r_ = (e, t) => oc(`/text-snippets/${e}`, { data: t }), i_ = (e) => cc(`/text-snippets/${e}`);
// src/stores/textSnippetStore.ts
function a_(e) {
	e.sort((e, t) => e.docType.localeCompare(t.docType) || e.slot.localeCompare(t.slot) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
}
var o_ = Tn("textSnippet", () => {
	let e = E([]), t = E(!1), n = E(!1);
	async function r() {
		t.value = !0;
		try {
			e.value = await t_(), n.value = !0;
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
		let n = await n_(t);
		return e.value.push(n), a(n), a_(e.value), n;
	}
	async function s(t, n) {
		let r = await r_(t, n), i = e.value.findIndex((e) => e.id === t);
		return i >= 0 && (e.value[i] = r), a(r), a_(e.value), r;
	}
	async function c(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await i_(t);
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
}), s_ = () => ic("/me/contact"), c_ = (e) => sc("/me/contact", { data: e });
// src/utils/recurring.ts
function l_(e, t, n, r = null, i = !1) {
	return {
		...e,
		name: t,
		intervalMonths: n.intervalMonths,
		anchorDay: n.anchorDay,
		startDate: n.startDate,
		billingMode: n.billingMode,
		periodType: n.periodType ?? "calendar",
		endType: n.endType,
		endCount: n.endType === "count" ? n.endCount ?? null : null,
		endDate: n.endType === "date" ? n.endDate ?? null : null,
		mode: n.mode,
		mailSubject: n.mailSubject?.trim() || null,
		mailBody: n.mailBody ? n.mailBody : null,
		fromInvoiceId: r,
		catchUp: i
	};
}
function u_(e) {
	return {
		intervalMonths: e.intervalMonths,
		anchorDay: e.anchorDay,
		startDate: e.startDate,
		billingMode: e.billingMode,
		periodType: e.periodType ?? "calendar",
		endType: e.endType,
		endCount: e.endCount,
		endDate: e.endDate,
		mode: e.mode,
		mailSubject: e.mailSubject,
		mailBody: e.mailBody
	};
}
// src/utils/dateFormat.ts
function d_(e) {
	return e ? new Intl.DateTimeFormat(ee(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		timeZone: "UTC"
	}).format(/* @__PURE__ */ new Date(e + "T00:00:00Z")) : "—";
}
function f_(e) {
	return new Intl.DateTimeFormat(ee(), {
		dateStyle: "short",
		timeStyle: "short"
	}).format(/* @__PURE__ */ new Date(e * 1e3));
}
// src/views/InvoiceEditorView.vue?vue&type=script&setup=true&lang.ts
var p_ = { class: "rw-view rw-view--narrow" }, m_ = { class: "rw-editor-head" }, h_ = {
	key: 0,
	class: "rw-status-group"
}, g_ = { class: "rw-status-tag" }, __ = {
	key: 0,
	class: "rw-pill"
}, v_ = {
	key: 1,
	class: "rw-pill"
}, y_ = ["title"], b_ = {
	key: 7,
	class: "rw-section"
}, x_ = { class: "rw-form-row" }, S_ = { class: "rw-field invoice-no" }, C_ = ["value"], w_ = { class: "rw-field" }, T_ = ["readonly"], E_ = { class: "rw-field" }, D_ = ["readonly"], O_ = { class: "rw-hint" }, k_ = ["open"], A_ = { class: "rw-form-row" }, j_ = { class: "rw-field" }, M_ = ["readonly"], N_ = { class: "rw-field" }, P_ = ["readonly"], F_ = {
	key: 0,
	class: "rw-field"
}, I_ = ["readonly", "placeholder"], L_ = {
	key: 1,
	class: "rw-field",
	"aria-hidden": "true"
}, R_ = { class: "rw-form-row" }, z_ = { class: "rw-field" }, B_ = ["readonly"], V_ = { class: "rw-field" }, H_ = ["readonly"], U_ = {
	key: 8,
	class: "rw-section rw-recurring-schedule"
}, W_ = { class: "rw-form-row" }, G_ = { class: "rw-field" }, K_ = ["readonly"], q_ = { class: "rw-form-row" }, J_ = { class: "rw-field" }, Y_ = ["disabled"], X_ = { value: 1 }, Z_ = { value: 3 }, Q_ = { value: 6 }, $_ = { value: 12 }, e1 = { class: "rw-field" }, t1 = ["readonly", "disabled"], n1 = { class: "rw-field" }, r1 = ["readonly", "disabled"], i1 = { class: "rw-form-row" }, a1 = { class: "rw-field" }, o1 = ["disabled"], s1 = { value: "advance" }, c1 = { value: "arrears" }, l1 = { class: "rw-field" }, u1 = ["disabled"], d1 = { value: "calendar" }, f1 = { value: "from_run" }, p1 = { class: "rw-field" }, m1 = ["disabled"], h1 = { value: "none" }, g1 = { value: "count" }, _1 = { value: "date" }, v1 = {
	key: 0,
	class: "rw-form-row"
}, y1 = { class: "rw-field" }, b1 = ["readonly"], x1 = {
	key: 1,
	class: "rw-form-row"
}, S1 = { class: "rw-field" }, C1 = ["readonly"], w1 = { class: "rw-hint" }, T1 = {
	key: 3,
	class: "rw-recurring-preview"
}, E1 = {
	key: 4,
	class: "rw-hint"
}, D1 = {
	key: 9,
	class: "rw-section"
}, O1 = {
	key: 10,
	class: "rw-section"
}, k1 = {
	key: 1,
	class: "rw-hint"
}, A1 = {
	key: 2,
	class: "rw-table-wrap"
}, j1 = { class: "rw-table" }, M1 = { class: "num" }, N1 = { "data-test": "recurring-run-status" }, P1 = { key: 1 }, F1 = { class: "num" }, I1 = { class: "rw-section" }, L1 = {
	key: 0,
	class: "rw-form-row"
}, R1 = { class: "rw-field" }, z1 = { class: "rw-hint" }, B1 = { class: "rw-form-row" }, V1 = { class: "rw-field" }, H1 = ["value"], U1 = { class: "rw-field" }, W1 = ["readonly"], G1 = { class: "rw-form-row" }, K1 = { class: "rw-field" }, q1 = ["readonly"], J1 = { class: "rw-hint" }, Y1 = { class: "rw-form-row" }, X1 = { class: "rw-field" }, Z1 = ["readonly"], Q1 = { class: "rw-field rw-field--narrow" }, $1 = ["readonly"], e0 = { class: "rw-field" }, t0 = ["readonly"], n0 = { class: "rw-field rw-field--country" }, r0 = { class: "rw-form-row" }, i0 = { class: "rw-field" }, a0 = ["readonly"], o0 = { class: "rw-field" }, s0 = ["readonly"], c0 = { class: "rw-field" }, l0 = ["readonly"], u0 = { class: "rw-form-row" }, d0 = { class: "rw-field" }, f0 = ["readonly"], p0 = { class: "rw-field" }, m0 = ["readonly"], h0 = { class: "rw-section" }, g0 = { class: "rw-form-row" }, _0 = { class: "rw-field" }, v0 = ["readonly"], y0 = { class: "rw-field" }, b0 = ["readonly"], x0 = { class: "rw-field" }, S0 = ["readonly"], C0 = { class: "rw-hint" }, w0 = { class: "rw-section" }, T0 = { class: "rw-section-head" }, E0 = { class: "rw-field" }, D0 = ["readonly", "placeholder"], O0 = { class: "rw-section" }, k0 = { class: "rw-section" }, A0 = { class: "rw-taxsums" }, j0 = { class: "rw-taxsums__fields" }, M0 = { class: "rw-form-row" }, N0 = { class: "rw-field" }, P0 = ["disabled"], F0 = { value: "" }, I0 = { value: "reverse_charge" }, L0 = { value: "intra_community" }, R0 = { value: "export" }, z0 = { value: "exempt_domestic" }, B0 = {
	key: 0,
	class: "rw-form-row"
}, V0 = { class: "rw-field" }, H0 = ["disabled"], U0 = { class: "rw-form-row" }, W0 = { class: "rw-field" }, G0 = ["readonly", "placeholder"], K0 = { class: "rw-totals" }, q0 = { class: "rw-kpi-card" }, J0 = { class: "rw-kpi-row" }, Y0 = {
	key: 0,
	class: "rw-kpi-row"
}, X0 = {
	key: 1,
	class: "rw-kpi-row rw-kpi-row--muted"
}, Z0 = { class: "rw-kpi-row rw-kpi-row--grand" }, Q0 = {
	key: 11,
	class: "rw-section"
}, $0 = { class: "rw-form-row" }, ev = { class: "rw-field payterm-days" }, tv = ["readonly"], nv = { class: "rw-field" }, rv = ["value"], iv = {
	key: 0,
	class: "rw-field"
}, av = ["readonly", "placeholder"], ov = {
	key: 12,
	class: "rw-section"
}, sv = { class: "rw-form-row" }, cv = { class: "rw-field payterm-days" }, lv = ["readonly"], uv = { class: "rw-field rw-checkbox-field" }, dv = { class: "rw-checkbox-row" }, fv = ["disabled"], pv = { class: "rw-hint" }, mv = { class: "rw-section" }, hv = { class: "rw-section-head" }, gv = { class: "rw-field" }, _v = ["readonly", "placeholder"], vv = {
	key: 13,
	class: "rw-section"
}, yv = [
	"onUpdate:modelValue",
	"readonly",
	"aria-label"
], bv = { class: "rw-hint" }, xv = { class: "rw-section" }, Sv = { class: "rw-hint" }, Cv = {
	key: 2,
	class: "rw-hint"
}, wv = {
	key: 14,
	class: "rw-section"
}, Tv = { class: "rw-action-bar" }, Ev = { class: "rw-resume-choice" }, Dv = ["src", "title"], Ov = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "InvoiceEditorView",
	props: { id: {} },
	setup(e) {
		let t = e, r = ni(), i = ti(), a = Qu(), o = Rg(), s = Yg(), c = e_(), l = _d(), d = o_(), f = j(() => typeof r.name == "string" && r.name.startsWith("quote")), m = j(() => typeof r.name == "string" && r.name.startsWith("recurring")), h = j(() => f.value ? o : a), _ = j(() => f.value ? "quote" : "invoice"), v = j(() => d.forSlot(_.value, "opening")), y = j(() => d.forSlot(_.value, "closing"));
		function ee(e) {
			P.greeting = e.content ?? "";
		}
		function b(e) {
			P.extraText = e.content ?? "";
		}
		let x = j(() => m.value ? "recurring" : f.value ? "quotes" : "invoices"), te = j(() => m.value ? "recurring-detail" : f.value ? "quote-detail" : "invoice-detail"), C = E(null), w = E(null), re = E([]), ie = E([]), ae = E(!1), oe = E([]), se = E(null), ce = E(""), le = () => ({
			intervalMonths: 1,
			anchorDay: 1,
			startDate: "",
			billingMode: "advance",
			periodType: "calendar",
			endType: "none",
			endCount: null,
			endDate: null,
			mode: "draft",
			mailSubject: null,
			mailBody: null
		}), k = St(le()), ue = E(!1), de = E(0);
		T(C, () => {
			de.value++;
		});
		let pe = E([Mp()]), me = E([]), he = E(""), ge = E(""), A = E(!1), _e = E(!1), ve = E(!1), ye = E(!1), be = E(!1), xe = E(""), N = E(null), Ce = Bc(), we = E(!1), Te = null, Ee = null, De = E(!1), Oe = E([]), ke = () => ({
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
		}), P = St(ke()), je = [
			"reverse_charge",
			"intra_community",
			"export",
			"exempt_domestic"
		], Me = j(() => (l.settings?.smallBusiness ?? !1) || je.includes(P.specialTaxCase));
		T(() => P.specialTaxCase, (e) => {
			if (e === "exempt_domestic" && P.taxExemptionReason.trim() === "") {
				let e = (l.settings?.exemptDomesticReasonDefault ?? "").trim();
				e !== "" && (P.taxExemptionReason = e);
			}
		});
		let Ne = j(() => {
			let e = Number.parseInt(String(P.paymentTermDays), 10);
			if (Number.isNaN(e)) return "";
			let t = (e) => /* @__PURE__ */ new Date(`${e}T12:00:00`);
			if (C.value?.dueDate) return t(C.value.dueDate).toLocaleDateString();
			let n = C.value?.issueDate ? t(C.value.issueDate) : /* @__PURE__ */ new Date();
			return n.setDate(n.getDate() + e), n.toLocaleDateString();
		}), Pe = j(() => Ce.info?.canEdit === !0), I = j(() => m.value && !Uc()), Fe = j(() => ie.value.length > 0), L = j(() => m.value ? !Pe.value || I.value || w.value?.status === "ended" : C.value !== null && C.value.status !== "draft"), Ie = j(() => !L.value && P.paymentMethod === "sepa_dd" && Oe.value.includes("PAYMENT_TERM_BELOW_PRENOTICE")), Le = {
			draft: Il,
			committed: ss,
			cancelled: Hl
		}, Re = {
			pending: eu,
			confirmed: Jl,
			unknown: ou,
			failed: Hl,
			send_failed: fu,
			sending: ou
		}, ze = (e) => Le[e] ?? Il, Ve = (e) => Re[e] ?? ou, He = j(() => m.value && w.value ? {
			active: O("rechnungswerk", "Aktiv"),
			paused: O("rechnungswerk", "Angehalten"),
			ended: O("rechnungswerk", "Beendet")
		}[w.value.status] : C.value ? f.value && C.value.quoteStatus ? O("rechnungswerk", sd[C.value.quoteStatus] ?? C.value.status) : O("rechnungswerk", ad[C.value.status]) : ""), We = j(() => C.value ? O("rechnungswerk", od[C.value.invoiceType]) : ""), Ge = j(() => {
			let e = {
				pending: O("rechnungswerk", "DATEV: gesendet"),
				confirmed: O("rechnungswerk", "DATEV: bestätigt"),
				failed: O("rechnungswerk", "DATEV: abgelehnt"),
				unknown: O("rechnungswerk", "DATEV: Antwort prüfen"),
				send_failed: O("rechnungswerk", "DATEV: nicht gesendet"),
				sending: O("rechnungswerk", "DATEV: Versand unklar")
			}, t = C.value?.datevStatus;
			return t ? e[t] ?? "" : "";
		}), Ke = E(Date.now()), qe = window.setInterval(() => {
			Ke.value = Date.now();
		}, 3e4), Je = j(() => C.value ? cg({
			status: C.value.status,
			invoiceType: C.value.invoiceType,
			datevStatus: C.value.datevStatus,
			datevStatusAt: C.value.datevStatusAt,
			hasUploadMail: !!(l.settings?.datevUploadMail ?? "").trim()
		}, Ke.value) : !1), B = j(() => C.value ? C.value.relatedNumber ? O("rechnungswerk", "{type} zu Rechnung {number}", {
			type: We.value,
			number: C.value.relatedNumber
		}) : We.value : ""), Ye = j(() => {
			let e = l.settings;
			return !f.value && !m.value && !!e && !e.vatId?.trim() && !e.registerNumber?.trim();
		}), Xe = j(() => !!l.settings?.datevAutoSend && !!l.settings.datevUploadMail), Ze = j(() => {
			if (f.value) return O("rechnungswerk", "Das Angebot erhält seine endgültige Nummer und ist danach unveränderbar.");
			let e = O("rechnungswerk", "Die Rechnung erhält ihre endgültige Nummer und kann danach nur noch storniert werden.");
			return Xe.value ? e + " " + O("rechnungswerk", "Sie wird automatisch an DATEV übergeben.") : e;
		});
		function Qe(e, t) {
			return [e.trim() === "" ? rh(f.value) : e.trim(), t.trim()].filter((e) => e !== "").join("\n\n");
		}
		let $e = j(() => Qe(C.value?.greeting ?? d.defaultContent(_.value, "opening"), C.value?.extraText ?? d.defaultContent(_.value, "closing")));
		function et(e) {
			return e.openFailure ? e.openFailure === "commit_failed" ? O("rechnungswerk", "Festschreiben gescheitert") : O("rechnungswerk", "Versand gescheitert") : e.invoice ? O("rechnungswerk", ad[e.invoice.status]) : "—";
		}
		let tt = E(null), nt = j(() => tt.value?.openFailure === "commit_failed" ? O("rechnungswerk", "Das automatische Festschreiben ist gescheitert. Schreibe die Rechnung von Hand fest; falls etwas fehlt, siehst du dabei den Grund.") : tt.value?.errorCode === "RECURRING_SEND_UNCLEAR" ? O("rechnungswerk", "Der automatische Versand brach ab. Ob die E-Mail hinausging, ist unklar. Bitte prüfe das, bevor du die Rechnung erneut sendest.") : O("rechnungswerk", "Diese Rechnung wurde nicht automatisch an den Kunden gesendet. Bitte sende sie von Hand.")), it = j(() => m.value ? w.value?.name?.trim() || ce.value.trim() || O("rechnungswerk", "Neue Serie") : C.value ? C.value.number ?? O("rechnungswerk", "Entwurf") : f.value ? O("rechnungswerk", "Neues Angebot") : O("rechnungswerk", "Neue Rechnung")), at = j(() => {
			if (P.roundingAdjustmentCents === "") return 0;
			let e = Number(P.roundingAdjustmentCents), t = Math.round(e * 100);
			return Number.isSafeInteger(t) ? t : 0;
		}), ot = j(() => Math.abs(at.value) > 99), st = j(() => Ip(pe.value.map((e) => ({
			taxRateBp: e.taxRateBp,
			lineTotalCents: Fp(e.quantity, Td(e.priceInput))
		})), Me.value, at.value)), ct = j(() => st.value.taxBreakdown.reduce((e, t) => e + t.taxCents, 0)), lt = 0;
		Ut(async () => {
			let e = ++lt;
			try {
				if (await Promise.all([
					c.fetchAll(),
					l.fetch(),
					d.ensureLoaded()
				]), e !== lt) return;
				t.id ? await ht(Number(t.id), e) : await mt(e);
			} catch (e) {
				ln(e, O("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}), T(() => [r.name, t.id], async ([, e]) => {
			let t = ++lt;
			try {
				if (!e) ut(), await mt(t);
				else {
					let n = m.value ? w.value?.id : C.value?.id, r = C.value !== null && (C.value.invoiceType === "quote" !== f.value || m.value && C.value.invoiceType !== "recurring_template" || !m.value && C.value.invoiceType === "recurring_template");
					(n !== Number(e) || r) && (ut(), await ht(Number(e), t));
				}
			} catch (e) {
				ln(e, O("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function ut() {
			C.value = null, w.value = null, re.value = [], ae.value = !1, ie.value = [], oe.value = [], se.value = null, ce.value = "", Object.assign(k, le()), ue.value = !1, Ee = null, pe.value = [Mp()], me.value = [], he.value = "", ge.value = "", ye.value = !1, be.value = !1, xe.value = "", N.value = null, we.value = !1, Object.assign(P, ke()), Te = null, De.value = !1, Oe.value = [], tt.value = null;
		}
		function dt(e) {
			P.customerId = e.customerId ?? null, P.recipientName = e.recipientName ?? "", P.recipientEmail = e.recipientEmail ?? "", P.recipientAddressAddition = e.recipientAddressAddition ?? "", P.recipientAddress = e.recipientAddress ?? "", P.recipientPostalCode = e.recipientPostalCode ?? "", P.recipientCity = e.recipientCity ?? "", P.recipientCountry = e.recipientCountry ?? "DE", P.recipientVatId = e.recipientVatId ?? "", P.supplierNumber = e.supplierNumber ?? "", P.recipientCustomerNumber = e.recipientCustomerNumber ?? "", P.recipientContactId = e.recipientContactId ?? "", P.recipientContactPerson = e.recipientContactPerson ?? "", P.recipientPhone = e.recipientPhone ?? "", P.sellerContactPerson = e.sellerContactPerson ?? "", P.sellerContactPhone = e.sellerContactPhone ?? "", P.sellerContactEmail = e.sellerContactEmail ?? "", P.performancePeriodStart = e.performancePeriodStart ?? e.performanceDate ?? "", P.performancePeriodEnd = e.performancePeriodEnd ?? "", P.referenceNumber = e.referenceNumber ?? "", P.orderNumber = e.orderNumber ?? "", P.buyerReference = e.buyerReference ?? "", P.contractNumber = e.contractNumber ?? "", P.projectReference = e.projectReference ?? "", we.value = [
				P.referenceNumber,
				P.orderNumber,
				f.value ? "" : P.buyerReference,
				P.contractNumber,
				P.projectReference
			].some((e) => e.trim() !== ""), me.value = [...e.notes ?? []], P.specialTaxCase = e.specialTaxCase ?? "", P.taxExemptionReason = e.taxExemptionReason ?? "", P.greeting = e.greeting ?? "", P.extraText = e.extraText ?? "", P.paymentTermDays = e.paymentTermDays ?? "", P.paymentMethod = e.paymentMethod ?? "transfer", P.mandateId = e.mandateId ?? null, P.roundingAdjustmentCents = e.roundingAdjustmentCents ? (e.roundingAdjustmentCents / 100).toFixed(2) : "", P.discountTerms = e.discountTerms ?? "", P.validUntil = e.validUntil ?? "", P.offerFreeform = e.offerFreeform ?? !1, pe.value = e.items.length > 0 ? e.items.map(Pp) : [Mp()];
		}
		function ft(e = "") {
			Object.assign(k, le(), {
				startDate: e,
				anchorDay: e ? Number(e.slice(-2)) : 1
			});
		}
		function pt() {
			if (L.value || !/^\d{4}-\d{2}-\d{2}$/.test(k.startDate)) return;
			let [e, t, n] = k.startDate.split("-").map(Number), r = new Date(Date.UTC(e, t, 0)).getUTCDate();
			n !== Math.min(k.anchorDay, r) && (k.anchorDay = Math.min(n, r));
		}
		async function mt(e = lt) {
			let t = l.settings;
			m.value && ft(t?.today ?? ""), P.greeting = d.defaultContent(_.value, "opening"), P.extraText = d.defaultContent(_.value, "closing"), P.paymentTermDays = f.value ? "" : t?.defaultPaymentTermDays ?? "";
			let n = null;
			if (m.value && typeof r.query.fromInvoiceId == "string") {
				let t = Number(r.query.fromInvoiceId);
				if (Number.isInteger(t) && t > 0) {
					if (n = await a.get(t), e !== lt) return;
					se.value = t, dt(n);
				}
			}
			if (!n) {
				let n = {
					person: "",
					phone: "",
					email: ""
				};
				try {
					n = await s_();
				} catch {}
				if (e !== lt) return;
				P.sellerContactPerson = n.person || (t?.contactPerson ?? ""), P.sellerContactPhone = n.phone || (t?.contactPhone ?? ""), P.sellerContactEmail = n.email || (t?.contactEmail ?? "");
			}
			Ot();
		}
		async function ht(e, t = lt) {
			let n = null, r;
			if (m.value) {
				n = await s.get(e);
				let [i, a] = await Promise.all([s.preview(e), s.runs(e).catch(() => null)]);
				if (t !== lt) return;
				r = n.template, re.value = i.periods ?? [], ie.value = a ?? [], ae.value = a === null, oe.value = [];
			} else r = await h.value.get(e), vt(r, t);
			t === lt && (w.value = n, C.value = r, se.value = null, n ? (ce.value = n.name, Object.assign(k, u_(n))) : (ce.value = "", Object.assign(k, le())), dt(r), Ot());
		}
		function gt() {
			me.value.push("");
		}
		let G = 0;
		async function vt(e, t) {
			if (!(f.value || e.recurringId == null)) try {
				let n = ++G, r = await s.runs(e.recurringId);
				t === lt && n === G && (tt.value = r.find((t) => t.invoiceId === e.id && t.openFailure !== null) ?? null);
			} catch {}
		}
		async function yt(e) {
			try {
				let t = await s.runs(e);
				e === (w.value?.id ?? null) && (ie.value = t, ae.value = !1);
			} catch {}
		}
		function q(e) {
			me.value.splice(e, 1);
		}
		function bt(e) {
			P.customerId = e.id, P.recipientName = e.name, P.recipientContactId = "", P.recipientEmail = e.email ?? "", P.recipientAddressAddition = e.addressAddition ?? "", P.recipientAddress = e.address ?? "", P.recipientPostalCode = e.postalCode ?? "", P.recipientCity = e.city ?? "", P.recipientCountry = e.country ?? "DE", P.recipientVatId = e.vatId ?? "", P.supplierNumber = e.supplierNumber ?? "", P.recipientCustomerNumber = e.customerNumber ?? "", P.recipientContactPerson = e.contactPerson ?? "", P.recipientPhone = e.phone ?? "", e.defaultPaymentTermDays != null && (P.paymentTermDays = e.defaultPaymentTermDays);
		}
		function xt(e) {
			P.customerId = null, P.recipientName = e.name, P.recipientEmail = e.email, e.phone && (P.recipientPhone = e.phone), P.recipientAddressAddition = "", P.supplierNumber = "", P.recipientCustomerNumber = "", P.recipientAddress = e.address, P.recipientPostalCode = e.postalCode, P.recipientCity = e.city, e.country && (P.recipientCountry = e.country);
		}
		function Ct() {
			let e = P.performancePeriodStart, t = P.performancePeriodEnd, n = e && t ? {
				performanceDate: "",
				performancePeriodStart: e,
				performancePeriodEnd: t
			} : {
				performanceDate: e || t || "",
				performancePeriodStart: "",
				performancePeriodEnd: ""
			}, r = {
				...P,
				...n,
				paymentTermDays: P.paymentTermDays === "" ? null : Number(P.paymentTermDays),
				roundingAdjustmentCents: at.value,
				notes: me.value.map((e) => e.trim()).filter((e) => e !== ""),
				items: pe.value.filter((e) => e.name.trim() !== "").map((e) => ({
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
			return f.value ? (r.validUntil = P.validUntil === "" ? null : P.validUntil, r.offerFreeform = P.offerFreeform, r.paymentTermDays = null, r.discountTerms = null) : (delete r.validUntil, delete r.offerFreeform), r;
		}
		let wt = null;
		function Tt() {
			return Ee === null || k.intervalMonths !== Ee.intervalMonths || k.anchorDay !== Ee.anchorDay || k.startDate !== Ee.startDate;
		}
		function Et() {
			if (!m.value || k.startDate === "") return !1;
			let e = l.settings?.today;
			return !e || k.startDate >= e ? !1 : w.value === null || Tt();
		}
		function Dt() {
			return m.value ? l_(Ct(), ce.value, k, se.value, ue.value) : Ct();
		}
		function Ot(e = JSON.stringify(Dt())) {
			Te = e, Ee = { ...k }, De.value = !0;
		}
		function kt() {
			return !L.value && Te !== null && JSON.stringify(Dt()) !== Te;
		}
		function At(e) {
			return !kt() || (wt = e.fullPath, N.value = "leave", !1);
		}
		function jt(e) {
			N.value = null;
			let t = wt;
			wt = null, e && t !== null && (Te = null, i.push(t));
		}
		Wr(At), Gr(At);
		function Mt(e) {
			kt() && e.preventDefault();
		}
		Ut(() => window.addEventListener("beforeunload", Mt)), Ue(() => {
			window.removeEventListener("beforeunload", Mt), window.clearInterval(qe);
		});
		async function Nt(e = !1) {
			if (I.value) return null;
			if (m.value && !e && Et()) return ue.value = !1, N.value = "catchUp", null;
			he.value = "", A.value = !0;
			try {
				if (m.value) {
					let e = l_(Ct(), ce.value, k, se.value, ue.value), t = w.value === null, n = t ? await s.create(e) : await s.update(w.value.id, e);
					return w.value = n, C.value = n.template, ce.value = n.name, Object.assign(k, u_(n)), re.value = n.preview?.periods ?? [], oe.value = n.unknownPlaceholders ?? [], Oe.value = n.warnings ?? [], se.value = null, yt(n.id), Ot(JSON.stringify(l_(Ct(), n.name, k, null, ue.value))), t && i.replace({
						name: "recurring-detail",
						params: { id: String(n.id) }
					}), n;
				}
				let e = Ct(), t = !C.value, n = C.value ? await h.value.update(C.value.id, e) : await h.value.create(e);
				return C.value = n, Oe.value = n.warnings ?? [], Ot(JSON.stringify(e)), t && i.replace({
					name: te.value,
					params: { id: String(n.id) }
				}), n;
			} catch (e) {
				return ln(e, O("rechnungswerk", "Speichern fehlgeschlagen")), null;
			} finally {
				A.value = !1;
			}
		}
		async function Pt() {
			let e = await Nt();
			e && (xe.value = f.value ? Fg(e.id) : Ju(e.id), be.value = !0);
		}
		function Ft(e) {
			e || (be.value = !1, xe.value = "");
		}
		function It() {
			N.value = "finalize";
		}
		function Lt() {
			N.value = "delete";
		}
		function Rt() {
			N.value = "cancel";
		}
		function zt() {
			N.value = "convert";
		}
		function Bt() {
			N.value = "revise";
		}
		function Vt() {
			N.value = null, ue.value = !1;
		}
		async function Ht() {
			N.value = null, await Nt(!0);
		}
		let Wt = j(() => f.value && C.value?.status === "committed" && !["converted", "superseded"].includes(C.value?.quoteStatus ?? "")), Gt = j(() => f.value && C.value?.status === "committed" && [
			"open",
			"expired",
			"accepted"
		].includes(C.value?.quoteStatus ?? "")), Kt = j(() => f.value && C.value?.status === "committed" && ["open", "expired"].includes(C.value?.quoteStatus ?? ""));
		function qt() {
			C.value && i.push({
				name: "einvoice-check",
				query: { invoice: String(C.value.id) }
			});
		}
		function Jt() {
			C.value && (f.value ? Ig(C.value.id) : Yu(C.value.id));
		}
		function Yt() {
			Uc() && C.value && i.push({
				name: "recurring-new",
				query: { fromInvoiceId: String(C.value.id) }
			});
		}
		async function Xt() {
			N.value = null;
			let e = await Nt();
			if (e) {
				A.value = !0;
				try {
					let t = await h.value.commit(e.id);
					if (vt(t, lt), C.value = t, ge.value = "", f.value) ge.value = O("rechnungswerk", "Angebot festgeschrieben.");
					else {
						let e = t.datevMailSent;
						e === !0 ? ge.value = O("rechnungswerk", "Festgeschrieben. E-Rechnung wurde automatisch an DATEV gesendet.") : e === null && (he.value = O("rechnungswerk", "Rechnung festgeschrieben, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich die Rechnung nachsenden."));
					}
				} catch (e) {
					ln(e, O("rechnungswerk", "Festschreiben fehlgeschlagen"));
				} finally {
					A.value = !1;
				}
			}
		}
		async function Zt() {
			if (C.value) {
				A.value = !0, he.value = "";
				try {
					C.value = await o.accept(C.value.id), ge.value = O("rechnungswerk", "Angebot als angenommen markiert.");
				} catch (e) {
					ln(e, O("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					A.value = !1;
				}
			}
		}
		async function Qt() {
			if (C.value) {
				A.value = !0, he.value = "";
				try {
					C.value = await o.reject(C.value.id), ge.value = O("rechnungswerk", "Angebot als abgelehnt markiert.");
				} catch (e) {
					ln(e, O("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					A.value = !1;
				}
			}
		}
		async function $t() {
			if (N.value = null, C.value) {
				A.value = !0, he.value = "";
				try {
					let e = await o.convert(C.value.id);
					i.push({
						name: "invoice-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					ln(e, O("rechnungswerk", "Übernahme fehlgeschlagen"));
				} finally {
					A.value = !1;
				}
			}
		}
		async function en() {
			if (N.value = null, C.value) {
				A.value = !0, he.value = "";
				try {
					let e = await o.revise(C.value.id);
					i.push({
						name: "quote-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					ln(e, O("rechnungswerk", "Revidieren fehlgeschlagen"));
				} finally {
					A.value = !1;
				}
			}
		}
		async function tn(e) {
			if (C.value) {
				_e.value = !0, he.value = "";
				try {
					let t = f.value ? await Lg(C.value.id, e) : await Xu(C.value.id, e);
					de.value++, G++, tt.value = null, ye.value = !1, ge.value = og(f.value, e.to, t.attachments?.length ?? 0);
				} catch (e) {
					ln(e, O("rechnungswerk", "Versand fehlgeschlagen"));
				} finally {
					_e.value = !1;
				}
			}
		}
		async function nn() {
			if (N.value = null, m.value) {
				if (!w.value) {
					cn();
					return;
				}
				A.value = !0;
				try {
					await s.remove(w.value.id), Te = null, cn();
				} catch (e) {
					ln(e, O("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					A.value = !1;
				}
			} else if (!C.value) cn();
			else {
				A.value = !0;
				try {
					await h.value.remove(C.value.id), Te = null, cn();
				} catch (e) {
					ln(e, O("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					A.value = !1;
				}
			}
		}
		function rn() {
			N.value = "debitReturn";
		}
		async function an(e) {
			if (N.value = null, C.value) {
				A.value = !0;
				try {
					let t = await ag(C.value.id, C.value.number, e);
					await ht(C.value.id), ge.value = t;
				} catch (e) {
					ln(e, O("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					A.value = !1;
				}
			}
		}
		async function on() {
			if (N.value = null, C.value) {
				A.value = !0;
				try {
					let e = await a.cancel(C.value.id), t = e.datevMailSent;
					await ht(e.id), ge.value = "", t === !0 ? ge.value = O("rechnungswerk", "Storniert. Der Stornobeleg wurde automatisch an DATEV gesendet.") : t === null && (he.value = O("rechnungswerk", "Storno erstellt, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich der Stornobeleg nachsenden."));
				} catch (e) {
					ln(e, O("rechnungswerk", "Stornieren fehlgeschlagen"));
				} finally {
					A.value = !1;
				}
			}
		}
		async function sn() {
			if (C.value) {
				ve.value = !0, he.value = "", ge.value = "";
				try {
					let e = await Zu(C.value.id);
					await ht(C.value.id), e.sent ? ge.value = O("rechnungswerk", "Rechnung wurde an DATEV gesendet.") : he.value = O("rechnungswerk", "Der DATEV-Versand ist fehlgeschlagen.");
				} catch (e) {
					ln(e, O("rechnungswerk", "DATEV-Versand fehlgeschlagen"));
				} finally {
					ve.value = !1;
				}
			}
		}
		function cn() {
			i.push({ name: x.value });
		}
		function ln(e, t) {
			he.value = e.message ?? t, console.error("[rechnungswerk] editor:", e);
		}
		return (e, t) => {
			let r = Se("router-link"), i = g("tooltip");
			return X(), U("div", p_, [
				n("div", m_, [R(W(rt), null, {
					default: M(() => [R(W(Be), {
						name: m.value ? W(O)("rechnungswerk", "Serienrechnungen") : f.value ? W(O)("rechnungswerk", "Angebote") : W(O)("rechnungswerk", "Rechnungen"),
						to: { name: x.value }
					}, null, 8, ["name", "to"]), R(W(Be), { name: it.value }, null, 8, ["name"])]),
					_: 1
				}), C.value ? (X(), U("span", h_, [
					n("span", g_, [(X(), z(p(ze(C.value.status)), {
						size: 18,
						class: J(["rw-sicon", `rw-sicon--${C.value.status}`])
					}, null, 8, ["class"])), H(" " + K(He.value), 1)]),
					!f.value && C.value.invoiceType !== "invoice" ? Z((X(), U("span", __, [H(K(We.value), 1)])), [[i, B.value]]) : Y("", !0),
					f.value && C.value.relatedQuoteNumber ? (X(), U("span", v_, K(W(O)("rechnungswerk", "Revision von {number}", { number: C.value.relatedQuoteNumber })), 1)) : Y("", !0),
					C.value.datevStatus && Ge.value ? (X(), U("span", {
						key: 2,
						class: "rw-status-tag",
						title: W(O)("rechnungswerk", "DATEV-Übergabe")
					}, [(X(), z(p(Ve(C.value.datevStatus)), {
						size: 18,
						class: J(["rw-sicon", `rw-sicon--datev-${C.value.datevStatus}`])
					}, null, 8, ["class"])), H(" " + K(Ge.value), 1)], 8, y_)) : Y("", !0)
				])) : Y("", !0)]),
				he.value ? (X(), z(W($), {
					key: 0,
					type: "error",
					text: he.value
				}, null, 8, ["text"])) : Y("", !0),
				ge.value ? (X(), z(W($), {
					key: 1,
					type: "success",
					text: ge.value
				}, null, 8, ["text"])) : Y("", !0),
				L.value && !I.value ? (X(), z(W($), {
					key: 2,
					type: "info",
					text: m.value ? w.value?.status === "ended" ? W(O)("rechnungswerk", "Diese Serie ist beendet und kann nicht mehr geändert werden.") : W(O)("rechnungswerk", "Du hast keine Berechtigung, diese Serie zu ändern.") : f.value ? W(O)("rechnungswerk", "Dieses Angebot ist festgeschrieben und kann nicht mehr geändert werden.") : W(O)("rechnungswerk", "Diese Rechnung ist festgeschrieben und kann nicht mehr geändert werden.")
				}, null, 8, ["text"])) : Y("", !0),
				I.value ? (X(), z(W($), {
					key: 3,
					type: "info",
					text: W(O)("rechnungswerk", "Serienrechnungen sind Teil von WerkPlus. Der geplante Lauf ist pausiert.")
				}, {
					actions: M(() => [R(Xh)]),
					_: 1
				}, 8, ["text"])) : Y("", !0),
				!f.value && C.value?.documentBackfilled ? (X(), z(W($), {
					key: 4,
					type: "info",
					text: W(O)("rechnungswerk", "Dieser Beleg wurde nicht beim Festschreiben abgelegt, sondern später aus dem Datensatz erzeugt. Beträge, Positionen und Steuerausweis stimmen; Firmendaten und Layout entsprechen dem heutigen Stand, nicht dem von damals.")
				}, null, 8, ["text"])) : Y("", !0),
				!m.value && C.value?.recurringId != null ? (X(), z(W($), {
					key: 5,
					type: "info"
				}, {
					default: M(() => [H(K(W(O)("rechnungswerk", "Diese Rechnung wurde aus einer Serie erzeugt.")) + " ", 1), R(r, {
						class: "rw-doc-link",
						to: {
							name: "recurring-detail",
							params: { id: String(C.value.recurringId) }
						}
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Serie öffnen")), 1)]),
						_: 1
					}, 8, ["to"])]),
					_: 1
				})) : Y("", !0),
				tt.value ? (X(), z(W($), {
					key: 6,
					type: "warning",
					"data-test": "automation-failure",
					text: nt.value
				}, null, 8, ["text"])) : Y("", !0),
				m.value ? (X(), U("section", U_, [
					n("h3", null, K(W(O)("rechnungswerk", "Zeitplan")), 1),
					n("div", W_, [n("label", G_, [n("span", null, K(W(O)("rechnungswerk", "Name der Serie")), 1), Z(n("input", {
						"onUpdate:modelValue": t[8] ||= (e) => ce.value = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						"data-test": "recurring-name",
						readonly: L.value
					}, null, 8, K_), [[D, ce.value]])])]),
					n("div", q_, [
						n("label", J_, [n("span", null, K(W(O)("rechnungswerk", "Intervall")), 1), Z(n("select", {
							"onUpdate:modelValue": t[9] ||= (e) => k.intervalMonths = e,
							class: "rw-input",
							"data-test": "recurring-interval",
							disabled: L.value || Fe.value
						}, [
							n("option", X_, K(W(O)("rechnungswerk", "monatlich")), 1),
							n("option", Z_, K(W(O)("rechnungswerk", "vierteljährlich")), 1),
							n("option", Q_, K(W(O)("rechnungswerk", "halbjährlich")), 1),
							n("option", $_, K(W(O)("rechnungswerk", "jährlich")), 1)
						], 8, Y_), [[
							S,
							k.intervalMonths,
							void 0,
							{ number: !0 }
						]])]),
						n("label", e1, [n("span", null, K(W(O)("rechnungswerk", "Termin am Tag des Monats")), 1), Z(n("input", {
							"onUpdate:modelValue": t[10] ||= (e) => k.anchorDay = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "31",
							step: "1",
							"data-test": "recurring-anchor",
							readonly: L.value,
							disabled: Fe.value
						}, null, 8, t1), [[
							D,
							k.anchorDay,
							void 0,
							{ number: !0 }
						]])]),
						n("label", n1, [n("span", null, K(W(O)("rechnungswerk", "Erster Termin")), 1), Z(n("input", {
							"onUpdate:modelValue": t[11] ||= (e) => k.startDate = e,
							class: "rw-input",
							type: "date",
							"data-test": "recurring-start",
							readonly: L.value,
							disabled: Fe.value,
							onChange: pt
						}, null, 40, r1), [[D, k.startDate]])])
					]),
					n("div", i1, [
						n("label", a1, [n("span", null, K(W(O)("rechnungswerk", "Abrechnung")), 1), Z(n("select", {
							"onUpdate:modelValue": t[12] ||= (e) => k.billingMode = e,
							class: "rw-input",
							"data-test": "recurring-billing",
							disabled: L.value
						}, [n("option", s1, K(W(O)("rechnungswerk", "im Voraus")), 1), n("option", c1, K(W(O)("rechnungswerk", "im Nachhinein")), 1)], 8, o1), [[S, k.billingMode]])]),
						n("label", l1, [n("span", null, K(W(O)("rechnungswerk", "Leistungszeitraum")), 1), Z(n("select", {
							"onUpdate:modelValue": t[13] ||= (e) => k.periodType = e,
							class: "rw-input",
							"data-test": "recurring-period-type",
							disabled: L.value
						}, [n("option", d1, K(W(O)("rechnungswerk", "volle Kalendermonate")), 1), n("option", f1, K(W(O)("rechnungswerk", "von Termin zu Termin")), 1)], 8, u1), [[S, k.periodType]])]),
						n("label", p1, [n("span", null, K(W(O)("rechnungswerk", "Ende der Serie")), 1), Z(n("select", {
							"onUpdate:modelValue": t[14] ||= (e) => k.endType = e,
							class: "rw-input",
							"data-test": "recurring-end-type",
							disabled: L.value
						}, [
							n("option", h1, K(W(O)("rechnungswerk", "nicht beendet")), 1),
							n("option", g1, K(W(O)("rechnungswerk", "nach Anzahl")), 1),
							n("option", _1, K(W(O)("rechnungswerk", "zu einem Datum")), 1)
						], 8, m1), [[S, k.endType]])])
					]),
					k.endType === "count" ? (X(), U("div", v1, [n("label", y1, [n("span", null, K(W(O)("rechnungswerk", "Anzahl der Rechnungen")), 1), Z(n("input", {
						"onUpdate:modelValue": t[15] ||= (e) => k.endCount = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1",
						readonly: L.value
					}, null, 8, b1), [[
						D,
						k.endCount,
						void 0,
						{ number: !0 }
					]])])])) : Y("", !0),
					k.endType === "date" ? (X(), U("div", x1, [n("label", S1, [n("span", null, K(W(O)("rechnungswerk", "Enddatum")), 1), Z(n("input", {
						"onUpdate:modelValue": t[16] ||= (e) => k.endDate = e,
						class: "rw-input",
						type: "date",
						readonly: L.value
					}, null, 8, C1), [[D, k.endDate]])])])) : Y("", !0),
					n("p", w1, K(W(O)("rechnungswerk", "Platzhalter in Anrede, Positionen und Schlusstext: {placeholders}. Sie werden je Termin durch den Leistungszeitraum ersetzt.", { placeholders: "{leistungsmonat}, {quartal}, {jahr}, {zeitraum_von}, {zeitraum_bis}" })), 1),
					oe.value.length > 0 ? (X(), z(W($), {
						key: 2,
						type: "warning",
						text: W(O)("rechnungswerk", "Unbekannte Platzhalter in der Vorlage: {names}. Prüfe bitte die Vorlage der Serie; sie werden nicht ersetzt.", { names: oe.value.join(", ") })
					}, null, 8, ["text"])) : Y("", !0),
					re.value.length > 0 ? (X(), U("div", T1, [n("span", null, K(W(O)("rechnungswerk", "Nächste drei Termine")) + ":", 1), n("ol", null, [(X(!0), U(F, null, u(re.value, (e) => (X(), U("li", { key: e.date }, K(W(O)("rechnungswerk", "{date}: Leistungszeitraum {start} bis {end}", {
						date: W(d_)(e.date),
						start: W(d_)(e.start),
						end: W(d_)(e.end)
					})), 1))), 128))])])) : w.value ? Y("", !0) : (X(), U("p", E1, K(W(O)("rechnungswerk", "Die nächsten drei Termine werden nach dem Speichern gezeigt.")), 1))
				])) : (X(), U("section", b_, [
					n("h3", null, K(f.value ? W(O)("rechnungswerk", "Angebotsdaten") : W(O)("rechnungswerk", "Rechnungsdaten")), 1),
					n("div", x_, [
						n("label", S_, [n("span", null, K(f.value ? W(O)("rechnungswerk", "Angebotsnummer") : W(O)("rechnungswerk", "Rechnungsnummer")), 1), n("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: C.value?.number ?? W(O)("rechnungswerk", "(wird vergeben)")
						}, null, 8, C_)]),
						n("label", w_, [n("span", null, K(f.value ? W(O)("rechnungswerk", "Geplanter Leistungszeitraum (optional)") : W(O)("rechnungswerk", "Leistungsdatum /-zeitraum")), 1), Z(n("input", {
							"onUpdate:modelValue": t[0] ||= (e) => P.performancePeriodStart = e,
							class: "rw-input",
							type: "date",
							readonly: L.value
						}, null, 8, T_), [[D, P.performancePeriodStart]])]),
						n("label", E_, [n("span", null, K(W(O)("rechnungswerk", "bis (optional)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[1] ||= (e) => P.performancePeriodEnd = e,
							class: "rw-input",
							type: "date",
							readonly: L.value
						}, null, 8, D_), [[D, P.performancePeriodEnd]])])
					]),
					n("p", O_, K(f.value ? W(O)("rechnungswerk", "Optional: geplanter Termin oder Zeitraum der Leistung. Nur das erste Feld → Datum, beide Felder → Zeitraum. Für ein Angebot nicht verpflichtend.") : W(O)("rechnungswerk", "Pflichtangabe nach § 14 UStG: Nur das erste Feld ausfüllen → Leistungsdatum. Beide Felder → Leistungszeitraum.")), 1),
					n("details", {
						class: "more",
						open: we.value,
						onToggle: t[7] ||= (e) => we.value = e.target.open
					}, [
						n("summary", null, K(f.value ? W(O)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt)") : W(O)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt, Leitweg-ID)")), 1),
						n("div", A_, [
							n("label", j_, [n("span", null, K(W(O)("rechnungswerk", "Referenznummer")), 1), Z(n("input", {
								"onUpdate:modelValue": t[2] ||= (e) => P.referenceNumber = e,
								class: "rw-input",
								type: "text",
								readonly: L.value
							}, null, 8, M_), [[D, P.referenceNumber]])]),
							n("label", N_, [n("span", null, K(W(O)("rechnungswerk", "Bestellnummer")), 1), Z(n("input", {
								"onUpdate:modelValue": t[3] ||= (e) => P.orderNumber = e,
								class: "rw-input",
								type: "text",
								readonly: L.value
							}, null, 8, P_), [[D, P.orderNumber]])]),
							f.value ? (X(), U("span", L_)) : (X(), U("label", F_, [n("span", null, K(W(O)("rechnungswerk", "Käuferreferenz / Leitweg-ID (BT-10)")), 1), Z(n("input", {
								"onUpdate:modelValue": t[4] ||= (e) => P.buyerReference = e,
								class: "rw-input",
								type: "text",
								readonly: L.value,
								placeholder: W(O)("rechnungswerk", "nur für öffentliche Auftraggeber")
							}, null, 8, I_), [[D, P.buyerReference]])]))
						]),
						n("div", R_, [
							n("label", z_, [n("span", null, K(W(O)("rechnungswerk", "Vertragsnummer (BT-12)")), 1), Z(n("input", {
								"onUpdate:modelValue": t[5] ||= (e) => P.contractNumber = e,
								class: "rw-input",
								type: "text",
								readonly: L.value
							}, null, 8, B_), [[D, P.contractNumber]])]),
							n("label", V_, [n("span", null, K(W(O)("rechnungswerk", "Objekt-/Projektkennung (BT-18)")), 1), Z(n("input", {
								"onUpdate:modelValue": t[6] ||= (e) => P.projectReference = e,
								class: "rw-input",
								type: "text",
								readonly: L.value
							}, null, 8, H_), [[D, P.projectReference]])]),
							t[62] ||= n("span", {
								class: "rw-field",
								"aria-hidden": "true"
							}, null, -1)
						])
					], 40, k_)
				])),
				m.value ? (X(), U("section", D1, [n("h3", null, K(W(O)("rechnungswerk", "Festschreiben und Versand")), 1), R(Dh, {
					mode: k.mode,
					"onUpdate:mode": t[17] ||= (e) => k.mode = e,
					mailSubject: k.mailSubject,
					"onUpdate:mailSubject": t[18] ||= (e) => k.mailSubject = e,
					mailBody: k.mailBody,
					"onUpdate:mailBody": t[19] ||= (e) => k.mailBody = e,
					defaultSubject: W(nh),
					defaultBody: Qe(P.greeting, P.extraText),
					recipientEmail: P.recipientEmail,
					datev: Xe.value,
					readonly: L.value
				}, null, 8, [
					"mode",
					"mailSubject",
					"mailBody",
					"defaultSubject",
					"defaultBody",
					"recipientEmail",
					"datev",
					"readonly"
				])])) : Y("", !0),
				m.value && w.value ? (X(), U("section", O1, [n("h3", null, K(W(O)("rechnungswerk", "Erzeugte Rechnungen")), 1), ae.value ? (X(), z(W($), {
					key: 0,
					type: "warning",
					text: W(O)("rechnungswerk", "Die erzeugten Rechnungen konnten nicht geladen werden.")
				}, null, 8, ["text"])) : ie.value.length === 0 ? (X(), U("p", k1, K(W(O)("rechnungswerk", "Für diese Serie wurde noch keine Rechnung erzeugt.")), 1)) : (X(), U("div", A1, [n("table", j1, [n("thead", null, [n("tr", null, [
					n("th", null, K(W(O)("rechnungswerk", "Termin")), 1),
					n("th", null, K(W(O)("rechnungswerk", "Status")), 1),
					n("th", null, K(W(O)("rechnungswerk", "Rechnung")), 1),
					n("th", M1, K(W(O)("rechnungswerk", "Betrag")), 1),
					t[63] ||= n("th", null, null, -1)
				])]), n("tbody", null, [(X(!0), U(F, null, u(ie.value, (e) => (X(), U("tr", { key: e.id }, [
					n("td", null, K(W(d_)(e.runDate)), 1),
					n("td", N1, K(et(e)), 1),
					n("td", null, [e.invoice ? (X(), z(r, {
						key: 0,
						class: "rw-doc-link",
						to: {
							name: "invoice-detail",
							params: { id: String(e.invoice.id) }
						}
					}, {
						default: M(() => [H(K(e.invoice.number ?? W(O)("rechnungswerk", "Entwurf")), 1)]),
						_: 2
					}, 1032, ["to"])) : (X(), U("span", P1, K(W(O)("rechnungswerk", "gelöscht")), 1))]),
					n("td", F1, K(e.invoice ? W(Dd)(e.invoice.totalCents) : "—"), 1),
					n("td", null, K(e.catchUp ? W(O)("rechnungswerk", "nachgeholt") : e.status === "sent" ? W(O)("rechnungswerk", "an den Kunden gesendet") : ""), 1)
				]))), 128))])])]))])) : Y("", !0),
				n("section", I1, [
					n("h3", null, K(W(O)("rechnungswerk", "Empfänger")), 1),
					L.value ? Y("", !0) : (X(), U("div", L1, [n("label", R1, [
						n("span", null, K(W(O)("rechnungswerk", "Kunde übernehmen")), 1),
						R(Cp, { onSelect: bt }),
						n("span", z1, K(W(O)("rechnungswerk", "Kunde auswählen, um die Empfängerdaten automatisch zu übernehmen.")), 1)
					])])),
					n("div", B1, [n("label", V1, [n("span", null, K(W(O)("rechnungswerk", "Name")), 1), L.value ? (X(), U("input", {
						key: 1,
						class: "rw-input",
						type: "text",
						readonly: "",
						value: P.recipientName
					}, null, 8, H1)) : (X(), z(op, {
						key: 0,
						modelValue: P.recipientName,
						"onUpdate:modelValue": t[20] ||= (e) => P.recipientName = e,
						onSelect: xt
					}, null, 8, ["modelValue"]))]), n("label", U1, [n("span", null, K(W(O)("rechnungswerk", "E-Mail")), 1), Z(n("input", {
						"onUpdate:modelValue": t[21] ||= (e) => P.recipientEmail = e,
						class: "rw-input",
						type: "email",
						readonly: L.value
					}, null, 8, W1), [[D, P.recipientEmail]])])]),
					n("div", G1, [n("label", K1, [
						n("span", null, K(W(O)("rechnungswerk", "Adresszusatz")), 1),
						Z(n("input", {
							"onUpdate:modelValue": t[22] ||= (e) => P.recipientAddressAddition = e,
							class: "rw-input",
							type: "text",
							readonly: L.value
						}, null, 8, q1), [[D, P.recipientAddressAddition]]),
						n("span", J1, K(W(O)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					])]),
					n("div", Y1, [
						n("label", X1, [n("span", null, K(W(O)("rechnungswerk", "Straße")), 1), Z(n("input", {
							"onUpdate:modelValue": t[23] ||= (e) => P.recipientAddress = e,
							class: "rw-input",
							type: "text",
							readonly: L.value
						}, null, 8, Z1), [[D, P.recipientAddress]])]),
						n("label", Q1, [n("span", null, K(W(O)("rechnungswerk", "PLZ")), 1), Z(n("input", {
							"onUpdate:modelValue": t[24] ||= (e) => P.recipientPostalCode = e,
							class: "rw-input",
							type: "text",
							readonly: L.value
						}, null, 8, $1), [[D, P.recipientPostalCode]])]),
						n("label", e0, [n("span", null, K(W(O)("rechnungswerk", "Ort")), 1), Z(n("input", {
							"onUpdate:modelValue": t[25] ||= (e) => P.recipientCity = e,
							class: "rw-input",
							type: "text",
							readonly: L.value
						}, null, 8, t0), [[D, P.recipientCity]])]),
						n("label", n0, [n("span", null, K(W(O)("rechnungswerk", "Land")), 1), R(fp, {
							modelValue: P.recipientCountry,
							"onUpdate:modelValue": t[26] ||= (e) => P.recipientCountry = e,
							disabled: L.value
						}, null, 8, ["modelValue", "disabled"])])
					]),
					n("div", r0, [
						n("label", i0, [n("span", null, K(W(O)("rechnungswerk", "USt-IdNr. (optional)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[27] ||= (e) => P.recipientVatId = e,
							class: "rw-input",
							type: "text",
							readonly: L.value
						}, null, 8, a0), [[D, P.recipientVatId]])]),
						n("label", o0, [n("span", null, K(W(O)("rechnungswerk", "Ansprechpartner (optional)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[28] ||= (e) => P.recipientContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: L.value
						}, null, 8, s0), [[D, P.recipientContactPerson]])]),
						n("label", c0, [n("span", null, K(W(O)("rechnungswerk", "Telefon (optional)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[29] ||= (e) => P.recipientPhone = e,
							class: "rw-input",
							type: "text",
							readonly: L.value
						}, null, 8, l0), [[D, P.recipientPhone]])])
					]),
					n("div", u0, [n("label", d0, [n("span", null, K(W(O)("rechnungswerk", "Kundennummer (optional)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[30] ||= (e) => P.recipientCustomerNumber = e,
						class: "rw-input",
						type: "text",
						readonly: L.value
					}, null, 8, f0), [[D, P.recipientCustomerNumber]])]), n("label", p0, [n("span", null, K(W(O)("rechnungswerk", "Lieferantennummer (optional)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[31] ||= (e) => P.supplierNumber = e,
						class: "rw-input",
						type: "text",
						readonly: L.value
					}, null, 8, m0), [[D, P.supplierNumber]])])])
				]),
				n("section", h0, [
					n("h3", null, K(f.value ? W(O)("rechnungswerk", "Ansprechpartner (für dieses Angebot)") : W(O)("rechnungswerk", "Ansprechpartner (für diese Rechnung)")), 1),
					n("div", g0, [
						n("label", _0, [n("span", null, K(W(O)("rechnungswerk", "Name")), 1), Z(n("input", {
							"onUpdate:modelValue": t[32] ||= (e) => P.sellerContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: L.value
						}, null, 8, v0), [[D, P.sellerContactPerson]])]),
						n("label", y0, [n("span", null, K(W(O)("rechnungswerk", "Telefon")), 1), Z(n("input", {
							"onUpdate:modelValue": t[33] ||= (e) => P.sellerContactPhone = e,
							class: "rw-input",
							type: "text",
							readonly: L.value
						}, null, 8, b0), [[D, P.sellerContactPhone]])]),
						n("label", x0, [n("span", null, K(W(O)("rechnungswerk", "E-Mail")), 1), Z(n("input", {
							"onUpdate:modelValue": t[34] ||= (e) => P.sellerContactEmail = e,
							class: "rw-input",
							type: "email",
							readonly: L.value
						}, null, 8, S0), [[D, P.sellerContactEmail]])])
					]),
					n("p", C0, K(f.value ? W(O)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für dieses Angebot änderbar; leer lassen → Firmenkontakt.") : W(O)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für diese Rechnung änderbar; leer lassen → Firmenkontakt.")), 1)
				]),
				n("section", w0, [n("div", T0, [n("h3", null, K(W(O)("rechnungswerk", "Anrede & Einleitung")), 1), !L.value && v.value.length > 0 ? (X(), z(W(fe), {
					key: 0,
					forceMenu: "",
					menuName: W(O)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: M(() => [R(yo, { size: 18 })]),
					default: M(() => [(X(!0), U(F, null, u(v.value, (e) => (X(), z(W(ne), {
						key: e.id,
						onClick: (t) => ee(e)
					}, {
						default: M(() => [H(K(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : Y("", !0)]), n("label", E0, [n("span", null, K(W(O)("rechnungswerk", "Anrede & Einleitung")), 1), Z(n("textarea", {
					"onUpdate:modelValue": t[35] ||= (e) => P.greeting = e,
					class: "rw-input",
					rows: "3",
					readonly: L.value,
					placeholder: W(O)("rechnungswerk", "Anrede und Einleitung – Vorgabe aus den Textbausteinen")
				}, null, 8, D0), [[D, P.greeting]])])]),
				n("section", O0, [n("h3", null, K(W(O)("rechnungswerk", "Positionen")), 1), R(fm, {
					items: pe.value,
					"onUpdate:items": t[36] ||= (e) => pe.value = e,
					products: W(c).products,
					readonly: L.value,
					smallBusiness: W(l).settings?.smallBusiness ?? !1,
					specialTaxCase: P.specialTaxCase,
					defaultTaxRateBp: W(l).settings?.defaultTaxRateBp ?? 1900
				}, null, 8, [
					"items",
					"products",
					"readonly",
					"smallBusiness",
					"specialTaxCase",
					"defaultTaxRateBp"
				])]),
				n("section", k0, [n("h3", null, K(W(O)("rechnungswerk", "Steuer & Summen")), 1), n("div", A0, [n("div", j0, [
					n("div", M0, [n("label", N0, [n("span", null, K(W(O)("rechnungswerk", "Steuerfall")), 1), Z(n("select", {
						"onUpdate:modelValue": t[37] ||= (e) => P.specialTaxCase = e,
						class: "rw-input",
						disabled: L.value
					}, [
						n("option", F0, K(W(O)("rechnungswerk", "Regelbesteuerung")), 1),
						n("option", I0, K(W(O)("rechnungswerk", "Reverse Charge (§ 13b – Steuerschuldnerschaft des Leistungsempfängers)")), 1),
						n("option", L0, K(W(O)("rechnungswerk", "Innergemeinschaftliche Lieferung (steuerfrei)")), 1),
						n("option", R0, K(W(O)("rechnungswerk", "Ausfuhrlieferung Drittland (steuerfrei)")), 1),
						n("option", z0, K(W(O)("rechnungswerk", "Steuerfrei im Inland (z. B. § 4 UStG)")), 1)
					], 8, P0), [[S, P.specialTaxCase]])])]),
					P.specialTaxCase === "exempt_domestic" ? (X(), U("div", B0, [n("label", V0, [n("span", null, K(W(O)("rechnungswerk", "Befreiungsgrund")), 1), Z(n("input", {
						"onUpdate:modelValue": t[38] ||= (e) => P.taxExemptionReason = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						disabled: L.value
					}, null, 8, H0), [[D, P.taxExemptionReason]])])])) : Y("", !0),
					P.specialTaxCase === "" ? Y("", !0) : (X(), z(W($), {
						key: 1,
						type: "info",
						text: W(O)("rechnungswerk", "Für diesen Steuerfall wird keine Umsatzsteuer berechnet (0 %). Ein entsprechender Hinweis erscheint auf der Rechnung.")
					}, null, 8, ["text"])),
					n("div", U0, [n("label", W0, [n("span", null, K(W(O)("rechnungswerk", "Rundungsausgleich")), 1), Z(n("input", {
						"onUpdate:modelValue": t[39] ||= (e) => P.roundingAdjustmentCents = e,
						class: "rw-input",
						type: "number",
						step: "0.01",
						readonly: L.value,
						placeholder: W(O)("rechnungswerk", "z. B. 0,01 für einen festen Endbetrag")
					}, null, 8, G0), [[D, P.roundingAdjustmentCents]])])]),
					ot.value ? (X(), z(W($), {
						key: 2,
						type: "error",
						text: W(O)("rechnungswerk", "Der Rundungsausgleich muss zwischen -0,99 € und 0,99 € liegen.")
					}, null, 8, ["text"])) : Y("", !0)
				]), n("div", K0, [n("div", q0, [
					n("div", J0, [n("span", null, K(W(O)("rechnungswerk", "Zwischensumme (netto)")), 1), n("strong", null, K(W(Dd)(st.value.subtotalCents)), 1)]),
					(X(!0), U(F, null, u(st.value.taxBreakdown, (e) => (X(), U("div", {
						key: e.rateBp,
						class: "rw-kpi-row rw-kpi-row--muted"
					}, [n("span", null, K(W(O)("rechnungswerk", "USt {rate}", { rate: W(Od)(e.rateBp) })) + " (" + K(W(Dd)(e.netCents)) + ")", 1), n("span", null, K(W(Dd)(e.taxCents)), 1)]))), 128)),
					st.value.roundingAdjustmentCents === 0 ? Y("", !0) : (X(), U("div", Y0, [n("span", null, K(W(O)("rechnungswerk", "Gesamtbetrag")), 1), n("strong", null, K(W(Dd)(st.value.subtotalCents + ct.value)), 1)])),
					st.value.roundingAdjustmentCents === 0 ? Y("", !0) : (X(), U("div", X0, [n("span", null, K(W(O)("rechnungswerk", "Rundungsausgleich")), 1), n("span", null, K(W(Dd)(st.value.roundingAdjustmentCents)), 1)])),
					n("div", Z0, [n("span", null, K(st.value.roundingAdjustmentCents === 0 ? W(O)("rechnungswerk", "Gesamt (brutto)") : W(O)("rechnungswerk", "Zahlbetrag")), 1), n("strong", null, K(W(Dd)(st.value.totalCents)), 1)])
				])])])]),
				f.value ? (X(), U("section", ov, [
					n("h3", null, K(W(O)("rechnungswerk", "Gültigkeit")), 1),
					n("div", sv, [n("label", cv, [n("span", null, K(W(O)("rechnungswerk", "Gültig bis")), 1), Z(n("input", {
						"onUpdate:modelValue": t[46] ||= (e) => P.validUntil = e,
						class: "rw-input",
						type: "date",
						readonly: L.value
					}, null, 8, lv), [[D, P.validUntil]])]), n("label", uv, [n("span", dv, [Z(n("input", {
						"onUpdate:modelValue": t[47] ||= (e) => P.offerFreeform = e,
						type: "checkbox",
						disabled: L.value
					}, null, 8, fv), [[Ae, P.offerFreeform]]), H(" " + K(W(O)("rechnungswerk", "Freibleibendes Angebot (unverbindlich)")), 1)])])]),
					n("p", pv, K(W(O)("rechnungswerk", "„Gültig bis“ setzt eine klare Annahmefrist (§ 148 BGB). „Freibleibend“ (§ 145 BGB) kennzeichnet das Angebot als unverbindlich – ein entsprechender Hinweis erscheint auf dem PDF.")), 1)
				])) : (X(), U("section", Q0, [
					n("h3", null, K(W(O)("rechnungswerk", "Zahlungsbedingungen")), 1),
					De.value ? (X(), z(Kh, {
						key: 0,
						method: P.paymentMethod,
						"onUpdate:method": t[40] ||= (e) => P.paymentMethod = e,
						mandateId: P.mandateId,
						"onUpdate:mandateId": t[41] ||= (e) => P.mandateId = e,
						paymentTermDays: P.paymentTermDays,
						"onUpdate:paymentTermDays": t[42] ||= (e) => P.paymentTermDays = e,
						discountTerms: P.discountTerms,
						"onUpdate:discountTerms": t[43] ||= (e) => P.discountTerms = e,
						customerId: P.customerId,
						prenoticeDays: W(l).settings?.sepaPrenoticeDays ?? 14,
						readonly: L.value,
						directDebit: C.value?.directDebit ?? null,
						canRecordReturn: W(Ce).info?.canEdit === !0,
						onRecordReturn: rn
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
					])) : Y("", !0),
					n("div", $0, [
						n("label", ev, [n("span", null, K(W(O)("rechnungswerk", "Zahlungsziel (Tage)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[44] ||= (e) => P.paymentTermDays = e,
							class: "rw-input",
							type: "number",
							min: "0",
							step: "1",
							readonly: L.value
						}, null, 8, tv), [[D, P.paymentTermDays]])]),
						n("label", nv, [n("span", null, K(W(O)("rechnungswerk", "Fällig am")), 1), n("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: Ne.value || "—"
						}, null, 8, rv)]),
						P.paymentMethod === "sepa_dd" ? Y("", !0) : (X(), U("label", iv, [n("span", null, K(W(O)("rechnungswerk", "Skonto")), 1), Z(n("input", {
							"onUpdate:modelValue": t[45] ||= (e) => P.discountTerms = e,
							class: "rw-input",
							type: "text",
							readonly: L.value,
							placeholder: W(O)("rechnungswerk", "z. B. 2 % bei Zahlung bis\xA0…")
						}, null, 8, av), [[D, P.discountTerms]])]))
					]),
					Ie.value ? (X(), z(W($), {
						key: 1,
						type: "warning",
						text: W(O)("rechnungswerk", "Das Zahlungsziel ist kürzer als die Vorabankündigungsfrist von {days} Tagen. So lässt sich die Lastschrift-Rechnung nicht festschreiben.", { days: W(l).settings?.sepaPrenoticeDays ?? 14 })
					}, null, 8, ["text"])) : Y("", !0)
				])),
				n("section", mv, [n("div", hv, [n("h3", null, K(W(O)("rechnungswerk", "Schlusstext")), 1), !L.value && y.value.length > 0 ? (X(), z(W(fe), {
					key: 0,
					forceMenu: "",
					menuName: W(O)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: M(() => [R(yo, { size: 18 })]),
					default: M(() => [(X(!0), U(F, null, u(y.value, (e) => (X(), z(W(ne), {
						key: e.id,
						onClick: (t) => b(e)
					}, {
						default: M(() => [H(K(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : Y("", !0)]), n("label", gv, [n("span", null, K(W(O)("rechnungswerk", "Schlusstext / Anmerkungen")), 1), Z(n("textarea", {
					"onUpdate:modelValue": t[48] ||= (e) => P.extraText = e,
					class: "rw-input",
					rows: "3",
					readonly: L.value,
					placeholder: W(O)("rechnungswerk", "Schlusstext – Vorgabe aus den Textbausteinen")
				}, null, 8, _v), [[D, P.extraText]])])]),
				!L.value || me.value.length > 0 ? (X(), U("section", vv, [
					n("h3", null, K(f.value ? W(O)("rechnungswerk", "Notizen / Hinweise auf dem Angebot") : W(O)("rechnungswerk", "Notizen / Hinweise auf der Rechnung")), 1),
					(X(!0), U(F, null, u(me.value, (e, t) => (X(), U("div", {
						key: t,
						class: "rw-note-row"
					}, [Z(n("input", {
						"onUpdate:modelValue": (e) => me.value[t] = e,
						class: "rw-input",
						type: "text",
						readonly: L.value,
						"aria-label": W(O)("rechnungswerk", "Notiz {index}", { index: t + 1 })
					}, null, 8, yv), [[D, me.value[t]]]), L.value ? Y("", !0) : (X(), z(W(V), {
						key: 0,
						variant: "tertiary",
						"aria-label": W(O)("rechnungswerk", "Notiz entfernen"),
						onClick: (e) => q(t)
					}, {
						icon: M(() => [R(Sf, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"]))]))), 128)),
					L.value ? Y("", !0) : (X(), z(W(V), {
						key: 0,
						variant: "tertiary",
						onClick: gt
					}, {
						icon: M(() => [R(vl, { size: 20 })]),
						default: M(() => [H(" " + K(W(O)("rechnungswerk", "Notiz hinzufügen")), 1)]),
						_: 1
					})),
					n("p", bv, K(f.value ? W(O)("rechnungswerk", "Erscheint als Freitext auf dem Angebot – kein strukturiertes Datenfeld.") : W(O)("rechnungswerk", "Erscheint als Freitext auf der Rechnung und in der E-Rechnung (Notiz, BT-22) – kein strukturiertes Datenfeld.")), 1)
				])) : Y("", !0),
				n("section", xv, [n("h3", null, K(W(O)("rechnungswerk", "Anhänge für den Kundenversand")), 1), m.value && w.value ? (X(), U(F, { key: 0 }, [n("p", Sv, K(W(O)("rechnungswerk", "Diese Anhänge übernimmt jede Rechnung, die die Serie ab jetzt erzeugt.")), 1), R(Qm, {
					kind: "recurring",
					documentId: w.value.id,
					readonly: L.value
				}, null, 8, ["documentId", "readonly"])], 64)) : !m.value && C.value ? (X(), z(Qm, {
					key: 1,
					kind: f.value ? "quote" : "invoice",
					documentId: C.value.id
				}, null, 8, ["kind", "documentId"])) : (X(), U("p", Cv, K(W(O)("rechnungswerk", "Anhänge lassen sich nach dem ersten Speichern hinzufügen.")), 1))]),
				C.value && (!m.value || w.value) ? (X(), U("section", wv, [n("h3", null, K(W(O)("rechnungswerk", "Verlauf")), 1), R(Cg, {
					documentId: m.value && w.value ? w.value.id : C.value.id,
					documentType: m.value ? "recurring" : C.value.invoiceType,
					refreshKey: de.value
				}, null, 8, [
					"documentId",
					"documentType",
					"refreshKey"
				])])) : Y("", !0),
				n("div", Tv, [m.value ? (X(), U(F, { key: 0 }, [L.value ? Y("", !0) : (X(), z(W(V), {
					key: 0,
					disabled: A.value,
					onClick: t[49] ||= (e) => Nt()
				}, {
					default: M(() => [H(K(W(O)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])), w.value && Pe.value ? (X(), z(W(V), {
					key: 1,
					variant: "error",
					disabled: A.value,
					onClick: Lt
				}, {
					default: M(() => [H(K(W(O)("rechnungswerk", "Löschen")), 1)]),
					_: 1
				}, 8, ["disabled"])) : Y("", !0)], 64)) : L.value ? C.value ? (X(), U(F, { key: 2 }, [
					Pe.value && W(Uc)() && !f.value && C.value.invoiceType === "invoice" && C.value.status === "committed" ? (X(), z(W(V), {
						key: 0,
						onClick: Yt
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Als Serie anlegen")), 1)]),
						_: 1
					})) : Y("", !0),
					R(W(V), { onClick: Jt }, {
						icon: M(() => [R(wl, { size: 20 })]),
						default: M(() => [H(" " + K(W(O)("rechnungswerk", "PDF herunterladen")), 1)]),
						_: 1
					}),
					R(W(V), {
						variant: f.value ? "secondary" : "primary",
						disabled: _e.value,
						onClick: t[51] ||= (e) => ye.value = !0
					}, {
						icon: M(() => [R(Of, { size: 20 })]),
						default: M(() => [H(" " + K(W(O)("rechnungswerk", "An Kunde senden")), 1)]),
						_: 1
					}, 8, ["variant", "disabled"]),
					f.value ? Y("", !0) : (X(), z(W(V), {
						key: 1,
						onClick: qt
					}, {
						icon: M(() => [R(Lo, { size: 20 })]),
						default: M(() => [H(" " + K(W(O)("rechnungswerk", "E-Rechnung prüfen")), 1)]),
						_: 1
					})),
					Je.value ? (X(), z(W(V), {
						key: 2,
						disabled: ve.value,
						onClick: sn
					}, {
						icon: M(() => [R(Pf, { size: 20 })]),
						default: M(() => [H(" " + K(W(O)("rechnungswerk", "An DATEV senden")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0),
					C.value.invoiceType === "invoice" && C.value.status === "committed" ? (X(), z(W(V), {
						key: 3,
						variant: "error",
						disabled: A.value,
						onClick: Rt
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Stornieren")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0),
					f.value ? (X(), U(F, { key: 4 }, [
						Kt.value ? (X(), z(W(V), {
							key: 0,
							disabled: A.value,
							onClick: Zt
						}, {
							icon: M(() => [R(Au, { size: 20 })]),
							default: M(() => [H(" " + K(W(O)("rechnungswerk", "Annehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0),
						Kt.value ? (X(), z(W(V), {
							key: 1,
							disabled: A.value,
							onClick: Qt
						}, {
							icon: M(() => [R(Iu, { size: 20 })]),
							default: M(() => [H(" " + K(W(O)("rechnungswerk", "Ablehnen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0),
						Wt.value ? (X(), z(W(V), {
							key: 2,
							disabled: A.value,
							onClick: Bt
						}, {
							icon: M(() => [R(Qf, { size: 20 })]),
							default: M(() => [H(" " + K(W(O)("rechnungswerk", "Revidieren")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0),
						Gt.value ? (X(), z(W(V), {
							key: 3,
							variant: "primary",
							disabled: A.value,
							onClick: zt
						}, {
							icon: M(() => [R(Kf, { size: 20 })]),
							default: M(() => [H(" " + K(W(O)("rechnungswerk", "In Rechnung übernehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0)
					], 64)) : Y("", !0)
				], 64)) : Y("", !0) : (X(), U(F, { key: 1 }, [
					R(W(V), {
						disabled: A.value,
						onClick: t[50] ||= (e) => Nt()
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Speichern")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					R(W(V), {
						disabled: A.value,
						onClick: Pt
					}, {
						icon: M(() => [R(Bf, { size: 20 })]),
						default: M(() => [H(" " + K(W(O)("rechnungswerk", "Vorschau")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					R(W(V), {
						variant: "primary",
						disabled: A.value,
						onClick: It
					}, {
						icon: M(() => [R(ss, { size: 20 })]),
						default: M(() => [H(" " + K(W(O)("rechnungswerk", "Festschreiben")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					C.value ? (X(), z(W(V), {
						key: 0,
						variant: "error",
						disabled: A.value,
						onClick: Lt
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0)
				], 64))]),
				R(hm, {
					open: N.value === "finalize",
					name: f.value ? W(O)("rechnungswerk", "Angebot festschreiben") : W(O)("rechnungswerk", "Rechnung festschreiben"),
					message: Ze.value,
					confirmLabel: W(O)("rechnungswerk", "Festschreiben"),
					onClose: t[52] ||= (e) => N.value = null,
					onConfirm: Xt
				}, {
					default: M(() => [Ye.value ? (X(), z(W($), {
						key: 0,
						type: "warning",
						heading: W(O)("rechnungswerk", "Hinweis zur E-Rechnung"),
						text: W(O)("rechnungswerk", "Es ist weder eine USt-IdNr. noch eine Registernummer hinterlegt. Die Rechnung ist steuerlich in Ordnung, Prüfprogramme beim Empfänger melden aber einen Fehler und können sie zurückweisen.")
					}, null, 8, ["heading", "text"])) : Y("", !0)]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				R(hm, {
					open: N.value === "delete",
					name: m.value ? W(O)("rechnungswerk", "Serie löschen") : f.value ? W(O)("rechnungswerk", "Angebot löschen") : W(O)("rechnungswerk", "Entwurf löschen"),
					message: m.value ? W(O)("rechnungswerk", "Nur eine Serie ohne bereits erzeugte Läufe kann gelöscht werden.") : f.value ? W(O)("rechnungswerk", "Diesen Angebots-Entwurf wirklich löschen?") : W(O)("rechnungswerk", "Diesen Entwurf wirklich löschen?"),
					confirmLabel: W(O)("rechnungswerk", "Löschen"),
					destructive: "",
					onClose: t[53] ||= (e) => N.value = null,
					onConfirm: nn
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				R(hm, {
					open: N.value === "cancel",
					name: W(O)("rechnungswerk", "Rechnung stornieren"),
					message: W(O)("rechnungswerk", "Es wird ein Stornobeleg erstellt und diese Rechnung als storniert markiert. Fortfahren?"),
					confirmLabel: W(O)("rechnungswerk", "Stornorechnung erstellen"),
					destructive: "",
					onClose: t[54] ||= (e) => N.value = null,
					onConfirm: on
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				R(Jh, {
					open: N.value === "debitReturn",
					number: C.value?.number ?? null,
					sequenceType: null,
					onClose: t[55] ||= (e) => N.value = null,
					onConfirm: an
				}, null, 8, ["open", "number"]),
				R(hm, {
					open: N.value === "convert",
					name: W(O)("rechnungswerk", "In Rechnung übernehmen"),
					message: W(O)("rechnungswerk", "Aus diesem Angebot wird ein neuer Rechnungs-Entwurf mit denselben Positionen erstellt. Das Angebot wird als „übernommen“ markiert. Fortfahren?"),
					confirmLabel: W(O)("rechnungswerk", "Rechnung erstellen"),
					onClose: t[56] ||= (e) => N.value = null,
					onConfirm: $t
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				R(hm, {
					open: N.value === "revise",
					name: W(O)("rechnungswerk", "Angebot revidieren"),
					message: W(O)("rechnungswerk", "Es wird eine überarbeitbare Kopie als neue Angebots-Revision erstellt. Beim Festschreiben erhält sie eine Revisionsnummer (z. B. AN-…-1) und dieses Angebot wird als „revidiert“ markiert. Fortfahren?"),
					confirmLabel: W(O)("rechnungswerk", "Revision erstellen"),
					onClose: t[57] ||= (e) => N.value = null,
					onConfirm: en
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				R(hm, {
					open: N.value === "catchUp",
					name: W(O)("rechnungswerk", "Verpasste Termine nachholen"),
					message: W(O)("rechnungswerk", "Der erste Termin liegt in der Vergangenheit. Standardmäßig wird der nächste künftige Termin verwendet. Verpasste Termine als Entwürfe nachholen?"),
					confirmLabel: W(O)("rechnungswerk", "Speichern"),
					onClose: Vt,
					onConfirm: Ht
				}, {
					default: M(() => [n("label", Ev, [Z(n("input", {
						"onUpdate:modelValue": t[58] ||= (e) => ue.value = e,
						type: "checkbox",
						"data-test": "recurring-catch-up"
					}, null, 512), [[Ae, ue.value]]), H(" " + K(W(O)("rechnungswerk", "Verpasste Termine als Entwürfe nachholen")), 1)])]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				R(hm, {
					open: N.value === "leave",
					name: W(O)("rechnungswerk", "Ungespeicherte Änderungen"),
					message: W(O)("rechnungswerk", "Deine Änderungen sind noch nicht gespeichert. Wenn du die Seite verlässt, gehen sie verloren."),
					cancelLabel: W(O)("rechnungswerk", "Weiter bearbeiten"),
					confirmLabel: W(O)("rechnungswerk", "Verwerfen"),
					destructive: "",
					onClose: t[59] ||= (e) => jt(!1),
					onConfirm: t[60] ||= (e) => jt(!0)
				}, null, 8, [
					"open",
					"name",
					"message",
					"cancelLabel",
					"confirmLabel"
				]),
				m.value ? Y("", !0) : (X(), z(fh, {
					key: 15,
					open: ye.value,
					invoice: C.value,
					defaultBody: $e.value,
					saving: _e.value,
					kind: f.value ? "quote" : "invoice",
					onClose: t[61] ||= (e) => ye.value = !1,
					onSend: tn
				}, null, 8, [
					"open",
					"invoice",
					"defaultBody",
					"saving",
					"kind"
				])),
				m.value ? Y("", !0) : (X(), z(W(_t), {
					key: 16,
					open: be.value,
					name: W(O)("rechnungswerk", "Vorschau (Entwurf)"),
					size: "large",
					"onUpdate:open": Ft
				}, {
					default: M(() => [xe.value ? (X(), U("iframe", {
						key: 0,
						src: xe.value,
						class: "preview-frame",
						title: W(O)("rechnungswerk", "Vorschau (Entwurf)")
					}, null, 8, Dv)) : Y("", !0)]),
					_: 1
				}, 8, ["open", "name"]))
			]);
		};
	}
}), [["__scopeId", "data-v-ec893048"]]), kv = { class: "rw-view" }, Av = { class: "rw-view__head" }, jv = { key: 2 }, Mv = { class: "rw-filterbar" }, Nv = ["onClick"], Pv = { class: "rw-chip__n" }, Fv = { class: "rw-table-wrap" }, Iv = { class: "rw-table" }, Lv = { class: "num" }, Rv = ["onClick"], zv = { class: "rw-status-cell" }, Bv = { class: "rw-qstatus-text" }, Vv = { class: "rw-nowrap" }, Hv = { class: "num" }, Uv = { class: "rw-col-actions" }, Wv = { class: "rw-actions" }, Gv = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "QuotesView",
	setup(e) {
		let t = ti(), r = Rg(), i = E(""), a = [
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
		], o = E("all"), s = (e) => e.quoteStatus === "open" || e.quoteStatus === "expired", c = j(() => {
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
			draft: Il,
			open: eu,
			expired: fu,
			accepted: Jl,
			rejected: Hl,
			converted: Kf,
			superseded: Qf
		}, m = (e) => e ? f[e] ?? Il : Il, h = (e) => e ? O("rechnungswerk", sd[e] ?? e) : "";
		function g(e) {
			return e ? (e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e)).toLocaleDateString() : "—";
		}
		Ut(() => {
			r.fetchAll().catch((e) => {
				i.value = e.message ?? O("rechnungswerk", "Laden fehlgeschlagen");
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
			Ig(e);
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
				i.value = e.message ?? O("rechnungswerk", "Übernahme fehlgeschlagen");
			}
		}
		return (e, t) => (X(), U("div", kv, [
			n("div", Av, [n("h2", null, K(W(O)("rechnungswerk", "Angebote")), 1), R(W(V), {
				variant: "primary",
				onClick: _
			}, {
				icon: M(() => [R(vl, { size: 20 })]),
				default: M(() => [H(" " + K(W(O)("rechnungswerk", "Neues Angebot")), 1)]),
				_: 1
			})]),
			i.value ? (X(), z(W($), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : Y("", !0),
			!W(r).loading && W(r).quotes.length === 0 ? (X(), z(W(ve), {
				key: 1,
				name: W(O)("rechnungswerk", "Noch keine Angebote"),
				description: W(O)("rechnungswerk", "Lege dein erstes Angebot an.")
			}, {
				icon: M(() => [R(eo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : W(r).quotes.length > 0 ? (X(), U("div", jv, [n("div", Mv, [(X(), U(F, null, u(a, (e) => n("button", {
				key: e.key,
				class: J(["rw-chip", { "rw-chip--active": o.value === e.key }]),
				onClick: (t) => o.value = e.key
			}, [H(K(W(O)("rechnungswerk", e.label)) + " ", 1), n("span", Pv, K(c.value[e.key]), 1)], 10, Nv)), 64))]), n("div", Fv, [n("table", Iv, [n("thead", null, [n("tr", null, [
				n("th", null, K(W(O)("rechnungswerk", "Status")), 1),
				n("th", null, K(W(O)("rechnungswerk", "Nummer")), 1),
				n("th", null, K(W(O)("rechnungswerk", "Empfänger")), 1),
				n("th", null, K(W(O)("rechnungswerk", "Datum")), 1),
				n("th", null, K(W(O)("rechnungswerk", "Gültig bis")), 1),
				n("th", Lv, K(W(O)("rechnungswerk", "Brutto")), 1),
				t[0] ||= n("th", { class: "rw-col-actions" }, null, -1)
			])]), n("tbody", null, [(X(!0), U(F, null, u(l.value, (e) => (X(), U("tr", {
				key: e.id,
				class: J(["rw-row-clickable", { "rw-row--overdue": e.quoteStatus === "expired" }]),
				onClick: (t) => v(e.id)
			}, [
				n("td", null, [n("span", zv, [(X(), z(p(m(e.quoteStatus)), {
					size: 20,
					class: J(["rw-sicon", `rw-qsicon--${e.quoteStatus}`]),
					title: h(e.quoteStatus)
				}, null, 8, ["class", "title"])), n("span", Bv, K(h(e.quoteStatus)), 1)])]),
				n("td", Vv, K(e.number ?? W(O)("rechnungswerk", "(Entwurf)")), 1),
				n("td", null, K(e.recipientName ?? "—"), 1),
				n("td", null, K(g(e.issueDate ?? e.createdAt)), 1),
				n("td", null, [n("span", { class: J({ "rw-amt-overdue": e.quoteStatus === "expired" }) }, K(g(e.validUntil)), 3)]),
				n("td", Hv, K(W(Dd)(e.totalCents)), 1),
				n("td", Uv, [n("div", Wv, [d(e) ? (X(), z(W(V), {
					key: 0,
					variant: "tertiary",
					"aria-label": W(O)("rechnungswerk", "In Rechnung übernehmen"),
					title: W(O)("rechnungswerk", "In Rechnung übernehmen"),
					onClick: I((t) => ee(e.id), ["stop"])
				}, {
					icon: M(() => [R(Kf, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])) : Y("", !0), e.status === "draft" ? Y("", !0) : (X(), z(W(V), {
					key: 1,
					variant: "tertiary",
					"aria-label": W(O)("rechnungswerk", "PDF herunterladen"),
					title: W(O)("rechnungswerk", "PDF herunterladen"),
					onClick: I((t) => y(e.id), ["stop"])
				}, {
					icon: M(() => [R(wl, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				]))])])
			], 10, Rv))), 128))])])])])) : Y("", !0)
		]));
	}
}), [["__scopeId", "data-v-c26e3d67"]]), Kv = {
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
}, qv = ["aria-hidden", "aria-label"], Jv = [
	"fill",
	"width",
	"height"
], Yv = { key: 0 };
function Xv(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-left-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Yv, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" }, null, -1)], 8, Jv))], 16, qv);
}
var Zv = /*#__PURE__*/ Q(Kv, [["render", Xv]]), Qv = {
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
}, $v = ["aria-hidden", "aria-label"], ey = [
	"fill",
	"width",
	"height"
], ty = { key: 0 };
function ny(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", ty, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" }, null, -1)], 8, ey))], 16, $v);
}
var ry = /*#__PURE__*/ Q(Qv, [["render", ny]]), iy = {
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
}, ay = ["aria-hidden", "aria-label"], oy = [
	"fill",
	"width",
	"height"
], sy = { key: 0 };
function cy(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-delimited-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", sy, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2M15 16L13 20H10L12 16H9V11H15V16M13 9V3.5L18.5 9H13Z" }, null, -1)], 8, oy))], 16, ay);
}
var ly = /*#__PURE__*/ Q(iy, [["render", cy]]), uy = {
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
}, dy = ["aria-hidden", "aria-label"], fy = [
	"fill",
	"width",
	"height"
], py = { key: 0 };
function my(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-pdf-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", py, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z" }, null, -1)], 8, fy))], 16, dy);
}
var hy = /*#__PURE__*/ Q(uy, [["render", my]]), gy = (e) => "?" + new URLSearchParams({
	from: e.from,
	to: e.to,
	basis: e.basis
}).toString(), _y = (e) => ic("/reports" + gy(e)), vy = (e, t) => {
	let n = document.createElement("a");
	n.href = nc(`/reports/${e}`) + gy(t), n.download = "", n.rel = "noopener", n.style.display = "none", document.body.appendChild(n), n.click(), n.remove();
};
// src/utils/reportPeriod.ts
function yy(e) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${String(e.getFullYear()).padStart(4, "0")}-${t}-${n}`;
}
function by(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r, 12);
}
function xy(e, t) {
	let n = t.getFullYear(), r = t.getMonth();
	switch (e) {
		case "year": return {
			from: yy(new Date(n, 0, 1, 12)),
			to: yy(new Date(n, 11, 31, 12))
		};
		case "quarter": {
			let e = r - r % 3;
			return {
				from: yy(new Date(n, e, 1, 12)),
				to: yy(new Date(n, e + 3, 0, 12))
			};
		}
		case "month": return {
			from: yy(new Date(n, r, 1, 12)),
			to: yy(new Date(n, r + 1, 0, 12))
		};
		case "week": {
			let e = (t.getDay() + 6) % 7, i = new Date(n, r, t.getDate() - e, 12), a = new Date(i.getFullYear(), i.getMonth(), i.getDate() + 6, 12);
			return {
				from: yy(i),
				to: yy(a)
			};
		}
	}
}
function Sy(e, t, n) {
	let r = by(t.from);
	switch (e) {
		case "year": return xy(e, new Date(r.getFullYear() + n, 0, 1, 12));
		case "quarter": return xy(e, new Date(r.getFullYear(), r.getMonth() + 3 * n, 1, 12));
		case "month": return xy(e, new Date(r.getFullYear(), r.getMonth() + n, 1, 12));
		case "week": return xy(e, new Date(r.getFullYear(), r.getMonth(), r.getDate() + 7 * n, 12));
	}
}
function Cy(e) {
	let t = new Date(e.getFullYear(), e.getMonth(), e.getDate() + 3 - (e.getDay() + 6) % 7, 12), n = t.getFullYear(), r = new Date(n, 0, 1, 12), i = Math.round((t.getTime() - r.getTime()) / 864e5);
	return {
		week: Math.floor(i / 7) + 1,
		year: n
	};
}
function wy(e) {
	return Math.floor(e.getMonth() / 3) + 1;
}
// src/views/ReportsView.vue?vue&type=script&setup=true&lang.ts
var Ty = { class: "rw-view" }, Ey = { class: "rw-view__head" }, Dy = { class: "rw-toolbar" }, Oy = ["aria-label"], ky = ["aria-pressed", "onClick"], Ay = ["aria-label"], jy = ["aria-pressed", "onClick"], My = {
	key: 0,
	class: "rw-toolbar__nav"
}, Ny = ["aria-label"], Py = ["aria-label"], Fy = {
	key: 1,
	class: "rw-toolbar__nav"
}, Iy = {
	class: "rw-period",
	"aria-live": "polite"
}, Ly = { class: "rw-period__label" }, Ry = { class: "rw-hint" }, zy = { class: "rw-hint" }, By = ["aria-busy"], Vy = { class: "rw-kpi" }, Hy = { class: "rw-kpi__lab" }, Uy = { class: "rw-kpi__num" }, Wy = { class: "rw-kpi" }, Gy = { class: "rw-kpi__lab" }, Ky = { class: "rw-kpi__num" }, qy = { class: "rw-kpi" }, Jy = { class: "rw-kpi__lab" }, Yy = { class: "rw-kpi__num" }, Xy = { class: "rw-kpi" }, Zy = { class: "rw-kpi__lab" }, Qy = { class: "rw-kpi__num" }, $y = ["aria-busy"], e2 = { class: "rw-section" }, t2 = { class: "rw-table-wrap" }, n2 = { class: "rw-table" }, r2 = { class: "num" }, i2 = { class: "num" }, a2 = { class: "num" }, o2 = { class: "num" }, s2 = { class: "num" }, c2 = { class: "num" }, l2 = { class: "rw-report-sum" }, u2 = { class: "num" }, d2 = { class: "num" }, f2 = { class: "num" }, p2 = {
	key: 0,
	class: "rw-section"
}, m2 = { class: "rw-table-wrap" }, h2 = { class: "rw-table" }, g2 = { class: "num" }, _2 = { class: "num" }, v2 = { class: "num" }, y2 = { class: "num" }, b2 = { class: "num" }, x2 = { class: "num" }, S2 = { class: "num" }, C2 = { class: "num" }, w2 = { class: "rw-section" }, T2 = { class: "rw-table-wrap" }, E2 = { class: "rw-table" }, D2 = { class: "num" }, O2 = { class: "num" }, k2 = { class: "num" }, A2 = ["onClick"], j2 = {
	key: 0,
	class: "rw-pill"
}, M2 = {
	key: 1,
	class: "rw-pill"
}, N2 = {
	key: 0,
	class: "rw-subline"
}, P2 = { class: "num" }, F2 = { class: "num" }, I2 = { class: "num" }, L2 = /* @__PURE__ */ G({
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
		}], i = ti(), a = _d(), o = E(/* @__PURE__ */ new Date()), s = E("year"), c = E("issue"), l = E(xy("year", o.value)), d = E(l.value.from), p = E(l.value.to), m = E(null), h = E(!1), g = E(""), _ = j(() => s.value === "custom" ? !d.value || !p.value || d.value > p.value ? null : {
			from: d.value,
			to: p.value,
			basis: c.value
		} : {
			...l.value,
			basis: c.value
		}), v = j(() => s.value === "custom" && !!d.value && !!p.value && d.value > p.value), y = j(() => _.value !== null && !!m.value && m.value.rows.length > 0);
		function ee(e) {
			e === "custom" ? s.value !== "custom" && (d.value = l.value.from, p.value = l.value.to) : l.value = xy(e, o.value), s.value = e;
		}
		function b(e) {
			s.value !== "custom" && (l.value = Sy(s.value, l.value, e));
		}
		let x = j(() => s.value === "custom" || l.value.from === xy(s.value, o.value).from), S = (e) => by(e).toLocaleDateString();
		function te(e) {
			return by(`${e}-01`).toLocaleDateString(void 0, {
				month: "long",
				year: "numeric"
			});
		}
		let C = j(() => {
			let e = by(l.value.from);
			switch (s.value) {
				case "year": return String(e.getFullYear());
				case "quarter": return O("rechnungswerk", "{quarter}. Quartal {year}", {
					quarter: String(wy(e)),
					year: String(e.getFullYear())
				});
				case "month": return te(l.value.from.slice(0, 7));
				case "week": {
					let { week: t, year: n } = Cy(e);
					return O("rechnungswerk", "KW {week}/{year}", {
						week: String(t),
						year: String(n)
					});
				}
				default: return "";
			}
		}), w = j(() => `${S(l.value.from)} – ${S(l.value.to)}`), re = j(() => c.value === "payment" ? O("rechnungswerk", "Was im Zeitraum bezahlt wurde (Ist-Versteuerung, EÜR).") : O("rechnungswerk", "Was im Zeitraum in Rechnung gestellt wurde, Stornos abgezogen.")), ie = j(() => c.value === "payment" ? O("rechnungswerk", "In diesem Zeitraum ist keine Rechnung als bezahlt markiert.") : O("rechnungswerk", "In diesem Zeitraum wurde keine Rechnung festgeschrieben.")), ae = 0;
		async function oe() {
			let e = _.value;
			if (e === null) return;
			let t = ++ae;
			h.value = !0, g.value = "";
			try {
				let n = await _y(e);
				t === ae && (m.value = n);
			} catch (e) {
				t === ae && (m.value = null, g.value = e.message ?? O("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				t === ae && (h.value = !1);
			}
		}
		Ut(async () => {
			try {
				await a.fetch();
			} catch {}
			let e = a.settings?.today;
			e && (o.value = by(e), s.value !== "custom" && (l.value = xy(s.value, o.value))), T(_, oe), await oe();
		});
		function se(e) {
			_.value !== null && vy(e, _.value);
		}
		function ce(e) {
			i.push({
				name: "invoice-detail",
				params: { id: String(e) }
			});
		}
		return (e, i) => (X(), U("div", Ty, [
			n("div", Ey, [n("h2", null, K(W(O)("rechnungswerk", "Auswertung")), 1), R(W(fe), {
				menuName: W(O)("rechnungswerk", "Exportieren"),
				disabled: !y.value
			}, {
				icon: M(() => [R(wl, { size: 20 })]),
				default: M(() => [R(W(ne), {
					closeAfterClick: !0,
					onClick: i[0] ||= (e) => se("csv")
				}, {
					icon: M(() => [R(ly, { size: 20 })]),
					default: M(() => [H(" " + K(W(O)("rechnungswerk", "Als CSV")), 1)]),
					_: 1
				}), R(W(ne), {
					closeAfterClick: !0,
					onClick: i[1] ||= (e) => se("pdf")
				}, {
					icon: M(() => [R(hy, { size: 20 })]),
					default: M(() => [H(" " + K(W(O)("rechnungswerk", "Als PDF")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, ["menuName", "disabled"])]),
			n("div", Dy, [
				n("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": W(O)("rechnungswerk", "Zeitraum")
				}, [(X(), U(F, null, u(t, (e) => n("button", {
					key: e.key,
					type: "button",
					class: J(["rw-seg__btn", { active: s.value === e.key }]),
					"aria-pressed": s.value === e.key,
					onClick: (t) => ee(e.key)
				}, K(W(O)("rechnungswerk", e.label)), 11, ky)), 64))], 8, Oy),
				n("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": W(O)("rechnungswerk", "Grundlage")
				}, [(X(), U(F, null, u(r, (e) => n("button", {
					key: e.key,
					type: "button",
					class: J(["rw-seg__btn", { active: c.value === e.key }]),
					"aria-pressed": c.value === e.key,
					onClick: (t) => c.value = e.key
				}, K(W(O)("rechnungswerk", e.label)), 11, jy)), 64))], 8, Ay),
				s.value === "custom" ? (X(), U("div", My, [
					Z(n("input", {
						"onUpdate:modelValue": i[2] ||= (e) => d.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": W(O)("rechnungswerk", "Von")
					}, null, 8, Ny), [[D, d.value]]),
					i[7] ||= n("span", null, "–", -1),
					Z(n("input", {
						"onUpdate:modelValue": i[3] ||= (e) => p.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": W(O)("rechnungswerk", "Bis")
					}, null, 8, Py), [[D, p.value]])
				])) : (X(), U("div", Fy, [
					R(W(V), {
						variant: "tertiary",
						"aria-label": W(O)("rechnungswerk", "Vorheriger Zeitraum"),
						title: W(O)("rechnungswerk", "Vorheriger Zeitraum"),
						onClick: i[4] ||= (e) => b(-1)
					}, {
						icon: M(() => [R(Zv, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					n("div", Iy, [n("span", Ly, K(C.value), 1), n("span", Ry, K(w.value), 1)]),
					R(W(V), {
						variant: "tertiary",
						"aria-label": W(O)("rechnungswerk", "Nächster Zeitraum"),
						title: W(O)("rechnungswerk", "Nächster Zeitraum"),
						onClick: i[5] ||= (e) => b(1)
					}, {
						icon: M(() => [R(ry, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					x.value ? Y("", !0) : (X(), z(W(V), {
						key: 0,
						variant: "tertiary",
						onClick: i[6] ||= (e) => ee(s.value)
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Heute")), 1)]),
						_: 1
					}))
				]))
			]),
			n("p", zy, K(re.value), 1),
			c.value === "payment" ? (X(), z(W($), {
				key: 0,
				type: "info",
				text: W(O)("rechnungswerk", "Hier zählen nur Rechnungen, die als bezahlt markiert sind. Ohne gepflegtes Zahldatum fehlt eine Rechnung in dieser Ansicht.")
			}, null, 8, ["text"])) : Y("", !0),
			v.value ? (X(), z(W($), {
				key: 1,
				type: "warning",
				text: W(O)("rechnungswerk", "Der Beginn des Zeitraums liegt nach seinem Ende.")
			}, null, 8, ["text"])) : Y("", !0),
			g.value ? (X(), z(W($), {
				key: 2,
				type: "error",
				text: g.value
			}, null, 8, ["text"])) : Y("", !0),
			h.value && !m.value ? (X(), z(W(f), {
				key: 3,
				size: 44,
				class: "rw-report-loading"
			})) : Y("", !0),
			m.value ? (X(), U(F, { key: 4 }, [n("div", {
				class: J(["rw-kpis", { "rw-report--stale": h.value || v.value }]),
				"aria-busy": h.value
			}, [
				n("div", Vy, [n("div", Hy, K(W(O)("rechnungswerk", "Netto")), 1), n("div", Uy, K(W(Dd)(m.value.totals.netCents)), 1)]),
				n("div", Wy, [n("div", Gy, K(W(O)("rechnungswerk", "USt")), 1), n("div", Ky, K(W(Dd)(m.value.totals.taxCents)), 1)]),
				n("div", qy, [n("div", Jy, K(W(O)("rechnungswerk", "Brutto")), 1), n("div", Yy, K(W(Dd)(m.value.totals.grossCents)), 1)]),
				n("div", Xy, [n("div", Zy, K(W(O)("rechnungswerk", "Belege")), 1), n("div", Qy, K(m.value.totals.count), 1)])
			], 10, By), m.value.rows.length === 0 ? (X(), z(W(ve), {
				key: 0,
				name: W(O)("rechnungswerk", "Keine Belege im Zeitraum."),
				description: ie.value
			}, {
				icon: M(() => [R(jo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : (X(), U("div", {
				key: 1,
				class: J({ "rw-report--stale": h.value || v.value }),
				"aria-busy": h.value
			}, [
				n("section", e2, [n("h3", null, K(W(O)("rechnungswerk", "Nach Steuersatz")), 1), n("div", t2, [n("table", n2, [n("thead", null, [n("tr", null, [
					n("th", null, K(W(O)("rechnungswerk", "Steuerfall")), 1),
					n("th", r2, K(W(O)("rechnungswerk", "Netto")), 1),
					n("th", i2, K(W(O)("rechnungswerk", "USt")), 1),
					n("th", a2, K(W(O)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(X(!0), U(F, null, u(m.value.taxGroups, (e) => (X(), U("tr", { key: `${e.category}:${e.rateBp}` }, [
					n("td", null, K(e.label), 1),
					n("td", o2, K(W(Dd)(e.netCents)), 1),
					n("td", s2, K(W(Dd)(e.taxCents)), 1),
					n("td", c2, K(W(Dd)(e.netCents + e.taxCents)), 1)
				]))), 128)), n("tr", l2, [
					n("td", null, K(W(O)("rechnungswerk", "Summe")), 1),
					n("td", u2, K(W(Dd)(m.value.totals.netCents)), 1),
					n("td", d2, K(W(Dd)(m.value.totals.taxCents)), 1),
					n("td", f2, K(W(Dd)(m.value.totals.grossCents)), 1)
				])])])])]),
				m.value.months.length > 1 ? (X(), U("section", p2, [n("h3", null, K(W(O)("rechnungswerk", "Nach Monat")), 1), n("div", m2, [n("table", h2, [n("thead", null, [n("tr", null, [
					n("th", null, K(W(O)("rechnungswerk", "Monat")), 1),
					n("th", g2, K(W(O)("rechnungswerk", "Belege")), 1),
					n("th", _2, K(W(O)("rechnungswerk", "Netto")), 1),
					n("th", v2, K(W(O)("rechnungswerk", "USt")), 1),
					n("th", y2, K(W(O)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(X(!0), U(F, null, u(m.value.months, (e) => (X(), U("tr", { key: e.month }, [
					n("td", null, K(te(e.month)), 1),
					n("td", b2, K(e.count), 1),
					n("td", x2, K(W(Dd)(e.netCents)), 1),
					n("td", S2, K(W(Dd)(e.taxCents)), 1),
					n("td", C2, K(W(Dd)(e.grossCents)), 1)
				]))), 128))])])])])) : Y("", !0),
				n("section", w2, [n("h3", null, K(W(O)("rechnungswerk", "Belege")), 1), n("div", T2, [n("table", E2, [n("thead", null, [n("tr", null, [
					n("th", null, K(c.value === "payment" ? W(O)("rechnungswerk", "Zahldatum") : W(O)("rechnungswerk", "Rechnungsdatum")), 1),
					n("th", null, K(W(O)("rechnungswerk", "Nummer")), 1),
					n("th", null, K(W(O)("rechnungswerk", "Empfänger")), 1),
					n("th", D2, K(W(O)("rechnungswerk", "Netto")), 1),
					n("th", O2, K(W(O)("rechnungswerk", "USt")), 1),
					n("th", k2, K(W(O)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(X(!0), U(F, null, u(m.value.rows, (e) => (X(), U("tr", {
					key: e.id,
					class: "rw-row-clickable",
					onClick: (t) => ce(e.id)
				}, [
					n("td", null, K(S(e.date)), 1),
					n("td", null, [H(K(e.number) + " ", 1), e.invoiceType === "cancellation" ? (X(), U("span", j2, K(W(O)("rechnungswerk", "Storno")), 1)) : e.status === "cancelled" ? (X(), U("span", M2, K(W(O)("rechnungswerk", "Storniert")), 1)) : Y("", !0)]),
					n("td", null, [H(K(e.recipientName ?? "—") + " ", 1), e.taxLabel ? (X(), U("div", N2, K(e.taxLabel), 1)) : Y("", !0)]),
					n("td", P2, K(W(Dd)(e.netCents)), 1),
					n("td", F2, K(W(Dd)(e.taxCents)), 1),
					n("td", I2, K(W(Dd)(e.grossCents)), 1)
				], 8, A2))), 128))])])])])
			], 10, $y))], 64)) : Y("", !0)
		]));
	}
}), R2 = { class: "product-modal" }, z2 = { class: "field" }, B2 = { class: "field" }, V2 = { class: "field-row" }, H2 = { class: "field" }, U2 = ["value"], W2 = { class: "field" }, G2 = { class: "field" }, K2 = ["value"], q2 = { class: "field" }, J2 = ["placeholder"], Y2 = { class: "hint" }, X2 = { class: "actions" }, Z2 = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "ProductEditModal",
	props: {
		open: { type: Boolean },
		product: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = _d(), i = e, a = t, o = E(null), s = St({
			name: "",
			description: "",
			defaultUnitCode: "C62",
			defaultUnitLabel: "",
			defaultTaxRateBp: 1900
		}), c = E("0,00");
		function l() {
			xd(c.value) !== null && (c.value = wd(Td(c.value)));
		}
		let d = j(() => i.product ? O("rechnungswerk", "Produkt bearbeiten") : O("rechnungswerk", "Produkt anlegen")), f = j(() => s.name.trim() !== "");
		T(() => i.open, (e) => {
			if (!e) return;
			let t = i.product;
			s.name = t?.name ?? "", s.description = t?.description ?? "", s.defaultUnitCode = t?.defaultUnitCode ?? "C62", s.defaultUnitLabel = t?.defaultUnitLabel ?? "", s.defaultTaxRateBp = t?.defaultTaxRateBp ?? 1900, c.value = wd(t?.defaultPriceE4 ?? 0), pt(() => o.value?.focus());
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
		return (t, i) => e.open ? (X(), z(W(Ht), {
			key: 0,
			name: d.value,
			onKeydown: i[7] ||= ie((e) => W(pc)(e, () => t.$emit("close")), ["esc"]),
			onClose: i[8] ||= (e) => t.$emit("close")
		}, {
			default: M(() => [n("div", R2, [
				n("h2", null, K(d.value), 1),
				n("label", z2, [n("span", null, K(W(O)("rechnungswerk", "Name")) + " *", 1), Z(n("input", {
					ref_key: "nameInput",
					ref: o,
					"onUpdate:modelValue": i[0] ||= (e) => s.name = e,
					class: "input",
					type: "text"
				}, null, 512), [[D, s.name]])]),
				n("label", B2, [n("span", null, K(W(O)("rechnungswerk", "Beschreibung")), 1), Z(n("textarea", {
					"onUpdate:modelValue": i[1] ||= (e) => s.description = e,
					class: "input",
					rows: "2"
				}, null, 512), [[D, s.description]])]),
				n("div", V2, [
					n("label", H2, [n("span", null, K(W(O)("rechnungswerk", "Einheit")), 1), Z(n("select", {
						"onUpdate:modelValue": i[2] ||= (e) => s.defaultUnitCode = e,
						class: "input"
					}, [(X(!0), U(F, null, u(W($u), (e) => (X(), U("option", {
						key: e,
						value: e
					}, K(W(O)("rechnungswerk", W(ed)[e])), 9, U2))), 128))], 512), [[S, s.defaultUnitCode]])]),
					n("label", W2, [n("span", null, K(W(O)("rechnungswerk", "Standard-Preis (€)")), 1), Z(n("input", {
						"onUpdate:modelValue": i[3] ||= (e) => c.value = e,
						class: "input",
						type: "text",
						inputmode: "decimal",
						onBlur: l
					}, null, 544), [[D, c.value]])]),
					n("label", G2, [n("span", null, K(W(O)("rechnungswerk", "USt-Satz")), 1), Z(n("select", {
						"onUpdate:modelValue": i[4] ||= (e) => s.defaultTaxRateBp = e,
						class: "input"
					}, [(X(!0), U(F, null, u(W(r).rateOptions(s.defaultTaxRateBp), (e) => (X(), U("option", {
						key: e.rateBp,
						value: e.rateBp
					}, K(W(Od)(e.rateBp)), 9, K2))), 128))], 512), [[
						S,
						s.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])
				]),
				n("label", q2, [
					n("span", null, K(W(O)("rechnungswerk", "Eigene Einheit (optional)")), 1),
					Z(n("input", {
						"onUpdate:modelValue": i[5] ||= (e) => s.defaultUnitLabel = e,
						class: "input",
						type: "text",
						maxlength: "64",
						placeholder: W(O)("rechnungswerk", "z. B. Personen, Sitzung")
					}, null, 8, J2), [[D, s.defaultUnitLabel]]),
					n("span", Y2, K(W(O)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF. In der E-Rechnung wird die Einheit generisch (Stück) abgebildet, damit sie gültig bleibt.")), 1)
				]),
				n("div", X2, [R(W(V), { onClick: i[6] ||= (e) => t.$emit("close") }, {
					default: M(() => [H(K(W(O)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), R(W(V), {
					variant: "primary",
					disabled: e.saving || !f.value,
					onClick: p
				}, {
					default: M(() => [H(K(W(O)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : Y("", !0);
	}
}), [["__scopeId", "data-v-03ba6684"]]), Q2 = { class: "rw-view" }, $2 = { class: "rw-view__head" }, e4 = {
	key: 2,
	class: "rw-table-wrap"
}, t4 = { class: "rw-table" }, n4 = { class: "num" }, r4 = { class: "num" }, i4 = ["onClick"], a4 = {
	key: 0,
	class: "rw-muted"
}, o4 = { class: "num" }, s4 = { class: "num" }, c4 = { class: "rw-col-actions" }, l4 = { class: "rw-actions" }, u4 = /* @__PURE__ */ G({
	__name: "ProductsView",
	setup(e) {
		let t = e_(), r = E(!1), i = E(null), a = E(null), o = E(""), s = (e) => ed[e] ?? e;
		function c(e, t) {
			let n = e.message ?? t;
			o.value = n, console.error("[rechnungswerk] products:", e);
		}
		Ut(() => {
			t.fetchAll().catch((e) => c(e, O("rechnungswerk", "Laden fehlgeschlagen")));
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
				c(e, O("rechnungswerk", "Speichern fehlgeschlagen"));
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
					c(e, O("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, c) => (X(), U("div", Q2, [
			n("div", $2, [n("h2", null, K(W(O)("rechnungswerk", "Produkte")), 1), R(W(V), {
				variant: "primary",
				onClick: l
			}, {
				icon: M(() => [R(vl, { size: 20 })]),
				default: M(() => [H(" " + K(W(O)("rechnungswerk", "Produkt anlegen")), 1)]),
				_: 1
			})]),
			o.value ? (X(), z(W($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : Y("", !0),
			!W(t).loading && W(t).products.length === 0 ? (X(), z(W(ve), {
				key: 1,
				name: W(O)("rechnungswerk", "Noch keine Produkte"),
				description: W(O)("rechnungswerk", "Pflege wiederkehrende Leistungen, um sie schnell in Rechnungen zu übernehmen.")
			}, {
				icon: M(() => [R(po, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : W(t).products.length > 0 ? (X(), U("div", e4, [n("table", t4, [n("thead", null, [n("tr", null, [
				n("th", null, K(W(O)("rechnungswerk", "Name")), 1),
				n("th", null, K(W(O)("rechnungswerk", "Einheit")), 1),
				n("th", n4, K(W(O)("rechnungswerk", "Preis")), 1),
				n("th", r4, K(W(O)("rechnungswerk", "USt")), 1),
				c[2] ||= n("th", { class: "num" }, null, -1)
			])]), n("tbody", null, [(X(!0), U(F, null, u(W(t).products, (e) => (X(), U("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => d(e)
			}, [
				n("td", null, [H(K(e.name) + " ", 1), e.description ? (X(), U("div", a4, K(e.description), 1)) : Y("", !0)]),
				n("td", null, K(e.defaultUnitLabel || W(O)("rechnungswerk", s(e.defaultUnitCode))), 1),
				n("td", o4, K(W(Ed)(e.defaultPriceE4)), 1),
				n("td", s4, K(W(Od)(e.defaultTaxRateBp)), 1),
				n("td", c4, [n("div", l4, [R(W(V), {
					variant: "tertiary",
					"aria-label": W(O)("rechnungswerk", "Löschen"),
					title: W(O)("rechnungswerk", "Löschen"),
					onClick: I((t) => p(e), ["stop"])
				}, {
					icon: M(() => [R(Sf, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, i4))), 128))])])])) : Y("", !0),
			R(Z2, {
				open: r.value,
				product: i.value,
				saving: W(t).loading,
				onClose: c[0] ||= (e) => r.value = !1,
				onSave: f
			}, null, 8, [
				"open",
				"product",
				"saving"
			]),
			R(hm, {
				open: a.value !== null,
				name: W(O)("rechnungswerk", "Produkt löschen"),
				message: a.value ? W(O)("rechnungswerk", "„{name}“ wirklich löschen?", { name: a.value.name }) : "",
				confirmLabel: W(O)("rechnungswerk", "Löschen"),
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
}), d4 = {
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
}, f4 = ["aria-hidden", "aria-label"], p4 = [
	"fill",
	"width",
	"height"
], m4 = { key: 0 };
function h4(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon star-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", m4, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z" }, null, -1)], 8, p4))], 16, f4);
}
var g4 = /*#__PURE__*/ Q(d4, [["render", h4]]), _4 = { class: "snippet-modal" }, v4 = { class: "field" }, y4 = ["placeholder"], b4 = { class: "field-row" }, x4 = { class: "field" }, S4 = ["value"], C4 = { class: "field" }, w4 = ["value"], T4 = { class: "field" }, E4 = { class: "hint" }, D4 = { class: "actions" }, O4 = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "TextSnippetEditModal",
	props: {
		open: { type: Boolean },
		snippet: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = ["invoice", "quote"], i = ["opening", "closing"], a = e, o = t, s = E(null), c = St({
			label: "",
			docType: "invoice",
			slot: "opening",
			content: "",
			isDefault: !1
		}), l = j(() => a.snippet ? O("rechnungswerk", "Textbaustein bearbeiten") : O("rechnungswerk", "Textbaustein anlegen")), d = j(() => c.label.trim() !== "");
		T(() => a.open, (e) => {
			if (!e) return;
			let t = a.snippet;
			c.label = t?.label ?? "", c.docType = t?.docType ?? "invoice", c.slot = t?.slot ?? "opening", c.content = t?.content ?? "", c.isDefault = t?.isDefault ?? !1, pt(() => s.value?.focus());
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
		return (t, a) => e.open ? (X(), z(W(Ht), {
			key: 0,
			name: l.value,
			onKeydown: a[6] ||= ie((e) => W(pc)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[7] ||= (e) => t.$emit("close")
		}, {
			default: M(() => [n("div", _4, [
				n("h2", null, K(l.value), 1),
				n("label", v4, [n("span", null, K(W(O)("rechnungswerk", "Name")) + " *", 1), Z(n("input", {
					ref_key: "nameInput",
					ref: s,
					"onUpdate:modelValue": a[0] ||= (e) => c.label = e,
					class: "input",
					type: "text",
					placeholder: W(O)("rechnungswerk", "z. B. Neukunde, Mahnfreundlich")
				}, null, 8, y4), [[D, c.label]])]),
				n("div", b4, [n("label", x4, [n("span", null, K(W(O)("rechnungswerk", "Dokument")), 1), Z(n("select", {
					"onUpdate:modelValue": a[1] ||= (e) => c.docType = e,
					class: "input"
				}, [(X(), U(F, null, u(r, (e) => n("option", {
					key: e,
					value: e
				}, K(W(O)("rechnungswerk", W(rd)[e])), 9, S4)), 64))], 512), [[S, c.docType]])]), n("label", C4, [n("span", null, K(W(O)("rechnungswerk", "Textbereich")), 1), Z(n("select", {
					"onUpdate:modelValue": a[2] ||= (e) => c.slot = e,
					class: "input"
				}, [(X(), U(F, null, u(i, (e) => n("option", {
					key: e,
					value: e
				}, K(W(O)("rechnungswerk", W(id)[e])), 9, w4)), 64))], 512), [[S, c.slot]])])]),
				n("label", T4, [n("span", null, K(W(O)("rechnungswerk", "Text")), 1), Z(n("textarea", {
					"onUpdate:modelValue": a[3] ||= (e) => c.content = e,
					class: "input",
					rows: "6"
				}, null, 512), [[D, c.content]])]),
				R(W(wt), {
					modelValue: c.isDefault,
					"onUpdate:modelValue": a[4] ||= (e) => c.isDefault = e
				}, {
					default: M(() => [H(K(W(O)("rechnungswerk", "Als Standard für neue Dokumente verwenden")), 1)]),
					_: 1
				}, 8, ["modelValue"]),
				n("p", E4, K(W(O)("rechnungswerk", "Der Standard-Baustein füllt neue Dokumente dieses Typs automatisch vor. Je Dokument und Textbereich gibt es genau einen Standard.")), 1),
				n("div", D4, [R(W(V), { onClick: a[5] ||= (e) => t.$emit("close") }, {
					default: M(() => [H(K(W(O)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), R(W(V), {
					variant: "primary",
					disabled: e.saving || !d.value,
					onClick: f
				}, {
					default: M(() => [H(K(W(O)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : Y("", !0);
	}
}), [["__scopeId", "data-v-b60fbea6"]]), k4 = { class: "rw-view" }, A4 = { class: "rw-view__head" }, j4 = { class: "rw-muted rw-intro" }, M4 = {
	key: 2,
	class: "rw-snippet-groups"
}, N4 = { class: "rw-snippet-group__head" }, P4 = { class: "rw-table-wrap" }, F4 = { class: "rw-table" }, I4 = ["onClick"], L4 = {
	key: 0,
	class: "rw-muted rw-snippet-content"
}, R4 = { class: "rw-snippet-actions" }, z4 = { class: "rw-actions" }, B4 = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "TextSnippetsView",
	setup(e) {
		let t = o_(), r = ["invoice", "quote"], i = ["opening", "closing"], a = j(() => {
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
		}), o = E(!1), s = E(null), c = E(null), l = E("");
		function d(e, t) {
			let n = e.message ?? t;
			l.value = n, console.error("[rechnungswerk] text-snippets:", e);
		}
		Ut(() => {
			t.fetchAll().catch((e) => d(e, O("rechnungswerk", "Laden fehlgeschlagen")));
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
					d(e, O("rechnungswerk", "Speichern fehlgeschlagen"));
				}
			}
		}
		async function h(e) {
			l.value = "";
			try {
				s.value ? await t.update(s.value.id, e) : await t.create(e), o.value = !1;
			} catch (e) {
				d(e, O("rechnungswerk", "Speichern fehlgeschlagen"));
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
					d(e, O("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, r) => (X(), U("div", k4, [
			n("div", A4, [n("h2", null, K(W(O)("rechnungswerk", "Textbausteine")), 1), R(W(V), {
				variant: "primary",
				onClick: f
			}, {
				icon: M(() => [R(vl, { size: 20 })]),
				default: M(() => [H(" " + K(W(O)("rechnungswerk", "Textbaustein anlegen")), 1)]),
				_: 1
			})]),
			n("p", j4, K(W(O)("rechnungswerk", "Pflege wiederverwendbare Anrede-/Einleitungs- und Schlusstexte – getrennt für Rechnungen und Angebote. Beim Anlegen eines Dokuments füllt der jeweilige Standard-Baustein die Texte vor; weitere Bausteine lassen sich im Editor per Klick einfügen.")), 1),
			l.value ? (X(), z(W($), {
				key: 0,
				type: "error",
				text: l.value
			}, null, 8, ["text"])) : Y("", !0),
			!W(t).loading && W(t).snippets.length === 0 ? (X(), z(W(ve), {
				key: 1,
				name: W(O)("rechnungswerk", "Noch keine Textbausteine"),
				description: W(O)("rechnungswerk", "Lege wiederkehrende Einleitungs- und Schlusstexte an, um sie schnell in Dokumente zu übernehmen.")
			}, {
				icon: M(() => [R(yo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : W(t).snippets.length > 0 ? (X(), U("div", M4, [(X(!0), U(F, null, u(a.value, (e) => (X(), U("section", {
				key: e.key,
				class: "rw-snippet-group"
			}, [n("h3", N4, [
				H(K(W(O)("rechnungswerk", W(rd)[e.docType])) + " ", 1),
				r[2] ||= n("span", { class: "rw-snippet-group__sep" }, "–", -1),
				H(" " + K(W(O)("rechnungswerk", W(id)[e.slot])), 1)
			]), n("div", P4, [n("table", F4, [n("tbody", null, [(X(!0), U(F, null, u(e.items, (e) => (X(), U("tr", {
				key: e.id,
				class: "rw-row-clickable rw-snippet-row",
				onClick: (t) => p(e)
			}, [n("td", null, [n("strong", null, K(e.label), 1), e.content ? (X(), U("div", L4, K(e.content), 1)) : Y("", !0)]), n("td", R4, [n("div", z4, [R(W(V), {
				variant: "tertiary",
				"aria-label": e.isDefault ? W(O)("rechnungswerk", "Standard-Vorlage") : W(O)("rechnungswerk", "Als Standard festlegen"),
				title: e.isDefault ? W(O)("rechnungswerk", "Standard-Vorlage") : W(O)("rechnungswerk", "Als Standard festlegen"),
				onClick: I((t) => m(e), ["stop"])
			}, {
				icon: M(() => [e.isDefault ? (X(), z(Ys, {
					key: 0,
					size: 20,
					class: "rw-star rw-star--active"
				})) : (X(), z(g4, {
					key: 1,
					size: 20,
					class: "rw-star"
				}))]),
				_: 2
			}, 1032, [
				"aria-label",
				"title",
				"onClick"
			]), R(W(V), {
				variant: "tertiary",
				"aria-label": W(O)("rechnungswerk", "Löschen"),
				title: W(O)("rechnungswerk", "Löschen"),
				onClick: I((t) => g(e), ["stop"])
			}, {
				icon: M(() => [R(Sf, { size: 20 })]),
				_: 1
			}, 8, [
				"aria-label",
				"title",
				"onClick"
			])])])], 8, I4))), 128))])])])]))), 128))])) : Y("", !0),
			R(O4, {
				open: o.value,
				snippet: s.value,
				saving: W(t).loading,
				onClose: r[0] ||= (e) => o.value = !1,
				onSave: h
			}, null, 8, [
				"open",
				"snippet",
				"saving"
			]),
			R(hm, {
				open: c.value !== null,
				name: W(O)("rechnungswerk", "Textbaustein löschen"),
				message: c.value ? W(O)("rechnungswerk", "„{name}“ wirklich löschen?", { name: c.value.label }) : "",
				confirmLabel: W(O)("rechnungswerk", "Löschen"),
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
}), [["__scopeId", "data-v-c438c8e2"]]), V4 = {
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
}, H4 = ["aria-hidden", "aria-label"], U4 = [
	"fill",
	"width",
	"height"
], W4 = { key: 0 };
function G4(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon account-arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", W4, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14" }, null, -1)], 8, U4))], 16, H4);
}
var K4 = /*#__PURE__*/ Q(V4, [["render", G4]]), q4 = { class: "rw-mandates" }, J4 = {
	key: 1,
	class: "rw-mandates__wrap"
}, Y4 = { class: "rw-mandates__table" }, X4 = { class: "rw-mandates__muted" }, Z4 = { class: "rw-mandates__iban" }, Q4 = {
	key: 2,
	class: "rw-mandates__muted"
}, $4 = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "CustomerMandates",
	props: { customerId: {} },
	setup(e) {
		let t = e, r = E([]), i = E(!1), a = E(!1), o = E(""), s = E(null);
		function c(e) {
			return e === "B2B" ? O("rechnungswerk", "Firmenlastschrift") : O("rechnungswerk", "Basislastschrift");
		}
		function l(e) {
			return e === "revoked" ? O("rechnungswerk", "Widerrufen") : e === "expired" ? O("rechnungswerk", "Abgelaufen") : e === "completed" ? O("rechnungswerk", "Beendet") : O("rechnungswerk", "Aktiv");
		}
		function d(e) {
			let [t, n, r] = e.split("-").map(Number);
			return new Date(t, n - 1, r).toLocaleDateString();
		}
		async function f() {
			try {
				r.value = await Oh(t.customerId), o.value = "";
			} catch (e) {
				o.value = e.message ?? O("rechnungswerk", "Mandate konnten nicht geladen werden.");
			} finally {
				i.value = !0;
			}
		}
		async function p() {
			let e = s.value;
			if (s.value = null, e !== null) {
				a.value = !0;
				try {
					await Ah(e.id), await f();
				} catch (e) {
					o.value = e.message ?? O("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					a.value = !1;
				}
			}
		}
		return T(() => t.customerId, f), Ut(f), (e, t) => (X(), U("div", q4, [
			o.value ? (X(), z(W($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : Y("", !0),
			r.value.length > 0 ? (X(), U("div", J4, [n("table", Y4, [n("thead", null, [n("tr", null, [
				n("th", null, K(W(O)("rechnungswerk", "Referenz")), 1),
				n("th", null, K(W(O)("rechnungswerk", "Art")), 1),
				n("th", null, K(W(O)("rechnungswerk", "Konto")), 1),
				n("th", null, K(W(O)("rechnungswerk", "Unterschrift")), 1),
				n("th", null, K(W(O)("rechnungswerk", "Status")), 1)
			])]), n("tbody", null, [(X(!0), U(F, null, u(r.value, (e) => (X(), U("tr", {
				key: e.id,
				class: J({ "rw-mandates__row--inactive": e.status !== "active" })
			}, [
				n("td", null, K(e.reference), 1),
				n("td", null, [H(K(c(e.scheme)) + " ", 1), n("div", X4, K(e.recurring ? W(O)("rechnungswerk", "wiederkehrend") : W(O)("rechnungswerk", "einmalig")), 1)]),
				n("td", null, [H(K(e.accountHolder) + " ", 1), n("div", Z4, K(e.ibanMasked), 1)]),
				n("td", null, K(d(e.signedAt)), 1),
				n("td", null, [H(K(l(e.status)) + " ", 1), e.status !== "revoked" && e.status !== "completed" ? (X(), z(W(V), {
					key: 0,
					variant: "tertiary",
					disabled: a.value,
					onClick: (t) => s.value = e
				}, {
					default: M(() => [H(K(W(O)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])) : Y("", !0)])
			], 2))), 128))])])])) : i.value ? (X(), U("p", Q4, K(W(O)("rechnungswerk", "Für diesen Kunden sind keine SEPA-Mandate hinterlegt.")), 1)) : Y("", !0),
			R(hm, {
				open: s.value !== null,
				name: W(O)("rechnungswerk", "Mandat widerrufen"),
				message: s.value ? W(O)("rechnungswerk", "Mandat {reference} widerrufen? Danach wird darüber nichts mehr eingezogen. Ein Widerruf lässt sich nicht rückgängig machen.", { reference: s.value.reference }) : "",
				confirmLabel: W(O)("rechnungswerk", "Widerrufen"),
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
}), [["__scopeId", "data-v-4c6d9efd"]]), e3 = { class: "customer-modal" }, t3 = { class: "form-section" }, n3 = { class: "row" }, r3 = { class: "field" }, i3 = { class: "field" }, a3 = { class: "row" }, o3 = { class: "field" }, s3 = { class: "field" }, c3 = { class: "hint" }, l3 = { class: "form-section" }, u3 = { class: "field" }, d3 = ["placeholder"], f3 = { class: "hint" }, p3 = { class: "field" }, m3 = { class: "row" }, h3 = { class: "field" }, g3 = { class: "field" }, _3 = { class: "row" }, v3 = { class: "field" }, y3 = { class: "form-section" }, b3 = { class: "row" }, x3 = { class: "field" }, S3 = { class: "field" }, C3 = { class: "field" }, w3 = { class: "form-section" }, T3 = { class: "field" }, E3 = { class: "row" }, D3 = { class: "field" }, O3 = { class: "field" }, k3 = { class: "field" }, A3 = {
	key: 0,
	class: "form-section"
}, j3 = { class: "hint" }, M3 = { class: "form-section" }, N3 = { class: "row" }, P3 = { class: "field" }, F3 = { class: "field" }, I3 = { value: "" }, L3 = ["value"], R3 = { class: "field" }, z3 = { class: "actions" }, B3 = /*#__PURE__*/ Q(/* @__PURE__ */ G({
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
		let r = _d(), i = Vc(), a = e, o = t, s = E(null), c = () => ({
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
		}), l = St(c()), d = E(""), f = E(""), p = j(() => a.customer ? O("rechnungswerk", "Kunde bearbeiten") : O("rechnungswerk", "Kunde anlegen")), m = j(() => {
			let e = l.customerNumber.trim().toLowerCase();
			return e !== "" && (a.takenNumbers ?? []).includes(e);
		}), h = j(() => l.customerNumber.trim() !== "" && l.name.trim() !== "" && !m.value);
		T(() => a.open, (e) => {
			if (!e) return;
			let t = a.customer;
			Object.assign(l, c()), t ? (l.customerNumber = t.customerNumber ?? "", l.name = t.name ?? "", l.vatId = t.vatId ?? "", l.supplierNumber = t.supplierNumber ?? "", l.addressAddition = t.addressAddition ?? "", l.address = t.address ?? "", l.postalCode = t.postalCode ?? "", l.city = t.city ?? "", l.country = t.country ?? "DE", l.contactPerson = t.contactPerson ?? "", l.phone = t.phone ?? "", l.email = t.email ?? "", l.bankAccountHolder = t.bankAccountHolder ?? "", l.iban = t.iban ?? "", l.bic = t.bic ?? "", l.bankName = t.bankName ?? "", l.note = t.note ?? "", d.value = t.defaultPaymentTermDays == null ? "" : String(t.defaultPaymentTermDays), f.value = t.defaultTaxRateBp == null ? "" : String(t.defaultTaxRateBp)) : a.prefill && Object.assign(l, {
				...c(),
				...g(a.prefill)
			}), pt(() => s.value?.focus());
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
		return (t, a) => e.open ? (X(), z(W(Ht), {
			key: 0,
			name: p.value,
			onKeydown: a[20] ||= ie((e) => W(pc)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[21] ||= (e) => t.$emit("close")
		}, {
			default: M(() => [n("div", e3, [
				n("h2", null, K(p.value), 1),
				n("div", t3, [
					n("h3", null, K(W(O)("rechnungswerk", "Stammdaten")), 1),
					n("div", n3, [n("label", r3, [n("span", null, K(W(O)("rechnungswerk", "Kundennr.")) + " *", 1), Z(n("input", {
						ref_key: "numberInput",
						ref: s,
						"onUpdate:modelValue": a[0] ||= (e) => l.customerNumber = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, l.customerNumber]])]), n("label", i3, [n("span", null, K(W(O)("rechnungswerk", "Name / Firma")) + " *", 1), Z(n("input", {
						"onUpdate:modelValue": a[1] ||= (e) => l.name = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, l.name]])])]),
					m.value ? (X(), z(W($), {
						key: 0,
						type: "error",
						text: W(O)("rechnungswerk", "Die Kundennummer {number} ist bereits vergeben. Bitte eine andere wählen.", { number: l.customerNumber.trim() })
					}, null, 8, ["text"])) : Y("", !0),
					n("div", a3, [n("label", o3, [n("span", null, K(W(O)("rechnungswerk", "USt-IdNr.")), 1), Z(n("input", {
						"onUpdate:modelValue": a[2] ||= (e) => l.vatId = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, l.vatId]])]), n("label", s3, [
						n("span", null, K(W(O)("rechnungswerk", "Lieferantennummer")), 1),
						Z(n("input", {
							"onUpdate:modelValue": a[3] ||= (e) => l.supplierNumber = e,
							class: "input",
							type: "text"
						}, null, 512), [[D, l.supplierNumber]]),
						n("span", c3, K(W(O)("rechnungswerk", "Die Nummer, unter der dieser Kunde uns als Lieferanten führt. Erscheint auf Rechnung und Angebot und in der E-Rechnung.")), 1)
					])])
				]),
				n("div", l3, [
					n("h3", null, K(W(O)("rechnungswerk", "Anschrift")), 1),
					n("label", u3, [
						n("span", null, K(W(O)("rechnungswerk", "Adresszusatz")), 1),
						Z(n("input", {
							"onUpdate:modelValue": a[4] ||= (e) => l.addressAddition = e,
							class: "input",
							type: "text",
							placeholder: W(O)("rechnungswerk", "z. Hd. Frau Meyer, Gebäude B, c/o\xA0…")
						}, null, 8, d3), [[D, l.addressAddition]]),
						n("span", f3, K(W(O)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					]),
					n("label", p3, [n("span", null, K(W(O)("rechnungswerk", "Straße & Hausnummer")), 1), Z(n("input", {
						"onUpdate:modelValue": a[5] ||= (e) => l.address = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, l.address]])]),
					n("div", m3, [n("label", h3, [n("span", null, K(W(O)("rechnungswerk", "PLZ")), 1), Z(n("input", {
						"onUpdate:modelValue": a[6] ||= (e) => l.postalCode = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, l.postalCode]])]), n("label", g3, [n("span", null, K(W(O)("rechnungswerk", "Ort")), 1), Z(n("input", {
						"onUpdate:modelValue": a[7] ||= (e) => l.city = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, l.city]])])]),
					n("div", _3, [n("label", v3, [n("span", null, K(W(O)("rechnungswerk", "Land")), 1), R(fp, {
						modelValue: l.country,
						"onUpdate:modelValue": a[8] ||= (e) => l.country = e,
						selectClass: "input"
					}, null, 8, ["modelValue"])])])
				]),
				n("div", y3, [
					n("h3", null, K(W(O)("rechnungswerk", "Ansprechpartner & Kontakt")), 1),
					n("div", b3, [n("label", x3, [n("span", null, K(W(O)("rechnungswerk", "Ansprechpartner")), 1), Z(n("input", {
						"onUpdate:modelValue": a[9] ||= (e) => l.contactPerson = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, l.contactPerson]])]), n("label", S3, [n("span", null, K(W(O)("rechnungswerk", "Telefon")), 1), Z(n("input", {
						"onUpdate:modelValue": a[10] ||= (e) => l.phone = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, l.phone]])])]),
					n("label", C3, [n("span", null, K(W(O)("rechnungswerk", "E-Mail (für Rechnungsversand)")), 1), Z(n("input", {
						"onUpdate:modelValue": a[11] ||= (e) => l.email = e,
						class: "input",
						type: "email"
					}, null, 512), [[D, l.email]])])
				]),
				n("div", w3, [
					n("h3", null, K(W(O)("rechnungswerk", "Bankverbindung")), 1),
					n("label", T3, [n("span", null, K(W(O)("rechnungswerk", "Kontoinhaber")), 1), Z(n("input", {
						"onUpdate:modelValue": a[12] ||= (e) => l.bankAccountHolder = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, l.bankAccountHolder]])]),
					n("div", E3, [n("label", D3, [n("span", null, K(W(O)("rechnungswerk", "IBAN")), 1), Z(n("input", {
						"onUpdate:modelValue": a[13] ||= (e) => l.iban = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, l.iban]])]), n("label", O3, [n("span", null, K(W(O)("rechnungswerk", "BIC")), 1), Z(n("input", {
						"onUpdate:modelValue": a[14] ||= (e) => l.bic = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, l.bic]])])]),
					n("label", k3, [n("span", null, K(W(O)("rechnungswerk", "Bank")), 1), Z(n("input", {
						"onUpdate:modelValue": a[15] ||= (e) => l.bankName = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, l.bankName]])])
				]),
				e.customer && W(i) ? (X(), U("div", A3, [
					n("h3", null, K(W(O)("rechnungswerk", "SEPA-Mandate")), 1),
					n("p", j3, K(W(O)("rechnungswerk", "Mandate kommen über die Schnittstelle herein. Hier lassen sie sich ansehen und widerrufen.")), 1),
					R($4, { customerId: e.customer.id }, null, 8, ["customerId"])
				])) : Y("", !0),
				n("div", M3, [
					n("h3", null, K(W(O)("rechnungswerk", "Vorgaben für neue Rechnungen")), 1),
					n("div", N3, [n("label", P3, [n("span", null, K(W(O)("rechnungswerk", "Zahlungsziel (Tage)")), 1), Z(n("input", {
						"onUpdate:modelValue": a[16] ||= (e) => d.value = e,
						class: "input",
						type: "number",
						min: "0",
						inputmode: "numeric"
					}, null, 512), [[D, d.value]])]), n("label", F3, [n("span", null, K(W(O)("rechnungswerk", "Standard-Steuersatz")), 1), Z(n("select", {
						"onUpdate:modelValue": a[17] ||= (e) => f.value = e,
						class: "input"
					}, [n("option", I3, K(W(O)("rechnungswerk", "— keine Vorgabe —")), 1), (X(!0), U(F, null, u(W(r).rateOptions(f.value === "" ? null : Number(f.value)), (e) => (X(), U("option", {
						key: e.rateBp,
						value: String(e.rateBp)
					}, K(W(Od)(e.rateBp)), 9, L3))), 128))], 512), [[S, f.value]])])]),
					n("label", R3, [n("span", null, K(W(O)("rechnungswerk", "Notiz (intern, nicht auf der Rechnung)")), 1), Z(n("textarea", {
						"onUpdate:modelValue": a[18] ||= (e) => l.note = e,
						class: "input",
						rows: "2"
					}, null, 512), [[D, l.note]])])
				]),
				n("div", z3, [R(W(V), { onClick: a[19] ||= (e) => t.$emit("close") }, {
					default: M(() => [H(K(W(O)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), R(W(V), {
					variant: "primary",
					disabled: e.saving || !h.value,
					onClick: v
				}, {
					default: M(() => [H(K(W(O)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : Y("", !0);
	}
}), [["__scopeId", "data-v-51384b8f"]]), V3 = { class: "rw-view" }, H3 = { class: "rw-view__head" }, U3 = { class: "rw-view__actions" }, W3 = {
	key: 2,
	class: "rw-table-wrap"
}, G3 = { class: "rw-table" }, K3 = ["onClick"], q3 = { class: "rw-muted" }, J3 = {
	key: 0,
	class: "rw-muted"
}, Y3 = { class: "rw-col-actions" }, X3 = { class: "rw-actions" }, Z3 = { class: "rw-import" }, Q3 = { class: "rw-muted" }, $3 = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "CustomersView",
	setup(e) {
		let t = _p(), r = E(!1), i = E(null), a = E(null), o = E(null), s = E(!1), c = E(""), l = E(""), d = E(!1), f = j(() => t.customers.filter((e) => e.id !== i.value?.id).map((e) => e.customerNumber.trim().toLowerCase()));
		function p(e, t) {
			l.value = e.message ?? t, console.error("[rechnungswerk] customers:", e);
		}
		Ut(() => {
			t.fetchAll().catch((e) => p(e, O("rechnungswerk", "Laden fehlgeschlagen")));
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
				p(e, O("rechnungswerk", "Speichern fehlgeschlagen"));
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
					p(e, O("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, p) => (X(), U("div", V3, [
			n("div", H3, [n("h2", null, K(W(O)("rechnungswerk", "Kunden")), 1), n("div", U3, [R(W(V), { onClick: g }, {
				icon: M(() => [R(K4, { size: 20 })]),
				default: M(() => [H(" " + K(W(O)("rechnungswerk", "Aus Kontakten importieren")), 1)]),
				_: 1
			}), R(W(V), {
				variant: "primary",
				onClick: m
			}, {
				icon: M(() => [R(vl, { size: 20 })]),
				default: M(() => [H(" " + K(W(O)("rechnungswerk", "Neuer Kunde")), 1)]),
				_: 1
			})])]),
			l.value ? (X(), z(W($), {
				key: 0,
				type: "error",
				text: l.value
			}, null, 8, ["text"])) : Y("", !0),
			!W(t).loading && W(t).customers.length === 0 ? (X(), z(W(ve), {
				key: 1,
				name: W(O)("rechnungswerk", "Noch keine Kunden"),
				description: W(O)("rechnungswerk", "Lege Kunden an oder übernimm sie aus deinen Nextcloud-Kontakten, um sie schnell in Rechnungen auszuwählen.")
			}, {
				icon: M(() => [R(oo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : W(t).customers.length > 0 ? (X(), U("div", W3, [n("table", G3, [n("thead", null, [n("tr", null, [
				n("th", null, K(W(O)("rechnungswerk", "Kundennr.")), 1),
				n("th", null, K(W(O)("rechnungswerk", "Kunde")), 1),
				n("th", null, K(W(O)("rechnungswerk", "Ort")), 1),
				p[5] ||= n("th", { class: "num" }, null, -1)
			])]), n("tbody", null, [(X(!0), U(F, null, u(W(t).customers, (e) => (X(), U("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => h(e)
			}, [
				n("td", q3, K(e.customerNumber), 1),
				n("td", null, [H(K(e.name) + " ", 1), e.contactPerson || e.vatId ? (X(), U("div", J3, K([e.contactPerson, e.vatId].filter(Boolean).join(" · ")), 1)) : Y("", !0)]),
				n("td", null, K([e.postalCode, e.city].filter(Boolean).join(" ")), 1),
				n("td", Y3, [n("div", X3, [R(W(V), {
					variant: "tertiary",
					"aria-label": W(O)("rechnungswerk", "Löschen"),
					title: W(O)("rechnungswerk", "Löschen"),
					onClick: I((t) => y(e), ["stop"])
				}, {
					icon: M(() => [R(Sf, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, K3))), 128))])])])) : Y("", !0),
			R(B3, {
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
			s.value ? (X(), z(W(Ht), {
				key: 3,
				name: W(O)("rechnungswerk", "Aus Nextcloud-Kontakten übernehmen"),
				onKeydown: p[2] ||= ie((e) => W(pc)(e, () => s.value = !1), ["esc"]),
				onClose: p[3] ||= (e) => s.value = !1
			}, {
				default: M(() => [n("div", Z3, [n("p", Q3, K(W(O)("rechnungswerk", "Einmaliger Import als Kopie – danach ist der Kunde unabhängig in RechnungsWerk. Kein automatischer Abgleich.")), 1), R(op, {
					modelValue: c.value,
					"onUpdate:modelValue": p[1] ||= (e) => c.value = e,
					onSelect: _
				}, null, 8, ["modelValue"])])]),
				_: 1
			}, 8, ["name"])) : Y("", !0),
			R(hm, {
				open: o.value !== null,
				name: W(O)("rechnungswerk", "Kunde löschen"),
				message: o.value ? W(O)("rechnungswerk", "„{name}“ wirklich löschen?", { name: o.value.name }) : "",
				confirmLabel: W(O)("rechnungswerk", "Löschen"),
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
}), [["__scopeId", "data-v-1eff74a5"]]), e6 = {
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
}, t6 = ["aria-hidden", "aria-label"], n6 = [
	"fill",
	"width",
	"height"
], r6 = { key: 0 };
function i6(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon content-save-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", r6, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z" }, null, -1)], 8, n6))], 16, t6);
}
var a6 = /*#__PURE__*/ Q(e6, [["render", i6]]), o6 = {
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
}, s6 = ["aria-hidden", "aria-label"], c6 = [
	"fill",
	"width",
	"height"
], l6 = { key: 0 };
function u6(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", l6, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" }, null, -1)], 8, c6))], 16, s6);
}
var d6 = /*#__PURE__*/ Q(o6, [["render", u6]]), f6 = {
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
}, p6 = ["aria-hidden", "aria-label"], m6 = [
	"fill",
	"width",
	"height"
], h6 = { key: 0 };
function g6(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon card-account-details-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", h6, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M2,3H22C23.05,3 24,3.95 24,5V19C24,20.05 23.05,21 22,21H2C0.95,21 0,20.05 0,19V5C0,3.95 0.95,3 2,3M14,6V7H22V6H14M14,8V9H21.5L22,9V8H14M14,10V11H21V10H14M8,13.91C6,13.91 2,15 2,17V18H14V17C14,15 10,13.91 8,13.91M8,6A3,3 0 0,0 5,9A3,3 0 0,0 8,12A3,3 0 0,0 11,9A3,3 0 0,0 8,6Z" }, null, -1)], 8, m6))], 16, p6);
}
var _6 = /*#__PURE__*/ Q(f6, [["render", g6]]), v6 = {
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
}, y6 = ["aria-hidden", "aria-label"], b6 = [
	"fill",
	"width",
	"height"
], x6 = { key: 0 };
function S6(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon robot-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", x6, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M17.5 15.5C17.5 16.61 16.61 17.5 15.5 17.5S13.5 16.61 13.5 15.5 14.4 13.5 15.5 13.5 17.5 14.4 17.5 15.5M8.5 13.5C7.4 13.5 6.5 14.4 6.5 15.5S7.4 17.5 8.5 17.5 10.5 16.61 10.5 15.5 9.61 13.5 8.5 13.5M23 15V18C23 18.55 22.55 19 22 19H21V20C21 21.11 20.11 22 19 22H5C3.9 22 3 21.11 3 20V19H2C1.45 19 1 18.55 1 18V15C1 14.45 1.45 14 2 14H3C3 10.13 6.13 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2S14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C17.87 7 21 10.13 21 14H22C22.55 14 23 14.45 23 15M21 16H19V14C19 11.24 16.76 9 14 9H10C7.24 9 5 11.24 5 14V16H3V17H5V20H19V17H21V16Z" }, null, -1)], 8, b6))], 16, y6);
}
var C6 = /*#__PURE__*/ Q(v6, [["render", S6]]), w6 = ["aria-label"], T6 = { class: "rw-subnav__group" }, E6 = ["aria-current", "onClick"], D6 = /* @__PURE__ */ G({
	__name: "RwSettingsNav",
	props: {
		groups: {},
		modelValue: {},
		ariaLabel: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let r = t;
		return (t, i) => (X(), U("nav", {
			class: "rw-subnav",
			"aria-label": e.ariaLabel || W(O)("rechnungswerk", "Bereiche")
		}, [(X(!0), U(F, null, u(e.groups, (t) => (X(), U(F, { key: t.label }, [n("div", T6, K(t.label), 1), (X(!0), U(F, null, u(t.items, (t) => (X(), U("button", {
			key: t.key,
			type: "button",
			class: J(["rw-subnav__item", { "rw-subnav__item--active": e.modelValue === t.key }]),
			"aria-current": e.modelValue === t.key ? "page" : void 0,
			onClick: (e) => r("update:modelValue", t.key)
		}, [(X(), z(p(t.icon), { size: 18 })), H(" " + K(t.label), 1)], 10, E6))), 128))], 64))), 128))], 8, w6));
	}
}), O6 = class extends Error {
	constructor() {
		super(O("rechnungswerk", "Die Passwortbestätigung wurde abgebrochen.")), this.name = "PasswordConfirmationCancelled";
	}
};
async function k6() {
	let e = globalThis.OC?.PasswordConfirmation;
	e?.requirePasswordConfirmation !== void 0 && await new Promise((t, n) => {
		e.requirePasswordConfirmation(t, {}, () => n(new O6()));
	});
}
// src/api/mcpKeys.ts
var A6 = Kt("/apps/rechnungswerk/api/v1/mcp/keys"), j6 = {
	async list() {
		return (await Ft.get(A6)).data;
	},
	async create(e, t) {
		return await k6(), (await Ft.post(A6, {
			name: e,
			readOnly: t
		})).data;
	},
	async revoke(e) {
		await Ft.delete(`${A6}/${e}`);
	}
};
// src/utils/mcpUi.ts
async function M6(e) {
	try {
		await navigator.clipboard.writeText(e), et(O("rechnungswerk", "In die Zwischenablage kopiert"));
	} catch {
		ft(O("rechnungswerk", "Kopieren nicht möglich, bitte manuell markieren"));
	}
}
function N6(e) {
	return e == null ? "" : (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString(ee(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
	});
}
// src/components/McpKeysSettings.vue?vue&type=script&setup=true&lang.ts
var P6 = { class: "mcp-keys" }, F6 = { class: "mcp-keys__hint" }, I6 = { class: "mcp-keys__block" }, L6 = {
	class: "mcp-keys__label",
	for: "mcp-keys-url"
}, R6 = { class: "mcp-keys__row" }, z6 = { class: "mcp-keys__subheading" }, B6 = { class: "mcp-keys__row" }, V6 = { class: "mcp-keys__block" }, H6 = {
	class: "mcp-keys__label",
	for: "mcp-keys-name"
}, U6 = { class: "mcp-keys__hint" }, W6 = { class: "mcp-keys__subheading" }, G6 = {
	key: 4,
	class: "mcp-keys__hint"
}, K6 = {
	key: 5,
	class: "mcp-keys__scroll"
}, q6 = { class: "mcp-keys__table" }, J6 = { scope: "col" }, Y6 = { scope: "col" }, X6 = { scope: "col" }, Z6 = { scope: "col" }, Q6 = { class: "hidden-visually" }, $6 = { scope: "row" }, eb = { class: "mcp-keys__sub" }, tb = { class: "mcp-keys__sub" }, nb = {
	key: 0,
	class: "mcp-keys__expired"
}, rb = { class: "mcp-keys__hint" }, ib = { class: "mcp-keys__subheading" }, ab = { class: "mcp-keys__hint" }, ob = { class: "mcp-keys__code" }, sb = { class: "mcp-keys__code" }, cb = { class: "mcp-keys__hint" }, lb = { key: 0 }, ub = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "McpKeysSettings",
	setup(e) {
		let t = E(null), r = E(!1), i = E(""), a = E(""), o = E(""), s = E(!1), c = E(""), l = E(null), d = j(() => O("rechnungswerk", "DEIN_SCHLÜSSEL")), f = j(() => `claude mcp add --transport http rechnungswerk ${t.value?.url ?? ""} --header "Authorization: Bearer ${d.value}"`), p = j(() => JSON.stringify({ mcpServers: { rechnungswerk: {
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
				t.value = await j6.list();
			} catch (e) {
				let { status: t, message: n } = m(e);
				i.value = t === 403 && n ? n : O("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}
		async function g() {
			try {
				t.value = await j6.list();
			} catch {
				ft(O("rechnungswerk", "Die Liste konnte nicht aktualisiert werden."));
			}
		}
		async function _() {
			if (!(r.value || o.value.trim() === "")) {
				r.value = !0, a.value = "";
				try {
					let e = await j6.create(o.value.trim(), s.value);
					c.value = e.token, o.value = "", s.value = !1, await g();
				} catch (e) {
					let { status: t, message: n } = m(e);
					e instanceof O6 ? a.value = e.message : t !== void 0 && [
						400,
						402,
						403,
						409
					].includes(t) && n ? a.value = n : ft(O("rechnungswerk", "Schlüssel konnte nicht erzeugt werden"));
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
					await j6.revoke(e.id), l.value = null, await g();
				} catch {
					ft(O("rechnungswerk", "Schlüssel konnte nicht widerrufen werden"));
				} finally {
					r.value = !1;
				}
			}
		}
		return Ut(h), Re(() => {
			c.value = "";
		}), (e, m) => (X(), U("div", P6, [
			n("p", F6, K(W(O)("rechnungswerk", "Ein KI-Werkzeug wie Claude Code oder Cursor arbeitet mit deinem Schlüssel in deinem Namen. Es sieht und darf genau das, was du in RechnungsWerk siehst und darfst. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			i.value ? (X(), z(W($), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : Y("", !0),
			t.value ? (X(), U(F, { key: 1 }, [
				t.value.licensed ? t.value.enabled ? Y("", !0) : (X(), z(W($), {
					key: 1,
					type: "info",
					text: W(O)("rechnungswerk", "Der KI-Zugriff ist noch nicht eingeschaltet. Bitte deine Administration, ihn in der Verwaltung freizugeben.")
				}, null, 8, ["text"])) : (X(), z(W($), {
					key: 0,
					type: "info"
				}, {
					default: M(() => [n("p", null, K(W(O)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von KI-Werkzeugen ab.")), 1), R(Xh)]),
					_: 1
				})),
				n("div", I6, [n("label", L6, K(W(O)("rechnungswerk", "Server-Adresse")), 1), n("div", R6, [R(W(ht), {
					id: "mcp-keys-url",
					modelValue: t.value.url,
					labelOutside: !0,
					label: W(O)("rechnungswerk", "Server-Adresse"),
					readonly: ""
				}, null, 8, ["modelValue", "label"]), R(W(V), {
					disabled: t.value.url === "",
					onClick: m[0] ||= (e) => W(M6)(t.value.url)
				}, {
					default: M(() => [H(K(W(O)("rechnungswerk", "Kopieren")), 1)]),
					_: 1
				}, 8, ["disabled"])])]),
				n("h4", z6, K(W(O)("rechnungswerk", "Neuen Schlüssel erzeugen")), 1),
				c.value === "" ? Y("", !0) : (X(), z(W($), {
					key: 2,
					type: "success"
				}, {
					default: M(() => [n("p", null, K(W(O)("rechnungswerk", "Kopiere den Schlüssel jetzt. Er wird nur dieses eine Mal angezeigt.")), 1), n("div", B6, [
						R(W(ht), {
							modelValue: c.value,
							labelOutside: !0,
							label: W(O)("rechnungswerk", "Neuer Schlüssel"),
							readonly: ""
						}, null, 8, ["modelValue", "label"]),
						R(W(V), { onClick: m[1] ||= (e) => W(M6)(c.value) }, {
							default: M(() => [H(K(W(O)("rechnungswerk", "Kopieren")), 1)]),
							_: 1
						}),
						R(W(V), { onClick: m[2] ||= (e) => c.value = "" }, {
							default: M(() => [H(K(W(O)("rechnungswerk", "Schließen")), 1)]),
							_: 1
						})
					])]),
					_: 1
				})),
				a.value ? (X(), z(W($), {
					key: 3,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : Y("", !0),
				n("div", V6, [n("label", H6, K(W(O)("rechnungswerk", "Name des Schlüssels")), 1), R(W(ht), {
					id: "mcp-keys-name",
					modelValue: o.value,
					"onUpdate:modelValue": m[3] ||= (e) => o.value = e,
					class: "mcp-keys__name",
					labelOutside: !0,
					label: W(O)("rechnungswerk", "Name des Schlüssels"),
					placeholder: W(O)("rechnungswerk", "z. B. Claude Code auf dem Laptop"),
					maxlength: 64,
					disabled: r.value,
					onKeydown: ie(_, ["enter"])
				}, null, 8, [
					"modelValue",
					"label",
					"placeholder",
					"disabled"
				])]),
				R(W(wt), {
					modelValue: s.value,
					"onUpdate:modelValue": m[4] ||= (e) => s.value = e,
					type: "switch",
					disabled: r.value
				}, {
					default: M(() => [H(K(W(O)("rechnungswerk", "Nur lesen")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				n("p", U6, K(W(O)("rechnungswerk", "Das Werkzeug kann dann nichts ändern.")), 1),
				R(W(V), {
					variant: "primary",
					disabled: r.value || o.value.trim() === "",
					onClick: _
				}, {
					default: M(() => [H(K(W(O)("rechnungswerk", "Schlüssel erzeugen")), 1)]),
					_: 1
				}, 8, ["disabled"]),
				n("h4", W6, K(W(O)("rechnungswerk", "Deine Schlüssel")), 1),
				t.value.keys.length === 0 ? (X(), U("p", G6, K(W(O)("rechnungswerk", "Du hast noch keinen Schlüssel.")), 1)) : (X(), U("div", K6, [n("table", q6, [n("thead", null, [n("tr", null, [
					n("th", J6, K(W(O)("rechnungswerk", "Name")), 1),
					n("th", Y6, K(W(O)("rechnungswerk", "Läuft ab")), 1),
					n("th", X6, K(W(O)("rechnungswerk", "Zuletzt benutzt")), 1),
					n("th", Z6, [n("span", Q6, K(W(O)("rechnungswerk", "Aktionen")), 1)])
				])]), n("tbody", null, [(X(!0), U(F, null, u(t.value.keys, (e) => (X(), U("tr", { key: e.id }, [
					n("th", $6, [
						H(K(e.name) + " ", 1),
						n("span", eb, K(e.readOnly ? W(O)("rechnungswerk", "Nur lesen") : W(O)("rechnungswerk", "Lesen und schreiben")), 1),
						n("span", tb, K(W(O)("rechnungswerk", "Erstellt")) + " " + K(W(N6)(e.createdAt)), 1)
					]),
					n("td", null, [e.expired ? (X(), U("span", nb, K(W(O)("rechnungswerk", "Abgelaufen")), 1)) : (X(), U(F, { key: 1 }, [H(K(W(N6)(e.expiresAt)), 1)], 64))]),
					n("td", null, K(e.lastUsedAt === null ? W(O)("rechnungswerk", "Noch nie") : W(N6)(e.lastUsedAt)), 1),
					n("td", null, [R(W(V), {
						disabled: r.value,
						onClick: (t) => l.value = e
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Widerrufen")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])])
				]))), 128))])])])),
				n("p", rb, K(W(O)("rechnungswerk", "Höchstens {count} gültige Schlüssel gleichzeitig.", { count: String(t.value.maxKeys) })) + " " + K(W(O)("rechnungswerk", "Gültigkeit eines neuen Schlüssels in Tagen: {days}", { days: String(t.value.keyDays) })), 1),
				n("h4", ib, K(W(O)("rechnungswerk", "Werkzeug einrichten")), 1),
				n("p", ab, K(W(O)("rechnungswerk", "Ersetze {placeholder} durch den Schlüssel, den du oben erzeugt hast.", { placeholder: d.value })), 1),
				m[7] ||= n("h5", { class: "mcp-keys__tool" }, " Claude Code ", -1),
				n("pre", ob, K(f.value), 1),
				m[8] ||= n("h5", { class: "mcp-keys__tool" }, " Cursor (~/.cursor/mcp.json) ", -1),
				n("pre", sb, K(p.value), 1),
				m[9] ||= n("h5", { class: "mcp-keys__tool" }, " claude.ai ", -1),
				n("p", cb, K(W(O)("rechnungswerk", "claude.ai verbindet sich ohne Schlüssel über die Anmeldung mit deinem Nextcloud-Konto, wenn deine Administration das eingerichtet hat.")), 1)
			], 64)) : Y("", !0),
			R(W(_t), {
				open: l.value !== null,
				name: W(O)("rechnungswerk", "Schlüssel widerrufen?"),
				size: "normal",
				"onUpdate:open": m[6] ||= (e) => l.value = null
			}, {
				actions: M(() => [R(W(V), {
					disabled: r.value,
					onClick: m[5] ||= (e) => l.value = null
				}, {
					default: M(() => [H(K(W(O)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}, 8, ["disabled"]), R(W(V), {
					variant: "error",
					disabled: r.value,
					onClick: v
				}, {
					default: M(() => [H(K(W(O)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				default: M(() => [l.value === null ? Y("", !0) : (X(), U("p", lb, K(W(O)("rechnungswerk", "Schlüssel „{name}“ widerrufen? Werkzeuge mit diesem Schlüssel verlieren sofort den Zugriff.", { name: l.value.name })), 1))]),
				_: 1
			}, 8, ["open", "name"])
		]));
	}
}), [["__scopeId", "data-v-697b0cdb"]]), db = { class: "rw-view rw-view--narrow" }, fb = { class: "rw-mysettings-title" }, pb = {
	key: 1,
	class: "rw-settingspage"
}, mb = { class: "rw-settingspage__content" }, hb = { class: "rw-section" }, gb = { class: "rw-hint" }, _b = { class: "rw-form-row" }, vb = { class: "rw-field" }, yb = { class: "rw-field" }, bb = { class: "rw-field" }, xb = { class: "rw-mysettings-actions" }, Sb = { class: "rw-section" }, Cb = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "MyContactView",
	setup(e) {
		let t = E(null), r = E(""), i = E(""), a = E(!1), o = E("ansprechpartner"), s = [{
			label: O("rechnungswerk", "Persönlich"),
			items: [{
				key: "ansprechpartner",
				label: O("rechnungswerk", "Ansprechpartner"),
				icon: _6
			}, {
				key: "ki",
				label: O("rechnungswerk", "KI-Zugriff"),
				icon: C6
			}]
		}];
		Ut(async () => {
			try {
				t.value = await s_();
			} catch (e) {
				r.value = e.message ?? O("rechnungswerk", "Laden fehlgeschlagen");
			}
		});
		async function c() {
			r.value = "";
			try {
				let e = await ep();
				t.value = {
					person: e.person,
					phone: e.phone,
					email: e.email
				};
			} catch (e) {
				r.value = e.message ?? O("rechnungswerk", "Nextcloud-Konto konnte nicht geladen werden.");
			}
		}
		async function l() {
			if (t.value) {
				r.value = "", i.value = "", a.value = !0;
				try {
					t.value = await c_(t.value), i.value = O("rechnungswerk", "Gespeichert.");
				} catch (e) {
					r.value = e.message ?? O("rechnungswerk", "Speichern fehlgeschlagen");
				} finally {
					a.value = !1;
				}
			}
		}
		return (e, u) => (X(), U("div", db, [
			n("h2", fb, K(W(O)("rechnungswerk", "Einstellungen")), 1),
			r.value ? (X(), z(W($), {
				key: 0,
				type: "error",
				text: r.value
			}, null, 8, ["text"])) : Y("", !0),
			t.value ? (X(), U("div", pb, [R(D6, {
				groups: s,
				modelValue: o.value,
				ariaLabel: W(O)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": u[0] ||= (e) => o.value = e
			}, null, 8, ["modelValue", "ariaLabel"]), n("div", mb, [Z(n("section", hb, [
				n("h3", null, K(W(O)("rechnungswerk", "Ansprechpartner")), 1),
				n("p", gb, K(W(O)("rechnungswerk", "Diese Kontaktdaten füllen deine neuen Rechnungen automatisch vor (nur für dich). Ohne Angabe greift der zentrale Firmenkontakt. Pro Rechnung bleibt eine Änderung möglich.")), 1),
				i.value ? (X(), z(W($), {
					key: 0,
					type: "success",
					text: i.value
				}, null, 8, ["text"])) : Y("", !0),
				n("div", _b, [
					n("label", vb, [n("span", null, K(W(O)("rechnungswerk", "Name")), 1), Z(n("input", {
						"onUpdate:modelValue": u[1] ||= (e) => t.value.person = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, t.value.person]])]),
					n("label", yb, [n("span", null, K(W(O)("rechnungswerk", "Telefon")), 1), Z(n("input", {
						"onUpdate:modelValue": u[2] ||= (e) => t.value.phone = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, t.value.phone]])]),
					n("label", bb, [n("span", null, K(W(O)("rechnungswerk", "E-Mail")), 1), Z(n("input", {
						"onUpdate:modelValue": u[3] ||= (e) => t.value.email = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[D, t.value.email]])])
				]),
				n("div", xb, [R(W(V), {
					variant: "primary",
					disabled: a.value,
					onClick: l
				}, {
					icon: M(() => [R(a6, { size: 20 })]),
					default: M(() => [H(" " + K(W(O)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"]), R(W(V), {
					variant: "tertiary",
					onClick: c
				}, {
					icon: M(() => [R(d6, { size: 20 })]),
					default: M(() => [H(" " + K(W(O)("rechnungswerk", "Aus meinem Nextcloud-Konto übernehmen")), 1)]),
					_: 1
				})])
			], 512), [[Ct, o.value === "ansprechpartner"]]), Z(n("section", Sb, [n("h3", null, K(W(O)("rechnungswerk", "KI-Zugriff")), 1), R(ub)], 512), [[Ct, o.value === "ki"]])])])) : Y("", !0)
		]));
	}
}), [["__scopeId", "data-v-214b5472"]]);
// node_modules/@ckpack/vue-color/libs/style-inject.es-746bb8ed.js
function wb(e, t) {
	t === void 0 && (t = {});
	var n = t.insertAt;
	if (e && typeof document < "u") {
		var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
		i.type = "text/css", n === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = e : i.appendChild(document.createTextNode(e));
	}
}
// node_modules/@ckpack/vue-color/libs/utils/compoent.js
var Tb = function(e, t) {
	let { componentPrefix: n = "" } = t || {};
	e.component(`${n}${this.name}`, this);
}, Eb = {}, Db = {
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
		return { "background-image": `url(${kb(this.white, this.grey, this.size)})` };
	} }
};
function Ob(e, t, n) {
	if (typeof document > "u") return null;
	let r = document.createElement("canvas");
	r.width = r.height = n * 2;
	let i = r.getContext("2d");
	return i ? (i.fillStyle = e, i.fillRect(0, 0, r.width, r.height), i.fillStyle = t, i.fillRect(0, 0, n, n), i.translate(n, n), i.fillRect(0, 0, n, n), r.toDataURL()) : null;
}
function kb(e, t, n) {
	let r = `${e},${t},${n}`;
	if (Eb[r]) return Eb[r];
	let i = Ob(e, t, n);
	return Eb[r] = i, i;
}
wb(".vc-checkerboard{background-size:contain;bottom:0;left:0;position:absolute;right:0;top:0}"), Db.render = function(e, t, n, r, i, a) {
	return X(), U("div", {
		class: "vc-checkerboard",
		style: Ve(a.bgStyle)
	}, null, 4);
}, Db.__file = "src/components/checkboard/checkboard.vue", Db.install = Tb;
// node_modules/@ckpack/vue-color/libs/components/alpha/index.js
var Ab = {
	name: "Alpha",
	components: { Checkboard: Db },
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
}, jb = { class: "vc-alpha" }, Mb = { class: "vc-alpha-checkboard-wrap" }, Nb = [/* @__PURE__ */ n("div", { class: "vc-alpha-picker" }, null, -1)];
wb(".vc-alpha,.vc-alpha-checkboard-wrap{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-checkboard-wrap{overflow:hidden}.vc-alpha-gradient{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-container{cursor:pointer;height:100%;margin:0 3px;position:relative;z-index:2}.vc-alpha-pointer{position:absolute;z-index:2}.vc-alpha-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), Ab.render = function(e, t, r, i, a, o) {
	let s = Se("Checkboard");
	return X(), U("div", jb, [
		n("div", Mb, [R(s)]),
		n("div", {
			class: "vc-alpha-gradient",
			style: Ve({ background: o.gradientColor })
		}, null, 4),
		n("div", {
			ref: "container",
			class: "vc-alpha-container",
			onMousedown: t[0] ||= (...e) => o.handleMouseDown && o.handleMouseDown(...e),
			onTouchmove: t[1] ||= (...e) => o.handleChange && o.handleChange(...e),
			onTouchstart: t[2] ||= (...e) => o.handleChange && o.handleChange(...e)
		}, [n("div", {
			class: "vc-alpha-pointer",
			style: Ve({ left: `${o.colors.a * 100}%` })
		}, Nb, 4)], 544)
	]);
}, Ab.__file = "src/components/alpha/alpha.vue", Ab.install = Tb;
// node_modules/@ctrl/tinycolor/dist/module/util.js
function Pb(e, t) {
	Ib(e) && (e = "100%");
	var n = Lb(e);
	return e = t === 360 ? e : Math.min(t, Math.max(0, parseFloat(e))), n && (e = parseInt(String(e * t), 10) / 100), Math.abs(e - t) < 1e-6 ? 1 : e = t === 360 ? (e < 0 ? e % t + t : e % t) / parseFloat(String(t)) : e % t / parseFloat(String(t));
}
function Fb(e) {
	return Math.min(1, Math.max(0, e));
}
function Ib(e) {
	return typeof e == "string" && e.indexOf(".") !== -1 && parseFloat(e) === 1;
}
function Lb(e) {
	return typeof e == "string" && e.indexOf("%") !== -1;
}
function Rb(e) {
	return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e;
}
function zb(e) {
	return e <= 1 ? `${Number(e) * 100}%` : e;
}
function Bb(e) {
	return e.length === 1 ? "0" + e : String(e);
}
// node_modules/@ctrl/tinycolor/dist/module/conversion.js
function Vb(e, t, n) {
	return {
		r: Pb(e, 255) * 255,
		g: Pb(t, 255) * 255,
		b: Pb(n, 255) * 255
	};
}
function Hb(e, t, n) {
	e = Pb(e, 255), t = Pb(t, 255), n = Pb(n, 255);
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
function Ub(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * (6 * n) : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function Wb(e, t, n) {
	var r, i, a;
	if (e = Pb(e, 360), t = Pb(t, 100), n = Pb(n, 100), t === 0) i = n, a = n, r = n;
	else {
		var o = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - o;
		r = Ub(s, o, e + 1 / 3), i = Ub(s, o, e), a = Ub(s, o, e - 1 / 3);
	}
	return {
		r: r * 255,
		g: i * 255,
		b: a * 255
	};
}
function Gb(e, t, n) {
	e = Pb(e, 255), t = Pb(t, 255), n = Pb(n, 255);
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
function Kb(e, t, n) {
	e = Pb(e, 360) * 6, t = Pb(t, 100), n = Pb(n, 100);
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
function qb(e, t, n, r) {
	var i = [
		Bb(Math.round(e).toString(16)),
		Bb(Math.round(t).toString(16)),
		Bb(Math.round(n).toString(16))
	];
	return r && i[0].startsWith(i[0].charAt(1)) && i[1].startsWith(i[1].charAt(1)) && i[2].startsWith(i[2].charAt(1)) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) : i.join("");
}
function Jb(e, t, n, r, i) {
	var a = [
		Bb(Math.round(e).toString(16)),
		Bb(Math.round(t).toString(16)),
		Bb(Math.round(n).toString(16)),
		Bb(Yb(r))
	];
	return i && a[0].startsWith(a[0].charAt(1)) && a[1].startsWith(a[1].charAt(1)) && a[2].startsWith(a[2].charAt(1)) && a[3].startsWith(a[3].charAt(1)) ? a[0].charAt(0) + a[1].charAt(0) + a[2].charAt(0) + a[3].charAt(0) : a.join("");
}
function Yb(e) {
	return Math.round(parseFloat(e) * 255).toString(16);
}
function Xb(e) {
	return Zb(e) / 255;
}
function Zb(e) {
	return parseInt(e, 16);
}
function Qb(e) {
	return {
		r: e >> 16,
		g: (e & 65280) >> 8,
		b: e & 255
	};
}
// node_modules/@ctrl/tinycolor/dist/module/css-color-names.js
var $b = {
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
function e8(e) {
	var t = {
		r: 0,
		g: 0,
		b: 0
	}, n = 1, r = null, i = null, a = null, o = !1, s = !1;
	return typeof e == "string" && (e = a8(e)), typeof e == "object" && (o8(e.r) && o8(e.g) && o8(e.b) ? (t = Vb(e.r, e.g, e.b), o = !0, s = String(e.r).substr(-1) === "%" ? "prgb" : "rgb") : o8(e.h) && o8(e.s) && o8(e.v) ? (r = zb(e.s), i = zb(e.v), t = Kb(e.h, r, i), o = !0, s = "hsv") : o8(e.h) && o8(e.s) && o8(e.l) && (r = zb(e.s), a = zb(e.l), t = Wb(e.h, r, a), o = !0, s = "hsl"), Object.prototype.hasOwnProperty.call(e, "a") && (n = e.a)), n = Rb(n), {
		ok: o,
		format: e.format || s,
		r: Math.min(255, Math.max(t.r, 0)),
		g: Math.min(255, Math.max(t.g, 0)),
		b: Math.min(255, Math.max(t.b, 0)),
		a: n
	};
}
var t8 = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)", n8 = `[\\s|\\(]+(${t8})[,|\\s]+(${t8})[,|\\s]+(${t8})\\s*\\)?`, r8 = `[\\s|\\(]+(${t8})[,|\\s]+(${t8})[,|\\s]+(${t8})[,|\\s]+(${t8})\\s*\\)?`, i8 = {
	CSS_UNIT: new RegExp(t8),
	rgb: RegExp("rgb" + n8),
	rgba: RegExp("rgba" + r8),
	hsl: RegExp("hsl" + n8),
	hsla: RegExp("hsla" + r8),
	hsv: RegExp("hsv" + n8),
	hsva: RegExp("hsva" + r8),
	hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
	hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
};
function a8(e) {
	if (e = e.trim().toLowerCase(), e.length === 0) return !1;
	var t = !1;
	if ($b[e]) e = $b[e], t = !0;
	else if (e === "transparent") return {
		r: 0,
		g: 0,
		b: 0,
		a: 0,
		format: "name"
	};
	var n = i8.rgb.exec(e);
	return n ? {
		r: n[1],
		g: n[2],
		b: n[3]
	} : (n = i8.rgba.exec(e)) ? {
		r: n[1],
		g: n[2],
		b: n[3],
		a: n[4]
	} : (n = i8.hsl.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3]
	} : (n = i8.hsla.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3],
		a: n[4]
	} : (n = i8.hsv.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3]
	} : (n = i8.hsva.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3],
		a: n[4]
	} : (n = i8.hex8.exec(e)) ? {
		r: Zb(n[1]),
		g: Zb(n[2]),
		b: Zb(n[3]),
		a: Xb(n[4]),
		format: t ? "name" : "hex8"
	} : (n = i8.hex6.exec(e)) ? {
		r: Zb(n[1]),
		g: Zb(n[2]),
		b: Zb(n[3]),
		format: t ? "name" : "hex"
	} : (n = i8.hex4.exec(e)) ? {
		r: Zb(n[1] + n[1]),
		g: Zb(n[2] + n[2]),
		b: Zb(n[3] + n[3]),
		a: Xb(n[4] + n[4]),
		format: t ? "name" : "hex8"
	} : (n = i8.hex3.exec(e)) ? {
		r: Zb(n[1] + n[1]),
		g: Zb(n[2] + n[2]),
		b: Zb(n[3] + n[3]),
		format: t ? "name" : "hex"
	} : !1;
}
function o8(e) {
	return !!i8.CSS_UNIT.exec(String(e));
}
// node_modules/@ctrl/tinycolor/dist/module/index.js
var s8 = function() {
	function e(t, n) {
		if (t === void 0 && (t = ""), n === void 0 && (n = {}), t instanceof e) return t;
		typeof t == "number" && (t = Qb(t)), this.originalInput = t;
		var r = e8(t);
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
		return this.a = Rb(e), this.roundA = Math.round(100 * this.a) / 100, this;
	}, e.prototype.isMonochrome = function() {
		return this.toHsl().s === 0;
	}, e.prototype.toHsv = function() {
		var e = Gb(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			v: e.v,
			a: this.a
		};
	}, e.prototype.toHsvString = function() {
		var e = Gb(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.v * 100);
		return this.a === 1 ? `hsv(${t}, ${n}%, ${r}%)` : `hsva(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHsl = function() {
		var e = Hb(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			l: e.l,
			a: this.a
		};
	}, e.prototype.toHslString = function() {
		var e = Hb(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.l * 100);
		return this.a === 1 ? `hsl(${t}, ${n}%, ${r}%)` : `hsla(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHex = function(e) {
		return e === void 0 && (e = !1), qb(this.r, this.g, this.b, e);
	}, e.prototype.toHexString = function(e) {
		return e === void 0 && (e = !1), "#" + this.toHex(e);
	}, e.prototype.toHex8 = function(e) {
		return e === void 0 && (e = !1), Jb(this.r, this.g, this.b, this.a, e);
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
			return `${Math.round(Pb(e, 255) * 100)}%`;
		};
		return {
			r: e(this.r),
			g: e(this.g),
			b: e(this.b),
			a: this.a
		};
	}, e.prototype.toPercentageRgbString = function() {
		var e = function(e) {
			return Math.round(Pb(e, 255) * 100);
		};
		return this.a === 1 ? `rgb(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%)` : `rgba(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%, ${this.roundA})`;
	}, e.prototype.toName = function() {
		if (this.a === 0) return "transparent";
		if (this.a < 1) return !1;
		for (var e = "#" + qb(this.r, this.g, this.b, !1), t = 0, n = Object.entries($b); t < n.length; t++) {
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
		return n.l += t / 100, n.l = Fb(n.l), new e(n);
	}, e.prototype.brighten = function(t) {
		t === void 0 && (t = 10);
		var n = this.toRgb();
		return n.r = Math.max(0, Math.min(255, n.r - Math.round(255 * -(t / 100)))), n.g = Math.max(0, Math.min(255, n.g - Math.round(255 * -(t / 100)))), n.b = Math.max(0, Math.min(255, n.b - Math.round(255 * -(t / 100)))), new e(n);
	}, e.prototype.darken = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.l -= t / 100, n.l = Fb(n.l), new e(n);
	}, e.prototype.tint = function(e) {
		return e === void 0 && (e = 10), this.mix("white", e);
	}, e.prototype.shade = function(e) {
		return e === void 0 && (e = 10), this.mix("black", e);
	}, e.prototype.desaturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s -= t / 100, n.s = Fb(n.s), new e(n);
	}, e.prototype.saturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s += t / 100, n.s = Fb(n.s), new e(n);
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
function c8(...e) {
	return new s8(...e);
}
function l8(e, t) {
	let n = e && e.a, r;
	r = e && e.hsl ? c8(e.hsl) : e && e.hex && e.hex.length > 0 ? c8(e.hex) : e && e.hsv ? c8(e.hsv) : e && e.rgba ? c8(e.rgba) : e && e.rgb ? c8(e.rgb) : c8(e), r && (r._a === void 0 || r._a === null) && r.setAlpha(n || r.getAlpha());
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
var u8 = {
	model: {
		prop: "modelValue",
		event: "update:modelValue"
	},
	props: ["modelValue"],
	data() {
		return { val: l8(this.modelValue) };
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
		this.val = l8(e);
	} },
	methods: {
		colorChange(e, t) {
			this.oldHue = this.colors.hsl.h, this.colors = l8(e, t || this.oldHue);
		},
		isValidHex(e) {
			return c8(e).isValid;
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
			return c8(e).getAlpha() === 0;
		}
	}
}, d8 = {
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
}, f8 = { class: "vc-editable-input" }, p8 = ["aria-labelledby"], m8 = ["id", "for"], h8 = { class: "vc-input__desc" };
wb(".vc-editable-input{position:relative}.vc-input__input{border:0;outline:none;padding:0}.vc-input__label{text-transform:capitalize}"), d8.render = function(e, t, r, i, a, o) {
	return X(), U("div", f8, [
		Z(n("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.val = e,
			"aria-labelledby": o.labelId,
			class: "vc-input__input",
			onKeydown: t[1] ||= (...e) => o.handleKeyDown && o.handleKeyDown(...e),
			onInput: t[2] ||= (...e) => o.update && o.update(...e)
		}, null, 40, p8), [[D, o.val]]),
		n("span", {
			id: o.labelId,
			for: r.label,
			class: "vc-input__label"
		}, K(o.labelSpanText), 9, m8),
		n("span", h8, K(r.desc), 1)
	]);
}, d8.__file = "src/components/editable-input/editable-input.vue", d8.install = Tb;
// node_modules/@ckpack/vue-color/libs/utils/utils.js
function g8(e, t, n) {
	return t < n ? e < t ? t : e > n ? n : e : e < n ? n : e > t ? t : e;
}
// node_modules/@ckpack/vue-color/libs/components/saturation/index.js
var _8 = {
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
			let r = n.clientWidth, i = n.clientHeight, a = n.getBoundingClientRect().left + window.pageXOffset, o = n.getBoundingClientRect().top + window.pageYOffset, s = e.pageX || (e.touches ? e.touches[0].pageX : 0), c = e.pageY || (e.touches ? e.touches[0].pageY : 0), l = g8(s - a, 0, r), u = g8(c - o, 0, i), d = l / r, f = g8(-(u / i) + 1, 0, 1);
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
}, v8 = /*#__PURE__*/ n("div", { class: "vc-saturation--white" }, null, -1), y8 = /*#__PURE__*/ n("div", { class: "vc-saturation--black" }, null, -1), b8 = [/* @__PURE__ */ n("div", { class: "vc-saturation-circle" }, null, -1)];
wb(".vc-saturation,.vc-saturation--black,.vc-saturation--white{bottom:0;cursor:pointer;left:0;position:absolute;right:0;top:0}.vc-saturation--white{background:linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.vc-saturation--black{background:linear-gradient(0deg,#000,transparent)}.vc-saturation-pointer{cursor:pointer;position:absolute}.vc-saturation-circle{border-radius:50%;box-shadow:0 0 0 1.5px #fff,inset 0 0 1px 1px rgba(0,0,0,.3),0 0 1px 2px rgba(0,0,0,.4);cursor:head;height:4px;transform:translate(-2px,-2px);width:4px}"), _8.render = function(e, t, r, i, a, o) {
	return X(), U("div", {
		ref: "container",
		class: "vc-saturation",
		style: Ve({ background: o.bgColor }),
		onMousedown: t[0] ||= (...e) => o.handleMouseDown && o.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => o.handleChange && o.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => o.handleChange && o.handleChange(...e)
	}, [
		v8,
		y8,
		n("div", {
			class: "vc-saturation-pointer",
			style: Ve({
				top: o.pointerTop,
				left: o.pointerLeft
			})
		}, b8, 4)
	], 36);
}, _8.__file = "src/components/saturation/saturation.vue", _8.install = Tb;
// node_modules/@ckpack/vue-color/libs/components/hue/index.js
var x8 = {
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
}, S8 = ["aria-valuenow"], C8 = [/* @__PURE__ */ n("div", { class: "vc-hue-picker" }, null, -1)];
wb(".vc-hue{border-radius:2px;bottom:0;left:0;position:absolute;right:0;top:0}.vc-hue--horizontal{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue--vertical{background:linear-gradient(0deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue-container{cursor:pointer;height:100%;margin:0 2px;position:relative}.vc-hue-pointer{position:absolute;z-index:2}.vc-hue-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), x8.render = function(e, t, r, i, a, o) {
	return X(), U("div", { class: J(["vc-hue", [o.directionClass]]) }, [n("div", {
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
		style: Ve({
			top: o.pointerTop,
			left: o.pointerLeft
		}),
		role: "presentation"
	}, C8, 4)], 40, S8)], 2);
}, x8.__file = "src/components/hue/hue.vue", x8.install = Tb;
// node_modules/@ckpack/vue-color/libs/components/chrome/index.js
var w8 = {
	name: "Chrome",
	components: {
		Saturation: _8,
		Hue: x8,
		Alpha: Ab,
		EdIn: d8,
		Checkboard: Db
	},
	mixins: [u8],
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
}, T8 = { class: "vc-chrome-saturation-wrap" }, E8 = { class: "vc-chrome-body" }, D8 = { class: "vc-chrome-controls" }, O8 = { class: "vc-chrome-color-wrap" }, k8 = ["aria-label"], A8 = { class: "vc-chrome-sliders" }, j8 = { class: "vc-chrome-hue-wrap" }, M8 = {
	key: 0,
	class: "vc-chrome-alpha-wrap"
}, N8 = {
	key: 0,
	class: "vc-chrome-fields-wrap"
}, P8 = { class: "vc-chrome-fields" }, F8 = { class: "vc-chrome-field" }, I8 = { class: "vc-chrome-fields" }, L8 = { class: "vc-chrome-field" }, R8 = { class: "vc-chrome-field" }, z8 = { class: "vc-chrome-field" }, B8 = {
	key: 0,
	class: "vc-chrome-field"
}, V8 = { class: "vc-chrome-fields" }, H8 = { class: "vc-chrome-field" }, U8 = { class: "vc-chrome-field" }, W8 = { class: "vc-chrome-field" }, G8 = {
	key: 0,
	class: "vc-chrome-field"
}, K8 = { class: "vc-chrome-toggle-icon" }, q8 = [/* @__PURE__ */ n("path", {
	fill: "#333",
	d: "M12,18.17L8.83,15L7.42,16.41L12,21L16.59,16.41L15.17,15M12,5.83L15.17,9L16.58,7.59L12,3L7.41,7.59L8.83,9L12,5.83Z"
}, null, -1)], J8 = { class: "vc-chrome-toggle-icon-highlight" };
// node_modules/@nextcloud/vue/dist/chunks/colors.mjs
wb(".vc-chrome{background:#fff;background-color:#fff;border-radius:2px;box-shadow:0 0 2px rgba(0,0,0,.3),0 4px 8px rgba(0,0,0,.3);box-sizing:initial;font-family:Menlo;width:225px}.vc-chrome-controls{display:flex}.vc-chrome-color-wrap{position:relative;width:36px}.vc-chrome-active-color{border-radius:15px;height:30px;overflow:hidden;position:relative;width:30px;z-index:1}.vc-chrome-color-wrap .vc-checkerboard{background-size:auto;border-radius:15px;height:30px;width:30px}.vc-chrome-sliders{flex:1}.vc-chrome-fields-wrap{display:flex;padding-top:16px}.vc-chrome-fields{display:flex;flex:1;margin-left:-6px}.vc-chrome-field{padding-left:6px;width:100%}.vc-chrome-toggle-btn{position:relative;text-align:right;width:32px}.vc-chrome-toggle-icon{cursor:pointer;margin-right:-4px;margin-top:12px;position:relative;z-index:2}.vc-chrome-toggle-icon-highlight{background:#eee;border-radius:4px;height:28px;left:12px;position:absolute;top:10px;width:24px}.vc-chrome-hue-wrap{margin-bottom:8px}.vc-chrome-alpha-wrap,.vc-chrome-hue-wrap{height:10px;position:relative}.vc-chrome-alpha-wrap .vc-alpha-gradient,.vc-chrome-hue-wrap .vc-hue{border-radius:2px}.vc-chrome-alpha-wrap .vc-alpha-picker,.vc-chrome-hue-wrap .vc-hue-picker{background-color:#f8f8f8;border-radius:6px;box-shadow:0 1px 4px 0 rgba(0,0,0,.37);height:12px;transform:translate(-6px,-2px);width:12px}.vc-chrome-body{background-color:#fff;padding:16px 16px 12px}.vc-chrome-saturation-wrap{border-radius:2px 2px 0 0;overflow:hidden;padding-bottom:55%;position:relative;width:100%}.vc-chrome-saturation-wrap .vc-saturation-circle{height:12px;width:12px}.vc-chrome-fields .vc-input__input{border:none;border-radius:2px;box-shadow:inset 0 0 0 1px #dadada;color:#333;font-size:11px;height:21px;text-align:center;width:100%}.vc-chrome-fields .vc-input__label{color:#969696;display:block;font-size:11px;line-height:11px;margin-top:12px;text-align:center;text-transform:uppercase}.vc-chrome__disable-alpha .vc-chrome-active-color{height:18px;width:18px}.vc-chrome__disable-alpha .vc-chrome-color-wrap{width:30px}.vc-chrome__disable-alpha .vc-chrome-hue-wrap{margin-bottom:4px;margin-top:4px}"), w8.render = function(e, t, r, i, a, o) {
	let s = Se("Saturation"), c = Se("Checkboard"), l = Se("Hue"), u = Se("Alpha"), d = Se("EdIn");
	return X(), U("div", {
		role: "application",
		"aria-label": "Chrome color picker",
		class: J(["vc-chrome", [r.disableAlpha ? "vc-chrome__disable-alpha" : ""]])
	}, [n("div", T8, [R(s, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), n("div", E8, [n("div", D8, [n("div", O8, [n("div", {
		"aria-label": `current color is ${e.colors.hex}`,
		class: "vc-chrome-active-color",
		style: Ve({ background: o.activeColor })
	}, null, 12, k8), r.disableAlpha ? Y("v-if", !0) : (X(), z(c, { key: 0 }))]), n("div", A8, [n("div", j8, [R(l, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), r.disableAlpha ? Y("v-if", !0) : (X(), U("div", M8, [R(u, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]))])]), r.disableFields ? Y("v-if", !0) : (X(), U("div", N8, [
		Z(n("div", P8, [Y(" hex "), n("div", F8, [o.hasAlpha ? Y("v-if", !0) : (X(), z(d, {
			key: 0,
			label: "hex",
			value: e.colors.hex,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])), o.hasAlpha ? (X(), z(d, {
			key: 1,
			label: "hex",
			value: e.colors.hex8,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])) : Y("v-if", !0)])], 512), [[Ct, a.fieldsIndex === "hex"]]),
		Z(n("div", I8, [
			Y(" rgba "),
			n("div", L8, [R(d, {
				label: "r",
				value: e.colors.rgba.r,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", R8, [R(d, {
				label: "g",
				value: e.colors.rgba.g,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", z8, [R(d, {
				label: "b",
				value: e.colors.rgba.b,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? Y("v-if", !0) : (X(), U("div", B8, [R(d, {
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
		], 512), [[Ct, ["rgb", "rgba"].includes(a.fieldsIndex)]]),
		Z(n("div", V8, [
			Y(" hsla "),
			n("div", H8, [R(d, {
				label: "h",
				value: o.hsl.h,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", U8, [R(d, {
				label: "s",
				value: o.hsl.s,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", W8, [R(d, {
				label: "l",
				value: o.hsl.l,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? Y("v-if", !0) : (X(), U("div", G8, [R(d, {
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
		], 512), [[Ct, ["hsl", "hsla"].includes(a.fieldsIndex)]]),
		Y(" btn "),
		n("div", {
			class: "vc-chrome-toggle-btn",
			role: "button",
			"aria-label": "Change another color definition",
			onClick: t[3] ||= (...e) => o.toggleViews && o.toggleViews(...e)
		}, [n("div", K8, [(X(), U("svg", {
			style: {
				width: "24px",
				height: "24px"
			},
			viewBox: "0 0 24 24",
			onMouseover: t[0] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseenter: t[1] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseout: t[2] ||= (...e) => o.hideHighlight && o.hideHighlight(...e)
		}, q8, 32))]), Z(n("div", J8, null, 512), [[Ct, a.highlight]])]),
		Y(" btn ")
	]))])], 2);
}, w8.__file = "src/components/chrome/chrome.vue", w8.install = Tb, e(vt);
var Y8 = class {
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
}, X8 = new Y8(182, 70, 157, B("Purple")), Z8 = new Y8(221, 203, 85, B("Gold")), Q8 = new Y8(0, 130, 201, B("Nextcloud blue")), $8 = new Y8(0, 0, 0, B("Black")), ex = new Y8(255, 255, 255, B("White")), tx = [
	X8,
	new Y8(191, 103, 139, B("Rosy brown")),
	new Y8(201, 136, 121, B("Feldspar")),
	new Y8(211, 169, 103, B("Whiskey")),
	Z8,
	new Y8(165, 184, 114, B("Olivine")),
	new Y8(110, 166, 143, B("Acapulco")),
	new Y8(55, 148, 172, B("Boston Blue")),
	Q8,
	new Y8(45, 115, 190, B("Mariner")),
	new Y8(91, 100, 179, B("Blue Violet")),
	new Y8(136, 85, 168, B("Deluge"))
];
// node_modules/@nextcloud/vue/dist/chunks/NcColorPicker.mjs
e(Mt);
var nx = ["aria-label"], rx = {
	key: 0,
	class: "color-picker__simple"
}, ix = [
	"aria-label",
	"name",
	"checked",
	"onClick"
], ax = ["title"], ox = [
	"aria-label",
	"name",
	"checked"
], sx = {
	key: 0,
	class: "color-picker__navigation"
}, cx = /* @__PURE__ */ bt(/* @__PURE__ */ G({
	__name: "NcColorPicker",
	props: /* @__PURE__ */ Xe({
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
	emits: /* @__PURE__ */ Xe(["submit", "closed"], ["update:modelValue", "update:open"]),
	setup(e, { emit: t }) {
		let r = le(e, "modelValue"), i = le(e, "open"), a = e, o = t, s = /^#([a-f0-9]{3}|[a-f0-9]{6})$/i, c = se(), l = E(!1), d = j(() => {
			let e = a.palette;
			for (let t of e) if (typeof t == "string" && !t.match(s) || typeof t == "object" && !t.color?.match(s)) {
				ot.error("[NcColorPicker] Invalid palette passed", { color: t }), e = [];
				break;
			}
			return e.length === 0 && (e = a.clearable ? [
				...tx,
				$8,
				ex
			] : [...tx]), e.map((e) => ({
				color: typeof e == "object" ? e.color : e,
				name: typeof e == "object" && e.name ? e.name : B("A color with a HEX value {hex}", { hex: typeof e == "string" ? e : e.color })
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
			return g(e) > .5 ? $8.color : ex.color;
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
		return (t, a) => (X(), z(W(ct), {
			shown: i.value,
			"onUpdate:shown": a[3] ||= (e) => i.value = e,
			container: e.container,
			popupRole: "dialog",
			onApplyHide: a[4] ||= (e) => o("closed")
		}, {
			trigger: M((e) => [zt(t.$slots, "default", it(Ge(e)), void 0, !0)]),
			default: M((t) => [n("div", {
				role: "dialog",
				class: J(["color-picker", {
					"color-picker--advanced-fields": l.value && e.advancedFields,
					"color-picker--clearable": e.clearable
				}]),
				"aria-modal": "true",
				"aria-label": W(B)("Color picker")
			}, [R(Oe, {
				name: "slide",
				mode: "out-in"
			}, {
				default: M(() => [l.value ? (X(), z(W(w8), {
					key: 1,
					class: "color-picker__advanced",
					disableAlpha: "",
					disableFields: !e.advancedFields,
					modelValue: r.value ?? "#000000",
					"onUpdate:modelValue": m
				}, null, 8, ["disableFields", "modelValue"])) : (X(), U("div", rx, [(X(!0), U(F, null, u(d.value, ({ color: e, name: t }, i) => (X(), U("label", {
					key: i,
					class: J(["color-picker__simple-color-circle", { "color-picker__simple-color-circle--active": e === r.value }]),
					style: Ve({
						backgroundColor: e,
						color: h(e)
					})
				}, [e === r.value ? (X(), z(W(Je), {
					key: 0,
					path: W(b)
				}, null, 8, ["path"])) : Y("", !0), n("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": t,
					name: `color-picker-${W(c)}`,
					checked: e === r.value,
					onClick: (t) => p(e)
				}, null, 8, ix)], 6))), 128)), e.clearable ? (X(), U("label", {
					key: 0,
					class: "color-picker__clear",
					title: W(B)("No color")
				}, [R(W(Je), {
					size: r.value ? 28 : 34,
					path: W(xt)
				}, null, 8, ["size", "path"]), n("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": W(B)("No color"),
					name: `color-picker-${W(c)}`,
					checked: !r.value,
					onClick: a[0] ||= (e) => r.value = void 0
				}, null, 8, ox)], 8, ax)) : Y("", !0)]))]),
				_: 1
			}), e.paletteOnly ? Y("", !0) : (X(), U("div", sx, [l.value ? (X(), z(W(V), {
				key: 0,
				"aria-label": W(B)("Back"),
				title: W(B)("Back"),
				variant: "tertiary",
				onClick: a[1] ||= (e) => l.value = !1
			}, {
				icon: M(() => [R(W(Je), {
					directional: "",
					path: W(Ce)
				}, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])) : (X(), z(W(V), {
				key: 1,
				"aria-label": W(B)("More options"),
				title: W(B)("More options"),
				variant: "tertiary",
				onClick: a[2] ||= (e) => l.value = !0
			}, {
				icon: M(() => [R(W(Je), { path: W(Ne) }, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])), R(W(V), {
				variant: "primary",
				onClick: (e) => f(t.hide)
			}, {
				default: M(() => [H(K(W(B)("Choose")), 1)]),
				_: 1
			}, 8, ["onClick"])]))], 10, nx)]),
			_: 3
		}, 8, ["shown", "container"]));
	}
}), [["__scopeId", "data-v-fab7cffe"]]);
// src/utils/infoFields.ts
function lx(e, t, n) {
	let r = e.filter((e) => e !== t);
	return n ? r : [...r, t];
}
// node_modules/vue-material-design-icons/OfficeBuilding.vue
var ux = {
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
}, dx = ["aria-hidden", "aria-label"], fx = [
	"fill",
	"width",
	"height"
], px = { key: 0 };
function mx(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon office-building-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", px, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M5,3V21H11V17.5H13V21H19V3H5M7,5H9V7H7V5M11,5H13V7H11V5M15,5H17V7H15V5M7,9H9V11H7V9M11,9H13V11H11V9M15,9H17V11H15V9M7,13H9V15H7V13M11,13H13V15H11V13M15,13H17V15H15V13M7,17H9V19H7V17M15,17H17V19H15V17Z" }, null, -1)], 8, fx))], 16, dx);
}
var hx = /*#__PURE__*/ Q(ux, [["render", mx]]), gx = {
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
}, _x = ["aria-hidden", "aria-label"], vx = [
	"fill",
	"width",
	"height"
], yx = { key: 0 };
function bx(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bank-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", yx, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M11.5,1L2,6V8H21V6M16,10V17H19V10M2,22H21V19H2M10,10V17H13V10M4,10V17H7V10H4Z" }, null, -1)], 8, vx))], 16, _x);
}
var xx = /*#__PURE__*/ Q(gx, [["render", bx]]), Sx = {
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
}, Cx = ["aria-hidden", "aria-label"], wx = [
	"fill",
	"width",
	"height"
], Tx = { key: 0 };
function Ex(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon palette-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Tx, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z" }, null, -1)], 8, wx))], 16, Cx);
}
var Dx = /*#__PURE__*/ Q(Sx, [["render", Ex]]), Ox = {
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
}, kx = ["aria-hidden", "aria-label"], Ax = [
	"fill",
	"width",
	"height"
], jx = { key: 0 };
function Mx(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-sign-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", jx, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19.7 12.9L14 18.6H11.7V16.3L17.4 10.6L19.7 12.9M23.1 12.1C23.1 12.4 22.8 12.7 22.5 13L20 15.5L19.1 14.6L21.7 12L21.1 11.4L20.4 12.1L18.1 9.8L20.3 7.7C20.5 7.5 20.9 7.5 21.2 7.7L22.6 9.1C22.8 9.3 22.8 9.7 22.6 10C22.4 10.2 22.2 10.4 22.2 10.6C22.2 10.8 22.4 11 22.6 11.2C22.9 11.5 23.2 11.8 23.1 12.1M3 20V4H10V9H15V10.5L17 8.5V8L11 2H3C1.9 2 1 2.9 1 4V20C1 21.1 1.9 22 3 22H15C16.1 22 17 21.1 17 20H3M11 17.1C10.8 17.1 10.6 17.2 10.5 17.2L10 15H8.5L6.4 16.7L7 14H5.5L4.5 19H6L8.9 16.4L9.5 18.7H10.5L11 18.6V17.1Z" }, null, -1)], 8, Ax))], 16, kx);
}
var Nx = /*#__PURE__*/ Q(Ox, [["render", Mx]]), Px = {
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
}, Fx = ["aria-hidden", "aria-label"], Ix = [
	"fill",
	"width",
	"height"
], Lx = { key: 0 };
function Rx(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon text-box-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Lx, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z" }, null, -1)], 8, Ix))], 16, Fx);
}
var zx = /*#__PURE__*/ Q(Px, [["render", Rx]]), Bx = {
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
}, Vx = ["aria-hidden", "aria-label"], Hx = [
	"fill",
	"width",
	"height"
], Ux = { key: 0 };
function Wx(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon percent-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Ux, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M18.5,3.5L3.5,18.5L5.5,20.5L20.5,5.5M7,4A3,3 0 0,0 4,7A3,3 0 0,0 7,10A3,3 0 0,0 10,7A3,3 0 0,0 7,4M17,14A3,3 0 0,0 14,17A3,3 0 0,0 17,20A3,3 0 0,0 20,17A3,3 0 0,0 17,14Z" }, null, -1)], 8, Hx))], 16, Vx);
}
var Gx = /*#__PURE__*/ Q(Bx, [["render", Wx]]), Kx = {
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
}, qx = ["aria-hidden", "aria-label"], Jx = [
	"fill",
	"width",
	"height"
], Yx = { key: 0 };
function Xx(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon credit-card-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Yx, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M20,8H4V6H20M20,18H4V12H20M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, Jx))], 16, qx);
}
var Zx = /*#__PURE__*/ Q(Kx, [["render", Xx]]), Qx = {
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
}, $x = ["aria-hidden", "aria-label"], e5 = [
	"fill",
	"width",
	"height"
], t5 = { key: 0 };
function n5(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon email-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", t5, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M22 6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6M20 6L12 11L4 6H20M20 18H4V8L12 13L20 8V18Z" }, null, -1)], 8, e5))], 16, $x);
}
var r5 = /*#__PURE__*/ Q(Qx, [["render", n5]]), i5 = {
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
}, a5 = ["aria-hidden", "aria-label"], o5 = [
	"fill",
	"width",
	"height"
], s5 = { key: 0 };
function c5(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon server-network-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", s5, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z" }, null, -1)], 8, o5))], 16, a5);
}
var l5 = /*#__PURE__*/ Q(i5, [["render", c5]]), u5 = {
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
}, d5 = ["aria-hidden", "aria-label"], f5 = [
	"fill",
	"width",
	"height"
], p5 = { key: 0 };
function m5(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon email-sync-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", p5, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M3 4C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H13.5A6.5 6.5 0 0 1 13 18H3V8L11 13L19 8V11A6.5 6.5 0 0 1 19.5 11A6.5 6.5 0 0 1 21 11.18V6C21 4.9 20.1 4 19 4H3M3 6H19L11 11L3 6M19 12L16.75 14.25L19 16.5V15C20.38 15 21.5 16.12 21.5 17.5C21.5 17.9 21.41 18.28 21.24 18.62L22.33 19.71C22.75 19.08 23 18.32 23 17.5C23 15.29 21.21 13.5 19 13.5V12M15.67 15.29C15.25 15.92 15 16.68 15 17.5C15 19.71 16.79 21.5 19 21.5V23L21.25 20.75L19 18.5V20C17.62 20 16.5 18.88 16.5 17.5C16.5 17.1 16.59 16.72 16.76 16.38L15.67 15.29Z" }, null, -1)], 8, f5))], 16, d5);
}
var h5 = /*#__PURE__*/ Q(u5, [["render", m5]]), g5 = {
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
}, _5 = ["aria-hidden", "aria-label"], v5 = [
	"fill",
	"width",
	"height"
], y5 = { key: 0 };
function b5(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon folder-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", y5, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M20,18H4V8H20M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z" }, null, -1)], 8, v5))], 16, _5);
}
var x5 = /*#__PURE__*/ Q(g5, [["render", b5]]), S5 = {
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
}, C5 = ["aria-hidden", "aria-label"], w5 = [
	"fill",
	"width",
	"height"
], T5 = { key: 0 };
function E5(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon shield-account-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", T5, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,3.18L19,6.3V11.22C19,12.92 18.5,14.65 17.65,16.17C16,14.94 13.26,14.5 12,14.5C10.74,14.5 8,14.94 6.35,16.17C5.5,14.65 5,12.92 5,11.22V6.3L12,3.18M12,6A3.5,3.5 0 0,0 8.5,9.5A3.5,3.5 0 0,0 12,13A3.5,3.5 0 0,0 15.5,9.5A3.5,3.5 0 0,0 12,6M12,8A1.5,1.5 0 0,1 13.5,9.5A1.5,1.5 0 0,1 12,11A1.5,1.5 0 0,1 10.5,9.5A1.5,1.5 0 0,1 12,8M12,16.5C13.57,16.5 15.64,17.11 16.53,17.84C15.29,19.38 13.7,20.55 12,21C10.3,20.55 8.71,19.38 7.47,17.84C8.37,17.11 10.43,16.5 12,16.5Z" }, null, -1)], 8, w5))], 16, C5);
}
var D5 = /*#__PURE__*/ Q(S5, [["render", E5]]), O5 = {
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
}, k5 = ["aria-hidden", "aria-label"], A5 = [
	"fill",
	"width",
	"height"
], j5 = { key: 0 };
function M5(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon key-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", j5, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M21 18H15V15H13.3C12.2 17.4 9.7 19 7 19C3.1 19 0 15.9 0 12S3.1 5 7 5C9.7 5 12.2 6.6 13.3 9H24V15H21V18M17 16H19V13H22V11H11.9L11.7 10.3C11 8.3 9.1 7 7 7C4.2 7 2 9.2 2 12S4.2 17 7 17C9.1 17 11 15.7 11.7 13.7L11.9 13H17V16M7 15C5.3 15 4 13.7 4 12S5.3 9 7 9 10 10.3 10 12 8.7 15 7 15M7 11C6.4 11 6 11.4 6 12S6.4 13 7 13 8 12.6 8 12 7.6 11 7 11Z" }, null, -1)], 8, A5))], 16, k5);
}
var N5 = /*#__PURE__*/ Q(O5, [["render", M5]]), P5 = {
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
}, F5 = ["aria-hidden", "aria-label"], I5 = [
	"fill",
	"width",
	"height"
], L5 = { key: 0 };
function R5(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon robot-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", L5, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2M7.5,13A2.5,2.5 0 0,0 5,15.5A2.5,2.5 0 0,0 7.5,18A2.5,2.5 0 0,0 10,15.5A2.5,2.5 0 0,0 7.5,13M16.5,13A2.5,2.5 0 0,0 14,15.5A2.5,2.5 0 0,0 16.5,18A2.5,2.5 0 0,0 19,15.5A2.5,2.5 0 0,0 16.5,13Z" }, null, -1)], 8, I5))], 16, F5);
}
var z5 = /*#__PURE__*/ Q(P5, [["render", R5]]), B5 = () => ic("/api-keys"), V5 = (e, t, n = null) => ac("/api-keys", { data: {
	name: e,
	scopes: t,
	rateLimit: n
} }), H5 = (e) => cc(`/api-keys/${e}`);
// src/apiKeyScopes.ts
function U5() {
	let e = Rt("rechnungswerk", "apiKeyScopes", []);
	return Array.isArray(e) ? e.filter((e) => typeof e == "string") : [];
}
// src/components/ApiKeysSection.vue?vue&type=script&setup=true&lang.ts
var W5 = { class: "rw-api-keys" }, G5 = { class: "rw-hint" }, K5 = { class: "rw-api-keys__plaintext" }, q5 = {
	key: 2,
	class: "rw-api-keys__wrap"
}, J5 = { class: "rw-api-keys__table" }, Y5 = { class: "rw-api-keys__actions-head" }, X5 = {
	key: 3,
	class: "rw-hint"
}, Z5 = { class: "rw-api-keys__modal" }, Q5 = { class: "field" }, $5 = ["placeholder"], e7 = { class: "rw-hint" }, t7 = { class: "field" }, n7 = ["value"], r7 = { class: "field" }, i7 = ["placeholder"], a7 = { class: "rw-api-keys__actions" }, o7 = 1e4, s7 = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "ApiKeysSection",
	setup(e) {
		let t = U5(), r = {
			"invoices:create": O("rechnungswerk", "Rechnungen anlegen"),
			"invoices:commit": O("rechnungswerk", "Festschreiben"),
			"invoices:send": O("rechnungswerk", "Versenden"),
			"invoices:pay": O("rechnungswerk", "Als bezahlt markieren"),
			"invoices:cancel": O("rechnungswerk", "Stornieren"),
			"invoices:read": O("rechnungswerk", "Rechnungen lesen"),
			"invoices:pdf": O("rechnungswerk", "PDF abrufen"),
			"invoices:delete": O("rechnungswerk", "Eigene Entwürfe löschen"),
			"mandates:create": O("rechnungswerk", "Mandate anlegen"),
			"mandates:read": O("rechnungswerk", "Alle Mandate lesen"),
			"mandates:revoke": O("rechnungswerk", "Selbst angelegte Mandate widerrufen"),
			"recurring:read": O("rechnungswerk", "Serienrechnungen lesen"),
			"recurring:write": O("rechnungswerk", "Serienrechnungen verwalten")
		}, i = E([]), a = E(!1), o = E(""), s = E([]), c = E(""), l = E(!1), d = E(""), f = E(""), p = E(!1), m = E(""), h = E(!1), g = E(null), _ = E(null), v = j(() => o.value.trim() !== "" && s.value.length > 0);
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
				i.value = await B5(), d.value = "";
			} catch (e) {
				d.value = e.message ?? O("rechnungswerk", "API-Schlüssel konnten nicht geladen werden.");
			}
		}
		async function S() {
			l.value = !0, f.value = "", p.value = !1;
			try {
				let e = c.value === "" ? null : Number(c.value), t = await V5(o.value.trim(), [...s.value], e);
				m.value = t.plaintext, h.value = !1, a.value = !1, o.value = "", s.value = [], c.value = "", await x();
			} catch (e) {
				let { message: t, werkplusLimit: n } = e;
				f.value = t ?? O("rechnungswerk", "Anlegen fehlgeschlagen."), p.value = n === !0;
			} finally {
				l.value = !1;
			}
		}
		async function te() {
			let e = g.value;
			if (g.value = null, e !== null) {
				l.value = !0;
				try {
					await H5(e), await x();
				} catch (e) {
					d.value = e.message ?? O("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					l.value = !1;
				}
			}
		}
		async function C() {
			try {
				await navigator.clipboard.writeText(m.value);
			} catch {}
			h.value = !0;
		}
		return Ut(x), (e, r) => (X(), U("div", W5, [
			n("p", G5, K(W(O)("rechnungswerk", "Ein API-Schlüssel erlaubt anderen Programmen Zugriff auf diese RechnungsWerk-Instanz, ohne eine Anmeldung. Der Schlüssel wird nur einmalig angezeigt.")), 1),
			d.value ? (X(), z(W($), {
				key: 0,
				type: "error",
				text: d.value
			}, null, 8, ["text"])) : Y("", !0),
			m.value ? (X(), z(W($), {
				key: 1,
				type: "success"
			}, {
				default: M(() => [
					n("p", null, K(W(O)("rechnungswerk", "Das ist dein neuer API-Schlüssel:")), 1),
					n("p", null, [n("code", K5, K(m.value), 1)]),
					n("p", null, K(W(O)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er wird nie wieder angezeigt.")), 1),
					R(W(V), { onClick: C }, {
						default: M(() => [H(K(h.value ? W(O)("rechnungswerk", "Kopiert") : W(O)("rechnungswerk", "Kopieren")), 1)]),
						_: 1
					})
				]),
				_: 1
			})) : Y("", !0),
			i.value.length > 0 ? (X(), U("div", q5, [n("table", J5, [n("thead", null, [n("tr", null, [
				n("th", null, K(W(O)("rechnungswerk", "Name")), 1),
				n("th", null, K(W(O)("rechnungswerk", "Schlüssel")), 1),
				n("th", null, K(W(O)("rechnungswerk", "Rechte")), 1),
				n("th", null, K(W(O)("rechnungswerk", "Anfragen pro Minute")), 1),
				n("th", null, K(W(O)("rechnungswerk", "Zuletzt verwendet")), 1),
				n("th", null, [n("span", Y5, K(W(O)("rechnungswerk", "Aktionen")), 1)])
			])]), n("tbody", null, [(X(!0), U(F, null, u(i.value, (e) => (X(), U("tr", {
				key: e.id,
				class: J({ "rw-api-keys__row--revoked": e.revokedAt !== null })
			}, [
				n("td", null, K(e.name), 1),
				n("td", null, [n("code", null, K(e.keyPrefix) + "…", 1)]),
				n("td", null, K(ee(e.scopes).join(", ")), 1),
				n("td", null, K(e.rateLimit ?? W(O)("rechnungswerk", "Standard (60)")), 1),
				n("td", null, [e.revokedAt === null ? e.lastUsedAt ? (X(), U(F, { key: 1 }, [H(K(b(e.lastUsedAt)), 1)], 64)) : (X(), U(F, { key: 2 }, [H(K(W(O)("rechnungswerk", "nie")), 1)], 64)) : (X(), U(F, { key: 0 }, [H(K(W(O)("rechnungswerk", "Widerrufen")), 1)], 64))]),
				n("td", null, [e.revokedAt === null ? (X(), z(W(V), {
					key: 0,
					variant: "tertiary",
					disabled: l.value,
					onClick: (t) => g.value = e.id
				}, {
					default: M(() => [H(K(W(O)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])) : Y("", !0)])
			], 2))), 128))])])])) : (X(), U("p", X5, K(W(O)("rechnungswerk", "Noch kein API-Schlüssel angelegt.")), 1)),
			R(W(V), {
				variant: "primary",
				disabled: l.value,
				onClick: r[0] ||= (e) => a.value = !0
			}, {
				default: M(() => [H(K(W(O)("rechnungswerk", "API-Schlüssel anlegen")), 1)]),
				_: 1
			}, 8, ["disabled"]),
			a.value ? (X(), z(W(Ht), {
				key: 4,
				name: W(O)("rechnungswerk", "API-Schlüssel anlegen"),
				onClose: r[5] ||= (e) => a.value = !1
			}, {
				default: M(() => [n("div", Z5, [
					n("h3", null, K(W(O)("rechnungswerk", "API-Schlüssel anlegen")), 1),
					n("label", Q5, [
						n("span", null, K(W(O)("rechnungswerk", "Name")), 1),
						Z(n("input", {
							ref_key: "nameInput",
							ref: _,
							"onUpdate:modelValue": r[1] ||= (e) => o.value = e,
							class: "input",
							type: "text",
							maxlength: "64",
							placeholder: W(O)("rechnungswerk", "z. B. WerkPlus")
						}, null, 8, $5), [[D, o.value]]),
						n("span", e7, K(W(O)("rechnungswerk", "Der Name ist im Protokoll für alle App-Nutzer sichtbar.")), 1)
					]),
					n("div", t7, [n("span", null, K(W(O)("rechnungswerk", "Rechte")), 1), (X(!0), U(F, null, u(W(t), (e) => (X(), U("label", {
						key: e,
						class: "rw-api-keys__scope"
					}, [Z(n("input", {
						"onUpdate:modelValue": r[2] ||= (e) => s.value = e,
						type: "checkbox",
						value: e
					}, null, 8, n7), [[Ae, s.value]]), H(" " + K(y(e)), 1)]))), 128))]),
					n("label", r7, [n("span", null, K(W(O)("rechnungswerk", "Anfragen pro Minute")), 1), Z(n("input", {
						"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
						class: "input",
						type: "number",
						min: "1",
						max: o7,
						placeholder: W(O)("rechnungswerk", "Standard: 60")
					}, null, 8, i7), [[D, c.value]])]),
					f.value ? (X(), z(W($), {
						key: 0,
						type: "error"
					}, {
						default: M(() => [n("p", null, K(f.value), 1), p.value ? (X(), z(Xh, { key: 0 })) : Y("", !0)]),
						_: 1
					})) : Y("", !0),
					n("div", a7, [R(W(V), { onClick: r[4] ||= (e) => a.value = !1 }, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Abbrechen")), 1)]),
						_: 1
					}), R(W(V), {
						variant: "primary",
						disabled: l.value || !v.value,
						onClick: S
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Anlegen")), 1)]),
						_: 1
					}, 8, ["disabled"])])
				])]),
				_: 1
			}, 8, ["name"])) : Y("", !0),
			R(hm, {
				open: g.value !== null,
				name: W(O)("rechnungswerk", "API-Schlüssel widerrufen"),
				message: W(O)("rechnungswerk", "Programme mit diesem Schlüssel verlieren sofort den Zugang. Widerrufen lässt sich ein Schlüssel nicht rückgängig machen. Fortfahren?"),
				confirmLabel: W(O)("rechnungswerk", "Widerrufen"),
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
}), [["__scopeId", "data-v-6e12905f"]]), c7 = Kt("/apps/rechnungswerk/api/v1/settings/mcp"), l7 = {
	async get() {
		return (await Ft.get(c7)).data;
	},
	async setSwitchedOn(e) {
		return (await Ft.put(c7, { switchedOn: e })).data;
	},
	async setKeyDays(e) {
		return (await Ft.put(c7, { keyDays: e })).data;
	},
	async blockAccess(e) {
		return (await Ft.post(`${c7}/accesses/${e}/block`)).data;
	},
	async unblockAccess(e) {
		return (await Ft.post(`${c7}/accesses/${e}/unblock`)).data;
	}
}, u7 = { class: "mcp" }, d7 = { class: "mcp__hint" }, f7 = { class: "mcp__hint mcp__hint--small" }, p7 = {
	class: "mcp__link",
	href: "https://github.com/cpcMomentum/rechnungswerk/blob/main/docs/mcp.md",
	target: "_blank",
	rel: "noopener noreferrer"
}, m7 = { class: "mcp__subheading" }, h7 = { class: "mcp__row" }, g7 = { class: "mcp__hint mcp__hint--small" }, _7 = { class: "mcp__subheading" }, v7 = {
	key: 5,
	class: "mcp__hint"
}, y7 = {
	key: 6,
	class: "mcp__scroll"
}, b7 = { class: "mcp__table" }, x7 = { scope: "col" }, S7 = { scope: "col" }, C7 = { scope: "col" }, w7 = { scope: "col" }, T7 = { scope: "col" }, E7 = { class: "hidden-visually" }, D7 = { scope: "row" }, O7 = { class: "mcp__sub" }, k7 = {
	key: 0,
	class: "mcp__blocked"
}, A7 = { class: "mcp__hint mcp__hint--small" }, j7 = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "McpSettings",
	setup(e) {
		let t = E(null), r = E(!1), i = E(""), a = E(!1), o = E(""), s = E(""), c = E("");
		async function l() {
			try {
				t.value = await l7.get(), s.value = String(t.value.keyDays);
			} catch (e) {
				e.response?.status === 403 ? a.value = !0 : i.value = O("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}
		async function d(e) {
			r.value = !0, o.value = "";
			try {
				t.value = await l7.setSwitchedOn(e);
			} catch (e) {
				o.value = f(e);
			} finally {
				r.value = !1;
			}
		}
		function f(e) {
			return e.response?.data?.error ?? O("rechnungswerk", "Die Einstellung konnte nicht gespeichert werden.");
		}
		async function p() {
			c.value = "";
			let e = Number(s.value);
			if (s.value.trim() === "" || !Number.isInteger(e)) c.value = O("rechnungswerk", "Bitte eine ganze Zahl eingeben.");
			else {
				r.value = !0;
				try {
					t.value = await l7.setKeyDays(e), s.value = String(t.value.keyDays);
				} catch (e) {
					c.value = f(e);
				} finally {
					r.value = !1;
				}
			}
		}
		function m(e) {
			if (e.via === "key") return e.keyName === null ? O("rechnungswerk", "Schlüssel (gelöscht)") : O("rechnungswerk", "Schlüssel „{name}“", { name: e.keyName });
			let t = e.credential.length > 16 ? `${e.credential.slice(0, 16)}…` : e.credential;
			return O("rechnungswerk", "OAuth-Client {id}", { id: t });
		}
		async function h(e, n) {
			r.value = !0, o.value = "";
			try {
				t.value = n ? await l7.blockAccess(e.id) : await l7.unblockAccess(e.id);
			} catch (e) {
				o.value = f(e);
			} finally {
				r.value = !1;
			}
		}
		return Ut(l), (e, l) => (X(), U("div", u7, [
			n("p", d7, K(W(O)("rechnungswerk", "Claude kann RechnungsWerk über MCP lesen, Rechnungsentwürfe anlegen, festschreiben, stornieren und versenden, immer mit den Rechten der angemeldeten Person. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			a.value ? (X(), z(W($), {
				key: 0,
				type: "info",
				text: W(O)("rechnungswerk", "Diesen Bereich verwalten Nextcloud-Server-Administratoren.")
			}, null, 8, ["text"])) : Y("", !0),
			i.value ? (X(), z(W($), {
				key: 1,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : Y("", !0),
			t.value ? (X(), U(F, { key: 2 }, [
				t.value.licensed ? Y("", !0) : (X(), z(W($), {
					key: 0,
					type: "info"
				}, {
					default: M(() => [n("p", null, K(W(O)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von Claude ab, die Einstellungen bleiben gespeichert.")), 1), R(Xh)]),
					_: 1
				})),
				R(W(wt), {
					modelValue: t.value.switchedOn,
					disabled: r.value || !t.value.licensed && !t.value.switchedOn,
					type: "switch",
					"onUpdate:modelValue": d
				}, {
					default: M(() => [H(K(W(O)("rechnungswerk", "MCP-Endpunkt eingeschaltet")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				o.value ? (X(), z(W($), {
					key: 1,
					type: "error",
					text: o.value
				}, null, 8, ["text"])) : Y("", !0),
				t.value.switchedOn && t.value.ready ? (X(), z(W($), {
					key: 2,
					type: "success"
				}, {
					default: M(() => [n("p", null, K(W(O)("rechnungswerk", "Der Endpunkt ist eingerichtet. In Claude wird diese Adresse eingetragen:")), 1), n("p", null, [n("code", null, K(t.value.resourceUrl), 1)])]),
					_: 1
				})) : t.value.switchedOn && t.value.problems.length ? (X(), z(W($), {
					key: 3,
					type: "warning"
				}, {
					default: M(() => [(X(!0), U(F, null, u(t.value.problems, (e) => (X(), U("p", {
						key: e,
						class: "mcp__problem"
					}, K(e), 1))), 128))]),
					_: 1
				})) : Y("", !0),
				n("p", f7, [H(K(W(O)("rechnungswerk", "Für Schlüssel ist kein occ nötig: Die Endpunkt-URL wird beim Einschalten automatisch gesetzt, und die Nutzer erzeugen ihre Schlüssel selbst in RechnungsWerk unter Einstellungen › KI-Zugriff. Nur die zugelassenen oidc-Clients für claude.ai werden weiterhin per occ eingetragen. Die Schritte stehen in der Anleitung.")) + " ", 1), n("a", p7, K(W(O)("rechnungswerk", "Anleitung öffnen")), 1)]),
				n("h4", m7, K(W(O)("rechnungswerk", "Gültigkeit neuer Schlüssel")), 1),
				c.value ? (X(), z(W($), {
					key: 4,
					type: "error",
					text: c.value
				}, null, 8, ["text"])) : Y("", !0),
				n("div", h7, [R(W(ht), {
					id: "mcp-key-days",
					modelValue: s.value,
					"onUpdate:modelValue": l[0] ||= (e) => s.value = e,
					class: "mcp__days",
					type: "number",
					min: t.value.minKeyDays,
					max: t.value.maxKeyDays,
					labelOutside: !0,
					label: W(O)("rechnungswerk", "Gültigkeit neuer Schlüssel (Tage)"),
					disabled: r.value
				}, null, 8, [
					"modelValue",
					"min",
					"max",
					"label",
					"disabled"
				]), R(W(V), {
					disabled: r.value || s.value === String(t.value.keyDays),
					onClick: p
				}, {
					default: M(() => [H(K(W(O)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				n("p", g7, K(W(O)("rechnungswerk", "Zwischen {min} und {max} Tagen. Gilt für Schlüssel, die danach erzeugt werden.", {
					min: String(t.value.minKeyDays),
					max: String(t.value.maxKeyDays)
				})), 1),
				n("h4", _7, K(W(O)("rechnungswerk", "Zugänge")), 1),
				t.value.accesses.length === 0 ? (X(), U("p", v7, K(W(O)("rechnungswerk", "Noch keine Verbindungen.")), 1)) : (X(), U("div", y7, [n("table", b7, [n("thead", null, [n("tr", null, [
					n("th", x7, K(W(O)("rechnungswerk", "Person")), 1),
					n("th", S7, K(W(O)("rechnungswerk", "Seit")), 1),
					n("th", C7, K(W(O)("rechnungswerk", "Zuletzt benutzt")), 1),
					n("th", w7, K(W(O)("rechnungswerk", "Status")), 1),
					n("th", T7, [n("span", E7, K(W(O)("rechnungswerk", "Aktionen")), 1)])
				])]), n("tbody", null, [(X(!0), U(F, null, u(t.value.accesses, (e) => (X(), U("tr", { key: e.id }, [
					n("th", D7, [H(K(e.displayName) + " ", 1), n("span", O7, K(m(e)), 1)]),
					n("td", null, K(W(N6)(e.firstSeen)), 1),
					n("td", null, K(W(N6)(e.lastUsed)), 1),
					n("td", null, [e.blockedAt === null ? (X(), U(F, { key: 1 }, [H(K(W(O)("rechnungswerk", "Aktiv")), 1)], 64)) : (X(), U("span", k7, K(W(O)("rechnungswerk", "Gesperrt")), 1))]),
					n("td", null, [e.blockedAt === null ? (X(), z(W(V), {
						key: 1,
						disabled: r.value,
						onClick: (t) => h(e, !0)
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Sperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : (X(), z(W(V), {
						key: 0,
						disabled: r.value,
						onClick: (t) => h(e, !1)
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Entsperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"]))])
				]))), 128))])])])),
				n("p", A7, K(W(O)("rechnungswerk", "Alle Zugänge auf einmal sperrst du, indem du den MCP-Endpunkt ausschaltest.")), 1)
			], 64)) : Y("", !0)
		]));
	}
}), [["__scopeId", "data-v-53604882"]]), M7 = () => ic("/license"), N7 = (e) => sc("/license", { key: e }), P7 = () => ac("/license/trial", {}), F7 = () => ac("/license/refresh", {}), I7 = () => cc("/license"), L7 = { class: "rw-werkplus" }, R7 = { class: "rw-hint" }, z7 = ["href"], B7 = { key: 0 }, V7 = { key: 1 }, H7 = ["href"], U7 = {
	key: 6,
	class: "rw-werkplus__facts"
}, W7 = {
	key: 7,
	class: "rw-hint"
}, G7 = {
	key: 8,
	class: "rw-field"
}, K7 = ["placeholder"], q7 = {
	key: 9,
	class: "rw-hint"
}, J7 = { class: "rw-werkplus__actions" }, Y7 = { class: "rw-werkplus__privacy" }, X7 = { class: "rw-werkplus__label" }, Z7 = { class: "rw-hint" }, Q7 = { class: "rw-hint" }, $7 = { class: "rw-hint" }, e9 = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "WerkPlusSettings",
	setup(e) {
		let t = mc(), r = E(null), i = E(""), a = E(!1), o = E(""), s = E(""), c = E(""), l = E(""), u = E(""), d = E(!1), f = E(!1), p = ["TRIAL_ALREADY_USED"], m = j(() => r.value?.canManage === !0 && !r.value.storeTooNew), h = j(() => r.value?.state === "valid" || r.value?.state === "grace"), g = j(() => r.value?.trial === !0 && h.value), _ = j(() => r.value?.trialEnded === !0 || r.value?.trial === !0 && r.value.state === "expired"), v = j(() => r.value?.tier === "werkplus" ? r.value.trial ? O("rechnungswerk", "WerkPlus – Testzeitraum") : "WerkPlus" : O("rechnungswerk", "Frei")), y = j(() => {
			let e = r.value;
			return !e || e.storeTooNew ? "" : e.keySet ? g.value || _.value ? O("rechnungswerk", "Jetzt kaufen") : "" : O("rechnungswerk", "WerkPlus kaufen");
		}), ee = j(() => g.value || _.value), b = j(() => {
			let e = r.value?.licenseValidUntil, t = e ? Math.max(0, Math.ceil((new Date(e).getTime() - Date.now()) / 864e5)) : 0;
			return t === 1 ? O("rechnungswerk", "noch 1 Tag") : O("rechnungswerk", "noch {days} Tage", { days: t });
		}), x = j(() => {
			let e = r.value;
			if (!e) return null;
			if (_.value) return {
				type: "warning",
				text: O("rechnungswerk", "Der Testzeitraum ist beendet. RechnungsWerk arbeitet im freien Umfang weiter, deine Daten bleiben erhalten.")
			};
			switch (e.state) {
				case "valid": return {
					type: "success",
					text: O("rechnungswerk", "WerkPlus ist aktiv.")
				};
				case "grace": return {
					type: "warning",
					text: O("rechnungswerk", "Die Lizenz ist abgelaufen und konnte noch nicht erneuert werden. Die Funktionen bleiben bis {date} erhalten.", { date: e.graceUntil ? S(e.graceUntil) : "" })
				};
				case "expired": return {
					type: "error",
					text: O("rechnungswerk", "Die Lizenz ist abgelaufen. RechnungsWerk arbeitet im freien Umfang weiter.")
				};
				case "invalid": return {
					type: "error",
					text: O("rechnungswerk", "Der gespeicherte Lizenznachweis ist ungültig. Bitte prüfe die Lizenz erneut.")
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
		function C(e) {
			return new Date(e).toLocaleString();
		}
		async function w() {
			try {
				r.value = await M7(), o.value = "";
			} catch (e) {
				o.value = e.message ?? O("rechnungswerk", "Lizenzstatus konnte nicht geladen werden.");
			}
		}
		async function ne(e) {
			a.value = !0, s.value = "", c.value = "", l.value = "";
			try {
				r.value = await e(), i.value = "";
			} catch (e) {
				let { message: t, code: n } = e, r = t ?? O("rechnungswerk", "WerkPlus hat einen Fehler gemeldet. Bitte versuche es später erneut.");
				n && p.includes(n) ? l.value = r : (s.value = r, c.value = n ?? ""), await w();
			} finally {
				a.value = !1;
			}
		}
		function T() {
			return u.value = "", ne(() => N7(i.value.trim()));
		}
		function re() {
			return f.value = !1, u.value = "", ne(async () => {
				let e = await P7();
				return u.value = e.key, e.status;
			});
		}
		function ie() {
			return ne(F7);
		}
		function ae() {
			return d.value = !1, u.value = "", ne(I7);
		}
		return Ut(w), (e, p) => (X(), U("div", L7, [
			n("p", R7, [H(K(W(O)("rechnungswerk", "Mit einem WerkPlus-Schlüssel schaltet RechnungsWerk zusätzliche Funktionen frei. Ohne Schlüssel bleibt alles, wie es ist.")) + " " + K(W(O)("rechnungswerk", "Der Schlüssel gilt für alle Werk-Apps dieser Nextcloud und muss nur in einer davon eingetragen werden.")) + " ", 1), W(t).features ? (X(), U("a", {
				key: 0,
				class: "rw-werkplus__link",
				href: W(t).features,
				target: "_blank",
				rel: "noopener noreferrer"
			}, K(W(O)("rechnungswerk", "Welche Funktionen WerkPlus bietet")), 9, z7)) : Y("", !0)]),
			o.value ? (X(), z(W($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : Y("", !0),
			r.value ? (X(), U(F, { key: 1 }, [
				r.value.storeTooNew ? (X(), z(W($), {
					key: 0,
					type: "warning",
					text: W(O)("rechnungswerk", "Eine andere Werk-App hat die Lizenz in einem neueren Format gespeichert. Bitte aktualisiere RechnungsWerk.")
				}, null, 8, ["text"])) : Y("", !0),
				x.value ? (X(), z(W($), {
					key: 1,
					type: x.value.type,
					text: x.value.text
				}, null, 8, ["type", "text"])) : Y("", !0),
				u.value ? (X(), z(W($), {
					key: 2,
					type: "success",
					class: "rw-werkplus__trial-key"
				}, {
					default: M(() => [
						h.value ? (X(), U("p", B7, K(W(O)("rechnungswerk", "Der Testzeitraum läuft. Das ist dein WerkPlus-Schlüssel:")), 1)) : (X(), U("p", V7, K(W(O)("rechnungswerk", "Der Testzeitraum ist gestartet, die Lizenz konnte aber noch nicht geprüft werden. Mit „Jetzt prüfen“ versuchst du es erneut. Das ist dein WerkPlus-Schlüssel:")), 1)),
						n("p", null, [n("code", null, K(u.value), 1)]),
						n("p", null, K(W(O)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er ist hinterlegt, wird aber nur jetzt vollständig angezeigt.")), 1)
					]),
					_: 1
				})) : Y("", !0),
				l.value ? (X(), z(W($), {
					key: 3,
					type: "info",
					text: l.value
				}, null, 8, ["text"])) : Y("", !0),
				s.value ? (X(), z(W($), {
					key: 4,
					type: "error"
				}, {
					default: M(() => [n("p", null, K(s.value), 1), c.value === "TRIAL_UNAVAILABLE" && W(t).trial ? (X(), U("a", {
						key: 0,
						class: "rw-werkplus__link",
						href: W(t).trial,
						target: "_blank",
						rel: "noopener noreferrer"
					}, K(W(O)("rechnungswerk", "Testzeitraum auf werkwolke.de")), 9, H7)) : Y("", !0)]),
					_: 1
				})) : r.value.lastError && !_.value ? (X(), z(W($), {
					key: 5,
					type: "warning",
					text: r.value.lastError.message
				}, null, 8, ["text"])) : Y("", !0),
				r.value.keySet ? (X(), U("dl", U7, [
					n("dt", null, K(W(O)("rechnungswerk", "Tarif")), 1),
					n("dd", null, K(v.value), 1),
					g.value && r.value.licenseValidUntil ? (X(), U(F, { key: 0 }, [n("dt", null, K(W(O)("rechnungswerk", "Testzeitraum läuft bis")), 1), n("dd", null, K(S(r.value.licenseValidUntil)) + " (" + K(b.value) + ")", 1)], 64)) : !r.value.trial && r.value.licenseValidUntil && h.value ? (X(), U(F, { key: 1 }, [te(r.value.licenseValidUntil) ? (X(), U(F, { key: 0 }, [n("dt", null, K(W(O)("rechnungswerk", "Laufzeit")), 1), n("dd", null, K(W(O)("rechnungswerk", "abgelaufen, Karenz bis {date}", { date: r.value.graceUntil ? S(r.value.graceUntil) : "" })), 1)], 64)) : (X(), U(F, { key: 1 }, [n("dt", null, K(W(O)("rechnungswerk", "Laufzeit bis")), 1), n("dd", null, K(S(r.value.licenseValidUntil)), 1)], 64))], 64)) : Y("", !0),
					r.value.licensedEmployees ? (X(), U(F, { key: 2 }, [n("dt", null, K(W(O)("rechnungswerk", "Lizenzierte Mitarbeitende")), 1), n("dd", null, K(r.value.licensedEmployees), 1)], 64)) : Y("", !0),
					n("dt", null, K(W(O)("rechnungswerk", "Letzte erfolgreiche Prüfung")), 1),
					n("dd", null, K(r.value.lastCheckAt ? C(r.value.lastCheckAt) : W(O)("rechnungswerk", "noch keine")), 1),
					n("dt", null, K(W(O)("rechnungswerk", "Schlüssel")), 1),
					n("dd", null, K(r.value.keyHint), 1)
				])) : Y("", !0),
				!r.value.canManage && !r.value.storeTooNew ? (X(), U("p", W7, K(W(O)("rechnungswerk", "Den Schlüssel können nur Nextcloud-Admins eintragen oder entfernen, weil er für alle Werk-Apps dieser Nextcloud gilt.")), 1)) : Y("", !0),
				m.value ? (X(), U("label", G7, [n("span", null, K(W(O)("rechnungswerk", "WerkPlus-Schlüssel")), 1), Z(n("input", {
					"onUpdate:modelValue": p[0] ||= (e) => i.value = e,
					class: "rw-input",
					type: "text",
					autocomplete: "off",
					spellcheck: "false",
					placeholder: r.value.keySet ? W(O)("rechnungswerk", "gespeichert, leer lassen") : "wp_…"
				}, null, 8, K7), [[D, i.value]])])) : Y("", !0),
				ee.value ? (X(), U("p", q7, K(W(O)("rechnungswerk", "Mit dem Kauf bekommst du einen eigenen Schlüssel. Trage ihn hier ein, er ersetzt den Testschlüssel.")), 1)) : Y("", !0),
				n("div", J7, [
					m.value ? (X(), z(W(V), {
						key: 0,
						variant: "primary",
						disabled: a.value || !i.value.trim() && !r.value.keySet,
						onClick: T
					}, {
						default: M(() => [H(K(r.value.keySet ? W(O)("rechnungswerk", "Speichern und prüfen") : W(O)("rechnungswerk", "Schlüssel prüfen und speichern")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0),
					m.value && !r.value.keySet ? (X(), z(W(V), {
						key: 1,
						disabled: a.value,
						onClick: p[1] ||= (e) => f.value = !0
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "30 Tage testen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0),
					y.value && W(t).buy ? (X(), z(W(V), {
						key: 2,
						href: W(t).buy,
						target: "_blank"
					}, {
						default: M(() => [H(K(y.value), 1)]),
						_: 1
					}, 8, ["href"])) : Y("", !0),
					r.value.keySet && !r.value.storeTooNew ? (X(), z(W(V), {
						key: 3,
						disabled: a.value,
						onClick: ie
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Jetzt prüfen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0),
					m.value && r.value.keySet ? (X(), z(W(V), {
						key: 4,
						variant: "tertiary",
						disabled: a.value,
						onClick: p[2] ||= (e) => d.value = !0
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Schlüssel entfernen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0)
				]),
				n("div", Y7, [
					n("span", X7, K(W(O)("rechnungswerk", "Was an WerkPlus übertragen wird")), 1),
					n("p", Z7, K(W(O)("rechnungswerk", "Eine aus dieser Nextcloud abgeleitete Kennung, die Versionen der aktivierten Werk-Apps und, sobald vorhanden, der Schlüssel. Nicht übertragen werden Rechnungen, Kunden oder andere Belegdaten, Personendaten, Nextcloud-Benutzer- oder Datei-IDs.")), 1),
					n("p", Q7, K(W(O)("rechnungswerk", "Die Lizenz wird auf diesem Server geprüft. Ist WerkPlus nicht erreichbar, arbeitet RechnungsWerk normal weiter.")), 1),
					n("p", $7, [H(K(W(O)("rechnungswerk", "Kennung dieser Nextcloud:")) + " ", 1), n("code", null, K(r.value.instanceUuid), 1)])
				])
			], 64)) : Y("", !0),
			R(hm, {
				open: f.value,
				name: W(O)("rechnungswerk", "WerkPlus 30 Tage testen"),
				message: W(O)("rechnungswerk", "Der Testzeitraum läuft 30 Tage, braucht keine Zahlungsdaten, gilt für alle Werk-Apps dieser Nextcloud und ist je Nextcloud nur einmal möglich. Jetzt starten?"),
				confirmLabel: W(O)("rechnungswerk", "Testzeitraum starten"),
				onClose: p[3] ||= (e) => f.value = !1,
				onConfirm: re
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			R(hm, {
				open: d.value,
				name: W(O)("rechnungswerk", "WerkPlus-Schlüssel entfernen"),
				message: W(O)("rechnungswerk", "Der Schlüssel wird für alle Werk-Apps dieser Nextcloud entfernt, sie arbeiten danach im freien Umfang. Den Schlüssel kannst du jederzeit wieder eintragen. Fortfahren?"),
				confirmLabel: W(O)("rechnungswerk", "Entfernen"),
				onClose: p[4] ||= (e) => d.value = !1,
				onConfirm: ae
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-6a87e4b9"]]);
function t9(e) {
	if (typeof e != "string") return null;
	let t = e.trim().replace(/^#/, "");
	if (t.length === 3 && (t = t.split("").map((e) => e + e).join("")), !/^[0-9a-fA-F]{6}$/.test(t)) return null;
	let n = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, r = parseInt(t, 16);
	return .2126 * n(r >> 16 & 255) + .7152 * n(r >> 8 & 255) + .0722 * n(r & 255);
}
function n9(e, t) {
	let [n, r] = e > t ? [e, t] : [t, e];
	return (n + .05) / (r + .05);
}
function r9(e) {
	let t = t9(e);
	return t === null ? "#000000" : n9(t, 1) >= n9(t, 0) ? "#ffffff" : "#000000";
}
function i9(e) {
	let t = t9(e);
	return t !== null && n9(t, 1) < 4.5;
}
// src/utils/invoiceNumber.ts
function a9(e, t, n, r, i) {
	return e.replace(/\{YYYY\}/g, String(n).padStart(4, "0")).replace(/\{YY\}/g, String(n % 100).padStart(2, "0")).replace(/\{MM\}/g, String(r).padStart(2, "0")).replace(/\{DD\}/g, String(i).padStart(2, "0")).replace(/\{(#+)\}/g, (e, n) => String(t).padStart(n.length, "0"));
}
// src/utils/fileName.ts
var o9 = {
	ä: "ae",
	ö: "oe",
	ü: "ue",
	ß: "ss",
	Ä: "Ae",
	Ö: "Oe",
	Ü: "Ue"
};
function s9(e, t) {
	let n = (e) => String(e).padStart(2, "0"), r = {
		"{nummer}": t.nummer,
		"{YYYY}": String(t.date.getFullYear()),
		"{MM}": n(t.date.getMonth() + 1),
		"{DD}": n(t.date.getDate()),
		"{kunde}": t.kunde.replace(/[äöüßÄÖÜ]/g, (e) => o9[e] ?? e),
		"{typ}": t.typ
	}, i = e.replace(/\{nummer\}|\{YYYY\}|\{MM\}|\{DD\}|\{kunde\}|\{typ\}/g, (e) => r[e]);
	return i = i.replace(/[/\\:*?"<>|]/g, "-").replace(/\s+/g, " ").replace(/^[\s.]+|[\s.]+$/g, "").slice(0, 120), (i || "rechnung-1") + ".pdf";
}
// src/utils/settingsAccess.ts
var c9 = ["mcp"];
function l9(e, t) {
	return !c9.includes(e) || t?.isNextcloudAdmin === !0;
}
// src/views/SettingsView.vue?vue&type=script&setup=true&lang.ts
var u9 = { class: "rw-view rw-view--narrow" }, d9 = { class: "rw-settings-title" }, f9 = {
	key: 0,
	class: "rw-settingspage"
}, p9 = { class: "rw-settingspage__content" }, m9 = { class: "rw-section" }, h9 = { class: "rw-field" }, g9 = { class: "rw-field" }, _9 = { class: "rw-form-row" }, v9 = { class: "rw-field" }, y9 = { class: "rw-field" }, b9 = { class: "rw-form-row" }, x9 = { class: "rw-field" }, S9 = ["placeholder"], C9 = { class: "rw-field" }, w9 = ["placeholder"], T9 = { class: "rw-form-row" }, E9 = { class: "rw-field" }, D9 = ["placeholder"], O9 = { class: "rw-field" }, k9 = ["placeholder"], A9 = { class: "rw-field" }, j9 = ["placeholder"], M9 = { class: "rw-hint" }, N9 = { class: "rw-form-row" }, P9 = { class: "rw-field" }, F9 = { class: "rw-field" }, I9 = { class: "rw-field" }, L9 = { class: "rw-hint" }, R9 = { class: "rw-field" }, z9 = ["value"], B9 = { class: "rw-hint" }, V9 = { class: "rw-section" }, H9 = { class: "rw-field" }, U9 = ["placeholder"], W9 = { class: "rw-hint" }, G9 = { class: "rw-form-row" }, K9 = { class: "rw-field" }, q9 = { class: "rw-field" }, J9 = { class: "rw-field" }, Y9 = { class: "rw-hint" }, X9 = { class: "rw-field" }, Z9 = ["placeholder"], Q9 = { class: "rw-form-row" }, $9 = { class: "rw-field" }, eS = { class: "rw-field" }, tS = { class: "rw-hint" }, nS = { class: "rw-section" }, rS = { class: "rw-field rw-field--inline" }, iS = { class: "rw-accent" }, aS = ["aria-label"], oS = { class: "rw-field" }, sS = { class: "rw-accent-preview" }, cS = { class: "rw-hint" }, lS = {
	key: 0,
	class: "rw-hint"
}, uS = { class: "rw-field" }, dS = { class: "rw-logo" }, fS = ["src", "alt"], pS = {
	key: 1,
	class: "rw-logo__empty"
}, mS = { class: "rw-logo__actions" }, hS = { class: "rw-hint" }, gS = { class: "rw-field" }, _S = { class: "rw-hint" }, vS = { class: "rw-field" }, yS = { class: "rw-hint" }, bS = { class: "rw-field" }, xS = ["placeholder"], SS = { class: "rw-hint" }, CS = { class: "rw-section" }, wS = { class: "rw-field" }, TS = { class: "rw-hint" }, ES = { class: "rw-field" }, DS = { class: "rw-hint" }, OS = { class: "rw-field rw-reset-mode" }, kS = { class: "rw-hint" }, AS = { class: "rw-section" }, jS = { class: "rw-field" }, MS = { class: "rw-hint" }, NS = { class: "rw-field rw-reset-mode" }, PS = { class: "rw-hint" }, FS = { class: "rw-section" }, IS = { class: "rw-field" }, LS = { class: "rw-hint" }, RS = { class: "rw-section" }, zS = {
	key: 0,
	class: "rw-field"
}, BS = ["placeholder"], VS = { class: "rw-hint" }, HS = {
	key: 1,
	class: "rw-field tax-rate-field"
}, US = ["value"], WS = { class: "rw-field" }, GS = ["onUpdate:modelValue", "aria-label"], KS = ["onUpdate:modelValue", "placeholder"], qS = { class: "rw-hint" }, JS = { class: "rw-field" }, YS = ["placeholder"], XS = { class: "rw-section" }, ZS = { class: "rw-field rw-field--narrow" }, QS = { class: "rw-hint" }, $S = { class: "rw-section" }, eC = { class: "rw-field" }, tC = { class: "rw-hint" }, nC = { class: "rw-form-row" }, rC = { class: "rw-field" }, iC = { class: "rw-field" }, aC = { class: "rw-section" }, oC = { class: "rw-field" }, sC = { class: "rw-archive-folder" }, cC = {
	key: 0,
	class: "rw-archive-folder__path"
}, lC = {
	key: 1,
	class: "rw-archive-folder__empty"
}, uC = { class: "rw-field" }, dC = ["placeholder"], fC = { class: "rw-hint" }, pC = { class: "rw-section" }, mC = { class: "rw-hint" }, hC = { class: "rw-form-row" }, gC = { class: "rw-field" }, _C = { class: "rw-field rw-field--narrow" }, vC = { class: "rw-field rw-field--narrow" }, yC = { value: "none" }, bC = { class: "rw-form-row" }, xC = { class: "rw-field" }, SC = { class: "rw-field" }, CC = ["placeholder"], wC = { class: "smtp-test" }, TC = { class: "rw-section" }, EC = { class: "rw-hint" }, DC = { class: "rw-form-row" }, OC = { class: "rw-field" }, kC = { class: "rw-field rw-field--narrow" }, AC = { class: "rw-field rw-field--narrow" }, jC = { class: "rw-form-row" }, MC = { class: "rw-field" }, NC = { class: "rw-field" }, PC = ["placeholder"], FC = { class: "rw-section" }, IC = { class: "rw-hint" }, LC = { class: "rw-section" }, RC = { class: "rw-hint rw-access-intro" }, zC = { class: "rw-access-group" }, BC = { class: "rw-access-label" }, VC = { class: "rw-hint rw-access-desc" }, HC = { class: "rw-access-group" }, UC = { class: "rw-access-label" }, WC = { class: "rw-hint rw-access-desc" }, GC = { class: "rw-section" }, KC = { class: "rw-section" }, qC = {
	key: 0,
	class: "rw-section"
}, JC = { class: "rw-action-bar" }, YC = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "SettingsView",
	setup(e) {
		let t = ti(), r = _d(), i = Bc(), a = Vc(), o = (e) => l9(e, i.info), s = E([]);
		T(() => r.settings, () => {
			if (r.settings === null) return;
			let e = r.taxRateOptions;
			s.value = e.map((e) => ({
				percentInput: Ad(e.rateBp),
				label: e.label ?? ""
			}));
		}, { immediate: !0 });
		let c = E(null), l = [
			{
				value: "left",
				label: O("rechnungswerk", "Links")
			},
			{
				value: "center",
				label: O("rechnungswerk", "Mittig")
			},
			{
				value: "right",
				label: O("rechnungswerk", "Rechts")
			}
		], d = {
			customerNumber: O("rechnungswerk", "Kundennummer"),
			contactPerson: O("rechnungswerk", "Ansprechpartner"),
			orderNumber: O("rechnungswerk", "Bestellnummer"),
			referenceNumber: O("rechnungswerk", "Referenznummer"),
			buyerReference: O("rechnungswerk", "Leitweg-ID"),
			contractNumber: O("rechnungswerk", "Vertragsnummer"),
			projectReference: O("rechnungswerk", "Projekt"),
			supplierNumber: O("rechnungswerk", "Lieferantennummer")
		}, f = cd.map((e) => ({
			value: e,
			label: d[e]
		}));
		function p(e, t) {
			c.value && (c.value.infoHidden = lx(c.value.infoHidden, e, t));
		}
		let m = E([]), h = j(() => {
			let e = m.value, t = c.value?.timezone ?? "";
			return t !== "" && !e.includes(t) && (e = [t, ...e]), [{
				id: "",
				label: O("rechnungswerk", "Automatisch")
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
				label: O("rechnungswerk", "Firma"),
				items: [
					{
						key: "firma",
						label: O("rechnungswerk", "Firma"),
						icon: hx
					},
					{
						key: "bank",
						label: O("rechnungswerk", "Bankverbindung"),
						icon: xx
					},
					{
						key: "branding",
						label: O("rechnungswerk", "Branding"),
						icon: Dx
					}
				]
			},
			{
				label: O("rechnungswerk", "Belege"),
				items: [
					{
						key: "rechnungsnummer",
						label: O("rechnungswerk", "Rechnungsnummer"),
						icon: Ts
					},
					{
						key: "angebotsnummer",
						label: O("rechnungswerk", "Angebotsnummer"),
						icon: Nx
					},
					{
						key: "dateiname",
						label: O("rechnungswerk", "PDF-Dateiname"),
						icon: eo
					},
					{
						key: "texte",
						label: O("rechnungswerk", "Standardtexte"),
						icon: zx
					}
				]
			},
			{
				label: O("rechnungswerk", "Buchhaltung"),
				items: [{
					key: "steuer",
					label: O("rechnungswerk", "Steuer"),
					icon: Gx
				}, {
					key: "zahlung",
					label: O("rechnungswerk", "Zahlung"),
					icon: Zx
				}]
			},
			{
				label: O("rechnungswerk", "Versand"),
				items: [
					{
						key: "versand",
						label: O("rechnungswerk", "Versand"),
						icon: r5
					},
					{
						key: "smtp",
						label: O("rechnungswerk", "Eigenes SMTP-Konto"),
						icon: l5
					},
					{
						key: "datev",
						label: O("rechnungswerk", "DATEV-Rückmeldung"),
						icon: h5
					}
				]
			},
			{
				label: O("rechnungswerk", "Ablage & Zugriff"),
				items: [{
					key: "ablage",
					label: O("rechnungswerk", "Ablage in Nextcloud"),
					icon: x5
				}, {
					key: "zugriff",
					label: O("rechnungswerk", "Zugriff & Administration"),
					icon: D5
				}]
			},
			{
				label: O("rechnungswerk", "Lizenz"),
				items: [
					{
						key: "werkplus",
						label: O("rechnungswerk", "WerkPlus"),
						icon: N5
					},
					{
						key: "apikeys",
						label: O("rechnungswerk", "API-Schlüssel"),
						icon: z5
					},
					{
						key: "mcp",
						label: O("rechnungswerk", "KI-Zugriff über MCP"),
						icon: C6
					}
				]
			}
		].map((e) => ({
			...e,
			items: e.items.filter((e) => o(e.key))
		}))), y = E("firma");
		function ee() {
			t.push({ name: "text-snippets" });
		}
		let b = E(null), x = E(!1), te = E(""), C = E(null);
		async function w(e) {
			te.value = e, await pt(), C.value?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}
		let ne = E(!1), re = E(!1), ie = E(!1), ae = E(!1), oe = E(!1), se = E(0), ce = E((/* @__PURE__ */ new Date()).getFullYear()), le = E((/* @__PURE__ */ new Date()).getMonth() + 1), k = E((/* @__PURE__ */ new Date()).getDate()), ue = E(null), de = E(0), fe = E(null), pe = E(null), me = j(() => c.value?.accentColor || "#2c3e50"), he = j(() => ({
			background: me.value,
			color: r9(me.value)
		})), ge = j(() => i9(me.value));
		function A(e) {
			c.value && (c.value.accentColor = e ?? null);
		}
		let _e = E([]), ve = E([]), ye = E([]), be = E(!1), xe = E(!1), Se = E(""), N = null, Ce = E(""), we = E(""), Te = E(!1), Ee = E(""), De = E(!1), Oe = E(!1), ke = j(() => c.value?.logoFileId ? md(c.value.logoFileId) : ""), P = j(() => be.value ? O("rechnungswerk", "Suche läuft\xA0…") : Se.value.trim().length < 2 ? O("rechnungswerk", "Tippe einen Namen (mind. 2 Zeichen), um Nutzer oder Gruppen zu finden.") : O("rechnungswerk", "Keine Treffer.")), Ae = j(() => c.value?.numberResetMode === "continuous" || ce.value === ue.value ? se.value : 0), je = j(() => Ae.value + 1), Me = j(() => {
			if (!c.value) return "";
			let e = pe.value && pe.value > 0 ? pe.value : je.value;
			return a9(c.value.numberFormat || "RE-{YYYY}-{####}", e, ce.value, le.value, k.value);
		}), Ne = j(() => {
			if (!c.value) return "";
			let e = c.value.quoteNumberResetMode === "continuous" || ce.value === fe.value ? de.value : 0;
			return a9(c.value.quoteNumberFormat || "AN-{YYYY}-{####}", e + 1, ce.value, le.value, k.value);
		}), Pe = j(() => c.value ? s9(c.value.fileNameFormat || "{nummer}", {
			nummer: Me.value,
			date: /* @__PURE__ */ new Date(),
			kunde: "Muster GmbH",
			typ: "Rechnung"
		}) : "");
		Ut(async () => {
			try {
				await r.fetch(), L();
				let e = await Lc();
				_e.value = I(e.admins), ve.value = I(e.users);
			} catch (e) {
				Qe(e, O("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function I(e) {
			return e.map((e) => ({
				id: e,
				type: e.startsWith("group:") ? "group" : "user",
				displayName: e.replace(/^(user|group):/, "")
			}));
		}
		function Fe(e) {
			Se.value = e, N && clearTimeout(N), e.trim().length < 2 ? (ye.value = [], be.value = !1) : (be.value = !0, N = setTimeout(async () => {
				try {
					ye.value = await zc(e.trim());
				} catch {
					ye.value = [];
				} finally {
					be.value = !1;
				}
			}, 300));
		}
		function L() {
			let e = r.settings;
			if (e) {
				se.value = e.numberCounter, ue.value = e.numberCounterYear, de.value = e.quoteNumberCounter, fe.value = e.quoteNumberCounterYear;
				{
					let t = e.numberResetMode === "continuous" || ce.value === e.numberCounterYear ? e.numberCounter : 0;
					pe.value = t + 1;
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
					accountHolder: e.accountHolder,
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
		function Ie(e) {
			c.value && (e ? ne.value = !0 : c.value.smallBusiness = !1);
		}
		function Le() {
			ne.value = !1, c.value && (c.value.smallBusiness = !0);
		}
		function Re(e) {
			c.value && (e ? re.value = !0 : c.value.datevAutoSend = !1);
		}
		function ze() {
			re.value = !1, c.value && (c.value.datevAutoSend = !0);
		}
		function Be(e) {
			c.value && (e ? ie.value = !0 : c.value.archiveEnabled = !1);
		}
		function He() {
			ie.value = !1, c.value && (c.value.archiveEnabled = !0);
		}
		function Ue(e) {
			c.value && e !== c.value.numberResetMode && (e === "continuous" ? ae.value = !0 : c.value.numberResetMode = "yearly");
		}
		function We() {
			ae.value = !1, c.value && (c.value.numberResetMode = "continuous");
		}
		function Ge(e) {
			c.value && e !== c.value.quoteNumberResetMode && (e === "continuous" ? oe.value = !0 : c.value.quoteNumberResetMode = "yearly");
		}
		function Ke() {
			oe.value = !1, c.value && (c.value.quoteNumberResetMode = "continuous");
		}
		async function qe() {
			let e;
			try {
				e = await nl(O("rechnungswerk", "Zielordner für die Ablage wählen")).setMultiSelect(!1).setMimeTypeFilter(["httpd/unix-directory"]).allowDirectories(!0).addButton({
					label: O("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof $c) return;
				Qe(e, O("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				x.value = !0, te.value = "";
				try {
					let t = await hd(e);
					c.value && (c.value.archiveFolderId = t.archiveFolderId), b.value = t.archiveFolderPath;
				} catch (e) {
					Qe(e, O("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				} finally {
					x.value = !1;
				}
			}
		}
		async function Je() {
			x.value = !0, te.value = "";
			try {
				await gd(), c.value && (c.value.archiveFolderId = null, c.value.archiveEnabled = !1), b.value = null;
			} catch (e) {
				Qe(e, O("rechnungswerk", "Zielordner konnte nicht entfernt werden."));
			} finally {
				x.value = !1;
			}
		}
		async function B() {
			let e;
			try {
				e = await nl(O("rechnungswerk", "Firmenlogo wählen")).setMultiSelect(!1).setMimeTypeFilter([
					"image/png",
					"image/jpeg",
					"image/gif"
				]).addButton({
					label: O("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof $c) return;
				Qe(e, O("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				Oe.value = !0, te.value = "";
				try {
					let t = await fd(e);
					c.value && (c.value.logoFileId = t.logoFileId);
				} catch (e) {
					Qe(e, O("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				} finally {
					Oe.value = !1;
				}
			}
		}
		async function Ye() {
			Oe.value = !0, te.value = "";
			try {
				await pd(), c.value && (c.value.logoFileId = null);
			} catch (e) {
				Qe(e, O("rechnungswerk", "Logo konnte nicht entfernt werden."));
			} finally {
				Oe.value = !1;
			}
		}
		async function Xe() {
			if (!c.value) return;
			te.value = "";
			let e = (c.value.numberFormat || "").trim();
			if (c.value.numberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(e)) {
				w(O("rechnungswerk", "Bei jährlichem Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let t = pe.value;
			if (t == null || !Number.isInteger(t) || t < 1) {
				w(O("rechnungswerk", "Die nächste Rechnungsnummer muss eine ganze Zahl ab 1 sein."));
				return;
			}
			if (t < je.value) {
				w(O("rechnungswerk", "Die nächste Rechnungsnummer muss mindestens {min} sein, da bereits die Nummer {issued} vergeben wurde.", {
					min: je.value,
					issued: Ae.value
				}));
				return;
			}
			let n = (c.value.quoteNumberFormat || "").trim();
			if (c.value.quoteNumberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(n)) {
				w(O("rechnungswerk", "Bei jährlichem Angebots-Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let i = (c.value.fileNameFormat || "").trim();
			if (i !== "" && !i.includes("{nummer}")) {
				w(O("rechnungswerk", "Das Dateinamen-Schema muss den Platzhalter {nummer} enthalten, damit Dateinamen eindeutig bleiben."));
				return;
			}
			let a = [
				{
					value: c.value.contactEmail,
					label: O("rechnungswerk", "Kontakt-E-Mail")
				},
				{
					value: c.value.smtpFromEmail,
					label: O("rechnungswerk", "Absender-E-Mail")
				},
				{
					value: c.value.datevUploadMail,
					label: O("rechnungswerk", "DATEV-Upload-Mail")
				}
			];
			for (let { value: e, label: t } of a) {
				let n = (e || "").trim();
				if (n !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n)) {
					w(O("rechnungswerk", "Bitte eine gültige E-Mail-Adresse angeben ({field}).", { field: t }));
					return;
				}
			}
			let o = [];
			for (let e of s.value) {
				let t = kd(e.percentInput);
				if (t === null) {
					w(O("rechnungswerk", "Steuersätze bitte mit höchstens einer Nachkommastelle angeben (0 bis 99,9 %)."));
					return;
				}
				let n = e.label.trim();
				o.push({
					rateBp: t,
					label: n === "" ? null : n
				});
			}
			if (!c.value.smallBusiness && !o.some((e) => e.rateBp === c.value.defaultTaxRateBp)) w(O("rechnungswerk", "Der Standard-USt-Satz muss einer der konfigurierten Steuersätze sein."));
			else {
				xe.value = !0;
				try {
					let e = { ...c.value };
					e.taxRates = o, t > je.value && (e.numberCounter = t - 1), delete e.logoFileId, delete e.archiveFolderId, Ce.value !== "" && (e.smtpPassword = Ce.value), we.value !== "" && (e.imapPassword = we.value);
					try {
						await r.save(e);
					} catch (e) {
						Qe(e, O("rechnungswerk", "Speichern der Einstellungen fehlgeschlagen."));
						return;
					}
					try {
						await Rc({
							admins: _e.value.map((e) => e.id),
							users: ve.value.map((e) => e.id)
						});
					} catch (e) {
						Qe(e, O("rechnungswerk", "Einstellungen gespeichert, aber die Zugriffsrechte konnten nicht gespeichert werden. Bitte erneut speichern."));
						return;
					}
					Ce.value = "", we.value = "", L();
				} finally {
					xe.value = !1;
				}
			}
		}
		async function Ze() {
			if (c.value?.smtpHost) {
				Te.value = !0, Ee.value = "";
				try {
					await ld({
						host: c.value.smtpHost,
						port: c.value.smtpPort ?? 587,
						security: c.value.smtpSecurity || "starttls",
						user: c.value.smtpUser ?? "",
						password: Ce.value
					}), De.value = !0, Ee.value = O("rechnungswerk", "Verbindung erfolgreich.");
				} catch (e) {
					De.value = !1, Ee.value = e.message ?? O("rechnungswerk", "Verbindung fehlgeschlagen.");
				} finally {
					Te.value = !1;
				}
			}
		}
		function Qe(e, t) {
			w(e.message ?? t), console.error("[rechnungswerk] settings:", e);
		}
		return (e, t) => (X(), U("div", u9, [
			n("h2", d9, K(W(O)("rechnungswerk", "Verwaltung")), 1),
			n("div", {
				ref_key: "errorAnchor",
				ref: C
			}, [te.value ? (X(), z(W($), {
				key: 0,
				type: "error",
				text: te.value
			}, null, 8, ["text"])) : Y("", !0)], 512),
			c.value ? (X(), U("div", f9, [R(D6, {
				groups: v.value,
				modelValue: y.value,
				ariaLabel: W(O)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": t[0] ||= (e) => y.value = e
			}, null, 8, [
				"groups",
				"modelValue",
				"ariaLabel"
			]), n("div", p9, [
				Z(n("section", m9, [
					n("h3", null, K(W(O)("rechnungswerk", "Firma")), 1),
					n("label", h9, [n("span", null, K(W(O)("rechnungswerk", "Firmenname")), 1), Z(n("input", {
						"onUpdate:modelValue": t[1] ||= (e) => c.value.companyName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.companyName]])]),
					n("label", g9, [n("span", null, K(W(O)("rechnungswerk", "Adresse")), 1), Z(n("textarea", {
						"onUpdate:modelValue": t[2] ||= (e) => c.value.companyAddress = e,
						class: "rw-input",
						rows: "3"
					}, null, 512), [[D, c.value.companyAddress]])]),
					n("div", _9, [n("label", v9, [n("span", null, K(W(O)("rechnungswerk", "USt-IdNr.")), 1), Z(n("input", {
						"onUpdate:modelValue": t[3] ||= (e) => c.value.vatId = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.vatId]])]), n("label", y9, [n("span", null, K(W(O)("rechnungswerk", "Steuernummer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[4] ||= (e) => c.value.taxNumber = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.taxNumber]])])]),
					n("div", b9, [n("label", x9, [n("span", null, K(W(O)("rechnungswerk", "Registergericht")), 1), Z(n("input", {
						"onUpdate:modelValue": t[5] ||= (e) => c.value.registerCourt = e,
						class: "rw-input",
						type: "text",
						placeholder: W(O)("rechnungswerk", "z. B. Amtsgericht Stuttgart")
					}, null, 8, S9), [[D, c.value.registerCourt]])]), n("label", C9, [n("span", null, K(W(O)("rechnungswerk", "Registernummer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[6] ||= (e) => c.value.registerNumber = e,
						class: "rw-input",
						type: "text",
						placeholder: W(O)("rechnungswerk", "z. B. HRB 12345")
					}, null, 8, w9), [[D, c.value.registerNumber]])])]),
					n("div", T9, [n("label", E9, [n("span", null, K(W(O)("rechnungswerk", "Sitz")), 1), Z(n("input", {
						"onUpdate:modelValue": t[7] ||= (e) => c.value.registeredOffice = e,
						class: "rw-input",
						type: "text",
						placeholder: W(O)("rechnungswerk", "z. B. Stuttgart")
					}, null, 8, D9), [[D, c.value.registeredOffice]])]), n("label", O9, [n("span", null, K(W(O)("rechnungswerk", "Webseite")), 1), Z(n("input", {
						"onUpdate:modelValue": t[8] ||= (e) => c.value.website = e,
						class: "rw-input",
						type: "text",
						placeholder: W(O)("rechnungswerk", "z. B. www.beispiel.de")
					}, null, 8, k9), [[D, c.value.website]])])]),
					n("label", A9, [n("span", null, K(W(O)("rechnungswerk", "Geschäftsführung oder Vorstand")), 1), Z(n("input", {
						"onUpdate:modelValue": t[9] ||= (e) => c.value.management = e,
						class: "rw-input",
						type: "text",
						placeholder: W(O)("rechnungswerk", "z. B. Geschäftsführer: Max Mustermann")
					}, null, 8, j9), [[D, c.value.management]])]),
					n("p", M9, K(W(O)("rechnungswerk", "Pflichtangaben im Fuß: GmbH, UG und AG nennen Sitz, Registergericht und Registernummer, dazu GmbH und UG alle Geschäftsführer, eine AG alle Vorstandsmitglieder und den Vorsitz des Vorstands, jeweils mit ausgeschriebenem Vornamen. Gibt es einen Aufsichtsrat, gehört dessen Vorsitz in den zusätzlichen Text im Fuß. Eine GmbH & Co. KG nennt dort zusätzlich Firma, Sitz, Registergericht, Registernummer und Geschäftsführer der Komplementärin. Eingetragene Kaufleute, OHG und KG nennen Sitz, Registergericht und Registernummer. Der Sitz ist der Ort laut Handelsregister und steht zusätzlich zur Anschrift, auch wenn der Ort derselbe ist. Leere Felder erscheinen nicht auf der Rechnung.")), 1),
					_.value ? Y("", !0) : (X(), z(W($), {
						key: 0,
						type: "warning",
						heading: W(O)("rechnungswerk", "Deine E-Rechnungen lösen bei Prüfprogrammen einen Fehler aus."),
						text: W(O)("rechnungswerk", "Ohne USt-IdNr. oder Registernummer (z. B. Handelsregister) meldet die Prüfung nach EN 16931 einen Fehler. Steuerlich ist das unschädlich, die Steuernummer reicht als Pflichtangabe. Manche Unternehmen weisen solche Rechnungen aber automatisch zurück. Trage für Rechnungen an Unternehmen deshalb eines der beiden Felder ein. Eine USt-IdNr. kannst du kostenlos beim Bundeszentralamt für Steuern beantragen, auch als Kleinunternehmer.")
					}, null, 8, ["heading", "text"])),
					n("div", N9, [
						n("label", P9, [n("span", null, K(W(O)("rechnungswerk", "Ansprechpartner")), 1), Z(n("input", {
							"onUpdate:modelValue": t[10] ||= (e) => c.value.contactPerson = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[D, c.value.contactPerson]])]),
						n("label", F9, [n("span", null, K(W(O)("rechnungswerk", "Telefon")), 1), Z(n("input", {
							"onUpdate:modelValue": t[11] ||= (e) => c.value.contactPhone = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[D, c.value.contactPhone]])]),
						n("label", I9, [n("span", null, K(W(O)("rechnungswerk", "Kontakt-E-Mail")), 1), Z(n("input", {
							"onUpdate:modelValue": t[12] ||= (e) => c.value.contactEmail = e,
							class: "rw-input",
							type: "email"
						}, null, 512), [[D, c.value.contactEmail]])])
					]),
					n("p", L9, K(W(O)("rechnungswerk", "Ansprechpartner und Kontaktdaten erscheinen auf jeder Rechnung (für Rückfragen des Kunden).")), 1),
					n("label", R9, [n("span", null, K(W(O)("rechnungswerk", "Zeitzone")), 1), Z(n("select", {
						"onUpdate:modelValue": t[13] ||= (e) => g.value = e,
						class: "rw-input"
					}, [(X(!0), U(F, null, u(h.value, (e) => (X(), U("option", {
						key: e.id,
						value: e.id
					}, K(e.label), 9, z9))), 128))], 512), [[S, g.value]])]),
					n("p", B9, K(W(O)("rechnungswerk", "Bestimmt, welcher Tag „heute“ ist: Rechnungsdatum, Jahr der Rechnungsnummer, Fälligkeit und Zahlungsdatum. Automatisch nimmt die Zeitzone des Servers, ist dort keine eingestellt, Europe/Berlin.")), 1)
				], 512), [[Ct, y.value === "firma"]]),
				Z(n("section", V9, [
					n("h3", null, K(W(O)("rechnungswerk", "Bankverbindung")), 1),
					n("label", H9, [n("span", null, K(W(O)("rechnungswerk", "Kontoinhaber")), 1), Z(n("input", {
						"onUpdate:modelValue": t[14] ||= (e) => c.value.accountHolder = e,
						class: "rw-input",
						type: "text",
						maxlength: "70",
						placeholder: c.value.companyName ?? ""
					}, null, 8, U9), [[D, c.value.accountHolder]])]),
					n("p", W9, K(W(O)("rechnungswerk", "Leer lassen, wenn das Konto auf den Firmennamen läuft.")), 1),
					n("div", G9, [n("label", K9, [n("span", null, K(W(O)("rechnungswerk", "IBAN")), 1), Z(n("input", {
						"onUpdate:modelValue": t[15] ||= (e) => c.value.iban = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.iban]])]), n("label", q9, [n("span", null, K(W(O)("rechnungswerk", "BIC")), 1), Z(n("input", {
						"onUpdate:modelValue": t[16] ||= (e) => c.value.bic = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.bic]])])]),
					n("label", J9, [n("span", null, K(W(O)("rechnungswerk", "Bankname")), 1), Z(n("input", {
						"onUpdate:modelValue": t[17] ||= (e) => c.value.bankName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.bankName]])]),
					R(W(wt), {
						type: "switch",
						modelValue: c.value.girocodeEnabled,
						disabled: !c.value.iban && !c.value.girocodeEnabled,
						"onUpdate:modelValue": t[18] ||= (e) => {
							c.value && (c.value.girocodeEnabled = e);
						}
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Girocode (Bezahl-QR-Code) auf Rechnungen anzeigen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("p", Y9, K(W(O)("rechnungswerk", "Druckt einen EPC-QR-Code neben die Bankverbindung: Kunden scannen ihn mit der Banking-App, Empfänger, Betrag und Verwendungszweck sind vorausgefüllt. Erscheint nur auf Rechnungen zum Überweisen mit positivem Betrag, nicht auf Stornobelegen, Lastschrift- oder Bar-Rechnungen.")), 1),
					W(a) ? (X(), U(F, { key: 0 }, [
						n("h3", null, K(W(O)("rechnungswerk", "SEPA-Lastschrift")), 1),
						n("label", X9, [n("span", null, K(W(O)("rechnungswerk", "Gläubiger-ID")), 1), Z(n("input", {
							"onUpdate:modelValue": t[19] ||= (e) => c.value.sepaCreditorId = e,
							class: "rw-input",
							type: "text",
							maxlength: "35",
							placeholder: W(O)("rechnungswerk", "z. B. DE98ZZZ09999999999")
						}, null, 8, Z9), [[D, c.value.sepaCreditorId]])]),
						n("div", Q9, [n("label", $9, [n("span", null, K(W(O)("rechnungswerk", "Vorabankündigung (Kalendertage)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[20] ||= (e) => c.value.sepaPrenoticeDays = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "60",
							step: "1"
						}, null, 512), [[
							D,
							c.value.sepaPrenoticeDays,
							void 0,
							{ number: !0 }
						]])]), n("label", eS, [n("span", null, K(W(O)("rechnungswerk", "Einreichungsvorlauf (Bankarbeitstage)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[21] ||= (e) => c.value.sepaLeadDays = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "10",
							step: "1"
						}, null, 512), [[
							D,
							c.value.sepaLeadDays,
							void 0,
							{ number: !0 }
						]])])]),
						n("p", tS, K(W(O)("rechnungswerk", "Eingezogen wird auf das Konto oben. Die Rechnung kündigt den Einzug an; 14 Tage sind die Regel, kürzer nur, wenn es mit dem Kunden vereinbart ist. Der Vorlauf gibt an, wie viele Bankarbeitstage vor dem Einzugsdatum die Datei bei der Bank sein muss.")), 1)
					], 64)) : Y("", !0)
				], 512), [[Ct, y.value === "bank"]]),
				Z(n("section", nS, [
					n("h3", null, K(W(O)("rechnungswerk", "Branding")), 1),
					n("div", rS, [n("span", null, K(W(O)("rechnungswerk", "Akzentfarbe")), 1), n("div", iS, [R(W(cx), {
						modelValue: me.value,
						advancedFields: "",
						"onUpdate:modelValue": A
					}, {
						default: M(() => [n("button", {
							type: "button",
							class: "rw-accent__trigger",
							"aria-label": W(O)("rechnungswerk", "Akzentfarbe") + ": " + me.value.toUpperCase(),
							style: Ve(he.value)
						}, K(me.value.toUpperCase()), 13, aS)]),
						_: 1
					}, 8, ["modelValue"]), c.value.accentColor ? (X(), z(W(V), {
						key: 0,
						variant: "tertiary",
						onClick: t[22] ||= (e) => c.value.accentColor = null
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Zurücksetzen")), 1)]),
						_: 1
					})) : Y("", !0)])]),
					n("div", oS, [
						n("table", sS, [n("thead", null, [n("tr", { style: Ve(he.value) }, [...t[56] ||= [
							n("th", null, "Beschreibung", -1),
							n("th", { class: "num" }, "Menge", -1),
							n("th", { class: "num" }, "Einzelpreis", -1),
							n("th", { class: "num" }, "Betrag", -1)
						]], 4)]), t[57] ||= n("tbody", null, [n("tr", null, [
							n("td", null, "Beratungsleistung"),
							n("td", { class: "num" }, "2"),
							n("td", { class: "num" }, "95,00 €"),
							n("td", { class: "num" }, "190,00 €")
						])], -1)]),
						n("p", cS, K(W(O)("rechnungswerk", "So erscheint die Kopfzeile der Positionstabelle auf der Rechnung.")), 1),
						ge.value ? (X(), U("p", lS, K(W(O)("rechnungswerk", "Auf dieser Farbe wäre weiße Schrift zu blass, deshalb steht sie schwarz auf der Rechnung. Die Farbe selbst bleibt unverändert.")), 1)) : Y("", !0)
					]),
					n("div", uS, [
						n("span", null, K(W(O)("rechnungswerk", "Firmenlogo")), 1),
						n("div", dS, [c.value.logoFileId ? (X(), U("img", {
							key: 0,
							src: ke.value,
							alt: W(O)("rechnungswerk", "Firmenlogo"),
							class: "rw-logo__preview"
						}, null, 8, fS)) : (X(), U("span", pS, K(W(O)("rechnungswerk", "Kein Logo gewählt")), 1)), n("div", mS, [R(W(V), {
							disabled: Oe.value,
							onClick: B
						}, {
							default: M(() => [H(K(c.value.logoFileId ? W(O)("rechnungswerk", "Logo ändern") : W(O)("rechnungswerk", "Logo wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]), c.value.logoFileId ? (X(), z(W(V), {
							key: 0,
							variant: "tertiary",
							disabled: Oe.value,
							onClick: Ye
						}, {
							default: M(() => [H(K(W(O)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0)])]),
						n("p", hS, K(W(O)("rechnungswerk", "Wird oben auf der Rechnung angezeigt. PNG, JPEG oder GIF.")), 1)
					]),
					n("div", gS, [
						n("span", null, K(W(O)("rechnungswerk", "Position des Logos")), 1),
						(X(), U(F, null, u(l, (e) => R(W(wt), {
							key: e.value,
							type: "radio",
							name: "rw-logo-position",
							value: e.value,
							modelValue: c.value.logoPosition,
							"onUpdate:modelValue": t[23] ||= (e) => {
								c.value && (c.value.logoPosition = e);
							}
						}, {
							default: M(() => [H(K(e.label), 1)]),
							_: 2
						}, 1032, ["value", "modelValue"])), 64)),
						n("p", _S, K(W(O)("rechnungswerk", "Ohne Logo steht an dieser Stelle der Firmenname.")), 1)
					]),
					n("div", vS, [
						n("span", null, K(W(O)("rechnungswerk", "Angaben im Infoblock")), 1),
						(X(!0), U(F, null, u(W(f), (e) => (X(), z(W(wt), {
							key: e.value,
							modelValue: !c.value.infoHidden.includes(e.value),
							"onUpdate:modelValue": (t) => p(e.value, t)
						}, {
							default: M(() => [H(K(e.label), 1)]),
							_: 2
						}, 1032, ["modelValue", "onUpdate:modelValue"]))), 128)),
						n("p", yS, K(W(O)("rechnungswerk", "Eingeschaltete Angaben erscheinen rechts neben der Anschrift, wenn sie auf der Rechnung ausgefüllt sind. Rechnungsnummer, Datum, Leistungszeitraum und Fälligkeit stehen immer dort. Die USt-IdNr. des Kunden erscheint bei innergemeinschaftlichen Lieferungen und Reverse Charge, wo sie Pflicht ist. In der E-Rechnung bleiben alle Angaben enthalten.")), 1)
					]),
					n("label", bS, [n("span", null, K(W(O)("rechnungswerk", "Zusätzlicher Text im Fuß")), 1), Z(n("textarea", {
						"onUpdate:modelValue": t[24] ||= (e) => c.value.footerText = e,
						class: "rw-input",
						rows: "2",
						maxlength: "300",
						placeholder: W(O)("rechnungswerk", "z. B. Vorstand: Erika Muster (Vorsitzende), Max Beispiel")
					}, null, 8, xS), [[D, c.value.footerText]])]),
					n("p", SS, K(W(O)("rechnungswerk", "Erscheint unter den Firmenangaben im Fuß jeder Seite, etwa für den Vorstand eines Vereins oder den Vorsitz des Aufsichtsrats.")), 1)
				], 512), [[Ct, y.value === "branding"]]),
				Z(n("section", CS, [
					n("h3", null, K(W(O)("rechnungswerk", "Rechnungsnummer")), 1),
					n("label", wS, [n("span", null, K(W(O)("rechnungswerk", "Format")), 1), Z(n("input", {
						"onUpdate:modelValue": t[25] ||= (e) => c.value.numberFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.numberFormat]])]),
					n("p", TS, [
						H(K(W(O)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[58] ||= n("br", null, null, -1),
						H(" " + K(W(O)("rechnungswerk", "Vorschau: {preview}", { preview: Me.value })), 1)
					]),
					n("label", ES, [n("span", null, K(W(O)("rechnungswerk", "Nächste Rechnungsnummer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[26] ||= (e) => pe.value = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1"
					}, null, 512), [[
						D,
						pe.value,
						void 0,
						{ number: !0 }
					]])]),
					n("p", DS, K(W(O)("rechnungswerk", "Die laufende Nummer der nächsten Rechnung. Zum Einstieg in eine bestehende Nummernfolge hier den gewünschten Wert setzen. Nummern lassen sich nur vorwärts setzen, nie unter eine bereits vergebene.")), 1),
					n("div", OS, [
						n("span", null, K(W(O)("rechnungswerk", "Nummernkreis")), 1),
						R(W(wt), {
							type: "radio",
							name: "rw-reset-mode",
							value: "yearly",
							modelValue: c.value.numberResetMode,
							"onUpdate:modelValue": Ue
						}, {
							default: M(() => [H(K(W(O)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						R(W(wt), {
							type: "radio",
							name: "rw-reset-mode",
							value: "continuous",
							modelValue: c.value.numberResetMode,
							"onUpdate:modelValue": Ue
						}, {
							default: M(() => [H(K(W(O)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					n("p", kS, K(W(O)("rechnungswerk", "Bei „Jährlich zurücksetzen“ muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten, sonst entstehen doppelte Rechnungsnummern. „Fortlaufend“ kommt ohne Jahr aus.")), 1)
				], 512), [[Ct, y.value === "rechnungsnummer"]]),
				Z(n("section", AS, [
					n("h3", null, K(W(O)("rechnungswerk", "Angebotsnummer")), 1),
					n("label", jS, [n("span", null, K(W(O)("rechnungswerk", "Format")), 1), Z(n("input", {
						"onUpdate:modelValue": t[27] ||= (e) => c.value.quoteNumberFormat = e,
						class: "rw-input",
						type: "text",
						placeholder: "AN-{YYYY}-{####}"
					}, null, 512), [[D, c.value.quoteNumberFormat]])]),
					n("p", MS, [
						H(K(W(O)("rechnungswerk", "Eigener, von den Rechnungen unabhängiger Nummernkreis. Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[59] ||= n("br", null, null, -1),
						H(" " + K(W(O)("rechnungswerk", "Vorschau: {preview}", { preview: Ne.value })), 1)
					]),
					n("div", NS, [
						n("span", null, K(W(O)("rechnungswerk", "Nummernkreis")), 1),
						R(W(wt), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "yearly",
							modelValue: c.value.quoteNumberResetMode,
							"onUpdate:modelValue": Ge
						}, {
							default: M(() => [H(K(W(O)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						R(W(wt), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "continuous",
							modelValue: c.value.quoteNumberResetMode,
							"onUpdate:modelValue": Ge
						}, {
							default: M(() => [H(K(W(O)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					n("p", PS, K(W(O)("rechnungswerk", "Angebote haben keine gesetzliche Nummernkreis-Pflicht; Lücken sind erlaubt. Bei „Jährlich zurücksetzen“ muss das Format dennoch eine Jahreskomponente enthalten.")), 1)
				], 512), [[Ct, y.value === "angebotsnummer"]]),
				Z(n("section", FS, [
					n("h3", null, K(W(O)("rechnungswerk", "PDF-Dateiname")), 1),
					n("label", IS, [n("span", null, K(W(O)("rechnungswerk", "Schema")), 1), Z(n("input", {
						"onUpdate:modelValue": t[28] ||= (e) => c.value.fileNameFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.fileNameFormat]])]),
					n("p", LS, [
						H(K(W(O)("rechnungswerk", "Gilt für Download, Kundenmail und DATEV-Mail. Platzhalter: {nummer} Rechnungsnummer, {YYYY}/{MM}/{DD} Rechnungsdatum, {kunde} Kundenname, {typ} Rechnung/Storno. {nummer} ist Pflicht.")) + " ", 1),
						t[60] ||= n("br", null, null, -1),
						H(" " + K(W(O)("rechnungswerk", "Vorschau: {preview}", { preview: Pe.value })), 1)
					])
				], 512), [[Ct, y.value === "dateiname"]]),
				Z(n("section", RS, [
					n("h3", null, K(W(O)("rechnungswerk", "Steuer")), 1),
					R(W(wt), {
						type: "switch",
						modelValue: c.value.smallBusiness,
						"onUpdate:modelValue": Ie
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Kleinunternehmer nach §19 UStG (kein USt-Ausweis)")), 1)]),
						_: 1
					}, 8, ["modelValue"]),
					c.value.smallBusiness ? (X(), U("label", zS, [
						n("span", null, K(W(O)("rechnungswerk", "Hinweistext auf der Rechnung (§ 19 UStG)")), 1),
						Z(n("textarea", {
							"onUpdate:modelValue": t[29] ||= (e) => c.value.smallBusinessNote = e,
							class: "rw-input",
							rows: "2",
							placeholder: W(nd)
						}, null, 8, BS), [[D, c.value.smallBusinessNote]]),
						n("span", VS, K(W(O)("rechnungswerk", "Erscheint bei aktiviertem Kleinunternehmer-Status auf der Rechnung. Leer lassen für den Standardtext.")), 1)
					])) : Y("", !0),
					c.value.smallBusiness ? Y("", !0) : (X(), U("label", HS, [n("span", null, K(W(O)("rechnungswerk", "Standard-USt-Satz")), 1), Z(n("select", {
						"onUpdate:modelValue": t[30] ||= (e) => c.value.defaultTaxRateBp = e,
						class: "rw-input"
					}, [(X(!0), U(F, null, u(W(r).rateOptions(c.value.defaultTaxRateBp), (e) => (X(), U("option", {
						key: e.rateBp,
						value: e.rateBp
					}, K(W(Od)(e.rateBp)), 9, US))), 128))], 512), [[
						S,
						c.value.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])),
					n("div", WS, [
						n("span", null, K(W(O)("rechnungswerk", "Steuersätze")), 1),
						(X(!0), U(F, null, u(s.value, (e, t) => (X(), U("div", {
							key: t,
							class: "rw-taxrate-row"
						}, [
							Z(n("input", {
								"onUpdate:modelValue": (t) => e.percentInput = t,
								class: "rw-input",
								type: "text",
								inputmode: "decimal",
								"aria-label": W(O)("rechnungswerk", "Satz in Prozent, Zeile {n}", { n: t + 1 })
							}, null, 8, GS), [[D, e.percentInput]]),
							Z(n("input", {
								"onUpdate:modelValue": (t) => e.label = t,
								class: "rw-input",
								type: "text",
								maxlength: "80",
								placeholder: W(O)("rechnungswerk", "Beschriftung für die Steuerzeile (optional)")
							}, null, 8, KS), [[D, e.label]]),
							R(W(V), {
								variant: "tertiary",
								disabled: s.value.length <= 1,
								"aria-label": W(O)("rechnungswerk", "Satz entfernen"),
								onClick: (e) => s.value.splice(t, 1)
							}, {
								icon: M(() => [R(Sf, { size: 20 })]),
								_: 1
							}, 8, [
								"disabled",
								"aria-label",
								"onClick"
							])
						]))), 128)),
						R(W(V), {
							variant: "tertiary",
							onClick: t[31] ||= (e) => s.value.push({
								percentInput: "",
								label: ""
							})
						}, {
							icon: M(() => [R(vl, { size: 20 })]),
							default: M(() => [H(" " + K(W(O)("rechnungswerk", "Satz hinzufügen")), 1)]),
							_: 1
						}),
						n("span", qS, K(W(O)("rechnungswerk", "Satz in Prozent mit einer Nachkommastelle, z. B. 7,8. Die Beschriftung erscheint in der Steuerzeile des Belegs und in der E-Rechnung.")), 1)
					]),
					n("label", JS, [n("span", null, K(W(O)("rechnungswerk", "Vorbelegung Befreiungsgrund (steuerfrei Inland)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[32] ||= (e) => c.value.exemptDomesticReasonDefault = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						placeholder: W(O)("rechnungswerk", "Steuerfrei nach § 4 Nr. 12 Buchst. a UStG")
					}, null, 8, YS), [[D, c.value.exemptDomesticReasonDefault]])])
				], 512), [[Ct, y.value === "steuer"]]),
				Z(n("section", XS, [
					n("h3", null, K(W(O)("rechnungswerk", "Zahlung")), 1),
					n("label", ZS, [n("span", null, K(W(O)("rechnungswerk", "Standard-Zahlungsziel (Tage)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[33] ||= (e) => c.value.defaultPaymentTermDays = e,
						class: "rw-input",
						type: "number",
						min: "0",
						step: "1",
						placeholder: "14"
					}, null, 512), [[
						D,
						c.value.defaultPaymentTermDays,
						void 0,
						{ number: !0 }
					]])]),
					n("p", QS, K(W(O)("rechnungswerk", "Wird bei neuen Rechnungen als Zahlungsziel vorbelegt. Leer lassen für kein Standardziel.")), 1)
				], 512), [[Ct, y.value === "zahlung"]]),
				Z(n("section", $S, [
					n("h3", null, K(W(O)("rechnungswerk", "Versand")), 1),
					n("label", eC, [n("span", null, K(W(O)("rechnungswerk", "DATEV-Upload-Mail")), 1), Z(n("input", {
						"onUpdate:modelValue": t[34] ||= (e) => c.value.datevUploadMail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[D, c.value.datevUploadMail]])]),
					R(W(wt), {
						type: "switch",
						modelValue: c.value.datevAutoSend,
						disabled: !c.value.datevUploadMail,
						"onUpdate:modelValue": Re
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "E-Rechnung beim Festschreiben automatisch an DATEV senden")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("p", tC, K(W(O)("rechnungswerk", "Sendet bei jedem Festschreiben automatisch eine E-Mail mit der ZUGFeRD-PDF an die DATEV-Upload-Mail.")), 1),
					n("div", nC, [n("label", rC, [n("span", null, K(W(O)("rechnungswerk", "Absender-Name")), 1), Z(n("input", {
						"onUpdate:modelValue": t[35] ||= (e) => c.value.smtpFromName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.smtpFromName]])]), n("label", iC, [n("span", null, K(W(O)("rechnungswerk", "Absender-E-Mail")), 1), Z(n("input", {
						"onUpdate:modelValue": t[36] ||= (e) => c.value.smtpFromEmail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[D, c.value.smtpFromEmail]])])])
				], 512), [[Ct, y.value === "versand"]]),
				Z(n("section", aC, [
					n("h3", null, K(W(O)("rechnungswerk", "Ablage in Nextcloud")), 1),
					n("div", oC, [n("span", null, K(W(O)("rechnungswerk", "Zielordner")), 1), n("div", sC, [
						b.value ? (X(), U("span", cC, K(b.value), 1)) : (X(), U("span", lC, K(W(O)("rechnungswerk", "Kein Ordner gewählt")), 1)),
						R(W(V), {
							disabled: x.value,
							onClick: qe
						}, {
							default: M(() => [H(K(b.value ? W(O)("rechnungswerk", "Ordner ändern") : W(O)("rechnungswerk", "Ordner wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						b.value ? (X(), z(W(V), {
							key: 2,
							variant: "tertiary",
							disabled: x.value,
							onClick: Je
						}, {
							default: M(() => [H(K(W(O)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0)
					])]),
					R(W(wt), {
						type: "switch",
						modelValue: c.value.archiveEnabled,
						disabled: !c.value.archiveFolderId,
						"onUpdate:modelValue": Be
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "ZUGFeRD-PDF beim Festschreiben automatisch im Zielordner ablegen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("label", uC, [n("span", null, K(W(O)("rechnungswerk", "Unterordner (optional)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[37] ||= (e) => c.value.archiveSubfolder = e,
						class: "rw-input",
						type: "text",
						placeholder: W(O)("rechnungswerk", "z. B. {YYYY}")
					}, null, 8, dC), [[D, c.value.archiveSubfolder]])]),
					n("p", fC, [
						H(K(W(O)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {MM} Monat, {DD} Tag (Rechnungsdatum). Unterordner werden bei Bedarf angelegt. Vorhandene Dateien werden nie überschrieben.")) + " ", 1),
						t[61] ||= n("br", null, null, -1),
						H(" " + K(W(O)("rechnungswerk", "Komfort-Ablage für den Team-Zugriff. Kein revisionssicheres Archiv, die GoBD-Archivierung erfolgt über DATEV bzw. Steuerberater.")), 1)
					])
				], 512), [[Ct, y.value === "ablage"]]),
				Z(n("section", pC, [
					n("h3", null, K(W(O)("rechnungswerk", "Eigenes SMTP-Konto (optional)")), 1),
					n("p", mC, K(W(O)("rechnungswerk", "Ohne eigenes Konto wird der globale Nextcloud-Mailserver genutzt. Mit eigenem Konto gehen Rechnungs-Mails über diesen Server – nutze ein Konto, das die Absenderadresse besitzt (SPF/DMARC).")), 1),
					n("div", hC, [
						n("label", gC, [n("span", null, K(W(O)("rechnungswerk", "Server (Host)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[38] ||= (e) => c.value.smtpHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "smtp.example.com"
						}, null, 512), [[D, c.value.smtpHost]])]),
						n("label", _C, [n("span", null, K(W(O)("rechnungswerk", "Port")), 1), Z(n("input", {
							"onUpdate:modelValue": t[39] ||= (e) => c.value.smtpPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "587"
						}, null, 512), [[
							D,
							c.value.smtpPort,
							void 0,
							{ number: !0 }
						]])]),
						n("label", vC, [n("span", null, K(W(O)("rechnungswerk", "Verschlüsselung")), 1), Z(n("select", {
							"onUpdate:modelValue": t[40] ||= (e) => c.value.smtpSecurity = e,
							class: "rw-input"
						}, [
							t[62] ||= n("option", { value: "starttls" }, "STARTTLS", -1),
							t[63] ||= n("option", { value: "ssl" }, "SSL/TLS", -1),
							n("option", yC, K(W(O)("rechnungswerk", "Keine")), 1)
						], 512), [[S, c.value.smtpSecurity]])])
					]),
					n("div", bC, [n("label", xC, [n("span", null, K(W(O)("rechnungswerk", "Benutzer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[41] ||= (e) => c.value.smtpUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.smtpUser]])]), n("label", SC, [n("span", null, K(W(O)("rechnungswerk", "Passwort")), 1), Z(n("input", {
						"onUpdate:modelValue": t[42] ||= (e) => Ce.value = e,
						class: "rw-input",
						type: "password",
						placeholder: c.value.smtpPasswordSet ? W(O)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, CC), [[D, Ce.value]])])]),
					n("div", wC, [R(W(V), {
						disabled: !c.value.smtpHost || Te.value,
						onClick: Ze
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Verbindung testen")), 1)]),
						_: 1
					}, 8, ["disabled"]), Ee.value ? (X(), U("span", {
						key: 0,
						class: J(["smtp-test__result", De.value ? "rw-ok" : "rw-err"])
					}, K(Ee.value), 3)) : Y("", !0)])
				], 512), [[Ct, y.value === "smtp"]]),
				Z(n("section", TC, [
					n("h3", null, K(W(O)("rechnungswerk", "DATEV-Rückmeldung (IMAP, optional)")), 1),
					n("p", EC, K(W(O)("rechnungswerk", "DATEV bestätigt hochgeladene Belege per Antwort-Mail an die Absenderadresse. Mit diesem IMAP-Konto wird das Postfach periodisch geprüft und der Status (gesendet → bestätigt) automatisch gesetzt. In der Regel dasselbe Postfach wie der SMTP-Absender.")), 1),
					n("div", DC, [
						n("label", OC, [n("span", null, K(W(O)("rechnungswerk", "Server (Host)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[43] ||= (e) => c.value.imapHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "imap.example.com"
						}, null, 512), [[D, c.value.imapHost]])]),
						n("label", kC, [n("span", null, K(W(O)("rechnungswerk", "Port")), 1), Z(n("input", {
							"onUpdate:modelValue": t[44] ||= (e) => c.value.imapPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "993"
						}, null, 512), [[
							D,
							c.value.imapPort,
							void 0,
							{ number: !0 }
						]])]),
						n("label", AC, [n("span", null, K(W(O)("rechnungswerk", "Verschlüsselung")), 1), Z(n("select", {
							"onUpdate:modelValue": t[45] ||= (e) => c.value.imapSecurity = e,
							class: "rw-input"
						}, [...t[64] ||= [
							n("option", { value: "ssl" }, "SSL/TLS", -1),
							n("option", { value: "starttls" }, "STARTTLS", -1),
							n("option", { value: "tls" }, "TLS", -1)
						]], 512), [[S, c.value.imapSecurity]])])
					]),
					n("div", jC, [n("label", MC, [n("span", null, K(W(O)("rechnungswerk", "Benutzer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[46] ||= (e) => c.value.imapUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.imapUser]])]), n("label", NC, [n("span", null, K(W(O)("rechnungswerk", "Passwort")), 1), Z(n("input", {
						"onUpdate:modelValue": t[47] ||= (e) => we.value = e,
						class: "rw-input",
						type: "password",
						placeholder: c.value.imapPasswordSet ? W(O)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, PC), [[D, we.value]])])]),
					R(W(wt), {
						modelValue: c.value.imapCleanup,
						disabled: !c.value.imapHost,
						"onUpdate:modelValue": t[48] ||= (e) => c.value.imapCleanup = e
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Bestätigte DATEV-Quittungen nach Verarbeitung in den Papierkorb verschieben (nur eigene, bestätigte Mails)")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"])
				], 512), [[Ct, y.value === "datev"]]),
				Z(n("section", FC, [
					n("h3", null, K(W(O)("rechnungswerk", "Standardtexte")), 1),
					n("p", IC, K(W(O)("rechnungswerk", "Anrede-, Einleitungs- und Schlusstexte werden jetzt als Textbausteine verwaltet – getrennt für Rechnungen und Angebote, mit mehreren Vorlagen je Textbereich.")), 1),
					R(W(V), { onClick: ee }, {
						icon: M(() => [R(yo, { size: 20 })]),
						default: M(() => [H(" " + K(W(O)("rechnungswerk", "Textbausteine verwalten")), 1)]),
						_: 1
					})
				], 512), [[Ct, y.value === "texte"]]),
				Z(n("section", LC, [
					n("h3", null, K(W(O)("rechnungswerk", "Zugriff & Administration")), 1),
					n("p", RC, K(W(O)("rechnungswerk", "Lege fest, wer RechnungsWerk nutzen darf. Nextcloud-Server-Administratoren sind immer Admin.")), 1),
					n("div", zC, [
						n("span", BC, K(W(O)("rechnungswerk", "App-Administratoren")), 1),
						n("p", VC, K(W(O)("rechnungswerk", "Dürfen Firmendaten, Nummernkreis, DATEV und den Zugriff festlegen.")), 1),
						R(W(At), {
							modelValue: _e.value,
							"onUpdate:modelValue": t[49] ||= (e) => _e.value = e,
							options: ye.value,
							loading: be.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: W(O)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: Fe
						}, {
							"no-options": M(() => [H(K(P.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					]),
					n("div", HC, [
						n("span", UC, K(W(O)("rechnungswerk", "Berechtigte Nutzer")), 1),
						n("p", WC, K(W(O)("rechnungswerk", "Dürfen Rechnungen anlegen, sehen, herunterladen und versenden.")), 1),
						R(W(At), {
							modelValue: ve.value,
							"onUpdate:modelValue": t[50] ||= (e) => ve.value = e,
							options: ye.value,
							loading: be.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: W(O)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: Fe
						}, {
							"no-options": M(() => [H(K(P.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					])
				], 512), [[Ct, y.value === "zugriff"]]),
				Z(n("section", GC, [n("h3", null, K(W(O)("rechnungswerk", "WerkPlus")), 1), R(e9)], 512), [[Ct, y.value === "werkplus"]]),
				Z(n("section", KC, [n("h3", null, K(W(O)("rechnungswerk", "API-Schlüssel")), 1), R(s7)], 512), [[Ct, y.value === "apikeys"]]),
				o("mcp") ? Z((X(), U("section", qC, [n("h3", null, K(W(O)("rechnungswerk", "KI-Zugriff über MCP")), 1), R(j7)], 512)), [[Ct, y.value === "mcp"]]) : Y("", !0),
				Z(n("div", JC, [R(W(V), {
					variant: "primary",
					disabled: W(r).saving || xe.value,
					onClick: Xe
				}, {
					icon: M(() => [R(a6, { size: 20 })]),
					default: M(() => [H(" " + K(W(O)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])], 512), [[Ct, !["werkplus", "mcp"].includes(y.value)]])
			])])) : Y("", !0),
			R(hm, {
				open: ne.value,
				name: W(O)("rechnungswerk", "Kleinunternehmer §19 aktivieren"),
				message: W(O)("rechnungswerk", "Damit werden künftige Rechnungen ohne Umsatzsteuer ausgewiesen (§19 UStG). Bestehende festgeschriebene Rechnungen bleiben unverändert. Fortfahren?"),
				confirmLabel: W(O)("rechnungswerk", "Aktivieren"),
				onClose: t[51] ||= (e) => ne.value = !1,
				onConfirm: Le
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			R(hm, {
				open: re.value,
				name: W(O)("rechnungswerk", "Automatischen DATEV-Versand aktivieren"),
				message: W(O)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben automatisch eine E-Mail mit der E-Rechnung an die hinterlegte DATEV-Upload-Mail gesendet. Fortfahren?"),
				confirmLabel: W(O)("rechnungswerk", "Aktivieren"),
				onClose: t[52] ||= (e) => re.value = !1,
				onConfirm: ze
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			R(hm, {
				open: ie.value,
				name: W(O)("rechnungswerk", "Automatische Ablage aktivieren"),
				message: W(O)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben die ZUGFeRD-PDF automatisch im gewählten Ordner abgelegt. Alle Personen mit Zugriff auf den Ordner können die Rechnungen sehen. Fortfahren?"),
				confirmLabel: W(O)("rechnungswerk", "Aktivieren"),
				onClose: t[53] ||= (e) => ie.value = !1,
				onConfirm: He
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			R(hm, {
				open: ae.value,
				name: W(O)("rechnungswerk", "Nummernkreis auf „Fortlaufend“ stellen"),
				message: W(O)("rechnungswerk", "Der Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Der Modus wirkt sich auf alle künftig festgeschriebenen Rechnungen aus. Fortfahren?"),
				confirmLabel: W(O)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[54] ||= (e) => ae.value = !1,
				onConfirm: We
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			R(hm, {
				open: oe.value,
				name: W(O)("rechnungswerk", "Angebots-Nummernkreis auf „Fortlaufend“ stellen"),
				message: W(O)("rechnungswerk", "Der Angebots-Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Fortfahren?"),
				confirmLabel: W(O)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[55] ||= (e) => oe.value = !1,
				onConfirm: Ke
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-b7118c8b"]]), XC = { class: "rw-view" }, ZC = { class: "rw-view__head" }, QC = { class: "rw-view__actions" }, $C = ["placeholder", "aria-label"], ew = { class: "rw-hint" }, tw = {
	key: 2,
	class: "rw-table-wrap"
}, nw = { class: "rw-table" }, rw = { class: "rw-muted" }, iw = 50, aw = /* @__PURE__ */ G({
	__name: "AuditView",
	setup(e) {
		let t = E([]), r = E(""), i = E(!1), a = E(!1), o = E(!1), s = E("");
		function c(e) {
			return hg(e) ?? {
				name: "audit",
				params: {}
			};
		}
		let l = 0;
		async function d(e) {
			let n = ++l;
			i.value = !0, s.value = "";
			try {
				let i = await dg(r.value.trim(), iw, e);
				if (n !== l) return;
				let a = new Set(t.value.map((e) => e.id));
				t.value = e === 0 ? i : [...t.value, ...i.filter((e) => !a.has(e.id))], o.value = i.length === iw;
			} catch {
				n === l && (s.value = O("rechnungswerk", "Das Protokoll konnte nicht geladen werden."));
			} finally {
				n === l && (i.value = !1, a.value = !0);
			}
		}
		function f() {
			d(t.value.length);
		}
		let p;
		return T(r, () => {
			clearTimeout(p), p = setTimeout(() => d(0), 300);
		}), Ut(() => d(0)), (e, l) => {
			let d = Se("router-link");
			return X(), U("div", XC, [
				n("div", ZC, [n("h2", null, K(W(O)("rechnungswerk", "Protokoll")), 1), n("div", QC, [Z(n("input", {
					"onUpdate:modelValue": l[0] ||= (e) => r.value = e,
					class: "rw-input",
					type: "search",
					placeholder: W(O)("rechnungswerk", "Nach Nummer filtern"),
					"aria-label": W(O)("rechnungswerk", "Nach Nummer filtern")
				}, null, 8, $C), [[D, r.value]])])]),
				n("p", ew, K(W(O)("rechnungswerk", "Wer was an Rechnungen und Angeboten getan hat, auch über API-Schlüssel. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1),
				s.value ? (X(), z(W($), {
					key: 0,
					type: "error",
					text: s.value
				}, null, 8, ["text"])) : Y("", !0),
				a.value && t.value.length === 0 && !s.value ? (X(), z(W(ve), {
					key: 1,
					name: W(O)("rechnungswerk", "Keine Einträge")
				}, {
					icon: M(() => [R(ts, { size: 20 })]),
					_: 1
				}, 8, ["name"])) : t.value.length > 0 ? (X(), U("div", tw, [n("table", nw, [n("thead", null, [n("tr", null, [
					n("th", null, K(W(O)("rechnungswerk", "Zeitpunkt")), 1),
					n("th", null, K(W(O)("rechnungswerk", "Beleg")), 1),
					n("th", null, K(W(O)("rechnungswerk", "Vorgang")), 1),
					n("th", null, K(W(O)("rechnungswerk", "Durch")), 1)
				])]), n("tbody", null, [(X(!0), U(F, null, u(t.value, (e) => (X(), U("tr", { key: e.id }, [
					n("td", rw, K(W(gg)(e.createdAt)), 1),
					n("td", null, [e.documentExists && e.documentType !== "recurring_template" ? (X(), z(d, {
						key: 0,
						to: c(e)
					}, {
						default: M(() => [H(K(W(mg)(e)), 1)]),
						_: 2
					}, 1032, ["to"])) : (X(), U(F, { key: 1 }, [H(K(W(mg)(e)), 1)], 64))]),
					n("td", null, K(W(fg)(e.action)), 1),
					n("td", null, K(W(pg)(e)), 1)
				]))), 128))])])])) : Y("", !0),
				o.value ? (X(), z(W(V), {
					key: 3,
					disabled: i.value,
					onClick: f
				}, {
					default: M(() => [H(K(W(O)("rechnungswerk", "Mehr laden")), 1)]),
					_: 1
				}, 8, ["disabled"])) : Y("", !0)
			]);
		};
	}
}), ow = {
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
}, sw = ["aria-hidden", "aria-label"], cw = [
	"fill",
	"width",
	"height"
], lw = { key: 0 };
function uw(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-down-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", lw, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z" }, null, -1)], 8, cw))], 16, sw);
}
var dw = /*#__PURE__*/ Q(ow, [["render", uw]]), fw = {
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
}, pw = ["aria-hidden", "aria-label"], mw = [
	"fill",
	"width",
	"height"
], hw = { key: 0 };
function gw(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-up-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", hw, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, mw))], 16, pw);
}
var _w = /*#__PURE__*/ Q(fw, [["render", gw]]), vw = {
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
}, yw = ["aria-hidden", "aria-label"], bw = [
	"fill",
	"width",
	"height"
], xw = { key: 0 };
function Sw(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bank-check-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", xw, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M17.8 21.2L15 18.2L16.2 17L17.8 18.6L21.4 15L22.6 16.4L17.8 21.2M13 10H10V17H12.1C12.2 16.2 12.6 15.4 13 14.7V10M16 10V12.3C16.6 12.1 17.3 12 18 12C18.3 12 18.7 12 19 12.1V10H16M12.1 19H2V22H13.5C12.8 21.2 12.3 20.1 12.1 19M21 6L11.5 1L2 6V8H21V6M7 17V10H4V17H7Z" }, null, -1)], 8, bw))], 16, yw);
}
var Cw = /*#__PURE__*/ Q(vw, [["render", Sw]]), ww = {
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
}, Tw = ["aria-hidden", "aria-label"], Ew = [
	"fill",
	"width",
	"height"
], Dw = { key: 0 };
function Ow(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon delete-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", Dw, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z" }, null, -1)], 8, Ew))], 16, Tw);
}
var kw = /*#__PURE__*/ Q(ww, [["render", Ow]]), Aw = { class: "rw-view" }, jw = { class: "rw-view__head" }, Mw = { class: "rw-skipped" }, Nw = { class: "rw-section" }, Pw = { class: "rw-toolbar" }, Fw = ["aria-label"], Iw = [
	"data-scheme",
	"aria-pressed",
	"onClick"
], Lw = { class: "rw-field rw-until-field" }, Rw = { class: "rw-hint" }, zw = {
	key: 1,
	class: "rw-hint"
}, Bw = {
	key: 2,
	class: "rw-table-wrap"
}, Vw = { class: "rw-table" }, Hw = { class: "rw-col-check" }, Uw = { class: "hidden-visually" }, Ww = { class: "num" }, Gw = { class: "rw-due" }, Kw = { class: "rw-col-check" }, qw = [
	"checked",
	"disabled",
	"aria-label",
	"onChange"
], Jw = { class: "rw-nowrap" }, Yw = { class: "rw-nowrap" }, Xw = {
	key: 0,
	class: "rw-subline"
}, Zw = { class: "rw-nowrap" }, Qw = { class: "rw-nowrap" }, $w = ["title"], eT = { class: "hidden-visually" }, tT = { class: "num" }, nT = { class: "rw-due-actions" }, rT = { class: "rw-chip rw-chip--sum rw-due-sum" }, iT = {
	key: 0,
	class: "rw-section"
}, aT = { class: "rw-hint" }, oT = { class: "rw-table-wrap" }, sT = { class: "rw-table" }, cT = { class: "num" }, lT = { class: "rw-problems" }, uT = { class: "rw-nowrap" }, dT = { class: "rw-nowrap" }, fT = { class: "rw-nowrap" }, pT = { class: "rw-problem-reason" }, mT = { class: "num" }, hT = { class: "rw-section" }, gT = {
	key: 0,
	class: "rw-hint"
}, _T = {
	key: 1,
	class: "rw-table-wrap"
}, vT = { class: "rw-table" }, yT = { class: "num" }, bT = { class: "num" }, xT = { class: "rw-batches" }, ST = { class: "rw-batch" }, CT = { class: "rw-nowrap" }, wT = { class: "rw-subline" }, TT = { class: "rw-nowrap" }, ET = { class: "num" }, DT = { class: "num" }, OT = {
	key: 0,
	class: "rw-subline"
}, kT = { class: "rw-col-actions" }, AT = { class: "rw-actions" }, jT = {
	key: 0,
	class: "rw-batch-items"
}, MT = { colspan: "7" }, NT = {
	key: 1,
	class: "rw-table rw-table--nested"
}, PT = { class: "num" }, FT = { class: "rw-nowrap" }, IT = { class: "rw-nowrap" }, LT = { class: "num" }, RT = { class: "rw-subline" }, zT = { class: "rw-col-actions" }, BT = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "SepaBatchesView",
	setup(e) {
		let t = ["CORE", "B2B"], r = Vc(), i = Bc(), a = j(() => i.info?.canEdit === !0), o = E(null), s = E([]), c = E("CORE"), l = E(""), d = E(/* @__PURE__ */ new Set()), p = E(!1), m = E(!1), h = E(""), g = E(""), _ = E([]), v = E(null), y = j(() => (o.value?.items ?? []).filter((e) => e.problem === null && e.scheme === c.value)), ee = j(() => (o.value?.items ?? []).filter((e) => e.problem !== null)), b = E(null), x = E([]), S = E(!1), te = E(null), C = j(() => y.value.filter((e) => d.value.has(e.invoiceId)).map((e) => e.invoiceId)), w = j(() => y.value.filter((e) => d.value.has(e.invoiceId)).reduce((e, t) => e + t.totalCents, 0));
		function T(e) {
			return e === "B2B" ? O("rechnungswerk", "Firmenlastschrift") : O("rechnungswerk", "Basislastschrift");
		}
		function re(e) {
			return e === "FNAL" ? O("rechnungswerk", "Letztmalig, beendet das Mandat") : O("rechnungswerk", "Einmalig, beendet das Mandat");
		}
		function ie(e) {
			return e === "submitted" ? O("rechnungswerk", "Eingereicht") : e === "discarded" ? O("rechnungswerk", "Verworfen") : O("rechnungswerk", "Offen");
		}
		let ae = d_;
		function oe(e) {
			return e.status === "submitted" && e.submittedAt !== null ? O("rechnungswerk", "am {date} von {user}", {
				date: f_(e.submittedAt),
				user: e.submittedByName ?? e.submittedBy ?? "—"
			}) : e.status === "discarded" && e.discardedAt !== null ? O("rechnungswerk", "am {date} von {user}", {
				date: f_(e.discardedAt),
				user: e.discardedByName ?? e.discardedBy ?? "—"
			}) : "";
		}
		function se(e) {
			let t = e.returnedAt === null ? "—" : f_(e.returnedAt);
			return e.returnReason ? O("rechnungswerk", "{reason}, erfasst am {date}", {
				reason: e.returnReason,
				date: t
			}) : O("rechnungswerk", "erfasst am {date}", { date: t });
		}
		async function ce(e) {
			S.value = !0;
			try {
				let t = (await $h(e)).items;
				b.value === e && (x.value = t);
			} catch (t) {
				b.value === e && (pe(t, O("rechnungswerk", "Laden fehlgeschlagen")), x.value = []);
			} finally {
				b.value === e && (S.value = !1);
			}
		}
		async function le(e) {
			b.value === e.id ? b.value = null : (b.value = e.id, await ce(e.id));
		}
		async function k(e) {
			let t = te.value;
			if (te.value = null, t !== null) {
				m.value = !0, h.value = "", g.value = "";
				try {
					g.value = await ag(t.invoiceId, t.number, e);
				} catch (e) {
					pe(e, O("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					m.value = !1;
				}
				await ye();
			}
		}
		function ue(e) {
			let t = ae(e.collectionDateMin);
			return e.collectionDateMax && e.collectionDateMax !== e.collectionDateMin ? `${t} – ${ae(e.collectionDateMax)}` : t;
		}
		function de(e, t) {
			let n = new Set(d.value);
			t ? n.add(e) : n.delete(e), d.value = n;
		}
		function pe(e, t) {
			h.value = e.message ?? t;
		}
		async function me() {
			p.value = !0;
			try {
				let e = await Zh(l.value);
				o.value = e, l.value = e.until, d.value = new Set(e.items.filter((e) => e.problem === null).map((e) => e.invoiceId));
			} catch (e) {
				pe(e, O("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				p.value = !1;
			}
		}
		async function he() {
			try {
				s.value = await Qh();
			} catch (e) {
				pe(e, O("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}
		let ge = j(() => {
			switch (v.value?.kind) {
				case "submit": return O("rechnungswerk", "Als eingereicht markieren");
				case "discard": return O("rechnungswerk", "Sammeldatei verwerfen");
				default: return O("rechnungswerk", "Sammeldatei erzeugen");
			}
		}), A = j(() => {
			let e = v.value;
			return e === null ? "" : e.kind === "create" ? O("rechnungswerk", "In eine Sammeldatei übernehmen? Anzahl: {count}, Summe: {sum}, {scheme}. Die Rechnungen sind danach eingeplant und lassen sich erst wieder stornieren, wenn die Datei verworfen ist.", {
				count: C.value.length,
				sum: Dd(w.value),
				scheme: T(c.value)
			}) : e.kind === "submit" ? O("rechnungswerk", "Erst markieren, wenn die Datei bei der Bank hochgeladen ist. Danach zählt der Einzug am Mandat, letztmalige und einmalige Mandate enden, und die Datei lässt sich nicht mehr verwerfen.") : O("rechnungswerk", "Nur verwerfen, wenn die Datei nicht bei der Bank eingereicht wurde. Die Rechnungen sind danach wieder fällig; ein erneutes Einreichen der alten Datei würde doppelt einziehen.");
		}), _e = j(() => {
			switch (v.value?.kind) {
				case "submit": return O("rechnungswerk", "Eingereicht");
				case "discard": return O("rechnungswerk", "Verwerfen");
				default: return O("rechnungswerk", "Erzeugen");
			}
		});
		async function ve() {
			let e = v.value;
			if (v.value = null, e !== null) {
				m.value = !0, h.value = "", g.value = "", _.value = [];
				try {
					if (e.kind === "create") {
						let e = await eg(C.value, c.value);
						_.value = e.skipped, g.value = O("rechnungswerk", "Sammeldatei erzeugt, Anzahl Lastschriften: {count}. Jetzt herunterladen und bei der Bank einreichen.", { count: e.batch.txCount });
					} else if (e.kind === "submit") {
						let t = await tg(e.batch.id), n = Array.isArray(t.warnings) ? [] : t.warnings.revokedMandates ?? [];
						g.value = n.length > 0 ? O("rechnungswerk", "Als eingereicht markiert. Achtung, inzwischen widerrufen oder verfallen: {mandates}. Diese Einzüge bitte mit der Bank klären.", { mandates: n.join(", ") }) : O("rechnungswerk", "Als eingereicht markiert.");
					} else await ng(e.batch.id), g.value = O("rechnungswerk", "Sammeldatei verworfen. Die Rechnungen sind wieder fällig.");
				} catch (e) {
					pe(e, O("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					m.value = !1;
				}
				await ye();
			}
		}
		async function ye() {
			await Promise.all(r ? [me(), he()] : [he()]), b.value !== null && await ce(b.value);
		}
		return Ut(async () => {
			await Promise.all(r ? [me(), he()] : [he()]);
		}), (e, i) => {
			let E = Se("router-link");
			return X(), U("div", Aw, [
				n("div", jw, [n("h2", null, K(W(O)("rechnungswerk", "Lastschriften")), 1)]),
				h.value ? (X(), z(W($), {
					key: 0,
					type: "error",
					text: h.value
				}, null, 8, ["text"])) : Y("", !0),
				g.value ? (X(), z(W($), {
					key: 1,
					type: "success",
					text: g.value
				}, null, 8, ["text"])) : Y("", !0),
				_.value.length > 0 ? (X(), z(W($), {
					key: 2,
					type: "warning",
					text: W(O)("rechnungswerk", "Nicht in die Datei aufgenommen:")
				}, {
					default: M(() => [n("ul", Mw, [(X(!0), U(F, null, u(_.value, (e) => (X(), U("li", { key: e.invoiceId }, K(e.number ?? `#${e.invoiceId}`) + ": " + K(e.message), 1))), 128))])]),
					_: 1
				}, 8, ["text"])) : Y("", !0),
				W(r) ? Y("", !0) : (X(), z(W($), {
					key: 3,
					type: "warning",
					text: W(O)("rechnungswerk", "Neue Sammeldateien erfordern eine aktive WerkPlus-Lizenz. Offene Dateien lassen sich weiter herunterladen, als eingereicht markieren oder verwerfen.")
				}, null, 8, ["text"])),
				W(r) ? (X(), U(F, { key: 4 }, [n("section", Nw, [
					n("h3", null, K(W(O)("rechnungswerk", "Fällige Lastschriften")), 1),
					(X(!0), U(F, null, u(o.value?.blocking ?? [], (e) => (X(), z(W($), {
						key: e,
						type: "error",
						text: e
					}, null, 8, ["text"]))), 128)),
					n("div", Pw, [n("div", {
						class: "rw-seg",
						role: "group",
						"aria-label": W(O)("rechnungswerk", "Lastschriftart")
					}, [(X(), U(F, null, u(t, (e) => n("button", {
						key: e,
						type: "button",
						"data-scheme": e,
						class: J(["rw-seg__btn", { active: c.value === e }]),
						"aria-pressed": c.value === e,
						onClick: (t) => c.value = e
					}, K(T(e)), 11, Iw)), 64))], 8, Fw), n("label", Lw, [n("span", null, K(W(O)("rechnungswerk", "Fällig bis")), 1), Z(n("input", {
						"onUpdate:modelValue": i[0] ||= (e) => l.value = e,
						class: "rw-input rw-until",
						type: "date",
						onChange: me
					}, null, 544), [[D, l.value]])])]),
					n("p", Rw, K(W(O)("rechnungswerk", "Eingezogen wird am Fälligkeitstag, frühestens am {date} (Einreichungsvorlauf). Eine Datei enthält nur eine Lastschriftart.", { date: W(ae)(o.value?.earliestCollection ?? null) })), 1),
					p.value && !o.value ? (X(), z(W(f), {
						key: 0,
						size: 32
					})) : y.value.length === 0 ? (X(), U("p", zw, K(W(O)("rechnungswerk", "Keine fälligen Lastschriften dieser Art.")), 1)) : (X(), U("div", Bw, [n("table", Vw, [n("thead", null, [n("tr", null, [
						n("th", Hw, [n("span", Uw, K(W(O)("rechnungswerk", "Auswahl")), 1)]),
						n("th", null, K(W(O)("rechnungswerk", "Nummer")), 1),
						n("th", null, K(W(O)("rechnungswerk", "Empfänger")), 1),
						n("th", null, K(W(O)("rechnungswerk", "Mandat")), 1),
						n("th", null, K(W(O)("rechnungswerk", "Fällig")), 1),
						n("th", null, K(W(O)("rechnungswerk", "Einzug")), 1),
						n("th", Ww, K(W(O)("rechnungswerk", "Betrag")), 1)
					])]), n("tbody", Gw, [(X(!0), U(F, null, u(y.value, (e) => (X(), U("tr", { key: e.invoiceId }, [
						n("td", Kw, [n("input", {
							type: "checkbox",
							checked: d.value.has(e.invoiceId),
							disabled: !a.value,
							"aria-label": W(O)("rechnungswerk", "Rechnung {number} einziehen", { number: e.number ?? "" }),
							onChange: (t) => de(e.invoiceId, t.target.checked)
						}, null, 40, qw)]),
						n("td", Jw, K(e.number), 1),
						n("td", null, K(e.recipientName ?? "—"), 1),
						n("td", Yw, [H(K(e.mandateReference ?? "—") + " ", 1), e.sequenceType && e.sequenceType !== "RCUR" ? (X(), U("div", Xw, K(re(e.sequenceType)), 1)) : Y("", !0)]),
						n("td", Zw, K(W(ae)(e.dueDate)), 1),
						n("td", Qw, [H(K(W(ae)(e.collectionDate)) + " ", 1), e.dueDate && e.collectionDate > e.dueDate ? (X(), U(F, { key: 0 }, [n("span", {
							class: "rw-later",
							"aria-hidden": "true",
							title: W(O)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")
						}, "*", 8, $w), n("span", eT, K(W(O)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")), 1)], 64)) : Y("", !0)]),
						n("td", tT, K(W(Dd)(e.totalCents)), 1)
					]))), 128))])])])),
					n("div", nT, [n("span", rT, [H(K(W(O)("rechnungswerk", "{count} ausgewählt:", { count: C.value.length })) + " ", 1), n("strong", null, K(W(Dd)(w.value)), 1)]), a.value ? (X(), z(W(V), {
						key: 0,
						class: "rw-create",
						variant: "primary",
						disabled: C.value.length === 0 || (o.value?.blocking.length ?? 0) > 0 || m.value,
						onClick: i[1] ||= (e) => v.value = { kind: "create" }
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Sammeldatei erzeugen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0)])
				]), ee.value.length > 0 ? (X(), U("section", iT, [
					n("h3", null, K(W(O)("rechnungswerk", "Probleme")), 1),
					n("p", aT, K(W(O)("rechnungswerk", "Diese fälligen Lastschrift-Rechnungen können derzeit nicht eingezogen werden. Der Grund steht in der Zeile.")), 1),
					n("div", oT, [n("table", sT, [n("thead", null, [n("tr", null, [
						n("th", null, K(W(O)("rechnungswerk", "Nummer")), 1),
						n("th", null, K(W(O)("rechnungswerk", "Empfänger")), 1),
						n("th", null, K(W(O)("rechnungswerk", "Mandat")), 1),
						n("th", null, K(W(O)("rechnungswerk", "Fällig")), 1),
						n("th", null, K(W(O)("rechnungswerk", "Grund")), 1),
						n("th", cT, K(W(O)("rechnungswerk", "Betrag")), 1)
					])]), n("tbody", lT, [(X(!0), U(F, null, u(ee.value, (e) => (X(), U("tr", { key: e.invoiceId }, [
						n("td", uT, [R(E, {
							class: "rw-doc-link",
							to: {
								name: "invoice-detail",
								params: { id: String(e.invoiceId) }
							}
						}, {
							default: M(() => [H(K(e.number), 1)]),
							_: 2
						}, 1032, ["to"])]),
						n("td", null, K(e.recipientName ?? "—"), 1),
						n("td", dT, K(e.mandateReference ?? "—"), 1),
						n("td", fT, K(W(ae)(e.dueDate)), 1),
						n("td", pT, K(e.problem?.message), 1),
						n("td", mT, K(W(Dd)(e.totalCents)), 1)
					]))), 128))])])])
				])) : Y("", !0)], 64)) : Y("", !0),
				n("section", hT, [n("h3", null, K(W(O)("rechnungswerk", "Sammeldateien")), 1), s.value.length === 0 ? (X(), U("p", gT, K(W(O)("rechnungswerk", "Noch keine Sammeldatei erzeugt.")), 1)) : (X(), U("div", _T, [n("table", vT, [n("thead", null, [n("tr", null, [
					n("th", null, K(W(O)("rechnungswerk", "Erzeugt")), 1),
					n("th", null, K(W(O)("rechnungswerk", "Art")), 1),
					n("th", null, K(W(O)("rechnungswerk", "Einzug")), 1),
					n("th", yT, K(W(O)("rechnungswerk", "Anzahl")), 1),
					n("th", bT, K(W(O)("rechnungswerk", "Summe")), 1),
					n("th", null, K(W(O)("rechnungswerk", "Status")), 1),
					i[4] ||= n("th", { class: "rw-col-actions" }, null, -1)
				])]), n("tbody", xT, [(X(!0), U(F, null, u(s.value, (e) => (X(), U(F, { key: e.id }, [n("tr", ST, [
					n("td", CT, [H(K(W(f_)(e.createdAt)) + " ", 1), n("div", wT, K(e.msgId), 1)]),
					n("td", null, K(T(e.scheme)), 1),
					n("td", TT, K(ue(e)), 1),
					n("td", ET, K(e.txCount), 1),
					n("td", DT, K(W(Dd)(e.totalCents)), 1),
					n("td", null, [H(K(ie(e.status)) + " ", 1), oe(e) ? (X(), U("div", OT, K(oe(e)), 1)) : Y("", !0)]),
					n("td", kT, [n("div", AT, [
						R(W(V), {
							class: "rw-positions",
							variant: "tertiary",
							"aria-expanded": b.value === e.id ? "true" : "false",
							"aria-label": b.value === e.id ? W(O)("rechnungswerk", "Positionen ausblenden") : W(O)("rechnungswerk", "Positionen"),
							title: b.value === e.id ? W(O)("rechnungswerk", "Positionen ausblenden") : W(O)("rechnungswerk", "Positionen"),
							onClick: (t) => le(e)
						}, {
							icon: M(() => [b.value === e.id ? (X(), z(_w, {
								key: 0,
								size: 20
							})) : (X(), z(dw, {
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
						e.status === "discarded" ? Y("", !0) : (X(), z(W(V), {
							key: 0,
							class: "rw-download",
							variant: "tertiary",
							"aria-label": W(O)("rechnungswerk", "Herunterladen"),
							title: W(O)("rechnungswerk", "Herunterladen"),
							onClick: (t) => W(rg)(e.id)
						}, {
							icon: M(() => [R(wl, { size: 20 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						])),
						a.value && e.status === "created" ? (X(), z(W(fe), {
							key: 1,
							disabled: m.value,
							"aria-label": W(O)("rechnungswerk", "Aktionen")
						}, {
							default: M(() => [R(W(ne), {
								class: "rw-submit",
								closeAfterClick: !0,
								onClick: (t) => v.value = {
									kind: "submit",
									batch: e
								}
							}, {
								icon: M(() => [R(Cw, { size: 20 })]),
								default: M(() => [H(" " + K(W(O)("rechnungswerk", "Als eingereicht markieren")), 1)]),
								_: 1
							}, 8, ["onClick"]), R(W(ne), {
								class: "rw-discard",
								closeAfterClick: !0,
								onClick: (t) => v.value = {
									kind: "discard",
									batch: e
								}
							}, {
								icon: M(() => [R(kw, { size: 20 })]),
								default: M(() => [H(" " + K(W(O)("rechnungswerk", "Verwerfen")), 1)]),
								_: 1
							}, 8, ["onClick"])]),
							_: 2
						}, 1032, ["disabled", "aria-label"])) : Y("", !0)
					])])
				]), b.value === e.id ? (X(), U("tr", jT, [n("td", MT, [S.value ? (X(), z(W(f), {
					key: 0,
					size: 24
				})) : (X(), U("table", NT, [n("thead", null, [n("tr", null, [
					n("th", null, K(W(O)("rechnungswerk", "Rechnung")), 1),
					n("th", null, K(W(O)("rechnungswerk", "Zahler")), 1),
					n("th", null, K(W(O)("rechnungswerk", "Mandat")), 1),
					n("th", PT, K(W(O)("rechnungswerk", "Betrag")), 1),
					n("th", null, K(W(O)("rechnungswerk", "Stand")), 1),
					i[5] ||= n("th", { class: "rw-col-actions" }, null, -1)
				])]), n("tbody", null, [(X(!0), U(F, null, u(x.value, (t) => (X(), U("tr", {
					key: t.id,
					class: "rw-item"
				}, [
					n("td", FT, [R(E, {
						class: "rw-doc-link",
						to: {
							name: "invoice-detail",
							params: { id: String(t.invoiceId) }
						}
					}, {
						default: M(() => [H(K(t.invoiceNumber), 1)]),
						_: 2
					}, 1032, ["to"])]),
					n("td", null, K(t.debtorName ?? "—"), 1),
					n("td", IT, K(t.mandateReference), 1),
					n("td", LT, K(W(Dd)(t.amountCents)), 1),
					n("td", null, [t.status === "returned" ? (X(), U(F, { key: 0 }, [H(K(W(O)("rechnungswerk", "Zurückgegeben")) + " ", 1), n("div", RT, K(se(t)), 1)], 64)) : (X(), U(F, { key: 1 }, [H(K(e.status === "submitted" ? W(O)("rechnungswerk", "Eingereicht") : W(O)("rechnungswerk", "In der Datei")), 1)], 64))]),
					n("td", zT, [a.value && e.status === "submitted" && t.status === "included" ? (X(), z(W(V), {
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
						default: M(() => [H(K(W(O)("rechnungswerk", "Als Rücklastschrift erfassen")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : Y("", !0)])
				]))), 128))])]))])])) : Y("", !0)], 64))), 128))])])]))]),
				R(hm, {
					open: v.value !== null,
					name: ge.value,
					message: A.value,
					confirmLabel: _e.value,
					destructive: v.value?.kind === "discard",
					onClose: i[2] ||= (e) => v.value = null,
					onConfirm: ve
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel",
					"destructive"
				]),
				R(Jh, {
					open: te.value !== null,
					number: te.value?.number ?? null,
					sequenceType: te.value?.sequenceType ?? null,
					onClose: i[3] ||= (e) => te.value = null,
					onConfirm: k
				}, null, 8, [
					"open",
					"number",
					"sequenceType"
				])
			]);
		};
	}
}), [["__scopeId", "data-v-a997f564"]]), VT = { class: "rw-view" }, HT = { class: "rw-view__head" }, UT = {
	key: 5,
	class: "rw-table-wrap"
}, WT = { class: "rw-table" }, GT = { class: "num" }, KT = ["onClick"], qT = {
	key: 0,
	class: "rw-status-note"
}, JT = {
	key: 1,
	class: "rw-status-note"
}, YT = {
	key: 2,
	class: "rw-status-note"
}, XT = { class: "num" }, ZT = { class: "rw-col-actions" }, QT = {
	key: 0,
	class: "rw-actions"
}, $T = { class: "rw-resume-choice" }, eE = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "RecurringView",
	setup(e) {
		let t = ti(), r = Yg(), i = Bc(), a = j(() => !Uc()), o = j(() => i.info?.canEdit === !0), s = j(() => o.value && !a.value), c = E(""), l = E(!1), d = E(""), p = E(null), m = E(null), h = E(!1), g = (e) => ({
			active: O("rechnungswerk", "Aktiv"),
			paused: O("rechnungswerk", "Angehalten"),
			ended: O("rechnungswerk", "Beendet")
		})[e], _ = (e) => e === 1 ? O("rechnungswerk", "monatlich") : e === 3 ? O("rechnungswerk", "vierteljährlich") : e === 6 ? O("rechnungswerk", "halbjährlich") : O("rechnungswerk", "jährlich"), v = (e) => ({
			draft: O("rechnungswerk", "Nur Entwürfe"),
			commit: O("rechnungswerk", "Festschreiben"),
			commit_send: O("rechnungswerk", "Festschreiben und senden")
		})[e];
		function y() {
			s.value && t.push({ name: "recurring-new" });
		}
		function ee(e) {
			t.push({
				name: "recurring-detail",
				params: { id: String(e) }
			});
		}
		function b(e) {
			m.value = e, p.value = "pause";
		}
		function x(e) {
			s.value && (m.value = e, h.value = !1, p.value = "resume");
		}
		function S(e) {
			s.value && (m.value = e, p.value = "end");
		}
		function te(e) {
			m.value = e, p.value = "delete";
		}
		function C() {
			p.value = null, m.value = null;
		}
		function w(e, t) {
			let n = e;
			c.value = n.message ?? t, l.value = n.werkplusLimit === !0;
		}
		async function ne() {
			if (m.value) try {
				await r.pause(m.value.id), d.value = O("rechnungswerk", "Serie angehalten."), C();
			} catch (e) {
				w(e, O("rechnungswerk", "Anhalten fehlgeschlagen"));
			}
		}
		async function T() {
			if (m.value) try {
				await r.resume(m.value.id, h.value), d.value = O("rechnungswerk", "Serie fortgesetzt."), C();
			} catch (e) {
				w(e, O("rechnungswerk", "Fortsetzen fehlgeschlagen"));
			}
		}
		async function re() {
			if (m.value) try {
				await r.end(m.value.id), d.value = O("rechnungswerk", "Serie beendet."), C();
			} catch (e) {
				w(e, O("rechnungswerk", "Beenden fehlgeschlagen"));
			}
		}
		async function ie() {
			if (m.value) try {
				await r.remove(m.value.id), d.value = O("rechnungswerk", "Serie gelöscht."), C();
			} catch (e) {
				w(e, O("rechnungswerk", "Löschen fehlgeschlagen"));
			}
		}
		return Ut(() => {
			r.fetchAll().catch((e) => w(e, O("rechnungswerk", "Laden fehlgeschlagen")));
		}), (e, t) => (X(), U("div", VT, [
			n("div", HT, [n("h2", null, K(W(O)("rechnungswerk", "Serienrechnungen")), 1), s.value ? (X(), z(W(V), {
				key: 0,
				variant: "primary",
				onClick: y
			}, {
				default: M(() => [H(K(W(O)("rechnungswerk", "Serie anlegen")), 1)]),
				_: 1
			})) : Y("", !0)]),
			c.value ? (X(), z(W($), {
				key: 0,
				type: "error",
				text: c.value
			}, Tt({ _: 2 }, [l.value ? {
				name: "actions",
				fn: M(() => [R(Xh)]),
				key: "0"
			} : void 0]), 1032, ["text"])) : Y("", !0),
			a.value ? (X(), z(W($), {
				key: 1,
				type: "info",
				text: W(O)("rechnungswerk", "Serienrechnungen sind Teil von WerkPlus. Der geplante Lauf ist pausiert.")
			}, {
				actions: M(() => [R(Xh)]),
				_: 1
			}, 8, ["text"])) : Y("", !0),
			d.value ? (X(), z(W($), {
				key: 2,
				type: "success",
				text: d.value
			}, null, 8, ["text"])) : Y("", !0),
			W(r).loading && W(r).series.length === 0 ? (X(), z(W(f), {
				key: 3,
				size: 32
			})) : !W(r).loading && W(r).series.length === 0 ? (X(), z(W(ve), {
				key: 4,
				name: W(O)("rechnungswerk", "Noch keine Serienrechnungen"),
				description: W(O)("rechnungswerk", "Lege eine Serie aus einer Rechnungsvorlage an. Zu jedem Termin entsteht automatisch eine Rechnung, als Entwurf zur Prüfung oder gleich festgeschrieben.")
			}, {
				icon: M(() => [R(ys, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : W(r).series.length > 0 ? (X(), U("div", UT, [n("table", WT, [n("thead", null, [n("tr", null, [
				n("th", null, K(W(O)("rechnungswerk", "Status")), 1),
				n("th", null, K(W(O)("rechnungswerk", "Name")), 1),
				n("th", null, K(W(O)("rechnungswerk", "Empfänger")), 1),
				n("th", null, K(W(O)("rechnungswerk", "Intervall")), 1),
				n("th", null, K(W(O)("rechnungswerk", "Nächster Termin")), 1),
				n("th", null, K(W(O)("rechnungswerk", "Modus")), 1),
				n("th", GT, K(W(O)("rechnungswerk", "Brutto")), 1),
				t[1] ||= n("th", { class: "rw-col-actions" }, null, -1)
			])]), n("tbody", null, [(X(!0), U(F, null, u(W(r).series, (e) => (X(), U("tr", {
				key: e.id,
				class: "rw-row-clickable rw-recurring-row",
				onClick: (t) => ee(e.id)
			}, [
				n("td", null, [
					H(K(g(e.status)) + " ", 1),
					e.status === "paused" && e.pauseReason === "owner_no_access" ? (X(), U("span", qT, K(W(O)("rechnungswerk", "Zuständige Person ohne Zugriff")), 1)) : Y("", !0),
					e.lastErrorCode ? (X(), U("span", JT, K(W(O)("rechnungswerk", "Letzter Lauf fehlgeschlagen")), 1)) : Y("", !0),
					e.openFailure ? (X(), U("span", YT, K(e.openFailure === "commit_failed" ? W(O)("rechnungswerk", "Festschreiben gescheitert") : W(O)("rechnungswerk", "Versand gescheitert")), 1)) : Y("", !0)
				]),
				n("td", null, K(e.name), 1),
				n("td", null, K(e.template.recipientName ?? W(O)("rechnungswerk", "Ohne Empfänger")), 1),
				n("td", null, K(_(e.intervalMonths)), 1),
				n("td", null, K(W(d_)(e.nextRunDate)), 1),
				n("td", null, K(v(e.mode)), 1),
				n("td", XT, K(W(Dd)(e.template.totalCents)), 1),
				n("td", ZT, [o.value ? (X(), U("div", QT, [
					e.status === "active" ? (X(), z(W(V), {
						key: 0,
						variant: "tertiary",
						onClick: I((t) => b(e), ["stop"])
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Anhalten")), 1)]),
						_: 1
					}, 8, ["onClick"])) : e.status === "paused" && s.value ? (X(), z(W(V), {
						key: 1,
						variant: "tertiary",
						onClick: I((t) => x(e), ["stop"])
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Fortsetzen")), 1)]),
						_: 1
					}, 8, ["onClick"])) : Y("", !0),
					e.status !== "ended" && s.value ? (X(), z(W(V), {
						key: 2,
						variant: "tertiary",
						onClick: I((t) => S(e), ["stop"])
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Beenden")), 1)]),
						_: 1
					}, 8, ["onClick"])) : Y("", !0),
					R(W(V), {
						variant: "tertiary",
						onClick: I((t) => te(e), ["stop"])
					}, {
						default: M(() => [H(K(W(O)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["onClick"])
				])) : Y("", !0)])
			], 8, KT))), 128))])])])) : Y("", !0),
			R(hm, {
				open: p.value === "pause",
				name: W(O)("rechnungswerk", "Serie anhalten"),
				message: W(O)("rechnungswerk", "Solange die Serie angehalten ist, werden für sie keine Termine vorgemerkt."),
				confirmLabel: W(O)("rechnungswerk", "Anhalten"),
				onClose: C,
				onConfirm: ne
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			R(hm, {
				open: p.value === "resume",
				name: W(O)("rechnungswerk", "Serie fortsetzen"),
				message: W(O)("rechnungswerk", "Wie sollen verpasste Termine behandelt werden?"),
				confirmLabel: W(O)("rechnungswerk", "Fortsetzen"),
				onClose: C,
				onConfirm: T
			}, {
				default: M(() => [n("label", $T, [Z(n("input", {
					"onUpdate:modelValue": t[0] ||= (e) => h.value = e,
					type: "checkbox"
				}, null, 512), [[Ae, h.value]]), H(" " + K(W(O)("rechnungswerk", "Verpasste Termine als Entwürfe nachholen")), 1)])]),
				_: 1
			}, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			R(hm, {
				open: p.value === "end",
				name: W(O)("rechnungswerk", "Serie beenden"),
				message: W(O)("rechnungswerk", "Die Serie wird endgültig beendet. Bereits erzeugte Rechnungen bleiben unverändert."),
				confirmLabel: W(O)("rechnungswerk", "Beenden"),
				destructive: "",
				onClose: C,
				onConfirm: re
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			R(hm, {
				open: p.value === "delete",
				name: W(O)("rechnungswerk", "Serie löschen"),
				message: W(O)("rechnungswerk", "Nur eine Serie ohne bereits erzeugte Läufe kann gelöscht werden."),
				confirmLabel: W(O)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: C,
				onConfirm: ie
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-e359f0e1"]]), tE = {
	name: "AlertOutlineIcon",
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
}, nE = ["aria-hidden", "aria-label"], rE = [
	"fill",
	"width",
	"height"
], iE = { key: 0 };
function aE(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon alert-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", iE, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16" }, null, -1)], 8, rE))], 16, nE);
}
var oE = /*#__PURE__*/ Q(tE, [["render", aE]]), sE = {
	name: "FileUploadOutlineIcon",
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
}, cE = ["aria-hidden", "aria-label"], lE = [
	"fill",
	"width",
	"height"
], uE = { key: 0 };
function dE(e, t, r, i, a, o) {
	return X(), U("span", q(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-upload-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), U("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), U("title", uE, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M14,2L20,8V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2H14M18,20V9H13V4H6V20H18M12,12L16,16H13.5V19H10.5V16H8L12,12Z" }, null, -1)], 8, lE))], 16, cE);
}
var fE = /*#__PURE__*/ Q(sE, [["render", dE]]), pE = (e, t) => lc("/einvoice-check", e, t), mE = (e) => ic(`/invoices/${e}/einvoice-check`);
// src/utils/einvoiceLabels.ts
function hE(e, t) {
	return t === null || t === "" ? "—" : Object.hasOwn(e, t) ? `${e[t]} (${t})` : t;
}
var gE = (e) => hE({
	326: O("rechnungswerk", "Teilrechnung"),
	380: O("rechnungswerk", "Rechnung"),
	381: O("rechnungswerk", "Gutschrift"),
	384: O("rechnungswerk", "Rechnungskorrektur"),
	386: O("rechnungswerk", "Vorauszahlungsrechnung"),
	389: O("rechnungswerk", "Selbst ausgestellte Rechnung"),
	751: O("rechnungswerk", "Rechnungsinformation"),
	875: O("rechnungswerk", "Abschlagsrechnung (Bau)"),
	876: O("rechnungswerk", "Teilschlussrechnung (Bau)"),
	877: O("rechnungswerk", "Schlussrechnung (Bau)")
}, e), _E = (e) => hE({
	1: O("rechnungswerk", "Nicht festgelegt"),
	10: O("rechnungswerk", "Bargeld"),
	30: O("rechnungswerk", "Überweisung"),
	42: O("rechnungswerk", "Zahlung auf Bankkonto"),
	48: O("rechnungswerk", "Kartenzahlung"),
	49: O("rechnungswerk", "Lastschrift"),
	57: O("rechnungswerk", "Dauerauftrag"),
	58: O("rechnungswerk", "SEPA-Überweisung"),
	59: O("rechnungswerk", "SEPA-Lastschrift"),
	97: O("rechnungswerk", "Verrechnung"),
	ZZZ: O("rechnungswerk", "Sonstige")
}, e), vE = (e) => hE({
	S: O("rechnungswerk", "Regelsteuersatz"),
	Z: O("rechnungswerk", "Nullsatz"),
	E: O("rechnungswerk", "Steuerbefreit"),
	AE: O("rechnungswerk", "Steuerschuldnerschaft des Leistungsempfängers"),
	K: O("rechnungswerk", "Innergemeinschaftliche Lieferung"),
	G: O("rechnungswerk", "Ausfuhr"),
	O: O("rechnungswerk", "Nicht steuerbar"),
	L: O("rechnungswerk", "Kanarische Inseln"),
	M: O("rechnungswerk", "Ceuta und Melilla")
}, e), yE = (e) => hE({
	C62: O("rechnungswerk", "Stück"),
	H87: O("rechnungswerk", "Stück"),
	XPP: O("rechnungswerk", "Stück"),
	HUR: O("rechnungswerk", "Stunde"),
	MIN: O("rechnungswerk", "Minute"),
	DAY: O("rechnungswerk", "Tag"),
	WEE: O("rechnungswerk", "Woche"),
	MON: O("rechnungswerk", "Monat"),
	ANN: O("rechnungswerk", "Jahr"),
	LS: O("rechnungswerk", "Pauschal"),
	SET: O("rechnungswerk", "Satz"),
	GRM: O("rechnungswerk", "Gramm"),
	KGM: O("rechnungswerk", "kg"),
	TNE: O("rechnungswerk", "Tonne"),
	MTR: O("rechnungswerk", "Meter"),
	KMT: O("rechnungswerk", "Kilometer"),
	MTK: O("rechnungswerk", "m²"),
	MTQ: O("rechnungswerk", "Kubikmeter"),
	LTR: O("rechnungswerk", "Liter"),
	KWH: O("rechnungswerk", "kWh"),
	P1: O("rechnungswerk", "Prozent")
}, e);
function bE(e) {
	return e === null ? "—" : new Intl.NumberFormat(ee(), {
		style: "percent",
		maximumFractionDigits: 2
	}).format(e / 1e4);
}
function xE(e) {
	if (e === null) return "—";
	let t = /^(-?)(\d+)(?:\.(\d+))?$/.exec(e);
	if (t === null) return e;
	let n = new Intl.NumberFormat(ee()).formatToParts(1234.5), r = n.find((e) => e.type === "group")?.value ?? "", i = n.find((e) => e.type === "decimal")?.value ?? ",", a = t[2].replace(/\B(?=(\d{3})+(?!\d))/g, r);
	return t[1] + a + (t[3] ? i + t[3] : "");
}
function SE(e) {
	return e === null ? "—" : /^\d{4}-\d{2}-\d{2}$/.test(e) && !Number.isNaN(Date.parse(e + "T00:00:00Z")) ? d_(e) : e;
}
// src/views/EInvoiceCheckView.vue?vue&type=script&setup=true&lang.ts
var CE = { class: "rw-view" }, wE = { class: "rw-view__head" }, TE = { class: "rw-section" }, EE = { class: "rw-hint" }, DE = ["aria-label"], OE = {
	class: "rw-section",
	"data-test": "findings"
}, kE = {
	key: 0,
	class: "rw-hint"
}, AE = { class: "rw-einv-findings" }, jE = {
	key: 0,
	class: "rw-einv-rule"
}, ME = {
	key: 0,
	class: "rw-einv-rule"
}, NE = { class: "rw-hint" }, PE = { class: "rw-section" }, FE = { class: "rw-einv-facts" }, IE = {
	key: 0,
	class: "rw-einv-term"
}, LE = { class: "rw-einv-parties" }, RE = { class: "rw-einv-facts" }, zE = {
	key: 0,
	class: "rw-einv-term"
}, BE = { class: "rw-section" }, VE = { class: "rw-einv-facts" }, HE = {
	key: 0,
	class: "rw-einv-term"
}, UE = {
	class: "rw-section",
	"data-test": "lines"
}, WE = {
	key: 0,
	class: "rw-hint"
}, GE = {
	key: 1,
	class: "rw-table-wrap"
}, KE = { class: "rw-table" }, qE = { class: "num" }, JE = { class: "num" }, YE = { class: "num" }, XE = {
	key: 0,
	class: "rw-subline"
}, ZE = { class: "num" }, QE = { class: "num" }, $E = { class: "num" }, eD = {
	key: 0,
	class: "rw-section"
}, tD = { class: "rw-table-wrap" }, nD = { class: "rw-table" }, rD = { class: "num" }, iD = { class: "num" }, aD = { class: "rw-section" }, oD = {
	key: 0,
	class: "rw-hint"
}, sD = {
	key: 1,
	class: "rw-table-wrap"
}, cD = { class: "rw-table" }, lD = { class: "num" }, uD = { class: "num" }, dD = { class: "num" }, fD = { class: "num" }, pD = {
	class: "rw-section",
	"data-test": "totals"
}, mD = { class: "rw-einv-facts" }, hD = {
	key: 0,
	class: "rw-einv-term"
}, gD = { class: "rw-einv-amount" }, _D = [
	{
		path: "/",
		redirect: { name: "invoices" }
	},
	{
		path: "/invoices",
		name: "invoices",
		component: gf
	},
	{
		path: "/invoices/new",
		name: "invoice-new",
		component: Ov
	},
	{
		path: "/invoices/:id",
		name: "invoice-detail",
		component: Ov,
		props: !0
	},
	{
		path: "/quotes",
		name: "quotes",
		component: Gv
	},
	{
		path: "/quotes/new",
		name: "quote-new",
		component: Ov
	},
	{
		path: "/quotes/:id",
		name: "quote-detail",
		component: Ov,
		props: !0
	},
	{
		path: "/recurring",
		name: "recurring",
		component: eE
	},
	{
		path: "/recurring/new",
		name: "recurring-new",
		component: Ov
	},
	{
		path: "/recurring/:id",
		name: "recurring-detail",
		component: Ov,
		props: !0
	},
	{
		path: "/sepa-batches",
		name: "sepa-batches",
		component: BT
	},
	{
		path: "/customers",
		name: "customers",
		component: $3
	},
	{
		path: "/reports",
		name: "reports",
		component: L2
	},
	{
		path: "/einvoice-check",
		name: "einvoice-check",
		component: /* @__PURE__ */ Q(/* @__PURE__ */ G({
			__name: "EInvoiceCheckView",
			setup(e) {
				let t = ni(), r = E(null), i = E(null), a = E(!1), o = E(""), s = E(!1), c = (e) => e == null || e === "" ? "—" : e;
				function l(e) {
					if (e === null) return "—";
					let t = i.value?.invoice.document.currency ?? "", n = /^[A-Z]{3}$/.test(t) ? {
						style: "currency",
						currency: t
					} : { minimumFractionDigits: 2 };
					return new Intl.NumberFormat(void 0, n).format(e / 100);
				}
				let d = j(() => new Set((i.value?.errors ?? []).flatMap((e) => e.fields))), p = (e) => e.split(", ").some((e) => d.value.has(e)), m = j(() => i.value ? i.value.valid ? O("rechnungswerk", "Keine Fehler gefunden") : O("rechnungswerk", "{count} Fehler gefunden", { count: String(i.value.errors.length) }) : ""), h = j(() => {
					let e = i.value;
					if (!e) return "";
					let t = e.format === "pdf" ? O("rechnungswerk", "PDF mit eingebetteter E-Rechnung") : O("rechnungswerk", "XML-Datei"), n = [`${e.fileName} · ${t} · ${e.syntax} · ${e.profile.label}`];
					return e.warnings.length > 0 && n.push(O("rechnungswerk", "Hinweise: {count}", { count: String(e.warnings.length) })), n.join(" · ");
				}), g = j(() => {
					let e = i.value?.invoice.document;
					if (!e) return [];
					let t = e.periodStart || e.periodEnd ? `${SE(e.periodStart)} – ${SE(e.periodEnd)}` : "—";
					return [
						{
							label: O("rechnungswerk", "Rechnungsnummer"),
							terms: "BT-1",
							value: c(e.number)
						},
						{
							label: O("rechnungswerk", "Rechnungsdatum"),
							terms: "BT-2",
							value: SE(e.issueDate)
						},
						{
							label: O("rechnungswerk", "Rechnungstyp"),
							terms: "BT-3",
							value: gE(e.typeCode)
						},
						{
							label: O("rechnungswerk", "Währung"),
							terms: "BT-5",
							value: c(e.currency)
						},
						{
							label: O("rechnungswerk", "Fälligkeitsdatum"),
							terms: "BT-9",
							value: SE(e.dueDate)
						},
						{
							label: O("rechnungswerk", "Käuferreferenz (Leitweg-ID)"),
							terms: "BT-10",
							value: c(e.buyerReference)
						},
						{
							label: O("rechnungswerk", "Vertragsnummer"),
							terms: "BT-12",
							value: c(e.contractReference)
						},
						{
							label: O("rechnungswerk", "Bestellnummer"),
							terms: "BT-13",
							value: c(e.orderReference)
						},
						{
							label: O("rechnungswerk", "Zahlungsbedingungen"),
							terms: "BT-20",
							value: c(e.paymentTerms)
						},
						{
							label: O("rechnungswerk", "Bemerkungen"),
							terms: "BT-22",
							value: e.notes.length > 0 ? e.notes.join(" / ") : "—"
						},
						{
							label: O("rechnungswerk", "Spezifikation"),
							terms: "BT-24",
							value: c(e.specificationId)
						},
						{
							label: O("rechnungswerk", "Vorausgehende Rechnung"),
							terms: "BT-25",
							value: c(e.precedingInvoice)
						},
						{
							label: O("rechnungswerk", "Lieferdatum"),
							terms: "BT-72",
							value: SE(e.deliveryDate)
						},
						{
							label: O("rechnungswerk", "Leistungszeitraum"),
							terms: "BT-73, BT-74",
							value: t
						}
					];
				});
				function _(e, t) {
					let n = (e, n) => t ? e : n, r = [
						e.street,
						e.addressLine2,
						[e.postalCode, e.city].filter(Boolean).join(" "),
						e.country
					].filter(Boolean).join(", "), i = [
						e.contactName,
						e.contactPhone,
						e.contactEmail
					].filter(Boolean).join(" · ");
					return [
						{
							label: O("rechnungswerk", "Name"),
							terms: n("BT-27", "BT-44"),
							value: c(e.name)
						},
						{
							label: O("rechnungswerk", "Handelsname"),
							terms: n("BT-28", "BT-45"),
							value: c(e.tradingName)
						},
						{
							label: O("rechnungswerk", "Anschrift"),
							terms: n("BG-5", "BG-8"),
							value: c(r)
						},
						{
							label: O("rechnungswerk", "USt-IdNr."),
							terms: n("BT-31", "BT-48"),
							value: c(e.vatId)
						},
						...t ? [{
							label: O("rechnungswerk", "Steuernummer"),
							terms: "BT-32",
							value: c(e.taxNumber)
						}] : [],
						{
							label: O("rechnungswerk", "Kennung"),
							terms: n("BT-29", "BT-46"),
							value: c(e.id)
						},
						{
							label: O("rechnungswerk", "Registernummer"),
							terms: n("BT-30", "BT-47"),
							value: c(e.legalId)
						},
						{
							label: O("rechnungswerk", "Elektronische Adresse"),
							terms: n("BT-34", "BT-49"),
							value: c(e.electronicAddress)
						},
						{
							label: O("rechnungswerk", "Kontakt"),
							terms: n("BG-6", "BG-9"),
							value: c(i)
						}
					];
				}
				let v = j(() => {
					let e = i.value?.invoice;
					return e ? [{
						title: O("rechnungswerk", "Verkäufer"),
						rows: _(e.seller, !0)
					}, {
						title: O("rechnungswerk", "Käufer"),
						rows: _(e.buyer, !1)
					}] : [];
				}), y = j(() => {
					let e = i.value?.invoice.payment;
					return e ? [
						{
							label: O("rechnungswerk", "Zahlungsart"),
							terms: "BT-81",
							value: _E(e.meansCode)
						},
						{
							label: O("rechnungswerk", "Verwendungszweck"),
							terms: "BT-83",
							value: c(e.remittanceInformation)
						},
						{
							label: O("rechnungswerk", "IBAN"),
							terms: "BT-84",
							value: c(e.iban)
						},
						{
							label: O("rechnungswerk", "Kontoinhaber"),
							terms: "BT-85",
							value: c(e.accountName)
						},
						{
							label: O("rechnungswerk", "BIC"),
							terms: "BT-86",
							value: c(e.bic)
						},
						{
							label: O("rechnungswerk", "Mandatsreferenz"),
							terms: "BT-89",
							value: c(e.mandateReference)
						},
						{
							label: O("rechnungswerk", "Gläubiger-ID"),
							terms: "BT-90",
							value: c(e.creditorId)
						},
						{
							label: O("rechnungswerk", "Belastetes Konto"),
							terms: "BT-91",
							value: c(e.debitedAccount)
						}
					] : [];
				}), ee = j(() => {
					let e = i.value?.invoice.totals;
					return e ? [
						{
							label: O("rechnungswerk", "Summe der Positionen"),
							terms: "BT-106",
							value: l(e.lineTotalCents)
						},
						{
							label: O("rechnungswerk", "Nachlässe"),
							terms: "BT-107",
							value: l(e.allowanceTotalCents)
						},
						{
							label: O("rechnungswerk", "Zuschläge"),
							terms: "BT-108",
							value: l(e.chargeTotalCents)
						},
						{
							label: O("rechnungswerk", "Gesamt netto"),
							terms: "BT-109",
							value: l(e.taxBasisTotalCents)
						},
						{
							label: O("rechnungswerk", "Umsatzsteuer"),
							terms: "BT-110",
							value: l(e.taxTotalCents)
						},
						{
							label: O("rechnungswerk", "Gesamt brutto"),
							terms: "BT-112",
							value: l(e.grandTotalCents)
						},
						{
							label: O("rechnungswerk", "Vorauszahlungen"),
							terms: "BT-113",
							value: l(e.prepaidCents)
						},
						{
							label: O("rechnungswerk", "Rundung"),
							terms: "BT-114",
							value: l(e.roundingCents)
						},
						{
							label: O("rechnungswerk", "Fälliger Betrag"),
							terms: "BT-115",
							value: l(e.duePayableCents)
						}
					] : [];
				});
				function b() {
					r.value?.click();
				}
				function x(e) {
					let t = e.target, n = t.files?.[0];
					t.value = "", n && C(() => pE(n));
				}
				function S(e) {
					s.value = !1;
					let t = e.dataTransfer?.files?.[0];
					t && C(() => pE(t));
				}
				let te = 0;
				async function C(e) {
					let t = ++te;
					a.value = !0, o.value = "", i.value = null;
					try {
						let n = await e();
						t === te && (i.value = n);
					} catch (e) {
						t === te && (o.value = e.message ?? O("rechnungswerk", "Die Prüfung ist fehlgeschlagen."));
					} finally {
						t === te && (a.value = !1);
					}
				}
				function w() {
					let e = Number(t.query.invoice);
					Number.isInteger(e) && e > 0 && C(() => mE(e));
				}
				return Ut(w), T(() => t.query.invoice, w), (e, t) => (X(), U("div", CE, [
					n("div", wE, [n("h2", null, K(W(O)("rechnungswerk", "E-Rechnung prüfen")), 1)]),
					n("section", TE, [
						n("h3", null, K(W(O)("rechnungswerk", "Datei")), 1),
						n("p", EE, K(W(O)("rechnungswerk", "Prüfe eine erhaltene oder eigene E-Rechnung: ZUGFeRD- bzw. Factur-X-PDF oder XRechnung als XML (CII oder UBL). Die Datei wird nur geprüft und nicht gespeichert.")), 1),
						n("div", {
							class: J(["rw-einv-drop", { "rw-einv-drop--active": s.value }]),
							"data-test": "drop",
							onDragover: t[0] ||= I((e) => s.value = !0, ["prevent"]),
							onDragleave: t[1] ||= I((e) => s.value = !1, ["prevent"]),
							onDrop: I(S, ["prevent"])
						}, [
							R(fE, { size: 20 }),
							n("span", null, K(W(O)("rechnungswerk", "Datei hierher ziehen oder")), 1),
							R(W(V), {
								disabled: a.value,
								onClick: b
							}, {
								default: M(() => [H(K(W(O)("rechnungswerk", "Datei auswählen")), 1)]),
								_: 1
							}, 8, ["disabled"]),
							n("input", {
								ref_key: "fileInput",
								ref: r,
								class: "rw-einv-file",
								type: "file",
								accept: ".pdf,.xml,application/pdf,application/xml,text/xml",
								"aria-label": W(O)("rechnungswerk", "Datei auswählen"),
								onChange: x
							}, null, 40, DE)
						], 34)
					]),
					a.value ? (X(), z(W(f), {
						key: 0,
						size: 44,
						class: "rw-einv-loading"
					})) : Y("", !0),
					o.value ? (X(), z(W($), {
						key: 1,
						type: "error",
						text: o.value
					}, null, 8, ["text"])) : Y("", !0),
					i.value && !a.value ? (X(), U(F, { key: 2 }, [
						R(W($), {
							type: i.value.valid ? "success" : "error",
							heading: m.value,
							text: h.value
						}, null, 8, [
							"type",
							"heading",
							"text"
						]),
						n("section", OE, [
							n("h3", null, K(W(O)("rechnungswerk", "Prüfergebnis")), 1),
							i.value.errors.length === 0 && i.value.warnings.length === 0 ? (X(), U("p", kE, K(W(O)("rechnungswerk", "Keine Fehler und keine Hinweise.")), 1)) : Y("", !0),
							n("ul", AE, [(X(!0), U(F, null, u(i.value.errors, (e, t) => (X(), U("li", {
								key: `e${t}`,
								class: "rw-einv-finding rw-einv-finding--error"
							}, [
								R(fu, { size: 18 }),
								e.rule ? (X(), U("span", jE, K(e.rule), 1)) : Y("", !0),
								n("span", null, K(e.message), 1)
							]))), 128)), (X(!0), U(F, null, u(i.value.warnings, (e, t) => (X(), U("li", {
								key: `w${t}`,
								class: "rw-einv-finding rw-einv-finding--warning"
							}, [
								R(oE, { size: 18 }),
								e.rule ? (X(), U("span", ME, K(e.rule), 1)) : Y("", !0),
								n("span", null, K(e.message), 1)
							]))), 128))]),
							n("p", NE, K(W(O)("rechnungswerk", "Vorprüfung nach EN 16931 und XRechnung (Pflichtangaben, Rechenregeln, Umsatzsteuer, Schema). Verbindlich ist die Prüfung mit dem KoSIT-Validator.")), 1)
						]),
						n("section", PE, [n("h3", null, K(W(O)("rechnungswerk", "Dokument")), 1), n("dl", FE, [(X(!0), U(F, null, u(g.value, (e) => (X(), U(F, { key: e.label }, [n("dt", { class: J({ "rw-einv-flag": p(e.terms) }) }, [H(K(e.label), 1), e.terms ? (X(), U("span", IE, K(e.terms), 1)) : Y("", !0)], 2), n("dd", null, K(e.value), 1)], 64))), 128))])]),
						n("div", LE, [(X(!0), U(F, null, u(v.value, (e) => (X(), U("section", {
							key: e.title,
							class: "rw-section"
						}, [n("h3", null, K(e.title), 1), n("dl", RE, [(X(!0), U(F, null, u(e.rows, (e) => (X(), U(F, { key: e.label }, [n("dt", { class: J({ "rw-einv-flag": p(e.terms) }) }, [H(K(e.label), 1), e.terms ? (X(), U("span", zE, K(e.terms), 1)) : Y("", !0)], 2), n("dd", null, K(e.value), 1)], 64))), 128))])]))), 128))]),
						n("section", BE, [n("h3", null, K(W(O)("rechnungswerk", "Zahlung")), 1), n("dl", VE, [(X(!0), U(F, null, u(y.value, (e) => (X(), U(F, { key: e.label }, [n("dt", { class: J({ "rw-einv-flag": p(e.terms) }) }, [H(K(e.label), 1), e.terms ? (X(), U("span", HE, K(e.terms), 1)) : Y("", !0)], 2), n("dd", null, K(e.value), 1)], 64))), 128))])]),
						n("section", UE, [n("h3", null, K(W(O)("rechnungswerk", "Positionen")), 1), i.value.invoice.lines.length === 0 ? (X(), U("p", WE, K(W(O)("rechnungswerk", "Die E-Rechnung enthält keine Positionen.")), 1)) : (X(), U("div", GE, [n("table", KE, [n("thead", null, [n("tr", null, [
							n("th", null, K(W(O)("rechnungswerk", "Pos.")), 1),
							n("th", null, K(W(O)("rechnungswerk", "Bezeichnung")), 1),
							n("th", qE, K(W(O)("rechnungswerk", "Menge")), 1),
							n("th", null, K(W(O)("rechnungswerk", "Einheit")), 1),
							n("th", JE, K(W(O)("rechnungswerk", "Einzelpreis")), 1),
							n("th", null, K(W(O)("rechnungswerk", "USt")), 1),
							n("th", YE, K(W(O)("rechnungswerk", "Netto")), 1)
						])]), n("tbody", null, [(X(!0), U(F, null, u(i.value.invoice.lines, (e, t) => (X(), U("tr", { key: t }, [
							n("td", null, K(e.id ?? "—"), 1),
							n("td", null, [H(K(e.name ?? "—") + " ", 1), e.note ? (X(), U("div", XE, K(e.note), 1)) : Y("", !0)]),
							n("td", ZE, K(W(xE)(e.quantity)), 1),
							n("td", null, K(W(yE)(e.unitCode)), 1),
							n("td", QE, K(W(xE)(e.netPrice)), 1),
							n("td", null, K(e.vatCategory ?? "—") + " " + K(e.vatRateBp === null ? "" : W(bE)(e.vatRateBp)), 1),
							n("td", $E, K(l(e.netAmountCents)), 1)
						]))), 128))])])]))]),
						i.value.invoice.allowancesCharges.length > 0 ? (X(), U("section", eD, [n("h3", null, K(W(O)("rechnungswerk", "Nachlässe und Zuschläge")), 1), n("div", tD, [n("table", nD, [n("thead", null, [n("tr", null, [
							n("th", null, K(W(O)("rechnungswerk", "Art")), 1),
							n("th", null, K(W(O)("rechnungswerk", "Grund")), 1),
							n("th", null, K(W(O)("rechnungswerk", "USt")), 1),
							n("th", rD, K(W(O)("rechnungswerk", "Betrag")), 1)
						])]), n("tbody", null, [(X(!0), U(F, null, u(i.value.invoice.allowancesCharges, (e, t) => (X(), U("tr", { key: t }, [
							n("td", null, K(e.charge ? W(O)("rechnungswerk", "Zuschlag") : W(O)("rechnungswerk", "Nachlass")), 1),
							n("td", null, K(e.reason ?? "—"), 1),
							n("td", null, K(e.vatCategory ?? "—") + " " + K(e.vatRateBp === null ? "" : W(bE)(e.vatRateBp)), 1),
							n("td", iD, K(l(e.amountCents)), 1)
						]))), 128))])])])])) : Y("", !0),
						n("section", aD, [n("h3", null, K(W(O)("rechnungswerk", "Umsatzsteuer")), 1), i.value.invoice.vatBreakdown.length === 0 ? (X(), U("p", oD, K(W(O)("rechnungswerk", "Die E-Rechnung enthält keine Umsatzsteueraufschlüsselung.")), 1)) : (X(), U("div", sD, [n("table", cD, [n("thead", null, [n("tr", null, [
							n("th", null, K(W(O)("rechnungswerk", "Kategorie")), 1),
							n("th", null, K(W(O)("rechnungswerk", "Satz")), 1),
							n("th", lD, K(W(O)("rechnungswerk", "Bemessungsgrundlage")), 1),
							n("th", uD, K(W(O)("rechnungswerk", "Steuer")), 1),
							n("th", null, K(W(O)("rechnungswerk", "Befreiungsgrund")), 1)
						])]), n("tbody", null, [(X(!0), U(F, null, u(i.value.invoice.vatBreakdown, (e, t) => (X(), U("tr", { key: t }, [
							n("td", null, K(W(vE)(e.category)), 1),
							n("td", null, K(W(bE)(e.rateBp)), 1),
							n("td", dD, K(l(e.basisCents)), 1),
							n("td", fD, K(l(e.taxCents)), 1),
							n("td", null, K([e.exemptionCode, e.exemptionReason].filter(Boolean).join(" · ") || "—"), 1)
						]))), 128))])])]))]),
						n("section", pD, [n("h3", null, K(W(O)("rechnungswerk", "Summen")), 1), n("dl", mD, [(X(!0), U(F, null, u(ee.value, (e) => (X(), U(F, { key: e.label }, [n("dt", { class: J({ "rw-einv-flag": p(e.terms) }) }, [H(K(e.label), 1), e.terms ? (X(), U("span", hD, K(e.terms), 1)) : Y("", !0)], 2), n("dd", gD, K(e.value), 1)], 64))), 128))])])
					], 64)) : Y("", !0)
				]));
			}
		}), [["__scopeId", "data-v-99c81c08"]])
	},
	{
		path: "/products",
		name: "products",
		component: u4
	},
	{
		path: "/text-snippets",
		name: "text-snippets",
		component: B4
	},
	{
		path: "/me",
		name: "my-contact",
		component: Cb
	},
	{
		path: "/audit",
		name: "audit",
		component: aw
	},
	{
		path: "/settings",
		name: "settings",
		component: YC
	}
], vD = Ci({
	history: ri(),
	routes: _D
});
// src/main.js
document.addEventListener("DOMContentLoaded", () => {
	let e = w(Wc);
	e.use(dn()), e.use(vD), e.use(c, { themes: { tooltip: { delay: {
		show: 100,
		hide: 0
	} } } }), e.mount(".app-rechnungswerk");
});
