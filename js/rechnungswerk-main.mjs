import { $ as e, $n as t, $t as n, A as r, An as i, At as a, B as o, Bn as s, Bt as c, C as l, Cn as u, Ct as d, D as f, Dn as p, Dt as m, E as h, En as g, Et as _, F as v, Fn as y, Ft as b, G as x, Gn as S, Gt as C, H as ee, Hn as te, Ht as w, I as ne, In as T, J as re, Jn as E, Jt as D, K as O, Kn as ie, Kt as k, L as ae, Ln as oe, Lt as A, Mn as se, Mt as ce, Nn as j, Nt as le, O as ue, On as de, Ot as fe, Pn as pe, Pt as me, Q as he, Qt as M, R as N, Rn as P, S as ge, Sn as _e, St as ve, T as F, Tn as ye, Tt as be, U as xe, Un as Se, Ut as Ce, V as we, Vn as Te, Vt as Ee, W as De, Wn as Oe, Wt as ke, X as Ae, Xn as je, Xt as I, Y as Me, Yn as Ne, Yt as Pe, Z as Fe, Zn as Ie, Zt as Le, _ as Re, _n as ze, _t as L, a as Be, an as R, ar as Ve, at as He, bn as Ue, bt as We, cn as Ge, ct as Ke, dn as qe, dt as Je, en as z, et as B, f as Ye, fn as Xe, ft as V, g as Ze, gn as Qe, gt as $e, h as et, hn as tt, ht as nt, i as rt, in as H, ir as it, it as at, j as ot, jt as st, k as ct, kt as lt, ln as ut, lt as dt, m as ft, mn as pt, mt, n as ht, nn as U, nr as W, nt as gt, o as _t, on as G, or as K, ot as vt, p as yt, pn as q, pt as bt, q as xt, qn as St, qt as Ct, r as wt, rr as J, rt as Tt, s as Et, sn as Dt, st as Ot, t as kt, tn as Y, tr as At, tt as jt, un as Mt, ut as Nt, v as Pt, vn as Ft, vt as It, w as Lt, wn as Rt, wt as zt, xn as X, xt as Bt, y as Vt, yn as Ht, yt as Ut, z as Wt, zn as Z, zt as Gt } from "./NcSelect-Bte5RCQf.chunk.mjs";
// node_modules/pinia/dist/pinia.js
var Kt = typeof window < "u", qt, Jt = (e) => qt = e, Yt = Symbol();
function Xt(e) {
	return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var Zt = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof global == "object" && global.global === global ? global : typeof globalThis == "object" ? globalThis : { HTMLElement: null };
function Qt(e, { autoBom: t = !1 } = {}) {
	return t && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob(["﻿", e], { type: e.type }) : e;
}
function $t(e, t, n) {
	let r = new XMLHttpRequest();
	r.open("GET", e), r.responseType = "blob", r.onload = function() {
		an(r.response, t, n);
	}, r.onerror = function() {
		console.error("could not download file");
	}, r.send();
}
function en(e) {
	let t = new XMLHttpRequest();
	t.open("HEAD", e, !1);
	try {
		t.send();
	} catch {}
	return t.status >= 200 && t.status <= 299;
}
function tn(e) {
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
var nn = typeof navigator == "object" ? navigator : { userAgent: "" }, rn = /Macintosh/.test(nn.userAgent) && /AppleWebKit/.test(nn.userAgent) && !/Safari/.test(nn.userAgent), an = Kt ? typeof HTMLAnchorElement < "u" && "download" in HTMLAnchorElement.prototype && !rn ? on : "msSaveOrOpenBlob" in nn ? sn : cn : () => {};
function on(e, t = "download", n) {
	let r = document.createElement("a");
	r.download = t, r.rel = "noopener", typeof e == "string" ? (r.href = e, r.origin === location.origin ? tn(r) : en(r.href) ? $t(e, t, n) : (r.target = "_blank", tn(r))) : (r.href = URL.createObjectURL(e), setTimeout(function() {
		URL.revokeObjectURL(r.href);
	}, 4e4), setTimeout(function() {
		tn(r);
	}, 0));
}
function sn(e, t = "download", n) {
	if (typeof e == "string") {
		if (en(e)) $t(e, t, n);
		else {
			let t = document.createElement("a");
			t.href = e, t.target = "_blank", setTimeout(function() {
				tn(t);
			});
		}
	} else navigator.msSaveOrOpenBlob(Qt(e, n), t);
}
function cn(e, t, n, r) {
	if (r ||= open("", "_blank"), r && (r.document.title = r.document.body.innerText = "downloading..."), typeof e == "string") return $t(e, t, n);
	let i = e.type === "application/octet-stream", a = /constructor/i.test(String(Zt.HTMLElement)) || "safari" in Zt, o = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((o || i && a || rn) && typeof FileReader < "u") {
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
var { assign: ln } = Object;
function un() {
	let e = s(!0), t = e.run(() => E({})), n = [], r = [], i = S({
		install(e) {
			Jt(i), i._a = e, e.provide(Yt, i), e.config.globalProperties.$pinia = i, r.forEach((e) => n.push(e)), r = [];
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
var dn = () => {};
function fn(e, t, n, r = dn) {
	e.add(t);
	let i = () => {
		e.delete(t) && r();
	};
	return !n && Te() && ie(i), i;
}
function pn(e, ...t) {
	e.forEach((e) => {
		e(...t);
	});
}
var mn = (e) => e(), hn = Symbol(), gn = Symbol();
function _n(e, t) {
	e instanceof Map && t instanceof Map ? t.forEach((t, n) => e.set(n, t)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
	for (let n in t) {
		if (!Object.hasOwn(t, n)) continue;
		let r = t[n], i = e[n];
		if (Xt(i) && Xt(r) && Object.hasOwn(e, n) && !Se(r) && !te(r)) {
			e[n] = _n(i, r);
			let t = Ie(e)[n];
			Se(t) && Oe(t) && At(t);
		} else e[n] = r;
	}
	return e;
}
var vn = Symbol();
function yn(e) {
	return !e || typeof e != "object" || !Object.hasOwn(e, vn);
}
var { assign: bn } = Object;
function xn(e) {
	return !!(Se(e) && e.effect);
}
function Sn(e, n, r, i) {
	let { state: a, actions: o, getters: s } = n, c = r.state.value[e];
	function l() {
		return c || 
		/* istanbul ignore if */
		(r.state.value[e] = a ? a() : {}), bn(t(r.state.value[e]), o, Object.keys(s || {}).reduce((t, n) => (t[n] = S(M(() => {
			Jt(r);
			let t = r._s.get(e);
			return s[n].call(t, t);
		})), t), {}));
	}
	return Cn(e, l, n, r, i, !0);
}
function Cn(e, t, n = {}, r, i, a) {
	let o, c = bn({ actions: {} }, n), l = { deep: !0 }, u, d, f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), m, h = r.state.value[e];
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
		}) : (_n(r.state.value[e], t), n = {
			type: "patch object",
			payload: t,
			storeId: e,
			events: m
		});
		let i = g = Symbol();
		pt().then(() => {
			g === i && (u = !0);
		}), d = !0, pn(f, n, r.state.value[e]);
	}
	let v = a ? function() {
		let { state: e } = n, t = e ? e() : {};
		this.$patch((e) => {
			bn(e, t);
		});
	} : dn;
	function y() {
		o.stop(), f.clear(), p.clear(), r._s.delete(e);
	}
	let b = (t, n = "") => {
		if (hn in t) return t[gn] = n, t;
		let i = function() {
			Jt(r);
			let n = Array.from(arguments), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
			function s(e) {
				a.add(e);
			}
			function c(e) {
				o.add(e);
			}
			pn(p, {
				args: n,
				name: i[gn],
				store: S,
				after: s,
				onError: c
			});
			let l;
			try {
				l = t.apply(this && this.$id === e ? this : S, n);
			} catch (e) {
				throw pn(o, e), e;
			}
			return l instanceof Promise ? l.then((e) => (pn(a, e), e)).catch((e) => (pn(o, e), Promise.reject(e))) : (pn(a, l), l);
		};
		return i[hn] = !0, i[gn] = n, i;
	}, x = {
		_p: r,
		$id: e,
		$onAction: fn.bind(null, p),
		$patch: _,
		$reset: v,
		$subscribe(t, n = {}) {
			if (f.has(t)) return dn;
			let i = fn(f, t, n.detached, () => a()), a = o.run(() => T(() => r.state.value[e], (r) => {
				(n.flush === "sync" ? d : u) && t({
					storeId: e,
					type: "direct",
					events: m
				}, r);
			}, bn({}, l, n)));
			return i;
		},
		$dispose: y
	}, S = St(x);
	r._s.set(e, S);
	let C = (r._a && r._a.runWithContext || mn)(() => r._e.run(() => (o = s()).run(() => t({ action: b }))));
	for (let t in C) {
		let n = C[t];
		Se(n) && !xn(n) || te(n) ? a || (h && yn(n) && (Se(n) ? n.value = h[t] : ((n instanceof Set || n instanceof Map) && n.clear(), _n(n, h[t]))), r.state.value[e][t] = n) : typeof n == "function" && (C[t] = b(n, t), c.actions[t] = n);
	}
	return bn(S, C), bn(Ie(S), C), Object.defineProperty(S, "$state", {
		get: () => r.state.value[e],
		set: (e) => {
			_((t) => {
				bn(t, e);
			});
		}
	}), r._p.forEach((e) => {
		let t = o.run(() => e({
			store: S,
			app: r._a,
			pinia: r,
			options: c
		}));
		bn(S, t);
	}), h && a && n.hydrate && n.hydrate(S.$state, h), u = !0, d = !0, S;
}
function wn(e, t, n) {
	let r, i = typeof t == "function";
	r = i ? n : t;
	function a(n, a) {
		let o = Mt();
		return n ||= o ? qe(Yt, null) : null, n && Jt(n), n = qt, n._s.has(e) || (i ? Cn(e, t, r, n) : Sn(e, r, n)), n._s.get(e);
	}
	return a.$id = e, a;
}
// node_modules/vue-router/dist/RouterLink-dc81c628.js
var Tn = typeof document < "u", En = /#/g, Dn = /&/g, On = /\//g, kn = /=/g, An = /\?/g, jn = /\+/g, Mn = /'/g, Nn = /%5B/g, Pn = /%5D/g, Fn = /%5E/g, In = /%60/g, Ln = /%7B/g, Rn = /%7C/g, zn = /%7D/g, Bn = /%20/g;
function Vn(e) {
	return e == null ? "" : encodeURI("" + e).replace(Rn, "|").replace(Nn, "[").replace(Pn, "]");
}
function Hn(e) {
	return Vn(e).replace(Ln, "{").replace(zn, "}").replace(Fn, "^");
}
function Un(e) {
	return Vn(e).replace(jn, "%2B").replace(Bn, "+").replace(En, "%23").replace(Dn, "%26").replace(Mn, "%27").replace(In, "`").replace(Ln, "{").replace(zn, "}").replace(Fn, "^");
}
function Wn(e) {
	return Un(e).replace(kn, "%3D");
}
function Gn(e) {
	return Vn(e).replace(En, "%23").replace(An, "%3F");
}
function Kn(e) {
	return Gn(e).replace(On, "%2F");
}
function qn(e) {
	if (e == null) return null;
	try {
		return decodeURIComponent("" + e);
	} catch {}
	return "" + e;
}
var Jn = /\/$/, Yn = (e) => e.replace(Jn, "");
function Xn(e, t, n = "/") {
	let r, i = {}, a = "", o = "", s = t.indexOf("#"), c = t.indexOf("?");
	return c = s >= 0 && c > s ? -1 : c, c >= 0 && (r = t.slice(0, c), a = t.slice(c, s > 0 ? s : t.length), i = e(a.slice(1))), s >= 0 && (r ??= t.slice(0, s), o = t.slice(s, t.length)), r = ir(r ?? t, n), {
		fullPath: r + a + o,
		path: r,
		query: i,
		hash: qn(o)
	};
}
function Zn(e, t) {
	let n = t.query ? e(t.query) : "";
	return t.path + (n && "?") + n + (t.hash || "");
}
function Qn(e, t) {
	return !t || !e.toLowerCase().startsWith(t.toLowerCase()) ? e : e.slice(t.length) || "/";
}
function $n(e, t, n) {
	let r = t.matched.length - 1, i = n.matched.length - 1;
	return r > -1 && r === i && er(t.matched[r], n.matched[i]) && tr(t.params, n.params) && e(t.query) === e(n.query) && t.hash === n.hash;
}
function er(e, t) {
	return (e.aliasOf || e) === (t.aliasOf || t);
}
function tr(e, t) {
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (var n in e) if (!nr(e[n], t[n])) return !1;
	return !0;
}
function nr(e, t) {
	return We(e) ? rr(e, t) : We(t) ? rr(t, e) : (e && e.valueOf()) === (t && t.valueOf());
}
function rr(e, t) {
	return We(t) ? e.length === t.length && e.every((e, n) => e === t[n]) : e.length === 1 && e[0] === t;
}
function ir(e, t) {
	if (Ut(e)) return e;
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
var ar = {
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
function or(e) {
	let t = {};
	for (let n in ar) Object.defineProperty(t, n, {
		get: () => e.value[n],
		enumerable: !0
	});
	return Ne(t);
}
function sr(e) {
	return typeof e == "string" || e && typeof e == "object";
}
function cr(e) {
	return typeof e == "string" || typeof e == "symbol";
}
function lr(e) {
	let t = qe(fe), n = qe(m), r = M(() => {
		let n = W(e.to);
		return t.resolve(n);
	}), i = M(() => {
		let { matched: e } = r.value, { length: t } = e, i = e[t - 1], a = n.matched;
		if (!i || !a.length) return -1;
		let o = a.findIndex(er.bind(null, i));
		if (o > -1) return o;
		let s = hr(e[t - 2]);
		return t > 1 && hr(i) === s && a[a.length - 1].path !== s ? a.findIndex(er.bind(null, e[t - 2])) : o;
	}), a = M(() => i.value > -1 && mr(n.params, r.value.params)), o = M(() => i.value > -1 && i.value === n.matched.length - 1 && tr(n.params, r.value.params));
	function s(n = {}) {
		if (pr(n)) {
			n.preventDefault?.();
			let r = t[W(e.replace) ? "replace" : "push"](W(e.to)).catch(_);
			return e.viewTransition && typeof document < "u" && "startViewTransition" in document && document.startViewTransition(() => r), r;
		}
		return Promise.resolve();
	}
	return {
		route: r,
		href: M(() => r.value.href),
		isActive: a,
		isExactActive: o,
		navigate: s
	};
}
function ur(e) {
	return e.length === 1 ? e[0] : e;
}
var dr = /* @__PURE__ */ G({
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
	useLink: lr,
	setup(e, { slots: t }) {
		let n = St(lr(e)), { options: r } = qe(fe), i = M(() => ({
			[gr(e.activeClass, r.linkActiveClass, "router-link-active")]: n.isActive,
			[gr(e.exactActiveClass, r.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
		}));
		return () => {
			let r = t.default && ur(t.default(n));
			return e.custom ? r : ut("a", {
				"aria-current": n.isExactActive ? e.ariaCurrentValue : null,
				href: n.href,
				onClick: n.navigate,
				class: i.value
			}, r);
		};
	}
}), fr = /\b_blank\b/i;
function pr(e, t = e.currentTarget) {
	return !(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || e.defaultPrevented || e.button || fr.test(t?.getAttribute?.("target") || ""));
}
function mr(e, t) {
	for (let n in t) {
		let r = t[n], i = e[n];
		if (We(r)) {
			if (!We(i) || i.length !== r.length || r.some((e, t) => e.valueOf() !== i[t].valueOf())) return !1;
		} else if (r !== i) return !1;
	}
	return !0;
}
function hr(e) {
	return e ? e.aliasOf ? e.aliasOf.path : e.path : "";
}
var gr = (e, t, n) => e ?? t ?? n;
// node_modules/vue-router/dist/devtools-74d8a8cd.js
function _r(e) {
	if (!e) {
		if (Tn) {
			let t = document.querySelector("base");
			e = t && t.getAttribute("href") || "/", e = e.replace(/^\w+:\/\/[^/]+/, "");
		} else e = "/";
	}
	return e[0] !== "/" && e[0] !== "#" && (e = "/" + e), Yn(e);
}
var vr = /^[^#]+#/;
function yr(e, t) {
	return e.replace(vr, "#") + t;
}
function br(e, t) {
	let n = document.documentElement.getBoundingClientRect(), r = e.getBoundingClientRect();
	return {
		behavior: t.behavior,
		left: r.left - n.left - (t.left || 0),
		top: r.top - n.top - (t.top || 0)
	};
}
function xr(e) {
	let t;
	if ("el" in e) {
		let n = e.el, r = typeof n == "string" && n.startsWith("#"), i = typeof n == "string" ? r ? document.getElementById(n.slice(1)) : document.querySelector(n) : n;
		if (!i) return;
		t = br(i, e);
	} else t = e;
	"scrollBehavior" in document.documentElement.style ? window.scrollTo(t) : window.scrollTo(t.left == null ? window.scrollX : t.left, t.top == null ? window.scrollY : t.top);
}
var Sr = "vue-router:scroll";
function Cr() {
	try {
		return L({}, JSON.parse(sessionStorage[Sr]));
	} catch {
		return {};
	}
}
var wr = /*#__PURE__*/ Cr();
function Tr() {
	try {
		sessionStorage[Sr] = JSON.stringify(wr);
	} catch {}
}
function Er(e, t) {
	let n = history.state?.position ?? window.navigation?.currentEntry?.index;
	return (n == null ? -1 : n - t) + e;
}
function Dr(e, t = 0) {
	history.scrollRestoration === "manual" && (wr[Er(e, t)] = {
		left: window.scrollX,
		top: window.scrollY
	}, Tr());
}
function Or(e) {
	let t = Er(e, 0), n = wr[t];
	return delete wr[t], Tr(), n;
}
function kr(e, t = !1) {
	for (let n in wr) {
		let r = parseInt(n, 10);
		(r === e || !t && r > e) && delete wr[n];
	}
	Tr();
}
function Ar(e, t) {
	let { pathname: n, search: r, hash: i } = t, a = e.indexOf("#");
	if (a > -1) {
		let t = i.includes(e.slice(a)) ? e.slice(a).length : 1, n = i.slice(t);
		return n[0] !== "/" && (n = "/" + n), Qn(n, "");
	}
	return Qn(n, e) + r + i;
}
function jr(e, t, n, r) {
	let i = [], a = [], o = null, s = ({ state: a }) => {
		let s = Ar(e, location), c = n.value, l = t.value, u = 0;
		if (a) {
			if (n.value = s, t.value = a, o && o === c) {
				o = null;
				return;
			}
			u = l ? a.position - l.position : 0;
		} else t.value = L({}, l, {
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
		Dr(n.value);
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
function Mr(e, t, n, r = !1) {
	return {
		back: e,
		current: t,
		forward: n,
		replaced: r,
		position: window.history.length
	};
}
function Nr(e) {
	let { history: t, location: n } = window, r = { value: Ar(e, n) }, i = { value: t.state };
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
		let o = L({}, t.state, Mr(i.value.back, e, i.value.forward, !0), n, { position: i.value.position });
		a(e, o, !0), kr(o.position, !0), r.value = e;
	}
	function s(e, n) {
		let o = L({}, i.value, t.state, { forward: e });
		a(o.current, o, !0), kr(o.position), Dr(o.current), a(e, L({}, Mr(r.value, e, null), { position: o.position + 1 }, n), !1), r.value = e;
	}
	return {
		location: r,
		state: i,
		push: s,
		replace: o
	};
}
function Pr(e) {
	e = _r(e);
	let t = Nr(e), n = jr(e, t.state, t.location, t.replace);
	function r(e, t = !0) {
		t || n.pauseListeners(), history.go(e);
	}
	let i = L({
		location: "",
		base: e,
		go: r,
		createHref: yr.bind(null, e)
	}, t, n);
	return Object.defineProperty(i, "location", {
		enumerable: !0,
		get: () => t.location.value
	}), Object.defineProperty(i, "state", {
		enumerable: !0,
		get: () => t.state.value
	}), i;
}
var Fr = {
	type: 0,
	value: ""
}, Ir = /[a-zA-Z0-9_]/;
function Lr(e) {
	if (!e) return [[]];
	if (e === "/") return [[Fr]];
	if (!Ut(e)) throw Error(`Invalid path "${e}"`);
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
			c === "(" ? n = 2 : Ir.test(c) ? f() : (d(), n = 0, c !== "*" && c !== "?" && c !== "+" && s--);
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
function Rr(e) {
	let t = {};
	if (e === "" || e === "?") return t;
	let n = (e[0] === "?" ? e.slice(1) : e).split("&");
	for (let e = 0; e < n.length; ++e) {
		let r = n[e].replace(jn, " "), i = r.indexOf("="), a = qn(i < 0 ? r : r.slice(0, i)), o = i < 0 ? null : qn(r.slice(i + 1));
		if (a in t) {
			let e = t[a];
			We(e) || (e = t[a] = [e]), e.push(o);
		} else t[a] = o;
	}
	return t;
}
function zr(e) {
	let t = "";
	for (let n in e) {
		let r = e[n];
		n = Wn(n), r == null ? r !== void 0 && (t += (t.length ? "&" : "") + n) : (We(r) ? r.map((e) => e && Un(e)) : [r && Un(r)]).forEach((e) => {
			e !== void 0 && (t += (t.length ? "&" : "") + n, e != null && (t += "=" + e));
		});
	}
	return t;
}
function Br(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[n] = We(r) ? r.map((e) => e == null ? null : "" + e) : r == null ? r : "" + r);
	}
	return t;
}
function Vr() {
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
function Hr(e, t, n) {
	if (qe(de, null)) return;
	let r = e.value;
	if (!r) return;
	let i = r, a = () => {
		i[t].delete(n);
	};
	Ue(a), Ft(a), tt(() => {
		let r = e.value;
		r && (i = r), i[t].add(n);
	}), i[t].add(n);
}
function Ur(e) {
	Hr(qe(zt, {}), "leaveGuards", e);
}
function Wr(e) {
	Hr(qe(zt, {}), "updateGuards", e);
}
function Gr(e, t, n, r, i, a = (e) => e()) {
	let o = r && (r.enterCallbacks[i] = r.enterCallbacks[i] || []);
	return () => new Promise((s, c) => {
		let l = (e) => {
			e === !1 ? c(It(4, {
				from: n,
				to: t
			})) : e instanceof Error ? c(e) : sr(e) ? c(It(2, {
				from: t,
				to: e
			})) : (o && r.enterCallbacks[i] === o && typeof e == "function" && o.push(e), s());
		}, u = a(() => e.call(r ? r.instances[i] : void 0, t, n, l)), d = Promise.resolve(u);
		e.length < 3 && (d = d.then(l)), d.catch((e) => c(e));
	});
}
function Kr(e, t) {
	return e.__vapor ? void 0 : (e.__vccOpts || e)[t];
}
function qr(e, t, n, r, i = (e) => e()) {
	let a = [];
	for (let o of e) for (let e in o.components) {
		let s = o.components[e];
		if (t === "beforeRouteEnter" || o.instances[e]) {
			if (d(s)) {
				let c = Kr(s, t);
				c && a.push(Gr(c, n, r, o, e, i));
			} else {
				let c = s();
				a.push(() => c.then((a) => {
					if (!a) throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);
					let s = Bt(a) ? a.default : a;
					o.mods[e] = a, o.components[e] = s;
					let c = Kr(s, t);
					return c && Gr(c, n, r, o, e, i)();
				}));
			}
		}
	}
	return a;
}
function Jr(e, t) {
	let n = [], r = [], i = [], a = Math.max(t.matched.length, e.matched.length);
	for (let o = 0; o < a; o++) {
		let a = t.matched[o];
		a && (e.matched.find((e) => er(e, a)) ? r.push(a) : n.push(a));
		let s = e.matched[o];
		s && (t.matched.find((e) => er(e, s)) || i.push(s));
	}
	return [
		n,
		r,
		i
	];
}
// node_modules/vue-router/dist/RouterView-454b8f9c.js
var Yr = {
	name: {
		type: String,
		default: "default"
	},
	route: Object
};
function Xr(e) {
	let t = qe(lt), n = M(() => e.route || t.value), r = qe(st, 0), i = M(() => {
		let e = W(r), { matched: t } = n.value, i;
		for (; (i = t[e]) && !i.components;) e++;
		return e;
	}), o = M(() => n.value.matched[i.value]);
	_e(st, M(() => i.value + 1)), _e(zt, o), _e(lt, n), _e(m, or(n));
	let s = /* @__PURE__ */ new Set();
	_e(a, s);
	let c = je(), l = ar;
	return T(() => [
		c.value,
		o.value,
		e.name
	], ([e, t, n], [r, i, a]) => {
		t && i && i !== t && e && e === r && (t.leaveGuards.size || (t.leaveGuards = i.leaveGuards), t.updateGuards.size || (t.updateGuards = i.updateGuards)), !e || !t || i && er(t, i) && r || (t.enterCallbacks[n] || []).forEach((t) => t(e));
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
var Zr = /*#__PURE__*/ G({
	name: "RouterView",
	inheritAttrs: !1,
	props: Yr,
	compatConfig: { MODE: 3 },
	setup(e, { attrs: t, slots: n }) {
		let [r, i, a, o, s] = Xr(e), { app: c } = Dt().appContext;
		return () => {
			let s = r.value, l = e.name, u = i.value, d = u && u.components[l];
			if (!d) return Qr(n.default, {
				Component: d,
				route: s
			});
			let f = (e) => {
				u.instances[l] = a.value, pt(() => {
					for (; !e.el && e.component;) e = e.component.subTree;
					e.el?.getRootNode() === c._container.getRootNode() && o(s);
				});
			}, p = u.props[l], m = p ? p === !0 ? s.params : typeof p == "function" ? p(s) : p : null, h = ut(d, L({}, m, t, {
				onVnodeUnmounted: (e) => {
					e.component.isUnmounted && (u.instances[l] = null);
				},
				onVnodeMounted: f,
				onVnodeUpdated: f,
				ref: a
			}));
			return Qr(n.default, {
				Component: h,
				route: s
			}) || h;
		};
	}
});
function Qr(e, t) {
	if (!e) return null;
	let n = e(t);
	return n.length === 1 ? n[0] : n;
}
var $r = Zr;
// node_modules/vue-router/dist/useApi-d90e6499.js
function ei() {
	return qe(fe);
}
function ti(e) {
	return qe(m);
}
// node_modules/vue-router/dist/vue-router.js
function ni(e) {
	return e = location.host ? e || location.pathname + location.search : "", e.includes("#") || (e += "#"), Pr(e);
}
var ri = "[^/]+?", ii = {
	sensitive: !1,
	strict: !1,
	start: !0,
	end: !0
}, ai = /[.+*?^${}()[\]/\\|]/g;
function oi(e, t) {
	let n = L({}, ii, t), r = [], i = n.start ? "^" : "", a = [], o = e.some((e) => e.some((e) => e.type === 1 && /\\[1-9k]/.test(e.regexp || "")));
	for (let t of e) {
		let e = t.length ? [] : [90];
		n.strict && !t.length && (i += "/");
		for (let r = 0; r < t.length; r++) {
			let s = t[r], c = 40 + (n.sensitive ? .25 : 0);
			if (s.type === 0) r || (i += "/"), i += s.value.replace(ai, "\\$&"), c += 40;
			else if (s.type === 1) {
				let { value: e, repeatable: n, optional: l, regexp: u } = s;
				a.push({
					name: e,
					repeatable: n,
					optional: l
				});
				let d = u || ri;
				if (d !== ri) {
					c += 10;
					try {
						RegExp(`(${d})`);
					} catch (t) {
						throw Error(`Invalid custom RegExp for param "${e}" (${d}): ` + t.message);
					}
				}
				let f = n && d !== ".+" && d !== ".*" ? `((?:${d})(?:/(?:${d}))*)` : `(${d})`, p = t[r + 1], m = t[r + 2];
				o || u || n || !m || m.type !== 1 || m.regexp || p.type !== 0 || (f = `([^/](?:(?!${p.value.replace(ai, "\\$&")})[^/])*)`), r || (f = l && t.length < 2 ? `(?:/${f})` : "/" + f), l && (f += "?"), i += f, c += 20, l && (c += -8), n && (c += -20), d === ".*" && (c += -50);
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
function si(e, t) {
	let n = 0;
	for (; n < e.length && n < t.length;) {
		let r = t[n] - e[n];
		if (r) return r;
		n++;
	}
	return e.length < t.length ? e.length === 1 && e[0] === 80 ? -1 : 1 : e.length > t.length ? t.length === 1 && t[0] === 80 ? 1 : -1 : 0;
}
function ci(e, t) {
	let n = 0, r = e.score, i = t.score;
	for (; n < r.length && n < i.length;) {
		let e = si(r[n], i[n]);
		if (e) return e;
		n++;
	}
	if (Math.abs(i.length - r.length) === 1) {
		if (li(r)) return 1;
		if (li(i)) return -1;
	}
	return i.length - r.length;
}
function li(e) {
	let t = e[e.length - 1];
	return e.length > 0 && t[t.length - 1] < 0;
}
var ui = {
	strict: !1,
	end: !0,
	sensitive: !1
};
function di(e, t, n) {
	let r = oi(Lr(e.path), n), i = L(r, {
		record: e,
		parent: t,
		children: [],
		alias: []
	});
	return t && !i.record.aliasOf == !t.record.aliasOf && t.children.push(i), i;
}
function fi(e, t) {
	let n = [], r = /* @__PURE__ */ new Map();
	t = be(ui, t);
	function i(e) {
		return r.get(e);
	}
	function a(e, n, r) {
		let i = !r, s = mi(e);
		s.aliasOf = r && r.record;
		let l = be(t, e), u = [s];
		if ("alias" in e) {
			let t = typeof e.alias == "string" ? [e.alias] : e.alias;
			for (let e of t) u.push(mi(L({}, s, {
				components: r ? r.record.components : s.components,
				path: e,
				aliasOf: r ? r.record : s
			})));
		}
		let d, f;
		for (let t of u) {
			let { path: u } = t;
			if (n && !Ut(u)) {
				let e = n.record.path, r = e[e.length - 1] === "/" ? "" : "/";
				t.path = n.record.path + (u && r + u);
			}
			if (d = di(t, n, l), r ? r.alias.push(d) : (f ||= d, f !== d && f.alias.push(d), i && e.name && !gi(d) && o(e.name)), xi(d) && c(d), s.children) {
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
		if (cr(e)) {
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
		let t = yi(e, n);
		n.splice(t, 0, e), e.record.name && !gi(e) && r.set(e.record.name, e);
	}
	function l(e, t) {
		let i, a = {}, o, s;
		if ("name" in e && e.name) {
			if (i = r.get(e.name), !i) throw It(1, { location: e });
			s = i.record.name;
			let n = pi(t.params, i.keys.filter((e) => !e.optional).concat(i.parent ? i.parent.keys.filter((e) => e.optional) : []).map((e) => e.name));
			a = L({}, n, e.params && pi(e.params, i.keys.map((e) => e.name))), vi(i, a, n), o = i.stringify(a);
		} else if (e.path != null) o = e.path, i = n.find((e) => e.re.test(o)), i && (a = i.parse(o), s = i.record.name, i.keys.forEach((e) => {
			e.optional && !a[e.name] && delete a[e.name];
		}));
		else {
			if (i = t.name ? r.get(t.name) : n.find((e) => e.re.test(t.path)), !i) throw It(1, {
				location: e,
				currentLocation: t
			});
			s = i.record.name, a = L({}, t.params, e.params), vi(i, a, t.params), o = i.stringify(a);
		}
		let c = [], l = i;
		for (; l;) c.unshift(l.record), l = l.parent;
		return {
			name: s,
			path: o,
			params: a,
			matched: c,
			meta: _i(c)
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
function pi(e, t) {
	let n = {};
	for (let r of t) r in e && (n[r] = e[r]);
	return n;
}
function mi(e) {
	let t = {
		path: e.path,
		redirect: e.redirect,
		name: e.name,
		meta: e.meta || {},
		aliasOf: e.aliasOf,
		beforeEnter: e.beforeEnter,
		props: hi(e),
		children: e.children || [],
		instances: {},
		leaveGuards: /* @__PURE__ */ new Set(),
		updateGuards: /* @__PURE__ */ new Set(),
		enterCallbacks: {},
		components: "components" in e ? e.components || null : e.component && { default: e.component }
	};
	return Object.defineProperty(t, "mods", { value: {} }), t;
}
function hi(e) {
	let t = {}, n = e.props || !1;
	if ("component" in e) t.default = n;
	else for (let r in e.components) t[r] = typeof n == "object" ? n[r] : n;
	return t;
}
function gi(e) {
	for (; e;) {
		if (e.record.aliasOf) return !0;
		e = e.parent;
	}
	return !1;
}
function _i(e) {
	return e.reduce((e, t) => L(e, t.meta), {});
}
function vi(e, t, n) {
	for (let r in t) if (t[r] == null) {
		let i = e.keys.find((e) => e.name === r);
		i && !i.optional && r in n ? t[r] = n[r] : delete t[r];
	}
}
function yi(e, t) {
	let n = 0, r = t.length;
	for (; n !== r;) {
		let i = n + r >> 1;
		ci(e, t[i]) < 0 ? r = i : n = i + 1;
	}
	let i = bi(e);
	return i && (r = t.lastIndexOf(i, r - 1)), r;
}
function bi(e) {
	let t = e;
	for (; t = t.parent;) if (xi(t) && ci(e, t) === 0) return t;
}
function xi({ record: e }) {
	return !!(e.name || e.components && Object.keys(e.components).length || e.redirect);
}
function Si(e) {
	let t = e.matcher || fi(e.routes, e), n = e.parseQuery || Rr, r = e.stringifyQuery || zr, i = e.history, a = Vr(), o = Vr(), s = Vr(), c = je(ar), l = je(0), u = ar;
	Tn && e.scrollBehavior && "scrollRestoration" in history && (history.scrollRestoration = "manual");
	let d = $e.bind(null, (e) => "" + e), f = $e.bind(null, (e) => e == null ? e : Kn(e)), p = $e.bind(null, qn);
	function h(e, n) {
		let r, i;
		cr(e) ? (r = t.getRecordMatcher(e), i = n) : i = e;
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
	function b(e) {
		return !!t.getRecordMatcher(e);
	}
	function x(e, a) {
		if (l.value, typeof e == "string") {
			a ||= e.startsWith("/") ? ar : c.value;
			let r = Xn(n, e, a.path), o = t.resolve({ path: r.path }, a), s = i.createHref(r.fullPath);
			return L(r, o, {
				params: p(o.params),
				redirectedFrom: void 0,
				href: s
			});
		}
		a = L({}, a || (e.path != null && e.path.startsWith("/") && !("name" in e && e.name) ? ar : c.value));
		let o;
		e.path == null ? (o = L({}, e, { params: f(e.params) }), a.params = f(a.params)) : o = L({}, e, { path: Xn(n, e.path, a.path).path });
		let s = t.resolve(o, a), u = e.hash || "";
		s.params = d(p(s.params));
		let m = Zn(r, L({}, e, {
			hash: Hn(u),
			path: s.path
		})), h = i.createHref(m);
		return L({
			fullPath: m,
			hash: u,
			query: r === zr ? Br(e.query) : e.query || {}
		}, s, {
			redirectedFrom: void 0,
			href: h
		});
	}
	function S(e) {
		return typeof e == "string" ? Xn(n, e, c.value.path) : L({}, e);
	}
	function C(e, t) {
		if (u !== e) return It(8, {
			from: t,
			to: e
		});
	}
	function ee(e) {
		return ne(e);
	}
	function te(e) {
		return ee(L(S(e), { replace: !0 }));
	}
	function w(e, t) {
		let n = e.matched[e.matched.length - 1];
		if (n && n.redirect) {
			let { redirect: r } = n, i = typeof r == "function" ? r(e, t) : r;
			return typeof i == "string" && (i = i.includes("?") || i.includes("#") ? i = S(i) : { path: i }, i.params = {}), L({
				query: e.query,
				hash: e.hash,
				params: i.path == null ? e.params : {}
			}, i);
		}
	}
	function ne(e, t) {
		let n = u = x(e), i = c.value, a = e.state, o = e.force, s = e.replace === !0, l = w(n, i);
		if (l) return ne(L(S(l), {
			state: typeof l == "object" ? L({}, a, l.state) : a,
			force: o,
			replace: s
		}), t || n);
		let d = n;
		d.redirectedFrom = t;
		let f;
		return !o && $n(r, i, n) && (f = It(16, {
			to: d,
			from: i
		}), le(i, i)), (f ? Promise.resolve(f) : E(d, i)).catch((e) => ve(e) ? ve(e, 2) ? e : j(e) : se(e, d, i)).then((e) => {
			if (e) {
				if (ve(e, 2)) return ne(L({ replace: s }, S(e.to), {
					state: typeof e.to == "object" ? L({}, a, e.to.state) : a,
					force: o
				}), t || d);
			} else e = O(d, i, !0, s, a);
			return D(d, i, e), e;
		});
	}
	function T(e, t) {
		let n = C(e, t);
		return n ? Promise.reject(n) : Promise.resolve();
	}
	function re(e) {
		let t = pe.values().next().value;
		return t && typeof t.runWithContext == "function" ? t.runWithContext(e) : e();
	}
	function E(e, t) {
		let n, [r, i, s] = Jr(e, t);
		n = qr(r.reverse(), "beforeRouteLeave", e, t);
		for (let i of r) i.leaveGuards.forEach((r) => {
			n.push(Gr(r, e, t));
		});
		let c = T.bind(null, e, t);
		return n.push(c), he(n).then(() => {
			n = [];
			for (let r of a.list()) n.push(Gr(r, e, t));
			return n.push(c), he(n);
		}).then(() => {
			n = qr(i, "beforeRouteUpdate", e, t);
			for (let r of i) r.updateGuards.forEach((r) => {
				n.push(Gr(r, e, t));
			});
			return n.push(c), he(n);
		}).then(() => {
			n = [];
			for (let r of s) if (r.beforeEnter) {
				if (We(r.beforeEnter)) for (let i of r.beforeEnter) n.push(Gr(i, e, t));
				else n.push(Gr(r.beforeEnter, e, t));
			}
			return n.push(c), he(n);
		}).then(() => (e.matched.forEach((e) => e.enterCallbacks = {}), n = qr(s, "beforeRouteEnter", e, t, re), n.push(c), he(n))).then(() => {
			n = [];
			for (let r of o.list()) n.push(Gr(r, e, t));
			return n.push(c), he(n);
		}).catch((e) => ve(e, 8) ? e : Promise.reject(e));
	}
	function D(e, t, n) {
		s.list().forEach((r) => re(() => r(e, t, n)));
	}
	function O(e, t, n, r, a) {
		let o = C(e, t);
		if (o) return o;
		let s = t === ar, l = Tn && (s || !n) && Or(e.fullPath);
		n && (r || s ? i.replace(e.fullPath, a) : i.push(e.fullPath, a)), c.value = e, le(e, t, l), j();
	}
	let ie;
	function k() {
		ie ||= i.listen((e, t, n) => {
			if (!me.listening) return;
			let r = x(e), a = w(r, me.currentRoute.value);
			if (a) {
				ne(L(a, {
					replace: !0,
					force: !0
				}), r).catch(_);
				return;
			}
			u = r;
			let o = c.value;
			Tn && n.delta && Dr(o.fullPath, n.delta), E(r, o).catch((e) => ve(e, 12) ? e : ve(e, 2) ? (ne(L(S(e.to), { force: !0 }), r).then((e) => {
				ve(e, 20) && !n.delta && n.type === "pop" && i.go(-1, !1);
			}).catch(_), Promise.reject()) : (n.delta && i.go(-n.delta, !1), se(e, r, o))).then((e) => {
				e ||= O(r, o, !1), e && (n.delta && !ve(e, 8) ? i.go(-n.delta, !1) : n.type === "pop" && ve(e, 20) && i.go(-1, !1)), D(r, o, e);
			}).catch(_);
		});
	}
	let ae = Vr(), oe = Vr(), A;
	function se(e, t, n) {
		j(e);
		let r = oe.list();
		return r.length ? r.forEach((r) => r(e, t, n)) : console.error(e), Promise.reject(e);
	}
	function ce() {
		return A && c.value !== ar ? Promise.resolve() : new Promise((e, t) => {
			ae.add([e, t]);
		});
	}
	function j(e) {
		return A || (A = !e, k(), ae.list().forEach(([t, n]) => e ? n(e) : t()), ae.reset()), e;
	}
	function le(t, n, r) {
		let { scrollBehavior: i } = e;
		return !Tn || !i ? Promise.resolve() : pt().then(() => i(t, n, r || null)).then((e) => t === c.value && e && xr(e)).catch((e) => t === c.value && se(e, t, n));
	}
	let ue = (e) => i.go(e), de, pe = /* @__PURE__ */ new Set(), me = {
		currentRoute: c,
		listening: !0,
		addRoute: h,
		removeRoute: g,
		clearRoutes: v,
		hasRoute: b,
		getRoutes: y,
		resolve: x,
		options: e,
		push: ee,
		replace: te,
		go: ue,
		back: () => ue(-1),
		forward: () => ue(1),
		beforeEach: a.add,
		beforeResolve: o.add,
		afterEach: s.add,
		onError: oe.add,
		isReady: ce,
		install(e) {
			e.vapor || (e.component("RouterLink", dr), e.component("RouterView", $r)), e.config.globalProperties.$router = me, Object.defineProperty(e.config.globalProperties, "$route", {
				enumerable: !0,
				get: () => W(c)
			}), Tn && !de && c.value === ar && (de = !0, ee(i.location).catch((e) => {})), e.provide(fe, me), e.provide(m, or(c)), e.provide(lt, c);
			let t = e.unmount;
			pe.add(e), e.unmount = function() {
				pe.delete(e), pe.size < 1 && (u = ar, ie && ie(), ie = null, c.value = ar, de = !1, A = !1), t();
			};
		}
	};
	function he(e) {
		return e.reduce((e, t) => e.then(() => re(t)), Promise.resolve());
	}
	return me;
}
// node_modules/@nextcloud/vue/dist/chunks/constants2.mjs
var Ci = /* @__PURE__ */ Symbol.for("NcContent:setHasAppNavigation"), wi = /* @__PURE__ */ Symbol.for("NcContent:selector");
// node_modules/@nextcloud/vue/dist/chunks/NcContent.mjs
e(Ke);
var Ti = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM140 44C132.268 44 126 50.268 126 58V292C126 299.732 132.268 306 140 306H372C379.732 306 386 299.732 386 292V58C386 50.268 379.732 44 372 44H140Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", Ei = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM112 44C119.732 44 126 50.268 126 58V292C126 299.732 119.732 306 112 306H20C12.268 306 6 299.732 6 292V58C6 50.268 12.268 44 20 44H112Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", Di = { class: "vue-skip-actions__container" }, Oi = { class: "vue-skip-actions__headline" }, ki = { class: "vue-skip-actions__buttons" }, Ai = /* @__PURE__ */ bt(/* @__PURE__ */ G({
	__name: "NcContent",
	props: { appName: {} },
	setup(e) {
		let t = e;
		_e(Ci, c), _e(wi, "#content-vue"), _e("appName", M(() => t.appName));
		let r = Nt(), i = E(!1), a = E(), o = M(() => a.value === "navigation" ? Ei : Ti);
		Qe(() => {
			let e = document.getElementById("skip-actions");
			e && (e.innerHTML = "", e.classList.add("vue-skip-actions"));
		});
		function s() {
			ce("toggle-navigation", { open: !0 }), pt(() => {
				window.location.hash = "app-navigation-vue", document.getElementById("app-navigation-vue").focus();
			});
		}
		function c(e) {
			i.value = e, a.value ||= "navigation";
		}
		return (t, c) => (X(), U("div", {
			id: "content-vue",
			class: J(["content", [`app-${e.appName.toLowerCase()}`, { "content--legacy": W(nt) }]])
		}, [(X(), z(Le, { to: "#skip-actions" }, [n("div", Di, [
			n("div", Oi, K(W(B)("Keyboard navigation help")), 1),
			n("div", ki, [Z(R(V, {
				href: "#app-navigation-vue",
				variant: "tertiary",
				onClick: Pe(s, ["prevent"]),
				onFocusin: c[0] ||= (e) => a.value = "navigation",
				onMouseover: c[1] ||= (e) => a.value = "navigation"
			}, {
				default: P(() => [H(K(W(B)("Skip to app navigation")), 1)]),
				_: 1
			}, 512), [[Ct, i.value]]), R(V, {
				href: "#app-content-vue",
				variant: "tertiary",
				onFocusin: c[2] ||= (e) => a.value = "content",
				onMouseover: c[3] ||= (e) => a.value = "content"
			}, {
				default: P(() => [H(K(W(B)("Skip to main content")), 1)]),
				_: 1
			})]),
			Z(R(Je, {
				class: "vue-skip-actions__image",
				svg: o.value,
				size: "auto"
			}, null, 8, ["svg"]), [[Ct, !W(r)]])
		])])), Rt(t.$slots, "default", {}, void 0, !0)], 2));
	}
}), [["__scopeId", "data-v-8ad15cd8"]]), ji = { name: "NcAppNavigationList" }, Mi = { class: "app-navigation-list" };
function Ni(e, t, n, r, i, a) {
	return X(), U("ul", Mi, [Rt(e.$slots, "default", {}, void 0, !0)]);
}
var Pi = /* @__PURE__ */ bt(ji, [["render", Ni], ["__scopeId", "data-v-d72957ed"]]);
// node_modules/@nextcloud/vue/dist/chunks/NcAppNavigation.mjs
e(Tt);
var Fi = { class: "app-navigation-toggle-wrapper" }, Ii = /* @__PURE__ */ bt(/* @__PURE__ */ G({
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
		let t = se(e, "open"), n = M(() => t.value ? B("Close navigation") : B("Open navigation"));
		return (e, r) => (X(), U("div", Fi, [R(W(V), {
			class: "app-navigation-toggle",
			"aria-controls": "app-navigation-vue",
			"aria-expanded": t.value ? "true" : "false",
			"aria-label": n.value,
			title: n.value,
			variant: "tertiary",
			onClick: r[0] ||= (e) => t.value = !t.value
		}, {
			icon: P(() => [R(Je, {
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
}), [["__scopeId", "data-v-e8177cc7"]]), Li = [
	"aria-hidden",
	"aria-label",
	"aria-labelledby",
	"inert"
], Ri = { class: "app-navigation__search" }, zi = /* @__PURE__ */ bt(/* @__PURE__ */ G({
	__name: "NcAppNavigation",
	props: {
		ariaLabel: {},
		ariaLabelledby: {}
	},
	setup(e) {
		let t = e, r, i = qe(Ci, () => y("NcAppNavigation is not mounted inside NcContent, this is probably an error."), !1), a = pe("appNavigationContainer"), s = Nt(), c = E(!s.value), l = M(() => s.value && c.value);
		oe(() => {
			!t.ariaLabel && !t.ariaLabelledby && y("NcAppNavigation requires either `ariaLabel` or `ariaLabelledby` to be set for accessibility.");
		}), T(s, (e) => {
			c.value = !e, ce("navigation-toggled", { open: c.value });
		}), T(l, () => {
			f();
		}), Ht(() => {
			i(!0), le("toggle-navigation", d), ce("navigation-toggled", { open: c.value }), r = he(a.value, {
				allowOutsideClick: !0,
				clickOutsideDeactivates: () => (s.value && (r.deactivate({ returnFocus: !1 }), u(!1)), !1),
				fallbackFocus: a.value,
				trapStack: o(),
				escapeDeactivates: !1
			}), f();
		}), Ue(() => {
			i(!1), me("toggle-navigation", d), r.deactivate();
		});
		function u(e) {
			if (c.value === e) {
				ce("navigation-toggled", { open: c.value });
				return;
			}
			c.value = e === void 0 ? !c.value : e;
			let t = getComputedStyle(document.body), n = parseInt(t.getPropertyValue("--animation-slow")) || 200;
			setTimeout(() => {
				ce("navigation-toggled", { open: c.value });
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
			onKeydown: D(p, ["esc"])
		}, [
			n("div", Ri, [Rt(t.$slots, "search", {}, void 0, !0)]),
			n("div", { class: J(["app-navigation__body", { "app-navigation__body--no-list": !t.$slots.list }]) }, [Rt(t.$slots, "default", {}, void 0, !0)], 2),
			t.$slots.list ? (X(), z(Pi, {
				key: 0,
				class: "app-navigation__list"
			}, {
				default: P(() => [Rt(t.$slots, "list", {}, void 0, !0)]),
				_: 3
			})) : Y("", !0),
			Rt(t.$slots, "footer", {}, void 0, !0)
		], 40, Li), R(Ii, {
			open: c.value,
			"onUpdate:open": u
		}, null, 8, ["open"])], 2));
	}
}), [["__scopeId", "data-v-afbf8e82"]]), Bi = {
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
}, Vi = ["aria-hidden", "aria-label"], Hi = [
	"fill",
	"width",
	"height"
], Ui = { key: 0 };
function Wi(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Ui, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, Hi))], 16, Vi);
}
var Gi = /* @__PURE__ */ bt(Bi, [["render", Wi]]), Ki = {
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
}, qi = ["aria-hidden", "aria-label"], Ji = [
	"fill",
	"width",
	"height"
], Yi = { key: 0 };
function Xi(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Yi, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z" }, null, -1)], 8, Ji))], 16, qi);
}
var Zi = /* @__PURE__ */ bt(Ki, [["render", Xi]]);
// node_modules/@nextcloud/vue/dist/chunks/NcInputConfirmCancel.mjs
e(gt);
var Qi = {
	name: "NcInputConfirmCancel",
	components: {
		IconArrowRight: Zi,
		IconClose: N,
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
}, $i = ["placeholder"];
function ea(e, t, r, i, a, o) {
	let s = ye("IconArrowRight"), c = ye("NcButton"), l = ye("IconClose");
	return X(), U("div", { class: J(["app-navigation-input-confirm", { "app-navigation-input-confirm--legacy": i.isLegacy34 }]) }, [n("form", {
		onSubmit: t[1] ||= Pe((...e) => o.confirm && o.confirm(...e), ["prevent"]),
		onKeydown: t[2] ||= D(Pe((...e) => o.cancel && o.cancel(...e), [
			"exact",
			"stop",
			"prevent"
		]), ["esc"]),
		onClick: t[3] ||= Pe(() => {}, ["stop", "prevent"])
	}, [
		Z(n("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.valueModel = e,
			type: "text",
			class: "app-navigation-input-confirm__input",
			placeholder: r.placeholder
		}, null, 8, $i), [[k, o.valueModel]]),
		R(c, {
			"aria-label": a.labelConfirm,
			type: "submit",
			variant: "primary",
			onClick: Pe(o.confirm, ["stop", "prevent"])
		}, {
			icon: P(() => [R(s, { size: 20 })]),
			_: 1
		}, 8, ["aria-label", "onClick"]),
		R(c, {
			"aria-label": a.labelCancel,
			type: "reset",
			variant: r.primary ? "primary" : "tertiary",
			onClick: Pe(o.cancel, ["stop", "prevent"])
		}, {
			icon: P(() => [R(l, { size: 20 })]),
			_: 1
		}, 8, [
			"aria-label",
			"variant",
			"onClick"
		])
	], 32)], 2);
}
var ta = /* @__PURE__ */ bt(Qi, [["render", ea], ["__scopeId", "data-v-6926a0b8"]]), na = /* @__PURE__ */ G({
	__name: "NcVNodes",
	props: { vnodes: {} },
	setup(e) {
		let t = e, n = j();
		function r() {
			let e = t.vnodes || n.default?.({});
			return Array.isArray(e) ? i(e) : e;
		}
		function i(e) {
			return e.length === 1 ? e[0] : e;
		}
		return (e, t) => (X(), z(p(r)));
	}
}), ra = {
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
}, ia = ["aria-hidden", "aria-label"], aa = [
	"fill",
	"width",
	"height"
], oa = { key: 0 };
function sa(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", oa, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z" }, null, -1)], 8, aa))], 16, ia);
}
var ca = /* @__PURE__ */ bt(ra, [["render", sa]]), la = {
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
}, ua = ["aria-hidden", "aria-label"], da = [
	"fill",
	"width",
	"height"
], fa = { key: 0 };
function pa(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", fa, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z" }, null, -1)], 8, da))], 16, ua);
}
var ma = /* @__PURE__ */ bt(la, [["render", pa]]);
e(at);
var ha = {
	name: "NcAppNavigationIconCollapsible",
	components: {
		NcButton: V,
		ChevronDown: Wt,
		ChevronUp: Gi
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
function ga(e, t, n, r, i, a) {
	let o = ye("ChevronUp"), s = ye("ChevronDown"), c = ye("NcButton");
	return X(), z(c, {
		class: J(["icon-collapse", {
			"icon-collapse--active": n.active,
			"icon-collapse--open": n.open
		}]),
		"aria-label": a.labelButton,
		variant: n.active && r.isLegacy34 ? "tertiary-on-primary" : "tertiary",
		onClick: a.onClick
	}, {
		icon: P(() => [n.open ? (X(), z(o, {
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
var _a = /* @__PURE__ */ bt(ha, [["render", ga], ["__scopeId", "data-v-cfbd3794"]]);
e(He, dt);
var va = {
	name: "NcAppNavigationItem",
	components: {
		NcActions: ue,
		NcActionButton: ne,
		NcAppNavigationIconCollapsible: _a,
		NcInputConfirmCancel: ta,
		NcLoadingIcon: f,
		NcVNodes: na,
		Pencil: ca,
		Undo: ma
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
			default: () => ae(),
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
			isMobile: Nt(),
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
			this.$emit("click", e), this.to === null && this.href === null && this.allowCollapse && this.$slots.default && (this.toggleCollapse(), e.preventDefault()), e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || n && (t?.(e), e.preventDefault(), this.isMobile && ce("toggle-navigation", { open: !1 }));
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
}, ya = ["id"], ba = [
	"aria-current",
	"aria-description",
	"aria-expanded",
	"href",
	"target",
	"title",
	"onClick"
], xa = {
	key: 0,
	class: "editingContainer"
}, Sa = {
	key: 1,
	class: "app-navigation-entry__deleted"
}, Ca = { class: "app-navigation-entry__deleted-description" }, wa = {
	key: 0,
	class: "app-navigation-entry__counter-wrapper"
}, Ta = {
	key: 0,
	class: "app-navigation-entry__children"
};
function Ea(e, t, r, i, a, o) {
	let s = ye("NcLoadingIcon"), c = ye("NcInputConfirmCancel"), l = ye("Pencil"), u = ye("NcActionButton"), d = ye("Undo"), f = ye("NcActions"), m = ye("NcAppNavigationIconCollapsible");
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
		default: P(({ href: p, navigate: h, isActive: g }) => [n("div", { class: J(["app-navigation-entry", {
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
				onKeydown: t[3] ||= D(Pe((...e) => o.handleTab && o.handleTab(...e), ["exact"]), ["tab"])
			}, [
				n("div", { class: J(["app-navigation-entry-icon", { [r.icon]: r.icon }]) }, [r.loading ? (X(), z(s, { key: 0 })) : Rt(e.$slots, "icon", { active: r.active || r.to && g }, void 0, !0, 1)], 2),
				n("span", { class: J(["app-navigation-entry__name", { "hidden-visually": a.editingActive }]) }, K(r.name), 3),
				a.editingActive ? (X(), U("div", xa, [R(c, {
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
			], 40, ba)),
			r.undo ? (X(), U("div", Sa, [n("div", Ca, K(r.name), 1)])) : Y("", !0),
			(e.$slots.actions || e.$slots.counter || r.editable || r.undo) && !a.editingActive ? (X(), U("div", {
				key: 2,
				class: J(["app-navigation-entry__utils", { "app-navigation-entry__utils--display-actions": r.forceDisplayActions || a.menuOpenLocalValue || r.menuOpen }])
			}, [e.$slots.counter ? (X(), U("div", wa, [Rt(e.$slots, "counter", {}, void 0, !0)])) : Y("", !0), e.$slots.actions || r.editable && !a.editingActive || r.undo ? (X(), z(f, {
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
				icon: P(() => [Rt(e.$slots, "menu-icon", {}, void 0, !0)]),
				default: P(() => [
					r.editable && !a.editingActive ? (X(), z(u, {
						key: 0,
						"aria-label": o.editButtonAriaLabel,
						onClick: o.handleEdit
					}, {
						icon: P(() => [R(l, { size: 20 })]),
						default: P(() => [H(" " + K(r.editLabel), 1)]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : Y("", !0),
					r.undo ? (X(), z(u, {
						key: 1,
						"aria-label": o.undoButtonAriaLabel,
						onClick: o.handleUndo
					}, {
						icon: P(() => [R(d, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : Y("", !0),
					Rt(e.$slots, "actions", {}, void 0, !0)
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
				onClick: Pe(o.toggleCollapse, ["prevent", "stop"])
			}, null, 8, [
				"active",
				"open",
				"onClick"
			])) : Y("", !0),
			Rt(e.$slots, "extra", {}, void 0, !0)
		], 2)]),
		_: 3
	}, 16)), o.canHaveChildren && e.$slots.default ? (X(), U("ul", Ta, [Rt(e.$slots, "default", {}, void 0, !0)])) : Y("", !0)], 10, ya);
}
var Da = /* @__PURE__ */ bt(va, [["render", Ea], ["__scopeId", "data-v-b0315290"]]), Oa = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
		let n = t, r = e, a = i(), o = j(), s = E([]), c = M(() => s.value.reduce((e, t) => (e[~~t.id] = t) && e, {})), l = M(() => s.value.length), u = E(null), d = E(!1), f = E({
			mouseDown: !1,
			dragging: !1,
			activeSplitter: null,
			cursorOffset: 0
		}), m = E({
			splitter: null,
			timeoutId: null
		}), h = M(() => ({
			[`splitpanes splitpanes--${r.horizontal ? "horizontal" : "vertical"}`]: !0,
			"splitpanes--dragging": f.value.dragging,
			"splitpanes--ready": d.value
		})), g = () => {
			document.addEventListener("mousemove", y, { passive: !1 }), document.addEventListener("mouseup", b), "ontouchstart" in window && (document.addEventListener("touchmove", y, { passive: !1 }), document.addEventListener("touchend", b));
		}, _ = () => {
			document.removeEventListener("mousemove", y, { passive: !1 }), document.removeEventListener("mouseup", b), "ontouchstart" in window && (document.removeEventListener("touchmove", y, { passive: !1 }), document.removeEventListener("touchend", b));
		}, v = (e, t) => {
			let n = e.target.closest(".splitpanes__splitter");
			if (n) {
				let { left: t, top: i } = n.getBoundingClientRect(), { clientX: a, clientY: o } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
				f.value.cursorOffset = r.horizontal ? o - i : a - t;
			}
			g(), f.value.mouseDown = !0, f.value.activeSplitter = t, document.documentElement.style.cursor = r.horizontal ? "row-resize" : "col-resize";
		}, y = (e) => {
			f.value.mouseDown && (e.preventDefault(), f.value.dragging || (window.getSelection()?.removeAllRanges(), f.value.dragging = !0), requestAnimationFrame(() => {
				ne(te(e)), ge("resize", { event: e }, !0);
			}));
		}, b = (e) => {
			f.value.dragging && (window.getSelection()?.removeAllRanges(), ge("resized", { event: e }, !0)), f.value.mouseDown = !1, f.value.activeSplitter = null, setTimeout(() => {
				f.value.dragging = !1, _(), document.documentElement.style.cursor = "";
			}, 100);
		}, x = (e, t) => {
			"ontouchstart" in window && (e.preventDefault(), m.value.splitter === t ? (clearTimeout(m.value.timeoutId), m.value.timeoutId = null, S(e, t), m.value.splitter = null) : (m.value.splitter = t, m.value.timeoutId = setTimeout(() => m.value.splitter = null, 500))), f.value.dragging || ge("splitter-click", {
				event: e,
				index: t
			}, !0);
		}, S = (e, t) => {
			if (ge("splitter-dblclick", {
				event: e,
				index: t
			}, !0), r.maximizePanes) {
				let n = 0;
				s.value = s.value.map((e, r) => (e.size = r === t ? e.max : e.min, r !== t && (n += e.min), e)), s.value[t].size -= n, ge("pane-maximize", {
					event: e,
					index: t,
					pane: s.value[t]
				}), ge("resized", {
					event: e,
					index: t
				}, !0);
			}
		}, C = (e, t) => {
			if (!r.keyboardStep) return;
			let n = r.horizontal ? e.key === "ArrowDown" : e.key === "ArrowRight", i = r.horizontal ? e.key === "ArrowUp" : e.key === "ArrowLeft";
			if (!n && !i) return;
			e.preventDefault(), f.value.activeSplitter = t;
			let a = (n ? 1 : -1) * (r.rtl && !r.horizontal ? -1 : 1), o = O(t) + s.value[t].size;
			re(Math.min(Math.max(o + a * r.keyboardStep, 0), 100)), ge("resize", { event: e }, !0), ge("resized", { event: e }, !0), f.value.activeSplitter = null;
		}, ee = (e, t) => {
			let n = c.value[t];
			n && ge("pane-click", {
				event: e,
				index: n.index,
				pane: n
			});
		}, te = (e) => {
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
				prevPanesSize: O(t),
				nextPanesSize: ie(t),
				prevReachedMinPanes: 0,
				nextReachedMinPanes: 0
			}, i = 0 + (r.pushOtherPanes ? 0 : n.prevPanesSize), a = 100 - (r.pushOtherPanes ? 0 : n.nextPanesSize);
			e = Math.max(Math.min(e, a), i);
			let o = [t, t + 1], c = s.value[o[0]] || null, l = s.value[o[1]] || null, u = c !== null && c.max < 100 && e >= c.max + n.prevPanesSize, d = l !== null && l.max < 100 && e <= 100 - (l.max + ie(t + 1));
			if (u || d) u ? (c.size = c.max, l.size = Math.min(Math.max(100 - c.max - n.prevPanesSize - n.nextPanesSize, l.min), l.max)) : (c.size = Math.min(Math.max(100 - l.max - n.prevPanesSize - ie(t + 1), c.min), c.max), l.size = l.max);
			else {
				if (r.pushOtherPanes) {
					let t = D(n, e);
					if (!t) return;
					({sums: n, panesToResize: o} = t), c = s.value[o[0]] || null, l = s.value[o[1]] || null;
				}
				c !== null && (c.size = Math.min(Math.max(e - n.prevPanesSize - n.prevReachedMinPanes, c.min), c.max)), l !== null && (l.size = Math.min(Math.max(100 - e - n.nextPanesSize - n.nextReachedMinPanes, l.min), l.max));
			}
		}, D = (e, t) => {
			let n = f.value.activeSplitter, r = [n, n + 1];
			if (t < e.prevPanesSize + s.value[r[0]].min) {
				if (r[0] = k(n).index, e.prevReachedMinPanes = 0, r[0] < n && s.value.forEach((t, i) => {
					i > r[0] && i <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), r[0] === void 0) return e.prevReachedMinPanes = 0, s.value[0].size = s.value[0].min, s.value.forEach((t, r) => {
					r > 0 && r <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), s.value[r[1]].size = 100 - e.prevReachedMinPanes - s.value[0].min - e.prevPanesSize - e.nextPanesSize, null;
				e.prevPanesSize = O(r[0]);
			}
			return t > 100 - e.nextPanesSize - s.value[r[1]].min && (r[1] = ae(n).index, e.nextReachedMinPanes = 0, r[1] > n + 1 && s.value.forEach((t, i) => {
				i > n && i < r[1] && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), e.nextPanesSize = r[1] === void 0 ? 0 : ie(r[1] - 1), r[1] === void 0) ? (e.nextReachedMinPanes = 0, s.value.forEach((t, r) => {
				r >= n + 1 && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), r[0] !== void 0 && (s.value[r[0]].size = 100 - e.prevPanesSize - ie(r[0] - 1)), null) : {
				sums: e,
				panesToResize: r
			};
		}, O = (e) => s.value.reduce((t, n, r) => t + (r < e ? n.size : 0), 0), ie = (e) => s.value.reduce((t, n, r) => t + (r > e + 1 ? n.size : 0), 0), k = (e) => [...s.value].reverse().find((t) => t.index < e && t.size > t.min) || {}, ae = (e) => s.value.find((t) => t.index > e + 1 && t.size > t.min) || {}, oe = () => {
			let e = Array.from(u.value?.children || []);
			for (let t of e) {
				let e = t.classList.contains("splitpanes__pane"), n = t.classList.contains("splitpanes__splitter");
				!e && !n && (t.remove(), console.warn("Splitpanes: Only <pane> elements are allowed at the root of <splitpanes>. One of your DOM nodes was removed."));
			}
		}, A = (e, t, n = !1) => {
			let i = e - 1, a = document.createElement("div");
			a.classList.add("splitpanes__splitter"), n || (a.onmousedown = (e) => v(e, i), typeof window < "u" && "ontouchstart" in window && (a.ontouchstart = (e) => v(e, i)), a.onclick = (e) => x(e, i + 1), r.keyboardStep && (a.setAttribute("tabindex", "0"), a.setAttribute("role", "separator"), a.setAttribute("aria-orientation", r.horizontal ? "horizontal" : "vertical"), a.onkeydown = (e) => C(e, i))), a.ondblclick = (e) => S(e, i + 1), t.parentNode.insertBefore(a, t);
		}, se = (e) => {
			e.onmousedown = null, e.onclick = null, e.ondblclick = null, e.onkeydown = null, e.remove();
		}, ce = () => {
			let e = Array.from(u.value?.children || []);
			for (let t of e) t.className.includes("splitpanes__splitter") && se(t);
			let t = 0;
			for (let n of e) n.className.includes("splitpanes__pane") && (!t && r.firstSplitter ? A(t, n, !0) : t && A(t, n), t++);
		}, le = ({ uid: e, ...t }) => {
			let n = c.value[e];
			for (let [e, r] of Object.entries(t)) n[e] = r;
		}, ue = !1, de = (e) => {
			let t = -1;
			Array.from(u.value?.children || []).some((n) => (n.className.includes("splitpanes__pane") && t++, n.isSameNode(e.el))), s.value.splice(t, 0, {
				...e,
				index: t
			}), s.value.forEach((e, t) => e.index = t), d.value && !ue && (ue = !0, pt(() => {
				ce(), pe({ addedPane: s.value[t] }), ge("pane-add", { pane: s.value[t] }), ue = !1;
			}));
		}, fe = (e) => {
			let t = s.value.findIndex((t) => t.id === e);
			s.value[t].el = null;
			let n = s.value.splice(t, 1)[0];
			s.value.forEach((e, t) => e.index = t), pt(() => {
				ce(), ge("pane-remove", { pane: n }), pe({ removedPane: {
					...n,
					index: t
				} });
			});
		}, pe = (e = {}) => {
			!e.addedPane && !e.removedPane ? he() : s.value.some((e) => e.givenSize !== null || e.min || e.max < 100) ? N(e) : me(), d.value && ge("resized");
		}, me = () => {
			let e = 100 / l.value, t = 100, n = [], r = [];
			for (let i of s.value) i.size = Math.max(Math.min(e, i.max), i.min), t -= i.size, i.size >= i.max && n.push(i.id), i.size <= i.min && r.push(i.id);
			Math.abs(t) > .1 && P(t, n, r);
		}, he = () => {
			let e = 100, t = [], n = [], r = 0;
			for (let i of s.value) e -= i.size, i.givenSize !== null && r++, i.size >= i.max && t.push(i.id), i.size <= i.min && n.push(i.id);
			let i = 100;
			if (e > .1) {
				for (let t of s.value) t.givenSize === null && (t.size = Math.max(Math.min(e / (l.value - r), t.max), t.min)), i -= t.size;
				i > .1 && P(i, t, n);
			}
		}, N = ({ addedPane: e, removedPane: t } = {}) => {
			let n = s.value.reduce((e, t) => e + (t.givenSize === null ? 0 : t.givenSize), 0), r = s.value.filter((e) => e.givenSize === null).length, i = r > 0 ? (100 - n) / r : 0, a = 0, o = [], c = [];
			for (let e of s.value) a -= e.size, e.size >= e.max && o.push(e.id), e.size <= e.min && c.push(e.id);
			if (!(Math.abs(a) < .1)) {
				a = 100;
				for (let e of s.value) e.givenSize === null && (e.size = Math.max(Math.min(i, e.max), e.min)), a -= e.size, e.size >= e.max && o.push(e.id), e.size <= e.min && c.push(e.id);
				Math.abs(a) > .1 && P(a, o, c);
			}
		}, P = (e, t, n) => {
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
		}, ge = (e, t = void 0, i = !1) => {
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
		T(() => r.firstSplitter, () => ce()), T(() => r.horizontal, (e) => pt(() => {
			n("direction-changed", {
				horizontal: e,
				panes: s.value.map((e) => ({
					min: e.min,
					max: e.max,
					size: e.size
				}))
			});
		})), Ht(() => {
			oe(), ce(), pe(), ge("ready"), d.value = !0;
		}), ze(() => d.value = !1);
		let ve = () => {
			let { class: e, ...t } = a;
			return ut("div", {
				ref: u,
				class: [h.value, e],
				...t
			}, o.default?.());
		};
		return _e("panes", s), _e("indexedPanes", c), _e("horizontal", M(() => r.horizontal)), _e("requestUpdate", le), _e("onPaneAdd", de), _e("onPaneRemove", fe), _e("onPaneClick", ee), (e, t) => (X(), z(p(ve)));
	}
}), ka = {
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
		let t = e, n = qe("requestUpdate"), r = qe("onPaneAdd"), i = qe("horizontal"), a = qe("onPaneRemove"), o = qe("onPaneClick"), s = Dt()?.uid, c = qe("indexedPanes"), l = M(() => c.value[s]), u = E(null), d = M(() => {
			let e = isNaN(t.size) || t.size === void 0 ? 0 : parseFloat(t.size);
			return Math.max(Math.min(e, p.value), f.value);
		}), f = M(() => {
			let e = parseFloat(t.minSize);
			return isNaN(e) ? 0 : e;
		}), p = M(() => {
			let e = parseFloat(t.maxSize);
			return isNaN(e) ? 100 : e;
		}), m = M(() => {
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
		})), Ht(() => {
			r({
				id: s,
				el: u.value,
				min: f.value,
				max: p.value,
				givenSize: t.size === void 0 ? null : d.value,
				size: d.value
			});
		}), ze(() => a(s)), (e, t) => (X(), U("div", {
			ref_key: "paneEl",
			ref: u,
			class: "splitpanes__pane",
			onClick: t[0] ||= (t) => W(o)(t, e._.uid),
			style: Ve(m.value)
		}, [Rt(e.$slots, "default")], 4));
	}
};
// node_modules/@nextcloud/vue/dist/chunks/appName.mjs
function Aa(e) {
	let t = !1, n;
	return (...r) => (t || (t = !0, n = e(...r)), n);
}
var ja = "missing-app-name";
try {
	ja = "rechnungswerk";
} catch {
	ot.error("The `@nextcloud/vue` library was used without setting / replacing the `appName`.");
}
var Ma = ja;
function Na() {
	return W(qe("appName", Ma));
}
var Pa = Aa(() => {
	let e = Lt("core", "apps", []), t = Na();
	return e.find(({ id: e }) => e === t)?.name ?? t;
});
// node_modules/@nextcloud/vue/dist/chunks/NcAppContent.mjs
e(Ot);
var Fa = /* @__PURE__ */ bt(/* @__PURE__ */ G({
	__name: "NcAppContentDetailsToggle",
	setup(e) {
		let t = Nt();
		T(t, n), Ht(() => {
			n(t.value);
		}), ze(() => {
			t.value && n(!1);
		});
		function n(e = !0) {
			let t = document.querySelector(".app-navigation .app-navigation-toggle");
			t && (t.style.display = e ? "none" : "", e === !0 && ce("toggle-navigation", { open: !1 }));
		}
		return (e, n) => (X(), z(W(V), {
			"aria-label": W(B)("Go back to the list"),
			class: J(["app-details-toggle", { "app-details-toggle--mobile": W(t) }]),
			title: W(B)("Go back to the list"),
			variant: "tertiary"
		}, {
			icon: P(() => [R(W(Je), {
				directional: "",
				path: W(De)
			}, null, 8, ["path"])]),
			_: 1
		}, 8, [
			"aria-label",
			"class",
			"title"
		]));
	}
}), [["__scopeId", "data-v-a28923a1"]]), Ia = {
	key: 0,
	class: "hidden-visually"
}, La = { class: "app-content-wrapper__list" }, Ra = {
	key: 1,
	class: "app-content-wrapper"
}, za = v("nextcloud").persist().build(), Ba = l().theming?.name ?? "Nextcloud", Va = /* @__PURE__ */ bt(/* @__PURE__ */ G({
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
		let i = se(e, "showDetails"), a = t, o = Na(), s = Pa(), c = Nt(), l = F(), u = h(() => e.disableSwipe ? void 0 : l.value, { onSwipeEnd(e, t) {
			Math.abs(u.lengthX.value) > 70 && (u.coordsStart.x < 150 && t === "right" ? ce("toggle-navigation", { open: !0 }) : u.coordsStart.x < 450 && t === "left" && ce("toggle-navigation", { open: !1 }));
		} }), d = E(), f = M(() => e.paneConfigKey === "" ? `pane-list-size-${o}` : `pane-list-size-${e.paneConfigKey}`), p = M(() => ({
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
		})), m = M(() => d.value ? 100 - d.value : p.value.details.size), g = M(() => {
			let t = /* @__PURE__ */ new Set();
			if (e.pageTitle) for (let n of e.pageTitle.split(" - ")) t.add(n);
			else if (e.pageHeading) {
				for (let n of e.pageHeading.split(" - ")) t.add(n);
				t.size > 0 && t.add(s);
			} else return null;
			return t.add(Ba), [...t.values()].join(" - ");
		});
		T(g, () => {
			g.value !== null && (document.title = g.value);
		}, { immediate: !0 }), T(() => e.paneConfigKey, v, { immediate: !0 }), Ht(v);
		function _(e) {
			let t = Math.trunc(e.panes[0].size);
			za.setItem(f.value, JSON.stringify(t)), d.value = t, a("resizeList", { size: t }), ot.debug("[NcAppContent] pane config", { listPaneSize: t });
		}
		function v() {
			let e = parseInt(za.getItem(f.value) ?? "", 10);
			!isNaN(e) && e !== d.value && (ot.debug("[NcAppContent] pane config", { listPaneSize: e }), d.value = e);
		}
		return (t, a) => (X(), U("main", {
			id: "app-content-vue",
			class: J(["app-content no-snapper", { "app-content--has-list": !!t.$slots.list }])
		}, [
			e.pageHeading ? (X(), U("h1", Ia, K(e.pageHeading), 1)) : Y("", !0),
			t.$slots.list ? (X(), U(I, { key: 1 }, [W(c) || e.layout === "no-split" ? (X(), U("div", {
				key: 0,
				class: J(["app-content-wrapper app-content-wrapper--no-split", {
					"app-content-wrapper--show-details": i.value,
					"app-content-wrapper--show-list": !i.value,
					"app-content-wrapper--mobile": W(c)
				}])
			}, [
				i.value ? (X(), z(Fa, {
					key: 0,
					onClick: a[0] ||= Pe((e) => i.value = !1, ["stop", "prevent"])
				})) : Y("", !0),
				Z(n("div", La, [Rt(t.$slots, "list", {}, void 0, !0)], 512), [[Ct, !i.value]]),
				i.value ? Rt(t.$slots, "default", {}, void 0, !0, 1) : Y("", !0)
			], 2)) : e.layout === "vertical-split" || e.layout === "horizontal-split" ? (X(), U("div", Ra, [R(W(Oa), {
				horizontal: e.layout === "horizontal-split",
				class: J(["default-theme", {
					"splitpanes--horizontal": e.layout === "horizontal-split",
					"splitpanes--vertical": e.layout === "vertical-split"
				}]),
				rtl: W(r),
				onResized: _
			}, {
				default: P(() => [R(W(ka), {
					class: "splitpanes__pane-list",
					size: d.value || p.value.list.size,
					minSize: p.value.list.min,
					maxSize: p.value.list.max
				}, {
					default: P(() => [Rt(t.$slots, "list", {}, void 0, !0)]),
					_: 3
				}, 8, [
					"size",
					"minSize",
					"maxSize"
				]), R(W(ka), {
					class: "splitpanes__pane-details",
					size: m.value,
					minSize: p.value.details.min,
					maxSize: p.value.details.max
				}, {
					default: P(() => [Rt(t.$slots, "default", {}, void 0, !0)]),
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
			t.$slots.list ? Y("", !0) : Rt(t.$slots, "default", {}, void 0, !0, 2)
		], 2));
	}
}), [["__scopeId", "data-v-5de09463"]]), Q = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Ha = {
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
}, Ua = ["aria-hidden", "aria-label"], Wa = [
	"fill",
	"width",
	"height"
], Ga = { key: 0 };
function Ka(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Ga, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M13,9H18.5L13,3.5V9M6,2H14L20,8V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V4C4,2.89 4.89,2 6,2M15,18V16H6V18H15M18,14V12H6V14H18Z" }, null, -1)], 8, Wa))], 16, Ua);
}
var qa = /*#__PURE__*/ Q(Ha, [["render", Ka]]), Ja = {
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
}, Ya = ["aria-hidden", "aria-label"], Xa = [
	"fill",
	"width",
	"height"
], Za = { key: 0 };
function Qa(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Za, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M6,2A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2H6M6,4H13V9H18V20H6V4M8,12V14H16V12H8M8,16V18H13V16H8Z" }, null, -1)], 8, Xa))], 16, Ya);
}
var $a = /*#__PURE__*/ Q(Ja, [["render", Qa]]), eo = {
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
}, to = ["aria-hidden", "aria-label"], no = [
	"fill",
	"width",
	"height"
], ro = { key: 0 };
function io(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", ro, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z" }, null, -1)], 8, no))], 16, to);
}
var ao = /*#__PURE__*/ Q(eo, [["render", io]]), oo = {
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
}, so = ["aria-hidden", "aria-label"], co = [
	"fill",
	"width",
	"height"
], lo = { key: 0 };
function uo(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", lo, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M2,10.96C1.5,10.68 1.35,10.07 1.63,9.59L3.13,7C3.24,6.8 3.41,6.66 3.6,6.58L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.66,6.72 20.82,6.88 20.91,7.08L22.36,9.6C22.64,10.08 22.47,10.69 22,10.96L21,11.54V16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V10.96C2.7,11.13 2.32,11.14 2,10.96M12,4.15V4.15L12,10.85V10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V12.69L14,15.59C13.67,15.77 13.3,15.76 13,15.6V19.29L19,15.91M13.85,13.36L20.13,9.73L19.55,8.72L13.27,12.35L13.85,13.36Z" }, null, -1)], 8, co))], 16, so);
}
var fo = /*#__PURE__*/ Q(oo, [["render", uo]]), po = {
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
}, mo = ["aria-hidden", "aria-label"], ho = [
	"fill",
	"width",
	"height"
], go = { key: 0 };
function _o(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", go, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M14,17H7V15H14M17,13H7V11H17M17,9H7V7H17M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, ho))], 16, mo);
}
var vo = /*#__PURE__*/ Q(po, [["render", _o]]), yo = {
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
}, bo = ["aria-hidden", "aria-label"], xo = [
	"fill",
	"width",
	"height"
], So = { key: 0 };
function Co(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", So, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,8H4A2,2 0 0,0 2,10V14A2,2 0 0,0 4,16H5V20A1,1 0 0,0 6,21H8A1,1 0 0,0 9,20V16H12L17,20V4L12,8M15,15.6L13,14H4V10H13L15,8.4V15.6M21.5,12C21.5,13.71 20.54,15.26 19,16V8C20.53,8.75 21.5,10.3 21.5,12Z" }, null, -1)], 8, xo))], 16, bo);
}
var wo = /*#__PURE__*/ Q(yo, [["render", Co]]), To = {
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
}, Eo = ["aria-hidden", "aria-label"], Do = [
	"fill",
	"width",
	"height"
], Oo = { key: 0 };
function ko(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Oo, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z" }, null, -1)], 8, Do))], 16, Eo);
}
var Ao = /*#__PURE__*/ Q(To, [["render", ko]]), jo = {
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
}, Mo = ["aria-hidden", "aria-label"], No = [
	"fill",
	"width",
	"height"
], Po = { key: 0 };
function Fo(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Po, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M23.5 17L18.5 22L15 18.5L16.5 17L18.5 19L22 15.5L23.5 17M13.09 20H6V4H13V9H18V13.09C18.33 13.04 18.66 13 19 13S19.67 13.04 20 13.09V8L14 2H6C4.89 2 4 2.9 4 4V20C4 21.11 4.89 22 6 22H13.81C13.46 21.39 13.21 20.72 13.09 20Z" }, null, -1)], 8, No))], 16, Mo);
}
var Io = /*#__PURE__*/ Q(jo, [["render", Fo]]), Lo = {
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
}, Ro = ["aria-hidden", "aria-label"], zo = [
	"fill",
	"width",
	"height"
], Bo = { key: 0 };
function Vo(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Bo, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" }, null, -1)], 8, zo))], 16, Ro);
}
var Ho = /*#__PURE__*/ Q(Lo, [["render", Vo]]), Uo = {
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
}, Wo = ["aria-hidden", "aria-label"], Go = [
	"fill",
	"width",
	"height"
], Ko = { key: 0 };
function qo(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Ko, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,5A3,3 0 0,1 15,8A3,3 0 0,1 12,11A3,3 0 0,1 9,8A3,3 0 0,1 12,5M17.13,17C15.92,18.85 14.11,20.24 12,20.92C9.89,20.24 8.08,18.85 6.87,17C6.53,16.5 6.24,16 6,15.47C6,13.82 8.71,12.47 12,12.47C15.29,12.47 18,13.79 18,15.47C17.76,16 17.47,16.5 17.13,17Z" }, null, -1)], 8, Go))], 16, Wo);
}
var Jo = /*#__PURE__*/ Q(Uo, [["render", qo]]), Yo = {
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
}, Xo = ["aria-hidden", "aria-label"], Zo = [
	"fill",
	"width",
	"height"
], Qo = { key: 0 };
function $o(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Qo, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3" }, null, -1)], 8, Zo))], 16, Xo);
}
var es = /*#__PURE__*/ Q(Yo, [["render", $o]]), ts = {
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
}, ns = ["aria-hidden", "aria-label"], rs = [
	"fill",
	"width",
	"height"
], is = { key: 0 };
function as(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", is, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z" }, null, -1)], 8, rs))], 16, ns);
}
var os = /*#__PURE__*/ Q(ts, [["render", as]]), ss = {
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
}, cs = ["aria-hidden", "aria-label"], ls = [
	"fill",
	"width",
	"height"
], us = { key: 0 };
function ds(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", us, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M2,15V12H5V10L9,13.5L5,17V15H2M22,8.7V10H10V8.7L16,5L22,8.7M10,17H22V19H10V17M15,11H17V16H15V11M11,11H13V16H11V11M19,11H21V16H19V11Z" }, null, -1)], 8, ls))], 16, cs);
}
var fs = /*#__PURE__*/ Q(ss, [["render", ds]]), ps = {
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
}, ms = ["aria-hidden", "aria-label"], hs = [
	"fill",
	"width",
	"height"
], gs = { key: 0 };
function _s(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", gs, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M4,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M4,6V18H11V6H4M20,18V6H18.76C19,6.54 18.95,7.07 18.95,7.13C18.88,7.8 18.41,8.5 18.24,8.75L15.91,11.3L19.23,11.28L19.24,12.5L14.04,12.47L14,11.47C14,11.47 17.05,8.24 17.2,7.95C17.34,7.67 17.91,6 16.5,6C15.27,6.05 15.41,7.3 15.41,7.3L13.87,7.31C13.87,7.31 13.88,6.65 14.25,6H13V18H15.58L15.57,17.14L16.54,17.13C16.54,17.13 17.45,16.97 17.46,16.08C17.5,15.08 16.65,15.08 16.5,15.08C16.37,15.08 15.43,15.13 15.43,15.95H13.91C13.91,15.95 13.95,13.89 16.5,13.89C19.1,13.89 18.96,15.91 18.96,15.91C18.96,15.91 19,17.16 17.85,17.63L18.37,18H20M8.92,16H7.42V10.2L5.62,10.76V9.53L8.76,8.41H8.92V16Z" }, null, -1)], 8, hs))], 16, ms);
}
var vs = /*#__PURE__*/ Q(ps, [["render", _s]]), ys = {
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
}, bs = ["aria-hidden", "aria-label"], xs = [
	"fill",
	"width",
	"height"
], Ss = { key: 0 };
function Cs(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Ss, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, xs))], 16, bs);
}
var ws = /*#__PURE__*/ Q(ys, [["render", Cs]]), Ts = {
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
}, Es = ["aria-hidden", "aria-label"], Ds = [
	"fill",
	"width",
	"height"
], Os = { key: 0 };
function ks(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Os, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6H12L10,4Z" }, null, -1)], 8, Ds))], 16, Es);
}
var As = /*#__PURE__*/ Q(Ts, [["render", ks]]), js = {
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
}, Ms = ["aria-hidden", "aria-label"], Ns = [
	"fill",
	"width",
	"height"
], Ps = { key: 0 };
function Fs(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Ps, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z" }, null, -1)], 8, Ns))], 16, Ms);
}
var Is = /*#__PURE__*/ Q(js, [["render", Fs]]), Ls = {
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
}, Rs = ["aria-hidden", "aria-label"], zs = [
	"fill",
	"width",
	"height"
], Bs = { key: 0 };
function Vs(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Bs, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" }, null, -1)], 8, zs))], 16, Rs);
}
var Hs = /*#__PURE__*/ Q(Ls, [["render", Vs]]), Us = {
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
}, Ws = ["aria-hidden", "aria-label"], Gs = [
	"fill",
	"width",
	"height"
], Ks = { key: 0 };
function qs(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Ks, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12.87,15.07L10.33,12.56L10.36,12.53C12.1,10.59 13.34,8.36 14.07,6H17V4H10V2H8V4H1V6H12.17C11.5,7.92 10.44,9.75 9,11.35C8.07,10.32 7.3,9.19 6.69,8H4.69C5.42,9.63 6.42,11.17 7.67,12.56L2.58,17.58L4,19L9,14L12.11,17.11L12.87,15.07M18.5,10H16.5L12,22H14L15.12,19H19.87L21,22H23L18.5,10M15.88,17L17.5,12.67L19.12,17H15.88Z" }, null, -1)], 8, Gs))], 16, Ws);
}
var Js = /*#__PURE__*/ Q(Us, [["render", qs]]);
// src/api/client.ts
function Ys(e) {
	return Gt(`/apps/rechnungswerk/api/v1${e}`);
}
function Xs(e) {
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
async function Zs(e) {
	try {
		let { data: t } = await Pt.get(Ys(e));
		return t;
	} catch (e) {
		throw Xs(e);
	}
}
async function Qs(e, t) {
	try {
		let { data: n } = await Pt.post(Ys(e), t);
		return n;
	} catch (e) {
		throw Xs(e);
	}
}
async function $s(e, t) {
	try {
		let { data: n } = await Pt.patch(Ys(e), t);
		return n;
	} catch (e) {
		throw Xs(e);
	}
}
async function ec(e, t) {
	try {
		let { data: n } = await Pt.put(Ys(e), t);
		return n;
	} catch (e) {
		throw Xs(e);
	}
}
async function tc(e) {
	try {
		let { data: t } = await Pt.delete(Ys(e));
		return t;
	} catch (e) {
		throw Xs(e);
	}
}
async function nc(e, t, n) {
	try {
		let r = new FormData();
		r.append("file", t);
		let { data: i } = await Pt.post(Ys(e), r, { onUploadProgress: (e) => {
			n !== void 0 && e.total !== void 0 && e.total > 0 && n(Math.round(e.loaded / e.total * 100));
		} });
		return i;
	} catch (e) {
		throw Xs(e);
	}
}
// src/api/whatsnew.ts
var rc = () => Zs("/whatsnew"), ic = () => Zs("/whatsnew/all"), ac = () => Qs("/whatsnew/seen", {});
// src/utils/modalEsc.ts
function oc(e, t) {
	e.target?.closest?.(".v-select.vs--open") || t();
}
// src/werkplusLinks.ts
function sc() {
	return Lt("rechnungswerk", "werkplusLinks", {
		buy: "",
		features: "",
		trial: ""
	});
}
// src/components/WhatsNewDialog.vue?vue&type=script&setup=true&lang.ts
var cc = { class: "whatsnew" }, lc = {
	key: 0,
	class: "whatsnew__empty"
}, uc = { class: "whatsnew__version" }, dc = { class: "whatsnew__icon" }, fc = { class: "whatsnew__body" }, pc = { class: "whatsnew__entry-title" }, mc = {
	key: 0,
	class: "whatsnew__badge"
}, hc = { class: "whatsnew__entry-text" }, gc = {
	key: 0,
	class: "whatsnew__where"
}, _c = { key: 0 }, vc = ["href"], yc = { class: "actions" }, bc = "whatsnew-title", xc = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "WhatsNewDialog",
	setup(e, { expose: t }) {
		let r = sc(), i = {
			"account-group": ao,
			"chart-bar": Ao,
			cog: Ho,
			counter: vs,
			email: ws,
			"file-document": qa,
			folder: As,
			magnify: Is,
			star: Hs,
			translate: Js
		}, a = E(!1), o = E([]), s = E(!1), c = A("rechnungswerk", "Was ist neu in RechnungsWerk");
		function l(e) {
			return i[e] ?? Hs;
		}
		Ht(async () => {
			try {
				let e = await rc();
				e.entries.length > 0 && (o.value = [{
					version: e.version,
					entries: e.entries
				}], s.value = !1, a.value = !0);
			} catch {}
		});
		async function d() {
			try {
				let e = await ic();
				if (a.value && !s.value) return;
				o.value = e.versions, s.value = !0, a.value = !0;
			} catch {}
		}
		async function f() {
			if (a.value = !1, !s.value) try {
				await ac();
			} catch {}
		}
		return t({ openArchive: d }), (e, t) => a.value ? (X(), z(W(Vt), {
			key: 0,
			labelId: bc,
			onKeydown: t[0] ||= D((e) => W(oc)(e, f), ["esc"]),
			onClose: f
		}, {
			default: P(() => [n("div", cc, [
				n("h2", { id: bc }, K(W(c)), 1),
				s.value && o.value.length === 0 ? (X(), U("p", lc, K(W(A)("rechnungswerk", "Noch keine Neuerungen.")), 1)) : Y("", !0),
				(X(!0), U(I, null, u(o.value, (e) => (X(), U("div", {
					key: e.version,
					class: "whatsnew__group"
				}, [n("p", uc, K(W(A)("rechnungswerk", "Version {version}", { version: e.version })), 1), (X(!0), U(I, null, u(e.entries, (t, i) => (X(), U("div", {
					key: e.version + "-" + i,
					class: "whatsnew__entry"
				}, [n("div", dc, [(X(), z(p(l(t.icon)), { size: 22 }))]), n("div", fc, [
					n("h3", pc, [H(K(t.title) + " ", 1), t.plus ? (X(), U("span", mc, "WerkPlus")) : Y("", !0)]),
					n("p", hc, K(t.text), 1),
					t.where ? (X(), U("p", gc, [
						H(K(W(A)("rechnungswerk", "Zu finden unter")) + " ", 1),
						n("b", null, K(t.where), 1),
						t.adminOnly ? (X(), U("span", _c, K(" " + W(A)("rechnungswerk", "(nur für Administratoren)")), 1)) : Y("", !0)
					])) : Y("", !0),
					t.plus ? (X(), U("a", {
						key: 1,
						class: "whatsnew__link",
						href: W(r).features,
						target: "_blank",
						rel: "noreferrer noopener"
					}, K(W(A)("rechnungswerk", "Mehr zu WerkPlus")), 9, vc)) : Y("", !0)
				])]))), 128))]))), 128)),
				n("div", yc, [R(W(V), {
					variant: "primary",
					onClick: f
				}, {
					default: P(() => [H(K(s.value ? W(A)("rechnungswerk", "Schließen") : W(A)("rechnungswerk", "Alles klar")), 1)]),
					_: 1
				})])
			])]),
			_: 1
		})) : Y("", !0);
	}
}), [["__scopeId", "data-v-20e2cd4c"]]), Sc = () => Zs("/permission-info"), Cc = () => Zs("/permissions"), wc = (e) => ec("/permissions", e), Tc = (e) => Zs(`/principals/search?query=${encodeURIComponent(e)}`), Ec = wn("permissions", () => {
	let e = E(null), t = E(!1);
	async function n() {
		try {
			e.value = await Sc();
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
function Dc() {
	return Lt("rechnungswerk", "sepaEnabled", !1) === !0;
}
function Oc() {
	return Lt("rechnungswerk", "sepaOpenBatches", !1) === !0;
}
// src/App.vue
var kc = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "App",
	setup(e) {
		let t = Ec(), n = M(() => t.info?.hasAccess ?? !1), r = Dc(), i = M(() => t.info?.isAdmin ?? !1), a = E(null);
		function o(e) {
			e?.preventDefault(), a.value?.openArchive();
		}
		return Ht(() => {
			t.fetch();
		}), (e, s) => {
			let c = ye("router-view");
			return X(), z(W(Ai), { appName: "rechnungswerk" }, {
				default: P(() => [W(t).loaded ? n.value ? (X(), U(I, { key: 2 }, [
					R(W(zi), null, {
						footer: P(() => [
							R(W(Da), {
								name: W(A)("rechnungswerk", "Protokoll"),
								to: { name: "audit" }
							}, {
								icon: P(() => [R(es, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(W(Da), {
								name: W(A)("rechnungswerk", "Neuerungen"),
								onClick: o
							}, {
								icon: P(() => [R(wo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(W(Da), {
								name: W(A)("rechnungswerk", "Einstellungen"),
								to: { name: "my-contact" }
							}, {
								icon: P(() => [R(Ho, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							i.value ? (X(), z(W(Da), {
								key: 0,
								name: W(A)("rechnungswerk", "Verwaltung"),
								to: { name: "settings" }
							}, {
								icon: P(() => [R(Jo, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : Y("", !0)
						]),
						default: P(() => [
							R(W(Da), {
								name: W(A)("rechnungswerk", "Rechnungen"),
								to: { name: "invoices" }
							}, {
								icon: P(() => [R(qa, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							W(r) || W(Oc)() ? (X(), z(W(Da), {
								key: 0,
								name: W(A)("rechnungswerk", "Lastschriften"),
								to: { name: "sepa-batches" }
							}, {
								icon: P(() => [R(fs, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : Y("", !0),
							R(W(Da), {
								name: W(A)("rechnungswerk", "Angebote"),
								to: { name: "quotes" }
							}, {
								icon: P(() => [R($a, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(W(Da), {
								name: W(A)("rechnungswerk", "Kunden"),
								to: { name: "customers" }
							}, {
								icon: P(() => [R(ao, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(W(Da), {
								name: W(A)("rechnungswerk", "Produkte"),
								to: { name: "products" }
							}, {
								icon: P(() => [R(fo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(W(Da), {
								name: W(A)("rechnungswerk", "Textbausteine"),
								to: { name: "text-snippets" }
							}, {
								icon: P(() => [R(vo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(W(Da), {
								name: W(A)("rechnungswerk", "Auswertung"),
								to: { name: "reports" }
							}, {
								icon: P(() => [R(Ao, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(W(Da), {
								name: W(A)("rechnungswerk", "E-Rechnung prüfen"),
								to: { name: "einvoice-check" }
							}, {
								icon: P(() => [R(Io, { size: 20 })]),
								_: 1
							}, 8, ["name"])
						]),
						_: 1
					}),
					R(W(Va), null, {
						default: P(() => [R(c)]),
						_: 1
					}),
					R(xc, {
						ref_key: "whatsNew",
						ref: a
					}, null, 512)
				], 64)) : (X(), z(W(Va), { key: 1 }, {
					default: P(() => [R(W(ge), {
						name: W(A)("rechnungswerk", "Kein Zugriff"),
						description: W(A)("rechnungswerk", "Du bist für RechnungsWerk nicht freigeschaltet. Wende dich an einen Administrator.")
					}, {
						icon: P(() => [R(os, { size: 20 })]),
						_: 1
					}, 8, ["name", "description"])]),
					_: 1
				})) : (X(), z(W(Va), { key: 0 }, {
					default: P(() => [R(W(f), {
						class: "rw-app-loading",
						size: 44
					})]),
					_: 1
				}))]),
				_: 1
			});
		};
	}
}), [["__scopeId", "data-v-1e0b6ba8"]]);
// node_modules/@nextcloud/vue/dist/functions/dialog/index.mjs
function Ac(e, t = {}, n = {}) {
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
var jc = ["role"], Mc = { class: "notecard__content" }, Nc = {
	key: 0,
	class: "notecard__heading"
}, Pc = { class: "notecard__text" }, Fc = {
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
		let t = e, r = j(), i = M(() => t.showAlert || t.type === "error"), a = M(() => {
			switch (t.type) {
				case "error": return ee;
				case "success": return O;
				case "info": return Ae;
				case "neutral": return Fe;
				default: return we;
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
			Rt(t.$slots, "icon", {}, () => [R(W(Je), {
				path: a.value,
				class: J(["notecard__icon", { "notecard__icon--heading": e.heading }]),
				inline: ""
			}, null, 8, ["path", "class"])], !0),
			n("div", Mc, [e.heading ? (X(), U("p", Nc, K(e.heading), 1)) : Y("", !0), Rt(t.$slots, "default", {}, () => [n("p", Pc, K(e.text), 1)], !0)]),
			r.actions ? (X(), U("div", Fc, [Rt(t.$slots, "actions", {}, void 0, !0)])) : Y("", !0)
		], 10, jc));
	}
}), [["__scopeId", "data-v-c0e644a0"]]), Ic = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-move\" viewBox=\"0 0 24 24\"><path d=\"M14,18V15H10V11H14V8L19,13M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z\" /></svg>", Lc = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-multiple\" viewBox=\"0 0 24 24\"><path d=\"M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z\" /></svg>", Rc = class extends Error {}, zc = class {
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
		let { default: e } = await import("./FilePicker-qWi4RBGN-CDnS2uBF.chunk.mjs"), t = await Ac(e, {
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
		if (!Array.isArray(t) || t.length === 0) throw new Rc("FilePicker: No nodes selected");
		return t;
	}
	async pick() {
		let e = await this.pickNodes();
		return this.multiSelect ? e.map((e) => e.path) : e[0]?.path ?? "/";
	}
}, Bc = class {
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
			let r = [], i = t[0]?.displayname || Et(n);
			if (e === 1) {
				let e = Re("Choose");
				t.length === 1 ? e = Re("Choose {file}", { file: i }) : this.multiSelect && (e = yt("Choose %n file", "Choose %n files", t.length)), r.push({
					callback: () => {},
					label: e,
					variant: "primary"
				});
			}
			return (e === 4 || e === 3) && r.push({
				callback: () => {},
				label: i ? Re("Copy to {target}", { target: i }) : Re("Copy"),
				icon: Lc,
				variant: e === 3 ? "primary" : "secondary"
			}), (e === 4 || e === 2) && r.push({
				callback: () => {},
				label: i ? Re("Move to {target}", { target: i }) : Re("Move"),
				icon: Ic,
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
		return new zc(this.title, this.multiSelect, this.mimeTypeFilter, this.directoriesAllowed, this.noMenu, this.buttons, this.path, this.filter, this.canPick, this.container, this.disabledNavigation);
	}
};
function Vc(e) {
	return new Bc(e);
}
// node_modules/vue-material-design-icons/InformationOutline.vue
var Hc = {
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
}, Uc = ["aria-hidden", "aria-label"], Wc = [
	"fill",
	"width",
	"height"
], Gc = { key: 0 };
function Kc(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Gc, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z" }, null, -1)], 8, Wc))], 16, Uc);
}
var qc = /*#__PURE__*/ Q(Hc, [["render", Kc]]), Jc = { class: "info-icon-wrapper" }, Yc = {
	class: "info-popup",
	tabindex: "0"
}, Xc = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "InfoIcon",
	setup(e) {
		return (e, t) => (X(), U("span", Jc, [R(W(ct), {
			popupRole: "tooltip",
			noFocusTrap: ""
		}, {
			trigger: P(() => [R(qc, {
				class: "info-icon",
				size: 14,
				tabindex: "0"
			})]),
			default: P(() => [n("div", Yc, [Rt(e.$slots, "default", {}, void 0, !0)])]),
			_: 3
		})]));
	}
}), [["__scopeId", "data-v-6c57a620"]]), Zc = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "DebitStatusChip",
	props: {
		status: {},
		paid: { type: Boolean },
		cancelled: { type: Boolean }
	},
	setup(e) {
		let t = e, n = M(() => t.status === "scheduled" ? A("rechnungswerk", "Lastschrift eingeplant") : t.status === "submitted" ? A("rechnungswerk", "Lastschrift eingereicht") : A("rechnungswerk", "Rücklastschrift"));
		return (t, r) => e.status && !e.cancelled ? (X(), U("span", {
			key: 0,
			class: J([
				"rw-pill",
				"rw-debit-chip",
				e.status === "returned" && e.paid ? "rw-debit-chip--settled" : `rw-debit-chip--${e.status}`
			])
		}, K(n.value), 3)) : Y("", !0);
	}
}), [["__scopeId", "data-v-e26971ad"]]), Qc = {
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
}, $c = ["aria-hidden", "aria-label"], el = [
	"fill",
	"width",
	"height"
], tl = { key: 0 };
function nl(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", tl, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" }, null, -1)], 8, el))], 16, $c);
}
var rl = /*#__PURE__*/ Q(Qc, [["render", nl]]), il = {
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
}, al = ["aria-hidden", "aria-label"], ol = [
	"fill",
	"width",
	"height"
], sl = { key: 0 };
function cl(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", sl, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z" }, null, -1)], 8, ol))], 16, al);
}
var ll = /*#__PURE__*/ Q(il, [["render", cl]]), ul = {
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
}, dl = ["aria-hidden", "aria-label"], fl = [
	"fill",
	"width",
	"height"
], pl = { key: 0 };
function ml(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", pl, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z" }, null, -1)], 8, fl))], 16, dl);
}
var hl = /*#__PURE__*/ Q(ul, [["render", ml]]), gl = {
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
}, _l = ["aria-hidden", "aria-label"], vl = [
	"fill",
	"width",
	"height"
], yl = { key: 0 };
function bl(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", yl, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z" }, null, -1)], 8, vl))], 16, _l);
}
var xl = /*#__PURE__*/ Q(gl, [["render", bl]]), Sl = {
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
}, Cl = ["aria-hidden", "aria-label"], wl = [
	"fill",
	"width",
	"height"
], Tl = { key: 0 };
function El(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Tl, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z" }, null, -1)], 8, wl))], 16, Cl);
}
var Dl = /*#__PURE__*/ Q(Sl, [["render", El]]), Ol = {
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
}, kl = ["aria-hidden", "aria-label"], Al = [
	"fill",
	"width",
	"height"
], jl = { key: 0 };
function Ml(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", jl, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" }, null, -1)], 8, Al))], 16, kl);
}
var Nl = /*#__PURE__*/ Q(Ol, [["render", Ml]]), Pl = {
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
}, Fl = ["aria-hidden", "aria-label"], Il = [
	"fill",
	"width",
	"height"
], Ll = { key: 0 };
function Rl(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Ll, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z" }, null, -1)], 8, Il))], 16, Fl);
}
var zl = /*#__PURE__*/ Q(Pl, [["render", Rl]]), Bl = {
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
}, Vl = ["aria-hidden", "aria-label"], Hl = [
	"fill",
	"width",
	"height"
], Ul = { key: 0 };
function Wl(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Ul, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z" }, null, -1)], 8, Hl))], 16, Vl);
}
var Gl = /*#__PURE__*/ Q(Bl, [["render", Wl]]), Kl = {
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
}, ql = ["aria-hidden", "aria-label"], Jl = [
	"fill",
	"width",
	"height"
], Yl = { key: 0 };
function Xl(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Yl, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z" }, null, -1)], 8, Jl))], 16, ql);
}
var Zl = /*#__PURE__*/ Q(Kl, [["render", Xl]]), Ql = {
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
}, $l = ["aria-hidden", "aria-label"], eu = [
	"fill",
	"width",
	"height"
], tu = { key: 0 };
function nu(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", tu, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,5V19H5V5H19Z" }, null, -1)], 8, eu))], 16, $l);
}
var ru = /*#__PURE__*/ Q(Ql, [["render", nu]]), iu = {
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
}, au = ["aria-hidden", "aria-label"], ou = [
	"fill",
	"width",
	"height"
], su = { key: 0 };
function cu(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", su, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M10,17L5,12L6.41,10.58L10,14.17L17.59,6.58L19,8M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, ou))], 16, au);
}
var lu = /*#__PURE__*/ Q(iu, [["render", cu]]), uu = {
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
}, du = ["aria-hidden", "aria-label"], fu = [
	"fill",
	"width",
	"height"
], pu = { key: 0 };
function mu(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", pu, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" }, null, -1)], 8, fu))], 16, du);
}
var hu = /*#__PURE__*/ Q(uu, [["render", mu]]), gu = {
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
}, _u = ["aria-hidden", "aria-label"], vu = [
	"fill",
	"width",
	"height"
], yu = { key: 0 };
function bu(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", yu, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" }, null, -1)], 8, vu))], 16, _u);
}
var xu = /*#__PURE__*/ Q(gu, [["render", bu]]), Su = () => Zs("/invoices"), Cu = (e) => Zs(`/invoices/${e}`), wu = (e) => Qs("/invoices", { data: e }), Tu = (e, t) => $s(`/invoices/${e}`, { data: t }), Eu = (e) => tc(`/invoices/${e}`), Du = (e) => Qs(`/invoices/${e}/commit`, {}), Ou = (e) => Qs(`/invoices/${e}/cancel`, {}), ku = (e) => Qs(`/invoices/${e}/duplicate`, {}), Au = (e, t) => Qs(`/invoices/${e}/pay`, t ? { date: t } : {}), ju = (e) => Qs(`/invoices/${e}/unpay`, {}), Mu = (e) => Ys(`/invoices/${e}/pdf`), Nu = (e) => Ys(`/invoices/${e}/preview`) + "?t=" + Date.now(), Pu = (e) => {
	let t = document.createElement("a");
	t.href = Mu(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, Fu = (e, t) => Qs(`/invoices/${e}/send`, t), Iu = (e) => Qs(`/invoices/${e}/datev`, {}), Lu = wn("invoice", () => {
	let e = E([]), t = E(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await Su();
		} finally {
			t.value = !1;
		}
	}
	let r = (e) => Cu(e);
	async function i(e) {
		let t = await wu(e);
		return await n(), t;
	}
	async function a(e, t) {
		let r = await Tu(e, t);
		return await n(), r;
	}
	async function o(t) {
		await Eu(t), e.value = e.value.filter((e) => e.id !== t);
	}
	async function s(e) {
		let t = await Du(e);
		return await n(), t;
	}
	async function c(e) {
		let t = await Ou(e);
		return await n(), t;
	}
	async function l(e) {
		let t = await ku(e);
		return await n(), t;
	}
	async function u(e, t) {
		let r = await Au(e, t);
		return await n(), r;
	}
	async function d(e) {
		let t = await ju(e);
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
}), Ru = [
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
], zu = {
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
}, Bu = [
	1900,
	700,
	0
], Vu = "Gem. § 19 UStG enthält der Rechnungsbetrag keine Umsatzsteuer.", Hu = {
	invoice: "Rechnung",
	quote: "Angebot"
}, Uu = {
	opening: "Anrede & Einleitung",
	closing: "Schlusstext"
}, Wu = {
	draft: "Entwurf",
	committed: "Festgeschrieben",
	cancelled: "Storniert"
}, Gu = {
	invoice: "Rechnung",
	cancellation: "Storno",
	quote: "Angebot"
}, Ku = {
	draft: "Entwurf",
	open: "Offen",
	expired: "Abgelaufen",
	accepted: "Angenommen",
	rejected: "Abgelehnt",
	converted: "Übernommen",
	superseded: "Revidiert"
}, qu = [
	"customerNumber",
	"contactPerson",
	"orderNumber",
	"referenceNumber",
	"buyerReference",
	"contractNumber",
	"projectReference",
	"supplierNumber"
], Ju = (e) => Qs("/smtp/test", e), Yu = () => Zs("/settings"), Xu = (e) => ec("/settings", { data: e }), Zu = (e) => ec("/settings/logo", { path: e }), Qu = () => tc("/settings/logo"), $u = (e) => `${Ys("/settings/logo")}?v=${e}`, ed = (e) => ec("/settings/archive-folder", { path: e }), td = () => tc("/settings/archive-folder"), nd = wn("settings", () => {
	let e = E(null), t = E(!1), n = E(!1), r = M(() => {
		let t = e.value?.taxRates;
		return Array.isArray(t) && t.length > 0 ? t : Bu.map((e) => ({
			rateBp: e,
			label: null
		}));
	});
	async function i() {
		t.value = !0;
		try {
			e.value = await Yu();
		} finally {
			t.value = !1;
		}
	}
	async function a(t) {
		n.value = !0;
		try {
			return e.value = await Xu(t), e.value;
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
function rd(e) {
	return e.includes(".") ? /^\d{1,3}(\.\d{3})+$/.test(e) : /^\d*$/.test(e);
}
function id(e, t, n) {
	if (e == null) return null;
	let r = String(e).replace(/[\s  ]+/g, "");
	if (r === "") return null;
	let i = !1;
	if (r.startsWith("-") ? (i = !0, r = r.slice(1)) : r.startsWith("+") && (r = r.slice(1)), r === "" || !/^[0-9.,]+$/.test(r)) return null;
	let a = r.indexOf(","), o, s;
	if (a >= 0) {
		if (r.includes(",", a + 1) || (o = r.slice(0, a), s = r.slice(a + 1), s.includes("."))) return null;
	} else o = r, s = "";
	if (!rd(o) || (o = o.split(".").join(""), o === "" && s === "") || (o === "" && (o = "0"), !/^\d+$/.test(o)) || s !== "" && !/^\d+$/.test(s) || s.length > t || (o = o.replace(/^0+/, ""), o === "" && (o = "0"), o.length > n)) return null;
	s = s.replace(/0+$/, "");
	let c = o + (s === "" ? "" : "." + s);
	return i && c !== "0" ? "-" + c : c;
}
function ad(e) {
	return e == null || String(e).trim() === "" ? "1" : id(e, 3, 9);
}
function od(e) {
	return e == null || String(e).trim() === "" ? "0" : id(e, 4, 9);
}
function sd(e) {
	if (e === null) return "";
	let [t, n] = e.split("."), r = t.startsWith("-") ? "-" : "";
	return r + (r ? t.slice(1) : t).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (n ? "," + n : "");
}
function cd(e) {
	if (e == null) return "";
	let t = String(e).trim();
	if (t === "") return "";
	if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(t)) return t;
	let n = t.startsWith("-");
	(n || t.startsWith("+")) && (t = t.slice(1));
	let [r, i = ""] = t.split("."), a = r.replace(/^0+/, "") || "0", o = i.replace(/0+$/, "");
	return sd((n && (a !== "0" || o !== "") ? "-" : "") + a + (o === "" ? "" : "." + o));
}
// src/utils/money.ts
function ld(e) {
	return e == null ? "" : sd((e / 1e4).toFixed(4).replace(/(\.\d\d)(\d*?)0+$/, "$1$2"));
}
function ud(e) {
	let t = od(e);
	return t === null ? 0 : Math.round(Number.parseFloat(t) * 1e4);
}
function dd(e) {
	let t = (e ?? 0) / 1e4;
	return new Intl.NumberFormat(void 0, {
		style: "currency",
		currency: "EUR",
		minimumFractionDigits: 2,
		maximumFractionDigits: 4
	}).format(t);
}
function fd(e) {
	let t = (e ?? 0) / 100;
	return new Intl.NumberFormat(void 0, {
		style: "currency",
		currency: "EUR"
	}).format(t);
}
function pd(e) {
	let t = e / 100;
	return `${Number.isInteger(t) ? t : t.toFixed(1).replace(".", ",")} %`;
}
function md(e) {
	let t = e.trim().replace(",", ".");
	return t === "" || !/^\d{1,2}(\.\d)?$/.test(t) ? null : Math.round(Number(t) * 100);
}
function hd(e) {
	let t = e / 100;
	return Number.isInteger(t) ? String(t) : t.toFixed(1).replace(".", ",");
}
// src/views/InvoicesView.vue?vue&type=script&setup=true&lang.ts
var gd = { class: "rw-view" }, _d = { class: "rw-view__head" }, vd = { key: 2 }, yd = { class: "rw-filterbar" }, bd = ["onClick"], xd = { class: "rw-chip__n" }, Sd = {
	key: 0,
	class: "rw-chip rw-chip--sum"
}, Cd = { class: "rw-table-wrap" }, wd = { class: "rw-table" }, Td = { class: "rw-th-info" }, Ed = { class: "rw-info-popup" }, Dd = { class: "rw-info-popup__hint" }, Od = { class: "rw-info-popup__group" }, kd = { class: "rw-legend__label" }, Ad = { class: "rw-legend__item" }, jd = { class: "rw-legend__item" }, Md = { class: "rw-legend__item" }, Nd = {
	key: 0,
	class: "rw-info-popup__group"
}, Pd = { class: "rw-legend__label" }, Fd = { class: "rw-legend__item" }, Id = { class: "rw-legend__item" }, Ld = { class: "rw-legend__item" }, Rd = { class: "rw-legend__item" }, zd = { class: "rw-legend__item" }, Bd = { class: "num" }, Vd = { class: "rw-col-paid" }, Hd = ["onClick"], Ud = { class: "rw-status-cell" }, Wd = { class: "rw-nowrap" }, Gd = {
	key: 0,
	class: "rw-pill"
}, Kd = { class: "num" }, qd = ["aria-label", "onKeyup"], Jd = ["title", "onClick"], Yd = { class: "rw-col-paid" }, Xd = [
	"aria-label",
	"title",
	"onClick"
], Zd = { class: "rw-col-actions" }, Qd = { class: "rw-actions" }, $d = 864e5, ef = /* @__PURE__ */ G({
	__name: "InvoicesView",
	setup(e) {
		let t = ei(), r = Lu(), i = nd(), a = E(""), o = M(() => !!i.settings?.imapHost), s = M(() => r.invoices.some((e) => !!e.datevStatus)), c = M(() => o.value || s.value), l = [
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
		], d = E("all"), f = (e) => e.paymentStatus === "unpaid" || e.paymentStatus === "overdue", m = M(() => {
			let e = {
				all: r.invoices.length,
				open: 0,
				overdue: 0,
				paid: 0
			};
			for (let t of r.invoices) f(t) && e.open++, t.paymentStatus === "overdue" && e.overdue++, t.paymentStatus === "paid" && e.paid++;
			return e;
		}), h = M(() => r.invoices.reduce((e, t) => e + (f(t) ? t.totalCents : 0), 0)), _ = M(() => {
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
			return n.setHours(0, 0, 0, 0), Math.round((t.getTime() - n.getTime()) / $d);
		}
		function b(e) {
			return e ? v(e).toLocaleDateString(void 0, {
				day: "numeric",
				month: "numeric"
			}) : "";
		}
		let x = (e) => e.paymentStatus === "overdue" ? "rw-amt-overdue" : e.paymentStatus === "paid" ? "rw-amt-paid" : "";
		function S(e) {
			if (e.paymentStatus === "paid") return e.paidAt ? A("rechnungswerk", "bezahlt am {date}", { date: b(e.paidAt) }) : A("rechnungswerk", "bezahlt");
			if (!e.dueDate) return "";
			let t = y(e.dueDate);
			if (e.paymentStatus === "overdue") {
				let e = -t;
				return e === 1 ? A("rechnungswerk", "1 Tag überfällig") : A("rechnungswerk", "{days} Tage überfällig", { days: String(e) });
			}
			return e.paymentStatus === "unpaid" ? t <= 0 ? A("rechnungswerk", "fällig heute") : t === 1 ? A("rechnungswerk", "fällig morgen ({date})", { date: b(e.dueDate) }) : A("rechnungswerk", "fällig in {days} Tagen ({date})", {
				days: String(t),
				date: b(e.dueDate)
			}) : "";
		}
		let C = (e) => e.paymentStatus === "paid" ? A("rechnungswerk", "Als unbezahlt markieren") : A("rechnungswerk", "Als bezahlt markieren");
		function ee(e) {
			return e.paymentStatus === "paid" ? e.paidAt ? A("rechnungswerk", "Bezahlt am {date} – klicken, um die Zahlung zurückzunehmen", { date: b(e.paidAt) }) : A("rechnungswerk", "Bezahlt – klicken, um die Zahlung zurückzunehmen") : A("rechnungswerk", "Als bezahlt markieren");
		}
		async function te(e) {
			a.value = "";
			try {
				e.paymentStatus === "paid" ? await r.markUnpaid(e.id) : await r.markPaid(e.id);
			} catch (e) {
				a.value = e.message ?? A("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden");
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
		function O() {
			w.value = null;
		}
		async function ie(e) {
			if (!ne.value) O();
			else {
				a.value = "";
				try {
					await r.markPaid(e.id, ne.value), w.value = null;
				} catch (e) {
					a.value = e.message ?? A("rechnungswerk", "Zahldatum konnte nicht geändert werden");
				}
			}
		}
		let ae = {
			draft: xl,
			committed: os,
			cancelled: Dl
		}, oe = {
			pending: zl,
			confirmed: Nl,
			unknown: Gl,
			failed: Dl,
			send_failed: Zl,
			sending: Gl
		}, se = (e) => ae[e] ?? qa, ce = (e) => e ? oe[e] ?? null : null, j = {
			pending: A("rechnungswerk", "An DATEV gesendet – Bestätigung ausstehend"),
			confirmed: A("rechnungswerk", "Von DATEV bestätigt (Beleg angenommen)"),
			unknown: A("rechnungswerk", "DATEV-Antwort prüfen"),
			failed: A("rechnungswerk", "Von DATEV abgelehnt"),
			send_failed: A("rechnungswerk", "Nicht an DATEV gesendet, im Editor nachsenden"),
			sending: A("rechnungswerk", "DATEV-Versand unklar, nach 20 Minuten im Editor erneut senden")
		}, le = (e) => j[e] ?? "", ue = (e) => A("rechnungswerk", Wu[e] ?? e), de = (e) => A("rechnungswerk", Gu[e] ?? e), fe = (e) => e.relatedNumber ? A("rechnungswerk", "{type} zu Rechnung {number}", {
			type: de(e.invoiceType),
			number: e.relatedNumber
		}) : de(e.invoiceType);
		function pe(e) {
			return e ? new Date(e).toLocaleDateString() : "—";
		}
		Ht(() => {
			r.fetchAll().catch((e) => {
				a.value = e.message ?? A("rechnungswerk", "Laden fehlgeschlagen");
			}), i.fetch().catch(() => {});
		});
		function me() {
			t.push({ name: "invoice-new" });
		}
		function he(e) {
			t.push({
				name: "invoice-detail",
				params: { id: String(e) }
			});
		}
		function N(e) {
			Pu(e);
		}
		async function _e(e) {
			a.value = "";
			try {
				let n = await r.duplicate(e);
				n.warnings?.includes("DIRECT_DEBIT_RESET_TO_TRANSFER") && Ze(A("rechnungswerk", "Die Kopie wird per Überweisung bezahlt: Das Mandat der Vorlage ist nicht mehr verwendbar.")), t.push({
					name: "invoice-detail",
					params: { id: String(n.id) }
				});
			} catch (e) {
				a.value = e.message ?? A("rechnungswerk", "Duplizieren fehlgeschlagen");
			}
		}
		return (e, t) => {
			let i = g("tooltip");
			return X(), U("div", gd, [
				n("div", _d, [n("h2", null, K(W(A)("rechnungswerk", "Rechnungen")), 1), R(W(V), {
					variant: "primary",
					onClick: me
				}, {
					icon: P(() => [R(rl, { size: 20 })]),
					default: P(() => [H(" " + K(W(A)("rechnungswerk", "Neue Rechnung")), 1)]),
					_: 1
				})]),
				a.value ? (X(), z(W($), {
					key: 0,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : Y("", !0),
				!W(r).loading && W(r).invoices.length === 0 ? (X(), z(W(ge), {
					key: 1,
					name: W(A)("rechnungswerk", "Noch keine Rechnungen"),
					description: W(A)("rechnungswerk", "Lege deine erste Rechnung an.")
				}, {
					icon: P(() => [R(qa, { size: 20 })]),
					_: 1
				}, 8, ["name", "description"])) : W(r).invoices.length > 0 ? (X(), U("div", vd, [n("div", yd, [(X(), U(I, null, u(l, (e) => n("button", {
					key: e.key,
					class: J(["rw-chip", {
						"rw-chip--active": d.value === e.key,
						"rw-chip--overdue": e.key === "overdue"
					}]),
					onClick: (t) => d.value = e.key
				}, [H(K(W(A)("rechnungswerk", e.label)) + " ", 1), n("span", xd, K(m.value[e.key]), 1)], 10, bd)), 64)), h.value > 0 ? (X(), U("span", Sd, [H(K(W(A)("rechnungswerk", "Offen gesamt:")) + " ", 1), n("strong", null, K(W(fd)(h.value)), 1)])) : Y("", !0)]), n("div", Cd, [n("table", wd, [n("thead", null, [n("tr", null, [
					n("th", null, [n("span", Td, [H(K(W(A)("rechnungswerk", "Status")) + " ", 1), R(Xc, null, {
						default: P(() => [n("div", Ed, [
							n("p", Dd, K(W(A)("rechnungswerk", "Pro Zeile: links der Rechnungsstatus, rechts (falls vorhanden) der DATEV-Status.")), 1),
							n("div", Od, [
								n("span", kd, K(W(A)("rechnungswerk", "Rechnung")), 1),
								n("span", Ad, [R(os, {
									size: 16,
									class: "rw-sicon rw-sicon--committed"
								}), H(" " + K(W(A)("rechnungswerk", "Festgeschrieben")), 1)]),
								n("span", jd, [R(xl, {
									size: 16,
									class: "rw-sicon rw-sicon--draft"
								}), H(" " + K(W(A)("rechnungswerk", "Entwurf")), 1)]),
								n("span", Md, [R(Dl, {
									size: 16,
									class: "rw-sicon rw-sicon--cancelled"
								}), H(" " + K(W(A)("rechnungswerk", "Storniert")), 1)])
							]),
							c.value ? (X(), U("div", Nd, [
								n("span", Pd, K(W(A)("rechnungswerk", "DATEV-Übergabe")), 1),
								n("span", Fd, [R(Nl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-confirmed"
								}), H(" " + K(W(A)("rechnungswerk", "bestätigt")), 1)]),
								n("span", Id, [R(zl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-pending"
								}), H(" " + K(W(A)("rechnungswerk", "gesendet")), 1)]),
								n("span", Ld, [R(Gl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-unknown"
								}), H(" " + K(W(A)("rechnungswerk", "Antwort prüfen")), 1)]),
								n("span", Rd, [R(Zl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-send_failed"
								}), H(" " + K(W(A)("rechnungswerk", "nicht gesendet")), 1)]),
								n("span", zd, [R(Gl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-sending"
								}), H(" " + K(W(A)("rechnungswerk", "Versand unklar")), 1)])
							])) : Y("", !0)
						])]),
						_: 1
					})])]),
					n("th", null, K(W(A)("rechnungswerk", "Nummer")), 1),
					n("th", null, K(W(A)("rechnungswerk", "Empfänger")), 1),
					n("th", null, K(W(A)("rechnungswerk", "Datum")), 1),
					n("th", Bd, K(W(A)("rechnungswerk", "Brutto")), 1),
					n("th", Vd, K(W(A)("rechnungswerk", "Bezahlt")), 1),
					t[2] ||= n("th", { class: "rw-col-actions" }, null, -1)
				])]), n("tbody", null, [(X(!0), U(I, null, u(_.value, (e) => (X(), U("tr", {
					key: e.id,
					class: J(["rw-row-clickable", { "rw-row--overdue": e.paymentStatus === "overdue" }]),
					onClick: (t) => he(e.id)
				}, [
					n("td", null, [n("span", Ud, [(X(), z(p(se(e.status)), {
						size: 20,
						class: J(["rw-sicon", `rw-sicon--${e.status}`]),
						title: ue(e.status)
					}, null, 8, ["class", "title"])), c.value && e.datevStatus && ce(e.datevStatus) ? (X(), z(p(ce(e.datevStatus)), {
						key: 0,
						size: 18,
						class: J(["rw-sicon", `rw-sicon--datev-${e.datevStatus}`]),
						title: le(e.datevStatus)
					}, null, 8, ["class", "title"])) : Y("", !0)])]),
					n("td", Wd, [
						H(K(e.number ?? W(A)("rechnungswerk", "(Entwurf)")) + " ", 1),
						e.invoiceType === "invoice" ? Y("", !0) : Z((X(), U("span", Gd, [H(K(de(e.invoiceType)), 1)])), [[i, fe(e)]]),
						R(Zc, {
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
					n("td", null, K(pe(e.issueDate ?? e.createdAt)), 1),
					n("td", Kd, [n("span", { class: J(x(e)) }, K(W(fd)(e.totalCents)), 3), w.value === e.id ? (X(), U("div", {
						key: 0,
						class: "rw-paid-edit",
						onClick: t[1] ||= Pe(() => {}, ["stop"])
					}, [
						Z(n("input", {
							"onUpdate:modelValue": t[0] ||= (e) => ne.value = e,
							type: "date",
							class: "rw-input rw-paid-input",
							"aria-label": W(A)("rechnungswerk", "Zahldatum"),
							onKeyup: [D((t) => ie(e), ["enter"]), D(O, ["esc"])]
						}, null, 40, qd), [[k, ne.value]]),
						R(W(V), {
							variant: "primary",
							"aria-label": W(A)("rechnungswerk", "Zahldatum speichern"),
							title: W(A)("rechnungswerk", "Zahldatum speichern"),
							onClick: Pe((t) => ie(e), ["stop"])
						}, {
							icon: P(() => [R(hu, { size: 18 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						]),
						R(W(V), {
							variant: "tertiary",
							"aria-label": W(A)("rechnungswerk", "Abbrechen"),
							title: W(A)("rechnungswerk", "Abbrechen"),
							onClick: Pe(O, ["stop"])
						}, {
							icon: P(() => [R(xu, { size: 18 })]),
							_: 1
						}, 8, ["aria-label", "title"])
					])) : e.paymentStatus === "paid" ? (X(), U("button", {
						key: 1,
						type: "button",
						class: "rw-subline rw-subline--editable",
						title: W(A)("rechnungswerk", "Zahldatum ändern"),
						onClick: Pe((t) => re(e), ["stop"])
					}, K(S(e)), 9, Jd)) : S(e) ? (X(), U("div", {
						key: 2,
						class: J(["rw-subline", { "rw-subline--overdue": e.paymentStatus === "overdue" }])
					}, K(S(e)), 3)) : Y("", !0)]),
					n("td", Yd, [e.paymentStatus ? (X(), U("button", {
						key: 0,
						class: J(["rw-paybox", e.paymentStatus === "paid" ? "rw-paybox--paid" : "rw-paybox--open"]),
						"aria-label": C(e),
						title: ee(e),
						onClick: Pe((t) => te(e), ["stop"])
					}, [(X(), z(p(e.paymentStatus === "paid" ? lu : ru), { size: 22 }))], 10, Xd)) : Y("", !0)]),
					n("td", Zd, [n("div", Qd, [e.invoiceType === "cancellation" ? Y("", !0) : (X(), z(W(V), {
						key: 0,
						variant: "tertiary",
						"aria-label": W(A)("rechnungswerk", "Duplizieren"),
						title: W(A)("rechnungswerk", "Als Vorlage für neue Rechnung duplizieren"),
						onClick: Pe((t) => _e(e.id), ["stop"])
					}, {
						icon: P(() => [R(hl, { size: 20 })]),
						_: 1
					}, 8, [
						"aria-label",
						"title",
						"onClick"
					])), e.status === "draft" ? Y("", !0) : (X(), z(W(V), {
						key: 1,
						variant: "tertiary",
						"aria-label": W(A)("rechnungswerk", "PDF herunterladen"),
						title: W(A)("rechnungswerk", "PDF herunterladen"),
						onClick: Pe((t) => N(e.id), ["stop"])
					}, {
						icon: P(() => [R(ll, { size: 20 })]),
						_: 1
					}, 8, [
						"aria-label",
						"title",
						"onClick"
					]))])])
				], 10, Hd))), 128))])])])])) : Y("", !0)
			]);
		};
	}
}), tf = {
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
}, nf = ["aria-hidden", "aria-label"], rf = [
	"fill",
	"width",
	"height"
], af = { key: 0 };
function of(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", af, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" }, null, -1)], 8, rf))], 16, nf);
}
var sf = /*#__PURE__*/ Q(tf, [["render", of]]), cf = {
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
}, lf = ["aria-hidden", "aria-label"], uf = [
	"fill",
	"width",
	"height"
], df = { key: 0 };
function ff(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", df, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M2,21L23,12L2,3V10L17,12L2,14V21Z" }, null, -1)], 8, uf))], 16, lf);
}
var pf = /*#__PURE__*/ Q(cf, [["render", ff]]), mf = {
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
}, hf = ["aria-hidden", "aria-label"], gf = [
	"fill",
	"width",
	"height"
], _f = { key: 0 };
function vf(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", _f, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M9,16V10H5L12,3L19,10H15V16H9M5,20V18H19V20H5Z" }, null, -1)], 8, gf))], 16, hf);
}
var yf = /*#__PURE__*/ Q(mf, [["render", vf]]), bf = {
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
}, xf = ["aria-hidden", "aria-label"], Sf = [
	"fill",
	"width",
	"height"
], Cf = { key: 0 };
function wf(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Cf, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z" }, null, -1)], 8, Sf))], 16, xf);
}
var Tf = /*#__PURE__*/ Q(bf, [["render", wf]]), Ef = {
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
}, Df = ["aria-hidden", "aria-label"], Of = [
	"fill",
	"width",
	"height"
], kf = { key: 0 };
function Af(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", kf, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 20.41 4.12 20.8 4.34 21.12C4.41 21.23 4.5 21.33 4.59 21.41C4.95 21.78 5.45 22 6 22H13.53C13 21.42 12.61 20.75 12.35 20H6V4H13V9H18V12C18.7 12 19.37 12.12 20 12.34V8L14 2M18 23L23 18.5L20 15.8L18 14V17H14V20H18V23Z" }, null, -1)], 8, Of))], 16, Df);
}
var jf = /*#__PURE__*/ Q(Ef, [["render", Af]]), Mf = {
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
}, Nf = ["aria-hidden", "aria-label"], Pf = [
	"fill",
	"width",
	"height"
], Ff = { key: 0 };
function If(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Ff, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M10 20H6V4H13V9H18V12.1L20 10.1V8L14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H10V20M20.2 13C20.3 13 20.5 13.1 20.6 13.2L21.9 14.5C22.1 14.7 22.1 15.1 21.9 15.3L20.9 16.3L18.8 14.2L19.8 13.2C19.9 13.1 20 13 20.2 13M20.2 16.9L14.1 23H12V20.9L18.1 14.8L20.2 16.9Z" }, null, -1)], 8, Pf))], 16, Nf);
}
var Lf = /*#__PURE__*/ Q(Mf, [["render", If]]), Rf = (e) => Zs(`/contacts/search?q=${encodeURIComponent(e)}`), zf = () => Zs("/me"), Bf = { class: "contact-picker" }, Vf = ["value", "placeholder"], Hf = {
	key: 0,
	class: "contact-picker__list"
}, Uf = ["onMousedown"], Wf = {
	key: 0,
	class: "muted"
}, Gf = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "ContactPicker",
	props: { modelValue: {} },
	emits: ["update:modelValue", "select"],
	setup(e, { emit: t }) {
		let r = t, i = E([]), a = E(!1), o = null;
		function s(e) {
			r("update:modelValue", e), o && clearTimeout(o), e.trim().length < 2 ? (i.value = [], a.value = !1) : o = setTimeout(async () => {
				try {
					i.value = await Rf(e.trim()), a.value = i.value.length > 0;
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
		return ze(() => {
			o && clearTimeout(o);
		}), (t, r) => (X(), U("div", Bf, [n("input", {
			value: e.modelValue,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: W(A)("rechnungswerk", "Name eingeben oder Kontakt wählen\xA0…"),
			onInput: r[0] ||= (e) => s(e.target.value),
			onFocus: r[1] ||= (e) => a.value = i.value.length > 0,
			onBlur: l
		}, null, 40, Vf), a.value && i.value.length > 0 ? (X(), U("ul", Hf, [(X(!0), U(I, null, u(i.value, (e, t) => (X(), U("li", {
			key: t,
			class: "contact-picker__item",
			onMousedown: Pe((t) => c(e), ["prevent"])
		}, [n("strong", null, K(e.name), 1), e.email ? (X(), U("span", Wf, K(e.email), 1)) : Y("", !0)], 40, Uf))), 128))])) : Y("", !0)]));
	}
}), [["__scopeId", "data-v-23f7f625"]]), Kf = null, qf = () => (Kf === null && (Kf = Zs("/countries").catch((e) => {
	throw Kf = null, e;
})), Kf), Jf = ["disabled", "title"], Yf = ["value"], Xf = ["value"], Zf = /* @__PURE__ */ G({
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
		let t = se(e, "modelValue"), n = E([]), r = M(() => {
			let e = n.value.find((e) => e.code === t.value);
			return e ? `${e.label} (${e.code})` : t.value ?? "";
		}), i = M(() => {
			let e = t.value ?? "";
			return e === "" || n.value.length === 0 ? e : n.value.some((t) => t.code === e) ? "" : e;
		});
		return Ht(async () => {
			try {
				n.value = await qf();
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
		}, K(i.value), 9, Yf)), (X(!0), U(I, null, u(n.value, (e) => (X(), U("option", {
			key: e.code,
			value: e.code
		}, K(e.label) + " (" + K(e.code) + ")", 9, Xf))), 128))], 10, Jf)), [[C, t.value]]);
	}
}), Qf = () => Zs("/customers"), $f = (e) => Qs("/customers", { data: e }), ep = (e, t) => $s(`/customers/${e}`, { data: t }), tp = (e) => tc(`/customers/${e}`), np = wn("customer", () => {
	let e = E([]), t = E(!1);
	function n() {
		e.value.sort((e, t) => e.name.localeCompare(t.name));
	}
	async function r() {
		t.value = !0;
		try {
			e.value = await Qf();
		} finally {
			t.value = !1;
		}
	}
	async function i(t) {
		let r = await $f(t);
		return e.value.push(r), n(), r;
	}
	async function a(t, r) {
		let i = await ep(t, r), a = e.value.findIndex((e) => e.id === t);
		return a >= 0 && (e.value[a] = i), n(), i;
	}
	async function o(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await tp(t);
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
}), rp = { class: "customer-picker" }, ip = ["value", "placeholder"], ap = {
	key: 0,
	class: "customer-picker__list"
}, op = ["onMousedown"], sp = { class: "muted" }, cp = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "CustomerPicker",
	emits: ["select"],
	setup(e, { emit: t }) {
		let r = t, i = np(), a = E(""), o = E([]), s = E(!1);
		Ht(() => {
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
		return (e, t) => (X(), U("div", rp, [n("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: W(A)("rechnungswerk", "Kunde suchen oder anlegen\xA0…"),
			onInput: t[0] ||= (e) => c(e.target.value),
			onFocus: t[1] ||= (e) => s.value = o.value.length > 0,
			onBlur: d
		}, null, 40, ip), s.value && o.value.length > 0 ? (X(), U("ul", ap, [(X(!0), U(I, null, u(o.value, (e) => (X(), U("li", {
			key: e.id,
			class: "customer-picker__item",
			onMousedown: Pe((t) => l(e), ["prevent"])
		}, [n("strong", null, K(e.name), 1), n("span", sp, K([
			e.customerNumber,
			[e.postalCode, e.city].filter(Boolean).join(" "),
			e.vatId
		].filter(Boolean).join(" · ")), 1)], 40, op))), 128))])) : Y("", !0)]));
	}
}), [["__scopeId", "data-v-32669ce5"]]), lp = { class: "product-picker" }, up = ["value", "placeholder"], dp = {
	key: 0,
	class: "product-picker__panel"
}, fp = { class: "product-picker__head" }, pp = { class: "product-picker__list" }, mp = ["onMousedown"], hp = { class: "muted" }, gp = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "ProductPicker",
	props: { products: {} },
	emits: ["select"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = E(""), o = E([]), s = E(!1), c = null, l = M(() => a.value.trim() === "" ? A("rechnungswerk", "Alle Produkte ({gesamt})", { gesamt: r.products.length }) : A("rechnungswerk", "{treffer} Treffer", { treffer: o.value.length }));
		function d(e) {
			return [`${ld(e.defaultPriceE4)} €`, e.defaultUnitLabel || A("rechnungswerk", zu[e.defaultUnitCode])].filter(Boolean).join(" · ");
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
		return (e, t) => (X(), U("div", lp, [n("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: W(A)("rechnungswerk", "Produkt wählen oder suchen\xA0…"),
			onInput: t[0] ||= (e) => p(e.target.value),
			onFocus: m,
			onClick: m,
			onBlur: g
		}, null, 40, up), s.value && o.value.length > 0 ? (X(), U("div", dp, [n("div", fp, K(l.value), 1), n("ul", pp, [(X(!0), U(I, null, u(o.value, (e) => (X(), U("li", {
			key: e.id,
			class: "product-picker__item",
			onMousedown: Pe((t) => h(e), ["prevent"])
		}, [n("strong", null, K(e.name), 1), n("span", hp, K(d(e)), 1)], 40, mp))), 128))])])) : Y("", !0)]));
	}
}), [["__scopeId", "data-v-defbe2a7"]]);
// src/types/editor.ts
function _p(e = 1900) {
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
function vp(e, t) {
	return {
		productId: e.id,
		name: e.name,
		description: e.description ?? "",
		quantity: "1",
		unitCode: e.defaultUnitCode,
		unitLabel: e.defaultUnitLabel ?? "",
		priceInput: ld(e.defaultPriceE4),
		taxRateBp: t ? 0 : e.defaultTaxRateBp
	};
}
function yp(e) {
	return {
		productId: e.productId,
		name: e.name,
		description: e.description ?? "",
		quantity: cd(e.quantity),
		unitCode: e.unitCode,
		unitLabel: e.unitLabel ?? "",
		priceInput: ld(e.unitPriceE4),
		taxRateBp: e.taxRateBp
	};
}
// src/utils/invoiceCalc.ts
function bp(e, t) {
	let n = ad(e);
	if (n === null) return 0;
	let r = Math.round(Number(n) * 1e3);
	return Math.round(r * t / 1e5);
}
function xp(e, t = !1, n = 0) {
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
var Sp = { class: "rw-table-wrap" }, Cp = { class: "rw-table rw-table--positions" }, wp = {
	key: 0,
	class: "rw-col-actions"
}, Tp = { class: "num" }, Ep = { class: "num" }, Dp = { class: "num" }, Op = { class: "rw-sum" }, kp = { key: 0 }, Ap = { class: "rw-pos-main" }, jp = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], Mp = { class: "num" }, Np = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], Pp = ["onUpdate:modelValue", "disabled"], Fp = ["value"], Ip = { class: "num" }, Lp = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], Rp = { class: "num" }, zp = ["onUpdate:modelValue", "disabled"], Bp = ["value"], Vp = { class: "rw-sum" }, Hp = {
	key: 0,
	class: "num"
}, Up = {
	key: 0,
	class: "rw-pos-desc"
}, Wp = ["colspan"], Gp = { class: "rw-sub-row" }, Kp = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder",
	"title"
], qp = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], Jp = { key: 0 }, Yp = ["colspan"], Xp = {
	key: 1,
	class: "rw-toolbar"
}, Zp = /*#__PURE__*/ Q(/* @__PURE__ */ G({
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
		let t = se(e, "items"), r = nd(), i = e, a = M(() => t.value.some((e) => e.taxRateBp === 0)), o = (e) => bp(e.quantity, ud(e.priceInput));
		function s(e) {
			let t = ad(e.quantity);
			t !== null && (e.quantity = sd(t));
		}
		function c(e) {
			od(e.priceInput) !== null && (e.priceInput = ld(ud(e.priceInput)));
		}
		T(() => i.smallBusiness, (e) => {
			if (e) for (let e of t.value) e.taxRateBp = 0;
		}, { immediate: !0 });
		let l = ei();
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
			p() === -1 && t.value.push(_p(i.smallBusiness ? 0 : i.defaultTaxRateBp ?? 1900));
		}
		function h(e) {
			let n = vp(e, i.smallBusiness ?? !1), r = p();
			r === -1 ? t.value.push(n) : t.value.splice(r, 1, n);
		}
		function g(e) {
			t.value.splice(e, 1);
		}
		return (i, l) => (X(), U("div", null, [
			n("div", Sp, [n("table", Cp, [
				n("colgroup", null, [
					l[0] ||= n("col", null, null, -1),
					l[1] ||= n("col", { class: "rw-col-qty" }, null, -1),
					l[2] ||= n("col", { class: "rw-col-unit" }, null, -1),
					l[3] ||= n("col", { class: "rw-col-price" }, null, -1),
					l[4] ||= n("col", { class: "rw-col-tax" }, null, -1),
					l[5] ||= n("col", { class: "rw-col-sum" }, null, -1),
					e.readonly ? Y("", !0) : (X(), U("col", wp))
				]),
				n("thead", null, [n("tr", null, [
					n("th", null, K(W(A)("rechnungswerk", "Bezeichnung")), 1),
					n("th", Tp, K(W(A)("rechnungswerk", "Menge")), 1),
					n("th", null, K(W(A)("rechnungswerk", "Einheit")), 1),
					n("th", Ep, K(W(A)("rechnungswerk", "Einzelpreis (€)")), 1),
					n("th", Dp, K(W(A)("rechnungswerk", "USt")), 1),
					n("th", Op, K(W(A)("rechnungswerk", "Summe netto")), 1),
					e.readonly ? Y("", !0) : (X(), U("th", kp))
				])]),
				n("tbody", null, [(X(!0), U(I, null, u(t.value, (t, i) => (X(), U(I, { key: i }, [n("tr", Ap, [
					n("td", null, [Z(n("input", {
						"onUpdate:modelValue": (e) => t.name = e,
						class: "rw-input",
						type: "text",
						readonly: e.readonly,
						placeholder: W(A)("rechnungswerk", "Leistung")
					}, null, 8, jp), [[k, t.name]])]),
					n("td", Mp, [Z(n("input", {
						"onUpdate:modelValue": (e) => t.quantity = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => s(t)
					}, null, 40, Np), [[k, t.quantity]])]),
					n("td", null, [Z(n("select", {
						"onUpdate:modelValue": (e) => t.unitCode = e,
						class: "rw-input",
						disabled: e.readonly
					}, [(X(!0), U(I, null, u(W(Ru), (e) => (X(), U("option", {
						key: e,
						value: e
					}, K(W(A)("rechnungswerk", W(zu)[e])), 9, Fp))), 128))], 8, Pp), [[C, t.unitCode]])]),
					n("td", Ip, [Z(n("input", {
						"onUpdate:modelValue": (e) => t.priceInput = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => c(t)
					}, null, 40, Lp), [[k, t.priceInput]])]),
					n("td", Rp, [Z(n("select", {
						"onUpdate:modelValue": (e) => t.taxRateBp = e,
						class: "rw-input",
						disabled: e.readonly || e.smallBusiness
					}, [(X(!0), U(I, null, u(W(r).rateOptions(t.taxRateBp), (e) => (X(), U("option", {
						key: e.rateBp,
						value: e.rateBp
					}, K(e.rateBp === 0 ? W(A)("rechnungswerk", "0 % (Nullsteuersatz)") : W(pd)(e.rateBp)), 9, Bp))), 128))], 8, zp), [[
						C,
						t.taxRateBp,
						void 0,
						{ number: !0 }
					]])]),
					n("td", Vp, K(W(fd)(o(t))), 1),
					e.readonly ? Y("", !0) : (X(), U("td", Hp, [R(W(V), {
						variant: "tertiary",
						"aria-label": W(A)("rechnungswerk", "Position entfernen"),
						onClick: (e) => g(i)
					}, {
						icon: P(() => [R(sf, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])]))
				]), !e.readonly || t.description || t.unitLabel ? (X(), U("tr", Up, [n("td", { colspan: e.readonly ? 6 : 7 }, [n("div", Gp, [!e.readonly || t.unitLabel ? Z((X(), U("input", {
					key: 0,
					"onUpdate:modelValue": (e) => t.unitLabel = e,
					class: "rw-input rw-input--sub rw-unit-label",
					type: "text",
					maxlength: "64",
					readonly: e.readonly,
					placeholder: W(A)("rechnungswerk", "eigene Einheit"),
					title: W(A)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF; in der E-Rechnung wird die Einheit generisch (Stück) abgebildet.")
				}, null, 8, Kp)), [[k, t.unitLabel]]) : Y("", !0), !e.readonly || t.description ? Z((X(), U("input", {
					key: 1,
					"onUpdate:modelValue": (e) => t.description = e,
					class: "rw-input rw-input--sub rw-desc",
					type: "text",
					readonly: e.readonly,
					placeholder: W(A)("rechnungswerk", "Beschreibung (optional)")
				}, null, 8, qp)), [[k, t.description]]) : Y("", !0)])], 8, Wp)])) : Y("", !0)], 64))), 128)), t.value.length === 0 ? (X(), U("tr", Jp, [n("td", {
					colspan: e.readonly ? 6 : 7,
					class: "rw-muted empty-row"
				}, K(W(A)("rechnungswerk", "Noch keine Positionen.")), 9, Yp)])) : Y("", !0)])
			])]),
			!e.readonly && !e.smallBusiness && !e.specialTaxCase && a.value ? (X(), z(W($), {
				key: 0,
				type: "info",
				text: W(A)("rechnungswerk", "0 % ist der Nullsteuersatz (z. B. Photovoltaik nach § 12 Abs. 3 UStG). Für steuerfreie Umsätze den Steuerfall „Steuerfrei im Inland“ wählen.")
			}, null, 8, ["text"])) : Y("", !0),
			e.readonly ? Y("", !0) : (X(), U("div", Xp, [R(W(V), { onClick: m }, {
				icon: P(() => [R(rl, { size: 20 })]),
				default: P(() => [H(" " + K(W(A)("rechnungswerk", "Position hinzufügen")), 1)]),
				_: 1
			}), e.products.length > 0 ? (X(), z(gp, {
				key: 0,
				products: e.products,
				onSelect: h
			}, null, 8, ["products"])) : (X(), z(W(V), {
				key: 1,
				variant: "tertiary",
				onClick: d
			}, {
				icon: P(() => [R(fo, { size: 20 })]),
				default: P(() => [H(" " + K(W(A)("rechnungswerk", "Noch keine Produkte angelegt")), 1)]),
				_: 1
			}))]))
		]));
	}
}), [["__scopeId", "data-v-7006ffdd"]]), Qp = { class: "confirm-dialog" }, $p = { class: "confirm-dialog__message" }, em = /*#__PURE__*/ Q(/* @__PURE__ */ G({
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
			actions: P(() => [R(W(V), {
				variant: "secondary",
				onClick: r[0] ||= (e) => t.$emit("close")
			}, {
				default: P(() => [H(K(e.cancelLabel || W(A)("rechnungswerk", "Abbrechen")), 1)]),
				_: 1
			}), R(W(V), {
				variant: e.destructive ? "error" : "primary",
				onClick: r[1] ||= (e) => t.$emit("confirm")
			}, {
				default: P(() => [H(K(e.confirmLabel || W(A)("rechnungswerk", "Bestätigen")), 1)]),
				_: 1
			}, 8, ["variant"])]),
			default: P(() => [n("div", Qp, [n("p", $p, K(e.message), 1), Rt(t.$slots, "default", {}, void 0, !0)])]),
			_: 3
		}, 8, ["open", "name"]));
	}
}), [["__scopeId", "data-v-aa305e87"]]), tm = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"aria-valuenow"
], nm = ["height", "width"], rm = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], im = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], am = {
	key: 1,
	class: "progress-bar-container"
}, om = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"value"
], sm = {
	key: 0,
	"aria-hidden": "true",
	class: "progress-bar__value"
}, cm = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-grid-baseline")), lm = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-clickable-area")), um = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--clickable-area-small")), dm = /* @__PURE__ */ bt(/* @__PURE__ */ G({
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
		Ce((e) => ({
			v737c16c0: e.color,
			v0630ed12: a.value
		}));
		let t = e, r = M(() => Math.max(0, Math.min(100, t.value)) / 100), i = M(() => typeof t.size == "number" ? Math.round(t.size) : t.type === "circular" ? t.size === "medium" ? lm : um : t.size === "medium" ? 1.5 * cm : cm), a = M(() => `${i.value}px`), o = M(() => Math.max(cm, i.value / lm * cm)), s = M(() => i.value / 2), c = M(() => i.value / 2 - o.value), l = M(() => c.value * 2 * Math.PI);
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
		}, null, 8, rm), n("circle", {
			stroke: "var(--color-background-darker)",
			fill: "transparent",
			"stroke-dasharray": `${(1 - r.value) * l.value} ${r.value * l.value}`,
			"stroke-dashoffset": (.25 - r.value) * l.value,
			"stroke-width": o.value,
			r: c.value,
			cx: s.value,
			cy: s.value
		}, null, 8, im)], 8, nm))], 10, tm)) : (X(), U("div", am, [n("progress", {
			class: J(["progress-bar progress-bar--linear vue", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			value: e.value,
			max: "100"
		}, null, 10, om), e.showValue ? (X(), U("span", sm, K(e.value) + "%", 1)) : Y("", !0)]));
	}
}), [["__scopeId", "data-v-461c5031"]]), fm = {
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
}, pm = ["aria-hidden", "aria-label"], mm = [
	"fill",
	"width",
	"height"
], hm = { key: 0 };
function gm(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", hm, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M16.5,6V17.5A4,4 0 0,1 12.5,21.5A4,4 0 0,1 8.5,17.5V5A2.5,2.5 0 0,1 11,2.5A2.5,2.5 0 0,1 13.5,5V15.5A1,1 0 0,1 12.5,16.5A1,1 0 0,1 11.5,15.5V6H10V15.5A2.5,2.5 0 0,0 12.5,18A2.5,2.5 0 0,0 15,15.5V5A4,4 0 0,0 11,1A4,4 0 0,0 7,5V17.5A5.5,5.5 0 0,0 12.5,23A5.5,5.5 0 0,0 18,17.5V6H16.5Z" }, null, -1)], 8, mm))], 16, pm);
}
var _m = /*#__PURE__*/ Q(fm, [["render", gm]]);
// src/api/attachments.ts
function vm(e, t) {
	return e === "quote" ? `/quotes/${t}/attachments` : `/invoices/${t}/attachments`;
}
var ym = (e, t) => Zs(vm(e, t)), bm = (e, t, n, r) => nc(vm(e, t), n, r), xm = (e, t, n) => tc(`${vm(e, t)}?name=${encodeURIComponent(n)}`), Sm = [
	"B",
	"kB",
	"MB",
	"GB",
	"TB"
];
function Cm(e) {
	if (!Number.isFinite(e) || e <= 0) return `0 ${Sm[0]}`;
	let t = e, n = 0;
	for (; t >= 1024 && n < Sm.length - 1;) t /= 1024, n++;
	return `${new Intl.NumberFormat(b(), { maximumFractionDigits: n === 0 ? 0 : 1 }).format(t)} ${Sm[n]}`;
}
// src/stores/attachmentStore.ts
function wm(e, t) {
	return `${e}:${t}`;
}
function Tm(e, t) {
	return e.name.localeCompare(t.name);
}
function Em(e) {
	let t = e?.message;
	return t !== void 0 && t !== "" ? t : A("rechnungswerk", "Der Vorgang ist fehlgeschlagen.");
}
var Dm = wn("attachments", () => {
	let e = E({}), t = E(null), n = E({}), r = E({}), i = E({});
	function a(t, n) {
		return e.value[wm(t, n)] ?? [];
	}
	function o(e, t) {
		return r.value[wm(e, t)] ?? "";
	}
	function s(e, t) {
		return i.value[wm(e, t)] === !0;
	}
	function c(e, t) {
		return (n.value[wm(e, t)] ?? []).length > 0;
	}
	function l(e, t) {
		return n.value[wm(e, t)] ?? [];
	}
	async function u(n, a) {
		let o = wm(n, a);
		i.value[o] = !0;
		try {
			let i = await ym(n, a);
			e.value[o] = [...i.attachments].sort(Tm), t.value = i.limits, delete r.value[o];
		} catch (e) {
			r.value[o] = Em(e);
		} finally {
			i.value[o] = !1;
		}
	}
	async function d(i, a, o) {
		let s = wm(i, a);
		for (let c of o) {
			let o = c.name.includes(".") ? c.name.split(".").pop().toLowerCase() : "";
			if (t.value !== null && !t.value.extensions.includes(o)) {
				r.value[s] = A("rechnungswerk", "Dieser Dateityp ist nicht erlaubt.");
				continue;
			}
			if (t.value !== null && c.size > t.value.maxFileSize) {
				r.value[s] = A("rechnungswerk", "Die Datei überschreitet die Grenze von {size}.", { size: Cm(t.value.maxFileSize) });
				continue;
			}
			n.value[s] = [...n.value[s] ?? [], {
				fileName: c.name,
				progress: 0
			}];
			let l = n.value[s][n.value[s].length - 1];
			try {
				let t = await bm(i, a, c, (e) => {
					l.progress = e;
				});
				e.value[s] = [...e.value[s] ?? [], t].sort(Tm), delete r.value[s];
			} catch (e) {
				let t = e;
				r.value[s] = t.status === 413 ? A("rechnungswerk", "Die Datei überschreitet die Grenze des Servers.") : Em(e);
			} finally {
				n.value[s] = n.value[s].filter((e) => e !== l);
			}
		}
	}
	async function f(t, n, i) {
		let a = wm(t, n);
		try {
			await xm(t, n, i), e.value[a] = (e.value[a] ?? []).filter((e) => e.name !== i), delete r.value[a];
		} catch (e) {
			r.value[a] = Em(e);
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
}), Om = { class: "attachments" }, km = {
	key: 1,
	class: "attachments__list"
}, Am = { class: "attachments__name" }, jm = { class: "attachments__size" }, Mm = {
	key: 2,
	class: "attachments__hint"
}, Nm = {
	key: 3,
	class: "attachments__pending"
}, Pm = { class: "attachments__name" }, Fm = {
	key: 5,
	class: "attachments__limits"
}, Im = ["accept"], Lm = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "DocumentAttachments",
	props: {
		kind: {},
		documentId: {}
	},
	setup(e) {
		let t = e, r = Dm(), i = E(null), a = M(() => r.attachmentsFor(t.kind, t.documentId)), o = M(() => r.pendingUploadsFor(t.kind, t.documentId)), s = M(() => r.errorsFor(t.kind, t.documentId)), c = M(() => r.isLoading(t.kind, t.documentId)), l = M(() => (r.limits?.extensions ?? []).map((e) => `.${e}`).join(","));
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
		return (e, t) => (X(), U("div", Om, [
			c.value ? (X(), z(W(f), {
				key: 0,
				size: 22
			})) : a.value.length > 0 ? (X(), U("ul", km, [(X(!0), U(I, null, u(a.value, (e) => (X(), U("li", {
				key: e.name,
				class: "attachments__item"
			}, [
				n("span", Am, K(e.name), 1),
				n("span", jm, K(W(Cm)(e.size)), 1),
				R(W(V), {
					variant: "tertiary",
					"aria-label": W(A)("rechnungswerk", "Anhang {name} entfernen", { name: e.name }),
					onClick: (t) => m(e.name)
				}, {
					icon: P(() => [R(sf, { size: 20 })]),
					_: 1
				}, 8, ["aria-label", "onClick"])
			]))), 128))])) : s.value ? Y("", !0) : (X(), U("p", Mm, K(W(A)("rechnungswerk", "Noch keine Anhänge. Sie werden bei jedem Kundenversand als zusätzliche Dateien mitgesendet.")), 1)),
			o.value.length > 0 ? (X(), U("div", Nm, [(X(!0), U(I, null, u(o.value, (e) => (X(), U("div", {
				key: e.fileName,
				class: "attachments__pending-row"
			}, [n("span", Pm, K(e.fileName), 1), R(W(dm), {
				value: e.progress,
				size: 8
			}, null, 8, ["value"])]))), 128))])) : Y("", !0),
			s.value ? (X(), z(W($), {
				key: 4,
				type: "error",
				text: s.value
			}, null, 8, ["text"])) : Y("", !0),
			W(r).limits === null ? Y("", !0) : (X(), U("p", Fm, K(W(A)("rechnungswerk", "Je Beleg höchstens {count} Anhänge, zusammen {total}; pro Datei maximal {size}.", {
				count: W(r).limits.maxCount,
				total: W(Cm)(W(r).limits.maxTotalSize),
				size: W(Cm)(W(r).limits.maxFileSize)
			})), 1)),
			R(W(V), {
				variant: "secondary",
				onClick: d
			}, {
				icon: P(() => [R(_m, { size: 20 })]),
				default: P(() => [H(" " + K(W(A)("rechnungswerk", "Datei hinzufügen")), 1)]),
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
			}, null, 40, Im)
		]));
	}
}), [["__scopeId", "data-v-cc2ca6b6"]]), Rm = {
	invoice: "Rechnung",
	quote: "Angebot",
	cancellation: "Stornorechnung"
}, zm = {
	invoice: "Ihre Rechnung",
	quote: "Ihr Angebot",
	cancellation: "Ihre Stornorechnung"
};
function Bm(e, t) {
	let n = (t ?? "").trim();
	return n === "" ? zm[e] : `${Rm[e]} ${n}`;
}
function Vm(e) {
	return e ? "anbei erhalten Sie unser Angebot als PDF." : "anbei erhalten Sie Ihre Rechnung als E-Rechnung (ZUGFeRD-PDF).";
}
// src/components/SendInvoiceDialog.vue?vue&type=script&setup=true&lang.ts
var Hm = { class: "send-modal" }, Um = { class: "send-modal__hint" }, Wm = { class: "field" }, Gm = { class: "field" }, Km = { class: "field" }, qm = {
	key: 0,
	class: "attachments-block"
}, Jm = { class: "attachments-block__label" }, Ym = { class: "actions" }, Xm = /*#__PURE__*/ Q(/* @__PURE__ */ G({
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
		let r = e, i = Dm(), a = M(() => r.kind === "quote"), o = M(() => a.value ? "quote" : "invoice"), s = M(() => r.invoice?.id ?? null), c = M(() => s.value === null ? 0 : i.attachmentsFor(o.value, s.value).length), l = M(() => s.value !== null && i.isUploading(o.value, s.value)), u = M(() => a.value ? A("rechnungswerk", "Angebot an Kunde senden") : A("rechnungswerk", "Rechnung an Kunde senden")), d = M(() => c.value === 1 ? a.value ? A("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu 1 weiterer Anhang.") : A("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu 1 weiterer Anhang.") : c.value > 1 ? a.value ? A("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : A("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : a.value ? A("rechnungswerk", "Das Angebot wird als PDF angehängt.") : A("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt.")), f = t, p = E(null), m = St({
			to: "",
			subject: "",
			body: ""
		}), h = M(() => /\S+@\S+\.\S+/.test(m.to.trim()) && m.subject.trim() !== "");
		T(() => r.open, (e) => {
			if (!e) return;
			let t = r.invoice;
			m.to = t?.recipientEmail ?? "", m.subject = Bm(t?.invoiceType ?? (a.value ? "quote" : "invoice"), t?.number), m.body = r.defaultBody, pt(() => p.value?.focus());
		}, { immediate: !0 });
		function g() {
			h.value && f("send", {
				to: m.to.trim(),
				subject: m.subject.trim(),
				body: m.body
			});
		}
		return (t, r) => e.open ? (X(), z(W(Vt), {
			key: 0,
			name: u.value,
			onKeydown: r[4] ||= D((e) => W(oc)(e, () => t.$emit("close")), ["esc"]),
			onClose: r[5] ||= (e) => t.$emit("close")
		}, {
			default: P(() => [n("div", Hm, [
				n("h2", null, K(u.value), 1),
				n("p", Um, K(d.value), 1),
				n("label", Wm, [n("span", null, K(W(A)("rechnungswerk", "Empfänger-E-Mail")) + " *", 1), Z(n("input", {
					ref_key: "toInput",
					ref: p,
					"onUpdate:modelValue": r[0] ||= (e) => m.to = e,
					class: "input",
					type: "email"
				}, null, 512), [[k, m.to]])]),
				n("label", Gm, [n("span", null, K(W(A)("rechnungswerk", "Betreff")) + " *", 1), Z(n("input", {
					"onUpdate:modelValue": r[1] ||= (e) => m.subject = e,
					class: "input",
					type: "text"
				}, null, 512), [[k, m.subject]])]),
				n("label", Km, [n("span", null, K(W(A)("rechnungswerk", "Nachricht")), 1), Z(n("textarea", {
					"onUpdate:modelValue": r[2] ||= (e) => m.body = e,
					class: "input",
					rows: "6"
				}, null, 512), [[k, m.body]])]),
				s.value === null ? Y("", !0) : (X(), U("div", qm, [n("span", Jm, K(W(A)("rechnungswerk", "Anhänge für den Kundenversand")), 1), R(Lm, {
					kind: o.value,
					documentId: s.value
				}, null, 8, ["kind", "documentId"])])),
				n("div", Ym, [R(W(V), { onClick: r[3] ||= (e) => t.$emit("close") }, {
					default: P(() => [H(K(W(A)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), R(W(V), {
					variant: "primary",
					disabled: e.saving || !h.value || l.value,
					onClick: g
				}, {
					icon: P(() => [R(pf, { size: 20 })]),
					default: P(() => [H(" " + K(W(A)("rechnungswerk", "Senden")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : Y("", !0);
	}
}), [["__scopeId", "data-v-dc9c3951"]]), Zm = (e) => Zs(`/mandates?customerId=${encodeURIComponent(String(e))}`), Qm = async (e, t = "") => {
	let n = (e) => {
		let n = new URLSearchParams({
			...e,
			status: "active",
			limit: "500"
		});
		return t.trim() !== "" && n.set("q", t.trim()), Zs(`/mandates?${n.toString()}`);
	};
	return (await Promise.all([...e === null ? [] : [n({ customerId: String(e) })], n({ withoutCustomer: "1" })])).flat().filter((e) => e.status === "active");
}, $m = (e) => Qs(`/mandates/${e}/revoke`, {}), eh = { class: "rw-payment-method" }, th = {
	key: 0,
	class: "rw-payment-method__frozen"
}, nh = { class: "rw-payment-method__status" }, rh = { class: "rw-form-row" }, ih = { class: "rw-field" }, ah = ["value"], oh = ["value"], sh = {
	key: 0,
	class: "rw-field"
}, ch = ["value"], lh = { value: "" }, uh = ["value"], dh = {
	key: 0,
	class: "rw-field rw-payment-method__search"
}, fh = {
	key: 1,
	class: "rw-hint rw-payment-method__warn"
}, ph = {
	key: 2,
	class: "rw-hint rw-payment-method__warn"
}, mh = {
	key: 3,
	class: "rw-hint"
}, hh = /*#__PURE__*/ Q(/* @__PURE__ */ G({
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
		let r = e, i = t, a = E([]), o = E(!1), s = E(!1), c = E(""), l = E(!1), d = !1, f = 0, p, m = M(() => Dc() || r.method === "sepa_dd" ? [
			"transfer",
			"cash",
			"sepa_dd"
		] : ["transfer", "cash"]);
		function h(e) {
			return e === "sepa_dd" ? A("rechnungswerk", "SEPA-Lastschrift") : e === "cash" ? A("rechnungswerk", "Bargeld") : A("rechnungswerk", "Überweisung");
		}
		function g(e) {
			return e === "scheduled" ? A("rechnungswerk", "In einer offenen Sammeldatei eingeplant") : e === "submitted" ? A("rechnungswerk", "Bei der Bank eingereicht") : A("rechnungswerk", "Zurückgegeben (Rücklastschrift)");
		}
		function _(e) {
			let t = e.scheme === "B2B" ? A("rechnungswerk", "Firmenlastschrift") : A("rechnungswerk", "Basislastschrift");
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
		async function b() {
			if (r.readonly || r.method !== "sepa_dd") return;
			let e = ++f;
			o.value = !1;
			let t;
			try {
				t = await Qm(r.customerId, c.value);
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
			t !== void 0 && e[1] !== t[1] && (d = !0), b();
		}, { immediate: !0 }), T(c, (e) => {
			e.trim() !== "" && (l.value = !0), clearTimeout(p), p = setTimeout(b, 300);
		}), Ue(() => clearTimeout(p)), (t, r) => (X(), U("div", eh, [e.readonly ? (X(), U("p", th, [
			n("span", null, K(W(A)("rechnungswerk", "Zahlungsart")) + ": " + K(h(e.method)), 1),
			e.method === "sepa_dd" && e.directDebit ? (X(), U(I, { key: 0 }, [r[4] ||= n("br", null, null, -1), H(" " + K(W(A)("rechnungswerk", "Mandat {reference}, Konto {iban}, Gläubiger-ID {creditor}", {
				reference: e.directDebit.mandateReference ?? "—",
				iban: e.directDebit.ibanMasked ?? "—",
				creditor: e.directDebit.creditorId ?? "—"
			})), 1)], 64)) : Y("", !0),
			e.method === "sepa_dd" && e.directDebit?.status ? (X(), U(I, { key: 1 }, [
				r[5] ||= n("br", null, null, -1),
				n("span", nh, K(g(e.directDebit.status)), 1),
				e.canRecordReturn && e.directDebit.status === "submitted" ? (X(), z(W(V), {
					key: 0,
					class: "rw-return",
					variant: "tertiary",
					onClick: r[0] ||= (e) => i("recordReturn")
				}, {
					default: P(() => [H(K(W(A)("rechnungswerk", "Als Rücklastschrift erfassen")), 1)]),
					_: 1
				})) : Y("", !0)
			], 64)) : Y("", !0)
		])) : (X(), U(I, { key: 1 }, [
			n("div", rh, [n("label", ih, [n("span", null, K(W(A)("rechnungswerk", "Zahlungsart")), 1), n("select", {
				class: "rw-input",
				value: e.method,
				onChange: r[1] ||= (e) => v(e.target.value)
			}, [(X(!0), U(I, null, u(m.value, (e) => (X(), U("option", {
				key: e,
				value: e
			}, K(h(e)), 9, oh))), 128))], 40, ah)]), e.method === "sepa_dd" ? (X(), U("label", sh, [n("span", null, K(W(A)("rechnungswerk", "Mandat")), 1), n("select", {
				class: "rw-input",
				value: e.mandateId ?? "",
				onChange: r[2] ||= (e) => y(e.target.value)
			}, [n("option", lh, K(W(A)("rechnungswerk", "— Mandat wählen —")), 1), (X(!0), U(I, null, u(a.value, (e) => (X(), U("option", {
				key: e.id,
				value: e.id
			}, K(_(e)), 9, uh))), 128))], 40, ch)])) : Y("", !0)]),
			e.method === "sepa_dd" && (e.customerId === null || l.value || a.value.length >= W(500)) ? (X(), U("label", dh, [n("span", null, K(W(A)("rechnungswerk", "Mandat suchen (Referenz oder Kontoinhaber)")), 1), Z(n("input", {
				"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
				class: "rw-input",
				type: "search",
				maxlength: "70"
			}, null, 512), [[k, c.value]])])) : Y("", !0),
			e.method === "sepa_dd" && s.value ? (X(), U("p", fh, K(W(A)("rechnungswerk", "Die Mandate konnten nicht geladen werden. Die bisherige Auswahl bleibt erhalten.")), 1)) : e.method === "sepa_dd" && o.value && a.value.length === 0 ? (X(), U("p", ph, K(W(A)("rechnungswerk", "Kein verwendbares Mandat für diesen Empfänger. Mandate kommen über die Schnittstelle herein.")), 1)) : Y("", !0),
			e.method === "sepa_dd" ? (X(), U("p", mh, K(W(A)("rechnungswerk", "Die Rechnung kündigt den Einzug an; eingezogen wird am Fälligkeitstag. Er muss mindestens {days} Tage nach dem Rechnungsdatum liegen.", { days: e.prenoticeDays })), 1)) : Y("", !0)
		], 64))]));
	}
}), [["__scopeId", "data-v-345e0da7"]]), gh = { class: "rw-field rw-return-field" }, _h = /*#__PURE__*/ Q(/* @__PURE__ */ G({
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
		let o = M(() => {
			let e = A("rechnungswerk", "Die Lastschrift für Rechnung {number} ist zurückgekommen? Die Rechnung wird wieder fällig, ein erfasster Zahlungseingang wird zurückgenommen. Das Mandat wird nicht verändert.", { number: r.number ?? "" });
			return r.sequenceType === "OOFF" || r.sequenceType === "FNAL" ? e + " " + A("rechnungswerk", "Es war ein einmaliger oder letztmaliger Einzug: Ein erneuter Einzug ist nicht möglich, es bleiben eine Überweisung durch den Kunden oder der Storno.") : e;
		});
		return (t, r) => (X(), z(em, {
			open: e.open,
			name: W(A)("rechnungswerk", "Rücklastschrift erfassen"),
			message: o.value,
			confirmLabel: W(A)("rechnungswerk", "Erfassen"),
			onClose: r[1] ||= (e) => i("close"),
			onConfirm: r[2] ||= (e) => i("confirm", a.value)
		}, {
			default: P(() => [n("label", gh, [n("span", null, K(W(A)("rechnungswerk", "Grund (optional, z. B. Rückgabecode der Bank)")), 1), Z(n("input", {
				"onUpdate:modelValue": r[0] ||= (e) => a.value = e,
				class: "rw-input rw-return-reason",
				type: "text",
				maxlength: "140"
			}, null, 512), [[k, a.value]])])]),
			_: 1
		}, 8, [
			"open",
			"name",
			"message",
			"confirmLabel"
		]));
	}
}), [["__scopeId", "data-v-c5195574"]]), vh = (e = "") => Zs("/direct-debits/due" + (e === "" ? "" : `?until=${encodeURIComponent(e)}`)), yh = () => Zs("/sepa-batches"), bh = (e) => Zs(`/sepa-batches/${e}`), xh = (e, t) => Qs("/sepa-batches", { data: {
	invoiceIds: e,
	scheme: t
} }), Sh = (e) => Qs(`/sepa-batches/${e}/submit`, {}), Ch = (e) => Qs(`/sepa-batches/${e}/discard`, {}), wh = (e) => {
	let t = document.createElement("a");
	t.href = Ys(`/sepa-batches/${e}/xml`), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, Th = (e, t) => Qs(`/invoices/${e}/debit-return`, { data: { reason: t.trim() === "" ? null : t.trim() } });
// src/utils/debitReturn.ts
async function Eh(e, t, n) {
	let r = await Th(e, n), i = t ?? `#${e}`;
	return r.cancelled ? A("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist storniert; ein erfasster Zahlungseingang bleibt stehen.", { number: i }) : r.paymentCleared ? A("rechnungswerk", "Rücklastschrift für {number} erfasst; der Zahlungseingang ist zurückgenommen. Die Rechnung ist wieder fällig.", { number: i }) : A("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist wieder fällig.", { number: i });
}
var Dh = /* @__PURE__ */ new Set([
	"",
	"send_failed",
	"unknown"
]);
function Oh(e, t = Date.now()) {
	return e.status !== "committed" || e.invoiceType === "quote" || !e.hasUploadMail ? !1 : e.datevStatus === "sending" ? kh(e.datevStatusAt ?? null, t) : Dh.has(e.datevStatus ?? "");
}
function kh(e, t) {
	let n = e ? Date.parse(e) : NaN;
	return Number.isNaN(n) || t - n > 12e5;
}
// src/api/audit.ts
var Ah = (e) => Zs(`/audit/documents/${e}`), jh = (e, t, n) => Zs(`/audit?number=${encodeURIComponent(e)}&limit=${t}&offset=${n}`);
// src/utils/auditLabels.ts
function Mh(e) {
	switch (e) {
		case "create": return A("rechnungswerk", "Angelegt");
		case "update": return A("rechnungswerk", "Geändert");
		case "delete": return A("rechnungswerk", "Gelöscht");
		case "commit": return A("rechnungswerk", "Festgeschrieben");
		case "send": return A("rechnungswerk", "Versendet");
		case "pay": return A("rechnungswerk", "Als bezahlt markiert");
		case "unpay": return A("rechnungswerk", "Als unbezahlt markiert");
		case "cancel": return A("rechnungswerk", "Storniert");
		case "cancel_document": return A("rechnungswerk", "Als Storno angelegt");
		case "duplicate": return A("rechnungswerk", "Als Kopie angelegt");
		case "revise": return A("rechnungswerk", "Als Überarbeitung angelegt");
		case "accept": return A("rechnungswerk", "Als angenommen markiert");
		case "reject": return A("rechnungswerk", "Als abgelehnt markiert");
		case "convert": return A("rechnungswerk", "In Rechnung übernommen");
		case "convert_document": return A("rechnungswerk", "Aus Angebot angelegt");
		case "supersede": return A("rechnungswerk", "Durch Überarbeitung ersetzt");
		case "datev_send": return A("rechnungswerk", "An DATEV gesendet");
		case "datev_send_failed": return A("rechnungswerk", "DATEV-Versand fehlgeschlagen");
		case "datev_confirm": return A("rechnungswerk", "Von DATEV bestätigt");
		case "datev_unknown": return A("rechnungswerk", "DATEV-Antwort prüfen");
		case "debit_scheduled": return A("rechnungswerk", "In Lastschrift-Sammeldatei eingeplant");
		case "debit_submitted": return A("rechnungswerk", "Lastschrift bei der Bank eingereicht");
		case "debit_discarded": return A("rechnungswerk", "Lastschrift-Sammeldatei verworfen");
		case "debit_returned": return A("rechnungswerk", "Rücklastschrift erfasst");
		default: return e;
	}
}
function Nh(e) {
	let t = e.userDisplayName ?? A("rechnungswerk", "System");
	if (e.apiKeyId === null) return t;
	let n = e.apiKeyName ?? `#${e.apiKeyId}`;
	return A("rechnungswerk", "{person} über API-Schlüssel „{key}“", {
		person: t,
		key: n
	}, void 0, { escape: !1 });
}
function Ph(e) {
	return e.documentNumber ? e.documentNumber : e.documentType === "quote" ? A("rechnungswerk", "Angebotsentwurf {id}", { id: e.documentId }) : A("rechnungswerk", "Rechnungsentwurf {id}", { id: e.documentId });
}
function Fh(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(b(), {
		dateStyle: "short",
		timeStyle: "short"
	});
}
// src/components/AuditTrail.vue?vue&type=script&setup=true&lang.ts
var Ih = { class: "rw-audit-trail" }, Lh = {
	key: 1,
	class: "rw-hint"
}, Rh = {
	key: 2,
	class: "rw-audit-trail__list"
}, zh = { class: "rw-audit-trail__time" }, Bh = { class: "rw-audit-trail__action" }, Vh = { class: "rw-muted" }, Hh = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "AuditTrail",
	props: {
		documentId: {},
		refreshKey: {}
	},
	setup(e) {
		let t = e, r = E([]), i = E(!1), a = E(""), o = 0;
		async function s() {
			let e = ++o;
			a.value = "";
			try {
				let n = await Ah(t.documentId);
				e === o && (r.value = n);
			} catch {
				e === o && (a.value = A("rechnungswerk", "Der Verlauf konnte nicht geladen werden."));
			} finally {
				e === o && (i.value = !0);
			}
		}
		return T(() => [t.documentId, t.refreshKey], s, { immediate: !0 }), (e, t) => (X(), U("div", Ih, [a.value ? (X(), z(W($), {
			key: 0,
			type: "error",
			text: a.value
		}, null, 8, ["text"])) : i.value && r.value.length === 0 ? (X(), U("p", Lh, K(W(A)("rechnungswerk", "Noch keine Einträge. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1)) : (X(), U("ul", Rh, [(X(!0), U(I, null, u(r.value, (e) => (X(), U("li", {
			key: e.id,
			class: "rw-audit-trail__item"
		}, [
			n("span", zh, K(W(Fh)(e.createdAt)), 1),
			n("span", Bh, K(W(Mh)(e.action)), 1),
			n("span", Vh, K(W(Nh)(e)), 1)
		]))), 128))]))]));
	}
}), [["__scopeId", "data-v-080f49f3"]]), Uh = () => Zs("/quotes"), Wh = (e) => Zs(`/quotes/${e}`), Gh = (e) => Qs("/quotes", { data: e }), Kh = (e, t) => $s(`/quotes/${e}`, { data: t }), qh = (e) => tc(`/quotes/${e}`), Jh = (e) => Qs(`/quotes/${e}/commit`, {}), Yh = (e) => Qs(`/quotes/${e}/accept`, {}), Xh = (e) => Qs(`/quotes/${e}/reject`, {}), Zh = (e) => Qs(`/quotes/${e}/convert`, {}), Qh = (e) => Qs(`/quotes/${e}/revise`, {}), $h = (e) => Ys(`/quotes/${e}/pdf`), eg = (e) => Ys(`/quotes/${e}/preview`) + "?t=" + Date.now(), tg = (e) => {
	let t = document.createElement("a");
	t.href = $h(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, ng = (e, t) => Qs(`/quotes/${e}/send`, t), rg = wn("quote", () => {
	let e = E([]), t = E(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await Uh();
		} finally {
			t.value = !1;
		}
	}
	let r = (e) => Wh(e);
	async function i(e) {
		let t = await Gh(e);
		return await n(), t;
	}
	async function a(e, t) {
		let r = await Kh(e, t);
		return await n(), r;
	}
	async function o(t) {
		await qh(t), e.value = e.value.filter((e) => e.id !== t);
	}
	async function s(e) {
		let t = await Jh(e);
		return await n(), t;
	}
	async function c(e) {
		let t = await Yh(e);
		return await n(), t;
	}
	async function l(e) {
		let t = await Xh(e);
		return await n(), t;
	}
	async function u(e) {
		let t = await Zh(e);
		return await n(), t;
	}
	async function d(e) {
		let t = await Qh(e);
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
}), ig = () => Zs("/products"), ag = (e) => Qs("/products", { data: e }), og = (e, t) => $s(`/products/${e}`, { data: t }), sg = (e) => tc(`/products/${e}`), cg = wn("product", () => {
	let e = E([]), t = E(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await ig();
		} finally {
			t.value = !1;
		}
	}
	async function r(t) {
		let n = await ag(t);
		return e.value.push(n), e.value.sort((e, t) => e.name.localeCompare(t.name)), n;
	}
	async function i(t, n) {
		let r = await og(t, n), i = e.value.findIndex((e) => e.id === t);
		return i >= 0 && (e.value[i] = r), e.value.sort((e, t) => e.name.localeCompare(t.name)), r;
	}
	async function a(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await sg(t);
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
}), lg = () => Zs("/text-snippets"), ug = (e) => Qs("/text-snippets", { data: e }), dg = (e, t) => $s(`/text-snippets/${e}`, { data: t }), fg = (e) => tc(`/text-snippets/${e}`);
// src/stores/textSnippetStore.ts
function pg(e) {
	e.sort((e, t) => e.docType.localeCompare(t.docType) || e.slot.localeCompare(t.slot) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
}
var mg = wn("textSnippet", () => {
	let e = E([]), t = E(!1), n = E(!1);
	async function r() {
		t.value = !0;
		try {
			e.value = await lg(), n.value = !0;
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
		let n = await ug(t);
		return e.value.push(n), a(n), pg(e.value), n;
	}
	async function s(t, n) {
		let r = await dg(t, n), i = e.value.findIndex((e) => e.id === t);
		return i >= 0 && (e.value[i] = r), a(r), pg(e.value), r;
	}
	async function c(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await fg(t);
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
}), hg = () => Zs("/me/contact"), gg = (e) => ec("/me/contact", { data: e }), _g = { class: "rw-view rw-view--narrow" }, vg = { class: "rw-editor-head" }, yg = {
	key: 0,
	class: "rw-status-group"
}, bg = { class: "rw-status-tag" }, xg = {
	key: 0,
	class: "rw-pill"
}, Sg = {
	key: 1,
	class: "rw-pill"
}, Cg = ["title"], wg = { class: "rw-section" }, Tg = { class: "rw-form-row" }, Eg = { class: "rw-field invoice-no" }, Dg = ["value"], Og = { class: "rw-field" }, kg = ["readonly"], Ag = { class: "rw-field" }, jg = ["readonly"], Mg = { class: "rw-hint" }, Ng = ["open"], Pg = { class: "rw-form-row" }, Fg = { class: "rw-field" }, Ig = ["readonly"], Lg = { class: "rw-field" }, Rg = ["readonly"], zg = {
	key: 0,
	class: "rw-field"
}, Bg = ["readonly", "placeholder"], Vg = {
	key: 1,
	class: "rw-field",
	"aria-hidden": "true"
}, Hg = { class: "rw-form-row" }, Ug = { class: "rw-field" }, Wg = ["readonly"], Gg = { class: "rw-field" }, Kg = ["readonly"], qg = { class: "rw-section" }, Jg = {
	key: 0,
	class: "rw-form-row"
}, Yg = { class: "rw-field" }, Xg = { class: "rw-hint" }, Zg = { class: "rw-form-row" }, Qg = { class: "rw-field" }, $g = ["value"], e_ = { class: "rw-field" }, t_ = ["readonly"], n_ = { class: "rw-form-row" }, r_ = { class: "rw-field" }, i_ = ["readonly"], a_ = { class: "rw-hint" }, o_ = { class: "rw-form-row" }, s_ = { class: "rw-field" }, c_ = ["readonly"], l_ = { class: "rw-field rw-field--narrow" }, u_ = ["readonly"], d_ = { class: "rw-field" }, f_ = ["readonly"], p_ = { class: "rw-field rw-field--country" }, m_ = { class: "rw-form-row" }, h_ = { class: "rw-field" }, g_ = ["readonly"], __ = { class: "rw-field" }, v_ = ["readonly"], y_ = { class: "rw-field" }, b_ = ["readonly"], x_ = { class: "rw-form-row" }, S_ = { class: "rw-field" }, C_ = ["readonly"], w_ = { class: "rw-field" }, T_ = ["readonly"], E_ = { class: "rw-section" }, D_ = { class: "rw-form-row" }, O_ = { class: "rw-field" }, k_ = ["readonly"], A_ = { class: "rw-field" }, j_ = ["readonly"], M_ = { class: "rw-field" }, N_ = ["readonly"], P_ = { class: "rw-hint" }, F_ = { class: "rw-section" }, I_ = { class: "rw-section-head" }, L_ = { class: "rw-field" }, R_ = ["readonly", "placeholder"], z_ = { class: "rw-section" }, B_ = { class: "rw-section" }, V_ = { class: "rw-form-row" }, H_ = { class: "rw-field" }, U_ = ["disabled"], W_ = { value: "" }, G_ = { value: "reverse_charge" }, K_ = { value: "intra_community" }, q_ = { value: "export" }, J_ = { value: "exempt_domestic" }, Y_ = {
	key: 0,
	class: "rw-form-row"
}, X_ = { class: "rw-field" }, Z_ = ["disabled"], Q_ = { class: "rw-form-row" }, $_ = { class: "rw-field" }, e1 = ["readonly", "placeholder"], t1 = { class: "rw-totals" }, n1 = { class: "rw-kpi-card" }, r1 = { class: "rw-kpi-row" }, i1 = {
	key: 0,
	class: "rw-kpi-row"
}, a1 = {
	key: 1,
	class: "rw-kpi-row rw-kpi-row--muted"
}, o1 = { class: "rw-kpi-row rw-kpi-row--grand" }, s1 = {
	key: 4,
	class: "rw-section"
}, c1 = { class: "rw-form-row" }, l1 = { class: "rw-field payterm-days" }, u1 = ["readonly"], d1 = { class: "rw-field" }, f1 = ["value"], p1 = {
	key: 0,
	class: "rw-field"
}, m1 = ["readonly", "placeholder"], h1 = {
	key: 5,
	class: "rw-section"
}, g1 = { class: "rw-form-row" }, _1 = { class: "rw-field payterm-days" }, v1 = ["readonly"], y1 = { class: "rw-field rw-checkbox-field" }, b1 = { class: "rw-checkbox-row" }, x1 = ["disabled"], S1 = { class: "rw-hint" }, C1 = { class: "rw-section" }, w1 = { class: "rw-section-head" }, T1 = { class: "rw-field" }, E1 = ["readonly", "placeholder"], D1 = {
	key: 6,
	class: "rw-section"
}, O1 = [
	"onUpdate:modelValue",
	"readonly",
	"aria-label"
], k1 = { class: "rw-hint" }, A1 = { class: "rw-section" }, j1 = {
	key: 1,
	class: "rw-hint"
}, M1 = {
	key: 7,
	class: "rw-section"
}, N1 = { class: "rw-action-bar" }, P1 = ["src", "title"], F1 = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "InvoiceEditorView",
	props: { id: {} },
	setup(e) {
		let t = e, r = ti(), i = ei(), a = Lu(), o = rg(), s = cg(), c = nd(), l = mg(), d = M(() => typeof r.name == "string" && r.name.startsWith("quote")), f = M(() => d.value ? o : a), m = M(() => d.value ? "quote" : "invoice"), h = M(() => l.forSlot(m.value, "opening")), _ = M(() => l.forSlot(m.value, "closing"));
		function v(e) {
			N.greeting = e.content ?? "";
		}
		function y(e) {
			N.extraText = e.content ?? "";
		}
		let b = M(() => d.value ? "quotes" : "invoices"), x = M(() => d.value ? "quote-detail" : "invoice-detail"), S = E(null), ee = E(0);
		T(S, () => {
			ee.value++;
		});
		let te = E([_p()]), w = E([]), re = E(""), D = E(""), O = E(!1), ie = E(!1), ae = E(!1), oe = E(!1), se = E(!1), ce = E(""), j = E(null), le = Ec(), de = E(!1), fe = null, pe = E(!1), me = E([]), he = () => ({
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
		}), N = St(he()), ge = [
			"reverse_charge",
			"intra_community",
			"export",
			"exempt_domestic"
		], _e = M(() => (c.settings?.smallBusiness ?? !1) || ge.includes(N.specialTaxCase));
		T(() => N.specialTaxCase, (e) => {
			if (e === "exempt_domestic" && N.taxExemptionReason.trim() === "") {
				let e = (c.settings?.exemptDomesticReasonDefault ?? "").trim();
				e !== "" && (N.taxExemptionReason = e);
			}
		});
		let ve = M(() => {
			let e = Number.parseInt(String(N.paymentTermDays), 10);
			if (Number.isNaN(e)) return "";
			let t = (e) => /* @__PURE__ */ new Date(`${e}T12:00:00`);
			if (S.value?.dueDate) return t(S.value.dueDate).toLocaleDateString();
			let n = S.value?.issueDate ? t(S.value.issueDate) : /* @__PURE__ */ new Date();
			return n.setDate(n.getDate() + e), n.toLocaleDateString();
		}), F = M(() => S.value !== null && S.value.status !== "draft"), ye = M(() => !F.value && N.paymentMethod === "sepa_dd" && me.value.includes("PAYMENT_TERM_BELOW_PRENOTICE")), be = {
			draft: xl,
			committed: os,
			cancelled: Dl
		}, xe = {
			pending: zl,
			confirmed: Nl,
			unknown: Gl,
			failed: Dl,
			send_failed: Zl,
			sending: Gl
		}, Se = (e) => be[e] ?? xl, Ce = (e) => xe[e] ?? Gl, we = M(() => S.value ? d.value && S.value.quoteStatus ? A("rechnungswerk", Ku[S.value.quoteStatus] ?? S.value.status) : A("rechnungswerk", Wu[S.value.status]) : ""), Te = M(() => S.value ? A("rechnungswerk", Gu[S.value.invoiceType]) : ""), Ee = M(() => {
			let e = {
				pending: A("rechnungswerk", "DATEV: gesendet"),
				confirmed: A("rechnungswerk", "DATEV: bestätigt"),
				failed: A("rechnungswerk", "DATEV: abgelehnt"),
				unknown: A("rechnungswerk", "DATEV: Antwort prüfen"),
				send_failed: A("rechnungswerk", "DATEV: nicht gesendet"),
				sending: A("rechnungswerk", "DATEV: Versand unklar")
			}, t = S.value?.datevStatus;
			return t ? e[t] ?? "" : "";
		}), De = E(Date.now()), Oe = window.setInterval(() => {
			De.value = Date.now();
		}, 3e4), Ae = M(() => S.value ? Oh({
			status: S.value.status,
			invoiceType: S.value.invoiceType,
			datevStatus: S.value.datevStatus,
			datevStatusAt: S.value.datevStatusAt,
			hasUploadMail: !!(c.settings?.datevUploadMail ?? "").trim()
		}, De.value) : !1), je = M(() => S.value ? S.value.relatedNumber ? A("rechnungswerk", "{type} zu Rechnung {number}", {
			type: Te.value,
			number: S.value.relatedNumber
		}) : Te.value : ""), Me = M(() => {
			let e = c.settings;
			return !d.value && !!e && !e.vatId?.trim() && !e.registerNumber?.trim();
		}), Ne = M(() => {
			if (d.value) return A("rechnungswerk", "Das Angebot erhält seine endgültige Nummer und ist danach unveränderbar.");
			let e = A("rechnungswerk", "Die Rechnung erhält ihre endgültige Nummer und kann danach nur noch storniert werden."), t = c.settings;
			return t?.datevAutoSend && t.datevUploadMail ? e + " " + A("rechnungswerk", "Sie wird automatisch an DATEV übergeben.") : e;
		}), Pe = M(() => {
			let e = (S.value?.greeting ?? l.defaultContent(m.value, "opening")).trim(), t = (S.value?.extraText ?? l.defaultContent(m.value, "closing")).trim(), n = Vm(d.value);
			return [e === "" ? n : e, t].filter((e) => e !== "").join("\n\n");
		}), Fe = M(() => S.value ? S.value.number ?? A("rechnungswerk", "Entwurf") : d.value ? A("rechnungswerk", "Neues Angebot") : A("rechnungswerk", "Neue Rechnung")), Ie = M(() => {
			if (N.roundingAdjustmentCents === "") return 0;
			let e = Number(N.roundingAdjustmentCents), t = Math.round(e * 100);
			return Number.isSafeInteger(t) ? t : 0;
		}), Le = M(() => Math.abs(Ie.value) > 99), Re = M(() => xp(te.value.map((e) => ({
			taxRateBp: e.taxRateBp,
			lineTotalCents: bp(e.quantity, ud(e.priceInput))
		})), _e.value, Ie.value)), ze = M(() => Re.value.taxBreakdown.reduce((e, t) => e + t.taxCents, 0)), L = 0;
		Ht(async () => {
			let e = ++L;
			try {
				if (await Promise.all([
					s.fetchAll(),
					c.fetch(),
					l.ensureLoaded()
				]), e !== L) return;
				t.id ? await We(Number(t.id), e) : await He(e);
			} catch (e) {
				Dt(e, A("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}), T(() => [r.name, t.id], async ([, e]) => {
			let t = ++L;
			try {
				if (!e) Ve(), await He(t);
				else {
					let n = S.value !== null && S.value.invoiceType === "quote" !== d.value;
					(S.value?.id !== Number(e) || n) && (Ve(), await We(Number(e), t));
				}
			} catch (e) {
				Dt(e, A("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function Ve() {
			S.value = null, te.value = [_p()], w.value = [], re.value = "", D.value = "", oe.value = !1, se.value = !1, ce.value = "", j.value = null, de.value = !1, Object.assign(N, he()), fe = null, pe.value = !1, me.value = [];
		}
		async function He(e = L) {
			let t = c.settings;
			N.greeting = l.defaultContent(m.value, "opening"), N.extraText = l.defaultContent(m.value, "closing"), N.paymentTermDays = d.value ? "" : t?.defaultPaymentTermDays ?? "";
			let n = {
				person: "",
				phone: "",
				email: ""
			};
			try {
				n = await hg();
			} catch {}
			e === L && (N.sellerContactPerson = n.person || (t?.contactPerson ?? ""), N.sellerContactPhone = n.phone || (t?.contactPhone ?? ""), N.sellerContactEmail = n.email || (t?.contactEmail ?? ""), Xe());
		}
		async function We(e, t = L) {
			let n = await f.value.get(e);
			t === L && (S.value = n, N.customerId = n.customerId ?? null, N.recipientName = n.recipientName ?? "", N.recipientEmail = n.recipientEmail ?? "", N.recipientAddressAddition = n.recipientAddressAddition ?? "", N.recipientAddress = n.recipientAddress ?? "", N.recipientPostalCode = n.recipientPostalCode ?? "", N.recipientCity = n.recipientCity ?? "", N.recipientCountry = n.recipientCountry ?? "DE", N.recipientVatId = n.recipientVatId ?? "", N.supplierNumber = n.supplierNumber ?? "", N.recipientCustomerNumber = n.recipientCustomerNumber ?? "", N.recipientContactId = n.recipientContactId ?? "", N.recipientContactPerson = n.recipientContactPerson ?? "", N.recipientPhone = n.recipientPhone ?? "", N.sellerContactPerson = n.sellerContactPerson ?? "", N.sellerContactPhone = n.sellerContactPhone ?? "", N.sellerContactEmail = n.sellerContactEmail ?? "", N.performancePeriodStart = n.performancePeriodStart ?? n.performanceDate ?? "", N.performancePeriodEnd = n.performancePeriodEnd ?? "", N.referenceNumber = n.referenceNumber ?? "", N.orderNumber = n.orderNumber ?? "", N.buyerReference = n.buyerReference ?? "", N.contractNumber = n.contractNumber ?? "", N.projectReference = n.projectReference ?? "", de.value = [
				N.referenceNumber,
				N.orderNumber,
				d.value ? "" : N.buyerReference,
				N.contractNumber,
				N.projectReference
			].some((e) => e.trim() !== ""), w.value = [...n.notes ?? []], N.specialTaxCase = n.specialTaxCase ?? "", N.taxExemptionReason = n.taxExemptionReason ?? "", N.greeting = n.greeting ?? "", N.extraText = n.extraText ?? "", N.paymentTermDays = n.paymentTermDays ?? "", N.paymentMethod = n.paymentMethod ?? "transfer", N.mandateId = n.mandateId ?? null, N.roundingAdjustmentCents = n.roundingAdjustmentCents ? (n.roundingAdjustmentCents / 100).toFixed(2) : "", N.discountTerms = n.discountTerms ?? "", N.validUntil = n.validUntil ?? "", N.offerFreeform = n.offerFreeform ?? !1, te.value = n.items.length > 0 ? n.items.map(yp) : [_p()], Xe());
		}
		function Ge() {
			w.value.push("");
		}
		function Ke(e) {
			w.value.splice(e, 1);
		}
		function qe(e) {
			N.customerId = e.id, N.recipientName = e.name, N.recipientContactId = "", N.recipientEmail = e.email ?? "", N.recipientAddressAddition = e.addressAddition ?? "", N.recipientAddress = e.address ?? "", N.recipientPostalCode = e.postalCode ?? "", N.recipientCity = e.city ?? "", N.recipientCountry = e.country ?? "DE", N.recipientVatId = e.vatId ?? "", N.supplierNumber = e.supplierNumber ?? "", N.recipientCustomerNumber = e.customerNumber ?? "", N.recipientContactPerson = e.contactPerson ?? "", N.recipientPhone = e.phone ?? "", e.defaultPaymentTermDays != null && (N.paymentTermDays = e.defaultPaymentTermDays);
		}
		function Je(e) {
			N.customerId = null, N.recipientName = e.name, N.recipientEmail = e.email, e.phone && (N.recipientPhone = e.phone), N.recipientAddressAddition = "", N.supplierNumber = "", N.recipientCustomerNumber = "", N.recipientAddress = e.address, N.recipientPostalCode = e.postalCode, N.recipientCity = e.city, e.country && (N.recipientCountry = e.country);
		}
		function B() {
			let e = N.performancePeriodStart, t = N.performancePeriodEnd, n = e && t ? {
				performanceDate: "",
				performancePeriodStart: e,
				performancePeriodEnd: t
			} : {
				performanceDate: e || t || "",
				performancePeriodStart: "",
				performancePeriodEnd: ""
			}, r = {
				...N,
				...n,
				paymentTermDays: N.paymentTermDays === "" ? null : Number(N.paymentTermDays),
				roundingAdjustmentCents: Ie.value,
				notes: w.value.map((e) => e.trim()).filter((e) => e !== ""),
				items: te.value.filter((e) => e.name.trim() !== "").map((e) => ({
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
			return d.value ? (r.validUntil = N.validUntil === "" ? null : N.validUntil, r.offerFreeform = N.offerFreeform, r.paymentTermDays = null, r.discountTerms = null) : (delete r.validUntil, delete r.offerFreeform), r;
		}
		let Ye = null;
		function Xe(e = JSON.stringify(B())) {
			fe = e, pe.value = !0;
		}
		function Ze() {
			return !F.value && fe !== null && JSON.stringify(B()) !== fe;
		}
		function Qe(e) {
			return !Ze() || (Ye = e.fullPath, j.value = "leave", !1);
		}
		function $e(e) {
			j.value = null;
			let t = Ye;
			Ye = null, e && t !== null && (fe = null, i.push(t));
		}
		Ur(Qe), Wr(Qe);
		function et(e) {
			Ze() && e.preventDefault();
		}
		Ht(() => window.addEventListener("beforeunload", et)), Ue(() => {
			window.removeEventListener("beforeunload", et), window.clearInterval(Oe);
		});
		async function tt() {
			re.value = "", O.value = !0;
			try {
				let e = B(), t = !S.value, n = S.value ? await f.value.update(S.value.id, e) : await f.value.create(e);
				return S.value = n, me.value = n.warnings ?? [], Xe(JSON.stringify(e)), t && i.replace({
					name: x.value,
					params: { id: String(n.id) }
				}), n;
			} catch (e) {
				return Dt(e, A("rechnungswerk", "Speichern fehlgeschlagen")), null;
			} finally {
				O.value = !1;
			}
		}
		async function nt() {
			let e = await tt();
			e && (ce.value = d.value ? eg(e.id) : Nu(e.id), se.value = !0);
		}
		function it(e) {
			e || (se.value = !1, ce.value = "");
		}
		function at() {
			j.value = "finalize";
		}
		function ot() {
			j.value = "delete";
		}
		function st() {
			j.value = "cancel";
		}
		function ct() {
			j.value = "convert";
		}
		function lt() {
			j.value = "revise";
		}
		let ut = M(() => d.value && S.value?.status === "committed" && !["converted", "superseded"].includes(S.value?.quoteStatus ?? "")), dt = M(() => d.value && S.value?.status === "committed" && [
			"open",
			"expired",
			"accepted"
		].includes(S.value?.quoteStatus ?? "")), ft = M(() => d.value && S.value?.status === "committed" && ["open", "expired"].includes(S.value?.quoteStatus ?? ""));
		function pt() {
			S.value && i.push({
				name: "einvoice-check",
				query: { invoice: String(S.value.id) }
			});
		}
		function mt() {
			S.value && (d.value ? tg(S.value.id) : Pu(S.value.id));
		}
		async function ht() {
			j.value = null;
			let e = await tt();
			if (e) {
				O.value = !0;
				try {
					let t = await f.value.commit(e.id);
					if (S.value = t, D.value = "", d.value) D.value = A("rechnungswerk", "Angebot festgeschrieben.");
					else {
						let e = t.datevMailSent;
						e === !0 ? D.value = A("rechnungswerk", "Festgeschrieben. E-Rechnung wurde automatisch an DATEV gesendet.") : e === null && (re.value = A("rechnungswerk", "Rechnung festgeschrieben, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich die Rechnung nachsenden."));
					}
				} catch (e) {
					Dt(e, A("rechnungswerk", "Festschreiben fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function gt() {
			if (S.value) {
				O.value = !0, re.value = "";
				try {
					S.value = await o.accept(S.value.id), D.value = A("rechnungswerk", "Angebot als angenommen markiert.");
				} catch (e) {
					Dt(e, A("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function G() {
			if (S.value) {
				O.value = !0, re.value = "";
				try {
					S.value = await o.reject(S.value.id), D.value = A("rechnungswerk", "Angebot als abgelehnt markiert.");
				} catch (e) {
					Dt(e, A("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function vt() {
			if (j.value = null, S.value) {
				O.value = !0, re.value = "";
				try {
					let e = await o.convert(S.value.id);
					i.push({
						name: "invoice-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					Dt(e, A("rechnungswerk", "Übernahme fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function yt() {
			if (j.value = null, S.value) {
				O.value = !0, re.value = "";
				try {
					let e = await o.revise(S.value.id);
					i.push({
						name: "quote-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					Dt(e, A("rechnungswerk", "Revidieren fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function q(e) {
			if (S.value) {
				ie.value = !0, re.value = "";
				try {
					let t = d.value ? await ng(S.value.id, e) : await Fu(S.value.id, e);
					ee.value++, oe.value = !1, D.value = sendNotice(d.value, e.to, t.attachments?.length ?? 0);
				} catch (e) {
					Dt(e, A("rechnungswerk", "Versand fehlgeschlagen"));
				} finally {
					ie.value = !1;
				}
			}
		}
		async function bt() {
			if (j.value = null, !S.value) Et();
			else {
				O.value = !0;
				try {
					await f.value.remove(S.value.id), fe = null, Et();
				} catch (e) {
					Dt(e, A("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		function xt() {
			j.value = "debitReturn";
		}
		async function Ct(e) {
			if (j.value = null, S.value) {
				O.value = !0;
				try {
					let t = await Eh(S.value.id, S.value.number, e);
					await We(S.value.id), D.value = t;
				} catch (e) {
					Dt(e, A("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function wt() {
			if (j.value = null, S.value) {
				O.value = !0;
				try {
					let e = await a.cancel(S.value.id), t = e.datevMailSent;
					await We(e.id), D.value = "", t === !0 ? D.value = A("rechnungswerk", "Storniert. Der Stornobeleg wurde automatisch an DATEV gesendet.") : t === null && (re.value = A("rechnungswerk", "Storno erstellt, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich der Stornobeleg nachsenden."));
				} catch (e) {
					Dt(e, A("rechnungswerk", "Stornieren fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function Tt() {
			if (S.value) {
				ae.value = !0, re.value = "", D.value = "";
				try {
					let e = await Iu(S.value.id);
					await We(S.value.id), e.sent ? D.value = A("rechnungswerk", "Rechnung wurde an DATEV gesendet.") : re.value = A("rechnungswerk", "Der DATEV-Versand ist fehlgeschlagen.");
				} catch (e) {
					Dt(e, A("rechnungswerk", "DATEV-Versand fehlgeschlagen"));
				} finally {
					ae.value = !1;
				}
			}
		}
		function Et() {
			i.push({ name: b.value });
		}
		function Dt(e, t) {
			re.value = e.message ?? t, console.error("[rechnungswerk] editor:", e);
		}
		return (e, t) => {
			let r = g("tooltip");
			return X(), U("div", _g, [
				n("div", vg, [R(W(rt), null, {
					default: P(() => [R(W(Be), {
						name: d.value ? W(A)("rechnungswerk", "Angebote") : W(A)("rechnungswerk", "Rechnungen"),
						to: { name: b.value }
					}, null, 8, ["name", "to"]), R(W(Be), { name: Fe.value }, null, 8, ["name"])]),
					_: 1
				}), S.value ? (X(), U("span", yg, [
					n("span", bg, [(X(), z(p(Se(S.value.status)), {
						size: 18,
						class: J(["rw-sicon", `rw-sicon--${S.value.status}`])
					}, null, 8, ["class"])), H(" " + K(we.value), 1)]),
					!d.value && S.value.invoiceType !== "invoice" ? Z((X(), U("span", xg, [H(K(Te.value), 1)])), [[r, je.value]]) : Y("", !0),
					d.value && S.value.relatedQuoteNumber ? (X(), U("span", Sg, K(W(A)("rechnungswerk", "Revision von {number}", { number: S.value.relatedQuoteNumber })), 1)) : Y("", !0),
					S.value.datevStatus && Ee.value ? (X(), U("span", {
						key: 2,
						class: "rw-status-tag",
						title: W(A)("rechnungswerk", "DATEV-Übergabe")
					}, [(X(), z(p(Ce(S.value.datevStatus)), {
						size: 18,
						class: J(["rw-sicon", `rw-sicon--datev-${S.value.datevStatus}`])
					}, null, 8, ["class"])), H(" " + K(Ee.value), 1)], 8, Cg)) : Y("", !0)
				])) : Y("", !0)]),
				re.value ? (X(), z(W($), {
					key: 0,
					type: "error",
					text: re.value
				}, null, 8, ["text"])) : Y("", !0),
				D.value ? (X(), z(W($), {
					key: 1,
					type: "success",
					text: D.value
				}, null, 8, ["text"])) : Y("", !0),
				F.value ? (X(), z(W($), {
					key: 2,
					type: "info",
					text: d.value ? W(A)("rechnungswerk", "Dieses Angebot ist festgeschrieben und kann nicht mehr geändert werden.") : W(A)("rechnungswerk", "Diese Rechnung ist festgeschrieben und kann nicht mehr geändert werden.")
				}, null, 8, ["text"])) : Y("", !0),
				!d.value && S.value?.documentBackfilled ? (X(), z(W($), {
					key: 3,
					type: "info",
					text: W(A)("rechnungswerk", "Dieser Beleg wurde nicht beim Festschreiben abgelegt, sondern später aus dem Datensatz erzeugt. Beträge, Positionen und Steuerausweis stimmen; Firmendaten und Layout entsprechen dem heutigen Stand, nicht dem von damals.")
				}, null, 8, ["text"])) : Y("", !0),
				n("section", wg, [
					n("h3", null, K(d.value ? W(A)("rechnungswerk", "Angebotsdaten") : W(A)("rechnungswerk", "Rechnungsdaten")), 1),
					n("div", Tg, [
						n("label", Eg, [n("span", null, K(d.value ? W(A)("rechnungswerk", "Angebotsnummer") : W(A)("rechnungswerk", "Rechnungsnummer")), 1), n("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: S.value?.number ?? W(A)("rechnungswerk", "(wird vergeben)")
						}, null, 8, Dg)]),
						n("label", Og, [n("span", null, K(d.value ? W(A)("rechnungswerk", "Geplanter Leistungszeitraum (optional)") : W(A)("rechnungswerk", "Leistungsdatum /-zeitraum")), 1), Z(n("input", {
							"onUpdate:modelValue": t[0] ||= (e) => N.performancePeriodStart = e,
							class: "rw-input",
							type: "date",
							readonly: F.value
						}, null, 8, kg), [[k, N.performancePeriodStart]])]),
						n("label", Ag, [n("span", null, K(W(A)("rechnungswerk", "bis (optional)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[1] ||= (e) => N.performancePeriodEnd = e,
							class: "rw-input",
							type: "date",
							readonly: F.value
						}, null, 8, jg), [[k, N.performancePeriodEnd]])])
					]),
					n("p", Mg, K(d.value ? W(A)("rechnungswerk", "Optional: geplanter Termin oder Zeitraum der Leistung. Nur das erste Feld → Datum, beide Felder → Zeitraum. Für ein Angebot nicht verpflichtend.") : W(A)("rechnungswerk", "Pflichtangabe nach § 14 UStG: Nur das erste Feld ausfüllen → Leistungsdatum. Beide Felder → Leistungszeitraum.")), 1),
					n("details", {
						class: "more",
						open: de.value,
						onToggle: t[7] ||= (e) => de.value = e.target.open
					}, [
						n("summary", null, K(d.value ? W(A)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt)") : W(A)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt, Leitweg-ID)")), 1),
						n("div", Pg, [
							n("label", Fg, [n("span", null, K(W(A)("rechnungswerk", "Referenznummer")), 1), Z(n("input", {
								"onUpdate:modelValue": t[2] ||= (e) => N.referenceNumber = e,
								class: "rw-input",
								type: "text",
								readonly: F.value
							}, null, 8, Ig), [[k, N.referenceNumber]])]),
							n("label", Lg, [n("span", null, K(W(A)("rechnungswerk", "Bestellnummer")), 1), Z(n("input", {
								"onUpdate:modelValue": t[3] ||= (e) => N.orderNumber = e,
								class: "rw-input",
								type: "text",
								readonly: F.value
							}, null, 8, Rg), [[k, N.orderNumber]])]),
							d.value ? (X(), U("span", Vg)) : (X(), U("label", zg, [n("span", null, K(W(A)("rechnungswerk", "Käuferreferenz / Leitweg-ID (BT-10)")), 1), Z(n("input", {
								"onUpdate:modelValue": t[4] ||= (e) => N.buyerReference = e,
								class: "rw-input",
								type: "text",
								readonly: F.value,
								placeholder: W(A)("rechnungswerk", "nur für öffentliche Auftraggeber")
							}, null, 8, Bg), [[k, N.buyerReference]])]))
						]),
						n("div", Hg, [
							n("label", Ug, [n("span", null, K(W(A)("rechnungswerk", "Vertragsnummer (BT-12)")), 1), Z(n("input", {
								"onUpdate:modelValue": t[5] ||= (e) => N.contractNumber = e,
								class: "rw-input",
								type: "text",
								readonly: F.value
							}, null, 8, Wg), [[k, N.contractNumber]])]),
							n("label", Gg, [n("span", null, K(W(A)("rechnungswerk", "Objekt-/Projektkennung (BT-18)")), 1), Z(n("input", {
								"onUpdate:modelValue": t[6] ||= (e) => N.projectReference = e,
								class: "rw-input",
								type: "text",
								readonly: F.value
							}, null, 8, Kg), [[k, N.projectReference]])]),
							t[48] ||= n("span", {
								class: "rw-field",
								"aria-hidden": "true"
							}, null, -1)
						])
					], 40, Ng)
				]),
				n("section", qg, [
					n("h3", null, K(W(A)("rechnungswerk", "Empfänger")), 1),
					F.value ? Y("", !0) : (X(), U("div", Jg, [n("label", Yg, [
						n("span", null, K(W(A)("rechnungswerk", "Kunde übernehmen")), 1),
						R(cp, { onSelect: qe }),
						n("span", Xg, K(W(A)("rechnungswerk", "Kunde auswählen, um die Empfängerdaten automatisch zu übernehmen.")), 1)
					])])),
					n("div", Zg, [n("label", Qg, [n("span", null, K(W(A)("rechnungswerk", "Name")), 1), F.value ? (X(), U("input", {
						key: 1,
						class: "rw-input",
						type: "text",
						readonly: "",
						value: N.recipientName
					}, null, 8, $g)) : (X(), z(Gf, {
						key: 0,
						modelValue: N.recipientName,
						"onUpdate:modelValue": t[8] ||= (e) => N.recipientName = e,
						onSelect: Je
					}, null, 8, ["modelValue"]))]), n("label", e_, [n("span", null, K(W(A)("rechnungswerk", "E-Mail")), 1), Z(n("input", {
						"onUpdate:modelValue": t[9] ||= (e) => N.recipientEmail = e,
						class: "rw-input",
						type: "email",
						readonly: F.value
					}, null, 8, t_), [[k, N.recipientEmail]])])]),
					n("div", n_, [n("label", r_, [
						n("span", null, K(W(A)("rechnungswerk", "Adresszusatz")), 1),
						Z(n("input", {
							"onUpdate:modelValue": t[10] ||= (e) => N.recipientAddressAddition = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, i_), [[k, N.recipientAddressAddition]]),
						n("span", a_, K(W(A)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					])]),
					n("div", o_, [
						n("label", s_, [n("span", null, K(W(A)("rechnungswerk", "Straße")), 1), Z(n("input", {
							"onUpdate:modelValue": t[11] ||= (e) => N.recipientAddress = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, c_), [[k, N.recipientAddress]])]),
						n("label", l_, [n("span", null, K(W(A)("rechnungswerk", "PLZ")), 1), Z(n("input", {
							"onUpdate:modelValue": t[12] ||= (e) => N.recipientPostalCode = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, u_), [[k, N.recipientPostalCode]])]),
						n("label", d_, [n("span", null, K(W(A)("rechnungswerk", "Ort")), 1), Z(n("input", {
							"onUpdate:modelValue": t[13] ||= (e) => N.recipientCity = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, f_), [[k, N.recipientCity]])]),
						n("label", p_, [n("span", null, K(W(A)("rechnungswerk", "Land")), 1), R(Zf, {
							modelValue: N.recipientCountry,
							"onUpdate:modelValue": t[14] ||= (e) => N.recipientCountry = e,
							disabled: F.value
						}, null, 8, ["modelValue", "disabled"])])
					]),
					n("div", m_, [
						n("label", h_, [n("span", null, K(W(A)("rechnungswerk", "USt-IdNr. (optional)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[15] ||= (e) => N.recipientVatId = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, g_), [[k, N.recipientVatId]])]),
						n("label", __, [n("span", null, K(W(A)("rechnungswerk", "Ansprechpartner (optional)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[16] ||= (e) => N.recipientContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, v_), [[k, N.recipientContactPerson]])]),
						n("label", y_, [n("span", null, K(W(A)("rechnungswerk", "Telefon (optional)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[17] ||= (e) => N.recipientPhone = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, b_), [[k, N.recipientPhone]])])
					]),
					n("div", x_, [n("label", S_, [n("span", null, K(W(A)("rechnungswerk", "Kundennummer (optional)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[18] ||= (e) => N.recipientCustomerNumber = e,
						class: "rw-input",
						type: "text",
						readonly: F.value
					}, null, 8, C_), [[k, N.recipientCustomerNumber]])]), n("label", w_, [n("span", null, K(W(A)("rechnungswerk", "Lieferantennummer (optional)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[19] ||= (e) => N.supplierNumber = e,
						class: "rw-input",
						type: "text",
						readonly: F.value
					}, null, 8, T_), [[k, N.supplierNumber]])])])
				]),
				n("section", E_, [
					n("h3", null, K(d.value ? W(A)("rechnungswerk", "Ansprechpartner (für dieses Angebot)") : W(A)("rechnungswerk", "Ansprechpartner (für diese Rechnung)")), 1),
					n("div", D_, [
						n("label", O_, [n("span", null, K(W(A)("rechnungswerk", "Name")), 1), Z(n("input", {
							"onUpdate:modelValue": t[20] ||= (e) => N.sellerContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, k_), [[k, N.sellerContactPerson]])]),
						n("label", A_, [n("span", null, K(W(A)("rechnungswerk", "Telefon")), 1), Z(n("input", {
							"onUpdate:modelValue": t[21] ||= (e) => N.sellerContactPhone = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, j_), [[k, N.sellerContactPhone]])]),
						n("label", M_, [n("span", null, K(W(A)("rechnungswerk", "E-Mail")), 1), Z(n("input", {
							"onUpdate:modelValue": t[22] ||= (e) => N.sellerContactEmail = e,
							class: "rw-input",
							type: "email",
							readonly: F.value
						}, null, 8, N_), [[k, N.sellerContactEmail]])])
					]),
					n("p", P_, K(d.value ? W(A)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für dieses Angebot änderbar; leer lassen → Firmenkontakt.") : W(A)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für diese Rechnung änderbar; leer lassen → Firmenkontakt.")), 1)
				]),
				n("section", F_, [n("div", I_, [n("h3", null, K(W(A)("rechnungswerk", "Anrede & Einleitung")), 1), !F.value && h.value.length > 0 ? (X(), z(W(ue), {
					key: 0,
					menuName: W(A)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: P(() => [R(vo, { size: 18 })]),
					default: P(() => [(X(!0), U(I, null, u(h.value, (e) => (X(), z(W(ne), {
						key: e.id,
						onClick: (t) => v(e)
					}, {
						default: P(() => [H(K(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : Y("", !0)]), n("label", L_, [n("span", null, K(W(A)("rechnungswerk", "Anrede & Einleitung")), 1), Z(n("textarea", {
					"onUpdate:modelValue": t[23] ||= (e) => N.greeting = e,
					class: "rw-input",
					rows: "3",
					readonly: F.value,
					placeholder: W(A)("rechnungswerk", "Anrede und Einleitung – Vorgabe aus den Textbausteinen")
				}, null, 8, R_), [[k, N.greeting]])])]),
				n("section", z_, [n("h3", null, K(W(A)("rechnungswerk", "Positionen")), 1), R(Zp, {
					items: te.value,
					"onUpdate:items": t[24] ||= (e) => te.value = e,
					products: W(s).products,
					readonly: F.value,
					smallBusiness: W(c).settings?.smallBusiness ?? !1,
					specialTaxCase: N.specialTaxCase,
					defaultTaxRateBp: W(c).settings?.defaultTaxRateBp ?? 1900
				}, null, 8, [
					"items",
					"products",
					"readonly",
					"smallBusiness",
					"specialTaxCase",
					"defaultTaxRateBp"
				])]),
				n("section", B_, [
					n("h3", null, K(W(A)("rechnungswerk", "Steuer & Summen")), 1),
					n("div", V_, [n("label", H_, [n("span", null, K(W(A)("rechnungswerk", "Steuerfall")), 1), Z(n("select", {
						"onUpdate:modelValue": t[25] ||= (e) => N.specialTaxCase = e,
						class: "rw-input",
						disabled: F.value
					}, [
						n("option", W_, K(W(A)("rechnungswerk", "Regelbesteuerung")), 1),
						n("option", G_, K(W(A)("rechnungswerk", "Reverse Charge (§ 13b – Steuerschuldnerschaft des Leistungsempfängers)")), 1),
						n("option", K_, K(W(A)("rechnungswerk", "Innergemeinschaftliche Lieferung (steuerfrei)")), 1),
						n("option", q_, K(W(A)("rechnungswerk", "Ausfuhrlieferung Drittland (steuerfrei)")), 1),
						n("option", J_, K(W(A)("rechnungswerk", "Steuerfrei im Inland (z. B. § 4 UStG)")), 1)
					], 8, U_), [[C, N.specialTaxCase]])]), t[49] ||= n("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)]),
					N.specialTaxCase === "exempt_domestic" ? (X(), U("div", Y_, [n("label", X_, [n("span", null, K(W(A)("rechnungswerk", "Befreiungsgrund")), 1), Z(n("input", {
						"onUpdate:modelValue": t[26] ||= (e) => N.taxExemptionReason = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						disabled: F.value
					}, null, 8, Z_), [[k, N.taxExemptionReason]])]), t[50] ||= n("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)])) : Y("", !0),
					N.specialTaxCase === "" ? Y("", !0) : (X(), z(W($), {
						key: 1,
						type: "info",
						text: W(A)("rechnungswerk", "Für diesen Steuerfall wird keine Umsatzsteuer berechnet (0 %). Ein entsprechender Hinweis erscheint auf der Rechnung.")
					}, null, 8, ["text"])),
					n("div", Q_, [n("label", $_, [n("span", null, K(W(A)("rechnungswerk", "Rundungsausgleich")), 1), Z(n("input", {
						"onUpdate:modelValue": t[27] ||= (e) => N.roundingAdjustmentCents = e,
						class: "rw-input",
						type: "number",
						step: "0.01",
						readonly: F.value,
						placeholder: W(A)("rechnungswerk", "z. B. 0,01 für einen festen Endbetrag")
					}, null, 8, e1), [[k, N.roundingAdjustmentCents]])]), t[51] ||= n("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)]),
					Le.value ? (X(), z(W($), {
						key: 2,
						type: "error",
						text: W(A)("rechnungswerk", "Der Rundungsausgleich muss zwischen -0,99 € und 0,99 € liegen.")
					}, null, 8, ["text"])) : Y("", !0),
					n("div", t1, [n("div", n1, [
						n("div", r1, [n("span", null, K(W(A)("rechnungswerk", "Zwischensumme (netto)")), 1), n("strong", null, K(W(fd)(Re.value.subtotalCents)), 1)]),
						(X(!0), U(I, null, u(Re.value.taxBreakdown, (e) => (X(), U("div", {
							key: e.rateBp,
							class: "rw-kpi-row rw-kpi-row--muted"
						}, [n("span", null, K(W(A)("rechnungswerk", "USt {rate}", { rate: W(pd)(e.rateBp) })) + " (" + K(W(fd)(e.netCents)) + ")", 1), n("span", null, K(W(fd)(e.taxCents)), 1)]))), 128)),
						Re.value.roundingAdjustmentCents === 0 ? Y("", !0) : (X(), U("div", i1, [n("span", null, K(W(A)("rechnungswerk", "Gesamtbetrag")), 1), n("strong", null, K(W(fd)(Re.value.subtotalCents + ze.value)), 1)])),
						Re.value.roundingAdjustmentCents === 0 ? Y("", !0) : (X(), U("div", a1, [n("span", null, K(W(A)("rechnungswerk", "Rundungsausgleich")), 1), n("span", null, K(W(fd)(Re.value.roundingAdjustmentCents)), 1)])),
						n("div", o1, [n("span", null, K(Re.value.roundingAdjustmentCents === 0 ? W(A)("rechnungswerk", "Gesamt (brutto)") : W(A)("rechnungswerk", "Zahlbetrag")), 1), n("strong", null, K(W(fd)(Re.value.totalCents)), 1)])
					])])
				]),
				d.value ? (X(), U("section", h1, [
					n("h3", null, K(W(A)("rechnungswerk", "Gültigkeit")), 1),
					n("div", g1, [n("label", _1, [n("span", null, K(W(A)("rechnungswerk", "Gültig bis")), 1), Z(n("input", {
						"onUpdate:modelValue": t[34] ||= (e) => N.validUntil = e,
						class: "rw-input",
						type: "date",
						readonly: F.value
					}, null, 8, v1), [[k, N.validUntil]])]), n("label", y1, [n("span", b1, [Z(n("input", {
						"onUpdate:modelValue": t[35] ||= (e) => N.offerFreeform = e,
						type: "checkbox",
						disabled: F.value
					}, null, 8, x1), [[ke, N.offerFreeform]]), H(" " + K(W(A)("rechnungswerk", "Freibleibendes Angebot (unverbindlich)")), 1)])])]),
					n("p", S1, K(W(A)("rechnungswerk", "„Gültig bis“ setzt eine klare Annahmefrist (§ 148 BGB). „Freibleibend“ (§ 145 BGB) kennzeichnet das Angebot als unverbindlich – ein entsprechender Hinweis erscheint auf dem PDF.")), 1)
				])) : (X(), U("section", s1, [
					n("h3", null, K(W(A)("rechnungswerk", "Zahlungsbedingungen")), 1),
					pe.value ? (X(), z(hh, {
						key: 0,
						method: N.paymentMethod,
						"onUpdate:method": t[28] ||= (e) => N.paymentMethod = e,
						mandateId: N.mandateId,
						"onUpdate:mandateId": t[29] ||= (e) => N.mandateId = e,
						paymentTermDays: N.paymentTermDays,
						"onUpdate:paymentTermDays": t[30] ||= (e) => N.paymentTermDays = e,
						discountTerms: N.discountTerms,
						"onUpdate:discountTerms": t[31] ||= (e) => N.discountTerms = e,
						customerId: N.customerId,
						prenoticeDays: W(c).settings?.sepaPrenoticeDays ?? 14,
						readonly: F.value,
						directDebit: S.value?.directDebit ?? null,
						canRecordReturn: W(le).info?.canEdit === !0,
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
					])) : Y("", !0),
					n("div", c1, [
						n("label", l1, [n("span", null, K(W(A)("rechnungswerk", "Zahlungsziel (Tage)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[32] ||= (e) => N.paymentTermDays = e,
							class: "rw-input",
							type: "number",
							min: "0",
							step: "1",
							readonly: F.value
						}, null, 8, u1), [[k, N.paymentTermDays]])]),
						n("label", d1, [n("span", null, K(W(A)("rechnungswerk", "Fällig am")), 1), n("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: ve.value || "—"
						}, null, 8, f1)]),
						N.paymentMethod === "sepa_dd" ? Y("", !0) : (X(), U("label", p1, [n("span", null, K(W(A)("rechnungswerk", "Skonto")), 1), Z(n("input", {
							"onUpdate:modelValue": t[33] ||= (e) => N.discountTerms = e,
							class: "rw-input",
							type: "text",
							readonly: F.value,
							placeholder: W(A)("rechnungswerk", "z. B. 2 % bei Zahlung bis\xA0…")
						}, null, 8, m1), [[k, N.discountTerms]])]))
					]),
					ye.value ? (X(), z(W($), {
						key: 1,
						type: "warning",
						text: W(A)("rechnungswerk", "Das Zahlungsziel ist kürzer als die Vorabankündigungsfrist von {days} Tagen. So lässt sich die Lastschrift-Rechnung nicht festschreiben.", { days: W(c).settings?.sepaPrenoticeDays ?? 14 })
					}, null, 8, ["text"])) : Y("", !0)
				])),
				n("section", C1, [n("div", w1, [n("h3", null, K(W(A)("rechnungswerk", "Schlusstext")), 1), !F.value && _.value.length > 0 ? (X(), z(W(ue), {
					key: 0,
					menuName: W(A)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: P(() => [R(vo, { size: 18 })]),
					default: P(() => [(X(!0), U(I, null, u(_.value, (e) => (X(), z(W(ne), {
						key: e.id,
						onClick: (t) => y(e)
					}, {
						default: P(() => [H(K(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : Y("", !0)]), n("label", T1, [n("span", null, K(W(A)("rechnungswerk", "Schlusstext / Anmerkungen")), 1), Z(n("textarea", {
					"onUpdate:modelValue": t[36] ||= (e) => N.extraText = e,
					class: "rw-input",
					rows: "3",
					readonly: F.value,
					placeholder: W(A)("rechnungswerk", "Schlusstext – Vorgabe aus den Textbausteinen")
				}, null, 8, E1), [[k, N.extraText]])])]),
				!F.value || w.value.length > 0 ? (X(), U("section", D1, [
					n("h3", null, K(d.value ? W(A)("rechnungswerk", "Notizen / Hinweise auf dem Angebot") : W(A)("rechnungswerk", "Notizen / Hinweise auf der Rechnung")), 1),
					(X(!0), U(I, null, u(w.value, (e, t) => (X(), U("div", {
						key: t,
						class: "rw-note-row"
					}, [Z(n("input", {
						"onUpdate:modelValue": (e) => w.value[t] = e,
						class: "rw-input",
						type: "text",
						readonly: F.value,
						"aria-label": W(A)("rechnungswerk", "Notiz {index}", { index: t + 1 })
					}, null, 8, O1), [[k, w.value[t]]]), F.value ? Y("", !0) : (X(), z(W(V), {
						key: 0,
						variant: "tertiary",
						"aria-label": W(A)("rechnungswerk", "Notiz entfernen"),
						onClick: (e) => Ke(t)
					}, {
						icon: P(() => [R(sf, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"]))]))), 128)),
					F.value ? Y("", !0) : (X(), z(W(V), {
						key: 0,
						variant: "tertiary",
						onClick: Ge
					}, {
						icon: P(() => [R(rl, { size: 20 })]),
						default: P(() => [H(" " + K(W(A)("rechnungswerk", "Notiz hinzufügen")), 1)]),
						_: 1
					})),
					n("p", k1, K(d.value ? W(A)("rechnungswerk", "Erscheint als Freitext auf dem Angebot – kein strukturiertes Datenfeld.") : W(A)("rechnungswerk", "Erscheint als Freitext auf der Rechnung und in der E-Rechnung (Notiz, BT-22) – kein strukturiertes Datenfeld.")), 1)
				])) : Y("", !0),
				n("section", A1, [n("h3", null, K(W(A)("rechnungswerk", "Anhänge für den Kundenversand")), 1), S.value ? (X(), z(Lm, {
					key: 0,
					kind: d.value ? "quote" : "invoice",
					documentId: S.value.id
				}, null, 8, ["kind", "documentId"])) : (X(), U("p", j1, K(W(A)("rechnungswerk", "Anhänge lassen sich nach dem ersten Speichern hinzufügen.")), 1))]),
				S.value ? (X(), U("section", M1, [n("h3", null, K(W(A)("rechnungswerk", "Verlauf")), 1), R(Hh, {
					documentId: S.value.id,
					refreshKey: ee.value
				}, null, 8, ["documentId", "refreshKey"])])) : Y("", !0),
				n("div", N1, [F.value ? S.value ? (X(), U(I, { key: 1 }, [
					R(W(V), { onClick: mt }, {
						icon: P(() => [R(ll, { size: 20 })]),
						default: P(() => [H(" " + K(W(A)("rechnungswerk", "PDF herunterladen")), 1)]),
						_: 1
					}),
					R(W(V), {
						variant: d.value ? "secondary" : "primary",
						disabled: ie.value,
						onClick: t[38] ||= (e) => oe.value = !0
					}, {
						icon: P(() => [R(pf, { size: 20 })]),
						default: P(() => [H(" " + K(W(A)("rechnungswerk", "An Kunde senden")), 1)]),
						_: 1
					}, 8, ["variant", "disabled"]),
					d.value ? Y("", !0) : (X(), z(W(V), {
						key: 0,
						onClick: pt
					}, {
						icon: P(() => [R(Io, { size: 20 })]),
						default: P(() => [H(" " + K(W(A)("rechnungswerk", "E-Rechnung prüfen")), 1)]),
						_: 1
					})),
					Ae.value ? (X(), z(W(V), {
						key: 1,
						disabled: ae.value,
						onClick: Tt
					}, {
						icon: P(() => [R(yf, { size: 20 })]),
						default: P(() => [H(" " + K(W(A)("rechnungswerk", "An DATEV senden")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0),
					S.value.invoiceType === "invoice" && S.value.status === "committed" ? (X(), z(W(V), {
						key: 2,
						variant: "error",
						disabled: O.value,
						onClick: st
					}, {
						default: P(() => [H(K(W(A)("rechnungswerk", "Stornieren")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0),
					d.value ? (X(), U(I, { key: 3 }, [
						ft.value ? (X(), z(W(V), {
							key: 0,
							disabled: O.value,
							onClick: gt
						}, {
							icon: P(() => [R(hu, { size: 20 })]),
							default: P(() => [H(" " + K(W(A)("rechnungswerk", "Annehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0),
						ft.value ? (X(), z(W(V), {
							key: 1,
							disabled: O.value,
							onClick: G
						}, {
							icon: P(() => [R(xu, { size: 20 })]),
							default: P(() => [H(" " + K(W(A)("rechnungswerk", "Ablehnen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0),
						ut.value ? (X(), z(W(V), {
							key: 2,
							disabled: O.value,
							onClick: lt
						}, {
							icon: P(() => [R(Lf, { size: 20 })]),
							default: P(() => [H(" " + K(W(A)("rechnungswerk", "Revidieren")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0),
						dt.value ? (X(), z(W(V), {
							key: 3,
							variant: "primary",
							disabled: O.value,
							onClick: ct
						}, {
							icon: P(() => [R(jf, { size: 20 })]),
							default: P(() => [H(" " + K(W(A)("rechnungswerk", "In Rechnung übernehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0)
					], 64)) : Y("", !0)
				], 64)) : Y("", !0) : (X(), U(I, { key: 0 }, [
					R(W(V), {
						disabled: O.value,
						onClick: t[37] ||= (e) => tt()
					}, {
						default: P(() => [H(K(W(A)("rechnungswerk", "Speichern")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					R(W(V), {
						disabled: O.value,
						onClick: nt
					}, {
						icon: P(() => [R(Tf, { size: 20 })]),
						default: P(() => [H(" " + K(W(A)("rechnungswerk", "Vorschau")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					R(W(V), {
						variant: "primary",
						disabled: O.value,
						onClick: at
					}, {
						icon: P(() => [R(os, { size: 20 })]),
						default: P(() => [H(" " + K(W(A)("rechnungswerk", "Festschreiben")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					S.value ? (X(), z(W(V), {
						key: 0,
						variant: "error",
						disabled: O.value,
						onClick: ot
					}, {
						default: P(() => [H(K(W(A)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0)
				], 64))]),
				R(em, {
					open: j.value === "finalize",
					name: d.value ? W(A)("rechnungswerk", "Angebot festschreiben") : W(A)("rechnungswerk", "Rechnung festschreiben"),
					message: Ne.value,
					confirmLabel: W(A)("rechnungswerk", "Festschreiben"),
					onClose: t[39] ||= (e) => j.value = null,
					onConfirm: ht
				}, {
					default: P(() => [Me.value ? (X(), z(W($), {
						key: 0,
						type: "warning",
						heading: W(A)("rechnungswerk", "Hinweis zur E-Rechnung"),
						text: W(A)("rechnungswerk", "Es ist weder eine USt-IdNr. noch eine Registernummer hinterlegt. Die Rechnung ist steuerlich in Ordnung, Prüfprogramme beim Empfänger melden aber einen Fehler und können sie zurückweisen.")
					}, null, 8, ["heading", "text"])) : Y("", !0)]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				R(em, {
					open: j.value === "delete",
					name: d.value ? W(A)("rechnungswerk", "Angebot löschen") : W(A)("rechnungswerk", "Entwurf löschen"),
					message: d.value ? W(A)("rechnungswerk", "Diesen Angebots-Entwurf wirklich löschen?") : W(A)("rechnungswerk", "Diesen Entwurf wirklich löschen?"),
					confirmLabel: W(A)("rechnungswerk", "Löschen"),
					destructive: "",
					onClose: t[40] ||= (e) => j.value = null,
					onConfirm: bt
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				R(em, {
					open: j.value === "cancel",
					name: W(A)("rechnungswerk", "Rechnung stornieren"),
					message: W(A)("rechnungswerk", "Es wird ein Stornobeleg erstellt und diese Rechnung als storniert markiert. Fortfahren?"),
					confirmLabel: W(A)("rechnungswerk", "Stornorechnung erstellen"),
					destructive: "",
					onClose: t[41] ||= (e) => j.value = null,
					onConfirm: wt
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				R(_h, {
					open: j.value === "debitReturn",
					number: S.value?.number ?? null,
					sequenceType: null,
					onClose: t[42] ||= (e) => j.value = null,
					onConfirm: Ct
				}, null, 8, ["open", "number"]),
				R(em, {
					open: j.value === "convert",
					name: W(A)("rechnungswerk", "In Rechnung übernehmen"),
					message: W(A)("rechnungswerk", "Aus diesem Angebot wird ein neuer Rechnungs-Entwurf mit denselben Positionen erstellt. Das Angebot wird als „übernommen“ markiert. Fortfahren?"),
					confirmLabel: W(A)("rechnungswerk", "Rechnung erstellen"),
					onClose: t[43] ||= (e) => j.value = null,
					onConfirm: vt
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				R(em, {
					open: j.value === "revise",
					name: W(A)("rechnungswerk", "Angebot revidieren"),
					message: W(A)("rechnungswerk", "Es wird eine überarbeitbare Kopie als neue Angebots-Revision erstellt. Beim Festschreiben erhält sie eine Revisionsnummer (z. B. AN-…-1) und dieses Angebot wird als „revidiert“ markiert. Fortfahren?"),
					confirmLabel: W(A)("rechnungswerk", "Revision erstellen"),
					onClose: t[44] ||= (e) => j.value = null,
					onConfirm: yt
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				R(em, {
					open: j.value === "leave",
					name: W(A)("rechnungswerk", "Ungespeicherte Änderungen"),
					message: W(A)("rechnungswerk", "Deine Änderungen sind noch nicht gespeichert. Wenn du die Seite verlässt, gehen sie verloren."),
					cancelLabel: W(A)("rechnungswerk", "Weiter bearbeiten"),
					confirmLabel: W(A)("rechnungswerk", "Verwerfen"),
					destructive: "",
					onClose: t[45] ||= (e) => $e(!1),
					onConfirm: t[46] ||= (e) => $e(!0)
				}, null, 8, [
					"open",
					"name",
					"message",
					"cancelLabel",
					"confirmLabel"
				]),
				R(Xm, {
					open: oe.value,
					invoice: S.value,
					defaultBody: Pe.value,
					saving: ie.value,
					kind: d.value ? "quote" : "invoice",
					onClose: t[47] ||= (e) => oe.value = !1,
					onSend: q
				}, null, 8, [
					"open",
					"invoice",
					"defaultBody",
					"saving",
					"kind"
				]),
				R(W(_t), {
					open: se.value,
					name: W(A)("rechnungswerk", "Vorschau (Entwurf)"),
					size: "large",
					"onUpdate:open": it
				}, {
					default: P(() => [ce.value ? (X(), U("iframe", {
						key: 0,
						src: ce.value,
						class: "preview-frame",
						title: W(A)("rechnungswerk", "Vorschau (Entwurf)")
					}, null, 8, P1)) : Y("", !0)]),
					_: 1
				}, 8, ["open", "name"])
			]);
		};
	}
}), [["__scopeId", "data-v-42f14d03"]]), I1 = { class: "rw-view" }, L1 = { class: "rw-view__head" }, R1 = { key: 2 }, z1 = { class: "rw-filterbar" }, B1 = ["onClick"], V1 = { class: "rw-chip__n" }, H1 = { class: "rw-table-wrap" }, U1 = { class: "rw-table" }, W1 = { class: "num" }, G1 = ["onClick"], K1 = { class: "rw-status-cell" }, q1 = { class: "rw-qstatus-text" }, J1 = { class: "rw-nowrap" }, Y1 = { class: "num" }, X1 = { class: "rw-col-actions" }, Z1 = { class: "rw-actions" }, Q1 = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "QuotesView",
	setup(e) {
		let t = ei(), r = rg(), i = E(""), a = [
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
		], o = E("all"), s = (e) => e.quoteStatus === "open" || e.quoteStatus === "expired", c = M(() => {
			let e = {
				all: r.quotes.length,
				open: 0,
				accepted: 0,
				rejected: 0,
				converted: 0
			};
			for (let t of r.quotes) s(t) && e.open++, t.quoteStatus === "accepted" && e.accepted++, t.quoteStatus === "rejected" && e.rejected++, t.quoteStatus === "converted" && e.converted++;
			return e;
		}), l = M(() => {
			switch (o.value) {
				case "open": return r.quotes.filter(s);
				case "accepted": return r.quotes.filter((e) => e.quoteStatus === "accepted");
				case "rejected": return r.quotes.filter((e) => e.quoteStatus === "rejected");
				case "converted": return r.quotes.filter((e) => e.quoteStatus === "converted");
				default: return r.quotes;
			}
		}), d = (e) => e.status === "committed" && (e.quoteStatus === "open" || e.quoteStatus === "expired" || e.quoteStatus === "accepted"), f = {
			draft: xl,
			open: zl,
			expired: Zl,
			accepted: Nl,
			rejected: Dl,
			converted: jf,
			superseded: Lf
		}, m = (e) => e ? f[e] ?? xl : xl, h = (e) => e ? A("rechnungswerk", Ku[e] ?? e) : "";
		function g(e) {
			return e ? (e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e)).toLocaleDateString() : "—";
		}
		Ht(() => {
			r.fetchAll().catch((e) => {
				i.value = e.message ?? A("rechnungswerk", "Laden fehlgeschlagen");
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
			tg(e);
		}
		async function b(e) {
			i.value = "";
			try {
				let n = await r.convert(e);
				t.push({
					name: "invoice-detail",
					params: { id: String(n.id) }
				});
			} catch (e) {
				i.value = e.message ?? A("rechnungswerk", "Übernahme fehlgeschlagen");
			}
		}
		return (e, t) => (X(), U("div", I1, [
			n("div", L1, [n("h2", null, K(W(A)("rechnungswerk", "Angebote")), 1), R(W(V), {
				variant: "primary",
				onClick: _
			}, {
				icon: P(() => [R(rl, { size: 20 })]),
				default: P(() => [H(" " + K(W(A)("rechnungswerk", "Neues Angebot")), 1)]),
				_: 1
			})]),
			i.value ? (X(), z(W($), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : Y("", !0),
			!W(r).loading && W(r).quotes.length === 0 ? (X(), z(W(ge), {
				key: 1,
				name: W(A)("rechnungswerk", "Noch keine Angebote"),
				description: W(A)("rechnungswerk", "Lege dein erstes Angebot an.")
			}, {
				icon: P(() => [R($a, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : W(r).quotes.length > 0 ? (X(), U("div", R1, [n("div", z1, [(X(), U(I, null, u(a, (e) => n("button", {
				key: e.key,
				class: J(["rw-chip", { "rw-chip--active": o.value === e.key }]),
				onClick: (t) => o.value = e.key
			}, [H(K(W(A)("rechnungswerk", e.label)) + " ", 1), n("span", V1, K(c.value[e.key]), 1)], 10, B1)), 64))]), n("div", H1, [n("table", U1, [n("thead", null, [n("tr", null, [
				n("th", null, K(W(A)("rechnungswerk", "Status")), 1),
				n("th", null, K(W(A)("rechnungswerk", "Nummer")), 1),
				n("th", null, K(W(A)("rechnungswerk", "Empfänger")), 1),
				n("th", null, K(W(A)("rechnungswerk", "Datum")), 1),
				n("th", null, K(W(A)("rechnungswerk", "Gültig bis")), 1),
				n("th", W1, K(W(A)("rechnungswerk", "Brutto")), 1),
				t[0] ||= n("th", { class: "rw-col-actions" }, null, -1)
			])]), n("tbody", null, [(X(!0), U(I, null, u(l.value, (e) => (X(), U("tr", {
				key: e.id,
				class: J(["rw-row-clickable", { "rw-row--overdue": e.quoteStatus === "expired" }]),
				onClick: (t) => v(e.id)
			}, [
				n("td", null, [n("span", K1, [(X(), z(p(m(e.quoteStatus)), {
					size: 20,
					class: J(["rw-sicon", `rw-qsicon--${e.quoteStatus}`]),
					title: h(e.quoteStatus)
				}, null, 8, ["class", "title"])), n("span", q1, K(h(e.quoteStatus)), 1)])]),
				n("td", J1, K(e.number ?? W(A)("rechnungswerk", "(Entwurf)")), 1),
				n("td", null, K(e.recipientName ?? "—"), 1),
				n("td", null, K(g(e.issueDate ?? e.createdAt)), 1),
				n("td", null, [n("span", { class: J({ "rw-amt-overdue": e.quoteStatus === "expired" }) }, K(g(e.validUntil)), 3)]),
				n("td", Y1, K(W(fd)(e.totalCents)), 1),
				n("td", X1, [n("div", Z1, [d(e) ? (X(), z(W(V), {
					key: 0,
					variant: "tertiary",
					"aria-label": W(A)("rechnungswerk", "In Rechnung übernehmen"),
					title: W(A)("rechnungswerk", "In Rechnung übernehmen"),
					onClick: Pe((t) => b(e.id), ["stop"])
				}, {
					icon: P(() => [R(jf, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])) : Y("", !0), e.status === "draft" ? Y("", !0) : (X(), z(W(V), {
					key: 1,
					variant: "tertiary",
					"aria-label": W(A)("rechnungswerk", "PDF herunterladen"),
					title: W(A)("rechnungswerk", "PDF herunterladen"),
					onClick: Pe((t) => y(e.id), ["stop"])
				}, {
					icon: P(() => [R(ll, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				]))])])
			], 10, G1))), 128))])])])])) : Y("", !0)
		]));
	}
}), [["__scopeId", "data-v-c26e3d67"]]), $1 = {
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
}, e0 = ["aria-hidden", "aria-label"], t0 = [
	"fill",
	"width",
	"height"
], n0 = { key: 0 };
function r0(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", n0, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" }, null, -1)], 8, t0))], 16, e0);
}
var i0 = /*#__PURE__*/ Q($1, [["render", r0]]), a0 = {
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
}, o0 = ["aria-hidden", "aria-label"], s0 = [
	"fill",
	"width",
	"height"
], c0 = { key: 0 };
function l0(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", c0, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" }, null, -1)], 8, s0))], 16, o0);
}
var u0 = /*#__PURE__*/ Q(a0, [["render", l0]]), d0 = {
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
}, f0 = ["aria-hidden", "aria-label"], p0 = [
	"fill",
	"width",
	"height"
], m0 = { key: 0 };
function h0(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", m0, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2M15 16L13 20H10L12 16H9V11H15V16M13 9V3.5L18.5 9H13Z" }, null, -1)], 8, p0))], 16, f0);
}
var g0 = /*#__PURE__*/ Q(d0, [["render", h0]]), _0 = {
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
}, v0 = ["aria-hidden", "aria-label"], y0 = [
	"fill",
	"width",
	"height"
], b0 = { key: 0 };
function x0(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", b0, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z" }, null, -1)], 8, y0))], 16, v0);
}
var S0 = /*#__PURE__*/ Q(_0, [["render", x0]]), C0 = (e) => "?" + new URLSearchParams({
	from: e.from,
	to: e.to,
	basis: e.basis
}).toString(), w0 = (e) => Zs("/reports" + C0(e)), T0 = (e, t) => {
	let n = document.createElement("a");
	n.href = Ys(`/reports/${e}`) + C0(t), n.download = "", n.rel = "noopener", n.style.display = "none", document.body.appendChild(n), n.click(), n.remove();
};
// src/utils/reportPeriod.ts
function E0(e) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${String(e.getFullYear()).padStart(4, "0")}-${t}-${n}`;
}
function D0(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r, 12);
}
function O0(e, t) {
	let n = t.getFullYear(), r = t.getMonth();
	switch (e) {
		case "year": return {
			from: E0(new Date(n, 0, 1, 12)),
			to: E0(new Date(n, 11, 31, 12))
		};
		case "quarter": {
			let e = r - r % 3;
			return {
				from: E0(new Date(n, e, 1, 12)),
				to: E0(new Date(n, e + 3, 0, 12))
			};
		}
		case "month": return {
			from: E0(new Date(n, r, 1, 12)),
			to: E0(new Date(n, r + 1, 0, 12))
		};
		case "week": {
			let e = (t.getDay() + 6) % 7, i = new Date(n, r, t.getDate() - e, 12), a = new Date(i.getFullYear(), i.getMonth(), i.getDate() + 6, 12);
			return {
				from: E0(i),
				to: E0(a)
			};
		}
	}
}
function k0(e, t, n) {
	let r = D0(t.from);
	switch (e) {
		case "year": return O0(e, new Date(r.getFullYear() + n, 0, 1, 12));
		case "quarter": return O0(e, new Date(r.getFullYear(), r.getMonth() + 3 * n, 1, 12));
		case "month": return O0(e, new Date(r.getFullYear(), r.getMonth() + n, 1, 12));
		case "week": return O0(e, new Date(r.getFullYear(), r.getMonth(), r.getDate() + 7 * n, 12));
	}
}
function A0(e) {
	let t = new Date(e.getFullYear(), e.getMonth(), e.getDate() + 3 - (e.getDay() + 6) % 7, 12), n = t.getFullYear(), r = new Date(n, 0, 1, 12), i = Math.round((t.getTime() - r.getTime()) / 864e5);
	return {
		week: Math.floor(i / 7) + 1,
		year: n
	};
}
function j0(e) {
	return Math.floor(e.getMonth() / 3) + 1;
}
// src/views/ReportsView.vue?vue&type=script&setup=true&lang.ts
var M0 = { class: "rw-view" }, N0 = { class: "rw-view__head" }, P0 = { class: "rw-toolbar" }, F0 = ["aria-label"], I0 = ["aria-pressed", "onClick"], L0 = ["aria-label"], R0 = ["aria-pressed", "onClick"], z0 = {
	key: 0,
	class: "rw-toolbar__nav"
}, B0 = ["aria-label"], V0 = ["aria-label"], H0 = {
	key: 1,
	class: "rw-toolbar__nav"
}, U0 = {
	class: "rw-period",
	"aria-live": "polite"
}, W0 = { class: "rw-period__label" }, G0 = { class: "rw-hint" }, K0 = { class: "rw-hint" }, q0 = ["aria-busy"], J0 = { class: "rw-kpi" }, Y0 = { class: "rw-kpi__lab" }, X0 = { class: "rw-kpi__num" }, Z0 = { class: "rw-kpi" }, Q0 = { class: "rw-kpi__lab" }, $0 = { class: "rw-kpi__num" }, ev = { class: "rw-kpi" }, tv = { class: "rw-kpi__lab" }, nv = { class: "rw-kpi__num" }, rv = { class: "rw-kpi" }, iv = { class: "rw-kpi__lab" }, av = { class: "rw-kpi__num" }, ov = ["aria-busy"], sv = { class: "rw-section" }, cv = { class: "rw-table-wrap" }, lv = { class: "rw-table" }, uv = { class: "num" }, dv = { class: "num" }, fv = { class: "num" }, pv = { class: "num" }, mv = { class: "num" }, hv = { class: "num" }, gv = { class: "rw-report-sum" }, _v = { class: "num" }, vv = { class: "num" }, yv = { class: "num" }, bv = {
	key: 0,
	class: "rw-section"
}, xv = { class: "rw-table-wrap" }, Sv = { class: "rw-table" }, Cv = { class: "num" }, wv = { class: "num" }, Tv = { class: "num" }, Ev = { class: "num" }, Dv = { class: "num" }, Ov = { class: "num" }, kv = { class: "num" }, Av = { class: "num" }, jv = { class: "rw-section" }, Mv = { class: "rw-table-wrap" }, Nv = { class: "rw-table" }, Pv = { class: "num" }, Fv = { class: "num" }, Iv = { class: "num" }, Lv = ["onClick"], Rv = {
	key: 0,
	class: "rw-pill"
}, zv = {
	key: 1,
	class: "rw-pill"
}, Bv = {
	key: 0,
	class: "rw-subline"
}, Vv = { class: "num" }, Hv = { class: "num" }, Uv = { class: "num" }, Wv = /* @__PURE__ */ G({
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
		}], i = ei(), a = nd(), o = E(/* @__PURE__ */ new Date()), s = E("year"), c = E("issue"), l = E(O0("year", o.value)), d = E(l.value.from), p = E(l.value.to), m = E(null), h = E(!1), g = E(""), _ = M(() => s.value === "custom" ? !d.value || !p.value || d.value > p.value ? null : {
			from: d.value,
			to: p.value,
			basis: c.value
		} : {
			...l.value,
			basis: c.value
		}), v = M(() => s.value === "custom" && !!d.value && !!p.value && d.value > p.value), y = M(() => _.value !== null && !!m.value && m.value.rows.length > 0);
		function b(e) {
			e === "custom" ? s.value !== "custom" && (d.value = l.value.from, p.value = l.value.to) : l.value = O0(e, o.value), s.value = e;
		}
		function x(e) {
			s.value !== "custom" && (l.value = k0(s.value, l.value, e));
		}
		let S = M(() => s.value === "custom" || l.value.from === O0(s.value, o.value).from), C = (e) => D0(e).toLocaleDateString();
		function ee(e) {
			return D0(`${e}-01`).toLocaleDateString(void 0, {
				month: "long",
				year: "numeric"
			});
		}
		let te = M(() => {
			let e = D0(l.value.from);
			switch (s.value) {
				case "year": return String(e.getFullYear());
				case "quarter": return A("rechnungswerk", "{quarter}. Quartal {year}", {
					quarter: String(j0(e)),
					year: String(e.getFullYear())
				});
				case "month": return ee(l.value.from.slice(0, 7));
				case "week": {
					let { week: t, year: n } = A0(e);
					return A("rechnungswerk", "KW {week}/{year}", {
						week: String(t),
						year: String(n)
					});
				}
				default: return "";
			}
		}), w = M(() => `${C(l.value.from)} – ${C(l.value.to)}`), re = M(() => c.value === "payment" ? A("rechnungswerk", "Was im Zeitraum bezahlt wurde (Ist-Versteuerung, EÜR).") : A("rechnungswerk", "Was im Zeitraum in Rechnung gestellt wurde, Stornos abgezogen.")), D = M(() => c.value === "payment" ? A("rechnungswerk", "In diesem Zeitraum ist keine Rechnung als bezahlt markiert.") : A("rechnungswerk", "In diesem Zeitraum wurde keine Rechnung festgeschrieben.")), O = 0;
		async function ie() {
			let e = _.value;
			if (e === null) return;
			let t = ++O;
			h.value = !0, g.value = "";
			try {
				let n = await w0(e);
				t === O && (m.value = n);
			} catch (e) {
				t === O && (m.value = null, g.value = e.message ?? A("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				t === O && (h.value = !1);
			}
		}
		Ht(async () => {
			try {
				await a.fetch();
			} catch {}
			let e = a.settings?.today;
			e && (o.value = D0(e), s.value !== "custom" && (l.value = O0(s.value, o.value))), T(_, ie), await ie();
		});
		function ae(e) {
			_.value !== null && T0(e, _.value);
		}
		function oe(e) {
			i.push({
				name: "invoice-detail",
				params: { id: String(e) }
			});
		}
		return (e, i) => (X(), U("div", M0, [
			n("div", N0, [n("h2", null, K(W(A)("rechnungswerk", "Auswertung")), 1), R(W(ue), {
				menuName: W(A)("rechnungswerk", "Exportieren"),
				disabled: !y.value
			}, {
				icon: P(() => [R(ll, { size: 20 })]),
				default: P(() => [R(W(ne), {
					closeAfterClick: !0,
					onClick: i[0] ||= (e) => ae("csv")
				}, {
					icon: P(() => [R(g0, { size: 20 })]),
					default: P(() => [H(" " + K(W(A)("rechnungswerk", "Als CSV")), 1)]),
					_: 1
				}), R(W(ne), {
					closeAfterClick: !0,
					onClick: i[1] ||= (e) => ae("pdf")
				}, {
					icon: P(() => [R(S0, { size: 20 })]),
					default: P(() => [H(" " + K(W(A)("rechnungswerk", "Als PDF")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, ["menuName", "disabled"])]),
			n("div", P0, [
				n("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": W(A)("rechnungswerk", "Zeitraum")
				}, [(X(), U(I, null, u(t, (e) => n("button", {
					key: e.key,
					type: "button",
					class: J(["rw-seg__btn", { active: s.value === e.key }]),
					"aria-pressed": s.value === e.key,
					onClick: (t) => b(e.key)
				}, K(W(A)("rechnungswerk", e.label)), 11, I0)), 64))], 8, F0),
				n("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": W(A)("rechnungswerk", "Grundlage")
				}, [(X(), U(I, null, u(r, (e) => n("button", {
					key: e.key,
					type: "button",
					class: J(["rw-seg__btn", { active: c.value === e.key }]),
					"aria-pressed": c.value === e.key,
					onClick: (t) => c.value = e.key
				}, K(W(A)("rechnungswerk", e.label)), 11, R0)), 64))], 8, L0),
				s.value === "custom" ? (X(), U("div", z0, [
					Z(n("input", {
						"onUpdate:modelValue": i[2] ||= (e) => d.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": W(A)("rechnungswerk", "Von")
					}, null, 8, B0), [[k, d.value]]),
					i[7] ||= n("span", null, "–", -1),
					Z(n("input", {
						"onUpdate:modelValue": i[3] ||= (e) => p.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": W(A)("rechnungswerk", "Bis")
					}, null, 8, V0), [[k, p.value]])
				])) : (X(), U("div", H0, [
					R(W(V), {
						variant: "tertiary",
						"aria-label": W(A)("rechnungswerk", "Vorheriger Zeitraum"),
						title: W(A)("rechnungswerk", "Vorheriger Zeitraum"),
						onClick: i[4] ||= (e) => x(-1)
					}, {
						icon: P(() => [R(i0, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					n("div", U0, [n("span", W0, K(te.value), 1), n("span", G0, K(w.value), 1)]),
					R(W(V), {
						variant: "tertiary",
						"aria-label": W(A)("rechnungswerk", "Nächster Zeitraum"),
						title: W(A)("rechnungswerk", "Nächster Zeitraum"),
						onClick: i[5] ||= (e) => x(1)
					}, {
						icon: P(() => [R(u0, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					S.value ? Y("", !0) : (X(), z(W(V), {
						key: 0,
						variant: "tertiary",
						onClick: i[6] ||= (e) => b(s.value)
					}, {
						default: P(() => [H(K(W(A)("rechnungswerk", "Heute")), 1)]),
						_: 1
					}))
				]))
			]),
			n("p", K0, K(re.value), 1),
			c.value === "payment" ? (X(), z(W($), {
				key: 0,
				type: "info",
				text: W(A)("rechnungswerk", "Hier zählen nur Rechnungen, die als bezahlt markiert sind. Ohne gepflegtes Zahldatum fehlt eine Rechnung in dieser Ansicht.")
			}, null, 8, ["text"])) : Y("", !0),
			v.value ? (X(), z(W($), {
				key: 1,
				type: "warning",
				text: W(A)("rechnungswerk", "Der Beginn des Zeitraums liegt nach seinem Ende.")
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
			m.value ? (X(), U(I, { key: 4 }, [n("div", {
				class: J(["rw-kpis", { "rw-report--stale": h.value || v.value }]),
				"aria-busy": h.value
			}, [
				n("div", J0, [n("div", Y0, K(W(A)("rechnungswerk", "Netto")), 1), n("div", X0, K(W(fd)(m.value.totals.netCents)), 1)]),
				n("div", Z0, [n("div", Q0, K(W(A)("rechnungswerk", "USt")), 1), n("div", $0, K(W(fd)(m.value.totals.taxCents)), 1)]),
				n("div", ev, [n("div", tv, K(W(A)("rechnungswerk", "Brutto")), 1), n("div", nv, K(W(fd)(m.value.totals.grossCents)), 1)]),
				n("div", rv, [n("div", iv, K(W(A)("rechnungswerk", "Belege")), 1), n("div", av, K(m.value.totals.count), 1)])
			], 10, q0), m.value.rows.length === 0 ? (X(), z(W(ge), {
				key: 0,
				name: W(A)("rechnungswerk", "Keine Belege im Zeitraum."),
				description: D.value
			}, {
				icon: P(() => [R(Ao, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : (X(), U("div", {
				key: 1,
				class: J({ "rw-report--stale": h.value || v.value }),
				"aria-busy": h.value
			}, [
				n("section", sv, [n("h3", null, K(W(A)("rechnungswerk", "Nach Steuersatz")), 1), n("div", cv, [n("table", lv, [n("thead", null, [n("tr", null, [
					n("th", null, K(W(A)("rechnungswerk", "Steuerfall")), 1),
					n("th", uv, K(W(A)("rechnungswerk", "Netto")), 1),
					n("th", dv, K(W(A)("rechnungswerk", "USt")), 1),
					n("th", fv, K(W(A)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(X(!0), U(I, null, u(m.value.taxGroups, (e) => (X(), U("tr", { key: `${e.category}:${e.rateBp}` }, [
					n("td", null, K(e.label), 1),
					n("td", pv, K(W(fd)(e.netCents)), 1),
					n("td", mv, K(W(fd)(e.taxCents)), 1),
					n("td", hv, K(W(fd)(e.netCents + e.taxCents)), 1)
				]))), 128)), n("tr", gv, [
					n("td", null, K(W(A)("rechnungswerk", "Summe")), 1),
					n("td", _v, K(W(fd)(m.value.totals.netCents)), 1),
					n("td", vv, K(W(fd)(m.value.totals.taxCents)), 1),
					n("td", yv, K(W(fd)(m.value.totals.grossCents)), 1)
				])])])])]),
				m.value.months.length > 1 ? (X(), U("section", bv, [n("h3", null, K(W(A)("rechnungswerk", "Nach Monat")), 1), n("div", xv, [n("table", Sv, [n("thead", null, [n("tr", null, [
					n("th", null, K(W(A)("rechnungswerk", "Monat")), 1),
					n("th", Cv, K(W(A)("rechnungswerk", "Belege")), 1),
					n("th", wv, K(W(A)("rechnungswerk", "Netto")), 1),
					n("th", Tv, K(W(A)("rechnungswerk", "USt")), 1),
					n("th", Ev, K(W(A)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(X(!0), U(I, null, u(m.value.months, (e) => (X(), U("tr", { key: e.month }, [
					n("td", null, K(ee(e.month)), 1),
					n("td", Dv, K(e.count), 1),
					n("td", Ov, K(W(fd)(e.netCents)), 1),
					n("td", kv, K(W(fd)(e.taxCents)), 1),
					n("td", Av, K(W(fd)(e.grossCents)), 1)
				]))), 128))])])])])) : Y("", !0),
				n("section", jv, [n("h3", null, K(W(A)("rechnungswerk", "Belege")), 1), n("div", Mv, [n("table", Nv, [n("thead", null, [n("tr", null, [
					n("th", null, K(c.value === "payment" ? W(A)("rechnungswerk", "Zahldatum") : W(A)("rechnungswerk", "Rechnungsdatum")), 1),
					n("th", null, K(W(A)("rechnungswerk", "Nummer")), 1),
					n("th", null, K(W(A)("rechnungswerk", "Empfänger")), 1),
					n("th", Pv, K(W(A)("rechnungswerk", "Netto")), 1),
					n("th", Fv, K(W(A)("rechnungswerk", "USt")), 1),
					n("th", Iv, K(W(A)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(X(!0), U(I, null, u(m.value.rows, (e) => (X(), U("tr", {
					key: e.id,
					class: "rw-row-clickable",
					onClick: (t) => oe(e.id)
				}, [
					n("td", null, K(C(e.date)), 1),
					n("td", null, [H(K(e.number) + " ", 1), e.invoiceType === "cancellation" ? (X(), U("span", Rv, K(W(A)("rechnungswerk", "Storno")), 1)) : e.status === "cancelled" ? (X(), U("span", zv, K(W(A)("rechnungswerk", "Storniert")), 1)) : Y("", !0)]),
					n("td", null, [H(K(e.recipientName ?? "—") + " ", 1), e.taxLabel ? (X(), U("div", Bv, K(e.taxLabel), 1)) : Y("", !0)]),
					n("td", Vv, K(W(fd)(e.netCents)), 1),
					n("td", Hv, K(W(fd)(e.taxCents)), 1),
					n("td", Uv, K(W(fd)(e.grossCents)), 1)
				], 8, Lv))), 128))])])])])
			], 10, ov))], 64)) : Y("", !0)
		]));
	}
}), Gv = { class: "product-modal" }, Kv = { class: "field" }, qv = { class: "field" }, Jv = { class: "field-row" }, Yv = { class: "field" }, Xv = ["value"], Zv = { class: "field" }, Qv = { class: "field" }, $v = ["value"], ey = { class: "field" }, ty = ["placeholder"], ny = { class: "hint" }, ry = { class: "actions" }, iy = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "ProductEditModal",
	props: {
		open: { type: Boolean },
		product: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = nd(), i = e, a = t, o = E(null), s = St({
			name: "",
			description: "",
			defaultUnitCode: "C62",
			defaultUnitLabel: "",
			defaultTaxRateBp: 1900
		}), c = E("0,00");
		function l() {
			od(c.value) !== null && (c.value = ld(ud(c.value)));
		}
		let d = M(() => i.product ? A("rechnungswerk", "Produkt bearbeiten") : A("rechnungswerk", "Produkt anlegen")), f = M(() => s.name.trim() !== "");
		T(() => i.open, (e) => {
			if (!e) return;
			let t = i.product;
			s.name = t?.name ?? "", s.description = t?.description ?? "", s.defaultUnitCode = t?.defaultUnitCode ?? "C62", s.defaultUnitLabel = t?.defaultUnitLabel ?? "", s.defaultTaxRateBp = t?.defaultTaxRateBp ?? 1900, c.value = ld(t?.defaultPriceE4 ?? 0), pt(() => o.value?.focus());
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
		return (t, i) => e.open ? (X(), z(W(Vt), {
			key: 0,
			name: d.value,
			onKeydown: i[7] ||= D((e) => W(oc)(e, () => t.$emit("close")), ["esc"]),
			onClose: i[8] ||= (e) => t.$emit("close")
		}, {
			default: P(() => [n("div", Gv, [
				n("h2", null, K(d.value), 1),
				n("label", Kv, [n("span", null, K(W(A)("rechnungswerk", "Name")) + " *", 1), Z(n("input", {
					ref_key: "nameInput",
					ref: o,
					"onUpdate:modelValue": i[0] ||= (e) => s.name = e,
					class: "input",
					type: "text"
				}, null, 512), [[k, s.name]])]),
				n("label", qv, [n("span", null, K(W(A)("rechnungswerk", "Beschreibung")), 1), Z(n("textarea", {
					"onUpdate:modelValue": i[1] ||= (e) => s.description = e,
					class: "input",
					rows: "2"
				}, null, 512), [[k, s.description]])]),
				n("div", Jv, [
					n("label", Yv, [n("span", null, K(W(A)("rechnungswerk", "Einheit")), 1), Z(n("select", {
						"onUpdate:modelValue": i[2] ||= (e) => s.defaultUnitCode = e,
						class: "input"
					}, [(X(!0), U(I, null, u(W(Ru), (e) => (X(), U("option", {
						key: e,
						value: e
					}, K(W(A)("rechnungswerk", W(zu)[e])), 9, Xv))), 128))], 512), [[C, s.defaultUnitCode]])]),
					n("label", Zv, [n("span", null, K(W(A)("rechnungswerk", "Standard-Preis (€)")), 1), Z(n("input", {
						"onUpdate:modelValue": i[3] ||= (e) => c.value = e,
						class: "input",
						type: "text",
						inputmode: "decimal",
						onBlur: l
					}, null, 544), [[k, c.value]])]),
					n("label", Qv, [n("span", null, K(W(A)("rechnungswerk", "USt-Satz")), 1), Z(n("select", {
						"onUpdate:modelValue": i[4] ||= (e) => s.defaultTaxRateBp = e,
						class: "input"
					}, [(X(!0), U(I, null, u(W(r).rateOptions(s.defaultTaxRateBp), (e) => (X(), U("option", {
						key: e.rateBp,
						value: e.rateBp
					}, K(W(pd)(e.rateBp)), 9, $v))), 128))], 512), [[
						C,
						s.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])
				]),
				n("label", ey, [
					n("span", null, K(W(A)("rechnungswerk", "Eigene Einheit (optional)")), 1),
					Z(n("input", {
						"onUpdate:modelValue": i[5] ||= (e) => s.defaultUnitLabel = e,
						class: "input",
						type: "text",
						maxlength: "64",
						placeholder: W(A)("rechnungswerk", "z. B. Personen, Sitzung")
					}, null, 8, ty), [[k, s.defaultUnitLabel]]),
					n("span", ny, K(W(A)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF. In der E-Rechnung wird die Einheit generisch (Stück) abgebildet, damit sie gültig bleibt.")), 1)
				]),
				n("div", ry, [R(W(V), { onClick: i[6] ||= (e) => t.$emit("close") }, {
					default: P(() => [H(K(W(A)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), R(W(V), {
					variant: "primary",
					disabled: e.saving || !f.value,
					onClick: p
				}, {
					default: P(() => [H(K(W(A)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : Y("", !0);
	}
}), [["__scopeId", "data-v-03ba6684"]]), ay = { class: "rw-view" }, oy = { class: "rw-view__head" }, sy = {
	key: 2,
	class: "rw-table-wrap"
}, cy = { class: "rw-table" }, ly = { class: "num" }, uy = { class: "num" }, dy = ["onClick"], fy = {
	key: 0,
	class: "rw-muted"
}, py = { class: "num" }, my = { class: "num" }, hy = { class: "rw-col-actions" }, gy = { class: "rw-actions" }, _y = /* @__PURE__ */ G({
	__name: "ProductsView",
	setup(e) {
		let t = cg(), r = E(!1), i = E(null), a = E(null), o = E(""), s = (e) => zu[e] ?? e;
		function c(e, t) {
			let n = e.message ?? t;
			o.value = n, console.error("[rechnungswerk] products:", e);
		}
		Ht(() => {
			t.fetchAll().catch((e) => c(e, A("rechnungswerk", "Laden fehlgeschlagen")));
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
				c(e, A("rechnungswerk", "Speichern fehlgeschlagen"));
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
					c(e, A("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, c) => (X(), U("div", ay, [
			n("div", oy, [n("h2", null, K(W(A)("rechnungswerk", "Produkte")), 1), R(W(V), {
				variant: "primary",
				onClick: l
			}, {
				icon: P(() => [R(rl, { size: 20 })]),
				default: P(() => [H(" " + K(W(A)("rechnungswerk", "Produkt anlegen")), 1)]),
				_: 1
			})]),
			o.value ? (X(), z(W($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : Y("", !0),
			!W(t).loading && W(t).products.length === 0 ? (X(), z(W(ge), {
				key: 1,
				name: W(A)("rechnungswerk", "Noch keine Produkte"),
				description: W(A)("rechnungswerk", "Pflege wiederkehrende Leistungen, um sie schnell in Rechnungen zu übernehmen.")
			}, {
				icon: P(() => [R(fo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : W(t).products.length > 0 ? (X(), U("div", sy, [n("table", cy, [n("thead", null, [n("tr", null, [
				n("th", null, K(W(A)("rechnungswerk", "Name")), 1),
				n("th", null, K(W(A)("rechnungswerk", "Einheit")), 1),
				n("th", ly, K(W(A)("rechnungswerk", "Preis")), 1),
				n("th", uy, K(W(A)("rechnungswerk", "USt")), 1),
				c[2] ||= n("th", { class: "num" }, null, -1)
			])]), n("tbody", null, [(X(!0), U(I, null, u(W(t).products, (e) => (X(), U("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => d(e)
			}, [
				n("td", null, [H(K(e.name) + " ", 1), e.description ? (X(), U("div", fy, K(e.description), 1)) : Y("", !0)]),
				n("td", null, K(e.defaultUnitLabel || W(A)("rechnungswerk", s(e.defaultUnitCode))), 1),
				n("td", py, K(W(dd)(e.defaultPriceE4)), 1),
				n("td", my, K(W(pd)(e.defaultTaxRateBp)), 1),
				n("td", hy, [n("div", gy, [R(W(V), {
					variant: "tertiary",
					"aria-label": W(A)("rechnungswerk", "Löschen"),
					title: W(A)("rechnungswerk", "Löschen"),
					onClick: Pe((t) => p(e), ["stop"])
				}, {
					icon: P(() => [R(sf, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, dy))), 128))])])])) : Y("", !0),
			R(iy, {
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
			R(em, {
				open: a.value !== null,
				name: W(A)("rechnungswerk", "Produkt löschen"),
				message: a.value ? W(A)("rechnungswerk", "„{name}“ wirklich löschen?", { name: a.value.name }) : "",
				confirmLabel: W(A)("rechnungswerk", "Löschen"),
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
}), vy = {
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
}, yy = ["aria-hidden", "aria-label"], by = [
	"fill",
	"width",
	"height"
], xy = { key: 0 };
function Sy(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", xy, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z" }, null, -1)], 8, by))], 16, yy);
}
var Cy = /*#__PURE__*/ Q(vy, [["render", Sy]]), wy = { class: "snippet-modal" }, Ty = { class: "field" }, Ey = ["placeholder"], Dy = { class: "field-row" }, Oy = { class: "field" }, ky = ["value"], Ay = { class: "field" }, jy = ["value"], My = { class: "field" }, Ny = { class: "hint" }, Py = { class: "actions" }, Fy = /*#__PURE__*/ Q(/* @__PURE__ */ G({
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
		}), l = M(() => a.snippet ? A("rechnungswerk", "Textbaustein bearbeiten") : A("rechnungswerk", "Textbaustein anlegen")), d = M(() => c.label.trim() !== "");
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
		return (t, a) => e.open ? (X(), z(W(Vt), {
			key: 0,
			name: l.value,
			onKeydown: a[6] ||= D((e) => W(oc)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[7] ||= (e) => t.$emit("close")
		}, {
			default: P(() => [n("div", wy, [
				n("h2", null, K(l.value), 1),
				n("label", Ty, [n("span", null, K(W(A)("rechnungswerk", "Name")) + " *", 1), Z(n("input", {
					ref_key: "nameInput",
					ref: s,
					"onUpdate:modelValue": a[0] ||= (e) => c.label = e,
					class: "input",
					type: "text",
					placeholder: W(A)("rechnungswerk", "z. B. Neukunde, Mahnfreundlich")
				}, null, 8, Ey), [[k, c.label]])]),
				n("div", Dy, [n("label", Oy, [n("span", null, K(W(A)("rechnungswerk", "Dokument")), 1), Z(n("select", {
					"onUpdate:modelValue": a[1] ||= (e) => c.docType = e,
					class: "input"
				}, [(X(), U(I, null, u(r, (e) => n("option", {
					key: e,
					value: e
				}, K(W(A)("rechnungswerk", W(Hu)[e])), 9, ky)), 64))], 512), [[C, c.docType]])]), n("label", Ay, [n("span", null, K(W(A)("rechnungswerk", "Textbereich")), 1), Z(n("select", {
					"onUpdate:modelValue": a[2] ||= (e) => c.slot = e,
					class: "input"
				}, [(X(), U(I, null, u(i, (e) => n("option", {
					key: e,
					value: e
				}, K(W(A)("rechnungswerk", W(Uu)[e])), 9, jy)), 64))], 512), [[C, c.slot]])])]),
				n("label", My, [n("span", null, K(W(A)("rechnungswerk", "Text")), 1), Z(n("textarea", {
					"onUpdate:modelValue": a[3] ||= (e) => c.content = e,
					class: "input",
					rows: "6"
				}, null, 512), [[k, c.content]])]),
				R(W(wt), {
					modelValue: c.isDefault,
					"onUpdate:modelValue": a[4] ||= (e) => c.isDefault = e
				}, {
					default: P(() => [H(K(W(A)("rechnungswerk", "Als Standard für neue Dokumente verwenden")), 1)]),
					_: 1
				}, 8, ["modelValue"]),
				n("p", Ny, K(W(A)("rechnungswerk", "Der Standard-Baustein füllt neue Dokumente dieses Typs automatisch vor. Je Dokument und Textbereich gibt es genau einen Standard.")), 1),
				n("div", Py, [R(W(V), { onClick: a[5] ||= (e) => t.$emit("close") }, {
					default: P(() => [H(K(W(A)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), R(W(V), {
					variant: "primary",
					disabled: e.saving || !d.value,
					onClick: f
				}, {
					default: P(() => [H(K(W(A)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : Y("", !0);
	}
}), [["__scopeId", "data-v-b60fbea6"]]), Iy = { class: "rw-view" }, Ly = { class: "rw-view__head" }, Ry = { class: "rw-muted rw-intro" }, zy = {
	key: 2,
	class: "rw-snippet-groups"
}, By = { class: "rw-snippet-group__head" }, Vy = { class: "rw-table-wrap" }, Hy = { class: "rw-table" }, Uy = ["onClick"], Wy = {
	key: 0,
	class: "rw-muted rw-snippet-content"
}, Gy = { class: "rw-snippet-actions" }, Ky = { class: "rw-actions" }, qy = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "TextSnippetsView",
	setup(e) {
		let t = mg(), r = ["invoice", "quote"], i = ["opening", "closing"], a = M(() => {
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
		Ht(() => {
			t.fetchAll().catch((e) => d(e, A("rechnungswerk", "Laden fehlgeschlagen")));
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
					d(e, A("rechnungswerk", "Speichern fehlgeschlagen"));
				}
			}
		}
		async function h(e) {
			l.value = "";
			try {
				s.value ? await t.update(s.value.id, e) : await t.create(e), o.value = !1;
			} catch (e) {
				d(e, A("rechnungswerk", "Speichern fehlgeschlagen"));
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
					d(e, A("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, r) => (X(), U("div", Iy, [
			n("div", Ly, [n("h2", null, K(W(A)("rechnungswerk", "Textbausteine")), 1), R(W(V), {
				variant: "primary",
				onClick: f
			}, {
				icon: P(() => [R(rl, { size: 20 })]),
				default: P(() => [H(" " + K(W(A)("rechnungswerk", "Textbaustein anlegen")), 1)]),
				_: 1
			})]),
			n("p", Ry, K(W(A)("rechnungswerk", "Pflege wiederverwendbare Anrede-/Einleitungs- und Schlusstexte – getrennt für Rechnungen und Angebote. Beim Anlegen eines Dokuments füllt der jeweilige Standard-Baustein die Texte vor; weitere Bausteine lassen sich im Editor per Klick einfügen.")), 1),
			l.value ? (X(), z(W($), {
				key: 0,
				type: "error",
				text: l.value
			}, null, 8, ["text"])) : Y("", !0),
			!W(t).loading && W(t).snippets.length === 0 ? (X(), z(W(ge), {
				key: 1,
				name: W(A)("rechnungswerk", "Noch keine Textbausteine"),
				description: W(A)("rechnungswerk", "Lege wiederkehrende Einleitungs- und Schlusstexte an, um sie schnell in Dokumente zu übernehmen.")
			}, {
				icon: P(() => [R(vo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : W(t).snippets.length > 0 ? (X(), U("div", zy, [(X(!0), U(I, null, u(a.value, (e) => (X(), U("section", {
				key: e.key,
				class: "rw-snippet-group"
			}, [n("h3", By, [
				H(K(W(A)("rechnungswerk", W(Hu)[e.docType])) + " ", 1),
				r[2] ||= n("span", { class: "rw-snippet-group__sep" }, "–", -1),
				H(" " + K(W(A)("rechnungswerk", W(Uu)[e.slot])), 1)
			]), n("div", Vy, [n("table", Hy, [n("tbody", null, [(X(!0), U(I, null, u(e.items, (e) => (X(), U("tr", {
				key: e.id,
				class: "rw-row-clickable rw-snippet-row",
				onClick: (t) => p(e)
			}, [n("td", null, [n("strong", null, K(e.label), 1), e.content ? (X(), U("div", Wy, K(e.content), 1)) : Y("", !0)]), n("td", Gy, [n("div", Ky, [R(W(V), {
				variant: "tertiary",
				"aria-label": e.isDefault ? W(A)("rechnungswerk", "Standard-Vorlage") : W(A)("rechnungswerk", "Als Standard festlegen"),
				title: e.isDefault ? W(A)("rechnungswerk", "Standard-Vorlage") : W(A)("rechnungswerk", "Als Standard festlegen"),
				onClick: Pe((t) => m(e), ["stop"])
			}, {
				icon: P(() => [e.isDefault ? (X(), z(Hs, {
					key: 0,
					size: 20,
					class: "rw-star rw-star--active"
				})) : (X(), z(Cy, {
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
				"aria-label": W(A)("rechnungswerk", "Löschen"),
				title: W(A)("rechnungswerk", "Löschen"),
				onClick: Pe((t) => g(e), ["stop"])
			}, {
				icon: P(() => [R(sf, { size: 20 })]),
				_: 1
			}, 8, [
				"aria-label",
				"title",
				"onClick"
			])])])], 8, Uy))), 128))])])])]))), 128))])) : Y("", !0),
			R(Fy, {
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
			R(em, {
				open: c.value !== null,
				name: W(A)("rechnungswerk", "Textbaustein löschen"),
				message: c.value ? W(A)("rechnungswerk", "„{name}“ wirklich löschen?", { name: c.value.label }) : "",
				confirmLabel: W(A)("rechnungswerk", "Löschen"),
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
}), [["__scopeId", "data-v-c438c8e2"]]), Jy = {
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
}, Yy = ["aria-hidden", "aria-label"], Xy = [
	"fill",
	"width",
	"height"
], Zy = { key: 0 };
function Qy(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Zy, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14" }, null, -1)], 8, Xy))], 16, Yy);
}
var $y = /*#__PURE__*/ Q(Jy, [["render", Qy]]), e2 = { class: "rw-mandates" }, t2 = {
	key: 1,
	class: "rw-mandates__wrap"
}, n2 = { class: "rw-mandates__table" }, r2 = { class: "rw-mandates__muted" }, i2 = { class: "rw-mandates__iban" }, a2 = {
	key: 2,
	class: "rw-mandates__muted"
}, o2 = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "CustomerMandates",
	props: { customerId: {} },
	setup(e) {
		let t = e, r = E([]), i = E(!1), a = E(!1), o = E(""), s = E(null);
		function c(e) {
			return e === "B2B" ? A("rechnungswerk", "Firmenlastschrift") : A("rechnungswerk", "Basislastschrift");
		}
		function l(e) {
			return e === "revoked" ? A("rechnungswerk", "Widerrufen") : e === "expired" ? A("rechnungswerk", "Abgelaufen") : e === "completed" ? A("rechnungswerk", "Beendet") : A("rechnungswerk", "Aktiv");
		}
		function d(e) {
			let [t, n, r] = e.split("-").map(Number);
			return new Date(t, n - 1, r).toLocaleDateString();
		}
		async function f() {
			try {
				r.value = await Zm(t.customerId), o.value = "";
			} catch (e) {
				o.value = e.message ?? A("rechnungswerk", "Mandate konnten nicht geladen werden.");
			} finally {
				i.value = !0;
			}
		}
		async function p() {
			let e = s.value;
			if (s.value = null, e !== null) {
				a.value = !0;
				try {
					await $m(e.id), await f();
				} catch (e) {
					o.value = e.message ?? A("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					a.value = !1;
				}
			}
		}
		return T(() => t.customerId, f), Ht(f), (e, t) => (X(), U("div", e2, [
			o.value ? (X(), z(W($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : Y("", !0),
			r.value.length > 0 ? (X(), U("div", t2, [n("table", n2, [n("thead", null, [n("tr", null, [
				n("th", null, K(W(A)("rechnungswerk", "Referenz")), 1),
				n("th", null, K(W(A)("rechnungswerk", "Art")), 1),
				n("th", null, K(W(A)("rechnungswerk", "Konto")), 1),
				n("th", null, K(W(A)("rechnungswerk", "Unterschrift")), 1),
				n("th", null, K(W(A)("rechnungswerk", "Status")), 1)
			])]), n("tbody", null, [(X(!0), U(I, null, u(r.value, (e) => (X(), U("tr", {
				key: e.id,
				class: J({ "rw-mandates__row--inactive": e.status !== "active" })
			}, [
				n("td", null, K(e.reference), 1),
				n("td", null, [H(K(c(e.scheme)) + " ", 1), n("div", r2, K(e.recurring ? W(A)("rechnungswerk", "wiederkehrend") : W(A)("rechnungswerk", "einmalig")), 1)]),
				n("td", null, [H(K(e.accountHolder) + " ", 1), n("div", i2, K(e.ibanMasked), 1)]),
				n("td", null, K(d(e.signedAt)), 1),
				n("td", null, [H(K(l(e.status)) + " ", 1), e.status !== "revoked" && e.status !== "completed" ? (X(), z(W(V), {
					key: 0,
					variant: "tertiary",
					disabled: a.value,
					onClick: (t) => s.value = e
				}, {
					default: P(() => [H(K(W(A)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])) : Y("", !0)])
			], 2))), 128))])])])) : i.value ? (X(), U("p", a2, K(W(A)("rechnungswerk", "Für diesen Kunden sind keine SEPA-Mandate hinterlegt.")), 1)) : Y("", !0),
			R(em, {
				open: s.value !== null,
				name: W(A)("rechnungswerk", "Mandat widerrufen"),
				message: s.value ? W(A)("rechnungswerk", "Mandat {reference} widerrufen? Danach wird darüber nichts mehr eingezogen. Ein Widerruf lässt sich nicht rückgängig machen.", { reference: s.value.reference }) : "",
				confirmLabel: W(A)("rechnungswerk", "Widerrufen"),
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
}), [["__scopeId", "data-v-4c6d9efd"]]), s2 = { class: "customer-modal" }, c2 = { class: "form-section" }, l2 = { class: "row" }, u2 = { class: "field" }, d2 = { class: "field" }, f2 = { class: "row" }, p2 = { class: "field" }, m2 = { class: "field" }, h2 = { class: "hint" }, g2 = { class: "form-section" }, _2 = { class: "field" }, v2 = ["placeholder"], y2 = { class: "hint" }, b2 = { class: "field" }, x2 = { class: "row" }, S2 = { class: "field" }, C2 = { class: "field" }, w2 = { class: "row" }, T2 = { class: "field" }, E2 = { class: "form-section" }, D2 = { class: "row" }, O2 = { class: "field" }, k2 = { class: "field" }, A2 = { class: "field" }, j2 = { class: "form-section" }, M2 = { class: "field" }, N2 = { class: "row" }, P2 = { class: "field" }, F2 = { class: "field" }, I2 = { class: "field" }, L2 = {
	key: 0,
	class: "form-section"
}, R2 = { class: "hint" }, z2 = { class: "form-section" }, B2 = { class: "row" }, V2 = { class: "field" }, H2 = { class: "field" }, U2 = { value: "" }, W2 = ["value"], G2 = { class: "field" }, K2 = { class: "actions" }, q2 = /*#__PURE__*/ Q(/* @__PURE__ */ G({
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
		let r = nd(), i = Dc(), a = e, o = t, s = E(null), c = () => ({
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
		}), l = St(c()), d = E(""), f = E(""), p = M(() => a.customer ? A("rechnungswerk", "Kunde bearbeiten") : A("rechnungswerk", "Kunde anlegen")), m = M(() => {
			let e = l.customerNumber.trim().toLowerCase();
			return e !== "" && (a.takenNumbers ?? []).includes(e);
		}), h = M(() => l.customerNumber.trim() !== "" && l.name.trim() !== "" && !m.value);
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
		return (t, a) => e.open ? (X(), z(W(Vt), {
			key: 0,
			name: p.value,
			onKeydown: a[20] ||= D((e) => W(oc)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[21] ||= (e) => t.$emit("close")
		}, {
			default: P(() => [n("div", s2, [
				n("h2", null, K(p.value), 1),
				n("div", c2, [
					n("h3", null, K(W(A)("rechnungswerk", "Stammdaten")), 1),
					n("div", l2, [n("label", u2, [n("span", null, K(W(A)("rechnungswerk", "Kundennr.")) + " *", 1), Z(n("input", {
						ref_key: "numberInput",
						ref: s,
						"onUpdate:modelValue": a[0] ||= (e) => l.customerNumber = e,
						class: "input",
						type: "text"
					}, null, 512), [[k, l.customerNumber]])]), n("label", d2, [n("span", null, K(W(A)("rechnungswerk", "Name / Firma")) + " *", 1), Z(n("input", {
						"onUpdate:modelValue": a[1] ||= (e) => l.name = e,
						class: "input",
						type: "text"
					}, null, 512), [[k, l.name]])])]),
					m.value ? (X(), z(W($), {
						key: 0,
						type: "error",
						text: W(A)("rechnungswerk", "Die Kundennummer {number} ist bereits vergeben. Bitte eine andere wählen.", { number: l.customerNumber.trim() })
					}, null, 8, ["text"])) : Y("", !0),
					n("div", f2, [n("label", p2, [n("span", null, K(W(A)("rechnungswerk", "USt-IdNr.")), 1), Z(n("input", {
						"onUpdate:modelValue": a[2] ||= (e) => l.vatId = e,
						class: "input",
						type: "text"
					}, null, 512), [[k, l.vatId]])]), n("label", m2, [
						n("span", null, K(W(A)("rechnungswerk", "Lieferantennummer")), 1),
						Z(n("input", {
							"onUpdate:modelValue": a[3] ||= (e) => l.supplierNumber = e,
							class: "input",
							type: "text"
						}, null, 512), [[k, l.supplierNumber]]),
						n("span", h2, K(W(A)("rechnungswerk", "Die Nummer, unter der dieser Kunde uns als Lieferanten führt. Erscheint auf Rechnung und Angebot und in der E-Rechnung.")), 1)
					])])
				]),
				n("div", g2, [
					n("h3", null, K(W(A)("rechnungswerk", "Anschrift")), 1),
					n("label", _2, [
						n("span", null, K(W(A)("rechnungswerk", "Adresszusatz")), 1),
						Z(n("input", {
							"onUpdate:modelValue": a[4] ||= (e) => l.addressAddition = e,
							class: "input",
							type: "text",
							placeholder: W(A)("rechnungswerk", "z. Hd. Frau Meyer, Gebäude B, c/o\xA0…")
						}, null, 8, v2), [[k, l.addressAddition]]),
						n("span", y2, K(W(A)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					]),
					n("label", b2, [n("span", null, K(W(A)("rechnungswerk", "Straße & Hausnummer")), 1), Z(n("input", {
						"onUpdate:modelValue": a[5] ||= (e) => l.address = e,
						class: "input",
						type: "text"
					}, null, 512), [[k, l.address]])]),
					n("div", x2, [n("label", S2, [n("span", null, K(W(A)("rechnungswerk", "PLZ")), 1), Z(n("input", {
						"onUpdate:modelValue": a[6] ||= (e) => l.postalCode = e,
						class: "input",
						type: "text"
					}, null, 512), [[k, l.postalCode]])]), n("label", C2, [n("span", null, K(W(A)("rechnungswerk", "Ort")), 1), Z(n("input", {
						"onUpdate:modelValue": a[7] ||= (e) => l.city = e,
						class: "input",
						type: "text"
					}, null, 512), [[k, l.city]])])]),
					n("div", w2, [n("label", T2, [n("span", null, K(W(A)("rechnungswerk", "Land")), 1), R(Zf, {
						modelValue: l.country,
						"onUpdate:modelValue": a[8] ||= (e) => l.country = e,
						selectClass: "input"
					}, null, 8, ["modelValue"])])])
				]),
				n("div", E2, [
					n("h3", null, K(W(A)("rechnungswerk", "Ansprechpartner & Kontakt")), 1),
					n("div", D2, [n("label", O2, [n("span", null, K(W(A)("rechnungswerk", "Ansprechpartner")), 1), Z(n("input", {
						"onUpdate:modelValue": a[9] ||= (e) => l.contactPerson = e,
						class: "input",
						type: "text"
					}, null, 512), [[k, l.contactPerson]])]), n("label", k2, [n("span", null, K(W(A)("rechnungswerk", "Telefon")), 1), Z(n("input", {
						"onUpdate:modelValue": a[10] ||= (e) => l.phone = e,
						class: "input",
						type: "text"
					}, null, 512), [[k, l.phone]])])]),
					n("label", A2, [n("span", null, K(W(A)("rechnungswerk", "E-Mail (für Rechnungsversand)")), 1), Z(n("input", {
						"onUpdate:modelValue": a[11] ||= (e) => l.email = e,
						class: "input",
						type: "email"
					}, null, 512), [[k, l.email]])])
				]),
				n("div", j2, [
					n("h3", null, K(W(A)("rechnungswerk", "Bankverbindung")), 1),
					n("label", M2, [n("span", null, K(W(A)("rechnungswerk", "Kontoinhaber")), 1), Z(n("input", {
						"onUpdate:modelValue": a[12] ||= (e) => l.bankAccountHolder = e,
						class: "input",
						type: "text"
					}, null, 512), [[k, l.bankAccountHolder]])]),
					n("div", N2, [n("label", P2, [n("span", null, K(W(A)("rechnungswerk", "IBAN")), 1), Z(n("input", {
						"onUpdate:modelValue": a[13] ||= (e) => l.iban = e,
						class: "input",
						type: "text"
					}, null, 512), [[k, l.iban]])]), n("label", F2, [n("span", null, K(W(A)("rechnungswerk", "BIC")), 1), Z(n("input", {
						"onUpdate:modelValue": a[14] ||= (e) => l.bic = e,
						class: "input",
						type: "text"
					}, null, 512), [[k, l.bic]])])]),
					n("label", I2, [n("span", null, K(W(A)("rechnungswerk", "Bank")), 1), Z(n("input", {
						"onUpdate:modelValue": a[15] ||= (e) => l.bankName = e,
						class: "input",
						type: "text"
					}, null, 512), [[k, l.bankName]])])
				]),
				e.customer && W(i) ? (X(), U("div", L2, [
					n("h3", null, K(W(A)("rechnungswerk", "SEPA-Mandate")), 1),
					n("p", R2, K(W(A)("rechnungswerk", "Mandate kommen über die Schnittstelle herein. Hier lassen sie sich ansehen und widerrufen.")), 1),
					R(o2, { customerId: e.customer.id }, null, 8, ["customerId"])
				])) : Y("", !0),
				n("div", z2, [
					n("h3", null, K(W(A)("rechnungswerk", "Vorgaben für neue Rechnungen")), 1),
					n("div", B2, [n("label", V2, [n("span", null, K(W(A)("rechnungswerk", "Zahlungsziel (Tage)")), 1), Z(n("input", {
						"onUpdate:modelValue": a[16] ||= (e) => d.value = e,
						class: "input",
						type: "number",
						min: "0",
						inputmode: "numeric"
					}, null, 512), [[k, d.value]])]), n("label", H2, [n("span", null, K(W(A)("rechnungswerk", "Standard-Steuersatz")), 1), Z(n("select", {
						"onUpdate:modelValue": a[17] ||= (e) => f.value = e,
						class: "input"
					}, [n("option", U2, K(W(A)("rechnungswerk", "— keine Vorgabe —")), 1), (X(!0), U(I, null, u(W(r).rateOptions(f.value === "" ? null : Number(f.value)), (e) => (X(), U("option", {
						key: e.rateBp,
						value: String(e.rateBp)
					}, K(W(pd)(e.rateBp)), 9, W2))), 128))], 512), [[C, f.value]])])]),
					n("label", G2, [n("span", null, K(W(A)("rechnungswerk", "Notiz (intern, nicht auf der Rechnung)")), 1), Z(n("textarea", {
						"onUpdate:modelValue": a[18] ||= (e) => l.note = e,
						class: "input",
						rows: "2"
					}, null, 512), [[k, l.note]])])
				]),
				n("div", K2, [R(W(V), { onClick: a[19] ||= (e) => t.$emit("close") }, {
					default: P(() => [H(K(W(A)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), R(W(V), {
					variant: "primary",
					disabled: e.saving || !h.value,
					onClick: v
				}, {
					default: P(() => [H(K(W(A)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : Y("", !0);
	}
}), [["__scopeId", "data-v-51384b8f"]]), J2 = { class: "rw-view" }, Y2 = { class: "rw-view__head" }, X2 = { class: "rw-view__actions" }, Z2 = {
	key: 2,
	class: "rw-table-wrap"
}, Q2 = { class: "rw-table" }, $2 = ["onClick"], e4 = { class: "rw-muted" }, t4 = {
	key: 0,
	class: "rw-muted"
}, n4 = { class: "rw-col-actions" }, r4 = { class: "rw-actions" }, i4 = { class: "rw-import" }, a4 = { class: "rw-muted" }, o4 = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "CustomersView",
	setup(e) {
		let t = np(), r = E(!1), i = E(null), a = E(null), o = E(null), s = E(!1), c = E(""), l = E(""), d = E(!1), f = M(() => t.customers.filter((e) => e.id !== i.value?.id).map((e) => e.customerNumber.trim().toLowerCase()));
		function p(e, t) {
			l.value = e.message ?? t, console.error("[rechnungswerk] customers:", e);
		}
		Ht(() => {
			t.fetchAll().catch((e) => p(e, A("rechnungswerk", "Laden fehlgeschlagen")));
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
				p(e, A("rechnungswerk", "Speichern fehlgeschlagen"));
			} finally {
				d.value = !1;
			}
		}
		function y(e) {
			o.value = e;
		}
		async function b() {
			let e = o.value;
			if (o.value = null, e) {
				l.value = "";
				try {
					await t.remove(e.id);
				} catch (e) {
					p(e, A("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, p) => (X(), U("div", J2, [
			n("div", Y2, [n("h2", null, K(W(A)("rechnungswerk", "Kunden")), 1), n("div", X2, [R(W(V), { onClick: g }, {
				icon: P(() => [R($y, { size: 20 })]),
				default: P(() => [H(" " + K(W(A)("rechnungswerk", "Aus Kontakten importieren")), 1)]),
				_: 1
			}), R(W(V), {
				variant: "primary",
				onClick: m
			}, {
				icon: P(() => [R(rl, { size: 20 })]),
				default: P(() => [H(" " + K(W(A)("rechnungswerk", "Neuer Kunde")), 1)]),
				_: 1
			})])]),
			l.value ? (X(), z(W($), {
				key: 0,
				type: "error",
				text: l.value
			}, null, 8, ["text"])) : Y("", !0),
			!W(t).loading && W(t).customers.length === 0 ? (X(), z(W(ge), {
				key: 1,
				name: W(A)("rechnungswerk", "Noch keine Kunden"),
				description: W(A)("rechnungswerk", "Lege Kunden an oder übernimm sie aus deinen Nextcloud-Kontakten, um sie schnell in Rechnungen auszuwählen.")
			}, {
				icon: P(() => [R(ao, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : W(t).customers.length > 0 ? (X(), U("div", Z2, [n("table", Q2, [n("thead", null, [n("tr", null, [
				n("th", null, K(W(A)("rechnungswerk", "Kundennr.")), 1),
				n("th", null, K(W(A)("rechnungswerk", "Kunde")), 1),
				n("th", null, K(W(A)("rechnungswerk", "Ort")), 1),
				p[5] ||= n("th", { class: "num" }, null, -1)
			])]), n("tbody", null, [(X(!0), U(I, null, u(W(t).customers, (e) => (X(), U("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => h(e)
			}, [
				n("td", e4, K(e.customerNumber), 1),
				n("td", null, [H(K(e.name) + " ", 1), e.contactPerson || e.vatId ? (X(), U("div", t4, K([e.contactPerson, e.vatId].filter(Boolean).join(" · ")), 1)) : Y("", !0)]),
				n("td", null, K([e.postalCode, e.city].filter(Boolean).join(" ")), 1),
				n("td", n4, [n("div", r4, [R(W(V), {
					variant: "tertiary",
					"aria-label": W(A)("rechnungswerk", "Löschen"),
					title: W(A)("rechnungswerk", "Löschen"),
					onClick: Pe((t) => y(e), ["stop"])
				}, {
					icon: P(() => [R(sf, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, $2))), 128))])])])) : Y("", !0),
			R(q2, {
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
			s.value ? (X(), z(W(Vt), {
				key: 3,
				name: W(A)("rechnungswerk", "Aus Nextcloud-Kontakten übernehmen"),
				onKeydown: p[2] ||= D((e) => W(oc)(e, () => s.value = !1), ["esc"]),
				onClose: p[3] ||= (e) => s.value = !1
			}, {
				default: P(() => [n("div", i4, [n("p", a4, K(W(A)("rechnungswerk", "Einmaliger Import als Kopie – danach ist der Kunde unabhängig in RechnungsWerk. Kein automatischer Abgleich.")), 1), R(Gf, {
					modelValue: c.value,
					"onUpdate:modelValue": p[1] ||= (e) => c.value = e,
					onSelect: _
				}, null, 8, ["modelValue"])])]),
				_: 1
			}, 8, ["name"])) : Y("", !0),
			R(em, {
				open: o.value !== null,
				name: W(A)("rechnungswerk", "Kunde löschen"),
				message: o.value ? W(A)("rechnungswerk", "„{name}“ wirklich löschen?", { name: o.value.name }) : "",
				confirmLabel: W(A)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: p[4] ||= (e) => o.value = null,
				onConfirm: b
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-1eff74a5"]]), s4 = {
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
}, c4 = ["aria-hidden", "aria-label"], l4 = [
	"fill",
	"width",
	"height"
], u4 = { key: 0 };
function d4(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", u4, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z" }, null, -1)], 8, l4))], 16, c4);
}
var f4 = /*#__PURE__*/ Q(s4, [["render", d4]]), p4 = {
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
}, m4 = ["aria-hidden", "aria-label"], h4 = [
	"fill",
	"width",
	"height"
], g4 = { key: 0 };
function _4(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", g4, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" }, null, -1)], 8, h4))], 16, m4);
}
var v4 = /*#__PURE__*/ Q(p4, [["render", _4]]), y4 = {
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
}, b4 = ["aria-hidden", "aria-label"], x4 = [
	"fill",
	"width",
	"height"
], S4 = { key: 0 };
function C4(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", S4, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M2,3H22C23.05,3 24,3.95 24,5V19C24,20.05 23.05,21 22,21H2C0.95,21 0,20.05 0,19V5C0,3.95 0.95,3 2,3M14,6V7H22V6H14M14,8V9H21.5L22,9V8H14M14,10V11H21V10H14M8,13.91C6,13.91 2,15 2,17V18H14V17C14,15 10,13.91 8,13.91M8,6A3,3 0 0,0 5,9A3,3 0 0,0 8,12A3,3 0 0,0 11,9A3,3 0 0,0 8,6Z" }, null, -1)], 8, x4))], 16, b4);
}
var w4 = /*#__PURE__*/ Q(y4, [["render", C4]]), T4 = {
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
}, E4 = ["aria-hidden", "aria-label"], D4 = [
	"fill",
	"width",
	"height"
], O4 = { key: 0 };
function k4(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", O4, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M17.5 15.5C17.5 16.61 16.61 17.5 15.5 17.5S13.5 16.61 13.5 15.5 14.4 13.5 15.5 13.5 17.5 14.4 17.5 15.5M8.5 13.5C7.4 13.5 6.5 14.4 6.5 15.5S7.4 17.5 8.5 17.5 10.5 16.61 10.5 15.5 9.61 13.5 8.5 13.5M23 15V18C23 18.55 22.55 19 22 19H21V20C21 21.11 20.11 22 19 22H5C3.9 22 3 21.11 3 20V19H2C1.45 19 1 18.55 1 18V15C1 14.45 1.45 14 2 14H3C3 10.13 6.13 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2S14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C17.87 7 21 10.13 21 14H22C22.55 14 23 14.45 23 15M21 16H19V14C19 11.24 16.76 9 14 9H10C7.24 9 5 11.24 5 14V16H3V17H5V20H19V17H21V16Z" }, null, -1)], 8, D4))], 16, E4);
}
var A4 = /*#__PURE__*/ Q(T4, [["render", k4]]), j4 = ["aria-label"], M4 = { class: "rw-subnav__group" }, N4 = ["aria-current", "onClick"], P4 = /* @__PURE__ */ G({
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
			"aria-label": e.ariaLabel || W(A)("rechnungswerk", "Bereiche")
		}, [(X(!0), U(I, null, u(e.groups, (t) => (X(), U(I, { key: t.label }, [n("div", M4, K(t.label), 1), (X(!0), U(I, null, u(t.items, (t) => (X(), U("button", {
			key: t.key,
			type: "button",
			class: J(["rw-subnav__item", { "rw-subnav__item--active": e.modelValue === t.key }]),
			"aria-current": e.modelValue === t.key ? "page" : void 0,
			onClick: (e) => r("update:modelValue", t.key)
		}, [(X(), z(p(t.icon), { size: 18 })), H(" " + K(t.label), 1)], 10, N4))), 128))], 64))), 128))], 8, j4));
	}
}), F4 = class extends Error {
	constructor() {
		super(A("rechnungswerk", "Die Passwortbestätigung wurde abgebrochen.")), this.name = "PasswordConfirmationCancelled";
	}
};
async function I4() {
	let e = globalThis.OC?.PasswordConfirmation;
	e?.requirePasswordConfirmation !== void 0 && await new Promise((t, n) => {
		e.requirePasswordConfirmation(t, {}, () => n(new F4()));
	});
}
// src/api/mcpKeys.ts
var L4 = Gt("/apps/rechnungswerk/api/v1/mcp/keys"), R4 = {
	async list() {
		return (await Pt.get(L4)).data;
	},
	async create(e, t) {
		return await I4(), (await Pt.post(L4, {
			name: e,
			readOnly: t
		})).data;
	},
	async revoke(e) {
		await Pt.delete(`${L4}/${e}`);
	}
};
// src/utils/mcpUi.ts
async function z4(e) {
	try {
		await navigator.clipboard.writeText(e), et(A("rechnungswerk", "In die Zwischenablage kopiert"));
	} catch {
		ft(A("rechnungswerk", "Kopieren nicht möglich, bitte manuell markieren"));
	}
}
function B4(e) {
	return e == null ? "" : (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString(b(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
	});
}
// src/components/WerkPlusUnlockLink.vue?vue&type=script&setup=true&lang.ts
var V4 = ["href"], H4 = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "WerkPlusUnlockLink",
	setup(e) {
		let t = sc().buy;
		return (e, n) => W(t) ? (X(), U("a", {
			key: 0,
			class: "rw-werkplus-unlock",
			href: W(t),
			target: "_blank",
			rel: "noopener noreferrer"
		}, K(W(A)("rechnungswerk", "Mit WerkPlus freischalten")), 9, V4)) : Y("", !0);
	}
}), [["__scopeId", "data-v-08e4816d"]]), U4 = { class: "mcp-keys" }, W4 = { class: "mcp-keys__hint" }, G4 = { class: "mcp-keys__block" }, K4 = {
	class: "mcp-keys__label",
	for: "mcp-keys-url"
}, q4 = { class: "mcp-keys__row" }, J4 = { class: "mcp-keys__subheading" }, Y4 = { class: "mcp-keys__row" }, X4 = { class: "mcp-keys__block" }, Z4 = {
	class: "mcp-keys__label",
	for: "mcp-keys-name"
}, Q4 = { class: "mcp-keys__hint" }, $4 = { class: "mcp-keys__subheading" }, e3 = {
	key: 4,
	class: "mcp-keys__hint"
}, t3 = {
	key: 5,
	class: "mcp-keys__scroll"
}, n3 = { class: "mcp-keys__table" }, r3 = { scope: "col" }, i3 = { scope: "col" }, a3 = { scope: "col" }, o3 = { scope: "col" }, s3 = { class: "hidden-visually" }, c3 = { scope: "row" }, l3 = { class: "mcp-keys__sub" }, u3 = { class: "mcp-keys__sub" }, d3 = {
	key: 0,
	class: "mcp-keys__expired"
}, f3 = { class: "mcp-keys__hint" }, p3 = { class: "mcp-keys__subheading" }, m3 = { class: "mcp-keys__hint" }, h3 = { class: "mcp-keys__code" }, g3 = { class: "mcp-keys__code" }, _3 = { class: "mcp-keys__hint" }, v3 = { key: 0 }, y3 = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "McpKeysSettings",
	setup(e) {
		let t = E(null), r = E(!1), i = E(""), a = E(""), o = E(""), s = E(!1), c = E(""), l = E(null), d = M(() => A("rechnungswerk", "DEIN_SCHLÜSSEL")), f = M(() => `claude mcp add --transport http rechnungswerk ${t.value?.url ?? ""} --header "Authorization: Bearer ${d.value}"`), p = M(() => JSON.stringify({ mcpServers: { rechnungswerk: {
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
				t.value = await R4.list();
			} catch (e) {
				let { status: t, message: n } = m(e);
				i.value = t === 403 && n ? n : A("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}
		async function g() {
			try {
				t.value = await R4.list();
			} catch {
				ft(A("rechnungswerk", "Die Liste konnte nicht aktualisiert werden."));
			}
		}
		async function _() {
			if (!(r.value || o.value.trim() === "")) {
				r.value = !0, a.value = "";
				try {
					let e = await R4.create(o.value.trim(), s.value);
					c.value = e.token, o.value = "", s.value = !1, await g();
				} catch (e) {
					let { status: t, message: n } = m(e);
					e instanceof F4 ? a.value = e.message : t !== void 0 && [
						400,
						402,
						403,
						409
					].includes(t) && n ? a.value = n : ft(A("rechnungswerk", "Schlüssel konnte nicht erzeugt werden"));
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
					await R4.revoke(e.id), l.value = null, await g();
				} catch {
					ft(A("rechnungswerk", "Schlüssel konnte nicht widerrufen werden"));
				} finally {
					r.value = !1;
				}
			}
		}
		return Ht(h), ze(() => {
			c.value = "";
		}), (e, m) => (X(), U("div", U4, [
			n("p", W4, K(W(A)("rechnungswerk", "Ein KI-Werkzeug wie Claude Code oder Cursor arbeitet mit deinem Schlüssel in deinem Namen. Es sieht und darf genau das, was du in RechnungsWerk siehst und darfst. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			i.value ? (X(), z(W($), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : Y("", !0),
			t.value ? (X(), U(I, { key: 1 }, [
				t.value.licensed ? t.value.enabled ? Y("", !0) : (X(), z(W($), {
					key: 1,
					type: "info",
					text: W(A)("rechnungswerk", "Der KI-Zugriff ist noch nicht eingeschaltet. Bitte deine Administration, ihn in der Verwaltung freizugeben.")
				}, null, 8, ["text"])) : (X(), z(W($), {
					key: 0,
					type: "info"
				}, {
					default: P(() => [n("p", null, K(W(A)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von KI-Werkzeugen ab.")), 1), R(H4)]),
					_: 1
				})),
				n("div", G4, [n("label", K4, K(W(A)("rechnungswerk", "Server-Adresse")), 1), n("div", q4, [R(W(ht), {
					id: "mcp-keys-url",
					modelValue: t.value.url,
					labelOutside: !0,
					label: W(A)("rechnungswerk", "Server-Adresse"),
					readonly: ""
				}, null, 8, ["modelValue", "label"]), R(W(V), {
					disabled: t.value.url === "",
					onClick: m[0] ||= (e) => W(z4)(t.value.url)
				}, {
					default: P(() => [H(K(W(A)("rechnungswerk", "Kopieren")), 1)]),
					_: 1
				}, 8, ["disabled"])])]),
				n("h4", J4, K(W(A)("rechnungswerk", "Neuen Schlüssel erzeugen")), 1),
				c.value === "" ? Y("", !0) : (X(), z(W($), {
					key: 2,
					type: "success"
				}, {
					default: P(() => [n("p", null, K(W(A)("rechnungswerk", "Kopiere den Schlüssel jetzt. Er wird nur dieses eine Mal angezeigt.")), 1), n("div", Y4, [
						R(W(ht), {
							modelValue: c.value,
							labelOutside: !0,
							label: W(A)("rechnungswerk", "Neuer Schlüssel"),
							readonly: ""
						}, null, 8, ["modelValue", "label"]),
						R(W(V), { onClick: m[1] ||= (e) => W(z4)(c.value) }, {
							default: P(() => [H(K(W(A)("rechnungswerk", "Kopieren")), 1)]),
							_: 1
						}),
						R(W(V), { onClick: m[2] ||= (e) => c.value = "" }, {
							default: P(() => [H(K(W(A)("rechnungswerk", "Schließen")), 1)]),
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
				n("div", X4, [n("label", Z4, K(W(A)("rechnungswerk", "Name des Schlüssels")), 1), R(W(ht), {
					id: "mcp-keys-name",
					modelValue: o.value,
					"onUpdate:modelValue": m[3] ||= (e) => o.value = e,
					class: "mcp-keys__name",
					labelOutside: !0,
					label: W(A)("rechnungswerk", "Name des Schlüssels"),
					placeholder: W(A)("rechnungswerk", "z. B. Claude Code auf dem Laptop"),
					maxlength: 64,
					disabled: r.value,
					onKeydown: D(_, ["enter"])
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
					default: P(() => [H(K(W(A)("rechnungswerk", "Nur lesen")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				n("p", Q4, K(W(A)("rechnungswerk", "Das Werkzeug kann dann nichts ändern.")), 1),
				R(W(V), {
					variant: "primary",
					disabled: r.value || o.value.trim() === "",
					onClick: _
				}, {
					default: P(() => [H(K(W(A)("rechnungswerk", "Schlüssel erzeugen")), 1)]),
					_: 1
				}, 8, ["disabled"]),
				n("h4", $4, K(W(A)("rechnungswerk", "Deine Schlüssel")), 1),
				t.value.keys.length === 0 ? (X(), U("p", e3, K(W(A)("rechnungswerk", "Du hast noch keinen Schlüssel.")), 1)) : (X(), U("div", t3, [n("table", n3, [n("thead", null, [n("tr", null, [
					n("th", r3, K(W(A)("rechnungswerk", "Name")), 1),
					n("th", i3, K(W(A)("rechnungswerk", "Läuft ab")), 1),
					n("th", a3, K(W(A)("rechnungswerk", "Zuletzt benutzt")), 1),
					n("th", o3, [n("span", s3, K(W(A)("rechnungswerk", "Aktionen")), 1)])
				])]), n("tbody", null, [(X(!0), U(I, null, u(t.value.keys, (e) => (X(), U("tr", { key: e.id }, [
					n("th", c3, [
						H(K(e.name) + " ", 1),
						n("span", l3, K(e.readOnly ? W(A)("rechnungswerk", "Nur lesen") : W(A)("rechnungswerk", "Lesen und schreiben")), 1),
						n("span", u3, K(W(A)("rechnungswerk", "Erstellt")) + " " + K(W(B4)(e.createdAt)), 1)
					]),
					n("td", null, [e.expired ? (X(), U("span", d3, K(W(A)("rechnungswerk", "Abgelaufen")), 1)) : (X(), U(I, { key: 1 }, [H(K(W(B4)(e.expiresAt)), 1)], 64))]),
					n("td", null, K(e.lastUsedAt === null ? W(A)("rechnungswerk", "Noch nie") : W(B4)(e.lastUsedAt)), 1),
					n("td", null, [R(W(V), {
						disabled: r.value,
						onClick: (t) => l.value = e
					}, {
						default: P(() => [H(K(W(A)("rechnungswerk", "Widerrufen")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])])
				]))), 128))])])])),
				n("p", f3, K(W(A)("rechnungswerk", "Höchstens {count} gültige Schlüssel gleichzeitig.", { count: String(t.value.maxKeys) })) + " " + K(W(A)("rechnungswerk", "Gültigkeit eines neuen Schlüssels in Tagen: {days}", { days: String(t.value.keyDays) })), 1),
				n("h4", p3, K(W(A)("rechnungswerk", "Werkzeug einrichten")), 1),
				n("p", m3, K(W(A)("rechnungswerk", "Ersetze {placeholder} durch den Schlüssel, den du oben erzeugt hast.", { placeholder: d.value })), 1),
				m[7] ||= n("h5", { class: "mcp-keys__tool" }, " Claude Code ", -1),
				n("pre", h3, K(f.value), 1),
				m[8] ||= n("h5", { class: "mcp-keys__tool" }, " Cursor (~/.cursor/mcp.json) ", -1),
				n("pre", g3, K(p.value), 1),
				m[9] ||= n("h5", { class: "mcp-keys__tool" }, " claude.ai ", -1),
				n("p", _3, K(W(A)("rechnungswerk", "claude.ai verbindet sich ohne Schlüssel über die Anmeldung mit deinem Nextcloud-Konto, wenn deine Administration das eingerichtet hat.")), 1)
			], 64)) : Y("", !0),
			R(W(_t), {
				open: l.value !== null,
				name: W(A)("rechnungswerk", "Schlüssel widerrufen?"),
				size: "normal",
				"onUpdate:open": m[6] ||= (e) => l.value = null
			}, {
				actions: P(() => [R(W(V), {
					disabled: r.value,
					onClick: m[5] ||= (e) => l.value = null
				}, {
					default: P(() => [H(K(W(A)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}, 8, ["disabled"]), R(W(V), {
					variant: "error",
					disabled: r.value,
					onClick: v
				}, {
					default: P(() => [H(K(W(A)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				default: P(() => [l.value === null ? Y("", !0) : (X(), U("p", v3, K(W(A)("rechnungswerk", "Schlüssel „{name}“ widerrufen? Werkzeuge mit diesem Schlüssel verlieren sofort den Zugriff.", { name: l.value.name })), 1))]),
				_: 1
			}, 8, ["open", "name"])
		]));
	}
}), [["__scopeId", "data-v-697b0cdb"]]), b3 = { class: "rw-view rw-view--narrow" }, x3 = { class: "rw-mysettings-title" }, S3 = {
	key: 1,
	class: "rw-settingspage"
}, C3 = { class: "rw-settingspage__content" }, w3 = { class: "rw-section" }, T3 = { class: "rw-hint" }, E3 = { class: "rw-form-row" }, D3 = { class: "rw-field" }, O3 = { class: "rw-field" }, k3 = { class: "rw-field" }, A3 = { class: "rw-mysettings-actions" }, j3 = { class: "rw-section" }, M3 = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "MyContactView",
	setup(e) {
		let t = E(null), r = E(""), i = E(""), a = E(!1), o = E("ansprechpartner"), s = [{
			label: A("rechnungswerk", "Persönlich"),
			items: [{
				key: "ansprechpartner",
				label: A("rechnungswerk", "Ansprechpartner"),
				icon: w4
			}, {
				key: "ki",
				label: A("rechnungswerk", "KI-Zugriff"),
				icon: A4
			}]
		}];
		Ht(async () => {
			try {
				t.value = await hg();
			} catch (e) {
				r.value = e.message ?? A("rechnungswerk", "Laden fehlgeschlagen");
			}
		});
		async function c() {
			r.value = "";
			try {
				let e = await zf();
				t.value = {
					person: e.person,
					phone: e.phone,
					email: e.email
				};
			} catch (e) {
				r.value = e.message ?? A("rechnungswerk", "Nextcloud-Konto konnte nicht geladen werden.");
			}
		}
		async function l() {
			if (t.value) {
				r.value = "", i.value = "", a.value = !0;
				try {
					t.value = await gg(t.value), i.value = A("rechnungswerk", "Gespeichert.");
				} catch (e) {
					r.value = e.message ?? A("rechnungswerk", "Speichern fehlgeschlagen");
				} finally {
					a.value = !1;
				}
			}
		}
		return (e, u) => (X(), U("div", b3, [
			n("h2", x3, K(W(A)("rechnungswerk", "Einstellungen")), 1),
			r.value ? (X(), z(W($), {
				key: 0,
				type: "error",
				text: r.value
			}, null, 8, ["text"])) : Y("", !0),
			t.value ? (X(), U("div", S3, [R(P4, {
				groups: s,
				modelValue: o.value,
				ariaLabel: W(A)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": u[0] ||= (e) => o.value = e
			}, null, 8, ["modelValue", "ariaLabel"]), n("div", C3, [Z(n("section", w3, [
				n("h3", null, K(W(A)("rechnungswerk", "Ansprechpartner")), 1),
				n("p", T3, K(W(A)("rechnungswerk", "Diese Kontaktdaten füllen deine neuen Rechnungen automatisch vor (nur für dich). Ohne Angabe greift der zentrale Firmenkontakt. Pro Rechnung bleibt eine Änderung möglich.")), 1),
				i.value ? (X(), z(W($), {
					key: 0,
					type: "success",
					text: i.value
				}, null, 8, ["text"])) : Y("", !0),
				n("div", E3, [
					n("label", D3, [n("span", null, K(W(A)("rechnungswerk", "Name")), 1), Z(n("input", {
						"onUpdate:modelValue": u[1] ||= (e) => t.value.person = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[k, t.value.person]])]),
					n("label", O3, [n("span", null, K(W(A)("rechnungswerk", "Telefon")), 1), Z(n("input", {
						"onUpdate:modelValue": u[2] ||= (e) => t.value.phone = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[k, t.value.phone]])]),
					n("label", k3, [n("span", null, K(W(A)("rechnungswerk", "E-Mail")), 1), Z(n("input", {
						"onUpdate:modelValue": u[3] ||= (e) => t.value.email = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[k, t.value.email]])])
				]),
				n("div", A3, [R(W(V), {
					variant: "primary",
					disabled: a.value,
					onClick: l
				}, {
					icon: P(() => [R(f4, { size: 20 })]),
					default: P(() => [H(" " + K(W(A)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"]), R(W(V), {
					variant: "tertiary",
					onClick: c
				}, {
					icon: P(() => [R(v4, { size: 20 })]),
					default: P(() => [H(" " + K(W(A)("rechnungswerk", "Aus meinem Nextcloud-Konto übernehmen")), 1)]),
					_: 1
				})])
			], 512), [[Ct, o.value === "ansprechpartner"]]), Z(n("section", j3, [n("h3", null, K(W(A)("rechnungswerk", "KI-Zugriff")), 1), R(y3)], 512), [[Ct, o.value === "ki"]])])])) : Y("", !0)
		]));
	}
}), [["__scopeId", "data-v-214b5472"]]);
// node_modules/@ckpack/vue-color/libs/style-inject.es-746bb8ed.js
function N3(e, t) {
	t === void 0 && (t = {});
	var n = t.insertAt;
	if (e && typeof document < "u") {
		var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
		i.type = "text/css", n === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = e : i.appendChild(document.createTextNode(e));
	}
}
// node_modules/@ckpack/vue-color/libs/utils/compoent.js
var P3 = function(e, t) {
	let { componentPrefix: n = "" } = t || {};
	e.component(`${n}${this.name}`, this);
}, F3 = {}, I3 = {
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
		return { "background-image": `url(${R3(this.white, this.grey, this.size)})` };
	} }
};
function L3(e, t, n) {
	if (typeof document > "u") return null;
	let r = document.createElement("canvas");
	r.width = r.height = n * 2;
	let i = r.getContext("2d");
	return i ? (i.fillStyle = e, i.fillRect(0, 0, r.width, r.height), i.fillStyle = t, i.fillRect(0, 0, n, n), i.translate(n, n), i.fillRect(0, 0, n, n), r.toDataURL()) : null;
}
function R3(e, t, n) {
	let r = `${e},${t},${n}`;
	if (F3[r]) return F3[r];
	let i = L3(e, t, n);
	return F3[r] = i, i;
}
N3(".vc-checkerboard{background-size:contain;bottom:0;left:0;position:absolute;right:0;top:0}"), I3.render = function(e, t, n, r, i, a) {
	return X(), U("div", {
		class: "vc-checkerboard",
		style: Ve(a.bgStyle)
	}, null, 4);
}, I3.__file = "src/components/checkboard/checkboard.vue", I3.install = P3;
// node_modules/@ckpack/vue-color/libs/components/alpha/index.js
var z3 = {
	name: "Alpha",
	components: { Checkboard: I3 },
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
}, B3 = { class: "vc-alpha" }, V3 = { class: "vc-alpha-checkboard-wrap" }, H3 = [/* @__PURE__ */ n("div", { class: "vc-alpha-picker" }, null, -1)];
N3(".vc-alpha,.vc-alpha-checkboard-wrap{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-checkboard-wrap{overflow:hidden}.vc-alpha-gradient{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-container{cursor:pointer;height:100%;margin:0 3px;position:relative;z-index:2}.vc-alpha-pointer{position:absolute;z-index:2}.vc-alpha-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), z3.render = function(e, t, r, i, a, o) {
	let s = ye("Checkboard");
	return X(), U("div", B3, [
		n("div", V3, [R(s)]),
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
		}, H3, 4)], 544)
	]);
}, z3.__file = "src/components/alpha/alpha.vue", z3.install = P3;
// node_modules/@ctrl/tinycolor/dist/module/util.js
function U3(e, t) {
	G3(e) && (e = "100%");
	var n = K3(e);
	return e = t === 360 ? e : Math.min(t, Math.max(0, parseFloat(e))), n && (e = parseInt(String(e * t), 10) / 100), Math.abs(e - t) < 1e-6 ? 1 : e = t === 360 ? (e < 0 ? e % t + t : e % t) / parseFloat(String(t)) : e % t / parseFloat(String(t));
}
function W3(e) {
	return Math.min(1, Math.max(0, e));
}
function G3(e) {
	return typeof e == "string" && e.indexOf(".") !== -1 && parseFloat(e) === 1;
}
function K3(e) {
	return typeof e == "string" && e.indexOf("%") !== -1;
}
function q3(e) {
	return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e;
}
function J3(e) {
	return e <= 1 ? `${Number(e) * 100}%` : e;
}
function Y3(e) {
	return e.length === 1 ? "0" + e : String(e);
}
// node_modules/@ctrl/tinycolor/dist/module/conversion.js
function X3(e, t, n) {
	return {
		r: U3(e, 255) * 255,
		g: U3(t, 255) * 255,
		b: U3(n, 255) * 255
	};
}
function Z3(e, t, n) {
	e = U3(e, 255), t = U3(t, 255), n = U3(n, 255);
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
function Q3(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * (6 * n) : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function $3(e, t, n) {
	var r, i, a;
	if (e = U3(e, 360), t = U3(t, 100), n = U3(n, 100), t === 0) i = n, a = n, r = n;
	else {
		var o = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - o;
		r = Q3(s, o, e + 1 / 3), i = Q3(s, o, e), a = Q3(s, o, e - 1 / 3);
	}
	return {
		r: r * 255,
		g: i * 255,
		b: a * 255
	};
}
function e6(e, t, n) {
	e = U3(e, 255), t = U3(t, 255), n = U3(n, 255);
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
function t6(e, t, n) {
	e = U3(e, 360) * 6, t = U3(t, 100), n = U3(n, 100);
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
function n6(e, t, n, r) {
	var i = [
		Y3(Math.round(e).toString(16)),
		Y3(Math.round(t).toString(16)),
		Y3(Math.round(n).toString(16))
	];
	return r && i[0].startsWith(i[0].charAt(1)) && i[1].startsWith(i[1].charAt(1)) && i[2].startsWith(i[2].charAt(1)) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) : i.join("");
}
function r6(e, t, n, r, i) {
	var a = [
		Y3(Math.round(e).toString(16)),
		Y3(Math.round(t).toString(16)),
		Y3(Math.round(n).toString(16)),
		Y3(i6(r))
	];
	return i && a[0].startsWith(a[0].charAt(1)) && a[1].startsWith(a[1].charAt(1)) && a[2].startsWith(a[2].charAt(1)) && a[3].startsWith(a[3].charAt(1)) ? a[0].charAt(0) + a[1].charAt(0) + a[2].charAt(0) + a[3].charAt(0) : a.join("");
}
function i6(e) {
	return Math.round(parseFloat(e) * 255).toString(16);
}
function a6(e) {
	return o6(e) / 255;
}
function o6(e) {
	return parseInt(e, 16);
}
function s6(e) {
	return {
		r: e >> 16,
		g: (e & 65280) >> 8,
		b: e & 255
	};
}
// node_modules/@ctrl/tinycolor/dist/module/css-color-names.js
var c6 = {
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
function l6(e) {
	var t = {
		r: 0,
		g: 0,
		b: 0
	}, n = 1, r = null, i = null, a = null, o = !1, s = !1;
	return typeof e == "string" && (e = m6(e)), typeof e == "object" && (h6(e.r) && h6(e.g) && h6(e.b) ? (t = X3(e.r, e.g, e.b), o = !0, s = String(e.r).substr(-1) === "%" ? "prgb" : "rgb") : h6(e.h) && h6(e.s) && h6(e.v) ? (r = J3(e.s), i = J3(e.v), t = t6(e.h, r, i), o = !0, s = "hsv") : h6(e.h) && h6(e.s) && h6(e.l) && (r = J3(e.s), a = J3(e.l), t = $3(e.h, r, a), o = !0, s = "hsl"), Object.prototype.hasOwnProperty.call(e, "a") && (n = e.a)), n = q3(n), {
		ok: o,
		format: e.format || s,
		r: Math.min(255, Math.max(t.r, 0)),
		g: Math.min(255, Math.max(t.g, 0)),
		b: Math.min(255, Math.max(t.b, 0)),
		a: n
	};
}
var u6 = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)", d6 = `[\\s|\\(]+(${u6})[,|\\s]+(${u6})[,|\\s]+(${u6})\\s*\\)?`, f6 = `[\\s|\\(]+(${u6})[,|\\s]+(${u6})[,|\\s]+(${u6})[,|\\s]+(${u6})\\s*\\)?`, p6 = {
	CSS_UNIT: new RegExp(u6),
	rgb: RegExp("rgb" + d6),
	rgba: RegExp("rgba" + f6),
	hsl: RegExp("hsl" + d6),
	hsla: RegExp("hsla" + f6),
	hsv: RegExp("hsv" + d6),
	hsva: RegExp("hsva" + f6),
	hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
	hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
};
function m6(e) {
	if (e = e.trim().toLowerCase(), e.length === 0) return !1;
	var t = !1;
	if (c6[e]) e = c6[e], t = !0;
	else if (e === "transparent") return {
		r: 0,
		g: 0,
		b: 0,
		a: 0,
		format: "name"
	};
	var n = p6.rgb.exec(e);
	return n ? {
		r: n[1],
		g: n[2],
		b: n[3]
	} : (n = p6.rgba.exec(e)) ? {
		r: n[1],
		g: n[2],
		b: n[3],
		a: n[4]
	} : (n = p6.hsl.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3]
	} : (n = p6.hsla.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3],
		a: n[4]
	} : (n = p6.hsv.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3]
	} : (n = p6.hsva.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3],
		a: n[4]
	} : (n = p6.hex8.exec(e)) ? {
		r: o6(n[1]),
		g: o6(n[2]),
		b: o6(n[3]),
		a: a6(n[4]),
		format: t ? "name" : "hex8"
	} : (n = p6.hex6.exec(e)) ? {
		r: o6(n[1]),
		g: o6(n[2]),
		b: o6(n[3]),
		format: t ? "name" : "hex"
	} : (n = p6.hex4.exec(e)) ? {
		r: o6(n[1] + n[1]),
		g: o6(n[2] + n[2]),
		b: o6(n[3] + n[3]),
		a: a6(n[4] + n[4]),
		format: t ? "name" : "hex8"
	} : (n = p6.hex3.exec(e)) ? {
		r: o6(n[1] + n[1]),
		g: o6(n[2] + n[2]),
		b: o6(n[3] + n[3]),
		format: t ? "name" : "hex"
	} : !1;
}
function h6(e) {
	return !!p6.CSS_UNIT.exec(String(e));
}
// node_modules/@ctrl/tinycolor/dist/module/index.js
var g6 = function() {
	function e(t, n) {
		if (t === void 0 && (t = ""), n === void 0 && (n = {}), t instanceof e) return t;
		typeof t == "number" && (t = s6(t)), this.originalInput = t;
		var r = l6(t);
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
		return this.a = q3(e), this.roundA = Math.round(100 * this.a) / 100, this;
	}, e.prototype.isMonochrome = function() {
		return this.toHsl().s === 0;
	}, e.prototype.toHsv = function() {
		var e = e6(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			v: e.v,
			a: this.a
		};
	}, e.prototype.toHsvString = function() {
		var e = e6(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.v * 100);
		return this.a === 1 ? `hsv(${t}, ${n}%, ${r}%)` : `hsva(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHsl = function() {
		var e = Z3(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			l: e.l,
			a: this.a
		};
	}, e.prototype.toHslString = function() {
		var e = Z3(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.l * 100);
		return this.a === 1 ? `hsl(${t}, ${n}%, ${r}%)` : `hsla(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHex = function(e) {
		return e === void 0 && (e = !1), n6(this.r, this.g, this.b, e);
	}, e.prototype.toHexString = function(e) {
		return e === void 0 && (e = !1), "#" + this.toHex(e);
	}, e.prototype.toHex8 = function(e) {
		return e === void 0 && (e = !1), r6(this.r, this.g, this.b, this.a, e);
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
			return `${Math.round(U3(e, 255) * 100)}%`;
		};
		return {
			r: e(this.r),
			g: e(this.g),
			b: e(this.b),
			a: this.a
		};
	}, e.prototype.toPercentageRgbString = function() {
		var e = function(e) {
			return Math.round(U3(e, 255) * 100);
		};
		return this.a === 1 ? `rgb(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%)` : `rgba(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%, ${this.roundA})`;
	}, e.prototype.toName = function() {
		if (this.a === 0) return "transparent";
		if (this.a < 1) return !1;
		for (var e = "#" + n6(this.r, this.g, this.b, !1), t = 0, n = Object.entries(c6); t < n.length; t++) {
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
		return n.l += t / 100, n.l = W3(n.l), new e(n);
	}, e.prototype.brighten = function(t) {
		t === void 0 && (t = 10);
		var n = this.toRgb();
		return n.r = Math.max(0, Math.min(255, n.r - Math.round(255 * -(t / 100)))), n.g = Math.max(0, Math.min(255, n.g - Math.round(255 * -(t / 100)))), n.b = Math.max(0, Math.min(255, n.b - Math.round(255 * -(t / 100)))), new e(n);
	}, e.prototype.darken = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.l -= t / 100, n.l = W3(n.l), new e(n);
	}, e.prototype.tint = function(e) {
		return e === void 0 && (e = 10), this.mix("white", e);
	}, e.prototype.shade = function(e) {
		return e === void 0 && (e = 10), this.mix("black", e);
	}, e.prototype.desaturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s -= t / 100, n.s = W3(n.s), new e(n);
	}, e.prototype.saturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s += t / 100, n.s = W3(n.s), new e(n);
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
function _6(...e) {
	return new g6(...e);
}
function v6(e, t) {
	let n = e && e.a, r;
	r = e && e.hsl ? _6(e.hsl) : e && e.hex && e.hex.length > 0 ? _6(e.hex) : e && e.hsv ? _6(e.hsv) : e && e.rgba ? _6(e.rgba) : e && e.rgb ? _6(e.rgb) : _6(e), r && (r._a === void 0 || r._a === null) && r.setAlpha(n || r.getAlpha());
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
var y6 = {
	model: {
		prop: "modelValue",
		event: "update:modelValue"
	},
	props: ["modelValue"],
	data() {
		return { val: v6(this.modelValue) };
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
		this.val = v6(e);
	} },
	methods: {
		colorChange(e, t) {
			this.oldHue = this.colors.hsl.h, this.colors = v6(e, t || this.oldHue);
		},
		isValidHex(e) {
			return _6(e).isValid;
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
			return _6(e).getAlpha() === 0;
		}
	}
}, b6 = {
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
}, x6 = { class: "vc-editable-input" }, S6 = ["aria-labelledby"], C6 = ["id", "for"], w6 = { class: "vc-input__desc" };
N3(".vc-editable-input{position:relative}.vc-input__input{border:0;outline:none;padding:0}.vc-input__label{text-transform:capitalize}"), b6.render = function(e, t, r, i, a, o) {
	return X(), U("div", x6, [
		Z(n("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.val = e,
			"aria-labelledby": o.labelId,
			class: "vc-input__input",
			onKeydown: t[1] ||= (...e) => o.handleKeyDown && o.handleKeyDown(...e),
			onInput: t[2] ||= (...e) => o.update && o.update(...e)
		}, null, 40, S6), [[k, o.val]]),
		n("span", {
			id: o.labelId,
			for: r.label,
			class: "vc-input__label"
		}, K(o.labelSpanText), 9, C6),
		n("span", w6, K(r.desc), 1)
	]);
}, b6.__file = "src/components/editable-input/editable-input.vue", b6.install = P3;
// node_modules/@ckpack/vue-color/libs/utils/utils.js
function T6(e, t, n) {
	return t < n ? e < t ? t : e > n ? n : e : e < n ? n : e > t ? t : e;
}
// node_modules/@ckpack/vue-color/libs/components/saturation/index.js
var E6 = {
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
			let r = n.clientWidth, i = n.clientHeight, a = n.getBoundingClientRect().left + window.pageXOffset, o = n.getBoundingClientRect().top + window.pageYOffset, s = e.pageX || (e.touches ? e.touches[0].pageX : 0), c = e.pageY || (e.touches ? e.touches[0].pageY : 0), l = T6(s - a, 0, r), u = T6(c - o, 0, i), d = l / r, f = T6(-(u / i) + 1, 0, 1);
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
}, D6 = /*#__PURE__*/ n("div", { class: "vc-saturation--white" }, null, -1), O6 = /*#__PURE__*/ n("div", { class: "vc-saturation--black" }, null, -1), k6 = [/* @__PURE__ */ n("div", { class: "vc-saturation-circle" }, null, -1)];
N3(".vc-saturation,.vc-saturation--black,.vc-saturation--white{bottom:0;cursor:pointer;left:0;position:absolute;right:0;top:0}.vc-saturation--white{background:linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.vc-saturation--black{background:linear-gradient(0deg,#000,transparent)}.vc-saturation-pointer{cursor:pointer;position:absolute}.vc-saturation-circle{border-radius:50%;box-shadow:0 0 0 1.5px #fff,inset 0 0 1px 1px rgba(0,0,0,.3),0 0 1px 2px rgba(0,0,0,.4);cursor:head;height:4px;transform:translate(-2px,-2px);width:4px}"), E6.render = function(e, t, r, i, a, o) {
	return X(), U("div", {
		ref: "container",
		class: "vc-saturation",
		style: Ve({ background: o.bgColor }),
		onMousedown: t[0] ||= (...e) => o.handleMouseDown && o.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => o.handleChange && o.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => o.handleChange && o.handleChange(...e)
	}, [
		D6,
		O6,
		n("div", {
			class: "vc-saturation-pointer",
			style: Ve({
				top: o.pointerTop,
				left: o.pointerLeft
			})
		}, k6, 4)
	], 36);
}, E6.__file = "src/components/saturation/saturation.vue", E6.install = P3;
// node_modules/@ckpack/vue-color/libs/components/hue/index.js
var A6 = {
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
}, j6 = ["aria-valuenow"], M6 = [/* @__PURE__ */ n("div", { class: "vc-hue-picker" }, null, -1)];
N3(".vc-hue{border-radius:2px;bottom:0;left:0;position:absolute;right:0;top:0}.vc-hue--horizontal{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue--vertical{background:linear-gradient(0deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue-container{cursor:pointer;height:100%;margin:0 2px;position:relative}.vc-hue-pointer{position:absolute;z-index:2}.vc-hue-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), A6.render = function(e, t, r, i, a, o) {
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
	}, M6, 4)], 40, j6)], 2);
}, A6.__file = "src/components/hue/hue.vue", A6.install = P3;
// node_modules/@ckpack/vue-color/libs/components/chrome/index.js
var N6 = {
	name: "Chrome",
	components: {
		Saturation: E6,
		Hue: A6,
		Alpha: z3,
		EdIn: b6,
		Checkboard: I3
	},
	mixins: [y6],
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
}, P6 = { class: "vc-chrome-saturation-wrap" }, F6 = { class: "vc-chrome-body" }, I6 = { class: "vc-chrome-controls" }, L6 = { class: "vc-chrome-color-wrap" }, R6 = ["aria-label"], z6 = { class: "vc-chrome-sliders" }, B6 = { class: "vc-chrome-hue-wrap" }, V6 = {
	key: 0,
	class: "vc-chrome-alpha-wrap"
}, H6 = {
	key: 0,
	class: "vc-chrome-fields-wrap"
}, U6 = { class: "vc-chrome-fields" }, W6 = { class: "vc-chrome-field" }, G6 = { class: "vc-chrome-fields" }, K6 = { class: "vc-chrome-field" }, q6 = { class: "vc-chrome-field" }, J6 = { class: "vc-chrome-field" }, Y6 = {
	key: 0,
	class: "vc-chrome-field"
}, X6 = { class: "vc-chrome-fields" }, Z6 = { class: "vc-chrome-field" }, Q6 = { class: "vc-chrome-field" }, $6 = { class: "vc-chrome-field" }, eb = {
	key: 0,
	class: "vc-chrome-field"
}, tb = { class: "vc-chrome-toggle-icon" }, nb = [/* @__PURE__ */ n("path", {
	fill: "#333",
	d: "M12,18.17L8.83,15L7.42,16.41L12,21L16.59,16.41L15.17,15M12,5.83L15.17,9L16.58,7.59L12,3L7.41,7.59L8.83,9L12,5.83Z"
}, null, -1)], rb = { class: "vc-chrome-toggle-icon-highlight" };
// node_modules/@nextcloud/vue/dist/chunks/colors.mjs
N3(".vc-chrome{background:#fff;background-color:#fff;border-radius:2px;box-shadow:0 0 2px rgba(0,0,0,.3),0 4px 8px rgba(0,0,0,.3);box-sizing:initial;font-family:Menlo;width:225px}.vc-chrome-controls{display:flex}.vc-chrome-color-wrap{position:relative;width:36px}.vc-chrome-active-color{border-radius:15px;height:30px;overflow:hidden;position:relative;width:30px;z-index:1}.vc-chrome-color-wrap .vc-checkerboard{background-size:auto;border-radius:15px;height:30px;width:30px}.vc-chrome-sliders{flex:1}.vc-chrome-fields-wrap{display:flex;padding-top:16px}.vc-chrome-fields{display:flex;flex:1;margin-left:-6px}.vc-chrome-field{padding-left:6px;width:100%}.vc-chrome-toggle-btn{position:relative;text-align:right;width:32px}.vc-chrome-toggle-icon{cursor:pointer;margin-right:-4px;margin-top:12px;position:relative;z-index:2}.vc-chrome-toggle-icon-highlight{background:#eee;border-radius:4px;height:28px;left:12px;position:absolute;top:10px;width:24px}.vc-chrome-hue-wrap{margin-bottom:8px}.vc-chrome-alpha-wrap,.vc-chrome-hue-wrap{height:10px;position:relative}.vc-chrome-alpha-wrap .vc-alpha-gradient,.vc-chrome-hue-wrap .vc-hue{border-radius:2px}.vc-chrome-alpha-wrap .vc-alpha-picker,.vc-chrome-hue-wrap .vc-hue-picker{background-color:#f8f8f8;border-radius:6px;box-shadow:0 1px 4px 0 rgba(0,0,0,.37);height:12px;transform:translate(-6px,-2px);width:12px}.vc-chrome-body{background-color:#fff;padding:16px 16px 12px}.vc-chrome-saturation-wrap{border-radius:2px 2px 0 0;overflow:hidden;padding-bottom:55%;position:relative;width:100%}.vc-chrome-saturation-wrap .vc-saturation-circle{height:12px;width:12px}.vc-chrome-fields .vc-input__input{border:none;border-radius:2px;box-shadow:inset 0 0 0 1px #dadada;color:#333;font-size:11px;height:21px;text-align:center;width:100%}.vc-chrome-fields .vc-input__label{color:#969696;display:block;font-size:11px;line-height:11px;margin-top:12px;text-align:center;text-transform:uppercase}.vc-chrome__disable-alpha .vc-chrome-active-color{height:18px;width:18px}.vc-chrome__disable-alpha .vc-chrome-color-wrap{width:30px}.vc-chrome__disable-alpha .vc-chrome-hue-wrap{margin-bottom:4px;margin-top:4px}"), N6.render = function(e, t, r, i, a, o) {
	let s = ye("Saturation"), c = ye("Checkboard"), l = ye("Hue"), u = ye("Alpha"), d = ye("EdIn");
	return X(), U("div", {
		role: "application",
		"aria-label": "Chrome color picker",
		class: J(["vc-chrome", [r.disableAlpha ? "vc-chrome__disable-alpha" : ""]])
	}, [n("div", P6, [R(s, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), n("div", F6, [n("div", I6, [n("div", L6, [n("div", {
		"aria-label": `current color is ${e.colors.hex}`,
		class: "vc-chrome-active-color",
		style: Ve({ background: o.activeColor })
	}, null, 12, R6), r.disableAlpha ? Y("v-if", !0) : (X(), z(c, { key: 0 }))]), n("div", z6, [n("div", B6, [R(l, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), r.disableAlpha ? Y("v-if", !0) : (X(), U("div", V6, [R(u, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]))])]), r.disableFields ? Y("v-if", !0) : (X(), U("div", H6, [
		Z(n("div", U6, [Y(" hex "), n("div", W6, [o.hasAlpha ? Y("v-if", !0) : (X(), z(d, {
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
		Z(n("div", G6, [
			Y(" rgba "),
			n("div", K6, [R(d, {
				label: "r",
				value: e.colors.rgba.r,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", q6, [R(d, {
				label: "g",
				value: e.colors.rgba.g,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", J6, [R(d, {
				label: "b",
				value: e.colors.rgba.b,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? Y("v-if", !0) : (X(), U("div", Y6, [R(d, {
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
		Z(n("div", X6, [
			Y(" hsla "),
			n("div", Z6, [R(d, {
				label: "h",
				value: o.hsl.h,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", Q6, [R(d, {
				label: "s",
				value: o.hsl.s,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", $6, [R(d, {
				label: "l",
				value: o.hsl.l,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? Y("v-if", !0) : (X(), U("div", eb, [R(d, {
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
		}, [n("div", tb, [(X(), U("svg", {
			style: {
				width: "24px",
				height: "24px"
			},
			viewBox: "0 0 24 24",
			onMouseover: t[0] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseenter: t[1] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseout: t[2] ||= (...e) => o.hideHighlight && o.hideHighlight(...e)
		}, nb, 32))]), Z(n("div", rb, null, 512), [[Ct, a.highlight]])]),
		Y(" btn ")
	]))])], 2);
}, N6.__file = "src/components/chrome/chrome.vue", N6.install = P3, e(vt);
var ib = class {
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
}, ab = new ib(182, 70, 157, B("Purple")), ob = new ib(221, 203, 85, B("Gold")), sb = new ib(0, 130, 201, B("Nextcloud blue")), cb = new ib(0, 0, 0, B("Black")), lb = new ib(255, 255, 255, B("White")), ub = [
	ab,
	new ib(191, 103, 139, B("Rosy brown")),
	new ib(201, 136, 121, B("Feldspar")),
	new ib(211, 169, 103, B("Whiskey")),
	ob,
	new ib(165, 184, 114, B("Olivine")),
	new ib(110, 166, 143, B("Acapulco")),
	new ib(55, 148, 172, B("Boston Blue")),
	sb,
	new ib(45, 115, 190, B("Mariner")),
	new ib(91, 100, 179, B("Blue Violet")),
	new ib(136, 85, 168, B("Deluge"))
];
// node_modules/@nextcloud/vue/dist/chunks/NcColorPicker.mjs
e(jt);
var db = ["aria-label"], fb = {
	key: 0,
	class: "color-picker__simple"
}, pb = [
	"aria-label",
	"name",
	"checked",
	"onClick"
], mb = ["title"], hb = [
	"aria-label",
	"name",
	"checked"
], gb = {
	key: 0,
	class: "color-picker__navigation"
}, _b = /* @__PURE__ */ bt(/* @__PURE__ */ G({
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
		let r = se(e, "modelValue"), i = se(e, "open"), a = e, o = t, s = /^#([a-f0-9]{3}|[a-f0-9]{6})$/i, c = ae(), l = E(!1), d = M(() => {
			let e = a.palette;
			for (let t of e) if (typeof t == "string" && !t.match(s) || typeof t == "object" && !t.color?.match(s)) {
				ot.error("[NcColorPicker] Invalid palette passed", { color: t }), e = [];
				break;
			}
			return e.length === 0 && (e = a.clearable ? [
				...ub,
				cb,
				lb
			] : [...ub]), e.map((e) => ({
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
			return g(e) > .5 ? cb.color : lb.color;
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
			trigger: P((e) => [Rt(t.$slots, "default", it(Ge(e)), void 0, !0)]),
			default: P((t) => [n("div", {
				role: "dialog",
				class: J(["color-picker", {
					"color-picker--advanced-fields": l.value && e.advancedFields,
					"color-picker--clearable": e.clearable
				}]),
				"aria-modal": "true",
				"aria-label": W(B)("Color picker")
			}, [R(Ee, {
				name: "slide",
				mode: "out-in"
			}, {
				default: P(() => [l.value ? (X(), z(W(N6), {
					key: 1,
					class: "color-picker__advanced",
					disableAlpha: "",
					disableFields: !e.advancedFields,
					modelValue: r.value ?? "#000000",
					"onUpdate:modelValue": m
				}, null, 8, ["disableFields", "modelValue"])) : (X(), U("div", fb, [(X(!0), U(I, null, u(d.value, ({ color: e, name: t }, i) => (X(), U("label", {
					key: i,
					class: J(["color-picker__simple-color-circle", { "color-picker__simple-color-circle--active": e === r.value }]),
					style: Ve({
						backgroundColor: e,
						color: h(e)
					})
				}, [e === r.value ? (X(), z(W(Je), {
					key: 0,
					path: W(x)
				}, null, 8, ["path"])) : Y("", !0), n("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": t,
					name: `color-picker-${W(c)}`,
					checked: e === r.value,
					onClick: (t) => p(e)
				}, null, 8, pb)], 6))), 128)), e.clearable ? (X(), U("label", {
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
				}, null, 8, hb)], 8, mb)) : Y("", !0)]))]),
				_: 1
			}), e.paletteOnly ? Y("", !0) : (X(), U("div", gb, [l.value ? (X(), z(W(V), {
				key: 0,
				"aria-label": W(B)("Back"),
				title: W(B)("Back"),
				variant: "tertiary",
				onClick: a[1] ||= (e) => l.value = !1
			}, {
				icon: P(() => [R(W(Je), {
					directional: "",
					path: W(xe)
				}, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])) : (X(), z(W(V), {
				key: 1,
				"aria-label": W(B)("More options"),
				title: W(B)("More options"),
				variant: "tertiary",
				onClick: a[2] ||= (e) => l.value = !0
			}, {
				icon: P(() => [R(W(Je), { path: W(Me) }, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])), R(W(V), {
				variant: "primary",
				onClick: (e) => f(t.hide)
			}, {
				default: P(() => [H(K(W(B)("Choose")), 1)]),
				_: 1
			}, 8, ["onClick"])]))], 10, db)]),
			_: 3
		}, 8, ["shown", "container"]));
	}
}), [["__scopeId", "data-v-fab7cffe"]]);
// src/utils/infoFields.ts
function vb(e, t, n) {
	let r = e.filter((e) => e !== t);
	return n ? r : [...r, t];
}
// node_modules/vue-material-design-icons/OfficeBuilding.vue
var yb = {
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
}, bb = ["aria-hidden", "aria-label"], xb = [
	"fill",
	"width",
	"height"
], Sb = { key: 0 };
function Cb(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Sb, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M5,3V21H11V17.5H13V21H19V3H5M7,5H9V7H7V5M11,5H13V7H11V5M15,5H17V7H15V5M7,9H9V11H7V9M11,9H13V11H11V9M15,9H17V11H15V9M7,13H9V15H7V13M11,13H13V15H11V13M15,13H17V15H15V13M7,17H9V19H7V17M15,17H17V19H15V17Z" }, null, -1)], 8, xb))], 16, bb);
}
var wb = /*#__PURE__*/ Q(yb, [["render", Cb]]), Tb = {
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
}, Eb = ["aria-hidden", "aria-label"], Db = [
	"fill",
	"width",
	"height"
], Ob = { key: 0 };
function kb(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Ob, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M11.5,1L2,6V8H21V6M16,10V17H19V10M2,22H21V19H2M10,10V17H13V10M4,10V17H7V10H4Z" }, null, -1)], 8, Db))], 16, Eb);
}
var Ab = /*#__PURE__*/ Q(Tb, [["render", kb]]), jb = {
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
}, Mb = ["aria-hidden", "aria-label"], Nb = [
	"fill",
	"width",
	"height"
], Pb = { key: 0 };
function Fb(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Pb, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z" }, null, -1)], 8, Nb))], 16, Mb);
}
var Ib = /*#__PURE__*/ Q(jb, [["render", Fb]]), Lb = {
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
}, Rb = ["aria-hidden", "aria-label"], zb = [
	"fill",
	"width",
	"height"
], Bb = { key: 0 };
function Vb(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Bb, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19.7 12.9L14 18.6H11.7V16.3L17.4 10.6L19.7 12.9M23.1 12.1C23.1 12.4 22.8 12.7 22.5 13L20 15.5L19.1 14.6L21.7 12L21.1 11.4L20.4 12.1L18.1 9.8L20.3 7.7C20.5 7.5 20.9 7.5 21.2 7.7L22.6 9.1C22.8 9.3 22.8 9.7 22.6 10C22.4 10.2 22.2 10.4 22.2 10.6C22.2 10.8 22.4 11 22.6 11.2C22.9 11.5 23.2 11.8 23.1 12.1M3 20V4H10V9H15V10.5L17 8.5V8L11 2H3C1.9 2 1 2.9 1 4V20C1 21.1 1.9 22 3 22H15C16.1 22 17 21.1 17 20H3M11 17.1C10.8 17.1 10.6 17.2 10.5 17.2L10 15H8.5L6.4 16.7L7 14H5.5L4.5 19H6L8.9 16.4L9.5 18.7H10.5L11 18.6V17.1Z" }, null, -1)], 8, zb))], 16, Rb);
}
var Hb = /*#__PURE__*/ Q(Lb, [["render", Vb]]), Ub = {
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
}, Wb = ["aria-hidden", "aria-label"], Gb = [
	"fill",
	"width",
	"height"
], Kb = { key: 0 };
function qb(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Kb, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z" }, null, -1)], 8, Gb))], 16, Wb);
}
var Jb = /*#__PURE__*/ Q(Ub, [["render", qb]]), Yb = {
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
}, Xb = ["aria-hidden", "aria-label"], Zb = [
	"fill",
	"width",
	"height"
], Qb = { key: 0 };
function $b(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", Qb, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M18.5,3.5L3.5,18.5L5.5,20.5L20.5,5.5M7,4A3,3 0 0,0 4,7A3,3 0 0,0 7,10A3,3 0 0,0 10,7A3,3 0 0,0 7,4M17,14A3,3 0 0,0 14,17A3,3 0 0,0 17,20A3,3 0 0,0 20,17A3,3 0 0,0 17,14Z" }, null, -1)], 8, Zb))], 16, Xb);
}
var e8 = /*#__PURE__*/ Q(Yb, [["render", $b]]), t8 = {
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
}, n8 = ["aria-hidden", "aria-label"], r8 = [
	"fill",
	"width",
	"height"
], i8 = { key: 0 };
function a8(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", i8, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M20,8H4V6H20M20,18H4V12H20M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, r8))], 16, n8);
}
var o8 = /*#__PURE__*/ Q(t8, [["render", a8]]), s8 = {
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
}, c8 = ["aria-hidden", "aria-label"], l8 = [
	"fill",
	"width",
	"height"
], u8 = { key: 0 };
function d8(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", u8, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M22 6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6M20 6L12 11L4 6H20M20 18H4V8L12 13L20 8V18Z" }, null, -1)], 8, l8))], 16, c8);
}
var f8 = /*#__PURE__*/ Q(s8, [["render", d8]]), p8 = {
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
}, m8 = ["aria-hidden", "aria-label"], h8 = [
	"fill",
	"width",
	"height"
], g8 = { key: 0 };
function _8(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", g8, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z" }, null, -1)], 8, h8))], 16, m8);
}
var v8 = /*#__PURE__*/ Q(p8, [["render", _8]]), y8 = {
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
}, b8 = ["aria-hidden", "aria-label"], x8 = [
	"fill",
	"width",
	"height"
], S8 = { key: 0 };
function C8(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", S8, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M3 4C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H13.5A6.5 6.5 0 0 1 13 18H3V8L11 13L19 8V11A6.5 6.5 0 0 1 19.5 11A6.5 6.5 0 0 1 21 11.18V6C21 4.9 20.1 4 19 4H3M3 6H19L11 11L3 6M19 12L16.75 14.25L19 16.5V15C20.38 15 21.5 16.12 21.5 17.5C21.5 17.9 21.41 18.28 21.24 18.62L22.33 19.71C22.75 19.08 23 18.32 23 17.5C23 15.29 21.21 13.5 19 13.5V12M15.67 15.29C15.25 15.92 15 16.68 15 17.5C15 19.71 16.79 21.5 19 21.5V23L21.25 20.75L19 18.5V20C17.62 20 16.5 18.88 16.5 17.5C16.5 17.1 16.59 16.72 16.76 16.38L15.67 15.29Z" }, null, -1)], 8, x8))], 16, b8);
}
var w8 = /*#__PURE__*/ Q(y8, [["render", C8]]), T8 = {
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
}, E8 = ["aria-hidden", "aria-label"], D8 = [
	"fill",
	"width",
	"height"
], O8 = { key: 0 };
function k8(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", O8, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M20,18H4V8H20M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z" }, null, -1)], 8, D8))], 16, E8);
}
var A8 = /*#__PURE__*/ Q(T8, [["render", k8]]), j8 = {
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
}, M8 = ["aria-hidden", "aria-label"], N8 = [
	"fill",
	"width",
	"height"
], P8 = { key: 0 };
function F8(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", P8, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,3.18L19,6.3V11.22C19,12.92 18.5,14.65 17.65,16.17C16,14.94 13.26,14.5 12,14.5C10.74,14.5 8,14.94 6.35,16.17C5.5,14.65 5,12.92 5,11.22V6.3L12,3.18M12,6A3.5,3.5 0 0,0 8.5,9.5A3.5,3.5 0 0,0 12,13A3.5,3.5 0 0,0 15.5,9.5A3.5,3.5 0 0,0 12,6M12,8A1.5,1.5 0 0,1 13.5,9.5A1.5,1.5 0 0,1 12,11A1.5,1.5 0 0,1 10.5,9.5A1.5,1.5 0 0,1 12,8M12,16.5C13.57,16.5 15.64,17.11 16.53,17.84C15.29,19.38 13.7,20.55 12,21C10.3,20.55 8.71,19.38 7.47,17.84C8.37,17.11 10.43,16.5 12,16.5Z" }, null, -1)], 8, N8))], 16, M8);
}
var I8 = /*#__PURE__*/ Q(j8, [["render", F8]]), L8 = {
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
}, R8 = ["aria-hidden", "aria-label"], z8 = [
	"fill",
	"width",
	"height"
], B8 = { key: 0 };
function V8(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", B8, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M21 18H15V15H13.3C12.2 17.4 9.7 19 7 19C3.1 19 0 15.9 0 12S3.1 5 7 5C9.7 5 12.2 6.6 13.3 9H24V15H21V18M17 16H19V13H22V11H11.9L11.7 10.3C11 8.3 9.1 7 7 7C4.2 7 2 9.2 2 12S4.2 17 7 17C9.1 17 11 15.7 11.7 13.7L11.9 13H17V16M7 15C5.3 15 4 13.7 4 12S5.3 9 7 9 10 10.3 10 12 8.7 15 7 15M7 11C6.4 11 6 11.4 6 12S6.4 13 7 13 8 12.6 8 12 7.6 11 7 11Z" }, null, -1)], 8, z8))], 16, R8);
}
var H8 = /*#__PURE__*/ Q(L8, [["render", V8]]), U8 = {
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
}, W8 = ["aria-hidden", "aria-label"], G8 = [
	"fill",
	"width",
	"height"
], K8 = { key: 0 };
function q8(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", K8, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2M7.5,13A2.5,2.5 0 0,0 5,15.5A2.5,2.5 0 0,0 7.5,18A2.5,2.5 0 0,0 10,15.5A2.5,2.5 0 0,0 7.5,13M16.5,13A2.5,2.5 0 0,0 14,15.5A2.5,2.5 0 0,0 16.5,18A2.5,2.5 0 0,0 19,15.5A2.5,2.5 0 0,0 16.5,13Z" }, null, -1)], 8, G8))], 16, W8);
}
var J8 = /*#__PURE__*/ Q(U8, [["render", q8]]), Y8 = () => Zs("/api-keys"), X8 = (e, t, n = null) => Qs("/api-keys", { data: {
	name: e,
	scopes: t,
	rateLimit: n
} }), Z8 = (e) => tc(`/api-keys/${e}`);
// src/apiKeyScopes.ts
function Q8() {
	let e = Lt("rechnungswerk", "apiKeyScopes", []);
	return Array.isArray(e) ? e.filter((e) => typeof e == "string") : [];
}
// src/components/ApiKeysSection.vue?vue&type=script&setup=true&lang.ts
var $8 = { class: "rw-api-keys" }, ex = { class: "rw-hint" }, tx = { class: "rw-api-keys__plaintext" }, nx = {
	key: 2,
	class: "rw-api-keys__table"
}, rx = { class: "rw-api-keys__actions-head" }, ix = { class: "rw-api-keys__scopes" }, ax = {
	key: 3,
	class: "rw-hint"
}, ox = { class: "rw-api-keys__modal" }, sx = { class: "field" }, cx = ["placeholder"], lx = { class: "rw-hint" }, ux = { class: "field" }, dx = ["value"], fx = { class: "field" }, px = ["placeholder"], mx = { class: "rw-api-keys__actions" }, hx = 1e4, gx = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "ApiKeysSection",
	setup(e) {
		let t = Q8(), r = {
			"invoices:create": A("rechnungswerk", "Rechnungen anlegen"),
			"invoices:commit": A("rechnungswerk", "Festschreiben"),
			"invoices:send": A("rechnungswerk", "Versenden"),
			"invoices:pay": A("rechnungswerk", "Als bezahlt markieren"),
			"invoices:cancel": A("rechnungswerk", "Stornieren"),
			"invoices:read": A("rechnungswerk", "Rechnungen lesen"),
			"invoices:pdf": A("rechnungswerk", "PDF abrufen"),
			"invoices:delete": A("rechnungswerk", "Eigene Entwürfe löschen"),
			"mandates:create": A("rechnungswerk", "Mandate anlegen"),
			"mandates:read": A("rechnungswerk", "Alle Mandate lesen"),
			"mandates:revoke": A("rechnungswerk", "Selbst angelegte Mandate widerrufen")
		}, i = E([]), a = E(!1), o = E(""), s = E([]), c = E(""), l = E(!1), d = E(""), f = E(""), p = E(!1), m = E(""), h = E(!1), g = E(null), _ = E(null), v = M(() => o.value.trim() !== "" && s.value.length > 0);
		function y(e) {
			return r[e] ?? e;
		}
		function b(e) {
			return e.map(y);
		}
		function x(e) {
			return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString();
		}
		async function S() {
			try {
				i.value = await Y8(), d.value = "";
			} catch (e) {
				d.value = e.message ?? A("rechnungswerk", "API-Schlüssel konnten nicht geladen werden.");
			}
		}
		async function C() {
			l.value = !0, f.value = "", p.value = !1;
			try {
				let e = c.value === "" ? null : Number(c.value), t = await X8(o.value.trim(), [...s.value], e);
				m.value = t.plaintext, h.value = !1, a.value = !1, o.value = "", s.value = [], c.value = "", await S();
			} catch (e) {
				let { message: t, werkplusLimit: n } = e;
				f.value = t ?? A("rechnungswerk", "Anlegen fehlgeschlagen."), p.value = n === !0;
			} finally {
				l.value = !1;
			}
		}
		async function ee() {
			let e = g.value;
			if (g.value = null, e !== null) {
				l.value = !0;
				try {
					await Z8(e), await S();
				} catch (e) {
					d.value = e.message ?? A("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					l.value = !1;
				}
			}
		}
		async function te() {
			try {
				await navigator.clipboard.writeText(m.value);
			} catch {}
			h.value = !0;
		}
		return Ht(S), (e, r) => (X(), U("div", $8, [
			n("p", ex, K(W(A)("rechnungswerk", "Ein API-Schlüssel erlaubt anderen Programmen Zugriff auf diese RechnungsWerk-Instanz, ohne eine Anmeldung. Der Schlüssel wird nur einmalig angezeigt.")), 1),
			d.value ? (X(), z(W($), {
				key: 0,
				type: "error",
				text: d.value
			}, null, 8, ["text"])) : Y("", !0),
			m.value ? (X(), z(W($), {
				key: 1,
				type: "success"
			}, {
				default: P(() => [
					n("p", null, K(W(A)("rechnungswerk", "Das ist dein neuer API-Schlüssel:")), 1),
					n("p", null, [n("code", tx, K(m.value), 1)]),
					n("p", null, K(W(A)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er wird nie wieder angezeigt.")), 1),
					R(W(V), { onClick: te }, {
						default: P(() => [H(K(h.value ? W(A)("rechnungswerk", "Kopiert") : W(A)("rechnungswerk", "Kopieren")), 1)]),
						_: 1
					})
				]),
				_: 1
			})) : Y("", !0),
			i.value.length > 0 ? (X(), U("table", nx, [n("thead", null, [n("tr", null, [
				n("th", null, K(W(A)("rechnungswerk", "Name")), 1),
				n("th", null, K(W(A)("rechnungswerk", "Schlüssel")), 1),
				n("th", null, K(W(A)("rechnungswerk", "Rechte")), 1),
				n("th", null, K(W(A)("rechnungswerk", "Anfragen pro Minute")), 1),
				n("th", null, K(W(A)("rechnungswerk", "Zuletzt verwendet")), 1),
				n("th", null, [n("span", rx, K(W(A)("rechnungswerk", "Aktionen")), 1)])
			])]), n("tbody", null, [(X(!0), U(I, null, u(i.value, (e) => (X(), U("tr", {
				key: e.id,
				class: J({ "rw-api-keys__row--revoked": e.revokedAt !== null })
			}, [
				n("td", null, K(e.name), 1),
				n("td", null, [n("code", null, K(e.keyPrefix) + "…", 1)]),
				n("td", null, [n("span", ix, K(b(e.scopes).join(", ")), 1)]),
				n("td", null, K(e.rateLimit ?? W(A)("rechnungswerk", "Standard (60)")), 1),
				n("td", null, [e.revokedAt === null ? e.lastUsedAt ? (X(), U(I, { key: 1 }, [H(K(x(e.lastUsedAt)), 1)], 64)) : (X(), U(I, { key: 2 }, [H(K(W(A)("rechnungswerk", "nie")), 1)], 64)) : (X(), U(I, { key: 0 }, [H(K(W(A)("rechnungswerk", "Widerrufen")), 1)], 64))]),
				n("td", null, [e.revokedAt === null ? (X(), z(W(V), {
					key: 0,
					variant: "tertiary",
					disabled: l.value,
					onClick: (t) => g.value = e.id
				}, {
					default: P(() => [H(K(W(A)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])) : Y("", !0)])
			], 2))), 128))])])) : (X(), U("p", ax, K(W(A)("rechnungswerk", "Noch kein API-Schlüssel angelegt.")), 1)),
			R(W(V), {
				variant: "primary",
				disabled: l.value,
				onClick: r[0] ||= (e) => a.value = !0
			}, {
				default: P(() => [H(K(W(A)("rechnungswerk", "API-Schlüssel anlegen")), 1)]),
				_: 1
			}, 8, ["disabled"]),
			a.value ? (X(), z(W(Vt), {
				key: 4,
				name: W(A)("rechnungswerk", "API-Schlüssel anlegen"),
				onClose: r[5] ||= (e) => a.value = !1
			}, {
				default: P(() => [n("div", ox, [
					n("h3", null, K(W(A)("rechnungswerk", "API-Schlüssel anlegen")), 1),
					n("label", sx, [
						n("span", null, K(W(A)("rechnungswerk", "Name")), 1),
						Z(n("input", {
							ref_key: "nameInput",
							ref: _,
							"onUpdate:modelValue": r[1] ||= (e) => o.value = e,
							class: "input",
							type: "text",
							maxlength: "64",
							placeholder: W(A)("rechnungswerk", "z. B. WerkPlus")
						}, null, 8, cx), [[k, o.value]]),
						n("span", lx, K(W(A)("rechnungswerk", "Der Name ist im Protokoll für alle App-Nutzer sichtbar.")), 1)
					]),
					n("div", ux, [n("span", null, K(W(A)("rechnungswerk", "Rechte")), 1), (X(!0), U(I, null, u(W(t), (e) => (X(), U("label", {
						key: e,
						class: "rw-api-keys__scope"
					}, [Z(n("input", {
						"onUpdate:modelValue": r[2] ||= (e) => s.value = e,
						type: "checkbox",
						value: e
					}, null, 8, dx), [[ke, s.value]]), H(" " + K(y(e)), 1)]))), 128))]),
					n("label", fx, [n("span", null, K(W(A)("rechnungswerk", "Anfragen pro Minute")), 1), Z(n("input", {
						"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
						class: "input",
						type: "number",
						min: "1",
						max: hx,
						placeholder: W(A)("rechnungswerk", "Standard: 60")
					}, null, 8, px), [[k, c.value]])]),
					f.value ? (X(), z(W($), {
						key: 0,
						type: "error"
					}, {
						default: P(() => [n("p", null, K(f.value), 1), p.value ? (X(), z(H4, { key: 0 })) : Y("", !0)]),
						_: 1
					})) : Y("", !0),
					n("div", mx, [R(W(V), { onClick: r[4] ||= (e) => a.value = !1 }, {
						default: P(() => [H(K(W(A)("rechnungswerk", "Abbrechen")), 1)]),
						_: 1
					}), R(W(V), {
						variant: "primary",
						disabled: l.value || !v.value,
						onClick: C
					}, {
						default: P(() => [H(K(W(A)("rechnungswerk", "Anlegen")), 1)]),
						_: 1
					}, 8, ["disabled"])])
				])]),
				_: 1
			}, 8, ["name"])) : Y("", !0),
			R(em, {
				open: g.value !== null,
				name: W(A)("rechnungswerk", "API-Schlüssel widerrufen"),
				message: W(A)("rechnungswerk", "Programme mit diesem Schlüssel verlieren sofort den Zugang. Widerrufen lässt sich ein Schlüssel nicht rückgängig machen. Fortfahren?"),
				confirmLabel: W(A)("rechnungswerk", "Widerrufen"),
				onClose: r[6] ||= (e) => g.value = null,
				onConfirm: ee
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-a208c446"]]), _x = Gt("/apps/rechnungswerk/api/v1/settings/mcp"), vx = {
	async get() {
		return (await Pt.get(_x)).data;
	},
	async setSwitchedOn(e) {
		return (await Pt.put(_x, { switchedOn: e })).data;
	},
	async setKeyDays(e) {
		return (await Pt.put(_x, { keyDays: e })).data;
	},
	async blockAccess(e) {
		return (await Pt.post(`${_x}/accesses/${e}/block`)).data;
	},
	async unblockAccess(e) {
		return (await Pt.post(`${_x}/accesses/${e}/unblock`)).data;
	}
}, yx = { class: "mcp" }, bx = { class: "mcp__hint" }, xx = { class: "mcp__hint mcp__hint--small" }, Sx = {
	class: "mcp__link",
	href: "https://github.com/cpcMomentum/rechnungswerk/blob/main/docs/mcp.md",
	target: "_blank",
	rel: "noopener noreferrer"
}, Cx = { class: "mcp__subheading" }, wx = { class: "mcp__row" }, Tx = { class: "mcp__hint mcp__hint--small" }, Ex = { class: "mcp__subheading" }, Dx = {
	key: 5,
	class: "mcp__hint"
}, Ox = {
	key: 6,
	class: "mcp__scroll"
}, kx = { class: "mcp__table" }, Ax = { scope: "col" }, jx = { scope: "col" }, Mx = { scope: "col" }, Nx = { scope: "col" }, Px = { scope: "col" }, Fx = { class: "hidden-visually" }, Ix = { scope: "row" }, Lx = { class: "mcp__sub" }, Rx = {
	key: 0,
	class: "mcp__blocked"
}, zx = { class: "mcp__hint mcp__hint--small" }, Bx = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "McpSettings",
	setup(e) {
		let t = E(null), r = E(!1), i = E(""), a = E(!1), o = E(""), s = E(""), c = E("");
		async function l() {
			try {
				t.value = await vx.get(), s.value = String(t.value.keyDays);
			} catch (e) {
				e.response?.status === 403 ? a.value = !0 : i.value = A("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}
		async function d(e) {
			r.value = !0, o.value = "";
			try {
				t.value = await vx.setSwitchedOn(e);
			} catch (e) {
				o.value = f(e);
			} finally {
				r.value = !1;
			}
		}
		function f(e) {
			return e.response?.data?.error ?? A("rechnungswerk", "Die Einstellung konnte nicht gespeichert werden.");
		}
		async function p() {
			c.value = "";
			let e = Number(s.value);
			if (s.value.trim() === "" || !Number.isInteger(e)) c.value = A("rechnungswerk", "Bitte eine ganze Zahl eingeben.");
			else {
				r.value = !0;
				try {
					t.value = await vx.setKeyDays(e), s.value = String(t.value.keyDays);
				} catch (e) {
					c.value = f(e);
				} finally {
					r.value = !1;
				}
			}
		}
		function m(e) {
			if (e.via === "key") return e.keyName === null ? A("rechnungswerk", "Schlüssel (gelöscht)") : A("rechnungswerk", "Schlüssel „{name}“", { name: e.keyName });
			let t = e.credential.length > 16 ? `${e.credential.slice(0, 16)}…` : e.credential;
			return A("rechnungswerk", "OAuth-Client {id}", { id: t });
		}
		async function h(e, n) {
			r.value = !0, o.value = "";
			try {
				t.value = n ? await vx.blockAccess(e.id) : await vx.unblockAccess(e.id);
			} catch (e) {
				o.value = f(e);
			} finally {
				r.value = !1;
			}
		}
		return Ht(l), (e, l) => (X(), U("div", yx, [
			n("p", bx, K(W(A)("rechnungswerk", "Claude kann RechnungsWerk über MCP lesen, Rechnungsentwürfe anlegen, festschreiben, stornieren und versenden, immer mit den Rechten der angemeldeten Person. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			a.value ? (X(), z(W($), {
				key: 0,
				type: "info",
				text: W(A)("rechnungswerk", "Diesen Bereich verwalten Nextcloud-Server-Administratoren.")
			}, null, 8, ["text"])) : Y("", !0),
			i.value ? (X(), z(W($), {
				key: 1,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : Y("", !0),
			t.value ? (X(), U(I, { key: 2 }, [
				t.value.licensed ? Y("", !0) : (X(), z(W($), {
					key: 0,
					type: "info"
				}, {
					default: P(() => [n("p", null, K(W(A)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von Claude ab, die Einstellungen bleiben gespeichert.")), 1), R(H4)]),
					_: 1
				})),
				R(W(wt), {
					modelValue: t.value.switchedOn,
					disabled: r.value || !t.value.licensed && !t.value.switchedOn,
					type: "switch",
					"onUpdate:modelValue": d
				}, {
					default: P(() => [H(K(W(A)("rechnungswerk", "MCP-Endpunkt eingeschaltet")), 1)]),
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
					default: P(() => [n("p", null, K(W(A)("rechnungswerk", "Der Endpunkt ist eingerichtet. In Claude wird diese Adresse eingetragen:")), 1), n("p", null, [n("code", null, K(t.value.resourceUrl), 1)])]),
					_: 1
				})) : t.value.switchedOn && t.value.problems.length ? (X(), z(W($), {
					key: 3,
					type: "warning"
				}, {
					default: P(() => [(X(!0), U(I, null, u(t.value.problems, (e) => (X(), U("p", {
						key: e,
						class: "mcp__problem"
					}, K(e), 1))), 128))]),
					_: 1
				})) : Y("", !0),
				n("p", xx, [H(K(W(A)("rechnungswerk", "Für Schlüssel ist kein occ nötig: Die Endpunkt-URL wird beim Einschalten automatisch gesetzt, und die Nutzer erzeugen ihre Schlüssel selbst in RechnungsWerk unter Einstellungen › KI-Zugriff. Nur die zugelassenen oidc-Clients für claude.ai werden weiterhin per occ eingetragen. Die Schritte stehen in der Anleitung.")) + " ", 1), n("a", Sx, K(W(A)("rechnungswerk", "Anleitung öffnen")), 1)]),
				n("h4", Cx, K(W(A)("rechnungswerk", "Gültigkeit neuer Schlüssel")), 1),
				c.value ? (X(), z(W($), {
					key: 4,
					type: "error",
					text: c.value
				}, null, 8, ["text"])) : Y("", !0),
				n("div", wx, [R(W(ht), {
					id: "mcp-key-days",
					modelValue: s.value,
					"onUpdate:modelValue": l[0] ||= (e) => s.value = e,
					class: "mcp__days",
					type: "number",
					min: t.value.minKeyDays,
					max: t.value.maxKeyDays,
					labelOutside: !0,
					label: W(A)("rechnungswerk", "Gültigkeit neuer Schlüssel (Tage)"),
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
					default: P(() => [H(K(W(A)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				n("p", Tx, K(W(A)("rechnungswerk", "Zwischen {min} und {max} Tagen. Gilt für Schlüssel, die danach erzeugt werden.", {
					min: String(t.value.minKeyDays),
					max: String(t.value.maxKeyDays)
				})), 1),
				n("h4", Ex, K(W(A)("rechnungswerk", "Zugänge")), 1),
				t.value.accesses.length === 0 ? (X(), U("p", Dx, K(W(A)("rechnungswerk", "Noch keine Verbindungen.")), 1)) : (X(), U("div", Ox, [n("table", kx, [n("thead", null, [n("tr", null, [
					n("th", Ax, K(W(A)("rechnungswerk", "Person")), 1),
					n("th", jx, K(W(A)("rechnungswerk", "Seit")), 1),
					n("th", Mx, K(W(A)("rechnungswerk", "Zuletzt benutzt")), 1),
					n("th", Nx, K(W(A)("rechnungswerk", "Status")), 1),
					n("th", Px, [n("span", Fx, K(W(A)("rechnungswerk", "Aktionen")), 1)])
				])]), n("tbody", null, [(X(!0), U(I, null, u(t.value.accesses, (e) => (X(), U("tr", { key: e.id }, [
					n("th", Ix, [H(K(e.displayName) + " ", 1), n("span", Lx, K(m(e)), 1)]),
					n("td", null, K(W(B4)(e.firstSeen)), 1),
					n("td", null, K(W(B4)(e.lastUsed)), 1),
					n("td", null, [e.blockedAt === null ? (X(), U(I, { key: 1 }, [H(K(W(A)("rechnungswerk", "Aktiv")), 1)], 64)) : (X(), U("span", Rx, K(W(A)("rechnungswerk", "Gesperrt")), 1))]),
					n("td", null, [e.blockedAt === null ? (X(), z(W(V), {
						key: 1,
						disabled: r.value,
						onClick: (t) => h(e, !0)
					}, {
						default: P(() => [H(K(W(A)("rechnungswerk", "Sperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : (X(), z(W(V), {
						key: 0,
						disabled: r.value,
						onClick: (t) => h(e, !1)
					}, {
						default: P(() => [H(K(W(A)("rechnungswerk", "Entsperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"]))])
				]))), 128))])])])),
				n("p", zx, K(W(A)("rechnungswerk", "Alle Zugänge auf einmal sperrst du, indem du den MCP-Endpunkt ausschaltest.")), 1)
			], 64)) : Y("", !0)
		]));
	}
}), [["__scopeId", "data-v-53604882"]]), Vx = () => Zs("/license"), Hx = (e) => ec("/license", { key: e }), Ux = () => Qs("/license/trial", {}), Wx = () => Qs("/license/refresh", {}), Gx = () => tc("/license"), Kx = { class: "rw-werkplus" }, qx = { class: "rw-hint" }, Jx = ["href"], Yx = { key: 0 }, Xx = { key: 1 }, Zx = ["href"], Qx = {
	key: 6,
	class: "rw-werkplus__facts"
}, $x = {
	key: 7,
	class: "rw-hint"
}, e5 = {
	key: 8,
	class: "rw-field"
}, t5 = ["placeholder"], n5 = {
	key: 9,
	class: "rw-hint"
}, r5 = { class: "rw-werkplus__actions" }, i5 = { class: "rw-werkplus__privacy" }, a5 = { class: "rw-werkplus__label" }, o5 = { class: "rw-hint" }, s5 = { class: "rw-hint" }, c5 = { class: "rw-hint" }, l5 = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "WerkPlusSettings",
	setup(e) {
		let t = sc(), r = E(null), i = E(""), a = E(!1), o = E(""), s = E(""), c = E(""), l = E(""), u = E(""), d = E(!1), f = E(!1), p = ["TRIAL_ALREADY_USED"], m = M(() => r.value?.canManage === !0 && !r.value.storeTooNew), h = M(() => r.value?.state === "valid" || r.value?.state === "grace"), g = M(() => r.value?.trial === !0 && h.value), _ = M(() => r.value?.trialEnded === !0 || r.value?.trial === !0 && r.value.state === "expired"), v = M(() => r.value?.tier === "werkplus" ? r.value.trial ? A("rechnungswerk", "WerkPlus – Testzeitraum") : "WerkPlus" : A("rechnungswerk", "Frei")), y = M(() => {
			let e = r.value;
			return !e || e.storeTooNew ? "" : e.keySet ? g.value || _.value ? A("rechnungswerk", "Jetzt kaufen") : "" : A("rechnungswerk", "WerkPlus kaufen");
		}), b = M(() => g.value || _.value), x = M(() => {
			let e = r.value?.licenseValidUntil, t = e ? Math.max(0, Math.ceil((new Date(e).getTime() - Date.now()) / 864e5)) : 0;
			return t === 1 ? A("rechnungswerk", "noch 1 Tag") : A("rechnungswerk", "noch {days} Tage", { days: t });
		}), S = M(() => {
			let e = r.value;
			if (!e) return null;
			if (_.value) return {
				type: "warning",
				text: A("rechnungswerk", "Der Testzeitraum ist beendet. RechnungsWerk arbeitet im freien Umfang weiter, deine Daten bleiben erhalten.")
			};
			switch (e.state) {
				case "valid": return {
					type: "success",
					text: A("rechnungswerk", "WerkPlus ist aktiv.")
				};
				case "grace": return {
					type: "warning",
					text: A("rechnungswerk", "Die Lizenz ist abgelaufen und konnte noch nicht erneuert werden. Die Funktionen bleiben bis {date} erhalten.", { date: e.graceUntil ? C(e.graceUntil) : "" })
				};
				case "expired": return {
					type: "error",
					text: A("rechnungswerk", "Die Lizenz ist abgelaufen. RechnungsWerk arbeitet im freien Umfang weiter.")
				};
				case "invalid": return {
					type: "error",
					text: A("rechnungswerk", "Der gespeicherte Lizenznachweis ist ungültig. Bitte prüfe die Lizenz erneut.")
				};
				default: return null;
			}
		});
		function C(e) {
			return new Date(e).toLocaleDateString();
		}
		function ee(e) {
			return new Date(e).getTime() <= Date.now();
		}
		function te(e) {
			return new Date(e).toLocaleString();
		}
		async function w() {
			try {
				r.value = await Vx(), o.value = "";
			} catch (e) {
				o.value = e.message ?? A("rechnungswerk", "Lizenzstatus konnte nicht geladen werden.");
			}
		}
		async function ne(e) {
			a.value = !0, s.value = "", c.value = "", l.value = "";
			try {
				r.value = await e(), i.value = "";
			} catch (e) {
				let { message: t, code: n } = e, r = t ?? A("rechnungswerk", "WerkPlus hat einen Fehler gemeldet. Bitte versuche es später erneut.");
				n && p.includes(n) ? l.value = r : (s.value = r, c.value = n ?? ""), await w();
			} finally {
				a.value = !1;
			}
		}
		function T() {
			return u.value = "", ne(() => Hx(i.value.trim()));
		}
		function re() {
			return f.value = !1, u.value = "", ne(async () => {
				let e = await Ux();
				return u.value = e.key, e.status;
			});
		}
		function D() {
			return ne(Wx);
		}
		function O() {
			return d.value = !1, u.value = "", ne(Gx);
		}
		return Ht(w), (e, p) => (X(), U("div", Kx, [
			n("p", qx, [H(K(W(A)("rechnungswerk", "Mit einem WerkPlus-Schlüssel schaltet RechnungsWerk zusätzliche Funktionen frei. Ohne Schlüssel bleibt alles, wie es ist.")) + " " + K(W(A)("rechnungswerk", "Der Schlüssel gilt für alle Werk-Apps dieser Nextcloud und muss nur in einer davon eingetragen werden.")) + " ", 1), W(t).features ? (X(), U("a", {
				key: 0,
				class: "rw-werkplus__link",
				href: W(t).features,
				target: "_blank",
				rel: "noopener noreferrer"
			}, K(W(A)("rechnungswerk", "Welche Funktionen WerkPlus bietet")), 9, Jx)) : Y("", !0)]),
			o.value ? (X(), z(W($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : Y("", !0),
			r.value ? (X(), U(I, { key: 1 }, [
				r.value.storeTooNew ? (X(), z(W($), {
					key: 0,
					type: "warning",
					text: W(A)("rechnungswerk", "Eine andere Werk-App hat die Lizenz in einem neueren Format gespeichert. Bitte aktualisiere RechnungsWerk.")
				}, null, 8, ["text"])) : Y("", !0),
				S.value ? (X(), z(W($), {
					key: 1,
					type: S.value.type,
					text: S.value.text
				}, null, 8, ["type", "text"])) : Y("", !0),
				u.value ? (X(), z(W($), {
					key: 2,
					type: "success",
					class: "rw-werkplus__trial-key"
				}, {
					default: P(() => [
						h.value ? (X(), U("p", Yx, K(W(A)("rechnungswerk", "Der Testzeitraum läuft. Das ist dein WerkPlus-Schlüssel:")), 1)) : (X(), U("p", Xx, K(W(A)("rechnungswerk", "Der Testzeitraum ist gestartet, die Lizenz konnte aber noch nicht geprüft werden. Mit „Jetzt prüfen“ versuchst du es erneut. Das ist dein WerkPlus-Schlüssel:")), 1)),
						n("p", null, [n("code", null, K(u.value), 1)]),
						n("p", null, K(W(A)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er ist hinterlegt, wird aber nur jetzt vollständig angezeigt.")), 1)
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
					default: P(() => [n("p", null, K(s.value), 1), c.value === "TRIAL_UNAVAILABLE" && W(t).trial ? (X(), U("a", {
						key: 0,
						class: "rw-werkplus__link",
						href: W(t).trial,
						target: "_blank",
						rel: "noopener noreferrer"
					}, K(W(A)("rechnungswerk", "Testzeitraum auf werkwolke.de")), 9, Zx)) : Y("", !0)]),
					_: 1
				})) : r.value.lastError && !_.value ? (X(), z(W($), {
					key: 5,
					type: "warning",
					text: r.value.lastError.message
				}, null, 8, ["text"])) : Y("", !0),
				r.value.keySet ? (X(), U("dl", Qx, [
					n("dt", null, K(W(A)("rechnungswerk", "Tarif")), 1),
					n("dd", null, K(v.value), 1),
					g.value && r.value.licenseValidUntil ? (X(), U(I, { key: 0 }, [n("dt", null, K(W(A)("rechnungswerk", "Testzeitraum läuft bis")), 1), n("dd", null, K(C(r.value.licenseValidUntil)) + " (" + K(x.value) + ")", 1)], 64)) : !r.value.trial && r.value.licenseValidUntil && h.value ? (X(), U(I, { key: 1 }, [ee(r.value.licenseValidUntil) ? (X(), U(I, { key: 0 }, [n("dt", null, K(W(A)("rechnungswerk", "Laufzeit")), 1), n("dd", null, K(W(A)("rechnungswerk", "abgelaufen, Karenz bis {date}", { date: r.value.graceUntil ? C(r.value.graceUntil) : "" })), 1)], 64)) : (X(), U(I, { key: 1 }, [n("dt", null, K(W(A)("rechnungswerk", "Laufzeit bis")), 1), n("dd", null, K(C(r.value.licenseValidUntil)), 1)], 64))], 64)) : Y("", !0),
					r.value.licensedEmployees ? (X(), U(I, { key: 2 }, [n("dt", null, K(W(A)("rechnungswerk", "Lizenzierte Mitarbeitende")), 1), n("dd", null, K(r.value.licensedEmployees), 1)], 64)) : Y("", !0),
					n("dt", null, K(W(A)("rechnungswerk", "Letzte erfolgreiche Prüfung")), 1),
					n("dd", null, K(r.value.lastCheckAt ? te(r.value.lastCheckAt) : W(A)("rechnungswerk", "noch keine")), 1),
					n("dt", null, K(W(A)("rechnungswerk", "Schlüssel")), 1),
					n("dd", null, K(r.value.keyHint), 1)
				])) : Y("", !0),
				!r.value.canManage && !r.value.storeTooNew ? (X(), U("p", $x, K(W(A)("rechnungswerk", "Den Schlüssel können nur Nextcloud-Admins eintragen oder entfernen, weil er für alle Werk-Apps dieser Nextcloud gilt.")), 1)) : Y("", !0),
				m.value ? (X(), U("label", e5, [n("span", null, K(W(A)("rechnungswerk", "WerkPlus-Schlüssel")), 1), Z(n("input", {
					"onUpdate:modelValue": p[0] ||= (e) => i.value = e,
					class: "rw-input",
					type: "text",
					autocomplete: "off",
					spellcheck: "false",
					placeholder: r.value.keySet ? W(A)("rechnungswerk", "gespeichert, leer lassen") : "wp_…"
				}, null, 8, t5), [[k, i.value]])])) : Y("", !0),
				b.value ? (X(), U("p", n5, K(W(A)("rechnungswerk", "Mit dem Kauf bekommst du einen eigenen Schlüssel. Trage ihn hier ein, er ersetzt den Testschlüssel.")), 1)) : Y("", !0),
				n("div", r5, [
					m.value ? (X(), z(W(V), {
						key: 0,
						variant: "primary",
						disabled: a.value || !i.value.trim() && !r.value.keySet,
						onClick: T
					}, {
						default: P(() => [H(K(r.value.keySet ? W(A)("rechnungswerk", "Speichern und prüfen") : W(A)("rechnungswerk", "Schlüssel prüfen und speichern")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0),
					m.value && !r.value.keySet ? (X(), z(W(V), {
						key: 1,
						disabled: a.value,
						onClick: p[1] ||= (e) => f.value = !0
					}, {
						default: P(() => [H(K(W(A)("rechnungswerk", "30 Tage testen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0),
					y.value && W(t).buy ? (X(), z(W(V), {
						key: 2,
						href: W(t).buy,
						target: "_blank"
					}, {
						default: P(() => [H(K(y.value), 1)]),
						_: 1
					}, 8, ["href"])) : Y("", !0),
					r.value.keySet && !r.value.storeTooNew ? (X(), z(W(V), {
						key: 3,
						disabled: a.value,
						onClick: D
					}, {
						default: P(() => [H(K(W(A)("rechnungswerk", "Jetzt prüfen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0),
					m.value && r.value.keySet ? (X(), z(W(V), {
						key: 4,
						variant: "tertiary",
						disabled: a.value,
						onClick: p[2] ||= (e) => d.value = !0
					}, {
						default: P(() => [H(K(W(A)("rechnungswerk", "Schlüssel entfernen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0)
				]),
				n("div", i5, [
					n("span", a5, K(W(A)("rechnungswerk", "Was an WerkPlus übertragen wird")), 1),
					n("p", o5, K(W(A)("rechnungswerk", "Eine aus dieser Nextcloud abgeleitete Kennung, die Versionen der aktivierten Werk-Apps und, sobald vorhanden, der Schlüssel. Nicht übertragen werden Rechnungen, Kunden oder andere Belegdaten, Personendaten, Nextcloud-Benutzer- oder Datei-IDs.")), 1),
					n("p", s5, K(W(A)("rechnungswerk", "Die Lizenz wird auf diesem Server geprüft. Ist WerkPlus nicht erreichbar, arbeitet RechnungsWerk normal weiter.")), 1),
					n("p", c5, [H(K(W(A)("rechnungswerk", "Kennung dieser Nextcloud:")) + " ", 1), n("code", null, K(r.value.instanceUuid), 1)])
				])
			], 64)) : Y("", !0),
			R(em, {
				open: f.value,
				name: W(A)("rechnungswerk", "WerkPlus 30 Tage testen"),
				message: W(A)("rechnungswerk", "Der Testzeitraum läuft 30 Tage, braucht keine Zahlungsdaten, gilt für alle Werk-Apps dieser Nextcloud und ist je Nextcloud nur einmal möglich. Jetzt starten?"),
				confirmLabel: W(A)("rechnungswerk", "Testzeitraum starten"),
				onClose: p[3] ||= (e) => f.value = !1,
				onConfirm: re
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			R(em, {
				open: d.value,
				name: W(A)("rechnungswerk", "WerkPlus-Schlüssel entfernen"),
				message: W(A)("rechnungswerk", "Der Schlüssel wird für alle Werk-Apps dieser Nextcloud entfernt, sie arbeiten danach im freien Umfang. Den Schlüssel kannst du jederzeit wieder eintragen. Fortfahren?"),
				confirmLabel: W(A)("rechnungswerk", "Entfernen"),
				onClose: p[4] ||= (e) => d.value = !1,
				onConfirm: O
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-6a87e4b9"]]);
function u5(e) {
	if (typeof e != "string") return null;
	let t = e.trim().replace(/^#/, "");
	if (t.length === 3 && (t = t.split("").map((e) => e + e).join("")), !/^[0-9a-fA-F]{6}$/.test(t)) return null;
	let n = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, r = parseInt(t, 16);
	return .2126 * n(r >> 16 & 255) + .7152 * n(r >> 8 & 255) + .0722 * n(r & 255);
}
function d5(e, t) {
	let [n, r] = e > t ? [e, t] : [t, e];
	return (n + .05) / (r + .05);
}
function f5(e) {
	let t = u5(e);
	return t === null ? "#000000" : d5(t, 1) >= d5(t, 0) ? "#ffffff" : "#000000";
}
function p5(e) {
	let t = u5(e);
	return t !== null && d5(t, 1) < 4.5;
}
// src/utils/invoiceNumber.ts
function m5(e, t, n, r, i) {
	return e.replace(/\{YYYY\}/g, String(n).padStart(4, "0")).replace(/\{YY\}/g, String(n % 100).padStart(2, "0")).replace(/\{MM\}/g, String(r).padStart(2, "0")).replace(/\{DD\}/g, String(i).padStart(2, "0")).replace(/\{(#+)\}/g, (e, n) => String(t).padStart(n.length, "0"));
}
// src/utils/fileName.ts
var h5 = {
	ä: "ae",
	ö: "oe",
	ü: "ue",
	ß: "ss",
	Ä: "Ae",
	Ö: "Oe",
	Ü: "Ue"
};
function g5(e, t) {
	let n = (e) => String(e).padStart(2, "0"), r = {
		"{nummer}": t.nummer,
		"{YYYY}": String(t.date.getFullYear()),
		"{MM}": n(t.date.getMonth() + 1),
		"{DD}": n(t.date.getDate()),
		"{kunde}": t.kunde.replace(/[äöüßÄÖÜ]/g, (e) => h5[e] ?? e),
		"{typ}": t.typ
	}, i = e.replace(/\{nummer\}|\{YYYY\}|\{MM\}|\{DD\}|\{kunde\}|\{typ\}/g, (e) => r[e]);
	return i = i.replace(/[/\\:*?"<>|]/g, "-").replace(/\s+/g, " ").replace(/^[\s.]+|[\s.]+$/g, "").slice(0, 120), (i || "rechnung-1") + ".pdf";
}
// src/utils/settingsAccess.ts
var _5 = ["mcp"];
function v5(e, t) {
	return !_5.includes(e) || t?.isNextcloudAdmin === !0;
}
// src/views/SettingsView.vue?vue&type=script&setup=true&lang.ts
var y5 = { class: "rw-view rw-view--narrow" }, b5 = { class: "rw-settings-title" }, x5 = {
	key: 0,
	class: "rw-settingspage"
}, S5 = { class: "rw-settingspage__content" }, C5 = { class: "rw-section" }, w5 = { class: "rw-field" }, T5 = { class: "rw-field" }, E5 = { class: "rw-form-row" }, D5 = { class: "rw-field" }, O5 = { class: "rw-field" }, k5 = { class: "rw-form-row" }, A5 = { class: "rw-field" }, j5 = ["placeholder"], M5 = { class: "rw-field" }, N5 = ["placeholder"], P5 = { class: "rw-form-row" }, F5 = { class: "rw-field" }, I5 = ["placeholder"], L5 = { class: "rw-field" }, R5 = ["placeholder"], z5 = { class: "rw-field" }, B5 = ["placeholder"], V5 = { class: "rw-hint" }, H5 = { class: "rw-form-row" }, U5 = { class: "rw-field" }, W5 = { class: "rw-field" }, G5 = { class: "rw-field" }, K5 = { class: "rw-hint" }, q5 = { class: "rw-field" }, J5 = ["value"], Y5 = { class: "rw-hint" }, X5 = { class: "rw-section" }, Z5 = { class: "rw-form-row" }, Q5 = { class: "rw-field" }, $5 = { class: "rw-field" }, e7 = { class: "rw-field" }, t7 = { class: "rw-hint" }, n7 = { class: "rw-field" }, r7 = ["placeholder"], i7 = { class: "rw-form-row" }, a7 = { class: "rw-field" }, o7 = { class: "rw-field" }, s7 = { class: "rw-hint" }, c7 = { class: "rw-section" }, l7 = { class: "rw-field rw-field--inline" }, u7 = { class: "rw-accent" }, d7 = ["aria-label"], f7 = { class: "rw-field" }, p7 = { class: "rw-accent-preview" }, m7 = { class: "rw-hint" }, h7 = {
	key: 0,
	class: "rw-hint"
}, g7 = { class: "rw-field" }, _7 = { class: "rw-logo" }, v7 = ["src", "alt"], y7 = {
	key: 1,
	class: "rw-logo__empty"
}, b7 = { class: "rw-logo__actions" }, x7 = { class: "rw-hint" }, S7 = { class: "rw-field" }, C7 = { class: "rw-hint" }, w7 = { class: "rw-field" }, T7 = { class: "rw-hint" }, E7 = { class: "rw-field" }, D7 = ["placeholder"], O7 = { class: "rw-hint" }, k7 = { class: "rw-section" }, A7 = { class: "rw-field" }, j7 = { class: "rw-hint" }, M7 = { class: "rw-field" }, N7 = { class: "rw-hint" }, P7 = { class: "rw-field rw-reset-mode" }, F7 = { class: "rw-hint" }, I7 = { class: "rw-section" }, L7 = { class: "rw-field" }, R7 = { class: "rw-hint" }, z7 = { class: "rw-field rw-reset-mode" }, B7 = { class: "rw-hint" }, V7 = { class: "rw-section" }, H7 = { class: "rw-field" }, U7 = { class: "rw-hint" }, W7 = { class: "rw-section" }, G7 = {
	key: 0,
	class: "rw-field"
}, K7 = ["placeholder"], q7 = { class: "rw-hint" }, J7 = {
	key: 1,
	class: "rw-field tax-rate-field"
}, Y7 = ["value"], X7 = { class: "rw-field" }, Z7 = ["onUpdate:modelValue", "aria-label"], Q7 = ["onUpdate:modelValue", "placeholder"], $7 = { class: "rw-hint" }, e9 = { class: "rw-field" }, t9 = ["placeholder"], n9 = { class: "rw-section" }, r9 = { class: "rw-field rw-field--narrow" }, i9 = { class: "rw-hint" }, a9 = { class: "rw-section" }, o9 = { class: "rw-field" }, s9 = { class: "rw-hint" }, c9 = { class: "rw-form-row" }, l9 = { class: "rw-field" }, u9 = { class: "rw-field" }, d9 = { class: "rw-section" }, f9 = { class: "rw-field" }, p9 = { class: "rw-archive-folder" }, m9 = {
	key: 0,
	class: "rw-archive-folder__path"
}, h9 = {
	key: 1,
	class: "rw-archive-folder__empty"
}, g9 = { class: "rw-field" }, _9 = ["placeholder"], v9 = { class: "rw-hint" }, y9 = { class: "rw-section" }, b9 = { class: "rw-hint" }, x9 = { class: "rw-form-row" }, S9 = { class: "rw-field" }, C9 = { class: "rw-field rw-field--narrow" }, w9 = { class: "rw-field rw-field--narrow" }, T9 = { value: "none" }, E9 = { class: "rw-form-row" }, D9 = { class: "rw-field" }, O9 = { class: "rw-field" }, k9 = ["placeholder"], A9 = { class: "smtp-test" }, j9 = { class: "rw-section" }, M9 = { class: "rw-hint" }, N9 = { class: "rw-form-row" }, P9 = { class: "rw-field" }, F9 = { class: "rw-field rw-field--narrow" }, I9 = { class: "rw-field rw-field--narrow" }, L9 = { class: "rw-form-row" }, R9 = { class: "rw-field" }, z9 = { class: "rw-field" }, B9 = ["placeholder"], V9 = { class: "rw-section" }, H9 = { class: "rw-hint" }, U9 = { class: "rw-section" }, W9 = { class: "rw-hint rw-access-intro" }, G9 = { class: "rw-access-group" }, K9 = { class: "rw-access-label" }, q9 = { class: "rw-hint rw-access-desc" }, J9 = { class: "rw-access-group" }, Y9 = { class: "rw-access-label" }, X9 = { class: "rw-hint rw-access-desc" }, Z9 = { class: "rw-section" }, Q9 = { class: "rw-section" }, $9 = {
	key: 0,
	class: "rw-section"
}, eS = { class: "rw-action-bar" }, tS = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "SettingsView",
	setup(e) {
		let t = ei(), r = nd(), i = Ec(), a = Dc(), o = (e) => v5(e, i.info), s = E([]);
		T(() => r.settings, () => {
			if (r.settings === null) return;
			let e = r.taxRateOptions;
			s.value = e.map((e) => ({
				percentInput: hd(e.rateBp),
				label: e.label ?? ""
			}));
		}, { immediate: !0 });
		let c = E(null), l = [
			{
				value: "left",
				label: A("rechnungswerk", "Links")
			},
			{
				value: "center",
				label: A("rechnungswerk", "Mittig")
			},
			{
				value: "right",
				label: A("rechnungswerk", "Rechts")
			}
		], d = {
			customerNumber: A("rechnungswerk", "Kundennummer"),
			contactPerson: A("rechnungswerk", "Ansprechpartner"),
			orderNumber: A("rechnungswerk", "Bestellnummer"),
			referenceNumber: A("rechnungswerk", "Referenznummer"),
			buyerReference: A("rechnungswerk", "Leitweg-ID"),
			contractNumber: A("rechnungswerk", "Vertragsnummer"),
			projectReference: A("rechnungswerk", "Projekt"),
			supplierNumber: A("rechnungswerk", "Lieferantennummer")
		}, f = qu.map((e) => ({
			value: e,
			label: d[e]
		}));
		function p(e, t) {
			c.value && (c.value.infoHidden = vb(c.value.infoHidden, e, t));
		}
		let m = E([]), h = M(() => {
			let e = m.value, t = c.value?.timezone ?? "";
			return t !== "" && !e.includes(t) && (e = [t, ...e]), [{
				id: "",
				label: A("rechnungswerk", "Automatisch")
			}, ...e.map((e) => ({
				id: e,
				label: e
			}))];
		}), g = M({
			get: () => c.value?.timezone ?? "",
			set(e) {
				c.value && (c.value.timezone = e || null);
			}
		}), _ = M(() => !!c.value?.vatId?.trim() || !!c.value?.registerNumber?.trim()), v = M(() => [
			{
				label: A("rechnungswerk", "Firma"),
				items: [
					{
						key: "firma",
						label: A("rechnungswerk", "Firma"),
						icon: wb
					},
					{
						key: "bank",
						label: A("rechnungswerk", "Bankverbindung"),
						icon: Ab
					},
					{
						key: "branding",
						label: A("rechnungswerk", "Branding"),
						icon: Ib
					}
				]
			},
			{
				label: A("rechnungswerk", "Belege"),
				items: [
					{
						key: "rechnungsnummer",
						label: A("rechnungswerk", "Rechnungsnummer"),
						icon: vs
					},
					{
						key: "angebotsnummer",
						label: A("rechnungswerk", "Angebotsnummer"),
						icon: Hb
					},
					{
						key: "dateiname",
						label: A("rechnungswerk", "PDF-Dateiname"),
						icon: $a
					},
					{
						key: "texte",
						label: A("rechnungswerk", "Standardtexte"),
						icon: Jb
					}
				]
			},
			{
				label: A("rechnungswerk", "Buchhaltung"),
				items: [{
					key: "steuer",
					label: A("rechnungswerk", "Steuer"),
					icon: e8
				}, {
					key: "zahlung",
					label: A("rechnungswerk", "Zahlung"),
					icon: o8
				}]
			},
			{
				label: A("rechnungswerk", "Versand"),
				items: [
					{
						key: "versand",
						label: A("rechnungswerk", "Versand"),
						icon: f8
					},
					{
						key: "smtp",
						label: A("rechnungswerk", "Eigenes SMTP-Konto"),
						icon: v8
					},
					{
						key: "datev",
						label: A("rechnungswerk", "DATEV-Rückmeldung"),
						icon: w8
					}
				]
			},
			{
				label: A("rechnungswerk", "Ablage & Zugriff"),
				items: [{
					key: "ablage",
					label: A("rechnungswerk", "Ablage in Nextcloud"),
					icon: A8
				}, {
					key: "zugriff",
					label: A("rechnungswerk", "Zugriff & Administration"),
					icon: I8
				}]
			},
			{
				label: A("rechnungswerk", "Lizenz"),
				items: [
					{
						key: "werkplus",
						label: A("rechnungswerk", "WerkPlus"),
						icon: H8
					},
					{
						key: "apikeys",
						label: A("rechnungswerk", "API-Schlüssel"),
						icon: J8
					},
					{
						key: "mcp",
						label: A("rechnungswerk", "KI-Zugriff über MCP"),
						icon: A4
					}
				]
			}
		].map((e) => ({
			...e,
			items: e.items.filter((e) => o(e.key))
		}))), y = E("firma");
		function b() {
			t.push({ name: "text-snippets" });
		}
		let x = E(null), S = E(!1), ee = E(""), te = E(null);
		async function w(e) {
			ee.value = e, await pt(), te.value?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}
		let ne = E(!1), re = E(!1), D = E(!1), O = E(!1), ie = E(!1), ae = E(0), oe = E((/* @__PURE__ */ new Date()).getFullYear()), se = E((/* @__PURE__ */ new Date()).getMonth() + 1), ce = E((/* @__PURE__ */ new Date()).getDate()), j = E(null), le = E(0), ue = E(null), de = E(null), fe = M(() => c.value?.accentColor || "#2c3e50"), pe = M(() => ({
			background: fe.value,
			color: f5(fe.value)
		})), me = M(() => p5(fe.value));
		function he(e) {
			c.value && (c.value.accentColor = e ?? null);
		}
		let N = E([]), ge = E([]), _e = E([]), ve = E(!1), F = E(!1), ye = E(""), be = null, xe = E(""), Se = E(""), Ce = E(!1), we = E(""), Te = E(!1), Ee = E(!1), De = M(() => c.value?.logoFileId ? $u(c.value.logoFileId) : ""), Oe = M(() => ve.value ? A("rechnungswerk", "Suche läuft\xA0…") : ye.value.trim().length < 2 ? A("rechnungswerk", "Tippe einen Namen (mind. 2 Zeichen), um Nutzer oder Gruppen zu finden.") : A("rechnungswerk", "Keine Treffer.")), ke = M(() => c.value?.numberResetMode === "continuous" || oe.value === j.value ? ae.value : 0), Ae = M(() => ke.value + 1), je = M(() => {
			if (!c.value) return "";
			let e = de.value && de.value > 0 ? de.value : Ae.value;
			return m5(c.value.numberFormat || "RE-{YYYY}-{####}", e, oe.value, se.value, ce.value);
		}), Me = M(() => {
			if (!c.value) return "";
			let e = c.value.quoteNumberResetMode === "continuous" || oe.value === ue.value ? le.value : 0;
			return m5(c.value.quoteNumberFormat || "AN-{YYYY}-{####}", e + 1, oe.value, se.value, ce.value);
		}), Ne = M(() => c.value ? g5(c.value.fileNameFormat || "{nummer}", {
			nummer: je.value,
			date: /* @__PURE__ */ new Date(),
			kunde: "Muster GmbH",
			typ: "Rechnung"
		}) : "");
		Ht(async () => {
			try {
				await r.fetch(), Ie();
				let e = await Cc();
				N.value = Pe(e.admins), ge.value = Pe(e.users);
			} catch (e) {
				Qe(e, A("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function Pe(e) {
			return e.map((e) => ({
				id: e,
				type: e.startsWith("group:") ? "group" : "user",
				displayName: e.replace(/^(user|group):/, "")
			}));
		}
		function Fe(e) {
			ye.value = e, be && clearTimeout(be), e.trim().length < 2 ? (_e.value = [], ve.value = !1) : (ve.value = !0, be = setTimeout(async () => {
				try {
					_e.value = await Tc(e.trim());
				} catch {
					_e.value = [];
				} finally {
					ve.value = !1;
				}
			}, 300));
		}
		function Ie() {
			let e = r.settings;
			if (e) {
				ae.value = e.numberCounter, j.value = e.numberCounterYear, le.value = e.quoteNumberCounter, ue.value = e.quoteNumberCounterYear;
				{
					let t = e.numberResetMode === "continuous" || oe.value === e.numberCounterYear ? e.numberCounter : 0;
					de.value = t + 1;
				}
				x.value = e.archiveFolderPath ?? null, m.value = e.timezones ?? [], c.value = {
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
		function Le(e) {
			c.value && (e ? ne.value = !0 : c.value.smallBusiness = !1);
		}
		function Re() {
			ne.value = !1, c.value && (c.value.smallBusiness = !0);
		}
		function ze(e) {
			c.value && (e ? re.value = !0 : c.value.datevAutoSend = !1);
		}
		function L() {
			re.value = !1, c.value && (c.value.datevAutoSend = !0);
		}
		function Be(e) {
			c.value && (e ? D.value = !0 : c.value.archiveEnabled = !1);
		}
		function He() {
			D.value = !1, c.value && (c.value.archiveEnabled = !0);
		}
		function Ue(e) {
			c.value && e !== c.value.numberResetMode && (e === "continuous" ? O.value = !0 : c.value.numberResetMode = "yearly");
		}
		function We() {
			O.value = !1, c.value && (c.value.numberResetMode = "continuous");
		}
		function Ge(e) {
			c.value && e !== c.value.quoteNumberResetMode && (e === "continuous" ? ie.value = !0 : c.value.quoteNumberResetMode = "yearly");
		}
		function Ke() {
			ie.value = !1, c.value && (c.value.quoteNumberResetMode = "continuous");
		}
		async function qe() {
			let e;
			try {
				e = await Vc(A("rechnungswerk", "Zielordner für die Ablage wählen")).setMultiSelect(!1).setMimeTypeFilter(["httpd/unix-directory"]).allowDirectories(!0).addButton({
					label: A("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof Rc) return;
				Qe(e, A("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				S.value = !0, ee.value = "";
				try {
					let t = await ed(e);
					c.value && (c.value.archiveFolderId = t.archiveFolderId), x.value = t.archiveFolderPath;
				} catch (e) {
					Qe(e, A("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				} finally {
					S.value = !1;
				}
			}
		}
		async function Je() {
			S.value = !0, ee.value = "";
			try {
				await td(), c.value && (c.value.archiveFolderId = null, c.value.archiveEnabled = !1), x.value = null;
			} catch (e) {
				Qe(e, A("rechnungswerk", "Zielordner konnte nicht entfernt werden."));
			} finally {
				S.value = !1;
			}
		}
		async function B() {
			let e;
			try {
				e = await Vc(A("rechnungswerk", "Firmenlogo wählen")).setMultiSelect(!1).setMimeTypeFilter([
					"image/png",
					"image/jpeg",
					"image/gif"
				]).addButton({
					label: A("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof Rc) return;
				Qe(e, A("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				Ee.value = !0, ee.value = "";
				try {
					let t = await Zu(e);
					c.value && (c.value.logoFileId = t.logoFileId);
				} catch (e) {
					Qe(e, A("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				} finally {
					Ee.value = !1;
				}
			}
		}
		async function Ye() {
			Ee.value = !0, ee.value = "";
			try {
				await Qu(), c.value && (c.value.logoFileId = null);
			} catch (e) {
				Qe(e, A("rechnungswerk", "Logo konnte nicht entfernt werden."));
			} finally {
				Ee.value = !1;
			}
		}
		async function Xe() {
			if (!c.value) return;
			ee.value = "";
			let e = (c.value.numberFormat || "").trim();
			if (c.value.numberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(e)) {
				w(A("rechnungswerk", "Bei jährlichem Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let t = de.value;
			if (t == null || !Number.isInteger(t) || t < 1) {
				w(A("rechnungswerk", "Die nächste Rechnungsnummer muss eine ganze Zahl ab 1 sein."));
				return;
			}
			if (t < Ae.value) {
				w(A("rechnungswerk", "Die nächste Rechnungsnummer muss mindestens {min} sein, da bereits die Nummer {issued} vergeben wurde.", {
					min: Ae.value,
					issued: ke.value
				}));
				return;
			}
			let n = (c.value.quoteNumberFormat || "").trim();
			if (c.value.quoteNumberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(n)) {
				w(A("rechnungswerk", "Bei jährlichem Angebots-Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let i = (c.value.fileNameFormat || "").trim();
			if (i !== "" && !i.includes("{nummer}")) {
				w(A("rechnungswerk", "Das Dateinamen-Schema muss den Platzhalter {nummer} enthalten, damit Dateinamen eindeutig bleiben."));
				return;
			}
			let a = [
				{
					value: c.value.contactEmail,
					label: A("rechnungswerk", "Kontakt-E-Mail")
				},
				{
					value: c.value.smtpFromEmail,
					label: A("rechnungswerk", "Absender-E-Mail")
				},
				{
					value: c.value.datevUploadMail,
					label: A("rechnungswerk", "DATEV-Upload-Mail")
				}
			];
			for (let { value: e, label: t } of a) {
				let n = (e || "").trim();
				if (n !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n)) {
					w(A("rechnungswerk", "Bitte eine gültige E-Mail-Adresse angeben ({field}).", { field: t }));
					return;
				}
			}
			let o = [];
			for (let e of s.value) {
				let t = md(e.percentInput);
				if (t === null) {
					w(A("rechnungswerk", "Steuersätze bitte mit höchstens einer Nachkommastelle angeben (0 bis 99,9 %)."));
					return;
				}
				let n = e.label.trim();
				o.push({
					rateBp: t,
					label: n === "" ? null : n
				});
			}
			if (!c.value.smallBusiness && !o.some((e) => e.rateBp === c.value.defaultTaxRateBp)) w(A("rechnungswerk", "Der Standard-USt-Satz muss einer der konfigurierten Steuersätze sein."));
			else {
				F.value = !0;
				try {
					let e = { ...c.value };
					e.taxRates = o, t > Ae.value && (e.numberCounter = t - 1), delete e.logoFileId, delete e.archiveFolderId, xe.value !== "" && (e.smtpPassword = xe.value), Se.value !== "" && (e.imapPassword = Se.value);
					try {
						await r.save(e);
					} catch (e) {
						Qe(e, A("rechnungswerk", "Speichern der Einstellungen fehlgeschlagen."));
						return;
					}
					try {
						await wc({
							admins: N.value.map((e) => e.id),
							users: ge.value.map((e) => e.id)
						});
					} catch (e) {
						Qe(e, A("rechnungswerk", "Einstellungen gespeichert, aber die Zugriffsrechte konnten nicht gespeichert werden. Bitte erneut speichern."));
						return;
					}
					xe.value = "", Se.value = "", Ie();
				} finally {
					F.value = !1;
				}
			}
		}
		async function Ze() {
			if (c.value?.smtpHost) {
				Ce.value = !0, we.value = "";
				try {
					await Ju({
						host: c.value.smtpHost,
						port: c.value.smtpPort ?? 587,
						security: c.value.smtpSecurity || "starttls",
						user: c.value.smtpUser ?? "",
						password: xe.value
					}), Te.value = !0, we.value = A("rechnungswerk", "Verbindung erfolgreich.");
				} catch (e) {
					Te.value = !1, we.value = e.message ?? A("rechnungswerk", "Verbindung fehlgeschlagen.");
				} finally {
					Ce.value = !1;
				}
			}
		}
		function Qe(e, t) {
			w(e.message ?? t), console.error("[rechnungswerk] settings:", e);
		}
		return (e, t) => (X(), U("div", y5, [
			n("h2", b5, K(W(A)("rechnungswerk", "Verwaltung")), 1),
			n("div", {
				ref_key: "errorAnchor",
				ref: te
			}, [ee.value ? (X(), z(W($), {
				key: 0,
				type: "error",
				text: ee.value
			}, null, 8, ["text"])) : Y("", !0)], 512),
			c.value ? (X(), U("div", x5, [R(P4, {
				groups: v.value,
				modelValue: y.value,
				ariaLabel: W(A)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": t[0] ||= (e) => y.value = e
			}, null, 8, [
				"groups",
				"modelValue",
				"ariaLabel"
			]), n("div", S5, [
				Z(n("section", C5, [
					n("h3", null, K(W(A)("rechnungswerk", "Firma")), 1),
					n("label", w5, [n("span", null, K(W(A)("rechnungswerk", "Firmenname")), 1), Z(n("input", {
						"onUpdate:modelValue": t[1] ||= (e) => c.value.companyName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[k, c.value.companyName]])]),
					n("label", T5, [n("span", null, K(W(A)("rechnungswerk", "Adresse")), 1), Z(n("textarea", {
						"onUpdate:modelValue": t[2] ||= (e) => c.value.companyAddress = e,
						class: "rw-input",
						rows: "3"
					}, null, 512), [[k, c.value.companyAddress]])]),
					n("div", E5, [n("label", D5, [n("span", null, K(W(A)("rechnungswerk", "USt-IdNr.")), 1), Z(n("input", {
						"onUpdate:modelValue": t[3] ||= (e) => c.value.vatId = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[k, c.value.vatId]])]), n("label", O5, [n("span", null, K(W(A)("rechnungswerk", "Steuernummer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[4] ||= (e) => c.value.taxNumber = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[k, c.value.taxNumber]])])]),
					n("div", k5, [n("label", A5, [n("span", null, K(W(A)("rechnungswerk", "Registergericht")), 1), Z(n("input", {
						"onUpdate:modelValue": t[5] ||= (e) => c.value.registerCourt = e,
						class: "rw-input",
						type: "text",
						placeholder: W(A)("rechnungswerk", "z. B. Amtsgericht Stuttgart")
					}, null, 8, j5), [[k, c.value.registerCourt]])]), n("label", M5, [n("span", null, K(W(A)("rechnungswerk", "Registernummer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[6] ||= (e) => c.value.registerNumber = e,
						class: "rw-input",
						type: "text",
						placeholder: W(A)("rechnungswerk", "z. B. HRB 12345")
					}, null, 8, N5), [[k, c.value.registerNumber]])])]),
					n("div", P5, [n("label", F5, [n("span", null, K(W(A)("rechnungswerk", "Sitz")), 1), Z(n("input", {
						"onUpdate:modelValue": t[7] ||= (e) => c.value.registeredOffice = e,
						class: "rw-input",
						type: "text",
						placeholder: W(A)("rechnungswerk", "z. B. Stuttgart")
					}, null, 8, I5), [[k, c.value.registeredOffice]])]), n("label", L5, [n("span", null, K(W(A)("rechnungswerk", "Webseite")), 1), Z(n("input", {
						"onUpdate:modelValue": t[8] ||= (e) => c.value.website = e,
						class: "rw-input",
						type: "text",
						placeholder: W(A)("rechnungswerk", "z. B. www.beispiel.de")
					}, null, 8, R5), [[k, c.value.website]])])]),
					n("label", z5, [n("span", null, K(W(A)("rechnungswerk", "Geschäftsführung oder Vorstand")), 1), Z(n("input", {
						"onUpdate:modelValue": t[9] ||= (e) => c.value.management = e,
						class: "rw-input",
						type: "text",
						placeholder: W(A)("rechnungswerk", "z. B. Geschäftsführer: Max Mustermann")
					}, null, 8, B5), [[k, c.value.management]])]),
					n("p", V5, K(W(A)("rechnungswerk", "Pflichtangaben im Fuß: GmbH, UG und AG nennen Sitz, Registergericht und Registernummer, dazu GmbH und UG alle Geschäftsführer, eine AG alle Vorstandsmitglieder und den Vorsitz des Vorstands, jeweils mit ausgeschriebenem Vornamen. Gibt es einen Aufsichtsrat, gehört dessen Vorsitz in den zusätzlichen Text im Fuß. Eine GmbH & Co. KG nennt dort zusätzlich Firma, Sitz, Registergericht, Registernummer und Geschäftsführer der Komplementärin. Eingetragene Kaufleute, OHG und KG nennen Sitz, Registergericht und Registernummer. Der Sitz ist der Ort laut Handelsregister und steht zusätzlich zur Anschrift, auch wenn der Ort derselbe ist. Leere Felder erscheinen nicht auf der Rechnung.")), 1),
					_.value ? Y("", !0) : (X(), z(W($), {
						key: 0,
						type: "warning",
						heading: W(A)("rechnungswerk", "Deine E-Rechnungen lösen bei Prüfprogrammen einen Fehler aus."),
						text: W(A)("rechnungswerk", "Ohne USt-IdNr. oder Registernummer (z. B. Handelsregister) meldet die Prüfung nach EN 16931 einen Fehler. Steuerlich ist das unschädlich, die Steuernummer reicht als Pflichtangabe. Manche Unternehmen weisen solche Rechnungen aber automatisch zurück. Trage für Rechnungen an Unternehmen deshalb eines der beiden Felder ein. Eine USt-IdNr. kannst du kostenlos beim Bundeszentralamt für Steuern beantragen, auch als Kleinunternehmer.")
					}, null, 8, ["heading", "text"])),
					n("div", H5, [
						n("label", U5, [n("span", null, K(W(A)("rechnungswerk", "Ansprechpartner")), 1), Z(n("input", {
							"onUpdate:modelValue": t[10] ||= (e) => c.value.contactPerson = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[k, c.value.contactPerson]])]),
						n("label", W5, [n("span", null, K(W(A)("rechnungswerk", "Telefon")), 1), Z(n("input", {
							"onUpdate:modelValue": t[11] ||= (e) => c.value.contactPhone = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[k, c.value.contactPhone]])]),
						n("label", G5, [n("span", null, K(W(A)("rechnungswerk", "Kontakt-E-Mail")), 1), Z(n("input", {
							"onUpdate:modelValue": t[12] ||= (e) => c.value.contactEmail = e,
							class: "rw-input",
							type: "email"
						}, null, 512), [[k, c.value.contactEmail]])])
					]),
					n("p", K5, K(W(A)("rechnungswerk", "Ansprechpartner und Kontaktdaten erscheinen auf jeder Rechnung (für Rückfragen des Kunden).")), 1),
					n("label", q5, [n("span", null, K(W(A)("rechnungswerk", "Zeitzone")), 1), Z(n("select", {
						"onUpdate:modelValue": t[13] ||= (e) => g.value = e,
						class: "rw-input"
					}, [(X(!0), U(I, null, u(h.value, (e) => (X(), U("option", {
						key: e.id,
						value: e.id
					}, K(e.label), 9, J5))), 128))], 512), [[C, g.value]])]),
					n("p", Y5, K(W(A)("rechnungswerk", "Bestimmt, welcher Tag „heute“ ist: Rechnungsdatum, Jahr der Rechnungsnummer, Fälligkeit und Zahlungsdatum. Automatisch nimmt die Zeitzone des Servers, ist dort keine eingestellt, Europe/Berlin.")), 1)
				], 512), [[Ct, y.value === "firma"]]),
				Z(n("section", X5, [
					n("h3", null, K(W(A)("rechnungswerk", "Bankverbindung")), 1),
					n("div", Z5, [n("label", Q5, [n("span", null, K(W(A)("rechnungswerk", "IBAN")), 1), Z(n("input", {
						"onUpdate:modelValue": t[14] ||= (e) => c.value.iban = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[k, c.value.iban]])]), n("label", $5, [n("span", null, K(W(A)("rechnungswerk", "BIC")), 1), Z(n("input", {
						"onUpdate:modelValue": t[15] ||= (e) => c.value.bic = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[k, c.value.bic]])])]),
					n("label", e7, [n("span", null, K(W(A)("rechnungswerk", "Bankname")), 1), Z(n("input", {
						"onUpdate:modelValue": t[16] ||= (e) => c.value.bankName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[k, c.value.bankName]])]),
					R(W(wt), {
						type: "switch",
						modelValue: c.value.girocodeEnabled,
						disabled: !c.value.iban && !c.value.girocodeEnabled,
						"onUpdate:modelValue": t[17] ||= (e) => {
							c.value && (c.value.girocodeEnabled = e);
						}
					}, {
						default: P(() => [H(K(W(A)("rechnungswerk", "Girocode (Bezahl-QR-Code) auf Rechnungen anzeigen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("p", t7, K(W(A)("rechnungswerk", "Druckt einen EPC-QR-Code neben die Bankverbindung: Kunden scannen ihn mit der Banking-App, Empfänger, Betrag und Verwendungszweck sind vorausgefüllt. Erscheint nur auf Rechnungen zum Überweisen mit positivem Betrag, nicht auf Stornobelegen, Lastschrift- oder Bar-Rechnungen.")), 1),
					W(a) ? (X(), U(I, { key: 0 }, [
						n("h3", null, K(W(A)("rechnungswerk", "SEPA-Lastschrift")), 1),
						n("label", n7, [n("span", null, K(W(A)("rechnungswerk", "Gläubiger-ID")), 1), Z(n("input", {
							"onUpdate:modelValue": t[18] ||= (e) => c.value.sepaCreditorId = e,
							class: "rw-input",
							type: "text",
							maxlength: "35",
							placeholder: W(A)("rechnungswerk", "z. B. DE98ZZZ09999999999")
						}, null, 8, r7), [[k, c.value.sepaCreditorId]])]),
						n("div", i7, [n("label", a7, [n("span", null, K(W(A)("rechnungswerk", "Vorabankündigung (Kalendertage)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[19] ||= (e) => c.value.sepaPrenoticeDays = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "60",
							step: "1"
						}, null, 512), [[
							k,
							c.value.sepaPrenoticeDays,
							void 0,
							{ number: !0 }
						]])]), n("label", o7, [n("span", null, K(W(A)("rechnungswerk", "Einreichungsvorlauf (Bankarbeitstage)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[20] ||= (e) => c.value.sepaLeadDays = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "10",
							step: "1"
						}, null, 512), [[
							k,
							c.value.sepaLeadDays,
							void 0,
							{ number: !0 }
						]])])]),
						n("p", s7, K(W(A)("rechnungswerk", "Eingezogen wird auf das Konto oben. Die Rechnung kündigt den Einzug an; 14 Tage sind die Regel, kürzer nur, wenn es mit dem Kunden vereinbart ist. Der Vorlauf gibt an, wie viele Bankarbeitstage vor dem Einzugsdatum die Datei bei der Bank sein muss.")), 1)
					], 64)) : Y("", !0)
				], 512), [[Ct, y.value === "bank"]]),
				Z(n("section", c7, [
					n("h3", null, K(W(A)("rechnungswerk", "Branding")), 1),
					n("div", l7, [n("span", null, K(W(A)("rechnungswerk", "Akzentfarbe")), 1), n("div", u7, [R(W(_b), {
						modelValue: fe.value,
						advancedFields: "",
						"onUpdate:modelValue": he
					}, {
						default: P(() => [n("button", {
							type: "button",
							class: "rw-accent__trigger",
							"aria-label": W(A)("rechnungswerk", "Akzentfarbe") + ": " + fe.value.toUpperCase(),
							style: Ve(pe.value)
						}, K(fe.value.toUpperCase()), 13, d7)]),
						_: 1
					}, 8, ["modelValue"]), c.value.accentColor ? (X(), z(W(V), {
						key: 0,
						variant: "tertiary",
						onClick: t[21] ||= (e) => c.value.accentColor = null
					}, {
						default: P(() => [H(K(W(A)("rechnungswerk", "Zurücksetzen")), 1)]),
						_: 1
					})) : Y("", !0)])]),
					n("div", f7, [
						n("table", p7, [n("thead", null, [n("tr", { style: Ve(pe.value) }, [...t[55] ||= [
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
						n("p", m7, K(W(A)("rechnungswerk", "So erscheint die Kopfzeile der Positionstabelle auf der Rechnung.")), 1),
						me.value ? (X(), U("p", h7, K(W(A)("rechnungswerk", "Auf dieser Farbe wäre weiße Schrift zu blass, deshalb steht sie schwarz auf der Rechnung. Die Farbe selbst bleibt unverändert.")), 1)) : Y("", !0)
					]),
					n("div", g7, [
						n("span", null, K(W(A)("rechnungswerk", "Firmenlogo")), 1),
						n("div", _7, [c.value.logoFileId ? (X(), U("img", {
							key: 0,
							src: De.value,
							alt: W(A)("rechnungswerk", "Firmenlogo"),
							class: "rw-logo__preview"
						}, null, 8, v7)) : (X(), U("span", y7, K(W(A)("rechnungswerk", "Kein Logo gewählt")), 1)), n("div", b7, [R(W(V), {
							disabled: Ee.value,
							onClick: B
						}, {
							default: P(() => [H(K(c.value.logoFileId ? W(A)("rechnungswerk", "Logo ändern") : W(A)("rechnungswerk", "Logo wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]), c.value.logoFileId ? (X(), z(W(V), {
							key: 0,
							variant: "tertiary",
							disabled: Ee.value,
							onClick: Ye
						}, {
							default: P(() => [H(K(W(A)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0)])]),
						n("p", x7, K(W(A)("rechnungswerk", "Wird oben auf der Rechnung angezeigt. PNG, JPEG oder GIF.")), 1)
					]),
					n("div", S7, [
						n("span", null, K(W(A)("rechnungswerk", "Position des Logos")), 1),
						(X(), U(I, null, u(l, (e) => R(W(wt), {
							key: e.value,
							type: "radio",
							name: "rw-logo-position",
							value: e.value,
							modelValue: c.value.logoPosition,
							"onUpdate:modelValue": t[22] ||= (e) => {
								c.value && (c.value.logoPosition = e);
							}
						}, {
							default: P(() => [H(K(e.label), 1)]),
							_: 2
						}, 1032, ["value", "modelValue"])), 64)),
						n("p", C7, K(W(A)("rechnungswerk", "Ohne Logo steht an dieser Stelle der Firmenname.")), 1)
					]),
					n("div", w7, [
						n("span", null, K(W(A)("rechnungswerk", "Angaben im Infoblock")), 1),
						(X(!0), U(I, null, u(W(f), (e) => (X(), z(W(wt), {
							key: e.value,
							modelValue: !c.value.infoHidden.includes(e.value),
							"onUpdate:modelValue": (t) => p(e.value, t)
						}, {
							default: P(() => [H(K(e.label), 1)]),
							_: 2
						}, 1032, ["modelValue", "onUpdate:modelValue"]))), 128)),
						n("p", T7, K(W(A)("rechnungswerk", "Eingeschaltete Angaben erscheinen rechts neben der Anschrift, wenn sie auf der Rechnung ausgefüllt sind. Rechnungsnummer, Datum, Leistungszeitraum und Fälligkeit stehen immer dort. Die USt-IdNr. des Kunden erscheint bei innergemeinschaftlichen Lieferungen und Reverse Charge, wo sie Pflicht ist. In der E-Rechnung bleiben alle Angaben enthalten.")), 1)
					]),
					n("label", E7, [n("span", null, K(W(A)("rechnungswerk", "Zusätzlicher Text im Fuß")), 1), Z(n("textarea", {
						"onUpdate:modelValue": t[23] ||= (e) => c.value.footerText = e,
						class: "rw-input",
						rows: "2",
						maxlength: "300",
						placeholder: W(A)("rechnungswerk", "z. B. Vorstand: Erika Muster (Vorsitzende), Max Beispiel")
					}, null, 8, D7), [[k, c.value.footerText]])]),
					n("p", O7, K(W(A)("rechnungswerk", "Erscheint unter den Firmenangaben im Fuß jeder Seite, etwa für den Vorstand eines Vereins oder den Vorsitz des Aufsichtsrats.")), 1)
				], 512), [[Ct, y.value === "branding"]]),
				Z(n("section", k7, [
					n("h3", null, K(W(A)("rechnungswerk", "Rechnungsnummer")), 1),
					n("label", A7, [n("span", null, K(W(A)("rechnungswerk", "Format")), 1), Z(n("input", {
						"onUpdate:modelValue": t[24] ||= (e) => c.value.numberFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[k, c.value.numberFormat]])]),
					n("p", j7, [
						H(K(W(A)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[57] ||= n("br", null, null, -1),
						H(" " + K(W(A)("rechnungswerk", "Vorschau: {preview}", { preview: je.value })), 1)
					]),
					n("label", M7, [n("span", null, K(W(A)("rechnungswerk", "Nächste Rechnungsnummer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[25] ||= (e) => de.value = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1"
					}, null, 512), [[
						k,
						de.value,
						void 0,
						{ number: !0 }
					]])]),
					n("p", N7, K(W(A)("rechnungswerk", "Die laufende Nummer der nächsten Rechnung. Zum Einstieg in eine bestehende Nummernfolge hier den gewünschten Wert setzen. Nummern lassen sich nur vorwärts setzen, nie unter eine bereits vergebene.")), 1),
					n("div", P7, [
						n("span", null, K(W(A)("rechnungswerk", "Nummernkreis")), 1),
						R(W(wt), {
							type: "radio",
							name: "rw-reset-mode",
							value: "yearly",
							modelValue: c.value.numberResetMode,
							"onUpdate:modelValue": Ue
						}, {
							default: P(() => [H(K(W(A)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						R(W(wt), {
							type: "radio",
							name: "rw-reset-mode",
							value: "continuous",
							modelValue: c.value.numberResetMode,
							"onUpdate:modelValue": Ue
						}, {
							default: P(() => [H(K(W(A)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					n("p", F7, K(W(A)("rechnungswerk", "Bei „Jährlich zurücksetzen“ muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten, sonst entstehen doppelte Rechnungsnummern. „Fortlaufend“ kommt ohne Jahr aus.")), 1)
				], 512), [[Ct, y.value === "rechnungsnummer"]]),
				Z(n("section", I7, [
					n("h3", null, K(W(A)("rechnungswerk", "Angebotsnummer")), 1),
					n("label", L7, [n("span", null, K(W(A)("rechnungswerk", "Format")), 1), Z(n("input", {
						"onUpdate:modelValue": t[26] ||= (e) => c.value.quoteNumberFormat = e,
						class: "rw-input",
						type: "text",
						placeholder: "AN-{YYYY}-{####}"
					}, null, 512), [[k, c.value.quoteNumberFormat]])]),
					n("p", R7, [
						H(K(W(A)("rechnungswerk", "Eigener, von den Rechnungen unabhängiger Nummernkreis. Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[58] ||= n("br", null, null, -1),
						H(" " + K(W(A)("rechnungswerk", "Vorschau: {preview}", { preview: Me.value })), 1)
					]),
					n("div", z7, [
						n("span", null, K(W(A)("rechnungswerk", "Nummernkreis")), 1),
						R(W(wt), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "yearly",
							modelValue: c.value.quoteNumberResetMode,
							"onUpdate:modelValue": Ge
						}, {
							default: P(() => [H(K(W(A)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						R(W(wt), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "continuous",
							modelValue: c.value.quoteNumberResetMode,
							"onUpdate:modelValue": Ge
						}, {
							default: P(() => [H(K(W(A)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					n("p", B7, K(W(A)("rechnungswerk", "Angebote haben keine gesetzliche Nummernkreis-Pflicht; Lücken sind erlaubt. Bei „Jährlich zurücksetzen“ muss das Format dennoch eine Jahreskomponente enthalten.")), 1)
				], 512), [[Ct, y.value === "angebotsnummer"]]),
				Z(n("section", V7, [
					n("h3", null, K(W(A)("rechnungswerk", "PDF-Dateiname")), 1),
					n("label", H7, [n("span", null, K(W(A)("rechnungswerk", "Schema")), 1), Z(n("input", {
						"onUpdate:modelValue": t[27] ||= (e) => c.value.fileNameFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[k, c.value.fileNameFormat]])]),
					n("p", U7, [
						H(K(W(A)("rechnungswerk", "Gilt für Download, Kundenmail und DATEV-Mail. Platzhalter: {nummer} Rechnungsnummer, {YYYY}/{MM}/{DD} Rechnungsdatum, {kunde} Kundenname, {typ} Rechnung/Storno. {nummer} ist Pflicht.")) + " ", 1),
						t[59] ||= n("br", null, null, -1),
						H(" " + K(W(A)("rechnungswerk", "Vorschau: {preview}", { preview: Ne.value })), 1)
					])
				], 512), [[Ct, y.value === "dateiname"]]),
				Z(n("section", W7, [
					n("h3", null, K(W(A)("rechnungswerk", "Steuer")), 1),
					R(W(wt), {
						type: "switch",
						modelValue: c.value.smallBusiness,
						"onUpdate:modelValue": Le
					}, {
						default: P(() => [H(K(W(A)("rechnungswerk", "Kleinunternehmer nach §19 UStG (kein USt-Ausweis)")), 1)]),
						_: 1
					}, 8, ["modelValue"]),
					c.value.smallBusiness ? (X(), U("label", G7, [
						n("span", null, K(W(A)("rechnungswerk", "Hinweistext auf der Rechnung (§ 19 UStG)")), 1),
						Z(n("textarea", {
							"onUpdate:modelValue": t[28] ||= (e) => c.value.smallBusinessNote = e,
							class: "rw-input",
							rows: "2",
							placeholder: W(Vu)
						}, null, 8, K7), [[k, c.value.smallBusinessNote]]),
						n("span", q7, K(W(A)("rechnungswerk", "Erscheint bei aktiviertem Kleinunternehmer-Status auf der Rechnung. Leer lassen für den Standardtext.")), 1)
					])) : Y("", !0),
					c.value.smallBusiness ? Y("", !0) : (X(), U("label", J7, [n("span", null, K(W(A)("rechnungswerk", "Standard-USt-Satz")), 1), Z(n("select", {
						"onUpdate:modelValue": t[29] ||= (e) => c.value.defaultTaxRateBp = e,
						class: "rw-input"
					}, [(X(!0), U(I, null, u(W(r).rateOptions(c.value.defaultTaxRateBp), (e) => (X(), U("option", {
						key: e.rateBp,
						value: e.rateBp
					}, K(W(pd)(e.rateBp)), 9, Y7))), 128))], 512), [[
						C,
						c.value.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])),
					n("div", X7, [
						n("span", null, K(W(A)("rechnungswerk", "Steuersätze")), 1),
						(X(!0), U(I, null, u(s.value, (e, t) => (X(), U("div", {
							key: t,
							class: "rw-taxrate-row"
						}, [
							Z(n("input", {
								"onUpdate:modelValue": (t) => e.percentInput = t,
								class: "rw-input",
								type: "text",
								inputmode: "decimal",
								"aria-label": W(A)("rechnungswerk", "Satz in Prozent, Zeile {n}", { n: t + 1 })
							}, null, 8, Z7), [[k, e.percentInput]]),
							Z(n("input", {
								"onUpdate:modelValue": (t) => e.label = t,
								class: "rw-input",
								type: "text",
								maxlength: "80",
								placeholder: W(A)("rechnungswerk", "Beschriftung für die Steuerzeile (optional)")
							}, null, 8, Q7), [[k, e.label]]),
							R(W(V), {
								variant: "tertiary",
								disabled: s.value.length <= 1,
								"aria-label": W(A)("rechnungswerk", "Satz entfernen"),
								onClick: (e) => s.value.splice(t, 1)
							}, {
								icon: P(() => [R(sf, { size: 20 })]),
								_: 1
							}, 8, [
								"disabled",
								"aria-label",
								"onClick"
							])
						]))), 128)),
						R(W(V), {
							variant: "tertiary",
							onClick: t[30] ||= (e) => s.value.push({
								percentInput: "",
								label: ""
							})
						}, {
							icon: P(() => [R(rl, { size: 20 })]),
							default: P(() => [H(" " + K(W(A)("rechnungswerk", "Satz hinzufügen")), 1)]),
							_: 1
						}),
						n("span", $7, K(W(A)("rechnungswerk", "Satz in Prozent mit einer Nachkommastelle, z. B. 7,8. Die Beschriftung erscheint in der Steuerzeile des Belegs und in der E-Rechnung.")), 1)
					]),
					n("label", e9, [n("span", null, K(W(A)("rechnungswerk", "Vorbelegung Befreiungsgrund (steuerfrei Inland)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[31] ||= (e) => c.value.exemptDomesticReasonDefault = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						placeholder: W(A)("rechnungswerk", "Steuerfrei nach § 4 Nr. 12 Buchst. a UStG")
					}, null, 8, t9), [[k, c.value.exemptDomesticReasonDefault]])])
				], 512), [[Ct, y.value === "steuer"]]),
				Z(n("section", n9, [
					n("h3", null, K(W(A)("rechnungswerk", "Zahlung")), 1),
					n("label", r9, [n("span", null, K(W(A)("rechnungswerk", "Standard-Zahlungsziel (Tage)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[32] ||= (e) => c.value.defaultPaymentTermDays = e,
						class: "rw-input",
						type: "number",
						min: "0",
						step: "1",
						placeholder: "14"
					}, null, 512), [[
						k,
						c.value.defaultPaymentTermDays,
						void 0,
						{ number: !0 }
					]])]),
					n("p", i9, K(W(A)("rechnungswerk", "Wird bei neuen Rechnungen als Zahlungsziel vorbelegt. Leer lassen für kein Standardziel.")), 1)
				], 512), [[Ct, y.value === "zahlung"]]),
				Z(n("section", a9, [
					n("h3", null, K(W(A)("rechnungswerk", "Versand")), 1),
					n("label", o9, [n("span", null, K(W(A)("rechnungswerk", "DATEV-Upload-Mail")), 1), Z(n("input", {
						"onUpdate:modelValue": t[33] ||= (e) => c.value.datevUploadMail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[k, c.value.datevUploadMail]])]),
					R(W(wt), {
						type: "switch",
						modelValue: c.value.datevAutoSend,
						disabled: !c.value.datevUploadMail,
						"onUpdate:modelValue": ze
					}, {
						default: P(() => [H(K(W(A)("rechnungswerk", "E-Rechnung beim Festschreiben automatisch an DATEV senden")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("p", s9, K(W(A)("rechnungswerk", "Sendet bei jedem Festschreiben automatisch eine E-Mail mit der ZUGFeRD-PDF an die DATEV-Upload-Mail.")), 1),
					n("div", c9, [n("label", l9, [n("span", null, K(W(A)("rechnungswerk", "Absender-Name")), 1), Z(n("input", {
						"onUpdate:modelValue": t[34] ||= (e) => c.value.smtpFromName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[k, c.value.smtpFromName]])]), n("label", u9, [n("span", null, K(W(A)("rechnungswerk", "Absender-E-Mail")), 1), Z(n("input", {
						"onUpdate:modelValue": t[35] ||= (e) => c.value.smtpFromEmail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[k, c.value.smtpFromEmail]])])])
				], 512), [[Ct, y.value === "versand"]]),
				Z(n("section", d9, [
					n("h3", null, K(W(A)("rechnungswerk", "Ablage in Nextcloud")), 1),
					n("div", f9, [n("span", null, K(W(A)("rechnungswerk", "Zielordner")), 1), n("div", p9, [
						x.value ? (X(), U("span", m9, K(x.value), 1)) : (X(), U("span", h9, K(W(A)("rechnungswerk", "Kein Ordner gewählt")), 1)),
						R(W(V), {
							disabled: S.value,
							onClick: qe
						}, {
							default: P(() => [H(K(x.value ? W(A)("rechnungswerk", "Ordner ändern") : W(A)("rechnungswerk", "Ordner wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						x.value ? (X(), z(W(V), {
							key: 2,
							variant: "tertiary",
							disabled: S.value,
							onClick: Je
						}, {
							default: P(() => [H(K(W(A)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0)
					])]),
					R(W(wt), {
						type: "switch",
						modelValue: c.value.archiveEnabled,
						disabled: !c.value.archiveFolderId,
						"onUpdate:modelValue": Be
					}, {
						default: P(() => [H(K(W(A)("rechnungswerk", "ZUGFeRD-PDF beim Festschreiben automatisch im Zielordner ablegen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("label", g9, [n("span", null, K(W(A)("rechnungswerk", "Unterordner (optional)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[36] ||= (e) => c.value.archiveSubfolder = e,
						class: "rw-input",
						type: "text",
						placeholder: W(A)("rechnungswerk", "z. B. {YYYY}")
					}, null, 8, _9), [[k, c.value.archiveSubfolder]])]),
					n("p", v9, [
						H(K(W(A)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {MM} Monat, {DD} Tag (Rechnungsdatum). Unterordner werden bei Bedarf angelegt. Vorhandene Dateien werden nie überschrieben.")) + " ", 1),
						t[60] ||= n("br", null, null, -1),
						H(" " + K(W(A)("rechnungswerk", "Komfort-Ablage für den Team-Zugriff. Kein revisionssicheres Archiv, die GoBD-Archivierung erfolgt über DATEV bzw. Steuerberater.")), 1)
					])
				], 512), [[Ct, y.value === "ablage"]]),
				Z(n("section", y9, [
					n("h3", null, K(W(A)("rechnungswerk", "Eigenes SMTP-Konto (optional)")), 1),
					n("p", b9, K(W(A)("rechnungswerk", "Ohne eigenes Konto wird der globale Nextcloud-Mailserver genutzt. Mit eigenem Konto gehen Rechnungs-Mails über diesen Server – nutze ein Konto, das die Absenderadresse besitzt (SPF/DMARC).")), 1),
					n("div", x9, [
						n("label", S9, [n("span", null, K(W(A)("rechnungswerk", "Server (Host)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[37] ||= (e) => c.value.smtpHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "smtp.example.com"
						}, null, 512), [[k, c.value.smtpHost]])]),
						n("label", C9, [n("span", null, K(W(A)("rechnungswerk", "Port")), 1), Z(n("input", {
							"onUpdate:modelValue": t[38] ||= (e) => c.value.smtpPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "587"
						}, null, 512), [[
							k,
							c.value.smtpPort,
							void 0,
							{ number: !0 }
						]])]),
						n("label", w9, [n("span", null, K(W(A)("rechnungswerk", "Verschlüsselung")), 1), Z(n("select", {
							"onUpdate:modelValue": t[39] ||= (e) => c.value.smtpSecurity = e,
							class: "rw-input"
						}, [
							t[61] ||= n("option", { value: "starttls" }, "STARTTLS", -1),
							t[62] ||= n("option", { value: "ssl" }, "SSL/TLS", -1),
							n("option", T9, K(W(A)("rechnungswerk", "Keine")), 1)
						], 512), [[C, c.value.smtpSecurity]])])
					]),
					n("div", E9, [n("label", D9, [n("span", null, K(W(A)("rechnungswerk", "Benutzer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[40] ||= (e) => c.value.smtpUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[k, c.value.smtpUser]])]), n("label", O9, [n("span", null, K(W(A)("rechnungswerk", "Passwort")), 1), Z(n("input", {
						"onUpdate:modelValue": t[41] ||= (e) => xe.value = e,
						class: "rw-input",
						type: "password",
						placeholder: c.value.smtpPasswordSet ? W(A)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, k9), [[k, xe.value]])])]),
					n("div", A9, [R(W(V), {
						disabled: !c.value.smtpHost || Ce.value,
						onClick: Ze
					}, {
						default: P(() => [H(K(W(A)("rechnungswerk", "Verbindung testen")), 1)]),
						_: 1
					}, 8, ["disabled"]), we.value ? (X(), U("span", {
						key: 0,
						class: J(["smtp-test__result", Te.value ? "rw-ok" : "rw-err"])
					}, K(we.value), 3)) : Y("", !0)])
				], 512), [[Ct, y.value === "smtp"]]),
				Z(n("section", j9, [
					n("h3", null, K(W(A)("rechnungswerk", "DATEV-Rückmeldung (IMAP, optional)")), 1),
					n("p", M9, K(W(A)("rechnungswerk", "DATEV bestätigt hochgeladene Belege per Antwort-Mail an die Absenderadresse. Mit diesem IMAP-Konto wird das Postfach periodisch geprüft und der Status (gesendet → bestätigt) automatisch gesetzt. In der Regel dasselbe Postfach wie der SMTP-Absender.")), 1),
					n("div", N9, [
						n("label", P9, [n("span", null, K(W(A)("rechnungswerk", "Server (Host)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[42] ||= (e) => c.value.imapHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "imap.example.com"
						}, null, 512), [[k, c.value.imapHost]])]),
						n("label", F9, [n("span", null, K(W(A)("rechnungswerk", "Port")), 1), Z(n("input", {
							"onUpdate:modelValue": t[43] ||= (e) => c.value.imapPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "993"
						}, null, 512), [[
							k,
							c.value.imapPort,
							void 0,
							{ number: !0 }
						]])]),
						n("label", I9, [n("span", null, K(W(A)("rechnungswerk", "Verschlüsselung")), 1), Z(n("select", {
							"onUpdate:modelValue": t[44] ||= (e) => c.value.imapSecurity = e,
							class: "rw-input"
						}, [...t[63] ||= [
							n("option", { value: "ssl" }, "SSL/TLS", -1),
							n("option", { value: "starttls" }, "STARTTLS", -1),
							n("option", { value: "tls" }, "TLS", -1)
						]], 512), [[C, c.value.imapSecurity]])])
					]),
					n("div", L9, [n("label", R9, [n("span", null, K(W(A)("rechnungswerk", "Benutzer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[45] ||= (e) => c.value.imapUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[k, c.value.imapUser]])]), n("label", z9, [n("span", null, K(W(A)("rechnungswerk", "Passwort")), 1), Z(n("input", {
						"onUpdate:modelValue": t[46] ||= (e) => Se.value = e,
						class: "rw-input",
						type: "password",
						placeholder: c.value.imapPasswordSet ? W(A)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, B9), [[k, Se.value]])])]),
					R(W(wt), {
						modelValue: c.value.imapCleanup,
						disabled: !c.value.imapHost,
						"onUpdate:modelValue": t[47] ||= (e) => c.value.imapCleanup = e
					}, {
						default: P(() => [H(K(W(A)("rechnungswerk", "Bestätigte DATEV-Quittungen nach Verarbeitung in den Papierkorb verschieben (nur eigene, bestätigte Mails)")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"])
				], 512), [[Ct, y.value === "datev"]]),
				Z(n("section", V9, [
					n("h3", null, K(W(A)("rechnungswerk", "Standardtexte")), 1),
					n("p", H9, K(W(A)("rechnungswerk", "Anrede-, Einleitungs- und Schlusstexte werden jetzt als Textbausteine verwaltet – getrennt für Rechnungen und Angebote, mit mehreren Vorlagen je Textbereich.")), 1),
					R(W(V), { onClick: b }, {
						icon: P(() => [R(vo, { size: 20 })]),
						default: P(() => [H(" " + K(W(A)("rechnungswerk", "Textbausteine verwalten")), 1)]),
						_: 1
					})
				], 512), [[Ct, y.value === "texte"]]),
				Z(n("section", U9, [
					n("h3", null, K(W(A)("rechnungswerk", "Zugriff & Administration")), 1),
					n("p", W9, K(W(A)("rechnungswerk", "Lege fest, wer RechnungsWerk nutzen darf. Nextcloud-Server-Administratoren sind immer Admin.")), 1),
					n("div", G9, [
						n("span", K9, K(W(A)("rechnungswerk", "App-Administratoren")), 1),
						n("p", q9, K(W(A)("rechnungswerk", "Dürfen Firmendaten, Nummernkreis, DATEV und den Zugriff festlegen.")), 1),
						R(W(kt), {
							modelValue: N.value,
							"onUpdate:modelValue": t[48] ||= (e) => N.value = e,
							options: _e.value,
							loading: ve.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: W(A)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: Fe
						}, {
							"no-options": P(() => [H(K(Oe.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					]),
					n("div", J9, [
						n("span", Y9, K(W(A)("rechnungswerk", "Berechtigte Nutzer")), 1),
						n("p", X9, K(W(A)("rechnungswerk", "Dürfen Rechnungen anlegen, sehen, herunterladen und versenden.")), 1),
						R(W(kt), {
							modelValue: ge.value,
							"onUpdate:modelValue": t[49] ||= (e) => ge.value = e,
							options: _e.value,
							loading: ve.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: W(A)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: Fe
						}, {
							"no-options": P(() => [H(K(Oe.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					])
				], 512), [[Ct, y.value === "zugriff"]]),
				Z(n("section", Z9, [n("h3", null, K(W(A)("rechnungswerk", "WerkPlus")), 1), R(l5)], 512), [[Ct, y.value === "werkplus"]]),
				Z(n("section", Q9, [n("h3", null, K(W(A)("rechnungswerk", "API-Schlüssel")), 1), R(gx)], 512), [[Ct, y.value === "apikeys"]]),
				o("mcp") ? Z((X(), U("section", $9, [n("h3", null, K(W(A)("rechnungswerk", "KI-Zugriff über MCP")), 1), R(Bx)], 512)), [[Ct, y.value === "mcp"]]) : Y("", !0),
				Z(n("div", eS, [R(W(V), {
					variant: "primary",
					disabled: W(r).saving || F.value,
					onClick: Xe
				}, {
					icon: P(() => [R(f4, { size: 20 })]),
					default: P(() => [H(" " + K(W(A)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])], 512), [[Ct, !["werkplus", "mcp"].includes(y.value)]])
			])])) : Y("", !0),
			R(em, {
				open: ne.value,
				name: W(A)("rechnungswerk", "Kleinunternehmer §19 aktivieren"),
				message: W(A)("rechnungswerk", "Damit werden künftige Rechnungen ohne Umsatzsteuer ausgewiesen (§19 UStG). Bestehende festgeschriebene Rechnungen bleiben unverändert. Fortfahren?"),
				confirmLabel: W(A)("rechnungswerk", "Aktivieren"),
				onClose: t[50] ||= (e) => ne.value = !1,
				onConfirm: Re
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			R(em, {
				open: re.value,
				name: W(A)("rechnungswerk", "Automatischen DATEV-Versand aktivieren"),
				message: W(A)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben automatisch eine E-Mail mit der E-Rechnung an die hinterlegte DATEV-Upload-Mail gesendet. Fortfahren?"),
				confirmLabel: W(A)("rechnungswerk", "Aktivieren"),
				onClose: t[51] ||= (e) => re.value = !1,
				onConfirm: L
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			R(em, {
				open: D.value,
				name: W(A)("rechnungswerk", "Automatische Ablage aktivieren"),
				message: W(A)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben die ZUGFeRD-PDF automatisch im gewählten Ordner abgelegt. Alle Personen mit Zugriff auf den Ordner können die Rechnungen sehen. Fortfahren?"),
				confirmLabel: W(A)("rechnungswerk", "Aktivieren"),
				onClose: t[52] ||= (e) => D.value = !1,
				onConfirm: He
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			R(em, {
				open: O.value,
				name: W(A)("rechnungswerk", "Nummernkreis auf „Fortlaufend“ stellen"),
				message: W(A)("rechnungswerk", "Der Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Der Modus wirkt sich auf alle künftig festgeschriebenen Rechnungen aus. Fortfahren?"),
				confirmLabel: W(A)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[53] ||= (e) => O.value = !1,
				onConfirm: We
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			R(em, {
				open: ie.value,
				name: W(A)("rechnungswerk", "Angebots-Nummernkreis auf „Fortlaufend“ stellen"),
				message: W(A)("rechnungswerk", "Der Angebots-Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Fortfahren?"),
				confirmLabel: W(A)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[54] ||= (e) => ie.value = !1,
				onConfirm: Ke
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-a913772d"]]), nS = { class: "rw-view" }, rS = { class: "rw-view__head" }, iS = { class: "rw-view__actions" }, aS = ["placeholder", "aria-label"], oS = { class: "rw-hint" }, sS = {
	key: 2,
	class: "rw-table-wrap"
}, cS = { class: "rw-table" }, lS = { class: "rw-muted" }, uS = 50, dS = /* @__PURE__ */ G({
	__name: "AuditView",
	setup(e) {
		let t = E([]), r = E(""), i = E(!1), a = E(!1), o = E(!1), s = E("");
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
				let i = await jh(r.value.trim(), uS, e);
				if (n !== l) return;
				let a = new Set(t.value.map((e) => e.id));
				t.value = e === 0 ? i : [...t.value, ...i.filter((e) => !a.has(e.id))], o.value = i.length === uS;
			} catch {
				n === l && (s.value = A("rechnungswerk", "Das Protokoll konnte nicht geladen werden."));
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
		}), Ht(() => d(0)), (e, l) => {
			let d = ye("router-link");
			return X(), U("div", nS, [
				n("div", rS, [n("h2", null, K(W(A)("rechnungswerk", "Protokoll")), 1), n("div", iS, [Z(n("input", {
					"onUpdate:modelValue": l[0] ||= (e) => r.value = e,
					class: "rw-input",
					type: "search",
					placeholder: W(A)("rechnungswerk", "Nach Nummer filtern"),
					"aria-label": W(A)("rechnungswerk", "Nach Nummer filtern")
				}, null, 8, aS), [[k, r.value]])])]),
				n("p", oS, K(W(A)("rechnungswerk", "Wer was an Rechnungen und Angeboten getan hat, auch über API-Schlüssel. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1),
				s.value ? (X(), z(W($), {
					key: 0,
					type: "error",
					text: s.value
				}, null, 8, ["text"])) : Y("", !0),
				a.value && t.value.length === 0 && !s.value ? (X(), z(W(ge), {
					key: 1,
					name: W(A)("rechnungswerk", "Keine Einträge")
				}, {
					icon: P(() => [R(es, { size: 20 })]),
					_: 1
				}, 8, ["name"])) : t.value.length > 0 ? (X(), U("div", sS, [n("table", cS, [n("thead", null, [n("tr", null, [
					n("th", null, K(W(A)("rechnungswerk", "Zeitpunkt")), 1),
					n("th", null, K(W(A)("rechnungswerk", "Beleg")), 1),
					n("th", null, K(W(A)("rechnungswerk", "Vorgang")), 1),
					n("th", null, K(W(A)("rechnungswerk", "Durch")), 1)
				])]), n("tbody", null, [(X(!0), U(I, null, u(t.value, (e) => (X(), U("tr", { key: e.id }, [
					n("td", lS, K(W(Fh)(e.createdAt)), 1),
					n("td", null, [e.documentExists ? (X(), z(d, {
						key: 0,
						to: c(e)
					}, {
						default: P(() => [H(K(W(Ph)(e)), 1)]),
						_: 2
					}, 1032, ["to"])) : (X(), U(I, { key: 1 }, [H(K(W(Ph)(e)), 1)], 64))]),
					n("td", null, K(W(Mh)(e.action)), 1),
					n("td", null, K(W(Nh)(e)), 1)
				]))), 128))])])])) : Y("", !0),
				o.value ? (X(), z(W(V), {
					key: 3,
					disabled: i.value,
					onClick: f
				}, {
					default: P(() => [H(K(W(A)("rechnungswerk", "Mehr laden")), 1)]),
					_: 1
				}, 8, ["disabled"])) : Y("", !0)
			]);
		};
	}
}), fS = {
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
}, pS = ["aria-hidden", "aria-label"], mS = [
	"fill",
	"width",
	"height"
], hS = { key: 0 };
function gS(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", hS, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z" }, null, -1)], 8, mS))], 16, pS);
}
var _S = /*#__PURE__*/ Q(fS, [["render", gS]]), vS = {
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
}, yS = ["aria-hidden", "aria-label"], bS = [
	"fill",
	"width",
	"height"
], xS = { key: 0 };
function SS(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", xS, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, bS))], 16, yS);
}
var CS = /*#__PURE__*/ Q(vS, [["render", SS]]), wS = {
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
}, TS = ["aria-hidden", "aria-label"], ES = [
	"fill",
	"width",
	"height"
], DS = { key: 0 };
function OS(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", DS, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M17.8 21.2L15 18.2L16.2 17L17.8 18.6L21.4 15L22.6 16.4L17.8 21.2M13 10H10V17H12.1C12.2 16.2 12.6 15.4 13 14.7V10M16 10V12.3C16.6 12.1 17.3 12 18 12C18.3 12 18.7 12 19 12.1V10H16M12.1 19H2V22H13.5C12.8 21.2 12.3 20.1 12.1 19M21 6L11.5 1L2 6V8H21V6M7 17V10H4V17H7Z" }, null, -1)], 8, ES))], 16, TS);
}
var kS = /*#__PURE__*/ Q(wS, [["render", OS]]), AS = {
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
}, jS = ["aria-hidden", "aria-label"], MS = [
	"fill",
	"width",
	"height"
], NS = { key: 0 };
function PS(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", NS, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z" }, null, -1)], 8, MS))], 16, jS);
}
var FS = /*#__PURE__*/ Q(AS, [["render", PS]]);
// src/utils/dateFormat.ts
function IS(e) {
	return e ? new Intl.DateTimeFormat(b(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		timeZone: "UTC"
	}).format(/* @__PURE__ */ new Date(e + "T00:00:00Z")) : "—";
}
function LS(e) {
	return new Intl.DateTimeFormat(b(), {
		dateStyle: "short",
		timeStyle: "short"
	}).format(/* @__PURE__ */ new Date(e * 1e3));
}
// src/views/SepaBatchesView.vue?vue&type=script&setup=true&lang.ts
var RS = { class: "rw-view" }, zS = { class: "rw-view__head" }, BS = { class: "rw-skipped" }, VS = { class: "rw-section" }, HS = { class: "rw-toolbar" }, US = ["aria-label"], WS = [
	"data-scheme",
	"aria-pressed",
	"onClick"
], GS = { class: "rw-field rw-until-field" }, KS = { class: "rw-hint" }, qS = {
	key: 1,
	class: "rw-hint"
}, JS = {
	key: 2,
	class: "rw-table-wrap"
}, YS = { class: "rw-table" }, XS = { class: "rw-col-check" }, ZS = { class: "hidden-visually" }, QS = { class: "num" }, $S = { class: "rw-due" }, eC = { class: "rw-col-check" }, tC = [
	"checked",
	"disabled",
	"aria-label",
	"onChange"
], nC = { class: "rw-nowrap" }, rC = { class: "rw-nowrap" }, iC = {
	key: 0,
	class: "rw-subline"
}, aC = { class: "rw-nowrap" }, oC = { class: "rw-nowrap" }, sC = ["title"], cC = { class: "hidden-visually" }, lC = { class: "num" }, uC = { class: "rw-due-actions" }, dC = { class: "rw-chip rw-chip--sum rw-due-sum" }, fC = {
	key: 0,
	class: "rw-section"
}, pC = { class: "rw-hint" }, mC = { class: "rw-table-wrap" }, hC = { class: "rw-table" }, gC = { class: "num" }, _C = { class: "rw-problems" }, vC = { class: "rw-nowrap" }, yC = { class: "rw-nowrap" }, bC = { class: "rw-nowrap" }, xC = { class: "rw-problem-reason" }, SC = { class: "num" }, CC = { class: "rw-section" }, wC = {
	key: 0,
	class: "rw-hint"
}, TC = {
	key: 1,
	class: "rw-table-wrap"
}, EC = { class: "rw-table" }, DC = { class: "num" }, OC = { class: "num" }, kC = { class: "rw-batches" }, AC = { class: "rw-batch" }, jC = { class: "rw-nowrap" }, MC = { class: "rw-subline" }, NC = { class: "rw-nowrap" }, PC = { class: "num" }, FC = { class: "num" }, IC = {
	key: 0,
	class: "rw-subline"
}, LC = { class: "rw-col-actions" }, RC = { class: "rw-actions" }, zC = {
	key: 0,
	class: "rw-batch-items"
}, BC = { colspan: "7" }, VC = {
	key: 1,
	class: "rw-table rw-table--nested"
}, HC = { class: "num" }, UC = { class: "rw-nowrap" }, WC = { class: "rw-nowrap" }, GC = { class: "num" }, KC = { class: "rw-subline" }, qC = { class: "rw-col-actions" }, JC = /*#__PURE__*/ Q(/* @__PURE__ */ G({
	__name: "SepaBatchesView",
	setup(e) {
		let t = ["CORE", "B2B"], r = Dc(), i = Ec(), a = M(() => i.info?.canEdit === !0), o = E(null), s = E([]), c = E("CORE"), l = E(""), d = E(/* @__PURE__ */ new Set()), p = E(!1), m = E(!1), h = E(""), g = E(""), _ = E([]), v = E(null), y = M(() => (o.value?.items ?? []).filter((e) => e.problem === null && e.scheme === c.value)), b = M(() => (o.value?.items ?? []).filter((e) => e.problem !== null)), x = E(null), S = E([]), C = E(!1), ee = E(null), te = M(() => y.value.filter((e) => d.value.has(e.invoiceId)).map((e) => e.invoiceId)), w = M(() => y.value.filter((e) => d.value.has(e.invoiceId)).reduce((e, t) => e + t.totalCents, 0));
		function T(e) {
			return e === "B2B" ? A("rechnungswerk", "Firmenlastschrift") : A("rechnungswerk", "Basislastschrift");
		}
		function re(e) {
			return e === "FNAL" ? A("rechnungswerk", "Letztmalig, beendet das Mandat") : A("rechnungswerk", "Einmalig, beendet das Mandat");
		}
		function D(e) {
			return e === "submitted" ? A("rechnungswerk", "Eingereicht") : e === "discarded" ? A("rechnungswerk", "Verworfen") : A("rechnungswerk", "Offen");
		}
		let O = IS;
		function ie(e) {
			return e.status === "submitted" && e.submittedAt !== null ? A("rechnungswerk", "am {date} von {user}", {
				date: LS(e.submittedAt),
				user: e.submittedByName ?? e.submittedBy ?? "—"
			}) : e.status === "discarded" && e.discardedAt !== null ? A("rechnungswerk", "am {date} von {user}", {
				date: LS(e.discardedAt),
				user: e.discardedByName ?? e.discardedBy ?? "—"
			}) : "";
		}
		function ae(e) {
			let t = e.returnedAt === null ? "—" : LS(e.returnedAt);
			return e.returnReason ? A("rechnungswerk", "{reason}, erfasst am {date}", {
				reason: e.returnReason,
				date: t
			}) : A("rechnungswerk", "erfasst am {date}", { date: t });
		}
		async function oe(e) {
			C.value = !0;
			try {
				let t = (await bh(e)).items;
				x.value === e && (S.value = t);
			} catch (t) {
				x.value === e && (de(t, A("rechnungswerk", "Laden fehlgeschlagen")), S.value = []);
			} finally {
				x.value === e && (C.value = !1);
			}
		}
		async function se(e) {
			x.value === e.id ? x.value = null : (x.value = e.id, await oe(e.id));
		}
		async function ce(e) {
			let t = ee.value;
			if (ee.value = null, t !== null) {
				m.value = !0, h.value = "", g.value = "";
				try {
					g.value = await Eh(t.invoiceId, t.number, e);
				} catch (e) {
					de(e, A("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					m.value = !1;
				}
				await _e();
			}
		}
		function j(e) {
			let t = O(e.collectionDateMin);
			return e.collectionDateMax && e.collectionDateMax !== e.collectionDateMin ? `${t} – ${O(e.collectionDateMax)}` : t;
		}
		function le(e, t) {
			let n = new Set(d.value);
			t ? n.add(e) : n.delete(e), d.value = n;
		}
		function de(e, t) {
			h.value = e.message ?? t;
		}
		async function fe() {
			p.value = !0;
			try {
				let e = await vh(l.value);
				o.value = e, l.value = e.until, d.value = new Set(e.items.filter((e) => e.problem === null).map((e) => e.invoiceId));
			} catch (e) {
				de(e, A("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				p.value = !1;
			}
		}
		async function pe() {
			try {
				s.value = await yh();
			} catch (e) {
				de(e, A("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}
		let me = M(() => {
			switch (v.value?.kind) {
				case "submit": return A("rechnungswerk", "Als eingereicht markieren");
				case "discard": return A("rechnungswerk", "Sammeldatei verwerfen");
				default: return A("rechnungswerk", "Sammeldatei erzeugen");
			}
		}), he = M(() => {
			let e = v.value;
			return e === null ? "" : e.kind === "create" ? A("rechnungswerk", "In eine Sammeldatei übernehmen? Anzahl: {count}, Summe: {sum}, {scheme}. Die Rechnungen sind danach eingeplant und lassen sich erst wieder stornieren, wenn die Datei verworfen ist.", {
				count: te.value.length,
				sum: fd(w.value),
				scheme: T(c.value)
			}) : e.kind === "submit" ? A("rechnungswerk", "Erst markieren, wenn die Datei bei der Bank hochgeladen ist. Danach zählt der Einzug am Mandat, letztmalige und einmalige Mandate enden, und die Datei lässt sich nicht mehr verwerfen.") : A("rechnungswerk", "Nur verwerfen, wenn die Datei nicht bei der Bank eingereicht wurde. Die Rechnungen sind danach wieder fällig; ein erneutes Einreichen der alten Datei würde doppelt einziehen.");
		}), N = M(() => {
			switch (v.value?.kind) {
				case "submit": return A("rechnungswerk", "Eingereicht");
				case "discard": return A("rechnungswerk", "Verwerfen");
				default: return A("rechnungswerk", "Erzeugen");
			}
		});
		async function ge() {
			let e = v.value;
			if (v.value = null, e !== null) {
				m.value = !0, h.value = "", g.value = "", _.value = [];
				try {
					if (e.kind === "create") {
						let e = await xh(te.value, c.value);
						_.value = e.skipped, g.value = A("rechnungswerk", "Sammeldatei erzeugt, Anzahl Lastschriften: {count}. Jetzt herunterladen und bei der Bank einreichen.", { count: e.batch.txCount });
					} else if (e.kind === "submit") {
						let t = await Sh(e.batch.id), n = Array.isArray(t.warnings) ? [] : t.warnings.revokedMandates ?? [];
						g.value = n.length > 0 ? A("rechnungswerk", "Als eingereicht markiert. Achtung, inzwischen widerrufen oder verfallen: {mandates}. Diese Einzüge bitte mit der Bank klären.", { mandates: n.join(", ") }) : A("rechnungswerk", "Als eingereicht markiert.");
					} else await Ch(e.batch.id), g.value = A("rechnungswerk", "Sammeldatei verworfen. Die Rechnungen sind wieder fällig.");
				} catch (e) {
					de(e, A("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					m.value = !1;
				}
				await _e();
			}
		}
		async function _e() {
			await Promise.all(r ? [fe(), pe()] : [pe()]), x.value !== null && await oe(x.value);
		}
		return Ht(async () => {
			await Promise.all(r ? [fe(), pe()] : [pe()]);
		}), (e, i) => {
			let E = ye("router-link");
			return X(), U("div", RS, [
				n("div", zS, [n("h2", null, K(W(A)("rechnungswerk", "Lastschriften")), 1)]),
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
					text: W(A)("rechnungswerk", "Nicht in die Datei aufgenommen:")
				}, {
					default: P(() => [n("ul", BS, [(X(!0), U(I, null, u(_.value, (e) => (X(), U("li", { key: e.invoiceId }, K(e.number ?? `#${e.invoiceId}`) + ": " + K(e.message), 1))), 128))])]),
					_: 1
				}, 8, ["text"])) : Y("", !0),
				W(r) ? Y("", !0) : (X(), z(W($), {
					key: 3,
					type: "warning",
					text: W(A)("rechnungswerk", "Neue Sammeldateien erfordern eine aktive WerkPlus-Lizenz. Offene Dateien lassen sich weiter herunterladen, als eingereicht markieren oder verwerfen.")
				}, null, 8, ["text"])),
				W(r) ? (X(), U(I, { key: 4 }, [n("section", VS, [
					n("h3", null, K(W(A)("rechnungswerk", "Fällige Lastschriften")), 1),
					(X(!0), U(I, null, u(o.value?.blocking ?? [], (e) => (X(), z(W($), {
						key: e,
						type: "error",
						text: e
					}, null, 8, ["text"]))), 128)),
					n("div", HS, [n("div", {
						class: "rw-seg",
						role: "group",
						"aria-label": W(A)("rechnungswerk", "Lastschriftart")
					}, [(X(), U(I, null, u(t, (e) => n("button", {
						key: e,
						type: "button",
						"data-scheme": e,
						class: J(["rw-seg__btn", { active: c.value === e }]),
						"aria-pressed": c.value === e,
						onClick: (t) => c.value = e
					}, K(T(e)), 11, WS)), 64))], 8, US), n("label", GS, [n("span", null, K(W(A)("rechnungswerk", "Fällig bis")), 1), Z(n("input", {
						"onUpdate:modelValue": i[0] ||= (e) => l.value = e,
						class: "rw-input rw-until",
						type: "date",
						onChange: fe
					}, null, 544), [[k, l.value]])])]),
					n("p", KS, K(W(A)("rechnungswerk", "Eingezogen wird am Fälligkeitstag, frühestens am {date} (Einreichungsvorlauf). Eine Datei enthält nur eine Lastschriftart.", { date: W(O)(o.value?.earliestCollection ?? null) })), 1),
					p.value && !o.value ? (X(), z(W(f), {
						key: 0,
						size: 32
					})) : y.value.length === 0 ? (X(), U("p", qS, K(W(A)("rechnungswerk", "Keine fälligen Lastschriften dieser Art.")), 1)) : (X(), U("div", JS, [n("table", YS, [n("thead", null, [n("tr", null, [
						n("th", XS, [n("span", ZS, K(W(A)("rechnungswerk", "Auswahl")), 1)]),
						n("th", null, K(W(A)("rechnungswerk", "Nummer")), 1),
						n("th", null, K(W(A)("rechnungswerk", "Empfänger")), 1),
						n("th", null, K(W(A)("rechnungswerk", "Mandat")), 1),
						n("th", null, K(W(A)("rechnungswerk", "Fällig")), 1),
						n("th", null, K(W(A)("rechnungswerk", "Einzug")), 1),
						n("th", QS, K(W(A)("rechnungswerk", "Betrag")), 1)
					])]), n("tbody", $S, [(X(!0), U(I, null, u(y.value, (e) => (X(), U("tr", { key: e.invoiceId }, [
						n("td", eC, [n("input", {
							type: "checkbox",
							checked: d.value.has(e.invoiceId),
							disabled: !a.value,
							"aria-label": W(A)("rechnungswerk", "Rechnung {number} einziehen", { number: e.number ?? "" }),
							onChange: (t) => le(e.invoiceId, t.target.checked)
						}, null, 40, tC)]),
						n("td", nC, K(e.number), 1),
						n("td", null, K(e.recipientName ?? "—"), 1),
						n("td", rC, [H(K(e.mandateReference ?? "—") + " ", 1), e.sequenceType && e.sequenceType !== "RCUR" ? (X(), U("div", iC, K(re(e.sequenceType)), 1)) : Y("", !0)]),
						n("td", aC, K(W(O)(e.dueDate)), 1),
						n("td", oC, [H(K(W(O)(e.collectionDate)) + " ", 1), e.dueDate && e.collectionDate > e.dueDate ? (X(), U(I, { key: 0 }, [n("span", {
							class: "rw-later",
							"aria-hidden": "true",
							title: W(A)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")
						}, "*", 8, sC), n("span", cC, K(W(A)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")), 1)], 64)) : Y("", !0)]),
						n("td", lC, K(W(fd)(e.totalCents)), 1)
					]))), 128))])])])),
					n("div", uC, [n("span", dC, [H(K(W(A)("rechnungswerk", "{count} ausgewählt:", { count: te.value.length })) + " ", 1), n("strong", null, K(W(fd)(w.value)), 1)]), a.value ? (X(), z(W(V), {
						key: 0,
						class: "rw-create",
						variant: "primary",
						disabled: te.value.length === 0 || (o.value?.blocking.length ?? 0) > 0 || m.value,
						onClick: i[1] ||= (e) => v.value = { kind: "create" }
					}, {
						default: P(() => [H(K(W(A)("rechnungswerk", "Sammeldatei erzeugen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0)])
				]), b.value.length > 0 ? (X(), U("section", fC, [
					n("h3", null, K(W(A)("rechnungswerk", "Probleme")), 1),
					n("p", pC, K(W(A)("rechnungswerk", "Diese fälligen Lastschrift-Rechnungen können derzeit nicht eingezogen werden. Der Grund steht in der Zeile.")), 1),
					n("div", mC, [n("table", hC, [n("thead", null, [n("tr", null, [
						n("th", null, K(W(A)("rechnungswerk", "Nummer")), 1),
						n("th", null, K(W(A)("rechnungswerk", "Empfänger")), 1),
						n("th", null, K(W(A)("rechnungswerk", "Mandat")), 1),
						n("th", null, K(W(A)("rechnungswerk", "Fällig")), 1),
						n("th", null, K(W(A)("rechnungswerk", "Grund")), 1),
						n("th", gC, K(W(A)("rechnungswerk", "Betrag")), 1)
					])]), n("tbody", _C, [(X(!0), U(I, null, u(b.value, (e) => (X(), U("tr", { key: e.invoiceId }, [
						n("td", vC, [R(E, {
							class: "rw-doc-link",
							to: {
								name: "invoice-detail",
								params: { id: String(e.invoiceId) }
							}
						}, {
							default: P(() => [H(K(e.number), 1)]),
							_: 2
						}, 1032, ["to"])]),
						n("td", null, K(e.recipientName ?? "—"), 1),
						n("td", yC, K(e.mandateReference ?? "—"), 1),
						n("td", bC, K(W(O)(e.dueDate)), 1),
						n("td", xC, K(e.problem?.message), 1),
						n("td", SC, K(W(fd)(e.totalCents)), 1)
					]))), 128))])])])
				])) : Y("", !0)], 64)) : Y("", !0),
				n("section", CC, [n("h3", null, K(W(A)("rechnungswerk", "Sammeldateien")), 1), s.value.length === 0 ? (X(), U("p", wC, K(W(A)("rechnungswerk", "Noch keine Sammeldatei erzeugt.")), 1)) : (X(), U("div", TC, [n("table", EC, [n("thead", null, [n("tr", null, [
					n("th", null, K(W(A)("rechnungswerk", "Erzeugt")), 1),
					n("th", null, K(W(A)("rechnungswerk", "Art")), 1),
					n("th", null, K(W(A)("rechnungswerk", "Einzug")), 1),
					n("th", DC, K(W(A)("rechnungswerk", "Anzahl")), 1),
					n("th", OC, K(W(A)("rechnungswerk", "Summe")), 1),
					n("th", null, K(W(A)("rechnungswerk", "Status")), 1),
					i[4] ||= n("th", { class: "rw-col-actions" }, null, -1)
				])]), n("tbody", kC, [(X(!0), U(I, null, u(s.value, (e) => (X(), U(I, { key: e.id }, [n("tr", AC, [
					n("td", jC, [H(K(W(LS)(e.createdAt)) + " ", 1), n("div", MC, K(e.msgId), 1)]),
					n("td", null, K(T(e.scheme)), 1),
					n("td", NC, K(j(e)), 1),
					n("td", PC, K(e.txCount), 1),
					n("td", FC, K(W(fd)(e.totalCents)), 1),
					n("td", null, [H(K(D(e.status)) + " ", 1), ie(e) ? (X(), U("div", IC, K(ie(e)), 1)) : Y("", !0)]),
					n("td", LC, [n("div", RC, [
						R(W(V), {
							class: "rw-positions",
							variant: "tertiary",
							"aria-expanded": x.value === e.id ? "true" : "false",
							"aria-label": x.value === e.id ? W(A)("rechnungswerk", "Positionen ausblenden") : W(A)("rechnungswerk", "Positionen"),
							title: x.value === e.id ? W(A)("rechnungswerk", "Positionen ausblenden") : W(A)("rechnungswerk", "Positionen"),
							onClick: (t) => se(e)
						}, {
							icon: P(() => [x.value === e.id ? (X(), z(CS, {
								key: 0,
								size: 20
							})) : (X(), z(_S, {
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
							"aria-label": W(A)("rechnungswerk", "Herunterladen"),
							title: W(A)("rechnungswerk", "Herunterladen"),
							onClick: (t) => W(wh)(e.id)
						}, {
							icon: P(() => [R(ll, { size: 20 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						])),
						a.value && e.status === "created" ? (X(), z(W(ue), {
							key: 1,
							disabled: m.value,
							"aria-label": W(A)("rechnungswerk", "Aktionen")
						}, {
							default: P(() => [R(W(ne), {
								class: "rw-submit",
								closeAfterClick: !0,
								onClick: (t) => v.value = {
									kind: "submit",
									batch: e
								}
							}, {
								icon: P(() => [R(kS, { size: 20 })]),
								default: P(() => [H(" " + K(W(A)("rechnungswerk", "Als eingereicht markieren")), 1)]),
								_: 1
							}, 8, ["onClick"]), R(W(ne), {
								class: "rw-discard",
								closeAfterClick: !0,
								onClick: (t) => v.value = {
									kind: "discard",
									batch: e
								}
							}, {
								icon: P(() => [R(FS, { size: 20 })]),
								default: P(() => [H(" " + K(W(A)("rechnungswerk", "Verwerfen")), 1)]),
								_: 1
							}, 8, ["onClick"])]),
							_: 2
						}, 1032, ["disabled", "aria-label"])) : Y("", !0)
					])])
				]), x.value === e.id ? (X(), U("tr", zC, [n("td", BC, [C.value ? (X(), z(W(f), {
					key: 0,
					size: 24
				})) : (X(), U("table", VC, [n("thead", null, [n("tr", null, [
					n("th", null, K(W(A)("rechnungswerk", "Rechnung")), 1),
					n("th", null, K(W(A)("rechnungswerk", "Zahler")), 1),
					n("th", null, K(W(A)("rechnungswerk", "Mandat")), 1),
					n("th", HC, K(W(A)("rechnungswerk", "Betrag")), 1),
					n("th", null, K(W(A)("rechnungswerk", "Stand")), 1),
					i[5] ||= n("th", { class: "rw-col-actions" }, null, -1)
				])]), n("tbody", null, [(X(!0), U(I, null, u(S.value, (t) => (X(), U("tr", {
					key: t.id,
					class: "rw-item"
				}, [
					n("td", UC, [R(E, {
						class: "rw-doc-link",
						to: {
							name: "invoice-detail",
							params: { id: String(t.invoiceId) }
						}
					}, {
						default: P(() => [H(K(t.invoiceNumber), 1)]),
						_: 2
					}, 1032, ["to"])]),
					n("td", null, K(t.debtorName ?? "—"), 1),
					n("td", WC, K(t.mandateReference), 1),
					n("td", GC, K(W(fd)(t.amountCents)), 1),
					n("td", null, [t.status === "returned" ? (X(), U(I, { key: 0 }, [H(K(W(A)("rechnungswerk", "Zurückgegeben")) + " ", 1), n("div", KC, K(ae(t)), 1)], 64)) : (X(), U(I, { key: 1 }, [H(K(e.status === "submitted" ? W(A)("rechnungswerk", "Eingereicht") : W(A)("rechnungswerk", "In der Datei")), 1)], 64))]),
					n("td", qC, [a.value && e.status === "submitted" && t.status === "included" ? (X(), z(W(V), {
						key: 0,
						class: "rw-return",
						variant: "tertiary",
						disabled: m.value,
						onClick: (e) => ee.value = {
							invoiceId: t.invoiceId,
							number: t.invoiceNumber,
							sequenceType: t.sequenceType
						}
					}, {
						default: P(() => [H(K(W(A)("rechnungswerk", "Als Rücklastschrift erfassen")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : Y("", !0)])
				]))), 128))])]))])])) : Y("", !0)], 64))), 128))])])]))]),
				R(em, {
					open: v.value !== null,
					name: me.value,
					message: he.value,
					confirmLabel: N.value,
					destructive: v.value?.kind === "discard",
					onClose: i[2] ||= (e) => v.value = null,
					onConfirm: ge
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel",
					"destructive"
				]),
				R(_h, {
					open: ee.value !== null,
					number: ee.value?.number ?? null,
					sequenceType: ee.value?.sequenceType ?? null,
					onClose: i[3] ||= (e) => ee.value = null,
					onConfirm: ce
				}, null, 8, [
					"open",
					"number",
					"sequenceType"
				])
			]);
		};
	}
}), [["__scopeId", "data-v-a997f564"]]), YC = {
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
}, XC = ["aria-hidden", "aria-label"], ZC = [
	"fill",
	"width",
	"height"
], QC = { key: 0 };
function $C(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", QC, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16" }, null, -1)], 8, ZC))], 16, XC);
}
var ew = /*#__PURE__*/ Q(YC, [["render", $C]]), tw = {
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
}, nw = ["aria-hidden", "aria-label"], rw = [
	"fill",
	"width",
	"height"
], iw = { key: 0 };
function aw(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), U("title", iw, K(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M14,2L20,8V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2H14M18,20V9H13V4H6V20H18M12,12L16,16H13.5V19H10.5V16H8L12,12Z" }, null, -1)], 8, rw))], 16, nw);
}
var ow = /*#__PURE__*/ Q(tw, [["render", aw]]), sw = (e, t) => nc("/einvoice-check", e, t), cw = (e) => Zs(`/invoices/${e}/einvoice-check`);
// src/utils/einvoiceLabels.ts
function lw(e, t) {
	if (t === null || t === "") return "—";
	let n = e[t];
	return n === void 0 ? t : `${n} (${t})`;
}
var uw = (e) => lw({
	326: A("rechnungswerk", "Teilrechnung"),
	380: A("rechnungswerk", "Rechnung"),
	381: A("rechnungswerk", "Gutschrift"),
	384: A("rechnungswerk", "Rechnungskorrektur"),
	386: A("rechnungswerk", "Vorauszahlungsrechnung"),
	389: A("rechnungswerk", "Selbst ausgestellte Rechnung"),
	751: A("rechnungswerk", "Rechnungsinformation"),
	875: A("rechnungswerk", "Abschlagsrechnung (Bau)"),
	876: A("rechnungswerk", "Teilschlussrechnung (Bau)"),
	877: A("rechnungswerk", "Schlussrechnung (Bau)")
}, e), dw = (e) => lw({
	1: A("rechnungswerk", "Nicht festgelegt"),
	10: A("rechnungswerk", "Bargeld"),
	30: A("rechnungswerk", "Überweisung"),
	42: A("rechnungswerk", "Zahlung auf Bankkonto"),
	48: A("rechnungswerk", "Kartenzahlung"),
	49: A("rechnungswerk", "Lastschrift"),
	57: A("rechnungswerk", "Dauerauftrag"),
	58: A("rechnungswerk", "SEPA-Überweisung"),
	59: A("rechnungswerk", "SEPA-Lastschrift"),
	97: A("rechnungswerk", "Verrechnung"),
	ZZZ: A("rechnungswerk", "Sonstige")
}, e), fw = (e) => lw({
	S: A("rechnungswerk", "Regelsteuersatz"),
	Z: A("rechnungswerk", "Nullsatz"),
	E: A("rechnungswerk", "Steuerbefreit"),
	AE: A("rechnungswerk", "Steuerschuldnerschaft des Leistungsempfängers"),
	K: A("rechnungswerk", "Innergemeinschaftliche Lieferung"),
	G: A("rechnungswerk", "Ausfuhr"),
	O: A("rechnungswerk", "Nicht steuerbar"),
	L: A("rechnungswerk", "Kanarische Inseln"),
	M: A("rechnungswerk", "Ceuta und Melilla")
}, e), pw = (e) => lw({
	C62: A("rechnungswerk", "Stück"),
	H87: A("rechnungswerk", "Stück"),
	XPP: A("rechnungswerk", "Stück"),
	HUR: A("rechnungswerk", "Stunde"),
	MIN: A("rechnungswerk", "Minute"),
	DAY: A("rechnungswerk", "Tag"),
	WEE: A("rechnungswerk", "Woche"),
	MON: A("rechnungswerk", "Monat"),
	ANN: A("rechnungswerk", "Jahr"),
	LS: A("rechnungswerk", "Pauschal"),
	SET: A("rechnungswerk", "Satz"),
	GRM: A("rechnungswerk", "Gramm"),
	KGM: A("rechnungswerk", "kg"),
	TNE: A("rechnungswerk", "Tonne"),
	MTR: A("rechnungswerk", "Meter"),
	KMT: A("rechnungswerk", "Kilometer"),
	MTK: A("rechnungswerk", "m²"),
	MTQ: A("rechnungswerk", "Kubikmeter"),
	LTR: A("rechnungswerk", "Liter"),
	KWH: A("rechnungswerk", "kWh"),
	P1: A("rechnungswerk", "Prozent")
}, e);
function mw(e) {
	return e === null ? "—" : new Intl.NumberFormat(b(), {
		style: "percent",
		maximumFractionDigits: 2
	}).format(e / 1e4);
}
function hw(e) {
	if (e === null) return "—";
	let t = /^(-?)(\d+)(?:\.(\d+))?$/.exec(e);
	if (t === null) return e;
	let n = new Intl.NumberFormat(b()).formatToParts(1234.5), r = n.find((e) => e.type === "group")?.value ?? "", i = n.find((e) => e.type === "decimal")?.value ?? ",", a = t[2].replace(/\B(?=(\d{3})+(?!\d))/g, r);
	return t[1] + a + (t[3] ? i + t[3] : "");
}
function gw(e) {
	return e === null ? "—" : /^\d{4}-\d{2}-\d{2}$/.test(e) && !Number.isNaN(Date.parse(e + "T00:00:00Z")) ? IS(e) : e;
}
// src/views/EInvoiceCheckView.vue?vue&type=script&setup=true&lang.ts
var _w = { class: "rw-view" }, vw = { class: "rw-view__head" }, yw = { class: "rw-section" }, bw = { class: "rw-hint" }, xw = ["aria-label"], Sw = {
	class: "rw-section",
	"data-test": "findings"
}, Cw = {
	key: 0,
	class: "rw-hint"
}, ww = { class: "rw-einv-findings" }, Tw = {
	key: 0,
	class: "rw-einv-rule"
}, Ew = {
	key: 0,
	class: "rw-einv-rule"
}, Dw = { class: "rw-hint" }, Ow = { class: "rw-section" }, kw = { class: "rw-einv-facts" }, Aw = {
	key: 0,
	class: "rw-einv-term"
}, jw = { class: "rw-einv-parties" }, Mw = { class: "rw-einv-facts" }, Nw = {
	key: 0,
	class: "rw-einv-term"
}, Pw = { class: "rw-section" }, Fw = { class: "rw-einv-facts" }, Iw = {
	key: 0,
	class: "rw-einv-term"
}, Lw = {
	class: "rw-section",
	"data-test": "lines"
}, Rw = {
	key: 0,
	class: "rw-hint"
}, zw = {
	key: 1,
	class: "rw-table-wrap"
}, Bw = { class: "rw-table" }, Vw = { class: "num" }, Hw = { class: "num" }, Uw = { class: "num" }, Ww = {
	key: 0,
	class: "rw-subline"
}, Gw = { class: "num" }, Kw = { class: "num" }, qw = { class: "num" }, Jw = {
	key: 0,
	class: "rw-section"
}, Yw = { class: "rw-table-wrap" }, Xw = { class: "rw-table" }, Zw = { class: "num" }, Qw = { class: "num" }, $w = { class: "rw-section" }, eT = {
	key: 0,
	class: "rw-hint"
}, tT = {
	key: 1,
	class: "rw-table-wrap"
}, nT = { class: "rw-table" }, rT = { class: "num" }, iT = { class: "num" }, aT = { class: "num" }, oT = { class: "num" }, sT = {
	class: "rw-section",
	"data-test": "totals"
}, cT = { class: "rw-einv-facts" }, lT = {
	key: 0,
	class: "rw-einv-term"
}, uT = { class: "rw-einv-amount" }, dT = [
	{
		path: "/",
		redirect: { name: "invoices" }
	},
	{
		path: "/invoices",
		name: "invoices",
		component: ef
	},
	{
		path: "/invoices/new",
		name: "invoice-new",
		component: F1
	},
	{
		path: "/invoices/:id",
		name: "invoice-detail",
		component: F1,
		props: !0
	},
	{
		path: "/quotes",
		name: "quotes",
		component: Q1
	},
	{
		path: "/quotes/new",
		name: "quote-new",
		component: F1
	},
	{
		path: "/quotes/:id",
		name: "quote-detail",
		component: F1,
		props: !0
	},
	{
		path: "/sepa-batches",
		name: "sepa-batches",
		component: JC
	},
	{
		path: "/customers",
		name: "customers",
		component: o4
	},
	{
		path: "/reports",
		name: "reports",
		component: Wv
	},
	{
		path: "/einvoice-check",
		name: "einvoice-check",
		component: /* @__PURE__ */ Q(/* @__PURE__ */ G({
			__name: "EInvoiceCheckView",
			setup(e) {
				let t = ti(), r = E(null), i = E(null), a = E(!1), o = E(""), s = E(!1), c = (e) => e == null || e === "" ? "—" : e;
				function l(e) {
					if (e === null) return "—";
					let t = i.value?.invoice.document.currency;
					try {
						return new Intl.NumberFormat(void 0, {
							style: "currency",
							currency: t && /^[A-Z]{3}$/.test(t) ? t : "EUR"
						}).format(e / 100);
					} catch {
						return (e / 100).toFixed(2);
					}
				}
				let d = M(() => new Set((i.value?.errors ?? []).flatMap((e) => e.fields))), p = (e) => e.split(", ").some((e) => d.value.has(e)), m = M(() => i.value ? i.value.valid ? A("rechnungswerk", "Keine Fehler gefunden") : A("rechnungswerk", "{count} Fehler gefunden", { count: String(i.value.errors.length) }) : ""), h = M(() => {
					let e = i.value;
					if (!e) return "";
					let t = e.format === "pdf" ? A("rechnungswerk", "PDF mit eingebetteter E-Rechnung") : A("rechnungswerk", "XML-Datei"), n = [`${e.fileName} · ${t} · ${e.syntax} · ${e.profile.label}`];
					return e.warnings.length > 0 && n.push(A("rechnungswerk", "Hinweise: {count}", { count: String(e.warnings.length) })), n.join(" · ");
				}), g = M(() => {
					let e = i.value?.invoice.document;
					if (!e) return [];
					let t = e.periodStart || e.periodEnd ? `${gw(e.periodStart)} – ${gw(e.periodEnd)}` : "—";
					return [
						{
							label: A("rechnungswerk", "Rechnungsnummer"),
							terms: "BT-1",
							value: c(e.number)
						},
						{
							label: A("rechnungswerk", "Rechnungsdatum"),
							terms: "BT-2",
							value: gw(e.issueDate)
						},
						{
							label: A("rechnungswerk", "Rechnungstyp"),
							terms: "BT-3",
							value: uw(e.typeCode)
						},
						{
							label: A("rechnungswerk", "Währung"),
							terms: "BT-5",
							value: c(e.currency)
						},
						{
							label: A("rechnungswerk", "Fälligkeitsdatum"),
							terms: "BT-9",
							value: gw(e.dueDate)
						},
						{
							label: A("rechnungswerk", "Käuferreferenz (Leitweg-ID)"),
							terms: "BT-10",
							value: c(e.buyerReference)
						},
						{
							label: A("rechnungswerk", "Vertragsnummer"),
							terms: "BT-12",
							value: c(e.contractReference)
						},
						{
							label: A("rechnungswerk", "Bestellnummer"),
							terms: "BT-13",
							value: c(e.orderReference)
						},
						{
							label: A("rechnungswerk", "Zahlungsbedingungen"),
							terms: "BT-20",
							value: c(e.paymentTerms)
						},
						{
							label: A("rechnungswerk", "Bemerkungen"),
							terms: "BT-22",
							value: e.notes.length > 0 ? e.notes.join(" / ") : "—"
						},
						{
							label: A("rechnungswerk", "Spezifikation"),
							terms: "BT-24",
							value: c(e.specificationId)
						},
						{
							label: A("rechnungswerk", "Vorausgehende Rechnung"),
							terms: "BT-25",
							value: c(e.precedingInvoice)
						},
						{
							label: A("rechnungswerk", "Lieferdatum"),
							terms: "BT-72",
							value: gw(e.deliveryDate)
						},
						{
							label: A("rechnungswerk", "Leistungszeitraum"),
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
							label: A("rechnungswerk", "Name"),
							terms: n("BT-27", "BT-44"),
							value: c(e.name)
						},
						{
							label: A("rechnungswerk", "Handelsname"),
							terms: n("BT-28", "BT-45"),
							value: c(e.tradingName)
						},
						{
							label: A("rechnungswerk", "Anschrift"),
							terms: n("BG-5", "BG-8"),
							value: c(r)
						},
						{
							label: A("rechnungswerk", "USt-IdNr."),
							terms: n("BT-31", "BT-48"),
							value: c(e.vatId)
						},
						...t ? [{
							label: A("rechnungswerk", "Steuernummer"),
							terms: "BT-32",
							value: c(e.taxNumber)
						}] : [],
						{
							label: A("rechnungswerk", "Kennung"),
							terms: n("BT-29", "BT-46"),
							value: c(e.id)
						},
						{
							label: A("rechnungswerk", "Registernummer"),
							terms: n("BT-30", "BT-47"),
							value: c(e.legalId)
						},
						{
							label: A("rechnungswerk", "Elektronische Adresse"),
							terms: n("BT-34", "BT-49"),
							value: c(e.electronicAddress)
						},
						{
							label: A("rechnungswerk", "Kontakt"),
							terms: n("BG-6", "BG-9"),
							value: c(i)
						}
					];
				}
				let v = M(() => {
					let e = i.value?.invoice;
					return e ? [{
						title: A("rechnungswerk", "Verkäufer"),
						rows: _(e.seller, !0)
					}, {
						title: A("rechnungswerk", "Käufer"),
						rows: _(e.buyer, !1)
					}] : [];
				}), y = M(() => {
					let e = i.value?.invoice.payment;
					return e ? [
						{
							label: A("rechnungswerk", "Zahlungsart"),
							terms: "BT-81",
							value: dw(e.meansCode)
						},
						{
							label: A("rechnungswerk", "Verwendungszweck"),
							terms: "BT-83",
							value: c(e.remittanceInformation)
						},
						{
							label: A("rechnungswerk", "IBAN"),
							terms: "BT-84",
							value: c(e.iban)
						},
						{
							label: A("rechnungswerk", "Kontoinhaber"),
							terms: "BT-85",
							value: c(e.accountName)
						},
						{
							label: A("rechnungswerk", "BIC"),
							terms: "BT-86",
							value: c(e.bic)
						},
						{
							label: A("rechnungswerk", "Mandatsreferenz"),
							terms: "BT-89",
							value: c(e.mandateReference)
						},
						{
							label: A("rechnungswerk", "Gläubiger-ID"),
							terms: "BT-90",
							value: c(e.creditorId)
						},
						{
							label: A("rechnungswerk", "Belastetes Konto"),
							terms: "BT-91",
							value: c(e.debitedAccount)
						}
					] : [];
				}), b = M(() => {
					let e = i.value?.invoice.totals;
					return e ? [
						{
							label: A("rechnungswerk", "Summe der Positionen"),
							terms: "BT-106",
							value: l(e.lineTotalCents)
						},
						{
							label: A("rechnungswerk", "Nachlässe"),
							terms: "BT-107",
							value: l(e.allowanceTotalCents)
						},
						{
							label: A("rechnungswerk", "Zuschläge"),
							terms: "BT-108",
							value: l(e.chargeTotalCents)
						},
						{
							label: A("rechnungswerk", "Gesamt netto"),
							terms: "BT-109",
							value: l(e.taxBasisTotalCents)
						},
						{
							label: A("rechnungswerk", "Umsatzsteuer"),
							terms: "BT-110",
							value: l(e.taxTotalCents)
						},
						{
							label: A("rechnungswerk", "Gesamt brutto"),
							terms: "BT-112",
							value: l(e.grandTotalCents)
						},
						{
							label: A("rechnungswerk", "Vorauszahlungen"),
							terms: "BT-113",
							value: l(e.prepaidCents)
						},
						{
							label: A("rechnungswerk", "Rundung"),
							terms: "BT-114",
							value: l(e.roundingCents)
						},
						{
							label: A("rechnungswerk", "Fälliger Betrag"),
							terms: "BT-115",
							value: l(e.duePayableCents)
						}
					] : [];
				});
				function x() {
					r.value?.click();
				}
				function S(e) {
					let t = e.target, n = t.files?.[0];
					t.value = "", n && ee(() => sw(n));
				}
				function C(e) {
					s.value = !1;
					let t = e.dataTransfer?.files?.[0];
					t && ee(() => sw(t));
				}
				async function ee(e) {
					a.value = !0, o.value = "", i.value = null;
					try {
						i.value = await e();
					} catch (e) {
						o.value = e.message ?? A("rechnungswerk", "Die Prüfung ist fehlgeschlagen.");
					} finally {
						a.value = !1;
					}
				}
				function te() {
					let e = Number(t.query.invoice);
					Number.isInteger(e) && e > 0 && ee(() => cw(e));
				}
				return Ht(te), T(() => t.query.invoice, te), (e, t) => (X(), U("div", _w, [
					n("div", vw, [n("h2", null, K(W(A)("rechnungswerk", "E-Rechnung prüfen")), 1)]),
					n("section", yw, [
						n("h3", null, K(W(A)("rechnungswerk", "Datei")), 1),
						n("p", bw, K(W(A)("rechnungswerk", "Prüfe eine erhaltene oder eigene E-Rechnung: ZUGFeRD- bzw. Factur-X-PDF oder XRechnung als XML (CII oder UBL). Die Datei wird nur geprüft und nicht gespeichert.")), 1),
						n("div", {
							class: J(["rw-einv-drop", { "rw-einv-drop--active": s.value }]),
							"data-test": "drop",
							onDragover: t[0] ||= Pe((e) => s.value = !0, ["prevent"]),
							onDragleave: t[1] ||= Pe((e) => s.value = !1, ["prevent"]),
							onDrop: Pe(C, ["prevent"])
						}, [
							R(ow, { size: 20 }),
							n("span", null, K(W(A)("rechnungswerk", "Datei hierher ziehen oder")), 1),
							R(W(V), {
								disabled: a.value,
								onClick: x
							}, {
								default: P(() => [H(K(W(A)("rechnungswerk", "Datei auswählen")), 1)]),
								_: 1
							}, 8, ["disabled"]),
							n("input", {
								ref_key: "fileInput",
								ref: r,
								class: "rw-einv-file",
								type: "file",
								accept: ".pdf,.xml,application/pdf,application/xml,text/xml",
								"aria-label": W(A)("rechnungswerk", "Datei auswählen"),
								onChange: S
							}, null, 40, xw)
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
					i.value && !a.value ? (X(), U(I, { key: 2 }, [
						R(W($), {
							type: i.value.valid ? "success" : "error",
							heading: m.value,
							text: h.value
						}, null, 8, [
							"type",
							"heading",
							"text"
						]),
						n("section", Sw, [
							n("h3", null, K(W(A)("rechnungswerk", "Prüfergebnis")), 1),
							i.value.errors.length === 0 && i.value.warnings.length === 0 ? (X(), U("p", Cw, K(W(A)("rechnungswerk", "Keine Fehler und keine Hinweise.")), 1)) : Y("", !0),
							n("ul", ww, [(X(!0), U(I, null, u(i.value.errors, (e, t) => (X(), U("li", {
								key: `e${t}`,
								class: "rw-einv-finding rw-einv-finding--error"
							}, [
								R(Zl, { size: 18 }),
								e.rule ? (X(), U("span", Tw, K(e.rule), 1)) : Y("", !0),
								n("span", null, K(e.message), 1)
							]))), 128)), (X(!0), U(I, null, u(i.value.warnings, (e, t) => (X(), U("li", {
								key: `w${t}`,
								class: "rw-einv-finding rw-einv-finding--warning"
							}, [
								R(ew, { size: 18 }),
								e.rule ? (X(), U("span", Ew, K(e.rule), 1)) : Y("", !0),
								n("span", null, K(e.message), 1)
							]))), 128))]),
							n("p", Dw, K(W(A)("rechnungswerk", "Vorprüfung nach EN 16931 und XRechnung (Pflichtangaben, Rechenregeln, Umsatzsteuer, Schema). Verbindlich ist die Prüfung mit dem KoSIT-Validator.")), 1)
						]),
						n("section", Ow, [n("h3", null, K(W(A)("rechnungswerk", "Dokument")), 1), n("dl", kw, [(X(!0), U(I, null, u(g.value, (e) => (X(), U(I, { key: e.label }, [n("dt", { class: J({ "rw-einv-flag": p(e.terms) }) }, [H(K(e.label), 1), e.terms ? (X(), U("span", Aw, K(e.terms), 1)) : Y("", !0)], 2), n("dd", null, K(e.value), 1)], 64))), 128))])]),
						n("div", jw, [(X(!0), U(I, null, u(v.value, (e) => (X(), U("section", {
							key: e.title,
							class: "rw-section"
						}, [n("h3", null, K(e.title), 1), n("dl", Mw, [(X(!0), U(I, null, u(e.rows, (e) => (X(), U(I, { key: e.label }, [n("dt", { class: J({ "rw-einv-flag": p(e.terms) }) }, [H(K(e.label), 1), e.terms ? (X(), U("span", Nw, K(e.terms), 1)) : Y("", !0)], 2), n("dd", null, K(e.value), 1)], 64))), 128))])]))), 128))]),
						n("section", Pw, [n("h3", null, K(W(A)("rechnungswerk", "Zahlung")), 1), n("dl", Fw, [(X(!0), U(I, null, u(y.value, (e) => (X(), U(I, { key: e.label }, [n("dt", { class: J({ "rw-einv-flag": p(e.terms) }) }, [H(K(e.label), 1), e.terms ? (X(), U("span", Iw, K(e.terms), 1)) : Y("", !0)], 2), n("dd", null, K(e.value), 1)], 64))), 128))])]),
						n("section", Lw, [n("h3", null, K(W(A)("rechnungswerk", "Positionen")), 1), i.value.invoice.lines.length === 0 ? (X(), U("p", Rw, K(W(A)("rechnungswerk", "Die E-Rechnung enthält keine Positionen.")), 1)) : (X(), U("div", zw, [n("table", Bw, [n("thead", null, [n("tr", null, [
							n("th", null, K(W(A)("rechnungswerk", "Pos.")), 1),
							n("th", null, K(W(A)("rechnungswerk", "Bezeichnung")), 1),
							n("th", Vw, K(W(A)("rechnungswerk", "Menge")), 1),
							n("th", null, K(W(A)("rechnungswerk", "Einheit")), 1),
							n("th", Hw, K(W(A)("rechnungswerk", "Einzelpreis")), 1),
							n("th", null, K(W(A)("rechnungswerk", "USt")), 1),
							n("th", Uw, K(W(A)("rechnungswerk", "Netto")), 1)
						])]), n("tbody", null, [(X(!0), U(I, null, u(i.value.invoice.lines, (e, t) => (X(), U("tr", { key: t }, [
							n("td", null, K(e.id ?? "—"), 1),
							n("td", null, [H(K(e.name ?? "—") + " ", 1), e.note ? (X(), U("div", Ww, K(e.note), 1)) : Y("", !0)]),
							n("td", Gw, K(W(hw)(e.quantity)), 1),
							n("td", null, K(W(pw)(e.unitCode)), 1),
							n("td", Kw, K(W(hw)(e.netPrice)), 1),
							n("td", null, K(e.vatCategory ?? "—") + " " + K(e.vatRateBp === null ? "" : W(mw)(e.vatRateBp)), 1),
							n("td", qw, K(l(e.netAmountCents)), 1)
						]))), 128))])])]))]),
						i.value.invoice.allowancesCharges.length > 0 ? (X(), U("section", Jw, [n("h3", null, K(W(A)("rechnungswerk", "Nachlässe und Zuschläge")), 1), n("div", Yw, [n("table", Xw, [n("thead", null, [n("tr", null, [
							n("th", null, K(W(A)("rechnungswerk", "Art")), 1),
							n("th", null, K(W(A)("rechnungswerk", "Grund")), 1),
							n("th", null, K(W(A)("rechnungswerk", "USt")), 1),
							n("th", Zw, K(W(A)("rechnungswerk", "Betrag")), 1)
						])]), n("tbody", null, [(X(!0), U(I, null, u(i.value.invoice.allowancesCharges, (e, t) => (X(), U("tr", { key: t }, [
							n("td", null, K(e.charge ? W(A)("rechnungswerk", "Zuschlag") : W(A)("rechnungswerk", "Nachlass")), 1),
							n("td", null, K(e.reason ?? "—"), 1),
							n("td", null, K(e.vatCategory ?? "—") + " " + K(e.vatRateBp === null ? "" : W(mw)(e.vatRateBp)), 1),
							n("td", Qw, K(l(e.amountCents)), 1)
						]))), 128))])])])])) : Y("", !0),
						n("section", $w, [n("h3", null, K(W(A)("rechnungswerk", "Umsatzsteuer")), 1), i.value.invoice.vatBreakdown.length === 0 ? (X(), U("p", eT, K(W(A)("rechnungswerk", "Die E-Rechnung enthält keine Umsatzsteueraufschlüsselung.")), 1)) : (X(), U("div", tT, [n("table", nT, [n("thead", null, [n("tr", null, [
							n("th", null, K(W(A)("rechnungswerk", "Kategorie")), 1),
							n("th", null, K(W(A)("rechnungswerk", "Satz")), 1),
							n("th", rT, K(W(A)("rechnungswerk", "Bemessungsgrundlage")), 1),
							n("th", iT, K(W(A)("rechnungswerk", "Steuer")), 1),
							n("th", null, K(W(A)("rechnungswerk", "Befreiungsgrund")), 1)
						])]), n("tbody", null, [(X(!0), U(I, null, u(i.value.invoice.vatBreakdown, (e, t) => (X(), U("tr", { key: t }, [
							n("td", null, K(W(fw)(e.category)), 1),
							n("td", null, K(W(mw)(e.rateBp)), 1),
							n("td", aT, K(l(e.basisCents)), 1),
							n("td", oT, K(l(e.taxCents)), 1),
							n("td", null, K([e.exemptionCode, e.exemptionReason].filter(Boolean).join(" · ") || "—"), 1)
						]))), 128))])])]))]),
						n("section", sT, [n("h3", null, K(W(A)("rechnungswerk", "Summen")), 1), n("dl", cT, [(X(!0), U(I, null, u(b.value, (e) => (X(), U(I, { key: e.label }, [n("dt", { class: J({ "rw-einv-flag": p(e.terms) }) }, [H(K(e.label), 1), e.terms ? (X(), U("span", lT, K(e.terms), 1)) : Y("", !0)], 2), n("dd", uT, K(e.value), 1)], 64))), 128))])])
					], 64)) : Y("", !0)
				]));
			}
		}), [["__scopeId", "data-v-fc0e6f00"]])
	},
	{
		path: "/products",
		name: "products",
		component: _y
	},
	{
		path: "/text-snippets",
		name: "text-snippets",
		component: qy
	},
	{
		path: "/me",
		name: "my-contact",
		component: M3
	},
	{
		path: "/audit",
		name: "audit",
		component: dS
	},
	{
		path: "/settings",
		name: "settings",
		component: tS
	}
], fT = Si({
	history: ni(),
	routes: dT
});
// src/main.js
document.addEventListener("DOMContentLoaded", () => {
	let e = w(kc);
	e.use(un()), e.use(fT), e.use(c, { themes: { tooltip: { delay: {
		show: 100,
		hide: 0
	} } } }), e.mount(".app-rechnungswerk");
});
