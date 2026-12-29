import { $ as e, $n as t, $t as n, An as r, At as i, B as a, Bn as o, Bt as s, C as c, Cn as l, Ct as u, D as d, Dn as f, Dt as p, E as m, En as h, Et as g, F as _, Fn as v, Ft as y, G as b, Gn as x, Gt as S, H as ee, Hn as te, Ht as ne, I as C, In as w, J as T, Jn as E, Jt as re, K as ie, Kn as ae, Kt as D, L as oe, Ln as se, Lt as ce, Mn as le, Mt as O, N as ue, Nn as de, Nt as fe, O as pe, On as me, Ot as he, P as ge, Pn as _e, Q as k, Qt as A, R as ve, Rn as j, Rt as ye, S as be, Sn as xe, St as Se, T as Ce, Tn as we, Tt as Te, U as M, Un as Ee, Ut as et, V as tt, Vn as nt, Vt as rt, W as N, Wn as it, Wt as at, X as ot, Xn as st, Xt as P, Y as ct, Yn as lt, Yt as F, Z as ut, Zn as I, Zt as dt, _ as ft, _n as pt, _t as mt, a as ht, an as L, ar as gt, at as _t, bn as vt, bt as yt, cn as R, ct as bt, dn as xt, dt as St, en as z, et as Ct, f as wt, fn as Tt, ft as Et, g as en, gn as tn, gt as nn, h as rn, hn as an, ht as on, i as sn, in as B, ir as cn, it as ln, jt as un, k as dn, kt as fn, ln as pn, lt as mn, m as hn, mn as gn, mt as _n, n as vn, nn as V, nr as H, nt as yn, o as bn, on as U, or as W, ot as xn, p as Sn, pn as G, pt as Cn, q as wn, qn as Tn, qt as En, r as er, rn as tr, rr as K, rt as nr, s as rr, sn as ir, st as ar, t as or, tn as q, tr as sr, tt as cr, un as lr, ut as J, v as ur, vn as dr, vt as fr, w as pr, wn as mr, wt as hr, xn as Y, xt as gr, y as _r, yn as vr, yt as yr, z as br, zn as X, zt as xr } from "./NcSelect-CuSDYClI.chunk.mjs";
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
	let e = o(!0), t = e.run(() => E({})), n = [], r = [], i = x({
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
		if (Er(i) && Er(r) && Object.hasOwn(e, n) && !Ee(r) && !te(r)) {
			e[n] = gi(i, r);
			let t = I(e)[n];
			Ee(t) && it(t) && sr(t);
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
	return !!(Ee(e) && e.effect);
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
	}, x = Tn(b);
	r._s.set(e, x);
	let S = (r._a && r._a.runWithContext || pi)(() => r._e.run(() => (s = o()).run(() => t({ action: y }))));
	for (let t in S) {
		let n = S[t];
		Ee(n) && !bi(n) || te(n) ? a || (h && vi(n) && (Ee(n) ? n.value = h[t] : (n instanceof Set || n instanceof Map ? n.clear() : Array.isArray(n) && (n.length = 0), gi(n, h[t]))), r.state.value[e][t] = n) : typeof n == "function" && (S[t] = y(n, t), c.actions[t] = n);
	}
	return yi(x, S), yi(I(x), S), Object.defineProperty(x, "$state", {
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
		let r = bt(), a = E(!1), o = E(), s = A(() => o.value === "navigation" ? dc : uc);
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
		}, [(Y(), z(dt, { to: "#skip-actions" }, [n("div", fc, [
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
		let t = e, r, a = xt(cc, () => v("NcAppNavigation is not mounted inside NcContent, this is probably an error."), !1), o = _e("appNavigationContainer"), s = bt(), c = E(!s.value), l = A(() => s.value && c.value);
		se(() => {
			!t.ariaLabel && !t.ariaLabelledby && v("NcAppNavigation requires either `ariaLabel` or `ariaLabelledby` to be set for accessibility.");
		}), w(s, (e) => {
			c.value = !e, i("navigation-toggled", { open: c.value });
		}), w(l, () => {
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
			a(!1), O("toggle-navigation", d), r.deactivate();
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
			onKeydown: re(p, ["esc"])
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
		onKeydown: t[2] ||= re(F((...e) => o.cancel && o.cancel(...e), [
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
			isMobile: bt(),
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
	}, [(Y(), z(f(o.isRouterLink ? "router-link" : "NcVNodes"), cn(R({ ...o.isRouterLink && {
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
				onKeydown: t[3] ||= re(F((...e) => o.handleTab && o.handleTab(...e), ["exact"]), ["tab"])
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
		let n = t, i = e, a = r(), o = de(), s = E([]), c = A(() => s.value.reduce((e, t) => (e[~~t.id] = t) && e, {})), l = A(() => s.value.length), u = E(null), d = E(!1), p = E({
			mouseDown: !1,
			dragging: !1,
			activeSplitter: null,
			cursorOffset: 0
		}), m = E({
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
				T(ne(e)), ye("resize", { event: e }, !0);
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
			re(Math.min(Math.max(o + a * i.keyboardStep, 0), 100)), ye("resize", { event: e }, !0), ye("resized", { event: e }, !0), p.value.activeSplitter = null;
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
		}, C = (e) => {
			e = e[i.horizontal ? "y" : "x"];
			let t = u.value[i.horizontal ? "clientHeight" : "clientWidth"];
			return i.rtl && !i.horizontal && (e = t - e), e * 100 / t;
		}, T = (e) => {
			re(C(e));
		}, re = (e) => {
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
		}, O = (e) => {
			e.onmousedown = null, e.onclick = null, e.ondblclick = null, e.onkeydown = null, e.remove();
		}, ue = () => {
			let e = Array.from(u.value?.children || []);
			for (let t of e) t.className.includes("splitpanes__splitter") && O(t);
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
				ue(), ge({ addedPane: s.value[t] }), ye("pane-add", { pane: s.value[t] }), pe = !1;
			}));
		}, he = (e) => {
			let t = s.value.findIndex((t) => t.id === e);
			s.value[t].el = null;
			let n = s.value.splice(t, 1)[0];
			s.value.forEach((e, t) => e.index = t), gn(() => {
				ue(), ye("pane-remove", { pane: n }), ge({ removedPane: {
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
			ce(), ue(), ge(), ye("ready"), d.value = !0;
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
		let t = e, n = xt("requestUpdate"), r = xt("onPaneAdd"), i = xt("horizontal"), a = xt("onPaneRemove"), o = xt("onPaneClick"), s = ir()?.uid, c = xt("indexedPanes"), l = A(() => c.value[s]), u = E(null), d = A(() => {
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
		let t = bt();
		w(t, n), vr(() => {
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
}, mu = ue("nextcloud").persist().build(), hu = ye().theming?.name ?? "Nextcloud", gu = /* @__PURE__ */ St(/* @__PURE__ */ U({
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
		let r = le(e, "showDetails"), a = t, o = cu(), s = lu(), l = bt(), u = c(), d = pr(() => e.disableSwipe ? void 0 : u.value, { onSwipeEnd(e, t) {
			Math.abs(d.lengthX.value) > 70 && (d.coordsStart.x < 150 && t === "right" ? i("toggle-navigation", { open: !0 }) : d.coordsStart.x < 450 && t === "left" && i("toggle-navigation", { open: !1 }));
		} }), f = E(), p = A(() => e.paneConfigKey === "" ? `pane-list-size-${o}` : `pane-list-size-${e.paneConfigKey}`), m = A(() => ({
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
		}, a = E(!1), o = E([]), s = E(!1), c = y("rechnungswerk", "Was ist neu in RechnungsWerk");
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
			onKeydown: t[0] ||= re((e) => H(Em)(e, u), ["esc"]),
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
		let t = eh().source, n = E(null);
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
				case "success": return N;
				case "info": return T;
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
		let t = e, r = E(null), i = E(!1), a = E(""), o = E(""), s = E(""), c = E(!1), u = E(""), d = E(null), f = A(() => r.value === null ? t.silent === !0 : !r.value.allowed && r.value.keys.length === 0), p = A(() => y("rechnungswerk", "DEIN_SCHLÜSSEL")), m = A(() => `claude mcp add --transport http rechnungswerk ${r.value?.url ?? ""} --header "Authorization: Bearer ${p.value}"`), h = A(() => JSON.stringify({ mcpServers: { rechnungswerk: {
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
					onKeydown: re(v, ["enter"])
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
	let e = E(null), t = E(!1);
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
		let t = S_(), r = A(() => t.info?.hasAccess ?? !1), i = C_(), a = A(() => t.info?.isAdmin ?? !1), o = E(null);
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
		let r = e, i = t, a = A(() => r.invoice?.billingKind === "partial"), o = E(""), s = E(""), c = E("");
		w([o, s], () => {
			c.value = "";
		}), w(() => r.invoice, (e) => {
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
	let e = E([]), t = E(!1);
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
	let e = E(null), t = E(!1), n = E(!1), r = A(() => {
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
		let t = hs(), r = a2(), i = w2(), a = E(""), o = A(() => !!i.settings?.imapHost), s = A(() => r.invoices.some((e) => !!e.datevStatus)), c = A(() => o.value || s.value), u = [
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
		], d = E("all"), p = (e) => e.paymentStatus === "unpaid" || e.paymentStatus === "overdue", m = A(() => {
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
		let te = (e) => e.paymentStatus === "paid" ? y("rechnungswerk", "Als unbezahlt markieren") : y("rechnungswerk", "Als bezahlt markieren"), ne = E(null), C = E(""), w = E(null);
		async function T(e) {
			if (ne.value) try {
				await r.markPaid(ne.value.id, e.date, e.received), ne.value = null;
			} catch (e) {
				C.value = e.message ?? y("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden");
			}
		}
		async function ie() {
			let e = w.value;
			w.value = null, e && await oe(e);
		}
		async function ae(e) {
			e.billingKind === "partial" ? e.paymentStatus === "paid" ? w.value = e : (C.value = "", ne.value = e) : await oe(e);
		}
		async function oe(e) {
			a.value = "";
			try {
				e.paymentStatus === "paid" ? await r.markUnpaid(e.id) : await r.markPaid(e.id);
			} catch (e) {
				a.value = e.message ?? y("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden");
			}
		}
		let se = E(null), ce = E("");
		function le() {
			se.value = null;
		}
		async function O(e) {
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
		let ue = {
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
		}, fe = (e) => ue[e] ?? xu, pe = (e) => e ? de[e] ?? null : null, me = {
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
								onKeyup: [re((t) => O(e), ["enter"]), re(le, ["esc"])]
							}, null, 40, r3), [[D, ce.value]]),
							L(H(J), {
								variant: "primary",
								"aria-label": H(y)("rechnungswerk", "Zahldatum speichern"),
								title: H(y)("rechnungswerk", "Zahldatum speichern"),
								onClick: F((t) => O(e), ["stop"])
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
					error: C.value,
					onClose: o[2] ||= (e) => ne.value = null,
					onConfirm: T
				}, null, 8, [
					"invoice",
					"today",
					"error"
				]),
				L(f1, {
					open: w.value !== null,
					name: H(y)("rechnungswerk", "Zahlung zurücknehmen"),
					message: H(y)("rechnungswerk", "Die Rechnung gilt danach wieder als offen, der erfasste Betrag wird entfernt."),
					confirmLabel: H(y)("rechnungswerk", "Zurücknehmen"),
					onClose: o[3] ||= (e) => w.value = null,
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
		let r = t, i = E([]), a = E(!1), o = null;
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
		let t = le(e, "modelValue"), n = E([]), r = A(() => {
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
	let e = E([]), t = E(!1);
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
		let r = t, i = ab(), a = E(""), o = E([]), s = E(!1);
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
		let r = e, i = t, a = E(""), o = E([]), s = E(!1), c = null, u = A(() => a.value.trim() === "" ? y("rechnungswerk", "Alle Produkte ({gesamt})", { gesamt: r.products.length }) : y("rechnungswerk", "{treffer} Treffer", { treffer: o.value.length }));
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
	let e = E({}), t = E(null), n = E({}), r = E({}), i = E({});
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
		let t = e, r = Ex(), i = E(null), a = A(() => r.attachmentsFor(t.kind, t.documentId)), o = A(() => r.pendingUploadsFor(t.kind, t.documentId)), s = A(() => r.errorsFor(t.kind, t.documentId)), c = A(() => r.isLoading(t.kind, t.documentId)), u = A(() => (r.limits?.extensions ?? []).map((e) => `.${e}`).join(","));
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
var p5 = f5("invoice", "{rechnungsnummer}"), m5 = { class: "send-modal" }, h5 = { class: "send-modal__hint" }, g5 = { class: "field" }, _5 = { class: "field" }, v5 = { class: "field" }, y5 = {
	key: 0,
	class: "attachments-block"
}, b5 = { class: "attachments-block__label" }, x5 = { class: "actions" }, S5 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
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
		let r = e, i = Ex(), a = A(() => r.kind === "quote"), o = A(() => a.value ? "quote" : "invoice"), s = A(() => r.invoice?.id ?? null), c = A(() => s.value === null ? 0 : i.attachmentsFor(o.value, s.value).length), l = A(() => s.value !== null && i.isUploading(o.value, s.value)), u = A(() => a.value ? y("rechnungswerk", "Angebot an Kunde senden") : y("rechnungswerk", "Rechnung an Kunde senden")), d = A(() => c.value === 1 ? a.value ? y("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu 1 weiterer Anhang.") : y("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu 1 weiterer Anhang.") : c.value > 1 ? a.value ? y("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : y("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : a.value ? y("rechnungswerk", "Das Angebot wird als PDF angehängt.") : y("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt.")), f = t, p = E(null), m = Tn({
			to: "",
			subject: "",
			body: ""
		}), h = A(() => /\S+@\S+\.\S+/.test(m.to.trim()) && m.subject.trim() !== "");
		w(() => r.open, (e) => {
			if (!e) return;
			let t = r.invoice;
			m.to = t?.recipientEmail ?? "", m.subject = f5(t?.invoiceType ?? (a.value ? "quote" : "invoice"), t?.number), m.body = r.defaultBody, gn(() => p.value?.focus());
		}, { immediate: !0 });
		function g() {
			h.value && f("send", {
				to: m.to.trim(),
				subject: m.subject.trim(),
				body: m.body
			});
		}
		return (t, r) => e.open ? (Y(), z(H(_r), {
			key: 0,
			name: u.value,
			onKeydown: r[4] ||= re((e) => H(Em)(e, () => t.$emit("close")), ["esc"]),
			onClose: r[5] ||= (e) => t.$emit("close")
		}, {
			default: j(() => [n("div", m5, [
				n("h2", null, W(u.value), 1),
				n("p", h5, W(d.value), 1),
				n("label", g5, [n("span", null, W(H(y)("rechnungswerk", "Empfänger-E-Mail")) + " *", 1), X(n("input", {
					ref_key: "toInput",
					ref: p,
					"onUpdate:modelValue": r[0] ||= (e) => m.to = e,
					class: "input",
					type: "email"
				}, null, 512), [[D, m.to]])]),
				n("label", _5, [n("span", null, W(H(y)("rechnungswerk", "Betreff")) + " *", 1), X(n("input", {
					"onUpdate:modelValue": r[1] ||= (e) => m.subject = e,
					class: "input",
					type: "text"
				}, null, 512), [[D, m.subject]])]),
				n("label", v5, [n("span", null, W(H(y)("rechnungswerk", "Nachricht")), 1), X(n("textarea", {
					"onUpdate:modelValue": r[2] ||= (e) => m.body = e,
					class: "input",
					rows: "6"
				}, null, 512), [[D, m.body]])]),
				s.value === null ? q("", !0) : (Y(), V("div", y5, [n("span", b5, W(H(y)("rechnungswerk", "Anhänge für den Kundenversand")), 1), L(l5, {
					kind: o.value,
					documentId: s.value
				}, null, 8, ["kind", "documentId"])])),
				n("div", x5, [L(H(J), { onClick: r[3] ||= (e) => t.$emit("close") }, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(H(J), {
					variant: "primary",
					disabled: e.saving || !h.value || l.value,
					onClick: g
				}, {
					icon: j(() => [L(b3, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Senden")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : q("", !0);
	}
}), [["__scopeId", "data-v-dc9c3951"]]), C5 = { class: "rw-form-row" }, w5 = { class: "rw-field" }, T5 = ["value", "disabled"], E5 = { value: "draft" }, e7 = { value: "commit" }, t7 = { value: "commit_send" }, n7 = { class: "rw-form-row" }, r7 = { class: "rw-field" }, i7 = ["value", "readonly"], a7 = { class: "rw-form-row" }, o7 = { class: "rw-field" }, s7 = ["value", "readonly"], c7 = { class: "rw-hint" }, l7 = { class: "rw-hint" }, u7 = /* @__PURE__ */ U({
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
			n("div", C5, [n("label", w5, [n("span", null, W(H(y)("rechnungswerk", "Zum Termin")), 1), n("select", {
				class: "rw-input",
				"data-test": "recurring-mode",
				value: e.mode,
				disabled: e.readonly,
				onChange: o[0] ||= (e) => function(e) {
					i("update:mode", e), e === "commit_send" && (r.mailSubject?.trim() || i("update:mailSubject", r.defaultSubject), r.mailBody?.trim() || i("update:mailBody", r.defaultBody));
				}(e.target.value)
			}, [
				n("option", E5, W(H(y)("rechnungswerk", "Nur Entwurf anlegen")), 1),
				n("option", e7, W(H(y)("rechnungswerk", "Rechnung festschreiben")), 1),
				n("option", t7, W(H(y)("rechnungswerk", "Rechnung festschreiben und an den Kunden senden")), 1)
			], 40, T5)])]),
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
				n("div", n7, [n("label", r7, [n("span", null, W(H(y)("rechnungswerk", "Betreff der E-Mail")), 1), n("input", {
					class: "rw-input",
					type: "text",
					maxlength: "255",
					"data-test": "recurring-mail-subject",
					value: e.mailSubject ?? "",
					readonly: e.readonly,
					onInput: o[1] ||= (e) => i("update:mailSubject", e.target.value)
				}, null, 40, i7)])]),
				n("div", a7, [n("label", o7, [n("span", null, W(H(y)("rechnungswerk", "Nachricht")), 1), n("textarea", {
					class: "rw-input",
					rows: "6",
					maxlength: "10000",
					"data-test": "recurring-mail-body",
					value: e.mailBody ?? "",
					readonly: e.readonly,
					onInput: o[2] ||= (e) => i("update:mailBody", e.target.value)
				}, null, 40, s7)])]),
				n("p", c7, W(H(y)("rechnungswerk", "Bei einem verknüpften Kunden geht die E-Mail an die Adresse, die am Termin im Kundenstamm steht.")), 1),
				n("p", l7, W(H(y)("rechnungswerk", "Platzhalter wie im Zeitplan, dazu {placeholder}. Bleibt ein Feld leer, gilt der Wortlaut des Versanddialogs.", { placeholder: "{rechnungsnummer}" })), 1)
			], 64)) : q("", !0)
		]));
	}
}), d7 = (e) => _m(`/mandates?customerId=${encodeURIComponent(String(e))}`), f7 = async (e, t = "") => {
	let n = (e) => {
		let n = new URLSearchParams({
			...e,
			status: "active",
			limit: "500"
		});
		return t.trim() !== "" && n.set("q", t.trim()), _m(`/mandates?${n.toString()}`);
	};
	return (await Promise.all([...e === null ? [] : [n({ customerId: String(e) })], n({ withoutCustomer: "1" })])).flat().filter((e) => e.status === "active");
}, p7 = (e) => vm(`/mandates/${e}/revoke`, {}), m7 = { class: "rw-payment-method" }, h7 = {
	key: 0,
	class: "rw-payment-method__frozen"
}, g7 = { class: "rw-payment-method__status" }, _7 = { class: "rw-form-row" }, v7 = { class: "rw-field" }, y7 = ["value"], b7 = ["value"], x7 = {
	key: 0,
	class: "rw-field"
}, S7 = ["value"], C7 = { value: "" }, w7 = ["value"], T7 = {
	key: 0,
	class: "rw-field rw-payment-method__search"
}, E7 = {
	key: 1,
	class: "rw-hint rw-payment-method__warn"
}, e9 = {
	key: 2,
	class: "rw-hint rw-payment-method__warn"
}, t9 = {
	key: 3,
	class: "rw-hint"
}, n9 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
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
		let r = e, i = t, a = E([]), o = E(!1), s = E(!1), c = E(""), u = E(!1), d = !1, f = 0, p, m = A(() => C_() || r.method === "sepa_dd" ? [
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
				t = await f7(r.customerId, c.value);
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
			return Y(), V("div", m7, [e.readonly ? (Y(), V("p", h7, [
				n("span", null, W(H(y)("rechnungswerk", "Zahlungsart")) + ": " + W(h(e.method)), 1),
				e.method === "sepa_dd" && e.directDebit ? (Y(), V(P, { key: 0 }, [r[4] ||= n("br", null, null, -1), B(" " + W(H(y)("rechnungswerk", "Mandat {reference}, Konto {iban}, Gläubiger-ID {creditor}", {
					reference: e.directDebit.mandateReference ?? "—",
					iban: e.directDebit.ibanMasked ?? "—",
					creditor: e.directDebit.creditorId ?? "—"
				})), 1)], 64)) : q("", !0),
				e.method === "sepa_dd" && e.directDebit?.status ? (Y(), V(P, { key: 1 }, [
					r[5] ||= n("br", null, null, -1),
					n("span", g7, W((d = e.directDebit.status) === "scheduled" ? y("rechnungswerk", "In einer offenen Sammeldatei eingeplant") : d === "submitted" ? y("rechnungswerk", "Bei der Bank eingereicht") : y("rechnungswerk", "Zurückgegeben (Rücklastschrift)")), 1),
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
				n("div", _7, [n("label", v7, [n("span", null, W(H(y)("rechnungswerk", "Zahlungsart")), 1), n("select", {
					class: "rw-input",
					value: e.method,
					onChange: r[1] ||= (e) => g(e.target.value)
				}, [(Y(!0), V(P, null, l(m.value, (e) => (Y(), V("option", {
					key: e,
					value: e
				}, W(h(e)), 9, b7))), 128))], 40, y7)]), e.method === "sepa_dd" ? (Y(), V("label", x7, [n("span", null, W(H(y)("rechnungswerk", "Mandat")), 1), n("select", {
					class: "rw-input",
					value: e.mandateId ?? "",
					onChange: r[2] ||= (e) => function(e) {
						i("update:mandateId", e === "" ? null : Number(e));
					}(e.target.value)
				}, [n("option", C7, W(H(y)("rechnungswerk", "— Mandat wählen —")), 1), (Y(!0), V(P, null, l(a.value, (e) => (Y(), V("option", {
					key: e.id,
					value: e.id
				}, W(function(e) {
					let t = e.scheme === "B2B" ? y("rechnungswerk", "Firmenlastschrift") : y("rechnungswerk", "Basislastschrift");
					return `${e.reference} · ${e.accountHolder} · ${e.ibanMasked} · ${t}`;
				}(e)), 9, w7))), 128))], 40, S7)])) : q("", !0)]),
				e.method === "sepa_dd" && (e.customerId === null || u.value || a.value.length >= H(500)) ? (Y(), V("label", T7, [n("span", null, W(H(y)("rechnungswerk", "Mandat suchen (Referenz oder Kontoinhaber)")), 1), X(n("input", {
					"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
					class: "rw-input",
					type: "search",
					maxlength: "70"
				}, null, 512), [[D, c.value]])])) : q("", !0),
				e.method === "sepa_dd" && s.value ? (Y(), V("p", E7, W(H(y)("rechnungswerk", "Die Mandate konnten nicht geladen werden. Die bisherige Auswahl bleibt erhalten.")), 1)) : e.method === "sepa_dd" && o.value && a.value.length === 0 ? (Y(), V("p", e9, W(H(y)("rechnungswerk", "Kein verwendbares Mandat für diesen Empfänger. Mandate kommen über die Schnittstelle herein.")), 1)) : q("", !0),
				e.method === "sepa_dd" ? (Y(), V("p", t9, W(H(y)("rechnungswerk", "Die Rechnung kündigt den Einzug an; eingezogen wird am Fälligkeitstag. Er muss mindestens {days} Tage nach dem Rechnungsdatum liegen.", { days: e.prenoticeDays })), 1)) : q("", !0)
			], 64))]);
		};
	}
}), [["__scopeId", "data-v-3131a6fc"]]), r9 = { class: "rw-field rw-return-field" }, i9 = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "DebitReturnDialog",
	props: {
		open: { type: Boolean },
		number: {},
		sequenceType: {}
	},
	emits: ["close", "confirm"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = E("");
		w(() => r.open, (e) => {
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
			default: j(() => [n("label", r9, [n("span", null, W(H(y)("rechnungswerk", "Grund (optional, z. B. Rückgabecode der Bank)")), 1), X(n("input", {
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
}), [["__scopeId", "data-v-c5195574"]]), a9 = (e = "") => _m("/direct-debits/due" + (e === "" ? "" : `?until=${encodeURIComponent(e)}`)), o9 = () => _m("/sepa-batches"), s9 = (e) => _m(`/sepa-batches/${e}`), c9 = (e, t) => vm("/sepa-batches", { data: {
	invoiceIds: e,
	scheme: t
} }), l9 = (e) => vm(`/sepa-batches/${e}/submit`, {}), u9 = (e) => vm(`/sepa-batches/${e}/discard`, {}), d9 = (e) => {
	let t = document.createElement("a");
	t.href = hm(`/sepa-batches/${e}/xml`), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, f9 = (e, t) => vm(`/invoices/${e}/debit-return`, { data: { reason: t.trim() === "" ? null : t.trim() } });
// src/utils/debitReturn.ts
async function p9(e, t, n) {
	let r = await f9(e, n), i = t ?? `#${e}`;
	return r.cancelled ? y("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist storniert; ein erfasster Zahlungseingang bleibt stehen.", { number: i }) : r.paymentCleared ? y("rechnungswerk", "Rücklastschrift für {number} erfasst; der Zahlungseingang ist zurückgenommen. Die Rechnung ist wieder fällig.", { number: i }) : y("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist wieder fällig.", { number: i });
}
// src/utils/sendNotice.ts
function m9(e, t, n) {
	return e ? n === 1 ? y("rechnungswerk", "Angebot mit 1 Anhang an {to} gesendet.", { to: t }) : n > 1 ? y("rechnungswerk", "Angebot mit {count} Anhängen an {to} gesendet.", {
		to: t,
		count: n
	}) : y("rechnungswerk", "Angebot an {to} gesendet.", { to: t }) : n === 1 ? y("rechnungswerk", "Rechnung mit 1 Anhang an {to} gesendet.", { to: t }) : n > 1 ? y("rechnungswerk", "Rechnung mit {count} Anhängen an {to} gesendet.", {
		to: t,
		count: n
	}) : y("rechnungswerk", "Rechnung an {to} gesendet.", { to: t });
}
var h9 = /* @__PURE__ */ new Set([
	"",
	"send_failed",
	"unknown"
]);
function g9(e, t = Date.now()) {
	return e.status !== "committed" || e.invoiceType === "quote" || !e.hasUploadMail ? !1 : e.datevStatus === "sending" ? function(e, t) {
		let n = e ? Date.parse(e) : NaN;
		return Number.isNaN(n) || t - n > 12e5;
	}(e.datevStatusAt ?? null, t) : h9.has(e.datevStatus ?? "");
}
// src/api/audit.ts
var _9 = (e, t) => _m(`/audit/documents/${e}?type=${encodeURIComponent(t)}`), v9 = (e, t, n) => _m(`/audit?number=${encodeURIComponent(e)}&limit=${t}&offset=${n}`);
// src/utils/auditLabels.ts
function y9(e) {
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
function b9(e) {
	let t = e.userDisplayName ?? y("rechnungswerk", "System");
	if (e.apiKeyId === null) return t;
	let n = e.apiKeyName ?? `#${e.apiKeyId}`;
	return y("rechnungswerk", "{person} über API-Schlüssel „{key}“", {
		person: t,
		key: n
	}, void 0, { escape: !1 });
}
function x9(e) {
	return e.documentNumber ? e.documentNumber : e.documentType === "recurring" ? y("rechnungswerk", "Serie {id}", { id: e.documentId }) : e.documentType === "recurring_template" ? y("rechnungswerk", "Serienvorlage {id}", { id: e.documentId }) : e.documentType === "order" ? y("rechnungswerk", "Auftrag {id}", { id: e.documentId }) : e.documentType === "quote" ? y("rechnungswerk", "Angebotsentwurf {id}", { id: e.documentId }) : y("rechnungswerk", "Rechnungsentwurf {id}", { id: e.documentId });
}
function S9(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(fe(), {
		dateStyle: "short",
		timeStyle: "short"
	});
}
// src/components/AuditTrail.vue?vue&type=script&setup=true&lang.ts
var C9 = { class: "rw-audit-trail" }, w9 = {
	key: 1,
	class: "rw-hint"
}, T9 = {
	key: 2,
	class: "rw-audit-trail__list"
}, E9 = { class: "rw-audit-trail__time" }, eS = { class: "rw-audit-trail__action" }, tS = { class: "rw-muted" }, nS = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "AuditTrail",
	props: {
		documentId: {},
		documentType: {},
		refreshKey: {}
	},
	setup(e) {
		let t = e, r = E([]), i = E(!1), a = E(""), o = 0;
		return w(() => [
			t.documentId,
			t.documentType,
			t.refreshKey
		], async function() {
			let e = ++o;
			a.value = "";
			try {
				let n = await _9(t.documentId, t.documentType);
				e === o && (r.value = n);
			} catch {
				e === o && (a.value = y("rechnungswerk", "Der Verlauf konnte nicht geladen werden."));
			} finally {
				e === o && (i.value = !0);
			}
		}, { immediate: !0 }), (e, t) => (Y(), V("div", C9, [a.value ? (Y(), z(H(Q), {
			key: 0,
			type: "error",
			text: a.value
		}, null, 8, ["text"])) : i.value && r.value.length === 0 ? (Y(), V("p", w9, W(H(y)("rechnungswerk", "Noch keine Einträge. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1)) : (Y(), V("ul", T9, [(Y(!0), V(P, null, l(r.value, (e) => (Y(), V("li", {
			key: e.id,
			class: "rw-audit-trail__item"
		}, [
			n("span", E9, W(H(S9)(e.createdAt)), 1),
			n("span", eS, W(H(y9)(e.action)), 1),
			n("span", tS, W(H(b9)(e)), 1)
		]))), 128))]))]));
	}
}), [["__scopeId", "data-v-841678e1"]]), rS = () => _m("/quotes"), iS = (e) => _m(`/quotes/${e}`), aS = (e) => vm("/quotes", { data: e }), oS = (e, t) => ym(`/quotes/${e}`, { data: t }), sS = (e) => xm(`/quotes/${e}`), cS = (e) => vm(`/quotes/${e}/commit`, {}), lS = (e) => vm(`/quotes/${e}/accept`, {}), uS = (e) => vm(`/quotes/${e}/reject`, {}), dS = (e) => vm(`/quotes/${e}/convert`, {}), fS = (e) => vm(`/quotes/${e}/revise`, {}), pS = (e) => hm(`/quotes/${e}/pdf`), mS = (e) => hm(`/quotes/${e}/preview`) + "?t=" + Date.now(), hS = (e) => {
	let t = document.createElement("a");
	t.href = pS(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, gS = (e, t) => vm(`/quotes/${e}/send`, t), _S = Ci("quote", () => {
	let e = E([]), t = E(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await rS();
		} finally {
			t.value = !1;
		}
	}
	return {
		quotes: e,
		loading: t,
		fetchAll: n,
		get: (e) => iS(e),
		create: async function(e) {
			let t = await aS(e);
			return await n(), t;
		},
		update: async function(e, t) {
			let r = await oS(e, t);
			return await n(), r;
		},
		remove: async function(t) {
			await sS(t), e.value = e.value.filter((e) => e.id !== t);
		},
		commit: async function(e) {
			let t = await cS(e);
			return await n(), t;
		},
		accept: async function(e) {
			let t = await lS(e);
			return await n(), t;
		},
		reject: async function(e) {
			let t = await uS(e);
			return await n(), t;
		},
		convert: async function(e) {
			let t = await dS(e);
			return await n(), t;
		},
		revise: async function(e) {
			let t = await fS(e);
			return await n(), t;
		}
	};
}), vS = (e = {}) => {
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
}, yS = (e) => _m(`/recurring/${e}`), bS = (e, t) => vm("/recurring", { data: e }, t ? { headers: { "Idempotency-Key": t } } : void 0), xS = (e, t) => ym(`/recurring/${e}`, { data: t }), SS = (e) => xm(`/recurring/${e}`), CS = (e) => vm(`/recurring/${e}/pause`, {}), wS = (e, t) => vm(`/recurring/${e}/resume`, { data: { catchUp: t } }), TS = (e) => vm(`/recurring/${e}/end`, {}), ES = (e) => _m(`/recurring/${e}/preview`), eC = (e, t = {}) => {
	let n = new URLSearchParams();
	for (let e of ["limit", "offset"]) {
		let r = t[e];
		r != null && n.set(e, String(r));
	}
	return _m(`/recurring/${e}/runs${n.size > 0 ? `?${n.toString()}` : ""}`);
}, tC = Ci("recurring", () => {
	let e = E([]), t = E(!1);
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
					let e = await vS({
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
		get: (e) => yS(e),
		create: async function(e) {
			let t = await bS(e);
			return n(t), t;
		},
		update: async function(e, t) {
			let r = await xS(e, t);
			return n(r), r;
		},
		remove: async function(t) {
			await SS(t), e.value = e.value.filter((e) => e.id !== t);
		},
		pause: async function(e) {
			let t = await CS(e);
			return n(t), t;
		},
		resume: async function(e, t) {
			let r = await wS(e, t);
			return n(r), r;
		},
		end: async function(e) {
			let t = await TS(e);
			return n(t), t;
		},
		preview: (e) => ES(e),
		runs: (e, t = {}) => eC(e, t)
	};
}), nC = () => _m("/products"), rC = (e) => vm("/products", { data: e }), iC = (e, t) => ym(`/products/${e}`, { data: t }), aC = (e) => xm(`/products/${e}`), oC = Ci("product", () => {
	let e = E([]), t = E(!1);
	return {
		products: e,
		loading: t,
		fetchAll: async function() {
			t.value = !0;
			try {
				e.value = await nC();
			} finally {
				t.value = !1;
			}
		},
		create: async function(t) {
			let n = await rC(t);
			return e.value.push(n), e.value.sort((e, t) => e.name.localeCompare(t.name)), n;
		},
		update: async function(t, n) {
			let r = await iC(t, n), i = e.value.findIndex((e) => e.id === t);
			return i >= 0 && (e.value[i] = r), e.value.sort((e, t) => e.name.localeCompare(t.name)), r;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await aC(t);
			} catch (t) {
				throw r && n >= 0 && e.value.splice(n, 0, r), t;
			}
		}
	};
}), sC = () => _m("/text-snippets"), cC = (e) => vm("/text-snippets", { data: e }), lC = (e, t) => ym(`/text-snippets/${e}`, { data: t }), uC = (e) => xm(`/text-snippets/${e}`);
// src/stores/textSnippetStore.ts
function dC(e) {
	e.sort((e, t) => e.docType.localeCompare(t.docType) || e.slot.localeCompare(t.slot) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
}
var fC = Ci("textSnippet", () => {
	let e = E([]), t = E(!1), n = E(!1);
	async function r() {
		t.value = !0;
		try {
			e.value = await sC(), n.value = !0;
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
			let n = await cC(t);
			return e.value.push(n), i(n), dC(e.value), n;
		},
		update: async function(t, n) {
			let r = await lC(t, n), a = e.value.findIndex((e) => e.id === t);
			return a >= 0 && (e.value[a] = r), i(r), dC(e.value), r;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await uC(t);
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
}), pC = () => _m("/orders"), mC = (e) => _m(`/orders/${e}`), hC = (e) => vm("/orders", { data: e }), gC = (e, t) => ym(`/orders/${e}`, { data: t }), _C = (e) => xm(`/orders/${e}`), vC = (e) => vm(`/orders/${e}/final`, {}), yC = (e, t) => vm(`/orders/${e}/advances`, { data: t }), bC = () => _m("/me/contact"), xC = (e) => bm("/me/contact", { data: e });
// src/utils/recurring.ts
function SC(e, t, n, r = null, i = !1) {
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
function CC(e) {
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
function wC(e) {
	return e ? new Intl.DateTimeFormat(fe(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		timeZone: "UTC"
	}).format(/* @__PURE__ */ new Date(e + "T00:00:00Z")) : "—";
}
function TC(e) {
	return new Intl.DateTimeFormat(fe(), {
		dateStyle: "short",
		timeStyle: "short"
	}).format(/* @__PURE__ */ new Date(e * 1e3));
}
// src/views/InvoiceEditorView.vue?vue&type=script&setup=true&lang.ts
var EC = { class: "rw-view rw-view--narrow" }, ew = { class: "rw-editor-head" }, tw = {
	key: 0,
	class: "rw-status-group"
}, nw = { class: "rw-status-tag" }, rw = {
	key: 0,
	class: "rw-pill"
}, iw = {
	key: 1,
	class: "rw-pill"
}, aw = {
	key: 2,
	class: "rw-pill"
}, ow = ["title"], sw = {
	key: 12,
	class: "rw-section"
}, cw = {
	key: 0,
	class: "rw-form-row"
}, lw = { class: "rw-field" }, uw = ["readonly", "placeholder"], dw = { class: "rw-form-row" }, fw = {
	key: 0,
	class: "rw-field invoice-no"
}, pw = ["value"], mw = { class: "rw-field" }, hw = ["readonly"], gw = { class: "rw-field" }, _w = ["readonly"], vw = { class: "rw-hint" }, yw = ["open"], bw = { class: "rw-form-row" }, xw = { class: "rw-field" }, Sw = ["readonly"], Cw = { class: "rw-field" }, ww = ["readonly"], Tw = {
	key: 0,
	class: "rw-field"
}, Ew = ["readonly", "placeholder"], eT = {
	key: 1,
	class: "rw-field",
	"aria-hidden": "true"
}, tT = { class: "rw-form-row" }, nT = { class: "rw-field" }, rT = ["readonly"], iT = { class: "rw-field" }, aT = ["readonly"], oT = {
	key: 13,
	class: "rw-section rw-recurring-schedule"
}, sT = { class: "rw-form-row" }, cT = { class: "rw-field" }, lT = ["readonly"], uT = { class: "rw-form-row" }, dT = { class: "rw-field" }, fT = ["disabled"], pT = { value: 1 }, mT = { value: 3 }, hT = { value: 6 }, gT = { value: 12 }, _T = { class: "rw-field" }, vT = ["readonly", "disabled"], yT = { class: "rw-field" }, bT = ["readonly", "disabled"], xT = { class: "rw-form-row" }, ST = { class: "rw-field" }, CT = ["disabled"], wT = { value: "advance" }, TT = { value: "arrears" }, ET = { class: "rw-field" }, eE = ["disabled"], tE = { value: "calendar" }, nE = { value: "from_run" }, rE = { class: "rw-field" }, iE = ["disabled"], aE = { value: "none" }, oE = { value: "count" }, sE = { value: "date" }, cE = {
	key: 0,
	class: "rw-form-row"
}, lE = { class: "rw-field" }, uE = ["readonly"], dE = {
	key: 1,
	class: "rw-form-row"
}, fE = { class: "rw-field" }, pE = ["readonly"], mE = { class: "rw-hint" }, hE = {
	key: 3,
	class: "rw-recurring-preview"
}, gE = {
	key: 4,
	class: "rw-hint"
}, _E = {
	key: 14,
	class: "rw-section"
}, vE = {
	key: 15,
	class: "rw-section"
}, yE = {
	key: 1,
	class: "rw-hint"
}, bE = {
	key: 2,
	class: "rw-table-wrap"
}, xE = { class: "rw-table" }, SE = { class: "num" }, CE = { "data-test": "recurring-run-status" }, wE = { key: 1 }, TE = { class: "num" }, EE = { class: "rw-section" }, eD = {
	key: 0,
	class: "rw-form-row"
}, tD = { class: "rw-field" }, nD = { class: "rw-hint" }, rD = { class: "rw-form-row" }, iD = { class: "rw-field" }, aD = ["readonly"], oD = ["value"], sD = { class: "rw-field" }, cD = ["readonly"], lD = { class: "rw-form-row" }, uD = { class: "rw-field" }, dD = ["readonly"], fD = { class: "rw-hint" }, pD = { class: "rw-form-row" }, mD = { class: "rw-field" }, hD = ["readonly"], gD = { class: "rw-field rw-field--narrow" }, _D = ["readonly"], vD = { class: "rw-field" }, yD = ["readonly"], bD = { class: "rw-field rw-field--country" }, xD = { class: "rw-form-row" }, SD = { class: "rw-field" }, CD = ["readonly"], wD = { class: "rw-field" }, TD = ["readonly"], ED = { class: "rw-field" }, eO = ["readonly"], tO = { class: "rw-form-row" }, nO = { class: "rw-field" }, rO = ["readonly"], iO = { class: "rw-field" }, aO = ["readonly"], oO = { class: "rw-section" }, sO = { class: "rw-form-row" }, cO = { class: "rw-field" }, lO = ["readonly"], uO = { class: "rw-field" }, dO = ["readonly"], fO = { class: "rw-field" }, pO = ["readonly"], mO = { class: "rw-hint" }, hO = { class: "rw-section" }, gO = { class: "rw-section-head" }, _O = { class: "rw-field" }, vO = ["readonly", "placeholder"], yO = { class: "rw-section" }, bO = {
	key: 16,
	class: "rw-section",
	"data-test": "deductions"
}, xO = { class: "rw-hint" }, SO = {
	key: 0,
	class: "rw-table-wrap"
}, CO = { class: "rw-table" }, wO = {
	key: 0,
	class: "num"
}, TO = { class: "num" }, EO = {
	key: 0,
	class: "num"
}, ek = { class: "num" }, tk = { class: "rw-section" }, nk = { class: "rw-taxsums" }, rk = { class: "rw-taxsums__fields" }, ik = { class: "rw-form-row" }, ak = { class: "rw-field" }, ok = ["disabled"], sk = { value: "" }, ck = { value: "reverse_charge" }, lk = { value: "intra_community" }, uk = { value: "export" }, dk = { value: "exempt_domestic" }, fk = {
	key: 0,
	class: "rw-form-row"
}, pk = { class: "rw-field" }, mk = ["disabled"], hk = {
	key: 2,
	class: "rw-form-row"
}, gk = { class: "rw-field" }, _k = ["readonly", "placeholder"], vk = { class: "rw-totals" }, yk = { class: "rw-kpi-card" }, bk = { class: "rw-kpi-row" }, xk = {
	key: 0,
	class: "rw-kpi-row"
}, Sk = {
	key: 1,
	class: "rw-kpi-row rw-kpi-row--muted"
}, Ck = { class: "rw-kpi-row rw-kpi-row--grand" }, wk = {
	key: 17,
	class: "rw-section"
}, Tk = { class: "rw-form-row" }, Ek = { class: "rw-field payterm-days" }, eA = ["readonly"], tA = {
	key: 0,
	class: "rw-field"
}, nA = ["value"], rA = {
	key: 1,
	class: "rw-field"
}, iA = ["readonly", "placeholder"], aA = {
	key: 18,
	class: "rw-section"
}, oA = { class: "rw-form-row" }, sA = { class: "rw-field payterm-days" }, cA = ["readonly"], lA = { class: "rw-field rw-checkbox-field" }, uA = { class: "rw-checkbox-row" }, dA = ["disabled"], fA = { class: "rw-hint" }, pA = { class: "rw-section" }, mA = { class: "rw-section-head" }, hA = { class: "rw-field" }, gA = ["readonly", "placeholder"], _A = {
	key: 19,
	class: "rw-section"
}, vA = [
	"onUpdate:modelValue",
	"readonly",
	"aria-label"
], yA = { class: "rw-hint" }, bA = {
	key: 20,
	class: "rw-section"
}, xA = { class: "rw-hint" }, SA = {
	key: 2,
	class: "rw-hint"
}, CA = {
	key: 21,
	class: "rw-section"
}, wA = { class: "rw-action-bar" }, TA = { class: "rw-field rw-order-title" }, EA = { class: "rw-resume-choice" }, ej = ["src", "title"], tj = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "InvoiceEditorView",
	props: { id: {} },
	setup(e) {
		let t = e, r = gs(), i = hs(), a = a2(), o = _S(), s = tC(), c = oC(), u = w2(), d = fC(), p = A(() => typeof r.name == "string" && r.name.startsWith("quote")), g = A(() => typeof r.name == "string" && r.name.startsWith("recurring")), _ = A(() => typeof r.name == "string" && r.name.startsWith("order")), v = A(() => p.value ? o : a), b = A(() => p.value ? "quote" : "invoice"), x = A(() => d.forSlot(b.value, "opening")), ee = A(() => d.forSlot(b.value, "closing")), te = A(() => _.value ? "orders" : g.value ? "recurring" : p.value ? "quotes" : "invoices"), ne = A(() => g.value ? "recurring-detail" : p.value ? "quote-detail" : "invoice-detail"), C = E(null), T = E(null), re = E([]), ie = E([]), ae = E(!1), oe = E([]), se = E(null), ce = E(""), le = () => ({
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
		}), O = Tn(le()), ue = E(!1), de = E(0);
		w(C, () => {
			de.value++;
		});
		let fe = A(() => C.value?.billingKind === "partial"), pe = A(() => !g.value && C.value?.billingKind === "final"), me = A(() => fe.value || pe.value), he = A(() => pe.value ? C.value?.items.filter((e) => e.advanceInvoiceId != null) ?? [] : []), _e = E([]), k = A(() => _.value || fe.value), ve = A(() => {
			let e = g.value ? null : C.value;
			return e !== null && (e.status !== "draft" || me.value || _.value && e.invoices?.some((e) => e.status !== "cancelled") === !0) ? e.smallBusiness === !0 : u.settings?.smallBusiness ?? !1;
		}), ye = E(""), be = E([bb()]), xe = E([]), Ce = E(""), Te = E(""), M = E(!1), Ee = E(!1), et = E(!1), tt = E(!1), nt = E(!1), rt = E(""), N = E(null), it = S_(), ot = E(!1), st = null, ct = null, lt = E(!1), F = E([]), ut = () => ({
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
		}), I = Tn(ut()), dt = [
			"reverse_charge",
			"intra_community",
			"export",
			"exempt_domestic"
		], ft = A(() => ve.value || dt.includes(I.specialTaxCase));
		w(() => I.specialTaxCase, (e) => {
			if (e === "exempt_domestic" && I.taxExemptionReason.trim() === "") {
				let e = (u.settings?.exemptDomesticReasonDefault ?? "").trim();
				e !== "" && (I.taxExemptionReason = e);
			}
		});
		let pt = A(() => {
			let e = Number.parseInt(String(I.paymentTermDays), 10);
			if (Number.isNaN(e)) return "";
			let t = (e) => /* @__PURE__ */ new Date(`${e}T12:00:00`);
			if (C.value?.dueDate) return t(C.value.dueDate).toLocaleDateString();
			let n = C.value?.issueDate ? t(C.value.issueDate) : /* @__PURE__ */ new Date();
			return n.setDate(n.getDate() + e), n.toLocaleDateString();
		}), mt = A(() => it.info?.canEdit === !0), ht = A(() => g.value && !T_()), gt = A(() => ie.value.length > 0), _t = A(() => _.value && !t.id && !E_()), yt = A(() => fe.value && C.value?.status === "draft" && !E_()), R = A(() => _.value ? !mt.value || _t.value : g.value ? !mt.value || ht.value || T.value?.status === "ended" : C.value !== null && C.value.status !== "draft"), bt = A(() => !R.value && I.paymentMethod === "sepa_dd" && F.value.includes("PAYMENT_TERM_BELOW_PRENOTICE")), St = {
			draft: T0,
			committed: Cf,
			cancelled: rv
		}, Ct = {
			pending: pv,
			confirmed: cv,
			unknown: vv,
			failed: rv,
			send_failed: Cv,
			sending: vv
		}, wt = (e) => St[e] ?? T0, Tt = (e) => Ct[e] ?? vv, Et = A(() => g.value && T.value ? {
			active: y("rechnungswerk", "Aktiv"),
			paused: y("rechnungswerk", "Angehalten"),
			ended: y("rechnungswerk", "Beendet")
		}[T.value.status] : C.value ? p.value && C.value.quoteStatus ? y("rechnungswerk", m2[C.value.quoteStatus] ?? C.value.status) : y("rechnungswerk", f2[C.value.status]) : ""), en = A(() => C.value ? y("rechnungswerk", p2[C.value.invoiceType]) : ""), tn = A(() => {
			let e = {
				pending: y("rechnungswerk", "DATEV: gesendet"),
				confirmed: y("rechnungswerk", "DATEV: bestätigt"),
				failed: y("rechnungswerk", "DATEV: abgelehnt"),
				unknown: y("rechnungswerk", "DATEV: Antwort prüfen"),
				send_failed: y("rechnungswerk", "DATEV: nicht gesendet"),
				sending: y("rechnungswerk", "DATEV: Versand unklar")
			}, t = C.value?.datevStatus;
			return t ? e[t] ?? "" : "";
		}), nn = E(Date.now()), rn = window.setInterval(() => {
			nn.value = Date.now();
		}, 3e4), an = A(() => C.value ? g9({
			status: C.value.status,
			invoiceType: C.value.invoiceType,
			datevStatus: C.value.datevStatus,
			datevStatusAt: C.value.datevStatusAt,
			hasUploadMail: !!(u.settings?.datevUploadMail ?? "").trim()
		}, nn.value) : !1), on = A(() => C.value ? C.value.relatedNumber ? y("rechnungswerk", "{type} zu Rechnung {number}", {
			type: en.value,
			number: C.value.relatedNumber
		}) : en.value : ""), sn = A(() => {
			let e = u.settings;
			return !p.value && !g.value && !_.value && !!e && !e.vatId?.trim() && !e.registerNumber?.trim();
		}), cn = A(() => !!u.settings?.datevAutoSend && !!u.settings.datevUploadMail), ln = A(() => {
			if (p.value) return y("rechnungswerk", "Das Angebot erhält seine endgültige Nummer und ist danach unveränderbar.");
			let e = y("rechnungswerk", "Die Rechnung erhält ihre endgültige Nummer und kann danach nur noch storniert werden.");
			return cn.value ? e + " " + y("rechnungswerk", "Sie wird automatisch an DATEV übergeben.") : e;
		});
		function un(e, t) {
			return [e.trim() === "" ? p.value ? "Guten Tag,\n\nanbei erhalten Sie unser Angebot als PDF." : "Guten Tag,\n\nanbei erhalten Sie Ihre Rechnung als E-Rechnung (ZUGFeRD-PDF)." : e.trim(), t.trim()].filter((e) => e !== "").join("\n\n");
		}
		let dn = A(() => un(C.value?.greeting ?? d.defaultContent(b.value, "opening"), C.value?.extraText ?? d.defaultContent(b.value, "closing"))), fn = E(null), pn = A(() => fn.value?.openFailure === "commit_failed" ? y("rechnungswerk", "Das automatische Festschreiben ist gescheitert. Schreibe die Rechnung von Hand fest; falls etwas fehlt, siehst du dabei den Grund.") : fn.value?.errorCode === "RECURRING_SEND_UNCLEAR" ? y("rechnungswerk", "Der automatische Versand brach ab. Ob die E-Mail hinausging, ist unklar. Bitte prüfe das, bevor du die Rechnung erneut sendest.") : y("rechnungswerk", "Diese Rechnung wurde nicht automatisch an den Kunden gesendet. Bitte sende sie von Hand.")), mn = A(() => _.value ? ye.value.trim() || y("rechnungswerk", "Neuer Auftrag") : g.value ? T.value?.name?.trim() || ce.value.trim() || y("rechnungswerk", "Neue Serie") : C.value ? C.value.number ?? y("rechnungswerk", "Entwurf") : p.value ? y("rechnungswerk", "Neues Angebot") : y("rechnungswerk", "Neue Rechnung")), hn = A(() => {
			if (I.roundingAdjustmentCents === "") return 0;
			let e = Number(I.roundingAdjustmentCents), t = Math.round(e * 100);
			return Number.isSafeInteger(t) ? t : 0;
		}), gn = A(() => Math.abs(hn.value) > 99), _n = A(() => wb([...be.value.map((e) => ({
			taxRateBp: e.taxRateBp,
			lineTotalCents: Cb(e.quantity, C1(e.priceInput))
		})), ...he.value], ft.value, hn.value)), yn = A(() => pe.value && C.value?.status === "draft" && (_n.value.subtotalCents < 0 || _n.value.totalCents < 0)), U = A(() => _n.value.subtotalCents >= 0 && _n.value.totalCents >= _n.value.roundingAdjustmentCents), xn = A(() => _n.value.taxBreakdown.reduce((e, t) => e + t.taxCents, 0)), Sn = 0;
		vr(async () => {
			let e = ++Sn;
			try {
				if (await Promise.all([
					c.fetchAll(),
					u.fetch(),
					d.ensureLoaded()
				]), e !== Sn) return;
				t.id ? await nr(Number(t.id), e) : await tr(e);
			} catch (e) {
				Ci(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}), w(() => [r.name, t.id], async ([, e]) => {
			let t = ++Sn;
			try {
				if (!e) G(), await tr(t);
				else {
					let n = g.value ? T.value?.id : C.value?.id, r = C.value !== null && (C.value.invoiceType === "quote" !== p.value || C.value.invoiceType === "order" !== _.value || g.value && C.value.invoiceType !== "recurring_template" || !g.value && C.value.invoiceType === "recurring_template");
					(n !== Number(e) || r) && (G(), await nr(Number(e), t));
				}
			} catch (e) {
				Ci(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function G() {
			_e.value = [], C.value = null, T.value = null, re.value = [], ae.value = !1, ie.value = [], oe.value = [], se.value = null, ce.value = "", ye.value = "", Object.assign(O, le()), ue.value = !1, ct = null, be.value = [bb()], xe.value = [], Ce.value = "", Te.value = "", tt.value = !1, nt.value = !1, rt.value = "", N.value = null, ot.value = !1, Object.assign(I, ut()), st = null, lt.value = !1, F.value = [], fn.value = null;
		}
		function Cn(e) {
			I.customerId = e.customerId ?? null, I.recipientName = e.recipientName ?? "", I.recipientEmail = e.recipientEmail ?? "", I.recipientAddressAddition = e.recipientAddressAddition ?? "", I.recipientAddress = e.recipientAddress ?? "", I.recipientPostalCode = e.recipientPostalCode ?? "", I.recipientCity = e.recipientCity ?? "", I.recipientCountry = e.recipientCountry ?? "DE", I.recipientVatId = e.recipientVatId ?? "", I.supplierNumber = e.supplierNumber ?? "", I.recipientCustomerNumber = e.recipientCustomerNumber ?? "", I.recipientContactId = e.recipientContactId ?? "", I.recipientContactPerson = e.recipientContactPerson ?? "", I.recipientPhone = e.recipientPhone ?? "", I.sellerContactPerson = e.sellerContactPerson ?? "", I.sellerContactPhone = e.sellerContactPhone ?? "", I.sellerContactEmail = e.sellerContactEmail ?? "", I.performancePeriodStart = e.performancePeriodStart ?? e.performanceDate ?? "", I.performancePeriodEnd = e.performancePeriodEnd ?? "", I.referenceNumber = e.referenceNumber ?? "", I.orderNumber = e.orderNumber ?? "", I.buyerReference = e.buyerReference ?? "", I.contractNumber = e.contractNumber ?? "", I.projectReference = e.projectReference ?? "", ot.value = [
				I.referenceNumber,
				I.orderNumber,
				p.value ? "" : I.buyerReference,
				I.contractNumber,
				I.projectReference
			].some((e) => e.trim() !== ""), xe.value = [...e.notes ?? []], I.specialTaxCase = e.specialTaxCase ?? "", I.taxExemptionReason = e.taxExemptionReason ?? "", I.greeting = e.greeting ?? "", I.extraText = e.extraText ?? "", I.paymentTermDays = e.paymentTermDays ?? "", I.paymentMethod = e.paymentMethod ?? "transfer", I.mandateId = e.mandateId ?? null, I.roundingAdjustmentCents = e.roundingAdjustmentCents ? (e.roundingAdjustmentCents / 100).toFixed(2) : "", I.discountTerms = e.discountTerms ?? "", I.validUntil = e.validUntil ?? "", ye.value = e.orderTitle ?? "", I.offerFreeform = e.offerFreeform ?? !1;
			let t = e.invoiceType === "cancellation" ? e.items : e.items.filter((e) => e.advanceInvoiceId == null);
			be.value = t.length > 0 ? t.map(xb) : [bb()];
		}
		function wn(e = "") {
			Object.assign(O, le(), {
				startDate: e,
				anchorDay: e ? Number(e.slice(-2)) : 1
			});
		}
		function En() {
			if (R.value || !/^\d{4}-\d{2}-\d{2}$/.test(O.startDate)) return;
			let [e, t, n] = O.startDate.split("-").map(Number), r = new Date(Date.UTC(e, t, 0)).getUTCDate();
			n !== Math.min(O.anchorDay, r) && (O.anchorDay = Math.min(n, r));
		}
		async function tr(e = Sn) {
			let t = u.settings;
			g.value && wn(t?.today ?? ""), I.greeting = d.defaultContent(b.value, "opening"), I.extraText = d.defaultContent(b.value, "closing"), I.paymentTermDays = p.value ? "" : t?.defaultPaymentTermDays ?? "";
			let n = null;
			if (g.value && typeof r.query.fromInvoiceId == "string") {
				let t = Number(r.query.fromInvoiceId);
				if (Number.isInteger(t) && t > 0) {
					if (n = await a.get(t), e !== Sn) return;
					se.value = t, Cn(n);
				}
			}
			if (!n) {
				let n = {
					person: "",
					phone: "",
					email: ""
				};
				try {
					n = await bC();
				} catch {}
				if (e !== Sn) return;
				I.sellerContactPerson = n.person || (t?.contactPerson ?? ""), I.sellerContactPhone = n.phone || (t?.contactPhone ?? ""), I.sellerContactEmail = n.email || (t?.contactEmail ?? "");
			}
			mr();
		}
		async function nr(e, t = Sn) {
			let n = null, r;
			if (g.value) {
				n = await s.get(e);
				let [i, a] = await Promise.all([s.preview(e), s.runs(e).catch(() => null)]);
				if (t !== Sn) return;
				r = n.template, re.value = i.periods ?? [], ie.value = a ?? [], ae.value = a === null, oe.value = n.unknownPlaceholders ?? [];
			} else r = _.value ? await mC(e) : await v.value.get(e), or(r, t);
			t === Sn && (_e.value = [], rr(r, t), T.value = n, C.value = r, se.value = null, n ? (ce.value = n.name, Object.assign(O, CC(n))) : (ce.value = "", Object.assign(O, le())), Cn(r), mr());
		}
		async function rr(e, t) {
			if (e.billingKind !== "final" || e.status !== "draft" || e.orderId == null) return;
			let n = await mC(e.orderId).catch(() => null);
			n !== null && t === Sn && (_e.value = n.invoices.filter((e) => e.billingKind === "partial" && (e.status === "draft" || e.status === "committed" && e.paymentStatus !== "paid")).map((e) => e.number ?? y("rechnungswerk", "(Entwurf)")));
		}
		function ir() {
			xe.value.push("");
		}
		let ar = 0;
		async function or(e, t) {
			if (!(p.value || e.recurringId == null)) try {
				let n = ++ar, r = await s.runs(e.recurringId);
				t === Sn && n === ar && (fn.value = r.find((t) => t.invoiceId === e.id && t.openFailure !== null) ?? null);
			} catch {}
		}
		async function sr(e) {
			try {
				let t = await s.runs(e);
				e === (T.value?.id ?? null) && (ie.value = t, ae.value = !1);
			} catch {}
		}
		function cr(e) {
			I.customerId = e.id, I.recipientName = e.name, I.recipientContactId = "", I.recipientEmail = e.email ?? "", I.recipientAddressAddition = e.addressAddition ?? "", I.recipientAddress = e.address ?? "", I.recipientPostalCode = e.postalCode ?? "", I.recipientCity = e.city ?? "", I.recipientCountry = e.country ?? "DE", I.recipientVatId = e.vatId ?? "", I.supplierNumber = e.supplierNumber ?? "", I.recipientCustomerNumber = e.customerNumber ?? "", I.recipientContactPerson = e.contactPerson ?? "", I.recipientPhone = e.phone ?? "", e.defaultPaymentTermDays != null && (I.paymentTermDays = e.defaultPaymentTermDays);
		}
		function lr(e) {
			I.customerId = null, I.recipientName = e.name, I.recipientEmail = e.email, e.phone && (I.recipientPhone = e.phone), I.recipientAddressAddition = "", I.supplierNumber = "", I.recipientCustomerNumber = "", I.recipientAddress = e.address, I.recipientPostalCode = e.postalCode, I.recipientCity = e.city, e.country && (I.recipientCountry = e.country);
		}
		function ur() {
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
				roundingAdjustmentCents: hn.value,
				notes: xe.value.map((e) => e.trim()).filter((e) => e !== ""),
				items: be.value.filter((e) => e.name.trim() !== "").map((e) => ({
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
			return p.value ? (r.validUntil = I.validUntil === "" ? null : I.validUntil, r.offerFreeform = I.offerFreeform, r.paymentTermDays = null, r.discountTerms = null) : (delete r.validUntil, delete r.offerFreeform), _.value && (r.orderTitle = ye.value.trim(), delete r.roundingAdjustmentCents, delete r.discountTerms), fe.value && (delete r.items, delete r.customerId, delete r.specialTaxCase, delete r.taxExemptionReason, delete r.roundingAdjustmentCents, delete r.discountTerms), pe.value && (delete r.customerId, delete r.specialTaxCase, delete r.taxExemptionReason), r;
		}
		let dr = null;
		function fr() {
			if (!g.value || O.startDate === "") return !1;
			let e = u.settings?.today;
			return !e || O.startDate >= e ? !1 : T.value === null || ct === null || O.intervalMonths !== ct.intervalMonths || O.anchorDay !== ct.anchorDay || O.startDate !== ct.startDate;
		}
		function pr() {
			return g.value ? SC(ur(), ce.value, O, se.value, ue.value) : ur();
		}
		function mr(e = JSON.stringify(pr())) {
			st = e, ct = { ...O }, lt.value = !0;
		}
		function hr() {
			return !R.value && st !== null && JSON.stringify(pr()) !== st;
		}
		function gr(e) {
			return !hr() || (dr = e.fullPath, N.value = "leave", !1);
		}
		function _r(e) {
			N.value = null;
			let t = dr;
			dr = null, e && t !== null && (st = null, i.push(t));
		}
		(function(e) {
			us(xt(Se, {}), "leaveGuards", e);
		})(gr), function(e) {
			us(xt(Se, {}), "updateGuards", e);
		}(gr);
		function yr(e) {
			hr() && e.preventDefault();
		}
		vr(() => window.addEventListener("beforeunload", yr)), vt(() => {
			window.removeEventListener("beforeunload", yr), window.clearInterval(rn);
		});
		async function br(e = !1) {
			if (ht.value || _t.value) return null;
			if (g.value && !e && fr()) return ue.value = !1, N.value = "catchUp", null;
			Ce.value = "", M.value = !0;
			try {
				if (g.value) {
					let e = SC(ur(), ce.value, O, se.value, ue.value), t = T.value === null, n = t ? await s.create(e) : await s.update(T.value.id, e);
					return T.value = n, C.value = n.template, ce.value = n.name, Object.assign(O, CC(n)), re.value = n.preview?.periods ?? [], oe.value = n.unknownPlaceholders ?? [], F.value = n.warnings ?? [], se.value = null, sr(n.id), mr(JSON.stringify(SC(ur(), n.name, O, null, ue.value))), t && i.replace({
						name: "recurring-detail",
						params: { id: String(n.id) }
					}), n;
				}
				let e = ur();
				if (_.value) {
					let n = t.id ? await gC(Number(t.id), e) : await hC(e);
					return st = null, i.push({
						name: "order-detail",
						params: { id: String(n.id) }
					}), n;
				}
				let n = !C.value, r = C.value ? await v.value.update(C.value.id, e) : await v.value.create(e);
				return C.value = r, F.value = r.warnings ?? [], mr(JSON.stringify(e)), n && i.replace({
					name: ne.value,
					params: { id: String(r.id) }
				}), r;
			} catch (e) {
				return Ci(e, y("rechnungswerk", "Speichern fehlgeschlagen")), null;
			} finally {
				M.value = !1;
			}
		}
		async function xr() {
			let e = await br();
			e && (rt.value = p.value ? mS(e.id) : t2(e.id), nt.value = !0);
		}
		function Sr(e) {
			e || (nt.value = !1, rt.value = "");
		}
		function Cr() {
			N.value = "finalize";
		}
		function wr() {
			N.value = "delete";
		}
		function Tr() {
			N.value = "cancel";
		}
		function Er() {
			N.value = "convert";
		}
		function ei() {
			N.value = "revise";
		}
		function ti() {
			N.value = null, ue.value = !1;
		}
		async function ni() {
			N.value = null, await br(!0);
		}
		let ri = A(() => p.value && C.value?.status === "committed" && !["converted", "superseded"].includes(C.value?.quoteStatus ?? "")), ii = A(() => p.value && C.value?.status === "committed" && [
			"open",
			"expired",
			"accepted"
		].includes(C.value?.quoteStatus ?? "")), ai = A(() => p.value && C.value?.status === "committed" && ["open", "expired"].includes(C.value?.quoteStatus ?? ""));
		function oi() {
			C.value && i.push({
				name: "einvoice-check",
				query: { invoice: String(C.value.id) }
			});
		}
		function si() {
			C.value && (p.value ? hS(C.value.id) : n2(C.value.id));
		}
		function ci() {
			T_() && C.value && i.push({
				name: "recurring-new",
				query: { fromInvoiceId: String(C.value.id) }
			});
		}
		async function li() {
			N.value = null;
			let e = await br();
			if (e) {
				M.value = !0;
				try {
					let t = await v.value.commit(e.id);
					if (or(t, Sn), C.value = t, Te.value = "", p.value) Te.value = y("rechnungswerk", "Angebot festgeschrieben.");
					else {
						let e = t.datevMailSent;
						e === !0 ? Te.value = y("rechnungswerk", "Festgeschrieben. E-Rechnung wurde automatisch an DATEV gesendet.") : e === null && (Ce.value = y("rechnungswerk", "Rechnung festgeschrieben, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich die Rechnung nachsenden."));
					}
				} catch (e) {
					Ci(e, y("rechnungswerk", "Festschreiben fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		async function ui() {
			if (C.value) {
				M.value = !0, Ce.value = "";
				try {
					C.value = await o.accept(C.value.id), Te.value = y("rechnungswerk", "Angebot als angenommen markiert.");
				} catch (e) {
					Ci(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		async function di() {
			if (C.value) {
				M.value = !0, Ce.value = "";
				try {
					C.value = await o.reject(C.value.id), Te.value = y("rechnungswerk", "Angebot als abgelehnt markiert.");
				} catch (e) {
					Ci(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		async function fi() {
			if (N.value = null, C.value) {
				M.value = !0, Ce.value = "";
				try {
					let e = await o.convert(C.value.id);
					i.push({
						name: "invoice-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					Ci(e, y("rechnungswerk", "Übernahme fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		function pi() {
			ye.value = "", N.value = "order";
		}
		async function mi() {
			if (N.value = null, C.value) {
				M.value = !0, Ce.value = "";
				try {
					let e = await hC({
						quoteId: C.value.id,
						orderTitle: ye.value.trim()
					});
					i.push({
						name: "order-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					Ci(e, y("rechnungswerk", "Anlegen fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		async function hi() {
			if (N.value = null, C.value) {
				M.value = !0, Ce.value = "";
				try {
					let e = await o.revise(C.value.id);
					i.push({
						name: "quote-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					Ci(e, y("rechnungswerk", "Revidieren fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		async function gi(e) {
			if (C.value) {
				Ee.value = !0, Ce.value = "";
				try {
					let t = p.value ? await gS(C.value.id, e) : await r2(C.value.id, e);
					de.value++, ar++, fn.value = null, tt.value = !1, Te.value = m9(p.value, e.to, t.attachments?.length ?? 0);
				} catch (e) {
					Ci(e, y("rechnungswerk", "Versand fehlgeschlagen"));
				} finally {
					Ee.value = !1;
				}
			}
		}
		async function _i() {
			if (N.value = null, g.value) {
				if (!T.value) {
					Si();
					return;
				}
				M.value = !0;
				try {
					await s.remove(T.value.id), st = null, Si();
				} catch (e) {
					Ci(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			} else if (!C.value) Si();
			else {
				M.value = !0;
				try {
					await v.value.remove(C.value.id), st = null, Si();
				} catch (e) {
					Ci(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		function vi() {
			N.value = "debitReturn";
		}
		async function yi(e) {
			if (N.value = null, C.value) {
				M.value = !0;
				try {
					let t = await p9(C.value.id, C.value.number, e);
					await nr(C.value.id), Te.value = t;
				} catch (e) {
					Ci(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		async function bi() {
			if (N.value = null, C.value) {
				M.value = !0;
				try {
					let e = await a.cancel(C.value.id), t = e.datevMailSent;
					await nr(e.id), Te.value = "", t === !0 ? Te.value = y("rechnungswerk", "Storniert. Der Stornobeleg wurde automatisch an DATEV gesendet.") : t === null && (Ce.value = y("rechnungswerk", "Storno erstellt, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich der Stornobeleg nachsenden."));
				} catch (e) {
					Ci(e, y("rechnungswerk", "Stornieren fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		async function xi() {
			if (C.value) {
				et.value = !0, Ce.value = "", Te.value = "";
				try {
					let e = await i2(C.value.id);
					await nr(C.value.id), e.sent ? Te.value = y("rechnungswerk", "Rechnung wurde an DATEV gesendet.") : Ce.value = y("rechnungswerk", "Der DATEV-Versand ist fehlgeschlagen.");
				} catch (e) {
					Ci(e, y("rechnungswerk", "DATEV-Versand fehlgeschlagen"));
				} finally {
					et.value = !1;
				}
			}
		}
		function Si() {
			i.push({ name: te.value });
		}
		function Ci(e, t) {
			Ce.value = e.message ?? t, console.error("[rechnungswerk] editor:", e);
		}
		return (e, t) => {
			let r = we("router-link"), i = h("tooltip");
			return Y(), V("div", EC, [
				n("div", ew, [L(H(vn), null, {
					default: j(() => [L(H(er), {
						name: _.value ? H(y)("rechnungswerk", "Aufträge") : g.value ? H(y)("rechnungswerk", "Serienrechnungen") : p.value ? H(y)("rechnungswerk", "Angebote") : H(y)("rechnungswerk", "Rechnungen"),
						to: { name: te.value }
					}, null, 8, ["name", "to"]), L(H(er), { name: mn.value }, null, 8, ["name"])]),
					_: 1
				}), C.value && !_.value ? (Y(), V("span", tw, [
					n("span", nw, [(Y(), z(f(wt(C.value.status)), {
						size: 18,
						class: K(["rw-sicon", `rw-sicon--${C.value.status}`])
					}, null, 8, ["class"])), B(" " + W(Et.value), 1)]),
					!p.value && C.value.invoiceType !== "invoice" ? X((Y(), V("span", rw, [B(W(en.value), 1)])), [[i, on.value]]) : q("", !0),
					C.value.billingKind ? (Y(), V("span", iw, W(C.value.billingKind === "final" ? H(y)("rechnungswerk", "Schlussrechnung") : H(y)("rechnungswerk", "Abschlag")), 1)) : q("", !0),
					p.value && C.value.relatedQuoteNumber ? (Y(), V("span", aw, W(H(y)("rechnungswerk", "Revision von {number}", { number: C.value.relatedQuoteNumber })), 1)) : q("", !0),
					C.value.datevStatus && tn.value ? (Y(), V("span", {
						key: 3,
						class: "rw-status-tag",
						title: H(y)("rechnungswerk", "DATEV-Übergabe")
					}, [(Y(), z(f(Tt(C.value.datevStatus)), {
						size: 18,
						class: K(["rw-sicon", `rw-sicon--datev-${C.value.datevStatus}`])
					}, null, 8, ["class"])), B(" " + W(tn.value), 1)], 8, ow)) : q("", !0)
				])) : q("", !0)]),
				Ce.value ? (Y(), z(H(Q), {
					key: 0,
					type: "error",
					text: Ce.value
				}, null, 8, ["text"])) : q("", !0),
				Te.value ? (Y(), z(H(Q), {
					key: 1,
					type: "success",
					text: Te.value
				}, null, 8, ["text"])) : q("", !0),
				_t.value ? (Y(), z(H(Q), {
					key: 2,
					type: "info",
					text: H(y)("rechnungswerk", "Neue Aufträge und Abschlagsrechnungen sind Teil von WerkPlus. Angefangene Aufträge kannst du weiter bearbeiten.")
				}, {
					actions: j(() => [L(pg)]),
					_: 1
				}, 8, ["text"])) : q("", !0),
				yt.value ? (Y(), z(H(Q), {
					key: 3,
					type: "info",
					text: H(y)("rechnungswerk", "Abschlagsrechnungen sind Teil von WerkPlus. Ohne WerkPlus lässt sich dieser Entwurf nicht festschreiben.")
				}, {
					actions: j(() => [L(pg)]),
					_: 1
				}, 8, ["text"])) : q("", !0),
				_e.value.length > 0 ? (Y(), z(H(Q), {
					key: 4,
					type: "warning",
					"data-test": "open-advances"
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Noch nicht erledigte Abschläge: {list}. Erfasse im Auftrag zuerst die Zahlung, storniere sie oder lösche den Entwurf. Danach lässt sich die Schlussrechnung festschreiben.", { list: _e.value.join(", ") }, void 0, { escape: !1 })), 1)]),
					_: 1
				})) : yn.value ? (Y(), z(H(Q), {
					key: 5,
					type: "warning",
					text: U.value ? H(y)("rechnungswerk", "Der Rundungsausgleich ist höher als der Rest. Setze ihn auf 0, dann lässt sich die Schlussrechnung festschreiben.") : H(y)("rechnungswerk", "Die erhaltenen Abschläge sind höher als die Endsumme. So lässt sich die Schlussrechnung nicht festschreiben.")
				}, null, 8, ["text"])) : q("", !0),
				R.value && !ht.value && !_t.value ? (Y(), z(H(Q), {
					key: 6,
					type: "info",
					text: _.value ? H(y)("rechnungswerk", "Du hast keine Berechtigung, diesen Auftrag zu ändern.") : g.value ? T.value?.status === "ended" ? H(y)("rechnungswerk", "Diese Serie ist beendet und kann nicht mehr geändert werden.") : H(y)("rechnungswerk", "Du hast keine Berechtigung, diese Serie zu ändern.") : p.value ? H(y)("rechnungswerk", "Dieses Angebot ist festgeschrieben und kann nicht mehr geändert werden.") : H(y)("rechnungswerk", "Diese Rechnung ist festgeschrieben und kann nicht mehr geändert werden.")
				}, null, 8, ["text"])) : q("", !0),
				ht.value ? (Y(), z(H(Q), {
					key: 7,
					type: "info",
					text: H(y)("rechnungswerk", "Serienrechnungen sind Teil von WerkPlus. Der geplante Lauf ist pausiert.")
				}, {
					actions: j(() => [L(pg)]),
					_: 1
				}, 8, ["text"])) : q("", !0),
				!p.value && C.value?.documentBackfilled ? (Y(), z(H(Q), {
					key: 8,
					type: "info",
					text: H(y)("rechnungswerk", "Dieser Beleg wurde nicht beim Festschreiben abgelegt, sondern später aus dem Datensatz erzeugt. Beträge, Positionen und Steuerausweis stimmen; Firmendaten und Layout entsprechen dem heutigen Stand, nicht dem von damals.")
				}, null, 8, ["text"])) : q("", !0),
				!g.value && C.value?.recurringId != null ? (Y(), z(H(Q), {
					key: 9,
					type: "info"
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Diese Rechnung wurde aus einer Serie erzeugt.")) + " ", 1), L(r, {
						class: "rw-doc-link",
						to: {
							name: "recurring-detail",
							params: { id: String(C.value.recurringId) }
						}
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Serie öffnen")), 1)]),
						_: 1
					}, 8, ["to"])]),
					_: 1
				})) : q("", !0),
				!_.value && C.value?.orderId != null ? (Y(), z(H(Q), {
					key: 10,
					type: "info"
				}, {
					default: j(() => [B(W(fe.value && !R.value ? H(y)("rechnungswerk", "Betrag, Kunde und Steuerfall kommen aus dem Auftrag „{title}“. Für einen anderen Betrag den Entwurf löschen und neu anlegen.", { title: C.value.orderTitle ?? "" }, void 0, { escape: !1 }) : pe.value && !R.value ? H(y)("rechnungswerk", "Diese Schlussrechnung gehört zum Auftrag „{title}“. Du kannst die Positionen anpassen, etwa für Nachträge. Kunde und Steuerfall kommen aus dem Auftrag. Prüfe den Leistungszeitraum: Er stammt aus der Planung.", { title: C.value.orderTitle ?? "" }, void 0, { escape: !1 }) : H(y)("rechnungswerk", "Diese Rechnung gehört zum Auftrag „{title}“.", { title: C.value.orderTitle ?? "" }, void 0, { escape: !1 })) + " ", 1), L(r, {
						class: "rw-doc-link",
						to: {
							name: "order-detail",
							params: { id: String(C.value.orderId) }
						}
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Auftrag öffnen")), 1)]),
						_: 1
					}, 8, ["to"])]),
					_: 1
				})) : q("", !0),
				fn.value ? (Y(), z(H(Q), {
					key: 11,
					type: "warning",
					"data-test": "automation-failure",
					text: pn.value
				}, null, 8, ["text"])) : q("", !0),
				g.value ? (Y(), V("section", oT, [
					n("h3", null, W(H(y)("rechnungswerk", "Zeitplan")), 1),
					n("div", sT, [n("label", cT, [n("span", null, W(H(y)("rechnungswerk", "Name der Serie")), 1), X(n("input", {
						"onUpdate:modelValue": t[9] ||= (e) => ce.value = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						"data-test": "recurring-name",
						readonly: R.value
					}, null, 8, lT), [[D, ce.value]])])]),
					n("div", uT, [
						n("label", dT, [n("span", null, W(H(y)("rechnungswerk", "Intervall")), 1), X(n("select", {
							"onUpdate:modelValue": t[10] ||= (e) => O.intervalMonths = e,
							class: "rw-input",
							"data-test": "recurring-interval",
							disabled: R.value || gt.value
						}, [
							n("option", pT, W(H(y)("rechnungswerk", "monatlich")), 1),
							n("option", mT, W(H(y)("rechnungswerk", "vierteljährlich")), 1),
							n("option", hT, W(H(y)("rechnungswerk", "halbjährlich")), 1),
							n("option", gT, W(H(y)("rechnungswerk", "jährlich")), 1)
						], 8, fT), [[
							S,
							O.intervalMonths,
							void 0,
							{ number: !0 }
						]])]),
						n("label", _T, [n("span", null, W(H(y)("rechnungswerk", "Termin am Tag des Monats")), 1), X(n("input", {
							"onUpdate:modelValue": t[11] ||= (e) => O.anchorDay = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "31",
							step: "1",
							"data-test": "recurring-anchor",
							readonly: R.value,
							disabled: gt.value
						}, null, 8, vT), [[
							D,
							O.anchorDay,
							void 0,
							{ number: !0 }
						]])]),
						n("label", yT, [n("span", null, W(H(y)("rechnungswerk", "Erster Termin")), 1), X(n("input", {
							"onUpdate:modelValue": t[12] ||= (e) => O.startDate = e,
							class: "rw-input",
							type: "date",
							"data-test": "recurring-start",
							readonly: R.value,
							disabled: gt.value,
							onChange: En
						}, null, 40, bT), [[D, O.startDate]])])
					]),
					n("div", xT, [
						n("label", ST, [n("span", null, W(H(y)("rechnungswerk", "Abrechnung")), 1), X(n("select", {
							"onUpdate:modelValue": t[13] ||= (e) => O.billingMode = e,
							class: "rw-input",
							"data-test": "recurring-billing",
							disabled: R.value
						}, [n("option", wT, W(H(y)("rechnungswerk", "im Voraus")), 1), n("option", TT, W(H(y)("rechnungswerk", "im Nachhinein")), 1)], 8, CT), [[S, O.billingMode]])]),
						n("label", ET, [n("span", null, W(H(y)("rechnungswerk", "Leistungszeitraum")), 1), X(n("select", {
							"onUpdate:modelValue": t[14] ||= (e) => O.periodType = e,
							class: "rw-input",
							"data-test": "recurring-period-type",
							disabled: R.value
						}, [n("option", tE, W(H(y)("rechnungswerk", "volle Kalendermonate")), 1), n("option", nE, W(H(y)("rechnungswerk", "von Termin zu Termin")), 1)], 8, eE), [[S, O.periodType]])]),
						n("label", rE, [n("span", null, W(H(y)("rechnungswerk", "Ende der Serie")), 1), X(n("select", {
							"onUpdate:modelValue": t[15] ||= (e) => O.endType = e,
							class: "rw-input",
							"data-test": "recurring-end-type",
							disabled: R.value
						}, [
							n("option", aE, W(H(y)("rechnungswerk", "nicht beendet")), 1),
							n("option", oE, W(H(y)("rechnungswerk", "nach Anzahl")), 1),
							n("option", sE, W(H(y)("rechnungswerk", "zu einem Datum")), 1)
						], 8, iE), [[S, O.endType]])])
					]),
					O.endType === "count" ? (Y(), V("div", cE, [n("label", lE, [n("span", null, W(H(y)("rechnungswerk", "Anzahl der Rechnungen")), 1), X(n("input", {
						"onUpdate:modelValue": t[16] ||= (e) => O.endCount = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1",
						readonly: R.value
					}, null, 8, uE), [[
						D,
						O.endCount,
						void 0,
						{ number: !0 }
					]])])])) : q("", !0),
					O.endType === "date" ? (Y(), V("div", dE, [n("label", fE, [n("span", null, W(H(y)("rechnungswerk", "Enddatum")), 1), X(n("input", {
						"onUpdate:modelValue": t[17] ||= (e) => O.endDate = e,
						class: "rw-input",
						type: "date",
						readonly: R.value
					}, null, 8, pE), [[D, O.endDate]])])])) : q("", !0),
					n("p", mE, W(H(y)("rechnungswerk", "Platzhalter in Anrede, Positionen und Schlusstext: {placeholders}. Sie werden je Termin durch den Leistungszeitraum ersetzt.", { placeholders: "{leistungsmonat}, {quartal}, {jahr}, {zeitraum_von}, {zeitraum_bis}" })), 1),
					oe.value.length > 0 ? (Y(), z(H(Q), {
						key: 2,
						type: "warning",
						text: H(y)("rechnungswerk", "Unbekannte Platzhalter in der Vorlage: {names}. Prüfe bitte die Vorlage der Serie; sie werden nicht ersetzt.", { names: oe.value.join(", ") })
					}, null, 8, ["text"])) : q("", !0),
					re.value.length > 0 ? (Y(), V("div", hE, [n("span", null, W(H(y)("rechnungswerk", "Nächste drei Termine")) + ":", 1), n("ol", null, [(Y(!0), V(P, null, l(re.value, (e) => (Y(), V("li", { key: e.date }, W(H(y)("rechnungswerk", "{date}: Leistungszeitraum {start} bis {end}", {
						date: H(wC)(e.date),
						start: H(wC)(e.start),
						end: H(wC)(e.end)
					})), 1))), 128))])])) : T.value ? q("", !0) : (Y(), V("p", gE, W(H(y)("rechnungswerk", "Die nächsten drei Termine werden nach dem Speichern gezeigt.")), 1))
				])) : (Y(), V("section", sw, [
					n("h3", null, W(_.value ? H(y)("rechnungswerk", "Auftragsdaten") : p.value ? H(y)("rechnungswerk", "Angebotsdaten") : H(y)("rechnungswerk", "Rechnungsdaten")), 1),
					_.value ? (Y(), V("div", cw, [n("label", lw, [n("span", null, W(H(y)("rechnungswerk", "Bezeichnung des Auftrags")), 1), X(n("input", {
						"onUpdate:modelValue": t[0] ||= (e) => ye.value = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						"data-test": "order-title",
						readonly: R.value,
						placeholder: H(y)("rechnungswerk", "z. B. Dachausbau Einfamilienhaus")
					}, null, 8, uw), [[D, ye.value]])])])) : q("", !0),
					n("div", dw, [
						_.value ? q("", !0) : (Y(), V("label", fw, [n("span", null, W(p.value ? H(y)("rechnungswerk", "Angebotsnummer") : H(y)("rechnungswerk", "Rechnungsnummer")), 1), n("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: C.value?.number ?? H(y)("rechnungswerk", "(wird vergeben)")
						}, null, 8, pw)])),
						n("label", mw, [n("span", null, W(k.value ? H(y)("rechnungswerk", "Voraussichtlich ab (optional)") : p.value ? H(y)("rechnungswerk", "Geplanter Leistungszeitraum (optional)") : H(y)("rechnungswerk", "Leistungsdatum /-zeitraum")), 1), X(n("input", {
							"onUpdate:modelValue": t[1] ||= (e) => I.performancePeriodStart = e,
							class: "rw-input",
							type: "date",
							readonly: R.value
						}, null, 8, hw), [[D, I.performancePeriodStart]])]),
						n("label", gw, [n("span", null, W(H(y)("rechnungswerk", "bis (optional)")), 1), X(n("input", {
							"onUpdate:modelValue": t[2] ||= (e) => I.performancePeriodEnd = e,
							class: "rw-input",
							type: "date",
							readonly: R.value
						}, null, 8, _w), [[D, I.performancePeriodEnd]])])
					]),
					n("p", vw, W(k.value ? H(y)("rechnungswerk", "Wann die Leistung voraussichtlich erbracht wird. Steht als Hinweis auf jeder Abschlagsrechnung; ohne Angabe steht dort, dass der Zeitpunkt noch nicht feststeht.") : p.value ? H(y)("rechnungswerk", "Optional: geplanter Termin oder Zeitraum der Leistung. Nur das erste Feld → Datum, beide Felder → Zeitraum. Für ein Angebot nicht verpflichtend.") : H(y)("rechnungswerk", "Pflichtangabe nach § 14 UStG: Nur das erste Feld ausfüllen → Leistungsdatum. Beide Felder → Leistungszeitraum.")), 1),
					n("details", {
						class: "more",
						open: ot.value,
						onToggle: t[8] ||= (e) => ot.value = e.target.open
					}, [
						n("summary", null, W(p.value ? H(y)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt)") : H(y)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt, Leitweg-ID)")), 1),
						n("div", bw, [
							n("label", xw, [n("span", null, W(H(y)("rechnungswerk", "Referenznummer")), 1), X(n("input", {
								"onUpdate:modelValue": t[3] ||= (e) => I.referenceNumber = e,
								class: "rw-input",
								type: "text",
								readonly: R.value
							}, null, 8, Sw), [[D, I.referenceNumber]])]),
							n("label", Cw, [n("span", null, W(H(y)("rechnungswerk", "Bestellnummer")), 1), X(n("input", {
								"onUpdate:modelValue": t[4] ||= (e) => I.orderNumber = e,
								class: "rw-input",
								type: "text",
								readonly: R.value
							}, null, 8, ww), [[D, I.orderNumber]])]),
							p.value ? (Y(), V("span", eT)) : (Y(), V("label", Tw, [n("span", null, W(H(y)("rechnungswerk", "Käuferreferenz / Leitweg-ID (BT-10)")), 1), X(n("input", {
								"onUpdate:modelValue": t[5] ||= (e) => I.buyerReference = e,
								class: "rw-input",
								type: "text",
								readonly: R.value,
								placeholder: H(y)("rechnungswerk", "nur für öffentliche Auftraggeber")
							}, null, 8, Ew), [[D, I.buyerReference]])]))
						]),
						n("div", tT, [
							n("label", nT, [n("span", null, W(H(y)("rechnungswerk", "Vertragsnummer (BT-12)")), 1), X(n("input", {
								"onUpdate:modelValue": t[6] ||= (e) => I.contractNumber = e,
								class: "rw-input",
								type: "text",
								readonly: R.value
							}, null, 8, rT), [[D, I.contractNumber]])]),
							n("label", iT, [n("span", null, W(H(y)("rechnungswerk", "Objekt-/Projektkennung (BT-18)")), 1), X(n("input", {
								"onUpdate:modelValue": t[7] ||= (e) => I.projectReference = e,
								class: "rw-input",
								type: "text",
								readonly: R.value
							}, null, 8, aT), [[D, I.projectReference]])]),
							t[67] ||= n("span", {
								class: "rw-field",
								"aria-hidden": "true"
							}, null, -1)
						])
					], 40, yw)
				])),
				g.value ? (Y(), V("section", _E, [n("h3", null, W(H(y)("rechnungswerk", "Festschreiben und Versand")), 1), L(u7, {
					mode: O.mode,
					"onUpdate:mode": t[18] ||= (e) => O.mode = e,
					mailSubject: O.mailSubject,
					"onUpdate:mailSubject": t[19] ||= (e) => O.mailSubject = e,
					mailBody: O.mailBody,
					"onUpdate:mailBody": t[20] ||= (e) => O.mailBody = e,
					defaultSubject: H(p5),
					defaultBody: un(I.greeting, I.extraText),
					recipientEmail: I.recipientEmail,
					datev: cn.value,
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
				g.value && T.value ? (Y(), V("section", vE, [n("h3", null, W(H(y)("rechnungswerk", "Erzeugte Rechnungen")), 1), ae.value ? (Y(), z(H(Q), {
					key: 0,
					type: "warning",
					text: H(y)("rechnungswerk", "Die erzeugten Rechnungen konnten nicht geladen werden.")
				}, null, 8, ["text"])) : ie.value.length === 0 ? (Y(), V("p", yE, W(H(y)("rechnungswerk", "Für diese Serie wurde noch keine Rechnung erzeugt.")), 1)) : (Y(), V("div", bE, [n("table", xE, [n("thead", null, [n("tr", null, [
					n("th", null, W(H(y)("rechnungswerk", "Termin")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Status")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Rechnung")), 1),
					n("th", SE, W(H(y)("rechnungswerk", "Betrag")), 1),
					t[68] ||= n("th", null, null, -1)
				])]), n("tbody", null, [(Y(!0), V(P, null, l(ie.value, (e) => (Y(), V("tr", { key: e.id }, [
					n("td", null, W(H(wC)(e.runDate)), 1),
					n("td", CE, W(e.openFailure ? e.openFailure === "commit_failed" ? y("rechnungswerk", "Festschreiben gescheitert") : y("rechnungswerk", "Versand gescheitert") : e.invoice ? y("rechnungswerk", f2[e.invoice.status]) : "—"), 1),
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
					}, 1032, ["to"])) : (Y(), V("span", wE, W(H(y)("rechnungswerk", "gelöscht")), 1))]),
					n("td", TE, W(e.invoice ? H($)(e.invoice.totalCents) : "—"), 1),
					n("td", null, W(e.catchUp ? H(y)("rechnungswerk", "nachgeholt") : e.status === "sent" ? H(y)("rechnungswerk", "an den Kunden gesendet") : ""), 1)
				]))), 128))])])]))])) : q("", !0),
				n("section", EE, [
					n("h3", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
					!R.value && !me.value ? (Y(), V("div", eD, [n("label", tD, [
						n("span", null, W(H(y)("rechnungswerk", "Kunde übernehmen")), 1),
						L(db, { onSelect: cr }),
						n("span", nD, W(H(y)("rechnungswerk", "Kunde auswählen, um die Empfängerdaten automatisch zu übernehmen.")), 1)
					])])) : q("", !0),
					n("div", rD, [n("label", iD, [n("span", null, W(H(y)("rechnungswerk", "Name")), 1), !R.value && !me.value ? (Y(), z(x6, {
						key: 0,
						modelValue: I.recipientName,
						"onUpdate:modelValue": t[21] ||= (e) => I.recipientName = e,
						onSelect: lr
					}, null, 8, ["modelValue"])) : R.value ? (Y(), V("input", {
						key: 2,
						class: "rw-input",
						type: "text",
						readonly: "",
						value: I.recipientName
					}, null, 8, oD)) : X((Y(), V("input", {
						key: 1,
						"onUpdate:modelValue": t[22] ||= (e) => I.recipientName = e,
						class: "rw-input",
						type: "text",
						readonly: me.value && !!C.value?.recipientName
					}, null, 8, aD)), [[D, I.recipientName]])]), n("label", sD, [n("span", null, W(H(y)("rechnungswerk", "E-Mail")), 1), X(n("input", {
						"onUpdate:modelValue": t[23] ||= (e) => I.recipientEmail = e,
						class: "rw-input",
						type: "email",
						readonly: R.value
					}, null, 8, cD), [[D, I.recipientEmail]])])]),
					n("div", lD, [n("label", uD, [
						n("span", null, W(H(y)("rechnungswerk", "Adresszusatz")), 1),
						X(n("input", {
							"onUpdate:modelValue": t[24] ||= (e) => I.recipientAddressAddition = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, dD), [[D, I.recipientAddressAddition]]),
						n("span", fD, W(H(y)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					])]),
					n("div", pD, [
						n("label", mD, [n("span", null, W(H(y)("rechnungswerk", "Straße")), 1), X(n("input", {
							"onUpdate:modelValue": t[25] ||= (e) => I.recipientAddress = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, hD), [[D, I.recipientAddress]])]),
						n("label", gD, [n("span", null, W(H(y)("rechnungswerk", "PLZ")), 1), X(n("input", {
							"onUpdate:modelValue": t[26] ||= (e) => I.recipientPostalCode = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, _D), [[D, I.recipientPostalCode]])]),
						n("label", vD, [n("span", null, W(H(y)("rechnungswerk", "Ort")), 1), X(n("input", {
							"onUpdate:modelValue": t[27] ||= (e) => I.recipientCity = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, yD), [[D, I.recipientCity]])]),
						n("label", bD, [n("span", null, W(H(y)("rechnungswerk", "Land")), 1), L(eb, {
							modelValue: I.recipientCountry,
							"onUpdate:modelValue": t[28] ||= (e) => I.recipientCountry = e,
							disabled: R.value || me.value && !!C.value?.recipientCountry
						}, null, 8, ["modelValue", "disabled"])])
					]),
					n("div", xD, [
						n("label", SD, [n("span", null, W(H(y)("rechnungswerk", "USt-IdNr. (optional)")), 1), X(n("input", {
							"onUpdate:modelValue": t[29] ||= (e) => I.recipientVatId = e,
							class: "rw-input",
							type: "text",
							readonly: R.value || me.value && !!C.value?.recipientVatId
						}, null, 8, CD), [[D, I.recipientVatId]])]),
						n("label", wD, [n("span", null, W(H(y)("rechnungswerk", "Ansprechpartner (optional)")), 1), X(n("input", {
							"onUpdate:modelValue": t[30] ||= (e) => I.recipientContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, TD), [[D, I.recipientContactPerson]])]),
						n("label", ED, [n("span", null, W(H(y)("rechnungswerk", "Telefon (optional)")), 1), X(n("input", {
							"onUpdate:modelValue": t[31] ||= (e) => I.recipientPhone = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, eO), [[D, I.recipientPhone]])])
					]),
					n("div", tO, [n("label", nO, [n("span", null, W(H(y)("rechnungswerk", "Kundennummer (optional)")), 1), X(n("input", {
						"onUpdate:modelValue": t[32] ||= (e) => I.recipientCustomerNumber = e,
						class: "rw-input",
						type: "text",
						readonly: R.value
					}, null, 8, rO), [[D, I.recipientCustomerNumber]])]), n("label", iO, [n("span", null, W(H(y)("rechnungswerk", "Lieferantennummer (optional)")), 1), X(n("input", {
						"onUpdate:modelValue": t[33] ||= (e) => I.supplierNumber = e,
						class: "rw-input",
						type: "text",
						readonly: R.value
					}, null, 8, aO), [[D, I.supplierNumber]])])])
				]),
				n("section", oO, [
					n("h3", null, W(_.value ? H(y)("rechnungswerk", "Ansprechpartner (für diesen Auftrag)") : p.value ? H(y)("rechnungswerk", "Ansprechpartner (für dieses Angebot)") : H(y)("rechnungswerk", "Ansprechpartner (für diese Rechnung)")), 1),
					n("div", sO, [
						n("label", cO, [n("span", null, W(H(y)("rechnungswerk", "Name")), 1), X(n("input", {
							"onUpdate:modelValue": t[34] ||= (e) => I.sellerContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, lO), [[D, I.sellerContactPerson]])]),
						n("label", uO, [n("span", null, W(H(y)("rechnungswerk", "Telefon")), 1), X(n("input", {
							"onUpdate:modelValue": t[35] ||= (e) => I.sellerContactPhone = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, dO), [[D, I.sellerContactPhone]])]),
						n("label", fO, [n("span", null, W(H(y)("rechnungswerk", "E-Mail")), 1), X(n("input", {
							"onUpdate:modelValue": t[36] ||= (e) => I.sellerContactEmail = e,
							class: "rw-input",
							type: "email",
							readonly: R.value
						}, null, 8, pO), [[D, I.sellerContactEmail]])])
					]),
					n("p", mO, W(_.value ? H(y)("rechnungswerk", "Gilt für alle Rechnungen dieses Auftrags und lässt sich dort noch ändern; leer lassen → Firmenkontakt.") : p.value ? H(y)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für dieses Angebot änderbar; leer lassen → Firmenkontakt.") : H(y)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für diese Rechnung änderbar; leer lassen → Firmenkontakt.")), 1)
				]),
				n("section", hO, [n("div", gO, [n("h3", null, W(H(y)("rechnungswerk", "Anrede & Einleitung")), 1), !R.value && x.value.length > 0 ? (Y(), z(H(m), {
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
				}, 8, ["menuName"])) : q("", !0)]), n("label", _O, [n("span", null, W(H(y)("rechnungswerk", "Anrede & Einleitung")), 1), X(n("textarea", {
					"onUpdate:modelValue": t[37] ||= (e) => I.greeting = e,
					class: "rw-input",
					rows: "3",
					readonly: R.value,
					placeholder: H(y)("rechnungswerk", "Anrede und Einleitung – Vorgabe aus den Textbausteinen")
				}, null, 8, vO), [[D, I.greeting]])])]),
				n("section", yO, [n("h3", null, W(H(y)("rechnungswerk", "Positionen")), 1), L(ex, {
					items: be.value,
					"onUpdate:items": t[38] ||= (e) => be.value = e,
					products: H(c).products,
					readonly: R.value || fe.value,
					smallBusiness: ve.value,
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
				pe.value ? (Y(), V("section", bO, [
					n("h3", null, W(H(y)("rechnungswerk", "Erhaltene Abschläge")), 1),
					n("p", xO, W(he.value.length > 0 ? H(y)("rechnungswerk", "Erhaltene Abschläge werden automatisch abgezogen. Die Abzüge lassen sich nicht ändern.") : H(y)("rechnungswerk", "Zu diesem Auftrag gibt es keinen erhaltenen Abschlag.")), 1),
					he.value.length > 0 ? (Y(), V("div", SO, [n("table", CO, [n("thead", null, [n("tr", null, [
						n("th", null, W(H(y)("rechnungswerk", "Bezeichnung")), 1),
						ve.value ? q("", !0) : (Y(), V("th", wO, W(H(y)("rechnungswerk", "USt")), 1)),
						n("th", TO, W(H(y)("rechnungswerk", "Summe netto")), 1)
					])]), n("tbody", null, [(Y(!0), V(P, null, l(he.value, (e) => (Y(), V("tr", { key: e.id }, [
						n("td", null, W(e.name), 1),
						ve.value ? q("", !0) : (Y(), V("td", EO, W(H(T1)(ft.value ? 0 : e.taxRateBp)), 1)),
						n("td", ek, W(H($)(e.lineTotalCents)), 1)
					]))), 128))])])])) : q("", !0)
				])) : q("", !0),
				n("section", tk, [n("h3", null, W(H(y)("rechnungswerk", "Steuer & Summen")), 1), n("div", nk, [n("div", rk, [
					n("div", ik, [n("label", ak, [n("span", null, W(H(y)("rechnungswerk", "Steuerfall")), 1), X(n("select", {
						"onUpdate:modelValue": t[39] ||= (e) => I.specialTaxCase = e,
						class: "rw-input",
						disabled: R.value || me.value
					}, [
						n("option", sk, W(H(y)("rechnungswerk", "Regelbesteuerung")), 1),
						n("option", ck, W(H(y)("rechnungswerk", "Reverse Charge (§ 13b – Steuerschuldnerschaft des Leistungsempfängers)")), 1),
						n("option", lk, W(H(y)("rechnungswerk", "Innergemeinschaftliche Lieferung (steuerfrei)")), 1),
						n("option", uk, W(H(y)("rechnungswerk", "Ausfuhrlieferung Drittland (steuerfrei)")), 1),
						n("option", dk, W(H(y)("rechnungswerk", "Steuerfrei im Inland (z. B. § 4 UStG)")), 1)
					], 8, ok), [[S, I.specialTaxCase]])])]),
					I.specialTaxCase === "exempt_domestic" ? (Y(), V("div", fk, [n("label", pk, [n("span", null, W(H(y)("rechnungswerk", "Befreiungsgrund")), 1), X(n("input", {
						"onUpdate:modelValue": t[40] ||= (e) => I.taxExemptionReason = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						disabled: R.value || me.value
					}, null, 8, mk), [[D, I.taxExemptionReason]])])])) : q("", !0),
					I.specialTaxCase === "" ? q("", !0) : (Y(), z(H(Q), {
						key: 1,
						type: "info",
						text: H(y)("rechnungswerk", "Für diesen Steuerfall wird keine Umsatzsteuer berechnet (0 %). Ein entsprechender Hinweis erscheint auf der Rechnung.")
					}, null, 8, ["text"])),
					!_.value && !fe.value ? (Y(), V("div", hk, [n("label", gk, [n("span", null, W(H(y)("rechnungswerk", "Rundungsausgleich")), 1), X(n("input", {
						"onUpdate:modelValue": t[41] ||= (e) => I.roundingAdjustmentCents = e,
						class: "rw-input",
						type: "number",
						step: "0.01",
						readonly: R.value,
						placeholder: H(y)("rechnungswerk", "z. B. 0,01 für einen festen Endbetrag")
					}, null, 8, _k), [[D, I.roundingAdjustmentCents]])])])) : q("", !0),
					gn.value ? (Y(), z(H(Q), {
						key: 3,
						type: "error",
						text: H(y)("rechnungswerk", "Der Rundungsausgleich muss zwischen -0,99 € und 0,99 € liegen.")
					}, null, 8, ["text"])) : q("", !0)
				]), n("div", vk, [n("div", yk, [
					n("div", bk, [n("span", null, W(H(y)("rechnungswerk", "Zwischensumme (netto)")), 1), n("strong", null, W(H($)(_n.value.subtotalCents)), 1)]),
					(Y(!0), V(P, null, l(_n.value.taxBreakdown, (e) => (Y(), V("div", {
						key: e.rateBp,
						class: "rw-kpi-row rw-kpi-row--muted"
					}, [n("span", null, W(H(y)("rechnungswerk", "USt {rate}", { rate: H(T1)(e.rateBp) })) + " (" + W(H($)(e.netCents)) + ")", 1), n("span", null, W(H($)(e.taxCents)), 1)]))), 128)),
					_n.value.roundingAdjustmentCents === 0 ? q("", !0) : (Y(), V("div", xk, [n("span", null, W(H(y)("rechnungswerk", "Gesamtbetrag")), 1), n("strong", null, W(H($)(_n.value.subtotalCents + xn.value)), 1)])),
					_n.value.roundingAdjustmentCents === 0 ? q("", !0) : (Y(), V("div", Sk, [n("span", null, W(H(y)("rechnungswerk", "Rundungsausgleich")), 1), n("span", null, W(H($)(_n.value.roundingAdjustmentCents)), 1)])),
					n("div", Ck, [n("span", null, W(_n.value.roundingAdjustmentCents === 0 ? H(y)("rechnungswerk", "Gesamt (brutto)") : H(y)("rechnungswerk", "Zahlbetrag")), 1), n("strong", null, W(H($)(_n.value.totalCents)), 1)])
				])])])]),
				p.value ? (Y(), V("section", aA, [
					n("h3", null, W(H(y)("rechnungswerk", "Gültigkeit")), 1),
					n("div", oA, [n("label", sA, [n("span", null, W(H(y)("rechnungswerk", "Gültig bis")), 1), X(n("input", {
						"onUpdate:modelValue": t[48] ||= (e) => I.validUntil = e,
						class: "rw-input",
						type: "date",
						readonly: R.value
					}, null, 8, cA), [[D, I.validUntil]])]), n("label", lA, [n("span", uA, [X(n("input", {
						"onUpdate:modelValue": t[49] ||= (e) => I.offerFreeform = e,
						type: "checkbox",
						disabled: R.value
					}, null, 8, dA), [[at, I.offerFreeform]]), B(" " + W(H(y)("rechnungswerk", "Freibleibendes Angebot (unverbindlich)")), 1)])])]),
					n("p", fA, W(H(y)("rechnungswerk", "„Gültig bis“ setzt eine klare Annahmefrist (§ 148 BGB). „Freibleibend“ (§ 145 BGB) kennzeichnet das Angebot als unverbindlich – ein entsprechender Hinweis erscheint auf dem PDF.")), 1)
				])) : (Y(), V("section", wk, [
					n("h3", null, W(H(y)("rechnungswerk", "Zahlungsbedingungen")), 1),
					lt.value ? (Y(), z(n9, {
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
						directDebit: C.value?.directDebit ?? null,
						canRecordReturn: H(it).info?.canEdit === !0,
						onRecordReturn: vi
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
					n("div", Tk, [
						n("label", Ek, [n("span", null, W(H(y)("rechnungswerk", "Zahlungsziel (Tage)")), 1), X(n("input", {
							"onUpdate:modelValue": t[46] ||= (e) => I.paymentTermDays = e,
							class: "rw-input",
							type: "number",
							min: "0",
							step: "1",
							readonly: R.value
						}, null, 8, eA), [[D, I.paymentTermDays]])]),
						_.value ? q("", !0) : (Y(), V("label", tA, [n("span", null, W(H(y)("rechnungswerk", "Fällig am")), 1), n("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: pt.value || "—"
						}, null, 8, nA)])),
						I.paymentMethod !== "sepa_dd" && !_.value && !fe.value ? (Y(), V("label", rA, [n("span", null, W(H(y)("rechnungswerk", "Skonto")), 1), X(n("input", {
							"onUpdate:modelValue": t[47] ||= (e) => I.discountTerms = e,
							class: "rw-input",
							type: "text",
							readonly: R.value,
							placeholder: H(y)("rechnungswerk", "z. B. 2 % bei Zahlung bis\xA0…")
						}, null, 8, iA), [[D, I.discountTerms]])])) : q("", !0)
					]),
					bt.value ? (Y(), z(H(Q), {
						key: 1,
						type: "warning",
						text: H(y)("rechnungswerk", "Das Zahlungsziel ist kürzer als die Vorabankündigungsfrist von {days} Tagen. So lässt sich die Lastschrift-Rechnung nicht festschreiben.", { days: H(u).settings?.sepaPrenoticeDays ?? 14 })
					}, null, 8, ["text"])) : q("", !0)
				])),
				n("section", pA, [n("div", mA, [n("h3", null, W(H(y)("rechnungswerk", "Schlusstext")), 1), !R.value && ee.value.length > 0 ? (Y(), z(H(m), {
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
				}, 8, ["menuName"])) : q("", !0)]), n("label", hA, [n("span", null, W(H(y)("rechnungswerk", "Schlusstext / Anmerkungen")), 1), X(n("textarea", {
					"onUpdate:modelValue": t[50] ||= (e) => I.extraText = e,
					class: "rw-input",
					rows: "3",
					readonly: R.value,
					placeholder: H(y)("rechnungswerk", "Schlusstext – Vorgabe aus den Textbausteinen")
				}, null, 8, gA), [[D, I.extraText]])])]),
				!R.value || xe.value.length > 0 ? (Y(), V("section", _A, [
					n("h3", null, W(p.value ? H(y)("rechnungswerk", "Notizen / Hinweise auf dem Angebot") : H(y)("rechnungswerk", "Notizen / Hinweise auf der Rechnung")), 1),
					(Y(!0), V(P, null, l(xe.value, (e, t) => (Y(), V("div", {
						key: t,
						class: "rw-note-row"
					}, [X(n("input", {
						"onUpdate:modelValue": (e) => xe.value[t] = e,
						class: "rw-input",
						type: "text",
						readonly: R.value,
						"aria-label": H(y)("rechnungswerk", "Notiz {index}", { index: t + 1 })
					}, null, 8, vA), [[D, xe.value[t]]]), R.value ? q("", !0) : (Y(), z(H(J), {
						key: 0,
						variant: "tertiary",
						"aria-label": H(y)("rechnungswerk", "Notiz entfernen"),
						onClick: (e) => function(e) {
							xe.value.splice(e, 1);
						}(t)
					}, {
						icon: j(() => [L(h3, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"]))]))), 128)),
					R.value ? q("", !0) : (Y(), z(H(J), {
						key: 0,
						variant: "tertiary",
						onClick: ir
					}, {
						icon: j(() => [L(u0, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "Notiz hinzufügen")), 1)]),
						_: 1
					})),
					n("p", yA, W(p.value ? H(y)("rechnungswerk", "Erscheint als Freitext auf dem Angebot – kein strukturiertes Datenfeld.") : H(y)("rechnungswerk", "Erscheint als Freitext auf der Rechnung und in der E-Rechnung (Notiz, BT-22) – kein strukturiertes Datenfeld.")), 1)
				])) : q("", !0),
				_.value ? q("", !0) : (Y(), V("section", bA, [n("h3", null, W(H(y)("rechnungswerk", "Anhänge für den Kundenversand")), 1), g.value && T.value ? (Y(), V(P, { key: 0 }, [n("p", xA, W(H(y)("rechnungswerk", "Diese Anhänge übernimmt jede Rechnung, die die Serie ab jetzt erzeugt.")), 1), L(l5, {
					kind: "recurring",
					documentId: T.value.id,
					readonly: R.value
				}, null, 8, ["documentId", "readonly"])], 64)) : !g.value && C.value ? (Y(), z(l5, {
					key: 1,
					kind: p.value ? "quote" : "invoice",
					documentId: C.value.id
				}, null, 8, ["kind", "documentId"])) : (Y(), V("p", SA, W(H(y)("rechnungswerk", "Anhänge lassen sich nach dem ersten Speichern hinzufügen.")), 1))])),
				C.value && !_.value && (!g.value || T.value) ? (Y(), V("section", CA, [n("h3", null, W(H(y)("rechnungswerk", "Verlauf")), 1), L(nS, {
					documentId: g.value && T.value ? T.value.id : C.value.id,
					documentType: g.value ? "recurring" : C.value.invoiceType,
					refreshKey: de.value
				}, null, 8, [
					"documentId",
					"documentType",
					"refreshKey"
				])])) : q("", !0),
				n("div", wA, [_.value && !R.value ? (Y(), z(H(J), {
					key: 0,
					variant: "primary",
					disabled: M.value,
					onClick: t[51] ||= (e) => br()
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])) : g.value ? (Y(), V(P, { key: 1 }, [R.value ? q("", !0) : (Y(), z(H(J), {
					key: 0,
					disabled: M.value,
					onClick: t[52] ||= (e) => br()
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])), T.value && mt.value ? (Y(), z(H(J), {
					key: 1,
					variant: "error",
					disabled: M.value,
					onClick: wr
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Löschen")), 1)]),
					_: 1
				}, 8, ["disabled"])) : q("", !0)], 64)) : R.value ? C.value && !_.value ? (Y(), V(P, { key: 3 }, [
					mt.value && H(T_)() && !p.value && C.value.invoiceType === "invoice" && C.value.status === "committed" ? (Y(), z(H(J), {
						key: 0,
						onClick: ci
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Als Serie anlegen")), 1)]),
						_: 1
					})) : q("", !0),
					L(H(J), { onClick: si }, {
						icon: j(() => [L(h0, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "PDF herunterladen")), 1)]),
						_: 1
					}),
					L(H(J), {
						variant: p.value ? "secondary" : "primary",
						disabled: Ee.value,
						onClick: t[54] ||= (e) => tt.value = !0
					}, {
						icon: j(() => [L(b3, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "An Kunde senden")), 1)]),
						_: 1
					}, 8, ["variant", "disabled"]),
					p.value ? q("", !0) : (Y(), z(H(J), {
						key: 1,
						onClick: oi
					}, {
						icon: j(() => [L(nf, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "E-Rechnung prüfen")), 1)]),
						_: 1
					})),
					an.value ? (Y(), z(H(J), {
						key: 2,
						disabled: et.value,
						onClick: xi
					}, {
						icon: j(() => [L(T3, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "An DATEV senden")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0),
					C.value.invoiceType === "invoice" && C.value.status === "committed" ? (Y(), z(H(J), {
						key: 3,
						variant: "error",
						disabled: M.value,
						onClick: Tr
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Stornieren")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0),
					p.value ? (Y(), V(P, { key: 4 }, [
						ai.value ? (Y(), z(H(J), {
							key: 0,
							disabled: M.value,
							onClick: ui
						}, {
							icon: j(() => [L(dy, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "Annehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0),
						ai.value ? (Y(), z(H(J), {
							key: 1,
							disabled: M.value,
							onClick: di
						}, {
							icon: j(() => [L(gy, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "Ablehnen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0),
						ri.value ? (Y(), z(H(J), {
							key: 2,
							disabled: M.value,
							onClick: ei
						}, {
							icon: j(() => [L(p6, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "Revidieren")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0),
						ii.value && mt.value && H(E_)() ? (Y(), z(H(J), {
							key: 3,
							disabled: M.value,
							"data-test": "quote-order",
							onClick: pi
						}, {
							icon: j(() => [L(op, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "Auftrag anlegen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0),
						ii.value ? (Y(), z(H(J), {
							key: 4,
							variant: "primary",
							disabled: M.value,
							onClick: Er
						}, {
							icon: j(() => [L(c6, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "In Rechnung übernehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0)
					], 64)) : q("", !0)
				], 64)) : q("", !0) : (Y(), V(P, { key: 2 }, [
					L(H(J), {
						disabled: M.value,
						onClick: t[53] ||= (e) => br()
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					L(H(J), {
						disabled: M.value,
						onClick: xr
					}, {
						icon: j(() => [L(r6, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "Vorschau")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					L(H(J), {
						variant: "primary",
						disabled: M.value || yt.value || _e.value.length > 0 || yn.value,
						onClick: Cr
					}, {
						icon: j(() => [L(Cf, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "Festschreiben")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					C.value ? (Y(), z(H(J), {
						key: 0,
						variant: "error",
						disabled: M.value,
						onClick: wr
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0)
				], 64))]),
				L(f1, {
					open: N.value === "finalize",
					name: p.value ? H(y)("rechnungswerk", "Angebot festschreiben") : H(y)("rechnungswerk", "Rechnung festschreiben"),
					message: ln.value,
					confirmLabel: H(y)("rechnungswerk", "Festschreiben"),
					onClose: t[55] ||= (e) => N.value = null,
					onConfirm: li
				}, {
					default: j(() => [sn.value ? (Y(), z(H(Q), {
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
					onConfirm: _i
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
					onConfirm: bi
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(i9, {
					open: N.value === "debitReturn",
					number: C.value?.number ?? null,
					sequenceType: null,
					onClose: t[58] ||= (e) => N.value = null,
					onConfirm: yi
				}, null, 8, ["open", "number"]),
				L(f1, {
					open: N.value === "convert",
					name: H(y)("rechnungswerk", "In Rechnung übernehmen"),
					message: H(y)("rechnungswerk", "Aus diesem Angebot wird ein neuer Rechnungs-Entwurf mit denselben Positionen erstellt. Das Angebot wird als „übernommen“ markiert. Fortfahren?"),
					confirmLabel: H(y)("rechnungswerk", "Rechnung erstellen"),
					onClose: t[59] ||= (e) => N.value = null,
					onConfirm: fi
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
					onConfirm: mi
				}, {
					default: j(() => [n("label", TA, [n("span", null, W(H(y)("rechnungswerk", "Bezeichnung des Auftrags")), 1), X(n("input", {
						"onUpdate:modelValue": t[60] ||= (e) => ye.value = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						"data-test": "quote-order-title"
					}, null, 512), [[D, ye.value]])])]),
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
					onConfirm: hi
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
					onClose: ti,
					onConfirm: ni
				}, {
					default: j(() => [n("label", EA, [X(n("input", {
						"onUpdate:modelValue": t[63] ||= (e) => ue.value = e,
						type: "checkbox",
						"data-test": "recurring-catch-up"
					}, null, 512), [[at, ue.value]]), B(" " + W(H(y)("rechnungswerk", "Verpasste Termine als Entwürfe nachholen")), 1)])]),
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
					onClose: t[64] ||= (e) => _r(!1),
					onConfirm: t[65] ||= (e) => _r(!0)
				}, null, 8, [
					"open",
					"name",
					"message",
					"cancelLabel",
					"confirmLabel"
				]),
				g.value ? q("", !0) : (Y(), z(S5, {
					key: 22,
					open: tt.value,
					invoice: C.value,
					defaultBody: dn.value,
					saving: Ee.value,
					kind: p.value ? "quote" : "invoice",
					onClose: t[66] ||= (e) => tt.value = !1,
					onSend: gi
				}, null, 8, [
					"open",
					"invoice",
					"defaultBody",
					"saving",
					"kind"
				])),
				g.value ? q("", !0) : (Y(), z(H(bn), {
					key: 23,
					open: nt.value,
					name: H(y)("rechnungswerk", "Vorschau (Entwurf)"),
					size: "large",
					"onUpdate:open": Sr
				}, {
					default: j(() => [rt.value ? (Y(), V("iframe", {
						key: 0,
						src: rt.value,
						class: "preview-frame",
						title: H(y)("rechnungswerk", "Vorschau (Entwurf)")
					}, null, 8, ej)) : q("", !0)]),
					_: 1
				}, 8, ["open", "name"]))
			]);
		};
	}
}), [["__scopeId", "data-v-5b5280b2"]]), nj = { class: "rw-view" }, rj = { class: "rw-view__head" }, ij = { key: 2 }, aj = { class: "rw-filterbar" }, oj = ["onClick"], sj = { class: "rw-chip__n" }, cj = { class: "rw-table-wrap" }, lj = { class: "rw-table" }, uj = { class: "num" }, dj = ["onClick"], fj = { class: "rw-status-cell" }, pj = { class: "rw-qstatus-text" }, mj = { class: "rw-nowrap" }, hj = { class: "num" }, gj = { class: "rw-col-actions" }, _j = { class: "rw-actions" }, vj = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "QuotesView",
	setup(e) {
		let t = hs(), r = _S(), i = E(""), a = [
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
		], o = E("all"), s = (e) => e.quoteStatus === "open" || e.quoteStatus === "expired", c = A(() => {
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
		return (e, s) => (Y(), V("div", nj, [
			n("div", rj, [n("h2", null, W(H(y)("rechnungswerk", "Angebote")), 1), L(H(J), {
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
			}, 8, ["name", "description"])) : H(r).quotes.length > 0 ? (Y(), V("div", ij, [n("div", aj, [(Y(), V(P, null, l(a, (e) => n("button", {
				key: e.key,
				class: K(["rw-chip", { "rw-chip--active": o.value === e.key }]),
				onClick: (t) => o.value = e.key
			}, [B(W(H(y)("rechnungswerk", e.label)) + " ", 1), n("span", sj, W(c.value[e.key]), 1)], 10, oj)), 64))]), n("div", cj, [n("table", lj, [n("thead", null, [n("tr", null, [
				n("th", null, W(H(y)("rechnungswerk", "Status")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Nummer")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Datum")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Gültig bis")), 1),
				n("th", uj, W(H(y)("rechnungswerk", "Brutto")), 1),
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
				n("td", null, [n("span", fj, [(Y(), z(f(m(e.quoteStatus)), {
					size: 20,
					class: K(["rw-sicon", `rw-qsicon--${e.quoteStatus}`]),
					title: h(e.quoteStatus)
				}, null, 8, ["class", "title"])), n("span", pj, W(h(e.quoteStatus)), 1)])]),
				n("td", mj, W(e.number ?? H(y)("rechnungswerk", "(Entwurf)")), 1),
				n("td", null, W(e.recipientName ?? "—"), 1),
				n("td", null, W(g(e.issueDate ?? e.createdAt)), 1),
				n("td", null, [n("span", { class: K({ "rw-amt-overdue": e.quoteStatus === "expired" }) }, W(g(e.validUntil)), 3)]),
				n("td", hj, W(H($)(e.totalCents)), 1),
				n("td", gj, [n("div", _j, [d(e) ? (Y(), z(H(J), {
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
						hS(e);
					}(e.id), ["stop"])
				}, {
					icon: j(() => [L(h0, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				]))])])
			], 10, dj))), 128))])])])])) : q("", !0)
		]));
	}
}), [["__scopeId", "data-v-c26e3d67"]]), yj = {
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
}, bj = ["aria-hidden", "aria-label"], xj = [
	"fill",
	"width",
	"height"
], Sj = { key: 0 }, Cj = /*#__PURE__*/ Z(yj, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", Sj, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" }, null, -1)], 8, xj))], 16, bj);
}]]), wj = {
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
}, Tj = ["aria-hidden", "aria-label"], Ej = [
	"fill",
	"width",
	"height"
], eM = { key: 0 }, tM = /*#__PURE__*/ Z(wj, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", eM, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" }, null, -1)], 8, Ej))], 16, Tj);
}]]), nM = {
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
}, rM = ["aria-hidden", "aria-label"], iM = [
	"fill",
	"width",
	"height"
], aM = { key: 0 }, oM = /*#__PURE__*/ Z(nM, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", aM, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2M15 16L13 20H10L12 16H9V11H15V16M13 9V3.5L18.5 9H13Z" }, null, -1)], 8, iM))], 16, rM);
}]]), sM = {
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
}, cM = ["aria-hidden", "aria-label"], lM = [
	"fill",
	"width",
	"height"
], uM = { key: 0 }, dM = /*#__PURE__*/ Z(sM, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", uM, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z" }, null, -1)], 8, lM))], 16, cM);
}]]), fM = (e) => "?" + new URLSearchParams({
	from: e.from,
	to: e.to,
	basis: e.basis
}).toString(), pM = (e) => _m("/reports" + fM(e)), mM = (e, t) => {
	let n = document.createElement("a");
	n.href = hm(`/reports/${e}`) + fM(t), n.download = "", n.rel = "noopener", n.style.display = "none", document.body.appendChild(n), n.click(), n.remove();
};
// src/utils/reportPeriod.ts
function hM(e) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${String(e.getFullYear()).padStart(4, "0")}-${t}-${n}`;
}
function gM(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r, 12);
}
function _M(e, t) {
	let n = t.getFullYear(), r = t.getMonth();
	switch (e) {
		case "year": return {
			from: hM(new Date(n, 0, 1, 12)),
			to: hM(new Date(n, 11, 31, 12))
		};
		case "quarter": {
			let e = r - r % 3;
			return {
				from: hM(new Date(n, e, 1, 12)),
				to: hM(new Date(n, e + 3, 0, 12))
			};
		}
		case "month": return {
			from: hM(new Date(n, r, 1, 12)),
			to: hM(new Date(n, r + 1, 0, 12))
		};
		case "week": {
			let e = (t.getDay() + 6) % 7, i = new Date(n, r, t.getDate() - e, 12), a = new Date(i.getFullYear(), i.getMonth(), i.getDate() + 6, 12);
			return {
				from: hM(i),
				to: hM(a)
			};
		}
	}
}
function vM(e, t, n) {
	let r = gM(t.from);
	switch (e) {
		case "year": return _M(e, new Date(r.getFullYear() + n, 0, 1, 12));
		case "quarter": return _M(e, new Date(r.getFullYear(), r.getMonth() + 3 * n, 1, 12));
		case "month": return _M(e, new Date(r.getFullYear(), r.getMonth() + n, 1, 12));
		case "week": return _M(e, new Date(r.getFullYear(), r.getMonth(), r.getDate() + 7 * n, 12));
	}
}
function yM(e) {
	let t = new Date(e.getFullYear(), e.getMonth(), e.getDate() + 3 - (e.getDay() + 6) % 7, 12), n = t.getFullYear(), r = new Date(n, 0, 1, 12), i = Math.round((t.getTime() - r.getTime()) / 864e5);
	return {
		week: Math.floor(i / 7) + 1,
		year: n
	};
}
function bM(e) {
	return Math.floor(e.getMonth() / 3) + 1;
}
// src/views/ReportsView.vue?vue&type=script&setup=true&lang.ts
var xM = { class: "rw-view" }, SM = { class: "rw-view__head" }, CM = { class: "rw-toolbar" }, wM = ["aria-label"], TM = ["aria-pressed", "onClick"], EM = ["aria-label"], eN = ["aria-pressed", "onClick"], tN = {
	key: 0,
	class: "rw-toolbar__nav"
}, nN = ["aria-label"], rN = ["aria-label"], iN = {
	key: 1,
	class: "rw-toolbar__nav"
}, aN = {
	class: "rw-period",
	"aria-live": "polite"
}, oN = { class: "rw-period__label" }, sN = { class: "rw-hint" }, cN = { class: "rw-hint" }, lN = ["aria-busy"], uN = { class: "rw-kpi" }, dN = { class: "rw-kpi__lab" }, fN = { class: "rw-kpi__num" }, pN = { class: "rw-kpi" }, mN = { class: "rw-kpi__lab" }, hN = { class: "rw-kpi__num" }, gN = { class: "rw-kpi" }, _N = { class: "rw-kpi__lab" }, vN = { class: "rw-kpi__num" }, yN = { class: "rw-kpi" }, bN = { class: "rw-kpi__lab" }, xN = { class: "rw-kpi__num" }, SN = ["aria-busy"], CN = { class: "rw-section" }, wN = { class: "rw-table-wrap" }, TN = { class: "rw-table" }, EN = { class: "num" }, eP = { class: "num" }, tP = { class: "num" }, nP = { class: "num" }, rP = { class: "num" }, iP = { class: "num" }, aP = { class: "rw-report-sum" }, oP = { class: "num" }, sP = { class: "num" }, cP = { class: "num" }, lP = {
	key: 0,
	class: "rw-section"
}, uP = { class: "rw-table-wrap" }, dP = { class: "rw-table" }, fP = { class: "num" }, pP = { class: "num" }, mP = { class: "num" }, hP = { class: "num" }, gP = { class: "num" }, _P = { class: "num" }, vP = { class: "num" }, yP = { class: "num" }, bP = { class: "rw-section" }, xP = { class: "rw-table-wrap" }, SP = { class: "rw-table" }, CP = { class: "num" }, wP = { class: "num" }, TP = { class: "num" }, EP = ["onClick"], eF = {
	key: 0,
	class: "rw-pill"
}, tF = {
	key: 1,
	class: "rw-pill"
}, nF = {
	key: 2,
	class: "rw-pill"
}, rF = {
	key: 3,
	class: "rw-pill"
}, iF = {
	key: 4,
	class: "rw-subline"
}, aF = {
	key: 0,
	class: "rw-subline"
}, oF = { class: "num" }, sF = { class: "num" }, cF = { class: "num" }, lF = /* @__PURE__ */ U({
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
		}], i = hs(), a = w2(), o = E(/* @__PURE__ */ new Date()), s = E("year"), c = E("issue"), u = E(_M("year", o.value)), d = E(u.value.from), f = E(u.value.to), p = E(null), h = E(!1), g = E(""), _ = A(() => s.value === "custom" ? !d.value || !f.value || d.value > f.value ? null : {
			from: d.value,
			to: f.value,
			basis: c.value
		} : {
			...u.value,
			basis: c.value
		}), v = A(() => s.value === "custom" && !!d.value && !!f.value && d.value > f.value), b = A(() => _.value !== null && !!p.value && p.value.rows.length > 0);
		function x(e) {
			e === "custom" ? s.value !== "custom" && (d.value = u.value.from, f.value = u.value.to) : u.value = _M(e, o.value), s.value = e;
		}
		function S(e) {
			s.value !== "custom" && (u.value = vM(s.value, u.value, e));
		}
		let ee = A(() => s.value === "custom" || u.value.from === _M(s.value, o.value).from), te = (e) => gM(e).toLocaleDateString();
		function ne(e) {
			return gM(`${e}-01`).toLocaleDateString(void 0, {
				month: "long",
				year: "numeric"
			});
		}
		let C = A(() => {
			let e = gM(u.value.from);
			switch (s.value) {
				case "year": return String(e.getFullYear());
				case "quarter": return y("rechnungswerk", "{quarter}. Quartal {year}", {
					quarter: String(bM(e)),
					year: String(e.getFullYear())
				});
				case "month": return ne(u.value.from.slice(0, 7));
				case "week": {
					let { week: t, year: n } = yM(e);
					return y("rechnungswerk", "KW {week}/{year}", {
						week: String(t),
						year: String(n)
					});
				}
				default: return "";
			}
		}), T = A(() => `${te(u.value.from)} – ${te(u.value.to)}`), re = A(() => c.value === "payment" ? y("rechnungswerk", "Was im Zeitraum bezahlt wurde (Ist-Versteuerung, EÜR).") : y("rechnungswerk", "Was im Zeitraum in Rechnung gestellt wurde, Stornos abgezogen.")), ie = A(() => c.value === "payment" ? y("rechnungswerk", "In diesem Zeitraum ist keine Rechnung als bezahlt markiert.") : y("rechnungswerk", "In diesem Zeitraum wurde keine Rechnung festgeschrieben.")), ae = 0;
		async function oe() {
			let e = _.value;
			if (e === null) return;
			let t = ++ae;
			h.value = !0, g.value = "";
			try {
				let n = await pM(e);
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
			e && (o.value = gM(e), s.value !== "custom" && (u.value = _M(s.value, o.value))), w(_, oe), await oe();
		});
		function se(e) {
			_.value !== null && mM(e, _.value);
		}
		return (e, a) => (Y(), V("div", xM, [
			n("div", SM, [n("h2", null, W(H(y)("rechnungswerk", "Auswertung")), 1), L(H(m), {
				menuName: H(y)("rechnungswerk", "Exportieren"),
				disabled: !b.value
			}, {
				icon: j(() => [L(h0, { size: 20 })]),
				default: j(() => [L(H(ge), {
					closeAfterClick: !0,
					onClick: a[0] ||= (e) => se("csv")
				}, {
					icon: j(() => [L(oM, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Als CSV")), 1)]),
					_: 1
				}), L(H(ge), {
					closeAfterClick: !0,
					onClick: a[1] ||= (e) => se("pdf")
				}, {
					icon: j(() => [L(dM, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Als PDF")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, ["menuName", "disabled"])]),
			n("div", CM, [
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
				}, W(H(y)("rechnungswerk", e.label)), 11, TM)), 64))], 8, wM),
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
				}, W(H(y)("rechnungswerk", e.label)), 11, eN)), 64))], 8, EM),
				s.value === "custom" ? (Y(), V("div", tN, [
					X(n("input", {
						"onUpdate:modelValue": a[2] ||= (e) => d.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": H(y)("rechnungswerk", "Von")
					}, null, 8, nN), [[D, d.value]]),
					a[7] ||= n("span", null, "–", -1),
					X(n("input", {
						"onUpdate:modelValue": a[3] ||= (e) => f.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": H(y)("rechnungswerk", "Bis")
					}, null, 8, rN), [[D, f.value]])
				])) : (Y(), V("div", iN, [
					L(H(J), {
						variant: "tertiary",
						"aria-label": H(y)("rechnungswerk", "Vorheriger Zeitraum"),
						title: H(y)("rechnungswerk", "Vorheriger Zeitraum"),
						onClick: a[4] ||= (e) => S(-1)
					}, {
						icon: j(() => [L(Cj, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					n("div", aN, [n("span", oN, W(C.value), 1), n("span", sN, W(T.value), 1)]),
					L(H(J), {
						variant: "tertiary",
						"aria-label": H(y)("rechnungswerk", "Nächster Zeitraum"),
						title: H(y)("rechnungswerk", "Nächster Zeitraum"),
						onClick: a[5] ||= (e) => S(1)
					}, {
						icon: j(() => [L(tM, { size: 20 })]),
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
			n("p", cN, W(re.value), 1),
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
				n("div", uN, [n("div", dN, W(H(y)("rechnungswerk", "Netto")), 1), n("div", fN, W(H($)(p.value.totals.netCents)), 1)]),
				n("div", pN, [n("div", mN, W(H(y)("rechnungswerk", "USt")), 1), n("div", hN, W(H($)(p.value.totals.taxCents)), 1)]),
				n("div", gN, [n("div", _N, W(H(y)("rechnungswerk", "Brutto")), 1), n("div", vN, W(H($)(p.value.totals.grossCents)), 1)]),
				n("div", yN, [n("div", bN, W(H(y)("rechnungswerk", "Belege")), 1), n("div", xN, W(p.value.totals.count), 1)])
			], 10, lN), p.value.rows.length === 0 ? (Y(), z(H(be), {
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
				n("section", CN, [n("h3", null, W(H(y)("rechnungswerk", "Nach Steuersatz")), 1), n("div", wN, [n("table", TN, [n("thead", null, [n("tr", null, [
					n("th", null, W(H(y)("rechnungswerk", "Steuerfall")), 1),
					n("th", EN, W(H(y)("rechnungswerk", "Netto")), 1),
					n("th", eP, W(H(y)("rechnungswerk", "USt")), 1),
					n("th", tP, W(H(y)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(Y(!0), V(P, null, l(p.value.taxGroups, (e) => (Y(), V("tr", { key: `${e.category}:${e.rateBp}` }, [
					n("td", null, W(e.label), 1),
					n("td", nP, W(H($)(e.netCents)), 1),
					n("td", rP, W(H($)(e.taxCents)), 1),
					n("td", iP, W(H($)(e.netCents + e.taxCents)), 1)
				]))), 128)), n("tr", aP, [
					n("td", null, W(H(y)("rechnungswerk", "Summe")), 1),
					n("td", oP, W(H($)(p.value.totals.netCents)), 1),
					n("td", sP, W(H($)(p.value.totals.taxCents)), 1),
					n("td", cP, W(H($)(p.value.totals.grossCents)), 1)
				])])])])]),
				p.value.months.length > 1 ? (Y(), V("section", lP, [n("h3", null, W(H(y)("rechnungswerk", "Nach Monat")), 1), n("div", uP, [n("table", dP, [n("thead", null, [n("tr", null, [
					n("th", null, W(H(y)("rechnungswerk", "Monat")), 1),
					n("th", fP, W(H(y)("rechnungswerk", "Belege")), 1),
					n("th", pP, W(H(y)("rechnungswerk", "Netto")), 1),
					n("th", mP, W(H(y)("rechnungswerk", "USt")), 1),
					n("th", hP, W(H(y)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(Y(!0), V(P, null, l(p.value.months, (e) => (Y(), V("tr", { key: e.month }, [
					n("td", null, W(ne(e.month)), 1),
					n("td", gP, W(e.count), 1),
					n("td", _P, W(H($)(e.netCents)), 1),
					n("td", vP, W(H($)(e.taxCents)), 1),
					n("td", yP, W(H($)(e.grossCents)), 1)
				]))), 128))])])])])) : q("", !0),
				n("section", bP, [n("h3", null, W(H(y)("rechnungswerk", "Belege")), 1), n("div", xP, [n("table", SP, [n("thead", null, [n("tr", null, [
					n("th", null, W(c.value === "payment" ? H(y)("rechnungswerk", "Zahldatum") : H(y)("rechnungswerk", "Rechnungsdatum")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Nummer")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
					n("th", CP, W(H(y)("rechnungswerk", "Netto")), 1),
					n("th", wP, W(H(y)("rechnungswerk", "USt")), 1),
					n("th", TP, W(H(y)("rechnungswerk", "Brutto")), 1)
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
						e.billingKind === "partial" ? (Y(), V("span", eF, W(H(y)("rechnungswerk", "Abschlag")), 1)) : e.billingKind === "final" ? (Y(), V("span", tF, W(H(y)("rechnungswerk", "Schlussrechnung")), 1)) : q("", !0),
						e.invoiceType === "cancellation" ? (Y(), V("span", nF, W(H(y)("rechnungswerk", "Storno")), 1)) : e.status === "cancelled" ? (Y(), V("span", rF, W(H(y)("rechnungswerk", "Storniert")), 1)) : q("", !0),
						e.billingKind === "partial" && c.value !== "payment" ? (Y(), V("div", iF, W(H(y)("rechnungswerk", "zählt am Zahlungstag")), 1)) : q("", !0)
					]),
					n("td", null, [B(W(e.recipientName ?? "—") + " ", 1), e.taxLabel ? (Y(), V("div", aF, W(e.taxLabel), 1)) : q("", !0)]),
					n("td", oF, W(H($)(e.netCents)), 1),
					n("td", sF, W(H($)(e.taxCents)), 1),
					n("td", cF, W(H($)(e.grossCents)), 1)
				], 8, EP))), 128))])])])])
			], 10, SN))], 64)) : q("", !0)
		]));
	}
}), uF = { class: "product-modal" }, dF = { class: "field" }, fF = { class: "field" }, pF = { class: "field-row" }, mF = { class: "field" }, hF = ["value"], gF = { class: "field" }, _F = { class: "field" }, vF = ["value"], yF = { class: "field" }, bF = ["placeholder"], xF = { class: "hint" }, SF = { class: "actions" }, CF = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "ProductEditModal",
	props: {
		open: { type: Boolean },
		product: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = w2(), i = e, a = t, o = E(null), s = Tn({
			name: "",
			description: "",
			defaultUnitCode: "C62",
			defaultUnitLabel: "",
			defaultTaxRateBp: 1900
		}), c = E("0,00");
		function u() {
			h1(c.value) !== null && (c.value = S1(C1(c.value)));
		}
		let d = A(() => i.product ? y("rechnungswerk", "Produkt bearbeiten") : y("rechnungswerk", "Produkt anlegen")), f = A(() => s.name.trim() !== "");
		w(() => i.open, (e) => {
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
			onKeydown: i[7] ||= re((e) => H(Em)(e, () => t.$emit("close")), ["esc"]),
			onClose: i[8] ||= (e) => t.$emit("close")
		}, {
			default: j(() => [n("div", uF, [
				n("h2", null, W(d.value), 1),
				n("label", dF, [n("span", null, W(H(y)("rechnungswerk", "Name")) + " *", 1), X(n("input", {
					ref_key: "nameInput",
					ref: o,
					"onUpdate:modelValue": i[0] ||= (e) => s.name = e,
					class: "input",
					type: "text"
				}, null, 512), [[D, s.name]])]),
				n("label", fF, [n("span", null, W(H(y)("rechnungswerk", "Beschreibung")), 1), X(n("textarea", {
					"onUpdate:modelValue": i[1] ||= (e) => s.description = e,
					class: "input",
					rows: "2"
				}, null, 512), [[D, s.description]])]),
				n("div", pF, [
					n("label", mF, [n("span", null, W(H(y)("rechnungswerk", "Einheit")), 1), X(n("select", {
						"onUpdate:modelValue": i[2] ||= (e) => s.defaultUnitCode = e,
						class: "input"
					}, [(Y(!0), V(P, null, l(H(o2), (e) => (Y(), V("option", {
						key: e,
						value: e
					}, W(H(y)("rechnungswerk", H(s2)[e])), 9, hF))), 128))], 512), [[S, s.defaultUnitCode]])]),
					n("label", gF, [n("span", null, W(H(y)("rechnungswerk", "Standard-Preis (€)")), 1), X(n("input", {
						"onUpdate:modelValue": i[3] ||= (e) => c.value = e,
						class: "input",
						type: "text",
						inputmode: "decimal",
						onBlur: u
					}, null, 544), [[D, c.value]])]),
					n("label", _F, [n("span", null, W(H(y)("rechnungswerk", "USt-Satz")), 1), X(n("select", {
						"onUpdate:modelValue": i[4] ||= (e) => s.defaultTaxRateBp = e,
						class: "input"
					}, [(Y(!0), V(P, null, l(H(r).rateOptions(s.defaultTaxRateBp), (e) => (Y(), V("option", {
						key: e.rateBp,
						value: e.rateBp
					}, W(H(T1)(e.rateBp)), 9, vF))), 128))], 512), [[
						S,
						s.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])
				]),
				n("label", yF, [
					n("span", null, W(H(y)("rechnungswerk", "Eigene Einheit (optional)")), 1),
					X(n("input", {
						"onUpdate:modelValue": i[5] ||= (e) => s.defaultUnitLabel = e,
						class: "input",
						type: "text",
						maxlength: "64",
						placeholder: H(y)("rechnungswerk", "z. B. Personen, Sitzung")
					}, null, 8, bF), [[D, s.defaultUnitLabel]]),
					n("span", xF, W(H(y)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF. In der E-Rechnung wird die Einheit generisch (Stück) abgebildet, damit sie gültig bleibt.")), 1)
				]),
				n("div", SF, [L(H(J), { onClick: i[6] ||= (e) => t.$emit("close") }, {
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
}), [["__scopeId", "data-v-03ba6684"]]), wF = { class: "rw-view" }, TF = { class: "rw-view__head" }, EF = {
	key: 2,
	class: "rw-table-wrap"
}, eI = { class: "rw-table" }, tI = { class: "num" }, nI = { class: "num" }, rI = ["onClick"], iI = {
	key: 0,
	class: "rw-muted"
}, aI = { class: "num" }, oI = { class: "num" }, sI = { class: "rw-col-actions" }, cI = { class: "rw-actions" }, lI = /* @__PURE__ */ U({
	__name: "ProductsView",
	setup(e) {
		let t = oC(), r = E(!1), i = E(null), a = E(null), o = E(""), s = (e) => s2[e] ?? e;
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
		return (e, c) => (Y(), V("div", wF, [
			n("div", TF, [n("h2", null, W(H(y)("rechnungswerk", "Produkte")), 1), L(H(J), {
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
			}, 8, ["name", "description"])) : H(t).products.length > 0 ? (Y(), V("div", EF, [n("table", eI, [n("thead", null, [n("tr", null, [
				n("th", null, W(H(y)("rechnungswerk", "Name")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Einheit")), 1),
				n("th", tI, W(H(y)("rechnungswerk", "Preis")), 1),
				n("th", nI, W(H(y)("rechnungswerk", "USt")), 1),
				c[2] ||= n("th", { class: "num" }, null, -1)
			])]), n("tbody", null, [(Y(!0), V(P, null, l(H(t).products, (e) => (Y(), V("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => function(e) {
					i.value = e, r.value = !0;
				}(e)
			}, [
				n("td", null, [B(W(e.name) + " ", 1), e.description ? (Y(), V("div", iI, W(e.description), 1)) : q("", !0)]),
				n("td", null, W(e.defaultUnitLabel || H(y)("rechnungswerk", s(e.defaultUnitCode))), 1),
				n("td", aI, W(H(w1)(e.defaultPriceE4)), 1),
				n("td", oI, W(H(T1)(e.defaultTaxRateBp)), 1),
				n("td", sI, [n("div", cI, [L(H(J), {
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
			], 8, rI))), 128))])])])) : q("", !0),
			L(CF, {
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
}), uI = {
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
}, dI = ["aria-hidden", "aria-label"], fI = [
	"fill",
	"width",
	"height"
], pI = { key: 0 }, mI = /*#__PURE__*/ Z(uI, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", pI, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z" }, null, -1)], 8, fI))], 16, dI);
}]]), hI = { class: "snippet-modal" }, gI = { class: "field" }, _I = ["placeholder"], vI = { class: "field-row" }, yI = { class: "field" }, bI = ["value"], xI = { class: "field" }, SI = ["value"], CI = { class: "field" }, wI = { class: "hint" }, TI = { class: "actions" }, EI = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "TextSnippetEditModal",
	props: {
		open: { type: Boolean },
		snippet: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = ["invoice", "quote"], i = ["opening", "closing"], a = e, o = t, s = E(null), c = Tn({
			label: "",
			docType: "invoice",
			slot: "opening",
			content: "",
			isDefault: !1
		}), u = A(() => a.snippet ? y("rechnungswerk", "Textbaustein bearbeiten") : y("rechnungswerk", "Textbaustein anlegen")), d = A(() => c.label.trim() !== "");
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
		return (t, a) => e.open ? (Y(), z(H(_r), {
			key: 0,
			name: u.value,
			onKeydown: a[6] ||= re((e) => H(Em)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[7] ||= (e) => t.$emit("close")
		}, {
			default: j(() => [n("div", hI, [
				n("h2", null, W(u.value), 1),
				n("label", gI, [n("span", null, W(H(y)("rechnungswerk", "Name")) + " *", 1), X(n("input", {
					ref_key: "nameInput",
					ref: s,
					"onUpdate:modelValue": a[0] ||= (e) => c.label = e,
					class: "input",
					type: "text",
					placeholder: H(y)("rechnungswerk", "z. B. Neukunde, Mahnfreundlich")
				}, null, 8, _I), [[D, c.label]])]),
				n("div", vI, [n("label", yI, [n("span", null, W(H(y)("rechnungswerk", "Dokument")), 1), X(n("select", {
					"onUpdate:modelValue": a[1] ||= (e) => c.docType = e,
					class: "input"
				}, [(Y(), V(P, null, l(r, (e) => n("option", {
					key: e,
					value: e
				}, W(H(y)("rechnungswerk", H(u2)[e])), 9, bI)), 64))], 512), [[S, c.docType]])]), n("label", xI, [n("span", null, W(H(y)("rechnungswerk", "Textbereich")), 1), X(n("select", {
					"onUpdate:modelValue": a[2] ||= (e) => c.slot = e,
					class: "input"
				}, [(Y(), V(P, null, l(i, (e) => n("option", {
					key: e,
					value: e
				}, W(H(y)("rechnungswerk", H(d2)[e])), 9, SI)), 64))], 512), [[S, c.slot]])])]),
				n("label", CI, [n("span", null, W(H(y)("rechnungswerk", "Text")), 1), X(n("textarea", {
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
				n("p", wI, W(H(y)("rechnungswerk", "Der Standard-Baustein füllt neue Dokumente dieses Typs automatisch vor. Je Dokument und Textbereich gibt es genau einen Standard.")), 1),
				n("div", TI, [L(H(J), { onClick: a[5] ||= (e) => t.$emit("close") }, {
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
}), [["__scopeId", "data-v-b60fbea6"]]), eL = { class: "rw-view" }, tL = { class: "rw-view__head" }, nL = { class: "rw-muted rw-intro" }, rL = {
	key: 2,
	class: "rw-snippet-groups"
}, iL = { class: "rw-snippet-group__head" }, aL = { class: "rw-table-wrap" }, oL = { class: "rw-table" }, sL = ["onClick"], cL = {
	key: 0,
	class: "rw-muted rw-snippet-content"
}, lL = { class: "rw-snippet-actions" }, uL = { class: "rw-actions" }, dL = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "TextSnippetsView",
	setup(e) {
		let t = fC(), r = ["invoice", "quote"], i = ["opening", "closing"], a = A(() => {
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
		}), o = E(!1), s = E(null), c = E(null), u = E("");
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
		return (e, r) => (Y(), V("div", eL, [
			n("div", tL, [n("h2", null, W(H(y)("rechnungswerk", "Textbausteine")), 1), L(H(J), {
				variant: "primary",
				onClick: f
			}, {
				icon: j(() => [L(u0, { size: 20 })]),
				default: j(() => [B(" " + W(H(y)("rechnungswerk", "Textbaustein anlegen")), 1)]),
				_: 1
			})]),
			n("p", nL, W(H(y)("rechnungswerk", "Pflege wiederverwendbare Anrede-/Einleitungs- und Schlusstexte – getrennt für Rechnungen und Angebote. Beim Anlegen eines Dokuments füllt der jeweilige Standard-Baustein die Texte vor; weitere Bausteine lassen sich im Editor per Klick einfügen.")), 1),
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
			}, 8, ["name", "description"])) : H(t).snippets.length > 0 ? (Y(), V("div", rL, [(Y(!0), V(P, null, l(a.value, (e) => (Y(), V("section", {
				key: e.key,
				class: "rw-snippet-group"
			}, [n("h3", iL, [
				B(W(H(y)("rechnungswerk", H(u2)[e.docType])) + " ", 1),
				r[2] ||= n("span", { class: "rw-snippet-group__sep" }, "–", -1),
				B(" " + W(H(y)("rechnungswerk", H(d2)[e.slot])), 1)
			]), n("div", aL, [n("table", oL, [n("tbody", null, [(Y(!0), V(P, null, l(e.items, (e) => (Y(), V("tr", {
				key: e.id,
				class: "rw-row-clickable rw-snippet-row",
				onClick: (t) => function(e) {
					s.value = e, o.value = !0;
				}(e)
			}, [n("td", null, [n("strong", null, W(e.label), 1), e.content ? (Y(), V("div", cL, W(e.content), 1)) : q("", !0)]), n("td", lL, [n("div", uL, [L(H(J), {
				variant: "tertiary",
				"aria-label": e.isDefault ? H(y)("rechnungswerk", "Standard-Vorlage") : H(y)("rechnungswerk", "Als Standard festlegen"),
				title: e.isDefault ? H(y)("rechnungswerk", "Standard-Vorlage") : H(y)("rechnungswerk", "Als Standard festlegen"),
				onClick: F((t) => p(e), ["stop"])
			}, {
				icon: j(() => [e.isDefault ? (Y(), z(lm, {
					key: 0,
					size: 20,
					class: "rw-star rw-star--active"
				})) : (Y(), z(mI, {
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
			])])])], 8, sL))), 128))])])])]))), 128))])) : q("", !0),
			L(EI, {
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
}), [["__scopeId", "data-v-c438c8e2"]]), fL = {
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
}, pL = ["aria-hidden", "aria-label"], mL = [
	"fill",
	"width",
	"height"
], hL = { key: 0 }, gL = /*#__PURE__*/ Z(fL, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", hL, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14" }, null, -1)], 8, mL))], 16, pL);
}]]), _L = { class: "rw-mandates" }, vL = {
	key: 1,
	class: "rw-mandates__wrap"
}, yL = { class: "rw-mandates__table" }, bL = { class: "rw-mandates__muted" }, xL = { class: "rw-mandates__iban" }, SL = {
	key: 2,
	class: "rw-mandates__muted"
}, CL = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "CustomerMandates",
	props: { customerId: {} },
	setup(e) {
		let t = e, r = E([]), i = E(!1), a = E(!1), o = E(""), s = E(null);
		async function c() {
			try {
				r.value = await d7(t.customerId), o.value = "";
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
					await p7(e.id), await c();
				} catch (e) {
					o.value = e.message ?? y("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					a.value = !1;
				}
			}
		}
		return w(() => t.customerId, c), vr(c), (e, t) => (Y(), V("div", _L, [
			o.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : q("", !0),
			r.value.length > 0 ? (Y(), V("div", vL, [n("table", yL, [n("thead", null, [n("tr", null, [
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
					n("td", null, [B(W(e.scheme === "B2B" ? y("rechnungswerk", "Firmenlastschrift") : y("rechnungswerk", "Basislastschrift")) + " ", 1), n("div", bL, W(e.recurring ? H(y)("rechnungswerk", "wiederkehrend") : H(y)("rechnungswerk", "einmalig")), 1)]),
					n("td", null, [B(W(e.accountHolder) + " ", 1), n("div", xL, W(e.ibanMasked), 1)]),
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
			}), 128))])])])) : i.value ? (Y(), V("p", SL, W(H(y)("rechnungswerk", "Für diesen Kunden sind keine SEPA-Mandate hinterlegt.")), 1)) : q("", !0),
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
}), [["__scopeId", "data-v-4c6d9efd"]]), wL = { class: "customer-modal" }, TL = { class: "form-section" }, EL = { class: "row" }, eR = { class: "field" }, tR = { class: "field" }, nR = { class: "row" }, rR = { class: "field" }, iR = { class: "field" }, aR = { class: "hint" }, oR = { class: "form-section" }, sR = { class: "field" }, cR = ["placeholder"], lR = { class: "hint" }, uR = { class: "field" }, dR = { class: "row" }, fR = { class: "field" }, pR = { class: "field" }, mR = { class: "row" }, hR = { class: "field" }, gR = { class: "form-section" }, _R = { class: "row" }, vR = { class: "field" }, yR = { class: "field" }, bR = { class: "field" }, xR = { class: "form-section" }, SR = { class: "field" }, CR = { class: "row" }, wR = { class: "field" }, TR = { class: "field" }, ER = { class: "field" }, ez = {
	key: 0,
	class: "form-section"
}, tz = { class: "hint" }, nz = { class: "form-section" }, rz = { class: "row" }, iz = { class: "field" }, az = { class: "field" }, oz = { value: "" }, sz = ["value"], cz = { class: "field" }, lz = { class: "actions" }, uz = /*#__PURE__*/ Z(/* @__PURE__ */ U({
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
		let r = w2(), i = C_(), a = e, o = t, s = E(null), c = () => ({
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
		}), u = Tn(c()), d = E(""), f = E(""), p = A(() => a.customer ? y("rechnungswerk", "Kunde bearbeiten") : y("rechnungswerk", "Kunde anlegen")), m = A(() => {
			let e = u.customerNumber.trim().toLowerCase();
			return e !== "" && (a.takenNumbers ?? []).includes(e);
		}), h = A(() => u.customerNumber.trim() !== "" && u.name.trim() !== "" && !m.value);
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
		return (t, a) => e.open ? (Y(), z(H(_r), {
			key: 0,
			name: p.value,
			onKeydown: a[20] ||= re((e) => H(Em)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[21] ||= (e) => t.$emit("close")
		}, {
			default: j(() => [n("div", wL, [
				n("h2", null, W(p.value), 1),
				n("div", TL, [
					n("h3", null, W(H(y)("rechnungswerk", "Stammdaten")), 1),
					n("div", EL, [n("label", eR, [n("span", null, W(H(y)("rechnungswerk", "Kundennr.")) + " *", 1), X(n("input", {
						ref_key: "numberInput",
						ref: s,
						"onUpdate:modelValue": a[0] ||= (e) => u.customerNumber = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.customerNumber]])]), n("label", tR, [n("span", null, W(H(y)("rechnungswerk", "Name / Firma")) + " *", 1), X(n("input", {
						"onUpdate:modelValue": a[1] ||= (e) => u.name = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.name]])])]),
					m.value ? (Y(), z(H(Q), {
						key: 0,
						type: "error",
						text: H(y)("rechnungswerk", "Die Kundennummer {number} ist bereits vergeben. Bitte eine andere wählen.", { number: u.customerNumber.trim() })
					}, null, 8, ["text"])) : q("", !0),
					n("div", nR, [n("label", rR, [n("span", null, W(H(y)("rechnungswerk", "USt-IdNr.")), 1), X(n("input", {
						"onUpdate:modelValue": a[2] ||= (e) => u.vatId = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.vatId]])]), n("label", iR, [
						n("span", null, W(H(y)("rechnungswerk", "Lieferantennummer")), 1),
						X(n("input", {
							"onUpdate:modelValue": a[3] ||= (e) => u.supplierNumber = e,
							class: "input",
							type: "text"
						}, null, 512), [[D, u.supplierNumber]]),
						n("span", aR, W(H(y)("rechnungswerk", "Die Nummer, unter der dieser Kunde uns als Lieferanten führt. Erscheint auf Rechnung und Angebot und in der E-Rechnung.")), 1)
					])])
				]),
				n("div", oR, [
					n("h3", null, W(H(y)("rechnungswerk", "Anschrift")), 1),
					n("label", sR, [
						n("span", null, W(H(y)("rechnungswerk", "Adresszusatz")), 1),
						X(n("input", {
							"onUpdate:modelValue": a[4] ||= (e) => u.addressAddition = e,
							class: "input",
							type: "text",
							placeholder: H(y)("rechnungswerk", "z. Hd. Frau Meyer, Gebäude B, c/o\xA0…")
						}, null, 8, cR), [[D, u.addressAddition]]),
						n("span", lR, W(H(y)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					]),
					n("label", uR, [n("span", null, W(H(y)("rechnungswerk", "Straße & Hausnummer")), 1), X(n("input", {
						"onUpdate:modelValue": a[5] ||= (e) => u.address = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.address]])]),
					n("div", dR, [n("label", fR, [n("span", null, W(H(y)("rechnungswerk", "PLZ")), 1), X(n("input", {
						"onUpdate:modelValue": a[6] ||= (e) => u.postalCode = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.postalCode]])]), n("label", pR, [n("span", null, W(H(y)("rechnungswerk", "Ort")), 1), X(n("input", {
						"onUpdate:modelValue": a[7] ||= (e) => u.city = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.city]])])]),
					n("div", mR, [n("label", hR, [n("span", null, W(H(y)("rechnungswerk", "Land")), 1), L(eb, {
						modelValue: u.country,
						"onUpdate:modelValue": a[8] ||= (e) => u.country = e,
						selectClass: "input"
					}, null, 8, ["modelValue"])])])
				]),
				n("div", gR, [
					n("h3", null, W(H(y)("rechnungswerk", "Ansprechpartner & Kontakt")), 1),
					n("div", _R, [n("label", vR, [n("span", null, W(H(y)("rechnungswerk", "Ansprechpartner")), 1), X(n("input", {
						"onUpdate:modelValue": a[9] ||= (e) => u.contactPerson = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.contactPerson]])]), n("label", yR, [n("span", null, W(H(y)("rechnungswerk", "Telefon")), 1), X(n("input", {
						"onUpdate:modelValue": a[10] ||= (e) => u.phone = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.phone]])])]),
					n("label", bR, [n("span", null, W(H(y)("rechnungswerk", "E-Mail (für Rechnungsversand)")), 1), X(n("input", {
						"onUpdate:modelValue": a[11] ||= (e) => u.email = e,
						class: "input",
						type: "email"
					}, null, 512), [[D, u.email]])])
				]),
				n("div", xR, [
					n("h3", null, W(H(y)("rechnungswerk", "Bankverbindung")), 1),
					n("label", SR, [n("span", null, W(H(y)("rechnungswerk", "Kontoinhaber")), 1), X(n("input", {
						"onUpdate:modelValue": a[12] ||= (e) => u.bankAccountHolder = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.bankAccountHolder]])]),
					n("div", CR, [n("label", wR, [n("span", null, W(H(y)("rechnungswerk", "IBAN")), 1), X(n("input", {
						"onUpdate:modelValue": a[13] ||= (e) => u.iban = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.iban]])]), n("label", TR, [n("span", null, W(H(y)("rechnungswerk", "BIC")), 1), X(n("input", {
						"onUpdate:modelValue": a[14] ||= (e) => u.bic = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.bic]])])]),
					n("label", ER, [n("span", null, W(H(y)("rechnungswerk", "Bank")), 1), X(n("input", {
						"onUpdate:modelValue": a[15] ||= (e) => u.bankName = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.bankName]])])
				]),
				e.customer && H(i) ? (Y(), V("div", ez, [
					n("h3", null, W(H(y)("rechnungswerk", "SEPA-Mandate")), 1),
					n("p", tz, W(H(y)("rechnungswerk", "Mandate kommen über die Schnittstelle herein. Hier lassen sie sich ansehen und widerrufen.")), 1),
					L(CL, { customerId: e.customer.id }, null, 8, ["customerId"])
				])) : q("", !0),
				n("div", nz, [
					n("h3", null, W(H(y)("rechnungswerk", "Vorgaben für neue Rechnungen")), 1),
					n("div", rz, [n("label", iz, [n("span", null, W(H(y)("rechnungswerk", "Zahlungsziel (Tage)")), 1), X(n("input", {
						"onUpdate:modelValue": a[16] ||= (e) => d.value = e,
						class: "input",
						type: "number",
						min: "0",
						inputmode: "numeric"
					}, null, 512), [[D, d.value]])]), n("label", az, [n("span", null, W(H(y)("rechnungswerk", "Standard-Steuersatz")), 1), X(n("select", {
						"onUpdate:modelValue": a[17] ||= (e) => f.value = e,
						class: "input"
					}, [n("option", oz, W(H(y)("rechnungswerk", "— keine Vorgabe —")), 1), (Y(!0), V(P, null, l(H(r).rateOptions(f.value === "" ? null : Number(f.value)), (e) => (Y(), V("option", {
						key: e.rateBp,
						value: String(e.rateBp)
					}, W(H(T1)(e.rateBp)), 9, sz))), 128))], 512), [[S, f.value]])])]),
					n("label", cz, [n("span", null, W(H(y)("rechnungswerk", "Notiz (intern, nicht auf der Rechnung)")), 1), X(n("textarea", {
						"onUpdate:modelValue": a[18] ||= (e) => u.note = e,
						class: "input",
						rows: "2"
					}, null, 512), [[D, u.note]])])
				]),
				n("div", lz, [L(H(J), { onClick: a[19] ||= (e) => t.$emit("close") }, {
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
}), [["__scopeId", "data-v-51384b8f"]]), dz = { class: "rw-view" }, fz = { class: "rw-view__head" }, pz = { class: "rw-view__actions" }, mz = {
	key: 2,
	class: "rw-table-wrap"
}, hz = { class: "rw-table" }, gz = ["onClick"], _z = { class: "rw-muted" }, vz = {
	key: 0,
	class: "rw-muted"
}, yz = { class: "rw-col-actions" }, bz = { class: "rw-actions" }, xz = { class: "rw-import" }, Sz = { class: "rw-muted" }, Cz = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "CustomersView",
	setup(e) {
		let t = ab(), r = E(!1), i = E(null), a = E(null), o = E(null), s = E(!1), c = E(""), u = E(""), d = E(!1), f = A(() => t.customers.filter((e) => e.id !== i.value?.id).map((e) => e.customerNumber.trim().toLowerCase()));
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
		return (e, p) => (Y(), V("div", dz, [
			n("div", fz, [n("h2", null, W(H(y)("rechnungswerk", "Kunden")), 1), n("div", pz, [L(H(J), { onClick: h }, {
				icon: j(() => [L(gL, { size: 20 })]),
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
			}, 8, ["name", "description"])) : H(t).customers.length > 0 ? (Y(), V("div", mz, [n("table", hz, [n("thead", null, [n("tr", null, [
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
				n("td", _z, W(e.customerNumber), 1),
				n("td", null, [B(W(e.name) + " ", 1), e.contactPerson || e.vatId ? (Y(), V("div", vz, W([e.contactPerson, e.vatId].filter(Boolean).join(" · ")), 1)) : q("", !0)]),
				n("td", null, W([e.postalCode, e.city].filter(Boolean).join(" ")), 1),
				n("td", yz, [n("div", bz, [L(H(J), {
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
			], 8, gz))), 128))])])])) : q("", !0),
			L(uz, {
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
				onKeydown: p[2] ||= re((e) => H(Em)(e, () => s.value = !1), ["esc"]),
				onClose: p[3] ||= (e) => s.value = !1
			}, {
				default: j(() => [n("div", xz, [n("p", Sz, W(H(y)("rechnungswerk", "Einmaliger Import als Kopie – danach ist der Kunde unabhängig in RechnungsWerk. Kein automatischer Abgleich.")), 1), L(x6, {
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
}), [["__scopeId", "data-v-4a598f1b"]]), wz = {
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
}, Tz = ["aria-hidden", "aria-label"], Ez = [
	"fill",
	"width",
	"height"
], eB = { key: 0 }, tB = /*#__PURE__*/ Z(wz, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", eB, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z" }, null, -1)], 8, Ez))], 16, Tz);
}]]), nB = {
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
}, rB = ["aria-hidden", "aria-label"], iB = [
	"fill",
	"width",
	"height"
], aB = { key: 0 }, oB = /*#__PURE__*/ Z(nB, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", aB, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" }, null, -1)], 8, iB))], 16, rB);
}]]), sB = {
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
}, cB = ["aria-hidden", "aria-label"], lB = [
	"fill",
	"width",
	"height"
], uB = { key: 0 }, dB = /*#__PURE__*/ Z(sB, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", uB, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M2,3H22C23.05,3 24,3.95 24,5V19C24,20.05 23.05,21 22,21H2C0.95,21 0,20.05 0,19V5C0,3.95 0.95,3 2,3M14,6V7H22V6H14M14,8V9H21.5L22,9V8H14M14,10V11H21V10H14M8,13.91C6,13.91 2,15 2,17V18H14V17C14,15 10,13.91 8,13.91M8,6A3,3 0 0,0 5,9A3,3 0 0,0 8,12A3,3 0 0,0 11,9A3,3 0 0,0 8,6Z" }, null, -1)], 8, lB))], 16, cB);
}]]), fB = {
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
}, pB = ["aria-hidden", "aria-label"], mB = [
	"fill",
	"width",
	"height"
], hB = { key: 0 }, gB = /*#__PURE__*/ Z(fB, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", hB, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M17.5 15.5C17.5 16.61 16.61 17.5 15.5 17.5S13.5 16.61 13.5 15.5 14.4 13.5 15.5 13.5 17.5 14.4 17.5 15.5M8.5 13.5C7.4 13.5 6.5 14.4 6.5 15.5S7.4 17.5 8.5 17.5 10.5 16.61 10.5 15.5 9.61 13.5 8.5 13.5M23 15V18C23 18.55 22.55 19 22 19H21V20C21 21.11 20.11 22 19 22H5C3.9 22 3 21.11 3 20V19H2C1.45 19 1 18.55 1 18V15C1 14.45 1.45 14 2 14H3C3 10.13 6.13 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2S14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C17.87 7 21 10.13 21 14H22C22.55 14 23 14.45 23 15M21 16H19V14C19 11.24 16.76 9 14 9H10C7.24 9 5 11.24 5 14V16H3V17H5V20H19V17H21V16Z" }, null, -1)], 8, mB))], 16, pB);
}]]), _B = ["aria-label"], vB = { class: "rw-subnav__group" }, yB = ["aria-current", "onClick"], bB = /* @__PURE__ */ U({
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
		}, [(Y(!0), V(P, null, l(e.groups, (t) => (Y(), V(P, { key: t.label }, [n("div", vB, W(t.label), 1), (Y(!0), V(P, null, l(t.items, (t) => (Y(), V("button", {
			key: t.key,
			type: "button",
			class: K(["rw-subnav__item", { "rw-subnav__item--active": e.modelValue === t.key }]),
			"aria-current": e.modelValue === t.key ? "page" : void 0,
			onClick: (e) => r("update:modelValue", t.key)
		}, [(Y(), z(f(t.icon), { size: 18 })), B(" " + W(t.label), 1)], 10, yB))), 128))], 64))), 128))], 8, _B));
	}
}), xB = { class: "rw-view rw-view--narrow" }, SB = { class: "rw-mysettings-title" }, CB = {
	key: 1,
	class: "rw-settingspage"
}, wB = { class: "rw-settingspage__content" }, TB = { class: "rw-section" }, EB = { class: "rw-hint" }, eV = { class: "rw-form-row" }, tV = { class: "rw-field" }, nV = { class: "rw-field" }, rV = { class: "rw-field" }, iV = { class: "rw-mysettings-actions" }, aV = { class: "rw-section" }, oV = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "MyContactView",
	setup(e) {
		let t = E(null), r = E(""), i = E(""), a = E(!1), o = E("ansprechpartner"), s = [{
			label: y("rechnungswerk", "Persönlich"),
			items: [{
				key: "ansprechpartner",
				label: y("rechnungswerk", "Ansprechpartner"),
				icon: dB
			}, {
				key: "ki",
				label: y("rechnungswerk", "KI-Zugriff"),
				icon: gB
			}]
		}];
		vr(async () => {
			try {
				t.value = await bC();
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
					t.value = await xC(t.value), i.value = y("rechnungswerk", "Gespeichert.");
				} catch (e) {
					r.value = e.message ?? y("rechnungswerk", "Speichern fehlgeschlagen");
				} finally {
					a.value = !1;
				}
			}
		}
		return (e, u) => (Y(), V("div", xB, [
			n("h2", SB, W(H(y)("rechnungswerk", "Einstellungen")), 1),
			r.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: r.value
			}, null, 8, ["text"])) : q("", !0),
			t.value ? (Y(), V("div", CB, [L(bB, {
				groups: s,
				modelValue: o.value,
				ariaLabel: H(y)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": u[0] ||= (e) => o.value = e
			}, null, 8, ["modelValue", "ariaLabel"]), n("div", wB, [X(n("section", TB, [
				n("h3", null, W(H(y)("rechnungswerk", "Ansprechpartner")), 1),
				n("p", EB, W(H(y)("rechnungswerk", "Diese Kontaktdaten füllen deine neuen Rechnungen automatisch vor (nur für dich). Ohne Angabe greift der zentrale Firmenkontakt. Pro Rechnung bleibt eine Änderung möglich.")), 1),
				i.value ? (Y(), z(H(Q), {
					key: 0,
					type: "success",
					text: i.value
				}, null, 8, ["text"])) : q("", !0),
				n("div", eV, [
					n("label", tV, [n("span", null, W(H(y)("rechnungswerk", "Name")), 1), X(n("input", {
						"onUpdate:modelValue": u[1] ||= (e) => t.value.person = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, t.value.person]])]),
					n("label", nV, [n("span", null, W(H(y)("rechnungswerk", "Telefon")), 1), X(n("input", {
						"onUpdate:modelValue": u[2] ||= (e) => t.value.phone = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, t.value.phone]])]),
					n("label", rV, [n("span", null, W(H(y)("rechnungswerk", "E-Mail")), 1), X(n("input", {
						"onUpdate:modelValue": u[3] ||= (e) => t.value.email = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[D, t.value.email]])])
				]),
				n("div", iV, [L(H(J), {
					variant: "primary",
					disabled: a.value,
					onClick: l
				}, {
					icon: j(() => [L(tB, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"]), L(H(J), {
					variant: "tertiary",
					onClick: c
				}, {
					icon: j(() => [L(oB, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Aus meinem Nextcloud-Konto übernehmen")), 1)]),
					_: 1
				})])
			], 512), [[En, o.value === "ansprechpartner"]]), X(n("section", aV, [n("h3", null, W(H(y)("rechnungswerk", "KI-Zugriff")), 1), L(__)], 512), [[En, o.value === "ki"]])])])) : q("", !0)
		]));
	}
}), [["__scopeId", "data-v-214b5472"]]);
// node_modules/@ckpack/vue-color/libs/style-inject.es-746bb8ed.js
function sV(e, t) {
	t === void 0 && (t = {});
	var n = t.insertAt;
	if (e && typeof document < "u") {
		var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
		i.type = "text/css", n === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = e : i.appendChild(document.createTextNode(e));
	}
}
// node_modules/@ckpack/vue-color/libs/utils/compoent.js
var cV = function(e, t) {
	let { componentPrefix: n = "" } = t || {};
	e.component(`${n}${this.name}`, this);
}, lV = {}, uV = {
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
		return { "background-image": `url(${fV(this.white, this.grey, this.size)})` };
	} }
};
function dV(e, t, n) {
	if (typeof document > "u") return null;
	let r = document.createElement("canvas");
	r.width = r.height = n * 2;
	let i = r.getContext("2d");
	return i ? (i.fillStyle = e, i.fillRect(0, 0, r.width, r.height), i.fillStyle = t, i.fillRect(0, 0, n, n), i.translate(n, n), i.fillRect(0, 0, n, n), r.toDataURL()) : null;
}
function fV(e, t, n) {
	let r = `${e},${t},${n}`;
	if (lV[r]) return lV[r];
	let i = dV(e, t, n);
	return lV[r] = i, i;
}
sV(".vc-checkerboard{background-size:contain;bottom:0;left:0;position:absolute;right:0;top:0}"), uV.render = function(e, t, n, r, i, a) {
	return Y(), V("div", {
		class: "vc-checkerboard",
		style: gt(a.bgStyle)
	}, null, 4);
}, uV.__file = "src/components/checkboard/checkboard.vue", uV.install = cV;
// node_modules/@ckpack/vue-color/libs/components/alpha/index.js
var pV = {
	name: "Alpha",
	components: { Checkboard: uV },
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
}, mV = { class: "vc-alpha" }, hV = { class: "vc-alpha-checkboard-wrap" }, gV = [/* @__PURE__ */ n("div", { class: "vc-alpha-picker" }, null, -1)];
sV(".vc-alpha,.vc-alpha-checkboard-wrap{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-checkboard-wrap{overflow:hidden}.vc-alpha-gradient{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-container{cursor:pointer;height:100%;margin:0 3px;position:relative;z-index:2}.vc-alpha-pointer{position:absolute;z-index:2}.vc-alpha-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), pV.render = function(e, t, r, i, a, o) {
	let s = we("Checkboard");
	return Y(), V("div", mV, [
		n("div", hV, [L(s)]),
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
		}, gV, 4)], 544)
	]);
}, pV.__file = "src/components/alpha/alpha.vue", pV.install = cV;
// node_modules/@ctrl/tinycolor/dist/module/util.js
function _V(e, t) {
	var n, r;
	typeof (n = e) == "string" && n.indexOf(".") !== -1 && parseFloat(n) === 1 && (e = "100%");
	var i = typeof (r = e) == "string" && r.indexOf("%") !== -1;
	return e = t === 360 ? e : Math.min(t, Math.max(0, parseFloat(e))), i && (e = parseInt(String(e * t), 10) / 100), Math.abs(e - t) < 1e-6 ? 1 : e = t === 360 ? (e < 0 ? e % t + t : e % t) / parseFloat(String(t)) : e % t / parseFloat(String(t));
}
function vV(e) {
	return Math.min(1, Math.max(0, e));
}
function yV(e) {
	return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e;
}
function bV(e) {
	return e <= 1 ? `${Number(e) * 100}%` : e;
}
function xV(e) {
	return e.length === 1 ? "0" + e : String(e);
}
function SV(e, t, n) {
	e = _V(e, 255), t = _V(t, 255), n = _V(n, 255);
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
function CV(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * (6 * n) : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function wV(e, t, n) {
	var r, i, a;
	if (e = _V(e, 360), t = _V(t, 100), n = _V(n, 100), t === 0) r = a = i = n;
	else {
		var o = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - o;
		r = CV(s, o, e + 1 / 3), i = CV(s, o, e), a = CV(s, o, e - 1 / 3);
	}
	return {
		r: r * 255,
		g: i * 255,
		b: a * 255
	};
}
function TV(e, t, n) {
	e = _V(e, 255), t = _V(t, 255), n = _V(n, 255);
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
function EV(e, t, n) {
	e = _V(e, 360) * 6, t = _V(t, 100), n = _V(n, 100);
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
function eH(e, t, n, r) {
	var i = [
		xV(Math.round(e).toString(16)),
		xV(Math.round(t).toString(16)),
		xV(Math.round(n).toString(16))
	];
	return r && i[0].startsWith(i[0].charAt(1)) && i[1].startsWith(i[1].charAt(1)) && i[2].startsWith(i[2].charAt(1)) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) : i.join("");
}
function tH(e, t, n, r, i) {
	var a = [
		xV(Math.round(e).toString(16)),
		xV(Math.round(t).toString(16)),
		xV(Math.round(n).toString(16)),
		xV(function(e) {
			return Math.round(parseFloat(e) * 255).toString(16);
		}(r))
	];
	return i && a[0].startsWith(a[0].charAt(1)) && a[1].startsWith(a[1].charAt(1)) && a[2].startsWith(a[2].charAt(1)) && a[3].startsWith(a[3].charAt(1)) ? a[0].charAt(0) + a[1].charAt(0) + a[2].charAt(0) + a[3].charAt(0) : a.join("");
}
function nH(e) {
	return rH(e) / 255;
}
function rH(e) {
	return parseInt(e, 16);
}
// node_modules/@ctrl/tinycolor/dist/module/css-color-names.js
var iH = {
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
function aH(e) {
	var t = {
		r: 0,
		g: 0,
		b: 0
	}, n = 1, r = null, i = null, a = null, o = !1, s = !1;
	return typeof e == "string" && (e = uH(e)), typeof e == "object" && (dH(e.r) && dH(e.g) && dH(e.b) ? (t = function(e, t, n) {
		return {
			r: _V(e, 255) * 255,
			g: _V(t, 255) * 255,
			b: _V(n, 255) * 255
		};
	}(e.r, e.g, e.b), o = !0, s = String(e.r).substr(-1) === "%" ? "prgb" : "rgb") : dH(e.h) && dH(e.s) && dH(e.v) ? (r = bV(e.s), i = bV(e.v), t = EV(e.h, r, i), o = !0, s = "hsv") : dH(e.h) && dH(e.s) && dH(e.l) && (r = bV(e.s), a = bV(e.l), t = wV(e.h, r, a), o = !0, s = "hsl"), Object.prototype.hasOwnProperty.call(e, "a") && (n = e.a)), n = yV(n), {
		ok: o,
		format: e.format || s,
		r: Math.min(255, Math.max(t.r, 0)),
		g: Math.min(255, Math.max(t.g, 0)),
		b: Math.min(255, Math.max(t.b, 0)),
		a: n
	};
}
var oH = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)", sH = `[\\s|\\(]+(${oH})[,|\\s]+(${oH})[,|\\s]+(${oH})\\s*\\)?`, cH = `[\\s|\\(]+(${oH})[,|\\s]+(${oH})[,|\\s]+(${oH})[,|\\s]+(${oH})\\s*\\)?`, lH = {
	CSS_UNIT: new RegExp(oH),
	rgb: RegExp("rgb" + sH),
	rgba: RegExp("rgba" + cH),
	hsl: RegExp("hsl" + sH),
	hsla: RegExp("hsla" + cH),
	hsv: RegExp("hsv" + sH),
	hsva: RegExp("hsva" + cH),
	hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
	hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
};
function uH(e) {
	if ((e = e.trim().toLowerCase()).length === 0) return !1;
	var t = !1;
	if (iH[e]) e = iH[e], t = !0;
	else if (e === "transparent") return {
		r: 0,
		g: 0,
		b: 0,
		a: 0,
		format: "name"
	};
	var n = lH.rgb.exec(e);
	return n ? {
		r: n[1],
		g: n[2],
		b: n[3]
	} : (n = lH.rgba.exec(e)) ? {
		r: n[1],
		g: n[2],
		b: n[3],
		a: n[4]
	} : (n = lH.hsl.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3]
	} : (n = lH.hsla.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3],
		a: n[4]
	} : (n = lH.hsv.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3]
	} : (n = lH.hsva.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3],
		a: n[4]
	} : (n = lH.hex8.exec(e)) ? {
		r: rH(n[1]),
		g: rH(n[2]),
		b: rH(n[3]),
		a: nH(n[4]),
		format: t ? "name" : "hex8"
	} : (n = lH.hex6.exec(e)) ? {
		r: rH(n[1]),
		g: rH(n[2]),
		b: rH(n[3]),
		format: t ? "name" : "hex"
	} : (n = lH.hex4.exec(e)) ? {
		r: rH(n[1] + n[1]),
		g: rH(n[2] + n[2]),
		b: rH(n[3] + n[3]),
		a: nH(n[4] + n[4]),
		format: t ? "name" : "hex8"
	} : (n = lH.hex3.exec(e)) ? {
		r: rH(n[1] + n[1]),
		g: rH(n[2] + n[2]),
		b: rH(n[3] + n[3]),
		format: t ? "name" : "hex"
	} : !1;
}
function dH(e) {
	return !!lH.CSS_UNIT.exec(String(e));
}
// node_modules/@ctrl/tinycolor/dist/module/index.js
var fH = function() {
	function e(t, n) {
		var r;
		if (t === void 0 && (t = ""), n === void 0 && (n = {}), t instanceof e) return t;
		typeof t == "number" && (t = (r = t, {
			r: r >> 16,
			g: (r & 65280) >> 8,
			b: r & 255
		})), this.originalInput = t;
		var i = aH(t);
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
		return this.a = yV(e), this.roundA = Math.round(100 * this.a) / 100, this;
	}, e.prototype.isMonochrome = function() {
		return this.toHsl().s === 0;
	}, e.prototype.toHsv = function() {
		var e = TV(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			v: e.v,
			a: this.a
		};
	}, e.prototype.toHsvString = function() {
		var e = TV(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.v * 100);
		return this.a === 1 ? `hsv(${t}, ${n}%, ${r}%)` : `hsva(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHsl = function() {
		var e = SV(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			l: e.l,
			a: this.a
		};
	}, e.prototype.toHslString = function() {
		var e = SV(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.l * 100);
		return this.a === 1 ? `hsl(${t}, ${n}%, ${r}%)` : `hsla(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHex = function(e) {
		return e === void 0 && (e = !1), eH(this.r, this.g, this.b, e);
	}, e.prototype.toHexString = function(e) {
		return e === void 0 && (e = !1), "#" + this.toHex(e);
	}, e.prototype.toHex8 = function(e) {
		return e === void 0 && (e = !1), tH(this.r, this.g, this.b, this.a, e);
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
			return `${Math.round(_V(e, 255) * 100)}%`;
		};
		return {
			r: e(this.r),
			g: e(this.g),
			b: e(this.b),
			a: this.a
		};
	}, e.prototype.toPercentageRgbString = function() {
		var e = function(e) {
			return Math.round(_V(e, 255) * 100);
		};
		return this.a === 1 ? `rgb(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%)` : `rgba(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%, ${this.roundA})`;
	}, e.prototype.toName = function() {
		if (this.a === 0) return "transparent";
		if (this.a < 1) return !1;
		for (var e = "#" + eH(this.r, this.g, this.b, !1), t = 0, n = Object.entries(iH); t < n.length; t++) {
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
		return n.l += t / 100, n.l = vV(n.l), new e(n);
	}, e.prototype.brighten = function(t) {
		t === void 0 && (t = 10);
		var n = this.toRgb();
		return n.r = Math.max(0, Math.min(255, n.r - Math.round(255 * -(t / 100)))), n.g = Math.max(0, Math.min(255, n.g - Math.round(255 * -(t / 100)))), n.b = Math.max(0, Math.min(255, n.b - Math.round(255 * -(t / 100)))), new e(n);
	}, e.prototype.darken = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.l -= t / 100, n.l = vV(n.l), new e(n);
	}, e.prototype.tint = function(e) {
		return e === void 0 && (e = 10), this.mix("white", e);
	}, e.prototype.shade = function(e) {
		return e === void 0 && (e = 10), this.mix("black", e);
	}, e.prototype.desaturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s -= t / 100, n.s = vV(n.s), new e(n);
	}, e.prototype.saturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s += t / 100, n.s = vV(n.s), new e(n);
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
function pH(...e) {
	return new fH(...e);
}
function mH(e, t) {
	let n = e && e.a, r;
	(r = e && e.hsl ? pH(e.hsl) : e && e.hex && e.hex.length > 0 ? pH(e.hex) : e && e.hsv ? pH(e.hsv) : e && e.rgba ? pH(e.rgba) : e && e.rgb ? pH(e.rgb) : pH(e)) && (r._a === void 0 || r._a === null) && r.setAlpha(n || r.getAlpha());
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
var hH = {
	model: {
		prop: "modelValue",
		event: "update:modelValue"
	},
	props: ["modelValue"],
	data() {
		return { val: mH(this.modelValue) };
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
		this.val = mH(e);
	} },
	methods: {
		colorChange(e, t) {
			this.oldHue = this.colors.hsl.h, this.colors = mH(e, t || this.oldHue);
		},
		isValidHex(e) {
			return pH(e).isValid;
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
			return pH(e).getAlpha() === 0;
		}
	}
}, gH = {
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
}, _H = { class: "vc-editable-input" }, vH = ["aria-labelledby"], yH = ["id", "for"], bH = { class: "vc-input__desc" };
sV(".vc-editable-input{position:relative}.vc-input__input{border:0;outline:none;padding:0}.vc-input__label{text-transform:capitalize}"), gH.render = function(e, t, r, i, a, o) {
	return Y(), V("div", _H, [
		X(n("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.val = e,
			"aria-labelledby": o.labelId,
			class: "vc-input__input",
			onKeydown: t[1] ||= (...e) => o.handleKeyDown && o.handleKeyDown(...e),
			onInput: t[2] ||= (...e) => o.update && o.update(...e)
		}, null, 40, vH), [[D, o.val]]),
		n("span", {
			id: o.labelId,
			for: r.label,
			class: "vc-input__label"
		}, W(o.labelSpanText), 9, yH),
		n("span", bH, W(r.desc), 1)
	]);
}, gH.__file = "src/components/editable-input/editable-input.vue", gH.install = cV;
// node_modules/@ckpack/vue-color/libs/utils/utils.js
function xH(e, t, n) {
	return t < n ? e < t ? t : e > n ? n : e : e < n ? n : e > t ? t : e;
}
// node_modules/@ckpack/vue-color/libs/components/saturation/index.js
var SH = {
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
			let r = n.clientWidth, i = n.clientHeight, a = n.getBoundingClientRect().left + window.pageXOffset, o = n.getBoundingClientRect().top + window.pageYOffset, s = e.pageX || (e.touches ? e.touches[0].pageX : 0), c = e.pageY || (e.touches ? e.touches[0].pageY : 0), l = xH(s - a, 0, r), u = xH(c - o, 0, i), d = l / r, f = xH(-(u / i) + 1, 0, 1);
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
}, CH = /*#__PURE__*/ n("div", { class: "vc-saturation--white" }, null, -1), wH = /*#__PURE__*/ n("div", { class: "vc-saturation--black" }, null, -1), TH = [/* @__PURE__ */ n("div", { class: "vc-saturation-circle" }, null, -1)];
sV(".vc-saturation,.vc-saturation--black,.vc-saturation--white{bottom:0;cursor:pointer;left:0;position:absolute;right:0;top:0}.vc-saturation--white{background:linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.vc-saturation--black{background:linear-gradient(0deg,#000,transparent)}.vc-saturation-pointer{cursor:pointer;position:absolute}.vc-saturation-circle{border-radius:50%;box-shadow:0 0 0 1.5px #fff,inset 0 0 1px 1px rgba(0,0,0,.3),0 0 1px 2px rgba(0,0,0,.4);cursor:head;height:4px;transform:translate(-2px,-2px);width:4px}"), SH.render = function(e, t, r, i, a, o) {
	return Y(), V("div", {
		ref: "container",
		class: "vc-saturation",
		style: gt({ background: o.bgColor }),
		onMousedown: t[0] ||= (...e) => o.handleMouseDown && o.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => o.handleChange && o.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => o.handleChange && o.handleChange(...e)
	}, [
		CH,
		wH,
		n("div", {
			class: "vc-saturation-pointer",
			style: gt({
				top: o.pointerTop,
				left: o.pointerLeft
			})
		}, TH, 4)
	], 36);
}, SH.__file = "src/components/saturation/saturation.vue", SH.install = cV;
// node_modules/@ckpack/vue-color/libs/components/hue/index.js
var EH = {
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
}, eU = ["aria-valuenow"], tU = [/* @__PURE__ */ n("div", { class: "vc-hue-picker" }, null, -1)];
sV(".vc-hue{border-radius:2px;bottom:0;left:0;position:absolute;right:0;top:0}.vc-hue--horizontal{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue--vertical{background:linear-gradient(0deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue-container{cursor:pointer;height:100%;margin:0 2px;position:relative}.vc-hue-pointer{position:absolute;z-index:2}.vc-hue-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), EH.render = function(e, t, r, i, a, o) {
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
	}, tU, 4)], 40, eU)], 2);
}, EH.__file = "src/components/hue/hue.vue", EH.install = cV;
// node_modules/@ckpack/vue-color/libs/components/chrome/index.js
var nU = {
	name: "Chrome",
	components: {
		Saturation: SH,
		Hue: EH,
		Alpha: pV,
		EdIn: gH,
		Checkboard: uV
	},
	mixins: [hH],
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
}, rU = { class: "vc-chrome-saturation-wrap" }, iU = { class: "vc-chrome-body" }, aU = { class: "vc-chrome-controls" }, oU = { class: "vc-chrome-color-wrap" }, sU = ["aria-label"], cU = { class: "vc-chrome-sliders" }, lU = { class: "vc-chrome-hue-wrap" }, uU = {
	key: 0,
	class: "vc-chrome-alpha-wrap"
}, dU = {
	key: 0,
	class: "vc-chrome-fields-wrap"
}, fU = { class: "vc-chrome-fields" }, pU = { class: "vc-chrome-field" }, mU = { class: "vc-chrome-fields" }, hU = { class: "vc-chrome-field" }, gU = { class: "vc-chrome-field" }, _U = { class: "vc-chrome-field" }, vU = {
	key: 0,
	class: "vc-chrome-field"
}, yU = { class: "vc-chrome-fields" }, bU = { class: "vc-chrome-field" }, xU = { class: "vc-chrome-field" }, SU = { class: "vc-chrome-field" }, CU = {
	key: 0,
	class: "vc-chrome-field"
}, wU = { class: "vc-chrome-toggle-icon" }, TU = [/* @__PURE__ */ n("path", {
	fill: "#333",
	d: "M12,18.17L8.83,15L7.42,16.41L12,21L16.59,16.41L15.17,15M12,5.83L15.17,9L16.58,7.59L12,3L7.41,7.59L8.83,9L12,5.83Z"
}, null, -1)], EU = { class: "vc-chrome-toggle-icon-highlight" };
// node_modules/@nextcloud/vue/dist/chunks/colors.mjs
sV(".vc-chrome{background:#fff;background-color:#fff;border-radius:2px;box-shadow:0 0 2px rgba(0,0,0,.3),0 4px 8px rgba(0,0,0,.3);box-sizing:initial;font-family:Menlo;width:225px}.vc-chrome-controls{display:flex}.vc-chrome-color-wrap{position:relative;width:36px}.vc-chrome-active-color{border-radius:15px;height:30px;overflow:hidden;position:relative;width:30px;z-index:1}.vc-chrome-color-wrap .vc-checkerboard{background-size:auto;border-radius:15px;height:30px;width:30px}.vc-chrome-sliders{flex:1}.vc-chrome-fields-wrap{display:flex;padding-top:16px}.vc-chrome-fields{display:flex;flex:1;margin-left:-6px}.vc-chrome-field{padding-left:6px;width:100%}.vc-chrome-toggle-btn{position:relative;text-align:right;width:32px}.vc-chrome-toggle-icon{cursor:pointer;margin-right:-4px;margin-top:12px;position:relative;z-index:2}.vc-chrome-toggle-icon-highlight{background:#eee;border-radius:4px;height:28px;left:12px;position:absolute;top:10px;width:24px}.vc-chrome-hue-wrap{margin-bottom:8px}.vc-chrome-alpha-wrap,.vc-chrome-hue-wrap{height:10px;position:relative}.vc-chrome-alpha-wrap .vc-alpha-gradient,.vc-chrome-hue-wrap .vc-hue{border-radius:2px}.vc-chrome-alpha-wrap .vc-alpha-picker,.vc-chrome-hue-wrap .vc-hue-picker{background-color:#f8f8f8;border-radius:6px;box-shadow:0 1px 4px 0 rgba(0,0,0,.37);height:12px;transform:translate(-6px,-2px);width:12px}.vc-chrome-body{background-color:#fff;padding:16px 16px 12px}.vc-chrome-saturation-wrap{border-radius:2px 2px 0 0;overflow:hidden;padding-bottom:55%;position:relative;width:100%}.vc-chrome-saturation-wrap .vc-saturation-circle{height:12px;width:12px}.vc-chrome-fields .vc-input__input{border:none;border-radius:2px;box-shadow:inset 0 0 0 1px #dadada;color:#333;font-size:11px;height:21px;text-align:center;width:100%}.vc-chrome-fields .vc-input__label{color:#969696;display:block;font-size:11px;line-height:11px;margin-top:12px;text-align:center;text-transform:uppercase}.vc-chrome__disable-alpha .vc-chrome-active-color{height:18px;width:18px}.vc-chrome__disable-alpha .vc-chrome-color-wrap{width:30px}.vc-chrome__disable-alpha .vc-chrome-hue-wrap{margin-bottom:4px;margin-top:4px}"), nU.render = function(e, t, r, i, a, o) {
	let s = we("Saturation"), c = we("Checkboard"), l = we("Hue"), u = we("Alpha"), d = we("EdIn");
	return Y(), V("div", {
		role: "application",
		"aria-label": "Chrome color picker",
		class: K(["vc-chrome", [r.disableAlpha ? "vc-chrome__disable-alpha" : ""]])
	}, [n("div", rU, [L(s, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), n("div", iU, [n("div", aU, [n("div", oU, [n("div", {
		"aria-label": `current color is ${e.colors.hex}`,
		class: "vc-chrome-active-color",
		style: gt({ background: o.activeColor })
	}, null, 12, sU), r.disableAlpha ? q("v-if", !0) : (Y(), z(c, { key: 0 }))]), n("div", cU, [n("div", lU, [L(l, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), r.disableAlpha ? q("v-if", !0) : (Y(), V("div", uU, [L(u, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]))])]), r.disableFields ? q("v-if", !0) : (Y(), V("div", dU, [
		X(n("div", fU, [q(" hex "), n("div", pU, [o.hasAlpha ? q("v-if", !0) : (Y(), z(d, {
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
		X(n("div", mU, [
			q(" rgba "),
			n("div", hU, [L(d, {
				label: "r",
				value: e.colors.rgba.r,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", gU, [L(d, {
				label: "g",
				value: e.colors.rgba.g,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", _U, [L(d, {
				label: "b",
				value: e.colors.rgba.b,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? q("v-if", !0) : (Y(), V("div", vU, [L(d, {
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
		X(n("div", yU, [
			q(" hsla "),
			n("div", bU, [L(d, {
				label: "h",
				value: o.hsl.h,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", xU, [L(d, {
				label: "s",
				value: o.hsl.s,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", SU, [L(d, {
				label: "l",
				value: o.hsl.l,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? q("v-if", !0) : (Y(), V("div", CU, [L(d, {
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
		}, [n("div", wU, [(Y(), V("svg", {
			style: {
				width: "24px",
				height: "24px"
			},
			viewBox: "0 0 24 24",
			onMouseover: t[0] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseenter: t[1] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseout: t[2] ||= (...e) => o.hideHighlight && o.hideHighlight(...e)
		}, TU, 32))]), X(n("div", EU, null, 512), [[En, a.highlight]])]),
		q(" btn ")
	]))])], 2);
}, nU.__file = "src/components/chrome/chrome.vue", nU.install = cV, ut(ln);
var eW = class {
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
}, tW = new eW(182, 70, 157, k("Purple")), nW = new eW(221, 203, 85, k("Gold")), rW = new eW(0, 130, 201, k("Nextcloud blue")), iW = new eW(0, 0, 0, k("Black")), aW = new eW(255, 255, 255, k("White")), oW = [
	tW,
	new eW(191, 103, 139, k("Rosy brown")),
	new eW(201, 136, 121, k("Feldspar")),
	new eW(211, 169, 103, k("Whiskey")),
	nW,
	new eW(165, 184, 114, k("Olivine")),
	new eW(110, 166, 143, k("Acapulco")),
	new eW(55, 148, 172, k("Boston Blue")),
	rW,
	new eW(45, 115, 190, k("Mariner")),
	new eW(91, 100, 179, k("Blue Violet")),
	new eW(136, 85, 168, k("Deluge"))
];
// node_modules/@nextcloud/vue/dist/chunks/NcColorPicker.mjs
ut(e);
var sW = ["aria-label"], cW = {
	key: 0,
	class: "color-picker__simple"
}, lW = [
	"aria-label",
	"name",
	"checked",
	"onClick"
], uW = ["title"], dW = [
	"aria-label",
	"name",
	"checked"
], fW = {
	key: 0,
	class: "color-picker__navigation"
}, pW = /* @__PURE__ */ St(/* @__PURE__ */ U({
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
		let r = le(e, "modelValue"), i = le(e, "open"), a = e, o = t, s = /^#([a-f0-9]{3}|[a-f0-9]{6})$/i, c = _(), u = E(!1), f = A(() => {
			let e = a.palette;
			for (let t of e) if (typeof t == "string" && !t.match(s) || typeof t == "object" && !t.color?.match(s)) {
				dn.error("[NcColorPicker] Invalid palette passed", { color: t }), e = [];
				break;
			}
			return e.length === 0 && (e = a.clearable ? [
				...oW,
				iW,
				aW
			] : [...oW]), e.map((e) => ({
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
			trigger: j((e) => [mr(t.$slots, "default", cn(R(e)), void 0, !0)]),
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
				default: j(() => [u.value ? (Y(), z(H(nU), {
					key: 1,
					class: "color-picker__advanced",
					disableAlpha: "",
					disableFields: !e.advancedFields,
					modelValue: r.value ?? "#000000",
					"onUpdate:modelValue": m
				}, null, 8, ["disableFields", "modelValue"])) : (Y(), V("div", cW, [(Y(!0), V(P, null, l(f.value, ({ color: e, name: t }, i) => (Y(), V("label", {
					key: i,
					class: K(["color-picker__simple-color-circle", { "color-picker__simple-color-circle--active": e === r.value }]),
					style: gt({
						backgroundColor: e,
						color: function(e) {
							return function(e) {
								let [t, n, r] = h(e);
								return (.2126 * t + .7152 * n + .0722 * r) / 255;
							}(e) > .5 ? iW.color : aW.color;
						}(e)
					})
				}, [e === r.value ? (Y(), z(H(mn), {
					key: 0,
					path: H(M)
				}, null, 8, ["path"])) : q("", !0), n("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": t,
					name: `color-picker-${H(c)}`,
					checked: e === r.value,
					onClick: (t) => p(e)
				}, null, 8, lW)], 6))), 128)), e.clearable ? (Y(), V("label", {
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
				}, null, 8, dW)], 8, uW)) : q("", !0)]))]),
				_: 1
			}), e.paletteOnly ? q("", !0) : (Y(), V("div", fW, [u.value ? (Y(), z(H(J), {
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
			}, 8, ["onClick"])]))], 10, sW)]),
			_: 3
		}, 8, ["shown", "container"]));
	}
}), [["__scopeId", "data-v-fab7cffe"]]);
// src/utils/infoFields.ts
function mW(e, t, n) {
	let r = e.filter((e) => e !== t);
	return n ? r : [...r, t];
}
// node_modules/vue-material-design-icons/OfficeBuilding.vue
var hW = {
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
}, gW = ["aria-hidden", "aria-label"], _W = [
	"fill",
	"width",
	"height"
], vW = { key: 0 }, yW = /*#__PURE__*/ Z(hW, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", vW, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M5,3V21H11V17.5H13V21H19V3H5M7,5H9V7H7V5M11,5H13V7H11V5M15,5H17V7H15V5M7,9H9V11H7V9M11,9H13V11H11V9M15,9H17V11H15V9M7,13H9V15H7V13M11,13H13V15H11V13M15,13H17V15H15V13M7,17H9V19H7V17M15,17H17V19H15V17Z" }, null, -1)], 8, _W))], 16, gW);
}]]), bW = {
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
}, xW = ["aria-hidden", "aria-label"], SW = [
	"fill",
	"width",
	"height"
], CW = { key: 0 }, wW = /*#__PURE__*/ Z(bW, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", CW, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M11.5,1L2,6V8H21V6M16,10V17H19V10M2,22H21V19H2M10,10V17H13V10M4,10V17H7V10H4Z" }, null, -1)], 8, SW))], 16, xW);
}]]), TW = {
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
}, EW = ["aria-hidden", "aria-label"], eG = [
	"fill",
	"width",
	"height"
], tG = { key: 0 }, nG = /*#__PURE__*/ Z(TW, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", tG, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z" }, null, -1)], 8, eG))], 16, EW);
}]]), rG = {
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
}, iG = ["aria-hidden", "aria-label"], aG = [
	"fill",
	"width",
	"height"
], oG = { key: 0 }, sG = /*#__PURE__*/ Z(rG, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", oG, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M19.7 12.9L14 18.6H11.7V16.3L17.4 10.6L19.7 12.9M23.1 12.1C23.1 12.4 22.8 12.7 22.5 13L20 15.5L19.1 14.6L21.7 12L21.1 11.4L20.4 12.1L18.1 9.8L20.3 7.7C20.5 7.5 20.9 7.5 21.2 7.7L22.6 9.1C22.8 9.3 22.8 9.7 22.6 10C22.4 10.2 22.2 10.4 22.2 10.6C22.2 10.8 22.4 11 22.6 11.2C22.9 11.5 23.2 11.8 23.1 12.1M3 20V4H10V9H15V10.5L17 8.5V8L11 2H3C1.9 2 1 2.9 1 4V20C1 21.1 1.9 22 3 22H15C16.1 22 17 21.1 17 20H3M11 17.1C10.8 17.1 10.6 17.2 10.5 17.2L10 15H8.5L6.4 16.7L7 14H5.5L4.5 19H6L8.9 16.4L9.5 18.7H10.5L11 18.6V17.1Z" }, null, -1)], 8, aG))], 16, iG);
}]]), cG = {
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
}, lG = ["aria-hidden", "aria-label"], uG = [
	"fill",
	"width",
	"height"
], dG = { key: 0 }, fG = /*#__PURE__*/ Z(cG, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", dG, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z" }, null, -1)], 8, uG))], 16, lG);
}]]), pG = {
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
}, mG = ["aria-hidden", "aria-label"], hG = [
	"fill",
	"width",
	"height"
], gG = { key: 0 }, _G = /*#__PURE__*/ Z(pG, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", gG, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M18.5,3.5L3.5,18.5L5.5,20.5L20.5,5.5M7,4A3,3 0 0,0 4,7A3,3 0 0,0 7,10A3,3 0 0,0 10,7A3,3 0 0,0 7,4M17,14A3,3 0 0,0 14,17A3,3 0 0,0 17,20A3,3 0 0,0 20,17A3,3 0 0,0 17,14Z" }, null, -1)], 8, hG))], 16, mG);
}]]), vG = {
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
}, yG = ["aria-hidden", "aria-label"], bG = [
	"fill",
	"width",
	"height"
], xG = { key: 0 }, SG = /*#__PURE__*/ Z(vG, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", xG, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M20,8H4V6H20M20,18H4V12H20M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, bG))], 16, yG);
}]]), CG = {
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
}, wG = ["aria-hidden", "aria-label"], TG = [
	"fill",
	"width",
	"height"
], EG = { key: 0 }, eK = /*#__PURE__*/ Z(CG, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", EG, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M22 6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6M20 6L12 11L4 6H20M20 18H4V8L12 13L20 8V18Z" }, null, -1)], 8, TG))], 16, wG);
}]]), tK = {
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
}, nK = ["aria-hidden", "aria-label"], rK = [
	"fill",
	"width",
	"height"
], iK = { key: 0 }, aK = /*#__PURE__*/ Z(tK, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", iK, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z" }, null, -1)], 8, rK))], 16, nK);
}]]), oK = {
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
}, sK = ["aria-hidden", "aria-label"], cK = [
	"fill",
	"width",
	"height"
], lK = { key: 0 }, uK = /*#__PURE__*/ Z(oK, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", lK, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M3 4C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H13.5A6.5 6.5 0 0 1 13 18H3V8L11 13L19 8V11A6.5 6.5 0 0 1 19.5 11A6.5 6.5 0 0 1 21 11.18V6C21 4.9 20.1 4 19 4H3M3 6H19L11 11L3 6M19 12L16.75 14.25L19 16.5V15C20.38 15 21.5 16.12 21.5 17.5C21.5 17.9 21.41 18.28 21.24 18.62L22.33 19.71C22.75 19.08 23 18.32 23 17.5C23 15.29 21.21 13.5 19 13.5V12M15.67 15.29C15.25 15.92 15 16.68 15 17.5C15 19.71 16.79 21.5 19 21.5V23L21.25 20.75L19 18.5V20C17.62 20 16.5 18.88 16.5 17.5C16.5 17.1 16.59 16.72 16.76 16.38L15.67 15.29Z" }, null, -1)], 8, cK))], 16, sK);
}]]), dK = {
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
}, fK = ["aria-hidden", "aria-label"], pK = [
	"fill",
	"width",
	"height"
], mK = { key: 0 }, hK = /*#__PURE__*/ Z(dK, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", mK, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M20,18H4V8H20M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z" }, null, -1)], 8, pK))], 16, fK);
}]]), gK = {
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
}, _K = ["aria-hidden", "aria-label"], vK = [
	"fill",
	"width",
	"height"
], yK = { key: 0 }, bK = /*#__PURE__*/ Z(gK, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", yK, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,3.18L19,6.3V11.22C19,12.92 18.5,14.65 17.65,16.17C16,14.94 13.26,14.5 12,14.5C10.74,14.5 8,14.94 6.35,16.17C5.5,14.65 5,12.92 5,11.22V6.3L12,3.18M12,6A3.5,3.5 0 0,0 8.5,9.5A3.5,3.5 0 0,0 12,13A3.5,3.5 0 0,0 15.5,9.5A3.5,3.5 0 0,0 12,6M12,8A1.5,1.5 0 0,1 13.5,9.5A1.5,1.5 0 0,1 12,11A1.5,1.5 0 0,1 10.5,9.5A1.5,1.5 0 0,1 12,8M12,16.5C13.57,16.5 15.64,17.11 16.53,17.84C15.29,19.38 13.7,20.55 12,21C10.3,20.55 8.71,19.38 7.47,17.84C8.37,17.11 10.43,16.5 12,16.5Z" }, null, -1)], 8, vK))], 16, _K);
}]]), xK = {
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
}, SK = ["aria-hidden", "aria-label"], CK = [
	"fill",
	"width",
	"height"
], wK = { key: 0 }, TK = /*#__PURE__*/ Z(xK, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", wK, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M21 18H15V15H13.3C12.2 17.4 9.7 19 7 19C3.1 19 0 15.9 0 12S3.1 5 7 5C9.7 5 12.2 6.6 13.3 9H24V15H21V18M17 16H19V13H22V11H11.9L11.7 10.3C11 8.3 9.1 7 7 7C4.2 7 2 9.2 2 12S4.2 17 7 17C9.1 17 11 15.7 11.7 13.7L11.9 13H17V16M7 15C5.3 15 4 13.7 4 12S5.3 9 7 9 10 10.3 10 12 8.7 15 7 15M7 11C6.4 11 6 11.4 6 12S6.4 13 7 13 8 12.6 8 12 7.6 11 7 11Z" }, null, -1)], 8, CK))], 16, SK);
}]]), EK = {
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
}, eq = ["aria-hidden", "aria-label"], tq = [
	"fill",
	"width",
	"height"
], nq = { key: 0 }, rq = /*#__PURE__*/ Z(EK, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", nq, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2M7.5,13A2.5,2.5 0 0,0 5,15.5A2.5,2.5 0 0,0 7.5,18A2.5,2.5 0 0,0 10,15.5A2.5,2.5 0 0,0 7.5,13M16.5,13A2.5,2.5 0 0,0 14,15.5A2.5,2.5 0 0,0 16.5,18A2.5,2.5 0 0,0 19,15.5A2.5,2.5 0 0,0 16.5,13Z" }, null, -1)], 8, tq))], 16, eq);
}]]), iq = () => _m("/api-keys"), aq = (e, t, n = null) => vm("/api-keys", { data: {
	name: e,
	scopes: t,
	rateLimit: n
} }), oq = (e) => xm(`/api-keys/${e}`), sq = { class: "rw-api-keys" }, cq = { class: "rw-hint" }, lq = { class: "rw-api-keys__plaintext" }, uq = {
	key: 2,
	class: "rw-api-keys__wrap"
}, dq = { class: "rw-api-keys__table" }, fq = { class: "rw-api-keys__actions-head" }, pq = {
	key: 3,
	class: "rw-hint"
}, mq = { class: "rw-api-keys__modal" }, hq = { class: "field" }, gq = ["placeholder"], _q = { class: "rw-hint" }, vq = { class: "field" }, yq = ["value"], bq = { class: "field" }, xq = ["placeholder"], Sq = { class: "rw-api-keys__actions" }, Cq = 1e4, wq = /*#__PURE__*/ Z(/* @__PURE__ */ U({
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
		}, i = E([]), a = E(!1), o = E(""), s = E([]), c = E(""), u = E(!1), d = E(""), f = E(""), p = E(!1), m = E(""), h = E(!1), g = E(null), _ = E(null), v = A(() => o.value.trim() !== "" && s.value.length > 0);
		function b(e) {
			return r[e] ?? e;
		}
		async function x() {
			try {
				i.value = await iq(), d.value = "";
			} catch (e) {
				d.value = e.message ?? y("rechnungswerk", "API-Schlüssel konnten nicht geladen werden.");
			}
		}
		async function S() {
			u.value = !0, f.value = "", p.value = !1;
			try {
				let e = c.value === "" ? null : Number(c.value), t = await aq(o.value.trim(), [...s.value], e);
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
					await oq(e), await x();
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
		return vr(x), (e, r) => (Y(), V("div", sq, [
			n("p", cq, W(H(y)("rechnungswerk", "Ein API-Schlüssel erlaubt anderen Programmen Zugriff auf diese RechnungsWerk-Instanz, ohne eine Anmeldung. Der Schlüssel wird nur einmalig angezeigt.")), 1),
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
					n("p", null, [n("code", lq, W(m.value), 1)]),
					n("p", null, W(H(y)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er wird nie wieder angezeigt.")), 1),
					L(H(J), { onClick: te }, {
						default: j(() => [B(W(h.value ? H(y)("rechnungswerk", "Kopiert") : H(y)("rechnungswerk", "Kopieren")), 1)]),
						_: 1
					})
				]),
				_: 1
			})) : q("", !0),
			i.value.length > 0 ? (Y(), V("div", uq, [n("table", dq, [n("thead", null, [n("tr", null, [
				n("th", null, W(H(y)("rechnungswerk", "Name")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Schlüssel")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Rechte")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Anfragen pro Minute")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Zuletzt verwendet")), 1),
				n("th", null, [n("span", fq, W(H(y)("rechnungswerk", "Aktionen")), 1)])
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
			], 2))), 128))])])])) : (Y(), V("p", pq, W(H(y)("rechnungswerk", "Noch kein API-Schlüssel angelegt.")), 1)),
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
				default: j(() => [n("div", mq, [
					n("h3", null, W(H(y)("rechnungswerk", "API-Schlüssel anlegen")), 1),
					n("label", hq, [
						n("span", null, W(H(y)("rechnungswerk", "Name")), 1),
						X(n("input", {
							ref_key: "nameInput",
							ref: _,
							"onUpdate:modelValue": r[1] ||= (e) => o.value = e,
							class: "input",
							type: "text",
							maxlength: "64",
							placeholder: H(y)("rechnungswerk", "z. B. WerkPlus")
						}, null, 8, gq), [[D, o.value]]),
						n("span", _q, W(H(y)("rechnungswerk", "Der Name ist im Protokoll für alle App-Nutzer sichtbar.")), 1)
					]),
					n("div", vq, [n("span", null, W(H(y)("rechnungswerk", "Rechte")), 1), (Y(!0), V(P, null, l(H(t), (e) => (Y(), V("label", {
						key: e,
						class: "rw-api-keys__scope"
					}, [X(n("input", {
						"onUpdate:modelValue": r[2] ||= (e) => s.value = e,
						type: "checkbox",
						value: e
					}, null, 8, yq), [[at, s.value]]), B(" " + W(b(e)), 1)]))), 128))]),
					n("label", bq, [n("span", null, W(H(y)("rechnungswerk", "Anfragen pro Minute")), 1), X(n("input", {
						"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
						class: "input",
						type: "number",
						min: "1",
						max: Cq,
						placeholder: H(y)("rechnungswerk", "Standard: 60")
					}, null, 8, xq), [[D, c.value]])]),
					f.value ? (Y(), z(H(Q), {
						key: 0,
						type: "error"
					}, {
						default: j(() => [n("p", null, W(f.value), 1), p.value ? (Y(), z(pg, { key: 0 })) : q("", !0)]),
						_: 1
					})) : q("", !0),
					n("div", Sq, [L(H(J), { onClick: r[4] ||= (e) => a.value = !1 }, {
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
}), [["__scopeId", "data-v-6e12905f"]]), Tq = ce("/apps/rechnungswerk/api/v1/settings/mcp"), Eq = {
	async get() {
		return (await ur.get(Tq)).data;
	},
	async setSwitchedOn(e) {
		return (await ur.put(Tq, { switchedOn: e })).data;
	},
	async setKeyDays(e) {
		return (await ur.put(Tq, { keyDays: e })).data;
	},
	async blockAccess(e) {
		return (await ur.post(`${Tq}/accesses/${e}/block`)).data;
	},
	async unblockAccess(e) {
		return (await ur.post(`${Tq}/accesses/${e}/unblock`)).data;
	}
}, eJ = { class: "mcp" }, tJ = { class: "mcp__hint" }, nJ = { class: "mcp__hint mcp__hint--small" }, rJ = {
	class: "mcp__link",
	href: "https://github.com/cpcMomentum/rechnungswerk/blob/main/docs/mcp.md",
	target: "_blank",
	rel: "noopener noreferrer"
}, iJ = { class: "mcp__subheading" }, aJ = { class: "mcp__row" }, oJ = { class: "mcp__hint mcp__hint--small" }, sJ = { class: "mcp__subheading" }, cJ = {
	key: 5,
	class: "mcp__hint"
}, lJ = {
	key: 6,
	class: "mcp__scroll"
}, uJ = { class: "mcp__table" }, dJ = { scope: "col" }, fJ = { scope: "col" }, pJ = { scope: "col" }, mJ = { scope: "col" }, hJ = { scope: "col" }, gJ = { class: "hidden-visually" }, _J = { scope: "row" }, vJ = { class: "mcp__sub" }, yJ = {
	key: 0,
	class: "mcp__blocked"
}, bJ = { class: "mcp__hint mcp__hint--small" }, xJ = { class: "mcp__hint mcp__hint--small" }, SJ = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "McpSettings",
	setup(e) {
		let t = E(null), r = E(!1), i = E(""), a = E(!1), o = E(""), s = E(""), c = E("");
		async function u(e) {
			r.value = !0, o.value = "";
			try {
				t.value = await Eq.setSwitchedOn(e);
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
					t.value = await Eq.setKeyDays(e), s.value = String(t.value.keyDays);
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
				t.value = n ? await Eq.blockAccess(e.id) : await Eq.unblockAccess(e.id);
			} catch (e) {
				o.value = d(e);
			} finally {
				r.value = !1;
			}
		}
		return vr(async function() {
			try {
				t.value = await Eq.get(), s.value = String(t.value.keyDays);
			} catch (e) {
				e.response?.status === 403 ? a.value = !0 : i.value = y("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}), (e, d) => (Y(), V("div", eJ, [
			n("p", tJ, W(H(y)("rechnungswerk", "Claude kann RechnungsWerk über MCP lesen, Rechnungsentwürfe anlegen, festschreiben, stornieren und versenden, immer mit den Rechten der angemeldeten Person. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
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
				n("p", nJ, [B(W(H(y)("rechnungswerk", "Für Schlüssel ist kein occ nötig: Die Endpunkt-URL wird beim Einschalten automatisch gesetzt, und die Nutzer erzeugen ihre Schlüssel selbst in RechnungsWerk unter Einstellungen › KI-Zugriff. Nur die zugelassenen oidc-Clients für claude.ai werden weiterhin per occ eingetragen. Die Schritte stehen in der Anleitung.")) + " ", 1), n("a", rJ, W(H(y)("rechnungswerk", "Anleitung öffnen")), 1)]),
				n("h4", iJ, W(H(y)("rechnungswerk", "Gültigkeit neuer Schlüssel")), 1),
				c.value ? (Y(), z(H(Q), {
					key: 4,
					type: "error",
					text: c.value
				}, null, 8, ["text"])) : q("", !0),
				n("div", aJ, [L(H(sn), {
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
				n("p", oJ, W(H(y)("rechnungswerk", "Zwischen {min} und {max} Tagen. Gilt für Schlüssel, die danach erzeugt werden.", {
					min: String(t.value.minKeyDays),
					max: String(t.value.maxKeyDays)
				})), 1),
				n("h4", sJ, W(H(y)("rechnungswerk", "Zugänge")), 1),
				t.value.accesses.length === 0 ? (Y(), V("p", cJ, W(H(y)("rechnungswerk", "Noch keine Verbindungen.")), 1)) : (Y(), V("div", lJ, [n("table", uJ, [n("thead", null, [n("tr", null, [
					n("th", dJ, W(H(y)("rechnungswerk", "Person")), 1),
					n("th", fJ, W(H(y)("rechnungswerk", "Seit")), 1),
					n("th", pJ, W(H(y)("rechnungswerk", "Zuletzt benutzt")), 1),
					n("th", mJ, W(H(y)("rechnungswerk", "Status")), 1),
					n("th", hJ, [n("span", gJ, W(H(y)("rechnungswerk", "Aktionen")), 1)])
				])]), n("tbody", null, [(Y(!0), V(P, null, l(t.value.accesses, (e) => (Y(), V("tr", { key: e.id }, [
					n("th", _J, [B(W(e.displayName) + " ", 1), n("span", vJ, W(p(e)), 1)]),
					n("td", null, W(H(dg)(e.firstSeen)), 1),
					n("td", null, W(H(dg)(e.lastUsed)), 1),
					n("td", null, [e.blockedAt === null ? (Y(), V(P, { key: 1 }, [B(W(H(y)("rechnungswerk", "Aktiv")), 1)], 64)) : (Y(), V("span", yJ, W(H(y)("rechnungswerk", "Gesperrt")), 1))]),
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
				n("p", bJ, W(H(y)("rechnungswerk", "Eine Sperre gilt für die ganze Person: für alle ihre Schlüssel und verbundenen Werkzeuge, auch für später angelegte.")), 1),
				n("p", xJ, W(H(y)("rechnungswerk", "Alle Zugänge auf einmal sperrst du, indem du den MCP-Endpunkt ausschaltest.")), 1)
			], 64)) : q("", !0)
		]));
	}
}), [["__scopeId", "data-v-0e5dc714"]]), CJ = () => _m("/license"), wJ = (e) => bm("/license", { key: e }), TJ = () => vm("/license/trial", {}), EJ = () => vm("/license/refresh", {}), eY = () => xm("/license"), tY = { class: "rw-werkplus" }, nY = { class: "rw-hint" }, rY = ["href"], iY = { key: 0 }, aY = { key: 1 }, oY = ["href"], sY = {
	key: 6,
	class: "rw-werkplus__facts"
}, cY = {
	key: 7,
	class: "rw-hint"
}, lY = {
	key: 8,
	class: "rw-field"
}, uY = ["placeholder"], dY = {
	key: 9,
	class: "rw-hint"
}, fY = { class: "rw-werkplus__actions" }, pY = { class: "rw-werkplus__privacy" }, mY = { class: "rw-werkplus__label" }, hY = { class: "rw-hint" }, gY = { class: "rw-hint" }, _Y = { class: "rw-hint" }, vY = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "WerkPlusSettings",
	setup(e) {
		let t = eh(), r = E(null), i = E(""), a = E(!1), o = E(""), s = E(""), c = E(""), l = E(""), u = E(""), d = E(!1), f = E(!1), p = ["TRIAL_ALREADY_USED"], m = A(() => r.value?.canManage === !0 && !r.value.storeTooNew), h = A(() => r.value?.state === "valid" || r.value?.state === "grace"), g = A(() => r.value?.trial === !0 && h.value), _ = A(() => r.value?.trialEnded === !0 || r.value?.trial === !0 && r.value.state === "expired"), v = A(() => r.value?.tier === "werkplus" ? r.value.trial ? y("rechnungswerk", "WerkPlus – Testzeitraum") : "WerkPlus" : y("rechnungswerk", "Frei")), b = A(() => {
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
				r.value = await CJ(), o.value = "";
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
				n && p.includes(n) ? l.value = r : (s.value = r, c.value = n ?? ""), await ne();
			} finally {
				a.value = !1;
			}
		}
		function w() {
			return u.value = "", C(() => wJ(i.value.trim()));
		}
		function T() {
			return f.value = !1, u.value = "", C(async () => {
				let e = await TJ();
				return u.value = e.key, e.status;
			});
		}
		function re() {
			return C(EJ);
		}
		function ie() {
			return d.value = !1, u.value = "", C(eY);
		}
		return vr(ne), (e, p) => (Y(), V("div", tY, [
			n("p", nY, [B(W(H(y)("rechnungswerk", "Mit einem WerkPlus-Schlüssel schaltet RechnungsWerk zusätzliche Funktionen frei. Ohne Schlüssel bleibt alles, wie es ist.")) + " " + W(H(y)("rechnungswerk", "Der Schlüssel gilt für alle Werk-Apps dieser Nextcloud und muss nur in einer davon eingetragen werden.")) + " ", 1), H(t).features ? (Y(), V("a", {
				key: 0,
				class: "rw-werkplus__link",
				href: H(t).features,
				target: "_blank",
				rel: "noopener noreferrer"
			}, W(H(y)("rechnungswerk", "Welche Funktionen WerkPlus bietet")), 9, rY)) : q("", !0)]),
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
						h.value ? (Y(), V("p", iY, W(H(y)("rechnungswerk", "Der Testzeitraum läuft. Das ist dein WerkPlus-Schlüssel:")), 1)) : (Y(), V("p", aY, W(H(y)("rechnungswerk", "Der Testzeitraum ist gestartet, die Lizenz konnte aber noch nicht geprüft werden. Mit „Jetzt prüfen“ versuchst du es erneut. Das ist dein WerkPlus-Schlüssel:")), 1)),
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
					}, W(H(y)("rechnungswerk", "Testzeitraum auf werkwolke.de")), 9, oY)) : q("", !0)]),
					_: 1
				})) : r.value.lastError && !_.value ? (Y(), z(H(Q), {
					key: 5,
					type: "warning",
					text: r.value.lastError.message
				}, null, 8, ["text"])) : q("", !0),
				r.value.keySet ? (Y(), V("dl", sY, [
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
				!r.value.canManage && !r.value.storeTooNew ? (Y(), V("p", cY, W(H(y)("rechnungswerk", "Den Schlüssel können nur Nextcloud-Admins eintragen oder entfernen, weil er für alle Werk-Apps dieser Nextcloud gilt.")), 1)) : q("", !0),
				m.value ? (Y(), V("label", lY, [n("span", null, W(H(y)("rechnungswerk", "WerkPlus-Schlüssel")), 1), X(n("input", {
					"onUpdate:modelValue": p[0] ||= (e) => i.value = e,
					class: "rw-input",
					type: "text",
					autocomplete: "off",
					spellcheck: "false",
					placeholder: r.value.keySet ? H(y)("rechnungswerk", "gespeichert, leer lassen") : "wp_…"
				}, null, 8, uY), [[D, i.value]])])) : q("", !0),
				x.value ? (Y(), V("p", dY, W(H(y)("rechnungswerk", "Mit dem Kauf bekommst du einen eigenen Schlüssel. Trage ihn hier ein, er ersetzt den Testschlüssel.")), 1)) : q("", !0),
				n("div", fY, [
					m.value ? (Y(), z(H(J), {
						key: 0,
						variant: "primary",
						disabled: a.value || !i.value.trim() && !r.value.keySet,
						onClick: w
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
						onClick: re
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
				n("div", pY, [
					n("span", mY, W(H(y)("rechnungswerk", "Was an WerkPlus übertragen wird")), 1),
					n("p", hY, W(H(y)("rechnungswerk", "Eine aus dieser Nextcloud abgeleitete Kennung, die Versionen der aktivierten Werk-Apps und, sobald vorhanden, der Schlüssel. Nicht übertragen werden Rechnungen, Kunden oder andere Belegdaten, Personendaten, Nextcloud-Benutzer- oder Datei-IDs.")), 1),
					n("p", gY, W(H(y)("rechnungswerk", "Die Lizenz wird auf diesem Server geprüft. Ist WerkPlus nicht erreichbar, arbeitet RechnungsWerk normal weiter.")), 1),
					n("p", _Y, [B(W(H(y)("rechnungswerk", "Kennung dieser Nextcloud:")) + " ", 1), n("code", null, W(r.value.instanceUuid), 1)])
				])
			], 64)) : q("", !0),
			L(f1, {
				open: f.value,
				name: H(y)("rechnungswerk", "WerkPlus 30 Tage testen"),
				message: H(y)("rechnungswerk", "Der Testzeitraum läuft 30 Tage, braucht keine Zahlungsdaten, gilt für alle Werk-Apps dieser Nextcloud und ist je Nextcloud nur einmal möglich. Jetzt starten?"),
				confirmLabel: H(y)("rechnungswerk", "Testzeitraum starten"),
				onClose: p[3] ||= (e) => f.value = !1,
				onConfirm: T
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
function yY(e) {
	if (typeof e != "string") return null;
	let t = e.trim().replace(/^#/, "");
	if (t.length === 3 && (t = t.split("").map((e) => e + e).join("")), !/^[0-9a-fA-F]{6}$/.test(t)) return null;
	let n = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, r = parseInt(t, 16);
	return .2126 * n(r >> 16 & 255) + .7152 * n(r >> 8 & 255) + .0722 * n(r & 255);
}
function bY(e, t) {
	let [n, r] = e > t ? [e, t] : [t, e];
	return (n + .05) / (r + .05);
}
// src/utils/invoiceNumber.ts
function xY(e, t, n, r, i) {
	return e.replace(/\{YYYY\}/g, String(n).padStart(4, "0")).replace(/\{YY\}/g, String(n % 100).padStart(2, "0")).replace(/\{MM\}/g, String(r).padStart(2, "0")).replace(/\{DD\}/g, String(i).padStart(2, "0")).replace(/\{(#+)\}/g, (e, n) => String(t).padStart(n.length, "0"));
}
// src/utils/fileName.ts
var SY = {
	ä: "ae",
	ö: "oe",
	ü: "ue",
	ß: "ss",
	Ä: "Ae",
	Ö: "Oe",
	Ü: "Ue"
};
function CY(e, t) {
	let n = (e) => String(e).padStart(2, "0"), r = {
		"{nummer}": t.nummer,
		"{YYYY}": String(t.date.getFullYear()),
		"{MM}": n(t.date.getMonth() + 1),
		"{DD}": n(t.date.getDate()),
		"{kunde}": t.kunde.replace(/[äöüßÄÖÜ]/g, (e) => SY[e] ?? e),
		"{typ}": t.typ
	}, i = e.replace(/\{nummer\}|\{YYYY\}|\{MM\}|\{DD\}|\{kunde\}|\{typ\}/g, (e) => r[e]);
	return ((i = i.replace(/[/\\:*?"<>|]/g, "-").replace(/\s+/g, " ").replace(/^[\s.]+|[\s.]+$/g, "").slice(0, 120)) || "rechnung-1") + ".pdf";
}
// src/utils/settingsAccess.ts
var wY = ["mcp"], TY = { class: "rw-view rw-view--narrow" }, EY = { class: "rw-settings-title" }, eX = {
	key: 0,
	class: "rw-settingspage"
}, tX = { class: "rw-settingspage__content" }, nX = { class: "rw-section" }, rX = { class: "rw-field" }, iX = { class: "rw-field" }, aX = { class: "rw-form-row" }, oX = { class: "rw-field" }, sX = { class: "rw-field" }, cX = { class: "rw-form-row" }, lX = { class: "rw-field" }, uX = ["placeholder"], dX = { class: "rw-field" }, fX = ["placeholder"], pX = { class: "rw-form-row" }, mX = { class: "rw-field" }, hX = ["placeholder"], gX = { class: "rw-field" }, _X = ["placeholder"], vX = { class: "rw-field" }, yX = ["placeholder"], bX = { class: "rw-hint" }, xX = { class: "rw-form-row" }, SX = { class: "rw-field" }, CX = { class: "rw-field" }, wX = { class: "rw-field" }, TX = { class: "rw-hint" }, EX = { class: "rw-field" }, eZ = ["value"], tZ = { class: "rw-hint" }, nZ = { class: "rw-section" }, rZ = { class: "rw-field" }, iZ = ["placeholder"], aZ = { class: "rw-hint" }, oZ = { class: "rw-form-row" }, sZ = { class: "rw-field" }, cZ = { class: "rw-field" }, lZ = { class: "rw-field" }, uZ = { class: "rw-hint" }, dZ = { class: "rw-field" }, fZ = ["placeholder"], pZ = { class: "rw-form-row" }, mZ = { class: "rw-field" }, hZ = { class: "rw-field" }, gZ = { class: "rw-hint" }, _Z = { class: "rw-section" }, vZ = { class: "rw-field rw-field--inline" }, yZ = { class: "rw-accent" }, bZ = ["aria-label"], xZ = { class: "rw-field" }, SZ = { class: "rw-accent-preview" }, CZ = { class: "rw-hint" }, wZ = {
	key: 0,
	class: "rw-hint"
}, TZ = { class: "rw-field" }, EZ = { class: "rw-logo" }, eQ = ["src", "alt"], tQ = {
	key: 1,
	class: "rw-logo__empty"
}, nQ = { class: "rw-logo__actions" }, rQ = { class: "rw-hint" }, iQ = { class: "rw-field" }, aQ = { class: "rw-hint" }, oQ = { class: "rw-field" }, sQ = { class: "rw-hint" }, cQ = { class: "rw-field" }, lQ = ["placeholder"], uQ = { class: "rw-hint" }, dQ = { class: "rw-section" }, fQ = { class: "rw-field" }, pQ = { class: "rw-hint" }, mQ = { class: "rw-field" }, hQ = { class: "rw-hint" }, gQ = { class: "rw-field rw-reset-mode" }, _Q = { class: "rw-hint" }, vQ = { class: "rw-section" }, yQ = { class: "rw-field" }, bQ = { class: "rw-hint" }, xQ = { class: "rw-field rw-reset-mode" }, SQ = { class: "rw-hint" }, CQ = { class: "rw-section" }, wQ = { class: "rw-field" }, TQ = { class: "rw-hint" }, EQ = { class: "rw-section" }, e$ = {
	key: 0,
	class: "rw-field"
}, t$ = ["placeholder"], n$ = { class: "rw-hint" }, r$ = {
	key: 1,
	class: "rw-field tax-rate-field"
}, i$ = ["value"], a$ = { class: "rw-field" }, o$ = ["onUpdate:modelValue", "aria-label"], s$ = ["onUpdate:modelValue", "placeholder"], c$ = { class: "rw-hint" }, l$ = { class: "rw-field" }, u$ = ["placeholder"], d$ = { class: "rw-section" }, f$ = { class: "rw-field rw-field--narrow" }, p$ = { class: "rw-hint" }, m$ = { class: "rw-section" }, h$ = { class: "rw-field" }, g$ = { class: "rw-hint" }, _$ = { class: "rw-form-row" }, v$ = { class: "rw-field" }, y$ = { class: "rw-field" }, b$ = { class: "rw-section" }, x$ = { class: "rw-field" }, S$ = { class: "rw-archive-folder" }, C$ = {
	key: 0,
	class: "rw-archive-folder__path"
}, w$ = {
	key: 1,
	class: "rw-archive-folder__empty"
}, T$ = { class: "rw-field" }, E$ = ["placeholder"], De = { class: "rw-hint" }, Oe = { class: "rw-section" }, ke = { class: "rw-hint" }, Ae = { class: "rw-form-row" }, je = { class: "rw-field" }, Me = { class: "rw-field rw-field--narrow" }, Ne = { class: "rw-field rw-field--narrow" }, Pe = { value: "none" }, Fe = { class: "rw-form-row" }, Ie = { class: "rw-field" }, Le = { class: "rw-field" }, Re = ["placeholder"], ze = { class: "smtp-test" }, Be = { class: "rw-section" }, Ve = { class: "rw-hint" }, He = { class: "rw-form-row" }, Ue = { class: "rw-field" }, We = { class: "rw-field rw-field--narrow" }, Ge = { class: "rw-field rw-field--narrow" }, Ke = { class: "rw-form-row" }, qe = { class: "rw-field" }, Je = { class: "rw-field" }, Ye = ["placeholder"], Xe = { class: "rw-section" }, Ze = { class: "rw-hint" }, Qe = { class: "rw-section" }, $e = { class: "rw-hint rw-access-intro" }, Dt = { class: "rw-access-group" }, Ot = { class: "rw-access-label" }, kt = { class: "rw-hint rw-access-desc" }, At = { class: "rw-access-group" }, jt = { class: "rw-access-label" }, Mt = { class: "rw-hint rw-access-desc" }, Nt = { class: "rw-section" }, Pt = { class: "rw-section" }, Ft = {
	key: 0,
	class: "rw-section"
}, It = { class: "rw-action-bar" }, Lt = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "SettingsView",
	setup(e) {
		let t = hs(), r = w2(), i = S_(), a = C_(), o = (e) => function(e, t) {
			return !wY.includes(e) || t?.isNextcloudAdmin === !0;
		}(e, i.info), s = E([]);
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
		let c = E(null), u = [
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
		})), p = E([]), m = A(() => {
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
						icon: yW
					},
					{
						key: "bank",
						label: y("rechnungswerk", "Bankverbindung"),
						icon: wW
					},
					{
						key: "branding",
						label: y("rechnungswerk", "Branding"),
						icon: nG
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
						icon: sG
					},
					{
						key: "dateiname",
						label: y("rechnungswerk", "PDF-Dateiname"),
						icon: Eu
					},
					{
						key: "texte",
						label: y("rechnungswerk", "Standardtexte"),
						icon: fG
					}
				]
			},
			{
				label: y("rechnungswerk", "Buchhaltung"),
				items: [{
					key: "steuer",
					label: y("rechnungswerk", "Steuer"),
					icon: _G
				}, {
					key: "zahlung",
					label: y("rechnungswerk", "Zahlung"),
					icon: SG
				}]
			},
			{
				label: y("rechnungswerk", "Versand"),
				items: [
					{
						key: "versand",
						label: y("rechnungswerk", "Versand"),
						icon: eK
					},
					{
						key: "smtp",
						label: y("rechnungswerk", "Eigenes SMTP-Konto"),
						icon: aK
					},
					{
						key: "datev",
						label: y("rechnungswerk", "DATEV-Rückmeldung"),
						icon: uK
					}
				]
			},
			{
				label: y("rechnungswerk", "Ablage & Zugriff"),
				items: [{
					key: "ablage",
					label: y("rechnungswerk", "Ablage in Nextcloud"),
					icon: hK
				}, {
					key: "zugriff",
					label: y("rechnungswerk", "Zugriff & Administration"),
					icon: bK
				}]
			},
			{
				label: y("rechnungswerk", "Lizenz"),
				items: [
					{
						key: "werkplus",
						label: y("rechnungswerk", "WerkPlus"),
						icon: TK
					},
					{
						key: "apikeys",
						label: y("rechnungswerk", "API-Schlüssel"),
						icon: rq
					},
					{
						key: "mcp",
						label: y("rechnungswerk", "KI-Zugriff über MCP"),
						icon: gB
					}
				]
			}
		].map((e) => ({
			...e,
			items: e.items.filter((e) => o(e.key))
		}))), v = E("firma");
		function b() {
			t.push({ name: "text-snippets" });
		}
		let x = E(null), ee = E(!1), te = E(""), ne = E(null);
		async function C(e) {
			te.value = e, await gn(), ne.value?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}
		let T = E(!1), re = E(!1), ie = E(!1), ae = E(!1), oe = E(!1), se = E(0), ce = E((/* @__PURE__ */ new Date()).getFullYear()), le = E((/* @__PURE__ */ new Date()).getMonth() + 1), O = E((/* @__PURE__ */ new Date()).getDate()), ue = E(null), de = E(0), fe = E(null), pe = E(null), me = A(() => c.value?.accentColor || "#2c3e50"), he = A(() => ({
			background: me.value,
			color: function(e) {
				let t = yY(e);
				return t === null ? "#000000" : bY(t, 1) >= bY(t, 0) ? "#ffffff" : "#000000";
			}(me.value)
		})), ge = A(() => function(e) {
			let t = yY(e);
			return t !== null && bY(t, 1) < 4.5;
		}(me.value));
		function _e(e) {
			c.value && (c.value.accentColor = e ?? null);
		}
		let k = E([]), ve = E([]), ye = E([]), be = E(!1), xe = E(!1), Se = E(""), Ce = null, we = E(""), Te = E(""), M = E(!1), Ee = E(""), et = E(!1), tt = E(!1), nt = A(() => c.value?.logoFileId ? x2(c.value.logoFileId) : ""), rt = A(() => be.value ? y("rechnungswerk", "Suche läuft\xA0…") : Se.value.trim().length < 2 ? y("rechnungswerk", "Tippe einen Namen (mind. 2 Zeichen), um Nutzer oder Gruppen zu finden.") : y("rechnungswerk", "Keine Treffer.")), N = A(() => c.value?.numberResetMode === "continuous" || ce.value === ue.value ? se.value : 0), it = A(() => N.value + 1), at = A(() => {
			if (!c.value) return "";
			let e = pe.value && pe.value > 0 ? pe.value : it.value;
			return xY(c.value.numberFormat || "RE-{YYYY}-{####}", e, ce.value, le.value, O.value);
		}), ot = A(() => {
			if (!c.value) return "";
			let e = c.value.quoteNumberResetMode === "continuous" || ce.value === fe.value ? de.value : 0;
			return xY(c.value.quoteNumberFormat || "AN-{YYYY}-{####}", e + 1, ce.value, le.value, O.value);
		}), st = A(() => c.value ? CY(c.value.fileNameFormat || "{nummer}", {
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
				se.value = e.numberCounter, ue.value = e.numberCounterYear, de.value = e.quoteNumberCounter, fe.value = e.quoteNumberCounterYear;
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
			c.value && (e ? T.value = !0 : c.value.smallBusiness = !1);
		}
		function I() {
			T.value = !1, c.value && (c.value.smallBusiness = !0);
		}
		function dt(e) {
			c.value && (e ? re.value = !0 : c.value.datevAutoSend = !1);
		}
		function ft() {
			re.value = !1, c.value && (c.value.datevAutoSend = !0);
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
		function R() {
			oe.value = !1, c.value && (c.value.quoteNumberResetMode = "continuous");
		}
		async function bt() {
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
				C(y("rechnungswerk", "Bei jährlichem Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let t = pe.value;
			if (t == null || !Number.isInteger(t) || t < 1) {
				C(y("rechnungswerk", "Die nächste Rechnungsnummer muss eine ganze Zahl ab 1 sein."));
				return;
			}
			if (t < it.value) {
				C(y("rechnungswerk", "Die nächste Rechnungsnummer muss mindestens {min} sein, da bereits die Nummer {issued} vergeben wurde.", {
					min: it.value,
					issued: N.value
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
				let t = E1(e.percentInput);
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
				xe.value = !0;
				try {
					let e = { ...c.value };
					e.taxRates = o, t > it.value && (e.numberCounter = t - 1), delete e.logoFileId, delete e.archiveFolderId, we.value !== "" && (e.smtpPassword = we.value), Te.value !== "" && (e.imapPassword = Te.value);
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
				M.value = !0, Ee.value = "";
				try {
					await g2({
						host: c.value.smtpHost,
						port: c.value.smtpPort ?? 587,
						security: c.value.smtpSecurity || "starttls",
						user: c.value.smtpUser ?? "",
						password: we.value
					}), et.value = !0, Ee.value = y("rechnungswerk", "Verbindung erfolgreich.");
				} catch (e) {
					et.value = !1, Ee.value = e.message ?? y("rechnungswerk", "Verbindung fehlgeschlagen.");
				} finally {
					M.value = !1;
				}
			}
		}
		function Et(e, t) {
			C(e.message ?? t), console.error("[rechnungswerk] settings:", e);
		}
		return (e, t) => (Y(), V("div", TY, [
			n("h2", EY, W(H(y)("rechnungswerk", "Verwaltung")), 1),
			n("div", {
				ref_key: "errorAnchor",
				ref: ne
			}, [te.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: te.value
			}, null, 8, ["text"])) : q("", !0)], 512),
			c.value ? (Y(), V("div", eX, [L(bB, {
				groups: _.value,
				modelValue: v.value,
				ariaLabel: H(y)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": t[0] ||= (e) => v.value = e
			}, null, 8, [
				"groups",
				"modelValue",
				"ariaLabel"
			]), n("div", tX, [
				X(n("section", nX, [
					n("h3", null, W(H(y)("rechnungswerk", "Firma")), 1),
					n("label", rX, [n("span", null, W(H(y)("rechnungswerk", "Firmenname")), 1), X(n("input", {
						"onUpdate:modelValue": t[1] ||= (e) => c.value.companyName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.companyName]])]),
					n("label", iX, [n("span", null, W(H(y)("rechnungswerk", "Adresse")), 1), X(n("textarea", {
						"onUpdate:modelValue": t[2] ||= (e) => c.value.companyAddress = e,
						class: "rw-input",
						rows: "3"
					}, null, 512), [[D, c.value.companyAddress]])]),
					n("div", aX, [n("label", oX, [n("span", null, W(H(y)("rechnungswerk", "USt-IdNr.")), 1), X(n("input", {
						"onUpdate:modelValue": t[3] ||= (e) => c.value.vatId = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.vatId]])]), n("label", sX, [n("span", null, W(H(y)("rechnungswerk", "Steuernummer")), 1), X(n("input", {
						"onUpdate:modelValue": t[4] ||= (e) => c.value.taxNumber = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.taxNumber]])])]),
					n("div", cX, [n("label", lX, [n("span", null, W(H(y)("rechnungswerk", "Registergericht")), 1), X(n("input", {
						"onUpdate:modelValue": t[5] ||= (e) => c.value.registerCourt = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. Amtsgericht Stuttgart")
					}, null, 8, uX), [[D, c.value.registerCourt]])]), n("label", dX, [n("span", null, W(H(y)("rechnungswerk", "Registernummer")), 1), X(n("input", {
						"onUpdate:modelValue": t[6] ||= (e) => c.value.registerNumber = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. HRB 12345")
					}, null, 8, fX), [[D, c.value.registerNumber]])])]),
					n("div", pX, [n("label", mX, [n("span", null, W(H(y)("rechnungswerk", "Sitz")), 1), X(n("input", {
						"onUpdate:modelValue": t[7] ||= (e) => c.value.registeredOffice = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. Stuttgart")
					}, null, 8, hX), [[D, c.value.registeredOffice]])]), n("label", gX, [n("span", null, W(H(y)("rechnungswerk", "Webseite")), 1), X(n("input", {
						"onUpdate:modelValue": t[8] ||= (e) => c.value.website = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. www.beispiel.de")
					}, null, 8, _X), [[D, c.value.website]])])]),
					n("label", vX, [n("span", null, W(H(y)("rechnungswerk", "Geschäftsführung oder Vorstand")), 1), X(n("input", {
						"onUpdate:modelValue": t[9] ||= (e) => c.value.management = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. Geschäftsführer: Max Mustermann")
					}, null, 8, yX), [[D, c.value.management]])]),
					n("p", bX, W(H(y)("rechnungswerk", "Pflichtangaben im Fuß: GmbH, UG und AG nennen Sitz, Registergericht und Registernummer, dazu GmbH und UG alle Geschäftsführer, eine AG alle Vorstandsmitglieder und den Vorsitz des Vorstands, jeweils mit ausgeschriebenem Vornamen. Gibt es einen Aufsichtsrat, gehört dessen Vorsitz in den zusätzlichen Text im Fuß. Eine GmbH & Co. KG nennt dort zusätzlich Firma, Sitz, Registergericht, Registernummer und Geschäftsführer der Komplementärin. Eingetragene Kaufleute, OHG und KG nennen Sitz, Registergericht und Registernummer. Der Sitz ist der Ort laut Handelsregister und steht zusätzlich zur Anschrift, auch wenn der Ort derselbe ist. Leere Felder erscheinen nicht auf der Rechnung.")), 1),
					g.value ? q("", !0) : (Y(), z(H(Q), {
						key: 0,
						type: "warning",
						heading: H(y)("rechnungswerk", "Deine E-Rechnungen lösen bei Prüfprogrammen einen Fehler aus."),
						text: H(y)("rechnungswerk", "Ohne USt-IdNr. oder Registernummer (z. B. Handelsregister) meldet die Prüfung nach EN 16931 einen Fehler. Steuerlich ist das unschädlich, die Steuernummer reicht als Pflichtangabe. Manche Unternehmen weisen solche Rechnungen aber automatisch zurück. Trage für Rechnungen an Unternehmen deshalb eines der beiden Felder ein. Eine USt-IdNr. kannst du kostenlos beim Bundeszentralamt für Steuern beantragen, auch als Kleinunternehmer.")
					}, null, 8, ["heading", "text"])),
					n("div", xX, [
						n("label", SX, [n("span", null, W(H(y)("rechnungswerk", "Ansprechpartner")), 1), X(n("input", {
							"onUpdate:modelValue": t[10] ||= (e) => c.value.contactPerson = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[D, c.value.contactPerson]])]),
						n("label", CX, [n("span", null, W(H(y)("rechnungswerk", "Telefon")), 1), X(n("input", {
							"onUpdate:modelValue": t[11] ||= (e) => c.value.contactPhone = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[D, c.value.contactPhone]])]),
						n("label", wX, [n("span", null, W(H(y)("rechnungswerk", "Kontakt-E-Mail")), 1), X(n("input", {
							"onUpdate:modelValue": t[12] ||= (e) => c.value.contactEmail = e,
							class: "rw-input",
							type: "email"
						}, null, 512), [[D, c.value.contactEmail]])])
					]),
					n("p", TX, W(H(y)("rechnungswerk", "Ansprechpartner und Kontaktdaten erscheinen auf jeder Rechnung (für Rückfragen des Kunden).")), 1),
					n("label", EX, [n("span", null, W(H(y)("rechnungswerk", "Zeitzone")), 1), X(n("select", {
						"onUpdate:modelValue": t[13] ||= (e) => h.value = e,
						class: "rw-input"
					}, [(Y(!0), V(P, null, l(m.value, (e) => (Y(), V("option", {
						key: e.id,
						value: e.id
					}, W(e.label), 9, eZ))), 128))], 512), [[S, h.value]])]),
					n("p", tZ, W(H(y)("rechnungswerk", "Bestimmt, welcher Tag „heute“ ist: Rechnungsdatum, Jahr der Rechnungsnummer, Fälligkeit und Zahlungsdatum. Automatisch nimmt die Zeitzone des Servers, ist dort keine eingestellt, Europe/Berlin.")), 1)
				], 512), [[En, v.value === "firma"]]),
				X(n("section", nZ, [
					n("h3", null, W(H(y)("rechnungswerk", "Bankverbindung")), 1),
					n("label", rZ, [n("span", null, W(H(y)("rechnungswerk", "Kontoinhaber")), 1), X(n("input", {
						"onUpdate:modelValue": t[14] ||= (e) => c.value.accountHolder = e,
						class: "rw-input",
						type: "text",
						maxlength: "70",
						placeholder: c.value.companyName ?? ""
					}, null, 8, iZ), [[D, c.value.accountHolder]])]),
					n("p", aZ, W(H(y)("rechnungswerk", "Leer lassen, wenn das Konto auf den Firmennamen läuft.")), 1),
					n("div", oZ, [n("label", sZ, [n("span", null, W(H(y)("rechnungswerk", "IBAN")), 1), X(n("input", {
						"onUpdate:modelValue": t[15] ||= (e) => c.value.iban = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.iban]])]), n("label", cZ, [n("span", null, W(H(y)("rechnungswerk", "BIC")), 1), X(n("input", {
						"onUpdate:modelValue": t[16] ||= (e) => c.value.bic = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.bic]])])]),
					n("label", lZ, [n("span", null, W(H(y)("rechnungswerk", "Bankname")), 1), X(n("input", {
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
					n("p", uZ, W(H(y)("rechnungswerk", "Druckt einen EPC-QR-Code neben die Bankverbindung: Kunden scannen ihn mit der Banking-App, Empfänger, Betrag und Verwendungszweck sind vorausgefüllt. Erscheint nur auf Rechnungen zum Überweisen mit positivem Betrag, nicht auf Stornobelegen, Lastschrift- oder Bar-Rechnungen.")), 1),
					H(a) ? (Y(), V(P, { key: 0 }, [
						n("h3", null, W(H(y)("rechnungswerk", "SEPA-Lastschrift")), 1),
						n("label", dZ, [n("span", null, W(H(y)("rechnungswerk", "Gläubiger-ID")), 1), X(n("input", {
							"onUpdate:modelValue": t[19] ||= (e) => c.value.sepaCreditorId = e,
							class: "rw-input",
							type: "text",
							maxlength: "35",
							placeholder: H(y)("rechnungswerk", "z. B. DE98ZZZ09999999999")
						}, null, 8, fZ), [[D, c.value.sepaCreditorId]])]),
						n("div", pZ, [n("label", mZ, [n("span", null, W(H(y)("rechnungswerk", "Vorabankündigung (Kalendertage)")), 1), X(n("input", {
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
						]])]), n("label", hZ, [n("span", null, W(H(y)("rechnungswerk", "Einreichungsvorlauf (Bankarbeitstage)")), 1), X(n("input", {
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
						n("p", gZ, W(H(y)("rechnungswerk", "Eingezogen wird auf das Konto oben. Die Rechnung kündigt den Einzug an; 14 Tage sind die Regel, kürzer nur, wenn es mit dem Kunden vereinbart ist. Der Vorlauf gibt an, wie viele Bankarbeitstage vor dem Einzugsdatum die Datei bei der Bank sein muss.")), 1)
					], 64)) : q("", !0)
				], 512), [[En, v.value === "bank"]]),
				X(n("section", _Z, [
					n("h3", null, W(H(y)("rechnungswerk", "Branding")), 1),
					n("div", vZ, [n("span", null, W(H(y)("rechnungswerk", "Akzentfarbe")), 1), n("div", yZ, [L(H(pW), {
						modelValue: me.value,
						advancedFields: "",
						"onUpdate:modelValue": _e
					}, {
						default: j(() => [n("button", {
							type: "button",
							class: "rw-accent__trigger",
							"aria-label": H(y)("rechnungswerk", "Akzentfarbe") + ": " + me.value.toUpperCase(),
							style: gt(he.value)
						}, W(me.value.toUpperCase()), 13, bZ)]),
						_: 1
					}, 8, ["modelValue"]), c.value.accentColor ? (Y(), z(H(J), {
						key: 0,
						variant: "tertiary",
						onClick: t[22] ||= (e) => c.value.accentColor = null
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Zurücksetzen")), 1)]),
						_: 1
					})) : q("", !0)])]),
					n("div", xZ, [
						n("table", SZ, [n("thead", null, [n("tr", { style: gt(he.value) }, [...t[56] ||= [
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
						n("p", CZ, W(H(y)("rechnungswerk", "So erscheint die Kopfzeile der Positionstabelle auf der Rechnung.")), 1),
						ge.value ? (Y(), V("p", wZ, W(H(y)("rechnungswerk", "Auf dieser Farbe wäre weiße Schrift zu blass, deshalb steht sie schwarz auf der Rechnung. Die Farbe selbst bleibt unverändert.")), 1)) : q("", !0)
					]),
					n("div", TZ, [
						n("span", null, W(H(y)("rechnungswerk", "Firmenlogo")), 1),
						n("div", EZ, [c.value.logoFileId ? (Y(), V("img", {
							key: 0,
							src: nt.value,
							alt: H(y)("rechnungswerk", "Firmenlogo"),
							class: "rw-logo__preview"
						}, null, 8, eQ)) : (Y(), V("span", tQ, W(H(y)("rechnungswerk", "Kein Logo gewählt")), 1)), n("div", nQ, [L(H(J), {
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
						n("p", rQ, W(H(y)("rechnungswerk", "Wird oben auf der Rechnung angezeigt. PNG, JPEG oder GIF.")), 1)
					]),
					n("div", iQ, [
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
						n("p", aQ, W(H(y)("rechnungswerk", "Ohne Logo steht an dieser Stelle der Firmenname.")), 1)
					]),
					n("div", oQ, [
						n("span", null, W(H(y)("rechnungswerk", "Angaben im Infoblock")), 1),
						(Y(!0), V(P, null, l(H(f), (e) => (Y(), z(H(ht), {
							key: e.value,
							modelValue: !c.value.infoHidden.includes(e.value),
							"onUpdate:modelValue": (t) => function(e, t) {
								c.value && (c.value.infoHidden = mW(c.value.infoHidden, e, t));
							}(e.value, t)
						}, {
							default: j(() => [B(W(e.label), 1)]),
							_: 2
						}, 1032, ["modelValue", "onUpdate:modelValue"]))), 128)),
						n("p", sQ, W(H(y)("rechnungswerk", "Eingeschaltete Angaben erscheinen rechts neben der Anschrift, wenn sie auf der Rechnung ausgefüllt sind. Rechnungsnummer, Datum, Leistungszeitraum und Fälligkeit stehen immer dort. Die USt-IdNr. des Kunden erscheint bei innergemeinschaftlichen Lieferungen und Reverse Charge, wo sie Pflicht ist. In der E-Rechnung bleiben alle Angaben enthalten.")), 1)
					]),
					n("label", cQ, [n("span", null, W(H(y)("rechnungswerk", "Zusätzlicher Text im Fuß")), 1), X(n("textarea", {
						"onUpdate:modelValue": t[24] ||= (e) => c.value.footerText = e,
						class: "rw-input",
						rows: "2",
						maxlength: "300",
						placeholder: H(y)("rechnungswerk", "z. B. Vorstand: Erika Muster (Vorsitzende), Max Beispiel")
					}, null, 8, lQ), [[D, c.value.footerText]])]),
					n("p", uQ, W(H(y)("rechnungswerk", "Erscheint unter den Firmenangaben im Fuß jeder Seite, etwa für den Vorstand eines Vereins oder den Vorsitz des Aufsichtsrats.")), 1)
				], 512), [[En, v.value === "branding"]]),
				X(n("section", dQ, [
					n("h3", null, W(H(y)("rechnungswerk", "Rechnungsnummer")), 1),
					n("label", fQ, [n("span", null, W(H(y)("rechnungswerk", "Format")), 1), X(n("input", {
						"onUpdate:modelValue": t[25] ||= (e) => c.value.numberFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.numberFormat]])]),
					n("p", pQ, [
						B(W(H(y)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[58] ||= n("br", null, null, -1),
						B(" " + W(H(y)("rechnungswerk", "Vorschau: {preview}", { preview: at.value })), 1)
					]),
					n("label", mQ, [n("span", null, W(H(y)("rechnungswerk", "Nächste Rechnungsnummer")), 1), X(n("input", {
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
					n("p", hQ, W(H(y)("rechnungswerk", "Die laufende Nummer der nächsten Rechnung. Zum Einstieg in eine bestehende Nummernfolge hier den gewünschten Wert setzen. Nummern lassen sich nur vorwärts setzen, nie unter eine bereits vergebene.")), 1),
					n("div", gQ, [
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
					n("p", _Q, W(H(y)("rechnungswerk", "Bei „Jährlich zurücksetzen“ muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten, sonst entstehen doppelte Rechnungsnummern. „Fortlaufend“ kommt ohne Jahr aus.")), 1)
				], 512), [[En, v.value === "rechnungsnummer"]]),
				X(n("section", vQ, [
					n("h3", null, W(H(y)("rechnungswerk", "Angebotsnummer")), 1),
					n("label", yQ, [n("span", null, W(H(y)("rechnungswerk", "Format")), 1), X(n("input", {
						"onUpdate:modelValue": t[27] ||= (e) => c.value.quoteNumberFormat = e,
						class: "rw-input",
						type: "text",
						placeholder: "AN-{YYYY}-{####}"
					}, null, 512), [[D, c.value.quoteNumberFormat]])]),
					n("p", bQ, [
						B(W(H(y)("rechnungswerk", "Eigener, von den Rechnungen unabhängiger Nummernkreis. Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[59] ||= n("br", null, null, -1),
						B(" " + W(H(y)("rechnungswerk", "Vorschau: {preview}", { preview: ot.value })), 1)
					]),
					n("div", xQ, [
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
					n("p", SQ, W(H(y)("rechnungswerk", "Angebote haben keine gesetzliche Nummernkreis-Pflicht; Lücken sind erlaubt. Bei „Jährlich zurücksetzen“ muss das Format dennoch eine Jahreskomponente enthalten.")), 1)
				], 512), [[En, v.value === "angebotsnummer"]]),
				X(n("section", CQ, [
					n("h3", null, W(H(y)("rechnungswerk", "PDF-Dateiname")), 1),
					n("label", wQ, [n("span", null, W(H(y)("rechnungswerk", "Schema")), 1), X(n("input", {
						"onUpdate:modelValue": t[28] ||= (e) => c.value.fileNameFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.fileNameFormat]])]),
					n("p", TQ, [
						B(W(H(y)("rechnungswerk", "Gilt für Download, Kundenmail und DATEV-Mail. Platzhalter: {nummer} Rechnungsnummer, {YYYY}/{MM}/{DD} Rechnungsdatum, {kunde} Kundenname, {typ} Rechnung/Storno. {nummer} ist Pflicht.")) + " ", 1),
						t[60] ||= n("br", null, null, -1),
						B(" " + W(H(y)("rechnungswerk", "Vorschau: {preview}", { preview: st.value })), 1)
					])
				], 512), [[En, v.value === "dateiname"]]),
				X(n("section", EQ, [
					n("h3", null, W(H(y)("rechnungswerk", "Steuer")), 1),
					L(H(ht), {
						type: "switch",
						modelValue: c.value.smallBusiness,
						"onUpdate:modelValue": ut
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Kleinunternehmer nach §19 UStG (kein USt-Ausweis)")), 1)]),
						_: 1
					}, 8, ["modelValue"]),
					c.value.smallBusiness ? (Y(), V("label", e$, [
						n("span", null, W(H(y)("rechnungswerk", "Hinweistext auf der Rechnung (§ 19 UStG)")), 1),
						X(n("textarea", {
							"onUpdate:modelValue": t[29] ||= (e) => c.value.smallBusinessNote = e,
							class: "rw-input",
							rows: "2",
							placeholder: H(l2)
						}, null, 8, t$), [[D, c.value.smallBusinessNote]]),
						n("span", n$, W(H(y)("rechnungswerk", "Erscheint bei aktiviertem Kleinunternehmer-Status auf der Rechnung. Leer lassen für den Standardtext.")), 1)
					])) : q("", !0),
					c.value.smallBusiness ? q("", !0) : (Y(), V("label", r$, [n("span", null, W(H(y)("rechnungswerk", "Standard-USt-Satz")), 1), X(n("select", {
						"onUpdate:modelValue": t[30] ||= (e) => c.value.defaultTaxRateBp = e,
						class: "rw-input"
					}, [(Y(!0), V(P, null, l(H(r).rateOptions(c.value.defaultTaxRateBp), (e) => (Y(), V("option", {
						key: e.rateBp,
						value: e.rateBp
					}, W(H(T1)(e.rateBp)), 9, i$))), 128))], 512), [[
						S,
						c.value.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])),
					n("div", a$, [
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
							}, null, 8, o$), [[D, e.percentInput]]),
							X(n("input", {
								"onUpdate:modelValue": (t) => e.label = t,
								class: "rw-input",
								type: "text",
								maxlength: "80",
								placeholder: H(y)("rechnungswerk", "Beschriftung für die Steuerzeile (optional)")
							}, null, 8, s$), [[D, e.label]]),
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
						n("span", c$, W(H(y)("rechnungswerk", "Satz in Prozent mit einer Nachkommastelle, z. B. 7,8. Die Beschriftung erscheint in der Steuerzeile des Belegs und in der E-Rechnung.")), 1)
					]),
					n("label", l$, [n("span", null, W(H(y)("rechnungswerk", "Vorbelegung Befreiungsgrund (steuerfrei Inland)")), 1), X(n("input", {
						"onUpdate:modelValue": t[32] ||= (e) => c.value.exemptDomesticReasonDefault = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						placeholder: H(y)("rechnungswerk", "Steuerfrei nach § 4 Nr. 12 Buchst. a UStG")
					}, null, 8, u$), [[D, c.value.exemptDomesticReasonDefault]])])
				], 512), [[En, v.value === "steuer"]]),
				X(n("section", d$, [
					n("h3", null, W(H(y)("rechnungswerk", "Zahlung")), 1),
					n("label", f$, [n("span", null, W(H(y)("rechnungswerk", "Standard-Zahlungsziel (Tage)")), 1), X(n("input", {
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
					n("p", p$, W(H(y)("rechnungswerk", "Wird bei neuen Rechnungen als Zahlungsziel vorbelegt. Leer lassen für kein Standardziel.")), 1)
				], 512), [[En, v.value === "zahlung"]]),
				X(n("section", m$, [
					n("h3", null, W(H(y)("rechnungswerk", "Versand")), 1),
					n("label", h$, [n("span", null, W(H(y)("rechnungswerk", "DATEV-Upload-Mail")), 1), X(n("input", {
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
						default: j(() => [B(W(H(y)("rechnungswerk", "E-Rechnung beim Festschreiben automatisch an DATEV senden")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("p", g$, W(H(y)("rechnungswerk", "Sendet bei jedem Festschreiben automatisch eine E-Mail mit der ZUGFeRD-PDF an die DATEV-Upload-Mail.")), 1),
					n("div", _$, [n("label", v$, [n("span", null, W(H(y)("rechnungswerk", "Absender-Name")), 1), X(n("input", {
						"onUpdate:modelValue": t[35] ||= (e) => c.value.smtpFromName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.smtpFromName]])]), n("label", y$, [n("span", null, W(H(y)("rechnungswerk", "Absender-E-Mail")), 1), X(n("input", {
						"onUpdate:modelValue": t[36] ||= (e) => c.value.smtpFromEmail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[D, c.value.smtpFromEmail]])])])
				], 512), [[En, v.value === "versand"]]),
				X(n("section", b$, [
					n("h3", null, W(H(y)("rechnungswerk", "Ablage in Nextcloud")), 1),
					n("div", x$, [n("span", null, W(H(y)("rechnungswerk", "Zielordner")), 1), n("div", S$, [
						x.value ? (Y(), V("span", C$, W(x.value), 1)) : (Y(), V("span", w$, W(H(y)("rechnungswerk", "Kein Ordner gewählt")), 1)),
						L(H(J), {
							disabled: ee.value,
							onClick: bt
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
					n("label", T$, [n("span", null, W(H(y)("rechnungswerk", "Unterordner (optional)")), 1), X(n("input", {
						"onUpdate:modelValue": t[37] ||= (e) => c.value.archiveSubfolder = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. {YYYY}")
					}, null, 8, E$), [[D, c.value.archiveSubfolder]])]),
					n("p", De, [
						B(W(H(y)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {MM} Monat, {DD} Tag (Rechnungsdatum). Unterordner werden bei Bedarf angelegt. Vorhandene Dateien werden nie überschrieben.")) + " ", 1),
						t[61] ||= n("br", null, null, -1),
						B(" " + W(H(y)("rechnungswerk", "Komfort-Ablage für den Team-Zugriff. Kein revisionssicheres Archiv, die GoBD-Archivierung erfolgt über DATEV bzw. Steuerberater.")), 1)
					])
				], 512), [[En, v.value === "ablage"]]),
				X(n("section", Oe, [
					n("h3", null, W(H(y)("rechnungswerk", "Eigenes SMTP-Konto (optional)")), 1),
					n("p", ke, W(H(y)("rechnungswerk", "Ohne eigenes Konto wird der globale Nextcloud-Mailserver genutzt. Mit eigenem Konto gehen Rechnungs-Mails über diesen Server – nutze ein Konto, das die Absenderadresse besitzt (SPF/DMARC).")), 1),
					n("div", Ae, [
						n("label", je, [n("span", null, W(H(y)("rechnungswerk", "Server (Host)")), 1), X(n("input", {
							"onUpdate:modelValue": t[38] ||= (e) => c.value.smtpHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "smtp.example.com"
						}, null, 512), [[D, c.value.smtpHost]])]),
						n("label", Me, [n("span", null, W(H(y)("rechnungswerk", "Port")), 1), X(n("input", {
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
						n("label", Ne, [n("span", null, W(H(y)("rechnungswerk", "Verschlüsselung")), 1), X(n("select", {
							"onUpdate:modelValue": t[40] ||= (e) => c.value.smtpSecurity = e,
							class: "rw-input"
						}, [
							t[62] ||= n("option", { value: "starttls" }, "STARTTLS", -1),
							t[63] ||= n("option", { value: "ssl" }, "SSL/TLS", -1),
							n("option", Pe, W(H(y)("rechnungswerk", "Keine")), 1)
						], 512), [[S, c.value.smtpSecurity]])])
					]),
					n("div", Fe, [n("label", Ie, [n("span", null, W(H(y)("rechnungswerk", "Benutzer")), 1), X(n("input", {
						"onUpdate:modelValue": t[41] ||= (e) => c.value.smtpUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.smtpUser]])]), n("label", Le, [n("span", null, W(H(y)("rechnungswerk", "Passwort")), 1), X(n("input", {
						"onUpdate:modelValue": t[42] ||= (e) => we.value = e,
						class: "rw-input",
						type: "password",
						placeholder: c.value.smtpPasswordSet ? H(y)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, Re), [[D, we.value]])])]),
					n("div", ze, [L(H(J), {
						disabled: !c.value.smtpHost || M.value,
						onClick: Tt
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Verbindung testen")), 1)]),
						_: 1
					}, 8, ["disabled"]), Ee.value ? (Y(), V("span", {
						key: 0,
						class: K(["smtp-test__result", et.value ? "rw-ok" : "rw-err"])
					}, W(Ee.value), 3)) : q("", !0)])
				], 512), [[En, v.value === "smtp"]]),
				X(n("section", Be, [
					n("h3", null, W(H(y)("rechnungswerk", "DATEV-Rückmeldung (IMAP, optional)")), 1),
					n("p", Ve, W(H(y)("rechnungswerk", "DATEV bestätigt hochgeladene Belege per Antwort-Mail an die Absenderadresse. Mit diesem IMAP-Konto wird das Postfach periodisch geprüft und der Status (gesendet → bestätigt) automatisch gesetzt. In der Regel dasselbe Postfach wie der SMTP-Absender.")), 1),
					n("div", He, [
						n("label", Ue, [n("span", null, W(H(y)("rechnungswerk", "Server (Host)")), 1), X(n("input", {
							"onUpdate:modelValue": t[43] ||= (e) => c.value.imapHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "imap.example.com"
						}, null, 512), [[D, c.value.imapHost]])]),
						n("label", We, [n("span", null, W(H(y)("rechnungswerk", "Port")), 1), X(n("input", {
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
						n("label", Ge, [n("span", null, W(H(y)("rechnungswerk", "Verschlüsselung")), 1), X(n("select", {
							"onUpdate:modelValue": t[45] ||= (e) => c.value.imapSecurity = e,
							class: "rw-input"
						}, [...t[64] ||= [
							n("option", { value: "ssl" }, "SSL/TLS", -1),
							n("option", { value: "starttls" }, "STARTTLS", -1),
							n("option", { value: "tls" }, "TLS", -1)
						]], 512), [[S, c.value.imapSecurity]])])
					]),
					n("div", Ke, [n("label", qe, [n("span", null, W(H(y)("rechnungswerk", "Benutzer")), 1), X(n("input", {
						"onUpdate:modelValue": t[46] ||= (e) => c.value.imapUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.imapUser]])]), n("label", Je, [n("span", null, W(H(y)("rechnungswerk", "Passwort")), 1), X(n("input", {
						"onUpdate:modelValue": t[47] ||= (e) => Te.value = e,
						class: "rw-input",
						type: "password",
						placeholder: c.value.imapPasswordSet ? H(y)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, Ye), [[D, Te.value]])])]),
					L(H(ht), {
						modelValue: c.value.imapCleanup,
						disabled: !c.value.imapHost,
						"onUpdate:modelValue": t[48] ||= (e) => c.value.imapCleanup = e
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Bestätigte DATEV-Quittungen nach Verarbeitung in den Papierkorb verschieben (nur eigene, bestätigte Mails)")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"])
				], 512), [[En, v.value === "datev"]]),
				X(n("section", Xe, [
					n("h3", null, W(H(y)("rechnungswerk", "Standardtexte")), 1),
					n("p", Ze, W(H(y)("rechnungswerk", "Anrede-, Einleitungs- und Schlusstexte werden jetzt als Textbausteine verwaltet – getrennt für Rechnungen und Angebote, mit mehreren Vorlagen je Textbereich.")), 1),
					L(H(J), { onClick: b }, {
						icon: j(() => [L(md, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "Textbausteine verwalten")), 1)]),
						_: 1
					})
				], 512), [[En, v.value === "texte"]]),
				X(n("section", Qe, [
					n("h3", null, W(H(y)("rechnungswerk", "Zugriff & Administration")), 1),
					n("p", $e, W(H(y)("rechnungswerk", "Lege fest, wer RechnungsWerk nutzen darf. Nextcloud-Server-Administratoren sind immer Admin.")), 1),
					n("div", Dt, [
						n("span", Ot, W(H(y)("rechnungswerk", "App-Administratoren")), 1),
						n("p", kt, W(H(y)("rechnungswerk", "Dürfen Firmendaten, Nummernkreis, DATEV und den Zugriff festlegen.")), 1),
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
					n("div", At, [
						n("span", jt, W(H(y)("rechnungswerk", "Berechtigte Nutzer")), 1),
						n("p", Mt, W(H(y)("rechnungswerk", "Dürfen Rechnungen anlegen, sehen, herunterladen und versenden.")), 1),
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
				X(n("section", Nt, [n("h3", null, W(H(y)("rechnungswerk", "WerkPlus")), 1), L(vY)], 512), [[En, v.value === "werkplus"]]),
				X(n("section", Pt, [n("h3", null, W(H(y)("rechnungswerk", "API-Schlüssel")), 1), L(wq)], 512), [[En, v.value === "apikeys"]]),
				o("mcp") ? X((Y(), V("section", Ft, [n("h3", null, W(H(y)("rechnungswerk", "KI-Zugriff über MCP")), 1), L(SJ)], 512)), [[En, v.value === "mcp"]]) : q("", !0),
				X(n("div", It, [L(H(J), {
					variant: "primary",
					disabled: H(r).saving || xe.value,
					onClick: wt
				}, {
					icon: j(() => [L(tB, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])], 512), [[En, !["werkplus", "mcp"].includes(v.value)]])
			])])) : q("", !0),
			L(f1, {
				open: T.value,
				name: H(y)("rechnungswerk", "Kleinunternehmer §19 aktivieren"),
				message: H(y)("rechnungswerk", "Damit werden künftige Rechnungen ohne Umsatzsteuer ausgewiesen (§19 UStG). Bestehende festgeschriebene Rechnungen bleiben unverändert. Fortfahren?"),
				confirmLabel: H(y)("rechnungswerk", "Aktivieren"),
				onClose: t[51] ||= (e) => T.value = !1,
				onConfirm: I
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(f1, {
				open: re.value,
				name: H(y)("rechnungswerk", "Automatischen DATEV-Versand aktivieren"),
				message: H(y)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben automatisch eine E-Mail mit der E-Rechnung an die hinterlegte DATEV-Upload-Mail gesendet. Fortfahren?"),
				confirmLabel: H(y)("rechnungswerk", "Aktivieren"),
				onClose: t[52] ||= (e) => re.value = !1,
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
				onConfirm: R
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-b7118c8b"]]), Rt = { class: "rw-view" }, zt = { class: "rw-view__head" }, Bt = { class: "rw-view__actions" }, Vt = ["placeholder", "aria-label"], Ht = { class: "rw-hint" }, Ut = {
	key: 2,
	class: "rw-table-wrap"
}, Wt = { class: "rw-table" }, Gt = { class: "rw-muted" }, Kt = 50, qt = /* @__PURE__ */ U({
	__name: "AuditView",
	setup(e) {
		let t = E([]), r = E(""), i = E(!1), a = E(!1), o = E(!1), s = E(""), c = 0;
		async function u(e) {
			let n = ++c;
			i.value = !0, s.value = "";
			try {
				let i = await v9(r.value.trim(), Kt, e);
				if (n !== c) return;
				let a = new Set(t.value.map((e) => e.id));
				t.value = e === 0 ? i : [...t.value, ...i.filter((e) => !a.has(e.id))], o.value = i.length === Kt;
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
			let u = we("router-link");
			return Y(), V("div", Rt, [
				n("div", zt, [n("h2", null, W(H(y)("rechnungswerk", "Protokoll")), 1), n("div", Bt, [X(n("input", {
					"onUpdate:modelValue": c[0] ||= (e) => r.value = e,
					class: "rw-input",
					type: "search",
					placeholder: H(y)("rechnungswerk", "Nach Nummer filtern"),
					"aria-label": H(y)("rechnungswerk", "Nach Nummer filtern")
				}, null, 8, Vt), [[D, r.value]])])]),
				n("p", Ht, W(H(y)("rechnungswerk", "Wer was an Rechnungen und Angeboten getan hat, auch über API-Schlüssel. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1),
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
				}, 8, ["name"])) : t.value.length > 0 ? (Y(), V("div", Ut, [n("table", Wt, [n("thead", null, [n("tr", null, [
					n("th", null, W(H(y)("rechnungswerk", "Zeitpunkt")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Beleg")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Vorgang")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Durch")), 1)
				])]), n("tbody", null, [(Y(!0), V(P, null, l(t.value, (e) => (Y(), V("tr", { key: e.id }, [
					n("td", Gt, W(H(S9)(e.createdAt)), 1),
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
						default: j(() => [B(W(H(x9)(e)), 1)]),
						_: 2
					}, 1032, ["to"])) : (Y(), V(P, { key: 1 }, [B(W(H(x9)(e)), 1)], 64))]),
					n("td", null, W(H(y9)(e.action)), 1),
					n("td", null, W(H(b9)(e)), 1)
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
}), Jt = {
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
}, Yt = ["aria-hidden", "aria-label"], Xt = [
	"fill",
	"width",
	"height"
], Zt = { key: 0 }, Qt = /*#__PURE__*/ Z(Jt, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", Zt, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z" }, null, -1)], 8, Xt))], 16, Yt);
}]]), $t = {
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
}, Dn = ["aria-hidden", "aria-label"], On = [
	"fill",
	"width",
	"height"
], kn = { key: 0 }, An = /*#__PURE__*/ Z($t, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", kn, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, On))], 16, Dn);
}]]), jn = {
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
}, Mn = ["aria-hidden", "aria-label"], Nn = [
	"fill",
	"width",
	"height"
], Pn = { key: 0 }, Fn = /*#__PURE__*/ Z(jn, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", Pn, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M17.8 21.2L15 18.2L16.2 17L17.8 18.6L21.4 15L22.6 16.4L17.8 21.2M13 10H10V17H12.1C12.2 16.2 12.6 15.4 13 14.7V10M16 10V12.3C16.6 12.1 17.3 12 18 12C18.3 12 18.7 12 19 12.1V10H16M12.1 19H2V22H13.5C12.8 21.2 12.3 20.1 12.1 19M21 6L11.5 1L2 6V8H21V6M7 17V10H4V17H7Z" }, null, -1)], 8, Nn))], 16, Mn);
}]]), In = {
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
}, Ln = ["aria-hidden", "aria-label"], Rn = [
	"fill",
	"width",
	"height"
], zn = { key: 0 }, Bn = /*#__PURE__*/ Z(In, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", zn, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z" }, null, -1)], 8, Rn))], 16, Ln);
}]]), Vn = { class: "rw-view" }, Hn = { class: "rw-view__head" }, Un = { class: "rw-skipped" }, Wn = { class: "rw-section" }, Gn = { class: "rw-toolbar" }, Kn = ["aria-label"], qn = [
	"data-scheme",
	"aria-pressed",
	"onClick"
], Jn = { class: "rw-field rw-until-field" }, Yn = { class: "rw-hint" }, Xn = {
	key: 1,
	class: "rw-hint"
}, Zn = {
	key: 2,
	class: "rw-table-wrap"
}, Qn = { class: "rw-table" }, $n = { class: "rw-col-check" }, Dr = { class: "hidden-visually" }, Or = { class: "num" }, kr = { class: "rw-due" }, Ar = { class: "rw-col-check" }, jr = [
	"checked",
	"disabled",
	"aria-label",
	"onChange"
], Mr = { class: "rw-nowrap" }, Nr = { class: "rw-nowrap" }, Pr = {
	key: 0,
	class: "rw-subline"
}, Fr = { class: "rw-nowrap" }, Ir = { class: "rw-nowrap" }, Lr = ["title"], Rr = { class: "hidden-visually" }, zr = { class: "num" }, Br = { class: "rw-due-actions" }, Vr = { class: "rw-chip rw-chip--sum rw-due-sum" }, Hr = {
	key: 0,
	class: "rw-section"
}, Ur = { class: "rw-hint" }, Wr = { class: "rw-table-wrap" }, Gr = { class: "rw-table" }, Kr = { class: "num" }, qr = { class: "rw-problems" }, Jr = { class: "rw-nowrap" }, Yr = { class: "rw-nowrap" }, Xr = { class: "rw-nowrap" }, Zr = { class: "rw-problem-reason" }, Qr = { class: "num" }, $r = { class: "rw-section" }, Di = {
	key: 0,
	class: "rw-hint"
}, Oi = {
	key: 1,
	class: "rw-table-wrap"
}, ki = { class: "rw-table" }, Ai = { class: "num" }, ji = { class: "num" }, Mi = { class: "rw-batches" }, Ni = { class: "rw-batch" }, Pi = { class: "rw-nowrap" }, Fi = { class: "rw-subline" }, Ii = { class: "rw-nowrap" }, Li = { class: "num" }, Ri = { class: "num" }, zi = {
	key: 0,
	class: "rw-subline"
}, Bi = { class: "rw-col-actions" }, Vi = { class: "rw-actions" }, Hi = {
	key: 0,
	class: "rw-batch-items"
}, Ui = { colspan: "7" }, Wi = {
	key: 1,
	class: "rw-table rw-table--nested"
}, Gi = { class: "num" }, Ki = { class: "rw-nowrap" }, qi = { class: "rw-nowrap" }, Ji = { class: "num" }, Yi = { class: "rw-subline" }, Xi = { class: "rw-col-actions" }, Zi = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "SepaBatchesView",
	setup(e) {
		let t = ["CORE", "B2B"], r = C_(), i = S_(), a = A(() => i.info?.canEdit === !0), o = E(null), s = E([]), c = E("CORE"), u = E(""), d = E(/* @__PURE__ */ new Set()), f = E(!1), p = E(!1), h = E(""), g = E(""), _ = E([]), v = E(null), b = A(() => (o.value?.items ?? []).filter((e) => e.problem === null && e.scheme === c.value)), x = A(() => (o.value?.items ?? []).filter((e) => e.problem !== null)), S = E(null), ee = E([]), te = E(!1), ne = E(null), C = A(() => b.value.filter((e) => d.value.has(e.invoiceId)).map((e) => e.invoiceId)), w = A(() => b.value.filter((e) => d.value.has(e.invoiceId)).reduce((e, t) => e + t.totalCents, 0));
		function T(e) {
			return e === "B2B" ? y("rechnungswerk", "Firmenlastschrift") : y("rechnungswerk", "Basislastschrift");
		}
		let re = wC;
		function ie(e) {
			return e.status === "submitted" && e.submittedAt !== null ? y("rechnungswerk", "am {date} von {user}", {
				date: TC(e.submittedAt),
				user: e.submittedByName ?? e.submittedBy ?? "—"
			}) : e.status === "discarded" && e.discardedAt !== null ? y("rechnungswerk", "am {date} von {user}", {
				date: TC(e.discardedAt),
				user: e.discardedByName ?? e.discardedBy ?? "—"
			}) : "";
		}
		async function ae(e) {
			te.value = !0;
			try {
				let t = (await s9(e)).items;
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
					g.value = await p9(t.invoiceId, t.number, e);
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
				let e = await a9(u.value);
				o.value = e, u.value = e.until, d.value = new Set(e.items.filter((e) => e.problem === null).map((e) => e.invoiceId));
			} catch (e) {
				ce(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				f.value = !1;
			}
		}
		async function O() {
			try {
				s.value = await o9();
			} catch (e) {
				ce(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}
		let ue = A(() => {
			switch (v.value?.kind) {
				case "submit": return y("rechnungswerk", "Als eingereicht markieren");
				case "discard": return y("rechnungswerk", "Sammeldatei verwerfen");
				default: return y("rechnungswerk", "Sammeldatei erzeugen");
			}
		}), de = A(() => {
			let e = v.value;
			return e === null ? "" : e.kind === "create" ? y("rechnungswerk", "In eine Sammeldatei übernehmen? Anzahl: {count}, Summe: {sum}, {scheme}. Die Rechnungen sind danach eingeplant und lassen sich erst wieder stornieren, wenn die Datei verworfen ist.", {
				count: C.value.length,
				sum: $(w.value),
				scheme: T(c.value)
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
						let e = await c9(C.value, c.value);
						_.value = e.skipped, g.value = y("rechnungswerk", "Sammeldatei erzeugt, Anzahl Lastschriften: {count}. Jetzt herunterladen und bei der Bank einreichen.", { count: e.batch.txCount });
					} else if (e.kind === "submit") {
						let t = await l9(e.batch.id), n = Array.isArray(t.warnings) ? [] : t.warnings.revokedMandates ?? [];
						g.value = n.length > 0 ? y("rechnungswerk", "Als eingereicht markiert. Achtung, inzwischen widerrufen oder verfallen: {mandates}. Diese Einzüge bitte mit der Bank klären.", { mandates: n.join(", ") }) : y("rechnungswerk", "Als eingereicht markiert.");
					} else await u9(e.batch.id), g.value = y("rechnungswerk", "Sammeldatei verworfen. Die Rechnungen sind wieder fällig.");
				} catch (e) {
					ce(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					p.value = !1;
				}
				await me();
			}
		}
		async function me() {
			await Promise.all(r ? [le(), O()] : [O()]), S.value !== null && await ae(S.value);
		}
		return vr(async () => {
			await Promise.all(r ? [le(), O()] : [O()]);
		}), (e, i) => {
			let E = we("router-link");
			return Y(), V("div", Vn, [
				n("div", Hn, [n("h2", null, W(H(y)("rechnungswerk", "Lastschriften")), 1)]),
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
					default: j(() => [n("ul", Un, [(Y(!0), V(P, null, l(_.value, (e) => (Y(), V("li", { key: e.invoiceId }, W(e.number ?? `#${e.invoiceId}`) + ": " + W(e.message), 1))), 128))])]),
					_: 1
				}, 8, ["text"])) : q("", !0),
				H(r) ? q("", !0) : (Y(), z(H(Q), {
					key: 3,
					type: "warning",
					text: H(y)("rechnungswerk", "Neue Sammeldateien erfordern eine aktive WerkPlus-Lizenz. Offene Dateien lassen sich weiter herunterladen, als eingereicht markieren oder verwerfen.")
				}, null, 8, ["text"])),
				H(r) ? (Y(), V(P, { key: 4 }, [n("section", Wn, [
					n("h3", null, W(H(y)("rechnungswerk", "Fällige Lastschriften")), 1),
					(Y(!0), V(P, null, l(o.value?.blocking ?? [], (e) => (Y(), z(H(Q), {
						key: e,
						type: "error",
						text: e
					}, null, 8, ["text"]))), 128)),
					n("div", Gn, [n("div", {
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
					}, W(T(e)), 11, qn)), 64))], 8, Kn), n("label", Jn, [n("span", null, W(H(y)("rechnungswerk", "Fällig bis")), 1), X(n("input", {
						"onUpdate:modelValue": i[0] ||= (e) => u.value = e,
						class: "rw-input rw-until",
						type: "date",
						onChange: le
					}, null, 544), [[D, u.value]])])]),
					n("p", Yn, W(H(y)("rechnungswerk", "Eingezogen wird am Fälligkeitstag, frühestens am {date} (Einreichungsvorlauf). Eine Datei enthält nur eine Lastschriftart.", { date: H(re)(o.value?.earliestCollection ?? null) })), 1),
					f.value && !o.value ? (Y(), z(H(Ce), {
						key: 0,
						size: 32
					})) : b.value.length === 0 ? (Y(), V("p", Xn, W(H(y)("rechnungswerk", "Keine fälligen Lastschriften dieser Art.")), 1)) : (Y(), V("div", Zn, [n("table", Qn, [n("thead", null, [n("tr", null, [
						n("th", $n, [n("span", Dr, W(H(y)("rechnungswerk", "Auswahl")), 1)]),
						n("th", null, W(H(y)("rechnungswerk", "Nummer")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Mandat")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Fällig")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Einzug")), 1),
						n("th", Or, W(H(y)("rechnungswerk", "Betrag")), 1)
					])]), n("tbody", kr, [(Y(!0), V(P, null, l(b.value, (e) => (Y(), V("tr", { key: e.invoiceId }, [
						n("td", Ar, [n("input", {
							type: "checkbox",
							checked: d.value.has(e.invoiceId),
							disabled: !a.value,
							"aria-label": H(y)("rechnungswerk", "Rechnung {number} einziehen", { number: e.number ?? "" }),
							onChange: (t) => function(e, t) {
								let n = new Set(d.value);
								t ? n.add(e) : n.delete(e), d.value = n;
							}(e.invoiceId, t.target.checked)
						}, null, 40, jr)]),
						n("td", Mr, W(e.number), 1),
						n("td", null, W(e.recipientName ?? "—"), 1),
						n("td", Nr, [B(W(e.mandateReference ?? "—") + " ", 1), e.sequenceType && e.sequenceType !== "RCUR" ? (Y(), V("div", Pr, W(e.sequenceType === "FNAL" ? y("rechnungswerk", "Letztmalig, beendet das Mandat") : y("rechnungswerk", "Einmalig, beendet das Mandat")), 1)) : q("", !0)]),
						n("td", Fr, W(H(re)(e.dueDate)), 1),
						n("td", Ir, [B(W(H(re)(e.collectionDate)) + " ", 1), e.dueDate && e.collectionDate > e.dueDate ? (Y(), V(P, { key: 0 }, [n("span", {
							class: "rw-later",
							"aria-hidden": "true",
							title: H(y)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")
						}, "*", 8, Lr), n("span", Rr, W(H(y)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")), 1)], 64)) : q("", !0)]),
						n("td", zr, W(H($)(e.totalCents)), 1)
					]))), 128))])])])),
					n("div", Br, [n("span", Vr, [B(W(H(y)("rechnungswerk", "{count} ausgewählt:", { count: C.value.length })) + " ", 1), n("strong", null, W(H($)(w.value)), 1)]), a.value ? (Y(), z(H(J), {
						key: 0,
						class: "rw-create",
						variant: "primary",
						disabled: C.value.length === 0 || (o.value?.blocking.length ?? 0) > 0 || p.value,
						onClick: i[1] ||= (e) => v.value = { kind: "create" }
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Sammeldatei erzeugen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0)])
				]), x.value.length > 0 ? (Y(), V("section", Hr, [
					n("h3", null, W(H(y)("rechnungswerk", "Probleme")), 1),
					n("p", Ur, W(H(y)("rechnungswerk", "Diese fälligen Lastschrift-Rechnungen können derzeit nicht eingezogen werden. Der Grund steht in der Zeile.")), 1),
					n("div", Wr, [n("table", Gr, [n("thead", null, [n("tr", null, [
						n("th", null, W(H(y)("rechnungswerk", "Nummer")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Mandat")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Fällig")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Grund")), 1),
						n("th", Kr, W(H(y)("rechnungswerk", "Betrag")), 1)
					])]), n("tbody", qr, [(Y(!0), V(P, null, l(x.value, (e) => (Y(), V("tr", { key: e.invoiceId }, [
						n("td", Jr, [L(E, {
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
						n("td", Yr, W(e.mandateReference ?? "—"), 1),
						n("td", Xr, W(H(re)(e.dueDate)), 1),
						n("td", Zr, W(e.problem?.message), 1),
						n("td", Qr, W(H($)(e.totalCents)), 1)
					]))), 128))])])])
				])) : q("", !0)], 64)) : q("", !0),
				n("section", $r, [n("h3", null, W(H(y)("rechnungswerk", "Sammeldateien")), 1), s.value.length === 0 ? (Y(), V("p", Di, W(H(y)("rechnungswerk", "Noch keine Sammeldatei erzeugt.")), 1)) : (Y(), V("div", Oi, [n("table", ki, [n("thead", null, [n("tr", null, [
					n("th", null, W(H(y)("rechnungswerk", "Erzeugt")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Art")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Einzug")), 1),
					n("th", Ai, W(H(y)("rechnungswerk", "Anzahl")), 1),
					n("th", ji, W(H(y)("rechnungswerk", "Summe")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Status")), 1),
					i[4] ||= n("th", { class: "rw-col-actions" }, null, -1)
				])]), n("tbody", Mi, [(Y(!0), V(P, null, l(s.value, (e) => {
					var t;
					return Y(), V(P, { key: e.id }, [n("tr", Ni, [
						n("td", Pi, [B(W(H(TC)(e.createdAt)) + " ", 1), n("div", Fi, W(e.msgId), 1)]),
						n("td", null, W(T(e.scheme)), 1),
						n("td", Ii, W(function(e) {
							let t = re(e.collectionDateMin);
							return e.collectionDateMax && e.collectionDateMax !== e.collectionDateMin ? `${t} – ${re(e.collectionDateMax)}` : t;
						}(e)), 1),
						n("td", Li, W(e.txCount), 1),
						n("td", Ri, W(H($)(e.totalCents)), 1),
						n("td", null, [B(W((t = e.status) === "submitted" ? y("rechnungswerk", "Eingereicht") : t === "discarded" ? y("rechnungswerk", "Verworfen") : y("rechnungswerk", "Offen")) + " ", 1), ie(e) ? (Y(), V("div", zi, W(ie(e)), 1)) : q("", !0)]),
						n("td", Bi, [n("div", Vi, [
							L(H(J), {
								class: "rw-positions",
								variant: "tertiary",
								"aria-expanded": S.value === e.id ? "true" : "false",
								"aria-label": S.value === e.id ? H(y)("rechnungswerk", "Positionen ausblenden") : H(y)("rechnungswerk", "Positionen"),
								title: S.value === e.id ? H(y)("rechnungswerk", "Positionen ausblenden") : H(y)("rechnungswerk", "Positionen"),
								onClick: (t) => oe(e)
							}, {
								icon: j(() => [S.value === e.id ? (Y(), z(An, {
									key: 0,
									size: 20
								})) : (Y(), z(Qt, {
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
								onClick: (t) => H(d9)(e.id)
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
									icon: j(() => [L(Fn, { size: 20 })]),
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
									icon: j(() => [L(Bn, { size: 20 })]),
									default: j(() => [B(" " + W(H(y)("rechnungswerk", "Verwerfen")), 1)]),
									_: 1
								}, 8, ["onClick"])]),
								_: 2
							}, 1032, ["disabled", "aria-label"])) : q("", !0)
						])])
					]), S.value === e.id ? (Y(), V("tr", Hi, [n("td", Ui, [te.value ? (Y(), z(H(Ce), {
						key: 0,
						size: 24
					})) : (Y(), V("table", Wi, [n("thead", null, [n("tr", null, [
						n("th", null, W(H(y)("rechnungswerk", "Rechnung")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Zahler")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Mandat")), 1),
						n("th", Gi, W(H(y)("rechnungswerk", "Betrag")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Stand")), 1),
						i[5] ||= n("th", { class: "rw-col-actions" }, null, -1)
					])]), n("tbody", null, [(Y(!0), V(P, null, l(ee.value, (t) => (Y(), V("tr", {
						key: t.id,
						class: "rw-item"
					}, [
						n("td", Ki, [L(E, {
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
						n("td", qi, W(t.mandateReference), 1),
						n("td", Ji, W(H($)(t.amountCents)), 1),
						n("td", null, [t.status === "returned" ? (Y(), V(P, { key: 0 }, [B(W(H(y)("rechnungswerk", "Zurückgegeben")) + " ", 1), n("div", Yi, W(function(e) {
							let t = e.returnedAt === null ? "—" : TC(e.returnedAt);
							return e.returnReason ? y("rechnungswerk", "{reason}, erfasst am {date}", {
								reason: e.returnReason,
								date: t
							}) : y("rechnungswerk", "erfasst am {date}", { date: t });
						}(t)), 1)], 64)) : (Y(), V(P, { key: 1 }, [B(W(e.status === "submitted" ? H(y)("rechnungswerk", "Eingereicht") : H(y)("rechnungswerk", "In der Datei")), 1)], 64))]),
						n("td", Xi, [a.value && e.status === "submitted" && t.status === "included" ? (Y(), z(H(J), {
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
				L(i9, {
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
}), [["__scopeId", "data-v-a997f564"]]), Qi = Ci("order", () => {
	let e = E([]), t = E(!1);
	return {
		orders: e,
		loading: t,
		fetchAll: async function() {
			t.value = !0;
			try {
				e.value = await pC();
			} finally {
				t.value = !1;
			}
		}
	};
}), $i = { class: "rw-view" }, Da = { class: "rw-view__head" }, Oa = {
	key: 4,
	class: "rw-table-wrap"
}, ka = { class: "rw-table" }, Aa = { class: "num" }, ja = { class: "num" }, Ma = ["onClick"], Na = { class: "num" }, Pa = { class: "num" }, Fa = /* @__PURE__ */ U({
	__name: "OrdersView",
	setup(e) {
		let t = hs(), r = Qi(), i = S_(), a = A(() => i.info?.canEdit === !0), o = !E_(), s = E("");
		return vr(() => {
			r.fetchAll().catch((e) => {
				s.value = e.message ?? y("rechnungswerk", "Laden fehlgeschlagen");
			});
		}), (e, i) => {
			let c = we("router-link");
			return Y(), V("div", $i, [
				n("div", Da, [n("h2", null, W(H(y)("rechnungswerk", "Aufträge")), 1), a.value && !o ? (Y(), z(H(J), {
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
				}, 8, ["name", "description"])) : H(r).orders.length > 0 ? (Y(), V("div", Oa, [n("table", ka, [n("thead", null, [n("tr", null, [
					n("th", null, W(H(y)("rechnungswerk", "Status")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Auftrag")), 1),
					n("th", null, W(H(y)("rechnungswerk", "Kunde")), 1),
					n("th", Aa, W(H(y)("rechnungswerk", "Auftragssumme netto")), 1),
					n("th", ja, W(H(y)("rechnungswerk", "Berechnet netto")), 1)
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
					n("td", Na, W(H($)(e.subtotalCents)), 1),
					n("td", Pa, W(H($)(e.finalNetCents ?? e.invoicedNetCents)), 1)
				], 8, Ma))), 128))])])])) : q("", !0)
			]);
		};
	}
}), Ia = { class: "rw-advance-fields" }, La = { class: "rw-field" }, Ra = ["placeholder"], za = { class: "rw-form-row" }, Ba = { class: "rw-field" }, Va = { class: "rw-field" }, Ha = { class: "rw-hint" }, Ua = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "AdvanceDialog",
	props: {
		open: { type: Boolean },
		orderNetCents: {},
		remainingCents: {},
		error: {}
	},
	emits: ["close", "confirm"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = E(""), o = E(""), s = E(""), c = E("");
		w([a, s], () => {
			c.value = "";
		}), w(() => r.open, (e) => {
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
			default: j(() => [n("div", Ia, [
				n("label", La, [n("span", null, W(H(y)("rechnungswerk", "Wofür ist der Abschlag?")), 1), X(n("input", {
					"onUpdate:modelValue": r[0] ||= (e) => a.value = e,
					class: "rw-input",
					type: "text",
					maxlength: "255",
					"data-test": "advance-label",
					placeholder: H(y)("rechnungswerk", "z. B. 1. Abschlag nach Baubeginn")
				}, null, 8, Ra), [[D, a.value]])]),
				n("div", za, [n("label", Ba, [n("span", null, W(H(y)("rechnungswerk", "Prozent der Auftragssumme")), 1), X(n("input", {
					"onUpdate:modelValue": r[1] ||= (e) => o.value = e,
					class: "rw-input num",
					type: "text",
					inputmode: "decimal",
					"data-test": "advance-percent",
					onInput: r[2] ||= (t) => s.value = H(b1)(o.value, e.orderNetCents)
				}, null, 544), [[D, o.value]])]), n("label", Va, [n("span", null, W(H(y)("rechnungswerk", "Betrag netto in Euro")), 1), X(n("input", {
					"onUpdate:modelValue": r[3] ||= (e) => s.value = e,
					class: "rw-input num",
					type: "text",
					inputmode: "decimal",
					"data-test": "advance-net",
					onInput: r[4] ||= (t) => o.value = H(x1)(s.value, e.orderNetCents)
				}, null, 544), [[D, s.value]])])]),
				n("p", Ha, W(H(y)("rechnungswerk", "Noch nicht berechnet: {amount} netto", { amount: H($)(e.remainingCents) })), 1),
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
}), [["__scopeId", "data-v-0c02435e"]]), Wa = { class: "rw-view rw-view--narrow" }, Ga = { class: "rw-order-head" }, Ka = { class: "rw-hint" }, qa = { class: "rw-kpis" }, Ja = { class: "rw-kpi__lab" }, Ya = { class: "rw-kpi__num" }, Xa = { class: "rw-section" }, Za = {
	key: 0,
	class: "rw-hint"
}, Qa = {
	key: 1,
	class: "rw-table-wrap"
}, $a = { class: "rw-table" }, Do = { class: "num" }, Oo = ["onClick"], ko = { class: "rw-nowrap" }, Ao = {
	key: 0,
	class: "rw-subline"
}, jo = {
	key: 0,
	class: "rw-subline"
}, Mo = { class: "num" }, No = {
	key: 0,
	class: "rw-subline"
}, Po = { class: "rw-col-actions" }, Fo = {
	key: 0,
	class: "rw-actions"
}, Io = { class: "rw-section" }, Lo = { class: "rw-table-wrap" }, Ro = { class: "rw-table" }, zo = { class: "num" }, Bo = { class: "num" }, Vo = { class: "num" }, Ho = { class: "num" }, Uo = { class: "num" }, Wo = { class: "num" }, Go = { class: "rw-section" }, Ko = {
	key: 1,
	class: "rw-action-bar"
}, qo = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "OrderView",
	props: { id: {} },
	setup(e) {
		let t = e, r = hs(), i = S_(), a = w2(), o = A(() => i.info?.canEdit === !0), s = !E_(), c = E(null), u = A(() => c.value?.orderStatus === "running"), d = A(() => c.value?.invoices.some((e) => e.billingKind === "final" && e.status !== "cancelled") === !0), f = E(null), p = E(null), m = E(""), h = E(""), g = E(""), _ = E(!1), v = E(0), b = (e) => e.billingKind === "final" && e.totalCents === 0, x = A(() => {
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
			let e = Number(t.id), n = await mC(e);
			e === Number(t.id) && (c.value = n, v.value++);
		}
		w(() => t.id, () => {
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
		async function C(e) {
			if (!_.value) {
				_.value = !0;
				try {
					let n = await yC(Number(t.id), e);
					n.warnings?.includes("DIRECT_DEBIT_RESET_TO_TRANSFER") && en(y("rechnungswerk", "Der Abschlag wird per Überweisung bezahlt: Das Mandat des Auftrags ist nicht mehr verwendbar.")), ne(n.id);
				} catch (e) {
					m.value = ee(e, y("rechnungswerk", "Anlegen fehlgeschlagen"));
				} finally {
					_.value = !1;
				}
			}
		}
		async function T() {
			if (!_.value) {
				_.value = !0, h.value = "", g.value = "";
				try {
					let e = await vC(Number(t.id));
					e.warnings?.includes("DIRECT_DEBIT_RESET_TO_TRANSFER") && en(y("rechnungswerk", "Die Schlussrechnung wird per Überweisung bezahlt: Das Mandat des Auftrags ist nicht mehr verwendbar.")), ne(e.id);
				} catch (e) {
					h.value = ee(e, y("rechnungswerk", "Anlegen fehlgeschlagen"));
				} finally {
					_.value = !1;
				}
			}
		}
		async function re(e) {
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
				await _C(Number(t.id)), r.push({ name: "orders" });
			} catch (e) {
				h.value = ee(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
			} finally {
				_.value = !1;
			}
		}
		return (e, t) => {
			let i = we("router-link");
			return Y(), V("div", Wa, [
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
					n("div", Ga, [n("h2", null, W(c.value.orderTitle), 1), n("p", Ka, [B(W(c.value.recipientName ?? H(y)("rechnungswerk", "Ohne Empfänger")) + " ", 1), c.value.relatedQuoteId && c.value.relatedQuoteNumber ? (Y(), V(P, { key: 0 }, [t[9] ||= B(" · ", -1), L(i, {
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
					n("div", qa, [(Y(!0), V(P, null, l(x.value, (e) => (Y(), V("div", {
						key: e.label,
						class: "rw-kpi"
					}, [n("div", Ja, W(e.label), 1), n("div", Ya, W(H($)(e.cents)), 1)]))), 128))]),
					n("section", Xa, [n("h3", null, W(H(y)("rechnungswerk", "Rechnungen zum Auftrag")), 1), c.value.invoices.length === 0 ? (Y(), V("p", Za, W(H(y)("rechnungswerk", "Zu diesem Auftrag gibt es noch keine Rechnung.")), 1)) : (Y(), V("div", Qa, [n("table", $a, [n("thead", null, [n("tr", null, [
						n("th", null, W(H(y)("rechnungswerk", "Nummer")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Art")), 1),
						n("th", null, W(H(y)("rechnungswerk", "Status")), 1),
						n("th", Do, W(H(y)("rechnungswerk", "Brutto")), 1),
						t[10] ||= n("th", { class: "rw-col-actions" }, null, -1)
					])]), n("tbody", null, [(Y(!0), V(P, null, l(c.value.invoices, (e) => (Y(), V("tr", {
						key: e.id,
						class: "rw-row-clickable",
						onClick: (t) => ne(e.id)
					}, [
						n("td", ko, [L(i, {
							to: {
								name: "invoice-detail",
								params: { id: String(e.id) }
							},
							onClick: t[0] ||= F(() => {}, ["stop"])
						}, {
							default: j(() => [B(W(e.number ?? H(y)("rechnungswerk", "(Entwurf)")), 1)]),
							_: 2
						}, 1032, ["to"]), e.issueDate ? (Y(), V("div", Ao, W(H(wC)(e.issueDate)), 1)) : q("", !0)]),
						n("td", null, W(e.billingKind === "final" ? H(y)("rechnungswerk", "Schlussrechnung") : H(y)("rechnungswerk", "Abschlag")), 1),
						n("td", null, [B(W(S(e)) + " ", 1), e.paymentStatus === "paid" && e.paidAt ? (Y(), V("div", jo, W(H(y)("rechnungswerk", "am {date}", { date: H(wC)(e.paidAt.slice(0, 10)) })), 1)) : q("", !0)]),
						n("td", Mo, [B(W(H($)(e.totalCents)) + " ", 1), e.receivedCents === null ? q("", !0) : (Y(), V("div", No, W(H(y)("rechnungswerk", "erhalten {amount}", { amount: H($)(e.receivedCents) })), 1))]),
						n("td", Po, [o.value && e.status === "committed" && (u.value || e.billingKind === "final") ? (Y(), V("div", Fo, [e.paymentStatus !== "paid" || b(e) ? (Y(), V(P, { key: 0 }, [b(e) ? q("", !0) : (Y(), z(H(J), {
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
					], 8, Oo))), 128))])])]))]),
					n("section", Io, [n("h3", null, W(H(y)("rechnungswerk", "Vereinbarte Leistungen")), 1), n("div", Lo, [n("table", Ro, [n("thead", null, [n("tr", null, [
						n("th", null, W(H(y)("rechnungswerk", "Bezeichnung")), 1),
						n("th", zo, W(H(y)("rechnungswerk", "Menge")), 1),
						n("th", Bo, W(H(y)("rechnungswerk", "USt")), 1),
						n("th", Vo, W(H(y)("rechnungswerk", "Summe netto")), 1)
					])]), n("tbody", null, [(Y(!0), V(P, null, l(c.value.items, (e) => (Y(), V("tr", { key: e.id }, [
						n("td", null, W(e.name), 1),
						n("td", Ho, W(H(_1)(e.quantity)) + " " + W(e.unitLabel ?? H(y)("rechnungswerk", H(s2)[e.unitCode])), 1),
						n("td", Uo, W(H(T1)(e.taxRateBp)), 1),
						n("td", Wo, W(H($)(e.lineTotalCents)), 1)
					]))), 128))])])])]),
					n("section", Go, [n("h3", null, W(H(y)("rechnungswerk", "Verlauf")), 1), L(nS, {
						documentId: c.value.id,
						documentType: "order",
						refreshKey: v.value
					}, null, 8, ["documentId", "refreshKey"])]),
					o.value ? (Y(), V("div", Ko, [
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
							onClick: T
						}, {
							icon: j(() => [L(nf, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "Schlussrechnung erstellen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0)
					])) : q("", !0),
					L(Ua, {
						open: p.value === "advance",
						orderNetCents: c.value.subtotalCents,
						remainingCents: c.value.remainingNetCents,
						error: m.value,
						onClose: t[4] ||= (e) => p.value = null,
						onConfirm: C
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
						onConfirm: re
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
}), [["__scopeId", "data-v-196005eb"]]), Jo = { class: "rw-view" }, Yo = { class: "rw-view__head" }, Xo = {
	key: 5,
	class: "rw-table-wrap"
}, Zo = { class: "rw-table" }, Qo = { class: "num" }, $o = ["onClick"], Ds = {
	key: 0,
	class: "rw-status-note"
}, Os = {
	key: 1,
	class: "rw-status-note"
}, ks = {
	key: 2,
	class: "rw-status-note"
}, As = { class: "num" }, js = { class: "rw-col-actions" }, Ms = {
	key: 0,
	class: "rw-actions"
}, Ns = { class: "rw-resume-choice" }, Ps = /*#__PURE__*/ Z(/* @__PURE__ */ U({
	__name: "RecurringView",
	setup(e) {
		let t = hs(), r = tC(), i = S_(), a = A(() => !T_()), o = A(() => i.info?.canEdit === !0), s = A(() => o.value && !a.value), c = E(""), u = E(!1), d = E(""), f = E(null), p = E(null), m = E(!1), h = (e) => ({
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
		}), (e, i) => (Y(), V("div", Jo, [
			n("div", Yo, [n("h2", null, W(H(y)("rechnungswerk", "Serienrechnungen")), 1), s.value ? (Y(), z(H(J), {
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
			}, 8, ["name", "description"])) : H(r).series.length > 0 ? (Y(), V("div", Xo, [n("table", Zo, [n("thead", null, [n("tr", null, [
				n("th", null, W(H(y)("rechnungswerk", "Status")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Name")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Intervall")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Nächster Termin")), 1),
				n("th", null, W(H(y)("rechnungswerk", "Modus")), 1),
				n("th", Qo, W(H(y)("rechnungswerk", "Brutto")), 1),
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
					e.status === "paused" && e.pauseReason === "owner_no_access" ? (Y(), V("span", Ds, W(H(y)("rechnungswerk", "Zuständige Person ohne Zugriff")), 1)) : q("", !0),
					e.lastErrorCode ? (Y(), V("span", Os, W(H(y)("rechnungswerk", "Letzter Lauf fehlgeschlagen")), 1)) : q("", !0),
					e.openFailure ? (Y(), V("span", ks, W(e.openFailure === "commit_failed" ? H(y)("rechnungswerk", "Festschreiben gescheitert") : H(y)("rechnungswerk", "Versand gescheitert")), 1)) : q("", !0)
				]),
				n("td", null, W(e.name), 1),
				n("td", null, W(e.template.recipientName ?? H(y)("rechnungswerk", "Ohne Empfänger")), 1),
				n("td", null, W(g(e.intervalMonths)), 1),
				n("td", null, W(H(wC)(e.nextRunDate)), 1),
				n("td", null, W(_(e.mode)), 1),
				n("td", As, W(H($)(e.template.totalCents)), 1),
				n("td", js, [o.value ? (Y(), V("div", Ms, [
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
			], 8, $o))), 128))])])])) : q("", !0),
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
				default: j(() => [n("label", Ns, [X(n("input", {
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
}), [["__scopeId", "data-v-e359f0e1"]]), Fs = {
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
}, Is = ["aria-hidden", "aria-label"], Ls = [
	"fill",
	"width",
	"height"
], Rs = { key: 0 }, zs = /*#__PURE__*/ Z(Fs, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", Rs, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16" }, null, -1)], 8, Ls))], 16, Is);
}]]), Bs = {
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
}, Vs = ["aria-hidden", "aria-label"], Hs = [
	"fill",
	"width",
	"height"
], Us = { key: 0 }, Ws = /*#__PURE__*/ Z(Bs, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (Y(), V("title", Us, W(r.title), 1)) : q("", !0), t[1] ||= n("path", { d: "M14,2L20,8V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2H14M18,20V9H13V4H6V20H18M12,12L16,16H13.5V19H10.5V16H8L12,12Z" }, null, -1)], 8, Hs))], 16, Vs);
}]]), Gs = (e, t) => Sm("/einvoice-check", e, t), Ks = (e) => _m(`/invoices/${e}/einvoice-check`);
// src/utils/einvoiceLabels.ts
function qs(e, t) {
	return t === null || t === "" ? "—" : Object.hasOwn(e, t) ? `${e[t]} (${t})` : t;
}
var Js = (e) => qs({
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
}, e), Ys = (e) => qs({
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
}, e), Xs = (e) => qs({
	S: y("rechnungswerk", "Regelsteuersatz"),
	Z: y("rechnungswerk", "Nullsatz"),
	E: y("rechnungswerk", "Steuerbefreit"),
	AE: y("rechnungswerk", "Steuerschuldnerschaft des Leistungsempfängers"),
	K: y("rechnungswerk", "Innergemeinschaftliche Lieferung"),
	G: y("rechnungswerk", "Ausfuhr"),
	O: y("rechnungswerk", "Nicht steuerbar"),
	L: y("rechnungswerk", "Kanarische Inseln"),
	M: y("rechnungswerk", "Ceuta und Melilla")
}, e), Zs = (e) => qs({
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
function Qs(e) {
	return e === null ? "—" : new Intl.NumberFormat(fe(), {
		style: "percent",
		maximumFractionDigits: 2
	}).format(e / 1e4);
}
function $s(e) {
	if (e === null) return "—";
	let t = /^(-?)(\d+)(?:\.(\d+))?$/.exec(e);
	if (t === null) return e;
	let n = new Intl.NumberFormat(fe()).formatToParts(1234.5), r = n.find((e) => e.type === "group")?.value ?? "", i = n.find((e) => e.type === "decimal")?.value ?? ",", a = t[2].replace(/\B(?=(\d{3})+(?!\d))/g, r);
	return t[1] + a + (t[3] ? i + t[3] : "");
}
function Dc(e) {
	return e === null ? "—" : /^\d{4}-\d{2}-\d{2}$/.test(e) && !Number.isNaN(Date.parse(e + "T00:00:00Z")) ? wC(e) : e;
}
// src/views/EInvoiceCheckView.vue?vue&type=script&setup=true&lang.ts
var Oc = { class: "rw-view" }, kc = { class: "rw-view__head" }, Ac = { class: "rw-section" }, jc = { class: "rw-hint" }, Mc = ["aria-label"], Nc = {
	class: "rw-section",
	"data-test": "findings"
}, Pc = {
	key: 0,
	class: "rw-hint"
}, Fc = { class: "rw-einv-findings" }, Ic = {
	key: 0,
	class: "rw-einv-rule"
}, Lc = {
	key: 0,
	class: "rw-einv-rule"
}, Rc = { class: "rw-hint" }, zc = { class: "rw-section" }, Bc = { class: "rw-einv-facts" }, Vc = {
	key: 0,
	class: "rw-einv-term"
}, Hc = { class: "rw-einv-parties" }, Uc = { class: "rw-einv-facts" }, Wc = {
	key: 0,
	class: "rw-einv-term"
}, Gc = { class: "rw-section" }, Kc = { class: "rw-einv-facts" }, qc = {
	key: 0,
	class: "rw-einv-term"
}, Jc = {
	class: "rw-section",
	"data-test": "lines"
}, Yc = {
	key: 0,
	class: "rw-hint"
}, Xc = {
	key: 1,
	class: "rw-table-wrap"
}, Zc = { class: "rw-table" }, Qc = { class: "num" }, $c = { class: "num" }, Dl = { class: "num" }, Ol = {
	key: 0,
	class: "rw-subline"
}, kl = { class: "num" }, Al = { class: "num" }, jl = { class: "num" }, Ml = {
	key: 0,
	class: "rw-section"
}, Nl = { class: "rw-table-wrap" }, Pl = { class: "rw-table" }, Fl = { class: "num" }, Il = { class: "num" }, Ll = { class: "rw-section" }, Rl = {
	key: 0,
	class: "rw-hint"
}, zl = {
	key: 1,
	class: "rw-table-wrap"
}, Bl = { class: "rw-table" }, Vl = { class: "num" }, Hl = { class: "num" }, Ul = { class: "num" }, Wl = { class: "num" }, Gl = {
	class: "rw-section",
	"data-test": "totals"
}, Kl = { class: "rw-einv-facts" }, ql = {
	key: 0,
	class: "rw-einv-term"
}, Jl = { class: "rw-einv-amount" }, Yl = [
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
		component: tj
	},
	{
		path: "/invoices/:id",
		name: "invoice-detail",
		component: tj,
		props: !0
	},
	{
		path: "/quotes",
		name: "quotes",
		component: vj
	},
	{
		path: "/quotes/new",
		name: "quote-new",
		component: tj
	},
	{
		path: "/quotes/:id",
		name: "quote-detail",
		component: tj,
		props: !0
	},
	{
		path: "/orders",
		name: "orders",
		component: Fa
	},
	{
		path: "/orders/new",
		name: "order-new",
		component: tj
	},
	{
		path: "/orders/:id",
		name: "order-detail",
		component: qo,
		props: !0
	},
	{
		path: "/orders/:id/edit",
		name: "order-edit",
		component: tj,
		props: !0
	},
	{
		path: "/recurring",
		name: "recurring",
		component: Ps
	},
	{
		path: "/recurring/new",
		name: "recurring-new",
		component: tj
	},
	{
		path: "/recurring/:id",
		name: "recurring-detail",
		component: tj,
		props: !0
	},
	{
		path: "/sepa-batches",
		name: "sepa-batches",
		component: Zi
	},
	{
		path: "/customers",
		name: "customers",
		component: Cz
	},
	{
		path: "/reports",
		name: "reports",
		component: lF
	},
	{
		path: "/einvoice-check",
		name: "einvoice-check",
		component: /* @__PURE__ */ Z(/* @__PURE__ */ U({
			__name: "EInvoiceCheckView",
			setup(e) {
				let t = gs(), r = E(null), i = E(null), a = E(!1), o = E(""), s = E(!1), c = (e) => e == null || e === "" ? "—" : e;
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
					let t = e.periodStart || e.periodEnd ? `${Dc(e.periodStart)} – ${Dc(e.periodEnd)}` : "—";
					return [
						{
							label: y("rechnungswerk", "Rechnungsnummer"),
							terms: "BT-1",
							value: c(e.number)
						},
						{
							label: y("rechnungswerk", "Rechnungsdatum"),
							terms: "BT-2",
							value: Dc(e.issueDate)
						},
						{
							label: y("rechnungswerk", "Rechnungstyp"),
							terms: "BT-3",
							value: Js(e.typeCode)
						},
						{
							label: y("rechnungswerk", "Währung"),
							terms: "BT-5",
							value: c(e.currency)
						},
						{
							label: y("rechnungswerk", "Fälligkeitsdatum"),
							terms: "BT-9",
							value: Dc(e.dueDate)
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
							value: Dc(e.deliveryDate)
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
							value: Ys(e.meansCode)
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
					t.value = "", n && ne(() => Gs(n));
				}
				function ee(e) {
					s.value = !1;
					let t = e.dataTransfer?.files?.[0];
					t && ne(() => Gs(t));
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
				function C() {
					let e = Number(t.query.invoice);
					Number.isInteger(e) && e > 0 && ne(() => Ks(e));
				}
				return vr(C), w(() => t.query.invoice, C), (e, t) => (Y(), V("div", Oc, [
					n("div", kc, [n("h2", null, W(H(y)("rechnungswerk", "E-Rechnung prüfen")), 1)]),
					n("section", Ac, [
						n("h3", null, W(H(y)("rechnungswerk", "Datei")), 1),
						n("p", jc, W(H(y)("rechnungswerk", "Prüfe eine erhaltene oder eigene E-Rechnung: ZUGFeRD- bzw. Factur-X-PDF oder XRechnung als XML (CII oder UBL). Die Datei wird nur geprüft und nicht gespeichert.")), 1),
						n("div", {
							class: K(["rw-einv-drop", { "rw-einv-drop--active": s.value }]),
							"data-test": "drop",
							onDragover: t[0] ||= F((e) => s.value = !0, ["prevent"]),
							onDragleave: t[1] ||= F((e) => s.value = !1, ["prevent"]),
							onDrop: F(ee, ["prevent"])
						}, [
							L(Ws, { size: 20 }),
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
							}, null, 40, Mc)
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
						n("section", Nc, [
							n("h3", null, W(H(y)("rechnungswerk", "Prüfergebnis")), 1),
							i.value.errors.length === 0 && i.value.warnings.length === 0 ? (Y(), V("p", Pc, W(H(y)("rechnungswerk", "Keine Fehler und keine Hinweise.")), 1)) : q("", !0),
							n("ul", Fc, [(Y(!0), V(P, null, l(i.value.errors, (e, t) => (Y(), V("li", {
								key: `e${t}`,
								class: "rw-einv-finding rw-einv-finding--error"
							}, [
								L(Cv, { size: 18 }),
								e.rule ? (Y(), V("span", Ic, W(e.rule), 1)) : q("", !0),
								n("span", null, W(e.message), 1)
							]))), 128)), (Y(!0), V(P, null, l(i.value.warnings, (e, t) => (Y(), V("li", {
								key: `w${t}`,
								class: "rw-einv-finding rw-einv-finding--warning"
							}, [
								L(zs, { size: 18 }),
								e.rule ? (Y(), V("span", Lc, W(e.rule), 1)) : q("", !0),
								n("span", null, W(e.message), 1)
							]))), 128))]),
							n("p", Rc, W(H(y)("rechnungswerk", "Vorprüfung nach EN 16931 und XRechnung (Pflichtangaben, Rechenregeln, Umsatzsteuer, Schema). Verbindlich ist die Prüfung mit dem KoSIT-Validator.")), 1)
						]),
						n("section", zc, [n("h3", null, W(H(y)("rechnungswerk", "Dokument")), 1), n("dl", Bc, [(Y(!0), V(P, null, l(h.value, (e) => (Y(), V(P, { key: e.label }, [n("dt", { class: K({ "rw-einv-flag": f(e.terms) }) }, [B(W(e.label), 1), e.terms ? (Y(), V("span", Vc, W(e.terms), 1)) : q("", !0)], 2), n("dd", null, W(e.value), 1)], 64))), 128))])]),
						n("div", Hc, [(Y(!0), V(P, null, l(_.value, (e) => (Y(), V("section", {
							key: e.title,
							class: "rw-section"
						}, [n("h3", null, W(e.title), 1), n("dl", Uc, [(Y(!0), V(P, null, l(e.rows, (e) => (Y(), V(P, { key: e.label }, [n("dt", { class: K({ "rw-einv-flag": f(e.terms) }) }, [B(W(e.label), 1), e.terms ? (Y(), V("span", Wc, W(e.terms), 1)) : q("", !0)], 2), n("dd", null, W(e.value), 1)], 64))), 128))])]))), 128))]),
						n("section", Gc, [n("h3", null, W(H(y)("rechnungswerk", "Zahlung")), 1), n("dl", Kc, [(Y(!0), V(P, null, l(v.value, (e) => (Y(), V(P, { key: e.label }, [n("dt", { class: K({ "rw-einv-flag": f(e.terms) }) }, [B(W(e.label), 1), e.terms ? (Y(), V("span", qc, W(e.terms), 1)) : q("", !0)], 2), n("dd", null, W(e.value), 1)], 64))), 128))])]),
						n("section", Jc, [n("h3", null, W(H(y)("rechnungswerk", "Positionen")), 1), i.value.invoice.lines.length === 0 ? (Y(), V("p", Yc, W(H(y)("rechnungswerk", "Die E-Rechnung enthält keine Positionen.")), 1)) : (Y(), V("div", Xc, [n("table", Zc, [n("thead", null, [n("tr", null, [
							n("th", null, W(H(y)("rechnungswerk", "Pos.")), 1),
							n("th", null, W(H(y)("rechnungswerk", "Bezeichnung")), 1),
							n("th", Qc, W(H(y)("rechnungswerk", "Menge")), 1),
							n("th", null, W(H(y)("rechnungswerk", "Einheit")), 1),
							n("th", $c, W(H(y)("rechnungswerk", "Einzelpreis")), 1),
							n("th", null, W(H(y)("rechnungswerk", "USt")), 1),
							n("th", Dl, W(H(y)("rechnungswerk", "Netto")), 1)
						])]), n("tbody", null, [(Y(!0), V(P, null, l(i.value.invoice.lines, (e, t) => (Y(), V("tr", { key: t }, [
							n("td", null, W(e.id ?? "—"), 1),
							n("td", null, [B(W(e.name ?? "—") + " ", 1), e.note ? (Y(), V("div", Ol, W(e.note), 1)) : q("", !0)]),
							n("td", kl, W(H($s)(e.quantity)), 1),
							n("td", null, W(H(Zs)(e.unitCode)), 1),
							n("td", Al, W(H($s)(e.netPrice)), 1),
							n("td", null, W(e.vatCategory ?? "—") + " " + W(e.vatRateBp === null ? "" : H(Qs)(e.vatRateBp)), 1),
							n("td", jl, W(u(e.netAmountCents)), 1)
						]))), 128))])])]))]),
						i.value.invoice.allowancesCharges.length > 0 ? (Y(), V("section", Ml, [n("h3", null, W(H(y)("rechnungswerk", "Nachlässe und Zuschläge")), 1), n("div", Nl, [n("table", Pl, [n("thead", null, [n("tr", null, [
							n("th", null, W(H(y)("rechnungswerk", "Art")), 1),
							n("th", null, W(H(y)("rechnungswerk", "Grund")), 1),
							n("th", null, W(H(y)("rechnungswerk", "USt")), 1),
							n("th", Fl, W(H(y)("rechnungswerk", "Betrag")), 1)
						])]), n("tbody", null, [(Y(!0), V(P, null, l(i.value.invoice.allowancesCharges, (e, t) => (Y(), V("tr", { key: t }, [
							n("td", null, W(e.charge ? H(y)("rechnungswerk", "Zuschlag") : H(y)("rechnungswerk", "Nachlass")), 1),
							n("td", null, W(e.reason ?? "—"), 1),
							n("td", null, W(e.vatCategory ?? "—") + " " + W(e.vatRateBp === null ? "" : H(Qs)(e.vatRateBp)), 1),
							n("td", Il, W(u(e.amountCents)), 1)
						]))), 128))])])])])) : q("", !0),
						n("section", Ll, [n("h3", null, W(H(y)("rechnungswerk", "Umsatzsteuer")), 1), i.value.invoice.vatBreakdown.length === 0 ? (Y(), V("p", Rl, W(H(y)("rechnungswerk", "Die E-Rechnung enthält keine Umsatzsteueraufschlüsselung.")), 1)) : (Y(), V("div", zl, [n("table", Bl, [n("thead", null, [n("tr", null, [
							n("th", null, W(H(y)("rechnungswerk", "Kategorie")), 1),
							n("th", null, W(H(y)("rechnungswerk", "Satz")), 1),
							n("th", Vl, W(H(y)("rechnungswerk", "Bemessungsgrundlage")), 1),
							n("th", Hl, W(H(y)("rechnungswerk", "Steuer")), 1),
							n("th", null, W(H(y)("rechnungswerk", "Befreiungsgrund")), 1)
						])]), n("tbody", null, [(Y(!0), V(P, null, l(i.value.invoice.vatBreakdown, (e, t) => (Y(), V("tr", { key: t }, [
							n("td", null, W(H(Xs)(e.category)), 1),
							n("td", null, W(H(Qs)(e.rateBp)), 1),
							n("td", Ul, W(u(e.basisCents)), 1),
							n("td", Wl, W(u(e.taxCents)), 1),
							n("td", null, W([e.exemptionCode, e.exemptionReason].filter(Boolean).join(" · ") || "—"), 1)
						]))), 128))])])]))]),
						n("section", Gl, [n("h3", null, W(H(y)("rechnungswerk", "Summen")), 1), n("dl", Kl, [(Y(!0), V(P, null, l(b.value, (e) => (Y(), V(P, { key: e.label }, [n("dt", { class: K({ "rw-einv-flag": f(e.terms) }) }, [B(W(e.label), 1), e.terms ? (Y(), V("span", ql, W(e.terms), 1)) : q("", !0)], 2), n("dd", Jl, W(e.value), 1)], 64))), 128))])])
					], 64)) : q("", !0)
				]));
			}
		}), [["__scopeId", "data-v-99c81c08"]])
	},
	{
		path: "/products",
		name: "products",
		component: lI
	},
	{
		path: "/text-snippets",
		name: "text-snippets",
		component: dL
	},
	{
		path: "/me",
		name: "my-contact",
		component: oV
	},
	{
		path: "/audit",
		name: "audit",
		component: qt
	},
	{
		path: "/settings",
		name: "settings",
		component: Lt
	}
], Xl = function(e) {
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
			} else e = C(d, i, !0, s, a);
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
		}).then(() => (e.matched.forEach((e) => e.enterCallbacks = {}), n = ps(s, "beforeRouteEnter", e, t, ee), n.push(c), ue(n))).then(() => {
			n = [];
			for (let r of o.list()) n.push(ds(r, e, t));
			return n.push(c), ue(n);
		}).catch((e) => yt(e, 8) ? e : Promise.reject(e));
	}
	function ne(e, t, n) {
		s.list().forEach((r) => ee(() => r(e, t, n)));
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
	function T() {
		w ||= i.listen((e, t, n) => {
			if (!O.listening) return;
			let r = h(e), a = b(r, O.currentRoute.value);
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
				(e ||= C(r, o, !1)) && (n.delta && !yt(e, 8) ? i.go(-n.delta, !1) : n.type === "pop" && yt(e, 20) && i.go(-1, !1)), ne(r, o, e);
			}).catch(hr);
		});
	}
	let E = ls(), re = ls(), ie;
	function ae(e, t, n) {
		D(e);
		let r = re.list();
		return r.length ? r.forEach((r) => r(e, t, n)) : console.error(e), Promise.reject(e);
	}
	function D(e) {
		return ie || (ie = !e, T(), E.list().forEach(([t, n]) => e ? n(e) : t()), E.reset()), e;
	}
	function oe(t, n, r) {
		let { scrollBehavior: i } = e;
		return !no || !i ? Promise.resolve() : gn().then(() => i(t, n, r || null)).then((e) => t === c.value && e && vo(e)).catch((e) => t === c.value && ae(e, t, n));
	}
	let se = (e) => i.go(e), ce, le = /* @__PURE__ */ new Set(), O = {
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
		onError: re.add,
		isReady: function() {
			return ie && c.value !== Ea ? Promise.resolve() : new Promise((e, t) => {
				E.add([e, t]);
			});
		},
		install(e) {
			e.vapor || (e.component("RouterLink", io), e.component("RouterView", mo)), e.config.globalProperties.$router = O, Object.defineProperty(e.config.globalProperties, "$route", {
				enumerable: !0,
				get: () => H(c)
			}), no && !ce && c.value === Ea && (ce = !0, y(i.location).catch((e) => {})), e.provide(g, O), e.provide(Te, eo(c)), e.provide(p, c);
			let t = e.unmount;
			le.add(e), e.unmount = function() {
				le.delete(e), le.size < 1 && (u = Ea, w && w(), w = null, c.value = Ea, ce = !1, ie = !1), t();
			};
		}
	};
	function ue(e) {
		return e.reduce((e, t) => e.then(() => ee(t)), Promise.resolve());
	}
	return O;
}({
	history: function(e) {
		return (e = location.host ? e || location.pathname + location.search : "").includes("#") || (e += "#"), ns(e);
	}(),
	routes: Yl
});
// src/main.js
document.addEventListener("DOMContentLoaded", () => {
	let e = ne(t1);
	e.use(li()), e.use(Xl), e.use(s, { themes: { tooltip: { delay: {
		show: 100,
		hide: 0
	} } } }), e.mount(".app-rechnungswerk");
});
