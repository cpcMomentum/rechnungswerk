import { $ as e, $n as t, $t as n, An as r, At as i, B as a, Bn as o, Bt as s, C as c, Cn as l, Ct as u, D as d, Dn as f, Dt as p, E as m, En as h, Et as g, F as _, Fn as v, Ft as y, G as b, Gn as x, Gt as S, H as ee, Hn as te, Ht as ne, I as re, In as C, J as w, Jn as T, Jt as E, K as ie, Kn as ae, Kt as D, L as oe, Ln as se, Lt as ce, Mn as le, Mt as ue, N as O, Nn as de, Nt as fe, O as pe, On as me, Ot as he, P as ge, Pn as _e, Q as k, Qt as A, R as ve, Rn as j, Rt as ye, S as be, Sn as xe, St as Se, T as Ce, Tn as we, Tt as Te, U as Ee, Un as M, Ut as et, V as tt, Vn as nt, Vt as rt, W as it, Wn as N, Wt as at, X as ot, Xn as st, Xt as P, Y as ct, Yn as lt, Yt as F, Z as ut, Zn as dt, Zt as I, _ as ft, _n as pt, _t as mt, a as ht, an as L, ar as gt, at as _t, bn as vt, bt as yt, cn as bt, ct as R, dn as xt, dt as St, en as z, et as Ct, f as wt, fn as Tt, ft as Et, g as en, gn as tn, gt as nn, h as rn, hn as an, ht as on, i as sn, in as B, ir as cn, it as ln, jt as un, k as dn, kt as fn, ln as pn, lt as mn, m as hn, mn as gn, mt as _n, n as vn, nn as V, nr as H, nt as yn, o as bn, on as U, or as W, ot as xn, p as Sn, pn as G, pt as Cn, q as wn, qn as Tn, qt as En, r as er, rn as tr, rr as K, rt as nr, s as rr, sn as ir, st as ar, t as or, tn as q, tr as sr, tt as cr, un as lr, ut as J, v as ur, vn as dr, vt as fr, w as pr, wn as mr, wt as hr, xn as Y, xt as gr, y as _r, yn as vr, yt as yr, z as br, zn as X, zt as xr } from "./NcSelect-CuSDYClI.chunk.mjs";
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
	let e = o(!0), t = e.run(() => T({})), n = [], r = [], i = x({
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
	return !n && nt() && ae(i), i;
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
		if (Er(i) && Er(r) && Object.hasOwn(e, n) && !M(r) && !te(r)) {
			e[n] = gi(i, r);
			let t = dt(e)[n];
			M(t) && N(t) && sr(t);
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
	return !!(M(e) && e.effect);
}
function xi(e, n, r, i) {
	let { state: a, actions: o, getters: s } = n, c = r.state.value[e];
	return Si(e, function() {
		return c || 
		/* istanbul ignore if */
		(r.state.value[e] = a ? a() : {}), yi(t(r.state.value[e]), o, Object.keys(s || {}).reduce((t, n) => (t[n] = x(A(() => {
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
				store: x,
				after: function(e) {
					a.add(e);
				},
				onError: function(e) {
					o.add(e);
				}
			});
			try {
				s = t.apply(this && this.$id === e ? this : x, n);
			} catch (e) {
				throw fi(o, e), e;
			}
			return s instanceof Promise ? s.then((e) => (fi(a, e), e)).catch((e) => (fi(o, e), Promise.reject(e))) : (fi(a, s), s);
		};
		return i[mi] = !0, i[hi] = n, i;
	}, b = {
		_p: r,
		$id: e,
		$onAction: di.bind(null, p),
		$patch: _,
		$reset: v,
		$subscribe(t, n = {}) {
			if (f.has(t)) return ui;
			let i = di(f, t, n.detached, () => a()), a = s.run(() => C(() => r.state.value[e], (r) => {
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
	}, x = Tn(b);
	r._s.set(e, x);
	let S = (r._a && r._a.runWithContext || pi)(() => r._e.run(() => (s = o()).run(() => t({ action: y }))));
	for (let t in S) {
		let n = S[t];
		M(n) && !bi(n) || te(n) ? a || (h && vi(n) && (M(n) ? n.value = h[t] : (n instanceof Set || n instanceof Map ? n.clear() : Array.isArray(n) && (n.length = 0), gi(n, h[t]))), r.state.value[e][t] = n) : typeof n == "function" && (S[t] = y(n, t), c.actions[t] = n);
	}
	return yi(x, S), yi(dt(x), S), Object.defineProperty(x, "$state", {
		get: () => r.state.value[e],
		set: (e) => {
			_((t) => {
				yi(t, e);
			});
		}
	}), r._p.forEach((e) => {
		let t = s.run(() => e({
			store: x,
			app: r._a,
			pinia: r,
			options: c
		}));
		yi(x, t);
	}), h && a && n.hydrate && n.hydrate(x.$state, h), d = u = !0, x;
}
function Ci(e, t, n) {
	let r, i = typeof t == "function";
	r = i ? n : t;
	function a(n, a) {
		let o = lr();
		return (n ||= o ? xt(Tr, null) : null) && wr(n), (n = Cr)._s.has(e) || (i ? Si(e, t, r, n) : xi(e, r, n)), n._s.get(e);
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
	return lt(t);
}
function to(e) {
	return typeof e == "string" || typeof e == "symbol";
}
// node_modules/vue-router/dist/RouterView-9b4182bc.js
var no = typeof document < "u";
function ro(e) {
	let t = xt(g), n = xt(Te), r = A(() => {
		let n = H(e.to);
		return t.resolve(n);
	}), i = A(() => {
		let { matched: e } = r.value, { length: t } = e, i = e[t - 1], a = n.matched;
		if (!i || !a.length) return -1;
		let o = a.findIndex(xa.bind(null, i));
		if (o > -1) return o;
		let s = co(e[t - 2]);
		return t > 1 && co(i) === s && a[a.length - 1].path !== s ? a.findIndex(xa.bind(null, e[t - 2])) : o;
	}), a = A(() => i.value > -1 && so(n.params, r.value.params)), o = A(() => i.value > -1 && i.value === n.matched.length - 1 && Sa(n.params, r.value.params));
	return {
		route: r,
		href: A(() => r.value.href),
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
		let n = Tn(ro(e)), { options: r } = xt(g), i = A(() => ({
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
	let n = xt(p), r = A(() => e.route || n.value), i = xt(fn, 0), a = A(() => {
		let e = H(i), { matched: t } = r.value, n;
		for (; (n = t[e]) && !n.components;) e++;
		return e;
	}), o = A(() => r.value.matched[a.value]);
	xe(fn, A(() => a.value + 1)), xe(Se, o), xe(p, r), xe(Te, eo(r));
	let s = /* @__PURE__ */ new Set();
	xe(he, s);
	let c = st(), l = Ea;
	return C(() => [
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
			}, p = u.props[l], m = p ? p === !0 ? s.params : typeof p == "function" ? p(s) : p : null, h = pn(d, on({}, m, t, {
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
		return on({}, JSON.parse(sessionStorage[yo]));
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
		} else t.value = on({}, l, {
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
			let o = on({}, i.value, t.state, { forward: e });
			a(o.current, o, !0), wo(o.position), Co(o.current), a(e, on({}, es(r.value, e, null), { position: o.position + 1 }, n), !1), r.value = e;
		},
		replace: function(e, n) {
			let o = on({}, t.state, es(i.value.back, e, i.value.forward, !0), n, { position: i.value.position });
			a(e, o, !0), wo(o.position, !0), r.value = e;
		}
	};
}
function ns(e) {
	e = ho(e);
	let t = ts(e), n = Eo(e, t.state, t.location, t.replace), r = on({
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
	if (xt(me, null)) return;
	let r = e.value;
	if (!r) return;
	let i = r, a = () => {
		i[t].delete(n);
	};
	vt(a), dr(a), an(() => {
		let r = e.value;
		r && (i = r), i[t].add(n);
	}), i[t].add(n);
}
function ds(e, t, n, r, i, a = (e) => e()) {
	let o = r && (r.enterCallbacks[i] = r.enterCallbacks[i] || []);
	return () => new Promise((s, c) => {
		let l = (e) => {
			e === !1 ? c(nn(4, {
				from: n,
				to: t
			})) : e instanceof Error ? c(e) : typeof e == "string" || e && typeof e == "object" ? c(nn(2, {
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
	return xt(g);
}
function gs(e) {
	return xt(Te);
}
var _s = "[^/]+?", vs = {
	sensitive: !1,
	strict: !1,
	start: !0,
	end: !0
}, ys = /[.+*?^${}()[\]/\\|]/g;
function bs(e, t) {
	let n = on({}, vs, t), r = [], i = n.start ? "^" : "", a = [], o = e.some((e) => e.some((e) => e.type === 1 && /\\[1-9k]/.test(e.regexp || "")));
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
	let r = bs(as(e.path), n), i = on(r, {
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
			for (let e of t) d.push(tc(on({}, c, {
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
				if (!(i = r.get(e.name))) throw nn(1, { location: e });
				s = i.record.name;
				let n = ec(t.params, i.keys.filter((e) => !e.optional).concat(i.parent ? i.parent.keys.filter((e) => e.optional) : []).map((e) => e.name));
				a = on({}, n, e.params && ec(e.params, i.keys.map((e) => e.name))), ic(i, a, n), o = i.stringify(a);
			} else if (e.path != null) o = e.path, (i = n.find((e) => e.re.test(o))) && (a = i.parse(o), s = i.record.name, i.keys.forEach((e) => {
				e.optional && !a[e.name] && delete a[e.name];
			}));
			else {
				if (!(i = t.name ? r.get(t.name) : n.find((e) => e.re.test(t.path)))) throw nn(1, {
					location: e,
					currentLocation: t
				});
				s = i.record.name, a = on({}, t.params, e.params), ic(i, a, t.params), o = i.stringify(a);
			}
			let c = [], l = i;
			for (; l;) c.unshift(l.record), l = l.parent;
			return {
				name: s,
				path: o,
				params: a,
				matched: c,
				meta: c.reduce((e, t) => on(e, t.meta), {})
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
ut(xn);
var uc = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM140 44C132.268 44 126 50.268 126 58V292C126 299.732 132.268 306 140 306H372C379.732 306 386 299.732 386 292V58C386 50.268 379.732 44 372 44H140Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", dc = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM112 44C119.732 44 126 50.268 126 58V292C126 299.732 119.732 306 112 306H20C12.268 306 6 299.732 6 292V58C6 50.268 12.268 44 20 44H112Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", fc = { class: "vue-skip-actions__container" }, pc = { class: "vue-skip-actions__headline" }, mc = { class: "vue-skip-actions__buttons" }, hc = /* @__PURE__ */ St(/* @__PURE__ */ U({
	__name: "NcContent",
	props: { appName: {} },
	setup(e) {
		let t = e;
		xe(cc, function(e) {
			a.value = e, o.value ||= "navigation";
		}), xe(lc, "#content-vue"), xe("appName", A(() => t.appName));
		let r = R(), a = T(!1), o = T(), s = A(() => o.value === "navigation" ? dc : uc);
		tn(() => {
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
		}, [(Y(), z(I, { to: "#skip-actions" }, [n("div", fc, [
			n("div", pc, W(H(k)("Keyboard navigation help")), 1),
			n("div", mc, [X(L(J, {
				href: "#app-navigation-vue",
				variant: "tertiary",
				onClick: F(c, ["prevent"]),
				onFocusin: i[0] ||= (e) => o.value = "navigation",
				onMouseover: i[1] ||= (e) => o.value = "navigation"
			}, {
				default: j(() => [B(W(H(k)("Skip to app navigation")), 1)]),
				_: 1
			}, 512), [[En, a.value]]), L(J, {
				href: "#app-content-vue",
				variant: "tertiary",
				onFocusin: i[2] ||= (e) => o.value = "content",
				onMouseover: i[3] ||= (e) => o.value = "content"
			}, {
				default: j(() => [B(W(H(k)("Skip to main content")), 1)]),
				_: 1
			})]),
			X(L(mn, {
				class: "vue-skip-actions__image",
				svg: s.value,
				size: "auto"
			}, null, 8, ["svg"]), [[En, !H(r)]])
		])])), mr(t.$slots, "default", {}, void 0, !0)], 2));
	}
}), [["__scopeId", "data-v-8ad15cd8"]]), gc = { name: "NcAppNavigationList" }, _c = { class: "app-navigation-list" }, vc = /* @__PURE__ */ St(gc, [["render", function(e, t, n, r, i, a) {
	return Y(), V("ul", _c, [mr(e.$slots, "default", {}, void 0, !0)]);
}], ["__scopeId", "data-v-d72957ed"]]);
// node_modules/@nextcloud/vue/dist/chunks/NcAppNavigation.mjs
ut(cr);
var yc = { class: "app-navigation-toggle-wrapper" }, bc = /* @__PURE__ */ St(/* @__PURE__ */ U({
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
		let t = le(e, "open"), n = A(() => t.value ? k("Close navigation") : k("Open navigation"));
		return (e, r) => (Y(), V("div", yc, [L(H(J), {
			class: "app-navigation-toggle",
			"aria-controls": "app-navigation-vue",
			"aria-expanded": t.value ? "true" : "false",
			"aria-label": n.value,
			title: n.value,
			variant: "tertiary",
			onClick: r[0] ||= (e) => t.value = !t.value
		}, {
			icon: j(() => [L(mn, {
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
], Sc = { class: "app-navigation__search" }, Cc = /* @__PURE__ */ St(/* @__PURE__ */ U({
	__name: "NcAppNavigation",
	props: {
		ariaLabel: {},
		ariaLabelledby: {}
	},
	setup(e) {
		let t = e, r, a = xt(cc, () => v("NcAppNavigation is not mounted inside NcContent, this is probably an error."), !1), o = _e("appNavigationContainer"), s = R(), c = T(!s.value), l = A(() => s.value && c.value);
		se(() => {
			!t.ariaLabel && !t.ariaLabelledby && v("NcAppNavigation requires either `ariaLabel` or `ariaLabelledby` to be set for accessibility.");
		}), C(s, (e) => {
			c.value = !e, i("navigation-toggled", { open: c.value });
		}), C(l, () => {
			f();
		}), vr(() => {
			a(!0), un("toggle-navigation", d), i("navigation-toggled", { open: c.value }), r = ot(o.value, {
				allowOutsideClick: !0,
				clickOutsideDeactivates: () => (s.value && (r.deactivate({ returnFocus: !1 }), u(!1)), !1),
				fallbackFocus: o.value,
				trapStack: ve(),
				escapeDeactivates: !1
			}), f();
		}), vt(() => {
			a(!1), ue("toggle-navigation", d), r.deactivate();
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
			t.$slots.list ? (Y(), z(vc, {
				key: 0,
				class: "app-navigation__list"
			}, {
				default: j(() => [mr(t.$slots, "list", {}, void 0, !0)]),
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
], el = { key: 0 }, tl = /* @__PURE__ */ St(wc, [["render", function(e, t, r, i, a, o) {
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
], al = { key: 0 }, ol = /* @__PURE__ */ St(nl, [["render", function(e, t, r, i, a, o) {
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
ut(Ct);
var sl = {
	name: "NcInputConfirmCancel",
	components: {
		IconArrowRight: ol,
		IconClose: re,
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
			labelConfirm: k("Confirm changes"),
			labelCancel: k("Cancel changes")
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
}, cl = ["placeholder"], ll = /* @__PURE__ */ St(sl, [["render", function(e, t, r, i, a, o) {
	let s = we("IconArrowRight"), c = we("NcButton"), l = we("IconClose");
	return Y(), V("div", { class: K(["app-navigation-input-confirm", { "app-navigation-input-confirm--legacy": i.isLegacy34 }]) }, [n("form", {
		onSubmit: t[1] ||= F((...e) => o.confirm && o.confirm(...e), ["prevent"]),
		onKeydown: t[2] ||= E(F((...e) => o.cancel && o.cancel(...e), [
			"exact",
			"stop",
			"prevent"
		]), ["esc"]),
		onClick: t[3] ||= F(() => {}, ["stop", "prevent"])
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
			onClick: F(o.confirm, ["stop", "prevent"])
		}, {
			icon: j(() => [L(s, { size: 20 })]),
			_: 1
		}, 8, ["aria-label", "onClick"]),
		L(c, {
			"aria-label": a.labelCancel,
			type: "reset",
			variant: r.primary ? "primary" : "tertiary",
			onClick: F(o.cancel, ["stop", "prevent"])
		}, {
			icon: j(() => [L(l, { size: 20 })]),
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
		return (e, t) => (Y(), z(f(r)));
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
], ml = { key: 0 }, hl = /* @__PURE__ */ St(dl, [["render", function(e, t, r, i, a, o) {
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
], yl = { key: 0 }, bl = /* @__PURE__ */ St(gl, [["render", function(e, t, r, i, a, o) {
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
ut(yn);
var xl = /* @__PURE__ */ St({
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
		return this.open ? k("Collapse menu") : k("Open menu");
	} },
	methods: { onClick(e) {
		this.$emit("click", e);
	} }
}, [["render", function(e, t, n, r, i, a) {
	let o = we("ChevronUp"), s = we("ChevronDown"), c = we("NcButton");
	return Y(), z(c, {
		class: K(["icon-collapse", {
			"icon-collapse--active": n.active,
			"icon-collapse--open": n.open
		}]),
		"aria-label": a.labelButton,
		variant: n.active && r.isLegacy34 ? "tertiary-on-primary" : "tertiary",
		onClick: a.onClick
	}, {
		icon: j(() => [n.open ? (Y(), z(o, {
			key: 0,
			size: 20
		})) : (Y(), z(s, {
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
ut(nr, ar);
var Sl = {
	name: "NcAppNavigationItem",
	components: {
		NcActions: m,
		NcActionButton: ge,
		NcAppNavigationIconCollapsible: xl,
		NcInputConfirmCancel: ll,
		NcLoadingIcon: Ce,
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
			isMobile: R(),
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
			return this.editLabel ? this.editLabel : k("Edit item");
		},
		undoButtonAriaLabel() {
			return k("Undo changes");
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
}, ru = /* @__PURE__ */ St(Sl, [["render", function(e, t, r, i, a, o) {
	let s = we("NcLoadingIcon"), c = we("NcInputConfirmCancel"), l = we("Pencil"), u = we("NcActionButton"), d = we("Undo"), p = we("NcActions"), m = we("NcAppNavigationIconCollapsible");
	return Y(), V("li", {
		id: r.id,
		class: K([{
			"app-navigation-entry--opened": a.opened,
			"app-navigation-entry--pinned": r.pinned,
			"app-navigation-entry--collapsible": r.allowCollapse && !!e.$slots.default
		}, "app-navigation-entry-wrapper"])
	}, [(Y(), z(f(o.isRouterLink ? "router-link" : "NcVNodes"), cn(bt({ ...o.isRouterLink && {
		custom: !0,
		to: r.to
	} })), {
		default: j(({ href: f, navigate: h, isActive: g }) => [n("div", { class: K(["app-navigation-entry", {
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
				onKeydown: t[3] ||= E(F((...e) => o.handleTab && o.handleTab(...e), ["exact"]), ["tab"])
			}, [
				n("div", { class: K(["app-navigation-entry-icon", { [r.icon]: r.icon }]) }, [r.loading ? (Y(), z(s, { key: 0 })) : mr(e.$slots, "icon", { active: r.active || r.to && g }, void 0, !0, 1)], 2),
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
			}, [e.$slots.counter ? (Y(), V("div", tu, [mr(e.$slots, "counter", {}, void 0, !0)])) : q("", !0), e.$slots.actions || r.editable && !a.editingActive || r.undo ? (Y(), z(p, {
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
				icon: j(() => [mr(e.$slots, "menu-icon", {}, void 0, !0)]),
				default: j(() => [
					r.editable && !a.editingActive ? (Y(), z(u, {
						key: 0,
						"aria-label": o.editButtonAriaLabel,
						onClick: o.handleEdit
					}, {
						icon: j(() => [L(l, { size: 20 })]),
						default: j(() => [B(" " + W(r.editLabel), 1)]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : q("", !0),
					r.undo ? (Y(), z(u, {
						key: 1,
						"aria-label": o.undoButtonAriaLabel,
						onClick: o.handleUndo
					}, {
						icon: j(() => [L(d, { size: 20 })]),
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
			r.allowCollapse && e.$slots.default ? (Y(), z(m, {
				key: 3,
				active: r.to && g || r.active,
				open: a.opened,
				onClick: F(o.toggleCollapse, ["prevent", "stop"])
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
		let n = t, i = e, a = r(), o = de(), s = T([]), c = A(() => s.value.reduce((e, t) => (e[~~t.id] = t) && e, {})), l = A(() => s.value.length), u = T(null), d = T(!1), p = T({
			mouseDown: !1,
			dragging: !1,
			activeSplitter: null,
			cursorOffset: 0
		}), m = T({
			splitter: null,
			timeoutId: null
		}), h = A(() => ({
			[`splitpanes splitpanes--${i.horizontal ? "horizontal" : "vertical"}`]: !0,
			"splitpanes--dragging": p.value.dragging,
			"splitpanes--ready": d.value
		})), g = () => {
			document.addEventListener("mousemove", y, { passive: !1 }), document.addEventListener("mouseup", b), "ontouchstart" in window && (document.addEventListener("touchmove", y, { passive: !1 }), document.addEventListener("touchend", b));
		}, _ = () => {
			document.removeEventListener("mousemove", y, { passive: !1 }), document.removeEventListener("mouseup", b), "ontouchstart" in window && (document.removeEventListener("touchmove", y, { passive: !1 }), document.removeEventListener("touchend", b));
		}, v = (e, t) => {
			let n = e.target.closest(".splitpanes__splitter");
			if (n) {
				let { left: t, top: r } = n.getBoundingClientRect(), { clientX: a, clientY: o } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
				p.value.cursorOffset = i.horizontal ? o - r : a - t;
			}
			g(), p.value.mouseDown = !0, p.value.activeSplitter = t, document.documentElement.style.cursor = i.horizontal ? "row-resize" : "col-resize";
		}, y = (e) => {
			p.value.mouseDown && (e.preventDefault(), p.value.dragging || (window.getSelection()?.removeAllRanges(), p.value.dragging = !0), requestAnimationFrame(() => {
				w(ne(e)), ye("resize", { event: e }, !0);
			}));
		}, b = (e) => {
			p.value.dragging && (window.getSelection()?.removeAllRanges(), ye("resized", { event: e }, !0)), p.value.mouseDown = !1, p.value.activeSplitter = null, setTimeout(() => {
				p.value.dragging = !1, _(), document.documentElement.style.cursor = "";
			}, 100);
		}, x = (e, t) => {
			"ontouchstart" in window && (e.preventDefault(), m.value.splitter === t ? (clearTimeout(m.value.timeoutId), m.value.timeoutId = null, S(e, t), m.value.splitter = null) : (m.value.splitter = t, m.value.timeoutId = setTimeout(() => m.value.splitter = null, 500))), p.value.dragging || ye("splitter-click", {
				event: e,
				index: t
			}, !0);
		}, S = (e, t) => {
			if (ye("splitter-dblclick", {
				event: e,
				index: t
			}, !0), i.maximizePanes) {
				let n = 0;
				s.value = s.value.map((e, r) => (e.size = r === t ? e.max : e.min, r !== t && (n += e.min), e)), s.value[t].size -= n, ye("pane-maximize", {
					event: e,
					index: t,
					pane: s.value[t]
				}), ye("resized", {
					event: e,
					index: t
				}, !0);
			}
		}, ee = (e, t) => {
			if (!i.keyboardStep) return;
			let n = i.horizontal ? e.key === "ArrowDown" : e.key === "ArrowRight", r = i.horizontal ? e.key === "ArrowUp" : e.key === "ArrowLeft";
			if (!n && !r) return;
			e.preventDefault(), p.value.activeSplitter = t;
			let a = (n ? 1 : -1) * (i.rtl && !i.horizontal ? -1 : 1), o = ae(t) + s.value[t].size;
			E(Math.min(Math.max(o + a * i.keyboardStep, 0), 100)), ye("resize", { event: e }, !0), ye("resized", { event: e }, !0), p.value.activeSplitter = null;
		}, te = (e, t) => {
			let n = c.value[t];
			n && ye("pane-click", {
				event: e,
				index: n.index,
				pane: n
			});
		}, ne = (e) => {
			let t = u.value.getBoundingClientRect(), { clientX: n, clientY: r } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
			return {
				x: n - (i.horizontal ? 0 : p.value.cursorOffset) - t.left,
				y: r - (i.horizontal ? p.value.cursorOffset : 0) - t.top
			};
		}, re = (e) => {
			e = e[i.horizontal ? "y" : "x"];
			let t = u.value[i.horizontal ? "clientHeight" : "clientWidth"];
			return i.rtl && !i.horizontal && (e = t - e), e * 100 / t;
		}, w = (e) => {
			E(re(e));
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
		}, le = (e, t, n = !1) => {
			let r = e - 1, a = document.createElement("div");
			a.classList.add("splitpanes__splitter"), n || (a.onmousedown = (e) => v(e, r), typeof window < "u" && "ontouchstart" in window && (a.ontouchstart = (e) => v(e, r)), a.onclick = (e) => x(e, r + 1), i.keyboardStep && (a.setAttribute("tabindex", "0"), a.setAttribute("role", "separator"), a.setAttribute("aria-orientation", i.horizontal ? "horizontal" : "vertical"), a.onkeydown = (e) => ee(e, r))), a.ondblclick = (e) => S(e, r + 1), t.parentNode.insertBefore(a, t);
		}, ue = (e) => {
			e.onmousedown = null, e.onclick = null, e.ondblclick = null, e.onkeydown = null, e.remove();
		}, O = () => {
			let e = Array.from(u.value?.children || []);
			for (let t of e) t.className.includes("splitpanes__splitter") && ue(t);
			let t = 0;
			for (let n of e) n.className.includes("splitpanes__pane") && (!t && i.firstSplitter ? le(t, n, !0) : t && le(t, n), t++);
		}, fe = ({ uid: e, ...t }) => {
			let n = c.value[e];
			for (let [e, r] of Object.entries(t)) n[e] = r;
		}, pe = !1, me = (e) => {
			let t = -1;
			Array.from(u.value?.children || []).some((n) => (n.className.includes("splitpanes__pane") && t++, n.isSameNode(e.el))), s.value.splice(t, 0, {
				...e,
				index: t
			}), s.value.forEach((e, t) => e.index = t), d.value && !pe && (pe = !0, gn(() => {
				O(), ge({ addedPane: s.value[t] }), ye("pane-add", { pane: s.value[t] }), pe = !1;
			}));
		}, he = (e) => {
			let t = s.value.findIndex((t) => t.id === e);
			s.value[t].el = null;
			let n = s.value.splice(t, 1)[0];
			s.value.forEach((e, t) => e.index = t), gn(() => {
				O(), ye("pane-remove", { pane: n }), ge({ removedPane: {
					...n,
					index: t
				} });
			});
		}, ge = (e = {}) => {
			!e.addedPane && !e.removedPane ? k() : s.value.some((e) => e.givenSize !== null || e.min || e.max < 100) ? ve(e) : _e(), d.value && ye("resized");
		}, _e = () => {
			let e = 100 / l.value, t = 100, n = [], r = [];
			for (let i of s.value) i.size = Math.max(Math.min(e, i.max), i.min), t -= i.size, i.size >= i.max && n.push(i.id), i.size <= i.min && r.push(i.id);
			Math.abs(t) > .1 && j(t, n, r);
		}, k = () => {
			let e = 100, t = [], n = [], r = 0;
			for (let i of s.value) e -= i.size, i.givenSize !== null && r++, i.size >= i.max && t.push(i.id), i.size <= i.min && n.push(i.id);
			let i = 100;
			if (e > .1) {
				for (let t of s.value) t.givenSize === null && (t.size = Math.max(Math.min(e / (l.value - r), t.max), t.min)), i -= t.size;
				i > .1 && j(i, t, n);
			}
		}, ve = ({ addedPane: e, removedPane: t } = {}) => {
			let n = s.value.reduce((e, t) => e + (t.givenSize === null ? 0 : t.givenSize), 0), r = s.value.filter((e) => e.givenSize === null).length, i = r > 0 ? (100 - n) / r : 0, a = 0, o = [], c = [];
			for (let e of s.value) a -= e.size, e.size >= e.max && o.push(e.id), e.size <= e.min && c.push(e.id);
			if (!(Math.abs(a) < .1)) {
				a = 100;
				for (let e of s.value) e.givenSize === null && (e.size = Math.max(Math.min(i, e.max), e.min)), a -= e.size, e.size >= e.max && o.push(e.id), e.size <= e.min && c.push(e.id);
				Math.abs(a) > .1 && j(a, o, c);
			}
		}, j = (e, t, n) => {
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
		}, ye = (e, t = void 0, r = !1) => {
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
		C(() => i.firstSplitter, () => O()), C(() => i.horizontal, (e) => gn(() => {
			n("direction-changed", {
				horizontal: e,
				panes: s.value.map((e) => ({
					min: e.min,
					max: e.max,
					size: e.size
				}))
			});
		})), vr(() => {
			ce(), O(), ge(), ye("ready"), d.value = !0;
		}), pt(() => d.value = !1);
		let be = () => {
			let { class: e, ...t } = a;
			return pn("div", {
				ref: u,
				class: [h.value, e],
				...t
			}, o.default?.());
		};
		return xe("panes", s), xe("indexedPanes", c), xe("horizontal", A(() => i.horizontal)), xe("requestUpdate", fe), xe("onPaneAdd", me), xe("onPaneRemove", he), xe("onPaneClick", te), (e, t) => (Y(), z(f(be)));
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
		let t = e, n = xt("requestUpdate"), r = xt("onPaneAdd"), i = xt("horizontal"), a = xt("onPaneRemove"), o = xt("onPaneClick"), s = ir()?.uid, c = xt("indexedPanes"), l = A(() => c.value[s]), u = T(null), d = A(() => {
			let e = isNaN(t.size) || t.size === void 0 ? 0 : parseFloat(t.size);
			return Math.max(Math.min(e, p.value), f.value);
		}), f = A(() => {
			let e = parseFloat(t.minSize);
			return isNaN(e) ? 0 : e;
		}), p = A(() => {
			let e = parseFloat(t.maxSize);
			return isNaN(e) ? 100 : e;
		}), m = A(() => {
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
	return H(xt("appName", su));
}
var lu = function(e) {
	let t = !1, n;
	return (...r) => (t || (t = !0, n = e(...r)), n);
}(() => {
	let e = xr("core", "apps", []), t = cu();
	return e.find(({ id: e }) => e === t)?.name ?? t;
});
// node_modules/@nextcloud/vue/dist/chunks/NcAppContent.mjs
ut(_t);
var uu = /* @__PURE__ */ St(/* @__PURE__ */ U({
	__name: "NcAppContentDetailsToggle",
	setup(e) {
		let t = R();
		C(t, n), vr(() => {
			n(t.value);
		}), pt(() => {
			t.value && n(!1);
		});
		function n(e = !0) {
			let t = document.querySelector(".app-navigation .app-navigation-toggle");
			t && (t.style.display = e ? "none" : "", e === !0 && i("toggle-navigation", { open: !1 }));
		}
		return (e, n) => (Y(), z(H(J), {
			"aria-label": H(k)("Go back to the list"),
			class: K(["app-details-toggle", { "app-details-toggle--mobile": H(t) }]),
			title: H(k)("Go back to the list"),
			variant: "tertiary"
		}, {
			icon: j(() => [L(H(mn), {
				directional: "",
				path: H(ee)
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
}, mu = O("nextcloud").persist().build(), hu = ye().theming?.name ?? "Nextcloud", gu = /* @__PURE__ */ St(/* @__PURE__ */ U({
	__name: "NcAppContent",
	props: /* @__PURE__ */ Tt({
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
	emits: /* @__PURE__ */ Tt(["resizeList", "update:showDetails"], ["update:showDetails"]),
	setup(e, { emit: t }) {
		let r = le(e, "showDetails"), a = t, o = cu(), s = lu(), l = R(), u = c(), d = pr(() => e.disableSwipe ? void 0 : u.value, { onSwipeEnd(e, t) {
			Math.abs(d.lengthX.value) > 70 && (d.coordsStart.x < 150 && t === "right" ? i("toggle-navigation", { open: !0 }) : d.coordsStart.x < 450 && t === "left" && i("toggle-navigation", { open: !1 }));
		} }), f = T(), p = A(() => e.paneConfigKey === "" ? `pane-list-size-${o}` : `pane-list-size-${e.paneConfigKey}`), m = A(() => ({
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
		})), h = A(() => f.value ? 100 - f.value : m.value.details.size), g = A(() => {
			let t = /* @__PURE__ */ new Set();
			if (e.pageTitle) for (let n of e.pageTitle.split(" - ")) t.add(n);
			else if (e.pageHeading) {
				for (let n of e.pageHeading.split(" - ")) t.add(n);
				t.size > 0 && t.add(s);
			} else return null;
			return t.add(hu), [...t.values()].join(" - ");
		});
		C(g, () => {
			g.value !== null && (document.title = g.value);
		}, { immediate: !0 }), C(() => e.paneConfigKey, v, { immediate: !0 }), vr(v);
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
			t.$slots.list ? (Y(), V(P, { key: 1 }, [H(l) || e.layout === "no-split" ? (Y(), V("div", {
				key: 0,
				class: K(["app-content-wrapper app-content-wrapper--no-split", {
					"app-content-wrapper--show-details": r.value,
					"app-content-wrapper--show-list": !r.value,
					"app-content-wrapper--mobile": H(l)
				}])
			}, [
				r.value ? (Y(), z(uu, {
					key: 0,
					onClick: i[0] ||= F((e) => r.value = !1, ["stop", "prevent"])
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
				default: j(() => [L(H(au), {
					class: "splitpanes__pane-list",
					size: f.value || m.value.list.size,
					minSize: m.value.list.min,
					maxSize: m.value.list.max
				}, {
					default: j(() => [mr(t.$slots, "list", {}, void 0, !0)]),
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
					default: j(() => [mr(t.$slots, "default", {}, void 0, !0)]),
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
	name: "ClipboardTextOutlineIcon",
	emits: ["click"],
	props: {
		title: { type: String },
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
		class: "material-design-icon clipboard-text-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (Y(), V("title", ap, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M19,3H14.82C14.25,1.44 12.53,0.64 11,1.2C10.14,1.5 9.5,2.16 9.18,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M12,3A1,1 0 0,1 13,4A1,1 0 0,1 12,5A1,1 0 0,1 11,4A1,1 0 0,1 12,3M7,7H17V5H19V19H5V5H7V7M17,11H7V9H17V11M15,15H7V13H15V15Z" }, null, -1)], 8, ip))], 16, rp);
}]]), sp = {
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
}, cp = ["aria-hidden", "aria-label"], lp = [
	"fill",
	"width",
	"height"
], up = { key: 0 }, dp = /*#__PURE__*/ Z(sp, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", up, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M6 1V3H5C3.89 3 3 3.89 3 5V19C3 20.1 3.89 21 5 21H11.1C12.36 22.24 14.09 23 16 23C19.87 23 23 19.87 23 16C23 14.09 22.24 12.36 21 11.1V5C21 3.9 20.11 3 19 3H18V1H16V3H8V1M5 5H19V7H5M5 9H19V9.67C18.09 9.24 17.07 9 16 9C12.13 9 9 12.13 9 16C9 17.07 9.24 18.09 9.67 19H5M16 11.15C18.68 11.15 20.85 13.32 20.85 16C20.85 18.68 18.68 20.85 16 20.85C13.32 20.85 11.15 18.68 11.15 16C11.15 13.32 13.32 11.15 16 11.15M15 13V16.69L18.19 18.53L18.94 17.23L16.5 15.82V13Z" }, null, -1)], 8, lp))], 16, cp);
}]]), fp = {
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
}, pp = ["aria-hidden", "aria-label"], mp = [
	"fill",
	"width",
	"height"
], hp = { key: 0 }, gp = /*#__PURE__*/ Z(fp, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", hp, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M4,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M4,6V18H11V6H4M20,18V6H18.76C19,6.54 18.95,7.07 18.95,7.13C18.88,7.8 18.41,8.5 18.24,8.75L15.91,11.3L19.23,11.28L19.24,12.5L14.04,12.47L14,11.47C14,11.47 17.05,8.24 17.2,7.95C17.34,7.67 17.91,6 16.5,6C15.27,6.05 15.41,7.3 15.41,7.3L13.87,7.31C13.87,7.31 13.88,6.65 14.25,6H13V18H15.58L15.57,17.14L16.54,17.13C16.54,17.13 17.45,16.97 17.46,16.08C17.5,15.08 16.65,15.08 16.5,15.08C16.37,15.08 15.43,15.13 15.43,15.95H13.91C13.91,15.95 13.95,13.89 16.5,13.89C19.1,13.89 18.96,15.91 18.96,15.91C18.96,15.91 19,17.16 17.85,17.63L18.37,18H20M8.92,16H7.42V10.2L5.62,10.76V9.53L8.76,8.41H8.92V16Z" }, null, -1)], 8, mp))], 16, pp);
}]]), _p = {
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
}, vp = ["aria-hidden", "aria-label"], yp = [
	"fill",
	"width",
	"height"
], bp = { key: 0 }, xp = /*#__PURE__*/ Z(_p, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", bp, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, yp))], 16, vp);
}]]), Sp = {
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
}, Cp = ["aria-hidden", "aria-label"], wp = [
	"fill",
	"width",
	"height"
], Tp = { key: 0 }, Ep = /*#__PURE__*/ Z(Sp, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", Tp, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6H12L10,4Z" }, null, -1)], 8, wp))], 16, Cp);
}]]), em = {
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
}, tm = ["aria-hidden", "aria-label"], nm = [
	"fill",
	"width",
	"height"
], rm = { key: 0 }, im = /*#__PURE__*/ Z(em, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", rm, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z" }, null, -1)], 8, nm))], 16, tm);
}]]), am = {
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
}, om = ["aria-hidden", "aria-label"], sm = [
	"fill",
	"width",
	"height"
], cm = { key: 0 }, lm = /*#__PURE__*/ Z(am, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", cm, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" }, null, -1)], 8, sm))], 16, om);
}]]), um = {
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
}, dm = ["aria-hidden", "aria-label"], fm = [
	"fill",
	"width",
	"height"
], pm = { key: 0 }, mm = /*#__PURE__*/ Z(um, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", pm, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12.87,15.07L10.33,12.56L10.36,12.53C12.1,10.59 13.34,8.36 14.07,6H17V4H10V2H8V4H1V6H12.17C11.5,7.92 10.44,9.75 9,11.35C8.07,10.32 7.3,9.19 6.69,8H4.69C5.42,9.63 6.42,11.17 7.67,12.56L2.58,17.58L4,19L9,14L12.11,17.11L12.87,15.07M18.5,10H16.5L12,22H14L15.12,19H19.87L21,22H23L18.5,10M15.88,17L17.5,12.67L19.12,17H15.88Z" }, null, -1)], 8, fm))], 16, dm);
}]]);
// src/api/client.ts
function hm(e) {
	return ce(`/apps/rechnungswerk/api/v1${e}`);
}
function gm(e) {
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
async function _m(e) {
	try {
		let { data: t } = await ur.get(hm(e));
		return t;
	} catch (e) {
		throw gm(e);
	}
}
async function vm(e, t, n) {
	try {
		let { data: r } = n === void 0 ? await ur.post(hm(e), t) : await ur.post(hm(e), t, n);
		return r;
	} catch (e) {
		throw gm(e);
	}
}
async function ym(e, t) {
	try {
		let { data: n } = await ur.patch(hm(e), t);
		return n;
	} catch (e) {
		throw gm(e);
	}
}
async function bm(e, t) {
	try {
		let { data: n } = await ur.put(hm(e), t);
		return n;
	} catch (e) {
		throw gm(e);
	}
}
async function xm(e) {
	try {
		let { data: t } = await ur.delete(hm(e));
		return t;
	} catch (e) {
		throw gm(e);
	}
}
async function Sm(e, t, n) {
	try {
		let r = new FormData();
		r.append("file", t);
		let { data: i } = await ur.post(hm(e), r, { onUploadProgress: (e) => {
			n !== void 0 && e.total !== void 0 && e.total > 0 && n(Math.round(e.loaded / e.total * 100));
		} });
		return i;
	} catch (e) {
		throw gm(e);
	}
}
// src/api/whatsnew.ts
var Cm = () => _m("/whatsnew"), wm = () => _m("/whatsnew/all"), Tm = () => vm("/whatsnew/seen", {});
// src/utils/modalEsc.ts
function Em(e, t) {
	e.target?.closest?.(".v-select.vs--open") || t();
}
// src/werkplusLinks.ts
function eh() {
	return xr("rechnungswerk", "werkplusLinks", {
		buy: "",
		features: "",
		trial: "",
		source: ""
	});
}
// src/components/WhatsNewDialog.vue?vue&type=script&setup=true&lang.ts
var th = { class: "whatsnew" }, nh = {
	key: 0,
	class: "whatsnew__empty"
}, rh = { class: "whatsnew__version" }, ih = { class: "whatsnew__icon" }, ah = { class: "whatsnew__body" }, oh = { class: "whatsnew__entry-title" }, sh = {
	key: 0,
	class: "whatsnew__badge"
}, ch = { class: "whatsnew__entry-text" }, lh = {
	key: 0,
	class: "whatsnew__where"
}, uh = { key: 0 }, dh = ["href"], fh = { class: "actions" }, ph = "whatsnew-title", mh = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "WhatsNewDialog",
	setup(e, { expose: t }) {
		let r = eh(), i = {
			"account-group": id,
			"chart-bar": wd,
			cog: cf,
			counter: gp,
			email: xp,
			"file-document": xu,
			folder: Ep,
			magnify: im,
			star: lm,
			translate: mm
		}, a = T(!1), o = T([]), s = T(!1), c = y("rechnungswerk", "Was ist neu in RechnungsWerk");
		vr(async () => {
			try {
				let e = await Cm();
				e.entries.length > 0 && (o.value = [{
					version: e.version,
					entries: e.entries
				}], s.value = !1, a.value = !0);
			} catch {}
		});
		async function u() {
			if (a.value = !1, !s.value) try {
				await Tm();
			} catch {}
		}
		return t({ openArchive: async function() {
			try {
				let e = await wm();
				if (a.value && !s.value) return;
				o.value = e.versions, s.value = !0, a.value = !0;
			} catch {}
		} }), (e, t) => a.value ? (Y(), z(H(_r), {
			key: 0,
			labelId: ph,
			onKeydown: t[0] ||= E((e) => H(Em)(e, u), ["esc"]),
			onClose: u
		}, {
			default: j(() => [n("div", th, [
				n("h2", { id: ph }, W(H(c)), 1),
				s.value && o.value.length === 0 ? (Y(), V("p", nh, W(H(y)("rechnungswerk", "Noch keine Neuerungen.")), 1)) : q("", !0),
				(Y(!0), V(P, null, l(o.value, (e) => (Y(), V("div", {
					key: e.version,
					class: "whatsnew__group"
				}, [n("p", rh, W(H(y)("rechnungswerk", "Version {version}", { version: e.version })), 1), (Y(!0), V(P, null, l(e.entries, (t, a) => (Y(), V("div", {
					key: e.version + "-" + a,
					class: "whatsnew__entry"
				}, [n("div", ih, [(Y(), z(f(function(e) {
					return i[e] ?? lm;
				}(t.icon)), { size: 22 }))]), n("div", ah, [
					n("h3", oh, [B(W(t.title) + " ", 1), t.plus ? (Y(), V("span", sh, "WerkPlus")) : q("", !0)]),
					n("p", ch, W(t.text), 1),
					t.where ? (Y(), V("p", lh, [
						B(W(H(y)("rechnungswerk", "Zu finden unter")) + " ", 1),
						n("b", null, W(t.where), 1),
						t.adminOnly ? (Y(), V("span", uh, W(" " + H(y)("rechnungswerk", "(nur für Administratoren)")), 1)) : q("", !0)
					])) : q("", !0),
					t.plus ? (Y(), V("a", {
						key: 1,
						class: "whatsnew__link",
						href: H(r).features,
						target: "_blank",
						rel: "noreferrer noopener"
					}, W(H(y)("rechnungswerk", "Mehr zu WerkPlus")), 9, dh)) : q("", !0)
				])]))), 128))]))), 128)),
				n("div", fh, [L(H(J), {
					variant: "primary",
					onClick: u
				}, {
					default: j(() => [B(W(s.value ? H(y)("rechnungswerk", "Schließen") : H(y)("rechnungswerk", "Alles klar")), 1)]),
					_: 1
				})])
			])]),
			_: 1
		})) : q("", !0);
	}
}), [["__scopeId", "data-v-20e2cd4c"]]), hh = {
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
}, gh = ["aria-hidden", "aria-label"], _h = [
	"fill",
	"width",
	"height"
], vh = { key: 0 }, yh = /*#__PURE__*/ Z(hh, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", vh, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12.75,13.5C15.5,13.5 16.24,11.47 16.43,10.4C17.34,10.11 18,9.26 18,8.25C18,7 17,6 15.75,6C14.5,6 13.5,7 13.5,8.25C13.5,9.19 14.07,10 14.89,10.33C14.67,11 14,12 12,12C10.62,12 9.66,12.35 9,12.84V8.87C9.87,8.56 10.5,7.73 10.5,6.75C10.5,5.5 9.5,4.5 8.25,4.5C7,4.5 6,5.5 6,6.75C6,7.73 6.63,8.56 7.5,8.87V15.13C6.63,15.44 6,16.27 6,17.25C6,18.5 7,19.5 8.25,19.5C9.5,19.5 10.5,18.5 10.5,17.25C10.5,16.32 9.94,15.5 9.13,15.18C9.41,14.5 10.23,13.5 12.75,13.5M8.25,16.5A0.75,0.75 0 0,1 9,17.25A0.75,0.75 0 0,1 8.25,18A0.75,0.75 0 0,1 7.5,17.25A0.75,0.75 0 0,1 8.25,16.5M8.25,6A0.75,0.75 0 0,1 9,6.75A0.75,0.75 0 0,1 8.25,7.5A0.75,0.75 0 0,1 7.5,6.75A0.75,0.75 0 0,1 8.25,6M15.75,7.5A0.75,0.75 0 0,1 16.5,8.25A0.75,0.75 0 0,1 15.75,9A0.75,0.75 0 0,1 15,8.25A0.75,0.75 0 0,1 15.75,7.5Z" }, null, -1)], 8, _h))], 16, gh);
}]]), bh = /* @__PURE__ */ U({
	__name: "SourceCodeLink",
	setup(e) {
		let t = eh().source, n = T(null);
		return vr(() => {
			n.value?.$el?.querySelector("a")?.setAttribute("rel", "noopener noreferrer");
		}), (e, r) => H(t) ? (Y(), z(H(ru), {
			key: 0,
			ref_key: "item",
			ref: n,
			name: H(y)("rechnungswerk", "Quellcode (AGPL)"),
			href: H(t)
		}, {
			icon: j(() => [L(yh, { size: 20 })]),
			_: 1
		}, 8, ["name", "href"])) : q("", !0);
	}
});
// node_modules/@nextcloud/vue/dist/functions/dialog/index.mjs
function xh(e, t = {}, n = {}) {
	let { container: r } = n;
	"container" in t && typeof t.container == "string" && (r ??= t.container);
	let i = (typeof r == "string" && document.querySelector(r) || document.body).appendChild(document.createElement("div"));
	return new Promise((n, r) => {
		let a = ne(e, {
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
var Sh = ["role"], Ch = { class: "notecard__content" }, wh = {
	key: 0,
	class: "notecard__heading"
}, Th = { class: "notecard__text" }, Eh = {
	key: 0,
	class: "notecard__actions"
}, Q = /* @__PURE__ */ St(/* @__PURE__ */ U({
	__name: "NcNoteCard",
	props: {
		heading: { default: void 0 },
		showAlert: { type: Boolean },
		text: { default: void 0 },
		type: { default: "warning" }
	},
	setup(e) {
		let t = e, r = de(), i = A(() => t.showAlert || t.type === "error"), o = A(() => {
			switch (t.type) {
				case "error": return a;
				case "success": return it;
				case "info": return w;
				case "neutral": return ct;
				default: return br;
			}
		});
		return (t, a) => (Y(), V("div", {
			class: K(["notecard", {
				[`notecard--${e.type}`]: e.type,
				"notecard--legacy": H(Et),
				"notecard--with-actions": r.actions
			}]),
			role: i.value ? "alert" : "note"
		}, [
			mr(t.$slots, "icon", {}, () => [L(H(mn), {
				path: o.value,
				class: K(["notecard__icon", { "notecard__icon--heading": e.heading }]),
				inline: ""
			}, null, 8, ["path", "class"])], !0),
			n("div", Ch, [e.heading ? (Y(), V("p", wh, W(e.heading), 1)) : q("", !0), mr(t.$slots, "default", {}, () => [n("p", Th, W(e.text), 1)], !0)]),
			r.actions ? (Y(), V("div", Eh, [mr(t.$slots, "actions", {}, void 0, !0)])) : q("", !0)
		], 10, Sh));
	}
}), [["__scopeId", "data-v-c0e644a0"]]), eg = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-move\" viewBox=\"0 0 24 24\"><path d=\"M14,18V15H10V11H14V8L19,13M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z\" /></svg>", tg = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-multiple\" viewBox=\"0 0 24 24\"><path d=\"M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z\" /></svg>", ng = class extends Error {}, rg = class {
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
		let { default: e } = await import("./FilePicker-qWi4RBGN-Bc2t5KnT.chunk.mjs"), t = await xh(e, {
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
		if (!Array.isArray(t) || t.length === 0) throw new ng("FilePicker: No nodes selected");
		return t;
	}
	async pick() {
		let e = await this.pickNodes();
		return this.multiSelect ? e.map((e) => e.path) : e[0]?.path ?? "/";
	}
}, ig = class {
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
		return typeof this.buttons == "function" && (wt.warn("FilePicker buttons were set to factory, now overwritten with button object."), this.buttons = []), this.buttons.push(e), this;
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
				icon: tg,
				variant: e === 3 ? "primary" : "secondary"
			}), (e === 4 || e === 2) && r.push({
				callback: () => {},
				label: i ? ft("Move to {target}", { target: i }) : ft("Move"),
				icon: eg,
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
		return new rg(this.title, this.multiSelect, this.mimeTypeFilter, this.directoriesAllowed, this.noMenu, this.buttons, this.path, this.filter, this.canPick, this.container, this.disabledNavigation);
	}
};
function ag(e) {
	return new ig(e);
}
// src/utils/passwordConfirmation.ts
var og = class extends Error {
	constructor() {
		super(y("rechnungswerk", "Die Passwortbestätigung wurde abgebrochen.")), this.name = "PasswordConfirmationCancelled";
	}
};
async function sg() {
	let e = globalThis.OC?.PasswordConfirmation;
	e?.requirePasswordConfirmation !== void 0 && await new Promise((t, n) => {
		e.requirePasswordConfirmation(t, {}, () => n(new og()));
	});
}
// src/api/mcpKeys.ts
var cg = ce("/apps/rechnungswerk/api/v1/mcp/keys"), lg = {
	async list() {
		return (await ur.get(cg)).data;
	},
	async create(e, t) {
		return await sg(), (await ur.post(cg, {
			name: e,
			readOnly: t
		})).data;
	},
	async revoke(e) {
		await ur.delete(`${cg}/${e}`);
	}
};
// src/utils/mcpUi.ts
async function ug(e) {
	try {
		await navigator.clipboard.writeText(e), rn(y("rechnungswerk", "In die Zwischenablage kopiert"));
	} catch {
		hn(y("rechnungswerk", "Kopieren nicht möglich, bitte manuell markieren"));
	}
}
function dg(e) {
	return e == null ? "" : (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString(fe(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
	});
}
// src/components/WerkPlusUnlockLink.vue?vue&type=script&setup=true&lang.ts
var fg = ["href"], pg = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "WerkPlusUnlockLink",
	setup(e) {
		let t = eh().buy;
		return (e, n) => H(t) ? (Y(), V("a", {
			key: 0,
			class: "rw-werkplus-unlock",
			href: H(t),
			target: "_blank",
			rel: "noopener noreferrer"
		}, W(H(y)("rechnungswerk", "Mit WerkPlus freischalten")), 9, fg)) : q("", !0);
	}
}), [["__scopeId", "data-v-08e4816d"]]), mg = {
	key: 0,
	class: "mcp-keys"
}, hg = {
	key: 0,
	class: "mcp-keys__hint"
}, gg = { class: "mcp-keys__block" }, _g = {
	class: "mcp-keys__label",
	for: "mcp-keys-url"
}, vg = { class: "mcp-keys__row" }, yg = { class: "mcp-keys__subheading" }, bg = { class: "mcp-keys__row" }, xg = { class: "mcp-keys__block" }, Sg = {
	class: "mcp-keys__label",
	for: "mcp-keys-name"
}, Cg = { class: "mcp-keys__hint" }, wg = { class: "mcp-keys__subheading" }, Tg = {
	key: 0,
	class: "mcp-keys__hint"
}, Eg = {
	key: 1,
	class: "mcp-keys__scroll"
}, e_ = { class: "mcp-keys__table" }, t_ = { scope: "col" }, n_ = { scope: "col" }, r_ = { scope: "col" }, i_ = { scope: "col" }, a_ = { class: "hidden-visually" }, o_ = { scope: "row" }, s_ = { class: "mcp-keys__sub" }, c_ = { class: "mcp-keys__sub" }, l_ = {
	key: 0,
	class: "mcp-keys__expired"
}, u_ = { class: "mcp-keys__hint" }, d_ = { class: "mcp-keys__subheading" }, f_ = { class: "mcp-keys__hint" }, p_ = { class: "mcp-keys__code" }, m_ = { class: "mcp-keys__code" }, h_ = { class: "mcp-keys__hint" }, g_ = { key: 0 }, __ = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "McpKeysSettings",
	props: { silent: { type: Boolean } },
	setup(e) {
		let t = e, r = T(null), i = T(!1), a = T(""), o = T(""), s = T(""), c = T(!1), u = T(""), d = T(null), f = A(() => r.value === null ? t.silent === !0 : !r.value.allowed && r.value.keys.length === 0), p = A(() => y("rechnungswerk", "DEIN_SCHLÜSSEL")), m = A(() => `claude mcp add --transport http rechnungswerk ${r.value?.url ?? ""} --header "Authorization: Bearer ${p.value}"`), h = A(() => JSON.stringify({ mcpServers: { rechnungswerk: {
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
				r.value = await lg.list();
			} catch {
				hn(y("rechnungswerk", "Die Liste konnte nicht aktualisiert werden."));
			}
		}
		async function v() {
			if (!(i.value || s.value.trim() === "")) {
				i.value = !0, o.value = "";
				try {
					let e = await lg.create(s.value.trim(), c.value);
					u.value = e.token, s.value = "", c.value = !1, await _();
				} catch (e) {
					let { status: t, message: n } = g(e);
					e instanceof og ? o.value = e.message : t !== void 0 && [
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
		async function b() {
			let e = d.value;
			if (!(i.value || e === null)) {
				i.value = !0;
				try {
					await lg.revoke(e.id), d.value = null, await _();
				} catch {
					hn(y("rechnungswerk", "Schlüssel konnte nicht widerrufen werden"));
				} finally {
					i.value = !1;
				}
			}
		}
		return vr(async function() {
			try {
				r.value = await lg.list();
			} catch (e) {
				let { status: t, message: n } = g(e);
				a.value = t === 403 && n ? n : y("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}), pt(() => {
			u.value = "";
		}), (t, g) => f.value ? q("", !0) : (Y(), V("div", mg, [
			(r.value ? r.value.allowed : !e.silent) ? (Y(), V("p", hg, W(H(y)("rechnungswerk", "Ein KI-Werkzeug wie Claude Code oder Cursor arbeitet mit deinem Schlüssel in deinem Namen. Es sieht und darf genau das, was du in RechnungsWerk siehst und darfst. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1)) : q("", !0),
			a.value && !e.silent ? (Y(), z(H(Q), {
				key: 1,
				type: "error",
				text: a.value
			}, null, 8, ["text"])) : q("", !0),
			r.value && !r.value.allowed ? (Y(), z(H(Q), {
				key: 2,
				type: "info",
				text: H(y)("rechnungswerk", "Du hast keinen Zugriff mehr auf RechnungsWerk. Deine Schlüssel funktionieren deshalb nicht, würden aber wieder gelten, sobald du den Zugriff zurückbekommst. Hier kannst du sie widerrufen.")
			}, null, 8, ["text"])) : q("", !0),
			r.value?.allowed ? (Y(), V(P, { key: 3 }, [
				r.value.licensed ? r.value.enabled ? q("", !0) : (Y(), z(H(Q), {
					key: 1,
					type: "info",
					text: H(y)("rechnungswerk", "Der KI-Zugriff ist noch nicht eingeschaltet. Bitte deine Administration, ihn in der Verwaltung freizugeben.")
				}, null, 8, ["text"])) : (Y(), z(H(Q), {
					key: 0,
					type: "info"
				}, {
					default: j(() => [n("p", null, W(H(y)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von KI-Werkzeugen ab.")), 1), L(pg)]),
					_: 1
				})),
				n("div", gg, [n("label", _g, W(H(y)("rechnungswerk", "Server-Adresse")), 1), n("div", vg, [L(H(sn), {
					id: "mcp-keys-url",
					modelValue: r.value.url,
					labelOutside: !0,
					label: H(y)("rechnungswerk", "Server-Adresse"),
					readonly: ""
				}, null, 8, ["modelValue", "label"]), L(H(J), {
					disabled: r.value.url === "",
					onClick: g[0] ||= (e) => H(ug)(r.value.url)
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Kopieren")), 1)]),
					_: 1
				}, 8, ["disabled"])])]),
				n("h4", yg, W(H(y)("rechnungswerk", "Neuen Schlüssel erzeugen")), 1),
				u.value === "" ? q("", !0) : (Y(), z(H(Q), {
					key: 2,
					type: "success"
				}, {
					default: j(() => [n("p", null, W(H(y)("rechnungswerk", "Kopiere den Schlüssel jetzt. Er wird nur dieses eine Mal angezeigt.")), 1), n("div", bg, [
						L(H(sn), {
							modelValue: u.value,
							labelOutside: !0,
							label: H(y)("rechnungswerk", "Neuer Schlüssel"),
							readonly: ""
						}, null, 8, ["modelValue", "label"]),
						L(H(J), { onClick: g[1] ||= (e) => H(ug)(u.value) }, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Kopieren")), 1)]),
							_: 1
						}),
						L(H(J), { onClick: g[2] ||= (e) => u.value = "" }, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Schließen")), 1)]),
							_: 1
						})
					])]),
					_: 1
				})),
				o.value ? (Y(), z(H(Q), {
					key: 3,
					type: "error",
					text: o.value
				}, null, 8, ["text"])) : q("", !0),
				n("div", xg, [n("label", Sg, W(H(y)("rechnungswerk", "Name des Schlüssels")), 1), L(H(sn), {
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
					default: j(() => [B(W(H(y)("rechnungswerk", "Nur lesen")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				n("p", Cg, W(H(y)("rechnungswerk", "Das Werkzeug kann dann nichts ändern.")), 1),
				L(H(J), {
					variant: "primary",
					disabled: i.value || s.value.trim() === "",
					onClick: v
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Schlüssel erzeugen")), 1)]),
					_: 1
				}, 8, ["disabled"])
			], 64)) : q("", !0),
			r.value ? (Y(), V(P, { key: 4 }, [n("h4", wg, W(H(y)("rechnungswerk", "Deine Schlüssel")), 1), r.value.keys.length === 0 && r.value.allowed ? (Y(), V("p", Tg, W(H(y)("rechnungswerk", "Du hast noch keinen Schlüssel.")), 1)) : r.value.keys.length > 0 ? (Y(), V("div", Eg, [n("table", e_, [n("thead", null, [n("tr", null, [
				n("th", t_, W(H(y)("rechnungswerk", "Name")), 1),
				n("th", n_, W(H(y)("rechnungswerk", "Läuft ab")), 1),
				n("th", r_, W(H(y)("rechnungswerk", "Zuletzt benutzt")), 1),
				n("th", i_, [n("span", a_, W(H(y)("rechnungswerk", "Aktionen")), 1)])
			])]), n("tbody", null, [(Y(!0), V(P, null, l(r.value.keys, (e) => (Y(), V("tr", { key: e.id }, [
				n("th", o_, [
					B(W(e.name) + " ", 1),
					n("span", s_, W(e.readOnly ? H(y)("rechnungswerk", "Nur lesen") : H(y)("rechnungswerk", "Lesen und schreiben")), 1),
					n("span", c_, W(H(y)("rechnungswerk", "Erstellt")) + " " + W(H(dg)(e.createdAt)), 1)
				]),
				n("td", null, [e.expired ? (Y(), V("span", l_, W(H(y)("rechnungswerk", "Abgelaufen")), 1)) : (Y(), V(P, { key: 1 }, [B(W(H(dg)(e.expiresAt)), 1)], 64))]),
				n("td", null, W(e.lastUsedAt === null ? H(y)("rechnungswerk", "Noch nie") : H(dg)(e.lastUsedAt)), 1),
				n("td", null, [L(H(J), {
					disabled: i.value,
					onClick: (t) => d.value = e
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])])
			]))), 128))])])])) : q("", !0)], 64)) : q("", !0),
			r.value?.allowed ? (Y(), V(P, { key: 5 }, [
				n("p", u_, W(H(y)("rechnungswerk", "Höchstens {count} gültige Schlüssel gleichzeitig.", { count: String(r.value.maxKeys) })) + " " + W(H(y)("rechnungswerk", "Gültigkeit eines neuen Schlüssels in Tagen: {days}", { days: String(r.value.keyDays) })), 1),
				n("h4", d_, W(H(y)("rechnungswerk", "Werkzeug einrichten")), 1),
				n("p", f_, W(H(y)("rechnungswerk", "Ersetze {placeholder} durch den Schlüssel, den du oben erzeugt hast.", { placeholder: p.value })), 1),
				g[7] ||= n("h5", { class: "mcp-keys__tool" }, " Claude Code ", -1),
				n("pre", p_, W(m.value), 1),
				g[8] ||= n("h5", { class: "mcp-keys__tool" }, " Cursor (~/.cursor/mcp.json) ", -1),
				n("pre", m_, W(h.value), 1),
				g[9] ||= n("h5", { class: "mcp-keys__tool" }, " claude.ai ", -1),
				n("p", h_, W(H(y)("rechnungswerk", "claude.ai verbindet sich ohne Schlüssel über die Anmeldung mit deinem Nextcloud-Konto, wenn deine Administration das eingerichtet hat.")), 1)
			], 64)) : q("", !0),
			L(H(bn), {
				open: d.value !== null,
				name: H(y)("rechnungswerk", "Schlüssel widerrufen?"),
				size: "normal",
				"onUpdate:open": g[6] ||= (e) => d.value = null
			}, {
				actions: j(() => [L(H(J), {
					disabled: i.value,
					onClick: g[5] ||= (e) => d.value = null
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}, 8, ["disabled"]), L(H(J), {
					variant: "error",
					disabled: i.value,
					onClick: b
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				default: j(() => [d.value === null ? q("", !0) : (Y(), V("p", g_, W(H(y)("rechnungswerk", "Schlüssel „{name}“ widerrufen? Werkzeuge mit diesem Schlüssel verlieren sofort den Zugriff.", { name: d.value.name })), 1))]),
				_: 1
			}, 8, ["open", "name"])
		]));
	}
}), [["__scopeId", "data-v-6b78d99f"]]), v_ = () => _m("/permission-info"), y_ = () => _m("/permissions"), b_ = (e) => bm("/permissions", e), x_ = (e) => _m(`/principals/search?query=${encodeURIComponent(e)}`), S_ = Ci("permissions", () => {
	let e = T(null), t = T(!1);
	return {
		info: e,
		loaded: t,
		fetch: async function() {
			try {
				e.value = await v_();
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
function C_() {
	return xr("rechnungswerk", "sepaEnabled", !1) === !0;
}
function w_() {
	return xr("rechnungswerk", "sepaOpenBatches", !1) === !0;
}
function T_() {
	return xr("rechnungswerk", "recurringEnabled", !1) === !0;
}
function E_() {
	return xr("rechnungswerk", "progressInvoicesEnabled", !1) === !0;
}
// src/App.vue?vue&type=script&setup=true&lang.ts
var e1 = { class: "rw-no-access-keys" }, t1 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "App",
	setup(e) {
		let t = S_(), r = A(() => t.info?.hasAccess ?? !1), i = C_(), a = A(() => t.info?.isAdmin ?? !1), o = T(null);
		function s(e) {
			e?.preventDefault(), o.value?.openArchive();
		}
		return vr(() => {
			t.fetch();
		}), (e, c) => {
			let l = we("router-view");
			return Y(), z(H(hc), { appName: "rechnungswerk" }, {
				default: j(() => [H(t).loaded ? r.value ? (Y(), V(P, { key: 2 }, [
					L(H(Cc), null, {
						footer: j(() => [
							L(H(ru), {
								name: H(y)("rechnungswerk", "Protokoll"),
								to: { name: "audit" }
							}, {
								icon: j(() => [L(vf, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(ru), {
								name: H(y)("rechnungswerk", "Neuerungen"),
								onClick: s
							}, {
								icon: j(() => [L(yd, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(ru), {
								name: H(y)("rechnungswerk", "Einstellungen"),
								to: { name: "my-contact" }
							}, {
								icon: j(() => [L(cf, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							a.value ? (Y(), z(H(ru), {
								key: 0,
								name: H(y)("rechnungswerk", "Verwaltung"),
								to: { name: "settings" }
							}, {
								icon: j(() => [L(pf, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : q("", !0),
							L(bh)
						]),
						default: j(() => [
							L(H(ru), {
								name: H(y)("rechnungswerk", "Rechnungen"),
								to: { name: "invoices" }
							}, {
								icon: j(() => [L(xu, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(ru), {
								name: H(y)("rechnungswerk", "Aufträge"),
								to: { name: "orders" }
							}, {
								icon: j(() => [L(op, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							H(i) || H(w_)() ? (Y(), z(H(ru), {
								key: 0,
								name: H(y)("rechnungswerk", "Lastschriften"),
								to: { name: "sepa-batches" }
							}, {
								icon: j(() => [L(tp, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : q("", !0),
							L(H(ru), {
								name: H(y)("rechnungswerk", "Serienrechnungen"),
								to: { name: "recurring" }
							}, {
								icon: j(() => [L(dp, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(ru), {
								name: H(y)("rechnungswerk", "Angebote"),
								to: { name: "quotes" }
							}, {
								icon: j(() => [L(Eu, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(ru), {
								name: H(y)("rechnungswerk", "Kunden"),
								to: { name: "customers" }
							}, {
								icon: j(() => [L(id, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(ru), {
								name: H(y)("rechnungswerk", "Produkte"),
								to: { name: "products" }
							}, {
								icon: j(() => [L(ld, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(ru), {
								name: H(y)("rechnungswerk", "Textbausteine"),
								to: { name: "text-snippets" }
							}, {
								icon: j(() => [L(md, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(ru), {
								name: H(y)("rechnungswerk", "Auswertung"),
								to: { name: "reports" }
							}, {
								icon: j(() => [L(wd, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(ru), {
								name: H(y)("rechnungswerk", "E-Rechnung prüfen"),
								to: { name: "einvoice-check" }
							}, {
								icon: j(() => [L(nf, { size: 20 })]),
								_: 1
							}, 8, ["name"])
						]),
						_: 1
					}),
					L(H(gu), null, {
						default: j(() => [L(l)]),
						_: 1
					}),
					L(mh, {
						ref_key: "whatsNew",
						ref: o
					}, null, 512)
				], 64)) : (Y(), z(H(gu), { key: 1 }, {
					default: j(() => [L(H(be), {
						name: H(y)("rechnungswerk", "Kein Zugriff"),
						description: H(y)("rechnungswerk", "Du bist für RechnungsWerk nicht freigeschaltet. Wende dich an einen Administrator.")
					}, {
						icon: j(() => [L(Cf, { size: 20 })]),
						action: j(() => [n("div", e1, [L(__, { silent: "" })])]),
						_: 1
					}, 8, ["name", "description"])]),
					_: 1
				})) : (Y(), z(H(gu), { key: 0 }, {
					default: j(() => [L(H(Ce), {
						class: "rw-app-loading",
						size: 44
					})]),
					_: 1
				}))]),
				_: 1
			});
		};
	}
}), [["__scopeId", "data-v-fc5fee69"]]), n1 = {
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
}, r1 = ["aria-hidden", "aria-label"], i1 = [
	"fill",
	"width",
	"height"
], a1 = { key: 0 }, o1 = /*#__PURE__*/ Z(n1, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", a1, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z" }, null, -1)], 8, i1))], 16, r1);
}]]), s1 = { class: "info-icon-wrapper" }, c1 = {
	class: "info-popup",
	tabindex: "0"
}, l1 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "InfoIcon",
	setup(e) {
		return (e, t) => (Y(), V("span", s1, [L(H(d), {
			popupRole: "tooltip",
			noFocusTrap: ""
		}, {
			trigger: j(() => [L(o1, {
				class: "info-icon",
				size: 14,
				tabindex: "0"
			})]),
			default: j(() => [n("div", c1, [mr(e.$slots, "default", {}, void 0, !0)])]),
			_: 3
		})]));
	}
}), [["__scopeId", "data-v-6c57a620"]]), u1 = { class: "confirm-dialog app-rechnungswerk" }, d1 = { class: "confirm-dialog__message" }, f1 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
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
		return (t, r) => (Y(), z(H(bn), {
			open: e.open,
			name: e.name,
			"onUpdate:open": i
		}, {
			actions: j(() => [L(H(J), {
				variant: "secondary",
				onClick: r[0] ||= (e) => t.$emit("close")
			}, {
				default: j(() => [B(W(e.cancelLabel || H(y)("rechnungswerk", "Abbrechen")), 1)]),
				_: 1
			}), L(H(J), {
				variant: e.destructive ? "error" : "primary",
				onClick: r[1] ||= (e) => t.$emit("confirm")
			}, {
				default: j(() => [B(W(e.confirmLabel || H(y)("rechnungswerk", "Bestätigen")), 1)]),
				_: 1
			}, 8, ["variant"])]),
			default: j(() => [n("div", u1, [n("p", d1, W(e.message), 1), mr(t.$slots, "default", {}, void 0, !0)])]),
			_: 3
		}, 8, ["open", "name"]));
	}
}), [["__scopeId", "data-v-c1531801"]]);
function p1(e, t, n) {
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
function m1(e) {
	return e == null || String(e).trim() === "" ? "1" : p1(e, 3, 9);
}
function h1(e) {
	return e == null || String(e).trim() === "" ? "0" : p1(e, 4, 9);
}
function g1(e) {
	if (e === null) return "";
	let [t, n] = e.split("."), r = t.startsWith("-") ? "-" : "";
	return r + (r ? t.slice(1) : t).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (n ? "," + n : "");
}
function _1(e) {
	if (e == null) return "";
	let t = String(e).trim();
	if (t === "") return "";
	if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(t)) return t;
	let n = t.startsWith("-");
	(n || t.startsWith("+")) && (t = t.slice(1));
	let [r, i = ""] = t.split("."), a = r.replace(/^0+/, "") || "0", o = i.replace(/0+$/, "");
	return g1((n && (a !== "0" || o !== "") ? "-" : "") + a + (o === "" ? "" : "." + o));
}
// src/utils/advance.ts
function v1(e) {
	let t = p1(e, 2, 9);
	return t === null ? null : Math.round(Number(t) * 100);
}
function y1(e) {
	let [t, n] = (e / 100).toFixed(2).split(".");
	return `${t.replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${n}`;
}
function b1(e, t) {
	let n = p1(e, 2, 3);
	return n === null ? "" : y1(Math.round(t * Math.round(Number(n) * 100) / 1e4));
}
function x1(e, t) {
	let n = v1(e);
	return n === null || t <= 0 ? "" : _1((n / t * 100).toFixed(2));
}
// src/utils/money.ts
function S1(e) {
	return e == null ? "" : g1((e / 1e4).toFixed(4).replace(/(\.\d\d)(\d*?)0+$/, "$1$2"));
}
function C1(e) {
	let t = h1(e);
	return t === null ? 0 : Math.round(Number.parseFloat(t) * 1e4);
}
function w1(e) {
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
function T1(e) {
	let t = e / 100;
	return `${Number.isInteger(t) ? t : t.toFixed(1).replace(".", ",")} %`;
}
function E1(e) {
	let t = e.trim().replace(",", ".");
	return t === "" || !/^\d{1,2}(\.\d)?$/.test(t) ? null : Math.round(Number(t) * 100);
}
// src/components/AdvancePaymentDialog.vue?vue&type=script&setup=true&lang.ts
var e0 = { class: "rw-form-row rw-payment-fields" }, t0 = {
	key: 0,
	class: "rw-field"
}, n0 = { class: "rw-field" }, r0 = {
	key: 0,
	class: "rw-hint"
}, i0 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "AdvancePaymentDialog",
	props: {
		invoice: {},
		today: {},
		error: {}
	},
	emits: ["close", "confirm"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = A(() => r.invoice?.billingKind === "partial"), o = T(""), s = T(""), c = T("");
		C([o, s], () => {
			c.value = "";
		}), C(() => r.invoice, (e) => {
			e && (o.value = y1(e.receivedCents ?? e.totalCents), s.value = r.today, c.value = "");
		}, { immediate: !0 });
		function l() {
			let e = v1(o.value);
			a.value && (e === null || e < 1 || e > (r.invoice?.totalCents ?? 0)) ? c.value = y("rechnungswerk", "Der Betrag muss über 0 € liegen und darf nicht höher sein als die Rechnung.") : s.value === "" ? c.value = y("rechnungswerk", "Bitte das Datum des Zahlungseingangs angeben.") : (c.value = "", i("confirm", a.value ? {
				date: s.value,
				received: o.value
			} : { date: s.value }));
		}
		return (t, r) => (Y(), z(f1, {
			open: e.invoice !== null,
			name: H(y)("rechnungswerk", "Zahlung erfassen"),
			message: H(y)("rechnungswerk", "Zahlung zu Rechnung {number}", { number: e.invoice?.number ?? "" }),
			confirmLabel: H(y)("rechnungswerk", "Speichern"),
			onClose: r[2] ||= (e) => i("close"),
			onConfirm: l
		}, {
			default: j(() => [
				n("div", e0, [a.value ? (Y(), V("label", t0, [n("span", null, W(H(y)("rechnungswerk", "Erhaltener Betrag in Euro")), 1), X(n("input", {
					"onUpdate:modelValue": r[0] ||= (e) => o.value = e,
					class: "rw-input num",
					type: "text",
					inputmode: "decimal",
					"data-test": "payment-received"
				}, null, 512), [[D, o.value]])])) : q("", !0), n("label", n0, [n("span", null, W(H(y)("rechnungswerk", "Eingegangen am")), 1), X(n("input", {
					"onUpdate:modelValue": r[1] ||= (e) => s.value = e,
					class: "rw-input",
					type: "date",
					"data-test": "payment-date"
				}, null, 512), [[D, s.value]])])]),
				a.value ? (Y(), V("p", r0, W(H(y)("rechnungswerk", "Berechnet: {amount}. Kam weniger an, wird in der Schlussrechnung nur dieser Betrag abgezogen.", { amount: H($)(e.invoice?.totalCents) })), 1)) : q("", !0),
				c.value || e.error ? (Y(), z(H(Q), {
					key: 1,
					type: "error",
					text: c.value || e.error
				}, null, 8, ["text"])) : q("", !0)
			]),
			_: 1
		}, 8, [
			"open",
			"name",
			"message",
			"confirmLabel"
		]));
	}
}), [["__scopeId", "data-v-435a4889"]]), a0 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "DebitStatusChip",
	props: {
		status: {},
		paid: { type: Boolean },
		cancelled: { type: Boolean }
	},
	setup(e) {
		let t = e, n = A(() => t.status === "scheduled" ? y("rechnungswerk", "Lastschrift eingeplant") : t.status === "submitted" ? y("rechnungswerk", "Lastschrift eingereicht") : y("rechnungswerk", "Rücklastschrift"));
		return (t, r) => e.status && !e.cancelled ? (Y(), V("span", {
			key: 0,
			class: K([
				"rw-pill",
				"rw-debit-chip",
				e.status === "returned" && e.paid ? "rw-debit-chip--settled" : `rw-debit-chip--${e.status}`
			])
		}, W(n.value), 3)) : q("", !0);
	}
}), [["__scopeId", "data-v-e26971ad"]]), o0 = {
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
}, s0 = ["aria-hidden", "aria-label"], c0 = [
	"fill",
	"width",
	"height"
], l0 = { key: 0 }, u0 = /*#__PURE__*/ Z(o0, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", l0, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" }, null, -1)], 8, c0))], 16, s0);
}]]), d0 = {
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
}, f0 = ["aria-hidden", "aria-label"], p0 = [
	"fill",
	"width",
	"height"
], m0 = { key: 0 }, h0 = /*#__PURE__*/ Z(d0, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", m0, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z" }, null, -1)], 8, p0))], 16, f0);
}]]), g0 = {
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
}, _0 = ["aria-hidden", "aria-label"], v0 = [
	"fill",
	"width",
	"height"
], y0 = { key: 0 }, b0 = /*#__PURE__*/ Z(g0, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", y0, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z" }, null, -1)], 8, v0))], 16, _0);
}]]), x0 = {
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
}, S0 = ["aria-hidden", "aria-label"], C0 = [
	"fill",
	"width",
	"height"
], w0 = { key: 0 }, T0 = /*#__PURE__*/ Z(x0, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", w0, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z" }, null, -1)], 8, C0))], 16, S0);
}]]), E0 = {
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
}, ev = ["aria-hidden", "aria-label"], tv = [
	"fill",
	"width",
	"height"
], nv = { key: 0 }, rv = /*#__PURE__*/ Z(E0, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", nv, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z" }, null, -1)], 8, tv))], 16, ev);
}]]), iv = {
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
}, av = ["aria-hidden", "aria-label"], ov = [
	"fill",
	"width",
	"height"
], sv = { key: 0 }, cv = /*#__PURE__*/ Z(iv, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", sv, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" }, null, -1)], 8, ov))], 16, av);
}]]), lv = {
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
}, uv = ["aria-hidden", "aria-label"], dv = [
	"fill",
	"width",
	"height"
], fv = { key: 0 }, pv = /*#__PURE__*/ Z(lv, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", fv, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z" }, null, -1)], 8, dv))], 16, uv);
}]]), mv = {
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
}, hv = ["aria-hidden", "aria-label"], gv = [
	"fill",
	"width",
	"height"
], _v = { key: 0 }, vv = /*#__PURE__*/ Z(mv, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", _v, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z" }, null, -1)], 8, gv))], 16, hv);
}]]), yv = {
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
}, bv = ["aria-hidden", "aria-label"], xv = [
	"fill",
	"width",
	"height"
], Sv = { key: 0 }, Cv = /*#__PURE__*/ Z(yv, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", Sv, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z" }, null, -1)], 8, xv))], 16, bv);
}]]), wv = {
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
}, Tv = ["aria-hidden", "aria-label"], Ev = [
	"fill",
	"width",
	"height"
], ey = { key: 0 }, ty = /*#__PURE__*/ Z(wv, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", ey, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,5V19H5V5H19Z" }, null, -1)], 8, Ev))], 16, Tv);
}]]), ny = {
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
}, ry = ["aria-hidden", "aria-label"], iy = [
	"fill",
	"width",
	"height"
], ay = { key: 0 }, oy = /*#__PURE__*/ Z(ny, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", ay, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M10,17L5,12L6.41,10.58L10,14.17L17.59,6.58L19,8M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, iy))], 16, ry);
}]]), sy = {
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
}, cy = ["aria-hidden", "aria-label"], ly = [
	"fill",
	"width",
	"height"
], uy = { key: 0 }, dy = /*#__PURE__*/ Z(sy, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", uy, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" }, null, -1)], 8, ly))], 16, cy);
}]]), fy = {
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
}, py = ["aria-hidden", "aria-label"], my = [
	"fill",
	"width",
	"height"
], hy = { key: 0 }, gy = /*#__PURE__*/ Z(fy, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", hy, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" }, null, -1)], 8, my))], 16, py);
}]]), _y = () => _m("/invoices"), vy = (e) => _m(`/invoices/${e}`), yy = (e) => vm("/invoices", { data: e }), by = (e, t) => ym(`/invoices/${e}`, { data: t }), xy = (e) => xm(`/invoices/${e}`), Sy = (e) => vm(`/invoices/${e}/commit`, {}), Cy = (e) => vm(`/invoices/${e}/cancel`, {}), wy = (e) => vm(`/invoices/${e}/duplicate`, {}), Ty = (e, t, n) => vm(`/invoices/${e}/pay`, {
	...t ? { date: t } : {},
	...n ? { received: n } : {}
}), Ey = (e) => vm(`/invoices/${e}/unpay`, {}), e2 = (e) => hm(`/invoices/${e}/pdf`), t2 = (e) => hm(`/invoices/${e}/preview`) + "?t=" + Date.now(), n2 = (e) => {
	let t = document.createElement("a");
	t.href = e2(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, r2 = (e, t) => vm(`/invoices/${e}/send`, t), i2 = (e) => vm(`/invoices/${e}/datev`, {}), a2 = Ci("invoice", () => {
	let e = T([]), t = T(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await _y();
		} finally {
			t.value = !1;
		}
	}
	return {
		invoices: e,
		loading: t,
		fetchAll: n,
		get: (e) => vy(e),
		create: async function(e) {
			let t = await yy(e);
			return await n(), t;
		},
		update: async function(e, t) {
			let r = await by(e, t);
			return await n(), r;
		},
		remove: async function(t) {
			await xy(t), e.value = e.value.filter((e) => e.id !== t);
		},
		commit: async function(e) {
			let t = await Sy(e);
			return await n(), t;
		},
		cancel: async function(e) {
			let t = await Cy(e);
			return await n(), t;
		},
		duplicate: async function(e) {
			let t = await wy(e);
			return await n(), t;
		},
		markPaid: async function(e, t, r) {
			let i = await Ty(e, t, r);
			return await n(), i;
		},
		markUnpaid: async function(e) {
			let t = await Ey(e);
			return await n(), t;
		}
	};
}), o2 = [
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
], s2 = {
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
}, c2 = [
	1900,
	700,
	0
], l2 = "Gem. § 19 UStG enthält der Rechnungsbetrag keine Umsatzsteuer.", u2 = {
	invoice: "Rechnung",
	quote: "Angebot"
}, d2 = {
	opening: "Anrede & Einleitung",
	closing: "Schlusstext"
}, f2 = {
	draft: "Entwurf",
	committed: "Festgeschrieben",
	cancelled: "Storniert"
}, p2 = {
	invoice: "Rechnung",
	cancellation: "Storno",
	quote: "Angebot",
	recurring_template: "Serienvorlage",
	order: "Auftrag"
}, m2 = {
	draft: "Entwurf",
	open: "Offen",
	expired: "Abgelaufen",
	accepted: "Angenommen",
	rejected: "Abgelehnt",
	converted: "Übernommen",
	superseded: "Revidiert"
}, h2 = [
	"customerNumber",
	"contactPerson",
	"orderNumber",
	"referenceNumber",
	"buyerReference",
	"contractNumber",
	"projectReference",
	"supplierNumber"
], g2 = (e) => vm("/smtp/test", e), _2 = () => _m("/settings"), v2 = (e) => bm("/settings", { data: e }), y2 = (e) => bm("/settings/logo", { path: e }), b2 = () => xm("/settings/logo"), x2 = (e) => `${hm("/settings/logo")}?v=${e}`, S2 = (e) => bm("/settings/archive-folder", { path: e }), C2 = () => xm("/settings/archive-folder"), w2 = Ci("settings", () => {
	let e = T(null), t = T(!1), n = T(!1), r = A(() => {
		let t = e.value?.taxRates;
		return Array.isArray(t) && t.length > 0 ? t : c2.map((e) => ({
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
				e.value = await _2();
			} finally {
				t.value = !1;
			}
		},
		save: async function(t) {
			n.value = !0;
			try {
				return e.value = await v2(t), e.value;
			} finally {
				n.value = !1;
			}
		}
	};
}), T2 = { class: "rw-view" }, E2 = { class: "rw-view__head" }, e4 = { key: 2 }, t4 = { class: "rw-filterbar" }, n4 = ["onClick"], r4 = { class: "rw-chip__n" }, i4 = {
	key: 0,
	class: "rw-chip rw-chip--sum"
}, a4 = { class: "rw-table-wrap" }, o4 = { class: "rw-table" }, s4 = { class: "rw-th-info" }, c4 = { class: "rw-info-popup" }, l4 = { class: "rw-info-popup__hint" }, u4 = { class: "rw-info-popup__group" }, d4 = { class: "rw-legend__label" }, f4 = { class: "rw-legend__item" }, p4 = { class: "rw-legend__item" }, m4 = { class: "rw-legend__item" }, h4 = {
	key: 0,
	class: "rw-info-popup__group"
}, g4 = { class: "rw-legend__label" }, _4 = { class: "rw-legend__item" }, v4 = { class: "rw-legend__item" }, y4 = { class: "rw-legend__item" }, b4 = { class: "rw-legend__item" }, x4 = { class: "rw-legend__item" }, S4 = { class: "num" }, C4 = { class: "rw-col-paid" }, w4 = ["onClick"], T4 = { class: "rw-status-cell" }, E4 = { class: "rw-nowrap" }, e3 = {
	key: 0,
	class: "rw-pill"
}, t3 = {
	key: 1,
	class: "rw-pill"
}, n3 = { class: "num" }, r3 = ["aria-label", "onKeyup"], i3 = ["title", "onClick"], a3 = { class: "rw-col-paid" }, o3 = [
	"aria-label",
	"title",
	"onClick"
], s3 = { class: "rw-col-actions" }, c3 = { class: "rw-actions" }, l3 = 864e5, u3 = /* @__PURE__ */ U({
	__name: "InvoicesView",
	setup(e) {
		let t = hs(), r = a2(), i = w2(), a = T(""), o = A(() => !!i.settings?.imapHost), s = A(() => r.invoices.some((e) => !!e.datevStatus)), c = A(() => o.value || s.value), u = [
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
		], d = T("all"), p = (e) => e.paymentStatus === "unpaid" || e.paymentStatus === "overdue", m = A(() => {
			let e = {
				all: r.invoices.length,
				open: 0,
				overdue: 0,
				paid: 0
			};
			for (let t of r.invoices) p(t) && e.open++, t.paymentStatus === "overdue" && e.overdue++, t.paymentStatus === "paid" && e.paid++;
			return e;
		}), g = A(() => r.invoices.reduce((e, t) => e + (p(t) ? t.totalCents : 0), 0)), _ = A(() => {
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
		function b(e) {
			let t = v(e);
			t.setHours(0, 0, 0, 0);
			let n = /* @__PURE__ */ new Date();
			return n.setHours(0, 0, 0, 0), Math.round((t.getTime() - n.getTime()) / l3);
		}
		function x(e) {
			return e ? v(e).toLocaleDateString(void 0, {
				day: "numeric",
				month: "numeric"
			}) : "";
		}
		let S = (e) => e.paymentStatus === "overdue" ? "rw-amt-overdue" : e.paymentStatus === "paid" ? "rw-amt-paid" : "";
		function ee(e) {
			if (e.paymentStatus === "paid") return e.receivedCents !== null && e.paidAt ? y("rechnungswerk", "{amount} erhalten am {date}", {
				amount: $(e.receivedCents),
				date: x(e.paidAt)
			}) : e.paidAt ? y("rechnungswerk", "bezahlt am {date}", { date: x(e.paidAt) }) : y("rechnungswerk", "bezahlt");
			if (!e.dueDate) return "";
			let t = b(e.dueDate);
			if (e.paymentStatus === "overdue") {
				let e = -t;
				return e === 1 ? y("rechnungswerk", "1 Tag überfällig") : y("rechnungswerk", "{days} Tage überfällig", { days: String(e) });
			}
			return e.paymentStatus === "unpaid" ? t <= 0 ? y("rechnungswerk", "fällig heute") : t === 1 ? y("rechnungswerk", "fällig morgen ({date})", { date: x(e.dueDate) }) : y("rechnungswerk", "fällig in {days} Tagen ({date})", {
				days: String(t),
				date: x(e.dueDate)
			}) : "";
		}
		let te = (e) => e.paymentStatus === "paid" ? y("rechnungswerk", "Als unbezahlt markieren") : y("rechnungswerk", "Als bezahlt markieren"), ne = T(null), re = T(""), C = T(null);
		async function w(e) {
			if (ne.value) try {
				await r.markPaid(ne.value.id, e.date, e.received), ne.value = null;
			} catch (e) {
				re.value = e.message ?? y("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden");
			}
		}
		async function ie() {
			let e = C.value;
			C.value = null, e && await oe(e);
		}
		async function ae(e) {
			e.billingKind === "partial" ? e.paymentStatus === "paid" ? C.value = e : (re.value = "", ne.value = e) : await oe(e);
		}
		async function oe(e) {
			a.value = "";
			try {
				e.paymentStatus === "paid" ? await r.markUnpaid(e.id) : await r.markPaid(e.id);
			} catch (e) {
				a.value = e.message ?? y("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden");
			}
		}
		let se = T(null), ce = T("");
		function le() {
			se.value = null;
		}
		async function ue(e) {
			if (!ce.value) le();
			else {
				a.value = "";
				try {
					await r.markPaid(e.id, ce.value), se.value = null;
				} catch (e) {
					a.value = e.message ?? y("rechnungswerk", "Zahldatum konnte nicht geändert werden");
				}
			}
		}
		let O = {
			draft: T0,
			committed: Cf,
			cancelled: rv
		}, de = {
			pending: pv,
			confirmed: cv,
			unknown: vv,
			failed: rv,
			send_failed: Cv,
			sending: vv
		}, fe = (e) => O[e] ?? xu, pe = (e) => e ? de[e] ?? null : null, me = {
			pending: y("rechnungswerk", "An DATEV gesendet – Bestätigung ausstehend"),
			confirmed: y("rechnungswerk", "Von DATEV bestätigt (Beleg angenommen)"),
			unknown: y("rechnungswerk", "DATEV-Antwort prüfen"),
			failed: y("rechnungswerk", "Von DATEV abgelehnt"),
			send_failed: y("rechnungswerk", "Nicht an DATEV gesendet, im Editor nachsenden"),
			sending: y("rechnungswerk", "DATEV-Versand unklar, nach 20 Minuten im Editor erneut senden")
		}, he = (e) => me[e] ?? "", ge = (e) => y("rechnungswerk", f2[e] ?? e), _e = (e) => y("rechnungswerk", p2[e] ?? e), k = (e) => e.relatedNumber ? y("rechnungswerk", "{type} zu Rechnung {number}", {
			type: _e(e.invoiceType),
			number: e.relatedNumber
		}) : _e(e.invoiceType);
		vr(() => {
			r.fetchAll().catch((e) => {
				a.value = e.message ?? y("rechnungswerk", "Laden fehlgeschlagen");
			}), i.fetch().catch(() => {});
		});
		function ve() {
			t.push({ name: "invoice-new" });
		}
		async function ye(e) {
			a.value = "";
			try {
				let n = await r.duplicate(e);
				n.warnings?.includes("DIRECT_DEBIT_RESET_TO_TRANSFER") && en(y("rechnungswerk", "Die Kopie wird per Überweisung bezahlt: Das Mandat der Vorlage ist nicht mehr verwendbar.")), t.push({
					name: "invoice-detail",
					params: { id: String(n.id) }
				});
			} catch (e) {
				a.value = e.message ?? y("rechnungswerk", "Duplizieren fehlgeschlagen");
			}
		}
		return (e, o) => {
			let s = h("tooltip");
			return Y(), V("div", T2, [
				n("div", E2, [n("h2", null, W(H(y)("rechnungswerk", "Rechnungen")), 1), L(H(J), {
					variant: "primary",
					onClick: ve
				}, {
					icon: j(() => [L(u0, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Neue Rechnung")), 1)]),
					_: 1
				})]),
				a.value ? (Y(), z(H(Q), {
					key: 0,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : q("", !0),
				!H(r).loading && H(r).invoices.length === 0 ? (Y(), z(H(be), {
					key: 1,
					name: H(y)("rechnungswerk", "Noch keine Rechnungen"),
					description: H(y)("rechnungswerk", "Lege deine erste Rechnung an.")
				}, {
					icon: j(() => [L(xu, { size: 20 })]),
					_: 1
				}, 8, ["name", "description"])) : H(r).invoices.length > 0 ? (Y(), V("div", e4, [n("div", t4, [(Y(), V(P, null, l(u, (e) => n("button", {
					key: e.key,
					class: K(["rw-chip", {
						"rw-chip--active": d.value === e.key,
						"rw-chip--overdue": e.key === "overdue"
					}]),
					onClick: (t) => d.value = e.key
				}, [B(W(H(y)("rechnungswerk", e.label)) + " ", 1), n("span", r4, W(m.value[e.key]), 1)], 10, n4)), 64)), g.value > 0 ? (Y(), V("span", i4, [B(W(H(y)("rechnungswerk", "Offen gesamt:")) + " ", 1), n("strong", null, W(H($)(g.value)), 1)])) : q("", !0)]), n("div", a4, [n("table", o4, [n("thead", null, [n("tr", null, [
					n("th", null, [n("span", s4, [B(W(H(y)("rechnungswerk", "Status")) + " ", 1), L(l1, null, {
						default: j(() => [n("div", c4, [
							n("p", l4, W(H(y)("rechnungswerk", "Pro Zeile: links der Rechnungsstatus, rechts (falls vorhanden) der DATEV-Status.")), 1),
							n("div", u4, [
								n("span", d4, W(H(y)("rechnungswerk", "Rechnung")), 1),
								n("span", f4, [L(Cf, {
									size: 16,
									class: "rw-sicon rw-sicon--committed"
								}), B(" " + W(H(y)("rechnungswerk", "Festgeschrieben")), 1)]),
								n("span", p4, [L(T0, {
									size: 16,
									class: "rw-sicon rw-sicon--draft"
								}), B(" " + W(H(y)("rechnungswerk", "Entwurf")), 1)]),
								n("span", m4, [L(rv, {
									size: 16,
									class: "rw-sicon rw-sicon--cancelled"
								}), B(" " + W(H(y)("rechnungswerk", "Storniert")), 1)])
							]),
							c.value ? (Y(), V("div", h4, [
								n("span", g4, W(H(y)("rechnungswerk", "DATEV-Übergabe")), 1),
								n("span", _4, [L(cv, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-confirmed"
								}), B(" " + W(H(y)("rechnungswerk", "bestätigt")), 1)]),
								n("span", v4, [L(pv, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-pending"
								}), B(" " + W(H(y)("rechnungswerk", "gesendet")), 1)]),
								n("span", y4, [L(vv, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-unknown"
								}), B(" " + W(H(y)("rechnungswerk", "Antwort prüfen")), 1)]),
								n("span", b4, [L(Cv, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-send_failed"
								}), B(" " + W(H(y)("rechnungswerk", "nicht gesendet")), 1)]),
								n("span", x4, [L(vv, {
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
					n("th", S4, W(H(y)("rechnungswerk", "Brutto")), 1),
					n("th", C4, W(H(y)("rechnungswerk", "Bezahlt")), 1),
					o[4] ||= n("th", { class: "rw-col-actions" }, null, -1)
				])]), n("tbody", null, [(Y(!0), V(P, null, l(_.value, (e) => {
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
						n("td", null, [n("span", T4, [(Y(), z(f(fe(e.status)), {
							size: 20,
							class: K(["rw-sicon", `rw-sicon--${e.status}`]),
							title: ge(e.status)
						}, null, 8, ["class", "title"])), c.value && e.datevStatus && pe(e.datevStatus) ? (Y(), z(f(pe(e.datevStatus)), {
							key: 0,
							size: 18,
							class: K(["rw-sicon", `rw-sicon--datev-${e.datevStatus}`]),
							title: he(e.datevStatus)
						}, null, 8, ["class", "title"])) : q("", !0)])]),
						n("td", E4, [
							B(W(e.number ?? H(y)("rechnungswerk", "(Entwurf)")) + " ", 1),
							e.invoiceType === "invoice" ? q("", !0) : X((Y(), V("span", e3, [B(W(_e(e.invoiceType)), 1)])), [[s, k(e)]]),
							e.billingKind ? X((Y(), V("span", t3, [B(W(e.billingKind === "final" ? H(y)("rechnungswerk", "Schlussrechnung") : H(y)("rechnungswerk", "Abschlag")), 1)])), [[s, e.orderTitle ?? ""]]) : q("", !0),
							L(a0, {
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
						n("td", n3, [n("span", { class: K(S(e)) }, W(H($)(e.totalCents)), 3), se.value === e.id ? (Y(), V("div", {
							key: 0,
							class: "rw-paid-edit",
							onClick: o[1] ||= F(() => {}, ["stop"])
						}, [
							X(n("input", {
								"onUpdate:modelValue": o[0] ||= (e) => ce.value = e,
								type: "date",
								class: "rw-input rw-paid-input",
								"aria-label": H(y)("rechnungswerk", "Zahldatum"),
								onKeyup: [E((t) => ue(e), ["enter"]), E(le, ["esc"])]
							}, null, 40, r3), [[D, ce.value]]),
							L(H(J), {
								variant: "primary",
								"aria-label": H(y)("rechnungswerk", "Zahldatum speichern"),
								title: H(y)("rechnungswerk", "Zahldatum speichern"),
								onClick: F((t) => ue(e), ["stop"])
							}, {
								icon: j(() => [L(dy, { size: 18 })]),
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
								onClick: F(le, ["stop"])
							}, {
								icon: j(() => [L(gy, { size: 18 })]),
								_: 1
							}, 8, ["aria-label", "title"])
						])) : e.paymentStatus === "paid" ? (Y(), V("button", {
							key: 1,
							type: "button",
							class: "rw-subline rw-subline--editable",
							title: H(y)("rechnungswerk", "Zahldatum ändern"),
							onClick: F((t) => function(e) {
								a.value = "", ce.value = function(e) {
									let t = e ? v(e) : /* @__PURE__ */ new Date(), n = String(t.getMonth() + 1).padStart(2, "0"), r = String(t.getDate()).padStart(2, "0");
									return `${t.getFullYear()}-${n}-${r}`;
								}(e.paidAt), se.value = e.id;
							}(e), ["stop"])
						}, W(ee(e)), 9, i3)) : ee(e) ? (Y(), V("div", {
							key: 2,
							class: K(["rw-subline", { "rw-subline--overdue": e.paymentStatus === "overdue" }])
						}, W(ee(e)), 3)) : q("", !0)]),
						n("td", a3, [e.paymentStatus ? (Y(), V("button", {
							key: 0,
							class: K(["rw-paybox", e.paymentStatus === "paid" ? "rw-paybox--paid" : "rw-paybox--open"]),
							"aria-label": te(e),
							title: e.paymentStatus === "paid" ? e.paidAt ? y("rechnungswerk", "Bezahlt am {date} – klicken, um die Zahlung zurückzunehmen", { date: x(e.paidAt) }) : y("rechnungswerk", "Bezahlt – klicken, um die Zahlung zurückzunehmen") : y("rechnungswerk", "Als bezahlt markieren"),
							onClick: F((t) => ae(e), ["stop"])
						}, [(Y(), z(f(e.paymentStatus === "paid" ? oy : ty), { size: 22 }))], 10, o3)) : q("", !0)]),
						n("td", s3, [n("div", c3, [e.invoiceType === "cancellation" ? q("", !0) : (Y(), z(H(J), {
							key: 0,
							variant: "tertiary",
							"aria-label": H(y)("rechnungswerk", "Duplizieren"),
							title: H(y)("rechnungswerk", "Als Vorlage für neue Rechnung duplizieren"),
							onClick: F((t) => ye(e.id), ["stop"])
						}, {
							icon: j(() => [L(b0, { size: 20 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						])), e.status === "draft" ? q("", !0) : (Y(), z(H(J), {
							key: 1,
							variant: "tertiary",
							"aria-label": H(y)("rechnungswerk", "PDF herunterladen"),
							title: H(y)("rechnungswerk", "PDF herunterladen"),
							onClick: F((t) => function(e) {
								n2(e);
							}(e.id), ["stop"])
						}, {
							icon: j(() => [L(h0, { size: 20 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						]))])])
					], 10, w4);
				}), 128))])])])])) : q("", !0),
				L(i0, {
					invoice: ne.value,
					today: H(i).settings?.today ?? "",
					error: re.value,
					onClose: o[2] ||= (e) => ne.value = null,
					onConfirm: w
				}, null, 8, [
					"invoice",
					"today",
					"error"
				]),
				L(f1, {
					open: C.value !== null,
					name: H(y)("rechnungswerk", "Zahlung zurücknehmen"),
					message: H(y)("rechnungswerk", "Die Rechnung gilt danach wieder als offen, der erfasste Betrag wird entfernt."),
					confirmLabel: H(y)("rechnungswerk", "Zurücknehmen"),
					onClose: o[3] ||= (e) => C.value = null,
					onConfirm: ie
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				])
			]);
		};
	}
}), d3 = {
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
}, f3 = ["aria-hidden", "aria-label"], p3 = [
	"fill",
	"width",
	"height"
], m3 = { key: 0 }, h3 = /*#__PURE__*/ Z(d3, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", m3, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" }, null, -1)], 8, p3))], 16, f3);
}]]), g3 = {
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
}, _3 = ["aria-hidden", "aria-label"], v3 = [
	"fill",
	"width",
	"height"
], y3 = { key: 0 }, b3 = /*#__PURE__*/ Z(g3, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", y3, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M2,21L23,12L2,3V10L17,12L2,14V21Z" }, null, -1)], 8, v3))], 16, _3);
}]]), x3 = {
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
}, S3 = ["aria-hidden", "aria-label"], C3 = [
	"fill",
	"width",
	"height"
], w3 = { key: 0 }, T3 = /*#__PURE__*/ Z(x3, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", w3, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M9,16V10H5L12,3L19,10H15V16H9M5,20V18H19V20H5Z" }, null, -1)], 8, C3))], 16, S3);
}]]), E3 = {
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
}, e6 = ["aria-hidden", "aria-label"], t6 = [
	"fill",
	"width",
	"height"
], n6 = { key: 0 }, r6 = /*#__PURE__*/ Z(E3, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", n6, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z" }, null, -1)], 8, t6))], 16, e6);
}]]), i6 = {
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
}, a6 = ["aria-hidden", "aria-label"], o6 = [
	"fill",
	"width",
	"height"
], s6 = { key: 0 }, c6 = /*#__PURE__*/ Z(i6, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", s6, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 20.41 4.12 20.8 4.34 21.12C4.41 21.23 4.5 21.33 4.59 21.41C4.95 21.78 5.45 22 6 22H13.53C13 21.42 12.61 20.75 12.35 20H6V4H13V9H18V12C18.7 12 19.37 12.12 20 12.34V8L14 2M18 23L23 18.5L20 15.8L18 14V17H14V20H18V23Z" }, null, -1)], 8, o6))], 16, a6);
}]]), l6 = {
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
}, u6 = ["aria-hidden", "aria-label"], d6 = [
	"fill",
	"width",
	"height"
], f6 = { key: 0 }, p6 = /*#__PURE__*/ Z(l6, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", f6, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M10 20H6V4H13V9H18V12.1L20 10.1V8L14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H10V20M20.2 13C20.3 13 20.5 13.1 20.6 13.2L21.9 14.5C22.1 14.7 22.1 15.1 21.9 15.3L20.9 16.3L18.8 14.2L19.8 13.2C19.9 13.1 20 13 20.2 13M20.2 16.9L14.1 23H12V20.9L18.1 14.8L20.2 16.9Z" }, null, -1)], 8, d6))], 16, u6);
}]]), m6 = (e) => _m(`/contacts/search?q=${encodeURIComponent(e)}`), h6 = () => _m("/me"), g6 = { class: "contact-picker" }, _6 = ["value", "placeholder"], v6 = {
	key: 0,
	class: "contact-picker__list"
}, y6 = ["onMousedown"], b6 = {
	key: 0,
	class: "muted"
}, x6 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "ContactPicker",
	props: { modelValue: {} },
	emits: ["update:modelValue", "select"],
	setup(e, { emit: t }) {
		let r = t, i = T([]), a = T(!1), o = null;
		function s(e) {
			r("update:modelValue", e), o && clearTimeout(o), e.trim().length < 2 ? (i.value = [], a.value = !1) : o = setTimeout(async () => {
				try {
					i.value = await m6(e.trim()), a.value = i.value.length > 0;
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
		}), (t, o) => (Y(), V("div", g6, [n("input", {
			value: e.modelValue,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: H(y)("rechnungswerk", "Name eingeben oder Kontakt wählen\xA0…"),
			onInput: o[0] ||= (e) => s(e.target.value),
			onFocus: o[1] ||= (e) => a.value = i.value.length > 0,
			onBlur: c
		}, null, 40, _6), a.value && i.value.length > 0 ? (Y(), V("ul", v6, [(Y(!0), V(P, null, l(i.value, (e, t) => (Y(), V("li", {
			key: t,
			class: "contact-picker__item",
			onMousedown: F((t) => function(e) {
				r("update:modelValue", e.name), r("select", e), a.value = !1, i.value = [];
			}(e), ["prevent"])
		}, [n("strong", null, W(e.name), 1), e.email ? (Y(), V("span", b6, W(e.email), 1)) : q("", !0)], 40, y6))), 128))])) : q("", !0)]));
	}
}), [["__scopeId", "data-v-23f7f625"]]), S6 = null, C6 = () => (S6 === null && (S6 = _m("/countries").catch((e) => {
	throw S6 = null, e;
})), S6), w6 = ["disabled", "title"], T6 = ["value"], E6 = ["value"], eb = /* @__PURE__ */ U({
	__name: "CountrySelect",
	props: /*@__PURE__*/ Tt({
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
		let t = le(e, "modelValue"), n = T([]), r = A(() => {
			let e = n.value.find((e) => e.code === t.value);
			return e ? `${e.label} (${e.code})` : t.value ?? "";
		}), i = A(() => {
			let e = t.value ?? "";
			return e === "" || n.value.length === 0 ? e : n.value.some((t) => t.code === e) ? "" : e;
		});
		return vr(async () => {
			try {
				n.value = await C6();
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
		}, W(i.value), 9, T6)), (Y(!0), V(P, null, l(n.value, (e) => (Y(), V("option", {
			key: e.code,
			value: e.code
		}, W(e.label) + " (" + W(e.code) + ")", 9, E6))), 128))], 10, w6)), [[S, t.value]]);
	}
}), tb = () => _m("/customers"), nb = (e) => vm("/customers", { data: e }), rb = (e, t) => ym(`/customers/${e}`, { data: t }), ib = (e) => xm(`/customers/${e}`), ab = Ci("customer", () => {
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
				e.value = await tb();
			} finally {
				t.value = !1;
			}
		},
		create: async function(t) {
			let r = await nb(t);
			return e.value.push(r), n(), r;
		},
		update: async function(t, r) {
			let i = await rb(t, r), a = e.value.findIndex((e) => e.id === t);
			return a >= 0 && (e.value[a] = i), n(), i;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await ib(t);
			} catch (t) {
				throw r && n >= 0 && e.value.splice(n, 0, r), t;
			}
		}
	};
}), ob = { class: "customer-picker" }, sb = ["value", "placeholder"], cb = {
	key: 0,
	class: "customer-picker__list"
}, lb = ["onMousedown"], ub = { class: "muted" }, db = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "CustomerPicker",
	emits: ["select"],
	setup(e, { emit: t }) {
		let r = t, i = ab(), a = T(""), o = T([]), s = T(!1);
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
		return (e, t) => (Y(), V("div", ob, [n("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: H(y)("rechnungswerk", "Kunde suchen oder anlegen\xA0…"),
			onInput: t[0] ||= (e) => c(e.target.value),
			onFocus: t[1] ||= (e) => s.value = o.value.length > 0,
			onBlur: u
		}, null, 40, sb), s.value && o.value.length > 0 ? (Y(), V("ul", cb, [(Y(!0), V(P, null, l(o.value, (e) => (Y(), V("li", {
			key: e.id,
			class: "customer-picker__item",
			onMousedown: F((t) => function(e) {
				a.value = "", o.value = [], s.value = !1, r("select", e);
			}(e), ["prevent"])
		}, [n("strong", null, W(e.name), 1), n("span", ub, W([
			e.customerNumber,
			[e.postalCode, e.city].filter(Boolean).join(" "),
			e.vatId
		].filter(Boolean).join(" · ")), 1)], 40, lb))), 128))])) : q("", !0)]));
	}
}), [["__scopeId", "data-v-32669ce5"]]), fb = { class: "product-picker" }, pb = ["value", "placeholder"], mb = {
	key: 0,
	class: "product-picker__panel"
}, hb = { class: "product-picker__head" }, gb = { class: "product-picker__list" }, _b = ["onMousedown"], vb = { class: "muted" }, yb = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "ProductPicker",
	props: { products: {} },
	emits: ["select"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = T(""), o = T([]), s = T(!1), c = null, u = A(() => a.value.trim() === "" ? y("rechnungswerk", "Alle Produkte ({gesamt})", { gesamt: r.products.length }) : y("rechnungswerk", "{treffer} Treffer", { treffer: o.value.length }));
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
		return (e, t) => (Y(), V("div", fb, [n("input", {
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
		}, null, 40, pb), s.value && o.value.length > 0 ? (Y(), V("div", mb, [n("div", hb, W(u.value), 1), n("ul", gb, [(Y(!0), V(P, null, l(o.value, (e) => (Y(), V("li", {
			key: e.id,
			class: "product-picker__item",
			onMousedown: F((t) => function(e) {
				a.value = "", o.value = [], s.value = !1, i("select", e);
			}(e), ["prevent"])
		}, [n("strong", null, W(e.name), 1), n("span", vb, W([`${S1(e.defaultPriceE4)} €`, e.defaultUnitLabel || y("rechnungswerk", s2[e.defaultUnitCode])].filter(Boolean).join(" · ")), 1)], 40, _b))), 128))])])) : q("", !0)]));
	}
}), [["__scopeId", "data-v-defbe2a7"]]);
// src/types/editor.ts
function bb(e = 1900) {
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
function xb(e) {
	return {
		productId: e.productId,
		name: e.name,
		description: e.description ?? "",
		quantity: _1(e.quantity),
		unitCode: e.unitCode,
		unitLabel: e.unitLabel ?? "",
		priceInput: S1(e.unitPriceE4),
		taxRateBp: e.taxRateBp
	};
}
// src/utils/invoiceCalc.ts
var Sb = (e) => Math.sign(e) * Math.round(Math.abs(e));
function Cb(e, t) {
	let n = m1(e);
	return n === null ? 0 : Sb(Math.round(Number(n) * 1e3) * t / 1e5);
}
function wb(e, t = !1, n = 0) {
	let r = /* @__PURE__ */ new Map(), i = 0;
	for (let t of e) {
		let e = Number(t.taxRateBp), n = Number(t.lineTotalCents);
		i += n, r.set(e, (r.get(e) ?? 0) + n);
	}
	let a = [...r.entries()].sort((e, t) => e[0] - t[0]).map(([e, n]) => ({
		rateBp: e,
		netCents: n,
		taxCents: t ? 0 : Sb(n * e / 1e4)
	})), o = a.reduce((e, t) => e + t.taxCents, 0);
	return {
		subtotalCents: i,
		taxBreakdown: a,
		totalCents: i + o + n,
		roundingAdjustmentCents: n
	};
}
// src/components/InvoiceItemsTable.vue?vue&type=script&setup=true&lang.ts
var Tb = { class: "rw-table-wrap" }, Eb = { class: "rw-table rw-table--positions" }, e8 = {
	key: 0,
	class: "rw-col-actions"
}, t8 = { class: "num" }, n8 = { class: "num" }, r8 = { class: "num" }, i8 = { class: "rw-sum" }, a8 = { key: 0 }, o8 = { class: "rw-pos-main" }, s8 = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], c8 = { class: "num" }, l8 = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], u8 = ["onUpdate:modelValue", "disabled"], d8 = ["value"], f8 = { class: "num" }, p8 = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], m8 = { class: "num" }, h8 = ["onUpdate:modelValue", "disabled"], g8 = ["value"], _8 = { class: "rw-sum" }, v8 = {
	key: 0,
	class: "num"
}, y8 = {
	key: 0,
	class: "rw-pos-desc"
}, b8 = ["colspan"], x8 = { class: "rw-sub-row" }, S8 = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder",
	"title"
], C8 = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], w8 = { key: 0 }, T8 = ["colspan"], E8 = {
	key: 1,
	class: "rw-toolbar"
}, ex = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "InvoiceItemsTable",
	props: /*@__PURE__*/ Tt({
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
		let t = le(e, "items"), r = w2(), i = e, a = A(() => t.value.some((e) => e.taxRateBp === 0)), o = (e) => Cb(e.quantity, C1(e.priceInput));
		C(() => i.smallBusiness, (e) => {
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
			u() === -1 && t.value.push(bb(i.smallBusiness ? 0 : i.defaultTaxRateBp ?? 1900));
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
					priceInput: S1(e.defaultPriceE4),
					taxRateBp: t ? 0 : e.defaultTaxRateBp
				};
			}(e, i.smallBusiness ?? !1), r = u();
			r === -1 ? t.value.push(n) : t.value.splice(r, 1, n);
		}
		return (i, s) => (Y(), V("div", null, [
			n("div", Tb, [n("table", Eb, [
				n("colgroup", null, [
					s[0] ||= n("col", null, null, -1),
					s[1] ||= n("col", { class: "rw-col-qty" }, null, -1),
					s[2] ||= n("col", { class: "rw-col-unit" }, null, -1),
					s[3] ||= n("col", { class: "rw-col-price" }, null, -1),
					s[4] ||= n("col", { class: "rw-col-tax" }, null, -1),
					s[5] ||= n("col", { class: "rw-col-sum" }, null, -1),
					e.readonly ? q("", !0) : (Y(), V("col", e8))
				]),
				n("thead", null, [n("tr", null, [
					n("th", null, W(H(y)("rechnungswerk", "Bezeichnung")), 1),
					n("th", t8, W(H(y)("rechnungswerk", "Menge")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Einheit")), 1),
					n("th", n8, W(H(y)("rechnungswerk", "Einzelpreis (€)")), 1),
					n("th", r8, W(H(y)("rechnungswerk", "USt")), 1),
					n("th", i8, W(H(y)("rechnungswerk", "Summe netto")), 1),
					e.readonly ? q("", !0) : (Y(), V("th", a8))
				])]),
				n("tbody", null, [(Y(!0), V(P, null, l(t.value, (i, a) => (Y(), V(P, { key: a }, [n("tr", o8, [
					n("td", null, [X(n("input", {
						"onUpdate:modelValue": (e) => i.name = e,
						class: "rw-input",
						type: "text",
						readonly: e.readonly,
						placeholder: H(y)("rechnungswerk", "Leistung")
					}, null, 8, s8), [[D, i.name]])]),
					n("td", c8, [X(n("input", {
						"onUpdate:modelValue": (e) => i.quantity = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => function(e) {
							let t = m1(e.quantity);
							t !== null && (e.quantity = g1(t));
						}(i)
					}, null, 40, l8), [[D, i.quantity]])]),
					n("td", null, [X(n("select", {
						"onUpdate:modelValue": (e) => i.unitCode = e,
						class: "rw-input",
						disabled: e.readonly
					}, [(Y(!0), V(P, null, l(H(o2), (e) => (Y(), V("option", {
						key: e,
						value: e
					}, W(H(y)("rechnungswerk", H(s2)[e])), 9, d8))), 128))], 8, u8), [[S, i.unitCode]])]),
					n("td", f8, [X(n("input", {
						"onUpdate:modelValue": (e) => i.priceInput = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => function(e) {
							h1(e.priceInput) !== null && (e.priceInput = S1(C1(e.priceInput)));
						}(i)
					}, null, 40, p8), [[D, i.priceInput]])]),
					n("td", m8, [X(n("select", {
						"onUpdate:modelValue": (e) => i.taxRateBp = e,
						class: "rw-input",
						disabled: e.readonly || e.smallBusiness
					}, [(Y(!0), V(P, null, l(H(r).rateOptions(i.taxRateBp), (e) => (Y(), V("option", {
						key: e.rateBp,
						value: e.rateBp
					}, W(e.rateBp === 0 ? H(y)("rechnungswerk", "0 % (Nullsteuersatz)") : H(T1)(e.rateBp)), 9, g8))), 128))], 8, h8), [[
						S,
						i.taxRateBp,
						void 0,
						{ number: !0 }
					]])]),
					n("td", _8, W(H($)(o(i))), 1),
					e.readonly ? q("", !0) : (Y(), V("td", v8, [L(H(J), {
						variant: "tertiary",
						"aria-label": H(y)("rechnungswerk", "Position entfernen"),
						onClick: (e) => function(e) {
							t.value.splice(e, 1);
						}(a)
					}, {
						icon: j(() => [L(h3, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])]))
				]), !e.readonly || i.description || i.unitLabel ? (Y(), V("tr", y8, [n("td", { colspan: e.readonly ? 6 : 7 }, [n("div", x8, [!e.readonly || i.unitLabel ? X((Y(), V("input", {
					key: 0,
					"onUpdate:modelValue": (e) => i.unitLabel = e,
					class: "rw-input rw-input--sub rw-unit-label",
					type: "text",
					maxlength: "64",
					readonly: e.readonly,
					placeholder: H(y)("rechnungswerk", "eigene Einheit"),
					title: H(y)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF; in der E-Rechnung wird die Einheit generisch (Stück) abgebildet.")
				}, null, 8, S8)), [[D, i.unitLabel]]) : q("", !0), !e.readonly || i.description ? X((Y(), V("input", {
					key: 1,
					"onUpdate:modelValue": (e) => i.description = e,
					class: "rw-input rw-input--sub rw-desc",
					type: "text",
					readonly: e.readonly,
					placeholder: H(y)("rechnungswerk", "Beschreibung (optional)")
				}, null, 8, C8)), [[D, i.description]]) : q("", !0)])], 8, b8)])) : q("", !0)], 64))), 128)), t.value.length === 0 ? (Y(), V("tr", w8, [n("td", {
					colspan: e.readonly ? 6 : 7,
					class: "rw-muted empty-row"
				}, W(H(y)("rechnungswerk", "Noch keine Positionen.")), 9, T8)])) : q("", !0)])
			])]),
			!e.readonly && !e.smallBusiness && !e.specialTaxCase && a.value ? (Y(), z(H(Q), {
				key: 0,
				type: "info",
				text: H(y)("rechnungswerk", "0 % ist der Nullsteuersatz (z. B. Photovoltaik nach § 12 Abs. 3 UStG). Für steuerfreie Umsätze den Steuerfall „Steuerfrei im Inland“ wählen.")
			}, null, 8, ["text"])) : q("", !0),
			e.readonly ? q("", !0) : (Y(), V("div", E8, [L(H(J), { onClick: d }, {
				icon: j(() => [L(u0, { size: 20 })]),
				default: j(() => [B(" " + W(H(y)("rechnungswerk", "Position hinzufügen")), 1)]),
				_: 1
			}), e.products.length > 0 ? (Y(), z(yb, {
				key: 0,
				products: e.products,
				onSelect: f
			}, null, 8, ["products"])) : (Y(), z(H(J), {
				key: 1,
				variant: "tertiary",
				onClick: c
			}, {
				icon: j(() => [L(ld, { size: 20 })]),
				default: j(() => [B(" " + W(H(y)("rechnungswerk", "Noch keine Produkte angelegt")), 1)]),
				_: 1
			}))]))
		]));
	}
}), [["__scopeId", "data-v-7006ffdd"]]), tx = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"aria-valuenow"
], nx = ["height", "width"], rx = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], ix = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], ax = {
	key: 1,
	class: "progress-bar-container"
}, ox = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"value"
], sx = {
	key: 0,
	"aria-hidden": "true",
	class: "progress-bar__value"
}, cx = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-grid-baseline")), lx = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-clickable-area")), ux = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--clickable-area-small")), dx = /* @__PURE__ */ St(/* @__PURE__ */ U({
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
		et((e) => ({
			v737c16c0: e.color,
			v0630ed12: a.value
		}));
		let t = e, r = A(() => Math.max(0, Math.min(100, t.value)) / 100), i = A(() => typeof t.size == "number" ? Math.round(t.size) : t.type === "circular" ? t.size === "medium" ? lx : ux : t.size === "medium" ? 1.5 * cx : cx), a = A(() => `${i.value}px`), o = A(() => Math.max(cx, i.value / lx * cx)), s = A(() => i.value / 2), c = A(() => i.value / 2 - o.value), l = A(() => c.value * 2 * Math.PI);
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
		}, null, 8, rx), n("circle", {
			stroke: "var(--color-background-darker)",
			fill: "transparent",
			"stroke-dasharray": `${(1 - r.value) * l.value} ${r.value * l.value}`,
			"stroke-dashoffset": (.25 - r.value) * l.value,
			"stroke-width": o.value,
			r: c.value,
			cx: s.value,
			cy: s.value
		}, null, 8, ix)], 8, nx))], 10, tx)) : (Y(), V("div", ax, [n("progress", {
			class: K(["progress-bar progress-bar--linear vue", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			value: e.value,
			max: "100"
		}, null, 10, ox), e.showValue ? (Y(), V("span", sx, W(e.value) + "%", 1)) : q("", !0)]));
	}
}), [["__scopeId", "data-v-461c5031"]]), fx = {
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
}, px = ["aria-hidden", "aria-label"], mx = [
	"fill",
	"width",
	"height"
], hx = { key: 0 }, gx = /*#__PURE__*/ Z(fx, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", hx, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M16.5,6V17.5A4,4 0 0,1 12.5,21.5A4,4 0 0,1 8.5,17.5V5A2.5,2.5 0 0,1 11,2.5A2.5,2.5 0 0,1 13.5,5V15.5A1,1 0 0,1 12.5,16.5A1,1 0 0,1 11.5,15.5V6H10V15.5A2.5,2.5 0 0,0 12.5,18A2.5,2.5 0 0,0 15,15.5V5A4,4 0 0,0 11,1A4,4 0 0,0 7,5V17.5A5.5,5.5 0 0,0 12.5,23A5.5,5.5 0 0,0 18,17.5V6H16.5Z" }, null, -1)], 8, mx))], 16, px);
}]]);
// src/api/attachments.ts
function _x(e, t) {
	return `/${{
		invoice: "invoices",
		quote: "quotes",
		recurring: "recurring"
	}[e]}/${t}/attachments`;
}
var vx = (e, t) => _m(_x(e, t)), yx = (e, t, n, r) => Sm(_x(e, t), n, r), bx = (e, t, n) => xm(`${_x(e, t)}?name=${encodeURIComponent(n)}`), xx = [
	"B",
	"kB",
	"MB",
	"GB",
	"TB"
];
function Sx(e) {
	if (!Number.isFinite(e) || e <= 0) return `0 ${xx[0]}`;
	let t = e, n = 0;
	for (; t >= 1024 && n < xx.length - 1;) t /= 1024, n++;
	return `${new Intl.NumberFormat(fe(), { maximumFractionDigits: n === 0 ? 0 : 1 }).format(t)} ${xx[n]}`;
}
// src/stores/attachmentStore.ts
function Cx(e, t) {
	return `${e}:${t}`;
}
function wx(e, t) {
	return e.name.localeCompare(t.name);
}
function Tx(e) {
	let t = e?.message;
	return t !== void 0 && t !== "" ? t : y("rechnungswerk", "Der Vorgang ist fehlgeschlagen.");
}
var Ex = Ci("attachments", () => {
	let e = T({}), t = T(null), n = T({}), r = T({}), i = T({});
	return {
		byDocument: e,
		limits: t,
		uploads: n,
		errors: r,
		attachmentsFor: function(t, n) {
			return e.value[Cx(t, n)] ?? [];
		},
		errorsFor: function(e, t) {
			return r.value[Cx(e, t)] ?? "";
		},
		isLoading: function(e, t) {
			return i.value[Cx(e, t)] === !0;
		},
		isUploading: function(e, t) {
			return (n.value[Cx(e, t)] ?? []).length > 0;
		},
		pendingUploadsFor: function(e, t) {
			return n.value[Cx(e, t)] ?? [];
		},
		load: async function(n, a) {
			let o = Cx(n, a);
			i.value[o] = !0;
			try {
				let i = await vx(n, a);
				e.value[o] = [...i.attachments].sort(wx), t.value = i.limits, delete r.value[o];
			} catch (e) {
				r.value[o] = Tx(e);
			} finally {
				i.value[o] = !1;
			}
		},
		upload: async function(i, a, o) {
			let s = Cx(i, a);
			for (let c of o) {
				let o = c.name.includes(".") ? c.name.split(".").pop().toLowerCase() : "";
				if (t.value !== null && !t.value.extensions.includes(o)) {
					r.value[s] = y("rechnungswerk", "Dieser Dateityp ist nicht erlaubt.");
					continue;
				}
				if (t.value !== null && c.size > t.value.maxFileSize) {
					r.value[s] = y("rechnungswerk", "Die Datei überschreitet die Grenze von {size}.", { size: Sx(t.value.maxFileSize) });
					continue;
				}
				n.value[s] = [...n.value[s] ?? [], {
					fileName: c.name,
					progress: 0
				}];
				let l = n.value[s][n.value[s].length - 1];
				try {
					let t = await yx(i, a, c, (e) => {
						l.progress = e;
					});
					e.value[s] = [...e.value[s] ?? [], t].sort(wx), delete r.value[s];
				} catch (e) {
					let t = e;
					r.value[s] = t.status === 413 ? y("rechnungswerk", "Die Datei überschreitet die Grenze des Servers.") : Tx(e);
				} finally {
					n.value[s] = n.value[s].filter((e) => e !== l);
				}
			}
		},
		remove: async function(t, n, i) {
			let a = Cx(t, n);
			try {
				await bx(t, n, i), e.value[a] = (e.value[a] ?? []).filter((e) => e.name !== i), delete r.value[a];
			} catch (e) {
				r.value[a] = Tx(e);
			}
		}
	};
}), e5 = { class: "attachments" }, t5 = {
	key: 1,
	class: "attachments__list"
}, n5 = { class: "attachments__name" }, r5 = { class: "attachments__size" }, i5 = {
	key: 2,
	class: "attachments__hint"
}, a5 = {
	key: 3,
	class: "attachments__pending"
}, o5 = { class: "attachments__name" }, s5 = {
	key: 5,
	class: "attachments__limits"
}, c5 = ["accept"], l5 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "DocumentAttachments",
	props: {
		kind: {},
		documentId: {},
		readonly: { type: Boolean }
	},
	setup(e) {
		let t = e, r = Ex(), i = T(null), a = A(() => r.attachmentsFor(t.kind, t.documentId)), o = A(() => r.pendingUploadsFor(t.kind, t.documentId)), s = A(() => r.errorsFor(t.kind, t.documentId)), c = A(() => r.isLoading(t.kind, t.documentId)), u = A(() => (r.limits?.extensions ?? []).map((e) => `.${e}`).join(","));
		C(() => t.documentId, () => {
			r.load(t.kind, t.documentId);
		}, { immediate: !0 });
		function d() {
			i.value?.click();
		}
		function f(e) {
			let n = e.target, i = Array.from(n.files ?? []);
			n.value = "", i.length > 0 && r.upload(t.kind, t.documentId, i);
		}
		return (p, m) => (Y(), V("div", e5, [
			c.value ? (Y(), z(H(Ce), {
				key: 0,
				size: 22
			})) : a.value.length > 0 ? (Y(), V("ul", t5, [(Y(!0), V(P, null, l(a.value, (i) => (Y(), V("li", {
				key: i.name,
				class: "attachments__item"
			}, [
				n("span", n5, W(i.name), 1),
				n("span", r5, W(H(Sx)(i.size)), 1),
				e.readonly ? q("", !0) : (Y(), z(H(J), {
					key: 0,
					variant: "tertiary",
					"aria-label": H(y)("rechnungswerk", "Anhang {name} entfernen", { name: i.name }),
					onClick: (e) => function(e) {
						r.remove(t.kind, t.documentId, e);
					}(i.name)
				}, {
					icon: j(() => [L(h3, { size: 20 })]),
					_: 1
				}, 8, ["aria-label", "onClick"]))
			]))), 128))])) : s.value ? q("", !0) : (Y(), V("p", i5, W(H(y)("rechnungswerk", "Noch keine Anhänge. Sie werden bei jedem Kundenversand als zusätzliche Dateien mitgesendet.")), 1)),
			o.value.length > 0 ? (Y(), V("div", a5, [(Y(!0), V(P, null, l(o.value, (e) => (Y(), V("div", {
				key: e.fileName,
				class: "attachments__pending-row"
			}, [n("span", o5, W(e.fileName), 1), L(H(dx), {
				value: e.progress,
				size: 8
			}, null, 8, ["value"])]))), 128))])) : q("", !0),
			s.value ? (Y(), z(H(Q), {
				key: 4,
				type: "error",
				text: s.value
			}, null, 8, ["text"])) : q("", !0),
			!e.readonly && H(r).limits !== null ? (Y(), V("p", s5, W(H(y)("rechnungswerk", "Je Beleg höchstens {count} Anhänge, zusammen {total}; pro Datei maximal {size}.", {
				count: H(r).limits.maxCount,
				total: H(Sx)(H(r).limits.maxTotalSize),
				size: H(Sx)(H(r).limits.maxFileSize)
			})), 1)) : q("", !0),
			e.readonly ? q("", !0) : (Y(), z(H(J), {
				key: 6,
				variant: "secondary",
				onClick: d
			}, {
				icon: j(() => [L(gx, { size: 20 })]),
				default: j(() => [B(" " + W(H(y)("rechnungswerk", "Datei hinzufügen")), 1)]),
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
			}, null, 40, c5)
		]));
	}
}), [["__scopeId", "data-v-23d048aa"]]), u5 = {
	invoice: "Rechnung",
	quote: "Angebot",
	cancellation: "Stornorechnung",
	recurring_template: "Serienvorlage",
	order: "Auftrag"
}, d5 = {
	invoice: "Ihre Rechnung",
	quote: "Ihr Angebot",
	cancellation: "Ihre Stornorechnung",
	recurring_template: "Ihre Serienvorlage",
	order: "Ihr Auftrag"
};
function f5(e, t) {
	let n = (t ?? "").trim();
	return n === "" ? d5[e] : `${u5[e]} ${n}`;
}
var p5 = f5("invoice", "{rechnungsnummer}"), m5 = { class: "send-modal" }, h5 = { class: "send-modal__hint" }, g5 = { class: "field" }, _5 = { class: "field" }, v5 = {
	key: 0,
	class: "field"
}, y5 = { value: null }, b5 = ["label"], x5 = ["value"], S5 = { class: "field" }, C5 = {
	key: 1,
	class: "attachments-block"
}, w5 = { class: "attachments-block__label" }, T5 = { class: "actions" }, E5 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "SendInvoiceDialog",
	props: {
		open: { type: Boolean },
		invoice: {},
		defaultBody: {},
		snippets: {},
		saving: { type: Boolean },
		kind: {}
	},
	emits: ["close", "send"],
	setup(e, { emit: t }) {
		let r = e, i = Ex(), a = A(() => r.kind === "quote"), o = A(() => a.value ? "quote" : "invoice"), s = A(() => r.invoice?.id ?? null), c = A(() => s.value === null ? 0 : i.attachmentsFor(o.value, s.value).length), u = A(() => s.value !== null && i.isUploading(o.value, s.value)), d = A(() => a.value ? y("rechnungswerk", "Angebot an Kunde senden") : y("rechnungswerk", "Rechnung an Kunde senden")), f = A(() => c.value === 1 ? a.value ? y("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu 1 weiterer Anhang.") : y("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu 1 weiterer Anhang.") : c.value > 1 ? a.value ? y("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : y("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : a.value ? y("rechnungswerk", "Das Angebot wird als PDF angehängt.") : y("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt.")), p = t, m = T(null), h = Tn({
			to: "",
			subject: "",
			body: ""
		}), g = T(null), _ = ["opening", "closing"], v = A(() => _.map((e) => ({
			slot: e,
			items: (r.snippets ?? []).filter((t) => t.slot === e)
		})).filter((e) => e.items.length > 0));
		function b() {
			let e = r.snippets?.find((e) => e.id === g.value);
			h.body = e ? e.content ?? "" : r.defaultBody;
		}
		let x = A(() => /\S+@\S+\.\S+/.test(h.to.trim()) && h.subject.trim() !== "");
		C(() => r.open, (e) => {
			if (!e) return;
			let t = r.invoice;
			h.to = t?.recipientEmail ?? "", h.subject = f5(t?.invoiceType ?? (a.value ? "quote" : "invoice"), t?.number), g.value = null, h.body = r.defaultBody, gn(() => m.value?.focus());
		}, { immediate: !0 });
		function ee() {
			x.value && p("send", {
				to: h.to.trim(),
				subject: h.subject.trim(),
				body: h.body
			});
		}
		return (t, r) => e.open ? (Y(), z(H(_r), {
			key: 0,
			name: d.value,
			onKeydown: r[5] ||= E((e) => H(Em)(e, () => t.$emit("close")), ["esc"]),
			onClose: r[6] ||= (e) => t.$emit("close")
		}, {
			default: j(() => [n("div", m5, [
				n("h2", null, W(d.value), 1),
				n("p", h5, W(f.value), 1),
				n("label", g5, [n("span", null, W(H(y)("rechnungswerk", "Empfänger-E-Mail")) + " *", 1), X(n("input", {
					ref_key: "toInput",
					ref: m,
					"onUpdate:modelValue": r[0] ||= (e) => h.to = e,
					class: "input",
					type: "email"
				}, null, 512), [[D, h.to]])]),
				n("label", _5, [n("span", null, W(H(y)("rechnungswerk", "Betreff")) + " *", 1), X(n("input", {
					"onUpdate:modelValue": r[1] ||= (e) => h.subject = e,
					class: "input",
					type: "text"
				}, null, 512), [[D, h.subject]])]),
				v.value.length > 0 ? (Y(), V("label", v5, [n("span", null, W(H(y)("rechnungswerk", "Aus Textbaustein einfügen")), 1), X(n("select", {
					"onUpdate:modelValue": r[2] ||= (e) => g.value = e,
					class: "input",
					onChange: b
				}, [n("option", y5, W(H(y)("rechnungswerk", "— Standardtext —")), 1), (Y(!0), V(P, null, l(v.value, (e) => (Y(), V("optgroup", {
					key: e.slot,
					label: H(y)("rechnungswerk", H(d2)[e.slot])
				}, [(Y(!0), V(P, null, l(e.items, (e) => (Y(), V("option", {
					key: e.id,
					value: e.id
				}, W(e.label), 9, x5))), 128))], 8, b5))), 128))], 544), [[S, g.value]])])) : q("", !0),
				n("label", S5, [n("span", null, W(H(y)("rechnungswerk", "Nachricht")), 1), X(n("textarea", {
					"onUpdate:modelValue": r[3] ||= (e) => h.body = e,
					class: "input",
					rows: "6"
				}, null, 512), [[D, h.body]])]),
				s.value === null ? q("", !0) : (Y(), V("div", C5, [n("span", w5, W(H(y)("rechnungswerk", "Anhänge für den Kundenversand")), 1), L(l5, {
					kind: o.value,
					documentId: s.value
				}, null, 8, ["kind", "documentId"])])),
				n("div", T5, [L(H(J), { onClick: r[4] ||= (e) => t.$emit("close") }, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(H(J), {
					variant: "primary",
					disabled: e.saving || !x.value || u.value,
					onClick: ee
				}, {
					icon: j(() => [L(b3, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Senden")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : q("", !0);
	}
}), [["__scopeId", "data-v-d64f6a00"]]), e7 = { class: "rw-form-row" }, t7 = { class: "rw-field" }, n7 = ["value", "disabled"], r7 = { value: "draft" }, i7 = { value: "commit" }, a7 = { value: "commit_send" }, o7 = { class: "rw-form-row" }, s7 = { class: "rw-field" }, c7 = ["value", "readonly"], l7 = { class: "rw-form-row" }, u7 = { class: "rw-field" }, d7 = ["value", "readonly"], f7 = { class: "rw-hint" }, p7 = { class: "rw-hint" }, m7 = /* @__PURE__ */ U({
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
		let r = e, i = t, a = A(() => [
			r.mode === "commit_send" ? y("rechnungswerk", "Zu jedem Termin wird die Rechnung ohne weitere Prüfung festgeschrieben und an den Kunden gesendet.") : y("rechnungswerk", "Zu jedem Termin wird die Rechnung ohne weitere Prüfung festgeschrieben."),
			y("rechnungswerk", "Sie erhält ihre endgültige Nummer und kann danach nur noch storniert werden."),
			...r.datev ? [y("rechnungswerk", "Sie wird automatisch an DATEV übergeben.")] : [],
			y("rechnungswerk", "Nachgeholte Termine bleiben Entwürfe.")
		].join(" "));
		return (t, o) => (Y(), V("div", null, [
			n("div", e7, [n("label", t7, [n("span", null, W(H(y)("rechnungswerk", "Zum Termin")), 1), n("select", {
				class: "rw-input",
				"data-test": "recurring-mode",
				value: e.mode,
				disabled: e.readonly,
				onChange: o[0] ||= (e) => function(e) {
					i("update:mode", e), e === "commit_send" && (r.mailSubject?.trim() || i("update:mailSubject", r.defaultSubject), r.mailBody?.trim() || i("update:mailBody", r.defaultBody));
				}(e.target.value)
			}, [
				n("option", r7, W(H(y)("rechnungswerk", "Nur Entwurf anlegen")), 1),
				n("option", i7, W(H(y)("rechnungswerk", "Rechnung festschreiben")), 1),
				n("option", a7, W(H(y)("rechnungswerk", "Rechnung festschreiben und an den Kunden senden")), 1)
			], 40, n7)])]),
			e.mode === "draft" ? (Y(), z(H(Q), {
				key: 0,
				type: "info",
				text: H(y)("rechnungswerk", "Zu jedem Termin entsteht automatisch ein Rechnungsentwurf. Eine Person prüft ihn und schreibt ihn fest.")
			}, null, 8, ["text"])) : (Y(), z(H(Q), {
				key: 1,
				type: "warning",
				text: a.value
			}, null, 8, ["text"])),
			e.mode === "commit_send" ? (Y(), V(P, { key: 2 }, [
				e.recipientEmail.trim() === "" ? (Y(), z(H(Q), {
					key: 0,
					type: "error",
					text: H(y)("rechnungswerk", "Zum automatischen Senden fehlt die E-Mail-Adresse des Empfängers.")
				}, null, 8, ["text"])) : q("", !0),
				n("div", o7, [n("label", s7, [n("span", null, W(H(y)("rechnungswerk", "Betreff der E-Mail")), 1), n("input", {
					class: "rw-input",
					type: "text",
					maxlength: "255",
					"data-test": "recurring-mail-subject",
					value: e.mailSubject ?? "",
					readonly: e.readonly,
					onInput: o[1] ||= (e) => i("update:mailSubject", e.target.value)
				}, null, 40, c7)])]),
				n("div", l7, [n("label", u7, [n("span", null, W(H(y)("rechnungswerk", "Nachricht")), 1), n("textarea", {
					class: "rw-input",
					rows: "6",
					maxlength: "10000",
					"data-test": "recurring-mail-body",
					value: e.mailBody ?? "",
					readonly: e.readonly,
					onInput: o[2] ||= (e) => i("update:mailBody", e.target.value)
				}, null, 40, d7)])]),
				n("p", f7, W(H(y)("rechnungswerk", "Bei einem verknüpften Kunden geht die E-Mail an die Adresse, die am Termin im Kundenstamm steht.")), 1),
				n("p", p7, W(H(y)("rechnungswerk", "Platzhalter wie im Zeitplan, dazu {placeholder}. Bleibt ein Feld leer, gilt der Wortlaut des Versanddialogs.", { placeholder: "{rechnungsnummer}" })), 1)
			], 64)) : q("", !0)
		]));
	}
}), h7 = (e) => _m(`/mandates?customerId=${encodeURIComponent(String(e))}`), g7 = async (e, t = "") => {
	let n = (e) => {
		let n = new URLSearchParams({
			...e,
			status: "active",
			limit: "500"
		});
		return t.trim() !== "" && n.set("q", t.trim()), _m(`/mandates?${n.toString()}`);
	};
	return (await Promise.all([...e === null ? [] : [n({ customerId: String(e) })], n({ withoutCustomer: "1" })])).flat().filter((e) => e.status === "active");
}, _7 = (e) => vm(`/mandates/${e}/revoke`, {}), v7 = { class: "rw-payment-method" }, y7 = {
	key: 0,
	class: "rw-payment-method__frozen"
}, b7 = { class: "rw-payment-method__status" }, x7 = { class: "rw-form-row" }, S7 = { class: "rw-field" }, C7 = ["value"], w7 = ["value"], T7 = {
	key: 0,
	class: "rw-field"
}, E7 = ["value"], e9 = { value: "" }, t9 = ["value"], n9 = {
	key: 0,
	class: "rw-field rw-payment-method__search"
}, r9 = {
	key: 1,
	class: "rw-hint rw-payment-method__warn"
}, i9 = {
	key: 2,
	class: "rw-hint rw-payment-method__warn"
}, a9 = {
	key: 3,
	class: "rw-hint"
}, o9 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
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
		let r = e, i = t, a = T([]), o = T(!1), s = T(!1), c = T(""), u = T(!1), d = !1, f = 0, p, m = A(() => C_() || r.method === "sepa_dd" ? [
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
				t = await g7(r.customerId, c.value);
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
			t !== void 0 && e[1] !== t[1] && (d = !0), _();
		}, { immediate: !0 }), C(c, (e) => {
			e.trim() !== "" && (u.value = !0), clearTimeout(p), p = setTimeout(_, 300);
		}), vt(() => clearTimeout(p)), (t, r) => {
			var d;
			return Y(), V("div", v7, [e.readonly ? (Y(), V("p", y7, [
				n("span", null, W(H(y)("rechnungswerk", "Zahlungsart")) + ": " + W(h(e.method)), 1),
				e.method === "sepa_dd" && e.directDebit ? (Y(), V(P, { key: 0 }, [r[4] ||= n("br", null, null, -1), B(" " + W(H(y)("rechnungswerk", "Mandat {reference}, Konto {iban}, Gläubiger-ID {creditor}", {
					reference: e.directDebit.mandateReference ?? "—",
					iban: e.directDebit.ibanMasked ?? "—",
					creditor: e.directDebit.creditorId ?? "—"
				})), 1)], 64)) : q("", !0),
				e.method === "sepa_dd" && e.directDebit?.status ? (Y(), V(P, { key: 1 }, [
					r[5] ||= n("br", null, null, -1),
					n("span", b7, W((d = e.directDebit.status) === "scheduled" ? y("rechnungswerk", "In einer offenen Sammeldatei eingeplant") : d === "submitted" ? y("rechnungswerk", "Bei der Bank eingereicht") : y("rechnungswerk", "Zurückgegeben (Rücklastschrift)")), 1),
					e.canRecordReturn && e.directDebit.status === "submitted" ? (Y(), z(H(J), {
						key: 0,
						class: "rw-return",
						variant: "tertiary",
						onClick: r[0] ||= (e) => i("recordReturn")
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Als Rücklastschrift erfassen")), 1)]),
						_: 1
					})) : q("", !0)
				], 64)) : q("", !0)
			])) : (Y(), V(P, { key: 1 }, [
				n("div", x7, [n("label", S7, [n("span", null, W(H(y)("rechnungswerk", "Zahlungsart")), 1), n("select", {
					class: "rw-input",
					value: e.method,
					onChange: r[1] ||= (e) => g(e.target.value)
				}, [(Y(!0), V(P, null, l(m.value, (e) => (Y(), V("option", {
					key: e,
					value: e
				}, W(h(e)), 9, w7))), 128))], 40, C7)]), e.method === "sepa_dd" ? (Y(), V("label", T7, [n("span", null, W(H(y)("rechnungswerk", "Mandat")), 1), n("select", {
					class: "rw-input",
					value: e.mandateId ?? "",
					onChange: r[2] ||= (e) => function(e) {
						i("update:mandateId", e === "" ? null : Number(e));
					}(e.target.value)
				}, [n("option", e9, W(H(y)("rechnungswerk", "— Mandat wählen —")), 1), (Y(!0), V(P, null, l(a.value, (e) => (Y(), V("option", {
					key: e.id,
					value: e.id
				}, W(function(e) {
					let t = e.scheme === "B2B" ? y("rechnungswerk", "Firmenlastschrift") : y("rechnungswerk", "Basislastschrift");
					return `${e.reference} · ${e.accountHolder} · ${e.ibanMasked} · ${t}`;
				}(e)), 9, t9))), 128))], 40, E7)])) : q("", !0)]),
				e.method === "sepa_dd" && (e.customerId === null || u.value || a.value.length >= H(500)) ? (Y(), V("label", n9, [n("span", null, W(H(y)("rechnungswerk", "Mandat suchen (Referenz oder Kontoinhaber)")), 1), X(n("input", {
					"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
					class: "rw-input",
					type: "search",
					maxlength: "70"
				}, null, 512), [[D, c.value]])])) : q("", !0),
				e.method === "sepa_dd" && s.value ? (Y(), V("p", r9, W(H(y)("rechnungswerk", "Die Mandate konnten nicht geladen werden. Die bisherige Auswahl bleibt erhalten.")), 1)) : e.method === "sepa_dd" && o.value && a.value.length === 0 ? (Y(), V("p", i9, W(H(y)("rechnungswerk", "Kein verwendbares Mandat für diesen Empfänger. Mandate kommen über die Schnittstelle herein.")), 1)) : q("", !0),
				e.method === "sepa_dd" ? (Y(), V("p", a9, W(H(y)("rechnungswerk", "Die Rechnung kündigt den Einzug an; eingezogen wird am Fälligkeitstag. Er muss mindestens {days} Tage nach dem Rechnungsdatum liegen.", { days: e.prenoticeDays })), 1)) : q("", !0)
			], 64))]);
		};
	}
}), [["__scopeId", "data-v-3131a6fc"]]), s9 = { class: "rw-field rw-return-field" }, c9 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "DebitReturnDialog",
	props: {
		open: { type: Boolean },
		number: {},
		sequenceType: {}
	},
	emits: ["close", "confirm"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = T("");
		C(() => r.open, (e) => {
			e && (a.value = "");
		});
		let o = A(() => {
			let e = y("rechnungswerk", "Die Lastschrift für Rechnung {number} ist zurückgekommen? Die Rechnung wird wieder fällig, ein erfasster Zahlungseingang wird zurückgenommen. Das Mandat wird nicht verändert.", { number: r.number ?? "" });
			return r.sequenceType === "OOFF" || r.sequenceType === "FNAL" ? e + " " + y("rechnungswerk", "Es war ein einmaliger oder letztmaliger Einzug: Ein erneuter Einzug ist nicht möglich, es bleiben eine Überweisung durch den Kunden oder der Storno.") : e;
		});
		return (t, r) => (Y(), z(f1, {
			open: e.open,
			name: H(y)("rechnungswerk", "Rücklastschrift erfassen"),
			message: o.value,
			confirmLabel: H(y)("rechnungswerk", "Erfassen"),
			onClose: r[1] ||= (e) => i("close"),
			onConfirm: r[2] ||= (e) => i("confirm", a.value)
		}, {
			default: j(() => [n("label", s9, [n("span", null, W(H(y)("rechnungswerk", "Grund (optional, z. B. Rückgabecode der Bank)")), 1), X(n("input", {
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
}), [["__scopeId", "data-v-c5195574"]]), l9 = (e = "") => _m("/direct-debits/due" + (e === "" ? "" : `?until=${encodeURIComponent(e)}`)), u9 = () => _m("/sepa-batches"), d9 = (e) => _m(`/sepa-batches/${e}`), f9 = (e, t) => vm("/sepa-batches", { data: {
	invoiceIds: e,
	scheme: t
} }), p9 = (e) => vm(`/sepa-batches/${e}/submit`, {}), m9 = (e) => vm(`/sepa-batches/${e}/discard`, {}), h9 = (e) => {
	let t = document.createElement("a");
	t.href = hm(`/sepa-batches/${e}/xml`), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, g9 = (e, t) => vm(`/invoices/${e}/debit-return`, { data: { reason: t.trim() === "" ? null : t.trim() } });
// src/utils/debitReturn.ts
async function _9(e, t, n) {
	let r = await g9(e, n), i = t ?? `#${e}`;
	return r.cancelled ? y("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist storniert; ein erfasster Zahlungseingang bleibt stehen.", { number: i }) : r.paymentCleared ? y("rechnungswerk", "Rücklastschrift für {number} erfasst; der Zahlungseingang ist zurückgenommen. Die Rechnung ist wieder fällig.", { number: i }) : y("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist wieder fällig.", { number: i });
}
// src/utils/sendNotice.ts
function v9(e, t, n) {
	return e ? n === 1 ? y("rechnungswerk", "Angebot mit 1 Anhang an {to} gesendet.", { to: t }) : n > 1 ? y("rechnungswerk", "Angebot mit {count} Anhängen an {to} gesendet.", {
		to: t,
		count: n
	}) : y("rechnungswerk", "Angebot an {to} gesendet.", { to: t }) : n === 1 ? y("rechnungswerk", "Rechnung mit 1 Anhang an {to} gesendet.", { to: t }) : n > 1 ? y("rechnungswerk", "Rechnung mit {count} Anhängen an {to} gesendet.", {
		to: t,
		count: n
	}) : y("rechnungswerk", "Rechnung an {to} gesendet.", { to: t });
}
var y9 = /* @__PURE__ */ new Set([
	"",
	"send_failed",
	"unknown"
]);
function b9(e, t = Date.now()) {
	return e.status !== "committed" || e.invoiceType === "quote" || !e.hasUploadMail ? !1 : e.datevStatus === "sending" ? function(e, t) {
		let n = e ? Date.parse(e) : NaN;
		return Number.isNaN(n) || t - n > 12e5;
	}(e.datevStatusAt ?? null, t) : y9.has(e.datevStatus ?? "");
}
// src/api/audit.ts
var x9 = (e, t) => _m(`/audit/documents/${e}?type=${encodeURIComponent(t)}`), S9 = (e, t, n) => _m(`/audit?number=${encodeURIComponent(e)}&limit=${t}&offset=${n}`);
// src/utils/auditLabels.ts
function C9(e) {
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
		case "convert": return y("rechnungswerk", "In Rechnung oder Auftrag übernommen");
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
function w9(e) {
	let t = e.userDisplayName ?? y("rechnungswerk", "System");
	if (e.apiKeyId === null) return t;
	let n = e.apiKeyName ?? `#${e.apiKeyId}`;
	return y("rechnungswerk", "{person} über API-Schlüssel „{key}“", {
		person: t,
		key: n
	}, void 0, { escape: !1 });
}
function T9(e) {
	return e.documentNumber ? e.documentNumber : e.documentType === "recurring" ? y("rechnungswerk", "Serie {id}", { id: e.documentId }) : e.documentType === "recurring_template" ? y("rechnungswerk", "Serienvorlage {id}", { id: e.documentId }) : e.documentType === "order" ? y("rechnungswerk", "Auftrag {id}", { id: e.documentId }) : e.documentType === "quote" ? y("rechnungswerk", "Angebotsentwurf {id}", { id: e.documentId }) : y("rechnungswerk", "Rechnungsentwurf {id}", { id: e.documentId });
}
function E9(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(fe(), {
		dateStyle: "short",
		timeStyle: "short"
	});
}
// src/components/AuditTrail.vue?vue&type=script&setup=true&lang.ts
var eS = { class: "rw-audit-trail" }, tS = {
	key: 1,
	class: "rw-hint"
}, nS = {
	key: 2,
	class: "rw-audit-trail__list"
}, rS = { class: "rw-audit-trail__time" }, iS = { class: "rw-audit-trail__action" }, aS = { class: "rw-muted" }, oS = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "AuditTrail",
	props: {
		documentId: {},
		documentType: {},
		refreshKey: {}
	},
	setup(e) {
		let t = e, r = T([]), i = T(!1), a = T(""), o = 0;
		return C(() => [
			t.documentId,
			t.documentType,
			t.refreshKey
		], async function() {
			let e = ++o;
			a.value = "";
			try {
				let n = await x9(t.documentId, t.documentType);
				e === o && (r.value = n);
			} catch {
				e === o && (a.value = y("rechnungswerk", "Der Verlauf konnte nicht geladen werden."));
			} finally {
				e === o && (i.value = !0);
			}
		}, { immediate: !0 }), (e, t) => (Y(), V("div", eS, [a.value ? (Y(), z(H(Q), {
			key: 0,
			type: "error",
			text: a.value
		}, null, 8, ["text"])) : i.value && r.value.length === 0 ? (Y(), V("p", tS, W(H(y)("rechnungswerk", "Noch keine Einträge. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1)) : (Y(), V("ul", nS, [(Y(!0), V(P, null, l(r.value, (e) => (Y(), V("li", {
			key: e.id,
			class: "rw-audit-trail__item"
		}, [
			n("span", rS, W(H(E9)(e.createdAt)), 1),
			n("span", iS, W(H(C9)(e.action)), 1),
			n("span", aS, W(H(w9)(e)), 1)
		]))), 128))]))]));
	}
}), [["__scopeId", "data-v-841678e1"]]), sS = () => _m("/quotes"), cS = (e) => _m(`/quotes/${e}`), lS = (e) => vm("/quotes", { data: e }), uS = (e, t) => ym(`/quotes/${e}`, { data: t }), dS = (e) => xm(`/quotes/${e}`), fS = (e) => vm(`/quotes/${e}/commit`, {}), pS = (e) => vm(`/quotes/${e}/accept`, {}), mS = (e) => vm(`/quotes/${e}/reject`, {}), hS = (e) => vm(`/quotes/${e}/convert`, {}), gS = (e) => vm(`/quotes/${e}/revise`, {}), _S = (e) => hm(`/quotes/${e}/pdf`), vS = (e) => hm(`/quotes/${e}/preview`) + "?t=" + Date.now(), yS = (e) => {
	let t = document.createElement("a");
	t.href = _S(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, bS = (e, t) => vm(`/quotes/${e}/send`, t), xS = Ci("quote", () => {
	let e = T([]), t = T(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await sS();
		} finally {
			t.value = !1;
		}
	}
	return {
		quotes: e,
		loading: t,
		fetchAll: n,
		get: (e) => cS(e),
		create: async function(e) {
			let t = await lS(e);
			return await n(), t;
		},
		update: async function(e, t) {
			let r = await uS(e, t);
			return await n(), r;
		},
		remove: async function(t) {
			await dS(t), e.value = e.value.filter((e) => e.id !== t);
		},
		commit: async function(e) {
			let t = await fS(e);
			return await n(), t;
		},
		accept: async function(e) {
			let t = await pS(e);
			return await n(), t;
		},
		reject: async function(e) {
			let t = await mS(e);
			return await n(), t;
		},
		convert: async function(e) {
			let t = await hS(e);
			return await n(), t;
		},
		revise: async function(e) {
			let t = await gS(e);
			return await n(), t;
		}
	};
}), SS = (e = {}) => {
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
	return _m(`/recurring${t.size > 0 ? `?${t.toString()}` : ""}`);
}, CS = (e) => _m(`/recurring/${e}`), wS = (e, t) => vm("/recurring", { data: e }, t ? { headers: { "Idempotency-Key": t } } : void 0), TS = (e, t) => ym(`/recurring/${e}`, { data: t }), ES = (e) => xm(`/recurring/${e}`), eC = (e) => vm(`/recurring/${e}/pause`, {}), tC = (e, t) => vm(`/recurring/${e}/resume`, { data: { catchUp: t } }), nC = (e) => vm(`/recurring/${e}/end`, {}), rC = (e) => _m(`/recurring/${e}/preview`), iC = (e, t = {}) => {
	let n = new URLSearchParams();
	for (let e of ["limit", "offset"]) {
		let r = t[e];
		r != null && n.set(e, String(r));
	}
	return _m(`/recurring/${e}/runs${n.size > 0 ? `?${n.toString()}` : ""}`);
}, aC = Ci("recurring", () => {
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
					let e = await SS({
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
		get: (e) => CS(e),
		create: async function(e) {
			let t = await wS(e);
			return n(t), t;
		},
		update: async function(e, t) {
			let r = await TS(e, t);
			return n(r), r;
		},
		remove: async function(t) {
			await ES(t), e.value = e.value.filter((e) => e.id !== t);
		},
		pause: async function(e) {
			let t = await eC(e);
			return n(t), t;
		},
		resume: async function(e, t) {
			let r = await tC(e, t);
			return n(r), r;
		},
		end: async function(e) {
			let t = await nC(e);
			return n(t), t;
		},
		preview: (e) => rC(e),
		runs: (e, t = {}) => iC(e, t)
	};
}), oC = () => _m("/products"), sC = (e) => vm("/products", { data: e }), cC = (e, t) => ym(`/products/${e}`, { data: t }), lC = (e) => xm(`/products/${e}`), uC = Ci("product", () => {
	let e = T([]), t = T(!1);
	return {
		products: e,
		loading: t,
		fetchAll: async function() {
			t.value = !0;
			try {
				e.value = await oC();
			} finally {
				t.value = !1;
			}
		},
		create: async function(t) {
			let n = await sC(t);
			return e.value.push(n), e.value.sort((e, t) => e.name.localeCompare(t.name)), n;
		},
		update: async function(t, n) {
			let r = await cC(t, n), i = e.value.findIndex((e) => e.id === t);
			return i >= 0 && (e.value[i] = r), e.value.sort((e, t) => e.name.localeCompare(t.name)), r;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await lC(t);
			} catch (t) {
				throw r && n >= 0 && e.value.splice(n, 0, r), t;
			}
		}
	};
}), dC = () => _m("/text-snippets"), fC = (e) => vm("/text-snippets", { data: e }), pC = (e, t) => ym(`/text-snippets/${e}`, { data: t }), mC = (e) => xm(`/text-snippets/${e}`);
// src/stores/textSnippetStore.ts
function hC(e) {
	e.sort((e, t) => e.docType.localeCompare(t.docType) || e.slot.localeCompare(t.slot) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
}
var gC = Ci("textSnippet", () => {
	let e = T([]), t = T(!1), n = T(!1);
	async function r() {
		t.value = !0;
		try {
			e.value = await dC(), n.value = !0;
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
			let n = await fC(t);
			return e.value.push(n), i(n), hC(e.value), n;
		},
		update: async function(t, n) {
			let r = await pC(t, n), a = e.value.findIndex((e) => e.id === t);
			return a >= 0 && (e.value[a] = r), i(r), hC(e.value), r;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await mC(t);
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
}), _C = () => _m("/orders"), vC = (e) => _m(`/orders/${e}`), yC = (e) => vm("/orders", { data: e }), bC = (e, t) => ym(`/orders/${e}`, { data: t }), xC = (e) => xm(`/orders/${e}`), SC = (e) => vm(`/orders/${e}/final`, {}), CC = (e, t) => vm(`/orders/${e}/advances`, { data: t }), wC = () => _m("/me/contact"), TC = (e) => bm("/me/contact", { data: e });
// src/utils/recurring.ts
function EC(e, t, n, r = null, i = !1) {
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
function ew(e) {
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
function tw(e) {
	return e ? new Intl.DateTimeFormat(fe(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		timeZone: "UTC"
	}).format(/* @__PURE__ */ new Date(e + "T00:00:00Z")) : "—";
}
function nw(e) {
	return new Intl.DateTimeFormat(fe(), {
		dateStyle: "short",
		timeStyle: "short"
	}).format(/* @__PURE__ */ new Date(e * 1e3));
}
// src/views/InvoiceEditorView.vue?vue&type=script&setup=true&lang.ts
var rw = { class: "rw-view rw-view--narrow" }, iw = { class: "rw-editor-head" }, aw = {
	key: 0,
	class: "rw-status-group"
}, ow = { class: "rw-status-tag" }, sw = {
	key: 0,
	class: "rw-pill"
}, cw = {
	key: 1,
	class: "rw-pill"
}, lw = {
	key: 2,
	class: "rw-pill"
}, uw = ["title"], dw = {
	key: 12,
	class: "rw-section"
}, fw = {
	key: 0,
	class: "rw-form-row"
}, pw = { class: "rw-field" }, mw = ["readonly", "placeholder"], hw = { class: "rw-form-row" }, gw = {
	key: 0,
	class: "rw-field invoice-no"
}, _w = ["value"], vw = { class: "rw-field" }, yw = ["readonly"], bw = { class: "rw-field" }, xw = ["readonly"], Sw = { class: "rw-hint" }, Cw = ["open"], ww = { class: "rw-form-row" }, Tw = { class: "rw-field" }, Ew = ["readonly"], eT = { class: "rw-field" }, tT = ["readonly"], nT = {
	key: 0,
	class: "rw-field"
}, rT = ["readonly", "placeholder"], iT = {
	key: 1,
	class: "rw-field",
	"aria-hidden": "true"
}, aT = { class: "rw-form-row" }, oT = { class: "rw-field" }, sT = ["readonly"], cT = { class: "rw-field" }, lT = ["readonly"], uT = {
	key: 13,
	class: "rw-section rw-recurring-schedule"
}, dT = { class: "rw-form-row" }, fT = { class: "rw-field" }, pT = ["readonly"], mT = { class: "rw-form-row" }, hT = { class: "rw-field" }, gT = ["disabled"], _T = { value: 1 }, vT = { value: 3 }, yT = { value: 6 }, bT = { value: 12 }, xT = { class: "rw-field" }, ST = ["readonly", "disabled"], CT = { class: "rw-field" }, wT = ["readonly", "disabled"], TT = { class: "rw-form-row" }, ET = { class: "rw-field" }, eE = ["disabled"], tE = { value: "advance" }, nE = { value: "arrears" }, rE = { class: "rw-field" }, iE = ["disabled"], aE = { value: "calendar" }, oE = { value: "from_run" }, sE = { class: "rw-field" }, cE = ["disabled"], lE = { value: "none" }, uE = { value: "count" }, dE = { value: "date" }, fE = {
	key: 0,
	class: "rw-form-row"
}, pE = { class: "rw-field" }, mE = ["readonly"], hE = {
	key: 1,
	class: "rw-form-row"
}, gE = { class: "rw-field" }, _E = ["readonly"], vE = { class: "rw-hint" }, yE = {
	key: 3,
	class: "rw-recurring-preview"
}, bE = {
	key: 4,
	class: "rw-hint"
}, xE = {
	key: 14,
	class: "rw-section"
}, SE = {
	key: 15,
	class: "rw-section"
}, CE = {
	key: 1,
	class: "rw-hint"
}, wE = {
	key: 2,
	class: "rw-table-wrap"
}, TE = { class: "rw-table" }, EE = { class: "num" }, eD = { "data-test": "recurring-run-status" }, tD = { key: 1 }, nD = { class: "num" }, rD = { class: "rw-section" }, iD = {
	key: 0,
	class: "rw-form-row"
}, aD = { class: "rw-field" }, oD = { class: "rw-hint" }, sD = { class: "rw-form-row" }, cD = { class: "rw-field" }, lD = ["readonly"], uD = ["value"], dD = { class: "rw-field" }, fD = ["readonly"], pD = { class: "rw-form-row" }, mD = { class: "rw-field" }, hD = ["readonly"], gD = { class: "rw-hint" }, _D = { class: "rw-form-row" }, vD = { class: "rw-field" }, yD = ["readonly"], bD = { class: "rw-field rw-field--narrow" }, xD = ["readonly"], SD = { class: "rw-field" }, CD = ["readonly"], wD = { class: "rw-field rw-field--country" }, TD = { class: "rw-form-row" }, ED = { class: "rw-field" }, eO = ["readonly"], tO = { class: "rw-field" }, nO = ["readonly"], rO = { class: "rw-field" }, iO = ["readonly"], aO = { class: "rw-form-row" }, oO = { class: "rw-field" }, sO = ["readonly"], cO = { class: "rw-field" }, lO = ["readonly"], uO = { class: "rw-section" }, dO = { class: "rw-form-row" }, fO = { class: "rw-field" }, pO = ["readonly"], mO = { class: "rw-field" }, hO = ["readonly"], gO = { class: "rw-field" }, _O = ["readonly"], vO = { class: "rw-hint" }, yO = { class: "rw-section" }, bO = { class: "rw-section-head" }, xO = { class: "rw-field" }, SO = ["readonly", "placeholder"], CO = { class: "rw-section" }, wO = {
	key: 16,
	class: "rw-section",
	"data-test": "deductions"
}, TO = { class: "rw-hint" }, EO = {
	key: 0,
	class: "rw-table-wrap"
}, ek = { class: "rw-table" }, tk = {
	key: 0,
	class: "num"
}, nk = { class: "num" }, rk = {
	key: 0,
	class: "num"
}, ik = { class: "num" }, ak = { class: "rw-section" }, ok = { class: "rw-taxsums" }, sk = { class: "rw-taxsums__fields" }, ck = { class: "rw-form-row" }, lk = { class: "rw-field" }, uk = ["disabled"], dk = { value: "" }, fk = { value: "reverse_charge" }, pk = { value: "intra_community" }, mk = { value: "export" }, hk = { value: "exempt_domestic" }, gk = {
	key: 0,
	class: "rw-form-row"
}, _k = { class: "rw-field" }, vk = ["disabled"], yk = {
	key: 2,
	class: "rw-form-row"
}, bk = { class: "rw-field" }, xk = ["readonly", "placeholder"], Sk = { class: "rw-totals" }, Ck = { class: "rw-kpi-card" }, wk = { class: "rw-kpi-row" }, Tk = {
	key: 0,
	class: "rw-kpi-row"
}, Ek = {
	key: 1,
	class: "rw-kpi-row rw-kpi-row--muted"
}, eA = { class: "rw-kpi-row rw-kpi-row--grand" }, tA = {
	key: 17,
	class: "rw-section"
}, nA = { class: "rw-form-row" }, rA = { class: "rw-field payterm-days" }, iA = ["readonly"], aA = {
	key: 0,
	class: "rw-field"
}, oA = ["value"], sA = {
	key: 1,
	class: "rw-field"
}, cA = ["readonly", "placeholder"], lA = {
	key: 18,
	class: "rw-section"
}, uA = { class: "rw-form-row" }, dA = { class: "rw-field payterm-days" }, fA = ["readonly"], pA = { class: "rw-field rw-checkbox-field" }, mA = { class: "rw-checkbox-row" }, hA = ["disabled"], gA = { class: "rw-hint" }, _A = { class: "rw-section" }, vA = { class: "rw-section-head" }, yA = { class: "rw-field" }, bA = ["readonly", "placeholder"], xA = {
	key: 19,
	class: "rw-section"
}, SA = [
	"onUpdate:modelValue",
	"readonly",
	"aria-label"
], CA = { class: "rw-hint" }, wA = {
	key: 20,
	class: "rw-section"
}, TA = { class: "rw-hint" }, EA = {
	key: 2,
	class: "rw-hint"
}, ej = {
	key: 21,
	class: "rw-section"
}, tj = { class: "rw-action-bar" }, nj = { class: "rw-field rw-order-title" }, rj = { class: "rw-resume-choice" }, ij = ["src", "title"], aj = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "InvoiceEditorView",
	props: { id: {} },
	setup(e) {
		let t = e, r = gs(), i = hs(), a = a2(), o = xS(), s = aC(), c = uC(), u = w2(), d = gC(), p = A(() => typeof r.name == "string" && r.name.startsWith("quote")), g = A(() => typeof r.name == "string" && r.name.startsWith("recurring")), _ = A(() => typeof r.name == "string" && r.name.startsWith("order")), v = A(() => p.value ? o : a), b = A(() => p.value ? "quote" : "invoice"), x = A(() => d.forSlot(b.value, "opening")), ee = A(() => d.forSlot(b.value, "closing")), te = A(() => [...x.value, ...ee.value]), ne = A(() => _.value ? "orders" : g.value ? "recurring" : p.value ? "quotes" : "invoices"), re = A(() => g.value ? "recurring-detail" : p.value ? "quote-detail" : "invoice-detail"), w = T(null), E = T(null), ie = T([]), ae = T([]), oe = T(!1), se = T([]), ce = T(null), le = T(""), ue = () => ({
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
		}), O = Tn(ue()), de = T(!1), fe = T(0);
		C(w, () => {
			fe.value++;
		});
		let pe = A(() => w.value?.billingKind === "partial"), me = A(() => !g.value && w.value?.billingKind === "final"), he = A(() => pe.value || me.value), _e = A(() => me.value ? w.value?.items.filter((e) => e.advanceInvoiceId != null) ?? [] : []), k = T([]), ve = A(() => _.value || pe.value), ye = A(() => {
			let e = g.value ? null : w.value;
			return e !== null && (e.status !== "draft" || he.value || _.value && e.invoices?.some((e) => e.status !== "cancelled") === !0) ? e.smallBusiness === !0 : u.settings?.smallBusiness ?? !1;
		}), be = T(""), xe = T([bb()]), Ce = T([]), Te = T(""), Ee = T(""), M = T(!1), et = T(!1), tt = T(!1), nt = T(!1), rt = T(!1), it = T(""), N = T(null), ot = S_(), st = T(!1), ct = null, lt = null, F = T(!1), ut = T([]), dt = () => ({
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
		}), I = Tn(dt()), ft = [
			"reverse_charge",
			"intra_community",
			"export",
			"exempt_domestic"
		], pt = A(() => ye.value || ft.includes(I.specialTaxCase));
		C(() => I.specialTaxCase, (e) => {
			if (e === "exempt_domestic" && I.taxExemptionReason.trim() === "") {
				let e = (u.settings?.exemptDomesticReasonDefault ?? "").trim();
				e !== "" && (I.taxExemptionReason = e);
			}
		});
		let mt = A(() => {
			let e = Number.parseInt(String(I.paymentTermDays), 10);
			if (Number.isNaN(e)) return "";
			let t = (e) => /* @__PURE__ */ new Date(`${e}T12:00:00`);
			if (w.value?.dueDate) return t(w.value.dueDate).toLocaleDateString();
			let n = w.value?.issueDate ? t(w.value.issueDate) : /* @__PURE__ */ new Date();
			return n.setDate(n.getDate() + e), n.toLocaleDateString();
		}), ht = A(() => ot.info?.canEdit === !0), gt = A(() => g.value && !T_()), _t = A(() => ae.value.length > 0), yt = A(() => _.value && !t.id && !E_()), bt = A(() => pe.value && w.value?.status === "draft" && !E_()), R = A(() => _.value ? !ht.value || yt.value : g.value ? !ht.value || gt.value || E.value?.status === "ended" : w.value !== null && w.value.status !== "draft"), St = A(() => !R.value && I.paymentMethod === "sepa_dd" && ut.value.includes("PAYMENT_TERM_BELOW_PRENOTICE")), Ct = {
			draft: T0,
			committed: Cf,
			cancelled: rv
		}, wt = {
			pending: pv,
			confirmed: cv,
			unknown: vv,
			failed: rv,
			send_failed: Cv,
			sending: vv
		}, Tt = (e) => Ct[e] ?? T0, Et = (e) => wt[e] ?? vv, en = A(() => g.value && E.value ? {
			active: y("rechnungswerk", "Aktiv"),
			paused: y("rechnungswerk", "Angehalten"),
			ended: y("rechnungswerk", "Beendet")
		}[E.value.status] : w.value ? p.value && w.value.quoteStatus ? y("rechnungswerk", m2[w.value.quoteStatus] ?? w.value.status) : y("rechnungswerk", f2[w.value.status]) : ""), tn = A(() => w.value ? y("rechnungswerk", p2[w.value.invoiceType]) : ""), nn = A(() => {
			let e = {
				pending: y("rechnungswerk", "DATEV: gesendet"),
				confirmed: y("rechnungswerk", "DATEV: bestätigt"),
				failed: y("rechnungswerk", "DATEV: abgelehnt"),
				unknown: y("rechnungswerk", "DATEV: Antwort prüfen"),
				send_failed: y("rechnungswerk", "DATEV: nicht gesendet"),
				sending: y("rechnungswerk", "DATEV: Versand unklar")
			}, t = w.value?.datevStatus;
			return t ? e[t] ?? "" : "";
		}), rn = T(Date.now()), an = window.setInterval(() => {
			rn.value = Date.now();
		}, 3e4), on = A(() => w.value ? b9({
			status: w.value.status,
			invoiceType: w.value.invoiceType,
			datevStatus: w.value.datevStatus,
			datevStatusAt: w.value.datevStatusAt,
			hasUploadMail: !!(u.settings?.datevUploadMail ?? "").trim()
		}, rn.value) : !1), sn = A(() => w.value ? w.value.relatedNumber ? y("rechnungswerk", "{type} zu Rechnung {number}", {
			type: tn.value,
			number: w.value.relatedNumber
		}) : tn.value : ""), cn = A(() => {
			let e = u.settings;
			return !p.value && !g.value && !_.value && !!e && !e.vatId?.trim() && !e.registerNumber?.trim();
		}), ln = A(() => !!u.settings?.datevAutoSend && !!u.settings.datevUploadMail), un = A(() => {
			if (p.value) return y("rechnungswerk", "Das Angebot erhält seine endgültige Nummer und ist danach unveränderbar.");
			let e = y("rechnungswerk", "Die Rechnung erhält ihre endgültige Nummer und kann danach nur noch storniert werden.");
			return ln.value ? e + " " + y("rechnungswerk", "Sie wird automatisch an DATEV übergeben.") : e;
		});
		function dn(e, t) {
			return [e.trim() === "" ? p.value ? "Guten Tag,\n\nanbei erhalten Sie unser Angebot als PDF." : "Guten Tag,\n\nanbei erhalten Sie Ihre Rechnung als E-Rechnung (ZUGFeRD-PDF)." : e.trim(), t.trim()].filter((e) => e !== "").join("\n\n");
		}
		let fn = A(() => dn(w.value?.greeting ?? d.defaultContent(b.value, "opening"), w.value?.extraText ?? d.defaultContent(b.value, "closing"))), pn = T(null), mn = A(() => pn.value?.openFailure === "commit_failed" ? y("rechnungswerk", "Das automatische Festschreiben ist gescheitert. Schreibe die Rechnung von Hand fest; falls etwas fehlt, siehst du dabei den Grund.") : pn.value?.errorCode === "RECURRING_SEND_UNCLEAR" ? y("rechnungswerk", "Der automatische Versand brach ab. Ob die E-Mail hinausging, ist unklar. Bitte prüfe das, bevor du die Rechnung erneut sendest.") : y("rechnungswerk", "Diese Rechnung wurde nicht automatisch an den Kunden gesendet. Bitte sende sie von Hand.")), hn = A(() => _.value ? be.value.trim() || y("rechnungswerk", "Neuer Auftrag") : g.value ? E.value?.name?.trim() || le.value.trim() || y("rechnungswerk", "Neue Serie") : w.value ? w.value.number ?? y("rechnungswerk", "Entwurf") : p.value ? y("rechnungswerk", "Neues Angebot") : y("rechnungswerk", "Neue Rechnung")), gn = A(() => {
			if (I.roundingAdjustmentCents === "") return 0;
			let e = Number(I.roundingAdjustmentCents), t = Math.round(e * 100);
			return Number.isSafeInteger(t) ? t : 0;
		}), _n = A(() => Math.abs(gn.value) > 99), yn = A(() => wb([...xe.value.map((e) => ({
			taxRateBp: e.taxRateBp,
			lineTotalCents: Cb(e.quantity, C1(e.priceInput))
		})), ..._e.value], pt.value, gn.value)), U = A(() => me.value && w.value?.status === "draft" && (yn.value.subtotalCents < 0 || yn.value.totalCents < 0)), xn = A(() => yn.value.subtotalCents >= 0 && yn.value.totalCents >= yn.value.roundingAdjustmentCents), Sn = A(() => yn.value.taxBreakdown.reduce((e, t) => e + t.taxCents, 0)), G = 0;
		vr(async () => {
			let e = ++G;
			try {
				if (await Promise.all([
					c.fetchAll(),
					u.fetch(),
					d.ensureLoaded()
				]), e !== G) return;
				t.id ? await rr(Number(t.id), e) : await nr(e);
			} catch (e) {
				wi(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}), C(() => [r.name, t.id], async ([, e]) => {
			let t = ++G;
			try {
				if (!e) Cn(), await nr(t);
				else {
					let n = g.value ? E.value?.id : w.value?.id, r = w.value !== null && (w.value.invoiceType === "quote" !== p.value || w.value.invoiceType === "order" !== _.value || g.value && w.value.invoiceType !== "recurring_template" || !g.value && w.value.invoiceType === "recurring_template");
					(n !== Number(e) || r) && (Cn(), await rr(Number(e), t));
				}
			} catch (e) {
				wi(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function Cn() {
			k.value = [], w.value = null, E.value = null, ie.value = [], oe.value = !1, ae.value = [], se.value = [], ce.value = null, le.value = "", be.value = "", Object.assign(O, ue()), de.value = !1, lt = null, xe.value = [bb()], Ce.value = [], Te.value = "", Ee.value = "", nt.value = !1, rt.value = !1, it.value = "", N.value = null, st.value = !1, Object.assign(I, dt()), ct = null, F.value = !1, ut.value = [], pn.value = null;
		}
		function wn(e) {
			I.customerId = e.customerId ?? null, I.recipientName = e.recipientName ?? "", I.recipientEmail = e.recipientEmail ?? "", I.recipientAddressAddition = e.recipientAddressAddition ?? "", I.recipientAddress = e.recipientAddress ?? "", I.recipientPostalCode = e.recipientPostalCode ?? "", I.recipientCity = e.recipientCity ?? "", I.recipientCountry = e.recipientCountry ?? "DE", I.recipientVatId = e.recipientVatId ?? "", I.supplierNumber = e.supplierNumber ?? "", I.recipientCustomerNumber = e.recipientCustomerNumber ?? "", I.recipientContactId = e.recipientContactId ?? "", I.recipientContactPerson = e.recipientContactPerson ?? "", I.recipientPhone = e.recipientPhone ?? "", I.sellerContactPerson = e.sellerContactPerson ?? "", I.sellerContactPhone = e.sellerContactPhone ?? "", I.sellerContactEmail = e.sellerContactEmail ?? "", I.performancePeriodStart = e.performancePeriodStart ?? e.performanceDate ?? "", I.performancePeriodEnd = e.performancePeriodEnd ?? "", I.referenceNumber = e.referenceNumber ?? "", I.orderNumber = e.orderNumber ?? "", I.buyerReference = e.buyerReference ?? "", I.contractNumber = e.contractNumber ?? "", I.projectReference = e.projectReference ?? "", st.value = [
				I.referenceNumber,
				I.orderNumber,
				p.value ? "" : I.buyerReference,
				I.contractNumber,
				I.projectReference
			].some((e) => e.trim() !== ""), Ce.value = [...e.notes ?? []], I.specialTaxCase = e.specialTaxCase ?? "", I.taxExemptionReason = e.taxExemptionReason ?? "", I.greeting = e.greeting ?? "", I.extraText = e.extraText ?? "", I.paymentTermDays = e.paymentTermDays ?? "", I.paymentMethod = e.paymentMethod ?? "transfer", I.mandateId = e.mandateId ?? null, I.roundingAdjustmentCents = e.roundingAdjustmentCents ? (e.roundingAdjustmentCents / 100).toFixed(2) : "", I.discountTerms = e.discountTerms ?? "", I.validUntil = e.validUntil ?? "", be.value = e.orderTitle ?? "", I.offerFreeform = e.offerFreeform ?? !1;
			let t = e.invoiceType === "cancellation" ? e.items : e.items.filter((e) => e.advanceInvoiceId == null);
			xe.value = t.length > 0 ? t.map(xb) : [bb()];
		}
		function En(e = "") {
			Object.assign(O, ue(), {
				startDate: e,
				anchorDay: e ? Number(e.slice(-2)) : 1
			});
		}
		function tr() {
			if (R.value || !/^\d{4}-\d{2}-\d{2}$/.test(O.startDate)) return;
			let [e, t, n] = O.startDate.split("-").map(Number), r = new Date(Date.UTC(e, t, 0)).getUTCDate();
			n !== Math.min(O.anchorDay, r) && (O.anchorDay = Math.min(n, r));
		}
		async function nr(e = G) {
			let t = u.settings;
			g.value && En(t?.today ?? ""), I.greeting = d.defaultContent(b.value, "opening"), I.extraText = d.defaultContent(b.value, "closing"), I.paymentTermDays = p.value ? "" : t?.defaultPaymentTermDays ?? "";
			let n = null;
			if (g.value && typeof r.query.fromInvoiceId == "string") {
				let t = Number(r.query.fromInvoiceId);
				if (Number.isInteger(t) && t > 0) {
					if (n = await a.get(t), e !== G) return;
					ce.value = t, wn(n);
				}
			}
			if (!n) {
				let n = {
					person: "",
					phone: "",
					email: ""
				};
				try {
					n = await wC();
				} catch {}
				if (e !== G) return;
				I.sellerContactPerson = n.person || (t?.contactPerson ?? ""), I.sellerContactPhone = n.phone || (t?.contactPhone ?? ""), I.sellerContactEmail = n.email || (t?.contactEmail ?? "");
			}
			hr();
		}
		async function rr(e, t = G) {
			let n = null, r;
			if (g.value) {
				n = await s.get(e);
				let [i, a] = await Promise.all([s.preview(e), s.runs(e).catch(() => null)]);
				if (t !== G) return;
				r = n.template, ie.value = i.periods ?? [], ae.value = a ?? [], oe.value = a === null, se.value = n.unknownPlaceholders ?? [];
			} else r = _.value ? await vC(e) : await v.value.get(e), sr(r, t);
			t === G && (k.value = [], ir(r, t), E.value = n, w.value = r, ce.value = null, n ? (le.value = n.name, Object.assign(O, ew(n))) : (le.value = "", Object.assign(O, ue())), wn(r), hr());
		}
		async function ir(e, t) {
			if (e.billingKind !== "final" || e.status !== "draft" || e.orderId == null) return;
			let n = await vC(e.orderId).catch(() => null);
			n !== null && t === G && (k.value = n.invoices.filter((e) => e.billingKind === "partial" && (e.status === "draft" || e.status === "committed" && e.paymentStatus !== "paid")).map((e) => e.number ?? y("rechnungswerk", "(Entwurf)")));
		}
		function ar() {
			Ce.value.push("");
		}
		let or = 0;
		async function sr(e, t) {
			if (!(p.value || e.recurringId == null)) try {
				let n = ++or, r = await s.runs(e.recurringId);
				t === G && n === or && (pn.value = r.find((t) => t.invoiceId === e.id && t.openFailure !== null) ?? null);
			} catch {}
		}
		async function cr(e) {
			try {
				let t = await s.runs(e);
				e === (E.value?.id ?? null) && (ae.value = t, oe.value = !1);
			} catch {}
		}
		function lr(e) {
			I.customerId = e.id, I.recipientName = e.name, I.recipientContactId = "", I.recipientEmail = e.email ?? "", I.recipientAddressAddition = e.addressAddition ?? "", I.recipientAddress = e.address ?? "", I.recipientPostalCode = e.postalCode ?? "", I.recipientCity = e.city ?? "", I.recipientCountry = e.country ?? "DE", I.recipientVatId = e.vatId ?? "", I.supplierNumber = e.supplierNumber ?? "", I.recipientCustomerNumber = e.customerNumber ?? "", I.recipientContactPerson = e.contactPerson ?? "", I.recipientPhone = e.phone ?? "", e.defaultPaymentTermDays != null && (I.paymentTermDays = e.defaultPaymentTermDays);
		}
		function ur(e) {
			I.customerId = null, I.recipientName = e.name, I.recipientEmail = e.email, e.phone && (I.recipientPhone = e.phone), I.recipientAddressAddition = "", I.supplierNumber = "", I.recipientCustomerNumber = "", I.recipientAddress = e.address, I.recipientPostalCode = e.postalCode, I.recipientCity = e.city, e.country && (I.recipientCountry = e.country);
		}
		function dr() {
			let e = I.performancePeriodStart, t = I.performancePeriodEnd, n = e && t ? {
				performanceDate: "",
				performancePeriodStart: e,
				performancePeriodEnd: t
			} : {
				performanceDate: e || t || "",
				performancePeriodStart: "",
				performancePeriodEnd: ""
			}, r = {
				...I,
				...n,
				paymentTermDays: I.paymentTermDays === "" ? null : Number(I.paymentTermDays),
				roundingAdjustmentCents: gn.value,
				notes: Ce.value.map((e) => e.trim()).filter((e) => e !== ""),
				items: xe.value.filter((e) => e.name.trim() !== "").map((e) => ({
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
			return p.value ? (r.validUntil = I.validUntil === "" ? null : I.validUntil, r.offerFreeform = I.offerFreeform, r.paymentTermDays = null, r.discountTerms = null) : (delete r.validUntil, delete r.offerFreeform), _.value && (r.orderTitle = be.value.trim(), delete r.roundingAdjustmentCents, delete r.discountTerms), pe.value && (delete r.items, delete r.customerId, delete r.specialTaxCase, delete r.taxExemptionReason, delete r.roundingAdjustmentCents, delete r.discountTerms), me.value && (delete r.customerId, delete r.specialTaxCase, delete r.taxExemptionReason), r;
		}
		let fr = null;
		function pr() {
			if (!g.value || O.startDate === "") return !1;
			let e = u.settings?.today;
			return !e || O.startDate >= e ? !1 : E.value === null || lt === null || O.intervalMonths !== lt.intervalMonths || O.anchorDay !== lt.anchorDay || O.startDate !== lt.startDate;
		}
		function mr() {
			return g.value ? EC(dr(), le.value, O, ce.value, de.value) : dr();
		}
		function hr(e = JSON.stringify(mr())) {
			ct = e, lt = { ...O }, F.value = !0;
		}
		function gr() {
			return !R.value && ct !== null && JSON.stringify(mr()) !== ct;
		}
		function _r(e) {
			return !gr() || (fr = e.fullPath, N.value = "leave", !1);
		}
		function yr(e) {
			N.value = null;
			let t = fr;
			fr = null, e && t !== null && (ct = null, i.push(t));
		}
		(function(e) {
			us(xt(Se, {}), "leaveGuards", e);
		})(_r), function(e) {
			us(xt(Se, {}), "updateGuards", e);
		}(_r);
		function br(e) {
			gr() && e.preventDefault();
		}
		vr(() => window.addEventListener("beforeunload", br)), vt(() => {
			window.removeEventListener("beforeunload", br), window.clearInterval(an);
		});
		async function xr(e = !1) {
			if (gt.value || yt.value) return null;
			if (g.value && !e && pr()) return de.value = !1, N.value = "catchUp", null;
			Te.value = "", M.value = !0;
			try {
				if (g.value) {
					let e = EC(dr(), le.value, O, ce.value, de.value), t = E.value === null, n = t ? await s.create(e) : await s.update(E.value.id, e);
					return E.value = n, w.value = n.template, le.value = n.name, Object.assign(O, ew(n)), ie.value = n.preview?.periods ?? [], se.value = n.unknownPlaceholders ?? [], ut.value = n.warnings ?? [], ce.value = null, cr(n.id), hr(JSON.stringify(EC(dr(), n.name, O, null, de.value))), t && i.replace({
						name: "recurring-detail",
						params: { id: String(n.id) }
					}), n;
				}
				let e = dr();
				if (_.value) {
					let n = t.id ? await bC(Number(t.id), e) : await yC(e);
					return ct = null, i.push({
						name: "order-detail",
						params: { id: String(n.id) }
					}), n;
				}
				let n = !w.value, r = w.value ? await v.value.update(w.value.id, e) : await v.value.create(e);
				return w.value = r, ut.value = r.warnings ?? [], hr(JSON.stringify(e)), n && i.replace({
					name: re.value,
					params: { id: String(r.id) }
				}), r;
			} catch (e) {
				return wi(e, y("rechnungswerk", "Speichern fehlgeschlagen")), null;
			} finally {
				M.value = !1;
			}
		}
		async function Sr() {
			let e = await xr();
			e && (it.value = p.value ? vS(e.id) : t2(e.id), rt.value = !0);
		}
		function Cr(e) {
			e || (rt.value = !1, it.value = "");
		}
		function wr() {
			N.value = "finalize";
		}
		function Tr() {
			N.value = "delete";
		}
		function Er() {
			N.value = "cancel";
		}
		function ei() {
			N.value = "convert";
		}
		function ti() {
			N.value = "revise";
		}
		function ni() {
			N.value = null, de.value = !1;
		}
		async function ri() {
			N.value = null, await xr(!0);
		}
		let ii = A(() => p.value && w.value?.status === "committed" && !["converted", "superseded"].includes(w.value?.quoteStatus ?? "")), ai = A(() => p.value && w.value?.status === "committed" && [
			"open",
			"expired",
			"accepted"
		].includes(w.value?.quoteStatus ?? "")), oi = A(() => p.value && w.value?.status === "committed" && ["open", "expired"].includes(w.value?.quoteStatus ?? ""));
		function si() {
			w.value && i.push({
				name: "einvoice-check",
				query: { invoice: String(w.value.id) }
			});
		}
		function ci() {
			w.value && (p.value ? yS(w.value.id) : n2(w.value.id));
		}
		function li() {
			T_() && w.value && i.push({
				name: "recurring-new",
				query: { fromInvoiceId: String(w.value.id) }
			});
		}
		async function ui() {
			N.value = null;
			let e = await xr();
			if (e) {
				M.value = !0;
				try {
					let t = await v.value.commit(e.id);
					if (sr(t, G), w.value = t, Ee.value = "", p.value) Ee.value = y("rechnungswerk", "Angebot festgeschrieben.");
					else {
						let e = t.datevMailSent;
						e === !0 ? Ee.value = y("rechnungswerk", "Festgeschrieben. E-Rechnung wurde automatisch an DATEV gesendet.") : e === null && (Te.value = y("rechnungswerk", "Rechnung festgeschrieben, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich die Rechnung nachsenden."));
					}
				} catch (e) {
					wi(e, y("rechnungswerk", "Festschreiben fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		async function di() {
			if (w.value) {
				M.value = !0, Te.value = "";
				try {
					w.value = await o.accept(w.value.id), Ee.value = y("rechnungswerk", "Angebot als angenommen markiert.");
				} catch (e) {
					wi(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		async function fi() {
			if (w.value) {
				M.value = !0, Te.value = "";
				try {
					w.value = await o.reject(w.value.id), Ee.value = y("rechnungswerk", "Angebot als abgelehnt markiert.");
				} catch (e) {
					wi(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		async function pi() {
			if (N.value = null, w.value) {
				M.value = !0, Te.value = "";
				try {
					let e = await o.convert(w.value.id);
					i.push({
						name: "invoice-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					wi(e, y("rechnungswerk", "Übernahme fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		function mi() {
			be.value = "", N.value = "order";
		}
		async function hi() {
			if (N.value = null, w.value) {
				M.value = !0, Te.value = "";
				try {
					let e = await yC({
						quoteId: w.value.id,
						orderTitle: be.value.trim()
					});
					i.push({
						name: "order-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					wi(e, y("rechnungswerk", "Anlegen fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		async function gi() {
			if (N.value = null, w.value) {
				M.value = !0, Te.value = "";
				try {
					let e = await o.revise(w.value.id);
					i.push({
						name: "quote-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					wi(e, y("rechnungswerk", "Revidieren fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		async function _i(e) {
			if (w.value) {
				et.value = !0, Te.value = "";
				try {
					let t = p.value ? await bS(w.value.id, e) : await r2(w.value.id, e);
					fe.value++, or++, pn.value = null, nt.value = !1, Ee.value = v9(p.value, e.to, t.attachments?.length ?? 0);
				} catch (e) {
					wi(e, y("rechnungswerk", "Versand fehlgeschlagen"));
				} finally {
					et.value = !1;
				}
			}
		}
		async function vi() {
			if (N.value = null, g.value) {
				if (!E.value) {
					Ci();
					return;
				}
				M.value = !0;
				try {
					await s.remove(E.value.id), ct = null, Ci();
				} catch (e) {
					wi(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			} else if (!w.value) Ci();
			else {
				M.value = !0;
				try {
					await v.value.remove(w.value.id), ct = null, Ci();
				} catch (e) {
					wi(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		function yi() {
			N.value = "debitReturn";
		}
		async function bi(e) {
			if (N.value = null, w.value) {
				M.value = !0;
				try {
					let t = await _9(w.value.id, w.value.number, e);
					await rr(w.value.id), Ee.value = t;
				} catch (e) {
					wi(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		async function xi() {
			if (N.value = null, w.value) {
				M.value = !0;
				try {
					let e = await a.cancel(w.value.id), t = e.datevMailSent;
					await rr(e.id), Ee.value = "", t === !0 ? Ee.value = y("rechnungswerk", "Storniert. Der Stornobeleg wurde automatisch an DATEV gesendet.") : t === null && (Te.value = y("rechnungswerk", "Storno erstellt, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich der Stornobeleg nachsenden."));
				} catch (e) {
					wi(e, y("rechnungswerk", "Stornieren fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		async function Si() {
			if (w.value) {
				tt.value = !0, Te.value = "", Ee.value = "";
				try {
					let e = await i2(w.value.id);
					await rr(w.value.id), e.sent ? Ee.value = y("rechnungswerk", "Rechnung wurde an DATEV gesendet.") : Te.value = y("rechnungswerk", "Der DATEV-Versand ist fehlgeschlagen.");
				} catch (e) {
					wi(e, y("rechnungswerk", "DATEV-Versand fehlgeschlagen"));
				} finally {
					tt.value = !1;
				}
			}
		}
		function Ci() {
			i.push({ name: ne.value });
		}
		function wi(e, t) {
			Te.value = e.message ?? t, console.error("[rechnungswerk] editor:", e);
		}
		return (e, t) => {
			let r = we("router-link"), i = h("tooltip");
			return Y(), V("div", rw, [
				n("div", iw, [L(H(vn), null, {
					default: j(() => [L(H(er), {
						name: _.value ? H(y)("rechnungswerk", "Aufträge") : g.value ? H(y)("rechnungswerk", "Serienrechnungen") : p.value ? H(y)("rechnungswerk", "Angebote") : H(y)("rechnungswerk", "Rechnungen"),
						to: { name: ne.value }
					}, null, 8, ["name", "to"]), L(H(er), { name: hn.value }, null, 8, ["name"])]),
					_: 1
				}), w.value && !_.value ? (Y(), V("span", aw, [
					n("span", ow, [(Y(), z(f(Tt(w.value.status)), {
						size: 18,
						class: K(["rw-sicon", `rw-sicon--${w.value.status}`])
					}, null, 8, ["class"])), B(" " + W(en.value), 1)]),
					!p.value && w.value.invoiceType !== "invoice" ? X((Y(), V("span", sw, [B(W(tn.value), 1)])), [[i, sn.value]]) : q("", !0),
					w.value.billingKind ? (Y(), V("span", cw, W(w.value.billingKind === "final" ? H(y)("rechnungswerk", "Schlussrechnung") : H(y)("rechnungswerk", "Abschlag")), 1)) : q("", !0),
					p.value && w.value.relatedQuoteNumber ? (Y(), V("span", lw, W(H(y)("rechnungswerk", "Revision von {number}", { number: w.value.relatedQuoteNumber })), 1)) : q("", !0),
					w.value.datevStatus && nn.value ? (Y(), V("span", {
						key: 3,
						class: "rw-status-tag",
						title: H(y)("rechnungswerk", "DATEV-Übergabe")
					}, [(Y(), z(f(Et(w.value.datevStatus)), {
						size: 18,
						class: K(["rw-sicon", `rw-sicon--datev-${w.value.datevStatus}`])
					}, null, 8, ["class"])), B(" " + W(nn.value), 1)], 8, uw)) : q("", !0)
				])) : q("", !0)]),
				Te.value ? (Y(), z(H(Q), {
					key: 0,
					type: "error",
					text: Te.value
				}, null, 8, ["text"])) : q("", !0),
				Ee.value ? (Y(), z(H(Q), {
					key: 1,
					type: "success",
					text: Ee.value
				}, null, 8, ["text"])) : q("", !0),
				yt.value ? (Y(), z(H(Q), {
					key: 2,
					type: "info",
					text: H(y)("rechnungswerk", "Neue Aufträge und Abschlagsrechnungen sind Teil von WerkPlus. Angefangene Aufträge kannst du weiter bearbeiten.")
				}, {
					actions: j(() => [L(pg)]),
					_: 1
				}, 8, ["text"])) : q("", !0),
				bt.value ? (Y(), z(H(Q), {
					key: 3,
					type: "info",
					text: H(y)("rechnungswerk", "Abschlagsrechnungen sind Teil von WerkPlus. Ohne WerkPlus lässt sich dieser Entwurf nicht festschreiben.")
				}, {
					actions: j(() => [L(pg)]),
					_: 1
				}, 8, ["text"])) : q("", !0),
				k.value.length > 0 ? (Y(), z(H(Q), {
					key: 4,
					type: "warning",
					"data-test": "open-advances"
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Noch nicht erledigte Abschläge: {list}. Erfasse im Auftrag zuerst die Zahlung, storniere sie oder lösche den Entwurf. Danach lässt sich die Schlussrechnung festschreiben.", { list: k.value.join(", ") }, void 0, { escape: !1 })), 1)]),
					_: 1
				})) : U.value ? (Y(), z(H(Q), {
					key: 5,
					type: "warning",
					text: xn.value ? H(y)("rechnungswerk", "Der Rundungsausgleich ist höher als der Rest. Setze ihn auf 0, dann lässt sich die Schlussrechnung festschreiben.") : H(y)("rechnungswerk", "Die erhaltenen Abschläge sind höher als die Endsumme. So lässt sich die Schlussrechnung nicht festschreiben.")
				}, null, 8, ["text"])) : q("", !0),
				R.value && !gt.value && !yt.value ? (Y(), z(H(Q), {
					key: 6,
					type: "info",
					text: _.value ? H(y)("rechnungswerk", "Du hast keine Berechtigung, diesen Auftrag zu ändern.") : g.value ? E.value?.status === "ended" ? H(y)("rechnungswerk", "Diese Serie ist beendet und kann nicht mehr geändert werden.") : H(y)("rechnungswerk", "Du hast keine Berechtigung, diese Serie zu ändern.") : p.value ? H(y)("rechnungswerk", "Dieses Angebot ist festgeschrieben und kann nicht mehr geändert werden.") : H(y)("rechnungswerk", "Diese Rechnung ist festgeschrieben und kann nicht mehr geändert werden.")
				}, null, 8, ["text"])) : q("", !0),
				gt.value ? (Y(), z(H(Q), {
					key: 7,
					type: "info",
					text: H(y)("rechnungswerk", "Serienrechnungen sind Teil von WerkPlus. Der geplante Lauf ist pausiert.")
				}, {
					actions: j(() => [L(pg)]),
					_: 1
				}, 8, ["text"])) : q("", !0),
				!p.value && w.value?.documentBackfilled ? (Y(), z(H(Q), {
					key: 8,
					type: "info",
					text: H(y)("rechnungswerk", "Dieser Beleg wurde nicht beim Festschreiben abgelegt, sondern später aus dem Datensatz erzeugt. Beträge, Positionen und Steuerausweis stimmen; Firmendaten und Layout entsprechen dem heutigen Stand, nicht dem von damals.")
				}, null, 8, ["text"])) : q("", !0),
				!g.value && w.value?.recurringId != null ? (Y(), z(H(Q), {
					key: 9,
					type: "info"
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Diese Rechnung wurde aus einer Serie erzeugt.")) + " ", 1), L(r, {
						class: "rw-doc-link",
						to: {
							name: "recurring-detail",
							params: { id: String(w.value.recurringId) }
						}
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Serie öffnen")), 1)]),
						_: 1
					}, 8, ["to"])]),
					_: 1
				})) : q("", !0),
				!_.value && w.value?.orderId != null ? (Y(), z(H(Q), {
					key: 10,
					type: "info"
				}, {
					default: j(() => [B(W(pe.value && !R.value ? H(y)("rechnungswerk", "Betrag, Kunde und Steuerfall kommen aus dem Auftrag „{title}“. Für einen anderen Betrag den Entwurf löschen und neu anlegen.", { title: w.value.orderTitle ?? "" }, void 0, { escape: !1 }) : me.value && !R.value ? H(y)("rechnungswerk", "Diese Schlussrechnung gehört zum Auftrag „{title}“. Du kannst die Positionen anpassen, etwa für Nachträge. Kunde und Steuerfall kommen aus dem Auftrag. Prüfe den Leistungszeitraum: Er stammt aus der Planung.", { title: w.value.orderTitle ?? "" }, void 0, { escape: !1 }) : H(y)("rechnungswerk", "Diese Rechnung gehört zum Auftrag „{title}“.", { title: w.value.orderTitle ?? "" }, void 0, { escape: !1 })) + " ", 1), L(r, {
						class: "rw-doc-link",
						to: {
							name: "order-detail",
							params: { id: String(w.value.orderId) }
						}
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Auftrag öffnen")), 1)]),
						_: 1
					}, 8, ["to"])]),
					_: 1
				})) : q("", !0),
				pn.value ? (Y(), z(H(Q), {
					key: 11,
					type: "warning",
					"data-test": "automation-failure",
					text: mn.value
				}, null, 8, ["text"])) : q("", !0),
				g.value ? (Y(), V("section", uT, [
					n("h3", null, W(H(y)("rechnungswerk", "Zeitplan")), 1),
					n("div", dT, [n("label", fT, [n("span", null, W(H(y)("rechnungswerk", "Name der Serie")), 1), X(n("input", {
						"onUpdate:modelValue": t[9] ||= (e) => le.value = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						"data-test": "recurring-name",
						readonly: R.value
					}, null, 8, pT), [[D, le.value]])])]),
					n("div", mT, [
						n("label", hT, [n("span", null, W(H(y)("rechnungswerk", "Intervall")), 1), X(n("select", {
							"onUpdate:modelValue": t[10] ||= (e) => O.intervalMonths = e,
							class: "rw-input",
							"data-test": "recurring-interval",
							disabled: R.value || _t.value
						}, [
							n("option", _T, W(H(y)("rechnungswerk", "monatlich")), 1),
							n("option", vT, W(H(y)("rechnungswerk", "vierteljährlich")), 1),
							n("option", yT, W(H(y)("rechnungswerk", "halbjährlich")), 1),
							n("option", bT, W(H(y)("rechnungswerk", "jährlich")), 1)
						], 8, gT), [[
							S,
							O.intervalMonths,
							void 0,
							{ number: !0 }
						]])]),
						n("label", xT, [n("span", null, W(H(y)("rechnungswerk", "Termin am Tag des Monats")), 1), X(n("input", {
							"onUpdate:modelValue": t[11] ||= (e) => O.anchorDay = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "31",
							step: "1",
							"data-test": "recurring-anchor",
							readonly: R.value,
							disabled: _t.value
						}, null, 8, ST), [[
							D,
							O.anchorDay,
							void 0,
							{ number: !0 }
						]])]),
						n("label", CT, [n("span", null, W(H(y)("rechnungswerk", "Erster Termin")), 1), X(n("input", {
							"onUpdate:modelValue": t[12] ||= (e) => O.startDate = e,
							class: "rw-input",
							type: "date",
							"data-test": "recurring-start",
							readonly: R.value,
							disabled: _t.value,
							onChange: tr
						}, null, 40, wT), [[D, O.startDate]])])
					]),
					n("div", TT, [
						n("label", ET, [n("span", null, W(H(y)("rechnungswerk", "Abrechnung")), 1), X(n("select", {
							"onUpdate:modelValue": t[13] ||= (e) => O.billingMode = e,
							class: "rw-input",
							"data-test": "recurring-billing",
							disabled: R.value
						}, [n("option", tE, W(H(y)("rechnungswerk", "im Voraus")), 1), n("option", nE, W(H(y)("rechnungswerk", "im Nachhinein")), 1)], 8, eE), [[S, O.billingMode]])]),
						n("label", rE, [n("span", null, W(H(y)("rechnungswerk", "Leistungszeitraum")), 1), X(n("select", {
							"onUpdate:modelValue": t[14] ||= (e) => O.periodType = e,
							class: "rw-input",
							"data-test": "recurring-period-type",
							disabled: R.value
						}, [n("option", aE, W(H(y)("rechnungswerk", "volle Kalendermonate")), 1), n("option", oE, W(H(y)("rechnungswerk", "von Termin zu Termin")), 1)], 8, iE), [[S, O.periodType]])]),
						n("label", sE, [n("span", null, W(H(y)("rechnungswerk", "Ende der Serie")), 1), X(n("select", {
							"onUpdate:modelValue": t[15] ||= (e) => O.endType = e,
							class: "rw-input",
							"data-test": "recurring-end-type",
							disabled: R.value
						}, [
							n("option", lE, W(H(y)("rechnungswerk", "nicht beendet")), 1),
							n("option", uE, W(H(y)("rechnungswerk", "nach Anzahl")), 1),
							n("option", dE, W(H(y)("rechnungswerk", "zu einem Datum")), 1)
						], 8, cE), [[S, O.endType]])])
					]),
					O.endType === "count" ? (Y(), V("div", fE, [n("label", pE, [n("span", null, W(H(y)("rechnungswerk", "Anzahl der Rechnungen")), 1), X(n("input", {
						"onUpdate:modelValue": t[16] ||= (e) => O.endCount = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1",
						readonly: R.value
					}, null, 8, mE), [[
						D,
						O.endCount,
						void 0,
						{ number: !0 }
					]])])])) : q("", !0),
					O.endType === "date" ? (Y(), V("div", hE, [n("label", gE, [n("span", null, W(H(y)("rechnungswerk", "Enddatum")), 1), X(n("input", {
						"onUpdate:modelValue": t[17] ||= (e) => O.endDate = e,
						class: "rw-input",
						type: "date",
						readonly: R.value
					}, null, 8, _E), [[D, O.endDate]])])])) : q("", !0),
					n("p", vE, W(H(y)("rechnungswerk", "Platzhalter in Anrede, Positionen und Schlusstext: {placeholders}. Sie werden je Termin durch den Leistungszeitraum ersetzt.", { placeholders: "{leistungsmonat}, {quartal}, {jahr}, {zeitraum_von}, {zeitraum_bis}" })), 1),
					se.value.length > 0 ? (Y(), z(H(Q), {
						key: 2,
						type: "warning",
						text: H(y)("rechnungswerk", "Unbekannte Platzhalter in der Vorlage: {names}. Prüfe bitte die Vorlage der Serie; sie werden nicht ersetzt.", { names: se.value.join(", ") })
					}, null, 8, ["text"])) : q("", !0),
					ie.value.length > 0 ? (Y(), V("div", yE, [n("span", null, W(H(y)("rechnungswerk", "Nächste drei Termine")) + ":", 1), n("ol", null, [(Y(!0), V(P, null, l(ie.value, (e) => (Y(), V("li", { key: e.date }, W(H(y)("rechnungswerk", "{date}: Leistungszeitraum {start} bis {end}", {
						date: H(tw)(e.date),
						start: H(tw)(e.start),
						end: H(tw)(e.end)
					})), 1))), 128))])])) : E.value ? q("", !0) : (Y(), V("p", bE, W(H(y)("rechnungswerk", "Die nächsten drei Termine werden nach dem Speichern gezeigt.")), 1))
				])) : (Y(), V("section", dw, [
					n("h3", null, W(_.value ? H(y)("rechnungswerk", "Auftragsdaten") : p.value ? H(y)("rechnungswerk", "Angebotsdaten") : H(y)("rechnungswerk", "Rechnungsdaten")), 1),
					_.value ? (Y(), V("div", fw, [n("label", pw, [n("span", null, W(H(y)("rechnungswerk", "Bezeichnung des Auftrags")), 1), X(n("input", {
						"onUpdate:modelValue": t[0] ||= (e) => be.value = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						"data-test": "order-title",
						readonly: R.value,
						placeholder: H(y)("rechnungswerk", "z. B. Dachausbau Einfamilienhaus")
					}, null, 8, mw), [[D, be.value]])])])) : q("", !0),
					n("div", hw, [
						_.value ? q("", !0) : (Y(), V("label", gw, [n("span", null, W(p.value ? H(y)("rechnungswerk", "Angebotsnummer") : H(y)("rechnungswerk", "Rechnungsnummer")), 1), n("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: w.value?.number ?? H(y)("rechnungswerk", "(wird vergeben)")
						}, null, 8, _w)])),
						n("label", vw, [n("span", null, W(ve.value ? H(y)("rechnungswerk", "Voraussichtlich ab (optional)") : p.value ? H(y)("rechnungswerk", "Geplanter Leistungszeitraum (optional)") : H(y)("rechnungswerk", "Leistungsdatum /-zeitraum")), 1), X(n("input", {
							"onUpdate:modelValue": t[1] ||= (e) => I.performancePeriodStart = e,
							class: "rw-input",
							type: "date",
							readonly: R.value
						}, null, 8, yw), [[D, I.performancePeriodStart]])]),
						n("label", bw, [n("span", null, W(H(y)("rechnungswerk", "bis (optional)")), 1), X(n("input", {
							"onUpdate:modelValue": t[2] ||= (e) => I.performancePeriodEnd = e,
							class: "rw-input",
							type: "date",
							readonly: R.value
						}, null, 8, xw), [[D, I.performancePeriodEnd]])])
					]),
					n("p", Sw, W(ve.value ? H(y)("rechnungswerk", "Wann die Leistung voraussichtlich erbracht wird. Steht als Hinweis auf jeder Abschlagsrechnung; ohne Angabe steht dort, dass der Zeitpunkt noch nicht feststeht.") : p.value ? H(y)("rechnungswerk", "Optional: geplanter Termin oder Zeitraum der Leistung. Nur das erste Feld → Datum, beide Felder → Zeitraum. Für ein Angebot nicht verpflichtend.") : H(y)("rechnungswerk", "Pflichtangabe nach § 14 UStG: Nur das erste Feld ausfüllen → Leistungsdatum. Beide Felder → Leistungszeitraum.")), 1),
					n("details", {
						class: "more",
						open: st.value,
						onToggle: t[8] ||= (e) => st.value = e.target.open
					}, [
						n("summary", null, W(p.value ? H(y)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt)") : H(y)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt, Leitweg-ID)")), 1),
						n("div", ww, [
							n("label", Tw, [n("span", null, W(H(y)("rechnungswerk", "Referenznummer")), 1), X(n("input", {
								"onUpdate:modelValue": t[3] ||= (e) => I.referenceNumber = e,
								class: "rw-input",
								type: "text",
								readonly: R.value
							}, null, 8, Ew), [[D, I.referenceNumber]])]),
							n("label", eT, [n("span", null, W(H(y)("rechnungswerk", "Bestellnummer")), 1), X(n("input", {
								"onUpdate:modelValue": t[4] ||= (e) => I.orderNumber = e,
								class: "rw-input",
								type: "text",
								readonly: R.value
							}, null, 8, tT), [[D, I.orderNumber]])]),
							p.value ? (Y(), V("span", iT)) : (Y(), V("label", nT, [n("span", null, W(H(y)("rechnungswerk", "Käuferreferenz / Leitweg-ID (BT-10)")), 1), X(n("input", {
								"onUpdate:modelValue": t[5] ||= (e) => I.buyerReference = e,
								class: "rw-input",
								type: "text",
								readonly: R.value,
								placeholder: H(y)("rechnungswerk", "nur für öffentliche Auftraggeber")
							}, null, 8, rT), [[D, I.buyerReference]])]))
						]),
						n("div", aT, [
							n("label", oT, [n("span", null, W(H(y)("rechnungswerk", "Vertragsnummer (BT-12)")), 1), X(n("input", {
								"onUpdate:modelValue": t[6] ||= (e) => I.contractNumber = e,
								class: "rw-input",
								type: "text",
								readonly: R.value
							}, null, 8, sT), [[D, I.contractNumber]])]),
							n("label", cT, [n("span", null, W(H(y)("rechnungswerk", "Objekt-/Projektkennung (BT-18)")), 1), X(n("input", {
								"onUpdate:modelValue": t[7] ||= (e) => I.projectReference = e,
								class: "rw-input",
								type: "text",
								readonly: R.value
							}, null, 8, lT), [[D, I.projectReference]])]),
							t[67] ||= n("span", {
								class: "rw-field",
								"aria-hidden": "true"
							}, null, -1)
						])
					], 40, Cw)
				])),
				g.value ? (Y(), V("section", xE, [n("h3", null, W(H(y)("rechnungswerk", "Festschreiben und Versand")), 1), L(m7, {
					mode: O.mode,
					"onUpdate:mode": t[18] ||= (e) => O.mode = e,
					mailSubject: O.mailSubject,
					"onUpdate:mailSubject": t[19] ||= (e) => O.mailSubject = e,
					mailBody: O.mailBody,
					"onUpdate:mailBody": t[20] ||= (e) => O.mailBody = e,
					defaultSubject: H(p5),
					defaultBody: dn(I.greeting, I.extraText),
					recipientEmail: I.recipientEmail,
					datev: ln.value,
					readonly: R.value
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
				g.value && E.value ? (Y(), V("section", SE, [n("h3", null, W(H(y)("rechnungswerk", "Erzeugte Rechnungen")), 1), oe.value ? (Y(), z(H(Q), {
					key: 0,
					type: "warning",
					text: H(y)("rechnungswerk", "Die erzeugten Rechnungen konnten nicht geladen werden.")
				}, null, 8, ["text"])) : ae.value.length === 0 ? (Y(), V("p", CE, W(H(y)("rechnungswerk", "Für diese Serie wurde noch keine Rechnung erzeugt.")), 1)) : (Y(), V("div", wE, [n("table", TE, [n("thead", null, [n("tr", null, [
					n("th", null, W(H(y)("rechnungswerk", "Termin")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Status")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Rechnung")), 1),
					n("th", EE, W(H(y)("rechnungswerk", "Betrag")), 1),
					t[68] ||= n("th", null, null, -1)
				])]), n("tbody", null, [(Y(!0), V(P, null, l(ae.value, (e) => (Y(), V("tr", { key: e.id }, [
					n("td", null, W(H(tw)(e.runDate)), 1),
					n("td", eD, W(e.openFailure ? e.openFailure === "commit_failed" ? y("rechnungswerk", "Festschreiben gescheitert") : y("rechnungswerk", "Versand gescheitert") : e.invoice ? y("rechnungswerk", f2[e.invoice.status]) : "—"), 1),
					n("td", null, [e.invoice ? (Y(), z(r, {
						key: 0,
						class: "rw-doc-link",
						to: {
							name: "invoice-detail",
							params: { id: String(e.invoice.id) }
						}
					}, {
						default: j(() => [B(W(e.invoice.number ?? H(y)("rechnungswerk", "Entwurf")), 1)]),
						_: 2
					}, 1032, ["to"])) : (Y(), V("span", tD, W(H(y)("rechnungswerk", "gelöscht")), 1))]),
					n("td", nD, W(e.invoice ? H($)(e.invoice.totalCents) : "—"), 1),
					n("td", null, W(e.catchUp ? H(y)("rechnungswerk", "nachgeholt") : e.status === "sent" ? H(y)("rechnungswerk", "an den Kunden gesendet") : ""), 1)
				]))), 128))])])]))])) : q("", !0),
				n("section", rD, [
					n("h3", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
					!R.value && !he.value ? (Y(), V("div", iD, [n("label", aD, [
						n("span", null, W(H(y)("rechnungswerk", "Kunde übernehmen")), 1),
						L(db, { onSelect: lr }),
						n("span", oD, W(H(y)("rechnungswerk", "Kunde auswählen, um die Empfängerdaten automatisch zu übernehmen.")), 1)
					])])) : q("", !0),
					n("div", sD, [n("label", cD, [n("span", null, W(H(y)("rechnungswerk", "Name")), 1), !R.value && !he.value ? (Y(), z(x6, {
						key: 0,
						modelValue: I.recipientName,
						"onUpdate:modelValue": t[21] ||= (e) => I.recipientName = e,
						onSelect: ur
					}, null, 8, ["modelValue"])) : R.value ? (Y(), V("input", {
						key: 2,
						class: "rw-input",
						type: "text",
						readonly: "",
						value: I.recipientName
					}, null, 8, uD)) : X((Y(), V("input", {
						key: 1,
						"onUpdate:modelValue": t[22] ||= (e) => I.recipientName = e,
						class: "rw-input",
						type: "text",
						readonly: he.value && !!w.value?.recipientName
					}, null, 8, lD)), [[D, I.recipientName]])]), n("label", dD, [n("span", null, W(H(y)("rechnungswerk", "E-Mail")), 1), X(n("input", {
						"onUpdate:modelValue": t[23] ||= (e) => I.recipientEmail = e,
						class: "rw-input",
						type: "email",
						readonly: R.value
					}, null, 8, fD), [[D, I.recipientEmail]])])]),
					n("div", pD, [n("label", mD, [
						n("span", null, W(H(y)("rechnungswerk", "Adresszusatz")), 1),
						X(n("input", {
							"onUpdate:modelValue": t[24] ||= (e) => I.recipientAddressAddition = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, hD), [[D, I.recipientAddressAddition]]),
						n("span", gD, W(H(y)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					])]),
					n("div", _D, [
						n("label", vD, [n("span", null, W(H(y)("rechnungswerk", "Straße")), 1), X(n("input", {
							"onUpdate:modelValue": t[25] ||= (e) => I.recipientAddress = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, yD), [[D, I.recipientAddress]])]),
						n("label", bD, [n("span", null, W(H(y)("rechnungswerk", "PLZ")), 1), X(n("input", {
							"onUpdate:modelValue": t[26] ||= (e) => I.recipientPostalCode = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, xD), [[D, I.recipientPostalCode]])]),
						n("label", SD, [n("span", null, W(H(y)("rechnungswerk", "Ort")), 1), X(n("input", {
							"onUpdate:modelValue": t[27] ||= (e) => I.recipientCity = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, CD), [[D, I.recipientCity]])]),
						n("label", wD, [n("span", null, W(H(y)("rechnungswerk", "Land")), 1), L(eb, {
							modelValue: I.recipientCountry,
							"onUpdate:modelValue": t[28] ||= (e) => I.recipientCountry = e,
							disabled: R.value || he.value && !!w.value?.recipientCountry
						}, null, 8, ["modelValue", "disabled"])])
					]),
					n("div", TD, [
						n("label", ED, [n("span", null, W(H(y)("rechnungswerk", "USt-IdNr. (optional)")), 1), X(n("input", {
							"onUpdate:modelValue": t[29] ||= (e) => I.recipientVatId = e,
							class: "rw-input",
							type: "text",
							readonly: R.value || he.value && !!w.value?.recipientVatId
						}, null, 8, eO), [[D, I.recipientVatId]])]),
						n("label", tO, [n("span", null, W(H(y)("rechnungswerk", "Ansprechpartner (optional)")), 1), X(n("input", {
							"onUpdate:modelValue": t[30] ||= (e) => I.recipientContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, nO), [[D, I.recipientContactPerson]])]),
						n("label", rO, [n("span", null, W(H(y)("rechnungswerk", "Telefon (optional)")), 1), X(n("input", {
							"onUpdate:modelValue": t[31] ||= (e) => I.recipientPhone = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, iO), [[D, I.recipientPhone]])])
					]),
					n("div", aO, [n("label", oO, [n("span", null, W(H(y)("rechnungswerk", "Kundennummer (optional)")), 1), X(n("input", {
						"onUpdate:modelValue": t[32] ||= (e) => I.recipientCustomerNumber = e,
						class: "rw-input",
						type: "text",
						readonly: R.value
					}, null, 8, sO), [[D, I.recipientCustomerNumber]])]), n("label", cO, [n("span", null, W(H(y)("rechnungswerk", "Lieferantennummer (optional)")), 1), X(n("input", {
						"onUpdate:modelValue": t[33] ||= (e) => I.supplierNumber = e,
						class: "rw-input",
						type: "text",
						readonly: R.value
					}, null, 8, lO), [[D, I.supplierNumber]])])])
				]),
				n("section", uO, [
					n("h3", null, W(_.value ? H(y)("rechnungswerk", "Ansprechpartner (für diesen Auftrag)") : p.value ? H(y)("rechnungswerk", "Ansprechpartner (für dieses Angebot)") : H(y)("rechnungswerk", "Ansprechpartner (für diese Rechnung)")), 1),
					n("div", dO, [
						n("label", fO, [n("span", null, W(H(y)("rechnungswerk", "Name")), 1), X(n("input", {
							"onUpdate:modelValue": t[34] ||= (e) => I.sellerContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, pO), [[D, I.sellerContactPerson]])]),
						n("label", mO, [n("span", null, W(H(y)("rechnungswerk", "Telefon")), 1), X(n("input", {
							"onUpdate:modelValue": t[35] ||= (e) => I.sellerContactPhone = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, hO), [[D, I.sellerContactPhone]])]),
						n("label", gO, [n("span", null, W(H(y)("rechnungswerk", "E-Mail")), 1), X(n("input", {
							"onUpdate:modelValue": t[36] ||= (e) => I.sellerContactEmail = e,
							class: "rw-input",
							type: "email",
							readonly: R.value
						}, null, 8, _O), [[D, I.sellerContactEmail]])])
					]),
					n("p", vO, W(_.value ? H(y)("rechnungswerk", "Gilt für alle Rechnungen dieses Auftrags und lässt sich dort noch ändern; leer lassen → Firmenkontakt.") : p.value ? H(y)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für dieses Angebot änderbar; leer lassen → Firmenkontakt.") : H(y)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für diese Rechnung änderbar; leer lassen → Firmenkontakt.")), 1)
				]),
				n("section", yO, [n("div", bO, [n("h3", null, W(H(y)("rechnungswerk", "Anrede & Einleitung")), 1), !R.value && x.value.length > 0 ? (Y(), z(H(m), {
					key: 0,
					forceMenu: "",
					menuName: H(y)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: j(() => [L(md, { size: 18 })]),
					default: j(() => [(Y(!0), V(P, null, l(x.value, (e) => (Y(), z(H(ge), {
						key: e.id,
						onClick: (t) => function(e) {
							I.greeting = e.content ?? "";
						}(e)
					}, {
						default: j(() => [B(W(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : q("", !0)]), n("label", xO, [n("span", null, W(H(y)("rechnungswerk", "Anrede & Einleitung")), 1), X(n("textarea", {
					"onUpdate:modelValue": t[37] ||= (e) => I.greeting = e,
					class: "rw-input",
					rows: "3",
					readonly: R.value,
					placeholder: H(y)("rechnungswerk", "Anrede und Einleitung – Vorgabe aus den Textbausteinen")
				}, null, 8, SO), [[D, I.greeting]])])]),
				n("section", CO, [n("h3", null, W(H(y)("rechnungswerk", "Positionen")), 1), L(ex, {
					items: xe.value,
					"onUpdate:items": t[38] ||= (e) => xe.value = e,
					products: H(c).products,
					readonly: R.value || pe.value,
					smallBusiness: ye.value,
					specialTaxCase: I.specialTaxCase,
					defaultTaxRateBp: H(u).settings?.defaultTaxRateBp ?? 1900
				}, null, 8, [
					"items",
					"products",
					"readonly",
					"smallBusiness",
					"specialTaxCase",
					"defaultTaxRateBp"
				])]),
				me.value ? (Y(), V("section", wO, [
					n("h3", null, W(H(y)("rechnungswerk", "Erhaltene Abschläge")), 1),
					n("p", TO, W(_e.value.length > 0 ? H(y)("rechnungswerk", "Erhaltene Abschläge werden automatisch abgezogen. Die Abzüge lassen sich nicht ändern.") : H(y)("rechnungswerk", "Zu diesem Auftrag gibt es keinen erhaltenen Abschlag.")), 1),
					_e.value.length > 0 ? (Y(), V("div", EO, [n("table", ek, [n("thead", null, [n("tr", null, [
						n("th", null, W(H(y)("rechnungswerk", "Bezeichnung")), 1),
						ye.value ? q("", !0) : (Y(), V("th", tk, W(H(y)("rechnungswerk", "USt")), 1)),
						n("th", nk, W(H(y)("rechnungswerk", "Summe netto")), 1)
					])]), n("tbody", null, [(Y(!0), V(P, null, l(_e.value, (e) => (Y(), V("tr", { key: e.id }, [
						n("td", null, W(e.name), 1),
						ye.value ? q("", !0) : (Y(), V("td", rk, W(H(T1)(pt.value ? 0 : e.taxRateBp)), 1)),
						n("td", ik, W(H($)(e.lineTotalCents)), 1)
					]))), 128))])])])) : q("", !0)
				])) : q("", !0),
				n("section", ak, [n("h3", null, W(H(y)("rechnungswerk", "Steuer & Summen")), 1), n("div", ok, [n("div", sk, [
					n("div", ck, [n("label", lk, [n("span", null, W(H(y)("rechnungswerk", "Steuerfall")), 1), X(n("select", {
						"onUpdate:modelValue": t[39] ||= (e) => I.specialTaxCase = e,
						class: "rw-input",
						disabled: R.value || he.value
					}, [
						n("option", dk, W(H(y)("rechnungswerk", "Regelbesteuerung")), 1),
						n("option", fk, W(H(y)("rechnungswerk", "Reverse Charge (§ 13b – Steuerschuldnerschaft des Leistungsempfängers)")), 1),
						n("option", pk, W(H(y)("rechnungswerk", "Innergemeinschaftliche Lieferung (steuerfrei)")), 1),
						n("option", mk, W(H(y)("rechnungswerk", "Ausfuhrlieferung Drittland (steuerfrei)")), 1),
						n("option", hk, W(H(y)("rechnungswerk", "Steuerfrei im Inland (z. B. § 4 UStG)")), 1)
					], 8, uk), [[S, I.specialTaxCase]])])]),
					I.specialTaxCase === "exempt_domestic" ? (Y(), V("div", gk, [n("label", _k, [n("span", null, W(H(y)("rechnungswerk", "Befreiungsgrund")), 1), X(n("input", {
						"onUpdate:modelValue": t[40] ||= (e) => I.taxExemptionReason = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						disabled: R.value || he.value
					}, null, 8, vk), [[D, I.taxExemptionReason]])])])) : q("", !0),
					I.specialTaxCase === "" ? q("", !0) : (Y(), z(H(Q), {
						key: 1,
						type: "info",
						text: H(y)("rechnungswerk", "Für diesen Steuerfall wird keine Umsatzsteuer berechnet (0 %). Ein entsprechender Hinweis erscheint auf der Rechnung.")
					}, null, 8, ["text"])),
					!_.value && !pe.value ? (Y(), V("div", yk, [n("label", bk, [n("span", null, W(H(y)("rechnungswerk", "Rundungsausgleich")), 1), X(n("input", {
						"onUpdate:modelValue": t[41] ||= (e) => I.roundingAdjustmentCents = e,
						class: "rw-input",
						type: "number",
						step: "0.01",
						readonly: R.value,
						placeholder: H(y)("rechnungswerk", "z. B. 0,01 für einen festen Endbetrag")
					}, null, 8, xk), [[D, I.roundingAdjustmentCents]])])])) : q("", !0),
					_n.value ? (Y(), z(H(Q), {
						key: 3,
						type: "error",
						text: H(y)("rechnungswerk", "Der Rundungsausgleich muss zwischen -0,99 € und 0,99 € liegen.")
					}, null, 8, ["text"])) : q("", !0)
				]), n("div", Sk, [n("div", Ck, [
					n("div", wk, [n("span", null, W(H(y)("rechnungswerk", "Zwischensumme (netto)")), 1), n("strong", null, W(H($)(yn.value.subtotalCents)), 1)]),
					(Y(!0), V(P, null, l(yn.value.taxBreakdown, (e) => (Y(), V("div", {
						key: e.rateBp,
						class: "rw-kpi-row rw-kpi-row--muted"
					}, [n("span", null, W(H(y)("rechnungswerk", "USt {rate}", { rate: H(T1)(e.rateBp) })) + " (" + W(H($)(e.netCents)) + ")", 1), n("span", null, W(H($)(e.taxCents)), 1)]))), 128)),
					yn.value.roundingAdjustmentCents === 0 ? q("", !0) : (Y(), V("div", Tk, [n("span", null, W(H(y)("rechnungswerk", "Gesamtbetrag")), 1), n("strong", null, W(H($)(yn.value.subtotalCents + Sn.value)), 1)])),
					yn.value.roundingAdjustmentCents === 0 ? q("", !0) : (Y(), V("div", Ek, [n("span", null, W(H(y)("rechnungswerk", "Rundungsausgleich")), 1), n("span", null, W(H($)(yn.value.roundingAdjustmentCents)), 1)])),
					n("div", eA, [n("span", null, W(yn.value.roundingAdjustmentCents === 0 ? H(y)("rechnungswerk", "Gesamt (brutto)") : H(y)("rechnungswerk", "Zahlbetrag")), 1), n("strong", null, W(H($)(yn.value.totalCents)), 1)])
				])])])]),
				p.value ? (Y(), V("section", lA, [
					n("h3", null, W(H(y)("rechnungswerk", "Gültigkeit")), 1),
					n("div", uA, [n("label", dA, [n("span", null, W(H(y)("rechnungswerk", "Gültig bis")), 1), X(n("input", {
						"onUpdate:modelValue": t[48] ||= (e) => I.validUntil = e,
						class: "rw-input",
						type: "date",
						readonly: R.value
					}, null, 8, fA), [[D, I.validUntil]])]), n("label", pA, [n("span", mA, [X(n("input", {
						"onUpdate:modelValue": t[49] ||= (e) => I.offerFreeform = e,
						type: "checkbox",
						disabled: R.value
					}, null, 8, hA), [[at, I.offerFreeform]]), B(" " + W(H(y)("rechnungswerk", "Freibleibendes Angebot (unverbindlich)")), 1)])])]),
					n("p", gA, W(H(y)("rechnungswerk", "„Gültig bis“ setzt eine klare Annahmefrist (§ 148 BGB). „Freibleibend“ (§ 145 BGB) kennzeichnet das Angebot als unverbindlich – ein entsprechender Hinweis erscheint auf dem PDF.")), 1)
				])) : (Y(), V("section", tA, [
					n("h3", null, W(H(y)("rechnungswerk", "Zahlungsbedingungen")), 1),
					F.value ? (Y(), z(o9, {
						key: 0,
						method: I.paymentMethod,
						"onUpdate:method": t[42] ||= (e) => I.paymentMethod = e,
						mandateId: I.mandateId,
						"onUpdate:mandateId": t[43] ||= (e) => I.mandateId = e,
						paymentTermDays: I.paymentTermDays,
						"onUpdate:paymentTermDays": t[44] ||= (e) => I.paymentTermDays = e,
						discountTerms: I.discountTerms,
						"onUpdate:discountTerms": t[45] ||= (e) => I.discountTerms = e,
						customerId: I.customerId,
						prenoticeDays: H(u).settings?.sepaPrenoticeDays ?? 14,
						readonly: R.value,
						directDebit: w.value?.directDebit ?? null,
						canRecordReturn: H(ot).info?.canEdit === !0,
						onRecordReturn: yi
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
					n("div", nA, [
						n("label", rA, [n("span", null, W(H(y)("rechnungswerk", "Zahlungsziel (Tage)")), 1), X(n("input", {
							"onUpdate:modelValue": t[46] ||= (e) => I.paymentTermDays = e,
							class: "rw-input",
							type: "number",
							min: "0",
							step: "1",
							readonly: R.value
						}, null, 8, iA), [[D, I.paymentTermDays]])]),
						_.value ? q("", !0) : (Y(), V("label", aA, [n("span", null, W(H(y)("rechnungswerk", "Fällig am")), 1), n("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: mt.value || "—"
						}, null, 8, oA)])),
						I.paymentMethod !== "sepa_dd" && !_.value && !pe.value ? (Y(), V("label", sA, [n("span", null, W(H(y)("rechnungswerk", "Skonto")), 1), X(n("input", {
							"onUpdate:modelValue": t[47] ||= (e) => I.discountTerms = e,
							class: "rw-input",
							type: "text",
							readonly: R.value,
							placeholder: H(y)("rechnungswerk", "z. B. 2 % bei Zahlung bis\xA0…")
						}, null, 8, cA), [[D, I.discountTerms]])])) : q("", !0)
					]),
					St.value ? (Y(), z(H(Q), {
						key: 1,
						type: "warning",
						text: H(y)("rechnungswerk", "Das Zahlungsziel ist kürzer als die Vorabankündigungsfrist von {days} Tagen. So lässt sich die Lastschrift-Rechnung nicht festschreiben.", { days: H(u).settings?.sepaPrenoticeDays ?? 14 })
					}, null, 8, ["text"])) : q("", !0)
				])),
				n("section", _A, [n("div", vA, [n("h3", null, W(H(y)("rechnungswerk", "Schlusstext")), 1), !R.value && ee.value.length > 0 ? (Y(), z(H(m), {
					key: 0,
					forceMenu: "",
					menuName: H(y)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: j(() => [L(md, { size: 18 })]),
					default: j(() => [(Y(!0), V(P, null, l(ee.value, (e) => (Y(), z(H(ge), {
						key: e.id,
						onClick: (t) => function(e) {
							I.extraText = e.content ?? "";
						}(e)
					}, {
						default: j(() => [B(W(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : q("", !0)]), n("label", yA, [n("span", null, W(H(y)("rechnungswerk", "Schlusstext / Anmerkungen")), 1), X(n("textarea", {
					"onUpdate:modelValue": t[50] ||= (e) => I.extraText = e,
					class: "rw-input",
					rows: "3",
					readonly: R.value,
					placeholder: H(y)("rechnungswerk", "Schlusstext – Vorgabe aus den Textbausteinen")
				}, null, 8, bA), [[D, I.extraText]])])]),
				!R.value || Ce.value.length > 0 ? (Y(), V("section", xA, [
					n("h3", null, W(p.value ? H(y)("rechnungswerk", "Notizen / Hinweise auf dem Angebot") : H(y)("rechnungswerk", "Notizen / Hinweise auf der Rechnung")), 1),
					(Y(!0), V(P, null, l(Ce.value, (e, t) => (Y(), V("div", {
						key: t,
						class: "rw-note-row"
					}, [X(n("input", {
						"onUpdate:modelValue": (e) => Ce.value[t] = e,
						class: "rw-input",
						type: "text",
						readonly: R.value,
						"aria-label": H(y)("rechnungswerk", "Notiz {index}", { index: t + 1 })
					}, null, 8, SA), [[D, Ce.value[t]]]), R.value ? q("", !0) : (Y(), z(H(J), {
						key: 0,
						variant: "tertiary",
						"aria-label": H(y)("rechnungswerk", "Notiz entfernen"),
						onClick: (e) => function(e) {
							Ce.value.splice(e, 1);
						}(t)
					}, {
						icon: j(() => [L(h3, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"]))]))), 128)),
					R.value ? q("", !0) : (Y(), z(H(J), {
						key: 0,
						variant: "tertiary",
						onClick: ar
					}, {
						icon: j(() => [L(u0, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "Notiz hinzufügen")), 1)]),
						_: 1
					})),
					n("p", CA, W(p.value ? H(y)("rechnungswerk", "Erscheint als Freitext auf dem Angebot – kein strukturiertes Datenfeld.") : H(y)("rechnungswerk", "Erscheint als Freitext auf der Rechnung und in der E-Rechnung (Notiz, BT-22) – kein strukturiertes Datenfeld.")), 1)
				])) : q("", !0),
				_.value ? q("", !0) : (Y(), V("section", wA, [n("h3", null, W(H(y)("rechnungswerk", "Anhänge für den Kundenversand")), 1), g.value && E.value ? (Y(), V(P, { key: 0 }, [n("p", TA, W(H(y)("rechnungswerk", "Diese Anhänge übernimmt jede Rechnung, die die Serie ab jetzt erzeugt.")), 1), L(l5, {
					kind: "recurring",
					documentId: E.value.id,
					readonly: R.value
				}, null, 8, ["documentId", "readonly"])], 64)) : !g.value && w.value ? (Y(), z(l5, {
					key: 1,
					kind: p.value ? "quote" : "invoice",
					documentId: w.value.id
				}, null, 8, ["kind", "documentId"])) : (Y(), V("p", EA, W(H(y)("rechnungswerk", "Anhänge lassen sich nach dem ersten Speichern hinzufügen.")), 1))])),
				w.value && !_.value && (!g.value || E.value) ? (Y(), V("section", ej, [n("h3", null, W(H(y)("rechnungswerk", "Verlauf")), 1), L(oS, {
					documentId: g.value && E.value ? E.value.id : w.value.id,
					documentType: g.value ? "recurring" : w.value.invoiceType,
					refreshKey: fe.value
				}, null, 8, [
					"documentId",
					"documentType",
					"refreshKey"
				])])) : q("", !0),
				n("div", tj, [_.value && !R.value ? (Y(), z(H(J), {
					key: 0,
					variant: "primary",
					disabled: M.value,
					onClick: t[51] ||= (e) => xr()
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])) : g.value ? (Y(), V(P, { key: 1 }, [R.value ? q("", !0) : (Y(), z(H(J), {
					key: 0,
					disabled: M.value,
					onClick: t[52] ||= (e) => xr()
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])), E.value && ht.value ? (Y(), z(H(J), {
					key: 1,
					variant: "error",
					disabled: M.value,
					onClick: Tr
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Löschen")), 1)]),
					_: 1
				}, 8, ["disabled"])) : q("", !0)], 64)) : R.value ? w.value && !_.value ? (Y(), V(P, { key: 3 }, [
					ht.value && H(T_)() && !p.value && w.value.invoiceType === "invoice" && w.value.status === "committed" ? (Y(), z(H(J), {
						key: 0,
						onClick: li
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Als Serie anlegen")), 1)]),
						_: 1
					})) : q("", !0),
					L(H(J), { onClick: ci }, {
						icon: j(() => [L(h0, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "PDF herunterladen")), 1)]),
						_: 1
					}),
					L(H(J), {
						variant: p.value ? "secondary" : "primary",
						disabled: et.value,
						onClick: t[54] ||= (e) => nt.value = !0
					}, {
						icon: j(() => [L(b3, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "An Kunde senden")), 1)]),
						_: 1
					}, 8, ["variant", "disabled"]),
					p.value ? q("", !0) : (Y(), z(H(J), {
						key: 1,
						onClick: si
					}, {
						icon: j(() => [L(nf, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "E-Rechnung prüfen")), 1)]),
						_: 1
					})),
					on.value ? (Y(), z(H(J), {
						key: 2,
						disabled: tt.value,
						onClick: Si
					}, {
						icon: j(() => [L(T3, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "An DATEV senden")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0),
					w.value.invoiceType === "invoice" && w.value.status === "committed" ? (Y(), z(H(J), {
						key: 3,
						variant: "error",
						disabled: M.value,
						onClick: Er
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Stornieren")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0),
					p.value ? (Y(), V(P, { key: 4 }, [
						oi.value ? (Y(), z(H(J), {
							key: 0,
							disabled: M.value,
							onClick: di
						}, {
							icon: j(() => [L(dy, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "Annehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0),
						oi.value ? (Y(), z(H(J), {
							key: 1,
							disabled: M.value,
							onClick: fi
						}, {
							icon: j(() => [L(gy, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "Ablehnen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0),
						ii.value ? (Y(), z(H(J), {
							key: 2,
							disabled: M.value,
							onClick: ti
						}, {
							icon: j(() => [L(p6, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "Revidieren")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0),
						ai.value && ht.value && H(E_)() ? (Y(), z(H(J), {
							key: 3,
							disabled: M.value,
							"data-test": "quote-order",
							onClick: mi
						}, {
							icon: j(() => [L(op, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "Auftrag anlegen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0),
						ai.value ? (Y(), z(H(J), {
							key: 4,
							variant: "primary",
							disabled: M.value,
							onClick: ei
						}, {
							icon: j(() => [L(c6, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "In Rechnung übernehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0)
					], 64)) : q("", !0)
				], 64)) : q("", !0) : (Y(), V(P, { key: 2 }, [
					L(H(J), {
						disabled: M.value,
						onClick: t[53] ||= (e) => xr()
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					L(H(J), {
						disabled: M.value,
						onClick: Sr
					}, {
						icon: j(() => [L(r6, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "Vorschau")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					L(H(J), {
						variant: "primary",
						disabled: M.value || bt.value || k.value.length > 0 || U.value,
						onClick: wr
					}, {
						icon: j(() => [L(Cf, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "Festschreiben")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					w.value ? (Y(), z(H(J), {
						key: 0,
						variant: "error",
						disabled: M.value,
						onClick: Tr
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0)
				], 64))]),
				L(f1, {
					open: N.value === "finalize",
					name: p.value ? H(y)("rechnungswerk", "Angebot festschreiben") : H(y)("rechnungswerk", "Rechnung festschreiben"),
					message: un.value,
					confirmLabel: H(y)("rechnungswerk", "Festschreiben"),
					onClose: t[55] ||= (e) => N.value = null,
					onConfirm: ui
				}, {
					default: j(() => [cn.value ? (Y(), z(H(Q), {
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
				L(f1, {
					open: N.value === "delete",
					name: g.value ? H(y)("rechnungswerk", "Serie löschen") : p.value ? H(y)("rechnungswerk", "Angebot löschen") : H(y)("rechnungswerk", "Entwurf löschen"),
					message: g.value ? H(y)("rechnungswerk", "Nur eine Serie ohne bereits erzeugte Läufe kann gelöscht werden.") : p.value ? H(y)("rechnungswerk", "Diesen Angebots-Entwurf wirklich löschen?") : H(y)("rechnungswerk", "Diesen Entwurf wirklich löschen?"),
					confirmLabel: H(y)("rechnungswerk", "Löschen"),
					destructive: "",
					onClose: t[56] ||= (e) => N.value = null,
					onConfirm: vi
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(f1, {
					open: N.value === "cancel",
					name: H(y)("rechnungswerk", "Rechnung stornieren"),
					message: H(y)("rechnungswerk", "Es wird ein Stornobeleg erstellt und diese Rechnung als storniert markiert. Fortfahren?"),
					confirmLabel: H(y)("rechnungswerk", "Stornorechnung erstellen"),
					destructive: "",
					onClose: t[57] ||= (e) => N.value = null,
					onConfirm: xi
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(c9, {
					open: N.value === "debitReturn",
					number: w.value?.number ?? null,
					sequenceType: null,
					onClose: t[58] ||= (e) => N.value = null,
					onConfirm: bi
				}, null, 8, ["open", "number"]),
				L(f1, {
					open: N.value === "convert",
					name: H(y)("rechnungswerk", "In Rechnung übernehmen"),
					message: H(y)("rechnungswerk", "Aus diesem Angebot wird ein neuer Rechnungs-Entwurf mit denselben Positionen erstellt. Das Angebot wird als „übernommen“ markiert. Fortfahren?"),
					confirmLabel: H(y)("rechnungswerk", "Rechnung erstellen"),
					onClose: t[59] ||= (e) => N.value = null,
					onConfirm: pi
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(f1, {
					open: N.value === "order",
					name: H(y)("rechnungswerk", "Auftrag anlegen"),
					message: H(y)("rechnungswerk", "Aus diesem Angebot wird ein Auftrag, den du in Abschlägen abrechnen kannst. Das Angebot wird als „übernommen“ markiert."),
					confirmLabel: H(y)("rechnungswerk", "Auftrag anlegen"),
					onClose: t[61] ||= (e) => N.value = null,
					onConfirm: hi
				}, {
					default: j(() => [n("label", nj, [n("span", null, W(H(y)("rechnungswerk", "Bezeichnung des Auftrags")), 1), X(n("input", {
						"onUpdate:modelValue": t[60] ||= (e) => be.value = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						"data-test": "quote-order-title"
					}, null, 512), [[D, be.value]])])]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(f1, {
					open: N.value === "revise",
					name: H(y)("rechnungswerk", "Angebot revidieren"),
					message: H(y)("rechnungswerk", "Es wird eine überarbeitbare Kopie als neue Angebots-Revision erstellt. Beim Festschreiben erhält sie eine Revisionsnummer (z. B. AN-…-1) und dieses Angebot wird als „revidiert“ markiert. Fortfahren?"),
					confirmLabel: H(y)("rechnungswerk", "Revision erstellen"),
					onClose: t[62] ||= (e) => N.value = null,
					onConfirm: gi
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(f1, {
					open: N.value === "catchUp",
					name: H(y)("rechnungswerk", "Verpasste Termine nachholen"),
					message: H(y)("rechnungswerk", "Der erste Termin liegt in der Vergangenheit. Standardmäßig wird der nächste künftige Termin verwendet. Verpasste Termine als Entwürfe nachholen?"),
					confirmLabel: H(y)("rechnungswerk", "Speichern"),
					onClose: ni,
					onConfirm: ri
				}, {
					default: j(() => [n("label", rj, [X(n("input", {
						"onUpdate:modelValue": t[63] ||= (e) => de.value = e,
						type: "checkbox",
						"data-test": "recurring-catch-up"
					}, null, 512), [[at, de.value]]), B(" " + W(H(y)("rechnungswerk", "Verpasste Termine als Entwürfe nachholen")), 1)])]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(f1, {
					open: N.value === "leave",
					name: H(y)("rechnungswerk", "Ungespeicherte Änderungen"),
					message: H(y)("rechnungswerk", "Deine Änderungen sind noch nicht gespeichert. Wenn du die Seite verlässt, gehen sie verloren."),
					cancelLabel: H(y)("rechnungswerk", "Weiter bearbeiten"),
					confirmLabel: H(y)("rechnungswerk", "Verwerfen"),
					destructive: "",
					onClose: t[64] ||= (e) => yr(!1),
					onConfirm: t[65] ||= (e) => yr(!0)
				}, null, 8, [
					"open",
					"name",
					"message",
					"cancelLabel",
					"confirmLabel"
				]),
				g.value ? q("", !0) : (Y(), z(E5, {
					key: 22,
					open: nt.value,
					invoice: w.value,
					defaultBody: fn.value,
					snippets: te.value,
					saving: et.value,
					kind: p.value ? "quote" : "invoice",
					onClose: t[66] ||= (e) => nt.value = !1,
					onSend: _i
				}, null, 8, [
					"open",
					"invoice",
					"defaultBody",
					"snippets",
					"saving",
					"kind"
				])),
				g.value ? q("", !0) : (Y(), z(H(bn), {
					key: 23,
					open: rt.value,
					name: H(y)("rechnungswerk", "Vorschau (Entwurf)"),
					size: "large",
					"onUpdate:open": Cr
				}, {
					default: j(() => [it.value ? (Y(), V("iframe", {
						key: 0,
						src: it.value,
						class: "preview-frame",
						title: H(y)("rechnungswerk", "Vorschau (Entwurf)")
					}, null, 8, ij)) : q("", !0)]),
					_: 1
				}, 8, ["open", "name"]))
			]);
		};
	}
}), [["__scopeId", "data-v-407e8c31"]]), oj = { class: "rw-view" }, sj = { class: "rw-view__head" }, cj = { key: 2 }, lj = { class: "rw-filterbar" }, uj = ["onClick"], dj = { class: "rw-chip__n" }, fj = { class: "rw-table-wrap" }, pj = { class: "rw-table" }, mj = { class: "num" }, hj = ["onClick"], gj = { class: "rw-status-cell" }, _j = { class: "rw-qstatus-text" }, vj = { class: "rw-nowrap" }, yj = { class: "num" }, bj = { class: "rw-col-actions" }, xj = { class: "rw-actions" }, Sj = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "QuotesView",
	setup(e) {
		let t = hs(), r = xS(), i = T(""), a = [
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
		], o = T("all"), s = (e) => e.quoteStatus === "open" || e.quoteStatus === "expired", c = A(() => {
			let e = {
				all: r.quotes.length,
				open: 0,
				accepted: 0,
				rejected: 0,
				converted: 0
			};
			for (let t of r.quotes) s(t) && e.open++, t.quoteStatus === "accepted" && e.accepted++, t.quoteStatus === "rejected" && e.rejected++, t.quoteStatus === "converted" && e.converted++;
			return e;
		}), u = A(() => {
			switch (o.value) {
				case "open": return r.quotes.filter(s);
				case "accepted": return r.quotes.filter((e) => e.quoteStatus === "accepted");
				case "rejected": return r.quotes.filter((e) => e.quoteStatus === "rejected");
				case "converted": return r.quotes.filter((e) => e.quoteStatus === "converted");
				default: return r.quotes;
			}
		}), d = (e) => e.status === "committed" && (e.quoteStatus === "open" || e.quoteStatus === "expired" || e.quoteStatus === "accepted"), p = {
			draft: T0,
			open: pv,
			expired: Cv,
			accepted: cv,
			rejected: rv,
			converted: c6,
			superseded: p6
		}, m = (e) => e ? p[e] ?? T0 : T0, h = (e) => e ? y("rechnungswerk", m2[e] ?? e) : "";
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
		return (e, s) => (Y(), V("div", oj, [
			n("div", sj, [n("h2", null, W(H(y)("rechnungswerk", "Angebote")), 1), L(H(J), {
				variant: "primary",
				onClick: _
			}, {
				icon: j(() => [L(u0, { size: 20 })]),
				default: j(() => [B(" " + W(H(y)("rechnungswerk", "Neues Angebot")), 1)]),
				_: 1
			})]),
			i.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : q("", !0),
			!H(r).loading && H(r).quotes.length === 0 ? (Y(), z(H(be), {
				key: 1,
				name: H(y)("rechnungswerk", "Noch keine Angebote"),
				description: H(y)("rechnungswerk", "Lege dein erstes Angebot an.")
			}, {
				icon: j(() => [L(Eu, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(r).quotes.length > 0 ? (Y(), V("div", cj, [n("div", lj, [(Y(), V(P, null, l(a, (e) => n("button", {
				key: e.key,
				class: K(["rw-chip", { "rw-chip--active": o.value === e.key }]),
				onClick: (t) => o.value = e.key
			}, [B(W(H(y)("rechnungswerk", e.label)) + " ", 1), n("span", dj, W(c.value[e.key]), 1)], 10, uj)), 64))]), n("div", fj, [n("table", pj, [n("thead", null, [n("tr", null, [
				n("th", null, W(H(y)("rechnungswerk", "Status")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Nummer")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Datum")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Gültig bis")), 1),
				n("th", mj, W(H(y)("rechnungswerk", "Brutto")), 1),
				s[0] ||= n("th", { class: "rw-col-actions" }, null, -1)
			])]), n("tbody", null, [(Y(!0), V(P, null, l(u.value, (e) => (Y(), V("tr", {
				key: e.id,
				class: K(["rw-row-clickable", { "rw-row--overdue": e.quoteStatus === "expired" }]),
				onClick: (n) => function(e) {
					t.push({
						name: "quote-detail",
						params: { id: String(e) }
					});
				}(e.id)
			}, [
				n("td", null, [n("span", gj, [(Y(), z(f(m(e.quoteStatus)), {
					size: 20,
					class: K(["rw-sicon", `rw-qsicon--${e.quoteStatus}`]),
					title: h(e.quoteStatus)
				}, null, 8, ["class", "title"])), n("span", _j, W(h(e.quoteStatus)), 1)])]),
				n("td", vj, W(e.number ?? H(y)("rechnungswerk", "(Entwurf)")), 1),
				n("td", null, W(e.recipientName ?? "—"), 1),
				n("td", null, W(g(e.issueDate ?? e.createdAt)), 1),
				n("td", null, [n("span", { class: K({ "rw-amt-overdue": e.quoteStatus === "expired" }) }, W(g(e.validUntil)), 3)]),
				n("td", yj, W(H($)(e.totalCents)), 1),
				n("td", bj, [n("div", xj, [d(e) ? (Y(), z(H(J), {
					key: 0,
					variant: "tertiary",
					"aria-label": H(y)("rechnungswerk", "In Rechnung übernehmen"),
					title: H(y)("rechnungswerk", "In Rechnung übernehmen"),
					onClick: F((t) => v(e.id), ["stop"])
				}, {
					icon: j(() => [L(c6, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])) : q("", !0), e.status === "draft" ? q("", !0) : (Y(), z(H(J), {
					key: 1,
					variant: "tertiary",
					"aria-label": H(y)("rechnungswerk", "PDF herunterladen"),
					title: H(y)("rechnungswerk", "PDF herunterladen"),
					onClick: F((t) => function(e) {
						yS(e);
					}(e.id), ["stop"])
				}, {
					icon: j(() => [L(h0, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				]))])])
			], 10, hj))), 128))])])])])) : q("", !0)
		]));
	}
}), [["__scopeId", "data-v-c26e3d67"]]), Cj = {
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
}, wj = ["aria-hidden", "aria-label"], Tj = [
	"fill",
	"width",
	"height"
], Ej = { key: 0 }, eM = /*#__PURE__*/ Z(Cj, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", Ej, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" }, null, -1)], 8, Tj))], 16, wj);
}]]), tM = {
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
}, nM = ["aria-hidden", "aria-label"], rM = [
	"fill",
	"width",
	"height"
], iM = { key: 0 }, aM = /*#__PURE__*/ Z(tM, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", iM, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" }, null, -1)], 8, rM))], 16, nM);
}]]), oM = {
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
}, sM = ["aria-hidden", "aria-label"], cM = [
	"fill",
	"width",
	"height"
], lM = { key: 0 }, uM = /*#__PURE__*/ Z(oM, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", lM, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2M15 16L13 20H10L12 16H9V11H15V16M13 9V3.5L18.5 9H13Z" }, null, -1)], 8, cM))], 16, sM);
}]]), dM = {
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
}, fM = ["aria-hidden", "aria-label"], pM = [
	"fill",
	"width",
	"height"
], mM = { key: 0 }, hM = /*#__PURE__*/ Z(dM, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", mM, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z" }, null, -1)], 8, pM))], 16, fM);
}]]), gM = (e) => "?" + new URLSearchParams({
	from: e.from,
	to: e.to,
	basis: e.basis
}).toString(), _M = (e) => _m("/reports" + gM(e)), vM = (e, t) => {
	let n = document.createElement("a");
	n.href = hm(`/reports/${e}`) + gM(t), n.download = "", n.rel = "noopener", n.style.display = "none", document.body.appendChild(n), n.click(), n.remove();
};
// src/utils/reportPeriod.ts
function yM(e) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${String(e.getFullYear()).padStart(4, "0")}-${t}-${n}`;
}
function bM(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r, 12);
}
function xM(e, t) {
	let n = t.getFullYear(), r = t.getMonth();
	switch (e) {
		case "year": return {
			from: yM(new Date(n, 0, 1, 12)),
			to: yM(new Date(n, 11, 31, 12))
		};
		case "quarter": {
			let e = r - r % 3;
			return {
				from: yM(new Date(n, e, 1, 12)),
				to: yM(new Date(n, e + 3, 0, 12))
			};
		}
		case "month": return {
			from: yM(new Date(n, r, 1, 12)),
			to: yM(new Date(n, r + 1, 0, 12))
		};
		case "week": {
			let e = (t.getDay() + 6) % 7, i = new Date(n, r, t.getDate() - e, 12), a = new Date(i.getFullYear(), i.getMonth(), i.getDate() + 6, 12);
			return {
				from: yM(i),
				to: yM(a)
			};
		}
	}
}
function SM(e, t, n) {
	let r = bM(t.from);
	switch (e) {
		case "year": return xM(e, new Date(r.getFullYear() + n, 0, 1, 12));
		case "quarter": return xM(e, new Date(r.getFullYear(), r.getMonth() + 3 * n, 1, 12));
		case "month": return xM(e, new Date(r.getFullYear(), r.getMonth() + n, 1, 12));
		case "week": return xM(e, new Date(r.getFullYear(), r.getMonth(), r.getDate() + 7 * n, 12));
	}
}
function CM(e) {
	let t = new Date(e.getFullYear(), e.getMonth(), e.getDate() + 3 - (e.getDay() + 6) % 7, 12), n = t.getFullYear(), r = new Date(n, 0, 1, 12), i = Math.round((t.getTime() - r.getTime()) / 864e5);
	return {
		week: Math.floor(i / 7) + 1,
		year: n
	};
}
function wM(e) {
	return Math.floor(e.getMonth() / 3) + 1;
}
// src/views/ReportsView.vue?vue&type=script&setup=true&lang.ts
var TM = { class: "rw-view" }, EM = { class: "rw-view__head" }, eN = { class: "rw-toolbar" }, tN = ["aria-label"], nN = ["aria-pressed", "onClick"], rN = ["aria-label"], iN = ["aria-pressed", "onClick"], aN = {
	key: 0,
	class: "rw-toolbar__nav"
}, oN = ["aria-label"], sN = ["aria-label"], cN = {
	key: 1,
	class: "rw-toolbar__nav"
}, lN = {
	class: "rw-period",
	"aria-live": "polite"
}, uN = { class: "rw-period__label" }, dN = { class: "rw-hint" }, fN = { class: "rw-hint" }, pN = ["aria-busy"], mN = { class: "rw-kpi" }, hN = { class: "rw-kpi__lab" }, gN = { class: "rw-kpi__num" }, _N = { class: "rw-kpi" }, vN = { class: "rw-kpi__lab" }, yN = { class: "rw-kpi__num" }, bN = { class: "rw-kpi" }, xN = { class: "rw-kpi__lab" }, SN = { class: "rw-kpi__num" }, CN = { class: "rw-kpi" }, wN = { class: "rw-kpi__lab" }, TN = { class: "rw-kpi__num" }, EN = ["aria-busy"], eP = { class: "rw-section" }, tP = { class: "rw-table-wrap" }, nP = { class: "rw-table" }, rP = { class: "num" }, iP = { class: "num" }, aP = { class: "num" }, oP = { class: "num" }, sP = { class: "num" }, cP = { class: "num" }, lP = { class: "rw-report-sum" }, uP = { class: "num" }, dP = { class: "num" }, fP = { class: "num" }, pP = {
	key: 0,
	class: "rw-section"
}, mP = { class: "rw-table-wrap" }, hP = { class: "rw-table" }, gP = { class: "num" }, _P = { class: "num" }, vP = { class: "num" }, yP = { class: "num" }, bP = { class: "num" }, xP = { class: "num" }, SP = { class: "num" }, CP = { class: "num" }, wP = { class: "rw-section" }, TP = { class: "rw-table-wrap" }, EP = { class: "rw-table" }, eF = { class: "num" }, tF = { class: "num" }, nF = { class: "num" }, rF = ["onClick"], iF = {
	key: 0,
	class: "rw-pill"
}, aF = {
	key: 1,
	class: "rw-pill"
}, oF = {
	key: 2,
	class: "rw-pill"
}, sF = {
	key: 3,
	class: "rw-pill"
}, cF = {
	key: 4,
	class: "rw-subline"
}, lF = {
	key: 0,
	class: "rw-subline"
}, uF = { class: "num" }, dF = { class: "num" }, fF = { class: "num" }, pF = /* @__PURE__ */ U({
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
		}], i = hs(), a = w2(), o = T(/* @__PURE__ */ new Date()), s = T("year"), c = T("issue"), u = T(xM("year", o.value)), d = T(u.value.from), f = T(u.value.to), p = T(null), h = T(!1), g = T(""), _ = A(() => s.value === "custom" ? !d.value || !f.value || d.value > f.value ? null : {
			from: d.value,
			to: f.value,
			basis: c.value
		} : {
			...u.value,
			basis: c.value
		}), v = A(() => s.value === "custom" && !!d.value && !!f.value && d.value > f.value), b = A(() => _.value !== null && !!p.value && p.value.rows.length > 0);
		function x(e) {
			e === "custom" ? s.value !== "custom" && (d.value = u.value.from, f.value = u.value.to) : u.value = xM(e, o.value), s.value = e;
		}
		function S(e) {
			s.value !== "custom" && (u.value = SM(s.value, u.value, e));
		}
		let ee = A(() => s.value === "custom" || u.value.from === xM(s.value, o.value).from), te = (e) => bM(e).toLocaleDateString();
		function ne(e) {
			return bM(`${e}-01`).toLocaleDateString(void 0, {
				month: "long",
				year: "numeric"
			});
		}
		let re = A(() => {
			let e = bM(u.value.from);
			switch (s.value) {
				case "year": return String(e.getFullYear());
				case "quarter": return y("rechnungswerk", "{quarter}. Quartal {year}", {
					quarter: String(wM(e)),
					year: String(e.getFullYear())
				});
				case "month": return ne(u.value.from.slice(0, 7));
				case "week": {
					let { week: t, year: n } = CM(e);
					return y("rechnungswerk", "KW {week}/{year}", {
						week: String(t),
						year: String(n)
					});
				}
				default: return "";
			}
		}), w = A(() => `${te(u.value.from)} – ${te(u.value.to)}`), E = A(() => c.value === "payment" ? y("rechnungswerk", "Was im Zeitraum bezahlt wurde (Ist-Versteuerung, EÜR).") : y("rechnungswerk", "Was im Zeitraum in Rechnung gestellt wurde, Stornos abgezogen.")), ie = A(() => c.value === "payment" ? y("rechnungswerk", "In diesem Zeitraum ist keine Rechnung als bezahlt markiert.") : y("rechnungswerk", "In diesem Zeitraum wurde keine Rechnung festgeschrieben.")), ae = 0;
		async function oe() {
			let e = _.value;
			if (e === null) return;
			let t = ++ae;
			h.value = !0, g.value = "";
			try {
				let n = await _M(e);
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
			e && (o.value = bM(e), s.value !== "custom" && (u.value = xM(s.value, o.value))), C(_, oe), await oe();
		});
		function se(e) {
			_.value !== null && vM(e, _.value);
		}
		return (e, a) => (Y(), V("div", TM, [
			n("div", EM, [n("h2", null, W(H(y)("rechnungswerk", "Auswertung")), 1), L(H(m), {
				menuName: H(y)("rechnungswerk", "Exportieren"),
				disabled: !b.value
			}, {
				icon: j(() => [L(h0, { size: 20 })]),
				default: j(() => [L(H(ge), {
					closeAfterClick: !0,
					onClick: a[0] ||= (e) => se("csv")
				}, {
					icon: j(() => [L(uM, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Als CSV")), 1)]),
					_: 1
				}), L(H(ge), {
					closeAfterClick: !0,
					onClick: a[1] ||= (e) => se("pdf")
				}, {
					icon: j(() => [L(hM, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Als PDF")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, ["menuName", "disabled"])]),
			n("div", eN, [
				n("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": H(y)("rechnungswerk", "Zeitraum")
				}, [(Y(), V(P, null, l(t, (e) => n("button", {
					key: e.key,
					type: "button",
					class: K(["rw-seg__btn", { active: s.value === e.key }]),
					"aria-pressed": s.value === e.key,
					onClick: (t) => x(e.key)
				}, W(H(y)("rechnungswerk", e.label)), 11, nN)), 64))], 8, tN),
				n("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": H(y)("rechnungswerk", "Grundlage")
				}, [(Y(), V(P, null, l(r, (e) => n("button", {
					key: e.key,
					type: "button",
					class: K(["rw-seg__btn", { active: c.value === e.key }]),
					"aria-pressed": c.value === e.key,
					onClick: (t) => c.value = e.key
				}, W(H(y)("rechnungswerk", e.label)), 11, iN)), 64))], 8, rN),
				s.value === "custom" ? (Y(), V("div", aN, [
					X(n("input", {
						"onUpdate:modelValue": a[2] ||= (e) => d.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": H(y)("rechnungswerk", "Von")
					}, null, 8, oN), [[D, d.value]]),
					a[7] ||= n("span", null, "–", -1),
					X(n("input", {
						"onUpdate:modelValue": a[3] ||= (e) => f.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": H(y)("rechnungswerk", "Bis")
					}, null, 8, sN), [[D, f.value]])
				])) : (Y(), V("div", cN, [
					L(H(J), {
						variant: "tertiary",
						"aria-label": H(y)("rechnungswerk", "Vorheriger Zeitraum"),
						title: H(y)("rechnungswerk", "Vorheriger Zeitraum"),
						onClick: a[4] ||= (e) => S(-1)
					}, {
						icon: j(() => [L(eM, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					n("div", lN, [n("span", uN, W(re.value), 1), n("span", dN, W(w.value), 1)]),
					L(H(J), {
						variant: "tertiary",
						"aria-label": H(y)("rechnungswerk", "Nächster Zeitraum"),
						title: H(y)("rechnungswerk", "Nächster Zeitraum"),
						onClick: a[5] ||= (e) => S(1)
					}, {
						icon: j(() => [L(aM, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					ee.value ? q("", !0) : (Y(), z(H(J), {
						key: 0,
						variant: "tertiary",
						onClick: a[6] ||= (e) => x(s.value)
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Heute")), 1)]),
						_: 1
					}))
				]))
			]),
			n("p", fN, W(E.value), 1),
			c.value === "payment" ? (Y(), z(H(Q), {
				key: 0,
				type: "info",
				text: H(y)("rechnungswerk", "Hier zählen nur Rechnungen, die als bezahlt markiert sind. Ohne gepflegtes Zahldatum fehlt eine Rechnung in dieser Ansicht.")
			}, null, 8, ["text"])) : q("", !0),
			v.value ? (Y(), z(H(Q), {
				key: 1,
				type: "warning",
				text: H(y)("rechnungswerk", "Der Beginn des Zeitraums liegt nach seinem Ende.")
			}, null, 8, ["text"])) : q("", !0),
			g.value ? (Y(), z(H(Q), {
				key: 2,
				type: "error",
				text: g.value
			}, null, 8, ["text"])) : q("", !0),
			h.value && !p.value ? (Y(), z(H(Ce), {
				key: 3,
				size: 44,
				class: "rw-report-loading"
			})) : q("", !0),
			p.value ? (Y(), V(P, { key: 4 }, [n("div", {
				class: K(["rw-kpis", { "rw-report--stale": h.value || v.value }]),
				"aria-busy": h.value
			}, [
				n("div", mN, [n("div", hN, W(H(y)("rechnungswerk", "Netto")), 1), n("div", gN, W(H($)(p.value.totals.netCents)), 1)]),
				n("div", _N, [n("div", vN, W(H(y)("rechnungswerk", "USt")), 1), n("div", yN, W(H($)(p.value.totals.taxCents)), 1)]),
				n("div", bN, [n("div", xN, W(H(y)("rechnungswerk", "Brutto")), 1), n("div", SN, W(H($)(p.value.totals.grossCents)), 1)]),
				n("div", CN, [n("div", wN, W(H(y)("rechnungswerk", "Belege")), 1), n("div", TN, W(p.value.totals.count), 1)])
			], 10, pN), p.value.rows.length === 0 ? (Y(), z(H(be), {
				key: 0,
				name: H(y)("rechnungswerk", "Keine Belege im Zeitraum."),
				description: ie.value
			}, {
				icon: j(() => [L(wd, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : (Y(), V("div", {
				key: 1,
				class: K({ "rw-report--stale": h.value || v.value }),
				"aria-busy": h.value
			}, [
				n("section", eP, [n("h3", null, W(H(y)("rechnungswerk", "Nach Steuersatz")), 1), n("div", tP, [n("table", nP, [n("thead", null, [n("tr", null, [
					n("th", null, W(H(y)("rechnungswerk", "Steuerfall")), 1),
					n("th", rP, W(H(y)("rechnungswerk", "Netto")), 1),
					n("th", iP, W(H(y)("rechnungswerk", "USt")), 1),
					n("th", aP, W(H(y)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(Y(!0), V(P, null, l(p.value.taxGroups, (e) => (Y(), V("tr", { key: `${e.category}:${e.rateBp}` }, [
					n("td", null, W(e.label), 1),
					n("td", oP, W(H($)(e.netCents)), 1),
					n("td", sP, W(H($)(e.taxCents)), 1),
					n("td", cP, W(H($)(e.netCents + e.taxCents)), 1)
				]))), 128)), n("tr", lP, [
					n("td", null, W(H(y)("rechnungswerk", "Summe")), 1),
					n("td", uP, W(H($)(p.value.totals.netCents)), 1),
					n("td", dP, W(H($)(p.value.totals.taxCents)), 1),
					n("td", fP, W(H($)(p.value.totals.grossCents)), 1)
				])])])])]),
				p.value.months.length > 1 ? (Y(), V("section", pP, [n("h3", null, W(H(y)("rechnungswerk", "Nach Monat")), 1), n("div", mP, [n("table", hP, [n("thead", null, [n("tr", null, [
					n("th", null, W(H(y)("rechnungswerk", "Monat")), 1),
					n("th", gP, W(H(y)("rechnungswerk", "Belege")), 1),
					n("th", _P, W(H(y)("rechnungswerk", "Netto")), 1),
					n("th", vP, W(H(y)("rechnungswerk", "USt")), 1),
					n("th", yP, W(H(y)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(Y(!0), V(P, null, l(p.value.months, (e) => (Y(), V("tr", { key: e.month }, [
					n("td", null, W(ne(e.month)), 1),
					n("td", bP, W(e.count), 1),
					n("td", xP, W(H($)(e.netCents)), 1),
					n("td", SP, W(H($)(e.taxCents)), 1),
					n("td", CP, W(H($)(e.grossCents)), 1)
				]))), 128))])])])])) : q("", !0),
				n("section", wP, [n("h3", null, W(H(y)("rechnungswerk", "Belege")), 1), n("div", TP, [n("table", EP, [n("thead", null, [n("tr", null, [
					n("th", null, W(c.value === "payment" ? H(y)("rechnungswerk", "Zahldatum") : H(y)("rechnungswerk", "Rechnungsdatum")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Nummer")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
					n("th", eF, W(H(y)("rechnungswerk", "Netto")), 1),
					n("th", tF, W(H(y)("rechnungswerk", "USt")), 1),
					n("th", nF, W(H(y)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(Y(!0), V(P, null, l(p.value.rows, (e) => (Y(), V("tr", {
					key: e.id,
					class: "rw-row-clickable",
					onClick: (t) => function(e) {
						i.push({
							name: "invoice-detail",
							params: { id: String(e) }
						});
					}(e.id)
				}, [
					n("td", null, W(te(e.date)), 1),
					n("td", null, [
						B(W(e.number) + " ", 1),
						e.billingKind === "partial" ? (Y(), V("span", iF, W(H(y)("rechnungswerk", "Abschlag")), 1)) : e.billingKind === "final" ? (Y(), V("span", aF, W(H(y)("rechnungswerk", "Schlussrechnung")), 1)) : q("", !0),
						e.invoiceType === "cancellation" ? (Y(), V("span", oF, W(H(y)("rechnungswerk", "Storno")), 1)) : e.status === "cancelled" ? (Y(), V("span", sF, W(H(y)("rechnungswerk", "Storniert")), 1)) : q("", !0),
						e.billingKind === "partial" && c.value !== "payment" ? (Y(), V("div", cF, W(H(y)("rechnungswerk", "zählt am Zahlungstag")), 1)) : q("", !0)
					]),
					n("td", null, [B(W(e.recipientName ?? "—") + " ", 1), e.taxLabel ? (Y(), V("div", lF, W(e.taxLabel), 1)) : q("", !0)]),
					n("td", uF, W(H($)(e.netCents)), 1),
					n("td", dF, W(H($)(e.taxCents)), 1),
					n("td", fF, W(H($)(e.grossCents)), 1)
				], 8, rF))), 128))])])])])
			], 10, EN))], 64)) : q("", !0)
		]));
	}
}), mF = { class: "product-modal" }, hF = { class: "field" }, gF = { class: "field" }, _F = { class: "field-row" }, vF = { class: "field" }, yF = ["value"], bF = { class: "field" }, xF = { class: "field" }, SF = ["value"], CF = { class: "field" }, wF = ["placeholder"], TF = { class: "hint" }, EF = { class: "actions" }, eI = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "ProductEditModal",
	props: {
		open: { type: Boolean },
		product: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = w2(), i = e, a = t, o = T(null), s = Tn({
			name: "",
			description: "",
			defaultUnitCode: "C62",
			defaultUnitLabel: "",
			defaultTaxRateBp: 1900
		}), c = T("0,00");
		function u() {
			h1(c.value) !== null && (c.value = S1(C1(c.value)));
		}
		let d = A(() => i.product ? y("rechnungswerk", "Produkt bearbeiten") : y("rechnungswerk", "Produkt anlegen")), f = A(() => s.name.trim() !== "");
		C(() => i.open, (e) => {
			if (!e) return;
			let t = i.product;
			s.name = t?.name ?? "", s.description = t?.description ?? "", s.defaultUnitCode = t?.defaultUnitCode ?? "C62", s.defaultUnitLabel = t?.defaultUnitLabel ?? "", s.defaultTaxRateBp = t?.defaultTaxRateBp ?? 1900, c.value = S1(t?.defaultPriceE4 ?? 0), gn(() => o.value?.focus());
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
		return (t, i) => e.open ? (Y(), z(H(_r), {
			key: 0,
			name: d.value,
			onKeydown: i[7] ||= E((e) => H(Em)(e, () => t.$emit("close")), ["esc"]),
			onClose: i[8] ||= (e) => t.$emit("close")
		}, {
			default: j(() => [n("div", mF, [
				n("h2", null, W(d.value), 1),
				n("label", hF, [n("span", null, W(H(y)("rechnungswerk", "Name")) + " *", 1), X(n("input", {
					ref_key: "nameInput",
					ref: o,
					"onUpdate:modelValue": i[0] ||= (e) => s.name = e,
					class: "input",
					type: "text"
				}, null, 512), [[D, s.name]])]),
				n("label", gF, [n("span", null, W(H(y)("rechnungswerk", "Beschreibung")), 1), X(n("textarea", {
					"onUpdate:modelValue": i[1] ||= (e) => s.description = e,
					class: "input",
					rows: "2"
				}, null, 512), [[D, s.description]])]),
				n("div", _F, [
					n("label", vF, [n("span", null, W(H(y)("rechnungswerk", "Einheit")), 1), X(n("select", {
						"onUpdate:modelValue": i[2] ||= (e) => s.defaultUnitCode = e,
						class: "input"
					}, [(Y(!0), V(P, null, l(H(o2), (e) => (Y(), V("option", {
						key: e,
						value: e
					}, W(H(y)("rechnungswerk", H(s2)[e])), 9, yF))), 128))], 512), [[S, s.defaultUnitCode]])]),
					n("label", bF, [n("span", null, W(H(y)("rechnungswerk", "Standard-Preis (€)")), 1), X(n("input", {
						"onUpdate:modelValue": i[3] ||= (e) => c.value = e,
						class: "input",
						type: "text",
						inputmode: "decimal",
						onBlur: u
					}, null, 544), [[D, c.value]])]),
					n("label", xF, [n("span", null, W(H(y)("rechnungswerk", "USt-Satz")), 1), X(n("select", {
						"onUpdate:modelValue": i[4] ||= (e) => s.defaultTaxRateBp = e,
						class: "input"
					}, [(Y(!0), V(P, null, l(H(r).rateOptions(s.defaultTaxRateBp), (e) => (Y(), V("option", {
						key: e.rateBp,
						value: e.rateBp
					}, W(H(T1)(e.rateBp)), 9, SF))), 128))], 512), [[
						S,
						s.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])
				]),
				n("label", CF, [
					n("span", null, W(H(y)("rechnungswerk", "Eigene Einheit (optional)")), 1),
					X(n("input", {
						"onUpdate:modelValue": i[5] ||= (e) => s.defaultUnitLabel = e,
						class: "input",
						type: "text",
						maxlength: "64",
						placeholder: H(y)("rechnungswerk", "z. B. Personen, Sitzung")
					}, null, 8, wF), [[D, s.defaultUnitLabel]]),
					n("span", TF, W(H(y)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF. In der E-Rechnung wird die Einheit generisch (Stück) abgebildet, damit sie gültig bleibt.")), 1)
				]),
				n("div", EF, [L(H(J), { onClick: i[6] ||= (e) => t.$emit("close") }, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(H(J), {
					variant: "primary",
					disabled: e.saving || !f.value,
					onClick: p
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : q("", !0);
	}
}), [["__scopeId", "data-v-03ba6684"]]), tI = { class: "rw-view" }, nI = { class: "rw-view__head" }, rI = {
	key: 2,
	class: "rw-table-wrap"
}, iI = { class: "rw-table" }, aI = { class: "num" }, oI = { class: "num" }, sI = ["onClick"], cI = {
	key: 0,
	class: "rw-muted"
}, lI = { class: "num" }, uI = { class: "num" }, dI = { class: "rw-col-actions" }, fI = { class: "rw-actions" }, pI = /* @__PURE__ */ U({
	__name: "ProductsView",
	setup(e) {
		let t = uC(), r = T(!1), i = T(null), a = T(null), o = T(""), s = (e) => s2[e] ?? e;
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
		return (e, c) => (Y(), V("div", tI, [
			n("div", nI, [n("h2", null, W(H(y)("rechnungswerk", "Produkte")), 1), L(H(J), {
				variant: "primary",
				onClick: u
			}, {
				icon: j(() => [L(u0, { size: 20 })]),
				default: j(() => [B(" " + W(H(y)("rechnungswerk", "Produkt anlegen")), 1)]),
				_: 1
			})]),
			o.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : q("", !0),
			!H(t).loading && H(t).products.length === 0 ? (Y(), z(H(be), {
				key: 1,
				name: H(y)("rechnungswerk", "Noch keine Produkte"),
				description: H(y)("rechnungswerk", "Pflege wiederkehrende Leistungen, um sie schnell in Rechnungen zu übernehmen.")
			}, {
				icon: j(() => [L(ld, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(t).products.length > 0 ? (Y(), V("div", rI, [n("table", iI, [n("thead", null, [n("tr", null, [
				n("th", null, W(H(y)("rechnungswerk", "Name")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Einheit")), 1),
				n("th", aI, W(H(y)("rechnungswerk", "Preis")), 1),
				n("th", oI, W(H(y)("rechnungswerk", "USt")), 1),
				c[2] ||= n("th", { class: "num" }, null, -1)
			])]), n("tbody", null, [(Y(!0), V(P, null, l(H(t).products, (e) => (Y(), V("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => function(e) {
					i.value = e, r.value = !0;
				}(e)
			}, [
				n("td", null, [B(W(e.name) + " ", 1), e.description ? (Y(), V("div", cI, W(e.description), 1)) : q("", !0)]),
				n("td", null, W(e.defaultUnitLabel || H(y)("rechnungswerk", s(e.defaultUnitCode))), 1),
				n("td", lI, W(H(w1)(e.defaultPriceE4)), 1),
				n("td", uI, W(H(T1)(e.defaultTaxRateBp)), 1),
				n("td", dI, [n("div", fI, [L(H(J), {
					variant: "tertiary",
					"aria-label": H(y)("rechnungswerk", "Löschen"),
					title: H(y)("rechnungswerk", "Löschen"),
					onClick: F((t) => function(e) {
						a.value = e;
					}(e), ["stop"])
				}, {
					icon: j(() => [L(h3, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, sI))), 128))])])])) : q("", !0),
			L(eI, {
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
			L(f1, {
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
}), mI = {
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
}, hI = ["aria-hidden", "aria-label"], gI = [
	"fill",
	"width",
	"height"
], _I = { key: 0 }, vI = /*#__PURE__*/ Z(mI, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", _I, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z" }, null, -1)], 8, gI))], 16, hI);
}]]), yI = { class: "snippet-modal" }, bI = { class: "field" }, xI = ["placeholder"], SI = { class: "field-row" }, CI = { class: "field" }, wI = ["value"], TI = { class: "field" }, EI = ["value"], eL = { class: "field" }, tL = { class: "hint" }, nL = { class: "actions" }, rL = /*#__PURE__*/ Z(/* @__PURE__ */ U({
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
		}), u = A(() => a.snippet ? y("rechnungswerk", "Textbaustein bearbeiten") : y("rechnungswerk", "Textbaustein anlegen")), d = A(() => c.label.trim() !== "");
		C(() => a.open, (e) => {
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
		return (t, a) => e.open ? (Y(), z(H(_r), {
			key: 0,
			name: u.value,
			onKeydown: a[6] ||= E((e) => H(Em)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[7] ||= (e) => t.$emit("close")
		}, {
			default: j(() => [n("div", yI, [
				n("h2", null, W(u.value), 1),
				n("label", bI, [n("span", null, W(H(y)("rechnungswerk", "Name")) + " *", 1), X(n("input", {
					ref_key: "nameInput",
					ref: s,
					"onUpdate:modelValue": a[0] ||= (e) => c.label = e,
					class: "input",
					type: "text",
					placeholder: H(y)("rechnungswerk", "z. B. Neukunde, Mahnfreundlich")
				}, null, 8, xI), [[D, c.label]])]),
				n("div", SI, [n("label", CI, [n("span", null, W(H(y)("rechnungswerk", "Dokument")), 1), X(n("select", {
					"onUpdate:modelValue": a[1] ||= (e) => c.docType = e,
					class: "input"
				}, [(Y(), V(P, null, l(r, (e) => n("option", {
					key: e,
					value: e
				}, W(H(y)("rechnungswerk", H(u2)[e])), 9, wI)), 64))], 512), [[S, c.docType]])]), n("label", TI, [n("span", null, W(H(y)("rechnungswerk", "Textbereich")), 1), X(n("select", {
					"onUpdate:modelValue": a[2] ||= (e) => c.slot = e,
					class: "input"
				}, [(Y(), V(P, null, l(i, (e) => n("option", {
					key: e,
					value: e
				}, W(H(y)("rechnungswerk", H(d2)[e])), 9, EI)), 64))], 512), [[S, c.slot]])])]),
				n("label", eL, [n("span", null, W(H(y)("rechnungswerk", "Text")), 1), X(n("textarea", {
					"onUpdate:modelValue": a[3] ||= (e) => c.content = e,
					class: "input",
					rows: "6"
				}, null, 512), [[D, c.content]])]),
				L(H(ht), {
					modelValue: c.isDefault,
					"onUpdate:modelValue": a[4] ||= (e) => c.isDefault = e
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Als Standard für neue Dokumente verwenden")), 1)]),
					_: 1
				}, 8, ["modelValue"]),
				n("p", tL, W(H(y)("rechnungswerk", "Der Standard-Baustein füllt neue Dokumente dieses Typs automatisch vor. Je Dokument und Textbereich gibt es genau einen Standard.")), 1),
				n("div", nL, [L(H(J), { onClick: a[5] ||= (e) => t.$emit("close") }, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(H(J), {
					variant: "primary",
					disabled: e.saving || !d.value,
					onClick: f
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : q("", !0);
	}
}), [["__scopeId", "data-v-b60fbea6"]]), iL = { class: "rw-view" }, aL = { class: "rw-view__head" }, oL = { class: "rw-muted rw-intro" }, sL = {
	key: 2,
	class: "rw-snippet-groups"
}, cL = { class: "rw-snippet-group__head" }, lL = { class: "rw-table-wrap" }, uL = { class: "rw-table" }, dL = ["onClick"], fL = {
	key: 0,
	class: "rw-muted rw-snippet-content"
}, pL = { class: "rw-snippet-actions" }, mL = { class: "rw-actions" }, hL = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "TextSnippetsView",
	setup(e) {
		let t = gC(), r = ["invoice", "quote"], i = ["opening", "closing"], a = A(() => {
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
		return (e, r) => (Y(), V("div", iL, [
			n("div", aL, [n("h2", null, W(H(y)("rechnungswerk", "Textbausteine")), 1), L(H(J), {
				variant: "primary",
				onClick: f
			}, {
				icon: j(() => [L(u0, { size: 20 })]),
				default: j(() => [B(" " + W(H(y)("rechnungswerk", "Textbaustein anlegen")), 1)]),
				_: 1
			})]),
			n("p", oL, W(H(y)("rechnungswerk", "Pflege wiederverwendbare Anrede-/Einleitungs- und Schlusstexte – getrennt für Rechnungen und Angebote. Beim Anlegen eines Dokuments füllt der jeweilige Standard-Baustein die Texte vor; weitere Bausteine lassen sich im Editor per Klick einfügen.")), 1),
			u.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: u.value
			}, null, 8, ["text"])) : q("", !0),
			!H(t).loading && H(t).snippets.length === 0 ? (Y(), z(H(be), {
				key: 1,
				name: H(y)("rechnungswerk", "Noch keine Textbausteine"),
				description: H(y)("rechnungswerk", "Lege wiederkehrende Einleitungs- und Schlusstexte an, um sie schnell in Dokumente zu übernehmen.")
			}, {
				icon: j(() => [L(md, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(t).snippets.length > 0 ? (Y(), V("div", sL, [(Y(!0), V(P, null, l(a.value, (e) => (Y(), V("section", {
				key: e.key,
				class: "rw-snippet-group"
			}, [n("h3", cL, [
				B(W(H(y)("rechnungswerk", H(u2)[e.docType])) + " ", 1),
				r[2] ||= n("span", { class: "rw-snippet-group__sep" }, "–", -1),
				B(" " + W(H(y)("rechnungswerk", H(d2)[e.slot])), 1)
			]), n("div", lL, [n("table", uL, [n("tbody", null, [(Y(!0), V(P, null, l(e.items, (e) => (Y(), V("tr", {
				key: e.id,
				class: "rw-row-clickable rw-snippet-row",
				onClick: (t) => function(e) {
					s.value = e, o.value = !0;
				}(e)
			}, [n("td", null, [n("strong", null, W(e.label), 1), e.content ? (Y(), V("div", fL, W(e.content), 1)) : q("", !0)]), n("td", pL, [n("div", mL, [L(H(J), {
				variant: "tertiary",
				"aria-label": e.isDefault ? H(y)("rechnungswerk", "Standard-Vorlage") : H(y)("rechnungswerk", "Als Standard festlegen"),
				title: e.isDefault ? H(y)("rechnungswerk", "Standard-Vorlage") : H(y)("rechnungswerk", "Als Standard festlegen"),
				onClick: F((t) => p(e), ["stop"])
			}, {
				icon: j(() => [e.isDefault ? (Y(), z(lm, {
					key: 0,
					size: 20,
					class: "rw-star rw-star--active"
				})) : (Y(), z(vI, {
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
				onClick: F((t) => function(e) {
					c.value = e;
				}(e), ["stop"])
			}, {
				icon: j(() => [L(h3, { size: 20 })]),
				_: 1
			}, 8, [
				"aria-label",
				"title",
				"onClick"
			])])])], 8, dL))), 128))])])])]))), 128))])) : q("", !0),
			L(rL, {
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
			L(f1, {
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
}), [["__scopeId", "data-v-c438c8e2"]]), gL = {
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
}, _L = ["aria-hidden", "aria-label"], vL = [
	"fill",
	"width",
	"height"
], yL = { key: 0 }, bL = /*#__PURE__*/ Z(gL, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", yL, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14" }, null, -1)], 8, vL))], 16, _L);
}]]), xL = { class: "rw-mandates" }, SL = {
	key: 1,
	class: "rw-mandates__wrap"
}, CL = { class: "rw-mandates__table" }, wL = { class: "rw-mandates__muted" }, TL = { class: "rw-mandates__iban" }, EL = {
	key: 2,
	class: "rw-mandates__muted"
}, eR = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "CustomerMandates",
	props: { customerId: {} },
	setup(e) {
		let t = e, r = T([]), i = T(!1), a = T(!1), o = T(""), s = T(null);
		async function c() {
			try {
				r.value = await h7(t.customerId), o.value = "";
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
					await _7(e.id), await c();
				} catch (e) {
					o.value = e.message ?? y("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					a.value = !1;
				}
			}
		}
		return C(() => t.customerId, c), vr(c), (e, t) => (Y(), V("div", xL, [
			o.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : q("", !0),
			r.value.length > 0 ? (Y(), V("div", SL, [n("table", CL, [n("thead", null, [n("tr", null, [
				n("th", null, W(H(y)("rechnungswerk", "Referenz")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Art")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Konto")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Unterschrift")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Status")), 1)
			])]), n("tbody", null, [(Y(!0), V(P, null, l(r.value, (e) => {
				var t;
				return Y(), V("tr", {
					key: e.id,
					class: K({ "rw-mandates__row--inactive": e.status !== "active" })
				}, [
					n("td", null, W(e.reference), 1),
					n("td", null, [B(W(e.scheme === "B2B" ? y("rechnungswerk", "Firmenlastschrift") : y("rechnungswerk", "Basislastschrift")) + " ", 1), n("div", wL, W(e.recurring ? H(y)("rechnungswerk", "wiederkehrend") : H(y)("rechnungswerk", "einmalig")), 1)]),
					n("td", null, [B(W(e.accountHolder) + " ", 1), n("div", TL, W(e.ibanMasked), 1)]),
					n("td", null, W(function(e) {
						let [t, n, r] = e.split("-").map(Number);
						return new Date(t, n - 1, r).toLocaleDateString();
					}(e.signedAt)), 1),
					n("td", null, [B(W((t = e.status) === "revoked" ? y("rechnungswerk", "Widerrufen") : t === "expired" ? y("rechnungswerk", "Abgelaufen") : t === "completed" ? y("rechnungswerk", "Beendet") : y("rechnungswerk", "Aktiv")) + " ", 1), e.status !== "revoked" && e.status !== "completed" ? (Y(), z(H(J), {
						key: 0,
						variant: "tertiary",
						disabled: a.value,
						onClick: (t) => s.value = e
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Widerrufen")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : q("", !0)])
				], 2);
			}), 128))])])])) : i.value ? (Y(), V("p", EL, W(H(y)("rechnungswerk", "Für diesen Kunden sind keine SEPA-Mandate hinterlegt.")), 1)) : q("", !0),
			L(f1, {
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
}), [["__scopeId", "data-v-4c6d9efd"]]), tR = { class: "customer-modal" }, nR = { class: "form-section" }, rR = { class: "row" }, iR = { class: "field" }, aR = { class: "field" }, oR = { class: "row" }, sR = { class: "field" }, cR = { class: "field" }, lR = { class: "hint" }, uR = { class: "form-section" }, dR = { class: "field" }, fR = ["placeholder"], pR = { class: "hint" }, mR = { class: "field" }, hR = { class: "row" }, gR = { class: "field" }, _R = { class: "field" }, vR = { class: "row" }, yR = { class: "field" }, bR = { class: "form-section" }, xR = { class: "row" }, SR = { class: "field" }, CR = { class: "field" }, wR = { class: "field" }, TR = { class: "form-section" }, ER = { class: "field" }, ez = { class: "row" }, tz = { class: "field" }, nz = { class: "field" }, rz = { class: "field" }, iz = {
	key: 0,
	class: "form-section"
}, az = { class: "hint" }, oz = { class: "form-section" }, sz = { class: "row" }, cz = { class: "field" }, lz = { class: "field" }, uz = { value: "" }, dz = ["value"], fz = { class: "field" }, pz = { class: "actions" }, mz = /*#__PURE__*/ Z(/* @__PURE__ */ U({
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
		let r = w2(), i = C_(), a = e, o = t, s = T(null), c = () => ({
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
		}), u = Tn(c()), d = T(""), f = T(""), p = A(() => a.customer ? y("rechnungswerk", "Kunde bearbeiten") : y("rechnungswerk", "Kunde anlegen")), m = A(() => {
			let e = u.customerNumber.trim().toLowerCase();
			return e !== "" && (a.takenNumbers ?? []).includes(e);
		}), h = A(() => u.customerNumber.trim() !== "" && u.name.trim() !== "" && !m.value);
		C(() => a.open, (e) => {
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
		return (t, a) => e.open ? (Y(), z(H(_r), {
			key: 0,
			name: p.value,
			onKeydown: a[20] ||= E((e) => H(Em)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[21] ||= (e) => t.$emit("close")
		}, {
			default: j(() => [n("div", tR, [
				n("h2", null, W(p.value), 1),
				n("div", nR, [
					n("h3", null, W(H(y)("rechnungswerk", "Stammdaten")), 1),
					n("div", rR, [n("label", iR, [n("span", null, W(H(y)("rechnungswerk", "Kundennr.")) + " *", 1), X(n("input", {
						ref_key: "numberInput",
						ref: s,
						"onUpdate:modelValue": a[0] ||= (e) => u.customerNumber = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.customerNumber]])]), n("label", aR, [n("span", null, W(H(y)("rechnungswerk", "Name / Firma")) + " *", 1), X(n("input", {
						"onUpdate:modelValue": a[1] ||= (e) => u.name = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.name]])])]),
					m.value ? (Y(), z(H(Q), {
						key: 0,
						type: "error",
						text: H(y)("rechnungswerk", "Die Kundennummer {number} ist bereits vergeben. Bitte eine andere wählen.", { number: u.customerNumber.trim() })
					}, null, 8, ["text"])) : q("", !0),
					n("div", oR, [n("label", sR, [n("span", null, W(H(y)("rechnungswerk", "USt-IdNr.")), 1), X(n("input", {
						"onUpdate:modelValue": a[2] ||= (e) => u.vatId = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.vatId]])]), n("label", cR, [
						n("span", null, W(H(y)("rechnungswerk", "Lieferantennummer")), 1),
						X(n("input", {
							"onUpdate:modelValue": a[3] ||= (e) => u.supplierNumber = e,
							class: "input",
							type: "text"
						}, null, 512), [[D, u.supplierNumber]]),
						n("span", lR, W(H(y)("rechnungswerk", "Die Nummer, unter der dieser Kunde uns als Lieferanten führt. Erscheint auf Rechnung und Angebot und in der E-Rechnung.")), 1)
					])])
				]),
				n("div", uR, [
					n("h3", null, W(H(y)("rechnungswerk", "Anschrift")), 1),
					n("label", dR, [
						n("span", null, W(H(y)("rechnungswerk", "Adresszusatz")), 1),
						X(n("input", {
							"onUpdate:modelValue": a[4] ||= (e) => u.addressAddition = e,
							class: "input",
							type: "text",
							placeholder: H(y)("rechnungswerk", "z. Hd. Frau Meyer, Gebäude B, c/o\xA0…")
						}, null, 8, fR), [[D, u.addressAddition]]),
						n("span", pR, W(H(y)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					]),
					n("label", mR, [n("span", null, W(H(y)("rechnungswerk", "Straße & Hausnummer")), 1), X(n("input", {
						"onUpdate:modelValue": a[5] ||= (e) => u.address = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.address]])]),
					n("div", hR, [n("label", gR, [n("span", null, W(H(y)("rechnungswerk", "PLZ")), 1), X(n("input", {
						"onUpdate:modelValue": a[6] ||= (e) => u.postalCode = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.postalCode]])]), n("label", _R, [n("span", null, W(H(y)("rechnungswerk", "Ort")), 1), X(n("input", {
						"onUpdate:modelValue": a[7] ||= (e) => u.city = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.city]])])]),
					n("div", vR, [n("label", yR, [n("span", null, W(H(y)("rechnungswerk", "Land")), 1), L(eb, {
						modelValue: u.country,
						"onUpdate:modelValue": a[8] ||= (e) => u.country = e,
						selectClass: "input"
					}, null, 8, ["modelValue"])])])
				]),
				n("div", bR, [
					n("h3", null, W(H(y)("rechnungswerk", "Ansprechpartner & Kontakt")), 1),
					n("div", xR, [n("label", SR, [n("span", null, W(H(y)("rechnungswerk", "Ansprechpartner")), 1), X(n("input", {
						"onUpdate:modelValue": a[9] ||= (e) => u.contactPerson = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.contactPerson]])]), n("label", CR, [n("span", null, W(H(y)("rechnungswerk", "Telefon")), 1), X(n("input", {
						"onUpdate:modelValue": a[10] ||= (e) => u.phone = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.phone]])])]),
					n("label", wR, [n("span", null, W(H(y)("rechnungswerk", "E-Mail (für Rechnungsversand)")), 1), X(n("input", {
						"onUpdate:modelValue": a[11] ||= (e) => u.email = e,
						class: "input",
						type: "email"
					}, null, 512), [[D, u.email]])])
				]),
				n("div", TR, [
					n("h3", null, W(H(y)("rechnungswerk", "Bankverbindung")), 1),
					n("label", ER, [n("span", null, W(H(y)("rechnungswerk", "Kontoinhaber")), 1), X(n("input", {
						"onUpdate:modelValue": a[12] ||= (e) => u.bankAccountHolder = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.bankAccountHolder]])]),
					n("div", ez, [n("label", tz, [n("span", null, W(H(y)("rechnungswerk", "IBAN")), 1), X(n("input", {
						"onUpdate:modelValue": a[13] ||= (e) => u.iban = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.iban]])]), n("label", nz, [n("span", null, W(H(y)("rechnungswerk", "BIC")), 1), X(n("input", {
						"onUpdate:modelValue": a[14] ||= (e) => u.bic = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.bic]])])]),
					n("label", rz, [n("span", null, W(H(y)("rechnungswerk", "Bank")), 1), X(n("input", {
						"onUpdate:modelValue": a[15] ||= (e) => u.bankName = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.bankName]])])
				]),
				e.customer && H(i) ? (Y(), V("div", iz, [
					n("h3", null, W(H(y)("rechnungswerk", "SEPA-Mandate")), 1),
					n("p", az, W(H(y)("rechnungswerk", "Mandate kommen über die Schnittstelle herein. Hier lassen sie sich ansehen und widerrufen.")), 1),
					L(eR, { customerId: e.customer.id }, null, 8, ["customerId"])
				])) : q("", !0),
				n("div", oz, [
					n("h3", null, W(H(y)("rechnungswerk", "Vorgaben für neue Rechnungen")), 1),
					n("div", sz, [n("label", cz, [n("span", null, W(H(y)("rechnungswerk", "Zahlungsziel (Tage)")), 1), X(n("input", {
						"onUpdate:modelValue": a[16] ||= (e) => d.value = e,
						class: "input",
						type: "number",
						min: "0",
						inputmode: "numeric"
					}, null, 512), [[D, d.value]])]), n("label", lz, [n("span", null, W(H(y)("rechnungswerk", "Standard-Steuersatz")), 1), X(n("select", {
						"onUpdate:modelValue": a[17] ||= (e) => f.value = e,
						class: "input"
					}, [n("option", uz, W(H(y)("rechnungswerk", "— keine Vorgabe —")), 1), (Y(!0), V(P, null, l(H(r).rateOptions(f.value === "" ? null : Number(f.value)), (e) => (Y(), V("option", {
						key: e.rateBp,
						value: String(e.rateBp)
					}, W(H(T1)(e.rateBp)), 9, dz))), 128))], 512), [[S, f.value]])])]),
					n("label", fz, [n("span", null, W(H(y)("rechnungswerk", "Notiz (intern, nicht auf der Rechnung)")), 1), X(n("textarea", {
						"onUpdate:modelValue": a[18] ||= (e) => u.note = e,
						class: "input",
						rows: "2"
					}, null, 512), [[D, u.note]])])
				]),
				n("div", pz, [L(H(J), { onClick: a[19] ||= (e) => t.$emit("close") }, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(H(J), {
					variant: "primary",
					disabled: e.saving || !h.value,
					onClick: v
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : q("", !0);
	}
}), [["__scopeId", "data-v-51384b8f"]]), hz = { class: "rw-view" }, gz = { class: "rw-view__head" }, _z = { class: "rw-view__actions" }, vz = {
	key: 2,
	class: "rw-table-wrap"
}, yz = { class: "rw-table" }, bz = ["onClick"], xz = { class: "rw-muted" }, Sz = {
	key: 0,
	class: "rw-muted"
}, Cz = { class: "rw-col-actions" }, wz = { class: "rw-actions" }, Tz = { class: "rw-import" }, Ez = { class: "rw-muted" }, eB = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "CustomersView",
	setup(e) {
		let t = ab(), r = T(!1), i = T(null), a = T(null), o = T(null), s = T(!1), c = T(""), u = T(""), d = T(!1), f = A(() => t.customers.filter((e) => e.id !== i.value?.id).map((e) => e.customerNumber.trim().toLowerCase()));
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
		return (e, p) => (Y(), V("div", hz, [
			n("div", gz, [n("h2", null, W(H(y)("rechnungswerk", "Kunden")), 1), n("div", _z, [L(H(J), { onClick: h }, {
				icon: j(() => [L(bL, { size: 20 })]),
				default: j(() => [B(" " + W(H(y)("rechnungswerk", "Aus Kontakten importieren")), 1)]),
				_: 1
			}), L(H(J), {
				variant: "primary",
				onClick: m
			}, {
				icon: j(() => [L(u0, { size: 20 })]),
				default: j(() => [B(" " + W(H(y)("rechnungswerk", "Neuer Kunde")), 1)]),
				_: 1
			})])]),
			u.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: u.value
			}, null, 8, ["text"])) : q("", !0),
			!H(t).loading && H(t).customers.length === 0 ? (Y(), z(H(be), {
				key: 1,
				name: H(y)("rechnungswerk", "Noch keine Kunden"),
				description: H(y)("rechnungswerk", "Lege Kunden an oder übernimm sie aus deinen Nextcloud-Kontakten, um sie schnell in Rechnungen auszuwählen.")
			}, {
				icon: j(() => [L(id, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(t).customers.length > 0 ? (Y(), V("div", vz, [n("table", yz, [n("thead", null, [n("tr", null, [
				n("th", null, W(H(y)("rechnungswerk", "Kundennr.")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Kunde")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Ort")), 1),
				p[5] ||= n("th", { class: "num" }, null, -1)
			])]), n("tbody", null, [(Y(!0), V(P, null, l(H(t).customers, (e) => (Y(), V("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => function(e) {
					i.value = e, a.value = null, r.value = !0;
				}(e)
			}, [
				n("td", xz, W(e.customerNumber), 1),
				n("td", null, [B(W(e.name) + " ", 1), e.contactPerson || e.vatId ? (Y(), V("div", Sz, W([e.contactPerson, e.vatId].filter(Boolean).join(" · ")), 1)) : q("", !0)]),
				n("td", null, W([e.postalCode, e.city].filter(Boolean).join(" ")), 1),
				n("td", Cz, [n("div", wz, [L(H(J), {
					variant: "tertiary",
					"aria-label": H(y)("rechnungswerk", "Löschen"),
					title: H(y)("rechnungswerk", "Löschen"),
					onClick: F((t) => function(e) {
						o.value = e;
					}(e), ["stop"])
				}, {
					icon: j(() => [L(h3, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, bz))), 128))])])])) : q("", !0),
			L(mz, {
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
			s.value ? (Y(), z(H(_r), {
				key: 3,
				name: H(y)("rechnungswerk", "Aus Nextcloud-Kontakten übernehmen"),
				onKeydown: p[2] ||= E((e) => H(Em)(e, () => s.value = !1), ["esc"]),
				onClose: p[3] ||= (e) => s.value = !1
			}, {
				default: j(() => [n("div", Tz, [n("p", Ez, W(H(y)("rechnungswerk", "Einmaliger Import als Kopie – danach ist der Kunde unabhängig in RechnungsWerk. Kein automatischer Abgleich.")), 1), L(x6, {
					modelValue: c.value,
					"onUpdate:modelValue": p[1] ||= (e) => c.value = e,
					onSelect: g
				}, null, 8, ["modelValue"])])]),
				_: 1
			}, 8, ["name"])) : q("", !0),
			L(f1, {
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
}), [["__scopeId", "data-v-4a598f1b"]]), tB = {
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
}, nB = ["aria-hidden", "aria-label"], rB = [
	"fill",
	"width",
	"height"
], iB = { key: 0 }, aB = /*#__PURE__*/ Z(tB, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", iB, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z" }, null, -1)], 8, rB))], 16, nB);
}]]), oB = {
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
}, sB = ["aria-hidden", "aria-label"], cB = [
	"fill",
	"width",
	"height"
], lB = { key: 0 }, uB = /*#__PURE__*/ Z(oB, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", lB, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" }, null, -1)], 8, cB))], 16, sB);
}]]), dB = {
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
}, fB = ["aria-hidden", "aria-label"], pB = [
	"fill",
	"width",
	"height"
], mB = { key: 0 }, hB = /*#__PURE__*/ Z(dB, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", mB, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M2,3H22C23.05,3 24,3.95 24,5V19C24,20.05 23.05,21 22,21H2C0.95,21 0,20.05 0,19V5C0,3.95 0.95,3 2,3M14,6V7H22V6H14M14,8V9H21.5L22,9V8H14M14,10V11H21V10H14M8,13.91C6,13.91 2,15 2,17V18H14V17C14,15 10,13.91 8,13.91M8,6A3,3 0 0,0 5,9A3,3 0 0,0 8,12A3,3 0 0,0 11,9A3,3 0 0,0 8,6Z" }, null, -1)], 8, pB))], 16, fB);
}]]), gB = {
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
}, _B = ["aria-hidden", "aria-label"], vB = [
	"fill",
	"width",
	"height"
], yB = { key: 0 }, bB = /*#__PURE__*/ Z(gB, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", yB, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M17.5 15.5C17.5 16.61 16.61 17.5 15.5 17.5S13.5 16.61 13.5 15.5 14.4 13.5 15.5 13.5 17.5 14.4 17.5 15.5M8.5 13.5C7.4 13.5 6.5 14.4 6.5 15.5S7.4 17.5 8.5 17.5 10.5 16.61 10.5 15.5 9.61 13.5 8.5 13.5M23 15V18C23 18.55 22.55 19 22 19H21V20C21 21.11 20.11 22 19 22H5C3.9 22 3 21.11 3 20V19H2C1.45 19 1 18.55 1 18V15C1 14.45 1.45 14 2 14H3C3 10.13 6.13 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2S14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C17.87 7 21 10.13 21 14H22C22.55 14 23 14.45 23 15M21 16H19V14C19 11.24 16.76 9 14 9H10C7.24 9 5 11.24 5 14V16H3V17H5V20H19V17H21V16Z" }, null, -1)], 8, vB))], 16, _B);
}]]), xB = ["aria-label"], SB = { class: "rw-subnav__group" }, CB = ["aria-current", "onClick"], wB = /* @__PURE__ */ U({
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
		}, [(Y(!0), V(P, null, l(e.groups, (t) => (Y(), V(P, { key: t.label }, [n("div", SB, W(t.label), 1), (Y(!0), V(P, null, l(t.items, (t) => (Y(), V("button", {
			key: t.key,
			type: "button",
			class: K(["rw-subnav__item", { "rw-subnav__item--active": e.modelValue === t.key }]),
			"aria-current": e.modelValue === t.key ? "page" : void 0,
			onClick: (e) => r("update:modelValue", t.key)
		}, [(Y(), z(f(t.icon), { size: 18 })), B(" " + W(t.label), 1)], 10, CB))), 128))], 64))), 128))], 8, xB));
	}
}), TB = { class: "rw-view rw-view--narrow" }, EB = { class: "rw-mysettings-title" }, eV = {
	key: 1,
	class: "rw-settingspage"
}, tV = { class: "rw-settingspage__content" }, nV = { class: "rw-section" }, rV = { class: "rw-hint" }, iV = { class: "rw-form-row" }, aV = { class: "rw-field" }, oV = { class: "rw-field" }, sV = { class: "rw-field" }, cV = { class: "rw-mysettings-actions" }, lV = { class: "rw-section" }, uV = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "MyContactView",
	setup(e) {
		let t = T(null), r = T(""), i = T(""), a = T(!1), o = T("ansprechpartner"), s = [{
			label: y("rechnungswerk", "Persönlich"),
			items: [{
				key: "ansprechpartner",
				label: y("rechnungswerk", "Ansprechpartner"),
				icon: hB
			}, {
				key: "ki",
				label: y("rechnungswerk", "KI-Zugriff"),
				icon: bB
			}]
		}];
		vr(async () => {
			try {
				t.value = await wC();
			} catch (e) {
				r.value = e.message ?? y("rechnungswerk", "Laden fehlgeschlagen");
			}
		});
		async function c() {
			r.value = "";
			try {
				let e = await h6();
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
					t.value = await TC(t.value), i.value = y("rechnungswerk", "Gespeichert.");
				} catch (e) {
					r.value = e.message ?? y("rechnungswerk", "Speichern fehlgeschlagen");
				} finally {
					a.value = !1;
				}
			}
		}
		return (e, u) => (Y(), V("div", TB, [
			n("h2", EB, W(H(y)("rechnungswerk", "Einstellungen")), 1),
			r.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: r.value
			}, null, 8, ["text"])) : q("", !0),
			t.value ? (Y(), V("div", eV, [L(wB, {
				groups: s,
				modelValue: o.value,
				ariaLabel: H(y)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": u[0] ||= (e) => o.value = e
			}, null, 8, ["modelValue", "ariaLabel"]), n("div", tV, [X(n("section", nV, [
				n("h3", null, W(H(y)("rechnungswerk", "Ansprechpartner")), 1),
				n("p", rV, W(H(y)("rechnungswerk", "Diese Kontaktdaten füllen deine neuen Rechnungen automatisch vor (nur für dich). Ohne Angabe greift der zentrale Firmenkontakt. Pro Rechnung bleibt eine Änderung möglich.")), 1),
				i.value ? (Y(), z(H(Q), {
					key: 0,
					type: "success",
					text: i.value
				}, null, 8, ["text"])) : q("", !0),
				n("div", iV, [
					n("label", aV, [n("span", null, W(H(y)("rechnungswerk", "Name")), 1), X(n("input", {
						"onUpdate:modelValue": u[1] ||= (e) => t.value.person = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, t.value.person]])]),
					n("label", oV, [n("span", null, W(H(y)("rechnungswerk", "Telefon")), 1), X(n("input", {
						"onUpdate:modelValue": u[2] ||= (e) => t.value.phone = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, t.value.phone]])]),
					n("label", sV, [n("span", null, W(H(y)("rechnungswerk", "E-Mail")), 1), X(n("input", {
						"onUpdate:modelValue": u[3] ||= (e) => t.value.email = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[D, t.value.email]])])
				]),
				n("div", cV, [L(H(J), {
					variant: "primary",
					disabled: a.value,
					onClick: l
				}, {
					icon: j(() => [L(aB, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"]), L(H(J), {
					variant: "tertiary",
					onClick: c
				}, {
					icon: j(() => [L(uB, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Aus meinem Nextcloud-Konto übernehmen")), 1)]),
					_: 1
				})])
			], 512), [[En, o.value === "ansprechpartner"]]), X(n("section", lV, [n("h3", null, W(H(y)("rechnungswerk", "KI-Zugriff")), 1), L(__)], 512), [[En, o.value === "ki"]])])])) : q("", !0)
		]));
	}
}), [["__scopeId", "data-v-214b5472"]]);
// node_modules/@ckpack/vue-color/libs/style-inject.es-746bb8ed.js
function dV(e, t) {
	t === void 0 && (t = {});
	var n = t.insertAt;
	if (e && typeof document < "u") {
		var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
		i.type = "text/css", n === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = e : i.appendChild(document.createTextNode(e));
	}
}
// node_modules/@ckpack/vue-color/libs/utils/compoent.js
var fV = function(e, t) {
	let { componentPrefix: n = "" } = t || {};
	e.component(`${n}${this.name}`, this);
}, pV = {}, mV = {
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
		return { "background-image": `url(${gV(this.white, this.grey, this.size)})` };
	} }
};
function hV(e, t, n) {
	if (typeof document > "u") return null;
	let r = document.createElement("canvas");
	r.width = r.height = n * 2;
	let i = r.getContext("2d");
	return i ? (i.fillStyle = e, i.fillRect(0, 0, r.width, r.height), i.fillStyle = t, i.fillRect(0, 0, n, n), i.translate(n, n), i.fillRect(0, 0, n, n), r.toDataURL()) : null;
}
function gV(e, t, n) {
	let r = `${e},${t},${n}`;
	if (pV[r]) return pV[r];
	let i = hV(e, t, n);
	return pV[r] = i, i;
}
dV(".vc-checkerboard{background-size:contain;bottom:0;left:0;position:absolute;right:0;top:0}"), mV.render = function(e, t, n, r, i, a) {
	return Y(), V("div", {
		class: "vc-checkerboard",
		style: gt(a.bgStyle)
	}, null, 4);
}, mV.__file = "src/components/checkboard/checkboard.vue", mV.install = fV;
// node_modules/@ckpack/vue-color/libs/components/alpha/index.js
var _V = {
	name: "Alpha",
	components: { Checkboard: mV },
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
}, vV = { class: "vc-alpha" }, yV = { class: "vc-alpha-checkboard-wrap" }, bV = [/* @__PURE__ */ n("div", { class: "vc-alpha-picker" }, null, -1)];
dV(".vc-alpha,.vc-alpha-checkboard-wrap{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-checkboard-wrap{overflow:hidden}.vc-alpha-gradient{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-container{cursor:pointer;height:100%;margin:0 3px;position:relative;z-index:2}.vc-alpha-pointer{position:absolute;z-index:2}.vc-alpha-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), _V.render = function(e, t, r, i, a, o) {
	let s = we("Checkboard");
	return Y(), V("div", vV, [
		n("div", yV, [L(s)]),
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
		}, bV, 4)], 544)
	]);
}, _V.__file = "src/components/alpha/alpha.vue", _V.install = fV;
// node_modules/@ctrl/tinycolor/dist/module/util.js
function xV(e, t) {
	var n, r;
	typeof (n = e) == "string" && n.indexOf(".") !== -1 && parseFloat(n) === 1 && (e = "100%");
	var i = typeof (r = e) == "string" && r.indexOf("%") !== -1;
	return e = t === 360 ? e : Math.min(t, Math.max(0, parseFloat(e))), i && (e = parseInt(String(e * t), 10) / 100), Math.abs(e - t) < 1e-6 ? 1 : e = t === 360 ? (e < 0 ? e % t + t : e % t) / parseFloat(String(t)) : e % t / parseFloat(String(t));
}
function SV(e) {
	return Math.min(1, Math.max(0, e));
}
function CV(e) {
	return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e;
}
function wV(e) {
	return e <= 1 ? `${Number(e) * 100}%` : e;
}
function TV(e) {
	return e.length === 1 ? "0" + e : String(e);
}
function EV(e, t, n) {
	e = xV(e, 255), t = xV(t, 255), n = xV(n, 255);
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
function eH(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * (6 * n) : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function tH(e, t, n) {
	var r, i, a;
	if (e = xV(e, 360), t = xV(t, 100), n = xV(n, 100), t === 0) r = a = i = n;
	else {
		var o = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - o;
		r = eH(s, o, e + 1 / 3), i = eH(s, o, e), a = eH(s, o, e - 1 / 3);
	}
	return {
		r: r * 255,
		g: i * 255,
		b: a * 255
	};
}
function nH(e, t, n) {
	e = xV(e, 255), t = xV(t, 255), n = xV(n, 255);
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
function rH(e, t, n) {
	e = xV(e, 360) * 6, t = xV(t, 100), n = xV(n, 100);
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
function iH(e, t, n, r) {
	var i = [
		TV(Math.round(e).toString(16)),
		TV(Math.round(t).toString(16)),
		TV(Math.round(n).toString(16))
	];
	return r && i[0].startsWith(i[0].charAt(1)) && i[1].startsWith(i[1].charAt(1)) && i[2].startsWith(i[2].charAt(1)) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) : i.join("");
}
function aH(e, t, n, r, i) {
	var a = [
		TV(Math.round(e).toString(16)),
		TV(Math.round(t).toString(16)),
		TV(Math.round(n).toString(16)),
		TV(function(e) {
			return Math.round(parseFloat(e) * 255).toString(16);
		}(r))
	];
	return i && a[0].startsWith(a[0].charAt(1)) && a[1].startsWith(a[1].charAt(1)) && a[2].startsWith(a[2].charAt(1)) && a[3].startsWith(a[3].charAt(1)) ? a[0].charAt(0) + a[1].charAt(0) + a[2].charAt(0) + a[3].charAt(0) : a.join("");
}
function oH(e) {
	return sH(e) / 255;
}
function sH(e) {
	return parseInt(e, 16);
}
// node_modules/@ctrl/tinycolor/dist/module/css-color-names.js
var cH = {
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
function lH(e) {
	var t = {
		r: 0,
		g: 0,
		b: 0
	}, n = 1, r = null, i = null, a = null, o = !1, s = !1;
	return typeof e == "string" && (e = mH(e)), typeof e == "object" && (hH(e.r) && hH(e.g) && hH(e.b) ? (t = function(e, t, n) {
		return {
			r: xV(e, 255) * 255,
			g: xV(t, 255) * 255,
			b: xV(n, 255) * 255
		};
	}(e.r, e.g, e.b), o = !0, s = String(e.r).substr(-1) === "%" ? "prgb" : "rgb") : hH(e.h) && hH(e.s) && hH(e.v) ? (r = wV(e.s), i = wV(e.v), t = rH(e.h, r, i), o = !0, s = "hsv") : hH(e.h) && hH(e.s) && hH(e.l) && (r = wV(e.s), a = wV(e.l), t = tH(e.h, r, a), o = !0, s = "hsl"), Object.prototype.hasOwnProperty.call(e, "a") && (n = e.a)), n = CV(n), {
		ok: o,
		format: e.format || s,
		r: Math.min(255, Math.max(t.r, 0)),
		g: Math.min(255, Math.max(t.g, 0)),
		b: Math.min(255, Math.max(t.b, 0)),
		a: n
	};
}
var uH = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)", dH = `[\\s|\\(]+(${uH})[,|\\s]+(${uH})[,|\\s]+(${uH})\\s*\\)?`, fH = `[\\s|\\(]+(${uH})[,|\\s]+(${uH})[,|\\s]+(${uH})[,|\\s]+(${uH})\\s*\\)?`, pH = {
	CSS_UNIT: new RegExp(uH),
	rgb: RegExp("rgb" + dH),
	rgba: RegExp("rgba" + fH),
	hsl: RegExp("hsl" + dH),
	hsla: RegExp("hsla" + fH),
	hsv: RegExp("hsv" + dH),
	hsva: RegExp("hsva" + fH),
	hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
	hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
};
function mH(e) {
	if ((e = e.trim().toLowerCase()).length === 0) return !1;
	var t = !1;
	if (cH[e]) e = cH[e], t = !0;
	else if (e === "transparent") return {
		r: 0,
		g: 0,
		b: 0,
		a: 0,
		format: "name"
	};
	var n = pH.rgb.exec(e);
	return n ? {
		r: n[1],
		g: n[2],
		b: n[3]
	} : (n = pH.rgba.exec(e)) ? {
		r: n[1],
		g: n[2],
		b: n[3],
		a: n[4]
	} : (n = pH.hsl.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3]
	} : (n = pH.hsla.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3],
		a: n[4]
	} : (n = pH.hsv.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3]
	} : (n = pH.hsva.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3],
		a: n[4]
	} : (n = pH.hex8.exec(e)) ? {
		r: sH(n[1]),
		g: sH(n[2]),
		b: sH(n[3]),
		a: oH(n[4]),
		format: t ? "name" : "hex8"
	} : (n = pH.hex6.exec(e)) ? {
		r: sH(n[1]),
		g: sH(n[2]),
		b: sH(n[3]),
		format: t ? "name" : "hex"
	} : (n = pH.hex4.exec(e)) ? {
		r: sH(n[1] + n[1]),
		g: sH(n[2] + n[2]),
		b: sH(n[3] + n[3]),
		a: oH(n[4] + n[4]),
		format: t ? "name" : "hex8"
	} : (n = pH.hex3.exec(e)) ? {
		r: sH(n[1] + n[1]),
		g: sH(n[2] + n[2]),
		b: sH(n[3] + n[3]),
		format: t ? "name" : "hex"
	} : !1;
}
function hH(e) {
	return !!pH.CSS_UNIT.exec(String(e));
}
// node_modules/@ctrl/tinycolor/dist/module/index.js
var gH = function() {
	function e(t, n) {
		var r;
		if (t === void 0 && (t = ""), n === void 0 && (n = {}), t instanceof e) return t;
		typeof t == "number" && (t = (r = t, {
			r: r >> 16,
			g: (r & 65280) >> 8,
			b: r & 255
		})), this.originalInput = t;
		var i = lH(t);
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
		return this.a = CV(e), this.roundA = Math.round(100 * this.a) / 100, this;
	}, e.prototype.isMonochrome = function() {
		return this.toHsl().s === 0;
	}, e.prototype.toHsv = function() {
		var e = nH(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			v: e.v,
			a: this.a
		};
	}, e.prototype.toHsvString = function() {
		var e = nH(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.v * 100);
		return this.a === 1 ? `hsv(${t}, ${n}%, ${r}%)` : `hsva(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHsl = function() {
		var e = EV(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			l: e.l,
			a: this.a
		};
	}, e.prototype.toHslString = function() {
		var e = EV(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.l * 100);
		return this.a === 1 ? `hsl(${t}, ${n}%, ${r}%)` : `hsla(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHex = function(e) {
		return e === void 0 && (e = !1), iH(this.r, this.g, this.b, e);
	}, e.prototype.toHexString = function(e) {
		return e === void 0 && (e = !1), "#" + this.toHex(e);
	}, e.prototype.toHex8 = function(e) {
		return e === void 0 && (e = !1), aH(this.r, this.g, this.b, this.a, e);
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
			return `${Math.round(xV(e, 255) * 100)}%`;
		};
		return {
			r: e(this.r),
			g: e(this.g),
			b: e(this.b),
			a: this.a
		};
	}, e.prototype.toPercentageRgbString = function() {
		var e = function(e) {
			return Math.round(xV(e, 255) * 100);
		};
		return this.a === 1 ? `rgb(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%)` : `rgba(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%, ${this.roundA})`;
	}, e.prototype.toName = function() {
		if (this.a === 0) return "transparent";
		if (this.a < 1) return !1;
		for (var e = "#" + iH(this.r, this.g, this.b, !1), t = 0, n = Object.entries(cH); t < n.length; t++) {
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
		return n.l += t / 100, n.l = SV(n.l), new e(n);
	}, e.prototype.brighten = function(t) {
		t === void 0 && (t = 10);
		var n = this.toRgb();
		return n.r = Math.max(0, Math.min(255, n.r - Math.round(255 * -(t / 100)))), n.g = Math.max(0, Math.min(255, n.g - Math.round(255 * -(t / 100)))), n.b = Math.max(0, Math.min(255, n.b - Math.round(255 * -(t / 100)))), new e(n);
	}, e.prototype.darken = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.l -= t / 100, n.l = SV(n.l), new e(n);
	}, e.prototype.tint = function(e) {
		return e === void 0 && (e = 10), this.mix("white", e);
	}, e.prototype.shade = function(e) {
		return e === void 0 && (e = 10), this.mix("black", e);
	}, e.prototype.desaturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s -= t / 100, n.s = SV(n.s), new e(n);
	}, e.prototype.saturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s += t / 100, n.s = SV(n.s), new e(n);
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
function _H(...e) {
	return new gH(...e);
}
function vH(e, t) {
	let n = e && e.a, r;
	(r = e && e.hsl ? _H(e.hsl) : e && e.hex && e.hex.length > 0 ? _H(e.hex) : e && e.hsv ? _H(e.hsv) : e && e.rgba ? _H(e.rgba) : e && e.rgb ? _H(e.rgb) : _H(e)) && (r._a === void 0 || r._a === null) && r.setAlpha(n || r.getAlpha());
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
var yH = {
	model: {
		prop: "modelValue",
		event: "update:modelValue"
	},
	props: ["modelValue"],
	data() {
		return { val: vH(this.modelValue) };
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
		this.val = vH(e);
	} },
	methods: {
		colorChange(e, t) {
			this.oldHue = this.colors.hsl.h, this.colors = vH(e, t || this.oldHue);
		},
		isValidHex(e) {
			return _H(e).isValid;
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
			return _H(e).getAlpha() === 0;
		}
	}
}, bH = {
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
}, xH = { class: "vc-editable-input" }, SH = ["aria-labelledby"], CH = ["id", "for"], wH = { class: "vc-input__desc" };
dV(".vc-editable-input{position:relative}.vc-input__input{border:0;outline:none;padding:0}.vc-input__label{text-transform:capitalize}"), bH.render = function(e, t, r, i, a, o) {
	return Y(), V("div", xH, [
		X(n("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.val = e,
			"aria-labelledby": o.labelId,
			class: "vc-input__input",
			onKeydown: t[1] ||= (...e) => o.handleKeyDown && o.handleKeyDown(...e),
			onInput: t[2] ||= (...e) => o.update && o.update(...e)
		}, null, 40, SH), [[D, o.val]]),
		n("span", {
			id: o.labelId,
			for: r.label,
			class: "vc-input__label"
		}, W(o.labelSpanText), 9, CH),
		n("span", wH, W(r.desc), 1)
	]);
}, bH.__file = "src/components/editable-input/editable-input.vue", bH.install = fV;
// node_modules/@ckpack/vue-color/libs/utils/utils.js
function TH(e, t, n) {
	return t < n ? e < t ? t : e > n ? n : e : e < n ? n : e > t ? t : e;
}
// node_modules/@ckpack/vue-color/libs/components/saturation/index.js
var EH = {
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
			let r = n.clientWidth, i = n.clientHeight, a = n.getBoundingClientRect().left + window.pageXOffset, o = n.getBoundingClientRect().top + window.pageYOffset, s = e.pageX || (e.touches ? e.touches[0].pageX : 0), c = e.pageY || (e.touches ? e.touches[0].pageY : 0), l = TH(s - a, 0, r), u = TH(c - o, 0, i), d = l / r, f = TH(-(u / i) + 1, 0, 1);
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
}, eU = /*#__PURE__*/ n("div", { class: "vc-saturation--white" }, null, -1), tU = /*#__PURE__*/ n("div", { class: "vc-saturation--black" }, null, -1), nU = [/* @__PURE__ */ n("div", { class: "vc-saturation-circle" }, null, -1)];
dV(".vc-saturation,.vc-saturation--black,.vc-saturation--white{bottom:0;cursor:pointer;left:0;position:absolute;right:0;top:0}.vc-saturation--white{background:linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.vc-saturation--black{background:linear-gradient(0deg,#000,transparent)}.vc-saturation-pointer{cursor:pointer;position:absolute}.vc-saturation-circle{border-radius:50%;box-shadow:0 0 0 1.5px #fff,inset 0 0 1px 1px rgba(0,0,0,.3),0 0 1px 2px rgba(0,0,0,.4);cursor:head;height:4px;transform:translate(-2px,-2px);width:4px}"), EH.render = function(e, t, r, i, a, o) {
	return Y(), V("div", {
		ref: "container",
		class: "vc-saturation",
		style: gt({ background: o.bgColor }),
		onMousedown: t[0] ||= (...e) => o.handleMouseDown && o.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => o.handleChange && o.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => o.handleChange && o.handleChange(...e)
	}, [
		eU,
		tU,
		n("div", {
			class: "vc-saturation-pointer",
			style: gt({
				top: o.pointerTop,
				left: o.pointerLeft
			})
		}, nU, 4)
	], 36);
}, EH.__file = "src/components/saturation/saturation.vue", EH.install = fV;
// node_modules/@ckpack/vue-color/libs/components/hue/index.js
var rU = {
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
}, iU = ["aria-valuenow"], aU = [/* @__PURE__ */ n("div", { class: "vc-hue-picker" }, null, -1)];
dV(".vc-hue{border-radius:2px;bottom:0;left:0;position:absolute;right:0;top:0}.vc-hue--horizontal{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue--vertical{background:linear-gradient(0deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue-container{cursor:pointer;height:100%;margin:0 2px;position:relative}.vc-hue-pointer{position:absolute;z-index:2}.vc-hue-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), rU.render = function(e, t, r, i, a, o) {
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
	}, aU, 4)], 40, iU)], 2);
}, rU.__file = "src/components/hue/hue.vue", rU.install = fV;
// node_modules/@ckpack/vue-color/libs/components/chrome/index.js
var oU = {
	name: "Chrome",
	components: {
		Saturation: EH,
		Hue: rU,
		Alpha: _V,
		EdIn: bH,
		Checkboard: mV
	},
	mixins: [yH],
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
}, sU = { class: "vc-chrome-saturation-wrap" }, cU = { class: "vc-chrome-body" }, lU = { class: "vc-chrome-controls" }, uU = { class: "vc-chrome-color-wrap" }, dU = ["aria-label"], fU = { class: "vc-chrome-sliders" }, pU = { class: "vc-chrome-hue-wrap" }, mU = {
	key: 0,
	class: "vc-chrome-alpha-wrap"
}, hU = {
	key: 0,
	class: "vc-chrome-fields-wrap"
}, gU = { class: "vc-chrome-fields" }, _U = { class: "vc-chrome-field" }, vU = { class: "vc-chrome-fields" }, yU = { class: "vc-chrome-field" }, bU = { class: "vc-chrome-field" }, xU = { class: "vc-chrome-field" }, SU = {
	key: 0,
	class: "vc-chrome-field"
}, CU = { class: "vc-chrome-fields" }, wU = { class: "vc-chrome-field" }, TU = { class: "vc-chrome-field" }, EU = { class: "vc-chrome-field" }, eW = {
	key: 0,
	class: "vc-chrome-field"
}, tW = { class: "vc-chrome-toggle-icon" }, nW = [/* @__PURE__ */ n("path", {
	fill: "#333",
	d: "M12,18.17L8.83,15L7.42,16.41L12,21L16.59,16.41L15.17,15M12,5.83L15.17,9L16.58,7.59L12,3L7.41,7.59L8.83,9L12,5.83Z"
}, null, -1)], rW = { class: "vc-chrome-toggle-icon-highlight" };
// node_modules/@nextcloud/vue/dist/chunks/colors.mjs
dV(".vc-chrome{background:#fff;background-color:#fff;border-radius:2px;box-shadow:0 0 2px rgba(0,0,0,.3),0 4px 8px rgba(0,0,0,.3);box-sizing:initial;font-family:Menlo;width:225px}.vc-chrome-controls{display:flex}.vc-chrome-color-wrap{position:relative;width:36px}.vc-chrome-active-color{border-radius:15px;height:30px;overflow:hidden;position:relative;width:30px;z-index:1}.vc-chrome-color-wrap .vc-checkerboard{background-size:auto;border-radius:15px;height:30px;width:30px}.vc-chrome-sliders{flex:1}.vc-chrome-fields-wrap{display:flex;padding-top:16px}.vc-chrome-fields{display:flex;flex:1;margin-left:-6px}.vc-chrome-field{padding-left:6px;width:100%}.vc-chrome-toggle-btn{position:relative;text-align:right;width:32px}.vc-chrome-toggle-icon{cursor:pointer;margin-right:-4px;margin-top:12px;position:relative;z-index:2}.vc-chrome-toggle-icon-highlight{background:#eee;border-radius:4px;height:28px;left:12px;position:absolute;top:10px;width:24px}.vc-chrome-hue-wrap{margin-bottom:8px}.vc-chrome-alpha-wrap,.vc-chrome-hue-wrap{height:10px;position:relative}.vc-chrome-alpha-wrap .vc-alpha-gradient,.vc-chrome-hue-wrap .vc-hue{border-radius:2px}.vc-chrome-alpha-wrap .vc-alpha-picker,.vc-chrome-hue-wrap .vc-hue-picker{background-color:#f8f8f8;border-radius:6px;box-shadow:0 1px 4px 0 rgba(0,0,0,.37);height:12px;transform:translate(-6px,-2px);width:12px}.vc-chrome-body{background-color:#fff;padding:16px 16px 12px}.vc-chrome-saturation-wrap{border-radius:2px 2px 0 0;overflow:hidden;padding-bottom:55%;position:relative;width:100%}.vc-chrome-saturation-wrap .vc-saturation-circle{height:12px;width:12px}.vc-chrome-fields .vc-input__input{border:none;border-radius:2px;box-shadow:inset 0 0 0 1px #dadada;color:#333;font-size:11px;height:21px;text-align:center;width:100%}.vc-chrome-fields .vc-input__label{color:#969696;display:block;font-size:11px;line-height:11px;margin-top:12px;text-align:center;text-transform:uppercase}.vc-chrome__disable-alpha .vc-chrome-active-color{height:18px;width:18px}.vc-chrome__disable-alpha .vc-chrome-color-wrap{width:30px}.vc-chrome__disable-alpha .vc-chrome-hue-wrap{margin-bottom:4px;margin-top:4px}"), oU.render = function(e, t, r, i, a, o) {
	let s = we("Saturation"), c = we("Checkboard"), l = we("Hue"), u = we("Alpha"), d = we("EdIn");
	return Y(), V("div", {
		role: "application",
		"aria-label": "Chrome color picker",
		class: K(["vc-chrome", [r.disableAlpha ? "vc-chrome__disable-alpha" : ""]])
	}, [n("div", sU, [L(s, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), n("div", cU, [n("div", lU, [n("div", uU, [n("div", {
		"aria-label": `current color is ${e.colors.hex}`,
		class: "vc-chrome-active-color",
		style: gt({ background: o.activeColor })
	}, null, 12, dU), r.disableAlpha ? q("v-if", !0) : (Y(), z(c, { key: 0 }))]), n("div", fU, [n("div", pU, [L(l, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), r.disableAlpha ? q("v-if", !0) : (Y(), V("div", mU, [L(u, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]))])]), r.disableFields ? q("v-if", !0) : (Y(), V("div", hU, [
		X(n("div", gU, [q(" hex "), n("div", _U, [o.hasAlpha ? q("v-if", !0) : (Y(), z(d, {
			key: 0,
			label: "hex",
			value: e.colors.hex,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])), o.hasAlpha ? (Y(), z(d, {
			key: 1,
			label: "hex",
			value: e.colors.hex8,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])) : q("v-if", !0)])], 512), [[En, a.fieldsIndex === "hex"]]),
		X(n("div", vU, [
			q(" rgba "),
			n("div", yU, [L(d, {
				label: "r",
				value: e.colors.rgba.r,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", bU, [L(d, {
				label: "g",
				value: e.colors.rgba.g,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", xU, [L(d, {
				label: "b",
				value: e.colors.rgba.b,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? q("v-if", !0) : (Y(), V("div", SU, [L(d, {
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
		X(n("div", CU, [
			q(" hsla "),
			n("div", wU, [L(d, {
				label: "h",
				value: o.hsl.h,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", TU, [L(d, {
				label: "s",
				value: o.hsl.s,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", EU, [L(d, {
				label: "l",
				value: o.hsl.l,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? q("v-if", !0) : (Y(), V("div", eW, [L(d, {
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
		}, [n("div", tW, [(Y(), V("svg", {
			style: {
				width: "24px",
				height: "24px"
			},
			viewBox: "0 0 24 24",
			onMouseover: t[0] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseenter: t[1] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseout: t[2] ||= (...e) => o.hideHighlight && o.hideHighlight(...e)
		}, nW, 32))]), X(n("div", rW, null, 512), [[En, a.highlight]])]),
		q(" btn ")
	]))])], 2);
}, oU.__file = "src/components/chrome/chrome.vue", oU.install = fV, ut(ln);
var iW = class {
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
}, aW = new iW(182, 70, 157, k("Purple")), oW = new iW(221, 203, 85, k("Gold")), sW = new iW(0, 130, 201, k("Nextcloud blue")), cW = new iW(0, 0, 0, k("Black")), lW = new iW(255, 255, 255, k("White")), uW = [
	aW,
	new iW(191, 103, 139, k("Rosy brown")),
	new iW(201, 136, 121, k("Feldspar")),
	new iW(211, 169, 103, k("Whiskey")),
	oW,
	new iW(165, 184, 114, k("Olivine")),
	new iW(110, 166, 143, k("Acapulco")),
	new iW(55, 148, 172, k("Boston Blue")),
	sW,
	new iW(45, 115, 190, k("Mariner")),
	new iW(91, 100, 179, k("Blue Violet")),
	new iW(136, 85, 168, k("Deluge"))
];
// node_modules/@nextcloud/vue/dist/chunks/NcColorPicker.mjs
ut(e);
var dW = ["aria-label"], fW = {
	key: 0,
	class: "color-picker__simple"
}, pW = [
	"aria-label",
	"name",
	"checked",
	"onClick"
], mW = ["title"], hW = [
	"aria-label",
	"name",
	"checked"
], gW = {
	key: 0,
	class: "color-picker__navigation"
}, _W = /* @__PURE__ */ St(/* @__PURE__ */ U({
	__name: "NcColorPicker",
	props: /* @__PURE__ */ Tt({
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
	emits: /* @__PURE__ */ Tt(["submit", "closed"], ["update:modelValue", "update:open"]),
	setup(e, { emit: t }) {
		let r = le(e, "modelValue"), i = le(e, "open"), a = e, o = t, s = /^#([a-f0-9]{3}|[a-f0-9]{6})$/i, c = _(), u = T(!1), f = A(() => {
			let e = a.palette;
			for (let t of e) if (typeof t == "string" && !t.match(s) || typeof t == "object" && !t.color?.match(s)) {
				dn.error("[NcColorPicker] Invalid palette passed", { color: t }), e = [];
				break;
			}
			return e.length === 0 && (e = a.clearable ? [
				...uW,
				cW,
				lW
			] : [...uW]), e.map((e) => ({
				color: typeof e == "object" ? e.color : e,
				name: typeof e == "object" && e.name ? e.name : k("A color with a HEX value {hex}", { hex: typeof e == "string" ? e : e.color })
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
		return (t, a) => (Y(), z(H(d), {
			shown: i.value,
			"onUpdate:shown": a[3] ||= (e) => i.value = e,
			container: e.container,
			popupRole: "dialog",
			onApplyHide: a[4] ||= (e) => o("closed")
		}, {
			trigger: j((e) => [mr(t.$slots, "default", cn(bt(e)), void 0, !0)]),
			default: j((t) => [n("div", {
				role: "dialog",
				class: K(["color-picker", {
					"color-picker--advanced-fields": u.value && e.advancedFields,
					"color-picker--clearable": e.clearable
				}]),
				"aria-modal": "true",
				"aria-label": H(k)("Color picker")
			}, [L(rt, {
				name: "slide",
				mode: "out-in"
			}, {
				default: j(() => [u.value ? (Y(), z(H(oU), {
					key: 1,
					class: "color-picker__advanced",
					disableAlpha: "",
					disableFields: !e.advancedFields,
					modelValue: r.value ?? "#000000",
					"onUpdate:modelValue": m
				}, null, 8, ["disableFields", "modelValue"])) : (Y(), V("div", fW, [(Y(!0), V(P, null, l(f.value, ({ color: e, name: t }, i) => (Y(), V("label", {
					key: i,
					class: K(["color-picker__simple-color-circle", { "color-picker__simple-color-circle--active": e === r.value }]),
					style: gt({
						backgroundColor: e,
						color: function(e) {
							return function(e) {
								let [t, n, r] = h(e);
								return (.2126 * t + .7152 * n + .0722 * r) / 255;
							}(e) > .5 ? cW.color : lW.color;
						}(e)
					})
				}, [e === r.value ? (Y(), z(H(mn), {
					key: 0,
					path: H(Ee)
				}, null, 8, ["path"])) : q("", !0), n("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": t,
					name: `color-picker-${H(c)}`,
					checked: e === r.value,
					onClick: (t) => p(e)
				}, null, 8, pW)], 6))), 128)), e.clearable ? (Y(), V("label", {
					key: 0,
					class: "color-picker__clear",
					title: H(k)("No color")
				}, [L(H(mn), {
					size: r.value ? 28 : 34,
					path: H(b)
				}, null, 8, ["size", "path"]), n("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": H(k)("No color"),
					name: `color-picker-${H(c)}`,
					checked: !r.value,
					onClick: a[0] ||= (e) => r.value = void 0
				}, null, 8, hW)], 8, mW)) : q("", !0)]))]),
				_: 1
			}), e.paletteOnly ? q("", !0) : (Y(), V("div", gW, [u.value ? (Y(), z(H(J), {
				key: 0,
				"aria-label": H(k)("Back"),
				title: H(k)("Back"),
				variant: "tertiary",
				onClick: a[1] ||= (e) => u.value = !1
			}, {
				icon: j(() => [L(H(mn), {
					directional: "",
					path: H(tt)
				}, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])) : (Y(), z(H(J), {
				key: 1,
				"aria-label": H(k)("More options"),
				title: H(k)("More options"),
				variant: "tertiary",
				onClick: a[2] ||= (e) => u.value = !0
			}, {
				icon: j(() => [L(H(mn), { path: H(wn) }, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])), L(H(J), {
				variant: "primary",
				onClick: (e) => function(e) {
					o("submit", r.value), e(), u.value = !1;
				}(t.hide)
			}, {
				default: j(() => [B(W(H(k)("Choose")), 1)]),
				_: 1
			}, 8, ["onClick"])]))], 10, dW)]),
			_: 3
		}, 8, ["shown", "container"]));
	}
}), [["__scopeId", "data-v-fab7cffe"]]);
// src/utils/infoFields.ts
function vW(e, t, n) {
	let r = e.filter((e) => e !== t);
	return n ? r : [...r, t];
}
// node_modules/vue-material-design-icons/OfficeBuilding.vue
var yW = {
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
}, bW = ["aria-hidden", "aria-label"], xW = [
	"fill",
	"width",
	"height"
], SW = { key: 0 }, CW = /*#__PURE__*/ Z(yW, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", SW, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M5,3V21H11V17.5H13V21H19V3H5M7,5H9V7H7V5M11,5H13V7H11V5M15,5H17V7H15V5M7,9H9V11H7V9M11,9H13V11H11V9M15,9H17V11H15V9M7,13H9V15H7V13M11,13H13V15H11V13M15,13H17V15H15V13M7,17H9V19H7V17M15,17H17V19H15V17Z" }, null, -1)], 8, xW))], 16, bW);
}]]), wW = {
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
}, TW = ["aria-hidden", "aria-label"], EW = [
	"fill",
	"width",
	"height"
], eG = { key: 0 }, tG = /*#__PURE__*/ Z(wW, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", eG, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M11.5,1L2,6V8H21V6M16,10V17H19V10M2,22H21V19H2M10,10V17H13V10M4,10V17H7V10H4Z" }, null, -1)], 8, EW))], 16, TW);
}]]), nG = {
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
}, rG = ["aria-hidden", "aria-label"], iG = [
	"fill",
	"width",
	"height"
], aG = { key: 0 }, oG = /*#__PURE__*/ Z(nG, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", aG, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z" }, null, -1)], 8, iG))], 16, rG);
}]]), sG = {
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
}, cG = ["aria-hidden", "aria-label"], lG = [
	"fill",
	"width",
	"height"
], uG = { key: 0 }, dG = /*#__PURE__*/ Z(sG, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", uG, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M19.7 12.9L14 18.6H11.7V16.3L17.4 10.6L19.7 12.9M23.1 12.1C23.1 12.4 22.8 12.7 22.5 13L20 15.5L19.1 14.6L21.7 12L21.1 11.4L20.4 12.1L18.1 9.8L20.3 7.7C20.5 7.5 20.9 7.5 21.2 7.7L22.6 9.1C22.8 9.3 22.8 9.7 22.6 10C22.4 10.2 22.2 10.4 22.2 10.6C22.2 10.8 22.4 11 22.6 11.2C22.9 11.5 23.2 11.8 23.1 12.1M3 20V4H10V9H15V10.5L17 8.5V8L11 2H3C1.9 2 1 2.9 1 4V20C1 21.1 1.9 22 3 22H15C16.1 22 17 21.1 17 20H3M11 17.1C10.8 17.1 10.6 17.2 10.5 17.2L10 15H8.5L6.4 16.7L7 14H5.5L4.5 19H6L8.9 16.4L9.5 18.7H10.5L11 18.6V17.1Z" }, null, -1)], 8, lG))], 16, cG);
}]]), fG = {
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
}, pG = ["aria-hidden", "aria-label"], mG = [
	"fill",
	"width",
	"height"
], hG = { key: 0 }, gG = /*#__PURE__*/ Z(fG, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", hG, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z" }, null, -1)], 8, mG))], 16, pG);
}]]), _G = {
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
}, vG = ["aria-hidden", "aria-label"], yG = [
	"fill",
	"width",
	"height"
], bG = { key: 0 }, xG = /*#__PURE__*/ Z(_G, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", bG, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M18.5,3.5L3.5,18.5L5.5,20.5L20.5,5.5M7,4A3,3 0 0,0 4,7A3,3 0 0,0 7,10A3,3 0 0,0 10,7A3,3 0 0,0 7,4M17,14A3,3 0 0,0 14,17A3,3 0 0,0 17,20A3,3 0 0,0 20,17A3,3 0 0,0 17,14Z" }, null, -1)], 8, yG))], 16, vG);
}]]), SG = {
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
}, CG = ["aria-hidden", "aria-label"], wG = [
	"fill",
	"width",
	"height"
], TG = { key: 0 }, EG = /*#__PURE__*/ Z(SG, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", TG, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M20,8H4V6H20M20,18H4V12H20M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, wG))], 16, CG);
}]]), eK = {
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
}, tK = ["aria-hidden", "aria-label"], nK = [
	"fill",
	"width",
	"height"
], rK = { key: 0 }, iK = /*#__PURE__*/ Z(eK, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", rK, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M22 6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6M20 6L12 11L4 6H20M20 18H4V8L12 13L20 8V18Z" }, null, -1)], 8, nK))], 16, tK);
}]]), aK = {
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
}, oK = ["aria-hidden", "aria-label"], sK = [
	"fill",
	"width",
	"height"
], cK = { key: 0 }, lK = /*#__PURE__*/ Z(aK, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", cK, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z" }, null, -1)], 8, sK))], 16, oK);
}]]), uK = {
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
}, dK = ["aria-hidden", "aria-label"], fK = [
	"fill",
	"width",
	"height"
], pK = { key: 0 }, mK = /*#__PURE__*/ Z(uK, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", pK, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M3 4C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H13.5A6.5 6.5 0 0 1 13 18H3V8L11 13L19 8V11A6.5 6.5 0 0 1 19.5 11A6.5 6.5 0 0 1 21 11.18V6C21 4.9 20.1 4 19 4H3M3 6H19L11 11L3 6M19 12L16.75 14.25L19 16.5V15C20.38 15 21.5 16.12 21.5 17.5C21.5 17.9 21.41 18.28 21.24 18.62L22.33 19.71C22.75 19.08 23 18.32 23 17.5C23 15.29 21.21 13.5 19 13.5V12M15.67 15.29C15.25 15.92 15 16.68 15 17.5C15 19.71 16.79 21.5 19 21.5V23L21.25 20.75L19 18.5V20C17.62 20 16.5 18.88 16.5 17.5C16.5 17.1 16.59 16.72 16.76 16.38L15.67 15.29Z" }, null, -1)], 8, fK))], 16, dK);
}]]), hK = {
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
}, gK = ["aria-hidden", "aria-label"], _K = [
	"fill",
	"width",
	"height"
], vK = { key: 0 }, yK = /*#__PURE__*/ Z(hK, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", vK, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M20,18H4V8H20M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z" }, null, -1)], 8, _K))], 16, gK);
}]]), bK = {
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
}, xK = ["aria-hidden", "aria-label"], SK = [
	"fill",
	"width",
	"height"
], CK = { key: 0 }, wK = /*#__PURE__*/ Z(bK, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", CK, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,3.18L19,6.3V11.22C19,12.92 18.5,14.65 17.65,16.17C16,14.94 13.26,14.5 12,14.5C10.74,14.5 8,14.94 6.35,16.17C5.5,14.65 5,12.92 5,11.22V6.3L12,3.18M12,6A3.5,3.5 0 0,0 8.5,9.5A3.5,3.5 0 0,0 12,13A3.5,3.5 0 0,0 15.5,9.5A3.5,3.5 0 0,0 12,6M12,8A1.5,1.5 0 0,1 13.5,9.5A1.5,1.5 0 0,1 12,11A1.5,1.5 0 0,1 10.5,9.5A1.5,1.5 0 0,1 12,8M12,16.5C13.57,16.5 15.64,17.11 16.53,17.84C15.29,19.38 13.7,20.55 12,21C10.3,20.55 8.71,19.38 7.47,17.84C8.37,17.11 10.43,16.5 12,16.5Z" }, null, -1)], 8, SK))], 16, xK);
}]]), TK = {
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
}, EK = ["aria-hidden", "aria-label"], eq = [
	"fill",
	"width",
	"height"
], tq = { key: 0 }, nq = /*#__PURE__*/ Z(TK, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", tq, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M21 18H15V15H13.3C12.2 17.4 9.7 19 7 19C3.1 19 0 15.9 0 12S3.1 5 7 5C9.7 5 12.2 6.6 13.3 9H24V15H21V18M17 16H19V13H22V11H11.9L11.7 10.3C11 8.3 9.1 7 7 7C4.2 7 2 9.2 2 12S4.2 17 7 17C9.1 17 11 15.7 11.7 13.7L11.9 13H17V16M7 15C5.3 15 4 13.7 4 12S5.3 9 7 9 10 10.3 10 12 8.7 15 7 15M7 11C6.4 11 6 11.4 6 12S6.4 13 7 13 8 12.6 8 12 7.6 11 7 11Z" }, null, -1)], 8, eq))], 16, EK);
}]]), rq = {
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
}, iq = ["aria-hidden", "aria-label"], aq = [
	"fill",
	"width",
	"height"
], oq = { key: 0 }, sq = /*#__PURE__*/ Z(rq, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", oq, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2M7.5,13A2.5,2.5 0 0,0 5,15.5A2.5,2.5 0 0,0 7.5,18A2.5,2.5 0 0,0 10,15.5A2.5,2.5 0 0,0 7.5,13M16.5,13A2.5,2.5 0 0,0 14,15.5A2.5,2.5 0 0,0 16.5,18A2.5,2.5 0 0,0 19,15.5A2.5,2.5 0 0,0 16.5,13Z" }, null, -1)], 8, aq))], 16, iq);
}]]), cq = () => _m("/api-keys"), lq = (e, t, n = null) => vm("/api-keys", { data: {
	name: e,
	scopes: t,
	rateLimit: n
} }), uq = (e) => xm(`/api-keys/${e}`), dq = { class: "rw-api-keys" }, fq = { class: "rw-hint" }, pq = { class: "rw-api-keys__plaintext" }, mq = {
	key: 2,
	class: "rw-api-keys__wrap"
}, hq = { class: "rw-api-keys__table" }, gq = { class: "rw-api-keys__actions-head" }, _q = {
	key: 3,
	class: "rw-hint"
}, vq = { class: "rw-api-keys__modal" }, yq = { class: "field" }, bq = ["placeholder"], xq = { class: "rw-hint" }, Sq = { class: "field" }, Cq = ["value"], wq = { class: "field" }, Tq = ["placeholder"], Eq = { class: "rw-api-keys__actions" }, eJ = 1e4, tJ = /*#__PURE__*/ Z(/* @__PURE__ */ U({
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
		}, i = T([]), a = T(!1), o = T(""), s = T([]), c = T(""), u = T(!1), d = T(""), f = T(""), p = T(!1), m = T(""), h = T(!1), g = T(null), _ = T(null), v = A(() => o.value.trim() !== "" && s.value.length > 0);
		function b(e) {
			return r[e] ?? e;
		}
		async function x() {
			try {
				i.value = await cq(), d.value = "";
			} catch (e) {
				d.value = e.message ?? y("rechnungswerk", "API-Schlüssel konnten nicht geladen werden.");
			}
		}
		async function S() {
			u.value = !0, f.value = "", p.value = !1;
			try {
				let e = c.value === "" ? null : Number(c.value), t = await lq(o.value.trim(), [...s.value], e);
				m.value = t.plaintext, h.value = !1, a.value = !1, o.value = "", s.value = [], c.value = "", await x();
			} catch (e) {
				let { message: t, werkplusLimit: n } = e;
				f.value = t ?? y("rechnungswerk", "Anlegen fehlgeschlagen."), p.value = n === !0;
			} finally {
				u.value = !1;
			}
		}
		async function ee() {
			let e = g.value;
			if (g.value = null, e !== null) {
				u.value = !0;
				try {
					await uq(e), await x();
				} catch (e) {
					d.value = e.message ?? y("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					u.value = !1;
				}
			}
		}
		async function te() {
			try {
				await navigator.clipboard.writeText(m.value);
			} catch {}
			h.value = !0;
		}
		return vr(x), (e, r) => (Y(), V("div", dq, [
			n("p", fq, W(H(y)("rechnungswerk", "Ein API-Schlüssel erlaubt anderen Programmen Zugriff auf diese RechnungsWerk-Instanz, ohne eine Anmeldung. Der Schlüssel wird nur einmalig angezeigt.")), 1),
			d.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: d.value
			}, null, 8, ["text"])) : q("", !0),
			m.value ? (Y(), z(H(Q), {
				key: 1,
				type: "success"
			}, {
				default: j(() => [
					n("p", null, W(H(y)("rechnungswerk", "Das ist dein neuer API-Schlüssel:")), 1),
					n("p", null, [n("code", pq, W(m.value), 1)]),
					n("p", null, W(H(y)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er wird nie wieder angezeigt.")), 1),
					L(H(J), { onClick: te }, {
						default: j(() => [B(W(h.value ? H(y)("rechnungswerk", "Kopiert") : H(y)("rechnungswerk", "Kopieren")), 1)]),
						_: 1
					})
				]),
				_: 1
			})) : q("", !0),
			i.value.length > 0 ? (Y(), V("div", mq, [n("table", hq, [n("thead", null, [n("tr", null, [
				n("th", null, W(H(y)("rechnungswerk", "Name")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Schlüssel")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Rechte")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Anfragen pro Minute")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Zuletzt verwendet")), 1),
				n("th", null, [n("span", gq, W(H(y)("rechnungswerk", "Aktionen")), 1)])
			])]), n("tbody", null, [(Y(!0), V(P, null, l(i.value, (e) => (Y(), V("tr", {
				key: e.id,
				class: K({ "rw-api-keys__row--revoked": e.revokedAt !== null })
			}, [
				n("td", null, W(e.name), 1),
				n("td", null, [n("code", null, W(e.keyPrefix) + "…", 1)]),
				n("td", null, W(e.scopes.map(b).join(", ")), 1),
				n("td", null, W(e.rateLimit ?? H(y)("rechnungswerk", "Standard (60)")), 1),
				n("td", null, [e.revokedAt === null ? e.lastUsedAt ? (Y(), V(P, { key: 1 }, [B(W(function(e) {
					return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString();
				}(e.lastUsedAt)), 1)], 64)) : (Y(), V(P, { key: 2 }, [B(W(H(y)("rechnungswerk", "nie")), 1)], 64)) : (Y(), V(P, { key: 0 }, [B(W(H(y)("rechnungswerk", "Widerrufen")), 1)], 64))]),
				n("td", null, [e.revokedAt === null ? (Y(), z(H(J), {
					key: 0,
					variant: "tertiary",
					disabled: u.value,
					onClick: (t) => g.value = e.id
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])) : q("", !0)])
			], 2))), 128))])])])) : (Y(), V("p", _q, W(H(y)("rechnungswerk", "Noch kein API-Schlüssel angelegt.")), 1)),
			L(H(J), {
				variant: "primary",
				disabled: u.value,
				onClick: r[0] ||= (e) => a.value = !0
			}, {
				default: j(() => [B(W(H(y)("rechnungswerk", "API-Schlüssel anlegen")), 1)]),
				_: 1
			}, 8, ["disabled"]),
			a.value ? (Y(), z(H(_r), {
				key: 4,
				name: H(y)("rechnungswerk", "API-Schlüssel anlegen"),
				onClose: r[5] ||= (e) => a.value = !1
			}, {
				default: j(() => [n("div", vq, [
					n("h3", null, W(H(y)("rechnungswerk", "API-Schlüssel anlegen")), 1),
					n("label", yq, [
						n("span", null, W(H(y)("rechnungswerk", "Name")), 1),
						X(n("input", {
							ref_key: "nameInput",
							ref: _,
							"onUpdate:modelValue": r[1] ||= (e) => o.value = e,
							class: "input",
							type: "text",
							maxlength: "64",
							placeholder: H(y)("rechnungswerk", "z. B. WerkPlus")
						}, null, 8, bq), [[D, o.value]]),
						n("span", xq, W(H(y)("rechnungswerk", "Der Name ist im Protokoll für alle App-Nutzer sichtbar.")), 1)
					]),
					n("div", Sq, [n("span", null, W(H(y)("rechnungswerk", "Rechte")), 1), (Y(!0), V(P, null, l(H(t), (e) => (Y(), V("label", {
						key: e,
						class: "rw-api-keys__scope"
					}, [X(n("input", {
						"onUpdate:modelValue": r[2] ||= (e) => s.value = e,
						type: "checkbox",
						value: e
					}, null, 8, Cq), [[at, s.value]]), B(" " + W(b(e)), 1)]))), 128))]),
					n("label", wq, [n("span", null, W(H(y)("rechnungswerk", "Anfragen pro Minute")), 1), X(n("input", {
						"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
						class: "input",
						type: "number",
						min: "1",
						max: eJ,
						placeholder: H(y)("rechnungswerk", "Standard: 60")
					}, null, 8, Tq), [[D, c.value]])]),
					f.value ? (Y(), z(H(Q), {
						key: 0,
						type: "error"
					}, {
						default: j(() => [n("p", null, W(f.value), 1), p.value ? (Y(), z(pg, { key: 0 })) : q("", !0)]),
						_: 1
					})) : q("", !0),
					n("div", Eq, [L(H(J), { onClick: r[4] ||= (e) => a.value = !1 }, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Abbrechen")), 1)]),
						_: 1
					}), L(H(J), {
						variant: "primary",
						disabled: u.value || !v.value,
						onClick: S
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Anlegen")), 1)]),
						_: 1
					}, 8, ["disabled"])])
				])]),
				_: 1
			}, 8, ["name"])) : q("", !0),
			L(f1, {
				open: g.value !== null,
				name: H(y)("rechnungswerk", "API-Schlüssel widerrufen"),
				message: H(y)("rechnungswerk", "Programme mit diesem Schlüssel verlieren sofort den Zugang. Widerrufen lässt sich ein Schlüssel nicht rückgängig machen. Fortfahren?"),
				confirmLabel: H(y)("rechnungswerk", "Widerrufen"),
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
}), [["__scopeId", "data-v-6e12905f"]]), nJ = ce("/apps/rechnungswerk/api/v1/settings/mcp"), rJ = {
	async get() {
		return (await ur.get(nJ)).data;
	},
	async setSwitchedOn(e) {
		return (await ur.put(nJ, { switchedOn: e })).data;
	},
	async setKeyDays(e) {
		return (await ur.put(nJ, { keyDays: e })).data;
	},
	async blockAccess(e) {
		return (await ur.post(`${nJ}/accesses/${e}/block`)).data;
	},
	async unblockAccess(e) {
		return (await ur.post(`${nJ}/accesses/${e}/unblock`)).data;
	}
}, iJ = { class: "mcp" }, aJ = { class: "mcp__hint" }, oJ = { class: "mcp__hint mcp__hint--small" }, sJ = {
	class: "mcp__link",
	href: "https://github.com/cpcMomentum/rechnungswerk/blob/main/docs/mcp.md",
	target: "_blank",
	rel: "noopener noreferrer"
}, cJ = { class: "mcp__subheading" }, lJ = { class: "mcp__row" }, uJ = { class: "mcp__hint mcp__hint--small" }, dJ = { class: "mcp__subheading" }, fJ = {
	key: 5,
	class: "mcp__hint"
}, pJ = {
	key: 6,
	class: "mcp__scroll"
}, mJ = { class: "mcp__table" }, hJ = { scope: "col" }, gJ = { scope: "col" }, _J = { scope: "col" }, vJ = { scope: "col" }, yJ = { scope: "col" }, bJ = { class: "hidden-visually" }, xJ = { scope: "row" }, SJ = { class: "mcp__sub" }, CJ = {
	key: 0,
	class: "mcp__blocked"
}, wJ = { class: "mcp__hint mcp__hint--small" }, TJ = { class: "mcp__hint mcp__hint--small" }, EJ = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "McpSettings",
	setup(e) {
		let t = T(null), r = T(!1), i = T(""), a = T(!1), o = T(""), s = T(""), c = T("");
		async function u(e) {
			r.value = !0, o.value = "";
			try {
				t.value = await rJ.setSwitchedOn(e);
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
					t.value = await rJ.setKeyDays(e), s.value = String(t.value.keyDays);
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
				t.value = n ? await rJ.blockAccess(e.id) : await rJ.unblockAccess(e.id);
			} catch (e) {
				o.value = d(e);
			} finally {
				r.value = !1;
			}
		}
		return vr(async function() {
			try {
				t.value = await rJ.get(), s.value = String(t.value.keyDays);
			} catch (e) {
				e.response?.status === 403 ? a.value = !0 : i.value = y("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}), (e, d) => (Y(), V("div", iJ, [
			n("p", aJ, W(H(y)("rechnungswerk", "Claude kann RechnungsWerk über MCP lesen, Rechnungsentwürfe anlegen, festschreiben, stornieren und versenden, immer mit den Rechten der angemeldeten Person. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			a.value ? (Y(), z(H(Q), {
				key: 0,
				type: "info",
				text: H(y)("rechnungswerk", "Diesen Bereich verwalten Nextcloud-Server-Administratoren.")
			}, null, 8, ["text"])) : q("", !0),
			i.value ? (Y(), z(H(Q), {
				key: 1,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : q("", !0),
			t.value ? (Y(), V(P, { key: 2 }, [
				t.value.licensed ? q("", !0) : (Y(), z(H(Q), {
					key: 0,
					type: "info"
				}, {
					default: j(() => [n("p", null, W(H(y)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von Claude ab, die Einstellungen bleiben gespeichert.")), 1), L(pg)]),
					_: 1
				})),
				L(H(ht), {
					modelValue: t.value.switchedOn,
					disabled: r.value || !t.value.licensed && !t.value.switchedOn,
					type: "switch",
					"onUpdate:modelValue": u
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "MCP-Endpunkt eingeschaltet")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				o.value ? (Y(), z(H(Q), {
					key: 1,
					type: "error",
					text: o.value
				}, null, 8, ["text"])) : q("", !0),
				t.value.switchedOn && t.value.ready ? (Y(), z(H(Q), {
					key: 2,
					type: "success"
				}, {
					default: j(() => [n("p", null, W(H(y)("rechnungswerk", "Der Endpunkt ist eingerichtet. In Claude wird diese Adresse eingetragen:")), 1), n("p", null, [n("code", null, W(t.value.resourceUrl), 1)])]),
					_: 1
				})) : t.value.switchedOn && t.value.problems.length ? (Y(), z(H(Q), {
					key: 3,
					type: "warning"
				}, {
					default: j(() => [(Y(!0), V(P, null, l(t.value.problems, (e) => (Y(), V("p", {
						key: e,
						class: "mcp__problem"
					}, W(e), 1))), 128))]),
					_: 1
				})) : q("", !0),
				n("p", oJ, [B(W(H(y)("rechnungswerk", "Für Schlüssel ist kein occ nötig: Die Endpunkt-URL wird beim Einschalten automatisch gesetzt, und die Nutzer erzeugen ihre Schlüssel selbst in RechnungsWerk unter Einstellungen › KI-Zugriff. Nur die zugelassenen oidc-Clients für claude.ai werden weiterhin per occ eingetragen. Die Schritte stehen in der Anleitung.")) + " ", 1), n("a", sJ, W(H(y)("rechnungswerk", "Anleitung öffnen")), 1)]),
				n("h4", cJ, W(H(y)("rechnungswerk", "Gültigkeit neuer Schlüssel")), 1),
				c.value ? (Y(), z(H(Q), {
					key: 4,
					type: "error",
					text: c.value
				}, null, 8, ["text"])) : q("", !0),
				n("div", lJ, [L(H(sn), {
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
					default: j(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				n("p", uJ, W(H(y)("rechnungswerk", "Zwischen {min} und {max} Tagen. Gilt für Schlüssel, die danach erzeugt werden.", {
					min: String(t.value.minKeyDays),
					max: String(t.value.maxKeyDays)
				})), 1),
				n("h4", dJ, W(H(y)("rechnungswerk", "Zugänge")), 1),
				t.value.accesses.length === 0 ? (Y(), V("p", fJ, W(H(y)("rechnungswerk", "Noch keine Verbindungen.")), 1)) : (Y(), V("div", pJ, [n("table", mJ, [n("thead", null, [n("tr", null, [
					n("th", hJ, W(H(y)("rechnungswerk", "Person")), 1),
					n("th", gJ, W(H(y)("rechnungswerk", "Seit")), 1),
					n("th", _J, W(H(y)("rechnungswerk", "Zuletzt benutzt")), 1),
					n("th", vJ, W(H(y)("rechnungswerk", "Status")), 1),
					n("th", yJ, [n("span", bJ, W(H(y)("rechnungswerk", "Aktionen")), 1)])
				])]), n("tbody", null, [(Y(!0), V(P, null, l(t.value.accesses, (e) => (Y(), V("tr", { key: e.id }, [
					n("th", xJ, [B(W(e.displayName) + " ", 1), n("span", SJ, W(p(e)), 1)]),
					n("td", null, W(H(dg)(e.firstSeen)), 1),
					n("td", null, W(H(dg)(e.lastUsed)), 1),
					n("td", null, [e.blockedAt === null ? (Y(), V(P, { key: 1 }, [B(W(H(y)("rechnungswerk", "Aktiv")), 1)], 64)) : (Y(), V("span", CJ, W(H(y)("rechnungswerk", "Gesperrt")), 1))]),
					n("td", null, [e.blockedAt === null ? (Y(), z(H(J), {
						key: 1,
						disabled: r.value,
						onClick: (t) => m(e, !0)
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Person sperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : (Y(), z(H(J), {
						key: 0,
						disabled: r.value,
						onClick: (t) => m(e, !1)
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Person entsperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"]))])
				]))), 128))])])])),
				n("p", wJ, W(H(y)("rechnungswerk", "Eine Sperre gilt für die ganze Person: für alle ihre Schlüssel und verbundenen Werkzeuge, auch für später angelegte.")), 1),
				n("p", TJ, W(H(y)("rechnungswerk", "Alle Zugänge auf einmal sperrst du, indem du den MCP-Endpunkt ausschaltest.")), 1)
			], 64)) : q("", !0)
		]));
	}
}), [["__scopeId", "data-v-0e5dc714"]]), eY = () => _m("/license"), tY = (e) => bm("/license", { key: e }), nY = () => vm("/license/trial", {}), rY = () => vm("/license/refresh", {}), iY = () => xm("/license"), aY = { class: "rw-werkplus" }, oY = { class: "rw-hint" }, sY = ["href"], cY = { key: 0 }, lY = { key: 1 }, uY = ["href"], dY = {
	key: 6,
	class: "rw-werkplus__facts"
}, fY = {
	key: 7,
	class: "rw-hint"
}, pY = {
	key: 8,
	class: "rw-field"
}, mY = ["placeholder"], hY = {
	key: 9,
	class: "rw-hint"
}, gY = { class: "rw-werkplus__actions" }, _Y = { class: "rw-werkplus__privacy" }, vY = { class: "rw-werkplus__label" }, yY = { class: "rw-hint" }, bY = { class: "rw-hint" }, xY = { class: "rw-hint" }, SY = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "WerkPlusSettings",
	setup(e) {
		let t = eh(), r = T(null), i = T(""), a = T(!1), o = T(""), s = T(""), c = T(""), l = T(""), u = T(""), d = T(!1), f = T(!1), p = ["TRIAL_ALREADY_USED"], m = A(() => r.value?.canManage === !0 && !r.value.storeTooNew), h = A(() => r.value?.state === "valid" || r.value?.state === "grace"), g = A(() => r.value?.trial === !0 && h.value), _ = A(() => r.value?.trialEnded === !0 || r.value?.trial === !0 && r.value.state === "expired"), v = A(() => r.value?.tier === "werkplus" ? r.value.trial ? y("rechnungswerk", "WerkPlus – Testzeitraum") : "WerkPlus" : y("rechnungswerk", "Frei")), b = A(() => {
			let e = r.value;
			return !e || e.storeTooNew ? "" : e.keySet ? g.value || _.value ? y("rechnungswerk", "Jetzt kaufen") : "" : y("rechnungswerk", "WerkPlus kaufen");
		}), x = A(() => g.value || _.value), S = A(() => {
			let e = r.value?.licenseValidUntil, t = e ? Math.max(0, Math.ceil((new Date(e).getTime() - Date.now()) / 864e5)) : 0;
			return t === 1 ? y("rechnungswerk", "noch 1 Tag") : y("rechnungswerk", "noch {days} Tage", { days: t });
		}), ee = A(() => {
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
					text: y("rechnungswerk", "Die Lizenz ist abgelaufen und konnte noch nicht erneuert werden. Die Funktionen bleiben bis {date} erhalten.", { date: e.graceUntil ? te(e.graceUntil) : "" })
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
		function te(e) {
			return new Date(e).toLocaleDateString();
		}
		async function ne() {
			try {
				r.value = await eY(), o.value = "";
			} catch (e) {
				o.value = e.message ?? y("rechnungswerk", "Lizenzstatus konnte nicht geladen werden.");
			}
		}
		async function re(e) {
			a.value = !0, s.value = "", c.value = "", l.value = "";
			try {
				r.value = await e(), i.value = "";
			} catch (e) {
				let { message: t, code: n } = e, r = t ?? y("rechnungswerk", "WerkPlus hat einen Fehler gemeldet. Bitte versuche es später erneut.");
				n && p.includes(n) ? l.value = r : (s.value = r, c.value = n ?? ""), await ne();
			} finally {
				a.value = !1;
			}
		}
		function C() {
			return u.value = "", re(() => tY(i.value.trim()));
		}
		function w() {
			return f.value = !1, u.value = "", re(async () => {
				let e = await nY();
				return u.value = e.key, e.status;
			});
		}
		function E() {
			return re(rY);
		}
		function ie() {
			return d.value = !1, u.value = "", re(iY);
		}
		return vr(ne), (e, p) => (Y(), V("div", aY, [
			n("p", oY, [B(W(H(y)("rechnungswerk", "Mit einem WerkPlus-Schlüssel schaltet RechnungsWerk zusätzliche Funktionen frei. Ohne Schlüssel bleibt alles, wie es ist.")) + " " + W(H(y)("rechnungswerk", "Der Schlüssel gilt für alle Werk-Apps dieser Nextcloud und muss nur in einer davon eingetragen werden.")) + " ", 1), H(t).features ? (Y(), V("a", {
				key: 0,
				class: "rw-werkplus__link",
				href: H(t).features,
				target: "_blank",
				rel: "noopener noreferrer"
			}, W(H(y)("rechnungswerk", "Welche Funktionen WerkPlus bietet")), 9, sY)) : q("", !0)]),
			o.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : q("", !0),
			r.value ? (Y(), V(P, { key: 1 }, [
				r.value.storeTooNew ? (Y(), z(H(Q), {
					key: 0,
					type: "warning",
					text: H(y)("rechnungswerk", "Eine andere Werk-App hat die Lizenz in einem neueren Format gespeichert. Bitte aktualisiere RechnungsWerk.")
				}, null, 8, ["text"])) : q("", !0),
				ee.value ? (Y(), z(H(Q), {
					key: 1,
					type: ee.value.type,
					text: ee.value.text
				}, null, 8, ["type", "text"])) : q("", !0),
				u.value ? (Y(), z(H(Q), {
					key: 2,
					type: "success",
					class: "rw-werkplus__trial-key"
				}, {
					default: j(() => [
						h.value ? (Y(), V("p", cY, W(H(y)("rechnungswerk", "Der Testzeitraum läuft. Das ist dein WerkPlus-Schlüssel:")), 1)) : (Y(), V("p", lY, W(H(y)("rechnungswerk", "Der Testzeitraum ist gestartet, die Lizenz konnte aber noch nicht geprüft werden. Mit „Jetzt prüfen“ versuchst du es erneut. Das ist dein WerkPlus-Schlüssel:")), 1)),
						n("p", null, [n("code", null, W(u.value), 1)]),
						n("p", null, W(H(y)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er ist hinterlegt, wird aber nur jetzt vollständig angezeigt.")), 1)
					]),
					_: 1
				})) : q("", !0),
				l.value ? (Y(), z(H(Q), {
					key: 3,
					type: "info",
					text: l.value
				}, null, 8, ["text"])) : q("", !0),
				s.value ? (Y(), z(H(Q), {
					key: 4,
					type: "error"
				}, {
					default: j(() => [n("p", null, W(s.value), 1), c.value === "TRIAL_UNAVAILABLE" && H(t).trial ? (Y(), V("a", {
						key: 0,
						class: "rw-werkplus__link",
						href: H(t).trial,
						target: "_blank",
						rel: "noopener noreferrer"
					}, W(H(y)("rechnungswerk", "Testzeitraum auf werkwolke.de")), 9, uY)) : q("", !0)]),
					_: 1
				})) : r.value.lastError && !_.value ? (Y(), z(H(Q), {
					key: 5,
					type: "warning",
					text: r.value.lastError.message
				}, null, 8, ["text"])) : q("", !0),
				r.value.keySet ? (Y(), V("dl", dY, [
					n("dt", null, W(H(y)("rechnungswerk", "Tarif")), 1),
					n("dd", null, W(v.value), 1),
					g.value && r.value.licenseValidUntil ? (Y(), V(P, { key: 0 }, [n("dt", null, W(H(y)("rechnungswerk", "Testzeitraum läuft bis")), 1), n("dd", null, W(te(r.value.licenseValidUntil)) + " (" + W(S.value) + ")", 1)], 64)) : !r.value.trial && r.value.licenseValidUntil && h.value ? (Y(), V(P, { key: 1 }, [function(e) {
						return new Date(e).getTime() <= Date.now();
					}(r.value.licenseValidUntil) ? (Y(), V(P, { key: 0 }, [n("dt", null, W(H(y)("rechnungswerk", "Laufzeit")), 1), n("dd", null, W(H(y)("rechnungswerk", "abgelaufen, Karenz bis {date}", { date: r.value.graceUntil ? te(r.value.graceUntil) : "" })), 1)], 64)) : (Y(), V(P, { key: 1 }, [n("dt", null, W(H(y)("rechnungswerk", "Laufzeit bis")), 1), n("dd", null, W(te(r.value.licenseValidUntil)), 1)], 64))], 64)) : q("", !0),
					r.value.licensedEmployees ? (Y(), V(P, { key: 2 }, [n("dt", null, W(H(y)("rechnungswerk", "Lizenzierte Mitarbeitende")), 1), n("dd", null, W(r.value.licensedEmployees), 1)], 64)) : q("", !0),
					n("dt", null, W(H(y)("rechnungswerk", "Letzte erfolgreiche Prüfung")), 1),
					n("dd", null, W(r.value.lastCheckAt ? function(e) {
						return new Date(e).toLocaleString();
					}(r.value.lastCheckAt) : H(y)("rechnungswerk", "noch keine")), 1),
					n("dt", null, W(H(y)("rechnungswerk", "Schlüssel")), 1),
					n("dd", null, W(r.value.keyHint), 1)
				])) : q("", !0),
				!r.value.canManage && !r.value.storeTooNew ? (Y(), V("p", fY, W(H(y)("rechnungswerk", "Den Schlüssel können nur Nextcloud-Admins eintragen oder entfernen, weil er für alle Werk-Apps dieser Nextcloud gilt.")), 1)) : q("", !0),
				m.value ? (Y(), V("label", pY, [n("span", null, W(H(y)("rechnungswerk", "WerkPlus-Schlüssel")), 1), X(n("input", {
					"onUpdate:modelValue": p[0] ||= (e) => i.value = e,
					class: "rw-input",
					type: "text",
					autocomplete: "off",
					spellcheck: "false",
					placeholder: r.value.keySet ? H(y)("rechnungswerk", "gespeichert, leer lassen") : "wp_…"
				}, null, 8, mY), [[D, i.value]])])) : q("", !0),
				x.value ? (Y(), V("p", hY, W(H(y)("rechnungswerk", "Mit dem Kauf bekommst du einen eigenen Schlüssel. Trage ihn hier ein, er ersetzt den Testschlüssel.")), 1)) : q("", !0),
				n("div", gY, [
					m.value ? (Y(), z(H(J), {
						key: 0,
						variant: "primary",
						disabled: a.value || !i.value.trim() && !r.value.keySet,
						onClick: C
					}, {
						default: j(() => [B(W(r.value.keySet ? H(y)("rechnungswerk", "Speichern und prüfen") : H(y)("rechnungswerk", "Schlüssel prüfen und speichern")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0),
					m.value && !r.value.keySet ? (Y(), z(H(J), {
						key: 1,
						disabled: a.value,
						onClick: p[1] ||= (e) => f.value = !0
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "30 Tage testen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0),
					b.value && H(t).buy ? (Y(), z(H(J), {
						key: 2,
						href: H(t).buy,
						target: "_blank"
					}, {
						default: j(() => [B(W(b.value), 1)]),
						_: 1
					}, 8, ["href"])) : q("", !0),
					r.value.keySet && !r.value.storeTooNew ? (Y(), z(H(J), {
						key: 3,
						disabled: a.value,
						onClick: E
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Jetzt prüfen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0),
					m.value && r.value.keySet ? (Y(), z(H(J), {
						key: 4,
						variant: "tertiary",
						disabled: a.value,
						onClick: p[2] ||= (e) => d.value = !0
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Schlüssel entfernen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0)
				]),
				n("div", _Y, [
					n("span", vY, W(H(y)("rechnungswerk", "Was an WerkPlus übertragen wird")), 1),
					n("p", yY, W(H(y)("rechnungswerk", "Eine aus dieser Nextcloud abgeleitete Kennung, die Versionen der aktivierten Werk-Apps und, sobald vorhanden, der Schlüssel. Nicht übertragen werden Rechnungen, Kunden oder andere Belegdaten, Personendaten, Nextcloud-Benutzer- oder Datei-IDs.")), 1),
					n("p", bY, W(H(y)("rechnungswerk", "Die Lizenz wird auf diesem Server geprüft. Ist WerkPlus nicht erreichbar, arbeitet RechnungsWerk normal weiter.")), 1),
					n("p", xY, [B(W(H(y)("rechnungswerk", "Kennung dieser Nextcloud:")) + " ", 1), n("code", null, W(r.value.instanceUuid), 1)])
				])
			], 64)) : q("", !0),
			L(f1, {
				open: f.value,
				name: H(y)("rechnungswerk", "WerkPlus 30 Tage testen"),
				message: H(y)("rechnungswerk", "Der Testzeitraum läuft 30 Tage, braucht keine Zahlungsdaten, gilt für alle Werk-Apps dieser Nextcloud und ist je Nextcloud nur einmal möglich. Jetzt starten?"),
				confirmLabel: H(y)("rechnungswerk", "Testzeitraum starten"),
				onClose: p[3] ||= (e) => f.value = !1,
				onConfirm: w
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(f1, {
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
function CY(e) {
	if (typeof e != "string") return null;
	let t = e.trim().replace(/^#/, "");
	if (t.length === 3 && (t = t.split("").map((e) => e + e).join("")), !/^[0-9a-fA-F]{6}$/.test(t)) return null;
	let n = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, r = parseInt(t, 16);
	return .2126 * n(r >> 16 & 255) + .7152 * n(r >> 8 & 255) + .0722 * n(r & 255);
}
function wY(e, t) {
	let [n, r] = e > t ? [e, t] : [t, e];
	return (n + .05) / (r + .05);
}
// src/utils/invoiceNumber.ts
function TY(e, t, n, r, i) {
	return e.replace(/\{YYYY\}/g, String(n).padStart(4, "0")).replace(/\{YY\}/g, String(n % 100).padStart(2, "0")).replace(/\{MM\}/g, String(r).padStart(2, "0")).replace(/\{DD\}/g, String(i).padStart(2, "0")).replace(/\{(#+)\}/g, (e, n) => String(t).padStart(n.length, "0"));
}
// src/utils/fileName.ts
var EY = {
	ä: "ae",
	ö: "oe",
	ü: "ue",
	ß: "ss",
	Ä: "Ae",
	Ö: "Oe",
	Ü: "Ue"
};
function eX(e, t) {
	let n = (e) => String(e).padStart(2, "0"), r = {
		"{nummer}": t.nummer,
		"{YYYY}": String(t.date.getFullYear()),
		"{MM}": n(t.date.getMonth() + 1),
		"{DD}": n(t.date.getDate()),
		"{kunde}": t.kunde.replace(/[äöüßÄÖÜ]/g, (e) => EY[e] ?? e),
		"{typ}": t.typ
	}, i = e.replace(/\{nummer\}|\{YYYY\}|\{MM\}|\{DD\}|\{kunde\}|\{typ\}/g, (e) => r[e]);
	return ((i = i.replace(/[/\\:*?"<>|]/g, "-").replace(/\s+/g, " ").replace(/^[\s.]+|[\s.]+$/g, "").slice(0, 120)) || "rechnung-1") + ".pdf";
}
// src/utils/settingsAccess.ts
var tX = ["mcp"], nX = { class: "rw-view rw-view--narrow" }, rX = { class: "rw-settings-title" }, iX = {
	key: 0,
	class: "rw-settingspage"
}, aX = { class: "rw-settingspage__content" }, oX = { class: "rw-section" }, sX = { class: "rw-field" }, cX = { class: "rw-field" }, lX = { class: "rw-form-row" }, uX = { class: "rw-field" }, dX = { class: "rw-field" }, fX = { class: "rw-form-row" }, pX = { class: "rw-field" }, mX = ["placeholder"], hX = { class: "rw-field" }, gX = ["placeholder"], _X = { class: "rw-form-row" }, vX = { class: "rw-field" }, yX = ["placeholder"], bX = { class: "rw-field" }, xX = ["placeholder"], SX = { class: "rw-field" }, CX = ["placeholder"], wX = { class: "rw-hint" }, TX = { class: "rw-form-row" }, EX = { class: "rw-field" }, eZ = { class: "rw-field" }, tZ = { class: "rw-field" }, nZ = { class: "rw-hint" }, rZ = { class: "rw-field" }, iZ = ["value"], aZ = { class: "rw-hint" }, oZ = { class: "rw-section" }, sZ = { class: "rw-field" }, cZ = ["placeholder"], lZ = { class: "rw-hint" }, uZ = { class: "rw-form-row" }, dZ = { class: "rw-field" }, fZ = { class: "rw-field" }, pZ = { class: "rw-field" }, mZ = { class: "rw-hint" }, hZ = { class: "rw-field" }, gZ = ["placeholder"], _Z = { class: "rw-form-row" }, vZ = { class: "rw-field" }, yZ = { class: "rw-field" }, bZ = { class: "rw-hint" }, xZ = { class: "rw-section" }, SZ = { class: "rw-field rw-field--inline" }, CZ = { class: "rw-accent" }, wZ = ["aria-label"], TZ = { class: "rw-field" }, EZ = { class: "rw-accent-preview" }, eQ = { class: "rw-hint" }, tQ = {
	key: 0,
	class: "rw-hint"
}, nQ = { class: "rw-field" }, rQ = { class: "rw-logo" }, iQ = ["src", "alt"], aQ = {
	key: 1,
	class: "rw-logo__empty"
}, oQ = { class: "rw-logo__actions" }, sQ = { class: "rw-hint" }, cQ = { class: "rw-field" }, lQ = { class: "rw-hint" }, uQ = { class: "rw-field" }, dQ = { class: "rw-hint" }, fQ = { class: "rw-field" }, pQ = ["placeholder"], mQ = { class: "rw-hint" }, hQ = { class: "rw-section" }, gQ = { class: "rw-field" }, _Q = { class: "rw-hint" }, vQ = { class: "rw-field" }, yQ = { class: "rw-hint" }, bQ = { class: "rw-field rw-reset-mode" }, xQ = { class: "rw-hint" }, SQ = { class: "rw-section" }, CQ = { class: "rw-field" }, wQ = { class: "rw-hint" }, TQ = { class: "rw-field rw-reset-mode" }, EQ = { class: "rw-hint" }, e$ = { class: "rw-section" }, t$ = { class: "rw-field" }, n$ = { class: "rw-hint" }, r$ = { class: "rw-section" }, i$ = {
	key: 0,
	class: "rw-field"
}, a$ = ["placeholder"], o$ = { class: "rw-hint" }, s$ = {
	key: 1,
	class: "rw-field tax-rate-field"
}, c$ = ["value"], l$ = { class: "rw-field" }, u$ = ["onUpdate:modelValue", "aria-label"], d$ = ["onUpdate:modelValue", "placeholder"], f$ = { class: "rw-hint" }, p$ = { class: "rw-field" }, m$ = ["placeholder"], h$ = { class: "rw-section" }, g$ = { class: "rw-field rw-field--narrow" }, _$ = { class: "rw-hint" }, v$ = { class: "rw-section" }, y$ = { class: "rw-field" }, b$ = { class: "rw-hint" }, x$ = { class: "rw-form-row" }, S$ = { class: "rw-field" }, C$ = { class: "rw-field" }, w$ = { class: "rw-section" }, T$ = { class: "rw-field" }, E$ = { class: "rw-archive-folder" }, De = {
	key: 0,
	class: "rw-archive-folder__path"
}, Oe = {
	key: 1,
	class: "rw-archive-folder__empty"
}, ke = { class: "rw-field" }, Ae = ["placeholder"], je = { class: "rw-hint" }, Me = { class: "rw-section" }, Ne = { class: "rw-hint" }, Pe = { class: "rw-form-row" }, Fe = { class: "rw-field" }, Ie = { class: "rw-field rw-field--narrow" }, Le = { class: "rw-field rw-field--narrow" }, Re = { value: "none" }, ze = { class: "rw-form-row" }, Be = { class: "rw-field" }, Ve = { class: "rw-field" }, He = ["placeholder"], Ue = { class: "smtp-test" }, We = { class: "rw-section" }, Ge = { class: "rw-hint" }, Ke = { class: "rw-form-row" }, qe = { class: "rw-field" }, Je = { class: "rw-field rw-field--narrow" }, Ye = { class: "rw-field rw-field--narrow" }, Xe = { class: "rw-form-row" }, Ze = { class: "rw-field" }, Qe = { class: "rw-field" }, $e = ["placeholder"], Dt = { class: "rw-section" }, Ot = { class: "rw-hint" }, kt = { class: "rw-section" }, At = { class: "rw-hint rw-access-intro" }, jt = { class: "rw-access-group" }, Mt = { class: "rw-access-label" }, Nt = { class: "rw-hint rw-access-desc" }, Pt = { class: "rw-access-group" }, Ft = { class: "rw-access-label" }, It = { class: "rw-hint rw-access-desc" }, Lt = { class: "rw-section" }, Rt = { class: "rw-section" }, zt = {
	key: 0,
	class: "rw-section"
}, Bt = { class: "rw-action-bar" }, Vt = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "SettingsView",
	setup(e) {
		let t = hs(), r = w2(), i = S_(), a = C_(), o = (e) => function(e, t) {
			return !tX.includes(e) || t?.isNextcloudAdmin === !0;
		}(e, i.info), s = T([]);
		C(() => r.settings, () => {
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
		}, f = h2.map((e) => ({
			value: e,
			label: d[e]
		})), p = T([]), m = A(() => {
			let e = p.value, t = c.value?.timezone ?? "";
			return t !== "" && !e.includes(t) && (e = [t, ...e]), [{
				id: "",
				label: y("rechnungswerk", "Automatisch")
			}, ...e.map((e) => ({
				id: e,
				label: e
			}))];
		}), h = A({
			get: () => c.value?.timezone ?? "",
			set(e) {
				c.value && (c.value.timezone = e || null);
			}
		}), g = A(() => !!c.value?.vatId?.trim() || !!c.value?.registerNumber?.trim()), _ = A(() => [
			{
				label: y("rechnungswerk", "Firma"),
				items: [
					{
						key: "firma",
						label: y("rechnungswerk", "Firma"),
						icon: CW
					},
					{
						key: "bank",
						label: y("rechnungswerk", "Bankverbindung"),
						icon: tG
					},
					{
						key: "branding",
						label: y("rechnungswerk", "Branding"),
						icon: oG
					}
				]
			},
			{
				label: y("rechnungswerk", "Belege"),
				items: [
					{
						key: "rechnungsnummer",
						label: y("rechnungswerk", "Rechnungsnummer"),
						icon: gp
					},
					{
						key: "angebotsnummer",
						label: y("rechnungswerk", "Angebotsnummer"),
						icon: dG
					},
					{
						key: "dateiname",
						label: y("rechnungswerk", "PDF-Dateiname"),
						icon: Eu
					},
					{
						key: "texte",
						label: y("rechnungswerk", "Standardtexte"),
						icon: gG
					}
				]
			},
			{
				label: y("rechnungswerk", "Buchhaltung"),
				items: [{
					key: "steuer",
					label: y("rechnungswerk", "Steuer"),
					icon: xG
				}, {
					key: "zahlung",
					label: y("rechnungswerk", "Zahlung"),
					icon: EG
				}]
			},
			{
				label: y("rechnungswerk", "Versand"),
				items: [
					{
						key: "versand",
						label: y("rechnungswerk", "Versand"),
						icon: iK
					},
					{
						key: "smtp",
						label: y("rechnungswerk", "Eigenes SMTP-Konto"),
						icon: lK
					},
					{
						key: "datev",
						label: y("rechnungswerk", "DATEV-Rückmeldung"),
						icon: mK
					}
				]
			},
			{
				label: y("rechnungswerk", "Ablage & Zugriff"),
				items: [{
					key: "ablage",
					label: y("rechnungswerk", "Ablage in Nextcloud"),
					icon: yK
				}, {
					key: "zugriff",
					label: y("rechnungswerk", "Zugriff & Administration"),
					icon: wK
				}]
			},
			{
				label: y("rechnungswerk", "Lizenz"),
				items: [
					{
						key: "werkplus",
						label: y("rechnungswerk", "WerkPlus"),
						icon: nq
					},
					{
						key: "apikeys",
						label: y("rechnungswerk", "API-Schlüssel"),
						icon: sq
					},
					{
						key: "mcp",
						label: y("rechnungswerk", "KI-Zugriff über MCP"),
						icon: bB
					}
				]
			}
		].map((e) => ({
			...e,
			items: e.items.filter((e) => o(e.key))
		}))), v = T("firma");
		function b() {
			t.push({ name: "text-snippets" });
		}
		let x = T(null), ee = T(!1), te = T(""), ne = T(null);
		async function re(e) {
			te.value = e, await gn(), ne.value?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}
		let w = T(!1), E = T(!1), ie = T(!1), ae = T(!1), oe = T(!1), se = T(0), ce = T((/* @__PURE__ */ new Date()).getFullYear()), le = T((/* @__PURE__ */ new Date()).getMonth() + 1), ue = T((/* @__PURE__ */ new Date()).getDate()), O = T(null), de = T(0), fe = T(null), pe = T(null), me = A(() => c.value?.accentColor || "#2c3e50"), he = A(() => ({
			background: me.value,
			color: function(e) {
				let t = CY(e);
				return t === null ? "#000000" : wY(t, 1) >= wY(t, 0) ? "#ffffff" : "#000000";
			}(me.value)
		})), ge = A(() => function(e) {
			let t = CY(e);
			return t !== null && wY(t, 1) < 4.5;
		}(me.value));
		function _e(e) {
			c.value && (c.value.accentColor = e ?? null);
		}
		let k = T([]), ve = T([]), ye = T([]), be = T(!1), xe = T(!1), Se = T(""), Ce = null, we = T(""), Te = T(""), Ee = T(!1), M = T(""), et = T(!1), tt = T(!1), nt = A(() => c.value?.logoFileId ? x2(c.value.logoFileId) : ""), rt = A(() => be.value ? y("rechnungswerk", "Suche läuft\xA0…") : Se.value.trim().length < 2 ? y("rechnungswerk", "Tippe einen Namen (mind. 2 Zeichen), um Nutzer oder Gruppen zu finden.") : y("rechnungswerk", "Keine Treffer.")), it = A(() => c.value?.numberResetMode === "continuous" || ce.value === O.value ? se.value : 0), N = A(() => it.value + 1), at = A(() => {
			if (!c.value) return "";
			let e = pe.value && pe.value > 0 ? pe.value : N.value;
			return TY(c.value.numberFormat || "RE-{YYYY}-{####}", e, ce.value, le.value, ue.value);
		}), ot = A(() => {
			if (!c.value) return "";
			let e = c.value.quoteNumberResetMode === "continuous" || ce.value === fe.value ? de.value : 0;
			return TY(c.value.quoteNumberFormat || "AN-{YYYY}-{####}", e + 1, ce.value, le.value, ue.value);
		}), st = A(() => c.value ? eX(c.value.fileNameFormat || "{nummer}", {
			nummer: at.value,
			date: /* @__PURE__ */ new Date(),
			kunde: "Muster GmbH",
			typ: "Rechnung"
		}) : "");
		vr(async () => {
			try {
				await r.fetch(), F();
				let e = await y_();
				k.value = ct(e.admins), ve.value = ct(e.users);
			} catch (e) {
				Et(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function ct(e) {
			return e.map((e) => ({
				id: e,
				type: e.startsWith("group:") ? "group" : "user",
				displayName: e.replace(/^(user|group):/, "")
			}));
		}
		function lt(e) {
			Se.value = e, Ce && clearTimeout(Ce), e.trim().length < 2 ? (ye.value = [], be.value = !1) : (be.value = !0, Ce = setTimeout(async () => {
				try {
					ye.value = await x_(e.trim());
				} catch {
					ye.value = [];
				} finally {
					be.value = !1;
				}
			}, 300));
		}
		function F() {
			let e = r.settings;
			if (e) {
				se.value = e.numberCounter, O.value = e.numberCounterYear, de.value = e.quoteNumberCounter, fe.value = e.quoteNumberCounterYear;
				{
					let t = e.numberResetMode === "continuous" || ce.value === e.numberCounterYear ? e.numberCounter : 0;
					pe.value = t + 1;
				}
				x.value = e.archiveFolderPath ?? null, p.value = e.timezones ?? [], c.value = {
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
		function ut(e) {
			c.value && (e ? w.value = !0 : c.value.smallBusiness = !1);
		}
		function dt() {
			w.value = !1, c.value && (c.value.smallBusiness = !0);
		}
		function I(e) {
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
		async function R() {
			let e;
			try {
				e = await ag(y("rechnungswerk", "Zielordner für die Ablage wählen")).setMultiSelect(!1).setMimeTypeFilter(["httpd/unix-directory"]).allowDirectories(!0).addButton({
					label: y("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof ng) return;
				Et(e, y("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				ee.value = !0, te.value = "";
				try {
					let t = await S2(e);
					c.value && (c.value.archiveFolderId = t.archiveFolderId), x.value = t.archiveFolderPath;
				} catch (e) {
					Et(e, y("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				} finally {
					ee.value = !1;
				}
			}
		}
		async function xt() {
			ee.value = !0, te.value = "";
			try {
				await C2(), c.value && (c.value.archiveFolderId = null, c.value.archiveEnabled = !1), x.value = null;
			} catch (e) {
				Et(e, y("rechnungswerk", "Zielordner konnte nicht entfernt werden."));
			} finally {
				ee.value = !1;
			}
		}
		async function St() {
			let e;
			try {
				e = await ag(y("rechnungswerk", "Firmenlogo wählen")).setMultiSelect(!1).setMimeTypeFilter([
					"image/png",
					"image/jpeg",
					"image/gif"
				]).addButton({
					label: y("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof ng) return;
				Et(e, y("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				tt.value = !0, te.value = "";
				try {
					let t = await y2(e);
					c.value && (c.value.logoFileId = t.logoFileId);
				} catch (e) {
					Et(e, y("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				} finally {
					tt.value = !1;
				}
			}
		}
		async function Ct() {
			tt.value = !0, te.value = "";
			try {
				await b2(), c.value && (c.value.logoFileId = null);
			} catch (e) {
				Et(e, y("rechnungswerk", "Logo konnte nicht entfernt werden."));
			} finally {
				tt.value = !1;
			}
		}
		async function wt() {
			if (!c.value) return;
			te.value = "";
			let e = (c.value.numberFormat || "").trim();
			if (c.value.numberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(e)) {
				re(y("rechnungswerk", "Bei jährlichem Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let t = pe.value;
			if (t == null || !Number.isInteger(t) || t < 1) {
				re(y("rechnungswerk", "Die nächste Rechnungsnummer muss eine ganze Zahl ab 1 sein."));
				return;
			}
			if (t < N.value) {
				re(y("rechnungswerk", "Die nächste Rechnungsnummer muss mindestens {min} sein, da bereits die Nummer {issued} vergeben wurde.", {
					min: N.value,
					issued: it.value
				}));
				return;
			}
			let n = (c.value.quoteNumberFormat || "").trim();
			if (c.value.quoteNumberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(n)) {
				re(y("rechnungswerk", "Bei jährlichem Angebots-Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let i = (c.value.fileNameFormat || "").trim();
			if (i !== "" && !i.includes("{nummer}")) {
				re(y("rechnungswerk", "Das Dateinamen-Schema muss den Platzhalter {nummer} enthalten, damit Dateinamen eindeutig bleiben."));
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
					re(y("rechnungswerk", "Bitte eine gültige E-Mail-Adresse angeben ({field}).", { field: t }));
					return;
				}
			}
			let o = [];
			for (let e of s.value) {
				let t = E1(e.percentInput);
				if (t === null) {
					re(y("rechnungswerk", "Steuersätze bitte mit höchstens einer Nachkommastelle angeben (0 bis 99,9 %)."));
					return;
				}
				let n = e.label.trim();
				o.push({
					rateBp: t,
					label: n === "" ? null : n
				});
			}
			if (!c.value.smallBusiness && !o.some((e) => e.rateBp === c.value.defaultTaxRateBp)) re(y("rechnungswerk", "Der Standard-USt-Satz muss einer der konfigurierten Steuersätze sein."));
			else {
				xe.value = !0;
				try {
					let e = { ...c.value };
					e.taxRates = o, t > N.value && (e.numberCounter = t - 1), delete e.logoFileId, delete e.archiveFolderId, we.value !== "" && (e.smtpPassword = we.value), Te.value !== "" && (e.imapPassword = Te.value);
					try {
						await r.save(e);
					} catch (e) {
						Et(e, y("rechnungswerk", "Speichern der Einstellungen fehlgeschlagen."));
						return;
					}
					try {
						await b_({
							admins: k.value.map((e) => e.id),
							users: ve.value.map((e) => e.id)
						});
					} catch (e) {
						Et(e, y("rechnungswerk", "Einstellungen gespeichert, aber die Zugriffsrechte konnten nicht gespeichert werden. Bitte erneut speichern."));
						return;
					}
					we.value = "", Te.value = "", F();
				} finally {
					xe.value = !1;
				}
			}
		}
		async function Tt() {
			if (c.value?.smtpHost) {
				Ee.value = !0, M.value = "";
				try {
					await g2({
						host: c.value.smtpHost,
						port: c.value.smtpPort ?? 587,
						security: c.value.smtpSecurity || "starttls",
						user: c.value.smtpUser ?? "",
						password: we.value
					}), et.value = !0, M.value = y("rechnungswerk", "Verbindung erfolgreich.");
				} catch (e) {
					et.value = !1, M.value = e.message ?? y("rechnungswerk", "Verbindung fehlgeschlagen.");
				} finally {
					Ee.value = !1;
				}
			}
		}
		function Et(e, t) {
			re(e.message ?? t), console.error("[rechnungswerk] settings:", e);
		}
		return (e, t) => (Y(), V("div", nX, [
			n("h2", rX, W(H(y)("rechnungswerk", "Verwaltung")), 1),
			n("div", {
				ref_key: "errorAnchor",
				ref: ne
			}, [te.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: te.value
			}, null, 8, ["text"])) : q("", !0)], 512),
			c.value ? (Y(), V("div", iX, [L(wB, {
				groups: _.value,
				modelValue: v.value,
				ariaLabel: H(y)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": t[0] ||= (e) => v.value = e
			}, null, 8, [
				"groups",
				"modelValue",
				"ariaLabel"
			]), n("div", aX, [
				X(n("section", oX, [
					n("h3", null, W(H(y)("rechnungswerk", "Firma")), 1),
					n("label", sX, [n("span", null, W(H(y)("rechnungswerk", "Firmenname")), 1), X(n("input", {
						"onUpdate:modelValue": t[1] ||= (e) => c.value.companyName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.companyName]])]),
					n("label", cX, [n("span", null, W(H(y)("rechnungswerk", "Adresse")), 1), X(n("textarea", {
						"onUpdate:modelValue": t[2] ||= (e) => c.value.companyAddress = e,
						class: "rw-input",
						rows: "3"
					}, null, 512), [[D, c.value.companyAddress]])]),
					n("div", lX, [n("label", uX, [n("span", null, W(H(y)("rechnungswerk", "USt-IdNr.")), 1), X(n("input", {
						"onUpdate:modelValue": t[3] ||= (e) => c.value.vatId = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.vatId]])]), n("label", dX, [n("span", null, W(H(y)("rechnungswerk", "Steuernummer")), 1), X(n("input", {
						"onUpdate:modelValue": t[4] ||= (e) => c.value.taxNumber = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.taxNumber]])])]),
					n("div", fX, [n("label", pX, [n("span", null, W(H(y)("rechnungswerk", "Registergericht")), 1), X(n("input", {
						"onUpdate:modelValue": t[5] ||= (e) => c.value.registerCourt = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. Amtsgericht Stuttgart")
					}, null, 8, mX), [[D, c.value.registerCourt]])]), n("label", hX, [n("span", null, W(H(y)("rechnungswerk", "Registernummer")), 1), X(n("input", {
						"onUpdate:modelValue": t[6] ||= (e) => c.value.registerNumber = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. HRB 12345")
					}, null, 8, gX), [[D, c.value.registerNumber]])])]),
					n("div", _X, [n("label", vX, [n("span", null, W(H(y)("rechnungswerk", "Sitz")), 1), X(n("input", {
						"onUpdate:modelValue": t[7] ||= (e) => c.value.registeredOffice = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. Stuttgart")
					}, null, 8, yX), [[D, c.value.registeredOffice]])]), n("label", bX, [n("span", null, W(H(y)("rechnungswerk", "Webseite")), 1), X(n("input", {
						"onUpdate:modelValue": t[8] ||= (e) => c.value.website = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. www.beispiel.de")
					}, null, 8, xX), [[D, c.value.website]])])]),
					n("label", SX, [n("span", null, W(H(y)("rechnungswerk", "Geschäftsführung oder Vorstand")), 1), X(n("input", {
						"onUpdate:modelValue": t[9] ||= (e) => c.value.management = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. Geschäftsführer: Max Mustermann")
					}, null, 8, CX), [[D, c.value.management]])]),
					n("p", wX, W(H(y)("rechnungswerk", "Pflichtangaben im Fuß: GmbH, UG und AG nennen Sitz, Registergericht und Registernummer, dazu GmbH und UG alle Geschäftsführer, eine AG alle Vorstandsmitglieder und den Vorsitz des Vorstands, jeweils mit ausgeschriebenem Vornamen. Gibt es einen Aufsichtsrat, gehört dessen Vorsitz in den zusätzlichen Text im Fuß. Eine GmbH & Co. KG nennt dort zusätzlich Firma, Sitz, Registergericht, Registernummer und Geschäftsführer der Komplementärin. Eingetragene Kaufleute, OHG und KG nennen Sitz, Registergericht und Registernummer. Der Sitz ist der Ort laut Handelsregister und steht zusätzlich zur Anschrift, auch wenn der Ort derselbe ist. Leere Felder erscheinen nicht auf der Rechnung.")), 1),
					g.value ? q("", !0) : (Y(), z(H(Q), {
						key: 0,
						type: "warning",
						heading: H(y)("rechnungswerk", "Deine E-Rechnungen lösen bei Prüfprogrammen einen Fehler aus."),
						text: H(y)("rechnungswerk", "Ohne USt-IdNr. oder Registernummer (z. B. Handelsregister) meldet die Prüfung nach EN 16931 einen Fehler. Steuerlich ist das unschädlich, die Steuernummer reicht als Pflichtangabe. Manche Unternehmen weisen solche Rechnungen aber automatisch zurück. Trage für Rechnungen an Unternehmen deshalb eines der beiden Felder ein. Eine USt-IdNr. kannst du kostenlos beim Bundeszentralamt für Steuern beantragen, auch als Kleinunternehmer.")
					}, null, 8, ["heading", "text"])),
					n("div", TX, [
						n("label", EX, [n("span", null, W(H(y)("rechnungswerk", "Ansprechpartner")), 1), X(n("input", {
							"onUpdate:modelValue": t[10] ||= (e) => c.value.contactPerson = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[D, c.value.contactPerson]])]),
						n("label", eZ, [n("span", null, W(H(y)("rechnungswerk", "Telefon")), 1), X(n("input", {
							"onUpdate:modelValue": t[11] ||= (e) => c.value.contactPhone = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[D, c.value.contactPhone]])]),
						n("label", tZ, [n("span", null, W(H(y)("rechnungswerk", "Kontakt-E-Mail")), 1), X(n("input", {
							"onUpdate:modelValue": t[12] ||= (e) => c.value.contactEmail = e,
							class: "rw-input",
							type: "email"
						}, null, 512), [[D, c.value.contactEmail]])])
					]),
					n("p", nZ, W(H(y)("rechnungswerk", "Ansprechpartner und Kontaktdaten erscheinen auf jeder Rechnung (für Rückfragen des Kunden).")), 1),
					n("label", rZ, [n("span", null, W(H(y)("rechnungswerk", "Zeitzone")), 1), X(n("select", {
						"onUpdate:modelValue": t[13] ||= (e) => h.value = e,
						class: "rw-input"
					}, [(Y(!0), V(P, null, l(m.value, (e) => (Y(), V("option", {
						key: e.id,
						value: e.id
					}, W(e.label), 9, iZ))), 128))], 512), [[S, h.value]])]),
					n("p", aZ, W(H(y)("rechnungswerk", "Bestimmt, welcher Tag „heute“ ist: Rechnungsdatum, Jahr der Rechnungsnummer, Fälligkeit und Zahlungsdatum. Automatisch nimmt die Zeitzone des Servers, ist dort keine eingestellt, Europe/Berlin.")), 1)
				], 512), [[En, v.value === "firma"]]),
				X(n("section", oZ, [
					n("h3", null, W(H(y)("rechnungswerk", "Bankverbindung")), 1),
					n("label", sZ, [n("span", null, W(H(y)("rechnungswerk", "Kontoinhaber")), 1), X(n("input", {
						"onUpdate:modelValue": t[14] ||= (e) => c.value.accountHolder = e,
						class: "rw-input",
						type: "text",
						maxlength: "70",
						placeholder: c.value.companyName ?? ""
					}, null, 8, cZ), [[D, c.value.accountHolder]])]),
					n("p", lZ, W(H(y)("rechnungswerk", "Leer lassen, wenn das Konto auf den Firmennamen läuft.")), 1),
					n("div", uZ, [n("label", dZ, [n("span", null, W(H(y)("rechnungswerk", "IBAN")), 1), X(n("input", {
						"onUpdate:modelValue": t[15] ||= (e) => c.value.iban = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.iban]])]), n("label", fZ, [n("span", null, W(H(y)("rechnungswerk", "BIC")), 1), X(n("input", {
						"onUpdate:modelValue": t[16] ||= (e) => c.value.bic = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.bic]])])]),
					n("label", pZ, [n("span", null, W(H(y)("rechnungswerk", "Bankname")), 1), X(n("input", {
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
						default: j(() => [B(W(H(y)("rechnungswerk", "Girocode (Bezahl-QR-Code) auf Rechnungen anzeigen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("p", mZ, W(H(y)("rechnungswerk", "Druckt einen EPC-QR-Code neben die Bankverbindung: Kunden scannen ihn mit der Banking-App, Empfänger, Betrag und Verwendungszweck sind vorausgefüllt. Erscheint nur auf Rechnungen zum Überweisen mit positivem Betrag, nicht auf Stornobelegen, Lastschrift- oder Bar-Rechnungen.")), 1),
					H(a) ? (Y(), V(P, { key: 0 }, [
						n("h3", null, W(H(y)("rechnungswerk", "SEPA-Lastschrift")), 1),
						n("label", hZ, [n("span", null, W(H(y)("rechnungswerk", "Gläubiger-ID")), 1), X(n("input", {
							"onUpdate:modelValue": t[19] ||= (e) => c.value.sepaCreditorId = e,
							class: "rw-input",
							type: "text",
							maxlength: "35",
							placeholder: H(y)("rechnungswerk", "z. B. DE98ZZZ09999999999")
						}, null, 8, gZ), [[D, c.value.sepaCreditorId]])]),
						n("div", _Z, [n("label", vZ, [n("span", null, W(H(y)("rechnungswerk", "Vorabankündigung (Kalendertage)")), 1), X(n("input", {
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
						]])]), n("label", yZ, [n("span", null, W(H(y)("rechnungswerk", "Einreichungsvorlauf (Bankarbeitstage)")), 1), X(n("input", {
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
						n("p", bZ, W(H(y)("rechnungswerk", "Eingezogen wird auf das Konto oben. Die Rechnung kündigt den Einzug an; 14 Tage sind die Regel, kürzer nur, wenn es mit dem Kunden vereinbart ist. Der Vorlauf gibt an, wie viele Bankarbeitstage vor dem Einzugsdatum die Datei bei der Bank sein muss.")), 1)
					], 64)) : q("", !0)
				], 512), [[En, v.value === "bank"]]),
				X(n("section", xZ, [
					n("h3", null, W(H(y)("rechnungswerk", "Branding")), 1),
					n("div", SZ, [n("span", null, W(H(y)("rechnungswerk", "Akzentfarbe")), 1), n("div", CZ, [L(H(_W), {
						modelValue: me.value,
						advancedFields: "",
						"onUpdate:modelValue": _e
					}, {
						default: j(() => [n("button", {
							type: "button",
							class: "rw-accent__trigger",
							"aria-label": H(y)("rechnungswerk", "Akzentfarbe") + ": " + me.value.toUpperCase(),
							style: gt(he.value)
						}, W(me.value.toUpperCase()), 13, wZ)]),
						_: 1
					}, 8, ["modelValue"]), c.value.accentColor ? (Y(), z(H(J), {
						key: 0,
						variant: "tertiary",
						onClick: t[22] ||= (e) => c.value.accentColor = null
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Zurücksetzen")), 1)]),
						_: 1
					})) : q("", !0)])]),
					n("div", TZ, [
						n("table", EZ, [n("thead", null, [n("tr", { style: gt(he.value) }, [...t[56] ||= [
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
						n("p", eQ, W(H(y)("rechnungswerk", "So erscheint die Kopfzeile der Positionstabelle auf der Rechnung.")), 1),
						ge.value ? (Y(), V("p", tQ, W(H(y)("rechnungswerk", "Auf dieser Farbe wäre weiße Schrift zu blass, deshalb steht sie schwarz auf der Rechnung. Die Farbe selbst bleibt unverändert.")), 1)) : q("", !0)
					]),
					n("div", nQ, [
						n("span", null, W(H(y)("rechnungswerk", "Firmenlogo")), 1),
						n("div", rQ, [c.value.logoFileId ? (Y(), V("img", {
							key: 0,
							src: nt.value,
							alt: H(y)("rechnungswerk", "Firmenlogo"),
							class: "rw-logo__preview"
						}, null, 8, iQ)) : (Y(), V("span", aQ, W(H(y)("rechnungswerk", "Kein Logo gewählt")), 1)), n("div", oQ, [L(H(J), {
							disabled: tt.value,
							onClick: St
						}, {
							default: j(() => [B(W(c.value.logoFileId ? H(y)("rechnungswerk", "Logo ändern") : H(y)("rechnungswerk", "Logo wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]), c.value.logoFileId ? (Y(), z(H(J), {
							key: 0,
							variant: "tertiary",
							disabled: tt.value,
							onClick: Ct
						}, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0)])]),
						n("p", sQ, W(H(y)("rechnungswerk", "Wird oben auf der Rechnung angezeigt. PNG, JPEG oder GIF.")), 1)
					]),
					n("div", cQ, [
						n("span", null, W(H(y)("rechnungswerk", "Position des Logos")), 1),
						(Y(), V(P, null, l(u, (e) => L(H(ht), {
							key: e.value,
							type: "radio",
							name: "rw-logo-position",
							value: e.value,
							modelValue: c.value.logoPosition,
							"onUpdate:modelValue": t[23] ||= (e) => {
								c.value && (c.value.logoPosition = e);
							}
						}, {
							default: j(() => [B(W(e.label), 1)]),
							_: 2
						}, 1032, ["value", "modelValue"])), 64)),
						n("p", lQ, W(H(y)("rechnungswerk", "Ohne Logo steht an dieser Stelle der Firmenname.")), 1)
					]),
					n("div", uQ, [
						n("span", null, W(H(y)("rechnungswerk", "Angaben im Infoblock")), 1),
						(Y(!0), V(P, null, l(H(f), (e) => (Y(), z(H(ht), {
							key: e.value,
							modelValue: !c.value.infoHidden.includes(e.value),
							"onUpdate:modelValue": (t) => function(e, t) {
								c.value && (c.value.infoHidden = vW(c.value.infoHidden, e, t));
							}(e.value, t)
						}, {
							default: j(() => [B(W(e.label), 1)]),
							_: 2
						}, 1032, ["modelValue", "onUpdate:modelValue"]))), 128)),
						n("p", dQ, W(H(y)("rechnungswerk", "Eingeschaltete Angaben erscheinen rechts neben der Anschrift, wenn sie auf der Rechnung ausgefüllt sind. Rechnungsnummer, Datum, Leistungszeitraum und Fälligkeit stehen immer dort. Die USt-IdNr. des Kunden erscheint bei innergemeinschaftlichen Lieferungen und Reverse Charge, wo sie Pflicht ist. In der E-Rechnung bleiben alle Angaben enthalten.")), 1)
					]),
					n("label", fQ, [n("span", null, W(H(y)("rechnungswerk", "Zusätzlicher Text im Fuß")), 1), X(n("textarea", {
						"onUpdate:modelValue": t[24] ||= (e) => c.value.footerText = e,
						class: "rw-input",
						rows: "2",
						maxlength: "300",
						placeholder: H(y)("rechnungswerk", "z. B. Vorstand: Erika Muster (Vorsitzende), Max Beispiel")
					}, null, 8, pQ), [[D, c.value.footerText]])]),
					n("p", mQ, W(H(y)("rechnungswerk", "Erscheint unter den Firmenangaben im Fuß jeder Seite, etwa für den Vorstand eines Vereins oder den Vorsitz des Aufsichtsrats.")), 1)
				], 512), [[En, v.value === "branding"]]),
				X(n("section", hQ, [
					n("h3", null, W(H(y)("rechnungswerk", "Rechnungsnummer")), 1),
					n("label", gQ, [n("span", null, W(H(y)("rechnungswerk", "Format")), 1), X(n("input", {
						"onUpdate:modelValue": t[25] ||= (e) => c.value.numberFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.numberFormat]])]),
					n("p", _Q, [
						B(W(H(y)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[58] ||= n("br", null, null, -1),
						B(" " + W(H(y)("rechnungswerk", "Vorschau: {preview}", { preview: at.value })), 1)
					]),
					n("label", vQ, [n("span", null, W(H(y)("rechnungswerk", "Nächste Rechnungsnummer")), 1), X(n("input", {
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
					n("p", yQ, W(H(y)("rechnungswerk", "Die laufende Nummer der nächsten Rechnung. Zum Einstieg in eine bestehende Nummernfolge hier den gewünschten Wert setzen. Nummern lassen sich nur vorwärts setzen, nie unter eine bereits vergebene.")), 1),
					n("div", bQ, [
						n("span", null, W(H(y)("rechnungswerk", "Nummernkreis")), 1),
						L(H(ht), {
							type: "radio",
							name: "rw-reset-mode",
							value: "yearly",
							modelValue: c.value.numberResetMode,
							"onUpdate:modelValue": _t
						}, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						L(H(ht), {
							type: "radio",
							name: "rw-reset-mode",
							value: "continuous",
							modelValue: c.value.numberResetMode,
							"onUpdate:modelValue": _t
						}, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					n("p", xQ, W(H(y)("rechnungswerk", "Bei „Jährlich zurücksetzen“ muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten, sonst entstehen doppelte Rechnungsnummern. „Fortlaufend“ kommt ohne Jahr aus.")), 1)
				], 512), [[En, v.value === "rechnungsnummer"]]),
				X(n("section", SQ, [
					n("h3", null, W(H(y)("rechnungswerk", "Angebotsnummer")), 1),
					n("label", CQ, [n("span", null, W(H(y)("rechnungswerk", "Format")), 1), X(n("input", {
						"onUpdate:modelValue": t[27] ||= (e) => c.value.quoteNumberFormat = e,
						class: "rw-input",
						type: "text",
						placeholder: "AN-{YYYY}-{####}"
					}, null, 512), [[D, c.value.quoteNumberFormat]])]),
					n("p", wQ, [
						B(W(H(y)("rechnungswerk", "Eigener, von den Rechnungen unabhängiger Nummernkreis. Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[59] ||= n("br", null, null, -1),
						B(" " + W(H(y)("rechnungswerk", "Vorschau: {preview}", { preview: ot.value })), 1)
					]),
					n("div", TQ, [
						n("span", null, W(H(y)("rechnungswerk", "Nummernkreis")), 1),
						L(H(ht), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "yearly",
							modelValue: c.value.quoteNumberResetMode,
							"onUpdate:modelValue": yt
						}, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						L(H(ht), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "continuous",
							modelValue: c.value.quoteNumberResetMode,
							"onUpdate:modelValue": yt
						}, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					n("p", EQ, W(H(y)("rechnungswerk", "Angebote haben keine gesetzliche Nummernkreis-Pflicht; Lücken sind erlaubt. Bei „Jährlich zurücksetzen“ muss das Format dennoch eine Jahreskomponente enthalten.")), 1)
				], 512), [[En, v.value === "angebotsnummer"]]),
				X(n("section", e$, [
					n("h3", null, W(H(y)("rechnungswerk", "PDF-Dateiname")), 1),
					n("label", t$, [n("span", null, W(H(y)("rechnungswerk", "Schema")), 1), X(n("input", {
						"onUpdate:modelValue": t[28] ||= (e) => c.value.fileNameFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.fileNameFormat]])]),
					n("p", n$, [
						B(W(H(y)("rechnungswerk", "Gilt für Download, Kundenmail und DATEV-Mail. Platzhalter: {nummer} Rechnungsnummer, {YYYY}/{MM}/{DD} Rechnungsdatum, {kunde} Kundenname, {typ} Rechnung/Storno. {nummer} ist Pflicht.")) + " ", 1),
						t[60] ||= n("br", null, null, -1),
						B(" " + W(H(y)("rechnungswerk", "Vorschau: {preview}", { preview: st.value })), 1)
					])
				], 512), [[En, v.value === "dateiname"]]),
				X(n("section", r$, [
					n("h3", null, W(H(y)("rechnungswerk", "Steuer")), 1),
					L(H(ht), {
						type: "switch",
						modelValue: c.value.smallBusiness,
						"onUpdate:modelValue": ut
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Kleinunternehmer nach §19 UStG (kein USt-Ausweis)")), 1)]),
						_: 1
					}, 8, ["modelValue"]),
					c.value.smallBusiness ? (Y(), V("label", i$, [
						n("span", null, W(H(y)("rechnungswerk", "Hinweistext auf der Rechnung (§ 19 UStG)")), 1),
						X(n("textarea", {
							"onUpdate:modelValue": t[29] ||= (e) => c.value.smallBusinessNote = e,
							class: "rw-input",
							rows: "2",
							placeholder: H(l2)
						}, null, 8, a$), [[D, c.value.smallBusinessNote]]),
						n("span", o$, W(H(y)("rechnungswerk", "Erscheint bei aktiviertem Kleinunternehmer-Status auf der Rechnung. Leer lassen für den Standardtext.")), 1)
					])) : q("", !0),
					c.value.smallBusiness ? q("", !0) : (Y(), V("label", s$, [n("span", null, W(H(y)("rechnungswerk", "Standard-USt-Satz")), 1), X(n("select", {
						"onUpdate:modelValue": t[30] ||= (e) => c.value.defaultTaxRateBp = e,
						class: "rw-input"
					}, [(Y(!0), V(P, null, l(H(r).rateOptions(c.value.defaultTaxRateBp), (e) => (Y(), V("option", {
						key: e.rateBp,
						value: e.rateBp
					}, W(H(T1)(e.rateBp)), 9, c$))), 128))], 512), [[
						S,
						c.value.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])),
					n("div", l$, [
						n("span", null, W(H(y)("rechnungswerk", "Steuersätze")), 1),
						(Y(!0), V(P, null, l(s.value, (e, t) => (Y(), V("div", {
							key: t,
							class: "rw-taxrate-row"
						}, [
							X(n("input", {
								"onUpdate:modelValue": (t) => e.percentInput = t,
								class: "rw-input",
								type: "text",
								inputmode: "decimal",
								"aria-label": H(y)("rechnungswerk", "Satz in Prozent, Zeile {n}", { n: t + 1 })
							}, null, 8, u$), [[D, e.percentInput]]),
							X(n("input", {
								"onUpdate:modelValue": (t) => e.label = t,
								class: "rw-input",
								type: "text",
								maxlength: "80",
								placeholder: H(y)("rechnungswerk", "Beschriftung für die Steuerzeile (optional)")
							}, null, 8, d$), [[D, e.label]]),
							L(H(J), {
								variant: "tertiary",
								disabled: s.value.length <= 1,
								"aria-label": H(y)("rechnungswerk", "Satz entfernen"),
								onClick: (e) => s.value.splice(t, 1)
							}, {
								icon: j(() => [L(h3, { size: 20 })]),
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
							icon: j(() => [L(u0, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "Satz hinzufügen")), 1)]),
							_: 1
						}),
						n("span", f$, W(H(y)("rechnungswerk", "Satz in Prozent mit einer Nachkommastelle, z. B. 7,8. Die Beschriftung erscheint in der Steuerzeile des Belegs und in der E-Rechnung.")), 1)
					]),
					n("label", p$, [n("span", null, W(H(y)("rechnungswerk", "Vorbelegung Befreiungsgrund (steuerfrei Inland)")), 1), X(n("input", {
						"onUpdate:modelValue": t[32] ||= (e) => c.value.exemptDomesticReasonDefault = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						placeholder: H(y)("rechnungswerk", "Steuerfrei nach § 4 Nr. 12 Buchst. a UStG")
					}, null, 8, m$), [[D, c.value.exemptDomesticReasonDefault]])])
				], 512), [[En, v.value === "steuer"]]),
				X(n("section", h$, [
					n("h3", null, W(H(y)("rechnungswerk", "Zahlung")), 1),
					n("label", g$, [n("span", null, W(H(y)("rechnungswerk", "Standard-Zahlungsziel (Tage)")), 1), X(n("input", {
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
					n("p", _$, W(H(y)("rechnungswerk", "Wird bei neuen Rechnungen als Zahlungsziel vorbelegt. Leer lassen für kein Standardziel.")), 1)
				], 512), [[En, v.value === "zahlung"]]),
				X(n("section", v$, [
					n("h3", null, W(H(y)("rechnungswerk", "Versand")), 1),
					n("label", y$, [n("span", null, W(H(y)("rechnungswerk", "DATEV-Upload-Mail")), 1), X(n("input", {
						"onUpdate:modelValue": t[34] ||= (e) => c.value.datevUploadMail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[D, c.value.datevUploadMail]])]),
					L(H(ht), {
						type: "switch",
						modelValue: c.value.datevAutoSend,
						disabled: !c.value.datevUploadMail,
						"onUpdate:modelValue": I
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "E-Rechnung beim Festschreiben automatisch an DATEV senden")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("p", b$, W(H(y)("rechnungswerk", "Sendet bei jedem Festschreiben automatisch eine E-Mail mit der ZUGFeRD-PDF an die DATEV-Upload-Mail.")), 1),
					n("div", x$, [n("label", S$, [n("span", null, W(H(y)("rechnungswerk", "Absender-Name")), 1), X(n("input", {
						"onUpdate:modelValue": t[35] ||= (e) => c.value.smtpFromName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.smtpFromName]])]), n("label", C$, [n("span", null, W(H(y)("rechnungswerk", "Absender-E-Mail")), 1), X(n("input", {
						"onUpdate:modelValue": t[36] ||= (e) => c.value.smtpFromEmail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[D, c.value.smtpFromEmail]])])])
				], 512), [[En, v.value === "versand"]]),
				X(n("section", w$, [
					n("h3", null, W(H(y)("rechnungswerk", "Ablage in Nextcloud")), 1),
					n("div", T$, [n("span", null, W(H(y)("rechnungswerk", "Zielordner")), 1), n("div", E$, [
						x.value ? (Y(), V("span", De, W(x.value), 1)) : (Y(), V("span", Oe, W(H(y)("rechnungswerk", "Kein Ordner gewählt")), 1)),
						L(H(J), {
							disabled: ee.value,
							onClick: R
						}, {
							default: j(() => [B(W(x.value ? H(y)("rechnungswerk", "Ordner ändern") : H(y)("rechnungswerk", "Ordner wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						x.value ? (Y(), z(H(J), {
							key: 2,
							variant: "tertiary",
							disabled: ee.value,
							onClick: xt
						}, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0)
					])]),
					L(H(ht), {
						type: "switch",
						modelValue: c.value.archiveEnabled,
						disabled: !c.value.archiveFolderId,
						"onUpdate:modelValue": pt
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "ZUGFeRD-PDF beim Festschreiben automatisch im Zielordner ablegen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("label", ke, [n("span", null, W(H(y)("rechnungswerk", "Unterordner (optional)")), 1), X(n("input", {
						"onUpdate:modelValue": t[37] ||= (e) => c.value.archiveSubfolder = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. {YYYY}")
					}, null, 8, Ae), [[D, c.value.archiveSubfolder]])]),
					n("p", je, [
						B(W(H(y)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {MM} Monat, {DD} Tag (Rechnungsdatum). Unterordner werden bei Bedarf angelegt. Vorhandene Dateien werden nie überschrieben.")) + " ", 1),
						t[61] ||= n("br", null, null, -1),
						B(" " + W(H(y)("rechnungswerk", "Komfort-Ablage für den Team-Zugriff. Kein revisionssicheres Archiv, die GoBD-Archivierung erfolgt über DATEV bzw. Steuerberater.")), 1)
					])
				], 512), [[En, v.value === "ablage"]]),
				X(n("section", Me, [
					n("h3", null, W(H(y)("rechnungswerk", "Eigenes SMTP-Konto (optional)")), 1),
					n("p", Ne, W(H(y)("rechnungswerk", "Ohne eigenes Konto wird der globale Nextcloud-Mailserver genutzt. Mit eigenem Konto gehen Rechnungs-Mails über diesen Server – nutze ein Konto, das die Absenderadresse besitzt (SPF/DMARC).")), 1),
					n("div", Pe, [
						n("label", Fe, [n("span", null, W(H(y)("rechnungswerk", "Server (Host)")), 1), X(n("input", {
							"onUpdate:modelValue": t[38] ||= (e) => c.value.smtpHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "smtp.example.com"
						}, null, 512), [[D, c.value.smtpHost]])]),
						n("label", Ie, [n("span", null, W(H(y)("rechnungswerk", "Port")), 1), X(n("input", {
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
						n("label", Le, [n("span", null, W(H(y)("rechnungswerk", "Verschlüsselung")), 1), X(n("select", {
							"onUpdate:modelValue": t[40] ||= (e) => c.value.smtpSecurity = e,
							class: "rw-input"
						}, [
							t[62] ||= n("option", { value: "starttls" }, "STARTTLS", -1),
							t[63] ||= n("option", { value: "ssl" }, "SSL/TLS", -1),
							n("option", Re, W(H(y)("rechnungswerk", "Keine")), 1)
						], 512), [[S, c.value.smtpSecurity]])])
					]),
					n("div", ze, [n("label", Be, [n("span", null, W(H(y)("rechnungswerk", "Benutzer")), 1), X(n("input", {
						"onUpdate:modelValue": t[41] ||= (e) => c.value.smtpUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.smtpUser]])]), n("label", Ve, [n("span", null, W(H(y)("rechnungswerk", "Passwort")), 1), X(n("input", {
						"onUpdate:modelValue": t[42] ||= (e) => we.value = e,
						class: "rw-input",
						type: "password",
						placeholder: c.value.smtpPasswordSet ? H(y)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, He), [[D, we.value]])])]),
					n("div", Ue, [L(H(J), {
						disabled: !c.value.smtpHost || Ee.value,
						onClick: Tt
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Verbindung testen")), 1)]),
						_: 1
					}, 8, ["disabled"]), M.value ? (Y(), V("span", {
						key: 0,
						class: K(["smtp-test__result", et.value ? "rw-ok" : "rw-err"])
					}, W(M.value), 3)) : q("", !0)])
				], 512), [[En, v.value === "smtp"]]),
				X(n("section", We, [
					n("h3", null, W(H(y)("rechnungswerk", "DATEV-Rückmeldung (IMAP, optional)")), 1),
					n("p", Ge, W(H(y)("rechnungswerk", "DATEV bestätigt hochgeladene Belege per Antwort-Mail an die Absenderadresse. Mit diesem IMAP-Konto wird das Postfach periodisch geprüft und der Status (gesendet → bestätigt) automatisch gesetzt. In der Regel dasselbe Postfach wie der SMTP-Absender.")), 1),
					n("div", Ke, [
						n("label", qe, [n("span", null, W(H(y)("rechnungswerk", "Server (Host)")), 1), X(n("input", {
							"onUpdate:modelValue": t[43] ||= (e) => c.value.imapHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "imap.example.com"
						}, null, 512), [[D, c.value.imapHost]])]),
						n("label", Je, [n("span", null, W(H(y)("rechnungswerk", "Port")), 1), X(n("input", {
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
						n("label", Ye, [n("span", null, W(H(y)("rechnungswerk", "Verschlüsselung")), 1), X(n("select", {
							"onUpdate:modelValue": t[45] ||= (e) => c.value.imapSecurity = e,
							class: "rw-input"
						}, [...t[64] ||= [
							n("option", { value: "ssl" }, "SSL/TLS", -1),
							n("option", { value: "starttls" }, "STARTTLS", -1),
							n("option", { value: "tls" }, "TLS", -1)
						]], 512), [[S, c.value.imapSecurity]])])
					]),
					n("div", Xe, [n("label", Ze, [n("span", null, W(H(y)("rechnungswerk", "Benutzer")), 1), X(n("input", {
						"onUpdate:modelValue": t[46] ||= (e) => c.value.imapUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.imapUser]])]), n("label", Qe, [n("span", null, W(H(y)("rechnungswerk", "Passwort")), 1), X(n("input", {
						"onUpdate:modelValue": t[47] ||= (e) => Te.value = e,
						class: "rw-input",
						type: "password",
						placeholder: c.value.imapPasswordSet ? H(y)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, $e), [[D, Te.value]])])]),
					L(H(ht), {
						modelValue: c.value.imapCleanup,
						disabled: !c.value.imapHost,
						"onUpdate:modelValue": t[48] ||= (e) => c.value.imapCleanup = e
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Bestätigte DATEV-Quittungen nach Verarbeitung in den Papierkorb verschieben (nur eigene, bestätigte Mails)")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"])
				], 512), [[En, v.value === "datev"]]),
				X(n("section", Dt, [
					n("h3", null, W(H(y)("rechnungswerk", "Standardtexte")), 1),
					n("p", Ot, W(H(y)("rechnungswerk", "Anrede-, Einleitungs- und Schlusstexte werden jetzt als Textbausteine verwaltet – getrennt für Rechnungen und Angebote, mit mehreren Vorlagen je Textbereich.")), 1),
					L(H(J), { onClick: b }, {
						icon: j(() => [L(md, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "Textbausteine verwalten")), 1)]),
						_: 1
					})
				], 512), [[En, v.value === "texte"]]),
				X(n("section", kt, [
					n("h3", null, W(H(y)("rechnungswerk", "Zugriff & Administration")), 1),
					n("p", At, W(H(y)("rechnungswerk", "Lege fest, wer RechnungsWerk nutzen darf. Nextcloud-Server-Administratoren sind immer Admin.")), 1),
					n("div", jt, [
						n("span", Mt, W(H(y)("rechnungswerk", "App-Administratoren")), 1),
						n("p", Nt, W(H(y)("rechnungswerk", "Dürfen Firmendaten, Nummernkreis, DATEV und den Zugriff festlegen.")), 1),
						L(H(or), {
							modelValue: k.value,
							"onUpdate:modelValue": t[49] ||= (e) => k.value = e,
							options: ye.value,
							loading: be.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: H(y)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: lt
						}, {
							"no-options": j(() => [B(W(rt.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					]),
					n("div", Pt, [
						n("span", Ft, W(H(y)("rechnungswerk", "Berechtigte Nutzer")), 1),
						n("p", It, W(H(y)("rechnungswerk", "Dürfen Rechnungen anlegen, sehen, herunterladen und versenden.")), 1),
						L(H(or), {
							modelValue: ve.value,
							"onUpdate:modelValue": t[50] ||= (e) => ve.value = e,
							options: ye.value,
							loading: be.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: H(y)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: lt
						}, {
							"no-options": j(() => [B(W(rt.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					])
				], 512), [[En, v.value === "zugriff"]]),
				X(n("section", Lt, [n("h3", null, W(H(y)("rechnungswerk", "WerkPlus")), 1), L(SY)], 512), [[En, v.value === "werkplus"]]),
				X(n("section", Rt, [n("h3", null, W(H(y)("rechnungswerk", "API-Schlüssel")), 1), L(tJ)], 512), [[En, v.value === "apikeys"]]),
				o("mcp") ? X((Y(), V("section", zt, [n("h3", null, W(H(y)("rechnungswerk", "KI-Zugriff über MCP")), 1), L(EJ)], 512)), [[En, v.value === "mcp"]]) : q("", !0),
				X(n("div", Bt, [L(H(J), {
					variant: "primary",
					disabled: H(r).saving || xe.value,
					onClick: wt
				}, {
					icon: j(() => [L(aB, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])], 512), [[En, !["werkplus", "mcp"].includes(v.value)]])
			])])) : q("", !0),
			L(f1, {
				open: w.value,
				name: H(y)("rechnungswerk", "Kleinunternehmer §19 aktivieren"),
				message: H(y)("rechnungswerk", "Damit werden künftige Rechnungen ohne Umsatzsteuer ausgewiesen (§19 UStG). Bestehende festgeschriebene Rechnungen bleiben unverändert. Fortfahren?"),
				confirmLabel: H(y)("rechnungswerk", "Aktivieren"),
				onClose: t[51] ||= (e) => w.value = !1,
				onConfirm: dt
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(f1, {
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
			L(f1, {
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
			L(f1, {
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
			L(f1, {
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
}), [["__scopeId", "data-v-b7118c8b"]]), Ht = { class: "rw-view" }, Ut = { class: "rw-view__head" }, Wt = { class: "rw-view__actions" }, Gt = ["placeholder", "aria-label"], Kt = { class: "rw-hint" }, qt = {
	key: 2,
	class: "rw-table-wrap"
}, Jt = { class: "rw-table" }, Yt = { class: "rw-muted" }, Xt = 50, Zt = /* @__PURE__ */ U({
	__name: "AuditView",
	setup(e) {
		let t = T([]), r = T(""), i = T(!1), a = T(!1), o = T(!1), s = T(""), c = 0;
		async function u(e) {
			let n = ++c;
			i.value = !0, s.value = "";
			try {
				let i = await S9(r.value.trim(), Xt, e);
				if (n !== c) return;
				let a = new Set(t.value.map((e) => e.id));
				t.value = e === 0 ? i : [...t.value, ...i.filter((e) => !a.has(e.id))], o.value = i.length === Xt;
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
		return C(r, () => {
			clearTimeout(f), f = setTimeout(() => u(0), 300);
		}), vr(() => u(0)), (e, c) => {
			let u = we("router-link");
			return Y(), V("div", Ht, [
				n("div", Ut, [n("h2", null, W(H(y)("rechnungswerk", "Protokoll")), 1), n("div", Wt, [X(n("input", {
					"onUpdate:modelValue": c[0] ||= (e) => r.value = e,
					class: "rw-input",
					type: "search",
					placeholder: H(y)("rechnungswerk", "Nach Nummer filtern"),
					"aria-label": H(y)("rechnungswerk", "Nach Nummer filtern")
				}, null, 8, Gt), [[D, r.value]])])]),
				n("p", Kt, W(H(y)("rechnungswerk", "Wer was an Rechnungen und Angeboten getan hat, auch über API-Schlüssel. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1),
				s.value ? (Y(), z(H(Q), {
					key: 0,
					type: "error",
					text: s.value
				}, null, 8, ["text"])) : q("", !0),
				a.value && t.value.length === 0 && !s.value ? (Y(), z(H(be), {
					key: 1,
					name: H(y)("rechnungswerk", "Keine Einträge")
				}, {
					icon: j(() => [L(vf, { size: 20 })]),
					_: 1
				}, 8, ["name"])) : t.value.length > 0 ? (Y(), V("div", qt, [n("table", Jt, [n("thead", null, [n("tr", null, [
					n("th", null, W(H(y)("rechnungswerk", "Zeitpunkt")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Beleg")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Vorgang")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Durch")), 1)
				])]), n("tbody", null, [(Y(!0), V(P, null, l(t.value, (e) => (Y(), V("tr", { key: e.id }, [
					n("td", Yt, W(H(E9)(e.createdAt)), 1),
					n("td", null, [e.documentExists && e.documentType !== "recurring_template" ? (Y(), z(u, {
						key: 0,
						to: (e.documentType === "recurring_template" ? null : {
							name: {
								recurring: "recurring-detail",
								quote: "quote-detail",
								order: "order-detail"
							}[e.documentType] ?? "invoice-detail",
							params: { id: String(e.documentId) }
						}) ?? {
							name: "audit",
							params: {}
						}
					}, {
						default: j(() => [B(W(H(T9)(e)), 1)]),
						_: 2
					}, 1032, ["to"])) : (Y(), V(P, { key: 1 }, [B(W(H(T9)(e)), 1)], 64))]),
					n("td", null, W(H(C9)(e.action)), 1),
					n("td", null, W(H(w9)(e)), 1)
				]))), 128))])])])) : q("", !0),
				o.value ? (Y(), z(H(J), {
					key: 3,
					disabled: i.value,
					onClick: d
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Mehr laden")), 1)]),
					_: 1
				}, 8, ["disabled"])) : q("", !0)
			]);
		};
	}
}), Qt = {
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
}, $t = ["aria-hidden", "aria-label"], Dn = [
	"fill",
	"width",
	"height"
], On = { key: 0 }, kn = /*#__PURE__*/ Z(Qt, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", On, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z" }, null, -1)], 8, Dn))], 16, $t);
}]]), An = {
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
}, jn = ["aria-hidden", "aria-label"], Mn = [
	"fill",
	"width",
	"height"
], Nn = { key: 0 }, Pn = /*#__PURE__*/ Z(An, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", Nn, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, Mn))], 16, jn);
}]]), Fn = {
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
}, In = ["aria-hidden", "aria-label"], Ln = [
	"fill",
	"width",
	"height"
], Rn = { key: 0 }, zn = /*#__PURE__*/ Z(Fn, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", Rn, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M17.8 21.2L15 18.2L16.2 17L17.8 18.6L21.4 15L22.6 16.4L17.8 21.2M13 10H10V17H12.1C12.2 16.2 12.6 15.4 13 14.7V10M16 10V12.3C16.6 12.1 17.3 12 18 12C18.3 12 18.7 12 19 12.1V10H16M12.1 19H2V22H13.5C12.8 21.2 12.3 20.1 12.1 19M21 6L11.5 1L2 6V8H21V6M7 17V10H4V17H7Z" }, null, -1)], 8, Ln))], 16, In);
}]]), Bn = {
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
}, Vn = ["aria-hidden", "aria-label"], Hn = [
	"fill",
	"width",
	"height"
], Un = { key: 0 }, Wn = /*#__PURE__*/ Z(Bn, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", Un, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z" }, null, -1)], 8, Hn))], 16, Vn);
}]]), Gn = { class: "rw-view" }, Kn = { class: "rw-view__head" }, qn = { class: "rw-skipped" }, Jn = { class: "rw-section" }, Yn = { class: "rw-toolbar" }, Xn = ["aria-label"], Zn = [
	"data-scheme",
	"aria-pressed",
	"onClick"
], Qn = { class: "rw-field rw-until-field" }, $n = { class: "rw-hint" }, Dr = {
	key: 1,
	class: "rw-hint"
}, Or = {
	key: 2,
	class: "rw-table-wrap"
}, kr = { class: "rw-table" }, Ar = { class: "rw-col-check" }, jr = { class: "hidden-visually" }, Mr = { class: "num" }, Nr = { class: "rw-due" }, Pr = { class: "rw-col-check" }, Fr = [
	"checked",
	"disabled",
	"aria-label",
	"onChange"
], Ir = { class: "rw-nowrap" }, Lr = { class: "rw-nowrap" }, Rr = {
	key: 0,
	class: "rw-subline"
}, zr = { class: "rw-nowrap" }, Br = { class: "rw-nowrap" }, Vr = ["title"], Hr = { class: "hidden-visually" }, Ur = { class: "num" }, Wr = { class: "rw-due-actions" }, Gr = { class: "rw-chip rw-chip--sum rw-due-sum" }, Kr = {
	key: 0,
	class: "rw-section"
}, qr = { class: "rw-hint" }, Jr = { class: "rw-table-wrap" }, Yr = { class: "rw-table" }, Xr = { class: "num" }, Zr = { class: "rw-problems" }, Qr = { class: "rw-nowrap" }, $r = { class: "rw-nowrap" }, Di = { class: "rw-nowrap" }, Oi = { class: "rw-problem-reason" }, ki = { class: "num" }, Ai = { class: "rw-section" }, ji = {
	key: 0,
	class: "rw-hint"
}, Mi = {
	key: 1,
	class: "rw-table-wrap"
}, Ni = { class: "rw-table" }, Pi = { class: "num" }, Fi = { class: "num" }, Ii = { class: "rw-batches" }, Li = { class: "rw-batch" }, Ri = { class: "rw-nowrap" }, zi = { class: "rw-subline" }, Bi = { class: "rw-nowrap" }, Vi = { class: "num" }, Hi = { class: "num" }, Ui = {
	key: 0,
	class: "rw-subline"
}, Wi = { class: "rw-col-actions" }, Gi = { class: "rw-actions" }, Ki = {
	key: 0,
	class: "rw-batch-items"
}, qi = { colspan: "7" }, Ji = {
	key: 1,
	class: "rw-table rw-table--nested"
}, Yi = { class: "num" }, Xi = { class: "rw-nowrap" }, Zi = { class: "rw-nowrap" }, Qi = { class: "num" }, $i = { class: "rw-subline" }, Da = { class: "rw-col-actions" }, Oa = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "SepaBatchesView",
	setup(e) {
		let t = ["CORE", "B2B"], r = C_(), i = S_(), a = A(() => i.info?.canEdit === !0), o = T(null), s = T([]), c = T("CORE"), u = T(""), d = T(/* @__PURE__ */ new Set()), f = T(!1), p = T(!1), h = T(""), g = T(""), _ = T([]), v = T(null), b = A(() => (o.value?.items ?? []).filter((e) => e.problem === null && e.scheme === c.value)), x = A(() => (o.value?.items ?? []).filter((e) => e.problem !== null)), S = T(null), ee = T([]), te = T(!1), ne = T(null), re = A(() => b.value.filter((e) => d.value.has(e.invoiceId)).map((e) => e.invoiceId)), C = A(() => b.value.filter((e) => d.value.has(e.invoiceId)).reduce((e, t) => e + t.totalCents, 0));
		function w(e) {
			return e === "B2B" ? y("rechnungswerk", "Firmenlastschrift") : y("rechnungswerk", "Basislastschrift");
		}
		let E = tw;
		function ie(e) {
			return e.status === "submitted" && e.submittedAt !== null ? y("rechnungswerk", "am {date} von {user}", {
				date: nw(e.submittedAt),
				user: e.submittedByName ?? e.submittedBy ?? "—"
			}) : e.status === "discarded" && e.discardedAt !== null ? y("rechnungswerk", "am {date} von {user}", {
				date: nw(e.discardedAt),
				user: e.discardedByName ?? e.discardedBy ?? "—"
			}) : "";
		}
		async function ae(e) {
			te.value = !0;
			try {
				let t = (await d9(e)).items;
				S.value === e && (ee.value = t);
			} catch (t) {
				S.value === e && (ce(t, y("rechnungswerk", "Laden fehlgeschlagen")), ee.value = []);
			} finally {
				S.value === e && (te.value = !1);
			}
		}
		async function oe(e) {
			S.value === e.id ? S.value = null : (S.value = e.id, await ae(e.id));
		}
		async function se(e) {
			let t = ne.value;
			if (ne.value = null, t !== null) {
				p.value = !0, h.value = "", g.value = "";
				try {
					g.value = await _9(t.invoiceId, t.number, e);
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
		async function le() {
			f.value = !0;
			try {
				let e = await l9(u.value);
				o.value = e, u.value = e.until, d.value = new Set(e.items.filter((e) => e.problem === null).map((e) => e.invoiceId));
			} catch (e) {
				ce(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				f.value = !1;
			}
		}
		async function ue() {
			try {
				s.value = await u9();
			} catch (e) {
				ce(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}
		let O = A(() => {
			switch (v.value?.kind) {
				case "submit": return y("rechnungswerk", "Als eingereicht markieren");
				case "discard": return y("rechnungswerk", "Sammeldatei verwerfen");
				default: return y("rechnungswerk", "Sammeldatei erzeugen");
			}
		}), de = A(() => {
			let e = v.value;
			return e === null ? "" : e.kind === "create" ? y("rechnungswerk", "In eine Sammeldatei übernehmen? Anzahl: {count}, Summe: {sum}, {scheme}. Die Rechnungen sind danach eingeplant und lassen sich erst wieder stornieren, wenn die Datei verworfen ist.", {
				count: re.value.length,
				sum: $(C.value),
				scheme: w(c.value)
			}) : e.kind === "submit" ? y("rechnungswerk", "Erst markieren, wenn die Datei bei der Bank hochgeladen ist. Danach zählt der Einzug am Mandat, letztmalige und einmalige Mandate enden, und die Datei lässt sich nicht mehr verwerfen.") : y("rechnungswerk", "Nur verwerfen, wenn die Datei nicht bei der Bank eingereicht wurde. Die Rechnungen sind danach wieder fällig; ein erneutes Einreichen der alten Datei würde doppelt einziehen.");
		}), fe = A(() => {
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
						let e = await f9(re.value, c.value);
						_.value = e.skipped, g.value = y("rechnungswerk", "Sammeldatei erzeugt, Anzahl Lastschriften: {count}. Jetzt herunterladen und bei der Bank einreichen.", { count: e.batch.txCount });
					} else if (e.kind === "submit") {
						let t = await p9(e.batch.id), n = Array.isArray(t.warnings) ? [] : t.warnings.revokedMandates ?? [];
						g.value = n.length > 0 ? y("rechnungswerk", "Als eingereicht markiert. Achtung, inzwischen widerrufen oder verfallen: {mandates}. Diese Einzüge bitte mit der Bank klären.", { mandates: n.join(", ") }) : y("rechnungswerk", "Als eingereicht markiert.");
					} else await m9(e.batch.id), g.value = y("rechnungswerk", "Sammeldatei verworfen. Die Rechnungen sind wieder fällig.");
				} catch (e) {
					ce(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					p.value = !1;
				}
				await me();
			}
		}
		async function me() {
			await Promise.all(r ? [le(), ue()] : [ue()]), S.value !== null && await ae(S.value);
		}
		return vr(async () => {
			await Promise.all(r ? [le(), ue()] : [ue()]);
		}), (e, i) => {
			let T = we("router-link");
			return Y(), V("div", Gn, [
				n("div", Kn, [n("h2", null, W(H(y)("rechnungswerk", "Lastschriften")), 1)]),
				h.value ? (Y(), z(H(Q), {
					key: 0,
					type: "error",
					text: h.value
				}, null, 8, ["text"])) : q("", !0),
				g.value ? (Y(), z(H(Q), {
					key: 1,
					type: "success",
					text: g.value
				}, null, 8, ["text"])) : q("", !0),
				_.value.length > 0 ? (Y(), z(H(Q), {
					key: 2,
					type: "warning",
					text: H(y)("rechnungswerk", "Nicht in die Datei aufgenommen:")
				}, {
					default: j(() => [n("ul", qn, [(Y(!0), V(P, null, l(_.value, (e) => (Y(), V("li", { key: e.invoiceId }, W(e.number ?? `#${e.invoiceId}`) + ": " + W(e.message), 1))), 128))])]),
					_: 1
				}, 8, ["text"])) : q("", !0),
				H(r) ? q("", !0) : (Y(), z(H(Q), {
					key: 3,
					type: "warning",
					text: H(y)("rechnungswerk", "Neue Sammeldateien erfordern eine aktive WerkPlus-Lizenz. Offene Dateien lassen sich weiter herunterladen, als eingereicht markieren oder verwerfen.")
				}, null, 8, ["text"])),
				H(r) ? (Y(), V(P, { key: 4 }, [n("section", Jn, [
					n("h3", null, W(H(y)("rechnungswerk", "Fällige Lastschriften")), 1),
					(Y(!0), V(P, null, l(o.value?.blocking ?? [], (e) => (Y(), z(H(Q), {
						key: e,
						type: "error",
						text: e
					}, null, 8, ["text"]))), 128)),
					n("div", Yn, [n("div", {
						class: "rw-seg",
						role: "group",
						"aria-label": H(y)("rechnungswerk", "Lastschriftart")
					}, [(Y(), V(P, null, l(t, (e) => n("button", {
						key: e,
						type: "button",
						"data-scheme": e,
						class: K(["rw-seg__btn", { active: c.value === e }]),
						"aria-pressed": c.value === e,
						onClick: (t) => c.value = e
					}, W(w(e)), 11, Zn)), 64))], 8, Xn), n("label", Qn, [n("span", null, W(H(y)("rechnungswerk", "Fällig bis")), 1), X(n("input", {
						"onUpdate:modelValue": i[0] ||= (e) => u.value = e,
						class: "rw-input rw-until",
						type: "date",
						onChange: le
					}, null, 544), [[D, u.value]])])]),
					n("p", $n, W(H(y)("rechnungswerk", "Eingezogen wird am Fälligkeitstag, frühestens am {date} (Einreichungsvorlauf). Eine Datei enthält nur eine Lastschriftart.", { date: H(E)(o.value?.earliestCollection ?? null) })), 1),
					f.value && !o.value ? (Y(), z(H(Ce), {
						key: 0,
						size: 32
					})) : b.value.length === 0 ? (Y(), V("p", Dr, W(H(y)("rechnungswerk", "Keine fälligen Lastschriften dieser Art.")), 1)) : (Y(), V("div", Or, [n("table", kr, [n("thead", null, [n("tr", null, [
						n("th", Ar, [n("span", jr, W(H(y)("rechnungswerk", "Auswahl")), 1)]),
						n("th", null, W(H(y)("rechnungswerk", "Nummer")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Mandat")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Fällig")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Einzug")), 1),
						n("th", Mr, W(H(y)("rechnungswerk", "Betrag")), 1)
					])]), n("tbody", Nr, [(Y(!0), V(P, null, l(b.value, (e) => (Y(), V("tr", { key: e.invoiceId }, [
						n("td", Pr, [n("input", {
							type: "checkbox",
							checked: d.value.has(e.invoiceId),
							disabled: !a.value,
							"aria-label": H(y)("rechnungswerk", "Rechnung {number} einziehen", { number: e.number ?? "" }),
							onChange: (t) => function(e, t) {
								let n = new Set(d.value);
								t ? n.add(e) : n.delete(e), d.value = n;
							}(e.invoiceId, t.target.checked)
						}, null, 40, Fr)]),
						n("td", Ir, W(e.number), 1),
						n("td", null, W(e.recipientName ?? "—"), 1),
						n("td", Lr, [B(W(e.mandateReference ?? "—") + " ", 1), e.sequenceType && e.sequenceType !== "RCUR" ? (Y(), V("div", Rr, W(e.sequenceType === "FNAL" ? y("rechnungswerk", "Letztmalig, beendet das Mandat") : y("rechnungswerk", "Einmalig, beendet das Mandat")), 1)) : q("", !0)]),
						n("td", zr, W(H(E)(e.dueDate)), 1),
						n("td", Br, [B(W(H(E)(e.collectionDate)) + " ", 1), e.dueDate && e.collectionDate > e.dueDate ? (Y(), V(P, { key: 0 }, [n("span", {
							class: "rw-later",
							"aria-hidden": "true",
							title: H(y)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")
						}, "*", 8, Vr), n("span", Hr, W(H(y)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")), 1)], 64)) : q("", !0)]),
						n("td", Ur, W(H($)(e.totalCents)), 1)
					]))), 128))])])])),
					n("div", Wr, [n("span", Gr, [B(W(H(y)("rechnungswerk", "{count} ausgewählt:", { count: re.value.length })) + " ", 1), n("strong", null, W(H($)(C.value)), 1)]), a.value ? (Y(), z(H(J), {
						key: 0,
						class: "rw-create",
						variant: "primary",
						disabled: re.value.length === 0 || (o.value?.blocking.length ?? 0) > 0 || p.value,
						onClick: i[1] ||= (e) => v.value = { kind: "create" }
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Sammeldatei erzeugen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0)])
				]), x.value.length > 0 ? (Y(), V("section", Kr, [
					n("h3", null, W(H(y)("rechnungswerk", "Probleme")), 1),
					n("p", qr, W(H(y)("rechnungswerk", "Diese fälligen Lastschrift-Rechnungen können derzeit nicht eingezogen werden. Der Grund steht in der Zeile.")), 1),
					n("div", Jr, [n("table", Yr, [n("thead", null, [n("tr", null, [
						n("th", null, W(H(y)("rechnungswerk", "Nummer")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Mandat")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Fällig")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Grund")), 1),
						n("th", Xr, W(H(y)("rechnungswerk", "Betrag")), 1)
					])]), n("tbody", Zr, [(Y(!0), V(P, null, l(x.value, (e) => (Y(), V("tr", { key: e.invoiceId }, [
						n("td", Qr, [L(T, {
							class: "rw-doc-link",
							to: {
								name: "invoice-detail",
								params: { id: String(e.invoiceId) }
							}
						}, {
							default: j(() => [B(W(e.number), 1)]),
							_: 2
						}, 1032, ["to"])]),
						n("td", null, W(e.recipientName ?? "—"), 1),
						n("td", $r, W(e.mandateReference ?? "—"), 1),
						n("td", Di, W(H(E)(e.dueDate)), 1),
						n("td", Oi, W(e.problem?.message), 1),
						n("td", ki, W(H($)(e.totalCents)), 1)
					]))), 128))])])])
				])) : q("", !0)], 64)) : q("", !0),
				n("section", Ai, [n("h3", null, W(H(y)("rechnungswerk", "Sammeldateien")), 1), s.value.length === 0 ? (Y(), V("p", ji, W(H(y)("rechnungswerk", "Noch keine Sammeldatei erzeugt.")), 1)) : (Y(), V("div", Mi, [n("table", Ni, [n("thead", null, [n("tr", null, [
					n("th", null, W(H(y)("rechnungswerk", "Erzeugt")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Art")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Einzug")), 1),
					n("th", Pi, W(H(y)("rechnungswerk", "Anzahl")), 1),
					n("th", Fi, W(H(y)("rechnungswerk", "Summe")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Status")), 1),
					i[4] ||= n("th", { class: "rw-col-actions" }, null, -1)
				])]), n("tbody", Ii, [(Y(!0), V(P, null, l(s.value, (e) => {
					var t;
					return Y(), V(P, { key: e.id }, [n("tr", Li, [
						n("td", Ri, [B(W(H(nw)(e.createdAt)) + " ", 1), n("div", zi, W(e.msgId), 1)]),
						n("td", null, W(w(e.scheme)), 1),
						n("td", Bi, W(function(e) {
							let t = E(e.collectionDateMin);
							return e.collectionDateMax && e.collectionDateMax !== e.collectionDateMin ? `${t} – ${E(e.collectionDateMax)}` : t;
						}(e)), 1),
						n("td", Vi, W(e.txCount), 1),
						n("td", Hi, W(H($)(e.totalCents)), 1),
						n("td", null, [B(W((t = e.status) === "submitted" ? y("rechnungswerk", "Eingereicht") : t === "discarded" ? y("rechnungswerk", "Verworfen") : y("rechnungswerk", "Offen")) + " ", 1), ie(e) ? (Y(), V("div", Ui, W(ie(e)), 1)) : q("", !0)]),
						n("td", Wi, [n("div", Gi, [
							L(H(J), {
								class: "rw-positions",
								variant: "tertiary",
								"aria-expanded": S.value === e.id ? "true" : "false",
								"aria-label": S.value === e.id ? H(y)("rechnungswerk", "Positionen ausblenden") : H(y)("rechnungswerk", "Positionen"),
								title: S.value === e.id ? H(y)("rechnungswerk", "Positionen ausblenden") : H(y)("rechnungswerk", "Positionen"),
								onClick: (t) => oe(e)
							}, {
								icon: j(() => [S.value === e.id ? (Y(), z(Pn, {
									key: 0,
									size: 20
								})) : (Y(), z(kn, {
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
							e.status === "discarded" ? q("", !0) : (Y(), z(H(J), {
								key: 0,
								class: "rw-download",
								variant: "tertiary",
								"aria-label": H(y)("rechnungswerk", "Herunterladen"),
								title: H(y)("rechnungswerk", "Herunterladen"),
								onClick: (t) => H(h9)(e.id)
							}, {
								icon: j(() => [L(h0, { size: 20 })]),
								_: 1
							}, 8, [
								"aria-label",
								"title",
								"onClick"
							])),
							a.value && e.status === "created" ? (Y(), z(H(m), {
								key: 1,
								disabled: p.value,
								"aria-label": H(y)("rechnungswerk", "Aktionen")
							}, {
								default: j(() => [L(H(ge), {
									class: "rw-submit",
									closeAfterClick: !0,
									onClick: (t) => v.value = {
										kind: "submit",
										batch: e
									}
								}, {
									icon: j(() => [L(zn, { size: 20 })]),
									default: j(() => [B(" " + W(H(y)("rechnungswerk", "Als eingereicht markieren")), 1)]),
									_: 1
								}, 8, ["onClick"]), L(H(ge), {
									class: "rw-discard",
									closeAfterClick: !0,
									onClick: (t) => v.value = {
										kind: "discard",
										batch: e
									}
								}, {
									icon: j(() => [L(Wn, { size: 20 })]),
									default: j(() => [B(" " + W(H(y)("rechnungswerk", "Verwerfen")), 1)]),
									_: 1
								}, 8, ["onClick"])]),
								_: 2
							}, 1032, ["disabled", "aria-label"])) : q("", !0)
						])])
					]), S.value === e.id ? (Y(), V("tr", Ki, [n("td", qi, [te.value ? (Y(), z(H(Ce), {
						key: 0,
						size: 24
					})) : (Y(), V("table", Ji, [n("thead", null, [n("tr", null, [
						n("th", null, W(H(y)("rechnungswerk", "Rechnung")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Zahler")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Mandat")), 1),
						n("th", Yi, W(H(y)("rechnungswerk", "Betrag")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Stand")), 1),
						i[5] ||= n("th", { class: "rw-col-actions" }, null, -1)
					])]), n("tbody", null, [(Y(!0), V(P, null, l(ee.value, (t) => (Y(), V("tr", {
						key: t.id,
						class: "rw-item"
					}, [
						n("td", Xi, [L(T, {
							class: "rw-doc-link",
							to: {
								name: "invoice-detail",
								params: { id: String(t.invoiceId) }
							}
						}, {
							default: j(() => [B(W(t.invoiceNumber), 1)]),
							_: 2
						}, 1032, ["to"])]),
						n("td", null, W(t.debtorName ?? "—"), 1),
						n("td", Zi, W(t.mandateReference), 1),
						n("td", Qi, W(H($)(t.amountCents)), 1),
						n("td", null, [t.status === "returned" ? (Y(), V(P, { key: 0 }, [B(W(H(y)("rechnungswerk", "Zurückgegeben")) + " ", 1), n("div", $i, W(function(e) {
							let t = e.returnedAt === null ? "—" : nw(e.returnedAt);
							return e.returnReason ? y("rechnungswerk", "{reason}, erfasst am {date}", {
								reason: e.returnReason,
								date: t
							}) : y("rechnungswerk", "erfasst am {date}", { date: t });
						}(t)), 1)], 64)) : (Y(), V(P, { key: 1 }, [B(W(e.status === "submitted" ? H(y)("rechnungswerk", "Eingereicht") : H(y)("rechnungswerk", "In der Datei")), 1)], 64))]),
						n("td", Da, [a.value && e.status === "submitted" && t.status === "included" ? (Y(), z(H(J), {
							key: 0,
							class: "rw-return",
							variant: "tertiary",
							disabled: p.value,
							onClick: (e) => ne.value = {
								invoiceId: t.invoiceId,
								number: t.invoiceNumber,
								sequenceType: t.sequenceType
							}
						}, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Als Rücklastschrift erfassen")), 1)]),
							_: 1
						}, 8, ["disabled", "onClick"])) : q("", !0)])
					]))), 128))])]))])])) : q("", !0)], 64);
				}), 128))])])]))]),
				L(f1, {
					open: v.value !== null,
					name: O.value,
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
				L(c9, {
					open: ne.value !== null,
					number: ne.value?.number ?? null,
					sequenceType: ne.value?.sequenceType ?? null,
					onClose: i[3] ||= (e) => ne.value = null,
					onConfirm: se
				}, null, 8, [
					"open",
					"number",
					"sequenceType"
				])
			]);
		};
	}
}), [["__scopeId", "data-v-a997f564"]]), ka = Ci("order", () => {
	let e = T([]), t = T(!1);
	return {
		orders: e,
		loading: t,
		fetchAll: async function() {
			t.value = !0;
			try {
				e.value = await _C();
			} finally {
				t.value = !1;
			}
		}
	};
}), Aa = { class: "rw-view" }, ja = { class: "rw-view__head" }, Ma = {
	key: 4,
	class: "rw-table-wrap"
}, Na = { class: "rw-table" }, Pa = { class: "num" }, Fa = { class: "num" }, Ia = ["onClick"], La = { class: "num" }, Ra = { class: "num" }, za = /* @__PURE__ */ U({
	__name: "OrdersView",
	setup(e) {
		let t = hs(), r = ka(), i = S_(), a = A(() => i.info?.canEdit === !0), o = !E_(), s = T("");
		return vr(() => {
			r.fetchAll().catch((e) => {
				s.value = e.message ?? y("rechnungswerk", "Laden fehlgeschlagen");
			});
		}), (e, i) => {
			let c = we("router-link");
			return Y(), V("div", Aa, [
				n("div", ja, [n("h2", null, W(H(y)("rechnungswerk", "Aufträge")), 1), a.value && !o ? (Y(), z(H(J), {
					key: 0,
					variant: "primary",
					onClick: i[0] ||= (e) => H(t).push({ name: "order-new" })
				}, {
					icon: j(() => [L(u0, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Neuer Auftrag")), 1)]),
					_: 1
				})) : q("", !0)]),
				s.value ? (Y(), z(H(Q), {
					key: 0,
					type: "error",
					text: s.value
				}, null, 8, ["text"])) : q("", !0),
				o ? (Y(), z(H(Q), {
					key: 1,
					type: "info",
					text: H(y)("rechnungswerk", "Neue Aufträge und Abschlagsrechnungen sind Teil von WerkPlus. Angefangene Aufträge kannst du weiter bearbeiten.")
				}, {
					actions: j(() => [L(pg)]),
					_: 1
				}, 8, ["text"])) : q("", !0),
				H(r).loading && H(r).orders.length === 0 ? (Y(), z(H(Ce), {
					key: 2,
					size: 32
				})) : H(r).orders.length === 0 && !s.value ? (Y(), z(H(be), {
					key: 3,
					name: H(y)("rechnungswerk", "Noch keine Aufträge"),
					description: H(y)("rechnungswerk", "Lege einen Auftrag an, um ihn in Abschlägen abzurechnen. Aus einem Angebot geht das auch direkt.")
				}, {
					icon: j(() => [L(op, { size: 20 })]),
					_: 1
				}, 8, ["name", "description"])) : H(r).orders.length > 0 ? (Y(), V("div", Ma, [n("table", Na, [n("thead", null, [n("tr", null, [
					n("th", null, W(H(y)("rechnungswerk", "Status")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Auftrag")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Kunde")), 1),
					n("th", Pa, W(H(y)("rechnungswerk", "Auftragssumme netto")), 1),
					n("th", Fa, W(H(y)("rechnungswerk", "Berechnet netto")), 1)
				])]), n("tbody", null, [(Y(!0), V(P, null, l(H(r).orders, (e) => (Y(), V("tr", {
					key: e.id,
					class: "rw-row-clickable",
					onClick: (n) => function(e) {
						t.push({
							name: "order-detail",
							params: { id: String(e) }
						});
					}(e.id)
				}, [
					n("td", null, W(e.orderStatus === "settled" ? H(y)("rechnungswerk", "Abgerechnet") : H(y)("rechnungswerk", "Läuft")), 1),
					n("td", null, [L(c, {
						to: {
							name: "order-detail",
							params: { id: String(e.id) }
						},
						onClick: i[1] ||= F(() => {}, ["stop"])
					}, {
						default: j(() => [B(W(e.orderTitle), 1)]),
						_: 2
					}, 1032, ["to"])]),
					n("td", null, W(e.recipientName ?? "—"), 1),
					n("td", La, W(H($)(e.subtotalCents)), 1),
					n("td", Ra, W(H($)(e.finalNetCents ?? e.invoicedNetCents)), 1)
				], 8, Ia))), 128))])])])) : q("", !0)
			]);
		};
	}
}), Ba = { class: "rw-advance-fields" }, Va = { class: "rw-field" }, Ha = ["placeholder"], Ua = { class: "rw-form-row" }, Wa = { class: "rw-field" }, Ga = { class: "rw-field" }, Ka = { class: "rw-hint" }, qa = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "AdvanceDialog",
	props: {
		open: { type: Boolean },
		orderNetCents: {},
		remainingCents: {},
		error: {}
	},
	emits: ["close", "confirm"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = T(""), o = T(""), s = T(""), c = T("");
		C([a, s], () => {
			c.value = "";
		}), C(() => r.open, (e) => {
			e && (a.value = "", o.value = "", s.value = "", c.value = "");
		});
		function l() {
			let e = v1(s.value);
			a.value.trim() === "" ? c.value = y("rechnungswerk", "Bitte angeben, wofür der Abschlag ist.") : e === null || e <= 0 ? c.value = y("rechnungswerk", "Bitte einen Betrag über 0 € eingeben, zum Beispiel 1.250,00.") : e > r.remainingCents ? c.value = y("rechnungswerk", "Der Betrag ist höher als der noch nicht berechnete Rest.") : (c.value = "", i("confirm", {
				label: a.value.trim(),
				netInput: s.value
			}));
		}
		return (t, r) => (Y(), z(f1, {
			open: e.open,
			name: H(y)("rechnungswerk", "Abschlagsrechnung erstellen"),
			message: H(y)("rechnungswerk", "Es entsteht ein Entwurf, den du vor dem Festschreiben noch prüfen kannst."),
			confirmLabel: H(y)("rechnungswerk", "Entwurf erstellen"),
			onClose: r[5] ||= (e) => i("close"),
			onConfirm: l
		}, {
			default: j(() => [n("div", Ba, [
				n("label", Va, [n("span", null, W(H(y)("rechnungswerk", "Wofür ist der Abschlag?")), 1), X(n("input", {
					"onUpdate:modelValue": r[0] ||= (e) => a.value = e,
					class: "rw-input",
					type: "text",
					maxlength: "255",
					"data-test": "advance-label",
					placeholder: H(y)("rechnungswerk", "z. B. 1. Abschlag nach Baubeginn")
				}, null, 8, Ha), [[D, a.value]])]),
				n("div", Ua, [n("label", Wa, [n("span", null, W(H(y)("rechnungswerk", "Prozent der Auftragssumme")), 1), X(n("input", {
					"onUpdate:modelValue": r[1] ||= (e) => o.value = e,
					class: "rw-input num",
					type: "text",
					inputmode: "decimal",
					"data-test": "advance-percent",
					onInput: r[2] ||= (t) => s.value = H(b1)(o.value, e.orderNetCents)
				}, null, 544), [[D, o.value]])]), n("label", Ga, [n("span", null, W(H(y)("rechnungswerk", "Betrag netto in Euro")), 1), X(n("input", {
					"onUpdate:modelValue": r[3] ||= (e) => s.value = e,
					class: "rw-input num",
					type: "text",
					inputmode: "decimal",
					"data-test": "advance-net",
					onInput: r[4] ||= (t) => o.value = H(x1)(s.value, e.orderNetCents)
				}, null, 544), [[D, s.value]])])]),
				n("p", Ka, W(H(y)("rechnungswerk", "Noch nicht berechnet: {amount} netto", { amount: H($)(e.remainingCents) })), 1),
				c.value || e.error ? (Y(), z(H(Q), {
					key: 0,
					type: "error",
					text: c.value || e.error
				}, null, 8, ["text"])) : q("", !0)
			])]),
			_: 1
		}, 8, [
			"open",
			"name",
			"message",
			"confirmLabel"
		]));
	}
}), [["__scopeId", "data-v-0c02435e"]]), Ja = { class: "rw-view rw-view--narrow" }, Ya = { class: "rw-order-head" }, Xa = { class: "rw-hint" }, Za = { class: "rw-kpis" }, Qa = { class: "rw-kpi__lab" }, $a = { class: "rw-kpi__num" }, Do = { class: "rw-section" }, Oo = {
	key: 0,
	class: "rw-hint"
}, ko = {
	key: 1,
	class: "rw-table-wrap"
}, Ao = { class: "rw-table" }, jo = { class: "num" }, Mo = ["onClick"], No = { class: "rw-nowrap" }, Po = {
	key: 0,
	class: "rw-subline"
}, Fo = {
	key: 0,
	class: "rw-subline"
}, Io = { class: "num" }, Lo = {
	key: 0,
	class: "rw-subline"
}, Ro = { class: "rw-col-actions" }, zo = {
	key: 0,
	class: "rw-actions"
}, Bo = { class: "rw-section" }, Vo = { class: "rw-table-wrap" }, Ho = { class: "rw-table" }, Uo = { class: "num" }, Wo = { class: "num" }, Go = { class: "num" }, Ko = { class: "num" }, qo = { class: "num" }, Jo = { class: "num" }, Yo = { class: "rw-section" }, Xo = {
	key: 1,
	class: "rw-action-bar"
}, Zo = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "OrderView",
	props: { id: {} },
	setup(e) {
		let t = e, r = hs(), i = S_(), a = w2(), o = A(() => i.info?.canEdit === !0), s = !E_(), c = T(null), u = A(() => c.value?.orderStatus === "running"), d = A(() => c.value?.invoices.some((e) => e.billingKind === "final" && e.status !== "cancelled") === !0), f = T(null), p = T(null), m = T(""), h = T(""), g = T(""), _ = T(!1), v = T(0), b = (e) => e.billingKind === "final" && e.totalCents === 0, x = A(() => {
			let e = c.value;
			return e === null ? [] : e.finalNetCents === null ? [
				{
					label: y("rechnungswerk", "Auftragssumme netto"),
					cents: e.subtotalCents
				},
				{
					label: y("rechnungswerk", "Berechnet netto"),
					cents: e.invoicedNetCents
				},
				{
					label: y("rechnungswerk", "Erhalten netto"),
					cents: e.receivedNetCents
				},
				{
					label: y("rechnungswerk", "Noch zu berechnen netto"),
					cents: e.subtotalCents - e.invoicedNetCents
				}
			] : [
				{
					label: y("rechnungswerk", "Auftragssumme netto"),
					cents: e.subtotalCents
				},
				{
					label: y("rechnungswerk", "Endsumme netto"),
					cents: e.finalNetCents
				},
				{
					label: y("rechnungswerk", "Erhaltene Abschläge netto"),
					cents: e.receivedNetCents
				},
				{
					label: y("rechnungswerk", "Rest netto"),
					cents: e.finalNetCents - e.receivedNetCents
				}
			];
		});
		function S(e) {
			return e.paymentStatus === "paid" ? y("rechnungswerk", "Bezahlt") : e.paymentStatus === "overdue" ? y("rechnungswerk", "Überfällig") : e.paymentStatus === "unpaid" ? y("rechnungswerk", "Offen") : y("rechnungswerk", f2[e.status]);
		}
		function ee(e, t) {
			return e.message ?? t;
		}
		async function te() {
			let e = Number(t.id), n = await vC(e);
			e === Number(t.id) && (c.value = n, v.value++);
		}
		C(() => t.id, () => {
			c.value = null, h.value = "", g.value = "", p.value = null, a.fetch().catch(() => {}), te().catch((e) => {
				h.value = ee(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			});
		}, { immediate: !0 });
		function ne(e) {
			r.push({
				name: "invoice-detail",
				params: { id: String(e) }
			});
		}
		async function re(e) {
			if (!_.value) {
				_.value = !0;
				try {
					let n = await CC(Number(t.id), e);
					n.warnings?.includes("DIRECT_DEBIT_RESET_TO_TRANSFER") && en(y("rechnungswerk", "Der Abschlag wird per Überweisung bezahlt: Das Mandat des Auftrags ist nicht mehr verwendbar.")), ne(n.id);
				} catch (e) {
					m.value = ee(e, y("rechnungswerk", "Anlegen fehlgeschlagen"));
				} finally {
					_.value = !1;
				}
			}
		}
		async function w() {
			if (!_.value) {
				_.value = !0, h.value = "", g.value = "";
				try {
					let e = await SC(Number(t.id));
					e.warnings?.includes("DIRECT_DEBIT_RESET_TO_TRANSFER") && en(y("rechnungswerk", "Die Schlussrechnung wird per Überweisung bezahlt: Das Mandat des Auftrags ist nicht mehr verwendbar.")), ne(e.id);
				} catch (e) {
					h.value = ee(e, y("rechnungswerk", "Anlegen fehlgeschlagen"));
				} finally {
					_.value = !1;
				}
			}
		}
		async function E(e) {
			if (!_.value && f.value) {
				_.value = !0;
				try {
					await Ty(f.value.id, e.date, e.received), p.value = null, await oe(y("rechnungswerk", "Zahlung erfasst."));
				} catch (e) {
					m.value = ee(e, y("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden"));
				} finally {
					_.value = !1;
				}
			}
		}
		let ie = () => D(async (e) => {
			await Ey(e);
		}, y("rechnungswerk", "Zahlung zurückgenommen."), y("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden")), ae = () => D(async (e) => {
			(await Cy(e)).datevMailSent === null && en(y("rechnungswerk", "Der Stornobeleg konnte nicht an DATEV gesendet werden. Du kannst ihn in der Rechnungsliste öffnen und nachsenden."));
		}, y("rechnungswerk", "Rechnung storniert."), y("rechnungswerk", "Stornieren fehlgeschlagen"));
		async function D(e, t, n) {
			if (p.value = null, !_.value && f.value) {
				_.value = !0;
				try {
					await e(f.value.id), await oe(t);
				} catch (e) {
					g.value = "", h.value = ee(e, n);
				} finally {
					_.value = !1;
				}
			}
		}
		async function oe(e) {
			h.value = "", g.value = e;
			try {
				await te();
			} catch (e) {
				h.value = ee(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}
		async function se() {
			p.value = null, _.value = !0;
			try {
				await xC(Number(t.id)), r.push({ name: "orders" });
			} catch (e) {
				h.value = ee(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
			} finally {
				_.value = !1;
			}
		}
		return (e, t) => {
			let i = we("router-link");
			return Y(), V("div", Ja, [
				L(H(vn), null, {
					default: j(() => [L(H(er), {
						name: H(y)("rechnungswerk", "Aufträge"),
						to: { name: "orders" }
					}, null, 8, ["name"]), L(H(er), { name: c.value?.orderTitle ?? H(y)("rechnungswerk", "Auftrag") }, null, 8, ["name"])]),
					_: 1
				}),
				h.value ? (Y(), z(H(Q), {
					key: 0,
					type: "error",
					text: h.value
				}, null, 8, ["text"])) : q("", !0),
				g.value ? (Y(), z(H(Q), {
					key: 1,
					type: "success",
					text: g.value
				}, null, 8, ["text"])) : q("", !0),
				!c.value && !h.value ? (Y(), z(H(Ce), {
					key: 2,
					size: 32
				})) : q("", !0),
				c.value ? (Y(), V(P, { key: 3 }, [
					n("div", Ya, [n("h2", null, W(c.value.orderTitle), 1), n("p", Xa, [B(W(c.value.recipientName ?? H(y)("rechnungswerk", "Ohne Empfänger")) + " ", 1), c.value.relatedQuoteId && c.value.relatedQuoteNumber ? (Y(), V(P, { key: 0 }, [t[9] ||= B(" · ", -1), L(i, {
						class: "rw-doc-link",
						to: {
							name: "quote-detail",
							params: { id: String(c.value.relatedQuoteId) }
						}
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "aus Angebot {number}", { number: c.value.relatedQuoteNumber })), 1)]),
						_: 1
					}, 8, ["to"])], 64)) : q("", !0)])]),
					s ? (Y(), z(H(Q), {
						key: 0,
						type: "info",
						text: H(y)("rechnungswerk", "Neue Aufträge und Abschlagsrechnungen sind Teil von WerkPlus. Angefangene Aufträge kannst du weiter bearbeiten.")
					}, {
						actions: j(() => [L(pg)]),
						_: 1
					}, 8, ["text"])) : q("", !0),
					n("div", Za, [(Y(!0), V(P, null, l(x.value, (e) => (Y(), V("div", {
						key: e.label,
						class: "rw-kpi"
					}, [n("div", Qa, W(e.label), 1), n("div", $a, W(H($)(e.cents)), 1)]))), 128))]),
					n("section", Do, [n("h3", null, W(H(y)("rechnungswerk", "Rechnungen zum Auftrag")), 1), c.value.invoices.length === 0 ? (Y(), V("p", Oo, W(H(y)("rechnungswerk", "Zu diesem Auftrag gibt es noch keine Rechnung.")), 1)) : (Y(), V("div", ko, [n("table", Ao, [n("thead", null, [n("tr", null, [
						n("th", null, W(H(y)("rechnungswerk", "Nummer")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Art")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Status")), 1),
						n("th", jo, W(H(y)("rechnungswerk", "Brutto")), 1),
						t[10] ||= n("th", { class: "rw-col-actions" }, null, -1)
					])]), n("tbody", null, [(Y(!0), V(P, null, l(c.value.invoices, (e) => (Y(), V("tr", {
						key: e.id,
						class: "rw-row-clickable",
						onClick: (t) => ne(e.id)
					}, [
						n("td", No, [L(i, {
							to: {
								name: "invoice-detail",
								params: { id: String(e.id) }
							},
							onClick: t[0] ||= F(() => {}, ["stop"])
						}, {
							default: j(() => [B(W(e.number ?? H(y)("rechnungswerk", "(Entwurf)")), 1)]),
							_: 2
						}, 1032, ["to"]), e.issueDate ? (Y(), V("div", Po, W(H(tw)(e.issueDate)), 1)) : q("", !0)]),
						n("td", null, W(e.billingKind === "final" ? H(y)("rechnungswerk", "Schlussrechnung") : H(y)("rechnungswerk", "Abschlag")), 1),
						n("td", null, [B(W(S(e)) + " ", 1), e.paymentStatus === "paid" && e.paidAt ? (Y(), V("div", Fo, W(H(y)("rechnungswerk", "am {date}", { date: H(tw)(e.paidAt.slice(0, 10)) })), 1)) : q("", !0)]),
						n("td", Io, [B(W(H($)(e.totalCents)) + " ", 1), e.receivedCents === null ? q("", !0) : (Y(), V("div", Lo, W(H(y)("rechnungswerk", "erhalten {amount}", { amount: H($)(e.receivedCents) })), 1))]),
						n("td", Ro, [o.value && e.status === "committed" && (u.value || e.billingKind === "final") ? (Y(), V("div", zo, [e.paymentStatus !== "paid" || b(e) ? (Y(), V(P, { key: 0 }, [b(e) ? q("", !0) : (Y(), z(H(J), {
							key: 0,
							variant: "tertiary",
							"data-test": "pay",
							disabled: _.value,
							onClick: F((t) => function(e) {
								f.value = e, m.value = "", p.value = "payment";
							}(e), ["stop"])
						}, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Zahlung erfassen")), 1)]),
							_: 1
						}, 8, ["disabled", "onClick"])), L(H(J), {
							variant: "tertiary",
							"data-test": "cancel",
							disabled: _.value,
							onClick: F((t) => {
								f.value = e, p.value = "cancel";
							}, ["stop"])
						}, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Stornieren")), 1)]),
							_: 1
						}, 8, ["disabled", "onClick"])], 64)) : (Y(), z(H(J), {
							key: 1,
							variant: "tertiary",
							"data-test": "unpay",
							disabled: _.value,
							onClick: F((t) => {
								f.value = e, p.value = "unpay";
							}, ["stop"])
						}, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Zahlung zurücknehmen")), 1)]),
							_: 1
						}, 8, ["disabled", "onClick"]))])) : q("", !0)])
					], 8, Mo))), 128))])])]))]),
					n("section", Bo, [n("h3", null, W(H(y)("rechnungswerk", "Vereinbarte Leistungen")), 1), n("div", Vo, [n("table", Ho, [n("thead", null, [n("tr", null, [
						n("th", null, W(H(y)("rechnungswerk", "Bezeichnung")), 1),
						n("th", Uo, W(H(y)("rechnungswerk", "Menge")), 1),
						n("th", Wo, W(H(y)("rechnungswerk", "USt")), 1),
						n("th", Go, W(H(y)("rechnungswerk", "Summe netto")), 1)
					])]), n("tbody", null, [(Y(!0), V(P, null, l(c.value.items, (e) => (Y(), V("tr", { key: e.id }, [
						n("td", null, W(e.name), 1),
						n("td", Ko, W(H(_1)(e.quantity)) + " " + W(e.unitLabel ?? H(y)("rechnungswerk", H(s2)[e.unitCode])), 1),
						n("td", qo, W(H(T1)(e.taxRateBp)), 1),
						n("td", Jo, W(H($)(e.lineTotalCents)), 1)
					]))), 128))])])])]),
					n("section", Yo, [n("h3", null, W(H(y)("rechnungswerk", "Verlauf")), 1), L(oS, {
						documentId: c.value.id,
						documentType: "order",
						refreshKey: v.value
					}, null, 8, ["documentId", "refreshKey"])]),
					o.value ? (Y(), V("div", Xo, [
						c.value.invoices.length === 0 ? (Y(), z(H(J), {
							key: 0,
							variant: "error",
							"data-test": "delete",
							disabled: _.value,
							onClick: t[1] ||= (e) => p.value = "delete"
						}, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Löschen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0),
						u.value ? (Y(), z(H(J), {
							key: 1,
							"data-test": "edit",
							disabled: _.value,
							onClick: t[2] ||= (e) => H(r).push({
								name: "order-edit",
								params: { id: String(c.value.id) }
							})
						}, {
							icon: j(() => [L(T0, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "Bearbeiten")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0),
						u.value && !d.value && !s && c.value.remainingNetCents > 0 ? (Y(), z(H(J), {
							key: 2,
							"data-test": "advance",
							disabled: _.value,
							onClick: t[3] ||= (e) => {
								m.value = "", p.value = "advance";
							}
						}, {
							icon: j(() => [L(u0, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "Abschlagsrechnung erstellen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0),
						u.value && !d.value && (c.value.started || !s) ? (Y(), z(H(J), {
							key: 3,
							variant: "primary",
							"data-test": "final",
							disabled: _.value,
							onClick: w
						}, {
							icon: j(() => [L(nf, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "Schlussrechnung erstellen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0)
					])) : q("", !0),
					L(qa, {
						open: p.value === "advance",
						orderNetCents: c.value.subtotalCents,
						remainingCents: c.value.remainingNetCents,
						error: m.value,
						onClose: t[4] ||= (e) => p.value = null,
						onConfirm: re
					}, null, 8, [
						"open",
						"orderNetCents",
						"remainingCents",
						"error"
					]),
					L(i0, {
						invoice: p.value === "payment" ? f.value : null,
						today: H(a).settings?.today ?? "",
						error: m.value,
						onClose: t[5] ||= (e) => p.value = null,
						onConfirm: E
					}, null, 8, [
						"invoice",
						"today",
						"error"
					]),
					L(f1, {
						open: p.value === "unpay",
						name: H(y)("rechnungswerk", "Zahlung zurücknehmen"),
						message: H(y)("rechnungswerk", "Die Rechnung gilt danach wieder als offen, der erfasste Betrag wird entfernt."),
						confirmLabel: H(y)("rechnungswerk", "Zurücknehmen"),
						onClose: t[6] ||= (e) => p.value = null,
						onConfirm: ie
					}, null, 8, [
						"open",
						"name",
						"message",
						"confirmLabel"
					]),
					L(f1, {
						open: p.value === "cancel",
						name: H(y)("rechnungswerk", "Rechnung stornieren"),
						message: f.value?.billingKind === "final" ? H(y)("rechnungswerk", "Es wird ein Stornobeleg erstellt. Danach kannst du die Abschläge wieder ändern und eine neue Schlussrechnung schreiben.") : H(y)("rechnungswerk", "Es wird ein Stornobeleg erstellt. Der Betrag gilt danach als nicht berechnet."),
						confirmLabel: H(y)("rechnungswerk", "Stornorechnung erstellen"),
						destructive: "",
						onClose: t[7] ||= (e) => p.value = null,
						onConfirm: ae
					}, null, 8, [
						"open",
						"name",
						"message",
						"confirmLabel"
					]),
					L(f1, {
						open: p.value === "delete",
						name: H(y)("rechnungswerk", "Auftrag löschen"),
						message: H(y)("rechnungswerk", "Diesen Auftrag wirklich löschen?"),
						confirmLabel: H(y)("rechnungswerk", "Löschen"),
						destructive: "",
						onClose: t[8] ||= (e) => p.value = null,
						onConfirm: se
					}, null, 8, [
						"open",
						"name",
						"message",
						"confirmLabel"
					])
				], 64)) : q("", !0)
			]);
		};
	}
}), [["__scopeId", "data-v-196005eb"]]), Qo = { class: "rw-view" }, $o = { class: "rw-view__head" }, Ds = {
	key: 5,
	class: "rw-table-wrap"
}, Os = { class: "rw-table" }, ks = { class: "num" }, As = ["onClick"], js = {
	key: 0,
	class: "rw-status-note"
}, Ms = {
	key: 1,
	class: "rw-status-note"
}, Ns = {
	key: 2,
	class: "rw-status-note"
}, Ps = { class: "num" }, Fs = { class: "rw-col-actions" }, Is = {
	key: 0,
	class: "rw-actions"
}, Ls = { class: "rw-resume-choice" }, Rs = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "RecurringView",
	setup(e) {
		let t = hs(), r = aC(), i = S_(), a = A(() => !T_()), o = A(() => i.info?.canEdit === !0), s = A(() => o.value && !a.value), c = T(""), u = T(!1), d = T(""), f = T(null), p = T(null), m = T(!1), h = (e) => ({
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
		function b() {
			f.value = null, p.value = null;
		}
		function x(e, t) {
			let n = e;
			c.value = n.message ?? t, u.value = n.werkplusLimit === !0;
		}
		async function S() {
			if (p.value) try {
				await r.pause(p.value.id), d.value = y("rechnungswerk", "Serie angehalten."), b();
			} catch (e) {
				x(e, y("rechnungswerk", "Anhalten fehlgeschlagen"));
			}
		}
		async function ee() {
			if (p.value) try {
				await r.resume(p.value.id, m.value), d.value = y("rechnungswerk", "Serie fortgesetzt."), b();
			} catch (e) {
				x(e, y("rechnungswerk", "Fortsetzen fehlgeschlagen"));
			}
		}
		async function te() {
			if (p.value) try {
				await r.end(p.value.id), d.value = y("rechnungswerk", "Serie beendet."), b();
			} catch (e) {
				x(e, y("rechnungswerk", "Beenden fehlgeschlagen"));
			}
		}
		async function ne() {
			if (p.value) try {
				await r.remove(p.value.id), d.value = y("rechnungswerk", "Serie gelöscht."), b();
			} catch (e) {
				x(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
			}
		}
		return vr(() => {
			r.fetchAll().catch((e) => x(e, y("rechnungswerk", "Laden fehlgeschlagen")));
		}), (e, i) => (Y(), V("div", Qo, [
			n("div", $o, [n("h2", null, W(H(y)("rechnungswerk", "Serienrechnungen")), 1), s.value ? (Y(), z(H(J), {
				key: 0,
				variant: "primary",
				onClick: v
			}, {
				default: j(() => [B(W(H(y)("rechnungswerk", "Serie anlegen")), 1)]),
				_: 1
			})) : q("", !0)]),
			c.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: c.value
			}, tr({ _: 2 }, [u.value ? {
				name: "actions",
				fn: j(() => [L(pg)]),
				key: "0"
			} : void 0]), 1032, ["text"])) : q("", !0),
			a.value ? (Y(), z(H(Q), {
				key: 1,
				type: "info",
				text: H(y)("rechnungswerk", "Serienrechnungen sind Teil von WerkPlus. Der geplante Lauf ist pausiert.")
			}, {
				actions: j(() => [L(pg)]),
				_: 1
			}, 8, ["text"])) : q("", !0),
			d.value ? (Y(), z(H(Q), {
				key: 2,
				type: "success",
				text: d.value
			}, null, 8, ["text"])) : q("", !0),
			H(r).loading && H(r).series.length === 0 ? (Y(), z(H(Ce), {
				key: 3,
				size: 32
			})) : !H(r).loading && H(r).series.length === 0 ? (Y(), z(H(be), {
				key: 4,
				name: H(y)("rechnungswerk", "Noch keine Serienrechnungen"),
				description: H(y)("rechnungswerk", "Lege eine Serie aus einer Rechnungsvorlage an. Zu jedem Termin entsteht automatisch eine Rechnung, als Entwurf zur Prüfung oder gleich festgeschrieben.")
			}, {
				icon: j(() => [L(dp, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(r).series.length > 0 ? (Y(), V("div", Ds, [n("table", Os, [n("thead", null, [n("tr", null, [
				n("th", null, W(H(y)("rechnungswerk", "Status")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Name")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Intervall")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Nächster Termin")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Modus")), 1),
				n("th", ks, W(H(y)("rechnungswerk", "Brutto")), 1),
				i[1] ||= n("th", { class: "rw-col-actions" }, null, -1)
			])]), n("tbody", null, [(Y(!0), V(P, null, l(H(r).series, (e) => (Y(), V("tr", {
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
					e.status === "paused" && e.pauseReason === "owner_no_access" ? (Y(), V("span", js, W(H(y)("rechnungswerk", "Zuständige Person ohne Zugriff")), 1)) : q("", !0),
					e.lastErrorCode ? (Y(), V("span", Ms, W(H(y)("rechnungswerk", "Letzter Lauf fehlgeschlagen")), 1)) : q("", !0),
					e.openFailure ? (Y(), V("span", Ns, W(e.openFailure === "commit_failed" ? H(y)("rechnungswerk", "Festschreiben gescheitert") : H(y)("rechnungswerk", "Versand gescheitert")), 1)) : q("", !0)
				]),
				n("td", null, W(e.name), 1),
				n("td", null, W(e.template.recipientName ?? H(y)("rechnungswerk", "Ohne Empfänger")), 1),
				n("td", null, W(g(e.intervalMonths)), 1),
				n("td", null, W(H(tw)(e.nextRunDate)), 1),
				n("td", null, W(_(e.mode)), 1),
				n("td", Ps, W(H($)(e.template.totalCents)), 1),
				n("td", Fs, [o.value ? (Y(), V("div", Is, [
					e.status === "active" ? (Y(), z(H(J), {
						key: 0,
						variant: "tertiary",
						onClick: F((t) => function(e) {
							p.value = e, f.value = "pause";
						}(e), ["stop"])
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Anhalten")), 1)]),
						_: 1
					}, 8, ["onClick"])) : e.status === "paused" && s.value ? (Y(), z(H(J), {
						key: 1,
						variant: "tertiary",
						onClick: F((t) => function(e) {
							s.value && (p.value = e, m.value = !1, f.value = "resume");
						}(e), ["stop"])
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Fortsetzen")), 1)]),
						_: 1
					}, 8, ["onClick"])) : q("", !0),
					e.status !== "ended" && s.value ? (Y(), z(H(J), {
						key: 2,
						variant: "tertiary",
						onClick: F((t) => function(e) {
							s.value && (p.value = e, f.value = "end");
						}(e), ["stop"])
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Beenden")), 1)]),
						_: 1
					}, 8, ["onClick"])) : q("", !0),
					L(H(J), {
						variant: "tertiary",
						onClick: F((t) => function(e) {
							p.value = e, f.value = "delete";
						}(e), ["stop"])
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["onClick"])
				])) : q("", !0)])
			], 8, As))), 128))])])])) : q("", !0),
			L(f1, {
				open: f.value === "pause",
				name: H(y)("rechnungswerk", "Serie anhalten"),
				message: H(y)("rechnungswerk", "Solange die Serie angehalten ist, werden für sie keine Termine vorgemerkt."),
				confirmLabel: H(y)("rechnungswerk", "Anhalten"),
				onClose: b,
				onConfirm: S
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(f1, {
				open: f.value === "resume",
				name: H(y)("rechnungswerk", "Serie fortsetzen"),
				message: H(y)("rechnungswerk", "Wie sollen verpasste Termine behandelt werden?"),
				confirmLabel: H(y)("rechnungswerk", "Fortsetzen"),
				onClose: b,
				onConfirm: ee
			}, {
				default: j(() => [n("label", Ls, [X(n("input", {
					"onUpdate:modelValue": i[0] ||= (e) => m.value = e,
					type: "checkbox"
				}, null, 512), [[at, m.value]]), B(" " + W(H(y)("rechnungswerk", "Verpasste Termine als Entwürfe nachholen")), 1)])]),
				_: 1
			}, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(f1, {
				open: f.value === "end",
				name: H(y)("rechnungswerk", "Serie beenden"),
				message: H(y)("rechnungswerk", "Die Serie wird endgültig beendet. Bereits erzeugte Rechnungen bleiben unverändert."),
				confirmLabel: H(y)("rechnungswerk", "Beenden"),
				destructive: "",
				onClose: b,
				onConfirm: te
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(f1, {
				open: f.value === "delete",
				name: H(y)("rechnungswerk", "Serie löschen"),
				message: H(y)("rechnungswerk", "Nur eine Serie ohne bereits erzeugte Läufe kann gelöscht werden."),
				confirmLabel: H(y)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: b,
				onConfirm: ne
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-e359f0e1"]]), zs = {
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
}, Bs = ["aria-hidden", "aria-label"], Vs = [
	"fill",
	"width",
	"height"
], Hs = { key: 0 }, Us = /*#__PURE__*/ Z(zs, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", Hs, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16" }, null, -1)], 8, Vs))], 16, Bs);
}]]), Ws = {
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
}, Gs = ["aria-hidden", "aria-label"], Ks = [
	"fill",
	"width",
	"height"
], qs = { key: 0 }, Js = /*#__PURE__*/ Z(Ws, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", qs, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M14,2L20,8V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2H14M18,20V9H13V4H6V20H18M12,12L16,16H13.5V19H10.5V16H8L12,12Z" }, null, -1)], 8, Ks))], 16, Gs);
}]]), Ys = (e, t) => Sm("/einvoice-check", e, t), Xs = (e) => _m(`/invoices/${e}/einvoice-check`);
// src/utils/einvoiceLabels.ts
function Zs(e, t) {
	return t === null || t === "" ? "—" : Object.hasOwn(e, t) ? `${e[t]} (${t})` : t;
}
var Qs = (e) => Zs({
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
}, e), $s = (e) => Zs({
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
}, e), Dc = (e) => Zs({
	S: y("rechnungswerk", "Regelsteuersatz"),
	Z: y("rechnungswerk", "Nullsatz"),
	E: y("rechnungswerk", "Steuerbefreit"),
	AE: y("rechnungswerk", "Steuerschuldnerschaft des Leistungsempfängers"),
	K: y("rechnungswerk", "Innergemeinschaftliche Lieferung"),
	G: y("rechnungswerk", "Ausfuhr"),
	O: y("rechnungswerk", "Nicht steuerbar"),
	L: y("rechnungswerk", "Kanarische Inseln"),
	M: y("rechnungswerk", "Ceuta und Melilla")
}, e), Oc = (e) => Zs({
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
function kc(e) {
	return e === null ? "—" : new Intl.NumberFormat(fe(), {
		style: "percent",
		maximumFractionDigits: 2
	}).format(e / 1e4);
}
function Ac(e) {
	if (e === null) return "—";
	let t = /^(-?)(\d+)(?:\.(\d+))?$/.exec(e);
	if (t === null) return e;
	let n = new Intl.NumberFormat(fe()).formatToParts(1234.5), r = n.find((e) => e.type === "group")?.value ?? "", i = n.find((e) => e.type === "decimal")?.value ?? ",", a = t[2].replace(/\B(?=(\d{3})+(?!\d))/g, r);
	return t[1] + a + (t[3] ? i + t[3] : "");
}
function jc(e) {
	return e === null ? "—" : /^\d{4}-\d{2}-\d{2}$/.test(e) && !Number.isNaN(Date.parse(e + "T00:00:00Z")) ? tw(e) : e;
}
// src/views/EInvoiceCheckView.vue?vue&type=script&setup=true&lang.ts
var Mc = { class: "rw-view" }, Nc = { class: "rw-view__head" }, Pc = { class: "rw-section" }, Fc = { class: "rw-hint" }, Ic = ["aria-label"], Lc = {
	class: "rw-section",
	"data-test": "findings"
}, Rc = {
	key: 0,
	class: "rw-hint"
}, zc = { class: "rw-einv-findings" }, Bc = {
	key: 0,
	class: "rw-einv-rule"
}, Vc = {
	key: 0,
	class: "rw-einv-rule"
}, Hc = { class: "rw-hint" }, Uc = { class: "rw-section" }, Wc = { class: "rw-einv-facts" }, Gc = {
	key: 0,
	class: "rw-einv-term"
}, Kc = { class: "rw-einv-parties" }, qc = { class: "rw-einv-facts" }, Jc = {
	key: 0,
	class: "rw-einv-term"
}, Yc = { class: "rw-section" }, Xc = { class: "rw-einv-facts" }, Zc = {
	key: 0,
	class: "rw-einv-term"
}, Qc = {
	class: "rw-section",
	"data-test": "lines"
}, $c = {
	key: 0,
	class: "rw-hint"
}, Dl = {
	key: 1,
	class: "rw-table-wrap"
}, Ol = { class: "rw-table" }, kl = { class: "num" }, Al = { class: "num" }, jl = { class: "num" }, Ml = {
	key: 0,
	class: "rw-subline"
}, Nl = { class: "num" }, Pl = { class: "num" }, Fl = { class: "num" }, Il = {
	key: 0,
	class: "rw-section"
}, Ll = { class: "rw-table-wrap" }, Rl = { class: "rw-table" }, zl = { class: "num" }, Bl = { class: "num" }, Vl = { class: "rw-section" }, Hl = {
	key: 0,
	class: "rw-hint"
}, Ul = {
	key: 1,
	class: "rw-table-wrap"
}, Wl = { class: "rw-table" }, Gl = { class: "num" }, Kl = { class: "num" }, ql = { class: "num" }, Jl = { class: "num" }, Yl = {
	class: "rw-section",
	"data-test": "totals"
}, Xl = { class: "rw-einv-facts" }, Zl = {
	key: 0,
	class: "rw-einv-term"
}, Ql = { class: "rw-einv-amount" }, $l = [
	{
		path: "/",
		redirect: { name: "invoices" }
	},
	{
		path: "/invoices",
		name: "invoices",
		component: u3
	},
	{
		path: "/invoices/new",
		name: "invoice-new",
		component: aj
	},
	{
		path: "/invoices/:id",
		name: "invoice-detail",
		component: aj,
		props: !0
	},
	{
		path: "/quotes",
		name: "quotes",
		component: Sj
	},
	{
		path: "/quotes/new",
		name: "quote-new",
		component: aj
	},
	{
		path: "/quotes/:id",
		name: "quote-detail",
		component: aj,
		props: !0
	},
	{
		path: "/orders",
		name: "orders",
		component: za
	},
	{
		path: "/orders/new",
		name: "order-new",
		component: aj
	},
	{
		path: "/orders/:id",
		name: "order-detail",
		component: Zo,
		props: !0
	},
	{
		path: "/orders/:id/edit",
		name: "order-edit",
		component: aj,
		props: !0
	},
	{
		path: "/recurring",
		name: "recurring",
		component: Rs
	},
	{
		path: "/recurring/new",
		name: "recurring-new",
		component: aj
	},
	{
		path: "/recurring/:id",
		name: "recurring-detail",
		component: aj,
		props: !0
	},
	{
		path: "/sepa-batches",
		name: "sepa-batches",
		component: Oa
	},
	{
		path: "/customers",
		name: "customers",
		component: eB
	},
	{
		path: "/reports",
		name: "reports",
		component: pF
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
				let d = A(() => new Set((i.value?.errors ?? []).flatMap((e) => e.fields))), f = (e) => e.split(", ").some((e) => d.value.has(e)), p = A(() => i.value ? i.value.valid ? y("rechnungswerk", "Keine Fehler gefunden") : y("rechnungswerk", "{count} Fehler gefunden", { count: String(i.value.errors.length) }) : ""), m = A(() => {
					let e = i.value;
					if (!e) return "";
					let t = e.format === "pdf" ? y("rechnungswerk", "PDF mit eingebetteter E-Rechnung") : y("rechnungswerk", "XML-Datei"), n = [`${e.fileName} · ${t} · ${e.syntax} · ${e.profile.label}`];
					return e.warnings.length > 0 && n.push(y("rechnungswerk", "Hinweise: {count}", { count: String(e.warnings.length) })), n.join(" · ");
				}), h = A(() => {
					let e = i.value?.invoice.document;
					if (!e) return [];
					let t = e.periodStart || e.periodEnd ? `${jc(e.periodStart)} – ${jc(e.periodEnd)}` : "—";
					return [
						{
							label: y("rechnungswerk", "Rechnungsnummer"),
							terms: "BT-1",
							value: c(e.number)
						},
						{
							label: y("rechnungswerk", "Rechnungsdatum"),
							terms: "BT-2",
							value: jc(e.issueDate)
						},
						{
							label: y("rechnungswerk", "Rechnungstyp"),
							terms: "BT-3",
							value: Qs(e.typeCode)
						},
						{
							label: y("rechnungswerk", "Währung"),
							terms: "BT-5",
							value: c(e.currency)
						},
						{
							label: y("rechnungswerk", "Fälligkeitsdatum"),
							terms: "BT-9",
							value: jc(e.dueDate)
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
							value: jc(e.deliveryDate)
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
				let _ = A(() => {
					let e = i.value?.invoice;
					return e ? [{
						title: y("rechnungswerk", "Verkäufer"),
						rows: g(e.seller, !0)
					}, {
						title: y("rechnungswerk", "Käufer"),
						rows: g(e.buyer, !1)
					}] : [];
				}), v = A(() => {
					let e = i.value?.invoice.payment;
					return e ? [
						{
							label: y("rechnungswerk", "Zahlungsart"),
							terms: "BT-81",
							value: $s(e.meansCode)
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
				}), b = A(() => {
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
				function x() {
					r.value?.click();
				}
				function S(e) {
					let t = e.target, n = t.files?.[0];
					t.value = "", n && ne(() => Ys(n));
				}
				function ee(e) {
					s.value = !1;
					let t = e.dataTransfer?.files?.[0];
					t && ne(() => Ys(t));
				}
				let te = 0;
				async function ne(e) {
					let t = ++te;
					a.value = !0, o.value = "", i.value = null;
					try {
						let n = await e();
						t === te && (i.value = n);
					} catch (e) {
						t === te && (o.value = e.message ?? y("rechnungswerk", "Die Prüfung ist fehlgeschlagen."));
					} finally {
						t === te && (a.value = !1);
					}
				}
				function re() {
					let e = Number(t.query.invoice);
					Number.isInteger(e) && e > 0 && ne(() => Xs(e));
				}
				return vr(re), C(() => t.query.invoice, re), (e, t) => (Y(), V("div", Mc, [
					n("div", Nc, [n("h2", null, W(H(y)("rechnungswerk", "E-Rechnung prüfen")), 1)]),
					n("section", Pc, [
						n("h3", null, W(H(y)("rechnungswerk", "Datei")), 1),
						n("p", Fc, W(H(y)("rechnungswerk", "Prüfe eine erhaltene oder eigene E-Rechnung: ZUGFeRD- bzw. Factur-X-PDF oder XRechnung als XML (CII oder UBL). Die Datei wird nur geprüft und nicht gespeichert.")), 1),
						n("div", {
							class: K(["rw-einv-drop", { "rw-einv-drop--active": s.value }]),
							"data-test": "drop",
							onDragover: t[0] ||= F((e) => s.value = !0, ["prevent"]),
							onDragleave: t[1] ||= F((e) => s.value = !1, ["prevent"]),
							onDrop: F(ee, ["prevent"])
						}, [
							L(Js, { size: 20 }),
							n("span", null, W(H(y)("rechnungswerk", "Datei hierher ziehen oder")), 1),
							L(H(J), {
								disabled: a.value,
								onClick: x
							}, {
								default: j(() => [B(W(H(y)("rechnungswerk", "Datei auswählen")), 1)]),
								_: 1
							}, 8, ["disabled"]),
							n("input", {
								ref_key: "fileInput",
								ref: r,
								class: "rw-einv-file",
								type: "file",
								accept: ".pdf,.xml,application/pdf,application/xml,text/xml",
								"aria-label": H(y)("rechnungswerk", "Datei auswählen"),
								onChange: S
							}, null, 40, Ic)
						], 34)
					]),
					a.value ? (Y(), z(H(Ce), {
						key: 0,
						size: 44,
						class: "rw-einv-loading"
					})) : q("", !0),
					o.value ? (Y(), z(H(Q), {
						key: 1,
						type: "error",
						text: o.value
					}, null, 8, ["text"])) : q("", !0),
					i.value && !a.value ? (Y(), V(P, { key: 2 }, [
						L(H(Q), {
							type: i.value.valid ? "success" : "error",
							heading: p.value,
							text: m.value
						}, null, 8, [
							"type",
							"heading",
							"text"
						]),
						n("section", Lc, [
							n("h3", null, W(H(y)("rechnungswerk", "Prüfergebnis")), 1),
							i.value.errors.length === 0 && i.value.warnings.length === 0 ? (Y(), V("p", Rc, W(H(y)("rechnungswerk", "Keine Fehler und keine Hinweise.")), 1)) : q("", !0),
							n("ul", zc, [(Y(!0), V(P, null, l(i.value.errors, (e, t) => (Y(), V("li", {
								key: `e${t}`,
								class: "rw-einv-finding rw-einv-finding--error"
							}, [
								L(Cv, { size: 18 }),
								e.rule ? (Y(), V("span", Bc, W(e.rule), 1)) : q("", !0),
								n("span", null, W(e.message), 1)
							]))), 128)), (Y(!0), V(P, null, l(i.value.warnings, (e, t) => (Y(), V("li", {
								key: `w${t}`,
								class: "rw-einv-finding rw-einv-finding--warning"
							}, [
								L(Us, { size: 18 }),
								e.rule ? (Y(), V("span", Vc, W(e.rule), 1)) : q("", !0),
								n("span", null, W(e.message), 1)
							]))), 128))]),
							n("p", Hc, W(H(y)("rechnungswerk", "Vorprüfung nach EN 16931 und XRechnung (Pflichtangaben, Rechenregeln, Umsatzsteuer, Schema). Verbindlich ist die Prüfung mit dem KoSIT-Validator.")), 1)
						]),
						n("section", Uc, [n("h3", null, W(H(y)("rechnungswerk", "Dokument")), 1), n("dl", Wc, [(Y(!0), V(P, null, l(h.value, (e) => (Y(), V(P, { key: e.label }, [n("dt", { class: K({ "rw-einv-flag": f(e.terms) }) }, [B(W(e.label), 1), e.terms ? (Y(), V("span", Gc, W(e.terms), 1)) : q("", !0)], 2), n("dd", null, W(e.value), 1)], 64))), 128))])]),
						n("div", Kc, [(Y(!0), V(P, null, l(_.value, (e) => (Y(), V("section", {
							key: e.title,
							class: "rw-section"
						}, [n("h3", null, W(e.title), 1), n("dl", qc, [(Y(!0), V(P, null, l(e.rows, (e) => (Y(), V(P, { key: e.label }, [n("dt", { class: K({ "rw-einv-flag": f(e.terms) }) }, [B(W(e.label), 1), e.terms ? (Y(), V("span", Jc, W(e.terms), 1)) : q("", !0)], 2), n("dd", null, W(e.value), 1)], 64))), 128))])]))), 128))]),
						n("section", Yc, [n("h3", null, W(H(y)("rechnungswerk", "Zahlung")), 1), n("dl", Xc, [(Y(!0), V(P, null, l(v.value, (e) => (Y(), V(P, { key: e.label }, [n("dt", { class: K({ "rw-einv-flag": f(e.terms) }) }, [B(W(e.label), 1), e.terms ? (Y(), V("span", Zc, W(e.terms), 1)) : q("", !0)], 2), n("dd", null, W(e.value), 1)], 64))), 128))])]),
						n("section", Qc, [n("h3", null, W(H(y)("rechnungswerk", "Positionen")), 1), i.value.invoice.lines.length === 0 ? (Y(), V("p", $c, W(H(y)("rechnungswerk", "Die E-Rechnung enthält keine Positionen.")), 1)) : (Y(), V("div", Dl, [n("table", Ol, [n("thead", null, [n("tr", null, [
							n("th", null, W(H(y)("rechnungswerk", "Pos.")), 1),
							n("th", null, W(H(y)("rechnungswerk", "Bezeichnung")), 1),
							n("th", kl, W(H(y)("rechnungswerk", "Menge")), 1),
							n("th", null, W(H(y)("rechnungswerk", "Einheit")), 1),
							n("th", Al, W(H(y)("rechnungswerk", "Einzelpreis")), 1),
							n("th", null, W(H(y)("rechnungswerk", "USt")), 1),
							n("th", jl, W(H(y)("rechnungswerk", "Netto")), 1)
						])]), n("tbody", null, [(Y(!0), V(P, null, l(i.value.invoice.lines, (e, t) => (Y(), V("tr", { key: t }, [
							n("td", null, W(e.id ?? "—"), 1),
							n("td", null, [B(W(e.name ?? "—") + " ", 1), e.note ? (Y(), V("div", Ml, W(e.note), 1)) : q("", !0)]),
							n("td", Nl, W(H(Ac)(e.quantity)), 1),
							n("td", null, W(H(Oc)(e.unitCode)), 1),
							n("td", Pl, W(H(Ac)(e.netPrice)), 1),
							n("td", null, W(e.vatCategory ?? "—") + " " + W(e.vatRateBp === null ? "" : H(kc)(e.vatRateBp)), 1),
							n("td", Fl, W(u(e.netAmountCents)), 1)
						]))), 128))])])]))]),
						i.value.invoice.allowancesCharges.length > 0 ? (Y(), V("section", Il, [n("h3", null, W(H(y)("rechnungswerk", "Nachlässe und Zuschläge")), 1), n("div", Ll, [n("table", Rl, [n("thead", null, [n("tr", null, [
							n("th", null, W(H(y)("rechnungswerk", "Art")), 1),
							n("th", null, W(H(y)("rechnungswerk", "Grund")), 1),
							n("th", null, W(H(y)("rechnungswerk", "USt")), 1),
							n("th", zl, W(H(y)("rechnungswerk", "Betrag")), 1)
						])]), n("tbody", null, [(Y(!0), V(P, null, l(i.value.invoice.allowancesCharges, (e, t) => (Y(), V("tr", { key: t }, [
							n("td", null, W(e.charge ? H(y)("rechnungswerk", "Zuschlag") : H(y)("rechnungswerk", "Nachlass")), 1),
							n("td", null, W(e.reason ?? "—"), 1),
							n("td", null, W(e.vatCategory ?? "—") + " " + W(e.vatRateBp === null ? "" : H(kc)(e.vatRateBp)), 1),
							n("td", Bl, W(u(e.amountCents)), 1)
						]))), 128))])])])])) : q("", !0),
						n("section", Vl, [n("h3", null, W(H(y)("rechnungswerk", "Umsatzsteuer")), 1), i.value.invoice.vatBreakdown.length === 0 ? (Y(), V("p", Hl, W(H(y)("rechnungswerk", "Die E-Rechnung enthält keine Umsatzsteueraufschlüsselung.")), 1)) : (Y(), V("div", Ul, [n("table", Wl, [n("thead", null, [n("tr", null, [
							n("th", null, W(H(y)("rechnungswerk", "Kategorie")), 1),
							n("th", null, W(H(y)("rechnungswerk", "Satz")), 1),
							n("th", Gl, W(H(y)("rechnungswerk", "Bemessungsgrundlage")), 1),
							n("th", Kl, W(H(y)("rechnungswerk", "Steuer")), 1),
							n("th", null, W(H(y)("rechnungswerk", "Befreiungsgrund")), 1)
						])]), n("tbody", null, [(Y(!0), V(P, null, l(i.value.invoice.vatBreakdown, (e, t) => (Y(), V("tr", { key: t }, [
							n("td", null, W(H(Dc)(e.category)), 1),
							n("td", null, W(H(kc)(e.rateBp)), 1),
							n("td", ql, W(u(e.basisCents)), 1),
							n("td", Jl, W(u(e.taxCents)), 1),
							n("td", null, W([e.exemptionCode, e.exemptionReason].filter(Boolean).join(" · ") || "—"), 1)
						]))), 128))])])]))]),
						n("section", Yl, [n("h3", null, W(H(y)("rechnungswerk", "Summen")), 1), n("dl", Xl, [(Y(!0), V(P, null, l(b.value, (e) => (Y(), V(P, { key: e.label }, [n("dt", { class: K({ "rw-einv-flag": f(e.terms) }) }, [B(W(e.label), 1), e.terms ? (Y(), V("span", Zl, W(e.terms), 1)) : q("", !0)], 2), n("dd", Ql, W(e.value), 1)], 64))), 128))])])
					], 64)) : q("", !0)
				]));
			}
		}), [["__scopeId", "data-v-99c81c08"]])
	},
	{
		path: "/products",
		name: "products",
		component: pI
	},
	{
		path: "/text-snippets",
		name: "text-snippets",
		component: hL
	},
	{
		path: "/me",
		name: "my-contact",
		component: uV
	},
	{
		path: "/audit",
		name: "audit",
		component: Zt
	},
	{
		path: "/settings",
		name: "settings",
		component: Vt
	}
], Du = function(e) {
	let t = e.matcher || Es(e.routes, e), n = e.parseQuery || os, r = e.stringifyQuery || ss, i = e.history, a = ls(), o = ls(), s = ls(), c = st(Ea), l = st(0), u = Ea;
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
			return on(r, o, {
				params: m(o.params),
				redirectedFrom: void 0,
				href: s
			});
		}
		a = on({}, a || (e.path != null && e.path.startsWith("/") && !("name" in e && e.name) ? Ea : c.value));
		let o;
		e.path == null ? (o = on({}, e, { params: f(e.params) }), a.params = f(a.params)) : o = on({}, e, { path: va(n, e.path, a.path).path });
		let s = t.resolve(o, a), u = e.hash || "";
		s.params = d(m(s.params));
		let p = function(e, t) {
			let n = t.query ? e(t.query) : "";
			return t.path + (n && "?") + n + (t.hash || "");
		}(r, on({}, e, {
			hash: function(e) {
				return fa(e).replace(ca, "{").replace(ua, "}").replace(oa, "^");
			}(u),
			path: s.path
		})), h = i.createHref(p);
		return on({
			fullPath: p,
			hash: u,
			query: r === ss ? cs(e.query) : e.query || {}
		}, s, {
			redirectedFrom: void 0,
			href: h
		});
	}
	function _(e) {
		return typeof e == "string" ? va(n, e, c.value.path) : on({}, e);
	}
	function v(e, t) {
		if (u !== e) return nn(8, {
			from: t,
			to: e
		});
	}
	function y(e) {
		return x(e);
	}
	function b(e, t) {
		let n = e.matched[e.matched.length - 1];
		if (n && n.redirect) {
			let { redirect: r } = n, i = typeof r == "function" ? r(e, t) : r;
			return typeof i == "string" && (i = i.includes("?") || i.includes("#") ? i = _(i) : { path: i }, i.params = {}), on({
				query: e.query,
				hash: e.hash,
				params: i.path == null ? e.params : {}
			}, i);
		}
	}
	function x(e, t) {
		let n = u = h(e), i = c.value, a = e.state, o = e.force, s = e.replace === !0, l = b(n, i);
		if (l) return x(on(_(l), {
			state: typeof l == "object" ? on({}, a, l.state) : a,
			force: o,
			replace: s
		}), t || n);
		let d = n, f;
		return d.redirectedFrom = t, !o && ba(r, i, n) && (f = nn(16, {
			to: d,
			from: i
		}), oe(i, i)), (f ? Promise.resolve(f) : te(d, i)).catch((e) => yt(e) ? yt(e, 2) ? e : D(e) : ae(e, d, i)).then((e) => {
			if (e) {
				if (yt(e, 2)) return x(on({ replace: s }, _(e.to), {
					state: typeof e.to == "object" ? on({}, a, e.to.state) : a,
					force: o
				}), t || d);
			} else e = re(d, i, !0, s, a);
			return ne(d, i, e), e;
		});
	}
	function S(e, t) {
		let n = v(e, t);
		return n ? Promise.reject(n) : Promise.resolve();
	}
	function ee(e) {
		let t = le.values().next().value;
		return t && typeof t.runWithContext == "function" ? t.runWithContext(e) : e();
	}
	function te(e, t) {
		let n, [r, i, s] = ms(e, t);
		n = ps(r.reverse(), "beforeRouteLeave", e, t);
		for (let i of r) i.leaveGuards.forEach((r) => {
			n.push(ds(r, e, t));
		});
		let c = S.bind(null, e, t);
		return n.push(c), O(n).then(() => {
			n = [];
			for (let r of a.list()) n.push(ds(r, e, t));
			return n.push(c), O(n);
		}).then(() => {
			n = ps(i, "beforeRouteUpdate", e, t);
			for (let r of i) r.updateGuards.forEach((r) => {
				n.push(ds(r, e, t));
			});
			return n.push(c), O(n);
		}).then(() => {
			n = [];
			for (let r of s) if (r.beforeEnter) {
				if (fr(r.beforeEnter)) for (let i of r.beforeEnter) n.push(ds(i, e, t));
				else n.push(ds(r.beforeEnter, e, t));
			}
			return n.push(c), O(n);
		}).then(() => (e.matched.forEach((e) => e.enterCallbacks = {}), n = ps(s, "beforeRouteEnter", e, t, ee), n.push(c), O(n))).then(() => {
			n = [];
			for (let r of o.list()) n.push(ds(r, e, t));
			return n.push(c), O(n);
		}).catch((e) => yt(e, 8) ? e : Promise.reject(e));
	}
	function ne(e, t, n) {
		s.list().forEach((r) => ee(() => r(e, t, n)));
	}
	function re(e, t, n, r, a) {
		let o = v(e, t);
		if (o) return o;
		let s = t === Ea, l = no && (s || !n) && function(e) {
			let t = So(e, 0), n = bo[t];
			return delete bo[t], xo(), n;
		}(e.fullPath);
		n && (r || s ? i.replace(e.fullPath, a) : i.push(e.fullPath, a)), c.value = e, oe(e, t, l), D();
	}
	let C;
	function w() {
		C ||= i.listen((e, t, n) => {
			if (!ue.listening) return;
			let r = h(e), a = b(r, ue.currentRoute.value);
			if (a) {
				x(on(a, {
					replace: !0,
					force: !0
				}), r).catch(hr);
				return;
			}
			u = r;
			let o = c.value;
			no && n.delta && Co(o.fullPath, n.delta), te(r, o).catch((e) => yt(e, 12) ? e : yt(e, 2) ? (x(on(_(e.to), { force: !0 }), r).then((e) => {
				yt(e, 20) && !n.delta && n.type === "pop" && i.go(-1, !1);
			}).catch(hr), Promise.reject()) : (n.delta && i.go(-n.delta, !1), ae(e, r, o))).then((e) => {
				(e ||= re(r, o, !1)) && (n.delta && !yt(e, 8) ? i.go(-n.delta, !1) : n.type === "pop" && yt(e, 20) && i.go(-1, !1)), ne(r, o, e);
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
		return ie || (ie = !e, w(), T.list().forEach(([t, n]) => e ? n(e) : t()), T.reset()), e;
	}
	function oe(t, n, r) {
		let { scrollBehavior: i } = e;
		return !no || !i ? Promise.resolve() : gn().then(() => i(t, n, r || null)).then((e) => t === c.value && e && vo(e)).catch((e) => t === c.value && ae(e, t, n));
	}
	let se = (e) => i.go(e), ce, le = /* @__PURE__ */ new Set(), ue = {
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
			return y(on(_(e), { replace: !0 }));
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
			e.vapor || (e.component("RouterLink", io), e.component("RouterView", mo)), e.config.globalProperties.$router = ue, Object.defineProperty(e.config.globalProperties, "$route", {
				enumerable: !0,
				get: () => H(c)
			}), no && !ce && c.value === Ea && (ce = !0, y(i.location).catch((e) => {})), e.provide(g, ue), e.provide(Te, eo(c)), e.provide(p, c);
			let t = e.unmount;
			le.add(e), e.unmount = function() {
				le.delete(e), le.size < 1 && (u = Ea, C && C(), C = null, c.value = Ea, ce = !1, ie = !1), t();
			};
		}
	};
	function O(e) {
		return e.reduce((e, t) => e.then(() => ee(t)), Promise.resolve());
	}
	return ue;
}({
	history: function(e) {
		return (e = location.host ? e || location.pathname + location.search : "").includes("#") || (e += "#"), ns(e);
	}(),
	routes: $l
});
// src/main.js
document.addEventListener("DOMContentLoaded", () => {
	let e = ne(t1);
	e.use(li()), e.use(Du), e.use(s, { themes: { tooltip: { delay: {
		show: 100,
		hide: 0
	} } } }), e.mount(".app-rechnungswerk");
});
