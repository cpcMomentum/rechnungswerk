import { $ as e, $n as t, $t as n, A as r, An as i, At as a, B as o, Bn as s, Bt as c, C as l, Cn as u, Ct as d, D as f, Dt as p, E as m, En as h, Et as g, F as _, Fn as v, G as y, Gn as ee, Gt as b, H as x, Hn as S, Ht as te, I as ne, In as C, It as w, J as re, Jn as T, Jt as E, K as ie, Kn as D, Kt as O, L as ae, Ln as k, Mn as oe, Mt as se, Nn as ce, Nt as le, O as A, On as ue, Ot as de, P as fe, Pn as j, Pt as M, Q as pe, Qt as N, R as me, Rn as he, Rt as P, S as ge, Sn as F, St as _e, T as ve, Tn as ye, Tt as be, U as xe, Un as Se, Ut as Ce, V as we, Vn as Te, Vt as Ee, W as De, Wn as Oe, Wt as I, X as ke, Xt as L, Y as Ae, Yn as je, Yt as Me, Z as Ne, Zn as Pe, Zt as R, _ as Fe, _n as Ie, _t as Le, an as Re, at as ze, bn as Be, bt as Ve, c as He, cn as Ue, ct as We, d as Ge, dn as z, dt as B, en as V, er as H, et as Ke, f as qe, fn as Je, ft as Ye, g as Xe, gn as Ze, gt as U, h as Qe, hn as $e, ht as et, in as W, ir as G, it as tt, jn as nt, jt as rt, k as it, kt as at, l as ot, ln as st, lt as ct, m as lt, mn as ut, mt as dt, n as ft, nn as K, nr as pt, nt as mt, on as ht, ot as gt, p as _t, pn as vt, pt as yt, q as bt, qn as xt, qt as q, r as St, rn as J, rr as Ct, rt as wt, sn as Tt, st as Et, t as Dt, tr as Y, tt as Ot, u as kt, un as At, ut as jt, v as Mt, vn as Nt, vt as Pt, w as Ft, wn as It, wt as Lt, x as Rt, xn as X, xt as zt, yn as Z, yt as Bt, z as Vt, zn as Ht, zt as Ut } from "./NcSelect-C5KPe1eW.chunk.mjs";
// node_modules/pinia/dist/pinia.js
var Wt = typeof window < "u", Gt, Kt = (e) => Gt = e, qt = Symbol();
function Jt(e) {
	return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var Yt = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof global == "object" && global.global === global ? global : typeof globalThis == "object" ? globalThis : { HTMLElement: null };
function Xt(e, { autoBom: t = !1 } = {}) {
	return t && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob(["﻿", e], { type: e.type }) : e;
}
function Zt(e, t, n) {
	let r = new XMLHttpRequest();
	r.open("GET", e), r.responseType = "blob", r.onload = function() {
		nn(r.response, t, n);
	}, r.onerror = function() {
		console.error("could not download file");
	}, r.send();
}
function Qt(e) {
	let t = new XMLHttpRequest();
	t.open("HEAD", e, !1);
	try {
		t.send();
	} catch {}
	return t.status >= 200 && t.status <= 299;
}
function $t(e) {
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
var en = typeof navigator == "object" ? navigator : { userAgent: "" }, tn = /Macintosh/.test(en.userAgent) && /AppleWebKit/.test(en.userAgent) && !/Safari/.test(en.userAgent), nn = Wt ? typeof HTMLAnchorElement < "u" && "download" in HTMLAnchorElement.prototype && !tn ? rn : "msSaveOrOpenBlob" in en ? an : on : () => {};
function rn(e, t = "download", n) {
	let r = document.createElement("a");
	r.download = t, r.rel = "noopener", typeof e == "string" ? (r.href = e, r.origin === location.origin ? $t(r) : Qt(r.href) ? Zt(e, t, n) : (r.target = "_blank", $t(r))) : (r.href = URL.createObjectURL(e), setTimeout(function() {
		URL.revokeObjectURL(r.href);
	}, 4e4), setTimeout(function() {
		$t(r);
	}, 0));
}
function an(e, t = "download", n) {
	if (typeof e == "string") {
		if (Qt(e)) Zt(e, t, n);
		else {
			let t = document.createElement("a");
			t.href = e, t.target = "_blank", setTimeout(function() {
				$t(t);
			});
		}
	} else navigator.msSaveOrOpenBlob(Xt(e, n), t);
}
function on(e, t, n, r) {
	if (r ||= open("", "_blank"), r && (r.document.title = r.document.body.innerText = "downloading..."), typeof e == "string") return Zt(e, t, n);
	let i = e.type === "application/octet-stream", a = /constructor/i.test(String(Yt.HTMLElement)) || "safari" in Yt, o = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((o || i && a || tn) && typeof FileReader < "u") {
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
var { assign: sn } = Object;
function cn() {
	let e = he(!0), t = e.run(() => D({})), n = [], r = [], i = Se({
		install(e) {
			Kt(i), i._a = e, e.provide(qt, i), e.config.globalProperties.$pinia = i, r.forEach((e) => n.push(e)), r = [];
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
var ln = () => {};
function un(e, t, n, r = ln) {
	e.add(t);
	let i = () => {
		e.delete(t) && r();
	};
	return !n && Ht() && Oe(i), i;
}
function dn(e, ...t) {
	e.forEach((e) => {
		e(...t);
	});
}
var fn = (e) => e(), pn = Symbol(), mn = Symbol();
function hn(e, n) {
	e instanceof Map && n instanceof Map ? n.forEach((t, n) => e.set(n, t)) : e instanceof Set && n instanceof Set && n.forEach(e.add, e);
	for (let r in n) {
		if (!Object.hasOwn(n, r)) continue;
		let i = n[r], a = e[r];
		if (Jt(a) && Jt(i) && Object.hasOwn(e, r) && !Te(i) && !s(i)) {
			e[r] = hn(a, i);
			let n = je(e)[r];
			Te(n) && S(n) && t(n);
		} else e[r] = i;
	}
	return e;
}
var gn = Symbol();
function _n(e) {
	return !e || typeof e != "object" || !Object.hasOwn(e, gn);
}
var { assign: vn } = Object;
function yn(e) {
	return !!(Te(e) && e.effect);
}
function bn(e, t, n, r) {
	let { state: i, actions: a, getters: o } = t, s = n.state.value[e], c;
	function l() {
		return s || 
		/* istanbul ignore if */
		(n.state.value[e] = i ? i() : {}), vn(Pe(n.state.value[e]), a, Object.keys(o || {}).reduce((t, r) => (t[r] = Se(L(() => {
			Kt(n);
			let t = n._s.get(e);
			return o[r].call(t, t);
		})), t), {}));
	}
	return c = xn(e, l, t, n, r, !0), c;
}
function xn(e, t, n = {}, r, i, a) {
	let o, c = vn({ actions: {} }, n), l = { deep: !0 }, u, d, f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), m, h = r.state.value[e];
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
		}) : (hn(r.state.value[e], t), n = {
			type: "patch object",
			payload: t,
			storeId: e,
			events: m
		});
		let i = g = Symbol();
		Je().then(() => {
			g === i && (u = !0);
		}), d = !0, dn(f, n, r.state.value[e]);
	}
	let v = a ? function() {
		let { state: e } = n, t = e ? e() : {};
		this.$patch((e) => {
			vn(e, t);
		});
	} : ln;
	function y() {
		o.stop(), f.clear(), p.clear(), r._s.delete(e);
	}
	let b = (t, n = "") => {
		if (pn in t) return t[mn] = n, t;
		let i = function() {
			Kt(r);
			let n = Array.from(arguments), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
			function s(e) {
				a.add(e);
			}
			function c(e) {
				o.add(e);
			}
			dn(p, {
				args: n,
				name: i[mn],
				store: S,
				after: s,
				onError: c
			});
			let l;
			try {
				l = t.apply(this && this.$id === e ? this : S, n);
			} catch (e) {
				throw dn(o, e), e;
			}
			return l instanceof Promise ? l.then((e) => (dn(a, e), e)).catch((e) => (dn(o, e), Promise.reject(e))) : (dn(a, l), l);
		};
		return i[pn] = !0, i[mn] = n, i;
	}, x = {
		_p: r,
		$id: e,
		$onAction: un.bind(null, p),
		$patch: _,
		$reset: v,
		$subscribe(t, n = {}) {
			if (f.has(t)) return ln;
			let i = un(f, t, n.detached, () => a()), a = o.run(() => j(() => r.state.value[e], (r) => {
				(n.flush === "sync" ? d : u) && t({
					storeId: e,
					type: "direct",
					events: m
				}, r);
			}, vn({}, l, n)));
			return i;
		},
		$dispose: y
	}, S = ee(x);
	r._s.set(e, S);
	let te = (r._a && r._a.runWithContext || fn)(() => r._e.run(() => (o = he()).run(() => t({ action: b }))));
	for (let t in te) {
		let n = te[t];
		Te(n) && !yn(n) || s(n) ? a || (h && _n(n) && (Te(n) ? n.value = h[t] : ((n instanceof Set || n instanceof Map) && n.clear(), hn(n, h[t]))), r.state.value[e][t] = n) : typeof n == "function" && (te[t] = b(n, t), c.actions[t] = n);
	}
	return vn(S, te), vn(je(S), te), Object.defineProperty(S, "$state", {
		get: () => r.state.value[e],
		set: (e) => {
			_((t) => {
				vn(t, e);
			});
		}
	}), r._p.forEach((e) => {
		let t = o.run(() => e({
			store: S,
			app: r._a,
			pinia: r,
			options: c
		}));
		vn(S, t);
	}), h && a && n.hydrate && n.hydrate(S.$state, h), u = !0, d = !0, S;
}
function Sn(e, t, n) {
	let r, i = typeof t == "function";
	r = i ? n : t;
	function a(n, a) {
		let o = Ue();
		return n ||= o ? st(qt, null) : null, n && Kt(n), n = Gt, n._s.has(e) || (i ? xn(e, t, r, n) : bn(e, r, n)), n._s.get(e);
	}
	return a.$id = e, a;
}
// node_modules/vue-router/dist/RouterLink-CPUnr16d.js
var Cn = typeof document < "u", wn = /#/g, Tn = /&/g, En = /\//g, Dn = /=/g, On = /\?/g, kn = /\+/g, An = /'/g, jn = /%5B/g, Mn = /%5D/g, Nn = /%5E/g, Pn = /%60/g, Fn = /%7B/g, In = /%7C/g, Ln = /%7D/g, Rn = /%20/g;
function zn(e) {
	return e == null ? "" : encodeURI("" + e).replace(In, "|").replace(jn, "[").replace(Mn, "]");
}
function Bn(e) {
	return zn(e).replace(Fn, "{").replace(Ln, "}").replace(Nn, "^");
}
function Vn(e) {
	return zn(e).replace(kn, "%2B").replace(Rn, "+").replace(wn, "%23").replace(Tn, "%26").replace(An, "%27").replace(Pn, "`").replace(Fn, "{").replace(Ln, "}").replace(Nn, "^");
}
function Hn(e) {
	return Vn(e).replace(Dn, "%3D");
}
function Un(e) {
	return zn(e).replace(wn, "%23").replace(On, "%3F");
}
function Wn(e) {
	return Un(e).replace(En, "%2F");
}
function Gn(e) {
	if (e == null) return null;
	try {
		return decodeURIComponent("" + e);
	} catch {}
	return "" + e;
}
var Kn = /\/$/, qn = (e) => e.replace(Kn, "");
function Jn(e, t, n = "/") {
	let r, i = {}, a = "", o = "", s = t.indexOf("#"), c = t.indexOf("?");
	return c = s >= 0 && c > s ? -1 : c, c >= 0 && (r = t.slice(0, c), a = t.slice(c, s > 0 ? s : t.length), i = e(a.slice(1))), s >= 0 && (r ??= t.slice(0, s), o = t.slice(s, t.length)), r = nr(r ?? t, n), {
		fullPath: r + a + o,
		path: r,
		query: i,
		hash: Gn(o)
	};
}
function Yn(e, t) {
	let n = t.query ? e(t.query) : "";
	return t.path + (n && "?") + n + (t.hash || "");
}
function Xn(e, t) {
	return !t || !e.toLowerCase().startsWith(t.toLowerCase()) ? e : e.slice(t.length) || "/";
}
function Zn(e, t, n) {
	let r = t.matched.length - 1, i = n.matched.length - 1;
	return r > -1 && r === i && Qn(t.matched[r], n.matched[i]) && $n(t.params, n.params) && e(t.query) === e(n.query) && t.hash === n.hash;
}
function Qn(e, t) {
	return (e.aliasOf || e) === (t.aliasOf || t);
}
function $n(e, t) {
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (var n in e) if (!er(e[n], t[n])) return !1;
	return !0;
}
function er(e, t) {
	return Bt(e) ? tr(e, t) : Bt(t) ? tr(t, e) : (e && e.valueOf()) === (t && t.valueOf());
}
function tr(e, t) {
	return Bt(t) ? e.length === t.length && e.every((e, n) => e === t[n]) : e.length === 1 && e[0] === t;
}
function nr(e, t) {
	if (Pt(e)) return e;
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
var rr = {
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
function ir(e) {
	let t = {};
	for (let n in rr) Object.defineProperty(t, n, {
		get: () => e.value[n],
		enumerable: !0
	});
	return xt(t);
}
function ar(e) {
	return typeof e == "string" || e && typeof e == "object";
}
function or(e) {
	return typeof e == "string" || typeof e == "symbol";
}
function sr(e) {
	let t = st(p), n = st(g), r = L(() => {
		let n = H(e.to);
		return t.resolve(n);
	}), i = L(() => {
		let { matched: e } = r.value, { length: t } = e, i = e[t - 1], a = n.matched;
		if (!i || !a.length) return -1;
		let o = a.findIndex(Qn.bind(null, i));
		if (o > -1) return o;
		let s = pr(e[t - 2]);
		return t > 1 && pr(i) === s && a[a.length - 1].path !== s ? a.findIndex(Qn.bind(null, e[t - 2])) : o;
	}), a = L(() => i.value > -1 && fr(n.params, r.value.params)), o = L(() => i.value > -1 && i.value === n.matched.length - 1 && $n(n.params, r.value.params));
	function s(n = {}) {
		if (dr(n)) {
			n.preventDefault?.();
			let r = t[H(e.replace) ? "replace" : "push"](H(e.to)).catch(be);
			return e.viewTransition && typeof document < "u" && "startViewTransition" in document && document.startViewTransition(() => r), r;
		}
		return Promise.resolve();
	}
	return {
		route: r,
		href: L(() => r.value.href),
		isActive: a,
		isExactActive: o,
		navigate: s
	};
}
function cr(e) {
	return e.length === 1 ? e[0] : e;
}
var lr = /* @__PURE__ */ W({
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
	useLink: sr,
	setup(e, { slots: t }) {
		let n = ee(sr(e)), { options: r } = st(p), i = L(() => ({
			[mr(e.activeClass, r.linkActiveClass, "router-link-active")]: n.isActive,
			[mr(e.exactActiveClass, r.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
		}));
		return () => {
			let r = t.default && cr(t.default(n));
			return e.custom ? r : Tt("a", {
				"aria-current": n.isExactActive ? e.ariaCurrentValue : null,
				href: n.href,
				onClick: n.navigate,
				class: i.value
			}, r);
		};
	}
}), ur = /\b_blank\b/i;
function dr(e, t = e.currentTarget) {
	return !(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || e.defaultPrevented || e.button || ur.test(t?.getAttribute?.("target") || ""));
}
function fr(e, t) {
	for (let n in t) {
		let r = t[n], i = e[n];
		if (Bt(r)) {
			if (!Bt(i) || i.length !== r.length || r.some((e, t) => e.valueOf() !== i[t].valueOf())) return !1;
		} else if (r !== i) return !1;
	}
	return !0;
}
function pr(e) {
	return e ? e.aliasOf ? e.aliasOf.path : e.path : "";
}
var mr = (e, t, n) => e ?? t ?? n;
// node_modules/vue-router/dist/devtools-BbgG-2Xl.js
function hr(e) {
	if (!e) {
		if (Cn) {
			let t = document.querySelector("base");
			e = t && t.getAttribute("href") || "/", e = e.replace(/^\w+:\/\/[^/]+/, "");
		} else e = "/";
	}
	return e[0] !== "/" && e[0] !== "#" && (e = "/" + e), qn(e);
}
var gr = /^[^#]+#/;
function _r(e, t) {
	return e.replace(gr, "#") + t;
}
function vr(e, t) {
	let n = document.documentElement.getBoundingClientRect(), r = e.getBoundingClientRect();
	return {
		behavior: t.behavior,
		left: r.left - n.left - (t.left || 0),
		top: r.top - n.top - (t.top || 0)
	};
}
function yr(e) {
	let t;
	if ("el" in e) {
		let n = e.el, r = typeof n == "string" && n.startsWith("#"), i = typeof n == "string" ? r ? document.getElementById(n.slice(1)) : document.querySelector(n) : n;
		if (!i) return;
		t = vr(i, e);
	} else t = e;
	"scrollBehavior" in document.documentElement.style ? window.scrollTo(t) : window.scrollTo(t.left == null ? window.scrollX : t.left, t.top == null ? window.scrollY : t.top);
}
var br = "vue-router:scroll";
function xr() {
	try {
		return U({}, JSON.parse(sessionStorage[br]));
	} catch {
		return {};
	}
}
var Sr = /*#__PURE__*/ xr();
function Cr() {
	try {
		sessionStorage[br] = JSON.stringify(Sr);
	} catch {}
}
function wr(e, t) {
	return (history.state ? history.state.position - t : -1) + e;
}
function Tr(e, t = 0) {
	history.scrollRestoration === "manual" && (Sr[wr(e, t)] = {
		left: window.scrollX,
		top: window.scrollY
	}, Cr());
}
function Er(e) {
	let t = wr(e, 0), n = Sr[t];
	return delete Sr[t], Cr(), n;
}
function Dr(e, t = !1) {
	for (let n in Sr) {
		let r = parseInt(n, 10);
		(r === e || !t && r > e) && delete Sr[n];
	}
	Cr();
}
function Or(e) {
	let t = {};
	if (e === "" || e === "?") return t;
	let n = (e[0] === "?" ? e.slice(1) : e).split("&");
	for (let e = 0; e < n.length; ++e) {
		let r = n[e].replace(kn, " "), i = r.indexOf("="), a = Gn(i < 0 ? r : r.slice(0, i)), o = i < 0 ? null : Gn(r.slice(i + 1));
		if (a in t) {
			let e = t[a];
			Bt(e) || (e = t[a] = [e]), e.push(o);
		} else t[a] = o;
	}
	return t;
}
function kr(e) {
	let t = "";
	for (let n in e) {
		let r = e[n];
		n = Hn(n), r == null ? r !== void 0 && (t += (t.length ? "&" : "") + n) : (Bt(r) ? r.map((e) => e && Vn(e)) : [r && Vn(r)]).forEach((e) => {
			e !== void 0 && (t += (t.length ? "&" : "") + n, e != null && (t += "=" + e));
		});
	}
	return t;
}
function Ar(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[n] = Bt(r) ? r.map((e) => e == null ? null : "" + e) : r == null ? r : "" + r);
	}
	return t;
}
function jr() {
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
function Mr(e, t, n) {
	if (st(h, null)) return;
	let r = e.value;
	if (!r) return;
	let i = r, a = () => {
		i[t].delete(n);
	};
	Nt(a), Ze(a), vt(() => {
		let r = e.value;
		r && (i = r), i[t].add(n);
	}), i[t].add(n);
}
function Nr(e) {
	Mr(st(d, {}), "leaveGuards", e);
}
function Pr(e) {
	Mr(st(d, {}), "updateGuards", e);
}
function Fr(e, t, n, r, i, a = (e) => e()) {
	let o = r && (r.enterCallbacks[i] = r.enterCallbacks[i] || []);
	return () => new Promise((s, c) => {
		let l = (e) => {
			e === !1 ? c(Le(4, {
				from: n,
				to: t
			})) : e instanceof Error ? c(e) : ar(e) ? c(Le(2, {
				from: t,
				to: e
			})) : (o && r.enterCallbacks[i] === o && typeof e == "function" && o.push(e), s());
		}, u = a(() => e.call(r ? r.instances[i] : void 0, t, n, l)), d = Promise.resolve(u);
		e.length < 3 && (d = d.then(l)), d.catch((e) => c(e));
	});
}
function Ir(e, t) {
	return e.__vapor ? void 0 : (e.__vccOpts || e)[t];
}
function Lr(e, t, n, r, i = (e) => e()) {
	let a = [];
	for (let o of e) for (let e in o.components) {
		let s = o.components[e];
		if (t === "beforeRouteEnter" || o.instances[e]) {
			if (_e(s)) {
				let c = Ir(s, t);
				c && a.push(Fr(c, n, r, o, e, i));
			} else {
				let c = s();
				a.push(() => c.then((a) => {
					if (!a) throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);
					let s = Ve(a) ? a.default : a;
					o.mods[e] = a, o.components[e] = s;
					let c = Ir(s, t);
					return c && Fr(c, n, r, o, e, i)();
				}));
			}
		}
	}
	return a;
}
function Rr(e, t) {
	let n = [], r = [], i = [], a = Math.max(t.matched.length, e.matched.length);
	for (let o = 0; o < a; o++) {
		let a = t.matched[o];
		a && (e.matched.find((e) => Qn(e, a)) ? r.push(a) : n.push(a));
		let s = e.matched[o];
		s && (t.matched.find((e) => Qn(e, s)) || i.push(s));
	}
	return [
		n,
		r,
		i
	];
}
// node_modules/vue-router/dist/RouterView-CuTPa8eW.js
var zr = {
	name: {
		type: String,
		default: "default"
	},
	route: Object
};
function Br(e) {
	let t = st(de), n = L(() => e.route || t.value), r = st(a, 0), i = L(() => {
		let e = H(r), { matched: t } = n.value, i;
		for (; (i = t[e]) && !i.components;) e++;
		return e;
	}), o = L(() => n.value.matched[i.value]);
	Be(a, L(() => i.value + 1)), Be(d, o), Be(de, n), Be(g, ir(n));
	let s = /* @__PURE__ */ new Set();
	Be(at, s);
	let c = T(), l = rr;
	return j(() => [
		c.value,
		o.value,
		e.name
	], ([e, t, n], [r, i, a]) => {
		t && i && i !== t && e && e === r && (t.leaveGuards.size || (t.leaveGuards = i.leaveGuards), t.updateGuards.size || (t.updateGuards = i.updateGuards)), !e || !t || i && Qn(t, i) && r || (t.enterCallbacks[n] || []).forEach((t) => t(e));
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
var Vr = /*#__PURE__*/ W({
	name: "RouterView",
	inheritAttrs: !1,
	props: zr,
	compatConfig: { MODE: 3 },
	setup(e, { attrs: t, slots: n }) {
		let [r, i, a, o, s] = Br(e), { app: c } = Re().appContext;
		return () => {
			let s = r.value, l = e.name, u = i.value, d = u && u.components[l];
			if (!d) return Hr(n.default, {
				Component: d,
				route: s
			});
			let f = (e) => {
				u.instances[l] = a.value, Je(() => {
					for (; !e.el && e.component;) e = e.component.subTree;
					e.el?.getRootNode() === c._container.getRootNode() && o(s);
				});
			}, p = u.props[l], m = p ? p === !0 ? s.params : typeof p == "function" ? p(s) : p : null, h = Tt(d, U({}, m, t, {
				onVnodeUnmounted: (e) => {
					e.component.isUnmounted && (u.instances[l] = null);
				},
				onVnodeMounted: f,
				onVnodeUpdated: f,
				ref: a
			}));
			return Hr(n.default, {
				Component: h,
				route: s
			}) || h;
		};
	}
});
function Hr(e, t) {
	if (!e) return null;
	let n = e(t);
	return n.length === 1 ? n[0] : n;
}
var Ur = Vr;
// node_modules/vue-router/dist/useApi--qCRhwkd.js
function Wr() {
	return st(p);
}
function Gr(e) {
	return st(g);
}
// node_modules/vue-router/dist/vue-router.js
function Kr(e, t) {
	let { pathname: n, search: r, hash: i } = t, a = e.indexOf("#");
	if (a > -1) {
		let t = i.includes(e.slice(a)) ? e.slice(a).length : 1, n = i.slice(t);
		return n[0] !== "/" && (n = "/" + n), Xn(n, "");
	}
	return Xn(n, e) + r + i;
}
function qr(e, t, n, r) {
	let i = [], a = [], o = null, s = ({ state: a }) => {
		let s = Kr(e, location), c = n.value, l = t.value, u = 0;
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
		Tr(n.value);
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
function Jr(e, t, n, r = !1) {
	return {
		back: e,
		current: t,
		forward: n,
		replaced: r,
		position: window.history.length
	};
}
function Yr(e) {
	let { history: t, location: n } = window, r = { value: Kr(e, n) }, i = { value: t.state };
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
		let o = U({}, t.state, Jr(i.value.back, e, i.value.forward, !0), n, { position: i.value.position });
		a(e, o, !0), Dr(o.position, !0), r.value = e;
	}
	function s(e, n) {
		let o = U({}, i.value, t.state, { forward: e });
		a(o.current, o, !0), Dr(o.position), Tr(o.current), a(e, U({}, Jr(r.value, e, null), { position: o.position + 1 }, n), !1), r.value = e;
	}
	return {
		location: r,
		state: i,
		push: s,
		replace: o
	};
}
function Xr(e) {
	e = hr(e);
	let t = Yr(e), n = qr(e, t.state, t.location, t.replace);
	function r(e, t = !0) {
		t || n.pauseListeners(), history.go(e);
	}
	let i = U({
		location: "",
		base: e,
		go: r,
		createHref: _r.bind(null, e)
	}, t, n);
	return Object.defineProperty(i, "location", {
		enumerable: !0,
		get: () => t.location.value
	}), Object.defineProperty(i, "state", {
		enumerable: !0,
		get: () => t.state.value
	}), i;
}
function Zr(e) {
	return e = location.host ? e || location.pathname + location.search : "", e.includes("#") || (e += "#"), Xr(e);
}
var Qr = {
	type: 0,
	value: ""
}, $r = /[a-zA-Z0-9_]/;
function ei(e) {
	if (!e) return [[]];
	if (e === "/") return [[Qr]];
	if (!Pt(e)) throw Error(`Invalid path "${e}"`);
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
			c === "(" ? n = 2 : $r.test(c) ? f() : (d(), n = 0, c !== "*" && c !== "?" && c !== "+" && s--);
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
var ti = "[^/]+?", ni = {
	sensitive: !1,
	strict: !1,
	start: !0,
	end: !0
}, ri = /[.+*?^${}()[\]/\\|]/g;
function ii(e, t) {
	let n = U({}, ni, t), r = [], i = n.start ? "^" : "", a = [], o = e.some((e) => e.some((e) => e.type === 1 && /\\[1-9k]/.test(e.regexp || "")));
	for (let t of e) {
		let e = t.length ? [] : [90];
		n.strict && !t.length && (i += "/");
		for (let r = 0; r < t.length; r++) {
			let s = t[r], c = 40 + (n.sensitive ? .25 : 0);
			if (s.type === 0) r || (i += "/"), i += s.value.replace(ri, "\\$&"), c += 40;
			else if (s.type === 1) {
				let { value: e, repeatable: n, optional: l, regexp: u } = s;
				a.push({
					name: e,
					repeatable: n,
					optional: l
				});
				let d = u || ti;
				if (d !== ti) {
					c += 10;
					try {
						RegExp(`(${d})`);
					} catch (t) {
						throw Error(`Invalid custom RegExp for param "${e}" (${d}): ` + t.message);
					}
				}
				let f = n && d !== ".+" && d !== ".*" ? `((?:${d})(?:/(?:${d}))*)` : `(${d})`, p = t[r + 1], m = t[r + 2];
				o || u || n || !m || m.type !== 1 || m.regexp || p.type !== 0 || (f = `([^/](?:(?!${p.value.replace(ri, "\\$&")})[^/])*)`), r || (f = l && t.length < 2 ? `(?:/${f})` : "/" + f), l && (f += "?"), i += f, c += 20, l && (c += -8), n && (c += -20), d === ".*" && (c += -50);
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
				if (Bt(c) && !o) throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);
				let l = Bt(c) ? c.join("/") : c;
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
function ai(e, t) {
	let n = 0;
	for (; n < e.length && n < t.length;) {
		let r = t[n] - e[n];
		if (r) return r;
		n++;
	}
	return e.length < t.length ? e.length === 1 && e[0] === 80 ? -1 : 1 : e.length > t.length ? t.length === 1 && t[0] === 80 ? 1 : -1 : 0;
}
function oi(e, t) {
	let n = 0, r = e.score, i = t.score;
	for (; n < r.length && n < i.length;) {
		let e = ai(r[n], i[n]);
		if (e) return e;
		n++;
	}
	if (Math.abs(i.length - r.length) === 1) {
		if (si(r)) return 1;
		if (si(i)) return -1;
	}
	return i.length - r.length;
}
function si(e) {
	let t = e[e.length - 1];
	return e.length > 0 && t[t.length - 1] < 0;
}
var ci = {
	strict: !1,
	end: !0,
	sensitive: !1
};
function li(e, t, n) {
	let r = ii(ei(e.path), n), i = U(r, {
		record: e,
		parent: t,
		children: [],
		alias: []
	});
	return t && !i.record.aliasOf == !t.record.aliasOf && t.children.push(i), i;
}
function ui(e, t) {
	let n = [], r = /* @__PURE__ */ new Map();
	t = Lt(ci, t);
	function i(e) {
		return r.get(e);
	}
	function a(e, n, r) {
		let i = !r, s = fi(e);
		s.aliasOf = r && r.record;
		let l = Lt(t, e), u = [s];
		if ("alias" in e) {
			let t = typeof e.alias == "string" ? [e.alias] : e.alias;
			for (let e of t) u.push(fi(U({}, s, {
				components: r ? r.record.components : s.components,
				path: e,
				aliasOf: r ? r.record : s
			})));
		}
		let d, f;
		for (let t of u) {
			let { path: u } = t;
			if (n && !Pt(u)) {
				let e = n.record.path, r = e[e.length - 1] === "/" ? "" : "/";
				t.path = n.record.path + (u && r + u);
			}
			if (d = li(t, n, l), r ? r.alias.push(d) : (f ||= d, f !== d && f.alias.push(d), i && e.name && !mi(d) && o(e.name)), yi(d) && c(d), s.children) {
				let e = s.children;
				for (let t = 0; t < e.length; t++) a(e[t], d, r && r.children[t]);
			}
			r ||= d;
		}
		return f ? () => {
			o(f);
		} : be;
	}
	function o(e) {
		if (or(e)) {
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
		let t = _i(e, n);
		n.splice(t, 0, e), e.record.name && !mi(e) && r.set(e.record.name, e);
	}
	function l(e, t) {
		let i, a = {}, o, s;
		if ("name" in e && e.name) {
			if (i = r.get(e.name), !i) throw Le(1, { location: e });
			s = i.record.name;
			let n = di(t.params, i.keys.filter((e) => !e.optional).concat(i.parent ? i.parent.keys.filter((e) => e.optional) : []).map((e) => e.name));
			a = U({}, n, e.params && di(e.params, i.keys.map((e) => e.name))), gi(i, a, n), o = i.stringify(a);
		} else if (e.path != null) o = e.path, i = n.find((e) => e.re.test(o)), i && (a = i.parse(o), s = i.record.name, i.keys.forEach((e) => {
			e.optional && !a[e.name] && delete a[e.name];
		}));
		else {
			if (i = t.name ? r.get(t.name) : n.find((e) => e.re.test(t.path)), !i) throw Le(1, {
				location: e,
				currentLocation: t
			});
			s = i.record.name, a = U({}, t.params, e.params), gi(i, a, t.params), o = i.stringify(a);
		}
		let c = [], l = i;
		for (; l;) c.unshift(l.record), l = l.parent;
		return {
			name: s,
			path: o,
			params: a,
			matched: c,
			meta: hi(c)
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
function di(e, t) {
	let n = {};
	for (let r of t) r in e && (n[r] = e[r]);
	return n;
}
function fi(e) {
	let t = {
		path: e.path,
		redirect: e.redirect,
		name: e.name,
		meta: e.meta || {},
		aliasOf: e.aliasOf,
		beforeEnter: e.beforeEnter,
		props: pi(e),
		children: e.children || [],
		instances: {},
		leaveGuards: /* @__PURE__ */ new Set(),
		updateGuards: /* @__PURE__ */ new Set(),
		enterCallbacks: {},
		components: "components" in e ? e.components || null : e.component && { default: e.component }
	};
	return Object.defineProperty(t, "mods", { value: {} }), t;
}
function pi(e) {
	let t = {}, n = e.props || !1;
	if ("component" in e) t.default = n;
	else for (let r in e.components) t[r] = typeof n == "object" ? n[r] : n;
	return t;
}
function mi(e) {
	for (; e;) {
		if (e.record.aliasOf) return !0;
		e = e.parent;
	}
	return !1;
}
function hi(e) {
	return e.reduce((e, t) => U(e, t.meta), {});
}
function gi(e, t, n) {
	for (let r in t) if (t[r] == null) {
		let i = e.keys.find((e) => e.name === r);
		i && !i.optional && r in n ? t[r] = n[r] : delete t[r];
	}
}
function _i(e, t) {
	let n = 0, r = t.length;
	for (; n !== r;) {
		let i = n + r >> 1;
		oi(e, t[i]) < 0 ? r = i : n = i + 1;
	}
	let i = vi(e);
	return i && (r = t.lastIndexOf(i, r - 1)), r;
}
function vi(e) {
	let t = e;
	for (; t = t.parent;) if (yi(t) && oi(e, t) === 0) return t;
}
function yi({ record: e }) {
	return !!(e.name || e.components && Object.keys(e.components).length || e.redirect);
}
function bi(e) {
	let t = e.matcher || ui(e.routes, e), n = e.parseQuery || Or, r = e.stringifyQuery || kr, i = e.history, a = jr(), o = jr(), s = jr(), c = T(rr), l = T(0), u = rr;
	Cn && e.scrollBehavior && "scrollRestoration" in history && (history.scrollRestoration = "manual");
	let d = et.bind(null, (e) => "" + e), f = et.bind(null, (e) => e == null ? e : Wn(e)), m = et.bind(null, Gn);
	function h(e, n) {
		let r, i;
		or(e) ? (r = t.getRecordMatcher(e), i = n) : i = e;
		let a = t.addRoute(i, r);
		return l.value++, () => {
			a(), l.value++;
		};
	}
	function _(e) {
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
			a ||= e.startsWith("/") ? rr : c.value;
			let r = Jn(n, e, a.path), o = t.resolve({ path: r.path }, a), s = i.createHref(r.fullPath);
			return U(r, o, {
				params: m(o.params),
				redirectedFrom: void 0,
				href: s
			});
		}
		a = U({}, a || (e.path != null && e.path.startsWith("/") && !("name" in e && e.name) ? rr : c.value));
		let o;
		e.path == null ? (o = U({}, e, { params: f(e.params) }), a.params = f(a.params)) : o = U({}, e, { path: Jn(n, e.path, a.path).path });
		let s = t.resolve(o, a), u = e.hash || "";
		s.params = d(m(s.params));
		let p = Yn(r, U({}, e, {
			hash: Bn(u),
			path: s.path
		})), h = i.createHref(p);
		return U({
			fullPath: p,
			hash: u,
			query: r === kr ? Ar(e.query) : e.query || {}
		}, s, {
			redirectedFrom: void 0,
			href: h
		});
	}
	function x(e) {
		return typeof e == "string" ? Jn(n, e, c.value.path) : U({}, e);
	}
	function S(e, t) {
		if (u !== e) return Le(8, {
			from: t,
			to: e
		});
	}
	function te(e) {
		return w(e);
	}
	function ne(e) {
		return te(U(x(e), { replace: !0 }));
	}
	function C(e, t) {
		let n = e.matched[e.matched.length - 1];
		if (n && n.redirect) {
			let { redirect: r } = n, i = typeof r == "function" ? r(e, t) : r;
			return typeof i == "string" && (i = i.includes("?") || i.includes("#") ? i = x(i) : { path: i }, i.params = {}), U({
				query: e.query,
				hash: e.hash,
				params: i.path == null ? e.params : {}
			}, i);
		}
	}
	function w(e, t) {
		let n = u = b(e), i = c.value, a = e.state, o = e.force, s = e.replace === !0, l = C(n, i);
		if (l) return w(U(x(l), {
			state: typeof l == "object" ? U({}, a, l.state) : a,
			force: o,
			replace: s
		}), t || n);
		let d = n;
		d.redirectedFrom = t;
		let f;
		return !o && Zn(r, i, n) && (f = Le(16, {
			to: d,
			from: i
		}), fe(i, i)), (f ? Promise.resolve(f) : ie(d, i)).catch((e) => zt(e) ? zt(e, 2) ? e : ue(e) : le(e, d, i)).then((e) => {
			if (e) {
				if (zt(e, 2)) return w(U({ replace: s }, x(e.to), {
					state: typeof e.to == "object" ? U({}, a, e.to.state) : a,
					force: o
				}), t || d);
			} else e = O(d, i, !0, s, a);
			return D(d, i, e), e;
		});
	}
	function re(e, t) {
		let n = S(e, t);
		return n ? Promise.reject(n) : Promise.resolve();
	}
	function E(e) {
		let t = pe.values().next().value;
		return t && typeof t.runWithContext == "function" ? t.runWithContext(e) : e();
	}
	function ie(e, t) {
		let n, [r, i, s] = Rr(e, t);
		n = Lr(r.reverse(), "beforeRouteLeave", e, t);
		for (let i of r) i.leaveGuards.forEach((r) => {
			n.push(Fr(r, e, t));
		});
		let c = re.bind(null, e, t);
		return n.push(c), me(n).then(() => {
			n = [];
			for (let r of a.list()) n.push(Fr(r, e, t));
			return n.push(c), me(n);
		}).then(() => {
			n = Lr(i, "beforeRouteUpdate", e, t);
			for (let r of i) r.updateGuards.forEach((r) => {
				n.push(Fr(r, e, t));
			});
			return n.push(c), me(n);
		}).then(() => {
			n = [];
			for (let r of s) if (r.beforeEnter) {
				if (Bt(r.beforeEnter)) for (let i of r.beforeEnter) n.push(Fr(i, e, t));
				else n.push(Fr(r.beforeEnter, e, t));
			}
			return n.push(c), me(n);
		}).then(() => (e.matched.forEach((e) => e.enterCallbacks = {}), n = Lr(s, "beforeRouteEnter", e, t, E), n.push(c), me(n))).then(() => {
			n = [];
			for (let r of o.list()) n.push(Fr(r, e, t));
			return n.push(c), me(n);
		}).catch((e) => zt(e, 8) ? e : Promise.reject(e));
	}
	function D(e, t, n) {
		s.list().forEach((r) => E(() => r(e, t, n)));
	}
	function O(e, t, n, r, a) {
		let o = S(e, t);
		if (o) return o;
		let s = t === rr, l = Cn && (s || !n) && Er(e.fullPath);
		n && (r || s ? i.replace(e.fullPath, a) : i.push(e.fullPath, a)), c.value = e, fe(e, t, l), ue();
	}
	let ae;
	function k() {
		ae ||= i.listen((e, t, n) => {
			if (!N.listening) return;
			let r = b(e), a = C(r, N.currentRoute.value);
			if (a) {
				w(U(a, {
					replace: !0,
					force: !0
				}), r).catch(be);
				return;
			}
			u = r;
			let o = c.value;
			Cn && n.delta && Tr(o.fullPath, n.delta), ie(r, o).catch((e) => zt(e, 12) ? e : zt(e, 2) ? (w(U(x(e.to), { force: !0 }), r).then((e) => {
				zt(e, 20) && !n.delta && n.type === "pop" && i.go(-1, !1);
			}).catch(be), Promise.reject()) : (n.delta && i.go(-n.delta, !1), le(e, r, o))).then((e) => {
				e ||= O(r, o, !1), e && (n.delta && !zt(e, 8) ? i.go(-n.delta, !1) : n.type === "pop" && zt(e, 20) && i.go(-1, !1)), D(r, o, e);
			}).catch(be);
		});
	}
	let oe = jr(), se = jr(), ce;
	function le(e, t, n) {
		ue(e);
		let r = se.list();
		return r.length ? r.forEach((r) => r(e, t, n)) : console.error(e), Promise.reject(e);
	}
	function A() {
		return ce && c.value !== rr ? Promise.resolve() : new Promise((e, t) => {
			oe.add([e, t]);
		});
	}
	function ue(e) {
		return ce || (ce = !e, k(), oe.list().forEach(([t, n]) => e ? n(e) : t()), oe.reset()), e;
	}
	function fe(t, n, r) {
		let { scrollBehavior: i } = e;
		return !Cn || !i ? Promise.resolve() : Je().then(() => i(t, n, r || null)).then((e) => t === c.value && e && yr(e)).catch((e) => t === c.value && le(e, t, n));
	}
	let j = (e) => i.go(e), M, pe = /* @__PURE__ */ new Set(), N = {
		currentRoute: c,
		listening: !0,
		addRoute: h,
		removeRoute: _,
		clearRoutes: v,
		hasRoute: ee,
		getRoutes: y,
		resolve: b,
		options: e,
		push: te,
		replace: ne,
		go: j,
		back: () => j(-1),
		forward: () => j(1),
		beforeEach: a.add,
		beforeResolve: o.add,
		afterEach: s.add,
		onError: se.add,
		isReady: A,
		install(e) {
			e.vapor || (e.component("RouterLink", lr), e.component("RouterView", Ur)), e.config.globalProperties.$router = N, Object.defineProperty(e.config.globalProperties, "$route", {
				enumerable: !0,
				get: () => H(c)
			}), Cn && !M && c.value === rr && (M = !0, te(i.location).catch((e) => {})), e.provide(p, N), e.provide(g, ir(c)), e.provide(de, c);
			let t = e.unmount;
			pe.add(e), e.unmount = function() {
				pe.delete(e), pe.size < 1 && (u = rr, ae && ae(), ae = null, c.value = rr, M = !1, ce = !1), t();
			};
		}
	};
	function me(e) {
		return e.reduce((e, t) => e.then(() => E(t)), Promise.resolve());
	}
	return N;
}
// node_modules/@nextcloud/vue/dist/chunks/constants2.mjs
var xi = /* @__PURE__ */ Symbol.for("NcContent:setHasAppNavigation"), Si = /* @__PURE__ */ Symbol.for("NcContent:selector");
// node_modules/@nextcloud/vue/dist/chunks/NcContent.mjs
pe(Et);
var Ci = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM140 44C132.268 44 126 50.268 126 58V292C126 299.732 132.268 306 140 306H372C379.732 306 386 299.732 386 292V58C386 50.268 379.732 44 372 44H140Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", wi = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM112 44C119.732 44 126 50.268 126 58V292C126 299.732 119.732 306 112 306H20C12.268 306 6 299.732 6 292V58C6 50.268 12.268 44 20 44H112Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", Ti = { class: "vue-skip-actions__container" }, Ei = { class: "vue-skip-actions__headline" }, Di = { class: "vue-skip-actions__buttons" }, Oi = /* @__PURE__ */ Ye(/* @__PURE__ */ W({
	__name: "NcContent",
	props: { appName: {} },
	setup(t) {
		let n = t;
		Be(xi, c), Be(Si, "#content-vue"), Be("appName", L(() => n.appName));
		let r = ct(), i = D(!1), a = D(), o = L(() => a.value === "navigation" ? wi : Ci);
		ut(() => {
			let e = document.getElementById("skip-actions");
			e && (e.innerHTML = "", e.classList.add("vue-skip-actions"));
		});
		function s() {
			rt("toggle-navigation", { open: !0 }), Je(() => {
				window.location.hash = "app-navigation-vue", document.getElementById("app-navigation-vue").focus();
			});
		}
		function c(e) {
			i.value = e, a.value ||= "navigation";
		}
		return (n, c) => (Z(), V("div", {
			id: "content-vue",
			class: Y(["content", [`app-${t.appName.toLowerCase()}`, { "content--legacy": H(dt) }]])
		}, [(Z(), N(Me, { to: "#skip-actions" }, [R("div", Ti, [
			R("div", Ei, G(H(e)("Keyboard navigation help")), 1),
			R("div", Di, [k(J(B, {
				href: "#app-navigation-vue",
				variant: "tertiary",
				onClick: q(s, ["prevent"]),
				onFocusin: c[0] ||= (e) => a.value = "navigation",
				onMouseover: c[1] ||= (e) => a.value = "navigation"
			}, {
				default: C(() => [K(G(H(e)("Skip to app navigation")), 1)]),
				_: 1
			}, 512), [[b, i.value]]), J(B, {
				href: "#app-content-vue",
				variant: "tertiary",
				onFocusin: c[2] ||= (e) => a.value = "content",
				onMouseover: c[3] ||= (e) => a.value = "content"
			}, {
				default: C(() => [K(G(H(e)("Skip to main content")), 1)]),
				_: 1
			})]),
			k(J(jt, {
				class: "vue-skip-actions__image",
				svg: o.value,
				size: "auto"
			}, null, 8, ["svg"]), [[b, !H(r)]])
		])])), F(n.$slots, "default", {}, void 0, !0)], 2));
	}
}), [["__scopeId", "data-v-8ad15cd8"]]), ki = { name: "NcAppNavigationList" }, Ai = { class: "app-navigation-list" };
function ji(e, t, n, r, i, a) {
	return Z(), V("ul", Ai, [F(e.$slots, "default", {}, void 0, !0)]);
}
var Mi = /* @__PURE__ */ Ye(ki, [["render", ji], ["__scopeId", "data-v-d72957ed"]]);
// node_modules/@nextcloud/vue/dist/chunks/NcAppNavigation.mjs
pe(mt);
var Ni = { class: "app-navigation-toggle-wrapper" }, Pi = /* @__PURE__ */ Ye(/* @__PURE__ */ W({
	__name: "NcAppNavigationToggle",
	props: {
		open: {
			type: Boolean,
			required: !0
		},
		openModifiers: {}
	},
	emits: ["update:open"],
	setup(t) {
		let n = i(t, "open"), r = L(() => n.value ? e("Close navigation") : e("Open navigation"));
		return (e, t) => (Z(), V("div", Ni, [J(H(B), {
			class: "app-navigation-toggle",
			"aria-controls": "app-navigation-vue",
			"aria-expanded": n.value ? "true" : "false",
			"aria-label": r.value,
			title: r.value,
			variant: "tertiary",
			onClick: t[0] ||= (e) => n.value = !n.value
		}, {
			icon: C(() => [J(jt, {
				path: H(bt),
				directional: ""
			}, null, 8, ["path"])]),
			_: 1
		}, 8, [
			"aria-expanded",
			"aria-label",
			"title"
		])]));
	}
}), [["__scopeId", "data-v-e8177cc7"]]), Fi = [
	"aria-hidden",
	"aria-label",
	"aria-labelledby",
	"inert"
], Ii = { class: "app-navigation__search" }, Li = /* @__PURE__ */ Ye(/* @__PURE__ */ W({
	__name: "NcAppNavigation",
	props: {
		ariaLabel: {},
		ariaLabelledby: {}
	},
	setup(e) {
		let t = e, r, i = st(xi, () => ce("NcAppNavigation is not mounted inside NcContent, this is probably an error."), !1), a = oe("appNavigationContainer"), o = ct(), s = D(!o.value), c = L(() => o.value && s.value);
		v(() => {
			!t.ariaLabel && !t.ariaLabelledby && ce("NcAppNavigation requires either `ariaLabel` or `ariaLabelledby` to be set for accessibility.");
		}), j(o, (e) => {
			s.value = !e, rt("navigation-toggled", { open: s.value });
		}), j(c, () => {
			d();
		}), Ie(() => {
			i(!0), se("toggle-navigation", u), rt("navigation-toggled", { open: s.value }), r = Ne(a.value, {
				allowOutsideClick: !0,
				clickOutsideDeactivates: () => (o.value && (r.deactivate({ returnFocus: !1 }), l(!1)), !1),
				fallbackFocus: a.value,
				trapStack: Vt(),
				escapeDeactivates: !1
			}), d();
		}), Nt(() => {
			i(!1), le("toggle-navigation", u), r.deactivate();
		});
		function l(e) {
			if (s.value === e) {
				rt("navigation-toggled", { open: s.value });
				return;
			}
			s.value = e === void 0 ? !s.value : e;
			let t = getComputedStyle(document.body), n = parseInt(t.getPropertyValue("--animation-slow")) || 200;
			setTimeout(() => {
				rt("navigation-toggled", { open: s.value });
			}, 1.5 * n);
		}
		function u({ open: e }) {
			return l(e);
		}
		function d() {
			c.value ? r.activate() : r.deactivate();
		}
		function f() {
			o.value && l(!1);
		}
		return (t, r) => (Z(), V("div", {
			ref: "appNavigationContainer",
			class: Y(["app-navigation", {
				"app-navigation--closed": !s.value,
				"app-navigation--legacy": H(dt)
			}])
		}, [R("nav", {
			id: "app-navigation-vue",
			"aria-hidden": s.value ? "false" : "true",
			"aria-label": e.ariaLabel || void 0,
			"aria-labelledby": e.ariaLabelledby || void 0,
			class: "app-navigation__content",
			inert: !s.value || void 0,
			onKeydown: O(f, ["esc"])
		}, [
			R("div", Ii, [F(t.$slots, "search", {}, void 0, !0)]),
			R("div", { class: Y(["app-navigation__body", { "app-navigation__body--no-list": !t.$slots.list }]) }, [F(t.$slots, "default", {}, void 0, !0)], 2),
			t.$slots.list ? (Z(), N(Mi, {
				key: 0,
				class: "app-navigation__list"
			}, {
				default: C(() => [F(t.$slots, "list", {}, void 0, !0)]),
				_: 3
			})) : n("", !0),
			F(t.$slots, "footer", {}, void 0, !0)
		], 40, Fi), J(Pi, {
			open: s.value,
			"onUpdate:open": l
		}, null, 8, ["open"])], 2));
	}
}), [["__scopeId", "data-v-afbf8e82"]]), Ri = {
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
}, zi = ["aria-hidden", "aria-label"], Bi = [
	"fill",
	"width",
	"height"
], Vi = { key: 0 };
function Hi(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-up-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Vi, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, Bi))], 16, zi);
}
var Ui = /* @__PURE__ */ Ye(Ri, [["render", Hi]]), Wi = {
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
}, Gi = ["aria-hidden", "aria-label"], Ki = [
	"fill",
	"width",
	"height"
], qi = { key: 0 };
function Ji(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", qi, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z" }, null, -1)], 8, Ki))], 16, Gi);
}
var Yi = /* @__PURE__ */ Ye(Wi, [["render", Ji]]);
// node_modules/@nextcloud/vue/dist/chunks/NcInputConfirmCancel.mjs
pe(Ot);
var Xi = {
	name: "NcInputConfirmCancel",
	components: {
		IconArrowRight: Yi,
		IconClose: ae,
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
		return { isLegacy34: dt };
	},
	data() {
		return {
			labelConfirm: e("Confirm changes"),
			labelCancel: e("Cancel changes")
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
}, Zi = ["placeholder"];
function Qi(e, t, n, r, i, a) {
	let o = u("IconArrowRight"), s = u("NcButton"), c = u("IconClose");
	return Z(), V("div", { class: Y(["app-navigation-input-confirm", { "app-navigation-input-confirm--legacy": r.isLegacy34 }]) }, [R("form", {
		onSubmit: t[1] ||= q((...e) => a.confirm && a.confirm(...e), ["prevent"]),
		onKeydown: t[2] ||= O(q((...e) => a.cancel && a.cancel(...e), [
			"exact",
			"stop",
			"prevent"
		]), ["esc"]),
		onClick: t[3] ||= q(() => {}, ["stop", "prevent"])
	}, [
		k(R("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => a.valueModel = e,
			type: "text",
			class: "app-navigation-input-confirm__input",
			placeholder: n.placeholder
		}, null, 8, Zi), [[I, a.valueModel]]),
		J(s, {
			"aria-label": i.labelConfirm,
			type: "submit",
			variant: "primary",
			onClick: q(a.confirm, ["stop", "prevent"])
		}, {
			icon: C(() => [J(o, { size: 20 })]),
			_: 1
		}, 8, ["aria-label", "onClick"]),
		J(s, {
			"aria-label": i.labelCancel,
			type: "reset",
			variant: n.primary ? "primary" : "tertiary",
			onClick: q(a.cancel, ["stop", "prevent"])
		}, {
			icon: C(() => [J(c, { size: 20 })]),
			_: 1
		}, 8, [
			"aria-label",
			"variant",
			"onClick"
		])
	], 32)], 2);
}
var $i = /* @__PURE__ */ Ye(Xi, [["render", Qi], ["__scopeId", "data-v-6926a0b8"]]), ea = /* @__PURE__ */ W({
	__name: "NcVNodes",
	props: { vnodes: {} },
	setup(e) {
		let t = e, n = nt();
		function r() {
			let e = t.vnodes || n.default?.({});
			return Array.isArray(e) ? i(e) : e;
		}
		function i(e) {
			return e.length === 1 ? e[0] : e;
		}
		return (e, t) => (Z(), N(ye(r)));
	}
}), ta = {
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
}, na = ["aria-hidden", "aria-label"], ra = [
	"fill",
	"width",
	"height"
], ia = { key: 0 };
function aa(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon pencil-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", ia, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z" }, null, -1)], 8, ra))], 16, na);
}
var oa = /* @__PURE__ */ Ye(ta, [["render", aa]]), sa = {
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
}, ca = ["aria-hidden", "aria-label"], la = [
	"fill",
	"width",
	"height"
], ua = { key: 0 };
function da(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon undo-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", ua, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z" }, null, -1)], 8, la))], 16, ca);
}
var fa = /* @__PURE__ */ Ye(sa, [["render", da]]);
pe(wt);
var pa = {
	name: "NcAppNavigationIconCollapsible",
	components: {
		NcButton: B,
		ChevronDown: me,
		ChevronUp: Ui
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
		return { isLegacy34: dt };
	},
	computed: { labelButton() {
		return this.open ? e("Collapse menu") : e("Open menu");
	} },
	methods: { onClick(e) {
		this.$emit("click", e);
	} }
};
function ma(e, t, n, r, i, a) {
	let o = u("ChevronUp"), s = u("ChevronDown"), c = u("NcButton");
	return Z(), N(c, {
		class: Y(["icon-collapse", {
			"icon-collapse--active": n.active,
			"icon-collapse--open": n.open
		}]),
		"aria-label": a.labelButton,
		variant: n.active && r.isLegacy34 ? "tertiary-on-primary" : "tertiary",
		onClick: a.onClick
	}, {
		icon: C(() => [n.open ? (Z(), N(o, {
			key: 0,
			size: 20
		})) : (Z(), N(s, {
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
var ha = /* @__PURE__ */ Ye(pa, [["render", ma], ["__scopeId", "data-v-cfbd3794"]]);
pe(tt, We);
var ga = {
	name: "NcAppNavigationItem",
	components: {
		NcActions: f,
		NcActionButton: _,
		NcAppNavigationIconCollapsible: ha,
		NcInputConfirmCancel: $i,
		NcLoadingIcon: m,
		NcVNodes: ea,
		Pencil: oa,
		Undo: fa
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
			default: () => ne(),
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
			isMobile: ct(),
			isLegacy34: dt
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
			return this.editLabel ? this.editLabel : e("Edit item");
		},
		undoButtonAriaLabel() {
			return e("Undo changes");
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
			this.$emit("click", e), this.to === null && this.href === null && this.allowCollapse && this.$slots.default && (this.toggleCollapse(), e.preventDefault()), e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || n && (t?.(e), e.preventDefault(), this.isMobile && rt("toggle-navigation", { open: !1 }));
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
}, _a = ["id"], va = [
	"aria-current",
	"aria-description",
	"aria-expanded",
	"href",
	"target",
	"title",
	"onClick"
], ya = {
	key: 0,
	class: "editingContainer"
}, ba = {
	key: 1,
	class: "app-navigation-entry__deleted"
}, xa = { class: "app-navigation-entry__deleted-description" }, Sa = {
	key: 0,
	class: "app-navigation-entry__counter-wrapper"
}, Ca = {
	key: 0,
	class: "app-navigation-entry__children"
};
function wa(e, t, r, i, a, o) {
	let s = u("NcLoadingIcon"), c = u("NcInputConfirmCancel"), l = u("Pencil"), d = u("NcActionButton"), f = u("Undo"), p = u("NcActions"), m = u("NcAppNavigationIconCollapsible");
	return Z(), V("li", {
		id: r.id,
		class: Y([{
			"app-navigation-entry--opened": a.opened,
			"app-navigation-entry--pinned": r.pinned,
			"app-navigation-entry--collapsible": r.allowCollapse && !!e.$slots.default
		}, "app-navigation-entry-wrapper"])
	}, [(Z(), N(ye(o.isRouterLink ? "router-link" : "NcVNodes"), pt(ht({ ...o.isRouterLink && {
		custom: !0,
		to: r.to
	} })), {
		default: C(({ href: u, navigate: h, isActive: g }) => [R("div", { class: Y(["app-navigation-entry", {
			"app-navigation-entry--editing": a.editingActive,
			"app-navigation-entry--deleted": r.undo,
			"app-navigation-entry--legacy": i.isLegacy34,
			active: r.to && g || r.active
		}]) }, [
			r.undo ? n("", !0) : (Z(), V("a", {
				key: 0,
				class: "app-navigation-entry-link",
				"aria-current": r.active || r.to && g ? "page" : void 0,
				"aria-description": r.ariaDescription,
				"aria-expanded": e.$slots.default ? a.opened.toString() : void 0,
				href: r.href || u || "#",
				target: o.isExternal(r.href) ? "_blank" : void 0,
				title: r.title || r.name,
				onBlur: t[1] ||= (...e) => o.handleBlur && o.handleBlur(...e),
				onClick: (e) => o.onClick(e, h, u),
				onFocus: t[2] ||= (...e) => o.handleFocus && o.handleFocus(...e),
				onKeydown: t[3] ||= O(q((...e) => o.handleTab && o.handleTab(...e), ["exact"]), ["tab"])
			}, [
				R("div", { class: Y(["app-navigation-entry-icon", { [r.icon]: r.icon }]) }, [r.loading ? (Z(), N(s, { key: 0 })) : F(e.$slots, "icon", { active: r.active || r.to && g }, void 0, !0, 1)], 2),
				R("span", { class: Y(["app-navigation-entry__name", { "hidden-visually": a.editingActive }]) }, G(r.name), 3),
				a.editingActive ? (Z(), V("div", ya, [J(c, {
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
				])])) : n("", !0)
			], 40, va)),
			r.undo ? (Z(), V("div", ba, [R("div", xa, G(r.name), 1)])) : n("", !0),
			(e.$slots.actions || e.$slots.counter || r.editable || r.undo) && !a.editingActive ? (Z(), V("div", {
				key: 2,
				class: Y(["app-navigation-entry__utils", { "app-navigation-entry__utils--display-actions": r.forceDisplayActions || a.menuOpenLocalValue || r.menuOpen }])
			}, [e.$slots.counter ? (Z(), V("div", Sa, [F(e.$slots, "counter", {}, void 0, !0)])) : n("", !0), e.$slots.actions || r.editable && !a.editingActive || r.undo ? (Z(), N(p, {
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
				icon: C(() => [F(e.$slots, "menu-icon", {}, void 0, !0)]),
				default: C(() => [
					r.editable && !a.editingActive ? (Z(), N(d, {
						key: 0,
						"aria-label": o.editButtonAriaLabel,
						onClick: o.handleEdit
					}, {
						icon: C(() => [J(l, { size: 20 })]),
						default: C(() => [K(" " + G(r.editLabel), 1)]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : n("", !0),
					r.undo ? (Z(), N(d, {
						key: 1,
						"aria-label": o.undoButtonAriaLabel,
						onClick: o.handleUndo
					}, {
						icon: C(() => [J(f, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : n("", !0),
					F(e.$slots, "actions", {}, void 0, !0)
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
			])) : n("", !0)], 2)) : n("", !0),
			r.allowCollapse && e.$slots.default ? (Z(), N(m, {
				key: 3,
				active: r.to && g || r.active,
				open: a.opened,
				onClick: q(o.toggleCollapse, ["prevent", "stop"])
			}, null, 8, [
				"active",
				"open",
				"onClick"
			])) : n("", !0),
			F(e.$slots, "extra", {}, void 0, !0)
		], 2)]),
		_: 3
	}, 16)), o.canHaveChildren && e.$slots.default ? (Z(), V("ul", Ca, [F(e.$slots, "default", {}, void 0, !0)])) : n("", !0)], 10, _a);
}
var Ta = /* @__PURE__ */ Ye(ga, [["render", wa], ["__scopeId", "data-v-b0315290"]]), Ea = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
		let n = t, r = e, i = ue(), a = nt(), o = D([]), s = L(() => o.value.reduce((e, t) => (e[~~t.id] = t) && e, {})), c = L(() => o.value.length), l = D(null), u = D(!1), d = D({
			mouseDown: !1,
			dragging: !1,
			activeSplitter: null,
			cursorOffset: 0
		}), f = D({
			splitter: null,
			timeoutId: null
		}), p = L(() => ({
			[`splitpanes splitpanes--${r.horizontal ? "horizontal" : "vertical"}`]: !0,
			"splitpanes--dragging": d.value.dragging,
			"splitpanes--ready": u.value
		})), m = () => {
			document.addEventListener("mousemove", _, { passive: !1 }), document.addEventListener("mouseup", v), "ontouchstart" in window && (document.addEventListener("touchmove", _, { passive: !1 }), document.addEventListener("touchend", v));
		}, h = () => {
			document.removeEventListener("mousemove", _, { passive: !1 }), document.removeEventListener("mouseup", v), "ontouchstart" in window && (document.removeEventListener("touchmove", _, { passive: !1 }), document.removeEventListener("touchend", v));
		}, g = (e, t) => {
			let n = e.target.closest(".splitpanes__splitter");
			if (n) {
				let { left: t, top: i } = n.getBoundingClientRect(), { clientX: a, clientY: o } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
				d.value.cursorOffset = r.horizontal ? o - i : a - t;
			}
			m(), d.value.mouseDown = !0, d.value.activeSplitter = t, document.documentElement.style.cursor = r.horizontal ? "row-resize" : "col-resize";
		}, _ = (e) => {
			d.value.mouseDown && (e.preventDefault(), d.value.dragging || (window.getSelection()?.removeAllRanges(), d.value.dragging = !0), requestAnimationFrame(() => {
				ne(S(e)), he("resize", { event: e }, !0);
			}));
		}, v = (e) => {
			d.value.dragging && (window.getSelection()?.removeAllRanges(), he("resized", { event: e }, !0)), d.value.mouseDown = !1, d.value.activeSplitter = null, setTimeout(() => {
				d.value.dragging = !1, h(), document.documentElement.style.cursor = "";
			}, 100);
		}, y = (e, t) => {
			"ontouchstart" in window && (e.preventDefault(), f.value.splitter === t ? (clearTimeout(f.value.timeoutId), f.value.timeoutId = null, ee(e, t), f.value.splitter = null) : (f.value.splitter = t, f.value.timeoutId = setTimeout(() => f.value.splitter = null, 500))), d.value.dragging || he("splitter-click", {
				event: e,
				index: t
			}, !0);
		}, ee = (e, t) => {
			if (he("splitter-dblclick", {
				event: e,
				index: t
			}, !0), r.maximizePanes) {
				let n = 0;
				o.value = o.value.map((e, r) => (e.size = r === t ? e.max : e.min, r !== t && (n += e.min), e)), o.value[t].size -= n, he("pane-maximize", {
					event: e,
					index: t,
					pane: o.value[t]
				}), he("resized", {
					event: e,
					index: t
				}, !0);
			}
		}, b = (e, t) => {
			if (!r.keyboardStep) return;
			let n = r.horizontal ? e.key === "ArrowDown" : e.key === "ArrowRight", i = r.horizontal ? e.key === "ArrowUp" : e.key === "ArrowLeft";
			if (!n && !i) return;
			e.preventDefault(), d.value.activeSplitter = t;
			let a = (n ? 1 : -1) * (r.rtl && !r.horizontal ? -1 : 1), s = re(t) + o.value[t].size;
			C(Math.min(Math.max(s + a * r.keyboardStep, 0), 100)), he("resize", { event: e }, !0), he("resized", { event: e }, !0), d.value.activeSplitter = null;
		}, x = (e, t) => {
			let n = s.value[t];
			n && he("pane-click", {
				event: e,
				index: n.index,
				pane: n
			});
		}, S = (e) => {
			let t = l.value.getBoundingClientRect(), { clientX: n, clientY: i } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
			return {
				x: n - (r.horizontal ? 0 : d.value.cursorOffset) - t.left,
				y: i - (r.horizontal ? d.value.cursorOffset : 0) - t.top
			};
		}, te = (e) => {
			e = e[r.horizontal ? "y" : "x"];
			let t = l.value[r.horizontal ? "clientHeight" : "clientWidth"];
			return r.rtl && !r.horizontal && (e = t - e), e * 100 / t;
		}, ne = (e) => {
			C(te(e));
		}, C = (e) => {
			let t = d.value.activeSplitter;
			if (t === null || t >= o.value.length - 1) return;
			let n = {
				prevPanesSize: re(t),
				nextPanesSize: T(t),
				prevReachedMinPanes: 0,
				nextReachedMinPanes: 0
			}, i = 0 + (r.pushOtherPanes ? 0 : n.prevPanesSize), a = 100 - (r.pushOtherPanes ? 0 : n.nextPanesSize);
			e = Math.max(Math.min(e, a), i);
			let s = [t, t + 1], c = o.value[s[0]] || null, l = o.value[s[1]] || null, u = c !== null && c.max < 100 && e >= c.max + n.prevPanesSize, f = l !== null && l.max < 100 && e <= 100 - (l.max + T(t + 1));
			if (u || f) u ? (c.size = c.max, l.size = Math.min(Math.max(100 - c.max - n.prevPanesSize - n.nextPanesSize, l.min), l.max)) : (c.size = Math.min(Math.max(100 - l.max - n.prevPanesSize - T(t + 1), c.min), c.max), l.size = l.max);
			else {
				if (r.pushOtherPanes) {
					let t = w(n, e);
					if (!t) return;
					({sums: n, panesToResize: s} = t), c = o.value[s[0]] || null, l = o.value[s[1]] || null;
				}
				c !== null && (c.size = Math.min(Math.max(e - n.prevPanesSize - n.prevReachedMinPanes, c.min), c.max)), l !== null && (l.size = Math.min(Math.max(100 - e - n.nextPanesSize - n.nextReachedMinPanes, l.min), l.max));
			}
		}, w = (e, t) => {
			let n = d.value.activeSplitter, r = [n, n + 1];
			if (t < e.prevPanesSize + o.value[r[0]].min) {
				if (r[0] = E(n).index, e.prevReachedMinPanes = 0, r[0] < n && o.value.forEach((t, i) => {
					i > r[0] && i <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), r[0] === void 0) return e.prevReachedMinPanes = 0, o.value[0].size = o.value[0].min, o.value.forEach((t, r) => {
					r > 0 && r <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), o.value[r[1]].size = 100 - e.prevReachedMinPanes - o.value[0].min - e.prevPanesSize - e.nextPanesSize, null;
				e.prevPanesSize = re(r[0]);
			}
			return t > 100 - e.nextPanesSize - o.value[r[1]].min && (r[1] = ie(n).index, e.nextReachedMinPanes = 0, r[1] > n + 1 && o.value.forEach((t, i) => {
				i > n && i < r[1] && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), e.nextPanesSize = r[1] === void 0 ? 0 : T(r[1] - 1), r[1] === void 0) ? (e.nextReachedMinPanes = 0, o.value.forEach((t, r) => {
				r >= n + 1 && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), r[0] !== void 0 && (o.value[r[0]].size = 100 - e.prevPanesSize - T(r[0] - 1)), null) : {
				sums: e,
				panesToResize: r
			};
		}, re = (e) => o.value.reduce((t, n, r) => t + (r < e ? n.size : 0), 0), T = (e) => o.value.reduce((t, n, r) => t + (r > e + 1 ? n.size : 0), 0), E = (e) => [...o.value].reverse().find((t) => t.index < e && t.size > t.min) || {}, ie = (e) => o.value.find((t) => t.index > e + 1 && t.size > t.min) || {}, O = () => {
			let e = Array.from(l.value?.children || []);
			for (let t of e) {
				let e = t.classList.contains("splitpanes__pane"), n = t.classList.contains("splitpanes__splitter");
				!e && !n && (t.remove(), console.warn("Splitpanes: Only <pane> elements are allowed at the root of <splitpanes>. One of your DOM nodes was removed."));
			}
		}, ae = (e, t, n = !1) => {
			let i = e - 1, a = document.createElement("div");
			a.classList.add("splitpanes__splitter"), n || (a.onmousedown = (e) => g(e, i), typeof window < "u" && "ontouchstart" in window && (a.ontouchstart = (e) => g(e, i)), a.onclick = (e) => y(e, i + 1), r.keyboardStep && (a.setAttribute("tabindex", "0"), a.setAttribute("role", "separator"), a.setAttribute("aria-orientation", r.horizontal ? "horizontal" : "vertical"), a.onkeydown = (e) => b(e, i))), a.ondblclick = (e) => ee(e, i + 1), t.parentNode.insertBefore(a, t);
		}, k = (e) => {
			e.onmousedown = null, e.onclick = null, e.ondblclick = null, e.onkeydown = null, e.remove();
		}, oe = () => {
			let e = Array.from(l.value?.children || []);
			for (let t of e) t.className.includes("splitpanes__splitter") && k(t);
			let t = 0;
			for (let n of e) n.className.includes("splitpanes__pane") && (!t && r.firstSplitter ? ae(t, n, !0) : t && ae(t, n), t++);
		}, se = ({ uid: e, ...t }) => {
			let n = s.value[e];
			for (let [e, r] of Object.entries(t)) n[e] = r;
		}, ce = !1, le = (e) => {
			let t = -1;
			Array.from(l.value?.children || []).some((n) => (n.className.includes("splitpanes__pane") && t++, n.isSameNode(e.el))), o.value.splice(t, 0, {
				...e,
				index: t
			}), o.value.forEach((e, t) => e.index = t), u.value && !ce && (ce = !0, Je(() => {
				oe(), de({ addedPane: o.value[t] }), he("pane-add", { pane: o.value[t] }), ce = !1;
			}));
		}, A = (e) => {
			let t = o.value.findIndex((t) => t.id === e);
			o.value[t].el = null;
			let n = o.value.splice(t, 1)[0];
			o.value.forEach((e, t) => e.index = t), Je(() => {
				oe(), he("pane-remove", { pane: n }), de({ removedPane: {
					...n,
					index: t
				} });
			});
		}, de = (e = {}) => {
			!e.addedPane && !e.removedPane ? M() : o.value.some((e) => e.givenSize !== null || e.min || e.max < 100) ? pe(e) : fe(), u.value && he("resized");
		}, fe = () => {
			let e = 100 / c.value, t = 100, n = [], r = [];
			for (let i of o.value) i.size = Math.max(Math.min(e, i.max), i.min), t -= i.size, i.size >= i.max && n.push(i.id), i.size <= i.min && r.push(i.id);
			Math.abs(t) > .1 && me(t, n, r);
		}, M = () => {
			let e = 100, t = [], n = [], r = 0;
			for (let i of o.value) e -= i.size, i.givenSize !== null && r++, i.size >= i.max && t.push(i.id), i.size <= i.min && n.push(i.id);
			let i = 100;
			if (e > .1) {
				for (let t of o.value) t.givenSize === null && (t.size = Math.max(Math.min(e / (c.value - r), t.max), t.min)), i -= t.size;
				i > .1 && me(i, t, n);
			}
		}, pe = ({ addedPane: e, removedPane: t } = {}) => {
			let n = o.value.reduce((e, t) => e + (t.givenSize === null ? 0 : t.givenSize), 0), r = o.value.filter((e) => e.givenSize === null).length, i = r > 0 ? (100 - n) / r : 0, a = 0, s = [], c = [];
			for (let e of o.value) a -= e.size, e.size >= e.max && s.push(e.id), e.size <= e.min && c.push(e.id);
			if (!(Math.abs(a) < .1)) {
				a = 100;
				for (let e of o.value) e.givenSize === null && (e.size = Math.max(Math.min(i, e.max), e.min)), a -= e.size, e.size >= e.max && s.push(e.id), e.size <= e.min && c.push(e.id);
				Math.abs(a) > .1 && me(a, s, c);
			}
		}, me = (e, t, n) => {
			let r;
			r = e > 0 ? e / (c.value - t.length) : e / (c.value - n.length), o.value.forEach((i, a) => {
				if (e > 0 && !t.includes(i.id)) {
					let t = Math.max(Math.min(i.size + r, i.max), i.min), n = t - i.size;
					e -= n, i.size = t;
				} else if (!n.includes(i.id)) {
					let t = Math.max(Math.min(i.size + r, i.max), i.min), n = t - i.size;
					e -= n, i.size = t;
				}
			}), Math.abs(e) > .1 && u.value && console.warn("Splitpanes: Could not resize panes correctly due to their constraints.");
		}, he = (e, t = void 0, i = !1) => {
			let a = t?.index ?? d.value.activeSplitter ?? null;
			n(e, {
				...t,
				...a !== null && { index: a },
				...i && a !== null && {
					prevPane: o.value[a - +!!r.firstSplitter],
					nextPane: o.value[a + +!r.firstSplitter]
				},
				panes: o.value.map((e) => ({
					min: e.min,
					max: e.max,
					size: e.size
				}))
			});
		};
		j(() => r.firstSplitter, () => oe()), j(() => r.horizontal, (e) => Je(() => {
			n("direction-changed", {
				horizontal: e,
				panes: o.value.map((e) => ({
					min: e.min,
					max: e.max,
					size: e.size
				}))
			});
		})), Ie(() => {
			O(), oe(), de(), he("ready"), u.value = !0;
		}), $e(() => u.value = !1);
		let P = () => {
			let { class: e, ...t } = i;
			return Tt("div", {
				ref: l,
				class: [p.value, e],
				...t
			}, a.default?.());
		};
		return Be("panes", o), Be("indexedPanes", s), Be("horizontal", L(() => r.horizontal)), Be("requestUpdate", se), Be("onPaneAdd", le), Be("onPaneRemove", A), Be("onPaneClick", x), (e, t) => (Z(), N(ye(P)));
	}
}), Da = {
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
		let t = e, n = st("requestUpdate"), r = st("onPaneAdd"), i = st("horizontal"), a = st("onPaneRemove"), o = st("onPaneClick"), s = Re()?.uid, c = st("indexedPanes"), l = L(() => c.value[s]), u = D(null), d = L(() => {
			let e = isNaN(t.size) || t.size === void 0 ? 0 : parseFloat(t.size);
			return Math.max(Math.min(e, p.value), f.value);
		}), f = L(() => {
			let e = parseFloat(t.minSize);
			return isNaN(e) ? 0 : e;
		}), p = L(() => {
			let e = parseFloat(t.maxSize);
			return isNaN(e) ? 100 : e;
		}), m = L(() => {
			let e = l.value?.size ?? (t.size === void 0 ? void 0 : d.value);
			return e === void 0 ? "" : `${i.value ? "height" : "width"}: ${e}%`;
		});
		return j(() => d.value, (e) => n({
			uid: s,
			size: e
		})), j(() => f.value, (e) => n({
			uid: s,
			min: e
		})), j(() => p.value, (e) => n({
			uid: s,
			max: e
		})), Ie(() => {
			r({
				id: s,
				el: u.value,
				min: f.value,
				max: p.value,
				givenSize: t.size === void 0 ? null : d.value,
				size: d.value
			});
		}), $e(() => a(s)), (e, t) => (Z(), V("div", {
			ref_key: "paneEl",
			ref: u,
			class: "splitpanes__pane",
			onClick: t[0] ||= (t) => H(o)(t, e._.uid),
			style: Ct(m.value)
		}, [F(e.$slots, "default")], 4));
	}
};
// node_modules/@nextcloud/vue/dist/chunks/appName.mjs
function Oa(e) {
	let t = !1, n;
	return (...r) => (t || (t = !0, n = e(...r)), n);
}
var ka = "missing-app-name";
try {
	ka = "rechnungswerk";
} catch {
	r.error("The `@nextcloud/vue` library was used without setting / replacing the `appName`.");
}
var Aa = ka;
function ja() {
	return H(st("appName", Aa));
}
var Ma = Oa(() => {
	let e = l("core", "apps", []), t = ja();
	return e.find(({ id: e }) => e === t)?.name ?? t;
});
// node_modules/@nextcloud/vue/dist/chunks/NcAppContent.mjs
pe(gt);
var Na = /* @__PURE__ */ Ye(/* @__PURE__ */ W({
	__name: "NcAppContentDetailsToggle",
	setup(t) {
		let n = ct();
		j(n, r), Ie(() => {
			r(n.value);
		}), $e(() => {
			n.value && r(!1);
		});
		function r(e = !0) {
			let t = document.querySelector(".app-navigation .app-navigation-toggle");
			t && (t.style.display = e ? "none" : "", e === !0 && rt("toggle-navigation", { open: !1 }));
		}
		return (t, r) => (Z(), N(H(B), {
			"aria-label": H(e)("Go back to the list"),
			class: Y(["app-details-toggle", { "app-details-toggle--mobile": H(n) }]),
			title: H(e)("Go back to the list"),
			variant: "tertiary"
		}, {
			icon: C(() => [J(H(jt), {
				directional: "",
				path: H(xe)
			}, null, 8, ["path"])]),
			_: 1
		}, 8, [
			"aria-label",
			"class",
			"title"
		]));
	}
}), [["__scopeId", "data-v-a28923a1"]]), Pa = {
	key: 0,
	class: "hidden-visually"
}, Fa = { class: "app-content-wrapper__list" }, Ia = {
	key: 1,
	class: "app-content-wrapper"
}, La = fe("nextcloud").persist().build(), Ra = ge().theming?.name ?? "Nextcloud", za = /* @__PURE__ */ Ye(/* @__PURE__ */ W({
	__name: "NcAppContent",
	props: /* @__PURE__ */ At({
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
	emits: /* @__PURE__ */ At(["resizeList", "update:showDetails"], ["update:showDetails"]),
	setup(e, { emit: t }) {
		let a = i(e, "showDetails"), o = t, s = ja(), c = Ma(), l = ct(), u = Ft(), d = ve(() => e.disableSwipe ? void 0 : u.value, { onSwipeEnd(e, t) {
			Math.abs(d.lengthX.value) > 70 && (d.coordsStart.x < 150 && t === "right" ? rt("toggle-navigation", { open: !0 }) : d.coordsStart.x < 450 && t === "left" && rt("toggle-navigation", { open: !1 }));
		} }), f = D(), p = L(() => e.paneConfigKey === "" ? `pane-list-size-${s}` : `pane-list-size-${e.paneConfigKey}`), m = L(() => ({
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
		})), h = L(() => f.value ? 100 - f.value : m.value.details.size), g = L(() => {
			let t = /* @__PURE__ */ new Set();
			if (e.pageTitle) for (let n of e.pageTitle.split(" - ")) t.add(n);
			else if (e.pageHeading) {
				for (let n of e.pageHeading.split(" - ")) t.add(n);
				t.size > 0 && t.add(c);
			} else return null;
			return t.add(Ra), [...t.values()].join(" - ");
		});
		j(g, () => {
			g.value !== null && (document.title = g.value);
		}, { immediate: !0 }), j(() => e.paneConfigKey, v, { immediate: !0 }), Ie(v);
		function _(e) {
			let t = Math.trunc(e.panes[0].size);
			La.setItem(p.value, JSON.stringify(t)), f.value = t, o("resizeList", { size: t }), r.debug("[NcAppContent] pane config", { listPaneSize: t });
		}
		function v() {
			let e = parseInt(La.getItem(p.value) ?? "", 10);
			!isNaN(e) && e !== f.value && (r.debug("[NcAppContent] pane config", { listPaneSize: e }), f.value = e);
		}
		return (t, r) => (Z(), V("main", {
			id: "app-content-vue",
			class: Y(["app-content no-snapper", { "app-content--has-list": !!t.$slots.list }])
		}, [
			e.pageHeading ? (Z(), V("h1", Pa, G(e.pageHeading), 1)) : n("", !0),
			t.$slots.list ? (Z(), V(E, { key: 1 }, [H(l) || e.layout === "no-split" ? (Z(), V("div", {
				key: 0,
				class: Y(["app-content-wrapper app-content-wrapper--no-split", {
					"app-content-wrapper--show-details": a.value,
					"app-content-wrapper--show-list": !a.value,
					"app-content-wrapper--mobile": H(l)
				}])
			}, [
				a.value ? (Z(), N(Na, {
					key: 0,
					onClick: r[0] ||= q((e) => a.value = !1, ["stop", "prevent"])
				})) : n("", !0),
				k(R("div", Fa, [F(t.$slots, "list", {}, void 0, !0)], 512), [[b, !a.value]]),
				a.value ? F(t.$slots, "default", {}, void 0, !0, 1) : n("", !0)
			], 2)) : e.layout === "vertical-split" || e.layout === "horizontal-split" ? (Z(), V("div", Ia, [J(H(Ea), {
				horizontal: e.layout === "horizontal-split",
				class: Y(["default-theme", {
					"splitpanes--horizontal": e.layout === "horizontal-split",
					"splitpanes--vertical": e.layout === "vertical-split"
				}]),
				rtl: H(it),
				onResized: _
			}, {
				default: C(() => [J(H(Da), {
					class: "splitpanes__pane-list",
					size: f.value || m.value.list.size,
					minSize: m.value.list.min,
					maxSize: m.value.list.max
				}, {
					default: C(() => [F(t.$slots, "list", {}, void 0, !0)]),
					_: 3
				}, 8, [
					"size",
					"minSize",
					"maxSize"
				]), J(H(Da), {
					class: "splitpanes__pane-details",
					size: h.value,
					minSize: m.value.details.min,
					maxSize: m.value.details.max
				}, {
					default: C(() => [F(t.$slots, "default", {}, void 0, !0)]),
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
			])])) : n("", !0)], 64)) : n("", !0),
			t.$slots.list ? n("", !0) : F(t.$slots, "default", {}, void 0, !0, 2)
		], 2));
	}
}), [["__scopeId", "data-v-5de09463"]]), Q = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Ba = {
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
}, Va = ["aria-hidden", "aria-label"], Ha = [
	"fill",
	"width",
	"height"
], Ua = { key: 0 };
function Wa(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-document-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Ua, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M13,9H18.5L13,3.5V9M6,2H14L20,8V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V4C4,2.89 4.89,2 6,2M15,18V16H6V18H15M18,14V12H6V14H18Z" }, null, -1)], 8, Ha))], 16, Va);
}
var Ga = /*#__PURE__*/ Q(Ba, [["render", Wa]]), Ka = {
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
}, qa = ["aria-hidden", "aria-label"], Ja = [
	"fill",
	"width",
	"height"
], Ya = { key: 0 };
function Xa(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-document-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Ya, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M6,2A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2H6M6,4H13V9H18V20H6V4M8,12V14H16V12H8M8,16V18H13V16H8Z" }, null, -1)], 8, Ja))], 16, qa);
}
var Za = /*#__PURE__*/ Q(Ka, [["render", Xa]]), Qa = {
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
}, $a = ["aria-hidden", "aria-label"], eo = [
	"fill",
	"width",
	"height"
], to = { key: 0 };
function no(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon account-group-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", to, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z" }, null, -1)], 8, eo))], 16, $a);
}
var ro = /*#__PURE__*/ Q(Qa, [["render", no]]), io = {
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
}, ao = ["aria-hidden", "aria-label"], oo = [
	"fill",
	"width",
	"height"
], so = { key: 0 };
function co(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon package-variant-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", so, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M2,10.96C1.5,10.68 1.35,10.07 1.63,9.59L3.13,7C3.24,6.8 3.41,6.66 3.6,6.58L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.66,6.72 20.82,6.88 20.91,7.08L22.36,9.6C22.64,10.08 22.47,10.69 22,10.96L21,11.54V16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V10.96C2.7,11.13 2.32,11.14 2,10.96M12,4.15V4.15L12,10.85V10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V12.69L14,15.59C13.67,15.77 13.3,15.76 13,15.6V19.29L19,15.91M13.85,13.36L20.13,9.73L19.55,8.72L13.27,12.35L13.85,13.36Z" }, null, -1)], 8, oo))], 16, ao);
}
var lo = /*#__PURE__*/ Q(io, [["render", co]]), uo = {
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
}, fo = ["aria-hidden", "aria-label"], po = [
	"fill",
	"width",
	"height"
], mo = { key: 0 };
function ho(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon text-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", mo, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M14,17H7V15H14M17,13H7V11H17M17,9H7V7H17M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, po))], 16, fo);
}
var go = /*#__PURE__*/ Q(uo, [["render", ho]]), _o = {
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
}, vo = ["aria-hidden", "aria-label"], yo = [
	"fill",
	"width",
	"height"
], bo = { key: 0 };
function xo(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bullhorn-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", bo, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M12,8H4A2,2 0 0,0 2,10V14A2,2 0 0,0 4,16H5V20A1,1 0 0,0 6,21H8A1,1 0 0,0 9,20V16H12L17,20V4L12,8M15,15.6L13,14H4V10H13L15,8.4V15.6M21.5,12C21.5,13.71 20.54,15.26 19,16V8C20.53,8.75 21.5,10.3 21.5,12Z" }, null, -1)], 8, yo))], 16, vo);
}
var So = /*#__PURE__*/ Q(_o, [["render", xo]]), Co = {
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
}, wo = ["aria-hidden", "aria-label"], To = [
	"fill",
	"width",
	"height"
], Eo = { key: 0 };
function Do(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chart-bar-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Eo, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z" }, null, -1)], 8, To))], 16, wo);
}
var Oo = /*#__PURE__*/ Q(Co, [["render", Do]]), ko = {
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
}, Ao = ["aria-hidden", "aria-label"], jo = [
	"fill",
	"width",
	"height"
], Mo = { key: 0 };
function No(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon cog-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Mo, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" }, null, -1)], 8, jo))], 16, Ao);
}
var Po = /*#__PURE__*/ Q(ko, [["render", No]]), Fo = {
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
}, Io = ["aria-hidden", "aria-label"], Lo = [
	"fill",
	"width",
	"height"
], Ro = { key: 0 };
function zo(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon shield-account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Ro, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,5A3,3 0 0,1 15,8A3,3 0 0,1 12,11A3,3 0 0,1 9,8A3,3 0 0,1 12,5M17.13,17C15.92,18.85 14.11,20.24 12,20.92C9.89,20.24 8.08,18.85 6.87,17C6.53,16.5 6.24,16 6,15.47C6,13.82 8.71,12.47 12,12.47C15.29,12.47 18,13.79 18,15.47C17.76,16 17.47,16.5 17.13,17Z" }, null, -1)], 8, Lo))], 16, Io);
}
var Bo = /*#__PURE__*/ Q(Fo, [["render", zo]]), Vo = {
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
}, Ho = ["aria-hidden", "aria-label"], Uo = [
	"fill",
	"width",
	"height"
], Wo = { key: 0 };
function Go(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon history-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Wo, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3" }, null, -1)], 8, Uo))], 16, Ho);
}
var Ko = /*#__PURE__*/ Q(Vo, [["render", Go]]), qo = {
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
}, Jo = ["aria-hidden", "aria-label"], Yo = [
	"fill",
	"width",
	"height"
], Xo = { key: 0 };
function Zo(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon lock-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Xo, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z" }, null, -1)], 8, Yo))], 16, Jo);
}
var Qo = /*#__PURE__*/ Q(qo, [["render", Zo]]), $o = {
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
}, es = ["aria-hidden", "aria-label"], ts = [
	"fill",
	"width",
	"height"
], ns = { key: 0 };
function rs(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon counter-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", ns, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M4,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M4,6V18H11V6H4M20,18V6H18.76C19,6.54 18.95,7.07 18.95,7.13C18.88,7.8 18.41,8.5 18.24,8.75L15.91,11.3L19.23,11.28L19.24,12.5L14.04,12.47L14,11.47C14,11.47 17.05,8.24 17.2,7.95C17.34,7.67 17.91,6 16.5,6C15.27,6.05 15.41,7.3 15.41,7.3L13.87,7.31C13.87,7.31 13.88,6.65 14.25,6H13V18H15.58L15.57,17.14L16.54,17.13C16.54,17.13 17.45,16.97 17.46,16.08C17.5,15.08 16.65,15.08 16.5,15.08C16.37,15.08 15.43,15.13 15.43,15.95H13.91C13.91,15.95 13.95,13.89 16.5,13.89C19.1,13.89 18.96,15.91 18.96,15.91C18.96,15.91 19,17.16 17.85,17.63L18.37,18H20M8.92,16H7.42V10.2L5.62,10.76V9.53L8.76,8.41H8.92V16Z" }, null, -1)], 8, ts))], 16, es);
}
var is = /*#__PURE__*/ Q($o, [["render", rs]]), as = {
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
}, os = ["aria-hidden", "aria-label"], ss = [
	"fill",
	"width",
	"height"
], cs = { key: 0 };
function ls(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon email-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", cs, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, ss))], 16, os);
}
var us = /*#__PURE__*/ Q(as, [["render", ls]]), ds = {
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
}, fs = ["aria-hidden", "aria-label"], ps = [
	"fill",
	"width",
	"height"
], ms = { key: 0 };
function hs(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon folder-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", ms, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6H12L10,4Z" }, null, -1)], 8, ps))], 16, fs);
}
var gs = /*#__PURE__*/ Q(ds, [["render", hs]]), _s = {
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
}, vs = ["aria-hidden", "aria-label"], ys = [
	"fill",
	"width",
	"height"
], bs = { key: 0 };
function xs(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon magnify-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", bs, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z" }, null, -1)], 8, ys))], 16, vs);
}
var Ss = /*#__PURE__*/ Q(_s, [["render", xs]]), Cs = {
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
}, ws = ["aria-hidden", "aria-label"], Ts = [
	"fill",
	"width",
	"height"
], Es = { key: 0 };
function Ds(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon star-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Es, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" }, null, -1)], 8, Ts))], 16, ws);
}
var Os = /*#__PURE__*/ Q(Cs, [["render", Ds]]), ks = {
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
}, As = ["aria-hidden", "aria-label"], js = [
	"fill",
	"width",
	"height"
], Ms = { key: 0 };
function Ns(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon translate-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Ms, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M12.87,15.07L10.33,12.56L10.36,12.53C12.1,10.59 13.34,8.36 14.07,6H17V4H10V2H8V4H1V6H12.17C11.5,7.92 10.44,9.75 9,11.35C8.07,10.32 7.3,9.19 6.69,8H4.69C5.42,9.63 6.42,11.17 7.67,12.56L2.58,17.58L4,19L9,14L12.11,17.11L12.87,15.07M18.5,10H16.5L12,22H14L15.12,19H19.87L21,22H23L18.5,10M15.88,17L17.5,12.67L19.12,17H15.88Z" }, null, -1)], 8, js))], 16, As);
}
var Ps = /*#__PURE__*/ Q(ks, [["render", Ns]]);
// src/api/client.ts
function Fs(e) {
	return P(`/apps/rechnungswerk/api/v1${e}`);
}
function Is(e) {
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
async function Ls(e) {
	try {
		let { data: t } = await Fe.get(Fs(e));
		return t;
	} catch (e) {
		throw Is(e);
	}
}
async function Rs(e, t) {
	try {
		let { data: n } = await Fe.post(Fs(e), t);
		return n;
	} catch (e) {
		throw Is(e);
	}
}
async function zs(e, t) {
	try {
		let { data: n } = await Fe.patch(Fs(e), t);
		return n;
	} catch (e) {
		throw Is(e);
	}
}
async function Bs(e, t) {
	try {
		let { data: n } = await Fe.put(Fs(e), t);
		return n;
	} catch (e) {
		throw Is(e);
	}
}
async function Vs(e) {
	try {
		let { data: t } = await Fe.delete(Fs(e));
		return t;
	} catch (e) {
		throw Is(e);
	}
}
// src/api/whatsnew.ts
var Hs = () => Ls("/whatsnew"), Us = () => Ls("/whatsnew/all"), Ws = () => Rs("/whatsnew/seen", {});
// src/utils/modalEsc.ts
function Gs(e, t) {
	e.target?.closest?.(".v-select.vs--open") || t();
}
// src/werkplusLinks.ts
function Ks() {
	return l("rechnungswerk", "werkplusLinks", {
		buy: "",
		features: "",
		trial: ""
	});
}
// src/components/WhatsNewDialog.vue?vue&type=script&setup=true&lang.ts
var qs = { class: "whatsnew" }, Js = {
	key: 0,
	class: "whatsnew__empty"
}, Ys = { class: "whatsnew__version" }, Xs = { class: "whatsnew__icon" }, Zs = { class: "whatsnew__body" }, Qs = { class: "whatsnew__entry-title" }, $s = {
	key: 0,
	class: "whatsnew__badge"
}, ec = { class: "whatsnew__entry-text" }, tc = {
	key: 0,
	class: "whatsnew__where"
}, nc = { key: 0 }, rc = ["href"], ic = { class: "actions" }, ac = "whatsnew-title", oc = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "WhatsNewDialog",
	setup(e, { expose: t }) {
		let r = Ks(), i = {
			"account-group": ro,
			"chart-bar": Oo,
			cog: Po,
			counter: is,
			email: us,
			"file-document": Ga,
			folder: gs,
			magnify: Ss,
			star: Os,
			translate: Ps
		}, a = D(!1), o = D([]), s = D(!1), c = w("rechnungswerk", "Was ist neu in RechnungsWerk");
		function l(e) {
			return i[e] ?? Os;
		}
		Ie(async () => {
			try {
				let e = await Hs();
				e.entries.length > 0 && (o.value = [{
					version: e.version,
					entries: e.entries
				}], s.value = !1, a.value = !0);
			} catch {}
		});
		async function u() {
			try {
				let e = await Us();
				if (a.value && !s.value) return;
				o.value = e.versions, s.value = !0, a.value = !0;
			} catch {}
		}
		async function d() {
			if (a.value = !1, !s.value) try {
				await Ws();
			} catch {}
		}
		return t({ openArchive: u }), (e, t) => a.value ? (Z(), N(H(Mt), {
			key: 0,
			labelId: ac,
			onKeydown: t[0] ||= O((e) => H(Gs)(e, d), ["esc"]),
			onClose: d
		}, {
			default: C(() => [R("div", qs, [
				R("h2", { id: ac }, G(H(c)), 1),
				s.value && o.value.length === 0 ? (Z(), V("p", Js, G(H(w)("rechnungswerk", "Noch keine Neuerungen.")), 1)) : n("", !0),
				(Z(!0), V(E, null, X(o.value, (e) => (Z(), V("div", {
					key: e.version,
					class: "whatsnew__group"
				}, [R("p", Ys, G(H(w)("rechnungswerk", "Version {version}", { version: e.version })), 1), (Z(!0), V(E, null, X(e.entries, (t, i) => (Z(), V("div", {
					key: e.version + "-" + i,
					class: "whatsnew__entry"
				}, [R("div", Xs, [(Z(), N(ye(l(t.icon)), { size: 22 }))]), R("div", Zs, [
					R("h3", Qs, [K(G(t.title) + " ", 1), t.plus ? (Z(), V("span", $s, "WerkPlus")) : n("", !0)]),
					R("p", ec, G(t.text), 1),
					t.where ? (Z(), V("p", tc, [
						K(G(H(w)("rechnungswerk", "Zu finden unter")) + " ", 1),
						R("b", null, G(t.where), 1),
						t.adminOnly ? (Z(), V("span", nc, G(" " + H(w)("rechnungswerk", "(nur für Administratoren)")), 1)) : n("", !0)
					])) : n("", !0),
					t.plus ? (Z(), V("a", {
						key: 1,
						class: "whatsnew__link",
						href: H(r).features,
						target: "_blank",
						rel: "noreferrer noopener"
					}, G(H(w)("rechnungswerk", "Mehr zu WerkPlus")), 9, rc)) : n("", !0)
				])]))), 128))]))), 128)),
				R("div", ic, [J(H(B), {
					variant: "primary",
					onClick: d
				}, {
					default: C(() => [K(G(s.value ? H(w)("rechnungswerk", "Schließen") : H(w)("rechnungswerk", "Alles klar")), 1)]),
					_: 1
				})])
			])]),
			_: 1
		})) : n("", !0);
	}
}), [["__scopeId", "data-v-20e2cd4c"]]), sc = () => Ls("/permission-info"), cc = () => Ls("/permissions"), lc = (e) => Bs("/permissions", e), uc = (e) => Ls(`/principals/search?query=${encodeURIComponent(e)}`), dc = Sn("permissions", () => {
	let e = D(null), t = D(!1);
	async function n() {
		try {
			e.value = await sc();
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
}), fc = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "App",
	setup(e) {
		let t = dc(), r = L(() => t.info?.hasAccess ?? !1), i = L(() => t.info?.isAdmin ?? !1), a = D(null);
		function o(e) {
			e?.preventDefault(), a.value?.openArchive();
		}
		return Ie(() => {
			t.fetch();
		}), (e, s) => {
			let c = u("router-view");
			return Z(), N(H(Oi), { appName: "rechnungswerk" }, {
				default: C(() => [H(t).loaded ? r.value ? (Z(), V(E, { key: 2 }, [
					J(H(Li), null, {
						footer: C(() => [
							J(H(Ta), {
								name: H(w)("rechnungswerk", "Protokoll"),
								to: { name: "audit" }
							}, {
								icon: C(() => [J(Ko, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							J(H(Ta), {
								name: H(w)("rechnungswerk", "Neuerungen"),
								onClick: o
							}, {
								icon: C(() => [J(So, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							J(H(Ta), {
								name: H(w)("rechnungswerk", "Einstellungen"),
								to: { name: "my-contact" }
							}, {
								icon: C(() => [J(Po, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							i.value ? (Z(), N(H(Ta), {
								key: 0,
								name: H(w)("rechnungswerk", "Verwaltung"),
								to: { name: "settings" }
							}, {
								icon: C(() => [J(Bo, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : n("", !0)
						]),
						default: C(() => [
							J(H(Ta), {
								name: H(w)("rechnungswerk", "Rechnungen"),
								to: { name: "invoices" }
							}, {
								icon: C(() => [J(Ga, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							J(H(Ta), {
								name: H(w)("rechnungswerk", "Angebote"),
								to: { name: "quotes" }
							}, {
								icon: C(() => [J(Za, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							J(H(Ta), {
								name: H(w)("rechnungswerk", "Kunden"),
								to: { name: "customers" }
							}, {
								icon: C(() => [J(ro, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							J(H(Ta), {
								name: H(w)("rechnungswerk", "Produkte"),
								to: { name: "products" }
							}, {
								icon: C(() => [J(lo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							J(H(Ta), {
								name: H(w)("rechnungswerk", "Textbausteine"),
								to: { name: "text-snippets" }
							}, {
								icon: C(() => [J(go, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							J(H(Ta), {
								name: H(w)("rechnungswerk", "Auswertung"),
								to: { name: "reports" }
							}, {
								icon: C(() => [J(Oo, { size: 20 })]),
								_: 1
							}, 8, ["name"])
						]),
						_: 1
					}),
					J(H(za), null, {
						default: C(() => [J(c)]),
						_: 1
					}),
					J(oc, {
						ref_key: "whatsNew",
						ref: a
					}, null, 512)
				], 64)) : (Z(), N(H(za), { key: 1 }, {
					default: C(() => [J(H(Rt), {
						name: H(w)("rechnungswerk", "Kein Zugriff"),
						description: H(w)("rechnungswerk", "Du bist für RechnungsWerk nicht freigeschaltet. Wende dich an einen Administrator.")
					}, {
						icon: C(() => [J(Qo, { size: 20 })]),
						_: 1
					}, 8, ["name", "description"])]),
					_: 1
				})) : (Z(), N(H(za), { key: 0 }, {
					default: C(() => [J(H(m), {
						class: "rw-app-loading",
						size: 44
					})]),
					_: 1
				}))]),
				_: 1
			});
		};
	}
}), [["__scopeId", "data-v-64349ca9"]]), pc = ["role"], mc = { class: "notecard__content" }, hc = {
	key: 0,
	class: "notecard__heading"
}, gc = { class: "notecard__text" }, _c = {
	key: 0,
	class: "notecard__actions"
}, $ = /* @__PURE__ */ Ye(/* @__PURE__ */ W({
	__name: "NcNoteCard",
	props: {
		heading: { default: void 0 },
		showAlert: { type: Boolean },
		text: { default: void 0 },
		type: { default: "warning" }
	},
	setup(e) {
		let t = e, r = nt(), i = L(() => t.showAlert || t.type === "error"), a = L(() => {
			switch (t.type) {
				case "error": return we;
				case "success": return y;
				case "info": return Ae;
				case "neutral": return ke;
				default: return o;
			}
		});
		return (t, o) => (Z(), V("div", {
			class: Y(["notecard", {
				[`notecard--${e.type}`]: e.type,
				"notecard--legacy": H(yt),
				"notecard--with-actions": r.actions
			}]),
			role: i.value ? "alert" : "note"
		}, [
			F(t.$slots, "icon", {}, () => [J(H(jt), {
				path: a.value,
				class: Y(["notecard__icon", { "notecard__icon--heading": e.heading }]),
				inline: ""
			}, null, 8, ["path", "class"])], !0),
			R("div", mc, [e.heading ? (Z(), V("p", hc, G(e.heading), 1)) : n("", !0), F(t.$slots, "default", {}, () => [R("p", gc, G(e.text), 1)], !0)]),
			r.actions ? (Z(), V("div", _c, [F(t.$slots, "actions", {}, void 0, !0)])) : n("", !0)
		], 10, pc));
	}
}), [["__scopeId", "data-v-c0e644a0"]]), vc = {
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
}, yc = ["aria-hidden", "aria-label"], bc = [
	"fill",
	"width",
	"height"
], xc = { key: 0 };
function Sc(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon information-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", xc, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z" }, null, -1)], 8, bc))], 16, yc);
}
var Cc = /*#__PURE__*/ Q(vc, [["render", Sc]]), wc = { class: "info-icon-wrapper" }, Tc = {
	class: "info-popup",
	tabindex: "0"
}, Ec = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "InfoIcon",
	setup(e) {
		return (e, t) => (Z(), V("span", wc, [J(H(A), {
			popupRole: "tooltip",
			noFocusTrap: ""
		}, {
			trigger: C(() => [J(Cc, {
				class: "info-icon",
				size: 14,
				tabindex: "0"
			})]),
			default: C(() => [R("div", Tc, [F(e.$slots, "default", {}, void 0, !0)])]),
			_: 3
		})]));
	}
}), [["__scopeId", "data-v-6c57a620"]]), Dc = {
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
}, Oc = ["aria-hidden", "aria-label"], kc = [
	"fill",
	"width",
	"height"
], Ac = { key: 0 };
function jc(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon plus-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Ac, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" }, null, -1)], 8, kc))], 16, Oc);
}
var Mc = /*#__PURE__*/ Q(Dc, [["render", jc]]), Nc = {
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
}, Pc = ["aria-hidden", "aria-label"], Fc = [
	"fill",
	"width",
	"height"
], Ic = { key: 0 };
function Lc(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon download-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Ic, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z" }, null, -1)], 8, Fc))], 16, Pc);
}
var Rc = /*#__PURE__*/ Q(Nc, [["render", Lc]]), zc = {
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
}, Bc = ["aria-hidden", "aria-label"], Vc = [
	"fill",
	"width",
	"height"
], Hc = { key: 0 };
function Uc(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon content-copy-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Hc, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z" }, null, -1)], 8, Vc))], 16, Bc);
}
var Wc = /*#__PURE__*/ Q(zc, [["render", Uc]]), Gc = {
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
}, Kc = ["aria-hidden", "aria-label"], qc = [
	"fill",
	"width",
	"height"
], Jc = { key: 0 };
function Yc(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon pencil-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Jc, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z" }, null, -1)], 8, qc))], 16, Kc);
}
var Xc = /*#__PURE__*/ Q(Gc, [["render", Yc]]), Zc = {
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
}, Qc = ["aria-hidden", "aria-label"], $c = [
	"fill",
	"width",
	"height"
], el = { key: 0 };
function tl(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon close-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", el, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z" }, null, -1)], 8, $c))], 16, Qc);
}
var nl = /*#__PURE__*/ Q(Zc, [["render", tl]]), rl = {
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
}, il = ["aria-hidden", "aria-label"], al = [
	"fill",
	"width",
	"height"
], ol = { key: 0 };
function sl(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon check-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", ol, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" }, null, -1)], 8, al))], 16, il);
}
var cl = /*#__PURE__*/ Q(rl, [["render", sl]]), ll = {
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
}, ul = ["aria-hidden", "aria-label"], dl = [
	"fill",
	"width",
	"height"
], fl = { key: 0 };
function pl(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon clock-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", fl, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z" }, null, -1)], 8, dl))], 16, ul);
}
var ml = /*#__PURE__*/ Q(ll, [["render", pl]]), hl = {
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
}, gl = ["aria-hidden", "aria-label"], _l = [
	"fill",
	"width",
	"height"
], vl = { key: 0 };
function yl(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon help-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", vl, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z" }, null, -1)], 8, _l))], 16, gl);
}
var bl = /*#__PURE__*/ Q(hl, [["render", yl]]), xl = {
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
}, Sl = ["aria-hidden", "aria-label"], Cl = [
	"fill",
	"width",
	"height"
], wl = { key: 0 };
function Tl(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon alert-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", wl, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z" }, null, -1)], 8, Cl))], 16, Sl);
}
var El = /*#__PURE__*/ Q(xl, [["render", Tl]]), Dl = {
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
}, Ol = ["aria-hidden", "aria-label"], kl = [
	"fill",
	"width",
	"height"
], Al = { key: 0 };
function jl(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon checkbox-blank-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Al, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,5V19H5V5H19Z" }, null, -1)], 8, kl))], 16, Ol);
}
var Ml = /*#__PURE__*/ Q(Dl, [["render", jl]]), Nl = {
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
}, Pl = ["aria-hidden", "aria-label"], Fl = [
	"fill",
	"width",
	"height"
], Il = { key: 0 };
function Ll(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon checkbox-marked-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Il, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M10,17L5,12L6.41,10.58L10,14.17L17.59,6.58L19,8M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, Fl))], 16, Pl);
}
var Rl = /*#__PURE__*/ Q(Nl, [["render", Ll]]), zl = {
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
}, Bl = ["aria-hidden", "aria-label"], Vl = [
	"fill",
	"width",
	"height"
], Hl = { key: 0 };
function Ul(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon check-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Hl, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" }, null, -1)], 8, Vl))], 16, Bl);
}
var Wl = /*#__PURE__*/ Q(zl, [["render", Ul]]), Gl = {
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
}, Kl = ["aria-hidden", "aria-label"], ql = [
	"fill",
	"width",
	"height"
], Jl = { key: 0 };
function Yl(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon close-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Jl, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" }, null, -1)], 8, ql))], 16, Kl);
}
var Xl = /*#__PURE__*/ Q(Gl, [["render", Yl]]), Zl = () => Ls("/invoices"), Ql = (e) => Ls(`/invoices/${e}`), $l = (e) => Rs("/invoices", { data: e }), eu = (e, t) => zs(`/invoices/${e}`, { data: t }), tu = (e) => Vs(`/invoices/${e}`), nu = (e) => Rs(`/invoices/${e}/commit`, {}), ru = (e) => Rs(`/invoices/${e}/cancel`, {}), iu = (e) => Rs(`/invoices/${e}/duplicate`, {}), au = (e, t) => Rs(`/invoices/${e}/pay`, t ? { date: t } : {}), ou = (e) => Rs(`/invoices/${e}/unpay`, {}), su = (e) => Fs(`/invoices/${e}/pdf`), cu = (e) => Fs(`/invoices/${e}/preview`) + "?t=" + Date.now(), lu = (e) => {
	let t = document.createElement("a");
	t.href = su(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, uu = (e, t) => Rs(`/invoices/${e}/send`, t), du = (e) => Rs(`/invoices/${e}/datev`, {}), fu = Sn("invoice", () => {
	let e = D([]), t = D(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await Zl();
		} finally {
			t.value = !1;
		}
	}
	let r = (e) => Ql(e);
	async function i(e) {
		let t = await $l(e);
		return await n(), t;
	}
	async function a(e, t) {
		let r = await eu(e, t);
		return await n(), r;
	}
	async function o(t) {
		await tu(t), e.value = e.value.filter((e) => e.id !== t);
	}
	async function s(e) {
		let t = await nu(e);
		return await n(), t;
	}
	async function c(e) {
		let t = await ru(e);
		return await n(), t;
	}
	async function l(e) {
		let t = await iu(e);
		return await n(), t;
	}
	async function u(e, t) {
		let r = await au(e, t);
		return await n(), r;
	}
	async function d(e) {
		let t = await ou(e);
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
}), pu = [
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
], mu = {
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
}, hu = [
	1900,
	700,
	0
], gu = "Gem. § 19 UStG enthält der Rechnungsbetrag keine Umsatzsteuer.", _u = {
	invoice: "Rechnung",
	quote: "Angebot"
}, vu = {
	opening: "Anrede & Einleitung",
	closing: "Schlusstext"
}, yu = {
	draft: "Entwurf",
	committed: "Festgeschrieben",
	cancelled: "Storniert"
}, bu = {
	invoice: "Rechnung",
	cancellation: "Storno",
	quote: "Angebot"
}, xu = {
	draft: "Entwurf",
	open: "Offen",
	expired: "Abgelaufen",
	accepted: "Angenommen",
	rejected: "Abgelehnt",
	converted: "Übernommen",
	superseded: "Revidiert"
}, Su = [
	"customerNumber",
	"contactPerson",
	"orderNumber",
	"referenceNumber",
	"buyerReference",
	"contractNumber",
	"projectReference",
	"supplierNumber"
], Cu = (e) => Rs("/smtp/test", e), wu = () => Ls("/settings"), Tu = (e) => Bs("/settings", { data: e }), Eu = (e) => Bs("/settings/logo", { path: e }), Du = () => Vs("/settings/logo"), Ou = (e) => `${Fs("/settings/logo")}?v=${e}`, ku = (e) => Bs("/settings/archive-folder", { path: e }), Au = () => Vs("/settings/archive-folder"), ju = Sn("settings", () => {
	let e = D(null), t = D(!1), n = D(!1), r = L(() => {
		let t = e.value?.taxRates;
		return Array.isArray(t) && t.length > 0 ? t : hu.map((e) => ({
			rateBp: e,
			label: null
		}));
	});
	async function i() {
		t.value = !0;
		try {
			e.value = await wu();
		} finally {
			t.value = !1;
		}
	}
	async function a(t) {
		n.value = !0;
		try {
			return e.value = await Tu(t), e.value;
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
function Mu(e) {
	return e.includes(".") ? /^\d{1,3}(\.\d{3})+$/.test(e) : /^\d*$/.test(e);
}
function Nu(e, t, n) {
	if (e == null) return null;
	let r = String(e).replace(/[\s  ]+/g, "");
	if (r === "") return null;
	let i = !1;
	if (r.startsWith("-") ? (i = !0, r = r.slice(1)) : r.startsWith("+") && (r = r.slice(1)), r === "" || !/^[0-9.,]+$/.test(r)) return null;
	let a = r.indexOf(","), o, s;
	if (a >= 0) {
		if (r.includes(",", a + 1) || (o = r.slice(0, a), s = r.slice(a + 1), s.includes("."))) return null;
	} else o = r, s = "";
	if (!Mu(o) || (o = o.split(".").join(""), o === "" && s === "") || (o === "" && (o = "0"), !/^\d+$/.test(o)) || s !== "" && !/^\d+$/.test(s) || s.length > t || (o = o.replace(/^0+/, ""), o === "" && (o = "0"), o.length > n)) return null;
	s = s.replace(/0+$/, "");
	let c = o + (s === "" ? "" : "." + s);
	return i && c !== "0" ? "-" + c : c;
}
function Pu(e) {
	return e == null || String(e).trim() === "" ? "1" : Nu(e, 3, 9);
}
function Fu(e) {
	return e == null || String(e).trim() === "" ? "0" : Nu(e, 4, 9);
}
function Iu(e) {
	if (e === null) return "";
	let [t, n] = e.split("."), r = t.startsWith("-") ? "-" : "";
	return r + (r ? t.slice(1) : t).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (n ? "," + n : "");
}
function Lu(e) {
	if (e == null) return "";
	let t = String(e).trim();
	if (t === "") return "";
	if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(t)) return t;
	let n = t.startsWith("-");
	(n || t.startsWith("+")) && (t = t.slice(1));
	let [r, i = ""] = t.split("."), a = r.replace(/^0+/, "") || "0", o = i.replace(/0+$/, "");
	return Iu((n && (a !== "0" || o !== "") ? "-" : "") + a + (o === "" ? "" : "." + o));
}
// src/utils/money.ts
function Ru(e) {
	return e == null ? "" : Iu((e / 1e4).toFixed(4).replace(/(\.\d\d)(\d*?)0+$/, "$1$2"));
}
function zu(e) {
	let t = Fu(e);
	return t === null ? 0 : Math.round(Number.parseFloat(t) * 1e4);
}
function Bu(e) {
	let t = (e ?? 0) / 1e4;
	return new Intl.NumberFormat(void 0, {
		style: "currency",
		currency: "EUR",
		minimumFractionDigits: 2,
		maximumFractionDigits: 4
	}).format(t);
}
function Vu(e) {
	let t = (e ?? 0) / 100;
	return new Intl.NumberFormat(void 0, {
		style: "currency",
		currency: "EUR"
	}).format(t);
}
function Hu(e) {
	let t = e / 100;
	return `${Number.isInteger(t) ? t : t.toFixed(1).replace(".", ",")} %`;
}
function Uu(e) {
	let t = e.trim().replace(",", ".");
	return t === "" || !/^\d{1,2}(\.\d)?$/.test(t) ? null : Math.round(Number(t) * 100);
}
function Wu(e) {
	let t = e / 100;
	return Number.isInteger(t) ? String(t) : t.toFixed(1).replace(".", ",");
}
// src/views/InvoicesView.vue?vue&type=script&setup=true&lang.ts
var Gu = { class: "rw-view" }, Ku = { class: "rw-view__head" }, qu = { key: 2 }, Ju = { class: "rw-filterbar" }, Yu = ["onClick"], Xu = { class: "rw-chip__n" }, Zu = {
	key: 0,
	class: "rw-chip rw-chip--sum"
}, Qu = { class: "rw-table-wrap" }, $u = { class: "rw-table" }, ed = { class: "rw-th-info" }, td = { class: "rw-info-popup" }, nd = { class: "rw-info-popup__hint" }, rd = { class: "rw-info-popup__group" }, id = { class: "rw-legend__label" }, ad = { class: "rw-legend__item" }, od = { class: "rw-legend__item" }, sd = { class: "rw-legend__item" }, cd = {
	key: 0,
	class: "rw-info-popup__group"
}, ld = { class: "rw-legend__label" }, ud = { class: "rw-legend__item" }, dd = { class: "rw-legend__item" }, fd = { class: "rw-legend__item" }, pd = { class: "rw-legend__item" }, md = { class: "rw-legend__item" }, hd = { class: "num" }, gd = { class: "rw-col-paid" }, _d = ["onClick"], vd = { class: "rw-status-cell" }, yd = { class: "rw-nowrap" }, bd = {
	key: 0,
	class: "rw-pill"
}, xd = { class: "num" }, Sd = ["aria-label", "onKeyup"], Cd = ["title", "onClick"], wd = { class: "rw-col-paid" }, Td = [
	"aria-label",
	"title",
	"onClick"
], Ed = { class: "rw-col-actions" }, Dd = { class: "rw-actions" }, Od = 864e5, kd = /* @__PURE__ */ W({
	__name: "InvoicesView",
	setup(e) {
		let t = Wr(), r = fu(), i = ju(), a = D(""), o = L(() => !!i.settings?.imapHost), s = L(() => r.invoices.some((e) => !!e.datevStatus)), c = L(() => o.value || s.value), l = [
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
		], u = D("all"), d = (e) => e.paymentStatus === "unpaid" || e.paymentStatus === "overdue", f = L(() => {
			let e = {
				all: r.invoices.length,
				open: 0,
				overdue: 0,
				paid: 0
			};
			for (let t of r.invoices) d(t) && e.open++, t.paymentStatus === "overdue" && e.overdue++, t.paymentStatus === "paid" && e.paid++;
			return e;
		}), p = L(() => r.invoices.reduce((e, t) => e + (d(t) ? t.totalCents : 0), 0)), m = L(() => {
			switch (u.value) {
				case "open": return r.invoices.filter(d);
				case "overdue": return r.invoices.filter((e) => e.paymentStatus === "overdue");
				case "paid": return r.invoices.filter((e) => e.paymentStatus === "paid");
				default: return r.invoices;
			}
		});
		function h(e) {
			return e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e);
		}
		function g(e) {
			let t = h(e);
			t.setHours(0, 0, 0, 0);
			let n = /* @__PURE__ */ new Date();
			return n.setHours(0, 0, 0, 0), Math.round((t.getTime() - n.getTime()) / Od);
		}
		function _(e) {
			return e ? h(e).toLocaleDateString(void 0, {
				day: "numeric",
				month: "numeric"
			}) : "";
		}
		let v = (e) => e.paymentStatus === "overdue" ? "rw-amt-overdue" : e.paymentStatus === "paid" ? "rw-amt-paid" : "";
		function y(e) {
			if (e.paymentStatus === "paid") return e.paidAt ? w("rechnungswerk", "bezahlt am {date}", { date: _(e.paidAt) }) : w("rechnungswerk", "bezahlt");
			if (!e.dueDate) return "";
			let t = g(e.dueDate);
			if (e.paymentStatus === "overdue") {
				let e = -t;
				return e === 1 ? w("rechnungswerk", "1 Tag überfällig") : w("rechnungswerk", "{days} Tage überfällig", { days: String(e) });
			}
			return e.paymentStatus === "unpaid" ? t <= 0 ? w("rechnungswerk", "fällig heute") : t === 1 ? w("rechnungswerk", "fällig morgen ({date})", { date: _(e.dueDate) }) : w("rechnungswerk", "fällig in {days} Tagen ({date})", {
				days: String(t),
				date: _(e.dueDate)
			}) : "";
		}
		let ee = (e) => e.paymentStatus === "paid" ? w("rechnungswerk", "Als unbezahlt markieren") : w("rechnungswerk", "Als bezahlt markieren");
		function b(e) {
			return e.paymentStatus === "paid" ? e.paidAt ? w("rechnungswerk", "Bezahlt am {date} – klicken, um die Zahlung zurückzunehmen", { date: _(e.paidAt) }) : w("rechnungswerk", "Bezahlt – klicken, um die Zahlung zurückzunehmen") : w("rechnungswerk", "Als bezahlt markieren");
		}
		async function x(e) {
			a.value = "";
			try {
				e.paymentStatus === "paid" ? await r.markUnpaid(e.id) : await r.markPaid(e.id);
			} catch (e) {
				a.value = e.message ?? w("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden");
			}
		}
		let S = D(null), te = D("");
		function ne(e) {
			let t = e ? h(e) : /* @__PURE__ */ new Date(), n = String(t.getMonth() + 1).padStart(2, "0"), r = String(t.getDate()).padStart(2, "0");
			return `${t.getFullYear()}-${n}-${r}`;
		}
		function re(e) {
			a.value = "", te.value = ne(e.paidAt), S.value = e.id;
		}
		function T() {
			S.value = null;
		}
		async function ie(e) {
			if (!te.value) T();
			else {
				a.value = "";
				try {
					await r.markPaid(e.id, te.value), S.value = null;
				} catch (e) {
					a.value = e.message ?? w("rechnungswerk", "Zahldatum konnte nicht geändert werden");
				}
			}
		}
		let ae = {
			draft: Xc,
			committed: Qo,
			cancelled: nl
		}, oe = {
			pending: ml,
			confirmed: cl,
			unknown: bl,
			failed: nl,
			send_failed: El,
			sending: bl
		}, se = (e) => ae[e] ?? Ga, ce = (e) => e ? oe[e] ?? null : null, le = {
			pending: w("rechnungswerk", "An DATEV gesendet – Bestätigung ausstehend"),
			confirmed: w("rechnungswerk", "Von DATEV bestätigt (Beleg angenommen)"),
			unknown: w("rechnungswerk", "DATEV-Antwort prüfen"),
			failed: w("rechnungswerk", "Von DATEV abgelehnt"),
			send_failed: w("rechnungswerk", "Nicht an DATEV gesendet, im Editor nachsenden"),
			sending: w("rechnungswerk", "DATEV-Versand unklar, nach 20 Minuten im Editor erneut senden")
		}, A = (e) => le[e] ?? "", ue = (e) => w("rechnungswerk", yu[e] ?? e), de = (e) => w("rechnungswerk", bu[e] ?? e), fe = (e) => e.relatedNumber ? w("rechnungswerk", "{type} zu Rechnung {number}", {
			type: de(e.invoiceType),
			number: e.relatedNumber
		}) : de(e.invoiceType);
		function j(e) {
			return e ? new Date(e).toLocaleDateString() : "—";
		}
		Ie(() => {
			r.fetchAll().catch((e) => {
				a.value = e.message ?? w("rechnungswerk", "Laden fehlgeschlagen");
			}), i.fetch().catch(() => {});
		});
		function M() {
			t.push({ name: "invoice-new" });
		}
		function pe(e) {
			t.push({
				name: "invoice-detail",
				params: { id: String(e) }
			});
		}
		function me(e) {
			lu(e);
		}
		async function he(e) {
			a.value = "";
			try {
				let n = await r.duplicate(e);
				t.push({
					name: "invoice-detail",
					params: { id: String(n.id) }
				});
			} catch (e) {
				a.value = e.message ?? w("rechnungswerk", "Duplizieren fehlgeschlagen");
			}
		}
		return (e, t) => {
			let i = It("tooltip");
			return Z(), V("div", Gu, [
				R("div", Ku, [R("h2", null, G(H(w)("rechnungswerk", "Rechnungen")), 1), J(H(B), {
					variant: "primary",
					onClick: M
				}, {
					icon: C(() => [J(Mc, { size: 20 })]),
					default: C(() => [K(" " + G(H(w)("rechnungswerk", "Neue Rechnung")), 1)]),
					_: 1
				})]),
				a.value ? (Z(), N(H($), {
					key: 0,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : n("", !0),
				!H(r).loading && H(r).invoices.length === 0 ? (Z(), N(H(Rt), {
					key: 1,
					name: H(w)("rechnungswerk", "Noch keine Rechnungen"),
					description: H(w)("rechnungswerk", "Lege deine erste Rechnung an.")
				}, {
					icon: C(() => [J(Ga, { size: 20 })]),
					_: 1
				}, 8, ["name", "description"])) : H(r).invoices.length > 0 ? (Z(), V("div", qu, [R("div", Ju, [(Z(), V(E, null, X(l, (e) => R("button", {
					key: e.key,
					class: Y(["rw-chip", {
						"rw-chip--active": u.value === e.key,
						"rw-chip--overdue": e.key === "overdue"
					}]),
					onClick: (t) => u.value = e.key
				}, [K(G(H(w)("rechnungswerk", e.label)) + " ", 1), R("span", Xu, G(f.value[e.key]), 1)], 10, Yu)), 64)), p.value > 0 ? (Z(), V("span", Zu, [K(G(H(w)("rechnungswerk", "Offen gesamt:")) + " ", 1), R("strong", null, G(H(Vu)(p.value)), 1)])) : n("", !0)]), R("div", Qu, [R("table", $u, [R("thead", null, [R("tr", null, [
					R("th", null, [R("span", ed, [K(G(H(w)("rechnungswerk", "Status")) + " ", 1), J(Ec, null, {
						default: C(() => [R("div", td, [
							R("p", nd, G(H(w)("rechnungswerk", "Pro Zeile: links der Rechnungsstatus, rechts (falls vorhanden) der DATEV-Status.")), 1),
							R("div", rd, [
								R("span", id, G(H(w)("rechnungswerk", "Rechnung")), 1),
								R("span", ad, [J(Qo, {
									size: 16,
									class: "rw-sicon rw-sicon--committed"
								}), K(" " + G(H(w)("rechnungswerk", "Festgeschrieben")), 1)]),
								R("span", od, [J(Xc, {
									size: 16,
									class: "rw-sicon rw-sicon--draft"
								}), K(" " + G(H(w)("rechnungswerk", "Entwurf")), 1)]),
								R("span", sd, [J(nl, {
									size: 16,
									class: "rw-sicon rw-sicon--cancelled"
								}), K(" " + G(H(w)("rechnungswerk", "Storniert")), 1)])
							]),
							c.value ? (Z(), V("div", cd, [
								R("span", ld, G(H(w)("rechnungswerk", "DATEV-Übergabe")), 1),
								R("span", ud, [J(cl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-confirmed"
								}), K(" " + G(H(w)("rechnungswerk", "bestätigt")), 1)]),
								R("span", dd, [J(ml, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-pending"
								}), K(" " + G(H(w)("rechnungswerk", "gesendet")), 1)]),
								R("span", fd, [J(bl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-unknown"
								}), K(" " + G(H(w)("rechnungswerk", "Antwort prüfen")), 1)]),
								R("span", pd, [J(El, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-send_failed"
								}), K(" " + G(H(w)("rechnungswerk", "nicht gesendet")), 1)]),
								R("span", md, [J(bl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-sending"
								}), K(" " + G(H(w)("rechnungswerk", "Versand unklar")), 1)])
							])) : n("", !0)
						])]),
						_: 1
					})])]),
					R("th", null, G(H(w)("rechnungswerk", "Nummer")), 1),
					R("th", null, G(H(w)("rechnungswerk", "Empfänger")), 1),
					R("th", null, G(H(w)("rechnungswerk", "Datum")), 1),
					R("th", hd, G(H(w)("rechnungswerk", "Brutto")), 1),
					R("th", gd, G(H(w)("rechnungswerk", "Bezahlt")), 1),
					t[2] ||= R("th", { class: "rw-col-actions" }, null, -1)
				])]), R("tbody", null, [(Z(!0), V(E, null, X(m.value, (e) => (Z(), V("tr", {
					key: e.id,
					class: Y(["rw-row-clickable", { "rw-row--overdue": e.paymentStatus === "overdue" }]),
					onClick: (t) => pe(e.id)
				}, [
					R("td", null, [R("span", vd, [(Z(), N(ye(se(e.status)), {
						size: 20,
						class: Y(["rw-sicon", `rw-sicon--${e.status}`]),
						title: ue(e.status)
					}, null, 8, ["class", "title"])), c.value && e.datevStatus && ce(e.datevStatus) ? (Z(), N(ye(ce(e.datevStatus)), {
						key: 0,
						size: 18,
						class: Y(["rw-sicon", `rw-sicon--datev-${e.datevStatus}`]),
						title: A(e.datevStatus)
					}, null, 8, ["class", "title"])) : n("", !0)])]),
					R("td", yd, [K(G(e.number ?? H(w)("rechnungswerk", "(Entwurf)")) + " ", 1), e.invoiceType === "invoice" ? n("", !0) : k((Z(), V("span", bd, [K(G(de(e.invoiceType)), 1)])), [[i, fe(e)]])]),
					R("td", null, G(e.recipientName ?? "—"), 1),
					R("td", null, G(j(e.issueDate ?? e.createdAt)), 1),
					R("td", xd, [R("span", { class: Y(v(e)) }, G(H(Vu)(e.totalCents)), 3), S.value === e.id ? (Z(), V("div", {
						key: 0,
						class: "rw-paid-edit",
						onClick: t[1] ||= q(() => {}, ["stop"])
					}, [
						k(R("input", {
							"onUpdate:modelValue": t[0] ||= (e) => te.value = e,
							type: "date",
							class: "rw-input rw-paid-input",
							"aria-label": H(w)("rechnungswerk", "Zahldatum"),
							onKeyup: [O((t) => ie(e), ["enter"]), O(T, ["esc"])]
						}, null, 40, Sd), [[I, te.value]]),
						J(H(B), {
							variant: "primary",
							"aria-label": H(w)("rechnungswerk", "Zahldatum speichern"),
							title: H(w)("rechnungswerk", "Zahldatum speichern"),
							onClick: q((t) => ie(e), ["stop"])
						}, {
							icon: C(() => [J(Wl, { size: 18 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						]),
						J(H(B), {
							variant: "tertiary",
							"aria-label": H(w)("rechnungswerk", "Abbrechen"),
							title: H(w)("rechnungswerk", "Abbrechen"),
							onClick: q(T, ["stop"])
						}, {
							icon: C(() => [J(Xl, { size: 18 })]),
							_: 1
						}, 8, ["aria-label", "title"])
					])) : e.paymentStatus === "paid" ? (Z(), V("button", {
						key: 1,
						type: "button",
						class: "rw-subline rw-subline--editable",
						title: H(w)("rechnungswerk", "Zahldatum ändern"),
						onClick: q((t) => re(e), ["stop"])
					}, G(y(e)), 9, Cd)) : y(e) ? (Z(), V("div", {
						key: 2,
						class: Y(["rw-subline", { "rw-subline--overdue": e.paymentStatus === "overdue" }])
					}, G(y(e)), 3)) : n("", !0)]),
					R("td", wd, [e.paymentStatus ? (Z(), V("button", {
						key: 0,
						class: Y(["rw-paybox", e.paymentStatus === "paid" ? "rw-paybox--paid" : "rw-paybox--open"]),
						"aria-label": ee(e),
						title: b(e),
						onClick: q((t) => x(e), ["stop"])
					}, [(Z(), N(ye(e.paymentStatus === "paid" ? Rl : Ml), { size: 22 }))], 10, Td)) : n("", !0)]),
					R("td", Ed, [R("div", Dd, [e.invoiceType === "cancellation" ? n("", !0) : (Z(), N(H(B), {
						key: 0,
						variant: "tertiary",
						"aria-label": H(w)("rechnungswerk", "Duplizieren"),
						title: H(w)("rechnungswerk", "Als Vorlage für neue Rechnung duplizieren"),
						onClick: q((t) => he(e.id), ["stop"])
					}, {
						icon: C(() => [J(Wc, { size: 20 })]),
						_: 1
					}, 8, [
						"aria-label",
						"title",
						"onClick"
					])), e.status === "draft" ? n("", !0) : (Z(), N(H(B), {
						key: 1,
						variant: "tertiary",
						"aria-label": H(w)("rechnungswerk", "PDF herunterladen"),
						title: H(w)("rechnungswerk", "PDF herunterladen"),
						onClick: q((t) => me(e.id), ["stop"])
					}, {
						icon: C(() => [J(Rc, { size: 20 })]),
						_: 1
					}, 8, [
						"aria-label",
						"title",
						"onClick"
					]))])])
				], 10, _d))), 128))])])])])) : n("", !0)
			]);
		};
	}
}), Ad = {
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
}, jd = ["aria-hidden", "aria-label"], Md = [
	"fill",
	"width",
	"height"
], Nd = { key: 0 };
function Pd(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon delete-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Nd, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" }, null, -1)], 8, Md))], 16, jd);
}
var Fd = /*#__PURE__*/ Q(Ad, [["render", Pd]]), Id = {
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
}, Ld = ["aria-hidden", "aria-label"], Rd = [
	"fill",
	"width",
	"height"
], zd = { key: 0 };
function Bd(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon send-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", zd, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M2,21L23,12L2,3V10L17,12L2,14V21Z" }, null, -1)], 8, Rd))], 16, Ld);
}
var Vd = /*#__PURE__*/ Q(Id, [["render", Bd]]), Hd = {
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
}, Ud = ["aria-hidden", "aria-label"], Wd = [
	"fill",
	"width",
	"height"
], Gd = { key: 0 };
function Kd(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon upload-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Gd, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M9,16V10H5L12,3L19,10H15V16H9M5,20V18H19V20H5Z" }, null, -1)], 8, Wd))], 16, Ud);
}
var qd = /*#__PURE__*/ Q(Hd, [["render", Kd]]), Jd = {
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
}, Yd = ["aria-hidden", "aria-label"], Xd = [
	"fill",
	"width",
	"height"
], Zd = { key: 0 };
function Qd(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon eye-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Zd, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z" }, null, -1)], 8, Xd))], 16, Yd);
}
var $d = /*#__PURE__*/ Q(Jd, [["render", Qd]]), ef = {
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
}, tf = ["aria-hidden", "aria-label"], nf = [
	"fill",
	"width",
	"height"
], rf = { key: 0 };
function af(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-move-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", rf, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 20.41 4.12 20.8 4.34 21.12C4.41 21.23 4.5 21.33 4.59 21.41C4.95 21.78 5.45 22 6 22H13.53C13 21.42 12.61 20.75 12.35 20H6V4H13V9H18V12C18.7 12 19.37 12.12 20 12.34V8L14 2M18 23L23 18.5L20 15.8L18 14V17H14V20H18V23Z" }, null, -1)], 8, nf))], 16, tf);
}
var of = /*#__PURE__*/ Q(ef, [["render", af]]), sf = {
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
}, cf = ["aria-hidden", "aria-label"], lf = [
	"fill",
	"width",
	"height"
], uf = { key: 0 };
function df(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-edit-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", uf, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M10 20H6V4H13V9H18V12.1L20 10.1V8L14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H10V20M20.2 13C20.3 13 20.5 13.1 20.6 13.2L21.9 14.5C22.1 14.7 22.1 15.1 21.9 15.3L20.9 16.3L18.8 14.2L19.8 13.2C19.9 13.1 20 13 20.2 13M20.2 16.9L14.1 23H12V20.9L18.1 14.8L20.2 16.9Z" }, null, -1)], 8, lf))], 16, cf);
}
var ff = /*#__PURE__*/ Q(sf, [["render", df]]), pf = (e) => Ls(`/contacts/search?q=${encodeURIComponent(e)}`), mf = () => Ls("/me"), hf = { class: "contact-picker" }, gf = ["value", "placeholder"], _f = {
	key: 0,
	class: "contact-picker__list"
}, vf = ["onMousedown"], yf = {
	key: 0,
	class: "muted"
}, bf = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "ContactPicker",
	props: { modelValue: {} },
	emits: ["update:modelValue", "select"],
	setup(e, { emit: t }) {
		let r = t, i = D([]), a = D(!1), o = null;
		function s(e) {
			r("update:modelValue", e), o && clearTimeout(o), e.trim().length < 2 ? (i.value = [], a.value = !1) : o = setTimeout(async () => {
				try {
					i.value = await pf(e.trim()), a.value = i.value.length > 0;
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
		return $e(() => {
			o && clearTimeout(o);
		}), (t, r) => (Z(), V("div", hf, [R("input", {
			value: e.modelValue,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: H(w)("rechnungswerk", "Name eingeben oder Kontakt wählen\xA0…"),
			onInput: r[0] ||= (e) => s(e.target.value),
			onFocus: r[1] ||= (e) => a.value = i.value.length > 0,
			onBlur: l
		}, null, 40, gf), a.value && i.value.length > 0 ? (Z(), V("ul", _f, [(Z(!0), V(E, null, X(i.value, (e, t) => (Z(), V("li", {
			key: t,
			class: "contact-picker__item",
			onMousedown: q((t) => c(e), ["prevent"])
		}, [R("strong", null, G(e.name), 1), e.email ? (Z(), V("span", yf, G(e.email), 1)) : n("", !0)], 40, vf))), 128))])) : n("", !0)]));
	}
}), [["__scopeId", "data-v-23f7f625"]]), xf = null, Sf = () => (xf === null && (xf = Ls("/countries").catch((e) => {
	throw xf = null, e;
})), xf), Cf = ["disabled", "title"], wf = ["value"], Tf = ["value"], Ef = /* @__PURE__ */ W({
	__name: "CountrySelect",
	props: /*@__PURE__*/ At({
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
		let t = i(e, "modelValue"), r = D([]), a = L(() => {
			let e = r.value.find((e) => e.code === t.value);
			return e ? `${e.label} (${e.code})` : t.value ?? "";
		}), o = L(() => {
			let e = t.value ?? "";
			return e === "" || r.value.length === 0 ? e : r.value.some((t) => t.code === e) ? "" : e;
		});
		return Ie(async () => {
			try {
				r.value = await Sf();
			} catch {
				r.value = [];
			}
		}), (i, s) => k((Z(), V("select", {
			"onUpdate:modelValue": s[0] ||= (e) => t.value = e,
			class: Y(e.selectClass),
			disabled: e.disabled,
			title: a.value
		}, [o.value === "" ? n("", !0) : (Z(), V("option", {
			key: 0,
			value: o.value
		}, G(o.value), 9, wf)), (Z(!0), V(E, null, X(r.value, (e) => (Z(), V("option", {
			key: e.code,
			value: e.code
		}, G(e.label) + " (" + G(e.code) + ")", 9, Tf))), 128))], 10, Cf)), [[Ce, t.value]]);
	}
}), Df = () => Ls("/customers"), Of = (e) => Rs("/customers", { data: e }), kf = (e, t) => zs(`/customers/${e}`, { data: t }), Af = (e) => Vs(`/customers/${e}`), jf = Sn("customer", () => {
	let e = D([]), t = D(!1);
	function n() {
		e.value.sort((e, t) => e.name.localeCompare(t.name));
	}
	async function r() {
		t.value = !0;
		try {
			e.value = await Df();
		} finally {
			t.value = !1;
		}
	}
	async function i(t) {
		let r = await Of(t);
		return e.value.push(r), n(), r;
	}
	async function a(t, r) {
		let i = await kf(t, r), a = e.value.findIndex((e) => e.id === t);
		return a >= 0 && (e.value[a] = i), n(), i;
	}
	async function o(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await Af(t);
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
}), Mf = { class: "customer-picker" }, Nf = ["value", "placeholder"], Pf = {
	key: 0,
	class: "customer-picker__list"
}, Ff = ["onMousedown"], If = { class: "muted" }, Lf = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "CustomerPicker",
	emits: ["select"],
	setup(e, { emit: t }) {
		let r = t, i = jf(), a = D(""), o = D([]), s = D(!1);
		Ie(() => {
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
		function u() {
			setTimeout(() => {
				s.value = !1;
			}, 150);
		}
		return (e, t) => (Z(), V("div", Mf, [R("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: H(w)("rechnungswerk", "Kunde suchen oder anlegen\xA0…"),
			onInput: t[0] ||= (e) => c(e.target.value),
			onFocus: t[1] ||= (e) => s.value = o.value.length > 0,
			onBlur: u
		}, null, 40, Nf), s.value && o.value.length > 0 ? (Z(), V("ul", Pf, [(Z(!0), V(E, null, X(o.value, (e) => (Z(), V("li", {
			key: e.id,
			class: "customer-picker__item",
			onMousedown: q((t) => l(e), ["prevent"])
		}, [R("strong", null, G(e.name), 1), R("span", If, G([
			e.customerNumber,
			[e.postalCode, e.city].filter(Boolean).join(" "),
			e.vatId
		].filter(Boolean).join(" · ")), 1)], 40, Ff))), 128))])) : n("", !0)]));
	}
}), [["__scopeId", "data-v-4ad9c538"]]), Rf = { class: "product-picker" }, zf = ["value", "placeholder"], Bf = {
	key: 0,
	class: "product-picker__panel"
}, Vf = { class: "product-picker__head" }, Hf = { class: "product-picker__list" }, Uf = ["onMousedown"], Wf = { class: "muted" }, Gf = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "ProductPicker",
	props: { products: {} },
	emits: ["select"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = D(""), o = D([]), s = D(!1), c = null, l = L(() => a.value.trim() === "" ? w("rechnungswerk", "Alle Produkte ({gesamt})", { gesamt: r.products.length }) : w("rechnungswerk", "{treffer} Treffer", { treffer: o.value.length }));
		function u(e) {
			return [`${Ru(e.defaultPriceE4)} €`, e.defaultUnitLabel || w("rechnungswerk", mu[e.defaultUnitCode])].filter(Boolean).join(" · ");
		}
		function d(e) {
			let t = e.trim().toLowerCase();
			return t === "" ? r.products : r.products.filter((e) => `${e.name} ${e.description ?? ""}`.toLowerCase().includes(t));
		}
		function f(e) {
			a.value = e, o.value = d(e), s.value = o.value.length > 0;
		}
		function p() {
			c !== null && (clearTimeout(c), c = null), o.value = d(a.value), s.value = o.value.length > 0;
		}
		function m(e) {
			a.value = "", o.value = [], s.value = !1, i("select", e);
		}
		function h() {
			c = window.setTimeout(() => {
				s.value = !1, c = null;
			}, 150);
		}
		return (e, t) => (Z(), V("div", Rf, [R("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: H(w)("rechnungswerk", "Produkt wählen oder suchen\xA0…"),
			onInput: t[0] ||= (e) => f(e.target.value),
			onFocus: p,
			onClick: p,
			onBlur: h
		}, null, 40, zf), s.value && o.value.length > 0 ? (Z(), V("div", Bf, [R("div", Vf, G(l.value), 1), R("ul", Hf, [(Z(!0), V(E, null, X(o.value, (e) => (Z(), V("li", {
			key: e.id,
			class: "product-picker__item",
			onMousedown: q((t) => m(e), ["prevent"])
		}, [R("strong", null, G(e.name), 1), R("span", Wf, G(u(e)), 1)], 40, Uf))), 128))])])) : n("", !0)]));
	}
}), [["__scopeId", "data-v-6469714c"]]);
// src/types/editor.ts
function Kf(e = 1900) {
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
function qf(e, t) {
	return {
		productId: e.id,
		name: e.name,
		description: e.description ?? "",
		quantity: "1",
		unitCode: e.defaultUnitCode,
		unitLabel: e.defaultUnitLabel ?? "",
		priceInput: Ru(e.defaultPriceE4),
		taxRateBp: t ? 0 : e.defaultTaxRateBp
	};
}
function Jf(e) {
	return {
		productId: e.productId,
		name: e.name,
		description: e.description ?? "",
		quantity: Lu(e.quantity),
		unitCode: e.unitCode,
		unitLabel: e.unitLabel ?? "",
		priceInput: Ru(e.unitPriceE4),
		taxRateBp: e.taxRateBp
	};
}
// src/utils/invoiceCalc.ts
function Yf(e, t) {
	let n = Pu(e);
	if (n === null) return 0;
	let r = Math.round(Number(n) * 1e3);
	return Math.round(r * t / 1e5);
}
function Xf(e, t = !1, n = 0) {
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
var Zf = { class: "rw-table-wrap" }, Qf = { class: "rw-table rw-table--positions" }, $f = {
	key: 0,
	class: "rw-col-actions"
}, ep = { class: "num" }, tp = { class: "num" }, np = { class: "num" }, rp = { class: "rw-sum" }, ip = { key: 0 }, ap = { class: "rw-pos-main" }, op = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], sp = { class: "num" }, cp = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], lp = ["onUpdate:modelValue", "disabled"], up = ["value"], dp = { class: "num" }, fp = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], pp = { class: "num" }, mp = ["onUpdate:modelValue", "disabled"], hp = ["value"], gp = { class: "rw-sum" }, _p = {
	key: 0,
	class: "num"
}, vp = {
	key: 0,
	class: "rw-pos-desc"
}, yp = ["colspan"], bp = { class: "rw-sub-row" }, xp = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder",
	"title"
], Sp = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], Cp = { key: 0 }, wp = ["colspan"], Tp = {
	key: 1,
	class: "rw-toolbar"
}, Ep = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "InvoiceItemsTable",
	props: /*@__PURE__*/ At({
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
		let t = i(e, "items"), r = ju(), a = e, o = L(() => t.value.some((e) => e.taxRateBp === 0)), s = (e) => Yf(e.quantity, zu(e.priceInput));
		function c(e) {
			let t = Pu(e.quantity);
			t !== null && (e.quantity = Iu(t));
		}
		function l(e) {
			Fu(e.priceInput) !== null && (e.priceInput = Ru(zu(e.priceInput)));
		}
		j(() => a.smallBusiness, (e) => {
			if (e) for (let e of t.value) e.taxRateBp = 0;
		}, { immediate: !0 });
		let u = Wr();
		function d() {
			u.push({ name: "products" });
		}
		function f(e) {
			return e.name.trim() === "" && e.description.trim() === "";
		}
		function p() {
			let e = t.value.length - 1;
			return e >= 0 && f(t.value[e]) ? e : -1;
		}
		function m() {
			p() === -1 && t.value.push(Kf(a.smallBusiness ? 0 : a.defaultTaxRateBp ?? 1900));
		}
		function h(e) {
			let n = qf(e, a.smallBusiness ?? !1), r = p();
			r === -1 ? t.value.push(n) : t.value.splice(r, 1, n);
		}
		function g(e) {
			t.value.splice(e, 1);
		}
		return (i, a) => (Z(), V("div", null, [
			R("div", Zf, [R("table", Qf, [
				R("colgroup", null, [
					a[0] ||= R("col", null, null, -1),
					a[1] ||= R("col", { class: "rw-col-qty" }, null, -1),
					a[2] ||= R("col", { class: "rw-col-unit" }, null, -1),
					a[3] ||= R("col", { class: "rw-col-price" }, null, -1),
					a[4] ||= R("col", { class: "rw-col-tax" }, null, -1),
					a[5] ||= R("col", { class: "rw-col-sum" }, null, -1),
					e.readonly ? n("", !0) : (Z(), V("col", $f))
				]),
				R("thead", null, [R("tr", null, [
					R("th", null, G(H(w)("rechnungswerk", "Bezeichnung")), 1),
					R("th", ep, G(H(w)("rechnungswerk", "Menge")), 1),
					R("th", null, G(H(w)("rechnungswerk", "Einheit")), 1),
					R("th", tp, G(H(w)("rechnungswerk", "Einzelpreis (€)")), 1),
					R("th", np, G(H(w)("rechnungswerk", "USt")), 1),
					R("th", rp, G(H(w)("rechnungswerk", "Summe netto")), 1),
					e.readonly ? n("", !0) : (Z(), V("th", ip))
				])]),
				R("tbody", null, [(Z(!0), V(E, null, X(t.value, (t, i) => (Z(), V(E, { key: i }, [R("tr", ap, [
					R("td", null, [k(R("input", {
						"onUpdate:modelValue": (e) => t.name = e,
						class: "rw-input",
						type: "text",
						readonly: e.readonly,
						placeholder: H(w)("rechnungswerk", "Leistung")
					}, null, 8, op), [[I, t.name]])]),
					R("td", sp, [k(R("input", {
						"onUpdate:modelValue": (e) => t.quantity = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => c(t)
					}, null, 40, cp), [[I, t.quantity]])]),
					R("td", null, [k(R("select", {
						"onUpdate:modelValue": (e) => t.unitCode = e,
						class: "rw-input",
						disabled: e.readonly
					}, [(Z(!0), V(E, null, X(H(pu), (e) => (Z(), V("option", {
						key: e,
						value: e
					}, G(H(w)("rechnungswerk", H(mu)[e])), 9, up))), 128))], 8, lp), [[Ce, t.unitCode]])]),
					R("td", dp, [k(R("input", {
						"onUpdate:modelValue": (e) => t.priceInput = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => l(t)
					}, null, 40, fp), [[I, t.priceInput]])]),
					R("td", pp, [k(R("select", {
						"onUpdate:modelValue": (e) => t.taxRateBp = e,
						class: "rw-input",
						disabled: e.readonly || e.smallBusiness
					}, [(Z(!0), V(E, null, X(H(r).rateOptions(t.taxRateBp), (e) => (Z(), V("option", {
						key: e.rateBp,
						value: e.rateBp
					}, G(e.rateBp === 0 ? H(w)("rechnungswerk", "0 % (Nullsteuersatz)") : H(Hu)(e.rateBp)), 9, hp))), 128))], 8, mp), [[
						Ce,
						t.taxRateBp,
						void 0,
						{ number: !0 }
					]])]),
					R("td", gp, G(H(Vu)(s(t))), 1),
					e.readonly ? n("", !0) : (Z(), V("td", _p, [J(H(B), {
						variant: "tertiary",
						"aria-label": H(w)("rechnungswerk", "Position entfernen"),
						onClick: (e) => g(i)
					}, {
						icon: C(() => [J(Fd, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])]))
				]), !e.readonly || t.description || t.unitLabel ? (Z(), V("tr", vp, [R("td", { colspan: e.readonly ? 6 : 7 }, [R("div", bp, [!e.readonly || t.unitLabel ? k((Z(), V("input", {
					key: 0,
					"onUpdate:modelValue": (e) => t.unitLabel = e,
					class: "rw-input rw-input--sub rw-unit-label",
					type: "text",
					maxlength: "64",
					readonly: e.readonly,
					placeholder: H(w)("rechnungswerk", "eigene Einheit"),
					title: H(w)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF; in der E-Rechnung wird die Einheit generisch (Stück) abgebildet.")
				}, null, 8, xp)), [[I, t.unitLabel]]) : n("", !0), !e.readonly || t.description ? k((Z(), V("input", {
					key: 1,
					"onUpdate:modelValue": (e) => t.description = e,
					class: "rw-input rw-input--sub rw-desc",
					type: "text",
					readonly: e.readonly,
					placeholder: H(w)("rechnungswerk", "Beschreibung (optional)")
				}, null, 8, Sp)), [[I, t.description]]) : n("", !0)])], 8, yp)])) : n("", !0)], 64))), 128)), t.value.length === 0 ? (Z(), V("tr", Cp, [R("td", {
					colspan: e.readonly ? 6 : 7,
					class: "rw-muted empty-row"
				}, G(H(w)("rechnungswerk", "Noch keine Positionen.")), 9, wp)])) : n("", !0)])
			])]),
			!e.readonly && !e.smallBusiness && !e.specialTaxCase && o.value ? (Z(), N(H($), {
				key: 0,
				type: "info",
				text: H(w)("rechnungswerk", "0 % ist der Nullsteuersatz (z. B. Photovoltaik nach § 12 Abs. 3 UStG). Für steuerfreie Umsätze den Steuerfall „Steuerfrei im Inland“ wählen.")
			}, null, 8, ["text"])) : n("", !0),
			e.readonly ? n("", !0) : (Z(), V("div", Tp, [J(H(B), { onClick: m }, {
				icon: C(() => [J(Mc, { size: 20 })]),
				default: C(() => [K(" " + G(H(w)("rechnungswerk", "Position hinzufügen")), 1)]),
				_: 1
			}), e.products.length > 0 ? (Z(), N(Gf, {
				key: 0,
				products: e.products,
				onSelect: h
			}, null, 8, ["products"])) : (Z(), N(H(B), {
				key: 1,
				variant: "tertiary",
				onClick: d
			}, {
				icon: C(() => [J(lo, { size: 20 })]),
				default: C(() => [K(" " + G(H(w)("rechnungswerk", "Noch keine Produkte angelegt")), 1)]),
				_: 1
			}))]))
		]));
	}
}), [["__scopeId", "data-v-7006ffdd"]]), Dp = { class: "confirm-dialog" }, Op = { class: "confirm-dialog__message" }, kp = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
		let n = t;
		function r(e) {
			e || n("close");
		}
		return (t, n) => (Z(), N(H(Xe), {
			open: e.open,
			name: e.name,
			"onUpdate:open": r
		}, {
			actions: C(() => [J(H(B), {
				variant: "secondary",
				onClick: n[0] ||= (e) => t.$emit("close")
			}, {
				default: C(() => [K(G(e.cancelLabel || H(w)("rechnungswerk", "Abbrechen")), 1)]),
				_: 1
			}), J(H(B), {
				variant: e.destructive ? "error" : "primary",
				onClick: n[1] ||= (e) => t.$emit("confirm")
			}, {
				default: C(() => [K(G(e.confirmLabel || H(w)("rechnungswerk", "Bestätigen")), 1)]),
				_: 1
			}, 8, ["variant"])]),
			default: C(() => [R("div", Dp, [R("p", Op, G(e.message), 1), F(t.$slots, "default", {}, void 0, !0)])]),
			_: 3
		}, 8, ["open", "name"]));
	}
}), [["__scopeId", "data-v-aa305e87"]]), Ap = {
	invoice: "Rechnung",
	quote: "Angebot",
	cancellation: "Stornorechnung"
}, jp = {
	invoice: "Ihre Rechnung",
	quote: "Ihr Angebot",
	cancellation: "Ihre Stornorechnung"
};
function Mp(e, t) {
	let n = (t ?? "").trim();
	return n === "" ? jp[e] : `${Ap[e]} ${n}`;
}
function Np(e) {
	return e ? "anbei erhalten Sie unser Angebot als PDF." : "anbei erhalten Sie Ihre Rechnung als E-Rechnung (ZUGFeRD-PDF).";
}
// src/components/SendInvoiceDialog.vue?vue&type=script&setup=true&lang.ts
var Pp = { class: "send-modal" }, Fp = { class: "send-modal__hint" }, Ip = { class: "field" }, Lp = { class: "field" }, Rp = { class: "field" }, zp = { class: "actions" }, Bp = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
		let r = e, i = L(() => r.kind === "quote"), a = L(() => i.value ? w("rechnungswerk", "Angebot an Kunde senden") : w("rechnungswerk", "Rechnung an Kunde senden")), o = L(() => i.value ? w("rechnungswerk", "Das Angebot wird als PDF angehängt.") : w("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt.")), s = t, c = D(null), l = ee({
			to: "",
			subject: "",
			body: ""
		}), u = L(() => /\S+@\S+\.\S+/.test(l.to.trim()) && l.subject.trim() !== "");
		j(() => r.open, (e) => {
			if (!e) return;
			let t = r.invoice;
			l.to = t?.recipientEmail ?? "", l.subject = Mp(t?.invoiceType ?? (i.value ? "quote" : "invoice"), t?.number), l.body = r.defaultBody, Je(() => c.value?.focus());
		}, { immediate: !0 });
		function d() {
			u.value && s("send", {
				to: l.to.trim(),
				subject: l.subject.trim(),
				body: l.body
			});
		}
		return (t, r) => e.open ? (Z(), N(H(Mt), {
			key: 0,
			name: a.value,
			onKeydown: r[4] ||= O((e) => H(Gs)(e, () => t.$emit("close")), ["esc"]),
			onClose: r[5] ||= (e) => t.$emit("close")
		}, {
			default: C(() => [R("div", Pp, [
				R("h2", null, G(a.value), 1),
				R("p", Fp, G(o.value), 1),
				R("label", Ip, [R("span", null, G(H(w)("rechnungswerk", "Empfänger-E-Mail")) + " *", 1), k(R("input", {
					ref_key: "toInput",
					ref: c,
					"onUpdate:modelValue": r[0] ||= (e) => l.to = e,
					class: "input",
					type: "email"
				}, null, 512), [[I, l.to]])]),
				R("label", Lp, [R("span", null, G(H(w)("rechnungswerk", "Betreff")) + " *", 1), k(R("input", {
					"onUpdate:modelValue": r[1] ||= (e) => l.subject = e,
					class: "input",
					type: "text"
				}, null, 512), [[I, l.subject]])]),
				R("label", Rp, [R("span", null, G(H(w)("rechnungswerk", "Nachricht")), 1), k(R("textarea", {
					"onUpdate:modelValue": r[2] ||= (e) => l.body = e,
					class: "input",
					rows: "6"
				}, null, 512), [[I, l.body]])]),
				R("div", zp, [J(H(B), { onClick: r[3] ||= (e) => t.$emit("close") }, {
					default: C(() => [K(G(H(w)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), J(H(B), {
					variant: "primary",
					disabled: e.saving || !u.value,
					onClick: d
				}, {
					icon: C(() => [J(Vd, { size: 20 })]),
					default: C(() => [K(" " + G(H(w)("rechnungswerk", "Senden")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : n("", !0);
	}
}), [["__scopeId", "data-v-564aca4d"]]), Vp = /* @__PURE__ */ new Set([
	"",
	"send_failed",
	"unknown"
]);
function Hp(e, t = Date.now()) {
	return e.status !== "committed" || e.invoiceType === "quote" || !e.hasUploadMail ? !1 : e.datevStatus === "sending" ? Up(e.datevStatusAt ?? null, t) : Vp.has(e.datevStatus ?? "");
}
function Up(e, t) {
	let n = e ? Date.parse(e) : NaN;
	return Number.isNaN(n) || t - n > 12e5;
}
// src/api/audit.ts
var Wp = (e) => Ls(`/audit/documents/${e}`), Gp = (e, t, n) => Ls(`/audit?number=${encodeURIComponent(e)}&limit=${t}&offset=${n}`);
// src/utils/auditLabels.ts
function Kp(e) {
	switch (e) {
		case "create": return w("rechnungswerk", "Angelegt");
		case "update": return w("rechnungswerk", "Geändert");
		case "delete": return w("rechnungswerk", "Gelöscht");
		case "commit": return w("rechnungswerk", "Festgeschrieben");
		case "send": return w("rechnungswerk", "Versendet");
		case "pay": return w("rechnungswerk", "Als bezahlt markiert");
		case "unpay": return w("rechnungswerk", "Als unbezahlt markiert");
		case "cancel": return w("rechnungswerk", "Storniert");
		case "cancel_document": return w("rechnungswerk", "Als Storno angelegt");
		case "duplicate": return w("rechnungswerk", "Als Kopie angelegt");
		case "revise": return w("rechnungswerk", "Als Überarbeitung angelegt");
		case "accept": return w("rechnungswerk", "Als angenommen markiert");
		case "reject": return w("rechnungswerk", "Als abgelehnt markiert");
		case "convert": return w("rechnungswerk", "In Rechnung übernommen");
		case "convert_document": return w("rechnungswerk", "Aus Angebot angelegt");
		case "supersede": return w("rechnungswerk", "Durch Überarbeitung ersetzt");
		case "datev_send": return w("rechnungswerk", "An DATEV gesendet");
		case "datev_send_failed": return w("rechnungswerk", "DATEV-Versand fehlgeschlagen");
		case "datev_confirm": return w("rechnungswerk", "Von DATEV bestätigt");
		case "datev_unknown": return w("rechnungswerk", "DATEV-Antwort prüfen");
		default: return e;
	}
}
function qp(e) {
	let t = e.userDisplayName ?? w("rechnungswerk", "System");
	if (e.apiKeyId === null) return t;
	let n = e.apiKeyName ?? `#${e.apiKeyId}`;
	return w("rechnungswerk", "{person} über API-Schlüssel „{key}“", {
		person: t,
		key: n
	}, void 0, { escape: !1 });
}
function Jp(e) {
	return e.documentNumber ? e.documentNumber : e.documentType === "quote" ? w("rechnungswerk", "Angebotsentwurf {id}", { id: e.documentId }) : w("rechnungswerk", "Rechnungsentwurf {id}", { id: e.documentId });
}
function Yp(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(M(), {
		dateStyle: "short",
		timeStyle: "short"
	});
}
// src/components/AuditTrail.vue?vue&type=script&setup=true&lang.ts
var Xp = { class: "rw-audit-trail" }, Zp = {
	key: 1,
	class: "rw-hint"
}, Qp = {
	key: 2,
	class: "rw-audit-trail__list"
}, $p = { class: "rw-audit-trail__time" }, em = { class: "rw-audit-trail__action" }, tm = { class: "rw-muted" }, nm = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "AuditTrail",
	props: {
		documentId: {},
		refreshKey: {}
	},
	setup(e) {
		let t = e, n = D([]), r = D(!1), i = D(""), a = 0;
		async function o() {
			let e = ++a;
			i.value = "";
			try {
				let r = await Wp(t.documentId);
				e === a && (n.value = r);
			} catch {
				e === a && (i.value = w("rechnungswerk", "Der Verlauf konnte nicht geladen werden."));
			} finally {
				e === a && (r.value = !0);
			}
		}
		return j(() => [t.documentId, t.refreshKey], o, { immediate: !0 }), (e, t) => (Z(), V("div", Xp, [i.value ? (Z(), N(H($), {
			key: 0,
			type: "error",
			text: i.value
		}, null, 8, ["text"])) : r.value && n.value.length === 0 ? (Z(), V("p", Zp, G(H(w)("rechnungswerk", "Noch keine Einträge. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1)) : (Z(), V("ul", Qp, [(Z(!0), V(E, null, X(n.value, (e) => (Z(), V("li", {
			key: e.id,
			class: "rw-audit-trail__item"
		}, [
			R("span", $p, G(H(Yp)(e.createdAt)), 1),
			R("span", em, G(H(Kp)(e.action)), 1),
			R("span", tm, G(H(qp)(e)), 1)
		]))), 128))]))]));
	}
}), [["__scopeId", "data-v-080f49f3"]]), rm = () => Ls("/quotes"), im = (e) => Ls(`/quotes/${e}`), am = (e) => Rs("/quotes", { data: e }), om = (e, t) => zs(`/quotes/${e}`, { data: t }), sm = (e) => Vs(`/quotes/${e}`), cm = (e) => Rs(`/quotes/${e}/commit`, {}), lm = (e) => Rs(`/quotes/${e}/accept`, {}), um = (e) => Rs(`/quotes/${e}/reject`, {}), dm = (e) => Rs(`/quotes/${e}/convert`, {}), fm = (e) => Rs(`/quotes/${e}/revise`, {}), pm = (e) => Fs(`/quotes/${e}/pdf`), mm = (e) => Fs(`/quotes/${e}/preview`) + "?t=" + Date.now(), hm = (e) => {
	let t = document.createElement("a");
	t.href = pm(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, gm = (e, t) => Rs(`/quotes/${e}/send`, t), _m = Sn("quote", () => {
	let e = D([]), t = D(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await rm();
		} finally {
			t.value = !1;
		}
	}
	let r = (e) => im(e);
	async function i(e) {
		let t = await am(e);
		return await n(), t;
	}
	async function a(e, t) {
		let r = await om(e, t);
		return await n(), r;
	}
	async function o(t) {
		await sm(t), e.value = e.value.filter((e) => e.id !== t);
	}
	async function s(e) {
		let t = await cm(e);
		return await n(), t;
	}
	async function c(e) {
		let t = await lm(e);
		return await n(), t;
	}
	async function l(e) {
		let t = await um(e);
		return await n(), t;
	}
	async function u(e) {
		let t = await dm(e);
		return await n(), t;
	}
	async function d(e) {
		let t = await fm(e);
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
}), vm = () => Ls("/products"), ym = (e) => Rs("/products", { data: e }), bm = (e, t) => zs(`/products/${e}`, { data: t }), xm = (e) => Vs(`/products/${e}`), Sm = Sn("product", () => {
	let e = D([]), t = D(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await vm();
		} finally {
			t.value = !1;
		}
	}
	async function r(t) {
		let n = await ym(t);
		return e.value.push(n), e.value.sort((e, t) => e.name.localeCompare(t.name)), n;
	}
	async function i(t, n) {
		let r = await bm(t, n), i = e.value.findIndex((e) => e.id === t);
		return i >= 0 && (e.value[i] = r), e.value.sort((e, t) => e.name.localeCompare(t.name)), r;
	}
	async function a(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await xm(t);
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
}), Cm = () => Ls("/text-snippets"), wm = (e) => Rs("/text-snippets", { data: e }), Tm = (e, t) => zs(`/text-snippets/${e}`, { data: t }), Em = (e) => Vs(`/text-snippets/${e}`);
// src/stores/textSnippetStore.ts
function Dm(e) {
	e.sort((e, t) => e.docType.localeCompare(t.docType) || e.slot.localeCompare(t.slot) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
}
var Om = Sn("textSnippet", () => {
	let e = D([]), t = D(!1), n = D(!1);
	async function r() {
		t.value = !0;
		try {
			e.value = await Cm(), n.value = !0;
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
		let n = await wm(t);
		return e.value.push(n), a(n), Dm(e.value), n;
	}
	async function s(t, n) {
		let r = await Tm(t, n), i = e.value.findIndex((e) => e.id === t);
		return i >= 0 && (e.value[i] = r), a(r), Dm(e.value), r;
	}
	async function c(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await Em(t);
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
}), km = () => Ls("/me/contact"), Am = (e) => Bs("/me/contact", { data: e }), jm = { class: "rw-view rw-view--narrow" }, Mm = { class: "rw-editor-head" }, Nm = {
	key: 0,
	class: "rw-status-group"
}, Pm = { class: "rw-status-tag" }, Fm = {
	key: 0,
	class: "rw-pill"
}, Im = {
	key: 1,
	class: "rw-pill"
}, Lm = ["title"], Rm = { class: "rw-section" }, zm = { class: "rw-form-row" }, Bm = { class: "rw-field invoice-no" }, Vm = ["value"], Hm = { class: "rw-field" }, Um = ["readonly"], Wm = { class: "rw-field" }, Gm = ["readonly"], Km = { class: "rw-hint" }, qm = ["open"], Jm = { class: "rw-form-row" }, Ym = { class: "rw-field" }, Xm = ["readonly"], Zm = { class: "rw-field" }, Qm = ["readonly"], $m = {
	key: 0,
	class: "rw-field"
}, eh = ["readonly", "placeholder"], th = {
	key: 1,
	class: "rw-field",
	"aria-hidden": "true"
}, nh = { class: "rw-form-row" }, rh = { class: "rw-field" }, ih = ["readonly"], ah = { class: "rw-field" }, oh = ["readonly"], sh = { class: "rw-section" }, ch = {
	key: 0,
	class: "rw-form-row"
}, lh = { class: "rw-field" }, uh = { class: "rw-hint" }, dh = { class: "rw-form-row" }, fh = { class: "rw-field" }, ph = ["value"], mh = { class: "rw-field" }, hh = ["readonly"], gh = { class: "rw-form-row" }, _h = { class: "rw-field" }, vh = ["readonly"], yh = { class: "rw-hint" }, bh = { class: "rw-form-row" }, xh = { class: "rw-field" }, Sh = ["readonly"], Ch = { class: "rw-field rw-field--narrow" }, wh = ["readonly"], Th = { class: "rw-field" }, Eh = ["readonly"], Dh = { class: "rw-field rw-field--country" }, Oh = { class: "rw-form-row" }, kh = { class: "rw-field" }, Ah = ["readonly"], jh = { class: "rw-field" }, Mh = ["readonly"], Nh = { class: "rw-field" }, Ph = ["readonly"], Fh = { class: "rw-form-row" }, Ih = { class: "rw-field" }, Lh = ["readonly"], Rh = { class: "rw-field" }, zh = ["readonly"], Bh = { class: "rw-section" }, Vh = { class: "rw-form-row" }, Hh = { class: "rw-field" }, Uh = ["readonly"], Wh = { class: "rw-field" }, Gh = ["readonly"], Kh = { class: "rw-field" }, qh = ["readonly"], Jh = { class: "rw-hint" }, Yh = { class: "rw-section" }, Xh = { class: "rw-section-head" }, Zh = { class: "rw-field" }, Qh = ["readonly", "placeholder"], $h = { class: "rw-section" }, eg = { class: "rw-section" }, tg = { class: "rw-form-row" }, ng = { class: "rw-field" }, rg = ["disabled"], ig = { value: "" }, ag = { value: "reverse_charge" }, og = { value: "intra_community" }, sg = { value: "export" }, cg = { value: "exempt_domestic" }, lg = {
	key: 0,
	class: "rw-form-row"
}, ug = { class: "rw-field" }, dg = ["disabled"], fg = { class: "rw-form-row" }, pg = { class: "rw-field" }, mg = ["readonly", "placeholder"], hg = { class: "rw-totals" }, gg = { class: "rw-kpi-card" }, _g = { class: "rw-kpi-row" }, vg = {
	key: 0,
	class: "rw-kpi-row"
}, yg = {
	key: 1,
	class: "rw-kpi-row rw-kpi-row--muted"
}, bg = { class: "rw-kpi-row rw-kpi-row--grand" }, xg = {
	key: 4,
	class: "rw-section"
}, Sg = { class: "rw-form-row" }, Cg = { class: "rw-field payterm-days" }, wg = ["readonly"], Tg = { class: "rw-field" }, Eg = ["value"], Dg = { class: "rw-field" }, Og = ["readonly", "placeholder"], kg = {
	key: 5,
	class: "rw-section"
}, Ag = { class: "rw-form-row" }, jg = { class: "rw-field payterm-days" }, Mg = ["readonly"], Ng = { class: "rw-field rw-checkbox-field" }, Pg = { class: "rw-checkbox-row" }, Fg = ["disabled"], Ig = { class: "rw-hint" }, Lg = { class: "rw-section" }, Rg = { class: "rw-section-head" }, zg = { class: "rw-field" }, Bg = ["readonly", "placeholder"], Vg = {
	key: 6,
	class: "rw-section"
}, Hg = [
	"onUpdate:modelValue",
	"readonly",
	"aria-label"
], Ug = { class: "rw-hint" }, Wg = {
	key: 7,
	class: "rw-section"
}, Gg = { class: "rw-action-bar" }, Kg = ["src", "title"], qg = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "InvoiceEditorView",
	props: { id: {} },
	setup(e) {
		let t = e, r = Gr(), i = Wr(), a = fu(), o = _m(), s = Sm(), c = ju(), l = Om(), u = L(() => typeof r.name == "string" && r.name.startsWith("quote")), d = L(() => u.value ? o : a), p = L(() => u.value ? "quote" : "invoice"), m = L(() => l.forSlot(p.value, "opening")), h = L(() => l.forSlot(p.value, "closing"));
		function g(e) {
			M.greeting = e.content ?? "";
		}
		function v(e) {
			M.extraText = e.content ?? "";
		}
		let y = L(() => u.value ? "quotes" : "invoices"), b = L(() => u.value ? "quote-detail" : "invoice-detail"), x = D(null), S = D(0);
		j(x, () => {
			S.value++;
		});
		let ne = D([Kf()]), re = D([]), T = D(""), ie = D(""), O = D(!1), ae = D(!1), oe = D(!1), se = D(!1), ce = D(!1), le = D(""), A = D(null), ue = D(!1), de = null, fe = () => ({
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
			roundingAdjustmentCents: "",
			validUntil: "",
			offerFreeform: !1
		}), M = ee(fe()), pe = [
			"reverse_charge",
			"intra_community",
			"export",
			"exempt_domestic"
		], me = L(() => (c.settings?.smallBusiness ?? !1) || pe.includes(M.specialTaxCase));
		j(() => M.specialTaxCase, (e) => {
			if (e === "exempt_domestic" && M.taxExemptionReason.trim() === "") {
				let e = (c.settings?.exemptDomesticReasonDefault ?? "").trim();
				e !== "" && (M.taxExemptionReason = e);
			}
		});
		let he = L(() => {
			let e = Number.parseInt(String(M.paymentTermDays), 10);
			if (Number.isNaN(e)) return "";
			let t = (e) => /* @__PURE__ */ new Date(`${e}T12:00:00`);
			if (x.value?.dueDate) return t(x.value.dueDate).toLocaleDateString();
			let n = x.value?.issueDate ? t(x.value.issueDate) : /* @__PURE__ */ new Date();
			return n.setDate(n.getDate() + e), n.toLocaleDateString();
		}), P = L(() => x.value !== null && x.value.status !== "draft"), ge = {
			draft: Xc,
			committed: Qo,
			cancelled: nl
		}, F = {
			pending: ml,
			confirmed: cl,
			unknown: bl,
			failed: nl,
			send_failed: El,
			sending: bl
		}, _e = (e) => ge[e] ?? Xc, ve = (e) => F[e] ?? bl, be = L(() => x.value ? u.value && x.value.quoteStatus ? w("rechnungswerk", xu[x.value.quoteStatus] ?? x.value.status) : w("rechnungswerk", yu[x.value.status]) : ""), xe = L(() => x.value ? w("rechnungswerk", bu[x.value.invoiceType]) : ""), Se = L(() => {
			let e = {
				pending: w("rechnungswerk", "DATEV: gesendet"),
				confirmed: w("rechnungswerk", "DATEV: bestätigt"),
				failed: w("rechnungswerk", "DATEV: abgelehnt"),
				unknown: w("rechnungswerk", "DATEV: Antwort prüfen"),
				send_failed: w("rechnungswerk", "DATEV: nicht gesendet"),
				sending: w("rechnungswerk", "DATEV: Versand unklar")
			}, t = x.value?.datevStatus;
			return t ? e[t] ?? "" : "";
		}), we = D(Date.now()), Te = window.setInterval(() => {
			we.value = Date.now();
		}, 3e4), Ee = L(() => x.value ? Hp({
			status: x.value.status,
			invoiceType: x.value.invoiceType,
			datevStatus: x.value.datevStatus,
			datevStatusAt: x.value.datevStatusAt,
			hasUploadMail: !!(c.settings?.datevUploadMail ?? "").trim()
		}, we.value) : !1), De = L(() => x.value ? x.value.relatedNumber ? w("rechnungswerk", "{type} zu Rechnung {number}", {
			type: xe.value,
			number: x.value.relatedNumber
		}) : xe.value : ""), Oe = L(() => {
			let e = c.settings;
			return !u.value && !!e && !e.vatId?.trim() && !e.registerNumber?.trim();
		}), ke = L(() => {
			if (u.value) return w("rechnungswerk", "Das Angebot erhält seine endgültige Nummer und ist danach unveränderbar.");
			let e = w("rechnungswerk", "Die Rechnung erhält ihre endgültige Nummer und kann danach nur noch storniert werden."), t = c.settings;
			return t?.datevAutoSend && t.datevUploadMail ? e + " " + w("rechnungswerk", "Sie wird automatisch an DATEV übergeben.") : e;
		}), Ae = L(() => {
			let e = (x.value?.greeting ?? l.defaultContent(p.value, "opening")).trim(), t = (x.value?.extraText ?? l.defaultContent(p.value, "closing")).trim(), n = Np(u.value);
			return [e === "" ? n : e, t].filter((e) => e !== "").join("\n\n");
		}), je = L(() => x.value ? x.value.number ?? w("rechnungswerk", "Entwurf") : u.value ? w("rechnungswerk", "Neues Angebot") : w("rechnungswerk", "Neue Rechnung")), Me = L(() => {
			if (M.roundingAdjustmentCents === "") return 0;
			let e = Number(M.roundingAdjustmentCents), t = Math.round(e * 100);
			return Number.isSafeInteger(t) ? t : 0;
		}), Ne = L(() => Math.abs(Me.value) > 99), Pe = L(() => Xf(ne.value.map((e) => ({
			taxRateBp: e.taxRateBp,
			lineTotalCents: Yf(e.quantity, zu(e.priceInput))
		})), me.value, Me.value)), Fe = L(() => Pe.value.taxBreakdown.reduce((e, t) => e + t.taxCents, 0)), Le = 0;
		Ie(async () => {
			let e = ++Le;
			try {
				if (await Promise.all([
					s.fetchAll(),
					c.fetch(),
					l.ensureLoaded()
				]), e !== Le) return;
				t.id ? await Be(Number(t.id), e) : await ze(e);
			} catch (e) {
				bt(e, w("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}), j(() => [r.name, t.id], async ([, e]) => {
			let t = ++Le;
			try {
				if (!e) Re(), await ze(t);
				else {
					let n = x.value !== null && x.value.invoiceType === "quote" !== u.value;
					(x.value?.id !== Number(e) || n) && (Re(), await Be(Number(e), t));
				}
			} catch (e) {
				bt(e, w("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function Re() {
			x.value = null, ne.value = [Kf()], re.value = [], T.value = "", ie.value = "", se.value = !1, ce.value = !1, le.value = "", A.value = null, ue.value = !1, Object.assign(M, fe()), de = null;
		}
		async function ze(e = Le) {
			let t = c.settings;
			M.greeting = l.defaultContent(p.value, "opening"), M.extraText = l.defaultContent(p.value, "closing"), M.paymentTermDays = u.value ? "" : t?.defaultPaymentTermDays ?? "";
			let n = {
				person: "",
				phone: "",
				email: ""
			};
			try {
				n = await km();
			} catch {}
			e === Le && (M.sellerContactPerson = n.person || (t?.contactPerson ?? ""), M.sellerContactPhone = n.phone || (t?.contactPhone ?? ""), M.sellerContactEmail = n.email || (t?.contactEmail ?? ""), Ke());
		}
		async function Be(e, t = Le) {
			let n = await d.value.get(e);
			t === Le && (x.value = n, M.customerId = n.customerId ?? null, M.recipientName = n.recipientName ?? "", M.recipientEmail = n.recipientEmail ?? "", M.recipientAddressAddition = n.recipientAddressAddition ?? "", M.recipientAddress = n.recipientAddress ?? "", M.recipientPostalCode = n.recipientPostalCode ?? "", M.recipientCity = n.recipientCity ?? "", M.recipientCountry = n.recipientCountry ?? "DE", M.recipientVatId = n.recipientVatId ?? "", M.supplierNumber = n.supplierNumber ?? "", M.recipientCustomerNumber = n.recipientCustomerNumber ?? "", M.recipientContactId = n.recipientContactId ?? "", M.recipientContactPerson = n.recipientContactPerson ?? "", M.recipientPhone = n.recipientPhone ?? "", M.sellerContactPerson = n.sellerContactPerson ?? "", M.sellerContactPhone = n.sellerContactPhone ?? "", M.sellerContactEmail = n.sellerContactEmail ?? "", M.performancePeriodStart = n.performancePeriodStart ?? n.performanceDate ?? "", M.performancePeriodEnd = n.performancePeriodEnd ?? "", M.referenceNumber = n.referenceNumber ?? "", M.orderNumber = n.orderNumber ?? "", M.buyerReference = n.buyerReference ?? "", M.contractNumber = n.contractNumber ?? "", M.projectReference = n.projectReference ?? "", ue.value = [
				M.referenceNumber,
				M.orderNumber,
				u.value ? "" : M.buyerReference,
				M.contractNumber,
				M.projectReference
			].some((e) => e.trim() !== ""), re.value = [...n.notes ?? []], M.specialTaxCase = n.specialTaxCase ?? "", M.taxExemptionReason = n.taxExemptionReason ?? "", M.greeting = n.greeting ?? "", M.extraText = n.extraText ?? "", M.paymentTermDays = n.paymentTermDays ?? "", M.roundingAdjustmentCents = n.roundingAdjustmentCents ? (n.roundingAdjustmentCents / 100).toFixed(2) : "", M.discountTerms = n.discountTerms ?? "", M.validUntil = n.validUntil ?? "", M.offerFreeform = n.offerFreeform ?? !1, ne.value = n.items.length > 0 ? n.items.map(Jf) : [Kf()], Ke());
		}
		function Ve() {
			re.value.push("");
		}
		function He(e) {
			re.value.splice(e, 1);
		}
		function Ue(e) {
			M.customerId = e.id, M.recipientName = e.name, M.recipientContactId = "", M.recipientEmail = e.email ?? "", M.recipientAddressAddition = e.addressAddition ?? "", M.recipientAddress = e.address ?? "", M.recipientPostalCode = e.postalCode ?? "", M.recipientCity = e.city ?? "", M.recipientCountry = e.country ?? "DE", M.recipientVatId = e.vatId ?? "", M.supplierNumber = e.supplierNumber ?? "", M.recipientCustomerNumber = e.customerNumber ?? "", M.recipientContactPerson = e.contactPerson ?? "", M.recipientPhone = e.phone ?? "", e.defaultPaymentTermDays != null && (M.paymentTermDays = e.defaultPaymentTermDays);
		}
		function We(e) {
			M.customerId = null, M.recipientName = e.name, M.recipientEmail = e.email, e.phone && (M.recipientPhone = e.phone), M.recipientAddressAddition = "", M.supplierNumber = "", M.recipientCustomerNumber = "", M.recipientAddress = e.address, M.recipientPostalCode = e.postalCode, M.recipientCity = e.city, e.country && (M.recipientCountry = e.country);
		}
		function Ge() {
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
				roundingAdjustmentCents: Me.value,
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
			return u.value ? (r.validUntil = M.validUntil === "" ? null : M.validUntil, r.offerFreeform = M.offerFreeform, r.paymentTermDays = null, r.discountTerms = null) : (delete r.validUntil, delete r.offerFreeform), r;
		}
		let z = null;
		function Ke(e = JSON.stringify(Ge())) {
			de = e;
		}
		function qe() {
			return !P.value && de !== null && JSON.stringify(Ge()) !== de;
		}
		function Je(e) {
			return !qe() || (z = e.fullPath, A.value = "leave", !1);
		}
		function Ye(e) {
			A.value = null;
			let t = z;
			z = null, e && t !== null && (de = null, i.push(t));
		}
		Nr(Je), Pr(Je);
		function Ze(e) {
			qe() && e.preventDefault();
		}
		Ie(() => window.addEventListener("beforeunload", Ze)), Nt(() => {
			window.removeEventListener("beforeunload", Ze), window.clearInterval(Te);
		});
		async function U() {
			T.value = "", O.value = !0;
			try {
				let e = Ge(), t = !x.value, n = x.value ? await d.value.update(x.value.id, e) : await d.value.create(e);
				return x.value = n, Ke(JSON.stringify(e)), t && i.replace({
					name: b.value,
					params: { id: String(n.id) }
				}), n;
			} catch (e) {
				return bt(e, w("rechnungswerk", "Speichern fehlgeschlagen")), null;
			} finally {
				O.value = !1;
			}
		}
		async function $e() {
			let e = await U();
			e && (le.value = u.value ? mm(e.id) : cu(e.id), ce.value = !0);
		}
		function et(e) {
			e || (ce.value = !1, le.value = "");
		}
		function W() {
			A.value = "finalize";
		}
		function tt() {
			A.value = "delete";
		}
		function nt() {
			A.value = "cancel";
		}
		function rt() {
			A.value = "convert";
		}
		function it() {
			A.value = "revise";
		}
		let at = L(() => u.value && x.value?.status === "committed" && !["converted", "superseded"].includes(x.value?.quoteStatus ?? "")), ot = L(() => u.value && x.value?.status === "committed" && [
			"open",
			"expired",
			"accepted"
		].includes(x.value?.quoteStatus ?? "")), st = L(() => u.value && x.value?.status === "committed" && ["open", "expired"].includes(x.value?.quoteStatus ?? ""));
		function ct() {
			x.value && (u.value ? hm(x.value.id) : lu(x.value.id));
		}
		async function ut() {
			A.value = null;
			let e = await U();
			if (e) {
				O.value = !0;
				try {
					let t = await d.value.commit(e.id);
					if (x.value = t, ie.value = "", u.value) ie.value = w("rechnungswerk", "Angebot festgeschrieben.");
					else {
						let e = t.datevMailSent;
						e === !0 ? ie.value = w("rechnungswerk", "Festgeschrieben. E-Rechnung wurde automatisch an DATEV gesendet.") : e === null && (T.value = w("rechnungswerk", "Rechnung festgeschrieben, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich die Rechnung nachsenden."));
					}
				} catch (e) {
					bt(e, w("rechnungswerk", "Festschreiben fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function dt() {
			if (x.value) {
				O.value = !0, T.value = "";
				try {
					x.value = await o.accept(x.value.id), ie.value = w("rechnungswerk", "Angebot als angenommen markiert.");
				} catch (e) {
					bt(e, w("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function ft() {
			if (x.value) {
				O.value = !0, T.value = "";
				try {
					x.value = await o.reject(x.value.id), ie.value = w("rechnungswerk", "Angebot als abgelehnt markiert.");
				} catch (e) {
					bt(e, w("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function pt() {
			if (A.value = null, x.value) {
				O.value = !0, T.value = "";
				try {
					let e = await o.convert(x.value.id);
					i.push({
						name: "invoice-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					bt(e, w("rechnungswerk", "Übernahme fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function mt() {
			if (A.value = null, x.value) {
				O.value = !0, T.value = "";
				try {
					let e = await o.revise(x.value.id);
					i.push({
						name: "quote-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					bt(e, w("rechnungswerk", "Revidieren fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function ht(e) {
			if (x.value) {
				ae.value = !0, T.value = "";
				try {
					u.value ? (await gm(x.value.id, e), S.value++, se.value = !1, ie.value = w("rechnungswerk", "Angebot an {to} gesendet.", { to: e.to })) : (await uu(x.value.id, e), S.value++, se.value = !1, ie.value = w("rechnungswerk", "Rechnung an {to} gesendet.", { to: e.to }));
				} catch (e) {
					bt(e, w("rechnungswerk", "Versand fehlgeschlagen"));
				} finally {
					ae.value = !1;
				}
			}
		}
		async function gt() {
			if (A.value = null, !x.value) yt();
			else {
				O.value = !0;
				try {
					await d.value.remove(x.value.id), de = null, yt();
				} catch (e) {
					bt(e, w("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function _t() {
			if (A.value = null, x.value) {
				O.value = !0;
				try {
					let e = await a.cancel(x.value.id), t = e.datevMailSent;
					await Be(e.id), ie.value = "", t === !0 ? ie.value = w("rechnungswerk", "Storniert. Der Stornobeleg wurde automatisch an DATEV gesendet.") : t === null && (T.value = w("rechnungswerk", "Storno erstellt, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich der Stornobeleg nachsenden."));
				} catch (e) {
					bt(e, w("rechnungswerk", "Stornieren fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function vt() {
			if (x.value) {
				oe.value = !0, T.value = "", ie.value = "";
				try {
					let e = await du(x.value.id);
					await Be(x.value.id), e.sent ? ie.value = w("rechnungswerk", "Rechnung wurde an DATEV gesendet.") : T.value = w("rechnungswerk", "Der DATEV-Versand ist fehlgeschlagen.");
				} catch (e) {
					bt(e, w("rechnungswerk", "DATEV-Versand fehlgeschlagen"));
				} finally {
					oe.value = !1;
				}
			}
		}
		function yt() {
			i.push({ name: y.value });
		}
		function bt(e, t) {
			T.value = e.message ?? t, console.error("[rechnungswerk] editor:", e);
		}
		return (e, t) => {
			let r = It("tooltip");
			return Z(), V("div", jm, [
				R("div", Mm, [J(H(lt), null, {
					default: C(() => [J(H(Qe), {
						name: u.value ? H(w)("rechnungswerk", "Angebote") : H(w)("rechnungswerk", "Rechnungen"),
						to: { name: y.value }
					}, null, 8, ["name", "to"]), J(H(Qe), { name: je.value }, null, 8, ["name"])]),
					_: 1
				}), x.value ? (Z(), V("span", Nm, [
					R("span", Pm, [(Z(), N(ye(_e(x.value.status)), {
						size: 18,
						class: Y(["rw-sicon", `rw-sicon--${x.value.status}`])
					}, null, 8, ["class"])), K(" " + G(be.value), 1)]),
					!u.value && x.value.invoiceType !== "invoice" ? k((Z(), V("span", Fm, [K(G(xe.value), 1)])), [[r, De.value]]) : n("", !0),
					u.value && x.value.relatedQuoteNumber ? (Z(), V("span", Im, G(H(w)("rechnungswerk", "Revision von {number}", { number: x.value.relatedQuoteNumber })), 1)) : n("", !0),
					x.value.datevStatus && Se.value ? (Z(), V("span", {
						key: 2,
						class: "rw-status-tag",
						title: H(w)("rechnungswerk", "DATEV-Übergabe")
					}, [(Z(), N(ye(ve(x.value.datevStatus)), {
						size: 18,
						class: Y(["rw-sicon", `rw-sicon--datev-${x.value.datevStatus}`])
					}, null, 8, ["class"])), K(" " + G(Se.value), 1)], 8, Lm)) : n("", !0)
				])) : n("", !0)]),
				T.value ? (Z(), N(H($), {
					key: 0,
					type: "error",
					text: T.value
				}, null, 8, ["text"])) : n("", !0),
				ie.value ? (Z(), N(H($), {
					key: 1,
					type: "success",
					text: ie.value
				}, null, 8, ["text"])) : n("", !0),
				P.value ? (Z(), N(H($), {
					key: 2,
					type: "info",
					text: u.value ? H(w)("rechnungswerk", "Dieses Angebot ist festgeschrieben und kann nicht mehr geändert werden.") : H(w)("rechnungswerk", "Diese Rechnung ist festgeschrieben und kann nicht mehr geändert werden.")
				}, null, 8, ["text"])) : n("", !0),
				!u.value && x.value?.documentBackfilled ? (Z(), N(H($), {
					key: 3,
					type: "info",
					text: H(w)("rechnungswerk", "Dieser Beleg wurde nicht beim Festschreiben abgelegt, sondern später aus dem Datensatz erzeugt. Beträge, Positionen und Steuerausweis stimmen; Firmendaten und Layout entsprechen dem heutigen Stand, nicht dem von damals.")
				}, null, 8, ["text"])) : n("", !0),
				R("section", Rm, [
					R("h3", null, G(u.value ? H(w)("rechnungswerk", "Angebotsdaten") : H(w)("rechnungswerk", "Rechnungsdaten")), 1),
					R("div", zm, [
						R("label", Bm, [R("span", null, G(u.value ? H(w)("rechnungswerk", "Angebotsnummer") : H(w)("rechnungswerk", "Rechnungsnummer")), 1), R("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: x.value?.number ?? H(w)("rechnungswerk", "(wird vergeben)")
						}, null, 8, Vm)]),
						R("label", Hm, [R("span", null, G(u.value ? H(w)("rechnungswerk", "Geplanter Leistungszeitraum (optional)") : H(w)("rechnungswerk", "Leistungsdatum /-zeitraum")), 1), k(R("input", {
							"onUpdate:modelValue": t[0] ||= (e) => M.performancePeriodStart = e,
							class: "rw-input",
							type: "date",
							readonly: P.value
						}, null, 8, Um), [[I, M.performancePeriodStart]])]),
						R("label", Wm, [R("span", null, G(H(w)("rechnungswerk", "bis (optional)")), 1), k(R("input", {
							"onUpdate:modelValue": t[1] ||= (e) => M.performancePeriodEnd = e,
							class: "rw-input",
							type: "date",
							readonly: P.value
						}, null, 8, Gm), [[I, M.performancePeriodEnd]])])
					]),
					R("p", Km, G(u.value ? H(w)("rechnungswerk", "Optional: geplanter Termin oder Zeitraum der Leistung. Nur das erste Feld → Datum, beide Felder → Zeitraum. Für ein Angebot nicht verpflichtend.") : H(w)("rechnungswerk", "Pflichtangabe nach § 14 UStG: Nur das erste Feld ausfüllen → Leistungsdatum. Beide Felder → Leistungszeitraum.")), 1),
					R("details", {
						class: "more",
						open: ue.value,
						onToggle: t[7] ||= (e) => ue.value = e.target.open
					}, [
						R("summary", null, G(u.value ? H(w)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt)") : H(w)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt, Leitweg-ID)")), 1),
						R("div", Jm, [
							R("label", Ym, [R("span", null, G(H(w)("rechnungswerk", "Referenznummer")), 1), k(R("input", {
								"onUpdate:modelValue": t[2] ||= (e) => M.referenceNumber = e,
								class: "rw-input",
								type: "text",
								readonly: P.value
							}, null, 8, Xm), [[I, M.referenceNumber]])]),
							R("label", Zm, [R("span", null, G(H(w)("rechnungswerk", "Bestellnummer")), 1), k(R("input", {
								"onUpdate:modelValue": t[3] ||= (e) => M.orderNumber = e,
								class: "rw-input",
								type: "text",
								readonly: P.value
							}, null, 8, Qm), [[I, M.orderNumber]])]),
							u.value ? (Z(), V("span", th)) : (Z(), V("label", $m, [R("span", null, G(H(w)("rechnungswerk", "Käuferreferenz / Leitweg-ID (BT-10)")), 1), k(R("input", {
								"onUpdate:modelValue": t[4] ||= (e) => M.buyerReference = e,
								class: "rw-input",
								type: "text",
								readonly: P.value,
								placeholder: H(w)("rechnungswerk", "nur für öffentliche Auftraggeber")
							}, null, 8, eh), [[I, M.buyerReference]])]))
						]),
						R("div", nh, [
							R("label", rh, [R("span", null, G(H(w)("rechnungswerk", "Vertragsnummer (BT-12)")), 1), k(R("input", {
								"onUpdate:modelValue": t[5] ||= (e) => M.contractNumber = e,
								class: "rw-input",
								type: "text",
								readonly: P.value
							}, null, 8, ih), [[I, M.contractNumber]])]),
							R("label", ah, [R("span", null, G(H(w)("rechnungswerk", "Objekt-/Projektkennung (BT-18)")), 1), k(R("input", {
								"onUpdate:modelValue": t[6] ||= (e) => M.projectReference = e,
								class: "rw-input",
								type: "text",
								readonly: P.value
							}, null, 8, oh), [[I, M.projectReference]])]),
							t[43] ||= R("span", {
								class: "rw-field",
								"aria-hidden": "true"
							}, null, -1)
						])
					], 40, qm)
				]),
				R("section", sh, [
					R("h3", null, G(H(w)("rechnungswerk", "Empfänger")), 1),
					P.value ? n("", !0) : (Z(), V("div", ch, [R("label", lh, [
						R("span", null, G(H(w)("rechnungswerk", "Kunde übernehmen")), 1),
						J(Lf, { onSelect: Ue }),
						R("span", uh, G(H(w)("rechnungswerk", "Kunde auswählen, um die Empfängerdaten automatisch zu übernehmen.")), 1)
					])])),
					R("div", dh, [R("label", fh, [R("span", null, G(H(w)("rechnungswerk", "Name")), 1), P.value ? (Z(), V("input", {
						key: 1,
						class: "rw-input",
						type: "text",
						readonly: "",
						value: M.recipientName
					}, null, 8, ph)) : (Z(), N(bf, {
						key: 0,
						modelValue: M.recipientName,
						"onUpdate:modelValue": t[8] ||= (e) => M.recipientName = e,
						onSelect: We
					}, null, 8, ["modelValue"]))]), R("label", mh, [R("span", null, G(H(w)("rechnungswerk", "E-Mail")), 1), k(R("input", {
						"onUpdate:modelValue": t[9] ||= (e) => M.recipientEmail = e,
						class: "rw-input",
						type: "email",
						readonly: P.value
					}, null, 8, hh), [[I, M.recipientEmail]])])]),
					R("div", gh, [R("label", _h, [
						R("span", null, G(H(w)("rechnungswerk", "Adresszusatz")), 1),
						k(R("input", {
							"onUpdate:modelValue": t[10] ||= (e) => M.recipientAddressAddition = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, vh), [[I, M.recipientAddressAddition]]),
						R("span", yh, G(H(w)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					])]),
					R("div", bh, [
						R("label", xh, [R("span", null, G(H(w)("rechnungswerk", "Straße")), 1), k(R("input", {
							"onUpdate:modelValue": t[11] ||= (e) => M.recipientAddress = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, Sh), [[I, M.recipientAddress]])]),
						R("label", Ch, [R("span", null, G(H(w)("rechnungswerk", "PLZ")), 1), k(R("input", {
							"onUpdate:modelValue": t[12] ||= (e) => M.recipientPostalCode = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, wh), [[I, M.recipientPostalCode]])]),
						R("label", Th, [R("span", null, G(H(w)("rechnungswerk", "Ort")), 1), k(R("input", {
							"onUpdate:modelValue": t[13] ||= (e) => M.recipientCity = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, Eh), [[I, M.recipientCity]])]),
						R("label", Dh, [R("span", null, G(H(w)("rechnungswerk", "Land")), 1), J(Ef, {
							modelValue: M.recipientCountry,
							"onUpdate:modelValue": t[14] ||= (e) => M.recipientCountry = e,
							disabled: P.value
						}, null, 8, ["modelValue", "disabled"])])
					]),
					R("div", Oh, [
						R("label", kh, [R("span", null, G(H(w)("rechnungswerk", "USt-IdNr. (optional)")), 1), k(R("input", {
							"onUpdate:modelValue": t[15] ||= (e) => M.recipientVatId = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, Ah), [[I, M.recipientVatId]])]),
						R("label", jh, [R("span", null, G(H(w)("rechnungswerk", "Ansprechpartner (optional)")), 1), k(R("input", {
							"onUpdate:modelValue": t[16] ||= (e) => M.recipientContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, Mh), [[I, M.recipientContactPerson]])]),
						R("label", Nh, [R("span", null, G(H(w)("rechnungswerk", "Telefon (optional)")), 1), k(R("input", {
							"onUpdate:modelValue": t[17] ||= (e) => M.recipientPhone = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, Ph), [[I, M.recipientPhone]])])
					]),
					R("div", Fh, [R("label", Ih, [R("span", null, G(H(w)("rechnungswerk", "Kundennummer (optional)")), 1), k(R("input", {
						"onUpdate:modelValue": t[18] ||= (e) => M.recipientCustomerNumber = e,
						class: "rw-input",
						type: "text",
						readonly: P.value
					}, null, 8, Lh), [[I, M.recipientCustomerNumber]])]), R("label", Rh, [R("span", null, G(H(w)("rechnungswerk", "Lieferantennummer (optional)")), 1), k(R("input", {
						"onUpdate:modelValue": t[19] ||= (e) => M.supplierNumber = e,
						class: "rw-input",
						type: "text",
						readonly: P.value
					}, null, 8, zh), [[I, M.supplierNumber]])])])
				]),
				R("section", Bh, [
					R("h3", null, G(u.value ? H(w)("rechnungswerk", "Ansprechpartner (für dieses Angebot)") : H(w)("rechnungswerk", "Ansprechpartner (für diese Rechnung)")), 1),
					R("div", Vh, [
						R("label", Hh, [R("span", null, G(H(w)("rechnungswerk", "Name")), 1), k(R("input", {
							"onUpdate:modelValue": t[20] ||= (e) => M.sellerContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, Uh), [[I, M.sellerContactPerson]])]),
						R("label", Wh, [R("span", null, G(H(w)("rechnungswerk", "Telefon")), 1), k(R("input", {
							"onUpdate:modelValue": t[21] ||= (e) => M.sellerContactPhone = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, Gh), [[I, M.sellerContactPhone]])]),
						R("label", Kh, [R("span", null, G(H(w)("rechnungswerk", "E-Mail")), 1), k(R("input", {
							"onUpdate:modelValue": t[22] ||= (e) => M.sellerContactEmail = e,
							class: "rw-input",
							type: "email",
							readonly: P.value
						}, null, 8, qh), [[I, M.sellerContactEmail]])])
					]),
					R("p", Jh, G(u.value ? H(w)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für dieses Angebot änderbar; leer lassen → Firmenkontakt.") : H(w)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für diese Rechnung änderbar; leer lassen → Firmenkontakt.")), 1)
				]),
				R("section", Yh, [R("div", Xh, [R("h3", null, G(H(w)("rechnungswerk", "Anrede & Einleitung")), 1), !P.value && m.value.length > 0 ? (Z(), N(H(f), {
					key: 0,
					menuName: H(w)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: C(() => [J(go, { size: 18 })]),
					default: C(() => [(Z(!0), V(E, null, X(m.value, (e) => (Z(), N(H(_), {
						key: e.id,
						onClick: (t) => g(e)
					}, {
						default: C(() => [K(G(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : n("", !0)]), R("label", Zh, [R("span", null, G(H(w)("rechnungswerk", "Anrede & Einleitung")), 1), k(R("textarea", {
					"onUpdate:modelValue": t[23] ||= (e) => M.greeting = e,
					class: "rw-input",
					rows: "3",
					readonly: P.value,
					placeholder: H(w)("rechnungswerk", "Anrede und Einleitung – Vorgabe aus den Textbausteinen")
				}, null, 8, Qh), [[I, M.greeting]])])]),
				R("section", $h, [R("h3", null, G(H(w)("rechnungswerk", "Positionen")), 1), J(Ep, {
					items: ne.value,
					"onUpdate:items": t[24] ||= (e) => ne.value = e,
					products: H(s).products,
					readonly: P.value,
					smallBusiness: H(c).settings?.smallBusiness ?? !1,
					specialTaxCase: M.specialTaxCase,
					defaultTaxRateBp: H(c).settings?.defaultTaxRateBp ?? 1900
				}, null, 8, [
					"items",
					"products",
					"readonly",
					"smallBusiness",
					"specialTaxCase",
					"defaultTaxRateBp"
				])]),
				R("section", eg, [
					R("h3", null, G(H(w)("rechnungswerk", "Steuer & Summen")), 1),
					R("div", tg, [R("label", ng, [R("span", null, G(H(w)("rechnungswerk", "Steuerfall")), 1), k(R("select", {
						"onUpdate:modelValue": t[25] ||= (e) => M.specialTaxCase = e,
						class: "rw-input",
						disabled: P.value
					}, [
						R("option", ig, G(H(w)("rechnungswerk", "Regelbesteuerung")), 1),
						R("option", ag, G(H(w)("rechnungswerk", "Reverse Charge (§ 13b – Steuerschuldnerschaft des Leistungsempfängers)")), 1),
						R("option", og, G(H(w)("rechnungswerk", "Innergemeinschaftliche Lieferung (steuerfrei)")), 1),
						R("option", sg, G(H(w)("rechnungswerk", "Ausfuhrlieferung Drittland (steuerfrei)")), 1),
						R("option", cg, G(H(w)("rechnungswerk", "Steuerfrei im Inland (z. B. § 4 UStG)")), 1)
					], 8, rg), [[Ce, M.specialTaxCase]])]), t[44] ||= R("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)]),
					M.specialTaxCase === "exempt_domestic" ? (Z(), V("div", lg, [R("label", ug, [R("span", null, G(H(w)("rechnungswerk", "Befreiungsgrund")), 1), k(R("input", {
						"onUpdate:modelValue": t[26] ||= (e) => M.taxExemptionReason = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						disabled: P.value
					}, null, 8, dg), [[I, M.taxExemptionReason]])]), t[45] ||= R("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)])) : n("", !0),
					M.specialTaxCase === "" ? n("", !0) : (Z(), N(H($), {
						key: 1,
						type: "info",
						text: H(w)("rechnungswerk", "Für diesen Steuerfall wird keine Umsatzsteuer berechnet (0 %). Ein entsprechender Hinweis erscheint auf der Rechnung.")
					}, null, 8, ["text"])),
					R("div", fg, [R("label", pg, [R("span", null, G(H(w)("rechnungswerk", "Rundungsausgleich")), 1), k(R("input", {
						"onUpdate:modelValue": t[27] ||= (e) => M.roundingAdjustmentCents = e,
						class: "rw-input",
						type: "number",
						step: "0.01",
						readonly: P.value,
						placeholder: H(w)("rechnungswerk", "z. B. 0,01 für einen festen Endbetrag")
					}, null, 8, mg), [[I, M.roundingAdjustmentCents]])]), t[46] ||= R("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)]),
					Ne.value ? (Z(), N(H($), {
						key: 2,
						type: "error",
						text: H(w)("rechnungswerk", "Der Rundungsausgleich muss zwischen -0,99 € und 0,99 € liegen.")
					}, null, 8, ["text"])) : n("", !0),
					R("div", hg, [R("div", gg, [
						R("div", _g, [R("span", null, G(H(w)("rechnungswerk", "Zwischensumme (netto)")), 1), R("strong", null, G(H(Vu)(Pe.value.subtotalCents)), 1)]),
						(Z(!0), V(E, null, X(Pe.value.taxBreakdown, (e) => (Z(), V("div", {
							key: e.rateBp,
							class: "rw-kpi-row rw-kpi-row--muted"
						}, [R("span", null, G(H(w)("rechnungswerk", "USt {rate}", { rate: H(Hu)(e.rateBp) })) + " (" + G(H(Vu)(e.netCents)) + ")", 1), R("span", null, G(H(Vu)(e.taxCents)), 1)]))), 128)),
						Pe.value.roundingAdjustmentCents === 0 ? n("", !0) : (Z(), V("div", vg, [R("span", null, G(H(w)("rechnungswerk", "Gesamtbetrag")), 1), R("strong", null, G(H(Vu)(Pe.value.subtotalCents + Fe.value)), 1)])),
						Pe.value.roundingAdjustmentCents === 0 ? n("", !0) : (Z(), V("div", yg, [R("span", null, G(H(w)("rechnungswerk", "Rundungsausgleich")), 1), R("span", null, G(H(Vu)(Pe.value.roundingAdjustmentCents)), 1)])),
						R("div", bg, [R("span", null, G(Pe.value.roundingAdjustmentCents === 0 ? H(w)("rechnungswerk", "Gesamt (brutto)") : H(w)("rechnungswerk", "Zahlbetrag")), 1), R("strong", null, G(H(Vu)(Pe.value.totalCents)), 1)])
					])])
				]),
				u.value ? (Z(), V("section", kg, [
					R("h3", null, G(H(w)("rechnungswerk", "Gültigkeit")), 1),
					R("div", Ag, [R("label", jg, [R("span", null, G(H(w)("rechnungswerk", "Gültig bis")), 1), k(R("input", {
						"onUpdate:modelValue": t[30] ||= (e) => M.validUntil = e,
						class: "rw-input",
						type: "date",
						readonly: P.value
					}, null, 8, Mg), [[I, M.validUntil]])]), R("label", Ng, [R("span", Pg, [k(R("input", {
						"onUpdate:modelValue": t[31] ||= (e) => M.offerFreeform = e,
						type: "checkbox",
						disabled: P.value
					}, null, 8, Fg), [[te, M.offerFreeform]]), K(" " + G(H(w)("rechnungswerk", "Freibleibendes Angebot (unverbindlich)")), 1)])])]),
					R("p", Ig, G(H(w)("rechnungswerk", "„Gültig bis“ setzt eine klare Annahmefrist (§ 148 BGB). „Freibleibend“ (§ 145 BGB) kennzeichnet das Angebot als unverbindlich – ein entsprechender Hinweis erscheint auf dem PDF.")), 1)
				])) : (Z(), V("section", xg, [R("h3", null, G(H(w)("rechnungswerk", "Zahlungsbedingungen")), 1), R("div", Sg, [
					R("label", Cg, [R("span", null, G(H(w)("rechnungswerk", "Zahlungsziel (Tage)")), 1), k(R("input", {
						"onUpdate:modelValue": t[28] ||= (e) => M.paymentTermDays = e,
						class: "rw-input",
						type: "number",
						min: "0",
						step: "1",
						readonly: P.value
					}, null, 8, wg), [[I, M.paymentTermDays]])]),
					R("label", Tg, [R("span", null, G(H(w)("rechnungswerk", "Fällig am")), 1), R("input", {
						class: "rw-input",
						type: "text",
						readonly: "",
						value: he.value || "—"
					}, null, 8, Eg)]),
					R("label", Dg, [R("span", null, G(H(w)("rechnungswerk", "Skonto")), 1), k(R("input", {
						"onUpdate:modelValue": t[29] ||= (e) => M.discountTerms = e,
						class: "rw-input",
						type: "text",
						readonly: P.value,
						placeholder: H(w)("rechnungswerk", "z. B. 2 % bei Zahlung bis\xA0…")
					}, null, 8, Og), [[I, M.discountTerms]])])
				])])),
				R("section", Lg, [R("div", Rg, [R("h3", null, G(H(w)("rechnungswerk", "Schlusstext")), 1), !P.value && h.value.length > 0 ? (Z(), N(H(f), {
					key: 0,
					menuName: H(w)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: C(() => [J(go, { size: 18 })]),
					default: C(() => [(Z(!0), V(E, null, X(h.value, (e) => (Z(), N(H(_), {
						key: e.id,
						onClick: (t) => v(e)
					}, {
						default: C(() => [K(G(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : n("", !0)]), R("label", zg, [R("span", null, G(H(w)("rechnungswerk", "Schlusstext / Anmerkungen")), 1), k(R("textarea", {
					"onUpdate:modelValue": t[32] ||= (e) => M.extraText = e,
					class: "rw-input",
					rows: "3",
					readonly: P.value,
					placeholder: H(w)("rechnungswerk", "Schlusstext – Vorgabe aus den Textbausteinen")
				}, null, 8, Bg), [[I, M.extraText]])])]),
				!P.value || re.value.length > 0 ? (Z(), V("section", Vg, [
					R("h3", null, G(u.value ? H(w)("rechnungswerk", "Notizen / Hinweise auf dem Angebot") : H(w)("rechnungswerk", "Notizen / Hinweise auf der Rechnung")), 1),
					(Z(!0), V(E, null, X(re.value, (e, t) => (Z(), V("div", {
						key: t,
						class: "rw-note-row"
					}, [k(R("input", {
						"onUpdate:modelValue": (e) => re.value[t] = e,
						class: "rw-input",
						type: "text",
						readonly: P.value,
						"aria-label": H(w)("rechnungswerk", "Notiz {index}", { index: t + 1 })
					}, null, 8, Hg), [[I, re.value[t]]]), P.value ? n("", !0) : (Z(), N(H(B), {
						key: 0,
						variant: "tertiary",
						"aria-label": H(w)("rechnungswerk", "Notiz entfernen"),
						onClick: (e) => He(t)
					}, {
						icon: C(() => [J(Fd, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"]))]))), 128)),
					P.value ? n("", !0) : (Z(), N(H(B), {
						key: 0,
						variant: "tertiary",
						onClick: Ve
					}, {
						icon: C(() => [J(Mc, { size: 20 })]),
						default: C(() => [K(" " + G(H(w)("rechnungswerk", "Notiz hinzufügen")), 1)]),
						_: 1
					})),
					R("p", Ug, G(u.value ? H(w)("rechnungswerk", "Erscheint als Freitext auf dem Angebot – kein strukturiertes Datenfeld.") : H(w)("rechnungswerk", "Erscheint als Freitext auf der Rechnung und in der E-Rechnung (Notiz, BT-22) – kein strukturiertes Datenfeld.")), 1)
				])) : n("", !0),
				x.value ? (Z(), V("section", Wg, [R("h3", null, G(H(w)("rechnungswerk", "Verlauf")), 1), J(nm, {
					documentId: x.value.id,
					refreshKey: S.value
				}, null, 8, ["documentId", "refreshKey"])])) : n("", !0),
				R("div", Gg, [P.value ? x.value ? (Z(), V(E, { key: 1 }, [
					J(H(B), { onClick: ct }, {
						icon: C(() => [J(Rc, { size: 20 })]),
						default: C(() => [K(" " + G(H(w)("rechnungswerk", "PDF herunterladen")), 1)]),
						_: 1
					}),
					J(H(B), {
						variant: u.value ? "secondary" : "primary",
						disabled: ae.value,
						onClick: t[34] ||= (e) => se.value = !0
					}, {
						icon: C(() => [J(Vd, { size: 20 })]),
						default: C(() => [K(" " + G(H(w)("rechnungswerk", "An Kunde senden")), 1)]),
						_: 1
					}, 8, ["variant", "disabled"]),
					Ee.value ? (Z(), N(H(B), {
						key: 0,
						disabled: oe.value,
						onClick: vt
					}, {
						icon: C(() => [J(qd, { size: 20 })]),
						default: C(() => [K(" " + G(H(w)("rechnungswerk", "An DATEV senden")), 1)]),
						_: 1
					}, 8, ["disabled"])) : n("", !0),
					x.value.invoiceType === "invoice" && x.value.status === "committed" ? (Z(), N(H(B), {
						key: 1,
						variant: "error",
						disabled: O.value,
						onClick: nt
					}, {
						default: C(() => [K(G(H(w)("rechnungswerk", "Stornieren")), 1)]),
						_: 1
					}, 8, ["disabled"])) : n("", !0),
					u.value ? (Z(), V(E, { key: 2 }, [
						st.value ? (Z(), N(H(B), {
							key: 0,
							disabled: O.value,
							onClick: dt
						}, {
							icon: C(() => [J(Wl, { size: 20 })]),
							default: C(() => [K(" " + G(H(w)("rechnungswerk", "Annehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : n("", !0),
						st.value ? (Z(), N(H(B), {
							key: 1,
							disabled: O.value,
							onClick: ft
						}, {
							icon: C(() => [J(Xl, { size: 20 })]),
							default: C(() => [K(" " + G(H(w)("rechnungswerk", "Ablehnen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : n("", !0),
						at.value ? (Z(), N(H(B), {
							key: 2,
							disabled: O.value,
							onClick: it
						}, {
							icon: C(() => [J(ff, { size: 20 })]),
							default: C(() => [K(" " + G(H(w)("rechnungswerk", "Revidieren")), 1)]),
							_: 1
						}, 8, ["disabled"])) : n("", !0),
						ot.value ? (Z(), N(H(B), {
							key: 3,
							variant: "primary",
							disabled: O.value,
							onClick: rt
						}, {
							icon: C(() => [J(of, { size: 20 })]),
							default: C(() => [K(" " + G(H(w)("rechnungswerk", "In Rechnung übernehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : n("", !0)
					], 64)) : n("", !0)
				], 64)) : n("", !0) : (Z(), V(E, { key: 0 }, [
					J(H(B), {
						disabled: O.value,
						onClick: t[33] ||= (e) => U()
					}, {
						default: C(() => [K(G(H(w)("rechnungswerk", "Speichern")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					J(H(B), {
						disabled: O.value,
						onClick: $e
					}, {
						icon: C(() => [J($d, { size: 20 })]),
						default: C(() => [K(" " + G(H(w)("rechnungswerk", "Vorschau")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					J(H(B), {
						variant: "primary",
						disabled: O.value,
						onClick: W
					}, {
						icon: C(() => [J(Qo, { size: 20 })]),
						default: C(() => [K(" " + G(H(w)("rechnungswerk", "Festschreiben")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					x.value ? (Z(), N(H(B), {
						key: 0,
						variant: "error",
						disabled: O.value,
						onClick: tt
					}, {
						default: C(() => [K(G(H(w)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : n("", !0)
				], 64))]),
				J(kp, {
					open: A.value === "finalize",
					name: u.value ? H(w)("rechnungswerk", "Angebot festschreiben") : H(w)("rechnungswerk", "Rechnung festschreiben"),
					message: ke.value,
					confirmLabel: H(w)("rechnungswerk", "Festschreiben"),
					onClose: t[35] ||= (e) => A.value = null,
					onConfirm: ut
				}, {
					default: C(() => [Oe.value ? (Z(), N(H($), {
						key: 0,
						type: "warning",
						heading: H(w)("rechnungswerk", "Hinweis zur E-Rechnung"),
						text: H(w)("rechnungswerk", "Es ist weder eine USt-IdNr. noch eine Registernummer hinterlegt. Die Rechnung ist steuerlich in Ordnung, Prüfprogramme beim Empfänger melden aber einen Fehler und können sie zurückweisen.")
					}, null, 8, ["heading", "text"])) : n("", !0)]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				J(kp, {
					open: A.value === "delete",
					name: u.value ? H(w)("rechnungswerk", "Angebot löschen") : H(w)("rechnungswerk", "Entwurf löschen"),
					message: u.value ? H(w)("rechnungswerk", "Diesen Angebots-Entwurf wirklich löschen?") : H(w)("rechnungswerk", "Diesen Entwurf wirklich löschen?"),
					confirmLabel: H(w)("rechnungswerk", "Löschen"),
					destructive: "",
					onClose: t[36] ||= (e) => A.value = null,
					onConfirm: gt
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				J(kp, {
					open: A.value === "cancel",
					name: H(w)("rechnungswerk", "Rechnung stornieren"),
					message: H(w)("rechnungswerk", "Es wird ein Stornobeleg erstellt und diese Rechnung als storniert markiert. Fortfahren?"),
					confirmLabel: H(w)("rechnungswerk", "Stornorechnung erstellen"),
					destructive: "",
					onClose: t[37] ||= (e) => A.value = null,
					onConfirm: _t
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				J(kp, {
					open: A.value === "convert",
					name: H(w)("rechnungswerk", "In Rechnung übernehmen"),
					message: H(w)("rechnungswerk", "Aus diesem Angebot wird ein neuer Rechnungs-Entwurf mit denselben Positionen erstellt. Das Angebot wird als „übernommen“ markiert. Fortfahren?"),
					confirmLabel: H(w)("rechnungswerk", "Rechnung erstellen"),
					onClose: t[38] ||= (e) => A.value = null,
					onConfirm: pt
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				J(kp, {
					open: A.value === "revise",
					name: H(w)("rechnungswerk", "Angebot revidieren"),
					message: H(w)("rechnungswerk", "Es wird eine überarbeitbare Kopie als neue Angebots-Revision erstellt. Beim Festschreiben erhält sie eine Revisionsnummer (z. B. AN-…-1) und dieses Angebot wird als „revidiert“ markiert. Fortfahren?"),
					confirmLabel: H(w)("rechnungswerk", "Revision erstellen"),
					onClose: t[39] ||= (e) => A.value = null,
					onConfirm: mt
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				J(kp, {
					open: A.value === "leave",
					name: H(w)("rechnungswerk", "Ungespeicherte Änderungen"),
					message: H(w)("rechnungswerk", "Deine Änderungen sind noch nicht gespeichert. Wenn du die Seite verlässt, gehen sie verloren."),
					cancelLabel: H(w)("rechnungswerk", "Weiter bearbeiten"),
					confirmLabel: H(w)("rechnungswerk", "Verwerfen"),
					destructive: "",
					onClose: t[40] ||= (e) => Ye(!1),
					onConfirm: t[41] ||= (e) => Ye(!0)
				}, null, 8, [
					"open",
					"name",
					"message",
					"cancelLabel",
					"confirmLabel"
				]),
				J(Bp, {
					open: se.value,
					invoice: x.value,
					defaultBody: Ae.value,
					saving: ae.value,
					kind: u.value ? "quote" : "invoice",
					onClose: t[42] ||= (e) => se.value = !1,
					onSend: ht
				}, null, 8, [
					"open",
					"invoice",
					"defaultBody",
					"saving",
					"kind"
				]),
				J(H(Xe), {
					open: ce.value,
					name: H(w)("rechnungswerk", "Vorschau (Entwurf)"),
					size: "large",
					"onUpdate:open": et
				}, {
					default: C(() => [le.value ? (Z(), V("iframe", {
						key: 0,
						src: le.value,
						class: "preview-frame",
						title: H(w)("rechnungswerk", "Vorschau (Entwurf)")
					}, null, 8, Kg)) : n("", !0)]),
					_: 1
				}, 8, ["open", "name"])
			]);
		};
	}
}), [["__scopeId", "data-v-7238398a"]]), Jg = { class: "rw-view" }, Yg = { class: "rw-view__head" }, Xg = { key: 2 }, Zg = { class: "rw-filterbar" }, Qg = ["onClick"], $g = { class: "rw-chip__n" }, e_ = { class: "rw-table-wrap" }, t_ = { class: "rw-table" }, n_ = { class: "num" }, r_ = ["onClick"], i_ = { class: "rw-status-cell" }, a_ = { class: "rw-qstatus-text" }, o_ = { class: "rw-nowrap" }, s_ = { class: "num" }, c_ = { class: "rw-col-actions" }, l_ = { class: "rw-actions" }, u_ = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "QuotesView",
	setup(e) {
		let t = Wr(), r = _m(), i = D(""), a = [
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
		], o = D("all"), s = (e) => e.quoteStatus === "open" || e.quoteStatus === "expired", c = L(() => {
			let e = {
				all: r.quotes.length,
				open: 0,
				accepted: 0,
				rejected: 0,
				converted: 0
			};
			for (let t of r.quotes) s(t) && e.open++, t.quoteStatus === "accepted" && e.accepted++, t.quoteStatus === "rejected" && e.rejected++, t.quoteStatus === "converted" && e.converted++;
			return e;
		}), l = L(() => {
			switch (o.value) {
				case "open": return r.quotes.filter(s);
				case "accepted": return r.quotes.filter((e) => e.quoteStatus === "accepted");
				case "rejected": return r.quotes.filter((e) => e.quoteStatus === "rejected");
				case "converted": return r.quotes.filter((e) => e.quoteStatus === "converted");
				default: return r.quotes;
			}
		}), u = (e) => e.status === "committed" && (e.quoteStatus === "open" || e.quoteStatus === "expired" || e.quoteStatus === "accepted"), d = {
			draft: Xc,
			open: ml,
			expired: El,
			accepted: cl,
			rejected: nl,
			converted: of,
			superseded: ff
		}, f = (e) => e ? d[e] ?? Xc : Xc, p = (e) => e ? w("rechnungswerk", xu[e] ?? e) : "";
		function m(e) {
			return e ? (e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e)).toLocaleDateString() : "—";
		}
		Ie(() => {
			r.fetchAll().catch((e) => {
				i.value = e.message ?? w("rechnungswerk", "Laden fehlgeschlagen");
			});
		});
		function h() {
			t.push({ name: "quote-new" });
		}
		function g(e) {
			t.push({
				name: "quote-detail",
				params: { id: String(e) }
			});
		}
		function _(e) {
			hm(e);
		}
		async function v(e) {
			i.value = "";
			try {
				let n = await r.convert(e);
				t.push({
					name: "invoice-detail",
					params: { id: String(n.id) }
				});
			} catch (e) {
				i.value = e.message ?? w("rechnungswerk", "Übernahme fehlgeschlagen");
			}
		}
		return (e, t) => (Z(), V("div", Jg, [
			R("div", Yg, [R("h2", null, G(H(w)("rechnungswerk", "Angebote")), 1), J(H(B), {
				variant: "primary",
				onClick: h
			}, {
				icon: C(() => [J(Mc, { size: 20 })]),
				default: C(() => [K(" " + G(H(w)("rechnungswerk", "Neues Angebot")), 1)]),
				_: 1
			})]),
			i.value ? (Z(), N(H($), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : n("", !0),
			!H(r).loading && H(r).quotes.length === 0 ? (Z(), N(H(Rt), {
				key: 1,
				name: H(w)("rechnungswerk", "Noch keine Angebote"),
				description: H(w)("rechnungswerk", "Lege dein erstes Angebot an.")
			}, {
				icon: C(() => [J(Za, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(r).quotes.length > 0 ? (Z(), V("div", Xg, [R("div", Zg, [(Z(), V(E, null, X(a, (e) => R("button", {
				key: e.key,
				class: Y(["rw-chip", { "rw-chip--active": o.value === e.key }]),
				onClick: (t) => o.value = e.key
			}, [K(G(H(w)("rechnungswerk", e.label)) + " ", 1), R("span", $g, G(c.value[e.key]), 1)], 10, Qg)), 64))]), R("div", e_, [R("table", t_, [R("thead", null, [R("tr", null, [
				R("th", null, G(H(w)("rechnungswerk", "Status")), 1),
				R("th", null, G(H(w)("rechnungswerk", "Nummer")), 1),
				R("th", null, G(H(w)("rechnungswerk", "Empfänger")), 1),
				R("th", null, G(H(w)("rechnungswerk", "Datum")), 1),
				R("th", null, G(H(w)("rechnungswerk", "Gültig bis")), 1),
				R("th", n_, G(H(w)("rechnungswerk", "Brutto")), 1),
				t[0] ||= R("th", { class: "rw-col-actions" }, null, -1)
			])]), R("tbody", null, [(Z(!0), V(E, null, X(l.value, (e) => (Z(), V("tr", {
				key: e.id,
				class: Y(["rw-row-clickable", { "rw-row--overdue": e.quoteStatus === "expired" }]),
				onClick: (t) => g(e.id)
			}, [
				R("td", null, [R("span", i_, [(Z(), N(ye(f(e.quoteStatus)), {
					size: 20,
					class: Y(["rw-sicon", `rw-qsicon--${e.quoteStatus}`]),
					title: p(e.quoteStatus)
				}, null, 8, ["class", "title"])), R("span", a_, G(p(e.quoteStatus)), 1)])]),
				R("td", o_, G(e.number ?? H(w)("rechnungswerk", "(Entwurf)")), 1),
				R("td", null, G(e.recipientName ?? "—"), 1),
				R("td", null, G(m(e.issueDate ?? e.createdAt)), 1),
				R("td", null, [R("span", { class: Y({ "rw-amt-overdue": e.quoteStatus === "expired" }) }, G(m(e.validUntil)), 3)]),
				R("td", s_, G(H(Vu)(e.totalCents)), 1),
				R("td", c_, [R("div", l_, [u(e) ? (Z(), N(H(B), {
					key: 0,
					variant: "tertiary",
					"aria-label": H(w)("rechnungswerk", "In Rechnung übernehmen"),
					title: H(w)("rechnungswerk", "In Rechnung übernehmen"),
					onClick: q((t) => v(e.id), ["stop"])
				}, {
					icon: C(() => [J(of, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])) : n("", !0), e.status === "draft" ? n("", !0) : (Z(), N(H(B), {
					key: 1,
					variant: "tertiary",
					"aria-label": H(w)("rechnungswerk", "PDF herunterladen"),
					title: H(w)("rechnungswerk", "PDF herunterladen"),
					onClick: q((t) => _(e.id), ["stop"])
				}, {
					icon: C(() => [J(Rc, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				]))])])
			], 10, r_))), 128))])])])])) : n("", !0)
		]));
	}
}), [["__scopeId", "data-v-c26e3d67"]]), d_ = {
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
}, f_ = ["aria-hidden", "aria-label"], p_ = [
	"fill",
	"width",
	"height"
], m_ = { key: 0 };
function h_(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-left-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", m_, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" }, null, -1)], 8, p_))], 16, f_);
}
var g_ = /*#__PURE__*/ Q(d_, [["render", h_]]), __ = {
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
}, v_ = ["aria-hidden", "aria-label"], y_ = [
	"fill",
	"width",
	"height"
], b_ = { key: 0 };
function x_(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", b_, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" }, null, -1)], 8, y_))], 16, v_);
}
var S_ = /*#__PURE__*/ Q(__, [["render", x_]]), C_ = {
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
}, w_ = ["aria-hidden", "aria-label"], T_ = [
	"fill",
	"width",
	"height"
], E_ = { key: 0 };
function D_(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-delimited-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", E_, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2M15 16L13 20H10L12 16H9V11H15V16M13 9V3.5L18.5 9H13Z" }, null, -1)], 8, T_))], 16, w_);
}
var O_ = /*#__PURE__*/ Q(C_, [["render", D_]]), k_ = {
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
}, A_ = ["aria-hidden", "aria-label"], j_ = [
	"fill",
	"width",
	"height"
], M_ = { key: 0 };
function N_(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-pdf-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", M_, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z" }, null, -1)], 8, j_))], 16, A_);
}
var P_ = /*#__PURE__*/ Q(k_, [["render", N_]]), F_ = (e) => "?" + new URLSearchParams({
	from: e.from,
	to: e.to,
	basis: e.basis
}).toString(), I_ = (e) => Ls("/reports" + F_(e)), L_ = (e, t) => {
	let n = document.createElement("a");
	n.href = Fs(`/reports/${e}`) + F_(t), n.download = "", n.rel = "noopener", n.style.display = "none", document.body.appendChild(n), n.click(), n.remove();
};
// src/utils/reportPeriod.ts
function R_(e) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${String(e.getFullYear()).padStart(4, "0")}-${t}-${n}`;
}
function z_(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r, 12);
}
function B_(e, t) {
	let n = t.getFullYear(), r = t.getMonth();
	switch (e) {
		case "year": return {
			from: R_(new Date(n, 0, 1, 12)),
			to: R_(new Date(n, 11, 31, 12))
		};
		case "quarter": {
			let e = r - r % 3;
			return {
				from: R_(new Date(n, e, 1, 12)),
				to: R_(new Date(n, e + 3, 0, 12))
			};
		}
		case "month": return {
			from: R_(new Date(n, r, 1, 12)),
			to: R_(new Date(n, r + 1, 0, 12))
		};
		case "week": {
			let e = (t.getDay() + 6) % 7, i = new Date(n, r, t.getDate() - e, 12), a = new Date(i.getFullYear(), i.getMonth(), i.getDate() + 6, 12);
			return {
				from: R_(i),
				to: R_(a)
			};
		}
	}
}
function V_(e, t, n) {
	let r = z_(t.from);
	switch (e) {
		case "year": return B_(e, new Date(r.getFullYear() + n, 0, 1, 12));
		case "quarter": return B_(e, new Date(r.getFullYear(), r.getMonth() + 3 * n, 1, 12));
		case "month": return B_(e, new Date(r.getFullYear(), r.getMonth() + n, 1, 12));
		case "week": return B_(e, new Date(r.getFullYear(), r.getMonth(), r.getDate() + 7 * n, 12));
	}
}
function H_(e) {
	let t = new Date(e.getFullYear(), e.getMonth(), e.getDate() + 3 - (e.getDay() + 6) % 7, 12), n = t.getFullYear(), r = new Date(n, 0, 1, 12), i = Math.round((t.getTime() - r.getTime()) / 864e5);
	return {
		week: Math.floor(i / 7) + 1,
		year: n
	};
}
function U_(e) {
	return Math.floor(e.getMonth() / 3) + 1;
}
// src/views/ReportsView.vue?vue&type=script&setup=true&lang.ts
var W_ = { class: "rw-view" }, G_ = { class: "rw-view__head" }, K_ = { class: "rw-toolbar" }, q_ = ["aria-label"], J_ = ["aria-pressed", "onClick"], Y_ = ["aria-label"], X_ = ["aria-pressed", "onClick"], Z_ = {
	key: 0,
	class: "rw-toolbar__nav"
}, Q_ = ["aria-label"], $_ = ["aria-label"], e1 = {
	key: 1,
	class: "rw-toolbar__nav"
}, t1 = {
	class: "rw-period",
	"aria-live": "polite"
}, n1 = { class: "rw-period__label" }, r1 = { class: "rw-hint" }, i1 = { class: "rw-hint" }, a1 = ["aria-busy"], o1 = { class: "rw-kpi" }, s1 = { class: "rw-kpi__lab" }, c1 = { class: "rw-kpi__num" }, l1 = { class: "rw-kpi" }, u1 = { class: "rw-kpi__lab" }, d1 = { class: "rw-kpi__num" }, f1 = { class: "rw-kpi" }, p1 = { class: "rw-kpi__lab" }, m1 = { class: "rw-kpi__num" }, h1 = { class: "rw-kpi" }, g1 = { class: "rw-kpi__lab" }, _1 = { class: "rw-kpi__num" }, v1 = ["aria-busy"], y1 = { class: "rw-section" }, b1 = { class: "rw-table-wrap" }, x1 = { class: "rw-table" }, S1 = { class: "num" }, C1 = { class: "num" }, w1 = { class: "num" }, T1 = { class: "num" }, E1 = { class: "num" }, D1 = { class: "num" }, O1 = { class: "rw-report-sum" }, k1 = { class: "num" }, A1 = { class: "num" }, j1 = { class: "num" }, M1 = {
	key: 0,
	class: "rw-section"
}, N1 = { class: "rw-table-wrap" }, P1 = { class: "rw-table" }, F1 = { class: "num" }, I1 = { class: "num" }, L1 = { class: "num" }, R1 = { class: "num" }, z1 = { class: "num" }, B1 = { class: "num" }, V1 = { class: "num" }, H1 = { class: "num" }, U1 = { class: "rw-section" }, W1 = { class: "rw-table-wrap" }, G1 = { class: "rw-table" }, K1 = { class: "num" }, q1 = { class: "num" }, J1 = { class: "num" }, Y1 = ["onClick"], X1 = {
	key: 0,
	class: "rw-pill"
}, Z1 = {
	key: 1,
	class: "rw-pill"
}, Q1 = {
	key: 0,
	class: "rw-subline"
}, $1 = { class: "num" }, e0 = { class: "num" }, t0 = { class: "num" }, n0 = /* @__PURE__ */ W({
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
		}], i = Wr(), a = ju(), o = D(/* @__PURE__ */ new Date()), s = D("year"), c = D("issue"), l = D(B_("year", o.value)), u = D(l.value.from), d = D(l.value.to), p = D(null), h = D(!1), g = D(""), v = L(() => s.value === "custom" ? !u.value || !d.value || u.value > d.value ? null : {
			from: u.value,
			to: d.value,
			basis: c.value
		} : {
			...l.value,
			basis: c.value
		}), y = L(() => s.value === "custom" && !!u.value && !!d.value && u.value > d.value), ee = L(() => v.value !== null && !!p.value && p.value.rows.length > 0);
		function b(e) {
			e === "custom" ? s.value !== "custom" && (u.value = l.value.from, d.value = l.value.to) : l.value = B_(e, o.value), s.value = e;
		}
		function x(e) {
			s.value !== "custom" && (l.value = V_(s.value, l.value, e));
		}
		let S = L(() => s.value === "custom" || l.value.from === B_(s.value, o.value).from), te = (e) => z_(e).toLocaleDateString();
		function ne(e) {
			return z_(`${e}-01`).toLocaleDateString(void 0, {
				month: "long",
				year: "numeric"
			});
		}
		let re = L(() => {
			let e = z_(l.value.from);
			switch (s.value) {
				case "year": return String(e.getFullYear());
				case "quarter": return w("rechnungswerk", "{quarter}. Quartal {year}", {
					quarter: String(U_(e)),
					year: String(e.getFullYear())
				});
				case "month": return ne(l.value.from.slice(0, 7));
				case "week": {
					let { week: t, year: n } = H_(e);
					return w("rechnungswerk", "KW {week}/{year}", {
						week: String(t),
						year: String(n)
					});
				}
				default: return "";
			}
		}), T = L(() => `${te(l.value.from)} – ${te(l.value.to)}`), ie = L(() => c.value === "payment" ? w("rechnungswerk", "Was im Zeitraum bezahlt wurde (Ist-Versteuerung, EÜR).") : w("rechnungswerk", "Was im Zeitraum in Rechnung gestellt wurde, Stornos abgezogen.")), O = L(() => c.value === "payment" ? w("rechnungswerk", "In diesem Zeitraum ist keine Rechnung als bezahlt markiert.") : w("rechnungswerk", "In diesem Zeitraum wurde keine Rechnung festgeschrieben.")), ae = 0;
		async function oe() {
			let e = v.value;
			if (e === null) return;
			let t = ++ae;
			h.value = !0, g.value = "";
			try {
				let n = await I_(e);
				t === ae && (p.value = n);
			} catch (e) {
				t === ae && (p.value = null, g.value = e.message ?? w("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				t === ae && (h.value = !1);
			}
		}
		Ie(async () => {
			try {
				await a.fetch();
			} catch {}
			let e = a.settings?.today;
			e && (o.value = z_(e), s.value !== "custom" && (l.value = B_(s.value, o.value))), j(v, oe), await oe();
		});
		function se(e) {
			v.value !== null && L_(e, v.value);
		}
		function ce(e) {
			i.push({
				name: "invoice-detail",
				params: { id: String(e) }
			});
		}
		return (e, i) => (Z(), V("div", W_, [
			R("div", G_, [R("h2", null, G(H(w)("rechnungswerk", "Auswertung")), 1), J(H(f), {
				menuName: H(w)("rechnungswerk", "Exportieren"),
				disabled: !ee.value
			}, {
				icon: C(() => [J(Rc, { size: 20 })]),
				default: C(() => [J(H(_), {
					closeAfterClick: !0,
					onClick: i[0] ||= (e) => se("csv")
				}, {
					icon: C(() => [J(O_, { size: 20 })]),
					default: C(() => [K(" " + G(H(w)("rechnungswerk", "Als CSV")), 1)]),
					_: 1
				}), J(H(_), {
					closeAfterClick: !0,
					onClick: i[1] ||= (e) => se("pdf")
				}, {
					icon: C(() => [J(P_, { size: 20 })]),
					default: C(() => [K(" " + G(H(w)("rechnungswerk", "Als PDF")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, ["menuName", "disabled"])]),
			R("div", K_, [
				R("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": H(w)("rechnungswerk", "Zeitraum")
				}, [(Z(), V(E, null, X(t, (e) => R("button", {
					key: e.key,
					type: "button",
					class: Y(["rw-seg__btn", { active: s.value === e.key }]),
					"aria-pressed": s.value === e.key,
					onClick: (t) => b(e.key)
				}, G(H(w)("rechnungswerk", e.label)), 11, J_)), 64))], 8, q_),
				R("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": H(w)("rechnungswerk", "Grundlage")
				}, [(Z(), V(E, null, X(r, (e) => R("button", {
					key: e.key,
					type: "button",
					class: Y(["rw-seg__btn", { active: c.value === e.key }]),
					"aria-pressed": c.value === e.key,
					onClick: (t) => c.value = e.key
				}, G(H(w)("rechnungswerk", e.label)), 11, X_)), 64))], 8, Y_),
				s.value === "custom" ? (Z(), V("div", Z_, [
					k(R("input", {
						"onUpdate:modelValue": i[2] ||= (e) => u.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": H(w)("rechnungswerk", "Von")
					}, null, 8, Q_), [[I, u.value]]),
					i[7] ||= R("span", null, "–", -1),
					k(R("input", {
						"onUpdate:modelValue": i[3] ||= (e) => d.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": H(w)("rechnungswerk", "Bis")
					}, null, 8, $_), [[I, d.value]])
				])) : (Z(), V("div", e1, [
					J(H(B), {
						variant: "tertiary",
						"aria-label": H(w)("rechnungswerk", "Vorheriger Zeitraum"),
						title: H(w)("rechnungswerk", "Vorheriger Zeitraum"),
						onClick: i[4] ||= (e) => x(-1)
					}, {
						icon: C(() => [J(g_, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					R("div", t1, [R("span", n1, G(re.value), 1), R("span", r1, G(T.value), 1)]),
					J(H(B), {
						variant: "tertiary",
						"aria-label": H(w)("rechnungswerk", "Nächster Zeitraum"),
						title: H(w)("rechnungswerk", "Nächster Zeitraum"),
						onClick: i[5] ||= (e) => x(1)
					}, {
						icon: C(() => [J(S_, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					S.value ? n("", !0) : (Z(), N(H(B), {
						key: 0,
						variant: "tertiary",
						onClick: i[6] ||= (e) => b(s.value)
					}, {
						default: C(() => [K(G(H(w)("rechnungswerk", "Heute")), 1)]),
						_: 1
					}))
				]))
			]),
			R("p", i1, G(ie.value), 1),
			c.value === "payment" ? (Z(), N(H($), {
				key: 0,
				type: "info",
				text: H(w)("rechnungswerk", "Hier zählen nur Rechnungen, die als bezahlt markiert sind. Ohne gepflegtes Zahldatum fehlt eine Rechnung in dieser Ansicht.")
			}, null, 8, ["text"])) : n("", !0),
			y.value ? (Z(), N(H($), {
				key: 1,
				type: "warning",
				text: H(w)("rechnungswerk", "Der Beginn des Zeitraums liegt nach seinem Ende.")
			}, null, 8, ["text"])) : n("", !0),
			g.value ? (Z(), N(H($), {
				key: 2,
				type: "error",
				text: g.value
			}, null, 8, ["text"])) : n("", !0),
			h.value && !p.value ? (Z(), N(H(m), {
				key: 3,
				size: 44,
				class: "rw-report-loading"
			})) : n("", !0),
			p.value ? (Z(), V(E, { key: 4 }, [R("div", {
				class: Y(["rw-kpis", { "rw-report--stale": h.value || y.value }]),
				"aria-busy": h.value
			}, [
				R("div", o1, [R("div", s1, G(H(w)("rechnungswerk", "Netto")), 1), R("div", c1, G(H(Vu)(p.value.totals.netCents)), 1)]),
				R("div", l1, [R("div", u1, G(H(w)("rechnungswerk", "USt")), 1), R("div", d1, G(H(Vu)(p.value.totals.taxCents)), 1)]),
				R("div", f1, [R("div", p1, G(H(w)("rechnungswerk", "Brutto")), 1), R("div", m1, G(H(Vu)(p.value.totals.grossCents)), 1)]),
				R("div", h1, [R("div", g1, G(H(w)("rechnungswerk", "Belege")), 1), R("div", _1, G(p.value.totals.count), 1)])
			], 10, a1), p.value.rows.length === 0 ? (Z(), N(H(Rt), {
				key: 0,
				name: H(w)("rechnungswerk", "Keine Belege im Zeitraum."),
				description: O.value
			}, {
				icon: C(() => [J(Oo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : (Z(), V("div", {
				key: 1,
				class: Y({ "rw-report--stale": h.value || y.value }),
				"aria-busy": h.value
			}, [
				R("section", y1, [R("h3", null, G(H(w)("rechnungswerk", "Nach Steuersatz")), 1), R("div", b1, [R("table", x1, [R("thead", null, [R("tr", null, [
					R("th", null, G(H(w)("rechnungswerk", "Steuerfall")), 1),
					R("th", S1, G(H(w)("rechnungswerk", "Netto")), 1),
					R("th", C1, G(H(w)("rechnungswerk", "USt")), 1),
					R("th", w1, G(H(w)("rechnungswerk", "Brutto")), 1)
				])]), R("tbody", null, [(Z(!0), V(E, null, X(p.value.taxGroups, (e) => (Z(), V("tr", { key: `${e.category}:${e.rateBp}` }, [
					R("td", null, G(e.label), 1),
					R("td", T1, G(H(Vu)(e.netCents)), 1),
					R("td", E1, G(H(Vu)(e.taxCents)), 1),
					R("td", D1, G(H(Vu)(e.netCents + e.taxCents)), 1)
				]))), 128)), R("tr", O1, [
					R("td", null, G(H(w)("rechnungswerk", "Summe")), 1),
					R("td", k1, G(H(Vu)(p.value.totals.netCents)), 1),
					R("td", A1, G(H(Vu)(p.value.totals.taxCents)), 1),
					R("td", j1, G(H(Vu)(p.value.totals.grossCents)), 1)
				])])])])]),
				p.value.months.length > 1 ? (Z(), V("section", M1, [R("h3", null, G(H(w)("rechnungswerk", "Nach Monat")), 1), R("div", N1, [R("table", P1, [R("thead", null, [R("tr", null, [
					R("th", null, G(H(w)("rechnungswerk", "Monat")), 1),
					R("th", F1, G(H(w)("rechnungswerk", "Belege")), 1),
					R("th", I1, G(H(w)("rechnungswerk", "Netto")), 1),
					R("th", L1, G(H(w)("rechnungswerk", "USt")), 1),
					R("th", R1, G(H(w)("rechnungswerk", "Brutto")), 1)
				])]), R("tbody", null, [(Z(!0), V(E, null, X(p.value.months, (e) => (Z(), V("tr", { key: e.month }, [
					R("td", null, G(ne(e.month)), 1),
					R("td", z1, G(e.count), 1),
					R("td", B1, G(H(Vu)(e.netCents)), 1),
					R("td", V1, G(H(Vu)(e.taxCents)), 1),
					R("td", H1, G(H(Vu)(e.grossCents)), 1)
				]))), 128))])])])])) : n("", !0),
				R("section", U1, [R("h3", null, G(H(w)("rechnungswerk", "Belege")), 1), R("div", W1, [R("table", G1, [R("thead", null, [R("tr", null, [
					R("th", null, G(c.value === "payment" ? H(w)("rechnungswerk", "Zahldatum") : H(w)("rechnungswerk", "Rechnungsdatum")), 1),
					R("th", null, G(H(w)("rechnungswerk", "Nummer")), 1),
					R("th", null, G(H(w)("rechnungswerk", "Empfänger")), 1),
					R("th", K1, G(H(w)("rechnungswerk", "Netto")), 1),
					R("th", q1, G(H(w)("rechnungswerk", "USt")), 1),
					R("th", J1, G(H(w)("rechnungswerk", "Brutto")), 1)
				])]), R("tbody", null, [(Z(!0), V(E, null, X(p.value.rows, (e) => (Z(), V("tr", {
					key: e.id,
					class: "rw-row-clickable",
					onClick: (t) => ce(e.id)
				}, [
					R("td", null, G(te(e.date)), 1),
					R("td", null, [K(G(e.number) + " ", 1), e.invoiceType === "cancellation" ? (Z(), V("span", X1, G(H(w)("rechnungswerk", "Storno")), 1)) : e.status === "cancelled" ? (Z(), V("span", Z1, G(H(w)("rechnungswerk", "Storniert")), 1)) : n("", !0)]),
					R("td", null, [K(G(e.recipientName ?? "—") + " ", 1), e.taxLabel ? (Z(), V("div", Q1, G(e.taxLabel), 1)) : n("", !0)]),
					R("td", $1, G(H(Vu)(e.netCents)), 1),
					R("td", e0, G(H(Vu)(e.taxCents)), 1),
					R("td", t0, G(H(Vu)(e.grossCents)), 1)
				], 8, Y1))), 128))])])])])
			], 10, v1))], 64)) : n("", !0)
		]));
	}
}), r0 = { class: "product-modal" }, i0 = { class: "field" }, a0 = { class: "field" }, o0 = { class: "field-row" }, s0 = { class: "field" }, c0 = ["value"], l0 = { class: "field" }, u0 = { class: "field" }, d0 = ["value"], f0 = { class: "field" }, p0 = ["placeholder"], m0 = { class: "hint" }, h0 = { class: "actions" }, g0 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "ProductEditModal",
	props: {
		open: { type: Boolean },
		product: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = ju(), i = e, a = t, o = D(null), s = ee({
			name: "",
			description: "",
			defaultUnitCode: "C62",
			defaultUnitLabel: "",
			defaultTaxRateBp: 1900
		}), c = D("0,00");
		function l() {
			Fu(c.value) !== null && (c.value = Ru(zu(c.value)));
		}
		let u = L(() => i.product ? w("rechnungswerk", "Produkt bearbeiten") : w("rechnungswerk", "Produkt anlegen")), d = L(() => s.name.trim() !== "");
		j(() => i.open, (e) => {
			if (!e) return;
			let t = i.product;
			s.name = t?.name ?? "", s.description = t?.description ?? "", s.defaultUnitCode = t?.defaultUnitCode ?? "C62", s.defaultUnitLabel = t?.defaultUnitLabel ?? "", s.defaultTaxRateBp = t?.defaultTaxRateBp ?? 1900, c.value = Ru(t?.defaultPriceE4 ?? 0), Je(() => o.value?.focus());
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
		return (t, i) => e.open ? (Z(), N(H(Mt), {
			key: 0,
			name: u.value,
			onKeydown: i[7] ||= O((e) => H(Gs)(e, () => t.$emit("close")), ["esc"]),
			onClose: i[8] ||= (e) => t.$emit("close")
		}, {
			default: C(() => [R("div", r0, [
				R("h2", null, G(u.value), 1),
				R("label", i0, [R("span", null, G(H(w)("rechnungswerk", "Name")) + " *", 1), k(R("input", {
					ref_key: "nameInput",
					ref: o,
					"onUpdate:modelValue": i[0] ||= (e) => s.name = e,
					class: "input",
					type: "text"
				}, null, 512), [[I, s.name]])]),
				R("label", a0, [R("span", null, G(H(w)("rechnungswerk", "Beschreibung")), 1), k(R("textarea", {
					"onUpdate:modelValue": i[1] ||= (e) => s.description = e,
					class: "input",
					rows: "2"
				}, null, 512), [[I, s.description]])]),
				R("div", o0, [
					R("label", s0, [R("span", null, G(H(w)("rechnungswerk", "Einheit")), 1), k(R("select", {
						"onUpdate:modelValue": i[2] ||= (e) => s.defaultUnitCode = e,
						class: "input"
					}, [(Z(!0), V(E, null, X(H(pu), (e) => (Z(), V("option", {
						key: e,
						value: e
					}, G(H(w)("rechnungswerk", H(mu)[e])), 9, c0))), 128))], 512), [[Ce, s.defaultUnitCode]])]),
					R("label", l0, [R("span", null, G(H(w)("rechnungswerk", "Standard-Preis (€)")), 1), k(R("input", {
						"onUpdate:modelValue": i[3] ||= (e) => c.value = e,
						class: "input",
						type: "text",
						inputmode: "decimal",
						onBlur: l
					}, null, 544), [[I, c.value]])]),
					R("label", u0, [R("span", null, G(H(w)("rechnungswerk", "USt-Satz")), 1), k(R("select", {
						"onUpdate:modelValue": i[4] ||= (e) => s.defaultTaxRateBp = e,
						class: "input"
					}, [(Z(!0), V(E, null, X(H(r).rateOptions(s.defaultTaxRateBp), (e) => (Z(), V("option", {
						key: e.rateBp,
						value: e.rateBp
					}, G(H(Hu)(e.rateBp)), 9, d0))), 128))], 512), [[
						Ce,
						s.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])
				]),
				R("label", f0, [
					R("span", null, G(H(w)("rechnungswerk", "Eigene Einheit (optional)")), 1),
					k(R("input", {
						"onUpdate:modelValue": i[5] ||= (e) => s.defaultUnitLabel = e,
						class: "input",
						type: "text",
						maxlength: "64",
						placeholder: H(w)("rechnungswerk", "z. B. Personen, Sitzung")
					}, null, 8, p0), [[I, s.defaultUnitLabel]]),
					R("span", m0, G(H(w)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF. In der E-Rechnung wird die Einheit generisch (Stück) abgebildet, damit sie gültig bleibt.")), 1)
				]),
				R("div", h0, [J(H(B), { onClick: i[6] ||= (e) => t.$emit("close") }, {
					default: C(() => [K(G(H(w)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), J(H(B), {
					variant: "primary",
					disabled: e.saving || !d.value,
					onClick: f
				}, {
					default: C(() => [K(G(H(w)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : n("", !0);
	}
}), [["__scopeId", "data-v-03ba6684"]]), _0 = { class: "rw-view" }, v0 = { class: "rw-view__head" }, y0 = {
	key: 2,
	class: "rw-table-wrap"
}, b0 = { class: "rw-table" }, x0 = { class: "num" }, S0 = { class: "num" }, C0 = ["onClick"], w0 = {
	key: 0,
	class: "rw-muted"
}, T0 = { class: "num" }, E0 = { class: "num" }, D0 = { class: "rw-col-actions" }, O0 = { class: "rw-actions" }, k0 = /* @__PURE__ */ W({
	__name: "ProductsView",
	setup(e) {
		let t = Sm(), r = D(!1), i = D(null), a = D(null), o = D(""), s = (e) => mu[e] ?? e;
		function c(e, t) {
			let n = e.message ?? t;
			o.value = n, console.error("[rechnungswerk] products:", e);
		}
		Ie(() => {
			t.fetchAll().catch((e) => c(e, w("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function l() {
			i.value = null, r.value = !0;
		}
		function u(e) {
			i.value = e, r.value = !0;
		}
		async function d(e) {
			o.value = "";
			try {
				i.value ? await t.update(i.value.id, e) : await t.create(e), r.value = !1;
			} catch (e) {
				c(e, w("rechnungswerk", "Speichern fehlgeschlagen"));
			}
		}
		function f(e) {
			a.value = e;
		}
		async function p() {
			let e = a.value;
			if (a.value = null, e) {
				o.value = "";
				try {
					await t.remove(e.id);
				} catch (e) {
					c(e, w("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, c) => (Z(), V("div", _0, [
			R("div", v0, [R("h2", null, G(H(w)("rechnungswerk", "Produkte")), 1), J(H(B), {
				variant: "primary",
				onClick: l
			}, {
				icon: C(() => [J(Mc, { size: 20 })]),
				default: C(() => [K(" " + G(H(w)("rechnungswerk", "Produkt anlegen")), 1)]),
				_: 1
			})]),
			o.value ? (Z(), N(H($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : n("", !0),
			!H(t).loading && H(t).products.length === 0 ? (Z(), N(H(Rt), {
				key: 1,
				name: H(w)("rechnungswerk", "Noch keine Produkte"),
				description: H(w)("rechnungswerk", "Pflege wiederkehrende Leistungen, um sie schnell in Rechnungen zu übernehmen.")
			}, {
				icon: C(() => [J(lo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(t).products.length > 0 ? (Z(), V("div", y0, [R("table", b0, [R("thead", null, [R("tr", null, [
				R("th", null, G(H(w)("rechnungswerk", "Name")), 1),
				R("th", null, G(H(w)("rechnungswerk", "Einheit")), 1),
				R("th", x0, G(H(w)("rechnungswerk", "Preis")), 1),
				R("th", S0, G(H(w)("rechnungswerk", "USt")), 1),
				c[2] ||= R("th", { class: "num" }, null, -1)
			])]), R("tbody", null, [(Z(!0), V(E, null, X(H(t).products, (e) => (Z(), V("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => u(e)
			}, [
				R("td", null, [K(G(e.name) + " ", 1), e.description ? (Z(), V("div", w0, G(e.description), 1)) : n("", !0)]),
				R("td", null, G(e.defaultUnitLabel || H(w)("rechnungswerk", s(e.defaultUnitCode))), 1),
				R("td", T0, G(H(Bu)(e.defaultPriceE4)), 1),
				R("td", E0, G(H(Hu)(e.defaultTaxRateBp)), 1),
				R("td", D0, [R("div", O0, [J(H(B), {
					variant: "tertiary",
					"aria-label": H(w)("rechnungswerk", "Löschen"),
					title: H(w)("rechnungswerk", "Löschen"),
					onClick: q((t) => f(e), ["stop"])
				}, {
					icon: C(() => [J(Fd, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, C0))), 128))])])])) : n("", !0),
			J(g0, {
				open: r.value,
				product: i.value,
				saving: H(t).loading,
				onClose: c[0] ||= (e) => r.value = !1,
				onSave: d
			}, null, 8, [
				"open",
				"product",
				"saving"
			]),
			J(kp, {
				open: a.value !== null,
				name: H(w)("rechnungswerk", "Produkt löschen"),
				message: a.value ? H(w)("rechnungswerk", "„{name}“ wirklich löschen?", { name: a.value.name }) : "",
				confirmLabel: H(w)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: c[1] ||= (e) => a.value = null,
				onConfirm: p
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), A0 = {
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
}, j0 = ["aria-hidden", "aria-label"], M0 = [
	"fill",
	"width",
	"height"
], N0 = { key: 0 };
function P0(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon star-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", N0, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z" }, null, -1)], 8, M0))], 16, j0);
}
var F0 = /*#__PURE__*/ Q(A0, [["render", P0]]), I0 = { class: "snippet-modal" }, L0 = { class: "field" }, R0 = ["placeholder"], z0 = { class: "field-row" }, B0 = { class: "field" }, V0 = ["value"], H0 = { class: "field" }, U0 = ["value"], W0 = { class: "field" }, G0 = { class: "hint" }, K0 = { class: "actions" }, q0 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "TextSnippetEditModal",
	props: {
		open: { type: Boolean },
		snippet: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = ["invoice", "quote"], i = ["opening", "closing"], a = e, o = t, s = D(null), c = ee({
			label: "",
			docType: "invoice",
			slot: "opening",
			content: "",
			isDefault: !1
		}), l = L(() => a.snippet ? w("rechnungswerk", "Textbaustein bearbeiten") : w("rechnungswerk", "Textbaustein anlegen")), u = L(() => c.label.trim() !== "");
		j(() => a.open, (e) => {
			if (!e) return;
			let t = a.snippet;
			c.label = t?.label ?? "", c.docType = t?.docType ?? "invoice", c.slot = t?.slot ?? "opening", c.content = t?.content ?? "", c.isDefault = t?.isDefault ?? !1, Je(() => s.value?.focus());
		}, { immediate: !0 });
		function d() {
			u.value && o("save", {
				label: c.label.trim(),
				docType: c.docType,
				slot: c.slot,
				content: c.content.trim() === "" ? null : c.content,
				isDefault: c.isDefault
			});
		}
		return (t, a) => e.open ? (Z(), N(H(Mt), {
			key: 0,
			name: l.value,
			onKeydown: a[6] ||= O((e) => H(Gs)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[7] ||= (e) => t.$emit("close")
		}, {
			default: C(() => [R("div", I0, [
				R("h2", null, G(l.value), 1),
				R("label", L0, [R("span", null, G(H(w)("rechnungswerk", "Name")) + " *", 1), k(R("input", {
					ref_key: "nameInput",
					ref: s,
					"onUpdate:modelValue": a[0] ||= (e) => c.label = e,
					class: "input",
					type: "text",
					placeholder: H(w)("rechnungswerk", "z. B. Neukunde, Mahnfreundlich")
				}, null, 8, R0), [[I, c.label]])]),
				R("div", z0, [R("label", B0, [R("span", null, G(H(w)("rechnungswerk", "Dokument")), 1), k(R("select", {
					"onUpdate:modelValue": a[1] ||= (e) => c.docType = e,
					class: "input"
				}, [(Z(), V(E, null, X(r, (e) => R("option", {
					key: e,
					value: e
				}, G(H(w)("rechnungswerk", H(_u)[e])), 9, V0)), 64))], 512), [[Ce, c.docType]])]), R("label", H0, [R("span", null, G(H(w)("rechnungswerk", "Textbereich")), 1), k(R("select", {
					"onUpdate:modelValue": a[2] ||= (e) => c.slot = e,
					class: "input"
				}, [(Z(), V(E, null, X(i, (e) => R("option", {
					key: e,
					value: e
				}, G(H(w)("rechnungswerk", H(vu)[e])), 9, U0)), 64))], 512), [[Ce, c.slot]])])]),
				R("label", W0, [R("span", null, G(H(w)("rechnungswerk", "Text")), 1), k(R("textarea", {
					"onUpdate:modelValue": a[3] ||= (e) => c.content = e,
					class: "input",
					rows: "6"
				}, null, 512), [[I, c.content]])]),
				J(H(_t), {
					modelValue: c.isDefault,
					"onUpdate:modelValue": a[4] ||= (e) => c.isDefault = e
				}, {
					default: C(() => [K(G(H(w)("rechnungswerk", "Als Standard für neue Dokumente verwenden")), 1)]),
					_: 1
				}, 8, ["modelValue"]),
				R("p", G0, G(H(w)("rechnungswerk", "Der Standard-Baustein füllt neue Dokumente dieses Typs automatisch vor. Je Dokument und Textbereich gibt es genau einen Standard.")), 1),
				R("div", K0, [J(H(B), { onClick: a[5] ||= (e) => t.$emit("close") }, {
					default: C(() => [K(G(H(w)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), J(H(B), {
					variant: "primary",
					disabled: e.saving || !u.value,
					onClick: d
				}, {
					default: C(() => [K(G(H(w)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : n("", !0);
	}
}), [["__scopeId", "data-v-b60fbea6"]]), J0 = { class: "rw-view" }, Y0 = { class: "rw-view__head" }, X0 = { class: "rw-muted rw-intro" }, Z0 = {
	key: 2,
	class: "rw-snippet-groups"
}, Q0 = { class: "rw-snippet-group__head" }, $0 = { class: "rw-table-wrap" }, ev = { class: "rw-table" }, tv = ["onClick"], nv = {
	key: 0,
	class: "rw-muted rw-snippet-content"
}, rv = { class: "rw-snippet-actions" }, iv = { class: "rw-actions" }, av = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "TextSnippetsView",
	setup(e) {
		let t = Om(), r = ["invoice", "quote"], i = ["opening", "closing"], a = L(() => {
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
		}), o = D(!1), s = D(null), c = D(null), l = D("");
		function u(e, t) {
			let n = e.message ?? t;
			l.value = n, console.error("[rechnungswerk] text-snippets:", e);
		}
		Ie(() => {
			t.fetchAll().catch((e) => u(e, w("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function d() {
			s.value = null, o.value = !0;
		}
		function f(e) {
			s.value = e, o.value = !0;
		}
		async function p(e) {
			if (!e.isDefault) {
				l.value = "";
				try {
					await t.update(e.id, { isDefault: !0 });
				} catch (e) {
					u(e, w("rechnungswerk", "Speichern fehlgeschlagen"));
				}
			}
		}
		async function m(e) {
			l.value = "";
			try {
				s.value ? await t.update(s.value.id, e) : await t.create(e), o.value = !1;
			} catch (e) {
				u(e, w("rechnungswerk", "Speichern fehlgeschlagen"));
			}
		}
		function h(e) {
			c.value = e;
		}
		async function g() {
			let e = c.value;
			if (c.value = null, e) {
				l.value = "";
				try {
					await t.remove(e.id);
				} catch (e) {
					u(e, w("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, r) => (Z(), V("div", J0, [
			R("div", Y0, [R("h2", null, G(H(w)("rechnungswerk", "Textbausteine")), 1), J(H(B), {
				variant: "primary",
				onClick: d
			}, {
				icon: C(() => [J(Mc, { size: 20 })]),
				default: C(() => [K(" " + G(H(w)("rechnungswerk", "Textbaustein anlegen")), 1)]),
				_: 1
			})]),
			R("p", X0, G(H(w)("rechnungswerk", "Pflege wiederverwendbare Anrede-/Einleitungs- und Schlusstexte – getrennt für Rechnungen und Angebote. Beim Anlegen eines Dokuments füllt der jeweilige Standard-Baustein die Texte vor; weitere Bausteine lassen sich im Editor per Klick einfügen.")), 1),
			l.value ? (Z(), N(H($), {
				key: 0,
				type: "error",
				text: l.value
			}, null, 8, ["text"])) : n("", !0),
			!H(t).loading && H(t).snippets.length === 0 ? (Z(), N(H(Rt), {
				key: 1,
				name: H(w)("rechnungswerk", "Noch keine Textbausteine"),
				description: H(w)("rechnungswerk", "Lege wiederkehrende Einleitungs- und Schlusstexte an, um sie schnell in Dokumente zu übernehmen.")
			}, {
				icon: C(() => [J(go, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(t).snippets.length > 0 ? (Z(), V("div", Z0, [(Z(!0), V(E, null, X(a.value, (e) => (Z(), V("section", {
				key: e.key,
				class: "rw-snippet-group"
			}, [R("h3", Q0, [
				K(G(H(w)("rechnungswerk", H(_u)[e.docType])) + " ", 1),
				r[2] ||= R("span", { class: "rw-snippet-group__sep" }, "–", -1),
				K(" " + G(H(w)("rechnungswerk", H(vu)[e.slot])), 1)
			]), R("div", $0, [R("table", ev, [R("tbody", null, [(Z(!0), V(E, null, X(e.items, (e) => (Z(), V("tr", {
				key: e.id,
				class: "rw-row-clickable rw-snippet-row",
				onClick: (t) => f(e)
			}, [R("td", null, [R("strong", null, G(e.label), 1), e.content ? (Z(), V("div", nv, G(e.content), 1)) : n("", !0)]), R("td", rv, [R("div", iv, [J(H(B), {
				variant: "tertiary",
				"aria-label": e.isDefault ? H(w)("rechnungswerk", "Standard-Vorlage") : H(w)("rechnungswerk", "Als Standard festlegen"),
				title: e.isDefault ? H(w)("rechnungswerk", "Standard-Vorlage") : H(w)("rechnungswerk", "Als Standard festlegen"),
				onClick: q((t) => p(e), ["stop"])
			}, {
				icon: C(() => [e.isDefault ? (Z(), N(Os, {
					key: 0,
					size: 20,
					class: "rw-star rw-star--active"
				})) : (Z(), N(F0, {
					key: 1,
					size: 20,
					class: "rw-star"
				}))]),
				_: 2
			}, 1032, [
				"aria-label",
				"title",
				"onClick"
			]), J(H(B), {
				variant: "tertiary",
				"aria-label": H(w)("rechnungswerk", "Löschen"),
				title: H(w)("rechnungswerk", "Löschen"),
				onClick: q((t) => h(e), ["stop"])
			}, {
				icon: C(() => [J(Fd, { size: 20 })]),
				_: 1
			}, 8, [
				"aria-label",
				"title",
				"onClick"
			])])])], 8, tv))), 128))])])])]))), 128))])) : n("", !0),
			J(q0, {
				open: o.value,
				snippet: s.value,
				saving: H(t).loading,
				onClose: r[0] ||= (e) => o.value = !1,
				onSave: m
			}, null, 8, [
				"open",
				"snippet",
				"saving"
			]),
			J(kp, {
				open: c.value !== null,
				name: H(w)("rechnungswerk", "Textbaustein löschen"),
				message: c.value ? H(w)("rechnungswerk", "„{name}“ wirklich löschen?", { name: c.value.label }) : "",
				confirmLabel: H(w)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: r[1] ||= (e) => c.value = null,
				onConfirm: g
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-c438c8e2"]]), ov = {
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
}, sv = ["aria-hidden", "aria-label"], cv = [
	"fill",
	"width",
	"height"
], lv = { key: 0 };
function uv(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon account-arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", lv, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14" }, null, -1)], 8, cv))], 16, sv);
}
var dv = /*#__PURE__*/ Q(ov, [["render", uv]]), fv = { class: "customer-modal" }, pv = { class: "form-section" }, mv = { class: "row" }, hv = { class: "field" }, gv = { class: "field" }, _v = { class: "row" }, vv = { class: "field" }, yv = { class: "field" }, bv = { class: "hint" }, xv = { class: "form-section" }, Sv = { class: "field" }, Cv = ["placeholder"], wv = { class: "hint" }, Tv = { class: "field" }, Ev = { class: "row" }, Dv = { class: "field" }, Ov = { class: "field" }, kv = { class: "row" }, Av = { class: "field" }, jv = { class: "form-section" }, Mv = { class: "row" }, Nv = { class: "field" }, Pv = { class: "field" }, Fv = { class: "field" }, Iv = { class: "form-section" }, Lv = { class: "field" }, Rv = { class: "row" }, zv = { class: "field" }, Bv = { class: "field" }, Vv = { class: "field" }, Hv = { class: "form-section" }, Uv = { class: "row" }, Wv = { class: "field" }, Gv = { class: "field" }, Kv = { value: "" }, qv = ["value"], Jv = { class: "field" }, Yv = { class: "actions" }, Xv = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
		let r = ju(), i = e, a = t, o = D(null), s = () => ({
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
		}), c = ee(s()), l = D(""), u = D(""), d = L(() => i.customer ? w("rechnungswerk", "Kunde bearbeiten") : w("rechnungswerk", "Kunde anlegen")), f = L(() => {
			let e = c.customerNumber.trim().toLowerCase();
			return e !== "" && (i.takenNumbers ?? []).includes(e);
		}), p = L(() => c.customerNumber.trim() !== "" && c.name.trim() !== "" && !f.value);
		j(() => i.open, (e) => {
			if (!e) return;
			let t = i.customer;
			Object.assign(c, s()), t ? (c.customerNumber = t.customerNumber ?? "", c.name = t.name ?? "", c.vatId = t.vatId ?? "", c.supplierNumber = t.supplierNumber ?? "", c.addressAddition = t.addressAddition ?? "", c.address = t.address ?? "", c.postalCode = t.postalCode ?? "", c.city = t.city ?? "", c.country = t.country ?? "DE", c.contactPerson = t.contactPerson ?? "", c.phone = t.phone ?? "", c.email = t.email ?? "", c.bankAccountHolder = t.bankAccountHolder ?? "", c.iban = t.iban ?? "", c.bic = t.bic ?? "", c.bankName = t.bankName ?? "", c.note = t.note ?? "", l.value = t.defaultPaymentTermDays == null ? "" : String(t.defaultPaymentTermDays), u.value = t.defaultTaxRateBp == null ? "" : String(t.defaultTaxRateBp)) : i.prefill && Object.assign(c, {
				...s(),
				...m(i.prefill)
			}), Je(() => o.value?.focus());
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
		return (t, i) => e.open ? (Z(), N(H(Mt), {
			key: 0,
			name: d.value,
			onKeydown: i[20] ||= O((e) => H(Gs)(e, () => t.$emit("close")), ["esc"]),
			onClose: i[21] ||= (e) => t.$emit("close")
		}, {
			default: C(() => [R("div", fv, [
				R("h2", null, G(d.value), 1),
				R("div", pv, [
					R("h3", null, G(H(w)("rechnungswerk", "Stammdaten")), 1),
					R("div", mv, [R("label", hv, [R("span", null, G(H(w)("rechnungswerk", "Kundennr.")) + " *", 1), k(R("input", {
						ref_key: "numberInput",
						ref: o,
						"onUpdate:modelValue": i[0] ||= (e) => c.customerNumber = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.customerNumber]])]), R("label", gv, [R("span", null, G(H(w)("rechnungswerk", "Name / Firma")) + " *", 1), k(R("input", {
						"onUpdate:modelValue": i[1] ||= (e) => c.name = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.name]])])]),
					f.value ? (Z(), N(H($), {
						key: 0,
						type: "error",
						text: H(w)("rechnungswerk", "Die Kundennummer {number} ist bereits vergeben. Bitte eine andere wählen.", { number: c.customerNumber.trim() })
					}, null, 8, ["text"])) : n("", !0),
					R("div", _v, [R("label", vv, [R("span", null, G(H(w)("rechnungswerk", "USt-IdNr.")), 1), k(R("input", {
						"onUpdate:modelValue": i[2] ||= (e) => c.vatId = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.vatId]])]), R("label", yv, [
						R("span", null, G(H(w)("rechnungswerk", "Lieferantennummer")), 1),
						k(R("input", {
							"onUpdate:modelValue": i[3] ||= (e) => c.supplierNumber = e,
							class: "input",
							type: "text"
						}, null, 512), [[I, c.supplierNumber]]),
						R("span", bv, G(H(w)("rechnungswerk", "Die Nummer, unter der dieser Kunde uns als Lieferanten führt. Erscheint auf Rechnung und Angebot und in der E-Rechnung.")), 1)
					])])
				]),
				R("div", xv, [
					R("h3", null, G(H(w)("rechnungswerk", "Anschrift")), 1),
					R("label", Sv, [
						R("span", null, G(H(w)("rechnungswerk", "Adresszusatz")), 1),
						k(R("input", {
							"onUpdate:modelValue": i[4] ||= (e) => c.addressAddition = e,
							class: "input",
							type: "text",
							placeholder: H(w)("rechnungswerk", "z. Hd. Frau Meyer, Gebäude B, c/o\xA0…")
						}, null, 8, Cv), [[I, c.addressAddition]]),
						R("span", wv, G(H(w)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					]),
					R("label", Tv, [R("span", null, G(H(w)("rechnungswerk", "Straße & Hausnummer")), 1), k(R("input", {
						"onUpdate:modelValue": i[5] ||= (e) => c.address = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.address]])]),
					R("div", Ev, [R("label", Dv, [R("span", null, G(H(w)("rechnungswerk", "PLZ")), 1), k(R("input", {
						"onUpdate:modelValue": i[6] ||= (e) => c.postalCode = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.postalCode]])]), R("label", Ov, [R("span", null, G(H(w)("rechnungswerk", "Ort")), 1), k(R("input", {
						"onUpdate:modelValue": i[7] ||= (e) => c.city = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.city]])])]),
					R("div", kv, [R("label", Av, [R("span", null, G(H(w)("rechnungswerk", "Land")), 1), J(Ef, {
						modelValue: c.country,
						"onUpdate:modelValue": i[8] ||= (e) => c.country = e,
						selectClass: "input"
					}, null, 8, ["modelValue"])])])
				]),
				R("div", jv, [
					R("h3", null, G(H(w)("rechnungswerk", "Ansprechpartner & Kontakt")), 1),
					R("div", Mv, [R("label", Nv, [R("span", null, G(H(w)("rechnungswerk", "Ansprechpartner")), 1), k(R("input", {
						"onUpdate:modelValue": i[9] ||= (e) => c.contactPerson = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.contactPerson]])]), R("label", Pv, [R("span", null, G(H(w)("rechnungswerk", "Telefon")), 1), k(R("input", {
						"onUpdate:modelValue": i[10] ||= (e) => c.phone = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.phone]])])]),
					R("label", Fv, [R("span", null, G(H(w)("rechnungswerk", "E-Mail (für Rechnungsversand)")), 1), k(R("input", {
						"onUpdate:modelValue": i[11] ||= (e) => c.email = e,
						class: "input",
						type: "email"
					}, null, 512), [[I, c.email]])])
				]),
				R("div", Iv, [
					R("h3", null, G(H(w)("rechnungswerk", "Bankverbindung")), 1),
					R("label", Lv, [R("span", null, G(H(w)("rechnungswerk", "Kontoinhaber")), 1), k(R("input", {
						"onUpdate:modelValue": i[12] ||= (e) => c.bankAccountHolder = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.bankAccountHolder]])]),
					R("div", Rv, [R("label", zv, [R("span", null, G(H(w)("rechnungswerk", "IBAN")), 1), k(R("input", {
						"onUpdate:modelValue": i[13] ||= (e) => c.iban = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.iban]])]), R("label", Bv, [R("span", null, G(H(w)("rechnungswerk", "BIC")), 1), k(R("input", {
						"onUpdate:modelValue": i[14] ||= (e) => c.bic = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.bic]])])]),
					R("label", Vv, [R("span", null, G(H(w)("rechnungswerk", "Bank")), 1), k(R("input", {
						"onUpdate:modelValue": i[15] ||= (e) => c.bankName = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, c.bankName]])])
				]),
				R("div", Hv, [
					R("h3", null, G(H(w)("rechnungswerk", "Vorgaben für neue Rechnungen")), 1),
					R("div", Uv, [R("label", Wv, [R("span", null, G(H(w)("rechnungswerk", "Zahlungsziel (Tage)")), 1), k(R("input", {
						"onUpdate:modelValue": i[16] ||= (e) => l.value = e,
						class: "input",
						type: "number",
						min: "0",
						inputmode: "numeric"
					}, null, 512), [[I, l.value]])]), R("label", Gv, [R("span", null, G(H(w)("rechnungswerk", "Standard-Steuersatz")), 1), k(R("select", {
						"onUpdate:modelValue": i[17] ||= (e) => u.value = e,
						class: "input"
					}, [R("option", Kv, G(H(w)("rechnungswerk", "— keine Vorgabe —")), 1), (Z(!0), V(E, null, X(H(r).rateOptions(u.value === "" ? null : Number(u.value)), (e) => (Z(), V("option", {
						key: e.rateBp,
						value: String(e.rateBp)
					}, G(H(Hu)(e.rateBp)), 9, qv))), 128))], 512), [[Ce, u.value]])])]),
					R("label", Jv, [R("span", null, G(H(w)("rechnungswerk", "Notiz (intern, nicht auf der Rechnung)")), 1), k(R("textarea", {
						"onUpdate:modelValue": i[18] ||= (e) => c.note = e,
						class: "input",
						rows: "2"
					}, null, 512), [[I, c.note]])])
				]),
				R("div", Yv, [J(H(B), { onClick: i[19] ||= (e) => t.$emit("close") }, {
					default: C(() => [K(G(H(w)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), J(H(B), {
					variant: "primary",
					disabled: e.saving || !p.value,
					onClick: g
				}, {
					default: C(() => [K(G(H(w)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : n("", !0);
	}
}), [["__scopeId", "data-v-63e0786b"]]), Zv = { class: "rw-view" }, Qv = { class: "rw-view__head" }, $v = { class: "rw-view__actions" }, ey = {
	key: 2,
	class: "rw-table-wrap"
}, ty = { class: "rw-table" }, ny = ["onClick"], ry = { class: "rw-muted" }, iy = {
	key: 0,
	class: "rw-muted"
}, ay = { class: "rw-col-actions" }, oy = { class: "rw-actions" }, sy = { class: "rw-import" }, cy = { class: "rw-muted" }, ly = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "CustomersView",
	setup(e) {
		let t = jf(), r = D(!1), i = D(null), a = D(null), o = D(null), s = D(!1), c = D(""), l = D(""), u = D(!1), d = L(() => t.customers.filter((e) => e.id !== i.value?.id).map((e) => e.customerNumber.trim().toLowerCase()));
		function f(e, t) {
			l.value = e.message ?? t, console.error("[rechnungswerk] customers:", e);
		}
		Ie(() => {
			t.fetchAll().catch((e) => f(e, w("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function p() {
			i.value = null, a.value = null, r.value = !0;
		}
		function m(e) {
			i.value = e, a.value = null, r.value = !0;
		}
		function h() {
			c.value = "", s.value = !0;
		}
		function g(e) {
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
		async function _(e) {
			l.value = "", u.value = !0;
			try {
				i.value ? await t.update(i.value.id, e) : await t.create(e), r.value = !1, a.value = null;
			} catch (e) {
				f(e, w("rechnungswerk", "Speichern fehlgeschlagen"));
			} finally {
				u.value = !1;
			}
		}
		function v(e) {
			o.value = e;
		}
		async function y() {
			let e = o.value;
			if (o.value = null, e) {
				l.value = "";
				try {
					await t.remove(e.id);
				} catch (e) {
					f(e, w("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, f) => (Z(), V("div", Zv, [
			R("div", Qv, [R("h2", null, G(H(w)("rechnungswerk", "Kunden")), 1), R("div", $v, [J(H(B), { onClick: h }, {
				icon: C(() => [J(dv, { size: 20 })]),
				default: C(() => [K(" " + G(H(w)("rechnungswerk", "Aus Kontakten importieren")), 1)]),
				_: 1
			}), J(H(B), {
				variant: "primary",
				onClick: p
			}, {
				icon: C(() => [J(Mc, { size: 20 })]),
				default: C(() => [K(" " + G(H(w)("rechnungswerk", "Neuer Kunde")), 1)]),
				_: 1
			})])]),
			l.value ? (Z(), N(H($), {
				key: 0,
				type: "error",
				text: l.value
			}, null, 8, ["text"])) : n("", !0),
			!H(t).loading && H(t).customers.length === 0 ? (Z(), N(H(Rt), {
				key: 1,
				name: H(w)("rechnungswerk", "Noch keine Kunden"),
				description: H(w)("rechnungswerk", "Lege Kunden an oder übernimm sie aus deinen Nextcloud-Kontakten, um sie schnell in Rechnungen auszuwählen.")
			}, {
				icon: C(() => [J(ro, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(t).customers.length > 0 ? (Z(), V("div", ey, [R("table", ty, [R("thead", null, [R("tr", null, [
				R("th", null, G(H(w)("rechnungswerk", "Kundennr.")), 1),
				R("th", null, G(H(w)("rechnungswerk", "Kunde")), 1),
				R("th", null, G(H(w)("rechnungswerk", "Ort")), 1),
				f[5] ||= R("th", { class: "num" }, null, -1)
			])]), R("tbody", null, [(Z(!0), V(E, null, X(H(t).customers, (e) => (Z(), V("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => m(e)
			}, [
				R("td", ry, G(e.customerNumber), 1),
				R("td", null, [K(G(e.name) + " ", 1), e.contactPerson || e.vatId ? (Z(), V("div", iy, G([e.contactPerson, e.vatId].filter(Boolean).join(" · ")), 1)) : n("", !0)]),
				R("td", null, G([e.postalCode, e.city].filter(Boolean).join(" ")), 1),
				R("td", ay, [R("div", oy, [J(H(B), {
					variant: "tertiary",
					"aria-label": H(w)("rechnungswerk", "Löschen"),
					title: H(w)("rechnungswerk", "Löschen"),
					onClick: q((t) => v(e), ["stop"])
				}, {
					icon: C(() => [J(Fd, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, ny))), 128))])])])) : n("", !0),
			J(Xv, {
				open: r.value,
				customer: i.value,
				saving: u.value,
				takenNumbers: d.value,
				prefill: a.value,
				onClose: f[0] ||= (e) => r.value = !1,
				onSave: _
			}, null, 8, [
				"open",
				"customer",
				"saving",
				"takenNumbers",
				"prefill"
			]),
			s.value ? (Z(), N(H(Mt), {
				key: 3,
				name: H(w)("rechnungswerk", "Aus Nextcloud-Kontakten übernehmen"),
				onKeydown: f[2] ||= O((e) => H(Gs)(e, () => s.value = !1), ["esc"]),
				onClose: f[3] ||= (e) => s.value = !1
			}, {
				default: C(() => [R("div", sy, [R("p", cy, G(H(w)("rechnungswerk", "Einmaliger Import als Kopie – danach ist der Kunde unabhängig in RechnungsWerk. Kein automatischer Abgleich.")), 1), J(bf, {
					modelValue: c.value,
					"onUpdate:modelValue": f[1] ||= (e) => c.value = e,
					onSelect: g
				}, null, 8, ["modelValue"])])]),
				_: 1
			}, 8, ["name"])) : n("", !0),
			J(kp, {
				open: o.value !== null,
				name: H(w)("rechnungswerk", "Kunde löschen"),
				message: o.value ? H(w)("rechnungswerk", "„{name}“ wirklich löschen?", { name: o.value.name }) : "",
				confirmLabel: H(w)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: f[4] ||= (e) => o.value = null,
				onConfirm: y
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-1eff74a5"]]), uy = {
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
}, dy = ["aria-hidden", "aria-label"], fy = [
	"fill",
	"width",
	"height"
], py = { key: 0 };
function my(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon content-save-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", py, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z" }, null, -1)], 8, fy))], 16, dy);
}
var hy = /*#__PURE__*/ Q(uy, [["render", my]]), gy = {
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
}, _y = ["aria-hidden", "aria-label"], vy = [
	"fill",
	"width",
	"height"
], yy = { key: 0 };
function by(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", yy, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" }, null, -1)], 8, vy))], 16, _y);
}
var xy = /*#__PURE__*/ Q(gy, [["render", by]]), Sy = {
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
}, Cy = ["aria-hidden", "aria-label"], wy = [
	"fill",
	"width",
	"height"
], Ty = { key: 0 };
function Ey(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon card-account-details-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", Ty, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M2,3H22C23.05,3 24,3.95 24,5V19C24,20.05 23.05,21 22,21H2C0.95,21 0,20.05 0,19V5C0,3.95 0.95,3 2,3M14,6V7H22V6H14M14,8V9H21.5L22,9V8H14M14,10V11H21V10H14M8,13.91C6,13.91 2,15 2,17V18H14V17C14,15 10,13.91 8,13.91M8,6A3,3 0 0,0 5,9A3,3 0 0,0 8,12A3,3 0 0,0 11,9A3,3 0 0,0 8,6Z" }, null, -1)], 8, wy))], 16, Cy);
}
var Dy = /*#__PURE__*/ Q(Sy, [["render", Ey]]), Oy = {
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
}, ky = ["aria-hidden", "aria-label"], Ay = [
	"fill",
	"width",
	"height"
], jy = { key: 0 };
function My(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon robot-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", jy, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M17.5 15.5C17.5 16.61 16.61 17.5 15.5 17.5S13.5 16.61 13.5 15.5 14.4 13.5 15.5 13.5 17.5 14.4 17.5 15.5M8.5 13.5C7.4 13.5 6.5 14.4 6.5 15.5S7.4 17.5 8.5 17.5 10.5 16.61 10.5 15.5 9.61 13.5 8.5 13.5M23 15V18C23 18.55 22.55 19 22 19H21V20C21 21.11 20.11 22 19 22H5C3.9 22 3 21.11 3 20V19H2C1.45 19 1 18.55 1 18V15C1 14.45 1.45 14 2 14H3C3 10.13 6.13 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2S14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C17.87 7 21 10.13 21 14H22C22.55 14 23 14.45 23 15M21 16H19V14C19 11.24 16.76 9 14 9H10C7.24 9 5 11.24 5 14V16H3V17H5V20H19V17H21V16Z" }, null, -1)], 8, Ay))], 16, ky);
}
var Ny = /*#__PURE__*/ Q(Oy, [["render", My]]), Py = ["aria-label"], Fy = { class: "rw-subnav__group" }, Iy = ["aria-current", "onClick"], Ly = /* @__PURE__ */ W({
	__name: "RwSettingsNav",
	props: {
		groups: {},
		modelValue: {},
		ariaLabel: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = t;
		return (t, r) => (Z(), V("nav", {
			class: "rw-subnav",
			"aria-label": e.ariaLabel || H(w)("rechnungswerk", "Bereiche")
		}, [(Z(!0), V(E, null, X(e.groups, (t) => (Z(), V(E, { key: t.label }, [R("div", Fy, G(t.label), 1), (Z(!0), V(E, null, X(t.items, (t) => (Z(), V("button", {
			key: t.key,
			type: "button",
			class: Y(["rw-subnav__item", { "rw-subnav__item--active": e.modelValue === t.key }]),
			"aria-current": e.modelValue === t.key ? "page" : void 0,
			onClick: (e) => n("update:modelValue", t.key)
		}, [(Z(), N(ye(t.icon), { size: 18 })), K(" " + G(t.label), 1)], 10, Iy))), 128))], 64))), 128))], 8, Py));
	}
});
// node_modules/@nextcloud/vue/dist/functions/dialog/index.mjs
function Ry(e, t = {}, n = {}) {
	let { container: r } = n;
	"container" in t && typeof t.container == "string" && (r ??= t.container);
	let i = (typeof r == "string" && document.querySelector(r) || document.body).appendChild(document.createElement("div"));
	return new Promise((n, r) => {
		let a = Ee(e, {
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
var zy = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-move\" viewBox=\"0 0 24 24\"><path d=\"M14,18V15H10V11H14V8L19,13M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z\" /></svg>", By = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-multiple\" viewBox=\"0 0 24 24\"><path d=\"M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z\" /></svg>", Vy = class extends Error {}, Hy = class {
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
		let { default: e } = await import("./FilePicker-qWi4RBGN-DZzMrH6O.chunk.mjs"), t = await Ry(e, {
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
		if (!Array.isArray(t) || t.length === 0) throw new Vy("FilePicker: No nodes selected");
		return t;
	}
	async pick() {
		let e = await this.pickNodes();
		return this.multiSelect ? e.map((e) => e.path) : e[0]?.path ?? "/";
	}
}, Uy = class {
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
		return typeof this.buttons == "function" && (He.warn("FilePicker buttons were set to factory, now overwritten with button object."), this.buttons = []), this.buttons.push(e), this;
	}
	setButtonFactory(e) {
		return this.buttons = e, this;
	}
	setType(e) {
		return this.buttons = (t, n) => {
			let r = [], i = t[0]?.displayname || St(n);
			if (e === 1) {
				let e = qe("Choose");
				t.length === 1 ? e = qe("Choose {file}", { file: i }) : this.multiSelect && (e = ot("Choose %n file", "Choose %n files", t.length)), r.push({
					callback: () => {},
					label: e,
					variant: "primary"
				});
			}
			return (e === 4 || e === 3) && r.push({
				callback: () => {},
				label: i ? qe("Copy to {target}", { target: i }) : qe("Copy"),
				icon: By,
				variant: e === 3 ? "primary" : "secondary"
			}), (e === 4 || e === 2) && r.push({
				callback: () => {},
				label: i ? qe("Move to {target}", { target: i }) : qe("Move"),
				icon: zy,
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
		return new Hy(this.title, this.multiSelect, this.mimeTypeFilter, this.directoriesAllowed, this.noMenu, this.buttons, this.path, this.filter, this.canPick, this.container, this.disabledNavigation);
	}
};
function Wy(e) {
	return new Uy(e);
}
// src/utils/passwordConfirmation.ts
var Gy = class extends Error {
	constructor() {
		super(w("rechnungswerk", "Die Passwortbestätigung wurde abgebrochen.")), this.name = "PasswordConfirmationCancelled";
	}
};
async function Ky() {
	let e = globalThis.OC?.PasswordConfirmation;
	e?.requirePasswordConfirmation !== void 0 && await new Promise((t, n) => {
		e.requirePasswordConfirmation(t, {}, () => n(new Gy()));
	});
}
// src/api/mcpKeys.ts
var qy = P("/apps/rechnungswerk/api/v1/mcp/keys"), Jy = {
	async list() {
		return (await Fe.get(qy)).data;
	},
	async create(e, t) {
		return await Ky(), (await Fe.post(qy, {
			name: e,
			readOnly: t
		})).data;
	},
	async revoke(e) {
		await Fe.delete(`${qy}/${e}`);
	}
};
// src/utils/mcpUi.ts
async function Yy(e) {
	try {
		await navigator.clipboard.writeText(e), Ge(w("rechnungswerk", "In die Zwischenablage kopiert"));
	} catch {
		kt(w("rechnungswerk", "Kopieren nicht möglich, bitte manuell markieren"));
	}
}
function Xy(e) {
	return e == null ? "" : (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString(M(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
	});
}
// src/components/WerkPlusUnlockLink.vue?vue&type=script&setup=true&lang.ts
var Zy = ["href"], Qy = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "WerkPlusUnlockLink",
	setup(e) {
		let t = Ks().buy;
		return (e, r) => H(t) ? (Z(), V("a", {
			key: 0,
			class: "rw-werkplus-unlock",
			href: H(t),
			target: "_blank",
			rel: "noopener noreferrer"
		}, G(H(w)("rechnungswerk", "Mit WerkPlus freischalten")), 9, Zy)) : n("", !0);
	}
}), [["__scopeId", "data-v-08e4816d"]]), $y = { class: "mcp-keys" }, e2 = { class: "mcp-keys__hint" }, t2 = { class: "mcp-keys__block" }, n2 = {
	class: "mcp-keys__label",
	for: "mcp-keys-url"
}, r2 = { class: "mcp-keys__row" }, i2 = { class: "mcp-keys__subheading" }, a2 = { class: "mcp-keys__row" }, o2 = { class: "mcp-keys__block" }, s2 = {
	class: "mcp-keys__label",
	for: "mcp-keys-name"
}, c2 = { class: "mcp-keys__hint" }, l2 = { class: "mcp-keys__subheading" }, u2 = {
	key: 4,
	class: "mcp-keys__hint"
}, d2 = {
	key: 5,
	class: "mcp-keys__scroll"
}, f2 = { class: "mcp-keys__table" }, p2 = { scope: "col" }, m2 = { scope: "col" }, h2 = { scope: "col" }, g2 = { scope: "col" }, _2 = { class: "hidden-visually" }, v2 = { scope: "row" }, y2 = { class: "mcp-keys__sub" }, b2 = { class: "mcp-keys__sub" }, x2 = {
	key: 0,
	class: "mcp-keys__expired"
}, S2 = { class: "mcp-keys__hint" }, C2 = { class: "mcp-keys__subheading" }, w2 = { class: "mcp-keys__hint" }, T2 = { class: "mcp-keys__code" }, E2 = { class: "mcp-keys__code" }, D2 = { class: "mcp-keys__hint" }, O2 = { key: 0 }, k2 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "McpKeysSettings",
	setup(e) {
		let t = D(null), r = D(!1), i = D(""), a = D(""), o = D(""), s = D(!1), c = D(""), l = D(null), u = L(() => w("rechnungswerk", "DEIN_SCHLÜSSEL")), d = L(() => `claude mcp add --transport http rechnungswerk ${t.value?.url ?? ""} --header "Authorization: Bearer ${u.value}"`), f = L(() => JSON.stringify({ mcpServers: { rechnungswerk: {
			url: t.value?.url ?? "",
			headers: { Authorization: `Bearer ${u.value}` }
		} } }, null, 2));
		function p(e) {
			let t = e.response;
			return {
				status: t?.status,
				message: t?.data?.error ?? e.message
			};
		}
		async function m() {
			try {
				t.value = await Jy.list();
			} catch (e) {
				let { status: t, message: n } = p(e);
				i.value = t === 403 && n ? n : w("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}
		async function h() {
			try {
				t.value = await Jy.list();
			} catch {
				kt(w("rechnungswerk", "Die Liste konnte nicht aktualisiert werden."));
			}
		}
		async function g() {
			if (!(r.value || o.value.trim() === "")) {
				r.value = !0, a.value = "";
				try {
					let e = await Jy.create(o.value.trim(), s.value);
					c.value = e.token, o.value = "", s.value = !1, await h();
				} catch (e) {
					let { status: t, message: n } = p(e);
					e instanceof Gy ? a.value = e.message : t !== void 0 && [
						400,
						402,
						403,
						409
					].includes(t) && n ? a.value = n : kt(w("rechnungswerk", "Schlüssel konnte nicht erzeugt werden"));
				} finally {
					r.value = !1;
				}
			}
		}
		async function _() {
			let e = l.value;
			if (!(r.value || e === null)) {
				r.value = !0;
				try {
					await Jy.revoke(e.id), l.value = null, await h();
				} catch {
					kt(w("rechnungswerk", "Schlüssel konnte nicht widerrufen werden"));
				} finally {
					r.value = !1;
				}
			}
		}
		return Ie(m), $e(() => {
			c.value = "";
		}), (e, p) => (Z(), V("div", $y, [
			R("p", e2, G(H(w)("rechnungswerk", "Ein KI-Werkzeug wie Claude Code oder Cursor arbeitet mit deinem Schlüssel in deinem Namen. Es sieht und darf genau das, was du in RechnungsWerk siehst und darfst. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			i.value ? (Z(), N(H($), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : n("", !0),
			t.value ? (Z(), V(E, { key: 1 }, [
				t.value.licensed ? t.value.enabled ? n("", !0) : (Z(), N(H($), {
					key: 1,
					type: "info",
					text: H(w)("rechnungswerk", "Der KI-Zugriff ist noch nicht eingeschaltet. Bitte deine Administration, ihn in der Verwaltung freizugeben.")
				}, null, 8, ["text"])) : (Z(), N(H($), {
					key: 0,
					type: "info"
				}, {
					default: C(() => [R("p", null, G(H(w)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von KI-Werkzeugen ab.")), 1), J(Qy)]),
					_: 1
				})),
				R("div", t2, [R("label", n2, G(H(w)("rechnungswerk", "Server-Adresse")), 1), R("div", r2, [J(H(ft), {
					id: "mcp-keys-url",
					modelValue: t.value.url,
					labelOutside: !0,
					label: H(w)("rechnungswerk", "Server-Adresse"),
					readonly: ""
				}, null, 8, ["modelValue", "label"]), J(H(B), {
					disabled: t.value.url === "",
					onClick: p[0] ||= (e) => H(Yy)(t.value.url)
				}, {
					default: C(() => [K(G(H(w)("rechnungswerk", "Kopieren")), 1)]),
					_: 1
				}, 8, ["disabled"])])]),
				R("h4", i2, G(H(w)("rechnungswerk", "Neuen Schlüssel erzeugen")), 1),
				c.value === "" ? n("", !0) : (Z(), N(H($), {
					key: 2,
					type: "success"
				}, {
					default: C(() => [R("p", null, G(H(w)("rechnungswerk", "Kopiere den Schlüssel jetzt. Er wird nur dieses eine Mal angezeigt.")), 1), R("div", a2, [
						J(H(ft), {
							modelValue: c.value,
							labelOutside: !0,
							label: H(w)("rechnungswerk", "Neuer Schlüssel"),
							readonly: ""
						}, null, 8, ["modelValue", "label"]),
						J(H(B), { onClick: p[1] ||= (e) => H(Yy)(c.value) }, {
							default: C(() => [K(G(H(w)("rechnungswerk", "Kopieren")), 1)]),
							_: 1
						}),
						J(H(B), { onClick: p[2] ||= (e) => c.value = "" }, {
							default: C(() => [K(G(H(w)("rechnungswerk", "Schließen")), 1)]),
							_: 1
						})
					])]),
					_: 1
				})),
				a.value ? (Z(), N(H($), {
					key: 3,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : n("", !0),
				R("div", o2, [R("label", s2, G(H(w)("rechnungswerk", "Name des Schlüssels")), 1), J(H(ft), {
					id: "mcp-keys-name",
					modelValue: o.value,
					"onUpdate:modelValue": p[3] ||= (e) => o.value = e,
					class: "mcp-keys__name",
					labelOutside: !0,
					label: H(w)("rechnungswerk", "Name des Schlüssels"),
					placeholder: H(w)("rechnungswerk", "z. B. Claude Code auf dem Laptop"),
					maxlength: 64,
					disabled: r.value,
					onKeydown: O(g, ["enter"])
				}, null, 8, [
					"modelValue",
					"label",
					"placeholder",
					"disabled"
				])]),
				J(H(_t), {
					modelValue: s.value,
					"onUpdate:modelValue": p[4] ||= (e) => s.value = e,
					type: "switch",
					disabled: r.value
				}, {
					default: C(() => [K(G(H(w)("rechnungswerk", "Nur lesen")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				R("p", c2, G(H(w)("rechnungswerk", "Das Werkzeug kann dann nichts ändern.")), 1),
				J(H(B), {
					variant: "primary",
					disabled: r.value || o.value.trim() === "",
					onClick: g
				}, {
					default: C(() => [K(G(H(w)("rechnungswerk", "Schlüssel erzeugen")), 1)]),
					_: 1
				}, 8, ["disabled"]),
				R("h4", l2, G(H(w)("rechnungswerk", "Deine Schlüssel")), 1),
				t.value.keys.length === 0 ? (Z(), V("p", u2, G(H(w)("rechnungswerk", "Du hast noch keinen Schlüssel.")), 1)) : (Z(), V("div", d2, [R("table", f2, [R("thead", null, [R("tr", null, [
					R("th", p2, G(H(w)("rechnungswerk", "Name")), 1),
					R("th", m2, G(H(w)("rechnungswerk", "Läuft ab")), 1),
					R("th", h2, G(H(w)("rechnungswerk", "Zuletzt benutzt")), 1),
					R("th", g2, [R("span", _2, G(H(w)("rechnungswerk", "Aktionen")), 1)])
				])]), R("tbody", null, [(Z(!0), V(E, null, X(t.value.keys, (e) => (Z(), V("tr", { key: e.id }, [
					R("th", v2, [
						K(G(e.name) + " ", 1),
						R("span", y2, G(e.readOnly ? H(w)("rechnungswerk", "Nur lesen") : H(w)("rechnungswerk", "Lesen und schreiben")), 1),
						R("span", b2, G(H(w)("rechnungswerk", "Erstellt")) + " " + G(H(Xy)(e.createdAt)), 1)
					]),
					R("td", null, [e.expired ? (Z(), V("span", x2, G(H(w)("rechnungswerk", "Abgelaufen")), 1)) : (Z(), V(E, { key: 1 }, [K(G(H(Xy)(e.expiresAt)), 1)], 64))]),
					R("td", null, G(e.lastUsedAt === null ? H(w)("rechnungswerk", "Noch nie") : H(Xy)(e.lastUsedAt)), 1),
					R("td", null, [J(H(B), {
						disabled: r.value,
						onClick: (t) => l.value = e
					}, {
						default: C(() => [K(G(H(w)("rechnungswerk", "Widerrufen")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])])
				]))), 128))])])])),
				R("p", S2, G(H(w)("rechnungswerk", "Höchstens {count} gültige Schlüssel gleichzeitig.", { count: String(t.value.maxKeys) })) + " " + G(H(w)("rechnungswerk", "Gültigkeit eines neuen Schlüssels in Tagen: {days}", { days: String(t.value.keyDays) })), 1),
				R("h4", C2, G(H(w)("rechnungswerk", "Werkzeug einrichten")), 1),
				R("p", w2, G(H(w)("rechnungswerk", "Ersetze {placeholder} durch den Schlüssel, den du oben erzeugt hast.", { placeholder: u.value })), 1),
				p[7] ||= R("h5", { class: "mcp-keys__tool" }, " Claude Code ", -1),
				R("pre", T2, G(d.value), 1),
				p[8] ||= R("h5", { class: "mcp-keys__tool" }, " Cursor (~/.cursor/mcp.json) ", -1),
				R("pre", E2, G(f.value), 1),
				p[9] ||= R("h5", { class: "mcp-keys__tool" }, " claude.ai ", -1),
				R("p", D2, G(H(w)("rechnungswerk", "claude.ai verbindet sich ohne Schlüssel über die Anmeldung mit deinem Nextcloud-Konto, wenn deine Administration das eingerichtet hat.")), 1)
			], 64)) : n("", !0),
			J(H(Xe), {
				open: l.value !== null,
				name: H(w)("rechnungswerk", "Schlüssel widerrufen?"),
				size: "normal",
				"onUpdate:open": p[6] ||= (e) => l.value = null
			}, {
				actions: C(() => [J(H(B), {
					disabled: r.value,
					onClick: p[5] ||= (e) => l.value = null
				}, {
					default: C(() => [K(G(H(w)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}, 8, ["disabled"]), J(H(B), {
					variant: "error",
					disabled: r.value,
					onClick: _
				}, {
					default: C(() => [K(G(H(w)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				default: C(() => [l.value === null ? n("", !0) : (Z(), V("p", O2, G(H(w)("rechnungswerk", "Schlüssel „{name}“ widerrufen? Werkzeuge mit diesem Schlüssel verlieren sofort den Zugriff.", { name: l.value.name })), 1))]),
				_: 1
			}, 8, ["open", "name"])
		]));
	}
}), [["__scopeId", "data-v-697b0cdb"]]), A2 = { class: "rw-view rw-view--narrow" }, j2 = { class: "rw-mysettings-title" }, M2 = {
	key: 1,
	class: "rw-settingspage"
}, N2 = { class: "rw-settingspage__content" }, P2 = { class: "rw-section" }, F2 = { class: "rw-hint" }, I2 = { class: "rw-form-row" }, L2 = { class: "rw-field" }, R2 = { class: "rw-field" }, z2 = { class: "rw-field" }, B2 = { class: "rw-mysettings-actions" }, V2 = { class: "rw-section" }, H2 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "MyContactView",
	setup(e) {
		let t = D(null), r = D(""), i = D(""), a = D(!1), o = D("ansprechpartner"), s = [{
			label: w("rechnungswerk", "Persönlich"),
			items: [{
				key: "ansprechpartner",
				label: w("rechnungswerk", "Ansprechpartner"),
				icon: Dy
			}, {
				key: "ki",
				label: w("rechnungswerk", "KI-Zugriff"),
				icon: Ny
			}]
		}];
		Ie(async () => {
			try {
				t.value = await km();
			} catch (e) {
				r.value = e.message ?? w("rechnungswerk", "Laden fehlgeschlagen");
			}
		});
		async function c() {
			r.value = "";
			try {
				let e = await mf();
				t.value = {
					person: e.person,
					phone: e.phone,
					email: e.email
				};
			} catch (e) {
				r.value = e.message ?? w("rechnungswerk", "Nextcloud-Konto konnte nicht geladen werden.");
			}
		}
		async function l() {
			if (t.value) {
				r.value = "", i.value = "", a.value = !0;
				try {
					t.value = await Am(t.value), i.value = w("rechnungswerk", "Gespeichert.");
				} catch (e) {
					r.value = e.message ?? w("rechnungswerk", "Speichern fehlgeschlagen");
				} finally {
					a.value = !1;
				}
			}
		}
		return (e, u) => (Z(), V("div", A2, [
			R("h2", j2, G(H(w)("rechnungswerk", "Einstellungen")), 1),
			r.value ? (Z(), N(H($), {
				key: 0,
				type: "error",
				text: r.value
			}, null, 8, ["text"])) : n("", !0),
			t.value ? (Z(), V("div", M2, [J(Ly, {
				groups: s,
				modelValue: o.value,
				ariaLabel: H(w)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": u[0] ||= (e) => o.value = e
			}, null, 8, ["modelValue", "ariaLabel"]), R("div", N2, [k(R("section", P2, [
				R("h3", null, G(H(w)("rechnungswerk", "Ansprechpartner")), 1),
				R("p", F2, G(H(w)("rechnungswerk", "Diese Kontaktdaten füllen deine neuen Rechnungen automatisch vor (nur für dich). Ohne Angabe greift der zentrale Firmenkontakt. Pro Rechnung bleibt eine Änderung möglich.")), 1),
				i.value ? (Z(), N(H($), {
					key: 0,
					type: "success",
					text: i.value
				}, null, 8, ["text"])) : n("", !0),
				R("div", I2, [
					R("label", L2, [R("span", null, G(H(w)("rechnungswerk", "Name")), 1), k(R("input", {
						"onUpdate:modelValue": u[1] ||= (e) => t.value.person = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, t.value.person]])]),
					R("label", R2, [R("span", null, G(H(w)("rechnungswerk", "Telefon")), 1), k(R("input", {
						"onUpdate:modelValue": u[2] ||= (e) => t.value.phone = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, t.value.phone]])]),
					R("label", z2, [R("span", null, G(H(w)("rechnungswerk", "E-Mail")), 1), k(R("input", {
						"onUpdate:modelValue": u[3] ||= (e) => t.value.email = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[I, t.value.email]])])
				]),
				R("div", B2, [J(H(B), {
					variant: "primary",
					disabled: a.value,
					onClick: l
				}, {
					icon: C(() => [J(hy, { size: 20 })]),
					default: C(() => [K(" " + G(H(w)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"]), J(H(B), {
					variant: "tertiary",
					onClick: c
				}, {
					icon: C(() => [J(xy, { size: 20 })]),
					default: C(() => [K(" " + G(H(w)("rechnungswerk", "Aus meinem Nextcloud-Konto übernehmen")), 1)]),
					_: 1
				})])
			], 512), [[b, o.value === "ansprechpartner"]]), k(R("section", V2, [R("h3", null, G(H(w)("rechnungswerk", "KI-Zugriff")), 1), J(k2)], 512), [[b, o.value === "ki"]])])])) : n("", !0)
		]));
	}
}), [["__scopeId", "data-v-214b5472"]]);
// node_modules/@ckpack/vue-color/libs/style-inject.es-746bb8ed.js
function U2(e, t) {
	t === void 0 && (t = {});
	var n = t.insertAt;
	if (e && typeof document < "u") {
		var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
		i.type = "text/css", n === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = e : i.appendChild(document.createTextNode(e));
	}
}
// node_modules/@ckpack/vue-color/libs/utils/compoent.js
var W2 = function(e, t) {
	let { componentPrefix: n = "" } = t || {};
	e.component(`${n}${this.name}`, this);
}, G2 = {}, K2 = {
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
		return { "background-image": `url(${J2(this.white, this.grey, this.size)})` };
	} }
};
function q2(e, t, n) {
	if (typeof document > "u") return null;
	let r = document.createElement("canvas");
	r.width = r.height = n * 2;
	let i = r.getContext("2d");
	return i ? (i.fillStyle = e, i.fillRect(0, 0, r.width, r.height), i.fillStyle = t, i.fillRect(0, 0, n, n), i.translate(n, n), i.fillRect(0, 0, n, n), r.toDataURL()) : null;
}
function J2(e, t, n) {
	let r = `${e},${t},${n}`;
	if (G2[r]) return G2[r];
	let i = q2(e, t, n);
	return G2[r] = i, i;
}
U2(".vc-checkerboard{background-size:contain;bottom:0;left:0;position:absolute;right:0;top:0}"), K2.render = function(e, t, n, r, i, a) {
	return Z(), V("div", {
		class: "vc-checkerboard",
		style: Ct(a.bgStyle)
	}, null, 4);
}, K2.__file = "src/components/checkboard/checkboard.vue", K2.install = W2;
// node_modules/@ckpack/vue-color/libs/components/alpha/index.js
var Y2 = {
	name: "Alpha",
	components: { Checkboard: K2 },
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
}, X2 = { class: "vc-alpha" }, Z2 = { class: "vc-alpha-checkboard-wrap" }, Q2 = [/* @__PURE__ */ R("div", { class: "vc-alpha-picker" }, null, -1)];
U2(".vc-alpha,.vc-alpha-checkboard-wrap{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-checkboard-wrap{overflow:hidden}.vc-alpha-gradient{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-container{cursor:pointer;height:100%;margin:0 3px;position:relative;z-index:2}.vc-alpha-pointer{position:absolute;z-index:2}.vc-alpha-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), Y2.render = function(e, t, n, r, i, a) {
	let o = u("Checkboard");
	return Z(), V("div", X2, [
		R("div", Z2, [J(o)]),
		R("div", {
			class: "vc-alpha-gradient",
			style: Ct({ background: a.gradientColor })
		}, null, 4),
		R("div", {
			ref: "container",
			class: "vc-alpha-container",
			onMousedown: t[0] ||= (...e) => a.handleMouseDown && a.handleMouseDown(...e),
			onTouchmove: t[1] ||= (...e) => a.handleChange && a.handleChange(...e),
			onTouchstart: t[2] ||= (...e) => a.handleChange && a.handleChange(...e)
		}, [R("div", {
			class: "vc-alpha-pointer",
			style: Ct({ left: `${a.colors.a * 100}%` })
		}, Q2, 4)], 544)
	]);
}, Y2.__file = "src/components/alpha/alpha.vue", Y2.install = W2;
// node_modules/@ctrl/tinycolor/dist/module/util.js
function $2(e, t) {
	t4(e) && (e = "100%");
	var n = n4(e);
	return e = t === 360 ? e : Math.min(t, Math.max(0, parseFloat(e))), n && (e = parseInt(String(e * t), 10) / 100), Math.abs(e - t) < 1e-6 ? 1 : (e = t === 360 ? (e < 0 ? e % t + t : e % t) / parseFloat(String(t)) : e % t / parseFloat(String(t)), e);
}
function e4(e) {
	return Math.min(1, Math.max(0, e));
}
function t4(e) {
	return typeof e == "string" && e.indexOf(".") !== -1 && parseFloat(e) === 1;
}
function n4(e) {
	return typeof e == "string" && e.indexOf("%") !== -1;
}
function r4(e) {
	return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e;
}
function i4(e) {
	return e <= 1 ? `${Number(e) * 100}%` : e;
}
function a4(e) {
	return e.length === 1 ? "0" + e : String(e);
}
// node_modules/@ctrl/tinycolor/dist/module/conversion.js
function o4(e, t, n) {
	return {
		r: $2(e, 255) * 255,
		g: $2(t, 255) * 255,
		b: $2(n, 255) * 255
	};
}
function s4(e, t, n) {
	e = $2(e, 255), t = $2(t, 255), n = $2(n, 255);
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
function c4(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * (6 * n) : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function l4(e, t, n) {
	var r, i, a;
	if (e = $2(e, 360), t = $2(t, 100), n = $2(n, 100), t === 0) i = n, a = n, r = n;
	else {
		var o = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - o;
		r = c4(s, o, e + 1 / 3), i = c4(s, o, e), a = c4(s, o, e - 1 / 3);
	}
	return {
		r: r * 255,
		g: i * 255,
		b: a * 255
	};
}
function u4(e, t, n) {
	e = $2(e, 255), t = $2(t, 255), n = $2(n, 255);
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
function d4(e, t, n) {
	e = $2(e, 360) * 6, t = $2(t, 100), n = $2(n, 100);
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
function f4(e, t, n, r) {
	var i = [
		a4(Math.round(e).toString(16)),
		a4(Math.round(t).toString(16)),
		a4(Math.round(n).toString(16))
	];
	return r && i[0].startsWith(i[0].charAt(1)) && i[1].startsWith(i[1].charAt(1)) && i[2].startsWith(i[2].charAt(1)) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) : i.join("");
}
function p4(e, t, n, r, i) {
	var a = [
		a4(Math.round(e).toString(16)),
		a4(Math.round(t).toString(16)),
		a4(Math.round(n).toString(16)),
		a4(m4(r))
	];
	return i && a[0].startsWith(a[0].charAt(1)) && a[1].startsWith(a[1].charAt(1)) && a[2].startsWith(a[2].charAt(1)) && a[3].startsWith(a[3].charAt(1)) ? a[0].charAt(0) + a[1].charAt(0) + a[2].charAt(0) + a[3].charAt(0) : a.join("");
}
function m4(e) {
	return Math.round(parseFloat(e) * 255).toString(16);
}
function h4(e) {
	return g4(e) / 255;
}
function g4(e) {
	return parseInt(e, 16);
}
function _4(e) {
	return {
		r: e >> 16,
		g: (e & 65280) >> 8,
		b: e & 255
	};
}
// node_modules/@ctrl/tinycolor/dist/module/css-color-names.js
var v4 = {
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
function y4(e) {
	var t = {
		r: 0,
		g: 0,
		b: 0
	}, n = 1, r = null, i = null, a = null, o = !1, s = !1;
	return typeof e == "string" && (e = w4(e)), typeof e == "object" && (T4(e.r) && T4(e.g) && T4(e.b) ? (t = o4(e.r, e.g, e.b), o = !0, s = String(e.r).substr(-1) === "%" ? "prgb" : "rgb") : T4(e.h) && T4(e.s) && T4(e.v) ? (r = i4(e.s), i = i4(e.v), t = d4(e.h, r, i), o = !0, s = "hsv") : T4(e.h) && T4(e.s) && T4(e.l) && (r = i4(e.s), a = i4(e.l), t = l4(e.h, r, a), o = !0, s = "hsl"), Object.prototype.hasOwnProperty.call(e, "a") && (n = e.a)), n = r4(n), {
		ok: o,
		format: e.format || s,
		r: Math.min(255, Math.max(t.r, 0)),
		g: Math.min(255, Math.max(t.g, 0)),
		b: Math.min(255, Math.max(t.b, 0)),
		a: n
	};
}
var b4 = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)", x4 = `[\\s|\\(]+(${b4})[,|\\s]+(${b4})[,|\\s]+(${b4})\\s*\\)?`, S4 = `[\\s|\\(]+(${b4})[,|\\s]+(${b4})[,|\\s]+(${b4})[,|\\s]+(${b4})\\s*\\)?`, C4 = {
	CSS_UNIT: new RegExp(b4),
	rgb: RegExp("rgb" + x4),
	rgba: RegExp("rgba" + S4),
	hsl: RegExp("hsl" + x4),
	hsla: RegExp("hsla" + S4),
	hsv: RegExp("hsv" + x4),
	hsva: RegExp("hsva" + S4),
	hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
	hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
};
function w4(e) {
	if (e = e.trim().toLowerCase(), e.length === 0) return !1;
	var t = !1;
	if (v4[e]) e = v4[e], t = !0;
	else if (e === "transparent") return {
		r: 0,
		g: 0,
		b: 0,
		a: 0,
		format: "name"
	};
	var n = C4.rgb.exec(e);
	return n ? {
		r: n[1],
		g: n[2],
		b: n[3]
	} : (n = C4.rgba.exec(e), n ? {
		r: n[1],
		g: n[2],
		b: n[3],
		a: n[4]
	} : (n = C4.hsl.exec(e), n ? {
		h: n[1],
		s: n[2],
		l: n[3]
	} : (n = C4.hsla.exec(e), n ? {
		h: n[1],
		s: n[2],
		l: n[3],
		a: n[4]
	} : (n = C4.hsv.exec(e), n ? {
		h: n[1],
		s: n[2],
		v: n[3]
	} : (n = C4.hsva.exec(e), n ? {
		h: n[1],
		s: n[2],
		v: n[3],
		a: n[4]
	} : (n = C4.hex8.exec(e), n ? {
		r: g4(n[1]),
		g: g4(n[2]),
		b: g4(n[3]),
		a: h4(n[4]),
		format: t ? "name" : "hex8"
	} : (n = C4.hex6.exec(e), n ? {
		r: g4(n[1]),
		g: g4(n[2]),
		b: g4(n[3]),
		format: t ? "name" : "hex"
	} : (n = C4.hex4.exec(e), n ? {
		r: g4(n[1] + n[1]),
		g: g4(n[2] + n[2]),
		b: g4(n[3] + n[3]),
		a: h4(n[4] + n[4]),
		format: t ? "name" : "hex8"
	} : (n = C4.hex3.exec(e), n ? {
		r: g4(n[1] + n[1]),
		g: g4(n[2] + n[2]),
		b: g4(n[3] + n[3]),
		format: t ? "name" : "hex"
	} : !1)))))))));
}
function T4(e) {
	return !!C4.CSS_UNIT.exec(String(e));
}
// node_modules/@ctrl/tinycolor/dist/module/index.js
var E4 = function() {
	function e(t, n) {
		if (t === void 0 && (t = ""), n === void 0 && (n = {}), t instanceof e) return t;
		typeof t == "number" && (t = _4(t)), this.originalInput = t;
		var r = y4(t);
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
		return this.a = r4(e), this.roundA = Math.round(100 * this.a) / 100, this;
	}, e.prototype.isMonochrome = function() {
		return this.toHsl().s === 0;
	}, e.prototype.toHsv = function() {
		var e = u4(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			v: e.v,
			a: this.a
		};
	}, e.prototype.toHsvString = function() {
		var e = u4(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.v * 100);
		return this.a === 1 ? `hsv(${t}, ${n}%, ${r}%)` : `hsva(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHsl = function() {
		var e = s4(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			l: e.l,
			a: this.a
		};
	}, e.prototype.toHslString = function() {
		var e = s4(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.l * 100);
		return this.a === 1 ? `hsl(${t}, ${n}%, ${r}%)` : `hsla(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHex = function(e) {
		return e === void 0 && (e = !1), f4(this.r, this.g, this.b, e);
	}, e.prototype.toHexString = function(e) {
		return e === void 0 && (e = !1), "#" + this.toHex(e);
	}, e.prototype.toHex8 = function(e) {
		return e === void 0 && (e = !1), p4(this.r, this.g, this.b, this.a, e);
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
			return `${Math.round($2(e, 255) * 100)}%`;
		};
		return {
			r: e(this.r),
			g: e(this.g),
			b: e(this.b),
			a: this.a
		};
	}, e.prototype.toPercentageRgbString = function() {
		var e = function(e) {
			return Math.round($2(e, 255) * 100);
		};
		return this.a === 1 ? `rgb(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%)` : `rgba(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%, ${this.roundA})`;
	}, e.prototype.toName = function() {
		if (this.a === 0) return "transparent";
		if (this.a < 1) return !1;
		for (var e = "#" + f4(this.r, this.g, this.b, !1), t = 0, n = Object.entries(v4); t < n.length; t++) {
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
		return n.l += t / 100, n.l = e4(n.l), new e(n);
	}, e.prototype.brighten = function(t) {
		t === void 0 && (t = 10);
		var n = this.toRgb();
		return n.r = Math.max(0, Math.min(255, n.r - Math.round(255 * -(t / 100)))), n.g = Math.max(0, Math.min(255, n.g - Math.round(255 * -(t / 100)))), n.b = Math.max(0, Math.min(255, n.b - Math.round(255 * -(t / 100)))), new e(n);
	}, e.prototype.darken = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.l -= t / 100, n.l = e4(n.l), new e(n);
	}, e.prototype.tint = function(e) {
		return e === void 0 && (e = 10), this.mix("white", e);
	}, e.prototype.shade = function(e) {
		return e === void 0 && (e = 10), this.mix("black", e);
	}, e.prototype.desaturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s -= t / 100, n.s = e4(n.s), new e(n);
	}, e.prototype.saturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s += t / 100, n.s = e4(n.s), new e(n);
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
function D4(...e) {
	return new E4(...e);
}
function O4(e, t) {
	let n = e && e.a, r;
	r = e && e.hsl ? D4(e.hsl) : e && e.hex && e.hex.length > 0 ? D4(e.hex) : e && e.hsv ? D4(e.hsv) : e && e.rgba ? D4(e.rgba) : e && e.rgb ? D4(e.rgb) : D4(e), r && (r._a === void 0 || r._a === null) && r.setAlpha(n || r.getAlpha());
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
var k4 = {
	model: {
		prop: "modelValue",
		event: "update:modelValue"
	},
	props: ["modelValue"],
	data() {
		return { val: O4(this.modelValue) };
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
		this.val = O4(e);
	} },
	methods: {
		colorChange(e, t) {
			this.oldHue = this.colors.hsl.h, this.colors = O4(e, t || this.oldHue);
		},
		isValidHex(e) {
			return D4(e).isValid;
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
			return D4(e).getAlpha() === 0;
		}
	}
}, A4 = {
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
}, j4 = { class: "vc-editable-input" }, M4 = ["aria-labelledby"], N4 = ["id", "for"], P4 = { class: "vc-input__desc" };
U2(".vc-editable-input{position:relative}.vc-input__input{border:0;outline:none;padding:0}.vc-input__label{text-transform:capitalize}"), A4.render = function(e, t, n, r, i, a) {
	return Z(), V("div", j4, [
		k(R("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => a.val = e,
			"aria-labelledby": a.labelId,
			class: "vc-input__input",
			onKeydown: t[1] ||= (...e) => a.handleKeyDown && a.handleKeyDown(...e),
			onInput: t[2] ||= (...e) => a.update && a.update(...e)
		}, null, 40, M4), [[I, a.val]]),
		R("span", {
			id: a.labelId,
			for: n.label,
			class: "vc-input__label"
		}, G(a.labelSpanText), 9, N4),
		R("span", P4, G(n.desc), 1)
	]);
}, A4.__file = "src/components/editable-input/editable-input.vue", A4.install = W2;
// node_modules/@ckpack/vue-color/libs/utils/utils.js
function F4(e, t, n) {
	return t < n ? e < t ? t : e > n ? n : e : e < n ? n : e > t ? t : e;
}
// node_modules/@ckpack/vue-color/libs/components/saturation/index.js
var I4 = {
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
			let r = n.clientWidth, i = n.clientHeight, a = n.getBoundingClientRect().left + window.pageXOffset, o = n.getBoundingClientRect().top + window.pageYOffset, s = e.pageX || (e.touches ? e.touches[0].pageX : 0), c = e.pageY || (e.touches ? e.touches[0].pageY : 0), l = F4(s - a, 0, r), u = F4(c - o, 0, i), d = l / r, f = F4(-(u / i) + 1, 0, 1);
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
}, L4 = /*#__PURE__*/ R("div", { class: "vc-saturation--white" }, null, -1), R4 = /*#__PURE__*/ R("div", { class: "vc-saturation--black" }, null, -1), z4 = [/* @__PURE__ */ R("div", { class: "vc-saturation-circle" }, null, -1)];
U2(".vc-saturation,.vc-saturation--black,.vc-saturation--white{bottom:0;cursor:pointer;left:0;position:absolute;right:0;top:0}.vc-saturation--white{background:linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.vc-saturation--black{background:linear-gradient(0deg,#000,transparent)}.vc-saturation-pointer{cursor:pointer;position:absolute}.vc-saturation-circle{border-radius:50%;box-shadow:0 0 0 1.5px #fff,inset 0 0 1px 1px rgba(0,0,0,.3),0 0 1px 2px rgba(0,0,0,.4);cursor:head;height:4px;transform:translate(-2px,-2px);width:4px}"), I4.render = function(e, t, n, r, i, a) {
	return Z(), V("div", {
		ref: "container",
		class: "vc-saturation",
		style: Ct({ background: a.bgColor }),
		onMousedown: t[0] ||= (...e) => a.handleMouseDown && a.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => a.handleChange && a.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => a.handleChange && a.handleChange(...e)
	}, [
		L4,
		R4,
		R("div", {
			class: "vc-saturation-pointer",
			style: Ct({
				top: a.pointerTop,
				left: a.pointerLeft
			})
		}, z4, 4)
	], 36);
}, I4.__file = "src/components/saturation/saturation.vue", I4.install = W2;
// node_modules/@ckpack/vue-color/libs/components/hue/index.js
var B4 = {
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
}, V4 = ["aria-valuenow"], H4 = [/* @__PURE__ */ R("div", { class: "vc-hue-picker" }, null, -1)];
U2(".vc-hue{border-radius:2px;bottom:0;left:0;position:absolute;right:0;top:0}.vc-hue--horizontal{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue--vertical{background:linear-gradient(0deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue-container{cursor:pointer;height:100%;margin:0 2px;position:relative}.vc-hue-pointer{position:absolute;z-index:2}.vc-hue-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), B4.render = function(e, t, n, r, i, a) {
	return Z(), V("div", { class: Y(["vc-hue", [a.directionClass]]) }, [R("div", {
		ref: "container",
		class: "vc-hue-container",
		role: "slider",
		"aria-valuenow": a.colors.hsl.h,
		"aria-valuemin": "0",
		"aria-valuemax": "360",
		onMousedown: t[0] ||= (...e) => a.handleMouseDown && a.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => a.handleChange && a.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => a.handleChange && a.handleChange(...e)
	}, [R("div", {
		class: "vc-hue-pointer",
		style: Ct({
			top: a.pointerTop,
			left: a.pointerLeft
		}),
		role: "presentation"
	}, H4, 4)], 40, V4)], 2);
}, B4.__file = "src/components/hue/hue.vue", B4.install = W2;
// node_modules/@ckpack/vue-color/libs/components/chrome/index.js
var U4 = {
	name: "Chrome",
	components: {
		Saturation: I4,
		Hue: B4,
		Alpha: Y2,
		EdIn: A4,
		Checkboard: K2
	},
	mixins: [k4],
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
}, W4 = { class: "vc-chrome-saturation-wrap" }, G4 = { class: "vc-chrome-body" }, K4 = { class: "vc-chrome-controls" }, q4 = { class: "vc-chrome-color-wrap" }, J4 = ["aria-label"], Y4 = { class: "vc-chrome-sliders" }, X4 = { class: "vc-chrome-hue-wrap" }, Z4 = {
	key: 0,
	class: "vc-chrome-alpha-wrap"
}, Q4 = {
	key: 0,
	class: "vc-chrome-fields-wrap"
}, $4 = { class: "vc-chrome-fields" }, e3 = { class: "vc-chrome-field" }, t3 = { class: "vc-chrome-fields" }, n3 = { class: "vc-chrome-field" }, r3 = { class: "vc-chrome-field" }, i3 = { class: "vc-chrome-field" }, a3 = {
	key: 0,
	class: "vc-chrome-field"
}, o3 = { class: "vc-chrome-fields" }, s3 = { class: "vc-chrome-field" }, c3 = { class: "vc-chrome-field" }, l3 = { class: "vc-chrome-field" }, u3 = {
	key: 0,
	class: "vc-chrome-field"
}, d3 = { class: "vc-chrome-toggle-icon" }, f3 = [/* @__PURE__ */ R("path", {
	fill: "#333",
	d: "M12,18.17L8.83,15L7.42,16.41L12,21L16.59,16.41L15.17,15M12,5.83L15.17,9L16.58,7.59L12,3L7.41,7.59L8.83,9L12,5.83Z"
}, null, -1)], p3 = { class: "vc-chrome-toggle-icon-highlight" };
// node_modules/@nextcloud/vue/dist/chunks/colors.mjs
U2(".vc-chrome{background:#fff;background-color:#fff;border-radius:2px;box-shadow:0 0 2px rgba(0,0,0,.3),0 4px 8px rgba(0,0,0,.3);box-sizing:initial;font-family:Menlo;width:225px}.vc-chrome-controls{display:flex}.vc-chrome-color-wrap{position:relative;width:36px}.vc-chrome-active-color{border-radius:15px;height:30px;overflow:hidden;position:relative;width:30px;z-index:1}.vc-chrome-color-wrap .vc-checkerboard{background-size:auto;border-radius:15px;height:30px;width:30px}.vc-chrome-sliders{flex:1}.vc-chrome-fields-wrap{display:flex;padding-top:16px}.vc-chrome-fields{display:flex;flex:1;margin-left:-6px}.vc-chrome-field{padding-left:6px;width:100%}.vc-chrome-toggle-btn{position:relative;text-align:right;width:32px}.vc-chrome-toggle-icon{cursor:pointer;margin-right:-4px;margin-top:12px;position:relative;z-index:2}.vc-chrome-toggle-icon-highlight{background:#eee;border-radius:4px;height:28px;left:12px;position:absolute;top:10px;width:24px}.vc-chrome-hue-wrap{margin-bottom:8px}.vc-chrome-alpha-wrap,.vc-chrome-hue-wrap{height:10px;position:relative}.vc-chrome-alpha-wrap .vc-alpha-gradient,.vc-chrome-hue-wrap .vc-hue{border-radius:2px}.vc-chrome-alpha-wrap .vc-alpha-picker,.vc-chrome-hue-wrap .vc-hue-picker{background-color:#f8f8f8;border-radius:6px;box-shadow:0 1px 4px 0 rgba(0,0,0,.37);height:12px;transform:translate(-6px,-2px);width:12px}.vc-chrome-body{background-color:#fff;padding:16px 16px 12px}.vc-chrome-saturation-wrap{border-radius:2px 2px 0 0;overflow:hidden;padding-bottom:55%;position:relative;width:100%}.vc-chrome-saturation-wrap .vc-saturation-circle{height:12px;width:12px}.vc-chrome-fields .vc-input__input{border:none;border-radius:2px;box-shadow:inset 0 0 0 1px #dadada;color:#333;font-size:11px;height:21px;text-align:center;width:100%}.vc-chrome-fields .vc-input__label{color:#969696;display:block;font-size:11px;line-height:11px;margin-top:12px;text-align:center;text-transform:uppercase}.vc-chrome__disable-alpha .vc-chrome-active-color{height:18px;width:18px}.vc-chrome__disable-alpha .vc-chrome-color-wrap{width:30px}.vc-chrome__disable-alpha .vc-chrome-hue-wrap{margin-bottom:4px;margin-top:4px}"), U4.render = function(e, t, r, i, a, o) {
	let s = u("Saturation"), c = u("Checkboard"), l = u("Hue"), d = u("Alpha"), f = u("EdIn");
	return Z(), V("div", {
		role: "application",
		"aria-label": "Chrome color picker",
		class: Y(["vc-chrome", [r.disableAlpha ? "vc-chrome__disable-alpha" : ""]])
	}, [R("div", W4, [J(s, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), R("div", G4, [R("div", K4, [R("div", q4, [R("div", {
		"aria-label": `current color is ${e.colors.hex}`,
		class: "vc-chrome-active-color",
		style: Ct({ background: o.activeColor })
	}, null, 12, J4), r.disableAlpha ? n("v-if", !0) : (Z(), N(c, { key: 0 }))]), R("div", Y4, [R("div", X4, [J(l, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), r.disableAlpha ? n("v-if", !0) : (Z(), V("div", Z4, [J(d, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]))])]), r.disableFields ? n("v-if", !0) : (Z(), V("div", Q4, [
		k(R("div", $4, [n(" hex "), R("div", e3, [o.hasAlpha ? n("v-if", !0) : (Z(), N(f, {
			key: 0,
			label: "hex",
			value: e.colors.hex,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])), o.hasAlpha ? (Z(), N(f, {
			key: 1,
			label: "hex",
			value: e.colors.hex8,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])) : n("v-if", !0)])], 512), [[b, a.fieldsIndex === "hex"]]),
		k(R("div", t3, [
			n(" rgba "),
			R("div", n3, [J(f, {
				label: "r",
				value: e.colors.rgba.r,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			R("div", r3, [J(f, {
				label: "g",
				value: e.colors.rgba.g,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			R("div", i3, [J(f, {
				label: "b",
				value: e.colors.rgba.b,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? n("v-if", !0) : (Z(), V("div", a3, [J(f, {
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
		], 512), [[b, ["rgb", "rgba"].includes(a.fieldsIndex)]]),
		k(R("div", o3, [
			n(" hsla "),
			R("div", s3, [J(f, {
				label: "h",
				value: o.hsl.h,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			R("div", c3, [J(f, {
				label: "s",
				value: o.hsl.s,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			R("div", l3, [J(f, {
				label: "l",
				value: o.hsl.l,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? n("v-if", !0) : (Z(), V("div", u3, [J(f, {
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
		], 512), [[b, ["hsl", "hsla"].includes(a.fieldsIndex)]]),
		n(" btn "),
		R("div", {
			class: "vc-chrome-toggle-btn",
			role: "button",
			"aria-label": "Change another color definition",
			onClick: t[3] ||= (...e) => o.toggleViews && o.toggleViews(...e)
		}, [R("div", d3, [(Z(), V("svg", {
			style: {
				width: "24px",
				height: "24px"
			},
			viewBox: "0 0 24 24",
			onMouseover: t[0] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseenter: t[1] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseout: t[2] ||= (...e) => o.hideHighlight && o.hideHighlight(...e)
		}, f3, 32))]), k(R("div", p3, null, 512), [[b, a.highlight]])]),
		n(" btn ")
	]))])], 2);
}, U4.__file = "src/components/chrome/chrome.vue", U4.install = W2, pe(ze);
var m3 = class {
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
}, h3 = new m3(182, 70, 157, e("Purple")), g3 = new m3(221, 203, 85, e("Gold")), _3 = new m3(0, 130, 201, e("Nextcloud blue")), v3 = new m3(0, 0, 0, e("Black")), y3 = new m3(255, 255, 255, e("White")), b3 = [
	h3,
	new m3(191, 103, 139, e("Rosy brown")),
	new m3(201, 136, 121, e("Feldspar")),
	new m3(211, 169, 103, e("Whiskey")),
	g3,
	new m3(165, 184, 114, e("Olivine")),
	new m3(110, 166, 143, e("Acapulco")),
	new m3(55, 148, 172, e("Boston Blue")),
	_3,
	new m3(45, 115, 190, e("Mariner")),
	new m3(91, 100, 179, e("Blue Violet")),
	new m3(136, 85, 168, e("Deluge"))
];
// node_modules/@nextcloud/vue/dist/chunks/NcColorPicker.mjs
pe(Ke);
var x3 = ["aria-label"], S3 = {
	key: 0,
	class: "color-picker__simple"
}, C3 = [
	"aria-label",
	"name",
	"checked",
	"onClick"
], w3 = ["title"], T3 = [
	"aria-label",
	"name",
	"checked"
], E3 = {
	key: 0,
	class: "color-picker__navigation"
}, D3 = /* @__PURE__ */ Ye(/* @__PURE__ */ W({
	__name: "NcColorPicker",
	props: /* @__PURE__ */ At({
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
	emits: /* @__PURE__ */ At(["submit", "closed"], ["update:modelValue", "update:open"]),
	setup(t, { emit: a }) {
		let o = i(t, "modelValue"), s = i(t, "open"), l = t, u = a, d = /^#([a-f0-9]{3}|[a-f0-9]{6})$/i, f = ne(), p = D(!1), m = L(() => {
			let t = l.palette;
			for (let e of t) if (typeof e == "string" && !e.match(d) || typeof e == "object" && !e.color?.match(d)) {
				r.error("[NcColorPicker] Invalid palette passed", { color: e }), t = [];
				break;
			}
			return t.length === 0 && (t = l.clearable ? [
				...b3,
				v3,
				y3
			] : [...b3]), t.map((t) => ({
				color: typeof t == "object" ? t.color : t,
				name: typeof t == "object" && t.name ? t.name : e("A color with a HEX value {hex}", { hex: typeof t == "string" ? t : t.color })
			}));
		});
		function h(e) {
			u("submit", o.value), e(), p.value = !1;
		}
		function g(e) {
			e = typeof e == "string" ? e : e.color, l.clearable && o.value === e ? o.value = void 0 : o.value = e;
		}
		function _(e) {
			o.value = e.hex;
		}
		function v(e) {
			return y(e) > .5 ? v3.color : y3.color;
		}
		function y(e) {
			let [t, n, r] = ee(e);
			return (.2126 * t + .7152 * n + .0722 * r) / 255;
		}
		function ee(e) {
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
		return (r, i) => (Z(), N(H(A), {
			shown: s.value,
			"onUpdate:shown": i[3] ||= (e) => s.value = e,
			container: t.container,
			popupRole: "dialog",
			onApplyHide: i[4] ||= (e) => u("closed")
		}, {
			trigger: C((e) => [F(r.$slots, "default", pt(ht(e)), void 0, !0)]),
			default: C((r) => [R("div", {
				role: "dialog",
				class: Y(["color-picker", {
					"color-picker--advanced-fields": p.value && t.advancedFields,
					"color-picker--clearable": t.clearable
				}]),
				"aria-modal": "true",
				"aria-label": H(e)("Color picker")
			}, [J(c, {
				name: "slide",
				mode: "out-in"
			}, {
				default: C(() => [p.value ? (Z(), N(H(U4), {
					key: 1,
					class: "color-picker__advanced",
					disableAlpha: "",
					disableFields: !t.advancedFields,
					modelValue: o.value ?? "#000000",
					"onUpdate:modelValue": _
				}, null, 8, ["disableFields", "modelValue"])) : (Z(), V("div", S3, [(Z(!0), V(E, null, X(m.value, ({ color: e, name: t }, r) => (Z(), V("label", {
					key: r,
					class: Y(["color-picker__simple-color-circle", { "color-picker__simple-color-circle--active": e === o.value }]),
					style: Ct({
						backgroundColor: e,
						color: v(e)
					})
				}, [e === o.value ? (Z(), N(H(jt), {
					key: 0,
					path: H(De)
				}, null, 8, ["path"])) : n("", !0), R("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": t,
					name: `color-picker-${H(f)}`,
					checked: e === o.value,
					onClick: (t) => g(e)
				}, null, 8, C3)], 6))), 128)), t.clearable ? (Z(), V("label", {
					key: 0,
					class: "color-picker__clear",
					title: H(e)("No color")
				}, [J(H(jt), {
					size: o.value ? 28 : 34,
					path: H(ie)
				}, null, 8, ["size", "path"]), R("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": H(e)("No color"),
					name: `color-picker-${H(f)}`,
					checked: !o.value,
					onClick: i[0] ||= (e) => o.value = void 0
				}, null, 8, T3)], 8, w3)) : n("", !0)]))]),
				_: 1
			}), t.paletteOnly ? n("", !0) : (Z(), V("div", E3, [p.value ? (Z(), N(H(B), {
				key: 0,
				"aria-label": H(e)("Back"),
				title: H(e)("Back"),
				variant: "tertiary",
				onClick: i[1] ||= (e) => p.value = !1
			}, {
				icon: C(() => [J(H(jt), {
					directional: "",
					path: H(x)
				}, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])) : (Z(), N(H(B), {
				key: 1,
				"aria-label": H(e)("More options"),
				title: H(e)("More options"),
				variant: "tertiary",
				onClick: i[2] ||= (e) => p.value = !0
			}, {
				icon: C(() => [J(H(jt), { path: H(re) }, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])), J(H(B), {
				variant: "primary",
				onClick: (e) => h(r.hide)
			}, {
				default: C(() => [K(G(H(e)("Choose")), 1)]),
				_: 1
			}, 8, ["onClick"])]))], 10, x3)]),
			_: 3
		}, 8, ["shown", "container"]));
	}
}), [["__scopeId", "data-v-fab7cffe"]]);
// src/utils/infoFields.ts
function O3(e, t, n) {
	let r = e.filter((e) => e !== t);
	return n ? r : [...r, t];
}
// node_modules/vue-material-design-icons/OfficeBuilding.vue
var k3 = {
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
}, A3 = ["aria-hidden", "aria-label"], j3 = [
	"fill",
	"width",
	"height"
], M3 = { key: 0 };
function N3(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon office-building-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", M3, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M5,3V21H11V17.5H13V21H19V3H5M7,5H9V7H7V5M11,5H13V7H11V5M15,5H17V7H15V5M7,9H9V11H7V9M11,9H13V11H11V9M15,9H17V11H15V9M7,13H9V15H7V13M11,13H13V15H11V13M15,13H17V15H15V13M7,17H9V19H7V17M15,17H17V19H15V17Z" }, null, -1)], 8, j3))], 16, A3);
}
var P3 = /*#__PURE__*/ Q(k3, [["render", N3]]), F3 = {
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
}, I3 = ["aria-hidden", "aria-label"], L3 = [
	"fill",
	"width",
	"height"
], R3 = { key: 0 };
function z3(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bank-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", R3, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M11.5,1L2,6V8H21V6M16,10V17H19V10M2,22H21V19H2M10,10V17H13V10M4,10V17H7V10H4Z" }, null, -1)], 8, L3))], 16, I3);
}
var B3 = /*#__PURE__*/ Q(F3, [["render", z3]]), V3 = {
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
}, H3 = ["aria-hidden", "aria-label"], U3 = [
	"fill",
	"width",
	"height"
], W3 = { key: 0 };
function G3(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon palette-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", W3, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z" }, null, -1)], 8, U3))], 16, H3);
}
var K3 = /*#__PURE__*/ Q(V3, [["render", G3]]), q3 = {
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
}, J3 = ["aria-hidden", "aria-label"], Y3 = [
	"fill",
	"width",
	"height"
], X3 = { key: 0 };
function Z3(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-sign-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", X3, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M19.7 12.9L14 18.6H11.7V16.3L17.4 10.6L19.7 12.9M23.1 12.1C23.1 12.4 22.8 12.7 22.5 13L20 15.5L19.1 14.6L21.7 12L21.1 11.4L20.4 12.1L18.1 9.8L20.3 7.7C20.5 7.5 20.9 7.5 21.2 7.7L22.6 9.1C22.8 9.3 22.8 9.7 22.6 10C22.4 10.2 22.2 10.4 22.2 10.6C22.2 10.8 22.4 11 22.6 11.2C22.9 11.5 23.2 11.8 23.1 12.1M3 20V4H10V9H15V10.5L17 8.5V8L11 2H3C1.9 2 1 2.9 1 4V20C1 21.1 1.9 22 3 22H15C16.1 22 17 21.1 17 20H3M11 17.1C10.8 17.1 10.6 17.2 10.5 17.2L10 15H8.5L6.4 16.7L7 14H5.5L4.5 19H6L8.9 16.4L9.5 18.7H10.5L11 18.6V17.1Z" }, null, -1)], 8, Y3))], 16, J3);
}
var Q3 = /*#__PURE__*/ Q(q3, [["render", Z3]]), $3 = {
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
}, e6 = ["aria-hidden", "aria-label"], t6 = [
	"fill",
	"width",
	"height"
], n6 = { key: 0 };
function r6(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon text-box-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", n6, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z" }, null, -1)], 8, t6))], 16, e6);
}
var i6 = /*#__PURE__*/ Q($3, [["render", r6]]), a6 = {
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
}, o6 = ["aria-hidden", "aria-label"], s6 = [
	"fill",
	"width",
	"height"
], c6 = { key: 0 };
function l6(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon percent-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", c6, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M18.5,3.5L3.5,18.5L5.5,20.5L20.5,5.5M7,4A3,3 0 0,0 4,7A3,3 0 0,0 7,10A3,3 0 0,0 10,7A3,3 0 0,0 7,4M17,14A3,3 0 0,0 14,17A3,3 0 0,0 17,20A3,3 0 0,0 20,17A3,3 0 0,0 17,14Z" }, null, -1)], 8, s6))], 16, o6);
}
var u6 = /*#__PURE__*/ Q(a6, [["render", l6]]), d6 = {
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
}, f6 = ["aria-hidden", "aria-label"], p6 = [
	"fill",
	"width",
	"height"
], m6 = { key: 0 };
function h6(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon credit-card-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", m6, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M20,8H4V6H20M20,18H4V12H20M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, p6))], 16, f6);
}
var g6 = /*#__PURE__*/ Q(d6, [["render", h6]]), _6 = {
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
}, v6 = ["aria-hidden", "aria-label"], y6 = [
	"fill",
	"width",
	"height"
], b6 = { key: 0 };
function x6(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon email-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", b6, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M22 6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6M20 6L12 11L4 6H20M20 18H4V8L12 13L20 8V18Z" }, null, -1)], 8, y6))], 16, v6);
}
var S6 = /*#__PURE__*/ Q(_6, [["render", x6]]), C6 = {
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
}, w6 = ["aria-hidden", "aria-label"], T6 = [
	"fill",
	"width",
	"height"
], E6 = { key: 0 };
function D6(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon server-network-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", E6, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z" }, null, -1)], 8, T6))], 16, w6);
}
var O6 = /*#__PURE__*/ Q(C6, [["render", D6]]), k6 = {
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
}, A6 = ["aria-hidden", "aria-label"], j6 = [
	"fill",
	"width",
	"height"
], M6 = { key: 0 };
function N6(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon email-sync-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", M6, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M3 4C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H13.5A6.5 6.5 0 0 1 13 18H3V8L11 13L19 8V11A6.5 6.5 0 0 1 19.5 11A6.5 6.5 0 0 1 21 11.18V6C21 4.9 20.1 4 19 4H3M3 6H19L11 11L3 6M19 12L16.75 14.25L19 16.5V15C20.38 15 21.5 16.12 21.5 17.5C21.5 17.9 21.41 18.28 21.24 18.62L22.33 19.71C22.75 19.08 23 18.32 23 17.5C23 15.29 21.21 13.5 19 13.5V12M15.67 15.29C15.25 15.92 15 16.68 15 17.5C15 19.71 16.79 21.5 19 21.5V23L21.25 20.75L19 18.5V20C17.62 20 16.5 18.88 16.5 17.5C16.5 17.1 16.59 16.72 16.76 16.38L15.67 15.29Z" }, null, -1)], 8, j6))], 16, A6);
}
var P6 = /*#__PURE__*/ Q(k6, [["render", N6]]), F6 = {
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
}, I6 = ["aria-hidden", "aria-label"], L6 = [
	"fill",
	"width",
	"height"
], R6 = { key: 0 };
function z6(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon folder-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", R6, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M20,18H4V8H20M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z" }, null, -1)], 8, L6))], 16, I6);
}
var B6 = /*#__PURE__*/ Q(F6, [["render", z6]]), V6 = {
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
}, H6 = ["aria-hidden", "aria-label"], U6 = [
	"fill",
	"width",
	"height"
], W6 = { key: 0 };
function G6(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon shield-account-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", W6, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,3.18L19,6.3V11.22C19,12.92 18.5,14.65 17.65,16.17C16,14.94 13.26,14.5 12,14.5C10.74,14.5 8,14.94 6.35,16.17C5.5,14.65 5,12.92 5,11.22V6.3L12,3.18M12,6A3.5,3.5 0 0,0 8.5,9.5A3.5,3.5 0 0,0 12,13A3.5,3.5 0 0,0 15.5,9.5A3.5,3.5 0 0,0 12,6M12,8A1.5,1.5 0 0,1 13.5,9.5A1.5,1.5 0 0,1 12,11A1.5,1.5 0 0,1 10.5,9.5A1.5,1.5 0 0,1 12,8M12,16.5C13.57,16.5 15.64,17.11 16.53,17.84C15.29,19.38 13.7,20.55 12,21C10.3,20.55 8.71,19.38 7.47,17.84C8.37,17.11 10.43,16.5 12,16.5Z" }, null, -1)], 8, U6))], 16, H6);
}
var K6 = /*#__PURE__*/ Q(V6, [["render", G6]]), q6 = {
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
}, J6 = ["aria-hidden", "aria-label"], Y6 = [
	"fill",
	"width",
	"height"
], X6 = { key: 0 };
function Z6(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon key-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", X6, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M21 18H15V15H13.3C12.2 17.4 9.7 19 7 19C3.1 19 0 15.9 0 12S3.1 5 7 5C9.7 5 12.2 6.6 13.3 9H24V15H21V18M17 16H19V13H22V11H11.9L11.7 10.3C11 8.3 9.1 7 7 7C4.2 7 2 9.2 2 12S4.2 17 7 17C9.1 17 11 15.7 11.7 13.7L11.9 13H17V16M7 15C5.3 15 4 13.7 4 12S5.3 9 7 9 10 10.3 10 12 8.7 15 7 15M7 11C6.4 11 6 11.4 6 12S6.4 13 7 13 8 12.6 8 12 7.6 11 7 11Z" }, null, -1)], 8, Y6))], 16, J6);
}
var Q6 = /*#__PURE__*/ Q(q6, [["render", Z6]]), $6 = {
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
}, eb = ["aria-hidden", "aria-label"], tb = [
	"fill",
	"width",
	"height"
], nb = { key: 0 };
function rb(e, t, r, i, a, o) {
	return Z(), V("span", z(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon robot-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Z(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Z(), V("title", nb, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2M7.5,13A2.5,2.5 0 0,0 5,15.5A2.5,2.5 0 0,0 7.5,18A2.5,2.5 0 0,0 10,15.5A2.5,2.5 0 0,0 7.5,13M16.5,13A2.5,2.5 0 0,0 14,15.5A2.5,2.5 0 0,0 16.5,18A2.5,2.5 0 0,0 19,15.5A2.5,2.5 0 0,0 16.5,13Z" }, null, -1)], 8, tb))], 16, eb);
}
var ib = /*#__PURE__*/ Q($6, [["render", rb]]), ab = () => Ls("/api-keys"), ob = (e, t, n = null) => Rs("/api-keys", { data: {
	name: e,
	scopes: t,
	rateLimit: n
} }), sb = (e) => Vs(`/api-keys/${e}`), cb = { class: "rw-api-keys" }, lb = { class: "rw-hint" }, ub = { class: "rw-api-keys__plaintext" }, db = {
	key: 2,
	class: "rw-api-keys__table"
}, fb = { class: "rw-api-keys__actions-head" }, pb = { class: "rw-api-keys__scopes" }, mb = {
	key: 3,
	class: "rw-hint"
}, hb = { class: "rw-api-keys__modal" }, gb = { class: "field" }, _b = ["placeholder"], vb = { class: "rw-hint" }, yb = { class: "field" }, bb = ["value"], xb = { class: "field" }, Sb = ["placeholder"], Cb = { class: "rw-api-keys__actions" }, wb = 1e4, Tb = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "ApiKeysSection",
	setup(e) {
		let t = [
			"invoices:create",
			"invoices:commit",
			"invoices:send",
			"invoices:pay",
			"invoices:cancel",
			"invoices:read",
			"invoices:pdf",
			"invoices:delete"
		], r = {
			"invoices:create": w("rechnungswerk", "Rechnungen anlegen"),
			"invoices:commit": w("rechnungswerk", "Festschreiben"),
			"invoices:send": w("rechnungswerk", "Versenden"),
			"invoices:pay": w("rechnungswerk", "Als bezahlt markieren"),
			"invoices:cancel": w("rechnungswerk", "Stornieren"),
			"invoices:read": w("rechnungswerk", "Rechnungen lesen"),
			"invoices:pdf": w("rechnungswerk", "PDF abrufen"),
			"invoices:delete": w("rechnungswerk", "Eigene Entwürfe löschen")
		}, i = D([]), a = D(!1), o = D(""), s = D([]), c = D(""), l = D(!1), u = D(""), d = D(""), f = D(!1), p = D(""), m = D(!1), h = D(null), g = D(null), _ = L(() => o.value.trim() !== "" && s.value.length > 0);
		function v(e) {
			return r[e] ?? e;
		}
		function y(e) {
			return e.map(v);
		}
		function ee(e) {
			return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString();
		}
		async function b() {
			try {
				i.value = await ab(), u.value = "";
			} catch (e) {
				u.value = e.message ?? w("rechnungswerk", "API-Schlüssel konnten nicht geladen werden.");
			}
		}
		async function x() {
			l.value = !0, d.value = "", f.value = !1;
			try {
				let e = c.value === "" ? null : Number(c.value), t = await ob(o.value.trim(), [...s.value], e);
				p.value = t.plaintext, m.value = !1, a.value = !1, o.value = "", s.value = [], c.value = "", await b();
			} catch (e) {
				let { message: t, werkplusLimit: n } = e;
				d.value = t ?? w("rechnungswerk", "Anlegen fehlgeschlagen."), f.value = n === !0;
			} finally {
				l.value = !1;
			}
		}
		async function S() {
			let e = h.value;
			if (h.value = null, e !== null) {
				l.value = !0;
				try {
					await sb(e), await b();
				} catch (e) {
					u.value = e.message ?? w("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					l.value = !1;
				}
			}
		}
		async function ne() {
			try {
				await navigator.clipboard.writeText(p.value);
			} catch {}
			m.value = !0;
		}
		return Ie(b), (e, r) => (Z(), V("div", cb, [
			R("p", lb, G(H(w)("rechnungswerk", "Ein API-Schlüssel erlaubt anderen Programmen Zugriff auf diese RechnungsWerk-Instanz, ohne eine Anmeldung. Der Schlüssel wird nur einmalig angezeigt.")), 1),
			u.value ? (Z(), N(H($), {
				key: 0,
				type: "error",
				text: u.value
			}, null, 8, ["text"])) : n("", !0),
			p.value ? (Z(), N(H($), {
				key: 1,
				type: "success"
			}, {
				default: C(() => [
					R("p", null, G(H(w)("rechnungswerk", "Das ist dein neuer API-Schlüssel:")), 1),
					R("p", null, [R("code", ub, G(p.value), 1)]),
					R("p", null, G(H(w)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er wird nie wieder angezeigt.")), 1),
					J(H(B), { onClick: ne }, {
						default: C(() => [K(G(m.value ? H(w)("rechnungswerk", "Kopiert") : H(w)("rechnungswerk", "Kopieren")), 1)]),
						_: 1
					})
				]),
				_: 1
			})) : n("", !0),
			i.value.length > 0 ? (Z(), V("table", db, [R("thead", null, [R("tr", null, [
				R("th", null, G(H(w)("rechnungswerk", "Name")), 1),
				R("th", null, G(H(w)("rechnungswerk", "Schlüssel")), 1),
				R("th", null, G(H(w)("rechnungswerk", "Rechte")), 1),
				R("th", null, G(H(w)("rechnungswerk", "Anfragen pro Minute")), 1),
				R("th", null, G(H(w)("rechnungswerk", "Zuletzt verwendet")), 1),
				R("th", null, [R("span", fb, G(H(w)("rechnungswerk", "Aktionen")), 1)])
			])]), R("tbody", null, [(Z(!0), V(E, null, X(i.value, (e) => (Z(), V("tr", {
				key: e.id,
				class: Y({ "rw-api-keys__row--revoked": e.revokedAt !== null })
			}, [
				R("td", null, G(e.name), 1),
				R("td", null, [R("code", null, G(e.keyPrefix) + "…", 1)]),
				R("td", null, [R("span", pb, G(y(e.scopes).join(", ")), 1)]),
				R("td", null, G(e.rateLimit ?? H(w)("rechnungswerk", "Standard (60)")), 1),
				R("td", null, [e.revokedAt === null ? e.lastUsedAt ? (Z(), V(E, { key: 1 }, [K(G(ee(e.lastUsedAt)), 1)], 64)) : (Z(), V(E, { key: 2 }, [K(G(H(w)("rechnungswerk", "nie")), 1)], 64)) : (Z(), V(E, { key: 0 }, [K(G(H(w)("rechnungswerk", "Widerrufen")), 1)], 64))]),
				R("td", null, [e.revokedAt === null ? (Z(), N(H(B), {
					key: 0,
					variant: "tertiary",
					disabled: l.value,
					onClick: (t) => h.value = e.id
				}, {
					default: C(() => [K(G(H(w)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])) : n("", !0)])
			], 2))), 128))])])) : (Z(), V("p", mb, G(H(w)("rechnungswerk", "Noch kein API-Schlüssel angelegt.")), 1)),
			J(H(B), {
				variant: "primary",
				disabled: l.value,
				onClick: r[0] ||= (e) => a.value = !0
			}, {
				default: C(() => [K(G(H(w)("rechnungswerk", "API-Schlüssel anlegen")), 1)]),
				_: 1
			}, 8, ["disabled"]),
			a.value ? (Z(), N(H(Mt), {
				key: 4,
				name: H(w)("rechnungswerk", "API-Schlüssel anlegen"),
				onClose: r[5] ||= (e) => a.value = !1
			}, {
				default: C(() => [R("div", hb, [
					R("h3", null, G(H(w)("rechnungswerk", "API-Schlüssel anlegen")), 1),
					R("label", gb, [
						R("span", null, G(H(w)("rechnungswerk", "Name")), 1),
						k(R("input", {
							ref_key: "nameInput",
							ref: g,
							"onUpdate:modelValue": r[1] ||= (e) => o.value = e,
							class: "input",
							type: "text",
							maxlength: "64",
							placeholder: H(w)("rechnungswerk", "z. B. WerkPlus")
						}, null, 8, _b), [[I, o.value]]),
						R("span", vb, G(H(w)("rechnungswerk", "Der Name ist im Protokoll für alle App-Nutzer sichtbar.")), 1)
					]),
					R("div", yb, [R("span", null, G(H(w)("rechnungswerk", "Rechte")), 1), (Z(), V(E, null, X(t, (e) => R("label", {
						key: e,
						class: "rw-api-keys__scope"
					}, [k(R("input", {
						"onUpdate:modelValue": r[2] ||= (e) => s.value = e,
						type: "checkbox",
						value: e
					}, null, 8, bb), [[te, s.value]]), K(" " + G(v(e)), 1)])), 64))]),
					R("label", xb, [R("span", null, G(H(w)("rechnungswerk", "Anfragen pro Minute")), 1), k(R("input", {
						"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
						class: "input",
						type: "number",
						min: "1",
						max: wb,
						placeholder: H(w)("rechnungswerk", "Standard: 60")
					}, null, 8, Sb), [[I, c.value]])]),
					d.value ? (Z(), N(H($), {
						key: 0,
						type: "error"
					}, {
						default: C(() => [R("p", null, G(d.value), 1), f.value ? (Z(), N(Qy, { key: 0 })) : n("", !0)]),
						_: 1
					})) : n("", !0),
					R("div", Cb, [J(H(B), { onClick: r[4] ||= (e) => a.value = !1 }, {
						default: C(() => [K(G(H(w)("rechnungswerk", "Abbrechen")), 1)]),
						_: 1
					}), J(H(B), {
						variant: "primary",
						disabled: l.value || !_.value,
						onClick: x
					}, {
						default: C(() => [K(G(H(w)("rechnungswerk", "Anlegen")), 1)]),
						_: 1
					}, 8, ["disabled"])])
				])]),
				_: 1
			}, 8, ["name"])) : n("", !0),
			J(kp, {
				open: h.value !== null,
				name: H(w)("rechnungswerk", "API-Schlüssel widerrufen"),
				message: H(w)("rechnungswerk", "Programme mit diesem Schlüssel verlieren sofort den Zugang. Widerrufen lässt sich ein Schlüssel nicht rückgängig machen. Fortfahren?"),
				confirmLabel: H(w)("rechnungswerk", "Widerrufen"),
				onClose: r[6] ||= (e) => h.value = null,
				onConfirm: S
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-e6f14bea"]]), Eb = P("/apps/rechnungswerk/api/v1/settings/mcp"), Db = {
	async get() {
		return (await Fe.get(Eb)).data;
	},
	async setSwitchedOn(e) {
		return (await Fe.put(Eb, { switchedOn: e })).data;
	},
	async setKeyDays(e) {
		return (await Fe.put(Eb, { keyDays: e })).data;
	},
	async blockAccess(e) {
		return (await Fe.post(`${Eb}/accesses/${e}/block`)).data;
	},
	async unblockAccess(e) {
		return (await Fe.post(`${Eb}/accesses/${e}/unblock`)).data;
	}
}, Ob = { class: "mcp" }, kb = { class: "mcp__hint" }, Ab = { class: "mcp__hint mcp__hint--small" }, jb = {
	class: "mcp__link",
	href: "https://github.com/cpcMomentum/rechnungswerk/blob/main/docs/mcp.md",
	target: "_blank",
	rel: "noopener noreferrer"
}, Mb = { class: "mcp__subheading" }, Nb = { class: "mcp__row" }, Pb = { class: "mcp__hint mcp__hint--small" }, Fb = { class: "mcp__subheading" }, Ib = {
	key: 5,
	class: "mcp__hint"
}, Lb = {
	key: 6,
	class: "mcp__scroll"
}, Rb = { class: "mcp__table" }, zb = { scope: "col" }, Bb = { scope: "col" }, Vb = { scope: "col" }, Hb = { scope: "col" }, Ub = { scope: "col" }, Wb = { class: "hidden-visually" }, Gb = { scope: "row" }, Kb = { class: "mcp__sub" }, qb = {
	key: 0,
	class: "mcp__blocked"
}, Jb = { class: "mcp__hint mcp__hint--small" }, Yb = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "McpSettings",
	setup(e) {
		let t = D(null), r = D(!1), i = D(""), a = D(""), o = D(""), s = D("");
		async function c() {
			try {
				t.value = await Db.get(), o.value = String(t.value.keyDays);
			} catch (e) {
				i.value = e.response?.status === 403 ? w("rechnungswerk", "Den KI-Zugriff schalten nur Nextcloud-Administratoren ein.") : w("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}
		async function l(e) {
			r.value = !0, a.value = "";
			try {
				t.value = await Db.setSwitchedOn(e);
			} catch (e) {
				a.value = u(e);
			} finally {
				r.value = !1;
			}
		}
		function u(e) {
			return e.response?.data?.error ?? w("rechnungswerk", "Die Einstellung konnte nicht gespeichert werden.");
		}
		async function d() {
			s.value = "";
			let e = Number(o.value);
			if (o.value.trim() === "" || !Number.isInteger(e)) s.value = w("rechnungswerk", "Bitte eine ganze Zahl eingeben.");
			else {
				r.value = !0;
				try {
					t.value = await Db.setKeyDays(e), o.value = String(t.value.keyDays);
				} catch (e) {
					s.value = u(e);
				} finally {
					r.value = !1;
				}
			}
		}
		function f(e) {
			if (e.via === "key") return e.keyName === null ? w("rechnungswerk", "Schlüssel (gelöscht)") : w("rechnungswerk", "Schlüssel „{name}“", { name: e.keyName });
			let t = e.credential.length > 16 ? `${e.credential.slice(0, 16)}…` : e.credential;
			return w("rechnungswerk", "OAuth-Client {id}", { id: t });
		}
		async function p(e, n) {
			r.value = !0, a.value = "";
			try {
				t.value = n ? await Db.blockAccess(e.id) : await Db.unblockAccess(e.id);
			} catch (e) {
				a.value = u(e);
			} finally {
				r.value = !1;
			}
		}
		return Ie(c), (e, c) => (Z(), V("div", Ob, [
			R("p", kb, G(H(w)("rechnungswerk", "Claude kann RechnungsWerk über MCP lesen, Rechnungsentwürfe anlegen, festschreiben, stornieren und versenden, immer mit den Rechten der angemeldeten Person. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			i.value ? (Z(), N(H($), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : n("", !0),
			t.value ? (Z(), V(E, { key: 1 }, [
				t.value.licensed ? n("", !0) : (Z(), N(H($), {
					key: 0,
					type: "info"
				}, {
					default: C(() => [R("p", null, G(H(w)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von Claude ab, die Einstellungen bleiben gespeichert.")), 1), J(Qy)]),
					_: 1
				})),
				J(H(_t), {
					modelValue: t.value.switchedOn,
					disabled: r.value || !t.value.licensed && !t.value.switchedOn,
					type: "switch",
					"onUpdate:modelValue": l
				}, {
					default: C(() => [K(G(H(w)("rechnungswerk", "MCP-Endpunkt eingeschaltet")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				a.value ? (Z(), N(H($), {
					key: 1,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : n("", !0),
				t.value.switchedOn && t.value.ready ? (Z(), N(H($), {
					key: 2,
					type: "success"
				}, {
					default: C(() => [R("p", null, G(H(w)("rechnungswerk", "Der Endpunkt ist eingerichtet. In Claude wird diese Adresse eingetragen:")), 1), R("p", null, [R("code", null, G(t.value.resourceUrl), 1)])]),
					_: 1
				})) : t.value.switchedOn && t.value.problems.length ? (Z(), N(H($), {
					key: 3,
					type: "warning"
				}, {
					default: C(() => [(Z(!0), V(E, null, X(t.value.problems, (e) => (Z(), V("p", {
						key: e,
						class: "mcp__problem"
					}, G(e), 1))), 128))]),
					_: 1
				})) : n("", !0),
				R("p", Ab, [K(G(H(w)("rechnungswerk", "Für Schlüssel ist kein occ nötig: Die Endpunkt-URL wird beim Einschalten automatisch gesetzt, und die Nutzer erzeugen ihre Schlüssel selbst in RechnungsWerk unter Einstellungen › KI-Zugriff. Nur die zugelassenen oidc-Clients für claude.ai werden weiterhin per occ eingetragen. Die Schritte stehen in der Anleitung.")) + " ", 1), R("a", jb, G(H(w)("rechnungswerk", "Anleitung öffnen")), 1)]),
				R("h4", Mb, G(H(w)("rechnungswerk", "Gültigkeit neuer Schlüssel")), 1),
				s.value ? (Z(), N(H($), {
					key: 4,
					type: "error",
					text: s.value
				}, null, 8, ["text"])) : n("", !0),
				R("div", Nb, [J(H(ft), {
					id: "mcp-key-days",
					modelValue: o.value,
					"onUpdate:modelValue": c[0] ||= (e) => o.value = e,
					class: "mcp__days",
					type: "number",
					min: t.value.minKeyDays,
					max: t.value.maxKeyDays,
					labelOutside: !0,
					label: H(w)("rechnungswerk", "Gültigkeit neuer Schlüssel (Tage)"),
					disabled: r.value
				}, null, 8, [
					"modelValue",
					"min",
					"max",
					"label",
					"disabled"
				]), J(H(B), {
					disabled: r.value || o.value === String(t.value.keyDays),
					onClick: d
				}, {
					default: C(() => [K(G(H(w)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				R("p", Pb, G(H(w)("rechnungswerk", "Zwischen {min} und {max} Tagen. Gilt für Schlüssel, die danach erzeugt werden.", {
					min: String(t.value.minKeyDays),
					max: String(t.value.maxKeyDays)
				})), 1),
				R("h4", Fb, G(H(w)("rechnungswerk", "Zugänge")), 1),
				t.value.accesses.length === 0 ? (Z(), V("p", Ib, G(H(w)("rechnungswerk", "Noch keine Verbindungen.")), 1)) : (Z(), V("div", Lb, [R("table", Rb, [R("thead", null, [R("tr", null, [
					R("th", zb, G(H(w)("rechnungswerk", "Person")), 1),
					R("th", Bb, G(H(w)("rechnungswerk", "Seit")), 1),
					R("th", Vb, G(H(w)("rechnungswerk", "Zuletzt benutzt")), 1),
					R("th", Hb, G(H(w)("rechnungswerk", "Status")), 1),
					R("th", Ub, [R("span", Wb, G(H(w)("rechnungswerk", "Aktionen")), 1)])
				])]), R("tbody", null, [(Z(!0), V(E, null, X(t.value.accesses, (e) => (Z(), V("tr", { key: e.id }, [
					R("th", Gb, [K(G(e.displayName) + " ", 1), R("span", Kb, G(f(e)), 1)]),
					R("td", null, G(H(Xy)(e.firstSeen)), 1),
					R("td", null, G(H(Xy)(e.lastUsed)), 1),
					R("td", null, [e.blockedAt === null ? (Z(), V(E, { key: 1 }, [K(G(H(w)("rechnungswerk", "Aktiv")), 1)], 64)) : (Z(), V("span", qb, G(H(w)("rechnungswerk", "Gesperrt")), 1))]),
					R("td", null, [e.blockedAt === null ? (Z(), N(H(B), {
						key: 1,
						disabled: r.value,
						onClick: (t) => p(e, !0)
					}, {
						default: C(() => [K(G(H(w)("rechnungswerk", "Sperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : (Z(), N(H(B), {
						key: 0,
						disabled: r.value,
						onClick: (t) => p(e, !1)
					}, {
						default: C(() => [K(G(H(w)("rechnungswerk", "Entsperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"]))])
				]))), 128))])])])),
				R("p", Jb, G(H(w)("rechnungswerk", "Alle Zugänge auf einmal sperrst du, indem du den MCP-Endpunkt ausschaltest.")), 1)
			], 64)) : n("", !0)
		]));
	}
}), [["__scopeId", "data-v-811d8800"]]), Xb = () => Ls("/license"), Zb = (e) => Bs("/license", { key: e }), Qb = () => Rs("/license/trial", {}), $b = () => Rs("/license/refresh", {}), e8 = () => Vs("/license"), t8 = { class: "rw-werkplus" }, n8 = { class: "rw-hint" }, r8 = ["href"], i8 = { key: 0 }, a8 = { key: 1 }, o8 = ["href"], s8 = {
	key: 6,
	class: "rw-werkplus__facts"
}, c8 = {
	key: 7,
	class: "rw-hint"
}, l8 = {
	key: 8,
	class: "rw-field"
}, u8 = ["placeholder"], d8 = {
	key: 9,
	class: "rw-hint"
}, f8 = { class: "rw-werkplus__actions" }, p8 = { class: "rw-werkplus__privacy" }, m8 = { class: "rw-werkplus__label" }, h8 = { class: "rw-hint" }, g8 = { class: "rw-hint" }, _8 = { class: "rw-hint" }, v8 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "WerkPlusSettings",
	setup(e) {
		let t = Ks(), r = D(null), i = D(""), a = D(!1), o = D(""), s = D(""), c = D(""), l = D(""), u = D(""), d = D(!1), f = D(!1), p = ["TRIAL_ALREADY_USED"], m = L(() => r.value?.canManage === !0 && !r.value.storeTooNew), h = L(() => r.value?.state === "valid" || r.value?.state === "grace"), g = L(() => r.value?.trial === !0 && h.value), _ = L(() => r.value?.trialEnded === !0 || r.value?.trial === !0 && r.value.state === "expired"), v = L(() => r.value?.tier === "werkplus" ? r.value.trial ? w("rechnungswerk", "WerkPlus – Testzeitraum") : "WerkPlus" : w("rechnungswerk", "Frei")), y = L(() => {
			let e = r.value;
			return !e || e.storeTooNew ? "" : e.keySet ? g.value || _.value ? w("rechnungswerk", "Jetzt kaufen") : "" : w("rechnungswerk", "WerkPlus kaufen");
		}), ee = L(() => g.value || _.value), b = L(() => {
			let e = r.value?.licenseValidUntil, t = e ? Math.max(0, Math.ceil((new Date(e).getTime() - Date.now()) / 864e5)) : 0;
			return t === 1 ? w("rechnungswerk", "noch 1 Tag") : w("rechnungswerk", "noch {days} Tage", { days: t });
		}), x = L(() => {
			let e = r.value;
			if (!e) return null;
			if (_.value) return {
				type: "warning",
				text: w("rechnungswerk", "Der Testzeitraum ist beendet. RechnungsWerk arbeitet im freien Umfang weiter, deine Daten bleiben erhalten.")
			};
			switch (e.state) {
				case "valid": return {
					type: "success",
					text: w("rechnungswerk", "WerkPlus ist aktiv.")
				};
				case "grace": return {
					type: "warning",
					text: w("rechnungswerk", "Die Lizenz ist abgelaufen und konnte noch nicht erneuert werden. Die Funktionen bleiben bis {date} erhalten.", { date: e.graceUntil ? S(e.graceUntil) : "" })
				};
				case "expired": return {
					type: "error",
					text: w("rechnungswerk", "Die Lizenz ist abgelaufen. RechnungsWerk arbeitet im freien Umfang weiter.")
				};
				case "invalid": return {
					type: "error",
					text: w("rechnungswerk", "Der gespeicherte Lizenznachweis ist ungültig. Bitte prüfe die Lizenz erneut.")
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
				r.value = await Xb(), o.value = "";
			} catch (e) {
				o.value = e.message ?? w("rechnungswerk", "Lizenzstatus konnte nicht geladen werden.");
			}
		}
		async function T(e) {
			a.value = !0, s.value = "", c.value = "", l.value = "";
			try {
				r.value = await e(), i.value = "";
			} catch (e) {
				let { message: t, code: n } = e, r = t ?? w("rechnungswerk", "WerkPlus hat einen Fehler gemeldet. Bitte versuche es später erneut.");
				n && p.includes(n) ? l.value = r : (s.value = r, c.value = n ?? ""), await re();
			} finally {
				a.value = !1;
			}
		}
		function ie() {
			return u.value = "", T(() => Zb(i.value.trim()));
		}
		function O() {
			return f.value = !1, u.value = "", T(async () => {
				let e = await Qb();
				return u.value = e.key, e.status;
			});
		}
		function ae() {
			return T($b);
		}
		function oe() {
			return d.value = !1, u.value = "", T(e8);
		}
		return Ie(re), (e, p) => (Z(), V("div", t8, [
			R("p", n8, [K(G(H(w)("rechnungswerk", "Mit einem WerkPlus-Schlüssel schaltet RechnungsWerk zusätzliche Funktionen frei. Ohne Schlüssel bleibt alles, wie es ist.")) + " " + G(H(w)("rechnungswerk", "Der Schlüssel gilt für alle Werk-Apps dieser Nextcloud und muss nur in einer davon eingetragen werden.")) + " ", 1), H(t).features ? (Z(), V("a", {
				key: 0,
				class: "rw-werkplus__link",
				href: H(t).features,
				target: "_blank",
				rel: "noopener noreferrer"
			}, G(H(w)("rechnungswerk", "Welche Funktionen WerkPlus bietet")), 9, r8)) : n("", !0)]),
			o.value ? (Z(), N(H($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : n("", !0),
			r.value ? (Z(), V(E, { key: 1 }, [
				r.value.storeTooNew ? (Z(), N(H($), {
					key: 0,
					type: "warning",
					text: H(w)("rechnungswerk", "Eine andere Werk-App hat die Lizenz in einem neueren Format gespeichert. Bitte aktualisiere RechnungsWerk.")
				}, null, 8, ["text"])) : n("", !0),
				x.value ? (Z(), N(H($), {
					key: 1,
					type: x.value.type,
					text: x.value.text
				}, null, 8, ["type", "text"])) : n("", !0),
				u.value ? (Z(), N(H($), {
					key: 2,
					type: "success",
					class: "rw-werkplus__trial-key"
				}, {
					default: C(() => [
						h.value ? (Z(), V("p", i8, G(H(w)("rechnungswerk", "Der Testzeitraum läuft. Das ist dein WerkPlus-Schlüssel:")), 1)) : (Z(), V("p", a8, G(H(w)("rechnungswerk", "Der Testzeitraum ist gestartet, die Lizenz konnte aber noch nicht geprüft werden. Mit „Jetzt prüfen“ versuchst du es erneut. Das ist dein WerkPlus-Schlüssel:")), 1)),
						R("p", null, [R("code", null, G(u.value), 1)]),
						R("p", null, G(H(w)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er ist hinterlegt, wird aber nur jetzt vollständig angezeigt.")), 1)
					]),
					_: 1
				})) : n("", !0),
				l.value ? (Z(), N(H($), {
					key: 3,
					type: "info",
					text: l.value
				}, null, 8, ["text"])) : n("", !0),
				s.value ? (Z(), N(H($), {
					key: 4,
					type: "error"
				}, {
					default: C(() => [R("p", null, G(s.value), 1), c.value === "TRIAL_UNAVAILABLE" && H(t).trial ? (Z(), V("a", {
						key: 0,
						class: "rw-werkplus__link",
						href: H(t).trial,
						target: "_blank",
						rel: "noopener noreferrer"
					}, G(H(w)("rechnungswerk", "Testzeitraum auf werkwolke.de")), 9, o8)) : n("", !0)]),
					_: 1
				})) : r.value.lastError && !_.value ? (Z(), N(H($), {
					key: 5,
					type: "warning",
					text: r.value.lastError.message
				}, null, 8, ["text"])) : n("", !0),
				r.value.keySet ? (Z(), V("dl", s8, [
					R("dt", null, G(H(w)("rechnungswerk", "Tarif")), 1),
					R("dd", null, G(v.value), 1),
					g.value && r.value.licenseValidUntil ? (Z(), V(E, { key: 0 }, [R("dt", null, G(H(w)("rechnungswerk", "Testzeitraum läuft bis")), 1), R("dd", null, G(S(r.value.licenseValidUntil)) + " (" + G(b.value) + ")", 1)], 64)) : !r.value.trial && r.value.licenseValidUntil && h.value ? (Z(), V(E, { key: 1 }, [te(r.value.licenseValidUntil) ? (Z(), V(E, { key: 0 }, [R("dt", null, G(H(w)("rechnungswerk", "Laufzeit")), 1), R("dd", null, G(H(w)("rechnungswerk", "abgelaufen, Karenz bis {date}", { date: r.value.graceUntil ? S(r.value.graceUntil) : "" })), 1)], 64)) : (Z(), V(E, { key: 1 }, [R("dt", null, G(H(w)("rechnungswerk", "Laufzeit bis")), 1), R("dd", null, G(S(r.value.licenseValidUntil)), 1)], 64))], 64)) : n("", !0),
					r.value.licensedEmployees ? (Z(), V(E, { key: 2 }, [R("dt", null, G(H(w)("rechnungswerk", "Lizenzierte Mitarbeitende")), 1), R("dd", null, G(r.value.licensedEmployees), 1)], 64)) : n("", !0),
					R("dt", null, G(H(w)("rechnungswerk", "Letzte erfolgreiche Prüfung")), 1),
					R("dd", null, G(r.value.lastCheckAt ? ne(r.value.lastCheckAt) : H(w)("rechnungswerk", "noch keine")), 1),
					R("dt", null, G(H(w)("rechnungswerk", "Schlüssel")), 1),
					R("dd", null, G(r.value.keyHint), 1)
				])) : n("", !0),
				!r.value.canManage && !r.value.storeTooNew ? (Z(), V("p", c8, G(H(w)("rechnungswerk", "Den Schlüssel können nur Nextcloud-Admins eintragen oder entfernen, weil er für alle Werk-Apps dieser Nextcloud gilt.")), 1)) : n("", !0),
				m.value ? (Z(), V("label", l8, [R("span", null, G(H(w)("rechnungswerk", "WerkPlus-Schlüssel")), 1), k(R("input", {
					"onUpdate:modelValue": p[0] ||= (e) => i.value = e,
					class: "rw-input",
					type: "text",
					autocomplete: "off",
					spellcheck: "false",
					placeholder: r.value.keySet ? H(w)("rechnungswerk", "gespeichert, leer lassen") : "wp_…"
				}, null, 8, u8), [[I, i.value]])])) : n("", !0),
				ee.value ? (Z(), V("p", d8, G(H(w)("rechnungswerk", "Mit dem Kauf bekommst du einen eigenen Schlüssel. Trage ihn hier ein, er ersetzt den Testschlüssel.")), 1)) : n("", !0),
				R("div", f8, [
					m.value ? (Z(), N(H(B), {
						key: 0,
						variant: "primary",
						disabled: a.value || !i.value.trim() && !r.value.keySet,
						onClick: ie
					}, {
						default: C(() => [K(G(r.value.keySet ? H(w)("rechnungswerk", "Speichern und prüfen") : H(w)("rechnungswerk", "Schlüssel prüfen und speichern")), 1)]),
						_: 1
					}, 8, ["disabled"])) : n("", !0),
					m.value && !r.value.keySet ? (Z(), N(H(B), {
						key: 1,
						disabled: a.value,
						onClick: p[1] ||= (e) => f.value = !0
					}, {
						default: C(() => [K(G(H(w)("rechnungswerk", "30 Tage testen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : n("", !0),
					y.value && H(t).buy ? (Z(), N(H(B), {
						key: 2,
						href: H(t).buy,
						target: "_blank"
					}, {
						default: C(() => [K(G(y.value), 1)]),
						_: 1
					}, 8, ["href"])) : n("", !0),
					r.value.keySet && !r.value.storeTooNew ? (Z(), N(H(B), {
						key: 3,
						disabled: a.value,
						onClick: ae
					}, {
						default: C(() => [K(G(H(w)("rechnungswerk", "Jetzt prüfen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : n("", !0),
					m.value && r.value.keySet ? (Z(), N(H(B), {
						key: 4,
						variant: "tertiary",
						disabled: a.value,
						onClick: p[2] ||= (e) => d.value = !0
					}, {
						default: C(() => [K(G(H(w)("rechnungswerk", "Schlüssel entfernen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : n("", !0)
				]),
				R("div", p8, [
					R("span", m8, G(H(w)("rechnungswerk", "Was an WerkPlus übertragen wird")), 1),
					R("p", h8, G(H(w)("rechnungswerk", "Eine aus dieser Nextcloud abgeleitete Kennung, die Versionen der aktivierten Werk-Apps und, sobald vorhanden, der Schlüssel. Nicht übertragen werden Rechnungen, Kunden oder andere Belegdaten, Personendaten, Nextcloud-Benutzer- oder Datei-IDs.")), 1),
					R("p", g8, G(H(w)("rechnungswerk", "Die Lizenz wird auf diesem Server geprüft. Ist WerkPlus nicht erreichbar, arbeitet RechnungsWerk normal weiter.")), 1),
					R("p", _8, [K(G(H(w)("rechnungswerk", "Kennung dieser Nextcloud:")) + " ", 1), R("code", null, G(r.value.instanceUuid), 1)])
				])
			], 64)) : n("", !0),
			J(kp, {
				open: f.value,
				name: H(w)("rechnungswerk", "WerkPlus 30 Tage testen"),
				message: H(w)("rechnungswerk", "Der Testzeitraum läuft 30 Tage, braucht keine Zahlungsdaten, gilt für alle Werk-Apps dieser Nextcloud und ist je Nextcloud nur einmal möglich. Jetzt starten?"),
				confirmLabel: H(w)("rechnungswerk", "Testzeitraum starten"),
				onClose: p[3] ||= (e) => f.value = !1,
				onConfirm: O
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			J(kp, {
				open: d.value,
				name: H(w)("rechnungswerk", "WerkPlus-Schlüssel entfernen"),
				message: H(w)("rechnungswerk", "Der Schlüssel wird für alle Werk-Apps dieser Nextcloud entfernt, sie arbeiten danach im freien Umfang. Den Schlüssel kannst du jederzeit wieder eintragen. Fortfahren?"),
				confirmLabel: H(w)("rechnungswerk", "Entfernen"),
				onClose: p[4] ||= (e) => d.value = !1,
				onConfirm: oe
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-6a87e4b9"]]);
function y8(e) {
	if (typeof e != "string") return null;
	let t = e.trim().replace(/^#/, "");
	if (t.length === 3 && (t = t.split("").map((e) => e + e).join("")), !/^[0-9a-fA-F]{6}$/.test(t)) return null;
	let n = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, r = parseInt(t, 16);
	return .2126 * n(r >> 16 & 255) + .7152 * n(r >> 8 & 255) + .0722 * n(r & 255);
}
function b8(e, t) {
	let [n, r] = e > t ? [e, t] : [t, e];
	return (n + .05) / (r + .05);
}
function x8(e) {
	let t = y8(e);
	return t === null ? "#000000" : b8(t, 1) >= b8(t, 0) ? "#ffffff" : "#000000";
}
function S8(e) {
	let t = y8(e);
	return t !== null && b8(t, 1) < 4.5;
}
// src/utils/invoiceNumber.ts
function C8(e, t, n, r, i) {
	return e.replace(/\{YYYY\}/g, String(n).padStart(4, "0")).replace(/\{YY\}/g, String(n % 100).padStart(2, "0")).replace(/\{MM\}/g, String(r).padStart(2, "0")).replace(/\{DD\}/g, String(i).padStart(2, "0")).replace(/\{(#+)\}/g, (e, n) => String(t).padStart(n.length, "0"));
}
// src/utils/fileName.ts
var w8 = {
	ä: "ae",
	ö: "oe",
	ü: "ue",
	ß: "ss",
	Ä: "Ae",
	Ö: "Oe",
	Ü: "Ue"
};
function T8(e, t) {
	let n = (e) => String(e).padStart(2, "0"), r = {
		"{nummer}": t.nummer,
		"{YYYY}": String(t.date.getFullYear()),
		"{MM}": n(t.date.getMonth() + 1),
		"{DD}": n(t.date.getDate()),
		"{kunde}": t.kunde.replace(/[äöüßÄÖÜ]/g, (e) => w8[e] ?? e),
		"{typ}": t.typ
	}, i = e.replace(/\{nummer\}|\{YYYY\}|\{MM\}|\{DD\}|\{kunde\}|\{typ\}/g, (e) => r[e]);
	return i = i.replace(/[/\\:*?"<>|]/g, "-").replace(/\s+/g, " ").replace(/^[\s.]+|[\s.]+$/g, "").slice(0, 120), (i || "rechnung-1") + ".pdf";
}
// src/views/SettingsView.vue?vue&type=script&setup=true&lang.ts
var E8 = { class: "rw-view rw-view--narrow" }, D8 = { class: "rw-settings-title" }, O8 = {
	key: 0,
	class: "rw-settingspage"
}, k8 = { class: "rw-settingspage__content" }, A8 = { class: "rw-section" }, j8 = { class: "rw-field" }, M8 = { class: "rw-field" }, N8 = { class: "rw-form-row" }, P8 = { class: "rw-field" }, F8 = { class: "rw-field" }, I8 = { class: "rw-form-row" }, L8 = { class: "rw-field" }, R8 = ["placeholder"], z8 = { class: "rw-field" }, B8 = ["placeholder"], V8 = { class: "rw-form-row" }, H8 = { class: "rw-field" }, U8 = ["placeholder"], W8 = { class: "rw-field" }, G8 = ["placeholder"], K8 = { class: "rw-field" }, q8 = ["placeholder"], J8 = { class: "rw-hint" }, Y8 = { class: "rw-form-row" }, X8 = { class: "rw-field" }, Z8 = { class: "rw-field" }, Q8 = { class: "rw-field" }, $8 = { class: "rw-hint" }, ex = { class: "rw-field" }, tx = ["value"], nx = { class: "rw-hint" }, rx = { class: "rw-section" }, ix = { class: "rw-form-row" }, ax = { class: "rw-field" }, ox = { class: "rw-field" }, sx = { class: "rw-field" }, cx = { class: "rw-hint" }, lx = { class: "rw-section" }, ux = { class: "rw-field rw-field--inline" }, dx = { class: "rw-accent" }, fx = ["aria-label"], px = { class: "rw-field" }, mx = { class: "rw-accent-preview" }, hx = { class: "rw-hint" }, gx = {
	key: 0,
	class: "rw-hint"
}, _x = { class: "rw-field" }, vx = { class: "rw-logo" }, yx = ["src", "alt"], bx = {
	key: 1,
	class: "rw-logo__empty"
}, xx = { class: "rw-logo__actions" }, Sx = { class: "rw-hint" }, Cx = { class: "rw-field" }, wx = { class: "rw-hint" }, Tx = { class: "rw-field" }, Ex = { class: "rw-hint" }, Dx = { class: "rw-field" }, Ox = ["placeholder"], kx = { class: "rw-hint" }, Ax = { class: "rw-section" }, jx = { class: "rw-field" }, Mx = { class: "rw-hint" }, Nx = { class: "rw-field" }, Px = { class: "rw-hint" }, Fx = { class: "rw-field rw-reset-mode" }, Ix = { class: "rw-hint" }, Lx = { class: "rw-section" }, Rx = { class: "rw-field" }, zx = { class: "rw-hint" }, Bx = { class: "rw-field rw-reset-mode" }, Vx = { class: "rw-hint" }, Hx = { class: "rw-section" }, Ux = { class: "rw-field" }, Wx = { class: "rw-hint" }, Gx = { class: "rw-section" }, Kx = {
	key: 0,
	class: "rw-field"
}, qx = ["placeholder"], Jx = { class: "rw-hint" }, Yx = {
	key: 1,
	class: "rw-field tax-rate-field"
}, Xx = ["value"], Zx = { class: "rw-field" }, Qx = ["onUpdate:modelValue", "aria-label"], $x = ["onUpdate:modelValue", "placeholder"], e5 = { class: "rw-hint" }, t5 = { class: "rw-field" }, n5 = ["placeholder"], r5 = { class: "rw-section" }, i5 = { class: "rw-field rw-field--narrow" }, a5 = { class: "rw-hint" }, o5 = { class: "rw-section" }, s5 = { class: "rw-field" }, c5 = { class: "rw-hint" }, l5 = { class: "rw-form-row" }, u5 = { class: "rw-field" }, d5 = { class: "rw-field" }, f5 = { class: "rw-section" }, p5 = { class: "rw-field" }, m5 = { class: "rw-archive-folder" }, h5 = {
	key: 0,
	class: "rw-archive-folder__path"
}, g5 = {
	key: 1,
	class: "rw-archive-folder__empty"
}, _5 = { class: "rw-field" }, v5 = ["placeholder"], y5 = { class: "rw-hint" }, b5 = { class: "rw-section" }, x5 = { class: "rw-hint" }, S5 = { class: "rw-form-row" }, C5 = { class: "rw-field" }, w5 = { class: "rw-field rw-field--narrow" }, T5 = { class: "rw-field rw-field--narrow" }, E5 = { value: "none" }, D5 = { class: "rw-form-row" }, O5 = { class: "rw-field" }, k5 = { class: "rw-field" }, A5 = ["placeholder"], j5 = { class: "smtp-test" }, M5 = { class: "rw-section" }, N5 = { class: "rw-hint" }, P5 = { class: "rw-form-row" }, F5 = { class: "rw-field" }, I5 = { class: "rw-field rw-field--narrow" }, L5 = { class: "rw-field rw-field--narrow" }, R5 = { class: "rw-form-row" }, z5 = { class: "rw-field" }, B5 = { class: "rw-field" }, V5 = ["placeholder"], H5 = { class: "rw-section" }, U5 = { class: "rw-hint" }, W5 = { class: "rw-section" }, G5 = { class: "rw-hint rw-access-intro" }, K5 = { class: "rw-access-group" }, q5 = { class: "rw-access-label" }, J5 = { class: "rw-hint rw-access-desc" }, Y5 = { class: "rw-access-group" }, X5 = { class: "rw-access-label" }, Z5 = { class: "rw-hint rw-access-desc" }, Q5 = { class: "rw-section" }, $5 = { class: "rw-section" }, e7 = { class: "rw-section" }, t7 = { class: "rw-action-bar" }, n7 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "SettingsView",
	setup(e) {
		let t = Wr(), r = ju(), i = D([]);
		j(() => r.settings, () => {
			if (r.settings === null) return;
			let e = r.taxRateOptions.value;
			i.value = e.map((e) => ({
				percentInput: Wu(e.rateBp),
				label: e.label ?? ""
			}));
		}, { immediate: !0 });
		let a = D(null), o = [
			{
				value: "left",
				label: w("rechnungswerk", "Links")
			},
			{
				value: "center",
				label: w("rechnungswerk", "Mittig")
			},
			{
				value: "right",
				label: w("rechnungswerk", "Rechts")
			}
		], s = {
			customerNumber: w("rechnungswerk", "Kundennummer"),
			contactPerson: w("rechnungswerk", "Ansprechpartner"),
			orderNumber: w("rechnungswerk", "Bestellnummer"),
			referenceNumber: w("rechnungswerk", "Referenznummer"),
			buyerReference: w("rechnungswerk", "Leitweg-ID"),
			contractNumber: w("rechnungswerk", "Vertragsnummer"),
			projectReference: w("rechnungswerk", "Projekt"),
			supplierNumber: w("rechnungswerk", "Lieferantennummer")
		}, c = Su.map((e) => ({
			value: e,
			label: s[e]
		}));
		function l(e, t) {
			a.value && (a.value.infoHidden = O3(a.value.infoHidden, e, t));
		}
		let u = D([]), d = L(() => {
			let e = u.value, t = a.value?.timezone ?? "";
			return t !== "" && !e.includes(t) && (e = [t, ...e]), [{
				id: "",
				label: w("rechnungswerk", "Automatisch")
			}, ...e.map((e) => ({
				id: e,
				label: e
			}))];
		}), f = L({
			get: () => a.value?.timezone ?? "",
			set(e) {
				a.value && (a.value.timezone = e || null);
			}
		}), p = L(() => !!a.value?.vatId?.trim() || !!a.value?.registerNumber?.trim()), m = L(() => [
			{
				label: w("rechnungswerk", "Firma"),
				items: [
					{
						key: "firma",
						label: w("rechnungswerk", "Firma"),
						icon: P3
					},
					{
						key: "bank",
						label: w("rechnungswerk", "Bankverbindung"),
						icon: B3
					},
					{
						key: "branding",
						label: w("rechnungswerk", "Branding"),
						icon: K3
					}
				]
			},
			{
				label: w("rechnungswerk", "Belege"),
				items: [
					{
						key: "rechnungsnummer",
						label: w("rechnungswerk", "Rechnungsnummer"),
						icon: is
					},
					{
						key: "angebotsnummer",
						label: w("rechnungswerk", "Angebotsnummer"),
						icon: Q3
					},
					{
						key: "dateiname",
						label: w("rechnungswerk", "PDF-Dateiname"),
						icon: Za
					},
					{
						key: "texte",
						label: w("rechnungswerk", "Standardtexte"),
						icon: i6
					}
				]
			},
			{
				label: w("rechnungswerk", "Buchhaltung"),
				items: [{
					key: "steuer",
					label: w("rechnungswerk", "Steuer"),
					icon: u6
				}, {
					key: "zahlung",
					label: w("rechnungswerk", "Zahlung"),
					icon: g6
				}]
			},
			{
				label: w("rechnungswerk", "Versand"),
				items: [
					{
						key: "versand",
						label: w("rechnungswerk", "Versand"),
						icon: S6
					},
					{
						key: "smtp",
						label: w("rechnungswerk", "Eigenes SMTP-Konto"),
						icon: O6
					},
					{
						key: "datev",
						label: w("rechnungswerk", "DATEV-Rückmeldung"),
						icon: P6
					}
				]
			},
			{
				label: w("rechnungswerk", "Ablage & Zugriff"),
				items: [{
					key: "ablage",
					label: w("rechnungswerk", "Ablage in Nextcloud"),
					icon: B6
				}, {
					key: "zugriff",
					label: w("rechnungswerk", "Zugriff & Administration"),
					icon: K6
				}]
			},
			{
				label: w("rechnungswerk", "Lizenz"),
				items: [
					{
						key: "werkplus",
						label: w("rechnungswerk", "WerkPlus"),
						icon: Q6
					},
					{
						key: "apikeys",
						label: w("rechnungswerk", "API-Schlüssel"),
						icon: ib
					},
					{
						key: "mcp",
						label: w("rechnungswerk", "KI-Zugriff über MCP"),
						icon: Ny
					}
				]
			}
		]), h = D("firma");
		function g() {
			t.push({ name: "text-snippets" });
		}
		let _ = D(null), v = D(!1), y = D(""), ee = D(null);
		async function x(e) {
			y.value = e, await Je(), ee.value?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}
		let S = D(!1), te = D(!1), ne = D(!1), re = D(!1), T = D(!1), ie = D(0), O = D((/* @__PURE__ */ new Date()).getFullYear()), ae = D((/* @__PURE__ */ new Date()).getMonth() + 1), oe = D((/* @__PURE__ */ new Date()).getDate()), se = D(null), ce = D(0), le = D(null), A = D(null), ue = L(() => a.value?.accentColor || "#2c3e50"), de = L(() => ({
			background: ue.value,
			color: x8(ue.value)
		})), fe = L(() => S8(ue.value));
		function M(e) {
			a.value && (a.value.accentColor = e ?? null);
		}
		let pe = D([]), me = D([]), he = D([]), P = D(!1), ge = D(!1), F = D(""), _e = null, ve = D(""), ye = D(""), be = D(!1), xe = D(""), Se = D(!1), we = D(!1), Te = L(() => a.value?.logoFileId ? Ou(a.value.logoFileId) : ""), Ee = L(() => P.value ? w("rechnungswerk", "Suche läuft\xA0…") : F.value.trim().length < 2 ? w("rechnungswerk", "Tippe einen Namen (mind. 2 Zeichen), um Nutzer oder Gruppen zu finden.") : w("rechnungswerk", "Keine Treffer.")), De = L(() => a.value?.numberResetMode === "continuous" || O.value === se.value ? ie.value : 0), Oe = L(() => De.value + 1), ke = L(() => {
			if (!a.value) return "";
			let e = A.value && A.value > 0 ? A.value : Oe.value;
			return C8(a.value.numberFormat || "RE-{YYYY}-{####}", e, O.value, ae.value, oe.value);
		}), Ae = L(() => {
			if (!a.value) return "";
			let e = a.value.quoteNumberResetMode === "continuous" || O.value === le.value ? ce.value : 0;
			return C8(a.value.quoteNumberFormat || "AN-{YYYY}-{####}", e + 1, O.value, ae.value, oe.value);
		}), je = L(() => a.value ? T8(a.value.fileNameFormat || "{nummer}", {
			nummer: ke.value,
			date: /* @__PURE__ */ new Date(),
			kunde: "Muster GmbH",
			typ: "Rechnung"
		}) : "");
		Ie(async () => {
			try {
				await r.fetch(), Pe();
				let e = await cc();
				pe.value = Me(e.admins), me.value = Me(e.users);
			} catch (e) {
				U(e, w("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function Me(e) {
			return e.map((e) => ({
				id: e,
				type: e.startsWith("group:") ? "group" : "user",
				displayName: e.replace(/^(user|group):/, "")
			}));
		}
		function Ne(e) {
			F.value = e, _e && clearTimeout(_e), e.trim().length < 2 ? (he.value = [], P.value = !1) : (P.value = !0, _e = setTimeout(async () => {
				try {
					he.value = await uc(e.trim());
				} catch {
					he.value = [];
				} finally {
					P.value = !1;
				}
			}, 300));
		}
		function Pe() {
			let e = r.settings;
			if (e) {
				ie.value = e.numberCounter, se.value = e.numberCounterYear, ce.value = e.quoteNumberCounter, le.value = e.quoteNumberCounterYear;
				{
					let t = e.numberResetMode === "continuous" || O.value === e.numberCounterYear ? e.numberCounter : 0;
					A.value = t + 1;
				}
				_.value = e.archiveFolderPath ?? null, u.value = e.timezones ?? [], a.value = {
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
					closingDefault: e.closingDefault
				};
			}
		}
		function Fe(e) {
			a.value && (e ? S.value = !0 : a.value.smallBusiness = !1);
		}
		function Le() {
			S.value = !1, a.value && (a.value.smallBusiness = !0);
		}
		function Re(e) {
			a.value && (e ? te.value = !0 : a.value.datevAutoSend = !1);
		}
		function ze() {
			te.value = !1, a.value && (a.value.datevAutoSend = !0);
		}
		function Be(e) {
			a.value && (e ? ne.value = !0 : a.value.archiveEnabled = !1);
		}
		function Ve() {
			ne.value = !1, a.value && (a.value.archiveEnabled = !0);
		}
		function He(e) {
			a.value && e !== a.value.numberResetMode && (e === "continuous" ? re.value = !0 : a.value.numberResetMode = "yearly");
		}
		function Ue() {
			re.value = !1, a.value && (a.value.numberResetMode = "continuous");
		}
		function We(e) {
			a.value && e !== a.value.quoteNumberResetMode && (e === "continuous" ? T.value = !0 : a.value.quoteNumberResetMode = "yearly");
		}
		function Ge() {
			T.value = !1, a.value && (a.value.quoteNumberResetMode = "continuous");
		}
		async function z() {
			let e;
			try {
				e = await Wy(w("rechnungswerk", "Zielordner für die Ablage wählen")).setMultiSelect(!1).setMimeTypeFilter(["httpd/unix-directory"]).allowDirectories(!0).addButton({
					label: w("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof Vy) return;
				U(e, w("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				v.value = !0, y.value = "";
				try {
					let t = await ku(e);
					a.value && (a.value.archiveFolderId = t.archiveFolderId), _.value = t.archiveFolderPath;
				} catch (e) {
					U(e, w("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				} finally {
					v.value = !1;
				}
			}
		}
		async function Ke() {
			v.value = !0, y.value = "";
			try {
				await Au(), a.value && (a.value.archiveFolderId = null, a.value.archiveEnabled = !1), _.value = null;
			} catch (e) {
				U(e, w("rechnungswerk", "Zielordner konnte nicht entfernt werden."));
			} finally {
				v.value = !1;
			}
		}
		async function qe() {
			let e;
			try {
				e = await Wy(w("rechnungswerk", "Firmenlogo wählen")).setMultiSelect(!1).setMimeTypeFilter([
					"image/png",
					"image/jpeg",
					"image/gif"
				]).addButton({
					label: w("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof Vy) return;
				U(e, w("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				we.value = !0, y.value = "";
				try {
					let t = await Eu(e);
					a.value && (a.value.logoFileId = t.logoFileId);
				} catch (e) {
					U(e, w("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				} finally {
					we.value = !1;
				}
			}
		}
		async function Ye() {
			we.value = !0, y.value = "";
			try {
				await Du(), a.value && (a.value.logoFileId = null);
			} catch (e) {
				U(e, w("rechnungswerk", "Logo konnte nicht entfernt werden."));
			} finally {
				we.value = !1;
			}
		}
		async function Xe() {
			if (!a.value) return;
			y.value = "";
			let e = (a.value.numberFormat || "").trim();
			if (a.value.numberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(e)) {
				x(w("rechnungswerk", "Bei jährlichem Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let t = A.value;
			if (t == null || !Number.isInteger(t) || t < 1) {
				x(w("rechnungswerk", "Die nächste Rechnungsnummer muss eine ganze Zahl ab 1 sein."));
				return;
			}
			if (t < Oe.value) {
				x(w("rechnungswerk", "Die nächste Rechnungsnummer muss mindestens {min} sein, da bereits die Nummer {issued} vergeben wurde.", {
					min: Oe.value,
					issued: De.value
				}));
				return;
			}
			let n = (a.value.quoteNumberFormat || "").trim();
			if (a.value.quoteNumberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(n)) {
				x(w("rechnungswerk", "Bei jährlichem Angebots-Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let o = (a.value.fileNameFormat || "").trim();
			if (o !== "" && !o.includes("{nummer}")) {
				x(w("rechnungswerk", "Das Dateinamen-Schema muss den Platzhalter {nummer} enthalten, damit Dateinamen eindeutig bleiben."));
				return;
			}
			let s = [
				{
					value: a.value.contactEmail,
					label: w("rechnungswerk", "Kontakt-E-Mail")
				},
				{
					value: a.value.smtpFromEmail,
					label: w("rechnungswerk", "Absender-E-Mail")
				},
				{
					value: a.value.datevUploadMail,
					label: w("rechnungswerk", "DATEV-Upload-Mail")
				}
			];
			for (let { value: e, label: t } of s) {
				let n = (e || "").trim();
				if (n !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n)) {
					x(w("rechnungswerk", "Bitte eine gültige E-Mail-Adresse angeben ({field}).", { field: t }));
					return;
				}
			}
			let c = [];
			for (let e of i.value) {
				let t = Uu(e.percentInput);
				if (t === null) {
					x(w("rechnungswerk", "Steuersätze sind ganzzahlige Prozentwerte mit einer Nachkommastelle (0 bis 99,9 %)."));
					return;
				}
				let n = e.label.trim();
				c.push({
					rateBp: t,
					label: n === "" ? null : n
				});
			}
			if (!a.value.smallBusiness && !c.some((e) => e.rateBp === a.value.defaultTaxRateBp)) x(w("rechnungswerk", "Der Standard-USt-Satz muss einer der konfigurierten Steuersätze sein."));
			else {
				ge.value = !0;
				try {
					let e = { ...a.value };
					e.taxRates = c, t > Oe.value && (e.numberCounter = t - 1), delete e.logoFileId, delete e.archiveFolderId, ve.value !== "" && (e.smtpPassword = ve.value), ye.value !== "" && (e.imapPassword = ye.value);
					try {
						await r.save(e);
					} catch (e) {
						U(e, w("rechnungswerk", "Speichern der Einstellungen fehlgeschlagen."));
						return;
					}
					try {
						await lc({
							admins: pe.value.map((e) => e.id),
							users: me.value.map((e) => e.id)
						});
					} catch (e) {
						U(e, w("rechnungswerk", "Einstellungen gespeichert, aber die Zugriffsrechte konnten nicht gespeichert werden. Bitte erneut speichern."));
						return;
					}
					ve.value = "", ye.value = "", Pe();
				} finally {
					ge.value = !1;
				}
			}
		}
		async function Ze() {
			if (a.value?.smtpHost) {
				be.value = !0, xe.value = "";
				try {
					await Cu({
						host: a.value.smtpHost,
						port: a.value.smtpPort ?? 587,
						security: a.value.smtpSecurity || "starttls",
						user: a.value.smtpUser ?? "",
						password: ve.value
					}), Se.value = !0, xe.value = w("rechnungswerk", "Verbindung erfolgreich.");
				} catch (e) {
					Se.value = !1, xe.value = e.message ?? w("rechnungswerk", "Verbindung fehlgeschlagen.");
				} finally {
					be.value = !1;
				}
			}
		}
		function U(e, t) {
			x(e.message ?? t), console.error("[rechnungswerk] settings:", e);
		}
		return (e, t) => (Z(), V("div", E8, [
			R("h2", D8, G(H(w)("rechnungswerk", "Verwaltung")), 1),
			R("div", {
				ref_key: "errorAnchor",
				ref: ee
			}, [y.value ? (Z(), N(H($), {
				key: 0,
				type: "error",
				text: y.value
			}, null, 8, ["text"])) : n("", !0)], 512),
			a.value ? (Z(), V("div", O8, [J(Ly, {
				groups: m.value,
				modelValue: h.value,
				ariaLabel: H(w)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": t[0] ||= (e) => h.value = e
			}, null, 8, [
				"groups",
				"modelValue",
				"ariaLabel"
			]), R("div", k8, [
				k(R("section", A8, [
					R("h3", null, G(H(w)("rechnungswerk", "Firma")), 1),
					R("label", j8, [R("span", null, G(H(w)("rechnungswerk", "Firmenname")), 1), k(R("input", {
						"onUpdate:modelValue": t[1] ||= (e) => a.value.companyName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.companyName]])]),
					R("label", M8, [R("span", null, G(H(w)("rechnungswerk", "Adresse")), 1), k(R("textarea", {
						"onUpdate:modelValue": t[2] ||= (e) => a.value.companyAddress = e,
						class: "rw-input",
						rows: "3"
					}, null, 512), [[I, a.value.companyAddress]])]),
					R("div", N8, [R("label", P8, [R("span", null, G(H(w)("rechnungswerk", "USt-IdNr.")), 1), k(R("input", {
						"onUpdate:modelValue": t[3] ||= (e) => a.value.vatId = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.vatId]])]), R("label", F8, [R("span", null, G(H(w)("rechnungswerk", "Steuernummer")), 1), k(R("input", {
						"onUpdate:modelValue": t[4] ||= (e) => a.value.taxNumber = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.taxNumber]])])]),
					R("div", I8, [R("label", L8, [R("span", null, G(H(w)("rechnungswerk", "Registergericht")), 1), k(R("input", {
						"onUpdate:modelValue": t[5] ||= (e) => a.value.registerCourt = e,
						class: "rw-input",
						type: "text",
						placeholder: H(w)("rechnungswerk", "z. B. Amtsgericht Stuttgart")
					}, null, 8, R8), [[I, a.value.registerCourt]])]), R("label", z8, [R("span", null, G(H(w)("rechnungswerk", "Registernummer")), 1), k(R("input", {
						"onUpdate:modelValue": t[6] ||= (e) => a.value.registerNumber = e,
						class: "rw-input",
						type: "text",
						placeholder: H(w)("rechnungswerk", "z. B. HRB 12345")
					}, null, 8, B8), [[I, a.value.registerNumber]])])]),
					R("div", V8, [R("label", H8, [R("span", null, G(H(w)("rechnungswerk", "Sitz")), 1), k(R("input", {
						"onUpdate:modelValue": t[7] ||= (e) => a.value.registeredOffice = e,
						class: "rw-input",
						type: "text",
						placeholder: H(w)("rechnungswerk", "z. B. Stuttgart")
					}, null, 8, U8), [[I, a.value.registeredOffice]])]), R("label", W8, [R("span", null, G(H(w)("rechnungswerk", "Webseite")), 1), k(R("input", {
						"onUpdate:modelValue": t[8] ||= (e) => a.value.website = e,
						class: "rw-input",
						type: "text",
						placeholder: H(w)("rechnungswerk", "z. B. www.beispiel.de")
					}, null, 8, G8), [[I, a.value.website]])])]),
					R("label", K8, [R("span", null, G(H(w)("rechnungswerk", "Geschäftsführung oder Vorstand")), 1), k(R("input", {
						"onUpdate:modelValue": t[9] ||= (e) => a.value.management = e,
						class: "rw-input",
						type: "text",
						placeholder: H(w)("rechnungswerk", "z. B. Geschäftsführer: Max Mustermann")
					}, null, 8, q8), [[I, a.value.management]])]),
					R("p", J8, G(H(w)("rechnungswerk", "Pflichtangaben im Fuß: GmbH, UG und AG nennen Sitz, Registergericht und Registernummer, dazu GmbH und UG alle Geschäftsführer, eine AG alle Vorstandsmitglieder und den Vorsitz des Vorstands, jeweils mit ausgeschriebenem Vornamen. Gibt es einen Aufsichtsrat, gehört dessen Vorsitz in den zusätzlichen Text im Fuß. Eine GmbH & Co. KG nennt dort zusätzlich Firma, Sitz, Registergericht, Registernummer und Geschäftsführer der Komplementärin. Eingetragene Kaufleute, OHG und KG nennen Sitz, Registergericht und Registernummer. Der Sitz ist der Ort laut Handelsregister und steht zusätzlich zur Anschrift, auch wenn der Ort derselbe ist. Leere Felder erscheinen nicht auf der Rechnung.")), 1),
					p.value ? n("", !0) : (Z(), N(H($), {
						key: 0,
						type: "warning",
						heading: H(w)("rechnungswerk", "Deine E-Rechnungen lösen bei Prüfprogrammen einen Fehler aus."),
						text: H(w)("rechnungswerk", "Ohne USt-IdNr. oder Registernummer (z. B. Handelsregister) meldet die Prüfung nach EN 16931 einen Fehler. Steuerlich ist das unschädlich, die Steuernummer reicht als Pflichtangabe. Manche Unternehmen weisen solche Rechnungen aber automatisch zurück. Trage für Rechnungen an Unternehmen deshalb eines der beiden Felder ein. Eine USt-IdNr. kannst du kostenlos beim Bundeszentralamt für Steuern beantragen, auch als Kleinunternehmer.")
					}, null, 8, ["heading", "text"])),
					R("div", Y8, [
						R("label", X8, [R("span", null, G(H(w)("rechnungswerk", "Ansprechpartner")), 1), k(R("input", {
							"onUpdate:modelValue": t[10] ||= (e) => a.value.contactPerson = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[I, a.value.contactPerson]])]),
						R("label", Z8, [R("span", null, G(H(w)("rechnungswerk", "Telefon")), 1), k(R("input", {
							"onUpdate:modelValue": t[11] ||= (e) => a.value.contactPhone = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[I, a.value.contactPhone]])]),
						R("label", Q8, [R("span", null, G(H(w)("rechnungswerk", "Kontakt-E-Mail")), 1), k(R("input", {
							"onUpdate:modelValue": t[12] ||= (e) => a.value.contactEmail = e,
							class: "rw-input",
							type: "email"
						}, null, 512), [[I, a.value.contactEmail]])])
					]),
					R("p", $8, G(H(w)("rechnungswerk", "Ansprechpartner und Kontaktdaten erscheinen auf jeder Rechnung (für Rückfragen des Kunden).")), 1),
					R("label", ex, [R("span", null, G(H(w)("rechnungswerk", "Zeitzone")), 1), k(R("select", {
						"onUpdate:modelValue": t[13] ||= (e) => f.value = e,
						class: "rw-input"
					}, [(Z(!0), V(E, null, X(d.value, (e) => (Z(), V("option", {
						key: e.id,
						value: e.id
					}, G(e.label), 9, tx))), 128))], 512), [[Ce, f.value]])]),
					R("p", nx, G(H(w)("rechnungswerk", "Bestimmt, welcher Tag „heute“ ist: Rechnungsdatum, Jahr der Rechnungsnummer, Fälligkeit und Zahlungsdatum. Automatisch nimmt die Zeitzone des Servers, ist dort keine eingestellt, Europe/Berlin.")), 1)
				], 512), [[b, h.value === "firma"]]),
				k(R("section", rx, [
					R("h3", null, G(H(w)("rechnungswerk", "Bankverbindung")), 1),
					R("div", ix, [R("label", ax, [R("span", null, G(H(w)("rechnungswerk", "IBAN")), 1), k(R("input", {
						"onUpdate:modelValue": t[14] ||= (e) => a.value.iban = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.iban]])]), R("label", ox, [R("span", null, G(H(w)("rechnungswerk", "BIC")), 1), k(R("input", {
						"onUpdate:modelValue": t[15] ||= (e) => a.value.bic = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.bic]])])]),
					R("label", sx, [R("span", null, G(H(w)("rechnungswerk", "Bankname")), 1), k(R("input", {
						"onUpdate:modelValue": t[16] ||= (e) => a.value.bankName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.bankName]])]),
					J(H(_t), {
						type: "switch",
						modelValue: a.value.girocodeEnabled,
						disabled: !a.value.iban && !a.value.girocodeEnabled,
						"onUpdate:modelValue": t[17] ||= (e) => {
							a.value && (a.value.girocodeEnabled = e);
						}
					}, {
						default: C(() => [K(G(H(w)("rechnungswerk", "Girocode (Bezahl-QR-Code) auf Rechnungen anzeigen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					R("p", cx, G(H(w)("rechnungswerk", "Druckt einen EPC-QR-Code neben die Bankverbindung: Kunden scannen ihn mit der Banking-App, Empfänger, Betrag und Verwendungszweck sind vorausgefüllt. Erscheint nur auf Rechnungen mit positivem Betrag, nicht auf Stornobelegen.")), 1)
				], 512), [[b, h.value === "bank"]]),
				k(R("section", lx, [
					R("h3", null, G(H(w)("rechnungswerk", "Branding")), 1),
					R("div", ux, [R("span", null, G(H(w)("rechnungswerk", "Akzentfarbe")), 1), R("div", dx, [J(H(D3), {
						modelValue: ue.value,
						advancedFields: "",
						"onUpdate:modelValue": M
					}, {
						default: C(() => [R("button", {
							type: "button",
							class: "rw-accent__trigger",
							"aria-label": H(w)("rechnungswerk", "Akzentfarbe") + ": " + ue.value.toUpperCase(),
							style: Ct(de.value)
						}, G(ue.value.toUpperCase()), 13, fx)]),
						_: 1
					}, 8, ["modelValue"]), a.value.accentColor ? (Z(), N(H(B), {
						key: 0,
						variant: "tertiary",
						onClick: t[18] ||= (e) => a.value.accentColor = null
					}, {
						default: C(() => [K(G(H(w)("rechnungswerk", "Zurücksetzen")), 1)]),
						_: 1
					})) : n("", !0)])]),
					R("div", px, [
						R("table", mx, [R("thead", null, [R("tr", { style: Ct(de.value) }, [...t[52] ||= [
							R("th", null, "Beschreibung", -1),
							R("th", { class: "num" }, "Menge", -1),
							R("th", { class: "num" }, "Einzelpreis", -1),
							R("th", { class: "num" }, "Betrag", -1)
						]], 4)]), t[53] ||= R("tbody", null, [R("tr", null, [
							R("td", null, "Beratungsleistung"),
							R("td", { class: "num" }, "2"),
							R("td", { class: "num" }, "95,00 €"),
							R("td", { class: "num" }, "190,00 €")
						])], -1)]),
						R("p", hx, G(H(w)("rechnungswerk", "So erscheint die Kopfzeile der Positionstabelle auf der Rechnung.")), 1),
						fe.value ? (Z(), V("p", gx, G(H(w)("rechnungswerk", "Auf dieser Farbe wäre weiße Schrift zu blass, deshalb steht sie schwarz auf der Rechnung. Die Farbe selbst bleibt unverändert.")), 1)) : n("", !0)
					]),
					R("div", _x, [
						R("span", null, G(H(w)("rechnungswerk", "Firmenlogo")), 1),
						R("div", vx, [a.value.logoFileId ? (Z(), V("img", {
							key: 0,
							src: Te.value,
							alt: H(w)("rechnungswerk", "Firmenlogo"),
							class: "rw-logo__preview"
						}, null, 8, yx)) : (Z(), V("span", bx, G(H(w)("rechnungswerk", "Kein Logo gewählt")), 1)), R("div", xx, [J(H(B), {
							disabled: we.value,
							onClick: qe
						}, {
							default: C(() => [K(G(a.value.logoFileId ? H(w)("rechnungswerk", "Logo ändern") : H(w)("rechnungswerk", "Logo wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]), a.value.logoFileId ? (Z(), N(H(B), {
							key: 0,
							variant: "tertiary",
							disabled: we.value,
							onClick: Ye
						}, {
							default: C(() => [K(G(H(w)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : n("", !0)])]),
						R("p", Sx, G(H(w)("rechnungswerk", "Wird oben auf der Rechnung angezeigt. PNG, JPEG oder GIF.")), 1)
					]),
					R("div", Cx, [
						R("span", null, G(H(w)("rechnungswerk", "Position des Logos")), 1),
						(Z(), V(E, null, X(o, (e) => J(H(_t), {
							key: e.value,
							type: "radio",
							name: "rw-logo-position",
							value: e.value,
							modelValue: a.value.logoPosition,
							"onUpdate:modelValue": t[19] ||= (e) => {
								a.value && (a.value.logoPosition = e);
							}
						}, {
							default: C(() => [K(G(e.label), 1)]),
							_: 2
						}, 1032, ["value", "modelValue"])), 64)),
						R("p", wx, G(H(w)("rechnungswerk", "Ohne Logo steht an dieser Stelle der Firmenname.")), 1)
					]),
					R("div", Tx, [
						R("span", null, G(H(w)("rechnungswerk", "Angaben im Infoblock")), 1),
						(Z(!0), V(E, null, X(H(c), (e) => (Z(), N(H(_t), {
							key: e.value,
							modelValue: !a.value.infoHidden.includes(e.value),
							"onUpdate:modelValue": (t) => l(e.value, t)
						}, {
							default: C(() => [K(G(e.label), 1)]),
							_: 2
						}, 1032, ["modelValue", "onUpdate:modelValue"]))), 128)),
						R("p", Ex, G(H(w)("rechnungswerk", "Eingeschaltete Angaben erscheinen rechts neben der Anschrift, wenn sie auf der Rechnung ausgefüllt sind. Rechnungsnummer, Datum, Leistungszeitraum und Fälligkeit stehen immer dort. Die USt-IdNr. des Kunden erscheint bei innergemeinschaftlichen Lieferungen und Reverse Charge, wo sie Pflicht ist. In der E-Rechnung bleiben alle Angaben enthalten.")), 1)
					]),
					R("label", Dx, [R("span", null, G(H(w)("rechnungswerk", "Zusätzlicher Text im Fuß")), 1), k(R("textarea", {
						"onUpdate:modelValue": t[20] ||= (e) => a.value.footerText = e,
						class: "rw-input",
						rows: "2",
						maxlength: "300",
						placeholder: H(w)("rechnungswerk", "z. B. Vorstand: Erika Muster (Vorsitzende), Max Beispiel")
					}, null, 8, Ox), [[I, a.value.footerText]])]),
					R("p", kx, G(H(w)("rechnungswerk", "Erscheint unter den Firmenangaben im Fuß jeder Seite, etwa für den Vorstand eines Vereins oder den Vorsitz des Aufsichtsrats.")), 1)
				], 512), [[b, h.value === "branding"]]),
				k(R("section", Ax, [
					R("h3", null, G(H(w)("rechnungswerk", "Rechnungsnummer")), 1),
					R("label", jx, [R("span", null, G(H(w)("rechnungswerk", "Format")), 1), k(R("input", {
						"onUpdate:modelValue": t[21] ||= (e) => a.value.numberFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.numberFormat]])]),
					R("p", Mx, [
						K(G(H(w)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[54] ||= R("br", null, null, -1),
						K(" " + G(H(w)("rechnungswerk", "Vorschau: {preview}", { preview: ke.value })), 1)
					]),
					R("label", Nx, [R("span", null, G(H(w)("rechnungswerk", "Nächste Rechnungsnummer")), 1), k(R("input", {
						"onUpdate:modelValue": t[22] ||= (e) => A.value = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1"
					}, null, 512), [[
						I,
						A.value,
						void 0,
						{ number: !0 }
					]])]),
					R("p", Px, G(H(w)("rechnungswerk", "Die laufende Nummer der nächsten Rechnung. Zum Einstieg in eine bestehende Nummernfolge hier den gewünschten Wert setzen. Nummern lassen sich nur vorwärts setzen, nie unter eine bereits vergebene.")), 1),
					R("div", Fx, [
						R("span", null, G(H(w)("rechnungswerk", "Nummernkreis")), 1),
						J(H(_t), {
							type: "radio",
							name: "rw-reset-mode",
							value: "yearly",
							modelValue: a.value.numberResetMode,
							"onUpdate:modelValue": He
						}, {
							default: C(() => [K(G(H(w)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						J(H(_t), {
							type: "radio",
							name: "rw-reset-mode",
							value: "continuous",
							modelValue: a.value.numberResetMode,
							"onUpdate:modelValue": He
						}, {
							default: C(() => [K(G(H(w)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					R("p", Ix, G(H(w)("rechnungswerk", "Bei „Jährlich zurücksetzen“ muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten, sonst entstehen doppelte Rechnungsnummern. „Fortlaufend“ kommt ohne Jahr aus.")), 1)
				], 512), [[b, h.value === "rechnungsnummer"]]),
				k(R("section", Lx, [
					R("h3", null, G(H(w)("rechnungswerk", "Angebotsnummer")), 1),
					R("label", Rx, [R("span", null, G(H(w)("rechnungswerk", "Format")), 1), k(R("input", {
						"onUpdate:modelValue": t[23] ||= (e) => a.value.quoteNumberFormat = e,
						class: "rw-input",
						type: "text",
						placeholder: "AN-{YYYY}-{####}"
					}, null, 512), [[I, a.value.quoteNumberFormat]])]),
					R("p", zx, [
						K(G(H(w)("rechnungswerk", "Eigener, von den Rechnungen unabhängiger Nummernkreis. Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[55] ||= R("br", null, null, -1),
						K(" " + G(H(w)("rechnungswerk", "Vorschau: {preview}", { preview: Ae.value })), 1)
					]),
					R("div", Bx, [
						R("span", null, G(H(w)("rechnungswerk", "Nummernkreis")), 1),
						J(H(_t), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "yearly",
							modelValue: a.value.quoteNumberResetMode,
							"onUpdate:modelValue": We
						}, {
							default: C(() => [K(G(H(w)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						J(H(_t), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "continuous",
							modelValue: a.value.quoteNumberResetMode,
							"onUpdate:modelValue": We
						}, {
							default: C(() => [K(G(H(w)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					R("p", Vx, G(H(w)("rechnungswerk", "Angebote haben keine gesetzliche Nummernkreis-Pflicht; Lücken sind erlaubt. Bei „Jährlich zurücksetzen“ muss das Format dennoch eine Jahreskomponente enthalten.")), 1)
				], 512), [[b, h.value === "angebotsnummer"]]),
				k(R("section", Hx, [
					R("h3", null, G(H(w)("rechnungswerk", "PDF-Dateiname")), 1),
					R("label", Ux, [R("span", null, G(H(w)("rechnungswerk", "Schema")), 1), k(R("input", {
						"onUpdate:modelValue": t[24] ||= (e) => a.value.fileNameFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.fileNameFormat]])]),
					R("p", Wx, [
						K(G(H(w)("rechnungswerk", "Gilt für Download, Kundenmail und DATEV-Mail. Platzhalter: {nummer} Rechnungsnummer, {YYYY}/{MM}/{DD} Rechnungsdatum, {kunde} Kundenname, {typ} Rechnung/Storno. {nummer} ist Pflicht.")) + " ", 1),
						t[56] ||= R("br", null, null, -1),
						K(" " + G(H(w)("rechnungswerk", "Vorschau: {preview}", { preview: je.value })), 1)
					])
				], 512), [[b, h.value === "dateiname"]]),
				k(R("section", Gx, [
					R("h3", null, G(H(w)("rechnungswerk", "Steuer")), 1),
					J(H(_t), {
						type: "switch",
						modelValue: a.value.smallBusiness,
						"onUpdate:modelValue": Fe
					}, {
						default: C(() => [K(G(H(w)("rechnungswerk", "Kleinunternehmer nach §19 UStG (kein USt-Ausweis)")), 1)]),
						_: 1
					}, 8, ["modelValue"]),
					a.value.smallBusiness ? (Z(), V("label", Kx, [
						R("span", null, G(H(w)("rechnungswerk", "Hinweistext auf der Rechnung (§ 19 UStG)")), 1),
						k(R("textarea", {
							"onUpdate:modelValue": t[25] ||= (e) => a.value.smallBusinessNote = e,
							class: "rw-input",
							rows: "2",
							placeholder: H(gu)
						}, null, 8, qx), [[I, a.value.smallBusinessNote]]),
						R("span", Jx, G(H(w)("rechnungswerk", "Erscheint bei aktiviertem Kleinunternehmer-Status auf der Rechnung. Leer lassen für den Standardtext.")), 1)
					])) : n("", !0),
					a.value.smallBusiness ? n("", !0) : (Z(), V("label", Yx, [R("span", null, G(H(w)("rechnungswerk", "Standard-USt-Satz")), 1), k(R("select", {
						"onUpdate:modelValue": t[26] ||= (e) => a.value.defaultTaxRateBp = e,
						class: "rw-input"
					}, [(Z(!0), V(E, null, X(H(r).rateOptions(a.value.defaultTaxRateBp), (e) => (Z(), V("option", {
						key: e.rateBp,
						value: e.rateBp
					}, G(H(Hu)(e.rateBp)), 9, Xx))), 128))], 512), [[
						Ce,
						a.value.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])),
					R("div", Zx, [
						R("span", null, G(H(w)("rechnungswerk", "Steuersätze")), 1),
						(Z(!0), V(E, null, X(i.value, (e, t) => (Z(), V("div", {
							key: t,
							class: "rw-taxrate-row"
						}, [
							k(R("input", {
								"onUpdate:modelValue": (t) => e.percentInput = t,
								class: "rw-input",
								type: "text",
								inputmode: "decimal",
								"aria-label": H(w)("rechnungswerk", "Satz in Prozent, Zeile {n}", { n: t + 1 })
							}, null, 8, Qx), [[I, e.percentInput]]),
							k(R("input", {
								"onUpdate:modelValue": (t) => e.label = t,
								class: "rw-input",
								type: "text",
								maxlength: "80",
								placeholder: H(w)("rechnungswerk", "Beschriftung für die Steuerzeile (optional)")
							}, null, 8, $x), [[I, e.label]]),
							J(H(B), {
								variant: "tertiary",
								disabled: i.value.length <= 1,
								"aria-label": H(w)("rechnungswerk", "Satz entfernen"),
								onClick: (e) => i.value.splice(t, 1)
							}, {
								icon: C(() => [J(Fd, { size: 20 })]),
								_: 1
							}, 8, [
								"disabled",
								"aria-label",
								"onClick"
							])
						]))), 128)),
						J(H(B), {
							variant: "tertiary",
							onClick: t[27] ||= (e) => i.value.push({
								percentInput: "",
								label: ""
							})
						}, {
							icon: C(() => [J(Mc, { size: 20 })]),
							default: C(() => [K(" " + G(H(w)("rechnungswerk", "Satz hinzufügen")), 1)]),
							_: 1
						}),
						R("span", e5, G(H(w)("rechnungswerk", "Satz in Prozent mit einer Nachkommastelle, z. B. 7,8. Die Beschriftung erscheint in der Steuerzeile des Belegs und in der E-Rechnung.")), 1)
					]),
					R("label", t5, [R("span", null, G(H(w)("rechnungswerk", "Vorbelegung Befreiungsgrund (steuerfrei Inland)")), 1), k(R("input", {
						"onUpdate:modelValue": t[28] ||= (e) => a.value.exemptDomesticReasonDefault = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						placeholder: H(w)("rechnungswerk", "Steuerfrei nach § 4 Nr. 12 Buchst. a UStG")
					}, null, 8, n5), [[I, a.value.exemptDomesticReasonDefault]])])
				], 512), [[b, h.value === "steuer"]]),
				k(R("section", r5, [
					R("h3", null, G(H(w)("rechnungswerk", "Zahlung")), 1),
					R("label", i5, [R("span", null, G(H(w)("rechnungswerk", "Standard-Zahlungsziel (Tage)")), 1), k(R("input", {
						"onUpdate:modelValue": t[29] ||= (e) => a.value.defaultPaymentTermDays = e,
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
					R("p", a5, G(H(w)("rechnungswerk", "Wird bei neuen Rechnungen als Zahlungsziel vorbelegt. Leer lassen für kein Standardziel.")), 1)
				], 512), [[b, h.value === "zahlung"]]),
				k(R("section", o5, [
					R("h3", null, G(H(w)("rechnungswerk", "Versand")), 1),
					R("label", s5, [R("span", null, G(H(w)("rechnungswerk", "DATEV-Upload-Mail")), 1), k(R("input", {
						"onUpdate:modelValue": t[30] ||= (e) => a.value.datevUploadMail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[I, a.value.datevUploadMail]])]),
					J(H(_t), {
						type: "switch",
						modelValue: a.value.datevAutoSend,
						disabled: !a.value.datevUploadMail,
						"onUpdate:modelValue": Re
					}, {
						default: C(() => [K(G(H(w)("rechnungswerk", "E-Rechnung beim Festschreiben automatisch an DATEV senden")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					R("p", c5, G(H(w)("rechnungswerk", "Sendet bei jedem Festschreiben automatisch eine E-Mail mit der ZUGFeRD-PDF an die DATEV-Upload-Mail.")), 1),
					R("div", l5, [R("label", u5, [R("span", null, G(H(w)("rechnungswerk", "Absender-Name")), 1), k(R("input", {
						"onUpdate:modelValue": t[31] ||= (e) => a.value.smtpFromName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.smtpFromName]])]), R("label", d5, [R("span", null, G(H(w)("rechnungswerk", "Absender-E-Mail")), 1), k(R("input", {
						"onUpdate:modelValue": t[32] ||= (e) => a.value.smtpFromEmail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[I, a.value.smtpFromEmail]])])])
				], 512), [[b, h.value === "versand"]]),
				k(R("section", f5, [
					R("h3", null, G(H(w)("rechnungswerk", "Ablage in Nextcloud")), 1),
					R("div", p5, [R("span", null, G(H(w)("rechnungswerk", "Zielordner")), 1), R("div", m5, [
						_.value ? (Z(), V("span", h5, G(_.value), 1)) : (Z(), V("span", g5, G(H(w)("rechnungswerk", "Kein Ordner gewählt")), 1)),
						J(H(B), {
							disabled: v.value,
							onClick: z
						}, {
							default: C(() => [K(G(_.value ? H(w)("rechnungswerk", "Ordner ändern") : H(w)("rechnungswerk", "Ordner wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						_.value ? (Z(), N(H(B), {
							key: 2,
							variant: "tertiary",
							disabled: v.value,
							onClick: Ke
						}, {
							default: C(() => [K(G(H(w)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : n("", !0)
					])]),
					J(H(_t), {
						type: "switch",
						modelValue: a.value.archiveEnabled,
						disabled: !a.value.archiveFolderId,
						"onUpdate:modelValue": Be
					}, {
						default: C(() => [K(G(H(w)("rechnungswerk", "ZUGFeRD-PDF beim Festschreiben automatisch im Zielordner ablegen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					R("label", _5, [R("span", null, G(H(w)("rechnungswerk", "Unterordner (optional)")), 1), k(R("input", {
						"onUpdate:modelValue": t[33] ||= (e) => a.value.archiveSubfolder = e,
						class: "rw-input",
						type: "text",
						placeholder: H(w)("rechnungswerk", "z. B. {YYYY}")
					}, null, 8, v5), [[I, a.value.archiveSubfolder]])]),
					R("p", y5, [
						K(G(H(w)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {MM} Monat, {DD} Tag (Rechnungsdatum). Unterordner werden bei Bedarf angelegt. Vorhandene Dateien werden nie überschrieben.")) + " ", 1),
						t[57] ||= R("br", null, null, -1),
						K(" " + G(H(w)("rechnungswerk", "Komfort-Ablage für den Team-Zugriff. Kein revisionssicheres Archiv, die GoBD-Archivierung erfolgt über DATEV bzw. Steuerberater.")), 1)
					])
				], 512), [[b, h.value === "ablage"]]),
				k(R("section", b5, [
					R("h3", null, G(H(w)("rechnungswerk", "Eigenes SMTP-Konto (optional)")), 1),
					R("p", x5, G(H(w)("rechnungswerk", "Ohne eigenes Konto wird der globale Nextcloud-Mailserver genutzt. Mit eigenem Konto gehen Rechnungs-Mails über diesen Server – nutze ein Konto, das die Absenderadresse besitzt (SPF/DMARC).")), 1),
					R("div", S5, [
						R("label", C5, [R("span", null, G(H(w)("rechnungswerk", "Server (Host)")), 1), k(R("input", {
							"onUpdate:modelValue": t[34] ||= (e) => a.value.smtpHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "smtp.example.com"
						}, null, 512), [[I, a.value.smtpHost]])]),
						R("label", w5, [R("span", null, G(H(w)("rechnungswerk", "Port")), 1), k(R("input", {
							"onUpdate:modelValue": t[35] ||= (e) => a.value.smtpPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "587"
						}, null, 512), [[
							I,
							a.value.smtpPort,
							void 0,
							{ number: !0 }
						]])]),
						R("label", T5, [R("span", null, G(H(w)("rechnungswerk", "Verschlüsselung")), 1), k(R("select", {
							"onUpdate:modelValue": t[36] ||= (e) => a.value.smtpSecurity = e,
							class: "rw-input"
						}, [
							t[58] ||= R("option", { value: "starttls" }, "STARTTLS", -1),
							t[59] ||= R("option", { value: "ssl" }, "SSL/TLS", -1),
							R("option", E5, G(H(w)("rechnungswerk", "Keine")), 1)
						], 512), [[Ce, a.value.smtpSecurity]])])
					]),
					R("div", D5, [R("label", O5, [R("span", null, G(H(w)("rechnungswerk", "Benutzer")), 1), k(R("input", {
						"onUpdate:modelValue": t[37] ||= (e) => a.value.smtpUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.smtpUser]])]), R("label", k5, [R("span", null, G(H(w)("rechnungswerk", "Passwort")), 1), k(R("input", {
						"onUpdate:modelValue": t[38] ||= (e) => ve.value = e,
						class: "rw-input",
						type: "password",
						placeholder: a.value.smtpPasswordSet ? H(w)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, A5), [[I, ve.value]])])]),
					R("div", j5, [J(H(B), {
						disabled: !a.value.smtpHost || be.value,
						onClick: Ze
					}, {
						default: C(() => [K(G(H(w)("rechnungswerk", "Verbindung testen")), 1)]),
						_: 1
					}, 8, ["disabled"]), xe.value ? (Z(), V("span", {
						key: 0,
						class: Y(["smtp-test__result", Se.value ? "rw-ok" : "rw-err"])
					}, G(xe.value), 3)) : n("", !0)])
				], 512), [[b, h.value === "smtp"]]),
				k(R("section", M5, [
					R("h3", null, G(H(w)("rechnungswerk", "DATEV-Rückmeldung (IMAP, optional)")), 1),
					R("p", N5, G(H(w)("rechnungswerk", "DATEV bestätigt hochgeladene Belege per Antwort-Mail an die Absenderadresse. Mit diesem IMAP-Konto wird das Postfach periodisch geprüft und der Status (gesendet → bestätigt) automatisch gesetzt. In der Regel dasselbe Postfach wie der SMTP-Absender.")), 1),
					R("div", P5, [
						R("label", F5, [R("span", null, G(H(w)("rechnungswerk", "Server (Host)")), 1), k(R("input", {
							"onUpdate:modelValue": t[39] ||= (e) => a.value.imapHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "imap.example.com"
						}, null, 512), [[I, a.value.imapHost]])]),
						R("label", I5, [R("span", null, G(H(w)("rechnungswerk", "Port")), 1), k(R("input", {
							"onUpdate:modelValue": t[40] ||= (e) => a.value.imapPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "993"
						}, null, 512), [[
							I,
							a.value.imapPort,
							void 0,
							{ number: !0 }
						]])]),
						R("label", L5, [R("span", null, G(H(w)("rechnungswerk", "Verschlüsselung")), 1), k(R("select", {
							"onUpdate:modelValue": t[41] ||= (e) => a.value.imapSecurity = e,
							class: "rw-input"
						}, [...t[60] ||= [
							R("option", { value: "ssl" }, "SSL/TLS", -1),
							R("option", { value: "starttls" }, "STARTTLS", -1),
							R("option", { value: "tls" }, "TLS", -1)
						]], 512), [[Ce, a.value.imapSecurity]])])
					]),
					R("div", R5, [R("label", z5, [R("span", null, G(H(w)("rechnungswerk", "Benutzer")), 1), k(R("input", {
						"onUpdate:modelValue": t[42] ||= (e) => a.value.imapUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, a.value.imapUser]])]), R("label", B5, [R("span", null, G(H(w)("rechnungswerk", "Passwort")), 1), k(R("input", {
						"onUpdate:modelValue": t[43] ||= (e) => ye.value = e,
						class: "rw-input",
						type: "password",
						placeholder: a.value.imapPasswordSet ? H(w)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, V5), [[I, ye.value]])])]),
					J(H(_t), {
						modelValue: a.value.imapCleanup,
						disabled: !a.value.imapHost,
						"onUpdate:modelValue": t[44] ||= (e) => a.value.imapCleanup = e
					}, {
						default: C(() => [K(G(H(w)("rechnungswerk", "Bestätigte DATEV-Quittungen nach Verarbeitung in den Papierkorb verschieben (nur eigene, bestätigte Mails)")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"])
				], 512), [[b, h.value === "datev"]]),
				k(R("section", H5, [
					R("h3", null, G(H(w)("rechnungswerk", "Standardtexte")), 1),
					R("p", U5, G(H(w)("rechnungswerk", "Anrede-, Einleitungs- und Schlusstexte werden jetzt als Textbausteine verwaltet – getrennt für Rechnungen und Angebote, mit mehreren Vorlagen je Textbereich.")), 1),
					J(H(B), { onClick: g }, {
						icon: C(() => [J(go, { size: 20 })]),
						default: C(() => [K(" " + G(H(w)("rechnungswerk", "Textbausteine verwalten")), 1)]),
						_: 1
					})
				], 512), [[b, h.value === "texte"]]),
				k(R("section", W5, [
					R("h3", null, G(H(w)("rechnungswerk", "Zugriff & Administration")), 1),
					R("p", G5, G(H(w)("rechnungswerk", "Lege fest, wer RechnungsWerk nutzen darf. Nextcloud-Server-Administratoren sind immer Admin.")), 1),
					R("div", K5, [
						R("span", q5, G(H(w)("rechnungswerk", "App-Administratoren")), 1),
						R("p", J5, G(H(w)("rechnungswerk", "Dürfen Firmendaten, Nummernkreis, DATEV und den Zugriff festlegen.")), 1),
						J(H(Dt), {
							modelValue: pe.value,
							"onUpdate:modelValue": t[45] ||= (e) => pe.value = e,
							options: he.value,
							loading: P.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: H(w)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: Ne
						}, {
							"no-options": C(() => [K(G(Ee.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					]),
					R("div", Y5, [
						R("span", X5, G(H(w)("rechnungswerk", "Berechtigte Nutzer")), 1),
						R("p", Z5, G(H(w)("rechnungswerk", "Dürfen Rechnungen anlegen, sehen, herunterladen und versenden.")), 1),
						J(H(Dt), {
							modelValue: me.value,
							"onUpdate:modelValue": t[46] ||= (e) => me.value = e,
							options: he.value,
							loading: P.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: H(w)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: Ne
						}, {
							"no-options": C(() => [K(G(Ee.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					])
				], 512), [[b, h.value === "zugriff"]]),
				k(R("section", Q5, [R("h3", null, G(H(w)("rechnungswerk", "WerkPlus")), 1), J(v8)], 512), [[b, h.value === "werkplus"]]),
				k(R("section", $5, [R("h3", null, G(H(w)("rechnungswerk", "API-Schlüssel")), 1), J(Tb)], 512), [[b, h.value === "apikeys"]]),
				k(R("section", e7, [R("h3", null, G(H(w)("rechnungswerk", "KI-Zugriff über MCP")), 1), J(Yb)], 512), [[b, h.value === "mcp"]]),
				k(R("div", t7, [J(H(B), {
					variant: "primary",
					disabled: H(r).saving || ge.value,
					onClick: Xe
				}, {
					icon: C(() => [J(hy, { size: 20 })]),
					default: C(() => [K(" " + G(H(w)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])], 512), [[b, !["werkplus", "mcp"].includes(h.value)]])
			])])) : n("", !0),
			J(kp, {
				open: S.value,
				name: H(w)("rechnungswerk", "Kleinunternehmer §19 aktivieren"),
				message: H(w)("rechnungswerk", "Damit werden künftige Rechnungen ohne Umsatzsteuer ausgewiesen (§19 UStG). Bestehende festgeschriebene Rechnungen bleiben unverändert. Fortfahren?"),
				confirmLabel: H(w)("rechnungswerk", "Aktivieren"),
				onClose: t[47] ||= (e) => S.value = !1,
				onConfirm: Le
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			J(kp, {
				open: te.value,
				name: H(w)("rechnungswerk", "Automatischen DATEV-Versand aktivieren"),
				message: H(w)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben automatisch eine E-Mail mit der E-Rechnung an die hinterlegte DATEV-Upload-Mail gesendet. Fortfahren?"),
				confirmLabel: H(w)("rechnungswerk", "Aktivieren"),
				onClose: t[48] ||= (e) => te.value = !1,
				onConfirm: ze
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			J(kp, {
				open: ne.value,
				name: H(w)("rechnungswerk", "Automatische Ablage aktivieren"),
				message: H(w)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben die ZUGFeRD-PDF automatisch im gewählten Ordner abgelegt. Alle Personen mit Zugriff auf den Ordner können die Rechnungen sehen. Fortfahren?"),
				confirmLabel: H(w)("rechnungswerk", "Aktivieren"),
				onClose: t[49] ||= (e) => ne.value = !1,
				onConfirm: Ve
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			J(kp, {
				open: re.value,
				name: H(w)("rechnungswerk", "Nummernkreis auf „Fortlaufend“ stellen"),
				message: H(w)("rechnungswerk", "Der Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Der Modus wirkt sich auf alle künftig festgeschriebenen Rechnungen aus. Fortfahren?"),
				confirmLabel: H(w)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[50] ||= (e) => re.value = !1,
				onConfirm: Ue
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			J(kp, {
				open: T.value,
				name: H(w)("rechnungswerk", "Angebots-Nummernkreis auf „Fortlaufend“ stellen"),
				message: H(w)("rechnungswerk", "Der Angebots-Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Fortfahren?"),
				confirmLabel: H(w)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[51] ||= (e) => T.value = !1,
				onConfirm: Ge
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-413a2708"]]), r7 = { class: "rw-view" }, i7 = { class: "rw-view__head" }, a7 = { class: "rw-view__actions" }, o7 = ["placeholder", "aria-label"], s7 = { class: "rw-hint" }, c7 = {
	key: 2,
	class: "rw-table-wrap"
}, l7 = { class: "rw-table" }, u7 = { class: "rw-muted" }, d7 = 50, f7 = [
	{
		path: "/",
		redirect: { name: "invoices" }
	},
	{
		path: "/invoices",
		name: "invoices",
		component: kd
	},
	{
		path: "/invoices/new",
		name: "invoice-new",
		component: qg
	},
	{
		path: "/invoices/:id",
		name: "invoice-detail",
		component: qg,
		props: !0
	},
	{
		path: "/quotes",
		name: "quotes",
		component: u_
	},
	{
		path: "/quotes/new",
		name: "quote-new",
		component: qg
	},
	{
		path: "/quotes/:id",
		name: "quote-detail",
		component: qg,
		props: !0
	},
	{
		path: "/customers",
		name: "customers",
		component: ly
	},
	{
		path: "/reports",
		name: "reports",
		component: n0
	},
	{
		path: "/products",
		name: "products",
		component: k0
	},
	{
		path: "/text-snippets",
		name: "text-snippets",
		component: av
	},
	{
		path: "/me",
		name: "my-contact",
		component: H2
	},
	{
		path: "/audit",
		name: "audit",
		component: /* @__PURE__ */ W({
			__name: "AuditView",
			setup(e) {
				let t = D([]), r = D(""), i = D(!1), a = D(!1), o = D(!1), s = D("");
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
						let i = await Gp(r.value.trim(), d7, e);
						if (n !== l) return;
						let a = new Set(t.value.map((e) => e.id));
						t.value = e === 0 ? i : [...t.value, ...i.filter((e) => !a.has(e.id))], o.value = i.length === d7;
					} catch {
						n === l && (s.value = w("rechnungswerk", "Das Protokoll konnte nicht geladen werden."));
					} finally {
						n === l && (i.value = !1, a.value = !0);
					}
				}
				function f() {
					d(t.value.length);
				}
				let p;
				return j(r, () => {
					clearTimeout(p), p = setTimeout(() => d(0), 300);
				}), Ie(() => d(0)), (e, l) => {
					let d = u("router-link");
					return Z(), V("div", r7, [
						R("div", i7, [R("h2", null, G(H(w)("rechnungswerk", "Protokoll")), 1), R("div", a7, [k(R("input", {
							"onUpdate:modelValue": l[0] ||= (e) => r.value = e,
							class: "rw-input",
							type: "search",
							placeholder: H(w)("rechnungswerk", "Nach Nummer filtern"),
							"aria-label": H(w)("rechnungswerk", "Nach Nummer filtern")
						}, null, 8, o7), [[I, r.value]])])]),
						R("p", s7, G(H(w)("rechnungswerk", "Wer was an Rechnungen und Angeboten getan hat, auch über API-Schlüssel. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1),
						s.value ? (Z(), N(H($), {
							key: 0,
							type: "error",
							text: s.value
						}, null, 8, ["text"])) : n("", !0),
						a.value && t.value.length === 0 && !s.value ? (Z(), N(H(Rt), {
							key: 1,
							name: H(w)("rechnungswerk", "Keine Einträge")
						}, {
							icon: C(() => [J(Ko, { size: 20 })]),
							_: 1
						}, 8, ["name"])) : t.value.length > 0 ? (Z(), V("div", c7, [R("table", l7, [R("thead", null, [R("tr", null, [
							R("th", null, G(H(w)("rechnungswerk", "Zeitpunkt")), 1),
							R("th", null, G(H(w)("rechnungswerk", "Beleg")), 1),
							R("th", null, G(H(w)("rechnungswerk", "Vorgang")), 1),
							R("th", null, G(H(w)("rechnungswerk", "Durch")), 1)
						])]), R("tbody", null, [(Z(!0), V(E, null, X(t.value, (e) => (Z(), V("tr", { key: e.id }, [
							R("td", u7, G(H(Yp)(e.createdAt)), 1),
							R("td", null, [e.documentExists ? (Z(), N(d, {
								key: 0,
								to: c(e)
							}, {
								default: C(() => [K(G(H(Jp)(e)), 1)]),
								_: 2
							}, 1032, ["to"])) : (Z(), V(E, { key: 1 }, [K(G(H(Jp)(e)), 1)], 64))]),
							R("td", null, G(H(Kp)(e.action)), 1),
							R("td", null, G(H(qp)(e)), 1)
						]))), 128))])])])) : n("", !0),
						o.value ? (Z(), N(H(B), {
							key: 3,
							disabled: i.value,
							onClick: f
						}, {
							default: C(() => [K(G(H(w)("rechnungswerk", "Mehr laden")), 1)]),
							_: 1
						}, 8, ["disabled"])) : n("", !0)
					]);
				};
			}
		})
	},
	{
		path: "/settings",
		name: "settings",
		component: n7
	}
], p7 = bi({
	history: Zr(),
	routes: f7
});
// src/main.js
document.addEventListener("DOMContentLoaded", () => {
	let e = Ee(fc);
	e.use(cn()), e.use(p7), e.use(Ut, { themes: { tooltip: { delay: {
		show: 100,
		hide: 0
	} } } }), e.mount(".app-rechnungswerk");
});
