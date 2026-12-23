import { $ as e, $n as t, $t as n, An as r, At as i, B as a, Bn as o, Bt as s, C as c, Cn as l, Ct as u, D as d, Dn as f, Dt as p, E as m, En as h, Et as g, F as _, Fn as v, Ft as y, G as ee, Gn as b, Gt as x, H as te, Hn as ne, Ht as S, I as C, In as w, J as re, Jn as T, Jt as E, K as ie, Kn as ae, Kt as D, L as oe, Ln as se, Lt as ce, Mn as O, Mt as le, N as ue, Nn as de, Nt as fe, O as pe, On as me, Ot as k, P as he, Pn as ge, Q as A, Qt as j, R as _e, Rn as M, Rt as ve, S as ye, Sn as N, St as be, T as xe, Tn as Se, Tt as Ce, U as we, Un as Te, Ut as Ee, V as et, Vn as tt, Vt as P, W as nt, Wn as rt, Wt as it, X as at, Xn as ot, Xt as F, Y as st, Yn as ct, Yt as I, Z as lt, Zn as ut, Zt as dt, _ as ft, _n as pt, _t as mt, a as ht, an as L, ar as gt, at as _t, bn as vt, bt as yt, cn as bt, ct as xt, dn as St, dt as Ct, en as R, et as wt, f as Tt, fn as Et, ft as en, g as tn, gn as nn, gt as rn, h as an, hn as on, ht as z, i as sn, in as B, ir as cn, it as ln, jt as un, k as dn, kt as fn, ln as pn, lt as mn, m as hn, mn as gn, mt as _n, n as vn, nn as V, nr as H, nt as yn, o as bn, on as U, or as W, ot as xn, p as Sn, pn as G, pt as Cn, q as wn, qn as Tn, qt as En, r as er, rn as tr, rr as K, rt as nr, s as rr, sn as ir, st as ar, t as or, tn as q, tr as sr, tt as cr, un as lr, ut as J, v as ur, vn as dr, vt as fr, w as pr, wn as mr, wt as hr, xn as Y, xt as gr, y as _r, yn as vr, yt as yr, z as br, zn as X, zt as xr } from "./NcSelect-CuSDYClI.chunk.mjs";
// node_modules/pinia/dist/pinia.js
var Sr = typeof window < "u", Cr, wr = (e) => Cr = e, Tr = Symbol();
function Er(e) {
	return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var ei = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof global == "object" && global.global === global ? global : typeof globalThis == "object" ? globalThis : { HTMLElement: null };
function ti(e, { autoBom: t = !1 } = {}) {
	return t && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob(["﻿", e], { type: e.type }) : e;
}
function ni(e, t, n) {
	let r = new XMLHttpRequest();
	r.open("GET", e), r.responseType = "blob", r.onload = function() {
		si(r.response, t, n);
	}, r.onerror = function() {
		console.error("could not download file");
	}, r.send();
}
function ri(e) {
	let t = new XMLHttpRequest();
	t.open("HEAD", e, !1);
	try {
		t.send();
	} catch {}
	return t.status >= 200 && t.status <= 299;
}
function ii(e) {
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
var ai = typeof navigator == "object" ? navigator : { userAgent: "" }, oi = /Macintosh/.test(ai.userAgent) && /AppleWebKit/.test(ai.userAgent) && !/Safari/.test(ai.userAgent), si = Sr ? typeof HTMLAnchorElement < "u" && "download" in HTMLAnchorElement.prototype && !oi ? function(e, t = "download", n) {
	let r = document.createElement("a");
	r.download = t, r.rel = "noopener", typeof e == "string" ? (r.href = e, r.origin === location.origin ? ii(r) : ri(r.href) ? ni(e, t, n) : (r.target = "_blank", ii(r))) : (r.href = URL.createObjectURL(e), setTimeout(function() {
		URL.revokeObjectURL(r.href);
	}, 4e4), setTimeout(function() {
		ii(r);
	}, 0));
} : "msSaveOrOpenBlob" in ai ? function(e, t = "download", n) {
	if (typeof e == "string") {
		if (ri(e)) ni(e, t, n);
		else {
			let t = document.createElement("a");
			t.href = e, t.target = "_blank", setTimeout(function() {
				ii(t);
			});
		}
	} else navigator.msSaveOrOpenBlob(ti(e, n), t);
} : function(e, t, n, r) {
	if ((r ||= open("", "_blank")) && (r.document.title = r.document.body.innerText = "downloading..."), typeof e == "string") return ni(e, t, n);
	let i = e.type === "application/octet-stream", a = /constructor/i.test(String(ei.HTMLElement)) || "safari" in ei, o = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((o || i && a || oi) && typeof FileReader < "u") {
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
} : () => {}, { assign: ci } = Object;
function li() {
	let e = o(!0), t = e.run(() => T({})), n = [], r = [], i = b({
		install(e) {
			wr(i), i._a = e, e.provide(Tr, i), e.config.globalProperties.$pinia = i, r.forEach((e) => n.push(e)), r = [];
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
var ui = () => {};
function di(e, t, n, r = ui) {
	e.add(t);
	let i = () => {
		e.delete(t) && r();
	};
	return !n && tt() && ae(i), i;
}
function fi(e, ...t) {
	e.forEach((e) => {
		e(...t);
	});
}
var pi = (e) => e(), mi = Symbol(), hi = Symbol();
function gi(e, t) {
	e instanceof Map && t instanceof Map ? t.forEach((t, n) => e.set(n, t)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
	for (let n in t) {
		if (!Object.hasOwn(t, n)) continue;
		let r = t[n], i = e[n];
		if (Er(i) && Er(r) && Object.hasOwn(e, n) && !Te(r) && !ne(r)) {
			e[n] = gi(i, r);
			let t = ut(e)[n];
			Te(t) && rt(t) && sr(t);
		} else e[n] = r;
	}
	return e;
}
var _i = Symbol();
function vi(e) {
	return !e || typeof e != "object" || !Object.hasOwn(e, _i);
}
var { assign: yi } = Object;
function bi(e) {
	return !!(Te(e) && e.effect);
}
function xi(e, n, r, i) {
	let { state: a, actions: o, getters: s } = n, c = r.state.value[e];
	return Si(e, function() {
		return c || 
		/* istanbul ignore if */
		(r.state.value[e] = a ? a() : {}), yi(t(r.state.value[e]), o, Object.keys(s || {}).reduce((t, n) => (t[n] = b(j(() => {
			wr(r);
			let t = r._s.get(e);
			return s[n].call(t, t);
		})), t), {}));
	}, n, r, i, !0);
}
function Si(e, t, n = {}, r, i, a) {
	let s, c = yi({ actions: {} }, n), l = { deep: !0 }, u, d, f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), m, h = r.state.value[e];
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
		}) : (gi(r.state.value[e], t), n = {
			type: "patch object",
			payload: t,
			storeId: e,
			events: m
		});
		let i = g = Symbol();
		gn().then(() => {
			g === i && (u = !0);
		}), d = !0, fi(f, n, r.state.value[e]);
	}
	let v = a ? function() {
		let { state: e } = n, t = e ? e() : {};
		this.$patch((e) => {
			yi(e, t);
		});
	} : ui, y = (t, n = "") => {
		if (mi in t) return t[hi] = n, t;
		let i = function() {
			wr(r);
			let n = Array.from(arguments), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s;
			fi(p, {
				args: n,
				name: i[hi],
				store: b,
				after: function(e) {
					a.add(e);
				},
				onError: function(e) {
					o.add(e);
				}
			});
			try {
				s = t.apply(this && this.$id === e ? this : b, n);
			} catch (e) {
				throw fi(o, e), e;
			}
			return s instanceof Promise ? s.then((e) => (fi(a, e), e)).catch((e) => (fi(o, e), Promise.reject(e))) : (fi(a, s), s);
		};
		return i[mi] = !0, i[hi] = n, i;
	}, ee = {
		_p: r,
		$id: e,
		$onAction: di.bind(null, p),
		$patch: _,
		$reset: v,
		$subscribe(t, n = {}) {
			if (f.has(t)) return ui;
			let i = di(f, t, n.detached, () => a()), a = s.run(() => w(() => r.state.value[e], (r) => {
				(n.flush === "sync" ? d : u) && t({
					storeId: e,
					type: "direct",
					events: m
				}, r);
			}, yi({}, l, n)));
			return i;
		},
		$dispose: function() {
			s.stop(), f.clear(), p.clear(), r._s.delete(e);
		}
	}, b = Tn(ee);
	r._s.set(e, b);
	let x = (r._a && r._a.runWithContext || pi)(() => r._e.run(() => (s = o()).run(() => t({ action: y }))));
	for (let t in x) {
		let n = x[t];
		Te(n) && !bi(n) || ne(n) ? a || (h && vi(n) && (Te(n) ? n.value = h[t] : (n instanceof Set || n instanceof Map ? n.clear() : Array.isArray(n) && (n.length = 0), gi(n, h[t]))), r.state.value[e][t] = n) : typeof n == "function" && (x[t] = y(n, t), c.actions[t] = n);
	}
	return yi(b, x), yi(ut(b), x), Object.defineProperty(b, "$state", {
		get: () => r.state.value[e],
		set: (e) => {
			_((t) => {
				yi(t, e);
			});
		}
	}), r._p.forEach((e) => {
		let t = s.run(() => e({
			store: b,
			app: r._a,
			pinia: r,
			options: c
		}));
		yi(b, t);
	}), h && a && n.hydrate && n.hydrate(b.$state, h), d = u = !0, b;
}
function Ci(e, t, n) {
	let r, i = typeof t == "function";
	r = i ? n : t;
	function a(n, a) {
		let o = lr();
		return (n ||= o ? St(Tr, null) : null) && wr(n), (n = Cr)._s.has(e) || (i ? Si(e, t, r, n) : xi(e, r, n)), n._s.get(e);
	}
	return a.$id = e, a;
}
// node_modules/vue-router/dist/typeGuards-a487bc08.js
var wi = /#/g, Ti = /&/g, Ei = /\//g, ea = /=/g, ta = /\?/g, na = /\+/g, ra = /'/g, ia = /%5B/g, aa = /%5D/g, oa = /%5E/g, sa = /%60/g, ca = /%7B/g, la = /%7C/g, ua = /%7D/g, da = /%20/g;
function fa(e) {
	return e == null ? "" : encodeURI("" + e).replace(la, "|").replace(ia, "[").replace(aa, "]");
}
function pa(e) {
	return fa(e).replace(na, "%2B").replace(da, "+").replace(wi, "%23").replace(Ti, "%26").replace(ra, "%27").replace(sa, "`").replace(ca, "{").replace(ua, "}").replace(oa, "^");
}
function ma(e) {
	return pa(e).replace(ea, "%3D");
}
function ha(e) {
	if (e == null) return null;
	try {
		return decodeURIComponent("" + e);
	} catch {}
	return "" + e;
}
var ga = /\/$/, _a = (e) => e.replace(ga, "");
function va(e, t, n = "/") {
	let r, i = {}, a = "", o = "", s = t.indexOf("#"), c = t.indexOf("?");
	return (c = s >= 0 && c > s ? -1 : c) >= 0 && (r = t.slice(0, c), a = t.slice(c, s > 0 ? s : t.length), i = e(a.slice(1))), s >= 0 && (r ??= t.slice(0, s), o = t.slice(s, t.length)), r = Ta(r ?? t, n), {
		fullPath: r + a + o,
		path: r,
		query: i,
		hash: ha(o)
	};
}
function ya(e, t) {
	return !t || !e.toLowerCase().startsWith(t.toLowerCase()) ? e : e.slice(t.length) || "/";
}
function ba(e, t, n) {
	let r = t.matched.length - 1, i = n.matched.length - 1;
	return r > -1 && r === i && xa(t.matched[r], n.matched[i]) && Sa(t.params, n.params) && e(t.query) === e(n.query) && t.hash === n.hash;
}
function xa(e, t) {
	return (e.aliasOf || e) === (t.aliasOf || t);
}
function Sa(e, t) {
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (var n in e) if (!Ca(e[n], t[n])) return !1;
	return !0;
}
function Ca(e, t) {
	return fr(e) ? wa(e, t) : fr(t) ? wa(t, e) : (e && e.valueOf()) === (t && t.valueOf());
}
function wa(e, t) {
	return fr(t) ? e.length === t.length && e.every((e, n) => e === t[n]) : e.length === 1 && e[0] === t;
}
function Ta(e, t) {
	if (mt(e)) return e;
	if (!e) return t;
	let n = t.split("/"), r = e.split("/"), i = r[r.length - 1];
	(i === ".." || i === ".") && r.push("");
	let a = n.length - 1, o, s;
	for (o = 0; o < r.length; o++) if ((s = r[o]) !== ".") {
		if (s === "..") a > 1 && a--;
		else break;
	}
	return n.slice(0, a).join("/") + "/" + r.slice(o).join("/");
}
var Ea = {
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
function eo(e) {
	let t = {};
	for (let n in Ea) Object.defineProperty(t, n, {
		get: () => e.value[n],
		enumerable: !0
	});
	return ct(t);
}
function to(e) {
	return typeof e == "string" || typeof e == "symbol";
}
// node_modules/vue-router/dist/RouterView-9b4182bc.js
var no = typeof document < "u";
function ro(e) {
	let t = St(g), n = St(Ce), r = j(() => {
		let n = H(e.to);
		return t.resolve(n);
	}), i = j(() => {
		let { matched: e } = r.value, { length: t } = e, i = e[t - 1], a = n.matched;
		if (!i || !a.length) return -1;
		let o = a.findIndex(xa.bind(null, i));
		if (o > -1) return o;
		let s = co(e[t - 2]);
		return t > 1 && co(i) === s && a[a.length - 1].path !== s ? a.findIndex(xa.bind(null, e[t - 2])) : o;
	}), a = j(() => i.value > -1 && so(n.params, r.value.params)), o = j(() => i.value > -1 && i.value === n.matched.length - 1 && Sa(n.params, r.value.params));
	return {
		route: r,
		href: j(() => r.value.href),
		isActive: a,
		isExactActive: o,
		navigate: function(n = {}) {
			if (oo(n)) {
				n.preventDefault?.();
				let r = t[H(e.replace) ? "replace" : "push"](H(e.to)).catch(hr);
				return e.viewTransition && typeof document < "u" && "startViewTransition" in document && document.startViewTransition(() => r), r;
			}
			return Promise.resolve();
		}
	};
}
var io = /* @__PURE__ */ U({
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
	useLink: ro,
	setup(e, { slots: t }) {
		let n = Tn(ro(e)), { options: r } = St(g), i = j(() => ({
			[lo(e.activeClass, r.linkActiveClass, "router-link-active")]: n.isActive,
			[lo(e.exactActiveClass, r.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
		}));
		return () => {
			var r;
			let a = t.default && ((r = t.default(n)).length === 1 ? r[0] : r);
			return e.custom ? a : pn("a", {
				"aria-current": n.isExactActive ? e.ariaCurrentValue : null,
				href: n.href,
				onClick: n.navigate,
				class: i.value
			}, a);
		};
	}
}), ao = /\b_blank\b/i;
function oo(e, t = e.currentTarget) {
	return !(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || e.defaultPrevented || e.button || ao.test(t?.getAttribute?.("target") || ""));
}
function so(e, t) {
	for (let n in t) {
		let r = t[n], i = e[n];
		if (fr(r)) {
			if (!fr(i) || i.length !== r.length || r.some((e, t) => e.valueOf() !== i[t].valueOf())) return !1;
		} else if (r !== i) return !1;
	}
	return !0;
}
function co(e) {
	return e ? e.aliasOf ? e.aliasOf.path : e.path : "";
}
var lo = (e, t, n) => e ?? t ?? n;
function uo(e, t) {
	let n = St(p), r = j(() => e.route || n.value), i = St(fn, 0), a = j(() => {
		let e = H(i), { matched: t } = r.value, n;
		for (; (n = t[e]) && !n.components;) e++;
		return e;
	}), o = j(() => r.value.matched[a.value]);
	N(fn, j(() => a.value + 1)), N(be, o), N(p, r), N(Ce, eo(r));
	let s = /* @__PURE__ */ new Set();
	N(k, s);
	let c = ot(), l = Ea;
	return w(() => [
		c.value,
		o.value,
		e.name
	], ([e, n, r], [i, a, o]) => {
		n && a && a !== n && e && e === i && (n.leaveGuards.size || (n.leaveGuards = a.leaveGuards), n.updateGuards.size || (n.updateGuards = a.updateGuards)), t && e && n && (!a || !xa(n, a) || !i) && t(e, n, r);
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
function fo(e, t, n) {
	(t.enterCallbacks && t.enterCallbacks[n] || []).forEach((t) => t(e));
}
function po(e, t) {
	if (!e) return null;
	let n = e(t);
	return n.length === 1 ? n[0] : n;
}
var mo = /* @__PURE__ */ U({
	name: "RouterView",
	inheritAttrs: !1,
	props: {
		name: {
			type: String,
			default: "default"
		},
		route: Object
	},
	compatConfig: { MODE: 3 },
	setup(e, { attrs: t, slots: n }) {
		let [r, i, a, o, s] = uo(e, fo), { app: c } = ir().appContext;
		return () => {
			let s = r.value, l = e.name, u = i.value, d = u && u.components[l];
			if (!d) return po(n.default, {
				Component: d,
				route: s
			});
			let f = (e) => {
				u.instances && (u.instances[l] = a.value), gn(() => {
					for (; !e.el && e.component;) e = e.component.subTree;
					e.el?.getRootNode() === c._container.getRootNode() && o(s);
				});
			}, p = u.props[l], m = p ? p === !0 ? s.params : typeof p == "function" ? p(s) : p : null, h = pn(d, z({}, m, t, {
				onVnodeUnmounted: (e) => {
					e.component.isUnmounted && u.instances && (u.instances[l] = null);
				},
				onVnodeMounted: f,
				onVnodeUpdated: f,
				ref: a
			}));
			return po(n.default, {
				Component: h,
				route: s
			}) || h;
		};
	}
});
// node_modules/vue-router/dist/devtools-e9b65c50.js
function ho(e) {
	if (!e) {
		if (no) {
			let t = document.querySelector("base");
			e = t && t.getAttribute("href") || "/", e = e.replace(/^\w+:\/\/[^/]+/, "");
		} else e = "/";
	}
	return e[0] !== "/" && e[0] !== "#" && (e = "/" + e), _a(e);
}
var go = /^[^#]+#/;
function _o(e, t) {
	return e.replace(go, "#") + t;
}
function vo(e) {
	let t;
	if ("el" in e) {
		let n = e.el, r = typeof n == "string" && n.startsWith("#"), i = typeof n == "string" ? r ? document.getElementById(n.slice(1)) : document.querySelector(n) : n;
		if (!i) return;
		t = function(e, t) {
			let n = document.documentElement.getBoundingClientRect(), r = e.getBoundingClientRect();
			return {
				behavior: t.behavior,
				left: r.left - n.left - (t.left || 0),
				top: r.top - n.top - (t.top || 0)
			};
		}(i, e);
	} else t = e;
	"scrollBehavior" in document.documentElement.style ? window.scrollTo(t) : window.scrollTo(t.left == null ? window.scrollX : t.left, t.top == null ? window.scrollY : t.top);
}
var yo = "vue-router:scroll", bo = /*#__PURE__*/ function() {
	try {
		return z({}, JSON.parse(sessionStorage[yo]));
	} catch {
		return {};
	}
}();
function xo() {
	try {
		sessionStorage[yo] = JSON.stringify(bo);
	} catch {}
}
function So(e, t) {
	let n = history.state?.position ?? window.navigation?.currentEntry?.index;
	return (n == null ? -1 : n - t) + e;
}
function Co(e, t = 0) {
	history.scrollRestoration === "manual" && (bo[So(e, t)] = {
		left: window.scrollX,
		top: window.scrollY
	}, xo());
}
function wo(e, t = !1) {
	for (let n in bo) {
		let r = parseInt(n, 10);
		(r === e || !t && r > e) && delete bo[n];
	}
	xo();
}
function To(e, t) {
	let { pathname: n, search: r, hash: i } = t, a = e.indexOf("#");
	if (a > -1) {
		let t = i.includes(e.slice(a)) ? e.slice(a).length : 1, n = i.slice(t);
		return n[0] !== "/" && (n = "/" + n), ya(n, "");
	}
	return ya(n, e) + r + i;
}
function Eo(e, t, n, r) {
	let i = [], a = [], o = null, s = ({ state: a }) => {
		let s = To(e, location), c = n.value, l = t.value, u = 0;
		if (a) {
			if (n.value = s, t.value = a, o && o === c) {
				o = null;
				return;
			}
			u = l ? a.position - l.position : 0;
		} else t.value = z({}, l, {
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
		Co(n.value);
	}
	return window.addEventListener("popstate", s), window.addEventListener("pagehide", c), {
		pauseListeners: function() {
			o = n.value;
		},
		listen: function(e) {
			i.push(e);
			let t = () => {
				let t = i.indexOf(e);
				t > -1 && i.splice(t, 1);
			};
			return a.push(t), t;
		},
		destroy: function() {
			for (let e of a) e();
			a = [], window.removeEventListener("popstate", s), window.removeEventListener("pagehide", c);
		}
	};
}
function es(e, t, n, r = !1) {
	return {
		back: e,
		current: t,
		forward: n,
		replaced: r,
		position: window.history.length
	};
}
function ts(e) {
	let { history: t, location: n } = window, r = { value: To(e, n) }, i = { value: t.state };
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
	return {
		location: r,
		state: i,
		push: function(e, n) {
			let o = z({}, i.value, t.state, { forward: e });
			a(o.current, o, !0), wo(o.position), Co(o.current), a(e, z({}, es(r.value, e, null), { position: o.position + 1 }, n), !1), r.value = e;
		},
		replace: function(e, n) {
			let o = z({}, t.state, es(i.value.back, e, i.value.forward, !0), n, { position: i.value.position });
			a(e, o, !0), wo(o.position, !0), r.value = e;
		}
	};
}
function ns(e) {
	e = ho(e);
	let t = ts(e), n = Eo(e, t.state, t.location, t.replace), r = z({
		location: "",
		base: e,
		go: function(e, t = !0) {
			t || n.pauseListeners(), history.go(e);
		},
		createHref: _o.bind(null, e)
	}, t, n);
	return Object.defineProperty(r, "location", {
		enumerable: !0,
		get: () => t.location.value
	}), Object.defineProperty(r, "state", {
		enumerable: !0,
		get: () => t.state.value
	}), r;
}
var rs = {
	type: 0,
	value: ""
}, is = /[a-zA-Z0-9_]/;
function as(e) {
	if (!e) return [[]];
	if (e === "/") return [[rs]];
	if (!mt(e)) throw Error(`Invalid path "${e}"`);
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
			c === "(" ? n = 2 : is.test(c) ? f() : (d(), n = 0, c !== "*" && c !== "?" && c !== "+" && s--);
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
function os(e) {
	let t = {};
	if (e === "" || e === "?") return t;
	let n = (e[0] === "?" ? e.slice(1) : e).split("&");
	for (let e = 0; e < n.length; ++e) {
		let r = n[e].replace(na, " "), i = r.indexOf("="), a = ha(i < 0 ? r : r.slice(0, i)), o = i < 0 ? null : ha(r.slice(i + 1));
		if (a in t) {
			let e = t[a];
			fr(e) || (e = t[a] = [e]), e.push(o);
		} else t[a] = o;
	}
	return t;
}
function ss(e) {
	let t = "";
	for (let n in e) {
		let r = e[n];
		n = ma(n), r == null ? r !== void 0 && (t += (t.length ? "&" : "") + n) : (fr(r) ? r.map((e) => e && pa(e)) : [r && pa(r)]).forEach((e) => {
			e !== void 0 && (t += (t.length ? "&" : "") + n, e != null && (t += "=" + e));
		});
	}
	return t;
}
function cs(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[n] = fr(r) ? r.map((e) => e == null ? null : "" + e) : r == null ? r : "" + r);
	}
	return t;
}
function ls() {
	let e = [];
	return {
		add: function(t) {
			return e.push(t), () => {
				let n = e.indexOf(t);
				n > -1 && e.splice(n, 1);
			};
		},
		list: () => e.slice(),
		reset: function() {
			e = [];
		}
	};
}
// node_modules/vue-router/dist/navigationGuards-a8eb8303.js
function us(e, t, n) {
	if (St(me, null)) return;
	let r = e.value;
	if (!r) return;
	let i = r, a = () => {
		i[t].delete(n);
	};
	vt(a), dr(a), on(() => {
		let r = e.value;
		r && (i = r), i[t].add(n);
	}), i[t].add(n);
}
function ds(e, t, n, r, i, a = (e) => e()) {
	let o = r && (r.enterCallbacks[i] = r.enterCallbacks[i] || []);
	return () => new Promise((s, c) => {
		let l = (e) => {
			e === !1 ? c(rn(4, {
				from: n,
				to: t
			})) : e instanceof Error ? c(e) : typeof e == "string" || e && typeof e == "object" ? c(rn(2, {
				from: t,
				to: e
			})) : (o && r.enterCallbacks[i] === o && typeof e == "function" && o.push(e), s());
		}, u = a(() => e.call(r ? r.instances[i] : void 0, t, n, l)), d = Promise.resolve(u);
		e.length < 3 && (d = d.then(l)), d.catch((e) => c(e));
	});
}
function fs(e, t) {
	return e.__vapor ? void 0 : (e.__vccOpts || e)[t];
}
function ps(e, t, n, r, i = (e) => e()) {
	let a = [];
	for (let o of e) for (let e in o.components) {
		let s = o.components[e];
		if (t === "beforeRouteEnter" || o.instances[e]) {
			if (gr(s)) {
				let c = fs(s, t);
				c && a.push(ds(c, n, r, o, e, i));
			} else {
				let c = s();
				a.push(() => c.then((a) => {
					if (!a) throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);
					let s = yr(a) ? a.default : a;
					o.mods[e] = a, o.components[e] = s;
					let c = fs(s, t);
					return c && ds(c, n, r, o, e, i)();
				}));
			}
		}
	}
	return a;
}
function ms(e, t) {
	let n = [], r = [], i = [], a = Math.max(t.matched.length, e.matched.length);
	for (let o = 0; o < a; o++) {
		let a = t.matched[o];
		a && (e.matched.find((e) => xa(e, a)) ? r.push(a) : n.push(a));
		let s = e.matched[o];
		s && (t.matched.find((e) => xa(e, s)) || i.push(s));
	}
	return [
		n,
		r,
		i
	];
}
// node_modules/vue-router/dist/useApi-d90e6499.js
function hs() {
	return St(g);
}
function gs(e) {
	return St(Ce);
}
var _s = "[^/]+?", vs = {
	sensitive: !1,
	strict: !1,
	start: !0,
	end: !0
}, ys = /[.+*?^${}()[\]/\\|]/g;
function bs(e, t) {
	let n = z({}, vs, t), r = [], i = n.start ? "^" : "", a = [], o = e.some((e) => e.some((e) => e.type === 1 && /\\[1-9k]/.test(e.regexp || "")));
	for (let t of e) {
		let e = t.length ? [] : [90];
		n.strict && !t.length && (i += "/");
		for (let r = 0; r < t.length; r++) {
			let s = t[r], c = 40 + (n.sensitive ? .25 : 0);
			if (s.type === 0) r || (i += "/"), i += s.value.replace(ys, "\\$&"), c += 40;
			else if (s.type === 1) {
				let { value: e, repeatable: n, optional: l, regexp: u } = s;
				a.push({
					name: e,
					repeatable: n,
					optional: l
				});
				let d = u || _s;
				if (d !== _s) {
					c += 10;
					try {
						RegExp(`(${d})`);
					} catch (t) {
						throw Error(`Invalid custom RegExp for param "${e}" (${d}): ` + t.message);
					}
				}
				let f = n && d !== ".+" && d !== ".*" ? `((?:${d})(?:/(?:${d}))*)` : `(${d})`, p = t[r + 1], m = t[r + 2];
				o || u || n || !m || m.type !== 1 || m.regexp || p.type !== 0 || (f = `([^/](?:(?!${p.value.replace(ys, "\\$&")})[^/])*)`), r || (f = l && t.length < 2 ? `(?:/${f})` : "/" + f), l && (f += "?"), i += f, c += 20, l && (c += -8), n && (c += -20), d === ".*" && (c += -50);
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
	return {
		re: s,
		score: r,
		keys: a,
		parse: function(e) {
			let t = e.match(s), n = {};
			if (!t) return null;
			for (let e = 1; e < t.length; e++) {
				let r = t[e] || "", i = a[e - 1];
				n[i.name] = r && i.repeatable ? r.split("/") : r;
			}
			return n;
		},
		stringify: function(t) {
			let n = "", r = !1;
			for (let i of e) {
				r && n.endsWith("/") || (n += "/"), r = !1;
				for (let e of i) if (e.type === 0) n += e.value;
				else if (e.type === 1) {
					let { value: a, repeatable: o, optional: s } = e, c = a in t ? t[a] : "";
					if (fr(c) && !o) throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);
					let l = fr(c) ? c.join("/") : c;
					if (!l) {
						if (s) i.length < 2 && (n.endsWith("/") ? n = n.slice(0, -1) : r = !0);
						else throw Error(`Missing required param "${a}"`);
					}
					n += l;
				}
			}
			return n || "/";
		}
	};
}
function xs(e, t) {
	let n = 0;
	for (; n < e.length && n < t.length;) {
		let r = t[n] - e[n];
		if (r) return r;
		n++;
	}
	return e.length < t.length ? e.length === 1 && e[0] === 80 ? -1 : 1 : e.length > t.length ? t.length === 1 && t[0] === 80 ? 1 : -1 : 0;
}
function Ss(e, t) {
	let n = 0, r = e.score, i = t.score;
	for (; n < r.length && n < i.length;) {
		let e = xs(r[n], i[n]);
		if (e) return e;
		n++;
	}
	if (Math.abs(i.length - r.length) === 1) {
		if (Cs(r)) return 1;
		if (Cs(i)) return -1;
	}
	return i.length - r.length;
}
function Cs(e) {
	let t = e[e.length - 1];
	return e.length > 0 && t[t.length - 1] < 0;
}
var ws = {
	strict: !1,
	end: !0,
	sensitive: !1
};
function Ts(e, t, n) {
	let r = bs(as(e.path), n), i = z(r, {
		record: e,
		parent: t,
		children: [],
		alias: []
	});
	return t && !i.record.aliasOf == !t.record.aliasOf && t.children.push(i), i;
}
function Es(e, t) {
	let n = [], r = /* @__PURE__ */ new Map();
	t = u(ws, t);
	function i(e, n, r) {
		let s = !r, c = tc(e);
		c.aliasOf = r && r.record;
		let l = u(t, e), d = [c];
		if ("alias" in e) {
			let t = typeof e.alias == "string" ? [e.alias] : e.alias;
			for (let e of t) d.push(tc(z({}, c, {
				components: r ? r.record.components : c.components,
				path: e,
				aliasOf: r ? r.record : c
			})));
		}
		let f, p;
		for (let t of d) {
			let { path: u } = t;
			if (n && !mt(u)) {
				let e = n.record.path, r = e[e.length - 1] === "/" ? "" : "/";
				t.path = n.record.path + (u && r + u);
			}
			if (f = Ts(t, n, l), r ? r.alias.push(f) : ((p ||= f) !== f && p.alias.push(f), s && e.name && !rc(f) && a(e.name)), sc(f) && o(f), c.children) {
				let e = c.children;
				for (let t = 0; t < e.length; t++) i(e[t], f, r && r.children[t]);
			}
			r ||= f;
		}
		return p ? () => {
			a(p);
		} : hr;
	}
	function a(e) {
		if (to(e)) {
			let t = r.get(e);
			t && (r.delete(e), n.splice(n.indexOf(t), 1), t.children.forEach(a), t.alias.forEach(a));
		} else {
			let t = n.indexOf(e);
			t > -1 && (n.splice(t, 1), e.record.name && r.delete(e.record.name)), e.children.forEach(a), e.alias.forEach(a);
		}
	}
	function o(e) {
		let t = ac(e, n);
		n.splice(t, 0, e), e.record.name && !rc(e) && r.set(e.record.name, e);
	}
	return e.forEach((e) => i(e)), {
		addRoute: i,
		resolve: function(e, t) {
			let i, a = {}, o, s;
			if ("name" in e && e.name) {
				if (!(i = r.get(e.name))) throw rn(1, { location: e });
				s = i.record.name;
				let n = ec(t.params, i.keys.filter((e) => !e.optional).concat(i.parent ? i.parent.keys.filter((e) => e.optional) : []).map((e) => e.name));
				a = z({}, n, e.params && ec(e.params, i.keys.map((e) => e.name))), ic(i, a, n), o = i.stringify(a);
			} else if (e.path != null) o = e.path, (i = n.find((e) => e.re.test(o))) && (a = i.parse(o), s = i.record.name, i.keys.forEach((e) => {
				e.optional && !a[e.name] && delete a[e.name];
			}));
			else {
				if (!(i = t.name ? r.get(t.name) : n.find((e) => e.re.test(t.path)))) throw rn(1, {
					location: e,
					currentLocation: t
				});
				s = i.record.name, a = z({}, t.params, e.params), ic(i, a, t.params), o = i.stringify(a);
			}
			let c = [], l = i;
			for (; l;) c.unshift(l.record), l = l.parent;
			return {
				name: s,
				path: o,
				params: a,
				matched: c,
				meta: c.reduce((e, t) => z(e, t.meta), {})
			};
		},
		removeRoute: a,
		clearRoutes: function() {
			n.length = 0, r.clear();
		},
		getRoutes: function() {
			return n;
		},
		getRecordMatcher: function(e) {
			return r.get(e);
		}
	};
}
function ec(e, t) {
	let n = {};
	for (let r of t) r in e && (n[r] = e[r]);
	return n;
}
function tc(e) {
	let t = {
		path: e.path,
		redirect: e.redirect,
		name: e.name,
		meta: e.meta || {},
		aliasOf: e.aliasOf,
		beforeEnter: e.beforeEnter,
		props: nc(e),
		children: e.children || [],
		instances: {},
		leaveGuards: /* @__PURE__ */ new Set(),
		updateGuards: /* @__PURE__ */ new Set(),
		enterCallbacks: {},
		components: "components" in e ? e.components || null : e.component && { default: e.component }
	};
	return Object.defineProperty(t, "mods", { value: {} }), t;
}
function nc(e) {
	let t = {}, n = e.props || !1;
	if ("component" in e) t.default = n;
	else for (let r in e.components) t[r] = typeof n == "object" ? n[r] : n;
	return t;
}
function rc(e) {
	for (; e;) {
		if (e.record.aliasOf) return !0;
		e = e.parent;
	}
	return !1;
}
function ic(e, t, n) {
	for (let r in t) if (t[r] == null) {
		let i = e.keys.find((e) => e.name === r);
		i && !i.optional && r in n ? t[r] = n[r] : delete t[r];
	}
}
function ac(e, t) {
	let n = 0, r = t.length;
	for (; n !== r;) {
		let i = n + r >> 1;
		Ss(e, t[i]) < 0 ? r = i : n = i + 1;
	}
	let i = oc(e);
	return i && (r = t.lastIndexOf(i, r - 1)), r;
}
function oc(e) {
	let t = e;
	for (; t = t.parent;) if (sc(t) && Ss(e, t) === 0) return t;
}
function sc({ record: e }) {
	return !!(e.name || e.components && Object.keys(e.components).length || e.redirect);
}
// node_modules/@nextcloud/vue/dist/chunks/constants2.mjs
var cc = /* @__PURE__ */ Symbol.for("NcContent:setHasAppNavigation"), lc = /* @__PURE__ */ Symbol.for("NcContent:selector");
// node_modules/@nextcloud/vue/dist/chunks/NcContent.mjs
lt(xn);
var uc = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM140 44C132.268 44 126 50.268 126 58V292C126 299.732 132.268 306 140 306H372C379.732 306 386 299.732 386 292V58C386 50.268 379.732 44 372 44H140Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", dc = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM112 44C119.732 44 126 50.268 126 58V292C126 299.732 119.732 306 112 306H20C12.268 306 6 299.732 6 292V58C6 50.268 12.268 44 20 44H112Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", fc = { class: "vue-skip-actions__container" }, pc = { class: "vue-skip-actions__headline" }, mc = { class: "vue-skip-actions__buttons" }, hc = /* @__PURE__ */ Ct(/* @__PURE__ */ U({
	__name: "NcContent",
	props: { appName: {} },
	setup(e) {
		let t = e;
		N(cc, function(e) {
			a.value = e, o.value ||= "navigation";
		}), N(lc, "#content-vue"), N("appName", j(() => t.appName));
		let r = xt(), a = T(!1), o = T(), s = j(() => o.value === "navigation" ? dc : uc);
		nn(() => {
			let e = document.getElementById("skip-actions");
			e && (e.innerHTML = "", e.classList.add("vue-skip-actions"));
		});
		function c() {
			i("toggle-navigation", { open: !0 }), gn(() => {
				window.location.hash = "app-navigation-vue", document.getElementById("app-navigation-vue").focus();
			});
		}
		return (t, i) => (Y(), V("div", {
			id: "content-vue",
			class: K(["content", [`app-${e.appName.toLowerCase()}`, { "content--legacy": H(Cn) }]])
		}, [(Y(), R(dt, { to: "#skip-actions" }, [n("div", fc, [
			n("div", pc, W(H(A)("Keyboard navigation help")), 1),
			n("div", mc, [X(L(J, {
				href: "#app-navigation-vue",
				variant: "tertiary",
				onClick: I(c, ["prevent"]),
				onFocusin: i[0] ||= (e) => o.value = "navigation",
				onMouseover: i[1] ||= (e) => o.value = "navigation"
			}, {
				default: M(() => [B(W(H(A)("Skip to app navigation")), 1)]),
				_: 1
			}, 512), [[En, a.value]]), L(J, {
				href: "#app-content-vue",
				variant: "tertiary",
				onFocusin: i[2] ||= (e) => o.value = "content",
				onMouseover: i[3] ||= (e) => o.value = "content"
			}, {
				default: M(() => [B(W(H(A)("Skip to main content")), 1)]),
				_: 1
			})]),
			X(L(mn, {
				class: "vue-skip-actions__image",
				svg: s.value,
				size: "auto"
			}, null, 8, ["svg"]), [[En, !H(r)]])
		])])), mr(t.$slots, "default", {}, void 0, !0)], 2));
	}
}), [["__scopeId", "data-v-8ad15cd8"]]), gc = { name: "NcAppNavigationList" }, _c = { class: "app-navigation-list" }, vc = /* @__PURE__ */ Ct(gc, [["render", function(e, t, n, r, i, a) {
	return Y(), V("ul", _c, [mr(e.$slots, "default", {}, void 0, !0)]);
}], ["__scopeId", "data-v-d72957ed"]]);
// node_modules/@nextcloud/vue/dist/chunks/NcAppNavigation.mjs
lt(cr);
var yc = { class: "app-navigation-toggle-wrapper" }, bc = /* @__PURE__ */ Ct(/* @__PURE__ */ U({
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
		let t = O(e, "open"), n = j(() => t.value ? A("Close navigation") : A("Open navigation"));
		return (e, r) => (Y(), V("div", yc, [L(H(J), {
			class: "app-navigation-toggle",
			"aria-controls": "app-navigation-vue",
			"aria-expanded": t.value ? "true" : "false",
			"aria-label": n.value,
			title: n.value,
			variant: "tertiary",
			onClick: r[0] ||= (e) => t.value = !t.value
		}, {
			icon: M(() => [L(mn, {
				path: H(ie),
				directional: ""
			}, null, 8, ["path"])]),
			_: 1
		}, 8, [
			"aria-expanded",
			"aria-label",
			"title"
		])]));
	}
}), [["__scopeId", "data-v-e8177cc7"]]), xc = [
	"aria-hidden",
	"aria-label",
	"aria-labelledby",
	"inert"
], Sc = { class: "app-navigation__search" }, Cc = /* @__PURE__ */ Ct(/* @__PURE__ */ U({
	__name: "NcAppNavigation",
	props: {
		ariaLabel: {},
		ariaLabelledby: {}
	},
	setup(e) {
		let t = e, r, a = St(cc, () => v("NcAppNavigation is not mounted inside NcContent, this is probably an error."), !1), o = ge("appNavigationContainer"), s = xt(), c = T(!s.value), l = j(() => s.value && c.value);
		se(() => {
			!t.ariaLabel && !t.ariaLabelledby && v("NcAppNavigation requires either `ariaLabel` or `ariaLabelledby` to be set for accessibility.");
		}), w(s, (e) => {
			c.value = !e, i("navigation-toggled", { open: c.value });
		}), w(l, () => {
			f();
		}), vr(() => {
			a(!0), un("toggle-navigation", d), i("navigation-toggled", { open: c.value }), r = at(o.value, {
				allowOutsideClick: !0,
				clickOutsideDeactivates: () => (s.value && (r.deactivate({ returnFocus: !1 }), u(!1)), !1),
				fallbackFocus: o.value,
				trapStack: _e(),
				escapeDeactivates: !1
			}), f();
		}), vt(() => {
			a(!1), le("toggle-navigation", d), r.deactivate();
		});
		function u(e) {
			if (c.value === e) {
				i("navigation-toggled", { open: c.value });
				return;
			}
			c.value = e === void 0 ? !c.value : e;
			let t = getComputedStyle(document.body), n = parseInt(t.getPropertyValue("--animation-slow")) || 200;
			setTimeout(() => {
				i("navigation-toggled", { open: c.value });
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
		return (t, r) => (Y(), V("div", {
			ref: "appNavigationContainer",
			class: K(["app-navigation", {
				"app-navigation--closed": !c.value,
				"app-navigation--legacy": H(Cn)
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
			n("div", Sc, [mr(t.$slots, "search", {}, void 0, !0)]),
			n("div", { class: K(["app-navigation__body", { "app-navigation__body--no-list": !t.$slots.list }]) }, [mr(t.$slots, "default", {}, void 0, !0)], 2),
			t.$slots.list ? (Y(), R(vc, {
				key: 0,
				class: "app-navigation__list"
			}, {
				default: M(() => [mr(t.$slots, "list", {}, void 0, !0)]),
				_: 3
			})) : q("", !0),
			mr(t.$slots, "footer", {}, void 0, !0)
		], 40, xc), L(bc, {
			open: c.value,
			"onUpdate:open": u
		}, null, 8, ["open"])], 2));
	}
}), [["__scopeId", "data-v-afbf8e82"]]), wc = {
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
}, Tc = ["aria-hidden", "aria-label"], Ec = [
	"fill",
	"width",
	"height"
], el = { key: 0 }, tl = /* @__PURE__ */ Ct(wc, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-up-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", el, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, Ec))], 16, Tc);
}]]), nl = {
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
}, rl = ["aria-hidden", "aria-label"], il = [
	"fill",
	"width",
	"height"
], al = { key: 0 }, ol = /* @__PURE__ */ Ct(nl, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", al, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z" }, null, -1)], 8, il))], 16, rl);
}]]);
// node_modules/@nextcloud/vue/dist/chunks/NcInputConfirmCancel.mjs
lt(wt);
var sl = {
	name: "NcInputConfirmCancel",
	components: {
		IconArrowRight: ol,
		IconClose: C,
		NcButton: J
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
		return { isLegacy34: Cn };
	},
	data() {
		return {
			labelConfirm: A("Confirm changes"),
			labelCancel: A("Cancel changes")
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
}, cl = ["placeholder"], ll = /* @__PURE__ */ Ct(sl, [["render", function(e, t, r, i, a, o) {
	let s = Se("IconArrowRight"), c = Se("NcButton"), l = Se("IconClose");
	return Y(), V("div", { class: K(["app-navigation-input-confirm", { "app-navigation-input-confirm--legacy": i.isLegacy34 }]) }, [n("form", {
		onSubmit: t[1] ||= I((...e) => o.confirm && o.confirm(...e), ["prevent"]),
		onKeydown: t[2] ||= E(I((...e) => o.cancel && o.cancel(...e), [
			"exact",
			"stop",
			"prevent"
		]), ["esc"]),
		onClick: t[3] ||= I(() => {}, ["stop", "prevent"])
	}, [
		X(n("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.valueModel = e,
			type: "text",
			class: "app-navigation-input-confirm__input",
			placeholder: r.placeholder
		}, null, 8, cl), [[D, o.valueModel]]),
		L(c, {
			"aria-label": a.labelConfirm,
			type: "submit",
			variant: "primary",
			onClick: I(o.confirm, ["stop", "prevent"])
		}, {
			icon: M(() => [L(s, { size: 20 })]),
			_: 1
		}, 8, ["aria-label", "onClick"]),
		L(c, {
			"aria-label": a.labelCancel,
			type: "reset",
			variant: r.primary ? "primary" : "tertiary",
			onClick: I(o.cancel, ["stop", "prevent"])
		}, {
			icon: M(() => [L(l, { size: 20 })]),
			_: 1
		}, 8, [
			"aria-label",
			"variant",
			"onClick"
		])
	], 32)], 2);
}], ["__scopeId", "data-v-6926a0b8"]]), ul = /* @__PURE__ */ U({
	__name: "NcVNodes",
	props: { vnodes: {} },
	setup(e) {
		let t = e, n = de();
		function r() {
			let e = t.vnodes || n.default?.({});
			return Array.isArray(e) && e.length === 1 ? e[0] : e;
		}
		return (e, t) => (Y(), R(f(r)));
	}
}), dl = {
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
}, fl = ["aria-hidden", "aria-label"], pl = [
	"fill",
	"width",
	"height"
], ml = { key: 0 }, hl = /* @__PURE__ */ Ct(dl, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon pencil-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", ml, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z" }, null, -1)], 8, pl))], 16, fl);
}]]), gl = {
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
}, _l = ["aria-hidden", "aria-label"], vl = [
	"fill",
	"width",
	"height"
], yl = { key: 0 }, bl = /* @__PURE__ */ Ct(gl, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon undo-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", yl, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z" }, null, -1)], 8, vl))], 16, _l);
}]]);
lt(yn);
var xl = /* @__PURE__ */ Ct({
	name: "NcAppNavigationIconCollapsible",
	components: {
		NcButton: J,
		ChevronDown: oe,
		ChevronUp: tl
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
		return { isLegacy34: Cn };
	},
	computed: { labelButton() {
		return this.open ? A("Collapse menu") : A("Open menu");
	} },
	methods: { onClick(e) {
		this.$emit("click", e);
	} }
}, [["render", function(e, t, n, r, i, a) {
	let o = Se("ChevronUp"), s = Se("ChevronDown"), c = Se("NcButton");
	return Y(), R(c, {
		class: K(["icon-collapse", {
			"icon-collapse--active": n.active,
			"icon-collapse--open": n.open
		}]),
		"aria-label": a.labelButton,
		variant: n.active && r.isLegacy34 ? "tertiary-on-primary" : "tertiary",
		onClick: a.onClick
	}, {
		icon: M(() => [n.open ? (Y(), R(o, {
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
}], ["__scopeId", "data-v-cfbd3794"]]);
lt(nr, ar);
var Sl = {
	name: "NcAppNavigationItem",
	components: {
		NcActions: m,
		NcActionButton: he,
		NcAppNavigationIconCollapsible: xl,
		NcInputConfirmCancel: ll,
		NcLoadingIcon: xe,
		NcVNodes: ul,
		Pencil: hl,
		Undo: bl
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
			default: () => _(),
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
			isMobile: xt(),
			isLegacy34: Cn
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
			return this.editLabel ? this.editLabel : A("Edit item");
		},
		undoButtonAriaLabel() {
			return A("Undo changes");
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
}, Cl = ["id"], wl = [
	"aria-current",
	"aria-description",
	"aria-expanded",
	"href",
	"target",
	"title",
	"onClick"
], Tl = {
	key: 0,
	class: "editingContainer"
}, El = {
	key: 1,
	class: "app-navigation-entry__deleted"
}, eu = { class: "app-navigation-entry__deleted-description" }, tu = {
	key: 0,
	class: "app-navigation-entry__counter-wrapper"
}, nu = {
	key: 0,
	class: "app-navigation-entry__children"
}, ru = /* @__PURE__ */ Ct(Sl, [["render", function(e, t, r, i, a, o) {
	let s = Se("NcLoadingIcon"), c = Se("NcInputConfirmCancel"), l = Se("Pencil"), u = Se("NcActionButton"), d = Se("Undo"), p = Se("NcActions"), m = Se("NcAppNavigationIconCollapsible");
	return Y(), V("li", {
		id: r.id,
		class: K([{
			"app-navigation-entry--opened": a.opened,
			"app-navigation-entry--pinned": r.pinned,
			"app-navigation-entry--collapsible": r.allowCollapse && !!e.$slots.default
		}, "app-navigation-entry-wrapper"])
	}, [(Y(), R(f(o.isRouterLink ? "router-link" : "NcVNodes"), cn(bt({ ...o.isRouterLink && {
		custom: !0,
		to: r.to
	} })), {
		default: M(({ href: f, navigate: h, isActive: g }) => [n("div", { class: K(["app-navigation-entry", {
			"app-navigation-entry--editing": a.editingActive,
			"app-navigation-entry--deleted": r.undo,
			"app-navigation-entry--legacy": i.isLegacy34,
			active: r.to && g || r.active
		}]) }, [
			r.undo ? q("", !0) : (Y(), V("a", {
				key: 0,
				class: "app-navigation-entry-link",
				"aria-current": r.active || r.to && g ? "page" : void 0,
				"aria-description": r.ariaDescription,
				"aria-expanded": e.$slots.default ? a.opened.toString() : void 0,
				href: r.href || f || "#",
				target: o.isExternal(r.href) ? "_blank" : void 0,
				title: r.title || r.name,
				onBlur: t[1] ||= (...e) => o.handleBlur && o.handleBlur(...e),
				onClick: (e) => o.onClick(e, h, f),
				onFocus: t[2] ||= (...e) => o.handleFocus && o.handleFocus(...e),
				onKeydown: t[3] ||= E(I((...e) => o.handleTab && o.handleTab(...e), ["exact"]), ["tab"])
			}, [
				n("div", { class: K(["app-navigation-entry-icon", { [r.icon]: r.icon }]) }, [r.loading ? (Y(), R(s, { key: 0 })) : mr(e.$slots, "icon", { active: r.active || r.to && g }, void 0, !0, 1)], 2),
				n("span", { class: K(["app-navigation-entry__name", { "hidden-visually": a.editingActive }]) }, W(r.name), 3),
				a.editingActive ? (Y(), V("div", Tl, [L(c, {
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
				])])) : q("", !0)
			], 40, wl)),
			r.undo ? (Y(), V("div", El, [n("div", eu, W(r.name), 1)])) : q("", !0),
			(e.$slots.actions || e.$slots.counter || r.editable || r.undo) && !a.editingActive ? (Y(), V("div", {
				key: 2,
				class: K(["app-navigation-entry__utils", { "app-navigation-entry__utils--display-actions": r.forceDisplayActions || a.menuOpenLocalValue || r.menuOpen }])
			}, [e.$slots.counter ? (Y(), V("div", tu, [mr(e.$slots, "counter", {}, void 0, !0)])) : q("", !0), e.$slots.actions || r.editable && !a.editingActive || r.undo ? (Y(), R(p, {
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
				icon: M(() => [mr(e.$slots, "menu-icon", {}, void 0, !0)]),
				default: M(() => [
					r.editable && !a.editingActive ? (Y(), R(u, {
						key: 0,
						"aria-label": o.editButtonAriaLabel,
						onClick: o.handleEdit
					}, {
						icon: M(() => [L(l, { size: 20 })]),
						default: M(() => [B(" " + W(r.editLabel), 1)]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : q("", !0),
					r.undo ? (Y(), R(u, {
						key: 1,
						"aria-label": o.undoButtonAriaLabel,
						onClick: o.handleUndo
					}, {
						icon: M(() => [L(d, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : q("", !0),
					mr(e.$slots, "actions", {}, void 0, !0)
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
			])) : q("", !0)], 2)) : q("", !0),
			r.allowCollapse && e.$slots.default ? (Y(), R(m, {
				key: 3,
				active: r.to && g || r.active,
				open: a.opened,
				onClick: I(o.toggleCollapse, ["prevent", "stop"])
			}, null, 8, [
				"active",
				"open",
				"onClick"
			])) : q("", !0),
			mr(e.$slots, "extra", {}, void 0, !0)
		], 2)]),
		_: 3
	}, 16)), o.canHaveChildren && e.$slots.default ? (Y(), V("ul", nu, [mr(e.$slots, "default", {}, void 0, !0)])) : q("", !0)], 10, Cl);
}], ["__scopeId", "data-v-b0315290"]]), iu = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
		let n = t, i = e, a = r(), o = de(), s = T([]), c = j(() => s.value.reduce((e, t) => (e[~~t.id] = t) && e, {})), l = j(() => s.value.length), u = T(null), d = T(!1), p = T({
			mouseDown: !1,
			dragging: !1,
			activeSplitter: null,
			cursorOffset: 0
		}), m = T({
			splitter: null,
			timeoutId: null
		}), h = j(() => ({
			[`splitpanes splitpanes--${i.horizontal ? "horizontal" : "vertical"}`]: !0,
			"splitpanes--dragging": p.value.dragging,
			"splitpanes--ready": d.value
		})), g = () => {
			document.addEventListener("mousemove", y, { passive: !1 }), document.addEventListener("mouseup", ee), "ontouchstart" in window && (document.addEventListener("touchmove", y, { passive: !1 }), document.addEventListener("touchend", ee));
		}, _ = () => {
			document.removeEventListener("mousemove", y, { passive: !1 }), document.removeEventListener("mouseup", ee), "ontouchstart" in window && (document.removeEventListener("touchmove", y, { passive: !1 }), document.removeEventListener("touchend", ee));
		}, v = (e, t) => {
			let n = e.target.closest(".splitpanes__splitter");
			if (n) {
				let { left: t, top: r } = n.getBoundingClientRect(), { clientX: a, clientY: o } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
				p.value.cursorOffset = i.horizontal ? o - r : a - t;
			}
			g(), p.value.mouseDown = !0, p.value.activeSplitter = t, document.documentElement.style.cursor = i.horizontal ? "row-resize" : "col-resize";
		}, y = (e) => {
			p.value.mouseDown && (e.preventDefault(), p.value.dragging || (window.getSelection()?.removeAllRanges(), p.value.dragging = !0), requestAnimationFrame(() => {
				re(S(e)), ve("resize", { event: e }, !0);
			}));
		}, ee = (e) => {
			p.value.dragging && (window.getSelection()?.removeAllRanges(), ve("resized", { event: e }, !0)), p.value.mouseDown = !1, p.value.activeSplitter = null, setTimeout(() => {
				p.value.dragging = !1, _(), document.documentElement.style.cursor = "";
			}, 100);
		}, b = (e, t) => {
			"ontouchstart" in window && (e.preventDefault(), m.value.splitter === t ? (clearTimeout(m.value.timeoutId), m.value.timeoutId = null, x(e, t), m.value.splitter = null) : (m.value.splitter = t, m.value.timeoutId = setTimeout(() => m.value.splitter = null, 500))), p.value.dragging || ve("splitter-click", {
				event: e,
				index: t
			}, !0);
		}, x = (e, t) => {
			if (ve("splitter-dblclick", {
				event: e,
				index: t
			}, !0), i.maximizePanes) {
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
		}, te = (e, t) => {
			if (!i.keyboardStep) return;
			let n = i.horizontal ? e.key === "ArrowDown" : e.key === "ArrowRight", r = i.horizontal ? e.key === "ArrowUp" : e.key === "ArrowLeft";
			if (!n && !r) return;
			e.preventDefault(), p.value.activeSplitter = t;
			let a = (n ? 1 : -1) * (i.rtl && !i.horizontal ? -1 : 1), o = ae(t) + s.value[t].size;
			E(Math.min(Math.max(o + a * i.keyboardStep, 0), 100)), ve("resize", { event: e }, !0), ve("resized", { event: e }, !0), p.value.activeSplitter = null;
		}, ne = (e, t) => {
			let n = c.value[t];
			n && ve("pane-click", {
				event: e,
				index: n.index,
				pane: n
			});
		}, S = (e) => {
			let t = u.value.getBoundingClientRect(), { clientX: n, clientY: r } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
			return {
				x: n - (i.horizontal ? 0 : p.value.cursorOffset) - t.left,
				y: r - (i.horizontal ? p.value.cursorOffset : 0) - t.top
			};
		}, C = (e) => {
			e = e[i.horizontal ? "y" : "x"];
			let t = u.value[i.horizontal ? "clientHeight" : "clientWidth"];
			return i.rtl && !i.horizontal && (e = t - e), e * 100 / t;
		}, re = (e) => {
			E(C(e));
		}, E = (e) => {
			let t = p.value.activeSplitter;
			if (t === null || t >= s.value.length - 1) return;
			let n = {
				prevPanesSize: ae(t),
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
				if (r[0] = oe(n).index, e.prevReachedMinPanes = 0, r[0] < n && s.value.forEach((t, i) => {
					i > r[0] && i <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), r[0] === void 0) return e.prevReachedMinPanes = 0, s.value[0].size = s.value[0].min, s.value.forEach((t, r) => {
					r > 0 && r <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), s.value[r[1]].size = 100 - e.prevReachedMinPanes - s.value[0].min - e.prevPanesSize - e.nextPanesSize, null;
				e.prevPanesSize = ae(r[0]);
			}
			return t > 100 - e.nextPanesSize - s.value[r[1]].min && (r[1] = se(n).index, e.nextReachedMinPanes = 0, r[1] > n + 1 && s.value.forEach((t, i) => {
				i > n && i < r[1] && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), e.nextPanesSize = r[1] === void 0 ? 0 : D(r[1] - 1), r[1] === void 0) ? (e.nextReachedMinPanes = 0, s.value.forEach((t, r) => {
				r >= n + 1 && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), r[0] !== void 0 && (s.value[r[0]].size = 100 - e.prevPanesSize - D(r[0] - 1)), null) : {
				sums: e,
				panesToResize: r
			};
		}, ae = (e) => s.value.reduce((t, n, r) => t + (r < e ? n.size : 0), 0), D = (e) => s.value.reduce((t, n, r) => t + (r > e + 1 ? n.size : 0), 0), oe = (e) => [...s.value].reverse().find((t) => t.index < e && t.size > t.min) || {}, se = (e) => s.value.find((t) => t.index > e + 1 && t.size > t.min) || {}, ce = () => {
			let e = Array.from(u.value?.children || []);
			for (let t of e) {
				let e = t.classList.contains("splitpanes__pane"), n = t.classList.contains("splitpanes__splitter");
				!e && !n && (t.remove(), console.warn("Splitpanes: Only <pane> elements are allowed at the root of <splitpanes>. One of your DOM nodes was removed."));
			}
		}, O = (e, t, n = !1) => {
			let r = e - 1, a = document.createElement("div");
			a.classList.add("splitpanes__splitter"), n || (a.onmousedown = (e) => v(e, r), typeof window < "u" && "ontouchstart" in window && (a.ontouchstart = (e) => v(e, r)), a.onclick = (e) => b(e, r + 1), i.keyboardStep && (a.setAttribute("tabindex", "0"), a.setAttribute("role", "separator"), a.setAttribute("aria-orientation", i.horizontal ? "horizontal" : "vertical"), a.onkeydown = (e) => te(e, r))), a.ondblclick = (e) => x(e, r + 1), t.parentNode.insertBefore(a, t);
		}, le = (e) => {
			e.onmousedown = null, e.onclick = null, e.ondblclick = null, e.onkeydown = null, e.remove();
		}, ue = () => {
			let e = Array.from(u.value?.children || []);
			for (let t of e) t.className.includes("splitpanes__splitter") && le(t);
			let t = 0;
			for (let n of e) n.className.includes("splitpanes__pane") && (!t && i.firstSplitter ? O(t, n, !0) : t && O(t, n), t++);
		}, fe = ({ uid: e, ...t }) => {
			let n = c.value[e];
			for (let [e, r] of Object.entries(t)) n[e] = r;
		}, pe = !1, me = (e) => {
			let t = -1;
			Array.from(u.value?.children || []).some((n) => (n.className.includes("splitpanes__pane") && t++, n.isSameNode(e.el))), s.value.splice(t, 0, {
				...e,
				index: t
			}), s.value.forEach((e, t) => e.index = t), d.value && !pe && (pe = !0, gn(() => {
				ue(), he({ addedPane: s.value[t] }), ve("pane-add", { pane: s.value[t] }), pe = !1;
			}));
		}, k = (e) => {
			let t = s.value.findIndex((t) => t.id === e);
			s.value[t].el = null;
			let n = s.value.splice(t, 1)[0];
			s.value.forEach((e, t) => e.index = t), gn(() => {
				ue(), ve("pane-remove", { pane: n }), he({ removedPane: {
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
		}, ve = (e, t = void 0, r = !1) => {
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
		w(() => i.firstSplitter, () => ue()), w(() => i.horizontal, (e) => gn(() => {
			n("direction-changed", {
				horizontal: e,
				panes: s.value.map((e) => ({
					min: e.min,
					max: e.max,
					size: e.size
				}))
			});
		})), vr(() => {
			ce(), ue(), he(), ve("ready"), d.value = !0;
		}), pt(() => d.value = !1);
		let ye = () => {
			let { class: e, ...t } = a;
			return pn("div", {
				ref: u,
				class: [h.value, e],
				...t
			}, o.default?.());
		};
		return N("panes", s), N("indexedPanes", c), N("horizontal", j(() => i.horizontal)), N("requestUpdate", fe), N("onPaneAdd", me), N("onPaneRemove", k), N("onPaneClick", ne), (e, t) => (Y(), R(f(ye)));
	}
}), au = {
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
		let t = e, n = St("requestUpdate"), r = St("onPaneAdd"), i = St("horizontal"), a = St("onPaneRemove"), o = St("onPaneClick"), s = ir()?.uid, c = St("indexedPanes"), l = j(() => c.value[s]), u = T(null), d = j(() => {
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
		})), vr(() => {
			r({
				id: s,
				el: u.value,
				min: f.value,
				max: p.value,
				givenSize: t.size === void 0 ? null : d.value,
				size: d.value
			});
		}), pt(() => a(s)), (e, t) => (Y(), V("div", {
			ref_key: "paneEl",
			ref: u,
			class: "splitpanes__pane",
			onClick: t[0] ||= (t) => H(o)(t, e._.uid),
			style: gt(m.value)
		}, [mr(e.$slots, "default")], 4));
	}
}, ou = "missing-app-name";
try {
	ou = "rechnungswerk";
} catch {
	dn.error("The `@nextcloud/vue` library was used without setting / replacing the `appName`.");
}
var su = ou;
function cu() {
	return H(St("appName", su));
}
var lu = function(e) {
	let t = !1, n;
	return (...r) => (t || (t = !0, n = e(...r)), n);
}(() => {
	let e = xr("core", "apps", []), t = cu();
	return e.find(({ id: e }) => e === t)?.name ?? t;
});
// node_modules/@nextcloud/vue/dist/chunks/NcAppContent.mjs
lt(_t);
var uu = /* @__PURE__ */ Ct(/* @__PURE__ */ U({
	__name: "NcAppContentDetailsToggle",
	setup(e) {
		let t = xt();
		w(t, n), vr(() => {
			n(t.value);
		}), pt(() => {
			t.value && n(!1);
		});
		function n(e = !0) {
			let t = document.querySelector(".app-navigation .app-navigation-toggle");
			t && (t.style.display = e ? "none" : "", e === !0 && i("toggle-navigation", { open: !1 }));
		}
		return (e, n) => (Y(), R(H(J), {
			"aria-label": H(A)("Go back to the list"),
			class: K(["app-details-toggle", { "app-details-toggle--mobile": H(t) }]),
			title: H(A)("Go back to the list"),
			variant: "tertiary"
		}, {
			icon: M(() => [L(H(mn), {
				directional: "",
				path: H(te)
			}, null, 8, ["path"])]),
			_: 1
		}, 8, [
			"aria-label",
			"class",
			"title"
		]));
	}
}), [["__scopeId", "data-v-a28923a1"]]), du = {
	key: 0,
	class: "hidden-visually"
}, fu = { class: "app-content-wrapper__list" }, pu = {
	key: 1,
	class: "app-content-wrapper"
}, mu = ue("nextcloud").persist().build(), hu = ve().theming?.name ?? "Nextcloud", gu = /* @__PURE__ */ Ct(/* @__PURE__ */ U({
	__name: "NcAppContent",
	props: /* @__PURE__ */ Et({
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
	emits: /* @__PURE__ */ Et(["resizeList", "update:showDetails"], ["update:showDetails"]),
	setup(e, { emit: t }) {
		let r = O(e, "showDetails"), a = t, o = cu(), s = lu(), l = xt(), u = c(), d = pr(() => e.disableSwipe ? void 0 : u.value, { onSwipeEnd(e, t) {
			Math.abs(d.lengthX.value) > 70 && (d.coordsStart.x < 150 && t === "right" ? i("toggle-navigation", { open: !0 }) : d.coordsStart.x < 450 && t === "left" && i("toggle-navigation", { open: !1 }));
		} }), f = T(), p = j(() => e.paneConfigKey === "" ? `pane-list-size-${o}` : `pane-list-size-${e.paneConfigKey}`), m = j(() => ({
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
		})), h = j(() => f.value ? 100 - f.value : m.value.details.size), g = j(() => {
			let t = /* @__PURE__ */ new Set();
			if (e.pageTitle) for (let n of e.pageTitle.split(" - ")) t.add(n);
			else if (e.pageHeading) {
				for (let n of e.pageHeading.split(" - ")) t.add(n);
				t.size > 0 && t.add(s);
			} else return null;
			return t.add(hu), [...t.values()].join(" - ");
		});
		w(g, () => {
			g.value !== null && (document.title = g.value);
		}, { immediate: !0 }), w(() => e.paneConfigKey, v, { immediate: !0 }), vr(v);
		function _(e) {
			let t = Math.trunc(e.panes[0].size);
			mu.setItem(p.value, JSON.stringify(t)), f.value = t, a("resizeList", { size: t }), dn.debug("[NcAppContent] pane config", { listPaneSize: t });
		}
		function v() {
			let e = parseInt(mu.getItem(p.value) ?? "", 10);
			!isNaN(e) && e !== f.value && (dn.debug("[NcAppContent] pane config", { listPaneSize: e }), f.value = e);
		}
		return (t, i) => (Y(), V("main", {
			id: "app-content-vue",
			class: K(["app-content no-snapper", { "app-content--has-list": !!t.$slots.list }])
		}, [
			e.pageHeading ? (Y(), V("h1", du, W(e.pageHeading), 1)) : q("", !0),
			t.$slots.list ? (Y(), V(F, { key: 1 }, [H(l) || e.layout === "no-split" ? (Y(), V("div", {
				key: 0,
				class: K(["app-content-wrapper app-content-wrapper--no-split", {
					"app-content-wrapper--show-details": r.value,
					"app-content-wrapper--show-list": !r.value,
					"app-content-wrapper--mobile": H(l)
				}])
			}, [
				r.value ? (Y(), R(uu, {
					key: 0,
					onClick: i[0] ||= I((e) => r.value = !1, ["stop", "prevent"])
				})) : q("", !0),
				X(n("div", fu, [mr(t.$slots, "list", {}, void 0, !0)], 512), [[En, !r.value]]),
				r.value ? mr(t.$slots, "default", {}, void 0, !0, 1) : q("", !0)
			], 2)) : e.layout === "vertical-split" || e.layout === "horizontal-split" ? (Y(), V("div", pu, [L(H(iu), {
				horizontal: e.layout === "horizontal-split",
				class: K(["default-theme", {
					"splitpanes--horizontal": e.layout === "horizontal-split",
					"splitpanes--vertical": e.layout === "vertical-split"
				}]),
				rtl: H(pe),
				onResized: _
			}, {
				default: M(() => [L(H(au), {
					class: "splitpanes__pane-list",
					size: f.value || m.value.list.size,
					minSize: m.value.list.min,
					maxSize: m.value.list.max
				}, {
					default: M(() => [mr(t.$slots, "list", {}, void 0, !0)]),
					_: 3
				}, 8, [
					"size",
					"minSize",
					"maxSize"
				]), L(H(au), {
					class: "splitpanes__pane-details",
					size: h.value,
					minSize: m.value.details.min,
					maxSize: m.value.details.max
				}, {
					default: M(() => [mr(t.$slots, "default", {}, void 0, !0)]),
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
			])])) : q("", !0)], 64)) : q("", !0),
			t.$slots.list ? q("", !0) : mr(t.$slots, "default", {}, void 0, !0, 2)
		], 2));
	}
}), [["__scopeId", "data-v-5de09463"]]), Z = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, _u = {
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
}, vu = ["aria-hidden", "aria-label"], yu = [
	"fill",
	"width",
	"height"
], bu = { key: 0 }, xu = /*#__PURE__*/ Z(_u, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-document-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", bu, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M13,9H18.5L13,3.5V9M6,2H14L20,8V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V4C4,2.89 4.89,2 6,2M15,18V16H6V18H15M18,14V12H6V14H18Z" }, null, -1)], 8, yu))], 16, vu);
}]]), Su = {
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
}, Cu = ["aria-hidden", "aria-label"], wu = [
	"fill",
	"width",
	"height"
], Tu = { key: 0 }, Eu = /*#__PURE__*/ Z(Su, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-document-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", Tu, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M6,2A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2H6M6,4H13V9H18V20H6V4M8,12V14H16V12H8M8,16V18H13V16H8Z" }, null, -1)], 8, wu))], 16, Cu);
}]]), ed = {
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
}, td = ["aria-hidden", "aria-label"], nd = [
	"fill",
	"width",
	"height"
], rd = { key: 0 }, id = /*#__PURE__*/ Z(ed, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon account-group-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", rd, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z" }, null, -1)], 8, nd))], 16, td);
}]]), ad = {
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
}, od = ["aria-hidden", "aria-label"], sd = [
	"fill",
	"width",
	"height"
], cd = { key: 0 }, ld = /*#__PURE__*/ Z(ad, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon package-variant-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", cd, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M2,10.96C1.5,10.68 1.35,10.07 1.63,9.59L3.13,7C3.24,6.8 3.41,6.66 3.6,6.58L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.66,6.72 20.82,6.88 20.91,7.08L22.36,9.6C22.64,10.08 22.47,10.69 22,10.96L21,11.54V16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V10.96C2.7,11.13 2.32,11.14 2,10.96M12,4.15V4.15L12,10.85V10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V12.69L14,15.59C13.67,15.77 13.3,15.76 13,15.6V19.29L19,15.91M13.85,13.36L20.13,9.73L19.55,8.72L13.27,12.35L13.85,13.36Z" }, null, -1)], 8, sd))], 16, od);
}]]), ud = {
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
}, dd = ["aria-hidden", "aria-label"], fd = [
	"fill",
	"width",
	"height"
], pd = { key: 0 }, md = /*#__PURE__*/ Z(ud, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon text-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", pd, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M14,17H7V15H14M17,13H7V11H17M17,9H7V7H17M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, fd))], 16, dd);
}]]), hd = {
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
}, gd = ["aria-hidden", "aria-label"], _d = [
	"fill",
	"width",
	"height"
], vd = { key: 0 }, yd = /*#__PURE__*/ Z(hd, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bullhorn-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", vd, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,8H4A2,2 0 0,0 2,10V14A2,2 0 0,0 4,16H5V20A1,1 0 0,0 6,21H8A1,1 0 0,0 9,20V16H12L17,20V4L12,8M15,15.6L13,14H4V10H13L15,8.4V15.6M21.5,12C21.5,13.71 20.54,15.26 19,16V8C20.53,8.75 21.5,10.3 21.5,12Z" }, null, -1)], 8, _d))], 16, gd);
}]]), bd = {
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
}, xd = ["aria-hidden", "aria-label"], Sd = [
	"fill",
	"width",
	"height"
], Cd = { key: 0 }, wd = /*#__PURE__*/ Z(bd, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chart-bar-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", Cd, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z" }, null, -1)], 8, Sd))], 16, xd);
}]]), Td = {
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
}, Ed = ["aria-hidden", "aria-label"], ef = [
	"fill",
	"width",
	"height"
], tf = { key: 0 }, nf = /*#__PURE__*/ Z(Td, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-check-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", tf, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M23.5 17L18.5 22L15 18.5L16.5 17L18.5 19L22 15.5L23.5 17M13.09 20H6V4H13V9H18V13.09C18.33 13.04 18.66 13 19 13S19.67 13.04 20 13.09V8L14 2H6C4.89 2 4 2.9 4 4V20C4 21.11 4.89 22 6 22H13.81C13.46 21.39 13.21 20.72 13.09 20Z" }, null, -1)], 8, ef))], 16, Ed);
}]]), rf = {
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
}, af = ["aria-hidden", "aria-label"], of = [
	"fill",
	"width",
	"height"
], sf = { key: 0 }, cf = /*#__PURE__*/ Z(rf, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon cog-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", sf, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" }, null, -1)], 8, of))], 16, af);
}]]), lf = {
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
}, uf = ["aria-hidden", "aria-label"], df = [
	"fill",
	"width",
	"height"
], ff = { key: 0 }, pf = /*#__PURE__*/ Z(lf, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon shield-account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", ff, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,5A3,3 0 0,1 15,8A3,3 0 0,1 12,11A3,3 0 0,1 9,8A3,3 0 0,1 12,5M17.13,17C15.92,18.85 14.11,20.24 12,20.92C9.89,20.24 8.08,18.85 6.87,17C6.53,16.5 6.24,16 6,15.47C6,13.82 8.71,12.47 12,12.47C15.29,12.47 18,13.79 18,15.47C17.76,16 17.47,16.5 17.13,17Z" }, null, -1)], 8, df))], 16, uf);
}]]), mf = {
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
}, hf = ["aria-hidden", "aria-label"], gf = [
	"fill",
	"width",
	"height"
], _f = { key: 0 }, vf = /*#__PURE__*/ Z(mf, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon history-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", _f, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3" }, null, -1)], 8, gf))], 16, hf);
}]]), yf = {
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
}, bf = ["aria-hidden", "aria-label"], xf = [
	"fill",
	"width",
	"height"
], Sf = { key: 0 }, Cf = /*#__PURE__*/ Z(yf, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon lock-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", Sf, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z" }, null, -1)], 8, xf))], 16, bf);
}]]), wf = {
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
}, Tf = ["aria-hidden", "aria-label"], Ef = [
	"fill",
	"width",
	"height"
], ep = { key: 0 }, tp = /*#__PURE__*/ Z(wf, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bank-transfer-in-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", ep, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M2,15V12H5V10L9,13.5L5,17V15H2M22,8.7V10H10V8.7L16,5L22,8.7M10,17H22V19H10V17M15,11H17V16H15V11M11,11H13V16H11V11M19,11H21V16H19V11Z" }, null, -1)], 8, Ef))], 16, Tf);
}]]), np = {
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
}, rp = ["aria-hidden", "aria-label"], ip = [
	"fill",
	"width",
	"height"
], ap = { key: 0 }, op = /*#__PURE__*/ Z(np, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon calendar-clock-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", ap, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M6 1V3H5C3.89 3 3 3.89 3 5V19C3 20.1 3.89 21 5 21H11.1C12.36 22.24 14.09 23 16 23C19.87 23 23 19.87 23 16C23 14.09 22.24 12.36 21 11.1V5C21 3.9 20.11 3 19 3H18V1H16V3H8V1M5 5H19V7H5M5 9H19V9.67C18.09 9.24 17.07 9 16 9C12.13 9 9 12.13 9 16C9 17.07 9.24 18.09 9.67 19H5M16 11.15C18.68 11.15 20.85 13.32 20.85 16C20.85 18.68 18.68 20.85 16 20.85C13.32 20.85 11.15 18.68 11.15 16C11.15 13.32 13.32 11.15 16 11.15M15 13V16.69L18.19 18.53L18.94 17.23L16.5 15.82V13Z" }, null, -1)], 8, ip))], 16, rp);
}]]), sp = {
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
}, cp = ["aria-hidden", "aria-label"], lp = [
	"fill",
	"width",
	"height"
], up = { key: 0 }, dp = /*#__PURE__*/ Z(sp, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon counter-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", up, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M4,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M4,6V18H11V6H4M20,18V6H18.76C19,6.54 18.95,7.07 18.95,7.13C18.88,7.8 18.41,8.5 18.24,8.75L15.91,11.3L19.23,11.28L19.24,12.5L14.04,12.47L14,11.47C14,11.47 17.05,8.24 17.2,7.95C17.34,7.67 17.91,6 16.5,6C15.27,6.05 15.41,7.3 15.41,7.3L13.87,7.31C13.87,7.31 13.88,6.65 14.25,6H13V18H15.58L15.57,17.14L16.54,17.13C16.54,17.13 17.45,16.97 17.46,16.08C17.5,15.08 16.65,15.08 16.5,15.08C16.37,15.08 15.43,15.13 15.43,15.95H13.91C13.91,15.95 13.95,13.89 16.5,13.89C19.1,13.89 18.96,15.91 18.96,15.91C18.96,15.91 19,17.16 17.85,17.63L18.37,18H20M8.92,16H7.42V10.2L5.62,10.76V9.53L8.76,8.41H8.92V16Z" }, null, -1)], 8, lp))], 16, cp);
}]]), fp = {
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
}, pp = ["aria-hidden", "aria-label"], mp = [
	"fill",
	"width",
	"height"
], hp = { key: 0 }, gp = /*#__PURE__*/ Z(fp, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon email-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", hp, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, mp))], 16, pp);
}]]), _p = {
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
}, vp = ["aria-hidden", "aria-label"], yp = [
	"fill",
	"width",
	"height"
], bp = { key: 0 }, xp = /*#__PURE__*/ Z(_p, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon folder-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", bp, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6H12L10,4Z" }, null, -1)], 8, yp))], 16, vp);
}]]), Sp = {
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
}, Cp = ["aria-hidden", "aria-label"], wp = [
	"fill",
	"width",
	"height"
], Tp = { key: 0 }, Ep = /*#__PURE__*/ Z(Sp, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon magnify-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", Tp, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z" }, null, -1)], 8, wp))], 16, Cp);
}]]), em = {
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
}, tm = ["aria-hidden", "aria-label"], nm = [
	"fill",
	"width",
	"height"
], rm = { key: 0 }, im = /*#__PURE__*/ Z(em, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon star-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", rm, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" }, null, -1)], 8, nm))], 16, tm);
}]]), am = {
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
}, om = ["aria-hidden", "aria-label"], sm = [
	"fill",
	"width",
	"height"
], cm = { key: 0 }, lm = /*#__PURE__*/ Z(am, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon translate-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", cm, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12.87,15.07L10.33,12.56L10.36,12.53C12.1,10.59 13.34,8.36 14.07,6H17V4H10V2H8V4H1V6H12.17C11.5,7.92 10.44,9.75 9,11.35C8.07,10.32 7.3,9.19 6.69,8H4.69C5.42,9.63 6.42,11.17 7.67,12.56L2.58,17.58L4,19L9,14L12.11,17.11L12.87,15.07M18.5,10H16.5L12,22H14L15.12,19H19.87L21,22H23L18.5,10M15.88,17L17.5,12.67L19.12,17H15.88Z" }, null, -1)], 8, sm))], 16, om);
}]]);
// src/api/client.ts
function um(e) {
	return ce(`/apps/rechnungswerk/api/v1${e}`);
}
function dm(e) {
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
async function Q(e) {
	try {
		let { data: t } = await ur.get(um(e));
		return t;
	} catch (e) {
		throw dm(e);
	}
}
async function fm(e, t, n) {
	try {
		let { data: r } = n === void 0 ? await ur.post(um(e), t) : await ur.post(um(e), t, n);
		return r;
	} catch (e) {
		throw dm(e);
	}
}
async function pm(e, t) {
	try {
		let { data: n } = await ur.patch(um(e), t);
		return n;
	} catch (e) {
		throw dm(e);
	}
}
async function mm(e, t) {
	try {
		let { data: n } = await ur.put(um(e), t);
		return n;
	} catch (e) {
		throw dm(e);
	}
}
async function hm(e) {
	try {
		let { data: t } = await ur.delete(um(e));
		return t;
	} catch (e) {
		throw dm(e);
	}
}
async function gm(e, t, n) {
	try {
		let r = new FormData();
		r.append("file", t);
		let { data: i } = await ur.post(um(e), r, { onUploadProgress: (e) => {
			n !== void 0 && e.total !== void 0 && e.total > 0 && n(Math.round(e.loaded / e.total * 100));
		} });
		return i;
	} catch (e) {
		throw dm(e);
	}
}
// src/api/whatsnew.ts
var _m = () => Q("/whatsnew"), vm = () => Q("/whatsnew/all"), ym = () => fm("/whatsnew/seen", {});
// src/utils/modalEsc.ts
function bm(e, t) {
	e.target?.closest?.(".v-select.vs--open") || t();
}
// src/werkplusLinks.ts
function xm() {
	return xr("rechnungswerk", "werkplusLinks", {
		buy: "",
		features: "",
		trial: "",
		source: ""
	});
}
// src/components/WhatsNewDialog.vue?vue&type=script&setup=true&lang.ts
var Sm = { class: "whatsnew" }, Cm = {
	key: 0,
	class: "whatsnew__empty"
}, wm = { class: "whatsnew__version" }, Tm = { class: "whatsnew__icon" }, Em = { class: "whatsnew__body" }, eh = { class: "whatsnew__entry-title" }, th = {
	key: 0,
	class: "whatsnew__badge"
}, nh = { class: "whatsnew__entry-text" }, rh = {
	key: 0,
	class: "whatsnew__where"
}, ih = { key: 0 }, ah = ["href"], oh = { class: "actions" }, sh = "whatsnew-title", ch = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "WhatsNewDialog",
	setup(e, { expose: t }) {
		let r = xm(), i = {
			"account-group": id,
			"chart-bar": wd,
			cog: cf,
			counter: dp,
			email: gp,
			"file-document": xu,
			folder: xp,
			magnify: Ep,
			star: im,
			translate: lm
		}, a = T(!1), o = T([]), s = T(!1), c = y("rechnungswerk", "Was ist neu in RechnungsWerk");
		vr(async () => {
			try {
				let e = await _m();
				e.entries.length > 0 && (o.value = [{
					version: e.version,
					entries: e.entries
				}], s.value = !1, a.value = !0);
			} catch {}
		});
		async function u() {
			if (a.value = !1, !s.value) try {
				await ym();
			} catch {}
		}
		return t({ openArchive: async function() {
			try {
				let e = await vm();
				if (a.value && !s.value) return;
				o.value = e.versions, s.value = !0, a.value = !0;
			} catch {}
		} }), (e, t) => a.value ? (Y(), R(H(_r), {
			key: 0,
			labelId: sh,
			onKeydown: t[0] ||= E((e) => H(bm)(e, u), ["esc"]),
			onClose: u
		}, {
			default: M(() => [n("div", Sm, [
				n("h2", { id: sh }, W(H(c)), 1),
				s.value && o.value.length === 0 ? (Y(), V("p", Cm, W(H(y)("rechnungswerk", "Noch keine Neuerungen.")), 1)) : q("", !0),
				(Y(!0), V(F, null, l(o.value, (e) => (Y(), V("div", {
					key: e.version,
					class: "whatsnew__group"
				}, [n("p", wm, W(H(y)("rechnungswerk", "Version {version}", { version: e.version })), 1), (Y(!0), V(F, null, l(e.entries, (t, a) => (Y(), V("div", {
					key: e.version + "-" + a,
					class: "whatsnew__entry"
				}, [n("div", Tm, [(Y(), R(f(function(e) {
					return i[e] ?? im;
				}(t.icon)), { size: 22 }))]), n("div", Em, [
					n("h3", eh, [B(W(t.title) + " ", 1), t.plus ? (Y(), V("span", th, "WerkPlus")) : q("", !0)]),
					n("p", nh, W(t.text), 1),
					t.where ? (Y(), V("p", rh, [
						B(W(H(y)("rechnungswerk", "Zu finden unter")) + " ", 1),
						n("b", null, W(t.where), 1),
						t.adminOnly ? (Y(), V("span", ih, W(" " + H(y)("rechnungswerk", "(nur für Administratoren)")), 1)) : q("", !0)
					])) : q("", !0),
					t.plus ? (Y(), V("a", {
						key: 1,
						class: "whatsnew__link",
						href: H(r).features,
						target: "_blank",
						rel: "noreferrer noopener"
					}, W(H(y)("rechnungswerk", "Mehr zu WerkPlus")), 9, ah)) : q("", !0)
				])]))), 128))]))), 128)),
				n("div", oh, [L(H(J), {
					variant: "primary",
					onClick: u
				}, {
					default: M(() => [B(W(s.value ? H(y)("rechnungswerk", "Schließen") : H(y)("rechnungswerk", "Alles klar")), 1)]),
					_: 1
				})])
			])]),
			_: 1
		})) : q("", !0);
	}
}), [["__scopeId", "data-v-20e2cd4c"]]), lh = {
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
}, uh = ["aria-hidden", "aria-label"], dh = [
	"fill",
	"width",
	"height"
], fh = { key: 0 }, ph = /*#__PURE__*/ Z(lh, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon source-repository-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", fh, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12.75,13.5C15.5,13.5 16.24,11.47 16.43,10.4C17.34,10.11 18,9.26 18,8.25C18,7 17,6 15.75,6C14.5,6 13.5,7 13.5,8.25C13.5,9.19 14.07,10 14.89,10.33C14.67,11 14,12 12,12C10.62,12 9.66,12.35 9,12.84V8.87C9.87,8.56 10.5,7.73 10.5,6.75C10.5,5.5 9.5,4.5 8.25,4.5C7,4.5 6,5.5 6,6.75C6,7.73 6.63,8.56 7.5,8.87V15.13C6.63,15.44 6,16.27 6,17.25C6,18.5 7,19.5 8.25,19.5C9.5,19.5 10.5,18.5 10.5,17.25C10.5,16.32 9.94,15.5 9.13,15.18C9.41,14.5 10.23,13.5 12.75,13.5M8.25,16.5A0.75,0.75 0 0,1 9,17.25A0.75,0.75 0 0,1 8.25,18A0.75,0.75 0 0,1 7.5,17.25A0.75,0.75 0 0,1 8.25,16.5M8.25,6A0.75,0.75 0 0,1 9,6.75A0.75,0.75 0 0,1 8.25,7.5A0.75,0.75 0 0,1 7.5,6.75A0.75,0.75 0 0,1 8.25,6M15.75,7.5A0.75,0.75 0 0,1 16.5,8.25A0.75,0.75 0 0,1 15.75,9A0.75,0.75 0 0,1 15,8.25A0.75,0.75 0 0,1 15.75,7.5Z" }, null, -1)], 8, dh))], 16, uh);
}]]), mh = /* @__PURE__ */ U({
	__name: "SourceCodeLink",
	setup(e) {
		let t = xm().source, n = T(null);
		return vr(() => {
			n.value?.$el?.querySelector("a")?.setAttribute("rel", "noopener noreferrer");
		}), (e, r) => H(t) ? (Y(), R(H(ru), {
			key: 0,
			ref_key: "item",
			ref: n,
			name: H(y)("rechnungswerk", "Quellcode (AGPL)"),
			href: H(t)
		}, {
			icon: M(() => [L(ph, { size: 20 })]),
			_: 1
		}, 8, ["name", "href"])) : q("", !0);
	}
});
// node_modules/@nextcloud/vue/dist/functions/dialog/index.mjs
function hh(e, t = {}, n = {}) {
	let { container: r } = n;
	"container" in t && typeof t.container == "string" && (r ??= t.container);
	let i = (typeof r == "string" && document.querySelector(r) || document.body).appendChild(document.createElement("div"));
	return new Promise((n, r) => {
		let a = S(e, {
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
var gh = ["role"], _h = { class: "notecard__content" }, vh = {
	key: 0,
	class: "notecard__heading"
}, yh = { class: "notecard__text" }, bh = {
	key: 0,
	class: "notecard__actions"
}, $ = /* @__PURE__ */ Ct(/* @__PURE__ */ U({
	__name: "NcNoteCard",
	props: {
		heading: { default: void 0 },
		showAlert: { type: Boolean },
		text: { default: void 0 },
		type: { default: "warning" }
	},
	setup(e) {
		let t = e, r = de(), i = j(() => t.showAlert || t.type === "error"), o = j(() => {
			switch (t.type) {
				case "error": return a;
				case "success": return nt;
				case "info": return re;
				case "neutral": return st;
				default: return br;
			}
		});
		return (t, a) => (Y(), V("div", {
			class: K(["notecard", {
				[`notecard--${e.type}`]: e.type,
				"notecard--legacy": H(en),
				"notecard--with-actions": r.actions
			}]),
			role: i.value ? "alert" : "note"
		}, [
			mr(t.$slots, "icon", {}, () => [L(H(mn), {
				path: o.value,
				class: K(["notecard__icon", { "notecard__icon--heading": e.heading }]),
				inline: ""
			}, null, 8, ["path", "class"])], !0),
			n("div", _h, [e.heading ? (Y(), V("p", vh, W(e.heading), 1)) : q("", !0), mr(t.$slots, "default", {}, () => [n("p", yh, W(e.text), 1)], !0)]),
			r.actions ? (Y(), V("div", bh, [mr(t.$slots, "actions", {}, void 0, !0)])) : q("", !0)
		], 10, gh));
	}
}), [["__scopeId", "data-v-c0e644a0"]]), xh = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-move\" viewBox=\"0 0 24 24\"><path d=\"M14,18V15H10V11H14V8L19,13M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z\" /></svg>", Sh = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-multiple\" viewBox=\"0 0 24 24\"><path d=\"M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z\" /></svg>", Ch = class extends Error {}, wh = class {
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
		let { default: e } = await import("./FilePicker-qWi4RBGN-Bc2t5KnT.chunk.mjs"), t = await hh(e, {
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
		if (!Array.isArray(t) || t.length === 0) throw new Ch("FilePicker: No nodes selected");
		return t;
	}
	async pick() {
		let e = await this.pickNodes();
		return this.multiSelect ? e.map((e) => e.path) : e[0]?.path ?? "/";
	}
}, Th = class {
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
		return typeof this.buttons == "function" && (Tt.warn("FilePicker buttons were set to factory, now overwritten with button object."), this.buttons = []), this.buttons.push(e), this;
	}
	setButtonFactory(e) {
		return this.buttons = e, this;
	}
	setType(e) {
		return this.buttons = (t, n) => {
			let r = [], i = t[0]?.displayname || rr(n);
			if (e === 1) {
				let e = ft("Choose");
				t.length === 1 ? e = ft("Choose {file}", { file: i }) : this.multiSelect && (e = Sn("Choose %n file", "Choose %n files", t.length)), r.push({
					callback: () => {},
					label: e,
					variant: "primary"
				});
			}
			return (e === 4 || e === 3) && r.push({
				callback: () => {},
				label: i ? ft("Copy to {target}", { target: i }) : ft("Copy"),
				icon: Sh,
				variant: e === 3 ? "primary" : "secondary"
			}), (e === 4 || e === 2) && r.push({
				callback: () => {},
				label: i ? ft("Move to {target}", { target: i }) : ft("Move"),
				icon: xh,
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
		return new wh(this.title, this.multiSelect, this.mimeTypeFilter, this.directoriesAllowed, this.noMenu, this.buttons, this.path, this.filter, this.canPick, this.container, this.disabledNavigation);
	}
};
function Eh(e) {
	return new Th(e);
}
// src/utils/passwordConfirmation.ts
var eg = class extends Error {
	constructor() {
		super(y("rechnungswerk", "Die Passwortbestätigung wurde abgebrochen.")), this.name = "PasswordConfirmationCancelled";
	}
};
async function tg() {
	let e = globalThis.OC?.PasswordConfirmation;
	e?.requirePasswordConfirmation !== void 0 && await new Promise((t, n) => {
		e.requirePasswordConfirmation(t, {}, () => n(new eg()));
	});
}
// src/api/mcpKeys.ts
var ng = ce("/apps/rechnungswerk/api/v1/mcp/keys"), rg = {
	async list() {
		return (await ur.get(ng)).data;
	},
	async create(e, t) {
		return await tg(), (await ur.post(ng, {
			name: e,
			readOnly: t
		})).data;
	},
	async revoke(e) {
		await ur.delete(`${ng}/${e}`);
	}
};
// src/utils/mcpUi.ts
async function ig(e) {
	try {
		await navigator.clipboard.writeText(e), an(y("rechnungswerk", "In die Zwischenablage kopiert"));
	} catch {
		hn(y("rechnungswerk", "Kopieren nicht möglich, bitte manuell markieren"));
	}
}
function ag(e) {
	return e == null ? "" : (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString(fe(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
	});
}
// src/components/WerkPlusUnlockLink.vue?vue&type=script&setup=true&lang.ts
var og = ["href"], sg = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "WerkPlusUnlockLink",
	setup(e) {
		let t = xm().buy;
		return (e, n) => H(t) ? (Y(), V("a", {
			key: 0,
			class: "rw-werkplus-unlock",
			href: H(t),
			target: "_blank",
			rel: "noopener noreferrer"
		}, W(H(y)("rechnungswerk", "Mit WerkPlus freischalten")), 9, og)) : q("", !0);
	}
}), [["__scopeId", "data-v-08e4816d"]]), cg = {
	key: 0,
	class: "mcp-keys"
}, lg = {
	key: 0,
	class: "mcp-keys__hint"
}, ug = { class: "mcp-keys__block" }, dg = {
	class: "mcp-keys__label",
	for: "mcp-keys-url"
}, fg = { class: "mcp-keys__row" }, pg = { class: "mcp-keys__subheading" }, mg = { class: "mcp-keys__row" }, hg = { class: "mcp-keys__block" }, gg = {
	class: "mcp-keys__label",
	for: "mcp-keys-name"
}, _g = { class: "mcp-keys__hint" }, vg = { class: "mcp-keys__subheading" }, yg = {
	key: 0,
	class: "mcp-keys__hint"
}, bg = {
	key: 1,
	class: "mcp-keys__scroll"
}, xg = { class: "mcp-keys__table" }, Sg = { scope: "col" }, Cg = { scope: "col" }, wg = { scope: "col" }, Tg = { scope: "col" }, Eg = { class: "hidden-visually" }, e_ = { scope: "row" }, t_ = { class: "mcp-keys__sub" }, n_ = { class: "mcp-keys__sub" }, r_ = {
	key: 0,
	class: "mcp-keys__expired"
}, i_ = { class: "mcp-keys__hint" }, a_ = { class: "mcp-keys__subheading" }, o_ = { class: "mcp-keys__hint" }, s_ = { class: "mcp-keys__code" }, c_ = { class: "mcp-keys__code" }, l_ = { class: "mcp-keys__hint" }, u_ = { key: 0 }, d_ = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "McpKeysSettings",
	props: { silent: { type: Boolean } },
	setup(e) {
		let t = e, r = T(null), i = T(!1), a = T(""), o = T(""), s = T(""), c = T(!1), u = T(""), d = T(null), f = j(() => r.value === null ? t.silent === !0 : !r.value.allowed && r.value.keys.length === 0), p = j(() => y("rechnungswerk", "DEIN_SCHLÜSSEL")), m = j(() => `claude mcp add --transport http rechnungswerk ${r.value?.url ?? ""} --header "Authorization: Bearer ${p.value}"`), h = j(() => JSON.stringify({ mcpServers: { rechnungswerk: {
			url: r.value?.url ?? "",
			headers: { Authorization: `Bearer ${p.value}` }
		} } }, null, 2));
		function g(e) {
			let t = e.response;
			return {
				status: t?.status,
				message: t?.data?.error ?? e.message
			};
		}
		async function _() {
			try {
				r.value = await rg.list();
			} catch {
				hn(y("rechnungswerk", "Die Liste konnte nicht aktualisiert werden."));
			}
		}
		async function v() {
			if (!(i.value || s.value.trim() === "")) {
				i.value = !0, o.value = "";
				try {
					let e = await rg.create(s.value.trim(), c.value);
					u.value = e.token, s.value = "", c.value = !1, await _();
				} catch (e) {
					let { status: t, message: n } = g(e);
					e instanceof eg ? o.value = e.message : t !== void 0 && [
						400,
						402,
						403,
						409
					].includes(t) && n ? o.value = n : hn(y("rechnungswerk", "Schlüssel konnte nicht erzeugt werden"));
				} finally {
					i.value = !1;
				}
			}
		}
		async function ee() {
			let e = d.value;
			if (!(i.value || e === null)) {
				i.value = !0;
				try {
					await rg.revoke(e.id), d.value = null, await _();
				} catch {
					hn(y("rechnungswerk", "Schlüssel konnte nicht widerrufen werden"));
				} finally {
					i.value = !1;
				}
			}
		}
		return vr(async function() {
			try {
				r.value = await rg.list();
			} catch (e) {
				let { status: t, message: n } = g(e);
				a.value = t === 403 && n ? n : y("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}), pt(() => {
			u.value = "";
		}), (t, g) => f.value ? q("", !0) : (Y(), V("div", cg, [
			(r.value ? r.value.allowed : !e.silent) ? (Y(), V("p", lg, W(H(y)("rechnungswerk", "Ein KI-Werkzeug wie Claude Code oder Cursor arbeitet mit deinem Schlüssel in deinem Namen. Es sieht und darf genau das, was du in RechnungsWerk siehst und darfst. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1)) : q("", !0),
			a.value && !e.silent ? (Y(), R(H($), {
				key: 1,
				type: "error",
				text: a.value
			}, null, 8, ["text"])) : q("", !0),
			r.value && !r.value.allowed ? (Y(), R(H($), {
				key: 2,
				type: "info",
				text: H(y)("rechnungswerk", "Du hast keinen Zugriff mehr auf RechnungsWerk. Deine Schlüssel funktionieren deshalb nicht, würden aber wieder gelten, sobald du den Zugriff zurückbekommst. Hier kannst du sie widerrufen.")
			}, null, 8, ["text"])) : q("", !0),
			r.value?.allowed ? (Y(), V(F, { key: 3 }, [
				r.value.licensed ? r.value.enabled ? q("", !0) : (Y(), R(H($), {
					key: 1,
					type: "info",
					text: H(y)("rechnungswerk", "Der KI-Zugriff ist noch nicht eingeschaltet. Bitte deine Administration, ihn in der Verwaltung freizugeben.")
				}, null, 8, ["text"])) : (Y(), R(H($), {
					key: 0,
					type: "info"
				}, {
					default: M(() => [n("p", null, W(H(y)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von KI-Werkzeugen ab.")), 1), L(sg)]),
					_: 1
				})),
				n("div", ug, [n("label", dg, W(H(y)("rechnungswerk", "Server-Adresse")), 1), n("div", fg, [L(H(sn), {
					id: "mcp-keys-url",
					modelValue: r.value.url,
					labelOutside: !0,
					label: H(y)("rechnungswerk", "Server-Adresse"),
					readonly: ""
				}, null, 8, ["modelValue", "label"]), L(H(J), {
					disabled: r.value.url === "",
					onClick: g[0] ||= (e) => H(ig)(r.value.url)
				}, {
					default: M(() => [B(W(H(y)("rechnungswerk", "Kopieren")), 1)]),
					_: 1
				}, 8, ["disabled"])])]),
				n("h4", pg, W(H(y)("rechnungswerk", "Neuen Schlüssel erzeugen")), 1),
				u.value === "" ? q("", !0) : (Y(), R(H($), {
					key: 2,
					type: "success"
				}, {
					default: M(() => [n("p", null, W(H(y)("rechnungswerk", "Kopiere den Schlüssel jetzt. Er wird nur dieses eine Mal angezeigt.")), 1), n("div", mg, [
						L(H(sn), {
							modelValue: u.value,
							labelOutside: !0,
							label: H(y)("rechnungswerk", "Neuer Schlüssel"),
							readonly: ""
						}, null, 8, ["modelValue", "label"]),
						L(H(J), { onClick: g[1] ||= (e) => H(ig)(u.value) }, {
							default: M(() => [B(W(H(y)("rechnungswerk", "Kopieren")), 1)]),
							_: 1
						}),
						L(H(J), { onClick: g[2] ||= (e) => u.value = "" }, {
							default: M(() => [B(W(H(y)("rechnungswerk", "Schließen")), 1)]),
							_: 1
						})
					])]),
					_: 1
				})),
				o.value ? (Y(), R(H($), {
					key: 3,
					type: "error",
					text: o.value
				}, null, 8, ["text"])) : q("", !0),
				n("div", hg, [n("label", gg, W(H(y)("rechnungswerk", "Name des Schlüssels")), 1), L(H(sn), {
					id: "mcp-keys-name",
					modelValue: s.value,
					"onUpdate:modelValue": g[3] ||= (e) => s.value = e,
					class: "mcp-keys__name",
					labelOutside: !0,
					label: H(y)("rechnungswerk", "Name des Schlüssels"),
					placeholder: H(y)("rechnungswerk", "z. B. Claude Code auf dem Laptop"),
					maxlength: 64,
					disabled: i.value,
					onKeydown: E(v, ["enter"])
				}, null, 8, [
					"modelValue",
					"label",
					"placeholder",
					"disabled"
				])]),
				L(H(ht), {
					modelValue: c.value,
					"onUpdate:modelValue": g[4] ||= (e) => c.value = e,
					type: "switch",
					disabled: i.value
				}, {
					default: M(() => [B(W(H(y)("rechnungswerk", "Nur lesen")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				n("p", _g, W(H(y)("rechnungswerk", "Das Werkzeug kann dann nichts ändern.")), 1),
				L(H(J), {
					variant: "primary",
					disabled: i.value || s.value.trim() === "",
					onClick: v
				}, {
					default: M(() => [B(W(H(y)("rechnungswerk", "Schlüssel erzeugen")), 1)]),
					_: 1
				}, 8, ["disabled"])
			], 64)) : q("", !0),
			r.value ? (Y(), V(F, { key: 4 }, [n("h4", vg, W(H(y)("rechnungswerk", "Deine Schlüssel")), 1), r.value.keys.length === 0 && r.value.allowed ? (Y(), V("p", yg, W(H(y)("rechnungswerk", "Du hast noch keinen Schlüssel.")), 1)) : r.value.keys.length > 0 ? (Y(), V("div", bg, [n("table", xg, [n("thead", null, [n("tr", null, [
				n("th", Sg, W(H(y)("rechnungswerk", "Name")), 1),
				n("th", Cg, W(H(y)("rechnungswerk", "Läuft ab")), 1),
				n("th", wg, W(H(y)("rechnungswerk", "Zuletzt benutzt")), 1),
				n("th", Tg, [n("span", Eg, W(H(y)("rechnungswerk", "Aktionen")), 1)])
			])]), n("tbody", null, [(Y(!0), V(F, null, l(r.value.keys, (e) => (Y(), V("tr", { key: e.id }, [
				n("th", e_, [
					B(W(e.name) + " ", 1),
					n("span", t_, W(e.readOnly ? H(y)("rechnungswerk", "Nur lesen") : H(y)("rechnungswerk", "Lesen und schreiben")), 1),
					n("span", n_, W(H(y)("rechnungswerk", "Erstellt")) + " " + W(H(ag)(e.createdAt)), 1)
				]),
				n("td", null, [e.expired ? (Y(), V("span", r_, W(H(y)("rechnungswerk", "Abgelaufen")), 1)) : (Y(), V(F, { key: 1 }, [B(W(H(ag)(e.expiresAt)), 1)], 64))]),
				n("td", null, W(e.lastUsedAt === null ? H(y)("rechnungswerk", "Noch nie") : H(ag)(e.lastUsedAt)), 1),
				n("td", null, [L(H(J), {
					disabled: i.value,
					onClick: (t) => d.value = e
				}, {
					default: M(() => [B(W(H(y)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])])
			]))), 128))])])])) : q("", !0)], 64)) : q("", !0),
			r.value?.allowed ? (Y(), V(F, { key: 5 }, [
				n("p", i_, W(H(y)("rechnungswerk", "Höchstens {count} gültige Schlüssel gleichzeitig.", { count: String(r.value.maxKeys) })) + " " + W(H(y)("rechnungswerk", "Gültigkeit eines neuen Schlüssels in Tagen: {days}", { days: String(r.value.keyDays) })), 1),
				n("h4", a_, W(H(y)("rechnungswerk", "Werkzeug einrichten")), 1),
				n("p", o_, W(H(y)("rechnungswerk", "Ersetze {placeholder} durch den Schlüssel, den du oben erzeugt hast.", { placeholder: p.value })), 1),
				g[7] ||= n("h5", { class: "mcp-keys__tool" }, " Claude Code ", -1),
				n("pre", s_, W(m.value), 1),
				g[8] ||= n("h5", { class: "mcp-keys__tool" }, " Cursor (~/.cursor/mcp.json) ", -1),
				n("pre", c_, W(h.value), 1),
				g[9] ||= n("h5", { class: "mcp-keys__tool" }, " claude.ai ", -1),
				n("p", l_, W(H(y)("rechnungswerk", "claude.ai verbindet sich ohne Schlüssel über die Anmeldung mit deinem Nextcloud-Konto, wenn deine Administration das eingerichtet hat.")), 1)
			], 64)) : q("", !0),
			L(H(bn), {
				open: d.value !== null,
				name: H(y)("rechnungswerk", "Schlüssel widerrufen?"),
				size: "normal",
				"onUpdate:open": g[6] ||= (e) => d.value = null
			}, {
				actions: M(() => [L(H(J), {
					disabled: i.value,
					onClick: g[5] ||= (e) => d.value = null
				}, {
					default: M(() => [B(W(H(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}, 8, ["disabled"]), L(H(J), {
					variant: "error",
					disabled: i.value,
					onClick: ee
				}, {
					default: M(() => [B(W(H(y)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				default: M(() => [d.value === null ? q("", !0) : (Y(), V("p", u_, W(H(y)("rechnungswerk", "Schlüssel „{name}“ widerrufen? Werkzeuge mit diesem Schlüssel verlieren sofort den Zugriff.", { name: d.value.name })), 1))]),
				_: 1
			}, 8, ["open", "name"])
		]));
	}
}), [["__scopeId", "data-v-6b78d99f"]]), f_ = () => Q("/permission-info"), p_ = () => Q("/permissions"), m_ = (e) => mm("/permissions", e), h_ = (e) => Q(`/principals/search?query=${encodeURIComponent(e)}`), g_ = Ci("permissions", () => {
	let e = T(null), t = T(!1);
	return {
		info: e,
		loaded: t,
		fetch: async function() {
			try {
				e.value = await f_();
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
	};
});
// src/werkplusFeatures.ts
function __() {
	return xr("rechnungswerk", "sepaEnabled", !1) === !0;
}
function v_() {
	return xr("rechnungswerk", "sepaOpenBatches", !1) === !0;
}
function y_() {
	return xr("rechnungswerk", "recurringEnabled", !1) === !0;
}
// src/App.vue?vue&type=script&setup=true&lang.ts
var b_ = { class: "rw-no-access-keys" }, x_ = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "App",
	setup(e) {
		let t = g_(), r = j(() => t.info?.hasAccess ?? !1), i = __(), a = j(() => t.info?.isAdmin ?? !1), o = T(null);
		function s(e) {
			e?.preventDefault(), o.value?.openArchive();
		}
		return vr(() => {
			t.fetch();
		}), (e, c) => {
			let l = Se("router-view");
			return Y(), R(H(hc), { appName: "rechnungswerk" }, {
				default: M(() => [H(t).loaded ? r.value ? (Y(), V(F, { key: 2 }, [
					L(H(Cc), null, {
						footer: M(() => [
							L(H(ru), {
								name: H(y)("rechnungswerk", "Protokoll"),
								to: { name: "audit" }
							}, {
								icon: M(() => [L(vf, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(ru), {
								name: H(y)("rechnungswerk", "Neuerungen"),
								onClick: s
							}, {
								icon: M(() => [L(yd, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(ru), {
								name: H(y)("rechnungswerk", "Einstellungen"),
								to: { name: "my-contact" }
							}, {
								icon: M(() => [L(cf, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							a.value ? (Y(), R(H(ru), {
								key: 0,
								name: H(y)("rechnungswerk", "Verwaltung"),
								to: { name: "settings" }
							}, {
								icon: M(() => [L(pf, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : q("", !0),
							L(mh)
						]),
						default: M(() => [
							L(H(ru), {
								name: H(y)("rechnungswerk", "Rechnungen"),
								to: { name: "invoices" }
							}, {
								icon: M(() => [L(xu, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							H(i) || H(v_)() ? (Y(), R(H(ru), {
								key: 0,
								name: H(y)("rechnungswerk", "Lastschriften"),
								to: { name: "sepa-batches" }
							}, {
								icon: M(() => [L(tp, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : q("", !0),
							L(H(ru), {
								name: H(y)("rechnungswerk", "Serienrechnungen"),
								to: { name: "recurring" }
							}, {
								icon: M(() => [L(op, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(ru), {
								name: H(y)("rechnungswerk", "Angebote"),
								to: { name: "quotes" }
							}, {
								icon: M(() => [L(Eu, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(ru), {
								name: H(y)("rechnungswerk", "Kunden"),
								to: { name: "customers" }
							}, {
								icon: M(() => [L(id, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(ru), {
								name: H(y)("rechnungswerk", "Produkte"),
								to: { name: "products" }
							}, {
								icon: M(() => [L(ld, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(ru), {
								name: H(y)("rechnungswerk", "Textbausteine"),
								to: { name: "text-snippets" }
							}, {
								icon: M(() => [L(md, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(ru), {
								name: H(y)("rechnungswerk", "Auswertung"),
								to: { name: "reports" }
							}, {
								icon: M(() => [L(wd, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(ru), {
								name: H(y)("rechnungswerk", "E-Rechnung prüfen"),
								to: { name: "einvoice-check" }
							}, {
								icon: M(() => [L(nf, { size: 20 })]),
								_: 1
							}, 8, ["name"])
						]),
						_: 1
					}),
					L(H(gu), null, {
						default: M(() => [L(l)]),
						_: 1
					}),
					L(ch, {
						ref_key: "whatsNew",
						ref: o
					}, null, 512)
				], 64)) : (Y(), R(H(gu), { key: 1 }, {
					default: M(() => [L(H(ye), {
						name: H(y)("rechnungswerk", "Kein Zugriff"),
						description: H(y)("rechnungswerk", "Du bist für RechnungsWerk nicht freigeschaltet. Wende dich an einen Administrator.")
					}, {
						icon: M(() => [L(Cf, { size: 20 })]),
						action: M(() => [n("div", b_, [L(d_, { silent: "" })])]),
						_: 1
					}, 8, ["name", "description"])]),
					_: 1
				})) : (Y(), R(H(gu), { key: 0 }, {
					default: M(() => [L(H(xe), {
						class: "rw-app-loading",
						size: 44
					})]),
					_: 1
				}))]),
				_: 1
			});
		};
	}
}), [["__scopeId", "data-v-de07edef"]]), S_ = {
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
}, C_ = ["aria-hidden", "aria-label"], w_ = [
	"fill",
	"width",
	"height"
], T_ = { key: 0 }, E_ = /*#__PURE__*/ Z(S_, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon information-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", T_, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z" }, null, -1)], 8, w_))], 16, C_);
}]]), e1 = { class: "info-icon-wrapper" }, t1 = {
	class: "info-popup",
	tabindex: "0"
}, n1 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "InfoIcon",
	setup(e) {
		return (e, t) => (Y(), V("span", e1, [L(H(d), {
			popupRole: "tooltip",
			noFocusTrap: ""
		}, {
			trigger: M(() => [L(E_, {
				class: "info-icon",
				size: 14,
				tabindex: "0"
			})]),
			default: M(() => [n("div", t1, [mr(e.$slots, "default", {}, void 0, !0)])]),
			_: 3
		})]));
	}
}), [["__scopeId", "data-v-6c57a620"]]), r1 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "DebitStatusChip",
	props: {
		status: {},
		paid: { type: Boolean },
		cancelled: { type: Boolean }
	},
	setup(e) {
		let t = e, n = j(() => t.status === "scheduled" ? y("rechnungswerk", "Lastschrift eingeplant") : t.status === "submitted" ? y("rechnungswerk", "Lastschrift eingereicht") : y("rechnungswerk", "Rücklastschrift"));
		return (t, r) => e.status && !e.cancelled ? (Y(), V("span", {
			key: 0,
			class: K([
				"rw-pill",
				"rw-debit-chip",
				e.status === "returned" && e.paid ? "rw-debit-chip--settled" : `rw-debit-chip--${e.status}`
			])
		}, W(n.value), 3)) : q("", !0);
	}
}), [["__scopeId", "data-v-e26971ad"]]), i1 = {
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
}, a1 = ["aria-hidden", "aria-label"], o1 = [
	"fill",
	"width",
	"height"
], s1 = { key: 0 }, c1 = /*#__PURE__*/ Z(i1, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon plus-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", s1, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" }, null, -1)], 8, o1))], 16, a1);
}]]), l1 = {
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
}, u1 = ["aria-hidden", "aria-label"], d1 = [
	"fill",
	"width",
	"height"
], f1 = { key: 0 }, p1 = /*#__PURE__*/ Z(l1, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon download-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", f1, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z" }, null, -1)], 8, d1))], 16, u1);
}]]), m1 = {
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
}, h1 = ["aria-hidden", "aria-label"], g1 = [
	"fill",
	"width",
	"height"
], _1 = { key: 0 }, v1 = /*#__PURE__*/ Z(m1, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon content-copy-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", _1, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z" }, null, -1)], 8, g1))], 16, h1);
}]]), y1 = {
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
}, b1 = ["aria-hidden", "aria-label"], x1 = [
	"fill",
	"width",
	"height"
], S1 = { key: 0 }, C1 = /*#__PURE__*/ Z(y1, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon pencil-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", S1, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z" }, null, -1)], 8, x1))], 16, b1);
}]]), w1 = {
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
}, T1 = ["aria-hidden", "aria-label"], E1 = [
	"fill",
	"width",
	"height"
], e0 = { key: 0 }, t0 = /*#__PURE__*/ Z(w1, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon close-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", e0, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z" }, null, -1)], 8, E1))], 16, T1);
}]]), n0 = {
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
}, r0 = ["aria-hidden", "aria-label"], i0 = [
	"fill",
	"width",
	"height"
], a0 = { key: 0 }, o0 = /*#__PURE__*/ Z(n0, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon check-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", a0, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" }, null, -1)], 8, i0))], 16, r0);
}]]), s0 = {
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
}, c0 = ["aria-hidden", "aria-label"], l0 = [
	"fill",
	"width",
	"height"
], u0 = { key: 0 }, d0 = /*#__PURE__*/ Z(s0, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon clock-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", u0, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z" }, null, -1)], 8, l0))], 16, c0);
}]]), f0 = {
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
}, p0 = ["aria-hidden", "aria-label"], m0 = [
	"fill",
	"width",
	"height"
], h0 = { key: 0 }, g0 = /*#__PURE__*/ Z(f0, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon help-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", h0, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z" }, null, -1)], 8, m0))], 16, p0);
}]]), _0 = {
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
}, v0 = ["aria-hidden", "aria-label"], y0 = [
	"fill",
	"width",
	"height"
], b0 = { key: 0 }, x0 = /*#__PURE__*/ Z(_0, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon alert-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", b0, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z" }, null, -1)], 8, y0))], 16, v0);
}]]), S0 = {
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
}, C0 = ["aria-hidden", "aria-label"], w0 = [
	"fill",
	"width",
	"height"
], T0 = { key: 0 }, E0 = /*#__PURE__*/ Z(S0, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon checkbox-blank-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", T0, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,5V19H5V5H19Z" }, null, -1)], 8, w0))], 16, C0);
}]]), ev = {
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
}, tv = ["aria-hidden", "aria-label"], nv = [
	"fill",
	"width",
	"height"
], rv = { key: 0 }, iv = /*#__PURE__*/ Z(ev, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon checkbox-marked-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", rv, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M10,17L5,12L6.41,10.58L10,14.17L17.59,6.58L19,8M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, nv))], 16, tv);
}]]), av = {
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
}, ov = ["aria-hidden", "aria-label"], sv = [
	"fill",
	"width",
	"height"
], cv = { key: 0 }, lv = /*#__PURE__*/ Z(av, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon check-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", cv, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" }, null, -1)], 8, sv))], 16, ov);
}]]), uv = {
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
}, dv = ["aria-hidden", "aria-label"], fv = [
	"fill",
	"width",
	"height"
], pv = { key: 0 }, mv = /*#__PURE__*/ Z(uv, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon close-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", pv, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" }, null, -1)], 8, fv))], 16, dv);
}]]), hv = () => Q("/invoices"), gv = (e) => Q(`/invoices/${e}`), _v = (e) => fm("/invoices", { data: e }), vv = (e, t) => pm(`/invoices/${e}`, { data: t }), yv = (e) => hm(`/invoices/${e}`), bv = (e) => fm(`/invoices/${e}/commit`, {}), xv = (e) => fm(`/invoices/${e}/cancel`, {}), Sv = (e) => fm(`/invoices/${e}/duplicate`, {}), Cv = (e, t) => fm(`/invoices/${e}/pay`, t ? { date: t } : {}), wv = (e) => fm(`/invoices/${e}/unpay`, {}), Tv = (e) => um(`/invoices/${e}/pdf`), Ev = (e) => um(`/invoices/${e}/preview`) + "?t=" + Date.now(), ey = (e) => {
	let t = document.createElement("a");
	t.href = Tv(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, ty = (e, t) => fm(`/invoices/${e}/send`, t), ny = (e) => fm(`/invoices/${e}/datev`, {}), ry = Ci("invoice", () => {
	let e = T([]), t = T(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await hv();
		} finally {
			t.value = !1;
		}
	}
	return {
		invoices: e,
		loading: t,
		fetchAll: n,
		get: (e) => gv(e),
		create: async function(e) {
			let t = await _v(e);
			return await n(), t;
		},
		update: async function(e, t) {
			let r = await vv(e, t);
			return await n(), r;
		},
		remove: async function(t) {
			await yv(t), e.value = e.value.filter((e) => e.id !== t);
		},
		commit: async function(e) {
			let t = await bv(e);
			return await n(), t;
		},
		cancel: async function(e) {
			let t = await xv(e);
			return await n(), t;
		},
		duplicate: async function(e) {
			let t = await Sv(e);
			return await n(), t;
		},
		markPaid: async function(e, t) {
			let r = await Cv(e, t);
			return await n(), r;
		},
		markUnpaid: async function(e) {
			let t = await wv(e);
			return await n(), t;
		}
	};
}), iy = [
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
], ay = {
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
}, oy = [
	1900,
	700,
	0
], sy = "Gem. § 19 UStG enthält der Rechnungsbetrag keine Umsatzsteuer.", cy = {
	invoice: "Rechnung",
	quote: "Angebot"
}, ly = {
	opening: "Anrede & Einleitung",
	closing: "Schlusstext"
}, uy = {
	draft: "Entwurf",
	committed: "Festgeschrieben",
	cancelled: "Storniert"
}, dy = {
	invoice: "Rechnung",
	cancellation: "Storno",
	quote: "Angebot",
	recurring_template: "Serienvorlage"
}, fy = {
	draft: "Entwurf",
	open: "Offen",
	expired: "Abgelaufen",
	accepted: "Angenommen",
	rejected: "Abgelehnt",
	converted: "Übernommen",
	superseded: "Revidiert"
}, py = [
	"customerNumber",
	"contactPerson",
	"orderNumber",
	"referenceNumber",
	"buyerReference",
	"contractNumber",
	"projectReference",
	"supplierNumber"
], my = (e) => fm("/smtp/test", e), hy = () => Q("/settings"), gy = (e) => mm("/settings", { data: e }), _y = (e) => mm("/settings/logo", { path: e }), vy = () => hm("/settings/logo"), yy = (e) => `${um("/settings/logo")}?v=${e}`, by = (e) => mm("/settings/archive-folder", { path: e }), xy = () => hm("/settings/archive-folder"), Sy = Ci("settings", () => {
	let e = T(null), t = T(!1), n = T(!1), r = j(() => {
		let t = e.value?.taxRates;
		return Array.isArray(t) && t.length > 0 ? t : oy.map((e) => ({
			rateBp: e,
			label: null
		}));
	});
	return {
		settings: e,
		loading: t,
		saving: n,
		taxRateOptions: r,
		rateOptions: function(e) {
			let t = r.value;
			return e === null || t.some((t) => t.rateBp === e) ? t : [...t, {
				rateBp: e,
				label: null
			}];
		},
		fetch: async function() {
			t.value = !0;
			try {
				e.value = await hy();
			} finally {
				t.value = !1;
			}
		},
		save: async function(t) {
			n.value = !0;
			try {
				return e.value = await gy(t), e.value;
			} finally {
				n.value = !1;
			}
		}
	};
});
function Cy(e, t, n) {
	var r;
	if (e == null) return null;
	let i = String(e).replace(/[\s  ]+/g, "");
	if (i === "") return null;
	let a = !1;
	if (i.startsWith("-") ? (a = !0, i = i.slice(1)) : i.startsWith("+") && (i = i.slice(1)), i === "" || !/^[0-9.,]+$/.test(i)) return null;
	let o = i.indexOf(","), s, c;
	if (o >= 0) {
		if (i.includes(",", o + 1) || (s = i.slice(0, o), (c = i.slice(o + 1)).includes("."))) return null;
	} else s = i, c = "";
	if (!((r = s).includes(".") ? /^\d{1,3}(\.\d{3})+$/.test(r) : /^\d*$/.test(r)) || (s = s.split(".").join("")) === "" && c === "" || (s === "" && (s = "0"), !/^\d+$/.test(s)) || c !== "" && !/^\d+$/.test(c) || c.length > t || ((s = s.replace(/^0+/, "")) === "" && (s = "0"), s.length > n)) return null;
	c = c.replace(/0+$/, "");
	let l = s + (c === "" ? "" : "." + c);
	return a && l !== "0" ? "-" + l : l;
}
function wy(e) {
	return e == null || String(e).trim() === "" ? "1" : Cy(e, 3, 9);
}
function Ty(e) {
	return e == null || String(e).trim() === "" ? "0" : Cy(e, 4, 9);
}
function Ey(e) {
	if (e === null) return "";
	let [t, n] = e.split("."), r = t.startsWith("-") ? "-" : "";
	return r + (r ? t.slice(1) : t).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (n ? "," + n : "");
}
function e2(e) {
	if (e == null) return "";
	let t = String(e).trim();
	if (t === "") return "";
	if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(t)) return t;
	let n = t.startsWith("-");
	(n || t.startsWith("+")) && (t = t.slice(1));
	let [r, i = ""] = t.split("."), a = r.replace(/^0+/, "") || "0", o = i.replace(/0+$/, "");
	return Ey((n && (a !== "0" || o !== "") ? "-" : "") + a + (o === "" ? "" : "." + o));
}
// src/utils/money.ts
function t2(e) {
	return e == null ? "" : Ey((e / 1e4).toFixed(4).replace(/(\.\d\d)(\d*?)0+$/, "$1$2"));
}
function n2(e) {
	let t = Ty(e);
	return t === null ? 0 : Math.round(Number.parseFloat(t) * 1e4);
}
function r2(e) {
	let t = (e ?? 0) / 1e4;
	return new Intl.NumberFormat(void 0, {
		style: "currency",
		currency: "EUR",
		minimumFractionDigits: 2,
		maximumFractionDigits: 4
	}).format(t);
}
function i2(e) {
	let t = (e ?? 0) / 100;
	return new Intl.NumberFormat(void 0, {
		style: "currency",
		currency: "EUR"
	}).format(t);
}
function a2(e) {
	let t = e / 100;
	return `${Number.isInteger(t) ? t : t.toFixed(1).replace(".", ",")} %`;
}
function o2(e) {
	let t = e.trim().replace(",", ".");
	return t === "" || !/^\d{1,2}(\.\d)?$/.test(t) ? null : Math.round(Number(t) * 100);
}
// src/views/InvoicesView.vue?vue&type=script&setup=true&lang.ts
var s2 = { class: "rw-view" }, c2 = { class: "rw-view__head" }, l2 = { key: 2 }, u2 = { class: "rw-filterbar" }, d2 = ["onClick"], f2 = { class: "rw-chip__n" }, p2 = {
	key: 0,
	class: "rw-chip rw-chip--sum"
}, m2 = { class: "rw-table-wrap" }, h2 = { class: "rw-table" }, g2 = { class: "rw-th-info" }, _2 = { class: "rw-info-popup" }, v2 = { class: "rw-info-popup__hint" }, y2 = { class: "rw-info-popup__group" }, b2 = { class: "rw-legend__label" }, x2 = { class: "rw-legend__item" }, S2 = { class: "rw-legend__item" }, C2 = { class: "rw-legend__item" }, w2 = {
	key: 0,
	class: "rw-info-popup__group"
}, T2 = { class: "rw-legend__label" }, E2 = { class: "rw-legend__item" }, e4 = { class: "rw-legend__item" }, t4 = { class: "rw-legend__item" }, n4 = { class: "rw-legend__item" }, r4 = { class: "rw-legend__item" }, i4 = { class: "num" }, a4 = { class: "rw-col-paid" }, o4 = ["onClick"], s4 = { class: "rw-status-cell" }, c4 = { class: "rw-nowrap" }, l4 = {
	key: 0,
	class: "rw-pill"
}, u4 = { class: "num" }, d4 = ["aria-label", "onKeyup"], f4 = ["title", "onClick"], p4 = { class: "rw-col-paid" }, m4 = [
	"aria-label",
	"title",
	"onClick"
], h4 = { class: "rw-col-actions" }, g4 = { class: "rw-actions" }, _4 = 864e5, v4 = /* @__PURE__ */ U({
	__name: "InvoicesView",
	setup(e) {
		let t = hs(), r = ry(), i = Sy(), a = T(""), o = j(() => !!i.settings?.imapHost), s = j(() => r.invoices.some((e) => !!e.datevStatus)), c = j(() => o.value || s.value), u = [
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
		], d = T("all"), p = (e) => e.paymentStatus === "unpaid" || e.paymentStatus === "overdue", m = j(() => {
			let e = {
				all: r.invoices.length,
				open: 0,
				overdue: 0,
				paid: 0
			};
			for (let t of r.invoices) p(t) && e.open++, t.paymentStatus === "overdue" && e.overdue++, t.paymentStatus === "paid" && e.paid++;
			return e;
		}), g = j(() => r.invoices.reduce((e, t) => e + (p(t) ? t.totalCents : 0), 0)), _ = j(() => {
			switch (d.value) {
				case "open": return r.invoices.filter(p);
				case "overdue": return r.invoices.filter((e) => e.paymentStatus === "overdue");
				case "paid": return r.invoices.filter((e) => e.paymentStatus === "paid");
				default: return r.invoices;
			}
		});
		function v(e) {
			return e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e);
		}
		function ee(e) {
			let t = v(e);
			t.setHours(0, 0, 0, 0);
			let n = /* @__PURE__ */ new Date();
			return n.setHours(0, 0, 0, 0), Math.round((t.getTime() - n.getTime()) / _4);
		}
		function b(e) {
			return e ? v(e).toLocaleDateString(void 0, {
				day: "numeric",
				month: "numeric"
			}) : "";
		}
		let x = (e) => e.paymentStatus === "overdue" ? "rw-amt-overdue" : e.paymentStatus === "paid" ? "rw-amt-paid" : "";
		function te(e) {
			if (e.paymentStatus === "paid") return e.paidAt ? y("rechnungswerk", "bezahlt am {date}", { date: b(e.paidAt) }) : y("rechnungswerk", "bezahlt");
			if (!e.dueDate) return "";
			let t = ee(e.dueDate);
			if (e.paymentStatus === "overdue") {
				let e = -t;
				return e === 1 ? y("rechnungswerk", "1 Tag überfällig") : y("rechnungswerk", "{days} Tage überfällig", { days: String(e) });
			}
			return e.paymentStatus === "unpaid" ? t <= 0 ? y("rechnungswerk", "fällig heute") : t === 1 ? y("rechnungswerk", "fällig morgen ({date})", { date: b(e.dueDate) }) : y("rechnungswerk", "fällig in {days} Tagen ({date})", {
				days: String(t),
				date: b(e.dueDate)
			}) : "";
		}
		let ne = (e) => e.paymentStatus === "paid" ? y("rechnungswerk", "Als unbezahlt markieren") : y("rechnungswerk", "Als bezahlt markieren");
		async function S(e) {
			a.value = "";
			try {
				e.paymentStatus === "paid" ? await r.markUnpaid(e.id) : await r.markPaid(e.id);
			} catch (e) {
				a.value = e.message ?? y("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden");
			}
		}
		let C = T(null), w = T("");
		function re() {
			C.value = null;
		}
		async function ie(e) {
			if (!w.value) re();
			else {
				a.value = "";
				try {
					await r.markPaid(e.id, w.value), C.value = null;
				} catch (e) {
					a.value = e.message ?? y("rechnungswerk", "Zahldatum konnte nicht geändert werden");
				}
			}
		}
		let ae = {
			draft: C1,
			committed: Cf,
			cancelled: t0
		}, oe = {
			pending: d0,
			confirmed: o0,
			unknown: g0,
			failed: t0,
			send_failed: x0,
			sending: g0
		}, se = (e) => ae[e] ?? xu, ce = (e) => e ? oe[e] ?? null : null, O = {
			pending: y("rechnungswerk", "An DATEV gesendet – Bestätigung ausstehend"),
			confirmed: y("rechnungswerk", "Von DATEV bestätigt (Beleg angenommen)"),
			unknown: y("rechnungswerk", "DATEV-Antwort prüfen"),
			failed: y("rechnungswerk", "Von DATEV abgelehnt"),
			send_failed: y("rechnungswerk", "Nicht an DATEV gesendet, im Editor nachsenden"),
			sending: y("rechnungswerk", "DATEV-Versand unklar, nach 20 Minuten im Editor erneut senden")
		}, le = (e) => O[e] ?? "", ue = (e) => y("rechnungswerk", uy[e] ?? e), de = (e) => y("rechnungswerk", dy[e] ?? e), fe = (e) => e.relatedNumber ? y("rechnungswerk", "{type} zu Rechnung {number}", {
			type: de(e.invoiceType),
			number: e.relatedNumber
		}) : de(e.invoiceType);
		vr(() => {
			r.fetchAll().catch((e) => {
				a.value = e.message ?? y("rechnungswerk", "Laden fehlgeschlagen");
			}), i.fetch().catch(() => {});
		});
		function pe() {
			t.push({ name: "invoice-new" });
		}
		async function me(e) {
			a.value = "";
			try {
				let n = await r.duplicate(e);
				n.warnings?.includes("DIRECT_DEBIT_RESET_TO_TRANSFER") && tn(y("rechnungswerk", "Die Kopie wird per Überweisung bezahlt: Das Mandat der Vorlage ist nicht mehr verwendbar.")), t.push({
					name: "invoice-detail",
					params: { id: String(n.id) }
				});
			} catch (e) {
				a.value = e.message ?? y("rechnungswerk", "Duplizieren fehlgeschlagen");
			}
		}
		return (e, i) => {
			let o = h("tooltip");
			return Y(), V("div", s2, [
				n("div", c2, [n("h2", null, W(H(y)("rechnungswerk", "Rechnungen")), 1), L(H(J), {
					variant: "primary",
					onClick: pe
				}, {
					icon: M(() => [L(c1, { size: 20 })]),
					default: M(() => [B(" " + W(H(y)("rechnungswerk", "Neue Rechnung")), 1)]),
					_: 1
				})]),
				a.value ? (Y(), R(H($), {
					key: 0,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : q("", !0),
				!H(r).loading && H(r).invoices.length === 0 ? (Y(), R(H(ye), {
					key: 1,
					name: H(y)("rechnungswerk", "Noch keine Rechnungen"),
					description: H(y)("rechnungswerk", "Lege deine erste Rechnung an.")
				}, {
					icon: M(() => [L(xu, { size: 20 })]),
					_: 1
				}, 8, ["name", "description"])) : H(r).invoices.length > 0 ? (Y(), V("div", l2, [n("div", u2, [(Y(), V(F, null, l(u, (e) => n("button", {
					key: e.key,
					class: K(["rw-chip", {
						"rw-chip--active": d.value === e.key,
						"rw-chip--overdue": e.key === "overdue"
					}]),
					onClick: (t) => d.value = e.key
				}, [B(W(H(y)("rechnungswerk", e.label)) + " ", 1), n("span", f2, W(m.value[e.key]), 1)], 10, d2)), 64)), g.value > 0 ? (Y(), V("span", p2, [B(W(H(y)("rechnungswerk", "Offen gesamt:")) + " ", 1), n("strong", null, W(H(i2)(g.value)), 1)])) : q("", !0)]), n("div", m2, [n("table", h2, [n("thead", null, [n("tr", null, [
					n("th", null, [n("span", g2, [B(W(H(y)("rechnungswerk", "Status")) + " ", 1), L(n1, null, {
						default: M(() => [n("div", _2, [
							n("p", v2, W(H(y)("rechnungswerk", "Pro Zeile: links der Rechnungsstatus, rechts (falls vorhanden) der DATEV-Status.")), 1),
							n("div", y2, [
								n("span", b2, W(H(y)("rechnungswerk", "Rechnung")), 1),
								n("span", x2, [L(Cf, {
									size: 16,
									class: "rw-sicon rw-sicon--committed"
								}), B(" " + W(H(y)("rechnungswerk", "Festgeschrieben")), 1)]),
								n("span", S2, [L(C1, {
									size: 16,
									class: "rw-sicon rw-sicon--draft"
								}), B(" " + W(H(y)("rechnungswerk", "Entwurf")), 1)]),
								n("span", C2, [L(t0, {
									size: 16,
									class: "rw-sicon rw-sicon--cancelled"
								}), B(" " + W(H(y)("rechnungswerk", "Storniert")), 1)])
							]),
							c.value ? (Y(), V("div", w2, [
								n("span", T2, W(H(y)("rechnungswerk", "DATEV-Übergabe")), 1),
								n("span", E2, [L(o0, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-confirmed"
								}), B(" " + W(H(y)("rechnungswerk", "bestätigt")), 1)]),
								n("span", e4, [L(d0, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-pending"
								}), B(" " + W(H(y)("rechnungswerk", "gesendet")), 1)]),
								n("span", t4, [L(g0, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-unknown"
								}), B(" " + W(H(y)("rechnungswerk", "Antwort prüfen")), 1)]),
								n("span", n4, [L(x0, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-send_failed"
								}), B(" " + W(H(y)("rechnungswerk", "nicht gesendet")), 1)]),
								n("span", r4, [L(g0, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-sending"
								}), B(" " + W(H(y)("rechnungswerk", "Versand unklar")), 1)])
							])) : q("", !0)
						])]),
						_: 1
					})])]),
					n("th", null, W(H(y)("rechnungswerk", "Nummer")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Datum")), 1),
					n("th", i4, W(H(y)("rechnungswerk", "Brutto")), 1),
					n("th", a4, W(H(y)("rechnungswerk", "Bezahlt")), 1),
					i[2] ||= n("th", { class: "rw-col-actions" }, null, -1)
				])]), n("tbody", null, [(Y(!0), V(F, null, l(_.value, (e) => {
					var r;
					return Y(), V("tr", {
						key: e.id,
						class: K(["rw-row-clickable", { "rw-row--overdue": e.paymentStatus === "overdue" }]),
						onClick: (n) => function(e) {
							t.push({
								name: "invoice-detail",
								params: { id: String(e) }
							});
						}(e.id)
					}, [
						n("td", null, [n("span", s4, [(Y(), R(f(se(e.status)), {
							size: 20,
							class: K(["rw-sicon", `rw-sicon--${e.status}`]),
							title: ue(e.status)
						}, null, 8, ["class", "title"])), c.value && e.datevStatus && ce(e.datevStatus) ? (Y(), R(f(ce(e.datevStatus)), {
							key: 0,
							size: 18,
							class: K(["rw-sicon", `rw-sicon--datev-${e.datevStatus}`]),
							title: le(e.datevStatus)
						}, null, 8, ["class", "title"])) : q("", !0)])]),
						n("td", c4, [
							B(W(e.number ?? H(y)("rechnungswerk", "(Entwurf)")) + " ", 1),
							e.invoiceType === "invoice" ? q("", !0) : X((Y(), V("span", l4, [B(W(de(e.invoiceType)), 1)])), [[o, fe(e)]]),
							L(r1, {
								status: e.directDebit?.status,
								paid: e.paidAt !== null,
								cancelled: e.status === "cancelled"
							}, null, 8, [
								"status",
								"paid",
								"cancelled"
							])
						]),
						n("td", null, W(e.recipientName ?? "—"), 1),
						n("td", null, W((r = e.issueDate ?? e.createdAt) ? new Date(r).toLocaleDateString() : "—"), 1),
						n("td", u4, [n("span", { class: K(x(e)) }, W(H(i2)(e.totalCents)), 3), C.value === e.id ? (Y(), V("div", {
							key: 0,
							class: "rw-paid-edit",
							onClick: i[1] ||= I(() => {}, ["stop"])
						}, [
							X(n("input", {
								"onUpdate:modelValue": i[0] ||= (e) => w.value = e,
								type: "date",
								class: "rw-input rw-paid-input",
								"aria-label": H(y)("rechnungswerk", "Zahldatum"),
								onKeyup: [E((t) => ie(e), ["enter"]), E(re, ["esc"])]
							}, null, 40, d4), [[D, w.value]]),
							L(H(J), {
								variant: "primary",
								"aria-label": H(y)("rechnungswerk", "Zahldatum speichern"),
								title: H(y)("rechnungswerk", "Zahldatum speichern"),
								onClick: I((t) => ie(e), ["stop"])
							}, {
								icon: M(() => [L(lv, { size: 18 })]),
								_: 1
							}, 8, [
								"aria-label",
								"title",
								"onClick"
							]),
							L(H(J), {
								variant: "tertiary",
								"aria-label": H(y)("rechnungswerk", "Abbrechen"),
								title: H(y)("rechnungswerk", "Abbrechen"),
								onClick: I(re, ["stop"])
							}, {
								icon: M(() => [L(mv, { size: 18 })]),
								_: 1
							}, 8, ["aria-label", "title"])
						])) : e.paymentStatus === "paid" ? (Y(), V("button", {
							key: 1,
							type: "button",
							class: "rw-subline rw-subline--editable",
							title: H(y)("rechnungswerk", "Zahldatum ändern"),
							onClick: I((t) => function(e) {
								a.value = "", w.value = function(e) {
									let t = e ? v(e) : /* @__PURE__ */ new Date(), n = String(t.getMonth() + 1).padStart(2, "0"), r = String(t.getDate()).padStart(2, "0");
									return `${t.getFullYear()}-${n}-${r}`;
								}(e.paidAt), C.value = e.id;
							}(e), ["stop"])
						}, W(te(e)), 9, f4)) : te(e) ? (Y(), V("div", {
							key: 2,
							class: K(["rw-subline", { "rw-subline--overdue": e.paymentStatus === "overdue" }])
						}, W(te(e)), 3)) : q("", !0)]),
						n("td", p4, [e.paymentStatus ? (Y(), V("button", {
							key: 0,
							class: K(["rw-paybox", e.paymentStatus === "paid" ? "rw-paybox--paid" : "rw-paybox--open"]),
							"aria-label": ne(e),
							title: e.paymentStatus === "paid" ? e.paidAt ? y("rechnungswerk", "Bezahlt am {date} – klicken, um die Zahlung zurückzunehmen", { date: b(e.paidAt) }) : y("rechnungswerk", "Bezahlt – klicken, um die Zahlung zurückzunehmen") : y("rechnungswerk", "Als bezahlt markieren"),
							onClick: I((t) => S(e), ["stop"])
						}, [(Y(), R(f(e.paymentStatus === "paid" ? iv : E0), { size: 22 }))], 10, m4)) : q("", !0)]),
						n("td", h4, [n("div", g4, [e.invoiceType === "cancellation" ? q("", !0) : (Y(), R(H(J), {
							key: 0,
							variant: "tertiary",
							"aria-label": H(y)("rechnungswerk", "Duplizieren"),
							title: H(y)("rechnungswerk", "Als Vorlage für neue Rechnung duplizieren"),
							onClick: I((t) => me(e.id), ["stop"])
						}, {
							icon: M(() => [L(v1, { size: 20 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						])), e.status === "draft" ? q("", !0) : (Y(), R(H(J), {
							key: 1,
							variant: "tertiary",
							"aria-label": H(y)("rechnungswerk", "PDF herunterladen"),
							title: H(y)("rechnungswerk", "PDF herunterladen"),
							onClick: I((t) => function(e) {
								ey(e);
							}(e.id), ["stop"])
						}, {
							icon: M(() => [L(p1, { size: 20 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						]))])])
					], 10, o4);
				}), 128))])])])])) : q("", !0)
			]);
		};
	}
}), y4 = {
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
}, b4 = ["aria-hidden", "aria-label"], x4 = [
	"fill",
	"width",
	"height"
], S4 = { key: 0 }, C4 = /*#__PURE__*/ Z(y4, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon delete-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", S4, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" }, null, -1)], 8, x4))], 16, b4);
}]]), w4 = {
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
}, T4 = ["aria-hidden", "aria-label"], E4 = [
	"fill",
	"width",
	"height"
], e3 = { key: 0 }, t3 = /*#__PURE__*/ Z(w4, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon send-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", e3, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M2,21L23,12L2,3V10L17,12L2,14V21Z" }, null, -1)], 8, E4))], 16, T4);
}]]), n3 = {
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
}, r3 = ["aria-hidden", "aria-label"], i3 = [
	"fill",
	"width",
	"height"
], a3 = { key: 0 }, o3 = /*#__PURE__*/ Z(n3, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon upload-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", a3, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M9,16V10H5L12,3L19,10H15V16H9M5,20V18H19V20H5Z" }, null, -1)], 8, i3))], 16, r3);
}]]), s3 = {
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
}, c3 = ["aria-hidden", "aria-label"], l3 = [
	"fill",
	"width",
	"height"
], u3 = { key: 0 }, d3 = /*#__PURE__*/ Z(s3, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon eye-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", u3, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z" }, null, -1)], 8, l3))], 16, c3);
}]]), f3 = {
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
}, p3 = ["aria-hidden", "aria-label"], m3 = [
	"fill",
	"width",
	"height"
], h3 = { key: 0 }, g3 = /*#__PURE__*/ Z(f3, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-move-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", h3, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 20.41 4.12 20.8 4.34 21.12C4.41 21.23 4.5 21.33 4.59 21.41C4.95 21.78 5.45 22 6 22H13.53C13 21.42 12.61 20.75 12.35 20H6V4H13V9H18V12C18.7 12 19.37 12.12 20 12.34V8L14 2M18 23L23 18.5L20 15.8L18 14V17H14V20H18V23Z" }, null, -1)], 8, m3))], 16, p3);
}]]), _3 = {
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
}, v3 = ["aria-hidden", "aria-label"], y3 = [
	"fill",
	"width",
	"height"
], b3 = { key: 0 }, x3 = /*#__PURE__*/ Z(_3, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-edit-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", b3, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M10 20H6V4H13V9H18V12.1L20 10.1V8L14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H10V20M20.2 13C20.3 13 20.5 13.1 20.6 13.2L21.9 14.5C22.1 14.7 22.1 15.1 21.9 15.3L20.9 16.3L18.8 14.2L19.8 13.2C19.9 13.1 20 13 20.2 13M20.2 16.9L14.1 23H12V20.9L18.1 14.8L20.2 16.9Z" }, null, -1)], 8, y3))], 16, v3);
}]]), S3 = (e) => Q(`/contacts/search?q=${encodeURIComponent(e)}`), C3 = () => Q("/me"), w3 = { class: "contact-picker" }, T3 = ["value", "placeholder"], E3 = {
	key: 0,
	class: "contact-picker__list"
}, e6 = ["onMousedown"], t6 = {
	key: 0,
	class: "muted"
}, n6 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "ContactPicker",
	props: { modelValue: {} },
	emits: ["update:modelValue", "select"],
	setup(e, { emit: t }) {
		let r = t, i = T([]), a = T(!1), o = null;
		function s(e) {
			r("update:modelValue", e), o && clearTimeout(o), e.trim().length < 2 ? (i.value = [], a.value = !1) : o = setTimeout(async () => {
				try {
					i.value = await S3(e.trim()), a.value = i.value.length > 0;
				} catch {
					i.value = [], a.value = !1;
				}
			}, 300);
		}
		function c() {
			setTimeout(() => {
				a.value = !1;
			}, 150);
		}
		return pt(() => {
			o && clearTimeout(o);
		}), (t, o) => (Y(), V("div", w3, [n("input", {
			value: e.modelValue,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: H(y)("rechnungswerk", "Name eingeben oder Kontakt wählen\xA0…"),
			onInput: o[0] ||= (e) => s(e.target.value),
			onFocus: o[1] ||= (e) => a.value = i.value.length > 0,
			onBlur: c
		}, null, 40, T3), a.value && i.value.length > 0 ? (Y(), V("ul", E3, [(Y(!0), V(F, null, l(i.value, (e, t) => (Y(), V("li", {
			key: t,
			class: "contact-picker__item",
			onMousedown: I((t) => function(e) {
				r("update:modelValue", e.name), r("select", e), a.value = !1, i.value = [];
			}(e), ["prevent"])
		}, [n("strong", null, W(e.name), 1), e.email ? (Y(), V("span", t6, W(e.email), 1)) : q("", !0)], 40, e6))), 128))])) : q("", !0)]));
	}
}), [["__scopeId", "data-v-23f7f625"]]), r6 = null, i6 = () => (r6 === null && (r6 = Q("/countries").catch((e) => {
	throw r6 = null, e;
})), r6), a6 = ["disabled", "title"], o6 = ["value"], s6 = ["value"], c6 = /* @__PURE__ */ U({
	__name: "CountrySelect",
	props: /*@__PURE__*/ Et({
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
		let t = O(e, "modelValue"), n = T([]), r = j(() => {
			let e = n.value.find((e) => e.code === t.value);
			return e ? `${e.label} (${e.code})` : t.value ?? "";
		}), i = j(() => {
			let e = t.value ?? "";
			return e === "" || n.value.length === 0 ? e : n.value.some((t) => t.code === e) ? "" : e;
		});
		return vr(async () => {
			try {
				n.value = await i6();
			} catch {
				n.value = [];
			}
		}), (a, o) => X((Y(), V("select", {
			"onUpdate:modelValue": o[0] ||= (e) => t.value = e,
			class: K(e.selectClass),
			disabled: e.disabled,
			title: r.value
		}, [i.value === "" ? q("", !0) : (Y(), V("option", {
			key: 0,
			value: i.value
		}, W(i.value), 9, o6)), (Y(!0), V(F, null, l(n.value, (e) => (Y(), V("option", {
			key: e.code,
			value: e.code
		}, W(e.label) + " (" + W(e.code) + ")", 9, s6))), 128))], 10, a6)), [[x, t.value]]);
	}
}), l6 = () => Q("/customers"), u6 = (e) => fm("/customers", { data: e }), d6 = (e, t) => pm(`/customers/${e}`, { data: t }), f6 = (e) => hm(`/customers/${e}`), p6 = Ci("customer", () => {
	let e = T([]), t = T(!1);
	function n() {
		e.value.sort((e, t) => e.name.localeCompare(t.name));
	}
	return {
		customers: e,
		loading: t,
		fetchAll: async function() {
			t.value = !0;
			try {
				e.value = await l6();
			} finally {
				t.value = !1;
			}
		},
		create: async function(t) {
			let r = await u6(t);
			return e.value.push(r), n(), r;
		},
		update: async function(t, r) {
			let i = await d6(t, r), a = e.value.findIndex((e) => e.id === t);
			return a >= 0 && (e.value[a] = i), n(), i;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await f6(t);
			} catch (t) {
				throw r && n >= 0 && e.value.splice(n, 0, r), t;
			}
		}
	};
}), m6 = { class: "customer-picker" }, h6 = ["value", "placeholder"], g6 = {
	key: 0,
	class: "customer-picker__list"
}, _6 = ["onMousedown"], v6 = { class: "muted" }, y6 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "CustomerPicker",
	emits: ["select"],
	setup(e, { emit: t }) {
		let r = t, i = p6(), a = T(""), o = T([]), s = T(!1);
		vr(() => {
			i.customers.length === 0 && i.fetchAll().catch((e) => console.error("[rechnungswerk] customer picker:", e));
		});
		function c(e) {
			a.value = e;
			let t = e.trim().toLowerCase();
			t === "" ? (o.value = [], s.value = !1) : (o.value = i.customers.filter((e) => `${e.name} ${e.customerNumber} ${e.city ?? ""} ${e.vatId ?? ""}`.toLowerCase().includes(t)).slice(0, 20), s.value = o.value.length > 0);
		}
		function u() {
			setTimeout(() => {
				s.value = !1;
			}, 150);
		}
		return (e, t) => (Y(), V("div", m6, [n("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: H(y)("rechnungswerk", "Kunde suchen oder anlegen\xA0…"),
			onInput: t[0] ||= (e) => c(e.target.value),
			onFocus: t[1] ||= (e) => s.value = o.value.length > 0,
			onBlur: u
		}, null, 40, h6), s.value && o.value.length > 0 ? (Y(), V("ul", g6, [(Y(!0), V(F, null, l(o.value, (e) => (Y(), V("li", {
			key: e.id,
			class: "customer-picker__item",
			onMousedown: I((t) => function(e) {
				a.value = "", o.value = [], s.value = !1, r("select", e);
			}(e), ["prevent"])
		}, [n("strong", null, W(e.name), 1), n("span", v6, W([
			e.customerNumber,
			[e.postalCode, e.city].filter(Boolean).join(" "),
			e.vatId
		].filter(Boolean).join(" · ")), 1)], 40, _6))), 128))])) : q("", !0)]));
	}
}), [["__scopeId", "data-v-32669ce5"]]), b6 = { class: "product-picker" }, x6 = ["value", "placeholder"], S6 = {
	key: 0,
	class: "product-picker__panel"
}, C6 = { class: "product-picker__head" }, w6 = { class: "product-picker__list" }, T6 = ["onMousedown"], E6 = { class: "muted" }, eb = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "ProductPicker",
	props: { products: {} },
	emits: ["select"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = T(""), o = T([]), s = T(!1), c = null, u = j(() => a.value.trim() === "" ? y("rechnungswerk", "Alle Produkte ({gesamt})", { gesamt: r.products.length }) : y("rechnungswerk", "{treffer} Treffer", { treffer: o.value.length }));
		function d(e) {
			let t = e.trim().toLowerCase();
			return t === "" ? r.products : r.products.filter((e) => `${e.name} ${e.description ?? ""}`.toLowerCase().includes(t));
		}
		function f() {
			c !== null && (clearTimeout(c), c = null), o.value = d(a.value), s.value = o.value.length > 0;
		}
		function p() {
			c = window.setTimeout(() => {
				s.value = !1, c = null;
			}, 150);
		}
		return (e, t) => (Y(), V("div", b6, [n("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: H(y)("rechnungswerk", "Produkt wählen oder suchen\xA0…"),
			onInput: t[0] ||= (e) => function(e) {
				a.value = e, o.value = d(e), s.value = o.value.length > 0;
			}(e.target.value),
			onFocus: f,
			onClick: f,
			onBlur: p
		}, null, 40, x6), s.value && o.value.length > 0 ? (Y(), V("div", S6, [n("div", C6, W(u.value), 1), n("ul", w6, [(Y(!0), V(F, null, l(o.value, (e) => (Y(), V("li", {
			key: e.id,
			class: "product-picker__item",
			onMousedown: I((t) => function(e) {
				a.value = "", o.value = [], s.value = !1, i("select", e);
			}(e), ["prevent"])
		}, [n("strong", null, W(e.name), 1), n("span", E6, W([`${t2(e.defaultPriceE4)} €`, e.defaultUnitLabel || y("rechnungswerk", ay[e.defaultUnitCode])].filter(Boolean).join(" · ")), 1)], 40, T6))), 128))])])) : q("", !0)]));
	}
}), [["__scopeId", "data-v-defbe2a7"]]);
// src/types/editor.ts
function tb(e = 1900) {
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
function nb(e) {
	return {
		productId: e.productId,
		name: e.name,
		description: e.description ?? "",
		quantity: e2(e.quantity),
		unitCode: e.unitCode,
		unitLabel: e.unitLabel ?? "",
		priceInput: t2(e.unitPriceE4),
		taxRateBp: e.taxRateBp
	};
}
// src/utils/invoiceCalc.ts
function rb(e, t) {
	let n = wy(e);
	if (n === null) return 0;
	let r = Math.round(Number(n) * 1e3);
	return Math.round(r * t / 1e5);
}
function ib(e, t = !1, n = 0) {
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
var ab = { class: "rw-table-wrap" }, ob = { class: "rw-table rw-table--positions" }, sb = {
	key: 0,
	class: "rw-col-actions"
}, cb = { class: "num" }, lb = { class: "num" }, ub = { class: "num" }, db = { class: "rw-sum" }, fb = { key: 0 }, pb = { class: "rw-pos-main" }, mb = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], hb = { class: "num" }, gb = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], _b = ["onUpdate:modelValue", "disabled"], vb = ["value"], yb = { class: "num" }, bb = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], xb = { class: "num" }, Sb = ["onUpdate:modelValue", "disabled"], Cb = ["value"], wb = { class: "rw-sum" }, Tb = {
	key: 0,
	class: "num"
}, Eb = {
	key: 0,
	class: "rw-pos-desc"
}, e8 = ["colspan"], t8 = { class: "rw-sub-row" }, n8 = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder",
	"title"
], r8 = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], i8 = { key: 0 }, a8 = ["colspan"], o8 = {
	key: 1,
	class: "rw-toolbar"
}, s8 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "InvoiceItemsTable",
	props: /*@__PURE__*/ Et({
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
		let t = O(e, "items"), r = Sy(), i = e, a = j(() => t.value.some((e) => e.taxRateBp === 0)), o = (e) => rb(e.quantity, n2(e.priceInput));
		w(() => i.smallBusiness, (e) => {
			if (e) for (let e of t.value) e.taxRateBp = 0;
		}, { immediate: !0 });
		let s = hs();
		function c() {
			s.push({ name: "products" });
		}
		function u() {
			var e;
			let n = t.value.length - 1;
			return n >= 0 && (e = t.value[n]).name.trim() === "" && e.description.trim() === "" ? n : -1;
		}
		function d() {
			u() === -1 && t.value.push(tb(i.smallBusiness ? 0 : i.defaultTaxRateBp ?? 1900));
		}
		function f(e) {
			let n = function(e, t) {
				return {
					productId: e.id,
					name: e.name,
					description: e.description ?? "",
					quantity: "1",
					unitCode: e.defaultUnitCode,
					unitLabel: e.defaultUnitLabel ?? "",
					priceInput: t2(e.defaultPriceE4),
					taxRateBp: t ? 0 : e.defaultTaxRateBp
				};
			}(e, i.smallBusiness ?? !1), r = u();
			r === -1 ? t.value.push(n) : t.value.splice(r, 1, n);
		}
		return (i, s) => (Y(), V("div", null, [
			n("div", ab, [n("table", ob, [
				n("colgroup", null, [
					s[0] ||= n("col", null, null, -1),
					s[1] ||= n("col", { class: "rw-col-qty" }, null, -1),
					s[2] ||= n("col", { class: "rw-col-unit" }, null, -1),
					s[3] ||= n("col", { class: "rw-col-price" }, null, -1),
					s[4] ||= n("col", { class: "rw-col-tax" }, null, -1),
					s[5] ||= n("col", { class: "rw-col-sum" }, null, -1),
					e.readonly ? q("", !0) : (Y(), V("col", sb))
				]),
				n("thead", null, [n("tr", null, [
					n("th", null, W(H(y)("rechnungswerk", "Bezeichnung")), 1),
					n("th", cb, W(H(y)("rechnungswerk", "Menge")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Einheit")), 1),
					n("th", lb, W(H(y)("rechnungswerk", "Einzelpreis (€)")), 1),
					n("th", ub, W(H(y)("rechnungswerk", "USt")), 1),
					n("th", db, W(H(y)("rechnungswerk", "Summe netto")), 1),
					e.readonly ? q("", !0) : (Y(), V("th", fb))
				])]),
				n("tbody", null, [(Y(!0), V(F, null, l(t.value, (i, a) => (Y(), V(F, { key: a }, [n("tr", pb, [
					n("td", null, [X(n("input", {
						"onUpdate:modelValue": (e) => i.name = e,
						class: "rw-input",
						type: "text",
						readonly: e.readonly,
						placeholder: H(y)("rechnungswerk", "Leistung")
					}, null, 8, mb), [[D, i.name]])]),
					n("td", hb, [X(n("input", {
						"onUpdate:modelValue": (e) => i.quantity = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => function(e) {
							let t = wy(e.quantity);
							t !== null && (e.quantity = Ey(t));
						}(i)
					}, null, 40, gb), [[D, i.quantity]])]),
					n("td", null, [X(n("select", {
						"onUpdate:modelValue": (e) => i.unitCode = e,
						class: "rw-input",
						disabled: e.readonly
					}, [(Y(!0), V(F, null, l(H(iy), (e) => (Y(), V("option", {
						key: e,
						value: e
					}, W(H(y)("rechnungswerk", H(ay)[e])), 9, vb))), 128))], 8, _b), [[x, i.unitCode]])]),
					n("td", yb, [X(n("input", {
						"onUpdate:modelValue": (e) => i.priceInput = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => function(e) {
							Ty(e.priceInput) !== null && (e.priceInput = t2(n2(e.priceInput)));
						}(i)
					}, null, 40, bb), [[D, i.priceInput]])]),
					n("td", xb, [X(n("select", {
						"onUpdate:modelValue": (e) => i.taxRateBp = e,
						class: "rw-input",
						disabled: e.readonly || e.smallBusiness
					}, [(Y(!0), V(F, null, l(H(r).rateOptions(i.taxRateBp), (e) => (Y(), V("option", {
						key: e.rateBp,
						value: e.rateBp
					}, W(e.rateBp === 0 ? H(y)("rechnungswerk", "0 % (Nullsteuersatz)") : H(a2)(e.rateBp)), 9, Cb))), 128))], 8, Sb), [[
						x,
						i.taxRateBp,
						void 0,
						{ number: !0 }
					]])]),
					n("td", wb, W(H(i2)(o(i))), 1),
					e.readonly ? q("", !0) : (Y(), V("td", Tb, [L(H(J), {
						variant: "tertiary",
						"aria-label": H(y)("rechnungswerk", "Position entfernen"),
						onClick: (e) => function(e) {
							t.value.splice(e, 1);
						}(a)
					}, {
						icon: M(() => [L(C4, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])]))
				]), !e.readonly || i.description || i.unitLabel ? (Y(), V("tr", Eb, [n("td", { colspan: e.readonly ? 6 : 7 }, [n("div", t8, [!e.readonly || i.unitLabel ? X((Y(), V("input", {
					key: 0,
					"onUpdate:modelValue": (e) => i.unitLabel = e,
					class: "rw-input rw-input--sub rw-unit-label",
					type: "text",
					maxlength: "64",
					readonly: e.readonly,
					placeholder: H(y)("rechnungswerk", "eigene Einheit"),
					title: H(y)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF; in der E-Rechnung wird die Einheit generisch (Stück) abgebildet.")
				}, null, 8, n8)), [[D, i.unitLabel]]) : q("", !0), !e.readonly || i.description ? X((Y(), V("input", {
					key: 1,
					"onUpdate:modelValue": (e) => i.description = e,
					class: "rw-input rw-input--sub rw-desc",
					type: "text",
					readonly: e.readonly,
					placeholder: H(y)("rechnungswerk", "Beschreibung (optional)")
				}, null, 8, r8)), [[D, i.description]]) : q("", !0)])], 8, e8)])) : q("", !0)], 64))), 128)), t.value.length === 0 ? (Y(), V("tr", i8, [n("td", {
					colspan: e.readonly ? 6 : 7,
					class: "rw-muted empty-row"
				}, W(H(y)("rechnungswerk", "Noch keine Positionen.")), 9, a8)])) : q("", !0)])
			])]),
			!e.readonly && !e.smallBusiness && !e.specialTaxCase && a.value ? (Y(), R(H($), {
				key: 0,
				type: "info",
				text: H(y)("rechnungswerk", "0 % ist der Nullsteuersatz (z. B. Photovoltaik nach § 12 Abs. 3 UStG). Für steuerfreie Umsätze den Steuerfall „Steuerfrei im Inland“ wählen.")
			}, null, 8, ["text"])) : q("", !0),
			e.readonly ? q("", !0) : (Y(), V("div", o8, [L(H(J), { onClick: d }, {
				icon: M(() => [L(c1, { size: 20 })]),
				default: M(() => [B(" " + W(H(y)("rechnungswerk", "Position hinzufügen")), 1)]),
				_: 1
			}), e.products.length > 0 ? (Y(), R(eb, {
				key: 0,
				products: e.products,
				onSelect: f
			}, null, 8, ["products"])) : (Y(), R(H(J), {
				key: 1,
				variant: "tertiary",
				onClick: c
			}, {
				icon: M(() => [L(ld, { size: 20 })]),
				default: M(() => [B(" " + W(H(y)("rechnungswerk", "Noch keine Produkte angelegt")), 1)]),
				_: 1
			}))]))
		]));
	}
}), [["__scopeId", "data-v-7006ffdd"]]), c8 = { class: "confirm-dialog" }, l8 = { class: "confirm-dialog__message" }, u8 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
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
		return (t, r) => (Y(), R(H(bn), {
			open: e.open,
			name: e.name,
			"onUpdate:open": i
		}, {
			actions: M(() => [L(H(J), {
				variant: "secondary",
				onClick: r[0] ||= (e) => t.$emit("close")
			}, {
				default: M(() => [B(W(e.cancelLabel || H(y)("rechnungswerk", "Abbrechen")), 1)]),
				_: 1
			}), L(H(J), {
				variant: e.destructive ? "error" : "primary",
				onClick: r[1] ||= (e) => t.$emit("confirm")
			}, {
				default: M(() => [B(W(e.confirmLabel || H(y)("rechnungswerk", "Bestätigen")), 1)]),
				_: 1
			}, 8, ["variant"])]),
			default: M(() => [n("div", c8, [n("p", l8, W(e.message), 1), mr(t.$slots, "default", {}, void 0, !0)])]),
			_: 3
		}, 8, ["open", "name"]));
	}
}), [["__scopeId", "data-v-aa305e87"]]), d8 = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"aria-valuenow"
], f8 = ["height", "width"], p8 = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], m8 = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], h8 = {
	key: 1,
	class: "progress-bar-container"
}, g8 = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"value"
], _8 = {
	key: 0,
	"aria-hidden": "true",
	class: "progress-bar__value"
}, v8 = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-grid-baseline")), y8 = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-clickable-area")), b8 = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--clickable-area-small")), x8 = /* @__PURE__ */ Ct(/* @__PURE__ */ U({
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
		Ee((e) => ({
			v737c16c0: e.color,
			v0630ed12: a.value
		}));
		let t = e, r = j(() => Math.max(0, Math.min(100, t.value)) / 100), i = j(() => typeof t.size == "number" ? Math.round(t.size) : t.type === "circular" ? t.size === "medium" ? y8 : b8 : t.size === "medium" ? 1.5 * v8 : v8), a = j(() => `${i.value}px`), o = j(() => Math.max(v8, i.value / y8 * v8)), s = j(() => i.value / 2), c = j(() => i.value / 2 - o.value), l = j(() => c.value * 2 * Math.PI);
		return (t, a) => e.type === "circular" ? (Y(), V("span", {
			key: 0,
			class: K(["progress-bar progress-bar--circular", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			"aria-valuenow": e.value,
			role: "progressbar"
		}, [(Y(), V("svg", {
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
		}, null, 8, p8), n("circle", {
			stroke: "var(--color-background-darker)",
			fill: "transparent",
			"stroke-dasharray": `${(1 - r.value) * l.value} ${r.value * l.value}`,
			"stroke-dashoffset": (.25 - r.value) * l.value,
			"stroke-width": o.value,
			r: c.value,
			cx: s.value,
			cy: s.value
		}, null, 8, m8)], 8, f8))], 10, d8)) : (Y(), V("div", h8, [n("progress", {
			class: K(["progress-bar progress-bar--linear vue", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			value: e.value,
			max: "100"
		}, null, 10, g8), e.showValue ? (Y(), V("span", _8, W(e.value) + "%", 1)) : q("", !0)]));
	}
}), [["__scopeId", "data-v-461c5031"]]), S8 = {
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
}, C8 = ["aria-hidden", "aria-label"], w8 = [
	"fill",
	"width",
	"height"
], T8 = { key: 0 }, E8 = /*#__PURE__*/ Z(S8, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon paperclip-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", T8, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M16.5,6V17.5A4,4 0 0,1 12.5,21.5A4,4 0 0,1 8.5,17.5V5A2.5,2.5 0 0,1 11,2.5A2.5,2.5 0 0,1 13.5,5V15.5A1,1 0 0,1 12.5,16.5A1,1 0 0,1 11.5,15.5V6H10V15.5A2.5,2.5 0 0,0 12.5,18A2.5,2.5 0 0,0 15,15.5V5A4,4 0 0,0 11,1A4,4 0 0,0 7,5V17.5A5.5,5.5 0 0,0 12.5,23A5.5,5.5 0 0,0 18,17.5V6H16.5Z" }, null, -1)], 8, w8))], 16, C8);
}]]);
// src/api/attachments.ts
function ex(e, t) {
	return `/${{
		invoice: "invoices",
		quote: "quotes",
		recurring: "recurring"
	}[e]}/${t}/attachments`;
}
var tx = (e, t) => Q(ex(e, t)), nx = (e, t, n, r) => gm(ex(e, t), n, r), rx = (e, t, n) => hm(`${ex(e, t)}?name=${encodeURIComponent(n)}`), ix = [
	"B",
	"kB",
	"MB",
	"GB",
	"TB"
];
function ax(e) {
	if (!Number.isFinite(e) || e <= 0) return `0 ${ix[0]}`;
	let t = e, n = 0;
	for (; t >= 1024 && n < ix.length - 1;) t /= 1024, n++;
	return `${new Intl.NumberFormat(fe(), { maximumFractionDigits: n === 0 ? 0 : 1 }).format(t)} ${ix[n]}`;
}
// src/stores/attachmentStore.ts
function ox(e, t) {
	return `${e}:${t}`;
}
function sx(e, t) {
	return e.name.localeCompare(t.name);
}
function cx(e) {
	let t = e?.message;
	return t !== void 0 && t !== "" ? t : y("rechnungswerk", "Der Vorgang ist fehlgeschlagen.");
}
var lx = Ci("attachments", () => {
	let e = T({}), t = T(null), n = T({}), r = T({}), i = T({});
	return {
		byDocument: e,
		limits: t,
		uploads: n,
		errors: r,
		attachmentsFor: function(t, n) {
			return e.value[ox(t, n)] ?? [];
		},
		errorsFor: function(e, t) {
			return r.value[ox(e, t)] ?? "";
		},
		isLoading: function(e, t) {
			return i.value[ox(e, t)] === !0;
		},
		isUploading: function(e, t) {
			return (n.value[ox(e, t)] ?? []).length > 0;
		},
		pendingUploadsFor: function(e, t) {
			return n.value[ox(e, t)] ?? [];
		},
		load: async function(n, a) {
			let o = ox(n, a);
			i.value[o] = !0;
			try {
				let i = await tx(n, a);
				e.value[o] = [...i.attachments].sort(sx), t.value = i.limits, delete r.value[o];
			} catch (e) {
				r.value[o] = cx(e);
			} finally {
				i.value[o] = !1;
			}
		},
		upload: async function(i, a, o) {
			let s = ox(i, a);
			for (let c of o) {
				let o = c.name.includes(".") ? c.name.split(".").pop().toLowerCase() : "";
				if (t.value !== null && !t.value.extensions.includes(o)) {
					r.value[s] = y("rechnungswerk", "Dieser Dateityp ist nicht erlaubt.");
					continue;
				}
				if (t.value !== null && c.size > t.value.maxFileSize) {
					r.value[s] = y("rechnungswerk", "Die Datei überschreitet die Grenze von {size}.", { size: ax(t.value.maxFileSize) });
					continue;
				}
				n.value[s] = [...n.value[s] ?? [], {
					fileName: c.name,
					progress: 0
				}];
				let l = n.value[s][n.value[s].length - 1];
				try {
					let t = await nx(i, a, c, (e) => {
						l.progress = e;
					});
					e.value[s] = [...e.value[s] ?? [], t].sort(sx), delete r.value[s];
				} catch (e) {
					let t = e;
					r.value[s] = t.status === 413 ? y("rechnungswerk", "Die Datei überschreitet die Grenze des Servers.") : cx(e);
				} finally {
					n.value[s] = n.value[s].filter((e) => e !== l);
				}
			}
		},
		remove: async function(t, n, i) {
			let a = ox(t, n);
			try {
				await rx(t, n, i), e.value[a] = (e.value[a] ?? []).filter((e) => e.name !== i), delete r.value[a];
			} catch (e) {
				r.value[a] = cx(e);
			}
		}
	};
}), ux = { class: "attachments" }, dx = {
	key: 1,
	class: "attachments__list"
}, fx = { class: "attachments__name" }, px = { class: "attachments__size" }, mx = {
	key: 2,
	class: "attachments__hint"
}, hx = {
	key: 3,
	class: "attachments__pending"
}, gx = { class: "attachments__name" }, _x = {
	key: 5,
	class: "attachments__limits"
}, vx = ["accept"], yx = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "DocumentAttachments",
	props: {
		kind: {},
		documentId: {},
		readonly: { type: Boolean }
	},
	setup(e) {
		let t = e, r = lx(), i = T(null), a = j(() => r.attachmentsFor(t.kind, t.documentId)), o = j(() => r.pendingUploadsFor(t.kind, t.documentId)), s = j(() => r.errorsFor(t.kind, t.documentId)), c = j(() => r.isLoading(t.kind, t.documentId)), u = j(() => (r.limits?.extensions ?? []).map((e) => `.${e}`).join(","));
		w(() => t.documentId, () => {
			r.load(t.kind, t.documentId);
		}, { immediate: !0 });
		function d() {
			i.value?.click();
		}
		function f(e) {
			let n = e.target, i = Array.from(n.files ?? []);
			n.value = "", i.length > 0 && r.upload(t.kind, t.documentId, i);
		}
		return (p, m) => (Y(), V("div", ux, [
			c.value ? (Y(), R(H(xe), {
				key: 0,
				size: 22
			})) : a.value.length > 0 ? (Y(), V("ul", dx, [(Y(!0), V(F, null, l(a.value, (i) => (Y(), V("li", {
				key: i.name,
				class: "attachments__item"
			}, [
				n("span", fx, W(i.name), 1),
				n("span", px, W(H(ax)(i.size)), 1),
				e.readonly ? q("", !0) : (Y(), R(H(J), {
					key: 0,
					variant: "tertiary",
					"aria-label": H(y)("rechnungswerk", "Anhang {name} entfernen", { name: i.name }),
					onClick: (e) => function(e) {
						r.remove(t.kind, t.documentId, e);
					}(i.name)
				}, {
					icon: M(() => [L(C4, { size: 20 })]),
					_: 1
				}, 8, ["aria-label", "onClick"]))
			]))), 128))])) : s.value ? q("", !0) : (Y(), V("p", mx, W(H(y)("rechnungswerk", "Noch keine Anhänge. Sie werden bei jedem Kundenversand als zusätzliche Dateien mitgesendet.")), 1)),
			o.value.length > 0 ? (Y(), V("div", hx, [(Y(!0), V(F, null, l(o.value, (e) => (Y(), V("div", {
				key: e.fileName,
				class: "attachments__pending-row"
			}, [n("span", gx, W(e.fileName), 1), L(H(x8), {
				value: e.progress,
				size: 8
			}, null, 8, ["value"])]))), 128))])) : q("", !0),
			s.value ? (Y(), R(H($), {
				key: 4,
				type: "error",
				text: s.value
			}, null, 8, ["text"])) : q("", !0),
			!e.readonly && H(r).limits !== null ? (Y(), V("p", _x, W(H(y)("rechnungswerk", "Je Beleg höchstens {count} Anhänge, zusammen {total}; pro Datei maximal {size}.", {
				count: H(r).limits.maxCount,
				total: H(ax)(H(r).limits.maxTotalSize),
				size: H(ax)(H(r).limits.maxFileSize)
			})), 1)) : q("", !0),
			e.readonly ? q("", !0) : (Y(), R(H(J), {
				key: 6,
				variant: "secondary",
				onClick: d
			}, {
				icon: M(() => [L(E8, { size: 20 })]),
				default: M(() => [B(" " + W(H(y)("rechnungswerk", "Datei hinzufügen")), 1)]),
				_: 1
			})),
			n("input", {
				ref_key: "fileInput",
				ref: i,
				type: "file",
				multiple: "",
				class: "attachments__file-input",
				accept: u.value,
				onChange: f
			}, null, 40, vx)
		]));
	}
}), [["__scopeId", "data-v-23d048aa"]]), bx = {
	invoice: "Rechnung",
	quote: "Angebot",
	cancellation: "Stornorechnung",
	recurring_template: "Serienvorlage"
}, xx = {
	invoice: "Ihre Rechnung",
	quote: "Ihr Angebot",
	cancellation: "Ihre Stornorechnung",
	recurring_template: "Ihre Serienvorlage"
};
function Sx(e, t) {
	let n = (t ?? "").trim();
	return n === "" ? xx[e] : `${bx[e]} ${n}`;
}
var Cx = Sx("invoice", "{rechnungsnummer}"), wx = { class: "send-modal" }, Tx = { class: "send-modal__hint" }, Ex = { class: "field" }, e5 = { class: "field" }, t5 = { class: "field" }, n5 = {
	key: 0,
	class: "attachments-block"
}, r5 = { class: "attachments-block__label" }, i5 = { class: "actions" }, a5 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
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
		let r = e, i = lx(), a = j(() => r.kind === "quote"), o = j(() => a.value ? "quote" : "invoice"), s = j(() => r.invoice?.id ?? null), c = j(() => s.value === null ? 0 : i.attachmentsFor(o.value, s.value).length), l = j(() => s.value !== null && i.isUploading(o.value, s.value)), u = j(() => a.value ? y("rechnungswerk", "Angebot an Kunde senden") : y("rechnungswerk", "Rechnung an Kunde senden")), d = j(() => c.value === 1 ? a.value ? y("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu 1 weiterer Anhang.") : y("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu 1 weiterer Anhang.") : c.value > 1 ? a.value ? y("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : y("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : a.value ? y("rechnungswerk", "Das Angebot wird als PDF angehängt.") : y("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt.")), f = t, p = T(null), m = Tn({
			to: "",
			subject: "",
			body: ""
		}), h = j(() => /\S+@\S+\.\S+/.test(m.to.trim()) && m.subject.trim() !== "");
		w(() => r.open, (e) => {
			if (!e) return;
			let t = r.invoice;
			m.to = t?.recipientEmail ?? "", m.subject = Sx(t?.invoiceType ?? (a.value ? "quote" : "invoice"), t?.number), m.body = r.defaultBody, gn(() => p.value?.focus());
		}, { immediate: !0 });
		function g() {
			h.value && f("send", {
				to: m.to.trim(),
				subject: m.subject.trim(),
				body: m.body
			});
		}
		return (t, r) => e.open ? (Y(), R(H(_r), {
			key: 0,
			name: u.value,
			onKeydown: r[4] ||= E((e) => H(bm)(e, () => t.$emit("close")), ["esc"]),
			onClose: r[5] ||= (e) => t.$emit("close")
		}, {
			default: M(() => [n("div", wx, [
				n("h2", null, W(u.value), 1),
				n("p", Tx, W(d.value), 1),
				n("label", Ex, [n("span", null, W(H(y)("rechnungswerk", "Empfänger-E-Mail")) + " *", 1), X(n("input", {
					ref_key: "toInput",
					ref: p,
					"onUpdate:modelValue": r[0] ||= (e) => m.to = e,
					class: "input",
					type: "email"
				}, null, 512), [[D, m.to]])]),
				n("label", e5, [n("span", null, W(H(y)("rechnungswerk", "Betreff")) + " *", 1), X(n("input", {
					"onUpdate:modelValue": r[1] ||= (e) => m.subject = e,
					class: "input",
					type: "text"
				}, null, 512), [[D, m.subject]])]),
				n("label", t5, [n("span", null, W(H(y)("rechnungswerk", "Nachricht")), 1), X(n("textarea", {
					"onUpdate:modelValue": r[2] ||= (e) => m.body = e,
					class: "input",
					rows: "6"
				}, null, 512), [[D, m.body]])]),
				s.value === null ? q("", !0) : (Y(), V("div", n5, [n("span", r5, W(H(y)("rechnungswerk", "Anhänge für den Kundenversand")), 1), L(yx, {
					kind: o.value,
					documentId: s.value
				}, null, 8, ["kind", "documentId"])])),
				n("div", i5, [L(H(J), { onClick: r[3] ||= (e) => t.$emit("close") }, {
					default: M(() => [B(W(H(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(H(J), {
					variant: "primary",
					disabled: e.saving || !h.value || l.value,
					onClick: g
				}, {
					icon: M(() => [L(t3, { size: 20 })]),
					default: M(() => [B(" " + W(H(y)("rechnungswerk", "Senden")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : q("", !0);
	}
}), [["__scopeId", "data-v-dc9c3951"]]), o5 = { class: "rw-form-row" }, s5 = { class: "rw-field" }, c5 = ["value", "disabled"], l5 = { value: "draft" }, u5 = { value: "commit" }, d5 = { value: "commit_send" }, f5 = { class: "rw-form-row" }, p5 = { class: "rw-field" }, m5 = ["value", "readonly"], h5 = { class: "rw-form-row" }, g5 = { class: "rw-field" }, _5 = ["value", "readonly"], v5 = { class: "rw-hint" }, y5 = { class: "rw-hint" }, b5 = /* @__PURE__ */ U({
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
			r.mode === "commit_send" ? y("rechnungswerk", "Zu jedem Termin wird die Rechnung ohne weitere Prüfung festgeschrieben und an den Kunden gesendet.") : y("rechnungswerk", "Zu jedem Termin wird die Rechnung ohne weitere Prüfung festgeschrieben."),
			y("rechnungswerk", "Sie erhält ihre endgültige Nummer und kann danach nur noch storniert werden."),
			...r.datev ? [y("rechnungswerk", "Sie wird automatisch an DATEV übergeben.")] : [],
			y("rechnungswerk", "Nachgeholte Termine bleiben Entwürfe.")
		].join(" "));
		return (t, o) => (Y(), V("div", null, [
			n("div", o5, [n("label", s5, [n("span", null, W(H(y)("rechnungswerk", "Zum Termin")), 1), n("select", {
				class: "rw-input",
				"data-test": "recurring-mode",
				value: e.mode,
				disabled: e.readonly,
				onChange: o[0] ||= (e) => function(e) {
					i("update:mode", e), e === "commit_send" && (r.mailSubject?.trim() || i("update:mailSubject", r.defaultSubject), r.mailBody?.trim() || i("update:mailBody", r.defaultBody));
				}(e.target.value)
			}, [
				n("option", l5, W(H(y)("rechnungswerk", "Nur Entwurf anlegen")), 1),
				n("option", u5, W(H(y)("rechnungswerk", "Rechnung festschreiben")), 1),
				n("option", d5, W(H(y)("rechnungswerk", "Rechnung festschreiben und an den Kunden senden")), 1)
			], 40, c5)])]),
			e.mode === "draft" ? (Y(), R(H($), {
				key: 0,
				type: "info",
				text: H(y)("rechnungswerk", "Zu jedem Termin entsteht automatisch ein Rechnungsentwurf. Eine Person prüft ihn und schreibt ihn fest.")
			}, null, 8, ["text"])) : (Y(), R(H($), {
				key: 1,
				type: "warning",
				text: a.value
			}, null, 8, ["text"])),
			e.mode === "commit_send" ? (Y(), V(F, { key: 2 }, [
				e.recipientEmail.trim() === "" ? (Y(), R(H($), {
					key: 0,
					type: "error",
					text: H(y)("rechnungswerk", "Zum automatischen Senden fehlt die E-Mail-Adresse des Empfängers.")
				}, null, 8, ["text"])) : q("", !0),
				n("div", f5, [n("label", p5, [n("span", null, W(H(y)("rechnungswerk", "Betreff der E-Mail")), 1), n("input", {
					class: "rw-input",
					type: "text",
					maxlength: "255",
					"data-test": "recurring-mail-subject",
					value: e.mailSubject ?? "",
					readonly: e.readonly,
					onInput: o[1] ||= (e) => i("update:mailSubject", e.target.value)
				}, null, 40, m5)])]),
				n("div", h5, [n("label", g5, [n("span", null, W(H(y)("rechnungswerk", "Nachricht")), 1), n("textarea", {
					class: "rw-input",
					rows: "6",
					maxlength: "10000",
					"data-test": "recurring-mail-body",
					value: e.mailBody ?? "",
					readonly: e.readonly,
					onInput: o[2] ||= (e) => i("update:mailBody", e.target.value)
				}, null, 40, _5)])]),
				n("p", v5, W(H(y)("rechnungswerk", "Bei einem verknüpften Kunden geht die E-Mail an die Adresse, die am Termin im Kundenstamm steht.")), 1),
				n("p", y5, W(H(y)("rechnungswerk", "Platzhalter wie im Zeitplan, dazu {placeholder}. Bleibt ein Feld leer, gilt der Wortlaut des Versanddialogs.", { placeholder: "{rechnungsnummer}" })), 1)
			], 64)) : q("", !0)
		]));
	}
}), x5 = (e) => Q(`/mandates?customerId=${encodeURIComponent(String(e))}`), S5 = async (e, t = "") => {
	let n = (e) => {
		let n = new URLSearchParams({
			...e,
			status: "active",
			limit: "500"
		});
		return t.trim() !== "" && n.set("q", t.trim()), Q(`/mandates?${n.toString()}`);
	};
	return (await Promise.all([...e === null ? [] : [n({ customerId: String(e) })], n({ withoutCustomer: "1" })])).flat().filter((e) => e.status === "active");
}, C5 = (e) => fm(`/mandates/${e}/revoke`, {}), w5 = { class: "rw-payment-method" }, T5 = {
	key: 0,
	class: "rw-payment-method__frozen"
}, E5 = { class: "rw-payment-method__status" }, e7 = { class: "rw-form-row" }, t7 = { class: "rw-field" }, n7 = ["value"], r7 = ["value"], i7 = {
	key: 0,
	class: "rw-field"
}, a7 = ["value"], o7 = { value: "" }, s7 = ["value"], c7 = {
	key: 0,
	class: "rw-field rw-payment-method__search"
}, l7 = {
	key: 1,
	class: "rw-hint rw-payment-method__warn"
}, u7 = {
	key: 2,
	class: "rw-hint rw-payment-method__warn"
}, d7 = {
	key: 3,
	class: "rw-hint"
}, f7 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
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
		let r = e, i = t, a = T([]), o = T(!1), s = T(!1), c = T(""), u = T(!1), d = !1, f = 0, p, m = j(() => __() || r.method === "sepa_dd" ? [
			"transfer",
			"cash",
			"sepa_dd"
		] : ["transfer", "cash"]);
		function h(e) {
			return e === "sepa_dd" ? y("rechnungswerk", "SEPA-Lastschrift") : e === "cash" ? y("rechnungswerk", "Bargeld") : y("rechnungswerk", "Überweisung");
		}
		function g(e) {
			if (i("update:method", e), e !== "sepa_dd") {
				i("update:mandateId", null);
				return;
			}
			d = !0, i("update:discountTerms", "");
			let t = Number.parseInt(String(r.paymentTermDays), 10);
			(Number.isNaN(t) || t < r.prenoticeDays) && i("update:paymentTermDays", r.prenoticeDays);
		}
		async function _() {
			if (r.readonly || r.method !== "sepa_dd") return;
			let e = ++f, t;
			o.value = !1;
			try {
				t = await S5(r.customerId, c.value);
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
			t !== void 0 && e[1] !== t[1] && (d = !0), _();
		}, { immediate: !0 }), w(c, (e) => {
			e.trim() !== "" && (u.value = !0), clearTimeout(p), p = setTimeout(_, 300);
		}), vt(() => clearTimeout(p)), (t, r) => {
			var d;
			return Y(), V("div", w5, [e.readonly ? (Y(), V("p", T5, [
				n("span", null, W(H(y)("rechnungswerk", "Zahlungsart")) + ": " + W(h(e.method)), 1),
				e.method === "sepa_dd" && e.directDebit ? (Y(), V(F, { key: 0 }, [r[4] ||= n("br", null, null, -1), B(" " + W(H(y)("rechnungswerk", "Mandat {reference}, Konto {iban}, Gläubiger-ID {creditor}", {
					reference: e.directDebit.mandateReference ?? "—",
					iban: e.directDebit.ibanMasked ?? "—",
					creditor: e.directDebit.creditorId ?? "—"
				})), 1)], 64)) : q("", !0),
				e.method === "sepa_dd" && e.directDebit?.status ? (Y(), V(F, { key: 1 }, [
					r[5] ||= n("br", null, null, -1),
					n("span", E5, W((d = e.directDebit.status) === "scheduled" ? y("rechnungswerk", "In einer offenen Sammeldatei eingeplant") : d === "submitted" ? y("rechnungswerk", "Bei der Bank eingereicht") : y("rechnungswerk", "Zurückgegeben (Rücklastschrift)")), 1),
					e.canRecordReturn && e.directDebit.status === "submitted" ? (Y(), R(H(J), {
						key: 0,
						class: "rw-return",
						variant: "tertiary",
						onClick: r[0] ||= (e) => i("recordReturn")
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Als Rücklastschrift erfassen")), 1)]),
						_: 1
					})) : q("", !0)
				], 64)) : q("", !0)
			])) : (Y(), V(F, { key: 1 }, [
				n("div", e7, [n("label", t7, [n("span", null, W(H(y)("rechnungswerk", "Zahlungsart")), 1), n("select", {
					class: "rw-input",
					value: e.method,
					onChange: r[1] ||= (e) => g(e.target.value)
				}, [(Y(!0), V(F, null, l(m.value, (e) => (Y(), V("option", {
					key: e,
					value: e
				}, W(h(e)), 9, r7))), 128))], 40, n7)]), e.method === "sepa_dd" ? (Y(), V("label", i7, [n("span", null, W(H(y)("rechnungswerk", "Mandat")), 1), n("select", {
					class: "rw-input",
					value: e.mandateId ?? "",
					onChange: r[2] ||= (e) => function(e) {
						i("update:mandateId", e === "" ? null : Number(e));
					}(e.target.value)
				}, [n("option", o7, W(H(y)("rechnungswerk", "— Mandat wählen —")), 1), (Y(!0), V(F, null, l(a.value, (e) => (Y(), V("option", {
					key: e.id,
					value: e.id
				}, W(function(e) {
					let t = e.scheme === "B2B" ? y("rechnungswerk", "Firmenlastschrift") : y("rechnungswerk", "Basislastschrift");
					return `${e.reference} · ${e.accountHolder} · ${e.ibanMasked} · ${t}`;
				}(e)), 9, s7))), 128))], 40, a7)])) : q("", !0)]),
				e.method === "sepa_dd" && (e.customerId === null || u.value || a.value.length >= H(500)) ? (Y(), V("label", c7, [n("span", null, W(H(y)("rechnungswerk", "Mandat suchen (Referenz oder Kontoinhaber)")), 1), X(n("input", {
					"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
					class: "rw-input",
					type: "search",
					maxlength: "70"
				}, null, 512), [[D, c.value]])])) : q("", !0),
				e.method === "sepa_dd" && s.value ? (Y(), V("p", l7, W(H(y)("rechnungswerk", "Die Mandate konnten nicht geladen werden. Die bisherige Auswahl bleibt erhalten.")), 1)) : e.method === "sepa_dd" && o.value && a.value.length === 0 ? (Y(), V("p", u7, W(H(y)("rechnungswerk", "Kein verwendbares Mandat für diesen Empfänger. Mandate kommen über die Schnittstelle herein.")), 1)) : q("", !0),
				e.method === "sepa_dd" ? (Y(), V("p", d7, W(H(y)("rechnungswerk", "Die Rechnung kündigt den Einzug an; eingezogen wird am Fälligkeitstag. Er muss mindestens {days} Tage nach dem Rechnungsdatum liegen.", { days: e.prenoticeDays })), 1)) : q("", !0)
			], 64))]);
		};
	}
}), [["__scopeId", "data-v-3131a6fc"]]), p7 = { class: "rw-field rw-return-field" }, m7 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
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
			let e = y("rechnungswerk", "Die Lastschrift für Rechnung {number} ist zurückgekommen? Die Rechnung wird wieder fällig, ein erfasster Zahlungseingang wird zurückgenommen. Das Mandat wird nicht verändert.", { number: r.number ?? "" });
			return r.sequenceType === "OOFF" || r.sequenceType === "FNAL" ? e + " " + y("rechnungswerk", "Es war ein einmaliger oder letztmaliger Einzug: Ein erneuter Einzug ist nicht möglich, es bleiben eine Überweisung durch den Kunden oder der Storno.") : e;
		});
		return (t, r) => (Y(), R(u8, {
			open: e.open,
			name: H(y)("rechnungswerk", "Rücklastschrift erfassen"),
			message: o.value,
			confirmLabel: H(y)("rechnungswerk", "Erfassen"),
			onClose: r[1] ||= (e) => i("close"),
			onConfirm: r[2] ||= (e) => i("confirm", a.value)
		}, {
			default: M(() => [n("label", p7, [n("span", null, W(H(y)("rechnungswerk", "Grund (optional, z. B. Rückgabecode der Bank)")), 1), X(n("input", {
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
}), [["__scopeId", "data-v-c5195574"]]), h7 = (e = "") => Q("/direct-debits/due" + (e === "" ? "" : `?until=${encodeURIComponent(e)}`)), g7 = () => Q("/sepa-batches"), _7 = (e) => Q(`/sepa-batches/${e}`), v7 = (e, t) => fm("/sepa-batches", { data: {
	invoiceIds: e,
	scheme: t
} }), y7 = (e) => fm(`/sepa-batches/${e}/submit`, {}), b7 = (e) => fm(`/sepa-batches/${e}/discard`, {}), x7 = (e) => {
	let t = document.createElement("a");
	t.href = um(`/sepa-batches/${e}/xml`), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, S7 = (e, t) => fm(`/invoices/${e}/debit-return`, { data: { reason: t.trim() === "" ? null : t.trim() } });
// src/utils/debitReturn.ts
async function C7(e, t, n) {
	let r = await S7(e, n), i = t ?? `#${e}`;
	return r.cancelled ? y("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist storniert; ein erfasster Zahlungseingang bleibt stehen.", { number: i }) : r.paymentCleared ? y("rechnungswerk", "Rücklastschrift für {number} erfasst; der Zahlungseingang ist zurückgenommen. Die Rechnung ist wieder fällig.", { number: i }) : y("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist wieder fällig.", { number: i });
}
// src/utils/sendNotice.ts
function w7(e, t, n) {
	return e ? n === 1 ? y("rechnungswerk", "Angebot mit 1 Anhang an {to} gesendet.", { to: t }) : n > 1 ? y("rechnungswerk", "Angebot mit {count} Anhängen an {to} gesendet.", {
		to: t,
		count: n
	}) : y("rechnungswerk", "Angebot an {to} gesendet.", { to: t }) : n === 1 ? y("rechnungswerk", "Rechnung mit 1 Anhang an {to} gesendet.", { to: t }) : n > 1 ? y("rechnungswerk", "Rechnung mit {count} Anhängen an {to} gesendet.", {
		to: t,
		count: n
	}) : y("rechnungswerk", "Rechnung an {to} gesendet.", { to: t });
}
var T7 = /* @__PURE__ */ new Set([
	"",
	"send_failed",
	"unknown"
]);
function E7(e, t = Date.now()) {
	return e.status !== "committed" || e.invoiceType === "quote" || !e.hasUploadMail ? !1 : e.datevStatus === "sending" ? function(e, t) {
		let n = e ? Date.parse(e) : NaN;
		return Number.isNaN(n) || t - n > 12e5;
	}(e.datevStatusAt ?? null, t) : T7.has(e.datevStatus ?? "");
}
// src/api/audit.ts
var e9 = (e, t) => Q(`/audit/documents/${e}?type=${encodeURIComponent(t)}`), t9 = (e, t, n) => Q(`/audit?number=${encodeURIComponent(e)}&limit=${t}&offset=${n}`);
// src/utils/auditLabels.ts
function n9(e) {
	switch (e) {
		case "create": return y("rechnungswerk", "Angelegt");
		case "update": return y("rechnungswerk", "Geändert");
		case "delete": return y("rechnungswerk", "Gelöscht");
		case "recurring_pause": return y("rechnungswerk", "Serie angehalten");
		case "recurring_create": return y("rechnungswerk", "Rechnung aus Serie angelegt");
		case "recurring_automatic": return y("rechnungswerk", "Automatische Verarbeitung durch die Serie");
		case "recurring_takeover": return y("rechnungswerk", "Serie übernommen");
		case "recurring_resume": return y("rechnungswerk", "Serie fortgesetzt");
		case "recurring_end": return y("rechnungswerk", "Serie beendet");
		case "commit": return y("rechnungswerk", "Festgeschrieben");
		case "send": return y("rechnungswerk", "Versendet");
		case "pay": return y("rechnungswerk", "Als bezahlt markiert");
		case "unpay": return y("rechnungswerk", "Als unbezahlt markiert");
		case "cancel": return y("rechnungswerk", "Storniert");
		case "cancel_document": return y("rechnungswerk", "Als Storno angelegt");
		case "duplicate": return y("rechnungswerk", "Als Kopie angelegt");
		case "revise": return y("rechnungswerk", "Als Überarbeitung angelegt");
		case "accept": return y("rechnungswerk", "Als angenommen markiert");
		case "reject": return y("rechnungswerk", "Als abgelehnt markiert");
		case "convert": return y("rechnungswerk", "In Rechnung übernommen");
		case "convert_document": return y("rechnungswerk", "Aus Angebot angelegt");
		case "supersede": return y("rechnungswerk", "Durch Überarbeitung ersetzt");
		case "datev_send": return y("rechnungswerk", "An DATEV gesendet");
		case "datev_send_failed": return y("rechnungswerk", "DATEV-Versand fehlgeschlagen");
		case "datev_confirm": return y("rechnungswerk", "Von DATEV bestätigt");
		case "datev_unknown": return y("rechnungswerk", "DATEV-Antwort prüfen");
		case "debit_scheduled": return y("rechnungswerk", "In Lastschrift-Sammeldatei eingeplant");
		case "debit_submitted": return y("rechnungswerk", "Lastschrift bei der Bank eingereicht");
		case "debit_discarded": return y("rechnungswerk", "Lastschrift-Sammeldatei verworfen");
		case "debit_returned": return y("rechnungswerk", "Rücklastschrift erfasst");
		default: return e;
	}
}
function r9(e) {
	let t = e.userDisplayName ?? y("rechnungswerk", "System");
	if (e.apiKeyId === null) return t;
	let n = e.apiKeyName ?? `#${e.apiKeyId}`;
	return y("rechnungswerk", "{person} über API-Schlüssel „{key}“", {
		person: t,
		key: n
	}, void 0, { escape: !1 });
}
function i9(e) {
	return e.documentNumber ? e.documentNumber : e.documentType === "recurring" ? y("rechnungswerk", "Serie {id}", { id: e.documentId }) : e.documentType === "recurring_template" ? y("rechnungswerk", "Serienvorlage {id}", { id: e.documentId }) : e.documentType === "quote" ? y("rechnungswerk", "Angebotsentwurf {id}", { id: e.documentId }) : y("rechnungswerk", "Rechnungsentwurf {id}", { id: e.documentId });
}
function a9(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(fe(), {
		dateStyle: "short",
		timeStyle: "short"
	});
}
// src/components/AuditTrail.vue?vue&type=script&setup=true&lang.ts
var o9 = { class: "rw-audit-trail" }, s9 = {
	key: 1,
	class: "rw-hint"
}, c9 = {
	key: 2,
	class: "rw-audit-trail__list"
}, l9 = { class: "rw-audit-trail__time" }, u9 = { class: "rw-audit-trail__action" }, d9 = { class: "rw-muted" }, f9 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "AuditTrail",
	props: {
		documentId: {},
		documentType: {},
		refreshKey: {}
	},
	setup(e) {
		let t = e, r = T([]), i = T(!1), a = T(""), o = 0;
		return w(() => [
			t.documentId,
			t.documentType,
			t.refreshKey
		], async function() {
			let e = ++o;
			a.value = "";
			try {
				let n = await e9(t.documentId, t.documentType);
				e === o && (r.value = n);
			} catch {
				e === o && (a.value = y("rechnungswerk", "Der Verlauf konnte nicht geladen werden."));
			} finally {
				e === o && (i.value = !0);
			}
		}, { immediate: !0 }), (e, t) => (Y(), V("div", o9, [a.value ? (Y(), R(H($), {
			key: 0,
			type: "error",
			text: a.value
		}, null, 8, ["text"])) : i.value && r.value.length === 0 ? (Y(), V("p", s9, W(H(y)("rechnungswerk", "Noch keine Einträge. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1)) : (Y(), V("ul", c9, [(Y(!0), V(F, null, l(r.value, (e) => (Y(), V("li", {
			key: e.id,
			class: "rw-audit-trail__item"
		}, [
			n("span", l9, W(H(a9)(e.createdAt)), 1),
			n("span", u9, W(H(n9)(e.action)), 1),
			n("span", d9, W(H(r9)(e)), 1)
		]))), 128))]))]));
	}
}), [["__scopeId", "data-v-841678e1"]]), p9 = () => Q("/quotes"), m9 = (e) => Q(`/quotes/${e}`), h9 = (e) => fm("/quotes", { data: e }), g9 = (e, t) => pm(`/quotes/${e}`, { data: t }), _9 = (e) => hm(`/quotes/${e}`), v9 = (e) => fm(`/quotes/${e}/commit`, {}), y9 = (e) => fm(`/quotes/${e}/accept`, {}), b9 = (e) => fm(`/quotes/${e}/reject`, {}), x9 = (e) => fm(`/quotes/${e}/convert`, {}), S9 = (e) => fm(`/quotes/${e}/revise`, {}), C9 = (e) => um(`/quotes/${e}/pdf`), w9 = (e) => um(`/quotes/${e}/preview`) + "?t=" + Date.now(), T9 = (e) => {
	let t = document.createElement("a");
	t.href = C9(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, E9 = (e, t) => fm(`/quotes/${e}/send`, t), eS = Ci("quote", () => {
	let e = T([]), t = T(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await p9();
		} finally {
			t.value = !1;
		}
	}
	return {
		quotes: e,
		loading: t,
		fetchAll: n,
		get: (e) => m9(e),
		create: async function(e) {
			let t = await h9(e);
			return await n(), t;
		},
		update: async function(e, t) {
			let r = await g9(e, t);
			return await n(), r;
		},
		remove: async function(t) {
			await _9(t), e.value = e.value.filter((e) => e.id !== t);
		},
		commit: async function(e) {
			let t = await v9(e);
			return await n(), t;
		},
		accept: async function(e) {
			let t = await y9(e);
			return await n(), t;
		},
		reject: async function(e) {
			let t = await b9(e);
			return await n(), t;
		},
		convert: async function(e) {
			let t = await x9(e);
			return await n(), t;
		},
		revise: async function(e) {
			let t = await S9(e);
			return await n(), t;
		}
	};
}), tS = (e = {}) => {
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
	return Q(`/recurring${t.size > 0 ? `?${t.toString()}` : ""}`);
}, nS = (e) => Q(`/recurring/${e}`), rS = (e, t) => fm("/recurring", { data: e }, t ? { headers: { "Idempotency-Key": t } } : void 0), iS = (e, t) => pm(`/recurring/${e}`, { data: t }), aS = (e) => hm(`/recurring/${e}`), oS = (e) => fm(`/recurring/${e}/pause`, {}), sS = (e, t) => fm(`/recurring/${e}/resume`, { data: { catchUp: t } }), cS = (e) => fm(`/recurring/${e}/end`, {}), lS = (e) => Q(`/recurring/${e}/preview`), uS = (e, t = {}) => {
	let n = new URLSearchParams();
	for (let e of ["limit", "offset"]) {
		let r = t[e];
		r != null && n.set(e, String(r));
	}
	return Q(`/recurring/${e}/runs${n.size > 0 ? `?${n.toString()}` : ""}`);
}, dS = Ci("recurring", () => {
	let e = T([]), t = T(!1);
	function n(t) {
		let n = e.value.findIndex((e) => e.id === t.id);
		n === -1 ? e.value.push(t) : e.value[n] = {
			openFailure: e.value[n].openFailure,
			...t
		};
	}
	return {
		series: e,
		loading: t,
		fetchAll: async function(n = {}) {
			let r = n.limit ?? 100, i = n.offset ?? 0, a = [];
			t.value = !0;
			try {
				for (;;) {
					let e = await tS({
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
		},
		get: (e) => nS(e),
		create: async function(e) {
			let t = await rS(e);
			return n(t), t;
		},
		update: async function(e, t) {
			let r = await iS(e, t);
			return n(r), r;
		},
		remove: async function(t) {
			await aS(t), e.value = e.value.filter((e) => e.id !== t);
		},
		pause: async function(e) {
			let t = await oS(e);
			return n(t), t;
		},
		resume: async function(e, t) {
			let r = await sS(e, t);
			return n(r), r;
		},
		end: async function(e) {
			let t = await cS(e);
			return n(t), t;
		},
		preview: (e) => lS(e),
		runs: (e, t = {}) => uS(e, t)
	};
}), fS = () => Q("/products"), pS = (e) => fm("/products", { data: e }), mS = (e, t) => pm(`/products/${e}`, { data: t }), hS = (e) => hm(`/products/${e}`), gS = Ci("product", () => {
	let e = T([]), t = T(!1);
	return {
		products: e,
		loading: t,
		fetchAll: async function() {
			t.value = !0;
			try {
				e.value = await fS();
			} finally {
				t.value = !1;
			}
		},
		create: async function(t) {
			let n = await pS(t);
			return e.value.push(n), e.value.sort((e, t) => e.name.localeCompare(t.name)), n;
		},
		update: async function(t, n) {
			let r = await mS(t, n), i = e.value.findIndex((e) => e.id === t);
			return i >= 0 && (e.value[i] = r), e.value.sort((e, t) => e.name.localeCompare(t.name)), r;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await hS(t);
			} catch (t) {
				throw r && n >= 0 && e.value.splice(n, 0, r), t;
			}
		}
	};
}), _S = () => Q("/text-snippets"), vS = (e) => fm("/text-snippets", { data: e }), yS = (e, t) => pm(`/text-snippets/${e}`, { data: t }), bS = (e) => hm(`/text-snippets/${e}`);
// src/stores/textSnippetStore.ts
function xS(e) {
	e.sort((e, t) => e.docType.localeCompare(t.docType) || e.slot.localeCompare(t.slot) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
}
var SS = Ci("textSnippet", () => {
	let e = T([]), t = T(!1), n = T(!1);
	async function r() {
		t.value = !0;
		try {
			e.value = await _S(), n.value = !0;
		} finally {
			t.value = !1;
		}
	}
	function i(t) {
		if (t.isDefault) for (let n of e.value) n.id !== t.id && n.docType === t.docType && n.slot === t.slot && (n.isDefault = !1);
	}
	return {
		snippets: e,
		loading: t,
		loaded: n,
		fetchAll: r,
		ensureLoaded: async function() {
			!n.value && !t.value && await r();
		},
		create: async function(t) {
			let n = await vS(t);
			return e.value.push(n), i(n), xS(e.value), n;
		},
		update: async function(t, n) {
			let r = await yS(t, n), a = e.value.findIndex((e) => e.id === t);
			return a >= 0 && (e.value[a] = r), i(r), xS(e.value), r;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await bS(t);
			} catch (t) {
				throw r && n >= 0 && e.value.splice(n, 0, r), t;
			}
		},
		forSlot: function(t, n) {
			return e.value.filter((e) => e.docType === t && e.slot === n).sort((e, t) => Number(t.isDefault) - Number(e.isDefault) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
		},
		defaultContent: function(t, n) {
			return e.value.find((e) => e.docType === t && e.slot === n && e.isDefault)?.content ?? "";
		}
	};
}), CS = () => Q("/me/contact"), wS = (e) => mm("/me/contact", { data: e });
// src/utils/recurring.ts
function TS(e, t, n, r = null, i = !1) {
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
function ES(e) {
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
function eC(e) {
	return e ? new Intl.DateTimeFormat(fe(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		timeZone: "UTC"
	}).format(/* @__PURE__ */ new Date(e + "T00:00:00Z")) : "—";
}
function tC(e) {
	return new Intl.DateTimeFormat(fe(), {
		dateStyle: "short",
		timeStyle: "short"
	}).format(/* @__PURE__ */ new Date(e * 1e3));
}
// src/views/InvoiceEditorView.vue?vue&type=script&setup=true&lang.ts
var nC = { class: "rw-view rw-view--narrow" }, rC = { class: "rw-editor-head" }, iC = {
	key: 0,
	class: "rw-status-group"
}, aC = { class: "rw-status-tag" }, oC = {
	key: 0,
	class: "rw-pill"
}, sC = {
	key: 1,
	class: "rw-pill"
}, cC = ["title"], lC = {
	key: 7,
	class: "rw-section"
}, uC = { class: "rw-form-row" }, dC = { class: "rw-field invoice-no" }, fC = ["value"], pC = { class: "rw-field" }, mC = ["readonly"], hC = { class: "rw-field" }, gC = ["readonly"], _C = { class: "rw-hint" }, vC = ["open"], yC = { class: "rw-form-row" }, bC = { class: "rw-field" }, xC = ["readonly"], SC = { class: "rw-field" }, CC = ["readonly"], wC = {
	key: 0,
	class: "rw-field"
}, TC = ["readonly", "placeholder"], EC = {
	key: 1,
	class: "rw-field",
	"aria-hidden": "true"
}, ew = { class: "rw-form-row" }, tw = { class: "rw-field" }, nw = ["readonly"], rw = { class: "rw-field" }, iw = ["readonly"], aw = {
	key: 8,
	class: "rw-section rw-recurring-schedule"
}, ow = { class: "rw-form-row" }, sw = { class: "rw-field" }, cw = ["readonly"], lw = { class: "rw-form-row" }, uw = { class: "rw-field" }, dw = ["disabled"], fw = { value: 1 }, pw = { value: 3 }, mw = { value: 6 }, hw = { value: 12 }, gw = { class: "rw-field" }, _w = ["readonly", "disabled"], vw = { class: "rw-field" }, yw = ["readonly", "disabled"], bw = { class: "rw-form-row" }, xw = { class: "rw-field" }, Sw = ["disabled"], Cw = { value: "advance" }, ww = { value: "arrears" }, Tw = { class: "rw-field" }, Ew = ["disabled"], eT = { value: "calendar" }, tT = { value: "from_run" }, nT = { class: "rw-field" }, rT = ["disabled"], iT = { value: "none" }, aT = { value: "count" }, oT = { value: "date" }, sT = {
	key: 0,
	class: "rw-form-row"
}, cT = { class: "rw-field" }, lT = ["readonly"], uT = {
	key: 1,
	class: "rw-form-row"
}, dT = { class: "rw-field" }, fT = ["readonly"], pT = { class: "rw-hint" }, mT = {
	key: 3,
	class: "rw-recurring-preview"
}, hT = {
	key: 4,
	class: "rw-hint"
}, gT = {
	key: 9,
	class: "rw-section"
}, _T = {
	key: 10,
	class: "rw-section"
}, vT = {
	key: 1,
	class: "rw-hint"
}, yT = {
	key: 2,
	class: "rw-table-wrap"
}, bT = { class: "rw-table" }, xT = { class: "num" }, ST = { "data-test": "recurring-run-status" }, CT = { key: 1 }, wT = { class: "num" }, TT = { class: "rw-section" }, ET = {
	key: 0,
	class: "rw-form-row"
}, eE = { class: "rw-field" }, tE = { class: "rw-hint" }, nE = { class: "rw-form-row" }, rE = { class: "rw-field" }, iE = ["value"], aE = { class: "rw-field" }, oE = ["readonly"], sE = { class: "rw-form-row" }, cE = { class: "rw-field" }, lE = ["readonly"], uE = { class: "rw-hint" }, dE = { class: "rw-form-row" }, fE = { class: "rw-field" }, pE = ["readonly"], mE = { class: "rw-field rw-field--narrow" }, hE = ["readonly"], gE = { class: "rw-field" }, _E = ["readonly"], vE = { class: "rw-field rw-field--country" }, yE = { class: "rw-form-row" }, bE = { class: "rw-field" }, xE = ["readonly"], SE = { class: "rw-field" }, CE = ["readonly"], wE = { class: "rw-field" }, TE = ["readonly"], EE = { class: "rw-form-row" }, eD = { class: "rw-field" }, tD = ["readonly"], nD = { class: "rw-field" }, rD = ["readonly"], iD = { class: "rw-section" }, aD = { class: "rw-form-row" }, oD = { class: "rw-field" }, sD = ["readonly"], cD = { class: "rw-field" }, lD = ["readonly"], uD = { class: "rw-field" }, dD = ["readonly"], fD = { class: "rw-hint" }, pD = { class: "rw-section" }, mD = { class: "rw-section-head" }, hD = { class: "rw-field" }, gD = ["readonly", "placeholder"], _D = { class: "rw-section" }, vD = { class: "rw-section" }, yD = { class: "rw-taxsums" }, bD = { class: "rw-taxsums__fields" }, xD = { class: "rw-form-row" }, SD = { class: "rw-field" }, CD = ["disabled"], wD = { value: "" }, TD = { value: "reverse_charge" }, ED = { value: "intra_community" }, eO = { value: "export" }, tO = { value: "exempt_domestic" }, nO = {
	key: 0,
	class: "rw-form-row"
}, rO = { class: "rw-field" }, iO = ["disabled"], aO = { class: "rw-form-row" }, oO = { class: "rw-field" }, sO = ["readonly", "placeholder"], cO = { class: "rw-totals" }, lO = { class: "rw-kpi-card" }, uO = { class: "rw-kpi-row" }, dO = {
	key: 0,
	class: "rw-kpi-row"
}, fO = {
	key: 1,
	class: "rw-kpi-row rw-kpi-row--muted"
}, pO = { class: "rw-kpi-row rw-kpi-row--grand" }, mO = {
	key: 11,
	class: "rw-section"
}, hO = { class: "rw-form-row" }, gO = { class: "rw-field payterm-days" }, _O = ["readonly"], vO = { class: "rw-field" }, yO = ["value"], bO = {
	key: 0,
	class: "rw-field"
}, xO = ["readonly", "placeholder"], SO = {
	key: 12,
	class: "rw-section"
}, CO = { class: "rw-form-row" }, wO = { class: "rw-field payterm-days" }, TO = ["readonly"], EO = { class: "rw-field rw-checkbox-field" }, ek = { class: "rw-checkbox-row" }, tk = ["disabled"], nk = { class: "rw-hint" }, rk = { class: "rw-section" }, ik = { class: "rw-section-head" }, ak = { class: "rw-field" }, ok = ["readonly", "placeholder"], sk = {
	key: 13,
	class: "rw-section"
}, ck = [
	"onUpdate:modelValue",
	"readonly",
	"aria-label"
], lk = { class: "rw-hint" }, uk = { class: "rw-section" }, dk = { class: "rw-hint" }, fk = {
	key: 2,
	class: "rw-hint"
}, pk = {
	key: 14,
	class: "rw-section"
}, mk = { class: "rw-action-bar" }, hk = { class: "rw-resume-choice" }, gk = ["src", "title"], _k = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "InvoiceEditorView",
	props: { id: {} },
	setup(e) {
		let t = e, r = gs(), i = hs(), a = ry(), o = eS(), s = dS(), c = gS(), u = Sy(), d = SS(), p = j(() => typeof r.name == "string" && r.name.startsWith("quote")), g = j(() => typeof r.name == "string" && r.name.startsWith("recurring")), _ = j(() => p.value ? o : a), v = j(() => p.value ? "quote" : "invoice"), ee = j(() => d.forSlot(v.value, "opening")), b = j(() => d.forSlot(v.value, "closing")), te = j(() => g.value ? "recurring" : p.value ? "quotes" : "invoices"), ne = j(() => g.value ? "recurring-detail" : p.value ? "quote-detail" : "invoice-detail"), S = T(null), C = T(null), re = T([]), E = T([]), ie = T(!1), ae = T([]), oe = T(null), se = T(""), ce = () => ({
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
		}), O = Tn(ce()), le = T(!1), ue = T(0);
		w(S, () => {
			ue.value++;
		});
		let de = T([tb()]), fe = T([]), pe = T(""), me = T(""), k = T(!1), ge = T(!1), A = T(!1), _e = T(!1), ve = T(!1), ye = T(""), N = T(null), xe = g_(), Ce = T(!1), we = null, Te = null, Ee = T(!1), et = T([]), tt = () => ({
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
		}), P = Tn(tt()), nt = [
			"reverse_charge",
			"intra_community",
			"export",
			"exempt_domestic"
		], rt = j(() => (u.settings?.smallBusiness ?? !1) || nt.includes(P.specialTaxCase));
		w(() => P.specialTaxCase, (e) => {
			if (e === "exempt_domestic" && P.taxExemptionReason.trim() === "") {
				let e = (u.settings?.exemptDomesticReasonDefault ?? "").trim();
				e !== "" && (P.taxExemptionReason = e);
			}
		});
		let at = j(() => {
			let e = Number.parseInt(String(P.paymentTermDays), 10);
			if (Number.isNaN(e)) return "";
			let t = (e) => /* @__PURE__ */ new Date(`${e}T12:00:00`);
			if (S.value?.dueDate) return t(S.value.dueDate).toLocaleDateString();
			let n = S.value?.issueDate ? t(S.value.issueDate) : /* @__PURE__ */ new Date();
			return n.setDate(n.getDate() + e), n.toLocaleDateString();
		}), ot = j(() => xe.info?.canEdit === !0), st = j(() => g.value && !y_()), ct = j(() => E.value.length > 0), I = j(() => g.value ? !ot.value || st.value || C.value?.status === "ended" : S.value !== null && S.value.status !== "draft"), lt = j(() => !I.value && P.paymentMethod === "sepa_dd" && et.value.includes("PAYMENT_TERM_BELOW_PRENOTICE")), ut = {
			draft: C1,
			committed: Cf,
			cancelled: t0
		}, dt = {
			pending: d0,
			confirmed: o0,
			unknown: g0,
			failed: t0,
			send_failed: x0,
			sending: g0
		}, ft = (e) => ut[e] ?? C1, pt = (e) => dt[e] ?? g0, mt = j(() => g.value && C.value ? {
			active: y("rechnungswerk", "Aktiv"),
			paused: y("rechnungswerk", "Angehalten"),
			ended: y("rechnungswerk", "Beendet")
		}[C.value.status] : S.value ? p.value && S.value.quoteStatus ? y("rechnungswerk", fy[S.value.quoteStatus] ?? S.value.status) : y("rechnungswerk", uy[S.value.status]) : ""), ht = j(() => S.value ? y("rechnungswerk", dy[S.value.invoiceType]) : ""), gt = j(() => {
			let e = {
				pending: y("rechnungswerk", "DATEV: gesendet"),
				confirmed: y("rechnungswerk", "DATEV: bestätigt"),
				failed: y("rechnungswerk", "DATEV: abgelehnt"),
				unknown: y("rechnungswerk", "DATEV: Antwort prüfen"),
				send_failed: y("rechnungswerk", "DATEV: nicht gesendet"),
				sending: y("rechnungswerk", "DATEV: Versand unklar")
			}, t = S.value?.datevStatus;
			return t ? e[t] ?? "" : "";
		}), _t = T(Date.now()), yt = window.setInterval(() => {
			_t.value = Date.now();
		}, 3e4), bt = j(() => S.value ? E7({
			status: S.value.status,
			invoiceType: S.value.invoiceType,
			datevStatus: S.value.datevStatus,
			datevStatusAt: S.value.datevStatusAt,
			hasUploadMail: !!(u.settings?.datevUploadMail ?? "").trim()
		}, _t.value) : !1), xt = j(() => S.value ? S.value.relatedNumber ? y("rechnungswerk", "{type} zu Rechnung {number}", {
			type: ht.value,
			number: S.value.relatedNumber
		}) : ht.value : ""), Ct = j(() => {
			let e = u.settings;
			return !p.value && !g.value && !!e && !e.vatId?.trim() && !e.registerNumber?.trim();
		}), wt = j(() => !!u.settings?.datevAutoSend && !!u.settings.datevUploadMail), Tt = j(() => {
			if (p.value) return y("rechnungswerk", "Das Angebot erhält seine endgültige Nummer und ist danach unveränderbar.");
			let e = y("rechnungswerk", "Die Rechnung erhält ihre endgültige Nummer und kann danach nur noch storniert werden.");
			return wt.value ? e + " " + y("rechnungswerk", "Sie wird automatisch an DATEV übergeben.") : e;
		});
		function Et(e, t) {
			return [e.trim() === "" ? p.value ? "Guten Tag,\n\nanbei erhalten Sie unser Angebot als PDF." : "Guten Tag,\n\nanbei erhalten Sie Ihre Rechnung als E-Rechnung (ZUGFeRD-PDF)." : e.trim(), t.trim()].filter((e) => e !== "").join("\n\n");
		}
		let en = j(() => Et(S.value?.greeting ?? d.defaultContent(v.value, "opening"), S.value?.extraText ?? d.defaultContent(v.value, "closing"))), tn = T(null), nn = j(() => tn.value?.openFailure === "commit_failed" ? y("rechnungswerk", "Das automatische Festschreiben ist gescheitert. Schreibe die Rechnung von Hand fest; falls etwas fehlt, siehst du dabei den Grund.") : tn.value?.errorCode === "RECURRING_SEND_UNCLEAR" ? y("rechnungswerk", "Der automatische Versand brach ab. Ob die E-Mail hinausging, ist unklar. Bitte prüfe das, bevor du die Rechnung erneut sendest.") : y("rechnungswerk", "Diese Rechnung wurde nicht automatisch an den Kunden gesendet. Bitte sende sie von Hand.")), rn = j(() => g.value ? C.value?.name?.trim() || se.value.trim() || y("rechnungswerk", "Neue Serie") : S.value ? S.value.number ?? y("rechnungswerk", "Entwurf") : p.value ? y("rechnungswerk", "Neues Angebot") : y("rechnungswerk", "Neue Rechnung")), an = j(() => {
			if (P.roundingAdjustmentCents === "") return 0;
			let e = Number(P.roundingAdjustmentCents), t = Math.round(e * 100);
			return Number.isSafeInteger(t) ? t : 0;
		}), on = j(() => Math.abs(an.value) > 99), z = j(() => ib(de.value.map((e) => ({
			taxRateBp: e.taxRateBp,
			lineTotalCents: rb(e.quantity, n2(e.priceInput))
		})), rt.value, an.value)), sn = j(() => z.value.taxBreakdown.reduce((e, t) => e + t.taxCents, 0)), cn = 0;
		vr(async () => {
			let e = ++cn;
			try {
				if (await Promise.all([
					c.fetchAll(),
					u.fetch(),
					d.ensureLoaded()
				]), e !== cn) return;
				t.id ? await mn(Number(t.id), e) : await pn(e);
			} catch (e) {
				si(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}), w(() => [r.name, t.id], async ([, e]) => {
			let t = ++cn;
			try {
				if (!e) ln(), await pn(t);
				else {
					let n = g.value ? C.value?.id : S.value?.id, r = S.value !== null && (S.value.invoiceType === "quote" !== p.value || g.value && S.value.invoiceType !== "recurring_template" || !g.value && S.value.invoiceType === "recurring_template");
					(n !== Number(e) || r) && (ln(), await mn(Number(e), t));
				}
			} catch (e) {
				si(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function ln() {
			S.value = null, C.value = null, re.value = [], ie.value = !1, E.value = [], ae.value = [], oe.value = null, se.value = "", Object.assign(O, ce()), le.value = !1, Te = null, de.value = [tb()], fe.value = [], pe.value = "", me.value = "", _e.value = !1, ve.value = !1, ye.value = "", N.value = null, Ce.value = !1, Object.assign(P, tt()), we = null, Ee.value = !1, et.value = [], tn.value = null;
		}
		function un(e) {
			P.customerId = e.customerId ?? null, P.recipientName = e.recipientName ?? "", P.recipientEmail = e.recipientEmail ?? "", P.recipientAddressAddition = e.recipientAddressAddition ?? "", P.recipientAddress = e.recipientAddress ?? "", P.recipientPostalCode = e.recipientPostalCode ?? "", P.recipientCity = e.recipientCity ?? "", P.recipientCountry = e.recipientCountry ?? "DE", P.recipientVatId = e.recipientVatId ?? "", P.supplierNumber = e.supplierNumber ?? "", P.recipientCustomerNumber = e.recipientCustomerNumber ?? "", P.recipientContactId = e.recipientContactId ?? "", P.recipientContactPerson = e.recipientContactPerson ?? "", P.recipientPhone = e.recipientPhone ?? "", P.sellerContactPerson = e.sellerContactPerson ?? "", P.sellerContactPhone = e.sellerContactPhone ?? "", P.sellerContactEmail = e.sellerContactEmail ?? "", P.performancePeriodStart = e.performancePeriodStart ?? e.performanceDate ?? "", P.performancePeriodEnd = e.performancePeriodEnd ?? "", P.referenceNumber = e.referenceNumber ?? "", P.orderNumber = e.orderNumber ?? "", P.buyerReference = e.buyerReference ?? "", P.contractNumber = e.contractNumber ?? "", P.projectReference = e.projectReference ?? "", Ce.value = [
				P.referenceNumber,
				P.orderNumber,
				p.value ? "" : P.buyerReference,
				P.contractNumber,
				P.projectReference
			].some((e) => e.trim() !== ""), fe.value = [...e.notes ?? []], P.specialTaxCase = e.specialTaxCase ?? "", P.taxExemptionReason = e.taxExemptionReason ?? "", P.greeting = e.greeting ?? "", P.extraText = e.extraText ?? "", P.paymentTermDays = e.paymentTermDays ?? "", P.paymentMethod = e.paymentMethod ?? "transfer", P.mandateId = e.mandateId ?? null, P.roundingAdjustmentCents = e.roundingAdjustmentCents ? (e.roundingAdjustmentCents / 100).toFixed(2) : "", P.discountTerms = e.discountTerms ?? "", P.validUntil = e.validUntil ?? "", P.offerFreeform = e.offerFreeform ?? !1, de.value = e.items.length > 0 ? e.items.map(nb) : [tb()];
		}
		function dn(e = "") {
			Object.assign(O, ce(), {
				startDate: e,
				anchorDay: e ? Number(e.slice(-2)) : 1
			});
		}
		function fn() {
			if (I.value || !/^\d{4}-\d{2}-\d{2}$/.test(O.startDate)) return;
			let [e, t, n] = O.startDate.split("-").map(Number), r = new Date(Date.UTC(e, t, 0)).getUTCDate();
			n !== Math.min(O.anchorDay, r) && (O.anchorDay = Math.min(n, r));
		}
		async function pn(e = cn) {
			let t = u.settings;
			g.value && dn(t?.today ?? ""), P.greeting = d.defaultContent(v.value, "opening"), P.extraText = d.defaultContent(v.value, "closing"), P.paymentTermDays = p.value ? "" : t?.defaultPaymentTermDays ?? "";
			let n = null;
			if (g.value && typeof r.query.fromInvoiceId == "string") {
				let t = Number(r.query.fromInvoiceId);
				if (Number.isInteger(t) && t > 0) {
					if (n = await a.get(t), e !== cn) return;
					oe.value = t, un(n);
				}
			}
			if (!n) {
				let n = {
					person: "",
					phone: "",
					email: ""
				};
				try {
					n = await CS();
				} catch {}
				if (e !== cn) return;
				P.sellerContactPerson = n.person || (t?.contactPerson ?? ""), P.sellerContactPhone = n.phone || (t?.contactPhone ?? ""), P.sellerContactEmail = n.email || (t?.contactEmail ?? "");
			}
			En();
		}
		async function mn(e, t = cn) {
			let n = null, r;
			if (g.value) {
				n = await s.get(e);
				let [i, a] = await Promise.all([s.preview(e), s.runs(e).catch(() => null)]);
				if (t !== cn) return;
				r = n.template, re.value = i.periods ?? [], E.value = a ?? [], ie.value = a === null, ae.value = n.unknownPlaceholders ?? [];
			} else r = await _.value.get(e), _n(r, t);
			t === cn && (C.value = n, S.value = r, oe.value = null, n ? (se.value = n.name, Object.assign(O, ES(n))) : (se.value = "", Object.assign(O, ce())), un(r), En());
		}
		function hn() {
			fe.value.push("");
		}
		let gn = 0;
		async function _n(e, t) {
			if (!(p.value || e.recurringId == null)) try {
				let n = ++gn, r = await s.runs(e.recurringId);
				t === cn && n === gn && (tn.value = r.find((t) => t.invoiceId === e.id && t.openFailure !== null) ?? null);
			} catch {}
		}
		async function yn(e) {
			try {
				let t = await s.runs(e);
				e === (C.value?.id ?? null) && (E.value = t, ie.value = !1);
			} catch {}
		}
		function U(e) {
			P.customerId = e.id, P.recipientName = e.name, P.recipientContactId = "", P.recipientEmail = e.email ?? "", P.recipientAddressAddition = e.addressAddition ?? "", P.recipientAddress = e.address ?? "", P.recipientPostalCode = e.postalCode ?? "", P.recipientCity = e.city ?? "", P.recipientCountry = e.country ?? "DE", P.recipientVatId = e.vatId ?? "", P.supplierNumber = e.supplierNumber ?? "", P.recipientCustomerNumber = e.customerNumber ?? "", P.recipientContactPerson = e.contactPerson ?? "", P.recipientPhone = e.phone ?? "", e.defaultPaymentTermDays != null && (P.paymentTermDays = e.defaultPaymentTermDays);
		}
		function xn(e) {
			P.customerId = null, P.recipientName = e.name, P.recipientEmail = e.email, e.phone && (P.recipientPhone = e.phone), P.recipientAddressAddition = "", P.supplierNumber = "", P.recipientCustomerNumber = "", P.recipientAddress = e.address, P.recipientPostalCode = e.postalCode, P.recipientCity = e.city, e.country && (P.recipientCountry = e.country);
		}
		function Sn() {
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
				roundingAdjustmentCents: an.value,
				notes: fe.value.map((e) => e.trim()).filter((e) => e !== ""),
				items: de.value.filter((e) => e.name.trim() !== "").map((e) => ({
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
			return p.value ? (r.validUntil = P.validUntil === "" ? null : P.validUntil, r.offerFreeform = P.offerFreeform, r.paymentTermDays = null, r.discountTerms = null) : (delete r.validUntil, delete r.offerFreeform), r;
		}
		let G = null;
		function Cn() {
			if (!g.value || O.startDate === "") return !1;
			let e = u.settings?.today;
			return !e || O.startDate >= e ? !1 : C.value === null || Te === null || O.intervalMonths !== Te.intervalMonths || O.anchorDay !== Te.anchorDay || O.startDate !== Te.startDate;
		}
		function wn() {
			return g.value ? TS(Sn(), se.value, O, oe.value, le.value) : Sn();
		}
		function En(e = JSON.stringify(wn())) {
			we = e, Te = { ...O }, Ee.value = !0;
		}
		function tr() {
			return !I.value && we !== null && JSON.stringify(wn()) !== we;
		}
		function nr(e) {
			return !tr() || (G = e.fullPath, N.value = "leave", !1);
		}
		function rr(e) {
			N.value = null;
			let t = G;
			G = null, e && t !== null && (we = null, i.push(t));
		}
		(function(e) {
			us(St(be, {}), "leaveGuards", e);
		})(nr), function(e) {
			us(St(be, {}), "updateGuards", e);
		}(nr);
		function ir(e) {
			tr() && e.preventDefault();
		}
		vr(() => window.addEventListener("beforeunload", ir)), vt(() => {
			window.removeEventListener("beforeunload", ir), window.clearInterval(yt);
		});
		async function ar(e = !1) {
			if (st.value) return null;
			if (g.value && !e && Cn()) return le.value = !1, N.value = "catchUp", null;
			pe.value = "", k.value = !0;
			try {
				if (g.value) {
					let e = TS(Sn(), se.value, O, oe.value, le.value), t = C.value === null, n = t ? await s.create(e) : await s.update(C.value.id, e);
					return C.value = n, S.value = n.template, se.value = n.name, Object.assign(O, ES(n)), re.value = n.preview?.periods ?? [], ae.value = n.unknownPlaceholders ?? [], et.value = n.warnings ?? [], oe.value = null, yn(n.id), En(JSON.stringify(TS(Sn(), n.name, O, null, le.value))), t && i.replace({
						name: "recurring-detail",
						params: { id: String(n.id) }
					}), n;
				}
				let e = Sn(), t = !S.value, n = S.value ? await _.value.update(S.value.id, e) : await _.value.create(e);
				return S.value = n, et.value = n.warnings ?? [], En(JSON.stringify(e)), t && i.replace({
					name: ne.value,
					params: { id: String(n.id) }
				}), n;
			} catch (e) {
				return si(e, y("rechnungswerk", "Speichern fehlgeschlagen")), null;
			} finally {
				k.value = !1;
			}
		}
		async function or() {
			let e = await ar();
			e && (ye.value = p.value ? w9(e.id) : Ev(e.id), ve.value = !0);
		}
		function sr(e) {
			e || (ve.value = !1, ye.value = "");
		}
		function cr() {
			N.value = "finalize";
		}
		function lr() {
			N.value = "delete";
		}
		function ur() {
			N.value = "cancel";
		}
		function dr() {
			N.value = "convert";
		}
		function fr() {
			N.value = "revise";
		}
		function pr() {
			N.value = null, le.value = !1;
		}
		async function mr() {
			N.value = null, await ar(!0);
		}
		let hr = j(() => p.value && S.value?.status === "committed" && !["converted", "superseded"].includes(S.value?.quoteStatus ?? "")), gr = j(() => p.value && S.value?.status === "committed" && [
			"open",
			"expired",
			"accepted"
		].includes(S.value?.quoteStatus ?? "")), _r = j(() => p.value && S.value?.status === "committed" && ["open", "expired"].includes(S.value?.quoteStatus ?? ""));
		function yr() {
			S.value && i.push({
				name: "einvoice-check",
				query: { invoice: String(S.value.id) }
			});
		}
		function br() {
			S.value && (p.value ? T9(S.value.id) : ey(S.value.id));
		}
		function xr() {
			y_() && S.value && i.push({
				name: "recurring-new",
				query: { fromInvoiceId: String(S.value.id) }
			});
		}
		async function Sr() {
			N.value = null;
			let e = await ar();
			if (e) {
				k.value = !0;
				try {
					let t = await _.value.commit(e.id);
					if (_n(t, cn), S.value = t, me.value = "", p.value) me.value = y("rechnungswerk", "Angebot festgeschrieben.");
					else {
						let e = t.datevMailSent;
						e === !0 ? me.value = y("rechnungswerk", "Festgeschrieben. E-Rechnung wurde automatisch an DATEV gesendet.") : e === null && (pe.value = y("rechnungswerk", "Rechnung festgeschrieben, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich die Rechnung nachsenden."));
					}
				} catch (e) {
					si(e, y("rechnungswerk", "Festschreiben fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function Cr() {
			if (S.value) {
				k.value = !0, pe.value = "";
				try {
					S.value = await o.accept(S.value.id), me.value = y("rechnungswerk", "Angebot als angenommen markiert.");
				} catch (e) {
					si(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function wr() {
			if (S.value) {
				k.value = !0, pe.value = "";
				try {
					S.value = await o.reject(S.value.id), me.value = y("rechnungswerk", "Angebot als abgelehnt markiert.");
				} catch (e) {
					si(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function Tr() {
			if (N.value = null, S.value) {
				k.value = !0, pe.value = "";
				try {
					let e = await o.convert(S.value.id);
					i.push({
						name: "invoice-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					si(e, y("rechnungswerk", "Übernahme fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function Er() {
			if (N.value = null, S.value) {
				k.value = !0, pe.value = "";
				try {
					let e = await o.revise(S.value.id);
					i.push({
						name: "quote-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					si(e, y("rechnungswerk", "Revidieren fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function ei(e) {
			if (S.value) {
				ge.value = !0, pe.value = "";
				try {
					let t = p.value ? await E9(S.value.id, e) : await ty(S.value.id, e);
					ue.value++, gn++, tn.value = null, _e.value = !1, me.value = w7(p.value, e.to, t.attachments?.length ?? 0);
				} catch (e) {
					si(e, y("rechnungswerk", "Versand fehlgeschlagen"));
				} finally {
					ge.value = !1;
				}
			}
		}
		async function ti() {
			if (N.value = null, g.value) {
				if (!C.value) {
					oi();
					return;
				}
				k.value = !0;
				try {
					await s.remove(C.value.id), we = null, oi();
				} catch (e) {
					si(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			} else if (!S.value) oi();
			else {
				k.value = !0;
				try {
					await _.value.remove(S.value.id), we = null, oi();
				} catch (e) {
					si(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		function ni() {
			N.value = "debitReturn";
		}
		async function ri(e) {
			if (N.value = null, S.value) {
				k.value = !0;
				try {
					let t = await C7(S.value.id, S.value.number, e);
					await mn(S.value.id), me.value = t;
				} catch (e) {
					si(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function ii() {
			if (N.value = null, S.value) {
				k.value = !0;
				try {
					let e = await a.cancel(S.value.id), t = e.datevMailSent;
					await mn(e.id), me.value = "", t === !0 ? me.value = y("rechnungswerk", "Storniert. Der Stornobeleg wurde automatisch an DATEV gesendet.") : t === null && (pe.value = y("rechnungswerk", "Storno erstellt, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich der Stornobeleg nachsenden."));
				} catch (e) {
					si(e, y("rechnungswerk", "Stornieren fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function ai() {
			if (S.value) {
				A.value = !0, pe.value = "", me.value = "";
				try {
					let e = await ny(S.value.id);
					await mn(S.value.id), e.sent ? me.value = y("rechnungswerk", "Rechnung wurde an DATEV gesendet.") : pe.value = y("rechnungswerk", "Der DATEV-Versand ist fehlgeschlagen.");
				} catch (e) {
					si(e, y("rechnungswerk", "DATEV-Versand fehlgeschlagen"));
				} finally {
					A.value = !1;
				}
			}
		}
		function oi() {
			i.push({ name: te.value });
		}
		function si(e, t) {
			pe.value = e.message ?? t, console.error("[rechnungswerk] editor:", e);
		}
		return (e, t) => {
			let r = Se("router-link"), i = h("tooltip");
			return Y(), V("div", nC, [
				n("div", rC, [L(H(vn), null, {
					default: M(() => [L(H(er), {
						name: g.value ? H(y)("rechnungswerk", "Serienrechnungen") : p.value ? H(y)("rechnungswerk", "Angebote") : H(y)("rechnungswerk", "Rechnungen"),
						to: { name: te.value }
					}, null, 8, ["name", "to"]), L(H(er), { name: rn.value }, null, 8, ["name"])]),
					_: 1
				}), S.value ? (Y(), V("span", iC, [
					n("span", aC, [(Y(), R(f(ft(S.value.status)), {
						size: 18,
						class: K(["rw-sicon", `rw-sicon--${S.value.status}`])
					}, null, 8, ["class"])), B(" " + W(mt.value), 1)]),
					!p.value && S.value.invoiceType !== "invoice" ? X((Y(), V("span", oC, [B(W(ht.value), 1)])), [[i, xt.value]]) : q("", !0),
					p.value && S.value.relatedQuoteNumber ? (Y(), V("span", sC, W(H(y)("rechnungswerk", "Revision von {number}", { number: S.value.relatedQuoteNumber })), 1)) : q("", !0),
					S.value.datevStatus && gt.value ? (Y(), V("span", {
						key: 2,
						class: "rw-status-tag",
						title: H(y)("rechnungswerk", "DATEV-Übergabe")
					}, [(Y(), R(f(pt(S.value.datevStatus)), {
						size: 18,
						class: K(["rw-sicon", `rw-sicon--datev-${S.value.datevStatus}`])
					}, null, 8, ["class"])), B(" " + W(gt.value), 1)], 8, cC)) : q("", !0)
				])) : q("", !0)]),
				pe.value ? (Y(), R(H($), {
					key: 0,
					type: "error",
					text: pe.value
				}, null, 8, ["text"])) : q("", !0),
				me.value ? (Y(), R(H($), {
					key: 1,
					type: "success",
					text: me.value
				}, null, 8, ["text"])) : q("", !0),
				I.value && !st.value ? (Y(), R(H($), {
					key: 2,
					type: "info",
					text: g.value ? C.value?.status === "ended" ? H(y)("rechnungswerk", "Diese Serie ist beendet und kann nicht mehr geändert werden.") : H(y)("rechnungswerk", "Du hast keine Berechtigung, diese Serie zu ändern.") : p.value ? H(y)("rechnungswerk", "Dieses Angebot ist festgeschrieben und kann nicht mehr geändert werden.") : H(y)("rechnungswerk", "Diese Rechnung ist festgeschrieben und kann nicht mehr geändert werden.")
				}, null, 8, ["text"])) : q("", !0),
				st.value ? (Y(), R(H($), {
					key: 3,
					type: "info",
					text: H(y)("rechnungswerk", "Serienrechnungen sind Teil von WerkPlus. Der geplante Lauf ist pausiert.")
				}, {
					actions: M(() => [L(sg)]),
					_: 1
				}, 8, ["text"])) : q("", !0),
				!p.value && S.value?.documentBackfilled ? (Y(), R(H($), {
					key: 4,
					type: "info",
					text: H(y)("rechnungswerk", "Dieser Beleg wurde nicht beim Festschreiben abgelegt, sondern später aus dem Datensatz erzeugt. Beträge, Positionen und Steuerausweis stimmen; Firmendaten und Layout entsprechen dem heutigen Stand, nicht dem von damals.")
				}, null, 8, ["text"])) : q("", !0),
				!g.value && S.value?.recurringId != null ? (Y(), R(H($), {
					key: 5,
					type: "info"
				}, {
					default: M(() => [B(W(H(y)("rechnungswerk", "Diese Rechnung wurde aus einer Serie erzeugt.")) + " ", 1), L(r, {
						class: "rw-doc-link",
						to: {
							name: "recurring-detail",
							params: { id: String(S.value.recurringId) }
						}
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Serie öffnen")), 1)]),
						_: 1
					}, 8, ["to"])]),
					_: 1
				})) : q("", !0),
				tn.value ? (Y(), R(H($), {
					key: 6,
					type: "warning",
					"data-test": "automation-failure",
					text: nn.value
				}, null, 8, ["text"])) : q("", !0),
				g.value ? (Y(), V("section", aw, [
					n("h3", null, W(H(y)("rechnungswerk", "Zeitplan")), 1),
					n("div", ow, [n("label", sw, [n("span", null, W(H(y)("rechnungswerk", "Name der Serie")), 1), X(n("input", {
						"onUpdate:modelValue": t[8] ||= (e) => se.value = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						"data-test": "recurring-name",
						readonly: I.value
					}, null, 8, cw), [[D, se.value]])])]),
					n("div", lw, [
						n("label", uw, [n("span", null, W(H(y)("rechnungswerk", "Intervall")), 1), X(n("select", {
							"onUpdate:modelValue": t[9] ||= (e) => O.intervalMonths = e,
							class: "rw-input",
							"data-test": "recurring-interval",
							disabled: I.value || ct.value
						}, [
							n("option", fw, W(H(y)("rechnungswerk", "monatlich")), 1),
							n("option", pw, W(H(y)("rechnungswerk", "vierteljährlich")), 1),
							n("option", mw, W(H(y)("rechnungswerk", "halbjährlich")), 1),
							n("option", hw, W(H(y)("rechnungswerk", "jährlich")), 1)
						], 8, dw), [[
							x,
							O.intervalMonths,
							void 0,
							{ number: !0 }
						]])]),
						n("label", gw, [n("span", null, W(H(y)("rechnungswerk", "Termin am Tag des Monats")), 1), X(n("input", {
							"onUpdate:modelValue": t[10] ||= (e) => O.anchorDay = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "31",
							step: "1",
							"data-test": "recurring-anchor",
							readonly: I.value,
							disabled: ct.value
						}, null, 8, _w), [[
							D,
							O.anchorDay,
							void 0,
							{ number: !0 }
						]])]),
						n("label", vw, [n("span", null, W(H(y)("rechnungswerk", "Erster Termin")), 1), X(n("input", {
							"onUpdate:modelValue": t[11] ||= (e) => O.startDate = e,
							class: "rw-input",
							type: "date",
							"data-test": "recurring-start",
							readonly: I.value,
							disabled: ct.value,
							onChange: fn
						}, null, 40, yw), [[D, O.startDate]])])
					]),
					n("div", bw, [
						n("label", xw, [n("span", null, W(H(y)("rechnungswerk", "Abrechnung")), 1), X(n("select", {
							"onUpdate:modelValue": t[12] ||= (e) => O.billingMode = e,
							class: "rw-input",
							"data-test": "recurring-billing",
							disabled: I.value
						}, [n("option", Cw, W(H(y)("rechnungswerk", "im Voraus")), 1), n("option", ww, W(H(y)("rechnungswerk", "im Nachhinein")), 1)], 8, Sw), [[x, O.billingMode]])]),
						n("label", Tw, [n("span", null, W(H(y)("rechnungswerk", "Leistungszeitraum")), 1), X(n("select", {
							"onUpdate:modelValue": t[13] ||= (e) => O.periodType = e,
							class: "rw-input",
							"data-test": "recurring-period-type",
							disabled: I.value
						}, [n("option", eT, W(H(y)("rechnungswerk", "volle Kalendermonate")), 1), n("option", tT, W(H(y)("rechnungswerk", "von Termin zu Termin")), 1)], 8, Ew), [[x, O.periodType]])]),
						n("label", nT, [n("span", null, W(H(y)("rechnungswerk", "Ende der Serie")), 1), X(n("select", {
							"onUpdate:modelValue": t[14] ||= (e) => O.endType = e,
							class: "rw-input",
							"data-test": "recurring-end-type",
							disabled: I.value
						}, [
							n("option", iT, W(H(y)("rechnungswerk", "nicht beendet")), 1),
							n("option", aT, W(H(y)("rechnungswerk", "nach Anzahl")), 1),
							n("option", oT, W(H(y)("rechnungswerk", "zu einem Datum")), 1)
						], 8, rT), [[x, O.endType]])])
					]),
					O.endType === "count" ? (Y(), V("div", sT, [n("label", cT, [n("span", null, W(H(y)("rechnungswerk", "Anzahl der Rechnungen")), 1), X(n("input", {
						"onUpdate:modelValue": t[15] ||= (e) => O.endCount = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1",
						readonly: I.value
					}, null, 8, lT), [[
						D,
						O.endCount,
						void 0,
						{ number: !0 }
					]])])])) : q("", !0),
					O.endType === "date" ? (Y(), V("div", uT, [n("label", dT, [n("span", null, W(H(y)("rechnungswerk", "Enddatum")), 1), X(n("input", {
						"onUpdate:modelValue": t[16] ||= (e) => O.endDate = e,
						class: "rw-input",
						type: "date",
						readonly: I.value
					}, null, 8, fT), [[D, O.endDate]])])])) : q("", !0),
					n("p", pT, W(H(y)("rechnungswerk", "Platzhalter in Anrede, Positionen und Schlusstext: {placeholders}. Sie werden je Termin durch den Leistungszeitraum ersetzt.", { placeholders: "{leistungsmonat}, {quartal}, {jahr}, {zeitraum_von}, {zeitraum_bis}" })), 1),
					ae.value.length > 0 ? (Y(), R(H($), {
						key: 2,
						type: "warning",
						text: H(y)("rechnungswerk", "Unbekannte Platzhalter in der Vorlage: {names}. Prüfe bitte die Vorlage der Serie; sie werden nicht ersetzt.", { names: ae.value.join(", ") })
					}, null, 8, ["text"])) : q("", !0),
					re.value.length > 0 ? (Y(), V("div", mT, [n("span", null, W(H(y)("rechnungswerk", "Nächste drei Termine")) + ":", 1), n("ol", null, [(Y(!0), V(F, null, l(re.value, (e) => (Y(), V("li", { key: e.date }, W(H(y)("rechnungswerk", "{date}: Leistungszeitraum {start} bis {end}", {
						date: H(eC)(e.date),
						start: H(eC)(e.start),
						end: H(eC)(e.end)
					})), 1))), 128))])])) : C.value ? q("", !0) : (Y(), V("p", hT, W(H(y)("rechnungswerk", "Die nächsten drei Termine werden nach dem Speichern gezeigt.")), 1))
				])) : (Y(), V("section", lC, [
					n("h3", null, W(p.value ? H(y)("rechnungswerk", "Angebotsdaten") : H(y)("rechnungswerk", "Rechnungsdaten")), 1),
					n("div", uC, [
						n("label", dC, [n("span", null, W(p.value ? H(y)("rechnungswerk", "Angebotsnummer") : H(y)("rechnungswerk", "Rechnungsnummer")), 1), n("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: S.value?.number ?? H(y)("rechnungswerk", "(wird vergeben)")
						}, null, 8, fC)]),
						n("label", pC, [n("span", null, W(p.value ? H(y)("rechnungswerk", "Geplanter Leistungszeitraum (optional)") : H(y)("rechnungswerk", "Leistungsdatum /-zeitraum")), 1), X(n("input", {
							"onUpdate:modelValue": t[0] ||= (e) => P.performancePeriodStart = e,
							class: "rw-input",
							type: "date",
							readonly: I.value
						}, null, 8, mC), [[D, P.performancePeriodStart]])]),
						n("label", hC, [n("span", null, W(H(y)("rechnungswerk", "bis (optional)")), 1), X(n("input", {
							"onUpdate:modelValue": t[1] ||= (e) => P.performancePeriodEnd = e,
							class: "rw-input",
							type: "date",
							readonly: I.value
						}, null, 8, gC), [[D, P.performancePeriodEnd]])])
					]),
					n("p", _C, W(p.value ? H(y)("rechnungswerk", "Optional: geplanter Termin oder Zeitraum der Leistung. Nur das erste Feld → Datum, beide Felder → Zeitraum. Für ein Angebot nicht verpflichtend.") : H(y)("rechnungswerk", "Pflichtangabe nach § 14 UStG: Nur das erste Feld ausfüllen → Leistungsdatum. Beide Felder → Leistungszeitraum.")), 1),
					n("details", {
						class: "more",
						open: Ce.value,
						onToggle: t[7] ||= (e) => Ce.value = e.target.open
					}, [
						n("summary", null, W(p.value ? H(y)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt)") : H(y)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt, Leitweg-ID)")), 1),
						n("div", yC, [
							n("label", bC, [n("span", null, W(H(y)("rechnungswerk", "Referenznummer")), 1), X(n("input", {
								"onUpdate:modelValue": t[2] ||= (e) => P.referenceNumber = e,
								class: "rw-input",
								type: "text",
								readonly: I.value
							}, null, 8, xC), [[D, P.referenceNumber]])]),
							n("label", SC, [n("span", null, W(H(y)("rechnungswerk", "Bestellnummer")), 1), X(n("input", {
								"onUpdate:modelValue": t[3] ||= (e) => P.orderNumber = e,
								class: "rw-input",
								type: "text",
								readonly: I.value
							}, null, 8, CC), [[D, P.orderNumber]])]),
							p.value ? (Y(), V("span", EC)) : (Y(), V("label", wC, [n("span", null, W(H(y)("rechnungswerk", "Käuferreferenz / Leitweg-ID (BT-10)")), 1), X(n("input", {
								"onUpdate:modelValue": t[4] ||= (e) => P.buyerReference = e,
								class: "rw-input",
								type: "text",
								readonly: I.value,
								placeholder: H(y)("rechnungswerk", "nur für öffentliche Auftraggeber")
							}, null, 8, TC), [[D, P.buyerReference]])]))
						]),
						n("div", ew, [
							n("label", tw, [n("span", null, W(H(y)("rechnungswerk", "Vertragsnummer (BT-12)")), 1), X(n("input", {
								"onUpdate:modelValue": t[5] ||= (e) => P.contractNumber = e,
								class: "rw-input",
								type: "text",
								readonly: I.value
							}, null, 8, nw), [[D, P.contractNumber]])]),
							n("label", rw, [n("span", null, W(H(y)("rechnungswerk", "Objekt-/Projektkennung (BT-18)")), 1), X(n("input", {
								"onUpdate:modelValue": t[6] ||= (e) => P.projectReference = e,
								class: "rw-input",
								type: "text",
								readonly: I.value
							}, null, 8, iw), [[D, P.projectReference]])]),
							t[62] ||= n("span", {
								class: "rw-field",
								"aria-hidden": "true"
							}, null, -1)
						])
					], 40, vC)
				])),
				g.value ? (Y(), V("section", gT, [n("h3", null, W(H(y)("rechnungswerk", "Festschreiben und Versand")), 1), L(b5, {
					mode: O.mode,
					"onUpdate:mode": t[17] ||= (e) => O.mode = e,
					mailSubject: O.mailSubject,
					"onUpdate:mailSubject": t[18] ||= (e) => O.mailSubject = e,
					mailBody: O.mailBody,
					"onUpdate:mailBody": t[19] ||= (e) => O.mailBody = e,
					defaultSubject: H(Cx),
					defaultBody: Et(P.greeting, P.extraText),
					recipientEmail: P.recipientEmail,
					datev: wt.value,
					readonly: I.value
				}, null, 8, [
					"mode",
					"mailSubject",
					"mailBody",
					"defaultSubject",
					"defaultBody",
					"recipientEmail",
					"datev",
					"readonly"
				])])) : q("", !0),
				g.value && C.value ? (Y(), V("section", _T, [n("h3", null, W(H(y)("rechnungswerk", "Erzeugte Rechnungen")), 1), ie.value ? (Y(), R(H($), {
					key: 0,
					type: "warning",
					text: H(y)("rechnungswerk", "Die erzeugten Rechnungen konnten nicht geladen werden.")
				}, null, 8, ["text"])) : E.value.length === 0 ? (Y(), V("p", vT, W(H(y)("rechnungswerk", "Für diese Serie wurde noch keine Rechnung erzeugt.")), 1)) : (Y(), V("div", yT, [n("table", bT, [n("thead", null, [n("tr", null, [
					n("th", null, W(H(y)("rechnungswerk", "Termin")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Status")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Rechnung")), 1),
					n("th", xT, W(H(y)("rechnungswerk", "Betrag")), 1),
					t[63] ||= n("th", null, null, -1)
				])]), n("tbody", null, [(Y(!0), V(F, null, l(E.value, (e) => (Y(), V("tr", { key: e.id }, [
					n("td", null, W(H(eC)(e.runDate)), 1),
					n("td", ST, W(e.openFailure ? e.openFailure === "commit_failed" ? y("rechnungswerk", "Festschreiben gescheitert") : y("rechnungswerk", "Versand gescheitert") : e.invoice ? y("rechnungswerk", uy[e.invoice.status]) : "—"), 1),
					n("td", null, [e.invoice ? (Y(), R(r, {
						key: 0,
						class: "rw-doc-link",
						to: {
							name: "invoice-detail",
							params: { id: String(e.invoice.id) }
						}
					}, {
						default: M(() => [B(W(e.invoice.number ?? H(y)("rechnungswerk", "Entwurf")), 1)]),
						_: 2
					}, 1032, ["to"])) : (Y(), V("span", CT, W(H(y)("rechnungswerk", "gelöscht")), 1))]),
					n("td", wT, W(e.invoice ? H(i2)(e.invoice.totalCents) : "—"), 1),
					n("td", null, W(e.catchUp ? H(y)("rechnungswerk", "nachgeholt") : e.status === "sent" ? H(y)("rechnungswerk", "an den Kunden gesendet") : ""), 1)
				]))), 128))])])]))])) : q("", !0),
				n("section", TT, [
					n("h3", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
					I.value ? q("", !0) : (Y(), V("div", ET, [n("label", eE, [
						n("span", null, W(H(y)("rechnungswerk", "Kunde übernehmen")), 1),
						L(y6, { onSelect: U }),
						n("span", tE, W(H(y)("rechnungswerk", "Kunde auswählen, um die Empfängerdaten automatisch zu übernehmen.")), 1)
					])])),
					n("div", nE, [n("label", rE, [n("span", null, W(H(y)("rechnungswerk", "Name")), 1), I.value ? (Y(), V("input", {
						key: 1,
						class: "rw-input",
						type: "text",
						readonly: "",
						value: P.recipientName
					}, null, 8, iE)) : (Y(), R(n6, {
						key: 0,
						modelValue: P.recipientName,
						"onUpdate:modelValue": t[20] ||= (e) => P.recipientName = e,
						onSelect: xn
					}, null, 8, ["modelValue"]))]), n("label", aE, [n("span", null, W(H(y)("rechnungswerk", "E-Mail")), 1), X(n("input", {
						"onUpdate:modelValue": t[21] ||= (e) => P.recipientEmail = e,
						class: "rw-input",
						type: "email",
						readonly: I.value
					}, null, 8, oE), [[D, P.recipientEmail]])])]),
					n("div", sE, [n("label", cE, [
						n("span", null, W(H(y)("rechnungswerk", "Adresszusatz")), 1),
						X(n("input", {
							"onUpdate:modelValue": t[22] ||= (e) => P.recipientAddressAddition = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, lE), [[D, P.recipientAddressAddition]]),
						n("span", uE, W(H(y)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					])]),
					n("div", dE, [
						n("label", fE, [n("span", null, W(H(y)("rechnungswerk", "Straße")), 1), X(n("input", {
							"onUpdate:modelValue": t[23] ||= (e) => P.recipientAddress = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, pE), [[D, P.recipientAddress]])]),
						n("label", mE, [n("span", null, W(H(y)("rechnungswerk", "PLZ")), 1), X(n("input", {
							"onUpdate:modelValue": t[24] ||= (e) => P.recipientPostalCode = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, hE), [[D, P.recipientPostalCode]])]),
						n("label", gE, [n("span", null, W(H(y)("rechnungswerk", "Ort")), 1), X(n("input", {
							"onUpdate:modelValue": t[25] ||= (e) => P.recipientCity = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, _E), [[D, P.recipientCity]])]),
						n("label", vE, [n("span", null, W(H(y)("rechnungswerk", "Land")), 1), L(c6, {
							modelValue: P.recipientCountry,
							"onUpdate:modelValue": t[26] ||= (e) => P.recipientCountry = e,
							disabled: I.value
						}, null, 8, ["modelValue", "disabled"])])
					]),
					n("div", yE, [
						n("label", bE, [n("span", null, W(H(y)("rechnungswerk", "USt-IdNr. (optional)")), 1), X(n("input", {
							"onUpdate:modelValue": t[27] ||= (e) => P.recipientVatId = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, xE), [[D, P.recipientVatId]])]),
						n("label", SE, [n("span", null, W(H(y)("rechnungswerk", "Ansprechpartner (optional)")), 1), X(n("input", {
							"onUpdate:modelValue": t[28] ||= (e) => P.recipientContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, CE), [[D, P.recipientContactPerson]])]),
						n("label", wE, [n("span", null, W(H(y)("rechnungswerk", "Telefon (optional)")), 1), X(n("input", {
							"onUpdate:modelValue": t[29] ||= (e) => P.recipientPhone = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, TE), [[D, P.recipientPhone]])])
					]),
					n("div", EE, [n("label", eD, [n("span", null, W(H(y)("rechnungswerk", "Kundennummer (optional)")), 1), X(n("input", {
						"onUpdate:modelValue": t[30] ||= (e) => P.recipientCustomerNumber = e,
						class: "rw-input",
						type: "text",
						readonly: I.value
					}, null, 8, tD), [[D, P.recipientCustomerNumber]])]), n("label", nD, [n("span", null, W(H(y)("rechnungswerk", "Lieferantennummer (optional)")), 1), X(n("input", {
						"onUpdate:modelValue": t[31] ||= (e) => P.supplierNumber = e,
						class: "rw-input",
						type: "text",
						readonly: I.value
					}, null, 8, rD), [[D, P.supplierNumber]])])])
				]),
				n("section", iD, [
					n("h3", null, W(p.value ? H(y)("rechnungswerk", "Ansprechpartner (für dieses Angebot)") : H(y)("rechnungswerk", "Ansprechpartner (für diese Rechnung)")), 1),
					n("div", aD, [
						n("label", oD, [n("span", null, W(H(y)("rechnungswerk", "Name")), 1), X(n("input", {
							"onUpdate:modelValue": t[32] ||= (e) => P.sellerContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, sD), [[D, P.sellerContactPerson]])]),
						n("label", cD, [n("span", null, W(H(y)("rechnungswerk", "Telefon")), 1), X(n("input", {
							"onUpdate:modelValue": t[33] ||= (e) => P.sellerContactPhone = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, lD), [[D, P.sellerContactPhone]])]),
						n("label", uD, [n("span", null, W(H(y)("rechnungswerk", "E-Mail")), 1), X(n("input", {
							"onUpdate:modelValue": t[34] ||= (e) => P.sellerContactEmail = e,
							class: "rw-input",
							type: "email",
							readonly: I.value
						}, null, 8, dD), [[D, P.sellerContactEmail]])])
					]),
					n("p", fD, W(p.value ? H(y)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für dieses Angebot änderbar; leer lassen → Firmenkontakt.") : H(y)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für diese Rechnung änderbar; leer lassen → Firmenkontakt.")), 1)
				]),
				n("section", pD, [n("div", mD, [n("h3", null, W(H(y)("rechnungswerk", "Anrede & Einleitung")), 1), !I.value && ee.value.length > 0 ? (Y(), R(H(m), {
					key: 0,
					forceMenu: "",
					menuName: H(y)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: M(() => [L(md, { size: 18 })]),
					default: M(() => [(Y(!0), V(F, null, l(ee.value, (e) => (Y(), R(H(he), {
						key: e.id,
						onClick: (t) => function(e) {
							P.greeting = e.content ?? "";
						}(e)
					}, {
						default: M(() => [B(W(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : q("", !0)]), n("label", hD, [n("span", null, W(H(y)("rechnungswerk", "Anrede & Einleitung")), 1), X(n("textarea", {
					"onUpdate:modelValue": t[35] ||= (e) => P.greeting = e,
					class: "rw-input",
					rows: "3",
					readonly: I.value,
					placeholder: H(y)("rechnungswerk", "Anrede und Einleitung – Vorgabe aus den Textbausteinen")
				}, null, 8, gD), [[D, P.greeting]])])]),
				n("section", _D, [n("h3", null, W(H(y)("rechnungswerk", "Positionen")), 1), L(s8, {
					items: de.value,
					"onUpdate:items": t[36] ||= (e) => de.value = e,
					products: H(c).products,
					readonly: I.value,
					smallBusiness: H(u).settings?.smallBusiness ?? !1,
					specialTaxCase: P.specialTaxCase,
					defaultTaxRateBp: H(u).settings?.defaultTaxRateBp ?? 1900
				}, null, 8, [
					"items",
					"products",
					"readonly",
					"smallBusiness",
					"specialTaxCase",
					"defaultTaxRateBp"
				])]),
				n("section", vD, [n("h3", null, W(H(y)("rechnungswerk", "Steuer & Summen")), 1), n("div", yD, [n("div", bD, [
					n("div", xD, [n("label", SD, [n("span", null, W(H(y)("rechnungswerk", "Steuerfall")), 1), X(n("select", {
						"onUpdate:modelValue": t[37] ||= (e) => P.specialTaxCase = e,
						class: "rw-input",
						disabled: I.value
					}, [
						n("option", wD, W(H(y)("rechnungswerk", "Regelbesteuerung")), 1),
						n("option", TD, W(H(y)("rechnungswerk", "Reverse Charge (§ 13b – Steuerschuldnerschaft des Leistungsempfängers)")), 1),
						n("option", ED, W(H(y)("rechnungswerk", "Innergemeinschaftliche Lieferung (steuerfrei)")), 1),
						n("option", eO, W(H(y)("rechnungswerk", "Ausfuhrlieferung Drittland (steuerfrei)")), 1),
						n("option", tO, W(H(y)("rechnungswerk", "Steuerfrei im Inland (z. B. § 4 UStG)")), 1)
					], 8, CD), [[x, P.specialTaxCase]])])]),
					P.specialTaxCase === "exempt_domestic" ? (Y(), V("div", nO, [n("label", rO, [n("span", null, W(H(y)("rechnungswerk", "Befreiungsgrund")), 1), X(n("input", {
						"onUpdate:modelValue": t[38] ||= (e) => P.taxExemptionReason = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						disabled: I.value
					}, null, 8, iO), [[D, P.taxExemptionReason]])])])) : q("", !0),
					P.specialTaxCase === "" ? q("", !0) : (Y(), R(H($), {
						key: 1,
						type: "info",
						text: H(y)("rechnungswerk", "Für diesen Steuerfall wird keine Umsatzsteuer berechnet (0 %). Ein entsprechender Hinweis erscheint auf der Rechnung.")
					}, null, 8, ["text"])),
					n("div", aO, [n("label", oO, [n("span", null, W(H(y)("rechnungswerk", "Rundungsausgleich")), 1), X(n("input", {
						"onUpdate:modelValue": t[39] ||= (e) => P.roundingAdjustmentCents = e,
						class: "rw-input",
						type: "number",
						step: "0.01",
						readonly: I.value,
						placeholder: H(y)("rechnungswerk", "z. B. 0,01 für einen festen Endbetrag")
					}, null, 8, sO), [[D, P.roundingAdjustmentCents]])])]),
					on.value ? (Y(), R(H($), {
						key: 2,
						type: "error",
						text: H(y)("rechnungswerk", "Der Rundungsausgleich muss zwischen -0,99 € und 0,99 € liegen.")
					}, null, 8, ["text"])) : q("", !0)
				]), n("div", cO, [n("div", lO, [
					n("div", uO, [n("span", null, W(H(y)("rechnungswerk", "Zwischensumme (netto)")), 1), n("strong", null, W(H(i2)(z.value.subtotalCents)), 1)]),
					(Y(!0), V(F, null, l(z.value.taxBreakdown, (e) => (Y(), V("div", {
						key: e.rateBp,
						class: "rw-kpi-row rw-kpi-row--muted"
					}, [n("span", null, W(H(y)("rechnungswerk", "USt {rate}", { rate: H(a2)(e.rateBp) })) + " (" + W(H(i2)(e.netCents)) + ")", 1), n("span", null, W(H(i2)(e.taxCents)), 1)]))), 128)),
					z.value.roundingAdjustmentCents === 0 ? q("", !0) : (Y(), V("div", dO, [n("span", null, W(H(y)("rechnungswerk", "Gesamtbetrag")), 1), n("strong", null, W(H(i2)(z.value.subtotalCents + sn.value)), 1)])),
					z.value.roundingAdjustmentCents === 0 ? q("", !0) : (Y(), V("div", fO, [n("span", null, W(H(y)("rechnungswerk", "Rundungsausgleich")), 1), n("span", null, W(H(i2)(z.value.roundingAdjustmentCents)), 1)])),
					n("div", pO, [n("span", null, W(z.value.roundingAdjustmentCents === 0 ? H(y)("rechnungswerk", "Gesamt (brutto)") : H(y)("rechnungswerk", "Zahlbetrag")), 1), n("strong", null, W(H(i2)(z.value.totalCents)), 1)])
				])])])]),
				p.value ? (Y(), V("section", SO, [
					n("h3", null, W(H(y)("rechnungswerk", "Gültigkeit")), 1),
					n("div", CO, [n("label", wO, [n("span", null, W(H(y)("rechnungswerk", "Gültig bis")), 1), X(n("input", {
						"onUpdate:modelValue": t[46] ||= (e) => P.validUntil = e,
						class: "rw-input",
						type: "date",
						readonly: I.value
					}, null, 8, TO), [[D, P.validUntil]])]), n("label", EO, [n("span", ek, [X(n("input", {
						"onUpdate:modelValue": t[47] ||= (e) => P.offerFreeform = e,
						type: "checkbox",
						disabled: I.value
					}, null, 8, tk), [[it, P.offerFreeform]]), B(" " + W(H(y)("rechnungswerk", "Freibleibendes Angebot (unverbindlich)")), 1)])])]),
					n("p", nk, W(H(y)("rechnungswerk", "„Gültig bis“ setzt eine klare Annahmefrist (§ 148 BGB). „Freibleibend“ (§ 145 BGB) kennzeichnet das Angebot als unverbindlich – ein entsprechender Hinweis erscheint auf dem PDF.")), 1)
				])) : (Y(), V("section", mO, [
					n("h3", null, W(H(y)("rechnungswerk", "Zahlungsbedingungen")), 1),
					Ee.value ? (Y(), R(f7, {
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
						prenoticeDays: H(u).settings?.sepaPrenoticeDays ?? 14,
						readonly: I.value,
						directDebit: S.value?.directDebit ?? null,
						canRecordReturn: H(xe).info?.canEdit === !0,
						onRecordReturn: ni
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
					])) : q("", !0),
					n("div", hO, [
						n("label", gO, [n("span", null, W(H(y)("rechnungswerk", "Zahlungsziel (Tage)")), 1), X(n("input", {
							"onUpdate:modelValue": t[44] ||= (e) => P.paymentTermDays = e,
							class: "rw-input",
							type: "number",
							min: "0",
							step: "1",
							readonly: I.value
						}, null, 8, _O), [[D, P.paymentTermDays]])]),
						n("label", vO, [n("span", null, W(H(y)("rechnungswerk", "Fällig am")), 1), n("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: at.value || "—"
						}, null, 8, yO)]),
						P.paymentMethod === "sepa_dd" ? q("", !0) : (Y(), V("label", bO, [n("span", null, W(H(y)("rechnungswerk", "Skonto")), 1), X(n("input", {
							"onUpdate:modelValue": t[45] ||= (e) => P.discountTerms = e,
							class: "rw-input",
							type: "text",
							readonly: I.value,
							placeholder: H(y)("rechnungswerk", "z. B. 2 % bei Zahlung bis\xA0…")
						}, null, 8, xO), [[D, P.discountTerms]])]))
					]),
					lt.value ? (Y(), R(H($), {
						key: 1,
						type: "warning",
						text: H(y)("rechnungswerk", "Das Zahlungsziel ist kürzer als die Vorabankündigungsfrist von {days} Tagen. So lässt sich die Lastschrift-Rechnung nicht festschreiben.", { days: H(u).settings?.sepaPrenoticeDays ?? 14 })
					}, null, 8, ["text"])) : q("", !0)
				])),
				n("section", rk, [n("div", ik, [n("h3", null, W(H(y)("rechnungswerk", "Schlusstext")), 1), !I.value && b.value.length > 0 ? (Y(), R(H(m), {
					key: 0,
					forceMenu: "",
					menuName: H(y)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: M(() => [L(md, { size: 18 })]),
					default: M(() => [(Y(!0), V(F, null, l(b.value, (e) => (Y(), R(H(he), {
						key: e.id,
						onClick: (t) => function(e) {
							P.extraText = e.content ?? "";
						}(e)
					}, {
						default: M(() => [B(W(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : q("", !0)]), n("label", ak, [n("span", null, W(H(y)("rechnungswerk", "Schlusstext / Anmerkungen")), 1), X(n("textarea", {
					"onUpdate:modelValue": t[48] ||= (e) => P.extraText = e,
					class: "rw-input",
					rows: "3",
					readonly: I.value,
					placeholder: H(y)("rechnungswerk", "Schlusstext – Vorgabe aus den Textbausteinen")
				}, null, 8, ok), [[D, P.extraText]])])]),
				!I.value || fe.value.length > 0 ? (Y(), V("section", sk, [
					n("h3", null, W(p.value ? H(y)("rechnungswerk", "Notizen / Hinweise auf dem Angebot") : H(y)("rechnungswerk", "Notizen / Hinweise auf der Rechnung")), 1),
					(Y(!0), V(F, null, l(fe.value, (e, t) => (Y(), V("div", {
						key: t,
						class: "rw-note-row"
					}, [X(n("input", {
						"onUpdate:modelValue": (e) => fe.value[t] = e,
						class: "rw-input",
						type: "text",
						readonly: I.value,
						"aria-label": H(y)("rechnungswerk", "Notiz {index}", { index: t + 1 })
					}, null, 8, ck), [[D, fe.value[t]]]), I.value ? q("", !0) : (Y(), R(H(J), {
						key: 0,
						variant: "tertiary",
						"aria-label": H(y)("rechnungswerk", "Notiz entfernen"),
						onClick: (e) => function(e) {
							fe.value.splice(e, 1);
						}(t)
					}, {
						icon: M(() => [L(C4, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"]))]))), 128)),
					I.value ? q("", !0) : (Y(), R(H(J), {
						key: 0,
						variant: "tertiary",
						onClick: hn
					}, {
						icon: M(() => [L(c1, { size: 20 })]),
						default: M(() => [B(" " + W(H(y)("rechnungswerk", "Notiz hinzufügen")), 1)]),
						_: 1
					})),
					n("p", lk, W(p.value ? H(y)("rechnungswerk", "Erscheint als Freitext auf dem Angebot – kein strukturiertes Datenfeld.") : H(y)("rechnungswerk", "Erscheint als Freitext auf der Rechnung und in der E-Rechnung (Notiz, BT-22) – kein strukturiertes Datenfeld.")), 1)
				])) : q("", !0),
				n("section", uk, [n("h3", null, W(H(y)("rechnungswerk", "Anhänge für den Kundenversand")), 1), g.value && C.value ? (Y(), V(F, { key: 0 }, [n("p", dk, W(H(y)("rechnungswerk", "Diese Anhänge übernimmt jede Rechnung, die die Serie ab jetzt erzeugt.")), 1), L(yx, {
					kind: "recurring",
					documentId: C.value.id,
					readonly: I.value
				}, null, 8, ["documentId", "readonly"])], 64)) : !g.value && S.value ? (Y(), R(yx, {
					key: 1,
					kind: p.value ? "quote" : "invoice",
					documentId: S.value.id
				}, null, 8, ["kind", "documentId"])) : (Y(), V("p", fk, W(H(y)("rechnungswerk", "Anhänge lassen sich nach dem ersten Speichern hinzufügen.")), 1))]),
				S.value && (!g.value || C.value) ? (Y(), V("section", pk, [n("h3", null, W(H(y)("rechnungswerk", "Verlauf")), 1), L(f9, {
					documentId: g.value && C.value ? C.value.id : S.value.id,
					documentType: g.value ? "recurring" : S.value.invoiceType,
					refreshKey: ue.value
				}, null, 8, [
					"documentId",
					"documentType",
					"refreshKey"
				])])) : q("", !0),
				n("div", mk, [g.value ? (Y(), V(F, { key: 0 }, [I.value ? q("", !0) : (Y(), R(H(J), {
					key: 0,
					disabled: k.value,
					onClick: t[49] ||= (e) => ar()
				}, {
					default: M(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])), C.value && ot.value ? (Y(), R(H(J), {
					key: 1,
					variant: "error",
					disabled: k.value,
					onClick: lr
				}, {
					default: M(() => [B(W(H(y)("rechnungswerk", "Löschen")), 1)]),
					_: 1
				}, 8, ["disabled"])) : q("", !0)], 64)) : I.value ? S.value ? (Y(), V(F, { key: 2 }, [
					ot.value && H(y_)() && !p.value && S.value.invoiceType === "invoice" && S.value.status === "committed" ? (Y(), R(H(J), {
						key: 0,
						onClick: xr
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Als Serie anlegen")), 1)]),
						_: 1
					})) : q("", !0),
					L(H(J), { onClick: br }, {
						icon: M(() => [L(p1, { size: 20 })]),
						default: M(() => [B(" " + W(H(y)("rechnungswerk", "PDF herunterladen")), 1)]),
						_: 1
					}),
					L(H(J), {
						variant: p.value ? "secondary" : "primary",
						disabled: ge.value,
						onClick: t[51] ||= (e) => _e.value = !0
					}, {
						icon: M(() => [L(t3, { size: 20 })]),
						default: M(() => [B(" " + W(H(y)("rechnungswerk", "An Kunde senden")), 1)]),
						_: 1
					}, 8, ["variant", "disabled"]),
					p.value ? q("", !0) : (Y(), R(H(J), {
						key: 1,
						onClick: yr
					}, {
						icon: M(() => [L(nf, { size: 20 })]),
						default: M(() => [B(" " + W(H(y)("rechnungswerk", "E-Rechnung prüfen")), 1)]),
						_: 1
					})),
					bt.value ? (Y(), R(H(J), {
						key: 2,
						disabled: A.value,
						onClick: ai
					}, {
						icon: M(() => [L(o3, { size: 20 })]),
						default: M(() => [B(" " + W(H(y)("rechnungswerk", "An DATEV senden")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0),
					S.value.invoiceType === "invoice" && S.value.status === "committed" ? (Y(), R(H(J), {
						key: 3,
						variant: "error",
						disabled: k.value,
						onClick: ur
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Stornieren")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0),
					p.value ? (Y(), V(F, { key: 4 }, [
						_r.value ? (Y(), R(H(J), {
							key: 0,
							disabled: k.value,
							onClick: Cr
						}, {
							icon: M(() => [L(lv, { size: 20 })]),
							default: M(() => [B(" " + W(H(y)("rechnungswerk", "Annehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0),
						_r.value ? (Y(), R(H(J), {
							key: 1,
							disabled: k.value,
							onClick: wr
						}, {
							icon: M(() => [L(mv, { size: 20 })]),
							default: M(() => [B(" " + W(H(y)("rechnungswerk", "Ablehnen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0),
						hr.value ? (Y(), R(H(J), {
							key: 2,
							disabled: k.value,
							onClick: fr
						}, {
							icon: M(() => [L(x3, { size: 20 })]),
							default: M(() => [B(" " + W(H(y)("rechnungswerk", "Revidieren")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0),
						gr.value ? (Y(), R(H(J), {
							key: 3,
							variant: "primary",
							disabled: k.value,
							onClick: dr
						}, {
							icon: M(() => [L(g3, { size: 20 })]),
							default: M(() => [B(" " + W(H(y)("rechnungswerk", "In Rechnung übernehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0)
					], 64)) : q("", !0)
				], 64)) : q("", !0) : (Y(), V(F, { key: 1 }, [
					L(H(J), {
						disabled: k.value,
						onClick: t[50] ||= (e) => ar()
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					L(H(J), {
						disabled: k.value,
						onClick: or
					}, {
						icon: M(() => [L(d3, { size: 20 })]),
						default: M(() => [B(" " + W(H(y)("rechnungswerk", "Vorschau")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					L(H(J), {
						variant: "primary",
						disabled: k.value,
						onClick: cr
					}, {
						icon: M(() => [L(Cf, { size: 20 })]),
						default: M(() => [B(" " + W(H(y)("rechnungswerk", "Festschreiben")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					S.value ? (Y(), R(H(J), {
						key: 0,
						variant: "error",
						disabled: k.value,
						onClick: lr
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0)
				], 64))]),
				L(u8, {
					open: N.value === "finalize",
					name: p.value ? H(y)("rechnungswerk", "Angebot festschreiben") : H(y)("rechnungswerk", "Rechnung festschreiben"),
					message: Tt.value,
					confirmLabel: H(y)("rechnungswerk", "Festschreiben"),
					onClose: t[52] ||= (e) => N.value = null,
					onConfirm: Sr
				}, {
					default: M(() => [Ct.value ? (Y(), R(H($), {
						key: 0,
						type: "warning",
						heading: H(y)("rechnungswerk", "Hinweis zur E-Rechnung"),
						text: H(y)("rechnungswerk", "Es ist weder eine USt-IdNr. noch eine Registernummer hinterlegt. Die Rechnung ist steuerlich in Ordnung, Prüfprogramme beim Empfänger melden aber einen Fehler und können sie zurückweisen.")
					}, null, 8, ["heading", "text"])) : q("", !0)]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(u8, {
					open: N.value === "delete",
					name: g.value ? H(y)("rechnungswerk", "Serie löschen") : p.value ? H(y)("rechnungswerk", "Angebot löschen") : H(y)("rechnungswerk", "Entwurf löschen"),
					message: g.value ? H(y)("rechnungswerk", "Nur eine Serie ohne bereits erzeugte Läufe kann gelöscht werden.") : p.value ? H(y)("rechnungswerk", "Diesen Angebots-Entwurf wirklich löschen?") : H(y)("rechnungswerk", "Diesen Entwurf wirklich löschen?"),
					confirmLabel: H(y)("rechnungswerk", "Löschen"),
					destructive: "",
					onClose: t[53] ||= (e) => N.value = null,
					onConfirm: ti
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(u8, {
					open: N.value === "cancel",
					name: H(y)("rechnungswerk", "Rechnung stornieren"),
					message: H(y)("rechnungswerk", "Es wird ein Stornobeleg erstellt und diese Rechnung als storniert markiert. Fortfahren?"),
					confirmLabel: H(y)("rechnungswerk", "Stornorechnung erstellen"),
					destructive: "",
					onClose: t[54] ||= (e) => N.value = null,
					onConfirm: ii
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(m7, {
					open: N.value === "debitReturn",
					number: S.value?.number ?? null,
					sequenceType: null,
					onClose: t[55] ||= (e) => N.value = null,
					onConfirm: ri
				}, null, 8, ["open", "number"]),
				L(u8, {
					open: N.value === "convert",
					name: H(y)("rechnungswerk", "In Rechnung übernehmen"),
					message: H(y)("rechnungswerk", "Aus diesem Angebot wird ein neuer Rechnungs-Entwurf mit denselben Positionen erstellt. Das Angebot wird als „übernommen“ markiert. Fortfahren?"),
					confirmLabel: H(y)("rechnungswerk", "Rechnung erstellen"),
					onClose: t[56] ||= (e) => N.value = null,
					onConfirm: Tr
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(u8, {
					open: N.value === "revise",
					name: H(y)("rechnungswerk", "Angebot revidieren"),
					message: H(y)("rechnungswerk", "Es wird eine überarbeitbare Kopie als neue Angebots-Revision erstellt. Beim Festschreiben erhält sie eine Revisionsnummer (z. B. AN-…-1) und dieses Angebot wird als „revidiert“ markiert. Fortfahren?"),
					confirmLabel: H(y)("rechnungswerk", "Revision erstellen"),
					onClose: t[57] ||= (e) => N.value = null,
					onConfirm: Er
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(u8, {
					open: N.value === "catchUp",
					name: H(y)("rechnungswerk", "Verpasste Termine nachholen"),
					message: H(y)("rechnungswerk", "Der erste Termin liegt in der Vergangenheit. Standardmäßig wird der nächste künftige Termin verwendet. Verpasste Termine als Entwürfe nachholen?"),
					confirmLabel: H(y)("rechnungswerk", "Speichern"),
					onClose: pr,
					onConfirm: mr
				}, {
					default: M(() => [n("label", hk, [X(n("input", {
						"onUpdate:modelValue": t[58] ||= (e) => le.value = e,
						type: "checkbox",
						"data-test": "recurring-catch-up"
					}, null, 512), [[it, le.value]]), B(" " + W(H(y)("rechnungswerk", "Verpasste Termine als Entwürfe nachholen")), 1)])]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(u8, {
					open: N.value === "leave",
					name: H(y)("rechnungswerk", "Ungespeicherte Änderungen"),
					message: H(y)("rechnungswerk", "Deine Änderungen sind noch nicht gespeichert. Wenn du die Seite verlässt, gehen sie verloren."),
					cancelLabel: H(y)("rechnungswerk", "Weiter bearbeiten"),
					confirmLabel: H(y)("rechnungswerk", "Verwerfen"),
					destructive: "",
					onClose: t[59] ||= (e) => rr(!1),
					onConfirm: t[60] ||= (e) => rr(!0)
				}, null, 8, [
					"open",
					"name",
					"message",
					"cancelLabel",
					"confirmLabel"
				]),
				g.value ? q("", !0) : (Y(), R(a5, {
					key: 15,
					open: _e.value,
					invoice: S.value,
					defaultBody: en.value,
					saving: ge.value,
					kind: p.value ? "quote" : "invoice",
					onClose: t[61] ||= (e) => _e.value = !1,
					onSend: ei
				}, null, 8, [
					"open",
					"invoice",
					"defaultBody",
					"saving",
					"kind"
				])),
				g.value ? q("", !0) : (Y(), R(H(bn), {
					key: 16,
					open: ve.value,
					name: H(y)("rechnungswerk", "Vorschau (Entwurf)"),
					size: "large",
					"onUpdate:open": sr
				}, {
					default: M(() => [ye.value ? (Y(), V("iframe", {
						key: 0,
						src: ye.value,
						class: "preview-frame",
						title: H(y)("rechnungswerk", "Vorschau (Entwurf)")
					}, null, 8, gk)) : q("", !0)]),
					_: 1
				}, 8, ["open", "name"]))
			]);
		};
	}
}), [["__scopeId", "data-v-6e60b870"]]), vk = { class: "rw-view" }, yk = { class: "rw-view__head" }, bk = { key: 2 }, xk = { class: "rw-filterbar" }, Sk = ["onClick"], Ck = { class: "rw-chip__n" }, wk = { class: "rw-table-wrap" }, Tk = { class: "rw-table" }, Ek = { class: "num" }, eA = ["onClick"], tA = { class: "rw-status-cell" }, nA = { class: "rw-qstatus-text" }, rA = { class: "rw-nowrap" }, iA = { class: "num" }, aA = { class: "rw-col-actions" }, oA = { class: "rw-actions" }, sA = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "QuotesView",
	setup(e) {
		let t = hs(), r = eS(), i = T(""), a = [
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
		}), u = j(() => {
			switch (o.value) {
				case "open": return r.quotes.filter(s);
				case "accepted": return r.quotes.filter((e) => e.quoteStatus === "accepted");
				case "rejected": return r.quotes.filter((e) => e.quoteStatus === "rejected");
				case "converted": return r.quotes.filter((e) => e.quoteStatus === "converted");
				default: return r.quotes;
			}
		}), d = (e) => e.status === "committed" && (e.quoteStatus === "open" || e.quoteStatus === "expired" || e.quoteStatus === "accepted"), p = {
			draft: C1,
			open: d0,
			expired: x0,
			accepted: o0,
			rejected: t0,
			converted: g3,
			superseded: x3
		}, m = (e) => e ? p[e] ?? C1 : C1, h = (e) => e ? y("rechnungswerk", fy[e] ?? e) : "";
		function g(e) {
			return e ? (e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e)).toLocaleDateString() : "—";
		}
		vr(() => {
			r.fetchAll().catch((e) => {
				i.value = e.message ?? y("rechnungswerk", "Laden fehlgeschlagen");
			});
		});
		function _() {
			t.push({ name: "quote-new" });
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
				i.value = e.message ?? y("rechnungswerk", "Übernahme fehlgeschlagen");
			}
		}
		return (e, s) => (Y(), V("div", vk, [
			n("div", yk, [n("h2", null, W(H(y)("rechnungswerk", "Angebote")), 1), L(H(J), {
				variant: "primary",
				onClick: _
			}, {
				icon: M(() => [L(c1, { size: 20 })]),
				default: M(() => [B(" " + W(H(y)("rechnungswerk", "Neues Angebot")), 1)]),
				_: 1
			})]),
			i.value ? (Y(), R(H($), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : q("", !0),
			!H(r).loading && H(r).quotes.length === 0 ? (Y(), R(H(ye), {
				key: 1,
				name: H(y)("rechnungswerk", "Noch keine Angebote"),
				description: H(y)("rechnungswerk", "Lege dein erstes Angebot an.")
			}, {
				icon: M(() => [L(Eu, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(r).quotes.length > 0 ? (Y(), V("div", bk, [n("div", xk, [(Y(), V(F, null, l(a, (e) => n("button", {
				key: e.key,
				class: K(["rw-chip", { "rw-chip--active": o.value === e.key }]),
				onClick: (t) => o.value = e.key
			}, [B(W(H(y)("rechnungswerk", e.label)) + " ", 1), n("span", Ck, W(c.value[e.key]), 1)], 10, Sk)), 64))]), n("div", wk, [n("table", Tk, [n("thead", null, [n("tr", null, [
				n("th", null, W(H(y)("rechnungswerk", "Status")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Nummer")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Datum")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Gültig bis")), 1),
				n("th", Ek, W(H(y)("rechnungswerk", "Brutto")), 1),
				s[0] ||= n("th", { class: "rw-col-actions" }, null, -1)
			])]), n("tbody", null, [(Y(!0), V(F, null, l(u.value, (e) => (Y(), V("tr", {
				key: e.id,
				class: K(["rw-row-clickable", { "rw-row--overdue": e.quoteStatus === "expired" }]),
				onClick: (n) => function(e) {
					t.push({
						name: "quote-detail",
						params: { id: String(e) }
					});
				}(e.id)
			}, [
				n("td", null, [n("span", tA, [(Y(), R(f(m(e.quoteStatus)), {
					size: 20,
					class: K(["rw-sicon", `rw-qsicon--${e.quoteStatus}`]),
					title: h(e.quoteStatus)
				}, null, 8, ["class", "title"])), n("span", nA, W(h(e.quoteStatus)), 1)])]),
				n("td", rA, W(e.number ?? H(y)("rechnungswerk", "(Entwurf)")), 1),
				n("td", null, W(e.recipientName ?? "—"), 1),
				n("td", null, W(g(e.issueDate ?? e.createdAt)), 1),
				n("td", null, [n("span", { class: K({ "rw-amt-overdue": e.quoteStatus === "expired" }) }, W(g(e.validUntil)), 3)]),
				n("td", iA, W(H(i2)(e.totalCents)), 1),
				n("td", aA, [n("div", oA, [d(e) ? (Y(), R(H(J), {
					key: 0,
					variant: "tertiary",
					"aria-label": H(y)("rechnungswerk", "In Rechnung übernehmen"),
					title: H(y)("rechnungswerk", "In Rechnung übernehmen"),
					onClick: I((t) => v(e.id), ["stop"])
				}, {
					icon: M(() => [L(g3, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])) : q("", !0), e.status === "draft" ? q("", !0) : (Y(), R(H(J), {
					key: 1,
					variant: "tertiary",
					"aria-label": H(y)("rechnungswerk", "PDF herunterladen"),
					title: H(y)("rechnungswerk", "PDF herunterladen"),
					onClick: I((t) => function(e) {
						T9(e);
					}(e.id), ["stop"])
				}, {
					icon: M(() => [L(p1, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				]))])])
			], 10, eA))), 128))])])])])) : q("", !0)
		]));
	}
}), [["__scopeId", "data-v-c26e3d67"]]), cA = {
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
}, lA = ["aria-hidden", "aria-label"], uA = [
	"fill",
	"width",
	"height"
], dA = { key: 0 }, fA = /*#__PURE__*/ Z(cA, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-left-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", dA, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" }, null, -1)], 8, uA))], 16, lA);
}]]), pA = {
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
}, mA = ["aria-hidden", "aria-label"], hA = [
	"fill",
	"width",
	"height"
], gA = { key: 0 }, _A = /*#__PURE__*/ Z(pA, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", gA, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" }, null, -1)], 8, hA))], 16, mA);
}]]), vA = {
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
}, yA = ["aria-hidden", "aria-label"], bA = [
	"fill",
	"width",
	"height"
], xA = { key: 0 }, SA = /*#__PURE__*/ Z(vA, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-delimited-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", xA, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2M15 16L13 20H10L12 16H9V11H15V16M13 9V3.5L18.5 9H13Z" }, null, -1)], 8, bA))], 16, yA);
}]]), CA = {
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
}, wA = ["aria-hidden", "aria-label"], TA = [
	"fill",
	"width",
	"height"
], EA = { key: 0 }, ej = /*#__PURE__*/ Z(CA, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-pdf-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", EA, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z" }, null, -1)], 8, TA))], 16, wA);
}]]), tj = (e) => "?" + new URLSearchParams({
	from: e.from,
	to: e.to,
	basis: e.basis
}).toString(), nj = (e) => Q("/reports" + tj(e)), rj = (e, t) => {
	let n = document.createElement("a");
	n.href = um(`/reports/${e}`) + tj(t), n.download = "", n.rel = "noopener", n.style.display = "none", document.body.appendChild(n), n.click(), n.remove();
};
// src/utils/reportPeriod.ts
function ij(e) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${String(e.getFullYear()).padStart(4, "0")}-${t}-${n}`;
}
function aj(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r, 12);
}
function oj(e, t) {
	let n = t.getFullYear(), r = t.getMonth();
	switch (e) {
		case "year": return {
			from: ij(new Date(n, 0, 1, 12)),
			to: ij(new Date(n, 11, 31, 12))
		};
		case "quarter": {
			let e = r - r % 3;
			return {
				from: ij(new Date(n, e, 1, 12)),
				to: ij(new Date(n, e + 3, 0, 12))
			};
		}
		case "month": return {
			from: ij(new Date(n, r, 1, 12)),
			to: ij(new Date(n, r + 1, 0, 12))
		};
		case "week": {
			let e = (t.getDay() + 6) % 7, i = new Date(n, r, t.getDate() - e, 12), a = new Date(i.getFullYear(), i.getMonth(), i.getDate() + 6, 12);
			return {
				from: ij(i),
				to: ij(a)
			};
		}
	}
}
function sj(e, t, n) {
	let r = aj(t.from);
	switch (e) {
		case "year": return oj(e, new Date(r.getFullYear() + n, 0, 1, 12));
		case "quarter": return oj(e, new Date(r.getFullYear(), r.getMonth() + 3 * n, 1, 12));
		case "month": return oj(e, new Date(r.getFullYear(), r.getMonth() + n, 1, 12));
		case "week": return oj(e, new Date(r.getFullYear(), r.getMonth(), r.getDate() + 7 * n, 12));
	}
}
function cj(e) {
	let t = new Date(e.getFullYear(), e.getMonth(), e.getDate() + 3 - (e.getDay() + 6) % 7, 12), n = t.getFullYear(), r = new Date(n, 0, 1, 12), i = Math.round((t.getTime() - r.getTime()) / 864e5);
	return {
		week: Math.floor(i / 7) + 1,
		year: n
	};
}
function lj(e) {
	return Math.floor(e.getMonth() / 3) + 1;
}
// src/views/ReportsView.vue?vue&type=script&setup=true&lang.ts
var uj = { class: "rw-view" }, dj = { class: "rw-view__head" }, fj = { class: "rw-toolbar" }, pj = ["aria-label"], mj = ["aria-pressed", "onClick"], hj = ["aria-label"], gj = ["aria-pressed", "onClick"], _j = {
	key: 0,
	class: "rw-toolbar__nav"
}, vj = ["aria-label"], yj = ["aria-label"], bj = {
	key: 1,
	class: "rw-toolbar__nav"
}, xj = {
	class: "rw-period",
	"aria-live": "polite"
}, Sj = { class: "rw-period__label" }, Cj = { class: "rw-hint" }, wj = { class: "rw-hint" }, Tj = ["aria-busy"], Ej = { class: "rw-kpi" }, eM = { class: "rw-kpi__lab" }, tM = { class: "rw-kpi__num" }, nM = { class: "rw-kpi" }, rM = { class: "rw-kpi__lab" }, iM = { class: "rw-kpi__num" }, aM = { class: "rw-kpi" }, oM = { class: "rw-kpi__lab" }, sM = { class: "rw-kpi__num" }, cM = { class: "rw-kpi" }, lM = { class: "rw-kpi__lab" }, uM = { class: "rw-kpi__num" }, dM = ["aria-busy"], fM = { class: "rw-section" }, pM = { class: "rw-table-wrap" }, mM = { class: "rw-table" }, hM = { class: "num" }, gM = { class: "num" }, _M = { class: "num" }, vM = { class: "num" }, yM = { class: "num" }, bM = { class: "num" }, xM = { class: "rw-report-sum" }, SM = { class: "num" }, CM = { class: "num" }, wM = { class: "num" }, TM = {
	key: 0,
	class: "rw-section"
}, EM = { class: "rw-table-wrap" }, eN = { class: "rw-table" }, tN = { class: "num" }, nN = { class: "num" }, rN = { class: "num" }, iN = { class: "num" }, aN = { class: "num" }, oN = { class: "num" }, sN = { class: "num" }, cN = { class: "num" }, lN = { class: "rw-section" }, uN = { class: "rw-table-wrap" }, dN = { class: "rw-table" }, fN = { class: "num" }, pN = { class: "num" }, mN = { class: "num" }, hN = ["onClick"], gN = {
	key: 0,
	class: "rw-pill"
}, _N = {
	key: 1,
	class: "rw-pill"
}, vN = {
	key: 0,
	class: "rw-subline"
}, yN = { class: "num" }, bN = { class: "num" }, xN = { class: "num" }, SN = /* @__PURE__ */ U({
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
		}], i = hs(), a = Sy(), o = T(/* @__PURE__ */ new Date()), s = T("year"), c = T("issue"), u = T(oj("year", o.value)), d = T(u.value.from), f = T(u.value.to), p = T(null), h = T(!1), g = T(""), _ = j(() => s.value === "custom" ? !d.value || !f.value || d.value > f.value ? null : {
			from: d.value,
			to: f.value,
			basis: c.value
		} : {
			...u.value,
			basis: c.value
		}), v = j(() => s.value === "custom" && !!d.value && !!f.value && d.value > f.value), ee = j(() => _.value !== null && !!p.value && p.value.rows.length > 0);
		function b(e) {
			e === "custom" ? s.value !== "custom" && (d.value = u.value.from, f.value = u.value.to) : u.value = oj(e, o.value), s.value = e;
		}
		function x(e) {
			s.value !== "custom" && (u.value = sj(s.value, u.value, e));
		}
		let te = j(() => s.value === "custom" || u.value.from === oj(s.value, o.value).from), ne = (e) => aj(e).toLocaleDateString();
		function S(e) {
			return aj(`${e}-01`).toLocaleDateString(void 0, {
				month: "long",
				year: "numeric"
			});
		}
		let C = j(() => {
			let e = aj(u.value.from);
			switch (s.value) {
				case "year": return String(e.getFullYear());
				case "quarter": return y("rechnungswerk", "{quarter}. Quartal {year}", {
					quarter: String(lj(e)),
					year: String(e.getFullYear())
				});
				case "month": return S(u.value.from.slice(0, 7));
				case "week": {
					let { week: t, year: n } = cj(e);
					return y("rechnungswerk", "KW {week}/{year}", {
						week: String(t),
						year: String(n)
					});
				}
				default: return "";
			}
		}), re = j(() => `${ne(u.value.from)} – ${ne(u.value.to)}`), E = j(() => c.value === "payment" ? y("rechnungswerk", "Was im Zeitraum bezahlt wurde (Ist-Versteuerung, EÜR).") : y("rechnungswerk", "Was im Zeitraum in Rechnung gestellt wurde, Stornos abgezogen.")), ie = j(() => c.value === "payment" ? y("rechnungswerk", "In diesem Zeitraum ist keine Rechnung als bezahlt markiert.") : y("rechnungswerk", "In diesem Zeitraum wurde keine Rechnung festgeschrieben.")), ae = 0;
		async function oe() {
			let e = _.value;
			if (e === null) return;
			let t = ++ae;
			h.value = !0, g.value = "";
			try {
				let n = await nj(e);
				t === ae && (p.value = n);
			} catch (e) {
				t === ae && (p.value = null, g.value = e.message ?? y("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				t === ae && (h.value = !1);
			}
		}
		vr(async () => {
			try {
				await a.fetch();
			} catch {}
			let e = a.settings?.today;
			e && (o.value = aj(e), s.value !== "custom" && (u.value = oj(s.value, o.value))), w(_, oe), await oe();
		});
		function se(e) {
			_.value !== null && rj(e, _.value);
		}
		return (e, a) => (Y(), V("div", uj, [
			n("div", dj, [n("h2", null, W(H(y)("rechnungswerk", "Auswertung")), 1), L(H(m), {
				menuName: H(y)("rechnungswerk", "Exportieren"),
				disabled: !ee.value
			}, {
				icon: M(() => [L(p1, { size: 20 })]),
				default: M(() => [L(H(he), {
					closeAfterClick: !0,
					onClick: a[0] ||= (e) => se("csv")
				}, {
					icon: M(() => [L(SA, { size: 20 })]),
					default: M(() => [B(" " + W(H(y)("rechnungswerk", "Als CSV")), 1)]),
					_: 1
				}), L(H(he), {
					closeAfterClick: !0,
					onClick: a[1] ||= (e) => se("pdf")
				}, {
					icon: M(() => [L(ej, { size: 20 })]),
					default: M(() => [B(" " + W(H(y)("rechnungswerk", "Als PDF")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, ["menuName", "disabled"])]),
			n("div", fj, [
				n("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": H(y)("rechnungswerk", "Zeitraum")
				}, [(Y(), V(F, null, l(t, (e) => n("button", {
					key: e.key,
					type: "button",
					class: K(["rw-seg__btn", { active: s.value === e.key }]),
					"aria-pressed": s.value === e.key,
					onClick: (t) => b(e.key)
				}, W(H(y)("rechnungswerk", e.label)), 11, mj)), 64))], 8, pj),
				n("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": H(y)("rechnungswerk", "Grundlage")
				}, [(Y(), V(F, null, l(r, (e) => n("button", {
					key: e.key,
					type: "button",
					class: K(["rw-seg__btn", { active: c.value === e.key }]),
					"aria-pressed": c.value === e.key,
					onClick: (t) => c.value = e.key
				}, W(H(y)("rechnungswerk", e.label)), 11, gj)), 64))], 8, hj),
				s.value === "custom" ? (Y(), V("div", _j, [
					X(n("input", {
						"onUpdate:modelValue": a[2] ||= (e) => d.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": H(y)("rechnungswerk", "Von")
					}, null, 8, vj), [[D, d.value]]),
					a[7] ||= n("span", null, "–", -1),
					X(n("input", {
						"onUpdate:modelValue": a[3] ||= (e) => f.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": H(y)("rechnungswerk", "Bis")
					}, null, 8, yj), [[D, f.value]])
				])) : (Y(), V("div", bj, [
					L(H(J), {
						variant: "tertiary",
						"aria-label": H(y)("rechnungswerk", "Vorheriger Zeitraum"),
						title: H(y)("rechnungswerk", "Vorheriger Zeitraum"),
						onClick: a[4] ||= (e) => x(-1)
					}, {
						icon: M(() => [L(fA, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					n("div", xj, [n("span", Sj, W(C.value), 1), n("span", Cj, W(re.value), 1)]),
					L(H(J), {
						variant: "tertiary",
						"aria-label": H(y)("rechnungswerk", "Nächster Zeitraum"),
						title: H(y)("rechnungswerk", "Nächster Zeitraum"),
						onClick: a[5] ||= (e) => x(1)
					}, {
						icon: M(() => [L(_A, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					te.value ? q("", !0) : (Y(), R(H(J), {
						key: 0,
						variant: "tertiary",
						onClick: a[6] ||= (e) => b(s.value)
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Heute")), 1)]),
						_: 1
					}))
				]))
			]),
			n("p", wj, W(E.value), 1),
			c.value === "payment" ? (Y(), R(H($), {
				key: 0,
				type: "info",
				text: H(y)("rechnungswerk", "Hier zählen nur Rechnungen, die als bezahlt markiert sind. Ohne gepflegtes Zahldatum fehlt eine Rechnung in dieser Ansicht.")
			}, null, 8, ["text"])) : q("", !0),
			v.value ? (Y(), R(H($), {
				key: 1,
				type: "warning",
				text: H(y)("rechnungswerk", "Der Beginn des Zeitraums liegt nach seinem Ende.")
			}, null, 8, ["text"])) : q("", !0),
			g.value ? (Y(), R(H($), {
				key: 2,
				type: "error",
				text: g.value
			}, null, 8, ["text"])) : q("", !0),
			h.value && !p.value ? (Y(), R(H(xe), {
				key: 3,
				size: 44,
				class: "rw-report-loading"
			})) : q("", !0),
			p.value ? (Y(), V(F, { key: 4 }, [n("div", {
				class: K(["rw-kpis", { "rw-report--stale": h.value || v.value }]),
				"aria-busy": h.value
			}, [
				n("div", Ej, [n("div", eM, W(H(y)("rechnungswerk", "Netto")), 1), n("div", tM, W(H(i2)(p.value.totals.netCents)), 1)]),
				n("div", nM, [n("div", rM, W(H(y)("rechnungswerk", "USt")), 1), n("div", iM, W(H(i2)(p.value.totals.taxCents)), 1)]),
				n("div", aM, [n("div", oM, W(H(y)("rechnungswerk", "Brutto")), 1), n("div", sM, W(H(i2)(p.value.totals.grossCents)), 1)]),
				n("div", cM, [n("div", lM, W(H(y)("rechnungswerk", "Belege")), 1), n("div", uM, W(p.value.totals.count), 1)])
			], 10, Tj), p.value.rows.length === 0 ? (Y(), R(H(ye), {
				key: 0,
				name: H(y)("rechnungswerk", "Keine Belege im Zeitraum."),
				description: ie.value
			}, {
				icon: M(() => [L(wd, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : (Y(), V("div", {
				key: 1,
				class: K({ "rw-report--stale": h.value || v.value }),
				"aria-busy": h.value
			}, [
				n("section", fM, [n("h3", null, W(H(y)("rechnungswerk", "Nach Steuersatz")), 1), n("div", pM, [n("table", mM, [n("thead", null, [n("tr", null, [
					n("th", null, W(H(y)("rechnungswerk", "Steuerfall")), 1),
					n("th", hM, W(H(y)("rechnungswerk", "Netto")), 1),
					n("th", gM, W(H(y)("rechnungswerk", "USt")), 1),
					n("th", _M, W(H(y)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(Y(!0), V(F, null, l(p.value.taxGroups, (e) => (Y(), V("tr", { key: `${e.category}:${e.rateBp}` }, [
					n("td", null, W(e.label), 1),
					n("td", vM, W(H(i2)(e.netCents)), 1),
					n("td", yM, W(H(i2)(e.taxCents)), 1),
					n("td", bM, W(H(i2)(e.netCents + e.taxCents)), 1)
				]))), 128)), n("tr", xM, [
					n("td", null, W(H(y)("rechnungswerk", "Summe")), 1),
					n("td", SM, W(H(i2)(p.value.totals.netCents)), 1),
					n("td", CM, W(H(i2)(p.value.totals.taxCents)), 1),
					n("td", wM, W(H(i2)(p.value.totals.grossCents)), 1)
				])])])])]),
				p.value.months.length > 1 ? (Y(), V("section", TM, [n("h3", null, W(H(y)("rechnungswerk", "Nach Monat")), 1), n("div", EM, [n("table", eN, [n("thead", null, [n("tr", null, [
					n("th", null, W(H(y)("rechnungswerk", "Monat")), 1),
					n("th", tN, W(H(y)("rechnungswerk", "Belege")), 1),
					n("th", nN, W(H(y)("rechnungswerk", "Netto")), 1),
					n("th", rN, W(H(y)("rechnungswerk", "USt")), 1),
					n("th", iN, W(H(y)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(Y(!0), V(F, null, l(p.value.months, (e) => (Y(), V("tr", { key: e.month }, [
					n("td", null, W(S(e.month)), 1),
					n("td", aN, W(e.count), 1),
					n("td", oN, W(H(i2)(e.netCents)), 1),
					n("td", sN, W(H(i2)(e.taxCents)), 1),
					n("td", cN, W(H(i2)(e.grossCents)), 1)
				]))), 128))])])])])) : q("", !0),
				n("section", lN, [n("h3", null, W(H(y)("rechnungswerk", "Belege")), 1), n("div", uN, [n("table", dN, [n("thead", null, [n("tr", null, [
					n("th", null, W(c.value === "payment" ? H(y)("rechnungswerk", "Zahldatum") : H(y)("rechnungswerk", "Rechnungsdatum")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Nummer")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
					n("th", fN, W(H(y)("rechnungswerk", "Netto")), 1),
					n("th", pN, W(H(y)("rechnungswerk", "USt")), 1),
					n("th", mN, W(H(y)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(Y(!0), V(F, null, l(p.value.rows, (e) => (Y(), V("tr", {
					key: e.id,
					class: "rw-row-clickable",
					onClick: (t) => function(e) {
						i.push({
							name: "invoice-detail",
							params: { id: String(e) }
						});
					}(e.id)
				}, [
					n("td", null, W(ne(e.date)), 1),
					n("td", null, [B(W(e.number) + " ", 1), e.invoiceType === "cancellation" ? (Y(), V("span", gN, W(H(y)("rechnungswerk", "Storno")), 1)) : e.status === "cancelled" ? (Y(), V("span", _N, W(H(y)("rechnungswerk", "Storniert")), 1)) : q("", !0)]),
					n("td", null, [B(W(e.recipientName ?? "—") + " ", 1), e.taxLabel ? (Y(), V("div", vN, W(e.taxLabel), 1)) : q("", !0)]),
					n("td", yN, W(H(i2)(e.netCents)), 1),
					n("td", bN, W(H(i2)(e.taxCents)), 1),
					n("td", xN, W(H(i2)(e.grossCents)), 1)
				], 8, hN))), 128))])])])])
			], 10, dM))], 64)) : q("", !0)
		]));
	}
}), CN = { class: "product-modal" }, wN = { class: "field" }, TN = { class: "field" }, EN = { class: "field-row" }, eP = { class: "field" }, tP = ["value"], nP = { class: "field" }, rP = { class: "field" }, iP = ["value"], aP = { class: "field" }, oP = ["placeholder"], sP = { class: "hint" }, cP = { class: "actions" }, lP = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "ProductEditModal",
	props: {
		open: { type: Boolean },
		product: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = Sy(), i = e, a = t, o = T(null), s = Tn({
			name: "",
			description: "",
			defaultUnitCode: "C62",
			defaultUnitLabel: "",
			defaultTaxRateBp: 1900
		}), c = T("0,00");
		function u() {
			Ty(c.value) !== null && (c.value = t2(n2(c.value)));
		}
		let d = j(() => i.product ? y("rechnungswerk", "Produkt bearbeiten") : y("rechnungswerk", "Produkt anlegen")), f = j(() => s.name.trim() !== "");
		w(() => i.open, (e) => {
			if (!e) return;
			let t = i.product;
			s.name = t?.name ?? "", s.description = t?.description ?? "", s.defaultUnitCode = t?.defaultUnitCode ?? "C62", s.defaultUnitLabel = t?.defaultUnitLabel ?? "", s.defaultTaxRateBp = t?.defaultTaxRateBp ?? 1900, c.value = t2(t?.defaultPriceE4 ?? 0), gn(() => o.value?.focus());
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
		return (t, i) => e.open ? (Y(), R(H(_r), {
			key: 0,
			name: d.value,
			onKeydown: i[7] ||= E((e) => H(bm)(e, () => t.$emit("close")), ["esc"]),
			onClose: i[8] ||= (e) => t.$emit("close")
		}, {
			default: M(() => [n("div", CN, [
				n("h2", null, W(d.value), 1),
				n("label", wN, [n("span", null, W(H(y)("rechnungswerk", "Name")) + " *", 1), X(n("input", {
					ref_key: "nameInput",
					ref: o,
					"onUpdate:modelValue": i[0] ||= (e) => s.name = e,
					class: "input",
					type: "text"
				}, null, 512), [[D, s.name]])]),
				n("label", TN, [n("span", null, W(H(y)("rechnungswerk", "Beschreibung")), 1), X(n("textarea", {
					"onUpdate:modelValue": i[1] ||= (e) => s.description = e,
					class: "input",
					rows: "2"
				}, null, 512), [[D, s.description]])]),
				n("div", EN, [
					n("label", eP, [n("span", null, W(H(y)("rechnungswerk", "Einheit")), 1), X(n("select", {
						"onUpdate:modelValue": i[2] ||= (e) => s.defaultUnitCode = e,
						class: "input"
					}, [(Y(!0), V(F, null, l(H(iy), (e) => (Y(), V("option", {
						key: e,
						value: e
					}, W(H(y)("rechnungswerk", H(ay)[e])), 9, tP))), 128))], 512), [[x, s.defaultUnitCode]])]),
					n("label", nP, [n("span", null, W(H(y)("rechnungswerk", "Standard-Preis (€)")), 1), X(n("input", {
						"onUpdate:modelValue": i[3] ||= (e) => c.value = e,
						class: "input",
						type: "text",
						inputmode: "decimal",
						onBlur: u
					}, null, 544), [[D, c.value]])]),
					n("label", rP, [n("span", null, W(H(y)("rechnungswerk", "USt-Satz")), 1), X(n("select", {
						"onUpdate:modelValue": i[4] ||= (e) => s.defaultTaxRateBp = e,
						class: "input"
					}, [(Y(!0), V(F, null, l(H(r).rateOptions(s.defaultTaxRateBp), (e) => (Y(), V("option", {
						key: e.rateBp,
						value: e.rateBp
					}, W(H(a2)(e.rateBp)), 9, iP))), 128))], 512), [[
						x,
						s.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])
				]),
				n("label", aP, [
					n("span", null, W(H(y)("rechnungswerk", "Eigene Einheit (optional)")), 1),
					X(n("input", {
						"onUpdate:modelValue": i[5] ||= (e) => s.defaultUnitLabel = e,
						class: "input",
						type: "text",
						maxlength: "64",
						placeholder: H(y)("rechnungswerk", "z. B. Personen, Sitzung")
					}, null, 8, oP), [[D, s.defaultUnitLabel]]),
					n("span", sP, W(H(y)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF. In der E-Rechnung wird die Einheit generisch (Stück) abgebildet, damit sie gültig bleibt.")), 1)
				]),
				n("div", cP, [L(H(J), { onClick: i[6] ||= (e) => t.$emit("close") }, {
					default: M(() => [B(W(H(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(H(J), {
					variant: "primary",
					disabled: e.saving || !f.value,
					onClick: p
				}, {
					default: M(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : q("", !0);
	}
}), [["__scopeId", "data-v-03ba6684"]]), uP = { class: "rw-view" }, dP = { class: "rw-view__head" }, fP = {
	key: 2,
	class: "rw-table-wrap"
}, pP = { class: "rw-table" }, mP = { class: "num" }, hP = { class: "num" }, gP = ["onClick"], _P = {
	key: 0,
	class: "rw-muted"
}, vP = { class: "num" }, yP = { class: "num" }, bP = { class: "rw-col-actions" }, xP = { class: "rw-actions" }, SP = /* @__PURE__ */ U({
	__name: "ProductsView",
	setup(e) {
		let t = gS(), r = T(!1), i = T(null), a = T(null), o = T(""), s = (e) => ay[e] ?? e;
		function c(e, t) {
			let n = e.message ?? t;
			o.value = n, console.error("[rechnungswerk] products:", e);
		}
		vr(() => {
			t.fetchAll().catch((e) => c(e, y("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function u() {
			i.value = null, r.value = !0;
		}
		async function d(e) {
			o.value = "";
			try {
				i.value ? await t.update(i.value.id, e) : await t.create(e), r.value = !1;
			} catch (e) {
				c(e, y("rechnungswerk", "Speichern fehlgeschlagen"));
			}
		}
		async function f() {
			let e = a.value;
			if (a.value = null, e) {
				o.value = "";
				try {
					await t.remove(e.id);
				} catch (e) {
					c(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, c) => (Y(), V("div", uP, [
			n("div", dP, [n("h2", null, W(H(y)("rechnungswerk", "Produkte")), 1), L(H(J), {
				variant: "primary",
				onClick: u
			}, {
				icon: M(() => [L(c1, { size: 20 })]),
				default: M(() => [B(" " + W(H(y)("rechnungswerk", "Produkt anlegen")), 1)]),
				_: 1
			})]),
			o.value ? (Y(), R(H($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : q("", !0),
			!H(t).loading && H(t).products.length === 0 ? (Y(), R(H(ye), {
				key: 1,
				name: H(y)("rechnungswerk", "Noch keine Produkte"),
				description: H(y)("rechnungswerk", "Pflege wiederkehrende Leistungen, um sie schnell in Rechnungen zu übernehmen.")
			}, {
				icon: M(() => [L(ld, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(t).products.length > 0 ? (Y(), V("div", fP, [n("table", pP, [n("thead", null, [n("tr", null, [
				n("th", null, W(H(y)("rechnungswerk", "Name")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Einheit")), 1),
				n("th", mP, W(H(y)("rechnungswerk", "Preis")), 1),
				n("th", hP, W(H(y)("rechnungswerk", "USt")), 1),
				c[2] ||= n("th", { class: "num" }, null, -1)
			])]), n("tbody", null, [(Y(!0), V(F, null, l(H(t).products, (e) => (Y(), V("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => function(e) {
					i.value = e, r.value = !0;
				}(e)
			}, [
				n("td", null, [B(W(e.name) + " ", 1), e.description ? (Y(), V("div", _P, W(e.description), 1)) : q("", !0)]),
				n("td", null, W(e.defaultUnitLabel || H(y)("rechnungswerk", s(e.defaultUnitCode))), 1),
				n("td", vP, W(H(r2)(e.defaultPriceE4)), 1),
				n("td", yP, W(H(a2)(e.defaultTaxRateBp)), 1),
				n("td", bP, [n("div", xP, [L(H(J), {
					variant: "tertiary",
					"aria-label": H(y)("rechnungswerk", "Löschen"),
					title: H(y)("rechnungswerk", "Löschen"),
					onClick: I((t) => function(e) {
						a.value = e;
					}(e), ["stop"])
				}, {
					icon: M(() => [L(C4, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, gP))), 128))])])])) : q("", !0),
			L(lP, {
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
			L(u8, {
				open: a.value !== null,
				name: H(y)("rechnungswerk", "Produkt löschen"),
				message: a.value ? H(y)("rechnungswerk", "„{name}“ wirklich löschen?", { name: a.value.name }) : "",
				confirmLabel: H(y)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: c[1] ||= (e) => a.value = null,
				onConfirm: f
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), CP = {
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
}, wP = ["aria-hidden", "aria-label"], TP = [
	"fill",
	"width",
	"height"
], EP = { key: 0 }, eF = /*#__PURE__*/ Z(CP, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon star-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", EP, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z" }, null, -1)], 8, TP))], 16, wP);
}]]), tF = { class: "snippet-modal" }, nF = { class: "field" }, rF = ["placeholder"], iF = { class: "field-row" }, aF = { class: "field" }, oF = ["value"], sF = { class: "field" }, cF = ["value"], lF = { class: "field" }, uF = { class: "hint" }, dF = { class: "actions" }, fF = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "TextSnippetEditModal",
	props: {
		open: { type: Boolean },
		snippet: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = ["invoice", "quote"], i = ["opening", "closing"], a = e, o = t, s = T(null), c = Tn({
			label: "",
			docType: "invoice",
			slot: "opening",
			content: "",
			isDefault: !1
		}), u = j(() => a.snippet ? y("rechnungswerk", "Textbaustein bearbeiten") : y("rechnungswerk", "Textbaustein anlegen")), d = j(() => c.label.trim() !== "");
		w(() => a.open, (e) => {
			if (!e) return;
			let t = a.snippet;
			c.label = t?.label ?? "", c.docType = t?.docType ?? "invoice", c.slot = t?.slot ?? "opening", c.content = t?.content ?? "", c.isDefault = t?.isDefault ?? !1, gn(() => s.value?.focus());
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
		return (t, a) => e.open ? (Y(), R(H(_r), {
			key: 0,
			name: u.value,
			onKeydown: a[6] ||= E((e) => H(bm)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[7] ||= (e) => t.$emit("close")
		}, {
			default: M(() => [n("div", tF, [
				n("h2", null, W(u.value), 1),
				n("label", nF, [n("span", null, W(H(y)("rechnungswerk", "Name")) + " *", 1), X(n("input", {
					ref_key: "nameInput",
					ref: s,
					"onUpdate:modelValue": a[0] ||= (e) => c.label = e,
					class: "input",
					type: "text",
					placeholder: H(y)("rechnungswerk", "z. B. Neukunde, Mahnfreundlich")
				}, null, 8, rF), [[D, c.label]])]),
				n("div", iF, [n("label", aF, [n("span", null, W(H(y)("rechnungswerk", "Dokument")), 1), X(n("select", {
					"onUpdate:modelValue": a[1] ||= (e) => c.docType = e,
					class: "input"
				}, [(Y(), V(F, null, l(r, (e) => n("option", {
					key: e,
					value: e
				}, W(H(y)("rechnungswerk", H(cy)[e])), 9, oF)), 64))], 512), [[x, c.docType]])]), n("label", sF, [n("span", null, W(H(y)("rechnungswerk", "Textbereich")), 1), X(n("select", {
					"onUpdate:modelValue": a[2] ||= (e) => c.slot = e,
					class: "input"
				}, [(Y(), V(F, null, l(i, (e) => n("option", {
					key: e,
					value: e
				}, W(H(y)("rechnungswerk", H(ly)[e])), 9, cF)), 64))], 512), [[x, c.slot]])])]),
				n("label", lF, [n("span", null, W(H(y)("rechnungswerk", "Text")), 1), X(n("textarea", {
					"onUpdate:modelValue": a[3] ||= (e) => c.content = e,
					class: "input",
					rows: "6"
				}, null, 512), [[D, c.content]])]),
				L(H(ht), {
					modelValue: c.isDefault,
					"onUpdate:modelValue": a[4] ||= (e) => c.isDefault = e
				}, {
					default: M(() => [B(W(H(y)("rechnungswerk", "Als Standard für neue Dokumente verwenden")), 1)]),
					_: 1
				}, 8, ["modelValue"]),
				n("p", uF, W(H(y)("rechnungswerk", "Der Standard-Baustein füllt neue Dokumente dieses Typs automatisch vor. Je Dokument und Textbereich gibt es genau einen Standard.")), 1),
				n("div", dF, [L(H(J), { onClick: a[5] ||= (e) => t.$emit("close") }, {
					default: M(() => [B(W(H(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(H(J), {
					variant: "primary",
					disabled: e.saving || !d.value,
					onClick: f
				}, {
					default: M(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : q("", !0);
	}
}), [["__scopeId", "data-v-b60fbea6"]]), pF = { class: "rw-view" }, mF = { class: "rw-view__head" }, hF = { class: "rw-muted rw-intro" }, gF = {
	key: 2,
	class: "rw-snippet-groups"
}, _F = { class: "rw-snippet-group__head" }, vF = { class: "rw-table-wrap" }, yF = { class: "rw-table" }, bF = ["onClick"], xF = {
	key: 0,
	class: "rw-muted rw-snippet-content"
}, SF = { class: "rw-snippet-actions" }, CF = { class: "rw-actions" }, wF = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "TextSnippetsView",
	setup(e) {
		let t = SS(), r = ["invoice", "quote"], i = ["opening", "closing"], a = j(() => {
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
		}), o = T(!1), s = T(null), c = T(null), u = T("");
		function d(e, t) {
			let n = e.message ?? t;
			u.value = n, console.error("[rechnungswerk] text-snippets:", e);
		}
		vr(() => {
			t.fetchAll().catch((e) => d(e, y("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function f() {
			s.value = null, o.value = !0;
		}
		async function p(e) {
			if (!e.isDefault) {
				u.value = "";
				try {
					await t.update(e.id, { isDefault: !0 });
				} catch (e) {
					d(e, y("rechnungswerk", "Speichern fehlgeschlagen"));
				}
			}
		}
		async function m(e) {
			u.value = "";
			try {
				s.value ? await t.update(s.value.id, e) : await t.create(e), o.value = !1;
			} catch (e) {
				d(e, y("rechnungswerk", "Speichern fehlgeschlagen"));
			}
		}
		async function h() {
			let e = c.value;
			if (c.value = null, e) {
				u.value = "";
				try {
					await t.remove(e.id);
				} catch (e) {
					d(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, r) => (Y(), V("div", pF, [
			n("div", mF, [n("h2", null, W(H(y)("rechnungswerk", "Textbausteine")), 1), L(H(J), {
				variant: "primary",
				onClick: f
			}, {
				icon: M(() => [L(c1, { size: 20 })]),
				default: M(() => [B(" " + W(H(y)("rechnungswerk", "Textbaustein anlegen")), 1)]),
				_: 1
			})]),
			n("p", hF, W(H(y)("rechnungswerk", "Pflege wiederverwendbare Anrede-/Einleitungs- und Schlusstexte – getrennt für Rechnungen und Angebote. Beim Anlegen eines Dokuments füllt der jeweilige Standard-Baustein die Texte vor; weitere Bausteine lassen sich im Editor per Klick einfügen.")), 1),
			u.value ? (Y(), R(H($), {
				key: 0,
				type: "error",
				text: u.value
			}, null, 8, ["text"])) : q("", !0),
			!H(t).loading && H(t).snippets.length === 0 ? (Y(), R(H(ye), {
				key: 1,
				name: H(y)("rechnungswerk", "Noch keine Textbausteine"),
				description: H(y)("rechnungswerk", "Lege wiederkehrende Einleitungs- und Schlusstexte an, um sie schnell in Dokumente zu übernehmen.")
			}, {
				icon: M(() => [L(md, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(t).snippets.length > 0 ? (Y(), V("div", gF, [(Y(!0), V(F, null, l(a.value, (e) => (Y(), V("section", {
				key: e.key,
				class: "rw-snippet-group"
			}, [n("h3", _F, [
				B(W(H(y)("rechnungswerk", H(cy)[e.docType])) + " ", 1),
				r[2] ||= n("span", { class: "rw-snippet-group__sep" }, "–", -1),
				B(" " + W(H(y)("rechnungswerk", H(ly)[e.slot])), 1)
			]), n("div", vF, [n("table", yF, [n("tbody", null, [(Y(!0), V(F, null, l(e.items, (e) => (Y(), V("tr", {
				key: e.id,
				class: "rw-row-clickable rw-snippet-row",
				onClick: (t) => function(e) {
					s.value = e, o.value = !0;
				}(e)
			}, [n("td", null, [n("strong", null, W(e.label), 1), e.content ? (Y(), V("div", xF, W(e.content), 1)) : q("", !0)]), n("td", SF, [n("div", CF, [L(H(J), {
				variant: "tertiary",
				"aria-label": e.isDefault ? H(y)("rechnungswerk", "Standard-Vorlage") : H(y)("rechnungswerk", "Als Standard festlegen"),
				title: e.isDefault ? H(y)("rechnungswerk", "Standard-Vorlage") : H(y)("rechnungswerk", "Als Standard festlegen"),
				onClick: I((t) => p(e), ["stop"])
			}, {
				icon: M(() => [e.isDefault ? (Y(), R(im, {
					key: 0,
					size: 20,
					class: "rw-star rw-star--active"
				})) : (Y(), R(eF, {
					key: 1,
					size: 20,
					class: "rw-star"
				}))]),
				_: 2
			}, 1032, [
				"aria-label",
				"title",
				"onClick"
			]), L(H(J), {
				variant: "tertiary",
				"aria-label": H(y)("rechnungswerk", "Löschen"),
				title: H(y)("rechnungswerk", "Löschen"),
				onClick: I((t) => function(e) {
					c.value = e;
				}(e), ["stop"])
			}, {
				icon: M(() => [L(C4, { size: 20 })]),
				_: 1
			}, 8, [
				"aria-label",
				"title",
				"onClick"
			])])])], 8, bF))), 128))])])])]))), 128))])) : q("", !0),
			L(fF, {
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
			L(u8, {
				open: c.value !== null,
				name: H(y)("rechnungswerk", "Textbaustein löschen"),
				message: c.value ? H(y)("rechnungswerk", "„{name}“ wirklich löschen?", { name: c.value.label }) : "",
				confirmLabel: H(y)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: r[1] ||= (e) => c.value = null,
				onConfirm: h
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-c438c8e2"]]), TF = {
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
}, EF = ["aria-hidden", "aria-label"], eI = [
	"fill",
	"width",
	"height"
], tI = { key: 0 }, nI = /*#__PURE__*/ Z(TF, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon account-arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", tI, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14" }, null, -1)], 8, eI))], 16, EF);
}]]), rI = { class: "rw-mandates" }, iI = {
	key: 1,
	class: "rw-mandates__wrap"
}, aI = { class: "rw-mandates__table" }, oI = { class: "rw-mandates__muted" }, sI = { class: "rw-mandates__iban" }, cI = {
	key: 2,
	class: "rw-mandates__muted"
}, lI = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "CustomerMandates",
	props: { customerId: {} },
	setup(e) {
		let t = e, r = T([]), i = T(!1), a = T(!1), o = T(""), s = T(null);
		async function c() {
			try {
				r.value = await x5(t.customerId), o.value = "";
			} catch (e) {
				o.value = e.message ?? y("rechnungswerk", "Mandate konnten nicht geladen werden.");
			} finally {
				i.value = !0;
			}
		}
		async function u() {
			let e = s.value;
			if (s.value = null, e !== null) {
				a.value = !0;
				try {
					await C5(e.id), await c();
				} catch (e) {
					o.value = e.message ?? y("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					a.value = !1;
				}
			}
		}
		return w(() => t.customerId, c), vr(c), (e, t) => (Y(), V("div", rI, [
			o.value ? (Y(), R(H($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : q("", !0),
			r.value.length > 0 ? (Y(), V("div", iI, [n("table", aI, [n("thead", null, [n("tr", null, [
				n("th", null, W(H(y)("rechnungswerk", "Referenz")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Art")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Konto")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Unterschrift")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Status")), 1)
			])]), n("tbody", null, [(Y(!0), V(F, null, l(r.value, (e) => {
				var t;
				return Y(), V("tr", {
					key: e.id,
					class: K({ "rw-mandates__row--inactive": e.status !== "active" })
				}, [
					n("td", null, W(e.reference), 1),
					n("td", null, [B(W(e.scheme === "B2B" ? y("rechnungswerk", "Firmenlastschrift") : y("rechnungswerk", "Basislastschrift")) + " ", 1), n("div", oI, W(e.recurring ? H(y)("rechnungswerk", "wiederkehrend") : H(y)("rechnungswerk", "einmalig")), 1)]),
					n("td", null, [B(W(e.accountHolder) + " ", 1), n("div", sI, W(e.ibanMasked), 1)]),
					n("td", null, W(function(e) {
						let [t, n, r] = e.split("-").map(Number);
						return new Date(t, n - 1, r).toLocaleDateString();
					}(e.signedAt)), 1),
					n("td", null, [B(W((t = e.status) === "revoked" ? y("rechnungswerk", "Widerrufen") : t === "expired" ? y("rechnungswerk", "Abgelaufen") : t === "completed" ? y("rechnungswerk", "Beendet") : y("rechnungswerk", "Aktiv")) + " ", 1), e.status !== "revoked" && e.status !== "completed" ? (Y(), R(H(J), {
						key: 0,
						variant: "tertiary",
						disabled: a.value,
						onClick: (t) => s.value = e
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Widerrufen")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : q("", !0)])
				], 2);
			}), 128))])])])) : i.value ? (Y(), V("p", cI, W(H(y)("rechnungswerk", "Für diesen Kunden sind keine SEPA-Mandate hinterlegt.")), 1)) : q("", !0),
			L(u8, {
				open: s.value !== null,
				name: H(y)("rechnungswerk", "Mandat widerrufen"),
				message: s.value ? H(y)("rechnungswerk", "Mandat {reference} widerrufen? Danach wird darüber nichts mehr eingezogen. Ein Widerruf lässt sich nicht rückgängig machen.", { reference: s.value.reference }) : "",
				confirmLabel: H(y)("rechnungswerk", "Widerrufen"),
				destructive: "",
				onClose: t[0] ||= (e) => s.value = null,
				onConfirm: u
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-4c6d9efd"]]), uI = { class: "customer-modal" }, dI = { class: "form-section" }, fI = { class: "row" }, pI = { class: "field" }, mI = { class: "field" }, hI = { class: "row" }, gI = { class: "field" }, _I = { class: "field" }, vI = { class: "hint" }, yI = { class: "form-section" }, bI = { class: "field" }, xI = ["placeholder"], SI = { class: "hint" }, CI = { class: "field" }, wI = { class: "row" }, TI = { class: "field" }, EI = { class: "field" }, eL = { class: "row" }, tL = { class: "field" }, nL = { class: "form-section" }, rL = { class: "row" }, iL = { class: "field" }, aL = { class: "field" }, oL = { class: "field" }, sL = { class: "form-section" }, cL = { class: "field" }, lL = { class: "row" }, uL = { class: "field" }, dL = { class: "field" }, fL = { class: "field" }, pL = {
	key: 0,
	class: "form-section"
}, mL = { class: "hint" }, hL = { class: "form-section" }, gL = { class: "row" }, _L = { class: "field" }, vL = { class: "field" }, yL = { value: "" }, bL = ["value"], xL = { class: "field" }, SL = { class: "actions" }, CL = /*#__PURE__*/ Z(/* @__PURE__ */ U({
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
		let r = Sy(), i = __(), a = e, o = t, s = T(null), c = () => ({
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
		}), u = Tn(c()), d = T(""), f = T(""), p = j(() => a.customer ? y("rechnungswerk", "Kunde bearbeiten") : y("rechnungswerk", "Kunde anlegen")), m = j(() => {
			let e = u.customerNumber.trim().toLowerCase();
			return e !== "" && (a.takenNumbers ?? []).includes(e);
		}), h = j(() => u.customerNumber.trim() !== "" && u.name.trim() !== "" && !m.value);
		w(() => a.open, (e) => {
			if (!e) return;
			let t = a.customer;
			Object.assign(u, c()), t ? (u.customerNumber = t.customerNumber ?? "", u.name = t.name ?? "", u.vatId = t.vatId ?? "", u.supplierNumber = t.supplierNumber ?? "", u.addressAddition = t.addressAddition ?? "", u.address = t.address ?? "", u.postalCode = t.postalCode ?? "", u.city = t.city ?? "", u.country = t.country ?? "DE", u.contactPerson = t.contactPerson ?? "", u.phone = t.phone ?? "", u.email = t.email ?? "", u.bankAccountHolder = t.bankAccountHolder ?? "", u.iban = t.iban ?? "", u.bic = t.bic ?? "", u.bankName = t.bankName ?? "", u.note = t.note ?? "", d.value = t.defaultPaymentTermDays == null ? "" : String(t.defaultPaymentTermDays), f.value = t.defaultTaxRateBp == null ? "" : String(t.defaultTaxRateBp)) : a.prefill && Object.assign(u, {
				...c(),
				...g(a.prefill)
			}), gn(() => s.value?.focus());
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
				customerNumber: u.customerNumber.trim(),
				name: u.name.trim(),
				vatId: _(u.vatId),
				supplierNumber: _(u.supplierNumber),
				addressAddition: _(u.addressAddition),
				address: _(u.address),
				postalCode: _(u.postalCode),
				city: _(u.city),
				country: u.country.trim() === "" ? "DE" : u.country.trim().toUpperCase(),
				contactPerson: _(u.contactPerson),
				phone: _(u.phone),
				email: _(u.email),
				bankAccountHolder: _(u.bankAccountHolder),
				iban: _(u.iban),
				bic: _(u.bic),
				bankName: _(u.bankName),
				defaultPaymentTermDays: String(d.value).trim() === "" ? null : Math.max(0, Number(d.value)),
				defaultTaxRateBp: f.value === "" ? null : Number(f.value),
				note: _(u.note)
			});
		}
		return (t, a) => e.open ? (Y(), R(H(_r), {
			key: 0,
			name: p.value,
			onKeydown: a[20] ||= E((e) => H(bm)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[21] ||= (e) => t.$emit("close")
		}, {
			default: M(() => [n("div", uI, [
				n("h2", null, W(p.value), 1),
				n("div", dI, [
					n("h3", null, W(H(y)("rechnungswerk", "Stammdaten")), 1),
					n("div", fI, [n("label", pI, [n("span", null, W(H(y)("rechnungswerk", "Kundennr.")) + " *", 1), X(n("input", {
						ref_key: "numberInput",
						ref: s,
						"onUpdate:modelValue": a[0] ||= (e) => u.customerNumber = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.customerNumber]])]), n("label", mI, [n("span", null, W(H(y)("rechnungswerk", "Name / Firma")) + " *", 1), X(n("input", {
						"onUpdate:modelValue": a[1] ||= (e) => u.name = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.name]])])]),
					m.value ? (Y(), R(H($), {
						key: 0,
						type: "error",
						text: H(y)("rechnungswerk", "Die Kundennummer {number} ist bereits vergeben. Bitte eine andere wählen.", { number: u.customerNumber.trim() })
					}, null, 8, ["text"])) : q("", !0),
					n("div", hI, [n("label", gI, [n("span", null, W(H(y)("rechnungswerk", "USt-IdNr.")), 1), X(n("input", {
						"onUpdate:modelValue": a[2] ||= (e) => u.vatId = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.vatId]])]), n("label", _I, [
						n("span", null, W(H(y)("rechnungswerk", "Lieferantennummer")), 1),
						X(n("input", {
							"onUpdate:modelValue": a[3] ||= (e) => u.supplierNumber = e,
							class: "input",
							type: "text"
						}, null, 512), [[D, u.supplierNumber]]),
						n("span", vI, W(H(y)("rechnungswerk", "Die Nummer, unter der dieser Kunde uns als Lieferanten führt. Erscheint auf Rechnung und Angebot und in der E-Rechnung.")), 1)
					])])
				]),
				n("div", yI, [
					n("h3", null, W(H(y)("rechnungswerk", "Anschrift")), 1),
					n("label", bI, [
						n("span", null, W(H(y)("rechnungswerk", "Adresszusatz")), 1),
						X(n("input", {
							"onUpdate:modelValue": a[4] ||= (e) => u.addressAddition = e,
							class: "input",
							type: "text",
							placeholder: H(y)("rechnungswerk", "z. Hd. Frau Meyer, Gebäude B, c/o\xA0…")
						}, null, 8, xI), [[D, u.addressAddition]]),
						n("span", SI, W(H(y)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					]),
					n("label", CI, [n("span", null, W(H(y)("rechnungswerk", "Straße & Hausnummer")), 1), X(n("input", {
						"onUpdate:modelValue": a[5] ||= (e) => u.address = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.address]])]),
					n("div", wI, [n("label", TI, [n("span", null, W(H(y)("rechnungswerk", "PLZ")), 1), X(n("input", {
						"onUpdate:modelValue": a[6] ||= (e) => u.postalCode = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.postalCode]])]), n("label", EI, [n("span", null, W(H(y)("rechnungswerk", "Ort")), 1), X(n("input", {
						"onUpdate:modelValue": a[7] ||= (e) => u.city = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.city]])])]),
					n("div", eL, [n("label", tL, [n("span", null, W(H(y)("rechnungswerk", "Land")), 1), L(c6, {
						modelValue: u.country,
						"onUpdate:modelValue": a[8] ||= (e) => u.country = e,
						selectClass: "input"
					}, null, 8, ["modelValue"])])])
				]),
				n("div", nL, [
					n("h3", null, W(H(y)("rechnungswerk", "Ansprechpartner & Kontakt")), 1),
					n("div", rL, [n("label", iL, [n("span", null, W(H(y)("rechnungswerk", "Ansprechpartner")), 1), X(n("input", {
						"onUpdate:modelValue": a[9] ||= (e) => u.contactPerson = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.contactPerson]])]), n("label", aL, [n("span", null, W(H(y)("rechnungswerk", "Telefon")), 1), X(n("input", {
						"onUpdate:modelValue": a[10] ||= (e) => u.phone = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.phone]])])]),
					n("label", oL, [n("span", null, W(H(y)("rechnungswerk", "E-Mail (für Rechnungsversand)")), 1), X(n("input", {
						"onUpdate:modelValue": a[11] ||= (e) => u.email = e,
						class: "input",
						type: "email"
					}, null, 512), [[D, u.email]])])
				]),
				n("div", sL, [
					n("h3", null, W(H(y)("rechnungswerk", "Bankverbindung")), 1),
					n("label", cL, [n("span", null, W(H(y)("rechnungswerk", "Kontoinhaber")), 1), X(n("input", {
						"onUpdate:modelValue": a[12] ||= (e) => u.bankAccountHolder = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.bankAccountHolder]])]),
					n("div", lL, [n("label", uL, [n("span", null, W(H(y)("rechnungswerk", "IBAN")), 1), X(n("input", {
						"onUpdate:modelValue": a[13] ||= (e) => u.iban = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.iban]])]), n("label", dL, [n("span", null, W(H(y)("rechnungswerk", "BIC")), 1), X(n("input", {
						"onUpdate:modelValue": a[14] ||= (e) => u.bic = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.bic]])])]),
					n("label", fL, [n("span", null, W(H(y)("rechnungswerk", "Bank")), 1), X(n("input", {
						"onUpdate:modelValue": a[15] ||= (e) => u.bankName = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.bankName]])])
				]),
				e.customer && H(i) ? (Y(), V("div", pL, [
					n("h3", null, W(H(y)("rechnungswerk", "SEPA-Mandate")), 1),
					n("p", mL, W(H(y)("rechnungswerk", "Mandate kommen über die Schnittstelle herein. Hier lassen sie sich ansehen und widerrufen.")), 1),
					L(lI, { customerId: e.customer.id }, null, 8, ["customerId"])
				])) : q("", !0),
				n("div", hL, [
					n("h3", null, W(H(y)("rechnungswerk", "Vorgaben für neue Rechnungen")), 1),
					n("div", gL, [n("label", _L, [n("span", null, W(H(y)("rechnungswerk", "Zahlungsziel (Tage)")), 1), X(n("input", {
						"onUpdate:modelValue": a[16] ||= (e) => d.value = e,
						class: "input",
						type: "number",
						min: "0",
						inputmode: "numeric"
					}, null, 512), [[D, d.value]])]), n("label", vL, [n("span", null, W(H(y)("rechnungswerk", "Standard-Steuersatz")), 1), X(n("select", {
						"onUpdate:modelValue": a[17] ||= (e) => f.value = e,
						class: "input"
					}, [n("option", yL, W(H(y)("rechnungswerk", "— keine Vorgabe —")), 1), (Y(!0), V(F, null, l(H(r).rateOptions(f.value === "" ? null : Number(f.value)), (e) => (Y(), V("option", {
						key: e.rateBp,
						value: String(e.rateBp)
					}, W(H(a2)(e.rateBp)), 9, bL))), 128))], 512), [[x, f.value]])])]),
					n("label", xL, [n("span", null, W(H(y)("rechnungswerk", "Notiz (intern, nicht auf der Rechnung)")), 1), X(n("textarea", {
						"onUpdate:modelValue": a[18] ||= (e) => u.note = e,
						class: "input",
						rows: "2"
					}, null, 512), [[D, u.note]])])
				]),
				n("div", SL, [L(H(J), { onClick: a[19] ||= (e) => t.$emit("close") }, {
					default: M(() => [B(W(H(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(H(J), {
					variant: "primary",
					disabled: e.saving || !h.value,
					onClick: v
				}, {
					default: M(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : q("", !0);
	}
}), [["__scopeId", "data-v-51384b8f"]]), wL = { class: "rw-view" }, TL = { class: "rw-view__head" }, EL = { class: "rw-view__actions" }, eR = {
	key: 2,
	class: "rw-table-wrap"
}, tR = { class: "rw-table" }, nR = ["onClick"], rR = { class: "rw-muted" }, iR = {
	key: 0,
	class: "rw-muted"
}, aR = { class: "rw-col-actions" }, oR = { class: "rw-actions" }, sR = { class: "rw-import" }, cR = { class: "rw-muted" }, lR = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "CustomersView",
	setup(e) {
		let t = p6(), r = T(!1), i = T(null), a = T(null), o = T(null), s = T(!1), c = T(""), u = T(""), d = T(!1), f = j(() => t.customers.filter((e) => e.id !== i.value?.id).map((e) => e.customerNumber.trim().toLowerCase()));
		function p(e, t) {
			u.value = e.message ?? t, console.error("[rechnungswerk] customers:", e);
		}
		vr(() => {
			t.fetchAll().catch((e) => p(e, y("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function m() {
			i.value = null, a.value = null, r.value = !0;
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
			u.value = "", d.value = !0;
			try {
				i.value ? await t.update(i.value.id, e) : await t.create(e), r.value = !1, a.value = null;
			} catch (e) {
				p(e, y("rechnungswerk", "Speichern fehlgeschlagen"));
			} finally {
				d.value = !1;
			}
		}
		async function v() {
			let e = o.value;
			if (o.value = null, e) {
				u.value = "";
				try {
					await t.remove(e.id);
				} catch (e) {
					p(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, p) => (Y(), V("div", wL, [
			n("div", TL, [n("h2", null, W(H(y)("rechnungswerk", "Kunden")), 1), n("div", EL, [L(H(J), { onClick: h }, {
				icon: M(() => [L(nI, { size: 20 })]),
				default: M(() => [B(" " + W(H(y)("rechnungswerk", "Aus Kontakten importieren")), 1)]),
				_: 1
			}), L(H(J), {
				variant: "primary",
				onClick: m
			}, {
				icon: M(() => [L(c1, { size: 20 })]),
				default: M(() => [B(" " + W(H(y)("rechnungswerk", "Neuer Kunde")), 1)]),
				_: 1
			})])]),
			u.value ? (Y(), R(H($), {
				key: 0,
				type: "error",
				text: u.value
			}, null, 8, ["text"])) : q("", !0),
			!H(t).loading && H(t).customers.length === 0 ? (Y(), R(H(ye), {
				key: 1,
				name: H(y)("rechnungswerk", "Noch keine Kunden"),
				description: H(y)("rechnungswerk", "Lege Kunden an oder übernimm sie aus deinen Nextcloud-Kontakten, um sie schnell in Rechnungen auszuwählen.")
			}, {
				icon: M(() => [L(id, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(t).customers.length > 0 ? (Y(), V("div", eR, [n("table", tR, [n("thead", null, [n("tr", null, [
				n("th", null, W(H(y)("rechnungswerk", "Kundennr.")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Kunde")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Ort")), 1),
				p[5] ||= n("th", { class: "num" }, null, -1)
			])]), n("tbody", null, [(Y(!0), V(F, null, l(H(t).customers, (e) => (Y(), V("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => function(e) {
					i.value = e, a.value = null, r.value = !0;
				}(e)
			}, [
				n("td", rR, W(e.customerNumber), 1),
				n("td", null, [B(W(e.name) + " ", 1), e.contactPerson || e.vatId ? (Y(), V("div", iR, W([e.contactPerson, e.vatId].filter(Boolean).join(" · ")), 1)) : q("", !0)]),
				n("td", null, W([e.postalCode, e.city].filter(Boolean).join(" ")), 1),
				n("td", aR, [n("div", oR, [L(H(J), {
					variant: "tertiary",
					"aria-label": H(y)("rechnungswerk", "Löschen"),
					title: H(y)("rechnungswerk", "Löschen"),
					onClick: I((t) => function(e) {
						o.value = e;
					}(e), ["stop"])
				}, {
					icon: M(() => [L(C4, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, nR))), 128))])])])) : q("", !0),
			L(CL, {
				open: r.value,
				customer: i.value,
				saving: d.value,
				takenNumbers: f.value,
				prefill: a.value,
				onClose: p[0] ||= (e) => r.value = !1,
				onSave: _
			}, null, 8, [
				"open",
				"customer",
				"saving",
				"takenNumbers",
				"prefill"
			]),
			s.value ? (Y(), R(H(_r), {
				key: 3,
				name: H(y)("rechnungswerk", "Aus Nextcloud-Kontakten übernehmen"),
				onKeydown: p[2] ||= E((e) => H(bm)(e, () => s.value = !1), ["esc"]),
				onClose: p[3] ||= (e) => s.value = !1
			}, {
				default: M(() => [n("div", sR, [n("p", cR, W(H(y)("rechnungswerk", "Einmaliger Import als Kopie – danach ist der Kunde unabhängig in RechnungsWerk. Kein automatischer Abgleich.")), 1), L(n6, {
					modelValue: c.value,
					"onUpdate:modelValue": p[1] ||= (e) => c.value = e,
					onSelect: g
				}, null, 8, ["modelValue"])])]),
				_: 1
			}, 8, ["name"])) : q("", !0),
			L(u8, {
				open: o.value !== null,
				name: H(y)("rechnungswerk", "Kunde löschen"),
				message: o.value ? H(y)("rechnungswerk", "„{name}“ wirklich löschen?", { name: o.value.name }) : "",
				confirmLabel: H(y)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: p[4] ||= (e) => o.value = null,
				onConfirm: v
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-4a598f1b"]]), uR = {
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
}, dR = ["aria-hidden", "aria-label"], fR = [
	"fill",
	"width",
	"height"
], pR = { key: 0 }, mR = /*#__PURE__*/ Z(uR, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon content-save-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", pR, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z" }, null, -1)], 8, fR))], 16, dR);
}]]), hR = {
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
}, gR = ["aria-hidden", "aria-label"], _R = [
	"fill",
	"width",
	"height"
], vR = { key: 0 }, yR = /*#__PURE__*/ Z(hR, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", vR, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" }, null, -1)], 8, _R))], 16, gR);
}]]), bR = {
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
}, xR = ["aria-hidden", "aria-label"], SR = [
	"fill",
	"width",
	"height"
], CR = { key: 0 }, wR = /*#__PURE__*/ Z(bR, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon card-account-details-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", CR, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M2,3H22C23.05,3 24,3.95 24,5V19C24,20.05 23.05,21 22,21H2C0.95,21 0,20.05 0,19V5C0,3.95 0.95,3 2,3M14,6V7H22V6H14M14,8V9H21.5L22,9V8H14M14,10V11H21V10H14M8,13.91C6,13.91 2,15 2,17V18H14V17C14,15 10,13.91 8,13.91M8,6A3,3 0 0,0 5,9A3,3 0 0,0 8,12A3,3 0 0,0 11,9A3,3 0 0,0 8,6Z" }, null, -1)], 8, SR))], 16, xR);
}]]), TR = {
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
}, ER = ["aria-hidden", "aria-label"], ez = [
	"fill",
	"width",
	"height"
], tz = { key: 0 }, nz = /*#__PURE__*/ Z(TR, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon robot-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", tz, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M17.5 15.5C17.5 16.61 16.61 17.5 15.5 17.5S13.5 16.61 13.5 15.5 14.4 13.5 15.5 13.5 17.5 14.4 17.5 15.5M8.5 13.5C7.4 13.5 6.5 14.4 6.5 15.5S7.4 17.5 8.5 17.5 10.5 16.61 10.5 15.5 9.61 13.5 8.5 13.5M23 15V18C23 18.55 22.55 19 22 19H21V20C21 21.11 20.11 22 19 22H5C3.9 22 3 21.11 3 20V19H2C1.45 19 1 18.55 1 18V15C1 14.45 1.45 14 2 14H3C3 10.13 6.13 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2S14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C17.87 7 21 10.13 21 14H22C22.55 14 23 14.45 23 15M21 16H19V14C19 11.24 16.76 9 14 9H10C7.24 9 5 11.24 5 14V16H3V17H5V20H19V17H21V16Z" }, null, -1)], 8, ez))], 16, ER);
}]]), rz = ["aria-label"], iz = { class: "rw-subnav__group" }, az = ["aria-current", "onClick"], oz = /* @__PURE__ */ U({
	__name: "RwSettingsNav",
	props: {
		groups: {},
		modelValue: {},
		ariaLabel: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let r = t;
		return (t, i) => (Y(), V("nav", {
			class: "rw-subnav",
			"aria-label": e.ariaLabel || H(y)("rechnungswerk", "Bereiche")
		}, [(Y(!0), V(F, null, l(e.groups, (t) => (Y(), V(F, { key: t.label }, [n("div", iz, W(t.label), 1), (Y(!0), V(F, null, l(t.items, (t) => (Y(), V("button", {
			key: t.key,
			type: "button",
			class: K(["rw-subnav__item", { "rw-subnav__item--active": e.modelValue === t.key }]),
			"aria-current": e.modelValue === t.key ? "page" : void 0,
			onClick: (e) => r("update:modelValue", t.key)
		}, [(Y(), R(f(t.icon), { size: 18 })), B(" " + W(t.label), 1)], 10, az))), 128))], 64))), 128))], 8, rz));
	}
}), sz = { class: "rw-view rw-view--narrow" }, cz = { class: "rw-mysettings-title" }, lz = {
	key: 1,
	class: "rw-settingspage"
}, uz = { class: "rw-settingspage__content" }, dz = { class: "rw-section" }, fz = { class: "rw-hint" }, pz = { class: "rw-form-row" }, mz = { class: "rw-field" }, hz = { class: "rw-field" }, gz = { class: "rw-field" }, _z = { class: "rw-mysettings-actions" }, vz = { class: "rw-section" }, yz = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "MyContactView",
	setup(e) {
		let t = T(null), r = T(""), i = T(""), a = T(!1), o = T("ansprechpartner"), s = [{
			label: y("rechnungswerk", "Persönlich"),
			items: [{
				key: "ansprechpartner",
				label: y("rechnungswerk", "Ansprechpartner"),
				icon: wR
			}, {
				key: "ki",
				label: y("rechnungswerk", "KI-Zugriff"),
				icon: nz
			}]
		}];
		vr(async () => {
			try {
				t.value = await CS();
			} catch (e) {
				r.value = e.message ?? y("rechnungswerk", "Laden fehlgeschlagen");
			}
		});
		async function c() {
			r.value = "";
			try {
				let e = await C3();
				t.value = {
					person: e.person,
					phone: e.phone,
					email: e.email
				};
			} catch (e) {
				r.value = e.message ?? y("rechnungswerk", "Nextcloud-Konto konnte nicht geladen werden.");
			}
		}
		async function l() {
			if (t.value) {
				r.value = "", i.value = "", a.value = !0;
				try {
					t.value = await wS(t.value), i.value = y("rechnungswerk", "Gespeichert.");
				} catch (e) {
					r.value = e.message ?? y("rechnungswerk", "Speichern fehlgeschlagen");
				} finally {
					a.value = !1;
				}
			}
		}
		return (e, u) => (Y(), V("div", sz, [
			n("h2", cz, W(H(y)("rechnungswerk", "Einstellungen")), 1),
			r.value ? (Y(), R(H($), {
				key: 0,
				type: "error",
				text: r.value
			}, null, 8, ["text"])) : q("", !0),
			t.value ? (Y(), V("div", lz, [L(oz, {
				groups: s,
				modelValue: o.value,
				ariaLabel: H(y)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": u[0] ||= (e) => o.value = e
			}, null, 8, ["modelValue", "ariaLabel"]), n("div", uz, [X(n("section", dz, [
				n("h3", null, W(H(y)("rechnungswerk", "Ansprechpartner")), 1),
				n("p", fz, W(H(y)("rechnungswerk", "Diese Kontaktdaten füllen deine neuen Rechnungen automatisch vor (nur für dich). Ohne Angabe greift der zentrale Firmenkontakt. Pro Rechnung bleibt eine Änderung möglich.")), 1),
				i.value ? (Y(), R(H($), {
					key: 0,
					type: "success",
					text: i.value
				}, null, 8, ["text"])) : q("", !0),
				n("div", pz, [
					n("label", mz, [n("span", null, W(H(y)("rechnungswerk", "Name")), 1), X(n("input", {
						"onUpdate:modelValue": u[1] ||= (e) => t.value.person = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, t.value.person]])]),
					n("label", hz, [n("span", null, W(H(y)("rechnungswerk", "Telefon")), 1), X(n("input", {
						"onUpdate:modelValue": u[2] ||= (e) => t.value.phone = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, t.value.phone]])]),
					n("label", gz, [n("span", null, W(H(y)("rechnungswerk", "E-Mail")), 1), X(n("input", {
						"onUpdate:modelValue": u[3] ||= (e) => t.value.email = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[D, t.value.email]])])
				]),
				n("div", _z, [L(H(J), {
					variant: "primary",
					disabled: a.value,
					onClick: l
				}, {
					icon: M(() => [L(mR, { size: 20 })]),
					default: M(() => [B(" " + W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"]), L(H(J), {
					variant: "tertiary",
					onClick: c
				}, {
					icon: M(() => [L(yR, { size: 20 })]),
					default: M(() => [B(" " + W(H(y)("rechnungswerk", "Aus meinem Nextcloud-Konto übernehmen")), 1)]),
					_: 1
				})])
			], 512), [[En, o.value === "ansprechpartner"]]), X(n("section", vz, [n("h3", null, W(H(y)("rechnungswerk", "KI-Zugriff")), 1), L(d_)], 512), [[En, o.value === "ki"]])])])) : q("", !0)
		]));
	}
}), [["__scopeId", "data-v-214b5472"]]);
// node_modules/@ckpack/vue-color/libs/style-inject.es-746bb8ed.js
function bz(e, t) {
	t === void 0 && (t = {});
	var n = t.insertAt;
	if (e && typeof document < "u") {
		var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
		i.type = "text/css", n === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = e : i.appendChild(document.createTextNode(e));
	}
}
// node_modules/@ckpack/vue-color/libs/utils/compoent.js
var xz = function(e, t) {
	let { componentPrefix: n = "" } = t || {};
	e.component(`${n}${this.name}`, this);
}, Sz = {}, Cz = {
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
		return { "background-image": `url(${Tz(this.white, this.grey, this.size)})` };
	} }
};
function wz(e, t, n) {
	if (typeof document > "u") return null;
	let r = document.createElement("canvas");
	r.width = r.height = n * 2;
	let i = r.getContext("2d");
	return i ? (i.fillStyle = e, i.fillRect(0, 0, r.width, r.height), i.fillStyle = t, i.fillRect(0, 0, n, n), i.translate(n, n), i.fillRect(0, 0, n, n), r.toDataURL()) : null;
}
function Tz(e, t, n) {
	let r = `${e},${t},${n}`;
	if (Sz[r]) return Sz[r];
	let i = wz(e, t, n);
	return Sz[r] = i, i;
}
bz(".vc-checkerboard{background-size:contain;bottom:0;left:0;position:absolute;right:0;top:0}"), Cz.render = function(e, t, n, r, i, a) {
	return Y(), V("div", {
		class: "vc-checkerboard",
		style: gt(a.bgStyle)
	}, null, 4);
}, Cz.__file = "src/components/checkboard/checkboard.vue", Cz.install = xz;
// node_modules/@ckpack/vue-color/libs/components/alpha/index.js
var Ez = {
	name: "Alpha",
	components: { Checkboard: Cz },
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
}, eB = { class: "vc-alpha" }, tB = { class: "vc-alpha-checkboard-wrap" }, nB = [/* @__PURE__ */ n("div", { class: "vc-alpha-picker" }, null, -1)];
bz(".vc-alpha,.vc-alpha-checkboard-wrap{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-checkboard-wrap{overflow:hidden}.vc-alpha-gradient{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-container{cursor:pointer;height:100%;margin:0 3px;position:relative;z-index:2}.vc-alpha-pointer{position:absolute;z-index:2}.vc-alpha-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), Ez.render = function(e, t, r, i, a, o) {
	let s = Se("Checkboard");
	return Y(), V("div", eB, [
		n("div", tB, [L(s)]),
		n("div", {
			class: "vc-alpha-gradient",
			style: gt({ background: o.gradientColor })
		}, null, 4),
		n("div", {
			ref: "container",
			class: "vc-alpha-container",
			onMousedown: t[0] ||= (...e) => o.handleMouseDown && o.handleMouseDown(...e),
			onTouchmove: t[1] ||= (...e) => o.handleChange && o.handleChange(...e),
			onTouchstart: t[2] ||= (...e) => o.handleChange && o.handleChange(...e)
		}, [n("div", {
			class: "vc-alpha-pointer",
			style: gt({ left: `${o.colors.a * 100}%` })
		}, nB, 4)], 544)
	]);
}, Ez.__file = "src/components/alpha/alpha.vue", Ez.install = xz;
// node_modules/@ctrl/tinycolor/dist/module/util.js
function rB(e, t) {
	var n, r;
	typeof (n = e) == "string" && n.indexOf(".") !== -1 && parseFloat(n) === 1 && (e = "100%");
	var i = typeof (r = e) == "string" && r.indexOf("%") !== -1;
	return e = t === 360 ? e : Math.min(t, Math.max(0, parseFloat(e))), i && (e = parseInt(String(e * t), 10) / 100), Math.abs(e - t) < 1e-6 ? 1 : e = t === 360 ? (e < 0 ? e % t + t : e % t) / parseFloat(String(t)) : e % t / parseFloat(String(t));
}
function iB(e) {
	return Math.min(1, Math.max(0, e));
}
function aB(e) {
	return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e;
}
function oB(e) {
	return e <= 1 ? `${Number(e) * 100}%` : e;
}
function sB(e) {
	return e.length === 1 ? "0" + e : String(e);
}
function cB(e, t, n) {
	e = rB(e, 255), t = rB(t, 255), n = rB(n, 255);
	var r = Math.max(e, t, n), i = Math.min(e, t, n), a = 0, o = 0, s = (r + i) / 2;
	if (r === i) a = o = 0;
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
function lB(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * (6 * n) : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function uB(e, t, n) {
	var r, i, a;
	if (e = rB(e, 360), t = rB(t, 100), n = rB(n, 100), t === 0) r = a = i = n;
	else {
		var o = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - o;
		r = lB(s, o, e + 1 / 3), i = lB(s, o, e), a = lB(s, o, e - 1 / 3);
	}
	return {
		r: r * 255,
		g: i * 255,
		b: a * 255
	};
}
function dB(e, t, n) {
	e = rB(e, 255), t = rB(t, 255), n = rB(n, 255);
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
function fB(e, t, n) {
	e = rB(e, 360) * 6, t = rB(t, 100), n = rB(n, 100);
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
function pB(e, t, n, r) {
	var i = [
		sB(Math.round(e).toString(16)),
		sB(Math.round(t).toString(16)),
		sB(Math.round(n).toString(16))
	];
	return r && i[0].startsWith(i[0].charAt(1)) && i[1].startsWith(i[1].charAt(1)) && i[2].startsWith(i[2].charAt(1)) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) : i.join("");
}
function mB(e, t, n, r, i) {
	var a = [
		sB(Math.round(e).toString(16)),
		sB(Math.round(t).toString(16)),
		sB(Math.round(n).toString(16)),
		sB(function(e) {
			return Math.round(parseFloat(e) * 255).toString(16);
		}(r))
	];
	return i && a[0].startsWith(a[0].charAt(1)) && a[1].startsWith(a[1].charAt(1)) && a[2].startsWith(a[2].charAt(1)) && a[3].startsWith(a[3].charAt(1)) ? a[0].charAt(0) + a[1].charAt(0) + a[2].charAt(0) + a[3].charAt(0) : a.join("");
}
function hB(e) {
	return gB(e) / 255;
}
function gB(e) {
	return parseInt(e, 16);
}
// node_modules/@ctrl/tinycolor/dist/module/css-color-names.js
var _B = {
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
function vB(e) {
	var t = {
		r: 0,
		g: 0,
		b: 0
	}, n = 1, r = null, i = null, a = null, o = !1, s = !1;
	return typeof e == "string" && (e = CB(e)), typeof e == "object" && (wB(e.r) && wB(e.g) && wB(e.b) ? (t = function(e, t, n) {
		return {
			r: rB(e, 255) * 255,
			g: rB(t, 255) * 255,
			b: rB(n, 255) * 255
		};
	}(e.r, e.g, e.b), o = !0, s = String(e.r).substr(-1) === "%" ? "prgb" : "rgb") : wB(e.h) && wB(e.s) && wB(e.v) ? (r = oB(e.s), i = oB(e.v), t = fB(e.h, r, i), o = !0, s = "hsv") : wB(e.h) && wB(e.s) && wB(e.l) && (r = oB(e.s), a = oB(e.l), t = uB(e.h, r, a), o = !0, s = "hsl"), Object.prototype.hasOwnProperty.call(e, "a") && (n = e.a)), n = aB(n), {
		ok: o,
		format: e.format || s,
		r: Math.min(255, Math.max(t.r, 0)),
		g: Math.min(255, Math.max(t.g, 0)),
		b: Math.min(255, Math.max(t.b, 0)),
		a: n
	};
}
var yB = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)", bB = `[\\s|\\(]+(${yB})[,|\\s]+(${yB})[,|\\s]+(${yB})\\s*\\)?`, xB = `[\\s|\\(]+(${yB})[,|\\s]+(${yB})[,|\\s]+(${yB})[,|\\s]+(${yB})\\s*\\)?`, SB = {
	CSS_UNIT: new RegExp(yB),
	rgb: RegExp("rgb" + bB),
	rgba: RegExp("rgba" + xB),
	hsl: RegExp("hsl" + bB),
	hsla: RegExp("hsla" + xB),
	hsv: RegExp("hsv" + bB),
	hsva: RegExp("hsva" + xB),
	hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
	hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
};
function CB(e) {
	if ((e = e.trim().toLowerCase()).length === 0) return !1;
	var t = !1;
	if (_B[e]) e = _B[e], t = !0;
	else if (e === "transparent") return {
		r: 0,
		g: 0,
		b: 0,
		a: 0,
		format: "name"
	};
	var n = SB.rgb.exec(e);
	return n ? {
		r: n[1],
		g: n[2],
		b: n[3]
	} : (n = SB.rgba.exec(e)) ? {
		r: n[1],
		g: n[2],
		b: n[3],
		a: n[4]
	} : (n = SB.hsl.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3]
	} : (n = SB.hsla.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3],
		a: n[4]
	} : (n = SB.hsv.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3]
	} : (n = SB.hsva.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3],
		a: n[4]
	} : (n = SB.hex8.exec(e)) ? {
		r: gB(n[1]),
		g: gB(n[2]),
		b: gB(n[3]),
		a: hB(n[4]),
		format: t ? "name" : "hex8"
	} : (n = SB.hex6.exec(e)) ? {
		r: gB(n[1]),
		g: gB(n[2]),
		b: gB(n[3]),
		format: t ? "name" : "hex"
	} : (n = SB.hex4.exec(e)) ? {
		r: gB(n[1] + n[1]),
		g: gB(n[2] + n[2]),
		b: gB(n[3] + n[3]),
		a: hB(n[4] + n[4]),
		format: t ? "name" : "hex8"
	} : (n = SB.hex3.exec(e)) ? {
		r: gB(n[1] + n[1]),
		g: gB(n[2] + n[2]),
		b: gB(n[3] + n[3]),
		format: t ? "name" : "hex"
	} : !1;
}
function wB(e) {
	return !!SB.CSS_UNIT.exec(String(e));
}
// node_modules/@ctrl/tinycolor/dist/module/index.js
var TB = function() {
	function e(t, n) {
		var r;
		if (t === void 0 && (t = ""), n === void 0 && (n = {}), t instanceof e) return t;
		typeof t == "number" && (t = (r = t, {
			r: r >> 16,
			g: (r & 65280) >> 8,
			b: r & 255
		})), this.originalInput = t;
		var i = vB(t);
		this.originalInput = t, this.r = i.r, this.g = i.g, this.b = i.b, this.a = i.a, this.roundA = Math.round(100 * this.a) / 100, this.format = n.format ?? i.format, this.gradientType = n.gradientType, this.r < 1 && (this.r = Math.round(this.r)), this.g < 1 && (this.g = Math.round(this.g)), this.b < 1 && (this.b = Math.round(this.b)), this.isValid = i.ok;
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
		return this.a = aB(e), this.roundA = Math.round(100 * this.a) / 100, this;
	}, e.prototype.isMonochrome = function() {
		return this.toHsl().s === 0;
	}, e.prototype.toHsv = function() {
		var e = dB(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			v: e.v,
			a: this.a
		};
	}, e.prototype.toHsvString = function() {
		var e = dB(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.v * 100);
		return this.a === 1 ? `hsv(${t}, ${n}%, ${r}%)` : `hsva(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHsl = function() {
		var e = cB(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			l: e.l,
			a: this.a
		};
	}, e.prototype.toHslString = function() {
		var e = cB(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.l * 100);
		return this.a === 1 ? `hsl(${t}, ${n}%, ${r}%)` : `hsla(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHex = function(e) {
		return e === void 0 && (e = !1), pB(this.r, this.g, this.b, e);
	}, e.prototype.toHexString = function(e) {
		return e === void 0 && (e = !1), "#" + this.toHex(e);
	}, e.prototype.toHex8 = function(e) {
		return e === void 0 && (e = !1), mB(this.r, this.g, this.b, this.a, e);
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
			return `${Math.round(rB(e, 255) * 100)}%`;
		};
		return {
			r: e(this.r),
			g: e(this.g),
			b: e(this.b),
			a: this.a
		};
	}, e.prototype.toPercentageRgbString = function() {
		var e = function(e) {
			return Math.round(rB(e, 255) * 100);
		};
		return this.a === 1 ? `rgb(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%)` : `rgba(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%, ${this.roundA})`;
	}, e.prototype.toName = function() {
		if (this.a === 0) return "transparent";
		if (this.a < 1) return !1;
		for (var e = "#" + pB(this.r, this.g, this.b, !1), t = 0, n = Object.entries(_B); t < n.length; t++) {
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
		return n.l += t / 100, n.l = iB(n.l), new e(n);
	}, e.prototype.brighten = function(t) {
		t === void 0 && (t = 10);
		var n = this.toRgb();
		return n.r = Math.max(0, Math.min(255, n.r - Math.round(255 * -(t / 100)))), n.g = Math.max(0, Math.min(255, n.g - Math.round(255 * -(t / 100)))), n.b = Math.max(0, Math.min(255, n.b - Math.round(255 * -(t / 100)))), new e(n);
	}, e.prototype.darken = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.l -= t / 100, n.l = iB(n.l), new e(n);
	}, e.prototype.tint = function(e) {
		return e === void 0 && (e = 10), this.mix("white", e);
	}, e.prototype.shade = function(e) {
		return e === void 0 && (e = 10), this.mix("black", e);
	}, e.prototype.desaturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s -= t / 100, n.s = iB(n.s), new e(n);
	}, e.prototype.saturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s += t / 100, n.s = iB(n.s), new e(n);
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
function EB(...e) {
	return new TB(...e);
}
function eV(e, t) {
	let n = e && e.a, r;
	(r = e && e.hsl ? EB(e.hsl) : e && e.hex && e.hex.length > 0 ? EB(e.hex) : e && e.hsv ? EB(e.hsv) : e && e.rgba ? EB(e.rgba) : e && e.rgb ? EB(e.rgb) : EB(e)) && (r._a === void 0 || r._a === null) && r.setAlpha(n || r.getAlpha());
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
var tV = {
	model: {
		prop: "modelValue",
		event: "update:modelValue"
	},
	props: ["modelValue"],
	data() {
		return { val: eV(this.modelValue) };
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
		this.val = eV(e);
	} },
	methods: {
		colorChange(e, t) {
			this.oldHue = this.colors.hsl.h, this.colors = eV(e, t || this.oldHue);
		},
		isValidHex(e) {
			return EB(e).isValid;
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
			return EB(e).getAlpha() === 0;
		}
	}
}, nV = {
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
}, rV = { class: "vc-editable-input" }, iV = ["aria-labelledby"], aV = ["id", "for"], oV = { class: "vc-input__desc" };
bz(".vc-editable-input{position:relative}.vc-input__input{border:0;outline:none;padding:0}.vc-input__label{text-transform:capitalize}"), nV.render = function(e, t, r, i, a, o) {
	return Y(), V("div", rV, [
		X(n("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.val = e,
			"aria-labelledby": o.labelId,
			class: "vc-input__input",
			onKeydown: t[1] ||= (...e) => o.handleKeyDown && o.handleKeyDown(...e),
			onInput: t[2] ||= (...e) => o.update && o.update(...e)
		}, null, 40, iV), [[D, o.val]]),
		n("span", {
			id: o.labelId,
			for: r.label,
			class: "vc-input__label"
		}, W(o.labelSpanText), 9, aV),
		n("span", oV, W(r.desc), 1)
	]);
}, nV.__file = "src/components/editable-input/editable-input.vue", nV.install = xz;
// node_modules/@ckpack/vue-color/libs/utils/utils.js
function sV(e, t, n) {
	return t < n ? e < t ? t : e > n ? n : e : e < n ? n : e > t ? t : e;
}
// node_modules/@ckpack/vue-color/libs/components/saturation/index.js
var cV = {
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
			let r = n.clientWidth, i = n.clientHeight, a = n.getBoundingClientRect().left + window.pageXOffset, o = n.getBoundingClientRect().top + window.pageYOffset, s = e.pageX || (e.touches ? e.touches[0].pageX : 0), c = e.pageY || (e.touches ? e.touches[0].pageY : 0), l = sV(s - a, 0, r), u = sV(c - o, 0, i), d = l / r, f = sV(-(u / i) + 1, 0, 1);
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
}, lV = /*#__PURE__*/ n("div", { class: "vc-saturation--white" }, null, -1), uV = /*#__PURE__*/ n("div", { class: "vc-saturation--black" }, null, -1), dV = [/* @__PURE__ */ n("div", { class: "vc-saturation-circle" }, null, -1)];
bz(".vc-saturation,.vc-saturation--black,.vc-saturation--white{bottom:0;cursor:pointer;left:0;position:absolute;right:0;top:0}.vc-saturation--white{background:linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.vc-saturation--black{background:linear-gradient(0deg,#000,transparent)}.vc-saturation-pointer{cursor:pointer;position:absolute}.vc-saturation-circle{border-radius:50%;box-shadow:0 0 0 1.5px #fff,inset 0 0 1px 1px rgba(0,0,0,.3),0 0 1px 2px rgba(0,0,0,.4);cursor:head;height:4px;transform:translate(-2px,-2px);width:4px}"), cV.render = function(e, t, r, i, a, o) {
	return Y(), V("div", {
		ref: "container",
		class: "vc-saturation",
		style: gt({ background: o.bgColor }),
		onMousedown: t[0] ||= (...e) => o.handleMouseDown && o.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => o.handleChange && o.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => o.handleChange && o.handleChange(...e)
	}, [
		lV,
		uV,
		n("div", {
			class: "vc-saturation-pointer",
			style: gt({
				top: o.pointerTop,
				left: o.pointerLeft
			})
		}, dV, 4)
	], 36);
}, cV.__file = "src/components/saturation/saturation.vue", cV.install = xz;
// node_modules/@ckpack/vue-color/libs/components/hue/index.js
var fV = {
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
}, pV = ["aria-valuenow"], mV = [/* @__PURE__ */ n("div", { class: "vc-hue-picker" }, null, -1)];
bz(".vc-hue{border-radius:2px;bottom:0;left:0;position:absolute;right:0;top:0}.vc-hue--horizontal{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue--vertical{background:linear-gradient(0deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue-container{cursor:pointer;height:100%;margin:0 2px;position:relative}.vc-hue-pointer{position:absolute;z-index:2}.vc-hue-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), fV.render = function(e, t, r, i, a, o) {
	return Y(), V("div", { class: K(["vc-hue", [o.directionClass]]) }, [n("div", {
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
		style: gt({
			top: o.pointerTop,
			left: o.pointerLeft
		}),
		role: "presentation"
	}, mV, 4)], 40, pV)], 2);
}, fV.__file = "src/components/hue/hue.vue", fV.install = xz;
// node_modules/@ckpack/vue-color/libs/components/chrome/index.js
var hV = {
	name: "Chrome",
	components: {
		Saturation: cV,
		Hue: fV,
		Alpha: Ez,
		EdIn: nV,
		Checkboard: Cz
	},
	mixins: [tV],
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
}, gV = { class: "vc-chrome-saturation-wrap" }, _V = { class: "vc-chrome-body" }, vV = { class: "vc-chrome-controls" }, yV = { class: "vc-chrome-color-wrap" }, bV = ["aria-label"], xV = { class: "vc-chrome-sliders" }, SV = { class: "vc-chrome-hue-wrap" }, CV = {
	key: 0,
	class: "vc-chrome-alpha-wrap"
}, wV = {
	key: 0,
	class: "vc-chrome-fields-wrap"
}, TV = { class: "vc-chrome-fields" }, EV = { class: "vc-chrome-field" }, eH = { class: "vc-chrome-fields" }, tH = { class: "vc-chrome-field" }, nH = { class: "vc-chrome-field" }, rH = { class: "vc-chrome-field" }, iH = {
	key: 0,
	class: "vc-chrome-field"
}, aH = { class: "vc-chrome-fields" }, oH = { class: "vc-chrome-field" }, sH = { class: "vc-chrome-field" }, cH = { class: "vc-chrome-field" }, lH = {
	key: 0,
	class: "vc-chrome-field"
}, uH = { class: "vc-chrome-toggle-icon" }, dH = [/* @__PURE__ */ n("path", {
	fill: "#333",
	d: "M12,18.17L8.83,15L7.42,16.41L12,21L16.59,16.41L15.17,15M12,5.83L15.17,9L16.58,7.59L12,3L7.41,7.59L8.83,9L12,5.83Z"
}, null, -1)], fH = { class: "vc-chrome-toggle-icon-highlight" };
// node_modules/@nextcloud/vue/dist/chunks/colors.mjs
bz(".vc-chrome{background:#fff;background-color:#fff;border-radius:2px;box-shadow:0 0 2px rgba(0,0,0,.3),0 4px 8px rgba(0,0,0,.3);box-sizing:initial;font-family:Menlo;width:225px}.vc-chrome-controls{display:flex}.vc-chrome-color-wrap{position:relative;width:36px}.vc-chrome-active-color{border-radius:15px;height:30px;overflow:hidden;position:relative;width:30px;z-index:1}.vc-chrome-color-wrap .vc-checkerboard{background-size:auto;border-radius:15px;height:30px;width:30px}.vc-chrome-sliders{flex:1}.vc-chrome-fields-wrap{display:flex;padding-top:16px}.vc-chrome-fields{display:flex;flex:1;margin-left:-6px}.vc-chrome-field{padding-left:6px;width:100%}.vc-chrome-toggle-btn{position:relative;text-align:right;width:32px}.vc-chrome-toggle-icon{cursor:pointer;margin-right:-4px;margin-top:12px;position:relative;z-index:2}.vc-chrome-toggle-icon-highlight{background:#eee;border-radius:4px;height:28px;left:12px;position:absolute;top:10px;width:24px}.vc-chrome-hue-wrap{margin-bottom:8px}.vc-chrome-alpha-wrap,.vc-chrome-hue-wrap{height:10px;position:relative}.vc-chrome-alpha-wrap .vc-alpha-gradient,.vc-chrome-hue-wrap .vc-hue{border-radius:2px}.vc-chrome-alpha-wrap .vc-alpha-picker,.vc-chrome-hue-wrap .vc-hue-picker{background-color:#f8f8f8;border-radius:6px;box-shadow:0 1px 4px 0 rgba(0,0,0,.37);height:12px;transform:translate(-6px,-2px);width:12px}.vc-chrome-body{background-color:#fff;padding:16px 16px 12px}.vc-chrome-saturation-wrap{border-radius:2px 2px 0 0;overflow:hidden;padding-bottom:55%;position:relative;width:100%}.vc-chrome-saturation-wrap .vc-saturation-circle{height:12px;width:12px}.vc-chrome-fields .vc-input__input{border:none;border-radius:2px;box-shadow:inset 0 0 0 1px #dadada;color:#333;font-size:11px;height:21px;text-align:center;width:100%}.vc-chrome-fields .vc-input__label{color:#969696;display:block;font-size:11px;line-height:11px;margin-top:12px;text-align:center;text-transform:uppercase}.vc-chrome__disable-alpha .vc-chrome-active-color{height:18px;width:18px}.vc-chrome__disable-alpha .vc-chrome-color-wrap{width:30px}.vc-chrome__disable-alpha .vc-chrome-hue-wrap{margin-bottom:4px;margin-top:4px}"), hV.render = function(e, t, r, i, a, o) {
	let s = Se("Saturation"), c = Se("Checkboard"), l = Se("Hue"), u = Se("Alpha"), d = Se("EdIn");
	return Y(), V("div", {
		role: "application",
		"aria-label": "Chrome color picker",
		class: K(["vc-chrome", [r.disableAlpha ? "vc-chrome__disable-alpha" : ""]])
	}, [n("div", gV, [L(s, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), n("div", _V, [n("div", vV, [n("div", yV, [n("div", {
		"aria-label": `current color is ${e.colors.hex}`,
		class: "vc-chrome-active-color",
		style: gt({ background: o.activeColor })
	}, null, 12, bV), r.disableAlpha ? q("v-if", !0) : (Y(), R(c, { key: 0 }))]), n("div", xV, [n("div", SV, [L(l, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), r.disableAlpha ? q("v-if", !0) : (Y(), V("div", CV, [L(u, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]))])]), r.disableFields ? q("v-if", !0) : (Y(), V("div", wV, [
		X(n("div", TV, [q(" hex "), n("div", EV, [o.hasAlpha ? q("v-if", !0) : (Y(), R(d, {
			key: 0,
			label: "hex",
			value: e.colors.hex,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])), o.hasAlpha ? (Y(), R(d, {
			key: 1,
			label: "hex",
			value: e.colors.hex8,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])) : q("v-if", !0)])], 512), [[En, a.fieldsIndex === "hex"]]),
		X(n("div", eH, [
			q(" rgba "),
			n("div", tH, [L(d, {
				label: "r",
				value: e.colors.rgba.r,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", nH, [L(d, {
				label: "g",
				value: e.colors.rgba.g,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", rH, [L(d, {
				label: "b",
				value: e.colors.rgba.b,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? q("v-if", !0) : (Y(), V("div", iH, [L(d, {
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
		], 512), [[En, ["rgb", "rgba"].includes(a.fieldsIndex)]]),
		X(n("div", aH, [
			q(" hsla "),
			n("div", oH, [L(d, {
				label: "h",
				value: o.hsl.h,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", sH, [L(d, {
				label: "s",
				value: o.hsl.s,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", cH, [L(d, {
				label: "l",
				value: o.hsl.l,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? q("v-if", !0) : (Y(), V("div", lH, [L(d, {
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
		], 512), [[En, ["hsl", "hsla"].includes(a.fieldsIndex)]]),
		q(" btn "),
		n("div", {
			class: "vc-chrome-toggle-btn",
			role: "button",
			"aria-label": "Change another color definition",
			onClick: t[3] ||= (...e) => o.toggleViews && o.toggleViews(...e)
		}, [n("div", uH, [(Y(), V("svg", {
			style: {
				width: "24px",
				height: "24px"
			},
			viewBox: "0 0 24 24",
			onMouseover: t[0] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseenter: t[1] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseout: t[2] ||= (...e) => o.hideHighlight && o.hideHighlight(...e)
		}, dH, 32))]), X(n("div", fH, null, 512), [[En, a.highlight]])]),
		q(" btn ")
	]))])], 2);
}, hV.__file = "src/components/chrome/chrome.vue", hV.install = xz, lt(ln);
var pH = class {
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
}, mH = new pH(182, 70, 157, A("Purple")), hH = new pH(221, 203, 85, A("Gold")), gH = new pH(0, 130, 201, A("Nextcloud blue")), _H = new pH(0, 0, 0, A("Black")), vH = new pH(255, 255, 255, A("White")), yH = [
	mH,
	new pH(191, 103, 139, A("Rosy brown")),
	new pH(201, 136, 121, A("Feldspar")),
	new pH(211, 169, 103, A("Whiskey")),
	hH,
	new pH(165, 184, 114, A("Olivine")),
	new pH(110, 166, 143, A("Acapulco")),
	new pH(55, 148, 172, A("Boston Blue")),
	gH,
	new pH(45, 115, 190, A("Mariner")),
	new pH(91, 100, 179, A("Blue Violet")),
	new pH(136, 85, 168, A("Deluge"))
];
// node_modules/@nextcloud/vue/dist/chunks/NcColorPicker.mjs
lt(e);
var bH = ["aria-label"], xH = {
	key: 0,
	class: "color-picker__simple"
}, SH = [
	"aria-label",
	"name",
	"checked",
	"onClick"
], CH = ["title"], wH = [
	"aria-label",
	"name",
	"checked"
], TH = {
	key: 0,
	class: "color-picker__navigation"
}, EH = /* @__PURE__ */ Ct(/* @__PURE__ */ U({
	__name: "NcColorPicker",
	props: /* @__PURE__ */ Et({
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
	emits: /* @__PURE__ */ Et(["submit", "closed"], ["update:modelValue", "update:open"]),
	setup(e, { emit: t }) {
		let r = O(e, "modelValue"), i = O(e, "open"), a = e, o = t, s = /^#([a-f0-9]{3}|[a-f0-9]{6})$/i, c = _(), u = T(!1), f = j(() => {
			let e = a.palette;
			for (let t of e) if (typeof t == "string" && !t.match(s) || typeof t == "object" && !t.color?.match(s)) {
				dn.error("[NcColorPicker] Invalid palette passed", { color: t }), e = [];
				break;
			}
			return e.length === 0 && (e = a.clearable ? [
				...yH,
				_H,
				vH
			] : [...yH]), e.map((e) => ({
				color: typeof e == "object" ? e.color : e,
				name: typeof e == "object" && e.name ? e.name : A("A color with a HEX value {hex}", { hex: typeof e == "string" ? e : e.color })
			}));
		});
		function p(e) {
			e = typeof e == "string" ? e : e.color, a.clearable && r.value === e ? r.value = void 0 : r.value = e;
		}
		function m(e) {
			r.value = e.hex;
		}
		function h(e) {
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
		return (t, a) => (Y(), R(H(d), {
			shown: i.value,
			"onUpdate:shown": a[3] ||= (e) => i.value = e,
			container: e.container,
			popupRole: "dialog",
			onApplyHide: a[4] ||= (e) => o("closed")
		}, {
			trigger: M((e) => [mr(t.$slots, "default", cn(bt(e)), void 0, !0)]),
			default: M((t) => [n("div", {
				role: "dialog",
				class: K(["color-picker", {
					"color-picker--advanced-fields": u.value && e.advancedFields,
					"color-picker--clearable": e.clearable
				}]),
				"aria-modal": "true",
				"aria-label": H(A)("Color picker")
			}, [L(P, {
				name: "slide",
				mode: "out-in"
			}, {
				default: M(() => [u.value ? (Y(), R(H(hV), {
					key: 1,
					class: "color-picker__advanced",
					disableAlpha: "",
					disableFields: !e.advancedFields,
					modelValue: r.value ?? "#000000",
					"onUpdate:modelValue": m
				}, null, 8, ["disableFields", "modelValue"])) : (Y(), V("div", xH, [(Y(!0), V(F, null, l(f.value, ({ color: e, name: t }, i) => (Y(), V("label", {
					key: i,
					class: K(["color-picker__simple-color-circle", { "color-picker__simple-color-circle--active": e === r.value }]),
					style: gt({
						backgroundColor: e,
						color: function(e) {
							return function(e) {
								let [t, n, r] = h(e);
								return (.2126 * t + .7152 * n + .0722 * r) / 255;
							}(e) > .5 ? _H.color : vH.color;
						}(e)
					})
				}, [e === r.value ? (Y(), R(H(mn), {
					key: 0,
					path: H(we)
				}, null, 8, ["path"])) : q("", !0), n("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": t,
					name: `color-picker-${H(c)}`,
					checked: e === r.value,
					onClick: (t) => p(e)
				}, null, 8, SH)], 6))), 128)), e.clearable ? (Y(), V("label", {
					key: 0,
					class: "color-picker__clear",
					title: H(A)("No color")
				}, [L(H(mn), {
					size: r.value ? 28 : 34,
					path: H(ee)
				}, null, 8, ["size", "path"]), n("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": H(A)("No color"),
					name: `color-picker-${H(c)}`,
					checked: !r.value,
					onClick: a[0] ||= (e) => r.value = void 0
				}, null, 8, wH)], 8, CH)) : q("", !0)]))]),
				_: 1
			}), e.paletteOnly ? q("", !0) : (Y(), V("div", TH, [u.value ? (Y(), R(H(J), {
				key: 0,
				"aria-label": H(A)("Back"),
				title: H(A)("Back"),
				variant: "tertiary",
				onClick: a[1] ||= (e) => u.value = !1
			}, {
				icon: M(() => [L(H(mn), {
					directional: "",
					path: H(et)
				}, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])) : (Y(), R(H(J), {
				key: 1,
				"aria-label": H(A)("More options"),
				title: H(A)("More options"),
				variant: "tertiary",
				onClick: a[2] ||= (e) => u.value = !0
			}, {
				icon: M(() => [L(H(mn), { path: H(wn) }, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])), L(H(J), {
				variant: "primary",
				onClick: (e) => function(e) {
					o("submit", r.value), e(), u.value = !1;
				}(t.hide)
			}, {
				default: M(() => [B(W(H(A)("Choose")), 1)]),
				_: 1
			}, 8, ["onClick"])]))], 10, bH)]),
			_: 3
		}, 8, ["shown", "container"]));
	}
}), [["__scopeId", "data-v-fab7cffe"]]);
// src/utils/infoFields.ts
function eU(e, t, n) {
	let r = e.filter((e) => e !== t);
	return n ? r : [...r, t];
}
// node_modules/vue-material-design-icons/OfficeBuilding.vue
var tU = {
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
}, nU = ["aria-hidden", "aria-label"], rU = [
	"fill",
	"width",
	"height"
], iU = { key: 0 }, aU = /*#__PURE__*/ Z(tU, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon office-building-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", iU, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M5,3V21H11V17.5H13V21H19V3H5M7,5H9V7H7V5M11,5H13V7H11V5M15,5H17V7H15V5M7,9H9V11H7V9M11,9H13V11H11V9M15,9H17V11H15V9M7,13H9V15H7V13M11,13H13V15H11V13M15,13H17V15H15V13M7,17H9V19H7V17M15,17H17V19H15V17Z" }, null, -1)], 8, rU))], 16, nU);
}]]), oU = {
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
}, sU = ["aria-hidden", "aria-label"], cU = [
	"fill",
	"width",
	"height"
], lU = { key: 0 }, uU = /*#__PURE__*/ Z(oU, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bank-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", lU, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M11.5,1L2,6V8H21V6M16,10V17H19V10M2,22H21V19H2M10,10V17H13V10M4,10V17H7V10H4Z" }, null, -1)], 8, cU))], 16, sU);
}]]), dU = {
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
}, fU = ["aria-hidden", "aria-label"], pU = [
	"fill",
	"width",
	"height"
], mU = { key: 0 }, hU = /*#__PURE__*/ Z(dU, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon palette-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", mU, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z" }, null, -1)], 8, pU))], 16, fU);
}]]), gU = {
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
}, _U = ["aria-hidden", "aria-label"], vU = [
	"fill",
	"width",
	"height"
], yU = { key: 0 }, bU = /*#__PURE__*/ Z(gU, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-sign-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", yU, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M19.7 12.9L14 18.6H11.7V16.3L17.4 10.6L19.7 12.9M23.1 12.1C23.1 12.4 22.8 12.7 22.5 13L20 15.5L19.1 14.6L21.7 12L21.1 11.4L20.4 12.1L18.1 9.8L20.3 7.7C20.5 7.5 20.9 7.5 21.2 7.7L22.6 9.1C22.8 9.3 22.8 9.7 22.6 10C22.4 10.2 22.2 10.4 22.2 10.6C22.2 10.8 22.4 11 22.6 11.2C22.9 11.5 23.2 11.8 23.1 12.1M3 20V4H10V9H15V10.5L17 8.5V8L11 2H3C1.9 2 1 2.9 1 4V20C1 21.1 1.9 22 3 22H15C16.1 22 17 21.1 17 20H3M11 17.1C10.8 17.1 10.6 17.2 10.5 17.2L10 15H8.5L6.4 16.7L7 14H5.5L4.5 19H6L8.9 16.4L9.5 18.7H10.5L11 18.6V17.1Z" }, null, -1)], 8, vU))], 16, _U);
}]]), xU = {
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
}, SU = ["aria-hidden", "aria-label"], CU = [
	"fill",
	"width",
	"height"
], wU = { key: 0 }, TU = /*#__PURE__*/ Z(xU, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon text-box-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", wU, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z" }, null, -1)], 8, CU))], 16, SU);
}]]), EU = {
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
}, eW = ["aria-hidden", "aria-label"], tW = [
	"fill",
	"width",
	"height"
], nW = { key: 0 }, rW = /*#__PURE__*/ Z(EU, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon percent-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", nW, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M18.5,3.5L3.5,18.5L5.5,20.5L20.5,5.5M7,4A3,3 0 0,0 4,7A3,3 0 0,0 7,10A3,3 0 0,0 10,7A3,3 0 0,0 7,4M17,14A3,3 0 0,0 14,17A3,3 0 0,0 17,20A3,3 0 0,0 20,17A3,3 0 0,0 17,14Z" }, null, -1)], 8, tW))], 16, eW);
}]]), iW = {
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
}, aW = ["aria-hidden", "aria-label"], oW = [
	"fill",
	"width",
	"height"
], sW = { key: 0 }, cW = /*#__PURE__*/ Z(iW, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon credit-card-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", sW, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M20,8H4V6H20M20,18H4V12H20M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, oW))], 16, aW);
}]]), lW = {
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
}, uW = ["aria-hidden", "aria-label"], dW = [
	"fill",
	"width",
	"height"
], fW = { key: 0 }, pW = /*#__PURE__*/ Z(lW, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon email-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", fW, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M22 6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6M20 6L12 11L4 6H20M20 18H4V8L12 13L20 8V18Z" }, null, -1)], 8, dW))], 16, uW);
}]]), mW = {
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
}, hW = ["aria-hidden", "aria-label"], gW = [
	"fill",
	"width",
	"height"
], _W = { key: 0 }, vW = /*#__PURE__*/ Z(mW, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon server-network-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", _W, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z" }, null, -1)], 8, gW))], 16, hW);
}]]), yW = {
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
}, bW = ["aria-hidden", "aria-label"], xW = [
	"fill",
	"width",
	"height"
], SW = { key: 0 }, CW = /*#__PURE__*/ Z(yW, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon email-sync-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", SW, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M3 4C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H13.5A6.5 6.5 0 0 1 13 18H3V8L11 13L19 8V11A6.5 6.5 0 0 1 19.5 11A6.5 6.5 0 0 1 21 11.18V6C21 4.9 20.1 4 19 4H3M3 6H19L11 11L3 6M19 12L16.75 14.25L19 16.5V15C20.38 15 21.5 16.12 21.5 17.5C21.5 17.9 21.41 18.28 21.24 18.62L22.33 19.71C22.75 19.08 23 18.32 23 17.5C23 15.29 21.21 13.5 19 13.5V12M15.67 15.29C15.25 15.92 15 16.68 15 17.5C15 19.71 16.79 21.5 19 21.5V23L21.25 20.75L19 18.5V20C17.62 20 16.5 18.88 16.5 17.5C16.5 17.1 16.59 16.72 16.76 16.38L15.67 15.29Z" }, null, -1)], 8, xW))], 16, bW);
}]]), wW = {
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
}, TW = ["aria-hidden", "aria-label"], EW = [
	"fill",
	"width",
	"height"
], eG = { key: 0 }, tG = /*#__PURE__*/ Z(wW, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon folder-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", eG, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M20,18H4V8H20M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z" }, null, -1)], 8, EW))], 16, TW);
}]]), nG = {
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
}, rG = ["aria-hidden", "aria-label"], iG = [
	"fill",
	"width",
	"height"
], aG = { key: 0 }, oG = /*#__PURE__*/ Z(nG, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon shield-account-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", aG, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,3.18L19,6.3V11.22C19,12.92 18.5,14.65 17.65,16.17C16,14.94 13.26,14.5 12,14.5C10.74,14.5 8,14.94 6.35,16.17C5.5,14.65 5,12.92 5,11.22V6.3L12,3.18M12,6A3.5,3.5 0 0,0 8.5,9.5A3.5,3.5 0 0,0 12,13A3.5,3.5 0 0,0 15.5,9.5A3.5,3.5 0 0,0 12,6M12,8A1.5,1.5 0 0,1 13.5,9.5A1.5,1.5 0 0,1 12,11A1.5,1.5 0 0,1 10.5,9.5A1.5,1.5 0 0,1 12,8M12,16.5C13.57,16.5 15.64,17.11 16.53,17.84C15.29,19.38 13.7,20.55 12,21C10.3,20.55 8.71,19.38 7.47,17.84C8.37,17.11 10.43,16.5 12,16.5Z" }, null, -1)], 8, iG))], 16, rG);
}]]), sG = {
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
}, cG = ["aria-hidden", "aria-label"], lG = [
	"fill",
	"width",
	"height"
], uG = { key: 0 }, dG = /*#__PURE__*/ Z(sG, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon key-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", uG, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M21 18H15V15H13.3C12.2 17.4 9.7 19 7 19C3.1 19 0 15.9 0 12S3.1 5 7 5C9.7 5 12.2 6.6 13.3 9H24V15H21V18M17 16H19V13H22V11H11.9L11.7 10.3C11 8.3 9.1 7 7 7C4.2 7 2 9.2 2 12S4.2 17 7 17C9.1 17 11 15.7 11.7 13.7L11.9 13H17V16M7 15C5.3 15 4 13.7 4 12S5.3 9 7 9 10 10.3 10 12 8.7 15 7 15M7 11C6.4 11 6 11.4 6 12S6.4 13 7 13 8 12.6 8 12 7.6 11 7 11Z" }, null, -1)], 8, lG))], 16, cG);
}]]), fG = {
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
}, pG = ["aria-hidden", "aria-label"], mG = [
	"fill",
	"width",
	"height"
], hG = { key: 0 }, gG = /*#__PURE__*/ Z(fG, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon robot-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", hG, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2M7.5,13A2.5,2.5 0 0,0 5,15.5A2.5,2.5 0 0,0 7.5,18A2.5,2.5 0 0,0 10,15.5A2.5,2.5 0 0,0 7.5,13M16.5,13A2.5,2.5 0 0,0 14,15.5A2.5,2.5 0 0,0 16.5,18A2.5,2.5 0 0,0 19,15.5A2.5,2.5 0 0,0 16.5,13Z" }, null, -1)], 8, mG))], 16, pG);
}]]), _G = () => Q("/api-keys"), vG = (e, t, n = null) => fm("/api-keys", { data: {
	name: e,
	scopes: t,
	rateLimit: n
} }), yG = (e) => hm(`/api-keys/${e}`), bG = { class: "rw-api-keys" }, xG = { class: "rw-hint" }, SG = { class: "rw-api-keys__plaintext" }, CG = {
	key: 2,
	class: "rw-api-keys__wrap"
}, wG = { class: "rw-api-keys__table" }, TG = { class: "rw-api-keys__actions-head" }, EG = {
	key: 3,
	class: "rw-hint"
}, eK = { class: "rw-api-keys__modal" }, tK = { class: "field" }, nK = ["placeholder"], rK = { class: "rw-hint" }, iK = { class: "field" }, aK = ["value"], oK = { class: "field" }, sK = ["placeholder"], cK = { class: "rw-api-keys__actions" }, lK = 1e4, uK = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "ApiKeysSection",
	setup(e) {
		let t = function() {
			let e = xr("rechnungswerk", "apiKeyScopes", []);
			return Array.isArray(e) ? e.filter((e) => typeof e == "string") : [];
		}(), r = {
			"invoices:create": y("rechnungswerk", "Rechnungen anlegen"),
			"invoices:commit": y("rechnungswerk", "Festschreiben"),
			"invoices:send": y("rechnungswerk", "Versenden"),
			"invoices:pay": y("rechnungswerk", "Als bezahlt markieren"),
			"invoices:cancel": y("rechnungswerk", "Stornieren"),
			"invoices:read": y("rechnungswerk", "Rechnungen lesen"),
			"invoices:pdf": y("rechnungswerk", "PDF abrufen"),
			"invoices:delete": y("rechnungswerk", "Eigene Entwürfe löschen"),
			"mandates:create": y("rechnungswerk", "Mandate anlegen"),
			"mandates:read": y("rechnungswerk", "Alle Mandate lesen"),
			"mandates:revoke": y("rechnungswerk", "Selbst angelegte Mandate widerrufen"),
			"recurring:read": y("rechnungswerk", "Serienrechnungen lesen"),
			"recurring:write": y("rechnungswerk", "Serienrechnungen verwalten")
		}, i = T([]), a = T(!1), o = T(""), s = T([]), c = T(""), u = T(!1), d = T(""), f = T(""), p = T(!1), m = T(""), h = T(!1), g = T(null), _ = T(null), v = j(() => o.value.trim() !== "" && s.value.length > 0);
		function ee(e) {
			return r[e] ?? e;
		}
		async function b() {
			try {
				i.value = await _G(), d.value = "";
			} catch (e) {
				d.value = e.message ?? y("rechnungswerk", "API-Schlüssel konnten nicht geladen werden.");
			}
		}
		async function x() {
			u.value = !0, f.value = "", p.value = !1;
			try {
				let e = c.value === "" ? null : Number(c.value), t = await vG(o.value.trim(), [...s.value], e);
				m.value = t.plaintext, h.value = !1, a.value = !1, o.value = "", s.value = [], c.value = "", await b();
			} catch (e) {
				let { message: t, werkplusLimit: n } = e;
				f.value = t ?? y("rechnungswerk", "Anlegen fehlgeschlagen."), p.value = n === !0;
			} finally {
				u.value = !1;
			}
		}
		async function te() {
			let e = g.value;
			if (g.value = null, e !== null) {
				u.value = !0;
				try {
					await yG(e), await b();
				} catch (e) {
					d.value = e.message ?? y("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					u.value = !1;
				}
			}
		}
		async function ne() {
			try {
				await navigator.clipboard.writeText(m.value);
			} catch {}
			h.value = !0;
		}
		return vr(b), (e, r) => (Y(), V("div", bG, [
			n("p", xG, W(H(y)("rechnungswerk", "Ein API-Schlüssel erlaubt anderen Programmen Zugriff auf diese RechnungsWerk-Instanz, ohne eine Anmeldung. Der Schlüssel wird nur einmalig angezeigt.")), 1),
			d.value ? (Y(), R(H($), {
				key: 0,
				type: "error",
				text: d.value
			}, null, 8, ["text"])) : q("", !0),
			m.value ? (Y(), R(H($), {
				key: 1,
				type: "success"
			}, {
				default: M(() => [
					n("p", null, W(H(y)("rechnungswerk", "Das ist dein neuer API-Schlüssel:")), 1),
					n("p", null, [n("code", SG, W(m.value), 1)]),
					n("p", null, W(H(y)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er wird nie wieder angezeigt.")), 1),
					L(H(J), { onClick: ne }, {
						default: M(() => [B(W(h.value ? H(y)("rechnungswerk", "Kopiert") : H(y)("rechnungswerk", "Kopieren")), 1)]),
						_: 1
					})
				]),
				_: 1
			})) : q("", !0),
			i.value.length > 0 ? (Y(), V("div", CG, [n("table", wG, [n("thead", null, [n("tr", null, [
				n("th", null, W(H(y)("rechnungswerk", "Name")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Schlüssel")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Rechte")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Anfragen pro Minute")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Zuletzt verwendet")), 1),
				n("th", null, [n("span", TG, W(H(y)("rechnungswerk", "Aktionen")), 1)])
			])]), n("tbody", null, [(Y(!0), V(F, null, l(i.value, (e) => (Y(), V("tr", {
				key: e.id,
				class: K({ "rw-api-keys__row--revoked": e.revokedAt !== null })
			}, [
				n("td", null, W(e.name), 1),
				n("td", null, [n("code", null, W(e.keyPrefix) + "…", 1)]),
				n("td", null, W(e.scopes.map(ee).join(", ")), 1),
				n("td", null, W(e.rateLimit ?? H(y)("rechnungswerk", "Standard (60)")), 1),
				n("td", null, [e.revokedAt === null ? e.lastUsedAt ? (Y(), V(F, { key: 1 }, [B(W(function(e) {
					return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString();
				}(e.lastUsedAt)), 1)], 64)) : (Y(), V(F, { key: 2 }, [B(W(H(y)("rechnungswerk", "nie")), 1)], 64)) : (Y(), V(F, { key: 0 }, [B(W(H(y)("rechnungswerk", "Widerrufen")), 1)], 64))]),
				n("td", null, [e.revokedAt === null ? (Y(), R(H(J), {
					key: 0,
					variant: "tertiary",
					disabled: u.value,
					onClick: (t) => g.value = e.id
				}, {
					default: M(() => [B(W(H(y)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])) : q("", !0)])
			], 2))), 128))])])])) : (Y(), V("p", EG, W(H(y)("rechnungswerk", "Noch kein API-Schlüssel angelegt.")), 1)),
			L(H(J), {
				variant: "primary",
				disabled: u.value,
				onClick: r[0] ||= (e) => a.value = !0
			}, {
				default: M(() => [B(W(H(y)("rechnungswerk", "API-Schlüssel anlegen")), 1)]),
				_: 1
			}, 8, ["disabled"]),
			a.value ? (Y(), R(H(_r), {
				key: 4,
				name: H(y)("rechnungswerk", "API-Schlüssel anlegen"),
				onClose: r[5] ||= (e) => a.value = !1
			}, {
				default: M(() => [n("div", eK, [
					n("h3", null, W(H(y)("rechnungswerk", "API-Schlüssel anlegen")), 1),
					n("label", tK, [
						n("span", null, W(H(y)("rechnungswerk", "Name")), 1),
						X(n("input", {
							ref_key: "nameInput",
							ref: _,
							"onUpdate:modelValue": r[1] ||= (e) => o.value = e,
							class: "input",
							type: "text",
							maxlength: "64",
							placeholder: H(y)("rechnungswerk", "z. B. WerkPlus")
						}, null, 8, nK), [[D, o.value]]),
						n("span", rK, W(H(y)("rechnungswerk", "Der Name ist im Protokoll für alle App-Nutzer sichtbar.")), 1)
					]),
					n("div", iK, [n("span", null, W(H(y)("rechnungswerk", "Rechte")), 1), (Y(!0), V(F, null, l(H(t), (e) => (Y(), V("label", {
						key: e,
						class: "rw-api-keys__scope"
					}, [X(n("input", {
						"onUpdate:modelValue": r[2] ||= (e) => s.value = e,
						type: "checkbox",
						value: e
					}, null, 8, aK), [[it, s.value]]), B(" " + W(ee(e)), 1)]))), 128))]),
					n("label", oK, [n("span", null, W(H(y)("rechnungswerk", "Anfragen pro Minute")), 1), X(n("input", {
						"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
						class: "input",
						type: "number",
						min: "1",
						max: lK,
						placeholder: H(y)("rechnungswerk", "Standard: 60")
					}, null, 8, sK), [[D, c.value]])]),
					f.value ? (Y(), R(H($), {
						key: 0,
						type: "error"
					}, {
						default: M(() => [n("p", null, W(f.value), 1), p.value ? (Y(), R(sg, { key: 0 })) : q("", !0)]),
						_: 1
					})) : q("", !0),
					n("div", cK, [L(H(J), { onClick: r[4] ||= (e) => a.value = !1 }, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Abbrechen")), 1)]),
						_: 1
					}), L(H(J), {
						variant: "primary",
						disabled: u.value || !v.value,
						onClick: x
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Anlegen")), 1)]),
						_: 1
					}, 8, ["disabled"])])
				])]),
				_: 1
			}, 8, ["name"])) : q("", !0),
			L(u8, {
				open: g.value !== null,
				name: H(y)("rechnungswerk", "API-Schlüssel widerrufen"),
				message: H(y)("rechnungswerk", "Programme mit diesem Schlüssel verlieren sofort den Zugang. Widerrufen lässt sich ein Schlüssel nicht rückgängig machen. Fortfahren?"),
				confirmLabel: H(y)("rechnungswerk", "Widerrufen"),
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
}), [["__scopeId", "data-v-6e12905f"]]), dK = ce("/apps/rechnungswerk/api/v1/settings/mcp"), fK = {
	async get() {
		return (await ur.get(dK)).data;
	},
	async setSwitchedOn(e) {
		return (await ur.put(dK, { switchedOn: e })).data;
	},
	async setKeyDays(e) {
		return (await ur.put(dK, { keyDays: e })).data;
	},
	async blockAccess(e) {
		return (await ur.post(`${dK}/accesses/${e}/block`)).data;
	},
	async unblockAccess(e) {
		return (await ur.post(`${dK}/accesses/${e}/unblock`)).data;
	}
}, pK = { class: "mcp" }, mK = { class: "mcp__hint" }, hK = { class: "mcp__hint mcp__hint--small" }, gK = {
	class: "mcp__link",
	href: "https://github.com/cpcMomentum/rechnungswerk/blob/main/docs/mcp.md",
	target: "_blank",
	rel: "noopener noreferrer"
}, _K = { class: "mcp__subheading" }, vK = { class: "mcp__row" }, yK = { class: "mcp__hint mcp__hint--small" }, bK = { class: "mcp__subheading" }, xK = {
	key: 5,
	class: "mcp__hint"
}, SK = {
	key: 6,
	class: "mcp__scroll"
}, CK = { class: "mcp__table" }, wK = { scope: "col" }, TK = { scope: "col" }, EK = { scope: "col" }, eq = { scope: "col" }, tq = { scope: "col" }, nq = { class: "hidden-visually" }, rq = { scope: "row" }, iq = { class: "mcp__sub" }, aq = {
	key: 0,
	class: "mcp__blocked"
}, oq = { class: "mcp__hint mcp__hint--small" }, sq = { class: "mcp__hint mcp__hint--small" }, cq = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "McpSettings",
	setup(e) {
		let t = T(null), r = T(!1), i = T(""), a = T(!1), o = T(""), s = T(""), c = T("");
		async function u(e) {
			r.value = !0, o.value = "";
			try {
				t.value = await fK.setSwitchedOn(e);
			} catch (e) {
				o.value = d(e);
			} finally {
				r.value = !1;
			}
		}
		function d(e) {
			return e.response?.data?.error ?? y("rechnungswerk", "Die Einstellung konnte nicht gespeichert werden.");
		}
		async function f() {
			c.value = "";
			let e = Number(s.value);
			if (s.value.trim() === "" || !Number.isInteger(e)) c.value = y("rechnungswerk", "Bitte eine ganze Zahl eingeben.");
			else {
				r.value = !0;
				try {
					t.value = await fK.setKeyDays(e), s.value = String(t.value.keyDays);
				} catch (e) {
					c.value = d(e);
				} finally {
					r.value = !1;
				}
			}
		}
		function p(e) {
			if (e.via === "key") return e.keyName === null ? y("rechnungswerk", "Schlüssel (gelöscht)") : y("rechnungswerk", "Schlüssel „{name}“", { name: e.keyName });
			let t = e.credential.length > 16 ? `${e.credential.slice(0, 16)}…` : e.credential;
			return y("rechnungswerk", "OAuth-Client {id}", { id: t });
		}
		async function m(e, n) {
			r.value = !0, o.value = "";
			try {
				t.value = n ? await fK.blockAccess(e.id) : await fK.unblockAccess(e.id);
			} catch (e) {
				o.value = d(e);
			} finally {
				r.value = !1;
			}
		}
		return vr(async function() {
			try {
				t.value = await fK.get(), s.value = String(t.value.keyDays);
			} catch (e) {
				e.response?.status === 403 ? a.value = !0 : i.value = y("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}), (e, d) => (Y(), V("div", pK, [
			n("p", mK, W(H(y)("rechnungswerk", "Claude kann RechnungsWerk über MCP lesen, Rechnungsentwürfe anlegen, festschreiben, stornieren und versenden, immer mit den Rechten der angemeldeten Person. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			a.value ? (Y(), R(H($), {
				key: 0,
				type: "info",
				text: H(y)("rechnungswerk", "Diesen Bereich verwalten Nextcloud-Server-Administratoren.")
			}, null, 8, ["text"])) : q("", !0),
			i.value ? (Y(), R(H($), {
				key: 1,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : q("", !0),
			t.value ? (Y(), V(F, { key: 2 }, [
				t.value.licensed ? q("", !0) : (Y(), R(H($), {
					key: 0,
					type: "info"
				}, {
					default: M(() => [n("p", null, W(H(y)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von Claude ab, die Einstellungen bleiben gespeichert.")), 1), L(sg)]),
					_: 1
				})),
				L(H(ht), {
					modelValue: t.value.switchedOn,
					disabled: r.value || !t.value.licensed && !t.value.switchedOn,
					type: "switch",
					"onUpdate:modelValue": u
				}, {
					default: M(() => [B(W(H(y)("rechnungswerk", "MCP-Endpunkt eingeschaltet")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				o.value ? (Y(), R(H($), {
					key: 1,
					type: "error",
					text: o.value
				}, null, 8, ["text"])) : q("", !0),
				t.value.switchedOn && t.value.ready ? (Y(), R(H($), {
					key: 2,
					type: "success"
				}, {
					default: M(() => [n("p", null, W(H(y)("rechnungswerk", "Der Endpunkt ist eingerichtet. In Claude wird diese Adresse eingetragen:")), 1), n("p", null, [n("code", null, W(t.value.resourceUrl), 1)])]),
					_: 1
				})) : t.value.switchedOn && t.value.problems.length ? (Y(), R(H($), {
					key: 3,
					type: "warning"
				}, {
					default: M(() => [(Y(!0), V(F, null, l(t.value.problems, (e) => (Y(), V("p", {
						key: e,
						class: "mcp__problem"
					}, W(e), 1))), 128))]),
					_: 1
				})) : q("", !0),
				n("p", hK, [B(W(H(y)("rechnungswerk", "Für Schlüssel ist kein occ nötig: Die Endpunkt-URL wird beim Einschalten automatisch gesetzt, und die Nutzer erzeugen ihre Schlüssel selbst in RechnungsWerk unter Einstellungen › KI-Zugriff. Nur die zugelassenen oidc-Clients für claude.ai werden weiterhin per occ eingetragen. Die Schritte stehen in der Anleitung.")) + " ", 1), n("a", gK, W(H(y)("rechnungswerk", "Anleitung öffnen")), 1)]),
				n("h4", _K, W(H(y)("rechnungswerk", "Gültigkeit neuer Schlüssel")), 1),
				c.value ? (Y(), R(H($), {
					key: 4,
					type: "error",
					text: c.value
				}, null, 8, ["text"])) : q("", !0),
				n("div", vK, [L(H(sn), {
					id: "mcp-key-days",
					modelValue: s.value,
					"onUpdate:modelValue": d[0] ||= (e) => s.value = e,
					class: "mcp__days",
					type: "number",
					min: t.value.minKeyDays,
					max: t.value.maxKeyDays,
					labelOutside: !0,
					label: H(y)("rechnungswerk", "Gültigkeit neuer Schlüssel (Tage)"),
					disabled: r.value
				}, null, 8, [
					"modelValue",
					"min",
					"max",
					"label",
					"disabled"
				]), L(H(J), {
					disabled: r.value || s.value === String(t.value.keyDays),
					onClick: f
				}, {
					default: M(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				n("p", yK, W(H(y)("rechnungswerk", "Zwischen {min} und {max} Tagen. Gilt für Schlüssel, die danach erzeugt werden.", {
					min: String(t.value.minKeyDays),
					max: String(t.value.maxKeyDays)
				})), 1),
				n("h4", bK, W(H(y)("rechnungswerk", "Zugänge")), 1),
				t.value.accesses.length === 0 ? (Y(), V("p", xK, W(H(y)("rechnungswerk", "Noch keine Verbindungen.")), 1)) : (Y(), V("div", SK, [n("table", CK, [n("thead", null, [n("tr", null, [
					n("th", wK, W(H(y)("rechnungswerk", "Person")), 1),
					n("th", TK, W(H(y)("rechnungswerk", "Seit")), 1),
					n("th", EK, W(H(y)("rechnungswerk", "Zuletzt benutzt")), 1),
					n("th", eq, W(H(y)("rechnungswerk", "Status")), 1),
					n("th", tq, [n("span", nq, W(H(y)("rechnungswerk", "Aktionen")), 1)])
				])]), n("tbody", null, [(Y(!0), V(F, null, l(t.value.accesses, (e) => (Y(), V("tr", { key: e.id }, [
					n("th", rq, [B(W(e.displayName) + " ", 1), n("span", iq, W(p(e)), 1)]),
					n("td", null, W(H(ag)(e.firstSeen)), 1),
					n("td", null, W(H(ag)(e.lastUsed)), 1),
					n("td", null, [e.blockedAt === null ? (Y(), V(F, { key: 1 }, [B(W(H(y)("rechnungswerk", "Aktiv")), 1)], 64)) : (Y(), V("span", aq, W(H(y)("rechnungswerk", "Gesperrt")), 1))]),
					n("td", null, [e.blockedAt === null ? (Y(), R(H(J), {
						key: 1,
						disabled: r.value,
						onClick: (t) => m(e, !0)
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Person sperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : (Y(), R(H(J), {
						key: 0,
						disabled: r.value,
						onClick: (t) => m(e, !1)
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Person entsperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"]))])
				]))), 128))])])])),
				n("p", oq, W(H(y)("rechnungswerk", "Eine Sperre gilt für die ganze Person: für alle ihre Schlüssel und verbundenen Werkzeuge, auch für später angelegte.")), 1),
				n("p", sq, W(H(y)("rechnungswerk", "Alle Zugänge auf einmal sperrst du, indem du den MCP-Endpunkt ausschaltest.")), 1)
			], 64)) : q("", !0)
		]));
	}
}), [["__scopeId", "data-v-0e5dc714"]]), lq = () => Q("/license"), uq = (e) => mm("/license", { key: e }), dq = () => fm("/license/trial", {}), fq = () => fm("/license/refresh", {}), pq = () => hm("/license"), mq = { class: "rw-werkplus" }, hq = { class: "rw-hint" }, gq = ["href"], _q = { key: 0 }, vq = { key: 1 }, yq = ["href"], bq = {
	key: 6,
	class: "rw-werkplus__facts"
}, xq = {
	key: 7,
	class: "rw-hint"
}, Sq = {
	key: 8,
	class: "rw-field"
}, Cq = ["placeholder"], wq = {
	key: 9,
	class: "rw-hint"
}, Tq = { class: "rw-werkplus__actions" }, Eq = { class: "rw-werkplus__privacy" }, eJ = { class: "rw-werkplus__label" }, tJ = { class: "rw-hint" }, nJ = { class: "rw-hint" }, rJ = { class: "rw-hint" }, iJ = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "WerkPlusSettings",
	setup(e) {
		let t = xm(), r = T(null), i = T(""), a = T(!1), o = T(""), s = T(""), c = T(""), l = T(""), u = T(""), d = T(!1), f = T(!1), p = ["TRIAL_ALREADY_USED"], m = j(() => r.value?.canManage === !0 && !r.value.storeTooNew), h = j(() => r.value?.state === "valid" || r.value?.state === "grace"), g = j(() => r.value?.trial === !0 && h.value), _ = j(() => r.value?.trialEnded === !0 || r.value?.trial === !0 && r.value.state === "expired"), v = j(() => r.value?.tier === "werkplus" ? r.value.trial ? y("rechnungswerk", "WerkPlus – Testzeitraum") : "WerkPlus" : y("rechnungswerk", "Frei")), ee = j(() => {
			let e = r.value;
			return !e || e.storeTooNew ? "" : e.keySet ? g.value || _.value ? y("rechnungswerk", "Jetzt kaufen") : "" : y("rechnungswerk", "WerkPlus kaufen");
		}), b = j(() => g.value || _.value), x = j(() => {
			let e = r.value?.licenseValidUntil, t = e ? Math.max(0, Math.ceil((new Date(e).getTime() - Date.now()) / 864e5)) : 0;
			return t === 1 ? y("rechnungswerk", "noch 1 Tag") : y("rechnungswerk", "noch {days} Tage", { days: t });
		}), te = j(() => {
			let e = r.value;
			if (!e) return null;
			if (_.value) return {
				type: "warning",
				text: y("rechnungswerk", "Der Testzeitraum ist beendet. RechnungsWerk arbeitet im freien Umfang weiter, deine Daten bleiben erhalten.")
			};
			switch (e.state) {
				case "valid": return {
					type: "success",
					text: y("rechnungswerk", "WerkPlus ist aktiv.")
				};
				case "grace": return {
					type: "warning",
					text: y("rechnungswerk", "Die Lizenz ist abgelaufen und konnte noch nicht erneuert werden. Die Funktionen bleiben bis {date} erhalten.", { date: e.graceUntil ? ne(e.graceUntil) : "" })
				};
				case "expired": return {
					type: "error",
					text: y("rechnungswerk", "Die Lizenz ist abgelaufen. RechnungsWerk arbeitet im freien Umfang weiter.")
				};
				case "invalid": return {
					type: "error",
					text: y("rechnungswerk", "Der gespeicherte Lizenznachweis ist ungültig. Bitte prüfe die Lizenz erneut.")
				};
				default: return null;
			}
		});
		function ne(e) {
			return new Date(e).toLocaleDateString();
		}
		async function S() {
			try {
				r.value = await lq(), o.value = "";
			} catch (e) {
				o.value = e.message ?? y("rechnungswerk", "Lizenzstatus konnte nicht geladen werden.");
			}
		}
		async function C(e) {
			a.value = !0, s.value = "", c.value = "", l.value = "";
			try {
				r.value = await e(), i.value = "";
			} catch (e) {
				let { message: t, code: n } = e, r = t ?? y("rechnungswerk", "WerkPlus hat einen Fehler gemeldet. Bitte versuche es später erneut.");
				n && p.includes(n) ? l.value = r : (s.value = r, c.value = n ?? ""), await S();
			} finally {
				a.value = !1;
			}
		}
		function w() {
			return u.value = "", C(() => uq(i.value.trim()));
		}
		function re() {
			return f.value = !1, u.value = "", C(async () => {
				let e = await dq();
				return u.value = e.key, e.status;
			});
		}
		function E() {
			return C(fq);
		}
		function ie() {
			return d.value = !1, u.value = "", C(pq);
		}
		return vr(S), (e, p) => (Y(), V("div", mq, [
			n("p", hq, [B(W(H(y)("rechnungswerk", "Mit einem WerkPlus-Schlüssel schaltet RechnungsWerk zusätzliche Funktionen frei. Ohne Schlüssel bleibt alles, wie es ist.")) + " " + W(H(y)("rechnungswerk", "Der Schlüssel gilt für alle Werk-Apps dieser Nextcloud und muss nur in einer davon eingetragen werden.")) + " ", 1), H(t).features ? (Y(), V("a", {
				key: 0,
				class: "rw-werkplus__link",
				href: H(t).features,
				target: "_blank",
				rel: "noopener noreferrer"
			}, W(H(y)("rechnungswerk", "Welche Funktionen WerkPlus bietet")), 9, gq)) : q("", !0)]),
			o.value ? (Y(), R(H($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : q("", !0),
			r.value ? (Y(), V(F, { key: 1 }, [
				r.value.storeTooNew ? (Y(), R(H($), {
					key: 0,
					type: "warning",
					text: H(y)("rechnungswerk", "Eine andere Werk-App hat die Lizenz in einem neueren Format gespeichert. Bitte aktualisiere RechnungsWerk.")
				}, null, 8, ["text"])) : q("", !0),
				te.value ? (Y(), R(H($), {
					key: 1,
					type: te.value.type,
					text: te.value.text
				}, null, 8, ["type", "text"])) : q("", !0),
				u.value ? (Y(), R(H($), {
					key: 2,
					type: "success",
					class: "rw-werkplus__trial-key"
				}, {
					default: M(() => [
						h.value ? (Y(), V("p", _q, W(H(y)("rechnungswerk", "Der Testzeitraum läuft. Das ist dein WerkPlus-Schlüssel:")), 1)) : (Y(), V("p", vq, W(H(y)("rechnungswerk", "Der Testzeitraum ist gestartet, die Lizenz konnte aber noch nicht geprüft werden. Mit „Jetzt prüfen“ versuchst du es erneut. Das ist dein WerkPlus-Schlüssel:")), 1)),
						n("p", null, [n("code", null, W(u.value), 1)]),
						n("p", null, W(H(y)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er ist hinterlegt, wird aber nur jetzt vollständig angezeigt.")), 1)
					]),
					_: 1
				})) : q("", !0),
				l.value ? (Y(), R(H($), {
					key: 3,
					type: "info",
					text: l.value
				}, null, 8, ["text"])) : q("", !0),
				s.value ? (Y(), R(H($), {
					key: 4,
					type: "error"
				}, {
					default: M(() => [n("p", null, W(s.value), 1), c.value === "TRIAL_UNAVAILABLE" && H(t).trial ? (Y(), V("a", {
						key: 0,
						class: "rw-werkplus__link",
						href: H(t).trial,
						target: "_blank",
						rel: "noopener noreferrer"
					}, W(H(y)("rechnungswerk", "Testzeitraum auf werkwolke.de")), 9, yq)) : q("", !0)]),
					_: 1
				})) : r.value.lastError && !_.value ? (Y(), R(H($), {
					key: 5,
					type: "warning",
					text: r.value.lastError.message
				}, null, 8, ["text"])) : q("", !0),
				r.value.keySet ? (Y(), V("dl", bq, [
					n("dt", null, W(H(y)("rechnungswerk", "Tarif")), 1),
					n("dd", null, W(v.value), 1),
					g.value && r.value.licenseValidUntil ? (Y(), V(F, { key: 0 }, [n("dt", null, W(H(y)("rechnungswerk", "Testzeitraum läuft bis")), 1), n("dd", null, W(ne(r.value.licenseValidUntil)) + " (" + W(x.value) + ")", 1)], 64)) : !r.value.trial && r.value.licenseValidUntil && h.value ? (Y(), V(F, { key: 1 }, [function(e) {
						return new Date(e).getTime() <= Date.now();
					}(r.value.licenseValidUntil) ? (Y(), V(F, { key: 0 }, [n("dt", null, W(H(y)("rechnungswerk", "Laufzeit")), 1), n("dd", null, W(H(y)("rechnungswerk", "abgelaufen, Karenz bis {date}", { date: r.value.graceUntil ? ne(r.value.graceUntil) : "" })), 1)], 64)) : (Y(), V(F, { key: 1 }, [n("dt", null, W(H(y)("rechnungswerk", "Laufzeit bis")), 1), n("dd", null, W(ne(r.value.licenseValidUntil)), 1)], 64))], 64)) : q("", !0),
					r.value.licensedEmployees ? (Y(), V(F, { key: 2 }, [n("dt", null, W(H(y)("rechnungswerk", "Lizenzierte Mitarbeitende")), 1), n("dd", null, W(r.value.licensedEmployees), 1)], 64)) : q("", !0),
					n("dt", null, W(H(y)("rechnungswerk", "Letzte erfolgreiche Prüfung")), 1),
					n("dd", null, W(r.value.lastCheckAt ? function(e) {
						return new Date(e).toLocaleString();
					}(r.value.lastCheckAt) : H(y)("rechnungswerk", "noch keine")), 1),
					n("dt", null, W(H(y)("rechnungswerk", "Schlüssel")), 1),
					n("dd", null, W(r.value.keyHint), 1)
				])) : q("", !0),
				!r.value.canManage && !r.value.storeTooNew ? (Y(), V("p", xq, W(H(y)("rechnungswerk", "Den Schlüssel können nur Nextcloud-Admins eintragen oder entfernen, weil er für alle Werk-Apps dieser Nextcloud gilt.")), 1)) : q("", !0),
				m.value ? (Y(), V("label", Sq, [n("span", null, W(H(y)("rechnungswerk", "WerkPlus-Schlüssel")), 1), X(n("input", {
					"onUpdate:modelValue": p[0] ||= (e) => i.value = e,
					class: "rw-input",
					type: "text",
					autocomplete: "off",
					spellcheck: "false",
					placeholder: r.value.keySet ? H(y)("rechnungswerk", "gespeichert, leer lassen") : "wp_…"
				}, null, 8, Cq), [[D, i.value]])])) : q("", !0),
				b.value ? (Y(), V("p", wq, W(H(y)("rechnungswerk", "Mit dem Kauf bekommst du einen eigenen Schlüssel. Trage ihn hier ein, er ersetzt den Testschlüssel.")), 1)) : q("", !0),
				n("div", Tq, [
					m.value ? (Y(), R(H(J), {
						key: 0,
						variant: "primary",
						disabled: a.value || !i.value.trim() && !r.value.keySet,
						onClick: w
					}, {
						default: M(() => [B(W(r.value.keySet ? H(y)("rechnungswerk", "Speichern und prüfen") : H(y)("rechnungswerk", "Schlüssel prüfen und speichern")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0),
					m.value && !r.value.keySet ? (Y(), R(H(J), {
						key: 1,
						disabled: a.value,
						onClick: p[1] ||= (e) => f.value = !0
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "30 Tage testen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0),
					ee.value && H(t).buy ? (Y(), R(H(J), {
						key: 2,
						href: H(t).buy,
						target: "_blank"
					}, {
						default: M(() => [B(W(ee.value), 1)]),
						_: 1
					}, 8, ["href"])) : q("", !0),
					r.value.keySet && !r.value.storeTooNew ? (Y(), R(H(J), {
						key: 3,
						disabled: a.value,
						onClick: E
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Jetzt prüfen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0),
					m.value && r.value.keySet ? (Y(), R(H(J), {
						key: 4,
						variant: "tertiary",
						disabled: a.value,
						onClick: p[2] ||= (e) => d.value = !0
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Schlüssel entfernen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0)
				]),
				n("div", Eq, [
					n("span", eJ, W(H(y)("rechnungswerk", "Was an WerkPlus übertragen wird")), 1),
					n("p", tJ, W(H(y)("rechnungswerk", "Eine aus dieser Nextcloud abgeleitete Kennung, die Versionen der aktivierten Werk-Apps und, sobald vorhanden, der Schlüssel. Nicht übertragen werden Rechnungen, Kunden oder andere Belegdaten, Personendaten, Nextcloud-Benutzer- oder Datei-IDs.")), 1),
					n("p", nJ, W(H(y)("rechnungswerk", "Die Lizenz wird auf diesem Server geprüft. Ist WerkPlus nicht erreichbar, arbeitet RechnungsWerk normal weiter.")), 1),
					n("p", rJ, [B(W(H(y)("rechnungswerk", "Kennung dieser Nextcloud:")) + " ", 1), n("code", null, W(r.value.instanceUuid), 1)])
				])
			], 64)) : q("", !0),
			L(u8, {
				open: f.value,
				name: H(y)("rechnungswerk", "WerkPlus 30 Tage testen"),
				message: H(y)("rechnungswerk", "Der Testzeitraum läuft 30 Tage, braucht keine Zahlungsdaten, gilt für alle Werk-Apps dieser Nextcloud und ist je Nextcloud nur einmal möglich. Jetzt starten?"),
				confirmLabel: H(y)("rechnungswerk", "Testzeitraum starten"),
				onClose: p[3] ||= (e) => f.value = !1,
				onConfirm: re
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(u8, {
				open: d.value,
				name: H(y)("rechnungswerk", "WerkPlus-Schlüssel entfernen"),
				message: H(y)("rechnungswerk", "Der Schlüssel wird für alle Werk-Apps dieser Nextcloud entfernt, sie arbeiten danach im freien Umfang. Den Schlüssel kannst du jederzeit wieder eintragen. Fortfahren?"),
				confirmLabel: H(y)("rechnungswerk", "Entfernen"),
				onClose: p[4] ||= (e) => d.value = !1,
				onConfirm: ie
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-6a87e4b9"]]);
function aJ(e) {
	if (typeof e != "string") return null;
	let t = e.trim().replace(/^#/, "");
	if (t.length === 3 && (t = t.split("").map((e) => e + e).join("")), !/^[0-9a-fA-F]{6}$/.test(t)) return null;
	let n = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, r = parseInt(t, 16);
	return .2126 * n(r >> 16 & 255) + .7152 * n(r >> 8 & 255) + .0722 * n(r & 255);
}
function oJ(e, t) {
	let [n, r] = e > t ? [e, t] : [t, e];
	return (n + .05) / (r + .05);
}
// src/utils/invoiceNumber.ts
function sJ(e, t, n, r, i) {
	return e.replace(/\{YYYY\}/g, String(n).padStart(4, "0")).replace(/\{YY\}/g, String(n % 100).padStart(2, "0")).replace(/\{MM\}/g, String(r).padStart(2, "0")).replace(/\{DD\}/g, String(i).padStart(2, "0")).replace(/\{(#+)\}/g, (e, n) => String(t).padStart(n.length, "0"));
}
// src/utils/fileName.ts
var cJ = {
	ä: "ae",
	ö: "oe",
	ü: "ue",
	ß: "ss",
	Ä: "Ae",
	Ö: "Oe",
	Ü: "Ue"
};
function lJ(e, t) {
	let n = (e) => String(e).padStart(2, "0"), r = {
		"{nummer}": t.nummer,
		"{YYYY}": String(t.date.getFullYear()),
		"{MM}": n(t.date.getMonth() + 1),
		"{DD}": n(t.date.getDate()),
		"{kunde}": t.kunde.replace(/[äöüßÄÖÜ]/g, (e) => cJ[e] ?? e),
		"{typ}": t.typ
	}, i = e.replace(/\{nummer\}|\{YYYY\}|\{MM\}|\{DD\}|\{kunde\}|\{typ\}/g, (e) => r[e]);
	return ((i = i.replace(/[/\\:*?"<>|]/g, "-").replace(/\s+/g, " ").replace(/^[\s.]+|[\s.]+$/g, "").slice(0, 120)) || "rechnung-1") + ".pdf";
}
// src/utils/settingsAccess.ts
var uJ = ["mcp"], dJ = { class: "rw-view rw-view--narrow" }, fJ = { class: "rw-settings-title" }, pJ = {
	key: 0,
	class: "rw-settingspage"
}, mJ = { class: "rw-settingspage__content" }, hJ = { class: "rw-section" }, gJ = { class: "rw-field" }, _J = { class: "rw-field" }, vJ = { class: "rw-form-row" }, yJ = { class: "rw-field" }, bJ = { class: "rw-field" }, xJ = { class: "rw-form-row" }, SJ = { class: "rw-field" }, CJ = ["placeholder"], wJ = { class: "rw-field" }, TJ = ["placeholder"], EJ = { class: "rw-form-row" }, eY = { class: "rw-field" }, tY = ["placeholder"], nY = { class: "rw-field" }, rY = ["placeholder"], iY = { class: "rw-field" }, aY = ["placeholder"], oY = { class: "rw-hint" }, sY = { class: "rw-form-row" }, cY = { class: "rw-field" }, lY = { class: "rw-field" }, uY = { class: "rw-field" }, dY = { class: "rw-hint" }, fY = { class: "rw-field" }, pY = ["value"], mY = { class: "rw-hint" }, hY = { class: "rw-section" }, gY = { class: "rw-field" }, _Y = ["placeholder"], vY = { class: "rw-hint" }, yY = { class: "rw-form-row" }, bY = { class: "rw-field" }, xY = { class: "rw-field" }, SY = { class: "rw-field" }, CY = { class: "rw-hint" }, wY = { class: "rw-field" }, TY = ["placeholder"], EY = { class: "rw-form-row" }, eX = { class: "rw-field" }, tX = { class: "rw-field" }, nX = { class: "rw-hint" }, rX = { class: "rw-section" }, iX = { class: "rw-field rw-field--inline" }, aX = { class: "rw-accent" }, oX = ["aria-label"], sX = { class: "rw-field" }, cX = { class: "rw-accent-preview" }, lX = { class: "rw-hint" }, uX = {
	key: 0,
	class: "rw-hint"
}, dX = { class: "rw-field" }, fX = { class: "rw-logo" }, pX = ["src", "alt"], mX = {
	key: 1,
	class: "rw-logo__empty"
}, hX = { class: "rw-logo__actions" }, gX = { class: "rw-hint" }, _X = { class: "rw-field" }, vX = { class: "rw-hint" }, yX = { class: "rw-field" }, bX = { class: "rw-hint" }, xX = { class: "rw-field" }, SX = ["placeholder"], CX = { class: "rw-hint" }, wX = { class: "rw-section" }, TX = { class: "rw-field" }, EX = { class: "rw-hint" }, eZ = { class: "rw-field" }, tZ = { class: "rw-hint" }, nZ = { class: "rw-field rw-reset-mode" }, rZ = { class: "rw-hint" }, iZ = { class: "rw-section" }, aZ = { class: "rw-field" }, oZ = { class: "rw-hint" }, sZ = { class: "rw-field rw-reset-mode" }, cZ = { class: "rw-hint" }, lZ = { class: "rw-section" }, uZ = { class: "rw-field" }, dZ = { class: "rw-hint" }, fZ = { class: "rw-section" }, pZ = {
	key: 0,
	class: "rw-field"
}, mZ = ["placeholder"], hZ = { class: "rw-hint" }, gZ = {
	key: 1,
	class: "rw-field tax-rate-field"
}, _Z = ["value"], vZ = { class: "rw-field" }, yZ = ["onUpdate:modelValue", "aria-label"], bZ = ["onUpdate:modelValue", "placeholder"], xZ = { class: "rw-hint" }, SZ = { class: "rw-field" }, CZ = ["placeholder"], wZ = { class: "rw-section" }, TZ = { class: "rw-field rw-field--narrow" }, EZ = { class: "rw-hint" }, eQ = { class: "rw-section" }, tQ = { class: "rw-field" }, nQ = { class: "rw-hint" }, rQ = { class: "rw-form-row" }, iQ = { class: "rw-field" }, aQ = { class: "rw-field" }, oQ = { class: "rw-section" }, sQ = { class: "rw-field" }, cQ = { class: "rw-archive-folder" }, lQ = {
	key: 0,
	class: "rw-archive-folder__path"
}, uQ = {
	key: 1,
	class: "rw-archive-folder__empty"
}, dQ = { class: "rw-field" }, fQ = ["placeholder"], pQ = { class: "rw-hint" }, mQ = { class: "rw-section" }, hQ = { class: "rw-hint" }, gQ = { class: "rw-form-row" }, _Q = { class: "rw-field" }, vQ = { class: "rw-field rw-field--narrow" }, yQ = { class: "rw-field rw-field--narrow" }, bQ = { value: "none" }, xQ = { class: "rw-form-row" }, SQ = { class: "rw-field" }, CQ = { class: "rw-field" }, wQ = ["placeholder"], TQ = { class: "smtp-test" }, EQ = { class: "rw-section" }, e$ = { class: "rw-hint" }, t$ = { class: "rw-form-row" }, n$ = { class: "rw-field" }, r$ = { class: "rw-field rw-field--narrow" }, i$ = { class: "rw-field rw-field--narrow" }, a$ = { class: "rw-form-row" }, o$ = { class: "rw-field" }, s$ = { class: "rw-field" }, c$ = ["placeholder"], l$ = { class: "rw-section" }, u$ = { class: "rw-hint" }, d$ = { class: "rw-section" }, f$ = { class: "rw-hint rw-access-intro" }, p$ = { class: "rw-access-group" }, m$ = { class: "rw-access-label" }, h$ = { class: "rw-hint rw-access-desc" }, g$ = { class: "rw-access-group" }, _$ = { class: "rw-access-label" }, v$ = { class: "rw-hint rw-access-desc" }, y$ = { class: "rw-section" }, b$ = { class: "rw-section" }, x$ = {
	key: 0,
	class: "rw-section"
}, S$ = { class: "rw-action-bar" }, C$ = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "SettingsView",
	setup(e) {
		let t = hs(), r = Sy(), i = g_(), a = __(), o = (e) => function(e, t) {
			return !uJ.includes(e) || t?.isNextcloudAdmin === !0;
		}(e, i.info), s = T([]);
		w(() => r.settings, () => {
			if (r.settings === null) return;
			let e = r.taxRateOptions;
			s.value = e.map((e) => ({
				percentInput: function(e) {
					let t = e / 100;
					return Number.isInteger(t) ? String(t) : t.toFixed(1).replace(".", ",");
				}(e.rateBp),
				label: e.label ?? ""
			}));
		}, { immediate: !0 });
		let c = T(null), u = [
			{
				value: "left",
				label: y("rechnungswerk", "Links")
			},
			{
				value: "center",
				label: y("rechnungswerk", "Mittig")
			},
			{
				value: "right",
				label: y("rechnungswerk", "Rechts")
			}
		], d = {
			customerNumber: y("rechnungswerk", "Kundennummer"),
			contactPerson: y("rechnungswerk", "Ansprechpartner"),
			orderNumber: y("rechnungswerk", "Bestellnummer"),
			referenceNumber: y("rechnungswerk", "Referenznummer"),
			buyerReference: y("rechnungswerk", "Leitweg-ID"),
			contractNumber: y("rechnungswerk", "Vertragsnummer"),
			projectReference: y("rechnungswerk", "Projekt"),
			supplierNumber: y("rechnungswerk", "Lieferantennummer")
		}, f = py.map((e) => ({
			value: e,
			label: d[e]
		})), p = T([]), m = j(() => {
			let e = p.value, t = c.value?.timezone ?? "";
			return t !== "" && !e.includes(t) && (e = [t, ...e]), [{
				id: "",
				label: y("rechnungswerk", "Automatisch")
			}, ...e.map((e) => ({
				id: e,
				label: e
			}))];
		}), h = j({
			get: () => c.value?.timezone ?? "",
			set(e) {
				c.value && (c.value.timezone = e || null);
			}
		}), g = j(() => !!c.value?.vatId?.trim() || !!c.value?.registerNumber?.trim()), _ = j(() => [
			{
				label: y("rechnungswerk", "Firma"),
				items: [
					{
						key: "firma",
						label: y("rechnungswerk", "Firma"),
						icon: aU
					},
					{
						key: "bank",
						label: y("rechnungswerk", "Bankverbindung"),
						icon: uU
					},
					{
						key: "branding",
						label: y("rechnungswerk", "Branding"),
						icon: hU
					}
				]
			},
			{
				label: y("rechnungswerk", "Belege"),
				items: [
					{
						key: "rechnungsnummer",
						label: y("rechnungswerk", "Rechnungsnummer"),
						icon: dp
					},
					{
						key: "angebotsnummer",
						label: y("rechnungswerk", "Angebotsnummer"),
						icon: bU
					},
					{
						key: "dateiname",
						label: y("rechnungswerk", "PDF-Dateiname"),
						icon: Eu
					},
					{
						key: "texte",
						label: y("rechnungswerk", "Standardtexte"),
						icon: TU
					}
				]
			},
			{
				label: y("rechnungswerk", "Buchhaltung"),
				items: [{
					key: "steuer",
					label: y("rechnungswerk", "Steuer"),
					icon: rW
				}, {
					key: "zahlung",
					label: y("rechnungswerk", "Zahlung"),
					icon: cW
				}]
			},
			{
				label: y("rechnungswerk", "Versand"),
				items: [
					{
						key: "versand",
						label: y("rechnungswerk", "Versand"),
						icon: pW
					},
					{
						key: "smtp",
						label: y("rechnungswerk", "Eigenes SMTP-Konto"),
						icon: vW
					},
					{
						key: "datev",
						label: y("rechnungswerk", "DATEV-Rückmeldung"),
						icon: CW
					}
				]
			},
			{
				label: y("rechnungswerk", "Ablage & Zugriff"),
				items: [{
					key: "ablage",
					label: y("rechnungswerk", "Ablage in Nextcloud"),
					icon: tG
				}, {
					key: "zugriff",
					label: y("rechnungswerk", "Zugriff & Administration"),
					icon: oG
				}]
			},
			{
				label: y("rechnungswerk", "Lizenz"),
				items: [
					{
						key: "werkplus",
						label: y("rechnungswerk", "WerkPlus"),
						icon: dG
					},
					{
						key: "apikeys",
						label: y("rechnungswerk", "API-Schlüssel"),
						icon: gG
					},
					{
						key: "mcp",
						label: y("rechnungswerk", "KI-Zugriff über MCP"),
						icon: nz
					}
				]
			}
		].map((e) => ({
			...e,
			items: e.items.filter((e) => o(e.key))
		}))), v = T("firma");
		function ee() {
			t.push({ name: "text-snippets" });
		}
		let b = T(null), te = T(!1), ne = T(""), S = T(null);
		async function C(e) {
			ne.value = e, await gn(), S.value?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}
		let re = T(!1), E = T(!1), ie = T(!1), ae = T(!1), oe = T(!1), se = T(0), ce = T((/* @__PURE__ */ new Date()).getFullYear()), O = T((/* @__PURE__ */ new Date()).getMonth() + 1), le = T((/* @__PURE__ */ new Date()).getDate()), ue = T(null), de = T(0), fe = T(null), pe = T(null), me = j(() => c.value?.accentColor || "#2c3e50"), k = j(() => ({
			background: me.value,
			color: function(e) {
				let t = aJ(e);
				return t === null ? "#000000" : oJ(t, 1) >= oJ(t, 0) ? "#ffffff" : "#000000";
			}(me.value)
		})), he = j(() => function(e) {
			let t = aJ(e);
			return t !== null && oJ(t, 1) < 4.5;
		}(me.value));
		function ge(e) {
			c.value && (c.value.accentColor = e ?? null);
		}
		let A = T([]), _e = T([]), ve = T([]), ye = T(!1), N = T(!1), be = T(""), xe = null, Se = T(""), Ce = T(""), we = T(!1), Te = T(""), Ee = T(!1), et = T(!1), tt = j(() => c.value?.logoFileId ? yy(c.value.logoFileId) : ""), P = j(() => ye.value ? y("rechnungswerk", "Suche läuft\xA0…") : be.value.trim().length < 2 ? y("rechnungswerk", "Tippe einen Namen (mind. 2 Zeichen), um Nutzer oder Gruppen zu finden.") : y("rechnungswerk", "Keine Treffer.")), nt = j(() => c.value?.numberResetMode === "continuous" || ce.value === ue.value ? se.value : 0), rt = j(() => nt.value + 1), it = j(() => {
			if (!c.value) return "";
			let e = pe.value && pe.value > 0 ? pe.value : rt.value;
			return sJ(c.value.numberFormat || "RE-{YYYY}-{####}", e, ce.value, O.value, le.value);
		}), at = j(() => {
			if (!c.value) return "";
			let e = c.value.quoteNumberResetMode === "continuous" || ce.value === fe.value ? de.value : 0;
			return sJ(c.value.quoteNumberFormat || "AN-{YYYY}-{####}", e + 1, ce.value, O.value, le.value);
		}), ot = j(() => c.value ? lJ(c.value.fileNameFormat || "{nummer}", {
			nummer: it.value,
			date: /* @__PURE__ */ new Date(),
			kunde: "Muster GmbH",
			typ: "Rechnung"
		}) : "");
		vr(async () => {
			try {
				await r.fetch(), I();
				let e = await p_();
				A.value = st(e.admins), _e.value = st(e.users);
			} catch (e) {
				en(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function st(e) {
			return e.map((e) => ({
				id: e,
				type: e.startsWith("group:") ? "group" : "user",
				displayName: e.replace(/^(user|group):/, "")
			}));
		}
		function ct(e) {
			be.value = e, xe && clearTimeout(xe), e.trim().length < 2 ? (ve.value = [], ye.value = !1) : (ye.value = !0, xe = setTimeout(async () => {
				try {
					ve.value = await h_(e.trim());
				} catch {
					ve.value = [];
				} finally {
					ye.value = !1;
				}
			}, 300));
		}
		function I() {
			let e = r.settings;
			if (e) {
				se.value = e.numberCounter, ue.value = e.numberCounterYear, de.value = e.quoteNumberCounter, fe.value = e.quoteNumberCounterYear;
				{
					let t = e.numberResetMode === "continuous" || ce.value === e.numberCounterYear ? e.numberCounter : 0;
					pe.value = t + 1;
				}
				b.value = e.archiveFolderPath ?? null, p.value = e.timezones ?? [], c.value = {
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
		function lt(e) {
			c.value && (e ? re.value = !0 : c.value.smallBusiness = !1);
		}
		function ut() {
			re.value = !1, c.value && (c.value.smallBusiness = !0);
		}
		function dt(e) {
			c.value && (e ? E.value = !0 : c.value.datevAutoSend = !1);
		}
		function ft() {
			E.value = !1, c.value && (c.value.datevAutoSend = !0);
		}
		function pt(e) {
			c.value && (e ? ie.value = !0 : c.value.archiveEnabled = !1);
		}
		function mt() {
			ie.value = !1, c.value && (c.value.archiveEnabled = !0);
		}
		function _t(e) {
			c.value && e !== c.value.numberResetMode && (e === "continuous" ? ae.value = !0 : c.value.numberResetMode = "yearly");
		}
		function vt() {
			ae.value = !1, c.value && (c.value.numberResetMode = "continuous");
		}
		function yt(e) {
			c.value && e !== c.value.quoteNumberResetMode && (e === "continuous" ? oe.value = !0 : c.value.quoteNumberResetMode = "yearly");
		}
		function bt() {
			oe.value = !1, c.value && (c.value.quoteNumberResetMode = "continuous");
		}
		async function xt() {
			let e;
			try {
				e = await Eh(y("rechnungswerk", "Zielordner für die Ablage wählen")).setMultiSelect(!1).setMimeTypeFilter(["httpd/unix-directory"]).allowDirectories(!0).addButton({
					label: y("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof Ch) return;
				en(e, y("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				te.value = !0, ne.value = "";
				try {
					let t = await by(e);
					c.value && (c.value.archiveFolderId = t.archiveFolderId), b.value = t.archiveFolderPath;
				} catch (e) {
					en(e, y("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				} finally {
					te.value = !1;
				}
			}
		}
		async function St() {
			te.value = !0, ne.value = "";
			try {
				await xy(), c.value && (c.value.archiveFolderId = null, c.value.archiveEnabled = !1), b.value = null;
			} catch (e) {
				en(e, y("rechnungswerk", "Zielordner konnte nicht entfernt werden."));
			} finally {
				te.value = !1;
			}
		}
		async function Ct() {
			let e;
			try {
				e = await Eh(y("rechnungswerk", "Firmenlogo wählen")).setMultiSelect(!1).setMimeTypeFilter([
					"image/png",
					"image/jpeg",
					"image/gif"
				]).addButton({
					label: y("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof Ch) return;
				en(e, y("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				et.value = !0, ne.value = "";
				try {
					let t = await _y(e);
					c.value && (c.value.logoFileId = t.logoFileId);
				} catch (e) {
					en(e, y("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				} finally {
					et.value = !1;
				}
			}
		}
		async function wt() {
			et.value = !0, ne.value = "";
			try {
				await vy(), c.value && (c.value.logoFileId = null);
			} catch (e) {
				en(e, y("rechnungswerk", "Logo konnte nicht entfernt werden."));
			} finally {
				et.value = !1;
			}
		}
		async function Tt() {
			if (!c.value) return;
			ne.value = "";
			let e = (c.value.numberFormat || "").trim();
			if (c.value.numberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(e)) {
				C(y("rechnungswerk", "Bei jährlichem Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let t = pe.value;
			if (t == null || !Number.isInteger(t) || t < 1) {
				C(y("rechnungswerk", "Die nächste Rechnungsnummer muss eine ganze Zahl ab 1 sein."));
				return;
			}
			if (t < rt.value) {
				C(y("rechnungswerk", "Die nächste Rechnungsnummer muss mindestens {min} sein, da bereits die Nummer {issued} vergeben wurde.", {
					min: rt.value,
					issued: nt.value
				}));
				return;
			}
			let n = (c.value.quoteNumberFormat || "").trim();
			if (c.value.quoteNumberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(n)) {
				C(y("rechnungswerk", "Bei jährlichem Angebots-Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let i = (c.value.fileNameFormat || "").trim();
			if (i !== "" && !i.includes("{nummer}")) {
				C(y("rechnungswerk", "Das Dateinamen-Schema muss den Platzhalter {nummer} enthalten, damit Dateinamen eindeutig bleiben."));
				return;
			}
			let a = [
				{
					value: c.value.contactEmail,
					label: y("rechnungswerk", "Kontakt-E-Mail")
				},
				{
					value: c.value.smtpFromEmail,
					label: y("rechnungswerk", "Absender-E-Mail")
				},
				{
					value: c.value.datevUploadMail,
					label: y("rechnungswerk", "DATEV-Upload-Mail")
				}
			];
			for (let { value: e, label: t } of a) {
				let n = (e || "").trim();
				if (n !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n)) {
					C(y("rechnungswerk", "Bitte eine gültige E-Mail-Adresse angeben ({field}).", { field: t }));
					return;
				}
			}
			let o = [];
			for (let e of s.value) {
				let t = o2(e.percentInput);
				if (t === null) {
					C(y("rechnungswerk", "Steuersätze bitte mit höchstens einer Nachkommastelle angeben (0 bis 99,9 %)."));
					return;
				}
				let n = e.label.trim();
				o.push({
					rateBp: t,
					label: n === "" ? null : n
				});
			}
			if (!c.value.smallBusiness && !o.some((e) => e.rateBp === c.value.defaultTaxRateBp)) C(y("rechnungswerk", "Der Standard-USt-Satz muss einer der konfigurierten Steuersätze sein."));
			else {
				N.value = !0;
				try {
					let e = { ...c.value };
					e.taxRates = o, t > rt.value && (e.numberCounter = t - 1), delete e.logoFileId, delete e.archiveFolderId, Se.value !== "" && (e.smtpPassword = Se.value), Ce.value !== "" && (e.imapPassword = Ce.value);
					try {
						await r.save(e);
					} catch (e) {
						en(e, y("rechnungswerk", "Speichern der Einstellungen fehlgeschlagen."));
						return;
					}
					try {
						await m_({
							admins: A.value.map((e) => e.id),
							users: _e.value.map((e) => e.id)
						});
					} catch (e) {
						en(e, y("rechnungswerk", "Einstellungen gespeichert, aber die Zugriffsrechte konnten nicht gespeichert werden. Bitte erneut speichern."));
						return;
					}
					Se.value = "", Ce.value = "", I();
				} finally {
					N.value = !1;
				}
			}
		}
		async function Et() {
			if (c.value?.smtpHost) {
				we.value = !0, Te.value = "";
				try {
					await my({
						host: c.value.smtpHost,
						port: c.value.smtpPort ?? 587,
						security: c.value.smtpSecurity || "starttls",
						user: c.value.smtpUser ?? "",
						password: Se.value
					}), Ee.value = !0, Te.value = y("rechnungswerk", "Verbindung erfolgreich.");
				} catch (e) {
					Ee.value = !1, Te.value = e.message ?? y("rechnungswerk", "Verbindung fehlgeschlagen.");
				} finally {
					we.value = !1;
				}
			}
		}
		function en(e, t) {
			C(e.message ?? t), console.error("[rechnungswerk] settings:", e);
		}
		return (e, t) => (Y(), V("div", dJ, [
			n("h2", fJ, W(H(y)("rechnungswerk", "Verwaltung")), 1),
			n("div", {
				ref_key: "errorAnchor",
				ref: S
			}, [ne.value ? (Y(), R(H($), {
				key: 0,
				type: "error",
				text: ne.value
			}, null, 8, ["text"])) : q("", !0)], 512),
			c.value ? (Y(), V("div", pJ, [L(oz, {
				groups: _.value,
				modelValue: v.value,
				ariaLabel: H(y)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": t[0] ||= (e) => v.value = e
			}, null, 8, [
				"groups",
				"modelValue",
				"ariaLabel"
			]), n("div", mJ, [
				X(n("section", hJ, [
					n("h3", null, W(H(y)("rechnungswerk", "Firma")), 1),
					n("label", gJ, [n("span", null, W(H(y)("rechnungswerk", "Firmenname")), 1), X(n("input", {
						"onUpdate:modelValue": t[1] ||= (e) => c.value.companyName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.companyName]])]),
					n("label", _J, [n("span", null, W(H(y)("rechnungswerk", "Adresse")), 1), X(n("textarea", {
						"onUpdate:modelValue": t[2] ||= (e) => c.value.companyAddress = e,
						class: "rw-input",
						rows: "3"
					}, null, 512), [[D, c.value.companyAddress]])]),
					n("div", vJ, [n("label", yJ, [n("span", null, W(H(y)("rechnungswerk", "USt-IdNr.")), 1), X(n("input", {
						"onUpdate:modelValue": t[3] ||= (e) => c.value.vatId = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.vatId]])]), n("label", bJ, [n("span", null, W(H(y)("rechnungswerk", "Steuernummer")), 1), X(n("input", {
						"onUpdate:modelValue": t[4] ||= (e) => c.value.taxNumber = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.taxNumber]])])]),
					n("div", xJ, [n("label", SJ, [n("span", null, W(H(y)("rechnungswerk", "Registergericht")), 1), X(n("input", {
						"onUpdate:modelValue": t[5] ||= (e) => c.value.registerCourt = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. Amtsgericht Stuttgart")
					}, null, 8, CJ), [[D, c.value.registerCourt]])]), n("label", wJ, [n("span", null, W(H(y)("rechnungswerk", "Registernummer")), 1), X(n("input", {
						"onUpdate:modelValue": t[6] ||= (e) => c.value.registerNumber = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. HRB 12345")
					}, null, 8, TJ), [[D, c.value.registerNumber]])])]),
					n("div", EJ, [n("label", eY, [n("span", null, W(H(y)("rechnungswerk", "Sitz")), 1), X(n("input", {
						"onUpdate:modelValue": t[7] ||= (e) => c.value.registeredOffice = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. Stuttgart")
					}, null, 8, tY), [[D, c.value.registeredOffice]])]), n("label", nY, [n("span", null, W(H(y)("rechnungswerk", "Webseite")), 1), X(n("input", {
						"onUpdate:modelValue": t[8] ||= (e) => c.value.website = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. www.beispiel.de")
					}, null, 8, rY), [[D, c.value.website]])])]),
					n("label", iY, [n("span", null, W(H(y)("rechnungswerk", "Geschäftsführung oder Vorstand")), 1), X(n("input", {
						"onUpdate:modelValue": t[9] ||= (e) => c.value.management = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. Geschäftsführer: Max Mustermann")
					}, null, 8, aY), [[D, c.value.management]])]),
					n("p", oY, W(H(y)("rechnungswerk", "Pflichtangaben im Fuß: GmbH, UG und AG nennen Sitz, Registergericht und Registernummer, dazu GmbH und UG alle Geschäftsführer, eine AG alle Vorstandsmitglieder und den Vorsitz des Vorstands, jeweils mit ausgeschriebenem Vornamen. Gibt es einen Aufsichtsrat, gehört dessen Vorsitz in den zusätzlichen Text im Fuß. Eine GmbH & Co. KG nennt dort zusätzlich Firma, Sitz, Registergericht, Registernummer und Geschäftsführer der Komplementärin. Eingetragene Kaufleute, OHG und KG nennen Sitz, Registergericht und Registernummer. Der Sitz ist der Ort laut Handelsregister und steht zusätzlich zur Anschrift, auch wenn der Ort derselbe ist. Leere Felder erscheinen nicht auf der Rechnung.")), 1),
					g.value ? q("", !0) : (Y(), R(H($), {
						key: 0,
						type: "warning",
						heading: H(y)("rechnungswerk", "Deine E-Rechnungen lösen bei Prüfprogrammen einen Fehler aus."),
						text: H(y)("rechnungswerk", "Ohne USt-IdNr. oder Registernummer (z. B. Handelsregister) meldet die Prüfung nach EN 16931 einen Fehler. Steuerlich ist das unschädlich, die Steuernummer reicht als Pflichtangabe. Manche Unternehmen weisen solche Rechnungen aber automatisch zurück. Trage für Rechnungen an Unternehmen deshalb eines der beiden Felder ein. Eine USt-IdNr. kannst du kostenlos beim Bundeszentralamt für Steuern beantragen, auch als Kleinunternehmer.")
					}, null, 8, ["heading", "text"])),
					n("div", sY, [
						n("label", cY, [n("span", null, W(H(y)("rechnungswerk", "Ansprechpartner")), 1), X(n("input", {
							"onUpdate:modelValue": t[10] ||= (e) => c.value.contactPerson = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[D, c.value.contactPerson]])]),
						n("label", lY, [n("span", null, W(H(y)("rechnungswerk", "Telefon")), 1), X(n("input", {
							"onUpdate:modelValue": t[11] ||= (e) => c.value.contactPhone = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[D, c.value.contactPhone]])]),
						n("label", uY, [n("span", null, W(H(y)("rechnungswerk", "Kontakt-E-Mail")), 1), X(n("input", {
							"onUpdate:modelValue": t[12] ||= (e) => c.value.contactEmail = e,
							class: "rw-input",
							type: "email"
						}, null, 512), [[D, c.value.contactEmail]])])
					]),
					n("p", dY, W(H(y)("rechnungswerk", "Ansprechpartner und Kontaktdaten erscheinen auf jeder Rechnung (für Rückfragen des Kunden).")), 1),
					n("label", fY, [n("span", null, W(H(y)("rechnungswerk", "Zeitzone")), 1), X(n("select", {
						"onUpdate:modelValue": t[13] ||= (e) => h.value = e,
						class: "rw-input"
					}, [(Y(!0), V(F, null, l(m.value, (e) => (Y(), V("option", {
						key: e.id,
						value: e.id
					}, W(e.label), 9, pY))), 128))], 512), [[x, h.value]])]),
					n("p", mY, W(H(y)("rechnungswerk", "Bestimmt, welcher Tag „heute“ ist: Rechnungsdatum, Jahr der Rechnungsnummer, Fälligkeit und Zahlungsdatum. Automatisch nimmt die Zeitzone des Servers, ist dort keine eingestellt, Europe/Berlin.")), 1)
				], 512), [[En, v.value === "firma"]]),
				X(n("section", hY, [
					n("h3", null, W(H(y)("rechnungswerk", "Bankverbindung")), 1),
					n("label", gY, [n("span", null, W(H(y)("rechnungswerk", "Kontoinhaber")), 1), X(n("input", {
						"onUpdate:modelValue": t[14] ||= (e) => c.value.accountHolder = e,
						class: "rw-input",
						type: "text",
						maxlength: "70",
						placeholder: c.value.companyName ?? ""
					}, null, 8, _Y), [[D, c.value.accountHolder]])]),
					n("p", vY, W(H(y)("rechnungswerk", "Leer lassen, wenn das Konto auf den Firmennamen läuft.")), 1),
					n("div", yY, [n("label", bY, [n("span", null, W(H(y)("rechnungswerk", "IBAN")), 1), X(n("input", {
						"onUpdate:modelValue": t[15] ||= (e) => c.value.iban = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.iban]])]), n("label", xY, [n("span", null, W(H(y)("rechnungswerk", "BIC")), 1), X(n("input", {
						"onUpdate:modelValue": t[16] ||= (e) => c.value.bic = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.bic]])])]),
					n("label", SY, [n("span", null, W(H(y)("rechnungswerk", "Bankname")), 1), X(n("input", {
						"onUpdate:modelValue": t[17] ||= (e) => c.value.bankName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.bankName]])]),
					L(H(ht), {
						type: "switch",
						modelValue: c.value.girocodeEnabled,
						disabled: !c.value.iban && !c.value.girocodeEnabled,
						"onUpdate:modelValue": t[18] ||= (e) => {
							c.value && (c.value.girocodeEnabled = e);
						}
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Girocode (Bezahl-QR-Code) auf Rechnungen anzeigen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("p", CY, W(H(y)("rechnungswerk", "Druckt einen EPC-QR-Code neben die Bankverbindung: Kunden scannen ihn mit der Banking-App, Empfänger, Betrag und Verwendungszweck sind vorausgefüllt. Erscheint nur auf Rechnungen zum Überweisen mit positivem Betrag, nicht auf Stornobelegen, Lastschrift- oder Bar-Rechnungen.")), 1),
					H(a) ? (Y(), V(F, { key: 0 }, [
						n("h3", null, W(H(y)("rechnungswerk", "SEPA-Lastschrift")), 1),
						n("label", wY, [n("span", null, W(H(y)("rechnungswerk", "Gläubiger-ID")), 1), X(n("input", {
							"onUpdate:modelValue": t[19] ||= (e) => c.value.sepaCreditorId = e,
							class: "rw-input",
							type: "text",
							maxlength: "35",
							placeholder: H(y)("rechnungswerk", "z. B. DE98ZZZ09999999999")
						}, null, 8, TY), [[D, c.value.sepaCreditorId]])]),
						n("div", EY, [n("label", eX, [n("span", null, W(H(y)("rechnungswerk", "Vorabankündigung (Kalendertage)")), 1), X(n("input", {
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
						]])]), n("label", tX, [n("span", null, W(H(y)("rechnungswerk", "Einreichungsvorlauf (Bankarbeitstage)")), 1), X(n("input", {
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
						n("p", nX, W(H(y)("rechnungswerk", "Eingezogen wird auf das Konto oben. Die Rechnung kündigt den Einzug an; 14 Tage sind die Regel, kürzer nur, wenn es mit dem Kunden vereinbart ist. Der Vorlauf gibt an, wie viele Bankarbeitstage vor dem Einzugsdatum die Datei bei der Bank sein muss.")), 1)
					], 64)) : q("", !0)
				], 512), [[En, v.value === "bank"]]),
				X(n("section", rX, [
					n("h3", null, W(H(y)("rechnungswerk", "Branding")), 1),
					n("div", iX, [n("span", null, W(H(y)("rechnungswerk", "Akzentfarbe")), 1), n("div", aX, [L(H(EH), {
						modelValue: me.value,
						advancedFields: "",
						"onUpdate:modelValue": ge
					}, {
						default: M(() => [n("button", {
							type: "button",
							class: "rw-accent__trigger",
							"aria-label": H(y)("rechnungswerk", "Akzentfarbe") + ": " + me.value.toUpperCase(),
							style: gt(k.value)
						}, W(me.value.toUpperCase()), 13, oX)]),
						_: 1
					}, 8, ["modelValue"]), c.value.accentColor ? (Y(), R(H(J), {
						key: 0,
						variant: "tertiary",
						onClick: t[22] ||= (e) => c.value.accentColor = null
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Zurücksetzen")), 1)]),
						_: 1
					})) : q("", !0)])]),
					n("div", sX, [
						n("table", cX, [n("thead", null, [n("tr", { style: gt(k.value) }, [...t[56] ||= [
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
						n("p", lX, W(H(y)("rechnungswerk", "So erscheint die Kopfzeile der Positionstabelle auf der Rechnung.")), 1),
						he.value ? (Y(), V("p", uX, W(H(y)("rechnungswerk", "Auf dieser Farbe wäre weiße Schrift zu blass, deshalb steht sie schwarz auf der Rechnung. Die Farbe selbst bleibt unverändert.")), 1)) : q("", !0)
					]),
					n("div", dX, [
						n("span", null, W(H(y)("rechnungswerk", "Firmenlogo")), 1),
						n("div", fX, [c.value.logoFileId ? (Y(), V("img", {
							key: 0,
							src: tt.value,
							alt: H(y)("rechnungswerk", "Firmenlogo"),
							class: "rw-logo__preview"
						}, null, 8, pX)) : (Y(), V("span", mX, W(H(y)("rechnungswerk", "Kein Logo gewählt")), 1)), n("div", hX, [L(H(J), {
							disabled: et.value,
							onClick: Ct
						}, {
							default: M(() => [B(W(c.value.logoFileId ? H(y)("rechnungswerk", "Logo ändern") : H(y)("rechnungswerk", "Logo wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]), c.value.logoFileId ? (Y(), R(H(J), {
							key: 0,
							variant: "tertiary",
							disabled: et.value,
							onClick: wt
						}, {
							default: M(() => [B(W(H(y)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0)])]),
						n("p", gX, W(H(y)("rechnungswerk", "Wird oben auf der Rechnung angezeigt. PNG, JPEG oder GIF.")), 1)
					]),
					n("div", _X, [
						n("span", null, W(H(y)("rechnungswerk", "Position des Logos")), 1),
						(Y(), V(F, null, l(u, (e) => L(H(ht), {
							key: e.value,
							type: "radio",
							name: "rw-logo-position",
							value: e.value,
							modelValue: c.value.logoPosition,
							"onUpdate:modelValue": t[23] ||= (e) => {
								c.value && (c.value.logoPosition = e);
							}
						}, {
							default: M(() => [B(W(e.label), 1)]),
							_: 2
						}, 1032, ["value", "modelValue"])), 64)),
						n("p", vX, W(H(y)("rechnungswerk", "Ohne Logo steht an dieser Stelle der Firmenname.")), 1)
					]),
					n("div", yX, [
						n("span", null, W(H(y)("rechnungswerk", "Angaben im Infoblock")), 1),
						(Y(!0), V(F, null, l(H(f), (e) => (Y(), R(H(ht), {
							key: e.value,
							modelValue: !c.value.infoHidden.includes(e.value),
							"onUpdate:modelValue": (t) => function(e, t) {
								c.value && (c.value.infoHidden = eU(c.value.infoHidden, e, t));
							}(e.value, t)
						}, {
							default: M(() => [B(W(e.label), 1)]),
							_: 2
						}, 1032, ["modelValue", "onUpdate:modelValue"]))), 128)),
						n("p", bX, W(H(y)("rechnungswerk", "Eingeschaltete Angaben erscheinen rechts neben der Anschrift, wenn sie auf der Rechnung ausgefüllt sind. Rechnungsnummer, Datum, Leistungszeitraum und Fälligkeit stehen immer dort. Die USt-IdNr. des Kunden erscheint bei innergemeinschaftlichen Lieferungen und Reverse Charge, wo sie Pflicht ist. In der E-Rechnung bleiben alle Angaben enthalten.")), 1)
					]),
					n("label", xX, [n("span", null, W(H(y)("rechnungswerk", "Zusätzlicher Text im Fuß")), 1), X(n("textarea", {
						"onUpdate:modelValue": t[24] ||= (e) => c.value.footerText = e,
						class: "rw-input",
						rows: "2",
						maxlength: "300",
						placeholder: H(y)("rechnungswerk", "z. B. Vorstand: Erika Muster (Vorsitzende), Max Beispiel")
					}, null, 8, SX), [[D, c.value.footerText]])]),
					n("p", CX, W(H(y)("rechnungswerk", "Erscheint unter den Firmenangaben im Fuß jeder Seite, etwa für den Vorstand eines Vereins oder den Vorsitz des Aufsichtsrats.")), 1)
				], 512), [[En, v.value === "branding"]]),
				X(n("section", wX, [
					n("h3", null, W(H(y)("rechnungswerk", "Rechnungsnummer")), 1),
					n("label", TX, [n("span", null, W(H(y)("rechnungswerk", "Format")), 1), X(n("input", {
						"onUpdate:modelValue": t[25] ||= (e) => c.value.numberFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.numberFormat]])]),
					n("p", EX, [
						B(W(H(y)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[58] ||= n("br", null, null, -1),
						B(" " + W(H(y)("rechnungswerk", "Vorschau: {preview}", { preview: it.value })), 1)
					]),
					n("label", eZ, [n("span", null, W(H(y)("rechnungswerk", "Nächste Rechnungsnummer")), 1), X(n("input", {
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
					n("p", tZ, W(H(y)("rechnungswerk", "Die laufende Nummer der nächsten Rechnung. Zum Einstieg in eine bestehende Nummernfolge hier den gewünschten Wert setzen. Nummern lassen sich nur vorwärts setzen, nie unter eine bereits vergebene.")), 1),
					n("div", nZ, [
						n("span", null, W(H(y)("rechnungswerk", "Nummernkreis")), 1),
						L(H(ht), {
							type: "radio",
							name: "rw-reset-mode",
							value: "yearly",
							modelValue: c.value.numberResetMode,
							"onUpdate:modelValue": _t
						}, {
							default: M(() => [B(W(H(y)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						L(H(ht), {
							type: "radio",
							name: "rw-reset-mode",
							value: "continuous",
							modelValue: c.value.numberResetMode,
							"onUpdate:modelValue": _t
						}, {
							default: M(() => [B(W(H(y)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					n("p", rZ, W(H(y)("rechnungswerk", "Bei „Jährlich zurücksetzen“ muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten, sonst entstehen doppelte Rechnungsnummern. „Fortlaufend“ kommt ohne Jahr aus.")), 1)
				], 512), [[En, v.value === "rechnungsnummer"]]),
				X(n("section", iZ, [
					n("h3", null, W(H(y)("rechnungswerk", "Angebotsnummer")), 1),
					n("label", aZ, [n("span", null, W(H(y)("rechnungswerk", "Format")), 1), X(n("input", {
						"onUpdate:modelValue": t[27] ||= (e) => c.value.quoteNumberFormat = e,
						class: "rw-input",
						type: "text",
						placeholder: "AN-{YYYY}-{####}"
					}, null, 512), [[D, c.value.quoteNumberFormat]])]),
					n("p", oZ, [
						B(W(H(y)("rechnungswerk", "Eigener, von den Rechnungen unabhängiger Nummernkreis. Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[59] ||= n("br", null, null, -1),
						B(" " + W(H(y)("rechnungswerk", "Vorschau: {preview}", { preview: at.value })), 1)
					]),
					n("div", sZ, [
						n("span", null, W(H(y)("rechnungswerk", "Nummernkreis")), 1),
						L(H(ht), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "yearly",
							modelValue: c.value.quoteNumberResetMode,
							"onUpdate:modelValue": yt
						}, {
							default: M(() => [B(W(H(y)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						L(H(ht), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "continuous",
							modelValue: c.value.quoteNumberResetMode,
							"onUpdate:modelValue": yt
						}, {
							default: M(() => [B(W(H(y)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					n("p", cZ, W(H(y)("rechnungswerk", "Angebote haben keine gesetzliche Nummernkreis-Pflicht; Lücken sind erlaubt. Bei „Jährlich zurücksetzen“ muss das Format dennoch eine Jahreskomponente enthalten.")), 1)
				], 512), [[En, v.value === "angebotsnummer"]]),
				X(n("section", lZ, [
					n("h3", null, W(H(y)("rechnungswerk", "PDF-Dateiname")), 1),
					n("label", uZ, [n("span", null, W(H(y)("rechnungswerk", "Schema")), 1), X(n("input", {
						"onUpdate:modelValue": t[28] ||= (e) => c.value.fileNameFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.fileNameFormat]])]),
					n("p", dZ, [
						B(W(H(y)("rechnungswerk", "Gilt für Download, Kundenmail und DATEV-Mail. Platzhalter: {nummer} Rechnungsnummer, {YYYY}/{MM}/{DD} Rechnungsdatum, {kunde} Kundenname, {typ} Rechnung/Storno. {nummer} ist Pflicht.")) + " ", 1),
						t[60] ||= n("br", null, null, -1),
						B(" " + W(H(y)("rechnungswerk", "Vorschau: {preview}", { preview: ot.value })), 1)
					])
				], 512), [[En, v.value === "dateiname"]]),
				X(n("section", fZ, [
					n("h3", null, W(H(y)("rechnungswerk", "Steuer")), 1),
					L(H(ht), {
						type: "switch",
						modelValue: c.value.smallBusiness,
						"onUpdate:modelValue": lt
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Kleinunternehmer nach §19 UStG (kein USt-Ausweis)")), 1)]),
						_: 1
					}, 8, ["modelValue"]),
					c.value.smallBusiness ? (Y(), V("label", pZ, [
						n("span", null, W(H(y)("rechnungswerk", "Hinweistext auf der Rechnung (§ 19 UStG)")), 1),
						X(n("textarea", {
							"onUpdate:modelValue": t[29] ||= (e) => c.value.smallBusinessNote = e,
							class: "rw-input",
							rows: "2",
							placeholder: H(sy)
						}, null, 8, mZ), [[D, c.value.smallBusinessNote]]),
						n("span", hZ, W(H(y)("rechnungswerk", "Erscheint bei aktiviertem Kleinunternehmer-Status auf der Rechnung. Leer lassen für den Standardtext.")), 1)
					])) : q("", !0),
					c.value.smallBusiness ? q("", !0) : (Y(), V("label", gZ, [n("span", null, W(H(y)("rechnungswerk", "Standard-USt-Satz")), 1), X(n("select", {
						"onUpdate:modelValue": t[30] ||= (e) => c.value.defaultTaxRateBp = e,
						class: "rw-input"
					}, [(Y(!0), V(F, null, l(H(r).rateOptions(c.value.defaultTaxRateBp), (e) => (Y(), V("option", {
						key: e.rateBp,
						value: e.rateBp
					}, W(H(a2)(e.rateBp)), 9, _Z))), 128))], 512), [[
						x,
						c.value.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])),
					n("div", vZ, [
						n("span", null, W(H(y)("rechnungswerk", "Steuersätze")), 1),
						(Y(!0), V(F, null, l(s.value, (e, t) => (Y(), V("div", {
							key: t,
							class: "rw-taxrate-row"
						}, [
							X(n("input", {
								"onUpdate:modelValue": (t) => e.percentInput = t,
								class: "rw-input",
								type: "text",
								inputmode: "decimal",
								"aria-label": H(y)("rechnungswerk", "Satz in Prozent, Zeile {n}", { n: t + 1 })
							}, null, 8, yZ), [[D, e.percentInput]]),
							X(n("input", {
								"onUpdate:modelValue": (t) => e.label = t,
								class: "rw-input",
								type: "text",
								maxlength: "80",
								placeholder: H(y)("rechnungswerk", "Beschriftung für die Steuerzeile (optional)")
							}, null, 8, bZ), [[D, e.label]]),
							L(H(J), {
								variant: "tertiary",
								disabled: s.value.length <= 1,
								"aria-label": H(y)("rechnungswerk", "Satz entfernen"),
								onClick: (e) => s.value.splice(t, 1)
							}, {
								icon: M(() => [L(C4, { size: 20 })]),
								_: 1
							}, 8, [
								"disabled",
								"aria-label",
								"onClick"
							])
						]))), 128)),
						L(H(J), {
							variant: "tertiary",
							onClick: t[31] ||= (e) => s.value.push({
								percentInput: "",
								label: ""
							})
						}, {
							icon: M(() => [L(c1, { size: 20 })]),
							default: M(() => [B(" " + W(H(y)("rechnungswerk", "Satz hinzufügen")), 1)]),
							_: 1
						}),
						n("span", xZ, W(H(y)("rechnungswerk", "Satz in Prozent mit einer Nachkommastelle, z. B. 7,8. Die Beschriftung erscheint in der Steuerzeile des Belegs und in der E-Rechnung.")), 1)
					]),
					n("label", SZ, [n("span", null, W(H(y)("rechnungswerk", "Vorbelegung Befreiungsgrund (steuerfrei Inland)")), 1), X(n("input", {
						"onUpdate:modelValue": t[32] ||= (e) => c.value.exemptDomesticReasonDefault = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						placeholder: H(y)("rechnungswerk", "Steuerfrei nach § 4 Nr. 12 Buchst. a UStG")
					}, null, 8, CZ), [[D, c.value.exemptDomesticReasonDefault]])])
				], 512), [[En, v.value === "steuer"]]),
				X(n("section", wZ, [
					n("h3", null, W(H(y)("rechnungswerk", "Zahlung")), 1),
					n("label", TZ, [n("span", null, W(H(y)("rechnungswerk", "Standard-Zahlungsziel (Tage)")), 1), X(n("input", {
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
					n("p", EZ, W(H(y)("rechnungswerk", "Wird bei neuen Rechnungen als Zahlungsziel vorbelegt. Leer lassen für kein Standardziel.")), 1)
				], 512), [[En, v.value === "zahlung"]]),
				X(n("section", eQ, [
					n("h3", null, W(H(y)("rechnungswerk", "Versand")), 1),
					n("label", tQ, [n("span", null, W(H(y)("rechnungswerk", "DATEV-Upload-Mail")), 1), X(n("input", {
						"onUpdate:modelValue": t[34] ||= (e) => c.value.datevUploadMail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[D, c.value.datevUploadMail]])]),
					L(H(ht), {
						type: "switch",
						modelValue: c.value.datevAutoSend,
						disabled: !c.value.datevUploadMail,
						"onUpdate:modelValue": dt
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "E-Rechnung beim Festschreiben automatisch an DATEV senden")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("p", nQ, W(H(y)("rechnungswerk", "Sendet bei jedem Festschreiben automatisch eine E-Mail mit der ZUGFeRD-PDF an die DATEV-Upload-Mail.")), 1),
					n("div", rQ, [n("label", iQ, [n("span", null, W(H(y)("rechnungswerk", "Absender-Name")), 1), X(n("input", {
						"onUpdate:modelValue": t[35] ||= (e) => c.value.smtpFromName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.smtpFromName]])]), n("label", aQ, [n("span", null, W(H(y)("rechnungswerk", "Absender-E-Mail")), 1), X(n("input", {
						"onUpdate:modelValue": t[36] ||= (e) => c.value.smtpFromEmail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[D, c.value.smtpFromEmail]])])])
				], 512), [[En, v.value === "versand"]]),
				X(n("section", oQ, [
					n("h3", null, W(H(y)("rechnungswerk", "Ablage in Nextcloud")), 1),
					n("div", sQ, [n("span", null, W(H(y)("rechnungswerk", "Zielordner")), 1), n("div", cQ, [
						b.value ? (Y(), V("span", lQ, W(b.value), 1)) : (Y(), V("span", uQ, W(H(y)("rechnungswerk", "Kein Ordner gewählt")), 1)),
						L(H(J), {
							disabled: te.value,
							onClick: xt
						}, {
							default: M(() => [B(W(b.value ? H(y)("rechnungswerk", "Ordner ändern") : H(y)("rechnungswerk", "Ordner wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						b.value ? (Y(), R(H(J), {
							key: 2,
							variant: "tertiary",
							disabled: te.value,
							onClick: St
						}, {
							default: M(() => [B(W(H(y)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0)
					])]),
					L(H(ht), {
						type: "switch",
						modelValue: c.value.archiveEnabled,
						disabled: !c.value.archiveFolderId,
						"onUpdate:modelValue": pt
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "ZUGFeRD-PDF beim Festschreiben automatisch im Zielordner ablegen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("label", dQ, [n("span", null, W(H(y)("rechnungswerk", "Unterordner (optional)")), 1), X(n("input", {
						"onUpdate:modelValue": t[37] ||= (e) => c.value.archiveSubfolder = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. {YYYY}")
					}, null, 8, fQ), [[D, c.value.archiveSubfolder]])]),
					n("p", pQ, [
						B(W(H(y)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {MM} Monat, {DD} Tag (Rechnungsdatum). Unterordner werden bei Bedarf angelegt. Vorhandene Dateien werden nie überschrieben.")) + " ", 1),
						t[61] ||= n("br", null, null, -1),
						B(" " + W(H(y)("rechnungswerk", "Komfort-Ablage für den Team-Zugriff. Kein revisionssicheres Archiv, die GoBD-Archivierung erfolgt über DATEV bzw. Steuerberater.")), 1)
					])
				], 512), [[En, v.value === "ablage"]]),
				X(n("section", mQ, [
					n("h3", null, W(H(y)("rechnungswerk", "Eigenes SMTP-Konto (optional)")), 1),
					n("p", hQ, W(H(y)("rechnungswerk", "Ohne eigenes Konto wird der globale Nextcloud-Mailserver genutzt. Mit eigenem Konto gehen Rechnungs-Mails über diesen Server – nutze ein Konto, das die Absenderadresse besitzt (SPF/DMARC).")), 1),
					n("div", gQ, [
						n("label", _Q, [n("span", null, W(H(y)("rechnungswerk", "Server (Host)")), 1), X(n("input", {
							"onUpdate:modelValue": t[38] ||= (e) => c.value.smtpHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "smtp.example.com"
						}, null, 512), [[D, c.value.smtpHost]])]),
						n("label", vQ, [n("span", null, W(H(y)("rechnungswerk", "Port")), 1), X(n("input", {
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
						n("label", yQ, [n("span", null, W(H(y)("rechnungswerk", "Verschlüsselung")), 1), X(n("select", {
							"onUpdate:modelValue": t[40] ||= (e) => c.value.smtpSecurity = e,
							class: "rw-input"
						}, [
							t[62] ||= n("option", { value: "starttls" }, "STARTTLS", -1),
							t[63] ||= n("option", { value: "ssl" }, "SSL/TLS", -1),
							n("option", bQ, W(H(y)("rechnungswerk", "Keine")), 1)
						], 512), [[x, c.value.smtpSecurity]])])
					]),
					n("div", xQ, [n("label", SQ, [n("span", null, W(H(y)("rechnungswerk", "Benutzer")), 1), X(n("input", {
						"onUpdate:modelValue": t[41] ||= (e) => c.value.smtpUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.smtpUser]])]), n("label", CQ, [n("span", null, W(H(y)("rechnungswerk", "Passwort")), 1), X(n("input", {
						"onUpdate:modelValue": t[42] ||= (e) => Se.value = e,
						class: "rw-input",
						type: "password",
						placeholder: c.value.smtpPasswordSet ? H(y)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, wQ), [[D, Se.value]])])]),
					n("div", TQ, [L(H(J), {
						disabled: !c.value.smtpHost || we.value,
						onClick: Et
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Verbindung testen")), 1)]),
						_: 1
					}, 8, ["disabled"]), Te.value ? (Y(), V("span", {
						key: 0,
						class: K(["smtp-test__result", Ee.value ? "rw-ok" : "rw-err"])
					}, W(Te.value), 3)) : q("", !0)])
				], 512), [[En, v.value === "smtp"]]),
				X(n("section", EQ, [
					n("h3", null, W(H(y)("rechnungswerk", "DATEV-Rückmeldung (IMAP, optional)")), 1),
					n("p", e$, W(H(y)("rechnungswerk", "DATEV bestätigt hochgeladene Belege per Antwort-Mail an die Absenderadresse. Mit diesem IMAP-Konto wird das Postfach periodisch geprüft und der Status (gesendet → bestätigt) automatisch gesetzt. In der Regel dasselbe Postfach wie der SMTP-Absender.")), 1),
					n("div", t$, [
						n("label", n$, [n("span", null, W(H(y)("rechnungswerk", "Server (Host)")), 1), X(n("input", {
							"onUpdate:modelValue": t[43] ||= (e) => c.value.imapHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "imap.example.com"
						}, null, 512), [[D, c.value.imapHost]])]),
						n("label", r$, [n("span", null, W(H(y)("rechnungswerk", "Port")), 1), X(n("input", {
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
						n("label", i$, [n("span", null, W(H(y)("rechnungswerk", "Verschlüsselung")), 1), X(n("select", {
							"onUpdate:modelValue": t[45] ||= (e) => c.value.imapSecurity = e,
							class: "rw-input"
						}, [...t[64] ||= [
							n("option", { value: "ssl" }, "SSL/TLS", -1),
							n("option", { value: "starttls" }, "STARTTLS", -1),
							n("option", { value: "tls" }, "TLS", -1)
						]], 512), [[x, c.value.imapSecurity]])])
					]),
					n("div", a$, [n("label", o$, [n("span", null, W(H(y)("rechnungswerk", "Benutzer")), 1), X(n("input", {
						"onUpdate:modelValue": t[46] ||= (e) => c.value.imapUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.imapUser]])]), n("label", s$, [n("span", null, W(H(y)("rechnungswerk", "Passwort")), 1), X(n("input", {
						"onUpdate:modelValue": t[47] ||= (e) => Ce.value = e,
						class: "rw-input",
						type: "password",
						placeholder: c.value.imapPasswordSet ? H(y)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, c$), [[D, Ce.value]])])]),
					L(H(ht), {
						modelValue: c.value.imapCleanup,
						disabled: !c.value.imapHost,
						"onUpdate:modelValue": t[48] ||= (e) => c.value.imapCleanup = e
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Bestätigte DATEV-Quittungen nach Verarbeitung in den Papierkorb verschieben (nur eigene, bestätigte Mails)")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"])
				], 512), [[En, v.value === "datev"]]),
				X(n("section", l$, [
					n("h3", null, W(H(y)("rechnungswerk", "Standardtexte")), 1),
					n("p", u$, W(H(y)("rechnungswerk", "Anrede-, Einleitungs- und Schlusstexte werden jetzt als Textbausteine verwaltet – getrennt für Rechnungen und Angebote, mit mehreren Vorlagen je Textbereich.")), 1),
					L(H(J), { onClick: ee }, {
						icon: M(() => [L(md, { size: 20 })]),
						default: M(() => [B(" " + W(H(y)("rechnungswerk", "Textbausteine verwalten")), 1)]),
						_: 1
					})
				], 512), [[En, v.value === "texte"]]),
				X(n("section", d$, [
					n("h3", null, W(H(y)("rechnungswerk", "Zugriff & Administration")), 1),
					n("p", f$, W(H(y)("rechnungswerk", "Lege fest, wer RechnungsWerk nutzen darf. Nextcloud-Server-Administratoren sind immer Admin.")), 1),
					n("div", p$, [
						n("span", m$, W(H(y)("rechnungswerk", "App-Administratoren")), 1),
						n("p", h$, W(H(y)("rechnungswerk", "Dürfen Firmendaten, Nummernkreis, DATEV und den Zugriff festlegen.")), 1),
						L(H(or), {
							modelValue: A.value,
							"onUpdate:modelValue": t[49] ||= (e) => A.value = e,
							options: ve.value,
							loading: ye.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: H(y)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: ct
						}, {
							"no-options": M(() => [B(W(P.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					]),
					n("div", g$, [
						n("span", _$, W(H(y)("rechnungswerk", "Berechtigte Nutzer")), 1),
						n("p", v$, W(H(y)("rechnungswerk", "Dürfen Rechnungen anlegen, sehen, herunterladen und versenden.")), 1),
						L(H(or), {
							modelValue: _e.value,
							"onUpdate:modelValue": t[50] ||= (e) => _e.value = e,
							options: ve.value,
							loading: ye.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: H(y)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: ct
						}, {
							"no-options": M(() => [B(W(P.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					])
				], 512), [[En, v.value === "zugriff"]]),
				X(n("section", y$, [n("h3", null, W(H(y)("rechnungswerk", "WerkPlus")), 1), L(iJ)], 512), [[En, v.value === "werkplus"]]),
				X(n("section", b$, [n("h3", null, W(H(y)("rechnungswerk", "API-Schlüssel")), 1), L(uK)], 512), [[En, v.value === "apikeys"]]),
				o("mcp") ? X((Y(), V("section", x$, [n("h3", null, W(H(y)("rechnungswerk", "KI-Zugriff über MCP")), 1), L(cq)], 512)), [[En, v.value === "mcp"]]) : q("", !0),
				X(n("div", S$, [L(H(J), {
					variant: "primary",
					disabled: H(r).saving || N.value,
					onClick: Tt
				}, {
					icon: M(() => [L(mR, { size: 20 })]),
					default: M(() => [B(" " + W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])], 512), [[En, !["werkplus", "mcp"].includes(v.value)]])
			])])) : q("", !0),
			L(u8, {
				open: re.value,
				name: H(y)("rechnungswerk", "Kleinunternehmer §19 aktivieren"),
				message: H(y)("rechnungswerk", "Damit werden künftige Rechnungen ohne Umsatzsteuer ausgewiesen (§19 UStG). Bestehende festgeschriebene Rechnungen bleiben unverändert. Fortfahren?"),
				confirmLabel: H(y)("rechnungswerk", "Aktivieren"),
				onClose: t[51] ||= (e) => re.value = !1,
				onConfirm: ut
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(u8, {
				open: E.value,
				name: H(y)("rechnungswerk", "Automatischen DATEV-Versand aktivieren"),
				message: H(y)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben automatisch eine E-Mail mit der E-Rechnung an die hinterlegte DATEV-Upload-Mail gesendet. Fortfahren?"),
				confirmLabel: H(y)("rechnungswerk", "Aktivieren"),
				onClose: t[52] ||= (e) => E.value = !1,
				onConfirm: ft
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(u8, {
				open: ie.value,
				name: H(y)("rechnungswerk", "Automatische Ablage aktivieren"),
				message: H(y)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben die ZUGFeRD-PDF automatisch im gewählten Ordner abgelegt. Alle Personen mit Zugriff auf den Ordner können die Rechnungen sehen. Fortfahren?"),
				confirmLabel: H(y)("rechnungswerk", "Aktivieren"),
				onClose: t[53] ||= (e) => ie.value = !1,
				onConfirm: mt
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(u8, {
				open: ae.value,
				name: H(y)("rechnungswerk", "Nummernkreis auf „Fortlaufend“ stellen"),
				message: H(y)("rechnungswerk", "Der Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Der Modus wirkt sich auf alle künftig festgeschriebenen Rechnungen aus. Fortfahren?"),
				confirmLabel: H(y)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[54] ||= (e) => ae.value = !1,
				onConfirm: vt
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(u8, {
				open: oe.value,
				name: H(y)("rechnungswerk", "Angebots-Nummernkreis auf „Fortlaufend“ stellen"),
				message: H(y)("rechnungswerk", "Der Angebots-Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Fortfahren?"),
				confirmLabel: H(y)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[55] ||= (e) => oe.value = !1,
				onConfirm: bt
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-b7118c8b"]]), w$ = { class: "rw-view" }, T$ = { class: "rw-view__head" }, E$ = { class: "rw-view__actions" }, De = ["placeholder", "aria-label"], Oe = { class: "rw-hint" }, ke = {
	key: 2,
	class: "rw-table-wrap"
}, Ae = { class: "rw-table" }, je = { class: "rw-muted" }, Me = 50, Ne = /* @__PURE__ */ U({
	__name: "AuditView",
	setup(e) {
		let t = T([]), r = T(""), i = T(!1), a = T(!1), o = T(!1), s = T(""), c = 0;
		async function u(e) {
			let n = ++c;
			i.value = !0, s.value = "";
			try {
				let i = await t9(r.value.trim(), Me, e);
				if (n !== c) return;
				let a = new Set(t.value.map((e) => e.id));
				t.value = e === 0 ? i : [...t.value, ...i.filter((e) => !a.has(e.id))], o.value = i.length === Me;
			} catch {
				n === c && (s.value = y("rechnungswerk", "Das Protokoll konnte nicht geladen werden."));
			} finally {
				n === c && (i.value = !1, a.value = !0);
			}
		}
		function d() {
			u(t.value.length);
		}
		let f;
		return w(r, () => {
			clearTimeout(f), f = setTimeout(() => u(0), 300);
		}), vr(() => u(0)), (e, c) => {
			let u = Se("router-link");
			return Y(), V("div", w$, [
				n("div", T$, [n("h2", null, W(H(y)("rechnungswerk", "Protokoll")), 1), n("div", E$, [X(n("input", {
					"onUpdate:modelValue": c[0] ||= (e) => r.value = e,
					class: "rw-input",
					type: "search",
					placeholder: H(y)("rechnungswerk", "Nach Nummer filtern"),
					"aria-label": H(y)("rechnungswerk", "Nach Nummer filtern")
				}, null, 8, De), [[D, r.value]])])]),
				n("p", Oe, W(H(y)("rechnungswerk", "Wer was an Rechnungen und Angeboten getan hat, auch über API-Schlüssel. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1),
				s.value ? (Y(), R(H($), {
					key: 0,
					type: "error",
					text: s.value
				}, null, 8, ["text"])) : q("", !0),
				a.value && t.value.length === 0 && !s.value ? (Y(), R(H(ye), {
					key: 1,
					name: H(y)("rechnungswerk", "Keine Einträge")
				}, {
					icon: M(() => [L(vf, { size: 20 })]),
					_: 1
				}, 8, ["name"])) : t.value.length > 0 ? (Y(), V("div", ke, [n("table", Ae, [n("thead", null, [n("tr", null, [
					n("th", null, W(H(y)("rechnungswerk", "Zeitpunkt")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Beleg")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Vorgang")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Durch")), 1)
				])]), n("tbody", null, [(Y(!0), V(F, null, l(t.value, (e) => (Y(), V("tr", { key: e.id }, [
					n("td", je, W(H(a9)(e.createdAt)), 1),
					n("td", null, [e.documentExists && e.documentType !== "recurring_template" ? (Y(), R(u, {
						key: 0,
						to: (e.documentType === "recurring_template" ? null : {
							name: e.documentType === "recurring" ? "recurring-detail" : e.documentType === "quote" ? "quote-detail" : "invoice-detail",
							params: { id: String(e.documentId) }
						}) ?? {
							name: "audit",
							params: {}
						}
					}, {
						default: M(() => [B(W(H(i9)(e)), 1)]),
						_: 2
					}, 1032, ["to"])) : (Y(), V(F, { key: 1 }, [B(W(H(i9)(e)), 1)], 64))]),
					n("td", null, W(H(n9)(e.action)), 1),
					n("td", null, W(H(r9)(e)), 1)
				]))), 128))])])])) : q("", !0),
				o.value ? (Y(), R(H(J), {
					key: 3,
					disabled: i.value,
					onClick: d
				}, {
					default: M(() => [B(W(H(y)("rechnungswerk", "Mehr laden")), 1)]),
					_: 1
				}, 8, ["disabled"])) : q("", !0)
			]);
		};
	}
}), Pe = {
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
}, Fe = ["aria-hidden", "aria-label"], Ie = [
	"fill",
	"width",
	"height"
], Le = { key: 0 }, Re = /*#__PURE__*/ Z(Pe, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-down-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", Le, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z" }, null, -1)], 8, Ie))], 16, Fe);
}]]), ze = {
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
}, Be = ["aria-hidden", "aria-label"], Ve = [
	"fill",
	"width",
	"height"
], He = { key: 0 }, Ue = /*#__PURE__*/ Z(ze, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-up-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", He, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, Ve))], 16, Be);
}]]), We = {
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
}, Ge = ["aria-hidden", "aria-label"], Ke = [
	"fill",
	"width",
	"height"
], qe = { key: 0 }, Je = /*#__PURE__*/ Z(We, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bank-check-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", qe, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M17.8 21.2L15 18.2L16.2 17L17.8 18.6L21.4 15L22.6 16.4L17.8 21.2M13 10H10V17H12.1C12.2 16.2 12.6 15.4 13 14.7V10M16 10V12.3C16.6 12.1 17.3 12 18 12C18.3 12 18.7 12 19 12.1V10H16M12.1 19H2V22H13.5C12.8 21.2 12.3 20.1 12.1 19M21 6L11.5 1L2 6V8H21V6M7 17V10H4V17H7Z" }, null, -1)], 8, Ke))], 16, Ge);
}]]), Ye = {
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
}, Xe = ["aria-hidden", "aria-label"], Ze = [
	"fill",
	"width",
	"height"
], Qe = { key: 0 }, $e = /*#__PURE__*/ Z(Ye, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon delete-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", Qe, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z" }, null, -1)], 8, Ze))], 16, Xe);
}]]), Dt = { class: "rw-view" }, Ot = { class: "rw-view__head" }, kt = { class: "rw-skipped" }, At = { class: "rw-section" }, jt = { class: "rw-toolbar" }, Mt = ["aria-label"], Nt = [
	"data-scheme",
	"aria-pressed",
	"onClick"
], Pt = { class: "rw-field rw-until-field" }, Ft = { class: "rw-hint" }, It = {
	key: 1,
	class: "rw-hint"
}, Lt = {
	key: 2,
	class: "rw-table-wrap"
}, Rt = { class: "rw-table" }, zt = { class: "rw-col-check" }, Bt = { class: "hidden-visually" }, Vt = { class: "num" }, Ht = { class: "rw-due" }, Ut = { class: "rw-col-check" }, Wt = [
	"checked",
	"disabled",
	"aria-label",
	"onChange"
], Gt = { class: "rw-nowrap" }, Kt = { class: "rw-nowrap" }, qt = {
	key: 0,
	class: "rw-subline"
}, Jt = { class: "rw-nowrap" }, Yt = { class: "rw-nowrap" }, Xt = ["title"], Zt = { class: "hidden-visually" }, Qt = { class: "num" }, $t = { class: "rw-due-actions" }, Dn = { class: "rw-chip rw-chip--sum rw-due-sum" }, On = {
	key: 0,
	class: "rw-section"
}, kn = { class: "rw-hint" }, An = { class: "rw-table-wrap" }, jn = { class: "rw-table" }, Mn = { class: "num" }, Nn = { class: "rw-problems" }, Pn = { class: "rw-nowrap" }, Fn = { class: "rw-nowrap" }, In = { class: "rw-nowrap" }, Ln = { class: "rw-problem-reason" }, Rn = { class: "num" }, zn = { class: "rw-section" }, Bn = {
	key: 0,
	class: "rw-hint"
}, Vn = {
	key: 1,
	class: "rw-table-wrap"
}, Hn = { class: "rw-table" }, Un = { class: "num" }, Wn = { class: "num" }, Gn = { class: "rw-batches" }, Kn = { class: "rw-batch" }, qn = { class: "rw-nowrap" }, Jn = { class: "rw-subline" }, Yn = { class: "rw-nowrap" }, Xn = { class: "num" }, Zn = { class: "num" }, Qn = {
	key: 0,
	class: "rw-subline"
}, $n = { class: "rw-col-actions" }, Dr = { class: "rw-actions" }, Or = {
	key: 0,
	class: "rw-batch-items"
}, kr = { colspan: "7" }, Ar = {
	key: 1,
	class: "rw-table rw-table--nested"
}, jr = { class: "num" }, Mr = { class: "rw-nowrap" }, Nr = { class: "rw-nowrap" }, Pr = { class: "num" }, Fr = { class: "rw-subline" }, Ir = { class: "rw-col-actions" }, Lr = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "SepaBatchesView",
	setup(e) {
		let t = ["CORE", "B2B"], r = __(), i = g_(), a = j(() => i.info?.canEdit === !0), o = T(null), s = T([]), c = T("CORE"), u = T(""), d = T(/* @__PURE__ */ new Set()), f = T(!1), p = T(!1), h = T(""), g = T(""), _ = T([]), v = T(null), ee = j(() => (o.value?.items ?? []).filter((e) => e.problem === null && e.scheme === c.value)), b = j(() => (o.value?.items ?? []).filter((e) => e.problem !== null)), x = T(null), te = T([]), ne = T(!1), S = T(null), C = j(() => ee.value.filter((e) => d.value.has(e.invoiceId)).map((e) => e.invoiceId)), w = j(() => ee.value.filter((e) => d.value.has(e.invoiceId)).reduce((e, t) => e + t.totalCents, 0));
		function re(e) {
			return e === "B2B" ? y("rechnungswerk", "Firmenlastschrift") : y("rechnungswerk", "Basislastschrift");
		}
		let E = eC;
		function ie(e) {
			return e.status === "submitted" && e.submittedAt !== null ? y("rechnungswerk", "am {date} von {user}", {
				date: tC(e.submittedAt),
				user: e.submittedByName ?? e.submittedBy ?? "—"
			}) : e.status === "discarded" && e.discardedAt !== null ? y("rechnungswerk", "am {date} von {user}", {
				date: tC(e.discardedAt),
				user: e.discardedByName ?? e.discardedBy ?? "—"
			}) : "";
		}
		async function ae(e) {
			ne.value = !0;
			try {
				let t = (await _7(e)).items;
				x.value === e && (te.value = t);
			} catch (t) {
				x.value === e && (ce(t, y("rechnungswerk", "Laden fehlgeschlagen")), te.value = []);
			} finally {
				x.value === e && (ne.value = !1);
			}
		}
		async function oe(e) {
			x.value === e.id ? x.value = null : (x.value = e.id, await ae(e.id));
		}
		async function se(e) {
			let t = S.value;
			if (S.value = null, t !== null) {
				p.value = !0, h.value = "", g.value = "";
				try {
					g.value = await C7(t.invoiceId, t.number, e);
				} catch (e) {
					ce(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					p.value = !1;
				}
				await me();
			}
		}
		function ce(e, t) {
			h.value = e.message ?? t;
		}
		async function O() {
			f.value = !0;
			try {
				let e = await h7(u.value);
				o.value = e, u.value = e.until, d.value = new Set(e.items.filter((e) => e.problem === null).map((e) => e.invoiceId));
			} catch (e) {
				ce(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				f.value = !1;
			}
		}
		async function le() {
			try {
				s.value = await g7();
			} catch (e) {
				ce(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}
		let ue = j(() => {
			switch (v.value?.kind) {
				case "submit": return y("rechnungswerk", "Als eingereicht markieren");
				case "discard": return y("rechnungswerk", "Sammeldatei verwerfen");
				default: return y("rechnungswerk", "Sammeldatei erzeugen");
			}
		}), de = j(() => {
			let e = v.value;
			return e === null ? "" : e.kind === "create" ? y("rechnungswerk", "In eine Sammeldatei übernehmen? Anzahl: {count}, Summe: {sum}, {scheme}. Die Rechnungen sind danach eingeplant und lassen sich erst wieder stornieren, wenn die Datei verworfen ist.", {
				count: C.value.length,
				sum: i2(w.value),
				scheme: re(c.value)
			}) : e.kind === "submit" ? y("rechnungswerk", "Erst markieren, wenn die Datei bei der Bank hochgeladen ist. Danach zählt der Einzug am Mandat, letztmalige und einmalige Mandate enden, und die Datei lässt sich nicht mehr verwerfen.") : y("rechnungswerk", "Nur verwerfen, wenn die Datei nicht bei der Bank eingereicht wurde. Die Rechnungen sind danach wieder fällig; ein erneutes Einreichen der alten Datei würde doppelt einziehen.");
		}), fe = j(() => {
			switch (v.value?.kind) {
				case "submit": return y("rechnungswerk", "Eingereicht");
				case "discard": return y("rechnungswerk", "Verwerfen");
				default: return y("rechnungswerk", "Erzeugen");
			}
		});
		async function pe() {
			let e = v.value;
			if (v.value = null, e !== null) {
				p.value = !0, h.value = "", g.value = "", _.value = [];
				try {
					if (e.kind === "create") {
						let e = await v7(C.value, c.value);
						_.value = e.skipped, g.value = y("rechnungswerk", "Sammeldatei erzeugt, Anzahl Lastschriften: {count}. Jetzt herunterladen und bei der Bank einreichen.", { count: e.batch.txCount });
					} else if (e.kind === "submit") {
						let t = await y7(e.batch.id), n = Array.isArray(t.warnings) ? [] : t.warnings.revokedMandates ?? [];
						g.value = n.length > 0 ? y("rechnungswerk", "Als eingereicht markiert. Achtung, inzwischen widerrufen oder verfallen: {mandates}. Diese Einzüge bitte mit der Bank klären.", { mandates: n.join(", ") }) : y("rechnungswerk", "Als eingereicht markiert.");
					} else await b7(e.batch.id), g.value = y("rechnungswerk", "Sammeldatei verworfen. Die Rechnungen sind wieder fällig.");
				} catch (e) {
					ce(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					p.value = !1;
				}
				await me();
			}
		}
		async function me() {
			await Promise.all(r ? [O(), le()] : [le()]), x.value !== null && await ae(x.value);
		}
		return vr(async () => {
			await Promise.all(r ? [O(), le()] : [le()]);
		}), (e, i) => {
			let T = Se("router-link");
			return Y(), V("div", Dt, [
				n("div", Ot, [n("h2", null, W(H(y)("rechnungswerk", "Lastschriften")), 1)]),
				h.value ? (Y(), R(H($), {
					key: 0,
					type: "error",
					text: h.value
				}, null, 8, ["text"])) : q("", !0),
				g.value ? (Y(), R(H($), {
					key: 1,
					type: "success",
					text: g.value
				}, null, 8, ["text"])) : q("", !0),
				_.value.length > 0 ? (Y(), R(H($), {
					key: 2,
					type: "warning",
					text: H(y)("rechnungswerk", "Nicht in die Datei aufgenommen:")
				}, {
					default: M(() => [n("ul", kt, [(Y(!0), V(F, null, l(_.value, (e) => (Y(), V("li", { key: e.invoiceId }, W(e.number ?? `#${e.invoiceId}`) + ": " + W(e.message), 1))), 128))])]),
					_: 1
				}, 8, ["text"])) : q("", !0),
				H(r) ? q("", !0) : (Y(), R(H($), {
					key: 3,
					type: "warning",
					text: H(y)("rechnungswerk", "Neue Sammeldateien erfordern eine aktive WerkPlus-Lizenz. Offene Dateien lassen sich weiter herunterladen, als eingereicht markieren oder verwerfen.")
				}, null, 8, ["text"])),
				H(r) ? (Y(), V(F, { key: 4 }, [n("section", At, [
					n("h3", null, W(H(y)("rechnungswerk", "Fällige Lastschriften")), 1),
					(Y(!0), V(F, null, l(o.value?.blocking ?? [], (e) => (Y(), R(H($), {
						key: e,
						type: "error",
						text: e
					}, null, 8, ["text"]))), 128)),
					n("div", jt, [n("div", {
						class: "rw-seg",
						role: "group",
						"aria-label": H(y)("rechnungswerk", "Lastschriftart")
					}, [(Y(), V(F, null, l(t, (e) => n("button", {
						key: e,
						type: "button",
						"data-scheme": e,
						class: K(["rw-seg__btn", { active: c.value === e }]),
						"aria-pressed": c.value === e,
						onClick: (t) => c.value = e
					}, W(re(e)), 11, Nt)), 64))], 8, Mt), n("label", Pt, [n("span", null, W(H(y)("rechnungswerk", "Fällig bis")), 1), X(n("input", {
						"onUpdate:modelValue": i[0] ||= (e) => u.value = e,
						class: "rw-input rw-until",
						type: "date",
						onChange: O
					}, null, 544), [[D, u.value]])])]),
					n("p", Ft, W(H(y)("rechnungswerk", "Eingezogen wird am Fälligkeitstag, frühestens am {date} (Einreichungsvorlauf). Eine Datei enthält nur eine Lastschriftart.", { date: H(E)(o.value?.earliestCollection ?? null) })), 1),
					f.value && !o.value ? (Y(), R(H(xe), {
						key: 0,
						size: 32
					})) : ee.value.length === 0 ? (Y(), V("p", It, W(H(y)("rechnungswerk", "Keine fälligen Lastschriften dieser Art.")), 1)) : (Y(), V("div", Lt, [n("table", Rt, [n("thead", null, [n("tr", null, [
						n("th", zt, [n("span", Bt, W(H(y)("rechnungswerk", "Auswahl")), 1)]),
						n("th", null, W(H(y)("rechnungswerk", "Nummer")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Mandat")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Fällig")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Einzug")), 1),
						n("th", Vt, W(H(y)("rechnungswerk", "Betrag")), 1)
					])]), n("tbody", Ht, [(Y(!0), V(F, null, l(ee.value, (e) => (Y(), V("tr", { key: e.invoiceId }, [
						n("td", Ut, [n("input", {
							type: "checkbox",
							checked: d.value.has(e.invoiceId),
							disabled: !a.value,
							"aria-label": H(y)("rechnungswerk", "Rechnung {number} einziehen", { number: e.number ?? "" }),
							onChange: (t) => function(e, t) {
								let n = new Set(d.value);
								t ? n.add(e) : n.delete(e), d.value = n;
							}(e.invoiceId, t.target.checked)
						}, null, 40, Wt)]),
						n("td", Gt, W(e.number), 1),
						n("td", null, W(e.recipientName ?? "—"), 1),
						n("td", Kt, [B(W(e.mandateReference ?? "—") + " ", 1), e.sequenceType && e.sequenceType !== "RCUR" ? (Y(), V("div", qt, W(e.sequenceType === "FNAL" ? y("rechnungswerk", "Letztmalig, beendet das Mandat") : y("rechnungswerk", "Einmalig, beendet das Mandat")), 1)) : q("", !0)]),
						n("td", Jt, W(H(E)(e.dueDate)), 1),
						n("td", Yt, [B(W(H(E)(e.collectionDate)) + " ", 1), e.dueDate && e.collectionDate > e.dueDate ? (Y(), V(F, { key: 0 }, [n("span", {
							class: "rw-later",
							"aria-hidden": "true",
							title: H(y)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")
						}, "*", 8, Xt), n("span", Zt, W(H(y)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")), 1)], 64)) : q("", !0)]),
						n("td", Qt, W(H(i2)(e.totalCents)), 1)
					]))), 128))])])])),
					n("div", $t, [n("span", Dn, [B(W(H(y)("rechnungswerk", "{count} ausgewählt:", { count: C.value.length })) + " ", 1), n("strong", null, W(H(i2)(w.value)), 1)]), a.value ? (Y(), R(H(J), {
						key: 0,
						class: "rw-create",
						variant: "primary",
						disabled: C.value.length === 0 || (o.value?.blocking.length ?? 0) > 0 || p.value,
						onClick: i[1] ||= (e) => v.value = { kind: "create" }
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Sammeldatei erzeugen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0)])
				]), b.value.length > 0 ? (Y(), V("section", On, [
					n("h3", null, W(H(y)("rechnungswerk", "Probleme")), 1),
					n("p", kn, W(H(y)("rechnungswerk", "Diese fälligen Lastschrift-Rechnungen können derzeit nicht eingezogen werden. Der Grund steht in der Zeile.")), 1),
					n("div", An, [n("table", jn, [n("thead", null, [n("tr", null, [
						n("th", null, W(H(y)("rechnungswerk", "Nummer")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Mandat")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Fällig")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Grund")), 1),
						n("th", Mn, W(H(y)("rechnungswerk", "Betrag")), 1)
					])]), n("tbody", Nn, [(Y(!0), V(F, null, l(b.value, (e) => (Y(), V("tr", { key: e.invoiceId }, [
						n("td", Pn, [L(T, {
							class: "rw-doc-link",
							to: {
								name: "invoice-detail",
								params: { id: String(e.invoiceId) }
							}
						}, {
							default: M(() => [B(W(e.number), 1)]),
							_: 2
						}, 1032, ["to"])]),
						n("td", null, W(e.recipientName ?? "—"), 1),
						n("td", Fn, W(e.mandateReference ?? "—"), 1),
						n("td", In, W(H(E)(e.dueDate)), 1),
						n("td", Ln, W(e.problem?.message), 1),
						n("td", Rn, W(H(i2)(e.totalCents)), 1)
					]))), 128))])])])
				])) : q("", !0)], 64)) : q("", !0),
				n("section", zn, [n("h3", null, W(H(y)("rechnungswerk", "Sammeldateien")), 1), s.value.length === 0 ? (Y(), V("p", Bn, W(H(y)("rechnungswerk", "Noch keine Sammeldatei erzeugt.")), 1)) : (Y(), V("div", Vn, [n("table", Hn, [n("thead", null, [n("tr", null, [
					n("th", null, W(H(y)("rechnungswerk", "Erzeugt")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Art")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Einzug")), 1),
					n("th", Un, W(H(y)("rechnungswerk", "Anzahl")), 1),
					n("th", Wn, W(H(y)("rechnungswerk", "Summe")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Status")), 1),
					i[4] ||= n("th", { class: "rw-col-actions" }, null, -1)
				])]), n("tbody", Gn, [(Y(!0), V(F, null, l(s.value, (e) => {
					var t;
					return Y(), V(F, { key: e.id }, [n("tr", Kn, [
						n("td", qn, [B(W(H(tC)(e.createdAt)) + " ", 1), n("div", Jn, W(e.msgId), 1)]),
						n("td", null, W(re(e.scheme)), 1),
						n("td", Yn, W(function(e) {
							let t = E(e.collectionDateMin);
							return e.collectionDateMax && e.collectionDateMax !== e.collectionDateMin ? `${t} – ${E(e.collectionDateMax)}` : t;
						}(e)), 1),
						n("td", Xn, W(e.txCount), 1),
						n("td", Zn, W(H(i2)(e.totalCents)), 1),
						n("td", null, [B(W((t = e.status) === "submitted" ? y("rechnungswerk", "Eingereicht") : t === "discarded" ? y("rechnungswerk", "Verworfen") : y("rechnungswerk", "Offen")) + " ", 1), ie(e) ? (Y(), V("div", Qn, W(ie(e)), 1)) : q("", !0)]),
						n("td", $n, [n("div", Dr, [
							L(H(J), {
								class: "rw-positions",
								variant: "tertiary",
								"aria-expanded": x.value === e.id ? "true" : "false",
								"aria-label": x.value === e.id ? H(y)("rechnungswerk", "Positionen ausblenden") : H(y)("rechnungswerk", "Positionen"),
								title: x.value === e.id ? H(y)("rechnungswerk", "Positionen ausblenden") : H(y)("rechnungswerk", "Positionen"),
								onClick: (t) => oe(e)
							}, {
								icon: M(() => [x.value === e.id ? (Y(), R(Ue, {
									key: 0,
									size: 20
								})) : (Y(), R(Re, {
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
							e.status === "discarded" ? q("", !0) : (Y(), R(H(J), {
								key: 0,
								class: "rw-download",
								variant: "tertiary",
								"aria-label": H(y)("rechnungswerk", "Herunterladen"),
								title: H(y)("rechnungswerk", "Herunterladen"),
								onClick: (t) => H(x7)(e.id)
							}, {
								icon: M(() => [L(p1, { size: 20 })]),
								_: 1
							}, 8, [
								"aria-label",
								"title",
								"onClick"
							])),
							a.value && e.status === "created" ? (Y(), R(H(m), {
								key: 1,
								disabled: p.value,
								"aria-label": H(y)("rechnungswerk", "Aktionen")
							}, {
								default: M(() => [L(H(he), {
									class: "rw-submit",
									closeAfterClick: !0,
									onClick: (t) => v.value = {
										kind: "submit",
										batch: e
									}
								}, {
									icon: M(() => [L(Je, { size: 20 })]),
									default: M(() => [B(" " + W(H(y)("rechnungswerk", "Als eingereicht markieren")), 1)]),
									_: 1
								}, 8, ["onClick"]), L(H(he), {
									class: "rw-discard",
									closeAfterClick: !0,
									onClick: (t) => v.value = {
										kind: "discard",
										batch: e
									}
								}, {
									icon: M(() => [L($e, { size: 20 })]),
									default: M(() => [B(" " + W(H(y)("rechnungswerk", "Verwerfen")), 1)]),
									_: 1
								}, 8, ["onClick"])]),
								_: 2
							}, 1032, ["disabled", "aria-label"])) : q("", !0)
						])])
					]), x.value === e.id ? (Y(), V("tr", Or, [n("td", kr, [ne.value ? (Y(), R(H(xe), {
						key: 0,
						size: 24
					})) : (Y(), V("table", Ar, [n("thead", null, [n("tr", null, [
						n("th", null, W(H(y)("rechnungswerk", "Rechnung")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Zahler")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Mandat")), 1),
						n("th", jr, W(H(y)("rechnungswerk", "Betrag")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Stand")), 1),
						i[5] ||= n("th", { class: "rw-col-actions" }, null, -1)
					])]), n("tbody", null, [(Y(!0), V(F, null, l(te.value, (t) => (Y(), V("tr", {
						key: t.id,
						class: "rw-item"
					}, [
						n("td", Mr, [L(T, {
							class: "rw-doc-link",
							to: {
								name: "invoice-detail",
								params: { id: String(t.invoiceId) }
							}
						}, {
							default: M(() => [B(W(t.invoiceNumber), 1)]),
							_: 2
						}, 1032, ["to"])]),
						n("td", null, W(t.debtorName ?? "—"), 1),
						n("td", Nr, W(t.mandateReference), 1),
						n("td", Pr, W(H(i2)(t.amountCents)), 1),
						n("td", null, [t.status === "returned" ? (Y(), V(F, { key: 0 }, [B(W(H(y)("rechnungswerk", "Zurückgegeben")) + " ", 1), n("div", Fr, W(function(e) {
							let t = e.returnedAt === null ? "—" : tC(e.returnedAt);
							return e.returnReason ? y("rechnungswerk", "{reason}, erfasst am {date}", {
								reason: e.returnReason,
								date: t
							}) : y("rechnungswerk", "erfasst am {date}", { date: t });
						}(t)), 1)], 64)) : (Y(), V(F, { key: 1 }, [B(W(e.status === "submitted" ? H(y)("rechnungswerk", "Eingereicht") : H(y)("rechnungswerk", "In der Datei")), 1)], 64))]),
						n("td", Ir, [a.value && e.status === "submitted" && t.status === "included" ? (Y(), R(H(J), {
							key: 0,
							class: "rw-return",
							variant: "tertiary",
							disabled: p.value,
							onClick: (e) => S.value = {
								invoiceId: t.invoiceId,
								number: t.invoiceNumber,
								sequenceType: t.sequenceType
							}
						}, {
							default: M(() => [B(W(H(y)("rechnungswerk", "Als Rücklastschrift erfassen")), 1)]),
							_: 1
						}, 8, ["disabled", "onClick"])) : q("", !0)])
					]))), 128))])]))])])) : q("", !0)], 64);
				}), 128))])])]))]),
				L(u8, {
					open: v.value !== null,
					name: ue.value,
					message: de.value,
					confirmLabel: fe.value,
					destructive: v.value?.kind === "discard",
					onClose: i[2] ||= (e) => v.value = null,
					onConfirm: pe
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel",
					"destructive"
				]),
				L(m7, {
					open: S.value !== null,
					number: S.value?.number ?? null,
					sequenceType: S.value?.sequenceType ?? null,
					onClose: i[3] ||= (e) => S.value = null,
					onConfirm: se
				}, null, 8, [
					"open",
					"number",
					"sequenceType"
				])
			]);
		};
	}
}), [["__scopeId", "data-v-a997f564"]]), Rr = { class: "rw-view" }, zr = { class: "rw-view__head" }, Br = {
	key: 5,
	class: "rw-table-wrap"
}, Vr = { class: "rw-table" }, Hr = { class: "num" }, Ur = ["onClick"], Wr = {
	key: 0,
	class: "rw-status-note"
}, Gr = {
	key: 1,
	class: "rw-status-note"
}, Kr = {
	key: 2,
	class: "rw-status-note"
}, qr = { class: "num" }, Jr = { class: "rw-col-actions" }, Yr = {
	key: 0,
	class: "rw-actions"
}, Xr = { class: "rw-resume-choice" }, Zr = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "RecurringView",
	setup(e) {
		let t = hs(), r = dS(), i = g_(), a = j(() => !y_()), o = j(() => i.info?.canEdit === !0), s = j(() => o.value && !a.value), c = T(""), u = T(!1), d = T(""), f = T(null), p = T(null), m = T(!1), h = (e) => ({
			active: y("rechnungswerk", "Aktiv"),
			paused: y("rechnungswerk", "Angehalten"),
			ended: y("rechnungswerk", "Beendet")
		})[e], g = (e) => e === 1 ? y("rechnungswerk", "monatlich") : e === 3 ? y("rechnungswerk", "vierteljährlich") : e === 6 ? y("rechnungswerk", "halbjährlich") : y("rechnungswerk", "jährlich"), _ = (e) => ({
			draft: y("rechnungswerk", "Nur Entwürfe"),
			commit: y("rechnungswerk", "Festschreiben"),
			commit_send: y("rechnungswerk", "Festschreiben und senden")
		})[e];
		function v() {
			s.value && t.push({ name: "recurring-new" });
		}
		function ee() {
			f.value = null, p.value = null;
		}
		function b(e, t) {
			let n = e;
			c.value = n.message ?? t, u.value = n.werkplusLimit === !0;
		}
		async function x() {
			if (p.value) try {
				await r.pause(p.value.id), d.value = y("rechnungswerk", "Serie angehalten."), ee();
			} catch (e) {
				b(e, y("rechnungswerk", "Anhalten fehlgeschlagen"));
			}
		}
		async function te() {
			if (p.value) try {
				await r.resume(p.value.id, m.value), d.value = y("rechnungswerk", "Serie fortgesetzt."), ee();
			} catch (e) {
				b(e, y("rechnungswerk", "Fortsetzen fehlgeschlagen"));
			}
		}
		async function ne() {
			if (p.value) try {
				await r.end(p.value.id), d.value = y("rechnungswerk", "Serie beendet."), ee();
			} catch (e) {
				b(e, y("rechnungswerk", "Beenden fehlgeschlagen"));
			}
		}
		async function S() {
			if (p.value) try {
				await r.remove(p.value.id), d.value = y("rechnungswerk", "Serie gelöscht."), ee();
			} catch (e) {
				b(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
			}
		}
		return vr(() => {
			r.fetchAll().catch((e) => b(e, y("rechnungswerk", "Laden fehlgeschlagen")));
		}), (e, i) => (Y(), V("div", Rr, [
			n("div", zr, [n("h2", null, W(H(y)("rechnungswerk", "Serienrechnungen")), 1), s.value ? (Y(), R(H(J), {
				key: 0,
				variant: "primary",
				onClick: v
			}, {
				default: M(() => [B(W(H(y)("rechnungswerk", "Serie anlegen")), 1)]),
				_: 1
			})) : q("", !0)]),
			c.value ? (Y(), R(H($), {
				key: 0,
				type: "error",
				text: c.value
			}, tr({ _: 2 }, [u.value ? {
				name: "actions",
				fn: M(() => [L(sg)]),
				key: "0"
			} : void 0]), 1032, ["text"])) : q("", !0),
			a.value ? (Y(), R(H($), {
				key: 1,
				type: "info",
				text: H(y)("rechnungswerk", "Serienrechnungen sind Teil von WerkPlus. Der geplante Lauf ist pausiert.")
			}, {
				actions: M(() => [L(sg)]),
				_: 1
			}, 8, ["text"])) : q("", !0),
			d.value ? (Y(), R(H($), {
				key: 2,
				type: "success",
				text: d.value
			}, null, 8, ["text"])) : q("", !0),
			H(r).loading && H(r).series.length === 0 ? (Y(), R(H(xe), {
				key: 3,
				size: 32
			})) : !H(r).loading && H(r).series.length === 0 ? (Y(), R(H(ye), {
				key: 4,
				name: H(y)("rechnungswerk", "Noch keine Serienrechnungen"),
				description: H(y)("rechnungswerk", "Lege eine Serie aus einer Rechnungsvorlage an. Zu jedem Termin entsteht automatisch eine Rechnung, als Entwurf zur Prüfung oder gleich festgeschrieben.")
			}, {
				icon: M(() => [L(op, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(r).series.length > 0 ? (Y(), V("div", Br, [n("table", Vr, [n("thead", null, [n("tr", null, [
				n("th", null, W(H(y)("rechnungswerk", "Status")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Name")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Intervall")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Nächster Termin")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Modus")), 1),
				n("th", Hr, W(H(y)("rechnungswerk", "Brutto")), 1),
				i[1] ||= n("th", { class: "rw-col-actions" }, null, -1)
			])]), n("tbody", null, [(Y(!0), V(F, null, l(H(r).series, (e) => (Y(), V("tr", {
				key: e.id,
				class: "rw-row-clickable rw-recurring-row",
				onClick: (n) => function(e) {
					t.push({
						name: "recurring-detail",
						params: { id: String(e) }
					});
				}(e.id)
			}, [
				n("td", null, [
					B(W(h(e.status)) + " ", 1),
					e.status === "paused" && e.pauseReason === "owner_no_access" ? (Y(), V("span", Wr, W(H(y)("rechnungswerk", "Zuständige Person ohne Zugriff")), 1)) : q("", !0),
					e.lastErrorCode ? (Y(), V("span", Gr, W(H(y)("rechnungswerk", "Letzter Lauf fehlgeschlagen")), 1)) : q("", !0),
					e.openFailure ? (Y(), V("span", Kr, W(e.openFailure === "commit_failed" ? H(y)("rechnungswerk", "Festschreiben gescheitert") : H(y)("rechnungswerk", "Versand gescheitert")), 1)) : q("", !0)
				]),
				n("td", null, W(e.name), 1),
				n("td", null, W(e.template.recipientName ?? H(y)("rechnungswerk", "Ohne Empfänger")), 1),
				n("td", null, W(g(e.intervalMonths)), 1),
				n("td", null, W(H(eC)(e.nextRunDate)), 1),
				n("td", null, W(_(e.mode)), 1),
				n("td", qr, W(H(i2)(e.template.totalCents)), 1),
				n("td", Jr, [o.value ? (Y(), V("div", Yr, [
					e.status === "active" ? (Y(), R(H(J), {
						key: 0,
						variant: "tertiary",
						onClick: I((t) => function(e) {
							p.value = e, f.value = "pause";
						}(e), ["stop"])
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Anhalten")), 1)]),
						_: 1
					}, 8, ["onClick"])) : e.status === "paused" && s.value ? (Y(), R(H(J), {
						key: 1,
						variant: "tertiary",
						onClick: I((t) => function(e) {
							s.value && (p.value = e, m.value = !1, f.value = "resume");
						}(e), ["stop"])
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Fortsetzen")), 1)]),
						_: 1
					}, 8, ["onClick"])) : q("", !0),
					e.status !== "ended" && s.value ? (Y(), R(H(J), {
						key: 2,
						variant: "tertiary",
						onClick: I((t) => function(e) {
							s.value && (p.value = e, f.value = "end");
						}(e), ["stop"])
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Beenden")), 1)]),
						_: 1
					}, 8, ["onClick"])) : q("", !0),
					L(H(J), {
						variant: "tertiary",
						onClick: I((t) => function(e) {
							p.value = e, f.value = "delete";
						}(e), ["stop"])
					}, {
						default: M(() => [B(W(H(y)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["onClick"])
				])) : q("", !0)])
			], 8, Ur))), 128))])])])) : q("", !0),
			L(u8, {
				open: f.value === "pause",
				name: H(y)("rechnungswerk", "Serie anhalten"),
				message: H(y)("rechnungswerk", "Solange die Serie angehalten ist, werden für sie keine Termine vorgemerkt."),
				confirmLabel: H(y)("rechnungswerk", "Anhalten"),
				onClose: ee,
				onConfirm: x
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(u8, {
				open: f.value === "resume",
				name: H(y)("rechnungswerk", "Serie fortsetzen"),
				message: H(y)("rechnungswerk", "Wie sollen verpasste Termine behandelt werden?"),
				confirmLabel: H(y)("rechnungswerk", "Fortsetzen"),
				onClose: ee,
				onConfirm: te
			}, {
				default: M(() => [n("label", Xr, [X(n("input", {
					"onUpdate:modelValue": i[0] ||= (e) => m.value = e,
					type: "checkbox"
				}, null, 512), [[it, m.value]]), B(" " + W(H(y)("rechnungswerk", "Verpasste Termine als Entwürfe nachholen")), 1)])]),
				_: 1
			}, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(u8, {
				open: f.value === "end",
				name: H(y)("rechnungswerk", "Serie beenden"),
				message: H(y)("rechnungswerk", "Die Serie wird endgültig beendet. Bereits erzeugte Rechnungen bleiben unverändert."),
				confirmLabel: H(y)("rechnungswerk", "Beenden"),
				destructive: "",
				onClose: ee,
				onConfirm: ne
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(u8, {
				open: f.value === "delete",
				name: H(y)("rechnungswerk", "Serie löschen"),
				message: H(y)("rechnungswerk", "Nur eine Serie ohne bereits erzeugte Läufe kann gelöscht werden."),
				confirmLabel: H(y)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: ee,
				onConfirm: S
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-e359f0e1"]]), Qr = {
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
}, $r = ["aria-hidden", "aria-label"], Di = [
	"fill",
	"width",
	"height"
], Oi = { key: 0 }, ki = /*#__PURE__*/ Z(Qr, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon alert-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", Oi, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16" }, null, -1)], 8, Di))], 16, $r);
}]]), Ai = {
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
}, ji = ["aria-hidden", "aria-label"], Mi = [
	"fill",
	"width",
	"height"
], Ni = { key: 0 }, Pi = /*#__PURE__*/ Z(Ai, [["render", function(e, t, r, i, a, o) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-upload-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", Ni, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M14,2L20,8V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2H14M18,20V9H13V4H6V20H18M12,12L16,16H13.5V19H10.5V16H8L12,12Z" }, null, -1)], 8, Mi))], 16, ji);
}]]), Fi = (e, t) => gm("/einvoice-check", e, t), Ii = (e) => Q(`/invoices/${e}/einvoice-check`);
// src/utils/einvoiceLabels.ts
function Li(e, t) {
	return t === null || t === "" ? "—" : Object.hasOwn(e, t) ? `${e[t]} (${t})` : t;
}
var Ri = (e) => Li({
	326: y("rechnungswerk", "Teilrechnung"),
	380: y("rechnungswerk", "Rechnung"),
	381: y("rechnungswerk", "Gutschrift"),
	384: y("rechnungswerk", "Rechnungskorrektur"),
	386: y("rechnungswerk", "Vorauszahlungsrechnung"),
	389: y("rechnungswerk", "Selbst ausgestellte Rechnung"),
	751: y("rechnungswerk", "Rechnungsinformation"),
	875: y("rechnungswerk", "Abschlagsrechnung (Bau)"),
	876: y("rechnungswerk", "Teilschlussrechnung (Bau)"),
	877: y("rechnungswerk", "Schlussrechnung (Bau)")
}, e), zi = (e) => Li({
	1: y("rechnungswerk", "Nicht festgelegt"),
	10: y("rechnungswerk", "Bargeld"),
	30: y("rechnungswerk", "Überweisung"),
	42: y("rechnungswerk", "Zahlung auf Bankkonto"),
	48: y("rechnungswerk", "Kartenzahlung"),
	49: y("rechnungswerk", "Lastschrift"),
	57: y("rechnungswerk", "Dauerauftrag"),
	58: y("rechnungswerk", "SEPA-Überweisung"),
	59: y("rechnungswerk", "SEPA-Lastschrift"),
	97: y("rechnungswerk", "Verrechnung"),
	ZZZ: y("rechnungswerk", "Sonstige")
}, e), Bi = (e) => Li({
	S: y("rechnungswerk", "Regelsteuersatz"),
	Z: y("rechnungswerk", "Nullsatz"),
	E: y("rechnungswerk", "Steuerbefreit"),
	AE: y("rechnungswerk", "Steuerschuldnerschaft des Leistungsempfängers"),
	K: y("rechnungswerk", "Innergemeinschaftliche Lieferung"),
	G: y("rechnungswerk", "Ausfuhr"),
	O: y("rechnungswerk", "Nicht steuerbar"),
	L: y("rechnungswerk", "Kanarische Inseln"),
	M: y("rechnungswerk", "Ceuta und Melilla")
}, e), Vi = (e) => Li({
	C62: y("rechnungswerk", "Stück"),
	H87: y("rechnungswerk", "Stück"),
	XPP: y("rechnungswerk", "Stück"),
	HUR: y("rechnungswerk", "Stunde"),
	MIN: y("rechnungswerk", "Minute"),
	DAY: y("rechnungswerk", "Tag"),
	WEE: y("rechnungswerk", "Woche"),
	MON: y("rechnungswerk", "Monat"),
	ANN: y("rechnungswerk", "Jahr"),
	LS: y("rechnungswerk", "Pauschal"),
	SET: y("rechnungswerk", "Satz"),
	GRM: y("rechnungswerk", "Gramm"),
	KGM: y("rechnungswerk", "kg"),
	TNE: y("rechnungswerk", "Tonne"),
	MTR: y("rechnungswerk", "Meter"),
	KMT: y("rechnungswerk", "Kilometer"),
	MTK: y("rechnungswerk", "m²"),
	MTQ: y("rechnungswerk", "Kubikmeter"),
	LTR: y("rechnungswerk", "Liter"),
	KWH: y("rechnungswerk", "kWh"),
	P1: y("rechnungswerk", "Prozent")
}, e);
function Hi(e) {
	return e === null ? "—" : new Intl.NumberFormat(fe(), {
		style: "percent",
		maximumFractionDigits: 2
	}).format(e / 1e4);
}
function Ui(e) {
	if (e === null) return "—";
	let t = /^(-?)(\d+)(?:\.(\d+))?$/.exec(e);
	if (t === null) return e;
	let n = new Intl.NumberFormat(fe()).formatToParts(1234.5), r = n.find((e) => e.type === "group")?.value ?? "", i = n.find((e) => e.type === "decimal")?.value ?? ",", a = t[2].replace(/\B(?=(\d{3})+(?!\d))/g, r);
	return t[1] + a + (t[3] ? i + t[3] : "");
}
function Wi(e) {
	return e === null ? "—" : /^\d{4}-\d{2}-\d{2}$/.test(e) && !Number.isNaN(Date.parse(e + "T00:00:00Z")) ? eC(e) : e;
}
// src/views/EInvoiceCheckView.vue?vue&type=script&setup=true&lang.ts
var Gi = { class: "rw-view" }, Ki = { class: "rw-view__head" }, qi = { class: "rw-section" }, Ji = { class: "rw-hint" }, Yi = ["aria-label"], Xi = {
	class: "rw-section",
	"data-test": "findings"
}, Zi = {
	key: 0,
	class: "rw-hint"
}, Qi = { class: "rw-einv-findings" }, $i = {
	key: 0,
	class: "rw-einv-rule"
}, Da = {
	key: 0,
	class: "rw-einv-rule"
}, Oa = { class: "rw-hint" }, ka = { class: "rw-section" }, Aa = { class: "rw-einv-facts" }, ja = {
	key: 0,
	class: "rw-einv-term"
}, Ma = { class: "rw-einv-parties" }, Na = { class: "rw-einv-facts" }, Pa = {
	key: 0,
	class: "rw-einv-term"
}, Fa = { class: "rw-section" }, Ia = { class: "rw-einv-facts" }, La = {
	key: 0,
	class: "rw-einv-term"
}, Ra = {
	class: "rw-section",
	"data-test": "lines"
}, za = {
	key: 0,
	class: "rw-hint"
}, Ba = {
	key: 1,
	class: "rw-table-wrap"
}, Va = { class: "rw-table" }, Ha = { class: "num" }, Ua = { class: "num" }, Wa = { class: "num" }, Ga = {
	key: 0,
	class: "rw-subline"
}, Ka = { class: "num" }, qa = { class: "num" }, Ja = { class: "num" }, Ya = {
	key: 0,
	class: "rw-section"
}, Xa = { class: "rw-table-wrap" }, Za = { class: "rw-table" }, Qa = { class: "num" }, $a = { class: "num" }, Do = { class: "rw-section" }, Oo = {
	key: 0,
	class: "rw-hint"
}, ko = {
	key: 1,
	class: "rw-table-wrap"
}, Ao = { class: "rw-table" }, jo = { class: "num" }, Mo = { class: "num" }, No = { class: "num" }, Po = { class: "num" }, Fo = {
	class: "rw-section",
	"data-test": "totals"
}, Io = { class: "rw-einv-facts" }, Lo = {
	key: 0,
	class: "rw-einv-term"
}, Ro = { class: "rw-einv-amount" }, zo = [
	{
		path: "/",
		redirect: { name: "invoices" }
	},
	{
		path: "/invoices",
		name: "invoices",
		component: v4
	},
	{
		path: "/invoices/new",
		name: "invoice-new",
		component: _k
	},
	{
		path: "/invoices/:id",
		name: "invoice-detail",
		component: _k,
		props: !0
	},
	{
		path: "/quotes",
		name: "quotes",
		component: sA
	},
	{
		path: "/quotes/new",
		name: "quote-new",
		component: _k
	},
	{
		path: "/quotes/:id",
		name: "quote-detail",
		component: _k,
		props: !0
	},
	{
		path: "/recurring",
		name: "recurring",
		component: Zr
	},
	{
		path: "/recurring/new",
		name: "recurring-new",
		component: _k
	},
	{
		path: "/recurring/:id",
		name: "recurring-detail",
		component: _k,
		props: !0
	},
	{
		path: "/sepa-batches",
		name: "sepa-batches",
		component: Lr
	},
	{
		path: "/customers",
		name: "customers",
		component: lR
	},
	{
		path: "/reports",
		name: "reports",
		component: SN
	},
	{
		path: "/einvoice-check",
		name: "einvoice-check",
		component: /* @__PURE__ */ Z(/* @__PURE__ */ U({
			__name: "EInvoiceCheckView",
			setup(e) {
				let t = gs(), r = T(null), i = T(null), a = T(!1), o = T(""), s = T(!1), c = (e) => e == null || e === "" ? "—" : e;
				function u(e) {
					if (e === null) return "—";
					let t = i.value?.invoice.document.currency ?? "", n = /^[A-Z]{3}$/.test(t) ? {
						style: "currency",
						currency: t
					} : { minimumFractionDigits: 2 };
					return new Intl.NumberFormat(void 0, n).format(e / 100);
				}
				let d = j(() => new Set((i.value?.errors ?? []).flatMap((e) => e.fields))), f = (e) => e.split(", ").some((e) => d.value.has(e)), p = j(() => i.value ? i.value.valid ? y("rechnungswerk", "Keine Fehler gefunden") : y("rechnungswerk", "{count} Fehler gefunden", { count: String(i.value.errors.length) }) : ""), m = j(() => {
					let e = i.value;
					if (!e) return "";
					let t = e.format === "pdf" ? y("rechnungswerk", "PDF mit eingebetteter E-Rechnung") : y("rechnungswerk", "XML-Datei"), n = [`${e.fileName} · ${t} · ${e.syntax} · ${e.profile.label}`];
					return e.warnings.length > 0 && n.push(y("rechnungswerk", "Hinweise: {count}", { count: String(e.warnings.length) })), n.join(" · ");
				}), h = j(() => {
					let e = i.value?.invoice.document;
					if (!e) return [];
					let t = e.periodStart || e.periodEnd ? `${Wi(e.periodStart)} – ${Wi(e.periodEnd)}` : "—";
					return [
						{
							label: y("rechnungswerk", "Rechnungsnummer"),
							terms: "BT-1",
							value: c(e.number)
						},
						{
							label: y("rechnungswerk", "Rechnungsdatum"),
							terms: "BT-2",
							value: Wi(e.issueDate)
						},
						{
							label: y("rechnungswerk", "Rechnungstyp"),
							terms: "BT-3",
							value: Ri(e.typeCode)
						},
						{
							label: y("rechnungswerk", "Währung"),
							terms: "BT-5",
							value: c(e.currency)
						},
						{
							label: y("rechnungswerk", "Fälligkeitsdatum"),
							terms: "BT-9",
							value: Wi(e.dueDate)
						},
						{
							label: y("rechnungswerk", "Käuferreferenz (Leitweg-ID)"),
							terms: "BT-10",
							value: c(e.buyerReference)
						},
						{
							label: y("rechnungswerk", "Vertragsnummer"),
							terms: "BT-12",
							value: c(e.contractReference)
						},
						{
							label: y("rechnungswerk", "Bestellnummer"),
							terms: "BT-13",
							value: c(e.orderReference)
						},
						{
							label: y("rechnungswerk", "Zahlungsbedingungen"),
							terms: "BT-20",
							value: c(e.paymentTerms)
						},
						{
							label: y("rechnungswerk", "Bemerkungen"),
							terms: "BT-22",
							value: e.notes.length > 0 ? e.notes.join(" / ") : "—"
						},
						{
							label: y("rechnungswerk", "Spezifikation"),
							terms: "BT-24",
							value: c(e.specificationId)
						},
						{
							label: y("rechnungswerk", "Vorausgehende Rechnung"),
							terms: "BT-25",
							value: c(e.precedingInvoice)
						},
						{
							label: y("rechnungswerk", "Lieferdatum"),
							terms: "BT-72",
							value: Wi(e.deliveryDate)
						},
						{
							label: y("rechnungswerk", "Leistungszeitraum"),
							terms: "BT-73, BT-74",
							value: t
						}
					];
				});
				function g(e, t) {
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
							label: y("rechnungswerk", "Name"),
							terms: n("BT-27", "BT-44"),
							value: c(e.name)
						},
						{
							label: y("rechnungswerk", "Handelsname"),
							terms: n("BT-28", "BT-45"),
							value: c(e.tradingName)
						},
						{
							label: y("rechnungswerk", "Anschrift"),
							terms: n("BG-5", "BG-8"),
							value: c(r)
						},
						{
							label: y("rechnungswerk", "USt-IdNr."),
							terms: n("BT-31", "BT-48"),
							value: c(e.vatId)
						},
						...t ? [{
							label: y("rechnungswerk", "Steuernummer"),
							terms: "BT-32",
							value: c(e.taxNumber)
						}] : [],
						{
							label: y("rechnungswerk", "Kennung"),
							terms: n("BT-29", "BT-46"),
							value: c(e.id)
						},
						{
							label: y("rechnungswerk", "Registernummer"),
							terms: n("BT-30", "BT-47"),
							value: c(e.legalId)
						},
						{
							label: y("rechnungswerk", "Elektronische Adresse"),
							terms: n("BT-34", "BT-49"),
							value: c(e.electronicAddress)
						},
						{
							label: y("rechnungswerk", "Kontakt"),
							terms: n("BG-6", "BG-9"),
							value: c(i)
						}
					];
				}
				let _ = j(() => {
					let e = i.value?.invoice;
					return e ? [{
						title: y("rechnungswerk", "Verkäufer"),
						rows: g(e.seller, !0)
					}, {
						title: y("rechnungswerk", "Käufer"),
						rows: g(e.buyer, !1)
					}] : [];
				}), v = j(() => {
					let e = i.value?.invoice.payment;
					return e ? [
						{
							label: y("rechnungswerk", "Zahlungsart"),
							terms: "BT-81",
							value: zi(e.meansCode)
						},
						{
							label: y("rechnungswerk", "Verwendungszweck"),
							terms: "BT-83",
							value: c(e.remittanceInformation)
						},
						{
							label: y("rechnungswerk", "IBAN"),
							terms: "BT-84",
							value: c(e.iban)
						},
						{
							label: y("rechnungswerk", "Kontoinhaber"),
							terms: "BT-85",
							value: c(e.accountName)
						},
						{
							label: y("rechnungswerk", "BIC"),
							terms: "BT-86",
							value: c(e.bic)
						},
						{
							label: y("rechnungswerk", "Mandatsreferenz"),
							terms: "BT-89",
							value: c(e.mandateReference)
						},
						{
							label: y("rechnungswerk", "Gläubiger-ID"),
							terms: "BT-90",
							value: c(e.creditorId)
						},
						{
							label: y("rechnungswerk", "Belastetes Konto"),
							terms: "BT-91",
							value: c(e.debitedAccount)
						}
					] : [];
				}), ee = j(() => {
					let e = i.value?.invoice.totals;
					return e ? [
						{
							label: y("rechnungswerk", "Summe der Positionen"),
							terms: "BT-106",
							value: u(e.lineTotalCents)
						},
						{
							label: y("rechnungswerk", "Nachlässe"),
							terms: "BT-107",
							value: u(e.allowanceTotalCents)
						},
						{
							label: y("rechnungswerk", "Zuschläge"),
							terms: "BT-108",
							value: u(e.chargeTotalCents)
						},
						{
							label: y("rechnungswerk", "Gesamt netto"),
							terms: "BT-109",
							value: u(e.taxBasisTotalCents)
						},
						{
							label: y("rechnungswerk", "Umsatzsteuer"),
							terms: "BT-110",
							value: u(e.taxTotalCents)
						},
						{
							label: y("rechnungswerk", "Gesamt brutto"),
							terms: "BT-112",
							value: u(e.grandTotalCents)
						},
						{
							label: y("rechnungswerk", "Vorauszahlungen"),
							terms: "BT-113",
							value: u(e.prepaidCents)
						},
						{
							label: y("rechnungswerk", "Rundung"),
							terms: "BT-114",
							value: u(e.roundingCents)
						},
						{
							label: y("rechnungswerk", "Fälliger Betrag"),
							terms: "BT-115",
							value: u(e.duePayableCents)
						}
					] : [];
				});
				function b() {
					r.value?.click();
				}
				function x(e) {
					let t = e.target, n = t.files?.[0];
					t.value = "", n && S(() => Fi(n));
				}
				function te(e) {
					s.value = !1;
					let t = e.dataTransfer?.files?.[0];
					t && S(() => Fi(t));
				}
				let ne = 0;
				async function S(e) {
					let t = ++ne;
					a.value = !0, o.value = "", i.value = null;
					try {
						let n = await e();
						t === ne && (i.value = n);
					} catch (e) {
						t === ne && (o.value = e.message ?? y("rechnungswerk", "Die Prüfung ist fehlgeschlagen."));
					} finally {
						t === ne && (a.value = !1);
					}
				}
				function C() {
					let e = Number(t.query.invoice);
					Number.isInteger(e) && e > 0 && S(() => Ii(e));
				}
				return vr(C), w(() => t.query.invoice, C), (e, t) => (Y(), V("div", Gi, [
					n("div", Ki, [n("h2", null, W(H(y)("rechnungswerk", "E-Rechnung prüfen")), 1)]),
					n("section", qi, [
						n("h3", null, W(H(y)("rechnungswerk", "Datei")), 1),
						n("p", Ji, W(H(y)("rechnungswerk", "Prüfe eine erhaltene oder eigene E-Rechnung: ZUGFeRD- bzw. Factur-X-PDF oder XRechnung als XML (CII oder UBL). Die Datei wird nur geprüft und nicht gespeichert.")), 1),
						n("div", {
							class: K(["rw-einv-drop", { "rw-einv-drop--active": s.value }]),
							"data-test": "drop",
							onDragover: t[0] ||= I((e) => s.value = !0, ["prevent"]),
							onDragleave: t[1] ||= I((e) => s.value = !1, ["prevent"]),
							onDrop: I(te, ["prevent"])
						}, [
							L(Pi, { size: 20 }),
							n("span", null, W(H(y)("rechnungswerk", "Datei hierher ziehen oder")), 1),
							L(H(J), {
								disabled: a.value,
								onClick: b
							}, {
								default: M(() => [B(W(H(y)("rechnungswerk", "Datei auswählen")), 1)]),
								_: 1
							}, 8, ["disabled"]),
							n("input", {
								ref_key: "fileInput",
								ref: r,
								class: "rw-einv-file",
								type: "file",
								accept: ".pdf,.xml,application/pdf,application/xml,text/xml",
								"aria-label": H(y)("rechnungswerk", "Datei auswählen"),
								onChange: x
							}, null, 40, Yi)
						], 34)
					]),
					a.value ? (Y(), R(H(xe), {
						key: 0,
						size: 44,
						class: "rw-einv-loading"
					})) : q("", !0),
					o.value ? (Y(), R(H($), {
						key: 1,
						type: "error",
						text: o.value
					}, null, 8, ["text"])) : q("", !0),
					i.value && !a.value ? (Y(), V(F, { key: 2 }, [
						L(H($), {
							type: i.value.valid ? "success" : "error",
							heading: p.value,
							text: m.value
						}, null, 8, [
							"type",
							"heading",
							"text"
						]),
						n("section", Xi, [
							n("h3", null, W(H(y)("rechnungswerk", "Prüfergebnis")), 1),
							i.value.errors.length === 0 && i.value.warnings.length === 0 ? (Y(), V("p", Zi, W(H(y)("rechnungswerk", "Keine Fehler und keine Hinweise.")), 1)) : q("", !0),
							n("ul", Qi, [(Y(!0), V(F, null, l(i.value.errors, (e, t) => (Y(), V("li", {
								key: `e${t}`,
								class: "rw-einv-finding rw-einv-finding--error"
							}, [
								L(x0, { size: 18 }),
								e.rule ? (Y(), V("span", $i, W(e.rule), 1)) : q("", !0),
								n("span", null, W(e.message), 1)
							]))), 128)), (Y(!0), V(F, null, l(i.value.warnings, (e, t) => (Y(), V("li", {
								key: `w${t}`,
								class: "rw-einv-finding rw-einv-finding--warning"
							}, [
								L(ki, { size: 18 }),
								e.rule ? (Y(), V("span", Da, W(e.rule), 1)) : q("", !0),
								n("span", null, W(e.message), 1)
							]))), 128))]),
							n("p", Oa, W(H(y)("rechnungswerk", "Vorprüfung nach EN 16931 und XRechnung (Pflichtangaben, Rechenregeln, Umsatzsteuer, Schema). Verbindlich ist die Prüfung mit dem KoSIT-Validator.")), 1)
						]),
						n("section", ka, [n("h3", null, W(H(y)("rechnungswerk", "Dokument")), 1), n("dl", Aa, [(Y(!0), V(F, null, l(h.value, (e) => (Y(), V(F, { key: e.label }, [n("dt", { class: K({ "rw-einv-flag": f(e.terms) }) }, [B(W(e.label), 1), e.terms ? (Y(), V("span", ja, W(e.terms), 1)) : q("", !0)], 2), n("dd", null, W(e.value), 1)], 64))), 128))])]),
						n("div", Ma, [(Y(!0), V(F, null, l(_.value, (e) => (Y(), V("section", {
							key: e.title,
							class: "rw-section"
						}, [n("h3", null, W(e.title), 1), n("dl", Na, [(Y(!0), V(F, null, l(e.rows, (e) => (Y(), V(F, { key: e.label }, [n("dt", { class: K({ "rw-einv-flag": f(e.terms) }) }, [B(W(e.label), 1), e.terms ? (Y(), V("span", Pa, W(e.terms), 1)) : q("", !0)], 2), n("dd", null, W(e.value), 1)], 64))), 128))])]))), 128))]),
						n("section", Fa, [n("h3", null, W(H(y)("rechnungswerk", "Zahlung")), 1), n("dl", Ia, [(Y(!0), V(F, null, l(v.value, (e) => (Y(), V(F, { key: e.label }, [n("dt", { class: K({ "rw-einv-flag": f(e.terms) }) }, [B(W(e.label), 1), e.terms ? (Y(), V("span", La, W(e.terms), 1)) : q("", !0)], 2), n("dd", null, W(e.value), 1)], 64))), 128))])]),
						n("section", Ra, [n("h3", null, W(H(y)("rechnungswerk", "Positionen")), 1), i.value.invoice.lines.length === 0 ? (Y(), V("p", za, W(H(y)("rechnungswerk", "Die E-Rechnung enthält keine Positionen.")), 1)) : (Y(), V("div", Ba, [n("table", Va, [n("thead", null, [n("tr", null, [
							n("th", null, W(H(y)("rechnungswerk", "Pos.")), 1),
							n("th", null, W(H(y)("rechnungswerk", "Bezeichnung")), 1),
							n("th", Ha, W(H(y)("rechnungswerk", "Menge")), 1),
							n("th", null, W(H(y)("rechnungswerk", "Einheit")), 1),
							n("th", Ua, W(H(y)("rechnungswerk", "Einzelpreis")), 1),
							n("th", null, W(H(y)("rechnungswerk", "USt")), 1),
							n("th", Wa, W(H(y)("rechnungswerk", "Netto")), 1)
						])]), n("tbody", null, [(Y(!0), V(F, null, l(i.value.invoice.lines, (e, t) => (Y(), V("tr", { key: t }, [
							n("td", null, W(e.id ?? "—"), 1),
							n("td", null, [B(W(e.name ?? "—") + " ", 1), e.note ? (Y(), V("div", Ga, W(e.note), 1)) : q("", !0)]),
							n("td", Ka, W(H(Ui)(e.quantity)), 1),
							n("td", null, W(H(Vi)(e.unitCode)), 1),
							n("td", qa, W(H(Ui)(e.netPrice)), 1),
							n("td", null, W(e.vatCategory ?? "—") + " " + W(e.vatRateBp === null ? "" : H(Hi)(e.vatRateBp)), 1),
							n("td", Ja, W(u(e.netAmountCents)), 1)
						]))), 128))])])]))]),
						i.value.invoice.allowancesCharges.length > 0 ? (Y(), V("section", Ya, [n("h3", null, W(H(y)("rechnungswerk", "Nachlässe und Zuschläge")), 1), n("div", Xa, [n("table", Za, [n("thead", null, [n("tr", null, [
							n("th", null, W(H(y)("rechnungswerk", "Art")), 1),
							n("th", null, W(H(y)("rechnungswerk", "Grund")), 1),
							n("th", null, W(H(y)("rechnungswerk", "USt")), 1),
							n("th", Qa, W(H(y)("rechnungswerk", "Betrag")), 1)
						])]), n("tbody", null, [(Y(!0), V(F, null, l(i.value.invoice.allowancesCharges, (e, t) => (Y(), V("tr", { key: t }, [
							n("td", null, W(e.charge ? H(y)("rechnungswerk", "Zuschlag") : H(y)("rechnungswerk", "Nachlass")), 1),
							n("td", null, W(e.reason ?? "—"), 1),
							n("td", null, W(e.vatCategory ?? "—") + " " + W(e.vatRateBp === null ? "" : H(Hi)(e.vatRateBp)), 1),
							n("td", $a, W(u(e.amountCents)), 1)
						]))), 128))])])])])) : q("", !0),
						n("section", Do, [n("h3", null, W(H(y)("rechnungswerk", "Umsatzsteuer")), 1), i.value.invoice.vatBreakdown.length === 0 ? (Y(), V("p", Oo, W(H(y)("rechnungswerk", "Die E-Rechnung enthält keine Umsatzsteueraufschlüsselung.")), 1)) : (Y(), V("div", ko, [n("table", Ao, [n("thead", null, [n("tr", null, [
							n("th", null, W(H(y)("rechnungswerk", "Kategorie")), 1),
							n("th", null, W(H(y)("rechnungswerk", "Satz")), 1),
							n("th", jo, W(H(y)("rechnungswerk", "Bemessungsgrundlage")), 1),
							n("th", Mo, W(H(y)("rechnungswerk", "Steuer")), 1),
							n("th", null, W(H(y)("rechnungswerk", "Befreiungsgrund")), 1)
						])]), n("tbody", null, [(Y(!0), V(F, null, l(i.value.invoice.vatBreakdown, (e, t) => (Y(), V("tr", { key: t }, [
							n("td", null, W(H(Bi)(e.category)), 1),
							n("td", null, W(H(Hi)(e.rateBp)), 1),
							n("td", No, W(u(e.basisCents)), 1),
							n("td", Po, W(u(e.taxCents)), 1),
							n("td", null, W([e.exemptionCode, e.exemptionReason].filter(Boolean).join(" · ") || "—"), 1)
						]))), 128))])])]))]),
						n("section", Fo, [n("h3", null, W(H(y)("rechnungswerk", "Summen")), 1), n("dl", Io, [(Y(!0), V(F, null, l(ee.value, (e) => (Y(), V(F, { key: e.label }, [n("dt", { class: K({ "rw-einv-flag": f(e.terms) }) }, [B(W(e.label), 1), e.terms ? (Y(), V("span", Lo, W(e.terms), 1)) : q("", !0)], 2), n("dd", Ro, W(e.value), 1)], 64))), 128))])])
					], 64)) : q("", !0)
				]));
			}
		}), [["__scopeId", "data-v-99c81c08"]])
	},
	{
		path: "/products",
		name: "products",
		component: SP
	},
	{
		path: "/text-snippets",
		name: "text-snippets",
		component: wF
	},
	{
		path: "/me",
		name: "my-contact",
		component: yz
	},
	{
		path: "/audit",
		name: "audit",
		component: Ne
	},
	{
		path: "/settings",
		name: "settings",
		component: C$
	}
], Bo = function(e) {
	let t = e.matcher || Es(e.routes, e), n = e.parseQuery || os, r = e.stringifyQuery || ss, i = e.history, a = ls(), o = ls(), s = ls(), c = ot(Ea), l = ot(0), u = Ea;
	no && e.scrollBehavior && "scrollRestoration" in history && (history.scrollRestoration = "manual");
	let d = _n.bind(null, (e) => "" + e), f = _n.bind(null, (e) => e == null ? e : function(e) {
		return function(e) {
			return fa(e).replace(wi, "%23").replace(ta, "%3F");
		}(e).replace(Ei, "%2F");
	}(e)), m = _n.bind(null, ha);
	function h(e, a) {
		if (l.value, typeof e == "string") {
			a ||= e.startsWith("/") ? Ea : c.value;
			let r = va(n, e, a.path), o = t.resolve({ path: r.path }, a), s = i.createHref(r.fullPath);
			return z(r, o, {
				params: m(o.params),
				redirectedFrom: void 0,
				href: s
			});
		}
		a = z({}, a || (e.path != null && e.path.startsWith("/") && !("name" in e && e.name) ? Ea : c.value));
		let o;
		e.path == null ? (o = z({}, e, { params: f(e.params) }), a.params = f(a.params)) : o = z({}, e, { path: va(n, e.path, a.path).path });
		let s = t.resolve(o, a), u = e.hash || "";
		s.params = d(m(s.params));
		let p = function(e, t) {
			let n = t.query ? e(t.query) : "";
			return t.path + (n && "?") + n + (t.hash || "");
		}(r, z({}, e, {
			hash: function(e) {
				return fa(e).replace(ca, "{").replace(ua, "}").replace(oa, "^");
			}(u),
			path: s.path
		})), h = i.createHref(p);
		return z({
			fullPath: p,
			hash: u,
			query: r === ss ? cs(e.query) : e.query || {}
		}, s, {
			redirectedFrom: void 0,
			href: h
		});
	}
	function _(e) {
		return typeof e == "string" ? va(n, e, c.value.path) : z({}, e);
	}
	function v(e, t) {
		if (u !== e) return rn(8, {
			from: t,
			to: e
		});
	}
	function y(e) {
		return b(e);
	}
	function ee(e, t) {
		let n = e.matched[e.matched.length - 1];
		if (n && n.redirect) {
			let { redirect: r } = n, i = typeof r == "function" ? r(e, t) : r;
			return typeof i == "string" && (i = i.includes("?") || i.includes("#") ? i = _(i) : { path: i }, i.params = {}), z({
				query: e.query,
				hash: e.hash,
				params: i.path == null ? e.params : {}
			}, i);
		}
	}
	function b(e, t) {
		let n = u = h(e), i = c.value, a = e.state, o = e.force, s = e.replace === !0, l = ee(n, i);
		if (l) return b(z(_(l), {
			state: typeof l == "object" ? z({}, a, l.state) : a,
			force: o,
			replace: s
		}), t || n);
		let d = n, f;
		return d.redirectedFrom = t, !o && ba(r, i, n) && (f = rn(16, {
			to: d,
			from: i
		}), oe(i, i)), (f ? Promise.resolve(f) : ne(d, i)).catch((e) => yt(e) ? yt(e, 2) ? e : D(e) : ae(e, d, i)).then((e) => {
			if (e) {
				if (yt(e, 2)) return b(z({ replace: s }, _(e.to), {
					state: typeof e.to == "object" ? z({}, a, e.to.state) : a,
					force: o
				}), t || d);
			} else e = C(d, i, !0, s, a);
			return S(d, i, e), e;
		});
	}
	function x(e, t) {
		let n = v(e, t);
		return n ? Promise.reject(n) : Promise.resolve();
	}
	function te(e) {
		let t = O.values().next().value;
		return t && typeof t.runWithContext == "function" ? t.runWithContext(e) : e();
	}
	function ne(e, t) {
		let n, [r, i, s] = ms(e, t);
		n = ps(r.reverse(), "beforeRouteLeave", e, t);
		for (let i of r) i.leaveGuards.forEach((r) => {
			n.push(ds(r, e, t));
		});
		let c = x.bind(null, e, t);
		return n.push(c), ue(n).then(() => {
			n = [];
			for (let r of a.list()) n.push(ds(r, e, t));
			return n.push(c), ue(n);
		}).then(() => {
			n = ps(i, "beforeRouteUpdate", e, t);
			for (let r of i) r.updateGuards.forEach((r) => {
				n.push(ds(r, e, t));
			});
			return n.push(c), ue(n);
		}).then(() => {
			n = [];
			for (let r of s) if (r.beforeEnter) {
				if (fr(r.beforeEnter)) for (let i of r.beforeEnter) n.push(ds(i, e, t));
				else n.push(ds(r.beforeEnter, e, t));
			}
			return n.push(c), ue(n);
		}).then(() => (e.matched.forEach((e) => e.enterCallbacks = {}), n = ps(s, "beforeRouteEnter", e, t, te), n.push(c), ue(n))).then(() => {
			n = [];
			for (let r of o.list()) n.push(ds(r, e, t));
			return n.push(c), ue(n);
		}).catch((e) => yt(e, 8) ? e : Promise.reject(e));
	}
	function S(e, t, n) {
		s.list().forEach((r) => te(() => r(e, t, n)));
	}
	function C(e, t, n, r, a) {
		let o = v(e, t);
		if (o) return o;
		let s = t === Ea, l = no && (s || !n) && function(e) {
			let t = So(e, 0), n = bo[t];
			return delete bo[t], xo(), n;
		}(e.fullPath);
		n && (r || s ? i.replace(e.fullPath, a) : i.push(e.fullPath, a)), c.value = e, oe(e, t, l), D();
	}
	let w;
	function re() {
		w ||= i.listen((e, t, n) => {
			if (!le.listening) return;
			let r = h(e), a = ee(r, le.currentRoute.value);
			if (a) {
				b(z(a, {
					replace: !0,
					force: !0
				}), r).catch(hr);
				return;
			}
			u = r;
			let o = c.value;
			no && n.delta && Co(o.fullPath, n.delta), ne(r, o).catch((e) => yt(e, 12) ? e : yt(e, 2) ? (b(z(_(e.to), { force: !0 }), r).then((e) => {
				yt(e, 20) && !n.delta && n.type === "pop" && i.go(-1, !1);
			}).catch(hr), Promise.reject()) : (n.delta && i.go(-n.delta, !1), ae(e, r, o))).then((e) => {
				(e ||= C(r, o, !1)) && (n.delta && !yt(e, 8) ? i.go(-n.delta, !1) : n.type === "pop" && yt(e, 20) && i.go(-1, !1)), S(r, o, e);
			}).catch(hr);
		});
	}
	let T = ls(), E = ls(), ie;
	function ae(e, t, n) {
		D(e);
		let r = E.list();
		return r.length ? r.forEach((r) => r(e, t, n)) : console.error(e), Promise.reject(e);
	}
	function D(e) {
		return ie || (ie = !e, re(), T.list().forEach(([t, n]) => e ? n(e) : t()), T.reset()), e;
	}
	function oe(t, n, r) {
		let { scrollBehavior: i } = e;
		return !no || !i ? Promise.resolve() : gn().then(() => i(t, n, r || null)).then((e) => t === c.value && e && vo(e)).catch((e) => t === c.value && ae(e, t, n));
	}
	let se = (e) => i.go(e), ce, O = /* @__PURE__ */ new Set(), le = {
		currentRoute: c,
		listening: !0,
		addRoute: function(e, n) {
			let r, i;
			to(e) ? (r = t.getRecordMatcher(e), i = n) : i = e;
			let a = t.addRoute(i, r);
			return l.value++, () => {
				a(), l.value++;
			};
		},
		removeRoute: function(e) {
			let n = t.getRecordMatcher(e);
			n && (t.removeRoute(n), l.value++);
		},
		clearRoutes: function() {
			t.clearRoutes(), l.value++;
		},
		hasRoute: function(e) {
			return !!t.getRecordMatcher(e);
		},
		getRoutes: function() {
			return t.getRoutes().map((e) => e.record);
		},
		resolve: h,
		options: e,
		push: y,
		replace: function(e) {
			return y(z(_(e), { replace: !0 }));
		},
		go: se,
		back: () => se(-1),
		forward: () => se(1),
		beforeEach: a.add,
		beforeResolve: o.add,
		afterEach: s.add,
		onError: E.add,
		isReady: function() {
			return ie && c.value !== Ea ? Promise.resolve() : new Promise((e, t) => {
				T.add([e, t]);
			});
		},
		install(e) {
			e.vapor || (e.component("RouterLink", io), e.component("RouterView", mo)), e.config.globalProperties.$router = le, Object.defineProperty(e.config.globalProperties, "$route", {
				enumerable: !0,
				get: () => H(c)
			}), no && !ce && c.value === Ea && (ce = !0, y(i.location).catch((e) => {})), e.provide(g, le), e.provide(Ce, eo(c)), e.provide(p, c);
			let t = e.unmount;
			O.add(e), e.unmount = function() {
				O.delete(e), O.size < 1 && (u = Ea, w && w(), w = null, c.value = Ea, ce = !1, ie = !1), t();
			};
		}
	};
	function ue(e) {
		return e.reduce((e, t) => e.then(() => te(t)), Promise.resolve());
	}
	return le;
}({
	history: function(e) {
		return (e = location.host ? e || location.pathname + location.search : "").includes("#") || (e += "#"), ns(e);
	}(),
	routes: zo
});
// src/main.js
document.addEventListener("DOMContentLoaded", () => {
	let e = S(x_);
	e.use(li()), e.use(Bo), e.use(s, { themes: { tooltip: { delay: {
		show: 100,
		hide: 0
	} } } }), e.mount(".app-rechnungswerk");
});
