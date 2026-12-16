import { $ as e, $n as t, $t as n, A as r, An as i, At as a, B as o, Bn as s, Bt as c, C as l, Cn as u, Ct as d, D as f, Dn as p, Dt as m, E as h, En as g, Et as _, F as v, Fn as y, Ft as b, G as ee, Gn as x, Gt as S, H as te, Hn as ne, Ht as re, I as ie, In as C, J as w, Jn as T, Jt as E, K as D, Kn as ae, Kt as O, L as oe, Ln as se, Lt as k, Mn as ce, Mt as le, Nn as A, Nt as ue, O as de, On as fe, Ot as pe, Pn as me, Pt as he, Q as j, Qt as M, R as ge, Rn as N, S as _e, Sn as ve, St as P, T as ye, Tn as be, Tt as xe, U as Se, Un as Ce, Ut as we, V as Te, Vn as Ee, Vt as De, W as Oe, Wn as ke, Wt as Ae, X as je, Xn as Me, Xt as F, Y as Ne, Yn as Pe, Yt as Fe, Z as Ie, Zn as Le, Zt as Re, _ as ze, _n as Be, _t as I, a as Ve, an as L, ar as He, at as Ue, bn as We, bt as Ge, cn as Ke, ct as qe, dn as Je, dt as Ye, en as R, et as z, f as Xe, fn as Ze, ft as B, g as Qe, gn as $e, gt as et, h as tt, hn as nt, ht as rt, i as it, in as V, ir as at, it as ot, j as st, jt as ct, k as lt, kt as ut, ln as dt, lt as ft, m as pt, mn as mt, mt as ht, n as gt, nn as H, nr as U, nt as _t, o as vt, on as W, or as G, ot as yt, p as bt, pn as K, pt as xt, q as St, qn as Ct, qt as q, r as wt, rr as J, rt as Tt, s as Et, sn as Dt, st as Ot, t as kt, tn as Y, tr as At, tt as jt, un as Mt, ut as Nt, v as Pt, vn as Ft, vt as It, w as Lt, wn as Rt, wt as zt, xn as X, xt as Bt, y as Vt, yn as Ht, yt as Ut, z as Wt, zn as Z, zt as Gt } from "./NcSelect-ojJDGZUV.chunk.mjs";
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
	let e = s(!0), t = e.run(() => T({})), n = [], r = [], i = x({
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
	return !n && Ee() && ae(i), i;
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
		if (Xt(i) && Xt(r) && Object.hasOwn(e, n) && !Ce(r) && !ne(r)) {
			e[n] = _n(i, r);
			let t = Le(e)[n];
			Ce(t) && ke(t) && At(t);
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
	return !!(Ce(e) && e.effect);
}
function Sn(e, n, r, i) {
	let { state: a, actions: o, getters: s } = n, c = r.state.value[e], l;
	function u() {
		return c || 
		/* istanbul ignore if */
		(r.state.value[e] = a ? a() : {}), bn(t(r.state.value[e]), o, Object.keys(s || {}).reduce((t, n) => (t[n] = x(M(() => {
			Jt(r);
			let t = r._s.get(e);
			return s[n].call(t, t);
		})), t), {}));
	}
	return l = Cn(e, u, n, r, i, !0), l;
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
		mt().then(() => {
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
				store: x,
				after: s,
				onError: c
			});
			let l;
			try {
				l = t.apply(this && this.$id === e ? this : x, n);
			} catch (e) {
				throw pn(o, e), e;
			}
			return l instanceof Promise ? l.then((e) => (pn(a, e), e)).catch((e) => (pn(o, e), Promise.reject(e))) : (pn(a, l), l);
		};
		return i[hn] = !0, i[gn] = n, i;
	}, ee = {
		_p: r,
		$id: e,
		$onAction: fn.bind(null, p),
		$patch: _,
		$reset: v,
		$subscribe(t, n = {}) {
			if (f.has(t)) return dn;
			let i = fn(f, t, n.detached, () => a()), a = o.run(() => C(() => r.state.value[e], (r) => {
				(n.flush === "sync" ? d : u) && t({
					storeId: e,
					type: "direct",
					events: m
				}, r);
			}, bn({}, l, n)));
			return i;
		},
		$dispose: y
	}, x = Ct(ee);
	r._s.set(e, x);
	let S = (r._a && r._a.runWithContext || mn)(() => r._e.run(() => (o = s()).run(() => t({ action: b }))));
	for (let t in S) {
		let n = S[t];
		Ce(n) && !xn(n) || ne(n) ? a || (h && yn(n) && (Ce(n) ? n.value = h[t] : ((n instanceof Set || n instanceof Map) && n.clear(), _n(n, h[t]))), r.state.value[e][t] = n) : typeof n == "function" && (S[t] = b(n, t), c.actions[t] = n);
	}
	return bn(x, S), bn(Le(x), S), Object.defineProperty(x, "$state", {
		get: () => r.state.value[e],
		set: (e) => {
			_((t) => {
				bn(t, e);
			});
		}
	}), r._p.forEach((e) => {
		let t = o.run(() => e({
			store: x,
			app: r._a,
			pinia: r,
			options: c
		}));
		bn(x, t);
	}), h && a && n.hydrate && n.hydrate(x.$state, h), u = !0, d = !0, x;
}
function wn(e, t, n) {
	let r, i = typeof t == "function";
	r = i ? n : t;
	function a(n, a) {
		let o = Mt();
		return n ||= o ? Je(Yt, null) : null, n && Jt(n), n = qt, n._s.has(e) || (i ? Cn(e, t, r, n) : Sn(e, r, n)), n._s.get(e);
	}
	return a.$id = e, a;
}
// node_modules/vue-router/dist/RouterLink-CPUnr16d.js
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
	return Ge(e) ? rr(e, t) : Ge(t) ? rr(t, e) : (e && e.valueOf()) === (t && t.valueOf());
}
function rr(e, t) {
	return Ge(t) ? e.length === t.length && e.every((e, n) => e === t[n]) : e.length === 1 && e[0] === t;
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
	return Pe(t);
}
function sr(e) {
	return typeof e == "string" || e && typeof e == "object";
}
function cr(e) {
	return typeof e == "string" || typeof e == "symbol";
}
function lr(e) {
	let t = Je(pe), n = Je(m), r = M(() => {
		let n = U(e.to);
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
			let r = t[U(e.replace) ? "replace" : "push"](U(e.to)).catch(_);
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
var dr = /* @__PURE__ */ W({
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
		let n = Ct(lr(e)), { options: r } = Je(pe), i = M(() => ({
			[gr(e.activeClass, r.linkActiveClass, "router-link-active")]: n.isActive,
			[gr(e.exactActiveClass, r.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
		}));
		return () => {
			let r = t.default && ur(t.default(n));
			return e.custom ? r : dt("a", {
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
		if (Ge(r)) {
			if (!Ge(i) || i.length !== r.length || r.some((e, t) => e.valueOf() !== i[t].valueOf())) return !1;
		} else if (r !== i) return !1;
	}
	return !0;
}
function hr(e) {
	return e ? e.aliasOf ? e.aliasOf.path : e.path : "";
}
var gr = (e, t, n) => e ?? t ?? n;
// node_modules/vue-router/dist/devtools-BbgG-2Xl.js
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
		return I({}, JSON.parse(sessionStorage[Sr]));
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
	return (history.state ? history.state.position - t : -1) + e;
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
function Ar(e) {
	let t = {};
	if (e === "" || e === "?") return t;
	let n = (e[0] === "?" ? e.slice(1) : e).split("&");
	for (let e = 0; e < n.length; ++e) {
		let r = n[e].replace(jn, " "), i = r.indexOf("="), a = qn(i < 0 ? r : r.slice(0, i)), o = i < 0 ? null : qn(r.slice(i + 1));
		if (a in t) {
			let e = t[a];
			Ge(e) || (e = t[a] = [e]), e.push(o);
		} else t[a] = o;
	}
	return t;
}
function jr(e) {
	let t = "";
	for (let n in e) {
		let r = e[n];
		n = Wn(n), r == null ? r !== void 0 && (t += (t.length ? "&" : "") + n) : (Ge(r) ? r.map((e) => e && Un(e)) : [r && Un(r)]).forEach((e) => {
			e !== void 0 && (t += (t.length ? "&" : "") + n, e != null && (t += "=" + e));
		});
	}
	return t;
}
function Mr(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[n] = Ge(r) ? r.map((e) => e == null ? null : "" + e) : r == null ? r : "" + r);
	}
	return t;
}
function Nr() {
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
function Pr(e, t, n) {
	if (Je(fe, null)) return;
	let r = e.value;
	if (!r) return;
	let i = r, a = () => {
		i[t].delete(n);
	};
	We(a), Ft(a), nt(() => {
		let r = e.value;
		r && (i = r), i[t].add(n);
	}), i[t].add(n);
}
function Fr(e) {
	Pr(Je(zt, {}), "leaveGuards", e);
}
function Ir(e) {
	Pr(Je(zt, {}), "updateGuards", e);
}
function Lr(e, t, n, r, i, a = (e) => e()) {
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
function Rr(e, t) {
	return e.__vapor ? void 0 : (e.__vccOpts || e)[t];
}
function zr(e, t, n, r, i = (e) => e()) {
	let a = [];
	for (let o of e) for (let e in o.components) {
		let s = o.components[e];
		if (t === "beforeRouteEnter" || o.instances[e]) {
			if (d(s)) {
				let c = Rr(s, t);
				c && a.push(Lr(c, n, r, o, e, i));
			} else {
				let c = s();
				a.push(() => c.then((a) => {
					if (!a) throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);
					let s = Bt(a) ? a.default : a;
					o.mods[e] = a, o.components[e] = s;
					let c = Rr(s, t);
					return c && Lr(c, n, r, o, e, i)();
				}));
			}
		}
	}
	return a;
}
function Br(e, t) {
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
// node_modules/vue-router/dist/RouterView-CuTPa8eW.js
var Vr = {
	name: {
		type: String,
		default: "default"
	},
	route: Object
};
function Hr(e) {
	let t = Je(ut), n = M(() => e.route || t.value), r = Je(ct, 0), i = M(() => {
		let e = U(r), { matched: t } = n.value, i;
		for (; (i = t[e]) && !i.components;) e++;
		return e;
	}), o = M(() => n.value.matched[i.value]);
	ve(ct, M(() => i.value + 1)), ve(zt, o), ve(ut, n), ve(m, or(n));
	let s = /* @__PURE__ */ new Set();
	ve(a, s);
	let c = Me(), l = ar;
	return C(() => [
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
var Ur = /*#__PURE__*/ W({
	name: "RouterView",
	inheritAttrs: !1,
	props: Vr,
	compatConfig: { MODE: 3 },
	setup(e, { attrs: t, slots: n }) {
		let [r, i, a, o, s] = Hr(e), { app: c } = Dt().appContext;
		return () => {
			let s = r.value, l = e.name, u = i.value, d = u && u.components[l];
			if (!d) return Wr(n.default, {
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
			return Wr(n.default, {
				Component: h,
				route: s
			}) || h;
		};
	}
});
function Wr(e, t) {
	if (!e) return null;
	let n = e(t);
	return n.length === 1 ? n[0] : n;
}
var Gr = Ur;
// node_modules/vue-router/dist/useApi--qCRhwkd.js
function Kr() {
	return Je(pe);
}
function qr(e) {
	return Je(m);
}
// node_modules/vue-router/dist/vue-router.js
function Jr(e, t) {
	let { pathname: n, search: r, hash: i } = t, a = e.indexOf("#");
	if (a > -1) {
		let t = i.includes(e.slice(a)) ? e.slice(a).length : 1, n = i.slice(t);
		return n[0] !== "/" && (n = "/" + n), Qn(n, "");
	}
	return Qn(n, e) + r + i;
}
function Yr(e, t, n, r) {
	let i = [], a = [], o = null, s = ({ state: a }) => {
		let s = Jr(e, location), c = n.value, l = t.value, u = 0;
		if (a) {
			if (n.value = s, t.value = a, o && o === c) {
				o = null;
				return;
			}
			u = l ? a.position - l.position : 0;
		} else r(s);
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
function Xr(e, t, n, r = !1) {
	return {
		back: e,
		current: t,
		forward: n,
		replaced: r,
		position: window.history.length
	};
}
function Zr(e) {
	let { history: t, location: n } = window, r = { value: Jr(e, n) }, i = { value: t.state };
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
		let o = I({}, t.state, Xr(i.value.back, e, i.value.forward, !0), n, { position: i.value.position });
		a(e, o, !0), kr(o.position, !0), r.value = e;
	}
	function s(e, n) {
		let o = I({}, i.value, t.state, { forward: e });
		a(o.current, o, !0), kr(o.position), Dr(o.current), a(e, I({}, Xr(r.value, e, null), { position: o.position + 1 }, n), !1), r.value = e;
	}
	return {
		location: r,
		state: i,
		push: s,
		replace: o
	};
}
function Qr(e) {
	e = _r(e);
	let t = Zr(e), n = Yr(e, t.state, t.location, t.replace);
	function r(e, t = !0) {
		t || n.pauseListeners(), history.go(e);
	}
	let i = I({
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
function $r(e) {
	return e = location.host ? e || location.pathname + location.search : "", e.includes("#") || (e += "#"), Qr(e);
}
var ei = {
	type: 0,
	value: ""
}, ti = /[a-zA-Z0-9_]/;
function ni(e) {
	if (!e) return [[]];
	if (e === "/") return [[ei]];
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
			c === "(" ? n = 2 : ti.test(c) ? f() : (d(), n = 0, c !== "*" && c !== "?" && c !== "+" && s--);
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
var ri = "[^/]+?", ii = {
	sensitive: !1,
	strict: !1,
	start: !0,
	end: !0
}, ai = /[.+*?^${}()[\]/\\|]/g;
function oi(e, t) {
	let n = I({}, ii, t), r = [], i = n.start ? "^" : "", a = [], o = e.some((e) => e.some((e) => e.type === 1 && /\\[1-9k]/.test(e.regexp || "")));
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
	let r = oi(ni(e.path), n), i = I(r, {
		record: e,
		parent: t,
		children: [],
		alias: []
	});
	return t && !i.record.aliasOf == !t.record.aliasOf && t.children.push(i), i;
}
function fi(e, t) {
	let n = [], r = /* @__PURE__ */ new Map();
	t = xe(ui, t);
	function i(e) {
		return r.get(e);
	}
	function a(e, n, r) {
		let i = !r, s = mi(e);
		s.aliasOf = r && r.record;
		let l = xe(t, e), u = [s];
		if ("alias" in e) {
			let t = typeof e.alias == "string" ? [e.alias] : e.alias;
			for (let e of t) u.push(mi(I({}, s, {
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
			a = I({}, n, e.params && pi(e.params, i.keys.map((e) => e.name))), vi(i, a, n), o = i.stringify(a);
		} else if (e.path != null) o = e.path, i = n.find((e) => e.re.test(o)), i && (a = i.parse(o), s = i.record.name, i.keys.forEach((e) => {
			e.optional && !a[e.name] && delete a[e.name];
		}));
		else {
			if (i = t.name ? r.get(t.name) : n.find((e) => e.re.test(t.path)), !i) throw It(1, {
				location: e,
				currentLocation: t
			});
			s = i.record.name, a = I({}, t.params, e.params), vi(i, a, t.params), o = i.stringify(a);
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
	return e.reduce((e, t) => I(e, t.meta), {});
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
	let t = e.matcher || fi(e.routes, e), n = e.parseQuery || Ar, r = e.stringifyQuery || jr, i = e.history, a = Nr(), o = Nr(), s = Nr(), c = Me(ar), l = Me(0), u = ar;
	Tn && e.scrollBehavior && "scrollRestoration" in history && (history.scrollRestoration = "manual");
	let d = et.bind(null, (e) => "" + e), f = et.bind(null, (e) => e == null ? e : Kn(e)), p = et.bind(null, qn);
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
	function ee(e, a) {
		if (l.value, typeof e == "string") {
			a ||= e.startsWith("/") ? ar : c.value;
			let r = Xn(n, e, a.path), o = t.resolve({ path: r.path }, a), s = i.createHref(r.fullPath);
			return I(r, o, {
				params: p(o.params),
				redirectedFrom: void 0,
				href: s
			});
		}
		a = I({}, a || (e.path != null && e.path.startsWith("/") && !("name" in e && e.name) ? ar : c.value));
		let o;
		e.path == null ? (o = I({}, e, { params: f(e.params) }), a.params = f(a.params)) : o = I({}, e, { path: Xn(n, e.path, a.path).path });
		let s = t.resolve(o, a), u = e.hash || "";
		s.params = d(p(s.params));
		let m = Zn(r, I({}, e, {
			hash: Hn(u),
			path: s.path
		})), h = i.createHref(m);
		return I({
			fullPath: m,
			hash: u,
			query: r === jr ? Mr(e.query) : e.query || {}
		}, s, {
			redirectedFrom: void 0,
			href: h
		});
	}
	function x(e) {
		return typeof e == "string" ? Xn(n, e, c.value.path) : I({}, e);
	}
	function S(e, t) {
		if (u !== e) return It(8, {
			from: t,
			to: e
		});
	}
	function te(e) {
		return ie(e);
	}
	function ne(e) {
		return te(I(x(e), { replace: !0 }));
	}
	function re(e, t) {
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
	function ie(e, t) {
		let n = u = ee(e), i = c.value, a = e.state, o = e.force, s = e.replace === !0, l = re(n, i);
		if (l) return ie(I(x(l), {
			state: typeof l == "object" ? I({}, a, l.state) : a,
			force: o,
			replace: s
		}), t || n);
		let d = n;
		d.redirectedFrom = t;
		let f;
		return !o && $n(r, i, n) && (f = It(16, {
			to: d,
			from: i
		}), ue(i, i)), (f ? Promise.resolve(f) : T(d, i)).catch((e) => P(e) ? P(e, 2) ? e : A(e) : ce(e, d, i)).then((e) => {
			if (e) {
				if (P(e, 2)) return ie(I({ replace: s }, x(e.to), {
					state: typeof e.to == "object" ? I({}, a, e.to.state) : a,
					force: o
				}), t || d);
			} else e = D(d, i, !0, s, a);
			return E(d, i, e), e;
		});
	}
	function C(e, t) {
		let n = S(e, t);
		return n ? Promise.reject(n) : Promise.resolve();
	}
	function w(e) {
		let t = me.values().next().value;
		return t && typeof t.runWithContext == "function" ? t.runWithContext(e) : e();
	}
	function T(e, t) {
		let n, [r, i, s] = Br(e, t);
		n = zr(r.reverse(), "beforeRouteLeave", e, t);
		for (let i of r) i.leaveGuards.forEach((r) => {
			n.push(Lr(r, e, t));
		});
		let c = C.bind(null, e, t);
		return n.push(c), j(n).then(() => {
			n = [];
			for (let r of a.list()) n.push(Lr(r, e, t));
			return n.push(c), j(n);
		}).then(() => {
			n = zr(i, "beforeRouteUpdate", e, t);
			for (let r of i) r.updateGuards.forEach((r) => {
				n.push(Lr(r, e, t));
			});
			return n.push(c), j(n);
		}).then(() => {
			n = [];
			for (let r of s) if (r.beforeEnter) {
				if (Ge(r.beforeEnter)) for (let i of r.beforeEnter) n.push(Lr(i, e, t));
				else n.push(Lr(r.beforeEnter, e, t));
			}
			return n.push(c), j(n);
		}).then(() => (e.matched.forEach((e) => e.enterCallbacks = {}), n = zr(s, "beforeRouteEnter", e, t, w), n.push(c), j(n))).then(() => {
			n = [];
			for (let r of o.list()) n.push(Lr(r, e, t));
			return n.push(c), j(n);
		}).catch((e) => P(e, 8) ? e : Promise.reject(e));
	}
	function E(e, t, n) {
		s.list().forEach((r) => w(() => r(e, t, n)));
	}
	function D(e, t, n, r, a) {
		let o = S(e, t);
		if (o) return o;
		let s = t === ar, l = Tn && (s || !n) && Or(e.fullPath);
		n && (r || s ? i.replace(e.fullPath, a) : i.push(e.fullPath, a)), c.value = e, ue(e, t, l), A();
	}
	let ae;
	function O() {
		ae ||= i.listen((e, t, n) => {
			if (!he.listening) return;
			let r = ee(e), a = re(r, he.currentRoute.value);
			if (a) {
				ie(I(a, {
					replace: !0,
					force: !0
				}), r).catch(_);
				return;
			}
			u = r;
			let o = c.value;
			Tn && n.delta && Dr(o.fullPath, n.delta), T(r, o).catch((e) => P(e, 12) ? e : P(e, 2) ? (ie(I(x(e.to), { force: !0 }), r).then((e) => {
				P(e, 20) && !n.delta && n.type === "pop" && i.go(-1, !1);
			}).catch(_), Promise.reject()) : (n.delta && i.go(-n.delta, !1), ce(e, r, o))).then((e) => {
				e ||= D(r, o, !1), e && (n.delta && !P(e, 8) ? i.go(-n.delta, !1) : n.type === "pop" && P(e, 20) && i.go(-1, !1)), E(r, o, e);
			}).catch(_);
		});
	}
	let oe = Nr(), se = Nr(), k;
	function ce(e, t, n) {
		A(e);
		let r = se.list();
		return r.length ? r.forEach((r) => r(e, t, n)) : console.error(e), Promise.reject(e);
	}
	function le() {
		return k && c.value !== ar ? Promise.resolve() : new Promise((e, t) => {
			oe.add([e, t]);
		});
	}
	function A(e) {
		return k || (k = !e, O(), oe.list().forEach(([t, n]) => e ? n(e) : t()), oe.reset()), e;
	}
	function ue(t, n, r) {
		let { scrollBehavior: i } = e;
		return !Tn || !i ? Promise.resolve() : mt().then(() => i(t, n, r || null)).then((e) => t === c.value && e && xr(e)).catch((e) => t === c.value && ce(e, t, n));
	}
	let de = (e) => i.go(e), fe, me = /* @__PURE__ */ new Set(), he = {
		currentRoute: c,
		listening: !0,
		addRoute: h,
		removeRoute: g,
		clearRoutes: v,
		hasRoute: b,
		getRoutes: y,
		resolve: ee,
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
			e.vapor || (e.component("RouterLink", dr), e.component("RouterView", Gr)), e.config.globalProperties.$router = he, Object.defineProperty(e.config.globalProperties, "$route", {
				enumerable: !0,
				get: () => U(c)
			}), Tn && !fe && c.value === ar && (fe = !0, te(i.location).catch((e) => {})), e.provide(pe, he), e.provide(m, or(c)), e.provide(ut, c);
			let t = e.unmount;
			me.add(e), e.unmount = function() {
				me.delete(e), me.size < 1 && (u = ar, ae && ae(), ae = null, c.value = ar, fe = !1, k = !1), t();
			};
		}
	};
	function j(e) {
		return e.reduce((e, t) => e.then(() => w(t)), Promise.resolve());
	}
	return he;
}
// node_modules/@nextcloud/vue/dist/chunks/constants2.mjs
var Ci = /* @__PURE__ */ Symbol.for("NcContent:setHasAppNavigation"), wi = /* @__PURE__ */ Symbol.for("NcContent:selector");
// node_modules/@nextcloud/vue/dist/chunks/NcContent.mjs
e(qe);
var Ti = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM140 44C132.268 44 126 50.268 126 58V292C126 299.732 132.268 306 140 306H372C379.732 306 386 299.732 386 292V58C386 50.268 379.732 44 372 44H140Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", Ei = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM112 44C119.732 44 126 50.268 126 58V292C126 299.732 119.732 306 112 306H20C12.268 306 6 299.732 6 292V58C6 50.268 12.268 44 20 44H112Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", Di = { class: "vue-skip-actions__container" }, Oi = { class: "vue-skip-actions__headline" }, ki = { class: "vue-skip-actions__buttons" }, Ai = /* @__PURE__ */ xt(/* @__PURE__ */ W({
	__name: "NcContent",
	props: { appName: {} },
	setup(e) {
		let t = e;
		ve(Ci, c), ve(wi, "#content-vue"), ve("appName", M(() => t.appName));
		let r = Nt(), i = T(!1), a = T(), o = M(() => a.value === "navigation" ? Ei : Ti);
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
		return (t, c) => (X(), H("div", {
			id: "content-vue",
			class: J(["content", [`app-${e.appName.toLowerCase()}`, { "content--legacy": U(rt) }]])
		}, [(X(), R(Re, { to: "#skip-actions" }, [n("div", Di, [
			n("div", Oi, G(U(z)("Keyboard navigation help")), 1),
			n("div", ki, [Z(L(B, {
				href: "#app-navigation-vue",
				variant: "tertiary",
				onClick: Fe(s, ["prevent"]),
				onFocusin: c[0] ||= (e) => a.value = "navigation",
				onMouseover: c[1] ||= (e) => a.value = "navigation"
			}, {
				default: N(() => [V(G(U(z)("Skip to app navigation")), 1)]),
				_: 1
			}, 512), [[q, i.value]]), L(B, {
				href: "#app-content-vue",
				variant: "tertiary",
				onFocusin: c[2] ||= (e) => a.value = "content",
				onMouseover: c[3] ||= (e) => a.value = "content"
			}, {
				default: N(() => [V(G(U(z)("Skip to main content")), 1)]),
				_: 1
			})]),
			Z(L(Ye, {
				class: "vue-skip-actions__image",
				svg: o.value,
				size: "auto"
			}, null, 8, ["svg"]), [[q, !U(r)]])
		])])), Rt(t.$slots, "default", {}, void 0, !0)], 2));
	}
}), [["__scopeId", "data-v-8ad15cd8"]]), ji = { name: "NcAppNavigationList" }, Mi = { class: "app-navigation-list" };
function Ni(e, t, n, r, i, a) {
	return X(), H("ul", Mi, [Rt(e.$slots, "default", {}, void 0, !0)]);
}
var Pi = /* @__PURE__ */ xt(ji, [["render", Ni], ["__scopeId", "data-v-d72957ed"]]);
// node_modules/@nextcloud/vue/dist/chunks/NcAppNavigation.mjs
e(Tt);
var Fi = { class: "app-navigation-toggle-wrapper" }, Ii = /* @__PURE__ */ xt(/* @__PURE__ */ W({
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
		let t = ce(e, "open"), n = M(() => t.value ? z("Close navigation") : z("Open navigation"));
		return (e, r) => (X(), H("div", Fi, [L(U(B), {
			class: "app-navigation-toggle",
			"aria-controls": "app-navigation-vue",
			"aria-expanded": t.value ? "true" : "false",
			"aria-label": n.value,
			title: n.value,
			variant: "tertiary",
			onClick: r[0] ||= (e) => t.value = !t.value
		}, {
			icon: N(() => [L(Ye, {
				path: U(w),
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
], Ri = { class: "app-navigation__search" }, zi = /* @__PURE__ */ xt(/* @__PURE__ */ W({
	__name: "NcAppNavigation",
	props: {
		ariaLabel: {},
		ariaLabelledby: {}
	},
	setup(e) {
		let t = e, r, i = Je(Ci, () => y("NcAppNavigation is not mounted inside NcContent, this is probably an error."), !1), a = me("appNavigationContainer"), s = Nt(), c = T(!s.value), l = M(() => s.value && c.value);
		se(() => {
			!t.ariaLabel && !t.ariaLabelledby && y("NcAppNavigation requires either `ariaLabel` or `ariaLabelledby` to be set for accessibility.");
		}), C(s, (e) => {
			c.value = !e, le("navigation-toggled", { open: c.value });
		}), C(l, () => {
			f();
		}), Ht(() => {
			i(!0), ue("toggle-navigation", d), le("navigation-toggled", { open: c.value }), r = j(a.value, {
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
		return (t, r) => (X(), H("div", {
			ref: "appNavigationContainer",
			class: J(["app-navigation", {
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
			n("div", Ri, [Rt(t.$slots, "search", {}, void 0, !0)]),
			n("div", { class: J(["app-navigation__body", { "app-navigation__body--no-list": !t.$slots.list }]) }, [Rt(t.$slots, "default", {}, void 0, !0)], 2),
			t.$slots.list ? (X(), R(Pi, {
				key: 0,
				class: "app-navigation__list"
			}, {
				default: N(() => [Rt(t.$slots, "list", {}, void 0, !0)]),
				_: 3
			})) : Y("", !0),
			Rt(t.$slots, "footer", {}, void 0, !0)
		], 40, Li), L(Ii, {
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
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-up-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Ui, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, Hi))], 16, Vi);
}
var Gi = /* @__PURE__ */ xt(Bi, [["render", Wi]]), Ki = {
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
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Yi, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z" }, null, -1)], 8, Ji))], 16, qi);
}
var Zi = /* @__PURE__ */ xt(Ki, [["render", Xi]]);
// node_modules/@nextcloud/vue/dist/chunks/NcInputConfirmCancel.mjs
e(_t);
var Qi = {
	name: "NcInputConfirmCancel",
	components: {
		IconArrowRight: Zi,
		IconClose: ge,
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
}, $i = ["placeholder"];
function ea(e, t, r, i, a, o) {
	let s = be("IconArrowRight"), c = be("NcButton"), l = be("IconClose");
	return X(), H("div", { class: J(["app-navigation-input-confirm", { "app-navigation-input-confirm--legacy": i.isLegacy34 }]) }, [n("form", {
		onSubmit: t[1] ||= Fe((...e) => o.confirm && o.confirm(...e), ["prevent"]),
		onKeydown: t[2] ||= E(Fe((...e) => o.cancel && o.cancel(...e), [
			"exact",
			"stop",
			"prevent"
		]), ["esc"]),
		onClick: t[3] ||= Fe(() => {}, ["stop", "prevent"])
	}, [
		Z(n("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.valueModel = e,
			type: "text",
			class: "app-navigation-input-confirm__input",
			placeholder: r.placeholder
		}, null, 8, $i), [[O, o.valueModel]]),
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
var ta = /* @__PURE__ */ xt(Qi, [["render", ea], ["__scopeId", "data-v-6926a0b8"]]), na = /* @__PURE__ */ W({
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
		return (e, t) => (X(), R(p(r)));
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
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon pencil-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", oa, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z" }, null, -1)], 8, aa))], 16, ia);
}
var ca = /* @__PURE__ */ xt(ra, [["render", sa]]), la = {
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
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon undo-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", fa, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z" }, null, -1)], 8, da))], 16, ua);
}
var ma = /* @__PURE__ */ xt(la, [["render", pa]]);
e(ot);
var ha = {
	name: "NcAppNavigationIconCollapsible",
	components: {
		NcButton: B,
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
		return { isLegacy34: rt };
	},
	computed: { labelButton() {
		return this.open ? z("Collapse menu") : z("Open menu");
	} },
	methods: { onClick(e) {
		this.$emit("click", e);
	} }
};
function ga(e, t, n, r, i, a) {
	let o = be("ChevronUp"), s = be("ChevronDown"), c = be("NcButton");
	return X(), R(c, {
		class: J(["icon-collapse", {
			"icon-collapse--active": n.active,
			"icon-collapse--open": n.open
		}]),
		"aria-label": a.labelButton,
		variant: n.active && r.isLegacy34 ? "tertiary-on-primary" : "tertiary",
		onClick: a.onClick
	}, {
		icon: N(() => [n.open ? (X(), R(o, {
			key: 0,
			size: 20
		})) : (X(), R(s, {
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
var _a = /* @__PURE__ */ xt(ha, [["render", ga], ["__scopeId", "data-v-cfbd3794"]]);
e(Ue, ft);
var va = {
	name: "NcAppNavigationItem",
	components: {
		NcActions: de,
		NcActionButton: ie,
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
			isMobile: Nt(),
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
	let s = be("NcLoadingIcon"), c = be("NcInputConfirmCancel"), l = be("Pencil"), u = be("NcActionButton"), d = be("Undo"), f = be("NcActions"), m = be("NcAppNavigationIconCollapsible");
	return X(), H("li", {
		id: r.id,
		class: J([{
			"app-navigation-entry--opened": a.opened,
			"app-navigation-entry--pinned": r.pinned,
			"app-navigation-entry--collapsible": r.allowCollapse && !!e.$slots.default
		}, "app-navigation-entry-wrapper"])
	}, [(X(), R(p(o.isRouterLink ? "router-link" : "NcVNodes"), at(Ke({ ...o.isRouterLink && {
		custom: !0,
		to: r.to
	} })), {
		default: N(({ href: p, navigate: h, isActive: g }) => [n("div", { class: J(["app-navigation-entry", {
			"app-navigation-entry--editing": a.editingActive,
			"app-navigation-entry--deleted": r.undo,
			"app-navigation-entry--legacy": i.isLegacy34,
			active: r.to && g || r.active
		}]) }, [
			r.undo ? Y("", !0) : (X(), H("a", {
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
				n("div", { class: J(["app-navigation-entry-icon", { [r.icon]: r.icon }]) }, [r.loading ? (X(), R(s, { key: 0 })) : Rt(e.$slots, "icon", { active: r.active || r.to && g }, void 0, !0, 1)], 2),
				n("span", { class: J(["app-navigation-entry__name", { "hidden-visually": a.editingActive }]) }, G(r.name), 3),
				a.editingActive ? (X(), H("div", xa, [L(c, {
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
			r.undo ? (X(), H("div", Sa, [n("div", Ca, G(r.name), 1)])) : Y("", !0),
			(e.$slots.actions || e.$slots.counter || r.editable || r.undo) && !a.editingActive ? (X(), H("div", {
				key: 2,
				class: J(["app-navigation-entry__utils", { "app-navigation-entry__utils--display-actions": r.forceDisplayActions || a.menuOpenLocalValue || r.menuOpen }])
			}, [e.$slots.counter ? (X(), H("div", wa, [Rt(e.$slots, "counter", {}, void 0, !0)])) : Y("", !0), e.$slots.actions || r.editable && !a.editingActive || r.undo ? (X(), R(f, {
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
				icon: N(() => [Rt(e.$slots, "menu-icon", {}, void 0, !0)]),
				default: N(() => [
					r.editable && !a.editingActive ? (X(), R(u, {
						key: 0,
						"aria-label": o.editButtonAriaLabel,
						onClick: o.handleEdit
					}, {
						icon: N(() => [L(l, { size: 20 })]),
						default: N(() => [V(" " + G(r.editLabel), 1)]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : Y("", !0),
					r.undo ? (X(), R(u, {
						key: 1,
						"aria-label": o.undoButtonAriaLabel,
						onClick: o.handleUndo
					}, {
						icon: N(() => [L(d, { size: 20 })]),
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
			r.allowCollapse && e.$slots.default ? (X(), R(m, {
				key: 3,
				active: r.to && g || r.active,
				open: a.opened,
				onClick: Fe(o.toggleCollapse, ["prevent", "stop"])
			}, null, 8, [
				"active",
				"open",
				"onClick"
			])) : Y("", !0),
			Rt(e.$slots, "extra", {}, void 0, !0)
		], 2)]),
		_: 3
	}, 16)), o.canHaveChildren && e.$slots.default ? (X(), H("ul", Ta, [Rt(e.$slots, "default", {}, void 0, !0)])) : Y("", !0)], 10, ya);
}
var Da = /* @__PURE__ */ xt(va, [["render", Ea], ["__scopeId", "data-v-b0315290"]]), Oa = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
		let n = t, r = e, a = i(), o = A(), s = T([]), c = M(() => s.value.reduce((e, t) => (e[~~t.id] = t) && e, {})), l = M(() => s.value.length), u = T(null), d = T(!1), f = T({
			mouseDown: !1,
			dragging: !1,
			activeSplitter: null,
			cursorOffset: 0
		}), m = T({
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
				ie(ne(e)), _e("resize", { event: e }, !0);
			}));
		}, b = (e) => {
			f.value.dragging && (window.getSelection()?.removeAllRanges(), _e("resized", { event: e }, !0)), f.value.mouseDown = !1, f.value.activeSplitter = null, setTimeout(() => {
				f.value.dragging = !1, _(), document.documentElement.style.cursor = "";
			}, 100);
		}, ee = (e, t) => {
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
			w(Math.min(Math.max(o + a * r.keyboardStep, 0), 100)), _e("resize", { event: e }, !0), _e("resized", { event: e }, !0), f.value.activeSplitter = null;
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
		}, re = (e) => {
			e = e[r.horizontal ? "y" : "x"];
			let t = u.value[r.horizontal ? "clientHeight" : "clientWidth"];
			return r.rtl && !r.horizontal && (e = t - e), e * 100 / t;
		}, ie = (e) => {
			w(re(e));
		}, w = (e) => {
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
			a.classList.add("splitpanes__splitter"), n || (a.onmousedown = (e) => v(e, i), typeof window < "u" && "ontouchstart" in window && (a.ontouchstart = (e) => v(e, i)), a.onclick = (e) => ee(e, i + 1), r.keyboardStep && (a.setAttribute("tabindex", "0"), a.setAttribute("role", "separator"), a.setAttribute("aria-orientation", r.horizontal ? "horizontal" : "vertical"), a.onkeydown = (e) => S(e, i))), a.ondblclick = (e) => x(e, i + 1), t.parentNode.insertBefore(a, t);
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
			!e.addedPane && !e.removedPane ? j() : s.value.some((e) => e.givenSize !== null || e.min || e.max < 100) ? ge(e) : he(), d.value && _e("resized");
		}, he = () => {
			let e = 100 / l.value, t = 100, n = [], r = [];
			for (let i of s.value) i.size = Math.max(Math.min(e, i.max), i.min), t -= i.size, i.size >= i.max && n.push(i.id), i.size <= i.min && r.push(i.id);
			Math.abs(t) > .1 && N(t, n, r);
		}, j = () => {
			let e = 100, t = [], n = [], r = 0;
			for (let i of s.value) e -= i.size, i.givenSize !== null && r++, i.size >= i.max && t.push(i.id), i.size <= i.min && n.push(i.id);
			let i = 100;
			if (e > .1) {
				for (let t of s.value) t.givenSize === null && (t.size = Math.max(Math.min(e / (l.value - r), t.max), t.min)), i -= t.size;
				i > .1 && N(i, t, n);
			}
		}, ge = ({ addedPane: e, removedPane: t } = {}) => {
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
		C(() => r.firstSplitter, () => le()), C(() => r.horizontal, (e) => mt(() => {
			n("direction-changed", {
				horizontal: e,
				panes: s.value.map((e) => ({
					min: e.min,
					max: e.max,
					size: e.size
				}))
			});
		})), Ht(() => {
			se(), le(), me(), _e("ready"), d.value = !0;
		}), Be(() => d.value = !1);
		let P = () => {
			let { class: e, ...t } = a;
			return dt("div", {
				ref: u,
				class: [h.value, e],
				...t
			}, o.default?.());
		};
		return ve("panes", s), ve("indexedPanes", c), ve("horizontal", M(() => r.horizontal)), ve("requestUpdate", ue), ve("onPaneAdd", fe), ve("onPaneRemove", pe), ve("onPaneClick", te), (e, t) => (X(), R(p(P)));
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
		let t = e, n = Je("requestUpdate"), r = Je("onPaneAdd"), i = Je("horizontal"), a = Je("onPaneRemove"), o = Je("onPaneClick"), s = Dt()?.uid, c = Je("indexedPanes"), l = M(() => c.value[s]), u = T(null), d = M(() => {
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
		return C(() => d.value, (e) => n({
			uid: s,
			size: e
		})), C(() => f.value, (e) => n({
			uid: s,
			min: e
		})), C(() => p.value, (e) => n({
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
		}), Be(() => a(s)), (e, t) => (X(), H("div", {
			ref_key: "paneEl",
			ref: u,
			class: "splitpanes__pane",
			onClick: t[0] ||= (t) => U(o)(t, e._.uid),
			style: He(m.value)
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
	st.error("The `@nextcloud/vue` library was used without setting / replacing the `appName`.");
}
var Ma = ja;
function Na() {
	return U(Je("appName", Ma));
}
var Pa = Aa(() => {
	let e = Lt("core", "apps", []), t = Na();
	return e.find(({ id: e }) => e === t)?.name ?? t;
});
// node_modules/@nextcloud/vue/dist/chunks/NcAppContent.mjs
e(Ot);
var Fa = /* @__PURE__ */ xt(/* @__PURE__ */ W({
	__name: "NcAppContentDetailsToggle",
	setup(e) {
		let t = Nt();
		C(t, n), Ht(() => {
			n(t.value);
		}), Be(() => {
			t.value && n(!1);
		});
		function n(e = !0) {
			let t = document.querySelector(".app-navigation .app-navigation-toggle");
			t && (t.style.display = e ? "none" : "", e === !0 && le("toggle-navigation", { open: !1 }));
		}
		return (e, n) => (X(), R(U(B), {
			"aria-label": U(z)("Go back to the list"),
			class: J(["app-details-toggle", { "app-details-toggle--mobile": U(t) }]),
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
}), [["__scopeId", "data-v-a28923a1"]]), Ia = {
	key: 0,
	class: "hidden-visually"
}, La = { class: "app-content-wrapper__list" }, Ra = {
	key: 1,
	class: "app-content-wrapper"
}, za = v("nextcloud").persist().build(), Ba = l().theming?.name ?? "Nextcloud", Va = /* @__PURE__ */ xt(/* @__PURE__ */ W({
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
		let i = ce(e, "showDetails"), a = t, o = Na(), s = Pa(), c = Nt(), l = ye(), u = h(() => e.disableSwipe ? void 0 : l.value, { onSwipeEnd(e, t) {
			Math.abs(u.lengthX.value) > 70 && (u.coordsStart.x < 150 && t === "right" ? le("toggle-navigation", { open: !0 }) : u.coordsStart.x < 450 && t === "left" && le("toggle-navigation", { open: !1 }));
		} }), d = T(), f = M(() => e.paneConfigKey === "" ? `pane-list-size-${o}` : `pane-list-size-${e.paneConfigKey}`), p = M(() => ({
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
		C(g, () => {
			g.value !== null && (document.title = g.value);
		}, { immediate: !0 }), C(() => e.paneConfigKey, v, { immediate: !0 }), Ht(v);
		function _(e) {
			let t = Math.trunc(e.panes[0].size);
			za.setItem(f.value, JSON.stringify(t)), d.value = t, a("resizeList", { size: t }), st.debug("[NcAppContent] pane config", { listPaneSize: t });
		}
		function v() {
			let e = parseInt(za.getItem(f.value) ?? "", 10);
			!isNaN(e) && e !== d.value && (st.debug("[NcAppContent] pane config", { listPaneSize: e }), d.value = e);
		}
		return (t, a) => (X(), H("main", {
			id: "app-content-vue",
			class: J(["app-content no-snapper", { "app-content--has-list": !!t.$slots.list }])
		}, [
			e.pageHeading ? (X(), H("h1", Ia, G(e.pageHeading), 1)) : Y("", !0),
			t.$slots.list ? (X(), H(F, { key: 1 }, [U(c) || e.layout === "no-split" ? (X(), H("div", {
				key: 0,
				class: J(["app-content-wrapper app-content-wrapper--no-split", {
					"app-content-wrapper--show-details": i.value,
					"app-content-wrapper--show-list": !i.value,
					"app-content-wrapper--mobile": U(c)
				}])
			}, [
				i.value ? (X(), R(Fa, {
					key: 0,
					onClick: a[0] ||= Fe((e) => i.value = !1, ["stop", "prevent"])
				})) : Y("", !0),
				Z(n("div", La, [Rt(t.$slots, "list", {}, void 0, !0)], 512), [[q, !i.value]]),
				i.value ? Rt(t.$slots, "default", {}, void 0, !0, 1) : Y("", !0)
			], 2)) : e.layout === "vertical-split" || e.layout === "horizontal-split" ? (X(), H("div", Ra, [L(U(Oa), {
				horizontal: e.layout === "horizontal-split",
				class: J(["default-theme", {
					"splitpanes--horizontal": e.layout === "horizontal-split",
					"splitpanes--vertical": e.layout === "vertical-split"
				}]),
				rtl: U(r),
				onResized: _
			}, {
				default: N(() => [L(U(ka), {
					class: "splitpanes__pane-list",
					size: d.value || p.value.list.size,
					minSize: p.value.list.min,
					maxSize: p.value.list.max
				}, {
					default: N(() => [Rt(t.$slots, "list", {}, void 0, !0)]),
					_: 3
				}, 8, [
					"size",
					"minSize",
					"maxSize"
				]), L(U(ka), {
					class: "splitpanes__pane-details",
					size: m.value,
					minSize: p.value.details.min,
					maxSize: p.value.details.max
				}, {
					default: N(() => [Rt(t.$slots, "default", {}, void 0, !0)]),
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
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-document-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Ga, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M13,9H18.5L13,3.5V9M6,2H14L20,8V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V4C4,2.89 4.89,2 6,2M15,18V16H6V18H15M18,14V12H6V14H18Z" }, null, -1)], 8, Wa))], 16, Ua);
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
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-document-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Za, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M6,2A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2H6M6,4H13V9H18V20H6V4M8,12V14H16V12H8M8,16V18H13V16H8Z" }, null, -1)], 8, Xa))], 16, Ya);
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
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon account-group-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", ro, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z" }, null, -1)], 8, no))], 16, to);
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
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon package-variant-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", lo, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M2,10.96C1.5,10.68 1.35,10.07 1.63,9.59L3.13,7C3.24,6.8 3.41,6.66 3.6,6.58L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.66,6.72 20.82,6.88 20.91,7.08L22.36,9.6C22.64,10.08 22.47,10.69 22,10.96L21,11.54V16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V10.96C2.7,11.13 2.32,11.14 2,10.96M12,4.15V4.15L12,10.85V10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V12.69L14,15.59C13.67,15.77 13.3,15.76 13,15.6V19.29L19,15.91M13.85,13.36L20.13,9.73L19.55,8.72L13.27,12.35L13.85,13.36Z" }, null, -1)], 8, co))], 16, so);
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
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon text-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", go, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M14,17H7V15H14M17,13H7V11H17M17,9H7V7H17M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, ho))], 16, mo);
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
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bullhorn-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", So, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,8H4A2,2 0 0,0 2,10V14A2,2 0 0,0 4,16H5V20A1,1 0 0,0 6,21H8A1,1 0 0,0 9,20V16H12L17,20V4L12,8M15,15.6L13,14H4V10H13L15,8.4V15.6M21.5,12C21.5,13.71 20.54,15.26 19,16V8C20.53,8.75 21.5,10.3 21.5,12Z" }, null, -1)], 8, xo))], 16, bo);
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
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chart-bar-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Oo, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z" }, null, -1)], 8, Do))], 16, Eo);
}
var Ao = /*#__PURE__*/ Q(To, [["render", ko]]), jo = {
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
}, Mo = ["aria-hidden", "aria-label"], No = [
	"fill",
	"width",
	"height"
], Po = { key: 0 };
function Fo(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon cog-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Po, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" }, null, -1)], 8, No))], 16, Mo);
}
var Io = /*#__PURE__*/ Q(jo, [["render", Fo]]), Lo = {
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
}, Ro = ["aria-hidden", "aria-label"], zo = [
	"fill",
	"width",
	"height"
], Bo = { key: 0 };
function Vo(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon shield-account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Bo, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,5A3,3 0 0,1 15,8A3,3 0 0,1 12,11A3,3 0 0,1 9,8A3,3 0 0,1 12,5M17.13,17C15.92,18.85 14.11,20.24 12,20.92C9.89,20.24 8.08,18.85 6.87,17C6.53,16.5 6.24,16 6,15.47C6,13.82 8.71,12.47 12,12.47C15.29,12.47 18,13.79 18,15.47C17.76,16 17.47,16.5 17.13,17Z" }, null, -1)], 8, zo))], 16, Ro);
}
var Ho = /*#__PURE__*/ Q(Lo, [["render", Vo]]), Uo = {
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
}, Wo = ["aria-hidden", "aria-label"], Go = [
	"fill",
	"width",
	"height"
], Ko = { key: 0 };
function qo(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon history-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Ko, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3" }, null, -1)], 8, Go))], 16, Wo);
}
var Jo = /*#__PURE__*/ Q(Uo, [["render", qo]]), Yo = {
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
}, Xo = ["aria-hidden", "aria-label"], Zo = [
	"fill",
	"width",
	"height"
], Qo = { key: 0 };
function $o(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon lock-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Qo, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z" }, null, -1)], 8, Zo))], 16, Xo);
}
var es = /*#__PURE__*/ Q(Yo, [["render", $o]]), ts = {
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
}, ns = ["aria-hidden", "aria-label"], rs = [
	"fill",
	"width",
	"height"
], is = { key: 0 };
function as(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bank-transfer-in-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", is, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M2,15V12H5V10L9,13.5L5,17V15H2M22,8.7V10H10V8.7L16,5L22,8.7M10,17H22V19H10V17M15,11H17V16H15V11M11,11H13V16H11V11M19,11H21V16H19V11Z" }, null, -1)], 8, rs))], 16, ns);
}
var os = /*#__PURE__*/ Q(ts, [["render", as]]), ss = {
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
}, cs = ["aria-hidden", "aria-label"], ls = [
	"fill",
	"width",
	"height"
], us = { key: 0 };
function ds(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon counter-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", us, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M4,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M4,6V18H11V6H4M20,18V6H18.76C19,6.54 18.95,7.07 18.95,7.13C18.88,7.8 18.41,8.5 18.24,8.75L15.91,11.3L19.23,11.28L19.24,12.5L14.04,12.47L14,11.47C14,11.47 17.05,8.24 17.2,7.95C17.34,7.67 17.91,6 16.5,6C15.27,6.05 15.41,7.3 15.41,7.3L13.87,7.31C13.87,7.31 13.88,6.65 14.25,6H13V18H15.58L15.57,17.14L16.54,17.13C16.54,17.13 17.45,16.97 17.46,16.08C17.5,15.08 16.65,15.08 16.5,15.08C16.37,15.08 15.43,15.13 15.43,15.95H13.91C13.91,15.95 13.95,13.89 16.5,13.89C19.1,13.89 18.96,15.91 18.96,15.91C18.96,15.91 19,17.16 17.85,17.63L18.37,18H20M8.92,16H7.42V10.2L5.62,10.76V9.53L8.76,8.41H8.92V16Z" }, null, -1)], 8, ls))], 16, cs);
}
var fs = /*#__PURE__*/ Q(ss, [["render", ds]]), ps = {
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
}, ms = ["aria-hidden", "aria-label"], hs = [
	"fill",
	"width",
	"height"
], gs = { key: 0 };
function _s(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon email-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", gs, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, hs))], 16, ms);
}
var vs = /*#__PURE__*/ Q(ps, [["render", _s]]), ys = {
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
}, bs = ["aria-hidden", "aria-label"], xs = [
	"fill",
	"width",
	"height"
], Ss = { key: 0 };
function Cs(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon folder-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Ss, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6H12L10,4Z" }, null, -1)], 8, xs))], 16, bs);
}
var ws = /*#__PURE__*/ Q(ys, [["render", Cs]]), Ts = {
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
}, Es = ["aria-hidden", "aria-label"], Ds = [
	"fill",
	"width",
	"height"
], Os = { key: 0 };
function ks(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon magnify-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Os, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z" }, null, -1)], 8, Ds))], 16, Es);
}
var As = /*#__PURE__*/ Q(Ts, [["render", ks]]), js = {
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
}, Ms = ["aria-hidden", "aria-label"], Ns = [
	"fill",
	"width",
	"height"
], Ps = { key: 0 };
function Fs(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon star-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Ps, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" }, null, -1)], 8, Ns))], 16, Ms);
}
var Is = /*#__PURE__*/ Q(js, [["render", Fs]]), Ls = {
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
}, Rs = ["aria-hidden", "aria-label"], zs = [
	"fill",
	"width",
	"height"
], Bs = { key: 0 };
function Vs(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon translate-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Bs, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12.87,15.07L10.33,12.56L10.36,12.53C12.1,10.59 13.34,8.36 14.07,6H17V4H10V2H8V4H1V6H12.17C11.5,7.92 10.44,9.75 9,11.35C8.07,10.32 7.3,9.19 6.69,8H4.69C5.42,9.63 6.42,11.17 7.67,12.56L2.58,17.58L4,19L9,14L12.11,17.11L12.87,15.07M18.5,10H16.5L12,22H14L15.12,19H19.87L21,22H23L18.5,10M15.88,17L17.5,12.67L19.12,17H15.88Z" }, null, -1)], 8, zs))], 16, Rs);
}
var Hs = /*#__PURE__*/ Q(Ls, [["render", Vs]]);
// src/api/client.ts
function Us(e) {
	return Gt(`/apps/rechnungswerk/api/v1${e}`);
}
function Ws(e) {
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
async function Gs(e) {
	try {
		let { data: t } = await Pt.get(Us(e));
		return t;
	} catch (e) {
		throw Ws(e);
	}
}
async function Ks(e, t) {
	try {
		let { data: n } = await Pt.post(Us(e), t);
		return n;
	} catch (e) {
		throw Ws(e);
	}
}
async function qs(e, t) {
	try {
		let { data: n } = await Pt.patch(Us(e), t);
		return n;
	} catch (e) {
		throw Ws(e);
	}
}
async function Js(e, t) {
	try {
		let { data: n } = await Pt.put(Us(e), t);
		return n;
	} catch (e) {
		throw Ws(e);
	}
}
async function Ys(e) {
	try {
		let { data: t } = await Pt.delete(Us(e));
		return t;
	} catch (e) {
		throw Ws(e);
	}
}
async function Xs(e, t, n) {
	try {
		let r = new FormData();
		r.append("file", t);
		let { data: i } = await Pt.post(Us(e), r, { onUploadProgress: (e) => {
			n !== void 0 && e.total !== void 0 && e.total > 0 && n(Math.round(e.loaded / e.total * 100));
		} });
		return i;
	} catch (e) {
		throw Ws(e);
	}
}
// src/api/whatsnew.ts
var Zs = () => Gs("/whatsnew"), Qs = () => Gs("/whatsnew/all"), $s = () => Ks("/whatsnew/seen", {});
// src/utils/modalEsc.ts
function ec(e, t) {
	e.target?.closest?.(".v-select.vs--open") || t();
}
// src/werkplusLinks.ts
function tc() {
	return Lt("rechnungswerk", "werkplusLinks", {
		buy: "",
		features: "",
		trial: ""
	});
}
// src/components/WhatsNewDialog.vue?vue&type=script&setup=true&lang.ts
var nc = { class: "whatsnew" }, rc = {
	key: 0,
	class: "whatsnew__empty"
}, ic = { class: "whatsnew__version" }, ac = { class: "whatsnew__icon" }, oc = { class: "whatsnew__body" }, sc = { class: "whatsnew__entry-title" }, cc = {
	key: 0,
	class: "whatsnew__badge"
}, lc = { class: "whatsnew__entry-text" }, uc = {
	key: 0,
	class: "whatsnew__where"
}, dc = { key: 0 }, fc = ["href"], pc = { class: "actions" }, mc = "whatsnew-title", hc = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "WhatsNewDialog",
	setup(e, { expose: t }) {
		let r = tc(), i = {
			"account-group": ao,
			"chart-bar": Ao,
			cog: Io,
			counter: fs,
			email: vs,
			"file-document": qa,
			folder: ws,
			magnify: As,
			star: Is,
			translate: Hs
		}, a = T(!1), o = T([]), s = T(!1), c = k("rechnungswerk", "Was ist neu in RechnungsWerk");
		function l(e) {
			return i[e] ?? Is;
		}
		Ht(async () => {
			try {
				let e = await Zs();
				e.entries.length > 0 && (o.value = [{
					version: e.version,
					entries: e.entries
				}], s.value = !1, a.value = !0);
			} catch {}
		});
		async function d() {
			try {
				let e = await Qs();
				if (a.value && !s.value) return;
				o.value = e.versions, s.value = !0, a.value = !0;
			} catch {}
		}
		async function f() {
			if (a.value = !1, !s.value) try {
				await $s();
			} catch {}
		}
		return t({ openArchive: d }), (e, t) => a.value ? (X(), R(U(Vt), {
			key: 0,
			labelId: mc,
			onKeydown: t[0] ||= E((e) => U(ec)(e, f), ["esc"]),
			onClose: f
		}, {
			default: N(() => [n("div", nc, [
				n("h2", { id: mc }, G(U(c)), 1),
				s.value && o.value.length === 0 ? (X(), H("p", rc, G(U(k)("rechnungswerk", "Noch keine Neuerungen.")), 1)) : Y("", !0),
				(X(!0), H(F, null, u(o.value, (e) => (X(), H("div", {
					key: e.version,
					class: "whatsnew__group"
				}, [n("p", ic, G(U(k)("rechnungswerk", "Version {version}", { version: e.version })), 1), (X(!0), H(F, null, u(e.entries, (t, i) => (X(), H("div", {
					key: e.version + "-" + i,
					class: "whatsnew__entry"
				}, [n("div", ac, [(X(), R(p(l(t.icon)), { size: 22 }))]), n("div", oc, [
					n("h3", sc, [V(G(t.title) + " ", 1), t.plus ? (X(), H("span", cc, "WerkPlus")) : Y("", !0)]),
					n("p", lc, G(t.text), 1),
					t.where ? (X(), H("p", uc, [
						V(G(U(k)("rechnungswerk", "Zu finden unter")) + " ", 1),
						n("b", null, G(t.where), 1),
						t.adminOnly ? (X(), H("span", dc, G(" " + U(k)("rechnungswerk", "(nur für Administratoren)")), 1)) : Y("", !0)
					])) : Y("", !0),
					t.plus ? (X(), H("a", {
						key: 1,
						class: "whatsnew__link",
						href: U(r).features,
						target: "_blank",
						rel: "noreferrer noopener"
					}, G(U(k)("rechnungswerk", "Mehr zu WerkPlus")), 9, fc)) : Y("", !0)
				])]))), 128))]))), 128)),
				n("div", pc, [L(U(B), {
					variant: "primary",
					onClick: f
				}, {
					default: N(() => [V(G(s.value ? U(k)("rechnungswerk", "Schließen") : U(k)("rechnungswerk", "Alles klar")), 1)]),
					_: 1
				})])
			])]),
			_: 1
		})) : Y("", !0);
	}
}), [["__scopeId", "data-v-20e2cd4c"]]), gc = () => Gs("/permission-info"), _c = () => Gs("/permissions"), vc = (e) => Js("/permissions", e), yc = (e) => Gs(`/principals/search?query=${encodeURIComponent(e)}`), bc = wn("permissions", () => {
	let e = T(null), t = T(!1);
	async function n() {
		try {
			e.value = await gc();
		} catch {
			e.value = {
				isAdmin: !1,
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
function xc() {
	return Lt("rechnungswerk", "sepaEnabled", !1) === !0;
}
function Sc() {
	return Lt("rechnungswerk", "sepaOpenBatches", !1) === !0;
}
// src/App.vue
var Cc = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "App",
	setup(e) {
		let t = bc(), n = M(() => t.info?.hasAccess ?? !1), r = xc(), i = M(() => t.info?.isAdmin ?? !1), a = T(null);
		function o(e) {
			e?.preventDefault(), a.value?.openArchive();
		}
		return Ht(() => {
			t.fetch();
		}), (e, s) => {
			let c = be("router-view");
			return X(), R(U(Ai), { appName: "rechnungswerk" }, {
				default: N(() => [U(t).loaded ? n.value ? (X(), H(F, { key: 2 }, [
					L(U(zi), null, {
						footer: N(() => [
							L(U(Da), {
								name: U(k)("rechnungswerk", "Protokoll"),
								to: { name: "audit" }
							}, {
								icon: N(() => [L(Jo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(U(Da), {
								name: U(k)("rechnungswerk", "Neuerungen"),
								onClick: o
							}, {
								icon: N(() => [L(wo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(U(Da), {
								name: U(k)("rechnungswerk", "Einstellungen"),
								to: { name: "my-contact" }
							}, {
								icon: N(() => [L(Io, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							i.value ? (X(), R(U(Da), {
								key: 0,
								name: U(k)("rechnungswerk", "Verwaltung"),
								to: { name: "settings" }
							}, {
								icon: N(() => [L(Ho, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : Y("", !0)
						]),
						default: N(() => [
							L(U(Da), {
								name: U(k)("rechnungswerk", "Rechnungen"),
								to: { name: "invoices" }
							}, {
								icon: N(() => [L(qa, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							U(r) || U(Sc)() ? (X(), R(U(Da), {
								key: 0,
								name: U(k)("rechnungswerk", "Lastschriften"),
								to: { name: "sepa-batches" }
							}, {
								icon: N(() => [L(os, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : Y("", !0),
							L(U(Da), {
								name: U(k)("rechnungswerk", "Angebote"),
								to: { name: "quotes" }
							}, {
								icon: N(() => [L($a, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(U(Da), {
								name: U(k)("rechnungswerk", "Kunden"),
								to: { name: "customers" }
							}, {
								icon: N(() => [L(ao, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(U(Da), {
								name: U(k)("rechnungswerk", "Produkte"),
								to: { name: "products" }
							}, {
								icon: N(() => [L(fo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(U(Da), {
								name: U(k)("rechnungswerk", "Textbausteine"),
								to: { name: "text-snippets" }
							}, {
								icon: N(() => [L(vo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(U(Da), {
								name: U(k)("rechnungswerk", "Auswertung"),
								to: { name: "reports" }
							}, {
								icon: N(() => [L(Ao, { size: 20 })]),
								_: 1
							}, 8, ["name"])
						]),
						_: 1
					}),
					L(U(Va), null, {
						default: N(() => [L(c)]),
						_: 1
					}),
					L(hc, {
						ref_key: "whatsNew",
						ref: a
					}, null, 512)
				], 64)) : (X(), R(U(Va), { key: 1 }, {
					default: N(() => [L(U(_e), {
						name: U(k)("rechnungswerk", "Kein Zugriff"),
						description: U(k)("rechnungswerk", "Du bist für RechnungsWerk nicht freigeschaltet. Wende dich an einen Administrator.")
					}, {
						icon: N(() => [L(es, { size: 20 })]),
						_: 1
					}, 8, ["name", "description"])]),
					_: 1
				})) : (X(), R(U(Va), { key: 0 }, {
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
function wc(e, t = {}, n = {}) {
	let { container: r } = n;
	"container" in t && typeof t.container == "string" && (r ??= t.container);
	let i = (typeof r == "string" && document.querySelector(r) || document.body).appendChild(document.createElement("div"));
	return new Promise((n, r) => {
		let a = re(e, {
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
var Tc = ["role"], Ec = { class: "notecard__content" }, Dc = {
	key: 0,
	class: "notecard__heading"
}, Oc = { class: "notecard__text" }, kc = {
	key: 0,
	class: "notecard__actions"
}, $ = /* @__PURE__ */ xt(/* @__PURE__ */ W({
	__name: "NcNoteCard",
	props: {
		heading: { default: void 0 },
		showAlert: { type: Boolean },
		text: { default: void 0 },
		type: { default: "warning" }
	},
	setup(e) {
		let t = e, r = A(), i = M(() => t.showAlert || t.type === "error"), a = M(() => {
			switch (t.type) {
				case "error": return te;
				case "success": return D;
				case "info": return je;
				case "neutral": return Ie;
				default: return Te;
			}
		});
		return (t, o) => (X(), H("div", {
			class: J(["notecard", {
				[`notecard--${e.type}`]: e.type,
				"notecard--legacy": U(ht),
				"notecard--with-actions": r.actions
			}]),
			role: i.value ? "alert" : "note"
		}, [
			Rt(t.$slots, "icon", {}, () => [L(U(Ye), {
				path: a.value,
				class: J(["notecard__icon", { "notecard__icon--heading": e.heading }]),
				inline: ""
			}, null, 8, ["path", "class"])], !0),
			n("div", Ec, [e.heading ? (X(), H("p", Dc, G(e.heading), 1)) : Y("", !0), Rt(t.$slots, "default", {}, () => [n("p", Oc, G(e.text), 1)], !0)]),
			r.actions ? (X(), H("div", kc, [Rt(t.$slots, "actions", {}, void 0, !0)])) : Y("", !0)
		], 10, Tc));
	}
}), [["__scopeId", "data-v-c0e644a0"]]), Ac = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-move\" viewBox=\"0 0 24 24\"><path d=\"M14,18V15H10V11H14V8L19,13M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z\" /></svg>", jc = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-multiple\" viewBox=\"0 0 24 24\"><path d=\"M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z\" /></svg>", Mc = class extends Error {}, Nc = class {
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
		let { default: e } = await import("./FilePicker-qWi4RBGN-f1LuMGpx.chunk.mjs"), t = await wc(e, {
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
		if (!Array.isArray(t) || t.length === 0) throw new Mc("FilePicker: No nodes selected");
		return t;
	}
	async pick() {
		let e = await this.pickNodes();
		return this.multiSelect ? e.map((e) => e.path) : e[0]?.path ?? "/";
	}
}, Pc = class {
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
			let r = [], i = t[0]?.displayname || Et(n);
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
				icon: jc,
				variant: e === 3 ? "primary" : "secondary"
			}), (e === 4 || e === 2) && r.push({
				callback: () => {},
				label: i ? ze("Move to {target}", { target: i }) : ze("Move"),
				icon: Ac,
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
		return new Nc(this.title, this.multiSelect, this.mimeTypeFilter, this.directoriesAllowed, this.noMenu, this.buttons, this.path, this.filter, this.canPick, this.container, this.disabledNavigation);
	}
};
function Fc(e) {
	return new Pc(e);
}
// node_modules/vue-material-design-icons/InformationOutline.vue
var Ic = {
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
}, Lc = ["aria-hidden", "aria-label"], Rc = [
	"fill",
	"width",
	"height"
], zc = { key: 0 };
function Bc(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon information-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", zc, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z" }, null, -1)], 8, Rc))], 16, Lc);
}
var Vc = /*#__PURE__*/ Q(Ic, [["render", Bc]]), Hc = { class: "info-icon-wrapper" }, Uc = {
	class: "info-popup",
	tabindex: "0"
}, Wc = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "InfoIcon",
	setup(e) {
		return (e, t) => (X(), H("span", Hc, [L(U(lt), {
			popupRole: "tooltip",
			noFocusTrap: ""
		}, {
			trigger: N(() => [L(Vc, {
				class: "info-icon",
				size: 14,
				tabindex: "0"
			})]),
			default: N(() => [n("div", Uc, [Rt(e.$slots, "default", {}, void 0, !0)])]),
			_: 3
		})]));
	}
}), [["__scopeId", "data-v-6c57a620"]]), Gc = {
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
}, Kc = ["aria-hidden", "aria-label"], qc = [
	"fill",
	"width",
	"height"
], Jc = { key: 0 };
function Yc(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon plus-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Jc, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" }, null, -1)], 8, qc))], 16, Kc);
}
var Xc = /*#__PURE__*/ Q(Gc, [["render", Yc]]), Zc = {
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
}, Qc = ["aria-hidden", "aria-label"], $c = [
	"fill",
	"width",
	"height"
], el = { key: 0 };
function tl(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon download-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", el, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z" }, null, -1)], 8, $c))], 16, Qc);
}
var nl = /*#__PURE__*/ Q(Zc, [["render", tl]]), rl = {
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
}, il = ["aria-hidden", "aria-label"], al = [
	"fill",
	"width",
	"height"
], ol = { key: 0 };
function sl(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon content-copy-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", ol, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z" }, null, -1)], 8, al))], 16, il);
}
var cl = /*#__PURE__*/ Q(rl, [["render", sl]]), ll = {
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
}, ul = ["aria-hidden", "aria-label"], dl = [
	"fill",
	"width",
	"height"
], fl = { key: 0 };
function pl(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon pencil-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", fl, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z" }, null, -1)], 8, dl))], 16, ul);
}
var ml = /*#__PURE__*/ Q(ll, [["render", pl]]), hl = {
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
}, gl = ["aria-hidden", "aria-label"], _l = [
	"fill",
	"width",
	"height"
], vl = { key: 0 };
function yl(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon close-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", vl, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z" }, null, -1)], 8, _l))], 16, gl);
}
var bl = /*#__PURE__*/ Q(hl, [["render", yl]]), xl = {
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
}, Sl = ["aria-hidden", "aria-label"], Cl = [
	"fill",
	"width",
	"height"
], wl = { key: 0 };
function Tl(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon check-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", wl, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" }, null, -1)], 8, Cl))], 16, Sl);
}
var El = /*#__PURE__*/ Q(xl, [["render", Tl]]), Dl = {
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
}, Ol = ["aria-hidden", "aria-label"], kl = [
	"fill",
	"width",
	"height"
], Al = { key: 0 };
function jl(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon clock-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Al, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z" }, null, -1)], 8, kl))], 16, Ol);
}
var Ml = /*#__PURE__*/ Q(Dl, [["render", jl]]), Nl = {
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
}, Pl = ["aria-hidden", "aria-label"], Fl = [
	"fill",
	"width",
	"height"
], Il = { key: 0 };
function Ll(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon help-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Il, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z" }, null, -1)], 8, Fl))], 16, Pl);
}
var Rl = /*#__PURE__*/ Q(Nl, [["render", Ll]]), zl = {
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
}, Bl = ["aria-hidden", "aria-label"], Vl = [
	"fill",
	"width",
	"height"
], Hl = { key: 0 };
function Ul(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon alert-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Hl, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z" }, null, -1)], 8, Vl))], 16, Bl);
}
var Wl = /*#__PURE__*/ Q(zl, [["render", Ul]]), Gl = {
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
}, Kl = ["aria-hidden", "aria-label"], ql = [
	"fill",
	"width",
	"height"
], Jl = { key: 0 };
function Yl(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon checkbox-blank-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Jl, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,5V19H5V5H19Z" }, null, -1)], 8, ql))], 16, Kl);
}
var Xl = /*#__PURE__*/ Q(Gl, [["render", Yl]]), Zl = {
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
}, Ql = ["aria-hidden", "aria-label"], $l = [
	"fill",
	"width",
	"height"
], eu = { key: 0 };
function tu(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon checkbox-marked-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", eu, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M10,17L5,12L6.41,10.58L10,14.17L17.59,6.58L19,8M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, $l))], 16, Ql);
}
var nu = /*#__PURE__*/ Q(Zl, [["render", tu]]), ru = {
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
}, iu = ["aria-hidden", "aria-label"], au = [
	"fill",
	"width",
	"height"
], ou = { key: 0 };
function su(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon check-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", ou, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" }, null, -1)], 8, au))], 16, iu);
}
var cu = /*#__PURE__*/ Q(ru, [["render", su]]), lu = {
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
}, uu = ["aria-hidden", "aria-label"], du = [
	"fill",
	"width",
	"height"
], fu = { key: 0 };
function pu(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon close-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", fu, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" }, null, -1)], 8, du))], 16, uu);
}
var mu = /*#__PURE__*/ Q(lu, [["render", pu]]), hu = () => Gs("/invoices"), gu = (e) => Gs(`/invoices/${e}`), _u = (e) => Ks("/invoices", { data: e }), vu = (e, t) => qs(`/invoices/${e}`, { data: t }), yu = (e) => Ys(`/invoices/${e}`), bu = (e) => Ks(`/invoices/${e}/commit`, {}), xu = (e) => Ks(`/invoices/${e}/cancel`, {}), Su = (e) => Ks(`/invoices/${e}/duplicate`, {}), Cu = (e, t) => Ks(`/invoices/${e}/pay`, t ? { date: t } : {}), wu = (e) => Ks(`/invoices/${e}/unpay`, {}), Tu = (e) => Us(`/invoices/${e}/pdf`), Eu = (e) => Us(`/invoices/${e}/preview`) + "?t=" + Date.now(), Du = (e) => {
	let t = document.createElement("a");
	t.href = Tu(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, Ou = (e, t) => Ks(`/invoices/${e}/send`, t), ku = (e) => Ks(`/invoices/${e}/datev`, {}), Au = wn("invoice", () => {
	let e = T([]), t = T(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await hu();
		} finally {
			t.value = !1;
		}
	}
	let r = (e) => gu(e);
	async function i(e) {
		let t = await _u(e);
		return await n(), t;
	}
	async function a(e, t) {
		let r = await vu(e, t);
		return await n(), r;
	}
	async function o(t) {
		await yu(t), e.value = e.value.filter((e) => e.id !== t);
	}
	async function s(e) {
		let t = await bu(e);
		return await n(), t;
	}
	async function c(e) {
		let t = await xu(e);
		return await n(), t;
	}
	async function l(e) {
		let t = await Su(e);
		return await n(), t;
	}
	async function u(e, t) {
		let r = await Cu(e, t);
		return await n(), r;
	}
	async function d(e) {
		let t = await wu(e);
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
}), ju = [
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
], Mu = {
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
}, Nu = [
	1900,
	700,
	0
], Pu = "Gem. § 19 UStG enthält der Rechnungsbetrag keine Umsatzsteuer.", Fu = {
	invoice: "Rechnung",
	quote: "Angebot"
}, Iu = {
	opening: "Anrede & Einleitung",
	closing: "Schlusstext"
}, Lu = {
	draft: "Entwurf",
	committed: "Festgeschrieben",
	cancelled: "Storniert"
}, Ru = {
	invoice: "Rechnung",
	cancellation: "Storno",
	quote: "Angebot"
}, zu = {
	draft: "Entwurf",
	open: "Offen",
	expired: "Abgelaufen",
	accepted: "Angenommen",
	rejected: "Abgelehnt",
	converted: "Übernommen",
	superseded: "Revidiert"
}, Bu = [
	"customerNumber",
	"contactPerson",
	"orderNumber",
	"referenceNumber",
	"buyerReference",
	"contractNumber",
	"projectReference",
	"supplierNumber"
], Vu = (e) => Ks("/smtp/test", e), Hu = () => Gs("/settings"), Uu = (e) => Js("/settings", { data: e }), Wu = (e) => Js("/settings/logo", { path: e }), Gu = () => Ys("/settings/logo"), Ku = (e) => `${Us("/settings/logo")}?v=${e}`, qu = (e) => Js("/settings/archive-folder", { path: e }), Ju = () => Ys("/settings/archive-folder"), Yu = wn("settings", () => {
	let e = T(null), t = T(!1), n = T(!1), r = M(() => {
		let t = e.value?.taxRates;
		return Array.isArray(t) && t.length > 0 ? t : Nu.map((e) => ({
			rateBp: e,
			label: null
		}));
	});
	async function i() {
		t.value = !0;
		try {
			e.value = await Hu();
		} finally {
			t.value = !1;
		}
	}
	async function a(t) {
		n.value = !0;
		try {
			return e.value = await Uu(t), e.value;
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
function Xu(e) {
	return e.includes(".") ? /^\d{1,3}(\.\d{3})+$/.test(e) : /^\d*$/.test(e);
}
function Zu(e, t, n) {
	if (e == null) return null;
	let r = String(e).replace(/[\s  ]+/g, "");
	if (r === "") return null;
	let i = !1;
	if (r.startsWith("-") ? (i = !0, r = r.slice(1)) : r.startsWith("+") && (r = r.slice(1)), r === "" || !/^[0-9.,]+$/.test(r)) return null;
	let a = r.indexOf(","), o, s;
	if (a >= 0) {
		if (r.includes(",", a + 1) || (o = r.slice(0, a), s = r.slice(a + 1), s.includes("."))) return null;
	} else o = r, s = "";
	if (!Xu(o) || (o = o.split(".").join(""), o === "" && s === "") || (o === "" && (o = "0"), !/^\d+$/.test(o)) || s !== "" && !/^\d+$/.test(s) || s.length > t || (o = o.replace(/^0+/, ""), o === "" && (o = "0"), o.length > n)) return null;
	s = s.replace(/0+$/, "");
	let c = o + (s === "" ? "" : "." + s);
	return i && c !== "0" ? "-" + c : c;
}
function Qu(e) {
	return e == null || String(e).trim() === "" ? "1" : Zu(e, 3, 9);
}
function $u(e) {
	return e == null || String(e).trim() === "" ? "0" : Zu(e, 4, 9);
}
function ed(e) {
	if (e === null) return "";
	let [t, n] = e.split("."), r = t.startsWith("-") ? "-" : "";
	return r + (r ? t.slice(1) : t).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (n ? "," + n : "");
}
function td(e) {
	if (e == null) return "";
	let t = String(e).trim();
	if (t === "") return "";
	if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(t)) return t;
	let n = t.startsWith("-");
	(n || t.startsWith("+")) && (t = t.slice(1));
	let [r, i = ""] = t.split("."), a = r.replace(/^0+/, "") || "0", o = i.replace(/0+$/, "");
	return ed((n && (a !== "0" || o !== "") ? "-" : "") + a + (o === "" ? "" : "." + o));
}
// src/utils/money.ts
function nd(e) {
	return e == null ? "" : ed((e / 1e4).toFixed(4).replace(/(\.\d\d)(\d*?)0+$/, "$1$2"));
}
function rd(e) {
	let t = $u(e);
	return t === null ? 0 : Math.round(Number.parseFloat(t) * 1e4);
}
function id(e) {
	let t = (e ?? 0) / 1e4;
	return new Intl.NumberFormat(void 0, {
		style: "currency",
		currency: "EUR",
		minimumFractionDigits: 2,
		maximumFractionDigits: 4
	}).format(t);
}
function ad(e) {
	let t = (e ?? 0) / 100;
	return new Intl.NumberFormat(void 0, {
		style: "currency",
		currency: "EUR"
	}).format(t);
}
function od(e) {
	let t = e / 100;
	return `${Number.isInteger(t) ? t : t.toFixed(1).replace(".", ",")} %`;
}
function sd(e) {
	let t = e.trim().replace(",", ".");
	return t === "" || !/^\d{1,2}(\.\d)?$/.test(t) ? null : Math.round(Number(t) * 100);
}
function cd(e) {
	let t = e / 100;
	return Number.isInteger(t) ? String(t) : t.toFixed(1).replace(".", ",");
}
// src/views/InvoicesView.vue?vue&type=script&setup=true&lang.ts
var ld = { class: "rw-view" }, ud = { class: "rw-view__head" }, dd = { key: 2 }, fd = { class: "rw-filterbar" }, pd = ["onClick"], md = { class: "rw-chip__n" }, hd = {
	key: 0,
	class: "rw-chip rw-chip--sum"
}, gd = { class: "rw-table-wrap" }, _d = { class: "rw-table" }, vd = { class: "rw-th-info" }, yd = { class: "rw-info-popup" }, bd = { class: "rw-info-popup__hint" }, xd = { class: "rw-info-popup__group" }, Sd = { class: "rw-legend__label" }, Cd = { class: "rw-legend__item" }, wd = { class: "rw-legend__item" }, Td = { class: "rw-legend__item" }, Ed = {
	key: 0,
	class: "rw-info-popup__group"
}, Dd = { class: "rw-legend__label" }, Od = { class: "rw-legend__item" }, kd = { class: "rw-legend__item" }, Ad = { class: "rw-legend__item" }, jd = { class: "rw-legend__item" }, Md = { class: "rw-legend__item" }, Nd = { class: "num" }, Pd = { class: "rw-col-paid" }, Fd = ["onClick"], Id = { class: "rw-status-cell" }, Ld = { class: "rw-nowrap" }, Rd = {
	key: 0,
	class: "rw-pill"
}, zd = { class: "num" }, Bd = ["aria-label", "onKeyup"], Vd = ["title", "onClick"], Hd = { class: "rw-col-paid" }, Ud = [
	"aria-label",
	"title",
	"onClick"
], Wd = { class: "rw-col-actions" }, Gd = { class: "rw-actions" }, Kd = 864e5, qd = /* @__PURE__ */ W({
	__name: "InvoicesView",
	setup(e) {
		let t = Kr(), r = Au(), i = Yu(), a = T(""), o = M(() => !!i.settings?.imapHost), s = M(() => r.invoices.some((e) => !!e.datevStatus)), c = M(() => o.value || s.value), l = [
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
		], d = T("all"), f = (e) => e.paymentStatus === "unpaid" || e.paymentStatus === "overdue", m = M(() => {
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
			return n.setHours(0, 0, 0, 0), Math.round((t.getTime() - n.getTime()) / Kd);
		}
		function b(e) {
			return e ? v(e).toLocaleDateString(void 0, {
				day: "numeric",
				month: "numeric"
			}) : "";
		}
		let ee = (e) => e.paymentStatus === "overdue" ? "rw-amt-overdue" : e.paymentStatus === "paid" ? "rw-amt-paid" : "";
		function x(e) {
			if (e.paymentStatus === "paid") return e.paidAt ? k("rechnungswerk", "bezahlt am {date}", { date: b(e.paidAt) }) : k("rechnungswerk", "bezahlt");
			if (!e.dueDate) return "";
			let t = y(e.dueDate);
			if (e.paymentStatus === "overdue") {
				let e = -t;
				return e === 1 ? k("rechnungswerk", "1 Tag überfällig") : k("rechnungswerk", "{days} Tage überfällig", { days: String(e) });
			}
			return e.paymentStatus === "unpaid" ? t <= 0 ? k("rechnungswerk", "fällig heute") : t === 1 ? k("rechnungswerk", "fällig morgen ({date})", { date: b(e.dueDate) }) : k("rechnungswerk", "fällig in {days} Tagen ({date})", {
				days: String(t),
				date: b(e.dueDate)
			}) : "";
		}
		let S = (e) => e.paymentStatus === "paid" ? k("rechnungswerk", "Als unbezahlt markieren") : k("rechnungswerk", "Als bezahlt markieren");
		function te(e) {
			return e.paymentStatus === "paid" ? e.paidAt ? k("rechnungswerk", "Bezahlt am {date} – klicken, um die Zahlung zurückzunehmen", { date: b(e.paidAt) }) : k("rechnungswerk", "Bezahlt – klicken, um die Zahlung zurückzunehmen") : k("rechnungswerk", "Als bezahlt markieren");
		}
		async function ne(e) {
			a.value = "";
			try {
				e.paymentStatus === "paid" ? await r.markUnpaid(e.id) : await r.markPaid(e.id);
			} catch (e) {
				a.value = e.message ?? k("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden");
			}
		}
		let re = T(null), ie = T("");
		function C(e) {
			let t = e ? v(e) : /* @__PURE__ */ new Date(), n = String(t.getMonth() + 1).padStart(2, "0"), r = String(t.getDate()).padStart(2, "0");
			return `${t.getFullYear()}-${n}-${r}`;
		}
		function w(e) {
			a.value = "", ie.value = C(e.paidAt), re.value = e.id;
		}
		function D() {
			re.value = null;
		}
		async function ae(e) {
			if (!ie.value) D();
			else {
				a.value = "";
				try {
					await r.markPaid(e.id, ie.value), re.value = null;
				} catch (e) {
					a.value = e.message ?? k("rechnungswerk", "Zahldatum konnte nicht geändert werden");
				}
			}
		}
		let oe = {
			draft: ml,
			committed: es,
			cancelled: bl
		}, se = {
			pending: Ml,
			confirmed: El,
			unknown: Rl,
			failed: bl,
			send_failed: Wl,
			sending: Rl
		}, ce = (e) => oe[e] ?? qa, le = (e) => e ? se[e] ?? null : null, A = {
			pending: k("rechnungswerk", "An DATEV gesendet – Bestätigung ausstehend"),
			confirmed: k("rechnungswerk", "Von DATEV bestätigt (Beleg angenommen)"),
			unknown: k("rechnungswerk", "DATEV-Antwort prüfen"),
			failed: k("rechnungswerk", "Von DATEV abgelehnt"),
			send_failed: k("rechnungswerk", "Nicht an DATEV gesendet, im Editor nachsenden"),
			sending: k("rechnungswerk", "DATEV-Versand unklar, nach 20 Minuten im Editor erneut senden")
		}, ue = (e) => A[e] ?? "", de = (e) => k("rechnungswerk", Lu[e] ?? e), fe = (e) => k("rechnungswerk", Ru[e] ?? e), pe = (e) => e.relatedNumber ? k("rechnungswerk", "{type} zu Rechnung {number}", {
			type: fe(e.invoiceType),
			number: e.relatedNumber
		}) : fe(e.invoiceType);
		function me(e) {
			return e ? new Date(e).toLocaleDateString() : "—";
		}
		Ht(() => {
			r.fetchAll().catch((e) => {
				a.value = e.message ?? k("rechnungswerk", "Laden fehlgeschlagen");
			}), i.fetch().catch(() => {});
		});
		function he() {
			t.push({ name: "invoice-new" });
		}
		function j(e) {
			t.push({
				name: "invoice-detail",
				params: { id: String(e) }
			});
		}
		function ge(e) {
			Du(e);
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
			return X(), H("div", ld, [
				n("div", ud, [n("h2", null, G(U(k)("rechnungswerk", "Rechnungen")), 1), L(U(B), {
					variant: "primary",
					onClick: he
				}, {
					icon: N(() => [L(Xc, { size: 20 })]),
					default: N(() => [V(" " + G(U(k)("rechnungswerk", "Neue Rechnung")), 1)]),
					_: 1
				})]),
				a.value ? (X(), R(U($), {
					key: 0,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : Y("", !0),
				!U(r).loading && U(r).invoices.length === 0 ? (X(), R(U(_e), {
					key: 1,
					name: U(k)("rechnungswerk", "Noch keine Rechnungen"),
					description: U(k)("rechnungswerk", "Lege deine erste Rechnung an.")
				}, {
					icon: N(() => [L(qa, { size: 20 })]),
					_: 1
				}, 8, ["name", "description"])) : U(r).invoices.length > 0 ? (X(), H("div", dd, [n("div", fd, [(X(), H(F, null, u(l, (e) => n("button", {
					key: e.key,
					class: J(["rw-chip", {
						"rw-chip--active": d.value === e.key,
						"rw-chip--overdue": e.key === "overdue"
					}]),
					onClick: (t) => d.value = e.key
				}, [V(G(U(k)("rechnungswerk", e.label)) + " ", 1), n("span", md, G(m.value[e.key]), 1)], 10, pd)), 64)), h.value > 0 ? (X(), H("span", hd, [V(G(U(k)("rechnungswerk", "Offen gesamt:")) + " ", 1), n("strong", null, G(U(ad)(h.value)), 1)])) : Y("", !0)]), n("div", gd, [n("table", _d, [n("thead", null, [n("tr", null, [
					n("th", null, [n("span", vd, [V(G(U(k)("rechnungswerk", "Status")) + " ", 1), L(Wc, null, {
						default: N(() => [n("div", yd, [
							n("p", bd, G(U(k)("rechnungswerk", "Pro Zeile: links der Rechnungsstatus, rechts (falls vorhanden) der DATEV-Status.")), 1),
							n("div", xd, [
								n("span", Sd, G(U(k)("rechnungswerk", "Rechnung")), 1),
								n("span", Cd, [L(es, {
									size: 16,
									class: "rw-sicon rw-sicon--committed"
								}), V(" " + G(U(k)("rechnungswerk", "Festgeschrieben")), 1)]),
								n("span", wd, [L(ml, {
									size: 16,
									class: "rw-sicon rw-sicon--draft"
								}), V(" " + G(U(k)("rechnungswerk", "Entwurf")), 1)]),
								n("span", Td, [L(bl, {
									size: 16,
									class: "rw-sicon rw-sicon--cancelled"
								}), V(" " + G(U(k)("rechnungswerk", "Storniert")), 1)])
							]),
							c.value ? (X(), H("div", Ed, [
								n("span", Dd, G(U(k)("rechnungswerk", "DATEV-Übergabe")), 1),
								n("span", Od, [L(El, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-confirmed"
								}), V(" " + G(U(k)("rechnungswerk", "bestätigt")), 1)]),
								n("span", kd, [L(Ml, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-pending"
								}), V(" " + G(U(k)("rechnungswerk", "gesendet")), 1)]),
								n("span", Ad, [L(Rl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-unknown"
								}), V(" " + G(U(k)("rechnungswerk", "Antwort prüfen")), 1)]),
								n("span", jd, [L(Wl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-send_failed"
								}), V(" " + G(U(k)("rechnungswerk", "nicht gesendet")), 1)]),
								n("span", Md, [L(Rl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-sending"
								}), V(" " + G(U(k)("rechnungswerk", "Versand unklar")), 1)])
							])) : Y("", !0)
						])]),
						_: 1
					})])]),
					n("th", null, G(U(k)("rechnungswerk", "Nummer")), 1),
					n("th", null, G(U(k)("rechnungswerk", "Empfänger")), 1),
					n("th", null, G(U(k)("rechnungswerk", "Datum")), 1),
					n("th", Nd, G(U(k)("rechnungswerk", "Brutto")), 1),
					n("th", Pd, G(U(k)("rechnungswerk", "Bezahlt")), 1),
					t[2] ||= n("th", { class: "rw-col-actions" }, null, -1)
				])]), n("tbody", null, [(X(!0), H(F, null, u(_.value, (e) => (X(), H("tr", {
					key: e.id,
					class: J(["rw-row-clickable", { "rw-row--overdue": e.paymentStatus === "overdue" }]),
					onClick: (t) => j(e.id)
				}, [
					n("td", null, [n("span", Id, [(X(), R(p(ce(e.status)), {
						size: 20,
						class: J(["rw-sicon", `rw-sicon--${e.status}`]),
						title: de(e.status)
					}, null, 8, ["class", "title"])), c.value && e.datevStatus && le(e.datevStatus) ? (X(), R(p(le(e.datevStatus)), {
						key: 0,
						size: 18,
						class: J(["rw-sicon", `rw-sicon--datev-${e.datevStatus}`]),
						title: ue(e.datevStatus)
					}, null, 8, ["class", "title"])) : Y("", !0)])]),
					n("td", Ld, [V(G(e.number ?? U(k)("rechnungswerk", "(Entwurf)")) + " ", 1), e.invoiceType === "invoice" ? Y("", !0) : Z((X(), H("span", Rd, [V(G(fe(e.invoiceType)), 1)])), [[i, pe(e)]])]),
					n("td", null, G(e.recipientName ?? "—"), 1),
					n("td", null, G(me(e.issueDate ?? e.createdAt)), 1),
					n("td", zd, [n("span", { class: J(ee(e)) }, G(U(ad)(e.totalCents)), 3), re.value === e.id ? (X(), H("div", {
						key: 0,
						class: "rw-paid-edit",
						onClick: t[1] ||= Fe(() => {}, ["stop"])
					}, [
						Z(n("input", {
							"onUpdate:modelValue": t[0] ||= (e) => ie.value = e,
							type: "date",
							class: "rw-input rw-paid-input",
							"aria-label": U(k)("rechnungswerk", "Zahldatum"),
							onKeyup: [E((t) => ae(e), ["enter"]), E(D, ["esc"])]
						}, null, 40, Bd), [[O, ie.value]]),
						L(U(B), {
							variant: "primary",
							"aria-label": U(k)("rechnungswerk", "Zahldatum speichern"),
							title: U(k)("rechnungswerk", "Zahldatum speichern"),
							onClick: Fe((t) => ae(e), ["stop"])
						}, {
							icon: N(() => [L(cu, { size: 18 })]),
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
							icon: N(() => [L(mu, { size: 18 })]),
							_: 1
						}, 8, ["aria-label", "title"])
					])) : e.paymentStatus === "paid" ? (X(), H("button", {
						key: 1,
						type: "button",
						class: "rw-subline rw-subline--editable",
						title: U(k)("rechnungswerk", "Zahldatum ändern"),
						onClick: Fe((t) => w(e), ["stop"])
					}, G(x(e)), 9, Vd)) : x(e) ? (X(), H("div", {
						key: 2,
						class: J(["rw-subline", { "rw-subline--overdue": e.paymentStatus === "overdue" }])
					}, G(x(e)), 3)) : Y("", !0)]),
					n("td", Hd, [e.paymentStatus ? (X(), H("button", {
						key: 0,
						class: J(["rw-paybox", e.paymentStatus === "paid" ? "rw-paybox--paid" : "rw-paybox--open"]),
						"aria-label": S(e),
						title: te(e),
						onClick: Fe((t) => ne(e), ["stop"])
					}, [(X(), R(p(e.paymentStatus === "paid" ? nu : Xl), { size: 22 }))], 10, Ud)) : Y("", !0)]),
					n("td", Wd, [n("div", Gd, [e.invoiceType === "cancellation" ? Y("", !0) : (X(), R(U(B), {
						key: 0,
						variant: "tertiary",
						"aria-label": U(k)("rechnungswerk", "Duplizieren"),
						title: U(k)("rechnungswerk", "Als Vorlage für neue Rechnung duplizieren"),
						onClick: Fe((t) => ve(e.id), ["stop"])
					}, {
						icon: N(() => [L(cl, { size: 20 })]),
						_: 1
					}, 8, [
						"aria-label",
						"title",
						"onClick"
					])), e.status === "draft" ? Y("", !0) : (X(), R(U(B), {
						key: 1,
						variant: "tertiary",
						"aria-label": U(k)("rechnungswerk", "PDF herunterladen"),
						title: U(k)("rechnungswerk", "PDF herunterladen"),
						onClick: Fe((t) => ge(e.id), ["stop"])
					}, {
						icon: N(() => [L(nl, { size: 20 })]),
						_: 1
					}, 8, [
						"aria-label",
						"title",
						"onClick"
					]))])])
				], 10, Fd))), 128))])])])])) : Y("", !0)
			]);
		};
	}
}), Jd = {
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
}, Yd = ["aria-hidden", "aria-label"], Xd = [
	"fill",
	"width",
	"height"
], Zd = { key: 0 };
function Qd(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon delete-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Zd, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" }, null, -1)], 8, Xd))], 16, Yd);
}
var $d = /*#__PURE__*/ Q(Jd, [["render", Qd]]), ef = {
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
}, tf = ["aria-hidden", "aria-label"], nf = [
	"fill",
	"width",
	"height"
], rf = { key: 0 };
function af(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon send-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", rf, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M2,21L23,12L2,3V10L17,12L2,14V21Z" }, null, -1)], 8, nf))], 16, tf);
}
var of = /*#__PURE__*/ Q(ef, [["render", af]]), sf = {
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
}, cf = ["aria-hidden", "aria-label"], lf = [
	"fill",
	"width",
	"height"
], uf = { key: 0 };
function df(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon upload-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", uf, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M9,16V10H5L12,3L19,10H15V16H9M5,20V18H19V20H5Z" }, null, -1)], 8, lf))], 16, cf);
}
var ff = /*#__PURE__*/ Q(sf, [["render", df]]), pf = {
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
}, mf = ["aria-hidden", "aria-label"], hf = [
	"fill",
	"width",
	"height"
], gf = { key: 0 };
function _f(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon eye-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", gf, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z" }, null, -1)], 8, hf))], 16, mf);
}
var vf = /*#__PURE__*/ Q(pf, [["render", _f]]), yf = {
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
}, bf = ["aria-hidden", "aria-label"], xf = [
	"fill",
	"width",
	"height"
], Sf = { key: 0 };
function Cf(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-move-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Sf, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 20.41 4.12 20.8 4.34 21.12C4.41 21.23 4.5 21.33 4.59 21.41C4.95 21.78 5.45 22 6 22H13.53C13 21.42 12.61 20.75 12.35 20H6V4H13V9H18V12C18.7 12 19.37 12.12 20 12.34V8L14 2M18 23L23 18.5L20 15.8L18 14V17H14V20H18V23Z" }, null, -1)], 8, xf))], 16, bf);
}
var wf = /*#__PURE__*/ Q(yf, [["render", Cf]]), Tf = {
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
}, Ef = ["aria-hidden", "aria-label"], Df = [
	"fill",
	"width",
	"height"
], Of = { key: 0 };
function kf(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-edit-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Of, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M10 20H6V4H13V9H18V12.1L20 10.1V8L14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H10V20M20.2 13C20.3 13 20.5 13.1 20.6 13.2L21.9 14.5C22.1 14.7 22.1 15.1 21.9 15.3L20.9 16.3L18.8 14.2L19.8 13.2C19.9 13.1 20 13 20.2 13M20.2 16.9L14.1 23H12V20.9L18.1 14.8L20.2 16.9Z" }, null, -1)], 8, Df))], 16, Ef);
}
var Af = /*#__PURE__*/ Q(Tf, [["render", kf]]), jf = (e) => Gs(`/contacts/search?q=${encodeURIComponent(e)}`), Mf = () => Gs("/me"), Nf = { class: "contact-picker" }, Pf = ["value", "placeholder"], Ff = {
	key: 0,
	class: "contact-picker__list"
}, If = ["onMousedown"], Lf = {
	key: 0,
	class: "muted"
}, Rf = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "ContactPicker",
	props: { modelValue: {} },
	emits: ["update:modelValue", "select"],
	setup(e, { emit: t }) {
		let r = t, i = T([]), a = T(!1), o = null;
		function s(e) {
			r("update:modelValue", e), o && clearTimeout(o), e.trim().length < 2 ? (i.value = [], a.value = !1) : o = setTimeout(async () => {
				try {
					i.value = await jf(e.trim()), a.value = i.value.length > 0;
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
		}), (t, r) => (X(), H("div", Nf, [n("input", {
			value: e.modelValue,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: U(k)("rechnungswerk", "Name eingeben oder Kontakt wählen\xA0…"),
			onInput: r[0] ||= (e) => s(e.target.value),
			onFocus: r[1] ||= (e) => a.value = i.value.length > 0,
			onBlur: l
		}, null, 40, Pf), a.value && i.value.length > 0 ? (X(), H("ul", Ff, [(X(!0), H(F, null, u(i.value, (e, t) => (X(), H("li", {
			key: t,
			class: "contact-picker__item",
			onMousedown: Fe((t) => c(e), ["prevent"])
		}, [n("strong", null, G(e.name), 1), e.email ? (X(), H("span", Lf, G(e.email), 1)) : Y("", !0)], 40, If))), 128))])) : Y("", !0)]));
	}
}), [["__scopeId", "data-v-23f7f625"]]), zf = null, Bf = () => (zf === null && (zf = Gs("/countries").catch((e) => {
	throw zf = null, e;
})), zf), Vf = ["disabled", "title"], Hf = ["value"], Uf = ["value"], Wf = /* @__PURE__ */ W({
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
		let t = ce(e, "modelValue"), n = T([]), r = M(() => {
			let e = n.value.find((e) => e.code === t.value);
			return e ? `${e.label} (${e.code})` : t.value ?? "";
		}), i = M(() => {
			let e = t.value ?? "";
			return e === "" || n.value.length === 0 ? e : n.value.some((t) => t.code === e) ? "" : e;
		});
		return Ht(async () => {
			try {
				n.value = await Bf();
			} catch {
				n.value = [];
			}
		}), (a, o) => Z((X(), H("select", {
			"onUpdate:modelValue": o[0] ||= (e) => t.value = e,
			class: J(e.selectClass),
			disabled: e.disabled,
			title: r.value
		}, [i.value === "" ? Y("", !0) : (X(), H("option", {
			key: 0,
			value: i.value
		}, G(i.value), 9, Hf)), (X(!0), H(F, null, u(n.value, (e) => (X(), H("option", {
			key: e.code,
			value: e.code
		}, G(e.label) + " (" + G(e.code) + ")", 9, Uf))), 128))], 10, Vf)), [[S, t.value]]);
	}
}), Gf = () => Gs("/customers"), Kf = (e) => Ks("/customers", { data: e }), qf = (e, t) => qs(`/customers/${e}`, { data: t }), Jf = (e) => Ys(`/customers/${e}`), Yf = wn("customer", () => {
	let e = T([]), t = T(!1);
	function n() {
		e.value.sort((e, t) => e.name.localeCompare(t.name));
	}
	async function r() {
		t.value = !0;
		try {
			e.value = await Gf();
		} finally {
			t.value = !1;
		}
	}
	async function i(t) {
		let r = await Kf(t);
		return e.value.push(r), n(), r;
	}
	async function a(t, r) {
		let i = await qf(t, r), a = e.value.findIndex((e) => e.id === t);
		return a >= 0 && (e.value[a] = i), n(), i;
	}
	async function o(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await Jf(t);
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
}), Xf = { class: "customer-picker" }, Zf = ["value", "placeholder"], Qf = {
	key: 0,
	class: "customer-picker__list"
}, $f = ["onMousedown"], ep = { class: "muted" }, tp = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "CustomerPicker",
	emits: ["select"],
	setup(e, { emit: t }) {
		let r = t, i = Yf(), a = T(""), o = T([]), s = T(!1);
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
		return (e, t) => (X(), H("div", Xf, [n("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: U(k)("rechnungswerk", "Kunde suchen oder anlegen\xA0…"),
			onInput: t[0] ||= (e) => c(e.target.value),
			onFocus: t[1] ||= (e) => s.value = o.value.length > 0,
			onBlur: d
		}, null, 40, Zf), s.value && o.value.length > 0 ? (X(), H("ul", Qf, [(X(!0), H(F, null, u(o.value, (e) => (X(), H("li", {
			key: e.id,
			class: "customer-picker__item",
			onMousedown: Fe((t) => l(e), ["prevent"])
		}, [n("strong", null, G(e.name), 1), n("span", ep, G([
			e.customerNumber,
			[e.postalCode, e.city].filter(Boolean).join(" "),
			e.vatId
		].filter(Boolean).join(" · ")), 1)], 40, $f))), 128))])) : Y("", !0)]));
	}
}), [["__scopeId", "data-v-4ad9c538"]]), np = { class: "product-picker" }, rp = ["value", "placeholder"], ip = {
	key: 0,
	class: "product-picker__panel"
}, ap = { class: "product-picker__head" }, op = { class: "product-picker__list" }, sp = ["onMousedown"], cp = { class: "muted" }, lp = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "ProductPicker",
	props: { products: {} },
	emits: ["select"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = T(""), o = T([]), s = T(!1), c = null, l = M(() => a.value.trim() === "" ? k("rechnungswerk", "Alle Produkte ({gesamt})", { gesamt: r.products.length }) : k("rechnungswerk", "{treffer} Treffer", { treffer: o.value.length }));
		function d(e) {
			return [`${nd(e.defaultPriceE4)} €`, e.defaultUnitLabel || k("rechnungswerk", Mu[e.defaultUnitCode])].filter(Boolean).join(" · ");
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
		return (e, t) => (X(), H("div", np, [n("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: U(k)("rechnungswerk", "Produkt wählen oder suchen\xA0…"),
			onInput: t[0] ||= (e) => p(e.target.value),
			onFocus: m,
			onClick: m,
			onBlur: g
		}, null, 40, rp), s.value && o.value.length > 0 ? (X(), H("div", ip, [n("div", ap, G(l.value), 1), n("ul", op, [(X(!0), H(F, null, u(o.value, (e) => (X(), H("li", {
			key: e.id,
			class: "product-picker__item",
			onMousedown: Fe((t) => h(e), ["prevent"])
		}, [n("strong", null, G(e.name), 1), n("span", cp, G(d(e)), 1)], 40, sp))), 128))])])) : Y("", !0)]));
	}
}), [["__scopeId", "data-v-6469714c"]]);
// src/types/editor.ts
function up(e = 1900) {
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
function dp(e, t) {
	return {
		productId: e.id,
		name: e.name,
		description: e.description ?? "",
		quantity: "1",
		unitCode: e.defaultUnitCode,
		unitLabel: e.defaultUnitLabel ?? "",
		priceInput: nd(e.defaultPriceE4),
		taxRateBp: t ? 0 : e.defaultTaxRateBp
	};
}
function fp(e) {
	return {
		productId: e.productId,
		name: e.name,
		description: e.description ?? "",
		quantity: td(e.quantity),
		unitCode: e.unitCode,
		unitLabel: e.unitLabel ?? "",
		priceInput: nd(e.unitPriceE4),
		taxRateBp: e.taxRateBp
	};
}
// src/utils/invoiceCalc.ts
function pp(e, t) {
	let n = Qu(e);
	if (n === null) return 0;
	let r = Math.round(Number(n) * 1e3);
	return Math.round(r * t / 1e5);
}
function mp(e, t = !1, n = 0) {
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
var hp = { class: "rw-table-wrap" }, gp = { class: "rw-table rw-table--positions" }, _p = {
	key: 0,
	class: "rw-col-actions"
}, vp = { class: "num" }, yp = { class: "num" }, bp = { class: "num" }, xp = { class: "rw-sum" }, Sp = { key: 0 }, Cp = { class: "rw-pos-main" }, wp = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], Tp = { class: "num" }, Ep = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], Dp = ["onUpdate:modelValue", "disabled"], Op = ["value"], kp = { class: "num" }, Ap = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], jp = { class: "num" }, Mp = ["onUpdate:modelValue", "disabled"], Np = ["value"], Pp = { class: "rw-sum" }, Fp = {
	key: 0,
	class: "num"
}, Ip = {
	key: 0,
	class: "rw-pos-desc"
}, Lp = ["colspan"], Rp = { class: "rw-sub-row" }, zp = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder",
	"title"
], Bp = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], Vp = { key: 0 }, Hp = ["colspan"], Up = {
	key: 1,
	class: "rw-toolbar"
}, Wp = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
		let t = ce(e, "items"), r = Yu(), i = e, a = M(() => t.value.some((e) => e.taxRateBp === 0)), o = (e) => pp(e.quantity, rd(e.priceInput));
		function s(e) {
			let t = Qu(e.quantity);
			t !== null && (e.quantity = ed(t));
		}
		function c(e) {
			$u(e.priceInput) !== null && (e.priceInput = nd(rd(e.priceInput)));
		}
		C(() => i.smallBusiness, (e) => {
			if (e) for (let e of t.value) e.taxRateBp = 0;
		}, { immediate: !0 });
		let l = Kr();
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
			p() === -1 && t.value.push(up(i.smallBusiness ? 0 : i.defaultTaxRateBp ?? 1900));
		}
		function h(e) {
			let n = dp(e, i.smallBusiness ?? !1), r = p();
			r === -1 ? t.value.push(n) : t.value.splice(r, 1, n);
		}
		function g(e) {
			t.value.splice(e, 1);
		}
		return (i, l) => (X(), H("div", null, [
			n("div", hp, [n("table", gp, [
				n("colgroup", null, [
					l[0] ||= n("col", null, null, -1),
					l[1] ||= n("col", { class: "rw-col-qty" }, null, -1),
					l[2] ||= n("col", { class: "rw-col-unit" }, null, -1),
					l[3] ||= n("col", { class: "rw-col-price" }, null, -1),
					l[4] ||= n("col", { class: "rw-col-tax" }, null, -1),
					l[5] ||= n("col", { class: "rw-col-sum" }, null, -1),
					e.readonly ? Y("", !0) : (X(), H("col", _p))
				]),
				n("thead", null, [n("tr", null, [
					n("th", null, G(U(k)("rechnungswerk", "Bezeichnung")), 1),
					n("th", vp, G(U(k)("rechnungswerk", "Menge")), 1),
					n("th", null, G(U(k)("rechnungswerk", "Einheit")), 1),
					n("th", yp, G(U(k)("rechnungswerk", "Einzelpreis (€)")), 1),
					n("th", bp, G(U(k)("rechnungswerk", "USt")), 1),
					n("th", xp, G(U(k)("rechnungswerk", "Summe netto")), 1),
					e.readonly ? Y("", !0) : (X(), H("th", Sp))
				])]),
				n("tbody", null, [(X(!0), H(F, null, u(t.value, (t, i) => (X(), H(F, { key: i }, [n("tr", Cp, [
					n("td", null, [Z(n("input", {
						"onUpdate:modelValue": (e) => t.name = e,
						class: "rw-input",
						type: "text",
						readonly: e.readonly,
						placeholder: U(k)("rechnungswerk", "Leistung")
					}, null, 8, wp), [[O, t.name]])]),
					n("td", Tp, [Z(n("input", {
						"onUpdate:modelValue": (e) => t.quantity = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => s(t)
					}, null, 40, Ep), [[O, t.quantity]])]),
					n("td", null, [Z(n("select", {
						"onUpdate:modelValue": (e) => t.unitCode = e,
						class: "rw-input",
						disabled: e.readonly
					}, [(X(!0), H(F, null, u(U(ju), (e) => (X(), H("option", {
						key: e,
						value: e
					}, G(U(k)("rechnungswerk", U(Mu)[e])), 9, Op))), 128))], 8, Dp), [[S, t.unitCode]])]),
					n("td", kp, [Z(n("input", {
						"onUpdate:modelValue": (e) => t.priceInput = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => c(t)
					}, null, 40, Ap), [[O, t.priceInput]])]),
					n("td", jp, [Z(n("select", {
						"onUpdate:modelValue": (e) => t.taxRateBp = e,
						class: "rw-input",
						disabled: e.readonly || e.smallBusiness
					}, [(X(!0), H(F, null, u(U(r).rateOptions(t.taxRateBp), (e) => (X(), H("option", {
						key: e.rateBp,
						value: e.rateBp
					}, G(e.rateBp === 0 ? U(k)("rechnungswerk", "0 % (Nullsteuersatz)") : U(od)(e.rateBp)), 9, Np))), 128))], 8, Mp), [[
						S,
						t.taxRateBp,
						void 0,
						{ number: !0 }
					]])]),
					n("td", Pp, G(U(ad)(o(t))), 1),
					e.readonly ? Y("", !0) : (X(), H("td", Fp, [L(U(B), {
						variant: "tertiary",
						"aria-label": U(k)("rechnungswerk", "Position entfernen"),
						onClick: (e) => g(i)
					}, {
						icon: N(() => [L($d, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])]))
				]), !e.readonly || t.description || t.unitLabel ? (X(), H("tr", Ip, [n("td", { colspan: e.readonly ? 6 : 7 }, [n("div", Rp, [!e.readonly || t.unitLabel ? Z((X(), H("input", {
					key: 0,
					"onUpdate:modelValue": (e) => t.unitLabel = e,
					class: "rw-input rw-input--sub rw-unit-label",
					type: "text",
					maxlength: "64",
					readonly: e.readonly,
					placeholder: U(k)("rechnungswerk", "eigene Einheit"),
					title: U(k)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF; in der E-Rechnung wird die Einheit generisch (Stück) abgebildet.")
				}, null, 8, zp)), [[O, t.unitLabel]]) : Y("", !0), !e.readonly || t.description ? Z((X(), H("input", {
					key: 1,
					"onUpdate:modelValue": (e) => t.description = e,
					class: "rw-input rw-input--sub rw-desc",
					type: "text",
					readonly: e.readonly,
					placeholder: U(k)("rechnungswerk", "Beschreibung (optional)")
				}, null, 8, Bp)), [[O, t.description]]) : Y("", !0)])], 8, Lp)])) : Y("", !0)], 64))), 128)), t.value.length === 0 ? (X(), H("tr", Vp, [n("td", {
					colspan: e.readonly ? 6 : 7,
					class: "rw-muted empty-row"
				}, G(U(k)("rechnungswerk", "Noch keine Positionen.")), 9, Hp)])) : Y("", !0)])
			])]),
			!e.readonly && !e.smallBusiness && !e.specialTaxCase && a.value ? (X(), R(U($), {
				key: 0,
				type: "info",
				text: U(k)("rechnungswerk", "0 % ist der Nullsteuersatz (z. B. Photovoltaik nach § 12 Abs. 3 UStG). Für steuerfreie Umsätze den Steuerfall „Steuerfrei im Inland“ wählen.")
			}, null, 8, ["text"])) : Y("", !0),
			e.readonly ? Y("", !0) : (X(), H("div", Up, [L(U(B), { onClick: m }, {
				icon: N(() => [L(Xc, { size: 20 })]),
				default: N(() => [V(" " + G(U(k)("rechnungswerk", "Position hinzufügen")), 1)]),
				_: 1
			}), e.products.length > 0 ? (X(), R(lp, {
				key: 0,
				products: e.products,
				onSelect: h
			}, null, 8, ["products"])) : (X(), R(U(B), {
				key: 1,
				variant: "tertiary",
				onClick: d
			}, {
				icon: N(() => [L(fo, { size: 20 })]),
				default: N(() => [V(" " + G(U(k)("rechnungswerk", "Noch keine Produkte angelegt")), 1)]),
				_: 1
			}))]))
		]));
	}
}), [["__scopeId", "data-v-7006ffdd"]]), Gp = { class: "confirm-dialog" }, Kp = { class: "confirm-dialog__message" }, qp = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
		return (t, r) => (X(), R(U(vt), {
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
			default: N(() => [n("div", Gp, [n("p", Kp, G(e.message), 1), Rt(t.$slots, "default", {}, void 0, !0)])]),
			_: 3
		}, 8, ["open", "name"]));
	}
}), [["__scopeId", "data-v-aa305e87"]]), Jp = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"aria-valuenow"
], Yp = ["height", "width"], Xp = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], Zp = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], Qp = {
	key: 1,
	class: "progress-bar-container"
}, $p = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"value"
], em = {
	key: 0,
	"aria-hidden": "true",
	class: "progress-bar__value"
}, tm = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-grid-baseline")), nm = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-clickable-area")), rm = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--clickable-area-small")), im = /* @__PURE__ */ xt(/* @__PURE__ */ W({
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
		let t = e, r = M(() => Math.max(0, Math.min(100, t.value)) / 100), i = M(() => typeof t.size == "number" ? Math.round(t.size) : t.type === "circular" ? t.size === "medium" ? nm : rm : t.size === "medium" ? 1.5 * tm : tm), a = M(() => `${i.value}px`), o = M(() => Math.max(tm, i.value / nm * tm)), s = M(() => i.value / 2), c = M(() => i.value / 2 - o.value), l = M(() => c.value * 2 * Math.PI);
		return (t, a) => e.type === "circular" ? (X(), H("span", {
			key: 0,
			class: J(["progress-bar progress-bar--circular", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			"aria-valuenow": e.value,
			role: "progressbar"
		}, [(X(), H("svg", {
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
		}, null, 8, Xp), n("circle", {
			stroke: "var(--color-background-darker)",
			fill: "transparent",
			"stroke-dasharray": `${(1 - r.value) * l.value} ${r.value * l.value}`,
			"stroke-dashoffset": (.25 - r.value) * l.value,
			"stroke-width": o.value,
			r: c.value,
			cx: s.value,
			cy: s.value
		}, null, 8, Zp)], 8, Yp))], 10, Jp)) : (X(), H("div", Qp, [n("progress", {
			class: J(["progress-bar progress-bar--linear vue", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			value: e.value,
			max: "100"
		}, null, 10, $p), e.showValue ? (X(), H("span", em, G(e.value) + "%", 1)) : Y("", !0)]));
	}
}), [["__scopeId", "data-v-461c5031"]]), am = {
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
}, om = ["aria-hidden", "aria-label"], sm = [
	"fill",
	"width",
	"height"
], cm = { key: 0 };
function lm(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon paperclip-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", cm, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M16.5,6V17.5A4,4 0 0,1 12.5,21.5A4,4 0 0,1 8.5,17.5V5A2.5,2.5 0 0,1 11,2.5A2.5,2.5 0 0,1 13.5,5V15.5A1,1 0 0,1 12.5,16.5A1,1 0 0,1 11.5,15.5V6H10V15.5A2.5,2.5 0 0,0 12.5,18A2.5,2.5 0 0,0 15,15.5V5A4,4 0 0,0 11,1A4,4 0 0,0 7,5V17.5A5.5,5.5 0 0,0 12.5,23A5.5,5.5 0 0,0 18,17.5V6H16.5Z" }, null, -1)], 8, sm))], 16, om);
}
var um = /*#__PURE__*/ Q(am, [["render", lm]]);
// src/api/attachments.ts
function dm(e, t) {
	return e === "quote" ? `/quotes/${t}/attachments` : `/invoices/${t}/attachments`;
}
var fm = (e, t) => Gs(dm(e, t)), pm = (e, t, n, r) => Xs(dm(e, t), n, r), mm = (e, t, n) => Ys(`${dm(e, t)}?name=${encodeURIComponent(n)}`), hm = [
	"B",
	"kB",
	"MB",
	"GB",
	"TB"
];
function gm(e) {
	if (!Number.isFinite(e) || e <= 0) return `0 ${hm[0]}`;
	let t = e, n = 0;
	for (; t >= 1024 && n < hm.length - 1;) t /= 1024, n++;
	return `${new Intl.NumberFormat(b(), { maximumFractionDigits: n === 0 ? 0 : 1 }).format(t)} ${hm[n]}`;
}
// src/stores/attachmentStore.ts
function _m(e, t) {
	return `${e}:${t}`;
}
function vm(e, t) {
	return e.name.localeCompare(t.name);
}
function ym(e) {
	let t = e?.message;
	return t !== void 0 && t !== "" ? t : k("rechnungswerk", "Der Vorgang ist fehlgeschlagen.");
}
var bm = wn("attachments", () => {
	let e = T({}), t = T(null), n = T({}), r = T({}), i = T({});
	function a(t, n) {
		return e.value[_m(t, n)] ?? [];
	}
	function o(e, t) {
		return r.value[_m(e, t)] ?? "";
	}
	function s(e, t) {
		return i.value[_m(e, t)] === !0;
	}
	function c(e, t) {
		return (n.value[_m(e, t)] ?? []).length > 0;
	}
	function l(e, t) {
		return n.value[_m(e, t)] ?? [];
	}
	async function u(n, a) {
		let o = _m(n, a);
		i.value[o] = !0;
		try {
			let i = await fm(n, a);
			e.value[o] = [...i.attachments].sort(vm), t.value = i.limits, delete r.value[o];
		} catch (e) {
			r.value[o] = ym(e);
		} finally {
			i.value[o] = !1;
		}
	}
	async function d(i, a, o) {
		let s = _m(i, a);
		for (let c of o) {
			let o = c.name.includes(".") ? c.name.split(".").pop().toLowerCase() : "";
			if (t.value !== null && !t.value.extensions.includes(o)) {
				r.value[s] = k("rechnungswerk", "Dieser Dateityp ist nicht erlaubt.");
				continue;
			}
			if (t.value !== null && c.size > t.value.maxFileSize) {
				r.value[s] = k("rechnungswerk", "Die Datei überschreitet die Grenze von {size}.", { size: gm(t.value.maxFileSize) });
				continue;
			}
			n.value[s] = [...n.value[s] ?? [], {
				fileName: c.name,
				progress: 0
			}];
			let l = n.value[s][n.value[s].length - 1];
			try {
				let t = await pm(i, a, c, (e) => {
					l.progress = e;
				});
				e.value[s] = [...e.value[s] ?? [], t].sort(vm), delete r.value[s];
			} catch (e) {
				let t = e;
				r.value[s] = t.status === 413 ? k("rechnungswerk", "Die Datei überschreitet die Grenze des Servers.") : ym(e);
			} finally {
				n.value[s] = n.value[s].filter((e) => e !== l);
			}
		}
	}
	async function f(t, n, i) {
		let a = _m(t, n);
		try {
			await mm(t, n, i), e.value[a] = (e.value[a] ?? []).filter((e) => e.name !== i), delete r.value[a];
		} catch (e) {
			r.value[a] = ym(e);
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
}), xm = { class: "attachments" }, Sm = {
	key: 1,
	class: "attachments__list"
}, Cm = { class: "attachments__name" }, wm = { class: "attachments__size" }, Tm = {
	key: 2,
	class: "attachments__hint"
}, Em = {
	key: 3,
	class: "attachments__pending"
}, Dm = { class: "attachments__name" }, Om = {
	key: 5,
	class: "attachments__limits"
}, km = ["accept"], Am = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "DocumentAttachments",
	props: {
		kind: {},
		documentId: {}
	},
	setup(e) {
		let t = e, r = bm(), i = T(null), a = M(() => r.attachmentsFor(t.kind, t.documentId)), o = M(() => r.pendingUploadsFor(t.kind, t.documentId)), s = M(() => r.errorsFor(t.kind, t.documentId)), c = M(() => r.isLoading(t.kind, t.documentId)), l = M(() => (r.limits?.extensions ?? []).map((e) => `.${e}`).join(","));
		C(() => t.documentId, () => {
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
		return (e, t) => (X(), H("div", xm, [
			c.value ? (X(), R(U(f), {
				key: 0,
				size: 22
			})) : a.value.length > 0 ? (X(), H("ul", Sm, [(X(!0), H(F, null, u(a.value, (e) => (X(), H("li", {
				key: e.name,
				class: "attachments__item"
			}, [
				n("span", Cm, G(e.name), 1),
				n("span", wm, G(U(gm)(e.size)), 1),
				L(U(B), {
					variant: "tertiary",
					"aria-label": U(k)("rechnungswerk", "Anhang {name} entfernen", { name: e.name }),
					onClick: (t) => m(e.name)
				}, {
					icon: N(() => [L($d, { size: 20 })]),
					_: 1
				}, 8, ["aria-label", "onClick"])
			]))), 128))])) : s.value ? Y("", !0) : (X(), H("p", Tm, G(U(k)("rechnungswerk", "Noch keine Anhänge. Sie werden bei jedem Kundenversand als zusätzliche Dateien mitgesendet.")), 1)),
			o.value.length > 0 ? (X(), H("div", Em, [(X(!0), H(F, null, u(o.value, (e) => (X(), H("div", {
				key: e.fileName,
				class: "attachments__pending-row"
			}, [n("span", Dm, G(e.fileName), 1), L(U(im), {
				value: e.progress,
				size: 8
			}, null, 8, ["value"])]))), 128))])) : Y("", !0),
			s.value ? (X(), R(U($), {
				key: 4,
				type: "error",
				text: s.value
			}, null, 8, ["text"])) : Y("", !0),
			U(r).limits === null ? Y("", !0) : (X(), H("p", Om, G(U(k)("rechnungswerk", "Je Beleg höchstens {count} Anhänge, zusammen {total}; pro Datei maximal {size}.", {
				count: U(r).limits.maxCount,
				total: U(gm)(U(r).limits.maxTotalSize),
				size: U(gm)(U(r).limits.maxFileSize)
			})), 1)),
			L(U(B), {
				variant: "secondary",
				onClick: d
			}, {
				icon: N(() => [L(um, { size: 20 })]),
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
			}, null, 40, km)
		]));
	}
}), [["__scopeId", "data-v-cc2ca6b6"]]), jm = {
	invoice: "Rechnung",
	quote: "Angebot",
	cancellation: "Stornorechnung"
}, Mm = {
	invoice: "Ihre Rechnung",
	quote: "Ihr Angebot",
	cancellation: "Ihre Stornorechnung"
};
function Nm(e, t) {
	let n = (t ?? "").trim();
	return n === "" ? Mm[e] : `${jm[e]} ${n}`;
}
function Pm(e) {
	return e ? "anbei erhalten Sie unser Angebot als PDF." : "anbei erhalten Sie Ihre Rechnung als E-Rechnung (ZUGFeRD-PDF).";
}
// src/components/SendInvoiceDialog.vue?vue&type=script&setup=true&lang.ts
var Fm = { class: "send-modal" }, Im = { class: "send-modal__hint" }, Lm = { class: "field" }, Rm = { class: "field" }, zm = { class: "field" }, Bm = {
	key: 0,
	class: "attachments-block"
}, Vm = { class: "attachments-block__label" }, Hm = { class: "actions" }, Um = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
		let r = e, i = bm(), a = M(() => r.kind === "quote"), o = M(() => a.value ? "quote" : "invoice"), s = M(() => r.invoice?.id ?? null), c = M(() => s.value === null ? 0 : i.attachmentsFor(o.value, s.value).length), l = M(() => s.value !== null && i.isUploading(o.value, s.value)), u = M(() => a.value ? k("rechnungswerk", "Angebot an Kunde senden") : k("rechnungswerk", "Rechnung an Kunde senden")), d = M(() => c.value === 1 ? a.value ? k("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu 1 weiterer Anhang.") : k("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu 1 weiterer Anhang.") : c.value > 1 ? a.value ? k("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : k("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : a.value ? k("rechnungswerk", "Das Angebot wird als PDF angehängt.") : k("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt.")), f = t, p = T(null), m = Ct({
			to: "",
			subject: "",
			body: ""
		}), h = M(() => /\S+@\S+\.\S+/.test(m.to.trim()) && m.subject.trim() !== "");
		C(() => r.open, (e) => {
			if (!e) return;
			let t = r.invoice;
			m.to = t?.recipientEmail ?? "", m.subject = Nm(t?.invoiceType ?? (a.value ? "quote" : "invoice"), t?.number), m.body = r.defaultBody, mt(() => p.value?.focus());
		}, { immediate: !0 });
		function g() {
			h.value && f("send", {
				to: m.to.trim(),
				subject: m.subject.trim(),
				body: m.body
			});
		}
		return (t, r) => e.open ? (X(), R(U(Vt), {
			key: 0,
			name: u.value,
			onKeydown: r[4] ||= E((e) => U(ec)(e, () => t.$emit("close")), ["esc"]),
			onClose: r[5] ||= (e) => t.$emit("close")
		}, {
			default: N(() => [n("div", Fm, [
				n("h2", null, G(u.value), 1),
				n("p", Im, G(d.value), 1),
				n("label", Lm, [n("span", null, G(U(k)("rechnungswerk", "Empfänger-E-Mail")) + " *", 1), Z(n("input", {
					ref_key: "toInput",
					ref: p,
					"onUpdate:modelValue": r[0] ||= (e) => m.to = e,
					class: "input",
					type: "email"
				}, null, 512), [[O, m.to]])]),
				n("label", Rm, [n("span", null, G(U(k)("rechnungswerk", "Betreff")) + " *", 1), Z(n("input", {
					"onUpdate:modelValue": r[1] ||= (e) => m.subject = e,
					class: "input",
					type: "text"
				}, null, 512), [[O, m.subject]])]),
				n("label", zm, [n("span", null, G(U(k)("rechnungswerk", "Nachricht")), 1), Z(n("textarea", {
					"onUpdate:modelValue": r[2] ||= (e) => m.body = e,
					class: "input",
					rows: "6"
				}, null, 512), [[O, m.body]])]),
				s.value === null ? Y("", !0) : (X(), H("div", Bm, [n("span", Vm, G(U(k)("rechnungswerk", "Anhänge für den Kundenversand")), 1), L(Am, {
					kind: o.value,
					documentId: s.value
				}, null, 8, ["kind", "documentId"])])),
				n("div", Hm, [L(U(B), { onClick: r[3] ||= (e) => t.$emit("close") }, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(U(B), {
					variant: "primary",
					disabled: e.saving || !h.value || l.value,
					onClick: g
				}, {
					icon: N(() => [L(of, { size: 20 })]),
					default: N(() => [V(" " + G(U(k)("rechnungswerk", "Senden")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : Y("", !0);
	}
}), [["__scopeId", "data-v-dc9c3951"]]), Wm = (e) => Gs(`/mandates?customerId=${encodeURIComponent(String(e))}`), Gm = async (e, t = "") => {
	let n = (e) => {
		let n = new URLSearchParams({
			...e,
			status: "active",
			limit: "500"
		});
		return t.trim() !== "" && n.set("q", t.trim()), Gs(`/mandates?${n.toString()}`);
	};
	return (await Promise.all([...e === null ? [] : [n({ customerId: String(e) })], n({ withoutCustomer: "1" })])).flat().filter((e) => e.status === "active");
}, Km = (e) => Ks(`/mandates/${e}/revoke`, {}), qm = { class: "rw-payment-method" }, Jm = {
	key: 0,
	class: "rw-payment-method__frozen"
}, Ym = { class: "rw-payment-method__status" }, Xm = { class: "rw-form-row" }, Zm = { class: "rw-field" }, Qm = ["value"], $m = ["value"], eh = {
	key: 0,
	class: "rw-field"
}, th = ["value"], nh = { value: "" }, rh = ["value"], ih = {
	key: 0,
	class: "rw-field rw-payment-method__search"
}, ah = {
	key: 1,
	class: "rw-hint rw-payment-method__warn"
}, oh = {
	key: 2,
	class: "rw-hint rw-payment-method__warn"
}, sh = {
	key: 3,
	class: "rw-hint"
}, ch = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "PaymentMethodField",
	props: {
		method: {},
		mandateId: {},
		customerId: {},
		paymentTermDays: {},
		prenoticeDays: {},
		readonly: { type: Boolean },
		directDebit: {}
	},
	emits: [
		"update:method",
		"update:mandateId",
		"update:paymentTermDays",
		"update:discountTerms"
	],
	setup(e, { emit: t }) {
		let r = e, i = t, a = T([]), o = T(!1), s = T(!1), c = T(""), l = T(!1), d = !1, f = 0, p, m = M(() => xc() || r.method === "sepa_dd" ? [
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
		async function b() {
			if (r.readonly || r.method !== "sepa_dd") return;
			let e = ++f;
			o.value = !1;
			let t;
			try {
				t = await Gm(r.customerId, c.value);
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
		return C(() => [r.method, r.customerId], (e, t) => {
			t !== void 0 && e[1] !== t[1] && (d = !0), b();
		}, { immediate: !0 }), C(c, (e) => {
			e.trim() !== "" && (l.value = !0), clearTimeout(p), p = setTimeout(b, 300);
		}), We(() => clearTimeout(p)), (t, r) => (X(), H("div", qm, [e.readonly ? (X(), H("p", Jm, [
			n("span", null, G(U(k)("rechnungswerk", "Zahlungsart")) + ": " + G(h(e.method)), 1),
			e.method === "sepa_dd" && e.directDebit ? (X(), H(F, { key: 0 }, [r[3] ||= n("br", null, null, -1), V(" " + G(U(k)("rechnungswerk", "Mandat {reference}, Konto {iban}, Gläubiger-ID {creditor}", {
				reference: e.directDebit.mandateReference ?? "—",
				iban: e.directDebit.ibanMasked ?? "—",
				creditor: e.directDebit.creditorId ?? "—"
			})), 1)], 64)) : Y("", !0),
			e.method === "sepa_dd" && e.directDebit?.status ? (X(), H(F, { key: 1 }, [r[4] ||= n("br", null, null, -1), n("span", Ym, G(g(e.directDebit.status)), 1)], 64)) : Y("", !0)
		])) : (X(), H(F, { key: 1 }, [
			n("div", Xm, [n("label", Zm, [n("span", null, G(U(k)("rechnungswerk", "Zahlungsart")), 1), n("select", {
				class: "rw-input",
				value: e.method,
				onChange: r[0] ||= (e) => v(e.target.value)
			}, [(X(!0), H(F, null, u(m.value, (e) => (X(), H("option", {
				key: e,
				value: e
			}, G(h(e)), 9, $m))), 128))], 40, Qm)]), e.method === "sepa_dd" ? (X(), H("label", eh, [n("span", null, G(U(k)("rechnungswerk", "Mandat")), 1), n("select", {
				class: "rw-input",
				value: e.mandateId ?? "",
				onChange: r[1] ||= (e) => y(e.target.value)
			}, [n("option", nh, G(U(k)("rechnungswerk", "— Mandat wählen —")), 1), (X(!0), H(F, null, u(a.value, (e) => (X(), H("option", {
				key: e.id,
				value: e.id
			}, G(_(e)), 9, rh))), 128))], 40, th)])) : Y("", !0)]),
			e.method === "sepa_dd" && (e.customerId === null || l.value || a.value.length >= U(500)) ? (X(), H("label", ih, [n("span", null, G(U(k)("rechnungswerk", "Mandat suchen (Referenz oder Kontoinhaber)")), 1), Z(n("input", {
				"onUpdate:modelValue": r[2] ||= (e) => c.value = e,
				class: "rw-input",
				type: "search",
				maxlength: "70"
			}, null, 512), [[O, c.value]])])) : Y("", !0),
			e.method === "sepa_dd" && s.value ? (X(), H("p", ah, G(U(k)("rechnungswerk", "Die Mandate konnten nicht geladen werden. Die bisherige Auswahl bleibt erhalten.")), 1)) : e.method === "sepa_dd" && o.value && a.value.length === 0 ? (X(), H("p", oh, G(U(k)("rechnungswerk", "Kein verwendbares Mandat für diesen Empfänger. Mandate kommen über die Schnittstelle herein.")), 1)) : Y("", !0),
			e.method === "sepa_dd" ? (X(), H("p", sh, G(U(k)("rechnungswerk", "Die Rechnung kündigt den Einzug an; eingezogen wird am Fälligkeitstag. Er muss mindestens {days} Tage nach dem Rechnungsdatum liegen.", { days: e.prenoticeDays })), 1)) : Y("", !0)
		], 64))]));
	}
}), [["__scopeId", "data-v-5761713b"]]), lh = /* @__PURE__ */ new Set([
	"",
	"send_failed",
	"unknown"
]);
function uh(e, t = Date.now()) {
	return e.status !== "committed" || e.invoiceType === "quote" || !e.hasUploadMail ? !1 : e.datevStatus === "sending" ? dh(e.datevStatusAt ?? null, t) : lh.has(e.datevStatus ?? "");
}
function dh(e, t) {
	let n = e ? Date.parse(e) : NaN;
	return Number.isNaN(n) || t - n > 12e5;
}
// src/api/audit.ts
var fh = (e) => Gs(`/audit/documents/${e}`), ph = (e, t, n) => Gs(`/audit?number=${encodeURIComponent(e)}&limit=${t}&offset=${n}`);
// src/utils/auditLabels.ts
function mh(e) {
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
		default: return e;
	}
}
function hh(e) {
	let t = e.userDisplayName ?? k("rechnungswerk", "System");
	if (e.apiKeyId === null) return t;
	let n = e.apiKeyName ?? `#${e.apiKeyId}`;
	return k("rechnungswerk", "{person} über API-Schlüssel „{key}“", {
		person: t,
		key: n
	}, void 0, { escape: !1 });
}
function gh(e) {
	return e.documentNumber ? e.documentNumber : e.documentType === "quote" ? k("rechnungswerk", "Angebotsentwurf {id}", { id: e.documentId }) : k("rechnungswerk", "Rechnungsentwurf {id}", { id: e.documentId });
}
function _h(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(b(), {
		dateStyle: "short",
		timeStyle: "short"
	});
}
// src/components/AuditTrail.vue?vue&type=script&setup=true&lang.ts
var vh = { class: "rw-audit-trail" }, yh = {
	key: 1,
	class: "rw-hint"
}, bh = {
	key: 2,
	class: "rw-audit-trail__list"
}, xh = { class: "rw-audit-trail__time" }, Sh = { class: "rw-audit-trail__action" }, Ch = { class: "rw-muted" }, wh = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
				let n = await fh(t.documentId);
				e === o && (r.value = n);
			} catch {
				e === o && (a.value = k("rechnungswerk", "Der Verlauf konnte nicht geladen werden."));
			} finally {
				e === o && (i.value = !0);
			}
		}
		return C(() => [t.documentId, t.refreshKey], s, { immediate: !0 }), (e, t) => (X(), H("div", vh, [a.value ? (X(), R(U($), {
			key: 0,
			type: "error",
			text: a.value
		}, null, 8, ["text"])) : i.value && r.value.length === 0 ? (X(), H("p", yh, G(U(k)("rechnungswerk", "Noch keine Einträge. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1)) : (X(), H("ul", bh, [(X(!0), H(F, null, u(r.value, (e) => (X(), H("li", {
			key: e.id,
			class: "rw-audit-trail__item"
		}, [
			n("span", xh, G(U(_h)(e.createdAt)), 1),
			n("span", Sh, G(U(mh)(e.action)), 1),
			n("span", Ch, G(U(hh)(e)), 1)
		]))), 128))]))]));
	}
}), [["__scopeId", "data-v-080f49f3"]]), Th = () => Gs("/quotes"), Eh = (e) => Gs(`/quotes/${e}`), Dh = (e) => Ks("/quotes", { data: e }), Oh = (e, t) => qs(`/quotes/${e}`, { data: t }), kh = (e) => Ys(`/quotes/${e}`), Ah = (e) => Ks(`/quotes/${e}/commit`, {}), jh = (e) => Ks(`/quotes/${e}/accept`, {}), Mh = (e) => Ks(`/quotes/${e}/reject`, {}), Nh = (e) => Ks(`/quotes/${e}/convert`, {}), Ph = (e) => Ks(`/quotes/${e}/revise`, {}), Fh = (e) => Us(`/quotes/${e}/pdf`), Ih = (e) => Us(`/quotes/${e}/preview`) + "?t=" + Date.now(), Lh = (e) => {
	let t = document.createElement("a");
	t.href = Fh(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, Rh = (e, t) => Ks(`/quotes/${e}/send`, t), zh = wn("quote", () => {
	let e = T([]), t = T(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await Th();
		} finally {
			t.value = !1;
		}
	}
	let r = (e) => Eh(e);
	async function i(e) {
		let t = await Dh(e);
		return await n(), t;
	}
	async function a(e, t) {
		let r = await Oh(e, t);
		return await n(), r;
	}
	async function o(t) {
		await kh(t), e.value = e.value.filter((e) => e.id !== t);
	}
	async function s(e) {
		let t = await Ah(e);
		return await n(), t;
	}
	async function c(e) {
		let t = await jh(e);
		return await n(), t;
	}
	async function l(e) {
		let t = await Mh(e);
		return await n(), t;
	}
	async function u(e) {
		let t = await Nh(e);
		return await n(), t;
	}
	async function d(e) {
		let t = await Ph(e);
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
}), Bh = () => Gs("/products"), Vh = (e) => Ks("/products", { data: e }), Hh = (e, t) => qs(`/products/${e}`, { data: t }), Uh = (e) => Ys(`/products/${e}`), Wh = wn("product", () => {
	let e = T([]), t = T(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await Bh();
		} finally {
			t.value = !1;
		}
	}
	async function r(t) {
		let n = await Vh(t);
		return e.value.push(n), e.value.sort((e, t) => e.name.localeCompare(t.name)), n;
	}
	async function i(t, n) {
		let r = await Hh(t, n), i = e.value.findIndex((e) => e.id === t);
		return i >= 0 && (e.value[i] = r), e.value.sort((e, t) => e.name.localeCompare(t.name)), r;
	}
	async function a(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await Uh(t);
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
}), Gh = () => Gs("/text-snippets"), Kh = (e) => Ks("/text-snippets", { data: e }), qh = (e, t) => qs(`/text-snippets/${e}`, { data: t }), Jh = (e) => Ys(`/text-snippets/${e}`);
// src/stores/textSnippetStore.ts
function Yh(e) {
	e.sort((e, t) => e.docType.localeCompare(t.docType) || e.slot.localeCompare(t.slot) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
}
var Xh = wn("textSnippet", () => {
	let e = T([]), t = T(!1), n = T(!1);
	async function r() {
		t.value = !0;
		try {
			e.value = await Gh(), n.value = !0;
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
		let n = await Kh(t);
		return e.value.push(n), a(n), Yh(e.value), n;
	}
	async function s(t, n) {
		let r = await qh(t, n), i = e.value.findIndex((e) => e.id === t);
		return i >= 0 && (e.value[i] = r), a(r), Yh(e.value), r;
	}
	async function c(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await Jh(t);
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
}), Zh = () => Gs("/me/contact"), Qh = (e) => Js("/me/contact", { data: e }), $h = { class: "rw-view rw-view--narrow" }, eg = { class: "rw-editor-head" }, tg = {
	key: 0,
	class: "rw-status-group"
}, ng = { class: "rw-status-tag" }, rg = {
	key: 0,
	class: "rw-pill"
}, ig = {
	key: 1,
	class: "rw-pill"
}, ag = ["title"], og = { class: "rw-section" }, sg = { class: "rw-form-row" }, cg = { class: "rw-field invoice-no" }, lg = ["value"], ug = { class: "rw-field" }, dg = ["readonly"], fg = { class: "rw-field" }, pg = ["readonly"], mg = { class: "rw-hint" }, hg = ["open"], gg = { class: "rw-form-row" }, _g = { class: "rw-field" }, vg = ["readonly"], yg = { class: "rw-field" }, bg = ["readonly"], xg = {
	key: 0,
	class: "rw-field"
}, Sg = ["readonly", "placeholder"], Cg = {
	key: 1,
	class: "rw-field",
	"aria-hidden": "true"
}, wg = { class: "rw-form-row" }, Tg = { class: "rw-field" }, Eg = ["readonly"], Dg = { class: "rw-field" }, Og = ["readonly"], kg = { class: "rw-section" }, Ag = {
	key: 0,
	class: "rw-form-row"
}, jg = { class: "rw-field" }, Mg = { class: "rw-hint" }, Ng = { class: "rw-form-row" }, Pg = { class: "rw-field" }, Fg = ["value"], Ig = { class: "rw-field" }, Lg = ["readonly"], Rg = { class: "rw-form-row" }, zg = { class: "rw-field" }, Bg = ["readonly"], Vg = { class: "rw-hint" }, Hg = { class: "rw-form-row" }, Ug = { class: "rw-field" }, Wg = ["readonly"], Gg = { class: "rw-field rw-field--narrow" }, Kg = ["readonly"], qg = { class: "rw-field" }, Jg = ["readonly"], Yg = { class: "rw-field rw-field--country" }, Xg = { class: "rw-form-row" }, Zg = { class: "rw-field" }, Qg = ["readonly"], $g = { class: "rw-field" }, e_ = ["readonly"], t_ = { class: "rw-field" }, n_ = ["readonly"], r_ = { class: "rw-form-row" }, i_ = { class: "rw-field" }, a_ = ["readonly"], o_ = { class: "rw-field" }, s_ = ["readonly"], c_ = { class: "rw-section" }, l_ = { class: "rw-form-row" }, u_ = { class: "rw-field" }, d_ = ["readonly"], f_ = { class: "rw-field" }, p_ = ["readonly"], m_ = { class: "rw-field" }, h_ = ["readonly"], g_ = { class: "rw-hint" }, __ = { class: "rw-section" }, v_ = { class: "rw-section-head" }, y_ = { class: "rw-field" }, b_ = ["readonly", "placeholder"], x_ = { class: "rw-section" }, S_ = { class: "rw-section" }, C_ = { class: "rw-form-row" }, w_ = { class: "rw-field" }, T_ = ["disabled"], E_ = { value: "" }, D_ = { value: "reverse_charge" }, O_ = { value: "intra_community" }, k_ = { value: "export" }, A_ = { value: "exempt_domestic" }, j_ = {
	key: 0,
	class: "rw-form-row"
}, M_ = { class: "rw-field" }, N_ = ["disabled"], P_ = { class: "rw-form-row" }, F_ = { class: "rw-field" }, I_ = ["readonly", "placeholder"], L_ = { class: "rw-totals" }, R_ = { class: "rw-kpi-card" }, z_ = { class: "rw-kpi-row" }, B_ = {
	key: 0,
	class: "rw-kpi-row"
}, V_ = {
	key: 1,
	class: "rw-kpi-row rw-kpi-row--muted"
}, H_ = { class: "rw-kpi-row rw-kpi-row--grand" }, U_ = {
	key: 4,
	class: "rw-section"
}, W_ = { class: "rw-form-row" }, G_ = { class: "rw-field payterm-days" }, K_ = ["readonly"], q_ = { class: "rw-field" }, J_ = ["value"], Y_ = {
	key: 0,
	class: "rw-field"
}, X_ = ["readonly", "placeholder"], Z_ = {
	key: 5,
	class: "rw-section"
}, Q_ = { class: "rw-form-row" }, $_ = { class: "rw-field payterm-days" }, e1 = ["readonly"], t1 = { class: "rw-field rw-checkbox-field" }, n1 = { class: "rw-checkbox-row" }, r1 = ["disabled"], i1 = { class: "rw-hint" }, a1 = { class: "rw-section" }, o1 = { class: "rw-section-head" }, s1 = { class: "rw-field" }, c1 = ["readonly", "placeholder"], l1 = {
	key: 6,
	class: "rw-section"
}, u1 = [
	"onUpdate:modelValue",
	"readonly",
	"aria-label"
], d1 = { class: "rw-hint" }, f1 = { class: "rw-section" }, p1 = {
	key: 1,
	class: "rw-hint"
}, m1 = {
	key: 7,
	class: "rw-section"
}, h1 = { class: "rw-action-bar" }, g1 = ["src", "title"], _1 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "InvoiceEditorView",
	props: { id: {} },
	setup(e) {
		let t = e, r = qr(), i = Kr(), a = Au(), o = zh(), s = Wh(), c = Yu(), l = Xh(), d = M(() => typeof r.name == "string" && r.name.startsWith("quote")), f = M(() => d.value ? o : a), m = M(() => d.value ? "quote" : "invoice"), h = M(() => l.forSlot(m.value, "opening")), _ = M(() => l.forSlot(m.value, "closing"));
		function v(e) {
			j.greeting = e.content ?? "";
		}
		function y(e) {
			j.extraText = e.content ?? "";
		}
		let b = M(() => d.value ? "quotes" : "invoices"), ee = M(() => d.value ? "quote-detail" : "invoice-detail"), x = T(null), te = T(0);
		C(x, () => {
			te.value++;
		});
		let ne = T([up()]), re = T([]), w = T(""), E = T(""), D = T(!1), ae = T(!1), oe = T(!1), se = T(!1), ce = T(!1), le = T(""), A = T(null), ue = T(!1), fe = null, pe = T(!1), me = T([]), he = () => ({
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
		}), j = Ct(he()), ge = [
			"reverse_charge",
			"intra_community",
			"export",
			"exempt_domestic"
		], _e = M(() => (c.settings?.smallBusiness ?? !1) || ge.includes(j.specialTaxCase));
		C(() => j.specialTaxCase, (e) => {
			if (e === "exempt_domestic" && j.taxExemptionReason.trim() === "") {
				let e = (c.settings?.exemptDomesticReasonDefault ?? "").trim();
				e !== "" && (j.taxExemptionReason = e);
			}
		});
		let ve = M(() => {
			let e = Number.parseInt(String(j.paymentTermDays), 10);
			if (Number.isNaN(e)) return "";
			let t = (e) => /* @__PURE__ */ new Date(`${e}T12:00:00`);
			if (x.value?.dueDate) return t(x.value.dueDate).toLocaleDateString();
			let n = x.value?.issueDate ? t(x.value.issueDate) : /* @__PURE__ */ new Date();
			return n.setDate(n.getDate() + e), n.toLocaleDateString();
		}), P = M(() => x.value !== null && x.value.status !== "draft"), ye = M(() => !P.value && j.paymentMethod === "sepa_dd" && me.value.includes("PAYMENT_TERM_BELOW_PRENOTICE")), be = {
			draft: ml,
			committed: es,
			cancelled: bl
		}, xe = {
			pending: Ml,
			confirmed: El,
			unknown: Rl,
			failed: bl,
			send_failed: Wl,
			sending: Rl
		}, Se = (e) => be[e] ?? ml, Ce = (e) => xe[e] ?? Rl, we = M(() => x.value ? d.value && x.value.quoteStatus ? k("rechnungswerk", zu[x.value.quoteStatus] ?? x.value.status) : k("rechnungswerk", Lu[x.value.status]) : ""), Te = M(() => x.value ? k("rechnungswerk", Ru[x.value.invoiceType]) : ""), Ee = M(() => {
			let e = {
				pending: k("rechnungswerk", "DATEV: gesendet"),
				confirmed: k("rechnungswerk", "DATEV: bestätigt"),
				failed: k("rechnungswerk", "DATEV: abgelehnt"),
				unknown: k("rechnungswerk", "DATEV: Antwort prüfen"),
				send_failed: k("rechnungswerk", "DATEV: nicht gesendet"),
				sending: k("rechnungswerk", "DATEV: Versand unklar")
			}, t = x.value?.datevStatus;
			return t ? e[t] ?? "" : "";
		}), De = T(Date.now()), Oe = window.setInterval(() => {
			De.value = Date.now();
		}, 3e4), ke = M(() => x.value ? uh({
			status: x.value.status,
			invoiceType: x.value.invoiceType,
			datevStatus: x.value.datevStatus,
			datevStatusAt: x.value.datevStatusAt,
			hasUploadMail: !!(c.settings?.datevUploadMail ?? "").trim()
		}, De.value) : !1), je = M(() => x.value ? x.value.relatedNumber ? k("rechnungswerk", "{type} zu Rechnung {number}", {
			type: Te.value,
			number: x.value.relatedNumber
		}) : Te.value : ""), Me = M(() => {
			let e = c.settings;
			return !d.value && !!e && !e.vatId?.trim() && !e.registerNumber?.trim();
		}), Ne = M(() => {
			if (d.value) return k("rechnungswerk", "Das Angebot erhält seine endgültige Nummer und ist danach unveränderbar.");
			let e = k("rechnungswerk", "Die Rechnung erhält ihre endgültige Nummer und kann danach nur noch storniert werden."), t = c.settings;
			return t?.datevAutoSend && t.datevUploadMail ? e + " " + k("rechnungswerk", "Sie wird automatisch an DATEV übergeben.") : e;
		}), Pe = M(() => {
			let e = (x.value?.greeting ?? l.defaultContent(m.value, "opening")).trim(), t = (x.value?.extraText ?? l.defaultContent(m.value, "closing")).trim(), n = Pm(d.value);
			return [e === "" ? n : e, t].filter((e) => e !== "").join("\n\n");
		}), Fe = M(() => x.value ? x.value.number ?? k("rechnungswerk", "Entwurf") : d.value ? k("rechnungswerk", "Neues Angebot") : k("rechnungswerk", "Neue Rechnung")), Ie = M(() => {
			if (j.roundingAdjustmentCents === "") return 0;
			let e = Number(j.roundingAdjustmentCents), t = Math.round(e * 100);
			return Number.isSafeInteger(t) ? t : 0;
		}), Le = M(() => Math.abs(Ie.value) > 99), Re = M(() => mp(ne.value.map((e) => ({
			taxRateBp: e.taxRateBp,
			lineTotalCents: pp(e.quantity, rd(e.priceInput))
		})), _e.value, Ie.value)), ze = M(() => Re.value.taxBreakdown.reduce((e, t) => e + t.taxCents, 0)), Be = 0;
		Ht(async () => {
			let e = ++Be;
			try {
				if (await Promise.all([
					s.fetchAll(),
					c.fetch(),
					l.ensureLoaded()
				]), e !== Be) return;
				t.id ? await Ue(Number(t.id), e) : await He(e);
			} catch (e) {
				q(e, k("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}), C(() => [r.name, t.id], async ([, e]) => {
			let t = ++Be;
			try {
				if (!e) I(), await He(t);
				else {
					let n = x.value !== null && x.value.invoiceType === "quote" !== d.value;
					(x.value?.id !== Number(e) || n) && (I(), await Ue(Number(e), t));
				}
			} catch (e) {
				q(e, k("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function I() {
			x.value = null, ne.value = [up()], re.value = [], w.value = "", E.value = "", se.value = !1, ce.value = !1, le.value = "", A.value = null, ue.value = !1, Object.assign(j, he()), fe = null, pe.value = !1, me.value = [];
		}
		async function He(e = Be) {
			let t = c.settings;
			j.greeting = l.defaultContent(m.value, "opening"), j.extraText = l.defaultContent(m.value, "closing"), j.paymentTermDays = d.value ? "" : t?.defaultPaymentTermDays ?? "";
			let n = {
				person: "",
				phone: "",
				email: ""
			};
			try {
				n = await Zh();
			} catch {}
			e === Be && (j.sellerContactPerson = n.person || (t?.contactPerson ?? ""), j.sellerContactPhone = n.phone || (t?.contactPhone ?? ""), j.sellerContactEmail = n.email || (t?.contactEmail ?? ""), Xe());
		}
		async function Ue(e, t = Be) {
			let n = await f.value.get(e);
			t === Be && (x.value = n, j.customerId = n.customerId ?? null, j.recipientName = n.recipientName ?? "", j.recipientEmail = n.recipientEmail ?? "", j.recipientAddressAddition = n.recipientAddressAddition ?? "", j.recipientAddress = n.recipientAddress ?? "", j.recipientPostalCode = n.recipientPostalCode ?? "", j.recipientCity = n.recipientCity ?? "", j.recipientCountry = n.recipientCountry ?? "DE", j.recipientVatId = n.recipientVatId ?? "", j.supplierNumber = n.supplierNumber ?? "", j.recipientCustomerNumber = n.recipientCustomerNumber ?? "", j.recipientContactId = n.recipientContactId ?? "", j.recipientContactPerson = n.recipientContactPerson ?? "", j.recipientPhone = n.recipientPhone ?? "", j.sellerContactPerson = n.sellerContactPerson ?? "", j.sellerContactPhone = n.sellerContactPhone ?? "", j.sellerContactEmail = n.sellerContactEmail ?? "", j.performancePeriodStart = n.performancePeriodStart ?? n.performanceDate ?? "", j.performancePeriodEnd = n.performancePeriodEnd ?? "", j.referenceNumber = n.referenceNumber ?? "", j.orderNumber = n.orderNumber ?? "", j.buyerReference = n.buyerReference ?? "", j.contractNumber = n.contractNumber ?? "", j.projectReference = n.projectReference ?? "", ue.value = [
				j.referenceNumber,
				j.orderNumber,
				d.value ? "" : j.buyerReference,
				j.contractNumber,
				j.projectReference
			].some((e) => e.trim() !== ""), re.value = [...n.notes ?? []], j.specialTaxCase = n.specialTaxCase ?? "", j.taxExemptionReason = n.taxExemptionReason ?? "", j.greeting = n.greeting ?? "", j.extraText = n.extraText ?? "", j.paymentTermDays = n.paymentTermDays ?? "", j.paymentMethod = n.paymentMethod ?? "transfer", j.mandateId = n.mandateId ?? null, j.roundingAdjustmentCents = n.roundingAdjustmentCents ? (n.roundingAdjustmentCents / 100).toFixed(2) : "", j.discountTerms = n.discountTerms ?? "", j.validUntil = n.validUntil ?? "", j.offerFreeform = n.offerFreeform ?? !1, ne.value = n.items.length > 0 ? n.items.map(fp) : [up()], Xe());
		}
		function Ge() {
			re.value.push("");
		}
		function Ke(e) {
			re.value.splice(e, 1);
		}
		function qe(e) {
			j.customerId = e.id, j.recipientName = e.name, j.recipientContactId = "", j.recipientEmail = e.email ?? "", j.recipientAddressAddition = e.addressAddition ?? "", j.recipientAddress = e.address ?? "", j.recipientPostalCode = e.postalCode ?? "", j.recipientCity = e.city ?? "", j.recipientCountry = e.country ?? "DE", j.recipientVatId = e.vatId ?? "", j.supplierNumber = e.supplierNumber ?? "", j.recipientCustomerNumber = e.customerNumber ?? "", j.recipientContactPerson = e.contactPerson ?? "", j.recipientPhone = e.phone ?? "", e.defaultPaymentTermDays != null && (j.paymentTermDays = e.defaultPaymentTermDays);
		}
		function Je(e) {
			j.customerId = null, j.recipientName = e.name, j.recipientEmail = e.email, e.phone && (j.recipientPhone = e.phone), j.recipientAddressAddition = "", j.supplierNumber = "", j.recipientCustomerNumber = "", j.recipientAddress = e.address, j.recipientPostalCode = e.postalCode, j.recipientCity = e.city, e.country && (j.recipientCountry = e.country);
		}
		function Ye() {
			let e = j.performancePeriodStart, t = j.performancePeriodEnd, n = e && t ? {
				performanceDate: "",
				performancePeriodStart: e,
				performancePeriodEnd: t
			} : {
				performanceDate: e || t || "",
				performancePeriodStart: "",
				performancePeriodEnd: ""
			}, r = {
				...j,
				...n,
				paymentTermDays: j.paymentTermDays === "" ? null : Number(j.paymentTermDays),
				roundingAdjustmentCents: Ie.value,
				notes: re.value.map((e) => e.trim()).filter((e) => e !== ""),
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
			return d.value ? (r.validUntil = j.validUntil === "" ? null : j.validUntil, r.offerFreeform = j.offerFreeform, r.paymentTermDays = null, r.discountTerms = null) : (delete r.validUntil, delete r.offerFreeform), r;
		}
		let z = null;
		function Xe(e = JSON.stringify(Ye())) {
			fe = e, pe.value = !0;
		}
		function Ze() {
			return !P.value && fe !== null && JSON.stringify(Ye()) !== fe;
		}
		function Qe(e) {
			return !Ze() || (z = e.fullPath, A.value = "leave", !1);
		}
		function $e(e) {
			A.value = null;
			let t = z;
			z = null, e && t !== null && (fe = null, i.push(t));
		}
		Fr(Qe), Ir(Qe);
		function et(e) {
			Ze() && e.preventDefault();
		}
		Ht(() => window.addEventListener("beforeunload", et)), We(() => {
			window.removeEventListener("beforeunload", et), window.clearInterval(Oe);
		});
		async function tt() {
			w.value = "", D.value = !0;
			try {
				let e = Ye(), t = !x.value, n = x.value ? await f.value.update(x.value.id, e) : await f.value.create(e);
				return x.value = n, me.value = n.warnings ?? [], Xe(JSON.stringify(e)), t && i.replace({
					name: ee.value,
					params: { id: String(n.id) }
				}), n;
			} catch (e) {
				return q(e, k("rechnungswerk", "Speichern fehlgeschlagen")), null;
			} finally {
				D.value = !1;
			}
		}
		async function nt() {
			let e = await tt();
			e && (le.value = d.value ? Ih(e.id) : Eu(e.id), ce.value = !0);
		}
		function rt(e) {
			e || (ce.value = !1, le.value = "");
		}
		function at() {
			A.value = "finalize";
		}
		function ot() {
			A.value = "delete";
		}
		function st() {
			A.value = "cancel";
		}
		function ct() {
			A.value = "convert";
		}
		function lt() {
			A.value = "revise";
		}
		let ut = M(() => d.value && x.value?.status === "committed" && !["converted", "superseded"].includes(x.value?.quoteStatus ?? "")), dt = M(() => d.value && x.value?.status === "committed" && [
			"open",
			"expired",
			"accepted"
		].includes(x.value?.quoteStatus ?? "")), ft = M(() => d.value && x.value?.status === "committed" && ["open", "expired"].includes(x.value?.quoteStatus ?? ""));
		function pt() {
			x.value && (d.value ? Lh(x.value.id) : Du(x.value.id));
		}
		async function mt() {
			A.value = null;
			let e = await tt();
			if (e) {
				D.value = !0;
				try {
					let t = await f.value.commit(e.id);
					if (x.value = t, E.value = "", d.value) E.value = k("rechnungswerk", "Angebot festgeschrieben.");
					else {
						let e = t.datevMailSent;
						e === !0 ? E.value = k("rechnungswerk", "Festgeschrieben. E-Rechnung wurde automatisch an DATEV gesendet.") : e === null && (w.value = k("rechnungswerk", "Rechnung festgeschrieben, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich die Rechnung nachsenden."));
					}
				} catch (e) {
					q(e, k("rechnungswerk", "Festschreiben fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		async function ht() {
			if (x.value) {
				D.value = !0, w.value = "";
				try {
					x.value = await o.accept(x.value.id), E.value = k("rechnungswerk", "Angebot als angenommen markiert.");
				} catch (e) {
					q(e, k("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		async function gt() {
			if (x.value) {
				D.value = !0, w.value = "";
				try {
					x.value = await o.reject(x.value.id), E.value = k("rechnungswerk", "Angebot als abgelehnt markiert.");
				} catch (e) {
					q(e, k("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		async function _t() {
			if (A.value = null, x.value) {
				D.value = !0, w.value = "";
				try {
					let e = await o.convert(x.value.id);
					i.push({
						name: "invoice-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					q(e, k("rechnungswerk", "Übernahme fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		async function W() {
			if (A.value = null, x.value) {
				D.value = !0, w.value = "";
				try {
					let e = await o.revise(x.value.id);
					i.push({
						name: "quote-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					q(e, k("rechnungswerk", "Revidieren fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		async function yt(e) {
			if (x.value) {
				ae.value = !0, w.value = "";
				try {
					let t = d.value ? await Rh(x.value.id, e) : await Ou(x.value.id, e);
					te.value++, se.value = !1, E.value = sendNotice(d.value, e.to, t.attachments?.length ?? 0);
				} catch (e) {
					q(e, k("rechnungswerk", "Versand fehlgeschlagen"));
				} finally {
					ae.value = !1;
				}
			}
		}
		async function bt() {
			if (A.value = null, !x.value) St();
			else {
				D.value = !0;
				try {
					await f.value.remove(x.value.id), fe = null, St();
				} catch (e) {
					q(e, k("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		async function K() {
			if (A.value = null, x.value) {
				D.value = !0;
				try {
					let e = await a.cancel(x.value.id), t = e.datevMailSent;
					await Ue(e.id), E.value = "", t === !0 ? E.value = k("rechnungswerk", "Storniert. Der Stornobeleg wurde automatisch an DATEV gesendet.") : t === null && (w.value = k("rechnungswerk", "Storno erstellt, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich der Stornobeleg nachsenden."));
				} catch (e) {
					q(e, k("rechnungswerk", "Stornieren fehlgeschlagen"));
				} finally {
					D.value = !1;
				}
			}
		}
		async function xt() {
			if (x.value) {
				oe.value = !0, w.value = "", E.value = "";
				try {
					let e = await ku(x.value.id);
					await Ue(x.value.id), e.sent ? E.value = k("rechnungswerk", "Rechnung wurde an DATEV gesendet.") : w.value = k("rechnungswerk", "Der DATEV-Versand ist fehlgeschlagen.");
				} catch (e) {
					q(e, k("rechnungswerk", "DATEV-Versand fehlgeschlagen"));
				} finally {
					oe.value = !1;
				}
			}
		}
		function St() {
			i.push({ name: b.value });
		}
		function q(e, t) {
			w.value = e.message ?? t, console.error("[rechnungswerk] editor:", e);
		}
		return (e, t) => {
			let r = g("tooltip");
			return X(), H("div", $h, [
				n("div", eg, [L(U(it), null, {
					default: N(() => [L(U(Ve), {
						name: d.value ? U(k)("rechnungswerk", "Angebote") : U(k)("rechnungswerk", "Rechnungen"),
						to: { name: b.value }
					}, null, 8, ["name", "to"]), L(U(Ve), { name: Fe.value }, null, 8, ["name"])]),
					_: 1
				}), x.value ? (X(), H("span", tg, [
					n("span", ng, [(X(), R(p(Se(x.value.status)), {
						size: 18,
						class: J(["rw-sicon", `rw-sicon--${x.value.status}`])
					}, null, 8, ["class"])), V(" " + G(we.value), 1)]),
					!d.value && x.value.invoiceType !== "invoice" ? Z((X(), H("span", rg, [V(G(Te.value), 1)])), [[r, je.value]]) : Y("", !0),
					d.value && x.value.relatedQuoteNumber ? (X(), H("span", ig, G(U(k)("rechnungswerk", "Revision von {number}", { number: x.value.relatedQuoteNumber })), 1)) : Y("", !0),
					x.value.datevStatus && Ee.value ? (X(), H("span", {
						key: 2,
						class: "rw-status-tag",
						title: U(k)("rechnungswerk", "DATEV-Übergabe")
					}, [(X(), R(p(Ce(x.value.datevStatus)), {
						size: 18,
						class: J(["rw-sicon", `rw-sicon--datev-${x.value.datevStatus}`])
					}, null, 8, ["class"])), V(" " + G(Ee.value), 1)], 8, ag)) : Y("", !0)
				])) : Y("", !0)]),
				w.value ? (X(), R(U($), {
					key: 0,
					type: "error",
					text: w.value
				}, null, 8, ["text"])) : Y("", !0),
				E.value ? (X(), R(U($), {
					key: 1,
					type: "success",
					text: E.value
				}, null, 8, ["text"])) : Y("", !0),
				P.value ? (X(), R(U($), {
					key: 2,
					type: "info",
					text: d.value ? U(k)("rechnungswerk", "Dieses Angebot ist festgeschrieben und kann nicht mehr geändert werden.") : U(k)("rechnungswerk", "Diese Rechnung ist festgeschrieben und kann nicht mehr geändert werden.")
				}, null, 8, ["text"])) : Y("", !0),
				!d.value && x.value?.documentBackfilled ? (X(), R(U($), {
					key: 3,
					type: "info",
					text: U(k)("rechnungswerk", "Dieser Beleg wurde nicht beim Festschreiben abgelegt, sondern später aus dem Datensatz erzeugt. Beträge, Positionen und Steuerausweis stimmen; Firmendaten und Layout entsprechen dem heutigen Stand, nicht dem von damals.")
				}, null, 8, ["text"])) : Y("", !0),
				n("section", og, [
					n("h3", null, G(d.value ? U(k)("rechnungswerk", "Angebotsdaten") : U(k)("rechnungswerk", "Rechnungsdaten")), 1),
					n("div", sg, [
						n("label", cg, [n("span", null, G(d.value ? U(k)("rechnungswerk", "Angebotsnummer") : U(k)("rechnungswerk", "Rechnungsnummer")), 1), n("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: x.value?.number ?? U(k)("rechnungswerk", "(wird vergeben)")
						}, null, 8, lg)]),
						n("label", ug, [n("span", null, G(d.value ? U(k)("rechnungswerk", "Geplanter Leistungszeitraum (optional)") : U(k)("rechnungswerk", "Leistungsdatum /-zeitraum")), 1), Z(n("input", {
							"onUpdate:modelValue": t[0] ||= (e) => j.performancePeriodStart = e,
							class: "rw-input",
							type: "date",
							readonly: P.value
						}, null, 8, dg), [[O, j.performancePeriodStart]])]),
						n("label", fg, [n("span", null, G(U(k)("rechnungswerk", "bis (optional)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[1] ||= (e) => j.performancePeriodEnd = e,
							class: "rw-input",
							type: "date",
							readonly: P.value
						}, null, 8, pg), [[O, j.performancePeriodEnd]])])
					]),
					n("p", mg, G(d.value ? U(k)("rechnungswerk", "Optional: geplanter Termin oder Zeitraum der Leistung. Nur das erste Feld → Datum, beide Felder → Zeitraum. Für ein Angebot nicht verpflichtend.") : U(k)("rechnungswerk", "Pflichtangabe nach § 14 UStG: Nur das erste Feld ausfüllen → Leistungsdatum. Beide Felder → Leistungszeitraum.")), 1),
					n("details", {
						class: "more",
						open: ue.value,
						onToggle: t[7] ||= (e) => ue.value = e.target.open
					}, [
						n("summary", null, G(d.value ? U(k)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt)") : U(k)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt, Leitweg-ID)")), 1),
						n("div", gg, [
							n("label", _g, [n("span", null, G(U(k)("rechnungswerk", "Referenznummer")), 1), Z(n("input", {
								"onUpdate:modelValue": t[2] ||= (e) => j.referenceNumber = e,
								class: "rw-input",
								type: "text",
								readonly: P.value
							}, null, 8, vg), [[O, j.referenceNumber]])]),
							n("label", yg, [n("span", null, G(U(k)("rechnungswerk", "Bestellnummer")), 1), Z(n("input", {
								"onUpdate:modelValue": t[3] ||= (e) => j.orderNumber = e,
								class: "rw-input",
								type: "text",
								readonly: P.value
							}, null, 8, bg), [[O, j.orderNumber]])]),
							d.value ? (X(), H("span", Cg)) : (X(), H("label", xg, [n("span", null, G(U(k)("rechnungswerk", "Käuferreferenz / Leitweg-ID (BT-10)")), 1), Z(n("input", {
								"onUpdate:modelValue": t[4] ||= (e) => j.buyerReference = e,
								class: "rw-input",
								type: "text",
								readonly: P.value,
								placeholder: U(k)("rechnungswerk", "nur für öffentliche Auftraggeber")
							}, null, 8, Sg), [[O, j.buyerReference]])]))
						]),
						n("div", wg, [
							n("label", Tg, [n("span", null, G(U(k)("rechnungswerk", "Vertragsnummer (BT-12)")), 1), Z(n("input", {
								"onUpdate:modelValue": t[5] ||= (e) => j.contractNumber = e,
								class: "rw-input",
								type: "text",
								readonly: P.value
							}, null, 8, Eg), [[O, j.contractNumber]])]),
							n("label", Dg, [n("span", null, G(U(k)("rechnungswerk", "Objekt-/Projektkennung (BT-18)")), 1), Z(n("input", {
								"onUpdate:modelValue": t[6] ||= (e) => j.projectReference = e,
								class: "rw-input",
								type: "text",
								readonly: P.value
							}, null, 8, Og), [[O, j.projectReference]])]),
							t[47] ||= n("span", {
								class: "rw-field",
								"aria-hidden": "true"
							}, null, -1)
						])
					], 40, hg)
				]),
				n("section", kg, [
					n("h3", null, G(U(k)("rechnungswerk", "Empfänger")), 1),
					P.value ? Y("", !0) : (X(), H("div", Ag, [n("label", jg, [
						n("span", null, G(U(k)("rechnungswerk", "Kunde übernehmen")), 1),
						L(tp, { onSelect: qe }),
						n("span", Mg, G(U(k)("rechnungswerk", "Kunde auswählen, um die Empfängerdaten automatisch zu übernehmen.")), 1)
					])])),
					n("div", Ng, [n("label", Pg, [n("span", null, G(U(k)("rechnungswerk", "Name")), 1), P.value ? (X(), H("input", {
						key: 1,
						class: "rw-input",
						type: "text",
						readonly: "",
						value: j.recipientName
					}, null, 8, Fg)) : (X(), R(Rf, {
						key: 0,
						modelValue: j.recipientName,
						"onUpdate:modelValue": t[8] ||= (e) => j.recipientName = e,
						onSelect: Je
					}, null, 8, ["modelValue"]))]), n("label", Ig, [n("span", null, G(U(k)("rechnungswerk", "E-Mail")), 1), Z(n("input", {
						"onUpdate:modelValue": t[9] ||= (e) => j.recipientEmail = e,
						class: "rw-input",
						type: "email",
						readonly: P.value
					}, null, 8, Lg), [[O, j.recipientEmail]])])]),
					n("div", Rg, [n("label", zg, [
						n("span", null, G(U(k)("rechnungswerk", "Adresszusatz")), 1),
						Z(n("input", {
							"onUpdate:modelValue": t[10] ||= (e) => j.recipientAddressAddition = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, Bg), [[O, j.recipientAddressAddition]]),
						n("span", Vg, G(U(k)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					])]),
					n("div", Hg, [
						n("label", Ug, [n("span", null, G(U(k)("rechnungswerk", "Straße")), 1), Z(n("input", {
							"onUpdate:modelValue": t[11] ||= (e) => j.recipientAddress = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, Wg), [[O, j.recipientAddress]])]),
						n("label", Gg, [n("span", null, G(U(k)("rechnungswerk", "PLZ")), 1), Z(n("input", {
							"onUpdate:modelValue": t[12] ||= (e) => j.recipientPostalCode = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, Kg), [[O, j.recipientPostalCode]])]),
						n("label", qg, [n("span", null, G(U(k)("rechnungswerk", "Ort")), 1), Z(n("input", {
							"onUpdate:modelValue": t[13] ||= (e) => j.recipientCity = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, Jg), [[O, j.recipientCity]])]),
						n("label", Yg, [n("span", null, G(U(k)("rechnungswerk", "Land")), 1), L(Wf, {
							modelValue: j.recipientCountry,
							"onUpdate:modelValue": t[14] ||= (e) => j.recipientCountry = e,
							disabled: P.value
						}, null, 8, ["modelValue", "disabled"])])
					]),
					n("div", Xg, [
						n("label", Zg, [n("span", null, G(U(k)("rechnungswerk", "USt-IdNr. (optional)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[15] ||= (e) => j.recipientVatId = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, Qg), [[O, j.recipientVatId]])]),
						n("label", $g, [n("span", null, G(U(k)("rechnungswerk", "Ansprechpartner (optional)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[16] ||= (e) => j.recipientContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, e_), [[O, j.recipientContactPerson]])]),
						n("label", t_, [n("span", null, G(U(k)("rechnungswerk", "Telefon (optional)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[17] ||= (e) => j.recipientPhone = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, n_), [[O, j.recipientPhone]])])
					]),
					n("div", r_, [n("label", i_, [n("span", null, G(U(k)("rechnungswerk", "Kundennummer (optional)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[18] ||= (e) => j.recipientCustomerNumber = e,
						class: "rw-input",
						type: "text",
						readonly: P.value
					}, null, 8, a_), [[O, j.recipientCustomerNumber]])]), n("label", o_, [n("span", null, G(U(k)("rechnungswerk", "Lieferantennummer (optional)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[19] ||= (e) => j.supplierNumber = e,
						class: "rw-input",
						type: "text",
						readonly: P.value
					}, null, 8, s_), [[O, j.supplierNumber]])])])
				]),
				n("section", c_, [
					n("h3", null, G(d.value ? U(k)("rechnungswerk", "Ansprechpartner (für dieses Angebot)") : U(k)("rechnungswerk", "Ansprechpartner (für diese Rechnung)")), 1),
					n("div", l_, [
						n("label", u_, [n("span", null, G(U(k)("rechnungswerk", "Name")), 1), Z(n("input", {
							"onUpdate:modelValue": t[20] ||= (e) => j.sellerContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, d_), [[O, j.sellerContactPerson]])]),
						n("label", f_, [n("span", null, G(U(k)("rechnungswerk", "Telefon")), 1), Z(n("input", {
							"onUpdate:modelValue": t[21] ||= (e) => j.sellerContactPhone = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, p_), [[O, j.sellerContactPhone]])]),
						n("label", m_, [n("span", null, G(U(k)("rechnungswerk", "E-Mail")), 1), Z(n("input", {
							"onUpdate:modelValue": t[22] ||= (e) => j.sellerContactEmail = e,
							class: "rw-input",
							type: "email",
							readonly: P.value
						}, null, 8, h_), [[O, j.sellerContactEmail]])])
					]),
					n("p", g_, G(d.value ? U(k)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für dieses Angebot änderbar; leer lassen → Firmenkontakt.") : U(k)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für diese Rechnung änderbar; leer lassen → Firmenkontakt.")), 1)
				]),
				n("section", __, [n("div", v_, [n("h3", null, G(U(k)("rechnungswerk", "Anrede & Einleitung")), 1), !P.value && h.value.length > 0 ? (X(), R(U(de), {
					key: 0,
					menuName: U(k)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: N(() => [L(vo, { size: 18 })]),
					default: N(() => [(X(!0), H(F, null, u(h.value, (e) => (X(), R(U(ie), {
						key: e.id,
						onClick: (t) => v(e)
					}, {
						default: N(() => [V(G(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : Y("", !0)]), n("label", y_, [n("span", null, G(U(k)("rechnungswerk", "Anrede & Einleitung")), 1), Z(n("textarea", {
					"onUpdate:modelValue": t[23] ||= (e) => j.greeting = e,
					class: "rw-input",
					rows: "3",
					readonly: P.value,
					placeholder: U(k)("rechnungswerk", "Anrede und Einleitung – Vorgabe aus den Textbausteinen")
				}, null, 8, b_), [[O, j.greeting]])])]),
				n("section", x_, [n("h3", null, G(U(k)("rechnungswerk", "Positionen")), 1), L(Wp, {
					items: ne.value,
					"onUpdate:items": t[24] ||= (e) => ne.value = e,
					products: U(s).products,
					readonly: P.value,
					smallBusiness: U(c).settings?.smallBusiness ?? !1,
					specialTaxCase: j.specialTaxCase,
					defaultTaxRateBp: U(c).settings?.defaultTaxRateBp ?? 1900
				}, null, 8, [
					"items",
					"products",
					"readonly",
					"smallBusiness",
					"specialTaxCase",
					"defaultTaxRateBp"
				])]),
				n("section", S_, [
					n("h3", null, G(U(k)("rechnungswerk", "Steuer & Summen")), 1),
					n("div", C_, [n("label", w_, [n("span", null, G(U(k)("rechnungswerk", "Steuerfall")), 1), Z(n("select", {
						"onUpdate:modelValue": t[25] ||= (e) => j.specialTaxCase = e,
						class: "rw-input",
						disabled: P.value
					}, [
						n("option", E_, G(U(k)("rechnungswerk", "Regelbesteuerung")), 1),
						n("option", D_, G(U(k)("rechnungswerk", "Reverse Charge (§ 13b – Steuerschuldnerschaft des Leistungsempfängers)")), 1),
						n("option", O_, G(U(k)("rechnungswerk", "Innergemeinschaftliche Lieferung (steuerfrei)")), 1),
						n("option", k_, G(U(k)("rechnungswerk", "Ausfuhrlieferung Drittland (steuerfrei)")), 1),
						n("option", A_, G(U(k)("rechnungswerk", "Steuerfrei im Inland (z. B. § 4 UStG)")), 1)
					], 8, T_), [[S, j.specialTaxCase]])]), t[48] ||= n("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)]),
					j.specialTaxCase === "exempt_domestic" ? (X(), H("div", j_, [n("label", M_, [n("span", null, G(U(k)("rechnungswerk", "Befreiungsgrund")), 1), Z(n("input", {
						"onUpdate:modelValue": t[26] ||= (e) => j.taxExemptionReason = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						disabled: P.value
					}, null, 8, N_), [[O, j.taxExemptionReason]])]), t[49] ||= n("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)])) : Y("", !0),
					j.specialTaxCase === "" ? Y("", !0) : (X(), R(U($), {
						key: 1,
						type: "info",
						text: U(k)("rechnungswerk", "Für diesen Steuerfall wird keine Umsatzsteuer berechnet (0 %). Ein entsprechender Hinweis erscheint auf der Rechnung.")
					}, null, 8, ["text"])),
					n("div", P_, [n("label", F_, [n("span", null, G(U(k)("rechnungswerk", "Rundungsausgleich")), 1), Z(n("input", {
						"onUpdate:modelValue": t[27] ||= (e) => j.roundingAdjustmentCents = e,
						class: "rw-input",
						type: "number",
						step: "0.01",
						readonly: P.value,
						placeholder: U(k)("rechnungswerk", "z. B. 0,01 für einen festen Endbetrag")
					}, null, 8, I_), [[O, j.roundingAdjustmentCents]])]), t[50] ||= n("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)]),
					Le.value ? (X(), R(U($), {
						key: 2,
						type: "error",
						text: U(k)("rechnungswerk", "Der Rundungsausgleich muss zwischen -0,99 € und 0,99 € liegen.")
					}, null, 8, ["text"])) : Y("", !0),
					n("div", L_, [n("div", R_, [
						n("div", z_, [n("span", null, G(U(k)("rechnungswerk", "Zwischensumme (netto)")), 1), n("strong", null, G(U(ad)(Re.value.subtotalCents)), 1)]),
						(X(!0), H(F, null, u(Re.value.taxBreakdown, (e) => (X(), H("div", {
							key: e.rateBp,
							class: "rw-kpi-row rw-kpi-row--muted"
						}, [n("span", null, G(U(k)("rechnungswerk", "USt {rate}", { rate: U(od)(e.rateBp) })) + " (" + G(U(ad)(e.netCents)) + ")", 1), n("span", null, G(U(ad)(e.taxCents)), 1)]))), 128)),
						Re.value.roundingAdjustmentCents === 0 ? Y("", !0) : (X(), H("div", B_, [n("span", null, G(U(k)("rechnungswerk", "Gesamtbetrag")), 1), n("strong", null, G(U(ad)(Re.value.subtotalCents + ze.value)), 1)])),
						Re.value.roundingAdjustmentCents === 0 ? Y("", !0) : (X(), H("div", V_, [n("span", null, G(U(k)("rechnungswerk", "Rundungsausgleich")), 1), n("span", null, G(U(ad)(Re.value.roundingAdjustmentCents)), 1)])),
						n("div", H_, [n("span", null, G(Re.value.roundingAdjustmentCents === 0 ? U(k)("rechnungswerk", "Gesamt (brutto)") : U(k)("rechnungswerk", "Zahlbetrag")), 1), n("strong", null, G(U(ad)(Re.value.totalCents)), 1)])
					])])
				]),
				d.value ? (X(), H("section", Z_, [
					n("h3", null, G(U(k)("rechnungswerk", "Gültigkeit")), 1),
					n("div", Q_, [n("label", $_, [n("span", null, G(U(k)("rechnungswerk", "Gültig bis")), 1), Z(n("input", {
						"onUpdate:modelValue": t[34] ||= (e) => j.validUntil = e,
						class: "rw-input",
						type: "date",
						readonly: P.value
					}, null, 8, e1), [[O, j.validUntil]])]), n("label", t1, [n("span", n1, [Z(n("input", {
						"onUpdate:modelValue": t[35] ||= (e) => j.offerFreeform = e,
						type: "checkbox",
						disabled: P.value
					}, null, 8, r1), [[Ae, j.offerFreeform]]), V(" " + G(U(k)("rechnungswerk", "Freibleibendes Angebot (unverbindlich)")), 1)])])]),
					n("p", i1, G(U(k)("rechnungswerk", "„Gültig bis“ setzt eine klare Annahmefrist (§ 148 BGB). „Freibleibend“ (§ 145 BGB) kennzeichnet das Angebot als unverbindlich – ein entsprechender Hinweis erscheint auf dem PDF.")), 1)
				])) : (X(), H("section", U_, [
					n("h3", null, G(U(k)("rechnungswerk", "Zahlungsbedingungen")), 1),
					pe.value ? (X(), R(ch, {
						key: 0,
						method: j.paymentMethod,
						"onUpdate:method": t[28] ||= (e) => j.paymentMethod = e,
						mandateId: j.mandateId,
						"onUpdate:mandateId": t[29] ||= (e) => j.mandateId = e,
						paymentTermDays: j.paymentTermDays,
						"onUpdate:paymentTermDays": t[30] ||= (e) => j.paymentTermDays = e,
						discountTerms: j.discountTerms,
						"onUpdate:discountTerms": t[31] ||= (e) => j.discountTerms = e,
						customerId: j.customerId,
						prenoticeDays: U(c).settings?.sepaPrenoticeDays ?? 14,
						readonly: P.value,
						directDebit: x.value?.directDebit ?? null
					}, null, 8, [
						"method",
						"mandateId",
						"paymentTermDays",
						"discountTerms",
						"customerId",
						"prenoticeDays",
						"readonly",
						"directDebit"
					])) : Y("", !0),
					n("div", W_, [
						n("label", G_, [n("span", null, G(U(k)("rechnungswerk", "Zahlungsziel (Tage)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[32] ||= (e) => j.paymentTermDays = e,
							class: "rw-input",
							type: "number",
							min: "0",
							step: "1",
							readonly: P.value
						}, null, 8, K_), [[O, j.paymentTermDays]])]),
						n("label", q_, [n("span", null, G(U(k)("rechnungswerk", "Fällig am")), 1), n("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: ve.value || "—"
						}, null, 8, J_)]),
						j.paymentMethod === "sepa_dd" ? Y("", !0) : (X(), H("label", Y_, [n("span", null, G(U(k)("rechnungswerk", "Skonto")), 1), Z(n("input", {
							"onUpdate:modelValue": t[33] ||= (e) => j.discountTerms = e,
							class: "rw-input",
							type: "text",
							readonly: P.value,
							placeholder: U(k)("rechnungswerk", "z. B. 2 % bei Zahlung bis\xA0…")
						}, null, 8, X_), [[O, j.discountTerms]])]))
					]),
					ye.value ? (X(), R(U($), {
						key: 1,
						type: "warning",
						text: U(k)("rechnungswerk", "Das Zahlungsziel ist kürzer als die Vorabankündigungsfrist von {days} Tagen. So lässt sich die Lastschrift-Rechnung nicht festschreiben.", { days: U(c).settings?.sepaPrenoticeDays ?? 14 })
					}, null, 8, ["text"])) : Y("", !0)
				])),
				n("section", a1, [n("div", o1, [n("h3", null, G(U(k)("rechnungswerk", "Schlusstext")), 1), !P.value && _.value.length > 0 ? (X(), R(U(de), {
					key: 0,
					menuName: U(k)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: N(() => [L(vo, { size: 18 })]),
					default: N(() => [(X(!0), H(F, null, u(_.value, (e) => (X(), R(U(ie), {
						key: e.id,
						onClick: (t) => y(e)
					}, {
						default: N(() => [V(G(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : Y("", !0)]), n("label", s1, [n("span", null, G(U(k)("rechnungswerk", "Schlusstext / Anmerkungen")), 1), Z(n("textarea", {
					"onUpdate:modelValue": t[36] ||= (e) => j.extraText = e,
					class: "rw-input",
					rows: "3",
					readonly: P.value,
					placeholder: U(k)("rechnungswerk", "Schlusstext – Vorgabe aus den Textbausteinen")
				}, null, 8, c1), [[O, j.extraText]])])]),
				!P.value || re.value.length > 0 ? (X(), H("section", l1, [
					n("h3", null, G(d.value ? U(k)("rechnungswerk", "Notizen / Hinweise auf dem Angebot") : U(k)("rechnungswerk", "Notizen / Hinweise auf der Rechnung")), 1),
					(X(!0), H(F, null, u(re.value, (e, t) => (X(), H("div", {
						key: t,
						class: "rw-note-row"
					}, [Z(n("input", {
						"onUpdate:modelValue": (e) => re.value[t] = e,
						class: "rw-input",
						type: "text",
						readonly: P.value,
						"aria-label": U(k)("rechnungswerk", "Notiz {index}", { index: t + 1 })
					}, null, 8, u1), [[O, re.value[t]]]), P.value ? Y("", !0) : (X(), R(U(B), {
						key: 0,
						variant: "tertiary",
						"aria-label": U(k)("rechnungswerk", "Notiz entfernen"),
						onClick: (e) => Ke(t)
					}, {
						icon: N(() => [L($d, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"]))]))), 128)),
					P.value ? Y("", !0) : (X(), R(U(B), {
						key: 0,
						variant: "tertiary",
						onClick: Ge
					}, {
						icon: N(() => [L(Xc, { size: 20 })]),
						default: N(() => [V(" " + G(U(k)("rechnungswerk", "Notiz hinzufügen")), 1)]),
						_: 1
					})),
					n("p", d1, G(d.value ? U(k)("rechnungswerk", "Erscheint als Freitext auf dem Angebot – kein strukturiertes Datenfeld.") : U(k)("rechnungswerk", "Erscheint als Freitext auf der Rechnung und in der E-Rechnung (Notiz, BT-22) – kein strukturiertes Datenfeld.")), 1)
				])) : Y("", !0),
				n("section", f1, [n("h3", null, G(U(k)("rechnungswerk", "Anhänge für den Kundenversand")), 1), x.value ? (X(), R(Am, {
					key: 0,
					kind: d.value ? "quote" : "invoice",
					documentId: x.value.id
				}, null, 8, ["kind", "documentId"])) : (X(), H("p", p1, G(U(k)("rechnungswerk", "Anhänge lassen sich nach dem ersten Speichern hinzufügen.")), 1))]),
				x.value ? (X(), H("section", m1, [n("h3", null, G(U(k)("rechnungswerk", "Verlauf")), 1), L(wh, {
					documentId: x.value.id,
					refreshKey: te.value
				}, null, 8, ["documentId", "refreshKey"])])) : Y("", !0),
				n("div", h1, [P.value ? x.value ? (X(), H(F, { key: 1 }, [
					L(U(B), { onClick: pt }, {
						icon: N(() => [L(nl, { size: 20 })]),
						default: N(() => [V(" " + G(U(k)("rechnungswerk", "PDF herunterladen")), 1)]),
						_: 1
					}),
					L(U(B), {
						variant: d.value ? "secondary" : "primary",
						disabled: ae.value,
						onClick: t[38] ||= (e) => se.value = !0
					}, {
						icon: N(() => [L(of, { size: 20 })]),
						default: N(() => [V(" " + G(U(k)("rechnungswerk", "An Kunde senden")), 1)]),
						_: 1
					}, 8, ["variant", "disabled"]),
					ke.value ? (X(), R(U(B), {
						key: 0,
						disabled: oe.value,
						onClick: xt
					}, {
						icon: N(() => [L(ff, { size: 20 })]),
						default: N(() => [V(" " + G(U(k)("rechnungswerk", "An DATEV senden")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0),
					x.value.invoiceType === "invoice" && x.value.status === "committed" ? (X(), R(U(B), {
						key: 1,
						variant: "error",
						disabled: D.value,
						onClick: st
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Stornieren")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0),
					d.value ? (X(), H(F, { key: 2 }, [
						ft.value ? (X(), R(U(B), {
							key: 0,
							disabled: D.value,
							onClick: ht
						}, {
							icon: N(() => [L(cu, { size: 20 })]),
							default: N(() => [V(" " + G(U(k)("rechnungswerk", "Annehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0),
						ft.value ? (X(), R(U(B), {
							key: 1,
							disabled: D.value,
							onClick: gt
						}, {
							icon: N(() => [L(mu, { size: 20 })]),
							default: N(() => [V(" " + G(U(k)("rechnungswerk", "Ablehnen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0),
						ut.value ? (X(), R(U(B), {
							key: 2,
							disabled: D.value,
							onClick: lt
						}, {
							icon: N(() => [L(Af, { size: 20 })]),
							default: N(() => [V(" " + G(U(k)("rechnungswerk", "Revidieren")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0),
						dt.value ? (X(), R(U(B), {
							key: 3,
							variant: "primary",
							disabled: D.value,
							onClick: ct
						}, {
							icon: N(() => [L(wf, { size: 20 })]),
							default: N(() => [V(" " + G(U(k)("rechnungswerk", "In Rechnung übernehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0)
					], 64)) : Y("", !0)
				], 64)) : Y("", !0) : (X(), H(F, { key: 0 }, [
					L(U(B), {
						disabled: D.value,
						onClick: t[37] ||= (e) => tt()
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Speichern")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					L(U(B), {
						disabled: D.value,
						onClick: nt
					}, {
						icon: N(() => [L(vf, { size: 20 })]),
						default: N(() => [V(" " + G(U(k)("rechnungswerk", "Vorschau")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					L(U(B), {
						variant: "primary",
						disabled: D.value,
						onClick: at
					}, {
						icon: N(() => [L(es, { size: 20 })]),
						default: N(() => [V(" " + G(U(k)("rechnungswerk", "Festschreiben")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					x.value ? (X(), R(U(B), {
						key: 0,
						variant: "error",
						disabled: D.value,
						onClick: ot
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0)
				], 64))]),
				L(qp, {
					open: A.value === "finalize",
					name: d.value ? U(k)("rechnungswerk", "Angebot festschreiben") : U(k)("rechnungswerk", "Rechnung festschreiben"),
					message: Ne.value,
					confirmLabel: U(k)("rechnungswerk", "Festschreiben"),
					onClose: t[39] ||= (e) => A.value = null,
					onConfirm: mt
				}, {
					default: N(() => [Me.value ? (X(), R(U($), {
						key: 0,
						type: "warning",
						heading: U(k)("rechnungswerk", "Hinweis zur E-Rechnung"),
						text: U(k)("rechnungswerk", "Es ist weder eine USt-IdNr. noch eine Registernummer hinterlegt. Die Rechnung ist steuerlich in Ordnung, Prüfprogramme beim Empfänger melden aber einen Fehler und können sie zurückweisen.")
					}, null, 8, ["heading", "text"])) : Y("", !0)]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(qp, {
					open: A.value === "delete",
					name: d.value ? U(k)("rechnungswerk", "Angebot löschen") : U(k)("rechnungswerk", "Entwurf löschen"),
					message: d.value ? U(k)("rechnungswerk", "Diesen Angebots-Entwurf wirklich löschen?") : U(k)("rechnungswerk", "Diesen Entwurf wirklich löschen?"),
					confirmLabel: U(k)("rechnungswerk", "Löschen"),
					destructive: "",
					onClose: t[40] ||= (e) => A.value = null,
					onConfirm: bt
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(qp, {
					open: A.value === "cancel",
					name: U(k)("rechnungswerk", "Rechnung stornieren"),
					message: U(k)("rechnungswerk", "Es wird ein Stornobeleg erstellt und diese Rechnung als storniert markiert. Fortfahren?"),
					confirmLabel: U(k)("rechnungswerk", "Stornorechnung erstellen"),
					destructive: "",
					onClose: t[41] ||= (e) => A.value = null,
					onConfirm: K
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(qp, {
					open: A.value === "convert",
					name: U(k)("rechnungswerk", "In Rechnung übernehmen"),
					message: U(k)("rechnungswerk", "Aus diesem Angebot wird ein neuer Rechnungs-Entwurf mit denselben Positionen erstellt. Das Angebot wird als „übernommen“ markiert. Fortfahren?"),
					confirmLabel: U(k)("rechnungswerk", "Rechnung erstellen"),
					onClose: t[42] ||= (e) => A.value = null,
					onConfirm: _t
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(qp, {
					open: A.value === "revise",
					name: U(k)("rechnungswerk", "Angebot revidieren"),
					message: U(k)("rechnungswerk", "Es wird eine überarbeitbare Kopie als neue Angebots-Revision erstellt. Beim Festschreiben erhält sie eine Revisionsnummer (z. B. AN-…-1) und dieses Angebot wird als „revidiert“ markiert. Fortfahren?"),
					confirmLabel: U(k)("rechnungswerk", "Revision erstellen"),
					onClose: t[43] ||= (e) => A.value = null,
					onConfirm: W
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(qp, {
					open: A.value === "leave",
					name: U(k)("rechnungswerk", "Ungespeicherte Änderungen"),
					message: U(k)("rechnungswerk", "Deine Änderungen sind noch nicht gespeichert. Wenn du die Seite verlässt, gehen sie verloren."),
					cancelLabel: U(k)("rechnungswerk", "Weiter bearbeiten"),
					confirmLabel: U(k)("rechnungswerk", "Verwerfen"),
					destructive: "",
					onClose: t[44] ||= (e) => $e(!1),
					onConfirm: t[45] ||= (e) => $e(!0)
				}, null, 8, [
					"open",
					"name",
					"message",
					"cancelLabel",
					"confirmLabel"
				]),
				L(Um, {
					open: se.value,
					invoice: x.value,
					defaultBody: Pe.value,
					saving: ae.value,
					kind: d.value ? "quote" : "invoice",
					onClose: t[46] ||= (e) => se.value = !1,
					onSend: yt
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
					"onUpdate:open": rt
				}, {
					default: N(() => [le.value ? (X(), H("iframe", {
						key: 0,
						src: le.value,
						class: "preview-frame",
						title: U(k)("rechnungswerk", "Vorschau (Entwurf)")
					}, null, 8, g1)) : Y("", !0)]),
					_: 1
				}, 8, ["open", "name"])
			]);
		};
	}
}), [["__scopeId", "data-v-f109d6f7"]]), v1 = { class: "rw-view" }, y1 = { class: "rw-view__head" }, b1 = { key: 2 }, x1 = { class: "rw-filterbar" }, S1 = ["onClick"], C1 = { class: "rw-chip__n" }, w1 = { class: "rw-table-wrap" }, T1 = { class: "rw-table" }, E1 = { class: "num" }, D1 = ["onClick"], O1 = { class: "rw-status-cell" }, k1 = { class: "rw-qstatus-text" }, A1 = { class: "rw-nowrap" }, j1 = { class: "num" }, M1 = { class: "rw-col-actions" }, N1 = { class: "rw-actions" }, P1 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "QuotesView",
	setup(e) {
		let t = Kr(), r = zh(), i = T(""), a = [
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
		], o = T("all"), s = (e) => e.quoteStatus === "open" || e.quoteStatus === "expired", c = M(() => {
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
			draft: ml,
			open: Ml,
			expired: Wl,
			accepted: El,
			rejected: bl,
			converted: wf,
			superseded: Af
		}, m = (e) => e ? f[e] ?? ml : ml, h = (e) => e ? k("rechnungswerk", zu[e] ?? e) : "";
		function g(e) {
			return e ? (e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e)).toLocaleDateString() : "—";
		}
		Ht(() => {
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
			Lh(e);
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
				i.value = e.message ?? k("rechnungswerk", "Übernahme fehlgeschlagen");
			}
		}
		return (e, t) => (X(), H("div", v1, [
			n("div", y1, [n("h2", null, G(U(k)("rechnungswerk", "Angebote")), 1), L(U(B), {
				variant: "primary",
				onClick: _
			}, {
				icon: N(() => [L(Xc, { size: 20 })]),
				default: N(() => [V(" " + G(U(k)("rechnungswerk", "Neues Angebot")), 1)]),
				_: 1
			})]),
			i.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : Y("", !0),
			!U(r).loading && U(r).quotes.length === 0 ? (X(), R(U(_e), {
				key: 1,
				name: U(k)("rechnungswerk", "Noch keine Angebote"),
				description: U(k)("rechnungswerk", "Lege dein erstes Angebot an.")
			}, {
				icon: N(() => [L($a, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : U(r).quotes.length > 0 ? (X(), H("div", b1, [n("div", x1, [(X(), H(F, null, u(a, (e) => n("button", {
				key: e.key,
				class: J(["rw-chip", { "rw-chip--active": o.value === e.key }]),
				onClick: (t) => o.value = e.key
			}, [V(G(U(k)("rechnungswerk", e.label)) + " ", 1), n("span", C1, G(c.value[e.key]), 1)], 10, S1)), 64))]), n("div", w1, [n("table", T1, [n("thead", null, [n("tr", null, [
				n("th", null, G(U(k)("rechnungswerk", "Status")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Nummer")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Empfänger")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Datum")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Gültig bis")), 1),
				n("th", E1, G(U(k)("rechnungswerk", "Brutto")), 1),
				t[0] ||= n("th", { class: "rw-col-actions" }, null, -1)
			])]), n("tbody", null, [(X(!0), H(F, null, u(l.value, (e) => (X(), H("tr", {
				key: e.id,
				class: J(["rw-row-clickable", { "rw-row--overdue": e.quoteStatus === "expired" }]),
				onClick: (t) => v(e.id)
			}, [
				n("td", null, [n("span", O1, [(X(), R(p(m(e.quoteStatus)), {
					size: 20,
					class: J(["rw-sicon", `rw-qsicon--${e.quoteStatus}`]),
					title: h(e.quoteStatus)
				}, null, 8, ["class", "title"])), n("span", k1, G(h(e.quoteStatus)), 1)])]),
				n("td", A1, G(e.number ?? U(k)("rechnungswerk", "(Entwurf)")), 1),
				n("td", null, G(e.recipientName ?? "—"), 1),
				n("td", null, G(g(e.issueDate ?? e.createdAt)), 1),
				n("td", null, [n("span", { class: J({ "rw-amt-overdue": e.quoteStatus === "expired" }) }, G(g(e.validUntil)), 3)]),
				n("td", j1, G(U(ad)(e.totalCents)), 1),
				n("td", M1, [n("div", N1, [d(e) ? (X(), R(U(B), {
					key: 0,
					variant: "tertiary",
					"aria-label": U(k)("rechnungswerk", "In Rechnung übernehmen"),
					title: U(k)("rechnungswerk", "In Rechnung übernehmen"),
					onClick: Fe((t) => b(e.id), ["stop"])
				}, {
					icon: N(() => [L(wf, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])) : Y("", !0), e.status === "draft" ? Y("", !0) : (X(), R(U(B), {
					key: 1,
					variant: "tertiary",
					"aria-label": U(k)("rechnungswerk", "PDF herunterladen"),
					title: U(k)("rechnungswerk", "PDF herunterladen"),
					onClick: Fe((t) => y(e.id), ["stop"])
				}, {
					icon: N(() => [L(nl, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				]))])])
			], 10, D1))), 128))])])])])) : Y("", !0)
		]));
	}
}), [["__scopeId", "data-v-c26e3d67"]]), F1 = {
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
}, I1 = ["aria-hidden", "aria-label"], L1 = [
	"fill",
	"width",
	"height"
], R1 = { key: 0 };
function z1(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-left-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", R1, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" }, null, -1)], 8, L1))], 16, I1);
}
var B1 = /*#__PURE__*/ Q(F1, [["render", z1]]), V1 = {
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
}, H1 = ["aria-hidden", "aria-label"], U1 = [
	"fill",
	"width",
	"height"
], W1 = { key: 0 };
function G1(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", W1, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" }, null, -1)], 8, U1))], 16, H1);
}
var K1 = /*#__PURE__*/ Q(V1, [["render", G1]]), q1 = {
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
}, J1 = ["aria-hidden", "aria-label"], Y1 = [
	"fill",
	"width",
	"height"
], X1 = { key: 0 };
function Z1(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-delimited-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", X1, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2M15 16L13 20H10L12 16H9V11H15V16M13 9V3.5L18.5 9H13Z" }, null, -1)], 8, Y1))], 16, J1);
}
var Q1 = /*#__PURE__*/ Q(q1, [["render", Z1]]), $1 = {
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
}, e0 = ["aria-hidden", "aria-label"], t0 = [
	"fill",
	"width",
	"height"
], n0 = { key: 0 };
function r0(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-pdf-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", n0, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z" }, null, -1)], 8, t0))], 16, e0);
}
var i0 = /*#__PURE__*/ Q($1, [["render", r0]]), a0 = (e) => "?" + new URLSearchParams({
	from: e.from,
	to: e.to,
	basis: e.basis
}).toString(), o0 = (e) => Gs("/reports" + a0(e)), s0 = (e, t) => {
	let n = document.createElement("a");
	n.href = Us(`/reports/${e}`) + a0(t), n.download = "", n.rel = "noopener", n.style.display = "none", document.body.appendChild(n), n.click(), n.remove();
};
// src/utils/reportPeriod.ts
function c0(e) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${String(e.getFullYear()).padStart(4, "0")}-${t}-${n}`;
}
function l0(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r, 12);
}
function u0(e, t) {
	let n = t.getFullYear(), r = t.getMonth();
	switch (e) {
		case "year": return {
			from: c0(new Date(n, 0, 1, 12)),
			to: c0(new Date(n, 11, 31, 12))
		};
		case "quarter": {
			let e = r - r % 3;
			return {
				from: c0(new Date(n, e, 1, 12)),
				to: c0(new Date(n, e + 3, 0, 12))
			};
		}
		case "month": return {
			from: c0(new Date(n, r, 1, 12)),
			to: c0(new Date(n, r + 1, 0, 12))
		};
		case "week": {
			let e = (t.getDay() + 6) % 7, i = new Date(n, r, t.getDate() - e, 12), a = new Date(i.getFullYear(), i.getMonth(), i.getDate() + 6, 12);
			return {
				from: c0(i),
				to: c0(a)
			};
		}
	}
}
function d0(e, t, n) {
	let r = l0(t.from);
	switch (e) {
		case "year": return u0(e, new Date(r.getFullYear() + n, 0, 1, 12));
		case "quarter": return u0(e, new Date(r.getFullYear(), r.getMonth() + 3 * n, 1, 12));
		case "month": return u0(e, new Date(r.getFullYear(), r.getMonth() + n, 1, 12));
		case "week": return u0(e, new Date(r.getFullYear(), r.getMonth(), r.getDate() + 7 * n, 12));
	}
}
function f0(e) {
	let t = new Date(e.getFullYear(), e.getMonth(), e.getDate() + 3 - (e.getDay() + 6) % 7, 12), n = t.getFullYear(), r = new Date(n, 0, 1, 12), i = Math.round((t.getTime() - r.getTime()) / 864e5);
	return {
		week: Math.floor(i / 7) + 1,
		year: n
	};
}
function p0(e) {
	return Math.floor(e.getMonth() / 3) + 1;
}
// src/views/ReportsView.vue?vue&type=script&setup=true&lang.ts
var m0 = { class: "rw-view" }, h0 = { class: "rw-view__head" }, g0 = { class: "rw-toolbar" }, _0 = ["aria-label"], v0 = ["aria-pressed", "onClick"], y0 = ["aria-label"], b0 = ["aria-pressed", "onClick"], x0 = {
	key: 0,
	class: "rw-toolbar__nav"
}, S0 = ["aria-label"], C0 = ["aria-label"], w0 = {
	key: 1,
	class: "rw-toolbar__nav"
}, T0 = {
	class: "rw-period",
	"aria-live": "polite"
}, E0 = { class: "rw-period__label" }, D0 = { class: "rw-hint" }, O0 = { class: "rw-hint" }, k0 = ["aria-busy"], A0 = { class: "rw-kpi" }, j0 = { class: "rw-kpi__lab" }, M0 = { class: "rw-kpi__num" }, N0 = { class: "rw-kpi" }, P0 = { class: "rw-kpi__lab" }, F0 = { class: "rw-kpi__num" }, I0 = { class: "rw-kpi" }, L0 = { class: "rw-kpi__lab" }, R0 = { class: "rw-kpi__num" }, z0 = { class: "rw-kpi" }, B0 = { class: "rw-kpi__lab" }, V0 = { class: "rw-kpi__num" }, H0 = ["aria-busy"], U0 = { class: "rw-section" }, W0 = { class: "rw-table-wrap" }, G0 = { class: "rw-table" }, K0 = { class: "num" }, q0 = { class: "num" }, J0 = { class: "num" }, Y0 = { class: "num" }, X0 = { class: "num" }, Z0 = { class: "num" }, Q0 = { class: "rw-report-sum" }, $0 = { class: "num" }, ev = { class: "num" }, tv = { class: "num" }, nv = {
	key: 0,
	class: "rw-section"
}, rv = { class: "rw-table-wrap" }, iv = { class: "rw-table" }, av = { class: "num" }, ov = { class: "num" }, sv = { class: "num" }, cv = { class: "num" }, lv = { class: "num" }, uv = { class: "num" }, dv = { class: "num" }, fv = { class: "num" }, pv = { class: "rw-section" }, mv = { class: "rw-table-wrap" }, hv = { class: "rw-table" }, gv = { class: "num" }, _v = { class: "num" }, vv = { class: "num" }, yv = ["onClick"], bv = {
	key: 0,
	class: "rw-pill"
}, xv = {
	key: 1,
	class: "rw-pill"
}, Sv = {
	key: 0,
	class: "rw-subline"
}, Cv = { class: "num" }, wv = { class: "num" }, Tv = { class: "num" }, Ev = /* @__PURE__ */ W({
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
		}], i = Kr(), a = Yu(), o = T(/* @__PURE__ */ new Date()), s = T("year"), c = T("issue"), l = T(u0("year", o.value)), d = T(l.value.from), p = T(l.value.to), m = T(null), h = T(!1), g = T(""), _ = M(() => s.value === "custom" ? !d.value || !p.value || d.value > p.value ? null : {
			from: d.value,
			to: p.value,
			basis: c.value
		} : {
			...l.value,
			basis: c.value
		}), v = M(() => s.value === "custom" && !!d.value && !!p.value && d.value > p.value), y = M(() => _.value !== null && !!m.value && m.value.rows.length > 0);
		function b(e) {
			e === "custom" ? s.value !== "custom" && (d.value = l.value.from, p.value = l.value.to) : l.value = u0(e, o.value), s.value = e;
		}
		function ee(e) {
			s.value !== "custom" && (l.value = d0(s.value, l.value, e));
		}
		let x = M(() => s.value === "custom" || l.value.from === u0(s.value, o.value).from), S = (e) => l0(e).toLocaleDateString();
		function te(e) {
			return l0(`${e}-01`).toLocaleDateString(void 0, {
				month: "long",
				year: "numeric"
			});
		}
		let ne = M(() => {
			let e = l0(l.value.from);
			switch (s.value) {
				case "year": return String(e.getFullYear());
				case "quarter": return k("rechnungswerk", "{quarter}. Quartal {year}", {
					quarter: String(p0(e)),
					year: String(e.getFullYear())
				});
				case "month": return te(l.value.from.slice(0, 7));
				case "week": {
					let { week: t, year: n } = f0(e);
					return k("rechnungswerk", "KW {week}/{year}", {
						week: String(t),
						year: String(n)
					});
				}
				default: return "";
			}
		}), re = M(() => `${S(l.value.from)} – ${S(l.value.to)}`), w = M(() => c.value === "payment" ? k("rechnungswerk", "Was im Zeitraum bezahlt wurde (Ist-Versteuerung, EÜR).") : k("rechnungswerk", "Was im Zeitraum in Rechnung gestellt wurde, Stornos abgezogen.")), E = M(() => c.value === "payment" ? k("rechnungswerk", "In diesem Zeitraum ist keine Rechnung als bezahlt markiert.") : k("rechnungswerk", "In diesem Zeitraum wurde keine Rechnung festgeschrieben.")), D = 0;
		async function ae() {
			let e = _.value;
			if (e === null) return;
			let t = ++D;
			h.value = !0, g.value = "";
			try {
				let n = await o0(e);
				t === D && (m.value = n);
			} catch (e) {
				t === D && (m.value = null, g.value = e.message ?? k("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				t === D && (h.value = !1);
			}
		}
		Ht(async () => {
			try {
				await a.fetch();
			} catch {}
			let e = a.settings?.today;
			e && (o.value = l0(e), s.value !== "custom" && (l.value = u0(s.value, o.value))), C(_, ae), await ae();
		});
		function oe(e) {
			_.value !== null && s0(e, _.value);
		}
		function se(e) {
			i.push({
				name: "invoice-detail",
				params: { id: String(e) }
			});
		}
		return (e, i) => (X(), H("div", m0, [
			n("div", h0, [n("h2", null, G(U(k)("rechnungswerk", "Auswertung")), 1), L(U(de), {
				menuName: U(k)("rechnungswerk", "Exportieren"),
				disabled: !y.value
			}, {
				icon: N(() => [L(nl, { size: 20 })]),
				default: N(() => [L(U(ie), {
					closeAfterClick: !0,
					onClick: i[0] ||= (e) => oe("csv")
				}, {
					icon: N(() => [L(Q1, { size: 20 })]),
					default: N(() => [V(" " + G(U(k)("rechnungswerk", "Als CSV")), 1)]),
					_: 1
				}), L(U(ie), {
					closeAfterClick: !0,
					onClick: i[1] ||= (e) => oe("pdf")
				}, {
					icon: N(() => [L(i0, { size: 20 })]),
					default: N(() => [V(" " + G(U(k)("rechnungswerk", "Als PDF")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, ["menuName", "disabled"])]),
			n("div", g0, [
				n("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": U(k)("rechnungswerk", "Zeitraum")
				}, [(X(), H(F, null, u(t, (e) => n("button", {
					key: e.key,
					type: "button",
					class: J(["rw-seg__btn", { active: s.value === e.key }]),
					"aria-pressed": s.value === e.key,
					onClick: (t) => b(e.key)
				}, G(U(k)("rechnungswerk", e.label)), 11, v0)), 64))], 8, _0),
				n("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": U(k)("rechnungswerk", "Grundlage")
				}, [(X(), H(F, null, u(r, (e) => n("button", {
					key: e.key,
					type: "button",
					class: J(["rw-seg__btn", { active: c.value === e.key }]),
					"aria-pressed": c.value === e.key,
					onClick: (t) => c.value = e.key
				}, G(U(k)("rechnungswerk", e.label)), 11, b0)), 64))], 8, y0),
				s.value === "custom" ? (X(), H("div", x0, [
					Z(n("input", {
						"onUpdate:modelValue": i[2] ||= (e) => d.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": U(k)("rechnungswerk", "Von")
					}, null, 8, S0), [[O, d.value]]),
					i[7] ||= n("span", null, "–", -1),
					Z(n("input", {
						"onUpdate:modelValue": i[3] ||= (e) => p.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": U(k)("rechnungswerk", "Bis")
					}, null, 8, C0), [[O, p.value]])
				])) : (X(), H("div", w0, [
					L(U(B), {
						variant: "tertiary",
						"aria-label": U(k)("rechnungswerk", "Vorheriger Zeitraum"),
						title: U(k)("rechnungswerk", "Vorheriger Zeitraum"),
						onClick: i[4] ||= (e) => ee(-1)
					}, {
						icon: N(() => [L(B1, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					n("div", T0, [n("span", E0, G(ne.value), 1), n("span", D0, G(re.value), 1)]),
					L(U(B), {
						variant: "tertiary",
						"aria-label": U(k)("rechnungswerk", "Nächster Zeitraum"),
						title: U(k)("rechnungswerk", "Nächster Zeitraum"),
						onClick: i[5] ||= (e) => ee(1)
					}, {
						icon: N(() => [L(K1, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					x.value ? Y("", !0) : (X(), R(U(B), {
						key: 0,
						variant: "tertiary",
						onClick: i[6] ||= (e) => b(s.value)
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Heute")), 1)]),
						_: 1
					}))
				]))
			]),
			n("p", O0, G(w.value), 1),
			c.value === "payment" ? (X(), R(U($), {
				key: 0,
				type: "info",
				text: U(k)("rechnungswerk", "Hier zählen nur Rechnungen, die als bezahlt markiert sind. Ohne gepflegtes Zahldatum fehlt eine Rechnung in dieser Ansicht.")
			}, null, 8, ["text"])) : Y("", !0),
			v.value ? (X(), R(U($), {
				key: 1,
				type: "warning",
				text: U(k)("rechnungswerk", "Der Beginn des Zeitraums liegt nach seinem Ende.")
			}, null, 8, ["text"])) : Y("", !0),
			g.value ? (X(), R(U($), {
				key: 2,
				type: "error",
				text: g.value
			}, null, 8, ["text"])) : Y("", !0),
			h.value && !m.value ? (X(), R(U(f), {
				key: 3,
				size: 44,
				class: "rw-report-loading"
			})) : Y("", !0),
			m.value ? (X(), H(F, { key: 4 }, [n("div", {
				class: J(["rw-kpis", { "rw-report--stale": h.value || v.value }]),
				"aria-busy": h.value
			}, [
				n("div", A0, [n("div", j0, G(U(k)("rechnungswerk", "Netto")), 1), n("div", M0, G(U(ad)(m.value.totals.netCents)), 1)]),
				n("div", N0, [n("div", P0, G(U(k)("rechnungswerk", "USt")), 1), n("div", F0, G(U(ad)(m.value.totals.taxCents)), 1)]),
				n("div", I0, [n("div", L0, G(U(k)("rechnungswerk", "Brutto")), 1), n("div", R0, G(U(ad)(m.value.totals.grossCents)), 1)]),
				n("div", z0, [n("div", B0, G(U(k)("rechnungswerk", "Belege")), 1), n("div", V0, G(m.value.totals.count), 1)])
			], 10, k0), m.value.rows.length === 0 ? (X(), R(U(_e), {
				key: 0,
				name: U(k)("rechnungswerk", "Keine Belege im Zeitraum."),
				description: E.value
			}, {
				icon: N(() => [L(Ao, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : (X(), H("div", {
				key: 1,
				class: J({ "rw-report--stale": h.value || v.value }),
				"aria-busy": h.value
			}, [
				n("section", U0, [n("h3", null, G(U(k)("rechnungswerk", "Nach Steuersatz")), 1), n("div", W0, [n("table", G0, [n("thead", null, [n("tr", null, [
					n("th", null, G(U(k)("rechnungswerk", "Steuerfall")), 1),
					n("th", K0, G(U(k)("rechnungswerk", "Netto")), 1),
					n("th", q0, G(U(k)("rechnungswerk", "USt")), 1),
					n("th", J0, G(U(k)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(X(!0), H(F, null, u(m.value.taxGroups, (e) => (X(), H("tr", { key: `${e.category}:${e.rateBp}` }, [
					n("td", null, G(e.label), 1),
					n("td", Y0, G(U(ad)(e.netCents)), 1),
					n("td", X0, G(U(ad)(e.taxCents)), 1),
					n("td", Z0, G(U(ad)(e.netCents + e.taxCents)), 1)
				]))), 128)), n("tr", Q0, [
					n("td", null, G(U(k)("rechnungswerk", "Summe")), 1),
					n("td", $0, G(U(ad)(m.value.totals.netCents)), 1),
					n("td", ev, G(U(ad)(m.value.totals.taxCents)), 1),
					n("td", tv, G(U(ad)(m.value.totals.grossCents)), 1)
				])])])])]),
				m.value.months.length > 1 ? (X(), H("section", nv, [n("h3", null, G(U(k)("rechnungswerk", "Nach Monat")), 1), n("div", rv, [n("table", iv, [n("thead", null, [n("tr", null, [
					n("th", null, G(U(k)("rechnungswerk", "Monat")), 1),
					n("th", av, G(U(k)("rechnungswerk", "Belege")), 1),
					n("th", ov, G(U(k)("rechnungswerk", "Netto")), 1),
					n("th", sv, G(U(k)("rechnungswerk", "USt")), 1),
					n("th", cv, G(U(k)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(X(!0), H(F, null, u(m.value.months, (e) => (X(), H("tr", { key: e.month }, [
					n("td", null, G(te(e.month)), 1),
					n("td", lv, G(e.count), 1),
					n("td", uv, G(U(ad)(e.netCents)), 1),
					n("td", dv, G(U(ad)(e.taxCents)), 1),
					n("td", fv, G(U(ad)(e.grossCents)), 1)
				]))), 128))])])])])) : Y("", !0),
				n("section", pv, [n("h3", null, G(U(k)("rechnungswerk", "Belege")), 1), n("div", mv, [n("table", hv, [n("thead", null, [n("tr", null, [
					n("th", null, G(c.value === "payment" ? U(k)("rechnungswerk", "Zahldatum") : U(k)("rechnungswerk", "Rechnungsdatum")), 1),
					n("th", null, G(U(k)("rechnungswerk", "Nummer")), 1),
					n("th", null, G(U(k)("rechnungswerk", "Empfänger")), 1),
					n("th", gv, G(U(k)("rechnungswerk", "Netto")), 1),
					n("th", _v, G(U(k)("rechnungswerk", "USt")), 1),
					n("th", vv, G(U(k)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(X(!0), H(F, null, u(m.value.rows, (e) => (X(), H("tr", {
					key: e.id,
					class: "rw-row-clickable",
					onClick: (t) => se(e.id)
				}, [
					n("td", null, G(S(e.date)), 1),
					n("td", null, [V(G(e.number) + " ", 1), e.invoiceType === "cancellation" ? (X(), H("span", bv, G(U(k)("rechnungswerk", "Storno")), 1)) : e.status === "cancelled" ? (X(), H("span", xv, G(U(k)("rechnungswerk", "Storniert")), 1)) : Y("", !0)]),
					n("td", null, [V(G(e.recipientName ?? "—") + " ", 1), e.taxLabel ? (X(), H("div", Sv, G(e.taxLabel), 1)) : Y("", !0)]),
					n("td", Cv, G(U(ad)(e.netCents)), 1),
					n("td", wv, G(U(ad)(e.taxCents)), 1),
					n("td", Tv, G(U(ad)(e.grossCents)), 1)
				], 8, yv))), 128))])])])])
			], 10, H0))], 64)) : Y("", !0)
		]));
	}
}), Dv = { class: "product-modal" }, Ov = { class: "field" }, kv = { class: "field" }, Av = { class: "field-row" }, jv = { class: "field" }, Mv = ["value"], Nv = { class: "field" }, Pv = { class: "field" }, Fv = ["value"], Iv = { class: "field" }, Lv = ["placeholder"], Rv = { class: "hint" }, zv = { class: "actions" }, Bv = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "ProductEditModal",
	props: {
		open: { type: Boolean },
		product: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = Yu(), i = e, a = t, o = T(null), s = Ct({
			name: "",
			description: "",
			defaultUnitCode: "C62",
			defaultUnitLabel: "",
			defaultTaxRateBp: 1900
		}), c = T("0,00");
		function l() {
			$u(c.value) !== null && (c.value = nd(rd(c.value)));
		}
		let d = M(() => i.product ? k("rechnungswerk", "Produkt bearbeiten") : k("rechnungswerk", "Produkt anlegen")), f = M(() => s.name.trim() !== "");
		C(() => i.open, (e) => {
			if (!e) return;
			let t = i.product;
			s.name = t?.name ?? "", s.description = t?.description ?? "", s.defaultUnitCode = t?.defaultUnitCode ?? "C62", s.defaultUnitLabel = t?.defaultUnitLabel ?? "", s.defaultTaxRateBp = t?.defaultTaxRateBp ?? 1900, c.value = nd(t?.defaultPriceE4 ?? 0), mt(() => o.value?.focus());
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
		return (t, i) => e.open ? (X(), R(U(Vt), {
			key: 0,
			name: d.value,
			onKeydown: i[7] ||= E((e) => U(ec)(e, () => t.$emit("close")), ["esc"]),
			onClose: i[8] ||= (e) => t.$emit("close")
		}, {
			default: N(() => [n("div", Dv, [
				n("h2", null, G(d.value), 1),
				n("label", Ov, [n("span", null, G(U(k)("rechnungswerk", "Name")) + " *", 1), Z(n("input", {
					ref_key: "nameInput",
					ref: o,
					"onUpdate:modelValue": i[0] ||= (e) => s.name = e,
					class: "input",
					type: "text"
				}, null, 512), [[O, s.name]])]),
				n("label", kv, [n("span", null, G(U(k)("rechnungswerk", "Beschreibung")), 1), Z(n("textarea", {
					"onUpdate:modelValue": i[1] ||= (e) => s.description = e,
					class: "input",
					rows: "2"
				}, null, 512), [[O, s.description]])]),
				n("div", Av, [
					n("label", jv, [n("span", null, G(U(k)("rechnungswerk", "Einheit")), 1), Z(n("select", {
						"onUpdate:modelValue": i[2] ||= (e) => s.defaultUnitCode = e,
						class: "input"
					}, [(X(!0), H(F, null, u(U(ju), (e) => (X(), H("option", {
						key: e,
						value: e
					}, G(U(k)("rechnungswerk", U(Mu)[e])), 9, Mv))), 128))], 512), [[S, s.defaultUnitCode]])]),
					n("label", Nv, [n("span", null, G(U(k)("rechnungswerk", "Standard-Preis (€)")), 1), Z(n("input", {
						"onUpdate:modelValue": i[3] ||= (e) => c.value = e,
						class: "input",
						type: "text",
						inputmode: "decimal",
						onBlur: l
					}, null, 544), [[O, c.value]])]),
					n("label", Pv, [n("span", null, G(U(k)("rechnungswerk", "USt-Satz")), 1), Z(n("select", {
						"onUpdate:modelValue": i[4] ||= (e) => s.defaultTaxRateBp = e,
						class: "input"
					}, [(X(!0), H(F, null, u(U(r).rateOptions(s.defaultTaxRateBp), (e) => (X(), H("option", {
						key: e.rateBp,
						value: e.rateBp
					}, G(U(od)(e.rateBp)), 9, Fv))), 128))], 512), [[
						S,
						s.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])
				]),
				n("label", Iv, [
					n("span", null, G(U(k)("rechnungswerk", "Eigene Einheit (optional)")), 1),
					Z(n("input", {
						"onUpdate:modelValue": i[5] ||= (e) => s.defaultUnitLabel = e,
						class: "input",
						type: "text",
						maxlength: "64",
						placeholder: U(k)("rechnungswerk", "z. B. Personen, Sitzung")
					}, null, 8, Lv), [[O, s.defaultUnitLabel]]),
					n("span", Rv, G(U(k)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF. In der E-Rechnung wird die Einheit generisch (Stück) abgebildet, damit sie gültig bleibt.")), 1)
				]),
				n("div", zv, [L(U(B), { onClick: i[6] ||= (e) => t.$emit("close") }, {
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
		}, 8, ["name"])) : Y("", !0);
	}
}), [["__scopeId", "data-v-03ba6684"]]), Vv = { class: "rw-view" }, Hv = { class: "rw-view__head" }, Uv = {
	key: 2,
	class: "rw-table-wrap"
}, Wv = { class: "rw-table" }, Gv = { class: "num" }, Kv = { class: "num" }, qv = ["onClick"], Jv = {
	key: 0,
	class: "rw-muted"
}, Yv = { class: "num" }, Xv = { class: "num" }, Zv = { class: "rw-col-actions" }, Qv = { class: "rw-actions" }, $v = /* @__PURE__ */ W({
	__name: "ProductsView",
	setup(e) {
		let t = Wh(), r = T(!1), i = T(null), a = T(null), o = T(""), s = (e) => Mu[e] ?? e;
		function c(e, t) {
			let n = e.message ?? t;
			o.value = n, console.error("[rechnungswerk] products:", e);
		}
		Ht(() => {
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
		return (e, c) => (X(), H("div", Vv, [
			n("div", Hv, [n("h2", null, G(U(k)("rechnungswerk", "Produkte")), 1), L(U(B), {
				variant: "primary",
				onClick: l
			}, {
				icon: N(() => [L(Xc, { size: 20 })]),
				default: N(() => [V(" " + G(U(k)("rechnungswerk", "Produkt anlegen")), 1)]),
				_: 1
			})]),
			o.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : Y("", !0),
			!U(t).loading && U(t).products.length === 0 ? (X(), R(U(_e), {
				key: 1,
				name: U(k)("rechnungswerk", "Noch keine Produkte"),
				description: U(k)("rechnungswerk", "Pflege wiederkehrende Leistungen, um sie schnell in Rechnungen zu übernehmen.")
			}, {
				icon: N(() => [L(fo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : U(t).products.length > 0 ? (X(), H("div", Uv, [n("table", Wv, [n("thead", null, [n("tr", null, [
				n("th", null, G(U(k)("rechnungswerk", "Name")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Einheit")), 1),
				n("th", Gv, G(U(k)("rechnungswerk", "Preis")), 1),
				n("th", Kv, G(U(k)("rechnungswerk", "USt")), 1),
				c[2] ||= n("th", { class: "num" }, null, -1)
			])]), n("tbody", null, [(X(!0), H(F, null, u(U(t).products, (e) => (X(), H("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => d(e)
			}, [
				n("td", null, [V(G(e.name) + " ", 1), e.description ? (X(), H("div", Jv, G(e.description), 1)) : Y("", !0)]),
				n("td", null, G(e.defaultUnitLabel || U(k)("rechnungswerk", s(e.defaultUnitCode))), 1),
				n("td", Yv, G(U(id)(e.defaultPriceE4)), 1),
				n("td", Xv, G(U(od)(e.defaultTaxRateBp)), 1),
				n("td", Zv, [n("div", Qv, [L(U(B), {
					variant: "tertiary",
					"aria-label": U(k)("rechnungswerk", "Löschen"),
					title: U(k)("rechnungswerk", "Löschen"),
					onClick: Fe((t) => p(e), ["stop"])
				}, {
					icon: N(() => [L($d, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, qv))), 128))])])])) : Y("", !0),
			L(Bv, {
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
			L(qp, {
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
}), ey = {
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
}, ty = ["aria-hidden", "aria-label"], ny = [
	"fill",
	"width",
	"height"
], ry = { key: 0 };
function iy(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon star-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", ry, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z" }, null, -1)], 8, ny))], 16, ty);
}
var ay = /*#__PURE__*/ Q(ey, [["render", iy]]), oy = { class: "snippet-modal" }, sy = { class: "field" }, cy = ["placeholder"], ly = { class: "field-row" }, uy = { class: "field" }, dy = ["value"], fy = { class: "field" }, py = ["value"], my = { class: "field" }, hy = { class: "hint" }, gy = { class: "actions" }, _y = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
		}), l = M(() => a.snippet ? k("rechnungswerk", "Textbaustein bearbeiten") : k("rechnungswerk", "Textbaustein anlegen")), d = M(() => c.label.trim() !== "");
		C(() => a.open, (e) => {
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
		return (t, a) => e.open ? (X(), R(U(Vt), {
			key: 0,
			name: l.value,
			onKeydown: a[6] ||= E((e) => U(ec)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[7] ||= (e) => t.$emit("close")
		}, {
			default: N(() => [n("div", oy, [
				n("h2", null, G(l.value), 1),
				n("label", sy, [n("span", null, G(U(k)("rechnungswerk", "Name")) + " *", 1), Z(n("input", {
					ref_key: "nameInput",
					ref: s,
					"onUpdate:modelValue": a[0] ||= (e) => c.label = e,
					class: "input",
					type: "text",
					placeholder: U(k)("rechnungswerk", "z. B. Neukunde, Mahnfreundlich")
				}, null, 8, cy), [[O, c.label]])]),
				n("div", ly, [n("label", uy, [n("span", null, G(U(k)("rechnungswerk", "Dokument")), 1), Z(n("select", {
					"onUpdate:modelValue": a[1] ||= (e) => c.docType = e,
					class: "input"
				}, [(X(), H(F, null, u(r, (e) => n("option", {
					key: e,
					value: e
				}, G(U(k)("rechnungswerk", U(Fu)[e])), 9, dy)), 64))], 512), [[S, c.docType]])]), n("label", fy, [n("span", null, G(U(k)("rechnungswerk", "Textbereich")), 1), Z(n("select", {
					"onUpdate:modelValue": a[2] ||= (e) => c.slot = e,
					class: "input"
				}, [(X(), H(F, null, u(i, (e) => n("option", {
					key: e,
					value: e
				}, G(U(k)("rechnungswerk", U(Iu)[e])), 9, py)), 64))], 512), [[S, c.slot]])])]),
				n("label", my, [n("span", null, G(U(k)("rechnungswerk", "Text")), 1), Z(n("textarea", {
					"onUpdate:modelValue": a[3] ||= (e) => c.content = e,
					class: "input",
					rows: "6"
				}, null, 512), [[O, c.content]])]),
				L(U(wt), {
					modelValue: c.isDefault,
					"onUpdate:modelValue": a[4] ||= (e) => c.isDefault = e
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Als Standard für neue Dokumente verwenden")), 1)]),
					_: 1
				}, 8, ["modelValue"]),
				n("p", hy, G(U(k)("rechnungswerk", "Der Standard-Baustein füllt neue Dokumente dieses Typs automatisch vor. Je Dokument und Textbereich gibt es genau einen Standard.")), 1),
				n("div", gy, [L(U(B), { onClick: a[5] ||= (e) => t.$emit("close") }, {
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
		}, 8, ["name"])) : Y("", !0);
	}
}), [["__scopeId", "data-v-b60fbea6"]]), vy = { class: "rw-view" }, yy = { class: "rw-view__head" }, by = { class: "rw-muted rw-intro" }, xy = {
	key: 2,
	class: "rw-snippet-groups"
}, Sy = { class: "rw-snippet-group__head" }, Cy = { class: "rw-table-wrap" }, wy = { class: "rw-table" }, Ty = ["onClick"], Ey = {
	key: 0,
	class: "rw-muted rw-snippet-content"
}, Dy = { class: "rw-snippet-actions" }, Oy = { class: "rw-actions" }, ky = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "TextSnippetsView",
	setup(e) {
		let t = Xh(), r = ["invoice", "quote"], i = ["opening", "closing"], a = M(() => {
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
		Ht(() => {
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
		return (e, r) => (X(), H("div", vy, [
			n("div", yy, [n("h2", null, G(U(k)("rechnungswerk", "Textbausteine")), 1), L(U(B), {
				variant: "primary",
				onClick: f
			}, {
				icon: N(() => [L(Xc, { size: 20 })]),
				default: N(() => [V(" " + G(U(k)("rechnungswerk", "Textbaustein anlegen")), 1)]),
				_: 1
			})]),
			n("p", by, G(U(k)("rechnungswerk", "Pflege wiederverwendbare Anrede-/Einleitungs- und Schlusstexte – getrennt für Rechnungen und Angebote. Beim Anlegen eines Dokuments füllt der jeweilige Standard-Baustein die Texte vor; weitere Bausteine lassen sich im Editor per Klick einfügen.")), 1),
			l.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: l.value
			}, null, 8, ["text"])) : Y("", !0),
			!U(t).loading && U(t).snippets.length === 0 ? (X(), R(U(_e), {
				key: 1,
				name: U(k)("rechnungswerk", "Noch keine Textbausteine"),
				description: U(k)("rechnungswerk", "Lege wiederkehrende Einleitungs- und Schlusstexte an, um sie schnell in Dokumente zu übernehmen.")
			}, {
				icon: N(() => [L(vo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : U(t).snippets.length > 0 ? (X(), H("div", xy, [(X(!0), H(F, null, u(a.value, (e) => (X(), H("section", {
				key: e.key,
				class: "rw-snippet-group"
			}, [n("h3", Sy, [
				V(G(U(k)("rechnungswerk", U(Fu)[e.docType])) + " ", 1),
				r[2] ||= n("span", { class: "rw-snippet-group__sep" }, "–", -1),
				V(" " + G(U(k)("rechnungswerk", U(Iu)[e.slot])), 1)
			]), n("div", Cy, [n("table", wy, [n("tbody", null, [(X(!0), H(F, null, u(e.items, (e) => (X(), H("tr", {
				key: e.id,
				class: "rw-row-clickable rw-snippet-row",
				onClick: (t) => p(e)
			}, [n("td", null, [n("strong", null, G(e.label), 1), e.content ? (X(), H("div", Ey, G(e.content), 1)) : Y("", !0)]), n("td", Dy, [n("div", Oy, [L(U(B), {
				variant: "tertiary",
				"aria-label": e.isDefault ? U(k)("rechnungswerk", "Standard-Vorlage") : U(k)("rechnungswerk", "Als Standard festlegen"),
				title: e.isDefault ? U(k)("rechnungswerk", "Standard-Vorlage") : U(k)("rechnungswerk", "Als Standard festlegen"),
				onClick: Fe((t) => m(e), ["stop"])
			}, {
				icon: N(() => [e.isDefault ? (X(), R(Is, {
					key: 0,
					size: 20,
					class: "rw-star rw-star--active"
				})) : (X(), R(ay, {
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
				icon: N(() => [L($d, { size: 20 })]),
				_: 1
			}, 8, [
				"aria-label",
				"title",
				"onClick"
			])])])], 8, Ty))), 128))])])])]))), 128))])) : Y("", !0),
			L(_y, {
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
			L(qp, {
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
}), [["__scopeId", "data-v-c438c8e2"]]), Ay = {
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
}, jy = ["aria-hidden", "aria-label"], My = [
	"fill",
	"width",
	"height"
], Ny = { key: 0 };
function Py(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon account-arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Ny, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14" }, null, -1)], 8, My))], 16, jy);
}
var Fy = /*#__PURE__*/ Q(Ay, [["render", Py]]), Iy = { class: "rw-mandates" }, Ly = {
	key: 1,
	class: "rw-mandates__wrap"
}, Ry = { class: "rw-mandates__table" }, zy = { class: "rw-mandates__muted" }, By = { class: "rw-mandates__iban" }, Vy = {
	key: 2,
	class: "rw-mandates__muted"
}, Hy = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
				r.value = await Wm(t.customerId), o.value = "";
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
					await Km(e.id), await f();
				} catch (e) {
					o.value = e.message ?? k("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					a.value = !1;
				}
			}
		}
		return C(() => t.customerId, f), Ht(f), (e, t) => (X(), H("div", Iy, [
			o.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : Y("", !0),
			r.value.length > 0 ? (X(), H("div", Ly, [n("table", Ry, [n("thead", null, [n("tr", null, [
				n("th", null, G(U(k)("rechnungswerk", "Referenz")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Art")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Konto")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Unterschrift")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Status")), 1)
			])]), n("tbody", null, [(X(!0), H(F, null, u(r.value, (e) => (X(), H("tr", {
				key: e.id,
				class: J({ "rw-mandates__row--inactive": e.status !== "active" })
			}, [
				n("td", null, G(e.reference), 1),
				n("td", null, [V(G(c(e.scheme)) + " ", 1), n("div", zy, G(e.recurring ? U(k)("rechnungswerk", "wiederkehrend") : U(k)("rechnungswerk", "einmalig")), 1)]),
				n("td", null, [V(G(e.accountHolder) + " ", 1), n("div", By, G(e.ibanMasked), 1)]),
				n("td", null, G(d(e.signedAt)), 1),
				n("td", null, [V(G(l(e.status)) + " ", 1), e.status !== "revoked" && e.status !== "completed" ? (X(), R(U(B), {
					key: 0,
					variant: "tertiary",
					disabled: a.value,
					onClick: (t) => s.value = e
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])) : Y("", !0)])
			], 2))), 128))])])])) : i.value ? (X(), H("p", Vy, G(U(k)("rechnungswerk", "Für diesen Kunden sind keine SEPA-Mandate hinterlegt.")), 1)) : Y("", !0),
			L(qp, {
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
}), [["__scopeId", "data-v-4c6d9efd"]]), Uy = { class: "customer-modal" }, Wy = { class: "form-section" }, Gy = { class: "row" }, Ky = { class: "field" }, qy = { class: "field" }, Jy = { class: "row" }, Yy = { class: "field" }, Xy = { class: "field" }, Zy = { class: "hint" }, Qy = { class: "form-section" }, $y = { class: "field" }, e2 = ["placeholder"], t2 = { class: "hint" }, n2 = { class: "field" }, r2 = { class: "row" }, i2 = { class: "field" }, a2 = { class: "field" }, o2 = { class: "row" }, s2 = { class: "field" }, c2 = { class: "form-section" }, l2 = { class: "row" }, u2 = { class: "field" }, d2 = { class: "field" }, f2 = { class: "field" }, p2 = { class: "form-section" }, m2 = { class: "field" }, h2 = { class: "row" }, g2 = { class: "field" }, _2 = { class: "field" }, v2 = { class: "field" }, y2 = {
	key: 0,
	class: "form-section"
}, b2 = { class: "hint" }, x2 = { class: "form-section" }, S2 = { class: "row" }, C2 = { class: "field" }, w2 = { class: "field" }, T2 = { value: "" }, E2 = ["value"], D2 = { class: "field" }, O2 = { class: "actions" }, k2 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
		let r = Yu(), i = xc(), a = e, o = t, s = T(null), c = () => ({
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
		}), l = Ct(c()), d = T(""), f = T(""), p = M(() => a.customer ? k("rechnungswerk", "Kunde bearbeiten") : k("rechnungswerk", "Kunde anlegen")), m = M(() => {
			let e = l.customerNumber.trim().toLowerCase();
			return e !== "" && (a.takenNumbers ?? []).includes(e);
		}), h = M(() => l.customerNumber.trim() !== "" && l.name.trim() !== "" && !m.value);
		C(() => a.open, (e) => {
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
		return (t, a) => e.open ? (X(), R(U(Vt), {
			key: 0,
			name: p.value,
			onKeydown: a[20] ||= E((e) => U(ec)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[21] ||= (e) => t.$emit("close")
		}, {
			default: N(() => [n("div", Uy, [
				n("h2", null, G(p.value), 1),
				n("div", Wy, [
					n("h3", null, G(U(k)("rechnungswerk", "Stammdaten")), 1),
					n("div", Gy, [n("label", Ky, [n("span", null, G(U(k)("rechnungswerk", "Kundennr.")) + " *", 1), Z(n("input", {
						ref_key: "numberInput",
						ref: s,
						"onUpdate:modelValue": a[0] ||= (e) => l.customerNumber = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.customerNumber]])]), n("label", qy, [n("span", null, G(U(k)("rechnungswerk", "Name / Firma")) + " *", 1), Z(n("input", {
						"onUpdate:modelValue": a[1] ||= (e) => l.name = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.name]])])]),
					m.value ? (X(), R(U($), {
						key: 0,
						type: "error",
						text: U(k)("rechnungswerk", "Die Kundennummer {number} ist bereits vergeben. Bitte eine andere wählen.", { number: l.customerNumber.trim() })
					}, null, 8, ["text"])) : Y("", !0),
					n("div", Jy, [n("label", Yy, [n("span", null, G(U(k)("rechnungswerk", "USt-IdNr.")), 1), Z(n("input", {
						"onUpdate:modelValue": a[2] ||= (e) => l.vatId = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.vatId]])]), n("label", Xy, [
						n("span", null, G(U(k)("rechnungswerk", "Lieferantennummer")), 1),
						Z(n("input", {
							"onUpdate:modelValue": a[3] ||= (e) => l.supplierNumber = e,
							class: "input",
							type: "text"
						}, null, 512), [[O, l.supplierNumber]]),
						n("span", Zy, G(U(k)("rechnungswerk", "Die Nummer, unter der dieser Kunde uns als Lieferanten führt. Erscheint auf Rechnung und Angebot und in der E-Rechnung.")), 1)
					])])
				]),
				n("div", Qy, [
					n("h3", null, G(U(k)("rechnungswerk", "Anschrift")), 1),
					n("label", $y, [
						n("span", null, G(U(k)("rechnungswerk", "Adresszusatz")), 1),
						Z(n("input", {
							"onUpdate:modelValue": a[4] ||= (e) => l.addressAddition = e,
							class: "input",
							type: "text",
							placeholder: U(k)("rechnungswerk", "z. Hd. Frau Meyer, Gebäude B, c/o\xA0…")
						}, null, 8, e2), [[O, l.addressAddition]]),
						n("span", t2, G(U(k)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					]),
					n("label", n2, [n("span", null, G(U(k)("rechnungswerk", "Straße & Hausnummer")), 1), Z(n("input", {
						"onUpdate:modelValue": a[5] ||= (e) => l.address = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.address]])]),
					n("div", r2, [n("label", i2, [n("span", null, G(U(k)("rechnungswerk", "PLZ")), 1), Z(n("input", {
						"onUpdate:modelValue": a[6] ||= (e) => l.postalCode = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.postalCode]])]), n("label", a2, [n("span", null, G(U(k)("rechnungswerk", "Ort")), 1), Z(n("input", {
						"onUpdate:modelValue": a[7] ||= (e) => l.city = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.city]])])]),
					n("div", o2, [n("label", s2, [n("span", null, G(U(k)("rechnungswerk", "Land")), 1), L(Wf, {
						modelValue: l.country,
						"onUpdate:modelValue": a[8] ||= (e) => l.country = e,
						selectClass: "input"
					}, null, 8, ["modelValue"])])])
				]),
				n("div", c2, [
					n("h3", null, G(U(k)("rechnungswerk", "Ansprechpartner & Kontakt")), 1),
					n("div", l2, [n("label", u2, [n("span", null, G(U(k)("rechnungswerk", "Ansprechpartner")), 1), Z(n("input", {
						"onUpdate:modelValue": a[9] ||= (e) => l.contactPerson = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.contactPerson]])]), n("label", d2, [n("span", null, G(U(k)("rechnungswerk", "Telefon")), 1), Z(n("input", {
						"onUpdate:modelValue": a[10] ||= (e) => l.phone = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.phone]])])]),
					n("label", f2, [n("span", null, G(U(k)("rechnungswerk", "E-Mail (für Rechnungsversand)")), 1), Z(n("input", {
						"onUpdate:modelValue": a[11] ||= (e) => l.email = e,
						class: "input",
						type: "email"
					}, null, 512), [[O, l.email]])])
				]),
				n("div", p2, [
					n("h3", null, G(U(k)("rechnungswerk", "Bankverbindung")), 1),
					n("label", m2, [n("span", null, G(U(k)("rechnungswerk", "Kontoinhaber")), 1), Z(n("input", {
						"onUpdate:modelValue": a[12] ||= (e) => l.bankAccountHolder = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.bankAccountHolder]])]),
					n("div", h2, [n("label", g2, [n("span", null, G(U(k)("rechnungswerk", "IBAN")), 1), Z(n("input", {
						"onUpdate:modelValue": a[13] ||= (e) => l.iban = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.iban]])]), n("label", _2, [n("span", null, G(U(k)("rechnungswerk", "BIC")), 1), Z(n("input", {
						"onUpdate:modelValue": a[14] ||= (e) => l.bic = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.bic]])])]),
					n("label", v2, [n("span", null, G(U(k)("rechnungswerk", "Bank")), 1), Z(n("input", {
						"onUpdate:modelValue": a[15] ||= (e) => l.bankName = e,
						class: "input",
						type: "text"
					}, null, 512), [[O, l.bankName]])])
				]),
				e.customer && U(i) ? (X(), H("div", y2, [
					n("h3", null, G(U(k)("rechnungswerk", "SEPA-Mandate")), 1),
					n("p", b2, G(U(k)("rechnungswerk", "Mandate kommen über die Schnittstelle herein. Hier lassen sie sich ansehen und widerrufen.")), 1),
					L(Hy, { customerId: e.customer.id }, null, 8, ["customerId"])
				])) : Y("", !0),
				n("div", x2, [
					n("h3", null, G(U(k)("rechnungswerk", "Vorgaben für neue Rechnungen")), 1),
					n("div", S2, [n("label", C2, [n("span", null, G(U(k)("rechnungswerk", "Zahlungsziel (Tage)")), 1), Z(n("input", {
						"onUpdate:modelValue": a[16] ||= (e) => d.value = e,
						class: "input",
						type: "number",
						min: "0",
						inputmode: "numeric"
					}, null, 512), [[O, d.value]])]), n("label", w2, [n("span", null, G(U(k)("rechnungswerk", "Standard-Steuersatz")), 1), Z(n("select", {
						"onUpdate:modelValue": a[17] ||= (e) => f.value = e,
						class: "input"
					}, [n("option", T2, G(U(k)("rechnungswerk", "— keine Vorgabe —")), 1), (X(!0), H(F, null, u(U(r).rateOptions(f.value === "" ? null : Number(f.value)), (e) => (X(), H("option", {
						key: e.rateBp,
						value: String(e.rateBp)
					}, G(U(od)(e.rateBp)), 9, E2))), 128))], 512), [[S, f.value]])])]),
					n("label", D2, [n("span", null, G(U(k)("rechnungswerk", "Notiz (intern, nicht auf der Rechnung)")), 1), Z(n("textarea", {
						"onUpdate:modelValue": a[18] ||= (e) => l.note = e,
						class: "input",
						rows: "2"
					}, null, 512), [[O, l.note]])])
				]),
				n("div", O2, [L(U(B), { onClick: a[19] ||= (e) => t.$emit("close") }, {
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
		}, 8, ["name"])) : Y("", !0);
	}
}), [["__scopeId", "data-v-d575a713"]]), A2 = { class: "rw-view" }, j2 = { class: "rw-view__head" }, M2 = { class: "rw-view__actions" }, N2 = {
	key: 2,
	class: "rw-table-wrap"
}, P2 = { class: "rw-table" }, F2 = ["onClick"], I2 = { class: "rw-muted" }, L2 = {
	key: 0,
	class: "rw-muted"
}, R2 = { class: "rw-col-actions" }, z2 = { class: "rw-actions" }, B2 = { class: "rw-import" }, V2 = { class: "rw-muted" }, H2 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "CustomersView",
	setup(e) {
		let t = Yf(), r = T(!1), i = T(null), a = T(null), o = T(null), s = T(!1), c = T(""), l = T(""), d = T(!1), f = M(() => t.customers.filter((e) => e.id !== i.value?.id).map((e) => e.customerNumber.trim().toLowerCase()));
		function p(e, t) {
			l.value = e.message ?? t, console.error("[rechnungswerk] customers:", e);
		}
		Ht(() => {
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
		async function b() {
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
		return (e, p) => (X(), H("div", A2, [
			n("div", j2, [n("h2", null, G(U(k)("rechnungswerk", "Kunden")), 1), n("div", M2, [L(U(B), { onClick: g }, {
				icon: N(() => [L(Fy, { size: 20 })]),
				default: N(() => [V(" " + G(U(k)("rechnungswerk", "Aus Kontakten importieren")), 1)]),
				_: 1
			}), L(U(B), {
				variant: "primary",
				onClick: m
			}, {
				icon: N(() => [L(Xc, { size: 20 })]),
				default: N(() => [V(" " + G(U(k)("rechnungswerk", "Neuer Kunde")), 1)]),
				_: 1
			})])]),
			l.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: l.value
			}, null, 8, ["text"])) : Y("", !0),
			!U(t).loading && U(t).customers.length === 0 ? (X(), R(U(_e), {
				key: 1,
				name: U(k)("rechnungswerk", "Noch keine Kunden"),
				description: U(k)("rechnungswerk", "Lege Kunden an oder übernimm sie aus deinen Nextcloud-Kontakten, um sie schnell in Rechnungen auszuwählen.")
			}, {
				icon: N(() => [L(ao, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : U(t).customers.length > 0 ? (X(), H("div", N2, [n("table", P2, [n("thead", null, [n("tr", null, [
				n("th", null, G(U(k)("rechnungswerk", "Kundennr.")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Kunde")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Ort")), 1),
				p[5] ||= n("th", { class: "num" }, null, -1)
			])]), n("tbody", null, [(X(!0), H(F, null, u(U(t).customers, (e) => (X(), H("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => h(e)
			}, [
				n("td", I2, G(e.customerNumber), 1),
				n("td", null, [V(G(e.name) + " ", 1), e.contactPerson || e.vatId ? (X(), H("div", L2, G([e.contactPerson, e.vatId].filter(Boolean).join(" · ")), 1)) : Y("", !0)]),
				n("td", null, G([e.postalCode, e.city].filter(Boolean).join(" ")), 1),
				n("td", R2, [n("div", z2, [L(U(B), {
					variant: "tertiary",
					"aria-label": U(k)("rechnungswerk", "Löschen"),
					title: U(k)("rechnungswerk", "Löschen"),
					onClick: Fe((t) => y(e), ["stop"])
				}, {
					icon: N(() => [L($d, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, F2))), 128))])])])) : Y("", !0),
			L(k2, {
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
			s.value ? (X(), R(U(Vt), {
				key: 3,
				name: U(k)("rechnungswerk", "Aus Nextcloud-Kontakten übernehmen"),
				onKeydown: p[2] ||= E((e) => U(ec)(e, () => s.value = !1), ["esc"]),
				onClose: p[3] ||= (e) => s.value = !1
			}, {
				default: N(() => [n("div", B2, [n("p", V2, G(U(k)("rechnungswerk", "Einmaliger Import als Kopie – danach ist der Kunde unabhängig in RechnungsWerk. Kein automatischer Abgleich.")), 1), L(Rf, {
					modelValue: c.value,
					"onUpdate:modelValue": p[1] ||= (e) => c.value = e,
					onSelect: _
				}, null, 8, ["modelValue"])])]),
				_: 1
			}, 8, ["name"])) : Y("", !0),
			L(qp, {
				open: o.value !== null,
				name: U(k)("rechnungswerk", "Kunde löschen"),
				message: o.value ? U(k)("rechnungswerk", "„{name}“ wirklich löschen?", { name: o.value.name }) : "",
				confirmLabel: U(k)("rechnungswerk", "Löschen"),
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
}), [["__scopeId", "data-v-1eff74a5"]]), U2 = {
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
}, W2 = ["aria-hidden", "aria-label"], G2 = [
	"fill",
	"width",
	"height"
], K2 = { key: 0 };
function q2(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon content-save-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", K2, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z" }, null, -1)], 8, G2))], 16, W2);
}
var J2 = /*#__PURE__*/ Q(U2, [["render", q2]]), Y2 = {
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
}, X2 = ["aria-hidden", "aria-label"], Z2 = [
	"fill",
	"width",
	"height"
], Q2 = { key: 0 };
function $2(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Q2, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" }, null, -1)], 8, Z2))], 16, X2);
}
var e4 = /*#__PURE__*/ Q(Y2, [["render", $2]]), t4 = {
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
}, n4 = ["aria-hidden", "aria-label"], r4 = [
	"fill",
	"width",
	"height"
], i4 = { key: 0 };
function a4(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon card-account-details-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", i4, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M2,3H22C23.05,3 24,3.95 24,5V19C24,20.05 23.05,21 22,21H2C0.95,21 0,20.05 0,19V5C0,3.95 0.95,3 2,3M14,6V7H22V6H14M14,8V9H21.5L22,9V8H14M14,10V11H21V10H14M8,13.91C6,13.91 2,15 2,17V18H14V17C14,15 10,13.91 8,13.91M8,6A3,3 0 0,0 5,9A3,3 0 0,0 8,12A3,3 0 0,0 11,9A3,3 0 0,0 8,6Z" }, null, -1)], 8, r4))], 16, n4);
}
var o4 = /*#__PURE__*/ Q(t4, [["render", a4]]), s4 = {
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
}, c4 = ["aria-hidden", "aria-label"], l4 = [
	"fill",
	"width",
	"height"
], u4 = { key: 0 };
function d4(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon robot-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", u4, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M17.5 15.5C17.5 16.61 16.61 17.5 15.5 17.5S13.5 16.61 13.5 15.5 14.4 13.5 15.5 13.5 17.5 14.4 17.5 15.5M8.5 13.5C7.4 13.5 6.5 14.4 6.5 15.5S7.4 17.5 8.5 17.5 10.5 16.61 10.5 15.5 9.61 13.5 8.5 13.5M23 15V18C23 18.55 22.55 19 22 19H21V20C21 21.11 20.11 22 19 22H5C3.9 22 3 21.11 3 20V19H2C1.45 19 1 18.55 1 18V15C1 14.45 1.45 14 2 14H3C3 10.13 6.13 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2S14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C17.87 7 21 10.13 21 14H22C22.55 14 23 14.45 23 15M21 16H19V14C19 11.24 16.76 9 14 9H10C7.24 9 5 11.24 5 14V16H3V17H5V20H19V17H21V16Z" }, null, -1)], 8, l4))], 16, c4);
}
var f4 = /*#__PURE__*/ Q(s4, [["render", d4]]), p4 = ["aria-label"], m4 = { class: "rw-subnav__group" }, h4 = ["aria-current", "onClick"], g4 = /* @__PURE__ */ W({
	__name: "RwSettingsNav",
	props: {
		groups: {},
		modelValue: {},
		ariaLabel: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let r = t;
		return (t, i) => (X(), H("nav", {
			class: "rw-subnav",
			"aria-label": e.ariaLabel || U(k)("rechnungswerk", "Bereiche")
		}, [(X(!0), H(F, null, u(e.groups, (t) => (X(), H(F, { key: t.label }, [n("div", m4, G(t.label), 1), (X(!0), H(F, null, u(t.items, (t) => (X(), H("button", {
			key: t.key,
			type: "button",
			class: J(["rw-subnav__item", { "rw-subnav__item--active": e.modelValue === t.key }]),
			"aria-current": e.modelValue === t.key ? "page" : void 0,
			onClick: (e) => r("update:modelValue", t.key)
		}, [(X(), R(p(t.icon), { size: 18 })), V(" " + G(t.label), 1)], 10, h4))), 128))], 64))), 128))], 8, p4));
	}
}), _4 = class extends Error {
	constructor() {
		super(k("rechnungswerk", "Die Passwortbestätigung wurde abgebrochen.")), this.name = "PasswordConfirmationCancelled";
	}
};
async function v4() {
	let e = globalThis.OC?.PasswordConfirmation;
	e?.requirePasswordConfirmation !== void 0 && await new Promise((t, n) => {
		e.requirePasswordConfirmation(t, {}, () => n(new _4()));
	});
}
// src/api/mcpKeys.ts
var y4 = Gt("/apps/rechnungswerk/api/v1/mcp/keys"), b4 = {
	async list() {
		return (await Pt.get(y4)).data;
	},
	async create(e, t) {
		return await v4(), (await Pt.post(y4, {
			name: e,
			readOnly: t
		})).data;
	},
	async revoke(e) {
		await Pt.delete(`${y4}/${e}`);
	}
};
// src/utils/mcpUi.ts
async function x4(e) {
	try {
		await navigator.clipboard.writeText(e), tt(k("rechnungswerk", "In die Zwischenablage kopiert"));
	} catch {
		pt(k("rechnungswerk", "Kopieren nicht möglich, bitte manuell markieren"));
	}
}
function S4(e) {
	return e == null ? "" : (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString(b(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
	});
}
// src/components/WerkPlusUnlockLink.vue?vue&type=script&setup=true&lang.ts
var C4 = ["href"], w4 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "WerkPlusUnlockLink",
	setup(e) {
		let t = tc().buy;
		return (e, n) => U(t) ? (X(), H("a", {
			key: 0,
			class: "rw-werkplus-unlock",
			href: U(t),
			target: "_blank",
			rel: "noopener noreferrer"
		}, G(U(k)("rechnungswerk", "Mit WerkPlus freischalten")), 9, C4)) : Y("", !0);
	}
}), [["__scopeId", "data-v-08e4816d"]]), T4 = { class: "mcp-keys" }, E4 = { class: "mcp-keys__hint" }, D4 = { class: "mcp-keys__block" }, O4 = {
	class: "mcp-keys__label",
	for: "mcp-keys-url"
}, k4 = { class: "mcp-keys__row" }, A4 = { class: "mcp-keys__subheading" }, j4 = { class: "mcp-keys__row" }, M4 = { class: "mcp-keys__block" }, N4 = {
	class: "mcp-keys__label",
	for: "mcp-keys-name"
}, P4 = { class: "mcp-keys__hint" }, F4 = { class: "mcp-keys__subheading" }, I4 = {
	key: 4,
	class: "mcp-keys__hint"
}, L4 = {
	key: 5,
	class: "mcp-keys__scroll"
}, R4 = { class: "mcp-keys__table" }, z4 = { scope: "col" }, B4 = { scope: "col" }, V4 = { scope: "col" }, H4 = { scope: "col" }, U4 = { class: "hidden-visually" }, W4 = { scope: "row" }, G4 = { class: "mcp-keys__sub" }, K4 = { class: "mcp-keys__sub" }, q4 = {
	key: 0,
	class: "mcp-keys__expired"
}, J4 = { class: "mcp-keys__hint" }, Y4 = { class: "mcp-keys__subheading" }, X4 = { class: "mcp-keys__hint" }, Z4 = { class: "mcp-keys__code" }, Q4 = { class: "mcp-keys__code" }, $4 = { class: "mcp-keys__hint" }, e3 = { key: 0 }, t3 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "McpKeysSettings",
	setup(e) {
		let t = T(null), r = T(!1), i = T(""), a = T(""), o = T(""), s = T(!1), c = T(""), l = T(null), d = M(() => k("rechnungswerk", "DEIN_SCHLÜSSEL")), f = M(() => `claude mcp add --transport http rechnungswerk ${t.value?.url ?? ""} --header "Authorization: Bearer ${d.value}"`), p = M(() => JSON.stringify({ mcpServers: { rechnungswerk: {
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
				t.value = await b4.list();
			} catch (e) {
				let { status: t, message: n } = m(e);
				i.value = t === 403 && n ? n : k("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}
		async function g() {
			try {
				t.value = await b4.list();
			} catch {
				pt(k("rechnungswerk", "Die Liste konnte nicht aktualisiert werden."));
			}
		}
		async function _() {
			if (!(r.value || o.value.trim() === "")) {
				r.value = !0, a.value = "";
				try {
					let e = await b4.create(o.value.trim(), s.value);
					c.value = e.token, o.value = "", s.value = !1, await g();
				} catch (e) {
					let { status: t, message: n } = m(e);
					e instanceof _4 ? a.value = e.message : t !== void 0 && [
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
					await b4.revoke(e.id), l.value = null, await g();
				} catch {
					pt(k("rechnungswerk", "Schlüssel konnte nicht widerrufen werden"));
				} finally {
					r.value = !1;
				}
			}
		}
		return Ht(h), Be(() => {
			c.value = "";
		}), (e, m) => (X(), H("div", T4, [
			n("p", E4, G(U(k)("rechnungswerk", "Ein KI-Werkzeug wie Claude Code oder Cursor arbeitet mit deinem Schlüssel in deinem Namen. Es sieht und darf genau das, was du in RechnungsWerk siehst und darfst. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			i.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : Y("", !0),
			t.value ? (X(), H(F, { key: 1 }, [
				t.value.licensed ? t.value.enabled ? Y("", !0) : (X(), R(U($), {
					key: 1,
					type: "info",
					text: U(k)("rechnungswerk", "Der KI-Zugriff ist noch nicht eingeschaltet. Bitte deine Administration, ihn in der Verwaltung freizugeben.")
				}, null, 8, ["text"])) : (X(), R(U($), {
					key: 0,
					type: "info"
				}, {
					default: N(() => [n("p", null, G(U(k)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von KI-Werkzeugen ab.")), 1), L(w4)]),
					_: 1
				})),
				n("div", D4, [n("label", O4, G(U(k)("rechnungswerk", "Server-Adresse")), 1), n("div", k4, [L(U(gt), {
					id: "mcp-keys-url",
					modelValue: t.value.url,
					labelOutside: !0,
					label: U(k)("rechnungswerk", "Server-Adresse"),
					readonly: ""
				}, null, 8, ["modelValue", "label"]), L(U(B), {
					disabled: t.value.url === "",
					onClick: m[0] ||= (e) => U(x4)(t.value.url)
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Kopieren")), 1)]),
					_: 1
				}, 8, ["disabled"])])]),
				n("h4", A4, G(U(k)("rechnungswerk", "Neuen Schlüssel erzeugen")), 1),
				c.value === "" ? Y("", !0) : (X(), R(U($), {
					key: 2,
					type: "success"
				}, {
					default: N(() => [n("p", null, G(U(k)("rechnungswerk", "Kopiere den Schlüssel jetzt. Er wird nur dieses eine Mal angezeigt.")), 1), n("div", j4, [
						L(U(gt), {
							modelValue: c.value,
							labelOutside: !0,
							label: U(k)("rechnungswerk", "Neuer Schlüssel"),
							readonly: ""
						}, null, 8, ["modelValue", "label"]),
						L(U(B), { onClick: m[1] ||= (e) => U(x4)(c.value) }, {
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
				a.value ? (X(), R(U($), {
					key: 3,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : Y("", !0),
				n("div", M4, [n("label", N4, G(U(k)("rechnungswerk", "Name des Schlüssels")), 1), L(U(gt), {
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
				L(U(wt), {
					modelValue: s.value,
					"onUpdate:modelValue": m[4] ||= (e) => s.value = e,
					type: "switch",
					disabled: r.value
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Nur lesen")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				n("p", P4, G(U(k)("rechnungswerk", "Das Werkzeug kann dann nichts ändern.")), 1),
				L(U(B), {
					variant: "primary",
					disabled: r.value || o.value.trim() === "",
					onClick: _
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Schlüssel erzeugen")), 1)]),
					_: 1
				}, 8, ["disabled"]),
				n("h4", F4, G(U(k)("rechnungswerk", "Deine Schlüssel")), 1),
				t.value.keys.length === 0 ? (X(), H("p", I4, G(U(k)("rechnungswerk", "Du hast noch keinen Schlüssel.")), 1)) : (X(), H("div", L4, [n("table", R4, [n("thead", null, [n("tr", null, [
					n("th", z4, G(U(k)("rechnungswerk", "Name")), 1),
					n("th", B4, G(U(k)("rechnungswerk", "Läuft ab")), 1),
					n("th", V4, G(U(k)("rechnungswerk", "Zuletzt benutzt")), 1),
					n("th", H4, [n("span", U4, G(U(k)("rechnungswerk", "Aktionen")), 1)])
				])]), n("tbody", null, [(X(!0), H(F, null, u(t.value.keys, (e) => (X(), H("tr", { key: e.id }, [
					n("th", W4, [
						V(G(e.name) + " ", 1),
						n("span", G4, G(e.readOnly ? U(k)("rechnungswerk", "Nur lesen") : U(k)("rechnungswerk", "Lesen und schreiben")), 1),
						n("span", K4, G(U(k)("rechnungswerk", "Erstellt")) + " " + G(U(S4)(e.createdAt)), 1)
					]),
					n("td", null, [e.expired ? (X(), H("span", q4, G(U(k)("rechnungswerk", "Abgelaufen")), 1)) : (X(), H(F, { key: 1 }, [V(G(U(S4)(e.expiresAt)), 1)], 64))]),
					n("td", null, G(e.lastUsedAt === null ? U(k)("rechnungswerk", "Noch nie") : U(S4)(e.lastUsedAt)), 1),
					n("td", null, [L(U(B), {
						disabled: r.value,
						onClick: (t) => l.value = e
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Widerrufen")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])])
				]))), 128))])])])),
				n("p", J4, G(U(k)("rechnungswerk", "Höchstens {count} gültige Schlüssel gleichzeitig.", { count: String(t.value.maxKeys) })) + " " + G(U(k)("rechnungswerk", "Gültigkeit eines neuen Schlüssels in Tagen: {days}", { days: String(t.value.keyDays) })), 1),
				n("h4", Y4, G(U(k)("rechnungswerk", "Werkzeug einrichten")), 1),
				n("p", X4, G(U(k)("rechnungswerk", "Ersetze {placeholder} durch den Schlüssel, den du oben erzeugt hast.", { placeholder: d.value })), 1),
				m[7] ||= n("h5", { class: "mcp-keys__tool" }, " Claude Code ", -1),
				n("pre", Z4, G(f.value), 1),
				m[8] ||= n("h5", { class: "mcp-keys__tool" }, " Cursor (~/.cursor/mcp.json) ", -1),
				n("pre", Q4, G(p.value), 1),
				m[9] ||= n("h5", { class: "mcp-keys__tool" }, " claude.ai ", -1),
				n("p", $4, G(U(k)("rechnungswerk", "claude.ai verbindet sich ohne Schlüssel über die Anmeldung mit deinem Nextcloud-Konto, wenn deine Administration das eingerichtet hat.")), 1)
			], 64)) : Y("", !0),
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
				default: N(() => [l.value === null ? Y("", !0) : (X(), H("p", e3, G(U(k)("rechnungswerk", "Schlüssel „{name}“ widerrufen? Werkzeuge mit diesem Schlüssel verlieren sofort den Zugriff.", { name: l.value.name })), 1))]),
				_: 1
			}, 8, ["open", "name"])
		]));
	}
}), [["__scopeId", "data-v-697b0cdb"]]), n3 = { class: "rw-view rw-view--narrow" }, r3 = { class: "rw-mysettings-title" }, i3 = {
	key: 1,
	class: "rw-settingspage"
}, a3 = { class: "rw-settingspage__content" }, o3 = { class: "rw-section" }, s3 = { class: "rw-hint" }, c3 = { class: "rw-form-row" }, l3 = { class: "rw-field" }, u3 = { class: "rw-field" }, d3 = { class: "rw-field" }, f3 = { class: "rw-mysettings-actions" }, p3 = { class: "rw-section" }, m3 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "MyContactView",
	setup(e) {
		let t = T(null), r = T(""), i = T(""), a = T(!1), o = T("ansprechpartner"), s = [{
			label: k("rechnungswerk", "Persönlich"),
			items: [{
				key: "ansprechpartner",
				label: k("rechnungswerk", "Ansprechpartner"),
				icon: o4
			}, {
				key: "ki",
				label: k("rechnungswerk", "KI-Zugriff"),
				icon: f4
			}]
		}];
		Ht(async () => {
			try {
				t.value = await Zh();
			} catch (e) {
				r.value = e.message ?? k("rechnungswerk", "Laden fehlgeschlagen");
			}
		});
		async function c() {
			r.value = "";
			try {
				let e = await Mf();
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
					t.value = await Qh(t.value), i.value = k("rechnungswerk", "Gespeichert.");
				} catch (e) {
					r.value = e.message ?? k("rechnungswerk", "Speichern fehlgeschlagen");
				} finally {
					a.value = !1;
				}
			}
		}
		return (e, u) => (X(), H("div", n3, [
			n("h2", r3, G(U(k)("rechnungswerk", "Einstellungen")), 1),
			r.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: r.value
			}, null, 8, ["text"])) : Y("", !0),
			t.value ? (X(), H("div", i3, [L(g4, {
				groups: s,
				modelValue: o.value,
				ariaLabel: U(k)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": u[0] ||= (e) => o.value = e
			}, null, 8, ["modelValue", "ariaLabel"]), n("div", a3, [Z(n("section", o3, [
				n("h3", null, G(U(k)("rechnungswerk", "Ansprechpartner")), 1),
				n("p", s3, G(U(k)("rechnungswerk", "Diese Kontaktdaten füllen deine neuen Rechnungen automatisch vor (nur für dich). Ohne Angabe greift der zentrale Firmenkontakt. Pro Rechnung bleibt eine Änderung möglich.")), 1),
				i.value ? (X(), R(U($), {
					key: 0,
					type: "success",
					text: i.value
				}, null, 8, ["text"])) : Y("", !0),
				n("div", c3, [
					n("label", l3, [n("span", null, G(U(k)("rechnungswerk", "Name")), 1), Z(n("input", {
						"onUpdate:modelValue": u[1] ||= (e) => t.value.person = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, t.value.person]])]),
					n("label", u3, [n("span", null, G(U(k)("rechnungswerk", "Telefon")), 1), Z(n("input", {
						"onUpdate:modelValue": u[2] ||= (e) => t.value.phone = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, t.value.phone]])]),
					n("label", d3, [n("span", null, G(U(k)("rechnungswerk", "E-Mail")), 1), Z(n("input", {
						"onUpdate:modelValue": u[3] ||= (e) => t.value.email = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[O, t.value.email]])])
				]),
				n("div", f3, [L(U(B), {
					variant: "primary",
					disabled: a.value,
					onClick: l
				}, {
					icon: N(() => [L(J2, { size: 20 })]),
					default: N(() => [V(" " + G(U(k)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"]), L(U(B), {
					variant: "tertiary",
					onClick: c
				}, {
					icon: N(() => [L(e4, { size: 20 })]),
					default: N(() => [V(" " + G(U(k)("rechnungswerk", "Aus meinem Nextcloud-Konto übernehmen")), 1)]),
					_: 1
				})])
			], 512), [[q, o.value === "ansprechpartner"]]), Z(n("section", p3, [n("h3", null, G(U(k)("rechnungswerk", "KI-Zugriff")), 1), L(t3)], 512), [[q, o.value === "ki"]])])])) : Y("", !0)
		]));
	}
}), [["__scopeId", "data-v-214b5472"]]);
// node_modules/@ckpack/vue-color/libs/style-inject.es-746bb8ed.js
function h3(e, t) {
	t === void 0 && (t = {});
	var n = t.insertAt;
	if (e && typeof document < "u") {
		var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
		i.type = "text/css", n === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = e : i.appendChild(document.createTextNode(e));
	}
}
// node_modules/@ckpack/vue-color/libs/utils/compoent.js
var g3 = function(e, t) {
	let { componentPrefix: n = "" } = t || {};
	e.component(`${n}${this.name}`, this);
}, _3 = {}, v3 = {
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
		return { "background-image": `url(${b3(this.white, this.grey, this.size)})` };
	} }
};
function y3(e, t, n) {
	if (typeof document > "u") return null;
	let r = document.createElement("canvas");
	r.width = r.height = n * 2;
	let i = r.getContext("2d");
	return i ? (i.fillStyle = e, i.fillRect(0, 0, r.width, r.height), i.fillStyle = t, i.fillRect(0, 0, n, n), i.translate(n, n), i.fillRect(0, 0, n, n), r.toDataURL()) : null;
}
function b3(e, t, n) {
	let r = `${e},${t},${n}`;
	if (_3[r]) return _3[r];
	let i = y3(e, t, n);
	return _3[r] = i, i;
}
h3(".vc-checkerboard{background-size:contain;bottom:0;left:0;position:absolute;right:0;top:0}"), v3.render = function(e, t, n, r, i, a) {
	return X(), H("div", {
		class: "vc-checkerboard",
		style: He(a.bgStyle)
	}, null, 4);
}, v3.__file = "src/components/checkboard/checkboard.vue", v3.install = g3;
// node_modules/@ckpack/vue-color/libs/components/alpha/index.js
var x3 = {
	name: "Alpha",
	components: { Checkboard: v3 },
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
}, S3 = { class: "vc-alpha" }, C3 = { class: "vc-alpha-checkboard-wrap" }, w3 = [/* @__PURE__ */ n("div", { class: "vc-alpha-picker" }, null, -1)];
h3(".vc-alpha,.vc-alpha-checkboard-wrap{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-checkboard-wrap{overflow:hidden}.vc-alpha-gradient{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-container{cursor:pointer;height:100%;margin:0 3px;position:relative;z-index:2}.vc-alpha-pointer{position:absolute;z-index:2}.vc-alpha-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), x3.render = function(e, t, r, i, a, o) {
	let s = be("Checkboard");
	return X(), H("div", S3, [
		n("div", C3, [L(s)]),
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
		}, w3, 4)], 544)
	]);
}, x3.__file = "src/components/alpha/alpha.vue", x3.install = g3;
// node_modules/@ctrl/tinycolor/dist/module/util.js
function T3(e, t) {
	D3(e) && (e = "100%");
	var n = O3(e);
	return e = t === 360 ? e : Math.min(t, Math.max(0, parseFloat(e))), n && (e = parseInt(String(e * t), 10) / 100), Math.abs(e - t) < 1e-6 ? 1 : (e = t === 360 ? (e < 0 ? e % t + t : e % t) / parseFloat(String(t)) : e % t / parseFloat(String(t)), e);
}
function E3(e) {
	return Math.min(1, Math.max(0, e));
}
function D3(e) {
	return typeof e == "string" && e.indexOf(".") !== -1 && parseFloat(e) === 1;
}
function O3(e) {
	return typeof e == "string" && e.indexOf("%") !== -1;
}
function k3(e) {
	return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e;
}
function A3(e) {
	return e <= 1 ? `${Number(e) * 100}%` : e;
}
function j3(e) {
	return e.length === 1 ? "0" + e : String(e);
}
// node_modules/@ctrl/tinycolor/dist/module/conversion.js
function M3(e, t, n) {
	return {
		r: T3(e, 255) * 255,
		g: T3(t, 255) * 255,
		b: T3(n, 255) * 255
	};
}
function N3(e, t, n) {
	e = T3(e, 255), t = T3(t, 255), n = T3(n, 255);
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
function P3(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * (6 * n) : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function F3(e, t, n) {
	var r, i, a;
	if (e = T3(e, 360), t = T3(t, 100), n = T3(n, 100), t === 0) i = n, a = n, r = n;
	else {
		var o = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - o;
		r = P3(s, o, e + 1 / 3), i = P3(s, o, e), a = P3(s, o, e - 1 / 3);
	}
	return {
		r: r * 255,
		g: i * 255,
		b: a * 255
	};
}
function I3(e, t, n) {
	e = T3(e, 255), t = T3(t, 255), n = T3(n, 255);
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
function L3(e, t, n) {
	e = T3(e, 360) * 6, t = T3(t, 100), n = T3(n, 100);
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
function R3(e, t, n, r) {
	var i = [
		j3(Math.round(e).toString(16)),
		j3(Math.round(t).toString(16)),
		j3(Math.round(n).toString(16))
	];
	return r && i[0].startsWith(i[0].charAt(1)) && i[1].startsWith(i[1].charAt(1)) && i[2].startsWith(i[2].charAt(1)) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) : i.join("");
}
function z3(e, t, n, r, i) {
	var a = [
		j3(Math.round(e).toString(16)),
		j3(Math.round(t).toString(16)),
		j3(Math.round(n).toString(16)),
		j3(B3(r))
	];
	return i && a[0].startsWith(a[0].charAt(1)) && a[1].startsWith(a[1].charAt(1)) && a[2].startsWith(a[2].charAt(1)) && a[3].startsWith(a[3].charAt(1)) ? a[0].charAt(0) + a[1].charAt(0) + a[2].charAt(0) + a[3].charAt(0) : a.join("");
}
function B3(e) {
	return Math.round(parseFloat(e) * 255).toString(16);
}
function V3(e) {
	return H3(e) / 255;
}
function H3(e) {
	return parseInt(e, 16);
}
function U3(e) {
	return {
		r: e >> 16,
		g: (e & 65280) >> 8,
		b: e & 255
	};
}
// node_modules/@ctrl/tinycolor/dist/module/css-color-names.js
var W3 = {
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
function G3(e) {
	var t = {
		r: 0,
		g: 0,
		b: 0
	}, n = 1, r = null, i = null, a = null, o = !1, s = !1;
	return typeof e == "string" && (e = X3(e)), typeof e == "object" && (Z3(e.r) && Z3(e.g) && Z3(e.b) ? (t = M3(e.r, e.g, e.b), o = !0, s = String(e.r).substr(-1) === "%" ? "prgb" : "rgb") : Z3(e.h) && Z3(e.s) && Z3(e.v) ? (r = A3(e.s), i = A3(e.v), t = L3(e.h, r, i), o = !0, s = "hsv") : Z3(e.h) && Z3(e.s) && Z3(e.l) && (r = A3(e.s), a = A3(e.l), t = F3(e.h, r, a), o = !0, s = "hsl"), Object.prototype.hasOwnProperty.call(e, "a") && (n = e.a)), n = k3(n), {
		ok: o,
		format: e.format || s,
		r: Math.min(255, Math.max(t.r, 0)),
		g: Math.min(255, Math.max(t.g, 0)),
		b: Math.min(255, Math.max(t.b, 0)),
		a: n
	};
}
var K3 = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)", q3 = `[\\s|\\(]+(${K3})[,|\\s]+(${K3})[,|\\s]+(${K3})\\s*\\)?`, J3 = `[\\s|\\(]+(${K3})[,|\\s]+(${K3})[,|\\s]+(${K3})[,|\\s]+(${K3})\\s*\\)?`, Y3 = {
	CSS_UNIT: new RegExp(K3),
	rgb: RegExp("rgb" + q3),
	rgba: RegExp("rgba" + J3),
	hsl: RegExp("hsl" + q3),
	hsla: RegExp("hsla" + J3),
	hsv: RegExp("hsv" + q3),
	hsva: RegExp("hsva" + J3),
	hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
	hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
};
function X3(e) {
	if (e = e.trim().toLowerCase(), e.length === 0) return !1;
	var t = !1;
	if (W3[e]) e = W3[e], t = !0;
	else if (e === "transparent") return {
		r: 0,
		g: 0,
		b: 0,
		a: 0,
		format: "name"
	};
	var n = Y3.rgb.exec(e);
	return n ? {
		r: n[1],
		g: n[2],
		b: n[3]
	} : (n = Y3.rgba.exec(e), n ? {
		r: n[1],
		g: n[2],
		b: n[3],
		a: n[4]
	} : (n = Y3.hsl.exec(e), n ? {
		h: n[1],
		s: n[2],
		l: n[3]
	} : (n = Y3.hsla.exec(e), n ? {
		h: n[1],
		s: n[2],
		l: n[3],
		a: n[4]
	} : (n = Y3.hsv.exec(e), n ? {
		h: n[1],
		s: n[2],
		v: n[3]
	} : (n = Y3.hsva.exec(e), n ? {
		h: n[1],
		s: n[2],
		v: n[3],
		a: n[4]
	} : (n = Y3.hex8.exec(e), n ? {
		r: H3(n[1]),
		g: H3(n[2]),
		b: H3(n[3]),
		a: V3(n[4]),
		format: t ? "name" : "hex8"
	} : (n = Y3.hex6.exec(e), n ? {
		r: H3(n[1]),
		g: H3(n[2]),
		b: H3(n[3]),
		format: t ? "name" : "hex"
	} : (n = Y3.hex4.exec(e), n ? {
		r: H3(n[1] + n[1]),
		g: H3(n[2] + n[2]),
		b: H3(n[3] + n[3]),
		a: V3(n[4] + n[4]),
		format: t ? "name" : "hex8"
	} : (n = Y3.hex3.exec(e), n ? {
		r: H3(n[1] + n[1]),
		g: H3(n[2] + n[2]),
		b: H3(n[3] + n[3]),
		format: t ? "name" : "hex"
	} : !1)))))))));
}
function Z3(e) {
	return !!Y3.CSS_UNIT.exec(String(e));
}
// node_modules/@ctrl/tinycolor/dist/module/index.js
var Q3 = function() {
	function e(t, n) {
		if (t === void 0 && (t = ""), n === void 0 && (n = {}), t instanceof e) return t;
		typeof t == "number" && (t = U3(t)), this.originalInput = t;
		var r = G3(t);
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
		return this.a = k3(e), this.roundA = Math.round(100 * this.a) / 100, this;
	}, e.prototype.isMonochrome = function() {
		return this.toHsl().s === 0;
	}, e.prototype.toHsv = function() {
		var e = I3(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			v: e.v,
			a: this.a
		};
	}, e.prototype.toHsvString = function() {
		var e = I3(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.v * 100);
		return this.a === 1 ? `hsv(${t}, ${n}%, ${r}%)` : `hsva(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHsl = function() {
		var e = N3(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			l: e.l,
			a: this.a
		};
	}, e.prototype.toHslString = function() {
		var e = N3(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.l * 100);
		return this.a === 1 ? `hsl(${t}, ${n}%, ${r}%)` : `hsla(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHex = function(e) {
		return e === void 0 && (e = !1), R3(this.r, this.g, this.b, e);
	}, e.prototype.toHexString = function(e) {
		return e === void 0 && (e = !1), "#" + this.toHex(e);
	}, e.prototype.toHex8 = function(e) {
		return e === void 0 && (e = !1), z3(this.r, this.g, this.b, this.a, e);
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
			return `${Math.round(T3(e, 255) * 100)}%`;
		};
		return {
			r: e(this.r),
			g: e(this.g),
			b: e(this.b),
			a: this.a
		};
	}, e.prototype.toPercentageRgbString = function() {
		var e = function(e) {
			return Math.round(T3(e, 255) * 100);
		};
		return this.a === 1 ? `rgb(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%)` : `rgba(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%, ${this.roundA})`;
	}, e.prototype.toName = function() {
		if (this.a === 0) return "transparent";
		if (this.a < 1) return !1;
		for (var e = "#" + R3(this.r, this.g, this.b, !1), t = 0, n = Object.entries(W3); t < n.length; t++) {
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
		return n.l += t / 100, n.l = E3(n.l), new e(n);
	}, e.prototype.brighten = function(t) {
		t === void 0 && (t = 10);
		var n = this.toRgb();
		return n.r = Math.max(0, Math.min(255, n.r - Math.round(255 * -(t / 100)))), n.g = Math.max(0, Math.min(255, n.g - Math.round(255 * -(t / 100)))), n.b = Math.max(0, Math.min(255, n.b - Math.round(255 * -(t / 100)))), new e(n);
	}, e.prototype.darken = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.l -= t / 100, n.l = E3(n.l), new e(n);
	}, e.prototype.tint = function(e) {
		return e === void 0 && (e = 10), this.mix("white", e);
	}, e.prototype.shade = function(e) {
		return e === void 0 && (e = 10), this.mix("black", e);
	}, e.prototype.desaturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s -= t / 100, n.s = E3(n.s), new e(n);
	}, e.prototype.saturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s += t / 100, n.s = E3(n.s), new e(n);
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
function $3(...e) {
	return new Q3(...e);
}
function e6(e, t) {
	let n = e && e.a, r;
	r = e && e.hsl ? $3(e.hsl) : e && e.hex && e.hex.length > 0 ? $3(e.hex) : e && e.hsv ? $3(e.hsv) : e && e.rgba ? $3(e.rgba) : e && e.rgb ? $3(e.rgb) : $3(e), r && (r._a === void 0 || r._a === null) && r.setAlpha(n || r.getAlpha());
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
var t6 = {
	model: {
		prop: "modelValue",
		event: "update:modelValue"
	},
	props: ["modelValue"],
	data() {
		return { val: e6(this.modelValue) };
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
		this.val = e6(e);
	} },
	methods: {
		colorChange(e, t) {
			this.oldHue = this.colors.hsl.h, this.colors = e6(e, t || this.oldHue);
		},
		isValidHex(e) {
			return $3(e).isValid;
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
			return $3(e).getAlpha() === 0;
		}
	}
}, n6 = {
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
}, r6 = { class: "vc-editable-input" }, i6 = ["aria-labelledby"], a6 = ["id", "for"], o6 = { class: "vc-input__desc" };
h3(".vc-editable-input{position:relative}.vc-input__input{border:0;outline:none;padding:0}.vc-input__label{text-transform:capitalize}"), n6.render = function(e, t, r, i, a, o) {
	return X(), H("div", r6, [
		Z(n("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.val = e,
			"aria-labelledby": o.labelId,
			class: "vc-input__input",
			onKeydown: t[1] ||= (...e) => o.handleKeyDown && o.handleKeyDown(...e),
			onInput: t[2] ||= (...e) => o.update && o.update(...e)
		}, null, 40, i6), [[O, o.val]]),
		n("span", {
			id: o.labelId,
			for: r.label,
			class: "vc-input__label"
		}, G(o.labelSpanText), 9, a6),
		n("span", o6, G(r.desc), 1)
	]);
}, n6.__file = "src/components/editable-input/editable-input.vue", n6.install = g3;
// node_modules/@ckpack/vue-color/libs/utils/utils.js
function s6(e, t, n) {
	return t < n ? e < t ? t : e > n ? n : e : e < n ? n : e > t ? t : e;
}
// node_modules/@ckpack/vue-color/libs/components/saturation/index.js
var c6 = {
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
			let r = n.clientWidth, i = n.clientHeight, a = n.getBoundingClientRect().left + window.pageXOffset, o = n.getBoundingClientRect().top + window.pageYOffset, s = e.pageX || (e.touches ? e.touches[0].pageX : 0), c = e.pageY || (e.touches ? e.touches[0].pageY : 0), l = s6(s - a, 0, r), u = s6(c - o, 0, i), d = l / r, f = s6(-(u / i) + 1, 0, 1);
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
}, l6 = /*#__PURE__*/ n("div", { class: "vc-saturation--white" }, null, -1), u6 = /*#__PURE__*/ n("div", { class: "vc-saturation--black" }, null, -1), d6 = [/* @__PURE__ */ n("div", { class: "vc-saturation-circle" }, null, -1)];
h3(".vc-saturation,.vc-saturation--black,.vc-saturation--white{bottom:0;cursor:pointer;left:0;position:absolute;right:0;top:0}.vc-saturation--white{background:linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.vc-saturation--black{background:linear-gradient(0deg,#000,transparent)}.vc-saturation-pointer{cursor:pointer;position:absolute}.vc-saturation-circle{border-radius:50%;box-shadow:0 0 0 1.5px #fff,inset 0 0 1px 1px rgba(0,0,0,.3),0 0 1px 2px rgba(0,0,0,.4);cursor:head;height:4px;transform:translate(-2px,-2px);width:4px}"), c6.render = function(e, t, r, i, a, o) {
	return X(), H("div", {
		ref: "container",
		class: "vc-saturation",
		style: He({ background: o.bgColor }),
		onMousedown: t[0] ||= (...e) => o.handleMouseDown && o.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => o.handleChange && o.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => o.handleChange && o.handleChange(...e)
	}, [
		l6,
		u6,
		n("div", {
			class: "vc-saturation-pointer",
			style: He({
				top: o.pointerTop,
				left: o.pointerLeft
			})
		}, d6, 4)
	], 36);
}, c6.__file = "src/components/saturation/saturation.vue", c6.install = g3;
// node_modules/@ckpack/vue-color/libs/components/hue/index.js
var f6 = {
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
}, p6 = ["aria-valuenow"], m6 = [/* @__PURE__ */ n("div", { class: "vc-hue-picker" }, null, -1)];
h3(".vc-hue{border-radius:2px;bottom:0;left:0;position:absolute;right:0;top:0}.vc-hue--horizontal{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue--vertical{background:linear-gradient(0deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue-container{cursor:pointer;height:100%;margin:0 2px;position:relative}.vc-hue-pointer{position:absolute;z-index:2}.vc-hue-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), f6.render = function(e, t, r, i, a, o) {
	return X(), H("div", { class: J(["vc-hue", [o.directionClass]]) }, [n("div", {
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
	}, m6, 4)], 40, p6)], 2);
}, f6.__file = "src/components/hue/hue.vue", f6.install = g3;
// node_modules/@ckpack/vue-color/libs/components/chrome/index.js
var h6 = {
	name: "Chrome",
	components: {
		Saturation: c6,
		Hue: f6,
		Alpha: x3,
		EdIn: n6,
		Checkboard: v3
	},
	mixins: [t6],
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
}, g6 = { class: "vc-chrome-saturation-wrap" }, _6 = { class: "vc-chrome-body" }, v6 = { class: "vc-chrome-controls" }, y6 = { class: "vc-chrome-color-wrap" }, b6 = ["aria-label"], x6 = { class: "vc-chrome-sliders" }, S6 = { class: "vc-chrome-hue-wrap" }, C6 = {
	key: 0,
	class: "vc-chrome-alpha-wrap"
}, w6 = {
	key: 0,
	class: "vc-chrome-fields-wrap"
}, T6 = { class: "vc-chrome-fields" }, E6 = { class: "vc-chrome-field" }, D6 = { class: "vc-chrome-fields" }, O6 = { class: "vc-chrome-field" }, k6 = { class: "vc-chrome-field" }, A6 = { class: "vc-chrome-field" }, j6 = {
	key: 0,
	class: "vc-chrome-field"
}, M6 = { class: "vc-chrome-fields" }, N6 = { class: "vc-chrome-field" }, P6 = { class: "vc-chrome-field" }, F6 = { class: "vc-chrome-field" }, I6 = {
	key: 0,
	class: "vc-chrome-field"
}, L6 = { class: "vc-chrome-toggle-icon" }, R6 = [/* @__PURE__ */ n("path", {
	fill: "#333",
	d: "M12,18.17L8.83,15L7.42,16.41L12,21L16.59,16.41L15.17,15M12,5.83L15.17,9L16.58,7.59L12,3L7.41,7.59L8.83,9L12,5.83Z"
}, null, -1)], z6 = { class: "vc-chrome-toggle-icon-highlight" };
// node_modules/@nextcloud/vue/dist/chunks/colors.mjs
h3(".vc-chrome{background:#fff;background-color:#fff;border-radius:2px;box-shadow:0 0 2px rgba(0,0,0,.3),0 4px 8px rgba(0,0,0,.3);box-sizing:initial;font-family:Menlo;width:225px}.vc-chrome-controls{display:flex}.vc-chrome-color-wrap{position:relative;width:36px}.vc-chrome-active-color{border-radius:15px;height:30px;overflow:hidden;position:relative;width:30px;z-index:1}.vc-chrome-color-wrap .vc-checkerboard{background-size:auto;border-radius:15px;height:30px;width:30px}.vc-chrome-sliders{flex:1}.vc-chrome-fields-wrap{display:flex;padding-top:16px}.vc-chrome-fields{display:flex;flex:1;margin-left:-6px}.vc-chrome-field{padding-left:6px;width:100%}.vc-chrome-toggle-btn{position:relative;text-align:right;width:32px}.vc-chrome-toggle-icon{cursor:pointer;margin-right:-4px;margin-top:12px;position:relative;z-index:2}.vc-chrome-toggle-icon-highlight{background:#eee;border-radius:4px;height:28px;left:12px;position:absolute;top:10px;width:24px}.vc-chrome-hue-wrap{margin-bottom:8px}.vc-chrome-alpha-wrap,.vc-chrome-hue-wrap{height:10px;position:relative}.vc-chrome-alpha-wrap .vc-alpha-gradient,.vc-chrome-hue-wrap .vc-hue{border-radius:2px}.vc-chrome-alpha-wrap .vc-alpha-picker,.vc-chrome-hue-wrap .vc-hue-picker{background-color:#f8f8f8;border-radius:6px;box-shadow:0 1px 4px 0 rgba(0,0,0,.37);height:12px;transform:translate(-6px,-2px);width:12px}.vc-chrome-body{background-color:#fff;padding:16px 16px 12px}.vc-chrome-saturation-wrap{border-radius:2px 2px 0 0;overflow:hidden;padding-bottom:55%;position:relative;width:100%}.vc-chrome-saturation-wrap .vc-saturation-circle{height:12px;width:12px}.vc-chrome-fields .vc-input__input{border:none;border-radius:2px;box-shadow:inset 0 0 0 1px #dadada;color:#333;font-size:11px;height:21px;text-align:center;width:100%}.vc-chrome-fields .vc-input__label{color:#969696;display:block;font-size:11px;line-height:11px;margin-top:12px;text-align:center;text-transform:uppercase}.vc-chrome__disable-alpha .vc-chrome-active-color{height:18px;width:18px}.vc-chrome__disable-alpha .vc-chrome-color-wrap{width:30px}.vc-chrome__disable-alpha .vc-chrome-hue-wrap{margin-bottom:4px;margin-top:4px}"), h6.render = function(e, t, r, i, a, o) {
	let s = be("Saturation"), c = be("Checkboard"), l = be("Hue"), u = be("Alpha"), d = be("EdIn");
	return X(), H("div", {
		role: "application",
		"aria-label": "Chrome color picker",
		class: J(["vc-chrome", [r.disableAlpha ? "vc-chrome__disable-alpha" : ""]])
	}, [n("div", g6, [L(s, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), n("div", _6, [n("div", v6, [n("div", y6, [n("div", {
		"aria-label": `current color is ${e.colors.hex}`,
		class: "vc-chrome-active-color",
		style: He({ background: o.activeColor })
	}, null, 12, b6), r.disableAlpha ? Y("v-if", !0) : (X(), R(c, { key: 0 }))]), n("div", x6, [n("div", S6, [L(l, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), r.disableAlpha ? Y("v-if", !0) : (X(), H("div", C6, [L(u, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]))])]), r.disableFields ? Y("v-if", !0) : (X(), H("div", w6, [
		Z(n("div", T6, [Y(" hex "), n("div", E6, [o.hasAlpha ? Y("v-if", !0) : (X(), R(d, {
			key: 0,
			label: "hex",
			value: e.colors.hex,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])), o.hasAlpha ? (X(), R(d, {
			key: 1,
			label: "hex",
			value: e.colors.hex8,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])) : Y("v-if", !0)])], 512), [[q, a.fieldsIndex === "hex"]]),
		Z(n("div", D6, [
			Y(" rgba "),
			n("div", O6, [L(d, {
				label: "r",
				value: e.colors.rgba.r,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", k6, [L(d, {
				label: "g",
				value: e.colors.rgba.g,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", A6, [L(d, {
				label: "b",
				value: e.colors.rgba.b,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? Y("v-if", !0) : (X(), H("div", j6, [L(d, {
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
		], 512), [[q, ["rgb", "rgba"].includes(a.fieldsIndex)]]),
		Z(n("div", M6, [
			Y(" hsla "),
			n("div", N6, [L(d, {
				label: "h",
				value: o.hsl.h,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", P6, [L(d, {
				label: "s",
				value: o.hsl.s,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", F6, [L(d, {
				label: "l",
				value: o.hsl.l,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? Y("v-if", !0) : (X(), H("div", I6, [L(d, {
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
		], 512), [[q, ["hsl", "hsla"].includes(a.fieldsIndex)]]),
		Y(" btn "),
		n("div", {
			class: "vc-chrome-toggle-btn",
			role: "button",
			"aria-label": "Change another color definition",
			onClick: t[3] ||= (...e) => o.toggleViews && o.toggleViews(...e)
		}, [n("div", L6, [(X(), H("svg", {
			style: {
				width: "24px",
				height: "24px"
			},
			viewBox: "0 0 24 24",
			onMouseover: t[0] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseenter: t[1] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseout: t[2] ||= (...e) => o.hideHighlight && o.hideHighlight(...e)
		}, R6, 32))]), Z(n("div", z6, null, 512), [[q, a.highlight]])]),
		Y(" btn ")
	]))])], 2);
}, h6.__file = "src/components/chrome/chrome.vue", h6.install = g3, e(yt);
var B6 = class {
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
}, V6 = new B6(182, 70, 157, z("Purple")), H6 = new B6(221, 203, 85, z("Gold")), U6 = new B6(0, 130, 201, z("Nextcloud blue")), W6 = new B6(0, 0, 0, z("Black")), G6 = new B6(255, 255, 255, z("White")), K6 = [
	V6,
	new B6(191, 103, 139, z("Rosy brown")),
	new B6(201, 136, 121, z("Feldspar")),
	new B6(211, 169, 103, z("Whiskey")),
	H6,
	new B6(165, 184, 114, z("Olivine")),
	new B6(110, 166, 143, z("Acapulco")),
	new B6(55, 148, 172, z("Boston Blue")),
	U6,
	new B6(45, 115, 190, z("Mariner")),
	new B6(91, 100, 179, z("Blue Violet")),
	new B6(136, 85, 168, z("Deluge"))
];
// node_modules/@nextcloud/vue/dist/chunks/NcColorPicker.mjs
e(jt);
var q6 = ["aria-label"], J6 = {
	key: 0,
	class: "color-picker__simple"
}, Y6 = [
	"aria-label",
	"name",
	"checked",
	"onClick"
], X6 = ["title"], Z6 = [
	"aria-label",
	"name",
	"checked"
], Q6 = {
	key: 0,
	class: "color-picker__navigation"
}, $6 = /* @__PURE__ */ xt(/* @__PURE__ */ W({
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
		let r = ce(e, "modelValue"), i = ce(e, "open"), a = e, o = t, s = /^#([a-f0-9]{3}|[a-f0-9]{6})$/i, c = oe(), l = T(!1), d = M(() => {
			let e = a.palette;
			for (let t of e) if (typeof t == "string" && !t.match(s) || typeof t == "object" && !t.color?.match(s)) {
				st.error("[NcColorPicker] Invalid palette passed", { color: t }), e = [];
				break;
			}
			return e.length === 0 && (e = a.clearable ? [
				...K6,
				W6,
				G6
			] : [...K6]), e.map((e) => ({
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
			return g(e) > .5 ? W6.color : G6.color;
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
		return (t, a) => (X(), R(U(lt), {
			shown: i.value,
			"onUpdate:shown": a[3] ||= (e) => i.value = e,
			container: e.container,
			popupRole: "dialog",
			onApplyHide: a[4] ||= (e) => o("closed")
		}, {
			trigger: N((e) => [Rt(t.$slots, "default", at(Ke(e)), void 0, !0)]),
			default: N((t) => [n("div", {
				role: "dialog",
				class: J(["color-picker", {
					"color-picker--advanced-fields": l.value && e.advancedFields,
					"color-picker--clearable": e.clearable
				}]),
				"aria-modal": "true",
				"aria-label": U(z)("Color picker")
			}, [L(De, {
				name: "slide",
				mode: "out-in"
			}, {
				default: N(() => [l.value ? (X(), R(U(h6), {
					key: 1,
					class: "color-picker__advanced",
					disableAlpha: "",
					disableFields: !e.advancedFields,
					modelValue: r.value ?? "#000000",
					"onUpdate:modelValue": m
				}, null, 8, ["disableFields", "modelValue"])) : (X(), H("div", J6, [(X(!0), H(F, null, u(d.value, ({ color: e, name: t }, i) => (X(), H("label", {
					key: i,
					class: J(["color-picker__simple-color-circle", { "color-picker__simple-color-circle--active": e === r.value }]),
					style: He({
						backgroundColor: e,
						color: h(e)
					})
				}, [e === r.value ? (X(), R(U(Ye), {
					key: 0,
					path: U(ee)
				}, null, 8, ["path"])) : Y("", !0), n("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": t,
					name: `color-picker-${U(c)}`,
					checked: e === r.value,
					onClick: (t) => p(e)
				}, null, 8, Y6)], 6))), 128)), e.clearable ? (X(), H("label", {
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
				}, null, 8, Z6)], 8, X6)) : Y("", !0)]))]),
				_: 1
			}), e.paletteOnly ? Y("", !0) : (X(), H("div", Q6, [l.value ? (X(), R(U(B), {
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
			}, 8, ["aria-label", "title"])) : (X(), R(U(B), {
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
			}, 8, ["onClick"])]))], 10, q6)]),
			_: 3
		}, 8, ["shown", "container"]));
	}
}), [["__scopeId", "data-v-fab7cffe"]]);
// src/utils/infoFields.ts
function eb(e, t, n) {
	let r = e.filter((e) => e !== t);
	return n ? r : [...r, t];
}
// node_modules/vue-material-design-icons/OfficeBuilding.vue
var tb = {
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
}, nb = ["aria-hidden", "aria-label"], rb = [
	"fill",
	"width",
	"height"
], ib = { key: 0 };
function ab(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon office-building-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", ib, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M5,3V21H11V17.5H13V21H19V3H5M7,5H9V7H7V5M11,5H13V7H11V5M15,5H17V7H15V5M7,9H9V11H7V9M11,9H13V11H11V9M15,9H17V11H15V9M7,13H9V15H7V13M11,13H13V15H11V13M15,13H17V15H15V13M7,17H9V19H7V17M15,17H17V19H15V17Z" }, null, -1)], 8, rb))], 16, nb);
}
var ob = /*#__PURE__*/ Q(tb, [["render", ab]]), sb = {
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
}, cb = ["aria-hidden", "aria-label"], lb = [
	"fill",
	"width",
	"height"
], ub = { key: 0 };
function db(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bank-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", ub, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M11.5,1L2,6V8H21V6M16,10V17H19V10M2,22H21V19H2M10,10V17H13V10M4,10V17H7V10H4Z" }, null, -1)], 8, lb))], 16, cb);
}
var fb = /*#__PURE__*/ Q(sb, [["render", db]]), pb = {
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
}, mb = ["aria-hidden", "aria-label"], hb = [
	"fill",
	"width",
	"height"
], gb = { key: 0 };
function _b(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon palette-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", gb, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z" }, null, -1)], 8, hb))], 16, mb);
}
var vb = /*#__PURE__*/ Q(pb, [["render", _b]]), yb = {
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
}, bb = ["aria-hidden", "aria-label"], xb = [
	"fill",
	"width",
	"height"
], Sb = { key: 0 };
function Cb(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-sign-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Sb, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19.7 12.9L14 18.6H11.7V16.3L17.4 10.6L19.7 12.9M23.1 12.1C23.1 12.4 22.8 12.7 22.5 13L20 15.5L19.1 14.6L21.7 12L21.1 11.4L20.4 12.1L18.1 9.8L20.3 7.7C20.5 7.5 20.9 7.5 21.2 7.7L22.6 9.1C22.8 9.3 22.8 9.7 22.6 10C22.4 10.2 22.2 10.4 22.2 10.6C22.2 10.8 22.4 11 22.6 11.2C22.9 11.5 23.2 11.8 23.1 12.1M3 20V4H10V9H15V10.5L17 8.5V8L11 2H3C1.9 2 1 2.9 1 4V20C1 21.1 1.9 22 3 22H15C16.1 22 17 21.1 17 20H3M11 17.1C10.8 17.1 10.6 17.2 10.5 17.2L10 15H8.5L6.4 16.7L7 14H5.5L4.5 19H6L8.9 16.4L9.5 18.7H10.5L11 18.6V17.1Z" }, null, -1)], 8, xb))], 16, bb);
}
var wb = /*#__PURE__*/ Q(yb, [["render", Cb]]), Tb = {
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
}, Eb = ["aria-hidden", "aria-label"], Db = [
	"fill",
	"width",
	"height"
], Ob = { key: 0 };
function kb(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon text-box-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Ob, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z" }, null, -1)], 8, Db))], 16, Eb);
}
var Ab = /*#__PURE__*/ Q(Tb, [["render", kb]]), jb = {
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
}, Mb = ["aria-hidden", "aria-label"], Nb = [
	"fill",
	"width",
	"height"
], Pb = { key: 0 };
function Fb(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon percent-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Pb, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M18.5,3.5L3.5,18.5L5.5,20.5L20.5,5.5M7,4A3,3 0 0,0 4,7A3,3 0 0,0 7,10A3,3 0 0,0 10,7A3,3 0 0,0 7,4M17,14A3,3 0 0,0 14,17A3,3 0 0,0 17,20A3,3 0 0,0 20,17A3,3 0 0,0 17,14Z" }, null, -1)], 8, Nb))], 16, Mb);
}
var Ib = /*#__PURE__*/ Q(jb, [["render", Fb]]), Lb = {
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
}, Rb = ["aria-hidden", "aria-label"], zb = [
	"fill",
	"width",
	"height"
], Bb = { key: 0 };
function Vb(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon credit-card-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Bb, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M20,8H4V6H20M20,18H4V12H20M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, zb))], 16, Rb);
}
var Hb = /*#__PURE__*/ Q(Lb, [["render", Vb]]), Ub = {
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
}, Wb = ["aria-hidden", "aria-label"], Gb = [
	"fill",
	"width",
	"height"
], Kb = { key: 0 };
function qb(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon email-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Kb, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M22 6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6M20 6L12 11L4 6H20M20 18H4V8L12 13L20 8V18Z" }, null, -1)], 8, Gb))], 16, Wb);
}
var Jb = /*#__PURE__*/ Q(Ub, [["render", qb]]), Yb = {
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
}, Xb = ["aria-hidden", "aria-label"], Zb = [
	"fill",
	"width",
	"height"
], Qb = { key: 0 };
function $b(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon server-network-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Qb, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z" }, null, -1)], 8, Zb))], 16, Xb);
}
var e8 = /*#__PURE__*/ Q(Yb, [["render", $b]]), t8 = {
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
}, n8 = ["aria-hidden", "aria-label"], r8 = [
	"fill",
	"width",
	"height"
], i8 = { key: 0 };
function a8(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon email-sync-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", i8, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M3 4C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H13.5A6.5 6.5 0 0 1 13 18H3V8L11 13L19 8V11A6.5 6.5 0 0 1 19.5 11A6.5 6.5 0 0 1 21 11.18V6C21 4.9 20.1 4 19 4H3M3 6H19L11 11L3 6M19 12L16.75 14.25L19 16.5V15C20.38 15 21.5 16.12 21.5 17.5C21.5 17.9 21.41 18.28 21.24 18.62L22.33 19.71C22.75 19.08 23 18.32 23 17.5C23 15.29 21.21 13.5 19 13.5V12M15.67 15.29C15.25 15.92 15 16.68 15 17.5C15 19.71 16.79 21.5 19 21.5V23L21.25 20.75L19 18.5V20C17.62 20 16.5 18.88 16.5 17.5C16.5 17.1 16.59 16.72 16.76 16.38L15.67 15.29Z" }, null, -1)], 8, r8))], 16, n8);
}
var o8 = /*#__PURE__*/ Q(t8, [["render", a8]]), s8 = {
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
}, c8 = ["aria-hidden", "aria-label"], l8 = [
	"fill",
	"width",
	"height"
], u8 = { key: 0 };
function d8(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon folder-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", u8, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M20,18H4V8H20M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z" }, null, -1)], 8, l8))], 16, c8);
}
var f8 = /*#__PURE__*/ Q(s8, [["render", d8]]), p8 = {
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
}, m8 = ["aria-hidden", "aria-label"], h8 = [
	"fill",
	"width",
	"height"
], g8 = { key: 0 };
function _8(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon shield-account-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", g8, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,3.18L19,6.3V11.22C19,12.92 18.5,14.65 17.65,16.17C16,14.94 13.26,14.5 12,14.5C10.74,14.5 8,14.94 6.35,16.17C5.5,14.65 5,12.92 5,11.22V6.3L12,3.18M12,6A3.5,3.5 0 0,0 8.5,9.5A3.5,3.5 0 0,0 12,13A3.5,3.5 0 0,0 15.5,9.5A3.5,3.5 0 0,0 12,6M12,8A1.5,1.5 0 0,1 13.5,9.5A1.5,1.5 0 0,1 12,11A1.5,1.5 0 0,1 10.5,9.5A1.5,1.5 0 0,1 12,8M12,16.5C13.57,16.5 15.64,17.11 16.53,17.84C15.29,19.38 13.7,20.55 12,21C10.3,20.55 8.71,19.38 7.47,17.84C8.37,17.11 10.43,16.5 12,16.5Z" }, null, -1)], 8, h8))], 16, m8);
}
var v8 = /*#__PURE__*/ Q(p8, [["render", _8]]), y8 = {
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
}, b8 = ["aria-hidden", "aria-label"], x8 = [
	"fill",
	"width",
	"height"
], S8 = { key: 0 };
function C8(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon key-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", S8, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M21 18H15V15H13.3C12.2 17.4 9.7 19 7 19C3.1 19 0 15.9 0 12S3.1 5 7 5C9.7 5 12.2 6.6 13.3 9H24V15H21V18M17 16H19V13H22V11H11.9L11.7 10.3C11 8.3 9.1 7 7 7C4.2 7 2 9.2 2 12S4.2 17 7 17C9.1 17 11 15.7 11.7 13.7L11.9 13H17V16M7 15C5.3 15 4 13.7 4 12S5.3 9 7 9 10 10.3 10 12 8.7 15 7 15M7 11C6.4 11 6 11.4 6 12S6.4 13 7 13 8 12.6 8 12 7.6 11 7 11Z" }, null, -1)], 8, x8))], 16, b8);
}
var w8 = /*#__PURE__*/ Q(y8, [["render", C8]]), T8 = {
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
}, E8 = ["aria-hidden", "aria-label"], D8 = [
	"fill",
	"width",
	"height"
], O8 = { key: 0 };
function k8(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon robot-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", O8, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2M7.5,13A2.5,2.5 0 0,0 5,15.5A2.5,2.5 0 0,0 7.5,18A2.5,2.5 0 0,0 10,15.5A2.5,2.5 0 0,0 7.5,13M16.5,13A2.5,2.5 0 0,0 14,15.5A2.5,2.5 0 0,0 16.5,18A2.5,2.5 0 0,0 19,15.5A2.5,2.5 0 0,0 16.5,13Z" }, null, -1)], 8, D8))], 16, E8);
}
var A8 = /*#__PURE__*/ Q(T8, [["render", k8]]), j8 = () => Gs("/api-keys"), M8 = (e, t, n = null) => Ks("/api-keys", { data: {
	name: e,
	scopes: t,
	rateLimit: n
} }), N8 = (e) => Ys(`/api-keys/${e}`);
// src/apiKeyScopes.ts
function P8() {
	let e = Lt("rechnungswerk", "apiKeyScopes", []);
	return Array.isArray(e) ? e.filter((e) => typeof e == "string") : [];
}
// src/components/ApiKeysSection.vue?vue&type=script&setup=true&lang.ts
var F8 = { class: "rw-api-keys" }, I8 = { class: "rw-hint" }, L8 = { class: "rw-api-keys__plaintext" }, R8 = {
	key: 2,
	class: "rw-api-keys__table"
}, z8 = { class: "rw-api-keys__actions-head" }, B8 = { class: "rw-api-keys__scopes" }, V8 = {
	key: 3,
	class: "rw-hint"
}, H8 = { class: "rw-api-keys__modal" }, U8 = { class: "field" }, W8 = ["placeholder"], G8 = { class: "rw-hint" }, K8 = { class: "field" }, q8 = ["value"], J8 = { class: "field" }, Y8 = ["placeholder"], X8 = { class: "rw-api-keys__actions" }, Z8 = 1e4, Q8 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "ApiKeysSection",
	setup(e) {
		let t = P8(), r = {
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
		}, i = T([]), a = T(!1), o = T(""), s = T([]), c = T(""), l = T(!1), d = T(""), f = T(""), p = T(!1), m = T(""), h = T(!1), g = T(null), _ = T(null), v = M(() => o.value.trim() !== "" && s.value.length > 0);
		function y(e) {
			return r[e] ?? e;
		}
		function b(e) {
			return e.map(y);
		}
		function ee(e) {
			return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString();
		}
		async function x() {
			try {
				i.value = await j8(), d.value = "";
			} catch (e) {
				d.value = e.message ?? k("rechnungswerk", "API-Schlüssel konnten nicht geladen werden.");
			}
		}
		async function S() {
			l.value = !0, f.value = "", p.value = !1;
			try {
				let e = c.value === "" ? null : Number(c.value), t = await M8(o.value.trim(), [...s.value], e);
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
					await N8(e), await x();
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
		return Ht(x), (e, r) => (X(), H("div", F8, [
			n("p", I8, G(U(k)("rechnungswerk", "Ein API-Schlüssel erlaubt anderen Programmen Zugriff auf diese RechnungsWerk-Instanz, ohne eine Anmeldung. Der Schlüssel wird nur einmalig angezeigt.")), 1),
			d.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: d.value
			}, null, 8, ["text"])) : Y("", !0),
			m.value ? (X(), R(U($), {
				key: 1,
				type: "success"
			}, {
				default: N(() => [
					n("p", null, G(U(k)("rechnungswerk", "Das ist dein neuer API-Schlüssel:")), 1),
					n("p", null, [n("code", L8, G(m.value), 1)]),
					n("p", null, G(U(k)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er wird nie wieder angezeigt.")), 1),
					L(U(B), { onClick: ne }, {
						default: N(() => [V(G(h.value ? U(k)("rechnungswerk", "Kopiert") : U(k)("rechnungswerk", "Kopieren")), 1)]),
						_: 1
					})
				]),
				_: 1
			})) : Y("", !0),
			i.value.length > 0 ? (X(), H("table", R8, [n("thead", null, [n("tr", null, [
				n("th", null, G(U(k)("rechnungswerk", "Name")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Schlüssel")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Rechte")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Anfragen pro Minute")), 1),
				n("th", null, G(U(k)("rechnungswerk", "Zuletzt verwendet")), 1),
				n("th", null, [n("span", z8, G(U(k)("rechnungswerk", "Aktionen")), 1)])
			])]), n("tbody", null, [(X(!0), H(F, null, u(i.value, (e) => (X(), H("tr", {
				key: e.id,
				class: J({ "rw-api-keys__row--revoked": e.revokedAt !== null })
			}, [
				n("td", null, G(e.name), 1),
				n("td", null, [n("code", null, G(e.keyPrefix) + "…", 1)]),
				n("td", null, [n("span", B8, G(b(e.scopes).join(", ")), 1)]),
				n("td", null, G(e.rateLimit ?? U(k)("rechnungswerk", "Standard (60)")), 1),
				n("td", null, [e.revokedAt === null ? e.lastUsedAt ? (X(), H(F, { key: 1 }, [V(G(ee(e.lastUsedAt)), 1)], 64)) : (X(), H(F, { key: 2 }, [V(G(U(k)("rechnungswerk", "nie")), 1)], 64)) : (X(), H(F, { key: 0 }, [V(G(U(k)("rechnungswerk", "Widerrufen")), 1)], 64))]),
				n("td", null, [e.revokedAt === null ? (X(), R(U(B), {
					key: 0,
					variant: "tertiary",
					disabled: l.value,
					onClick: (t) => g.value = e.id
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])) : Y("", !0)])
			], 2))), 128))])])) : (X(), H("p", V8, G(U(k)("rechnungswerk", "Noch kein API-Schlüssel angelegt.")), 1)),
			L(U(B), {
				variant: "primary",
				disabled: l.value,
				onClick: r[0] ||= (e) => a.value = !0
			}, {
				default: N(() => [V(G(U(k)("rechnungswerk", "API-Schlüssel anlegen")), 1)]),
				_: 1
			}, 8, ["disabled"]),
			a.value ? (X(), R(U(Vt), {
				key: 4,
				name: U(k)("rechnungswerk", "API-Schlüssel anlegen"),
				onClose: r[5] ||= (e) => a.value = !1
			}, {
				default: N(() => [n("div", H8, [
					n("h3", null, G(U(k)("rechnungswerk", "API-Schlüssel anlegen")), 1),
					n("label", U8, [
						n("span", null, G(U(k)("rechnungswerk", "Name")), 1),
						Z(n("input", {
							ref_key: "nameInput",
							ref: _,
							"onUpdate:modelValue": r[1] ||= (e) => o.value = e,
							class: "input",
							type: "text",
							maxlength: "64",
							placeholder: U(k)("rechnungswerk", "z. B. WerkPlus")
						}, null, 8, W8), [[O, o.value]]),
						n("span", G8, G(U(k)("rechnungswerk", "Der Name ist im Protokoll für alle App-Nutzer sichtbar.")), 1)
					]),
					n("div", K8, [n("span", null, G(U(k)("rechnungswerk", "Rechte")), 1), (X(!0), H(F, null, u(U(t), (e) => (X(), H("label", {
						key: e,
						class: "rw-api-keys__scope"
					}, [Z(n("input", {
						"onUpdate:modelValue": r[2] ||= (e) => s.value = e,
						type: "checkbox",
						value: e
					}, null, 8, q8), [[Ae, s.value]]), V(" " + G(y(e)), 1)]))), 128))]),
					n("label", J8, [n("span", null, G(U(k)("rechnungswerk", "Anfragen pro Minute")), 1), Z(n("input", {
						"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
						class: "input",
						type: "number",
						min: "1",
						max: Z8,
						placeholder: U(k)("rechnungswerk", "Standard: 60")
					}, null, 8, Y8), [[O, c.value]])]),
					f.value ? (X(), R(U($), {
						key: 0,
						type: "error"
					}, {
						default: N(() => [n("p", null, G(f.value), 1), p.value ? (X(), R(w4, { key: 0 })) : Y("", !0)]),
						_: 1
					})) : Y("", !0),
					n("div", X8, [L(U(B), { onClick: r[4] ||= (e) => a.value = !1 }, {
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
			}, 8, ["name"])) : Y("", !0),
			L(qp, {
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
}), [["__scopeId", "data-v-a208c446"]]), $8 = Gt("/apps/rechnungswerk/api/v1/settings/mcp"), ex = {
	async get() {
		return (await Pt.get($8)).data;
	},
	async setSwitchedOn(e) {
		return (await Pt.put($8, { switchedOn: e })).data;
	},
	async setKeyDays(e) {
		return (await Pt.put($8, { keyDays: e })).data;
	},
	async blockAccess(e) {
		return (await Pt.post(`${$8}/accesses/${e}/block`)).data;
	},
	async unblockAccess(e) {
		return (await Pt.post(`${$8}/accesses/${e}/unblock`)).data;
	}
}, tx = { class: "mcp" }, nx = { class: "mcp__hint" }, rx = { class: "mcp__hint mcp__hint--small" }, ix = {
	class: "mcp__link",
	href: "https://github.com/cpcMomentum/rechnungswerk/blob/main/docs/mcp.md",
	target: "_blank",
	rel: "noopener noreferrer"
}, ax = { class: "mcp__subheading" }, ox = { class: "mcp__row" }, sx = { class: "mcp__hint mcp__hint--small" }, cx = { class: "mcp__subheading" }, lx = {
	key: 5,
	class: "mcp__hint"
}, ux = {
	key: 6,
	class: "mcp__scroll"
}, dx = { class: "mcp__table" }, fx = { scope: "col" }, px = { scope: "col" }, mx = { scope: "col" }, hx = { scope: "col" }, gx = { scope: "col" }, _x = { class: "hidden-visually" }, vx = { scope: "row" }, yx = { class: "mcp__sub" }, bx = {
	key: 0,
	class: "mcp__blocked"
}, xx = { class: "mcp__hint mcp__hint--small" }, Sx = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "McpSettings",
	setup(e) {
		let t = T(null), r = T(!1), i = T(""), a = T(""), o = T(""), s = T("");
		async function c() {
			try {
				t.value = await ex.get(), o.value = String(t.value.keyDays);
			} catch (e) {
				i.value = e.response?.status === 403 ? k("rechnungswerk", "Den KI-Zugriff schalten nur Nextcloud-Administratoren ein.") : k("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}
		async function l(e) {
			r.value = !0, a.value = "";
			try {
				t.value = await ex.setSwitchedOn(e);
			} catch (e) {
				a.value = d(e);
			} finally {
				r.value = !1;
			}
		}
		function d(e) {
			return e.response?.data?.error ?? k("rechnungswerk", "Die Einstellung konnte nicht gespeichert werden.");
		}
		async function f() {
			s.value = "";
			let e = Number(o.value);
			if (o.value.trim() === "" || !Number.isInteger(e)) s.value = k("rechnungswerk", "Bitte eine ganze Zahl eingeben.");
			else {
				r.value = !0;
				try {
					t.value = await ex.setKeyDays(e), o.value = String(t.value.keyDays);
				} catch (e) {
					s.value = d(e);
				} finally {
					r.value = !1;
				}
			}
		}
		function p(e) {
			if (e.via === "key") return e.keyName === null ? k("rechnungswerk", "Schlüssel (gelöscht)") : k("rechnungswerk", "Schlüssel „{name}“", { name: e.keyName });
			let t = e.credential.length > 16 ? `${e.credential.slice(0, 16)}…` : e.credential;
			return k("rechnungswerk", "OAuth-Client {id}", { id: t });
		}
		async function m(e, n) {
			r.value = !0, a.value = "";
			try {
				t.value = n ? await ex.blockAccess(e.id) : await ex.unblockAccess(e.id);
			} catch (e) {
				a.value = d(e);
			} finally {
				r.value = !1;
			}
		}
		return Ht(c), (e, c) => (X(), H("div", tx, [
			n("p", nx, G(U(k)("rechnungswerk", "Claude kann RechnungsWerk über MCP lesen, Rechnungsentwürfe anlegen, festschreiben, stornieren und versenden, immer mit den Rechten der angemeldeten Person. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			i.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : Y("", !0),
			t.value ? (X(), H(F, { key: 1 }, [
				t.value.licensed ? Y("", !0) : (X(), R(U($), {
					key: 0,
					type: "info"
				}, {
					default: N(() => [n("p", null, G(U(k)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von Claude ab, die Einstellungen bleiben gespeichert.")), 1), L(w4)]),
					_: 1
				})),
				L(U(wt), {
					modelValue: t.value.switchedOn,
					disabled: r.value || !t.value.licensed && !t.value.switchedOn,
					type: "switch",
					"onUpdate:modelValue": l
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "MCP-Endpunkt eingeschaltet")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				a.value ? (X(), R(U($), {
					key: 1,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : Y("", !0),
				t.value.switchedOn && t.value.ready ? (X(), R(U($), {
					key: 2,
					type: "success"
				}, {
					default: N(() => [n("p", null, G(U(k)("rechnungswerk", "Der Endpunkt ist eingerichtet. In Claude wird diese Adresse eingetragen:")), 1), n("p", null, [n("code", null, G(t.value.resourceUrl), 1)])]),
					_: 1
				})) : t.value.switchedOn && t.value.problems.length ? (X(), R(U($), {
					key: 3,
					type: "warning"
				}, {
					default: N(() => [(X(!0), H(F, null, u(t.value.problems, (e) => (X(), H("p", {
						key: e,
						class: "mcp__problem"
					}, G(e), 1))), 128))]),
					_: 1
				})) : Y("", !0),
				n("p", rx, [V(G(U(k)("rechnungswerk", "Für Schlüssel ist kein occ nötig: Die Endpunkt-URL wird beim Einschalten automatisch gesetzt, und die Nutzer erzeugen ihre Schlüssel selbst in RechnungsWerk unter Einstellungen › KI-Zugriff. Nur die zugelassenen oidc-Clients für claude.ai werden weiterhin per occ eingetragen. Die Schritte stehen in der Anleitung.")) + " ", 1), n("a", ix, G(U(k)("rechnungswerk", "Anleitung öffnen")), 1)]),
				n("h4", ax, G(U(k)("rechnungswerk", "Gültigkeit neuer Schlüssel")), 1),
				s.value ? (X(), R(U($), {
					key: 4,
					type: "error",
					text: s.value
				}, null, 8, ["text"])) : Y("", !0),
				n("div", ox, [L(U(gt), {
					id: "mcp-key-days",
					modelValue: o.value,
					"onUpdate:modelValue": c[0] ||= (e) => o.value = e,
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
					disabled: r.value || o.value === String(t.value.keyDays),
					onClick: f
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				n("p", sx, G(U(k)("rechnungswerk", "Zwischen {min} und {max} Tagen. Gilt für Schlüssel, die danach erzeugt werden.", {
					min: String(t.value.minKeyDays),
					max: String(t.value.maxKeyDays)
				})), 1),
				n("h4", cx, G(U(k)("rechnungswerk", "Zugänge")), 1),
				t.value.accesses.length === 0 ? (X(), H("p", lx, G(U(k)("rechnungswerk", "Noch keine Verbindungen.")), 1)) : (X(), H("div", ux, [n("table", dx, [n("thead", null, [n("tr", null, [
					n("th", fx, G(U(k)("rechnungswerk", "Person")), 1),
					n("th", px, G(U(k)("rechnungswerk", "Seit")), 1),
					n("th", mx, G(U(k)("rechnungswerk", "Zuletzt benutzt")), 1),
					n("th", hx, G(U(k)("rechnungswerk", "Status")), 1),
					n("th", gx, [n("span", _x, G(U(k)("rechnungswerk", "Aktionen")), 1)])
				])]), n("tbody", null, [(X(!0), H(F, null, u(t.value.accesses, (e) => (X(), H("tr", { key: e.id }, [
					n("th", vx, [V(G(e.displayName) + " ", 1), n("span", yx, G(p(e)), 1)]),
					n("td", null, G(U(S4)(e.firstSeen)), 1),
					n("td", null, G(U(S4)(e.lastUsed)), 1),
					n("td", null, [e.blockedAt === null ? (X(), H(F, { key: 1 }, [V(G(U(k)("rechnungswerk", "Aktiv")), 1)], 64)) : (X(), H("span", bx, G(U(k)("rechnungswerk", "Gesperrt")), 1))]),
					n("td", null, [e.blockedAt === null ? (X(), R(U(B), {
						key: 1,
						disabled: r.value,
						onClick: (t) => m(e, !0)
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Sperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : (X(), R(U(B), {
						key: 0,
						disabled: r.value,
						onClick: (t) => m(e, !1)
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Entsperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"]))])
				]))), 128))])])])),
				n("p", xx, G(U(k)("rechnungswerk", "Alle Zugänge auf einmal sperrst du, indem du den MCP-Endpunkt ausschaltest.")), 1)
			], 64)) : Y("", !0)
		]));
	}
}), [["__scopeId", "data-v-811d8800"]]), Cx = () => Gs("/license"), wx = (e) => Js("/license", { key: e }), Tx = () => Ks("/license/trial", {}), Ex = () => Ks("/license/refresh", {}), Dx = () => Ys("/license"), Ox = { class: "rw-werkplus" }, kx = { class: "rw-hint" }, Ax = ["href"], jx = { key: 0 }, Mx = { key: 1 }, Nx = ["href"], Px = {
	key: 6,
	class: "rw-werkplus__facts"
}, Fx = {
	key: 7,
	class: "rw-hint"
}, Ix = {
	key: 8,
	class: "rw-field"
}, Lx = ["placeholder"], Rx = {
	key: 9,
	class: "rw-hint"
}, zx = { class: "rw-werkplus__actions" }, Bx = { class: "rw-werkplus__privacy" }, Vx = { class: "rw-werkplus__label" }, Hx = { class: "rw-hint" }, Ux = { class: "rw-hint" }, Wx = { class: "rw-hint" }, Gx = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "WerkPlusSettings",
	setup(e) {
		let t = tc(), r = T(null), i = T(""), a = T(!1), o = T(""), s = T(""), c = T(""), l = T(""), u = T(""), d = T(!1), f = T(!1), p = ["TRIAL_ALREADY_USED"], m = M(() => r.value?.canManage === !0 && !r.value.storeTooNew), h = M(() => r.value?.state === "valid" || r.value?.state === "grace"), g = M(() => r.value?.trial === !0 && h.value), _ = M(() => r.value?.trialEnded === !0 || r.value?.trial === !0 && r.value.state === "expired"), v = M(() => r.value?.tier === "werkplus" ? r.value.trial ? k("rechnungswerk", "WerkPlus – Testzeitraum") : "WerkPlus" : k("rechnungswerk", "Frei")), y = M(() => {
			let e = r.value;
			return !e || e.storeTooNew ? "" : e.keySet ? g.value || _.value ? k("rechnungswerk", "Jetzt kaufen") : "" : k("rechnungswerk", "WerkPlus kaufen");
		}), b = M(() => g.value || _.value), ee = M(() => {
			let e = r.value?.licenseValidUntil, t = e ? Math.max(0, Math.ceil((new Date(e).getTime() - Date.now()) / 864e5)) : 0;
			return t === 1 ? k("rechnungswerk", "noch 1 Tag") : k("rechnungswerk", "noch {days} Tage", { days: t });
		}), x = M(() => {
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
		async function re() {
			try {
				r.value = await Cx(), o.value = "";
			} catch (e) {
				o.value = e.message ?? k("rechnungswerk", "Lizenzstatus konnte nicht geladen werden.");
			}
		}
		async function ie(e) {
			a.value = !0, s.value = "", c.value = "", l.value = "";
			try {
				r.value = await e(), i.value = "";
			} catch (e) {
				let { message: t, code: n } = e, r = t ?? k("rechnungswerk", "WerkPlus hat einen Fehler gemeldet. Bitte versuche es später erneut.");
				n && p.includes(n) ? l.value = r : (s.value = r, c.value = n ?? ""), await re();
			} finally {
				a.value = !1;
			}
		}
		function C() {
			return u.value = "", ie(() => wx(i.value.trim()));
		}
		function w() {
			return f.value = !1, u.value = "", ie(async () => {
				let e = await Tx();
				return u.value = e.key, e.status;
			});
		}
		function E() {
			return ie(Ex);
		}
		function D() {
			return d.value = !1, u.value = "", ie(Dx);
		}
		return Ht(re), (e, p) => (X(), H("div", Ox, [
			n("p", kx, [V(G(U(k)("rechnungswerk", "Mit einem WerkPlus-Schlüssel schaltet RechnungsWerk zusätzliche Funktionen frei. Ohne Schlüssel bleibt alles, wie es ist.")) + " " + G(U(k)("rechnungswerk", "Der Schlüssel gilt für alle Werk-Apps dieser Nextcloud und muss nur in einer davon eingetragen werden.")) + " ", 1), U(t).features ? (X(), H("a", {
				key: 0,
				class: "rw-werkplus__link",
				href: U(t).features,
				target: "_blank",
				rel: "noopener noreferrer"
			}, G(U(k)("rechnungswerk", "Welche Funktionen WerkPlus bietet")), 9, Ax)) : Y("", !0)]),
			o.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : Y("", !0),
			r.value ? (X(), H(F, { key: 1 }, [
				r.value.storeTooNew ? (X(), R(U($), {
					key: 0,
					type: "warning",
					text: U(k)("rechnungswerk", "Eine andere Werk-App hat die Lizenz in einem neueren Format gespeichert. Bitte aktualisiere RechnungsWerk.")
				}, null, 8, ["text"])) : Y("", !0),
				x.value ? (X(), R(U($), {
					key: 1,
					type: x.value.type,
					text: x.value.text
				}, null, 8, ["type", "text"])) : Y("", !0),
				u.value ? (X(), R(U($), {
					key: 2,
					type: "success",
					class: "rw-werkplus__trial-key"
				}, {
					default: N(() => [
						h.value ? (X(), H("p", jx, G(U(k)("rechnungswerk", "Der Testzeitraum läuft. Das ist dein WerkPlus-Schlüssel:")), 1)) : (X(), H("p", Mx, G(U(k)("rechnungswerk", "Der Testzeitraum ist gestartet, die Lizenz konnte aber noch nicht geprüft werden. Mit „Jetzt prüfen“ versuchst du es erneut. Das ist dein WerkPlus-Schlüssel:")), 1)),
						n("p", null, [n("code", null, G(u.value), 1)]),
						n("p", null, G(U(k)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er ist hinterlegt, wird aber nur jetzt vollständig angezeigt.")), 1)
					]),
					_: 1
				})) : Y("", !0),
				l.value ? (X(), R(U($), {
					key: 3,
					type: "info",
					text: l.value
				}, null, 8, ["text"])) : Y("", !0),
				s.value ? (X(), R(U($), {
					key: 4,
					type: "error"
				}, {
					default: N(() => [n("p", null, G(s.value), 1), c.value === "TRIAL_UNAVAILABLE" && U(t).trial ? (X(), H("a", {
						key: 0,
						class: "rw-werkplus__link",
						href: U(t).trial,
						target: "_blank",
						rel: "noopener noreferrer"
					}, G(U(k)("rechnungswerk", "Testzeitraum auf werkwolke.de")), 9, Nx)) : Y("", !0)]),
					_: 1
				})) : r.value.lastError && !_.value ? (X(), R(U($), {
					key: 5,
					type: "warning",
					text: r.value.lastError.message
				}, null, 8, ["text"])) : Y("", !0),
				r.value.keySet ? (X(), H("dl", Px, [
					n("dt", null, G(U(k)("rechnungswerk", "Tarif")), 1),
					n("dd", null, G(v.value), 1),
					g.value && r.value.licenseValidUntil ? (X(), H(F, { key: 0 }, [n("dt", null, G(U(k)("rechnungswerk", "Testzeitraum läuft bis")), 1), n("dd", null, G(S(r.value.licenseValidUntil)) + " (" + G(ee.value) + ")", 1)], 64)) : !r.value.trial && r.value.licenseValidUntil && h.value ? (X(), H(F, { key: 1 }, [te(r.value.licenseValidUntil) ? (X(), H(F, { key: 0 }, [n("dt", null, G(U(k)("rechnungswerk", "Laufzeit")), 1), n("dd", null, G(U(k)("rechnungswerk", "abgelaufen, Karenz bis {date}", { date: r.value.graceUntil ? S(r.value.graceUntil) : "" })), 1)], 64)) : (X(), H(F, { key: 1 }, [n("dt", null, G(U(k)("rechnungswerk", "Laufzeit bis")), 1), n("dd", null, G(S(r.value.licenseValidUntil)), 1)], 64))], 64)) : Y("", !0),
					r.value.licensedEmployees ? (X(), H(F, { key: 2 }, [n("dt", null, G(U(k)("rechnungswerk", "Lizenzierte Mitarbeitende")), 1), n("dd", null, G(r.value.licensedEmployees), 1)], 64)) : Y("", !0),
					n("dt", null, G(U(k)("rechnungswerk", "Letzte erfolgreiche Prüfung")), 1),
					n("dd", null, G(r.value.lastCheckAt ? ne(r.value.lastCheckAt) : U(k)("rechnungswerk", "noch keine")), 1),
					n("dt", null, G(U(k)("rechnungswerk", "Schlüssel")), 1),
					n("dd", null, G(r.value.keyHint), 1)
				])) : Y("", !0),
				!r.value.canManage && !r.value.storeTooNew ? (X(), H("p", Fx, G(U(k)("rechnungswerk", "Den Schlüssel können nur Nextcloud-Admins eintragen oder entfernen, weil er für alle Werk-Apps dieser Nextcloud gilt.")), 1)) : Y("", !0),
				m.value ? (X(), H("label", Ix, [n("span", null, G(U(k)("rechnungswerk", "WerkPlus-Schlüssel")), 1), Z(n("input", {
					"onUpdate:modelValue": p[0] ||= (e) => i.value = e,
					class: "rw-input",
					type: "text",
					autocomplete: "off",
					spellcheck: "false",
					placeholder: r.value.keySet ? U(k)("rechnungswerk", "gespeichert, leer lassen") : "wp_…"
				}, null, 8, Lx), [[O, i.value]])])) : Y("", !0),
				b.value ? (X(), H("p", Rx, G(U(k)("rechnungswerk", "Mit dem Kauf bekommst du einen eigenen Schlüssel. Trage ihn hier ein, er ersetzt den Testschlüssel.")), 1)) : Y("", !0),
				n("div", zx, [
					m.value ? (X(), R(U(B), {
						key: 0,
						variant: "primary",
						disabled: a.value || !i.value.trim() && !r.value.keySet,
						onClick: C
					}, {
						default: N(() => [V(G(r.value.keySet ? U(k)("rechnungswerk", "Speichern und prüfen") : U(k)("rechnungswerk", "Schlüssel prüfen und speichern")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0),
					m.value && !r.value.keySet ? (X(), R(U(B), {
						key: 1,
						disabled: a.value,
						onClick: p[1] ||= (e) => f.value = !0
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "30 Tage testen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0),
					y.value && U(t).buy ? (X(), R(U(B), {
						key: 2,
						href: U(t).buy,
						target: "_blank"
					}, {
						default: N(() => [V(G(y.value), 1)]),
						_: 1
					}, 8, ["href"])) : Y("", !0),
					r.value.keySet && !r.value.storeTooNew ? (X(), R(U(B), {
						key: 3,
						disabled: a.value,
						onClick: E
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Jetzt prüfen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0),
					m.value && r.value.keySet ? (X(), R(U(B), {
						key: 4,
						variant: "tertiary",
						disabled: a.value,
						onClick: p[2] ||= (e) => d.value = !0
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Schlüssel entfernen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0)
				]),
				n("div", Bx, [
					n("span", Vx, G(U(k)("rechnungswerk", "Was an WerkPlus übertragen wird")), 1),
					n("p", Hx, G(U(k)("rechnungswerk", "Eine aus dieser Nextcloud abgeleitete Kennung, die Versionen der aktivierten Werk-Apps und, sobald vorhanden, der Schlüssel. Nicht übertragen werden Rechnungen, Kunden oder andere Belegdaten, Personendaten, Nextcloud-Benutzer- oder Datei-IDs.")), 1),
					n("p", Ux, G(U(k)("rechnungswerk", "Die Lizenz wird auf diesem Server geprüft. Ist WerkPlus nicht erreichbar, arbeitet RechnungsWerk normal weiter.")), 1),
					n("p", Wx, [V(G(U(k)("rechnungswerk", "Kennung dieser Nextcloud:")) + " ", 1), n("code", null, G(r.value.instanceUuid), 1)])
				])
			], 64)) : Y("", !0),
			L(qp, {
				open: f.value,
				name: U(k)("rechnungswerk", "WerkPlus 30 Tage testen"),
				message: U(k)("rechnungswerk", "Der Testzeitraum läuft 30 Tage, braucht keine Zahlungsdaten, gilt für alle Werk-Apps dieser Nextcloud und ist je Nextcloud nur einmal möglich. Jetzt starten?"),
				confirmLabel: U(k)("rechnungswerk", "Testzeitraum starten"),
				onClose: p[3] ||= (e) => f.value = !1,
				onConfirm: w
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(qp, {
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
function Kx(e) {
	if (typeof e != "string") return null;
	let t = e.trim().replace(/^#/, "");
	if (t.length === 3 && (t = t.split("").map((e) => e + e).join("")), !/^[0-9a-fA-F]{6}$/.test(t)) return null;
	let n = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, r = parseInt(t, 16);
	return .2126 * n(r >> 16 & 255) + .7152 * n(r >> 8 & 255) + .0722 * n(r & 255);
}
function qx(e, t) {
	let [n, r] = e > t ? [e, t] : [t, e];
	return (n + .05) / (r + .05);
}
function Jx(e) {
	let t = Kx(e);
	return t === null ? "#000000" : qx(t, 1) >= qx(t, 0) ? "#ffffff" : "#000000";
}
function Yx(e) {
	let t = Kx(e);
	return t !== null && qx(t, 1) < 4.5;
}
// src/utils/invoiceNumber.ts
function Xx(e, t, n, r, i) {
	return e.replace(/\{YYYY\}/g, String(n).padStart(4, "0")).replace(/\{YY\}/g, String(n % 100).padStart(2, "0")).replace(/\{MM\}/g, String(r).padStart(2, "0")).replace(/\{DD\}/g, String(i).padStart(2, "0")).replace(/\{(#+)\}/g, (e, n) => String(t).padStart(n.length, "0"));
}
// src/utils/fileName.ts
var Zx = {
	ä: "ae",
	ö: "oe",
	ü: "ue",
	ß: "ss",
	Ä: "Ae",
	Ö: "Oe",
	Ü: "Ue"
};
function Qx(e, t) {
	let n = (e) => String(e).padStart(2, "0"), r = {
		"{nummer}": t.nummer,
		"{YYYY}": String(t.date.getFullYear()),
		"{MM}": n(t.date.getMonth() + 1),
		"{DD}": n(t.date.getDate()),
		"{kunde}": t.kunde.replace(/[äöüßÄÖÜ]/g, (e) => Zx[e] ?? e),
		"{typ}": t.typ
	}, i = e.replace(/\{nummer\}|\{YYYY\}|\{MM\}|\{DD\}|\{kunde\}|\{typ\}/g, (e) => r[e]);
	return i = i.replace(/[/\\:*?"<>|]/g, "-").replace(/\s+/g, " ").replace(/^[\s.]+|[\s.]+$/g, "").slice(0, 120), (i || "rechnung-1") + ".pdf";
}
// src/views/SettingsView.vue?vue&type=script&setup=true&lang.ts
var $x = { class: "rw-view rw-view--narrow" }, e5 = { class: "rw-settings-title" }, t5 = {
	key: 0,
	class: "rw-settingspage"
}, n5 = { class: "rw-settingspage__content" }, r5 = { class: "rw-section" }, i5 = { class: "rw-field" }, a5 = { class: "rw-field" }, o5 = { class: "rw-form-row" }, s5 = { class: "rw-field" }, c5 = { class: "rw-field" }, l5 = { class: "rw-form-row" }, u5 = { class: "rw-field" }, d5 = ["placeholder"], f5 = { class: "rw-field" }, p5 = ["placeholder"], m5 = { class: "rw-form-row" }, h5 = { class: "rw-field" }, g5 = ["placeholder"], _5 = { class: "rw-field" }, v5 = ["placeholder"], y5 = { class: "rw-field" }, b5 = ["placeholder"], x5 = { class: "rw-hint" }, S5 = { class: "rw-form-row" }, C5 = { class: "rw-field" }, w5 = { class: "rw-field" }, T5 = { class: "rw-field" }, E5 = { class: "rw-hint" }, D5 = { class: "rw-field" }, O5 = ["value"], k5 = { class: "rw-hint" }, A5 = { class: "rw-section" }, j5 = { class: "rw-form-row" }, M5 = { class: "rw-field" }, N5 = { class: "rw-field" }, P5 = { class: "rw-field" }, F5 = { class: "rw-hint" }, I5 = { class: "rw-field" }, L5 = ["placeholder"], R5 = { class: "rw-form-row" }, z5 = { class: "rw-field" }, B5 = { class: "rw-field" }, V5 = { class: "rw-hint" }, H5 = { class: "rw-section" }, U5 = { class: "rw-field rw-field--inline" }, W5 = { class: "rw-accent" }, G5 = ["aria-label"], K5 = { class: "rw-field" }, q5 = { class: "rw-accent-preview" }, J5 = { class: "rw-hint" }, Y5 = {
	key: 0,
	class: "rw-hint"
}, X5 = { class: "rw-field" }, Z5 = { class: "rw-logo" }, Q5 = ["src", "alt"], $5 = {
	key: 1,
	class: "rw-logo__empty"
}, e7 = { class: "rw-logo__actions" }, t7 = { class: "rw-hint" }, n7 = { class: "rw-field" }, r7 = { class: "rw-hint" }, i7 = { class: "rw-field" }, a7 = { class: "rw-hint" }, o7 = { class: "rw-field" }, s7 = ["placeholder"], c7 = { class: "rw-hint" }, l7 = { class: "rw-section" }, u7 = { class: "rw-field" }, d7 = { class: "rw-hint" }, f7 = { class: "rw-field" }, p7 = { class: "rw-hint" }, m7 = { class: "rw-field rw-reset-mode" }, h7 = { class: "rw-hint" }, g7 = { class: "rw-section" }, _7 = { class: "rw-field" }, v7 = { class: "rw-hint" }, y7 = { class: "rw-field rw-reset-mode" }, b7 = { class: "rw-hint" }, x7 = { class: "rw-section" }, S7 = { class: "rw-field" }, C7 = { class: "rw-hint" }, w7 = { class: "rw-section" }, T7 = {
	key: 0,
	class: "rw-field"
}, E7 = ["placeholder"], D7 = { class: "rw-hint" }, O7 = {
	key: 1,
	class: "rw-field tax-rate-field"
}, k7 = ["value"], A7 = { class: "rw-field" }, j7 = ["onUpdate:modelValue", "aria-label"], M7 = ["onUpdate:modelValue", "placeholder"], N7 = { class: "rw-hint" }, P7 = { class: "rw-field" }, F7 = ["placeholder"], I7 = { class: "rw-section" }, L7 = { class: "rw-field rw-field--narrow" }, R7 = { class: "rw-hint" }, z7 = { class: "rw-section" }, B7 = { class: "rw-field" }, V7 = { class: "rw-hint" }, H7 = { class: "rw-form-row" }, U7 = { class: "rw-field" }, W7 = { class: "rw-field" }, G7 = { class: "rw-section" }, K7 = { class: "rw-field" }, q7 = { class: "rw-archive-folder" }, J7 = {
	key: 0,
	class: "rw-archive-folder__path"
}, Y7 = {
	key: 1,
	class: "rw-archive-folder__empty"
}, X7 = { class: "rw-field" }, Z7 = ["placeholder"], Q7 = { class: "rw-hint" }, $7 = { class: "rw-section" }, e9 = { class: "rw-hint" }, t9 = { class: "rw-form-row" }, n9 = { class: "rw-field" }, r9 = { class: "rw-field rw-field--narrow" }, i9 = { class: "rw-field rw-field--narrow" }, a9 = { value: "none" }, o9 = { class: "rw-form-row" }, s9 = { class: "rw-field" }, c9 = { class: "rw-field" }, l9 = ["placeholder"], u9 = { class: "smtp-test" }, d9 = { class: "rw-section" }, f9 = { class: "rw-hint" }, p9 = { class: "rw-form-row" }, m9 = { class: "rw-field" }, h9 = { class: "rw-field rw-field--narrow" }, g9 = { class: "rw-field rw-field--narrow" }, _9 = { class: "rw-form-row" }, v9 = { class: "rw-field" }, y9 = { class: "rw-field" }, b9 = ["placeholder"], x9 = { class: "rw-section" }, S9 = { class: "rw-hint" }, C9 = { class: "rw-section" }, w9 = { class: "rw-hint rw-access-intro" }, T9 = { class: "rw-access-group" }, E9 = { class: "rw-access-label" }, D9 = { class: "rw-hint rw-access-desc" }, O9 = { class: "rw-access-group" }, k9 = { class: "rw-access-label" }, A9 = { class: "rw-hint rw-access-desc" }, j9 = { class: "rw-section" }, M9 = { class: "rw-section" }, N9 = { class: "rw-section" }, P9 = { class: "rw-action-bar" }, F9 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "SettingsView",
	setup(e) {
		let t = Kr(), r = Yu(), i = xc(), a = T([]);
		C(() => r.settings, () => {
			if (r.settings === null) return;
			let e = r.taxRateOptions;
			a.value = e.map((e) => ({
				percentInput: cd(e.rateBp),
				label: e.label ?? ""
			}));
		}, { immediate: !0 });
		let o = T(null), s = [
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
		], c = {
			customerNumber: k("rechnungswerk", "Kundennummer"),
			contactPerson: k("rechnungswerk", "Ansprechpartner"),
			orderNumber: k("rechnungswerk", "Bestellnummer"),
			referenceNumber: k("rechnungswerk", "Referenznummer"),
			buyerReference: k("rechnungswerk", "Leitweg-ID"),
			contractNumber: k("rechnungswerk", "Vertragsnummer"),
			projectReference: k("rechnungswerk", "Projekt"),
			supplierNumber: k("rechnungswerk", "Lieferantennummer")
		}, l = Bu.map((e) => ({
			value: e,
			label: c[e]
		}));
		function d(e, t) {
			o.value && (o.value.infoHidden = eb(o.value.infoHidden, e, t));
		}
		let f = T([]), p = M(() => {
			let e = f.value, t = o.value?.timezone ?? "";
			return t !== "" && !e.includes(t) && (e = [t, ...e]), [{
				id: "",
				label: k("rechnungswerk", "Automatisch")
			}, ...e.map((e) => ({
				id: e,
				label: e
			}))];
		}), m = M({
			get: () => o.value?.timezone ?? "",
			set(e) {
				o.value && (o.value.timezone = e || null);
			}
		}), h = M(() => !!o.value?.vatId?.trim() || !!o.value?.registerNumber?.trim()), g = M(() => [
			{
				label: k("rechnungswerk", "Firma"),
				items: [
					{
						key: "firma",
						label: k("rechnungswerk", "Firma"),
						icon: ob
					},
					{
						key: "bank",
						label: k("rechnungswerk", "Bankverbindung"),
						icon: fb
					},
					{
						key: "branding",
						label: k("rechnungswerk", "Branding"),
						icon: vb
					}
				]
			},
			{
				label: k("rechnungswerk", "Belege"),
				items: [
					{
						key: "rechnungsnummer",
						label: k("rechnungswerk", "Rechnungsnummer"),
						icon: fs
					},
					{
						key: "angebotsnummer",
						label: k("rechnungswerk", "Angebotsnummer"),
						icon: wb
					},
					{
						key: "dateiname",
						label: k("rechnungswerk", "PDF-Dateiname"),
						icon: $a
					},
					{
						key: "texte",
						label: k("rechnungswerk", "Standardtexte"),
						icon: Ab
					}
				]
			},
			{
				label: k("rechnungswerk", "Buchhaltung"),
				items: [{
					key: "steuer",
					label: k("rechnungswerk", "Steuer"),
					icon: Ib
				}, {
					key: "zahlung",
					label: k("rechnungswerk", "Zahlung"),
					icon: Hb
				}]
			},
			{
				label: k("rechnungswerk", "Versand"),
				items: [
					{
						key: "versand",
						label: k("rechnungswerk", "Versand"),
						icon: Jb
					},
					{
						key: "smtp",
						label: k("rechnungswerk", "Eigenes SMTP-Konto"),
						icon: e8
					},
					{
						key: "datev",
						label: k("rechnungswerk", "DATEV-Rückmeldung"),
						icon: o8
					}
				]
			},
			{
				label: k("rechnungswerk", "Ablage & Zugriff"),
				items: [{
					key: "ablage",
					label: k("rechnungswerk", "Ablage in Nextcloud"),
					icon: f8
				}, {
					key: "zugriff",
					label: k("rechnungswerk", "Zugriff & Administration"),
					icon: v8
				}]
			},
			{
				label: k("rechnungswerk", "Lizenz"),
				items: [
					{
						key: "werkplus",
						label: k("rechnungswerk", "WerkPlus"),
						icon: w8
					},
					{
						key: "apikeys",
						label: k("rechnungswerk", "API-Schlüssel"),
						icon: A8
					},
					{
						key: "mcp",
						label: k("rechnungswerk", "KI-Zugriff über MCP"),
						icon: f4
					}
				]
			}
		]), _ = T("firma");
		function v() {
			t.push({ name: "text-snippets" });
		}
		let y = T(null), b = T(!1), ee = T(""), x = T(null);
		async function te(e) {
			ee.value = e, await mt(), x.value?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}
		let ne = T(!1), re = T(!1), ie = T(!1), w = T(!1), E = T(!1), D = T(0), ae = T((/* @__PURE__ */ new Date()).getFullYear()), oe = T((/* @__PURE__ */ new Date()).getMonth() + 1), se = T((/* @__PURE__ */ new Date()).getDate()), ce = T(null), le = T(0), A = T(null), ue = T(null), de = M(() => o.value?.accentColor || "#2c3e50"), fe = M(() => ({
			background: de.value,
			color: Jx(de.value)
		})), pe = M(() => Yx(de.value));
		function me(e) {
			o.value && (o.value.accentColor = e ?? null);
		}
		let he = T([]), j = T([]), ge = T([]), _e = T(!1), ve = T(!1), P = T(""), ye = null, be = T(""), xe = T(""), Se = T(!1), Ce = T(""), we = T(!1), Te = T(!1), Ee = M(() => o.value?.logoFileId ? Ku(o.value.logoFileId) : ""), De = M(() => _e.value ? k("rechnungswerk", "Suche läuft\xA0…") : P.value.trim().length < 2 ? k("rechnungswerk", "Tippe einen Namen (mind. 2 Zeichen), um Nutzer oder Gruppen zu finden.") : k("rechnungswerk", "Keine Treffer.")), Oe = M(() => o.value?.numberResetMode === "continuous" || ae.value === ce.value ? D.value : 0), ke = M(() => Oe.value + 1), Ae = M(() => {
			if (!o.value) return "";
			let e = ue.value && ue.value > 0 ? ue.value : ke.value;
			return Xx(o.value.numberFormat || "RE-{YYYY}-{####}", e, ae.value, oe.value, se.value);
		}), je = M(() => {
			if (!o.value) return "";
			let e = o.value.quoteNumberResetMode === "continuous" || ae.value === A.value ? le.value : 0;
			return Xx(o.value.quoteNumberFormat || "AN-{YYYY}-{####}", e + 1, ae.value, oe.value, se.value);
		}), Me = M(() => o.value ? Qx(o.value.fileNameFormat || "{nummer}", {
			nummer: Ae.value,
			date: /* @__PURE__ */ new Date(),
			kunde: "Muster GmbH",
			typ: "Rechnung"
		}) : "");
		Ht(async () => {
			try {
				await r.fetch(), Fe();
				let e = await _c();
				he.value = Ne(e.admins), j.value = Ne(e.users);
			} catch (e) {
				Ze(e, k("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function Ne(e) {
			return e.map((e) => ({
				id: e,
				type: e.startsWith("group:") ? "group" : "user",
				displayName: e.replace(/^(user|group):/, "")
			}));
		}
		function Pe(e) {
			P.value = e, ye && clearTimeout(ye), e.trim().length < 2 ? (ge.value = [], _e.value = !1) : (_e.value = !0, ye = setTimeout(async () => {
				try {
					ge.value = await yc(e.trim());
				} catch {
					ge.value = [];
				} finally {
					_e.value = !1;
				}
			}, 300));
		}
		function Fe() {
			let e = r.settings;
			if (e) {
				D.value = e.numberCounter, ce.value = e.numberCounterYear, le.value = e.quoteNumberCounter, A.value = e.quoteNumberCounterYear;
				{
					let t = e.numberResetMode === "continuous" || ae.value === e.numberCounterYear ? e.numberCounter : 0;
					ue.value = t + 1;
				}
				y.value = e.archiveFolderPath ?? null, f.value = e.timezones ?? [], o.value = {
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
					...i ? {
						sepaCreditorId: e.sepaCreditorId ?? "",
						sepaPrenoticeDays: e.sepaPrenoticeDays,
						sepaLeadDays: e.sepaLeadDays
					} : {}
				};
			}
		}
		function Ie(e) {
			o.value && (e ? ne.value = !0 : o.value.smallBusiness = !1);
		}
		function Le() {
			ne.value = !1, o.value && (o.value.smallBusiness = !0);
		}
		function Re(e) {
			o.value && (e ? re.value = !0 : o.value.datevAutoSend = !1);
		}
		function ze() {
			re.value = !1, o.value && (o.value.datevAutoSend = !0);
		}
		function Be(e) {
			o.value && (e ? ie.value = !0 : o.value.archiveEnabled = !1);
		}
		function I() {
			ie.value = !1, o.value && (o.value.archiveEnabled = !0);
		}
		function Ve(e) {
			o.value && e !== o.value.numberResetMode && (e === "continuous" ? w.value = !0 : o.value.numberResetMode = "yearly");
		}
		function Ue() {
			w.value = !1, o.value && (o.value.numberResetMode = "continuous");
		}
		function We(e) {
			o.value && e !== o.value.quoteNumberResetMode && (e === "continuous" ? E.value = !0 : o.value.quoteNumberResetMode = "yearly");
		}
		function Ge() {
			E.value = !1, o.value && (o.value.quoteNumberResetMode = "continuous");
		}
		async function Ke() {
			let e;
			try {
				e = await Fc(k("rechnungswerk", "Zielordner für die Ablage wählen")).setMultiSelect(!1).setMimeTypeFilter(["httpd/unix-directory"]).allowDirectories(!0).addButton({
					label: k("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof Mc) return;
				Ze(e, k("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				b.value = !0, ee.value = "";
				try {
					let t = await qu(e);
					o.value && (o.value.archiveFolderId = t.archiveFolderId), y.value = t.archiveFolderPath;
				} catch (e) {
					Ze(e, k("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				} finally {
					b.value = !1;
				}
			}
		}
		async function qe() {
			b.value = !0, ee.value = "";
			try {
				await Ju(), o.value && (o.value.archiveFolderId = null, o.value.archiveEnabled = !1), y.value = null;
			} catch (e) {
				Ze(e, k("rechnungswerk", "Zielordner konnte nicht entfernt werden."));
			} finally {
				b.value = !1;
			}
		}
		async function Je() {
			let e;
			try {
				e = await Fc(k("rechnungswerk", "Firmenlogo wählen")).setMultiSelect(!1).setMimeTypeFilter([
					"image/png",
					"image/jpeg",
					"image/gif"
				]).addButton({
					label: k("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof Mc) return;
				Ze(e, k("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				Te.value = !0, ee.value = "";
				try {
					let t = await Wu(e);
					o.value && (o.value.logoFileId = t.logoFileId);
				} catch (e) {
					Ze(e, k("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				} finally {
					Te.value = !1;
				}
			}
		}
		async function Ye() {
			Te.value = !0, ee.value = "";
			try {
				await Gu(), o.value && (o.value.logoFileId = null);
			} catch (e) {
				Ze(e, k("rechnungswerk", "Logo konnte nicht entfernt werden."));
			} finally {
				Te.value = !1;
			}
		}
		async function z() {
			if (!o.value) return;
			ee.value = "";
			let e = (o.value.numberFormat || "").trim();
			if (o.value.numberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(e)) {
				te(k("rechnungswerk", "Bei jährlichem Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let t = ue.value;
			if (t == null || !Number.isInteger(t) || t < 1) {
				te(k("rechnungswerk", "Die nächste Rechnungsnummer muss eine ganze Zahl ab 1 sein."));
				return;
			}
			if (t < ke.value) {
				te(k("rechnungswerk", "Die nächste Rechnungsnummer muss mindestens {min} sein, da bereits die Nummer {issued} vergeben wurde.", {
					min: ke.value,
					issued: Oe.value
				}));
				return;
			}
			let n = (o.value.quoteNumberFormat || "").trim();
			if (o.value.quoteNumberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(n)) {
				te(k("rechnungswerk", "Bei jährlichem Angebots-Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let i = (o.value.fileNameFormat || "").trim();
			if (i !== "" && !i.includes("{nummer}")) {
				te(k("rechnungswerk", "Das Dateinamen-Schema muss den Platzhalter {nummer} enthalten, damit Dateinamen eindeutig bleiben."));
				return;
			}
			let s = [
				{
					value: o.value.contactEmail,
					label: k("rechnungswerk", "Kontakt-E-Mail")
				},
				{
					value: o.value.smtpFromEmail,
					label: k("rechnungswerk", "Absender-E-Mail")
				},
				{
					value: o.value.datevUploadMail,
					label: k("rechnungswerk", "DATEV-Upload-Mail")
				}
			];
			for (let { value: e, label: t } of s) {
				let n = (e || "").trim();
				if (n !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n)) {
					te(k("rechnungswerk", "Bitte eine gültige E-Mail-Adresse angeben ({field}).", { field: t }));
					return;
				}
			}
			let c = [];
			for (let e of a.value) {
				let t = sd(e.percentInput);
				if (t === null) {
					te(k("rechnungswerk", "Steuersätze bitte mit höchstens einer Nachkommastelle angeben (0 bis 99,9 %)."));
					return;
				}
				let n = e.label.trim();
				c.push({
					rateBp: t,
					label: n === "" ? null : n
				});
			}
			if (!o.value.smallBusiness && !c.some((e) => e.rateBp === o.value.defaultTaxRateBp)) te(k("rechnungswerk", "Der Standard-USt-Satz muss einer der konfigurierten Steuersätze sein."));
			else {
				ve.value = !0;
				try {
					let e = { ...o.value };
					e.taxRates = c, t > ke.value && (e.numberCounter = t - 1), delete e.logoFileId, delete e.archiveFolderId, be.value !== "" && (e.smtpPassword = be.value), xe.value !== "" && (e.imapPassword = xe.value);
					try {
						await r.save(e);
					} catch (e) {
						Ze(e, k("rechnungswerk", "Speichern der Einstellungen fehlgeschlagen."));
						return;
					}
					try {
						await vc({
							admins: he.value.map((e) => e.id),
							users: j.value.map((e) => e.id)
						});
					} catch (e) {
						Ze(e, k("rechnungswerk", "Einstellungen gespeichert, aber die Zugriffsrechte konnten nicht gespeichert werden. Bitte erneut speichern."));
						return;
					}
					be.value = "", xe.value = "", Fe();
				} finally {
					ve.value = !1;
				}
			}
		}
		async function Xe() {
			if (o.value?.smtpHost) {
				Se.value = !0, Ce.value = "";
				try {
					await Vu({
						host: o.value.smtpHost,
						port: o.value.smtpPort ?? 587,
						security: o.value.smtpSecurity || "starttls",
						user: o.value.smtpUser ?? "",
						password: be.value
					}), we.value = !0, Ce.value = k("rechnungswerk", "Verbindung erfolgreich.");
				} catch (e) {
					we.value = !1, Ce.value = e.message ?? k("rechnungswerk", "Verbindung fehlgeschlagen.");
				} finally {
					Se.value = !1;
				}
			}
		}
		function Ze(e, t) {
			te(e.message ?? t), console.error("[rechnungswerk] settings:", e);
		}
		return (e, t) => (X(), H("div", $x, [
			n("h2", e5, G(U(k)("rechnungswerk", "Verwaltung")), 1),
			n("div", {
				ref_key: "errorAnchor",
				ref: x
			}, [ee.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: ee.value
			}, null, 8, ["text"])) : Y("", !0)], 512),
			o.value ? (X(), H("div", t5, [L(g4, {
				groups: g.value,
				modelValue: _.value,
				ariaLabel: U(k)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": t[0] ||= (e) => _.value = e
			}, null, 8, [
				"groups",
				"modelValue",
				"ariaLabel"
			]), n("div", n5, [
				Z(n("section", r5, [
					n("h3", null, G(U(k)("rechnungswerk", "Firma")), 1),
					n("label", i5, [n("span", null, G(U(k)("rechnungswerk", "Firmenname")), 1), Z(n("input", {
						"onUpdate:modelValue": t[1] ||= (e) => o.value.companyName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, o.value.companyName]])]),
					n("label", a5, [n("span", null, G(U(k)("rechnungswerk", "Adresse")), 1), Z(n("textarea", {
						"onUpdate:modelValue": t[2] ||= (e) => o.value.companyAddress = e,
						class: "rw-input",
						rows: "3"
					}, null, 512), [[O, o.value.companyAddress]])]),
					n("div", o5, [n("label", s5, [n("span", null, G(U(k)("rechnungswerk", "USt-IdNr.")), 1), Z(n("input", {
						"onUpdate:modelValue": t[3] ||= (e) => o.value.vatId = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, o.value.vatId]])]), n("label", c5, [n("span", null, G(U(k)("rechnungswerk", "Steuernummer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[4] ||= (e) => o.value.taxNumber = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, o.value.taxNumber]])])]),
					n("div", l5, [n("label", u5, [n("span", null, G(U(k)("rechnungswerk", "Registergericht")), 1), Z(n("input", {
						"onUpdate:modelValue": t[5] ||= (e) => o.value.registerCourt = e,
						class: "rw-input",
						type: "text",
						placeholder: U(k)("rechnungswerk", "z. B. Amtsgericht Stuttgart")
					}, null, 8, d5), [[O, o.value.registerCourt]])]), n("label", f5, [n("span", null, G(U(k)("rechnungswerk", "Registernummer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[6] ||= (e) => o.value.registerNumber = e,
						class: "rw-input",
						type: "text",
						placeholder: U(k)("rechnungswerk", "z. B. HRB 12345")
					}, null, 8, p5), [[O, o.value.registerNumber]])])]),
					n("div", m5, [n("label", h5, [n("span", null, G(U(k)("rechnungswerk", "Sitz")), 1), Z(n("input", {
						"onUpdate:modelValue": t[7] ||= (e) => o.value.registeredOffice = e,
						class: "rw-input",
						type: "text",
						placeholder: U(k)("rechnungswerk", "z. B. Stuttgart")
					}, null, 8, g5), [[O, o.value.registeredOffice]])]), n("label", _5, [n("span", null, G(U(k)("rechnungswerk", "Webseite")), 1), Z(n("input", {
						"onUpdate:modelValue": t[8] ||= (e) => o.value.website = e,
						class: "rw-input",
						type: "text",
						placeholder: U(k)("rechnungswerk", "z. B. www.beispiel.de")
					}, null, 8, v5), [[O, o.value.website]])])]),
					n("label", y5, [n("span", null, G(U(k)("rechnungswerk", "Geschäftsführung oder Vorstand")), 1), Z(n("input", {
						"onUpdate:modelValue": t[9] ||= (e) => o.value.management = e,
						class: "rw-input",
						type: "text",
						placeholder: U(k)("rechnungswerk", "z. B. Geschäftsführer: Max Mustermann")
					}, null, 8, b5), [[O, o.value.management]])]),
					n("p", x5, G(U(k)("rechnungswerk", "Pflichtangaben im Fuß: GmbH, UG und AG nennen Sitz, Registergericht und Registernummer, dazu GmbH und UG alle Geschäftsführer, eine AG alle Vorstandsmitglieder und den Vorsitz des Vorstands, jeweils mit ausgeschriebenem Vornamen. Gibt es einen Aufsichtsrat, gehört dessen Vorsitz in den zusätzlichen Text im Fuß. Eine GmbH & Co. KG nennt dort zusätzlich Firma, Sitz, Registergericht, Registernummer und Geschäftsführer der Komplementärin. Eingetragene Kaufleute, OHG und KG nennen Sitz, Registergericht und Registernummer. Der Sitz ist der Ort laut Handelsregister und steht zusätzlich zur Anschrift, auch wenn der Ort derselbe ist. Leere Felder erscheinen nicht auf der Rechnung.")), 1),
					h.value ? Y("", !0) : (X(), R(U($), {
						key: 0,
						type: "warning",
						heading: U(k)("rechnungswerk", "Deine E-Rechnungen lösen bei Prüfprogrammen einen Fehler aus."),
						text: U(k)("rechnungswerk", "Ohne USt-IdNr. oder Registernummer (z. B. Handelsregister) meldet die Prüfung nach EN 16931 einen Fehler. Steuerlich ist das unschädlich, die Steuernummer reicht als Pflichtangabe. Manche Unternehmen weisen solche Rechnungen aber automatisch zurück. Trage für Rechnungen an Unternehmen deshalb eines der beiden Felder ein. Eine USt-IdNr. kannst du kostenlos beim Bundeszentralamt für Steuern beantragen, auch als Kleinunternehmer.")
					}, null, 8, ["heading", "text"])),
					n("div", S5, [
						n("label", C5, [n("span", null, G(U(k)("rechnungswerk", "Ansprechpartner")), 1), Z(n("input", {
							"onUpdate:modelValue": t[10] ||= (e) => o.value.contactPerson = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[O, o.value.contactPerson]])]),
						n("label", w5, [n("span", null, G(U(k)("rechnungswerk", "Telefon")), 1), Z(n("input", {
							"onUpdate:modelValue": t[11] ||= (e) => o.value.contactPhone = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[O, o.value.contactPhone]])]),
						n("label", T5, [n("span", null, G(U(k)("rechnungswerk", "Kontakt-E-Mail")), 1), Z(n("input", {
							"onUpdate:modelValue": t[12] ||= (e) => o.value.contactEmail = e,
							class: "rw-input",
							type: "email"
						}, null, 512), [[O, o.value.contactEmail]])])
					]),
					n("p", E5, G(U(k)("rechnungswerk", "Ansprechpartner und Kontaktdaten erscheinen auf jeder Rechnung (für Rückfragen des Kunden).")), 1),
					n("label", D5, [n("span", null, G(U(k)("rechnungswerk", "Zeitzone")), 1), Z(n("select", {
						"onUpdate:modelValue": t[13] ||= (e) => m.value = e,
						class: "rw-input"
					}, [(X(!0), H(F, null, u(p.value, (e) => (X(), H("option", {
						key: e.id,
						value: e.id
					}, G(e.label), 9, O5))), 128))], 512), [[S, m.value]])]),
					n("p", k5, G(U(k)("rechnungswerk", "Bestimmt, welcher Tag „heute“ ist: Rechnungsdatum, Jahr der Rechnungsnummer, Fälligkeit und Zahlungsdatum. Automatisch nimmt die Zeitzone des Servers, ist dort keine eingestellt, Europe/Berlin.")), 1)
				], 512), [[q, _.value === "firma"]]),
				Z(n("section", A5, [
					n("h3", null, G(U(k)("rechnungswerk", "Bankverbindung")), 1),
					n("div", j5, [n("label", M5, [n("span", null, G(U(k)("rechnungswerk", "IBAN")), 1), Z(n("input", {
						"onUpdate:modelValue": t[14] ||= (e) => o.value.iban = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, o.value.iban]])]), n("label", N5, [n("span", null, G(U(k)("rechnungswerk", "BIC")), 1), Z(n("input", {
						"onUpdate:modelValue": t[15] ||= (e) => o.value.bic = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, o.value.bic]])])]),
					n("label", P5, [n("span", null, G(U(k)("rechnungswerk", "Bankname")), 1), Z(n("input", {
						"onUpdate:modelValue": t[16] ||= (e) => o.value.bankName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, o.value.bankName]])]),
					L(U(wt), {
						type: "switch",
						modelValue: o.value.girocodeEnabled,
						disabled: !o.value.iban && !o.value.girocodeEnabled,
						"onUpdate:modelValue": t[17] ||= (e) => {
							o.value && (o.value.girocodeEnabled = e);
						}
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Girocode (Bezahl-QR-Code) auf Rechnungen anzeigen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("p", F5, G(U(k)("rechnungswerk", "Druckt einen EPC-QR-Code neben die Bankverbindung: Kunden scannen ihn mit der Banking-App, Empfänger, Betrag und Verwendungszweck sind vorausgefüllt. Erscheint nur auf Rechnungen zum Überweisen mit positivem Betrag, nicht auf Stornobelegen, Lastschrift- oder Bar-Rechnungen.")), 1),
					U(i) ? (X(), H(F, { key: 0 }, [
						n("h3", null, G(U(k)("rechnungswerk", "SEPA-Lastschrift")), 1),
						n("label", I5, [n("span", null, G(U(k)("rechnungswerk", "Gläubiger-ID")), 1), Z(n("input", {
							"onUpdate:modelValue": t[18] ||= (e) => o.value.sepaCreditorId = e,
							class: "rw-input",
							type: "text",
							maxlength: "35",
							placeholder: U(k)("rechnungswerk", "z. B. DE98ZZZ09999999999")
						}, null, 8, L5), [[O, o.value.sepaCreditorId]])]),
						n("div", R5, [n("label", z5, [n("span", null, G(U(k)("rechnungswerk", "Vorabankündigung (Kalendertage)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[19] ||= (e) => o.value.sepaPrenoticeDays = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "60",
							step: "1"
						}, null, 512), [[
							O,
							o.value.sepaPrenoticeDays,
							void 0,
							{ number: !0 }
						]])]), n("label", B5, [n("span", null, G(U(k)("rechnungswerk", "Einreichungsvorlauf (Bankarbeitstage)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[20] ||= (e) => o.value.sepaLeadDays = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "10",
							step: "1"
						}, null, 512), [[
							O,
							o.value.sepaLeadDays,
							void 0,
							{ number: !0 }
						]])])]),
						n("p", V5, G(U(k)("rechnungswerk", "Eingezogen wird auf das Konto oben. Die Rechnung kündigt den Einzug an; 14 Tage sind die Regel, kürzer nur, wenn es mit dem Kunden vereinbart ist. Der Vorlauf gibt an, wie viele Bankarbeitstage vor dem Einzugsdatum die Datei bei der Bank sein muss.")), 1)
					], 64)) : Y("", !0)
				], 512), [[q, _.value === "bank"]]),
				Z(n("section", H5, [
					n("h3", null, G(U(k)("rechnungswerk", "Branding")), 1),
					n("div", U5, [n("span", null, G(U(k)("rechnungswerk", "Akzentfarbe")), 1), n("div", W5, [L(U($6), {
						modelValue: de.value,
						advancedFields: "",
						"onUpdate:modelValue": me
					}, {
						default: N(() => [n("button", {
							type: "button",
							class: "rw-accent__trigger",
							"aria-label": U(k)("rechnungswerk", "Akzentfarbe") + ": " + de.value.toUpperCase(),
							style: He(fe.value)
						}, G(de.value.toUpperCase()), 13, G5)]),
						_: 1
					}, 8, ["modelValue"]), o.value.accentColor ? (X(), R(U(B), {
						key: 0,
						variant: "tertiary",
						onClick: t[21] ||= (e) => o.value.accentColor = null
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Zurücksetzen")), 1)]),
						_: 1
					})) : Y("", !0)])]),
					n("div", K5, [
						n("table", q5, [n("thead", null, [n("tr", { style: He(fe.value) }, [...t[55] ||= [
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
						n("p", J5, G(U(k)("rechnungswerk", "So erscheint die Kopfzeile der Positionstabelle auf der Rechnung.")), 1),
						pe.value ? (X(), H("p", Y5, G(U(k)("rechnungswerk", "Auf dieser Farbe wäre weiße Schrift zu blass, deshalb steht sie schwarz auf der Rechnung. Die Farbe selbst bleibt unverändert.")), 1)) : Y("", !0)
					]),
					n("div", X5, [
						n("span", null, G(U(k)("rechnungswerk", "Firmenlogo")), 1),
						n("div", Z5, [o.value.logoFileId ? (X(), H("img", {
							key: 0,
							src: Ee.value,
							alt: U(k)("rechnungswerk", "Firmenlogo"),
							class: "rw-logo__preview"
						}, null, 8, Q5)) : (X(), H("span", $5, G(U(k)("rechnungswerk", "Kein Logo gewählt")), 1)), n("div", e7, [L(U(B), {
							disabled: Te.value,
							onClick: Je
						}, {
							default: N(() => [V(G(o.value.logoFileId ? U(k)("rechnungswerk", "Logo ändern") : U(k)("rechnungswerk", "Logo wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]), o.value.logoFileId ? (X(), R(U(B), {
							key: 0,
							variant: "tertiary",
							disabled: Te.value,
							onClick: Ye
						}, {
							default: N(() => [V(G(U(k)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0)])]),
						n("p", t7, G(U(k)("rechnungswerk", "Wird oben auf der Rechnung angezeigt. PNG, JPEG oder GIF.")), 1)
					]),
					n("div", n7, [
						n("span", null, G(U(k)("rechnungswerk", "Position des Logos")), 1),
						(X(), H(F, null, u(s, (e) => L(U(wt), {
							key: e.value,
							type: "radio",
							name: "rw-logo-position",
							value: e.value,
							modelValue: o.value.logoPosition,
							"onUpdate:modelValue": t[22] ||= (e) => {
								o.value && (o.value.logoPosition = e);
							}
						}, {
							default: N(() => [V(G(e.label), 1)]),
							_: 2
						}, 1032, ["value", "modelValue"])), 64)),
						n("p", r7, G(U(k)("rechnungswerk", "Ohne Logo steht an dieser Stelle der Firmenname.")), 1)
					]),
					n("div", i7, [
						n("span", null, G(U(k)("rechnungswerk", "Angaben im Infoblock")), 1),
						(X(!0), H(F, null, u(U(l), (e) => (X(), R(U(wt), {
							key: e.value,
							modelValue: !o.value.infoHidden.includes(e.value),
							"onUpdate:modelValue": (t) => d(e.value, t)
						}, {
							default: N(() => [V(G(e.label), 1)]),
							_: 2
						}, 1032, ["modelValue", "onUpdate:modelValue"]))), 128)),
						n("p", a7, G(U(k)("rechnungswerk", "Eingeschaltete Angaben erscheinen rechts neben der Anschrift, wenn sie auf der Rechnung ausgefüllt sind. Rechnungsnummer, Datum, Leistungszeitraum und Fälligkeit stehen immer dort. Die USt-IdNr. des Kunden erscheint bei innergemeinschaftlichen Lieferungen und Reverse Charge, wo sie Pflicht ist. In der E-Rechnung bleiben alle Angaben enthalten.")), 1)
					]),
					n("label", o7, [n("span", null, G(U(k)("rechnungswerk", "Zusätzlicher Text im Fuß")), 1), Z(n("textarea", {
						"onUpdate:modelValue": t[23] ||= (e) => o.value.footerText = e,
						class: "rw-input",
						rows: "2",
						maxlength: "300",
						placeholder: U(k)("rechnungswerk", "z. B. Vorstand: Erika Muster (Vorsitzende), Max Beispiel")
					}, null, 8, s7), [[O, o.value.footerText]])]),
					n("p", c7, G(U(k)("rechnungswerk", "Erscheint unter den Firmenangaben im Fuß jeder Seite, etwa für den Vorstand eines Vereins oder den Vorsitz des Aufsichtsrats.")), 1)
				], 512), [[q, _.value === "branding"]]),
				Z(n("section", l7, [
					n("h3", null, G(U(k)("rechnungswerk", "Rechnungsnummer")), 1),
					n("label", u7, [n("span", null, G(U(k)("rechnungswerk", "Format")), 1), Z(n("input", {
						"onUpdate:modelValue": t[24] ||= (e) => o.value.numberFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, o.value.numberFormat]])]),
					n("p", d7, [
						V(G(U(k)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[57] ||= n("br", null, null, -1),
						V(" " + G(U(k)("rechnungswerk", "Vorschau: {preview}", { preview: Ae.value })), 1)
					]),
					n("label", f7, [n("span", null, G(U(k)("rechnungswerk", "Nächste Rechnungsnummer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[25] ||= (e) => ue.value = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1"
					}, null, 512), [[
						O,
						ue.value,
						void 0,
						{ number: !0 }
					]])]),
					n("p", p7, G(U(k)("rechnungswerk", "Die laufende Nummer der nächsten Rechnung. Zum Einstieg in eine bestehende Nummernfolge hier den gewünschten Wert setzen. Nummern lassen sich nur vorwärts setzen, nie unter eine bereits vergebene.")), 1),
					n("div", m7, [
						n("span", null, G(U(k)("rechnungswerk", "Nummernkreis")), 1),
						L(U(wt), {
							type: "radio",
							name: "rw-reset-mode",
							value: "yearly",
							modelValue: o.value.numberResetMode,
							"onUpdate:modelValue": Ve
						}, {
							default: N(() => [V(G(U(k)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						L(U(wt), {
							type: "radio",
							name: "rw-reset-mode",
							value: "continuous",
							modelValue: o.value.numberResetMode,
							"onUpdate:modelValue": Ve
						}, {
							default: N(() => [V(G(U(k)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					n("p", h7, G(U(k)("rechnungswerk", "Bei „Jährlich zurücksetzen“ muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten, sonst entstehen doppelte Rechnungsnummern. „Fortlaufend“ kommt ohne Jahr aus.")), 1)
				], 512), [[q, _.value === "rechnungsnummer"]]),
				Z(n("section", g7, [
					n("h3", null, G(U(k)("rechnungswerk", "Angebotsnummer")), 1),
					n("label", _7, [n("span", null, G(U(k)("rechnungswerk", "Format")), 1), Z(n("input", {
						"onUpdate:modelValue": t[26] ||= (e) => o.value.quoteNumberFormat = e,
						class: "rw-input",
						type: "text",
						placeholder: "AN-{YYYY}-{####}"
					}, null, 512), [[O, o.value.quoteNumberFormat]])]),
					n("p", v7, [
						V(G(U(k)("rechnungswerk", "Eigener, von den Rechnungen unabhängiger Nummernkreis. Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[58] ||= n("br", null, null, -1),
						V(" " + G(U(k)("rechnungswerk", "Vorschau: {preview}", { preview: je.value })), 1)
					]),
					n("div", y7, [
						n("span", null, G(U(k)("rechnungswerk", "Nummernkreis")), 1),
						L(U(wt), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "yearly",
							modelValue: o.value.quoteNumberResetMode,
							"onUpdate:modelValue": We
						}, {
							default: N(() => [V(G(U(k)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						L(U(wt), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "continuous",
							modelValue: o.value.quoteNumberResetMode,
							"onUpdate:modelValue": We
						}, {
							default: N(() => [V(G(U(k)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					n("p", b7, G(U(k)("rechnungswerk", "Angebote haben keine gesetzliche Nummernkreis-Pflicht; Lücken sind erlaubt. Bei „Jährlich zurücksetzen“ muss das Format dennoch eine Jahreskomponente enthalten.")), 1)
				], 512), [[q, _.value === "angebotsnummer"]]),
				Z(n("section", x7, [
					n("h3", null, G(U(k)("rechnungswerk", "PDF-Dateiname")), 1),
					n("label", S7, [n("span", null, G(U(k)("rechnungswerk", "Schema")), 1), Z(n("input", {
						"onUpdate:modelValue": t[27] ||= (e) => o.value.fileNameFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, o.value.fileNameFormat]])]),
					n("p", C7, [
						V(G(U(k)("rechnungswerk", "Gilt für Download, Kundenmail und DATEV-Mail. Platzhalter: {nummer} Rechnungsnummer, {YYYY}/{MM}/{DD} Rechnungsdatum, {kunde} Kundenname, {typ} Rechnung/Storno. {nummer} ist Pflicht.")) + " ", 1),
						t[59] ||= n("br", null, null, -1),
						V(" " + G(U(k)("rechnungswerk", "Vorschau: {preview}", { preview: Me.value })), 1)
					])
				], 512), [[q, _.value === "dateiname"]]),
				Z(n("section", w7, [
					n("h3", null, G(U(k)("rechnungswerk", "Steuer")), 1),
					L(U(wt), {
						type: "switch",
						modelValue: o.value.smallBusiness,
						"onUpdate:modelValue": Ie
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Kleinunternehmer nach §19 UStG (kein USt-Ausweis)")), 1)]),
						_: 1
					}, 8, ["modelValue"]),
					o.value.smallBusiness ? (X(), H("label", T7, [
						n("span", null, G(U(k)("rechnungswerk", "Hinweistext auf der Rechnung (§ 19 UStG)")), 1),
						Z(n("textarea", {
							"onUpdate:modelValue": t[28] ||= (e) => o.value.smallBusinessNote = e,
							class: "rw-input",
							rows: "2",
							placeholder: U(Pu)
						}, null, 8, E7), [[O, o.value.smallBusinessNote]]),
						n("span", D7, G(U(k)("rechnungswerk", "Erscheint bei aktiviertem Kleinunternehmer-Status auf der Rechnung. Leer lassen für den Standardtext.")), 1)
					])) : Y("", !0),
					o.value.smallBusiness ? Y("", !0) : (X(), H("label", O7, [n("span", null, G(U(k)("rechnungswerk", "Standard-USt-Satz")), 1), Z(n("select", {
						"onUpdate:modelValue": t[29] ||= (e) => o.value.defaultTaxRateBp = e,
						class: "rw-input"
					}, [(X(!0), H(F, null, u(U(r).rateOptions(o.value.defaultTaxRateBp), (e) => (X(), H("option", {
						key: e.rateBp,
						value: e.rateBp
					}, G(U(od)(e.rateBp)), 9, k7))), 128))], 512), [[
						S,
						o.value.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])),
					n("div", A7, [
						n("span", null, G(U(k)("rechnungswerk", "Steuersätze")), 1),
						(X(!0), H(F, null, u(a.value, (e, t) => (X(), H("div", {
							key: t,
							class: "rw-taxrate-row"
						}, [
							Z(n("input", {
								"onUpdate:modelValue": (t) => e.percentInput = t,
								class: "rw-input",
								type: "text",
								inputmode: "decimal",
								"aria-label": U(k)("rechnungswerk", "Satz in Prozent, Zeile {n}", { n: t + 1 })
							}, null, 8, j7), [[O, e.percentInput]]),
							Z(n("input", {
								"onUpdate:modelValue": (t) => e.label = t,
								class: "rw-input",
								type: "text",
								maxlength: "80",
								placeholder: U(k)("rechnungswerk", "Beschriftung für die Steuerzeile (optional)")
							}, null, 8, M7), [[O, e.label]]),
							L(U(B), {
								variant: "tertiary",
								disabled: a.value.length <= 1,
								"aria-label": U(k)("rechnungswerk", "Satz entfernen"),
								onClick: (e) => a.value.splice(t, 1)
							}, {
								icon: N(() => [L($d, { size: 20 })]),
								_: 1
							}, 8, [
								"disabled",
								"aria-label",
								"onClick"
							])
						]))), 128)),
						L(U(B), {
							variant: "tertiary",
							onClick: t[30] ||= (e) => a.value.push({
								percentInput: "",
								label: ""
							})
						}, {
							icon: N(() => [L(Xc, { size: 20 })]),
							default: N(() => [V(" " + G(U(k)("rechnungswerk", "Satz hinzufügen")), 1)]),
							_: 1
						}),
						n("span", N7, G(U(k)("rechnungswerk", "Satz in Prozent mit einer Nachkommastelle, z. B. 7,8. Die Beschriftung erscheint in der Steuerzeile des Belegs und in der E-Rechnung.")), 1)
					]),
					n("label", P7, [n("span", null, G(U(k)("rechnungswerk", "Vorbelegung Befreiungsgrund (steuerfrei Inland)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[31] ||= (e) => o.value.exemptDomesticReasonDefault = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						placeholder: U(k)("rechnungswerk", "Steuerfrei nach § 4 Nr. 12 Buchst. a UStG")
					}, null, 8, F7), [[O, o.value.exemptDomesticReasonDefault]])])
				], 512), [[q, _.value === "steuer"]]),
				Z(n("section", I7, [
					n("h3", null, G(U(k)("rechnungswerk", "Zahlung")), 1),
					n("label", L7, [n("span", null, G(U(k)("rechnungswerk", "Standard-Zahlungsziel (Tage)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[32] ||= (e) => o.value.defaultPaymentTermDays = e,
						class: "rw-input",
						type: "number",
						min: "0",
						step: "1",
						placeholder: "14"
					}, null, 512), [[
						O,
						o.value.defaultPaymentTermDays,
						void 0,
						{ number: !0 }
					]])]),
					n("p", R7, G(U(k)("rechnungswerk", "Wird bei neuen Rechnungen als Zahlungsziel vorbelegt. Leer lassen für kein Standardziel.")), 1)
				], 512), [[q, _.value === "zahlung"]]),
				Z(n("section", z7, [
					n("h3", null, G(U(k)("rechnungswerk", "Versand")), 1),
					n("label", B7, [n("span", null, G(U(k)("rechnungswerk", "DATEV-Upload-Mail")), 1), Z(n("input", {
						"onUpdate:modelValue": t[33] ||= (e) => o.value.datevUploadMail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[O, o.value.datevUploadMail]])]),
					L(U(wt), {
						type: "switch",
						modelValue: o.value.datevAutoSend,
						disabled: !o.value.datevUploadMail,
						"onUpdate:modelValue": Re
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "E-Rechnung beim Festschreiben automatisch an DATEV senden")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("p", V7, G(U(k)("rechnungswerk", "Sendet bei jedem Festschreiben automatisch eine E-Mail mit der ZUGFeRD-PDF an die DATEV-Upload-Mail.")), 1),
					n("div", H7, [n("label", U7, [n("span", null, G(U(k)("rechnungswerk", "Absender-Name")), 1), Z(n("input", {
						"onUpdate:modelValue": t[34] ||= (e) => o.value.smtpFromName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, o.value.smtpFromName]])]), n("label", W7, [n("span", null, G(U(k)("rechnungswerk", "Absender-E-Mail")), 1), Z(n("input", {
						"onUpdate:modelValue": t[35] ||= (e) => o.value.smtpFromEmail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[O, o.value.smtpFromEmail]])])])
				], 512), [[q, _.value === "versand"]]),
				Z(n("section", G7, [
					n("h3", null, G(U(k)("rechnungswerk", "Ablage in Nextcloud")), 1),
					n("div", K7, [n("span", null, G(U(k)("rechnungswerk", "Zielordner")), 1), n("div", q7, [
						y.value ? (X(), H("span", J7, G(y.value), 1)) : (X(), H("span", Y7, G(U(k)("rechnungswerk", "Kein Ordner gewählt")), 1)),
						L(U(B), {
							disabled: b.value,
							onClick: Ke
						}, {
							default: N(() => [V(G(y.value ? U(k)("rechnungswerk", "Ordner ändern") : U(k)("rechnungswerk", "Ordner wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						y.value ? (X(), R(U(B), {
							key: 2,
							variant: "tertiary",
							disabled: b.value,
							onClick: qe
						}, {
							default: N(() => [V(G(U(k)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0)
					])]),
					L(U(wt), {
						type: "switch",
						modelValue: o.value.archiveEnabled,
						disabled: !o.value.archiveFolderId,
						"onUpdate:modelValue": Be
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "ZUGFeRD-PDF beim Festschreiben automatisch im Zielordner ablegen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("label", X7, [n("span", null, G(U(k)("rechnungswerk", "Unterordner (optional)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[36] ||= (e) => o.value.archiveSubfolder = e,
						class: "rw-input",
						type: "text",
						placeholder: U(k)("rechnungswerk", "z. B. {YYYY}")
					}, null, 8, Z7), [[O, o.value.archiveSubfolder]])]),
					n("p", Q7, [
						V(G(U(k)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {MM} Monat, {DD} Tag (Rechnungsdatum). Unterordner werden bei Bedarf angelegt. Vorhandene Dateien werden nie überschrieben.")) + " ", 1),
						t[60] ||= n("br", null, null, -1),
						V(" " + G(U(k)("rechnungswerk", "Komfort-Ablage für den Team-Zugriff. Kein revisionssicheres Archiv, die GoBD-Archivierung erfolgt über DATEV bzw. Steuerberater.")), 1)
					])
				], 512), [[q, _.value === "ablage"]]),
				Z(n("section", $7, [
					n("h3", null, G(U(k)("rechnungswerk", "Eigenes SMTP-Konto (optional)")), 1),
					n("p", e9, G(U(k)("rechnungswerk", "Ohne eigenes Konto wird der globale Nextcloud-Mailserver genutzt. Mit eigenem Konto gehen Rechnungs-Mails über diesen Server – nutze ein Konto, das die Absenderadresse besitzt (SPF/DMARC).")), 1),
					n("div", t9, [
						n("label", n9, [n("span", null, G(U(k)("rechnungswerk", "Server (Host)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[37] ||= (e) => o.value.smtpHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "smtp.example.com"
						}, null, 512), [[O, o.value.smtpHost]])]),
						n("label", r9, [n("span", null, G(U(k)("rechnungswerk", "Port")), 1), Z(n("input", {
							"onUpdate:modelValue": t[38] ||= (e) => o.value.smtpPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "587"
						}, null, 512), [[
							O,
							o.value.smtpPort,
							void 0,
							{ number: !0 }
						]])]),
						n("label", i9, [n("span", null, G(U(k)("rechnungswerk", "Verschlüsselung")), 1), Z(n("select", {
							"onUpdate:modelValue": t[39] ||= (e) => o.value.smtpSecurity = e,
							class: "rw-input"
						}, [
							t[61] ||= n("option", { value: "starttls" }, "STARTTLS", -1),
							t[62] ||= n("option", { value: "ssl" }, "SSL/TLS", -1),
							n("option", a9, G(U(k)("rechnungswerk", "Keine")), 1)
						], 512), [[S, o.value.smtpSecurity]])])
					]),
					n("div", o9, [n("label", s9, [n("span", null, G(U(k)("rechnungswerk", "Benutzer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[40] ||= (e) => o.value.smtpUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, o.value.smtpUser]])]), n("label", c9, [n("span", null, G(U(k)("rechnungswerk", "Passwort")), 1), Z(n("input", {
						"onUpdate:modelValue": t[41] ||= (e) => be.value = e,
						class: "rw-input",
						type: "password",
						placeholder: o.value.smtpPasswordSet ? U(k)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, l9), [[O, be.value]])])]),
					n("div", u9, [L(U(B), {
						disabled: !o.value.smtpHost || Se.value,
						onClick: Xe
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Verbindung testen")), 1)]),
						_: 1
					}, 8, ["disabled"]), Ce.value ? (X(), H("span", {
						key: 0,
						class: J(["smtp-test__result", we.value ? "rw-ok" : "rw-err"])
					}, G(Ce.value), 3)) : Y("", !0)])
				], 512), [[q, _.value === "smtp"]]),
				Z(n("section", d9, [
					n("h3", null, G(U(k)("rechnungswerk", "DATEV-Rückmeldung (IMAP, optional)")), 1),
					n("p", f9, G(U(k)("rechnungswerk", "DATEV bestätigt hochgeladene Belege per Antwort-Mail an die Absenderadresse. Mit diesem IMAP-Konto wird das Postfach periodisch geprüft und der Status (gesendet → bestätigt) automatisch gesetzt. In der Regel dasselbe Postfach wie der SMTP-Absender.")), 1),
					n("div", p9, [
						n("label", m9, [n("span", null, G(U(k)("rechnungswerk", "Server (Host)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[42] ||= (e) => o.value.imapHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "imap.example.com"
						}, null, 512), [[O, o.value.imapHost]])]),
						n("label", h9, [n("span", null, G(U(k)("rechnungswerk", "Port")), 1), Z(n("input", {
							"onUpdate:modelValue": t[43] ||= (e) => o.value.imapPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "993"
						}, null, 512), [[
							O,
							o.value.imapPort,
							void 0,
							{ number: !0 }
						]])]),
						n("label", g9, [n("span", null, G(U(k)("rechnungswerk", "Verschlüsselung")), 1), Z(n("select", {
							"onUpdate:modelValue": t[44] ||= (e) => o.value.imapSecurity = e,
							class: "rw-input"
						}, [...t[63] ||= [
							n("option", { value: "ssl" }, "SSL/TLS", -1),
							n("option", { value: "starttls" }, "STARTTLS", -1),
							n("option", { value: "tls" }, "TLS", -1)
						]], 512), [[S, o.value.imapSecurity]])])
					]),
					n("div", _9, [n("label", v9, [n("span", null, G(U(k)("rechnungswerk", "Benutzer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[45] ||= (e) => o.value.imapUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[O, o.value.imapUser]])]), n("label", y9, [n("span", null, G(U(k)("rechnungswerk", "Passwort")), 1), Z(n("input", {
						"onUpdate:modelValue": t[46] ||= (e) => xe.value = e,
						class: "rw-input",
						type: "password",
						placeholder: o.value.imapPasswordSet ? U(k)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, b9), [[O, xe.value]])])]),
					L(U(wt), {
						modelValue: o.value.imapCleanup,
						disabled: !o.value.imapHost,
						"onUpdate:modelValue": t[47] ||= (e) => o.value.imapCleanup = e
					}, {
						default: N(() => [V(G(U(k)("rechnungswerk", "Bestätigte DATEV-Quittungen nach Verarbeitung in den Papierkorb verschieben (nur eigene, bestätigte Mails)")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"])
				], 512), [[q, _.value === "datev"]]),
				Z(n("section", x9, [
					n("h3", null, G(U(k)("rechnungswerk", "Standardtexte")), 1),
					n("p", S9, G(U(k)("rechnungswerk", "Anrede-, Einleitungs- und Schlusstexte werden jetzt als Textbausteine verwaltet – getrennt für Rechnungen und Angebote, mit mehreren Vorlagen je Textbereich.")), 1),
					L(U(B), { onClick: v }, {
						icon: N(() => [L(vo, { size: 20 })]),
						default: N(() => [V(" " + G(U(k)("rechnungswerk", "Textbausteine verwalten")), 1)]),
						_: 1
					})
				], 512), [[q, _.value === "texte"]]),
				Z(n("section", C9, [
					n("h3", null, G(U(k)("rechnungswerk", "Zugriff & Administration")), 1),
					n("p", w9, G(U(k)("rechnungswerk", "Lege fest, wer RechnungsWerk nutzen darf. Nextcloud-Server-Administratoren sind immer Admin.")), 1),
					n("div", T9, [
						n("span", E9, G(U(k)("rechnungswerk", "App-Administratoren")), 1),
						n("p", D9, G(U(k)("rechnungswerk", "Dürfen Firmendaten, Nummernkreis, DATEV und den Zugriff festlegen.")), 1),
						L(U(kt), {
							modelValue: he.value,
							"onUpdate:modelValue": t[48] ||= (e) => he.value = e,
							options: ge.value,
							loading: _e.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: U(k)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: Pe
						}, {
							"no-options": N(() => [V(G(De.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					]),
					n("div", O9, [
						n("span", k9, G(U(k)("rechnungswerk", "Berechtigte Nutzer")), 1),
						n("p", A9, G(U(k)("rechnungswerk", "Dürfen Rechnungen anlegen, sehen, herunterladen und versenden.")), 1),
						L(U(kt), {
							modelValue: j.value,
							"onUpdate:modelValue": t[49] ||= (e) => j.value = e,
							options: ge.value,
							loading: _e.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: U(k)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: Pe
						}, {
							"no-options": N(() => [V(G(De.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					])
				], 512), [[q, _.value === "zugriff"]]),
				Z(n("section", j9, [n("h3", null, G(U(k)("rechnungswerk", "WerkPlus")), 1), L(Gx)], 512), [[q, _.value === "werkplus"]]),
				Z(n("section", M9, [n("h3", null, G(U(k)("rechnungswerk", "API-Schlüssel")), 1), L(Q8)], 512), [[q, _.value === "apikeys"]]),
				Z(n("section", N9, [n("h3", null, G(U(k)("rechnungswerk", "KI-Zugriff über MCP")), 1), L(Sx)], 512), [[q, _.value === "mcp"]]),
				Z(n("div", P9, [L(U(B), {
					variant: "primary",
					disabled: U(r).saving || ve.value,
					onClick: z
				}, {
					icon: N(() => [L(J2, { size: 20 })]),
					default: N(() => [V(" " + G(U(k)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])], 512), [[q, !["werkplus", "mcp"].includes(_.value)]])
			])])) : Y("", !0),
			L(qp, {
				open: ne.value,
				name: U(k)("rechnungswerk", "Kleinunternehmer §19 aktivieren"),
				message: U(k)("rechnungswerk", "Damit werden künftige Rechnungen ohne Umsatzsteuer ausgewiesen (§19 UStG). Bestehende festgeschriebene Rechnungen bleiben unverändert. Fortfahren?"),
				confirmLabel: U(k)("rechnungswerk", "Aktivieren"),
				onClose: t[50] ||= (e) => ne.value = !1,
				onConfirm: Le
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(qp, {
				open: re.value,
				name: U(k)("rechnungswerk", "Automatischen DATEV-Versand aktivieren"),
				message: U(k)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben automatisch eine E-Mail mit der E-Rechnung an die hinterlegte DATEV-Upload-Mail gesendet. Fortfahren?"),
				confirmLabel: U(k)("rechnungswerk", "Aktivieren"),
				onClose: t[51] ||= (e) => re.value = !1,
				onConfirm: ze
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(qp, {
				open: ie.value,
				name: U(k)("rechnungswerk", "Automatische Ablage aktivieren"),
				message: U(k)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben die ZUGFeRD-PDF automatisch im gewählten Ordner abgelegt. Alle Personen mit Zugriff auf den Ordner können die Rechnungen sehen. Fortfahren?"),
				confirmLabel: U(k)("rechnungswerk", "Aktivieren"),
				onClose: t[52] ||= (e) => ie.value = !1,
				onConfirm: I
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(qp, {
				open: w.value,
				name: U(k)("rechnungswerk", "Nummernkreis auf „Fortlaufend“ stellen"),
				message: U(k)("rechnungswerk", "Der Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Der Modus wirkt sich auf alle künftig festgeschriebenen Rechnungen aus. Fortfahren?"),
				confirmLabel: U(k)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[53] ||= (e) => w.value = !1,
				onConfirm: Ue
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(qp, {
				open: E.value,
				name: U(k)("rechnungswerk", "Angebots-Nummernkreis auf „Fortlaufend“ stellen"),
				message: U(k)("rechnungswerk", "Der Angebots-Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Fortfahren?"),
				confirmLabel: U(k)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[54] ||= (e) => E.value = !1,
				onConfirm: Ge
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-66e1d5a4"]]), I9 = { class: "rw-view" }, L9 = { class: "rw-view__head" }, R9 = { class: "rw-view__actions" }, z9 = ["placeholder", "aria-label"], B9 = { class: "rw-hint" }, V9 = {
	key: 2,
	class: "rw-table-wrap"
}, H9 = { class: "rw-table" }, U9 = { class: "rw-muted" }, W9 = 50, G9 = /* @__PURE__ */ W({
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
				let i = await ph(r.value.trim(), W9, e);
				if (n !== l) return;
				let a = new Set(t.value.map((e) => e.id));
				t.value = e === 0 ? i : [...t.value, ...i.filter((e) => !a.has(e.id))], o.value = i.length === W9;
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
		return C(r, () => {
			clearTimeout(p), p = setTimeout(() => d(0), 300);
		}), Ht(() => d(0)), (e, l) => {
			let d = be("router-link");
			return X(), H("div", I9, [
				n("div", L9, [n("h2", null, G(U(k)("rechnungswerk", "Protokoll")), 1), n("div", R9, [Z(n("input", {
					"onUpdate:modelValue": l[0] ||= (e) => r.value = e,
					class: "rw-input",
					type: "search",
					placeholder: U(k)("rechnungswerk", "Nach Nummer filtern"),
					"aria-label": U(k)("rechnungswerk", "Nach Nummer filtern")
				}, null, 8, z9), [[O, r.value]])])]),
				n("p", B9, G(U(k)("rechnungswerk", "Wer was an Rechnungen und Angeboten getan hat, auch über API-Schlüssel. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1),
				s.value ? (X(), R(U($), {
					key: 0,
					type: "error",
					text: s.value
				}, null, 8, ["text"])) : Y("", !0),
				a.value && t.value.length === 0 && !s.value ? (X(), R(U(_e), {
					key: 1,
					name: U(k)("rechnungswerk", "Keine Einträge")
				}, {
					icon: N(() => [L(Jo, { size: 20 })]),
					_: 1
				}, 8, ["name"])) : t.value.length > 0 ? (X(), H("div", V9, [n("table", H9, [n("thead", null, [n("tr", null, [
					n("th", null, G(U(k)("rechnungswerk", "Zeitpunkt")), 1),
					n("th", null, G(U(k)("rechnungswerk", "Beleg")), 1),
					n("th", null, G(U(k)("rechnungswerk", "Vorgang")), 1),
					n("th", null, G(U(k)("rechnungswerk", "Durch")), 1)
				])]), n("tbody", null, [(X(!0), H(F, null, u(t.value, (e) => (X(), H("tr", { key: e.id }, [
					n("td", U9, G(U(_h)(e.createdAt)), 1),
					n("td", null, [e.documentExists ? (X(), R(d, {
						key: 0,
						to: c(e)
					}, {
						default: N(() => [V(G(U(gh)(e)), 1)]),
						_: 2
					}, 1032, ["to"])) : (X(), H(F, { key: 1 }, [V(G(U(gh)(e)), 1)], 64))]),
					n("td", null, G(U(mh)(e.action)), 1),
					n("td", null, G(U(hh)(e)), 1)
				]))), 128))])])])) : Y("", !0),
				o.value ? (X(), R(U(B), {
					key: 3,
					disabled: i.value,
					onClick: f
				}, {
					default: N(() => [V(G(U(k)("rechnungswerk", "Mehr laden")), 1)]),
					_: 1
				}, 8, ["disabled"])) : Y("", !0)
			]);
		};
	}
}), K9 = {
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
}, q9 = ["aria-hidden", "aria-label"], J9 = [
	"fill",
	"width",
	"height"
], Y9 = { key: 0 };
function X9(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bank-check-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Y9, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M17.8 21.2L15 18.2L16.2 17L17.8 18.6L21.4 15L22.6 16.4L17.8 21.2M13 10H10V17H12.1C12.2 16.2 12.6 15.4 13 14.7V10M16 10V12.3C16.6 12.1 17.3 12 18 12C18.3 12 18.7 12 19 12.1V10H16M12.1 19H2V22H13.5C12.8 21.2 12.3 20.1 12.1 19M21 6L11.5 1L2 6V8H21V6M7 17V10H4V17H7Z" }, null, -1)], 8, J9))], 16, q9);
}
var Z9 = /*#__PURE__*/ Q(K9, [["render", X9]]), Q9 = {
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
}, $9 = ["aria-hidden", "aria-label"], eS = [
	"fill",
	"width",
	"height"
], tS = { key: 0 };
function nS(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon delete-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", tS, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z" }, null, -1)], 8, eS))], 16, $9);
}
var rS = /*#__PURE__*/ Q(Q9, [["render", nS]]), iS = (e = "") => Gs("/direct-debits/due" + (e === "" ? "" : `?until=${encodeURIComponent(e)}`)), aS = () => Gs("/sepa-batches"), oS = (e, t) => Ks("/sepa-batches", { data: {
	invoiceIds: e,
	scheme: t
} }), sS = (e) => Ks(`/sepa-batches/${e}/submit`, {}), cS = (e) => Ks(`/sepa-batches/${e}/discard`, {}), lS = (e) => {
	let t = document.createElement("a");
	t.href = Us(`/sepa-batches/${e}/xml`), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
};
// src/utils/dateFormat.ts
function uS(e) {
	return e ? new Intl.DateTimeFormat(b(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		timeZone: "UTC"
	}).format(/* @__PURE__ */ new Date(e + "T00:00:00Z")) : "—";
}
function dS(e) {
	return new Intl.DateTimeFormat(b(), {
		dateStyle: "short",
		timeStyle: "short"
	}).format(/* @__PURE__ */ new Date(e * 1e3));
}
// src/views/SepaBatchesView.vue?vue&type=script&setup=true&lang.ts
var fS = { class: "rw-view" }, pS = { class: "rw-view__head" }, mS = { class: "rw-skipped" }, hS = {
	key: 4,
	class: "rw-section"
}, gS = { class: "rw-toolbar" }, _S = ["aria-label"], vS = [
	"data-scheme",
	"aria-pressed",
	"onClick"
], yS = { class: "rw-field rw-until-field" }, bS = { class: "rw-hint" }, xS = {
	key: 1,
	class: "rw-hint"
}, SS = {
	key: 2,
	class: "rw-table-wrap"
}, CS = { class: "rw-table" }, wS = { class: "rw-col-check" }, TS = { class: "hidden-visually" }, ES = { class: "num" }, DS = { class: "rw-due" }, OS = { class: "rw-col-check" }, kS = [
	"checked",
	"disabled",
	"aria-label",
	"onChange"
], AS = { class: "rw-nowrap" }, jS = {
	key: 0,
	class: "rw-subline rw-subline--overdue"
}, MS = { class: "rw-nowrap" }, NS = {
	key: 0,
	class: "rw-subline"
}, PS = { class: "rw-nowrap" }, FS = { class: "rw-nowrap" }, IS = ["title"], LS = { class: "hidden-visually" }, RS = { class: "num" }, zS = { class: "rw-due-actions" }, BS = { class: "rw-chip rw-chip--sum rw-due-sum" }, VS = { class: "rw-section" }, HS = {
	key: 0,
	class: "rw-hint"
}, US = {
	key: 1,
	class: "rw-table-wrap"
}, WS = { class: "rw-table" }, GS = { class: "num" }, KS = { class: "num" }, qS = { class: "rw-batches" }, JS = { class: "rw-nowrap" }, YS = { class: "rw-subline" }, XS = { class: "rw-nowrap" }, ZS = { class: "num" }, QS = { class: "num" }, $S = { class: "rw-col-actions" }, eC = { class: "rw-actions" }, tC = [
	{
		path: "/",
		redirect: { name: "invoices" }
	},
	{
		path: "/invoices",
		name: "invoices",
		component: qd
	},
	{
		path: "/invoices/new",
		name: "invoice-new",
		component: _1
	},
	{
		path: "/invoices/:id",
		name: "invoice-detail",
		component: _1,
		props: !0
	},
	{
		path: "/quotes",
		name: "quotes",
		component: P1
	},
	{
		path: "/quotes/new",
		name: "quote-new",
		component: _1
	},
	{
		path: "/quotes/:id",
		name: "quote-detail",
		component: _1,
		props: !0
	},
	{
		path: "/sepa-batches",
		name: "sepa-batches",
		component: /* @__PURE__ */ Q(/* @__PURE__ */ W({
			__name: "SepaBatchesView",
			setup(e) {
				let t = ["CORE", "B2B"], r = xc(), i = bc(), a = M(() => i.info?.canEdit === !0), o = T(null), s = T([]), c = T("CORE"), l = T(""), d = T(/* @__PURE__ */ new Set()), p = T(!1), m = T(!1), h = T(""), g = T(""), _ = T([]), v = T(null), y = M(() => (o.value?.items ?? []).filter((e) => e.scheme === c.value)), b = M(() => y.value.filter((e) => d.value.has(e.invoiceId)).map((e) => e.invoiceId)), ee = M(() => y.value.filter((e) => d.value.has(e.invoiceId)).reduce((e, t) => e + t.totalCents, 0));
				function x(e) {
					return e === "B2B" ? k("rechnungswerk", "Firmenlastschrift") : k("rechnungswerk", "Basislastschrift");
				}
				function S(e) {
					return e === "FNAL" ? k("rechnungswerk", "Letztmalig, beendet das Mandat") : k("rechnungswerk", "Einmalig, beendet das Mandat");
				}
				function te(e) {
					return e === "submitted" ? k("rechnungswerk", "Eingereicht") : e === "discarded" ? k("rechnungswerk", "Verworfen") : k("rechnungswerk", "Offen");
				}
				let ne = uS;
				function re(e) {
					let t = ne(e.collectionDateMin);
					return e.collectionDateMax && e.collectionDateMax !== e.collectionDateMin ? `${t} – ${ne(e.collectionDateMax)}` : t;
				}
				function C(e, t) {
					let n = new Set(d.value);
					t ? n.add(e) : n.delete(e), d.value = n;
				}
				function w(e, t) {
					h.value = e.message ?? t;
				}
				async function E() {
					p.value = !0;
					try {
						let e = await iS(l.value);
						o.value = e, l.value = e.until, d.value = new Set(e.items.filter((e) => e.problem === null).map((e) => e.invoiceId));
					} catch (e) {
						w(e, k("rechnungswerk", "Laden fehlgeschlagen"));
					} finally {
						p.value = !1;
					}
				}
				async function D() {
					try {
						s.value = await aS();
					} catch (e) {
						w(e, k("rechnungswerk", "Laden fehlgeschlagen"));
					}
				}
				let ae = M(() => {
					switch (v.value?.kind) {
						case "submit": return k("rechnungswerk", "Als eingereicht markieren");
						case "discard": return k("rechnungswerk", "Sammeldatei verwerfen");
						default: return k("rechnungswerk", "Sammeldatei erzeugen");
					}
				}), oe = M(() => {
					let e = v.value;
					return e === null ? "" : e.kind === "create" ? k("rechnungswerk", "In eine Sammeldatei übernehmen? Anzahl: {count}, Summe: {sum}, {scheme}. Die Rechnungen sind danach eingeplant und lassen sich erst wieder stornieren, wenn die Datei verworfen ist.", {
						count: b.value.length,
						sum: ad(ee.value),
						scheme: x(c.value)
					}) : e.kind === "submit" ? k("rechnungswerk", "Erst markieren, wenn die Datei bei der Bank hochgeladen ist. Danach zählt der Einzug am Mandat, letztmalige und einmalige Mandate enden, und die Datei lässt sich nicht mehr verwerfen.") : k("rechnungswerk", "Nur verwerfen, wenn die Datei nicht bei der Bank eingereicht wurde. Die Rechnungen sind danach wieder fällig; ein erneutes Einreichen der alten Datei würde doppelt einziehen.");
				}), se = M(() => {
					switch (v.value?.kind) {
						case "submit": return k("rechnungswerk", "Eingereicht");
						case "discard": return k("rechnungswerk", "Verwerfen");
						default: return k("rechnungswerk", "Erzeugen");
					}
				});
				async function ce() {
					let e = v.value;
					if (v.value = null, e !== null) {
						m.value = !0, h.value = "", g.value = "", _.value = [];
						try {
							if (e.kind === "create") {
								let e = await oS(b.value, c.value);
								_.value = e.skipped, g.value = k("rechnungswerk", "Sammeldatei erzeugt, Anzahl Lastschriften: {count}. Jetzt herunterladen und bei der Bank einreichen.", { count: e.batch.txCount });
							} else if (e.kind === "submit") {
								let t = await sS(e.batch.id), n = Array.isArray(t.warnings) ? [] : t.warnings.revokedMandates ?? [];
								g.value = n.length > 0 ? k("rechnungswerk", "Als eingereicht markiert. Achtung, inzwischen widerrufen oder verfallen: {mandates}. Diese Einzüge bitte mit der Bank klären.", { mandates: n.join(", ") }) : k("rechnungswerk", "Als eingereicht markiert.");
							} else await cS(e.batch.id), g.value = k("rechnungswerk", "Sammeldatei verworfen. Die Rechnungen sind wieder fällig.");
						} catch (e) {
							w(e, k("rechnungswerk", "Aktion fehlgeschlagen"));
						} finally {
							m.value = !1;
						}
						await Promise.all(r ? [E(), D()] : [D()]);
					}
				}
				return Ht(async () => {
					await Promise.all(r ? [E(), D()] : [D()]);
				}), (e, i) => (X(), H("div", fS, [
					n("div", pS, [n("h2", null, G(U(k)("rechnungswerk", "Lastschriften")), 1)]),
					h.value ? (X(), R(U($), {
						key: 0,
						type: "error",
						text: h.value
					}, null, 8, ["text"])) : Y("", !0),
					g.value ? (X(), R(U($), {
						key: 1,
						type: "success",
						text: g.value
					}, null, 8, ["text"])) : Y("", !0),
					_.value.length > 0 ? (X(), R(U($), {
						key: 2,
						type: "warning",
						text: U(k)("rechnungswerk", "Nicht in die Datei aufgenommen:")
					}, {
						default: N(() => [n("ul", mS, [(X(!0), H(F, null, u(_.value, (e) => (X(), H("li", { key: e.invoiceId }, G(e.number ?? `#${e.invoiceId}`) + ": " + G(e.message), 1))), 128))])]),
						_: 1
					}, 8, ["text"])) : Y("", !0),
					U(r) ? Y("", !0) : (X(), R(U($), {
						key: 3,
						type: "warning",
						text: U(k)("rechnungswerk", "Neue Sammeldateien erfordern eine aktive WerkPlus-Lizenz. Offene Dateien lassen sich weiter herunterladen, als eingereicht markieren oder verwerfen.")
					}, null, 8, ["text"])),
					U(r) ? (X(), H("section", hS, [
						n("h3", null, G(U(k)("rechnungswerk", "Fällige Lastschriften")), 1),
						(X(!0), H(F, null, u(o.value?.blocking ?? [], (e) => (X(), R(U($), {
							key: e,
							type: "error",
							text: e
						}, null, 8, ["text"]))), 128)),
						n("div", gS, [n("div", {
							class: "rw-seg",
							role: "group",
							"aria-label": U(k)("rechnungswerk", "Lastschriftart")
						}, [(X(), H(F, null, u(t, (e) => n("button", {
							key: e,
							type: "button",
							"data-scheme": e,
							class: J(["rw-seg__btn", { active: c.value === e }]),
							"aria-pressed": c.value === e,
							onClick: (t) => c.value = e
						}, G(x(e)), 11, vS)), 64))], 8, _S), n("label", yS, [n("span", null, G(U(k)("rechnungswerk", "Fällig bis")), 1), Z(n("input", {
							"onUpdate:modelValue": i[0] ||= (e) => l.value = e,
							class: "rw-input rw-until",
							type: "date",
							onChange: E
						}, null, 544), [[O, l.value]])])]),
						n("p", bS, G(U(k)("rechnungswerk", "Eingezogen wird am Fälligkeitstag, frühestens am {date} (Einreichungsvorlauf). Eine Datei enthält nur eine Lastschriftart.", { date: U(ne)(o.value?.earliestCollection ?? null) })), 1),
						p.value && !o.value ? (X(), R(U(f), {
							key: 0,
							size: 32
						})) : y.value.length === 0 ? (X(), H("p", xS, G(U(k)("rechnungswerk", "Keine fälligen Lastschriften dieser Art.")), 1)) : (X(), H("div", SS, [n("table", CS, [n("thead", null, [n("tr", null, [
							n("th", wS, [n("span", TS, G(U(k)("rechnungswerk", "Auswahl")), 1)]),
							n("th", null, G(U(k)("rechnungswerk", "Nummer")), 1),
							n("th", null, G(U(k)("rechnungswerk", "Empfänger")), 1),
							n("th", null, G(U(k)("rechnungswerk", "Mandat")), 1),
							n("th", null, G(U(k)("rechnungswerk", "Fällig")), 1),
							n("th", null, G(U(k)("rechnungswerk", "Einzug")), 1),
							n("th", ES, G(U(k)("rechnungswerk", "Betrag")), 1)
						])]), n("tbody", DS, [(X(!0), H(F, null, u(y.value, (e) => (X(), H("tr", {
							key: e.invoiceId,
							class: J({ "rw-row--muted": e.problem })
						}, [
							n("td", OS, [n("input", {
								type: "checkbox",
								checked: d.value.has(e.invoiceId),
								disabled: e.problem !== null || !a.value,
								"aria-label": U(k)("rechnungswerk", "Rechnung {number} einziehen", { number: e.number ?? "" }),
								onChange: (t) => C(e.invoiceId, t.target.checked)
							}, null, 40, kS)]),
							n("td", AS, G(e.number), 1),
							n("td", null, [V(G(e.recipientName ?? "—") + " ", 1), e.problem ? (X(), H("div", jS, G(e.problem.message), 1)) : Y("", !0)]),
							n("td", MS, [V(G(e.mandateReference ?? "—") + " ", 1), e.sequenceType && e.sequenceType !== "RCUR" ? (X(), H("div", NS, G(S(e.sequenceType)), 1)) : Y("", !0)]),
							n("td", PS, G(U(ne)(e.dueDate)), 1),
							n("td", FS, [V(G(U(ne)(e.collectionDate)) + " ", 1), e.dueDate && e.collectionDate > e.dueDate ? (X(), H(F, { key: 0 }, [n("span", {
								class: "rw-later",
								"aria-hidden": "true",
								title: U(k)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")
							}, "*", 8, IS), n("span", LS, G(U(k)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")), 1)], 64)) : Y("", !0)]),
							n("td", RS, G(U(ad)(e.totalCents)), 1)
						], 2))), 128))])])])),
						n("div", zS, [n("span", BS, [V(G(U(k)("rechnungswerk", "{count} ausgewählt:", { count: b.value.length })) + " ", 1), n("strong", null, G(U(ad)(ee.value)), 1)]), a.value ? (X(), R(U(B), {
							key: 0,
							class: "rw-create",
							variant: "primary",
							disabled: b.value.length === 0 || (o.value?.blocking.length ?? 0) > 0 || m.value,
							onClick: i[1] ||= (e) => v.value = { kind: "create" }
						}, {
							default: N(() => [V(G(U(k)("rechnungswerk", "Sammeldatei erzeugen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0)])
					])) : Y("", !0),
					n("section", VS, [n("h3", null, G(U(k)("rechnungswerk", "Sammeldateien")), 1), s.value.length === 0 ? (X(), H("p", HS, G(U(k)("rechnungswerk", "Noch keine Sammeldatei erzeugt.")), 1)) : (X(), H("div", US, [n("table", WS, [n("thead", null, [n("tr", null, [
						n("th", null, G(U(k)("rechnungswerk", "Erzeugt")), 1),
						n("th", null, G(U(k)("rechnungswerk", "Art")), 1),
						n("th", null, G(U(k)("rechnungswerk", "Einzug")), 1),
						n("th", GS, G(U(k)("rechnungswerk", "Anzahl")), 1),
						n("th", KS, G(U(k)("rechnungswerk", "Summe")), 1),
						n("th", null, G(U(k)("rechnungswerk", "Status")), 1),
						i[3] ||= n("th", { class: "rw-col-actions" }, null, -1)
					])]), n("tbody", qS, [(X(!0), H(F, null, u(s.value, (e) => (X(), H("tr", { key: e.id }, [
						n("td", JS, [V(G(U(dS)(e.createdAt)) + " ", 1), n("div", YS, G(e.msgId), 1)]),
						n("td", null, G(x(e.scheme)), 1),
						n("td", XS, G(re(e)), 1),
						n("td", ZS, G(e.txCount), 1),
						n("td", QS, G(U(ad)(e.totalCents)), 1),
						n("td", null, G(te(e.status)), 1),
						n("td", $S, [n("div", eC, [e.status === "discarded" ? Y("", !0) : (X(), R(U(B), {
							key: 0,
							class: "rw-download",
							variant: "tertiary",
							"aria-label": U(k)("rechnungswerk", "Herunterladen"),
							title: U(k)("rechnungswerk", "Herunterladen"),
							onClick: (t) => U(lS)(e.id)
						}, {
							icon: N(() => [L(nl, { size: 20 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						])), a.value && e.status === "created" ? (X(), R(U(de), {
							key: 1,
							disabled: m.value,
							"aria-label": U(k)("rechnungswerk", "Aktionen")
						}, {
							default: N(() => [L(U(ie), {
								class: "rw-submit",
								closeAfterClick: !0,
								onClick: (t) => v.value = {
									kind: "submit",
									batch: e
								}
							}, {
								icon: N(() => [L(Z9, { size: 20 })]),
								default: N(() => [V(" " + G(U(k)("rechnungswerk", "Als eingereicht markieren")), 1)]),
								_: 1
							}, 8, ["onClick"]), L(U(ie), {
								class: "rw-discard",
								closeAfterClick: !0,
								onClick: (t) => v.value = {
									kind: "discard",
									batch: e
								}
							}, {
								icon: N(() => [L(rS, { size: 20 })]),
								default: N(() => [V(" " + G(U(k)("rechnungswerk", "Verwerfen")), 1)]),
								_: 1
							}, 8, ["onClick"])]),
							_: 2
						}, 1032, ["disabled", "aria-label"])) : Y("", !0)])])
					]))), 128))])])]))]),
					L(qp, {
						open: v.value !== null,
						name: ae.value,
						message: oe.value,
						confirmLabel: se.value,
						destructive: v.value?.kind === "discard",
						onClose: i[2] ||= (e) => v.value = null,
						onConfirm: ce
					}, null, 8, [
						"open",
						"name",
						"message",
						"confirmLabel",
						"destructive"
					])
				]));
			}
		}), [["__scopeId", "data-v-4aa70925"]])
	},
	{
		path: "/customers",
		name: "customers",
		component: H2
	},
	{
		path: "/reports",
		name: "reports",
		component: Ev
	},
	{
		path: "/products",
		name: "products",
		component: $v
	},
	{
		path: "/text-snippets",
		name: "text-snippets",
		component: ky
	},
	{
		path: "/me",
		name: "my-contact",
		component: m3
	},
	{
		path: "/audit",
		name: "audit",
		component: G9
	},
	{
		path: "/settings",
		name: "settings",
		component: F9
	}
], nC = Si({
	history: $r(),
	routes: tC
});
// src/main.js
document.addEventListener("DOMContentLoaded", () => {
	let e = re(Cc);
	e.use(un()), e.use(nC), e.use(c, { themes: { tooltip: { delay: {
		show: 100,
		hide: 0
	} } } }), e.mount(".app-rechnungswerk");
});
