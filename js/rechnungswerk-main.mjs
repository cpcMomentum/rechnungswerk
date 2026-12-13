import { $ as e, $n as t, $t as n, A as r, An as i, At as a, B as o, Bn as s, Bt as c, C as l, Cn as u, Ct as d, D as f, Dt as p, E as m, En as h, Et as g, F as _, Fn as v, G as ee, Gn as te, Gt as y, H as b, Hn as x, Ht as ne, I as re, In as S, It as C, J as ie, Jn as w, Jt as T, K as E, Kn as D, Kt as O, L as ae, Ln as k, Mn as oe, Mt as se, Nn as ce, Nt as le, O as A, On as ue, Ot as de, P as fe, Pn as j, Pt as M, Q as pe, Qt as N, R as me, Rn as he, Rt as P, S as ge, Sn as F, St as _e, T as ve, Tn as ye, Tt as be, U as xe, Un as Se, Ut as Ce, V as we, Vn as Te, Vt as Ee, W as De, Wn as Oe, Wt as I, X as ke, Xt as L, Y as Ae, Yn as je, Yt as Me, Z as Ne, Zn as Pe, Zt as R, _ as Fe, _n as Ie, _t as Le, an as Re, at as ze, bn as Be, bt as Ve, c as He, cn as Ue, ct as We, d as Ge, dn as z, dt as B, en as V, er as H, et as Ke, f as qe, fn as Je, ft as Ye, g as Xe, gn as Ze, gt as U, h as Qe, hn as $e, ht as et, in as W, ir as G, it as tt, jn as nt, jt as rt, k as it, kt as at, l as ot, ln as st, lt as ct, m as lt, mn as ut, mt as dt, n as ft, nn as K, nr as pt, nt as mt, on as ht, ot as gt, p as _t, pn as vt, pt as yt, q as bt, qn as xt, qt as q, r as St, rn as J, rr as Ct, rt as wt, sn as Tt, st as Et, t as Dt, tr as Y, tt as Ot, u as kt, un as At, ut as jt, v as Mt, vn as Nt, vt as Pt, w as Ft, wn as It, wt as Lt, x as Rt, xn as X, xt as zt, yn as Z, yt as Bt, z as Vt, zn as Ht, zt as Ut } from "./NcSelect-C5KPe1eW.chunk.mjs";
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
			Te(n) && x(n) && t(n);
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
	function ee() {
		o.stop(), f.clear(), p.clear(), r._s.delete(e);
	}
	let y = (t, n = "") => {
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
				store: x,
				after: s,
				onError: c
			});
			let l;
			try {
				l = t.apply(this && this.$id === e ? this : x, n);
			} catch (e) {
				throw dn(o, e), e;
			}
			return l instanceof Promise ? l.then((e) => (dn(a, e), e)).catch((e) => (dn(o, e), Promise.reject(e))) : (dn(a, l), l);
		};
		return i[pn] = !0, i[mn] = n, i;
	}, b = {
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
		$dispose: ee
	}, x = te(b);
	r._s.set(e, x);
	let ne = (r._a && r._a.runWithContext || fn)(() => r._e.run(() => (o = he()).run(() => t({ action: y }))));
	for (let t in ne) {
		let n = ne[t];
		Te(n) && !yn(n) || s(n) ? a || (h && _n(n) && (Te(n) ? n.value = h[t] : ((n instanceof Set || n instanceof Map) && n.clear(), hn(n, h[t]))), r.state.value[e][t] = n) : typeof n == "function" && (ne[t] = y(n, t), c.actions[t] = n);
	}
	return vn(x, ne), vn(je(x), ne), Object.defineProperty(x, "$state", {
		get: () => r.state.value[e],
		set: (e) => {
			_((t) => {
				vn(t, e);
			});
		}
	}), r._p.forEach((e) => {
		let t = o.run(() => e({
			store: x,
			app: r._a,
			pinia: r,
			options: c
		}));
		vn(x, t);
	}), h && a && n.hydrate && n.hydrate(x.$state, h), u = !0, d = !0, x;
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
		let n = te(sr(e)), { options: r } = st(p), i = L(() => ({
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
	let c = w(), l = rr;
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
	let t = e.matcher || ui(e.routes, e), n = e.parseQuery || Or, r = e.stringifyQuery || kr, i = e.history, a = jr(), o = jr(), s = jr(), c = w(rr), l = w(0), u = rr;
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
	function ee() {
		return t.getRoutes().map((e) => e.record);
	}
	function te(e) {
		return !!t.getRecordMatcher(e);
	}
	function y(e, a) {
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
	function b(e) {
		return typeof e == "string" ? Jn(n, e, c.value.path) : U({}, e);
	}
	function x(e, t) {
		if (u !== e) return Le(8, {
			from: t,
			to: e
		});
	}
	function ne(e) {
		return C(e);
	}
	function re(e) {
		return ne(U(b(e), { replace: !0 }));
	}
	function S(e, t) {
		let n = e.matched[e.matched.length - 1];
		if (n && n.redirect) {
			let { redirect: r } = n, i = typeof r == "function" ? r(e, t) : r;
			return typeof i == "string" && (i = i.includes("?") || i.includes("#") ? i = b(i) : { path: i }, i.params = {}), U({
				query: e.query,
				hash: e.hash,
				params: i.path == null ? e.params : {}
			}, i);
		}
	}
	function C(e, t) {
		let n = u = y(e), i = c.value, a = e.state, o = e.force, s = e.replace === !0, l = S(n, i);
		if (l) return C(U(b(l), {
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
		}), fe(i, i)), (f ? Promise.resolve(f) : E(d, i)).catch((e) => zt(e) ? zt(e, 2) ? e : ue(e) : le(e, d, i)).then((e) => {
			if (e) {
				if (zt(e, 2)) return C(U({ replace: s }, b(e.to), {
					state: typeof e.to == "object" ? U({}, a, e.to.state) : a,
					force: o
				}), t || d);
			} else e = O(d, i, !0, s, a);
			return D(d, i, e), e;
		});
	}
	function ie(e, t) {
		let n = x(e, t);
		return n ? Promise.reject(n) : Promise.resolve();
	}
	function T(e) {
		let t = pe.values().next().value;
		return t && typeof t.runWithContext == "function" ? t.runWithContext(e) : e();
	}
	function E(e, t) {
		let n, [r, i, s] = Rr(e, t);
		n = Lr(r.reverse(), "beforeRouteLeave", e, t);
		for (let i of r) i.leaveGuards.forEach((r) => {
			n.push(Fr(r, e, t));
		});
		let c = ie.bind(null, e, t);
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
		}).then(() => (e.matched.forEach((e) => e.enterCallbacks = {}), n = Lr(s, "beforeRouteEnter", e, t, T), n.push(c), me(n))).then(() => {
			n = [];
			for (let r of o.list()) n.push(Fr(r, e, t));
			return n.push(c), me(n);
		}).catch((e) => zt(e, 8) ? e : Promise.reject(e));
	}
	function D(e, t, n) {
		s.list().forEach((r) => T(() => r(e, t, n)));
	}
	function O(e, t, n, r, a) {
		let o = x(e, t);
		if (o) return o;
		let s = t === rr, l = Cn && (s || !n) && Er(e.fullPath);
		n && (r || s ? i.replace(e.fullPath, a) : i.push(e.fullPath, a)), c.value = e, fe(e, t, l), ue();
	}
	let ae;
	function k() {
		ae ||= i.listen((e, t, n) => {
			if (!N.listening) return;
			let r = y(e), a = S(r, N.currentRoute.value);
			if (a) {
				C(U(a, {
					replace: !0,
					force: !0
				}), r).catch(be);
				return;
			}
			u = r;
			let o = c.value;
			Cn && n.delta && Tr(o.fullPath, n.delta), E(r, o).catch((e) => zt(e, 12) ? e : zt(e, 2) ? (C(U(b(e.to), { force: !0 }), r).then((e) => {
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
		hasRoute: te,
		getRoutes: ee,
		resolve: y,
		options: e,
		push: ne,
		replace: re,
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
			}), Cn && !M && c.value === rr && (M = !0, ne(i.location).catch((e) => {})), e.provide(p, N), e.provide(g, ir(c)), e.provide(de, c);
			let t = e.unmount;
			pe.add(e), e.unmount = function() {
				pe.delete(e), pe.size < 1 && (u = rr, ae && ae(), ae = null, c.value = rr, M = !1, ce = !1), t();
			};
		}
	};
	function me(e) {
		return e.reduce((e, t) => e.then(() => T(t)), Promise.resolve());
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
				default: S(() => [K(G(H(e)("Skip to app navigation")), 1)]),
				_: 1
			}, 512), [[y, i.value]]), J(B, {
				href: "#app-content-vue",
				variant: "tertiary",
				onFocusin: c[2] ||= (e) => a.value = "content",
				onMouseover: c[3] ||= (e) => a.value = "content"
			}, {
				default: S(() => [K(G(H(e)("Skip to main content")), 1)]),
				_: 1
			})]),
			k(J(jt, {
				class: "vue-skip-actions__image",
				svg: o.value,
				size: "auto"
			}, null, 8, ["svg"]), [[y, !H(r)]])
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
			icon: S(() => [J(jt, {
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
				default: S(() => [F(t.$slots, "list", {}, void 0, !0)]),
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
			icon: S(() => [J(o, { size: 20 })]),
			_: 1
		}, 8, ["aria-label", "onClick"]),
		J(s, {
			"aria-label": i.labelCancel,
			type: "reset",
			variant: n.primary ? "primary" : "tertiary",
			onClick: q(a.cancel, ["stop", "prevent"])
		}, {
			icon: S(() => [J(c, { size: 20 })]),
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
		icon: S(() => [n.open ? (Z(), N(o, {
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
			default: () => re(),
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
		default: S(({ href: u, navigate: h, isActive: g }) => [R("div", { class: Y(["app-navigation-entry", {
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
				icon: S(() => [F(e.$slots, "menu-icon", {}, void 0, !0)]),
				default: S(() => [
					r.editable && !a.editingActive ? (Z(), N(d, {
						key: 0,
						"aria-label": o.editButtonAriaLabel,
						onClick: o.handleEdit
					}, {
						icon: S(() => [J(l, { size: 20 })]),
						default: S(() => [K(" " + G(r.editLabel), 1)]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : n("", !0),
					r.undo ? (Z(), N(d, {
						key: 1,
						"aria-label": o.undoButtonAriaLabel,
						onClick: o.handleUndo
					}, {
						icon: S(() => [J(f, { size: 20 })]),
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
				re(x(e)), he("resize", { event: e }, !0);
			}));
		}, v = (e) => {
			d.value.dragging && (window.getSelection()?.removeAllRanges(), he("resized", { event: e }, !0)), d.value.mouseDown = !1, d.value.activeSplitter = null, setTimeout(() => {
				d.value.dragging = !1, h(), document.documentElement.style.cursor = "";
			}, 100);
		}, ee = (e, t) => {
			"ontouchstart" in window && (e.preventDefault(), f.value.splitter === t ? (clearTimeout(f.value.timeoutId), f.value.timeoutId = null, te(e, t), f.value.splitter = null) : (f.value.splitter = t, f.value.timeoutId = setTimeout(() => f.value.splitter = null, 500))), d.value.dragging || he("splitter-click", {
				event: e,
				index: t
			}, !0);
		}, te = (e, t) => {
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
		}, y = (e, t) => {
			if (!r.keyboardStep) return;
			let n = r.horizontal ? e.key === "ArrowDown" : e.key === "ArrowRight", i = r.horizontal ? e.key === "ArrowUp" : e.key === "ArrowLeft";
			if (!n && !i) return;
			e.preventDefault(), d.value.activeSplitter = t;
			let a = (n ? 1 : -1) * (r.rtl && !r.horizontal ? -1 : 1), s = ie(t) + o.value[t].size;
			S(Math.min(Math.max(s + a * r.keyboardStep, 0), 100)), he("resize", { event: e }, !0), he("resized", { event: e }, !0), d.value.activeSplitter = null;
		}, b = (e, t) => {
			let n = s.value[t];
			n && he("pane-click", {
				event: e,
				index: n.index,
				pane: n
			});
		}, x = (e) => {
			let t = l.value.getBoundingClientRect(), { clientX: n, clientY: i } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
			return {
				x: n - (r.horizontal ? 0 : d.value.cursorOffset) - t.left,
				y: i - (r.horizontal ? d.value.cursorOffset : 0) - t.top
			};
		}, ne = (e) => {
			e = e[r.horizontal ? "y" : "x"];
			let t = l.value[r.horizontal ? "clientHeight" : "clientWidth"];
			return r.rtl && !r.horizontal && (e = t - e), e * 100 / t;
		}, re = (e) => {
			S(ne(e));
		}, S = (e) => {
			let t = d.value.activeSplitter;
			if (t === null || t >= o.value.length - 1) return;
			let n = {
				prevPanesSize: ie(t),
				nextPanesSize: w(t),
				prevReachedMinPanes: 0,
				nextReachedMinPanes: 0
			}, i = 0 + (r.pushOtherPanes ? 0 : n.prevPanesSize), a = 100 - (r.pushOtherPanes ? 0 : n.nextPanesSize);
			e = Math.max(Math.min(e, a), i);
			let s = [t, t + 1], c = o.value[s[0]] || null, l = o.value[s[1]] || null, u = c !== null && c.max < 100 && e >= c.max + n.prevPanesSize, f = l !== null && l.max < 100 && e <= 100 - (l.max + w(t + 1));
			if (u || f) u ? (c.size = c.max, l.size = Math.min(Math.max(100 - c.max - n.prevPanesSize - n.nextPanesSize, l.min), l.max)) : (c.size = Math.min(Math.max(100 - l.max - n.prevPanesSize - w(t + 1), c.min), c.max), l.size = l.max);
			else {
				if (r.pushOtherPanes) {
					let t = C(n, e);
					if (!t) return;
					({sums: n, panesToResize: s} = t), c = o.value[s[0]] || null, l = o.value[s[1]] || null;
				}
				c !== null && (c.size = Math.min(Math.max(e - n.prevPanesSize - n.prevReachedMinPanes, c.min), c.max)), l !== null && (l.size = Math.min(Math.max(100 - e - n.nextPanesSize - n.nextReachedMinPanes, l.min), l.max));
			}
		}, C = (e, t) => {
			let n = d.value.activeSplitter, r = [n, n + 1];
			if (t < e.prevPanesSize + o.value[r[0]].min) {
				if (r[0] = T(n).index, e.prevReachedMinPanes = 0, r[0] < n && o.value.forEach((t, i) => {
					i > r[0] && i <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), r[0] === void 0) return e.prevReachedMinPanes = 0, o.value[0].size = o.value[0].min, o.value.forEach((t, r) => {
					r > 0 && r <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), o.value[r[1]].size = 100 - e.prevReachedMinPanes - o.value[0].min - e.prevPanesSize - e.nextPanesSize, null;
				e.prevPanesSize = ie(r[0]);
			}
			return t > 100 - e.nextPanesSize - o.value[r[1]].min && (r[1] = E(n).index, e.nextReachedMinPanes = 0, r[1] > n + 1 && o.value.forEach((t, i) => {
				i > n && i < r[1] && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), e.nextPanesSize = r[1] === void 0 ? 0 : w(r[1] - 1), r[1] === void 0) ? (e.nextReachedMinPanes = 0, o.value.forEach((t, r) => {
				r >= n + 1 && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), r[0] !== void 0 && (o.value[r[0]].size = 100 - e.prevPanesSize - w(r[0] - 1)), null) : {
				sums: e,
				panesToResize: r
			};
		}, ie = (e) => o.value.reduce((t, n, r) => t + (r < e ? n.size : 0), 0), w = (e) => o.value.reduce((t, n, r) => t + (r > e + 1 ? n.size : 0), 0), T = (e) => [...o.value].reverse().find((t) => t.index < e && t.size > t.min) || {}, E = (e) => o.value.find((t) => t.index > e + 1 && t.size > t.min) || {}, O = () => {
			let e = Array.from(l.value?.children || []);
			for (let t of e) {
				let e = t.classList.contains("splitpanes__pane"), n = t.classList.contains("splitpanes__splitter");
				!e && !n && (t.remove(), console.warn("Splitpanes: Only <pane> elements are allowed at the root of <splitpanes>. One of your DOM nodes was removed."));
			}
		}, ae = (e, t, n = !1) => {
			let i = e - 1, a = document.createElement("div");
			a.classList.add("splitpanes__splitter"), n || (a.onmousedown = (e) => g(e, i), typeof window < "u" && "ontouchstart" in window && (a.ontouchstart = (e) => g(e, i)), a.onclick = (e) => ee(e, i + 1), r.keyboardStep && (a.setAttribute("tabindex", "0"), a.setAttribute("role", "separator"), a.setAttribute("aria-orientation", r.horizontal ? "horizontal" : "vertical"), a.onkeydown = (e) => y(e, i))), a.ondblclick = (e) => te(e, i + 1), t.parentNode.insertBefore(a, t);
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
		return Be("panes", o), Be("indexedPanes", s), Be("horizontal", L(() => r.horizontal)), Be("requestUpdate", se), Be("onPaneAdd", le), Be("onPaneRemove", A), Be("onPaneClick", b), (e, t) => (Z(), N(ye(P)));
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
			icon: S(() => [J(H(jt), {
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
			t.$slots.list ? (Z(), V(T, { key: 1 }, [H(l) || e.layout === "no-split" ? (Z(), V("div", {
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
				k(R("div", Fa, [F(t.$slots, "list", {}, void 0, !0)], 512), [[y, !a.value]]),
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
				default: S(() => [J(H(Da), {
					class: "splitpanes__pane-list",
					size: f.value || m.value.list.size,
					minSize: m.value.list.min,
					maxSize: m.value.list.max
				}, {
					default: S(() => [F(t.$slots, "list", {}, void 0, !0)]),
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
					default: S(() => [F(t.$slots, "default", {}, void 0, !0)]),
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
		}, a = D(!1), o = D([]), s = D(!1), c = C("rechnungswerk", "Was ist neu in RechnungsWerk");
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
			default: S(() => [R("div", qs, [
				R("h2", { id: ac }, G(H(c)), 1),
				s.value && o.value.length === 0 ? (Z(), V("p", Js, G(H(C)("rechnungswerk", "Noch keine Neuerungen.")), 1)) : n("", !0),
				(Z(!0), V(T, null, X(o.value, (e) => (Z(), V("div", {
					key: e.version,
					class: "whatsnew__group"
				}, [R("p", Ys, G(H(C)("rechnungswerk", "Version {version}", { version: e.version })), 1), (Z(!0), V(T, null, X(e.entries, (t, i) => (Z(), V("div", {
					key: e.version + "-" + i,
					class: "whatsnew__entry"
				}, [R("div", Xs, [(Z(), N(ye(l(t.icon)), { size: 22 }))]), R("div", Zs, [
					R("h3", Qs, [K(G(t.title) + " ", 1), t.plus ? (Z(), V("span", $s, "WerkPlus")) : n("", !0)]),
					R("p", ec, G(t.text), 1),
					t.where ? (Z(), V("p", tc, [
						K(G(H(C)("rechnungswerk", "Zu finden unter")) + " ", 1),
						R("b", null, G(t.where), 1),
						t.adminOnly ? (Z(), V("span", nc, G(" " + H(C)("rechnungswerk", "(nur für Administratoren)")), 1)) : n("", !0)
					])) : n("", !0),
					t.plus ? (Z(), V("a", {
						key: 1,
						class: "whatsnew__link",
						href: H(r).features,
						target: "_blank",
						rel: "noreferrer noopener"
					}, G(H(C)("rechnungswerk", "Mehr zu WerkPlus")), 9, rc)) : n("", !0)
				])]))), 128))]))), 128)),
				R("div", ic, [J(H(B), {
					variant: "primary",
					onClick: d
				}, {
					default: S(() => [K(G(s.value ? H(C)("rechnungswerk", "Schließen") : H(C)("rechnungswerk", "Alles klar")), 1)]),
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
				default: S(() => [H(t).loaded ? r.value ? (Z(), V(T, { key: 2 }, [
					J(H(Li), null, {
						footer: S(() => [
							J(H(Ta), {
								name: H(C)("rechnungswerk", "Protokoll"),
								to: { name: "audit" }
							}, {
								icon: S(() => [J(Ko, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							J(H(Ta), {
								name: H(C)("rechnungswerk", "Neuerungen"),
								onClick: o
							}, {
								icon: S(() => [J(So, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							J(H(Ta), {
								name: H(C)("rechnungswerk", "Einstellungen"),
								to: { name: "my-contact" }
							}, {
								icon: S(() => [J(Po, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							i.value ? (Z(), N(H(Ta), {
								key: 0,
								name: H(C)("rechnungswerk", "Verwaltung"),
								to: { name: "settings" }
							}, {
								icon: S(() => [J(Bo, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : n("", !0)
						]),
						default: S(() => [
							J(H(Ta), {
								name: H(C)("rechnungswerk", "Rechnungen"),
								to: { name: "invoices" }
							}, {
								icon: S(() => [J(Ga, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							J(H(Ta), {
								name: H(C)("rechnungswerk", "Angebote"),
								to: { name: "quotes" }
							}, {
								icon: S(() => [J(Za, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							J(H(Ta), {
								name: H(C)("rechnungswerk", "Kunden"),
								to: { name: "customers" }
							}, {
								icon: S(() => [J(ro, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							J(H(Ta), {
								name: H(C)("rechnungswerk", "Produkte"),
								to: { name: "products" }
							}, {
								icon: S(() => [J(lo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							J(H(Ta), {
								name: H(C)("rechnungswerk", "Textbausteine"),
								to: { name: "text-snippets" }
							}, {
								icon: S(() => [J(go, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							J(H(Ta), {
								name: H(C)("rechnungswerk", "Auswertung"),
								to: { name: "reports" }
							}, {
								icon: S(() => [J(Oo, { size: 20 })]),
								_: 1
							}, 8, ["name"])
						]),
						_: 1
					}),
					J(H(za), null, {
						default: S(() => [J(c)]),
						_: 1
					}),
					J(oc, {
						ref_key: "whatsNew",
						ref: a
					}, null, 512)
				], 64)) : (Z(), N(H(za), { key: 1 }, {
					default: S(() => [J(H(Rt), {
						name: H(C)("rechnungswerk", "Kein Zugriff"),
						description: H(C)("rechnungswerk", "Du bist für RechnungsWerk nicht freigeschaltet. Wende dich an einen Administrator.")
					}, {
						icon: S(() => [J(Qo, { size: 20 })]),
						_: 1
					}, 8, ["name", "description"])]),
					_: 1
				})) : (Z(), N(H(za), { key: 0 }, {
					default: S(() => [J(H(m), {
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
				case "success": return ee;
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
			trigger: S(() => [J(Cc, {
				class: "info-icon",
				size: 14,
				tabindex: "0"
			})]),
			default: S(() => [R("div", Tc, [F(e.$slots, "default", {}, void 0, !0)])]),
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
}), pu = (e) => Rs("/smtp/test", e), mu = () => Ls("/settings"), hu = (e) => Bs("/settings", { data: e }), gu = (e) => Bs("/settings/logo", { path: e }), _u = () => Vs("/settings/logo"), vu = (e) => `${Fs("/settings/logo")}?v=${e}`, yu = (e) => Bs("/settings/archive-folder", { path: e }), bu = () => Vs("/settings/archive-folder"), xu = Sn("settings", () => {
	let e = D(null), t = D(!1), n = D(!1);
	async function r() {
		t.value = !0;
		try {
			e.value = await mu();
		} finally {
			t.value = !1;
		}
	}
	async function i(t) {
		n.value = !0;
		try {
			return e.value = await hu(t), e.value;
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
}), Su = [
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
], Cu = {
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
}, wu = [
	1900,
	700,
	0
], Tu = "Gem. § 19 UStG enthält der Rechnungsbetrag keine Umsatzsteuer.", Eu = {
	invoice: "Rechnung",
	quote: "Angebot"
}, Du = {
	opening: "Anrede & Einleitung",
	closing: "Schlusstext"
}, Ou = {
	draft: "Entwurf",
	committed: "Festgeschrieben",
	cancelled: "Storniert"
}, ku = {
	invoice: "Rechnung",
	cancellation: "Storno",
	quote: "Angebot"
}, Au = {
	draft: "Entwurf",
	open: "Offen",
	expired: "Abgelaufen",
	accepted: "Angenommen",
	rejected: "Abgelehnt",
	converted: "Übernommen",
	superseded: "Revidiert"
}, ju = [
	"customerNumber",
	"contactPerson",
	"orderNumber",
	"referenceNumber",
	"buyerReference",
	"contractNumber",
	"projectReference",
	"supplierNumber"
];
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
	return `${e / 100} %`;
}
// src/views/InvoicesView.vue?vue&type=script&setup=true&lang.ts
var Uu = { class: "rw-view" }, Wu = { class: "rw-view__head" }, Gu = { key: 2 }, Ku = { class: "rw-filterbar" }, qu = ["onClick"], Ju = { class: "rw-chip__n" }, Yu = {
	key: 0,
	class: "rw-chip rw-chip--sum"
}, Xu = { class: "rw-table-wrap" }, Zu = { class: "rw-table" }, Qu = { class: "rw-th-info" }, $u = { class: "rw-info-popup" }, ed = { class: "rw-info-popup__hint" }, td = { class: "rw-info-popup__group" }, nd = { class: "rw-legend__label" }, rd = { class: "rw-legend__item" }, id = { class: "rw-legend__item" }, ad = { class: "rw-legend__item" }, od = {
	key: 0,
	class: "rw-info-popup__group"
}, sd = { class: "rw-legend__label" }, cd = { class: "rw-legend__item" }, ld = { class: "rw-legend__item" }, ud = { class: "rw-legend__item" }, dd = { class: "rw-legend__item" }, fd = { class: "rw-legend__item" }, pd = { class: "num" }, md = { class: "rw-col-paid" }, hd = ["onClick"], gd = { class: "rw-status-cell" }, _d = { class: "rw-nowrap" }, vd = {
	key: 0,
	class: "rw-pill"
}, yd = { class: "num" }, bd = ["aria-label", "onKeyup"], xd = ["title", "onClick"], Sd = { class: "rw-col-paid" }, Cd = [
	"aria-label",
	"title",
	"onClick"
], wd = { class: "rw-col-actions" }, Td = { class: "rw-actions" }, Ed = 864e5, Dd = /* @__PURE__ */ W({
	__name: "InvoicesView",
	setup(e) {
		let t = Wr(), r = fu(), i = xu(), a = D(""), o = L(() => !!i.settings?.imapHost), s = L(() => r.invoices.some((e) => !!e.datevStatus)), c = L(() => o.value || s.value), l = [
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
			return n.setHours(0, 0, 0, 0), Math.round((t.getTime() - n.getTime()) / Ed);
		}
		function _(e) {
			return e ? h(e).toLocaleDateString(void 0, {
				day: "numeric",
				month: "numeric"
			}) : "";
		}
		let v = (e) => e.paymentStatus === "overdue" ? "rw-amt-overdue" : e.paymentStatus === "paid" ? "rw-amt-paid" : "";
		function ee(e) {
			if (e.paymentStatus === "paid") return e.paidAt ? C("rechnungswerk", "bezahlt am {date}", { date: _(e.paidAt) }) : C("rechnungswerk", "bezahlt");
			if (!e.dueDate) return "";
			let t = g(e.dueDate);
			if (e.paymentStatus === "overdue") {
				let e = -t;
				return e === 1 ? C("rechnungswerk", "1 Tag überfällig") : C("rechnungswerk", "{days} Tage überfällig", { days: String(e) });
			}
			return e.paymentStatus === "unpaid" ? t <= 0 ? C("rechnungswerk", "fällig heute") : t === 1 ? C("rechnungswerk", "fällig morgen ({date})", { date: _(e.dueDate) }) : C("rechnungswerk", "fällig in {days} Tagen ({date})", {
				days: String(t),
				date: _(e.dueDate)
			}) : "";
		}
		let te = (e) => e.paymentStatus === "paid" ? C("rechnungswerk", "Als unbezahlt markieren") : C("rechnungswerk", "Als bezahlt markieren");
		function y(e) {
			return e.paymentStatus === "paid" ? e.paidAt ? C("rechnungswerk", "Bezahlt am {date} – klicken, um die Zahlung zurückzunehmen", { date: _(e.paidAt) }) : C("rechnungswerk", "Bezahlt – klicken, um die Zahlung zurückzunehmen") : C("rechnungswerk", "Als bezahlt markieren");
		}
		async function b(e) {
			a.value = "";
			try {
				e.paymentStatus === "paid" ? await r.markUnpaid(e.id) : await r.markPaid(e.id);
			} catch (e) {
				a.value = e.message ?? C("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden");
			}
		}
		let x = D(null), ne = D("");
		function re(e) {
			let t = e ? h(e) : /* @__PURE__ */ new Date(), n = String(t.getMonth() + 1).padStart(2, "0"), r = String(t.getDate()).padStart(2, "0");
			return `${t.getFullYear()}-${n}-${r}`;
		}
		function ie(e) {
			a.value = "", ne.value = re(e.paidAt), x.value = e.id;
		}
		function w() {
			x.value = null;
		}
		async function E(e) {
			if (!ne.value) w();
			else {
				a.value = "";
				try {
					await r.markPaid(e.id, ne.value), x.value = null;
				} catch (e) {
					a.value = e.message ?? C("rechnungswerk", "Zahldatum konnte nicht geändert werden");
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
			pending: C("rechnungswerk", "An DATEV gesendet – Bestätigung ausstehend"),
			confirmed: C("rechnungswerk", "Von DATEV bestätigt (Beleg angenommen)"),
			unknown: C("rechnungswerk", "DATEV-Antwort prüfen"),
			failed: C("rechnungswerk", "Von DATEV abgelehnt"),
			send_failed: C("rechnungswerk", "Nicht an DATEV gesendet, im Editor nachsenden"),
			sending: C("rechnungswerk", "DATEV-Versand unklar, nach 20 Minuten im Editor erneut senden")
		}, A = (e) => le[e] ?? "", ue = (e) => C("rechnungswerk", Ou[e] ?? e), de = (e) => C("rechnungswerk", ku[e] ?? e), fe = (e) => e.relatedNumber ? C("rechnungswerk", "{type} zu Rechnung {number}", {
			type: de(e.invoiceType),
			number: e.relatedNumber
		}) : de(e.invoiceType);
		function j(e) {
			return e ? new Date(e).toLocaleDateString() : "—";
		}
		Ie(() => {
			r.fetchAll().catch((e) => {
				a.value = e.message ?? C("rechnungswerk", "Laden fehlgeschlagen");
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
				a.value = e.message ?? C("rechnungswerk", "Duplizieren fehlgeschlagen");
			}
		}
		return (e, t) => {
			let i = It("tooltip");
			return Z(), V("div", Uu, [
				R("div", Wu, [R("h2", null, G(H(C)("rechnungswerk", "Rechnungen")), 1), J(H(B), {
					variant: "primary",
					onClick: M
				}, {
					icon: S(() => [J(Mc, { size: 20 })]),
					default: S(() => [K(" " + G(H(C)("rechnungswerk", "Neue Rechnung")), 1)]),
					_: 1
				})]),
				a.value ? (Z(), N(H($), {
					key: 0,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : n("", !0),
				!H(r).loading && H(r).invoices.length === 0 ? (Z(), N(H(Rt), {
					key: 1,
					name: H(C)("rechnungswerk", "Noch keine Rechnungen"),
					description: H(C)("rechnungswerk", "Lege deine erste Rechnung an.")
				}, {
					icon: S(() => [J(Ga, { size: 20 })]),
					_: 1
				}, 8, ["name", "description"])) : H(r).invoices.length > 0 ? (Z(), V("div", Gu, [R("div", Ku, [(Z(), V(T, null, X(l, (e) => R("button", {
					key: e.key,
					class: Y(["rw-chip", {
						"rw-chip--active": u.value === e.key,
						"rw-chip--overdue": e.key === "overdue"
					}]),
					onClick: (t) => u.value = e.key
				}, [K(G(H(C)("rechnungswerk", e.label)) + " ", 1), R("span", Ju, G(f.value[e.key]), 1)], 10, qu)), 64)), p.value > 0 ? (Z(), V("span", Yu, [K(G(H(C)("rechnungswerk", "Offen gesamt:")) + " ", 1), R("strong", null, G(H(Vu)(p.value)), 1)])) : n("", !0)]), R("div", Xu, [R("table", Zu, [R("thead", null, [R("tr", null, [
					R("th", null, [R("span", Qu, [K(G(H(C)("rechnungswerk", "Status")) + " ", 1), J(Ec, null, {
						default: S(() => [R("div", $u, [
							R("p", ed, G(H(C)("rechnungswerk", "Pro Zeile: links der Rechnungsstatus, rechts (falls vorhanden) der DATEV-Status.")), 1),
							R("div", td, [
								R("span", nd, G(H(C)("rechnungswerk", "Rechnung")), 1),
								R("span", rd, [J(Qo, {
									size: 16,
									class: "rw-sicon rw-sicon--committed"
								}), K(" " + G(H(C)("rechnungswerk", "Festgeschrieben")), 1)]),
								R("span", id, [J(Xc, {
									size: 16,
									class: "rw-sicon rw-sicon--draft"
								}), K(" " + G(H(C)("rechnungswerk", "Entwurf")), 1)]),
								R("span", ad, [J(nl, {
									size: 16,
									class: "rw-sicon rw-sicon--cancelled"
								}), K(" " + G(H(C)("rechnungswerk", "Storniert")), 1)])
							]),
							c.value ? (Z(), V("div", od, [
								R("span", sd, G(H(C)("rechnungswerk", "DATEV-Übergabe")), 1),
								R("span", cd, [J(cl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-confirmed"
								}), K(" " + G(H(C)("rechnungswerk", "bestätigt")), 1)]),
								R("span", ld, [J(ml, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-pending"
								}), K(" " + G(H(C)("rechnungswerk", "gesendet")), 1)]),
								R("span", ud, [J(bl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-unknown"
								}), K(" " + G(H(C)("rechnungswerk", "Antwort prüfen")), 1)]),
								R("span", dd, [J(El, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-send_failed"
								}), K(" " + G(H(C)("rechnungswerk", "nicht gesendet")), 1)]),
								R("span", fd, [J(bl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-sending"
								}), K(" " + G(H(C)("rechnungswerk", "Versand unklar")), 1)])
							])) : n("", !0)
						])]),
						_: 1
					})])]),
					R("th", null, G(H(C)("rechnungswerk", "Nummer")), 1),
					R("th", null, G(H(C)("rechnungswerk", "Empfänger")), 1),
					R("th", null, G(H(C)("rechnungswerk", "Datum")), 1),
					R("th", pd, G(H(C)("rechnungswerk", "Brutto")), 1),
					R("th", md, G(H(C)("rechnungswerk", "Bezahlt")), 1),
					t[2] ||= R("th", { class: "rw-col-actions" }, null, -1)
				])]), R("tbody", null, [(Z(!0), V(T, null, X(m.value, (e) => (Z(), V("tr", {
					key: e.id,
					class: Y(["rw-row-clickable", { "rw-row--overdue": e.paymentStatus === "overdue" }]),
					onClick: (t) => pe(e.id)
				}, [
					R("td", null, [R("span", gd, [(Z(), N(ye(se(e.status)), {
						size: 20,
						class: Y(["rw-sicon", `rw-sicon--${e.status}`]),
						title: ue(e.status)
					}, null, 8, ["class", "title"])), c.value && e.datevStatus && ce(e.datevStatus) ? (Z(), N(ye(ce(e.datevStatus)), {
						key: 0,
						size: 18,
						class: Y(["rw-sicon", `rw-sicon--datev-${e.datevStatus}`]),
						title: A(e.datevStatus)
					}, null, 8, ["class", "title"])) : n("", !0)])]),
					R("td", _d, [K(G(e.number ?? H(C)("rechnungswerk", "(Entwurf)")) + " ", 1), e.invoiceType === "invoice" ? n("", !0) : k((Z(), V("span", vd, [K(G(de(e.invoiceType)), 1)])), [[i, fe(e)]])]),
					R("td", null, G(e.recipientName ?? "—"), 1),
					R("td", null, G(j(e.issueDate ?? e.createdAt)), 1),
					R("td", yd, [R("span", { class: Y(v(e)) }, G(H(Vu)(e.totalCents)), 3), x.value === e.id ? (Z(), V("div", {
						key: 0,
						class: "rw-paid-edit",
						onClick: t[1] ||= q(() => {}, ["stop"])
					}, [
						k(R("input", {
							"onUpdate:modelValue": t[0] ||= (e) => ne.value = e,
							type: "date",
							class: "rw-input rw-paid-input",
							"aria-label": H(C)("rechnungswerk", "Zahldatum"),
							onKeyup: [O((t) => E(e), ["enter"]), O(w, ["esc"])]
						}, null, 40, bd), [[I, ne.value]]),
						J(H(B), {
							variant: "primary",
							"aria-label": H(C)("rechnungswerk", "Zahldatum speichern"),
							title: H(C)("rechnungswerk", "Zahldatum speichern"),
							onClick: q((t) => E(e), ["stop"])
						}, {
							icon: S(() => [J(Wl, { size: 18 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						]),
						J(H(B), {
							variant: "tertiary",
							"aria-label": H(C)("rechnungswerk", "Abbrechen"),
							title: H(C)("rechnungswerk", "Abbrechen"),
							onClick: q(w, ["stop"])
						}, {
							icon: S(() => [J(Xl, { size: 18 })]),
							_: 1
						}, 8, ["aria-label", "title"])
					])) : e.paymentStatus === "paid" ? (Z(), V("button", {
						key: 1,
						type: "button",
						class: "rw-subline rw-subline--editable",
						title: H(C)("rechnungswerk", "Zahldatum ändern"),
						onClick: q((t) => ie(e), ["stop"])
					}, G(ee(e)), 9, xd)) : ee(e) ? (Z(), V("div", {
						key: 2,
						class: Y(["rw-subline", { "rw-subline--overdue": e.paymentStatus === "overdue" }])
					}, G(ee(e)), 3)) : n("", !0)]),
					R("td", Sd, [e.paymentStatus ? (Z(), V("button", {
						key: 0,
						class: Y(["rw-paybox", e.paymentStatus === "paid" ? "rw-paybox--paid" : "rw-paybox--open"]),
						"aria-label": te(e),
						title: y(e),
						onClick: q((t) => b(e), ["stop"])
					}, [(Z(), N(ye(e.paymentStatus === "paid" ? Rl : Ml), { size: 22 }))], 10, Cd)) : n("", !0)]),
					R("td", wd, [R("div", Td, [e.invoiceType === "cancellation" ? n("", !0) : (Z(), N(H(B), {
						key: 0,
						variant: "tertiary",
						"aria-label": H(C)("rechnungswerk", "Duplizieren"),
						title: H(C)("rechnungswerk", "Als Vorlage für neue Rechnung duplizieren"),
						onClick: q((t) => he(e.id), ["stop"])
					}, {
						icon: S(() => [J(Wc, { size: 20 })]),
						_: 1
					}, 8, [
						"aria-label",
						"title",
						"onClick"
					])), e.status === "draft" ? n("", !0) : (Z(), N(H(B), {
						key: 1,
						variant: "tertiary",
						"aria-label": H(C)("rechnungswerk", "PDF herunterladen"),
						title: H(C)("rechnungswerk", "PDF herunterladen"),
						onClick: q((t) => me(e.id), ["stop"])
					}, {
						icon: S(() => [J(Rc, { size: 20 })]),
						_: 1
					}, 8, [
						"aria-label",
						"title",
						"onClick"
					]))])])
				], 10, hd))), 128))])])])])) : n("", !0)
			]);
		};
	}
}), Od = {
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
}, kd = ["aria-hidden", "aria-label"], Ad = [
	"fill",
	"width",
	"height"
], jd = { key: 0 };
function Md(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", jd, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" }, null, -1)], 8, Ad))], 16, kd);
}
var Nd = /*#__PURE__*/ Q(Od, [["render", Md]]), Pd = {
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
}, Fd = ["aria-hidden", "aria-label"], Id = [
	"fill",
	"width",
	"height"
], Ld = { key: 0 };
function Rd(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", Ld, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M2,21L23,12L2,3V10L17,12L2,14V21Z" }, null, -1)], 8, Id))], 16, Fd);
}
var zd = /*#__PURE__*/ Q(Pd, [["render", Rd]]), Bd = {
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
}, Vd = ["aria-hidden", "aria-label"], Hd = [
	"fill",
	"width",
	"height"
], Ud = { key: 0 };
function Wd(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", Ud, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M9,16V10H5L12,3L19,10H15V16H9M5,20V18H19V20H5Z" }, null, -1)], 8, Hd))], 16, Vd);
}
var Gd = /*#__PURE__*/ Q(Bd, [["render", Wd]]), Kd = {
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
}, qd = ["aria-hidden", "aria-label"], Jd = [
	"fill",
	"width",
	"height"
], Yd = { key: 0 };
function Xd(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", Yd, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z" }, null, -1)], 8, Jd))], 16, qd);
}
var Zd = /*#__PURE__*/ Q(Kd, [["render", Xd]]), Qd = {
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
}, $d = ["aria-hidden", "aria-label"], ef = [
	"fill",
	"width",
	"height"
], tf = { key: 0 };
function nf(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", tf, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 20.41 4.12 20.8 4.34 21.12C4.41 21.23 4.5 21.33 4.59 21.41C4.95 21.78 5.45 22 6 22H13.53C13 21.42 12.61 20.75 12.35 20H6V4H13V9H18V12C18.7 12 19.37 12.12 20 12.34V8L14 2M18 23L23 18.5L20 15.8L18 14V17H14V20H18V23Z" }, null, -1)], 8, ef))], 16, $d);
}
var rf = /*#__PURE__*/ Q(Qd, [["render", nf]]), af = {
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
}, of = ["aria-hidden", "aria-label"], sf = [
	"fill",
	"width",
	"height"
], cf = { key: 0 };
function lf(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", cf, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M10 20H6V4H13V9H18V12.1L20 10.1V8L14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H10V20M20.2 13C20.3 13 20.5 13.1 20.6 13.2L21.9 14.5C22.1 14.7 22.1 15.1 21.9 15.3L20.9 16.3L18.8 14.2L19.8 13.2C19.9 13.1 20 13 20.2 13M20.2 16.9L14.1 23H12V20.9L18.1 14.8L20.2 16.9Z" }, null, -1)], 8, sf))], 16, of);
}
var uf = /*#__PURE__*/ Q(af, [["render", lf]]), df = (e) => Ls(`/contacts/search?q=${encodeURIComponent(e)}`), ff = () => Ls("/me"), pf = { class: "contact-picker" }, mf = ["value", "placeholder"], hf = {
	key: 0,
	class: "contact-picker__list"
}, gf = ["onMousedown"], _f = {
	key: 0,
	class: "muted"
}, vf = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "ContactPicker",
	props: { modelValue: {} },
	emits: ["update:modelValue", "select"],
	setup(e, { emit: t }) {
		let r = t, i = D([]), a = D(!1), o = null;
		function s(e) {
			r("update:modelValue", e), o && clearTimeout(o), e.trim().length < 2 ? (i.value = [], a.value = !1) : o = setTimeout(async () => {
				try {
					i.value = await df(e.trim()), a.value = i.value.length > 0;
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
		}), (t, r) => (Z(), V("div", pf, [R("input", {
			value: e.modelValue,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: H(C)("rechnungswerk", "Name eingeben oder Kontakt wählen\xA0…"),
			onInput: r[0] ||= (e) => s(e.target.value),
			onFocus: r[1] ||= (e) => a.value = i.value.length > 0,
			onBlur: l
		}, null, 40, mf), a.value && i.value.length > 0 ? (Z(), V("ul", hf, [(Z(!0), V(T, null, X(i.value, (e, t) => (Z(), V("li", {
			key: t,
			class: "contact-picker__item",
			onMousedown: q((t) => c(e), ["prevent"])
		}, [R("strong", null, G(e.name), 1), e.email ? (Z(), V("span", _f, G(e.email), 1)) : n("", !0)], 40, gf))), 128))])) : n("", !0)]));
	}
}), [["__scopeId", "data-v-23f7f625"]]), yf = null, bf = () => (yf === null && (yf = Ls("/countries").catch((e) => {
	throw yf = null, e;
})), yf), xf = ["disabled", "title"], Sf = ["value"], Cf = ["value"], wf = /* @__PURE__ */ W({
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
				r.value = await bf();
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
		}, G(o.value), 9, Sf)), (Z(!0), V(T, null, X(r.value, (e) => (Z(), V("option", {
			key: e.code,
			value: e.code
		}, G(e.label) + " (" + G(e.code) + ")", 9, Cf))), 128))], 10, xf)), [[Ce, t.value]]);
	}
}), Tf = () => Ls("/customers"), Ef = (e) => Rs("/customers", { data: e }), Df = (e, t) => zs(`/customers/${e}`, { data: t }), Of = (e) => Vs(`/customers/${e}`), kf = Sn("customer", () => {
	let e = D([]), t = D(!1);
	function n() {
		e.value.sort((e, t) => e.name.localeCompare(t.name));
	}
	async function r() {
		t.value = !0;
		try {
			e.value = await Tf();
		} finally {
			t.value = !1;
		}
	}
	async function i(t) {
		let r = await Ef(t);
		return e.value.push(r), n(), r;
	}
	async function a(t, r) {
		let i = await Df(t, r), a = e.value.findIndex((e) => e.id === t);
		return a >= 0 && (e.value[a] = i), n(), i;
	}
	async function o(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await Of(t);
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
}), Af = { class: "customer-picker" }, jf = ["value", "placeholder"], Mf = {
	key: 0,
	class: "customer-picker__list"
}, Nf = ["onMousedown"], Pf = { class: "muted" }, Ff = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "CustomerPicker",
	emits: ["select"],
	setup(e, { emit: t }) {
		let r = t, i = kf(), a = D(""), o = D([]), s = D(!1);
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
		return (e, t) => (Z(), V("div", Af, [R("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: H(C)("rechnungswerk", "Kunde suchen oder anlegen\xA0…"),
			onInput: t[0] ||= (e) => c(e.target.value),
			onFocus: t[1] ||= (e) => s.value = o.value.length > 0,
			onBlur: u
		}, null, 40, jf), s.value && o.value.length > 0 ? (Z(), V("ul", Mf, [(Z(!0), V(T, null, X(o.value, (e) => (Z(), V("li", {
			key: e.id,
			class: "customer-picker__item",
			onMousedown: q((t) => l(e), ["prevent"])
		}, [R("strong", null, G(e.name), 1), R("span", Pf, G([
			e.customerNumber,
			[e.postalCode, e.city].filter(Boolean).join(" "),
			e.vatId
		].filter(Boolean).join(" · ")), 1)], 40, Nf))), 128))])) : n("", !0)]));
	}
}), [["__scopeId", "data-v-4ad9c538"]]), If = { class: "product-picker" }, Lf = ["value", "placeholder"], Rf = {
	key: 0,
	class: "product-picker__panel"
}, zf = { class: "product-picker__head" }, Bf = { class: "product-picker__list" }, Vf = ["onMousedown"], Hf = { class: "muted" }, Uf = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "ProductPicker",
	props: { products: {} },
	emits: ["select"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = D(""), o = D([]), s = D(!1), c = null, l = L(() => a.value.trim() === "" ? C("rechnungswerk", "Alle Produkte ({gesamt})", { gesamt: r.products.length }) : C("rechnungswerk", "{treffer} Treffer", { treffer: o.value.length }));
		function u(e) {
			return [`${Ru(e.defaultPriceE4)} €`, e.defaultUnitLabel || C("rechnungswerk", Cu[e.defaultUnitCode])].filter(Boolean).join(" · ");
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
		return (e, t) => (Z(), V("div", If, [R("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: H(C)("rechnungswerk", "Produkt wählen oder suchen\xA0…"),
			onInput: t[0] ||= (e) => f(e.target.value),
			onFocus: p,
			onClick: p,
			onBlur: h
		}, null, 40, Lf), s.value && o.value.length > 0 ? (Z(), V("div", Rf, [R("div", zf, G(l.value), 1), R("ul", Bf, [(Z(!0), V(T, null, X(o.value, (e) => (Z(), V("li", {
			key: e.id,
			class: "product-picker__item",
			onMousedown: q((t) => m(e), ["prevent"])
		}, [R("strong", null, G(e.name), 1), R("span", Hf, G(u(e)), 1)], 40, Vf))), 128))])])) : n("", !0)]));
	}
}), [["__scopeId", "data-v-6469714c"]]);
// src/types/editor.ts
function Wf(e = 1900) {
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
function Gf(e, t) {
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
function Kf(e) {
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
function qf(e, t) {
	let n = Pu(e);
	if (n === null) return 0;
	let r = Math.round(Number(n) * 1e3);
	return Math.round(r * t / 1e5);
}
function Jf(e, t = !1, n = 0) {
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
var Yf = { class: "rw-table-wrap" }, Xf = { class: "rw-table rw-table--positions" }, Zf = {
	key: 0,
	class: "rw-col-actions"
}, Qf = { class: "num" }, $f = { class: "num" }, ep = { class: "num" }, tp = { class: "rw-sum" }, np = { key: 0 }, rp = { class: "rw-pos-main" }, ip = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], ap = { class: "num" }, op = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], sp = ["onUpdate:modelValue", "disabled"], cp = ["value"], lp = { class: "num" }, up = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], dp = { class: "num" }, fp = ["onUpdate:modelValue", "disabled"], pp = ["value"], mp = { class: "rw-sum" }, hp = {
	key: 0,
	class: "num"
}, gp = {
	key: 0,
	class: "rw-pos-desc"
}, _p = ["colspan"], vp = { class: "rw-sub-row" }, yp = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder",
	"title"
], bp = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], xp = { key: 0 }, Sp = ["colspan"], Cp = {
	key: 1,
	class: "rw-toolbar"
}, wp = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
		let t = i(e, "items"), r = e, a = L(() => t.value.some((e) => e.taxRateBp === 0)), o = (e) => qf(e.quantity, zu(e.priceInput));
		function s(e) {
			let t = Pu(e.quantity);
			t !== null && (e.quantity = Iu(t));
		}
		function c(e) {
			Fu(e.priceInput) !== null && (e.priceInput = Ru(zu(e.priceInput)));
		}
		j(() => r.smallBusiness, (e) => {
			if (e) for (let e of t.value) e.taxRateBp = 0;
		}, { immediate: !0 });
		let l = Wr();
		function u() {
			l.push({ name: "products" });
		}
		function d(e) {
			return e.name.trim() === "" && e.description.trim() === "";
		}
		function f() {
			let e = t.value.length - 1;
			return e >= 0 && d(t.value[e]) ? e : -1;
		}
		function p() {
			f() === -1 && t.value.push(Wf(r.smallBusiness ? 0 : r.defaultTaxRateBp ?? 1900));
		}
		function m(e) {
			let n = Gf(e, r.smallBusiness ?? !1), i = f();
			i === -1 ? t.value.push(n) : t.value.splice(i, 1, n);
		}
		function h(e) {
			t.value.splice(e, 1);
		}
		return (r, i) => (Z(), V("div", null, [
			R("div", Yf, [R("table", Xf, [
				R("colgroup", null, [
					i[0] ||= R("col", null, null, -1),
					i[1] ||= R("col", { class: "rw-col-qty" }, null, -1),
					i[2] ||= R("col", { class: "rw-col-unit" }, null, -1),
					i[3] ||= R("col", { class: "rw-col-price" }, null, -1),
					i[4] ||= R("col", { class: "rw-col-tax" }, null, -1),
					i[5] ||= R("col", { class: "rw-col-sum" }, null, -1),
					e.readonly ? n("", !0) : (Z(), V("col", Zf))
				]),
				R("thead", null, [R("tr", null, [
					R("th", null, G(H(C)("rechnungswerk", "Bezeichnung")), 1),
					R("th", Qf, G(H(C)("rechnungswerk", "Menge")), 1),
					R("th", null, G(H(C)("rechnungswerk", "Einheit")), 1),
					R("th", $f, G(H(C)("rechnungswerk", "Einzelpreis (€)")), 1),
					R("th", ep, G(H(C)("rechnungswerk", "USt")), 1),
					R("th", tp, G(H(C)("rechnungswerk", "Summe netto")), 1),
					e.readonly ? n("", !0) : (Z(), V("th", np))
				])]),
				R("tbody", null, [(Z(!0), V(T, null, X(t.value, (t, r) => (Z(), V(T, { key: r }, [R("tr", rp, [
					R("td", null, [k(R("input", {
						"onUpdate:modelValue": (e) => t.name = e,
						class: "rw-input",
						type: "text",
						readonly: e.readonly,
						placeholder: H(C)("rechnungswerk", "Leistung")
					}, null, 8, ip), [[I, t.name]])]),
					R("td", ap, [k(R("input", {
						"onUpdate:modelValue": (e) => t.quantity = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => s(t)
					}, null, 40, op), [[I, t.quantity]])]),
					R("td", null, [k(R("select", {
						"onUpdate:modelValue": (e) => t.unitCode = e,
						class: "rw-input",
						disabled: e.readonly
					}, [(Z(!0), V(T, null, X(H(Su), (e) => (Z(), V("option", {
						key: e,
						value: e
					}, G(H(C)("rechnungswerk", H(Cu)[e])), 9, cp))), 128))], 8, sp), [[Ce, t.unitCode]])]),
					R("td", lp, [k(R("input", {
						"onUpdate:modelValue": (e) => t.priceInput = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => c(t)
					}, null, 40, up), [[I, t.priceInput]])]),
					R("td", dp, [k(R("select", {
						"onUpdate:modelValue": (e) => t.taxRateBp = e,
						class: "rw-input",
						disabled: e.readonly || e.smallBusiness
					}, [(Z(!0), V(T, null, X(H(wu), (e) => (Z(), V("option", {
						key: e,
						value: e
					}, G(e === 0 ? H(C)("rechnungswerk", "0 % (Nullsteuersatz)") : H(Hu)(e)), 9, pp))), 128))], 8, fp), [[
						Ce,
						t.taxRateBp,
						void 0,
						{ number: !0 }
					]])]),
					R("td", mp, G(H(Vu)(o(t))), 1),
					e.readonly ? n("", !0) : (Z(), V("td", hp, [J(H(B), {
						variant: "tertiary",
						"aria-label": H(C)("rechnungswerk", "Position entfernen"),
						onClick: (e) => h(r)
					}, {
						icon: S(() => [J(Nd, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])]))
				]), !e.readonly || t.description || t.unitLabel ? (Z(), V("tr", gp, [R("td", { colspan: e.readonly ? 6 : 7 }, [R("div", vp, [!e.readonly || t.unitLabel ? k((Z(), V("input", {
					key: 0,
					"onUpdate:modelValue": (e) => t.unitLabel = e,
					class: "rw-input rw-input--sub rw-unit-label",
					type: "text",
					maxlength: "64",
					readonly: e.readonly,
					placeholder: H(C)("rechnungswerk", "eigene Einheit"),
					title: H(C)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF; in der E-Rechnung wird die Einheit generisch (Stück) abgebildet.")
				}, null, 8, yp)), [[I, t.unitLabel]]) : n("", !0), !e.readonly || t.description ? k((Z(), V("input", {
					key: 1,
					"onUpdate:modelValue": (e) => t.description = e,
					class: "rw-input rw-input--sub rw-desc",
					type: "text",
					readonly: e.readonly,
					placeholder: H(C)("rechnungswerk", "Beschreibung (optional)")
				}, null, 8, bp)), [[I, t.description]]) : n("", !0)])], 8, _p)])) : n("", !0)], 64))), 128)), t.value.length === 0 ? (Z(), V("tr", xp, [R("td", {
					colspan: e.readonly ? 6 : 7,
					class: "rw-muted empty-row"
				}, G(H(C)("rechnungswerk", "Noch keine Positionen.")), 9, Sp)])) : n("", !0)])
			])]),
			!e.readonly && !e.smallBusiness && !e.specialTaxCase && a.value ? (Z(), N(H($), {
				key: 0,
				type: "info",
				text: H(C)("rechnungswerk", "0 % ist der Nullsteuersatz (z. B. Photovoltaik nach § 12 Abs. 3 UStG). Für steuerfreie Umsätze den Steuerfall „Steuerfrei im Inland“ wählen.")
			}, null, 8, ["text"])) : n("", !0),
			e.readonly ? n("", !0) : (Z(), V("div", Cp, [J(H(B), { onClick: p }, {
				icon: S(() => [J(Mc, { size: 20 })]),
				default: S(() => [K(" " + G(H(C)("rechnungswerk", "Position hinzufügen")), 1)]),
				_: 1
			}), e.products.length > 0 ? (Z(), N(Uf, {
				key: 0,
				products: e.products,
				onSelect: m
			}, null, 8, ["products"])) : (Z(), N(H(B), {
				key: 1,
				variant: "tertiary",
				onClick: u
			}, {
				icon: S(() => [J(lo, { size: 20 })]),
				default: S(() => [K(" " + G(H(C)("rechnungswerk", "Noch keine Produkte angelegt")), 1)]),
				_: 1
			}))]))
		]));
	}
}), [["__scopeId", "data-v-c567fb52"]]), Tp = { class: "confirm-dialog" }, Ep = { class: "confirm-dialog__message" }, Dp = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
			actions: S(() => [J(H(B), {
				variant: "secondary",
				onClick: n[0] ||= (e) => t.$emit("close")
			}, {
				default: S(() => [K(G(e.cancelLabel || H(C)("rechnungswerk", "Abbrechen")), 1)]),
				_: 1
			}), J(H(B), {
				variant: e.destructive ? "error" : "primary",
				onClick: n[1] ||= (e) => t.$emit("confirm")
			}, {
				default: S(() => [K(G(e.confirmLabel || H(C)("rechnungswerk", "Bestätigen")), 1)]),
				_: 1
			}, 8, ["variant"])]),
			default: S(() => [R("div", Tp, [R("p", Ep, G(e.message), 1), F(t.$slots, "default", {}, void 0, !0)])]),
			_: 3
		}, 8, ["open", "name"]));
	}
}), [["__scopeId", "data-v-aa305e87"]]), Op = {
	invoice: "Rechnung",
	quote: "Angebot",
	cancellation: "Stornorechnung"
}, kp = {
	invoice: "Ihre Rechnung",
	quote: "Ihr Angebot",
	cancellation: "Ihre Stornorechnung"
};
function Ap(e, t) {
	let n = (t ?? "").trim();
	return n === "" ? kp[e] : `${Op[e]} ${n}`;
}
function jp(e) {
	return e ? "anbei erhalten Sie unser Angebot als PDF." : "anbei erhalten Sie Ihre Rechnung als E-Rechnung (ZUGFeRD-PDF).";
}
// src/components/SendInvoiceDialog.vue?vue&type=script&setup=true&lang.ts
var Mp = { class: "send-modal" }, Np = { class: "send-modal__hint" }, Pp = { class: "field" }, Fp = { class: "field" }, Ip = { class: "field" }, Lp = { class: "actions" }, Rp = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
		let r = e, i = L(() => r.kind === "quote"), a = L(() => i.value ? C("rechnungswerk", "Angebot an Kunde senden") : C("rechnungswerk", "Rechnung an Kunde senden")), o = L(() => i.value ? C("rechnungswerk", "Das Angebot wird als PDF angehängt.") : C("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt.")), s = t, c = D(null), l = te({
			to: "",
			subject: "",
			body: ""
		}), u = L(() => /\S+@\S+\.\S+/.test(l.to.trim()) && l.subject.trim() !== "");
		j(() => r.open, (e) => {
			if (!e) return;
			let t = r.invoice;
			l.to = t?.recipientEmail ?? "", l.subject = Ap(t?.invoiceType ?? (i.value ? "quote" : "invoice"), t?.number), l.body = r.defaultBody, Je(() => c.value?.focus());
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
			default: S(() => [R("div", Mp, [
				R("h2", null, G(a.value), 1),
				R("p", Np, G(o.value), 1),
				R("label", Pp, [R("span", null, G(H(C)("rechnungswerk", "Empfänger-E-Mail")) + " *", 1), k(R("input", {
					ref_key: "toInput",
					ref: c,
					"onUpdate:modelValue": r[0] ||= (e) => l.to = e,
					class: "input",
					type: "email"
				}, null, 512), [[I, l.to]])]),
				R("label", Fp, [R("span", null, G(H(C)("rechnungswerk", "Betreff")) + " *", 1), k(R("input", {
					"onUpdate:modelValue": r[1] ||= (e) => l.subject = e,
					class: "input",
					type: "text"
				}, null, 512), [[I, l.subject]])]),
				R("label", Ip, [R("span", null, G(H(C)("rechnungswerk", "Nachricht")), 1), k(R("textarea", {
					"onUpdate:modelValue": r[2] ||= (e) => l.body = e,
					class: "input",
					rows: "6"
				}, null, 512), [[I, l.body]])]),
				R("div", Lp, [J(H(B), { onClick: r[3] ||= (e) => t.$emit("close") }, {
					default: S(() => [K(G(H(C)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), J(H(B), {
					variant: "primary",
					disabled: e.saving || !u.value,
					onClick: d
				}, {
					icon: S(() => [J(zd, { size: 20 })]),
					default: S(() => [K(" " + G(H(C)("rechnungswerk", "Senden")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : n("", !0);
	}
}), [["__scopeId", "data-v-564aca4d"]]), zp = /* @__PURE__ */ new Set([
	"",
	"send_failed",
	"unknown"
]);
function Bp(e, t = Date.now()) {
	return e.status !== "committed" || e.invoiceType === "quote" || !e.hasUploadMail ? !1 : e.datevStatus === "sending" ? Vp(e.datevStatusAt ?? null, t) : zp.has(e.datevStatus ?? "");
}
function Vp(e, t) {
	let n = e ? Date.parse(e) : NaN;
	return Number.isNaN(n) || t - n > 12e5;
}
// src/api/audit.ts
var Hp = (e) => Ls(`/audit/documents/${e}`), Up = (e, t, n) => Ls(`/audit?number=${encodeURIComponent(e)}&limit=${t}&offset=${n}`);
// src/utils/auditLabels.ts
function Wp(e) {
	switch (e) {
		case "create": return C("rechnungswerk", "Angelegt");
		case "update": return C("rechnungswerk", "Geändert");
		case "delete": return C("rechnungswerk", "Gelöscht");
		case "commit": return C("rechnungswerk", "Festgeschrieben");
		case "send": return C("rechnungswerk", "Versendet");
		case "pay": return C("rechnungswerk", "Als bezahlt markiert");
		case "unpay": return C("rechnungswerk", "Als unbezahlt markiert");
		case "cancel": return C("rechnungswerk", "Storniert");
		case "cancel_document": return C("rechnungswerk", "Als Storno angelegt");
		case "duplicate": return C("rechnungswerk", "Als Kopie angelegt");
		case "revise": return C("rechnungswerk", "Als Überarbeitung angelegt");
		case "accept": return C("rechnungswerk", "Als angenommen markiert");
		case "reject": return C("rechnungswerk", "Als abgelehnt markiert");
		case "convert": return C("rechnungswerk", "In Rechnung übernommen");
		case "convert_document": return C("rechnungswerk", "Aus Angebot angelegt");
		case "supersede": return C("rechnungswerk", "Durch Überarbeitung ersetzt");
		case "datev_send": return C("rechnungswerk", "An DATEV gesendet");
		case "datev_send_failed": return C("rechnungswerk", "DATEV-Versand fehlgeschlagen");
		case "datev_confirm": return C("rechnungswerk", "Von DATEV bestätigt");
		case "datev_unknown": return C("rechnungswerk", "DATEV-Antwort prüfen");
		default: return e;
	}
}
function Gp(e) {
	let t = e.userDisplayName ?? C("rechnungswerk", "System");
	if (e.apiKeyId === null) return t;
	let n = e.apiKeyName ?? `#${e.apiKeyId}`;
	return C("rechnungswerk", "{person} über API-Schlüssel „{key}“", {
		person: t,
		key: n
	}, void 0, { escape: !1 });
}
function Kp(e) {
	return e.documentNumber ? e.documentNumber : e.documentType === "quote" ? C("rechnungswerk", "Angebotsentwurf {id}", { id: e.documentId }) : C("rechnungswerk", "Rechnungsentwurf {id}", { id: e.documentId });
}
function qp(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(M(), {
		dateStyle: "short",
		timeStyle: "short"
	});
}
// src/components/AuditTrail.vue?vue&type=script&setup=true&lang.ts
var Jp = { class: "rw-audit-trail" }, Yp = {
	key: 1,
	class: "rw-hint"
}, Xp = {
	key: 2,
	class: "rw-audit-trail__list"
}, Zp = { class: "rw-audit-trail__time" }, Qp = { class: "rw-audit-trail__action" }, $p = { class: "rw-muted" }, em = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
				let r = await Hp(t.documentId);
				e === a && (n.value = r);
			} catch {
				e === a && (i.value = C("rechnungswerk", "Der Verlauf konnte nicht geladen werden."));
			} finally {
				e === a && (r.value = !0);
			}
		}
		return j(() => [t.documentId, t.refreshKey], o, { immediate: !0 }), (e, t) => (Z(), V("div", Jp, [i.value ? (Z(), N(H($), {
			key: 0,
			type: "error",
			text: i.value
		}, null, 8, ["text"])) : r.value && n.value.length === 0 ? (Z(), V("p", Yp, G(H(C)("rechnungswerk", "Noch keine Einträge. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1)) : (Z(), V("ul", Xp, [(Z(!0), V(T, null, X(n.value, (e) => (Z(), V("li", {
			key: e.id,
			class: "rw-audit-trail__item"
		}, [
			R("span", Zp, G(H(qp)(e.createdAt)), 1),
			R("span", Qp, G(H(Wp)(e.action)), 1),
			R("span", $p, G(H(Gp)(e)), 1)
		]))), 128))]))]));
	}
}), [["__scopeId", "data-v-080f49f3"]]), tm = () => Ls("/quotes"), nm = (e) => Ls(`/quotes/${e}`), rm = (e) => Rs("/quotes", { data: e }), im = (e, t) => zs(`/quotes/${e}`, { data: t }), am = (e) => Vs(`/quotes/${e}`), om = (e) => Rs(`/quotes/${e}/commit`, {}), sm = (e) => Rs(`/quotes/${e}/accept`, {}), cm = (e) => Rs(`/quotes/${e}/reject`, {}), lm = (e) => Rs(`/quotes/${e}/convert`, {}), um = (e) => Rs(`/quotes/${e}/revise`, {}), dm = (e) => Fs(`/quotes/${e}/pdf`), fm = (e) => Fs(`/quotes/${e}/preview`) + "?t=" + Date.now(), pm = (e) => {
	let t = document.createElement("a");
	t.href = dm(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, mm = (e, t) => Rs(`/quotes/${e}/send`, t), hm = Sn("quote", () => {
	let e = D([]), t = D(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await tm();
		} finally {
			t.value = !1;
		}
	}
	let r = (e) => nm(e);
	async function i(e) {
		let t = await rm(e);
		return await n(), t;
	}
	async function a(e, t) {
		let r = await im(e, t);
		return await n(), r;
	}
	async function o(t) {
		await am(t), e.value = e.value.filter((e) => e.id !== t);
	}
	async function s(e) {
		let t = await om(e);
		return await n(), t;
	}
	async function c(e) {
		let t = await sm(e);
		return await n(), t;
	}
	async function l(e) {
		let t = await cm(e);
		return await n(), t;
	}
	async function u(e) {
		let t = await lm(e);
		return await n(), t;
	}
	async function d(e) {
		let t = await um(e);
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
}), gm = () => Ls("/products"), _m = (e) => Rs("/products", { data: e }), vm = (e, t) => zs(`/products/${e}`, { data: t }), ym = (e) => Vs(`/products/${e}`), bm = Sn("product", () => {
	let e = D([]), t = D(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await gm();
		} finally {
			t.value = !1;
		}
	}
	async function r(t) {
		let n = await _m(t);
		return e.value.push(n), e.value.sort((e, t) => e.name.localeCompare(t.name)), n;
	}
	async function i(t, n) {
		let r = await vm(t, n), i = e.value.findIndex((e) => e.id === t);
		return i >= 0 && (e.value[i] = r), e.value.sort((e, t) => e.name.localeCompare(t.name)), r;
	}
	async function a(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await ym(t);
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
}), xm = () => Ls("/text-snippets"), Sm = (e) => Rs("/text-snippets", { data: e }), Cm = (e, t) => zs(`/text-snippets/${e}`, { data: t }), wm = (e) => Vs(`/text-snippets/${e}`);
// src/stores/textSnippetStore.ts
function Tm(e) {
	e.sort((e, t) => e.docType.localeCompare(t.docType) || e.slot.localeCompare(t.slot) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
}
var Em = Sn("textSnippet", () => {
	let e = D([]), t = D(!1), n = D(!1);
	async function r() {
		t.value = !0;
		try {
			e.value = await xm(), n.value = !0;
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
		let n = await Sm(t);
		return e.value.push(n), a(n), Tm(e.value), n;
	}
	async function s(t, n) {
		let r = await Cm(t, n), i = e.value.findIndex((e) => e.id === t);
		return i >= 0 && (e.value[i] = r), a(r), Tm(e.value), r;
	}
	async function c(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await wm(t);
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
}), Dm = () => Ls("/me/contact"), Om = (e) => Bs("/me/contact", { data: e }), km = { class: "rw-view rw-view--narrow" }, Am = { class: "rw-editor-head" }, jm = {
	key: 0,
	class: "rw-status-group"
}, Mm = { class: "rw-status-tag" }, Nm = {
	key: 0,
	class: "rw-pill"
}, Pm = {
	key: 1,
	class: "rw-pill"
}, Fm = ["title"], Im = { class: "rw-section" }, Lm = { class: "rw-form-row" }, Rm = { class: "rw-field invoice-no" }, zm = ["value"], Bm = { class: "rw-field" }, Vm = ["readonly"], Hm = { class: "rw-field" }, Um = ["readonly"], Wm = { class: "rw-hint" }, Gm = ["open"], Km = { class: "rw-form-row" }, qm = { class: "rw-field" }, Jm = ["readonly"], Ym = { class: "rw-field" }, Xm = ["readonly"], Zm = {
	key: 0,
	class: "rw-field"
}, Qm = ["readonly", "placeholder"], $m = {
	key: 1,
	class: "rw-field",
	"aria-hidden": "true"
}, eh = { class: "rw-form-row" }, th = { class: "rw-field" }, nh = ["readonly"], rh = { class: "rw-field" }, ih = ["readonly"], ah = { class: "rw-section" }, oh = {
	key: 0,
	class: "rw-form-row"
}, sh = { class: "rw-field" }, ch = { class: "rw-hint" }, lh = { class: "rw-form-row" }, uh = { class: "rw-field" }, dh = ["value"], fh = { class: "rw-field" }, ph = ["readonly"], mh = { class: "rw-form-row" }, hh = { class: "rw-field" }, gh = ["readonly"], _h = { class: "rw-hint" }, vh = { class: "rw-form-row" }, yh = { class: "rw-field" }, bh = ["readonly"], xh = { class: "rw-field rw-field--narrow" }, Sh = ["readonly"], Ch = { class: "rw-field" }, wh = ["readonly"], Th = { class: "rw-field rw-field--country" }, Eh = { class: "rw-form-row" }, Dh = { class: "rw-field" }, Oh = ["readonly"], kh = { class: "rw-field" }, Ah = ["readonly"], jh = { class: "rw-field" }, Mh = ["readonly"], Nh = { class: "rw-form-row" }, Ph = { class: "rw-field" }, Fh = ["readonly"], Ih = { class: "rw-field" }, Lh = ["readonly"], Rh = { class: "rw-section" }, zh = { class: "rw-form-row" }, Bh = { class: "rw-field" }, Vh = ["readonly"], Hh = { class: "rw-field" }, Uh = ["readonly"], Wh = { class: "rw-field" }, Gh = ["readonly"], Kh = { class: "rw-hint" }, qh = { class: "rw-section" }, Jh = { class: "rw-section-head" }, Yh = { class: "rw-field" }, Xh = ["readonly", "placeholder"], Zh = { class: "rw-section" }, Qh = { class: "rw-section" }, $h = { class: "rw-form-row" }, eg = { class: "rw-field" }, tg = ["disabled"], ng = { value: "" }, rg = { value: "reverse_charge" }, ig = { value: "intra_community" }, ag = { value: "export" }, og = { value: "exempt_domestic" }, sg = {
	key: 0,
	class: "rw-form-row"
}, cg = { class: "rw-field" }, lg = ["disabled"], ug = { class: "rw-form-row" }, dg = { class: "rw-field" }, fg = ["readonly", "placeholder"], pg = { class: "rw-totals" }, mg = { class: "rw-kpi-card" }, hg = { class: "rw-kpi-row" }, gg = {
	key: 0,
	class: "rw-kpi-row"
}, _g = {
	key: 1,
	class: "rw-kpi-row rw-kpi-row--muted"
}, vg = { class: "rw-kpi-row rw-kpi-row--grand" }, yg = {
	key: 4,
	class: "rw-section"
}, bg = { class: "rw-form-row" }, xg = { class: "rw-field payterm-days" }, Sg = ["readonly"], Cg = { class: "rw-field" }, wg = ["value"], Tg = { class: "rw-field" }, Eg = ["readonly", "placeholder"], Dg = {
	key: 5,
	class: "rw-section"
}, Og = { class: "rw-form-row" }, kg = { class: "rw-field payterm-days" }, Ag = ["readonly"], jg = { class: "rw-field rw-checkbox-field" }, Mg = { class: "rw-checkbox-row" }, Ng = ["disabled"], Pg = { class: "rw-hint" }, Fg = { class: "rw-section" }, Ig = { class: "rw-section-head" }, Lg = { class: "rw-field" }, Rg = ["readonly", "placeholder"], zg = {
	key: 6,
	class: "rw-section"
}, Bg = [
	"onUpdate:modelValue",
	"readonly",
	"aria-label"
], Vg = { class: "rw-hint" }, Hg = {
	key: 7,
	class: "rw-section"
}, Ug = { class: "rw-action-bar" }, Wg = ["src", "title"], Gg = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "InvoiceEditorView",
	props: { id: {} },
	setup(e) {
		let t = e, r = Gr(), i = Wr(), a = fu(), o = hm(), s = bm(), c = xu(), l = Em(), u = L(() => typeof r.name == "string" && r.name.startsWith("quote")), d = L(() => u.value ? o : a), p = L(() => u.value ? "quote" : "invoice"), m = L(() => l.forSlot(p.value, "opening")), h = L(() => l.forSlot(p.value, "closing"));
		function g(e) {
			M.greeting = e.content ?? "";
		}
		function v(e) {
			M.extraText = e.content ?? "";
		}
		let ee = L(() => u.value ? "quotes" : "invoices"), y = L(() => u.value ? "quote-detail" : "invoice-detail"), b = D(null), x = D(0);
		j(b, () => {
			x.value++;
		});
		let re = D([Wf()]), ie = D([]), w = D(""), E = D(""), O = D(!1), ae = D(!1), oe = D(!1), se = D(!1), ce = D(!1), le = D(""), A = D(null), ue = D(!1), de = null, fe = () => ({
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
		}), M = te(fe()), pe = [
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
			if (b.value?.dueDate) return t(b.value.dueDate).toLocaleDateString();
			let n = b.value?.issueDate ? t(b.value.issueDate) : /* @__PURE__ */ new Date();
			return n.setDate(n.getDate() + e), n.toLocaleDateString();
		}), P = L(() => b.value !== null && b.value.status !== "draft"), ge = {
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
		}, _e = (e) => ge[e] ?? Xc, ve = (e) => F[e] ?? bl, be = L(() => b.value ? u.value && b.value.quoteStatus ? C("rechnungswerk", Au[b.value.quoteStatus] ?? b.value.status) : C("rechnungswerk", Ou[b.value.status]) : ""), xe = L(() => b.value ? C("rechnungswerk", ku[b.value.invoiceType]) : ""), Se = L(() => {
			let e = {
				pending: C("rechnungswerk", "DATEV: gesendet"),
				confirmed: C("rechnungswerk", "DATEV: bestätigt"),
				failed: C("rechnungswerk", "DATEV: abgelehnt"),
				unknown: C("rechnungswerk", "DATEV: Antwort prüfen"),
				send_failed: C("rechnungswerk", "DATEV: nicht gesendet"),
				sending: C("rechnungswerk", "DATEV: Versand unklar")
			}, t = b.value?.datevStatus;
			return t ? e[t] ?? "" : "";
		}), we = D(Date.now()), Te = window.setInterval(() => {
			we.value = Date.now();
		}, 3e4), Ee = L(() => b.value ? Bp({
			status: b.value.status,
			invoiceType: b.value.invoiceType,
			datevStatus: b.value.datevStatus,
			datevStatusAt: b.value.datevStatusAt,
			hasUploadMail: !!(c.settings?.datevUploadMail ?? "").trim()
		}, we.value) : !1), De = L(() => b.value ? b.value.relatedNumber ? C("rechnungswerk", "{type} zu Rechnung {number}", {
			type: xe.value,
			number: b.value.relatedNumber
		}) : xe.value : ""), Oe = L(() => {
			let e = c.settings;
			return !u.value && !!e && !e.vatId?.trim() && !e.registerNumber?.trim();
		}), ke = L(() => {
			if (u.value) return C("rechnungswerk", "Das Angebot erhält seine endgültige Nummer und ist danach unveränderbar.");
			let e = C("rechnungswerk", "Die Rechnung erhält ihre endgültige Nummer und kann danach nur noch storniert werden."), t = c.settings;
			return t?.datevAutoSend && t.datevUploadMail ? e + " " + C("rechnungswerk", "Sie wird automatisch an DATEV übergeben.") : e;
		}), Ae = L(() => {
			let e = (b.value?.greeting ?? l.defaultContent(p.value, "opening")).trim(), t = (b.value?.extraText ?? l.defaultContent(p.value, "closing")).trim(), n = jp(u.value);
			return [e === "" ? n : e, t].filter((e) => e !== "").join("\n\n");
		}), je = L(() => b.value ? b.value.number ?? C("rechnungswerk", "Entwurf") : u.value ? C("rechnungswerk", "Neues Angebot") : C("rechnungswerk", "Neue Rechnung")), Me = L(() => {
			if (M.roundingAdjustmentCents === "") return 0;
			let e = Number(M.roundingAdjustmentCents), t = Math.round(e * 100);
			return Number.isSafeInteger(t) ? t : 0;
		}), Ne = L(() => Math.abs(Me.value) > 99), Pe = L(() => Jf(re.value.map((e) => ({
			taxRateBp: e.taxRateBp,
			lineTotalCents: qf(e.quantity, zu(e.priceInput))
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
				bt(e, C("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}), j(() => [r.name, t.id], async ([, e]) => {
			let t = ++Le;
			try {
				if (!e) Re(), await ze(t);
				else {
					let n = b.value !== null && b.value.invoiceType === "quote" !== u.value;
					(b.value?.id !== Number(e) || n) && (Re(), await Be(Number(e), t));
				}
			} catch (e) {
				bt(e, C("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function Re() {
			b.value = null, re.value = [Wf()], ie.value = [], w.value = "", E.value = "", se.value = !1, ce.value = !1, le.value = "", A.value = null, ue.value = !1, Object.assign(M, fe()), de = null;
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
				n = await Dm();
			} catch {}
			e === Le && (M.sellerContactPerson = n.person || (t?.contactPerson ?? ""), M.sellerContactPhone = n.phone || (t?.contactPhone ?? ""), M.sellerContactEmail = n.email || (t?.contactEmail ?? ""), Ke());
		}
		async function Be(e, t = Le) {
			let n = await d.value.get(e);
			t === Le && (b.value = n, M.customerId = n.customerId ?? null, M.recipientName = n.recipientName ?? "", M.recipientEmail = n.recipientEmail ?? "", M.recipientAddressAddition = n.recipientAddressAddition ?? "", M.recipientAddress = n.recipientAddress ?? "", M.recipientPostalCode = n.recipientPostalCode ?? "", M.recipientCity = n.recipientCity ?? "", M.recipientCountry = n.recipientCountry ?? "DE", M.recipientVatId = n.recipientVatId ?? "", M.supplierNumber = n.supplierNumber ?? "", M.recipientCustomerNumber = n.recipientCustomerNumber ?? "", M.recipientContactId = n.recipientContactId ?? "", M.recipientContactPerson = n.recipientContactPerson ?? "", M.recipientPhone = n.recipientPhone ?? "", M.sellerContactPerson = n.sellerContactPerson ?? "", M.sellerContactPhone = n.sellerContactPhone ?? "", M.sellerContactEmail = n.sellerContactEmail ?? "", M.performancePeriodStart = n.performancePeriodStart ?? n.performanceDate ?? "", M.performancePeriodEnd = n.performancePeriodEnd ?? "", M.referenceNumber = n.referenceNumber ?? "", M.orderNumber = n.orderNumber ?? "", M.buyerReference = n.buyerReference ?? "", M.contractNumber = n.contractNumber ?? "", M.projectReference = n.projectReference ?? "", ue.value = [
				M.referenceNumber,
				M.orderNumber,
				u.value ? "" : M.buyerReference,
				M.contractNumber,
				M.projectReference
			].some((e) => e.trim() !== ""), ie.value = [...n.notes ?? []], M.specialTaxCase = n.specialTaxCase ?? "", M.taxExemptionReason = n.taxExemptionReason ?? "", M.greeting = n.greeting ?? "", M.extraText = n.extraText ?? "", M.paymentTermDays = n.paymentTermDays ?? "", M.roundingAdjustmentCents = n.roundingAdjustmentCents ? (n.roundingAdjustmentCents / 100).toFixed(2) : "", M.discountTerms = n.discountTerms ?? "", M.validUntil = n.validUntil ?? "", M.offerFreeform = n.offerFreeform ?? !1, re.value = n.items.length > 0 ? n.items.map(Kf) : [Wf()], Ke());
		}
		function Ve() {
			ie.value.push("");
		}
		function He(e) {
			ie.value.splice(e, 1);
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
			w.value = "", O.value = !0;
			try {
				let e = Ge(), t = !b.value, n = b.value ? await d.value.update(b.value.id, e) : await d.value.create(e);
				return b.value = n, Ke(JSON.stringify(e)), t && i.replace({
					name: y.value,
					params: { id: String(n.id) }
				}), n;
			} catch (e) {
				return bt(e, C("rechnungswerk", "Speichern fehlgeschlagen")), null;
			} finally {
				O.value = !1;
			}
		}
		async function $e() {
			let e = await U();
			e && (le.value = u.value ? fm(e.id) : cu(e.id), ce.value = !0);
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
		let at = L(() => u.value && b.value?.status === "committed" && !["converted", "superseded"].includes(b.value?.quoteStatus ?? "")), ot = L(() => u.value && b.value?.status === "committed" && [
			"open",
			"expired",
			"accepted"
		].includes(b.value?.quoteStatus ?? "")), st = L(() => u.value && b.value?.status === "committed" && ["open", "expired"].includes(b.value?.quoteStatus ?? ""));
		function ct() {
			b.value && (u.value ? pm(b.value.id) : lu(b.value.id));
		}
		async function ut() {
			A.value = null;
			let e = await U();
			if (e) {
				O.value = !0;
				try {
					let t = await d.value.commit(e.id);
					if (b.value = t, E.value = "", u.value) E.value = C("rechnungswerk", "Angebot festgeschrieben.");
					else {
						let e = t.datevMailSent;
						e === !0 ? E.value = C("rechnungswerk", "Festgeschrieben. E-Rechnung wurde automatisch an DATEV gesendet.") : e === null && (w.value = C("rechnungswerk", "Rechnung festgeschrieben, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich die Rechnung nachsenden."));
					}
				} catch (e) {
					bt(e, C("rechnungswerk", "Festschreiben fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function dt() {
			if (b.value) {
				O.value = !0, w.value = "";
				try {
					b.value = await o.accept(b.value.id), E.value = C("rechnungswerk", "Angebot als angenommen markiert.");
				} catch (e) {
					bt(e, C("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function ft() {
			if (b.value) {
				O.value = !0, w.value = "";
				try {
					b.value = await o.reject(b.value.id), E.value = C("rechnungswerk", "Angebot als abgelehnt markiert.");
				} catch (e) {
					bt(e, C("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function pt() {
			if (A.value = null, b.value) {
				O.value = !0, w.value = "";
				try {
					let e = await o.convert(b.value.id);
					i.push({
						name: "invoice-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					bt(e, C("rechnungswerk", "Übernahme fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function mt() {
			if (A.value = null, b.value) {
				O.value = !0, w.value = "";
				try {
					let e = await o.revise(b.value.id);
					i.push({
						name: "quote-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					bt(e, C("rechnungswerk", "Revidieren fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function ht(e) {
			if (b.value) {
				ae.value = !0, w.value = "";
				try {
					u.value ? (await mm(b.value.id, e), x.value++, se.value = !1, E.value = C("rechnungswerk", "Angebot an {to} gesendet.", { to: e.to })) : (await uu(b.value.id, e), x.value++, se.value = !1, E.value = C("rechnungswerk", "Rechnung an {to} gesendet.", { to: e.to }));
				} catch (e) {
					bt(e, C("rechnungswerk", "Versand fehlgeschlagen"));
				} finally {
					ae.value = !1;
				}
			}
		}
		async function gt() {
			if (A.value = null, !b.value) yt();
			else {
				O.value = !0;
				try {
					await d.value.remove(b.value.id), de = null, yt();
				} catch (e) {
					bt(e, C("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function _t() {
			if (A.value = null, b.value) {
				O.value = !0;
				try {
					let e = await a.cancel(b.value.id), t = e.datevMailSent;
					await Be(e.id), E.value = "", t === !0 ? E.value = C("rechnungswerk", "Storniert. Der Stornobeleg wurde automatisch an DATEV gesendet.") : t === null && (w.value = C("rechnungswerk", "Storno erstellt, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich der Stornobeleg nachsenden."));
				} catch (e) {
					bt(e, C("rechnungswerk", "Stornieren fehlgeschlagen"));
				} finally {
					O.value = !1;
				}
			}
		}
		async function vt() {
			if (b.value) {
				oe.value = !0, w.value = "", E.value = "";
				try {
					let e = await du(b.value.id);
					await Be(b.value.id), e.sent ? E.value = C("rechnungswerk", "Rechnung wurde an DATEV gesendet.") : w.value = C("rechnungswerk", "Der DATEV-Versand ist fehlgeschlagen.");
				} catch (e) {
					bt(e, C("rechnungswerk", "DATEV-Versand fehlgeschlagen"));
				} finally {
					oe.value = !1;
				}
			}
		}
		function yt() {
			i.push({ name: ee.value });
		}
		function bt(e, t) {
			w.value = e.message ?? t, console.error("[rechnungswerk] editor:", e);
		}
		return (e, t) => {
			let r = It("tooltip");
			return Z(), V("div", km, [
				R("div", Am, [J(H(lt), null, {
					default: S(() => [J(H(Qe), {
						name: u.value ? H(C)("rechnungswerk", "Angebote") : H(C)("rechnungswerk", "Rechnungen"),
						to: { name: ee.value }
					}, null, 8, ["name", "to"]), J(H(Qe), { name: je.value }, null, 8, ["name"])]),
					_: 1
				}), b.value ? (Z(), V("span", jm, [
					R("span", Mm, [(Z(), N(ye(_e(b.value.status)), {
						size: 18,
						class: Y(["rw-sicon", `rw-sicon--${b.value.status}`])
					}, null, 8, ["class"])), K(" " + G(be.value), 1)]),
					!u.value && b.value.invoiceType !== "invoice" ? k((Z(), V("span", Nm, [K(G(xe.value), 1)])), [[r, De.value]]) : n("", !0),
					u.value && b.value.relatedQuoteNumber ? (Z(), V("span", Pm, G(H(C)("rechnungswerk", "Revision von {number}", { number: b.value.relatedQuoteNumber })), 1)) : n("", !0),
					b.value.datevStatus && Se.value ? (Z(), V("span", {
						key: 2,
						class: "rw-status-tag",
						title: H(C)("rechnungswerk", "DATEV-Übergabe")
					}, [(Z(), N(ye(ve(b.value.datevStatus)), {
						size: 18,
						class: Y(["rw-sicon", `rw-sicon--datev-${b.value.datevStatus}`])
					}, null, 8, ["class"])), K(" " + G(Se.value), 1)], 8, Fm)) : n("", !0)
				])) : n("", !0)]),
				w.value ? (Z(), N(H($), {
					key: 0,
					type: "error",
					text: w.value
				}, null, 8, ["text"])) : n("", !0),
				E.value ? (Z(), N(H($), {
					key: 1,
					type: "success",
					text: E.value
				}, null, 8, ["text"])) : n("", !0),
				P.value ? (Z(), N(H($), {
					key: 2,
					type: "info",
					text: u.value ? H(C)("rechnungswerk", "Dieses Angebot ist festgeschrieben und kann nicht mehr geändert werden.") : H(C)("rechnungswerk", "Diese Rechnung ist festgeschrieben und kann nicht mehr geändert werden.")
				}, null, 8, ["text"])) : n("", !0),
				!u.value && b.value?.documentBackfilled ? (Z(), N(H($), {
					key: 3,
					type: "info",
					text: H(C)("rechnungswerk", "Dieser Beleg wurde nicht beim Festschreiben abgelegt, sondern später aus dem Datensatz erzeugt. Beträge, Positionen und Steuerausweis stimmen; Firmendaten und Layout entsprechen dem heutigen Stand, nicht dem von damals.")
				}, null, 8, ["text"])) : n("", !0),
				R("section", Im, [
					R("h3", null, G(u.value ? H(C)("rechnungswerk", "Angebotsdaten") : H(C)("rechnungswerk", "Rechnungsdaten")), 1),
					R("div", Lm, [
						R("label", Rm, [R("span", null, G(u.value ? H(C)("rechnungswerk", "Angebotsnummer") : H(C)("rechnungswerk", "Rechnungsnummer")), 1), R("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: b.value?.number ?? H(C)("rechnungswerk", "(wird vergeben)")
						}, null, 8, zm)]),
						R("label", Bm, [R("span", null, G(u.value ? H(C)("rechnungswerk", "Geplanter Leistungszeitraum (optional)") : H(C)("rechnungswerk", "Leistungsdatum /-zeitraum")), 1), k(R("input", {
							"onUpdate:modelValue": t[0] ||= (e) => M.performancePeriodStart = e,
							class: "rw-input",
							type: "date",
							readonly: P.value
						}, null, 8, Vm), [[I, M.performancePeriodStart]])]),
						R("label", Hm, [R("span", null, G(H(C)("rechnungswerk", "bis (optional)")), 1), k(R("input", {
							"onUpdate:modelValue": t[1] ||= (e) => M.performancePeriodEnd = e,
							class: "rw-input",
							type: "date",
							readonly: P.value
						}, null, 8, Um), [[I, M.performancePeriodEnd]])])
					]),
					R("p", Wm, G(u.value ? H(C)("rechnungswerk", "Optional: geplanter Termin oder Zeitraum der Leistung. Nur das erste Feld → Datum, beide Felder → Zeitraum. Für ein Angebot nicht verpflichtend.") : H(C)("rechnungswerk", "Pflichtangabe nach § 14 UStG: Nur das erste Feld ausfüllen → Leistungsdatum. Beide Felder → Leistungszeitraum.")), 1),
					R("details", {
						class: "more",
						open: ue.value,
						onToggle: t[7] ||= (e) => ue.value = e.target.open
					}, [
						R("summary", null, G(u.value ? H(C)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt)") : H(C)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt, Leitweg-ID)")), 1),
						R("div", Km, [
							R("label", qm, [R("span", null, G(H(C)("rechnungswerk", "Referenznummer")), 1), k(R("input", {
								"onUpdate:modelValue": t[2] ||= (e) => M.referenceNumber = e,
								class: "rw-input",
								type: "text",
								readonly: P.value
							}, null, 8, Jm), [[I, M.referenceNumber]])]),
							R("label", Ym, [R("span", null, G(H(C)("rechnungswerk", "Bestellnummer")), 1), k(R("input", {
								"onUpdate:modelValue": t[3] ||= (e) => M.orderNumber = e,
								class: "rw-input",
								type: "text",
								readonly: P.value
							}, null, 8, Xm), [[I, M.orderNumber]])]),
							u.value ? (Z(), V("span", $m)) : (Z(), V("label", Zm, [R("span", null, G(H(C)("rechnungswerk", "Käuferreferenz / Leitweg-ID (BT-10)")), 1), k(R("input", {
								"onUpdate:modelValue": t[4] ||= (e) => M.buyerReference = e,
								class: "rw-input",
								type: "text",
								readonly: P.value,
								placeholder: H(C)("rechnungswerk", "nur für öffentliche Auftraggeber")
							}, null, 8, Qm), [[I, M.buyerReference]])]))
						]),
						R("div", eh, [
							R("label", th, [R("span", null, G(H(C)("rechnungswerk", "Vertragsnummer (BT-12)")), 1), k(R("input", {
								"onUpdate:modelValue": t[5] ||= (e) => M.contractNumber = e,
								class: "rw-input",
								type: "text",
								readonly: P.value
							}, null, 8, nh), [[I, M.contractNumber]])]),
							R("label", rh, [R("span", null, G(H(C)("rechnungswerk", "Objekt-/Projektkennung (BT-18)")), 1), k(R("input", {
								"onUpdate:modelValue": t[6] ||= (e) => M.projectReference = e,
								class: "rw-input",
								type: "text",
								readonly: P.value
							}, null, 8, ih), [[I, M.projectReference]])]),
							t[43] ||= R("span", {
								class: "rw-field",
								"aria-hidden": "true"
							}, null, -1)
						])
					], 40, Gm)
				]),
				R("section", ah, [
					R("h3", null, G(H(C)("rechnungswerk", "Empfänger")), 1),
					P.value ? n("", !0) : (Z(), V("div", oh, [R("label", sh, [
						R("span", null, G(H(C)("rechnungswerk", "Kunde übernehmen")), 1),
						J(Ff, { onSelect: Ue }),
						R("span", ch, G(H(C)("rechnungswerk", "Kunde auswählen, um die Empfängerdaten automatisch zu übernehmen.")), 1)
					])])),
					R("div", lh, [R("label", uh, [R("span", null, G(H(C)("rechnungswerk", "Name")), 1), P.value ? (Z(), V("input", {
						key: 1,
						class: "rw-input",
						type: "text",
						readonly: "",
						value: M.recipientName
					}, null, 8, dh)) : (Z(), N(vf, {
						key: 0,
						modelValue: M.recipientName,
						"onUpdate:modelValue": t[8] ||= (e) => M.recipientName = e,
						onSelect: We
					}, null, 8, ["modelValue"]))]), R("label", fh, [R("span", null, G(H(C)("rechnungswerk", "E-Mail")), 1), k(R("input", {
						"onUpdate:modelValue": t[9] ||= (e) => M.recipientEmail = e,
						class: "rw-input",
						type: "email",
						readonly: P.value
					}, null, 8, ph), [[I, M.recipientEmail]])])]),
					R("div", mh, [R("label", hh, [
						R("span", null, G(H(C)("rechnungswerk", "Adresszusatz")), 1),
						k(R("input", {
							"onUpdate:modelValue": t[10] ||= (e) => M.recipientAddressAddition = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, gh), [[I, M.recipientAddressAddition]]),
						R("span", _h, G(H(C)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					])]),
					R("div", vh, [
						R("label", yh, [R("span", null, G(H(C)("rechnungswerk", "Straße")), 1), k(R("input", {
							"onUpdate:modelValue": t[11] ||= (e) => M.recipientAddress = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, bh), [[I, M.recipientAddress]])]),
						R("label", xh, [R("span", null, G(H(C)("rechnungswerk", "PLZ")), 1), k(R("input", {
							"onUpdate:modelValue": t[12] ||= (e) => M.recipientPostalCode = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, Sh), [[I, M.recipientPostalCode]])]),
						R("label", Ch, [R("span", null, G(H(C)("rechnungswerk", "Ort")), 1), k(R("input", {
							"onUpdate:modelValue": t[13] ||= (e) => M.recipientCity = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, wh), [[I, M.recipientCity]])]),
						R("label", Th, [R("span", null, G(H(C)("rechnungswerk", "Land")), 1), J(wf, {
							modelValue: M.recipientCountry,
							"onUpdate:modelValue": t[14] ||= (e) => M.recipientCountry = e,
							disabled: P.value
						}, null, 8, ["modelValue", "disabled"])])
					]),
					R("div", Eh, [
						R("label", Dh, [R("span", null, G(H(C)("rechnungswerk", "USt-IdNr. (optional)")), 1), k(R("input", {
							"onUpdate:modelValue": t[15] ||= (e) => M.recipientVatId = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, Oh), [[I, M.recipientVatId]])]),
						R("label", kh, [R("span", null, G(H(C)("rechnungswerk", "Ansprechpartner (optional)")), 1), k(R("input", {
							"onUpdate:modelValue": t[16] ||= (e) => M.recipientContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, Ah), [[I, M.recipientContactPerson]])]),
						R("label", jh, [R("span", null, G(H(C)("rechnungswerk", "Telefon (optional)")), 1), k(R("input", {
							"onUpdate:modelValue": t[17] ||= (e) => M.recipientPhone = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, Mh), [[I, M.recipientPhone]])])
					]),
					R("div", Nh, [R("label", Ph, [R("span", null, G(H(C)("rechnungswerk", "Kundennummer (optional)")), 1), k(R("input", {
						"onUpdate:modelValue": t[18] ||= (e) => M.recipientCustomerNumber = e,
						class: "rw-input",
						type: "text",
						readonly: P.value
					}, null, 8, Fh), [[I, M.recipientCustomerNumber]])]), R("label", Ih, [R("span", null, G(H(C)("rechnungswerk", "Lieferantennummer (optional)")), 1), k(R("input", {
						"onUpdate:modelValue": t[19] ||= (e) => M.supplierNumber = e,
						class: "rw-input",
						type: "text",
						readonly: P.value
					}, null, 8, Lh), [[I, M.supplierNumber]])])])
				]),
				R("section", Rh, [
					R("h3", null, G(u.value ? H(C)("rechnungswerk", "Ansprechpartner (für dieses Angebot)") : H(C)("rechnungswerk", "Ansprechpartner (für diese Rechnung)")), 1),
					R("div", zh, [
						R("label", Bh, [R("span", null, G(H(C)("rechnungswerk", "Name")), 1), k(R("input", {
							"onUpdate:modelValue": t[20] ||= (e) => M.sellerContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, Vh), [[I, M.sellerContactPerson]])]),
						R("label", Hh, [R("span", null, G(H(C)("rechnungswerk", "Telefon")), 1), k(R("input", {
							"onUpdate:modelValue": t[21] ||= (e) => M.sellerContactPhone = e,
							class: "rw-input",
							type: "text",
							readonly: P.value
						}, null, 8, Uh), [[I, M.sellerContactPhone]])]),
						R("label", Wh, [R("span", null, G(H(C)("rechnungswerk", "E-Mail")), 1), k(R("input", {
							"onUpdate:modelValue": t[22] ||= (e) => M.sellerContactEmail = e,
							class: "rw-input",
							type: "email",
							readonly: P.value
						}, null, 8, Gh), [[I, M.sellerContactEmail]])])
					]),
					R("p", Kh, G(u.value ? H(C)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für dieses Angebot änderbar; leer lassen → Firmenkontakt.") : H(C)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für diese Rechnung änderbar; leer lassen → Firmenkontakt.")), 1)
				]),
				R("section", qh, [R("div", Jh, [R("h3", null, G(H(C)("rechnungswerk", "Anrede & Einleitung")), 1), !P.value && m.value.length > 0 ? (Z(), N(H(f), {
					key: 0,
					menuName: H(C)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: S(() => [J(go, { size: 18 })]),
					default: S(() => [(Z(!0), V(T, null, X(m.value, (e) => (Z(), N(H(_), {
						key: e.id,
						onClick: (t) => g(e)
					}, {
						default: S(() => [K(G(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : n("", !0)]), R("label", Yh, [R("span", null, G(H(C)("rechnungswerk", "Anrede & Einleitung")), 1), k(R("textarea", {
					"onUpdate:modelValue": t[23] ||= (e) => M.greeting = e,
					class: "rw-input",
					rows: "3",
					readonly: P.value,
					placeholder: H(C)("rechnungswerk", "Anrede und Einleitung – Vorgabe aus den Textbausteinen")
				}, null, 8, Xh), [[I, M.greeting]])])]),
				R("section", Zh, [R("h3", null, G(H(C)("rechnungswerk", "Positionen")), 1), J(wp, {
					items: re.value,
					"onUpdate:items": t[24] ||= (e) => re.value = e,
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
				R("section", Qh, [
					R("h3", null, G(H(C)("rechnungswerk", "Steuer & Summen")), 1),
					R("div", $h, [R("label", eg, [R("span", null, G(H(C)("rechnungswerk", "Steuerfall")), 1), k(R("select", {
						"onUpdate:modelValue": t[25] ||= (e) => M.specialTaxCase = e,
						class: "rw-input",
						disabled: P.value
					}, [
						R("option", ng, G(H(C)("rechnungswerk", "Regelbesteuerung")), 1),
						R("option", rg, G(H(C)("rechnungswerk", "Reverse Charge (§ 13b – Steuerschuldnerschaft des Leistungsempfängers)")), 1),
						R("option", ig, G(H(C)("rechnungswerk", "Innergemeinschaftliche Lieferung (steuerfrei)")), 1),
						R("option", ag, G(H(C)("rechnungswerk", "Ausfuhrlieferung Drittland (steuerfrei)")), 1),
						R("option", og, G(H(C)("rechnungswerk", "Steuerfrei im Inland (z. B. § 4 UStG)")), 1)
					], 8, tg), [[Ce, M.specialTaxCase]])]), t[44] ||= R("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)]),
					M.specialTaxCase === "exempt_domestic" ? (Z(), V("div", sg, [R("label", cg, [R("span", null, G(H(C)("rechnungswerk", "Befreiungsgrund")), 1), k(R("input", {
						"onUpdate:modelValue": t[26] ||= (e) => M.taxExemptionReason = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						disabled: P.value
					}, null, 8, lg), [[I, M.taxExemptionReason]])]), t[45] ||= R("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)])) : n("", !0),
					M.specialTaxCase === "" ? n("", !0) : (Z(), N(H($), {
						key: 1,
						type: "info",
						text: H(C)("rechnungswerk", "Für diesen Steuerfall wird keine Umsatzsteuer berechnet (0 %). Ein entsprechender Hinweis erscheint auf der Rechnung.")
					}, null, 8, ["text"])),
					R("div", ug, [R("label", dg, [R("span", null, G(H(C)("rechnungswerk", "Rundungsausgleich")), 1), k(R("input", {
						"onUpdate:modelValue": t[27] ||= (e) => M.roundingAdjustmentCents = e,
						class: "rw-input",
						type: "number",
						step: "0.01",
						readonly: P.value,
						placeholder: H(C)("rechnungswerk", "z. B. 0,01 für einen festen Endbetrag")
					}, null, 8, fg), [[I, M.roundingAdjustmentCents]])]), t[46] ||= R("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)]),
					Ne.value ? (Z(), N(H($), {
						key: 2,
						type: "error",
						text: H(C)("rechnungswerk", "Der Rundungsausgleich muss zwischen -0,99 € und 0,99 € liegen.")
					}, null, 8, ["text"])) : n("", !0),
					R("div", pg, [R("div", mg, [
						R("div", hg, [R("span", null, G(H(C)("rechnungswerk", "Zwischensumme (netto)")), 1), R("strong", null, G(H(Vu)(Pe.value.subtotalCents)), 1)]),
						(Z(!0), V(T, null, X(Pe.value.taxBreakdown, (e) => (Z(), V("div", {
							key: e.rateBp,
							class: "rw-kpi-row rw-kpi-row--muted"
						}, [R("span", null, G(H(C)("rechnungswerk", "USt {rate}", { rate: H(Hu)(e.rateBp) })) + " (" + G(H(Vu)(e.netCents)) + ")", 1), R("span", null, G(H(Vu)(e.taxCents)), 1)]))), 128)),
						Pe.value.roundingAdjustmentCents === 0 ? n("", !0) : (Z(), V("div", gg, [R("span", null, G(H(C)("rechnungswerk", "Gesamtbetrag")), 1), R("strong", null, G(H(Vu)(Pe.value.subtotalCents + Fe.value)), 1)])),
						Pe.value.roundingAdjustmentCents === 0 ? n("", !0) : (Z(), V("div", _g, [R("span", null, G(H(C)("rechnungswerk", "Rundungsausgleich")), 1), R("span", null, G(H(Vu)(Pe.value.roundingAdjustmentCents)), 1)])),
						R("div", vg, [R("span", null, G(Pe.value.roundingAdjustmentCents === 0 ? H(C)("rechnungswerk", "Gesamt (brutto)") : H(C)("rechnungswerk", "Zahlbetrag")), 1), R("strong", null, G(H(Vu)(Pe.value.totalCents)), 1)])
					])])
				]),
				u.value ? (Z(), V("section", Dg, [
					R("h3", null, G(H(C)("rechnungswerk", "Gültigkeit")), 1),
					R("div", Og, [R("label", kg, [R("span", null, G(H(C)("rechnungswerk", "Gültig bis")), 1), k(R("input", {
						"onUpdate:modelValue": t[30] ||= (e) => M.validUntil = e,
						class: "rw-input",
						type: "date",
						readonly: P.value
					}, null, 8, Ag), [[I, M.validUntil]])]), R("label", jg, [R("span", Mg, [k(R("input", {
						"onUpdate:modelValue": t[31] ||= (e) => M.offerFreeform = e,
						type: "checkbox",
						disabled: P.value
					}, null, 8, Ng), [[ne, M.offerFreeform]]), K(" " + G(H(C)("rechnungswerk", "Freibleibendes Angebot (unverbindlich)")), 1)])])]),
					R("p", Pg, G(H(C)("rechnungswerk", "„Gültig bis“ setzt eine klare Annahmefrist (§ 148 BGB). „Freibleibend“ (§ 145 BGB) kennzeichnet das Angebot als unverbindlich – ein entsprechender Hinweis erscheint auf dem PDF.")), 1)
				])) : (Z(), V("section", yg, [R("h3", null, G(H(C)("rechnungswerk", "Zahlungsbedingungen")), 1), R("div", bg, [
					R("label", xg, [R("span", null, G(H(C)("rechnungswerk", "Zahlungsziel (Tage)")), 1), k(R("input", {
						"onUpdate:modelValue": t[28] ||= (e) => M.paymentTermDays = e,
						class: "rw-input",
						type: "number",
						min: "0",
						step: "1",
						readonly: P.value
					}, null, 8, Sg), [[I, M.paymentTermDays]])]),
					R("label", Cg, [R("span", null, G(H(C)("rechnungswerk", "Fällig am")), 1), R("input", {
						class: "rw-input",
						type: "text",
						readonly: "",
						value: he.value || "—"
					}, null, 8, wg)]),
					R("label", Tg, [R("span", null, G(H(C)("rechnungswerk", "Skonto")), 1), k(R("input", {
						"onUpdate:modelValue": t[29] ||= (e) => M.discountTerms = e,
						class: "rw-input",
						type: "text",
						readonly: P.value,
						placeholder: H(C)("rechnungswerk", "z. B. 2 % bei Zahlung bis\xA0…")
					}, null, 8, Eg), [[I, M.discountTerms]])])
				])])),
				R("section", Fg, [R("div", Ig, [R("h3", null, G(H(C)("rechnungswerk", "Schlusstext")), 1), !P.value && h.value.length > 0 ? (Z(), N(H(f), {
					key: 0,
					menuName: H(C)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: S(() => [J(go, { size: 18 })]),
					default: S(() => [(Z(!0), V(T, null, X(h.value, (e) => (Z(), N(H(_), {
						key: e.id,
						onClick: (t) => v(e)
					}, {
						default: S(() => [K(G(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : n("", !0)]), R("label", Lg, [R("span", null, G(H(C)("rechnungswerk", "Schlusstext / Anmerkungen")), 1), k(R("textarea", {
					"onUpdate:modelValue": t[32] ||= (e) => M.extraText = e,
					class: "rw-input",
					rows: "3",
					readonly: P.value,
					placeholder: H(C)("rechnungswerk", "Schlusstext – Vorgabe aus den Textbausteinen")
				}, null, 8, Rg), [[I, M.extraText]])])]),
				!P.value || ie.value.length > 0 ? (Z(), V("section", zg, [
					R("h3", null, G(u.value ? H(C)("rechnungswerk", "Notizen / Hinweise auf dem Angebot") : H(C)("rechnungswerk", "Notizen / Hinweise auf der Rechnung")), 1),
					(Z(!0), V(T, null, X(ie.value, (e, t) => (Z(), V("div", {
						key: t,
						class: "rw-note-row"
					}, [k(R("input", {
						"onUpdate:modelValue": (e) => ie.value[t] = e,
						class: "rw-input",
						type: "text",
						readonly: P.value,
						"aria-label": H(C)("rechnungswerk", "Notiz {index}", { index: t + 1 })
					}, null, 8, Bg), [[I, ie.value[t]]]), P.value ? n("", !0) : (Z(), N(H(B), {
						key: 0,
						variant: "tertiary",
						"aria-label": H(C)("rechnungswerk", "Notiz entfernen"),
						onClick: (e) => He(t)
					}, {
						icon: S(() => [J(Nd, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"]))]))), 128)),
					P.value ? n("", !0) : (Z(), N(H(B), {
						key: 0,
						variant: "tertiary",
						onClick: Ve
					}, {
						icon: S(() => [J(Mc, { size: 20 })]),
						default: S(() => [K(" " + G(H(C)("rechnungswerk", "Notiz hinzufügen")), 1)]),
						_: 1
					})),
					R("p", Vg, G(u.value ? H(C)("rechnungswerk", "Erscheint als Freitext auf dem Angebot – kein strukturiertes Datenfeld.") : H(C)("rechnungswerk", "Erscheint als Freitext auf der Rechnung und in der E-Rechnung (Notiz, BT-22) – kein strukturiertes Datenfeld.")), 1)
				])) : n("", !0),
				b.value ? (Z(), V("section", Hg, [R("h3", null, G(H(C)("rechnungswerk", "Verlauf")), 1), J(em, {
					documentId: b.value.id,
					refreshKey: x.value
				}, null, 8, ["documentId", "refreshKey"])])) : n("", !0),
				R("div", Ug, [P.value ? b.value ? (Z(), V(T, { key: 1 }, [
					J(H(B), { onClick: ct }, {
						icon: S(() => [J(Rc, { size: 20 })]),
						default: S(() => [K(" " + G(H(C)("rechnungswerk", "PDF herunterladen")), 1)]),
						_: 1
					}),
					J(H(B), {
						variant: u.value ? "secondary" : "primary",
						disabled: ae.value,
						onClick: t[34] ||= (e) => se.value = !0
					}, {
						icon: S(() => [J(zd, { size: 20 })]),
						default: S(() => [K(" " + G(H(C)("rechnungswerk", "An Kunde senden")), 1)]),
						_: 1
					}, 8, ["variant", "disabled"]),
					Ee.value ? (Z(), N(H(B), {
						key: 0,
						disabled: oe.value,
						onClick: vt
					}, {
						icon: S(() => [J(Gd, { size: 20 })]),
						default: S(() => [K(" " + G(H(C)("rechnungswerk", "An DATEV senden")), 1)]),
						_: 1
					}, 8, ["disabled"])) : n("", !0),
					b.value.invoiceType === "invoice" && b.value.status === "committed" ? (Z(), N(H(B), {
						key: 1,
						variant: "error",
						disabled: O.value,
						onClick: nt
					}, {
						default: S(() => [K(G(H(C)("rechnungswerk", "Stornieren")), 1)]),
						_: 1
					}, 8, ["disabled"])) : n("", !0),
					u.value ? (Z(), V(T, { key: 2 }, [
						st.value ? (Z(), N(H(B), {
							key: 0,
							disabled: O.value,
							onClick: dt
						}, {
							icon: S(() => [J(Wl, { size: 20 })]),
							default: S(() => [K(" " + G(H(C)("rechnungswerk", "Annehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : n("", !0),
						st.value ? (Z(), N(H(B), {
							key: 1,
							disabled: O.value,
							onClick: ft
						}, {
							icon: S(() => [J(Xl, { size: 20 })]),
							default: S(() => [K(" " + G(H(C)("rechnungswerk", "Ablehnen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : n("", !0),
						at.value ? (Z(), N(H(B), {
							key: 2,
							disabled: O.value,
							onClick: it
						}, {
							icon: S(() => [J(uf, { size: 20 })]),
							default: S(() => [K(" " + G(H(C)("rechnungswerk", "Revidieren")), 1)]),
							_: 1
						}, 8, ["disabled"])) : n("", !0),
						ot.value ? (Z(), N(H(B), {
							key: 3,
							variant: "primary",
							disabled: O.value,
							onClick: rt
						}, {
							icon: S(() => [J(rf, { size: 20 })]),
							default: S(() => [K(" " + G(H(C)("rechnungswerk", "In Rechnung übernehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : n("", !0)
					], 64)) : n("", !0)
				], 64)) : n("", !0) : (Z(), V(T, { key: 0 }, [
					J(H(B), {
						disabled: O.value,
						onClick: t[33] ||= (e) => U()
					}, {
						default: S(() => [K(G(H(C)("rechnungswerk", "Speichern")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					J(H(B), {
						disabled: O.value,
						onClick: $e
					}, {
						icon: S(() => [J(Zd, { size: 20 })]),
						default: S(() => [K(" " + G(H(C)("rechnungswerk", "Vorschau")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					J(H(B), {
						variant: "primary",
						disabled: O.value,
						onClick: W
					}, {
						icon: S(() => [J(Qo, { size: 20 })]),
						default: S(() => [K(" " + G(H(C)("rechnungswerk", "Festschreiben")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					b.value ? (Z(), N(H(B), {
						key: 0,
						variant: "error",
						disabled: O.value,
						onClick: tt
					}, {
						default: S(() => [K(G(H(C)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : n("", !0)
				], 64))]),
				J(Dp, {
					open: A.value === "finalize",
					name: u.value ? H(C)("rechnungswerk", "Angebot festschreiben") : H(C)("rechnungswerk", "Rechnung festschreiben"),
					message: ke.value,
					confirmLabel: H(C)("rechnungswerk", "Festschreiben"),
					onClose: t[35] ||= (e) => A.value = null,
					onConfirm: ut
				}, {
					default: S(() => [Oe.value ? (Z(), N(H($), {
						key: 0,
						type: "warning",
						heading: H(C)("rechnungswerk", "Hinweis zur E-Rechnung"),
						text: H(C)("rechnungswerk", "Es ist weder eine USt-IdNr. noch eine Registernummer hinterlegt. Die Rechnung ist steuerlich in Ordnung, Prüfprogramme beim Empfänger melden aber einen Fehler und können sie zurückweisen.")
					}, null, 8, ["heading", "text"])) : n("", !0)]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				J(Dp, {
					open: A.value === "delete",
					name: u.value ? H(C)("rechnungswerk", "Angebot löschen") : H(C)("rechnungswerk", "Entwurf löschen"),
					message: u.value ? H(C)("rechnungswerk", "Diesen Angebots-Entwurf wirklich löschen?") : H(C)("rechnungswerk", "Diesen Entwurf wirklich löschen?"),
					confirmLabel: H(C)("rechnungswerk", "Löschen"),
					destructive: "",
					onClose: t[36] ||= (e) => A.value = null,
					onConfirm: gt
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				J(Dp, {
					open: A.value === "cancel",
					name: H(C)("rechnungswerk", "Rechnung stornieren"),
					message: H(C)("rechnungswerk", "Es wird ein Stornobeleg erstellt und diese Rechnung als storniert markiert. Fortfahren?"),
					confirmLabel: H(C)("rechnungswerk", "Stornorechnung erstellen"),
					destructive: "",
					onClose: t[37] ||= (e) => A.value = null,
					onConfirm: _t
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				J(Dp, {
					open: A.value === "convert",
					name: H(C)("rechnungswerk", "In Rechnung übernehmen"),
					message: H(C)("rechnungswerk", "Aus diesem Angebot wird ein neuer Rechnungs-Entwurf mit denselben Positionen erstellt. Das Angebot wird als „übernommen“ markiert. Fortfahren?"),
					confirmLabel: H(C)("rechnungswerk", "Rechnung erstellen"),
					onClose: t[38] ||= (e) => A.value = null,
					onConfirm: pt
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				J(Dp, {
					open: A.value === "revise",
					name: H(C)("rechnungswerk", "Angebot revidieren"),
					message: H(C)("rechnungswerk", "Es wird eine überarbeitbare Kopie als neue Angebots-Revision erstellt. Beim Festschreiben erhält sie eine Revisionsnummer (z. B. AN-…-1) und dieses Angebot wird als „revidiert“ markiert. Fortfahren?"),
					confirmLabel: H(C)("rechnungswerk", "Revision erstellen"),
					onClose: t[39] ||= (e) => A.value = null,
					onConfirm: mt
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				J(Dp, {
					open: A.value === "leave",
					name: H(C)("rechnungswerk", "Ungespeicherte Änderungen"),
					message: H(C)("rechnungswerk", "Deine Änderungen sind noch nicht gespeichert. Wenn du die Seite verlässt, gehen sie verloren."),
					cancelLabel: H(C)("rechnungswerk", "Weiter bearbeiten"),
					confirmLabel: H(C)("rechnungswerk", "Verwerfen"),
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
				J(Rp, {
					open: se.value,
					invoice: b.value,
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
					name: H(C)("rechnungswerk", "Vorschau (Entwurf)"),
					size: "large",
					"onUpdate:open": et
				}, {
					default: S(() => [le.value ? (Z(), V("iframe", {
						key: 0,
						src: le.value,
						class: "preview-frame",
						title: H(C)("rechnungswerk", "Vorschau (Entwurf)")
					}, null, 8, Wg)) : n("", !0)]),
					_: 1
				}, 8, ["open", "name"])
			]);
		};
	}
}), [["__scopeId", "data-v-7238398a"]]), Kg = { class: "rw-view" }, qg = { class: "rw-view__head" }, Jg = { key: 2 }, Yg = { class: "rw-filterbar" }, Xg = ["onClick"], Zg = { class: "rw-chip__n" }, Qg = { class: "rw-table-wrap" }, $g = { class: "rw-table" }, e_ = { class: "num" }, t_ = ["onClick"], n_ = { class: "rw-status-cell" }, r_ = { class: "rw-qstatus-text" }, i_ = { class: "rw-nowrap" }, a_ = { class: "num" }, o_ = { class: "rw-col-actions" }, s_ = { class: "rw-actions" }, c_ = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "QuotesView",
	setup(e) {
		let t = Wr(), r = hm(), i = D(""), a = [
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
			converted: rf,
			superseded: uf
		}, f = (e) => e ? d[e] ?? Xc : Xc, p = (e) => e ? C("rechnungswerk", Au[e] ?? e) : "";
		function m(e) {
			return e ? (e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e)).toLocaleDateString() : "—";
		}
		Ie(() => {
			r.fetchAll().catch((e) => {
				i.value = e.message ?? C("rechnungswerk", "Laden fehlgeschlagen");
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
			pm(e);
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
				i.value = e.message ?? C("rechnungswerk", "Übernahme fehlgeschlagen");
			}
		}
		return (e, t) => (Z(), V("div", Kg, [
			R("div", qg, [R("h2", null, G(H(C)("rechnungswerk", "Angebote")), 1), J(H(B), {
				variant: "primary",
				onClick: h
			}, {
				icon: S(() => [J(Mc, { size: 20 })]),
				default: S(() => [K(" " + G(H(C)("rechnungswerk", "Neues Angebot")), 1)]),
				_: 1
			})]),
			i.value ? (Z(), N(H($), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : n("", !0),
			!H(r).loading && H(r).quotes.length === 0 ? (Z(), N(H(Rt), {
				key: 1,
				name: H(C)("rechnungswerk", "Noch keine Angebote"),
				description: H(C)("rechnungswerk", "Lege dein erstes Angebot an.")
			}, {
				icon: S(() => [J(Za, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(r).quotes.length > 0 ? (Z(), V("div", Jg, [R("div", Yg, [(Z(), V(T, null, X(a, (e) => R("button", {
				key: e.key,
				class: Y(["rw-chip", { "rw-chip--active": o.value === e.key }]),
				onClick: (t) => o.value = e.key
			}, [K(G(H(C)("rechnungswerk", e.label)) + " ", 1), R("span", Zg, G(c.value[e.key]), 1)], 10, Xg)), 64))]), R("div", Qg, [R("table", $g, [R("thead", null, [R("tr", null, [
				R("th", null, G(H(C)("rechnungswerk", "Status")), 1),
				R("th", null, G(H(C)("rechnungswerk", "Nummer")), 1),
				R("th", null, G(H(C)("rechnungswerk", "Empfänger")), 1),
				R("th", null, G(H(C)("rechnungswerk", "Datum")), 1),
				R("th", null, G(H(C)("rechnungswerk", "Gültig bis")), 1),
				R("th", e_, G(H(C)("rechnungswerk", "Brutto")), 1),
				t[0] ||= R("th", { class: "rw-col-actions" }, null, -1)
			])]), R("tbody", null, [(Z(!0), V(T, null, X(l.value, (e) => (Z(), V("tr", {
				key: e.id,
				class: Y(["rw-row-clickable", { "rw-row--overdue": e.quoteStatus === "expired" }]),
				onClick: (t) => g(e.id)
			}, [
				R("td", null, [R("span", n_, [(Z(), N(ye(f(e.quoteStatus)), {
					size: 20,
					class: Y(["rw-sicon", `rw-qsicon--${e.quoteStatus}`]),
					title: p(e.quoteStatus)
				}, null, 8, ["class", "title"])), R("span", r_, G(p(e.quoteStatus)), 1)])]),
				R("td", i_, G(e.number ?? H(C)("rechnungswerk", "(Entwurf)")), 1),
				R("td", null, G(e.recipientName ?? "—"), 1),
				R("td", null, G(m(e.issueDate ?? e.createdAt)), 1),
				R("td", null, [R("span", { class: Y({ "rw-amt-overdue": e.quoteStatus === "expired" }) }, G(m(e.validUntil)), 3)]),
				R("td", a_, G(H(Vu)(e.totalCents)), 1),
				R("td", o_, [R("div", s_, [u(e) ? (Z(), N(H(B), {
					key: 0,
					variant: "tertiary",
					"aria-label": H(C)("rechnungswerk", "In Rechnung übernehmen"),
					title: H(C)("rechnungswerk", "In Rechnung übernehmen"),
					onClick: q((t) => v(e.id), ["stop"])
				}, {
					icon: S(() => [J(rf, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])) : n("", !0), e.status === "draft" ? n("", !0) : (Z(), N(H(B), {
					key: 1,
					variant: "tertiary",
					"aria-label": H(C)("rechnungswerk", "PDF herunterladen"),
					title: H(C)("rechnungswerk", "PDF herunterladen"),
					onClick: q((t) => _(e.id), ["stop"])
				}, {
					icon: S(() => [J(Rc, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				]))])])
			], 10, t_))), 128))])])])])) : n("", !0)
		]));
	}
}), [["__scopeId", "data-v-c26e3d67"]]), l_ = {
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
}, u_ = ["aria-hidden", "aria-label"], d_ = [
	"fill",
	"width",
	"height"
], f_ = { key: 0 };
function p_(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", f_, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" }, null, -1)], 8, d_))], 16, u_);
}
var m_ = /*#__PURE__*/ Q(l_, [["render", p_]]), h_ = {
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
}, g_ = ["aria-hidden", "aria-label"], __ = [
	"fill",
	"width",
	"height"
], v_ = { key: 0 };
function y_(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", v_, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" }, null, -1)], 8, __))], 16, g_);
}
var b_ = /*#__PURE__*/ Q(h_, [["render", y_]]), x_ = {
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
}, S_ = ["aria-hidden", "aria-label"], C_ = [
	"fill",
	"width",
	"height"
], w_ = { key: 0 };
function T_(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", w_, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2M15 16L13 20H10L12 16H9V11H15V16M13 9V3.5L18.5 9H13Z" }, null, -1)], 8, C_))], 16, S_);
}
var E_ = /*#__PURE__*/ Q(x_, [["render", T_]]), D_ = {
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
}, O_ = ["aria-hidden", "aria-label"], k_ = [
	"fill",
	"width",
	"height"
], A_ = { key: 0 };
function j_(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", A_, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z" }, null, -1)], 8, k_))], 16, O_);
}
var M_ = /*#__PURE__*/ Q(D_, [["render", j_]]), N_ = (e) => "?" + new URLSearchParams({
	from: e.from,
	to: e.to,
	basis: e.basis
}).toString(), P_ = (e) => Ls("/reports" + N_(e)), F_ = (e, t) => {
	let n = document.createElement("a");
	n.href = Fs(`/reports/${e}`) + N_(t), n.download = "", n.rel = "noopener", n.style.display = "none", document.body.appendChild(n), n.click(), n.remove();
};
// src/utils/reportPeriod.ts
function I_(e) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${String(e.getFullYear()).padStart(4, "0")}-${t}-${n}`;
}
function L_(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r, 12);
}
function R_(e, t) {
	let n = t.getFullYear(), r = t.getMonth();
	switch (e) {
		case "year": return {
			from: I_(new Date(n, 0, 1, 12)),
			to: I_(new Date(n, 11, 31, 12))
		};
		case "quarter": {
			let e = r - r % 3;
			return {
				from: I_(new Date(n, e, 1, 12)),
				to: I_(new Date(n, e + 3, 0, 12))
			};
		}
		case "month": return {
			from: I_(new Date(n, r, 1, 12)),
			to: I_(new Date(n, r + 1, 0, 12))
		};
		case "week": {
			let e = (t.getDay() + 6) % 7, i = new Date(n, r, t.getDate() - e, 12), a = new Date(i.getFullYear(), i.getMonth(), i.getDate() + 6, 12);
			return {
				from: I_(i),
				to: I_(a)
			};
		}
	}
}
function z_(e, t, n) {
	let r = L_(t.from);
	switch (e) {
		case "year": return R_(e, new Date(r.getFullYear() + n, 0, 1, 12));
		case "quarter": return R_(e, new Date(r.getFullYear(), r.getMonth() + 3 * n, 1, 12));
		case "month": return R_(e, new Date(r.getFullYear(), r.getMonth() + n, 1, 12));
		case "week": return R_(e, new Date(r.getFullYear(), r.getMonth(), r.getDate() + 7 * n, 12));
	}
}
function B_(e) {
	let t = new Date(e.getFullYear(), e.getMonth(), e.getDate() + 3 - (e.getDay() + 6) % 7, 12), n = t.getFullYear(), r = new Date(n, 0, 1, 12), i = Math.round((t.getTime() - r.getTime()) / 864e5);
	return {
		week: Math.floor(i / 7) + 1,
		year: n
	};
}
function V_(e) {
	return Math.floor(e.getMonth() / 3) + 1;
}
// src/views/ReportsView.vue?vue&type=script&setup=true&lang.ts
var H_ = { class: "rw-view" }, U_ = { class: "rw-view__head" }, W_ = { class: "rw-toolbar" }, G_ = ["aria-label"], K_ = ["aria-pressed", "onClick"], q_ = ["aria-label"], J_ = ["aria-pressed", "onClick"], Y_ = {
	key: 0,
	class: "rw-toolbar__nav"
}, X_ = ["aria-label"], Z_ = ["aria-label"], Q_ = {
	key: 1,
	class: "rw-toolbar__nav"
}, $_ = {
	class: "rw-period",
	"aria-live": "polite"
}, e1 = { class: "rw-period__label" }, t1 = { class: "rw-hint" }, n1 = { class: "rw-hint" }, r1 = ["aria-busy"], i1 = { class: "rw-kpi" }, a1 = { class: "rw-kpi__lab" }, o1 = { class: "rw-kpi__num" }, s1 = { class: "rw-kpi" }, c1 = { class: "rw-kpi__lab" }, l1 = { class: "rw-kpi__num" }, u1 = { class: "rw-kpi" }, d1 = { class: "rw-kpi__lab" }, f1 = { class: "rw-kpi__num" }, p1 = { class: "rw-kpi" }, m1 = { class: "rw-kpi__lab" }, h1 = { class: "rw-kpi__num" }, g1 = ["aria-busy"], _1 = { class: "rw-section" }, v1 = { class: "rw-table-wrap" }, y1 = { class: "rw-table" }, b1 = { class: "num" }, x1 = { class: "num" }, S1 = { class: "num" }, C1 = { class: "num" }, w1 = { class: "num" }, T1 = { class: "num" }, E1 = { class: "rw-report-sum" }, D1 = { class: "num" }, O1 = { class: "num" }, k1 = { class: "num" }, A1 = {
	key: 0,
	class: "rw-section"
}, j1 = { class: "rw-table-wrap" }, M1 = { class: "rw-table" }, N1 = { class: "num" }, P1 = { class: "num" }, F1 = { class: "num" }, I1 = { class: "num" }, L1 = { class: "num" }, R1 = { class: "num" }, z1 = { class: "num" }, B1 = { class: "num" }, V1 = { class: "rw-section" }, H1 = { class: "rw-table-wrap" }, U1 = { class: "rw-table" }, W1 = { class: "num" }, G1 = { class: "num" }, K1 = { class: "num" }, q1 = ["onClick"], J1 = {
	key: 0,
	class: "rw-pill"
}, Y1 = {
	key: 1,
	class: "rw-pill"
}, X1 = {
	key: 0,
	class: "rw-subline"
}, Z1 = { class: "num" }, Q1 = { class: "num" }, $1 = { class: "num" }, e0 = /* @__PURE__ */ W({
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
		}], i = Wr(), a = xu(), o = D(/* @__PURE__ */ new Date()), s = D("year"), c = D("issue"), l = D(R_("year", o.value)), u = D(l.value.from), d = D(l.value.to), p = D(null), h = D(!1), g = D(""), v = L(() => s.value === "custom" ? !u.value || !d.value || u.value > d.value ? null : {
			from: u.value,
			to: d.value,
			basis: c.value
		} : {
			...l.value,
			basis: c.value
		}), ee = L(() => s.value === "custom" && !!u.value && !!d.value && u.value > d.value), te = L(() => v.value !== null && !!p.value && p.value.rows.length > 0);
		function y(e) {
			e === "custom" ? s.value !== "custom" && (u.value = l.value.from, d.value = l.value.to) : l.value = R_(e, o.value), s.value = e;
		}
		function b(e) {
			s.value !== "custom" && (l.value = z_(s.value, l.value, e));
		}
		let x = L(() => s.value === "custom" || l.value.from === R_(s.value, o.value).from), ne = (e) => L_(e).toLocaleDateString();
		function re(e) {
			return L_(`${e}-01`).toLocaleDateString(void 0, {
				month: "long",
				year: "numeric"
			});
		}
		let ie = L(() => {
			let e = L_(l.value.from);
			switch (s.value) {
				case "year": return String(e.getFullYear());
				case "quarter": return C("rechnungswerk", "{quarter}. Quartal {year}", {
					quarter: String(V_(e)),
					year: String(e.getFullYear())
				});
				case "month": return re(l.value.from.slice(0, 7));
				case "week": {
					let { week: t, year: n } = B_(e);
					return C("rechnungswerk", "KW {week}/{year}", {
						week: String(t),
						year: String(n)
					});
				}
				default: return "";
			}
		}), w = L(() => `${ne(l.value.from)} – ${ne(l.value.to)}`), E = L(() => c.value === "payment" ? C("rechnungswerk", "Was im Zeitraum bezahlt wurde (Ist-Versteuerung, EÜR).") : C("rechnungswerk", "Was im Zeitraum in Rechnung gestellt wurde, Stornos abgezogen.")), O = L(() => c.value === "payment" ? C("rechnungswerk", "In diesem Zeitraum ist keine Rechnung als bezahlt markiert.") : C("rechnungswerk", "In diesem Zeitraum wurde keine Rechnung festgeschrieben.")), ae = 0;
		async function oe() {
			let e = v.value;
			if (e === null) return;
			let t = ++ae;
			h.value = !0, g.value = "";
			try {
				let n = await P_(e);
				t === ae && (p.value = n);
			} catch (e) {
				t === ae && (p.value = null, g.value = e.message ?? C("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				t === ae && (h.value = !1);
			}
		}
		Ie(async () => {
			try {
				await a.fetch();
			} catch {}
			let e = a.settings?.today;
			e && (o.value = L_(e), s.value !== "custom" && (l.value = R_(s.value, o.value))), j(v, oe), await oe();
		});
		function se(e) {
			v.value !== null && F_(e, v.value);
		}
		function ce(e) {
			i.push({
				name: "invoice-detail",
				params: { id: String(e) }
			});
		}
		return (e, i) => (Z(), V("div", H_, [
			R("div", U_, [R("h2", null, G(H(C)("rechnungswerk", "Auswertung")), 1), J(H(f), {
				menuName: H(C)("rechnungswerk", "Exportieren"),
				disabled: !te.value
			}, {
				icon: S(() => [J(Rc, { size: 20 })]),
				default: S(() => [J(H(_), {
					closeAfterClick: !0,
					onClick: i[0] ||= (e) => se("csv")
				}, {
					icon: S(() => [J(E_, { size: 20 })]),
					default: S(() => [K(" " + G(H(C)("rechnungswerk", "Als CSV")), 1)]),
					_: 1
				}), J(H(_), {
					closeAfterClick: !0,
					onClick: i[1] ||= (e) => se("pdf")
				}, {
					icon: S(() => [J(M_, { size: 20 })]),
					default: S(() => [K(" " + G(H(C)("rechnungswerk", "Als PDF")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, ["menuName", "disabled"])]),
			R("div", W_, [
				R("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": H(C)("rechnungswerk", "Zeitraum")
				}, [(Z(), V(T, null, X(t, (e) => R("button", {
					key: e.key,
					type: "button",
					class: Y(["rw-seg__btn", { active: s.value === e.key }]),
					"aria-pressed": s.value === e.key,
					onClick: (t) => y(e.key)
				}, G(H(C)("rechnungswerk", e.label)), 11, K_)), 64))], 8, G_),
				R("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": H(C)("rechnungswerk", "Grundlage")
				}, [(Z(), V(T, null, X(r, (e) => R("button", {
					key: e.key,
					type: "button",
					class: Y(["rw-seg__btn", { active: c.value === e.key }]),
					"aria-pressed": c.value === e.key,
					onClick: (t) => c.value = e.key
				}, G(H(C)("rechnungswerk", e.label)), 11, J_)), 64))], 8, q_),
				s.value === "custom" ? (Z(), V("div", Y_, [
					k(R("input", {
						"onUpdate:modelValue": i[2] ||= (e) => u.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": H(C)("rechnungswerk", "Von")
					}, null, 8, X_), [[I, u.value]]),
					i[7] ||= R("span", null, "–", -1),
					k(R("input", {
						"onUpdate:modelValue": i[3] ||= (e) => d.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": H(C)("rechnungswerk", "Bis")
					}, null, 8, Z_), [[I, d.value]])
				])) : (Z(), V("div", Q_, [
					J(H(B), {
						variant: "tertiary",
						"aria-label": H(C)("rechnungswerk", "Vorheriger Zeitraum"),
						title: H(C)("rechnungswerk", "Vorheriger Zeitraum"),
						onClick: i[4] ||= (e) => b(-1)
					}, {
						icon: S(() => [J(m_, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					R("div", $_, [R("span", e1, G(ie.value), 1), R("span", t1, G(w.value), 1)]),
					J(H(B), {
						variant: "tertiary",
						"aria-label": H(C)("rechnungswerk", "Nächster Zeitraum"),
						title: H(C)("rechnungswerk", "Nächster Zeitraum"),
						onClick: i[5] ||= (e) => b(1)
					}, {
						icon: S(() => [J(b_, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					x.value ? n("", !0) : (Z(), N(H(B), {
						key: 0,
						variant: "tertiary",
						onClick: i[6] ||= (e) => y(s.value)
					}, {
						default: S(() => [K(G(H(C)("rechnungswerk", "Heute")), 1)]),
						_: 1
					}))
				]))
			]),
			R("p", n1, G(E.value), 1),
			c.value === "payment" ? (Z(), N(H($), {
				key: 0,
				type: "info",
				text: H(C)("rechnungswerk", "Hier zählen nur Rechnungen, die als bezahlt markiert sind. Ohne gepflegtes Zahldatum fehlt eine Rechnung in dieser Ansicht.")
			}, null, 8, ["text"])) : n("", !0),
			ee.value ? (Z(), N(H($), {
				key: 1,
				type: "warning",
				text: H(C)("rechnungswerk", "Der Beginn des Zeitraums liegt nach seinem Ende.")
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
			p.value ? (Z(), V(T, { key: 4 }, [R("div", {
				class: Y(["rw-kpis", { "rw-report--stale": h.value || ee.value }]),
				"aria-busy": h.value
			}, [
				R("div", i1, [R("div", a1, G(H(C)("rechnungswerk", "Netto")), 1), R("div", o1, G(H(Vu)(p.value.totals.netCents)), 1)]),
				R("div", s1, [R("div", c1, G(H(C)("rechnungswerk", "USt")), 1), R("div", l1, G(H(Vu)(p.value.totals.taxCents)), 1)]),
				R("div", u1, [R("div", d1, G(H(C)("rechnungswerk", "Brutto")), 1), R("div", f1, G(H(Vu)(p.value.totals.grossCents)), 1)]),
				R("div", p1, [R("div", m1, G(H(C)("rechnungswerk", "Belege")), 1), R("div", h1, G(p.value.totals.count), 1)])
			], 10, r1), p.value.rows.length === 0 ? (Z(), N(H(Rt), {
				key: 0,
				name: H(C)("rechnungswerk", "Keine Belege im Zeitraum."),
				description: O.value
			}, {
				icon: S(() => [J(Oo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : (Z(), V("div", {
				key: 1,
				class: Y({ "rw-report--stale": h.value || ee.value }),
				"aria-busy": h.value
			}, [
				R("section", _1, [R("h3", null, G(H(C)("rechnungswerk", "Nach Steuersatz")), 1), R("div", v1, [R("table", y1, [R("thead", null, [R("tr", null, [
					R("th", null, G(H(C)("rechnungswerk", "Steuerfall")), 1),
					R("th", b1, G(H(C)("rechnungswerk", "Netto")), 1),
					R("th", x1, G(H(C)("rechnungswerk", "USt")), 1),
					R("th", S1, G(H(C)("rechnungswerk", "Brutto")), 1)
				])]), R("tbody", null, [(Z(!0), V(T, null, X(p.value.taxGroups, (e) => (Z(), V("tr", { key: `${e.category}:${e.rateBp}` }, [
					R("td", null, G(e.label), 1),
					R("td", C1, G(H(Vu)(e.netCents)), 1),
					R("td", w1, G(H(Vu)(e.taxCents)), 1),
					R("td", T1, G(H(Vu)(e.netCents + e.taxCents)), 1)
				]))), 128)), R("tr", E1, [
					R("td", null, G(H(C)("rechnungswerk", "Summe")), 1),
					R("td", D1, G(H(Vu)(p.value.totals.netCents)), 1),
					R("td", O1, G(H(Vu)(p.value.totals.taxCents)), 1),
					R("td", k1, G(H(Vu)(p.value.totals.grossCents)), 1)
				])])])])]),
				p.value.months.length > 1 ? (Z(), V("section", A1, [R("h3", null, G(H(C)("rechnungswerk", "Nach Monat")), 1), R("div", j1, [R("table", M1, [R("thead", null, [R("tr", null, [
					R("th", null, G(H(C)("rechnungswerk", "Monat")), 1),
					R("th", N1, G(H(C)("rechnungswerk", "Belege")), 1),
					R("th", P1, G(H(C)("rechnungswerk", "Netto")), 1),
					R("th", F1, G(H(C)("rechnungswerk", "USt")), 1),
					R("th", I1, G(H(C)("rechnungswerk", "Brutto")), 1)
				])]), R("tbody", null, [(Z(!0), V(T, null, X(p.value.months, (e) => (Z(), V("tr", { key: e.month }, [
					R("td", null, G(re(e.month)), 1),
					R("td", L1, G(e.count), 1),
					R("td", R1, G(H(Vu)(e.netCents)), 1),
					R("td", z1, G(H(Vu)(e.taxCents)), 1),
					R("td", B1, G(H(Vu)(e.grossCents)), 1)
				]))), 128))])])])])) : n("", !0),
				R("section", V1, [R("h3", null, G(H(C)("rechnungswerk", "Belege")), 1), R("div", H1, [R("table", U1, [R("thead", null, [R("tr", null, [
					R("th", null, G(c.value === "payment" ? H(C)("rechnungswerk", "Zahldatum") : H(C)("rechnungswerk", "Rechnungsdatum")), 1),
					R("th", null, G(H(C)("rechnungswerk", "Nummer")), 1),
					R("th", null, G(H(C)("rechnungswerk", "Empfänger")), 1),
					R("th", W1, G(H(C)("rechnungswerk", "Netto")), 1),
					R("th", G1, G(H(C)("rechnungswerk", "USt")), 1),
					R("th", K1, G(H(C)("rechnungswerk", "Brutto")), 1)
				])]), R("tbody", null, [(Z(!0), V(T, null, X(p.value.rows, (e) => (Z(), V("tr", {
					key: e.id,
					class: "rw-row-clickable",
					onClick: (t) => ce(e.id)
				}, [
					R("td", null, G(ne(e.date)), 1),
					R("td", null, [K(G(e.number) + " ", 1), e.invoiceType === "cancellation" ? (Z(), V("span", J1, G(H(C)("rechnungswerk", "Storno")), 1)) : e.status === "cancelled" ? (Z(), V("span", Y1, G(H(C)("rechnungswerk", "Storniert")), 1)) : n("", !0)]),
					R("td", null, [K(G(e.recipientName ?? "—") + " ", 1), e.taxLabel ? (Z(), V("div", X1, G(e.taxLabel), 1)) : n("", !0)]),
					R("td", Z1, G(H(Vu)(e.netCents)), 1),
					R("td", Q1, G(H(Vu)(e.taxCents)), 1),
					R("td", $1, G(H(Vu)(e.grossCents)), 1)
				], 8, q1))), 128))])])])])
			], 10, g1))], 64)) : n("", !0)
		]));
	}
}), t0 = { class: "product-modal" }, n0 = { class: "field" }, r0 = { class: "field" }, i0 = { class: "field-row" }, a0 = { class: "field" }, o0 = ["value"], s0 = { class: "field" }, c0 = { class: "field" }, l0 = ["value"], u0 = { class: "field" }, d0 = ["placeholder"], f0 = { class: "hint" }, p0 = { class: "actions" }, m0 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "ProductEditModal",
	props: {
		open: { type: Boolean },
		product: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = D(null), o = te({
			name: "",
			description: "",
			defaultUnitCode: "C62",
			defaultUnitLabel: "",
			defaultTaxRateBp: 1900
		}), s = D("0,00");
		function c() {
			Fu(s.value) !== null && (s.value = Ru(zu(s.value)));
		}
		let l = L(() => r.product ? C("rechnungswerk", "Produkt bearbeiten") : C("rechnungswerk", "Produkt anlegen")), u = L(() => o.name.trim() !== "");
		j(() => r.open, (e) => {
			if (!e) return;
			let t = r.product;
			o.name = t?.name ?? "", o.description = t?.description ?? "", o.defaultUnitCode = t?.defaultUnitCode ?? "C62", o.defaultUnitLabel = t?.defaultUnitLabel ?? "", o.defaultTaxRateBp = t?.defaultTaxRateBp ?? 1900, s.value = Ru(t?.defaultPriceE4 ?? 0), Je(() => a.value?.focus());
		}, { immediate: !0 });
		function d() {
			u.value && i("save", {
				name: o.name.trim(),
				description: o.description.trim() === "" ? null : o.description.trim(),
				defaultUnitCode: o.defaultUnitCode,
				defaultUnitLabel: o.defaultUnitLabel.trim() === "" ? null : o.defaultUnitLabel.trim(),
				defaultPriceInput: s.value,
				defaultTaxRateBp: o.defaultTaxRateBp
			});
		}
		return (t, r) => e.open ? (Z(), N(H(Mt), {
			key: 0,
			name: l.value,
			onKeydown: r[7] ||= O((e) => H(Gs)(e, () => t.$emit("close")), ["esc"]),
			onClose: r[8] ||= (e) => t.$emit("close")
		}, {
			default: S(() => [R("div", t0, [
				R("h2", null, G(l.value), 1),
				R("label", n0, [R("span", null, G(H(C)("rechnungswerk", "Name")) + " *", 1), k(R("input", {
					ref_key: "nameInput",
					ref: a,
					"onUpdate:modelValue": r[0] ||= (e) => o.name = e,
					class: "input",
					type: "text"
				}, null, 512), [[I, o.name]])]),
				R("label", r0, [R("span", null, G(H(C)("rechnungswerk", "Beschreibung")), 1), k(R("textarea", {
					"onUpdate:modelValue": r[1] ||= (e) => o.description = e,
					class: "input",
					rows: "2"
				}, null, 512), [[I, o.description]])]),
				R("div", i0, [
					R("label", a0, [R("span", null, G(H(C)("rechnungswerk", "Einheit")), 1), k(R("select", {
						"onUpdate:modelValue": r[2] ||= (e) => o.defaultUnitCode = e,
						class: "input"
					}, [(Z(!0), V(T, null, X(H(Su), (e) => (Z(), V("option", {
						key: e,
						value: e
					}, G(H(C)("rechnungswerk", H(Cu)[e])), 9, o0))), 128))], 512), [[Ce, o.defaultUnitCode]])]),
					R("label", s0, [R("span", null, G(H(C)("rechnungswerk", "Standard-Preis (€)")), 1), k(R("input", {
						"onUpdate:modelValue": r[3] ||= (e) => s.value = e,
						class: "input",
						type: "text",
						inputmode: "decimal",
						onBlur: c
					}, null, 544), [[I, s.value]])]),
					R("label", c0, [R("span", null, G(H(C)("rechnungswerk", "USt-Satz")), 1), k(R("select", {
						"onUpdate:modelValue": r[4] ||= (e) => o.defaultTaxRateBp = e,
						class: "input"
					}, [(Z(!0), V(T, null, X(H(wu), (e) => (Z(), V("option", {
						key: e,
						value: e
					}, G(H(Hu)(e)), 9, l0))), 128))], 512), [[
						Ce,
						o.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])
				]),
				R("label", u0, [
					R("span", null, G(H(C)("rechnungswerk", "Eigene Einheit (optional)")), 1),
					k(R("input", {
						"onUpdate:modelValue": r[5] ||= (e) => o.defaultUnitLabel = e,
						class: "input",
						type: "text",
						maxlength: "64",
						placeholder: H(C)("rechnungswerk", "z. B. Personen, Sitzung")
					}, null, 8, d0), [[I, o.defaultUnitLabel]]),
					R("span", f0, G(H(C)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF. In der E-Rechnung wird die Einheit generisch (Stück) abgebildet, damit sie gültig bleibt.")), 1)
				]),
				R("div", p0, [J(H(B), { onClick: r[6] ||= (e) => t.$emit("close") }, {
					default: S(() => [K(G(H(C)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), J(H(B), {
					variant: "primary",
					disabled: e.saving || !u.value,
					onClick: d
				}, {
					default: S(() => [K(G(H(C)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : n("", !0);
	}
}), [["__scopeId", "data-v-e77e93c0"]]), h0 = { class: "rw-view" }, g0 = { class: "rw-view__head" }, _0 = {
	key: 2,
	class: "rw-table-wrap"
}, v0 = { class: "rw-table" }, y0 = { class: "num" }, b0 = { class: "num" }, x0 = ["onClick"], S0 = {
	key: 0,
	class: "rw-muted"
}, C0 = { class: "num" }, w0 = { class: "num" }, T0 = { class: "rw-col-actions" }, E0 = { class: "rw-actions" }, D0 = /* @__PURE__ */ W({
	__name: "ProductsView",
	setup(e) {
		let t = bm(), r = D(!1), i = D(null), a = D(null), o = D(""), s = (e) => Cu[e] ?? e;
		function c(e, t) {
			let n = e.message ?? t;
			o.value = n, console.error("[rechnungswerk] products:", e);
		}
		Ie(() => {
			t.fetchAll().catch((e) => c(e, C("rechnungswerk", "Laden fehlgeschlagen")));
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
				c(e, C("rechnungswerk", "Speichern fehlgeschlagen"));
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
					c(e, C("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, c) => (Z(), V("div", h0, [
			R("div", g0, [R("h2", null, G(H(C)("rechnungswerk", "Produkte")), 1), J(H(B), {
				variant: "primary",
				onClick: l
			}, {
				icon: S(() => [J(Mc, { size: 20 })]),
				default: S(() => [K(" " + G(H(C)("rechnungswerk", "Produkt anlegen")), 1)]),
				_: 1
			})]),
			o.value ? (Z(), N(H($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : n("", !0),
			!H(t).loading && H(t).products.length === 0 ? (Z(), N(H(Rt), {
				key: 1,
				name: H(C)("rechnungswerk", "Noch keine Produkte"),
				description: H(C)("rechnungswerk", "Pflege wiederkehrende Leistungen, um sie schnell in Rechnungen zu übernehmen.")
			}, {
				icon: S(() => [J(lo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(t).products.length > 0 ? (Z(), V("div", _0, [R("table", v0, [R("thead", null, [R("tr", null, [
				R("th", null, G(H(C)("rechnungswerk", "Name")), 1),
				R("th", null, G(H(C)("rechnungswerk", "Einheit")), 1),
				R("th", y0, G(H(C)("rechnungswerk", "Preis")), 1),
				R("th", b0, G(H(C)("rechnungswerk", "USt")), 1),
				c[2] ||= R("th", { class: "num" }, null, -1)
			])]), R("tbody", null, [(Z(!0), V(T, null, X(H(t).products, (e) => (Z(), V("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => u(e)
			}, [
				R("td", null, [K(G(e.name) + " ", 1), e.description ? (Z(), V("div", S0, G(e.description), 1)) : n("", !0)]),
				R("td", null, G(e.defaultUnitLabel || H(C)("rechnungswerk", s(e.defaultUnitCode))), 1),
				R("td", C0, G(H(Bu)(e.defaultPriceE4)), 1),
				R("td", w0, G(H(Hu)(e.defaultTaxRateBp)), 1),
				R("td", T0, [R("div", E0, [J(H(B), {
					variant: "tertiary",
					"aria-label": H(C)("rechnungswerk", "Löschen"),
					title: H(C)("rechnungswerk", "Löschen"),
					onClick: q((t) => f(e), ["stop"])
				}, {
					icon: S(() => [J(Nd, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, x0))), 128))])])])) : n("", !0),
			J(m0, {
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
			J(Dp, {
				open: a.value !== null,
				name: H(C)("rechnungswerk", "Produkt löschen"),
				message: a.value ? H(C)("rechnungswerk", "„{name}“ wirklich löschen?", { name: a.value.name }) : "",
				confirmLabel: H(C)("rechnungswerk", "Löschen"),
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
}), O0 = {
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
}, k0 = ["aria-hidden", "aria-label"], A0 = [
	"fill",
	"width",
	"height"
], j0 = { key: 0 };
function M0(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", j0, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z" }, null, -1)], 8, A0))], 16, k0);
}
var N0 = /*#__PURE__*/ Q(O0, [["render", M0]]), P0 = { class: "snippet-modal" }, F0 = { class: "field" }, I0 = ["placeholder"], L0 = { class: "field-row" }, R0 = { class: "field" }, z0 = ["value"], B0 = { class: "field" }, V0 = ["value"], H0 = { class: "field" }, U0 = { class: "hint" }, W0 = { class: "actions" }, G0 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "TextSnippetEditModal",
	props: {
		open: { type: Boolean },
		snippet: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = ["invoice", "quote"], i = ["opening", "closing"], a = e, o = t, s = D(null), c = te({
			label: "",
			docType: "invoice",
			slot: "opening",
			content: "",
			isDefault: !1
		}), l = L(() => a.snippet ? C("rechnungswerk", "Textbaustein bearbeiten") : C("rechnungswerk", "Textbaustein anlegen")), u = L(() => c.label.trim() !== "");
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
			default: S(() => [R("div", P0, [
				R("h2", null, G(l.value), 1),
				R("label", F0, [R("span", null, G(H(C)("rechnungswerk", "Name")) + " *", 1), k(R("input", {
					ref_key: "nameInput",
					ref: s,
					"onUpdate:modelValue": a[0] ||= (e) => c.label = e,
					class: "input",
					type: "text",
					placeholder: H(C)("rechnungswerk", "z. B. Neukunde, Mahnfreundlich")
				}, null, 8, I0), [[I, c.label]])]),
				R("div", L0, [R("label", R0, [R("span", null, G(H(C)("rechnungswerk", "Dokument")), 1), k(R("select", {
					"onUpdate:modelValue": a[1] ||= (e) => c.docType = e,
					class: "input"
				}, [(Z(), V(T, null, X(r, (e) => R("option", {
					key: e,
					value: e
				}, G(H(C)("rechnungswerk", H(Eu)[e])), 9, z0)), 64))], 512), [[Ce, c.docType]])]), R("label", B0, [R("span", null, G(H(C)("rechnungswerk", "Textbereich")), 1), k(R("select", {
					"onUpdate:modelValue": a[2] ||= (e) => c.slot = e,
					class: "input"
				}, [(Z(), V(T, null, X(i, (e) => R("option", {
					key: e,
					value: e
				}, G(H(C)("rechnungswerk", H(Du)[e])), 9, V0)), 64))], 512), [[Ce, c.slot]])])]),
				R("label", H0, [R("span", null, G(H(C)("rechnungswerk", "Text")), 1), k(R("textarea", {
					"onUpdate:modelValue": a[3] ||= (e) => c.content = e,
					class: "input",
					rows: "6"
				}, null, 512), [[I, c.content]])]),
				J(H(_t), {
					modelValue: c.isDefault,
					"onUpdate:modelValue": a[4] ||= (e) => c.isDefault = e
				}, {
					default: S(() => [K(G(H(C)("rechnungswerk", "Als Standard für neue Dokumente verwenden")), 1)]),
					_: 1
				}, 8, ["modelValue"]),
				R("p", U0, G(H(C)("rechnungswerk", "Der Standard-Baustein füllt neue Dokumente dieses Typs automatisch vor. Je Dokument und Textbereich gibt es genau einen Standard.")), 1),
				R("div", W0, [J(H(B), { onClick: a[5] ||= (e) => t.$emit("close") }, {
					default: S(() => [K(G(H(C)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), J(H(B), {
					variant: "primary",
					disabled: e.saving || !u.value,
					onClick: d
				}, {
					default: S(() => [K(G(H(C)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : n("", !0);
	}
}), [["__scopeId", "data-v-b60fbea6"]]), K0 = { class: "rw-view" }, q0 = { class: "rw-view__head" }, J0 = { class: "rw-muted rw-intro" }, Y0 = {
	key: 2,
	class: "rw-snippet-groups"
}, X0 = { class: "rw-snippet-group__head" }, Z0 = { class: "rw-table-wrap" }, Q0 = { class: "rw-table" }, $0 = ["onClick"], ev = {
	key: 0,
	class: "rw-muted rw-snippet-content"
}, tv = { class: "rw-snippet-actions" }, nv = { class: "rw-actions" }, rv = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "TextSnippetsView",
	setup(e) {
		let t = Em(), r = ["invoice", "quote"], i = ["opening", "closing"], a = L(() => {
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
			t.fetchAll().catch((e) => u(e, C("rechnungswerk", "Laden fehlgeschlagen")));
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
					u(e, C("rechnungswerk", "Speichern fehlgeschlagen"));
				}
			}
		}
		async function m(e) {
			l.value = "";
			try {
				s.value ? await t.update(s.value.id, e) : await t.create(e), o.value = !1;
			} catch (e) {
				u(e, C("rechnungswerk", "Speichern fehlgeschlagen"));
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
					u(e, C("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, r) => (Z(), V("div", K0, [
			R("div", q0, [R("h2", null, G(H(C)("rechnungswerk", "Textbausteine")), 1), J(H(B), {
				variant: "primary",
				onClick: d
			}, {
				icon: S(() => [J(Mc, { size: 20 })]),
				default: S(() => [K(" " + G(H(C)("rechnungswerk", "Textbaustein anlegen")), 1)]),
				_: 1
			})]),
			R("p", J0, G(H(C)("rechnungswerk", "Pflege wiederverwendbare Anrede-/Einleitungs- und Schlusstexte – getrennt für Rechnungen und Angebote. Beim Anlegen eines Dokuments füllt der jeweilige Standard-Baustein die Texte vor; weitere Bausteine lassen sich im Editor per Klick einfügen.")), 1),
			l.value ? (Z(), N(H($), {
				key: 0,
				type: "error",
				text: l.value
			}, null, 8, ["text"])) : n("", !0),
			!H(t).loading && H(t).snippets.length === 0 ? (Z(), N(H(Rt), {
				key: 1,
				name: H(C)("rechnungswerk", "Noch keine Textbausteine"),
				description: H(C)("rechnungswerk", "Lege wiederkehrende Einleitungs- und Schlusstexte an, um sie schnell in Dokumente zu übernehmen.")
			}, {
				icon: S(() => [J(go, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(t).snippets.length > 0 ? (Z(), V("div", Y0, [(Z(!0), V(T, null, X(a.value, (e) => (Z(), V("section", {
				key: e.key,
				class: "rw-snippet-group"
			}, [R("h3", X0, [
				K(G(H(C)("rechnungswerk", H(Eu)[e.docType])) + " ", 1),
				r[2] ||= R("span", { class: "rw-snippet-group__sep" }, "–", -1),
				K(" " + G(H(C)("rechnungswerk", H(Du)[e.slot])), 1)
			]), R("div", Z0, [R("table", Q0, [R("tbody", null, [(Z(!0), V(T, null, X(e.items, (e) => (Z(), V("tr", {
				key: e.id,
				class: "rw-row-clickable rw-snippet-row",
				onClick: (t) => f(e)
			}, [R("td", null, [R("strong", null, G(e.label), 1), e.content ? (Z(), V("div", ev, G(e.content), 1)) : n("", !0)]), R("td", tv, [R("div", nv, [J(H(B), {
				variant: "tertiary",
				"aria-label": e.isDefault ? H(C)("rechnungswerk", "Standard-Vorlage") : H(C)("rechnungswerk", "Als Standard festlegen"),
				title: e.isDefault ? H(C)("rechnungswerk", "Standard-Vorlage") : H(C)("rechnungswerk", "Als Standard festlegen"),
				onClick: q((t) => p(e), ["stop"])
			}, {
				icon: S(() => [e.isDefault ? (Z(), N(Os, {
					key: 0,
					size: 20,
					class: "rw-star rw-star--active"
				})) : (Z(), N(N0, {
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
				"aria-label": H(C)("rechnungswerk", "Löschen"),
				title: H(C)("rechnungswerk", "Löschen"),
				onClick: q((t) => h(e), ["stop"])
			}, {
				icon: S(() => [J(Nd, { size: 20 })]),
				_: 1
			}, 8, [
				"aria-label",
				"title",
				"onClick"
			])])])], 8, $0))), 128))])])])]))), 128))])) : n("", !0),
			J(G0, {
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
			J(Dp, {
				open: c.value !== null,
				name: H(C)("rechnungswerk", "Textbaustein löschen"),
				message: c.value ? H(C)("rechnungswerk", "„{name}“ wirklich löschen?", { name: c.value.label }) : "",
				confirmLabel: H(C)("rechnungswerk", "Löschen"),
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
}), [["__scopeId", "data-v-c438c8e2"]]), iv = {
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
}, av = ["aria-hidden", "aria-label"], ov = [
	"fill",
	"width",
	"height"
], sv = { key: 0 };
function cv(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", sv, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14" }, null, -1)], 8, ov))], 16, av);
}
var lv = /*#__PURE__*/ Q(iv, [["render", cv]]), uv = { class: "customer-modal" }, dv = { class: "form-section" }, fv = { class: "row" }, pv = { class: "field" }, mv = { class: "field" }, hv = { class: "row" }, gv = { class: "field" }, _v = { class: "field" }, vv = { class: "hint" }, yv = { class: "form-section" }, bv = { class: "field" }, xv = ["placeholder"], Sv = { class: "hint" }, Cv = { class: "field" }, wv = { class: "row" }, Tv = { class: "field" }, Ev = { class: "field" }, Dv = { class: "row" }, Ov = { class: "field" }, kv = { class: "form-section" }, Av = { class: "row" }, jv = { class: "field" }, Mv = { class: "field" }, Nv = { class: "field" }, Pv = { class: "form-section" }, Fv = { class: "field" }, Iv = { class: "row" }, Lv = { class: "field" }, Rv = { class: "field" }, zv = { class: "field" }, Bv = { class: "form-section" }, Vv = { class: "row" }, Hv = { class: "field" }, Uv = { class: "field" }, Wv = { value: "" }, Gv = ["value"], Kv = { class: "field" }, qv = { class: "actions" }, Jv = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
		let r = e, i = t, a = D(null), o = () => ({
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
		}), s = te(o()), c = D(""), l = D(""), u = L(() => r.customer ? C("rechnungswerk", "Kunde bearbeiten") : C("rechnungswerk", "Kunde anlegen")), d = L(() => {
			let e = s.customerNumber.trim().toLowerCase();
			return e !== "" && (r.takenNumbers ?? []).includes(e);
		}), f = L(() => s.customerNumber.trim() !== "" && s.name.trim() !== "" && !d.value);
		j(() => r.open, (e) => {
			if (!e) return;
			let t = r.customer;
			Object.assign(s, o()), t ? (s.customerNumber = t.customerNumber ?? "", s.name = t.name ?? "", s.vatId = t.vatId ?? "", s.supplierNumber = t.supplierNumber ?? "", s.addressAddition = t.addressAddition ?? "", s.address = t.address ?? "", s.postalCode = t.postalCode ?? "", s.city = t.city ?? "", s.country = t.country ?? "DE", s.contactPerson = t.contactPerson ?? "", s.phone = t.phone ?? "", s.email = t.email ?? "", s.bankAccountHolder = t.bankAccountHolder ?? "", s.iban = t.iban ?? "", s.bic = t.bic ?? "", s.bankName = t.bankName ?? "", s.note = t.note ?? "", c.value = t.defaultPaymentTermDays == null ? "" : String(t.defaultPaymentTermDays), l.value = t.defaultTaxRateBp == null ? "" : String(t.defaultTaxRateBp)) : r.prefill && Object.assign(s, {
				...o(),
				...p(r.prefill)
			}), Je(() => a.value?.focus());
		}, { immediate: !0 });
		function p(e) {
			let t = {};
			for (let [n, r] of Object.entries(e)) typeof r == "string" && (t[n] = r);
			return t;
		}
		function m(e) {
			let t = e.trim();
			return t === "" ? null : t;
		}
		function h() {
			f.value && i("save", {
				customerNumber: s.customerNumber.trim(),
				name: s.name.trim(),
				vatId: m(s.vatId),
				supplierNumber: m(s.supplierNumber),
				addressAddition: m(s.addressAddition),
				address: m(s.address),
				postalCode: m(s.postalCode),
				city: m(s.city),
				country: s.country.trim() === "" ? "DE" : s.country.trim().toUpperCase(),
				contactPerson: m(s.contactPerson),
				phone: m(s.phone),
				email: m(s.email),
				bankAccountHolder: m(s.bankAccountHolder),
				iban: m(s.iban),
				bic: m(s.bic),
				bankName: m(s.bankName),
				defaultPaymentTermDays: String(c.value).trim() === "" ? null : Math.max(0, Number(c.value)),
				defaultTaxRateBp: l.value === "" ? null : Number(l.value),
				note: m(s.note)
			});
		}
		return (t, r) => e.open ? (Z(), N(H(Mt), {
			key: 0,
			name: u.value,
			onKeydown: r[20] ||= O((e) => H(Gs)(e, () => t.$emit("close")), ["esc"]),
			onClose: r[21] ||= (e) => t.$emit("close")
		}, {
			default: S(() => [R("div", uv, [
				R("h2", null, G(u.value), 1),
				R("div", dv, [
					R("h3", null, G(H(C)("rechnungswerk", "Stammdaten")), 1),
					R("div", fv, [R("label", pv, [R("span", null, G(H(C)("rechnungswerk", "Kundennr.")) + " *", 1), k(R("input", {
						ref_key: "numberInput",
						ref: a,
						"onUpdate:modelValue": r[0] ||= (e) => s.customerNumber = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, s.customerNumber]])]), R("label", mv, [R("span", null, G(H(C)("rechnungswerk", "Name / Firma")) + " *", 1), k(R("input", {
						"onUpdate:modelValue": r[1] ||= (e) => s.name = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, s.name]])])]),
					d.value ? (Z(), N(H($), {
						key: 0,
						type: "error",
						text: H(C)("rechnungswerk", "Die Kundennummer {number} ist bereits vergeben. Bitte eine andere wählen.", { number: s.customerNumber.trim() })
					}, null, 8, ["text"])) : n("", !0),
					R("div", hv, [R("label", gv, [R("span", null, G(H(C)("rechnungswerk", "USt-IdNr.")), 1), k(R("input", {
						"onUpdate:modelValue": r[2] ||= (e) => s.vatId = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, s.vatId]])]), R("label", _v, [
						R("span", null, G(H(C)("rechnungswerk", "Lieferantennummer")), 1),
						k(R("input", {
							"onUpdate:modelValue": r[3] ||= (e) => s.supplierNumber = e,
							class: "input",
							type: "text"
						}, null, 512), [[I, s.supplierNumber]]),
						R("span", vv, G(H(C)("rechnungswerk", "Die Nummer, unter der dieser Kunde uns als Lieferanten führt. Erscheint auf Rechnung und Angebot und in der E-Rechnung.")), 1)
					])])
				]),
				R("div", yv, [
					R("h3", null, G(H(C)("rechnungswerk", "Anschrift")), 1),
					R("label", bv, [
						R("span", null, G(H(C)("rechnungswerk", "Adresszusatz")), 1),
						k(R("input", {
							"onUpdate:modelValue": r[4] ||= (e) => s.addressAddition = e,
							class: "input",
							type: "text",
							placeholder: H(C)("rechnungswerk", "z. Hd. Frau Meyer, Gebäude B, c/o\xA0…")
						}, null, 8, xv), [[I, s.addressAddition]]),
						R("span", Sv, G(H(C)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					]),
					R("label", Cv, [R("span", null, G(H(C)("rechnungswerk", "Straße & Hausnummer")), 1), k(R("input", {
						"onUpdate:modelValue": r[5] ||= (e) => s.address = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, s.address]])]),
					R("div", wv, [R("label", Tv, [R("span", null, G(H(C)("rechnungswerk", "PLZ")), 1), k(R("input", {
						"onUpdate:modelValue": r[6] ||= (e) => s.postalCode = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, s.postalCode]])]), R("label", Ev, [R("span", null, G(H(C)("rechnungswerk", "Ort")), 1), k(R("input", {
						"onUpdate:modelValue": r[7] ||= (e) => s.city = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, s.city]])])]),
					R("div", Dv, [R("label", Ov, [R("span", null, G(H(C)("rechnungswerk", "Land")), 1), J(wf, {
						modelValue: s.country,
						"onUpdate:modelValue": r[8] ||= (e) => s.country = e,
						selectClass: "input"
					}, null, 8, ["modelValue"])])])
				]),
				R("div", kv, [
					R("h3", null, G(H(C)("rechnungswerk", "Ansprechpartner & Kontakt")), 1),
					R("div", Av, [R("label", jv, [R("span", null, G(H(C)("rechnungswerk", "Ansprechpartner")), 1), k(R("input", {
						"onUpdate:modelValue": r[9] ||= (e) => s.contactPerson = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, s.contactPerson]])]), R("label", Mv, [R("span", null, G(H(C)("rechnungswerk", "Telefon")), 1), k(R("input", {
						"onUpdate:modelValue": r[10] ||= (e) => s.phone = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, s.phone]])])]),
					R("label", Nv, [R("span", null, G(H(C)("rechnungswerk", "E-Mail (für Rechnungsversand)")), 1), k(R("input", {
						"onUpdate:modelValue": r[11] ||= (e) => s.email = e,
						class: "input",
						type: "email"
					}, null, 512), [[I, s.email]])])
				]),
				R("div", Pv, [
					R("h3", null, G(H(C)("rechnungswerk", "Bankverbindung")), 1),
					R("label", Fv, [R("span", null, G(H(C)("rechnungswerk", "Kontoinhaber")), 1), k(R("input", {
						"onUpdate:modelValue": r[12] ||= (e) => s.bankAccountHolder = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, s.bankAccountHolder]])]),
					R("div", Iv, [R("label", Lv, [R("span", null, G(H(C)("rechnungswerk", "IBAN")), 1), k(R("input", {
						"onUpdate:modelValue": r[13] ||= (e) => s.iban = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, s.iban]])]), R("label", Rv, [R("span", null, G(H(C)("rechnungswerk", "BIC")), 1), k(R("input", {
						"onUpdate:modelValue": r[14] ||= (e) => s.bic = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, s.bic]])])]),
					R("label", zv, [R("span", null, G(H(C)("rechnungswerk", "Bank")), 1), k(R("input", {
						"onUpdate:modelValue": r[15] ||= (e) => s.bankName = e,
						class: "input",
						type: "text"
					}, null, 512), [[I, s.bankName]])])
				]),
				R("div", Bv, [
					R("h3", null, G(H(C)("rechnungswerk", "Vorgaben für neue Rechnungen")), 1),
					R("div", Vv, [R("label", Hv, [R("span", null, G(H(C)("rechnungswerk", "Zahlungsziel (Tage)")), 1), k(R("input", {
						"onUpdate:modelValue": r[16] ||= (e) => c.value = e,
						class: "input",
						type: "number",
						min: "0",
						inputmode: "numeric"
					}, null, 512), [[I, c.value]])]), R("label", Uv, [R("span", null, G(H(C)("rechnungswerk", "Standard-Steuersatz")), 1), k(R("select", {
						"onUpdate:modelValue": r[17] ||= (e) => l.value = e,
						class: "input"
					}, [R("option", Wv, G(H(C)("rechnungswerk", "— keine Vorgabe —")), 1), (Z(!0), V(T, null, X(H(wu), (e) => (Z(), V("option", {
						key: e,
						value: String(e)
					}, G(H(Hu)(e)), 9, Gv))), 128))], 512), [[Ce, l.value]])])]),
					R("label", Kv, [R("span", null, G(H(C)("rechnungswerk", "Notiz (intern, nicht auf der Rechnung)")), 1), k(R("textarea", {
						"onUpdate:modelValue": r[18] ||= (e) => s.note = e,
						class: "input",
						rows: "2"
					}, null, 512), [[I, s.note]])])
				]),
				R("div", qv, [J(H(B), { onClick: r[19] ||= (e) => t.$emit("close") }, {
					default: S(() => [K(G(H(C)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), J(H(B), {
					variant: "primary",
					disabled: e.saving || !f.value,
					onClick: h
				}, {
					default: S(() => [K(G(H(C)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : n("", !0);
	}
}), [["__scopeId", "data-v-08ba9aae"]]), Yv = { class: "rw-view" }, Xv = { class: "rw-view__head" }, Zv = { class: "rw-view__actions" }, Qv = {
	key: 2,
	class: "rw-table-wrap"
}, $v = { class: "rw-table" }, ey = ["onClick"], ty = { class: "rw-muted" }, ny = {
	key: 0,
	class: "rw-muted"
}, ry = { class: "rw-col-actions" }, iy = { class: "rw-actions" }, ay = { class: "rw-import" }, oy = { class: "rw-muted" }, sy = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "CustomersView",
	setup(e) {
		let t = kf(), r = D(!1), i = D(null), a = D(null), o = D(null), s = D(!1), c = D(""), l = D(""), u = D(!1), d = L(() => t.customers.filter((e) => e.id !== i.value?.id).map((e) => e.customerNumber.trim().toLowerCase()));
		function f(e, t) {
			l.value = e.message ?? t, console.error("[rechnungswerk] customers:", e);
		}
		Ie(() => {
			t.fetchAll().catch((e) => f(e, C("rechnungswerk", "Laden fehlgeschlagen")));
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
				f(e, C("rechnungswerk", "Speichern fehlgeschlagen"));
			} finally {
				u.value = !1;
			}
		}
		function v(e) {
			o.value = e;
		}
		async function ee() {
			let e = o.value;
			if (o.value = null, e) {
				l.value = "";
				try {
					await t.remove(e.id);
				} catch (e) {
					f(e, C("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, f) => (Z(), V("div", Yv, [
			R("div", Xv, [R("h2", null, G(H(C)("rechnungswerk", "Kunden")), 1), R("div", Zv, [J(H(B), { onClick: h }, {
				icon: S(() => [J(lv, { size: 20 })]),
				default: S(() => [K(" " + G(H(C)("rechnungswerk", "Aus Kontakten importieren")), 1)]),
				_: 1
			}), J(H(B), {
				variant: "primary",
				onClick: p
			}, {
				icon: S(() => [J(Mc, { size: 20 })]),
				default: S(() => [K(" " + G(H(C)("rechnungswerk", "Neuer Kunde")), 1)]),
				_: 1
			})])]),
			l.value ? (Z(), N(H($), {
				key: 0,
				type: "error",
				text: l.value
			}, null, 8, ["text"])) : n("", !0),
			!H(t).loading && H(t).customers.length === 0 ? (Z(), N(H(Rt), {
				key: 1,
				name: H(C)("rechnungswerk", "Noch keine Kunden"),
				description: H(C)("rechnungswerk", "Lege Kunden an oder übernimm sie aus deinen Nextcloud-Kontakten, um sie schnell in Rechnungen auszuwählen.")
			}, {
				icon: S(() => [J(ro, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(t).customers.length > 0 ? (Z(), V("div", Qv, [R("table", $v, [R("thead", null, [R("tr", null, [
				R("th", null, G(H(C)("rechnungswerk", "Kundennr.")), 1),
				R("th", null, G(H(C)("rechnungswerk", "Kunde")), 1),
				R("th", null, G(H(C)("rechnungswerk", "Ort")), 1),
				f[5] ||= R("th", { class: "num" }, null, -1)
			])]), R("tbody", null, [(Z(!0), V(T, null, X(H(t).customers, (e) => (Z(), V("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => m(e)
			}, [
				R("td", ty, G(e.customerNumber), 1),
				R("td", null, [K(G(e.name) + " ", 1), e.contactPerson || e.vatId ? (Z(), V("div", ny, G([e.contactPerson, e.vatId].filter(Boolean).join(" · ")), 1)) : n("", !0)]),
				R("td", null, G([e.postalCode, e.city].filter(Boolean).join(" ")), 1),
				R("td", ry, [R("div", iy, [J(H(B), {
					variant: "tertiary",
					"aria-label": H(C)("rechnungswerk", "Löschen"),
					title: H(C)("rechnungswerk", "Löschen"),
					onClick: q((t) => v(e), ["stop"])
				}, {
					icon: S(() => [J(Nd, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, ey))), 128))])])])) : n("", !0),
			J(Jv, {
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
				name: H(C)("rechnungswerk", "Aus Nextcloud-Kontakten übernehmen"),
				onKeydown: f[2] ||= O((e) => H(Gs)(e, () => s.value = !1), ["esc"]),
				onClose: f[3] ||= (e) => s.value = !1
			}, {
				default: S(() => [R("div", ay, [R("p", oy, G(H(C)("rechnungswerk", "Einmaliger Import als Kopie – danach ist der Kunde unabhängig in RechnungsWerk. Kein automatischer Abgleich.")), 1), J(vf, {
					modelValue: c.value,
					"onUpdate:modelValue": f[1] ||= (e) => c.value = e,
					onSelect: g
				}, null, 8, ["modelValue"])])]),
				_: 1
			}, 8, ["name"])) : n("", !0),
			J(Dp, {
				open: o.value !== null,
				name: H(C)("rechnungswerk", "Kunde löschen"),
				message: o.value ? H(C)("rechnungswerk", "„{name}“ wirklich löschen?", { name: o.value.name }) : "",
				confirmLabel: H(C)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: f[4] ||= (e) => o.value = null,
				onConfirm: ee
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-1eff74a5"]]), cy = {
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
}, ly = ["aria-hidden", "aria-label"], uy = [
	"fill",
	"width",
	"height"
], dy = { key: 0 };
function fy(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", dy, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z" }, null, -1)], 8, uy))], 16, ly);
}
var py = /*#__PURE__*/ Q(cy, [["render", fy]]), my = {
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
}, hy = ["aria-hidden", "aria-label"], gy = [
	"fill",
	"width",
	"height"
], _y = { key: 0 };
function vy(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", _y, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" }, null, -1)], 8, gy))], 16, hy);
}
var yy = /*#__PURE__*/ Q(my, [["render", vy]]), by = {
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
}, xy = ["aria-hidden", "aria-label"], Sy = [
	"fill",
	"width",
	"height"
], Cy = { key: 0 };
function wy(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", Cy, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M2,3H22C23.05,3 24,3.95 24,5V19C24,20.05 23.05,21 22,21H2C0.95,21 0,20.05 0,19V5C0,3.95 0.95,3 2,3M14,6V7H22V6H14M14,8V9H21.5L22,9V8H14M14,10V11H21V10H14M8,13.91C6,13.91 2,15 2,17V18H14V17C14,15 10,13.91 8,13.91M8,6A3,3 0 0,0 5,9A3,3 0 0,0 8,12A3,3 0 0,0 11,9A3,3 0 0,0 8,6Z" }, null, -1)], 8, Sy))], 16, xy);
}
var Ty = /*#__PURE__*/ Q(by, [["render", wy]]), Ey = {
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
}, Dy = ["aria-hidden", "aria-label"], Oy = [
	"fill",
	"width",
	"height"
], ky = { key: 0 };
function Ay(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", ky, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M17.5 15.5C17.5 16.61 16.61 17.5 15.5 17.5S13.5 16.61 13.5 15.5 14.4 13.5 15.5 13.5 17.5 14.4 17.5 15.5M8.5 13.5C7.4 13.5 6.5 14.4 6.5 15.5S7.4 17.5 8.5 17.5 10.5 16.61 10.5 15.5 9.61 13.5 8.5 13.5M23 15V18C23 18.55 22.55 19 22 19H21V20C21 21.11 20.11 22 19 22H5C3.9 22 3 21.11 3 20V19H2C1.45 19 1 18.55 1 18V15C1 14.45 1.45 14 2 14H3C3 10.13 6.13 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2S14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C17.87 7 21 10.13 21 14H22C22.55 14 23 14.45 23 15M21 16H19V14C19 11.24 16.76 9 14 9H10C7.24 9 5 11.24 5 14V16H3V17H5V20H19V17H21V16Z" }, null, -1)], 8, Oy))], 16, Dy);
}
var jy = /*#__PURE__*/ Q(Ey, [["render", Ay]]), My = ["aria-label"], Ny = { class: "rw-subnav__group" }, Py = ["aria-current", "onClick"], Fy = /* @__PURE__ */ W({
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
			"aria-label": e.ariaLabel || H(C)("rechnungswerk", "Bereiche")
		}, [(Z(!0), V(T, null, X(e.groups, (t) => (Z(), V(T, { key: t.label }, [R("div", Ny, G(t.label), 1), (Z(!0), V(T, null, X(t.items, (t) => (Z(), V("button", {
			key: t.key,
			type: "button",
			class: Y(["rw-subnav__item", { "rw-subnav__item--active": e.modelValue === t.key }]),
			"aria-current": e.modelValue === t.key ? "page" : void 0,
			onClick: (e) => n("update:modelValue", t.key)
		}, [(Z(), N(ye(t.icon), { size: 18 })), K(" " + G(t.label), 1)], 10, Py))), 128))], 64))), 128))], 8, My));
	}
});
// node_modules/@nextcloud/vue/dist/functions/dialog/index.mjs
function Iy(e, t = {}, n = {}) {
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
var Ly = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-move\" viewBox=\"0 0 24 24\"><path d=\"M14,18V15H10V11H14V8L19,13M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z\" /></svg>", Ry = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-multiple\" viewBox=\"0 0 24 24\"><path d=\"M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z\" /></svg>", zy = class extends Error {}, By = class {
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
		let { default: e } = await import("./FilePicker-qWi4RBGN-DZzMrH6O.chunk.mjs"), t = await Iy(e, {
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
		if (!Array.isArray(t) || t.length === 0) throw new zy("FilePicker: No nodes selected");
		return t;
	}
	async pick() {
		let e = await this.pickNodes();
		return this.multiSelect ? e.map((e) => e.path) : e[0]?.path ?? "/";
	}
}, Vy = class {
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
				icon: Ry,
				variant: e === 3 ? "primary" : "secondary"
			}), (e === 4 || e === 2) && r.push({
				callback: () => {},
				label: i ? qe("Move to {target}", { target: i }) : qe("Move"),
				icon: Ly,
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
		return new By(this.title, this.multiSelect, this.mimeTypeFilter, this.directoriesAllowed, this.noMenu, this.buttons, this.path, this.filter, this.canPick, this.container, this.disabledNavigation);
	}
};
function Hy(e) {
	return new Vy(e);
}
// src/utils/passwordConfirmation.ts
var Uy = class extends Error {
	constructor() {
		super(C("rechnungswerk", "Die Passwortbestätigung wurde abgebrochen.")), this.name = "PasswordConfirmationCancelled";
	}
};
async function Wy() {
	let e = globalThis.OC?.PasswordConfirmation;
	e?.requirePasswordConfirmation !== void 0 && await new Promise((t, n) => {
		e.requirePasswordConfirmation(t, {}, () => n(new Uy()));
	});
}
// src/api/mcpKeys.ts
var Gy = P("/apps/rechnungswerk/api/v1/mcp/keys"), Ky = {
	async list() {
		return (await Fe.get(Gy)).data;
	},
	async create(e, t) {
		return await Wy(), (await Fe.post(Gy, {
			name: e,
			readOnly: t
		})).data;
	},
	async revoke(e) {
		await Fe.delete(`${Gy}/${e}`);
	}
};
// src/utils/mcpUi.ts
async function qy(e) {
	try {
		await navigator.clipboard.writeText(e), Ge(C("rechnungswerk", "In die Zwischenablage kopiert"));
	} catch {
		kt(C("rechnungswerk", "Kopieren nicht möglich, bitte manuell markieren"));
	}
}
function Jy(e) {
	return e == null ? "" : (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString(M(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
	});
}
// src/components/WerkPlusUnlockLink.vue?vue&type=script&setup=true&lang.ts
var Yy = ["href"], Xy = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "WerkPlusUnlockLink",
	setup(e) {
		let t = Ks().buy;
		return (e, r) => H(t) ? (Z(), V("a", {
			key: 0,
			class: "rw-werkplus-unlock",
			href: H(t),
			target: "_blank",
			rel: "noopener noreferrer"
		}, G(H(C)("rechnungswerk", "Mit WerkPlus freischalten")), 9, Yy)) : n("", !0);
	}
}), [["__scopeId", "data-v-08e4816d"]]), Zy = { class: "mcp-keys" }, Qy = { class: "mcp-keys__hint" }, $y = { class: "mcp-keys__block" }, e2 = {
	class: "mcp-keys__label",
	for: "mcp-keys-url"
}, t2 = { class: "mcp-keys__row" }, n2 = { class: "mcp-keys__subheading" }, r2 = { class: "mcp-keys__row" }, i2 = { class: "mcp-keys__block" }, a2 = {
	class: "mcp-keys__label",
	for: "mcp-keys-name"
}, o2 = { class: "mcp-keys__hint" }, s2 = { class: "mcp-keys__subheading" }, c2 = {
	key: 4,
	class: "mcp-keys__hint"
}, l2 = {
	key: 5,
	class: "mcp-keys__scroll"
}, u2 = { class: "mcp-keys__table" }, d2 = { scope: "col" }, f2 = { scope: "col" }, p2 = { scope: "col" }, m2 = { scope: "col" }, h2 = { class: "hidden-visually" }, g2 = { scope: "row" }, _2 = { class: "mcp-keys__sub" }, v2 = { class: "mcp-keys__sub" }, y2 = {
	key: 0,
	class: "mcp-keys__expired"
}, b2 = { class: "mcp-keys__hint" }, x2 = { class: "mcp-keys__subheading" }, S2 = { class: "mcp-keys__hint" }, C2 = { class: "mcp-keys__code" }, w2 = { class: "mcp-keys__code" }, T2 = { class: "mcp-keys__hint" }, E2 = { key: 0 }, D2 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "McpKeysSettings",
	setup(e) {
		let t = D(null), r = D(!1), i = D(""), a = D(""), o = D(""), s = D(!1), c = D(""), l = D(null), u = L(() => C("rechnungswerk", "DEIN_SCHLÜSSEL")), d = L(() => `claude mcp add --transport http rechnungswerk ${t.value?.url ?? ""} --header "Authorization: Bearer ${u.value}"`), f = L(() => JSON.stringify({ mcpServers: { rechnungswerk: {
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
				t.value = await Ky.list();
			} catch (e) {
				let { status: t, message: n } = p(e);
				i.value = t === 403 && n ? n : C("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}
		async function h() {
			try {
				t.value = await Ky.list();
			} catch {
				kt(C("rechnungswerk", "Die Liste konnte nicht aktualisiert werden."));
			}
		}
		async function g() {
			if (!(r.value || o.value.trim() === "")) {
				r.value = !0, a.value = "";
				try {
					let e = await Ky.create(o.value.trim(), s.value);
					c.value = e.token, o.value = "", s.value = !1, await h();
				} catch (e) {
					let { status: t, message: n } = p(e);
					e instanceof Uy ? a.value = e.message : t !== void 0 && [
						400,
						402,
						403,
						409
					].includes(t) && n ? a.value = n : kt(C("rechnungswerk", "Schlüssel konnte nicht erzeugt werden"));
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
					await Ky.revoke(e.id), l.value = null, await h();
				} catch {
					kt(C("rechnungswerk", "Schlüssel konnte nicht widerrufen werden"));
				} finally {
					r.value = !1;
				}
			}
		}
		return Ie(m), $e(() => {
			c.value = "";
		}), (e, p) => (Z(), V("div", Zy, [
			R("p", Qy, G(H(C)("rechnungswerk", "Ein KI-Werkzeug wie Claude Code oder Cursor arbeitet mit deinem Schlüssel in deinem Namen. Es sieht und darf genau das, was du in RechnungsWerk siehst und darfst. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			i.value ? (Z(), N(H($), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : n("", !0),
			t.value ? (Z(), V(T, { key: 1 }, [
				t.value.licensed ? t.value.enabled ? n("", !0) : (Z(), N(H($), {
					key: 1,
					type: "info",
					text: H(C)("rechnungswerk", "Der KI-Zugriff ist noch nicht eingeschaltet. Bitte deine Administration, ihn in der Verwaltung freizugeben.")
				}, null, 8, ["text"])) : (Z(), N(H($), {
					key: 0,
					type: "info"
				}, {
					default: S(() => [R("p", null, G(H(C)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von KI-Werkzeugen ab.")), 1), J(Xy)]),
					_: 1
				})),
				R("div", $y, [R("label", e2, G(H(C)("rechnungswerk", "Server-Adresse")), 1), R("div", t2, [J(H(ft), {
					id: "mcp-keys-url",
					modelValue: t.value.url,
					labelOutside: !0,
					label: H(C)("rechnungswerk", "Server-Adresse"),
					readonly: ""
				}, null, 8, ["modelValue", "label"]), J(H(B), {
					disabled: t.value.url === "",
					onClick: p[0] ||= (e) => H(qy)(t.value.url)
				}, {
					default: S(() => [K(G(H(C)("rechnungswerk", "Kopieren")), 1)]),
					_: 1
				}, 8, ["disabled"])])]),
				R("h4", n2, G(H(C)("rechnungswerk", "Neuen Schlüssel erzeugen")), 1),
				c.value === "" ? n("", !0) : (Z(), N(H($), {
					key: 2,
					type: "success"
				}, {
					default: S(() => [R("p", null, G(H(C)("rechnungswerk", "Kopiere den Schlüssel jetzt. Er wird nur dieses eine Mal angezeigt.")), 1), R("div", r2, [
						J(H(ft), {
							modelValue: c.value,
							labelOutside: !0,
							label: H(C)("rechnungswerk", "Neuer Schlüssel"),
							readonly: ""
						}, null, 8, ["modelValue", "label"]),
						J(H(B), { onClick: p[1] ||= (e) => H(qy)(c.value) }, {
							default: S(() => [K(G(H(C)("rechnungswerk", "Kopieren")), 1)]),
							_: 1
						}),
						J(H(B), { onClick: p[2] ||= (e) => c.value = "" }, {
							default: S(() => [K(G(H(C)("rechnungswerk", "Schließen")), 1)]),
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
				R("div", i2, [R("label", a2, G(H(C)("rechnungswerk", "Name des Schlüssels")), 1), J(H(ft), {
					id: "mcp-keys-name",
					modelValue: o.value,
					"onUpdate:modelValue": p[3] ||= (e) => o.value = e,
					class: "mcp-keys__name",
					labelOutside: !0,
					label: H(C)("rechnungswerk", "Name des Schlüssels"),
					placeholder: H(C)("rechnungswerk", "z. B. Claude Code auf dem Laptop"),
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
					default: S(() => [K(G(H(C)("rechnungswerk", "Nur lesen")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				R("p", o2, G(H(C)("rechnungswerk", "Das Werkzeug kann dann nichts ändern.")), 1),
				J(H(B), {
					variant: "primary",
					disabled: r.value || o.value.trim() === "",
					onClick: g
				}, {
					default: S(() => [K(G(H(C)("rechnungswerk", "Schlüssel erzeugen")), 1)]),
					_: 1
				}, 8, ["disabled"]),
				R("h4", s2, G(H(C)("rechnungswerk", "Deine Schlüssel")), 1),
				t.value.keys.length === 0 ? (Z(), V("p", c2, G(H(C)("rechnungswerk", "Du hast noch keinen Schlüssel.")), 1)) : (Z(), V("div", l2, [R("table", u2, [R("thead", null, [R("tr", null, [
					R("th", d2, G(H(C)("rechnungswerk", "Name")), 1),
					R("th", f2, G(H(C)("rechnungswerk", "Läuft ab")), 1),
					R("th", p2, G(H(C)("rechnungswerk", "Zuletzt benutzt")), 1),
					R("th", m2, [R("span", h2, G(H(C)("rechnungswerk", "Aktionen")), 1)])
				])]), R("tbody", null, [(Z(!0), V(T, null, X(t.value.keys, (e) => (Z(), V("tr", { key: e.id }, [
					R("th", g2, [
						K(G(e.name) + " ", 1),
						R("span", _2, G(e.readOnly ? H(C)("rechnungswerk", "Nur lesen") : H(C)("rechnungswerk", "Lesen und schreiben")), 1),
						R("span", v2, G(H(C)("rechnungswerk", "Erstellt")) + " " + G(H(Jy)(e.createdAt)), 1)
					]),
					R("td", null, [e.expired ? (Z(), V("span", y2, G(H(C)("rechnungswerk", "Abgelaufen")), 1)) : (Z(), V(T, { key: 1 }, [K(G(H(Jy)(e.expiresAt)), 1)], 64))]),
					R("td", null, G(e.lastUsedAt === null ? H(C)("rechnungswerk", "Noch nie") : H(Jy)(e.lastUsedAt)), 1),
					R("td", null, [J(H(B), {
						disabled: r.value,
						onClick: (t) => l.value = e
					}, {
						default: S(() => [K(G(H(C)("rechnungswerk", "Widerrufen")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])])
				]))), 128))])])])),
				R("p", b2, G(H(C)("rechnungswerk", "Höchstens {count} gültige Schlüssel gleichzeitig.", { count: String(t.value.maxKeys) })) + " " + G(H(C)("rechnungswerk", "Gültigkeit eines neuen Schlüssels in Tagen: {days}", { days: String(t.value.keyDays) })), 1),
				R("h4", x2, G(H(C)("rechnungswerk", "Werkzeug einrichten")), 1),
				R("p", S2, G(H(C)("rechnungswerk", "Ersetze {placeholder} durch den Schlüssel, den du oben erzeugt hast.", { placeholder: u.value })), 1),
				p[7] ||= R("h5", { class: "mcp-keys__tool" }, " Claude Code ", -1),
				R("pre", C2, G(d.value), 1),
				p[8] ||= R("h5", { class: "mcp-keys__tool" }, " Cursor (~/.cursor/mcp.json) ", -1),
				R("pre", w2, G(f.value), 1),
				p[9] ||= R("h5", { class: "mcp-keys__tool" }, " claude.ai ", -1),
				R("p", T2, G(H(C)("rechnungswerk", "claude.ai verbindet sich ohne Schlüssel über die Anmeldung mit deinem Nextcloud-Konto, wenn deine Administration das eingerichtet hat.")), 1)
			], 64)) : n("", !0),
			J(H(Xe), {
				open: l.value !== null,
				name: H(C)("rechnungswerk", "Schlüssel widerrufen?"),
				size: "normal",
				"onUpdate:open": p[6] ||= (e) => l.value = null
			}, {
				actions: S(() => [J(H(B), {
					disabled: r.value,
					onClick: p[5] ||= (e) => l.value = null
				}, {
					default: S(() => [K(G(H(C)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}, 8, ["disabled"]), J(H(B), {
					variant: "error",
					disabled: r.value,
					onClick: _
				}, {
					default: S(() => [K(G(H(C)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				default: S(() => [l.value === null ? n("", !0) : (Z(), V("p", E2, G(H(C)("rechnungswerk", "Schlüssel „{name}“ widerrufen? Werkzeuge mit diesem Schlüssel verlieren sofort den Zugriff.", { name: l.value.name })), 1))]),
				_: 1
			}, 8, ["open", "name"])
		]));
	}
}), [["__scopeId", "data-v-697b0cdb"]]), O2 = { class: "rw-view rw-view--narrow" }, k2 = { class: "rw-mysettings-title" }, A2 = {
	key: 1,
	class: "rw-settingspage"
}, j2 = { class: "rw-settingspage__content" }, M2 = { class: "rw-section" }, N2 = { class: "rw-hint" }, P2 = { class: "rw-form-row" }, F2 = { class: "rw-field" }, I2 = { class: "rw-field" }, L2 = { class: "rw-field" }, R2 = { class: "rw-mysettings-actions" }, z2 = { class: "rw-section" }, B2 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "MyContactView",
	setup(e) {
		let t = D(null), r = D(""), i = D(""), a = D(!1), o = D("ansprechpartner"), s = [{
			label: C("rechnungswerk", "Persönlich"),
			items: [{
				key: "ansprechpartner",
				label: C("rechnungswerk", "Ansprechpartner"),
				icon: Ty
			}, {
				key: "ki",
				label: C("rechnungswerk", "KI-Zugriff"),
				icon: jy
			}]
		}];
		Ie(async () => {
			try {
				t.value = await Dm();
			} catch (e) {
				r.value = e.message ?? C("rechnungswerk", "Laden fehlgeschlagen");
			}
		});
		async function c() {
			r.value = "";
			try {
				let e = await ff();
				t.value = {
					person: e.person,
					phone: e.phone,
					email: e.email
				};
			} catch (e) {
				r.value = e.message ?? C("rechnungswerk", "Nextcloud-Konto konnte nicht geladen werden.");
			}
		}
		async function l() {
			if (t.value) {
				r.value = "", i.value = "", a.value = !0;
				try {
					t.value = await Om(t.value), i.value = C("rechnungswerk", "Gespeichert.");
				} catch (e) {
					r.value = e.message ?? C("rechnungswerk", "Speichern fehlgeschlagen");
				} finally {
					a.value = !1;
				}
			}
		}
		return (e, u) => (Z(), V("div", O2, [
			R("h2", k2, G(H(C)("rechnungswerk", "Einstellungen")), 1),
			r.value ? (Z(), N(H($), {
				key: 0,
				type: "error",
				text: r.value
			}, null, 8, ["text"])) : n("", !0),
			t.value ? (Z(), V("div", A2, [J(Fy, {
				groups: s,
				modelValue: o.value,
				ariaLabel: H(C)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": u[0] ||= (e) => o.value = e
			}, null, 8, ["modelValue", "ariaLabel"]), R("div", j2, [k(R("section", M2, [
				R("h3", null, G(H(C)("rechnungswerk", "Ansprechpartner")), 1),
				R("p", N2, G(H(C)("rechnungswerk", "Diese Kontaktdaten füllen deine neuen Rechnungen automatisch vor (nur für dich). Ohne Angabe greift der zentrale Firmenkontakt. Pro Rechnung bleibt eine Änderung möglich.")), 1),
				i.value ? (Z(), N(H($), {
					key: 0,
					type: "success",
					text: i.value
				}, null, 8, ["text"])) : n("", !0),
				R("div", P2, [
					R("label", F2, [R("span", null, G(H(C)("rechnungswerk", "Name")), 1), k(R("input", {
						"onUpdate:modelValue": u[1] ||= (e) => t.value.person = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, t.value.person]])]),
					R("label", I2, [R("span", null, G(H(C)("rechnungswerk", "Telefon")), 1), k(R("input", {
						"onUpdate:modelValue": u[2] ||= (e) => t.value.phone = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, t.value.phone]])]),
					R("label", L2, [R("span", null, G(H(C)("rechnungswerk", "E-Mail")), 1), k(R("input", {
						"onUpdate:modelValue": u[3] ||= (e) => t.value.email = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[I, t.value.email]])])
				]),
				R("div", R2, [J(H(B), {
					variant: "primary",
					disabled: a.value,
					onClick: l
				}, {
					icon: S(() => [J(py, { size: 20 })]),
					default: S(() => [K(" " + G(H(C)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"]), J(H(B), {
					variant: "tertiary",
					onClick: c
				}, {
					icon: S(() => [J(yy, { size: 20 })]),
					default: S(() => [K(" " + G(H(C)("rechnungswerk", "Aus meinem Nextcloud-Konto übernehmen")), 1)]),
					_: 1
				})])
			], 512), [[y, o.value === "ansprechpartner"]]), k(R("section", z2, [R("h3", null, G(H(C)("rechnungswerk", "KI-Zugriff")), 1), J(D2)], 512), [[y, o.value === "ki"]])])])) : n("", !0)
		]));
	}
}), [["__scopeId", "data-v-214b5472"]]);
// node_modules/@ckpack/vue-color/libs/style-inject.es-746bb8ed.js
function V2(e, t) {
	t === void 0 && (t = {});
	var n = t.insertAt;
	if (e && typeof document < "u") {
		var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
		i.type = "text/css", n === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = e : i.appendChild(document.createTextNode(e));
	}
}
// node_modules/@ckpack/vue-color/libs/utils/compoent.js
var H2 = function(e, t) {
	let { componentPrefix: n = "" } = t || {};
	e.component(`${n}${this.name}`, this);
}, U2 = {}, W2 = {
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
		return { "background-image": `url(${K2(this.white, this.grey, this.size)})` };
	} }
};
function G2(e, t, n) {
	if (typeof document > "u") return null;
	let r = document.createElement("canvas");
	r.width = r.height = n * 2;
	let i = r.getContext("2d");
	return i ? (i.fillStyle = e, i.fillRect(0, 0, r.width, r.height), i.fillStyle = t, i.fillRect(0, 0, n, n), i.translate(n, n), i.fillRect(0, 0, n, n), r.toDataURL()) : null;
}
function K2(e, t, n) {
	let r = `${e},${t},${n}`;
	if (U2[r]) return U2[r];
	let i = G2(e, t, n);
	return U2[r] = i, i;
}
V2(".vc-checkerboard{background-size:contain;bottom:0;left:0;position:absolute;right:0;top:0}"), W2.render = function(e, t, n, r, i, a) {
	return Z(), V("div", {
		class: "vc-checkerboard",
		style: Ct(a.bgStyle)
	}, null, 4);
}, W2.__file = "src/components/checkboard/checkboard.vue", W2.install = H2;
// node_modules/@ckpack/vue-color/libs/components/alpha/index.js
var q2 = {
	name: "Alpha",
	components: { Checkboard: W2 },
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
}, J2 = { class: "vc-alpha" }, Y2 = { class: "vc-alpha-checkboard-wrap" }, X2 = [/* @__PURE__ */ R("div", { class: "vc-alpha-picker" }, null, -1)];
V2(".vc-alpha,.vc-alpha-checkboard-wrap{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-checkboard-wrap{overflow:hidden}.vc-alpha-gradient{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-container{cursor:pointer;height:100%;margin:0 3px;position:relative;z-index:2}.vc-alpha-pointer{position:absolute;z-index:2}.vc-alpha-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), q2.render = function(e, t, n, r, i, a) {
	let o = u("Checkboard");
	return Z(), V("div", J2, [
		R("div", Y2, [J(o)]),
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
		}, X2, 4)], 544)
	]);
}, q2.__file = "src/components/alpha/alpha.vue", q2.install = H2;
// node_modules/@ctrl/tinycolor/dist/module/util.js
function Z2(e, t) {
	$2(e) && (e = "100%");
	var n = e4(e);
	return e = t === 360 ? e : Math.min(t, Math.max(0, parseFloat(e))), n && (e = parseInt(String(e * t), 10) / 100), Math.abs(e - t) < 1e-6 ? 1 : (e = t === 360 ? (e < 0 ? e % t + t : e % t) / parseFloat(String(t)) : e % t / parseFloat(String(t)), e);
}
function Q2(e) {
	return Math.min(1, Math.max(0, e));
}
function $2(e) {
	return typeof e == "string" && e.indexOf(".") !== -1 && parseFloat(e) === 1;
}
function e4(e) {
	return typeof e == "string" && e.indexOf("%") !== -1;
}
function t4(e) {
	return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e;
}
function n4(e) {
	return e <= 1 ? `${Number(e) * 100}%` : e;
}
function r4(e) {
	return e.length === 1 ? "0" + e : String(e);
}
// node_modules/@ctrl/tinycolor/dist/module/conversion.js
function i4(e, t, n) {
	return {
		r: Z2(e, 255) * 255,
		g: Z2(t, 255) * 255,
		b: Z2(n, 255) * 255
	};
}
function a4(e, t, n) {
	e = Z2(e, 255), t = Z2(t, 255), n = Z2(n, 255);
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
function o4(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * (6 * n) : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function s4(e, t, n) {
	var r, i, a;
	if (e = Z2(e, 360), t = Z2(t, 100), n = Z2(n, 100), t === 0) i = n, a = n, r = n;
	else {
		var o = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - o;
		r = o4(s, o, e + 1 / 3), i = o4(s, o, e), a = o4(s, o, e - 1 / 3);
	}
	return {
		r: r * 255,
		g: i * 255,
		b: a * 255
	};
}
function c4(e, t, n) {
	e = Z2(e, 255), t = Z2(t, 255), n = Z2(n, 255);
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
function l4(e, t, n) {
	e = Z2(e, 360) * 6, t = Z2(t, 100), n = Z2(n, 100);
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
function u4(e, t, n, r) {
	var i = [
		r4(Math.round(e).toString(16)),
		r4(Math.round(t).toString(16)),
		r4(Math.round(n).toString(16))
	];
	return r && i[0].startsWith(i[0].charAt(1)) && i[1].startsWith(i[1].charAt(1)) && i[2].startsWith(i[2].charAt(1)) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) : i.join("");
}
function d4(e, t, n, r, i) {
	var a = [
		r4(Math.round(e).toString(16)),
		r4(Math.round(t).toString(16)),
		r4(Math.round(n).toString(16)),
		r4(f4(r))
	];
	return i && a[0].startsWith(a[0].charAt(1)) && a[1].startsWith(a[1].charAt(1)) && a[2].startsWith(a[2].charAt(1)) && a[3].startsWith(a[3].charAt(1)) ? a[0].charAt(0) + a[1].charAt(0) + a[2].charAt(0) + a[3].charAt(0) : a.join("");
}
function f4(e) {
	return Math.round(parseFloat(e) * 255).toString(16);
}
function p4(e) {
	return m4(e) / 255;
}
function m4(e) {
	return parseInt(e, 16);
}
function h4(e) {
	return {
		r: e >> 16,
		g: (e & 65280) >> 8,
		b: e & 255
	};
}
// node_modules/@ctrl/tinycolor/dist/module/css-color-names.js
var g4 = {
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
function _4(e) {
	var t = {
		r: 0,
		g: 0,
		b: 0
	}, n = 1, r = null, i = null, a = null, o = !1, s = !1;
	return typeof e == "string" && (e = S4(e)), typeof e == "object" && (C4(e.r) && C4(e.g) && C4(e.b) ? (t = i4(e.r, e.g, e.b), o = !0, s = String(e.r).substr(-1) === "%" ? "prgb" : "rgb") : C4(e.h) && C4(e.s) && C4(e.v) ? (r = n4(e.s), i = n4(e.v), t = l4(e.h, r, i), o = !0, s = "hsv") : C4(e.h) && C4(e.s) && C4(e.l) && (r = n4(e.s), a = n4(e.l), t = s4(e.h, r, a), o = !0, s = "hsl"), Object.prototype.hasOwnProperty.call(e, "a") && (n = e.a)), n = t4(n), {
		ok: o,
		format: e.format || s,
		r: Math.min(255, Math.max(t.r, 0)),
		g: Math.min(255, Math.max(t.g, 0)),
		b: Math.min(255, Math.max(t.b, 0)),
		a: n
	};
}
var v4 = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)", y4 = `[\\s|\\(]+(${v4})[,|\\s]+(${v4})[,|\\s]+(${v4})\\s*\\)?`, b4 = `[\\s|\\(]+(${v4})[,|\\s]+(${v4})[,|\\s]+(${v4})[,|\\s]+(${v4})\\s*\\)?`, x4 = {
	CSS_UNIT: new RegExp(v4),
	rgb: RegExp("rgb" + y4),
	rgba: RegExp("rgba" + b4),
	hsl: RegExp("hsl" + y4),
	hsla: RegExp("hsla" + b4),
	hsv: RegExp("hsv" + y4),
	hsva: RegExp("hsva" + b4),
	hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
	hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
};
function S4(e) {
	if (e = e.trim().toLowerCase(), e.length === 0) return !1;
	var t = !1;
	if (g4[e]) e = g4[e], t = !0;
	else if (e === "transparent") return {
		r: 0,
		g: 0,
		b: 0,
		a: 0,
		format: "name"
	};
	var n = x4.rgb.exec(e);
	return n ? {
		r: n[1],
		g: n[2],
		b: n[3]
	} : (n = x4.rgba.exec(e), n ? {
		r: n[1],
		g: n[2],
		b: n[3],
		a: n[4]
	} : (n = x4.hsl.exec(e), n ? {
		h: n[1],
		s: n[2],
		l: n[3]
	} : (n = x4.hsla.exec(e), n ? {
		h: n[1],
		s: n[2],
		l: n[3],
		a: n[4]
	} : (n = x4.hsv.exec(e), n ? {
		h: n[1],
		s: n[2],
		v: n[3]
	} : (n = x4.hsva.exec(e), n ? {
		h: n[1],
		s: n[2],
		v: n[3],
		a: n[4]
	} : (n = x4.hex8.exec(e), n ? {
		r: m4(n[1]),
		g: m4(n[2]),
		b: m4(n[3]),
		a: p4(n[4]),
		format: t ? "name" : "hex8"
	} : (n = x4.hex6.exec(e), n ? {
		r: m4(n[1]),
		g: m4(n[2]),
		b: m4(n[3]),
		format: t ? "name" : "hex"
	} : (n = x4.hex4.exec(e), n ? {
		r: m4(n[1] + n[1]),
		g: m4(n[2] + n[2]),
		b: m4(n[3] + n[3]),
		a: p4(n[4] + n[4]),
		format: t ? "name" : "hex8"
	} : (n = x4.hex3.exec(e), n ? {
		r: m4(n[1] + n[1]),
		g: m4(n[2] + n[2]),
		b: m4(n[3] + n[3]),
		format: t ? "name" : "hex"
	} : !1)))))))));
}
function C4(e) {
	return !!x4.CSS_UNIT.exec(String(e));
}
// node_modules/@ctrl/tinycolor/dist/module/index.js
var w4 = function() {
	function e(t, n) {
		if (t === void 0 && (t = ""), n === void 0 && (n = {}), t instanceof e) return t;
		typeof t == "number" && (t = h4(t)), this.originalInput = t;
		var r = _4(t);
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
		return this.a = t4(e), this.roundA = Math.round(100 * this.a) / 100, this;
	}, e.prototype.isMonochrome = function() {
		return this.toHsl().s === 0;
	}, e.prototype.toHsv = function() {
		var e = c4(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			v: e.v,
			a: this.a
		};
	}, e.prototype.toHsvString = function() {
		var e = c4(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.v * 100);
		return this.a === 1 ? `hsv(${t}, ${n}%, ${r}%)` : `hsva(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHsl = function() {
		var e = a4(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			l: e.l,
			a: this.a
		};
	}, e.prototype.toHslString = function() {
		var e = a4(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.l * 100);
		return this.a === 1 ? `hsl(${t}, ${n}%, ${r}%)` : `hsla(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHex = function(e) {
		return e === void 0 && (e = !1), u4(this.r, this.g, this.b, e);
	}, e.prototype.toHexString = function(e) {
		return e === void 0 && (e = !1), "#" + this.toHex(e);
	}, e.prototype.toHex8 = function(e) {
		return e === void 0 && (e = !1), d4(this.r, this.g, this.b, this.a, e);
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
			return `${Math.round(Z2(e, 255) * 100)}%`;
		};
		return {
			r: e(this.r),
			g: e(this.g),
			b: e(this.b),
			a: this.a
		};
	}, e.prototype.toPercentageRgbString = function() {
		var e = function(e) {
			return Math.round(Z2(e, 255) * 100);
		};
		return this.a === 1 ? `rgb(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%)` : `rgba(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%, ${this.roundA})`;
	}, e.prototype.toName = function() {
		if (this.a === 0) return "transparent";
		if (this.a < 1) return !1;
		for (var e = "#" + u4(this.r, this.g, this.b, !1), t = 0, n = Object.entries(g4); t < n.length; t++) {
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
		return n.l += t / 100, n.l = Q2(n.l), new e(n);
	}, e.prototype.brighten = function(t) {
		t === void 0 && (t = 10);
		var n = this.toRgb();
		return n.r = Math.max(0, Math.min(255, n.r - Math.round(255 * -(t / 100)))), n.g = Math.max(0, Math.min(255, n.g - Math.round(255 * -(t / 100)))), n.b = Math.max(0, Math.min(255, n.b - Math.round(255 * -(t / 100)))), new e(n);
	}, e.prototype.darken = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.l -= t / 100, n.l = Q2(n.l), new e(n);
	}, e.prototype.tint = function(e) {
		return e === void 0 && (e = 10), this.mix("white", e);
	}, e.prototype.shade = function(e) {
		return e === void 0 && (e = 10), this.mix("black", e);
	}, e.prototype.desaturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s -= t / 100, n.s = Q2(n.s), new e(n);
	}, e.prototype.saturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s += t / 100, n.s = Q2(n.s), new e(n);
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
function T4(...e) {
	return new w4(...e);
}
function E4(e, t) {
	let n = e && e.a, r;
	r = e && e.hsl ? T4(e.hsl) : e && e.hex && e.hex.length > 0 ? T4(e.hex) : e && e.hsv ? T4(e.hsv) : e && e.rgba ? T4(e.rgba) : e && e.rgb ? T4(e.rgb) : T4(e), r && (r._a === void 0 || r._a === null) && r.setAlpha(n || r.getAlpha());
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
var D4 = {
	model: {
		prop: "modelValue",
		event: "update:modelValue"
	},
	props: ["modelValue"],
	data() {
		return { val: E4(this.modelValue) };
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
		this.val = E4(e);
	} },
	methods: {
		colorChange(e, t) {
			this.oldHue = this.colors.hsl.h, this.colors = E4(e, t || this.oldHue);
		},
		isValidHex(e) {
			return T4(e).isValid;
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
			return T4(e).getAlpha() === 0;
		}
	}
}, O4 = {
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
}, k4 = { class: "vc-editable-input" }, A4 = ["aria-labelledby"], j4 = ["id", "for"], M4 = { class: "vc-input__desc" };
V2(".vc-editable-input{position:relative}.vc-input__input{border:0;outline:none;padding:0}.vc-input__label{text-transform:capitalize}"), O4.render = function(e, t, n, r, i, a) {
	return Z(), V("div", k4, [
		k(R("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => a.val = e,
			"aria-labelledby": a.labelId,
			class: "vc-input__input",
			onKeydown: t[1] ||= (...e) => a.handleKeyDown && a.handleKeyDown(...e),
			onInput: t[2] ||= (...e) => a.update && a.update(...e)
		}, null, 40, A4), [[I, a.val]]),
		R("span", {
			id: a.labelId,
			for: n.label,
			class: "vc-input__label"
		}, G(a.labelSpanText), 9, j4),
		R("span", M4, G(n.desc), 1)
	]);
}, O4.__file = "src/components/editable-input/editable-input.vue", O4.install = H2;
// node_modules/@ckpack/vue-color/libs/utils/utils.js
function N4(e, t, n) {
	return t < n ? e < t ? t : e > n ? n : e : e < n ? n : e > t ? t : e;
}
// node_modules/@ckpack/vue-color/libs/components/saturation/index.js
var P4 = {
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
			let r = n.clientWidth, i = n.clientHeight, a = n.getBoundingClientRect().left + window.pageXOffset, o = n.getBoundingClientRect().top + window.pageYOffset, s = e.pageX || (e.touches ? e.touches[0].pageX : 0), c = e.pageY || (e.touches ? e.touches[0].pageY : 0), l = N4(s - a, 0, r), u = N4(c - o, 0, i), d = l / r, f = N4(-(u / i) + 1, 0, 1);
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
}, F4 = /*#__PURE__*/ R("div", { class: "vc-saturation--white" }, null, -1), I4 = /*#__PURE__*/ R("div", { class: "vc-saturation--black" }, null, -1), L4 = [/* @__PURE__ */ R("div", { class: "vc-saturation-circle" }, null, -1)];
V2(".vc-saturation,.vc-saturation--black,.vc-saturation--white{bottom:0;cursor:pointer;left:0;position:absolute;right:0;top:0}.vc-saturation--white{background:linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.vc-saturation--black{background:linear-gradient(0deg,#000,transparent)}.vc-saturation-pointer{cursor:pointer;position:absolute}.vc-saturation-circle{border-radius:50%;box-shadow:0 0 0 1.5px #fff,inset 0 0 1px 1px rgba(0,0,0,.3),0 0 1px 2px rgba(0,0,0,.4);cursor:head;height:4px;transform:translate(-2px,-2px);width:4px}"), P4.render = function(e, t, n, r, i, a) {
	return Z(), V("div", {
		ref: "container",
		class: "vc-saturation",
		style: Ct({ background: a.bgColor }),
		onMousedown: t[0] ||= (...e) => a.handleMouseDown && a.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => a.handleChange && a.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => a.handleChange && a.handleChange(...e)
	}, [
		F4,
		I4,
		R("div", {
			class: "vc-saturation-pointer",
			style: Ct({
				top: a.pointerTop,
				left: a.pointerLeft
			})
		}, L4, 4)
	], 36);
}, P4.__file = "src/components/saturation/saturation.vue", P4.install = H2;
// node_modules/@ckpack/vue-color/libs/components/hue/index.js
var R4 = {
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
}, z4 = ["aria-valuenow"], B4 = [/* @__PURE__ */ R("div", { class: "vc-hue-picker" }, null, -1)];
V2(".vc-hue{border-radius:2px;bottom:0;left:0;position:absolute;right:0;top:0}.vc-hue--horizontal{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue--vertical{background:linear-gradient(0deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue-container{cursor:pointer;height:100%;margin:0 2px;position:relative}.vc-hue-pointer{position:absolute;z-index:2}.vc-hue-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), R4.render = function(e, t, n, r, i, a) {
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
	}, B4, 4)], 40, z4)], 2);
}, R4.__file = "src/components/hue/hue.vue", R4.install = H2;
// node_modules/@ckpack/vue-color/libs/components/chrome/index.js
var V4 = {
	name: "Chrome",
	components: {
		Saturation: P4,
		Hue: R4,
		Alpha: q2,
		EdIn: O4,
		Checkboard: W2
	},
	mixins: [D4],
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
}, H4 = { class: "vc-chrome-saturation-wrap" }, U4 = { class: "vc-chrome-body" }, W4 = { class: "vc-chrome-controls" }, G4 = { class: "vc-chrome-color-wrap" }, K4 = ["aria-label"], q4 = { class: "vc-chrome-sliders" }, J4 = { class: "vc-chrome-hue-wrap" }, Y4 = {
	key: 0,
	class: "vc-chrome-alpha-wrap"
}, X4 = {
	key: 0,
	class: "vc-chrome-fields-wrap"
}, Z4 = { class: "vc-chrome-fields" }, Q4 = { class: "vc-chrome-field" }, $4 = { class: "vc-chrome-fields" }, e3 = { class: "vc-chrome-field" }, t3 = { class: "vc-chrome-field" }, n3 = { class: "vc-chrome-field" }, r3 = {
	key: 0,
	class: "vc-chrome-field"
}, i3 = { class: "vc-chrome-fields" }, a3 = { class: "vc-chrome-field" }, o3 = { class: "vc-chrome-field" }, s3 = { class: "vc-chrome-field" }, c3 = {
	key: 0,
	class: "vc-chrome-field"
}, l3 = { class: "vc-chrome-toggle-icon" }, u3 = [/* @__PURE__ */ R("path", {
	fill: "#333",
	d: "M12,18.17L8.83,15L7.42,16.41L12,21L16.59,16.41L15.17,15M12,5.83L15.17,9L16.58,7.59L12,3L7.41,7.59L8.83,9L12,5.83Z"
}, null, -1)], d3 = { class: "vc-chrome-toggle-icon-highlight" };
// node_modules/@nextcloud/vue/dist/chunks/colors.mjs
V2(".vc-chrome{background:#fff;background-color:#fff;border-radius:2px;box-shadow:0 0 2px rgba(0,0,0,.3),0 4px 8px rgba(0,0,0,.3);box-sizing:initial;font-family:Menlo;width:225px}.vc-chrome-controls{display:flex}.vc-chrome-color-wrap{position:relative;width:36px}.vc-chrome-active-color{border-radius:15px;height:30px;overflow:hidden;position:relative;width:30px;z-index:1}.vc-chrome-color-wrap .vc-checkerboard{background-size:auto;border-radius:15px;height:30px;width:30px}.vc-chrome-sliders{flex:1}.vc-chrome-fields-wrap{display:flex;padding-top:16px}.vc-chrome-fields{display:flex;flex:1;margin-left:-6px}.vc-chrome-field{padding-left:6px;width:100%}.vc-chrome-toggle-btn{position:relative;text-align:right;width:32px}.vc-chrome-toggle-icon{cursor:pointer;margin-right:-4px;margin-top:12px;position:relative;z-index:2}.vc-chrome-toggle-icon-highlight{background:#eee;border-radius:4px;height:28px;left:12px;position:absolute;top:10px;width:24px}.vc-chrome-hue-wrap{margin-bottom:8px}.vc-chrome-alpha-wrap,.vc-chrome-hue-wrap{height:10px;position:relative}.vc-chrome-alpha-wrap .vc-alpha-gradient,.vc-chrome-hue-wrap .vc-hue{border-radius:2px}.vc-chrome-alpha-wrap .vc-alpha-picker,.vc-chrome-hue-wrap .vc-hue-picker{background-color:#f8f8f8;border-radius:6px;box-shadow:0 1px 4px 0 rgba(0,0,0,.37);height:12px;transform:translate(-6px,-2px);width:12px}.vc-chrome-body{background-color:#fff;padding:16px 16px 12px}.vc-chrome-saturation-wrap{border-radius:2px 2px 0 0;overflow:hidden;padding-bottom:55%;position:relative;width:100%}.vc-chrome-saturation-wrap .vc-saturation-circle{height:12px;width:12px}.vc-chrome-fields .vc-input__input{border:none;border-radius:2px;box-shadow:inset 0 0 0 1px #dadada;color:#333;font-size:11px;height:21px;text-align:center;width:100%}.vc-chrome-fields .vc-input__label{color:#969696;display:block;font-size:11px;line-height:11px;margin-top:12px;text-align:center;text-transform:uppercase}.vc-chrome__disable-alpha .vc-chrome-active-color{height:18px;width:18px}.vc-chrome__disable-alpha .vc-chrome-color-wrap{width:30px}.vc-chrome__disable-alpha .vc-chrome-hue-wrap{margin-bottom:4px;margin-top:4px}"), V4.render = function(e, t, r, i, a, o) {
	let s = u("Saturation"), c = u("Checkboard"), l = u("Hue"), d = u("Alpha"), f = u("EdIn");
	return Z(), V("div", {
		role: "application",
		"aria-label": "Chrome color picker",
		class: Y(["vc-chrome", [r.disableAlpha ? "vc-chrome__disable-alpha" : ""]])
	}, [R("div", H4, [J(s, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), R("div", U4, [R("div", W4, [R("div", G4, [R("div", {
		"aria-label": `current color is ${e.colors.hex}`,
		class: "vc-chrome-active-color",
		style: Ct({ background: o.activeColor })
	}, null, 12, K4), r.disableAlpha ? n("v-if", !0) : (Z(), N(c, { key: 0 }))]), R("div", q4, [R("div", J4, [J(l, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), r.disableAlpha ? n("v-if", !0) : (Z(), V("div", Y4, [J(d, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]))])]), r.disableFields ? n("v-if", !0) : (Z(), V("div", X4, [
		k(R("div", Z4, [n(" hex "), R("div", Q4, [o.hasAlpha ? n("v-if", !0) : (Z(), N(f, {
			key: 0,
			label: "hex",
			value: e.colors.hex,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])), o.hasAlpha ? (Z(), N(f, {
			key: 1,
			label: "hex",
			value: e.colors.hex8,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])) : n("v-if", !0)])], 512), [[y, a.fieldsIndex === "hex"]]),
		k(R("div", $4, [
			n(" rgba "),
			R("div", e3, [J(f, {
				label: "r",
				value: e.colors.rgba.r,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			R("div", t3, [J(f, {
				label: "g",
				value: e.colors.rgba.g,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			R("div", n3, [J(f, {
				label: "b",
				value: e.colors.rgba.b,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? n("v-if", !0) : (Z(), V("div", r3, [J(f, {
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
		], 512), [[y, ["rgb", "rgba"].includes(a.fieldsIndex)]]),
		k(R("div", i3, [
			n(" hsla "),
			R("div", a3, [J(f, {
				label: "h",
				value: o.hsl.h,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			R("div", o3, [J(f, {
				label: "s",
				value: o.hsl.s,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			R("div", s3, [J(f, {
				label: "l",
				value: o.hsl.l,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? n("v-if", !0) : (Z(), V("div", c3, [J(f, {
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
		], 512), [[y, ["hsl", "hsla"].includes(a.fieldsIndex)]]),
		n(" btn "),
		R("div", {
			class: "vc-chrome-toggle-btn",
			role: "button",
			"aria-label": "Change another color definition",
			onClick: t[3] ||= (...e) => o.toggleViews && o.toggleViews(...e)
		}, [R("div", l3, [(Z(), V("svg", {
			style: {
				width: "24px",
				height: "24px"
			},
			viewBox: "0 0 24 24",
			onMouseover: t[0] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseenter: t[1] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseout: t[2] ||= (...e) => o.hideHighlight && o.hideHighlight(...e)
		}, u3, 32))]), k(R("div", d3, null, 512), [[y, a.highlight]])]),
		n(" btn ")
	]))])], 2);
}, V4.__file = "src/components/chrome/chrome.vue", V4.install = H2, pe(ze);
var f3 = class {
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
}, p3 = new f3(182, 70, 157, e("Purple")), m3 = new f3(221, 203, 85, e("Gold")), h3 = new f3(0, 130, 201, e("Nextcloud blue")), g3 = new f3(0, 0, 0, e("Black")), _3 = new f3(255, 255, 255, e("White")), v3 = [
	p3,
	new f3(191, 103, 139, e("Rosy brown")),
	new f3(201, 136, 121, e("Feldspar")),
	new f3(211, 169, 103, e("Whiskey")),
	m3,
	new f3(165, 184, 114, e("Olivine")),
	new f3(110, 166, 143, e("Acapulco")),
	new f3(55, 148, 172, e("Boston Blue")),
	h3,
	new f3(45, 115, 190, e("Mariner")),
	new f3(91, 100, 179, e("Blue Violet")),
	new f3(136, 85, 168, e("Deluge"))
];
// node_modules/@nextcloud/vue/dist/chunks/NcColorPicker.mjs
pe(Ke);
var y3 = ["aria-label"], b3 = {
	key: 0,
	class: "color-picker__simple"
}, x3 = [
	"aria-label",
	"name",
	"checked",
	"onClick"
], S3 = ["title"], C3 = [
	"aria-label",
	"name",
	"checked"
], w3 = {
	key: 0,
	class: "color-picker__navigation"
}, T3 = /* @__PURE__ */ Ye(/* @__PURE__ */ W({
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
		let o = i(t, "modelValue"), s = i(t, "open"), l = t, u = a, d = /^#([a-f0-9]{3}|[a-f0-9]{6})$/i, f = re(), p = D(!1), m = L(() => {
			let t = l.palette;
			for (let e of t) if (typeof e == "string" && !e.match(d) || typeof e == "object" && !e.color?.match(d)) {
				r.error("[NcColorPicker] Invalid palette passed", { color: e }), t = [];
				break;
			}
			return t.length === 0 && (t = l.clearable ? [
				...v3,
				g3,
				_3
			] : [...v3]), t.map((t) => ({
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
			return ee(e) > .5 ? g3.color : _3.color;
		}
		function ee(e) {
			let [t, n, r] = te(e);
			return (.2126 * t + .7152 * n + .0722 * r) / 255;
		}
		function te(e) {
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
			trigger: S((e) => [F(r.$slots, "default", pt(ht(e)), void 0, !0)]),
			default: S((r) => [R("div", {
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
				default: S(() => [p.value ? (Z(), N(H(V4), {
					key: 1,
					class: "color-picker__advanced",
					disableAlpha: "",
					disableFields: !t.advancedFields,
					modelValue: o.value ?? "#000000",
					"onUpdate:modelValue": _
				}, null, 8, ["disableFields", "modelValue"])) : (Z(), V("div", b3, [(Z(!0), V(T, null, X(m.value, ({ color: e, name: t }, r) => (Z(), V("label", {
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
				}, null, 8, x3)], 6))), 128)), t.clearable ? (Z(), V("label", {
					key: 0,
					class: "color-picker__clear",
					title: H(e)("No color")
				}, [J(H(jt), {
					size: o.value ? 28 : 34,
					path: H(E)
				}, null, 8, ["size", "path"]), R("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": H(e)("No color"),
					name: `color-picker-${H(f)}`,
					checked: !o.value,
					onClick: i[0] ||= (e) => o.value = void 0
				}, null, 8, C3)], 8, S3)) : n("", !0)]))]),
				_: 1
			}), t.paletteOnly ? n("", !0) : (Z(), V("div", w3, [p.value ? (Z(), N(H(B), {
				key: 0,
				"aria-label": H(e)("Back"),
				title: H(e)("Back"),
				variant: "tertiary",
				onClick: i[1] ||= (e) => p.value = !1
			}, {
				icon: S(() => [J(H(jt), {
					directional: "",
					path: H(b)
				}, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])) : (Z(), N(H(B), {
				key: 1,
				"aria-label": H(e)("More options"),
				title: H(e)("More options"),
				variant: "tertiary",
				onClick: i[2] ||= (e) => p.value = !0
			}, {
				icon: S(() => [J(H(jt), { path: H(ie) }, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])), J(H(B), {
				variant: "primary",
				onClick: (e) => h(r.hide)
			}, {
				default: S(() => [K(G(H(e)("Choose")), 1)]),
				_: 1
			}, 8, ["onClick"])]))], 10, y3)]),
			_: 3
		}, 8, ["shown", "container"]));
	}
}), [["__scopeId", "data-v-fab7cffe"]]);
// src/utils/infoFields.ts
function E3(e, t, n) {
	let r = e.filter((e) => e !== t);
	return n ? r : [...r, t];
}
// node_modules/vue-material-design-icons/OfficeBuilding.vue
var D3 = {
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
}, O3 = ["aria-hidden", "aria-label"], k3 = [
	"fill",
	"width",
	"height"
], A3 = { key: 0 };
function j3(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", A3, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M5,3V21H11V17.5H13V21H19V3H5M7,5H9V7H7V5M11,5H13V7H11V5M15,5H17V7H15V5M7,9H9V11H7V9M11,9H13V11H11V9M15,9H17V11H15V9M7,13H9V15H7V13M11,13H13V15H11V13M15,13H17V15H15V13M7,17H9V19H7V17M15,17H17V19H15V17Z" }, null, -1)], 8, k3))], 16, O3);
}
var M3 = /*#__PURE__*/ Q(D3, [["render", j3]]), N3 = {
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
}, P3 = ["aria-hidden", "aria-label"], F3 = [
	"fill",
	"width",
	"height"
], I3 = { key: 0 };
function L3(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", I3, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M11.5,1L2,6V8H21V6M16,10V17H19V10M2,22H21V19H2M10,10V17H13V10M4,10V17H7V10H4Z" }, null, -1)], 8, F3))], 16, P3);
}
var R3 = /*#__PURE__*/ Q(N3, [["render", L3]]), z3 = {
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
}, B3 = ["aria-hidden", "aria-label"], V3 = [
	"fill",
	"width",
	"height"
], H3 = { key: 0 };
function U3(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", H3, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z" }, null, -1)], 8, V3))], 16, B3);
}
var W3 = /*#__PURE__*/ Q(z3, [["render", U3]]), G3 = {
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
}, K3 = ["aria-hidden", "aria-label"], q3 = [
	"fill",
	"width",
	"height"
], J3 = { key: 0 };
function Y3(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", J3, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M19.7 12.9L14 18.6H11.7V16.3L17.4 10.6L19.7 12.9M23.1 12.1C23.1 12.4 22.8 12.7 22.5 13L20 15.5L19.1 14.6L21.7 12L21.1 11.4L20.4 12.1L18.1 9.8L20.3 7.7C20.5 7.5 20.9 7.5 21.2 7.7L22.6 9.1C22.8 9.3 22.8 9.7 22.6 10C22.4 10.2 22.2 10.4 22.2 10.6C22.2 10.8 22.4 11 22.6 11.2C22.9 11.5 23.2 11.8 23.1 12.1M3 20V4H10V9H15V10.5L17 8.5V8L11 2H3C1.9 2 1 2.9 1 4V20C1 21.1 1.9 22 3 22H15C16.1 22 17 21.1 17 20H3M11 17.1C10.8 17.1 10.6 17.2 10.5 17.2L10 15H8.5L6.4 16.7L7 14H5.5L4.5 19H6L8.9 16.4L9.5 18.7H10.5L11 18.6V17.1Z" }, null, -1)], 8, q3))], 16, K3);
}
var X3 = /*#__PURE__*/ Q(G3, [["render", Y3]]), Z3 = {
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
}, Q3 = ["aria-hidden", "aria-label"], $3 = [
	"fill",
	"width",
	"height"
], e6 = { key: 0 };
function t6(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", e6, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z" }, null, -1)], 8, $3))], 16, Q3);
}
var n6 = /*#__PURE__*/ Q(Z3, [["render", t6]]), r6 = {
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
}, i6 = ["aria-hidden", "aria-label"], a6 = [
	"fill",
	"width",
	"height"
], o6 = { key: 0 };
function s6(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", o6, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M18.5,3.5L3.5,18.5L5.5,20.5L20.5,5.5M7,4A3,3 0 0,0 4,7A3,3 0 0,0 7,10A3,3 0 0,0 10,7A3,3 0 0,0 7,4M17,14A3,3 0 0,0 14,17A3,3 0 0,0 17,20A3,3 0 0,0 20,17A3,3 0 0,0 17,14Z" }, null, -1)], 8, a6))], 16, i6);
}
var c6 = /*#__PURE__*/ Q(r6, [["render", s6]]), l6 = {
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
}, u6 = ["aria-hidden", "aria-label"], d6 = [
	"fill",
	"width",
	"height"
], f6 = { key: 0 };
function p6(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", f6, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M20,8H4V6H20M20,18H4V12H20M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, d6))], 16, u6);
}
var m6 = /*#__PURE__*/ Q(l6, [["render", p6]]), h6 = {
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
}, g6 = ["aria-hidden", "aria-label"], _6 = [
	"fill",
	"width",
	"height"
], v6 = { key: 0 };
function y6(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", v6, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M22 6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6M20 6L12 11L4 6H20M20 18H4V8L12 13L20 8V18Z" }, null, -1)], 8, _6))], 16, g6);
}
var b6 = /*#__PURE__*/ Q(h6, [["render", y6]]), x6 = {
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
}, S6 = ["aria-hidden", "aria-label"], C6 = [
	"fill",
	"width",
	"height"
], w6 = { key: 0 };
function T6(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", w6, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z" }, null, -1)], 8, C6))], 16, S6);
}
var E6 = /*#__PURE__*/ Q(x6, [["render", T6]]), D6 = {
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
}, O6 = ["aria-hidden", "aria-label"], k6 = [
	"fill",
	"width",
	"height"
], A6 = { key: 0 };
function j6(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", A6, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M3 4C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H13.5A6.5 6.5 0 0 1 13 18H3V8L11 13L19 8V11A6.5 6.5 0 0 1 19.5 11A6.5 6.5 0 0 1 21 11.18V6C21 4.9 20.1 4 19 4H3M3 6H19L11 11L3 6M19 12L16.75 14.25L19 16.5V15C20.38 15 21.5 16.12 21.5 17.5C21.5 17.9 21.41 18.28 21.24 18.62L22.33 19.71C22.75 19.08 23 18.32 23 17.5C23 15.29 21.21 13.5 19 13.5V12M15.67 15.29C15.25 15.92 15 16.68 15 17.5C15 19.71 16.79 21.5 19 21.5V23L21.25 20.75L19 18.5V20C17.62 20 16.5 18.88 16.5 17.5C16.5 17.1 16.59 16.72 16.76 16.38L15.67 15.29Z" }, null, -1)], 8, k6))], 16, O6);
}
var M6 = /*#__PURE__*/ Q(D6, [["render", j6]]), N6 = {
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
}, P6 = ["aria-hidden", "aria-label"], F6 = [
	"fill",
	"width",
	"height"
], I6 = { key: 0 };
function L6(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", I6, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M20,18H4V8H20M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z" }, null, -1)], 8, F6))], 16, P6);
}
var R6 = /*#__PURE__*/ Q(N6, [["render", L6]]), z6 = {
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
}, B6 = ["aria-hidden", "aria-label"], V6 = [
	"fill",
	"width",
	"height"
], H6 = { key: 0 };
function U6(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", H6, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,3.18L19,6.3V11.22C19,12.92 18.5,14.65 17.65,16.17C16,14.94 13.26,14.5 12,14.5C10.74,14.5 8,14.94 6.35,16.17C5.5,14.65 5,12.92 5,11.22V6.3L12,3.18M12,6A3.5,3.5 0 0,0 8.5,9.5A3.5,3.5 0 0,0 12,13A3.5,3.5 0 0,0 15.5,9.5A3.5,3.5 0 0,0 12,6M12,8A1.5,1.5 0 0,1 13.5,9.5A1.5,1.5 0 0,1 12,11A1.5,1.5 0 0,1 10.5,9.5A1.5,1.5 0 0,1 12,8M12,16.5C13.57,16.5 15.64,17.11 16.53,17.84C15.29,19.38 13.7,20.55 12,21C10.3,20.55 8.71,19.38 7.47,17.84C8.37,17.11 10.43,16.5 12,16.5Z" }, null, -1)], 8, V6))], 16, B6);
}
var W6 = /*#__PURE__*/ Q(z6, [["render", U6]]), G6 = {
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
}, K6 = ["aria-hidden", "aria-label"], q6 = [
	"fill",
	"width",
	"height"
], J6 = { key: 0 };
function Y6(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", J6, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M21 18H15V15H13.3C12.2 17.4 9.7 19 7 19C3.1 19 0 15.9 0 12S3.1 5 7 5C9.7 5 12.2 6.6 13.3 9H24V15H21V18M17 16H19V13H22V11H11.9L11.7 10.3C11 8.3 9.1 7 7 7C4.2 7 2 9.2 2 12S4.2 17 7 17C9.1 17 11 15.7 11.7 13.7L11.9 13H17V16M7 15C5.3 15 4 13.7 4 12S5.3 9 7 9 10 10.3 10 12 8.7 15 7 15M7 11C6.4 11 6 11.4 6 12S6.4 13 7 13 8 12.6 8 12 7.6 11 7 11Z" }, null, -1)], 8, q6))], 16, K6);
}
var X6 = /*#__PURE__*/ Q(G6, [["render", Y6]]), Z6 = {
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
}, Q6 = ["aria-hidden", "aria-label"], $6 = [
	"fill",
	"width",
	"height"
], eb = { key: 0 };
function tb(e, t, r, i, a, o) {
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
	}, [r.title ? (Z(), V("title", eb, G(r.title), 1)) : n("", !0), t[1] ||= R("path", { d: "M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2M7.5,13A2.5,2.5 0 0,0 5,15.5A2.5,2.5 0 0,0 7.5,18A2.5,2.5 0 0,0 10,15.5A2.5,2.5 0 0,0 7.5,13M16.5,13A2.5,2.5 0 0,0 14,15.5A2.5,2.5 0 0,0 16.5,18A2.5,2.5 0 0,0 19,15.5A2.5,2.5 0 0,0 16.5,13Z" }, null, -1)], 8, $6))], 16, Q6);
}
var nb = /*#__PURE__*/ Q(Z6, [["render", tb]]), rb = () => Ls("/api-keys"), ib = (e, t, n = null) => Rs("/api-keys", { data: {
	name: e,
	scopes: t,
	rateLimit: n
} }), ab = (e) => Vs(`/api-keys/${e}`), ob = { class: "rw-api-keys" }, sb = { class: "rw-hint" }, cb = { class: "rw-api-keys__plaintext" }, lb = {
	key: 2,
	class: "rw-api-keys__table"
}, ub = { class: "rw-api-keys__actions-head" }, db = { class: "rw-api-keys__scopes" }, fb = {
	key: 3,
	class: "rw-hint"
}, pb = { class: "rw-api-keys__modal" }, mb = { class: "field" }, hb = ["placeholder"], gb = { class: "rw-hint" }, _b = { class: "field" }, vb = ["value"], yb = { class: "field" }, bb = ["placeholder"], xb = { class: "rw-api-keys__actions" }, Sb = 1e4, Cb = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
			"invoices:create": C("rechnungswerk", "Rechnungen anlegen"),
			"invoices:commit": C("rechnungswerk", "Festschreiben"),
			"invoices:send": C("rechnungswerk", "Versenden"),
			"invoices:pay": C("rechnungswerk", "Als bezahlt markieren"),
			"invoices:cancel": C("rechnungswerk", "Stornieren"),
			"invoices:read": C("rechnungswerk", "Rechnungen lesen"),
			"invoices:pdf": C("rechnungswerk", "PDF abrufen"),
			"invoices:delete": C("rechnungswerk", "Eigene Entwürfe löschen")
		}, i = D([]), a = D(!1), o = D(""), s = D([]), c = D(""), l = D(!1), u = D(""), d = D(""), f = D(!1), p = D(""), m = D(!1), h = D(null), g = D(null), _ = L(() => o.value.trim() !== "" && s.value.length > 0);
		function v(e) {
			return r[e] ?? e;
		}
		function ee(e) {
			return e.map(v);
		}
		function te(e) {
			return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString();
		}
		async function y() {
			try {
				i.value = await rb(), u.value = "";
			} catch (e) {
				u.value = e.message ?? C("rechnungswerk", "API-Schlüssel konnten nicht geladen werden.");
			}
		}
		async function b() {
			l.value = !0, d.value = "", f.value = !1;
			try {
				let e = c.value === "" ? null : Number(c.value), t = await ib(o.value.trim(), [...s.value], e);
				p.value = t.plaintext, m.value = !1, a.value = !1, o.value = "", s.value = [], c.value = "", await y();
			} catch (e) {
				let { message: t, werkplusLimit: n } = e;
				d.value = t ?? C("rechnungswerk", "Anlegen fehlgeschlagen."), f.value = n === !0;
			} finally {
				l.value = !1;
			}
		}
		async function x() {
			let e = h.value;
			if (h.value = null, e !== null) {
				l.value = !0;
				try {
					await ab(e), await y();
				} catch (e) {
					u.value = e.message ?? C("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					l.value = !1;
				}
			}
		}
		async function re() {
			try {
				await navigator.clipboard.writeText(p.value);
			} catch {}
			m.value = !0;
		}
		return Ie(y), (e, r) => (Z(), V("div", ob, [
			R("p", sb, G(H(C)("rechnungswerk", "Ein API-Schlüssel erlaubt anderen Programmen Zugriff auf diese RechnungsWerk-Instanz, ohne eine Anmeldung. Der Schlüssel wird nur einmalig angezeigt.")), 1),
			u.value ? (Z(), N(H($), {
				key: 0,
				type: "error",
				text: u.value
			}, null, 8, ["text"])) : n("", !0),
			p.value ? (Z(), N(H($), {
				key: 1,
				type: "success"
			}, {
				default: S(() => [
					R("p", null, G(H(C)("rechnungswerk", "Das ist dein neuer API-Schlüssel:")), 1),
					R("p", null, [R("code", cb, G(p.value), 1)]),
					R("p", null, G(H(C)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er wird nie wieder angezeigt.")), 1),
					J(H(B), { onClick: re }, {
						default: S(() => [K(G(m.value ? H(C)("rechnungswerk", "Kopiert") : H(C)("rechnungswerk", "Kopieren")), 1)]),
						_: 1
					})
				]),
				_: 1
			})) : n("", !0),
			i.value.length > 0 ? (Z(), V("table", lb, [R("thead", null, [R("tr", null, [
				R("th", null, G(H(C)("rechnungswerk", "Name")), 1),
				R("th", null, G(H(C)("rechnungswerk", "Schlüssel")), 1),
				R("th", null, G(H(C)("rechnungswerk", "Rechte")), 1),
				R("th", null, G(H(C)("rechnungswerk", "Anfragen pro Minute")), 1),
				R("th", null, G(H(C)("rechnungswerk", "Zuletzt verwendet")), 1),
				R("th", null, [R("span", ub, G(H(C)("rechnungswerk", "Aktionen")), 1)])
			])]), R("tbody", null, [(Z(!0), V(T, null, X(i.value, (e) => (Z(), V("tr", {
				key: e.id,
				class: Y({ "rw-api-keys__row--revoked": e.revokedAt !== null })
			}, [
				R("td", null, G(e.name), 1),
				R("td", null, [R("code", null, G(e.keyPrefix) + "…", 1)]),
				R("td", null, [R("span", db, G(ee(e.scopes).join(", ")), 1)]),
				R("td", null, G(e.rateLimit ?? H(C)("rechnungswerk", "Standard (60)")), 1),
				R("td", null, [e.revokedAt === null ? e.lastUsedAt ? (Z(), V(T, { key: 1 }, [K(G(te(e.lastUsedAt)), 1)], 64)) : (Z(), V(T, { key: 2 }, [K(G(H(C)("rechnungswerk", "nie")), 1)], 64)) : (Z(), V(T, { key: 0 }, [K(G(H(C)("rechnungswerk", "Widerrufen")), 1)], 64))]),
				R("td", null, [e.revokedAt === null ? (Z(), N(H(B), {
					key: 0,
					variant: "tertiary",
					disabled: l.value,
					onClick: (t) => h.value = e.id
				}, {
					default: S(() => [K(G(H(C)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])) : n("", !0)])
			], 2))), 128))])])) : (Z(), V("p", fb, G(H(C)("rechnungswerk", "Noch kein API-Schlüssel angelegt.")), 1)),
			J(H(B), {
				variant: "primary",
				disabled: l.value,
				onClick: r[0] ||= (e) => a.value = !0
			}, {
				default: S(() => [K(G(H(C)("rechnungswerk", "API-Schlüssel anlegen")), 1)]),
				_: 1
			}, 8, ["disabled"]),
			a.value ? (Z(), N(H(Mt), {
				key: 4,
				name: H(C)("rechnungswerk", "API-Schlüssel anlegen"),
				onClose: r[5] ||= (e) => a.value = !1
			}, {
				default: S(() => [R("div", pb, [
					R("h3", null, G(H(C)("rechnungswerk", "API-Schlüssel anlegen")), 1),
					R("label", mb, [
						R("span", null, G(H(C)("rechnungswerk", "Name")), 1),
						k(R("input", {
							ref_key: "nameInput",
							ref: g,
							"onUpdate:modelValue": r[1] ||= (e) => o.value = e,
							class: "input",
							type: "text",
							maxlength: "64",
							placeholder: H(C)("rechnungswerk", "z. B. WerkPlus")
						}, null, 8, hb), [[I, o.value]]),
						R("span", gb, G(H(C)("rechnungswerk", "Der Name ist im Protokoll für alle App-Nutzer sichtbar.")), 1)
					]),
					R("div", _b, [R("span", null, G(H(C)("rechnungswerk", "Rechte")), 1), (Z(), V(T, null, X(t, (e) => R("label", {
						key: e,
						class: "rw-api-keys__scope"
					}, [k(R("input", {
						"onUpdate:modelValue": r[2] ||= (e) => s.value = e,
						type: "checkbox",
						value: e
					}, null, 8, vb), [[ne, s.value]]), K(" " + G(v(e)), 1)])), 64))]),
					R("label", yb, [R("span", null, G(H(C)("rechnungswerk", "Anfragen pro Minute")), 1), k(R("input", {
						"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
						class: "input",
						type: "number",
						min: "1",
						max: Sb,
						placeholder: H(C)("rechnungswerk", "Standard: 60")
					}, null, 8, bb), [[I, c.value]])]),
					d.value ? (Z(), N(H($), {
						key: 0,
						type: "error"
					}, {
						default: S(() => [R("p", null, G(d.value), 1), f.value ? (Z(), N(Xy, { key: 0 })) : n("", !0)]),
						_: 1
					})) : n("", !0),
					R("div", xb, [J(H(B), { onClick: r[4] ||= (e) => a.value = !1 }, {
						default: S(() => [K(G(H(C)("rechnungswerk", "Abbrechen")), 1)]),
						_: 1
					}), J(H(B), {
						variant: "primary",
						disabled: l.value || !_.value,
						onClick: b
					}, {
						default: S(() => [K(G(H(C)("rechnungswerk", "Anlegen")), 1)]),
						_: 1
					}, 8, ["disabled"])])
				])]),
				_: 1
			}, 8, ["name"])) : n("", !0),
			J(Dp, {
				open: h.value !== null,
				name: H(C)("rechnungswerk", "API-Schlüssel widerrufen"),
				message: H(C)("rechnungswerk", "Programme mit diesem Schlüssel verlieren sofort den Zugang. Widerrufen lässt sich ein Schlüssel nicht rückgängig machen. Fortfahren?"),
				confirmLabel: H(C)("rechnungswerk", "Widerrufen"),
				onClose: r[6] ||= (e) => h.value = null,
				onConfirm: x
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-e6f14bea"]]), wb = P("/apps/rechnungswerk/api/v1/settings/mcp"), Tb = {
	async get() {
		return (await Fe.get(wb)).data;
	},
	async setSwitchedOn(e) {
		return (await Fe.put(wb, { switchedOn: e })).data;
	},
	async setKeyDays(e) {
		return (await Fe.put(wb, { keyDays: e })).data;
	},
	async blockAccess(e) {
		return (await Fe.post(`${wb}/accesses/${e}/block`)).data;
	},
	async unblockAccess(e) {
		return (await Fe.post(`${wb}/accesses/${e}/unblock`)).data;
	}
}, Eb = { class: "mcp" }, Db = { class: "mcp__hint" }, Ob = { class: "mcp__hint mcp__hint--small" }, kb = {
	class: "mcp__link",
	href: "https://github.com/cpcMomentum/rechnungswerk/blob/main/docs/mcp.md",
	target: "_blank",
	rel: "noopener noreferrer"
}, Ab = { class: "mcp__subheading" }, jb = { class: "mcp__row" }, Mb = { class: "mcp__hint mcp__hint--small" }, Nb = { class: "mcp__subheading" }, Pb = {
	key: 5,
	class: "mcp__hint"
}, Fb = {
	key: 6,
	class: "mcp__scroll"
}, Ib = { class: "mcp__table" }, Lb = { scope: "col" }, Rb = { scope: "col" }, zb = { scope: "col" }, Bb = { scope: "col" }, Vb = { scope: "col" }, Hb = { class: "hidden-visually" }, Ub = { scope: "row" }, Wb = { class: "mcp__sub" }, Gb = {
	key: 0,
	class: "mcp__blocked"
}, Kb = { class: "mcp__hint mcp__hint--small" }, qb = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "McpSettings",
	setup(e) {
		let t = D(null), r = D(!1), i = D(""), a = D(""), o = D(""), s = D("");
		async function c() {
			try {
				t.value = await Tb.get(), o.value = String(t.value.keyDays);
			} catch (e) {
				i.value = e.response?.status === 403 ? C("rechnungswerk", "Den KI-Zugriff schalten nur Nextcloud-Administratoren ein.") : C("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}
		async function l(e) {
			r.value = !0, a.value = "";
			try {
				t.value = await Tb.setSwitchedOn(e);
			} catch (e) {
				a.value = u(e);
			} finally {
				r.value = !1;
			}
		}
		function u(e) {
			return e.response?.data?.error ?? C("rechnungswerk", "Die Einstellung konnte nicht gespeichert werden.");
		}
		async function d() {
			s.value = "";
			let e = Number(o.value);
			if (o.value.trim() === "" || !Number.isInteger(e)) s.value = C("rechnungswerk", "Bitte eine ganze Zahl eingeben.");
			else {
				r.value = !0;
				try {
					t.value = await Tb.setKeyDays(e), o.value = String(t.value.keyDays);
				} catch (e) {
					s.value = u(e);
				} finally {
					r.value = !1;
				}
			}
		}
		function f(e) {
			if (e.via === "key") return e.keyName === null ? C("rechnungswerk", "Schlüssel (gelöscht)") : C("rechnungswerk", "Schlüssel „{name}“", { name: e.keyName });
			let t = e.credential.length > 16 ? `${e.credential.slice(0, 16)}…` : e.credential;
			return C("rechnungswerk", "OAuth-Client {id}", { id: t });
		}
		async function p(e, n) {
			r.value = !0, a.value = "";
			try {
				t.value = n ? await Tb.blockAccess(e.id) : await Tb.unblockAccess(e.id);
			} catch (e) {
				a.value = u(e);
			} finally {
				r.value = !1;
			}
		}
		return Ie(c), (e, c) => (Z(), V("div", Eb, [
			R("p", Db, G(H(C)("rechnungswerk", "Claude kann RechnungsWerk über MCP lesen, Rechnungsentwürfe anlegen, festschreiben, stornieren und versenden, immer mit den Rechten der angemeldeten Person. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			i.value ? (Z(), N(H($), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : n("", !0),
			t.value ? (Z(), V(T, { key: 1 }, [
				t.value.licensed ? n("", !0) : (Z(), N(H($), {
					key: 0,
					type: "info"
				}, {
					default: S(() => [R("p", null, G(H(C)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von Claude ab, die Einstellungen bleiben gespeichert.")), 1), J(Xy)]),
					_: 1
				})),
				J(H(_t), {
					modelValue: t.value.switchedOn,
					disabled: r.value || !t.value.licensed && !t.value.switchedOn,
					type: "switch",
					"onUpdate:modelValue": l
				}, {
					default: S(() => [K(G(H(C)("rechnungswerk", "MCP-Endpunkt eingeschaltet")), 1)]),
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
					default: S(() => [R("p", null, G(H(C)("rechnungswerk", "Der Endpunkt ist eingerichtet. In Claude wird diese Adresse eingetragen:")), 1), R("p", null, [R("code", null, G(t.value.resourceUrl), 1)])]),
					_: 1
				})) : t.value.switchedOn && t.value.problems.length ? (Z(), N(H($), {
					key: 3,
					type: "warning"
				}, {
					default: S(() => [(Z(!0), V(T, null, X(t.value.problems, (e) => (Z(), V("p", {
						key: e,
						class: "mcp__problem"
					}, G(e), 1))), 128))]),
					_: 1
				})) : n("", !0),
				R("p", Ob, [K(G(H(C)("rechnungswerk", "Für Schlüssel ist kein occ nötig: Die Endpunkt-URL wird beim Einschalten automatisch gesetzt, und die Nutzer erzeugen ihre Schlüssel selbst in RechnungsWerk unter Einstellungen › KI-Zugriff. Nur die zugelassenen oidc-Clients für claude.ai werden weiterhin per occ eingetragen. Die Schritte stehen in der Anleitung.")) + " ", 1), R("a", kb, G(H(C)("rechnungswerk", "Anleitung öffnen")), 1)]),
				R("h4", Ab, G(H(C)("rechnungswerk", "Gültigkeit neuer Schlüssel")), 1),
				s.value ? (Z(), N(H($), {
					key: 4,
					type: "error",
					text: s.value
				}, null, 8, ["text"])) : n("", !0),
				R("div", jb, [J(H(ft), {
					id: "mcp-key-days",
					modelValue: o.value,
					"onUpdate:modelValue": c[0] ||= (e) => o.value = e,
					class: "mcp__days",
					type: "number",
					min: t.value.minKeyDays,
					max: t.value.maxKeyDays,
					labelOutside: !0,
					label: H(C)("rechnungswerk", "Gültigkeit neuer Schlüssel (Tage)"),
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
					default: S(() => [K(G(H(C)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				R("p", Mb, G(H(C)("rechnungswerk", "Zwischen {min} und {max} Tagen. Gilt für Schlüssel, die danach erzeugt werden.", {
					min: String(t.value.minKeyDays),
					max: String(t.value.maxKeyDays)
				})), 1),
				R("h4", Nb, G(H(C)("rechnungswerk", "Zugänge")), 1),
				t.value.accesses.length === 0 ? (Z(), V("p", Pb, G(H(C)("rechnungswerk", "Noch keine Verbindungen.")), 1)) : (Z(), V("div", Fb, [R("table", Ib, [R("thead", null, [R("tr", null, [
					R("th", Lb, G(H(C)("rechnungswerk", "Person")), 1),
					R("th", Rb, G(H(C)("rechnungswerk", "Seit")), 1),
					R("th", zb, G(H(C)("rechnungswerk", "Zuletzt benutzt")), 1),
					R("th", Bb, G(H(C)("rechnungswerk", "Status")), 1),
					R("th", Vb, [R("span", Hb, G(H(C)("rechnungswerk", "Aktionen")), 1)])
				])]), R("tbody", null, [(Z(!0), V(T, null, X(t.value.accesses, (e) => (Z(), V("tr", { key: e.id }, [
					R("th", Ub, [K(G(e.displayName) + " ", 1), R("span", Wb, G(f(e)), 1)]),
					R("td", null, G(H(Jy)(e.firstSeen)), 1),
					R("td", null, G(H(Jy)(e.lastUsed)), 1),
					R("td", null, [e.blockedAt === null ? (Z(), V(T, { key: 1 }, [K(G(H(C)("rechnungswerk", "Aktiv")), 1)], 64)) : (Z(), V("span", Gb, G(H(C)("rechnungswerk", "Gesperrt")), 1))]),
					R("td", null, [e.blockedAt === null ? (Z(), N(H(B), {
						key: 1,
						disabled: r.value,
						onClick: (t) => p(e, !0)
					}, {
						default: S(() => [K(G(H(C)("rechnungswerk", "Sperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : (Z(), N(H(B), {
						key: 0,
						disabled: r.value,
						onClick: (t) => p(e, !1)
					}, {
						default: S(() => [K(G(H(C)("rechnungswerk", "Entsperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"]))])
				]))), 128))])])])),
				R("p", Kb, G(H(C)("rechnungswerk", "Alle Zugänge auf einmal sperrst du, indem du den MCP-Endpunkt ausschaltest.")), 1)
			], 64)) : n("", !0)
		]));
	}
}), [["__scopeId", "data-v-811d8800"]]), Jb = () => Ls("/license"), Yb = (e) => Bs("/license", { key: e }), Xb = () => Rs("/license/trial", {}), Zb = () => Rs("/license/refresh", {}), Qb = () => Vs("/license"), $b = { class: "rw-werkplus" }, e8 = { class: "rw-hint" }, t8 = ["href"], n8 = { key: 0 }, r8 = { key: 1 }, i8 = ["href"], a8 = {
	key: 6,
	class: "rw-werkplus__facts"
}, o8 = {
	key: 7,
	class: "rw-hint"
}, s8 = {
	key: 8,
	class: "rw-field"
}, c8 = ["placeholder"], l8 = {
	key: 9,
	class: "rw-hint"
}, u8 = { class: "rw-werkplus__actions" }, d8 = { class: "rw-werkplus__privacy" }, f8 = { class: "rw-werkplus__label" }, p8 = { class: "rw-hint" }, m8 = { class: "rw-hint" }, h8 = { class: "rw-hint" }, g8 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "WerkPlusSettings",
	setup(e) {
		let t = Ks(), r = D(null), i = D(""), a = D(!1), o = D(""), s = D(""), c = D(""), l = D(""), u = D(""), d = D(!1), f = D(!1), p = ["TRIAL_ALREADY_USED"], m = L(() => r.value?.canManage === !0 && !r.value.storeTooNew), h = L(() => r.value?.state === "valid" || r.value?.state === "grace"), g = L(() => r.value?.trial === !0 && h.value), _ = L(() => r.value?.trialEnded === !0 || r.value?.trial === !0 && r.value.state === "expired"), v = L(() => r.value?.tier === "werkplus" ? r.value.trial ? C("rechnungswerk", "WerkPlus – Testzeitraum") : "WerkPlus" : C("rechnungswerk", "Frei")), ee = L(() => {
			let e = r.value;
			return !e || e.storeTooNew ? "" : e.keySet ? g.value || _.value ? C("rechnungswerk", "Jetzt kaufen") : "" : C("rechnungswerk", "WerkPlus kaufen");
		}), te = L(() => g.value || _.value), y = L(() => {
			let e = r.value?.licenseValidUntil, t = e ? Math.max(0, Math.ceil((new Date(e).getTime() - Date.now()) / 864e5)) : 0;
			return t === 1 ? C("rechnungswerk", "noch 1 Tag") : C("rechnungswerk", "noch {days} Tage", { days: t });
		}), b = L(() => {
			let e = r.value;
			if (!e) return null;
			if (_.value) return {
				type: "warning",
				text: C("rechnungswerk", "Der Testzeitraum ist beendet. RechnungsWerk arbeitet im freien Umfang weiter, deine Daten bleiben erhalten.")
			};
			switch (e.state) {
				case "valid": return {
					type: "success",
					text: C("rechnungswerk", "WerkPlus ist aktiv.")
				};
				case "grace": return {
					type: "warning",
					text: C("rechnungswerk", "Die Lizenz ist abgelaufen und konnte noch nicht erneuert werden. Die Funktionen bleiben bis {date} erhalten.", { date: e.graceUntil ? x(e.graceUntil) : "" })
				};
				case "expired": return {
					type: "error",
					text: C("rechnungswerk", "Die Lizenz ist abgelaufen. RechnungsWerk arbeitet im freien Umfang weiter.")
				};
				case "invalid": return {
					type: "error",
					text: C("rechnungswerk", "Der gespeicherte Lizenznachweis ist ungültig. Bitte prüfe die Lizenz erneut.")
				};
				default: return null;
			}
		});
		function x(e) {
			return new Date(e).toLocaleDateString();
		}
		function ne(e) {
			return new Date(e).getTime() <= Date.now();
		}
		function re(e) {
			return new Date(e).toLocaleString();
		}
		async function ie() {
			try {
				r.value = await Jb(), o.value = "";
			} catch (e) {
				o.value = e.message ?? C("rechnungswerk", "Lizenzstatus konnte nicht geladen werden.");
			}
		}
		async function w(e) {
			a.value = !0, s.value = "", c.value = "", l.value = "";
			try {
				r.value = await e(), i.value = "";
			} catch (e) {
				let { message: t, code: n } = e, r = t ?? C("rechnungswerk", "WerkPlus hat einen Fehler gemeldet. Bitte versuche es später erneut.");
				n && p.includes(n) ? l.value = r : (s.value = r, c.value = n ?? ""), await ie();
			} finally {
				a.value = !1;
			}
		}
		function E() {
			return u.value = "", w(() => Yb(i.value.trim()));
		}
		function O() {
			return f.value = !1, u.value = "", w(async () => {
				let e = await Xb();
				return u.value = e.key, e.status;
			});
		}
		function ae() {
			return w(Zb);
		}
		function oe() {
			return d.value = !1, u.value = "", w(Qb);
		}
		return Ie(ie), (e, p) => (Z(), V("div", $b, [
			R("p", e8, [K(G(H(C)("rechnungswerk", "Mit einem WerkPlus-Schlüssel schaltet RechnungsWerk zusätzliche Funktionen frei. Ohne Schlüssel bleibt alles, wie es ist.")) + " " + G(H(C)("rechnungswerk", "Der Schlüssel gilt für alle Werk-Apps dieser Nextcloud und muss nur in einer davon eingetragen werden.")) + " ", 1), H(t).features ? (Z(), V("a", {
				key: 0,
				class: "rw-werkplus__link",
				href: H(t).features,
				target: "_blank",
				rel: "noopener noreferrer"
			}, G(H(C)("rechnungswerk", "Welche Funktionen WerkPlus bietet")), 9, t8)) : n("", !0)]),
			o.value ? (Z(), N(H($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : n("", !0),
			r.value ? (Z(), V(T, { key: 1 }, [
				r.value.storeTooNew ? (Z(), N(H($), {
					key: 0,
					type: "warning",
					text: H(C)("rechnungswerk", "Eine andere Werk-App hat die Lizenz in einem neueren Format gespeichert. Bitte aktualisiere RechnungsWerk.")
				}, null, 8, ["text"])) : n("", !0),
				b.value ? (Z(), N(H($), {
					key: 1,
					type: b.value.type,
					text: b.value.text
				}, null, 8, ["type", "text"])) : n("", !0),
				u.value ? (Z(), N(H($), {
					key: 2,
					type: "success",
					class: "rw-werkplus__trial-key"
				}, {
					default: S(() => [
						h.value ? (Z(), V("p", n8, G(H(C)("rechnungswerk", "Der Testzeitraum läuft. Das ist dein WerkPlus-Schlüssel:")), 1)) : (Z(), V("p", r8, G(H(C)("rechnungswerk", "Der Testzeitraum ist gestartet, die Lizenz konnte aber noch nicht geprüft werden. Mit „Jetzt prüfen“ versuchst du es erneut. Das ist dein WerkPlus-Schlüssel:")), 1)),
						R("p", null, [R("code", null, G(u.value), 1)]),
						R("p", null, G(H(C)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er ist hinterlegt, wird aber nur jetzt vollständig angezeigt.")), 1)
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
					default: S(() => [R("p", null, G(s.value), 1), c.value === "TRIAL_UNAVAILABLE" && H(t).trial ? (Z(), V("a", {
						key: 0,
						class: "rw-werkplus__link",
						href: H(t).trial,
						target: "_blank",
						rel: "noopener noreferrer"
					}, G(H(C)("rechnungswerk", "Testzeitraum auf werkwolke.de")), 9, i8)) : n("", !0)]),
					_: 1
				})) : r.value.lastError && !_.value ? (Z(), N(H($), {
					key: 5,
					type: "warning",
					text: r.value.lastError.message
				}, null, 8, ["text"])) : n("", !0),
				r.value.keySet ? (Z(), V("dl", a8, [
					R("dt", null, G(H(C)("rechnungswerk", "Tarif")), 1),
					R("dd", null, G(v.value), 1),
					g.value && r.value.licenseValidUntil ? (Z(), V(T, { key: 0 }, [R("dt", null, G(H(C)("rechnungswerk", "Testzeitraum läuft bis")), 1), R("dd", null, G(x(r.value.licenseValidUntil)) + " (" + G(y.value) + ")", 1)], 64)) : !r.value.trial && r.value.licenseValidUntil && h.value ? (Z(), V(T, { key: 1 }, [ne(r.value.licenseValidUntil) ? (Z(), V(T, { key: 0 }, [R("dt", null, G(H(C)("rechnungswerk", "Laufzeit")), 1), R("dd", null, G(H(C)("rechnungswerk", "abgelaufen, Karenz bis {date}", { date: r.value.graceUntil ? x(r.value.graceUntil) : "" })), 1)], 64)) : (Z(), V(T, { key: 1 }, [R("dt", null, G(H(C)("rechnungswerk", "Laufzeit bis")), 1), R("dd", null, G(x(r.value.licenseValidUntil)), 1)], 64))], 64)) : n("", !0),
					r.value.licensedEmployees ? (Z(), V(T, { key: 2 }, [R("dt", null, G(H(C)("rechnungswerk", "Lizenzierte Mitarbeitende")), 1), R("dd", null, G(r.value.licensedEmployees), 1)], 64)) : n("", !0),
					R("dt", null, G(H(C)("rechnungswerk", "Letzte erfolgreiche Prüfung")), 1),
					R("dd", null, G(r.value.lastCheckAt ? re(r.value.lastCheckAt) : H(C)("rechnungswerk", "noch keine")), 1),
					R("dt", null, G(H(C)("rechnungswerk", "Schlüssel")), 1),
					R("dd", null, G(r.value.keyHint), 1)
				])) : n("", !0),
				!r.value.canManage && !r.value.storeTooNew ? (Z(), V("p", o8, G(H(C)("rechnungswerk", "Den Schlüssel können nur Nextcloud-Admins eintragen oder entfernen, weil er für alle Werk-Apps dieser Nextcloud gilt.")), 1)) : n("", !0),
				m.value ? (Z(), V("label", s8, [R("span", null, G(H(C)("rechnungswerk", "WerkPlus-Schlüssel")), 1), k(R("input", {
					"onUpdate:modelValue": p[0] ||= (e) => i.value = e,
					class: "rw-input",
					type: "text",
					autocomplete: "off",
					spellcheck: "false",
					placeholder: r.value.keySet ? H(C)("rechnungswerk", "gespeichert, leer lassen") : "wp_…"
				}, null, 8, c8), [[I, i.value]])])) : n("", !0),
				te.value ? (Z(), V("p", l8, G(H(C)("rechnungswerk", "Mit dem Kauf bekommst du einen eigenen Schlüssel. Trage ihn hier ein, er ersetzt den Testschlüssel.")), 1)) : n("", !0),
				R("div", u8, [
					m.value ? (Z(), N(H(B), {
						key: 0,
						variant: "primary",
						disabled: a.value || !i.value.trim() && !r.value.keySet,
						onClick: E
					}, {
						default: S(() => [K(G(r.value.keySet ? H(C)("rechnungswerk", "Speichern und prüfen") : H(C)("rechnungswerk", "Schlüssel prüfen und speichern")), 1)]),
						_: 1
					}, 8, ["disabled"])) : n("", !0),
					m.value && !r.value.keySet ? (Z(), N(H(B), {
						key: 1,
						disabled: a.value,
						onClick: p[1] ||= (e) => f.value = !0
					}, {
						default: S(() => [K(G(H(C)("rechnungswerk", "30 Tage testen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : n("", !0),
					ee.value && H(t).buy ? (Z(), N(H(B), {
						key: 2,
						href: H(t).buy,
						target: "_blank"
					}, {
						default: S(() => [K(G(ee.value), 1)]),
						_: 1
					}, 8, ["href"])) : n("", !0),
					r.value.keySet && !r.value.storeTooNew ? (Z(), N(H(B), {
						key: 3,
						disabled: a.value,
						onClick: ae
					}, {
						default: S(() => [K(G(H(C)("rechnungswerk", "Jetzt prüfen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : n("", !0),
					m.value && r.value.keySet ? (Z(), N(H(B), {
						key: 4,
						variant: "tertiary",
						disabled: a.value,
						onClick: p[2] ||= (e) => d.value = !0
					}, {
						default: S(() => [K(G(H(C)("rechnungswerk", "Schlüssel entfernen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : n("", !0)
				]),
				R("div", d8, [
					R("span", f8, G(H(C)("rechnungswerk", "Was an WerkPlus übertragen wird")), 1),
					R("p", p8, G(H(C)("rechnungswerk", "Eine aus dieser Nextcloud abgeleitete Kennung, die Versionen der aktivierten Werk-Apps und, sobald vorhanden, der Schlüssel. Nicht übertragen werden Rechnungen, Kunden oder andere Belegdaten, Personendaten, Nextcloud-Benutzer- oder Datei-IDs.")), 1),
					R("p", m8, G(H(C)("rechnungswerk", "Die Lizenz wird auf diesem Server geprüft. Ist WerkPlus nicht erreichbar, arbeitet RechnungsWerk normal weiter.")), 1),
					R("p", h8, [K(G(H(C)("rechnungswerk", "Kennung dieser Nextcloud:")) + " ", 1), R("code", null, G(r.value.instanceUuid), 1)])
				])
			], 64)) : n("", !0),
			J(Dp, {
				open: f.value,
				name: H(C)("rechnungswerk", "WerkPlus 30 Tage testen"),
				message: H(C)("rechnungswerk", "Der Testzeitraum läuft 30 Tage, braucht keine Zahlungsdaten, gilt für alle Werk-Apps dieser Nextcloud und ist je Nextcloud nur einmal möglich. Jetzt starten?"),
				confirmLabel: H(C)("rechnungswerk", "Testzeitraum starten"),
				onClose: p[3] ||= (e) => f.value = !1,
				onConfirm: O
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			J(Dp, {
				open: d.value,
				name: H(C)("rechnungswerk", "WerkPlus-Schlüssel entfernen"),
				message: H(C)("rechnungswerk", "Der Schlüssel wird für alle Werk-Apps dieser Nextcloud entfernt, sie arbeiten danach im freien Umfang. Den Schlüssel kannst du jederzeit wieder eintragen. Fortfahren?"),
				confirmLabel: H(C)("rechnungswerk", "Entfernen"),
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
function _8(e) {
	if (typeof e != "string") return null;
	let t = e.trim().replace(/^#/, "");
	if (t.length === 3 && (t = t.split("").map((e) => e + e).join("")), !/^[0-9a-fA-F]{6}$/.test(t)) return null;
	let n = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, r = parseInt(t, 16);
	return .2126 * n(r >> 16 & 255) + .7152 * n(r >> 8 & 255) + .0722 * n(r & 255);
}
function v8(e, t) {
	let [n, r] = e > t ? [e, t] : [t, e];
	return (n + .05) / (r + .05);
}
function y8(e) {
	let t = _8(e);
	return t === null ? "#000000" : v8(t, 1) >= v8(t, 0) ? "#ffffff" : "#000000";
}
function b8(e) {
	let t = _8(e);
	return t !== null && v8(t, 1) < 4.5;
}
// src/utils/invoiceNumber.ts
function x8(e, t, n, r, i) {
	return e.replace(/\{YYYY\}/g, String(n).padStart(4, "0")).replace(/\{YY\}/g, String(n % 100).padStart(2, "0")).replace(/\{MM\}/g, String(r).padStart(2, "0")).replace(/\{DD\}/g, String(i).padStart(2, "0")).replace(/\{(#+)\}/g, (e, n) => String(t).padStart(n.length, "0"));
}
// src/utils/fileName.ts
var S8 = {
	ä: "ae",
	ö: "oe",
	ü: "ue",
	ß: "ss",
	Ä: "Ae",
	Ö: "Oe",
	Ü: "Ue"
};
function C8(e, t) {
	let n = (e) => String(e).padStart(2, "0"), r = {
		"{nummer}": t.nummer,
		"{YYYY}": String(t.date.getFullYear()),
		"{MM}": n(t.date.getMonth() + 1),
		"{DD}": n(t.date.getDate()),
		"{kunde}": t.kunde.replace(/[äöüßÄÖÜ]/g, (e) => S8[e] ?? e),
		"{typ}": t.typ
	}, i = e.replace(/\{nummer\}|\{YYYY\}|\{MM\}|\{DD\}|\{kunde\}|\{typ\}/g, (e) => r[e]);
	return i = i.replace(/[/\\:*?"<>|]/g, "-").replace(/\s+/g, " ").replace(/^[\s.]+|[\s.]+$/g, "").slice(0, 120), (i || "rechnung-1") + ".pdf";
}
// src/views/SettingsView.vue?vue&type=script&setup=true&lang.ts
var w8 = { class: "rw-view rw-view--narrow" }, T8 = { class: "rw-settings-title" }, E8 = {
	key: 0,
	class: "rw-settingspage"
}, D8 = { class: "rw-settingspage__content" }, O8 = { class: "rw-section" }, k8 = { class: "rw-field" }, A8 = { class: "rw-field" }, j8 = { class: "rw-form-row" }, M8 = { class: "rw-field" }, N8 = { class: "rw-field" }, P8 = { class: "rw-form-row" }, F8 = { class: "rw-field" }, I8 = ["placeholder"], L8 = { class: "rw-field" }, R8 = ["placeholder"], z8 = { class: "rw-form-row" }, B8 = { class: "rw-field" }, V8 = ["placeholder"], H8 = { class: "rw-field" }, U8 = ["placeholder"], W8 = { class: "rw-field" }, G8 = ["placeholder"], K8 = { class: "rw-hint" }, q8 = { class: "rw-form-row" }, J8 = { class: "rw-field" }, Y8 = { class: "rw-field" }, X8 = { class: "rw-field" }, Z8 = { class: "rw-hint" }, Q8 = { class: "rw-field" }, $8 = ["value"], ex = { class: "rw-hint" }, tx = { class: "rw-section" }, nx = { class: "rw-form-row" }, rx = { class: "rw-field" }, ix = { class: "rw-field" }, ax = { class: "rw-field" }, ox = { class: "rw-hint" }, sx = { class: "rw-section" }, cx = { class: "rw-field rw-field--inline" }, lx = { class: "rw-accent" }, ux = ["aria-label"], dx = { class: "rw-field" }, fx = { class: "rw-accent-preview" }, px = { class: "rw-hint" }, mx = {
	key: 0,
	class: "rw-hint"
}, hx = { class: "rw-field" }, gx = { class: "rw-logo" }, _x = ["src", "alt"], vx = {
	key: 1,
	class: "rw-logo__empty"
}, yx = { class: "rw-logo__actions" }, bx = { class: "rw-hint" }, xx = { class: "rw-field" }, Sx = { class: "rw-hint" }, Cx = { class: "rw-field" }, wx = { class: "rw-hint" }, Tx = { class: "rw-field" }, Ex = ["placeholder"], Dx = { class: "rw-hint" }, Ox = { class: "rw-section" }, kx = { class: "rw-field" }, Ax = { class: "rw-hint" }, jx = { class: "rw-field" }, Mx = { class: "rw-hint" }, Nx = { class: "rw-field rw-reset-mode" }, Px = { class: "rw-hint" }, Fx = { class: "rw-section" }, Ix = { class: "rw-field" }, Lx = { class: "rw-hint" }, Rx = { class: "rw-field rw-reset-mode" }, zx = { class: "rw-hint" }, Bx = { class: "rw-section" }, Vx = { class: "rw-field" }, Hx = { class: "rw-hint" }, Ux = { class: "rw-section" }, Wx = {
	key: 0,
	class: "rw-field"
}, Gx = ["placeholder"], Kx = { class: "rw-hint" }, qx = {
	key: 1,
	class: "rw-field tax-rate-field"
}, Jx = ["value"], Yx = { class: "rw-field" }, Xx = ["placeholder"], Zx = { class: "rw-section" }, Qx = { class: "rw-field rw-field--narrow" }, $x = { class: "rw-hint" }, e5 = { class: "rw-section" }, t5 = { class: "rw-field" }, n5 = { class: "rw-hint" }, r5 = { class: "rw-form-row" }, i5 = { class: "rw-field" }, a5 = { class: "rw-field" }, o5 = { class: "rw-section" }, s5 = { class: "rw-field" }, c5 = { class: "rw-archive-folder" }, l5 = {
	key: 0,
	class: "rw-archive-folder__path"
}, u5 = {
	key: 1,
	class: "rw-archive-folder__empty"
}, d5 = { class: "rw-field" }, f5 = ["placeholder"], p5 = { class: "rw-hint" }, m5 = { class: "rw-section" }, h5 = { class: "rw-hint" }, g5 = { class: "rw-form-row" }, _5 = { class: "rw-field" }, v5 = { class: "rw-field rw-field--narrow" }, y5 = { class: "rw-field rw-field--narrow" }, b5 = { value: "none" }, x5 = { class: "rw-form-row" }, S5 = { class: "rw-field" }, C5 = { class: "rw-field" }, w5 = ["placeholder"], T5 = { class: "smtp-test" }, E5 = { class: "rw-section" }, D5 = { class: "rw-hint" }, O5 = { class: "rw-form-row" }, k5 = { class: "rw-field" }, A5 = { class: "rw-field rw-field--narrow" }, j5 = { class: "rw-field rw-field--narrow" }, M5 = { class: "rw-form-row" }, N5 = { class: "rw-field" }, P5 = { class: "rw-field" }, F5 = ["placeholder"], I5 = { class: "rw-section" }, L5 = { class: "rw-hint" }, R5 = { class: "rw-section" }, z5 = { class: "rw-hint rw-access-intro" }, B5 = { class: "rw-access-group" }, V5 = { class: "rw-access-label" }, H5 = { class: "rw-hint rw-access-desc" }, U5 = { class: "rw-access-group" }, W5 = { class: "rw-access-label" }, G5 = { class: "rw-hint rw-access-desc" }, K5 = { class: "rw-section" }, q5 = { class: "rw-section" }, J5 = { class: "rw-section" }, Y5 = { class: "rw-action-bar" }, X5 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "SettingsView",
	setup(e) {
		let t = Wr(), r = xu(), i = D(null), a = [
			{
				value: "left",
				label: C("rechnungswerk", "Links")
			},
			{
				value: "center",
				label: C("rechnungswerk", "Mittig")
			},
			{
				value: "right",
				label: C("rechnungswerk", "Rechts")
			}
		], o = {
			customerNumber: C("rechnungswerk", "Kundennummer"),
			contactPerson: C("rechnungswerk", "Ansprechpartner"),
			orderNumber: C("rechnungswerk", "Bestellnummer"),
			referenceNumber: C("rechnungswerk", "Referenznummer"),
			buyerReference: C("rechnungswerk", "Leitweg-ID"),
			contractNumber: C("rechnungswerk", "Vertragsnummer"),
			projectReference: C("rechnungswerk", "Projekt"),
			supplierNumber: C("rechnungswerk", "Lieferantennummer")
		}, s = ju.map((e) => ({
			value: e,
			label: o[e]
		}));
		function c(e, t) {
			i.value && (i.value.infoHidden = E3(i.value.infoHidden, e, t));
		}
		let l = D([]), u = L(() => {
			let e = l.value, t = i.value?.timezone ?? "";
			return t !== "" && !e.includes(t) && (e = [t, ...e]), [{
				id: "",
				label: C("rechnungswerk", "Automatisch")
			}, ...e.map((e) => ({
				id: e,
				label: e
			}))];
		}), d = L({
			get: () => i.value?.timezone ?? "",
			set(e) {
				i.value && (i.value.timezone = e || null);
			}
		}), f = L(() => !!i.value?.vatId?.trim() || !!i.value?.registerNumber?.trim()), p = L(() => [
			{
				label: C("rechnungswerk", "Firma"),
				items: [
					{
						key: "firma",
						label: C("rechnungswerk", "Firma"),
						icon: M3
					},
					{
						key: "bank",
						label: C("rechnungswerk", "Bankverbindung"),
						icon: R3
					},
					{
						key: "branding",
						label: C("rechnungswerk", "Branding"),
						icon: W3
					}
				]
			},
			{
				label: C("rechnungswerk", "Belege"),
				items: [
					{
						key: "rechnungsnummer",
						label: C("rechnungswerk", "Rechnungsnummer"),
						icon: is
					},
					{
						key: "angebotsnummer",
						label: C("rechnungswerk", "Angebotsnummer"),
						icon: X3
					},
					{
						key: "dateiname",
						label: C("rechnungswerk", "PDF-Dateiname"),
						icon: Za
					},
					{
						key: "texte",
						label: C("rechnungswerk", "Standardtexte"),
						icon: n6
					}
				]
			},
			{
				label: C("rechnungswerk", "Buchhaltung"),
				items: [{
					key: "steuer",
					label: C("rechnungswerk", "Steuer"),
					icon: c6
				}, {
					key: "zahlung",
					label: C("rechnungswerk", "Zahlung"),
					icon: m6
				}]
			},
			{
				label: C("rechnungswerk", "Versand"),
				items: [
					{
						key: "versand",
						label: C("rechnungswerk", "Versand"),
						icon: b6
					},
					{
						key: "smtp",
						label: C("rechnungswerk", "Eigenes SMTP-Konto"),
						icon: E6
					},
					{
						key: "datev",
						label: C("rechnungswerk", "DATEV-Rückmeldung"),
						icon: M6
					}
				]
			},
			{
				label: C("rechnungswerk", "Ablage & Zugriff"),
				items: [{
					key: "ablage",
					label: C("rechnungswerk", "Ablage in Nextcloud"),
					icon: R6
				}, {
					key: "zugriff",
					label: C("rechnungswerk", "Zugriff & Administration"),
					icon: W6
				}]
			},
			{
				label: C("rechnungswerk", "Lizenz"),
				items: [
					{
						key: "werkplus",
						label: C("rechnungswerk", "WerkPlus"),
						icon: X6
					},
					{
						key: "apikeys",
						label: C("rechnungswerk", "API-Schlüssel"),
						icon: nb
					},
					{
						key: "mcp",
						label: C("rechnungswerk", "KI-Zugriff über MCP"),
						icon: jy
					}
				]
			}
		]), m = D("firma");
		function h() {
			t.push({ name: "text-snippets" });
		}
		let g = D(null), _ = D(!1), v = D(""), ee = D(null);
		async function te(e) {
			v.value = e, await Je(), ee.value?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}
		let b = D(!1), x = D(!1), ne = D(!1), re = D(!1), ie = D(!1), w = D(0), E = D((/* @__PURE__ */ new Date()).getFullYear()), O = D((/* @__PURE__ */ new Date()).getMonth() + 1), ae = D((/* @__PURE__ */ new Date()).getDate()), oe = D(null), se = D(0), ce = D(null), le = D(null), A = L(() => i.value?.accentColor || "#2c3e50"), ue = L(() => ({
			background: A.value,
			color: y8(A.value)
		})), de = L(() => b8(A.value));
		function fe(e) {
			i.value && (i.value.accentColor = e ?? null);
		}
		let j = D([]), M = D([]), pe = D([]), me = D(!1), he = D(!1), P = D(""), ge = null, F = D(""), _e = D(""), ve = D(!1), ye = D(""), be = D(!1), xe = D(!1), Se = L(() => i.value?.logoFileId ? vu(i.value.logoFileId) : ""), we = L(() => me.value ? C("rechnungswerk", "Suche läuft\xA0…") : P.value.trim().length < 2 ? C("rechnungswerk", "Tippe einen Namen (mind. 2 Zeichen), um Nutzer oder Gruppen zu finden.") : C("rechnungswerk", "Keine Treffer.")), Te = L(() => i.value?.numberResetMode === "continuous" || E.value === oe.value ? w.value : 0), Ee = L(() => Te.value + 1), De = L(() => {
			if (!i.value) return "";
			let e = le.value && le.value > 0 ? le.value : Ee.value;
			return x8(i.value.numberFormat || "RE-{YYYY}-{####}", e, E.value, O.value, ae.value);
		}), Oe = L(() => {
			if (!i.value) return "";
			let e = i.value.quoteNumberResetMode === "continuous" || E.value === ce.value ? se.value : 0;
			return x8(i.value.quoteNumberFormat || "AN-{YYYY}-{####}", e + 1, E.value, O.value, ae.value);
		}), ke = L(() => i.value ? C8(i.value.fileNameFormat || "{nummer}", {
			nummer: De.value,
			date: /* @__PURE__ */ new Date(),
			kunde: "Muster GmbH",
			typ: "Rechnung"
		}) : "");
		Ie(async () => {
			try {
				await r.fetch(), Me();
				let e = await cc();
				j.value = Ae(e.admins), M.value = Ae(e.users);
			} catch (e) {
				Xe(e, C("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function Ae(e) {
			return e.map((e) => ({
				id: e,
				type: e.startsWith("group:") ? "group" : "user",
				displayName: e.replace(/^(user|group):/, "")
			}));
		}
		function je(e) {
			P.value = e, ge && clearTimeout(ge), e.trim().length < 2 ? (pe.value = [], me.value = !1) : (me.value = !0, ge = setTimeout(async () => {
				try {
					pe.value = await uc(e.trim());
				} catch {
					pe.value = [];
				} finally {
					me.value = !1;
				}
			}, 300));
		}
		function Me() {
			let e = r.settings;
			if (e) {
				w.value = e.numberCounter, oe.value = e.numberCounterYear, se.value = e.quoteNumberCounter, ce.value = e.quoteNumberCounterYear;
				{
					let t = e.numberResetMode === "continuous" || E.value === e.numberCounterYear ? e.numberCounter : 0;
					le.value = t + 1;
				}
				g.value = e.archiveFolderPath ?? null, l.value = e.timezones ?? [], i.value = {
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
		function Ne(e) {
			i.value && (e ? b.value = !0 : i.value.smallBusiness = !1);
		}
		function Pe() {
			b.value = !1, i.value && (i.value.smallBusiness = !0);
		}
		function Fe(e) {
			i.value && (e ? x.value = !0 : i.value.datevAutoSend = !1);
		}
		function Le() {
			x.value = !1, i.value && (i.value.datevAutoSend = !0);
		}
		function Re(e) {
			i.value && (e ? ne.value = !0 : i.value.archiveEnabled = !1);
		}
		function ze() {
			ne.value = !1, i.value && (i.value.archiveEnabled = !0);
		}
		function Be(e) {
			i.value && e !== i.value.numberResetMode && (e === "continuous" ? re.value = !0 : i.value.numberResetMode = "yearly");
		}
		function Ve() {
			re.value = !1, i.value && (i.value.numberResetMode = "continuous");
		}
		function He(e) {
			i.value && e !== i.value.quoteNumberResetMode && (e === "continuous" ? ie.value = !0 : i.value.quoteNumberResetMode = "yearly");
		}
		function Ue() {
			ie.value = !1, i.value && (i.value.quoteNumberResetMode = "continuous");
		}
		async function We() {
			let e;
			try {
				e = await Hy(C("rechnungswerk", "Zielordner für die Ablage wählen")).setMultiSelect(!1).setMimeTypeFilter(["httpd/unix-directory"]).allowDirectories(!0).addButton({
					label: C("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof zy) return;
				Xe(e, C("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				_.value = !0, v.value = "";
				try {
					let t = await yu(e);
					i.value && (i.value.archiveFolderId = t.archiveFolderId), g.value = t.archiveFolderPath;
				} catch (e) {
					Xe(e, C("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				} finally {
					_.value = !1;
				}
			}
		}
		async function Ge() {
			_.value = !0, v.value = "";
			try {
				await bu(), i.value && (i.value.archiveFolderId = null, i.value.archiveEnabled = !1), g.value = null;
			} catch (e) {
				Xe(e, C("rechnungswerk", "Zielordner konnte nicht entfernt werden."));
			} finally {
				_.value = !1;
			}
		}
		async function z() {
			let e;
			try {
				e = await Hy(C("rechnungswerk", "Firmenlogo wählen")).setMultiSelect(!1).setMimeTypeFilter([
					"image/png",
					"image/jpeg",
					"image/gif"
				]).addButton({
					label: C("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof zy) return;
				Xe(e, C("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				xe.value = !0, v.value = "";
				try {
					let t = await gu(e);
					i.value && (i.value.logoFileId = t.logoFileId);
				} catch (e) {
					Xe(e, C("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				} finally {
					xe.value = !1;
				}
			}
		}
		async function Ke() {
			xe.value = !0, v.value = "";
			try {
				await _u(), i.value && (i.value.logoFileId = null);
			} catch (e) {
				Xe(e, C("rechnungswerk", "Logo konnte nicht entfernt werden."));
			} finally {
				xe.value = !1;
			}
		}
		async function qe() {
			if (!i.value) return;
			v.value = "";
			let e = (i.value.numberFormat || "").trim();
			if (i.value.numberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(e)) {
				te(C("rechnungswerk", "Bei jährlichem Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let t = le.value;
			if (t == null || !Number.isInteger(t) || t < 1) {
				te(C("rechnungswerk", "Die nächste Rechnungsnummer muss eine ganze Zahl ab 1 sein."));
				return;
			}
			if (t < Ee.value) {
				te(C("rechnungswerk", "Die nächste Rechnungsnummer muss mindestens {min} sein, da bereits die Nummer {issued} vergeben wurde.", {
					min: Ee.value,
					issued: Te.value
				}));
				return;
			}
			let n = (i.value.quoteNumberFormat || "").trim();
			if (i.value.quoteNumberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(n)) {
				te(C("rechnungswerk", "Bei jährlichem Angebots-Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let a = (i.value.fileNameFormat || "").trim();
			if (a !== "" && !a.includes("{nummer}")) {
				te(C("rechnungswerk", "Das Dateinamen-Schema muss den Platzhalter {nummer} enthalten, damit Dateinamen eindeutig bleiben."));
				return;
			}
			let o = [
				{
					value: i.value.contactEmail,
					label: C("rechnungswerk", "Kontakt-E-Mail")
				},
				{
					value: i.value.smtpFromEmail,
					label: C("rechnungswerk", "Absender-E-Mail")
				},
				{
					value: i.value.datevUploadMail,
					label: C("rechnungswerk", "DATEV-Upload-Mail")
				}
			];
			for (let { value: e, label: t } of o) {
				let n = (e || "").trim();
				if (n !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n)) {
					te(C("rechnungswerk", "Bitte eine gültige E-Mail-Adresse angeben ({field}).", { field: t }));
					return;
				}
			}
			he.value = !0;
			try {
				let e = { ...i.value };
				t > Ee.value && (e.numberCounter = t - 1), delete e.logoFileId, delete e.archiveFolderId, F.value !== "" && (e.smtpPassword = F.value), _e.value !== "" && (e.imapPassword = _e.value);
				try {
					await r.save(e);
				} catch (e) {
					Xe(e, C("rechnungswerk", "Speichern der Einstellungen fehlgeschlagen."));
					return;
				}
				try {
					await lc({
						admins: j.value.map((e) => e.id),
						users: M.value.map((e) => e.id)
					});
				} catch (e) {
					Xe(e, C("rechnungswerk", "Einstellungen gespeichert, aber die Zugriffsrechte konnten nicht gespeichert werden. Bitte erneut speichern."));
					return;
				}
				F.value = "", _e.value = "", Me();
			} finally {
				he.value = !1;
			}
		}
		async function Ye() {
			if (i.value?.smtpHost) {
				ve.value = !0, ye.value = "";
				try {
					await pu({
						host: i.value.smtpHost,
						port: i.value.smtpPort ?? 587,
						security: i.value.smtpSecurity || "starttls",
						user: i.value.smtpUser ?? "",
						password: F.value
					}), be.value = !0, ye.value = C("rechnungswerk", "Verbindung erfolgreich.");
				} catch (e) {
					be.value = !1, ye.value = e.message ?? C("rechnungswerk", "Verbindung fehlgeschlagen.");
				} finally {
					ve.value = !1;
				}
			}
		}
		function Xe(e, t) {
			te(e.message ?? t), console.error("[rechnungswerk] settings:", e);
		}
		return (e, t) => (Z(), V("div", w8, [
			R("h2", T8, G(H(C)("rechnungswerk", "Verwaltung")), 1),
			R("div", {
				ref_key: "errorAnchor",
				ref: ee
			}, [v.value ? (Z(), N(H($), {
				key: 0,
				type: "error",
				text: v.value
			}, null, 8, ["text"])) : n("", !0)], 512),
			i.value ? (Z(), V("div", E8, [J(Fy, {
				groups: p.value,
				modelValue: m.value,
				ariaLabel: H(C)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": t[0] ||= (e) => m.value = e
			}, null, 8, [
				"groups",
				"modelValue",
				"ariaLabel"
			]), R("div", D8, [
				k(R("section", O8, [
					R("h3", null, G(H(C)("rechnungswerk", "Firma")), 1),
					R("label", k8, [R("span", null, G(H(C)("rechnungswerk", "Firmenname")), 1), k(R("input", {
						"onUpdate:modelValue": t[1] ||= (e) => i.value.companyName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, i.value.companyName]])]),
					R("label", A8, [R("span", null, G(H(C)("rechnungswerk", "Adresse")), 1), k(R("textarea", {
						"onUpdate:modelValue": t[2] ||= (e) => i.value.companyAddress = e,
						class: "rw-input",
						rows: "3"
					}, null, 512), [[I, i.value.companyAddress]])]),
					R("div", j8, [R("label", M8, [R("span", null, G(H(C)("rechnungswerk", "USt-IdNr.")), 1), k(R("input", {
						"onUpdate:modelValue": t[3] ||= (e) => i.value.vatId = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, i.value.vatId]])]), R("label", N8, [R("span", null, G(H(C)("rechnungswerk", "Steuernummer")), 1), k(R("input", {
						"onUpdate:modelValue": t[4] ||= (e) => i.value.taxNumber = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, i.value.taxNumber]])])]),
					R("div", P8, [R("label", F8, [R("span", null, G(H(C)("rechnungswerk", "Registergericht")), 1), k(R("input", {
						"onUpdate:modelValue": t[5] ||= (e) => i.value.registerCourt = e,
						class: "rw-input",
						type: "text",
						placeholder: H(C)("rechnungswerk", "z. B. Amtsgericht Stuttgart")
					}, null, 8, I8), [[I, i.value.registerCourt]])]), R("label", L8, [R("span", null, G(H(C)("rechnungswerk", "Registernummer")), 1), k(R("input", {
						"onUpdate:modelValue": t[6] ||= (e) => i.value.registerNumber = e,
						class: "rw-input",
						type: "text",
						placeholder: H(C)("rechnungswerk", "z. B. HRB 12345")
					}, null, 8, R8), [[I, i.value.registerNumber]])])]),
					R("div", z8, [R("label", B8, [R("span", null, G(H(C)("rechnungswerk", "Sitz")), 1), k(R("input", {
						"onUpdate:modelValue": t[7] ||= (e) => i.value.registeredOffice = e,
						class: "rw-input",
						type: "text",
						placeholder: H(C)("rechnungswerk", "z. B. Stuttgart")
					}, null, 8, V8), [[I, i.value.registeredOffice]])]), R("label", H8, [R("span", null, G(H(C)("rechnungswerk", "Webseite")), 1), k(R("input", {
						"onUpdate:modelValue": t[8] ||= (e) => i.value.website = e,
						class: "rw-input",
						type: "text",
						placeholder: H(C)("rechnungswerk", "z. B. www.beispiel.de")
					}, null, 8, U8), [[I, i.value.website]])])]),
					R("label", W8, [R("span", null, G(H(C)("rechnungswerk", "Geschäftsführung oder Vorstand")), 1), k(R("input", {
						"onUpdate:modelValue": t[9] ||= (e) => i.value.management = e,
						class: "rw-input",
						type: "text",
						placeholder: H(C)("rechnungswerk", "z. B. Geschäftsführer: Max Mustermann")
					}, null, 8, G8), [[I, i.value.management]])]),
					R("p", K8, G(H(C)("rechnungswerk", "Pflichtangaben im Fuß: GmbH, UG und AG nennen Sitz, Registergericht und Registernummer, dazu GmbH und UG alle Geschäftsführer, eine AG alle Vorstandsmitglieder und den Vorsitz des Vorstands, jeweils mit ausgeschriebenem Vornamen. Gibt es einen Aufsichtsrat, gehört dessen Vorsitz in den zusätzlichen Text im Fuß. Eine GmbH & Co. KG nennt dort zusätzlich Firma, Sitz, Registergericht, Registernummer und Geschäftsführer der Komplementärin. Eingetragene Kaufleute, OHG und KG nennen Sitz, Registergericht und Registernummer. Der Sitz ist der Ort laut Handelsregister und steht zusätzlich zur Anschrift, auch wenn der Ort derselbe ist. Leere Felder erscheinen nicht auf der Rechnung.")), 1),
					f.value ? n("", !0) : (Z(), N(H($), {
						key: 0,
						type: "warning",
						heading: H(C)("rechnungswerk", "Deine E-Rechnungen lösen bei Prüfprogrammen einen Fehler aus."),
						text: H(C)("rechnungswerk", "Ohne USt-IdNr. oder Registernummer (z. B. Handelsregister) meldet die Prüfung nach EN 16931 einen Fehler. Steuerlich ist das unschädlich, die Steuernummer reicht als Pflichtangabe. Manche Unternehmen weisen solche Rechnungen aber automatisch zurück. Trage für Rechnungen an Unternehmen deshalb eines der beiden Felder ein. Eine USt-IdNr. kannst du kostenlos beim Bundeszentralamt für Steuern beantragen, auch als Kleinunternehmer.")
					}, null, 8, ["heading", "text"])),
					R("div", q8, [
						R("label", J8, [R("span", null, G(H(C)("rechnungswerk", "Ansprechpartner")), 1), k(R("input", {
							"onUpdate:modelValue": t[10] ||= (e) => i.value.contactPerson = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[I, i.value.contactPerson]])]),
						R("label", Y8, [R("span", null, G(H(C)("rechnungswerk", "Telefon")), 1), k(R("input", {
							"onUpdate:modelValue": t[11] ||= (e) => i.value.contactPhone = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[I, i.value.contactPhone]])]),
						R("label", X8, [R("span", null, G(H(C)("rechnungswerk", "Kontakt-E-Mail")), 1), k(R("input", {
							"onUpdate:modelValue": t[12] ||= (e) => i.value.contactEmail = e,
							class: "rw-input",
							type: "email"
						}, null, 512), [[I, i.value.contactEmail]])])
					]),
					R("p", Z8, G(H(C)("rechnungswerk", "Ansprechpartner und Kontaktdaten erscheinen auf jeder Rechnung (für Rückfragen des Kunden).")), 1),
					R("label", Q8, [R("span", null, G(H(C)("rechnungswerk", "Zeitzone")), 1), k(R("select", {
						"onUpdate:modelValue": t[13] ||= (e) => d.value = e,
						class: "rw-input"
					}, [(Z(!0), V(T, null, X(u.value, (e) => (Z(), V("option", {
						key: e.id,
						value: e.id
					}, G(e.label), 9, $8))), 128))], 512), [[Ce, d.value]])]),
					R("p", ex, G(H(C)("rechnungswerk", "Bestimmt, welcher Tag „heute“ ist: Rechnungsdatum, Jahr der Rechnungsnummer, Fälligkeit und Zahlungsdatum. Automatisch nimmt die Zeitzone des Servers, ist dort keine eingestellt, Europe/Berlin.")), 1)
				], 512), [[y, m.value === "firma"]]),
				k(R("section", tx, [
					R("h3", null, G(H(C)("rechnungswerk", "Bankverbindung")), 1),
					R("div", nx, [R("label", rx, [R("span", null, G(H(C)("rechnungswerk", "IBAN")), 1), k(R("input", {
						"onUpdate:modelValue": t[14] ||= (e) => i.value.iban = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, i.value.iban]])]), R("label", ix, [R("span", null, G(H(C)("rechnungswerk", "BIC")), 1), k(R("input", {
						"onUpdate:modelValue": t[15] ||= (e) => i.value.bic = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, i.value.bic]])])]),
					R("label", ax, [R("span", null, G(H(C)("rechnungswerk", "Bankname")), 1), k(R("input", {
						"onUpdate:modelValue": t[16] ||= (e) => i.value.bankName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, i.value.bankName]])]),
					J(H(_t), {
						type: "switch",
						modelValue: i.value.girocodeEnabled,
						disabled: !i.value.iban && !i.value.girocodeEnabled,
						"onUpdate:modelValue": t[17] ||= (e) => {
							i.value && (i.value.girocodeEnabled = e);
						}
					}, {
						default: S(() => [K(G(H(C)("rechnungswerk", "Girocode (Bezahl-QR-Code) auf Rechnungen anzeigen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					R("p", ox, G(H(C)("rechnungswerk", "Druckt einen EPC-QR-Code neben die Bankverbindung: Kunden scannen ihn mit der Banking-App, Empfänger, Betrag und Verwendungszweck sind vorausgefüllt. Erscheint nur auf Rechnungen mit positivem Betrag, nicht auf Stornobelegen.")), 1)
				], 512), [[y, m.value === "bank"]]),
				k(R("section", sx, [
					R("h3", null, G(H(C)("rechnungswerk", "Branding")), 1),
					R("div", cx, [R("span", null, G(H(C)("rechnungswerk", "Akzentfarbe")), 1), R("div", lx, [J(H(T3), {
						modelValue: A.value,
						advancedFields: "",
						"onUpdate:modelValue": fe
					}, {
						default: S(() => [R("button", {
							type: "button",
							class: "rw-accent__trigger",
							"aria-label": H(C)("rechnungswerk", "Akzentfarbe") + ": " + A.value.toUpperCase(),
							style: Ct(ue.value)
						}, G(A.value.toUpperCase()), 13, ux)]),
						_: 1
					}, 8, ["modelValue"]), i.value.accentColor ? (Z(), N(H(B), {
						key: 0,
						variant: "tertiary",
						onClick: t[18] ||= (e) => i.value.accentColor = null
					}, {
						default: S(() => [K(G(H(C)("rechnungswerk", "Zurücksetzen")), 1)]),
						_: 1
					})) : n("", !0)])]),
					R("div", dx, [
						R("table", fx, [R("thead", null, [R("tr", { style: Ct(ue.value) }, [...t[51] ||= [
							R("th", null, "Beschreibung", -1),
							R("th", { class: "num" }, "Menge", -1),
							R("th", { class: "num" }, "Einzelpreis", -1),
							R("th", { class: "num" }, "Betrag", -1)
						]], 4)]), t[52] ||= R("tbody", null, [R("tr", null, [
							R("td", null, "Beratungsleistung"),
							R("td", { class: "num" }, "2"),
							R("td", { class: "num" }, "95,00 €"),
							R("td", { class: "num" }, "190,00 €")
						])], -1)]),
						R("p", px, G(H(C)("rechnungswerk", "So erscheint die Kopfzeile der Positionstabelle auf der Rechnung.")), 1),
						de.value ? (Z(), V("p", mx, G(H(C)("rechnungswerk", "Auf dieser Farbe wäre weiße Schrift zu blass, deshalb steht sie schwarz auf der Rechnung. Die Farbe selbst bleibt unverändert.")), 1)) : n("", !0)
					]),
					R("div", hx, [
						R("span", null, G(H(C)("rechnungswerk", "Firmenlogo")), 1),
						R("div", gx, [i.value.logoFileId ? (Z(), V("img", {
							key: 0,
							src: Se.value,
							alt: H(C)("rechnungswerk", "Firmenlogo"),
							class: "rw-logo__preview"
						}, null, 8, _x)) : (Z(), V("span", vx, G(H(C)("rechnungswerk", "Kein Logo gewählt")), 1)), R("div", yx, [J(H(B), {
							disabled: xe.value,
							onClick: z
						}, {
							default: S(() => [K(G(i.value.logoFileId ? H(C)("rechnungswerk", "Logo ändern") : H(C)("rechnungswerk", "Logo wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]), i.value.logoFileId ? (Z(), N(H(B), {
							key: 0,
							variant: "tertiary",
							disabled: xe.value,
							onClick: Ke
						}, {
							default: S(() => [K(G(H(C)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : n("", !0)])]),
						R("p", bx, G(H(C)("rechnungswerk", "Wird oben auf der Rechnung angezeigt. PNG, JPEG oder GIF.")), 1)
					]),
					R("div", xx, [
						R("span", null, G(H(C)("rechnungswerk", "Position des Logos")), 1),
						(Z(), V(T, null, X(a, (e) => J(H(_t), {
							key: e.value,
							type: "radio",
							name: "rw-logo-position",
							value: e.value,
							modelValue: i.value.logoPosition,
							"onUpdate:modelValue": t[19] ||= (e) => {
								i.value && (i.value.logoPosition = e);
							}
						}, {
							default: S(() => [K(G(e.label), 1)]),
							_: 2
						}, 1032, ["value", "modelValue"])), 64)),
						R("p", Sx, G(H(C)("rechnungswerk", "Ohne Logo steht an dieser Stelle der Firmenname.")), 1)
					]),
					R("div", Cx, [
						R("span", null, G(H(C)("rechnungswerk", "Angaben im Infoblock")), 1),
						(Z(!0), V(T, null, X(H(s), (e) => (Z(), N(H(_t), {
							key: e.value,
							modelValue: !i.value.infoHidden.includes(e.value),
							"onUpdate:modelValue": (t) => c(e.value, t)
						}, {
							default: S(() => [K(G(e.label), 1)]),
							_: 2
						}, 1032, ["modelValue", "onUpdate:modelValue"]))), 128)),
						R("p", wx, G(H(C)("rechnungswerk", "Eingeschaltete Angaben erscheinen rechts neben der Anschrift, wenn sie auf der Rechnung ausgefüllt sind. Rechnungsnummer, Datum, Leistungszeitraum und Fälligkeit stehen immer dort. Die USt-IdNr. des Kunden erscheint bei innergemeinschaftlichen Lieferungen und Reverse Charge, wo sie Pflicht ist. In der E-Rechnung bleiben alle Angaben enthalten.")), 1)
					]),
					R("label", Tx, [R("span", null, G(H(C)("rechnungswerk", "Zusätzlicher Text im Fuß")), 1), k(R("textarea", {
						"onUpdate:modelValue": t[20] ||= (e) => i.value.footerText = e,
						class: "rw-input",
						rows: "2",
						maxlength: "300",
						placeholder: H(C)("rechnungswerk", "z. B. Vorstand: Erika Muster (Vorsitzende), Max Beispiel")
					}, null, 8, Ex), [[I, i.value.footerText]])]),
					R("p", Dx, G(H(C)("rechnungswerk", "Erscheint unter den Firmenangaben im Fuß jeder Seite, etwa für den Vorstand eines Vereins oder den Vorsitz des Aufsichtsrats.")), 1)
				], 512), [[y, m.value === "branding"]]),
				k(R("section", Ox, [
					R("h3", null, G(H(C)("rechnungswerk", "Rechnungsnummer")), 1),
					R("label", kx, [R("span", null, G(H(C)("rechnungswerk", "Format")), 1), k(R("input", {
						"onUpdate:modelValue": t[21] ||= (e) => i.value.numberFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, i.value.numberFormat]])]),
					R("p", Ax, [
						K(G(H(C)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[53] ||= R("br", null, null, -1),
						K(" " + G(H(C)("rechnungswerk", "Vorschau: {preview}", { preview: De.value })), 1)
					]),
					R("label", jx, [R("span", null, G(H(C)("rechnungswerk", "Nächste Rechnungsnummer")), 1), k(R("input", {
						"onUpdate:modelValue": t[22] ||= (e) => le.value = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1"
					}, null, 512), [[
						I,
						le.value,
						void 0,
						{ number: !0 }
					]])]),
					R("p", Mx, G(H(C)("rechnungswerk", "Die laufende Nummer der nächsten Rechnung. Zum Einstieg in eine bestehende Nummernfolge hier den gewünschten Wert setzen. Nummern lassen sich nur vorwärts setzen, nie unter eine bereits vergebene.")), 1),
					R("div", Nx, [
						R("span", null, G(H(C)("rechnungswerk", "Nummernkreis")), 1),
						J(H(_t), {
							type: "radio",
							name: "rw-reset-mode",
							value: "yearly",
							modelValue: i.value.numberResetMode,
							"onUpdate:modelValue": Be
						}, {
							default: S(() => [K(G(H(C)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						J(H(_t), {
							type: "radio",
							name: "rw-reset-mode",
							value: "continuous",
							modelValue: i.value.numberResetMode,
							"onUpdate:modelValue": Be
						}, {
							default: S(() => [K(G(H(C)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					R("p", Px, G(H(C)("rechnungswerk", "Bei „Jährlich zurücksetzen“ muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten, sonst entstehen doppelte Rechnungsnummern. „Fortlaufend“ kommt ohne Jahr aus.")), 1)
				], 512), [[y, m.value === "rechnungsnummer"]]),
				k(R("section", Fx, [
					R("h3", null, G(H(C)("rechnungswerk", "Angebotsnummer")), 1),
					R("label", Ix, [R("span", null, G(H(C)("rechnungswerk", "Format")), 1), k(R("input", {
						"onUpdate:modelValue": t[23] ||= (e) => i.value.quoteNumberFormat = e,
						class: "rw-input",
						type: "text",
						placeholder: "AN-{YYYY}-{####}"
					}, null, 512), [[I, i.value.quoteNumberFormat]])]),
					R("p", Lx, [
						K(G(H(C)("rechnungswerk", "Eigener, von den Rechnungen unabhängiger Nummernkreis. Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[54] ||= R("br", null, null, -1),
						K(" " + G(H(C)("rechnungswerk", "Vorschau: {preview}", { preview: Oe.value })), 1)
					]),
					R("div", Rx, [
						R("span", null, G(H(C)("rechnungswerk", "Nummernkreis")), 1),
						J(H(_t), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "yearly",
							modelValue: i.value.quoteNumberResetMode,
							"onUpdate:modelValue": He
						}, {
							default: S(() => [K(G(H(C)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						J(H(_t), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "continuous",
							modelValue: i.value.quoteNumberResetMode,
							"onUpdate:modelValue": He
						}, {
							default: S(() => [K(G(H(C)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					R("p", zx, G(H(C)("rechnungswerk", "Angebote haben keine gesetzliche Nummernkreis-Pflicht; Lücken sind erlaubt. Bei „Jährlich zurücksetzen“ muss das Format dennoch eine Jahreskomponente enthalten.")), 1)
				], 512), [[y, m.value === "angebotsnummer"]]),
				k(R("section", Bx, [
					R("h3", null, G(H(C)("rechnungswerk", "PDF-Dateiname")), 1),
					R("label", Vx, [R("span", null, G(H(C)("rechnungswerk", "Schema")), 1), k(R("input", {
						"onUpdate:modelValue": t[24] ||= (e) => i.value.fileNameFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, i.value.fileNameFormat]])]),
					R("p", Hx, [
						K(G(H(C)("rechnungswerk", "Gilt für Download, Kundenmail und DATEV-Mail. Platzhalter: {nummer} Rechnungsnummer, {YYYY}/{MM}/{DD} Rechnungsdatum, {kunde} Kundenname, {typ} Rechnung/Storno. {nummer} ist Pflicht.")) + " ", 1),
						t[55] ||= R("br", null, null, -1),
						K(" " + G(H(C)("rechnungswerk", "Vorschau: {preview}", { preview: ke.value })), 1)
					])
				], 512), [[y, m.value === "dateiname"]]),
				k(R("section", Ux, [
					R("h3", null, G(H(C)("rechnungswerk", "Steuer")), 1),
					J(H(_t), {
						type: "switch",
						modelValue: i.value.smallBusiness,
						"onUpdate:modelValue": Ne
					}, {
						default: S(() => [K(G(H(C)("rechnungswerk", "Kleinunternehmer nach §19 UStG (kein USt-Ausweis)")), 1)]),
						_: 1
					}, 8, ["modelValue"]),
					i.value.smallBusiness ? (Z(), V("label", Wx, [
						R("span", null, G(H(C)("rechnungswerk", "Hinweistext auf der Rechnung (§ 19 UStG)")), 1),
						k(R("textarea", {
							"onUpdate:modelValue": t[25] ||= (e) => i.value.smallBusinessNote = e,
							class: "rw-input",
							rows: "2",
							placeholder: H(Tu)
						}, null, 8, Gx), [[I, i.value.smallBusinessNote]]),
						R("span", Kx, G(H(C)("rechnungswerk", "Erscheint bei aktiviertem Kleinunternehmer-Status auf der Rechnung. Leer lassen für den Standardtext.")), 1)
					])) : n("", !0),
					i.value.smallBusiness ? n("", !0) : (Z(), V("label", qx, [R("span", null, G(H(C)("rechnungswerk", "Standard-USt-Satz")), 1), k(R("select", {
						"onUpdate:modelValue": t[26] ||= (e) => i.value.defaultTaxRateBp = e,
						class: "rw-input"
					}, [(Z(!0), V(T, null, X(H(wu), (e) => (Z(), V("option", {
						key: e,
						value: e
					}, G(H(Hu)(e)), 9, Jx))), 128))], 512), [[
						Ce,
						i.value.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])),
					R("label", Yx, [R("span", null, G(H(C)("rechnungswerk", "Vorbelegung Befreiungsgrund (steuerfrei Inland)")), 1), k(R("input", {
						"onUpdate:modelValue": t[27] ||= (e) => i.value.exemptDomesticReasonDefault = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						placeholder: H(C)("rechnungswerk", "Steuerfrei nach § 4 Nr. 12 Buchst. a UStG")
					}, null, 8, Xx), [[I, i.value.exemptDomesticReasonDefault]])])
				], 512), [[y, m.value === "steuer"]]),
				k(R("section", Zx, [
					R("h3", null, G(H(C)("rechnungswerk", "Zahlung")), 1),
					R("label", Qx, [R("span", null, G(H(C)("rechnungswerk", "Standard-Zahlungsziel (Tage)")), 1), k(R("input", {
						"onUpdate:modelValue": t[28] ||= (e) => i.value.defaultPaymentTermDays = e,
						class: "rw-input",
						type: "number",
						min: "0",
						step: "1",
						placeholder: "14"
					}, null, 512), [[
						I,
						i.value.defaultPaymentTermDays,
						void 0,
						{ number: !0 }
					]])]),
					R("p", $x, G(H(C)("rechnungswerk", "Wird bei neuen Rechnungen als Zahlungsziel vorbelegt. Leer lassen für kein Standardziel.")), 1)
				], 512), [[y, m.value === "zahlung"]]),
				k(R("section", e5, [
					R("h3", null, G(H(C)("rechnungswerk", "Versand")), 1),
					R("label", t5, [R("span", null, G(H(C)("rechnungswerk", "DATEV-Upload-Mail")), 1), k(R("input", {
						"onUpdate:modelValue": t[29] ||= (e) => i.value.datevUploadMail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[I, i.value.datevUploadMail]])]),
					J(H(_t), {
						type: "switch",
						modelValue: i.value.datevAutoSend,
						disabled: !i.value.datevUploadMail,
						"onUpdate:modelValue": Fe
					}, {
						default: S(() => [K(G(H(C)("rechnungswerk", "E-Rechnung beim Festschreiben automatisch an DATEV senden")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					R("p", n5, G(H(C)("rechnungswerk", "Sendet bei jedem Festschreiben automatisch eine E-Mail mit der ZUGFeRD-PDF an die DATEV-Upload-Mail.")), 1),
					R("div", r5, [R("label", i5, [R("span", null, G(H(C)("rechnungswerk", "Absender-Name")), 1), k(R("input", {
						"onUpdate:modelValue": t[30] ||= (e) => i.value.smtpFromName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, i.value.smtpFromName]])]), R("label", a5, [R("span", null, G(H(C)("rechnungswerk", "Absender-E-Mail")), 1), k(R("input", {
						"onUpdate:modelValue": t[31] ||= (e) => i.value.smtpFromEmail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[I, i.value.smtpFromEmail]])])])
				], 512), [[y, m.value === "versand"]]),
				k(R("section", o5, [
					R("h3", null, G(H(C)("rechnungswerk", "Ablage in Nextcloud")), 1),
					R("div", s5, [R("span", null, G(H(C)("rechnungswerk", "Zielordner")), 1), R("div", c5, [
						g.value ? (Z(), V("span", l5, G(g.value), 1)) : (Z(), V("span", u5, G(H(C)("rechnungswerk", "Kein Ordner gewählt")), 1)),
						J(H(B), {
							disabled: _.value,
							onClick: We
						}, {
							default: S(() => [K(G(g.value ? H(C)("rechnungswerk", "Ordner ändern") : H(C)("rechnungswerk", "Ordner wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						g.value ? (Z(), N(H(B), {
							key: 2,
							variant: "tertiary",
							disabled: _.value,
							onClick: Ge
						}, {
							default: S(() => [K(G(H(C)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : n("", !0)
					])]),
					J(H(_t), {
						type: "switch",
						modelValue: i.value.archiveEnabled,
						disabled: !i.value.archiveFolderId,
						"onUpdate:modelValue": Re
					}, {
						default: S(() => [K(G(H(C)("rechnungswerk", "ZUGFeRD-PDF beim Festschreiben automatisch im Zielordner ablegen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					R("label", d5, [R("span", null, G(H(C)("rechnungswerk", "Unterordner (optional)")), 1), k(R("input", {
						"onUpdate:modelValue": t[32] ||= (e) => i.value.archiveSubfolder = e,
						class: "rw-input",
						type: "text",
						placeholder: H(C)("rechnungswerk", "z. B. {YYYY}")
					}, null, 8, f5), [[I, i.value.archiveSubfolder]])]),
					R("p", p5, [
						K(G(H(C)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {MM} Monat, {DD} Tag (Rechnungsdatum). Unterordner werden bei Bedarf angelegt. Vorhandene Dateien werden nie überschrieben.")) + " ", 1),
						t[56] ||= R("br", null, null, -1),
						K(" " + G(H(C)("rechnungswerk", "Komfort-Ablage für den Team-Zugriff. Kein revisionssicheres Archiv, die GoBD-Archivierung erfolgt über DATEV bzw. Steuerberater.")), 1)
					])
				], 512), [[y, m.value === "ablage"]]),
				k(R("section", m5, [
					R("h3", null, G(H(C)("rechnungswerk", "Eigenes SMTP-Konto (optional)")), 1),
					R("p", h5, G(H(C)("rechnungswerk", "Ohne eigenes Konto wird der globale Nextcloud-Mailserver genutzt. Mit eigenem Konto gehen Rechnungs-Mails über diesen Server – nutze ein Konto, das die Absenderadresse besitzt (SPF/DMARC).")), 1),
					R("div", g5, [
						R("label", _5, [R("span", null, G(H(C)("rechnungswerk", "Server (Host)")), 1), k(R("input", {
							"onUpdate:modelValue": t[33] ||= (e) => i.value.smtpHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "smtp.example.com"
						}, null, 512), [[I, i.value.smtpHost]])]),
						R("label", v5, [R("span", null, G(H(C)("rechnungswerk", "Port")), 1), k(R("input", {
							"onUpdate:modelValue": t[34] ||= (e) => i.value.smtpPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "587"
						}, null, 512), [[
							I,
							i.value.smtpPort,
							void 0,
							{ number: !0 }
						]])]),
						R("label", y5, [R("span", null, G(H(C)("rechnungswerk", "Verschlüsselung")), 1), k(R("select", {
							"onUpdate:modelValue": t[35] ||= (e) => i.value.smtpSecurity = e,
							class: "rw-input"
						}, [
							t[57] ||= R("option", { value: "starttls" }, "STARTTLS", -1),
							t[58] ||= R("option", { value: "ssl" }, "SSL/TLS", -1),
							R("option", b5, G(H(C)("rechnungswerk", "Keine")), 1)
						], 512), [[Ce, i.value.smtpSecurity]])])
					]),
					R("div", x5, [R("label", S5, [R("span", null, G(H(C)("rechnungswerk", "Benutzer")), 1), k(R("input", {
						"onUpdate:modelValue": t[36] ||= (e) => i.value.smtpUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, i.value.smtpUser]])]), R("label", C5, [R("span", null, G(H(C)("rechnungswerk", "Passwort")), 1), k(R("input", {
						"onUpdate:modelValue": t[37] ||= (e) => F.value = e,
						class: "rw-input",
						type: "password",
						placeholder: i.value.smtpPasswordSet ? H(C)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, w5), [[I, F.value]])])]),
					R("div", T5, [J(H(B), {
						disabled: !i.value.smtpHost || ve.value,
						onClick: Ye
					}, {
						default: S(() => [K(G(H(C)("rechnungswerk", "Verbindung testen")), 1)]),
						_: 1
					}, 8, ["disabled"]), ye.value ? (Z(), V("span", {
						key: 0,
						class: Y(["smtp-test__result", be.value ? "rw-ok" : "rw-err"])
					}, G(ye.value), 3)) : n("", !0)])
				], 512), [[y, m.value === "smtp"]]),
				k(R("section", E5, [
					R("h3", null, G(H(C)("rechnungswerk", "DATEV-Rückmeldung (IMAP, optional)")), 1),
					R("p", D5, G(H(C)("rechnungswerk", "DATEV bestätigt hochgeladene Belege per Antwort-Mail an die Absenderadresse. Mit diesem IMAP-Konto wird das Postfach periodisch geprüft und der Status (gesendet → bestätigt) automatisch gesetzt. In der Regel dasselbe Postfach wie der SMTP-Absender.")), 1),
					R("div", O5, [
						R("label", k5, [R("span", null, G(H(C)("rechnungswerk", "Server (Host)")), 1), k(R("input", {
							"onUpdate:modelValue": t[38] ||= (e) => i.value.imapHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "imap.example.com"
						}, null, 512), [[I, i.value.imapHost]])]),
						R("label", A5, [R("span", null, G(H(C)("rechnungswerk", "Port")), 1), k(R("input", {
							"onUpdate:modelValue": t[39] ||= (e) => i.value.imapPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "993"
						}, null, 512), [[
							I,
							i.value.imapPort,
							void 0,
							{ number: !0 }
						]])]),
						R("label", j5, [R("span", null, G(H(C)("rechnungswerk", "Verschlüsselung")), 1), k(R("select", {
							"onUpdate:modelValue": t[40] ||= (e) => i.value.imapSecurity = e,
							class: "rw-input"
						}, [...t[59] ||= [
							R("option", { value: "ssl" }, "SSL/TLS", -1),
							R("option", { value: "starttls" }, "STARTTLS", -1),
							R("option", { value: "tls" }, "TLS", -1)
						]], 512), [[Ce, i.value.imapSecurity]])])
					]),
					R("div", M5, [R("label", N5, [R("span", null, G(H(C)("rechnungswerk", "Benutzer")), 1), k(R("input", {
						"onUpdate:modelValue": t[41] ||= (e) => i.value.imapUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[I, i.value.imapUser]])]), R("label", P5, [R("span", null, G(H(C)("rechnungswerk", "Passwort")), 1), k(R("input", {
						"onUpdate:modelValue": t[42] ||= (e) => _e.value = e,
						class: "rw-input",
						type: "password",
						placeholder: i.value.imapPasswordSet ? H(C)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, F5), [[I, _e.value]])])]),
					J(H(_t), {
						modelValue: i.value.imapCleanup,
						disabled: !i.value.imapHost,
						"onUpdate:modelValue": t[43] ||= (e) => i.value.imapCleanup = e
					}, {
						default: S(() => [K(G(H(C)("rechnungswerk", "Bestätigte DATEV-Quittungen nach Verarbeitung in den Papierkorb verschieben (nur eigene, bestätigte Mails)")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"])
				], 512), [[y, m.value === "datev"]]),
				k(R("section", I5, [
					R("h3", null, G(H(C)("rechnungswerk", "Standardtexte")), 1),
					R("p", L5, G(H(C)("rechnungswerk", "Anrede-, Einleitungs- und Schlusstexte werden jetzt als Textbausteine verwaltet – getrennt für Rechnungen und Angebote, mit mehreren Vorlagen je Textbereich.")), 1),
					J(H(B), { onClick: h }, {
						icon: S(() => [J(go, { size: 20 })]),
						default: S(() => [K(" " + G(H(C)("rechnungswerk", "Textbausteine verwalten")), 1)]),
						_: 1
					})
				], 512), [[y, m.value === "texte"]]),
				k(R("section", R5, [
					R("h3", null, G(H(C)("rechnungswerk", "Zugriff & Administration")), 1),
					R("p", z5, G(H(C)("rechnungswerk", "Lege fest, wer RechnungsWerk nutzen darf. Nextcloud-Server-Administratoren sind immer Admin.")), 1),
					R("div", B5, [
						R("span", V5, G(H(C)("rechnungswerk", "App-Administratoren")), 1),
						R("p", H5, G(H(C)("rechnungswerk", "Dürfen Firmendaten, Nummernkreis, DATEV und den Zugriff festlegen.")), 1),
						J(H(Dt), {
							modelValue: j.value,
							"onUpdate:modelValue": t[44] ||= (e) => j.value = e,
							options: pe.value,
							loading: me.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: H(C)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: je
						}, {
							"no-options": S(() => [K(G(we.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					]),
					R("div", U5, [
						R("span", W5, G(H(C)("rechnungswerk", "Berechtigte Nutzer")), 1),
						R("p", G5, G(H(C)("rechnungswerk", "Dürfen Rechnungen anlegen, sehen, herunterladen und versenden.")), 1),
						J(H(Dt), {
							modelValue: M.value,
							"onUpdate:modelValue": t[45] ||= (e) => M.value = e,
							options: pe.value,
							loading: me.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: H(C)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: je
						}, {
							"no-options": S(() => [K(G(we.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					])
				], 512), [[y, m.value === "zugriff"]]),
				k(R("section", K5, [R("h3", null, G(H(C)("rechnungswerk", "WerkPlus")), 1), J(g8)], 512), [[y, m.value === "werkplus"]]),
				k(R("section", q5, [R("h3", null, G(H(C)("rechnungswerk", "API-Schlüssel")), 1), J(Cb)], 512), [[y, m.value === "apikeys"]]),
				k(R("section", J5, [R("h3", null, G(H(C)("rechnungswerk", "KI-Zugriff über MCP")), 1), J(qb)], 512), [[y, m.value === "mcp"]]),
				k(R("div", Y5, [J(H(B), {
					variant: "primary",
					disabled: H(r).saving || he.value,
					onClick: qe
				}, {
					icon: S(() => [J(py, { size: 20 })]),
					default: S(() => [K(" " + G(H(C)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])], 512), [[y, !["werkplus", "mcp"].includes(m.value)]])
			])])) : n("", !0),
			J(Dp, {
				open: b.value,
				name: H(C)("rechnungswerk", "Kleinunternehmer §19 aktivieren"),
				message: H(C)("rechnungswerk", "Damit werden künftige Rechnungen ohne Umsatzsteuer ausgewiesen (§19 UStG). Bestehende festgeschriebene Rechnungen bleiben unverändert. Fortfahren?"),
				confirmLabel: H(C)("rechnungswerk", "Aktivieren"),
				onClose: t[46] ||= (e) => b.value = !1,
				onConfirm: Pe
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			J(Dp, {
				open: x.value,
				name: H(C)("rechnungswerk", "Automatischen DATEV-Versand aktivieren"),
				message: H(C)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben automatisch eine E-Mail mit der E-Rechnung an die hinterlegte DATEV-Upload-Mail gesendet. Fortfahren?"),
				confirmLabel: H(C)("rechnungswerk", "Aktivieren"),
				onClose: t[47] ||= (e) => x.value = !1,
				onConfirm: Le
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			J(Dp, {
				open: ne.value,
				name: H(C)("rechnungswerk", "Automatische Ablage aktivieren"),
				message: H(C)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben die ZUGFeRD-PDF automatisch im gewählten Ordner abgelegt. Alle Personen mit Zugriff auf den Ordner können die Rechnungen sehen. Fortfahren?"),
				confirmLabel: H(C)("rechnungswerk", "Aktivieren"),
				onClose: t[48] ||= (e) => ne.value = !1,
				onConfirm: ze
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			J(Dp, {
				open: re.value,
				name: H(C)("rechnungswerk", "Nummernkreis auf „Fortlaufend“ stellen"),
				message: H(C)("rechnungswerk", "Der Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Der Modus wirkt sich auf alle künftig festgeschriebenen Rechnungen aus. Fortfahren?"),
				confirmLabel: H(C)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[49] ||= (e) => re.value = !1,
				onConfirm: Ve
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			J(Dp, {
				open: ie.value,
				name: H(C)("rechnungswerk", "Angebots-Nummernkreis auf „Fortlaufend“ stellen"),
				message: H(C)("rechnungswerk", "Der Angebots-Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Fortfahren?"),
				confirmLabel: H(C)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[50] ||= (e) => ie.value = !1,
				onConfirm: Ue
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-ff8f686d"]]), Z5 = { class: "rw-view" }, Q5 = { class: "rw-view__head" }, $5 = { class: "rw-view__actions" }, e7 = ["placeholder", "aria-label"], t7 = { class: "rw-hint" }, n7 = {
	key: 2,
	class: "rw-table-wrap"
}, r7 = { class: "rw-table" }, i7 = { class: "rw-muted" }, a7 = 50, o7 = [
	{
		path: "/",
		redirect: { name: "invoices" }
	},
	{
		path: "/invoices",
		name: "invoices",
		component: Dd
	},
	{
		path: "/invoices/new",
		name: "invoice-new",
		component: Gg
	},
	{
		path: "/invoices/:id",
		name: "invoice-detail",
		component: Gg,
		props: !0
	},
	{
		path: "/quotes",
		name: "quotes",
		component: c_
	},
	{
		path: "/quotes/new",
		name: "quote-new",
		component: Gg
	},
	{
		path: "/quotes/:id",
		name: "quote-detail",
		component: Gg,
		props: !0
	},
	{
		path: "/customers",
		name: "customers",
		component: sy
	},
	{
		path: "/reports",
		name: "reports",
		component: e0
	},
	{
		path: "/products",
		name: "products",
		component: D0
	},
	{
		path: "/text-snippets",
		name: "text-snippets",
		component: rv
	},
	{
		path: "/me",
		name: "my-contact",
		component: B2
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
						let i = await Up(r.value.trim(), a7, e);
						if (n !== l) return;
						let a = new Set(t.value.map((e) => e.id));
						t.value = e === 0 ? i : [...t.value, ...i.filter((e) => !a.has(e.id))], o.value = i.length === a7;
					} catch {
						n === l && (s.value = C("rechnungswerk", "Das Protokoll konnte nicht geladen werden."));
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
					return Z(), V("div", Z5, [
						R("div", Q5, [R("h2", null, G(H(C)("rechnungswerk", "Protokoll")), 1), R("div", $5, [k(R("input", {
							"onUpdate:modelValue": l[0] ||= (e) => r.value = e,
							class: "rw-input",
							type: "search",
							placeholder: H(C)("rechnungswerk", "Nach Nummer filtern"),
							"aria-label": H(C)("rechnungswerk", "Nach Nummer filtern")
						}, null, 8, e7), [[I, r.value]])])]),
						R("p", t7, G(H(C)("rechnungswerk", "Wer was an Rechnungen und Angeboten getan hat, auch über API-Schlüssel. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1),
						s.value ? (Z(), N(H($), {
							key: 0,
							type: "error",
							text: s.value
						}, null, 8, ["text"])) : n("", !0),
						a.value && t.value.length === 0 && !s.value ? (Z(), N(H(Rt), {
							key: 1,
							name: H(C)("rechnungswerk", "Keine Einträge")
						}, {
							icon: S(() => [J(Ko, { size: 20 })]),
							_: 1
						}, 8, ["name"])) : t.value.length > 0 ? (Z(), V("div", n7, [R("table", r7, [R("thead", null, [R("tr", null, [
							R("th", null, G(H(C)("rechnungswerk", "Zeitpunkt")), 1),
							R("th", null, G(H(C)("rechnungswerk", "Beleg")), 1),
							R("th", null, G(H(C)("rechnungswerk", "Vorgang")), 1),
							R("th", null, G(H(C)("rechnungswerk", "Durch")), 1)
						])]), R("tbody", null, [(Z(!0), V(T, null, X(t.value, (e) => (Z(), V("tr", { key: e.id }, [
							R("td", i7, G(H(qp)(e.createdAt)), 1),
							R("td", null, [e.documentExists ? (Z(), N(d, {
								key: 0,
								to: c(e)
							}, {
								default: S(() => [K(G(H(Kp)(e)), 1)]),
								_: 2
							}, 1032, ["to"])) : (Z(), V(T, { key: 1 }, [K(G(H(Kp)(e)), 1)], 64))]),
							R("td", null, G(H(Wp)(e.action)), 1),
							R("td", null, G(H(Gp)(e)), 1)
						]))), 128))])])])) : n("", !0),
						o.value ? (Z(), N(H(B), {
							key: 3,
							disabled: i.value,
							onClick: f
						}, {
							default: S(() => [K(G(H(C)("rechnungswerk", "Mehr laden")), 1)]),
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
		component: X5
	}
], s7 = bi({
	history: Zr(),
	routes: o7
});
// src/main.js
document.addEventListener("DOMContentLoaded", () => {
	let e = Ee(fc);
	e.use(cn()), e.use(s7), e.use(Ut, { themes: { tooltip: { delay: {
		show: 100,
		hide: 0
	} } } }), e.mount(".app-rechnungswerk");
});
