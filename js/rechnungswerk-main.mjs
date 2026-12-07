import { $ as e, $n as t, $t as n, An as r, At as i, B as a, Bn as o, Bt as s, C as c, Cn as l, Ct as u, D as d, Dn as f, Dt as p, E as m, Et as h, F as g, Fn as _, Ft as v, G as y, Gn as b, Gt as x, H as S, Hn as C, Ht as ee, I as te, In as w, J as T, Jn as ne, Jt as re, K as ie, Kn as E, Kt as D, L as O, Ln as ae, Lt as oe, Mn as se, Mt as ce, N as k, Nn as A, Nt as le, O as ue, Ot as de, P as fe, Pn as j, Q as M, Qn as pe, Qt as N, R as me, Rn as P, Rt as he, S as ge, Sn as F, St as _e, T as ve, Tn as ye, Tt as be, U as xe, Un as Se, Ut as I, V as Ce, Vn as we, Vt as Te, W as Ee, Wn as De, Wt as L, X as Oe, Xn as ke, Xt as R, Y as Ae, Yt as z, Z as je, Zt as B, _ as Me, _n as Ne, _t as Pe, an as Fe, at as Ie, b as Le, bn as V, bt as Re, c as ze, cn as Be, ct as Ve, d as He, dn as Ue, dt as We, er as H, et as Ge, f as Ke, fn as qe, ft as Je, g as Ye, gn as Xe, gt as Ze, h as Qe, hn as $e, ht as U, in as et, it as tt, jn as nt, jt as rt, k as it, kn as at, kt as ot, l as st, ln as ct, lt, m as ut, mn as dt, mt as ft, nn as W, nr as pt, nt as mt, on as ht, ot as gt, p as _t, pn as vt, pt as yt, q as bt, qn as xt, qt as G, r as St, rn as K, rr as q, rt as Ct, sn as wt, st as Tt, t as Et, tn as J, tr as Dt, tt as Ot, un as Y, ut as X, vn as Z, vt as kt, w as At, wn as jt, wt as Mt, x as Nt, xn as Pt, xt as Ft, yn as It, yt as Lt, z as Rt, zn as zt, zt as Bt } from "./NcSelect-CNtNiRbw.chunk.mjs";
// node_modules/pinia/dist/pinia.js
var Vt = typeof window < "u", Ht, Ut = (e) => Ht = e, Wt = Symbol();
function Gt(e) {
	return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var Kt = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof global == "object" && global.global === global ? global : typeof globalThis == "object" ? globalThis : { HTMLElement: null };
function qt(e, { autoBom: t = !1 } = {}) {
	return t && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob(["﻿", e], { type: e.type }) : e;
}
function Jt(e, t, n) {
	let r = new XMLHttpRequest();
	r.open("GET", e), r.responseType = "blob", r.onload = function() {
		$t(r.response, t, n);
	}, r.onerror = function() {
		console.error("could not download file");
	}, r.send();
}
function Yt(e) {
	let t = new XMLHttpRequest();
	t.open("HEAD", e, !1);
	try {
		t.send();
	} catch {}
	return t.status >= 200 && t.status <= 299;
}
function Xt(e) {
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
var Zt = typeof navigator == "object" ? navigator : { userAgent: "" }, Qt = /Macintosh/.test(Zt.userAgent) && /AppleWebKit/.test(Zt.userAgent) && !/Safari/.test(Zt.userAgent), $t = Vt ? typeof HTMLAnchorElement < "u" && "download" in HTMLAnchorElement.prototype && !Qt ? en : "msSaveOrOpenBlob" in Zt ? tn : nn : () => {};
function en(e, t = "download", n) {
	let r = document.createElement("a");
	r.download = t, r.rel = "noopener", typeof e == "string" ? (r.href = e, r.origin === location.origin ? Xt(r) : Yt(r.href) ? Jt(e, t, n) : (r.target = "_blank", Xt(r))) : (r.href = URL.createObjectURL(e), setTimeout(function() {
		URL.revokeObjectURL(r.href);
	}, 4e4), setTimeout(function() {
		Xt(r);
	}, 0));
}
function tn(e, t = "download", n) {
	if (typeof e == "string") {
		if (Yt(e)) Jt(e, t, n);
		else {
			let t = document.createElement("a");
			t.href = e, t.target = "_blank", setTimeout(function() {
				Xt(t);
			});
		}
	} else navigator.msSaveOrOpenBlob(qt(e, n), t);
}
function nn(e, t, n, r) {
	if (r ||= open("", "_blank"), r && (r.document.title = r.document.body.innerText = "downloading..."), typeof e == "string") return Jt(e, t, n);
	let i = e.type === "application/octet-stream", a = /constructor/i.test(String(Kt.HTMLElement)) || "safari" in Kt, o = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((o || i && a || Qt) && typeof FileReader < "u") {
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
var { assign: rn } = Object;
function an() {
	let e = ae(!0), t = e.run(() => b({})), n = [], r = [], i = C({
		install(e) {
			Ut(i), i._a = e, e.provide(Wt, i), e.config.globalProperties.$pinia = i, r.forEach((e) => n.push(e)), r = [];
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
var on = () => {};
function sn(e, t, n, r = on) {
	e.add(t);
	let i = () => {
		e.delete(t) && r();
	};
	return !n && P() && Se(i), i;
}
function cn(e, ...t) {
	e.forEach((e) => {
		e(...t);
	});
}
var ln = (e) => e(), un = Symbol(), dn = Symbol();
function fn(e, t) {
	e instanceof Map && t instanceof Map ? t.forEach((t, n) => e.set(n, t)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
	for (let n in t) {
		if (!Object.hasOwn(t, n)) continue;
		let r = t[n], i = e[n];
		if (Gt(i) && Gt(r) && Object.hasOwn(e, n) && !o(r) && !zt(r)) {
			e[n] = fn(i, r);
			let t = ne(e)[n];
			o(t) && we(t) && pe(t);
		} else e[n] = r;
	}
	return e;
}
var pn = Symbol();
function mn(e) {
	return !e || typeof e != "object" || !Object.hasOwn(e, pn);
}
var { assign: hn } = Object;
function gn(e) {
	return !!(o(e) && e.effect);
}
function _n(e, t, n, r) {
	let { state: i, actions: a, getters: o } = t, s = n.state.value[e], c;
	function l() {
		return s || 
		/* istanbul ignore if */
		(n.state.value[e] = i ? i() : {}), hn(ke(n.state.value[e]), a, Object.keys(o || {}).reduce((t, r) => (t[r] = C(z(() => {
			Ut(n);
			let t = n._s.get(e);
			return o[r].call(t, t);
		})), t), {}));
	}
	return c = vn(e, l, t, n, r, !0), c;
}
function vn(e, t, n = {}, r, i, a) {
	let s, c = hn({ actions: {} }, n), l = { deep: !0 }, u, d, f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), m, h = r.state.value[e];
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
		}) : (fn(r.state.value[e], t), n = {
			type: "patch object",
			payload: t,
			storeId: e,
			events: m
		});
		let i = g = Symbol();
		Ue().then(() => {
			g === i && (u = !0);
		}), d = !0, cn(f, n, r.state.value[e]);
	}
	let v = a ? function() {
		let { state: e } = n, t = e ? e() : {};
		this.$patch((e) => {
			hn(e, t);
		});
	} : on;
	function y() {
		s.stop(), f.clear(), p.clear(), r._s.delete(e);
	}
	let b = (t, n = "") => {
		if (un in t) return t[dn] = n, t;
		let i = function() {
			Ut(r);
			let n = Array.from(arguments), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
			function s(e) {
				a.add(e);
			}
			function c(e) {
				o.add(e);
			}
			cn(p, {
				args: n,
				name: i[dn],
				store: S,
				after: s,
				onError: c
			});
			let l;
			try {
				l = t.apply(this && this.$id === e ? this : S, n);
			} catch (e) {
				throw cn(o, e), e;
			}
			return l instanceof Promise ? l.then((e) => (cn(a, e), e)).catch((e) => (cn(o, e), Promise.reject(e))) : (cn(a, l), l);
		};
		return i[un] = !0, i[dn] = n, i;
	}, x = {
		_p: r,
		$id: e,
		$onAction: sn.bind(null, p),
		$patch: _,
		$reset: v,
		$subscribe(t, n = {}) {
			if (f.has(t)) return on;
			let i = sn(f, t, n.detached, () => a()), a = s.run(() => A(() => r.state.value[e], (r) => {
				(n.flush === "sync" ? d : u) && t({
					storeId: e,
					type: "direct",
					events: m
				}, r);
			}, hn({}, l, n)));
			return i;
		},
		$dispose: y
	}, S = De(x);
	r._s.set(e, S);
	let C = (r._a && r._a.runWithContext || ln)(() => r._e.run(() => (s = ae()).run(() => t({ action: b }))));
	for (let t in C) {
		let n = C[t];
		o(n) && !gn(n) || zt(n) ? a || (h && mn(n) && (o(n) ? n.value = h[t] : ((n instanceof Set || n instanceof Map) && n.clear(), fn(n, h[t]))), r.state.value[e][t] = n) : typeof n == "function" && (C[t] = b(n, t), c.actions[t] = n);
	}
	return hn(S, C), hn(ne(S), C), Object.defineProperty(S, "$state", {
		get: () => r.state.value[e],
		set: (e) => {
			_((t) => {
				hn(t, e);
			});
		}
	}), r._p.forEach((e) => {
		let t = s.run(() => e({
			store: S,
			app: r._a,
			pinia: r,
			options: c
		}));
		hn(S, t);
	}), h && a && n.hydrate && n.hydrate(S.$state, h), u = !0, d = !0, S;
}
function yn(e, t, n) {
	let r, i = typeof t == "function";
	r = i ? n : t;
	function a(n, a) {
		let o = wt();
		return n ||= o ? Be(Wt, null) : null, n && Ut(n), n = Ht, n._s.has(e) || (i ? vn(e, t, r, n) : _n(e, r, n)), n._s.get(e);
	}
	return a.$id = e, a;
}
// node_modules/vue-router/dist/RouterLink-CPUnr16d.js
var bn = typeof document < "u", xn = /#/g, Sn = /&/g, Cn = /\//g, wn = /=/g, Tn = /\?/g, En = /\+/g, Dn = /'/g, On = /%5B/g, kn = /%5D/g, An = /%5E/g, jn = /%60/g, Mn = /%7B/g, Nn = /%7C/g, Pn = /%7D/g, Fn = /%20/g;
function In(e) {
	return e == null ? "" : encodeURI("" + e).replace(Nn, "|").replace(On, "[").replace(kn, "]");
}
function Ln(e) {
	return In(e).replace(Mn, "{").replace(Pn, "}").replace(An, "^");
}
function Rn(e) {
	return In(e).replace(En, "%2B").replace(Fn, "+").replace(xn, "%23").replace(Sn, "%26").replace(Dn, "%27").replace(jn, "`").replace(Mn, "{").replace(Pn, "}").replace(An, "^");
}
function zn(e) {
	return Rn(e).replace(wn, "%3D");
}
function Bn(e) {
	return In(e).replace(xn, "%23").replace(Tn, "%3F");
}
function Vn(e) {
	return Bn(e).replace(Cn, "%2F");
}
function Hn(e) {
	if (e == null) return null;
	try {
		return decodeURIComponent("" + e);
	} catch {}
	return "" + e;
}
var Un = /\/$/, Wn = (e) => e.replace(Un, "");
function Gn(e, t, n = "/") {
	let r, i = {}, a = "", o = "", s = t.indexOf("#"), c = t.indexOf("?");
	return c = s >= 0 && c > s ? -1 : c, c >= 0 && (r = t.slice(0, c), a = t.slice(c, s > 0 ? s : t.length), i = e(a.slice(1))), s >= 0 && (r ??= t.slice(0, s), o = t.slice(s, t.length)), r = $n(r ?? t, n), {
		fullPath: r + a + o,
		path: r,
		query: i,
		hash: Hn(o)
	};
}
function Kn(e, t) {
	let n = t.query ? e(t.query) : "";
	return t.path + (n && "?") + n + (t.hash || "");
}
function qn(e, t) {
	return !t || !e.toLowerCase().startsWith(t.toLowerCase()) ? e : e.slice(t.length) || "/";
}
function Jn(e, t, n) {
	let r = t.matched.length - 1, i = n.matched.length - 1;
	return r > -1 && r === i && Yn(t.matched[r], n.matched[i]) && Xn(t.params, n.params) && e(t.query) === e(n.query) && t.hash === n.hash;
}
function Yn(e, t) {
	return (e.aliasOf || e) === (t.aliasOf || t);
}
function Xn(e, t) {
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (var n in e) if (!Zn(e[n], t[n])) return !1;
	return !0;
}
function Zn(e, t) {
	return kt(e) ? Qn(e, t) : kt(t) ? Qn(t, e) : (e && e.valueOf()) === (t && t.valueOf());
}
function Qn(e, t) {
	return kt(t) ? e.length === t.length && e.every((e, n) => e === t[n]) : e.length === 1 && e[0] === t;
}
function $n(e, t) {
	if (Pe(e)) return e;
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
var er = {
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
function tr(e) {
	let t = {};
	for (let n in er) Object.defineProperty(t, n, {
		get: () => e.value[n],
		enumerable: !0
	});
	return E(t);
}
function nr(e) {
	return typeof e == "string" || e && typeof e == "object";
}
function rr(e) {
	return typeof e == "string" || typeof e == "symbol";
}
function ir(e) {
	let n = Be(h), r = Be(be), i = z(() => {
		let r = t(e.to);
		return n.resolve(r);
	}), a = z(() => {
		let { matched: e } = i.value, { length: t } = e, n = e[t - 1], a = r.matched;
		if (!n || !a.length) return -1;
		let o = a.findIndex(Yn.bind(null, n));
		if (o > -1) return o;
		let s = ur(e[t - 2]);
		return t > 1 && ur(n) === s && a[a.length - 1].path !== s ? a.findIndex(Yn.bind(null, e[t - 2])) : o;
	}), o = z(() => a.value > -1 && lr(r.params, i.value.params)), s = z(() => a.value > -1 && a.value === r.matched.length - 1 && Xn(r.params, i.value.params));
	function c(r = {}) {
		if (cr(r)) {
			r.preventDefault?.();
			let i = n[t(e.replace) ? "replace" : "push"](t(e.to)).catch(Mt);
			return e.viewTransition && typeof document < "u" && "startViewTransition" in document && document.startViewTransition(() => i), i;
		}
		return Promise.resolve();
	}
	return {
		route: i,
		href: z(() => i.value.href),
		isActive: o,
		isExactActive: s,
		navigate: c
	};
}
function ar(e) {
	return e.length === 1 ? e[0] : e;
}
var or = /* @__PURE__ */ K({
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
	useLink: ir,
	setup(e, { slots: t }) {
		let n = De(ir(e)), { options: r } = Be(h), i = z(() => ({
			[dr(e.activeClass, r.linkActiveClass, "router-link-active")]: n.isActive,
			[dr(e.exactActiveClass, r.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
		}));
		return () => {
			let r = t.default && ar(t.default(n));
			return e.custom ? r : ht("a", {
				"aria-current": n.isExactActive ? e.ariaCurrentValue : null,
				href: n.href,
				onClick: n.navigate,
				class: i.value
			}, r);
		};
	}
}), sr = /\b_blank\b/i;
function cr(e, t = e.currentTarget) {
	return !(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || e.defaultPrevented || e.button || sr.test(t?.getAttribute?.("target") || ""));
}
function lr(e, t) {
	for (let n in t) {
		let r = t[n], i = e[n];
		if (kt(r)) {
			if (!kt(i) || i.length !== r.length || r.some((e, t) => e.valueOf() !== i[t].valueOf())) return !1;
		} else if (r !== i) return !1;
	}
	return !0;
}
function ur(e) {
	return e ? e.aliasOf ? e.aliasOf.path : e.path : "";
}
var dr = (e, t, n) => e ?? t ?? n;
// node_modules/vue-router/dist/devtools-BbgG-2Xl.js
function fr(e) {
	if (!e) {
		if (bn) {
			let t = document.querySelector("base");
			e = t && t.getAttribute("href") || "/", e = e.replace(/^\w+:\/\/[^/]+/, "");
		} else e = "/";
	}
	return e[0] !== "/" && e[0] !== "#" && (e = "/" + e), Wn(e);
}
var pr = /^[^#]+#/;
function mr(e, t) {
	return e.replace(pr, "#") + t;
}
function hr(e, t) {
	let n = document.documentElement.getBoundingClientRect(), r = e.getBoundingClientRect();
	return {
		behavior: t.behavior,
		left: r.left - n.left - (t.left || 0),
		top: r.top - n.top - (t.top || 0)
	};
}
function gr(e) {
	let t;
	if ("el" in e) {
		let n = e.el, r = typeof n == "string" && n.startsWith("#"), i = typeof n == "string" ? r ? document.getElementById(n.slice(1)) : document.querySelector(n) : n;
		if (!i) return;
		t = hr(i, e);
	} else t = e;
	"scrollBehavior" in document.documentElement.style ? window.scrollTo(t) : window.scrollTo(t.left == null ? window.scrollX : t.left, t.top == null ? window.scrollY : t.top);
}
var _r = "vue-router:scroll";
function vr() {
	try {
		return U({}, JSON.parse(sessionStorage[_r]));
	} catch {
		return {};
	}
}
var yr = /*#__PURE__*/ vr();
function br() {
	try {
		sessionStorage[_r] = JSON.stringify(yr);
	} catch {}
}
function xr(e, t) {
	return (history.state ? history.state.position - t : -1) + e;
}
function Sr(e, t = 0) {
	history.scrollRestoration === "manual" && (yr[xr(e, t)] = {
		left: window.scrollX,
		top: window.scrollY
	}, br());
}
function Cr(e) {
	let t = xr(e, 0), n = yr[t];
	return delete yr[t], br(), n;
}
function wr(e, t = !1) {
	for (let n in yr) {
		let r = parseInt(n, 10);
		(r === e || !t && r > e) && delete yr[n];
	}
	br();
}
function Tr(e) {
	let t = {};
	if (e === "" || e === "?") return t;
	let n = (e[0] === "?" ? e.slice(1) : e).split("&");
	for (let e = 0; e < n.length; ++e) {
		let r = n[e].replace(En, " "), i = r.indexOf("="), a = Hn(i < 0 ? r : r.slice(0, i)), o = i < 0 ? null : Hn(r.slice(i + 1));
		if (a in t) {
			let e = t[a];
			kt(e) || (e = t[a] = [e]), e.push(o);
		} else t[a] = o;
	}
	return t;
}
function Er(e) {
	let t = "";
	for (let n in e) {
		let r = e[n];
		n = zn(n), r == null ? r !== void 0 && (t += (t.length ? "&" : "") + n) : (kt(r) ? r.map((e) => e && Rn(e)) : [r && Rn(r)]).forEach((e) => {
			e !== void 0 && (t += (t.length ? "&" : "") + n, e != null && (t += "=" + e));
		});
	}
	return t;
}
function Dr(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[n] = kt(r) ? r.map((e) => e == null ? null : "" + e) : r == null ? r : "" + r);
	}
	return t;
}
function Or() {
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
function kr(e, t, n) {
	if (Be(ye, null)) return;
	let r = e.value;
	if (!r) return;
	let i = r, a = () => {
		i[t].delete(n);
	};
	Ne(a), $e(a), qe(() => {
		let r = e.value;
		r && (i = r), i[t].add(n);
	}), i[t].add(n);
}
function Ar(e) {
	kr(Be(_e, {}), "leaveGuards", e);
}
function jr(e) {
	kr(Be(_e, {}), "updateGuards", e);
}
function Mr(e, t, n, r, i, a = (e) => e()) {
	let o = r && (r.enterCallbacks[i] = r.enterCallbacks[i] || []);
	return () => new Promise((s, c) => {
		let l = (e) => {
			e === !1 ? c(Ze(4, {
				from: n,
				to: t
			})) : e instanceof Error ? c(e) : nr(e) ? c(Ze(2, {
				from: t,
				to: e
			})) : (o && r.enterCallbacks[i] === o && typeof e == "function" && o.push(e), s());
		}, u = a(() => e.call(r ? r.instances[i] : void 0, t, n, l)), d = Promise.resolve(u);
		e.length < 3 && (d = d.then(l)), d.catch((e) => c(e));
	});
}
function Nr(e, t) {
	return e.__vapor ? void 0 : (e.__vccOpts || e)[t];
}
function Pr(e, t, n, r, i = (e) => e()) {
	let a = [];
	for (let o of e) for (let e in o.components) {
		let s = o.components[e];
		if (t === "beforeRouteEnter" || o.instances[e]) {
			if (Ft(s)) {
				let c = Nr(s, t);
				c && a.push(Mr(c, n, r, o, e, i));
			} else {
				let c = s();
				a.push(() => c.then((a) => {
					if (!a) throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);
					let s = Lt(a) ? a.default : a;
					o.mods[e] = a, o.components[e] = s;
					let c = Nr(s, t);
					return c && Mr(c, n, r, o, e, i)();
				}));
			}
		}
	}
	return a;
}
function Fr(e, t) {
	let n = [], r = [], i = [], a = Math.max(t.matched.length, e.matched.length);
	for (let o = 0; o < a; o++) {
		let a = t.matched[o];
		a && (e.matched.find((e) => Yn(e, a)) ? r.push(a) : n.push(a));
		let s = e.matched[o];
		s && (t.matched.find((e) => Yn(e, s)) || i.push(s));
	}
	return [
		n,
		r,
		i
	];
}
// node_modules/vue-router/dist/RouterView-CuTPa8eW.js
var Ir = {
	name: {
		type: String,
		default: "default"
	},
	route: Object
};
function Lr(e) {
	let n = Be(p), r = z(() => e.route || n.value), i = Be(ot, 0), a = z(() => {
		let e = t(i), { matched: n } = r.value, a;
		for (; (a = n[e]) && !a.components;) e++;
		return e;
	}), o = z(() => r.value.matched[a.value]);
	It(ot, z(() => a.value + 1)), It(_e, o), It(p, r), It(be, tr(r));
	let s = /* @__PURE__ */ new Set();
	It(de, s);
	let c = xt(), l = er;
	return A(() => [
		c.value,
		o.value,
		e.name
	], ([e, t, n], [r, i, a]) => {
		t && i && i !== t && e && e === r && (t.leaveGuards.size || (t.leaveGuards = i.leaveGuards), t.updateGuards.size || (t.updateGuards = i.updateGuards)), !e || !t || i && Yn(t, i) && r || (t.enterCallbacks[n] || []).forEach((t) => t(e));
	}, { flush: "post" }), [
		r,
		o,
		c,
		(e) => {
			if (l !== e && r.value === e) {
				let t = l;
				l = e;
				for (let n of s) n(e, t);
			}
		}
	];
}
var Rr = /*#__PURE__*/ K({
	name: "RouterView",
	inheritAttrs: !1,
	props: Ir,
	compatConfig: { MODE: 3 },
	setup(e, { attrs: t, slots: n }) {
		let [r, i, a, o, s] = Lr(e), { app: c } = et().appContext;
		return () => {
			let s = r.value, l = e.name, u = i.value, d = u && u.components[l];
			if (!d) return zr(n.default, {
				Component: d,
				route: s
			});
			let f = (e) => {
				u.instances[l] = a.value, Ue(() => {
					for (; !e.el && e.component;) e = e.component.subTree;
					e.el?.getRootNode() === c._container.getRootNode() && o(s);
				});
			}, p = u.props[l], m = p ? p === !0 ? s.params : typeof p == "function" ? p(s) : p : null, h = ht(d, U({}, m, t, {
				onVnodeUnmounted: (e) => {
					e.component.isUnmounted && (u.instances[l] = null);
				},
				onVnodeMounted: f,
				onVnodeUpdated: f,
				ref: a
			}));
			return zr(n.default, {
				Component: h,
				route: s
			}) || h;
		};
	}
});
function zr(e, t) {
	if (!e) return null;
	let n = e(t);
	return n.length === 1 ? n[0] : n;
}
var Br = Rr;
// node_modules/vue-router/dist/useApi--qCRhwkd.js
function Vr() {
	return Be(h);
}
function Hr(e) {
	return Be(be);
}
// node_modules/vue-router/dist/vue-router.js
function Ur(e, t) {
	let { pathname: n, search: r, hash: i } = t, a = e.indexOf("#");
	if (a > -1) {
		let t = i.includes(e.slice(a)) ? e.slice(a).length : 1, n = i.slice(t);
		return n[0] !== "/" && (n = "/" + n), qn(n, "");
	}
	return qn(n, e) + r + i;
}
function Wr(e, t, n, r) {
	let i = [], a = [], o = null, s = ({ state: a }) => {
		let s = Ur(e, location), c = n.value, l = t.value, u = 0;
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
		Sr(n.value);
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
function Gr(e, t, n, r = !1) {
	return {
		back: e,
		current: t,
		forward: n,
		replaced: r,
		position: window.history.length
	};
}
function Kr(e) {
	let { history: t, location: n } = window, r = { value: Ur(e, n) }, i = { value: t.state };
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
		let o = U({}, t.state, Gr(i.value.back, e, i.value.forward, !0), n, { position: i.value.position });
		a(e, o, !0), wr(o.position, !0), r.value = e;
	}
	function s(e, n) {
		let o = U({}, i.value, t.state, { forward: e });
		a(o.current, o, !0), wr(o.position), Sr(o.current), a(e, U({}, Gr(r.value, e, null), { position: o.position + 1 }, n), !1), r.value = e;
	}
	return {
		location: r,
		state: i,
		push: s,
		replace: o
	};
}
function qr(e) {
	e = fr(e);
	let t = Kr(e), n = Wr(e, t.state, t.location, t.replace);
	function r(e, t = !0) {
		t || n.pauseListeners(), history.go(e);
	}
	let i = U({
		location: "",
		base: e,
		go: r,
		createHref: mr.bind(null, e)
	}, t, n);
	return Object.defineProperty(i, "location", {
		enumerable: !0,
		get: () => t.location.value
	}), Object.defineProperty(i, "state", {
		enumerable: !0,
		get: () => t.state.value
	}), i;
}
function Jr(e) {
	return e = location.host ? e || location.pathname + location.search : "", e.includes("#") || (e += "#"), qr(e);
}
var Yr = {
	type: 0,
	value: ""
}, Xr = /[a-zA-Z0-9_]/;
function Zr(e) {
	if (!e) return [[]];
	if (e === "/") return [[Yr]];
	if (!Pe(e)) throw Error(`Invalid path "${e}"`);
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
			c === "(" ? n = 2 : Xr.test(c) ? f() : (d(), n = 0, c !== "*" && c !== "?" && c !== "+" && s--);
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
var Qr = "[^/]+?", $r = {
	sensitive: !1,
	strict: !1,
	start: !0,
	end: !0
}, ei = /[.+*?^${}()[\]/\\|]/g;
function ti(e, t) {
	let n = U({}, $r, t), r = [], i = n.start ? "^" : "", a = [], o = e.some((e) => e.some((e) => e.type === 1 && /\\[1-9k]/.test(e.regexp || "")));
	for (let t of e) {
		let e = t.length ? [] : [90];
		n.strict && !t.length && (i += "/");
		for (let r = 0; r < t.length; r++) {
			let s = t[r], c = 40 + (n.sensitive ? .25 : 0);
			if (s.type === 0) r || (i += "/"), i += s.value.replace(ei, "\\$&"), c += 40;
			else if (s.type === 1) {
				let { value: e, repeatable: n, optional: l, regexp: u } = s;
				a.push({
					name: e,
					repeatable: n,
					optional: l
				});
				let d = u || Qr;
				if (d !== Qr) {
					c += 10;
					try {
						RegExp(`(${d})`);
					} catch (t) {
						throw Error(`Invalid custom RegExp for param "${e}" (${d}): ` + t.message);
					}
				}
				let f = n && d !== ".+" && d !== ".*" ? `((?:${d})(?:/(?:${d}))*)` : `(${d})`, p = t[r + 1], m = t[r + 2];
				o || u || n || !m || m.type !== 1 || m.regexp || p.type !== 0 || (f = `([^/](?:(?!${p.value.replace(ei, "\\$&")})[^/])*)`), r || (f = l && t.length < 2 ? `(?:/${f})` : "/" + f), l && (f += "?"), i += f, c += 20, l && (c += -8), n && (c += -20), d === ".*" && (c += -50);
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
				if (kt(c) && !o) throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);
				let l = kt(c) ? c.join("/") : c;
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
function ni(e, t) {
	let n = 0;
	for (; n < e.length && n < t.length;) {
		let r = t[n] - e[n];
		if (r) return r;
		n++;
	}
	return e.length < t.length ? e.length === 1 && e[0] === 80 ? -1 : 1 : e.length > t.length ? t.length === 1 && t[0] === 80 ? 1 : -1 : 0;
}
function ri(e, t) {
	let n = 0, r = e.score, i = t.score;
	for (; n < r.length && n < i.length;) {
		let e = ni(r[n], i[n]);
		if (e) return e;
		n++;
	}
	if (Math.abs(i.length - r.length) === 1) {
		if (ii(r)) return 1;
		if (ii(i)) return -1;
	}
	return i.length - r.length;
}
function ii(e) {
	let t = e[e.length - 1];
	return e.length > 0 && t[t.length - 1] < 0;
}
var ai = {
	strict: !1,
	end: !0,
	sensitive: !1
};
function oi(e, t, n) {
	let r = ti(Zr(e.path), n), i = U(r, {
		record: e,
		parent: t,
		children: [],
		alias: []
	});
	return t && !i.record.aliasOf == !t.record.aliasOf && t.children.push(i), i;
}
function si(e, t) {
	let n = [], r = /* @__PURE__ */ new Map();
	t = u(ai, t);
	function i(e) {
		return r.get(e);
	}
	function a(e, n, r) {
		let i = !r, s = li(e);
		s.aliasOf = r && r.record;
		let l = u(t, e), d = [s];
		if ("alias" in e) {
			let t = typeof e.alias == "string" ? [e.alias] : e.alias;
			for (let e of t) d.push(li(U({}, s, {
				components: r ? r.record.components : s.components,
				path: e,
				aliasOf: r ? r.record : s
			})));
		}
		let f, p;
		for (let t of d) {
			let { path: u } = t;
			if (n && !Pe(u)) {
				let e = n.record.path, r = e[e.length - 1] === "/" ? "" : "/";
				t.path = n.record.path + (u && r + u);
			}
			if (f = oi(t, n, l), r ? r.alias.push(f) : (p ||= f, p !== f && p.alias.push(f), i && e.name && !di(f) && o(e.name)), gi(f) && c(f), s.children) {
				let e = s.children;
				for (let t = 0; t < e.length; t++) a(e[t], f, r && r.children[t]);
			}
			r ||= f;
		}
		return p ? () => {
			o(p);
		} : Mt;
	}
	function o(e) {
		if (rr(e)) {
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
		let t = mi(e, n);
		n.splice(t, 0, e), e.record.name && !di(e) && r.set(e.record.name, e);
	}
	function l(e, t) {
		let i, a = {}, o, s;
		if ("name" in e && e.name) {
			if (i = r.get(e.name), !i) throw Ze(1, { location: e });
			s = i.record.name;
			let n = ci(t.params, i.keys.filter((e) => !e.optional).concat(i.parent ? i.parent.keys.filter((e) => e.optional) : []).map((e) => e.name));
			a = U({}, n, e.params && ci(e.params, i.keys.map((e) => e.name))), pi(i, a, n), o = i.stringify(a);
		} else if (e.path != null) o = e.path, i = n.find((e) => e.re.test(o)), i && (a = i.parse(o), s = i.record.name, i.keys.forEach((e) => {
			e.optional && !a[e.name] && delete a[e.name];
		}));
		else {
			if (i = t.name ? r.get(t.name) : n.find((e) => e.re.test(t.path)), !i) throw Ze(1, {
				location: e,
				currentLocation: t
			});
			s = i.record.name, a = U({}, t.params, e.params), pi(i, a, t.params), o = i.stringify(a);
		}
		let c = [], l = i;
		for (; l;) c.unshift(l.record), l = l.parent;
		return {
			name: s,
			path: o,
			params: a,
			matched: c,
			meta: fi(c)
		};
	}
	e.forEach((e) => a(e));
	function d() {
		n.length = 0, r.clear();
	}
	return {
		addRoute: a,
		resolve: l,
		removeRoute: o,
		clearRoutes: d,
		getRoutes: s,
		getRecordMatcher: i
	};
}
function ci(e, t) {
	let n = {};
	for (let r of t) r in e && (n[r] = e[r]);
	return n;
}
function li(e) {
	let t = {
		path: e.path,
		redirect: e.redirect,
		name: e.name,
		meta: e.meta || {},
		aliasOf: e.aliasOf,
		beforeEnter: e.beforeEnter,
		props: ui(e),
		children: e.children || [],
		instances: {},
		leaveGuards: /* @__PURE__ */ new Set(),
		updateGuards: /* @__PURE__ */ new Set(),
		enterCallbacks: {},
		components: "components" in e ? e.components || null : e.component && { default: e.component }
	};
	return Object.defineProperty(t, "mods", { value: {} }), t;
}
function ui(e) {
	let t = {}, n = e.props || !1;
	if ("component" in e) t.default = n;
	else for (let r in e.components) t[r] = typeof n == "object" ? n[r] : n;
	return t;
}
function di(e) {
	for (; e;) {
		if (e.record.aliasOf) return !0;
		e = e.parent;
	}
	return !1;
}
function fi(e) {
	return e.reduce((e, t) => U(e, t.meta), {});
}
function pi(e, t, n) {
	for (let r in t) if (t[r] == null) {
		let i = e.keys.find((e) => e.name === r);
		i && !i.optional && r in n ? t[r] = n[r] : delete t[r];
	}
}
function mi(e, t) {
	let n = 0, r = t.length;
	for (; n !== r;) {
		let i = n + r >> 1;
		ri(e, t[i]) < 0 ? r = i : n = i + 1;
	}
	let i = hi(e);
	return i && (r = t.lastIndexOf(i, r - 1)), r;
}
function hi(e) {
	let t = e;
	for (; t = t.parent;) if (gi(t) && ri(e, t) === 0) return t;
}
function gi({ record: e }) {
	return !!(e.name || e.components && Object.keys(e.components).length || e.redirect);
}
function _i(e) {
	let n = e.matcher || si(e.routes, e), r = e.parseQuery || Tr, i = e.stringifyQuery || Er, a = e.history, o = Or(), s = Or(), c = Or(), l = xt(er), u = xt(0), d = er;
	bn && e.scrollBehavior && "scrollRestoration" in history && (history.scrollRestoration = "manual");
	let f = ft.bind(null, (e) => "" + e), m = ft.bind(null, (e) => e == null ? e : Vn(e)), g = ft.bind(null, Hn);
	function _(e, t) {
		let r, i;
		rr(e) ? (r = n.getRecordMatcher(e), i = t) : i = e;
		let a = n.addRoute(i, r);
		return u.value++, () => {
			a(), u.value++;
		};
	}
	function v(e) {
		let t = n.getRecordMatcher(e);
		t && (n.removeRoute(t), u.value++);
	}
	function y() {
		n.clearRoutes(), u.value++;
	}
	function b() {
		return n.getRoutes().map((e) => e.record);
	}
	function x(e) {
		return !!n.getRecordMatcher(e);
	}
	function S(e, t) {
		if (u.value, typeof e == "string") {
			t ||= e.startsWith("/") ? er : l.value;
			let i = Gn(r, e, t.path), o = n.resolve({ path: i.path }, t), s = a.createHref(i.fullPath);
			return U(i, o, {
				params: g(o.params),
				redirectedFrom: void 0,
				href: s
			});
		}
		t = U({}, t || (e.path != null && e.path.startsWith("/") && !("name" in e && e.name) ? er : l.value));
		let o;
		e.path == null ? (o = U({}, e, { params: m(e.params) }), t.params = m(t.params)) : o = U({}, e, { path: Gn(r, e.path, t.path).path });
		let s = n.resolve(o, t), c = e.hash || "";
		s.params = f(g(s.params));
		let d = Kn(i, U({}, e, {
			hash: Ln(c),
			path: s.path
		})), p = a.createHref(d);
		return U({
			fullPath: d,
			hash: c,
			query: i === Er ? Dr(e.query) : e.query || {}
		}, s, {
			redirectedFrom: void 0,
			href: p
		});
	}
	function C(e) {
		return typeof e == "string" ? Gn(r, e, l.value.path) : U({}, e);
	}
	function ee(e, t) {
		if (d !== e) return Ze(8, {
			from: t,
			to: e
		});
	}
	function te(e) {
		return ne(e);
	}
	function w(e) {
		return te(U(C(e), { replace: !0 }));
	}
	function T(e, t) {
		let n = e.matched[e.matched.length - 1];
		if (n && n.redirect) {
			let { redirect: r } = n, i = typeof r == "function" ? r(e, t) : r;
			return typeof i == "string" && (i = i.includes("?") || i.includes("#") ? i = C(i) : { path: i }, i.params = {}), U({
				query: e.query,
				hash: e.hash,
				params: i.path == null ? e.params : {}
			}, i);
		}
	}
	function ne(e, t) {
		let n = d = S(e), r = l.value, a = e.state, o = e.force, s = e.replace === !0, c = T(n, r);
		if (c) return ne(U(C(c), {
			state: typeof c == "object" ? U({}, a, c.state) : a,
			force: o,
			replace: s
		}), t || n);
		let u = n;
		u.redirectedFrom = t;
		let f;
		return !o && Jn(i, r, n) && (f = Ze(16, {
			to: u,
			from: r
		}), de(r, r)), (f ? Promise.resolve(f) : E(u, r)).catch((e) => Re(e) ? Re(e, 2) ? e : ue(e) : A(e, u, r)).then((e) => {
			if (e) {
				if (Re(e, 2)) return ne(U({ replace: s }, C(e.to), {
					state: typeof e.to == "object" ? U({}, a, e.to.state) : a,
					force: o
				}), t || u);
			} else e = O(u, r, !0, s, a);
			return D(u, r, e), e;
		});
	}
	function re(e, t) {
		let n = ee(e, t);
		return n ? Promise.reject(n) : Promise.resolve();
	}
	function ie(e) {
		let t = M.values().next().value;
		return t && typeof t.runWithContext == "function" ? t.runWithContext(e) : e();
	}
	function E(e, t) {
		let n, [r, i, a] = Fr(e, t);
		n = Pr(r.reverse(), "beforeRouteLeave", e, t);
		for (let i of r) i.leaveGuards.forEach((r) => {
			n.push(Mr(r, e, t));
		});
		let c = re.bind(null, e, t);
		return n.push(c), N(n).then(() => {
			n = [];
			for (let r of o.list()) n.push(Mr(r, e, t));
			return n.push(c), N(n);
		}).then(() => {
			n = Pr(i, "beforeRouteUpdate", e, t);
			for (let r of i) r.updateGuards.forEach((r) => {
				n.push(Mr(r, e, t));
			});
			return n.push(c), N(n);
		}).then(() => {
			n = [];
			for (let r of a) if (r.beforeEnter) {
				if (kt(r.beforeEnter)) for (let i of r.beforeEnter) n.push(Mr(i, e, t));
				else n.push(Mr(r.beforeEnter, e, t));
			}
			return n.push(c), N(n);
		}).then(() => (e.matched.forEach((e) => e.enterCallbacks = {}), n = Pr(a, "beforeRouteEnter", e, t, ie), n.push(c), N(n))).then(() => {
			n = [];
			for (let r of s.list()) n.push(Mr(r, e, t));
			return n.push(c), N(n);
		}).catch((e) => Re(e, 8) ? e : Promise.reject(e));
	}
	function D(e, t, n) {
		c.list().forEach((r) => ie(() => r(e, t, n)));
	}
	function O(e, t, n, r, i) {
		let o = ee(e, t);
		if (o) return o;
		let s = t === er, c = bn && (s || !n) && Cr(e.fullPath);
		n && (r || s ? a.replace(e.fullPath, i) : a.push(e.fullPath, i)), l.value = e, de(e, t, c), ue();
	}
	let ae;
	function oe() {
		ae ||= a.listen((e, t, n) => {
			if (!pe.listening) return;
			let r = S(e), i = T(r, pe.currentRoute.value);
			if (i) {
				ne(U(i, {
					replace: !0,
					force: !0
				}), r).catch(Mt);
				return;
			}
			d = r;
			let o = l.value;
			bn && n.delta && Sr(o.fullPath, n.delta), E(r, o).catch((e) => Re(e, 12) ? e : Re(e, 2) ? (ne(U(C(e.to), { force: !0 }), r).then((e) => {
				Re(e, 20) && !n.delta && n.type === "pop" && a.go(-1, !1);
			}).catch(Mt), Promise.reject()) : (n.delta && a.go(-n.delta, !1), A(e, r, o))).then((e) => {
				e ||= O(r, o, !1), e && (n.delta && !Re(e, 8) ? a.go(-n.delta, !1) : n.type === "pop" && Re(e, 20) && a.go(-1, !1)), D(r, o, e);
			}).catch(Mt);
		});
	}
	let se = Or(), ce = Or(), k;
	function A(e, t, n) {
		ue(e);
		let r = ce.list();
		return r.length ? r.forEach((r) => r(e, t, n)) : console.error(e), Promise.reject(e);
	}
	function le() {
		return k && l.value !== er ? Promise.resolve() : new Promise((e, t) => {
			se.add([e, t]);
		});
	}
	function ue(e) {
		return k || (k = !e, oe(), se.list().forEach(([t, n]) => e ? n(e) : t()), se.reset()), e;
	}
	function de(t, n, r) {
		let { scrollBehavior: i } = e;
		return !bn || !i ? Promise.resolve() : Ue().then(() => i(t, n, r || null)).then((e) => t === l.value && e && gr(e)).catch((e) => t === l.value && A(e, t, n));
	}
	let fe = (e) => a.go(e), j, M = /* @__PURE__ */ new Set(), pe = {
		currentRoute: l,
		listening: !0,
		addRoute: _,
		removeRoute: v,
		clearRoutes: y,
		hasRoute: x,
		getRoutes: b,
		resolve: S,
		options: e,
		push: te,
		replace: w,
		go: fe,
		back: () => fe(-1),
		forward: () => fe(1),
		beforeEach: o.add,
		beforeResolve: s.add,
		afterEach: c.add,
		onError: ce.add,
		isReady: le,
		install(e) {
			e.vapor || (e.component("RouterLink", or), e.component("RouterView", Br)), e.config.globalProperties.$router = pe, Object.defineProperty(e.config.globalProperties, "$route", {
				enumerable: !0,
				get: () => t(l)
			}), bn && !j && l.value === er && (j = !0, te(a.location).catch((e) => {})), e.provide(h, pe), e.provide(be, tr(l)), e.provide(p, l);
			let n = e.unmount;
			M.add(e), e.unmount = function() {
				M.delete(e), M.size < 1 && (d = er, ae && ae(), ae = null, l.value = er, j = !1, k = !1), n();
			};
		}
	};
	function N(e) {
		return e.reduce((e, t) => e.then(() => ie(t)), Promise.resolve());
	}
	return pe;
}
// node_modules/@nextcloud/vue/dist/chunks/constants2.mjs
var vi = /* @__PURE__ */ Symbol.for("NcContent:setHasAppNavigation"), yi = /* @__PURE__ */ Symbol.for("NcContent:selector");
// node_modules/@nextcloud/vue/dist/chunks/NcContent.mjs
je(gt);
var bi = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM140 44C132.268 44 126 50.268 126 58V292C126 299.732 132.268 306 140 306H372C379.732 306 386 299.732 386 292V58C386 50.268 379.732 44 372 44H140Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", xi = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM112 44C119.732 44 126 50.268 126 58V292C126 299.732 119.732 306 112 306H20C12.268 306 6 299.732 6 292V58C6 50.268 12.268 44 20 44H112Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", Si = { class: "vue-skip-actions__container" }, Ci = { class: "vue-skip-actions__headline" }, wi = { class: "vue-skip-actions__buttons" }, Ti = /* @__PURE__ */ We(/* @__PURE__ */ K({
	__name: "NcContent",
	props: { appName: {} },
	setup(e) {
		let r = e;
		It(vi, u), It(yi, "#content-vue"), It("appName", z(() => r.appName));
		let a = Ve(), o = b(!1), s = b(), c = z(() => s.value === "navigation" ? xi : bi);
		vt(() => {
			let e = document.getElementById("skip-actions");
			e && (e.innerHTML = "", e.classList.add("vue-skip-actions"));
		});
		function l() {
			i("toggle-navigation", { open: !0 }), Ue(() => {
				window.location.hash = "app-navigation-vue", document.getElementById("app-navigation-vue").focus();
			});
		}
		function u(e) {
			o.value = e, s.value ||= "navigation";
		}
		return (r, i) => (Z(), n("div", {
			id: "content-vue",
			class: H(["content", [`app-${e.appName.toLowerCase()}`, { "content--legacy": t(yt) }]])
		}, [(Z(), B(re, { to: "#skip-actions" }, [R("div", Si, [
			R("div", Ci, q(t(M)("Keyboard navigation help")), 1),
			R("div", wi, [w(W(X, {
				href: "#app-navigation-vue",
				variant: "tertiary",
				onClick: D(l, ["prevent"]),
				onFocusin: i[0] ||= (e) => s.value = "navigation",
				onMouseover: i[1] ||= (e) => s.value = "navigation"
			}, {
				default: _(() => [J(q(t(M)("Skip to app navigation")), 1)]),
				_: 1
			}, 512), [[L, o.value]]), W(X, {
				href: "#app-content-vue",
				variant: "tertiary",
				onFocusin: i[2] ||= (e) => s.value = "content",
				onMouseover: i[3] ||= (e) => s.value = "content"
			}, {
				default: _(() => [J(q(t(M)("Skip to main content")), 1)]),
				_: 1
			})]),
			w(W(lt, {
				class: "vue-skip-actions__image",
				svg: c.value,
				size: "auto"
			}, null, 8, ["svg"]), [[L, !t(a)]])
		])])), Pt(r.$slots, "default", {}, void 0, !0)], 2));
	}
}), [["__scopeId", "data-v-8ad15cd8"]]), Ei = { name: "NcAppNavigationList" }, Di = { class: "app-navigation-list" };
function Oi(e, t, r, i, a, o) {
	return Z(), n("ul", Di, [Pt(e.$slots, "default", {}, void 0, !0)]);
}
var ki = /* @__PURE__ */ We(Ei, [["render", Oi], ["__scopeId", "data-v-d72957ed"]]);
// node_modules/@nextcloud/vue/dist/chunks/NcAppNavigation.mjs
je(Ot);
var Ai = { class: "app-navigation-toggle-wrapper" }, ji = /* @__PURE__ */ We(/* @__PURE__ */ K({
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
		let r = at(e, "open"), i = z(() => r.value ? M("Close navigation") : M("Open navigation"));
		return (e, a) => (Z(), n("div", Ai, [W(t(X), {
			class: "app-navigation-toggle",
			"aria-controls": "app-navigation-vue",
			"aria-expanded": r.value ? "true" : "false",
			"aria-label": i.value,
			title: i.value,
			variant: "tertiary",
			onClick: a[0] ||= (e) => r.value = !r.value
		}, {
			icon: _(() => [W(lt, {
				path: t(ie),
				directional: ""
			}, null, 8, ["path"])]),
			_: 1
		}, 8, [
			"aria-expanded",
			"aria-label",
			"title"
		])]));
	}
}), [["__scopeId", "data-v-e8177cc7"]]), Mi = [
	"aria-hidden",
	"aria-label",
	"aria-labelledby",
	"inert"
], Ni = { class: "app-navigation__search" }, Pi = /* @__PURE__ */ We(/* @__PURE__ */ K({
	__name: "NcAppNavigation",
	props: {
		ariaLabel: {},
		ariaLabelledby: {}
	},
	setup(e) {
		let r = e, a, o = Be(vi, () => se("NcAppNavigation is not mounted inside NcContent, this is probably an error."), !1), s = nt("appNavigationContainer"), c = Ve(), l = b(!c.value), u = z(() => c.value && l.value);
		j(() => {
			!r.ariaLabel && !r.ariaLabelledby && se("NcAppNavigation requires either `ariaLabel` or `ariaLabelledby` to be set for accessibility.");
		}), A(c, (e) => {
			l.value = !e, i("navigation-toggled", { open: l.value });
		}), A(u, () => {
			p();
		}), Xe(() => {
			o(!0), rt("toggle-navigation", f), i("navigation-toggled", { open: l.value }), a = Oe(s.value, {
				allowOutsideClick: !0,
				clickOutsideDeactivates: () => (c.value && (a.deactivate({ returnFocus: !1 }), d(!1)), !1),
				fallbackFocus: s.value,
				trapStack: me(),
				escapeDeactivates: !1
			}), p();
		}), Ne(() => {
			o(!1), ce("toggle-navigation", f), a.deactivate();
		});
		function d(e) {
			if (l.value === e) {
				i("navigation-toggled", { open: l.value });
				return;
			}
			l.value = e === void 0 ? !l.value : e;
			let t = getComputedStyle(document.body), n = parseInt(t.getPropertyValue("--animation-slow")) || 200;
			setTimeout(() => {
				i("navigation-toggled", { open: l.value });
			}, 1.5 * n);
		}
		function f({ open: e }) {
			return d(e);
		}
		function p() {
			u.value ? a.activate() : a.deactivate();
		}
		function m() {
			c.value && d(!1);
		}
		return (r, i) => (Z(), n("div", {
			ref: "appNavigationContainer",
			class: H(["app-navigation", {
				"app-navigation--closed": !l.value,
				"app-navigation--legacy": t(yt)
			}])
		}, [R("nav", {
			id: "app-navigation-vue",
			"aria-hidden": l.value ? "false" : "true",
			"aria-label": e.ariaLabel || void 0,
			"aria-labelledby": e.ariaLabelledby || void 0,
			class: "app-navigation__content",
			inert: !l.value || void 0,
			onKeydown: x(m, ["esc"])
		}, [
			R("div", Ni, [Pt(r.$slots, "search", {}, void 0, !0)]),
			R("div", { class: H(["app-navigation__body", { "app-navigation__body--no-list": !r.$slots.list }]) }, [Pt(r.$slots, "default", {}, void 0, !0)], 2),
			r.$slots.list ? (Z(), B(ki, {
				key: 0,
				class: "app-navigation__list"
			}, {
				default: _(() => [Pt(r.$slots, "list", {}, void 0, !0)]),
				_: 3
			})) : N("", !0),
			Pt(r.$slots, "footer", {}, void 0, !0)
		], 40, Mi), W(ji, {
			open: l.value,
			"onUpdate:open": d
		}, null, 8, ["open"])], 2));
	}
}), [["__scopeId", "data-v-afbf8e82"]]), Fi = {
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
}, Ii = ["aria-hidden", "aria-label"], Li = [
	"fill",
	"width",
	"height"
], Ri = { key: 0 };
function zi(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-up-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Ri, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, Li))], 16, Ii);
}
var Bi = /* @__PURE__ */ We(Fi, [["render", zi]]), Vi = {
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
}, Hi = ["aria-hidden", "aria-label"], Ui = [
	"fill",
	"width",
	"height"
], Wi = { key: 0 };
function Gi(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Wi, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z" }, null, -1)], 8, Ui))], 16, Hi);
}
var Ki = /* @__PURE__ */ We(Vi, [["render", Gi]]);
// node_modules/@nextcloud/vue/dist/chunks/NcInputConfirmCancel.mjs
je(Ge);
var qi = {
	name: "NcInputConfirmCancel",
	components: {
		IconArrowRight: Ki,
		IconClose: te,
		NcButton: X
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
		return { isLegacy34: yt };
	},
	data() {
		return {
			labelConfirm: M("Confirm changes"),
			labelCancel: M("Cancel changes")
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
}, Ji = ["placeholder"];
function Yi(e, t, r, i, a, o) {
	let s = F("IconArrowRight"), c = F("NcButton"), l = F("IconClose");
	return Z(), n("div", { class: H(["app-navigation-input-confirm", { "app-navigation-input-confirm--legacy": i.isLegacy34 }]) }, [R("form", {
		onSubmit: t[1] ||= D((...e) => o.confirm && o.confirm(...e), ["prevent"]),
		onKeydown: t[2] ||= x(D((...e) => o.cancel && o.cancel(...e), [
			"exact",
			"stop",
			"prevent"
		]), ["esc"]),
		onClick: t[3] ||= D(() => {}, ["stop", "prevent"])
	}, [
		w(R("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.valueModel = e,
			type: "text",
			class: "app-navigation-input-confirm__input",
			placeholder: r.placeholder
		}, null, 8, Ji), [[I, o.valueModel]]),
		W(c, {
			"aria-label": a.labelConfirm,
			type: "submit",
			variant: "primary",
			onClick: D(o.confirm, ["stop", "prevent"])
		}, {
			icon: _(() => [W(s, { size: 20 })]),
			_: 1
		}, 8, ["aria-label", "onClick"]),
		W(c, {
			"aria-label": a.labelCancel,
			type: "reset",
			variant: r.primary ? "primary" : "tertiary",
			onClick: D(o.cancel, ["stop", "prevent"])
		}, {
			icon: _(() => [W(l, { size: 20 })]),
			_: 1
		}, 8, [
			"aria-label",
			"variant",
			"onClick"
		])
	], 32)], 2);
}
var Xi = /* @__PURE__ */ We(qi, [["render", Yi], ["__scopeId", "data-v-6926a0b8"]]), Zi = /* @__PURE__ */ K({
	__name: "NcVNodes",
	props: { vnodes: {} },
	setup(e) {
		let t = e, n = r();
		function i() {
			let e = t.vnodes || n.default?.({});
			return Array.isArray(e) ? a(e) : e;
		}
		function a(e) {
			return e.length === 1 ? e[0] : e;
		}
		return (e, t) => (Z(), B(jt(i)));
	}
}), Qi = {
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
}, $i = ["aria-hidden", "aria-label"], ea = [
	"fill",
	"width",
	"height"
], ta = { key: 0 };
function na(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon pencil-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", ta, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z" }, null, -1)], 8, ea))], 16, $i);
}
var ra = /* @__PURE__ */ We(Qi, [["render", na]]), ia = {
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
}, aa = ["aria-hidden", "aria-label"], oa = [
	"fill",
	"width",
	"height"
], sa = { key: 0 };
function ca(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon undo-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", sa, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z" }, null, -1)], 8, oa))], 16, aa);
}
var la = /* @__PURE__ */ We(ia, [["render", ca]]);
je(mt);
var ua = {
	name: "NcAppNavigationIconCollapsible",
	components: {
		NcButton: X,
		ChevronDown: O,
		ChevronUp: Bi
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
		return { isLegacy34: yt };
	},
	computed: { labelButton() {
		return this.open ? M("Collapse menu") : M("Open menu");
	} },
	methods: { onClick(e) {
		this.$emit("click", e);
	} }
};
function da(e, t, n, r, i, a) {
	let o = F("ChevronUp"), s = F("ChevronDown"), c = F("NcButton");
	return Z(), B(c, {
		class: H(["icon-collapse", {
			"icon-collapse--active": n.active,
			"icon-collapse--open": n.open
		}]),
		"aria-label": a.labelButton,
		variant: n.active && r.isLegacy34 ? "tertiary-on-primary" : "tertiary",
		onClick: a.onClick
	}, {
		icon: _(() => [n.open ? (Z(), B(o, {
			key: 0,
			size: 20
		})) : (Z(), B(s, {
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
var fa = /* @__PURE__ */ We(ua, [["render", da], ["__scopeId", "data-v-cfbd3794"]]);
je(Ct, Tt);
var pa = {
	name: "NcAppNavigationItem",
	components: {
		NcActions: m,
		NcActionButton: fe,
		NcAppNavigationIconCollapsible: fa,
		NcInputConfirmCancel: Xi,
		NcLoadingIcon: ve,
		NcVNodes: Zi,
		Pencil: ra,
		Undo: la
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
			default: () => g(),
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
			isMobile: Ve(),
			isLegacy34: yt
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
			return this.editLabel ? this.editLabel : M("Edit item");
		},
		undoButtonAriaLabel() {
			return M("Undo changes");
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
			this.$emit("click", e), this.to === null && this.href === null && this.allowCollapse && this.$slots.default && (this.toggleCollapse(), e.preventDefault()), e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || n && (t?.(e), e.preventDefault(), this.isMobile && i("toggle-navigation", { open: !1 }));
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
}, ma = ["id"], ha = [
	"aria-current",
	"aria-description",
	"aria-expanded",
	"href",
	"target",
	"title",
	"onClick"
], ga = {
	key: 0,
	class: "editingContainer"
}, _a = {
	key: 1,
	class: "app-navigation-entry__deleted"
}, va = { class: "app-navigation-entry__deleted-description" }, ya = {
	key: 0,
	class: "app-navigation-entry__counter-wrapper"
}, ba = {
	key: 0,
	class: "app-navigation-entry__children"
};
function xa(e, t, r, i, a, o) {
	let s = F("NcLoadingIcon"), c = F("NcInputConfirmCancel"), l = F("Pencil"), u = F("NcActionButton"), d = F("Undo"), f = F("NcActions"), p = F("NcAppNavigationIconCollapsible");
	return Z(), n("li", {
		id: r.id,
		class: H([{
			"app-navigation-entry--opened": a.opened,
			"app-navigation-entry--pinned": r.pinned,
			"app-navigation-entry--collapsible": r.allowCollapse && !!e.$slots.default
		}, "app-navigation-entry-wrapper"])
	}, [(Z(), B(jt(o.isRouterLink ? "router-link" : "NcVNodes"), Dt(Fe({ ...o.isRouterLink && {
		custom: !0,
		to: r.to
	} })), {
		default: _(({ href: m, navigate: h, isActive: g }) => [R("div", { class: H(["app-navigation-entry", {
			"app-navigation-entry--editing": a.editingActive,
			"app-navigation-entry--deleted": r.undo,
			"app-navigation-entry--legacy": i.isLegacy34,
			active: r.to && g || r.active
		}]) }, [
			r.undo ? N("", !0) : (Z(), n("a", {
				key: 0,
				class: "app-navigation-entry-link",
				"aria-current": r.active || r.to && g ? "page" : void 0,
				"aria-description": r.ariaDescription,
				"aria-expanded": e.$slots.default ? a.opened.toString() : void 0,
				href: r.href || m || "#",
				target: o.isExternal(r.href) ? "_blank" : void 0,
				title: r.title || r.name,
				onBlur: t[1] ||= (...e) => o.handleBlur && o.handleBlur(...e),
				onClick: (e) => o.onClick(e, h, m),
				onFocus: t[2] ||= (...e) => o.handleFocus && o.handleFocus(...e),
				onKeydown: t[3] ||= x(D((...e) => o.handleTab && o.handleTab(...e), ["exact"]), ["tab"])
			}, [
				R("div", { class: H(["app-navigation-entry-icon", { [r.icon]: r.icon }]) }, [r.loading ? (Z(), B(s, { key: 0 })) : Pt(e.$slots, "icon", { active: r.active || r.to && g }, void 0, !0, 1)], 2),
				R("span", { class: H(["app-navigation-entry__name", { "hidden-visually": a.editingActive }]) }, q(r.name), 3),
				a.editingActive ? (Z(), n("div", ga, [W(c, {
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
				])])) : N("", !0)
			], 40, ha)),
			r.undo ? (Z(), n("div", _a, [R("div", va, q(r.name), 1)])) : N("", !0),
			(e.$slots.actions || e.$slots.counter || r.editable || r.undo) && !a.editingActive ? (Z(), n("div", {
				key: 2,
				class: H(["app-navigation-entry__utils", { "app-navigation-entry__utils--display-actions": r.forceDisplayActions || a.menuOpenLocalValue || r.menuOpen }])
			}, [e.$slots.counter ? (Z(), n("div", ya, [Pt(e.$slots, "counter", {}, void 0, !0)])) : N("", !0), e.$slots.actions || r.editable && !a.editingActive || r.undo ? (Z(), B(f, {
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
				icon: _(() => [Pt(e.$slots, "menu-icon", {}, void 0, !0)]),
				default: _(() => [
					r.editable && !a.editingActive ? (Z(), B(u, {
						key: 0,
						"aria-label": o.editButtonAriaLabel,
						onClick: o.handleEdit
					}, {
						icon: _(() => [W(l, { size: 20 })]),
						default: _(() => [J(" " + q(r.editLabel), 1)]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : N("", !0),
					r.undo ? (Z(), B(u, {
						key: 1,
						"aria-label": o.undoButtonAriaLabel,
						onClick: o.handleUndo
					}, {
						icon: _(() => [W(d, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : N("", !0),
					Pt(e.$slots, "actions", {}, void 0, !0)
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
			])) : N("", !0)], 2)) : N("", !0),
			r.allowCollapse && e.$slots.default ? (Z(), B(p, {
				key: 3,
				active: r.to && g || r.active,
				open: a.opened,
				onClick: D(o.toggleCollapse, ["prevent", "stop"])
			}, null, 8, [
				"active",
				"open",
				"onClick"
			])) : N("", !0),
			Pt(e.$slots, "extra", {}, void 0, !0)
		], 2)]),
		_: 3
	}, 16)), o.canHaveChildren && e.$slots.default ? (Z(), n("ul", ba, [Pt(e.$slots, "default", {}, void 0, !0)])) : N("", !0)], 10, ma);
}
var Sa = /* @__PURE__ */ We(pa, [["render", xa], ["__scopeId", "data-v-b0315290"]]), Ca = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
		let n = t, i = e, a = f(), o = r(), s = b([]), c = z(() => s.value.reduce((e, t) => (e[~~t.id] = t) && e, {})), l = z(() => s.value.length), u = b(null), d = b(!1), p = b({
			mouseDown: !1,
			dragging: !1,
			activeSplitter: null,
			cursorOffset: 0
		}), m = b({
			splitter: null,
			timeoutId: null
		}), h = z(() => ({
			[`splitpanes splitpanes--${i.horizontal ? "horizontal" : "vertical"}`]: !0,
			"splitpanes--dragging": p.value.dragging,
			"splitpanes--ready": d.value
		})), g = () => {
			document.addEventListener("mousemove", y, { passive: !1 }), document.addEventListener("mouseup", x), "ontouchstart" in window && (document.addEventListener("touchmove", y, { passive: !1 }), document.addEventListener("touchend", x));
		}, _ = () => {
			document.removeEventListener("mousemove", y, { passive: !1 }), document.removeEventListener("mouseup", x), "ontouchstart" in window && (document.removeEventListener("touchmove", y, { passive: !1 }), document.removeEventListener("touchend", x));
		}, v = (e, t) => {
			let n = e.target.closest(".splitpanes__splitter");
			if (n) {
				let { left: t, top: r } = n.getBoundingClientRect(), { clientX: a, clientY: o } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
				p.value.cursorOffset = i.horizontal ? o - r : a - t;
			}
			g(), p.value.mouseDown = !0, p.value.activeSplitter = t, document.documentElement.style.cursor = i.horizontal ? "row-resize" : "col-resize";
		}, y = (e) => {
			p.value.mouseDown && (e.preventDefault(), p.value.dragging || (window.getSelection()?.removeAllRanges(), p.value.dragging = !0), requestAnimationFrame(() => {
				ne(w(e)), P("resize", { event: e }, !0);
			}));
		}, x = (e) => {
			p.value.dragging && (window.getSelection()?.removeAllRanges(), P("resized", { event: e }, !0)), p.value.mouseDown = !1, p.value.activeSplitter = null, setTimeout(() => {
				p.value.dragging = !1, _(), document.documentElement.style.cursor = "";
			}, 100);
		}, S = (e, t) => {
			"ontouchstart" in window && (e.preventDefault(), m.value.splitter === t ? (clearTimeout(m.value.timeoutId), m.value.timeoutId = null, C(e, t), m.value.splitter = null) : (m.value.splitter = t, m.value.timeoutId = setTimeout(() => m.value.splitter = null, 500))), p.value.dragging || P("splitter-click", {
				event: e,
				index: t
			}, !0);
		}, C = (e, t) => {
			if (P("splitter-dblclick", {
				event: e,
				index: t
			}, !0), i.maximizePanes) {
				let n = 0;
				s.value = s.value.map((e, r) => (e.size = r === t ? e.max : e.min, r !== t && (n += e.min), e)), s.value[t].size -= n, P("pane-maximize", {
					event: e,
					index: t,
					pane: s.value[t]
				}), P("resized", {
					event: e,
					index: t
				}, !0);
			}
		}, ee = (e, t) => {
			if (!i.keyboardStep) return;
			let n = i.horizontal ? e.key === "ArrowDown" : e.key === "ArrowRight", r = i.horizontal ? e.key === "ArrowUp" : e.key === "ArrowLeft";
			if (!n && !r) return;
			e.preventDefault(), p.value.activeSplitter = t;
			let a = (n ? 1 : -1) * (i.rtl && !i.horizontal ? -1 : 1), o = E(t) + s.value[t].size;
			re(Math.min(Math.max(o + a * i.keyboardStep, 0), 100)), P("resize", { event: e }, !0), P("resized", { event: e }, !0), p.value.activeSplitter = null;
		}, te = (e, t) => {
			let n = c.value[t];
			n && P("pane-click", {
				event: e,
				index: n.index,
				pane: n
			});
		}, w = (e) => {
			let t = u.value.getBoundingClientRect(), { clientX: n, clientY: r } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
			return {
				x: n - (i.horizontal ? 0 : p.value.cursorOffset) - t.left,
				y: r - (i.horizontal ? p.value.cursorOffset : 0) - t.top
			};
		}, T = (e) => {
			e = e[i.horizontal ? "y" : "x"];
			let t = u.value[i.horizontal ? "clientHeight" : "clientWidth"];
			return i.rtl && !i.horizontal && (e = t - e), e * 100 / t;
		}, ne = (e) => {
			re(T(e));
		}, re = (e) => {
			let t = p.value.activeSplitter;
			if (t === null || t >= s.value.length - 1) return;
			let n = {
				prevPanesSize: E(t),
				nextPanesSize: D(t),
				prevReachedMinPanes: 0,
				nextReachedMinPanes: 0
			}, r = 0 + (i.pushOtherPanes ? 0 : n.prevPanesSize), a = 100 - (i.pushOtherPanes ? 0 : n.nextPanesSize);
			e = Math.max(Math.min(e, a), r);
			let o = [t, t + 1], c = s.value[o[0]] || null, l = s.value[o[1]] || null, u = c !== null && c.max < 100 && e >= c.max + n.prevPanesSize, d = l !== null && l.max < 100 && e <= 100 - (l.max + D(t + 1));
			if (u || d) u ? (c.size = c.max, l.size = Math.min(Math.max(100 - c.max - n.prevPanesSize - n.nextPanesSize, l.min), l.max)) : (c.size = Math.min(Math.max(100 - l.max - n.prevPanesSize - D(t + 1), c.min), c.max), l.size = l.max);
			else {
				if (i.pushOtherPanes) {
					let t = ie(n, e);
					if (!t) return;
					({sums: n, panesToResize: o} = t), c = s.value[o[0]] || null, l = s.value[o[1]] || null;
				}
				c !== null && (c.size = Math.min(Math.max(e - n.prevPanesSize - n.prevReachedMinPanes, c.min), c.max)), l !== null && (l.size = Math.min(Math.max(100 - e - n.nextPanesSize - n.nextReachedMinPanes, l.min), l.max));
			}
		}, ie = (e, t) => {
			let n = p.value.activeSplitter, r = [n, n + 1];
			if (t < e.prevPanesSize + s.value[r[0]].min) {
				if (r[0] = O(n).index, e.prevReachedMinPanes = 0, r[0] < n && s.value.forEach((t, i) => {
					i > r[0] && i <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), r[0] === void 0) return e.prevReachedMinPanes = 0, s.value[0].size = s.value[0].min, s.value.forEach((t, r) => {
					r > 0 && r <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), s.value[r[1]].size = 100 - e.prevReachedMinPanes - s.value[0].min - e.prevPanesSize - e.nextPanesSize, null;
				e.prevPanesSize = E(r[0]);
			}
			return t > 100 - e.nextPanesSize - s.value[r[1]].min && (r[1] = ae(n).index, e.nextReachedMinPanes = 0, r[1] > n + 1 && s.value.forEach((t, i) => {
				i > n && i < r[1] && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), e.nextPanesSize = r[1] === void 0 ? 0 : D(r[1] - 1), r[1] === void 0) ? (e.nextReachedMinPanes = 0, s.value.forEach((t, r) => {
				r >= n + 1 && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), r[0] !== void 0 && (s.value[r[0]].size = 100 - e.prevPanesSize - D(r[0] - 1)), null) : {
				sums: e,
				panesToResize: r
			};
		}, E = (e) => s.value.reduce((t, n, r) => t + (r < e ? n.size : 0), 0), D = (e) => s.value.reduce((t, n, r) => t + (r > e + 1 ? n.size : 0), 0), O = (e) => [...s.value].reverse().find((t) => t.index < e && t.size > t.min) || {}, ae = (e) => s.value.find((t) => t.index > e + 1 && t.size > t.min) || {}, oe = () => {
			let e = Array.from(u.value?.children || []);
			for (let t of e) {
				let e = t.classList.contains("splitpanes__pane"), n = t.classList.contains("splitpanes__splitter");
				!e && !n && (t.remove(), console.warn("Splitpanes: Only <pane> elements are allowed at the root of <splitpanes>. One of your DOM nodes was removed."));
			}
		}, se = (e, t, n = !1) => {
			let r = e - 1, a = document.createElement("div");
			a.classList.add("splitpanes__splitter"), n || (a.onmousedown = (e) => v(e, r), typeof window < "u" && "ontouchstart" in window && (a.ontouchstart = (e) => v(e, r)), a.onclick = (e) => S(e, r + 1), i.keyboardStep && (a.setAttribute("tabindex", "0"), a.setAttribute("role", "separator"), a.setAttribute("aria-orientation", i.horizontal ? "horizontal" : "vertical"), a.onkeydown = (e) => ee(e, r))), a.ondblclick = (e) => C(e, r + 1), t.parentNode.insertBefore(a, t);
		}, ce = (e) => {
			e.onmousedown = null, e.onclick = null, e.ondblclick = null, e.onkeydown = null, e.remove();
		}, k = () => {
			let e = Array.from(u.value?.children || []);
			for (let t of e) t.className.includes("splitpanes__splitter") && ce(t);
			let t = 0;
			for (let n of e) n.className.includes("splitpanes__pane") && (!t && i.firstSplitter ? se(t, n, !0) : t && se(t, n), t++);
		}, le = ({ uid: e, ...t }) => {
			let n = c.value[e];
			for (let [e, r] of Object.entries(t)) n[e] = r;
		}, ue = !1, de = (e) => {
			let t = -1;
			Array.from(u.value?.children || []).some((n) => (n.className.includes("splitpanes__pane") && t++, n.isSameNode(e.el))), s.value.splice(t, 0, {
				...e,
				index: t
			}), s.value.forEach((e, t) => e.index = t), d.value && !ue && (ue = !0, Ue(() => {
				k(), j({ addedPane: s.value[t] }), P("pane-add", { pane: s.value[t] }), ue = !1;
			}));
		}, fe = (e) => {
			let t = s.value.findIndex((t) => t.id === e);
			s.value[t].el = null;
			let n = s.value.splice(t, 1)[0];
			s.value.forEach((e, t) => e.index = t), Ue(() => {
				k(), P("pane-remove", { pane: n }), j({ removedPane: {
					...n,
					index: t
				} });
			});
		}, j = (e = {}) => {
			!e.addedPane && !e.removedPane ? pe() : s.value.some((e) => e.givenSize !== null || e.min || e.max < 100) ? N(e) : M(), d.value && P("resized");
		}, M = () => {
			let e = 100 / l.value, t = 100, n = [], r = [];
			for (let i of s.value) i.size = Math.max(Math.min(e, i.max), i.min), t -= i.size, i.size >= i.max && n.push(i.id), i.size <= i.min && r.push(i.id);
			Math.abs(t) > .1 && me(t, n, r);
		}, pe = () => {
			let e = 100, t = [], n = [], r = 0;
			for (let i of s.value) e -= i.size, i.givenSize !== null && r++, i.size >= i.max && t.push(i.id), i.size <= i.min && n.push(i.id);
			let i = 100;
			if (e > .1) {
				for (let t of s.value) t.givenSize === null && (t.size = Math.max(Math.min(e / (l.value - r), t.max), t.min)), i -= t.size;
				i > .1 && me(i, t, n);
			}
		}, N = ({ addedPane: e, removedPane: t } = {}) => {
			let n = s.value.reduce((e, t) => e + (t.givenSize === null ? 0 : t.givenSize), 0), r = s.value.filter((e) => e.givenSize === null).length, i = r > 0 ? (100 - n) / r : 0, a = 0, o = [], c = [];
			for (let e of s.value) a -= e.size, e.size >= e.max && o.push(e.id), e.size <= e.min && c.push(e.id);
			if (!(Math.abs(a) < .1)) {
				a = 100;
				for (let e of s.value) e.givenSize === null && (e.size = Math.max(Math.min(i, e.max), e.min)), a -= e.size, e.size >= e.max && o.push(e.id), e.size <= e.min && c.push(e.id);
				Math.abs(a) > .1 && me(a, o, c);
			}
		}, me = (e, t, n) => {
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
		}, P = (e, t = void 0, r = !1) => {
			let a = t?.index ?? p.value.activeSplitter ?? null;
			n(e, {
				...t,
				...a !== null && { index: a },
				...r && a !== null && {
					prevPane: s.value[a - +!!i.firstSplitter],
					nextPane: s.value[a + +!i.firstSplitter]
				},
				panes: s.value.map((e) => ({
					min: e.min,
					max: e.max,
					size: e.size
				}))
			});
		};
		A(() => i.firstSplitter, () => k()), A(() => i.horizontal, (e) => Ue(() => {
			n("direction-changed", {
				horizontal: e,
				panes: s.value.map((e) => ({
					min: e.min,
					max: e.max,
					size: e.size
				}))
			});
		})), Xe(() => {
			oe(), k(), j(), P("ready"), d.value = !0;
		}), dt(() => d.value = !1);
		let he = () => {
			let { class: e, ...t } = a;
			return ht("div", {
				ref: u,
				class: [h.value, e],
				...t
			}, o.default?.());
		};
		return It("panes", s), It("indexedPanes", c), It("horizontal", z(() => i.horizontal)), It("requestUpdate", le), It("onPaneAdd", de), It("onPaneRemove", fe), It("onPaneClick", te), (e, t) => (Z(), B(jt(he)));
	}
}), wa = {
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
		let r = e, i = Be("requestUpdate"), a = Be("onPaneAdd"), o = Be("horizontal"), s = Be("onPaneRemove"), c = Be("onPaneClick"), l = et()?.uid, u = Be("indexedPanes"), d = z(() => u.value[l]), f = b(null), p = z(() => {
			let e = isNaN(r.size) || r.size === void 0 ? 0 : parseFloat(r.size);
			return Math.max(Math.min(e, h.value), m.value);
		}), m = z(() => {
			let e = parseFloat(r.minSize);
			return isNaN(e) ? 0 : e;
		}), h = z(() => {
			let e = parseFloat(r.maxSize);
			return isNaN(e) ? 100 : e;
		}), g = z(() => {
			let e = d.value?.size ?? (r.size === void 0 ? void 0 : p.value);
			return e === void 0 ? "" : `${o.value ? "height" : "width"}: ${e}%`;
		});
		return A(() => p.value, (e) => i({
			uid: l,
			size: e
		})), A(() => m.value, (e) => i({
			uid: l,
			min: e
		})), A(() => h.value, (e) => i({
			uid: l,
			max: e
		})), Xe(() => {
			a({
				id: l,
				el: f.value,
				min: m.value,
				max: h.value,
				givenSize: r.size === void 0 ? null : p.value,
				size: p.value
			});
		}), dt(() => s(l)), (e, r) => (Z(), n("div", {
			ref_key: "paneEl",
			ref: f,
			class: "splitpanes__pane",
			onClick: r[0] ||= (n) => t(c)(n, e._.uid),
			style: pt(g.value)
		}, [Pt(e.$slots, "default")], 4));
	}
};
// node_modules/@nextcloud/vue/dist/chunks/appName.mjs
function Ta(e) {
	let t = !1, n;
	return (...r) => (t || (t = !0, n = e(...r)), n);
}
var Ea = "missing-app-name";
try {
	Ea = "rechnungswerk";
} catch {
	it.error("The `@nextcloud/vue` library was used without setting / replacing the `appName`.");
}
var Da = Ea;
function Oa() {
	return t(Be("appName", Da));
}
var ka = Ta(() => {
	let e = ge("core", "apps", []), t = Oa();
	return e.find(({ id: e }) => e === t)?.name ?? t;
});
// node_modules/@nextcloud/vue/dist/chunks/NcAppContent.mjs
je(Ie);
var Aa = /* @__PURE__ */ We(/* @__PURE__ */ K({
	__name: "NcAppContentDetailsToggle",
	setup(e) {
		let n = Ve();
		A(n, r), Xe(() => {
			r(n.value);
		}), dt(() => {
			n.value && r(!1);
		});
		function r(e = !0) {
			let t = document.querySelector(".app-navigation .app-navigation-toggle");
			t && (t.style.display = e ? "none" : "", e === !0 && i("toggle-navigation", { open: !1 }));
		}
		return (e, r) => (Z(), B(t(X), {
			"aria-label": t(M)("Go back to the list"),
			class: H(["app-details-toggle", { "app-details-toggle--mobile": t(n) }]),
			title: t(M)("Go back to the list"),
			variant: "tertiary"
		}, {
			icon: _(() => [W(t(lt), {
				directional: "",
				path: t(S)
			}, null, 8, ["path"])]),
			_: 1
		}, 8, [
			"aria-label",
			"class",
			"title"
		]));
	}
}), [["__scopeId", "data-v-a28923a1"]]), ja = {
	key: 0,
	class: "hidden-visually"
}, Ma = { class: "app-content-wrapper__list" }, Na = {
	key: 1,
	class: "app-content-wrapper"
}, Pa = k("nextcloud").persist().build(), Fa = Nt().theming?.name ?? "Nextcloud", Ia = /* @__PURE__ */ We(/* @__PURE__ */ K({
	__name: "NcAppContent",
	props: /* @__PURE__ */ ct({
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
	emits: /* @__PURE__ */ ct(["resizeList", "update:showDetails"], ["update:showDetails"]),
	setup(e, { emit: r }) {
		let a = at(e, "showDetails"), o = r, s = Oa(), l = ka(), u = Ve(), d = c(), f = At(() => e.disableSwipe ? void 0 : d.value, { onSwipeEnd(e, t) {
			Math.abs(f.lengthX.value) > 70 && (f.coordsStart.x < 150 && t === "right" ? i("toggle-navigation", { open: !0 }) : f.coordsStart.x < 450 && t === "left" && i("toggle-navigation", { open: !1 }));
		} }), p = b(), m = z(() => e.paneConfigKey === "" ? `pane-list-size-${s}` : `pane-list-size-${e.paneConfigKey}`), h = z(() => ({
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
		})), g = z(() => p.value ? 100 - p.value : h.value.details.size), v = z(() => {
			let t = /* @__PURE__ */ new Set();
			if (e.pageTitle) for (let n of e.pageTitle.split(" - ")) t.add(n);
			else if (e.pageHeading) {
				for (let n of e.pageHeading.split(" - ")) t.add(n);
				t.size > 0 && t.add(l);
			} else return null;
			return t.add(Fa), [...t.values()].join(" - ");
		});
		A(v, () => {
			v.value !== null && (document.title = v.value);
		}, { immediate: !0 }), A(() => e.paneConfigKey, x, { immediate: !0 }), Xe(x);
		function y(e) {
			let t = Math.trunc(e.panes[0].size);
			Pa.setItem(m.value, JSON.stringify(t)), p.value = t, o("resizeList", { size: t }), it.debug("[NcAppContent] pane config", { listPaneSize: t });
		}
		function x() {
			let e = parseInt(Pa.getItem(m.value) ?? "", 10);
			!isNaN(e) && e !== p.value && (it.debug("[NcAppContent] pane config", { listPaneSize: e }), p.value = e);
		}
		return (r, i) => (Z(), n("main", {
			id: "app-content-vue",
			class: H(["app-content no-snapper", { "app-content--has-list": !!r.$slots.list }])
		}, [
			e.pageHeading ? (Z(), n("h1", ja, q(e.pageHeading), 1)) : N("", !0),
			r.$slots.list ? (Z(), n(G, { key: 1 }, [t(u) || e.layout === "no-split" ? (Z(), n("div", {
				key: 0,
				class: H(["app-content-wrapper app-content-wrapper--no-split", {
					"app-content-wrapper--show-details": a.value,
					"app-content-wrapper--show-list": !a.value,
					"app-content-wrapper--mobile": t(u)
				}])
			}, [
				a.value ? (Z(), B(Aa, {
					key: 0,
					onClick: i[0] ||= D((e) => a.value = !1, ["stop", "prevent"])
				})) : N("", !0),
				w(R("div", Ma, [Pt(r.$slots, "list", {}, void 0, !0)], 512), [[L, !a.value]]),
				a.value ? Pt(r.$slots, "default", {}, void 0, !0, 1) : N("", !0)
			], 2)) : e.layout === "vertical-split" || e.layout === "horizontal-split" ? (Z(), n("div", Na, [W(t(Ca), {
				horizontal: e.layout === "horizontal-split",
				class: H(["default-theme", {
					"splitpanes--horizontal": e.layout === "horizontal-split",
					"splitpanes--vertical": e.layout === "vertical-split"
				}]),
				rtl: t(ue),
				onResized: y
			}, {
				default: _(() => [W(t(wa), {
					class: "splitpanes__pane-list",
					size: p.value || h.value.list.size,
					minSize: h.value.list.min,
					maxSize: h.value.list.max
				}, {
					default: _(() => [Pt(r.$slots, "list", {}, void 0, !0)]),
					_: 3
				}, 8, [
					"size",
					"minSize",
					"maxSize"
				]), W(t(wa), {
					class: "splitpanes__pane-details",
					size: g.value,
					minSize: h.value.details.min,
					maxSize: h.value.details.max
				}, {
					default: _(() => [Pt(r.$slots, "default", {}, void 0, !0)]),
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
			])])) : N("", !0)], 64)) : N("", !0),
			r.$slots.list ? N("", !0) : Pt(r.$slots, "default", {}, void 0, !0, 2)
		], 2));
	}
}), [["__scopeId", "data-v-5de09463"]]), Q = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, La = {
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
}, Ra = ["aria-hidden", "aria-label"], za = [
	"fill",
	"width",
	"height"
], Ba = { key: 0 };
function Va(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-document-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Ba, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M13,9H18.5L13,3.5V9M6,2H14L20,8V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V4C4,2.89 4.89,2 6,2M15,18V16H6V18H15M18,14V12H6V14H18Z" }, null, -1)], 8, za))], 16, Ra);
}
var Ha = /*#__PURE__*/ Q(La, [["render", Va]]), Ua = {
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
}, Wa = ["aria-hidden", "aria-label"], Ga = [
	"fill",
	"width",
	"height"
], Ka = { key: 0 };
function qa(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-document-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Ka, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M6,2A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2H6M6,4H13V9H18V20H6V4M8,12V14H16V12H8M8,16V18H13V16H8Z" }, null, -1)], 8, Ga))], 16, Wa);
}
var Ja = /*#__PURE__*/ Q(Ua, [["render", qa]]), Ya = {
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
}, Xa = ["aria-hidden", "aria-label"], Za = [
	"fill",
	"width",
	"height"
], Qa = { key: 0 };
function $a(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon account-group-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Qa, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z" }, null, -1)], 8, Za))], 16, Xa);
}
var eo = /*#__PURE__*/ Q(Ya, [["render", $a]]), to = {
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
}, no = ["aria-hidden", "aria-label"], ro = [
	"fill",
	"width",
	"height"
], io = { key: 0 };
function ao(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon package-variant-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", io, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M2,10.96C1.5,10.68 1.35,10.07 1.63,9.59L3.13,7C3.24,6.8 3.41,6.66 3.6,6.58L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.66,6.72 20.82,6.88 20.91,7.08L22.36,9.6C22.64,10.08 22.47,10.69 22,10.96L21,11.54V16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V10.96C2.7,11.13 2.32,11.14 2,10.96M12,4.15V4.15L12,10.85V10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V12.69L14,15.59C13.67,15.77 13.3,15.76 13,15.6V19.29L19,15.91M13.85,13.36L20.13,9.73L19.55,8.72L13.27,12.35L13.85,13.36Z" }, null, -1)], 8, ro))], 16, no);
}
var oo = /*#__PURE__*/ Q(to, [["render", ao]]), so = {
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
}, co = ["aria-hidden", "aria-label"], lo = [
	"fill",
	"width",
	"height"
], uo = { key: 0 };
function fo(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon text-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", uo, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M14,17H7V15H14M17,13H7V11H17M17,9H7V7H17M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, lo))], 16, co);
}
var po = /*#__PURE__*/ Q(so, [["render", fo]]), mo = {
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
}, ho = ["aria-hidden", "aria-label"], go = [
	"fill",
	"width",
	"height"
], _o = { key: 0 };
function vo(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bullhorn-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", _o, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M12,8H4A2,2 0 0,0 2,10V14A2,2 0 0,0 4,16H5V20A1,1 0 0,0 6,21H8A1,1 0 0,0 9,20V16H12L17,20V4L12,8M15,15.6L13,14H4V10H13L15,8.4V15.6M21.5,12C21.5,13.71 20.54,15.26 19,16V8C20.53,8.75 21.5,10.3 21.5,12Z" }, null, -1)], 8, go))], 16, ho);
}
var yo = /*#__PURE__*/ Q(mo, [["render", vo]]), bo = {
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
}, xo = ["aria-hidden", "aria-label"], So = [
	"fill",
	"width",
	"height"
], Co = { key: 0 };
function wo(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chart-bar-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Co, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z" }, null, -1)], 8, So))], 16, xo);
}
var To = /*#__PURE__*/ Q(bo, [["render", wo]]), Eo = {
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
}, Do = ["aria-hidden", "aria-label"], Oo = [
	"fill",
	"width",
	"height"
], ko = { key: 0 };
function Ao(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon cog-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", ko, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" }, null, -1)], 8, Oo))], 16, Do);
}
var jo = /*#__PURE__*/ Q(Eo, [["render", Ao]]), Mo = {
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
}, No = ["aria-hidden", "aria-label"], Po = [
	"fill",
	"width",
	"height"
], Fo = { key: 0 };
function Io(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon shield-account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Fo, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,5A3,3 0 0,1 15,8A3,3 0 0,1 12,11A3,3 0 0,1 9,8A3,3 0 0,1 12,5M17.13,17C15.92,18.85 14.11,20.24 12,20.92C9.89,20.24 8.08,18.85 6.87,17C6.53,16.5 6.24,16 6,15.47C6,13.82 8.71,12.47 12,12.47C15.29,12.47 18,13.79 18,15.47C17.76,16 17.47,16.5 17.13,17Z" }, null, -1)], 8, Po))], 16, No);
}
var Lo = /*#__PURE__*/ Q(Mo, [["render", Io]]), Ro = {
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
}, zo = ["aria-hidden", "aria-label"], Bo = [
	"fill",
	"width",
	"height"
], Vo = { key: 0 };
function Ho(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon history-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Vo, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3" }, null, -1)], 8, Bo))], 16, zo);
}
var Uo = /*#__PURE__*/ Q(Ro, [["render", Ho]]), Wo = {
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
}, Go = ["aria-hidden", "aria-label"], Ko = [
	"fill",
	"width",
	"height"
], qo = { key: 0 };
function Jo(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon lock-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", qo, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z" }, null, -1)], 8, Ko))], 16, Go);
}
var Yo = /*#__PURE__*/ Q(Wo, [["render", Jo]]), Xo = {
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
}, Zo = ["aria-hidden", "aria-label"], Qo = [
	"fill",
	"width",
	"height"
], $o = { key: 0 };
function es(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon counter-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", $o, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M4,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M4,6V18H11V6H4M20,18V6H18.76C19,6.54 18.95,7.07 18.95,7.13C18.88,7.8 18.41,8.5 18.24,8.75L15.91,11.3L19.23,11.28L19.24,12.5L14.04,12.47L14,11.47C14,11.47 17.05,8.24 17.2,7.95C17.34,7.67 17.91,6 16.5,6C15.27,6.05 15.41,7.3 15.41,7.3L13.87,7.31C13.87,7.31 13.88,6.65 14.25,6H13V18H15.58L15.57,17.14L16.54,17.13C16.54,17.13 17.45,16.97 17.46,16.08C17.5,15.08 16.65,15.08 16.5,15.08C16.37,15.08 15.43,15.13 15.43,15.95H13.91C13.91,15.95 13.95,13.89 16.5,13.89C19.1,13.89 18.96,15.91 18.96,15.91C18.96,15.91 19,17.16 17.85,17.63L18.37,18H20M8.92,16H7.42V10.2L5.62,10.76V9.53L8.76,8.41H8.92V16Z" }, null, -1)], 8, Qo))], 16, Zo);
}
var ts = /*#__PURE__*/ Q(Xo, [["render", es]]), ns = {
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
}, rs = ["aria-hidden", "aria-label"], is = [
	"fill",
	"width",
	"height"
], as = { key: 0 };
function os(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon email-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", as, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, is))], 16, rs);
}
var ss = /*#__PURE__*/ Q(ns, [["render", os]]), cs = {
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
}, ls = ["aria-hidden", "aria-label"], us = [
	"fill",
	"width",
	"height"
], ds = { key: 0 };
function fs(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon folder-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", ds, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6H12L10,4Z" }, null, -1)], 8, us))], 16, ls);
}
var ps = /*#__PURE__*/ Q(cs, [["render", fs]]), ms = {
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
}, hs = ["aria-hidden", "aria-label"], gs = [
	"fill",
	"width",
	"height"
], _s = { key: 0 };
function vs(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon magnify-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", _s, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z" }, null, -1)], 8, gs))], 16, hs);
}
var ys = /*#__PURE__*/ Q(ms, [["render", vs]]), bs = {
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
}, xs = ["aria-hidden", "aria-label"], Ss = [
	"fill",
	"width",
	"height"
], Cs = { key: 0 };
function ws(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon star-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Cs, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" }, null, -1)], 8, Ss))], 16, xs);
}
var Ts = /*#__PURE__*/ Q(bs, [["render", ws]]), Es = {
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
}, Ds = ["aria-hidden", "aria-label"], Os = [
	"fill",
	"width",
	"height"
], ks = { key: 0 };
function As(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon translate-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", ks, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M12.87,15.07L10.33,12.56L10.36,12.53C12.1,10.59 13.34,8.36 14.07,6H17V4H10V2H8V4H1V6H12.17C11.5,7.92 10.44,9.75 9,11.35C8.07,10.32 7.3,9.19 6.69,8H4.69C5.42,9.63 6.42,11.17 7.67,12.56L2.58,17.58L4,19L9,14L12.11,17.11L12.87,15.07M18.5,10H16.5L12,22H14L15.12,19H19.87L21,22H23L18.5,10M15.88,17L17.5,12.67L19.12,17H15.88Z" }, null, -1)], 8, Os))], 16, Ds);
}
var js = /*#__PURE__*/ Q(Es, [["render", As]]);
// src/api/client.ts
function Ms(e) {
	return oe(`/apps/rechnungswerk/api/v1${e}`);
}
function Ns(e) {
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
async function Ps(e) {
	try {
		let { data: t } = await Ye.get(Ms(e));
		return t;
	} catch (e) {
		throw Ns(e);
	}
}
async function Fs(e, t) {
	try {
		let { data: n } = await Ye.post(Ms(e), t);
		return n;
	} catch (e) {
		throw Ns(e);
	}
}
async function Is(e, t) {
	try {
		let { data: n } = await Ye.patch(Ms(e), t);
		return n;
	} catch (e) {
		throw Ns(e);
	}
}
async function Ls(e, t) {
	try {
		let { data: n } = await Ye.put(Ms(e), t);
		return n;
	} catch (e) {
		throw Ns(e);
	}
}
async function Rs(e) {
	try {
		let { data: t } = await Ye.delete(Ms(e));
		return t;
	} catch (e) {
		throw Ns(e);
	}
}
// src/api/whatsnew.ts
var zs = () => Ps("/whatsnew"), Bs = () => Ps("/whatsnew/all"), Vs = () => Fs("/whatsnew/seen", {});
// src/utils/modalEsc.ts
function Hs(e, t) {
	e.target?.closest?.(".v-select.vs--open") || t();
}
// src/werkplusLinks.ts
function Us() {
	return ge("rechnungswerk", "werkplusLinks", {
		buy: "",
		features: "",
		trial: ""
	});
}
// src/components/WhatsNewDialog.vue?vue&type=script&setup=true&lang.ts
var Ws = { class: "whatsnew" }, Gs = {
	key: 0,
	class: "whatsnew__empty"
}, Ks = { class: "whatsnew__version" }, qs = { class: "whatsnew__icon" }, Js = { class: "whatsnew__body" }, Ys = { class: "whatsnew__entry-title" }, Xs = {
	key: 0,
	class: "whatsnew__badge"
}, Zs = { class: "whatsnew__entry-text" }, Qs = {
	key: 0,
	class: "whatsnew__where"
}, $s = { key: 0 }, ec = ["href"], tc = { class: "actions" }, nc = "whatsnew-title", rc = /*#__PURE__*/ Q(/* @__PURE__ */ K({
	__name: "WhatsNewDialog",
	setup(e, { expose: r }) {
		let i = Us(), a = {
			"account-group": eo,
			"chart-bar": To,
			cog: jo,
			counter: ts,
			email: ss,
			"file-document": Ha,
			folder: ps,
			magnify: ys,
			star: Ts,
			translate: js
		}, o = b(!1), s = b([]), c = b(!1), l = v("rechnungswerk", "Was ist neu in RechnungsWerk");
		function u(e) {
			return a[e] ?? Ts;
		}
		Xe(async () => {
			try {
				let e = await zs();
				e.entries.length > 0 && (s.value = [{
					version: e.version,
					entries: e.entries
				}], c.value = !1, o.value = !0);
			} catch {}
		});
		async function d() {
			try {
				let e = await Bs();
				if (o.value && !c.value) return;
				s.value = e.versions, c.value = !0, o.value = !0;
			} catch {}
		}
		async function f() {
			if (o.value = !1, !c.value) try {
				await Vs();
			} catch {}
		}
		return r({ openArchive: d }), (e, r) => o.value ? (Z(), B(t(Me), {
			key: 0,
			labelId: nc,
			onKeydown: r[0] ||= x((e) => t(Hs)(e, f), ["esc"]),
			onClose: f
		}, {
			default: _(() => [R("div", Ws, [
				R("h2", { id: nc }, q(t(l)), 1),
				c.value && s.value.length === 0 ? (Z(), n("p", Gs, q(t(v)("rechnungswerk", "Noch keine Neuerungen.")), 1)) : N("", !0),
				(Z(!0), n(G, null, V(s.value, (e) => (Z(), n("div", {
					key: e.version,
					class: "whatsnew__group"
				}, [R("p", Ks, q(t(v)("rechnungswerk", "Version {version}", { version: e.version })), 1), (Z(!0), n(G, null, V(e.entries, (r, a) => (Z(), n("div", {
					key: e.version + "-" + a,
					class: "whatsnew__entry"
				}, [R("div", qs, [(Z(), B(jt(u(r.icon)), { size: 22 }))]), R("div", Js, [
					R("h3", Ys, [J(q(r.title) + " ", 1), r.plus ? (Z(), n("span", Xs, "WerkPlus")) : N("", !0)]),
					R("p", Zs, q(r.text), 1),
					r.where ? (Z(), n("p", Qs, [
						J(q(t(v)("rechnungswerk", "Zu finden unter")) + " ", 1),
						R("b", null, q(r.where), 1),
						r.adminOnly ? (Z(), n("span", $s, q(" " + t(v)("rechnungswerk", "(nur für Administratoren)")), 1)) : N("", !0)
					])) : N("", !0),
					r.plus ? (Z(), n("a", {
						key: 1,
						class: "whatsnew__link",
						href: t(i).features,
						target: "_blank",
						rel: "noreferrer noopener"
					}, q(t(v)("rechnungswerk", "Mehr zu WerkPlus")), 9, ec)) : N("", !0)
				])]))), 128))]))), 128)),
				R("div", tc, [W(t(X), {
					variant: "primary",
					onClick: f
				}, {
					default: _(() => [J(q(c.value ? t(v)("rechnungswerk", "Schließen") : t(v)("rechnungswerk", "Alles klar")), 1)]),
					_: 1
				})])
			])]),
			_: 1
		})) : N("", !0);
	}
}), [["__scopeId", "data-v-20e2cd4c"]]), ic = () => Ps("/permission-info"), ac = () => Ps("/permissions"), oc = (e) => Ls("/permissions", e), sc = (e) => Ps(`/principals/search?query=${encodeURIComponent(e)}`), cc = yn("permissions", () => {
	let e = b(null), t = b(!1);
	async function n() {
		try {
			e.value = await ic();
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
}), lc = /*#__PURE__*/ Q(/* @__PURE__ */ K({
	__name: "App",
	setup(e) {
		let r = cc(), i = z(() => r.info?.hasAccess ?? !1), a = z(() => r.info?.isAdmin ?? !1), o = b(null);
		function s(e) {
			e?.preventDefault(), o.value?.openArchive();
		}
		return Xe(() => {
			r.fetch();
		}), (e, c) => {
			let l = F("router-view");
			return Z(), B(t(Ti), { appName: "rechnungswerk" }, {
				default: _(() => [t(r).loaded ? i.value ? (Z(), n(G, { key: 2 }, [
					W(t(Pi), null, {
						footer: _(() => [
							W(t(Sa), {
								name: t(v)("rechnungswerk", "Protokoll"),
								to: { name: "audit" }
							}, {
								icon: _(() => [W(Uo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							W(t(Sa), {
								name: t(v)("rechnungswerk", "Neuerungen"),
								onClick: s
							}, {
								icon: _(() => [W(yo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							W(t(Sa), {
								name: t(v)("rechnungswerk", "Einstellungen"),
								to: { name: "my-contact" }
							}, {
								icon: _(() => [W(jo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							a.value ? (Z(), B(t(Sa), {
								key: 0,
								name: t(v)("rechnungswerk", "Verwaltung"),
								to: { name: "settings" }
							}, {
								icon: _(() => [W(Lo, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : N("", !0)
						]),
						default: _(() => [
							W(t(Sa), {
								name: t(v)("rechnungswerk", "Rechnungen"),
								to: { name: "invoices" }
							}, {
								icon: _(() => [W(Ha, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							W(t(Sa), {
								name: t(v)("rechnungswerk", "Angebote"),
								to: { name: "quotes" }
							}, {
								icon: _(() => [W(Ja, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							W(t(Sa), {
								name: t(v)("rechnungswerk", "Kunden"),
								to: { name: "customers" }
							}, {
								icon: _(() => [W(eo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							W(t(Sa), {
								name: t(v)("rechnungswerk", "Produkte"),
								to: { name: "products" }
							}, {
								icon: _(() => [W(oo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							W(t(Sa), {
								name: t(v)("rechnungswerk", "Textbausteine"),
								to: { name: "text-snippets" }
							}, {
								icon: _(() => [W(po, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							W(t(Sa), {
								name: t(v)("rechnungswerk", "Auswertung"),
								to: { name: "reports" }
							}, {
								icon: _(() => [W(To, { size: 20 })]),
								_: 1
							}, 8, ["name"])
						]),
						_: 1
					}),
					W(t(Ia), null, {
						default: _(() => [W(l)]),
						_: 1
					}),
					W(rc, {
						ref_key: "whatsNew",
						ref: o
					}, null, 512)
				], 64)) : (Z(), B(t(Ia), { key: 1 }, {
					default: _(() => [W(t(Le), {
						name: t(v)("rechnungswerk", "Kein Zugriff"),
						description: t(v)("rechnungswerk", "Du bist für RechnungsWerk nicht freigeschaltet. Wende dich an einen Administrator.")
					}, {
						icon: _(() => [W(Yo, { size: 20 })]),
						_: 1
					}, 8, ["name", "description"])]),
					_: 1
				})) : (Z(), B(t(Ia), { key: 0 }, {
					default: _(() => [W(t(ve), {
						class: "rw-app-loading",
						size: 44
					})]),
					_: 1
				}))]),
				_: 1
			});
		};
	}
}), [["__scopeId", "data-v-64349ca9"]]), uc = ["role"], dc = { class: "notecard__content" }, fc = {
	key: 0,
	class: "notecard__heading"
}, pc = { class: "notecard__text" }, mc = {
	key: 0,
	class: "notecard__actions"
}, $ = /* @__PURE__ */ We(/* @__PURE__ */ K({
	__name: "NcNoteCard",
	props: {
		heading: { default: void 0 },
		showAlert: { type: Boolean },
		text: { default: void 0 },
		type: { default: "warning" }
	},
	setup(e) {
		let i = e, o = r(), s = z(() => i.showAlert || i.type === "error"), c = z(() => {
			switch (i.type) {
				case "error": return a;
				case "success": return Ee;
				case "info": return T;
				case "neutral": return Ae;
				default: return Rt;
			}
		});
		return (r, i) => (Z(), n("div", {
			class: H(["notecard", {
				[`notecard--${e.type}`]: e.type,
				"notecard--legacy": t(Je),
				"notecard--with-actions": o.actions
			}]),
			role: s.value ? "alert" : "note"
		}, [
			Pt(r.$slots, "icon", {}, () => [W(t(lt), {
				path: c.value,
				class: H(["notecard__icon", { "notecard__icon--heading": e.heading }]),
				inline: ""
			}, null, 8, ["path", "class"])], !0),
			R("div", dc, [e.heading ? (Z(), n("p", fc, q(e.heading), 1)) : N("", !0), Pt(r.$slots, "default", {}, () => [R("p", pc, q(e.text), 1)], !0)]),
			o.actions ? (Z(), n("div", mc, [Pt(r.$slots, "actions", {}, void 0, !0)])) : N("", !0)
		], 10, uc));
	}
}), [["__scopeId", "data-v-c0e644a0"]]), hc = {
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
}, gc = ["aria-hidden", "aria-label"], _c = [
	"fill",
	"width",
	"height"
], vc = { key: 0 };
function yc(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon information-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", vc, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z" }, null, -1)], 8, _c))], 16, gc);
}
var bc = /*#__PURE__*/ Q(hc, [["render", yc]]), xc = { class: "info-icon-wrapper" }, Sc = {
	class: "info-popup",
	tabindex: "0"
}, Cc = /*#__PURE__*/ Q(/* @__PURE__ */ K({
	__name: "InfoIcon",
	setup(e) {
		return (e, r) => (Z(), n("span", xc, [W(t(d), {
			popupRole: "tooltip",
			noFocusTrap: ""
		}, {
			trigger: _(() => [W(bc, {
				class: "info-icon",
				size: 14,
				tabindex: "0"
			})]),
			default: _(() => [R("div", Sc, [Pt(e.$slots, "default", {}, void 0, !0)])]),
			_: 3
		})]));
	}
}), [["__scopeId", "data-v-6c57a620"]]), wc = {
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
}, Tc = ["aria-hidden", "aria-label"], Ec = [
	"fill",
	"width",
	"height"
], Dc = { key: 0 };
function Oc(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon plus-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Dc, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" }, null, -1)], 8, Ec))], 16, Tc);
}
var kc = /*#__PURE__*/ Q(wc, [["render", Oc]]), Ac = {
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
}, jc = ["aria-hidden", "aria-label"], Mc = [
	"fill",
	"width",
	"height"
], Nc = { key: 0 };
function Pc(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon download-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Nc, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z" }, null, -1)], 8, Mc))], 16, jc);
}
var Fc = /*#__PURE__*/ Q(Ac, [["render", Pc]]), Ic = {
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
}, Lc = ["aria-hidden", "aria-label"], Rc = [
	"fill",
	"width",
	"height"
], zc = { key: 0 };
function Bc(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon content-copy-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", zc, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z" }, null, -1)], 8, Rc))], 16, Lc);
}
var Vc = /*#__PURE__*/ Q(Ic, [["render", Bc]]), Hc = {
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
}, Uc = ["aria-hidden", "aria-label"], Wc = [
	"fill",
	"width",
	"height"
], Gc = { key: 0 };
function Kc(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon pencil-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Gc, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z" }, null, -1)], 8, Wc))], 16, Uc);
}
var qc = /*#__PURE__*/ Q(Hc, [["render", Kc]]), Jc = {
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
}, Yc = ["aria-hidden", "aria-label"], Xc = [
	"fill",
	"width",
	"height"
], Zc = { key: 0 };
function Qc(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon close-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Zc, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z" }, null, -1)], 8, Xc))], 16, Yc);
}
var $c = /*#__PURE__*/ Q(Jc, [["render", Qc]]), el = {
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
}, tl = ["aria-hidden", "aria-label"], nl = [
	"fill",
	"width",
	"height"
], rl = { key: 0 };
function il(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon check-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", rl, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" }, null, -1)], 8, nl))], 16, tl);
}
var al = /*#__PURE__*/ Q(el, [["render", il]]), ol = {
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
}, sl = ["aria-hidden", "aria-label"], cl = [
	"fill",
	"width",
	"height"
], ll = { key: 0 };
function ul(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon clock-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", ll, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z" }, null, -1)], 8, cl))], 16, sl);
}
var dl = /*#__PURE__*/ Q(ol, [["render", ul]]), fl = {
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
}, pl = ["aria-hidden", "aria-label"], ml = [
	"fill",
	"width",
	"height"
], hl = { key: 0 };
function gl(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon help-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", hl, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z" }, null, -1)], 8, ml))], 16, pl);
}
var _l = /*#__PURE__*/ Q(fl, [["render", gl]]), vl = {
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
}, yl = ["aria-hidden", "aria-label"], bl = [
	"fill",
	"width",
	"height"
], xl = { key: 0 };
function Sl(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon checkbox-blank-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", xl, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,5V19H5V5H19Z" }, null, -1)], 8, bl))], 16, yl);
}
var Cl = /*#__PURE__*/ Q(vl, [["render", Sl]]), wl = {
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
}, Tl = ["aria-hidden", "aria-label"], El = [
	"fill",
	"width",
	"height"
], Dl = { key: 0 };
function Ol(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon checkbox-marked-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Dl, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M10,17L5,12L6.41,10.58L10,14.17L17.59,6.58L19,8M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, El))], 16, Tl);
}
var kl = /*#__PURE__*/ Q(wl, [["render", Ol]]), Al = {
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
}, jl = ["aria-hidden", "aria-label"], Ml = [
	"fill",
	"width",
	"height"
], Nl = { key: 0 };
function Pl(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon check-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Nl, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" }, null, -1)], 8, Ml))], 16, jl);
}
var Fl = /*#__PURE__*/ Q(Al, [["render", Pl]]), Il = {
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
}, Ll = ["aria-hidden", "aria-label"], Rl = [
	"fill",
	"width",
	"height"
], zl = { key: 0 };
function Bl(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon close-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", zl, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" }, null, -1)], 8, Rl))], 16, Ll);
}
var Vl = /*#__PURE__*/ Q(Il, [["render", Bl]]), Hl = () => Ps("/invoices"), Ul = (e) => Ps(`/invoices/${e}`), Wl = (e) => Fs("/invoices", { data: e }), Gl = (e, t) => Is(`/invoices/${e}`, { data: t }), Kl = (e) => Rs(`/invoices/${e}`), ql = (e) => Fs(`/invoices/${e}/commit`, {}), Jl = (e) => Fs(`/invoices/${e}/cancel`, {}), Yl = (e) => Fs(`/invoices/${e}/duplicate`, {}), Xl = (e, t) => Fs(`/invoices/${e}/pay`, t ? { date: t } : {}), Zl = (e) => Fs(`/invoices/${e}/unpay`, {}), Ql = (e) => Ms(`/invoices/${e}/pdf`), $l = (e) => Ms(`/invoices/${e}/preview`) + "?t=" + Date.now(), eu = (e) => {
	let t = document.createElement("a");
	t.href = Ql(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, tu = (e, t) => Fs(`/invoices/${e}/send`, t), nu = yn("invoice", () => {
	let e = b([]), t = b(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await Hl();
		} finally {
			t.value = !1;
		}
	}
	let r = (e) => Ul(e);
	async function i(e) {
		let t = await Wl(e);
		return await n(), t;
	}
	async function a(e, t) {
		let r = await Gl(e, t);
		return await n(), r;
	}
	async function o(t) {
		await Kl(t), e.value = e.value.filter((e) => e.id !== t);
	}
	async function s(e) {
		let t = await ql(e);
		return await n(), t;
	}
	async function c(e) {
		let t = await Jl(e);
		return await n(), t;
	}
	async function l(e) {
		let t = await Yl(e);
		return await n(), t;
	}
	async function u(e, t) {
		let r = await Xl(e, t);
		return await n(), r;
	}
	async function d(e) {
		let t = await Zl(e);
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
}), ru = (e) => Fs("/smtp/test", e), iu = () => Ps("/settings"), au = (e) => Ls("/settings", { data: e }), ou = (e) => Ls("/settings/logo", { path: e }), su = () => Rs("/settings/logo"), cu = (e) => `${Ms("/settings/logo")}?v=${e}`, lu = (e) => Ls("/settings/archive-folder", { path: e }), uu = () => Rs("/settings/archive-folder"), du = yn("settings", () => {
	let e = b(null), t = b(!1), n = b(!1);
	async function r() {
		t.value = !0;
		try {
			e.value = await iu();
		} finally {
			t.value = !1;
		}
	}
	async function i(t) {
		n.value = !0;
		try {
			return e.value = await au(t), e.value;
		} finally {
			n.value = !1;
		}
	}
	return {
		settings: e,
		loading: t,
		saving: n,
		fetch: r,
		save: i
	};
}), fu = [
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
], pu = {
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
}, mu = [
	1900,
	700,
	0
], hu = "Gem. § 19 UStG enthält der Rechnungsbetrag keine Umsatzsteuer.", gu = {
	invoice: "Rechnung",
	quote: "Angebot"
}, _u = {
	opening: "Anrede & Einleitung",
	closing: "Schlusstext"
}, vu = {
	draft: "Entwurf",
	committed: "Festgeschrieben",
	cancelled: "Storniert"
}, yu = {
	invoice: "Rechnung",
	cancellation: "Storno",
	quote: "Angebot"
}, bu = {
	draft: "Entwurf",
	open: "Offen",
	expired: "Abgelaufen",
	accepted: "Angenommen",
	rejected: "Abgelehnt",
	converted: "Übernommen",
	superseded: "Revidiert"
};
function xu(e) {
	return e.includes(".") ? /^\d{1,3}(\.\d{3})+$/.test(e) : /^\d*$/.test(e);
}
function Su(e, t, n) {
	if (e == null) return null;
	let r = String(e).replace(/[\s  ]+/g, "");
	if (r === "") return null;
	let i = !1;
	if (r.startsWith("-") ? (i = !0, r = r.slice(1)) : r.startsWith("+") && (r = r.slice(1)), r === "" || !/^[0-9.,]+$/.test(r)) return null;
	let a = r.indexOf(","), o, s;
	if (a >= 0) {
		if (r.includes(",", a + 1) || (o = r.slice(0, a), s = r.slice(a + 1), s.includes("."))) return null;
	} else o = r, s = "";
	if (!xu(o) || (o = o.split(".").join(""), o === "" && s === "") || (o === "" && (o = "0"), !/^\d+$/.test(o)) || s !== "" && !/^\d+$/.test(s) || s.length > t || (o = o.replace(/^0+/, ""), o === "" && (o = "0"), o.length > n)) return null;
	s = s.replace(/0+$/, "");
	let c = o + (s === "" ? "" : "." + s);
	return i && c !== "0" ? "-" + c : c;
}
function Cu(e) {
	return e == null || String(e).trim() === "" ? "1" : Su(e, 3, 9);
}
function wu(e) {
	return e == null || String(e).trim() === "" ? "0" : Su(e, 4, 9);
}
function Tu(e) {
	if (e === null) return "";
	let [t, n] = e.split("."), r = t.startsWith("-") ? "-" : "";
	return r + (r ? t.slice(1) : t).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (n ? "," + n : "");
}
function Eu(e) {
	if (e == null) return "";
	let t = String(e).trim();
	if (t === "") return "";
	if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(t)) return t;
	let n = t.startsWith("-");
	(n || t.startsWith("+")) && (t = t.slice(1));
	let [r, i = ""] = t.split("."), a = r.replace(/^0+/, "") || "0", o = i.replace(/0+$/, "");
	return Tu((n && (a !== "0" || o !== "") ? "-" : "") + a + (o === "" ? "" : "." + o));
}
// src/utils/money.ts
function Du(e) {
	return e == null ? "" : Tu((e / 1e4).toFixed(4).replace(/(\.\d\d)(\d*?)0+$/, "$1$2"));
}
function Ou(e) {
	let t = wu(e);
	return t === null ? 0 : Math.round(Number.parseFloat(t) * 1e4);
}
function ku(e) {
	let t = (e ?? 0) / 1e4;
	return new Intl.NumberFormat(void 0, {
		style: "currency",
		currency: "EUR",
		minimumFractionDigits: 2,
		maximumFractionDigits: 4
	}).format(t);
}
function Au(e) {
	let t = (e ?? 0) / 100;
	return new Intl.NumberFormat(void 0, {
		style: "currency",
		currency: "EUR"
	}).format(t);
}
function ju(e) {
	return `${e / 100} %`;
}
// src/views/InvoicesView.vue?vue&type=script&setup=true&lang.ts
var Mu = { class: "rw-view" }, Nu = { class: "rw-view__head" }, Pu = { key: 2 }, Fu = { class: "rw-filterbar" }, Iu = ["onClick"], Lu = { class: "rw-chip__n" }, Ru = {
	key: 0,
	class: "rw-chip rw-chip--sum"
}, zu = { class: "rw-table-wrap" }, Bu = { class: "rw-table" }, Vu = { class: "rw-th-info" }, Hu = { class: "rw-info-popup" }, Uu = { class: "rw-info-popup__hint" }, Wu = { class: "rw-info-popup__group" }, Gu = { class: "rw-legend__label" }, Ku = { class: "rw-legend__item" }, qu = { class: "rw-legend__item" }, Ju = { class: "rw-legend__item" }, Yu = {
	key: 0,
	class: "rw-info-popup__group"
}, Xu = { class: "rw-legend__label" }, Zu = { class: "rw-legend__item" }, Qu = { class: "rw-legend__item" }, $u = { class: "rw-legend__item" }, ed = { class: "num" }, td = { class: "rw-col-paid" }, nd = ["onClick"], rd = { class: "rw-status-cell" }, id = { class: "rw-nowrap" }, ad = {
	key: 0,
	class: "rw-pill"
}, od = { class: "num" }, sd = ["aria-label", "onKeyup"], cd = ["title", "onClick"], ld = { class: "rw-col-paid" }, ud = [
	"aria-label",
	"title",
	"onClick"
], dd = { class: "rw-col-actions" }, fd = { class: "rw-actions" }, pd = 864e5, md = /* @__PURE__ */ K({
	__name: "InvoicesView",
	setup(e) {
		let r = Vr(), i = nu(), a = du(), o = b(""), s = z(() => !!a.settings?.imapHost), c = z(() => i.invoices.some((e) => !!e.datevStatus)), u = z(() => s.value || c.value), d = [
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
		], f = b("all"), p = (e) => e.paymentStatus === "unpaid" || e.paymentStatus === "overdue", m = z(() => {
			let e = {
				all: i.invoices.length,
				open: 0,
				overdue: 0,
				paid: 0
			};
			for (let t of i.invoices) p(t) && e.open++, t.paymentStatus === "overdue" && e.overdue++, t.paymentStatus === "paid" && e.paid++;
			return e;
		}), h = z(() => i.invoices.reduce((e, t) => e + (p(t) ? t.totalCents : 0), 0)), g = z(() => {
			switch (f.value) {
				case "open": return i.invoices.filter(p);
				case "overdue": return i.invoices.filter((e) => e.paymentStatus === "overdue");
				case "paid": return i.invoices.filter((e) => e.paymentStatus === "paid");
				default: return i.invoices;
			}
		});
		function y(e) {
			return e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e);
		}
		function S(e) {
			let t = y(e);
			t.setHours(0, 0, 0, 0);
			let n = /* @__PURE__ */ new Date();
			return n.setHours(0, 0, 0, 0), Math.round((t.getTime() - n.getTime()) / pd);
		}
		function C(e) {
			return e ? y(e).toLocaleDateString(void 0, {
				day: "numeric",
				month: "numeric"
			}) : "";
		}
		let ee = (e) => e.paymentStatus === "overdue" ? "rw-amt-overdue" : e.paymentStatus === "paid" ? "rw-amt-paid" : "";
		function te(e) {
			if (e.paymentStatus === "paid") return e.paidAt ? v("rechnungswerk", "bezahlt am {date}", { date: C(e.paidAt) }) : v("rechnungswerk", "bezahlt");
			if (!e.dueDate) return "";
			let t = S(e.dueDate);
			if (e.paymentStatus === "overdue") {
				let e = -t;
				return e === 1 ? v("rechnungswerk", "1 Tag überfällig") : v("rechnungswerk", "{days} Tage überfällig", { days: String(e) });
			}
			return e.paymentStatus === "unpaid" ? t <= 0 ? v("rechnungswerk", "fällig heute") : t === 1 ? v("rechnungswerk", "fällig morgen ({date})", { date: C(e.dueDate) }) : v("rechnungswerk", "fällig in {days} Tagen ({date})", {
				days: String(t),
				date: C(e.dueDate)
			}) : "";
		}
		let T = (e) => e.paymentStatus === "paid" ? v("rechnungswerk", "Als unbezahlt markieren") : v("rechnungswerk", "Als bezahlt markieren");
		function ne(e) {
			return e.paymentStatus === "paid" ? e.paidAt ? v("rechnungswerk", "Bezahlt am {date} – klicken, um die Zahlung zurückzunehmen", { date: C(e.paidAt) }) : v("rechnungswerk", "Bezahlt – klicken, um die Zahlung zurückzunehmen") : v("rechnungswerk", "Als bezahlt markieren");
		}
		async function re(e) {
			o.value = "";
			try {
				e.paymentStatus === "paid" ? await i.markUnpaid(e.id) : await i.markPaid(e.id);
			} catch (e) {
				o.value = e.message ?? v("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden");
			}
		}
		let ie = b(null), E = b("");
		function O(e) {
			let t = e ? y(e) : /* @__PURE__ */ new Date(), n = String(t.getMonth() + 1).padStart(2, "0"), r = String(t.getDate()).padStart(2, "0");
			return `${t.getFullYear()}-${n}-${r}`;
		}
		function ae(e) {
			o.value = "", E.value = O(e.paidAt), ie.value = e.id;
		}
		function oe() {
			ie.value = null;
		}
		async function se(e) {
			if (!E.value) oe();
			else {
				o.value = "";
				try {
					await i.markPaid(e.id, E.value), ie.value = null;
				} catch (e) {
					o.value = e.message ?? v("rechnungswerk", "Zahldatum konnte nicht geändert werden");
				}
			}
		}
		let ce = {
			draft: qc,
			committed: Yo,
			cancelled: $c
		}, k = {
			pending: dl,
			confirmed: al,
			unknown: _l,
			failed: $c
		}, A = (e) => ce[e] ?? Ha, le = (e) => e ? k[e] ?? null : null, ue = {
			pending: v("rechnungswerk", "An DATEV gesendet – Bestätigung ausstehend"),
			confirmed: v("rechnungswerk", "Von DATEV bestätigt (Beleg angenommen)"),
			unknown: v("rechnungswerk", "DATEV-Antwort prüfen"),
			failed: v("rechnungswerk", "Von DATEV abgelehnt")
		}, de = (e) => ue[e] ?? "", fe = (e) => v("rechnungswerk", vu[e] ?? e), j = (e) => v("rechnungswerk", yu[e] ?? e), M = (e) => e.relatedNumber ? v("rechnungswerk", "{type} zu Rechnung {number}", {
			type: j(e.invoiceType),
			number: e.relatedNumber
		}) : j(e.invoiceType);
		function pe(e) {
			return e ? new Date(e).toLocaleDateString() : "—";
		}
		Xe(() => {
			i.fetchAll().catch((e) => {
				o.value = e.message ?? v("rechnungswerk", "Laden fehlgeschlagen");
			}), a.fetch().catch(() => {});
		});
		function me() {
			r.push({ name: "invoice-new" });
		}
		function P(e) {
			r.push({
				name: "invoice-detail",
				params: { id: String(e) }
			});
		}
		function he(e) {
			eu(e);
		}
		async function ge(e) {
			o.value = "";
			try {
				let t = await i.duplicate(e);
				r.push({
					name: "invoice-detail",
					params: { id: String(t.id) }
				});
			} catch (e) {
				o.value = e.message ?? v("rechnungswerk", "Duplizieren fehlgeschlagen");
			}
		}
		return (e, r) => {
			let a = l("tooltip");
			return Z(), n("div", Mu, [
				R("div", Nu, [R("h2", null, q(t(v)("rechnungswerk", "Rechnungen")), 1), W(t(X), {
					variant: "primary",
					onClick: me
				}, {
					icon: _(() => [W(kc, { size: 20 })]),
					default: _(() => [J(" " + q(t(v)("rechnungswerk", "Neue Rechnung")), 1)]),
					_: 1
				})]),
				o.value ? (Z(), B(t($), {
					key: 0,
					type: "error",
					text: o.value
				}, null, 8, ["text"])) : N("", !0),
				!t(i).loading && t(i).invoices.length === 0 ? (Z(), B(t(Le), {
					key: 1,
					name: t(v)("rechnungswerk", "Noch keine Rechnungen"),
					description: t(v)("rechnungswerk", "Lege deine erste Rechnung an.")
				}, {
					icon: _(() => [W(Ha, { size: 20 })]),
					_: 1
				}, 8, ["name", "description"])) : t(i).invoices.length > 0 ? (Z(), n("div", Pu, [R("div", Fu, [(Z(), n(G, null, V(d, (e) => R("button", {
					key: e.key,
					class: H(["rw-chip", {
						"rw-chip--active": f.value === e.key,
						"rw-chip--overdue": e.key === "overdue"
					}]),
					onClick: (t) => f.value = e.key
				}, [J(q(t(v)("rechnungswerk", e.label)) + " ", 1), R("span", Lu, q(m.value[e.key]), 1)], 10, Iu)), 64)), h.value > 0 ? (Z(), n("span", Ru, [J(q(t(v)("rechnungswerk", "Offen gesamt:")) + " ", 1), R("strong", null, q(t(Au)(h.value)), 1)])) : N("", !0)]), R("div", zu, [R("table", Bu, [R("thead", null, [R("tr", null, [
					R("th", null, [R("span", Vu, [J(q(t(v)("rechnungswerk", "Status")) + " ", 1), W(Cc, null, {
						default: _(() => [R("div", Hu, [
							R("p", Uu, q(t(v)("rechnungswerk", "Pro Zeile: links der Rechnungsstatus, rechts (falls vorhanden) der DATEV-Status.")), 1),
							R("div", Wu, [
								R("span", Gu, q(t(v)("rechnungswerk", "Rechnung")), 1),
								R("span", Ku, [W(Yo, {
									size: 16,
									class: "rw-sicon rw-sicon--committed"
								}), J(" " + q(t(v)("rechnungswerk", "Festgeschrieben")), 1)]),
								R("span", qu, [W(qc, {
									size: 16,
									class: "rw-sicon rw-sicon--draft"
								}), J(" " + q(t(v)("rechnungswerk", "Entwurf")), 1)]),
								R("span", Ju, [W($c, {
									size: 16,
									class: "rw-sicon rw-sicon--cancelled"
								}), J(" " + q(t(v)("rechnungswerk", "Storniert")), 1)])
							]),
							u.value ? (Z(), n("div", Yu, [
								R("span", Xu, q(t(v)("rechnungswerk", "DATEV-Übergabe")), 1),
								R("span", Zu, [W(al, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-confirmed"
								}), J(" " + q(t(v)("rechnungswerk", "bestätigt")), 1)]),
								R("span", Qu, [W(dl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-pending"
								}), J(" " + q(t(v)("rechnungswerk", "gesendet")), 1)]),
								R("span", $u, [W(_l, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-unknown"
								}), J(" " + q(t(v)("rechnungswerk", "Antwort prüfen")), 1)])
							])) : N("", !0)
						])]),
						_: 1
					})])]),
					R("th", null, q(t(v)("rechnungswerk", "Nummer")), 1),
					R("th", null, q(t(v)("rechnungswerk", "Empfänger")), 1),
					R("th", null, q(t(v)("rechnungswerk", "Datum")), 1),
					R("th", ed, q(t(v)("rechnungswerk", "Brutto")), 1),
					R("th", td, q(t(v)("rechnungswerk", "Bezahlt")), 1),
					r[2] ||= R("th", { class: "rw-col-actions" }, null, -1)
				])]), R("tbody", null, [(Z(!0), n(G, null, V(g.value, (e) => (Z(), n("tr", {
					key: e.id,
					class: H(["rw-row-clickable", { "rw-row--overdue": e.paymentStatus === "overdue" }]),
					onClick: (t) => P(e.id)
				}, [
					R("td", null, [R("span", rd, [(Z(), B(jt(A(e.status)), {
						size: 20,
						class: H(["rw-sicon", `rw-sicon--${e.status}`]),
						title: fe(e.status)
					}, null, 8, ["class", "title"])), u.value && e.datevStatus && le(e.datevStatus) ? (Z(), B(jt(le(e.datevStatus)), {
						key: 0,
						size: 18,
						class: H(["rw-sicon", `rw-sicon--datev-${e.datevStatus}`]),
						title: de(e.datevStatus)
					}, null, 8, ["class", "title"])) : N("", !0)])]),
					R("td", id, [J(q(e.number ?? t(v)("rechnungswerk", "(Entwurf)")) + " ", 1), e.invoiceType === "invoice" ? N("", !0) : w((Z(), n("span", ad, [J(q(j(e.invoiceType)), 1)])), [[a, M(e)]])]),
					R("td", null, q(e.recipientName ?? "—"), 1),
					R("td", null, q(pe(e.issueDate ?? e.createdAt)), 1),
					R("td", od, [R("span", { class: H(ee(e)) }, q(t(Au)(e.totalCents)), 3), ie.value === e.id ? (Z(), n("div", {
						key: 0,
						class: "rw-paid-edit",
						onClick: r[1] ||= D(() => {}, ["stop"])
					}, [
						w(R("input", {
							"onUpdate:modelValue": r[0] ||= (e) => E.value = e,
							type: "date",
							class: "rw-input rw-paid-input",
							"aria-label": t(v)("rechnungswerk", "Zahldatum"),
							onKeyup: [x((t) => se(e), ["enter"]), x(oe, ["esc"])]
						}, null, 40, sd), [[I, E.value]]),
						W(t(X), {
							variant: "primary",
							"aria-label": t(v)("rechnungswerk", "Zahldatum speichern"),
							title: t(v)("rechnungswerk", "Zahldatum speichern"),
							onClick: D((t) => se(e), ["stop"])
						}, {
							icon: _(() => [W(Fl, { size: 18 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						]),
						W(t(X), {
							variant: "tertiary",
							"aria-label": t(v)("rechnungswerk", "Abbrechen"),
							title: t(v)("rechnungswerk", "Abbrechen"),
							onClick: D(oe, ["stop"])
						}, {
							icon: _(() => [W(Vl, { size: 18 })]),
							_: 1
						}, 8, ["aria-label", "title"])
					])) : e.paymentStatus === "paid" ? (Z(), n("button", {
						key: 1,
						type: "button",
						class: "rw-subline rw-subline--editable",
						title: t(v)("rechnungswerk", "Zahldatum ändern"),
						onClick: D((t) => ae(e), ["stop"])
					}, q(te(e)), 9, cd)) : te(e) ? (Z(), n("div", {
						key: 2,
						class: H(["rw-subline", { "rw-subline--overdue": e.paymentStatus === "overdue" }])
					}, q(te(e)), 3)) : N("", !0)]),
					R("td", ld, [e.paymentStatus ? (Z(), n("button", {
						key: 0,
						class: H(["rw-paybox", e.paymentStatus === "paid" ? "rw-paybox--paid" : "rw-paybox--open"]),
						"aria-label": T(e),
						title: ne(e),
						onClick: D((t) => re(e), ["stop"])
					}, [(Z(), B(jt(e.paymentStatus === "paid" ? kl : Cl), { size: 22 }))], 10, ud)) : N("", !0)]),
					R("td", dd, [R("div", fd, [e.invoiceType === "cancellation" ? N("", !0) : (Z(), B(t(X), {
						key: 0,
						variant: "tertiary",
						"aria-label": t(v)("rechnungswerk", "Duplizieren"),
						title: t(v)("rechnungswerk", "Als Vorlage für neue Rechnung duplizieren"),
						onClick: D((t) => ge(e.id), ["stop"])
					}, {
						icon: _(() => [W(Vc, { size: 20 })]),
						_: 1
					}, 8, [
						"aria-label",
						"title",
						"onClick"
					])), e.status === "draft" ? N("", !0) : (Z(), B(t(X), {
						key: 1,
						variant: "tertiary",
						"aria-label": t(v)("rechnungswerk", "PDF herunterladen"),
						title: t(v)("rechnungswerk", "PDF herunterladen"),
						onClick: D((t) => he(e.id), ["stop"])
					}, {
						icon: _(() => [W(Fc, { size: 20 })]),
						_: 1
					}, 8, [
						"aria-label",
						"title",
						"onClick"
					]))])])
				], 10, nd))), 128))])])])])) : N("", !0)
			]);
		};
	}
}), hd = {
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
}, gd = ["aria-hidden", "aria-label"], _d = [
	"fill",
	"width",
	"height"
], vd = { key: 0 };
function yd(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon delete-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", vd, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" }, null, -1)], 8, _d))], 16, gd);
}
var bd = /*#__PURE__*/ Q(hd, [["render", yd]]), xd = {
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
}, Sd = ["aria-hidden", "aria-label"], Cd = [
	"fill",
	"width",
	"height"
], wd = { key: 0 };
function Td(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon send-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", wd, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M2,21L23,12L2,3V10L17,12L2,14V21Z" }, null, -1)], 8, Cd))], 16, Sd);
}
var Ed = /*#__PURE__*/ Q(xd, [["render", Td]]), Dd = {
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
}, Od = ["aria-hidden", "aria-label"], kd = [
	"fill",
	"width",
	"height"
], Ad = { key: 0 };
function jd(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon eye-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Ad, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z" }, null, -1)], 8, kd))], 16, Od);
}
var Md = /*#__PURE__*/ Q(Dd, [["render", jd]]), Nd = {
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
}, Pd = ["aria-hidden", "aria-label"], Fd = [
	"fill",
	"width",
	"height"
], Id = { key: 0 };
function Ld(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-move-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Id, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 20.41 4.12 20.8 4.34 21.12C4.41 21.23 4.5 21.33 4.59 21.41C4.95 21.78 5.45 22 6 22H13.53C13 21.42 12.61 20.75 12.35 20H6V4H13V9H18V12C18.7 12 19.37 12.12 20 12.34V8L14 2M18 23L23 18.5L20 15.8L18 14V17H14V20H18V23Z" }, null, -1)], 8, Fd))], 16, Pd);
}
var Rd = /*#__PURE__*/ Q(Nd, [["render", Ld]]), zd = {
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
}, Bd = ["aria-hidden", "aria-label"], Vd = [
	"fill",
	"width",
	"height"
], Hd = { key: 0 };
function Ud(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-edit-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Hd, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M10 20H6V4H13V9H18V12.1L20 10.1V8L14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H10V20M20.2 13C20.3 13 20.5 13.1 20.6 13.2L21.9 14.5C22.1 14.7 22.1 15.1 21.9 15.3L20.9 16.3L18.8 14.2L19.8 13.2C19.9 13.1 20 13 20.2 13M20.2 16.9L14.1 23H12V20.9L18.1 14.8L20.2 16.9Z" }, null, -1)], 8, Vd))], 16, Bd);
}
var Wd = /*#__PURE__*/ Q(zd, [["render", Ud]]), Gd = (e) => Ps(`/contacts/search?q=${encodeURIComponent(e)}`), Kd = () => Ps("/me"), qd = { class: "contact-picker" }, Jd = ["value", "placeholder"], Yd = {
	key: 0,
	class: "contact-picker__list"
}, Xd = ["onMousedown"], Zd = {
	key: 0,
	class: "muted"
}, Qd = /*#__PURE__*/ Q(/* @__PURE__ */ K({
	__name: "ContactPicker",
	props: { modelValue: {} },
	emits: ["update:modelValue", "select"],
	setup(e, { emit: r }) {
		let i = r, a = b([]), o = b(!1), s = null;
		function c(e) {
			i("update:modelValue", e), s && clearTimeout(s), e.trim().length < 2 ? (a.value = [], o.value = !1) : s = setTimeout(async () => {
				try {
					a.value = await Gd(e.trim()), o.value = a.value.length > 0;
				} catch {
					a.value = [], o.value = !1;
				}
			}, 300);
		}
		function l(e) {
			i("update:modelValue", e.name), i("select", e), o.value = !1, a.value = [];
		}
		function u() {
			setTimeout(() => {
				o.value = !1;
			}, 150);
		}
		return dt(() => {
			s && clearTimeout(s);
		}), (r, i) => (Z(), n("div", qd, [R("input", {
			value: e.modelValue,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: t(v)("rechnungswerk", "Name eingeben oder Kontakt wählen\xA0…"),
			onInput: i[0] ||= (e) => c(e.target.value),
			onFocus: i[1] ||= (e) => o.value = a.value.length > 0,
			onBlur: u
		}, null, 40, Jd), o.value && a.value.length > 0 ? (Z(), n("ul", Yd, [(Z(!0), n(G, null, V(a.value, (e, t) => (Z(), n("li", {
			key: t,
			class: "contact-picker__item",
			onMousedown: D((t) => l(e), ["prevent"])
		}, [R("strong", null, q(e.name), 1), e.email ? (Z(), n("span", Zd, q(e.email), 1)) : N("", !0)], 40, Xd))), 128))])) : N("", !0)]));
	}
}), [["__scopeId", "data-v-23f7f625"]]), $d = null, ef = () => ($d === null && ($d = Ps("/countries").catch((e) => {
	throw $d = null, e;
})), $d), tf = ["disabled", "title"], nf = ["value"], rf = ["value"], af = /* @__PURE__ */ K({
	__name: "CountrySelect",
	props: /*@__PURE__*/ ct({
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
		let t = at(e, "modelValue"), r = b([]), i = z(() => {
			let e = r.value.find((e) => e.code === t.value);
			return e ? `${e.label} (${e.code})` : t.value ?? "";
		}), a = z(() => {
			let e = t.value ?? "";
			return e === "" || r.value.length === 0 ? e : r.value.some((t) => t.code === e) ? "" : e;
		});
		return Xe(async () => {
			try {
				r.value = await ef();
			} catch {
				r.value = [];
			}
		}), (o, s) => w((Z(), n("select", {
			"onUpdate:modelValue": s[0] ||= (e) => t.value = e,
			class: H(e.selectClass),
			disabled: e.disabled,
			title: i.value
		}, [a.value === "" ? N("", !0) : (Z(), n("option", {
			key: 0,
			value: a.value
		}, q(a.value), 9, nf)), (Z(!0), n(G, null, V(r.value, (e) => (Z(), n("option", {
			key: e.code,
			value: e.code
		}, q(e.label) + " (" + q(e.code) + ")", 9, rf))), 128))], 10, tf)), [[ee, t.value]]);
	}
}), of = () => Ps("/customers"), sf = (e) => Fs("/customers", { data: e }), cf = (e, t) => Is(`/customers/${e}`, { data: t }), lf = (e) => Rs(`/customers/${e}`), uf = yn("customer", () => {
	let e = b([]), t = b(!1);
	function n() {
		e.value.sort((e, t) => e.name.localeCompare(t.name));
	}
	async function r() {
		t.value = !0;
		try {
			e.value = await of();
		} finally {
			t.value = !1;
		}
	}
	async function i(t) {
		let r = await sf(t);
		return e.value.push(r), n(), r;
	}
	async function a(t, r) {
		let i = await cf(t, r), a = e.value.findIndex((e) => e.id === t);
		return a >= 0 && (e.value[a] = i), n(), i;
	}
	async function o(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await lf(t);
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
}), df = { class: "customer-picker" }, ff = ["value", "placeholder"], pf = {
	key: 0,
	class: "customer-picker__list"
}, mf = ["onMousedown"], hf = { class: "muted" }, gf = /*#__PURE__*/ Q(/* @__PURE__ */ K({
	__name: "CustomerPicker",
	emits: ["select"],
	setup(e, { emit: r }) {
		let i = r, a = uf(), o = b(""), s = b([]), c = b(!1);
		Xe(() => {
			a.customers.length === 0 && a.fetchAll().catch((e) => console.error("[rechnungswerk] customer picker:", e));
		});
		function l(e) {
			o.value = e;
			let t = e.trim().toLowerCase();
			t === "" ? (s.value = [], c.value = !1) : (s.value = a.customers.filter((e) => `${e.name} ${e.customerNumber} ${e.city ?? ""} ${e.vatId ?? ""}`.toLowerCase().includes(t)).slice(0, 20), c.value = s.value.length > 0);
		}
		function u(e) {
			o.value = "", s.value = [], c.value = !1, i("select", e);
		}
		function d() {
			setTimeout(() => {
				c.value = !1;
			}, 150);
		}
		return (e, r) => (Z(), n("div", df, [R("input", {
			value: o.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: t(v)("rechnungswerk", "Kunde suchen oder anlegen\xA0…"),
			onInput: r[0] ||= (e) => l(e.target.value),
			onFocus: r[1] ||= (e) => c.value = s.value.length > 0,
			onBlur: d
		}, null, 40, ff), c.value && s.value.length > 0 ? (Z(), n("ul", pf, [(Z(!0), n(G, null, V(s.value, (e) => (Z(), n("li", {
			key: e.id,
			class: "customer-picker__item",
			onMousedown: D((t) => u(e), ["prevent"])
		}, [R("strong", null, q(e.name), 1), R("span", hf, q([
			e.customerNumber,
			[e.postalCode, e.city].filter(Boolean).join(" "),
			e.vatId
		].filter(Boolean).join(" · ")), 1)], 40, mf))), 128))])) : N("", !0)]));
	}
}), [["__scopeId", "data-v-4ad9c538"]]), _f = { class: "product-picker" }, vf = ["value", "placeholder"], yf = {
	key: 0,
	class: "product-picker__panel"
}, bf = { class: "product-picker__head" }, xf = { class: "product-picker__list" }, Sf = ["onMousedown"], Cf = { class: "muted" }, wf = /*#__PURE__*/ Q(/* @__PURE__ */ K({
	__name: "ProductPicker",
	props: { products: {} },
	emits: ["select"],
	setup(e, { emit: r }) {
		let i = e, a = r, o = b(""), s = b([]), c = b(!1), l = null, u = z(() => o.value.trim() === "" ? v("rechnungswerk", "Alle Produkte ({gesamt})", { gesamt: i.products.length }) : v("rechnungswerk", "{treffer} Treffer", { treffer: s.value.length }));
		function d(e) {
			return [`${Du(e.defaultPriceE4)} €`, e.defaultUnitLabel || v("rechnungswerk", pu[e.defaultUnitCode])].filter(Boolean).join(" · ");
		}
		function f(e) {
			let t = e.trim().toLowerCase();
			return t === "" ? i.products : i.products.filter((e) => `${e.name} ${e.description ?? ""}`.toLowerCase().includes(t));
		}
		function p(e) {
			o.value = e, s.value = f(e), c.value = s.value.length > 0;
		}
		function m() {
			l !== null && (clearTimeout(l), l = null), s.value = f(o.value), c.value = s.value.length > 0;
		}
		function h(e) {
			o.value = "", s.value = [], c.value = !1, a("select", e);
		}
		function g() {
			l = window.setTimeout(() => {
				c.value = !1, l = null;
			}, 150);
		}
		return (e, r) => (Z(), n("div", _f, [R("input", {
			value: o.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: t(v)("rechnungswerk", "Produkt wählen oder suchen\xA0…"),
			onInput: r[0] ||= (e) => p(e.target.value),
			onFocus: m,
			onClick: m,
			onBlur: g
		}, null, 40, vf), c.value && s.value.length > 0 ? (Z(), n("div", yf, [R("div", bf, q(u.value), 1), R("ul", xf, [(Z(!0), n(G, null, V(s.value, (e) => (Z(), n("li", {
			key: e.id,
			class: "product-picker__item",
			onMousedown: D((t) => h(e), ["prevent"])
		}, [R("strong", null, q(e.name), 1), R("span", Cf, q(d(e)), 1)], 40, Sf))), 128))])])) : N("", !0)]));
	}
}), [["__scopeId", "data-v-6469714c"]]);
// src/types/editor.ts
function Tf(e = 1900) {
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
function Ef(e, t) {
	return {
		productId: e.id,
		name: e.name,
		description: e.description ?? "",
		quantity: "1",
		unitCode: e.defaultUnitCode,
		unitLabel: e.defaultUnitLabel ?? "",
		priceInput: Du(e.defaultPriceE4),
		taxRateBp: t ? 0 : e.defaultTaxRateBp
	};
}
function Df(e) {
	return {
		productId: e.productId,
		name: e.name,
		description: e.description ?? "",
		quantity: Eu(e.quantity),
		unitCode: e.unitCode,
		unitLabel: e.unitLabel ?? "",
		priceInput: Du(e.unitPriceE4),
		taxRateBp: e.taxRateBp
	};
}
// src/utils/invoiceCalc.ts
function Of(e, t) {
	let n = Cu(e);
	if (n === null) return 0;
	let r = Math.round(Number(n) * 1e3);
	return Math.round(r * t / 1e5);
}
function kf(e, t = !1) {
	let n = /* @__PURE__ */ new Map(), r = 0;
	for (let t of e) {
		let e = Number(t.taxRateBp), i = Number(t.lineTotalCents);
		r += i, n.set(e, (n.get(e) ?? 0) + i);
	}
	let i = [...n.entries()].sort((e, t) => e[0] - t[0]).map(([e, n]) => ({
		rateBp: e,
		netCents: n,
		taxCents: t ? 0 : Math.round(n * e / 1e4)
	})), a = i.reduce((e, t) => e + t.taxCents, 0);
	return {
		subtotalCents: r,
		taxBreakdown: i,
		totalCents: r + a
	};
}
// src/components/InvoiceItemsTable.vue?vue&type=script&setup=true&lang.ts
var Af = { class: "rw-table-wrap" }, jf = { class: "rw-table rw-table--positions" }, Mf = {
	key: 0,
	class: "rw-col-actions"
}, Nf = { class: "num" }, Pf = { class: "num" }, Ff = { class: "num" }, If = { class: "rw-sum" }, Lf = { key: 0 }, Rf = { class: "rw-pos-main" }, zf = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], Bf = { class: "num" }, Vf = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], Hf = ["onUpdate:modelValue", "disabled"], Uf = ["value"], Wf = { class: "num" }, Gf = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], Kf = { class: "num" }, qf = ["onUpdate:modelValue", "disabled"], Jf = ["value"], Yf = { class: "rw-sum" }, Xf = {
	key: 0,
	class: "num"
}, Zf = {
	key: 0,
	class: "rw-pos-desc"
}, Qf = ["colspan"], $f = { class: "rw-sub-row" }, ep = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder",
	"title"
], tp = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], np = { key: 0 }, rp = ["colspan"], ip = {
	key: 0,
	class: "rw-toolbar"
}, ap = /*#__PURE__*/ Q(/* @__PURE__ */ K({
	__name: "InvoiceItemsTable",
	props: /*@__PURE__*/ ct({
		products: {},
		readonly: { type: Boolean },
		smallBusiness: { type: Boolean },
		defaultTaxRateBp: {}
	}, {
		items: { required: !0 },
		itemsModifiers: {}
	}),
	emits: ["update:items"],
	setup(e) {
		let r = at(e, "items"), i = e, a = (e) => Of(e.quantity, Ou(e.priceInput));
		function o(e) {
			let t = Cu(e.quantity);
			t !== null && (e.quantity = Tu(t));
		}
		function s(e) {
			wu(e.priceInput) !== null && (e.priceInput = Du(Ou(e.priceInput)));
		}
		A(() => i.smallBusiness, (e) => {
			if (e) for (let e of r.value) e.taxRateBp = 0;
		}, { immediate: !0 });
		let c = Vr();
		function l() {
			c.push({ name: "products" });
		}
		function u(e) {
			return e.name.trim() === "" && e.description.trim() === "";
		}
		function d() {
			let e = r.value.length - 1;
			return e >= 0 && u(r.value[e]) ? e : -1;
		}
		function f() {
			d() === -1 && r.value.push(Tf(i.smallBusiness ? 0 : i.defaultTaxRateBp ?? 1900));
		}
		function p(e) {
			let t = Ef(e, i.smallBusiness ?? !1), n = d();
			n === -1 ? r.value.push(t) : r.value.splice(n, 1, t);
		}
		function m(e) {
			r.value.splice(e, 1);
		}
		return (i, c) => (Z(), n("div", null, [R("div", Af, [R("table", jf, [
			R("colgroup", null, [
				c[0] ||= R("col", null, null, -1),
				c[1] ||= R("col", { class: "rw-col-qty" }, null, -1),
				c[2] ||= R("col", { class: "rw-col-unit" }, null, -1),
				c[3] ||= R("col", { class: "rw-col-price" }, null, -1),
				c[4] ||= R("col", { class: "rw-col-tax" }, null, -1),
				c[5] ||= R("col", { class: "rw-col-sum" }, null, -1),
				e.readonly ? N("", !0) : (Z(), n("col", Mf))
			]),
			R("thead", null, [R("tr", null, [
				R("th", null, q(t(v)("rechnungswerk", "Bezeichnung")), 1),
				R("th", Nf, q(t(v)("rechnungswerk", "Menge")), 1),
				R("th", null, q(t(v)("rechnungswerk", "Einheit")), 1),
				R("th", Pf, q(t(v)("rechnungswerk", "Einzelpreis (€)")), 1),
				R("th", Ff, q(t(v)("rechnungswerk", "USt")), 1),
				R("th", If, q(t(v)("rechnungswerk", "Summe netto")), 1),
				e.readonly ? N("", !0) : (Z(), n("th", Lf))
			])]),
			R("tbody", null, [(Z(!0), n(G, null, V(r.value, (r, i) => (Z(), n(G, { key: i }, [R("tr", Rf, [
				R("td", null, [w(R("input", {
					"onUpdate:modelValue": (e) => r.name = e,
					class: "rw-input",
					type: "text",
					readonly: e.readonly,
					placeholder: t(v)("rechnungswerk", "Leistung")
				}, null, 8, zf), [[I, r.name]])]),
				R("td", Bf, [w(R("input", {
					"onUpdate:modelValue": (e) => r.quantity = e,
					class: "rw-input num",
					type: "text",
					inputmode: "decimal",
					readonly: e.readonly,
					onBlur: (e) => o(r)
				}, null, 40, Vf), [[I, r.quantity]])]),
				R("td", null, [w(R("select", {
					"onUpdate:modelValue": (e) => r.unitCode = e,
					class: "rw-input",
					disabled: e.readonly
				}, [(Z(!0), n(G, null, V(t(fu), (e) => (Z(), n("option", {
					key: e,
					value: e
				}, q(t(v)("rechnungswerk", t(pu)[e])), 9, Uf))), 128))], 8, Hf), [[ee, r.unitCode]])]),
				R("td", Wf, [w(R("input", {
					"onUpdate:modelValue": (e) => r.priceInput = e,
					class: "rw-input num",
					type: "text",
					inputmode: "decimal",
					readonly: e.readonly,
					onBlur: (e) => s(r)
				}, null, 40, Gf), [[I, r.priceInput]])]),
				R("td", Kf, [w(R("select", {
					"onUpdate:modelValue": (e) => r.taxRateBp = e,
					class: "rw-input",
					disabled: e.readonly || e.smallBusiness
				}, [(Z(!0), n(G, null, V(t(mu), (e) => (Z(), n("option", {
					key: e,
					value: e
				}, q(t(ju)(e)), 9, Jf))), 128))], 8, qf), [[
					ee,
					r.taxRateBp,
					void 0,
					{ number: !0 }
				]])]),
				R("td", Yf, q(t(Au)(a(r))), 1),
				e.readonly ? N("", !0) : (Z(), n("td", Xf, [W(t(X), {
					variant: "tertiary",
					"aria-label": t(v)("rechnungswerk", "Position entfernen"),
					onClick: (e) => m(i)
				}, {
					icon: _(() => [W(bd, { size: 20 })]),
					_: 1
				}, 8, ["aria-label", "onClick"])]))
			]), !e.readonly || r.description || r.unitLabel ? (Z(), n("tr", Zf, [R("td", { colspan: e.readonly ? 6 : 7 }, [R("div", $f, [!e.readonly || r.unitLabel ? w((Z(), n("input", {
				key: 0,
				"onUpdate:modelValue": (e) => r.unitLabel = e,
				class: "rw-input rw-input--sub rw-unit-label",
				type: "text",
				maxlength: "64",
				readonly: e.readonly,
				placeholder: t(v)("rechnungswerk", "eigene Einheit"),
				title: t(v)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF; in der E-Rechnung wird die Einheit generisch (Stück) abgebildet.")
			}, null, 8, ep)), [[I, r.unitLabel]]) : N("", !0), !e.readonly || r.description ? w((Z(), n("input", {
				key: 1,
				"onUpdate:modelValue": (e) => r.description = e,
				class: "rw-input rw-input--sub rw-desc",
				type: "text",
				readonly: e.readonly,
				placeholder: t(v)("rechnungswerk", "Beschreibung (optional)")
			}, null, 8, tp)), [[I, r.description]]) : N("", !0)])], 8, Qf)])) : N("", !0)], 64))), 128)), r.value.length === 0 ? (Z(), n("tr", np, [R("td", {
				colspan: e.readonly ? 6 : 7,
				class: "rw-muted empty-row"
			}, q(t(v)("rechnungswerk", "Noch keine Positionen.")), 9, rp)])) : N("", !0)])
		])]), e.readonly ? N("", !0) : (Z(), n("div", ip, [W(t(X), { onClick: f }, {
			icon: _(() => [W(kc, { size: 20 })]),
			default: _(() => [J(" " + q(t(v)("rechnungswerk", "Position hinzufügen")), 1)]),
			_: 1
		}), e.products.length > 0 ? (Z(), B(wf, {
			key: 0,
			products: e.products,
			onSelect: p
		}, null, 8, ["products"])) : (Z(), B(t(X), {
			key: 1,
			variant: "tertiary",
			onClick: l
		}, {
			icon: _(() => [W(oo, { size: 20 })]),
			default: _(() => [J(" " + q(t(v)("rechnungswerk", "Noch keine Produkte angelegt")), 1)]),
			_: 1
		}))]))]));
	}
}), [["__scopeId", "data-v-76deaaa6"]]), op = { class: "confirm-dialog" }, sp = { class: "confirm-dialog__message" }, cp = /*#__PURE__*/ Q(/* @__PURE__ */ K({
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
	setup(e, { emit: n }) {
		let r = n;
		function i(e) {
			e || r("close");
		}
		return (n, r) => (Z(), B(t(Qe), {
			open: e.open,
			name: e.name,
			"onUpdate:open": i
		}, {
			actions: _(() => [W(t(X), {
				variant: "secondary",
				onClick: r[0] ||= (e) => n.$emit("close")
			}, {
				default: _(() => [J(q(e.cancelLabel || t(v)("rechnungswerk", "Abbrechen")), 1)]),
				_: 1
			}), W(t(X), {
				variant: e.destructive ? "error" : "primary",
				onClick: r[1] ||= (e) => n.$emit("confirm")
			}, {
				default: _(() => [J(q(e.confirmLabel || t(v)("rechnungswerk", "Bestätigen")), 1)]),
				_: 1
			}, 8, ["variant"])]),
			default: _(() => [R("div", op, [R("p", sp, q(e.message), 1), Pt(n.$slots, "default", {}, void 0, !0)])]),
			_: 3
		}, 8, ["open", "name"]));
	}
}), [["__scopeId", "data-v-aa305e87"]]), lp = {
	invoice: "Rechnung",
	quote: "Angebot",
	cancellation: "Stornorechnung"
}, up = {
	invoice: "Ihre Rechnung",
	quote: "Ihr Angebot",
	cancellation: "Ihre Stornorechnung"
};
function dp(e, t) {
	let n = (t ?? "").trim();
	return n === "" ? up[e] : `${lp[e]} ${n}`;
}
function fp(e) {
	return e ? "anbei erhalten Sie unser Angebot als PDF." : "anbei erhalten Sie Ihre Rechnung als E-Rechnung (ZUGFeRD-PDF).";
}
// src/components/SendInvoiceDialog.vue?vue&type=script&setup=true&lang.ts
var pp = { class: "send-modal" }, mp = { class: "send-modal__hint" }, hp = { class: "field" }, gp = { class: "field" }, _p = { class: "field" }, vp = { class: "actions" }, yp = /*#__PURE__*/ Q(/* @__PURE__ */ K({
	__name: "SendInvoiceDialog",
	props: {
		open: { type: Boolean },
		invoice: {},
		defaultBody: {},
		saving: { type: Boolean },
		kind: {}
	},
	emits: ["close", "send"],
	setup(e, { emit: n }) {
		let r = e, i = z(() => r.kind === "quote"), a = z(() => i.value ? v("rechnungswerk", "Angebot an Kunde senden") : v("rechnungswerk", "Rechnung an Kunde senden")), o = z(() => i.value ? v("rechnungswerk", "Das Angebot wird als PDF angehängt.") : v("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt.")), s = n, c = b(null), l = De({
			to: "",
			subject: "",
			body: ""
		}), u = z(() => /\S+@\S+\.\S+/.test(l.to.trim()) && l.subject.trim() !== "");
		A(() => r.open, (e) => {
			if (!e) return;
			let t = r.invoice;
			l.to = t?.recipientEmail ?? "", l.subject = dp(t?.invoiceType ?? (i.value ? "quote" : "invoice"), t?.number), l.body = r.defaultBody, Ue(() => c.value?.focus());
		}, { immediate: !0 });
		function d() {
			u.value && s("send", {
				to: l.to.trim(),
				subject: l.subject.trim(),
				body: l.body
			});
		}
		return (n, r) => e.open ? (Z(), B(t(Me), {
			key: 0,
			name: a.value,
			onKeydown: r[4] ||= x((e) => t(Hs)(e, () => n.$emit("close")), ["esc"]),
			onClose: r[5] ||= (e) => n.$emit("close")
		}, {
			default: _(() => [R("div", pp, [
				R("h2", null, q(a.value), 1),
				R("p", mp, q(o.value), 1),
				R("label", hp, [R("span", null, q(t(v)("rechnungswerk", "Empfänger-E-Mail")) + " *", 1), w(R("input", {
					ref_key: "toInput",
					ref: c,
					"onUpdate:modelValue": r[0] ||= (e) => l.to = e,
					class: "input",
					type: "email"
				}, null, 512), [[I, l.to]])]),
				R("label", gp, [R("span", null, q(t(v)("rechnungswerk", "Betreff")) + " *", 1), w(R("input", {
					"onUpdate:modelValue": r[1] ||= (e) => l.subject = e,
					class: "input",
					type: "text"
				}, null, 512), [[I, l.subject]])]),
				R("label", _p, [R("span", null, q(t(v)("rechnungswerk", "Nachricht")), 1), w(R("textarea", {
					"onUpdate:modelValue": r[2] ||= (e) => l.body = e,
					class: "input",
					rows: "6"
				}, null, 512), [[I, l.body]])]),
				R("div", vp, [W(t(X), { onClick: r[3] ||= (e) => n.$emit("close") }, {
					default: _(() => [J(q(t(v)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), W(t(X), {
					variant: "primary",
					disabled: e.saving || !u.value,
					onClick: d
				}, {
					icon: _(() => [W(Ed, { size: 20 })]),
					default: _(() => [J(" " + q(t(v)("rechnungswerk", "Senden")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : N("", !0);
	}
}), [["__scopeId", "data-v-564aca4d"]]), bp = (e) => Ps(`/audit/documents/${e}`), xp = (e, t, n) => Ps(`/audit?number=${encodeURIComponent(e)}&limit=${t}&offset=${n}`);
// src/utils/auditLabels.ts
function Sp(e) {
	switch (e) {
		case "create": return v("rechnungswerk", "Angelegt");
		case "update": return v("rechnungswerk", "Geändert");
		case "delete": return v("rechnungswerk", "Gelöscht");
		case "commit": return v("rechnungswerk", "Festgeschrieben");
		case "send": return v("rechnungswerk", "Versendet");
		case "pay": return v("rechnungswerk", "Als bezahlt markiert");
		case "unpay": return v("rechnungswerk", "Als unbezahlt markiert");
		case "cancel": return v("rechnungswerk", "Storniert");
		case "cancel_document": return v("rechnungswerk", "Als Storno angelegt");
		case "duplicate": return v("rechnungswerk", "Als Kopie angelegt");
		case "revise": return v("rechnungswerk", "Als Überarbeitung angelegt");
		case "accept": return v("rechnungswerk", "Als angenommen markiert");
		case "reject": return v("rechnungswerk", "Als abgelehnt markiert");
		case "convert": return v("rechnungswerk", "In Rechnung übernommen");
		case "convert_document": return v("rechnungswerk", "Aus Angebot angelegt");
		case "supersede": return v("rechnungswerk", "Durch Überarbeitung ersetzt");
		case "datev_send": return v("rechnungswerk", "An DATEV gesendet");
		case "datev_send_failed": return v("rechnungswerk", "DATEV-Versand fehlgeschlagen");
		case "datev_confirm": return v("rechnungswerk", "Von DATEV bestätigt");
		case "datev_unknown": return v("rechnungswerk", "DATEV-Antwort prüfen");
		default: return e;
	}
}
function Cp(e) {
	let t = e.userDisplayName ?? v("rechnungswerk", "System");
	if (e.apiKeyId === null) return t;
	let n = e.apiKeyName ?? `#${e.apiKeyId}`;
	return v("rechnungswerk", "{person} über API-Schlüssel „{key}“", {
		person: t,
		key: n
	}, void 0, { escape: !1 });
}
function wp(e) {
	return e.documentNumber ? e.documentNumber : e.documentType === "quote" ? v("rechnungswerk", "Angebotsentwurf {id}", { id: e.documentId }) : v("rechnungswerk", "Rechnungsentwurf {id}", { id: e.documentId });
}
function Tp(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(le(), {
		dateStyle: "short",
		timeStyle: "short"
	});
}
// src/components/AuditTrail.vue?vue&type=script&setup=true&lang.ts
var Ep = { class: "rw-audit-trail" }, Dp = {
	key: 1,
	class: "rw-hint"
}, Op = {
	key: 2,
	class: "rw-audit-trail__list"
}, kp = { class: "rw-audit-trail__time" }, Ap = { class: "rw-audit-trail__action" }, jp = { class: "rw-muted" }, Mp = /*#__PURE__*/ Q(/* @__PURE__ */ K({
	__name: "AuditTrail",
	props: {
		documentId: {},
		refreshKey: {}
	},
	setup(e) {
		let r = e, i = b([]), a = b(!1), o = b(""), s = 0;
		async function c() {
			let e = ++s;
			o.value = "";
			try {
				let t = await bp(r.documentId);
				e === s && (i.value = t);
			} catch {
				e === s && (o.value = v("rechnungswerk", "Der Verlauf konnte nicht geladen werden."));
			} finally {
				e === s && (a.value = !0);
			}
		}
		return A(() => [r.documentId, r.refreshKey], c, { immediate: !0 }), (e, r) => (Z(), n("div", Ep, [o.value ? (Z(), B(t($), {
			key: 0,
			type: "error",
			text: o.value
		}, null, 8, ["text"])) : a.value && i.value.length === 0 ? (Z(), n("p", Dp, q(t(v)("rechnungswerk", "Noch keine Einträge. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1)) : (Z(), n("ul", Op, [(Z(!0), n(G, null, V(i.value, (e) => (Z(), n("li", {
			key: e.id,
			class: "rw-audit-trail__item"
		}, [
			R("span", kp, q(t(Tp)(e.createdAt)), 1),
			R("span", Ap, q(t(Sp)(e.action)), 1),
			R("span", jp, q(t(Cp)(e)), 1)
		]))), 128))]))]));
	}
}), [["__scopeId", "data-v-080f49f3"]]), Np = () => Ps("/quotes"), Pp = (e) => Ps(`/quotes/${e}`), Fp = (e) => Fs("/quotes", { data: e }), Ip = (e, t) => Is(`/quotes/${e}`, { data: t }), Lp = (e) => Rs(`/quotes/${e}`), Rp = (e) => Fs(`/quotes/${e}/commit`, {}), zp = (e) => Fs(`/quotes/${e}/accept`, {}), Bp = (e) => Fs(`/quotes/${e}/reject`, {}), Vp = (e) => Fs(`/quotes/${e}/convert`, {}), Hp = (e) => Fs(`/quotes/${e}/revise`, {}), Up = (e) => Ms(`/quotes/${e}/pdf`), Wp = (e) => Ms(`/quotes/${e}/preview`) + "?t=" + Date.now(), Gp = (e) => {
	let t = document.createElement("a");
	t.href = Up(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, Kp = (e, t) => Fs(`/quotes/${e}/send`, t), qp = yn("quote", () => {
	let e = b([]), t = b(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await Np();
		} finally {
			t.value = !1;
		}
	}
	let r = (e) => Pp(e);
	async function i(e) {
		let t = await Fp(e);
		return await n(), t;
	}
	async function a(e, t) {
		let r = await Ip(e, t);
		return await n(), r;
	}
	async function o(t) {
		await Lp(t), e.value = e.value.filter((e) => e.id !== t);
	}
	async function s(e) {
		let t = await Rp(e);
		return await n(), t;
	}
	async function c(e) {
		let t = await zp(e);
		return await n(), t;
	}
	async function l(e) {
		let t = await Bp(e);
		return await n(), t;
	}
	async function u(e) {
		let t = await Vp(e);
		return await n(), t;
	}
	async function d(e) {
		let t = await Hp(e);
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
}), Jp = () => Ps("/products"), Yp = (e) => Fs("/products", { data: e }), Xp = (e, t) => Is(`/products/${e}`, { data: t }), Zp = (e) => Rs(`/products/${e}`), Qp = yn("product", () => {
	let e = b([]), t = b(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await Jp();
		} finally {
			t.value = !1;
		}
	}
	async function r(t) {
		let n = await Yp(t);
		return e.value.push(n), e.value.sort((e, t) => e.name.localeCompare(t.name)), n;
	}
	async function i(t, n) {
		let r = await Xp(t, n), i = e.value.findIndex((e) => e.id === t);
		return i >= 0 && (e.value[i] = r), e.value.sort((e, t) => e.name.localeCompare(t.name)), r;
	}
	async function a(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await Zp(t);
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
}), $p = () => Ps("/text-snippets"), em = (e) => Fs("/text-snippets", { data: e }), tm = (e, t) => Is(`/text-snippets/${e}`, { data: t }), nm = (e) => Rs(`/text-snippets/${e}`);
// src/stores/textSnippetStore.ts
function rm(e) {
	e.sort((e, t) => e.docType.localeCompare(t.docType) || e.slot.localeCompare(t.slot) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
}
var im = yn("textSnippet", () => {
	let e = b([]), t = b(!1), n = b(!1);
	async function r() {
		t.value = !0;
		try {
			e.value = await $p(), n.value = !0;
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
		let n = await em(t);
		return e.value.push(n), a(n), rm(e.value), n;
	}
	async function s(t, n) {
		let r = await tm(t, n), i = e.value.findIndex((e) => e.id === t);
		return i >= 0 && (e.value[i] = r), a(r), rm(e.value), r;
	}
	async function c(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await nm(t);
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
}), am = () => Ps("/me/contact"), om = (e) => Ls("/me/contact", { data: e }), sm = { class: "rw-view rw-view--narrow" }, cm = { class: "rw-editor-head" }, lm = {
	key: 0,
	class: "rw-status-group"
}, um = { class: "rw-status-tag" }, dm = {
	key: 0,
	class: "rw-pill"
}, fm = {
	key: 1,
	class: "rw-pill"
}, pm = ["title"], mm = { class: "rw-section" }, hm = { class: "rw-form-row" }, gm = { class: "rw-field invoice-no" }, _m = ["value"], vm = { class: "rw-field" }, ym = ["readonly"], bm = { class: "rw-field" }, xm = ["readonly"], Sm = { class: "rw-hint" }, Cm = ["open"], wm = { class: "rw-form-row" }, Tm = { class: "rw-field" }, Em = ["readonly"], Dm = { class: "rw-field" }, Om = ["readonly"], km = {
	key: 0,
	class: "rw-field"
}, Am = ["readonly", "placeholder"], jm = {
	key: 1,
	class: "rw-field",
	"aria-hidden": "true"
}, Mm = { class: "rw-form-row" }, Nm = { class: "rw-field" }, Pm = ["readonly"], Fm = { class: "rw-field" }, Im = ["readonly"], Lm = { class: "rw-section" }, Rm = {
	key: 0,
	class: "rw-form-row"
}, zm = { class: "rw-field" }, Bm = { class: "rw-hint" }, Vm = { class: "rw-form-row" }, Hm = { class: "rw-field" }, Um = ["value"], Wm = { class: "rw-field" }, Gm = ["readonly"], Km = { class: "rw-form-row" }, qm = { class: "rw-field" }, Jm = ["readonly"], Ym = { class: "rw-hint" }, Xm = { class: "rw-form-row" }, Zm = { class: "rw-field" }, Qm = ["readonly"], $m = { class: "rw-field rw-field--narrow" }, eh = ["readonly"], th = { class: "rw-field" }, nh = ["readonly"], rh = { class: "rw-field rw-field--country" }, ih = { class: "rw-form-row" }, ah = { class: "rw-field" }, oh = ["readonly"], sh = { class: "rw-field" }, ch = ["readonly"], lh = { class: "rw-field" }, uh = ["readonly"], dh = { class: "rw-form-row" }, fh = { class: "rw-field" }, ph = ["readonly"], mh = { class: "rw-field" }, hh = ["readonly"], gh = { class: "rw-section" }, _h = { class: "rw-form-row" }, vh = { class: "rw-field" }, yh = ["readonly"], bh = { class: "rw-field" }, xh = ["readonly"], Sh = { class: "rw-field" }, Ch = ["readonly"], wh = { class: "rw-hint" }, Th = { class: "rw-section" }, Eh = { class: "rw-section-head" }, Dh = { class: "rw-field" }, Oh = ["readonly", "placeholder"], kh = { class: "rw-section" }, Ah = { class: "rw-section" }, jh = { class: "rw-form-row" }, Mh = { class: "rw-field" }, Nh = ["disabled"], Ph = { value: "" }, Fh = { value: "reverse_charge" }, Ih = { value: "intra_community" }, Lh = { value: "export" }, Rh = { class: "rw-totals" }, zh = { class: "rw-kpi-card" }, Bh = { class: "rw-kpi-row" }, Vh = { class: "rw-kpi-row rw-kpi-row--grand" }, Hh = {
	key: 4,
	class: "rw-section"
}, Uh = { class: "rw-form-row" }, Wh = { class: "rw-field payterm-days" }, Gh = ["readonly"], Kh = { class: "rw-field" }, qh = ["value"], Jh = { class: "rw-field" }, Yh = ["readonly", "placeholder"], Xh = {
	key: 5,
	class: "rw-section"
}, Zh = { class: "rw-form-row" }, Qh = { class: "rw-field payterm-days" }, $h = ["readonly"], eg = { class: "rw-field rw-checkbox-field" }, tg = { class: "rw-checkbox-row" }, ng = ["disabled"], rg = { class: "rw-hint" }, ig = { class: "rw-section" }, ag = { class: "rw-section-head" }, og = { class: "rw-field" }, sg = ["readonly", "placeholder"], cg = {
	key: 6,
	class: "rw-section"
}, lg = [
	"onUpdate:modelValue",
	"readonly",
	"aria-label"
], ug = { class: "rw-hint" }, dg = {
	key: 7,
	class: "rw-section"
}, fg = { class: "rw-action-bar" }, pg = ["src", "title"], mg = /*#__PURE__*/ Q(/* @__PURE__ */ K({
	__name: "InvoiceEditorView",
	props: { id: {} },
	setup(e) {
		let r = e, i = Hr(), a = Vr(), o = nu(), s = qp(), c = Qp(), u = du(), d = im(), f = z(() => typeof i.name == "string" && i.name.startsWith("quote")), p = z(() => f.value ? s : o), h = z(() => f.value ? "quote" : "invoice"), g = z(() => d.forSlot(h.value, "opening")), y = z(() => d.forSlot(h.value, "closing"));
		function x(e) {
			j.greeting = e.content ?? "";
		}
		function S(e) {
			j.extraText = e.content ?? "";
		}
		let C = z(() => f.value ? "quotes" : "invoices"), te = z(() => f.value ? "quote-detail" : "invoice-detail"), T = b(null), ne = b(0);
		A(T, () => {
			ne.value++;
		});
		let re = b([Tf()]), ie = b([]), E = b(""), D = b(""), O = b(!1), ae = b(!1), oe = b(!1), se = b(!1), ce = b(""), k = b(null), le = b(!1), ue = null, de = () => ({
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
			greeting: "",
			extraText: "",
			paymentTermDays: "",
			discountTerms: "",
			validUntil: "",
			offerFreeform: !1
		}), j = De(de()), M = [
			"reverse_charge",
			"intra_community",
			"export"
		], pe = z(() => (u.settings?.smallBusiness ?? !1) || M.includes(j.specialTaxCase)), me = z(() => {
			let e = Number.parseInt(String(j.paymentTermDays), 10);
			if (Number.isNaN(e)) return "";
			let t = (e) => /* @__PURE__ */ new Date(`${e}T12:00:00`);
			if (T.value?.dueDate) return t(T.value.dueDate).toLocaleDateString();
			let n = T.value?.issueDate ? t(T.value.issueDate) : /* @__PURE__ */ new Date();
			return n.setDate(n.getDate() + e), n.toLocaleDateString();
		}), P = z(() => T.value !== null && T.value.status !== "draft"), he = {
			draft: qc,
			committed: Yo,
			cancelled: $c
		}, ge = {
			pending: dl,
			confirmed: al,
			unknown: _l,
			failed: $c
		}, F = (e) => he[e] ?? qc, _e = (e) => ge[e] ?? _l, ve = z(() => T.value ? f.value && T.value.quoteStatus ? v("rechnungswerk", bu[T.value.quoteStatus] ?? T.value.status) : v("rechnungswerk", vu[T.value.status]) : ""), ye = z(() => T.value ? v("rechnungswerk", yu[T.value.invoiceType]) : ""), be = z(() => {
			let e = {
				pending: v("rechnungswerk", "DATEV: gesendet"),
				confirmed: v("rechnungswerk", "DATEV: bestätigt"),
				failed: v("rechnungswerk", "DATEV: abgelehnt"),
				unknown: v("rechnungswerk", "DATEV: Antwort prüfen")
			}, t = T.value?.datevStatus;
			return t ? e[t] ?? "" : "";
		}), xe = z(() => T.value ? T.value.relatedNumber ? v("rechnungswerk", "{type} zu Rechnung {number}", {
			type: ye.value,
			number: T.value.relatedNumber
		}) : ye.value : ""), Se = z(() => {
			let e = u.settings;
			return !f.value && !!e && !e.vatId?.trim() && !e.registerNumber?.trim();
		}), Ce = z(() => {
			if (f.value) return v("rechnungswerk", "Das Angebot erhält seine endgültige Nummer und ist danach unveränderbar.");
			let e = v("rechnungswerk", "Die Rechnung erhält ihre endgültige Nummer und kann danach nur noch storniert werden."), t = u.settings;
			return t?.datevAutoSend && t.datevUploadMail ? e + " " + v("rechnungswerk", "Sie wird automatisch an DATEV übergeben.") : e;
		}), we = z(() => {
			let e = (T.value?.greeting ?? d.defaultContent(h.value, "opening")).trim(), t = (T.value?.extraText ?? d.defaultContent(h.value, "closing")).trim(), n = fp(f.value);
			return [e === "" ? n : e, t].filter((e) => e !== "").join("\n\n");
		}), Ee = z(() => T.value ? T.value.number ?? v("rechnungswerk", "Entwurf") : f.value ? v("rechnungswerk", "Neues Angebot") : v("rechnungswerk", "Neue Rechnung")), L = z(() => kf(re.value.map((e) => ({
			taxRateBp: e.taxRateBp,
			lineTotalCents: Of(e.quantity, Ou(e.priceInput))
		})), pe.value)), Oe = 0;
		Xe(async () => {
			let e = ++Oe;
			try {
				if (await Promise.all([
					c.fetchAll(),
					u.fetch(),
					d.ensureLoaded()
				]), e !== Oe) return;
				r.id ? await je(Number(r.id), e) : await Ae(e);
			} catch (e) {
				pt(e, v("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}), A(() => [i.name, r.id], async ([, e]) => {
			let t = ++Oe;
			try {
				if (!e) ke(), await Ae(t);
				else {
					let n = T.value !== null && T.value.invoiceType === "quote" !== f.value;
					(T.value?.id !== Number(e) || n) && (ke(), await je(Number(e), t));
				}
			} catch (e) {
				pt(e, v("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function ke() {
			T.value = null, re.value = [Tf()], ie.value = [], E.value = "", D.value = "", oe.value = !1, se.value = !1, ce.value = "", k.value = null, le.value = !1, Object.assign(j, de()), ue = null;
		}
		async function Ae(e = Oe) {
			let t = u.settings;
			j.greeting = d.defaultContent(h.value, "opening"), j.extraText = d.defaultContent(h.value, "closing"), j.paymentTermDays = f.value ? "" : t?.defaultPaymentTermDays ?? "";
			let n = {
				person: "",
				phone: "",
				email: ""
			};
			try {
				n = await am();
			} catch {}
			e === Oe && (j.sellerContactPerson = n.person || (t?.contactPerson ?? ""), j.sellerContactPhone = n.phone || (t?.contactPhone ?? ""), j.sellerContactEmail = n.email || (t?.contactEmail ?? ""), ze());
		}
		async function je(e, t = Oe) {
			let n = await p.value.get(e);
			t === Oe && (T.value = n, j.customerId = n.customerId ?? null, j.recipientName = n.recipientName ?? "", j.recipientEmail = n.recipientEmail ?? "", j.recipientAddressAddition = n.recipientAddressAddition ?? "", j.recipientAddress = n.recipientAddress ?? "", j.recipientPostalCode = n.recipientPostalCode ?? "", j.recipientCity = n.recipientCity ?? "", j.recipientCountry = n.recipientCountry ?? "DE", j.recipientVatId = n.recipientVatId ?? "", j.supplierNumber = n.supplierNumber ?? "", j.recipientCustomerNumber = n.recipientCustomerNumber ?? "", j.recipientContactId = n.recipientContactId ?? "", j.recipientContactPerson = n.recipientContactPerson ?? "", j.recipientPhone = n.recipientPhone ?? "", j.sellerContactPerson = n.sellerContactPerson ?? "", j.sellerContactPhone = n.sellerContactPhone ?? "", j.sellerContactEmail = n.sellerContactEmail ?? "", j.performancePeriodStart = n.performancePeriodStart ?? n.performanceDate ?? "", j.performancePeriodEnd = n.performancePeriodEnd ?? "", j.referenceNumber = n.referenceNumber ?? "", j.orderNumber = n.orderNumber ?? "", j.buyerReference = n.buyerReference ?? "", j.contractNumber = n.contractNumber ?? "", j.projectReference = n.projectReference ?? "", le.value = [
				j.referenceNumber,
				j.orderNumber,
				f.value ? "" : j.buyerReference,
				j.contractNumber,
				j.projectReference
			].some((e) => e.trim() !== ""), ie.value = [...n.notes ?? []], j.specialTaxCase = n.specialTaxCase ?? "", j.greeting = n.greeting ?? "", j.extraText = n.extraText ?? "", j.paymentTermDays = n.paymentTermDays ?? "", j.discountTerms = n.discountTerms ?? "", j.validUntil = n.validUntil ?? "", j.offerFreeform = n.offerFreeform ?? !1, re.value = n.items.length > 0 ? n.items.map(Df) : [Tf()], ze());
		}
		function Me() {
			ie.value.push("");
		}
		function Pe(e) {
			ie.value.splice(e, 1);
		}
		function Fe(e) {
			j.customerId = e.id, j.recipientName = e.name, j.recipientContactId = "", j.recipientEmail = e.email ?? "", j.recipientAddressAddition = e.addressAddition ?? "", j.recipientAddress = e.address ?? "", j.recipientPostalCode = e.postalCode ?? "", j.recipientCity = e.city ?? "", j.recipientCountry = e.country ?? "DE", j.recipientVatId = e.vatId ?? "", j.supplierNumber = e.supplierNumber ?? "", j.recipientCustomerNumber = e.customerNumber ?? "", j.recipientContactPerson = e.contactPerson ?? "", j.recipientPhone = e.phone ?? "", e.defaultPaymentTermDays != null && (j.paymentTermDays = e.defaultPaymentTermDays);
		}
		function Ie(e) {
			j.customerId = null, j.recipientName = e.name, j.recipientEmail = e.email, e.phone && (j.recipientPhone = e.phone), j.recipientAddressAddition = "", j.supplierNumber = "", j.recipientCustomerNumber = "", j.recipientAddress = e.address, j.recipientPostalCode = e.postalCode, j.recipientCity = e.city, e.country && (j.recipientCountry = e.country);
		}
		function Le() {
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
				notes: ie.value.map((e) => e.trim()).filter((e) => e !== ""),
				items: re.value.filter((e) => e.name.trim() !== "").map((e) => ({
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
			return f.value ? (r.validUntil = j.validUntil === "" ? null : j.validUntil, r.offerFreeform = j.offerFreeform, r.paymentTermDays = null, r.discountTerms = null) : (delete r.validUntil, delete r.offerFreeform), r;
		}
		let Re = null;
		function ze(e = JSON.stringify(Le())) {
			ue = e;
		}
		function Be() {
			return !P.value && ue !== null && JSON.stringify(Le()) !== ue;
		}
		function Ve(e) {
			return !Be() || (Re = e.fullPath, k.value = "leave", !1);
		}
		function He(e) {
			k.value = null;
			let t = Re;
			Re = null, e && t !== null && (ue = null, a.push(t));
		}
		Ar(Ve), jr(Ve);
		function Ue(e) {
			Be() && e.preventDefault();
		}
		Xe(() => window.addEventListener("beforeunload", Ue)), Ne(() => window.removeEventListener("beforeunload", Ue));
		async function We() {
			E.value = "", O.value = !0;
			try {
				let e = Le(), t = !T.value, n = T.value ? await p.value.update(T.value.id, e) : await p.value.create(e);
				return T.value = n, ze(JSON.stringify(e)), t && a.replace({
					name: te.value,
					params: { id: String(n.id) }
				}), n;
			} catch (e) {
				return pt(e, v("rechnungswerk", "Speichern fehlgeschlagen")), null;
			} finally {
				O.value = !1;
			}
		}
		async function Ge() {
			let e = await We();
			e && (ce.value = f.value ? Wp(e.id) : $l(e.id), se.value = !0);
		}
		function Ke(e) {
			e || (se.value = !1, ce.value = "");
		}
		function qe() {
			k.value = "finalize";
		}
		function Je() {
			k.value = "delete";
		}
		function Ye() {
			k.value = "cancel";
		}
		function Ze() {
			k.value = "convert";
		}
		function $e() {
			k.value = "revise";
		}
		let U = z(() => f.value && T.value?.status === "committed" && !["converted", "superseded"].includes(T.value?.quoteStatus ?? "")), et = z(() => f.value && T.value?.status === "committed" && [
			"open",
			"expired",
			"accepted"
		].includes(T.value?.quoteStatus ?? "")), tt = z(() => f.value && T.value?.status === "committed" && ["open", "expired"].includes(T.value?.quoteStatus ?? ""));
		function nt() {
			T.value && (f.value ? Gp(T.value.id) : eu(T.value.id));
		}
		async function rt() {
			k.value = null;
			let e = await We();
			if (e) {
				O.value = !0;
				try {
					let t = await p.value.commit(e.id);
					if (T.value = t, D.value = "", f.value) D.value = v("rechnungswerk", "Angebot festgeschrieben.");
					else {
						let e = t.datevMailSent;
						e === !0 ? D.value = v("rechnungswerk", "Festgeschrieben. E-Rechnung wurde automatisch an DATEV gesendet.") : e === null && (E.value = v("rechnungswerk", "Rechnung festgeschrieben, aber der automatische DATEV-Versand ist fehlgeschlagen. Bitte manuell senden."));
					}
				} catch (e) {
					pt(e, v("rechnungswerk", "Festschreiben fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function it() {
			if (T.value) {
				O.value = !0, E.value = "";
				try {
					T.value = await s.accept(T.value.id), D.value = v("rechnungswerk", "Angebot als angenommen markiert.");
				} catch (e) {
					pt(e, v("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function at() {
			if (T.value) {
				O.value = !0, E.value = "";
				try {
					T.value = await s.reject(T.value.id), D.value = v("rechnungswerk", "Angebot als abgelehnt markiert.");
				} catch (e) {
					pt(e, v("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function ot() {
			if (k.value = null, T.value) {
				O.value = !0, E.value = "";
				try {
					let e = await s.convert(T.value.id);
					a.push({
						name: "invoice-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					pt(e, v("rechnungswerk", "Übernahme fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function st() {
			if (k.value = null, T.value) {
				O.value = !0, E.value = "";
				try {
					let e = await s.revise(T.value.id);
					a.push({
						name: "quote-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					pt(e, v("rechnungswerk", "Revidieren fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function ct(e) {
			if (T.value) {
				ae.value = !0, E.value = "";
				try {
					f.value ? (await Kp(T.value.id, e), ne.value++, oe.value = !1, D.value = v("rechnungswerk", "Angebot an {to} gesendet.", { to: e.to })) : (await tu(T.value.id, e), ne.value++, oe.value = !1, D.value = v("rechnungswerk", "Rechnung an {to} gesendet.", { to: e.to }));
				} catch (e) {
					pt(e, v("rechnungswerk", "Versand fehlgeschlagen"));
				} finally {
					ae.value = !1;
				}
			}
		}
		async function lt() {
			if (k.value = null, !T.value) ft();
			else {
				O.value = !0;
				try {
					await p.value.remove(T.value.id), ue = null, ft();
				} catch (e) {
					pt(e, v("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function dt() {
			if (k.value = null, T.value) {
				O.value = !0;
				try {
					let e = await o.cancel(T.value.id), t = e.datevMailSent;
					await je(e.id), D.value = "", t === !0 ? D.value = v("rechnungswerk", "Storniert. Der Stornobeleg wurde automatisch an DATEV gesendet.") : t === null && (E.value = v("rechnungswerk", "Storno erstellt, aber der automatische DATEV-Versand ist fehlgeschlagen. Bitte manuell senden."));
				} catch (e) {
					pt(e, v("rechnungswerk", "Stornieren fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		function ft() {
			a.push({ name: C.value });
		}
		function pt(e, t) {
			E.value = e.message ?? t, console.error("[rechnungswerk] editor:", e);
		}
		return (e, r) => {
			let i = l("tooltip");
			return Z(), n("div", sm, [
				R("div", cm, [W(t(_t), null, {
					default: _(() => [W(t(ut), {
						name: f.value ? t(v)("rechnungswerk", "Angebote") : t(v)("rechnungswerk", "Rechnungen"),
						to: { name: C.value }
					}, null, 8, ["name", "to"]), W(t(ut), { name: Ee.value }, null, 8, ["name"])]),
					_: 1
				}), T.value ? (Z(), n("span", lm, [
					R("span", um, [(Z(), B(jt(F(T.value.status)), {
						size: 18,
						class: H(["rw-sicon", `rw-sicon--${T.value.status}`])
					}, null, 8, ["class"])), J(" " + q(ve.value), 1)]),
					!f.value && T.value.invoiceType !== "invoice" ? w((Z(), n("span", dm, [J(q(ye.value), 1)])), [[i, xe.value]]) : N("", !0),
					f.value && T.value.relatedQuoteNumber ? (Z(), n("span", fm, q(t(v)("rechnungswerk", "Revision von {number}", { number: T.value.relatedQuoteNumber })), 1)) : N("", !0),
					T.value.datevStatus && be.value ? (Z(), n("span", {
						key: 2,
						class: "rw-status-tag",
						title: t(v)("rechnungswerk", "DATEV-Übergabe")
					}, [(Z(), B(jt(_e(T.value.datevStatus)), {
						size: 18,
						class: H(["rw-sicon", `rw-sicon--datev-${T.value.datevStatus}`])
					}, null, 8, ["class"])), J(" " + q(be.value), 1)], 8, pm)) : N("", !0)
				])) : N("", !0)]),
				E.value ? (Z(), B(t($), {
					key: 0,
					type: "error",
					text: E.value
				}, null, 8, ["text"])) : N("", !0),
				D.value ? (Z(), B(t($), {
					key: 1,
					type: "success",
					text: D.value
				}, null, 8, ["text"])) : N("", !0),
				P.value ? (Z(), B(t($), {
					key: 2,
					type: "info",
					text: f.value ? t(v)("rechnungswerk", "Dieses Angebot ist festgeschrieben und kann nicht mehr geändert werden.") : t(v)("rechnungswerk", "Diese Rechnung ist festgeschrieben und kann nicht mehr geändert werden.")
				}, null, 8, ["text"])) : N("", !0),
				!f.value && T.value?.documentBackfilled ? (Z(), B(t($), {
					key: 3,
					type: "info",
					text: t(v)("rechnungswerk", "Dieser Beleg wurde nicht beim Festschreiben abgelegt, sondern später aus dem Datensatz erzeugt. Beträge, Positionen und Steuerausweis stimmen; Firmendaten und Layout entsprechen dem heutigen Stand, nicht dem von damals.")
				}, null, 8, ["text"])) : N("", !0),
				R("section", mm, [
					R("h3", null, q(f.value ? t(v)("rechnungswerk", "Angebotsdaten") : t(v)("rechnungswerk", "Rechnungsdaten")), 1),
					R("div", hm, [
						R("label", gm, [R("span", null, q(f.value ? t(v)("rechnungswerk", "Angebotsnummer") : t(v)("rechnungswerk", "Rechnungsnummer")), 1), R("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: T.value?.number ?? t(v)("rechnungswerk", "(wird vergeben)")
						}, null, 8, _m)]),
						R("label", vm, [R("span", null, q(f.value ? t(v)("rechnungswerk", "Geplanter Leistungszeitraum (optional)") : t(v)("rechnungswerk", "Leistungsdatum /-zeitraum")), 1), w(R("input", {
							"onUpdate:modelValue": r[0] ||= (e) => j.performancePeriodStart = e,
							class: "rw-input",
							type: "date",
							readonly: P.value
						}, null, 8, ym), [[I, j.performancePeriodStart]])]),
						R("label", bm, [R("span", null, q(t(v)("rechnungswerk", "bis (optional)")), 1), w(R("input", {
							"onUpdate:modelValue": r[1] ||= (e) => j.performancePeriodEnd = e,
							class: "rw-input",
							type: "date",
							readonly: P.value
						}, null, 8, xm), [[I, j.performancePeriodEnd]])])
					]),
					R("p", Sm, q(f.value ? t(v)("rechnungswerk", "Optional: geplanter Termin oder Zeitraum der Leistung. Nur das erste Feld → Datum, beide Felder → Zeitraum. Für ein Angebot nicht verpflichtend.") : t(v)("rechnungswerk", "Pflichtangabe nach § 14 UStG: Nur das erste Feld ausfüllen → Leistungsdatum. Beide Felder → Leistungszeitraum.")), 1),
					R("details", {
						class: "more",
						open: le.value,
						onToggle: r[7] ||= (e) => le.value = e.target.open
					}, [
						R("summary", null, q(f.value ? t(v)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt)") : t(v)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt, Leitweg-ID)")), 1),
						R("div", wm, [
							R("label", Tm, [R("span", null, q(t(v)("rechnungswerk", "Referenznummer")), 1), w(R("input", {
								"onUpdate:modelValue": r[2] ||= (e) => j.referenceNumber = e,
								class: "rw-input",
								type: "text",
								readonly: P.value
							}, null, 8, Em), [[I, j.referenceNumber]])]),
							R("label", Dm, [R("span", null, q(t(v)("rechnungswerk", "Bestellnummer")), 1), w(R("input", {
								"onUpdate:modelValue": r[3] ||= (e) => j.orderNumber = e,
								class: "rw-input",
								type: "text",
								readonly: P.value
							}, null, 8, Om), [[I, j.orderNumber]])]),
							f.value ? (Z(), n("span", jm)) : (Z(), n("label", km, [R("span", null, q(t(v)("rechnungswerk", "Käuferreferenz / Leitweg-ID (BT-10)")), 1), w(R("input", {
								"onUpdate:modelValue": r[4] ||= (e) => j.buyerReference = e,
								class: "rw-input",
								type: "text",
								readonly: P.value,
								placeholder: t(v)("rechnungswerk", "nur für öffentliche Auftraggeber")
							}, null, 8, Am), [[I, j.buyerReference]])]))
						]),
						R("div", Mm, [
							R("label", Nm, [R("span", null, q(t(v)("rechnungswerk", "Vertragsnummer (BT-12)")), 1), w(R("input", {
								"onUpdate:modelValue": r[5] ||= (e) => j.contractNumber = e,
								class: "rw-input",
								type: "text",
								readonly: P.value
							}, null, 8, Pm), [[I, j.contractNumber]])]),
							R("label", Fm, [R("span", null, q(t(v)("rechnungswerk", "Objekt-/Projektkennung (BT-18)")), 1), w(R("input", {
								"onUpdate:modelValue": r[6] ||= (e) => j.projectReference = e,
								class: "rw-input",
								type: "text",
								readonly: P.value
							}, null, 8, Im), [[I, j.projectReference]])]),
							r[41] ||= R("span", {
								class: "rw-field",
								"aria-hidden": "true"
							}, null, -1)
						])
					], 40, Cm)
				]),
				R("section", Lm, [
					R("h3", null, q(t(v)("rechnungswerk", "Empfänger")), 1),
					P.value ? N("", !0) : (Z(), n("div", Rm, [R("label", zm, [
						R("span", null, q(t(v)("rechnungswerk", "Kunde übernehmen")), 1),
						W(gf, { onSelect: Fe }),
						R("span", Bm, q(t(v)("rechnungswerk", "Kunde auswählen, um die Empfängerdaten automatisch zu übernehmen.")), 1)
					])])),
					R("div", Vm, [R("label", Hm, [R("span", null, q(t(v)("rechnungswerk", "Name")), 1), P.value ? (Z(), n("input", {
						key: 1,
						class: "rw-input",
						type: "text",
						readonly: "",
						value: j.recipientName
					}, null, 8, Um)) : (Z(), B(Qd, {
						key: 0,
						modelValue: j.recipientName,
						"onUpdate:modelValue": r[8] ||= (e) => j.recipientName = e,
						onSelect: Ie
					}, null, 8, ["modelValue"]))]), R("label", Wm, [R("span", null, q(t(v)("rechnungswerk", "E-Mail")), 1), w(R("input", {
						"onUpdate:modelValue": r[9] ||= (e) => j.recipientEmail = e,
						class: "rw-input",
						type: "email",
						readonly: P.value
					}, null, 8, Gm), [[I, j.recipientEmail]])])]),
					R("div", Km, [R("label", qm, [
						R("span", null, q(t(v)("rechnungswerk", "Adresszusatz")), 1),
						w(R("input", {
							"onUpdate:modelValue": r[10] ||= (e) => j.recipientAddressAddition = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, Jm), [[I, j.recipientAddressAddition]]),
						R("span", Ym, q(t(v)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					])]),
					R("div", Xm, [
						R("label", Zm, [R("span", null, q(t(v)("rechnungswerk", "Straße")), 1), w(R("input", {
							"onUpdate:modelValue": r[11] ||= (e) => j.recipientAddress = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, Qm), [[I, j.recipientAddress]])]),
						R("label", $m, [R("span", null, q(t(v)("rechnungswerk", "PLZ")), 1), w(R("input", {
							"onUpdate:modelValue": r[12] ||= (e) => j.recipientPostalCode = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, eh), [[I, j.recipientPostalCode]])]),
						R("label", th, [R("span", null, q(t(v)("rechnungswerk", "Ort")), 1), w(R("input", {
							"onUpdate:modelValue": r[13] ||= (e) => j.recipientCity = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, nh), [[I, j.recipientCity]])]),
						R("label", rh, [R("span", null, q(t(v)("rechnungswerk", "Land")), 1), W(af, {
							modelValue: j.recipientCountry,
							"onUpdate:modelValue": r[14] ||= (e) => j.recipientCountry = e,
							disabled: P.value
						}, null, 8, ["modelValue", "disabled"])])
					]),
					R("div", ih, [
						R("label", ah, [R("span", null, q(t(v)("rechnungswerk", "USt-IdNr. (optional)")), 1), w(R("input", {
							"onUpdate:modelValue": r[15] ||= (e) => j.recipientVatId = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, oh), [[I, j.recipientVatId]])]),
						R("label", sh, [R("span", null, q(t(v)("rechnungswerk", "Ansprechpartner (optional)")), 1), w(R("input", {
							"onUpdate:modelValue": r[16] ||= (e) => j.recipientContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, ch), [[I, j.recipientContactPerson]])]),
						R("label", lh, [R("span", null, q(t(v)("rechnungswerk", "Telefon (optional)")), 1), w(R("input", {
							"onUpdate:modelValue": r[17] ||= (e) => j.recipientPhone = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, uh), [[I, j.recipientPhone]])])
					]),
					R("div", dh, [R("label", fh, [R("span", null, q(t(v)("rechnungswerk", "Kundennummer (optional)")), 1), w(R("input", {
						"onUpdate:modelValue": r[18] ||= (e) => j.recipientCustomerNumber = e,
						class: "rw-input",
						type: "text",
						readonly: P.value
					}, null, 8, ph), [[I, j.recipientCustomerNumber]])]), R("label", mh, [R("span", null, q(t(v)("rechnungswerk", "Lieferantennummer (optional)")), 1), w(R("input", {
						"onUpdate:modelValue": r[19] ||= (e) => j.supplierNumber = e,
						class: "rw-input",
						type: "text",
						readonly: P.value
					}, null, 8, hh), [[I, j.supplierNumber]])])])
				]),
				R("section", gh, [
					R("h3", null, q(f.value ? t(v)("rechnungswerk", "Ansprechpartner (für dieses Angebot)") : t(v)("rechnungswerk", "Ansprechpartner (für diese Rechnung)")), 1),
					R("div", _h, [
						R("label", vh, [R("span", null, q(t(v)("rechnungswerk", "Name")), 1), w(R("input", {
							"onUpdate:modelValue": r[20] ||= (e) => j.sellerContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, yh), [[I, j.sellerContactPerson]])]),
						R("label", bh, [R("span", null, q(t(v)("rechnungswerk", "Telefon")), 1), w(R("input", {
							"onUpdate:modelValue": r[21] ||= (e) => j.sellerContactPhone = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, xh), [[I, j.sellerContactPhone]])]),
						R("label", Sh, [R("span", null, q(t(v)("rechnungswerk", "E-Mail")), 1), w(R("input", {
							"onUpdate:modelValue": r[22] ||= (e) => j.sellerContactEmail = e,
							class: "rw-input",
							type: "email",
							readonly: P.value
						}, null, 8, Ch), [[I, j.sellerContactEmail]])])
					]),
					R("p", wh, q(f.value ? t(v)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für dieses Angebot änderbar; leer lassen → Firmenkontakt.") : t(v)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für diese Rechnung änderbar; leer lassen → Firmenkontakt.")), 1)
				]),
				R("section", Th, [R("div", Eh, [R("h3", null, q(t(v)("rechnungswerk", "Anrede & Einleitung")), 1), !P.value && g.value.length > 0 ? (Z(), B(t(m), {
					key: 0,
					menuName: t(v)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: _(() => [W(po, { size: 18 })]),
					default: _(() => [(Z(!0), n(G, null, V(g.value, (e) => (Z(), B(t(fe), {
						key: e.id,
						onClick: (t) => x(e)
					}, {
						default: _(() => [J(q(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : N("", !0)]), R("label", Dh, [R("span", null, q(t(v)("rechnungswerk", "Anrede & Einleitung")), 1), w(R("textarea", {
					"onUpdate:modelValue": r[23] ||= (e) => j.greeting = e,
					class: "rw-input",
					rows: "3",
					readonly: P.value,
					placeholder: t(v)("rechnungswerk", "Anrede und Einleitung – Vorgabe aus den Textbausteinen")
				}, null, 8, Oh), [[I, j.greeting]])])]),
				R("section", kh, [R("h3", null, q(t(v)("rechnungswerk", "Positionen")), 1), W(ap, {
					items: re.value,
					"onUpdate:items": r[24] ||= (e) => re.value = e,
					products: t(c).products,
					readonly: P.value,
					smallBusiness: t(u).settings?.smallBusiness ?? !1,
					defaultTaxRateBp: t(u).settings?.defaultTaxRateBp ?? 1900
				}, null, 8, [
					"items",
					"products",
					"readonly",
					"smallBusiness",
					"defaultTaxRateBp"
				])]),
				R("section", Ah, [
					R("h3", null, q(t(v)("rechnungswerk", "Steuer & Summen")), 1),
					R("div", jh, [R("label", Mh, [R("span", null, q(t(v)("rechnungswerk", "Steuerfall")), 1), w(R("select", {
						"onUpdate:modelValue": r[25] ||= (e) => j.specialTaxCase = e,
						class: "rw-input",
						disabled: P.value
					}, [
						R("option", Ph, q(t(v)("rechnungswerk", "Regelbesteuerung")), 1),
						R("option", Fh, q(t(v)("rechnungswerk", "Reverse Charge (§ 13b – Steuerschuldnerschaft des Leistungsempfängers)")), 1),
						R("option", Ih, q(t(v)("rechnungswerk", "Innergemeinschaftliche Lieferung (steuerfrei)")), 1),
						R("option", Lh, q(t(v)("rechnungswerk", "Ausfuhrlieferung Drittland (steuerfrei)")), 1)
					], 8, Nh), [[ee, j.specialTaxCase]])]), r[42] ||= R("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)]),
					j.specialTaxCase === "" ? N("", !0) : (Z(), B(t($), {
						key: 0,
						type: "info",
						text: t(v)("rechnungswerk", "Für diesen Steuerfall wird keine Umsatzsteuer berechnet (0 %). Ein entsprechender Hinweis erscheint auf der Rechnung.")
					}, null, 8, ["text"])),
					R("div", Rh, [R("div", zh, [
						R("div", Bh, [R("span", null, q(t(v)("rechnungswerk", "Zwischensumme (netto)")), 1), R("strong", null, q(t(Au)(L.value.subtotalCents)), 1)]),
						(Z(!0), n(G, null, V(L.value.taxBreakdown, (e) => (Z(), n("div", {
							key: e.rateBp,
							class: "rw-kpi-row rw-kpi-row--muted"
						}, [R("span", null, q(t(v)("rechnungswerk", "USt {rate}", { rate: t(ju)(e.rateBp) })) + " (" + q(t(Au)(e.netCents)) + ")", 1), R("span", null, q(t(Au)(e.taxCents)), 1)]))), 128)),
						R("div", Vh, [R("span", null, q(t(v)("rechnungswerk", "Gesamt (brutto)")), 1), R("strong", null, q(t(Au)(L.value.totalCents)), 1)])
					])])
				]),
				f.value ? (Z(), n("section", Xh, [
					R("h3", null, q(t(v)("rechnungswerk", "Gültigkeit")), 1),
					R("div", Zh, [R("label", Qh, [R("span", null, q(t(v)("rechnungswerk", "Gültig bis")), 1), w(R("input", {
						"onUpdate:modelValue": r[28] ||= (e) => j.validUntil = e,
						class: "rw-input",
						type: "date",
						readonly: P.value
					}, null, 8, $h), [[I, j.validUntil]])]), R("label", eg, [R("span", tg, [w(R("input", {
						"onUpdate:modelValue": r[29] ||= (e) => j.offerFreeform = e,
						type: "checkbox",
						disabled: P.value
					}, null, 8, ng), [[Te, j.offerFreeform]]), J(" " + q(t(v)("rechnungswerk", "Freibleibendes Angebot (unverbindlich)")), 1)])])]),
					R("p", rg, q(t(v)("rechnungswerk", "„Gültig bis“ setzt eine klare Annahmefrist (§ 148 BGB). „Freibleibend“ (§ 145 BGB) kennzeichnet das Angebot als unverbindlich – ein entsprechender Hinweis erscheint auf dem PDF.")), 1)
				])) : (Z(), n("section", Hh, [R("h3", null, q(t(v)("rechnungswerk", "Zahlungsbedingungen")), 1), R("div", Uh, [
					R("label", Wh, [R("span", null, q(t(v)("rechnungswerk", "Zahlungsziel (Tage)")), 1), w(R("input", {
						"onUpdate:modelValue": r[26] ||= (e) => j.paymentTermDays = e,
						class: "rw-input",
						type: "number",
						min: "0",
						step: "1",
						readonly: P.value
					}, null, 8, Gh), [[I, j.paymentTermDays]])]),
					R("label", Kh, [R("span", null, q(t(v)("rechnungswerk", "Fällig am")), 1), R("input", {
						class: "rw-input",
						type: "text",
						readonly: "",
						value: me.value || "—"
					}, null, 8, qh)]),
					R("label", Jh, [R("span", null, q(t(v)("rechnungswerk", "Skonto")), 1), w(R("input", {
						"onUpdate:modelValue": r[27] ||= (e) => j.discountTerms = e,
						class: "rw-input",
						type: "text",
						readonly: P.value,
						placeholder: t(v)("rechnungswerk", "z. B. 2 % bei Zahlung bis\xA0…")
					}, null, 8, Yh), [[I, j.discountTerms]])])
				])])),
				R("section", ig, [R("div", ag, [R("h3", null, q(t(v)("rechnungswerk", "Schlusstext")), 1), !P.value && y.value.length > 0 ? (Z(), B(t(m), {
					key: 0,
					menuName: t(v)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: _(() => [W(po, { size: 18 })]),
					default: _(() => [(Z(!0), n(G, null, V(y.value, (e) => (Z(), B(t(fe), {
						key: e.id,
						onClick: (t) => S(e)
					}, {
						default: _(() => [J(q(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : N("", !0)]), R("label", og, [R("span", null, q(t(v)("rechnungswerk", "Schlusstext / Anmerkungen")), 1), w(R("textarea", {
					"onUpdate:modelValue": r[30] ||= (e) => j.extraText = e,
					class: "rw-input",
					rows: "3",
					readonly: P.value,
					placeholder: t(v)("rechnungswerk", "Schlusstext – Vorgabe aus den Textbausteinen")
				}, null, 8, sg), [[I, j.extraText]])])]),
				!P.value || ie.value.length > 0 ? (Z(), n("section", cg, [
					R("h3", null, q(f.value ? t(v)("rechnungswerk", "Notizen / Hinweise auf dem Angebot") : t(v)("rechnungswerk", "Notizen / Hinweise auf der Rechnung")), 1),
					(Z(!0), n(G, null, V(ie.value, (e, r) => (Z(), n("div", {
						key: r,
						class: "rw-note-row"
					}, [w(R("input", {
						"onUpdate:modelValue": (e) => ie.value[r] = e,
						class: "rw-input",
						type: "text",
						readonly: P.value,
						"aria-label": t(v)("rechnungswerk", "Notiz {index}", { index: r + 1 })
					}, null, 8, lg), [[I, ie.value[r]]]), P.value ? N("", !0) : (Z(), B(t(X), {
						key: 0,
						variant: "tertiary",
						"aria-label": t(v)("rechnungswerk", "Notiz entfernen"),
						onClick: (e) => Pe(r)
					}, {
						icon: _(() => [W(bd, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"]))]))), 128)),
					P.value ? N("", !0) : (Z(), B(t(X), {
						key: 0,
						variant: "tertiary",
						onClick: Me
					}, {
						icon: _(() => [W(kc, { size: 20 })]),
						default: _(() => [J(" " + q(t(v)("rechnungswerk", "Notiz hinzufügen")), 1)]),
						_: 1
					})),
					R("p", ug, q(f.value ? t(v)("rechnungswerk", "Erscheint als Freitext auf dem Angebot – kein strukturiertes Datenfeld.") : t(v)("rechnungswerk", "Erscheint als Freitext auf der Rechnung und in der E-Rechnung (Notiz, BT-22) – kein strukturiertes Datenfeld.")), 1)
				])) : N("", !0),
				T.value ? (Z(), n("section", dg, [R("h3", null, q(t(v)("rechnungswerk", "Verlauf")), 1), W(Mp, {
					documentId: T.value.id,
					refreshKey: ne.value
				}, null, 8, ["documentId", "refreshKey"])])) : N("", !0),
				R("div", fg, [P.value ? T.value ? (Z(), n(G, { key: 1 }, [
					W(t(X), { onClick: nt }, {
						icon: _(() => [W(Fc, { size: 20 })]),
						default: _(() => [J(" " + q(t(v)("rechnungswerk", "PDF herunterladen")), 1)]),
						_: 1
					}),
					W(t(X), {
						variant: f.value ? "secondary" : "primary",
						disabled: ae.value,
						onClick: r[32] ||= (e) => oe.value = !0
					}, {
						icon: _(() => [W(Ed, { size: 20 })]),
						default: _(() => [J(" " + q(t(v)("rechnungswerk", "An Kunde senden")), 1)]),
						_: 1
					}, 8, ["variant", "disabled"]),
					T.value.invoiceType === "invoice" && T.value.status === "committed" ? (Z(), B(t(X), {
						key: 0,
						variant: "error",
						disabled: O.value,
						onClick: Ye
					}, {
						default: _(() => [J(q(t(v)("rechnungswerk", "Stornieren")), 1)]),
						_: 1
					}, 8, ["disabled"])) : N("", !0),
					f.value ? (Z(), n(G, { key: 1 }, [
						tt.value ? (Z(), B(t(X), {
							key: 0,
							disabled: O.value,
							onClick: it
						}, {
							icon: _(() => [W(Fl, { size: 20 })]),
							default: _(() => [J(" " + q(t(v)("rechnungswerk", "Annehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : N("", !0),
						tt.value ? (Z(), B(t(X), {
							key: 1,
							disabled: O.value,
							onClick: at
						}, {
							icon: _(() => [W(Vl, { size: 20 })]),
							default: _(() => [J(" " + q(t(v)("rechnungswerk", "Ablehnen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : N("", !0),
						U.value ? (Z(), B(t(X), {
							key: 2,
							disabled: O.value,
							onClick: $e
						}, {
							icon: _(() => [W(Wd, { size: 20 })]),
							default: _(() => [J(" " + q(t(v)("rechnungswerk", "Revidieren")), 1)]),
							_: 1
						}, 8, ["disabled"])) : N("", !0),
						et.value ? (Z(), B(t(X), {
							key: 3,
							variant: "primary",
							disabled: O.value,
							onClick: Ze
						}, {
							icon: _(() => [W(Rd, { size: 20 })]),
							default: _(() => [J(" " + q(t(v)("rechnungswerk", "In Rechnung übernehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : N("", !0)
					], 64)) : N("", !0)
				], 64)) : N("", !0) : (Z(), n(G, { key: 0 }, [
					W(t(X), {
						disabled: O.value,
						onClick: r[31] ||= (e) => We()
					}, {
						default: _(() => [J(q(t(v)("rechnungswerk", "Speichern")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					W(t(X), {
						disabled: O.value,
						onClick: Ge
					}, {
						icon: _(() => [W(Md, { size: 20 })]),
						default: _(() => [J(" " + q(t(v)("rechnungswerk", "Vorschau")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					W(t(X), {
						variant: "primary",
						disabled: O.value,
						onClick: qe
					}, {
						icon: _(() => [W(Yo, { size: 20 })]),
						default: _(() => [J(" " + q(t(v)("rechnungswerk", "Festschreiben")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					T.value ? (Z(), B(t(X), {
						key: 0,
						variant: "error",
						disabled: O.value,
						onClick: Je
					}, {
						default: _(() => [J(q(t(v)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : N("", !0)
				], 64))]),
				W(cp, {
					open: k.value === "finalize",
					name: f.value ? t(v)("rechnungswerk", "Angebot festschreiben") : t(v)("rechnungswerk", "Rechnung festschreiben"),
					message: Ce.value,
					confirmLabel: t(v)("rechnungswerk", "Festschreiben"),
					onClose: r[33] ||= (e) => k.value = null,
					onConfirm: rt
				}, {
					default: _(() => [Se.value ? (Z(), B(t($), {
						key: 0,
						type: "warning",
						heading: t(v)("rechnungswerk", "Hinweis zur E-Rechnung"),
						text: t(v)("rechnungswerk", "Es ist weder eine USt-IdNr. noch eine Registernummer hinterlegt. Die Rechnung ist steuerlich in Ordnung, Prüfprogramme beim Empfänger melden aber einen Fehler und können sie zurückweisen.")
					}, null, 8, ["heading", "text"])) : N("", !0)]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				W(cp, {
					open: k.value === "delete",
					name: f.value ? t(v)("rechnungswerk", "Angebot löschen") : t(v)("rechnungswerk", "Entwurf löschen"),
					message: f.value ? t(v)("rechnungswerk", "Diesen Angebots-Entwurf wirklich löschen?") : t(v)("rechnungswerk", "Diesen Entwurf wirklich löschen?"),
					confirmLabel: t(v)("rechnungswerk", "Löschen"),
					destructive: "",
					onClose: r[34] ||= (e) => k.value = null,
					onConfirm: lt
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				W(cp, {
					open: k.value === "cancel",
					name: t(v)("rechnungswerk", "Rechnung stornieren"),
					message: t(v)("rechnungswerk", "Es wird ein Stornobeleg erstellt und diese Rechnung als storniert markiert. Fortfahren?"),
					confirmLabel: t(v)("rechnungswerk", "Stornorechnung erstellen"),
					destructive: "",
					onClose: r[35] ||= (e) => k.value = null,
					onConfirm: dt
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				W(cp, {
					open: k.value === "convert",
					name: t(v)("rechnungswerk", "In Rechnung übernehmen"),
					message: t(v)("rechnungswerk", "Aus diesem Angebot wird ein neuer Rechnungs-Entwurf mit denselben Positionen erstellt. Das Angebot wird als „übernommen“ markiert. Fortfahren?"),
					confirmLabel: t(v)("rechnungswerk", "Rechnung erstellen"),
					onClose: r[36] ||= (e) => k.value = null,
					onConfirm: ot
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				W(cp, {
					open: k.value === "revise",
					name: t(v)("rechnungswerk", "Angebot revidieren"),
					message: t(v)("rechnungswerk", "Es wird eine überarbeitbare Kopie als neue Angebots-Revision erstellt. Beim Festschreiben erhält sie eine Revisionsnummer (z. B. AN-…-1) und dieses Angebot wird als „revidiert“ markiert. Fortfahren?"),
					confirmLabel: t(v)("rechnungswerk", "Revision erstellen"),
					onClose: r[37] ||= (e) => k.value = null,
					onConfirm: st
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				W(cp, {
					open: k.value === "leave",
					name: t(v)("rechnungswerk", "Ungespeicherte Änderungen"),
					message: t(v)("rechnungswerk", "Deine Änderungen sind noch nicht gespeichert. Wenn du die Seite verlässt, gehen sie verloren."),
					cancelLabel: t(v)("rechnungswerk", "Weiter bearbeiten"),
					confirmLabel: t(v)("rechnungswerk", "Verwerfen"),
					destructive: "",
					onClose: r[38] ||= (e) => He(!1),
					onConfirm: r[39] ||= (e) => He(!0)
				}, null, 8, [
					"open",
					"name",
					"message",
					"cancelLabel",
					"confirmLabel"
				]),
				W(yp, {
					open: oe.value,
					invoice: T.value,
					defaultBody: we.value,
					saving: ae.value,
					kind: f.value ? "quote" : "invoice",
					onClose: r[40] ||= (e) => oe.value = !1,
					onSend: ct
				}, null, 8, [
					"open",
					"invoice",
					"defaultBody",
					"saving",
					"kind"
				]),
				W(t(Qe), {
					open: se.value,
					name: t(v)("rechnungswerk", "Vorschau (Entwurf)"),
					size: "large",
					"onUpdate:open": Ke
				}, {
					default: _(() => [ce.value ? (Z(), n("iframe", {
						key: 0,
						src: ce.value,
						class: "preview-frame",
						title: t(v)("rechnungswerk", "Vorschau (Entwurf)")
					}, null, 8, pg)) : N("", !0)]),
					_: 1
				}, 8, ["open", "name"])
			]);
		};
	}
}), [["__scopeId", "data-v-38433b09"]]), hg = {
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
}, gg = ["aria-hidden", "aria-label"], _g = [
	"fill",
	"width",
	"height"
], vg = { key: 0 };
function yg(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon alert-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", vg, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z" }, null, -1)], 8, _g))], 16, gg);
}
var bg = /*#__PURE__*/ Q(hg, [["render", yg]]), xg = { class: "rw-view" }, Sg = { class: "rw-view__head" }, Cg = { key: 2 }, wg = { class: "rw-filterbar" }, Tg = ["onClick"], Eg = { class: "rw-chip__n" }, Dg = { class: "rw-table-wrap" }, Og = { class: "rw-table" }, kg = { class: "num" }, Ag = ["onClick"], jg = { class: "rw-status-cell" }, Mg = { class: "rw-qstatus-text" }, Ng = { class: "rw-nowrap" }, Pg = { class: "num" }, Fg = { class: "rw-col-actions" }, Ig = { class: "rw-actions" }, Lg = /*#__PURE__*/ Q(/* @__PURE__ */ K({
	__name: "QuotesView",
	setup(e) {
		let r = Vr(), i = qp(), a = b(""), o = [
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
		], s = b("all"), c = (e) => e.quoteStatus === "open" || e.quoteStatus === "expired", l = z(() => {
			let e = {
				all: i.quotes.length,
				open: 0,
				accepted: 0,
				rejected: 0,
				converted: 0
			};
			for (let t of i.quotes) c(t) && e.open++, t.quoteStatus === "accepted" && e.accepted++, t.quoteStatus === "rejected" && e.rejected++, t.quoteStatus === "converted" && e.converted++;
			return e;
		}), u = z(() => {
			switch (s.value) {
				case "open": return i.quotes.filter(c);
				case "accepted": return i.quotes.filter((e) => e.quoteStatus === "accepted");
				case "rejected": return i.quotes.filter((e) => e.quoteStatus === "rejected");
				case "converted": return i.quotes.filter((e) => e.quoteStatus === "converted");
				default: return i.quotes;
			}
		}), d = (e) => e.status === "committed" && (e.quoteStatus === "open" || e.quoteStatus === "expired" || e.quoteStatus === "accepted"), f = {
			draft: qc,
			open: dl,
			expired: bg,
			accepted: al,
			rejected: $c,
			converted: Rd,
			superseded: Wd
		}, p = (e) => e ? f[e] ?? qc : qc, m = (e) => e ? v("rechnungswerk", bu[e] ?? e) : "";
		function h(e) {
			return e ? (e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e)).toLocaleDateString() : "—";
		}
		Xe(() => {
			i.fetchAll().catch((e) => {
				a.value = e.message ?? v("rechnungswerk", "Laden fehlgeschlagen");
			});
		});
		function g() {
			r.push({ name: "quote-new" });
		}
		function y(e) {
			r.push({
				name: "quote-detail",
				params: { id: String(e) }
			});
		}
		function x(e) {
			Gp(e);
		}
		async function S(e) {
			a.value = "";
			try {
				let t = await i.convert(e);
				r.push({
					name: "invoice-detail",
					params: { id: String(t.id) }
				});
			} catch (e) {
				a.value = e.message ?? v("rechnungswerk", "Übernahme fehlgeschlagen");
			}
		}
		return (e, r) => (Z(), n("div", xg, [
			R("div", Sg, [R("h2", null, q(t(v)("rechnungswerk", "Angebote")), 1), W(t(X), {
				variant: "primary",
				onClick: g
			}, {
				icon: _(() => [W(kc, { size: 20 })]),
				default: _(() => [J(" " + q(t(v)("rechnungswerk", "Neues Angebot")), 1)]),
				_: 1
			})]),
			a.value ? (Z(), B(t($), {
				key: 0,
				type: "error",
				text: a.value
			}, null, 8, ["text"])) : N("", !0),
			!t(i).loading && t(i).quotes.length === 0 ? (Z(), B(t(Le), {
				key: 1,
				name: t(v)("rechnungswerk", "Noch keine Angebote"),
				description: t(v)("rechnungswerk", "Lege dein erstes Angebot an.")
			}, {
				icon: _(() => [W(Ja, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : t(i).quotes.length > 0 ? (Z(), n("div", Cg, [R("div", wg, [(Z(), n(G, null, V(o, (e) => R("button", {
				key: e.key,
				class: H(["rw-chip", { "rw-chip--active": s.value === e.key }]),
				onClick: (t) => s.value = e.key
			}, [J(q(t(v)("rechnungswerk", e.label)) + " ", 1), R("span", Eg, q(l.value[e.key]), 1)], 10, Tg)), 64))]), R("div", Dg, [R("table", Og, [R("thead", null, [R("tr", null, [
				R("th", null, q(t(v)("rechnungswerk", "Status")), 1),
				R("th", null, q(t(v)("rechnungswerk", "Nummer")), 1),
				R("th", null, q(t(v)("rechnungswerk", "Empfänger")), 1),
				R("th", null, q(t(v)("rechnungswerk", "Datum")), 1),
				R("th", null, q(t(v)("rechnungswerk", "Gültig bis")), 1),
				R("th", kg, q(t(v)("rechnungswerk", "Brutto")), 1),
				r[0] ||= R("th", { class: "rw-col-actions" }, null, -1)
			])]), R("tbody", null, [(Z(!0), n(G, null, V(u.value, (e) => (Z(), n("tr", {
				key: e.id,
				class: H(["rw-row-clickable", { "rw-row--overdue": e.quoteStatus === "expired" }]),
				onClick: (t) => y(e.id)
			}, [
				R("td", null, [R("span", jg, [(Z(), B(jt(p(e.quoteStatus)), {
					size: 20,
					class: H(["rw-sicon", `rw-qsicon--${e.quoteStatus}`]),
					title: m(e.quoteStatus)
				}, null, 8, ["class", "title"])), R("span", Mg, q(m(e.quoteStatus)), 1)])]),
				R("td", Ng, q(e.number ?? t(v)("rechnungswerk", "(Entwurf)")), 1),
				R("td", null, q(e.recipientName ?? "—"), 1),
				R("td", null, q(h(e.issueDate ?? e.createdAt)), 1),
				R("td", null, [R("span", { class: H({ "rw-amt-overdue": e.quoteStatus === "expired" }) }, q(h(e.validUntil)), 3)]),
				R("td", Pg, q(t(Au)(e.totalCents)), 1),
				R("td", Fg, [R("div", Ig, [d(e) ? (Z(), B(t(X), {
					key: 0,
					variant: "tertiary",
					"aria-label": t(v)("rechnungswerk", "In Rechnung übernehmen"),
					title: t(v)("rechnungswerk", "In Rechnung übernehmen"),
					onClick: D((t) => S(e.id), ["stop"])
				}, {
					icon: _(() => [W(Rd, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])) : N("", !0), e.status === "draft" ? N("", !0) : (Z(), B(t(X), {
					key: 1,
					variant: "tertiary",
					"aria-label": t(v)("rechnungswerk", "PDF herunterladen"),
					title: t(v)("rechnungswerk", "PDF herunterladen"),
					onClick: D((t) => x(e.id), ["stop"])
				}, {
					icon: _(() => [W(Fc, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				]))])])
			], 10, Ag))), 128))])])])])) : N("", !0)
		]));
	}
}), [["__scopeId", "data-v-c26e3d67"]]), Rg = {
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
}, zg = ["aria-hidden", "aria-label"], Bg = [
	"fill",
	"width",
	"height"
], Vg = { key: 0 };
function Hg(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-left-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Vg, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" }, null, -1)], 8, Bg))], 16, zg);
}
var Ug = /*#__PURE__*/ Q(Rg, [["render", Hg]]), Wg = {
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
}, Gg = ["aria-hidden", "aria-label"], Kg = [
	"fill",
	"width",
	"height"
], qg = { key: 0 };
function Jg(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", qg, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" }, null, -1)], 8, Kg))], 16, Gg);
}
var Yg = /*#__PURE__*/ Q(Wg, [["render", Jg]]), Xg = {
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
}, Zg = ["aria-hidden", "aria-label"], Qg = [
	"fill",
	"width",
	"height"
], $g = { key: 0 };
function e_(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-delimited-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", $g, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2M15 16L13 20H10L12 16H9V11H15V16M13 9V3.5L18.5 9H13Z" }, null, -1)], 8, Qg))], 16, Zg);
}
var t_ = /*#__PURE__*/ Q(Xg, [["render", e_]]), n_ = {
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
}, r_ = ["aria-hidden", "aria-label"], i_ = [
	"fill",
	"width",
	"height"
], a_ = { key: 0 };
function o_(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-pdf-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", a_, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z" }, null, -1)], 8, i_))], 16, r_);
}
var s_ = /*#__PURE__*/ Q(n_, [["render", o_]]), c_ = (e) => "?" + new URLSearchParams({
	from: e.from,
	to: e.to,
	basis: e.basis
}).toString(), l_ = (e) => Ps("/reports" + c_(e)), u_ = (e, t) => {
	let n = document.createElement("a");
	n.href = Ms(`/reports/${e}`) + c_(t), n.download = "", n.rel = "noopener", n.style.display = "none", document.body.appendChild(n), n.click(), n.remove();
};
// src/utils/reportPeriod.ts
function d_(e) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${String(e.getFullYear()).padStart(4, "0")}-${t}-${n}`;
}
function f_(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r, 12);
}
function p_(e, t) {
	let n = t.getFullYear(), r = t.getMonth();
	switch (e) {
		case "year": return {
			from: d_(new Date(n, 0, 1, 12)),
			to: d_(new Date(n, 11, 31, 12))
		};
		case "quarter": {
			let e = r - r % 3;
			return {
				from: d_(new Date(n, e, 1, 12)),
				to: d_(new Date(n, e + 3, 0, 12))
			};
		}
		case "month": return {
			from: d_(new Date(n, r, 1, 12)),
			to: d_(new Date(n, r + 1, 0, 12))
		};
		case "week": {
			let e = (t.getDay() + 6) % 7, i = new Date(n, r, t.getDate() - e, 12), a = new Date(i.getFullYear(), i.getMonth(), i.getDate() + 6, 12);
			return {
				from: d_(i),
				to: d_(a)
			};
		}
	}
}
function m_(e, t, n) {
	let r = f_(t.from);
	switch (e) {
		case "year": return p_(e, new Date(r.getFullYear() + n, 0, 1, 12));
		case "quarter": return p_(e, new Date(r.getFullYear(), r.getMonth() + 3 * n, 1, 12));
		case "month": return p_(e, new Date(r.getFullYear(), r.getMonth() + n, 1, 12));
		case "week": return p_(e, new Date(r.getFullYear(), r.getMonth(), r.getDate() + 7 * n, 12));
	}
}
function h_(e) {
	let t = new Date(e.getFullYear(), e.getMonth(), e.getDate() + 3 - (e.getDay() + 6) % 7, 12), n = t.getFullYear(), r = new Date(n, 0, 1, 12), i = Math.round((t.getTime() - r.getTime()) / 864e5);
	return {
		week: Math.floor(i / 7) + 1,
		year: n
	};
}
function g_(e) {
	return Math.floor(e.getMonth() / 3) + 1;
}
// src/views/ReportsView.vue?vue&type=script&setup=true&lang.ts
var __ = { class: "rw-view" }, v_ = { class: "rw-view__head" }, y_ = { class: "rw-toolbar" }, b_ = ["aria-label"], x_ = ["aria-pressed", "onClick"], S_ = ["aria-label"], C_ = ["aria-pressed", "onClick"], w_ = {
	key: 0,
	class: "rw-toolbar__nav"
}, T_ = ["aria-label"], E_ = ["aria-label"], D_ = {
	key: 1,
	class: "rw-toolbar__nav"
}, O_ = {
	class: "rw-period",
	"aria-live": "polite"
}, k_ = { class: "rw-period__label" }, A_ = { class: "rw-hint" }, j_ = { class: "rw-hint" }, M_ = ["aria-busy"], N_ = { class: "rw-kpi" }, P_ = { class: "rw-kpi__lab" }, F_ = { class: "rw-kpi__num" }, I_ = { class: "rw-kpi" }, L_ = { class: "rw-kpi__lab" }, R_ = { class: "rw-kpi__num" }, z_ = { class: "rw-kpi" }, B_ = { class: "rw-kpi__lab" }, V_ = { class: "rw-kpi__num" }, H_ = { class: "rw-kpi" }, U_ = { class: "rw-kpi__lab" }, W_ = { class: "rw-kpi__num" }, G_ = ["aria-busy"], K_ = { class: "rw-section" }, q_ = { class: "rw-table-wrap" }, J_ = { class: "rw-table" }, Y_ = { class: "num" }, X_ = { class: "num" }, Z_ = { class: "num" }, Q_ = { class: "num" }, $_ = { class: "num" }, e1 = { class: "num" }, t1 = { class: "rw-report-sum" }, n1 = { class: "num" }, r1 = { class: "num" }, i1 = { class: "num" }, a1 = {
	key: 0,
	class: "rw-section"
}, o1 = { class: "rw-table-wrap" }, s1 = { class: "rw-table" }, c1 = { class: "num" }, l1 = { class: "num" }, u1 = { class: "num" }, d1 = { class: "num" }, f1 = { class: "num" }, p1 = { class: "num" }, m1 = { class: "num" }, h1 = { class: "num" }, g1 = { class: "rw-section" }, _1 = { class: "rw-table-wrap" }, v1 = { class: "rw-table" }, y1 = { class: "num" }, b1 = { class: "num" }, x1 = { class: "num" }, S1 = ["onClick"], C1 = {
	key: 0,
	class: "rw-pill"
}, w1 = {
	key: 1,
	class: "rw-pill"
}, T1 = {
	key: 0,
	class: "rw-subline"
}, E1 = { class: "num" }, D1 = { class: "num" }, O1 = { class: "num" }, k1 = /* @__PURE__ */ K({
	__name: "ReportsView",
	setup(e) {
		let r = [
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
		], i = [{
			key: "issue",
			label: "Nach Rechnungsdatum"
		}, {
			key: "payment",
			label: "Nach Zahlungseingang"
		}], a = Vr(), o = du(), s = b(/* @__PURE__ */ new Date()), c = b("year"), l = b("issue"), u = b(p_("year", s.value)), d = b(u.value.from), f = b(u.value.to), p = b(null), h = b(!1), g = b(""), y = z(() => c.value === "custom" ? !d.value || !f.value || d.value > f.value ? null : {
			from: d.value,
			to: f.value,
			basis: l.value
		} : {
			...u.value,
			basis: l.value
		}), x = z(() => c.value === "custom" && !!d.value && !!f.value && d.value > f.value), S = z(() => y.value !== null && !!p.value && p.value.rows.length > 0);
		function C(e) {
			e === "custom" ? c.value !== "custom" && (d.value = u.value.from, f.value = u.value.to) : u.value = p_(e, s.value), c.value = e;
		}
		function ee(e) {
			c.value !== "custom" && (u.value = m_(c.value, u.value, e));
		}
		let te = z(() => c.value === "custom" || u.value.from === p_(c.value, s.value).from), T = (e) => f_(e).toLocaleDateString();
		function ne(e) {
			return f_(`${e}-01`).toLocaleDateString(void 0, {
				month: "long",
				year: "numeric"
			});
		}
		let re = z(() => {
			let e = f_(u.value.from);
			switch (c.value) {
				case "year": return String(e.getFullYear());
				case "quarter": return v("rechnungswerk", "{quarter}. Quartal {year}", {
					quarter: String(g_(e)),
					year: String(e.getFullYear())
				});
				case "month": return ne(u.value.from.slice(0, 7));
				case "week": {
					let { week: t, year: n } = h_(e);
					return v("rechnungswerk", "KW {week}/{year}", {
						week: String(t),
						year: String(n)
					});
				}
				default: return "";
			}
		}), ie = z(() => `${T(u.value.from)} – ${T(u.value.to)}`), E = z(() => l.value === "payment" ? v("rechnungswerk", "Was im Zeitraum bezahlt wurde (Ist-Versteuerung, EÜR).") : v("rechnungswerk", "Was im Zeitraum in Rechnung gestellt wurde, Stornos abgezogen.")), D = z(() => l.value === "payment" ? v("rechnungswerk", "In diesem Zeitraum ist keine Rechnung als bezahlt markiert.") : v("rechnungswerk", "In diesem Zeitraum wurde keine Rechnung festgeschrieben.")), O = 0;
		async function ae() {
			let e = y.value;
			if (e === null) return;
			let t = ++O;
			h.value = !0, g.value = "";
			try {
				let n = await l_(e);
				t === O && (p.value = n);
			} catch (e) {
				t === O && (p.value = null, g.value = e.message ?? v("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				t === O && (h.value = !1);
			}
		}
		Xe(async () => {
			try {
				await o.fetch();
			} catch {}
			let e = o.settings?.today;
			e && (s.value = f_(e), c.value !== "custom" && (u.value = p_(c.value, s.value))), A(y, ae), await ae();
		});
		function oe(e) {
			y.value !== null && u_(e, y.value);
		}
		function se(e) {
			a.push({
				name: "invoice-detail",
				params: { id: String(e) }
			});
		}
		return (e, a) => (Z(), n("div", __, [
			R("div", v_, [R("h2", null, q(t(v)("rechnungswerk", "Auswertung")), 1), W(t(m), {
				menuName: t(v)("rechnungswerk", "Exportieren"),
				disabled: !S.value
			}, {
				icon: _(() => [W(Fc, { size: 20 })]),
				default: _(() => [W(t(fe), {
					closeAfterClick: !0,
					onClick: a[0] ||= (e) => oe("csv")
				}, {
					icon: _(() => [W(t_, { size: 20 })]),
					default: _(() => [J(" " + q(t(v)("rechnungswerk", "Als CSV")), 1)]),
					_: 1
				}), W(t(fe), {
					closeAfterClick: !0,
					onClick: a[1] ||= (e) => oe("pdf")
				}, {
					icon: _(() => [W(s_, { size: 20 })]),
					default: _(() => [J(" " + q(t(v)("rechnungswerk", "Als PDF")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, ["menuName", "disabled"])]),
			R("div", y_, [
				R("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": t(v)("rechnungswerk", "Zeitraum")
				}, [(Z(), n(G, null, V(r, (e) => R("button", {
					key: e.key,
					type: "button",
					class: H(["rw-seg__btn", { active: c.value === e.key }]),
					"aria-pressed": c.value === e.key,
					onClick: (t) => C(e.key)
				}, q(t(v)("rechnungswerk", e.label)), 11, x_)), 64))], 8, b_),
				R("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": t(v)("rechnungswerk", "Grundlage")
				}, [(Z(), n(G, null, V(i, (e) => R("button", {
					key: e.key,
					type: "button",
					class: H(["rw-seg__btn", { active: l.value === e.key }]),
					"aria-pressed": l.value === e.key,
					onClick: (t) => l.value = e.key
				}, q(t(v)("rechnungswerk", e.label)), 11, C_)), 64))], 8, S_),
				c.value === "custom" ? (Z(), n("div", w_, [
					w(R("input", {
						"onUpdate:modelValue": a[2] ||= (e) => d.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": t(v)("rechnungswerk", "Von")
					}, null, 8, T_), [[I, d.value]]),
					a[7] ||= R("span", null, "–", -1),
					w(R("input", {
						"onUpdate:modelValue": a[3] ||= (e) => f.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": t(v)("rechnungswerk", "Bis")
					}, null, 8, E_), [[I, f.value]])
				])) : (Z(), n("div", D_, [
					W(t(X), {
						variant: "tertiary",
						"aria-label": t(v)("rechnungswerk", "Vorheriger Zeitraum"),
						title: t(v)("rechnungswerk", "Vorheriger Zeitraum"),
						onClick: a[4] ||= (e) => ee(-1)
					}, {
						icon: _(() => [W(Ug, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					R("div", O_, [R("span", k_, q(re.value), 1), R("span", A_, q(ie.value), 1)]),
					W(t(X), {
						variant: "tertiary",
						"aria-label": t(v)("rechnungswerk", "Nächster Zeitraum"),
						title: t(v)("rechnungswerk", "Nächster Zeitraum"),
						onClick: a[5] ||= (e) => ee(1)
					}, {
						icon: _(() => [W(Yg, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					te.value ? N("", !0) : (Z(), B(t(X), {
						key: 0,
						variant: "tertiary",
						onClick: a[6] ||= (e) => C(c.value)
					}, {
						default: _(() => [J(q(t(v)("rechnungswerk", "Heute")), 1)]),
						_: 1
					}))
				]))
			]),
			R("p", j_, q(E.value), 1),
			l.value === "payment" ? (Z(), B(t($), {
				key: 0,
				type: "info",
				text: t(v)("rechnungswerk", "Hier zählen nur Rechnungen, die als bezahlt markiert sind. Ohne gepflegtes Zahldatum fehlt eine Rechnung in dieser Ansicht.")
			}, null, 8, ["text"])) : N("", !0),
			x.value ? (Z(), B(t($), {
				key: 1,
				type: "warning",
				text: t(v)("rechnungswerk", "Der Beginn des Zeitraums liegt nach seinem Ende.")
			}, null, 8, ["text"])) : N("", !0),
			g.value ? (Z(), B(t($), {
				key: 2,
				type: "error",
				text: g.value
			}, null, 8, ["text"])) : N("", !0),
			h.value && !p.value ? (Z(), B(t(ve), {
				key: 3,
				size: 44,
				class: "rw-report-loading"
			})) : N("", !0),
			p.value ? (Z(), n(G, { key: 4 }, [R("div", {
				class: H(["rw-kpis", { "rw-report--stale": h.value || x.value }]),
				"aria-busy": h.value
			}, [
				R("div", N_, [R("div", P_, q(t(v)("rechnungswerk", "Netto")), 1), R("div", F_, q(t(Au)(p.value.totals.netCents)), 1)]),
				R("div", I_, [R("div", L_, q(t(v)("rechnungswerk", "USt")), 1), R("div", R_, q(t(Au)(p.value.totals.taxCents)), 1)]),
				R("div", z_, [R("div", B_, q(t(v)("rechnungswerk", "Brutto")), 1), R("div", V_, q(t(Au)(p.value.totals.grossCents)), 1)]),
				R("div", H_, [R("div", U_, q(t(v)("rechnungswerk", "Belege")), 1), R("div", W_, q(p.value.totals.count), 1)])
			], 10, M_), p.value.rows.length === 0 ? (Z(), B(t(Le), {
				key: 0,
				name: t(v)("rechnungswerk", "Keine Belege im Zeitraum."),
				description: D.value
			}, {
				icon: _(() => [W(To, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : (Z(), n("div", {
				key: 1,
				class: H({ "rw-report--stale": h.value || x.value }),
				"aria-busy": h.value
			}, [
				R("section", K_, [R("h3", null, q(t(v)("rechnungswerk", "Nach Steuersatz")), 1), R("div", q_, [R("table", J_, [R("thead", null, [R("tr", null, [
					R("th", null, q(t(v)("rechnungswerk", "Steuerfall")), 1),
					R("th", Y_, q(t(v)("rechnungswerk", "Netto")), 1),
					R("th", X_, q(t(v)("rechnungswerk", "USt")), 1),
					R("th", Z_, q(t(v)("rechnungswerk", "Brutto")), 1)
				])]), R("tbody", null, [(Z(!0), n(G, null, V(p.value.taxGroups, (e) => (Z(), n("tr", { key: `${e.category}:${e.rateBp}` }, [
					R("td", null, q(e.label), 1),
					R("td", Q_, q(t(Au)(e.netCents)), 1),
					R("td", $_, q(t(Au)(e.taxCents)), 1),
					R("td", e1, q(t(Au)(e.netCents + e.taxCents)), 1)
				]))), 128)), R("tr", t1, [
					R("td", null, q(t(v)("rechnungswerk", "Summe")), 1),
					R("td", n1, q(t(Au)(p.value.totals.netCents)), 1),
					R("td", r1, q(t(Au)(p.value.totals.taxCents)), 1),
					R("td", i1, q(t(Au)(p.value.totals.grossCents)), 1)
				])])])])]),
				p.value.months.length > 1 ? (Z(), n("section", a1, [R("h3", null, q(t(v)("rechnungswerk", "Nach Monat")), 1), R("div", o1, [R("table", s1, [R("thead", null, [R("tr", null, [
					R("th", null, q(t(v)("rechnungswerk", "Monat")), 1),
					R("th", c1, q(t(v)("rechnungswerk", "Belege")), 1),
					R("th", l1, q(t(v)("rechnungswerk", "Netto")), 1),
					R("th", u1, q(t(v)("rechnungswerk", "USt")), 1),
					R("th", d1, q(t(v)("rechnungswerk", "Brutto")), 1)
				])]), R("tbody", null, [(Z(!0), n(G, null, V(p.value.months, (e) => (Z(), n("tr", { key: e.month }, [
					R("td", null, q(ne(e.month)), 1),
					R("td", f1, q(e.count), 1),
					R("td", p1, q(t(Au)(e.netCents)), 1),
					R("td", m1, q(t(Au)(e.taxCents)), 1),
					R("td", h1, q(t(Au)(e.grossCents)), 1)
				]))), 128))])])])])) : N("", !0),
				R("section", g1, [R("h3", null, q(t(v)("rechnungswerk", "Belege")), 1), R("div", _1, [R("table", v1, [R("thead", null, [R("tr", null, [
					R("th", null, q(l.value === "payment" ? t(v)("rechnungswerk", "Zahldatum") : t(v)("rechnungswerk", "Rechnungsdatum")), 1),
					R("th", null, q(t(v)("rechnungswerk", "Nummer")), 1),
					R("th", null, q(t(v)("rechnungswerk", "Empfänger")), 1),
					R("th", y1, q(t(v)("rechnungswerk", "Netto")), 1),
					R("th", b1, q(t(v)("rechnungswerk", "USt")), 1),
					R("th", x1, q(t(v)("rechnungswerk", "Brutto")), 1)
				])]), R("tbody", null, [(Z(!0), n(G, null, V(p.value.rows, (e) => (Z(), n("tr", {
					key: e.id,
					class: "rw-row-clickable",
					onClick: (t) => se(e.id)
				}, [
					R("td", null, q(T(e.date)), 1),
					R("td", null, [J(q(e.number) + " ", 1), e.invoiceType === "cancellation" ? (Z(), n("span", C1, q(t(v)("rechnungswerk", "Storno")), 1)) : e.status === "cancelled" ? (Z(), n("span", w1, q(t(v)("rechnungswerk", "Storniert")), 1)) : N("", !0)]),
					R("td", null, [J(q(e.recipientName ?? "—") + " ", 1), e.taxLabel ? (Z(), n("div", T1, q(e.taxLabel), 1)) : N("", !0)]),
					R("td", E1, q(t(Au)(e.netCents)), 1),
					R("td", D1, q(t(Au)(e.taxCents)), 1),
					R("td", O1, q(t(Au)(e.grossCents)), 1)
				], 8, S1))), 128))])])])])
			], 10, G_))], 64)) : N("", !0)
		]));
	}
}), A1 = { class: "product-modal" }, j1 = { class: "field" }, M1 = { class: "field" }, N1 = { class: "field-row" }, P1 = { class: "field" }, F1 = ["value"], I1 = { class: "field" }, L1 = { class: "field" }, R1 = ["value"], z1 = { class: "field" }, B1 = ["placeholder"], V1 = { class: "hint" }, H1 = { class: "actions" }, U1 = /*#__PURE__*/ Q(/* @__PURE__ */ K({
	__name: "ProductEditModal",
	props: {
		open: { type: Boolean },
		product: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: r }) {
		let i = e, a = r, o = b(null), s = De({
			name: "",
			description: "",
			defaultUnitCode: "C62",
			defaultUnitLabel: "",
			defaultTaxRateBp: 1900
		}), c = b("0,00");
		function l() {
			wu(c.value) !== null && (c.value = Du(Ou(c.value)));
		}
		let u = z(() => i.product ? v("rechnungswerk", "Produkt bearbeiten") : v("rechnungswerk", "Produkt anlegen")), d = z(() => s.name.trim() !== "");
		A(() => i.open, (e) => {
			if (!e) return;
			let t = i.product;
			s.name = t?.name ?? "", s.description = t?.description ?? "", s.defaultUnitCode = t?.defaultUnitCode ?? "C62", s.defaultUnitLabel = t?.defaultUnitLabel ?? "", s.defaultTaxRateBp = t?.defaultTaxRateBp ?? 1900, c.value = Du(t?.defaultPriceE4 ?? 0), Ue(() => o.value?.focus());
		}, { immediate: !0 });
		function f() {
			d.value && a("save", {
				name: s.name.trim(),
				description: s.description.trim() === "" ? null : s.description.trim(),
				defaultUnitCode: s.defaultUnitCode,
				defaultUnitLabel: s.defaultUnitLabel.trim() === "" ? null : s.defaultUnitLabel.trim(),
				defaultPriceInput: c.value,
				defaultTaxRateBp: s.defaultTaxRateBp
			});
		}
		return (r, i) => e.open ? (Z(), B(t(Me), {
			key: 0,
			name: u.value,
			onKeydown: i[7] ||= x((e) => t(Hs)(e, () => r.$emit("close")), ["esc"]),
			onClose: i[8] ||= (e) => r.$emit("close")
		}, {
			default: _(() => [R("div", A1, [
				R("h2", null, q(u.value), 1),
				R("label", j1, [R("span", null, q(t(v)("rechnungswerk", "Name")) + " *", 1), w(R("input", {
					ref_key: "nameInput",
					ref: o,
					"onUpdate:modelValue": i[0] ||= (e) => s.name = e,
					class: "input",
					type: "text"
				}, null, 512), [[I, s.name]])]),
				R("label", M1, [R("span", null, q(t(v)("rechnungswerk", "Beschreibung")), 1), w(R("textarea", {
					"onUpdate:modelValue": i[1] ||= (e) => s.description = e,
					class: "input",
					rows: "2"
				}, null, 512), [[I, s.description]])]),
				R("div", N1, [
					R("label", P1, [R("span", null, q(t(v)("rechnungswerk", "Einheit")), 1), w(R("select", {
						"onUpdate:modelValue": i[2] ||= (e) => s.defaultUnitCode = e,
						class: "input"
					}, [(Z(!0), n(G, null, V(t(fu), (e) => (Z(), n("option", {
						key: e,
						value: e
					}, q(t(v)("rechnungswerk", t(pu)[e])), 9, F1))), 128))], 512), [[ee, s.defaultUnitCode]])]),
					R("label", I1, [R("span", null, q(t(v)("rechnungswerk", "Standard-Preis (€)")), 1), w(R("input", {
						"onUpdate:modelValue": i[3] ||= (e) => c.value = e,
						class: "input",
						type: "text",
						inputmode: "decimal",
						onBlur: l
					}, null, 544), [[I, c.value]])]),
					R("label", L1, [R("span", null, q(t(v)("rechnungswerk", "USt-Satz")), 1), w(R("select", {
						"onUpdate:modelValue": i[4] ||= (e) => s.defaultTaxRateBp = e,
						class: "input"
					}, [(Z(!0), n(G, null, V(t(mu), (e) => (Z(), n("option", {
						key: e,
						value: e
					}, q(t(ju)(e)), 9, R1))), 128))], 512), [[
						ee,
						s.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])
				]),
				R("label", z1, [
					R("span", null, q(t(v)("rechnungswerk", "Eigene Einheit (optional)")), 1),
					w(R("input", {
						"onUpdate:modelValue": i[5] ||= (e) => s.defaultUnitLabel = e,
						class: "input",
						type: "text",
						maxlength: "64",
						placeholder: t(v)("rechnungswerk", "z. B. Personen, Sitzung")
					}, null, 8, B1), [[I, s.defaultUnitLabel]]),
					R("span", V1, q(t(v)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF. In der E-Rechnung wird die Einheit generisch (Stück) abgebildet, damit sie gültig bleibt.")), 1)
				]),
				R("div", H1, [W(t(X), { onClick: i[6] ||= (e) => r.$emit("close") }, {
					default: _(() => [J(q(t(v)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), W(t(X), {
					variant: "primary",
					disabled: e.saving || !d.value,
					onClick: f
				}, {
					default: _(() => [J(q(t(v)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : N("", !0);
	}
}), [["__scopeId", "data-v-e77e93c0"]]), W1 = { class: "rw-view" }, G1 = { class: "rw-view__head" }, K1 = {
	key: 2,
	class: "rw-table-wrap"
}, q1 = { class: "rw-table" }, J1 = { class: "num" }, Y1 = { class: "num" }, X1 = ["onClick"], Z1 = {
	key: 0,
	class: "rw-muted"
}, Q1 = { class: "num" }, $1 = { class: "num" }, e0 = { class: "rw-col-actions" }, t0 = { class: "rw-actions" }, n0 = /* @__PURE__ */ K({
	__name: "ProductsView",
	setup(e) {
		let r = Qp(), i = b(!1), a = b(null), o = b(null), s = b(""), c = (e) => pu[e] ?? e;
		function l(e, t) {
			let n = e.message ?? t;
			s.value = n, console.error("[rechnungswerk] products:", e);
		}
		Xe(() => {
			r.fetchAll().catch((e) => l(e, v("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function u() {
			a.value = null, i.value = !0;
		}
		function d(e) {
			a.value = e, i.value = !0;
		}
		async function f(e) {
			s.value = "";
			try {
				a.value ? await r.update(a.value.id, e) : await r.create(e), i.value = !1;
			} catch (e) {
				l(e, v("rechnungswerk", "Speichern fehlgeschlagen"));
			}
		}
		function p(e) {
			o.value = e;
		}
		async function m() {
			let e = o.value;
			if (o.value = null, e) {
				s.value = "";
				try {
					await r.remove(e.id);
				} catch (e) {
					l(e, v("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, l) => (Z(), n("div", W1, [
			R("div", G1, [R("h2", null, q(t(v)("rechnungswerk", "Produkte")), 1), W(t(X), {
				variant: "primary",
				onClick: u
			}, {
				icon: _(() => [W(kc, { size: 20 })]),
				default: _(() => [J(" " + q(t(v)("rechnungswerk", "Produkt anlegen")), 1)]),
				_: 1
			})]),
			s.value ? (Z(), B(t($), {
				key: 0,
				type: "error",
				text: s.value
			}, null, 8, ["text"])) : N("", !0),
			!t(r).loading && t(r).products.length === 0 ? (Z(), B(t(Le), {
				key: 1,
				name: t(v)("rechnungswerk", "Noch keine Produkte"),
				description: t(v)("rechnungswerk", "Pflege wiederkehrende Leistungen, um sie schnell in Rechnungen zu übernehmen.")
			}, {
				icon: _(() => [W(oo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : t(r).products.length > 0 ? (Z(), n("div", K1, [R("table", q1, [R("thead", null, [R("tr", null, [
				R("th", null, q(t(v)("rechnungswerk", "Name")), 1),
				R("th", null, q(t(v)("rechnungswerk", "Einheit")), 1),
				R("th", J1, q(t(v)("rechnungswerk", "Preis")), 1),
				R("th", Y1, q(t(v)("rechnungswerk", "USt")), 1),
				l[2] ||= R("th", { class: "num" }, null, -1)
			])]), R("tbody", null, [(Z(!0), n(G, null, V(t(r).products, (e) => (Z(), n("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => d(e)
			}, [
				R("td", null, [J(q(e.name) + " ", 1), e.description ? (Z(), n("div", Z1, q(e.description), 1)) : N("", !0)]),
				R("td", null, q(e.defaultUnitLabel || t(v)("rechnungswerk", c(e.defaultUnitCode))), 1),
				R("td", Q1, q(t(ku)(e.defaultPriceE4)), 1),
				R("td", $1, q(t(ju)(e.defaultTaxRateBp)), 1),
				R("td", e0, [R("div", t0, [W(t(X), {
					variant: "tertiary",
					"aria-label": t(v)("rechnungswerk", "Löschen"),
					title: t(v)("rechnungswerk", "Löschen"),
					onClick: D((t) => p(e), ["stop"])
				}, {
					icon: _(() => [W(bd, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, X1))), 128))])])])) : N("", !0),
			W(U1, {
				open: i.value,
				product: a.value,
				saving: t(r).loading,
				onClose: l[0] ||= (e) => i.value = !1,
				onSave: f
			}, null, 8, [
				"open",
				"product",
				"saving"
			]),
			W(cp, {
				open: o.value !== null,
				name: t(v)("rechnungswerk", "Produkt löschen"),
				message: o.value ? t(v)("rechnungswerk", "„{name}“ wirklich löschen?", { name: o.value.name }) : "",
				confirmLabel: t(v)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: l[1] ||= (e) => o.value = null,
				onConfirm: m
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), r0 = {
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
}, i0 = ["aria-hidden", "aria-label"], a0 = [
	"fill",
	"width",
	"height"
], o0 = { key: 0 };
function s0(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon star-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", o0, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z" }, null, -1)], 8, a0))], 16, i0);
}
var c0 = /*#__PURE__*/ Q(r0, [["render", s0]]), l0 = { class: "snippet-modal" }, u0 = { class: "field" }, d0 = ["placeholder"], f0 = { class: "field-row" }, p0 = { class: "field" }, m0 = ["value"], h0 = { class: "field" }, g0 = ["value"], _0 = { class: "field" }, v0 = { class: "hint" }, y0 = { class: "actions" }, b0 = /*#__PURE__*/ Q(/* @__PURE__ */ K({
	__name: "TextSnippetEditModal",
	props: {
		open: { type: Boolean },
		snippet: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: r }) {
		let i = ["invoice", "quote"], a = ["opening", "closing"], o = e, s = r, c = b(null), l = De({
			label: "",
			docType: "invoice",
			slot: "opening",
			content: "",
			isDefault: !1
		}), u = z(() => o.snippet ? v("rechnungswerk", "Textbaustein bearbeiten") : v("rechnungswerk", "Textbaustein anlegen")), d = z(() => l.label.trim() !== "");
		A(() => o.open, (e) => {
			if (!e) return;
			let t = o.snippet;
			l.label = t?.label ?? "", l.docType = t?.docType ?? "invoice", l.slot = t?.slot ?? "opening", l.content = t?.content ?? "", l.isDefault = t?.isDefault ?? !1, Ue(() => c.value?.focus());
		}, { immediate: !0 });
		function f() {
			d.value && s("save", {
				label: l.label.trim(),
				docType: l.docType,
				slot: l.slot,
				content: l.content.trim() === "" ? null : l.content,
				isDefault: l.isDefault
			});
		}
		return (r, o) => e.open ? (Z(), B(t(Me), {
			key: 0,
			name: u.value,
			onKeydown: o[6] ||= x((e) => t(Hs)(e, () => r.$emit("close")), ["esc"]),
			onClose: o[7] ||= (e) => r.$emit("close")
		}, {
			default: _(() => [R("div", l0, [
				R("h2", null, q(u.value), 1),
				R("label", u0, [R("span", null, q(t(v)("rechnungswerk", "Name")) + " *", 1), w(R("input", {
					ref_key: "nameInput",
					ref: c,
					"onUpdate:modelValue": o[0] ||= (e) => l.label = e,
					class: "input",
					type: "text",
					placeholder: t(v)("rechnungswerk", "z. B. Neukunde, Mahnfreundlich")
				}, null, 8, d0), [[I, l.label]])]),
				R("div", f0, [R("label", p0, [R("span", null, q(t(v)("rechnungswerk", "Dokument")), 1), w(R("select", {
					"onUpdate:modelValue": o[1] ||= (e) => l.docType = e,
					class: "input"
				}, [(Z(), n(G, null, V(i, (e) => R("option", {
					key: e,
					value: e
				}, q(t(v)("rechnungswerk", t(gu)[e])), 9, m0)), 64))], 512), [[ee, l.docType]])]), R("label", h0, [R("span", null, q(t(v)("rechnungswerk", "Textbereich")), 1), w(R("select", {
					"onUpdate:modelValue": o[2] ||= (e) => l.slot = e,
					class: "input"
				}, [(Z(), n(G, null, V(a, (e) => R("option", {
					key: e,
					value: e
				}, q(t(v)("rechnungswerk", t(_u)[e])), 9, g0)), 64))], 512), [[ee, l.slot]])])]),
				R("label", _0, [R("span", null, q(t(v)("rechnungswerk", "Text")), 1), w(R("textarea", {
					"onUpdate:modelValue": o[3] ||= (e) => l.content = e,
					class: "input",
					rows: "6"
				}, null, 512), [[I, l.content]])]),
				W(t(Ke), {
					modelValue: l.isDefault,
					"onUpdate:modelValue": o[4] ||= (e) => l.isDefault = e
				}, {
					default: _(() => [J(q(t(v)("rechnungswerk", "Als Standard für neue Dokumente verwenden")), 1)]),
					_: 1
				}, 8, ["modelValue"]),
				R("p", v0, q(t(v)("rechnungswerk", "Der Standard-Baustein füllt neue Dokumente dieses Typs automatisch vor. Je Dokument und Textbereich gibt es genau einen Standard.")), 1),
				R("div", y0, [W(t(X), { onClick: o[5] ||= (e) => r.$emit("close") }, {
					default: _(() => [J(q(t(v)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), W(t(X), {
					variant: "primary",
					disabled: e.saving || !d.value,
					onClick: f
				}, {
					default: _(() => [J(q(t(v)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : N("", !0);
	}
}), [["__scopeId", "data-v-b60fbea6"]]), x0 = { class: "rw-view" }, S0 = { class: "rw-view__head" }, C0 = { class: "rw-muted rw-intro" }, w0 = {
	key: 2,
	class: "rw-snippet-groups"
}, T0 = { class: "rw-snippet-group__head" }, E0 = { class: "rw-table-wrap" }, D0 = { class: "rw-table" }, O0 = ["onClick"], k0 = {
	key: 0,
	class: "rw-muted rw-snippet-content"
}, A0 = { class: "rw-snippet-actions" }, j0 = { class: "rw-actions" }, M0 = /*#__PURE__*/ Q(/* @__PURE__ */ K({
	__name: "TextSnippetsView",
	setup(e) {
		let r = im(), i = ["invoice", "quote"], a = ["opening", "closing"], o = z(() => {
			let e = [];
			for (let t of i) for (let n of a) {
				let i = r.snippets.filter((e) => e.docType === t && e.slot === n).sort((e, t) => Number(t.isDefault) - Number(e.isDefault) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
				i.length > 0 && e.push({
					key: `${t}-${n}`,
					docType: t,
					slot: n,
					items: i
				});
			}
			return e;
		}), s = b(!1), c = b(null), l = b(null), u = b("");
		function d(e, t) {
			let n = e.message ?? t;
			u.value = n, console.error("[rechnungswerk] text-snippets:", e);
		}
		Xe(() => {
			r.fetchAll().catch((e) => d(e, v("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function f() {
			c.value = null, s.value = !0;
		}
		function p(e) {
			c.value = e, s.value = !0;
		}
		async function m(e) {
			if (!e.isDefault) {
				u.value = "";
				try {
					await r.update(e.id, { isDefault: !0 });
				} catch (e) {
					d(e, v("rechnungswerk", "Speichern fehlgeschlagen"));
				}
			}
		}
		async function h(e) {
			u.value = "";
			try {
				c.value ? await r.update(c.value.id, e) : await r.create(e), s.value = !1;
			} catch (e) {
				d(e, v("rechnungswerk", "Speichern fehlgeschlagen"));
			}
		}
		function g(e) {
			l.value = e;
		}
		async function y() {
			let e = l.value;
			if (l.value = null, e) {
				u.value = "";
				try {
					await r.remove(e.id);
				} catch (e) {
					d(e, v("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, i) => (Z(), n("div", x0, [
			R("div", S0, [R("h2", null, q(t(v)("rechnungswerk", "Textbausteine")), 1), W(t(X), {
				variant: "primary",
				onClick: f
			}, {
				icon: _(() => [W(kc, { size: 20 })]),
				default: _(() => [J(" " + q(t(v)("rechnungswerk", "Textbaustein anlegen")), 1)]),
				_: 1
			})]),
			R("p", C0, q(t(v)("rechnungswerk", "Pflege wiederverwendbare Anrede-/Einleitungs- und Schlusstexte – getrennt für Rechnungen und Angebote. Beim Anlegen eines Dokuments füllt der jeweilige Standard-Baustein die Texte vor; weitere Bausteine lassen sich im Editor per Klick einfügen.")), 1),
			u.value ? (Z(), B(t($), {
				key: 0,
				type: "error",
				text: u.value
			}, null, 8, ["text"])) : N("", !0),
			!t(r).loading && t(r).snippets.length === 0 ? (Z(), B(t(Le), {
				key: 1,
				name: t(v)("rechnungswerk", "Noch keine Textbausteine"),
				description: t(v)("rechnungswerk", "Lege wiederkehrende Einleitungs- und Schlusstexte an, um sie schnell in Dokumente zu übernehmen.")
			}, {
				icon: _(() => [W(po, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : t(r).snippets.length > 0 ? (Z(), n("div", w0, [(Z(!0), n(G, null, V(o.value, (e) => (Z(), n("section", {
				key: e.key,
				class: "rw-snippet-group"
			}, [R("h3", T0, [
				J(q(t(v)("rechnungswerk", t(gu)[e.docType])) + " ", 1),
				i[2] ||= R("span", { class: "rw-snippet-group__sep" }, "–", -1),
				J(" " + q(t(v)("rechnungswerk", t(_u)[e.slot])), 1)
			]), R("div", E0, [R("table", D0, [R("tbody", null, [(Z(!0), n(G, null, V(e.items, (e) => (Z(), n("tr", {
				key: e.id,
				class: "rw-row-clickable rw-snippet-row",
				onClick: (t) => p(e)
			}, [R("td", null, [R("strong", null, q(e.label), 1), e.content ? (Z(), n("div", k0, q(e.content), 1)) : N("", !0)]), R("td", A0, [R("div", j0, [W(t(X), {
				variant: "tertiary",
				"aria-label": e.isDefault ? t(v)("rechnungswerk", "Standard-Vorlage") : t(v)("rechnungswerk", "Als Standard festlegen"),
				title: e.isDefault ? t(v)("rechnungswerk", "Standard-Vorlage") : t(v)("rechnungswerk", "Als Standard festlegen"),
				onClick: D((t) => m(e), ["stop"])
			}, {
				icon: _(() => [e.isDefault ? (Z(), B(Ts, {
					key: 0,
					size: 20,
					class: "rw-star rw-star--active"
				})) : (Z(), B(c0, {
					key: 1,
					size: 20,
					class: "rw-star"
				}))]),
				_: 2
			}, 1032, [
				"aria-label",
				"title",
				"onClick"
			]), W(t(X), {
				variant: "tertiary",
				"aria-label": t(v)("rechnungswerk", "Löschen"),
				title: t(v)("rechnungswerk", "Löschen"),
				onClick: D((t) => g(e), ["stop"])
			}, {
				icon: _(() => [W(bd, { size: 20 })]),
				_: 1
			}, 8, [
				"aria-label",
				"title",
				"onClick"
			])])])], 8, O0))), 128))])])])]))), 128))])) : N("", !0),
			W(b0, {
				open: s.value,
				snippet: c.value,
				saving: t(r).loading,
				onClose: i[0] ||= (e) => s.value = !1,
				onSave: h
			}, null, 8, [
				"open",
				"snippet",
				"saving"
			]),
			W(cp, {
				open: l.value !== null,
				name: t(v)("rechnungswerk", "Textbaustein löschen"),
				message: l.value ? t(v)("rechnungswerk", "„{name}“ wirklich löschen?", { name: l.value.label }) : "",
				confirmLabel: t(v)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: i[1] ||= (e) => l.value = null,
				onConfirm: y
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-c438c8e2"]]), N0 = {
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
}, P0 = ["aria-hidden", "aria-label"], F0 = [
	"fill",
	"width",
	"height"
], I0 = { key: 0 };
function L0(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon account-arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", I0, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14" }, null, -1)], 8, F0))], 16, P0);
}
var R0 = /*#__PURE__*/ Q(N0, [["render", L0]]), z0 = { class: "customer-modal" }, B0 = { class: "form-section" }, V0 = { class: "row" }, H0 = { class: "field" }, U0 = { class: "field" }, W0 = { class: "row" }, G0 = { class: "field" }, K0 = { class: "field" }, q0 = { class: "hint" }, J0 = { class: "form-section" }, Y0 = { class: "field" }, X0 = ["placeholder"], Z0 = { class: "hint" }, Q0 = { class: "field" }, $0 = { class: "row" }, ev = { class: "field" }, tv = { class: "field" }, nv = { class: "row" }, rv = { class: "field" }, iv = { class: "form-section" }, av = { class: "row" }, ov = { class: "field" }, sv = { class: "field" }, cv = { class: "field" }, lv = { class: "form-section" }, uv = { class: "field" }, dv = { class: "row" }, fv = { class: "field" }, pv = { class: "field" }, mv = { class: "field" }, hv = { class: "form-section" }, gv = { class: "row" }, _v = { class: "field" }, vv = { class: "field" }, yv = { value: "" }, bv = ["value"], xv = { class: "field" }, Sv = { class: "actions" }, Cv = /*#__PURE__*/ Q(/* @__PURE__ */ K({
	__name: "CustomerEditModal",
	props: {
		open: { type: Boolean },
		customer: {},
		saving: { type: Boolean },
		takenNumbers: {},
		prefill: {}
	},
	emits: ["close", "save"],
	setup(e, { emit: r }) {
		let i = e, a = r, o = b(null), s = () => ({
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
		}), c = De(s()), l = b(""), u = b(""), d = z(() => i.customer ? v("rechnungswerk", "Kunde bearbeiten") : v("rechnungswerk", "Kunde anlegen")), f = z(() => {
			let e = c.customerNumber.trim().toLowerCase();
			return e !== "" && (i.takenNumbers ?? []).includes(e);
		}), p = z(() => c.customerNumber.trim() !== "" && c.name.trim() !== "" && !f.value);
		A(() => i.open, (e) => {
			if (!e) return;
			let t = i.customer;
			Object.assign(c, s()), t ? (c.customerNumber = t.customerNumber ?? "", c.name = t.name ?? "", c.vatId = t.vatId ?? "", c.supplierNumber = t.supplierNumber ?? "", c.addressAddition = t.addressAddition ?? "", c.address = t.address ?? "", c.postalCode = t.postalCode ?? "", c.city = t.city ?? "", c.country = t.country ?? "DE", c.contactPerson = t.contactPerson ?? "", c.phone = t.phone ?? "", c.email = t.email ?? "", c.bankAccountHolder = t.bankAccountHolder ?? "", c.iban = t.iban ?? "", c.bic = t.bic ?? "", c.bankName = t.bankName ?? "", c.note = t.note ?? "", l.value = t.defaultPaymentTermDays == null ? "" : String(t.defaultPaymentTermDays), u.value = t.defaultTaxRateBp == null ? "" : String(t.defaultTaxRateBp)) : i.prefill && Object.assign(c, {
				...s(),
				...m(i.prefill)
			}), Ue(() => o.value?.focus());
		}, { immediate: !0 });
		function m(e) {
			let t = {};
			for (let [n, r] of Object.entries(e)) typeof r == "string" && (t[n] = r);
			return t;
		}
		function h(e) {
			let t = e.trim();
			return t === "" ? null : t;
		}
		function g() {
			p.value && a("save", {
				customerNumber: c.customerNumber.trim(),
				name: c.name.trim(),
				vatId: h(c.vatId),
				supplierNumber: h(c.supplierNumber),
				addressAddition: h(c.addressAddition),
				address: h(c.address),
				postalCode: h(c.postalCode),
				city: h(c.city),
				country: c.country.trim() === "" ? "DE" : c.country.trim().toUpperCase(),
				contactPerson: h(c.contactPerson),
				phone: h(c.phone),
				email: h(c.email),
				bankAccountHolder: h(c.bankAccountHolder),
				iban: h(c.iban),
				bic: h(c.bic),
				bankName: h(c.bankName),
				defaultPaymentTermDays: String(l.value).trim() === "" ? null : Math.max(0, Number(l.value)),
				defaultTaxRateBp: u.value === "" ? null : Number(u.value),
				note: h(c.note)
			});
		}
		return (r, i) => e.open ? (Z(), B(t(Me), {
			key: 0,
			name: d.value,
			onKeydown: i[20] ||= x((e) => t(Hs)(e, () => r.$emit("close")), ["esc"]),
			onClose: i[21] ||= (e) => r.$emit("close")
		}, {
			default: _(() => [R("div", z0, [
				R("h2", null, q(d.value), 1),
				R("div", B0, [
					R("h3", null, q(t(v)("rechnungswerk", "Stammdaten")), 1),
					R("div", V0, [R("label", H0, [R("span", null, q(t(v)("rechnungswerk", "Kundennr.")) + " *", 1), w(R("input", {
						ref_key: "numberInput",
						ref: o,
						"onUpdate:modelValue": i[0] ||= (e) => c.customerNumber = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.customerNumber]])]), R("label", U0, [R("span", null, q(t(v)("rechnungswerk", "Name / Firma")) + " *", 1), w(R("input", {
						"onUpdate:modelValue": i[1] ||= (e) => c.name = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.name]])])]),
					f.value ? (Z(), B(t($), {
						key: 0,
						type: "error",
						text: t(v)("rechnungswerk", "Die Kundennummer {number} ist bereits vergeben. Bitte eine andere wählen.", { number: c.customerNumber.trim() })
					}, null, 8, ["text"])) : N("", !0),
					R("div", W0, [R("label", G0, [R("span", null, q(t(v)("rechnungswerk", "USt-IdNr.")), 1), w(R("input", {
						"onUpdate:modelValue": i[2] ||= (e) => c.vatId = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.vatId]])]), R("label", K0, [
						R("span", null, q(t(v)("rechnungswerk", "Lieferantennummer")), 1),
						w(R("input", {
							"onUpdate:modelValue": i[3] ||= (e) => c.supplierNumber = e,
							class: "input",
							type: "text"
						}, null, 512), [[I, c.supplierNumber]]),
						R("span", q0, q(t(v)("rechnungswerk", "Die Nummer, unter der dieser Kunde uns als Lieferanten führt. Erscheint auf Rechnung und Angebot und in der E-Rechnung.")), 1)
					])])
				]),
				R("div", J0, [
					R("h3", null, q(t(v)("rechnungswerk", "Anschrift")), 1),
					R("label", Y0, [
						R("span", null, q(t(v)("rechnungswerk", "Adresszusatz")), 1),
						w(R("input", {
							"onUpdate:modelValue": i[4] ||= (e) => c.addressAddition = e,
							class: "input",
							type: "text",
							placeholder: t(v)("rechnungswerk", "z. Hd. Frau Meyer, Gebäude B, c/o\xA0…")
						}, null, 8, X0), [[I, c.addressAddition]]),
						R("span", Z0, q(t(v)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					]),
					R("label", Q0, [R("span", null, q(t(v)("rechnungswerk", "Straße & Hausnummer")), 1), w(R("input", {
						"onUpdate:modelValue": i[5] ||= (e) => c.address = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.address]])]),
					R("div", $0, [R("label", ev, [R("span", null, q(t(v)("rechnungswerk", "PLZ")), 1), w(R("input", {
						"onUpdate:modelValue": i[6] ||= (e) => c.postalCode = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.postalCode]])]), R("label", tv, [R("span", null, q(t(v)("rechnungswerk", "Ort")), 1), w(R("input", {
						"onUpdate:modelValue": i[7] ||= (e) => c.city = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.city]])])]),
					R("div", nv, [R("label", rv, [R("span", null, q(t(v)("rechnungswerk", "Land")), 1), W(af, {
						modelValue: c.country,
						"onUpdate:modelValue": i[8] ||= (e) => c.country = e,
						selectClass: "input"
					}, null, 8, ["modelValue"])])])
				]),
				R("div", iv, [
					R("h3", null, q(t(v)("rechnungswerk", "Ansprechpartner & Kontakt")), 1),
					R("div", av, [R("label", ov, [R("span", null, q(t(v)("rechnungswerk", "Ansprechpartner")), 1), w(R("input", {
						"onUpdate:modelValue": i[9] ||= (e) => c.contactPerson = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.contactPerson]])]), R("label", sv, [R("span", null, q(t(v)("rechnungswerk", "Telefon")), 1), w(R("input", {
						"onUpdate:modelValue": i[10] ||= (e) => c.phone = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.phone]])])]),
					R("label", cv, [R("span", null, q(t(v)("rechnungswerk", "E-Mail (für Rechnungsversand)")), 1), w(R("input", {
						"onUpdate:modelValue": i[11] ||= (e) => c.email = e,
						class: "input",
						type: "email"
					}, null, 512), [[I, c.email]])])
				]),
				R("div", lv, [
					R("h3", null, q(t(v)("rechnungswerk", "Bankverbindung")), 1),
					R("label", uv, [R("span", null, q(t(v)("rechnungswerk", "Kontoinhaber")), 1), w(R("input", {
						"onUpdate:modelValue": i[12] ||= (e) => c.bankAccountHolder = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.bankAccountHolder]])]),
					R("div", dv, [R("label", fv, [R("span", null, q(t(v)("rechnungswerk", "IBAN")), 1), w(R("input", {
						"onUpdate:modelValue": i[13] ||= (e) => c.iban = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.iban]])]), R("label", pv, [R("span", null, q(t(v)("rechnungswerk", "BIC")), 1), w(R("input", {
						"onUpdate:modelValue": i[14] ||= (e) => c.bic = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.bic]])])]),
					R("label", mv, [R("span", null, q(t(v)("rechnungswerk", "Bank")), 1), w(R("input", {
						"onUpdate:modelValue": i[15] ||= (e) => c.bankName = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.bankName]])])
				]),
				R("div", hv, [
					R("h3", null, q(t(v)("rechnungswerk", "Vorgaben für neue Rechnungen")), 1),
					R("div", gv, [R("label", _v, [R("span", null, q(t(v)("rechnungswerk", "Zahlungsziel (Tage)")), 1), w(R("input", {
						"onUpdate:modelValue": i[16] ||= (e) => l.value = e,
						class: "input",
						type: "number",
						min: "0",
						inputmode: "numeric"
					}, null, 512), [[I, l.value]])]), R("label", vv, [R("span", null, q(t(v)("rechnungswerk", "Standard-Steuersatz")), 1), w(R("select", {
						"onUpdate:modelValue": i[17] ||= (e) => u.value = e,
						class: "input"
					}, [R("option", yv, q(t(v)("rechnungswerk", "— keine Vorgabe —")), 1), (Z(!0), n(G, null, V(t(mu), (e) => (Z(), n("option", {
						key: e,
						value: String(e)
					}, q(t(ju)(e)), 9, bv))), 128))], 512), [[ee, u.value]])])]),
					R("label", xv, [R("span", null, q(t(v)("rechnungswerk", "Notiz (intern, nicht auf der Rechnung)")), 1), w(R("textarea", {
						"onUpdate:modelValue": i[18] ||= (e) => c.note = e,
						class: "input",
						rows: "2"
					}, null, 512), [[I, c.note]])])
				]),
				R("div", Sv, [W(t(X), { onClick: i[19] ||= (e) => r.$emit("close") }, {
					default: _(() => [J(q(t(v)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), W(t(X), {
					variant: "primary",
					disabled: e.saving || !p.value,
					onClick: g
				}, {
					default: _(() => [J(q(t(v)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : N("", !0);
	}
}), [["__scopeId", "data-v-08ba9aae"]]), wv = { class: "rw-view" }, Tv = { class: "rw-view__head" }, Ev = { class: "rw-view__actions" }, Dv = {
	key: 2,
	class: "rw-table-wrap"
}, Ov = { class: "rw-table" }, kv = ["onClick"], Av = { class: "rw-muted" }, jv = {
	key: 0,
	class: "rw-muted"
}, Mv = { class: "rw-col-actions" }, Nv = { class: "rw-actions" }, Pv = { class: "rw-import" }, Fv = { class: "rw-muted" }, Iv = /*#__PURE__*/ Q(/* @__PURE__ */ K({
	__name: "CustomersView",
	setup(e) {
		let r = uf(), i = b(!1), a = b(null), o = b(null), s = b(null), c = b(!1), l = b(""), u = b(""), d = b(!1), f = z(() => r.customers.filter((e) => e.id !== a.value?.id).map((e) => e.customerNumber.trim().toLowerCase()));
		function p(e, t) {
			u.value = e.message ?? t, console.error("[rechnungswerk] customers:", e);
		}
		Xe(() => {
			r.fetchAll().catch((e) => p(e, v("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function m() {
			a.value = null, o.value = null, i.value = !0;
		}
		function h(e) {
			a.value = e, o.value = null, i.value = !0;
		}
		function g() {
			l.value = "", c.value = !0;
		}
		function y(e) {
			c.value = !1, a.value = null, o.value = {
				name: e.name,
				email: e.email || null,
				phone: e.phone || null,
				address: e.address || null,
				postalCode: e.postalCode || null,
				city: e.city || null,
				country: e.country || "DE"
			}, i.value = !0;
		}
		async function S(e) {
			u.value = "", d.value = !0;
			try {
				a.value ? await r.update(a.value.id, e) : await r.create(e), i.value = !1, o.value = null;
			} catch (e) {
				p(e, v("rechnungswerk", "Speichern fehlgeschlagen"));
			} finally {
				d.value = !1;
			}
		}
		function C(e) {
			s.value = e;
		}
		async function ee() {
			let e = s.value;
			if (s.value = null, e) {
				u.value = "";
				try {
					await r.remove(e.id);
				} catch (e) {
					p(e, v("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, p) => (Z(), n("div", wv, [
			R("div", Tv, [R("h2", null, q(t(v)("rechnungswerk", "Kunden")), 1), R("div", Ev, [W(t(X), { onClick: g }, {
				icon: _(() => [W(R0, { size: 20 })]),
				default: _(() => [J(" " + q(t(v)("rechnungswerk", "Aus Kontakten importieren")), 1)]),
				_: 1
			}), W(t(X), {
				variant: "primary",
				onClick: m
			}, {
				icon: _(() => [W(kc, { size: 20 })]),
				default: _(() => [J(" " + q(t(v)("rechnungswerk", "Neuer Kunde")), 1)]),
				_: 1
			})])]),
			u.value ? (Z(), B(t($), {
				key: 0,
				type: "error",
				text: u.value
			}, null, 8, ["text"])) : N("", !0),
			!t(r).loading && t(r).customers.length === 0 ? (Z(), B(t(Le), {
				key: 1,
				name: t(v)("rechnungswerk", "Noch keine Kunden"),
				description: t(v)("rechnungswerk", "Lege Kunden an oder übernimm sie aus deinen Nextcloud-Kontakten, um sie schnell in Rechnungen auszuwählen.")
			}, {
				icon: _(() => [W(eo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : t(r).customers.length > 0 ? (Z(), n("div", Dv, [R("table", Ov, [R("thead", null, [R("tr", null, [
				R("th", null, q(t(v)("rechnungswerk", "Kundennr.")), 1),
				R("th", null, q(t(v)("rechnungswerk", "Kunde")), 1),
				R("th", null, q(t(v)("rechnungswerk", "Ort")), 1),
				p[5] ||= R("th", { class: "num" }, null, -1)
			])]), R("tbody", null, [(Z(!0), n(G, null, V(t(r).customers, (e) => (Z(), n("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => h(e)
			}, [
				R("td", Av, q(e.customerNumber), 1),
				R("td", null, [J(q(e.name) + " ", 1), e.contactPerson || e.vatId ? (Z(), n("div", jv, q([e.contactPerson, e.vatId].filter(Boolean).join(" · ")), 1)) : N("", !0)]),
				R("td", null, q([e.postalCode, e.city].filter(Boolean).join(" ")), 1),
				R("td", Mv, [R("div", Nv, [W(t(X), {
					variant: "tertiary",
					"aria-label": t(v)("rechnungswerk", "Löschen"),
					title: t(v)("rechnungswerk", "Löschen"),
					onClick: D((t) => C(e), ["stop"])
				}, {
					icon: _(() => [W(bd, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, kv))), 128))])])])) : N("", !0),
			W(Cv, {
				open: i.value,
				customer: a.value,
				saving: d.value,
				takenNumbers: f.value,
				prefill: o.value,
				onClose: p[0] ||= (e) => i.value = !1,
				onSave: S
			}, null, 8, [
				"open",
				"customer",
				"saving",
				"takenNumbers",
				"prefill"
			]),
			c.value ? (Z(), B(t(Me), {
				key: 3,
				name: t(v)("rechnungswerk", "Aus Nextcloud-Kontakten übernehmen"),
				onKeydown: p[2] ||= x((e) => t(Hs)(e, () => c.value = !1), ["esc"]),
				onClose: p[3] ||= (e) => c.value = !1
			}, {
				default: _(() => [R("div", Pv, [R("p", Fv, q(t(v)("rechnungswerk", "Einmaliger Import als Kopie – danach ist der Kunde unabhängig in RechnungsWerk. Kein automatischer Abgleich.")), 1), W(Qd, {
					modelValue: l.value,
					"onUpdate:modelValue": p[1] ||= (e) => l.value = e,
					onSelect: y
				}, null, 8, ["modelValue"])])]),
				_: 1
			}, 8, ["name"])) : N("", !0),
			W(cp, {
				open: s.value !== null,
				name: t(v)("rechnungswerk", "Kunde löschen"),
				message: s.value ? t(v)("rechnungswerk", "„{name}“ wirklich löschen?", { name: s.value.name }) : "",
				confirmLabel: t(v)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: p[4] ||= (e) => s.value = null,
				onConfirm: ee
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-1eff74a5"]]), Lv = {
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
}, Rv = ["aria-hidden", "aria-label"], zv = [
	"fill",
	"width",
	"height"
], Bv = { key: 0 };
function Vv(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon content-save-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Bv, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z" }, null, -1)], 8, zv))], 16, Rv);
}
var Hv = /*#__PURE__*/ Q(Lv, [["render", Vv]]), Uv = {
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
}, Wv = ["aria-hidden", "aria-label"], Gv = [
	"fill",
	"width",
	"height"
], Kv = { key: 0 };
function qv(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Kv, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" }, null, -1)], 8, Gv))], 16, Wv);
}
var Jv = /*#__PURE__*/ Q(Uv, [["render", qv]]), Yv = {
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
}, Xv = ["aria-hidden", "aria-label"], Zv = [
	"fill",
	"width",
	"height"
], Qv = { key: 0 };
function $v(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon card-account-details-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", Qv, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M2,3H22C23.05,3 24,3.95 24,5V19C24,20.05 23.05,21 22,21H2C0.95,21 0,20.05 0,19V5C0,3.95 0.95,3 2,3M14,6V7H22V6H14M14,8V9H21.5L22,9V8H14M14,10V11H21V10H14M8,13.91C6,13.91 2,15 2,17V18H14V17C14,15 10,13.91 8,13.91M8,6A3,3 0 0,0 5,9A3,3 0 0,0 8,12A3,3 0 0,0 11,9A3,3 0 0,0 8,6Z" }, null, -1)], 8, Zv))], 16, Xv);
}
var ey = /*#__PURE__*/ Q(Yv, [["render", $v]]), ty = ["aria-label"], ny = { class: "rw-subnav__group" }, ry = ["aria-current", "onClick"], iy = /* @__PURE__ */ K({
	__name: "RwSettingsNav",
	props: {
		groups: {},
		modelValue: {},
		ariaLabel: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: r }) {
		let i = r;
		return (r, a) => (Z(), n("nav", {
			class: "rw-subnav",
			"aria-label": e.ariaLabel || t(v)("rechnungswerk", "Bereiche")
		}, [(Z(!0), n(G, null, V(e.groups, (t) => (Z(), n(G, { key: t.label }, [R("div", ny, q(t.label), 1), (Z(!0), n(G, null, V(t.items, (t) => (Z(), n("button", {
			key: t.key,
			type: "button",
			class: H(["rw-subnav__item", { "rw-subnav__item--active": e.modelValue === t.key }]),
			"aria-current": e.modelValue === t.key ? "page" : void 0,
			onClick: (e) => i("update:modelValue", t.key)
		}, [(Z(), B(jt(t.icon), { size: 18 })), J(" " + q(t.label), 1)], 10, ry))), 128))], 64))), 128))], 8, ty));
	}
}), ay = { class: "rw-view rw-view--narrow" }, oy = { class: "rw-mysettings-title" }, sy = {
	key: 1,
	class: "rw-settingspage"
}, cy = { class: "rw-settingspage__content" }, ly = { class: "rw-section" }, uy = { class: "rw-hint" }, dy = { class: "rw-form-row" }, fy = { class: "rw-field" }, py = { class: "rw-field" }, my = { class: "rw-field" }, hy = { class: "rw-mysettings-actions" }, gy = /*#__PURE__*/ Q(/* @__PURE__ */ K({
	__name: "MyContactView",
	setup(e) {
		let r = b(null), i = b(""), a = b(""), o = b(!1), s = b("ansprechpartner"), c = [{
			label: v("rechnungswerk", "Persönlich"),
			items: [{
				key: "ansprechpartner",
				label: v("rechnungswerk", "Ansprechpartner"),
				icon: ey
			}]
		}];
		Xe(async () => {
			try {
				r.value = await am();
			} catch (e) {
				i.value = e.message ?? v("rechnungswerk", "Laden fehlgeschlagen");
			}
		});
		async function l() {
			i.value = "";
			try {
				let e = await Kd();
				r.value = {
					person: e.person,
					phone: e.phone,
					email: e.email
				};
			} catch (e) {
				i.value = e.message ?? v("rechnungswerk", "Nextcloud-Konto konnte nicht geladen werden.");
			}
		}
		async function u() {
			if (r.value) {
				i.value = "", a.value = "", o.value = !0;
				try {
					r.value = await om(r.value), a.value = v("rechnungswerk", "Gespeichert.");
				} catch (e) {
					i.value = e.message ?? v("rechnungswerk", "Speichern fehlgeschlagen");
				} finally {
					o.value = !1;
				}
			}
		}
		return (e, d) => (Z(), n("div", ay, [
			R("h2", oy, q(t(v)("rechnungswerk", "Einstellungen")), 1),
			i.value ? (Z(), B(t($), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : N("", !0),
			r.value ? (Z(), n("div", sy, [W(iy, {
				groups: c,
				modelValue: s.value,
				ariaLabel: t(v)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": d[0] ||= (e) => s.value = e
			}, null, 8, ["modelValue", "ariaLabel"]), R("div", cy, [w(R("section", ly, [
				R("h3", null, q(t(v)("rechnungswerk", "Ansprechpartner")), 1),
				R("p", uy, q(t(v)("rechnungswerk", "Diese Kontaktdaten füllen deine neuen Rechnungen automatisch vor (nur für dich). Ohne Angabe greift der zentrale Firmenkontakt. Pro Rechnung bleibt eine Änderung möglich.")), 1),
				a.value ? (Z(), B(t($), {
					key: 0,
					type: "success",
					text: a.value
				}, null, 8, ["text"])) : N("", !0),
				R("div", dy, [
					R("label", fy, [R("span", null, q(t(v)("rechnungswerk", "Name")), 1), w(R("input", {
						"onUpdate:modelValue": d[1] ||= (e) => r.value.person = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, r.value.person]])]),
					R("label", py, [R("span", null, q(t(v)("rechnungswerk", "Telefon")), 1), w(R("input", {
						"onUpdate:modelValue": d[2] ||= (e) => r.value.phone = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, r.value.phone]])]),
					R("label", my, [R("span", null, q(t(v)("rechnungswerk", "E-Mail")), 1), w(R("input", {
						"onUpdate:modelValue": d[3] ||= (e) => r.value.email = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[I, r.value.email]])])
				]),
				R("div", hy, [W(t(X), {
					variant: "primary",
					disabled: o.value,
					onClick: u
				}, {
					icon: _(() => [W(Hv, { size: 20 })]),
					default: _(() => [J(" " + q(t(v)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"]), W(t(X), {
					variant: "tertiary",
					onClick: l
				}, {
					icon: _(() => [W(Jv, { size: 20 })]),
					default: _(() => [J(" " + q(t(v)("rechnungswerk", "Aus meinem Nextcloud-Konto übernehmen")), 1)]),
					_: 1
				})])
			], 512), [[L, s.value === "ansprechpartner"]])])])) : N("", !0)
		]));
	}
}), [["__scopeId", "data-v-6da4b43c"]]);
// node_modules/@nextcloud/vue/dist/functions/dialog/index.mjs
function _y(e, t = {}, n = {}) {
	let { container: r } = n;
	"container" in t && typeof t.container == "string" && (r ??= t.container);
	let i = (typeof r == "string" && document.querySelector(r) || document.body).appendChild(document.createElement("div"));
	return new Promise((n, r) => {
		let a = s(e, {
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
// node_modules/@nextcloud/dialogs/dist/index.mjs
var vy = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-move\" viewBox=\"0 0 24 24\"><path d=\"M14,18V15H10V11H14V8L19,13M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z\" /></svg>", yy = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-multiple\" viewBox=\"0 0 24 24\"><path d=\"M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z\" /></svg>", by = class extends Error {}, xy = class {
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
		let { default: e } = await import("./FilePicker-qWi4RBGN-D8xLnsm_.chunk.mjs"), t = await _y(e, {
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
		if (!Array.isArray(t) || t.length === 0) throw new by("FilePicker: No nodes selected");
		return t;
	}
	async pick() {
		let e = await this.pickNodes();
		return this.multiSelect ? e.map((e) => e.path) : e[0]?.path ?? "/";
	}
}, Sy = class {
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
		return typeof this.buttons == "function" && (ze.warn("FilePicker buttons were set to factory, now overwritten with button object."), this.buttons = []), this.buttons.push(e), this;
	}
	setButtonFactory(e) {
		return this.buttons = e, this;
	}
	setType(e) {
		return this.buttons = (t, n) => {
			let r = [], i = t[0]?.displayname || St(n);
			if (e === 1) {
				let e = He("Choose");
				t.length === 1 ? e = He("Choose {file}", { file: i }) : this.multiSelect && (e = st("Choose %n file", "Choose %n files", t.length)), r.push({
					callback: () => {},
					label: e,
					variant: "primary"
				});
			}
			return (e === 4 || e === 3) && r.push({
				callback: () => {},
				label: i ? He("Copy to {target}", { target: i }) : He("Copy"),
				icon: yy,
				variant: e === 3 ? "primary" : "secondary"
			}), (e === 4 || e === 2) && r.push({
				callback: () => {},
				label: i ? He("Move to {target}", { target: i }) : He("Move"),
				icon: vy,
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
		return new xy(this.title, this.multiSelect, this.mimeTypeFilter, this.directoriesAllowed, this.noMenu, this.buttons, this.path, this.filter, this.canPick, this.container, this.disabledNavigation);
	}
};
function Cy(e) {
	return new Sy(e);
}
// node_modules/@ckpack/vue-color/libs/style-inject.es-746bb8ed.js
function wy(e, t) {
	t === void 0 && (t = {});
	var n = t.insertAt;
	if (e && typeof document < "u") {
		var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
		i.type = "text/css", n === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = e : i.appendChild(document.createTextNode(e));
	}
}
// node_modules/@ckpack/vue-color/libs/utils/compoent.js
var Ty = function(e, t) {
	let { componentPrefix: n = "" } = t || {};
	e.component(`${n}${this.name}`, this);
}, Ey = {}, Dy = {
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
		return { "background-image": `url(${ky(this.white, this.grey, this.size)})` };
	} }
};
function Oy(e, t, n) {
	if (typeof document > "u") return null;
	let r = document.createElement("canvas");
	r.width = r.height = n * 2;
	let i = r.getContext("2d");
	return i ? (i.fillStyle = e, i.fillRect(0, 0, r.width, r.height), i.fillStyle = t, i.fillRect(0, 0, n, n), i.translate(n, n), i.fillRect(0, 0, n, n), r.toDataURL()) : null;
}
function ky(e, t, n) {
	let r = `${e},${t},${n}`;
	if (Ey[r]) return Ey[r];
	let i = Oy(e, t, n);
	return Ey[r] = i, i;
}
wy(".vc-checkerboard{background-size:contain;bottom:0;left:0;position:absolute;right:0;top:0}"), Dy.render = function(e, t, r, i, a, o) {
	return Z(), n("div", {
		class: "vc-checkerboard",
		style: pt(o.bgStyle)
	}, null, 4);
}, Dy.__file = "src/components/checkboard/checkboard.vue", Dy.install = Ty;
// node_modules/@ckpack/vue-color/libs/components/alpha/index.js
var Ay = {
	name: "Alpha",
	components: { Checkboard: Dy },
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
}, jy = { class: "vc-alpha" }, My = { class: "vc-alpha-checkboard-wrap" }, Ny = [/* @__PURE__ */ R("div", { class: "vc-alpha-picker" }, null, -1)];
wy(".vc-alpha,.vc-alpha-checkboard-wrap{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-checkboard-wrap{overflow:hidden}.vc-alpha-gradient{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-container{cursor:pointer;height:100%;margin:0 3px;position:relative;z-index:2}.vc-alpha-pointer{position:absolute;z-index:2}.vc-alpha-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), Ay.render = function(e, t, r, i, a, o) {
	let s = F("Checkboard");
	return Z(), n("div", jy, [
		R("div", My, [W(s)]),
		R("div", {
			class: "vc-alpha-gradient",
			style: pt({ background: o.gradientColor })
		}, null, 4),
		R("div", {
			ref: "container",
			class: "vc-alpha-container",
			onMousedown: t[0] ||= (...e) => o.handleMouseDown && o.handleMouseDown(...e),
			onTouchmove: t[1] ||= (...e) => o.handleChange && o.handleChange(...e),
			onTouchstart: t[2] ||= (...e) => o.handleChange && o.handleChange(...e)
		}, [R("div", {
			class: "vc-alpha-pointer",
			style: pt({ left: `${o.colors.a * 100}%` })
		}, Ny, 4)], 544)
	]);
}, Ay.__file = "src/components/alpha/alpha.vue", Ay.install = Ty;
// node_modules/@ctrl/tinycolor/dist/module/util.js
function Py(e, t) {
	Iy(e) && (e = "100%");
	var n = Ly(e);
	return e = t === 360 ? e : Math.min(t, Math.max(0, parseFloat(e))), n && (e = parseInt(String(e * t), 10) / 100), Math.abs(e - t) < 1e-6 ? 1 : (e = t === 360 ? (e < 0 ? e % t + t : e % t) / parseFloat(String(t)) : e % t / parseFloat(String(t)), e);
}
function Fy(e) {
	return Math.min(1, Math.max(0, e));
}
function Iy(e) {
	return typeof e == "string" && e.indexOf(".") !== -1 && parseFloat(e) === 1;
}
function Ly(e) {
	return typeof e == "string" && e.indexOf("%") !== -1;
}
function Ry(e) {
	return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e;
}
function zy(e) {
	return e <= 1 ? `${Number(e) * 100}%` : e;
}
function By(e) {
	return e.length === 1 ? "0" + e : String(e);
}
// node_modules/@ctrl/tinycolor/dist/module/conversion.js
function Vy(e, t, n) {
	return {
		r: Py(e, 255) * 255,
		g: Py(t, 255) * 255,
		b: Py(n, 255) * 255
	};
}
function Hy(e, t, n) {
	e = Py(e, 255), t = Py(t, 255), n = Py(n, 255);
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
function Uy(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * (6 * n) : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function Wy(e, t, n) {
	var r, i, a;
	if (e = Py(e, 360), t = Py(t, 100), n = Py(n, 100), t === 0) i = n, a = n, r = n;
	else {
		var o = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - o;
		r = Uy(s, o, e + 1 / 3), i = Uy(s, o, e), a = Uy(s, o, e - 1 / 3);
	}
	return {
		r: r * 255,
		g: i * 255,
		b: a * 255
	};
}
function Gy(e, t, n) {
	e = Py(e, 255), t = Py(t, 255), n = Py(n, 255);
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
function Ky(e, t, n) {
	e = Py(e, 360) * 6, t = Py(t, 100), n = Py(n, 100);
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
function qy(e, t, n, r) {
	var i = [
		By(Math.round(e).toString(16)),
		By(Math.round(t).toString(16)),
		By(Math.round(n).toString(16))
	];
	return r && i[0].startsWith(i[0].charAt(1)) && i[1].startsWith(i[1].charAt(1)) && i[2].startsWith(i[2].charAt(1)) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) : i.join("");
}
function Jy(e, t, n, r, i) {
	var a = [
		By(Math.round(e).toString(16)),
		By(Math.round(t).toString(16)),
		By(Math.round(n).toString(16)),
		By(Yy(r))
	];
	return i && a[0].startsWith(a[0].charAt(1)) && a[1].startsWith(a[1].charAt(1)) && a[2].startsWith(a[2].charAt(1)) && a[3].startsWith(a[3].charAt(1)) ? a[0].charAt(0) + a[1].charAt(0) + a[2].charAt(0) + a[3].charAt(0) : a.join("");
}
function Yy(e) {
	return Math.round(parseFloat(e) * 255).toString(16);
}
function Xy(e) {
	return Zy(e) / 255;
}
function Zy(e) {
	return parseInt(e, 16);
}
function Qy(e) {
	return {
		r: e >> 16,
		g: (e & 65280) >> 8,
		b: e & 255
	};
}
// node_modules/@ctrl/tinycolor/dist/module/css-color-names.js
var $y = {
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
function e2(e) {
	var t = {
		r: 0,
		g: 0,
		b: 0
	}, n = 1, r = null, i = null, a = null, o = !1, s = !1;
	return typeof e == "string" && (e = a2(e)), typeof e == "object" && (o2(e.r) && o2(e.g) && o2(e.b) ? (t = Vy(e.r, e.g, e.b), o = !0, s = String(e.r).substr(-1) === "%" ? "prgb" : "rgb") : o2(e.h) && o2(e.s) && o2(e.v) ? (r = zy(e.s), i = zy(e.v), t = Ky(e.h, r, i), o = !0, s = "hsv") : o2(e.h) && o2(e.s) && o2(e.l) && (r = zy(e.s), a = zy(e.l), t = Wy(e.h, r, a), o = !0, s = "hsl"), Object.prototype.hasOwnProperty.call(e, "a") && (n = e.a)), n = Ry(n), {
		ok: o,
		format: e.format || s,
		r: Math.min(255, Math.max(t.r, 0)),
		g: Math.min(255, Math.max(t.g, 0)),
		b: Math.min(255, Math.max(t.b, 0)),
		a: n
	};
}
var t2 = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)", n2 = `[\\s|\\(]+(${t2})[,|\\s]+(${t2})[,|\\s]+(${t2})\\s*\\)?`, r2 = `[\\s|\\(]+(${t2})[,|\\s]+(${t2})[,|\\s]+(${t2})[,|\\s]+(${t2})\\s*\\)?`, i2 = {
	CSS_UNIT: new RegExp(t2),
	rgb: RegExp("rgb" + n2),
	rgba: RegExp("rgba" + r2),
	hsl: RegExp("hsl" + n2),
	hsla: RegExp("hsla" + r2),
	hsv: RegExp("hsv" + n2),
	hsva: RegExp("hsva" + r2),
	hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
	hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
};
function a2(e) {
	if (e = e.trim().toLowerCase(), e.length === 0) return !1;
	var t = !1;
	if ($y[e]) e = $y[e], t = !0;
	else if (e === "transparent") return {
		r: 0,
		g: 0,
		b: 0,
		a: 0,
		format: "name"
	};
	var n = i2.rgb.exec(e);
	return n ? {
		r: n[1],
		g: n[2],
		b: n[3]
	} : (n = i2.rgba.exec(e), n ? {
		r: n[1],
		g: n[2],
		b: n[3],
		a: n[4]
	} : (n = i2.hsl.exec(e), n ? {
		h: n[1],
		s: n[2],
		l: n[3]
	} : (n = i2.hsla.exec(e), n ? {
		h: n[1],
		s: n[2],
		l: n[3],
		a: n[4]
	} : (n = i2.hsv.exec(e), n ? {
		h: n[1],
		s: n[2],
		v: n[3]
	} : (n = i2.hsva.exec(e), n ? {
		h: n[1],
		s: n[2],
		v: n[3],
		a: n[4]
	} : (n = i2.hex8.exec(e), n ? {
		r: Zy(n[1]),
		g: Zy(n[2]),
		b: Zy(n[3]),
		a: Xy(n[4]),
		format: t ? "name" : "hex8"
	} : (n = i2.hex6.exec(e), n ? {
		r: Zy(n[1]),
		g: Zy(n[2]),
		b: Zy(n[3]),
		format: t ? "name" : "hex"
	} : (n = i2.hex4.exec(e), n ? {
		r: Zy(n[1] + n[1]),
		g: Zy(n[2] + n[2]),
		b: Zy(n[3] + n[3]),
		a: Xy(n[4] + n[4]),
		format: t ? "name" : "hex8"
	} : (n = i2.hex3.exec(e), n ? {
		r: Zy(n[1] + n[1]),
		g: Zy(n[2] + n[2]),
		b: Zy(n[3] + n[3]),
		format: t ? "name" : "hex"
	} : !1)))))))));
}
function o2(e) {
	return !!i2.CSS_UNIT.exec(String(e));
}
// node_modules/@ctrl/tinycolor/dist/module/index.js
var s2 = function() {
	function e(t, n) {
		if (t === void 0 && (t = ""), n === void 0 && (n = {}), t instanceof e) return t;
		typeof t == "number" && (t = Qy(t)), this.originalInput = t;
		var r = e2(t);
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
		return this.a = Ry(e), this.roundA = Math.round(100 * this.a) / 100, this;
	}, e.prototype.isMonochrome = function() {
		return this.toHsl().s === 0;
	}, e.prototype.toHsv = function() {
		var e = Gy(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			v: e.v,
			a: this.a
		};
	}, e.prototype.toHsvString = function() {
		var e = Gy(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.v * 100);
		return this.a === 1 ? `hsv(${t}, ${n}%, ${r}%)` : `hsva(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHsl = function() {
		var e = Hy(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			l: e.l,
			a: this.a
		};
	}, e.prototype.toHslString = function() {
		var e = Hy(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.l * 100);
		return this.a === 1 ? `hsl(${t}, ${n}%, ${r}%)` : `hsla(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHex = function(e) {
		return e === void 0 && (e = !1), qy(this.r, this.g, this.b, e);
	}, e.prototype.toHexString = function(e) {
		return e === void 0 && (e = !1), "#" + this.toHex(e);
	}, e.prototype.toHex8 = function(e) {
		return e === void 0 && (e = !1), Jy(this.r, this.g, this.b, this.a, e);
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
			return `${Math.round(Py(e, 255) * 100)}%`;
		};
		return {
			r: e(this.r),
			g: e(this.g),
			b: e(this.b),
			a: this.a
		};
	}, e.prototype.toPercentageRgbString = function() {
		var e = function(e) {
			return Math.round(Py(e, 255) * 100);
		};
		return this.a === 1 ? `rgb(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%)` : `rgba(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%, ${this.roundA})`;
	}, e.prototype.toName = function() {
		if (this.a === 0) return "transparent";
		if (this.a < 1) return !1;
		for (var e = "#" + qy(this.r, this.g, this.b, !1), t = 0, n = Object.entries($y); t < n.length; t++) {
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
		return n.l += t / 100, n.l = Fy(n.l), new e(n);
	}, e.prototype.brighten = function(t) {
		t === void 0 && (t = 10);
		var n = this.toRgb();
		return n.r = Math.max(0, Math.min(255, n.r - Math.round(255 * -(t / 100)))), n.g = Math.max(0, Math.min(255, n.g - Math.round(255 * -(t / 100)))), n.b = Math.max(0, Math.min(255, n.b - Math.round(255 * -(t / 100)))), new e(n);
	}, e.prototype.darken = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.l -= t / 100, n.l = Fy(n.l), new e(n);
	}, e.prototype.tint = function(e) {
		return e === void 0 && (e = 10), this.mix("white", e);
	}, e.prototype.shade = function(e) {
		return e === void 0 && (e = 10), this.mix("black", e);
	}, e.prototype.desaturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s -= t / 100, n.s = Fy(n.s), new e(n);
	}, e.prototype.saturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s += t / 100, n.s = Fy(n.s), new e(n);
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
function c2(...e) {
	return new s2(...e);
}
function l2(e, t) {
	let n = e && e.a, r;
	r = e && e.hsl ? c2(e.hsl) : e && e.hex && e.hex.length > 0 ? c2(e.hex) : e && e.hsv ? c2(e.hsv) : e && e.rgba ? c2(e.rgba) : e && e.rgb ? c2(e.rgb) : c2(e), r && (r._a === void 0 || r._a === null) && r.setAlpha(n || r.getAlpha());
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
var u2 = {
	model: {
		prop: "modelValue",
		event: "update:modelValue"
	},
	props: ["modelValue"],
	data() {
		return { val: l2(this.modelValue) };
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
		this.val = l2(e);
	} },
	methods: {
		colorChange(e, t) {
			this.oldHue = this.colors.hsl.h, this.colors = l2(e, t || this.oldHue);
		},
		isValidHex(e) {
			return c2(e).isValid;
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
			return c2(e).getAlpha() === 0;
		}
	}
}, d2 = {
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
}, f2 = { class: "vc-editable-input" }, p2 = ["aria-labelledby"], m2 = ["id", "for"], h2 = { class: "vc-input__desc" };
wy(".vc-editable-input{position:relative}.vc-input__input{border:0;outline:none;padding:0}.vc-input__label{text-transform:capitalize}"), d2.render = function(e, t, r, i, a, o) {
	return Z(), n("div", f2, [
		w(R("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.val = e,
			"aria-labelledby": o.labelId,
			class: "vc-input__input",
			onKeydown: t[1] ||= (...e) => o.handleKeyDown && o.handleKeyDown(...e),
			onInput: t[2] ||= (...e) => o.update && o.update(...e)
		}, null, 40, p2), [[I, o.val]]),
		R("span", {
			id: o.labelId,
			for: r.label,
			class: "vc-input__label"
		}, q(o.labelSpanText), 9, m2),
		R("span", h2, q(r.desc), 1)
	]);
}, d2.__file = "src/components/editable-input/editable-input.vue", d2.install = Ty;
// node_modules/@ckpack/vue-color/libs/utils/utils.js
function g2(e, t, n) {
	return t < n ? e < t ? t : e > n ? n : e : e < n ? n : e > t ? t : e;
}
// node_modules/@ckpack/vue-color/libs/components/saturation/index.js
var _2 = {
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
			let r = n.clientWidth, i = n.clientHeight, a = n.getBoundingClientRect().left + window.pageXOffset, o = n.getBoundingClientRect().top + window.pageYOffset, s = e.pageX || (e.touches ? e.touches[0].pageX : 0), c = e.pageY || (e.touches ? e.touches[0].pageY : 0), l = g2(s - a, 0, r), u = g2(c - o, 0, i), d = l / r, f = g2(-(u / i) + 1, 0, 1);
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
}, v2 = /*#__PURE__*/ R("div", { class: "vc-saturation--white" }, null, -1), y2 = /*#__PURE__*/ R("div", { class: "vc-saturation--black" }, null, -1), b2 = [/* @__PURE__ */ R("div", { class: "vc-saturation-circle" }, null, -1)];
wy(".vc-saturation,.vc-saturation--black,.vc-saturation--white{bottom:0;cursor:pointer;left:0;position:absolute;right:0;top:0}.vc-saturation--white{background:linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.vc-saturation--black{background:linear-gradient(0deg,#000,transparent)}.vc-saturation-pointer{cursor:pointer;position:absolute}.vc-saturation-circle{border-radius:50%;box-shadow:0 0 0 1.5px #fff,inset 0 0 1px 1px rgba(0,0,0,.3),0 0 1px 2px rgba(0,0,0,.4);cursor:head;height:4px;transform:translate(-2px,-2px);width:4px}"), _2.render = function(e, t, r, i, a, o) {
	return Z(), n("div", {
		ref: "container",
		class: "vc-saturation",
		style: pt({ background: o.bgColor }),
		onMousedown: t[0] ||= (...e) => o.handleMouseDown && o.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => o.handleChange && o.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => o.handleChange && o.handleChange(...e)
	}, [
		v2,
		y2,
		R("div", {
			class: "vc-saturation-pointer",
			style: pt({
				top: o.pointerTop,
				left: o.pointerLeft
			})
		}, b2, 4)
	], 36);
}, _2.__file = "src/components/saturation/saturation.vue", _2.install = Ty;
// node_modules/@ckpack/vue-color/libs/components/hue/index.js
var x2 = {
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
}, S2 = ["aria-valuenow"], C2 = [/* @__PURE__ */ R("div", { class: "vc-hue-picker" }, null, -1)];
wy(".vc-hue{border-radius:2px;bottom:0;left:0;position:absolute;right:0;top:0}.vc-hue--horizontal{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue--vertical{background:linear-gradient(0deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue-container{cursor:pointer;height:100%;margin:0 2px;position:relative}.vc-hue-pointer{position:absolute;z-index:2}.vc-hue-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), x2.render = function(e, t, r, i, a, o) {
	return Z(), n("div", { class: H(["vc-hue", [o.directionClass]]) }, [R("div", {
		ref: "container",
		class: "vc-hue-container",
		role: "slider",
		"aria-valuenow": o.colors.hsl.h,
		"aria-valuemin": "0",
		"aria-valuemax": "360",
		onMousedown: t[0] ||= (...e) => o.handleMouseDown && o.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => o.handleChange && o.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => o.handleChange && o.handleChange(...e)
	}, [R("div", {
		class: "vc-hue-pointer",
		style: pt({
			top: o.pointerTop,
			left: o.pointerLeft
		}),
		role: "presentation"
	}, C2, 4)], 40, S2)], 2);
}, x2.__file = "src/components/hue/hue.vue", x2.install = Ty;
// node_modules/@ckpack/vue-color/libs/components/chrome/index.js
var w2 = {
	name: "Chrome",
	components: {
		Saturation: _2,
		Hue: x2,
		Alpha: Ay,
		EdIn: d2,
		Checkboard: Dy
	},
	mixins: [u2],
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
}, T2 = { class: "vc-chrome-saturation-wrap" }, E2 = { class: "vc-chrome-body" }, D2 = { class: "vc-chrome-controls" }, O2 = { class: "vc-chrome-color-wrap" }, k2 = ["aria-label"], A2 = { class: "vc-chrome-sliders" }, j2 = { class: "vc-chrome-hue-wrap" }, M2 = {
	key: 0,
	class: "vc-chrome-alpha-wrap"
}, N2 = {
	key: 0,
	class: "vc-chrome-fields-wrap"
}, P2 = { class: "vc-chrome-fields" }, F2 = { class: "vc-chrome-field" }, I2 = { class: "vc-chrome-fields" }, L2 = { class: "vc-chrome-field" }, R2 = { class: "vc-chrome-field" }, z2 = { class: "vc-chrome-field" }, B2 = {
	key: 0,
	class: "vc-chrome-field"
}, V2 = { class: "vc-chrome-fields" }, H2 = { class: "vc-chrome-field" }, U2 = { class: "vc-chrome-field" }, W2 = { class: "vc-chrome-field" }, G2 = {
	key: 0,
	class: "vc-chrome-field"
}, K2 = { class: "vc-chrome-toggle-icon" }, q2 = [/* @__PURE__ */ R("path", {
	fill: "#333",
	d: "M12,18.17L8.83,15L7.42,16.41L12,21L16.59,16.41L15.17,15M12,5.83L15.17,9L16.58,7.59L12,3L7.41,7.59L8.83,9L12,5.83Z"
}, null, -1)], J2 = { class: "vc-chrome-toggle-icon-highlight" };
// node_modules/@nextcloud/vue/dist/chunks/colors.mjs
wy(".vc-chrome{background:#fff;background-color:#fff;border-radius:2px;box-shadow:0 0 2px rgba(0,0,0,.3),0 4px 8px rgba(0,0,0,.3);box-sizing:initial;font-family:Menlo;width:225px}.vc-chrome-controls{display:flex}.vc-chrome-color-wrap{position:relative;width:36px}.vc-chrome-active-color{border-radius:15px;height:30px;overflow:hidden;position:relative;width:30px;z-index:1}.vc-chrome-color-wrap .vc-checkerboard{background-size:auto;border-radius:15px;height:30px;width:30px}.vc-chrome-sliders{flex:1}.vc-chrome-fields-wrap{display:flex;padding-top:16px}.vc-chrome-fields{display:flex;flex:1;margin-left:-6px}.vc-chrome-field{padding-left:6px;width:100%}.vc-chrome-toggle-btn{position:relative;text-align:right;width:32px}.vc-chrome-toggle-icon{cursor:pointer;margin-right:-4px;margin-top:12px;position:relative;z-index:2}.vc-chrome-toggle-icon-highlight{background:#eee;border-radius:4px;height:28px;left:12px;position:absolute;top:10px;width:24px}.vc-chrome-hue-wrap{margin-bottom:8px}.vc-chrome-alpha-wrap,.vc-chrome-hue-wrap{height:10px;position:relative}.vc-chrome-alpha-wrap .vc-alpha-gradient,.vc-chrome-hue-wrap .vc-hue{border-radius:2px}.vc-chrome-alpha-wrap .vc-alpha-picker,.vc-chrome-hue-wrap .vc-hue-picker{background-color:#f8f8f8;border-radius:6px;box-shadow:0 1px 4px 0 rgba(0,0,0,.37);height:12px;transform:translate(-6px,-2px);width:12px}.vc-chrome-body{background-color:#fff;padding:16px 16px 12px}.vc-chrome-saturation-wrap{border-radius:2px 2px 0 0;overflow:hidden;padding-bottom:55%;position:relative;width:100%}.vc-chrome-saturation-wrap .vc-saturation-circle{height:12px;width:12px}.vc-chrome-fields .vc-input__input{border:none;border-radius:2px;box-shadow:inset 0 0 0 1px #dadada;color:#333;font-size:11px;height:21px;text-align:center;width:100%}.vc-chrome-fields .vc-input__label{color:#969696;display:block;font-size:11px;line-height:11px;margin-top:12px;text-align:center;text-transform:uppercase}.vc-chrome__disable-alpha .vc-chrome-active-color{height:18px;width:18px}.vc-chrome__disable-alpha .vc-chrome-color-wrap{width:30px}.vc-chrome__disable-alpha .vc-chrome-hue-wrap{margin-bottom:4px;margin-top:4px}"), w2.render = function(e, t, r, i, a, o) {
	let s = F("Saturation"), c = F("Checkboard"), l = F("Hue"), u = F("Alpha"), d = F("EdIn");
	return Z(), n("div", {
		role: "application",
		"aria-label": "Chrome color picker",
		class: H(["vc-chrome", [r.disableAlpha ? "vc-chrome__disable-alpha" : ""]])
	}, [R("div", T2, [W(s, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), R("div", E2, [R("div", D2, [R("div", O2, [R("div", {
		"aria-label": `current color is ${e.colors.hex}`,
		class: "vc-chrome-active-color",
		style: pt({ background: o.activeColor })
	}, null, 12, k2), r.disableAlpha ? N("v-if", !0) : (Z(), B(c, { key: 0 }))]), R("div", A2, [R("div", j2, [W(l, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), r.disableAlpha ? N("v-if", !0) : (Z(), n("div", M2, [W(u, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]))])]), r.disableFields ? N("v-if", !0) : (Z(), n("div", N2, [
		w(R("div", P2, [N(" hex "), R("div", F2, [o.hasAlpha ? N("v-if", !0) : (Z(), B(d, {
			key: 0,
			label: "hex",
			value: e.colors.hex,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])), o.hasAlpha ? (Z(), B(d, {
			key: 1,
			label: "hex",
			value: e.colors.hex8,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])) : N("v-if", !0)])], 512), [[L, a.fieldsIndex === "hex"]]),
		w(R("div", I2, [
			N(" rgba "),
			R("div", L2, [W(d, {
				label: "r",
				value: e.colors.rgba.r,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			R("div", R2, [W(d, {
				label: "g",
				value: e.colors.rgba.g,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			R("div", z2, [W(d, {
				label: "b",
				value: e.colors.rgba.b,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? N("v-if", !0) : (Z(), n("div", B2, [W(d, {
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
		], 512), [[L, ["rgb", "rgba"].includes(a.fieldsIndex)]]),
		w(R("div", V2, [
			N(" hsla "),
			R("div", H2, [W(d, {
				label: "h",
				value: o.hsl.h,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			R("div", U2, [W(d, {
				label: "s",
				value: o.hsl.s,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			R("div", W2, [W(d, {
				label: "l",
				value: o.hsl.l,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? N("v-if", !0) : (Z(), n("div", G2, [W(d, {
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
		], 512), [[L, ["hsl", "hsla"].includes(a.fieldsIndex)]]),
		N(" btn "),
		R("div", {
			class: "vc-chrome-toggle-btn",
			role: "button",
			"aria-label": "Change another color definition",
			onClick: t[3] ||= (...e) => o.toggleViews && o.toggleViews(...e)
		}, [R("div", K2, [(Z(), n("svg", {
			style: {
				width: "24px",
				height: "24px"
			},
			viewBox: "0 0 24 24",
			onMouseover: t[0] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseenter: t[1] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseout: t[2] ||= (...e) => o.hideHighlight && o.hideHighlight(...e)
		}, q2, 32))]), w(R("div", J2, null, 512), [[L, a.highlight]])]),
		N(" btn ")
	]))])], 2);
}, w2.__file = "src/components/chrome/chrome.vue", w2.install = Ty, je(tt);
var Y2 = class {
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
}, X2 = new Y2(182, 70, 157, M("Purple")), Z2 = new Y2(221, 203, 85, M("Gold")), Q2 = new Y2(0, 130, 201, M("Nextcloud blue")), $2 = new Y2(0, 0, 0, M("Black")), e4 = new Y2(255, 255, 255, M("White")), t4 = [
	X2,
	new Y2(191, 103, 139, M("Rosy brown")),
	new Y2(201, 136, 121, M("Feldspar")),
	new Y2(211, 169, 103, M("Whiskey")),
	Z2,
	new Y2(165, 184, 114, M("Olivine")),
	new Y2(110, 166, 143, M("Acapulco")),
	new Y2(55, 148, 172, M("Boston Blue")),
	Q2,
	new Y2(45, 115, 190, M("Mariner")),
	new Y2(91, 100, 179, M("Blue Violet")),
	new Y2(136, 85, 168, M("Deluge"))
];
// node_modules/@nextcloud/vue/dist/chunks/NcColorPicker.mjs
je(e);
var n4 = ["aria-label"], r4 = {
	key: 0,
	class: "color-picker__simple"
}, i4 = [
	"aria-label",
	"name",
	"checked",
	"onClick"
], a4 = ["title"], o4 = [
	"aria-label",
	"name",
	"checked"
], s4 = {
	key: 0,
	class: "color-picker__navigation"
}, c4 = /* @__PURE__ */ We(/* @__PURE__ */ K({
	__name: "NcColorPicker",
	props: /* @__PURE__ */ ct({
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
	emits: /* @__PURE__ */ ct(["submit", "closed"], ["update:modelValue", "update:open"]),
	setup(e, { emit: r }) {
		let i = at(e, "modelValue"), a = at(e, "open"), o = e, s = r, c = /^#([a-f0-9]{3}|[a-f0-9]{6})$/i, l = g(), u = b(!1), f = z(() => {
			let e = o.palette;
			for (let t of e) if (typeof t == "string" && !t.match(c) || typeof t == "object" && !t.color?.match(c)) {
				it.error("[NcColorPicker] Invalid palette passed", { color: t }), e = [];
				break;
			}
			return e.length === 0 && (e = o.clearable ? [
				...t4,
				$2,
				e4
			] : [...t4]), e.map((e) => ({
				color: typeof e == "object" ? e.color : e,
				name: typeof e == "object" && e.name ? e.name : M("A color with a HEX value {hex}", { hex: typeof e == "string" ? e : e.color })
			}));
		});
		function p(e) {
			s("submit", i.value), e(), u.value = !1;
		}
		function m(e) {
			e = typeof e == "string" ? e : e.color, o.clearable && i.value === e ? i.value = void 0 : i.value = e;
		}
		function h(e) {
			i.value = e.hex;
		}
		function v(e) {
			return x(e) > .5 ? $2.color : e4.color;
		}
		function x(e) {
			let [t, n, r] = S(e);
			return (.2126 * t + .7152 * n + .0722 * r) / 255;
		}
		function S(e) {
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
		return (r, o) => (Z(), B(t(d), {
			shown: a.value,
			"onUpdate:shown": o[3] ||= (e) => a.value = e,
			container: e.container,
			popupRole: "dialog",
			onApplyHide: o[4] ||= (e) => s("closed")
		}, {
			trigger: _((e) => [Pt(r.$slots, "default", Dt(Fe(e)), void 0, !0)]),
			default: _((r) => [R("div", {
				role: "dialog",
				class: H(["color-picker", {
					"color-picker--advanced-fields": u.value && e.advancedFields,
					"color-picker--clearable": e.clearable
				}]),
				"aria-modal": "true",
				"aria-label": t(M)("Color picker")
			}, [W(Bt, {
				name: "slide",
				mode: "out-in"
			}, {
				default: _(() => [u.value ? (Z(), B(t(w2), {
					key: 1,
					class: "color-picker__advanced",
					disableAlpha: "",
					disableFields: !e.advancedFields,
					modelValue: i.value ?? "#000000",
					"onUpdate:modelValue": h
				}, null, 8, ["disableFields", "modelValue"])) : (Z(), n("div", r4, [(Z(!0), n(G, null, V(f.value, ({ color: e, name: r }, a) => (Z(), n("label", {
					key: a,
					class: H(["color-picker__simple-color-circle", { "color-picker__simple-color-circle--active": e === i.value }]),
					style: pt({
						backgroundColor: e,
						color: v(e)
					})
				}, [e === i.value ? (Z(), B(t(lt), {
					key: 0,
					path: t(xe)
				}, null, 8, ["path"])) : N("", !0), R("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": r,
					name: `color-picker-${t(l)}`,
					checked: e === i.value,
					onClick: (t) => m(e)
				}, null, 8, i4)], 6))), 128)), e.clearable ? (Z(), n("label", {
					key: 0,
					class: "color-picker__clear",
					title: t(M)("No color")
				}, [W(t(lt), {
					size: i.value ? 28 : 34,
					path: t(y)
				}, null, 8, ["size", "path"]), R("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": t(M)("No color"),
					name: `color-picker-${t(l)}`,
					checked: !i.value,
					onClick: o[0] ||= (e) => i.value = void 0
				}, null, 8, o4)], 8, a4)) : N("", !0)]))]),
				_: 1
			}), e.paletteOnly ? N("", !0) : (Z(), n("div", s4, [u.value ? (Z(), B(t(X), {
				key: 0,
				"aria-label": t(M)("Back"),
				title: t(M)("Back"),
				variant: "tertiary",
				onClick: o[1] ||= (e) => u.value = !1
			}, {
				icon: _(() => [W(t(lt), {
					directional: "",
					path: t(Ce)
				}, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])) : (Z(), B(t(X), {
				key: 1,
				"aria-label": t(M)("More options"),
				title: t(M)("More options"),
				variant: "tertiary",
				onClick: o[2] ||= (e) => u.value = !0
			}, {
				icon: _(() => [W(t(lt), { path: t(bt) }, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])), W(t(X), {
				variant: "primary",
				onClick: (e) => p(r.hide)
			}, {
				default: _(() => [J(q(t(M)("Choose")), 1)]),
				_: 1
			}, 8, ["onClick"])]))], 10, n4)]),
			_: 3
		}, 8, ["shown", "container"]));
	}
}), [["__scopeId", "data-v-fab7cffe"]]), l4 = {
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
}, u4 = ["aria-hidden", "aria-label"], d4 = [
	"fill",
	"width",
	"height"
], f4 = { key: 0 };
function p4(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon office-building-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", f4, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M5,3V21H11V17.5H13V21H19V3H5M7,5H9V7H7V5M11,5H13V7H11V5M15,5H17V7H15V5M7,9H9V11H7V9M11,9H13V11H11V9M15,9H17V11H15V9M7,13H9V15H7V13M11,13H13V15H11V13M15,13H17V15H15V13M7,17H9V19H7V17M15,17H17V19H15V17Z" }, null, -1)], 8, d4))], 16, u4);
}
var m4 = /*#__PURE__*/ Q(l4, [["render", p4]]), h4 = {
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
}, g4 = ["aria-hidden", "aria-label"], _4 = [
	"fill",
	"width",
	"height"
], v4 = { key: 0 };
function y4(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bank-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", v4, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M11.5,1L2,6V8H21V6M16,10V17H19V10M2,22H21V19H2M10,10V17H13V10M4,10V17H7V10H4Z" }, null, -1)], 8, _4))], 16, g4);
}
var b4 = /*#__PURE__*/ Q(h4, [["render", y4]]), x4 = {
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
}, S4 = ["aria-hidden", "aria-label"], C4 = [
	"fill",
	"width",
	"height"
], w4 = { key: 0 };
function T4(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon palette-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", w4, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z" }, null, -1)], 8, C4))], 16, S4);
}
var E4 = /*#__PURE__*/ Q(x4, [["render", T4]]), D4 = {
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
}, O4 = ["aria-hidden", "aria-label"], k4 = [
	"fill",
	"width",
	"height"
], A4 = { key: 0 };
function j4(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-sign-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", A4, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M19.7 12.9L14 18.6H11.7V16.3L17.4 10.6L19.7 12.9M23.1 12.1C23.1 12.4 22.8 12.7 22.5 13L20 15.5L19.1 14.6L21.7 12L21.1 11.4L20.4 12.1L18.1 9.8L20.3 7.7C20.5 7.5 20.9 7.5 21.2 7.7L22.6 9.1C22.8 9.3 22.8 9.7 22.6 10C22.4 10.2 22.2 10.4 22.2 10.6C22.2 10.8 22.4 11 22.6 11.2C22.9 11.5 23.2 11.8 23.1 12.1M3 20V4H10V9H15V10.5L17 8.5V8L11 2H3C1.9 2 1 2.9 1 4V20C1 21.1 1.9 22 3 22H15C16.1 22 17 21.1 17 20H3M11 17.1C10.8 17.1 10.6 17.2 10.5 17.2L10 15H8.5L6.4 16.7L7 14H5.5L4.5 19H6L8.9 16.4L9.5 18.7H10.5L11 18.6V17.1Z" }, null, -1)], 8, k4))], 16, O4);
}
var M4 = /*#__PURE__*/ Q(D4, [["render", j4]]), N4 = {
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
}, P4 = ["aria-hidden", "aria-label"], F4 = [
	"fill",
	"width",
	"height"
], I4 = { key: 0 };
function L4(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon text-box-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", I4, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z" }, null, -1)], 8, F4))], 16, P4);
}
var R4 = /*#__PURE__*/ Q(N4, [["render", L4]]), z4 = {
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
}, B4 = ["aria-hidden", "aria-label"], V4 = [
	"fill",
	"width",
	"height"
], H4 = { key: 0 };
function U4(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon percent-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", H4, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M18.5,3.5L3.5,18.5L5.5,20.5L20.5,5.5M7,4A3,3 0 0,0 4,7A3,3 0 0,0 7,10A3,3 0 0,0 10,7A3,3 0 0,0 7,4M17,14A3,3 0 0,0 14,17A3,3 0 0,0 17,20A3,3 0 0,0 20,17A3,3 0 0,0 17,14Z" }, null, -1)], 8, V4))], 16, B4);
}
var W4 = /*#__PURE__*/ Q(z4, [["render", U4]]), G4 = {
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
}, K4 = ["aria-hidden", "aria-label"], q4 = [
	"fill",
	"width",
	"height"
], J4 = { key: 0 };
function Y4(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon credit-card-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", J4, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M20,8H4V6H20M20,18H4V12H20M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, q4))], 16, K4);
}
var X4 = /*#__PURE__*/ Q(G4, [["render", Y4]]), Z4 = {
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
}, Q4 = ["aria-hidden", "aria-label"], $4 = [
	"fill",
	"width",
	"height"
], e3 = { key: 0 };
function t3(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon email-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", e3, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M22 6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6M20 6L12 11L4 6H20M20 18H4V8L12 13L20 8V18Z" }, null, -1)], 8, $4))], 16, Q4);
}
var n3 = /*#__PURE__*/ Q(Z4, [["render", t3]]), r3 = {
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
}, i3 = ["aria-hidden", "aria-label"], a3 = [
	"fill",
	"width",
	"height"
], o3 = { key: 0 };
function s3(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon server-network-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", o3, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z" }, null, -1)], 8, a3))], 16, i3);
}
var c3 = /*#__PURE__*/ Q(r3, [["render", s3]]), l3 = {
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
}, u3 = ["aria-hidden", "aria-label"], d3 = [
	"fill",
	"width",
	"height"
], f3 = { key: 0 };
function p3(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon email-sync-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", f3, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M3 4C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H13.5A6.5 6.5 0 0 1 13 18H3V8L11 13L19 8V11A6.5 6.5 0 0 1 19.5 11A6.5 6.5 0 0 1 21 11.18V6C21 4.9 20.1 4 19 4H3M3 6H19L11 11L3 6M19 12L16.75 14.25L19 16.5V15C20.38 15 21.5 16.12 21.5 17.5C21.5 17.9 21.41 18.28 21.24 18.62L22.33 19.71C22.75 19.08 23 18.32 23 17.5C23 15.29 21.21 13.5 19 13.5V12M15.67 15.29C15.25 15.92 15 16.68 15 17.5C15 19.71 16.79 21.5 19 21.5V23L21.25 20.75L19 18.5V20C17.62 20 16.5 18.88 16.5 17.5C16.5 17.1 16.59 16.72 16.76 16.38L15.67 15.29Z" }, null, -1)], 8, d3))], 16, u3);
}
var m3 = /*#__PURE__*/ Q(l3, [["render", p3]]), h3 = {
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
}, g3 = ["aria-hidden", "aria-label"], _3 = [
	"fill",
	"width",
	"height"
], v3 = { key: 0 };
function y3(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon folder-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", v3, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M20,18H4V8H20M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z" }, null, -1)], 8, _3))], 16, g3);
}
var b3 = /*#__PURE__*/ Q(h3, [["render", y3]]), x3 = {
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
}, S3 = ["aria-hidden", "aria-label"], C3 = [
	"fill",
	"width",
	"height"
], w3 = { key: 0 };
function T3(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon shield-account-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", w3, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,3.18L19,6.3V11.22C19,12.92 18.5,14.65 17.65,16.17C16,14.94 13.26,14.5 12,14.5C10.74,14.5 8,14.94 6.35,16.17C5.5,14.65 5,12.92 5,11.22V6.3L12,3.18M12,6A3.5,3.5 0 0,0 8.5,9.5A3.5,3.5 0 0,0 12,13A3.5,3.5 0 0,0 15.5,9.5A3.5,3.5 0 0,0 12,6M12,8A1.5,1.5 0 0,1 13.5,9.5A1.5,1.5 0 0,1 12,11A1.5,1.5 0 0,1 10.5,9.5A1.5,1.5 0 0,1 12,8M12,16.5C13.57,16.5 15.64,17.11 16.53,17.84C15.29,19.38 13.7,20.55 12,21C10.3,20.55 8.71,19.38 7.47,17.84C8.37,17.11 10.43,16.5 12,16.5Z" }, null, -1)], 8, C3))], 16, S3);
}
var E3 = /*#__PURE__*/ Q(x3, [["render", T3]]), D3 = {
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
}, O3 = ["aria-hidden", "aria-label"], k3 = [
	"fill",
	"width",
	"height"
], A3 = { key: 0 };
function j3(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon key-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", A3, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M21 18H15V15H13.3C12.2 17.4 9.7 19 7 19C3.1 19 0 15.9 0 12S3.1 5 7 5C9.7 5 12.2 6.6 13.3 9H24V15H21V18M17 16H19V13H22V11H11.9L11.7 10.3C11 8.3 9.1 7 7 7C4.2 7 2 9.2 2 12S4.2 17 7 17C9.1 17 11 15.7 11.7 13.7L11.9 13H17V16M7 15C5.3 15 4 13.7 4 12S5.3 9 7 9 10 10.3 10 12 8.7 15 7 15M7 11C6.4 11 6 11.4 6 12S6.4 13 7 13 8 12.6 8 12 7.6 11 7 11Z" }, null, -1)], 8, k3))], 16, O3);
}
var M3 = /*#__PURE__*/ Q(D3, [["render", j3]]), N3 = {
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
}, P3 = ["aria-hidden", "aria-label"], F3 = [
	"fill",
	"width",
	"height"
], I3 = { key: 0 };
function L3(e, t, r, i, a, o) {
	return Z(), n("span", Y(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon robot-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), n("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), n("title", I3, q(r.title), 1)) : N("", !0), t[1] ||= R("path", { d: "M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2M7.5,13A2.5,2.5 0 0,0 5,15.5A2.5,2.5 0 0,0 7.5,18A2.5,2.5 0 0,0 10,15.5A2.5,2.5 0 0,0 7.5,13M16.5,13A2.5,2.5 0 0,0 14,15.5A2.5,2.5 0 0,0 16.5,18A2.5,2.5 0 0,0 19,15.5A2.5,2.5 0 0,0 16.5,13Z" }, null, -1)], 8, F3))], 16, P3);
}
var R3 = /*#__PURE__*/ Q(N3, [["render", L3]]), z3 = ["href"], B3 = /*#__PURE__*/ Q(/* @__PURE__ */ K({
	__name: "WerkPlusUnlockLink",
	setup(e) {
		let r = Us().buy;
		return (e, i) => t(r) ? (Z(), n("a", {
			key: 0,
			class: "rw-werkplus-unlock",
			href: t(r),
			target: "_blank",
			rel: "noopener noreferrer"
		}, q(t(v)("rechnungswerk", "Mit WerkPlus freischalten")), 9, z3)) : N("", !0);
	}
}), [["__scopeId", "data-v-08e4816d"]]), V3 = () => Ps("/api-keys"), H3 = (e, t, n = null) => Fs("/api-keys", { data: {
	name: e,
	scopes: t,
	rateLimit: n
} }), U3 = (e) => Rs(`/api-keys/${e}`), W3 = { class: "rw-api-keys" }, G3 = { class: "rw-hint" }, K3 = { class: "rw-api-keys__plaintext" }, q3 = {
	key: 2,
	class: "rw-api-keys__table"
}, J3 = { class: "rw-api-keys__actions-head" }, Y3 = { class: "rw-api-keys__scopes" }, X3 = {
	key: 3,
	class: "rw-hint"
}, Z3 = { class: "rw-api-keys__modal" }, Q3 = { class: "field" }, $3 = ["placeholder"], e6 = { class: "rw-hint" }, t6 = { class: "field" }, n6 = ["value"], r6 = { class: "field" }, i6 = ["placeholder"], a6 = { class: "rw-api-keys__actions" }, o6 = 1e4, s6 = /*#__PURE__*/ Q(/* @__PURE__ */ K({
	__name: "ApiKeysSection",
	setup(e) {
		let r = [
			"invoices:create",
			"invoices:commit",
			"invoices:send",
			"invoices:pay",
			"invoices:cancel",
			"invoices:read",
			"invoices:pdf",
			"invoices:delete"
		], i = {
			"invoices:create": v("rechnungswerk", "Rechnungen anlegen"),
			"invoices:commit": v("rechnungswerk", "Festschreiben"),
			"invoices:send": v("rechnungswerk", "Versenden"),
			"invoices:pay": v("rechnungswerk", "Als bezahlt markieren"),
			"invoices:cancel": v("rechnungswerk", "Stornieren"),
			"invoices:read": v("rechnungswerk", "Rechnungen lesen"),
			"invoices:pdf": v("rechnungswerk", "PDF abrufen"),
			"invoices:delete": v("rechnungswerk", "Eigene Entwürfe löschen")
		}, a = b([]), o = b(!1), s = b(""), c = b([]), l = b(""), u = b(!1), d = b(""), f = b(""), p = b(!1), m = b(""), h = b(!1), g = b(null), y = b(null), x = z(() => s.value.trim() !== "" && c.value.length > 0);
		function S(e) {
			return i[e] ?? e;
		}
		function C(e) {
			return e.map(S);
		}
		function ee(e) {
			return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString();
		}
		async function te() {
			try {
				a.value = await V3(), d.value = "";
			} catch (e) {
				d.value = e.message ?? v("rechnungswerk", "API-Schlüssel konnten nicht geladen werden.");
			}
		}
		async function T() {
			u.value = !0, f.value = "", p.value = !1;
			try {
				let e = l.value === "" ? null : Number(l.value), t = await H3(s.value.trim(), [...c.value], e);
				m.value = t.plaintext, h.value = !1, o.value = !1, s.value = "", c.value = [], l.value = "", await te();
			} catch (e) {
				let { message: t, werkplusLimit: n } = e;
				f.value = t ?? v("rechnungswerk", "Anlegen fehlgeschlagen."), p.value = n === !0;
			} finally {
				u.value = !1;
			}
		}
		async function ne() {
			let e = g.value;
			if (g.value = null, e !== null) {
				u.value = !0;
				try {
					await U3(e), await te();
				} catch (e) {
					d.value = e.message ?? v("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					u.value = !1;
				}
			}
		}
		async function re() {
			try {
				await navigator.clipboard.writeText(m.value);
			} catch {}
			h.value = !0;
		}
		return Xe(te), (e, i) => (Z(), n("div", W3, [
			R("p", G3, q(t(v)("rechnungswerk", "Ein API-Schlüssel erlaubt anderen Programmen Zugriff auf diese RechnungsWerk-Instanz, ohne eine Anmeldung. Der Schlüssel wird nur einmalig angezeigt.")), 1),
			d.value ? (Z(), B(t($), {
				key: 0,
				type: "error",
				text: d.value
			}, null, 8, ["text"])) : N("", !0),
			m.value ? (Z(), B(t($), {
				key: 1,
				type: "success"
			}, {
				default: _(() => [
					R("p", null, q(t(v)("rechnungswerk", "Das ist dein neuer API-Schlüssel:")), 1),
					R("p", null, [R("code", K3, q(m.value), 1)]),
					R("p", null, q(t(v)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er wird nie wieder angezeigt.")), 1),
					W(t(X), { onClick: re }, {
						default: _(() => [J(q(h.value ? t(v)("rechnungswerk", "Kopiert") : t(v)("rechnungswerk", "Kopieren")), 1)]),
						_: 1
					})
				]),
				_: 1
			})) : N("", !0),
			a.value.length > 0 ? (Z(), n("table", q3, [R("thead", null, [R("tr", null, [
				R("th", null, q(t(v)("rechnungswerk", "Name")), 1),
				R("th", null, q(t(v)("rechnungswerk", "Schlüssel")), 1),
				R("th", null, q(t(v)("rechnungswerk", "Rechte")), 1),
				R("th", null, q(t(v)("rechnungswerk", "Anfragen pro Minute")), 1),
				R("th", null, q(t(v)("rechnungswerk", "Zuletzt verwendet")), 1),
				R("th", null, [R("span", J3, q(t(v)("rechnungswerk", "Aktionen")), 1)])
			])]), R("tbody", null, [(Z(!0), n(G, null, V(a.value, (e) => (Z(), n("tr", {
				key: e.id,
				class: H({ "rw-api-keys__row--revoked": e.revokedAt !== null })
			}, [
				R("td", null, q(e.name), 1),
				R("td", null, [R("code", null, q(e.keyPrefix) + "…", 1)]),
				R("td", null, [R("span", Y3, q(C(e.scopes).join(", ")), 1)]),
				R("td", null, q(e.rateLimit ?? t(v)("rechnungswerk", "Standard (60)")), 1),
				R("td", null, [e.revokedAt === null ? e.lastUsedAt ? (Z(), n(G, { key: 1 }, [J(q(ee(e.lastUsedAt)), 1)], 64)) : (Z(), n(G, { key: 2 }, [J(q(t(v)("rechnungswerk", "nie")), 1)], 64)) : (Z(), n(G, { key: 0 }, [J(q(t(v)("rechnungswerk", "Widerrufen")), 1)], 64))]),
				R("td", null, [e.revokedAt === null ? (Z(), B(t(X), {
					key: 0,
					variant: "tertiary",
					disabled: u.value,
					onClick: (t) => g.value = e.id
				}, {
					default: _(() => [J(q(t(v)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])) : N("", !0)])
			], 2))), 128))])])) : (Z(), n("p", X3, q(t(v)("rechnungswerk", "Noch kein API-Schlüssel angelegt.")), 1)),
			W(t(X), {
				variant: "primary",
				disabled: u.value,
				onClick: i[0] ||= (e) => o.value = !0
			}, {
				default: _(() => [J(q(t(v)("rechnungswerk", "API-Schlüssel anlegen")), 1)]),
				_: 1
			}, 8, ["disabled"]),
			o.value ? (Z(), B(t(Me), {
				key: 4,
				name: t(v)("rechnungswerk", "API-Schlüssel anlegen"),
				onClose: i[5] ||= (e) => o.value = !1
			}, {
				default: _(() => [R("div", Z3, [
					R("h3", null, q(t(v)("rechnungswerk", "API-Schlüssel anlegen")), 1),
					R("label", Q3, [
						R("span", null, q(t(v)("rechnungswerk", "Name")), 1),
						w(R("input", {
							ref_key: "nameInput",
							ref: y,
							"onUpdate:modelValue": i[1] ||= (e) => s.value = e,
							class: "input",
							type: "text",
							maxlength: "64",
							placeholder: t(v)("rechnungswerk", "z. B. WerkPlus")
						}, null, 8, $3), [[I, s.value]]),
						R("span", e6, q(t(v)("rechnungswerk", "Der Name ist im Protokoll für alle App-Nutzer sichtbar.")), 1)
					]),
					R("div", t6, [R("span", null, q(t(v)("rechnungswerk", "Rechte")), 1), (Z(), n(G, null, V(r, (e) => R("label", {
						key: e,
						class: "rw-api-keys__scope"
					}, [w(R("input", {
						"onUpdate:modelValue": i[2] ||= (e) => c.value = e,
						type: "checkbox",
						value: e
					}, null, 8, n6), [[Te, c.value]]), J(" " + q(S(e)), 1)])), 64))]),
					R("label", r6, [R("span", null, q(t(v)("rechnungswerk", "Anfragen pro Minute")), 1), w(R("input", {
						"onUpdate:modelValue": i[3] ||= (e) => l.value = e,
						class: "input",
						type: "number",
						min: "1",
						max: o6,
						placeholder: t(v)("rechnungswerk", "Standard: 60")
					}, null, 8, i6), [[I, l.value]])]),
					f.value ? (Z(), B(t($), {
						key: 0,
						type: "error"
					}, {
						default: _(() => [R("p", null, q(f.value), 1), p.value ? (Z(), B(B3, { key: 0 })) : N("", !0)]),
						_: 1
					})) : N("", !0),
					R("div", a6, [W(t(X), { onClick: i[4] ||= (e) => o.value = !1 }, {
						default: _(() => [J(q(t(v)("rechnungswerk", "Abbrechen")), 1)]),
						_: 1
					}), W(t(X), {
						variant: "primary",
						disabled: u.value || !x.value,
						onClick: T
					}, {
						default: _(() => [J(q(t(v)("rechnungswerk", "Anlegen")), 1)]),
						_: 1
					}, 8, ["disabled"])])
				])]),
				_: 1
			}, 8, ["name"])) : N("", !0),
			W(cp, {
				open: g.value !== null,
				name: t(v)("rechnungswerk", "API-Schlüssel widerrufen"),
				message: t(v)("rechnungswerk", "Programme mit diesem Schlüssel verlieren sofort den Zugang. Widerrufen lässt sich ein Schlüssel nicht rückgängig machen. Fortfahren?"),
				confirmLabel: t(v)("rechnungswerk", "Widerrufen"),
				onClose: i[6] ||= (e) => g.value = null,
				onConfirm: ne
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-e6f14bea"]]), c6 = () => Ps("/license"), l6 = (e) => Ls("/license", { key: e }), u6 = () => Fs("/license/trial", {}), d6 = () => Fs("/license/refresh", {}), f6 = () => Rs("/license"), p6 = { class: "rw-werkplus" }, m6 = { class: "rw-hint" }, h6 = ["href"], g6 = { key: 0 }, _6 = { key: 1 }, v6 = ["href"], y6 = {
	key: 6,
	class: "rw-werkplus__facts"
}, b6 = {
	key: 7,
	class: "rw-hint"
}, x6 = {
	key: 8,
	class: "rw-field"
}, S6 = ["placeholder"], C6 = {
	key: 9,
	class: "rw-hint"
}, w6 = { class: "rw-werkplus__actions" }, T6 = { class: "rw-werkplus__privacy" }, E6 = { class: "rw-werkplus__label" }, D6 = { class: "rw-hint" }, O6 = { class: "rw-hint" }, k6 = { class: "rw-hint" }, A6 = /*#__PURE__*/ Q(/* @__PURE__ */ K({
	__name: "WerkPlusSettings",
	setup(e) {
		let r = Us(), i = b(null), a = b(""), o = b(!1), s = b(""), c = b(""), l = b(""), u = b(""), d = b(""), f = b(!1), p = b(!1), m = ["TRIAL_ALREADY_USED"], h = z(() => i.value?.canManage === !0 && !i.value.storeTooNew), g = z(() => i.value?.state === "valid" || i.value?.state === "grace"), y = z(() => i.value?.trial === !0 && g.value), x = z(() => i.value?.trialEnded === !0 || i.value?.trial === !0 && i.value.state === "expired"), S = z(() => i.value?.tier === "werkplus" ? i.value.trial ? v("rechnungswerk", "WerkPlus – Testzeitraum") : "WerkPlus" : v("rechnungswerk", "Frei")), C = z(() => {
			let e = i.value;
			return !e || e.storeTooNew ? "" : e.keySet ? y.value || x.value ? v("rechnungswerk", "Jetzt kaufen") : "" : v("rechnungswerk", "WerkPlus kaufen");
		}), ee = z(() => y.value || x.value), te = z(() => {
			let e = i.value?.licenseValidUntil, t = e ? Math.max(0, Math.ceil((new Date(e).getTime() - Date.now()) / 864e5)) : 0;
			return t === 1 ? v("rechnungswerk", "noch 1 Tag") : v("rechnungswerk", "noch {days} Tage", { days: t });
		}), T = z(() => {
			let e = i.value;
			if (!e) return null;
			if (x.value) return {
				type: "warning",
				text: v("rechnungswerk", "Der Testzeitraum ist beendet. RechnungsWerk arbeitet im freien Umfang weiter, deine Daten bleiben erhalten.")
			};
			switch (e.state) {
				case "valid": return {
					type: "success",
					text: v("rechnungswerk", "WerkPlus ist aktiv.")
				};
				case "grace": return {
					type: "warning",
					text: v("rechnungswerk", "Die Lizenz ist abgelaufen und konnte noch nicht erneuert werden. Die Funktionen bleiben bis {date} erhalten.", { date: e.graceUntil ? ne(e.graceUntil) : "" })
				};
				case "expired": return {
					type: "error",
					text: v("rechnungswerk", "Die Lizenz ist abgelaufen. RechnungsWerk arbeitet im freien Umfang weiter.")
				};
				case "invalid": return {
					type: "error",
					text: v("rechnungswerk", "Der gespeicherte Lizenznachweis ist ungültig. Bitte prüfe die Lizenz erneut.")
				};
				default: return null;
			}
		});
		function ne(e) {
			return new Date(e).toLocaleDateString();
		}
		function re(e) {
			return new Date(e).getTime() <= Date.now();
		}
		function ie(e) {
			return new Date(e).toLocaleString();
		}
		async function E() {
			try {
				i.value = await c6(), s.value = "";
			} catch (e) {
				s.value = e.message ?? v("rechnungswerk", "Lizenzstatus konnte nicht geladen werden.");
			}
		}
		async function D(e) {
			o.value = !0, c.value = "", l.value = "", u.value = "";
			try {
				i.value = await e(), a.value = "";
			} catch (e) {
				let { message: t, code: n } = e, r = t ?? v("rechnungswerk", "WerkPlus hat einen Fehler gemeldet. Bitte versuche es später erneut.");
				n && m.includes(n) ? u.value = r : (c.value = r, l.value = n ?? ""), await E();
			} finally {
				o.value = !1;
			}
		}
		function O() {
			return d.value = "", D(() => l6(a.value.trim()));
		}
		function ae() {
			return p.value = !1, d.value = "", D(async () => {
				let e = await u6();
				return d.value = e.key, e.status;
			});
		}
		function oe() {
			return D(d6);
		}
		function se() {
			return f.value = !1, d.value = "", D(f6);
		}
		return Xe(E), (e, m) => (Z(), n("div", p6, [
			R("p", m6, [J(q(t(v)("rechnungswerk", "Mit einem WerkPlus-Schlüssel schaltet RechnungsWerk zusätzliche Funktionen frei. Ohne Schlüssel bleibt alles, wie es ist.")) + " " + q(t(v)("rechnungswerk", "Der Schlüssel gilt für alle Werk-Apps dieser Nextcloud und muss nur in einer davon eingetragen werden.")) + " ", 1), t(r).features ? (Z(), n("a", {
				key: 0,
				class: "rw-werkplus__link",
				href: t(r).features,
				target: "_blank",
				rel: "noopener noreferrer"
			}, q(t(v)("rechnungswerk", "Welche Funktionen WerkPlus bietet")), 9, h6)) : N("", !0)]),
			s.value ? (Z(), B(t($), {
				key: 0,
				type: "error",
				text: s.value
			}, null, 8, ["text"])) : N("", !0),
			i.value ? (Z(), n(G, { key: 1 }, [
				i.value.storeTooNew ? (Z(), B(t($), {
					key: 0,
					type: "warning",
					text: t(v)("rechnungswerk", "Eine andere Werk-App hat die Lizenz in einem neueren Format gespeichert. Bitte aktualisiere RechnungsWerk.")
				}, null, 8, ["text"])) : N("", !0),
				T.value ? (Z(), B(t($), {
					key: 1,
					type: T.value.type,
					text: T.value.text
				}, null, 8, ["type", "text"])) : N("", !0),
				d.value ? (Z(), B(t($), {
					key: 2,
					type: "success",
					class: "rw-werkplus__trial-key"
				}, {
					default: _(() => [
						g.value ? (Z(), n("p", g6, q(t(v)("rechnungswerk", "Der Testzeitraum läuft. Das ist dein WerkPlus-Schlüssel:")), 1)) : (Z(), n("p", _6, q(t(v)("rechnungswerk", "Der Testzeitraum ist gestartet, die Lizenz konnte aber noch nicht geprüft werden. Mit „Jetzt prüfen“ versuchst du es erneut. Das ist dein WerkPlus-Schlüssel:")), 1)),
						R("p", null, [R("code", null, q(d.value), 1)]),
						R("p", null, q(t(v)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er ist hinterlegt, wird aber nur jetzt vollständig angezeigt.")), 1)
					]),
					_: 1
				})) : N("", !0),
				u.value ? (Z(), B(t($), {
					key: 3,
					type: "info",
					text: u.value
				}, null, 8, ["text"])) : N("", !0),
				c.value ? (Z(), B(t($), {
					key: 4,
					type: "error"
				}, {
					default: _(() => [R("p", null, q(c.value), 1), l.value === "TRIAL_UNAVAILABLE" && t(r).trial ? (Z(), n("a", {
						key: 0,
						class: "rw-werkplus__link",
						href: t(r).trial,
						target: "_blank",
						rel: "noopener noreferrer"
					}, q(t(v)("rechnungswerk", "Testzeitraum auf werkwolke.de")), 9, v6)) : N("", !0)]),
					_: 1
				})) : i.value.lastError && !x.value ? (Z(), B(t($), {
					key: 5,
					type: "warning",
					text: i.value.lastError.message
				}, null, 8, ["text"])) : N("", !0),
				i.value.keySet ? (Z(), n("dl", y6, [
					R("dt", null, q(t(v)("rechnungswerk", "Tarif")), 1),
					R("dd", null, q(S.value), 1),
					y.value && i.value.licenseValidUntil ? (Z(), n(G, { key: 0 }, [R("dt", null, q(t(v)("rechnungswerk", "Testzeitraum läuft bis")), 1), R("dd", null, q(ne(i.value.licenseValidUntil)) + " (" + q(te.value) + ")", 1)], 64)) : !i.value.trial && i.value.licenseValidUntil && g.value ? (Z(), n(G, { key: 1 }, [re(i.value.licenseValidUntil) ? (Z(), n(G, { key: 0 }, [R("dt", null, q(t(v)("rechnungswerk", "Laufzeit")), 1), R("dd", null, q(t(v)("rechnungswerk", "abgelaufen, Karenz bis {date}", { date: i.value.graceUntil ? ne(i.value.graceUntil) : "" })), 1)], 64)) : (Z(), n(G, { key: 1 }, [R("dt", null, q(t(v)("rechnungswerk", "Laufzeit bis")), 1), R("dd", null, q(ne(i.value.licenseValidUntil)), 1)], 64))], 64)) : N("", !0),
					i.value.licensedEmployees ? (Z(), n(G, { key: 2 }, [R("dt", null, q(t(v)("rechnungswerk", "Lizenzierte Mitarbeitende")), 1), R("dd", null, q(i.value.licensedEmployees), 1)], 64)) : N("", !0),
					R("dt", null, q(t(v)("rechnungswerk", "Letzte erfolgreiche Prüfung")), 1),
					R("dd", null, q(i.value.lastCheckAt ? ie(i.value.lastCheckAt) : t(v)("rechnungswerk", "noch keine")), 1),
					R("dt", null, q(t(v)("rechnungswerk", "Schlüssel")), 1),
					R("dd", null, q(i.value.keyHint), 1)
				])) : N("", !0),
				!i.value.canManage && !i.value.storeTooNew ? (Z(), n("p", b6, q(t(v)("rechnungswerk", "Den Schlüssel können nur Nextcloud-Admins eintragen oder entfernen, weil er für alle Werk-Apps dieser Nextcloud gilt.")), 1)) : N("", !0),
				h.value ? (Z(), n("label", x6, [R("span", null, q(t(v)("rechnungswerk", "WerkPlus-Schlüssel")), 1), w(R("input", {
					"onUpdate:modelValue": m[0] ||= (e) => a.value = e,
					class: "rw-input",
					type: "text",
					autocomplete: "off",
					spellcheck: "false",
					placeholder: i.value.keySet ? t(v)("rechnungswerk", "gespeichert, leer lassen") : "wp_…"
				}, null, 8, S6), [[I, a.value]])])) : N("", !0),
				ee.value ? (Z(), n("p", C6, q(t(v)("rechnungswerk", "Mit dem Kauf bekommst du einen eigenen Schlüssel. Trage ihn hier ein, er ersetzt den Testschlüssel.")), 1)) : N("", !0),
				R("div", w6, [
					h.value ? (Z(), B(t(X), {
						key: 0,
						variant: "primary",
						disabled: o.value || !a.value.trim() && !i.value.keySet,
						onClick: O
					}, {
						default: _(() => [J(q(i.value.keySet ? t(v)("rechnungswerk", "Speichern und prüfen") : t(v)("rechnungswerk", "Schlüssel prüfen und speichern")), 1)]),
						_: 1
					}, 8, ["disabled"])) : N("", !0),
					h.value && !i.value.keySet ? (Z(), B(t(X), {
						key: 1,
						disabled: o.value,
						onClick: m[1] ||= (e) => p.value = !0
					}, {
						default: _(() => [J(q(t(v)("rechnungswerk", "30 Tage testen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : N("", !0),
					C.value && t(r).buy ? (Z(), B(t(X), {
						key: 2,
						href: t(r).buy,
						target: "_blank"
					}, {
						default: _(() => [J(q(C.value), 1)]),
						_: 1
					}, 8, ["href"])) : N("", !0),
					i.value.keySet && !i.value.storeTooNew ? (Z(), B(t(X), {
						key: 3,
						disabled: o.value,
						onClick: oe
					}, {
						default: _(() => [J(q(t(v)("rechnungswerk", "Jetzt prüfen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : N("", !0),
					h.value && i.value.keySet ? (Z(), B(t(X), {
						key: 4,
						variant: "tertiary",
						disabled: o.value,
						onClick: m[2] ||= (e) => f.value = !0
					}, {
						default: _(() => [J(q(t(v)("rechnungswerk", "Schlüssel entfernen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : N("", !0)
				]),
				R("div", T6, [
					R("span", E6, q(t(v)("rechnungswerk", "Was an WerkPlus übertragen wird")), 1),
					R("p", D6, q(t(v)("rechnungswerk", "Eine aus dieser Nextcloud abgeleitete Kennung, die Versionen der aktivierten Werk-Apps und, sobald vorhanden, der Schlüssel. Nicht übertragen werden Rechnungen, Kunden oder andere Belegdaten, Personendaten, Nextcloud-Benutzer- oder Datei-IDs.")), 1),
					R("p", O6, q(t(v)("rechnungswerk", "Die Lizenz wird auf diesem Server geprüft. Ist WerkPlus nicht erreichbar, arbeitet RechnungsWerk normal weiter.")), 1),
					R("p", k6, [J(q(t(v)("rechnungswerk", "Kennung dieser Nextcloud:")) + " ", 1), R("code", null, q(i.value.instanceUuid), 1)])
				])
			], 64)) : N("", !0),
			W(cp, {
				open: p.value,
				name: t(v)("rechnungswerk", "WerkPlus 30 Tage testen"),
				message: t(v)("rechnungswerk", "Der Testzeitraum läuft 30 Tage, braucht keine Zahlungsdaten, gilt für alle Werk-Apps dieser Nextcloud und ist je Nextcloud nur einmal möglich. Jetzt starten?"),
				confirmLabel: t(v)("rechnungswerk", "Testzeitraum starten"),
				onClose: m[3] ||= (e) => p.value = !1,
				onConfirm: ae
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			W(cp, {
				open: f.value,
				name: t(v)("rechnungswerk", "WerkPlus-Schlüssel entfernen"),
				message: t(v)("rechnungswerk", "Der Schlüssel wird für alle Werk-Apps dieser Nextcloud entfernt, sie arbeiten danach im freien Umfang. Den Schlüssel kannst du jederzeit wieder eintragen. Fortfahren?"),
				confirmLabel: t(v)("rechnungswerk", "Entfernen"),
				onClose: m[4] ||= (e) => f.value = !1,
				onConfirm: se
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-6a87e4b9"]]);
function j6(e) {
	if (typeof e != "string") return null;
	let t = e.trim().replace(/^#/, "");
	if (t.length === 3 && (t = t.split("").map((e) => e + e).join("")), !/^[0-9a-fA-F]{6}$/.test(t)) return null;
	let n = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, r = parseInt(t, 16);
	return .2126 * n(r >> 16 & 255) + .7152 * n(r >> 8 & 255) + .0722 * n(r & 255);
}
function M6(e, t) {
	let [n, r] = e > t ? [e, t] : [t, e];
	return (n + .05) / (r + .05);
}
function N6(e) {
	let t = j6(e);
	return t === null ? "#000000" : M6(t, 1) >= M6(t, 0) ? "#ffffff" : "#000000";
}
function P6(e) {
	let t = j6(e);
	return t !== null && M6(t, 1) < 4.5;
}
// src/utils/invoiceNumber.ts
function F6(e, t, n, r, i) {
	return e.replace(/\{YYYY\}/g, String(n).padStart(4, "0")).replace(/\{YY\}/g, String(n % 100).padStart(2, "0")).replace(/\{MM\}/g, String(r).padStart(2, "0")).replace(/\{DD\}/g, String(i).padStart(2, "0")).replace(/\{(#+)\}/g, (e, n) => String(t).padStart(n.length, "0"));
}
// src/utils/fileName.ts
var I6 = {
	ä: "ae",
	ö: "oe",
	ü: "ue",
	ß: "ss",
	Ä: "Ae",
	Ö: "Oe",
	Ü: "Ue"
};
function L6(e, t) {
	let n = (e) => String(e).padStart(2, "0"), r = {
		"{nummer}": t.nummer,
		"{YYYY}": String(t.date.getFullYear()),
		"{MM}": n(t.date.getMonth() + 1),
		"{DD}": n(t.date.getDate()),
		"{kunde}": t.kunde.replace(/[äöüßÄÖÜ]/g, (e) => I6[e] ?? e),
		"{typ}": t.typ
	}, i = e.replace(/\{nummer\}|\{YYYY\}|\{MM\}|\{DD\}|\{kunde\}|\{typ\}/g, (e) => r[e]);
	return i = i.replace(/[/\\:*?"<>|]/g, "-").replace(/\s+/g, " ").replace(/^[\s.]+|[\s.]+$/g, "").slice(0, 120), (i || "rechnung-1") + ".pdf";
}
// src/views/SettingsView.vue?vue&type=script&setup=true&lang.ts
var R6 = { class: "rw-view rw-view--narrow" }, z6 = { class: "rw-settings-title" }, B6 = {
	key: 0,
	class: "rw-settingspage"
}, V6 = { class: "rw-settingspage__content" }, H6 = { class: "rw-section" }, U6 = { class: "rw-field" }, W6 = { class: "rw-field" }, G6 = { class: "rw-form-row" }, K6 = { class: "rw-field" }, q6 = { class: "rw-field" }, J6 = { class: "rw-field" }, Y6 = ["placeholder"], X6 = { class: "rw-form-row" }, Z6 = { class: "rw-field" }, Q6 = { class: "rw-field" }, $6 = { class: "rw-field" }, eb = { class: "rw-hint" }, tb = { class: "rw-field" }, nb = ["value"], rb = { class: "rw-hint" }, ib = { class: "rw-section" }, ab = { class: "rw-form-row" }, ob = { class: "rw-field" }, sb = { class: "rw-field" }, cb = { class: "rw-field" }, lb = { class: "rw-hint" }, ub = { class: "rw-section" }, db = { class: "rw-field rw-field--inline" }, fb = { class: "rw-accent" }, pb = ["aria-label"], mb = { class: "rw-field" }, hb = { class: "rw-accent-preview" }, gb = { class: "rw-hint" }, _b = {
	key: 0,
	class: "rw-hint"
}, vb = { class: "rw-field" }, yb = { class: "rw-logo" }, bb = ["src", "alt"], xb = {
	key: 1,
	class: "rw-logo__empty"
}, Sb = { class: "rw-logo__actions" }, Cb = { class: "rw-hint" }, wb = { class: "rw-section" }, Tb = { class: "rw-field" }, Eb = { class: "rw-hint" }, Db = { class: "rw-field" }, Ob = { class: "rw-hint" }, kb = { class: "rw-field rw-reset-mode" }, Ab = { class: "rw-hint" }, jb = { class: "rw-section" }, Mb = { class: "rw-field" }, Nb = { class: "rw-hint" }, Pb = { class: "rw-field rw-reset-mode" }, Fb = { class: "rw-hint" }, Ib = { class: "rw-section" }, Lb = { class: "rw-field" }, Rb = { class: "rw-hint" }, zb = { class: "rw-section" }, Bb = {
	key: 0,
	class: "rw-field"
}, Vb = ["placeholder"], Hb = { class: "rw-hint" }, Ub = {
	key: 1,
	class: "rw-field tax-rate-field"
}, Wb = ["value"], Gb = { class: "rw-section" }, Kb = { class: "rw-field rw-field--narrow" }, qb = { class: "rw-hint" }, Jb = { class: "rw-section" }, Yb = { class: "rw-field" }, Xb = { class: "rw-hint" }, Zb = { class: "rw-form-row" }, Qb = { class: "rw-field" }, $b = { class: "rw-field" }, e8 = { class: "rw-section" }, t8 = { class: "rw-field" }, n8 = { class: "rw-archive-folder" }, r8 = {
	key: 0,
	class: "rw-archive-folder__path"
}, i8 = {
	key: 1,
	class: "rw-archive-folder__empty"
}, a8 = { class: "rw-field" }, o8 = ["placeholder"], s8 = { class: "rw-hint" }, c8 = { class: "rw-section" }, l8 = { class: "rw-hint" }, u8 = { class: "rw-form-row" }, d8 = { class: "rw-field" }, f8 = { class: "rw-field rw-field--narrow" }, p8 = { class: "rw-field rw-field--narrow" }, m8 = { value: "none" }, h8 = { class: "rw-form-row" }, g8 = { class: "rw-field" }, _8 = { class: "rw-field" }, v8 = ["placeholder"], y8 = { class: "smtp-test" }, b8 = { class: "rw-section" }, x8 = { class: "rw-hint" }, S8 = { class: "rw-form-row" }, C8 = { class: "rw-field" }, w8 = { class: "rw-field rw-field--narrow" }, T8 = { class: "rw-field rw-field--narrow" }, E8 = { class: "rw-form-row" }, D8 = { class: "rw-field" }, O8 = { class: "rw-field" }, k8 = ["placeholder"], A8 = { class: "rw-section" }, j8 = { class: "rw-hint" }, M8 = { class: "rw-section" }, N8 = { class: "rw-hint rw-access-intro" }, P8 = { class: "rw-access-group" }, F8 = { class: "rw-access-label" }, I8 = { class: "rw-hint rw-access-desc" }, L8 = { class: "rw-access-group" }, R8 = { class: "rw-access-label" }, z8 = { class: "rw-hint rw-access-desc" }, B8 = { class: "rw-section" }, V8 = { class: "rw-section" }, H8 = { class: "rw-action-bar" }, U8 = /*#__PURE__*/ Q(/* @__PURE__ */ K({
	__name: "SettingsView",
	setup(e) {
		let r = Vr(), i = du(), a = b(null), o = b([]), s = z(() => {
			let e = o.value, t = a.value?.timezone ?? "";
			return t !== "" && !e.includes(t) && (e = [t, ...e]), [{
				id: "",
				label: v("rechnungswerk", "Automatisch")
			}, ...e.map((e) => ({
				id: e,
				label: e
			}))];
		}), c = z({
			get: () => a.value?.timezone ?? "",
			set(e) {
				a.value && (a.value.timezone = e || null);
			}
		}), l = z(() => !!a.value?.vatId?.trim() || !!a.value?.registerNumber?.trim()), u = z(() => [
			{
				label: v("rechnungswerk", "Firma"),
				items: [
					{
						key: "firma",
						label: v("rechnungswerk", "Firma"),
						icon: m4
					},
					{
						key: "bank",
						label: v("rechnungswerk", "Bankverbindung"),
						icon: b4
					},
					{
						key: "branding",
						label: v("rechnungswerk", "Branding"),
						icon: E4
					}
				]
			},
			{
				label: v("rechnungswerk", "Belege"),
				items: [
					{
						key: "rechnungsnummer",
						label: v("rechnungswerk", "Rechnungsnummer"),
						icon: ts
					},
					{
						key: "angebotsnummer",
						label: v("rechnungswerk", "Angebotsnummer"),
						icon: M4
					},
					{
						key: "dateiname",
						label: v("rechnungswerk", "PDF-Dateiname"),
						icon: Ja
					},
					{
						key: "texte",
						label: v("rechnungswerk", "Standardtexte"),
						icon: R4
					}
				]
			},
			{
				label: v("rechnungswerk", "Buchhaltung"),
				items: [{
					key: "steuer",
					label: v("rechnungswerk", "Steuer"),
					icon: W4
				}, {
					key: "zahlung",
					label: v("rechnungswerk", "Zahlung"),
					icon: X4
				}]
			},
			{
				label: v("rechnungswerk", "Versand"),
				items: [
					{
						key: "versand",
						label: v("rechnungswerk", "Versand"),
						icon: n3
					},
					{
						key: "smtp",
						label: v("rechnungswerk", "Eigenes SMTP-Konto"),
						icon: c3
					},
					{
						key: "datev",
						label: v("rechnungswerk", "DATEV-Rückmeldung"),
						icon: m3
					}
				]
			},
			{
				label: v("rechnungswerk", "Ablage & Zugriff"),
				items: [{
					key: "ablage",
					label: v("rechnungswerk", "Ablage in Nextcloud"),
					icon: b3
				}, {
					key: "zugriff",
					label: v("rechnungswerk", "Zugriff & Administration"),
					icon: E3
				}]
			},
			{
				label: v("rechnungswerk", "Lizenz"),
				items: [{
					key: "werkplus",
					label: v("rechnungswerk", "WerkPlus"),
					icon: M3
				}, {
					key: "apikeys",
					label: v("rechnungswerk", "API-Schlüssel"),
					icon: R3
				}]
			}
		]), d = b("firma");
		function f() {
			r.push({ name: "text-snippets" });
		}
		let p = b(null), m = b(!1), h = b(""), g = b(null);
		async function y(e) {
			h.value = e, await Ue(), g.value?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}
		let x = b(!1), S = b(!1), C = b(!1), te = b(!1), T = b(!1), ne = b(0), re = b((/* @__PURE__ */ new Date()).getFullYear()), ie = b((/* @__PURE__ */ new Date()).getMonth() + 1), E = b((/* @__PURE__ */ new Date()).getDate()), D = b(null), O = b(0), ae = b(null), oe = b(null), se = z(() => a.value?.accentColor || "#2c3e50"), ce = z(() => ({
			background: se.value,
			color: N6(se.value)
		})), k = z(() => P6(se.value));
		function A(e) {
			a.value && (a.value.accentColor = e ?? null);
		}
		let le = b([]), ue = b([]), de = b([]), fe = b(!1), j = b(!1), M = b(""), pe = null, me = b(""), P = b(""), he = b(!1), ge = b(""), F = b(!1), _e = b(!1), ve = z(() => a.value?.logoFileId ? cu(a.value.logoFileId) : ""), ye = z(() => fe.value ? v("rechnungswerk", "Suche läuft\xA0…") : M.value.trim().length < 2 ? v("rechnungswerk", "Tippe einen Namen (mind. 2 Zeichen), um Nutzer oder Gruppen zu finden.") : v("rechnungswerk", "Keine Treffer.")), be = z(() => a.value?.numberResetMode === "continuous" || re.value === D.value ? ne.value : 0), xe = z(() => be.value + 1), Se = z(() => {
			if (!a.value) return "";
			let e = oe.value && oe.value > 0 ? oe.value : xe.value;
			return F6(a.value.numberFormat || "RE-{YYYY}-{####}", e, re.value, ie.value, E.value);
		}), Ce = z(() => {
			if (!a.value) return "";
			let e = a.value.quoteNumberResetMode === "continuous" || re.value === ae.value ? O.value : 0;
			return F6(a.value.quoteNumberFormat || "AN-{YYYY}-{####}", e + 1, re.value, ie.value, E.value);
		}), we = z(() => a.value ? L6(a.value.fileNameFormat || "{nummer}", {
			nummer: Se.value,
			date: /* @__PURE__ */ new Date(),
			kunde: "Muster GmbH",
			typ: "Rechnung"
		}) : "");
		Xe(async () => {
			try {
				await i.fetch(), De();
				let e = await ac();
				le.value = Te(e.admins), ue.value = Te(e.users);
			} catch (e) {
				Ge(e, v("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function Te(e) {
			return e.map((e) => ({
				id: e,
				type: e.startsWith("group:") ? "group" : "user",
				displayName: e.replace(/^(user|group):/, "")
			}));
		}
		function Ee(e) {
			M.value = e, pe && clearTimeout(pe), e.trim().length < 2 ? (de.value = [], fe.value = !1) : (fe.value = !0, pe = setTimeout(async () => {
				try {
					de.value = await sc(e.trim());
				} catch {
					de.value = [];
				} finally {
					fe.value = !1;
				}
			}, 300));
		}
		function De() {
			let e = i.settings;
			if (e) {
				ne.value = e.numberCounter, D.value = e.numberCounterYear, O.value = e.quoteNumberCounter, ae.value = e.quoteNumberCounterYear;
				{
					let t = e.numberResetMode === "continuous" || re.value === e.numberCounterYear ? e.numberCounter : 0;
					oe.value = t + 1;
				}
				p.value = e.archiveFolderPath ?? null, o.value = e.timezones ?? [], a.value = {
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
					closingDefault: e.closingDefault
				};
			}
		}
		function Oe(e) {
			a.value && (e ? x.value = !0 : a.value.smallBusiness = !1);
		}
		function ke() {
			x.value = !1, a.value && (a.value.smallBusiness = !0);
		}
		function Ae(e) {
			a.value && (e ? S.value = !0 : a.value.datevAutoSend = !1);
		}
		function je() {
			S.value = !1, a.value && (a.value.datevAutoSend = !0);
		}
		function Me(e) {
			a.value && (e ? C.value = !0 : a.value.archiveEnabled = !1);
		}
		function Ne() {
			C.value = !1, a.value && (a.value.archiveEnabled = !0);
		}
		function Pe(e) {
			a.value && e !== a.value.numberResetMode && (e === "continuous" ? te.value = !0 : a.value.numberResetMode = "yearly");
		}
		function Fe() {
			te.value = !1, a.value && (a.value.numberResetMode = "continuous");
		}
		function Ie(e) {
			a.value && e !== a.value.quoteNumberResetMode && (e === "continuous" ? T.value = !0 : a.value.quoteNumberResetMode = "yearly");
		}
		function Le() {
			T.value = !1, a.value && (a.value.quoteNumberResetMode = "continuous");
		}
		async function Re() {
			let e;
			try {
				e = await Cy(v("rechnungswerk", "Zielordner für die Ablage wählen")).setMultiSelect(!1).setMimeTypeFilter(["httpd/unix-directory"]).allowDirectories(!0).addButton({
					label: v("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof by) return;
				Ge(e, v("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				m.value = !0, h.value = "";
				try {
					let t = await lu(e);
					a.value && (a.value.archiveFolderId = t.archiveFolderId), p.value = t.archiveFolderPath;
				} catch (e) {
					Ge(e, v("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				} finally {
					m.value = !1;
				}
			}
		}
		async function ze() {
			m.value = !0, h.value = "";
			try {
				await uu(), a.value && (a.value.archiveFolderId = null, a.value.archiveEnabled = !1), p.value = null;
			} catch (e) {
				Ge(e, v("rechnungswerk", "Zielordner konnte nicht entfernt werden."));
			} finally {
				m.value = !1;
			}
		}
		async function Be() {
			let e;
			try {
				e = await Cy(v("rechnungswerk", "Firmenlogo wählen")).setMultiSelect(!1).setMimeTypeFilter([
					"image/png",
					"image/jpeg",
					"image/gif"
				]).addButton({
					label: v("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof by) return;
				Ge(e, v("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				_e.value = !0, h.value = "";
				try {
					let t = await ou(e);
					a.value && (a.value.logoFileId = t.logoFileId);
				} catch (e) {
					Ge(e, v("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				} finally {
					_e.value = !1;
				}
			}
		}
		async function Ve() {
			_e.value = !0, h.value = "";
			try {
				await su(), a.value && (a.value.logoFileId = null);
			} catch (e) {
				Ge(e, v("rechnungswerk", "Logo konnte nicht entfernt werden."));
			} finally {
				_e.value = !1;
			}
		}
		async function He() {
			if (!a.value) return;
			h.value = "";
			let e = (a.value.numberFormat || "").trim();
			if (a.value.numberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(e)) {
				y(v("rechnungswerk", "Bei jährlichem Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let t = oe.value;
			if (t == null || !Number.isInteger(t) || t < 1) {
				y(v("rechnungswerk", "Die nächste Rechnungsnummer muss eine ganze Zahl ab 1 sein."));
				return;
			}
			if (t < xe.value) {
				y(v("rechnungswerk", "Die nächste Rechnungsnummer muss mindestens {min} sein, da bereits die Nummer {issued} vergeben wurde.", {
					min: xe.value,
					issued: be.value
				}));
				return;
			}
			let n = (a.value.quoteNumberFormat || "").trim();
			if (a.value.quoteNumberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(n)) {
				y(v("rechnungswerk", "Bei jährlichem Angebots-Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let r = (a.value.fileNameFormat || "").trim();
			if (r !== "" && !r.includes("{nummer}")) {
				y(v("rechnungswerk", "Das Dateinamen-Schema muss den Platzhalter {nummer} enthalten, damit Dateinamen eindeutig bleiben."));
				return;
			}
			let o = [
				{
					value: a.value.contactEmail,
					label: v("rechnungswerk", "Kontakt-E-Mail")
				},
				{
					value: a.value.smtpFromEmail,
					label: v("rechnungswerk", "Absender-E-Mail")
				},
				{
					value: a.value.datevUploadMail,
					label: v("rechnungswerk", "DATEV-Upload-Mail")
				}
			];
			for (let { value: e, label: t } of o) {
				let n = (e || "").trim();
				if (n !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n)) {
					y(v("rechnungswerk", "Bitte eine gültige E-Mail-Adresse angeben ({field}).", { field: t }));
					return;
				}
			}
			j.value = !0;
			try {
				let e = { ...a.value };
				t > xe.value && (e.numberCounter = t - 1), delete e.logoFileId, delete e.archiveFolderId, me.value !== "" && (e.smtpPassword = me.value), P.value !== "" && (e.imapPassword = P.value);
				try {
					await i.save(e);
				} catch (e) {
					Ge(e, v("rechnungswerk", "Speichern der Einstellungen fehlgeschlagen."));
					return;
				}
				try {
					await oc({
						admins: le.value.map((e) => e.id),
						users: ue.value.map((e) => e.id)
					});
				} catch (e) {
					Ge(e, v("rechnungswerk", "Einstellungen gespeichert, aber die Zugriffsrechte konnten nicht gespeichert werden. Bitte erneut speichern."));
					return;
				}
				me.value = "", P.value = "", De();
			} finally {
				j.value = !1;
			}
		}
		async function We() {
			if (a.value?.smtpHost) {
				he.value = !0, ge.value = "";
				try {
					await ru({
						host: a.value.smtpHost,
						port: a.value.smtpPort ?? 587,
						security: a.value.smtpSecurity || "starttls",
						user: a.value.smtpUser ?? "",
						password: me.value
					}), F.value = !0, ge.value = v("rechnungswerk", "Verbindung erfolgreich.");
				} catch (e) {
					F.value = !1, ge.value = e.message ?? v("rechnungswerk", "Verbindung fehlgeschlagen.");
				} finally {
					he.value = !1;
				}
			}
		}
		function Ge(e, t) {
			y(e.message ?? t), console.error("[rechnungswerk] settings:", e);
		}
		return (e, r) => (Z(), n("div", R6, [
			R("h2", z6, q(t(v)("rechnungswerk", "Verwaltung")), 1),
			R("div", {
				ref_key: "errorAnchor",
				ref: g
			}, [h.value ? (Z(), B(t($), {
				key: 0,
				type: "error",
				text: h.value
			}, null, 8, ["text"])) : N("", !0)], 512),
			a.value ? (Z(), n("div", B6, [W(iy, {
				groups: u.value,
				modelValue: d.value,
				ariaLabel: t(v)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": r[0] ||= (e) => d.value = e
			}, null, 8, [
				"groups",
				"modelValue",
				"ariaLabel"
			]), R("div", V6, [
				w(R("section", H6, [
					R("h3", null, q(t(v)("rechnungswerk", "Firma")), 1),
					R("label", U6, [R("span", null, q(t(v)("rechnungswerk", "Firmenname")), 1), w(R("input", {
						"onUpdate:modelValue": r[1] ||= (e) => a.value.companyName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.companyName]])]),
					R("label", W6, [R("span", null, q(t(v)("rechnungswerk", "Adresse")), 1), w(R("textarea", {
						"onUpdate:modelValue": r[2] ||= (e) => a.value.companyAddress = e,
						class: "rw-input",
						rows: "3"
					}, null, 512), [[I, a.value.companyAddress]])]),
					R("div", G6, [R("label", K6, [R("span", null, q(t(v)("rechnungswerk", "USt-IdNr.")), 1), w(R("input", {
						"onUpdate:modelValue": r[3] ||= (e) => a.value.vatId = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.vatId]])]), R("label", q6, [R("span", null, q(t(v)("rechnungswerk", "Steuernummer")), 1), w(R("input", {
						"onUpdate:modelValue": r[4] ||= (e) => a.value.taxNumber = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.taxNumber]])])]),
					R("label", J6, [R("span", null, q(t(v)("rechnungswerk", "Registernummer")), 1), w(R("input", {
						"onUpdate:modelValue": r[5] ||= (e) => a.value.registerNumber = e,
						class: "rw-input",
						type: "text",
						placeholder: t(v)("rechnungswerk", "z. B. HRB 12345, Amtsgericht Stuttgart")
					}, null, 8, Y6), [[I, a.value.registerNumber]])]),
					l.value ? N("", !0) : (Z(), B(t($), {
						key: 0,
						type: "warning",
						heading: t(v)("rechnungswerk", "Deine E-Rechnungen lösen bei Prüfprogrammen einen Fehler aus."),
						text: t(v)("rechnungswerk", "Ohne USt-IdNr. oder Registernummer (z. B. Handelsregister) meldet die Prüfung nach EN 16931 einen Fehler. Steuerlich ist das unschädlich, die Steuernummer reicht als Pflichtangabe. Manche Unternehmen weisen solche Rechnungen aber automatisch zurück. Trage für Rechnungen an Unternehmen deshalb eines der beiden Felder ein. Eine USt-IdNr. kannst du kostenlos beim Bundeszentralamt für Steuern beantragen, auch als Kleinunternehmer.")
					}, null, 8, ["heading", "text"])),
					R("div", X6, [
						R("label", Z6, [R("span", null, q(t(v)("rechnungswerk", "Ansprechpartner")), 1), w(R("input", {
							"onUpdate:modelValue": r[6] ||= (e) => a.value.contactPerson = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[I, a.value.contactPerson]])]),
						R("label", Q6, [R("span", null, q(t(v)("rechnungswerk", "Telefon")), 1), w(R("input", {
							"onUpdate:modelValue": r[7] ||= (e) => a.value.contactPhone = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[I, a.value.contactPhone]])]),
						R("label", $6, [R("span", null, q(t(v)("rechnungswerk", "Kontakt-E-Mail")), 1), w(R("input", {
							"onUpdate:modelValue": r[8] ||= (e) => a.value.contactEmail = e,
							class: "rw-input",
							type: "email"
						}, null, 512), [[I, a.value.contactEmail]])])
					]),
					R("p", eb, q(t(v)("rechnungswerk", "Ansprechpartner und Kontaktdaten erscheinen auf jeder Rechnung (für Rückfragen des Kunden).")), 1),
					R("label", tb, [R("span", null, q(t(v)("rechnungswerk", "Zeitzone")), 1), w(R("select", {
						"onUpdate:modelValue": r[9] ||= (e) => c.value = e,
						class: "rw-input"
					}, [(Z(!0), n(G, null, V(s.value, (e) => (Z(), n("option", {
						key: e.id,
						value: e.id
					}, q(e.label), 9, nb))), 128))], 512), [[ee, c.value]])]),
					R("p", rb, q(t(v)("rechnungswerk", "Bestimmt, welcher Tag „heute“ ist: Rechnungsdatum, Jahr der Rechnungsnummer, Fälligkeit und Zahlungsdatum. Automatisch nimmt die Zeitzone des Servers, ist dort keine eingestellt, Europe/Berlin.")), 1)
				], 512), [[L, d.value === "firma"]]),
				w(R("section", ib, [
					R("h3", null, q(t(v)("rechnungswerk", "Bankverbindung")), 1),
					R("div", ab, [R("label", ob, [R("span", null, q(t(v)("rechnungswerk", "IBAN")), 1), w(R("input", {
						"onUpdate:modelValue": r[10] ||= (e) => a.value.iban = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.iban]])]), R("label", sb, [R("span", null, q(t(v)("rechnungswerk", "BIC")), 1), w(R("input", {
						"onUpdate:modelValue": r[11] ||= (e) => a.value.bic = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.bic]])])]),
					R("label", cb, [R("span", null, q(t(v)("rechnungswerk", "Bankname")), 1), w(R("input", {
						"onUpdate:modelValue": r[12] ||= (e) => a.value.bankName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.bankName]])]),
					W(t(Ke), {
						type: "switch",
						modelValue: a.value.girocodeEnabled,
						disabled: !a.value.iban && !a.value.girocodeEnabled,
						"onUpdate:modelValue": r[13] ||= (e) => {
							a.value && (a.value.girocodeEnabled = e);
						}
					}, {
						default: _(() => [J(q(t(v)("rechnungswerk", "Girocode (Bezahl-QR-Code) auf Rechnungen anzeigen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					R("p", lb, q(t(v)("rechnungswerk", "Druckt einen EPC-QR-Code neben die Bankverbindung: Kunden scannen ihn mit der Banking-App, Empfänger, Betrag und Verwendungszweck sind vorausgefüllt. Erscheint nur auf Rechnungen mit positivem Betrag, nicht auf Stornobelegen.")), 1)
				], 512), [[L, d.value === "bank"]]),
				w(R("section", ub, [
					R("h3", null, q(t(v)("rechnungswerk", "Branding")), 1),
					R("div", db, [R("span", null, q(t(v)("rechnungswerk", "Akzentfarbe")), 1), R("div", fb, [W(t(c4), {
						modelValue: se.value,
						advancedFields: "",
						"onUpdate:modelValue": A
					}, {
						default: _(() => [R("button", {
							type: "button",
							class: "rw-accent__trigger",
							"aria-label": t(v)("rechnungswerk", "Akzentfarbe") + ": " + se.value.toUpperCase(),
							style: pt(ce.value)
						}, q(se.value.toUpperCase()), 13, pb)]),
						_: 1
					}, 8, ["modelValue"]), a.value.accentColor ? (Z(), B(t(X), {
						key: 0,
						variant: "tertiary",
						onClick: r[14] ||= (e) => a.value.accentColor = null
					}, {
						default: _(() => [J(q(t(v)("rechnungswerk", "Zurücksetzen")), 1)]),
						_: 1
					})) : N("", !0)])]),
					R("div", mb, [
						R("table", hb, [R("thead", null, [R("tr", { style: pt(ce.value) }, [...r[44] ||= [
							R("th", null, "Beschreibung", -1),
							R("th", { class: "num" }, "Menge", -1),
							R("th", { class: "num" }, "Einzelpreis", -1),
							R("th", { class: "num" }, "Betrag", -1)
						]], 4)]), r[45] ||= R("tbody", null, [R("tr", null, [
							R("td", null, "Beratungsleistung"),
							R("td", { class: "num" }, "2"),
							R("td", { class: "num" }, "95,00 €"),
							R("td", { class: "num" }, "190,00 €")
						])], -1)]),
						R("p", gb, q(t(v)("rechnungswerk", "So erscheint die Kopfzeile der Positionstabelle auf der Rechnung.")), 1),
						k.value ? (Z(), n("p", _b, q(t(v)("rechnungswerk", "Auf dieser Farbe wäre weiße Schrift zu blass, deshalb steht sie schwarz auf der Rechnung. Die Farbe selbst bleibt unverändert.")), 1)) : N("", !0)
					]),
					R("div", vb, [
						R("span", null, q(t(v)("rechnungswerk", "Firmenlogo")), 1),
						R("div", yb, [a.value.logoFileId ? (Z(), n("img", {
							key: 0,
							src: ve.value,
							alt: t(v)("rechnungswerk", "Firmenlogo"),
							class: "rw-logo__preview"
						}, null, 8, bb)) : (Z(), n("span", xb, q(t(v)("rechnungswerk", "Kein Logo gewählt")), 1)), R("div", Sb, [W(t(X), {
							disabled: _e.value,
							onClick: Be
						}, {
							default: _(() => [J(q(a.value.logoFileId ? t(v)("rechnungswerk", "Logo ändern") : t(v)("rechnungswerk", "Logo wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]), a.value.logoFileId ? (Z(), B(t(X), {
							key: 0,
							variant: "tertiary",
							disabled: _e.value,
							onClick: Ve
						}, {
							default: _(() => [J(q(t(v)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : N("", !0)])]),
						R("p", Cb, q(t(v)("rechnungswerk", "Wird oben auf der Rechnung angezeigt. PNG, JPEG oder GIF.")), 1)
					])
				], 512), [[L, d.value === "branding"]]),
				w(R("section", wb, [
					R("h3", null, q(t(v)("rechnungswerk", "Rechnungsnummer")), 1),
					R("label", Tb, [R("span", null, q(t(v)("rechnungswerk", "Format")), 1), w(R("input", {
						"onUpdate:modelValue": r[15] ||= (e) => a.value.numberFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.numberFormat]])]),
					R("p", Eb, [
						J(q(t(v)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						r[46] ||= R("br", null, null, -1),
						J(" " + q(t(v)("rechnungswerk", "Vorschau: {preview}", { preview: Se.value })), 1)
					]),
					R("label", Db, [R("span", null, q(t(v)("rechnungswerk", "Nächste Rechnungsnummer")), 1), w(R("input", {
						"onUpdate:modelValue": r[16] ||= (e) => oe.value = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1"
					}, null, 512), [[
						I,
						oe.value,
						void 0,
						{ number: !0 }
					]])]),
					R("p", Ob, q(t(v)("rechnungswerk", "Die laufende Nummer der nächsten Rechnung. Zum Einstieg in eine bestehende Nummernfolge hier den gewünschten Wert setzen. Nummern lassen sich nur vorwärts setzen, nie unter eine bereits vergebene.")), 1),
					R("div", kb, [
						R("span", null, q(t(v)("rechnungswerk", "Nummernkreis")), 1),
						W(t(Ke), {
							type: "radio",
							name: "rw-reset-mode",
							value: "yearly",
							modelValue: a.value.numberResetMode,
							"onUpdate:modelValue": Pe
						}, {
							default: _(() => [J(q(t(v)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						W(t(Ke), {
							type: "radio",
							name: "rw-reset-mode",
							value: "continuous",
							modelValue: a.value.numberResetMode,
							"onUpdate:modelValue": Pe
						}, {
							default: _(() => [J(q(t(v)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					R("p", Ab, q(t(v)("rechnungswerk", "Bei „Jährlich zurücksetzen“ muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten, sonst entstehen doppelte Rechnungsnummern. „Fortlaufend“ kommt ohne Jahr aus.")), 1)
				], 512), [[L, d.value === "rechnungsnummer"]]),
				w(R("section", jb, [
					R("h3", null, q(t(v)("rechnungswerk", "Angebotsnummer")), 1),
					R("label", Mb, [R("span", null, q(t(v)("rechnungswerk", "Format")), 1), w(R("input", {
						"onUpdate:modelValue": r[17] ||= (e) => a.value.quoteNumberFormat = e,
						class: "rw-input",
						type: "text",
						placeholder: "AN-{YYYY}-{####}"
					}, null, 512), [[I, a.value.quoteNumberFormat]])]),
					R("p", Nb, [
						J(q(t(v)("rechnungswerk", "Eigener, von den Rechnungen unabhängiger Nummernkreis. Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						r[47] ||= R("br", null, null, -1),
						J(" " + q(t(v)("rechnungswerk", "Vorschau: {preview}", { preview: Ce.value })), 1)
					]),
					R("div", Pb, [
						R("span", null, q(t(v)("rechnungswerk", "Nummernkreis")), 1),
						W(t(Ke), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "yearly",
							modelValue: a.value.quoteNumberResetMode,
							"onUpdate:modelValue": Ie
						}, {
							default: _(() => [J(q(t(v)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						W(t(Ke), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "continuous",
							modelValue: a.value.quoteNumberResetMode,
							"onUpdate:modelValue": Ie
						}, {
							default: _(() => [J(q(t(v)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					R("p", Fb, q(t(v)("rechnungswerk", "Angebote haben keine gesetzliche Nummernkreis-Pflicht; Lücken sind erlaubt. Bei „Jährlich zurücksetzen“ muss das Format dennoch eine Jahreskomponente enthalten.")), 1)
				], 512), [[L, d.value === "angebotsnummer"]]),
				w(R("section", Ib, [
					R("h3", null, q(t(v)("rechnungswerk", "PDF-Dateiname")), 1),
					R("label", Lb, [R("span", null, q(t(v)("rechnungswerk", "Schema")), 1), w(R("input", {
						"onUpdate:modelValue": r[18] ||= (e) => a.value.fileNameFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.fileNameFormat]])]),
					R("p", Rb, [
						J(q(t(v)("rechnungswerk", "Gilt für Download, Kundenmail und DATEV-Mail. Platzhalter: {nummer} Rechnungsnummer, {YYYY}/{MM}/{DD} Rechnungsdatum, {kunde} Kundenname, {typ} Rechnung/Storno. {nummer} ist Pflicht.")) + " ", 1),
						r[48] ||= R("br", null, null, -1),
						J(" " + q(t(v)("rechnungswerk", "Vorschau: {preview}", { preview: we.value })), 1)
					])
				], 512), [[L, d.value === "dateiname"]]),
				w(R("section", zb, [
					R("h3", null, q(t(v)("rechnungswerk", "Steuer")), 1),
					W(t(Ke), {
						type: "switch",
						modelValue: a.value.smallBusiness,
						"onUpdate:modelValue": Oe
					}, {
						default: _(() => [J(q(t(v)("rechnungswerk", "Kleinunternehmer nach §19 UStG (kein USt-Ausweis)")), 1)]),
						_: 1
					}, 8, ["modelValue"]),
					a.value.smallBusiness ? (Z(), n("label", Bb, [
						R("span", null, q(t(v)("rechnungswerk", "Hinweistext auf der Rechnung (§ 19 UStG)")), 1),
						w(R("textarea", {
							"onUpdate:modelValue": r[19] ||= (e) => a.value.smallBusinessNote = e,
							class: "rw-input",
							rows: "2",
							placeholder: t(hu)
						}, null, 8, Vb), [[I, a.value.smallBusinessNote]]),
						R("span", Hb, q(t(v)("rechnungswerk", "Erscheint bei aktiviertem Kleinunternehmer-Status auf der Rechnung. Leer lassen für den Standardtext.")), 1)
					])) : N("", !0),
					a.value.smallBusiness ? N("", !0) : (Z(), n("label", Ub, [R("span", null, q(t(v)("rechnungswerk", "Standard-USt-Satz")), 1), w(R("select", {
						"onUpdate:modelValue": r[20] ||= (e) => a.value.defaultTaxRateBp = e,
						class: "rw-input"
					}, [(Z(!0), n(G, null, V(t(mu), (e) => (Z(), n("option", {
						key: e,
						value: e
					}, q(t(ju)(e)), 9, Wb))), 128))], 512), [[
						ee,
						a.value.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])]))
				], 512), [[L, d.value === "steuer"]]),
				w(R("section", Gb, [
					R("h3", null, q(t(v)("rechnungswerk", "Zahlung")), 1),
					R("label", Kb, [R("span", null, q(t(v)("rechnungswerk", "Standard-Zahlungsziel (Tage)")), 1), w(R("input", {
						"onUpdate:modelValue": r[21] ||= (e) => a.value.defaultPaymentTermDays = e,
						class: "rw-input",
						type: "number",
						min: "0",
						step: "1",
						placeholder: "14"
					}, null, 512), [[
						I,
						a.value.defaultPaymentTermDays,
						void 0,
						{ number: !0 }
					]])]),
					R("p", qb, q(t(v)("rechnungswerk", "Wird bei neuen Rechnungen als Zahlungsziel vorbelegt. Leer lassen für kein Standardziel.")), 1)
				], 512), [[L, d.value === "zahlung"]]),
				w(R("section", Jb, [
					R("h3", null, q(t(v)("rechnungswerk", "Versand")), 1),
					R("label", Yb, [R("span", null, q(t(v)("rechnungswerk", "DATEV-Upload-Mail")), 1), w(R("input", {
						"onUpdate:modelValue": r[22] ||= (e) => a.value.datevUploadMail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[I, a.value.datevUploadMail]])]),
					W(t(Ke), {
						type: "switch",
						modelValue: a.value.datevAutoSend,
						disabled: !a.value.datevUploadMail,
						"onUpdate:modelValue": Ae
					}, {
						default: _(() => [J(q(t(v)("rechnungswerk", "E-Rechnung beim Festschreiben automatisch an DATEV senden")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					R("p", Xb, q(t(v)("rechnungswerk", "Sendet bei jedem Festschreiben automatisch eine E-Mail mit der ZUGFeRD-PDF an die DATEV-Upload-Mail.")), 1),
					R("div", Zb, [R("label", Qb, [R("span", null, q(t(v)("rechnungswerk", "Absender-Name")), 1), w(R("input", {
						"onUpdate:modelValue": r[23] ||= (e) => a.value.smtpFromName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.smtpFromName]])]), R("label", $b, [R("span", null, q(t(v)("rechnungswerk", "Absender-E-Mail")), 1), w(R("input", {
						"onUpdate:modelValue": r[24] ||= (e) => a.value.smtpFromEmail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[I, a.value.smtpFromEmail]])])])
				], 512), [[L, d.value === "versand"]]),
				w(R("section", e8, [
					R("h3", null, q(t(v)("rechnungswerk", "Ablage in Nextcloud")), 1),
					R("div", t8, [R("span", null, q(t(v)("rechnungswerk", "Zielordner")), 1), R("div", n8, [
						p.value ? (Z(), n("span", r8, q(p.value), 1)) : (Z(), n("span", i8, q(t(v)("rechnungswerk", "Kein Ordner gewählt")), 1)),
						W(t(X), {
							disabled: m.value,
							onClick: Re
						}, {
							default: _(() => [J(q(p.value ? t(v)("rechnungswerk", "Ordner ändern") : t(v)("rechnungswerk", "Ordner wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						p.value ? (Z(), B(t(X), {
							key: 2,
							variant: "tertiary",
							disabled: m.value,
							onClick: ze
						}, {
							default: _(() => [J(q(t(v)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : N("", !0)
					])]),
					W(t(Ke), {
						type: "switch",
						modelValue: a.value.archiveEnabled,
						disabled: !a.value.archiveFolderId,
						"onUpdate:modelValue": Me
					}, {
						default: _(() => [J(q(t(v)("rechnungswerk", "ZUGFeRD-PDF beim Festschreiben automatisch im Zielordner ablegen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					R("label", a8, [R("span", null, q(t(v)("rechnungswerk", "Unterordner (optional)")), 1), w(R("input", {
						"onUpdate:modelValue": r[25] ||= (e) => a.value.archiveSubfolder = e,
						class: "rw-input",
						type: "text",
						placeholder: t(v)("rechnungswerk", "z. B. {YYYY}")
					}, null, 8, o8), [[I, a.value.archiveSubfolder]])]),
					R("p", s8, [
						J(q(t(v)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {MM} Monat, {DD} Tag (Rechnungsdatum). Unterordner werden bei Bedarf angelegt. Vorhandene Dateien werden nie überschrieben.")) + " ", 1),
						r[49] ||= R("br", null, null, -1),
						J(" " + q(t(v)("rechnungswerk", "Komfort-Ablage für den Team-Zugriff. Kein revisionssicheres Archiv, die GoBD-Archivierung erfolgt über DATEV bzw. Steuerberater.")), 1)
					])
				], 512), [[L, d.value === "ablage"]]),
				w(R("section", c8, [
					R("h3", null, q(t(v)("rechnungswerk", "Eigenes SMTP-Konto (optional)")), 1),
					R("p", l8, q(t(v)("rechnungswerk", "Ohne eigenes Konto wird der globale Nextcloud-Mailserver genutzt. Mit eigenem Konto gehen Rechnungs-Mails über diesen Server – nutze ein Konto, das die Absenderadresse besitzt (SPF/DMARC).")), 1),
					R("div", u8, [
						R("label", d8, [R("span", null, q(t(v)("rechnungswerk", "Server (Host)")), 1), w(R("input", {
							"onUpdate:modelValue": r[26] ||= (e) => a.value.smtpHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "smtp.example.com"
						}, null, 512), [[I, a.value.smtpHost]])]),
						R("label", f8, [R("span", null, q(t(v)("rechnungswerk", "Port")), 1), w(R("input", {
							"onUpdate:modelValue": r[27] ||= (e) => a.value.smtpPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "587"
						}, null, 512), [[
							I,
							a.value.smtpPort,
							void 0,
							{ number: !0 }
						]])]),
						R("label", p8, [R("span", null, q(t(v)("rechnungswerk", "Verschlüsselung")), 1), w(R("select", {
							"onUpdate:modelValue": r[28] ||= (e) => a.value.smtpSecurity = e,
							class: "rw-input"
						}, [
							r[50] ||= R("option", { value: "starttls" }, "STARTTLS", -1),
							r[51] ||= R("option", { value: "ssl" }, "SSL/TLS", -1),
							R("option", m8, q(t(v)("rechnungswerk", "Keine")), 1)
						], 512), [[ee, a.value.smtpSecurity]])])
					]),
					R("div", h8, [R("label", g8, [R("span", null, q(t(v)("rechnungswerk", "Benutzer")), 1), w(R("input", {
						"onUpdate:modelValue": r[29] ||= (e) => a.value.smtpUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.smtpUser]])]), R("label", _8, [R("span", null, q(t(v)("rechnungswerk", "Passwort")), 1), w(R("input", {
						"onUpdate:modelValue": r[30] ||= (e) => me.value = e,
						class: "rw-input",
						type: "password",
						placeholder: a.value.smtpPasswordSet ? t(v)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, v8), [[I, me.value]])])]),
					R("div", y8, [W(t(X), {
						disabled: !a.value.smtpHost || he.value,
						onClick: We
					}, {
						default: _(() => [J(q(t(v)("rechnungswerk", "Verbindung testen")), 1)]),
						_: 1
					}, 8, ["disabled"]), ge.value ? (Z(), n("span", {
						key: 0,
						class: H(["smtp-test__result", F.value ? "rw-ok" : "rw-err"])
					}, q(ge.value), 3)) : N("", !0)])
				], 512), [[L, d.value === "smtp"]]),
				w(R("section", b8, [
					R("h3", null, q(t(v)("rechnungswerk", "DATEV-Rückmeldung (IMAP, optional)")), 1),
					R("p", x8, q(t(v)("rechnungswerk", "DATEV bestätigt hochgeladene Belege per Antwort-Mail an die Absenderadresse. Mit diesem IMAP-Konto wird das Postfach periodisch geprüft und der Status (gesendet → bestätigt) automatisch gesetzt. In der Regel dasselbe Postfach wie der SMTP-Absender.")), 1),
					R("div", S8, [
						R("label", C8, [R("span", null, q(t(v)("rechnungswerk", "Server (Host)")), 1), w(R("input", {
							"onUpdate:modelValue": r[31] ||= (e) => a.value.imapHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "imap.example.com"
						}, null, 512), [[I, a.value.imapHost]])]),
						R("label", w8, [R("span", null, q(t(v)("rechnungswerk", "Port")), 1), w(R("input", {
							"onUpdate:modelValue": r[32] ||= (e) => a.value.imapPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "993"
						}, null, 512), [[
							I,
							a.value.imapPort,
							void 0,
							{ number: !0 }
						]])]),
						R("label", T8, [R("span", null, q(t(v)("rechnungswerk", "Verschlüsselung")), 1), w(R("select", {
							"onUpdate:modelValue": r[33] ||= (e) => a.value.imapSecurity = e,
							class: "rw-input"
						}, [...r[52] ||= [
							R("option", { value: "ssl" }, "SSL/TLS", -1),
							R("option", { value: "starttls" }, "STARTTLS", -1),
							R("option", { value: "tls" }, "TLS", -1)
						]], 512), [[ee, a.value.imapSecurity]])])
					]),
					R("div", E8, [R("label", D8, [R("span", null, q(t(v)("rechnungswerk", "Benutzer")), 1), w(R("input", {
						"onUpdate:modelValue": r[34] ||= (e) => a.value.imapUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.imapUser]])]), R("label", O8, [R("span", null, q(t(v)("rechnungswerk", "Passwort")), 1), w(R("input", {
						"onUpdate:modelValue": r[35] ||= (e) => P.value = e,
						class: "rw-input",
						type: "password",
						placeholder: a.value.imapPasswordSet ? t(v)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, k8), [[I, P.value]])])]),
					W(t(Ke), {
						modelValue: a.value.imapCleanup,
						disabled: !a.value.imapHost,
						"onUpdate:modelValue": r[36] ||= (e) => a.value.imapCleanup = e
					}, {
						default: _(() => [J(q(t(v)("rechnungswerk", "Bestätigte DATEV-Quittungen nach Verarbeitung in den Papierkorb verschieben (nur eigene, bestätigte Mails)")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"])
				], 512), [[L, d.value === "datev"]]),
				w(R("section", A8, [
					R("h3", null, q(t(v)("rechnungswerk", "Standardtexte")), 1),
					R("p", j8, q(t(v)("rechnungswerk", "Anrede-, Einleitungs- und Schlusstexte werden jetzt als Textbausteine verwaltet – getrennt für Rechnungen und Angebote, mit mehreren Vorlagen je Textbereich.")), 1),
					W(t(X), { onClick: f }, {
						icon: _(() => [W(po, { size: 20 })]),
						default: _(() => [J(" " + q(t(v)("rechnungswerk", "Textbausteine verwalten")), 1)]),
						_: 1
					})
				], 512), [[L, d.value === "texte"]]),
				w(R("section", M8, [
					R("h3", null, q(t(v)("rechnungswerk", "Zugriff & Administration")), 1),
					R("p", N8, q(t(v)("rechnungswerk", "Lege fest, wer RechnungsWerk nutzen darf. Nextcloud-Server-Administratoren sind immer Admin.")), 1),
					R("div", P8, [
						R("span", F8, q(t(v)("rechnungswerk", "App-Administratoren")), 1),
						R("p", I8, q(t(v)("rechnungswerk", "Dürfen Firmendaten, Nummernkreis, DATEV und den Zugriff festlegen.")), 1),
						W(t(Et), {
							modelValue: le.value,
							"onUpdate:modelValue": r[37] ||= (e) => le.value = e,
							options: de.value,
							loading: fe.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: t(v)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: Ee
						}, {
							"no-options": _(() => [J(q(ye.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					]),
					R("div", L8, [
						R("span", R8, q(t(v)("rechnungswerk", "Berechtigte Nutzer")), 1),
						R("p", z8, q(t(v)("rechnungswerk", "Dürfen Rechnungen anlegen, sehen, herunterladen und versenden.")), 1),
						W(t(Et), {
							modelValue: ue.value,
							"onUpdate:modelValue": r[38] ||= (e) => ue.value = e,
							options: de.value,
							loading: fe.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: t(v)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: Ee
						}, {
							"no-options": _(() => [J(q(ye.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					])
				], 512), [[L, d.value === "zugriff"]]),
				w(R("section", B8, [R("h3", null, q(t(v)("rechnungswerk", "WerkPlus")), 1), W(A6)], 512), [[L, d.value === "werkplus"]]),
				w(R("section", V8, [R("h3", null, q(t(v)("rechnungswerk", "API-Schlüssel")), 1), W(s6)], 512), [[L, d.value === "apikeys"]]),
				w(R("div", H8, [W(t(X), {
					variant: "primary",
					disabled: t(i).saving || j.value,
					onClick: He
				}, {
					icon: _(() => [W(Hv, { size: 20 })]),
					default: _(() => [J(" " + q(t(v)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])], 512), [[L, d.value !== "werkplus"]])
			])])) : N("", !0),
			W(cp, {
				open: x.value,
				name: t(v)("rechnungswerk", "Kleinunternehmer §19 aktivieren"),
				message: t(v)("rechnungswerk", "Damit werden künftige Rechnungen ohne Umsatzsteuer ausgewiesen (§19 UStG). Bestehende festgeschriebene Rechnungen bleiben unverändert. Fortfahren?"),
				confirmLabel: t(v)("rechnungswerk", "Aktivieren"),
				onClose: r[39] ||= (e) => x.value = !1,
				onConfirm: ke
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			W(cp, {
				open: S.value,
				name: t(v)("rechnungswerk", "Automatischen DATEV-Versand aktivieren"),
				message: t(v)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben automatisch eine E-Mail mit der E-Rechnung an die hinterlegte DATEV-Upload-Mail gesendet. Fortfahren?"),
				confirmLabel: t(v)("rechnungswerk", "Aktivieren"),
				onClose: r[40] ||= (e) => S.value = !1,
				onConfirm: je
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			W(cp, {
				open: C.value,
				name: t(v)("rechnungswerk", "Automatische Ablage aktivieren"),
				message: t(v)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben die ZUGFeRD-PDF automatisch im gewählten Ordner abgelegt. Alle Personen mit Zugriff auf den Ordner können die Rechnungen sehen. Fortfahren?"),
				confirmLabel: t(v)("rechnungswerk", "Aktivieren"),
				onClose: r[41] ||= (e) => C.value = !1,
				onConfirm: Ne
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			W(cp, {
				open: te.value,
				name: t(v)("rechnungswerk", "Nummernkreis auf „Fortlaufend“ stellen"),
				message: t(v)("rechnungswerk", "Der Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Der Modus wirkt sich auf alle künftig festgeschriebenen Rechnungen aus. Fortfahren?"),
				confirmLabel: t(v)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: r[42] ||= (e) => te.value = !1,
				onConfirm: Fe
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			W(cp, {
				open: T.value,
				name: t(v)("rechnungswerk", "Angebots-Nummernkreis auf „Fortlaufend“ stellen"),
				message: t(v)("rechnungswerk", "Der Angebots-Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Fortfahren?"),
				confirmLabel: t(v)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: r[43] ||= (e) => T.value = !1,
				onConfirm: Le
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-272f30c5"]]), W8 = { class: "rw-view" }, G8 = { class: "rw-view__head" }, K8 = { class: "rw-view__actions" }, q8 = ["placeholder", "aria-label"], J8 = { class: "rw-hint" }, Y8 = {
	key: 2,
	class: "rw-table-wrap"
}, X8 = { class: "rw-table" }, Z8 = { class: "rw-muted" }, Q8 = 50, $8 = [
	{
		path: "/",
		redirect: { name: "invoices" }
	},
	{
		path: "/invoices",
		name: "invoices",
		component: md
	},
	{
		path: "/invoices/new",
		name: "invoice-new",
		component: mg
	},
	{
		path: "/invoices/:id",
		name: "invoice-detail",
		component: mg,
		props: !0
	},
	{
		path: "/quotes",
		name: "quotes",
		component: Lg
	},
	{
		path: "/quotes/new",
		name: "quote-new",
		component: mg
	},
	{
		path: "/quotes/:id",
		name: "quote-detail",
		component: mg,
		props: !0
	},
	{
		path: "/customers",
		name: "customers",
		component: Iv
	},
	{
		path: "/reports",
		name: "reports",
		component: k1
	},
	{
		path: "/products",
		name: "products",
		component: n0
	},
	{
		path: "/text-snippets",
		name: "text-snippets",
		component: M0
	},
	{
		path: "/me",
		name: "my-contact",
		component: gy
	},
	{
		path: "/audit",
		name: "audit",
		component: /* @__PURE__ */ K({
			__name: "AuditView",
			setup(e) {
				let r = b([]), i = b(""), a = b(!1), o = b(!1), s = b(!1), c = b("");
				function l(e) {
					return {
						name: e.documentType === "quote" ? "quote-detail" : "invoice-detail",
						params: { id: String(e.documentId) }
					};
				}
				let u = 0;
				async function d(e) {
					let t = ++u;
					a.value = !0, c.value = "";
					try {
						let n = await xp(i.value.trim(), Q8, e);
						if (t !== u) return;
						let a = new Set(r.value.map((e) => e.id));
						r.value = e === 0 ? n : [...r.value, ...n.filter((e) => !a.has(e.id))], s.value = n.length === Q8;
					} catch {
						t === u && (c.value = v("rechnungswerk", "Das Protokoll konnte nicht geladen werden."));
					} finally {
						t === u && (a.value = !1, o.value = !0);
					}
				}
				function f() {
					d(r.value.length);
				}
				let p;
				return A(i, () => {
					clearTimeout(p), p = setTimeout(() => d(0), 300);
				}), Xe(() => d(0)), (e, u) => {
					let d = F("router-link");
					return Z(), n("div", W8, [
						R("div", G8, [R("h2", null, q(t(v)("rechnungswerk", "Protokoll")), 1), R("div", K8, [w(R("input", {
							"onUpdate:modelValue": u[0] ||= (e) => i.value = e,
							class: "rw-input",
							type: "search",
							placeholder: t(v)("rechnungswerk", "Nach Nummer filtern"),
							"aria-label": t(v)("rechnungswerk", "Nach Nummer filtern")
						}, null, 8, q8), [[I, i.value]])])]),
						R("p", J8, q(t(v)("rechnungswerk", "Wer was an Rechnungen und Angeboten getan hat, auch über API-Schlüssel. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1),
						c.value ? (Z(), B(t($), {
							key: 0,
							type: "error",
							text: c.value
						}, null, 8, ["text"])) : N("", !0),
						o.value && r.value.length === 0 && !c.value ? (Z(), B(t(Le), {
							key: 1,
							name: t(v)("rechnungswerk", "Keine Einträge")
						}, {
							icon: _(() => [W(Uo, { size: 20 })]),
							_: 1
						}, 8, ["name"])) : r.value.length > 0 ? (Z(), n("div", Y8, [R("table", X8, [R("thead", null, [R("tr", null, [
							R("th", null, q(t(v)("rechnungswerk", "Zeitpunkt")), 1),
							R("th", null, q(t(v)("rechnungswerk", "Beleg")), 1),
							R("th", null, q(t(v)("rechnungswerk", "Vorgang")), 1),
							R("th", null, q(t(v)("rechnungswerk", "Durch")), 1)
						])]), R("tbody", null, [(Z(!0), n(G, null, V(r.value, (e) => (Z(), n("tr", { key: e.id }, [
							R("td", Z8, q(t(Tp)(e.createdAt)), 1),
							R("td", null, [e.documentExists ? (Z(), B(d, {
								key: 0,
								to: l(e)
							}, {
								default: _(() => [J(q(t(wp)(e)), 1)]),
								_: 2
							}, 1032, ["to"])) : (Z(), n(G, { key: 1 }, [J(q(t(wp)(e)), 1)], 64))]),
							R("td", null, q(t(Sp)(e.action)), 1),
							R("td", null, q(t(Cp)(e)), 1)
						]))), 128))])])])) : N("", !0),
						s.value ? (Z(), B(t(X), {
							key: 3,
							disabled: a.value,
							onClick: f
						}, {
							default: _(() => [J(q(t(v)("rechnungswerk", "Mehr laden")), 1)]),
							_: 1
						}, 8, ["disabled"])) : N("", !0)
					]);
				};
			}
		})
	},
	{
		path: "/settings",
		name: "settings",
		component: U8
	}
], ex = _i({
	history: Jr(),
	routes: $8
});
// src/main.js
document.addEventListener("DOMContentLoaded", () => {
	let e = s(lc);
	e.use(an()), e.use(ex), e.use(he, { themes: { tooltip: { delay: {
		show: 100,
		hide: 0
	} } } }), e.mount(".app-rechnungswerk");
});
