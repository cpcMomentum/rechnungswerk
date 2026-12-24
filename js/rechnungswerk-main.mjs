import { $ as e, $t as t, At as n, B as r, Bn as i, Bt as a, C as o, Cn as s, Ct as c, D as l, Dn as u, Dt as d, E as f, En as p, Et as m, F as h, Fn as g, G as _, Gn as v, Gt as y, H as b, Hn as ee, Ht as x, I as te, In as ne, It as S, J as re, Jn as ie, Jt as C, K as w, Kn as ae, Kt as oe, L as se, Ln as T, Mt as ce, N as le, Nn as ue, Nt as de, O as fe, On as pe, Ot as E, P as me, Pn as he, Pt as ge, Q as D, Qn as _e, Qt as ve, R as ye, Rn as be, Rt as xe, S as Se, Sn as O, St as Ce, T as we, Tn as Te, Tt as Ee, U as et, Un as k, Ut as tt, V as nt, Vn as rt, Vt as it, W as at, Wn as A, Wt as ot, X as st, Xn as ct, Xt as j, Y as lt, Yn as M, Yt as ut, Z as dt, Zn as N, Zt as P, _ as ft, _n as pt, _t as mt, a as ht, an as F, ar as gt, at as _t, bn as vt, bt as yt, cn as bt, ct as xt, d as I, dn as St, dt as Ct, en as L, er as wt, et as Tt, f as Et, fn as en, ft as tn, g as nn, gn as rn, gt as an, h as on, hn as sn, ht as cn, i as ln, in as un, ir as R, it as dn, jn as fn, jt as pn, k as mn, kn as hn, kt as gn, ln as _n, lt as vn, m as yn, mn as z, mt as bn, n as xn, nn as B, nr as Sn, nt as Cn, o as wn, on as V, or as Tn, ot as En, p as er, pn as tr, pt as nr, q as rr, qn as ir, qt as H, r as ar, rn as U, rr as W, rt as or, sn as G, sr as K, st as sr, t as cr, tn as q, tt as lr, un as ur, ut as J, v as dr, vn as fr, vt as pr, w as mr, wn as Y, wt as hr, x as gr, xn as _r, xt as vr, yn as yr, yt as br, z as xr, zn as X, zt as Sr } from "./NcSelect-CWx1AOQX.chunk.mjs";
// node_modules/pinia/dist/pinia.js
var Cr = typeof window < "u", wr, Tr = (e) => wr = e, Er = Symbol();
function ei(e) {
	return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var ti = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof global == "object" && global.global === global ? global : typeof globalThis == "object" ? globalThis : { HTMLElement: null };
function ni(e, { autoBom: t = !1 } = {}) {
	return t && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob(["﻿", e], { type: e.type }) : e;
}
function ri(e, t, n) {
	let r = new XMLHttpRequest();
	r.open("GET", e), r.responseType = "blob", r.onload = function() {
		ci(r.response, t, n);
	}, r.onerror = function() {
		console.error("could not download file");
	}, r.send();
}
function ii(e) {
	let t = new XMLHttpRequest();
	t.open("HEAD", e, !1);
	try {
		t.send();
	} catch {}
	return t.status >= 200 && t.status <= 299;
}
function ai(e) {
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
var oi = typeof navigator == "object" ? navigator : { userAgent: "" }, si = /Macintosh/.test(oi.userAgent) && /AppleWebKit/.test(oi.userAgent) && !/Safari/.test(oi.userAgent), ci = Cr ? typeof HTMLAnchorElement < "u" && "download" in HTMLAnchorElement.prototype && !si ? function(e, t = "download", n) {
	let r = document.createElement("a");
	r.download = t, r.rel = "noopener", typeof e == "string" ? (r.href = e, r.origin === location.origin ? ai(r) : ii(r.href) ? ri(e, t, n) : (r.target = "_blank", ai(r))) : (r.href = URL.createObjectURL(e), setTimeout(function() {
		URL.revokeObjectURL(r.href);
	}, 4e4), setTimeout(function() {
		ai(r);
	}, 0));
} : "msSaveOrOpenBlob" in oi ? function(e, t = "download", n) {
	if (typeof e == "string") {
		if (ii(e)) ri(e, t, n);
		else {
			let t = document.createElement("a");
			t.href = e, t.target = "_blank", setTimeout(function() {
				ai(t);
			});
		}
	} else navigator.msSaveOrOpenBlob(ni(e, n), t);
} : function(e, t, n, r) {
	if ((r ||= open("", "_blank")) && (r.document.title = r.document.body.innerText = "downloading..."), typeof e == "string") return ri(e, t, n);
	let i = e.type === "application/octet-stream", a = /constructor/i.test(String(ti.HTMLElement)) || "safari" in ti, o = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((o || i && a || si) && typeof FileReader < "u") {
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
} : () => {}, { assign: li } = Object;
function ui() {
	let e = rt(!0), t = e.run(() => M({})), n = [], r = [], i = ae({
		install(e) {
			Tr(i), i._a = e, e.provide(Er, i), e.config.globalProperties.$pinia = i, r.forEach((e) => n.push(e)), r = [];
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
var di = () => {};
function fi(e, t, n, r = di) {
	e.add(t);
	let i = () => {
		e.delete(t) && r();
	};
	return !n && ee() && ir(i), i;
}
function pi(e, ...t) {
	e.forEach((e) => {
		e(...t);
	});
}
var mi = (e) => e(), hi = Symbol(), gi = Symbol();
function _i(e, t) {
	e instanceof Map && t instanceof Map ? t.forEach((t, n) => e.set(n, t)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
	for (let n in t) {
		if (!Object.hasOwn(t, n)) continue;
		let r = t[n], i = e[n];
		if (ei(i) && ei(r) && Object.hasOwn(e, n) && !A(r) && !k(r)) {
			e[n] = _i(i, r);
			let t = _e(e)[n];
			A(t) && v(t) && Sn(t);
		} else e[n] = r;
	}
	return e;
}
var vi = Symbol();
function yi(e) {
	return !e || typeof e != "object" || !Object.hasOwn(e, vi);
}
var { assign: bi } = Object;
function xi(e) {
	return !!(A(e) && e.effect);
}
function Si(e, n, r, i) {
	let { state: a, actions: o, getters: s } = n, c = r.state.value[e];
	return Ci(e, function() {
		return c || 
		/* istanbul ignore if */
		(r.state.value[e] = a ? a() : {}), bi(wt(r.state.value[e]), o, Object.keys(s || {}).reduce((n, i) => (n[i] = ae(t(() => {
			Tr(r);
			let t = r._s.get(e);
			return s[i].call(t, t);
		})), n), {}));
	}, n, r, i, !0);
}
function Ci(e, t, n = {}, r, i, a) {
	let o, s = bi({ actions: {} }, n), c = { deep: !0 }, l, u, d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), p, m = r.state.value[e];
	!a && !m && 
	/* istanbul ignore if */
	(r.state.value[e] = {});
	let h;
	function g(t) {
		let n;
		l = u = !1, typeof t == "function" ? (t(r.state.value[e]), n = {
			type: "patch function",
			storeId: e,
			events: p
		}) : (_i(r.state.value[e], t), n = {
			type: "patch object",
			payload: t,
			storeId: e,
			events: p
		});
		let i = h = Symbol();
		sn().then(() => {
			h === i && (l = !0);
		}), u = !0, pi(d, n, r.state.value[e]);
	}
	let _ = a ? function() {
		let { state: e } = n, t = e ? e() : {};
		this.$patch((e) => {
			bi(e, t);
		});
	} : di, v = (t, n = "") => {
		if (hi in t) return t[gi] = n, t;
		let i = function() {
			Tr(r);
			let n = Array.from(arguments), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s;
			pi(f, {
				args: n,
				name: i[gi],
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
				throw pi(o, e), e;
			}
			return s instanceof Promise ? s.then((e) => (pi(a, e), e)).catch((e) => (pi(o, e), Promise.reject(e))) : (pi(a, s), s);
		};
		return i[hi] = !0, i[gi] = n, i;
	}, y = {
		_p: r,
		$id: e,
		$onAction: fi.bind(null, f),
		$patch: g,
		$reset: _,
		$subscribe(t, n = {}) {
			if (d.has(t)) return di;
			let i = fi(d, t, n.detached, () => a()), a = o.run(() => T(() => r.state.value[e], (r) => {
				(n.flush === "sync" ? u : l) && t({
					storeId: e,
					type: "direct",
					events: p
				}, r);
			}, bi({}, c, n)));
			return i;
		},
		$dispose: function() {
			o.stop(), d.clear(), f.clear(), r._s.delete(e);
		}
	}, b = ie(y);
	r._s.set(e, b);
	let ee = (r._a && r._a.runWithContext || mi)(() => r._e.run(() => (o = rt()).run(() => t({ action: v }))));
	for (let t in ee) {
		let n = ee[t];
		A(n) && !xi(n) || k(n) ? a || (m && yi(n) && (A(n) ? n.value = m[t] : (n instanceof Set || n instanceof Map ? n.clear() : Array.isArray(n) && (n.length = 0), _i(n, m[t]))), r.state.value[e][t] = n) : typeof n == "function" && (ee[t] = v(n, t), s.actions[t] = n);
	}
	return bi(b, ee), bi(_e(b), ee), Object.defineProperty(b, "$state", {
		get: () => r.state.value[e],
		set: (e) => {
			g((t) => {
				bi(t, e);
			});
		}
	}), r._p.forEach((e) => {
		let t = o.run(() => e({
			store: b,
			app: r._a,
			pinia: r,
			options: s
		}));
		bi(b, t);
	}), m && a && n.hydrate && n.hydrate(b.$state, m), u = l = !0, b;
}
function wi(e, t, n) {
	let r, i = typeof t == "function";
	r = i ? n : t;
	function a(n, a) {
		let o = St();
		return (n ||= o ? en(Er, null) : null) && Tr(n), (n = wr)._s.has(e) || (i ? Ci(e, t, r, n) : Si(e, r, n)), n._s.get(e);
	}
	return a.$id = e, a;
}
// node_modules/vue-router/dist/typeGuards-a487bc08.js
var Ti = /#/g, Ei = /&/g, ea = /\//g, ta = /=/g, na = /\?/g, ra = /\+/g, ia = /'/g, aa = /%5B/g, oa = /%5D/g, sa = /%5E/g, ca = /%60/g, la = /%7B/g, ua = /%7C/g, da = /%7D/g, fa = /%20/g;
function pa(e) {
	return e == null ? "" : encodeURI("" + e).replace(ua, "|").replace(aa, "[").replace(oa, "]");
}
function ma(e) {
	return pa(e).replace(ra, "%2B").replace(fa, "+").replace(Ti, "%23").replace(Ei, "%26").replace(ia, "%27").replace(ca, "`").replace(la, "{").replace(da, "}").replace(sa, "^");
}
function ha(e) {
	return ma(e).replace(ta, "%3D");
}
function ga(e) {
	if (e == null) return null;
	try {
		return decodeURIComponent("" + e);
	} catch {}
	return "" + e;
}
var _a = /\/$/, va = (e) => e.replace(_a, "");
function ya(e, t, n = "/") {
	let r, i = {}, a = "", o = "", s = t.indexOf("#"), c = t.indexOf("?");
	return (c = s >= 0 && c > s ? -1 : c) >= 0 && (r = t.slice(0, c), a = t.slice(c, s > 0 ? s : t.length), i = e(a.slice(1))), s >= 0 && (r ??= t.slice(0, s), o = t.slice(s, t.length)), r = Ea(r ?? t, n), {
		fullPath: r + a + o,
		path: r,
		query: i,
		hash: ga(o)
	};
}
function ba(e, t) {
	return !t || !e.toLowerCase().startsWith(t.toLowerCase()) ? e : e.slice(t.length) || "/";
}
function xa(e, t, n) {
	let r = t.matched.length - 1, i = n.matched.length - 1;
	return r > -1 && r === i && Sa(t.matched[r], n.matched[i]) && Ca(t.params, n.params) && e(t.query) === e(n.query) && t.hash === n.hash;
}
function Sa(e, t) {
	return (e.aliasOf || e) === (t.aliasOf || t);
}
function Ca(e, t) {
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (var n in e) if (!wa(e[n], t[n])) return !1;
	return !0;
}
function wa(e, t) {
	return br(e) ? Ta(e, t) : br(t) ? Ta(t, e) : (e && e.valueOf()) === (t && t.valueOf());
}
function Ta(e, t) {
	return br(t) ? e.length === t.length && e.every((e, n) => e === t[n]) : e.length === 1 && e[0] === t;
}
function Ea(e, t) {
	if (pr(e)) return e;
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
var eo = {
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
function to(e) {
	let t = {};
	for (let n in eo) Object.defineProperty(t, n, {
		get: () => e.value[n],
		enumerable: !0
	});
	return ct(t);
}
function no(e) {
	return typeof e == "string" || typeof e == "symbol";
}
// node_modules/vue-router/dist/RouterView-9b4182bc.js
var ro = typeof document < "u";
function io(e) {
	let n = en(d), r = en(m), i = t(() => {
		let t = W(e.to);
		return n.resolve(t);
	}), a = t(() => {
		let { matched: e } = i.value, { length: t } = e, n = e[t - 1], a = r.matched;
		if (!n || !a.length) return -1;
		let o = a.findIndex(Sa.bind(null, n));
		if (o > -1) return o;
		let s = lo(e[t - 2]);
		return t > 1 && lo(n) === s && a[a.length - 1].path !== s ? a.findIndex(Sa.bind(null, e[t - 2])) : o;
	}), o = t(() => a.value > -1 && co(r.params, i.value.params)), s = t(() => a.value > -1 && a.value === r.matched.length - 1 && Ca(r.params, i.value.params));
	return {
		route: i,
		href: t(() => i.value.href),
		isActive: o,
		isExactActive: s,
		navigate: function(t = {}) {
			if (so(t)) {
				t.preventDefault?.();
				let r = n[W(e.replace) ? "replace" : "push"](W(e.to)).catch(Ee);
				return e.viewTransition && typeof document < "u" && "startViewTransition" in document && document.startViewTransition(() => r), r;
			}
			return Promise.resolve();
		}
	};
}
var ao = /* @__PURE__ */ G({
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
	useLink: io,
	setup(e, { slots: n }) {
		let r = ie(io(e)), { options: i } = en(d), a = t(() => ({
			[uo(e.activeClass, i.linkActiveClass, "router-link-active")]: r.isActive,
			[uo(e.exactActiveClass, i.linkExactActiveClass, "router-link-exact-active")]: r.isExactActive
		}));
		return () => {
			var t;
			let i = n.default && ((t = n.default(r)).length === 1 ? t[0] : t);
			return e.custom ? i : ur("a", {
				"aria-current": r.isExactActive ? e.ariaCurrentValue : null,
				href: r.href,
				onClick: r.navigate,
				class: a.value
			}, i);
		};
	}
}), oo = /\b_blank\b/i;
function so(e, t = e.currentTarget) {
	return !(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || e.defaultPrevented || e.button || oo.test(t?.getAttribute?.("target") || ""));
}
function co(e, t) {
	for (let n in t) {
		let r = t[n], i = e[n];
		if (br(r)) {
			if (!br(i) || i.length !== r.length || r.some((e, t) => e.valueOf() !== i[t].valueOf())) return !1;
		} else if (r !== i) return !1;
	}
	return !0;
}
function lo(e) {
	return e ? e.aliasOf ? e.aliasOf.path : e.path : "";
}
var uo = (e, t, n) => e ?? t ?? n;
function fo(e, r) {
	let i = en(E), a = t(() => e.route || i.value), o = en(n, 0), l = t(() => {
		let e = W(o), { matched: t } = a.value, n;
		for (; (n = t[e]) && !n.components;) e++;
		return e;
	}), u = t(() => a.value.matched[l.value]);
	s(n, t(() => l.value + 1)), s(c, u), s(E, a), s(m, to(a));
	let d = /* @__PURE__ */ new Set();
	s(gn, d);
	let f = N(), p = eo;
	return T(() => [
		f.value,
		u.value,
		e.name
	], ([e, t, n], [i, a, o]) => {
		t && a && a !== t && e && e === i && (t.leaveGuards.size || (t.leaveGuards = a.leaveGuards), t.updateGuards.size || (t.updateGuards = a.updateGuards)), r && e && t && (!a || !Sa(t, a) || !i) && r(e, t, n);
	}, { flush: "post" }), [
		a,
		u,
		f,
		(e) => {
			if (p !== e && a.value === e) {
				let t = p;
				p = e;
				for (let n of d) n(e, t);
			}
		}
	];
}
function po(e, t, n) {
	(t.enterCallbacks && t.enterCallbacks[n] || []).forEach((t) => t(e));
}
function mo(e, t) {
	if (!e) return null;
	let n = e(t);
	return n.length === 1 ? n[0] : n;
}
var ho = /* @__PURE__ */ G({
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
		let [r, i, a, o, s] = fo(e, po), { app: c } = bt().appContext;
		return () => {
			let s = r.value, l = e.name, u = i.value, d = u && u.components[l];
			if (!d) return mo(n.default, {
				Component: d,
				route: s
			});
			let f = (e) => {
				u.instances && (u.instances[l] = a.value), sn(() => {
					for (; !e.el && e.component;) e = e.component.subTree;
					e.el?.getRootNode() === c._container.getRootNode() && o(s);
				});
			}, p = u.props[l], m = p ? p === !0 ? s.params : typeof p == "function" ? p(s) : p : null, h = ur(d, an({}, m, t, {
				onVnodeUnmounted: (e) => {
					e.component.isUnmounted && u.instances && (u.instances[l] = null);
				},
				onVnodeMounted: f,
				onVnodeUpdated: f,
				ref: a
			}));
			return mo(n.default, {
				Component: h,
				route: s
			}) || h;
		};
	}
});
// node_modules/vue-router/dist/devtools-e9b65c50.js
function go(e) {
	if (!e) {
		if (ro) {
			let t = document.querySelector("base");
			e = t && t.getAttribute("href") || "/", e = e.replace(/^\w+:\/\/[^/]+/, "");
		} else e = "/";
	}
	return e[0] !== "/" && e[0] !== "#" && (e = "/" + e), va(e);
}
var _o = /^[^#]+#/;
function vo(e, t) {
	return e.replace(_o, "#") + t;
}
function yo(e) {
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
var bo = "vue-router:scroll", xo = /*#__PURE__*/ function() {
	try {
		return an({}, JSON.parse(sessionStorage[bo]));
	} catch {
		return {};
	}
}();
function So() {
	try {
		sessionStorage[bo] = JSON.stringify(xo);
	} catch {}
}
function Co(e, t) {
	let n = history.state?.position ?? window.navigation?.currentEntry?.index;
	return (n == null ? -1 : n - t) + e;
}
function wo(e, t = 0) {
	history.scrollRestoration === "manual" && (xo[Co(e, t)] = {
		left: window.scrollX,
		top: window.scrollY
	}, So());
}
function To(e, t = !1) {
	for (let n in xo) {
		let r = parseInt(n, 10);
		(r === e || !t && r > e) && delete xo[n];
	}
	So();
}
function Eo(e, t) {
	let { pathname: n, search: r, hash: i } = t, a = e.indexOf("#");
	if (a > -1) {
		let t = i.includes(e.slice(a)) ? e.slice(a).length : 1, n = i.slice(t);
		return n[0] !== "/" && (n = "/" + n), ba(n, "");
	}
	return ba(n, e) + r + i;
}
function es(e, t, n, r) {
	let i = [], a = [], o = null, s = ({ state: a }) => {
		let s = Eo(e, location), c = n.value, l = t.value, u = 0;
		if (a) {
			if (n.value = s, t.value = a, o && o === c) {
				o = null;
				return;
			}
			u = l ? a.position - l.position : 0;
		} else t.value = an({}, l, {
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
		wo(n.value);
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
function ts(e, t, n, r = !1) {
	return {
		back: e,
		current: t,
		forward: n,
		replaced: r,
		position: window.history.length
	};
}
function ns(e) {
	let { history: t, location: n } = window, r = { value: Eo(e, n) }, i = { value: t.state };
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
			let o = an({}, i.value, t.state, { forward: e });
			a(o.current, o, !0), To(o.position), wo(o.current), a(e, an({}, ts(r.value, e, null), { position: o.position + 1 }, n), !1), r.value = e;
		},
		replace: function(e, n) {
			let o = an({}, t.state, ts(i.value.back, e, i.value.forward, !0), n, { position: i.value.position });
			a(e, o, !0), To(o.position, !0), r.value = e;
		}
	};
}
function rs(e) {
	e = go(e);
	let t = ns(e), n = es(e, t.state, t.location, t.replace), r = an({
		location: "",
		base: e,
		go: function(e, t = !0) {
			t || n.pauseListeners(), history.go(e);
		},
		createHref: vo.bind(null, e)
	}, t, n);
	return Object.defineProperty(r, "location", {
		enumerable: !0,
		get: () => t.location.value
	}), Object.defineProperty(r, "state", {
		enumerable: !0,
		get: () => t.state.value
	}), r;
}
var is = {
	type: 0,
	value: ""
}, as = /[a-zA-Z0-9_]/;
function os(e) {
	if (!e) return [[]];
	if (e === "/") return [[is]];
	if (!pr(e)) throw Error(`Invalid path "${e}"`);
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
			c === "(" ? n = 2 : as.test(c) ? f() : (d(), n = 0, c !== "*" && c !== "?" && c !== "+" && s--);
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
function ss(e) {
	let t = {};
	if (e === "" || e === "?") return t;
	let n = (e[0] === "?" ? e.slice(1) : e).split("&");
	for (let e = 0; e < n.length; ++e) {
		let r = n[e].replace(ra, " "), i = r.indexOf("="), a = ga(i < 0 ? r : r.slice(0, i)), o = i < 0 ? null : ga(r.slice(i + 1));
		if (a in t) {
			let e = t[a];
			br(e) || (e = t[a] = [e]), e.push(o);
		} else t[a] = o;
	}
	return t;
}
function cs(e) {
	let t = "";
	for (let n in e) {
		let r = e[n];
		n = ha(n), r == null ? r !== void 0 && (t += (t.length ? "&" : "") + n) : (br(r) ? r.map((e) => e && ma(e)) : [r && ma(r)]).forEach((e) => {
			e !== void 0 && (t += (t.length ? "&" : "") + n, e != null && (t += "=" + e));
		});
	}
	return t;
}
function ls(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[n] = br(r) ? r.map((e) => e == null ? null : "" + e) : r == null ? r : "" + r);
	}
	return t;
}
function us() {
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
function ds(e, t, n) {
	if (en(hn, null)) return;
	let r = e.value;
	if (!r) return;
	let i = r, a = () => {
		i[t].delete(n);
	};
	_r(a), yr(a), rn(() => {
		let r = e.value;
		r && (i = r), i[t].add(n);
	}), i[t].add(n);
}
function fs(e, t, n, r, i, a = (e) => e()) {
	let o = r && (r.enterCallbacks[i] = r.enterCallbacks[i] || []);
	return () => new Promise((s, c) => {
		let l = (e) => {
			e === !1 ? c(mt(4, {
				from: n,
				to: t
			})) : e instanceof Error ? c(e) : typeof e == "string" || e && typeof e == "object" ? c(mt(2, {
				from: t,
				to: e
			})) : (o && r.enterCallbacks[i] === o && typeof e == "function" && o.push(e), s());
		}, u = a(() => e.call(r ? r.instances[i] : void 0, t, n, l)), d = Promise.resolve(u);
		e.length < 3 && (d = d.then(l)), d.catch((e) => c(e));
	});
}
function ps(e, t) {
	return e.__vapor ? void 0 : (e.__vccOpts || e)[t];
}
function ms(e, t, n, r, i = (e) => e()) {
	let a = [];
	for (let o of e) for (let e in o.components) {
		let s = o.components[e];
		if (t === "beforeRouteEnter" || o.instances[e]) {
			if (Ce(s)) {
				let c = ps(s, t);
				c && a.push(fs(c, n, r, o, e, i));
			} else {
				let c = s();
				a.push(() => c.then((a) => {
					if (!a) throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);
					let s = yt(a) ? a.default : a;
					o.mods[e] = a, o.components[e] = s;
					let c = ps(s, t);
					return c && fs(c, n, r, o, e, i)();
				}));
			}
		}
	}
	return a;
}
function hs(e, t) {
	let n = [], r = [], i = [], a = Math.max(t.matched.length, e.matched.length);
	for (let o = 0; o < a; o++) {
		let a = t.matched[o];
		a && (e.matched.find((e) => Sa(e, a)) ? r.push(a) : n.push(a));
		let s = e.matched[o];
		s && (t.matched.find((e) => Sa(e, s)) || i.push(s));
	}
	return [
		n,
		r,
		i
	];
}
// node_modules/vue-router/dist/useApi-d90e6499.js
function gs() {
	return en(d);
}
function _s(e) {
	return en(m);
}
var vs = "[^/]+?", ys = {
	sensitive: !1,
	strict: !1,
	start: !0,
	end: !0
}, bs = /[.+*?^${}()[\]/\\|]/g;
function xs(e, t) {
	let n = an({}, ys, t), r = [], i = n.start ? "^" : "", a = [], o = e.some((e) => e.some((e) => e.type === 1 && /\\[1-9k]/.test(e.regexp || "")));
	for (let t of e) {
		let e = t.length ? [] : [90];
		n.strict && !t.length && (i += "/");
		for (let r = 0; r < t.length; r++) {
			let s = t[r], c = 40 + (n.sensitive ? .25 : 0);
			if (s.type === 0) r || (i += "/"), i += s.value.replace(bs, "\\$&"), c += 40;
			else if (s.type === 1) {
				let { value: e, repeatable: n, optional: l, regexp: u } = s;
				a.push({
					name: e,
					repeatable: n,
					optional: l
				});
				let d = u || vs;
				if (d !== vs) {
					c += 10;
					try {
						RegExp(`(${d})`);
					} catch (t) {
						throw Error(`Invalid custom RegExp for param "${e}" (${d}): ` + t.message);
					}
				}
				let f = n && d !== ".+" && d !== ".*" ? `((?:${d})(?:/(?:${d}))*)` : `(${d})`, p = t[r + 1], m = t[r + 2];
				o || u || n || !m || m.type !== 1 || m.regexp || p.type !== 0 || (f = `([^/](?:(?!${p.value.replace(bs, "\\$&")})[^/])*)`), r || (f = l && t.length < 2 ? `(?:/${f})` : "/" + f), l && (f += "?"), i += f, c += 20, l && (c += -8), n && (c += -20), d === ".*" && (c += -50);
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
					if (br(c) && !o) throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);
					let l = br(c) ? c.join("/") : c;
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
function Ss(e, t) {
	let n = 0;
	for (; n < e.length && n < t.length;) {
		let r = t[n] - e[n];
		if (r) return r;
		n++;
	}
	return e.length < t.length ? e.length === 1 && e[0] === 80 ? -1 : 1 : e.length > t.length ? t.length === 1 && t[0] === 80 ? 1 : -1 : 0;
}
function Cs(e, t) {
	let n = 0, r = e.score, i = t.score;
	for (; n < r.length && n < i.length;) {
		let e = Ss(r[n], i[n]);
		if (e) return e;
		n++;
	}
	if (Math.abs(i.length - r.length) === 1) {
		if (ws(r)) return 1;
		if (ws(i)) return -1;
	}
	return i.length - r.length;
}
function ws(e) {
	let t = e[e.length - 1];
	return e.length > 0 && t[t.length - 1] < 0;
}
var Ts = {
	strict: !1,
	end: !0,
	sensitive: !1
};
function Es(e, t, n) {
	let r = xs(os(e.path), n), i = an(r, {
		record: e,
		parent: t,
		children: [],
		alias: []
	});
	return t && !i.record.aliasOf == !t.record.aliasOf && t.children.push(i), i;
}
function ec(e, t) {
	let n = [], r = /* @__PURE__ */ new Map();
	t = hr(Ts, t);
	function i(e, n, r) {
		let s = !r, c = nc(e);
		c.aliasOf = r && r.record;
		let l = hr(t, e), u = [c];
		if ("alias" in e) {
			let t = typeof e.alias == "string" ? [e.alias] : e.alias;
			for (let e of t) u.push(nc(an({}, c, {
				components: r ? r.record.components : c.components,
				path: e,
				aliasOf: r ? r.record : c
			})));
		}
		let d, f;
		for (let t of u) {
			let { path: u } = t;
			if (n && !pr(u)) {
				let e = n.record.path, r = e[e.length - 1] === "/" ? "" : "/";
				t.path = n.record.path + (u && r + u);
			}
			if (d = Es(t, n, l), r ? r.alias.push(d) : ((f ||= d) !== d && f.alias.push(d), s && e.name && !ic(d) && a(e.name)), cc(d) && o(d), c.children) {
				let e = c.children;
				for (let t = 0; t < e.length; t++) i(e[t], d, r && r.children[t]);
			}
			r ||= d;
		}
		return f ? () => {
			a(f);
		} : Ee;
	}
	function a(e) {
		if (no(e)) {
			let t = r.get(e);
			t && (r.delete(e), n.splice(n.indexOf(t), 1), t.children.forEach(a), t.alias.forEach(a));
		} else {
			let t = n.indexOf(e);
			t > -1 && (n.splice(t, 1), e.record.name && r.delete(e.record.name)), e.children.forEach(a), e.alias.forEach(a);
		}
	}
	function o(e) {
		let t = oc(e, n);
		n.splice(t, 0, e), e.record.name && !ic(e) && r.set(e.record.name, e);
	}
	return e.forEach((e) => i(e)), {
		addRoute: i,
		resolve: function(e, t) {
			let i, a = {}, o, s;
			if ("name" in e && e.name) {
				if (!(i = r.get(e.name))) throw mt(1, { location: e });
				s = i.record.name;
				let n = tc(t.params, i.keys.filter((e) => !e.optional).concat(i.parent ? i.parent.keys.filter((e) => e.optional) : []).map((e) => e.name));
				a = an({}, n, e.params && tc(e.params, i.keys.map((e) => e.name))), ac(i, a, n), o = i.stringify(a);
			} else if (e.path != null) o = e.path, (i = n.find((e) => e.re.test(o))) && (a = i.parse(o), s = i.record.name, i.keys.forEach((e) => {
				e.optional && !a[e.name] && delete a[e.name];
			}));
			else {
				if (!(i = t.name ? r.get(t.name) : n.find((e) => e.re.test(t.path)))) throw mt(1, {
					location: e,
					currentLocation: t
				});
				s = i.record.name, a = an({}, t.params, e.params), ac(i, a, t.params), o = i.stringify(a);
			}
			let c = [], l = i;
			for (; l;) c.unshift(l.record), l = l.parent;
			return {
				name: s,
				path: o,
				params: a,
				matched: c,
				meta: c.reduce((e, t) => an(e, t.meta), {})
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
function tc(e, t) {
	let n = {};
	for (let r of t) r in e && (n[r] = e[r]);
	return n;
}
function nc(e) {
	let t = {
		path: e.path,
		redirect: e.redirect,
		name: e.name,
		meta: e.meta || {},
		aliasOf: e.aliasOf,
		beforeEnter: e.beforeEnter,
		props: rc(e),
		children: e.children || [],
		instances: {},
		leaveGuards: /* @__PURE__ */ new Set(),
		updateGuards: /* @__PURE__ */ new Set(),
		enterCallbacks: {},
		components: "components" in e ? e.components || null : e.component && { default: e.component }
	};
	return Object.defineProperty(t, "mods", { value: {} }), t;
}
function rc(e) {
	let t = {}, n = e.props || !1;
	if ("component" in e) t.default = n;
	else for (let r in e.components) t[r] = typeof n == "object" ? n[r] : n;
	return t;
}
function ic(e) {
	for (; e;) {
		if (e.record.aliasOf) return !0;
		e = e.parent;
	}
	return !1;
}
function ac(e, t, n) {
	for (let r in t) if (t[r] == null) {
		let i = e.keys.find((e) => e.name === r);
		i && !i.optional && r in n ? t[r] = n[r] : delete t[r];
	}
}
function oc(e, t) {
	let n = 0, r = t.length;
	for (; n !== r;) {
		let i = n + r >> 1;
		Cs(e, t[i]) < 0 ? r = i : n = i + 1;
	}
	let i = sc(e);
	return i && (r = t.lastIndexOf(i, r - 1)), r;
}
function sc(e) {
	let t = e;
	for (; t = t.parent;) if (cc(t) && Cs(e, t) === 0) return t;
}
function cc({ record: e }) {
	return !!(e.name || e.components && Object.keys(e.components).length || e.redirect);
}
// node_modules/@nextcloud/vue/dist/chunks/constants2.mjs
var lc = /* @__PURE__ */ Symbol.for("NcContent:setHasAppNavigation"), uc = /* @__PURE__ */ Symbol.for("NcContent:selector");
// node_modules/@nextcloud/vue/dist/chunks/NcContent.mjs
dt(En);
var dc = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM140 44C132.268 44 126 50.268 126 58V292C126 299.732 132.268 306 140 306H372C379.732 306 386 299.732 386 292V58C386 50.268 379.732 44 372 44H140Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", fc = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM112 44C119.732 44 126 50.268 126 58V292C126 299.732 119.732 306 112 306H20C12.268 306 6 299.732 6 292V58C6 50.268 12.268 44 20 44H112Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", pc = { class: "vue-skip-actions__container" }, mc = { class: "vue-skip-actions__headline" }, hc = { class: "vue-skip-actions__buttons" }, gc = /* @__PURE__ */ Ct(/* @__PURE__ */ G({
	__name: "NcContent",
	props: { appName: {} },
	setup(e) {
		let n = e;
		s(lc, function(e) {
			a.value = e, o.value ||= "navigation";
		}), s(uc, "#content-vue"), s("appName", t(() => n.appName));
		let r = xt(), a = M(!1), o = M(), c = t(() => o.value === "navigation" ? fc : dc);
		pt(() => {
			let e = document.getElementById("skip-actions");
			e && (e.innerHTML = "", e.classList.add("vue-skip-actions"));
		});
		function l() {
			pn("toggle-navigation", { open: !0 }), sn(() => {
				window.location.hash = "app-navigation-vue", document.getElementById("app-navigation-vue").focus();
			});
		}
		return (t, n) => (O(), U("div", {
			id: "content-vue",
			class: R(["content", [`app-${e.appName.toLowerCase()}`, { "content--legacy": W(nr) }]])
		}, [(O(), q(ve, { to: "#skip-actions" }, [L("div", pc, [
			L("div", mc, K(W(D)("Keyboard navigation help")), 1),
			L("div", hc, [i(V(J, {
				href: "#app-navigation-vue",
				variant: "tertiary",
				onClick: j(l, ["prevent"]),
				onFocusin: n[0] ||= (e) => o.value = "navigation",
				onMouseover: n[1] ||= (e) => o.value = "navigation"
			}, {
				default: X(() => [F(K(W(D)("Skip to app navigation")), 1)]),
				_: 1
			}, 512), [[C, a.value]]), V(J, {
				href: "#app-content-vue",
				variant: "tertiary",
				onFocusin: n[2] ||= (e) => o.value = "content",
				onMouseover: n[3] ||= (e) => o.value = "content"
			}, {
				default: X(() => [F(K(W(D)("Skip to main content")), 1)]),
				_: 1
			})]),
			i(V(vn, {
				class: "vue-skip-actions__image",
				svg: c.value,
				size: "auto"
			}, null, 8, ["svg"]), [[C, !W(r)]])
		])])), Te(t.$slots, "default", {}, void 0, !0)], 2));
	}
}), [["__scopeId", "data-v-8ad15cd8"]]), _c = { name: "NcAppNavigationList" }, vc = { class: "app-navigation-list" }, yc = /* @__PURE__ */ Ct(_c, [["render", function(e, t, n, r, i, a) {
	return O(), U("ul", vc, [Te(e.$slots, "default", {}, void 0, !0)]);
}], ["__scopeId", "data-v-d72957ed"]]);
// node_modules/@nextcloud/vue/dist/chunks/NcAppNavigation.mjs
dt(lr);
var bc = { class: "app-navigation-toggle-wrapper" }, xc = /* @__PURE__ */ Ct(/* @__PURE__ */ G({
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
		let n = ue(e, "open"), r = t(() => n.value ? D("Close navigation") : D("Open navigation"));
		return (e, t) => (O(), U("div", bc, [V(W(J), {
			class: "app-navigation-toggle",
			"aria-controls": "app-navigation-vue",
			"aria-expanded": n.value ? "true" : "false",
			"aria-label": r.value,
			title: r.value,
			variant: "tertiary",
			onClick: t[0] ||= (e) => n.value = !n.value
		}, {
			icon: X(() => [V(vn, {
				path: W(w),
				directional: ""
			}, null, 8, ["path"])]),
			_: 1
		}, 8, [
			"aria-expanded",
			"aria-label",
			"title"
		])]));
	}
}), [["__scopeId", "data-v-e8177cc7"]]), Sc = [
	"aria-hidden",
	"aria-label",
	"aria-labelledby",
	"inert"
], Cc = { class: "app-navigation__search" }, wc = /* @__PURE__ */ Ct(/* @__PURE__ */ G({
	__name: "NcAppNavigation",
	props: {
		ariaLabel: {},
		ariaLabelledby: {}
	},
	setup(e) {
		let n = e, r, i = en(lc, () => ne("NcAppNavigation is not mounted inside NcContent, this is probably an error."), !1), a = g("appNavigationContainer"), o = xt(), s = M(!o.value), c = t(() => o.value && s.value);
		be(() => {
			!n.ariaLabel && !n.ariaLabelledby && ne("NcAppNavigation requires either `ariaLabel` or `ariaLabelledby` to be set for accessibility.");
		}), T(o, (e) => {
			s.value = !e, pn("navigation-toggled", { open: s.value });
		}), T(c, () => {
			d();
		}), vt(() => {
			i(!0), ce("toggle-navigation", u), pn("navigation-toggled", { open: s.value }), r = st(a.value, {
				allowOutsideClick: !0,
				clickOutsideDeactivates: () => (o.value && (r.deactivate({ returnFocus: !1 }), l(!1)), !1),
				fallbackFocus: a.value,
				trapStack: ye(),
				escapeDeactivates: !1
			}), d();
		}), _r(() => {
			i(!1), de("toggle-navigation", u), r.deactivate();
		});
		function l(e) {
			if (s.value === e) {
				pn("navigation-toggled", { open: s.value });
				return;
			}
			s.value = e === void 0 ? !s.value : e;
			let t = getComputedStyle(document.body), n = parseInt(t.getPropertyValue("--animation-slow")) || 200;
			setTimeout(() => {
				pn("navigation-toggled", { open: s.value });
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
		return (t, n) => (O(), U("div", {
			ref: "appNavigationContainer",
			class: R(["app-navigation", {
				"app-navigation--closed": !s.value,
				"app-navigation--legacy": W(nr)
			}])
		}, [L("nav", {
			id: "app-navigation-vue",
			"aria-hidden": s.value ? "false" : "true",
			"aria-label": e.ariaLabel || void 0,
			"aria-labelledby": e.ariaLabelledby || void 0,
			class: "app-navigation__content",
			inert: !s.value || void 0,
			onKeydown: ut(f, ["esc"])
		}, [
			L("div", Cc, [Te(t.$slots, "search", {}, void 0, !0)]),
			L("div", { class: R(["app-navigation__body", { "app-navigation__body--no-list": !t.$slots.list }]) }, [Te(t.$slots, "default", {}, void 0, !0)], 2),
			t.$slots.list ? (O(), q(yc, {
				key: 0,
				class: "app-navigation__list"
			}, {
				default: X(() => [Te(t.$slots, "list", {}, void 0, !0)]),
				_: 3
			})) : B("", !0),
			Te(t.$slots, "footer", {}, void 0, !0)
		], 40, Sc), V(xc, {
			open: s.value,
			"onUpdate:open": l
		}, null, 8, ["open"])], 2));
	}
}), [["__scopeId", "data-v-afbf8e82"]]), Tc = {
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
}, Ec = ["aria-hidden", "aria-label"], el = [
	"fill",
	"width",
	"height"
], tl = { key: 0 }, nl = /* @__PURE__ */ Ct(Tc, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chevron-up-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", tl, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, el))], 16, Ec);
}]]), rl = {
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
}, il = ["aria-hidden", "aria-label"], al = [
	"fill",
	"width",
	"height"
], ol = { key: 0 }, sl = /* @__PURE__ */ Ct(rl, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", ol, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z" }, null, -1)], 8, al))], 16, il);
}]]);
// node_modules/@nextcloud/vue/dist/chunks/NcInputConfirmCancel.mjs
dt(Tt);
var cl = {
	name: "NcInputConfirmCancel",
	components: {
		IconArrowRight: sl,
		IconClose: te,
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
		return { isLegacy34: nr };
	},
	data() {
		return {
			labelConfirm: D("Confirm changes"),
			labelCancel: D("Cancel changes")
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
}, ll = ["placeholder"], ul = /* @__PURE__ */ Ct(cl, [["render", function(e, t, n, r, a, o) {
	let s = p("IconArrowRight"), c = p("NcButton"), l = p("IconClose");
	return O(), U("div", { class: R(["app-navigation-input-confirm", { "app-navigation-input-confirm--legacy": r.isLegacy34 }]) }, [L("form", {
		onSubmit: t[1] ||= j((...e) => o.confirm && o.confirm(...e), ["prevent"]),
		onKeydown: t[2] ||= ut(j((...e) => o.cancel && o.cancel(...e), [
			"exact",
			"stop",
			"prevent"
		]), ["esc"]),
		onClick: t[3] ||= j(() => {}, ["stop", "prevent"])
	}, [
		i(L("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.valueModel = e,
			type: "text",
			class: "app-navigation-input-confirm__input",
			placeholder: n.placeholder
		}, null, 8, ll), [[H, o.valueModel]]),
		V(c, {
			"aria-label": a.labelConfirm,
			type: "submit",
			variant: "primary",
			onClick: j(o.confirm, ["stop", "prevent"])
		}, {
			icon: X(() => [V(s, { size: 20 })]),
			_: 1
		}, 8, ["aria-label", "onClick"]),
		V(c, {
			"aria-label": a.labelCancel,
			type: "reset",
			variant: n.primary ? "primary" : "tertiary",
			onClick: j(o.cancel, ["stop", "prevent"])
		}, {
			icon: X(() => [V(l, { size: 20 })]),
			_: 1
		}, 8, [
			"aria-label",
			"variant",
			"onClick"
		])
	], 32)], 2);
}], ["__scopeId", "data-v-6926a0b8"]]), dl = /* @__PURE__ */ G({
	__name: "NcVNodes",
	props: { vnodes: {} },
	setup(e) {
		let t = e, n = he();
		function r() {
			let e = t.vnodes || n.default?.({});
			return Array.isArray(e) && e.length === 1 ? e[0] : e;
		}
		return (e, t) => (O(), q(pe(r)));
	}
}), fl = {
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
}, pl = ["aria-hidden", "aria-label"], ml = [
	"fill",
	"width",
	"height"
], hl = { key: 0 }, gl = /* @__PURE__ */ Ct(fl, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon pencil-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", hl, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z" }, null, -1)], 8, ml))], 16, pl);
}]]), _l = {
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
}, vl = ["aria-hidden", "aria-label"], yl = [
	"fill",
	"width",
	"height"
], bl = { key: 0 }, xl = /* @__PURE__ */ Ct(_l, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon undo-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", bl, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z" }, null, -1)], 8, yl))], 16, vl);
}]]);
dt(Cn);
var Sl = /* @__PURE__ */ Ct({
	name: "NcAppNavigationIconCollapsible",
	components: {
		NcButton: J,
		ChevronDown: se,
		ChevronUp: nl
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
		return { isLegacy34: nr };
	},
	computed: { labelButton() {
		return this.open ? D("Collapse menu") : D("Open menu");
	} },
	methods: { onClick(e) {
		this.$emit("click", e);
	} }
}, [["render", function(e, t, n, r, i, a) {
	let o = p("ChevronUp"), s = p("ChevronDown"), c = p("NcButton");
	return O(), q(c, {
		class: R(["icon-collapse", {
			"icon-collapse--active": n.active,
			"icon-collapse--open": n.open
		}]),
		"aria-label": a.labelButton,
		variant: n.active && r.isLegacy34 ? "tertiary-on-primary" : "tertiary",
		onClick: a.onClick
	}, {
		icon: X(() => [n.open ? (O(), q(o, {
			key: 0,
			size: 20
		})) : (O(), q(s, {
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
dt(or, sr);
var Cl = {
	name: "NcAppNavigationItem",
	components: {
		NcActions: f,
		NcActionButton: me,
		NcAppNavigationIconCollapsible: Sl,
		NcInputConfirmCancel: ul,
		NcLoadingIcon: we,
		NcVNodes: dl,
		Pencil: gl,
		Undo: xl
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
			default: () => h(),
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
			isLegacy34: nr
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
			return this.editLabel ? this.editLabel : D("Edit item");
		},
		undoButtonAriaLabel() {
			return D("Undo changes");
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
			this.$emit("click", e), this.to === null && this.href === null && this.allowCollapse && this.$slots.default && (this.toggleCollapse(), e.preventDefault()), e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || n && (t?.(e), e.preventDefault(), this.isMobile && pn("toggle-navigation", { open: !1 }));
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
}, wl = ["id"], Tl = [
	"aria-current",
	"aria-description",
	"aria-expanded",
	"href",
	"target",
	"title",
	"onClick"
], El = {
	key: 0,
	class: "editingContainer"
}, eu = {
	key: 1,
	class: "app-navigation-entry__deleted"
}, tu = { class: "app-navigation-entry__deleted-description" }, nu = {
	key: 0,
	class: "app-navigation-entry__counter-wrapper"
}, ru = {
	key: 0,
	class: "app-navigation-entry__children"
}, iu = /* @__PURE__ */ Ct(Cl, [["render", function(e, t, n, r, i, a) {
	let o = p("NcLoadingIcon"), s = p("NcInputConfirmCancel"), c = p("Pencil"), l = p("NcActionButton"), u = p("Undo"), d = p("NcActions"), f = p("NcAppNavigationIconCollapsible");
	return O(), U("li", {
		id: n.id,
		class: R([{
			"app-navigation-entry--opened": i.opened,
			"app-navigation-entry--pinned": n.pinned,
			"app-navigation-entry--collapsible": n.allowCollapse && !!e.$slots.default
		}, "app-navigation-entry-wrapper"])
	}, [(O(), q(pe(a.isRouterLink ? "router-link" : "NcVNodes"), gt(_n({ ...a.isRouterLink && {
		custom: !0,
		to: n.to
	} })), {
		default: X(({ href: p, navigate: m, isActive: h }) => [L("div", { class: R(["app-navigation-entry", {
			"app-navigation-entry--editing": i.editingActive,
			"app-navigation-entry--deleted": n.undo,
			"app-navigation-entry--legacy": r.isLegacy34,
			active: n.to && h || n.active
		}]) }, [
			n.undo ? B("", !0) : (O(), U("a", {
				key: 0,
				class: "app-navigation-entry-link",
				"aria-current": n.active || n.to && h ? "page" : void 0,
				"aria-description": n.ariaDescription,
				"aria-expanded": e.$slots.default ? i.opened.toString() : void 0,
				href: n.href || p || "#",
				target: a.isExternal(n.href) ? "_blank" : void 0,
				title: n.title || n.name,
				onBlur: t[1] ||= (...e) => a.handleBlur && a.handleBlur(...e),
				onClick: (e) => a.onClick(e, m, p),
				onFocus: t[2] ||= (...e) => a.handleFocus && a.handleFocus(...e),
				onKeydown: t[3] ||= ut(j((...e) => a.handleTab && a.handleTab(...e), ["exact"]), ["tab"])
			}, [
				L("div", { class: R(["app-navigation-entry-icon", { [n.icon]: n.icon }]) }, [n.loading ? (O(), q(o, { key: 0 })) : Te(e.$slots, "icon", { active: n.active || n.to && h }, void 0, !0, 1)], 2),
				L("span", { class: R(["app-navigation-entry__name", { "hidden-visually": i.editingActive }]) }, K(n.name), 3),
				i.editingActive ? (O(), U("div", El, [V(s, {
					ref: "editingInput",
					modelValue: i.editingValue,
					"onUpdate:modelValue": t[0] ||= (e) => i.editingValue = e,
					placeholder: n.editPlaceholder === "" ? n.name : n.editPlaceholder,
					primary: n.to && h || n.active,
					onCancel: a.cancelEditing,
					onConfirm: a.handleEditingDone
				}, null, 8, [
					"modelValue",
					"placeholder",
					"primary",
					"onCancel",
					"onConfirm"
				])])) : B("", !0)
			], 40, Tl)),
			n.undo ? (O(), U("div", eu, [L("div", tu, K(n.name), 1)])) : B("", !0),
			(e.$slots.actions || e.$slots.counter || n.editable || n.undo) && !i.editingActive ? (O(), U("div", {
				key: 2,
				class: R(["app-navigation-entry__utils", { "app-navigation-entry__utils--display-actions": n.forceDisplayActions || i.menuOpenLocalValue || n.menuOpen }])
			}, [e.$slots.counter ? (O(), U("div", nu, [Te(e.$slots, "counter", {}, void 0, !0)])) : B("", !0), e.$slots.actions || n.editable && !i.editingActive || n.undo ? (O(), q(d, {
				key: 1,
				ref: "actions",
				class: "app-navigation-entry__actions",
				container: "#app-navigation-vue",
				boundariesElement: i.actionsBoundariesElement,
				inline: n.inlineActions,
				placement: n.menuPlacement,
				open: n.menuOpen,
				forceMenu: n.forceMenu,
				defaultIcon: n.menuIcon,
				variant: "tertiary",
				"onUpdate:open": a.onMenuToggle
			}, {
				icon: X(() => [Te(e.$slots, "menu-icon", {}, void 0, !0)]),
				default: X(() => [
					n.editable && !i.editingActive ? (O(), q(l, {
						key: 0,
						"aria-label": a.editButtonAriaLabel,
						onClick: a.handleEdit
					}, {
						icon: X(() => [V(c, { size: 20 })]),
						default: X(() => [F(" " + K(n.editLabel), 1)]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : B("", !0),
					n.undo ? (O(), q(l, {
						key: 1,
						"aria-label": a.undoButtonAriaLabel,
						onClick: a.handleUndo
					}, {
						icon: X(() => [V(u, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : B("", !0),
					Te(e.$slots, "actions", {}, void 0, !0)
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
			])) : B("", !0)], 2)) : B("", !0),
			n.allowCollapse && e.$slots.default ? (O(), q(f, {
				key: 3,
				active: n.to && h || n.active,
				open: i.opened,
				onClick: j(a.toggleCollapse, ["prevent", "stop"])
			}, null, 8, [
				"active",
				"open",
				"onClick"
			])) : B("", !0),
			Te(e.$slots, "extra", {}, void 0, !0)
		], 2)]),
		_: 3
	}, 16)), a.canHaveChildren && e.$slots.default ? (O(), U("ul", ru, [Te(e.$slots, "default", {}, void 0, !0)])) : B("", !0)], 10, wl);
}], ["__scopeId", "data-v-b0315290"]]), au = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
	setup(e, { emit: n }) {
		let r = n, i = e, a = fn(), o = he(), c = M([]), l = t(() => c.value.reduce((e, t) => (e[~~t.id] = t) && e, {})), u = t(() => c.value.length), d = M(null), f = M(!1), p = M({
			mouseDown: !1,
			dragging: !1,
			activeSplitter: null,
			cursorOffset: 0
		}), m = M({
			splitter: null,
			timeoutId: null
		}), h = t(() => ({
			[`splitpanes splitpanes--${i.horizontal ? "horizontal" : "vertical"}`]: !0,
			"splitpanes--dragging": p.value.dragging,
			"splitpanes--ready": f.value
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
				ie(S(e)), Se("resize", { event: e }, !0);
			}));
		}, b = (e) => {
			p.value.dragging && (window.getSelection()?.removeAllRanges(), Se("resized", { event: e }, !0)), p.value.mouseDown = !1, p.value.activeSplitter = null, setTimeout(() => {
				p.value.dragging = !1, _(), document.documentElement.style.cursor = "";
			}, 100);
		}, ee = (e, t) => {
			"ontouchstart" in window && (e.preventDefault(), m.value.splitter === t ? (clearTimeout(m.value.timeoutId), m.value.timeoutId = null, x(e, t), m.value.splitter = null) : (m.value.splitter = t, m.value.timeoutId = setTimeout(() => m.value.splitter = null, 500))), p.value.dragging || Se("splitter-click", {
				event: e,
				index: t
			}, !0);
		}, x = (e, t) => {
			if (Se("splitter-dblclick", {
				event: e,
				index: t
			}, !0), i.maximizePanes) {
				let n = 0;
				c.value = c.value.map((e, r) => (e.size = r === t ? e.max : e.min, r !== t && (n += e.min), e)), c.value[t].size -= n, Se("pane-maximize", {
					event: e,
					index: t,
					pane: c.value[t]
				}), Se("resized", {
					event: e,
					index: t
				}, !0);
			}
		}, te = (e, t) => {
			if (!i.keyboardStep) return;
			let n = i.horizontal ? e.key === "ArrowDown" : e.key === "ArrowRight", r = i.horizontal ? e.key === "ArrowUp" : e.key === "ArrowLeft";
			if (!n && !r) return;
			e.preventDefault(), p.value.activeSplitter = t;
			let a = (n ? 1 : -1) * (i.rtl && !i.horizontal ? -1 : 1), o = ae(t) + c.value[t].size;
			C(Math.min(Math.max(o + a * i.keyboardStep, 0), 100)), Se("resize", { event: e }, !0), Se("resized", { event: e }, !0), p.value.activeSplitter = null;
		}, ne = (e, t) => {
			let n = l.value[t];
			n && Se("pane-click", {
				event: e,
				index: n.index,
				pane: n
			});
		}, S = (e) => {
			let t = d.value.getBoundingClientRect(), { clientX: n, clientY: r } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
			return {
				x: n - (i.horizontal ? 0 : p.value.cursorOffset) - t.left,
				y: r - (i.horizontal ? p.value.cursorOffset : 0) - t.top
			};
		}, re = (e) => {
			e = e[i.horizontal ? "y" : "x"];
			let t = d.value[i.horizontal ? "clientHeight" : "clientWidth"];
			return i.rtl && !i.horizontal && (e = t - e), e * 100 / t;
		}, ie = (e) => {
			C(re(e));
		}, C = (e) => {
			let t = p.value.activeSplitter;
			if (t === null || t >= c.value.length - 1) return;
			let n = {
				prevPanesSize: ae(t),
				nextPanesSize: oe(t),
				prevReachedMinPanes: 0,
				nextReachedMinPanes: 0
			}, r = 0 + (i.pushOtherPanes ? 0 : n.prevPanesSize), a = 100 - (i.pushOtherPanes ? 0 : n.nextPanesSize);
			e = Math.max(Math.min(e, a), r);
			let o = [t, t + 1], s = c.value[o[0]] || null, l = c.value[o[1]] || null, u = s !== null && s.max < 100 && e >= s.max + n.prevPanesSize, d = l !== null && l.max < 100 && e <= 100 - (l.max + oe(t + 1));
			if (u || d) u ? (s.size = s.max, l.size = Math.min(Math.max(100 - s.max - n.prevPanesSize - n.nextPanesSize, l.min), l.max)) : (s.size = Math.min(Math.max(100 - l.max - n.prevPanesSize - oe(t + 1), s.min), s.max), l.size = l.max);
			else {
				if (i.pushOtherPanes) {
					let t = w(n, e);
					if (!t) return;
					({sums: n, panesToResize: o} = t), s = c.value[o[0]] || null, l = c.value[o[1]] || null;
				}
				s !== null && (s.size = Math.min(Math.max(e - n.prevPanesSize - n.prevReachedMinPanes, s.min), s.max)), l !== null && (l.size = Math.min(Math.max(100 - e - n.nextPanesSize - n.nextReachedMinPanes, l.min), l.max));
			}
		}, w = (e, t) => {
			let n = p.value.activeSplitter, r = [n, n + 1];
			if (t < e.prevPanesSize + c.value[r[0]].min) {
				if (r[0] = se(n).index, e.prevReachedMinPanes = 0, r[0] < n && c.value.forEach((t, i) => {
					i > r[0] && i <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), r[0] === void 0) return e.prevReachedMinPanes = 0, c.value[0].size = c.value[0].min, c.value.forEach((t, r) => {
					r > 0 && r <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), c.value[r[1]].size = 100 - e.prevReachedMinPanes - c.value[0].min - e.prevPanesSize - e.nextPanesSize, null;
				e.prevPanesSize = ae(r[0]);
			}
			return t > 100 - e.nextPanesSize - c.value[r[1]].min && (r[1] = ce(n).index, e.nextReachedMinPanes = 0, r[1] > n + 1 && c.value.forEach((t, i) => {
				i > n && i < r[1] && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), e.nextPanesSize = r[1] === void 0 ? 0 : oe(r[1] - 1), r[1] === void 0) ? (e.nextReachedMinPanes = 0, c.value.forEach((t, r) => {
				r >= n + 1 && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), r[0] !== void 0 && (c.value[r[0]].size = 100 - e.prevPanesSize - oe(r[0] - 1)), null) : {
				sums: e,
				panesToResize: r
			};
		}, ae = (e) => c.value.reduce((t, n, r) => t + (r < e ? n.size : 0), 0), oe = (e) => c.value.reduce((t, n, r) => t + (r > e + 1 ? n.size : 0), 0), se = (e) => [...c.value].reverse().find((t) => t.index < e && t.size > t.min) || {}, ce = (e) => c.value.find((t) => t.index > e + 1 && t.size > t.min) || {}, le = () => {
			let e = Array.from(d.value?.children || []);
			for (let t of e) {
				let e = t.classList.contains("splitpanes__pane"), n = t.classList.contains("splitpanes__splitter");
				!e && !n && (t.remove(), console.warn("Splitpanes: Only <pane> elements are allowed at the root of <splitpanes>. One of your DOM nodes was removed."));
			}
		}, ue = (e, t, n = !1) => {
			let r = e - 1, a = document.createElement("div");
			a.classList.add("splitpanes__splitter"), n || (a.onmousedown = (e) => v(e, r), typeof window < "u" && "ontouchstart" in window && (a.ontouchstart = (e) => v(e, r)), a.onclick = (e) => ee(e, r + 1), i.keyboardStep && (a.setAttribute("tabindex", "0"), a.setAttribute("role", "separator"), a.setAttribute("aria-orientation", i.horizontal ? "horizontal" : "vertical"), a.onkeydown = (e) => te(e, r))), a.ondblclick = (e) => x(e, r + 1), t.parentNode.insertBefore(a, t);
		}, de = (e) => {
			e.onmousedown = null, e.onclick = null, e.ondblclick = null, e.onkeydown = null, e.remove();
		}, fe = () => {
			let e = Array.from(d.value?.children || []);
			for (let t of e) t.className.includes("splitpanes__splitter") && de(t);
			let t = 0;
			for (let n of e) n.className.includes("splitpanes__pane") && (!t && i.firstSplitter ? ue(t, n, !0) : t && ue(t, n), t++);
		}, E = ({ uid: e, ...t }) => {
			let n = l.value[e];
			for (let [e, r] of Object.entries(t)) n[e] = r;
		}, me = !1, ge = (e) => {
			let t = -1;
			Array.from(d.value?.children || []).some((n) => (n.className.includes("splitpanes__pane") && t++, n.isSameNode(e.el))), c.value.splice(t, 0, {
				...e,
				index: t
			}), c.value.forEach((e, t) => e.index = t), f.value && !me && (me = !0, sn(() => {
				fe(), _e({ addedPane: c.value[t] }), Se("pane-add", { pane: c.value[t] }), me = !1;
			}));
		}, D = (e) => {
			let t = c.value.findIndex((t) => t.id === e);
			c.value[t].el = null;
			let n = c.value.splice(t, 1)[0];
			c.value.forEach((e, t) => e.index = t), sn(() => {
				fe(), Se("pane-remove", { pane: n }), _e({ removedPane: {
					...n,
					index: t
				} });
			});
		}, _e = (e = {}) => {
			!e.addedPane && !e.removedPane ? ye() : c.value.some((e) => e.givenSize !== null || e.min || e.max < 100) ? be(e) : ve(), f.value && Se("resized");
		}, ve = () => {
			let e = 100 / u.value, t = 100, n = [], r = [];
			for (let i of c.value) i.size = Math.max(Math.min(e, i.max), i.min), t -= i.size, i.size >= i.max && n.push(i.id), i.size <= i.min && r.push(i.id);
			Math.abs(t) > .1 && xe(t, n, r);
		}, ye = () => {
			let e = 100, t = [], n = [], r = 0;
			for (let i of c.value) e -= i.size, i.givenSize !== null && r++, i.size >= i.max && t.push(i.id), i.size <= i.min && n.push(i.id);
			let i = 100;
			if (e > .1) {
				for (let t of c.value) t.givenSize === null && (t.size = Math.max(Math.min(e / (u.value - r), t.max), t.min)), i -= t.size;
				i > .1 && xe(i, t, n);
			}
		}, be = ({ addedPane: e, removedPane: t } = {}) => {
			let n = c.value.reduce((e, t) => e + (t.givenSize === null ? 0 : t.givenSize), 0), r = c.value.filter((e) => e.givenSize === null).length, i = r > 0 ? (100 - n) / r : 0, a = 0, o = [], s = [];
			for (let e of c.value) a -= e.size, e.size >= e.max && o.push(e.id), e.size <= e.min && s.push(e.id);
			if (!(Math.abs(a) < .1)) {
				a = 100;
				for (let e of c.value) e.givenSize === null && (e.size = Math.max(Math.min(i, e.max), e.min)), a -= e.size, e.size >= e.max && o.push(e.id), e.size <= e.min && s.push(e.id);
				Math.abs(a) > .1 && xe(a, o, s);
			}
		}, xe = (e, t, n) => {
			let r;
			r = e > 0 ? e / (u.value - t.length) : e / (u.value - n.length), c.value.forEach((i, a) => {
				if (e > 0 && !t.includes(i.id)) {
					let t = Math.max(Math.min(i.size + r, i.max), i.min), n = t - i.size;
					e -= n, i.size = t;
				} else if (!n.includes(i.id)) {
					let t = Math.max(Math.min(i.size + r, i.max), i.min), n = t - i.size;
					e -= n, i.size = t;
				}
			}), Math.abs(e) > .1 && f.value && console.warn("Splitpanes: Could not resize panes correctly due to their constraints.");
		}, Se = (e, t = void 0, n = !1) => {
			let a = t?.index ?? p.value.activeSplitter ?? null;
			r(e, {
				...t,
				...a !== null && { index: a },
				...n && a !== null && {
					prevPane: c.value[a - +!!i.firstSplitter],
					nextPane: c.value[a + +!i.firstSplitter]
				},
				panes: c.value.map((e) => ({
					min: e.min,
					max: e.max,
					size: e.size
				}))
			});
		};
		T(() => i.firstSplitter, () => fe()), T(() => i.horizontal, (e) => sn(() => {
			r("direction-changed", {
				horizontal: e,
				panes: c.value.map((e) => ({
					min: e.min,
					max: e.max,
					size: e.size
				}))
			});
		})), vt(() => {
			le(), fe(), _e(), Se("ready"), f.value = !0;
		}), fr(() => f.value = !1);
		let Ce = () => {
			let { class: e, ...t } = a;
			return ur("div", {
				ref: d,
				class: [h.value, e],
				...t
			}, o.default?.());
		};
		return s("panes", c), s("indexedPanes", l), s("horizontal", t(() => i.horizontal)), s("requestUpdate", E), s("onPaneAdd", ge), s("onPaneRemove", D), s("onPaneClick", ne), (e, t) => (O(), q(pe(Ce)));
	}
}), ou = {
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
		let n = e, r = en("requestUpdate"), i = en("onPaneAdd"), a = en("horizontal"), o = en("onPaneRemove"), s = en("onPaneClick"), c = bt()?.uid, l = en("indexedPanes"), u = t(() => l.value[c]), d = M(null), f = t(() => {
			let e = isNaN(n.size) || n.size === void 0 ? 0 : parseFloat(n.size);
			return Math.max(Math.min(e, m.value), p.value);
		}), p = t(() => {
			let e = parseFloat(n.minSize);
			return isNaN(e) ? 0 : e;
		}), m = t(() => {
			let e = parseFloat(n.maxSize);
			return isNaN(e) ? 100 : e;
		}), h = t(() => {
			let e = u.value?.size ?? (n.size === void 0 ? void 0 : f.value);
			return e === void 0 ? "" : `${a.value ? "height" : "width"}: ${e}%`;
		});
		return T(() => f.value, (e) => r({
			uid: c,
			size: e
		})), T(() => p.value, (e) => r({
			uid: c,
			min: e
		})), T(() => m.value, (e) => r({
			uid: c,
			max: e
		})), vt(() => {
			i({
				id: c,
				el: d.value,
				min: p.value,
				max: m.value,
				givenSize: n.size === void 0 ? null : f.value,
				size: f.value
			});
		}), fr(() => o(c)), (e, t) => (O(), U("div", {
			ref_key: "paneEl",
			ref: d,
			class: "splitpanes__pane",
			onClick: t[0] ||= (t) => W(s)(t, e._.uid),
			style: Tn(h.value)
		}, [Te(e.$slots, "default")], 4));
	}
}, su = "missing-app-name";
try {
	su = "rechnungswerk";
} catch {
	mn.error("The `@nextcloud/vue` library was used without setting / replacing the `appName`.");
}
var cu = su;
function lu() {
	return W(en("appName", cu));
}
var uu = function(e) {
	let t = !1, n;
	return (...r) => (t || (t = !0, n = e(...r)), n);
}(() => {
	let e = a("core", "apps", []), t = lu();
	return e.find(({ id: e }) => e === t)?.name ?? t;
});
// node_modules/@nextcloud/vue/dist/chunks/NcAppContent.mjs
dt(_t);
var du = /* @__PURE__ */ Ct(/* @__PURE__ */ G({
	__name: "NcAppContentDetailsToggle",
	setup(e) {
		let t = xt();
		T(t, n), vt(() => {
			n(t.value);
		}), fr(() => {
			t.value && n(!1);
		});
		function n(e = !0) {
			let t = document.querySelector(".app-navigation .app-navigation-toggle");
			t && (t.style.display = e ? "none" : "", e === !0 && pn("toggle-navigation", { open: !1 }));
		}
		return (e, n) => (O(), q(W(J), {
			"aria-label": W(D)("Go back to the list"),
			class: R(["app-details-toggle", { "app-details-toggle--mobile": W(t) }]),
			title: W(D)("Go back to the list"),
			variant: "tertiary"
		}, {
			icon: X(() => [V(W(vn), {
				directional: "",
				path: W(b)
			}, null, 8, ["path"])]),
			_: 1
		}, 8, [
			"aria-label",
			"class",
			"title"
		]));
	}
}), [["__scopeId", "data-v-a28923a1"]]), fu = {
	key: 0,
	class: "hidden-visually"
}, pu = { class: "app-content-wrapper__list" }, mu = {
	key: 1,
	class: "app-content-wrapper"
}, hu = le("nextcloud").persist().build(), gu = Sr().theming?.name ?? "Nextcloud", _u = /* @__PURE__ */ Ct(/* @__PURE__ */ G({
	__name: "NcAppContent",
	props: /* @__PURE__ */ tr({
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
	emits: /* @__PURE__ */ tr(["resizeList", "update:showDetails"], ["update:showDetails"]),
	setup(e, { emit: n }) {
		let r = ue(e, "showDetails"), a = n, s = lu(), c = uu(), l = xt(), u = o(), d = mr(() => e.disableSwipe ? void 0 : u.value, { onSwipeEnd(e, t) {
			Math.abs(d.lengthX.value) > 70 && (d.coordsStart.x < 150 && t === "right" ? pn("toggle-navigation", { open: !0 }) : d.coordsStart.x < 450 && t === "left" && pn("toggle-navigation", { open: !1 }));
		} }), f = M(), p = t(() => e.paneConfigKey === "" ? `pane-list-size-${s}` : `pane-list-size-${e.paneConfigKey}`), m = t(() => ({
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
		})), h = t(() => f.value ? 100 - f.value : m.value.details.size), g = t(() => {
			let t = /* @__PURE__ */ new Set();
			if (e.pageTitle) for (let n of e.pageTitle.split(" - ")) t.add(n);
			else if (e.pageHeading) {
				for (let n of e.pageHeading.split(" - ")) t.add(n);
				t.size > 0 && t.add(c);
			} else return null;
			return t.add(gu), [...t.values()].join(" - ");
		});
		T(g, () => {
			g.value !== null && (document.title = g.value);
		}, { immediate: !0 }), T(() => e.paneConfigKey, v, { immediate: !0 }), vt(v);
		function _(e) {
			let t = Math.trunc(e.panes[0].size);
			hu.setItem(p.value, JSON.stringify(t)), f.value = t, a("resizeList", { size: t }), mn.debug("[NcAppContent] pane config", { listPaneSize: t });
		}
		function v() {
			let e = parseInt(hu.getItem(p.value) ?? "", 10);
			!isNaN(e) && e !== f.value && (mn.debug("[NcAppContent] pane config", { listPaneSize: e }), f.value = e);
		}
		return (t, n) => (O(), U("main", {
			id: "app-content-vue",
			class: R(["app-content no-snapper", { "app-content--has-list": !!t.$slots.list }])
		}, [
			e.pageHeading ? (O(), U("h1", fu, K(e.pageHeading), 1)) : B("", !0),
			t.$slots.list ? (O(), U(P, { key: 1 }, [W(l) || e.layout === "no-split" ? (O(), U("div", {
				key: 0,
				class: R(["app-content-wrapper app-content-wrapper--no-split", {
					"app-content-wrapper--show-details": r.value,
					"app-content-wrapper--show-list": !r.value,
					"app-content-wrapper--mobile": W(l)
				}])
			}, [
				r.value ? (O(), q(du, {
					key: 0,
					onClick: n[0] ||= j((e) => r.value = !1, ["stop", "prevent"])
				})) : B("", !0),
				i(L("div", pu, [Te(t.$slots, "list", {}, void 0, !0)], 512), [[C, !r.value]]),
				r.value ? Te(t.$slots, "default", {}, void 0, !0, 1) : B("", !0)
			], 2)) : e.layout === "vertical-split" || e.layout === "horizontal-split" ? (O(), U("div", mu, [V(W(au), {
				horizontal: e.layout === "horizontal-split",
				class: R(["default-theme", {
					"splitpanes--horizontal": e.layout === "horizontal-split",
					"splitpanes--vertical": e.layout === "vertical-split"
				}]),
				rtl: W(fe),
				onResized: _
			}, {
				default: X(() => [V(W(ou), {
					class: "splitpanes__pane-list",
					size: f.value || m.value.list.size,
					minSize: m.value.list.min,
					maxSize: m.value.list.max
				}, {
					default: X(() => [Te(t.$slots, "list", {}, void 0, !0)]),
					_: 3
				}, 8, [
					"size",
					"minSize",
					"maxSize"
				]), V(W(ou), {
					class: "splitpanes__pane-details",
					size: h.value,
					minSize: m.value.details.min,
					maxSize: m.value.details.max
				}, {
					default: X(() => [Te(t.$slots, "default", {}, void 0, !0)]),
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
			])])) : B("", !0)], 64)) : B("", !0),
			t.$slots.list ? B("", !0) : Te(t.$slots, "default", {}, void 0, !0, 2)
		], 2));
	}
}), [["__scopeId", "data-v-5de09463"]]), Z = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, vu = {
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
}, yu = ["aria-hidden", "aria-label"], bu = [
	"fill",
	"width",
	"height"
], xu = { key: 0 }, Su = /*#__PURE__*/ Z(vu, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-document-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", xu, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M13,9H18.5L13,3.5V9M6,2H14L20,8V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V4C4,2.89 4.89,2 6,2M15,18V16H6V18H15M18,14V12H6V14H18Z" }, null, -1)], 8, bu))], 16, yu);
}]]), Cu = {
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
}, wu = ["aria-hidden", "aria-label"], Tu = [
	"fill",
	"width",
	"height"
], Eu = { key: 0 }, ed = /*#__PURE__*/ Z(Cu, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-document-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", Eu, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M6,2A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2H6M6,4H13V9H18V20H6V4M8,12V14H16V12H8M8,16V18H13V16H8Z" }, null, -1)], 8, Tu))], 16, wu);
}]]), td = {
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
}, nd = ["aria-hidden", "aria-label"], rd = [
	"fill",
	"width",
	"height"
], id = { key: 0 }, ad = /*#__PURE__*/ Z(td, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon account-group-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", id, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z" }, null, -1)], 8, rd))], 16, nd);
}]]), od = {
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
}, sd = ["aria-hidden", "aria-label"], cd = [
	"fill",
	"width",
	"height"
], ld = { key: 0 }, ud = /*#__PURE__*/ Z(od, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon package-variant-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", ld, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M2,10.96C1.5,10.68 1.35,10.07 1.63,9.59L3.13,7C3.24,6.8 3.41,6.66 3.6,6.58L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.66,6.72 20.82,6.88 20.91,7.08L22.36,9.6C22.64,10.08 22.47,10.69 22,10.96L21,11.54V16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V10.96C2.7,11.13 2.32,11.14 2,10.96M12,4.15V4.15L12,10.85V10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V12.69L14,15.59C13.67,15.77 13.3,15.76 13,15.6V19.29L19,15.91M13.85,13.36L20.13,9.73L19.55,8.72L13.27,12.35L13.85,13.36Z" }, null, -1)], 8, cd))], 16, sd);
}]]), dd = {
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
}, fd = ["aria-hidden", "aria-label"], pd = [
	"fill",
	"width",
	"height"
], md = { key: 0 }, hd = /*#__PURE__*/ Z(dd, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon text-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", md, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M14,17H7V15H14M17,13H7V11H17M17,9H7V7H17M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, pd))], 16, fd);
}]]), gd = {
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
}, _d = ["aria-hidden", "aria-label"], vd = [
	"fill",
	"width",
	"height"
], yd = { key: 0 }, bd = /*#__PURE__*/ Z(gd, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon bullhorn-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", yd, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,8H4A2,2 0 0,0 2,10V14A2,2 0 0,0 4,16H5V20A1,1 0 0,0 6,21H8A1,1 0 0,0 9,20V16H12L17,20V4L12,8M15,15.6L13,14H4V10H13L15,8.4V15.6M21.5,12C21.5,13.71 20.54,15.26 19,16V8C20.53,8.75 21.5,10.3 21.5,12Z" }, null, -1)], 8, vd))], 16, _d);
}]]), xd = {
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
}, Sd = ["aria-hidden", "aria-label"], Cd = [
	"fill",
	"width",
	"height"
], wd = { key: 0 }, Td = /*#__PURE__*/ Z(xd, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chart-bar-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", wd, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z" }, null, -1)], 8, Cd))], 16, Sd);
}]]), Ed = {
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
}, ef = ["aria-hidden", "aria-label"], tf = [
	"fill",
	"width",
	"height"
], nf = { key: 0 }, rf = /*#__PURE__*/ Z(Ed, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-check-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", nf, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M23.5 17L18.5 22L15 18.5L16.5 17L18.5 19L22 15.5L23.5 17M13.09 20H6V4H13V9H18V13.09C18.33 13.04 18.66 13 19 13S19.67 13.04 20 13.09V8L14 2H6C4.89 2 4 2.9 4 4V20C4 21.11 4.89 22 6 22H13.81C13.46 21.39 13.21 20.72 13.09 20Z" }, null, -1)], 8, tf))], 16, ef);
}]]), af = {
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
}, of = ["aria-hidden", "aria-label"], sf = [
	"fill",
	"width",
	"height"
], cf = { key: 0 }, lf = /*#__PURE__*/ Z(af, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon cog-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", cf, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" }, null, -1)], 8, sf))], 16, of);
}]]), uf = {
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
}, df = ["aria-hidden", "aria-label"], ff = [
	"fill",
	"width",
	"height"
], pf = { key: 0 }, mf = /*#__PURE__*/ Z(uf, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon shield-account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", pf, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,5A3,3 0 0,1 15,8A3,3 0 0,1 12,11A3,3 0 0,1 9,8A3,3 0 0,1 12,5M17.13,17C15.92,18.85 14.11,20.24 12,20.92C9.89,20.24 8.08,18.85 6.87,17C6.53,16.5 6.24,16 6,15.47C6,13.82 8.71,12.47 12,12.47C15.29,12.47 18,13.79 18,15.47C17.76,16 17.47,16.5 17.13,17Z" }, null, -1)], 8, ff))], 16, df);
}]]), hf = {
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
}, gf = ["aria-hidden", "aria-label"], _f = [
	"fill",
	"width",
	"height"
], vf = { key: 0 }, yf = /*#__PURE__*/ Z(hf, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon history-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", vf, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3" }, null, -1)], 8, _f))], 16, gf);
}]]), bf = {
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
}, xf = ["aria-hidden", "aria-label"], Sf = [
	"fill",
	"width",
	"height"
], Cf = { key: 0 }, wf = /*#__PURE__*/ Z(bf, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon alert-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", Cf, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z" }, null, -1)], 8, Sf))], 16, xf);
}]]), Tf = {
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
}, Ef = ["aria-hidden", "aria-label"], ep = [
	"fill",
	"width",
	"height"
], tp = { key: 0 }, np = /*#__PURE__*/ Z(Tf, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon lock-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", tp, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z" }, null, -1)], 8, ep))], 16, Ef);
}]]), rp = {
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
}, ip = ["aria-hidden", "aria-label"], ap = [
	"fill",
	"width",
	"height"
], op = { key: 0 }, sp = /*#__PURE__*/ Z(rp, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon bank-transfer-in-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", op, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M2,15V12H5V10L9,13.5L5,17V15H2M22,8.7V10H10V8.7L16,5L22,8.7M10,17H22V19H10V17M15,11H17V16H15V11M11,11H13V16H11V11M19,11H21V16H19V11Z" }, null, -1)], 8, ap))], 16, ip);
}]]), cp = {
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
}, lp = ["aria-hidden", "aria-label"], up = [
	"fill",
	"width",
	"height"
], dp = { key: 0 }, fp = /*#__PURE__*/ Z(cp, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon clipboard-text-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", dp, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M19,3H14.82C14.25,1.44 12.53,0.64 11,1.2C10.14,1.5 9.5,2.16 9.18,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M12,3A1,1 0 0,1 13,4A1,1 0 0,1 12,5A1,1 0 0,1 11,4A1,1 0 0,1 12,3M7,7H17V5H19V19H5V5H7V7M17,11H7V9H17V11M15,15H7V13H15V15Z" }, null, -1)], 8, up))], 16, lp);
}]]), pp = {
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
}, mp = ["aria-hidden", "aria-label"], hp = [
	"fill",
	"width",
	"height"
], gp = { key: 0 }, _p = /*#__PURE__*/ Z(pp, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon calendar-clock-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", gp, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M6 1V3H5C3.89 3 3 3.89 3 5V19C3 20.1 3.89 21 5 21H11.1C12.36 22.24 14.09 23 16 23C19.87 23 23 19.87 23 16C23 14.09 22.24 12.36 21 11.1V5C21 3.9 20.11 3 19 3H18V1H16V3H8V1M5 5H19V7H5M5 9H19V9.67C18.09 9.24 17.07 9 16 9C12.13 9 9 12.13 9 16C9 17.07 9.24 18.09 9.67 19H5M16 11.15C18.68 11.15 20.85 13.32 20.85 16C20.85 18.68 18.68 20.85 16 20.85C13.32 20.85 11.15 18.68 11.15 16C11.15 13.32 13.32 11.15 16 11.15M15 13V16.69L18.19 18.53L18.94 17.23L16.5 15.82V13Z" }, null, -1)], 8, hp))], 16, mp);
}]]), vp = { name: "NcActionSeparator" }, yp = {
	class: "action action-separator action--disabled",
	role: "separator"
}, bp = /* @__PURE__ */ Ct(vp, [["render", function(e, t, n, r, i, a) {
	return O(), U("li", yp);
}], ["__scopeId", "data-v-3e2324b7"]]);
// src/api/client.ts
function xp(e) {
	return xe(`/apps/rechnungswerk/api/v1${e}`);
}
function Sp(e) {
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
async function Cp(e) {
	try {
		let { data: t } = await gr.get(xp(e));
		return t;
	} catch (e) {
		throw Sp(e);
	}
}
async function wp(e, t, n) {
	try {
		let { data: r } = n === void 0 ? await gr.post(xp(e), t) : await gr.post(xp(e), t, n);
		return r;
	} catch (e) {
		throw Sp(e);
	}
}
async function Tp(e, t) {
	try {
		let { data: n } = await gr.patch(xp(e), t);
		return n;
	} catch (e) {
		throw Sp(e);
	}
}
async function Ep(e, t) {
	try {
		let { data: n } = await gr.put(xp(e), t);
		return n;
	} catch (e) {
		throw Sp(e);
	}
}
async function em(e) {
	try {
		let { data: t } = await gr.delete(xp(e));
		return t;
	} catch (e) {
		throw Sp(e);
	}
}
async function tm(e, t, n) {
	try {
		let r = new FormData();
		r.append("file", t);
		let { data: i } = await gr.post(xp(e), r, { onUploadProgress: (e) => {
			n !== void 0 && e.total !== void 0 && e.total > 0 && n(Math.round(e.loaded / e.total * 100));
		} });
		return i;
	} catch (e) {
		throw Sp(e);
	}
}
// src/company.ts
var nm = "rechnungswerk.company", rm = [
	"#00679e",
	"#7a4b12",
	"#2d6a4f",
	"#7b2d8b",
	"#9b2226",
	"#3d405b"
], im = M([]), am = M(null), om = M(0), sm = t(() => im.value.length > 1), cm = t(() => im.value.find((e) => e.id === am.value) ?? null), lm = (e) => im.value.some((t) => t.id === e);
function um(e) {
	am.value = e;
	try {
		localStorage.setItem(nm, String(e));
	} catch {}
}
async function dm() {
	im.value = await Cp("/companies"), am.value = [am.value, function() {
		try {
			return Number(localStorage.getItem(nm)) || null;
		} catch {
			return null;
		}
	}()].find(lm) ?? im.value[0]?.id ?? null;
}
function fm(e) {
	lm(e) && e !== am.value && (um(e), om.value++);
}
function pm(e) {
	return !lm(e) || e === am.value ? !1 : (um(e), !0);
}
function mm(e) {
	return sm.value ? `${e}${e.includes("?") ? "&" : "?"}companyId=${am.value}` : e;
}
function hm(e) {
	return sm.value ? {
		...e,
		companyId: am.value
	} : e;
}
async function gm(e) {
	let t = am.value, n = await Cp(mm(e));
	return t === am.value ? n : gm(e);
}
var _m = (e) => wp("/companies", { data: { name: e } }), vm = (e, t) => Ep(`/companies/${e}/archive`, { archived: t });
function ym(e) {
	return e.split(/\s+/).filter((e) => /^[\p{L}\p{N}]/u.test(e) && !/^(gmbh|ag|kg|ug|ohg|gbr|mbh|co\.?|e\.?k\.?|e\.?v\.?)$/i.test(e)).slice(0, 2).map((e) => [...e][0].toUpperCase()).join("") || "?";
}
function bm(e) {
	return rm[Math.max(0, im.value.findIndex((t) => t.id === e)) % rm.length];
}
var xm = null, Sm = (e) => {
	xm = e;
}, Cm = (e) => {
	xm === e && (xm = null);
}, wm = () => xm?.() ?? !1, Tm = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "CompanyDot",
	props: {
		company: {},
		menu: { type: Boolean }
	},
	setup(e) {
		return (t, n) => (O(), U("span", {
			class: R(["rw-company-dot", { "rw-company-dot--menu": e.menu }]),
			style: Tn({ background: W(bm)(e.company.id) }),
			"aria-hidden": "true"
		}, K(W(ym)(e.company.name)), 7));
	}
}), [["__scopeId", "data-v-2c1178b2"]]), Em = { class: "confirm-dialog app-rechnungswerk" }, eh = { class: "confirm-dialog__message" }, th = /*#__PURE__*/ Z(/* @__PURE__ */ G({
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
		return (t, n) => (O(), q(W(ft), {
			open: e.open,
			name: e.name,
			"onUpdate:open": r
		}, {
			actions: X(() => [V(W(J), {
				variant: "secondary",
				onClick: n[0] ||= (e) => t.$emit("close")
			}, {
				default: X(() => [F(K(e.cancelLabel || W(S)("rechnungswerk", "Abbrechen")), 1)]),
				_: 1
			}), V(W(J), {
				variant: e.destructive ? "error" : "primary",
				onClick: n[1] ||= (e) => t.$emit("confirm")
			}, {
				default: X(() => [F(K(e.confirmLabel || W(S)("rechnungswerk", "Bestätigen")), 1)]),
				_: 1
			}, 8, ["variant"])]),
			default: X(() => [L("div", Em, [L("p", eh, K(e.message), 1), Te(t.$slots, "default", {}, void 0, !0)])]),
			_: 3
		}, 8, ["open", "name"]));
	}
}), [["__scopeId", "data-v-c1531801"]]), nh = {
	key: 0,
	class: "rw-company-switcher"
}, rh = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "CompanySwitcher",
	props: { isAdmin: { type: Boolean } },
	setup(e) {
		let n = {
			"invoice-detail": "invoices",
			"quote-detail": "quotes",
			"order-detail": "orders",
			"order-edit": "orders",
			"recurring-detail": "recurring"
		}, r = _s(), i = gs(), a = M(null), o = t(() => [...im.value].sort((e, t) => Number(e.archived) - Number(t.archived))), s = (e) => e.name || S("rechnungswerk", "Firma ohne Namen");
		function c(e) {
			if (e.id === cm.value?.id) return;
			let t = r.query.fromInvoiceId ? "recurring" : r.query.invoice ? "invoices" : n[String(r.name)];
			t === void 0 ? wm() ? a.value = e : fm(e.id) : i.push({
				name: t,
				query: { company: String(e.id) }
			});
		}
		function l() {
			a.value !== null && pm(a.value.id), a.value = null;
		}
		return (t, n) => W(sm) && W(cm) ? (O(), U("div", nh, [V(W(f), {
			class: "rw-company-switcher__menu",
			forceMenu: !0,
			menuName: s(W(cm)),
			"aria-label": W(S)("rechnungswerk", "Firma wechseln, aktuell {name}", { name: s(W(cm)) }, void 0, { escape: !1 }),
			variant: "secondary"
		}, {
			icon: X(() => [V(Tm, { company: W(cm) }, null, 8, ["company"])]),
			default: X(() => [
				(O(!0), U(P, null, Y(o.value, (e) => (O(), q(W(me), {
					key: e.id,
					type: "radio",
					modelValue: e.id === W(cm).id,
					closeAfterClick: !0,
					onClick: (t) => c(e)
				}, {
					icon: X(() => [V(Tm, {
						company: e,
						menu: ""
					}, null, 8, ["company"])]),
					default: X(() => [F(" " + K(e.archived ? W(S)("rechnungswerk", "{name} (archiviert)", { name: s(e) }, void 0, { escape: !1 }) : s(e)), 1)]),
					_: 2
				}, 1032, ["modelValue", "onClick"]))), 128)),
				e.isAdmin ? (O(), q(W(bp), { key: 0 })) : B("", !0),
				e.isAdmin ? (O(), q(W(me), {
					key: 1,
					closeAfterClick: !0,
					onClick: n[0] ||= (e) => W(i).push({
						name: "settings",
						query: { section: "firmen" }
					})
				}, {
					icon: X(() => [V(lf, { size: 20 })]),
					default: X(() => [F(" " + K(W(S)("rechnungswerk", "Firmen verwalten")), 1)]),
					_: 1
				})) : B("", !0)
			]),
			_: 1
		}, 8, ["menuName", "aria-label"]), V(th, {
			open: a.value !== null,
			name: W(S)("rechnungswerk", "Firma wechseln?"),
			message: W(S)("rechnungswerk", "Der Entwurf wird dann ein Beleg von „{name}“, mit Briefkopf, Bankverbindung und Nummer dieser Firma.", { name: a.value ? s(a.value) : "" }, void 0, { escape: !1 }),
			confirmLabel: W(S)("rechnungswerk", "Wechseln"),
			onClose: n[1] ||= (e) => a.value = null,
			onConfirm: l
		}, null, 8, [
			"open",
			"name",
			"message",
			"confirmLabel"
		])])) : B("", !0);
	}
}), [["__scopeId", "data-v-0aae4752"]]), ih = {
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
}, ah = ["aria-hidden", "aria-label"], oh = [
	"fill",
	"width",
	"height"
], sh = { key: 0 }, ch = /*#__PURE__*/ Z(ih, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon counter-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", sh, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M4,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M4,6V18H11V6H4M20,18V6H18.76C19,6.54 18.95,7.07 18.95,7.13C18.88,7.8 18.41,8.5 18.24,8.75L15.91,11.3L19.23,11.28L19.24,12.5L14.04,12.47L14,11.47C14,11.47 17.05,8.24 17.2,7.95C17.34,7.67 17.91,6 16.5,6C15.27,6.05 15.41,7.3 15.41,7.3L13.87,7.31C13.87,7.31 13.88,6.65 14.25,6H13V18H15.58L15.57,17.14L16.54,17.13C16.54,17.13 17.45,16.97 17.46,16.08C17.5,15.08 16.65,15.08 16.5,15.08C16.37,15.08 15.43,15.13 15.43,15.95H13.91C13.91,15.95 13.95,13.89 16.5,13.89C19.1,13.89 18.96,15.91 18.96,15.91C18.96,15.91 19,17.16 17.85,17.63L18.37,18H20M8.92,16H7.42V10.2L5.62,10.76V9.53L8.76,8.41H8.92V16Z" }, null, -1)], 8, oh))], 16, ah);
}]]), lh = {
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
}, uh = ["aria-hidden", "aria-label"], dh = [
	"fill",
	"width",
	"height"
], fh = { key: 0 }, ph = /*#__PURE__*/ Z(lh, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon email-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", fh, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, dh))], 16, uh);
}]]), mh = {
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
}, hh = ["aria-hidden", "aria-label"], gh = [
	"fill",
	"width",
	"height"
], _h = { key: 0 }, vh = /*#__PURE__*/ Z(mh, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon folder-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", _h, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6H12L10,4Z" }, null, -1)], 8, gh))], 16, hh);
}]]), yh = {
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
}, bh = ["aria-hidden", "aria-label"], xh = [
	"fill",
	"width",
	"height"
], Sh = { key: 0 }, Ch = /*#__PURE__*/ Z(yh, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon magnify-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", Sh, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z" }, null, -1)], 8, xh))], 16, bh);
}]]), wh = {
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
}, Th = ["aria-hidden", "aria-label"], Eh = [
	"fill",
	"width",
	"height"
], eg = { key: 0 }, tg = /*#__PURE__*/ Z(wh, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon star-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", eg, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" }, null, -1)], 8, Eh))], 16, Th);
}]]), ng = {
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
}, rg = ["aria-hidden", "aria-label"], ig = [
	"fill",
	"width",
	"height"
], ag = { key: 0 }, og = /*#__PURE__*/ Z(ng, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon translate-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", ag, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12.87,15.07L10.33,12.56L10.36,12.53C12.1,10.59 13.34,8.36 14.07,6H17V4H10V2H8V4H1V6H12.17C11.5,7.92 10.44,9.75 9,11.35C8.07,10.32 7.3,9.19 6.69,8H4.69C5.42,9.63 6.42,11.17 7.67,12.56L2.58,17.58L4,19L9,14L12.11,17.11L12.87,15.07M18.5,10H16.5L12,22H14L15.12,19H19.87L21,22H23L18.5,10M15.88,17L17.5,12.67L19.12,17H15.88Z" }, null, -1)], 8, ig))], 16, rg);
}]]), sg = () => Cp("/whatsnew"), cg = () => Cp("/whatsnew/all"), lg = () => wp("/whatsnew/seen", {});
// src/utils/modalEsc.ts
function ug(e, t) {
	e.target?.closest?.(".v-select.vs--open") || t();
}
// src/werkplusLinks.ts
function dg() {
	return a("rechnungswerk", "werkplusLinks", {
		buy: "",
		features: "",
		trial: "",
		source: ""
	});
}
// src/components/WhatsNewDialog.vue?vue&type=script&setup=true&lang.ts
var fg = { class: "whatsnew" }, pg = {
	key: 0,
	class: "whatsnew__empty"
}, mg = { class: "whatsnew__version" }, hg = { class: "whatsnew__icon" }, gg = { class: "whatsnew__body" }, _g = { class: "whatsnew__entry-title" }, vg = {
	key: 0,
	class: "whatsnew__badge"
}, yg = { class: "whatsnew__entry-text" }, bg = {
	key: 0,
	class: "whatsnew__where"
}, xg = { key: 0 }, Sg = ["href"], Cg = { class: "actions" }, wg = "whatsnew-title", Tg = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "WhatsNewDialog",
	setup(e, { expose: t }) {
		let n = dg(), r = {
			"account-group": ad,
			"chart-bar": Td,
			cog: lf,
			counter: ch,
			email: ph,
			"file-document": Su,
			folder: vh,
			magnify: Ch,
			star: tg,
			translate: og
		}, i = M(!1), a = M([]), o = M(!1), s = S("rechnungswerk", "Was ist neu in RechnungsWerk");
		vt(async () => {
			try {
				let e = await sg();
				e.entries.length > 0 && (a.value = [{
					version: e.version,
					entries: e.entries
				}], o.value = !1, i.value = !0);
			} catch {}
		});
		async function c() {
			if (i.value = !1, !o.value) try {
				await lg();
			} catch {}
		}
		return t({ openArchive: async function() {
			try {
				let e = await cg();
				if (i.value && !o.value) return;
				a.value = e.versions, o.value = !0, i.value = !0;
			} catch {}
		} }), (e, t) => i.value ? (O(), q(W(dr), {
			key: 0,
			labelId: wg,
			onKeydown: t[0] ||= ut((e) => W(ug)(e, c), ["esc"]),
			onClose: c
		}, {
			default: X(() => [L("div", fg, [
				L("h2", { id: wg }, K(W(s)), 1),
				o.value && a.value.length === 0 ? (O(), U("p", pg, K(W(S)("rechnungswerk", "Noch keine Neuerungen.")), 1)) : B("", !0),
				(O(!0), U(P, null, Y(a.value, (e) => (O(), U("div", {
					key: e.version,
					class: "whatsnew__group"
				}, [L("p", mg, K(W(S)("rechnungswerk", "Version {version}", { version: e.version })), 1), (O(!0), U(P, null, Y(e.entries, (t, i) => (O(), U("div", {
					key: e.version + "-" + i,
					class: "whatsnew__entry"
				}, [L("div", hg, [(O(), q(pe(function(e) {
					return r[e] ?? tg;
				}(t.icon)), { size: 22 }))]), L("div", gg, [
					L("h3", _g, [F(K(t.title) + " ", 1), t.plus ? (O(), U("span", vg, "WerkPlus")) : B("", !0)]),
					L("p", yg, K(t.text), 1),
					t.where ? (O(), U("p", bg, [
						F(K(W(S)("rechnungswerk", "Zu finden unter")) + " ", 1),
						L("b", null, K(t.where), 1),
						t.adminOnly ? (O(), U("span", xg, K(" " + W(S)("rechnungswerk", "(nur für Administratoren)")), 1)) : B("", !0)
					])) : B("", !0),
					t.plus ? (O(), U("a", {
						key: 1,
						class: "whatsnew__link",
						href: W(n).features,
						target: "_blank",
						rel: "noreferrer noopener"
					}, K(W(S)("rechnungswerk", "Mehr zu WerkPlus")), 9, Sg)) : B("", !0)
				])]))), 128))]))), 128)),
				L("div", Cg, [V(W(J), {
					variant: "primary",
					onClick: c
				}, {
					default: X(() => [F(K(o.value ? W(S)("rechnungswerk", "Schließen") : W(S)("rechnungswerk", "Alles klar")), 1)]),
					_: 1
				})])
			])]),
			_: 1
		})) : B("", !0);
	}
}), [["__scopeId", "data-v-20e2cd4c"]]), Eg = {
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
}, e_ = ["aria-hidden", "aria-label"], t_ = [
	"fill",
	"width",
	"height"
], n_ = { key: 0 }, r_ = /*#__PURE__*/ Z(Eg, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon source-repository-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", n_, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12.75,13.5C15.5,13.5 16.24,11.47 16.43,10.4C17.34,10.11 18,9.26 18,8.25C18,7 17,6 15.75,6C14.5,6 13.5,7 13.5,8.25C13.5,9.19 14.07,10 14.89,10.33C14.67,11 14,12 12,12C10.62,12 9.66,12.35 9,12.84V8.87C9.87,8.56 10.5,7.73 10.5,6.75C10.5,5.5 9.5,4.5 8.25,4.5C7,4.5 6,5.5 6,6.75C6,7.73 6.63,8.56 7.5,8.87V15.13C6.63,15.44 6,16.27 6,17.25C6,18.5 7,19.5 8.25,19.5C9.5,19.5 10.5,18.5 10.5,17.25C10.5,16.32 9.94,15.5 9.13,15.18C9.41,14.5 10.23,13.5 12.75,13.5M8.25,16.5A0.75,0.75 0 0,1 9,17.25A0.75,0.75 0 0,1 8.25,18A0.75,0.75 0 0,1 7.5,17.25A0.75,0.75 0 0,1 8.25,16.5M8.25,6A0.75,0.75 0 0,1 9,6.75A0.75,0.75 0 0,1 8.25,7.5A0.75,0.75 0 0,1 7.5,6.75A0.75,0.75 0 0,1 8.25,6M15.75,7.5A0.75,0.75 0 0,1 16.5,8.25A0.75,0.75 0 0,1 15.75,9A0.75,0.75 0 0,1 15,8.25A0.75,0.75 0 0,1 15.75,7.5Z" }, null, -1)], 8, t_))], 16, e_);
}]]), i_ = /* @__PURE__ */ G({
	__name: "SourceCodeLink",
	setup(e) {
		let t = dg().source, n = M(null);
		return vt(() => {
			n.value?.$el?.querySelector("a")?.setAttribute("rel", "noopener noreferrer");
		}), (e, r) => W(t) ? (O(), q(W(iu), {
			key: 0,
			ref_key: "item",
			ref: n,
			name: W(S)("rechnungswerk", "Quellcode (AGPL)"),
			href: W(t)
		}, {
			icon: X(() => [V(r_, { size: 20 })]),
			_: 1
		}, 8, ["name", "href"])) : B("", !0);
	}
});
// node_modules/@nextcloud/vue/dist/functions/dialog/index.mjs
function a_(e, t = {}, n = {}) {
	let { container: r } = n;
	"container" in t && typeof t.container == "string" && (r ??= t.container);
	let i = (typeof r == "string" && document.querySelector(r) || document.body).appendChild(document.createElement("div"));
	return new Promise((n, r) => {
		let a = tt(e, {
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
var o_ = ["role"], s_ = { class: "notecard__content" }, c_ = {
	key: 0,
	class: "notecard__heading"
}, l_ = { class: "notecard__text" }, u_ = {
	key: 0,
	class: "notecard__actions"
}, Q = /* @__PURE__ */ Ct(/* @__PURE__ */ G({
	__name: "NcNoteCard",
	props: {
		heading: { default: void 0 },
		showAlert: { type: Boolean },
		text: { default: void 0 },
		type: { default: "warning" }
	},
	setup(e) {
		let n = e, i = he(), a = t(() => n.showAlert || n.type === "error"), o = t(() => {
			switch (n.type) {
				case "error": return r;
				case "success": return at;
				case "info": return re;
				case "neutral": return lt;
				default: return xr;
			}
		});
		return (t, n) => (O(), U("div", {
			class: R(["notecard", {
				[`notecard--${e.type}`]: e.type,
				"notecard--legacy": W(tn),
				"notecard--with-actions": i.actions
			}]),
			role: a.value ? "alert" : "note"
		}, [
			Te(t.$slots, "icon", {}, () => [V(W(vn), {
				path: o.value,
				class: R(["notecard__icon", { "notecard__icon--heading": e.heading }]),
				inline: ""
			}, null, 8, ["path", "class"])], !0),
			L("div", s_, [e.heading ? (O(), U("p", c_, K(e.heading), 1)) : B("", !0), Te(t.$slots, "default", {}, () => [L("p", l_, K(e.text), 1)], !0)]),
			i.actions ? (O(), U("div", u_, [Te(t.$slots, "actions", {}, void 0, !0)])) : B("", !0)
		], 10, o_));
	}
}), [["__scopeId", "data-v-c0e644a0"]]), d_ = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-move\" viewBox=\"0 0 24 24\"><path d=\"M14,18V15H10V11H14V8L19,13M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z\" /></svg>", f_ = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-multiple\" viewBox=\"0 0 24 24\"><path d=\"M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z\" /></svg>", p_ = class extends Error {}, m_ = class {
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
		let { default: e } = await import("./FilePicker-qWi4RBGN-CDxmW4cB.chunk.mjs"), t = await a_(e, {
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
		if (!Array.isArray(t) || t.length === 0) throw new p_("FilePicker: No nodes selected");
		return t;
	}
	async pick() {
		let e = await this.pickNodes();
		return this.multiSelect ? e.map((e) => e.path) : e[0]?.path ?? "/";
	}
}, h_ = class {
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
		return typeof this.buttons == "function" && (I.warn("FilePicker buttons were set to factory, now overwritten with button object."), this.buttons = []), this.buttons.push(e), this;
	}
	setButtonFactory(e) {
		return this.buttons = e, this;
	}
	setType(e) {
		return this.buttons = (t, n) => {
			let r = [], i = t[0]?.displayname || wn(n);
			if (e === 1) {
				let e = nn("Choose");
				t.length === 1 ? e = nn("Choose {file}", { file: i }) : this.multiSelect && (e = Et("Choose %n file", "Choose %n files", t.length)), r.push({
					callback: () => {},
					label: e,
					variant: "primary"
				});
			}
			return (e === 4 || e === 3) && r.push({
				callback: () => {},
				label: i ? nn("Copy to {target}", { target: i }) : nn("Copy"),
				icon: f_,
				variant: e === 3 ? "primary" : "secondary"
			}), (e === 4 || e === 2) && r.push({
				callback: () => {},
				label: i ? nn("Move to {target}", { target: i }) : nn("Move"),
				icon: d_,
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
		return new m_(this.title, this.multiSelect, this.mimeTypeFilter, this.directoriesAllowed, this.noMenu, this.buttons, this.path, this.filter, this.canPick, this.container, this.disabledNavigation);
	}
};
function g_(e) {
	return new h_(e);
}
// src/utils/passwordConfirmation.ts
var __ = class extends Error {
	constructor() {
		super(S("rechnungswerk", "Die Passwortbestätigung wurde abgebrochen.")), this.name = "PasswordConfirmationCancelled";
	}
};
async function v_() {
	let e = globalThis.OC?.PasswordConfirmation;
	e?.requirePasswordConfirmation !== void 0 && await new Promise((t, n) => {
		e.requirePasswordConfirmation(t, {}, () => n(new __()));
	});
}
// src/api/mcpKeys.ts
var y_ = xe("/apps/rechnungswerk/api/v1/mcp/keys"), b_ = {
	async list() {
		return (await gr.get(y_)).data;
	},
	async create(e, t) {
		return await v_(), (await gr.post(y_, {
			name: e,
			readOnly: t
		})).data;
	},
	async revoke(e) {
		await gr.delete(`${y_}/${e}`);
	}
};
// src/utils/mcpUi.ts
async function x_(e) {
	try {
		await navigator.clipboard.writeText(e), yn(S("rechnungswerk", "In die Zwischenablage kopiert"));
	} catch {
		er(S("rechnungswerk", "Kopieren nicht möglich, bitte manuell markieren"));
	}
}
function S_(e) {
	return e == null ? "" : (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString(ge(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
	});
}
// src/components/WerkPlusUnlockLink.vue?vue&type=script&setup=true&lang.ts
var C_ = ["href"], w_ = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "WerkPlusUnlockLink",
	setup(e) {
		let t = dg().buy;
		return (e, n) => W(t) ? (O(), U("a", {
			key: 0,
			class: "rw-werkplus-unlock",
			href: W(t),
			target: "_blank",
			rel: "noopener noreferrer"
		}, K(W(S)("rechnungswerk", "Mit WerkPlus freischalten")), 9, C_)) : B("", !0);
	}
}), [["__scopeId", "data-v-08e4816d"]]), T_ = {
	key: 0,
	class: "mcp-keys"
}, E_ = {
	key: 0,
	class: "mcp-keys__hint"
}, e1 = { class: "mcp-keys__block" }, t1 = {
	class: "mcp-keys__label",
	for: "mcp-keys-url"
}, n1 = { class: "mcp-keys__row" }, r1 = { class: "mcp-keys__subheading" }, i1 = { class: "mcp-keys__row" }, a1 = { class: "mcp-keys__block" }, o1 = {
	class: "mcp-keys__label",
	for: "mcp-keys-name"
}, s1 = { class: "mcp-keys__hint" }, c1 = { class: "mcp-keys__subheading" }, l1 = {
	key: 0,
	class: "mcp-keys__hint"
}, u1 = {
	key: 1,
	class: "mcp-keys__scroll"
}, d1 = { class: "mcp-keys__table" }, f1 = { scope: "col" }, p1 = { scope: "col" }, m1 = { scope: "col" }, h1 = { scope: "col" }, g1 = { class: "hidden-visually" }, _1 = { scope: "row" }, v1 = { class: "mcp-keys__sub" }, y1 = { class: "mcp-keys__sub" }, b1 = {
	key: 0,
	class: "mcp-keys__expired"
}, x1 = { class: "mcp-keys__hint" }, S1 = { class: "mcp-keys__subheading" }, C1 = { class: "mcp-keys__hint" }, w1 = { class: "mcp-keys__code" }, T1 = { class: "mcp-keys__code" }, E1 = { class: "mcp-keys__hint" }, e0 = { key: 0 }, t0 = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "McpKeysSettings",
	props: { silent: { type: Boolean } },
	setup(e) {
		let n = e, r = M(null), i = M(!1), a = M(""), o = M(""), s = M(""), c = M(!1), l = M(""), u = M(null), d = t(() => r.value === null ? n.silent === !0 : !r.value.allowed && r.value.keys.length === 0), f = t(() => S("rechnungswerk", "DEIN_SCHLÜSSEL")), p = t(() => `claude mcp add --transport http rechnungswerk ${r.value?.url ?? ""} --header "Authorization: Bearer ${f.value}"`), m = t(() => JSON.stringify({ mcpServers: { rechnungswerk: {
			url: r.value?.url ?? "",
			headers: { Authorization: `Bearer ${f.value}` }
		} } }, null, 2));
		function h(e) {
			let t = e.response;
			return {
				status: t?.status,
				message: t?.data?.error ?? e.message
			};
		}
		async function g() {
			try {
				r.value = await b_.list();
			} catch {
				er(S("rechnungswerk", "Die Liste konnte nicht aktualisiert werden."));
			}
		}
		async function _() {
			if (!(i.value || s.value.trim() === "")) {
				i.value = !0, o.value = "";
				try {
					let e = await b_.create(s.value.trim(), c.value);
					l.value = e.token, s.value = "", c.value = !1, await g();
				} catch (e) {
					let { status: t, message: n } = h(e);
					e instanceof __ ? o.value = e.message : t !== void 0 && [
						400,
						402,
						403,
						409
					].includes(t) && n ? o.value = n : er(S("rechnungswerk", "Schlüssel konnte nicht erzeugt werden"));
				} finally {
					i.value = !1;
				}
			}
		}
		async function v() {
			let e = u.value;
			if (!(i.value || e === null)) {
				i.value = !0;
				try {
					await b_.revoke(e.id), u.value = null, await g();
				} catch {
					er(S("rechnungswerk", "Schlüssel konnte nicht widerrufen werden"));
				} finally {
					i.value = !1;
				}
			}
		}
		return vt(async function() {
			try {
				r.value = await b_.list();
			} catch (e) {
				let { status: t, message: n } = h(e);
				a.value = t === 403 && n ? n : S("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}), fr(() => {
			l.value = "";
		}), (t, n) => d.value ? B("", !0) : (O(), U("div", T_, [
			(r.value ? r.value.allowed : !e.silent) ? (O(), U("p", E_, K(W(S)("rechnungswerk", "Ein KI-Werkzeug wie Claude Code oder Cursor arbeitet mit deinem Schlüssel in deinem Namen. Es sieht und darf genau das, was du in RechnungsWerk siehst und darfst. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1)) : B("", !0),
			a.value && !e.silent ? (O(), q(W(Q), {
				key: 1,
				type: "error",
				text: a.value
			}, null, 8, ["text"])) : B("", !0),
			r.value && !r.value.allowed ? (O(), q(W(Q), {
				key: 2,
				type: "info",
				text: W(S)("rechnungswerk", "Du hast keinen Zugriff mehr auf RechnungsWerk. Deine Schlüssel funktionieren deshalb nicht, würden aber wieder gelten, sobald du den Zugriff zurückbekommst. Hier kannst du sie widerrufen.")
			}, null, 8, ["text"])) : B("", !0),
			r.value?.allowed ? (O(), U(P, { key: 3 }, [
				r.value.licensed ? r.value.enabled ? B("", !0) : (O(), q(W(Q), {
					key: 1,
					type: "info",
					text: W(S)("rechnungswerk", "Der KI-Zugriff ist noch nicht eingeschaltet. Bitte deine Administration, ihn in der Verwaltung freizugeben.")
				}, null, 8, ["text"])) : (O(), q(W(Q), {
					key: 0,
					type: "info"
				}, {
					default: X(() => [L("p", null, K(W(S)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von KI-Werkzeugen ab.")), 1), V(w_)]),
					_: 1
				})),
				L("div", e1, [L("label", t1, K(W(S)("rechnungswerk", "Server-Adresse")), 1), L("div", n1, [V(W(ln), {
					id: "mcp-keys-url",
					modelValue: r.value.url,
					labelOutside: !0,
					label: W(S)("rechnungswerk", "Server-Adresse"),
					readonly: ""
				}, null, 8, ["modelValue", "label"]), V(W(J), {
					disabled: r.value.url === "",
					onClick: n[0] ||= (e) => W(x_)(r.value.url)
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Kopieren")), 1)]),
					_: 1
				}, 8, ["disabled"])])]),
				L("h4", r1, K(W(S)("rechnungswerk", "Neuen Schlüssel erzeugen")), 1),
				l.value === "" ? B("", !0) : (O(), q(W(Q), {
					key: 2,
					type: "success"
				}, {
					default: X(() => [L("p", null, K(W(S)("rechnungswerk", "Kopiere den Schlüssel jetzt. Er wird nur dieses eine Mal angezeigt.")), 1), L("div", i1, [
						V(W(ln), {
							modelValue: l.value,
							labelOutside: !0,
							label: W(S)("rechnungswerk", "Neuer Schlüssel"),
							readonly: ""
						}, null, 8, ["modelValue", "label"]),
						V(W(J), { onClick: n[1] ||= (e) => W(x_)(l.value) }, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Kopieren")), 1)]),
							_: 1
						}),
						V(W(J), { onClick: n[2] ||= (e) => l.value = "" }, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Schließen")), 1)]),
							_: 1
						})
					])]),
					_: 1
				})),
				o.value ? (O(), q(W(Q), {
					key: 3,
					type: "error",
					text: o.value
				}, null, 8, ["text"])) : B("", !0),
				L("div", a1, [L("label", o1, K(W(S)("rechnungswerk", "Name des Schlüssels")), 1), V(W(ln), {
					id: "mcp-keys-name",
					modelValue: s.value,
					"onUpdate:modelValue": n[3] ||= (e) => s.value = e,
					class: "mcp-keys__name",
					labelOutside: !0,
					label: W(S)("rechnungswerk", "Name des Schlüssels"),
					placeholder: W(S)("rechnungswerk", "z. B. Claude Code auf dem Laptop"),
					maxlength: 64,
					disabled: i.value,
					onKeydown: ut(_, ["enter"])
				}, null, 8, [
					"modelValue",
					"label",
					"placeholder",
					"disabled"
				])]),
				V(W(ht), {
					modelValue: c.value,
					"onUpdate:modelValue": n[4] ||= (e) => c.value = e,
					type: "switch",
					disabled: i.value
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Nur lesen")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				L("p", s1, K(W(S)("rechnungswerk", "Das Werkzeug kann dann nichts ändern.")), 1),
				V(W(J), {
					variant: "primary",
					disabled: i.value || s.value.trim() === "",
					onClick: _
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Schlüssel erzeugen")), 1)]),
					_: 1
				}, 8, ["disabled"])
			], 64)) : B("", !0),
			r.value ? (O(), U(P, { key: 4 }, [L("h4", c1, K(W(S)("rechnungswerk", "Deine Schlüssel")), 1), r.value.keys.length === 0 && r.value.allowed ? (O(), U("p", l1, K(W(S)("rechnungswerk", "Du hast noch keinen Schlüssel.")), 1)) : r.value.keys.length > 0 ? (O(), U("div", u1, [L("table", d1, [L("thead", null, [L("tr", null, [
				L("th", f1, K(W(S)("rechnungswerk", "Name")), 1),
				L("th", p1, K(W(S)("rechnungswerk", "Läuft ab")), 1),
				L("th", m1, K(W(S)("rechnungswerk", "Zuletzt benutzt")), 1),
				L("th", h1, [L("span", g1, K(W(S)("rechnungswerk", "Aktionen")), 1)])
			])]), L("tbody", null, [(O(!0), U(P, null, Y(r.value.keys, (e) => (O(), U("tr", { key: e.id }, [
				L("th", _1, [
					F(K(e.name) + " ", 1),
					L("span", v1, K(e.readOnly ? W(S)("rechnungswerk", "Nur lesen") : W(S)("rechnungswerk", "Lesen und schreiben")), 1),
					L("span", y1, K(W(S)("rechnungswerk", "Erstellt")) + " " + K(W(S_)(e.createdAt)), 1)
				]),
				L("td", null, [e.expired ? (O(), U("span", b1, K(W(S)("rechnungswerk", "Abgelaufen")), 1)) : (O(), U(P, { key: 1 }, [F(K(W(S_)(e.expiresAt)), 1)], 64))]),
				L("td", null, K(e.lastUsedAt === null ? W(S)("rechnungswerk", "Noch nie") : W(S_)(e.lastUsedAt)), 1),
				L("td", null, [V(W(J), {
					disabled: i.value,
					onClick: (t) => u.value = e
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])])
			]))), 128))])])])) : B("", !0)], 64)) : B("", !0),
			r.value?.allowed ? (O(), U(P, { key: 5 }, [
				L("p", x1, K(W(S)("rechnungswerk", "Höchstens {count} gültige Schlüssel gleichzeitig.", { count: String(r.value.maxKeys) })) + " " + K(W(S)("rechnungswerk", "Gültigkeit eines neuen Schlüssels in Tagen: {days}", { days: String(r.value.keyDays) })), 1),
				L("h4", S1, K(W(S)("rechnungswerk", "Werkzeug einrichten")), 1),
				L("p", C1, K(W(S)("rechnungswerk", "Ersetze {placeholder} durch den Schlüssel, den du oben erzeugt hast.", { placeholder: f.value })), 1),
				n[7] ||= L("h5", { class: "mcp-keys__tool" }, " Claude Code ", -1),
				L("pre", w1, K(p.value), 1),
				n[8] ||= L("h5", { class: "mcp-keys__tool" }, " Cursor (~/.cursor/mcp.json) ", -1),
				L("pre", T1, K(m.value), 1),
				n[9] ||= L("h5", { class: "mcp-keys__tool" }, " claude.ai ", -1),
				L("p", E1, K(W(S)("rechnungswerk", "claude.ai verbindet sich ohne Schlüssel über die Anmeldung mit deinem Nextcloud-Konto, wenn deine Administration das eingerichtet hat.")), 1)
			], 64)) : B("", !0),
			V(W(ft), {
				open: u.value !== null,
				name: W(S)("rechnungswerk", "Schlüssel widerrufen?"),
				size: "normal",
				"onUpdate:open": n[6] ||= (e) => u.value = null
			}, {
				actions: X(() => [V(W(J), {
					disabled: i.value,
					onClick: n[5] ||= (e) => u.value = null
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}, 8, ["disabled"]), V(W(J), {
					variant: "error",
					disabled: i.value,
					onClick: v
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				default: X(() => [u.value === null ? B("", !0) : (O(), U("p", e0, K(W(S)("rechnungswerk", "Schlüssel „{name}“ widerrufen? Werkzeuge mit diesem Schlüssel verlieren sofort den Zugriff.", { name: u.value.name })), 1))]),
				_: 1
			}, 8, ["open", "name"])
		]));
	}
}), [["__scopeId", "data-v-6b78d99f"]]), n0 = () => Cp("/permission-info"), r0 = () => Cp("/permissions"), i0 = (e) => Ep("/permissions", e), a0 = (e) => Cp(`/principals/search?query=${encodeURIComponent(e)}`), o0 = wi("permissions", () => {
	let e = M(null), t = M(!1);
	return {
		info: e,
		loaded: t,
		fetch: async function() {
			try {
				e.value = await n0();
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
function s0() {
	return a("rechnungswerk", "sepaEnabled", !1) === !0;
}
function c0() {
	return a("rechnungswerk", "sepaOpenBatches", !1) === !0;
}
function l0() {
	return a("rechnungswerk", "recurringEnabled", !1) === !0;
}
function u0() {
	return a("rechnungswerk", "progressInvoicesEnabled", !1) === !0;
}
// src/App.vue?vue&type=script&setup=true&lang.ts
var d0 = { class: "rw-no-access-keys" }, f0 = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "App",
	setup(e) {
		let n = o0(), r = t(() => n.info?.hasAccess ?? !1), i = s0(), a = t(() => n.info?.isAdmin ?? !1), o = M(null);
		function s(e) {
			e?.preventDefault(), o.value?.openArchive();
		}
		let c = M(!1), l = M(!1);
		async function u() {
			l.value = !1;
			try {
				await dm(), c.value = !0;
			} catch {
				l.value = !0;
			}
		}
		return vt(async () => {
			await n.fetch(), r.value && await u();
		}), (e, t) => {
			let d = p("router-view");
			return O(), q(W(gc), { appName: "rechnungswerk" }, {
				default: X(() => [!W(n).loaded || r.value && !c.value && !l.value ? (O(), q(W(_u), { key: 0 }, {
					default: X(() => [V(W(we), {
						class: "rw-app-loading",
						size: 44
					})]),
					_: 1
				})) : r.value ? l.value ? (O(), q(W(_u), { key: 2 }, {
					default: X(() => [V(W(Se), { name: W(S)("rechnungswerk", "Laden fehlgeschlagen") }, {
						icon: X(() => [V(wf, { size: 20 })]),
						action: X(() => [V(W(J), { onClick: u }, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Erneut versuchen")), 1)]),
							_: 1
						})]),
						_: 1
					}, 8, ["name"])]),
					_: 1
				})) : (O(), U(P, { key: 3 }, [
					V(W(wc), null, {
						footer: X(() => [
							V(W(iu), {
								name: W(S)("rechnungswerk", "Protokoll"),
								to: { name: "audit" }
							}, {
								icon: X(() => [V(yf, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							V(W(iu), {
								name: W(S)("rechnungswerk", "Neuerungen"),
								onClick: s
							}, {
								icon: X(() => [V(bd, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							V(W(iu), {
								name: W(S)("rechnungswerk", "Einstellungen"),
								to: { name: "my-contact" }
							}, {
								icon: X(() => [V(lf, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							a.value ? (O(), q(W(iu), {
								key: 0,
								name: W(S)("rechnungswerk", "Verwaltung"),
								to: { name: "settings" }
							}, {
								icon: X(() => [V(mf, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : B("", !0),
							V(i_)
						]),
						default: X(() => [
							V(rh, { isAdmin: a.value }, null, 8, ["isAdmin"]),
							V(W(iu), {
								name: W(S)("rechnungswerk", "Rechnungen"),
								to: { name: "invoices" }
							}, {
								icon: X(() => [V(Su, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							V(W(iu), {
								name: W(S)("rechnungswerk", "Aufträge"),
								to: { name: "orders" }
							}, {
								icon: X(() => [V(fp, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							W(i) || W(c0)() ? (O(), q(W(iu), {
								key: 0,
								name: W(S)("rechnungswerk", "Lastschriften"),
								to: { name: "sepa-batches" }
							}, {
								icon: X(() => [V(sp, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : B("", !0),
							V(W(iu), {
								name: W(S)("rechnungswerk", "Serienrechnungen"),
								to: { name: "recurring" }
							}, {
								icon: X(() => [V(_p, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							V(W(iu), {
								name: W(S)("rechnungswerk", "Angebote"),
								to: { name: "quotes" }
							}, {
								icon: X(() => [V(ed, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							V(W(iu), {
								name: W(S)("rechnungswerk", "Kunden"),
								to: { name: "customers" }
							}, {
								icon: X(() => [V(ad, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							V(W(iu), {
								name: W(S)("rechnungswerk", "Produkte"),
								to: { name: "products" }
							}, {
								icon: X(() => [V(ud, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							V(W(iu), {
								name: W(S)("rechnungswerk", "Textbausteine"),
								to: { name: "text-snippets" }
							}, {
								icon: X(() => [V(hd, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							V(W(iu), {
								name: W(S)("rechnungswerk", "Auswertung"),
								to: { name: "reports" }
							}, {
								icon: X(() => [V(Td, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							V(W(iu), {
								name: W(S)("rechnungswerk", "E-Rechnung prüfen"),
								to: { name: "einvoice-check" }
							}, {
								icon: X(() => [V(rf, { size: 20 })]),
								_: 1
							}, 8, ["name"])
						]),
						_: 1
					}),
					V(W(_u), null, {
						default: X(() => [(O(), q(d, { key: W(om) }))]),
						_: 1
					}),
					V(Tg, {
						ref_key: "whatsNew",
						ref: o
					}, null, 512)
				], 64)) : (O(), q(W(_u), { key: 1 }, {
					default: X(() => [V(W(Se), {
						name: W(S)("rechnungswerk", "Kein Zugriff"),
						description: W(S)("rechnungswerk", "Du bist für RechnungsWerk nicht freigeschaltet. Wende dich an einen Administrator.")
					}, {
						icon: X(() => [V(np, { size: 20 })]),
						action: X(() => [L("div", d0, [V(t0, { silent: "" })])]),
						_: 1
					}, 8, ["name", "description"])]),
					_: 1
				}))]),
				_: 1
			});
		};
	}
}), [["__scopeId", "data-v-d0dd1544"]]), p0 = {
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
}, m0 = ["aria-hidden", "aria-label"], h0 = [
	"fill",
	"width",
	"height"
], g0 = { key: 0 }, _0 = /*#__PURE__*/ Z(p0, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon information-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", g0, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z" }, null, -1)], 8, h0))], 16, m0);
}]]), v0 = { class: "info-icon-wrapper" }, y0 = {
	class: "info-popup",
	tabindex: "0"
}, b0 = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "InfoIcon",
	setup(e) {
		return (e, t) => (O(), U("span", v0, [V(W(l), {
			popupRole: "tooltip",
			noFocusTrap: ""
		}, {
			trigger: X(() => [V(_0, {
				class: "info-icon",
				size: 14,
				tabindex: "0"
			})]),
			default: X(() => [L("div", y0, [Te(e.$slots, "default", {}, void 0, !0)])]),
			_: 3
		})]));
	}
}), [["__scopeId", "data-v-6c57a620"]]);
function x0(e, t, n) {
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
function S0(e) {
	return e == null || String(e).trim() === "" ? "1" : x0(e, 3, 9);
}
function C0(e) {
	return e == null || String(e).trim() === "" ? "0" : x0(e, 4, 9);
}
function w0(e) {
	if (e === null) return "";
	let [t, n] = e.split("."), r = t.startsWith("-") ? "-" : "";
	return r + (r ? t.slice(1) : t).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (n ? "," + n : "");
}
function T0(e) {
	if (e == null) return "";
	let t = String(e).trim();
	if (t === "") return "";
	if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(t)) return t;
	let n = t.startsWith("-");
	(n || t.startsWith("+")) && (t = t.slice(1));
	let [r, i = ""] = t.split("."), a = r.replace(/^0+/, "") || "0", o = i.replace(/0+$/, "");
	return w0((n && (a !== "0" || o !== "") ? "-" : "") + a + (o === "" ? "" : "." + o));
}
// src/utils/advance.ts
function E0(e) {
	let t = x0(e, 2, 9);
	return t === null ? null : Math.round(Number(t) * 100);
}
function ev(e) {
	let [t, n] = (e / 100).toFixed(2).split(".");
	return `${t.replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${n}`;
}
function tv(e, t) {
	let n = x0(e, 2, 3);
	return n === null ? "" : ev(Math.round(t * Math.round(Number(n) * 100) / 1e4));
}
function nv(e, t) {
	let n = E0(e);
	return n === null || t <= 0 ? "" : T0((n / t * 100).toFixed(2));
}
// src/utils/money.ts
function rv(e) {
	return e == null ? "" : w0((e / 1e4).toFixed(4).replace(/(\.\d\d)(\d*?)0+$/, "$1$2"));
}
function iv(e) {
	let t = C0(e);
	return t === null ? 0 : Math.round(Number.parseFloat(t) * 1e4);
}
function av(e) {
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
function ov(e) {
	let t = e / 100;
	return `${Number.isInteger(t) ? t : t.toFixed(1).replace(".", ",")} %`;
}
function sv(e) {
	let t = e.trim().replace(",", ".");
	return t === "" || !/^\d{1,2}(\.\d)?$/.test(t) ? null : Math.round(Number(t) * 100);
}
// src/components/AdvancePaymentDialog.vue?vue&type=script&setup=true&lang.ts
var cv = { class: "rw-form-row rw-payment-fields" }, lv = {
	key: 0,
	class: "rw-field"
}, uv = { class: "rw-field" }, dv = {
	key: 0,
	class: "rw-hint"
}, fv = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "AdvancePaymentDialog",
	props: {
		invoice: {},
		today: {},
		error: {}
	},
	emits: ["close", "confirm"],
	setup(e, { emit: n }) {
		let r = e, a = n, o = t(() => r.invoice?.billingKind === "partial"), s = M(""), c = M(""), l = M("");
		T([s, c], () => {
			l.value = "";
		}), T(() => r.invoice, (e) => {
			e && (s.value = ev(e.receivedCents ?? e.totalCents), c.value = r.today, l.value = "");
		}, { immediate: !0 });
		function u() {
			let e = E0(s.value);
			o.value && (e === null || e < 1 || e > (r.invoice?.totalCents ?? 0)) ? l.value = S("rechnungswerk", "Der Betrag muss über 0 € liegen und darf nicht höher sein als die Rechnung.") : c.value === "" ? l.value = S("rechnungswerk", "Bitte das Datum des Zahlungseingangs angeben.") : (l.value = "", a("confirm", o.value ? {
				date: c.value,
				received: s.value
			} : { date: c.value }));
		}
		return (t, n) => (O(), q(th, {
			open: e.invoice !== null,
			name: W(S)("rechnungswerk", "Zahlung erfassen"),
			message: W(S)("rechnungswerk", "Zahlung zu Rechnung {number}", { number: e.invoice?.number ?? "" }),
			confirmLabel: W(S)("rechnungswerk", "Speichern"),
			onClose: n[2] ||= (e) => a("close"),
			onConfirm: u
		}, {
			default: X(() => [
				L("div", cv, [o.value ? (O(), U("label", lv, [L("span", null, K(W(S)("rechnungswerk", "Erhaltener Betrag in Euro")), 1), i(L("input", {
					"onUpdate:modelValue": n[0] ||= (e) => s.value = e,
					class: "rw-input num",
					type: "text",
					inputmode: "decimal",
					"data-test": "payment-received"
				}, null, 512), [[H, s.value]])])) : B("", !0), L("label", uv, [L("span", null, K(W(S)("rechnungswerk", "Eingegangen am")), 1), i(L("input", {
					"onUpdate:modelValue": n[1] ||= (e) => c.value = e,
					class: "rw-input",
					type: "date",
					"data-test": "payment-date"
				}, null, 512), [[H, c.value]])])]),
				o.value ? (O(), U("p", dv, K(W(S)("rechnungswerk", "Berechnet: {amount}. Kam weniger an, wird in der Schlussrechnung nur dieser Betrag abgezogen.", { amount: W($)(e.invoice?.totalCents) })), 1)) : B("", !0),
				l.value || e.error ? (O(), q(W(Q), {
					key: 1,
					type: "error",
					text: l.value || e.error
				}, null, 8, ["text"])) : B("", !0)
			]),
			_: 1
		}, 8, [
			"open",
			"name",
			"message",
			"confirmLabel"
		]));
	}
}), [["__scopeId", "data-v-435a4889"]]), pv = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "DebitStatusChip",
	props: {
		status: {},
		paid: { type: Boolean },
		cancelled: { type: Boolean }
	},
	setup(e) {
		let n = e, r = t(() => n.status === "scheduled" ? S("rechnungswerk", "Lastschrift eingeplant") : n.status === "submitted" ? S("rechnungswerk", "Lastschrift eingereicht") : S("rechnungswerk", "Rücklastschrift"));
		return (t, n) => e.status && !e.cancelled ? (O(), U("span", {
			key: 0,
			class: R([
				"rw-pill",
				"rw-debit-chip",
				e.status === "returned" && e.paid ? "rw-debit-chip--settled" : `rw-debit-chip--${e.status}`
			])
		}, K(r.value), 3)) : B("", !0);
	}
}), [["__scopeId", "data-v-e26971ad"]]), mv = {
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
}, hv = ["aria-hidden", "aria-label"], gv = [
	"fill",
	"width",
	"height"
], _v = { key: 0 }, vv = /*#__PURE__*/ Z(mv, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon plus-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", _v, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" }, null, -1)], 8, gv))], 16, hv);
}]]), yv = {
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
}, bv = ["aria-hidden", "aria-label"], xv = [
	"fill",
	"width",
	"height"
], Sv = { key: 0 }, Cv = /*#__PURE__*/ Z(yv, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon download-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", Sv, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z" }, null, -1)], 8, xv))], 16, bv);
}]]), wv = {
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
}, Tv = ["aria-hidden", "aria-label"], Ev = [
	"fill",
	"width",
	"height"
], ey = { key: 0 }, ty = /*#__PURE__*/ Z(wv, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon content-copy-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", ey, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z" }, null, -1)], 8, Ev))], 16, Tv);
}]]), ny = {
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
}, ry = ["aria-hidden", "aria-label"], iy = [
	"fill",
	"width",
	"height"
], ay = { key: 0 }, oy = /*#__PURE__*/ Z(ny, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon pencil-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", ay, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z" }, null, -1)], 8, iy))], 16, ry);
}]]), sy = {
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
}, cy = ["aria-hidden", "aria-label"], ly = [
	"fill",
	"width",
	"height"
], uy = { key: 0 }, dy = /*#__PURE__*/ Z(sy, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon close-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", uy, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z" }, null, -1)], 8, ly))], 16, cy);
}]]), fy = {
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
}, py = ["aria-hidden", "aria-label"], my = [
	"fill",
	"width",
	"height"
], hy = { key: 0 }, gy = /*#__PURE__*/ Z(fy, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon check-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", hy, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" }, null, -1)], 8, my))], 16, py);
}]]), _y = {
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
}, vy = ["aria-hidden", "aria-label"], yy = [
	"fill",
	"width",
	"height"
], by = { key: 0 }, xy = /*#__PURE__*/ Z(_y, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon clock-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", by, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z" }, null, -1)], 8, yy))], 16, vy);
}]]), Sy = {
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
}, Cy = ["aria-hidden", "aria-label"], wy = [
	"fill",
	"width",
	"height"
], Ty = { key: 0 }, Ey = /*#__PURE__*/ Z(Sy, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon help-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", Ty, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z" }, null, -1)], 8, wy))], 16, Cy);
}]]), e2 = {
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
}, t2 = ["aria-hidden", "aria-label"], n2 = [
	"fill",
	"width",
	"height"
], r2 = { key: 0 }, i2 = /*#__PURE__*/ Z(e2, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon checkbox-blank-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", r2, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,5V19H5V5H19Z" }, null, -1)], 8, n2))], 16, t2);
}]]), a2 = {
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
}, o2 = ["aria-hidden", "aria-label"], s2 = [
	"fill",
	"width",
	"height"
], c2 = { key: 0 }, l2 = /*#__PURE__*/ Z(a2, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon checkbox-marked-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", c2, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M10,17L5,12L6.41,10.58L10,14.17L17.59,6.58L19,8M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, s2))], 16, o2);
}]]), u2 = {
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
}, d2 = ["aria-hidden", "aria-label"], f2 = [
	"fill",
	"width",
	"height"
], p2 = { key: 0 }, m2 = /*#__PURE__*/ Z(u2, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon check-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", p2, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" }, null, -1)], 8, f2))], 16, d2);
}]]), h2 = {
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
}, g2 = ["aria-hidden", "aria-label"], _2 = [
	"fill",
	"width",
	"height"
], v2 = { key: 0 }, y2 = /*#__PURE__*/ Z(h2, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon close-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", v2, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" }, null, -1)], 8, _2))], 16, g2);
}]]), b2 = () => gm("/invoices"), x2 = (e) => Cp(`/invoices/${e}`), S2 = (e) => wp("/invoices", { data: hm(e) }), C2 = (e, t) => Tp(`/invoices/${e}`, { data: t }), w2 = (e) => em(`/invoices/${e}`), T2 = (e) => wp(`/invoices/${e}/commit`, {}), E2 = (e) => wp(`/invoices/${e}/cancel`, {}), e4 = (e) => wp(`/invoices/${e}/duplicate`, {}), t4 = (e, t, n) => wp(`/invoices/${e}/pay`, {
	...t ? { date: t } : {},
	...n ? { received: n } : {}
}), n4 = (e) => wp(`/invoices/${e}/unpay`, {}), r4 = (e) => xp(`/invoices/${e}/pdf`), i4 = (e) => xp(`/invoices/${e}/preview`) + "?t=" + Date.now(), a4 = (e) => {
	let t = document.createElement("a");
	t.href = r4(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, o4 = (e, t) => wp(`/invoices/${e}/send`, t), s4 = (e) => wp(`/invoices/${e}/datev`, {}), c4 = wi("invoice", () => {
	let e = M([]), t = M(!1);
	T(am, () => {
		e.value = [];
	}, { flush: "sync" });
	async function n() {
		t.value = !0;
		try {
			e.value = await b2();
		} finally {
			t.value = !1;
		}
	}
	return {
		invoices: e,
		loading: t,
		fetchAll: n,
		get: (e) => x2(e),
		create: async function(e) {
			let t = await S2(e);
			return await n(), t;
		},
		update: async function(e, t) {
			let r = await C2(e, t);
			return await n(), r;
		},
		remove: async function(t) {
			await w2(t), e.value = e.value.filter((e) => e.id !== t);
		},
		commit: async function(e) {
			let t = await T2(e);
			return await n(), t;
		},
		cancel: async function(e) {
			let t = await E2(e);
			return await n(), t;
		},
		duplicate: async function(e) {
			let t = await e4(e);
			return await n(), t;
		},
		markPaid: async function(e, t, r) {
			let i = await t4(e, t, r);
			return await n(), i;
		},
		markUnpaid: async function(e) {
			let t = await n4(e);
			return await n(), t;
		}
	};
}), l4 = [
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
], u4 = {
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
}, d4 = [
	1900,
	700,
	0
], f4 = "Gem. § 19 UStG enthält der Rechnungsbetrag keine Umsatzsteuer.", p4 = {
	invoice: "Rechnung",
	quote: "Angebot"
}, m4 = {
	opening: "Anrede & Einleitung",
	closing: "Schlusstext"
}, h4 = {
	draft: "Entwurf",
	committed: "Festgeschrieben",
	cancelled: "Storniert"
}, g4 = {
	invoice: "Rechnung",
	cancellation: "Storno",
	quote: "Angebot",
	recurring_template: "Serienvorlage",
	order: "Auftrag"
}, _4 = {
	draft: "Entwurf",
	open: "Offen",
	expired: "Abgelaufen",
	accepted: "Angenommen",
	rejected: "Abgelehnt",
	converted: "Übernommen",
	superseded: "Revidiert"
}, v4 = [
	"customerNumber",
	"contactPerson",
	"orderNumber",
	"referenceNumber",
	"buyerReference",
	"contractNumber",
	"projectReference",
	"supplierNumber"
], y4 = (e) => wp("/smtp/test", hm(e)), b4 = () => gm("/settings"), x4 = (e) => Ep(mm("/settings"), { data: e }), S4 = (e) => Ep(mm("/settings/logo"), { path: e }), C4 = () => em(mm("/settings/logo")), w4 = (e) => xp(mm(`/settings/logo?v=${e}`)), T4 = (e) => Ep(mm("/settings/archive-folder"), { path: e }), E4 = () => em(mm("/settings/archive-folder")), e3 = wi("settings", () => {
	let e = M(null), n = M(!1), r = M(!1), i = t(() => {
		let t = e.value?.taxRates;
		return Array.isArray(t) && t.length > 0 ? t : d4.map((e) => ({
			rateBp: e,
			label: null
		}));
	});
	return {
		settings: e,
		loading: n,
		saving: r,
		taxRateOptions: i,
		rateOptions: function(e) {
			let t = i.value;
			return e === null || t.some((t) => t.rateBp === e) ? t : [...t, {
				rateBp: e,
				label: null
			}];
		},
		fetch: async function() {
			n.value = !0;
			try {
				e.value = await b4();
			} finally {
				n.value = !1;
			}
		},
		save: async function(t) {
			r.value = !0;
			try {
				let n = am.value, r = await x4(t);
				return n === am.value && (e.value = r), r;
			} finally {
				r.value = !1;
			}
		}
	};
}), t3 = { class: "rw-view" }, n3 = { class: "rw-view__head" }, r3 = { key: 2 }, i3 = { class: "rw-filterbar" }, a3 = ["onClick"], o3 = { class: "rw-chip__n" }, s3 = {
	key: 0,
	class: "rw-chip rw-chip--sum"
}, c3 = { class: "rw-table-wrap" }, l3 = { class: "rw-table" }, u3 = { class: "rw-th-info" }, d3 = { class: "rw-info-popup" }, f3 = { class: "rw-info-popup__hint" }, p3 = { class: "rw-info-popup__group" }, m3 = { class: "rw-legend__label" }, h3 = { class: "rw-legend__item" }, g3 = { class: "rw-legend__item" }, _3 = { class: "rw-legend__item" }, v3 = {
	key: 0,
	class: "rw-info-popup__group"
}, y3 = { class: "rw-legend__label" }, b3 = { class: "rw-legend__item" }, x3 = { class: "rw-legend__item" }, S3 = { class: "rw-legend__item" }, C3 = { class: "rw-legend__item" }, w3 = { class: "rw-legend__item" }, T3 = { class: "num" }, E3 = { class: "rw-col-paid" }, e6 = ["onClick"], t6 = { class: "rw-status-cell" }, n6 = { class: "rw-nowrap" }, r6 = {
	key: 0,
	class: "rw-pill"
}, i6 = {
	key: 1,
	class: "rw-pill"
}, a6 = { class: "num" }, o6 = ["aria-label", "onKeyup"], s6 = ["title", "onClick"], c6 = { class: "rw-col-paid" }, l6 = [
	"aria-label",
	"title",
	"onClick"
], u6 = { class: "rw-col-actions" }, d6 = { class: "rw-actions" }, f6 = 864e5, p6 = /* @__PURE__ */ G({
	__name: "InvoicesView",
	setup(e) {
		let n = gs(), r = c4(), a = e3(), o = M(""), s = t(() => !!a.settings?.imapHost), c = t(() => r.invoices.some((e) => !!e.datevStatus)), l = t(() => s.value || c.value), d = [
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
		], f = M("all"), p = (e) => e.paymentStatus === "unpaid" || e.paymentStatus === "overdue", m = t(() => {
			let e = {
				all: r.invoices.length,
				open: 0,
				overdue: 0,
				paid: 0
			};
			for (let t of r.invoices) p(t) && e.open++, t.paymentStatus === "overdue" && e.overdue++, t.paymentStatus === "paid" && e.paid++;
			return e;
		}), h = t(() => r.invoices.reduce((e, t) => e + (p(t) ? t.totalCents : 0), 0)), g = t(() => {
			switch (f.value) {
				case "open": return r.invoices.filter(p);
				case "overdue": return r.invoices.filter((e) => e.paymentStatus === "overdue");
				case "paid": return r.invoices.filter((e) => e.paymentStatus === "paid");
				default: return r.invoices;
			}
		});
		function _(e) {
			return e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e);
		}
		function v(e) {
			let t = _(e);
			t.setHours(0, 0, 0, 0);
			let n = /* @__PURE__ */ new Date();
			return n.setHours(0, 0, 0, 0), Math.round((t.getTime() - n.getTime()) / f6);
		}
		function y(e) {
			return e ? _(e).toLocaleDateString(void 0, {
				day: "numeric",
				month: "numeric"
			}) : "";
		}
		let b = (e) => e.paymentStatus === "overdue" ? "rw-amt-overdue" : e.paymentStatus === "paid" ? "rw-amt-paid" : "";
		function ee(e) {
			if (e.paymentStatus === "paid") return e.receivedCents !== null && e.paidAt ? S("rechnungswerk", "{amount} erhalten am {date}", {
				amount: $(e.receivedCents),
				date: y(e.paidAt)
			}) : e.paidAt ? S("rechnungswerk", "bezahlt am {date}", { date: y(e.paidAt) }) : S("rechnungswerk", "bezahlt");
			if (!e.dueDate) return "";
			let t = v(e.dueDate);
			if (e.paymentStatus === "overdue") {
				let e = -t;
				return e === 1 ? S("rechnungswerk", "1 Tag überfällig") : S("rechnungswerk", "{days} Tage überfällig", { days: String(e) });
			}
			return e.paymentStatus === "unpaid" ? t <= 0 ? S("rechnungswerk", "fällig heute") : t === 1 ? S("rechnungswerk", "fällig morgen ({date})", { date: y(e.dueDate) }) : S("rechnungswerk", "fällig in {days} Tagen ({date})", {
				days: String(t),
				date: y(e.dueDate)
			}) : "";
		}
		let x = (e) => e.paymentStatus === "paid" ? S("rechnungswerk", "Als unbezahlt markieren") : S("rechnungswerk", "Als bezahlt markieren"), te = M(null), ne = M(""), re = M(null);
		async function ie(e) {
			if (te.value) try {
				await r.markPaid(te.value.id, e.date, e.received), te.value = null;
			} catch (e) {
				ne.value = e.message ?? S("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden");
			}
		}
		async function C() {
			let e = re.value;
			re.value = null, e && await ae(e);
		}
		async function w(e) {
			e.billingKind === "partial" ? e.paymentStatus === "paid" ? re.value = e : (ne.value = "", te.value = e) : await ae(e);
		}
		async function ae(e) {
			o.value = "";
			try {
				e.paymentStatus === "paid" ? await r.markUnpaid(e.id) : await r.markPaid(e.id);
			} catch (e) {
				o.value = e.message ?? S("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden");
			}
		}
		let oe = M(null), se = M("");
		function T() {
			oe.value = null;
		}
		async function ce(e) {
			if (!se.value) T();
			else {
				o.value = "";
				try {
					await r.markPaid(e.id, se.value), oe.value = null;
				} catch (e) {
					o.value = e.message ?? S("rechnungswerk", "Zahldatum konnte nicht geändert werden");
				}
			}
		}
		let le = {
			draft: oy,
			committed: np,
			cancelled: dy
		}, ue = {
			pending: xy,
			confirmed: gy,
			unknown: Ey,
			failed: dy,
			send_failed: wf,
			sending: Ey
		}, de = (e) => le[e] ?? Su, fe = (e) => e ? ue[e] ?? null : null, E = {
			pending: S("rechnungswerk", "An DATEV gesendet – Bestätigung ausstehend"),
			confirmed: S("rechnungswerk", "Von DATEV bestätigt (Beleg angenommen)"),
			unknown: S("rechnungswerk", "DATEV-Antwort prüfen"),
			failed: S("rechnungswerk", "Von DATEV abgelehnt"),
			send_failed: S("rechnungswerk", "Nicht an DATEV gesendet, im Editor nachsenden"),
			sending: S("rechnungswerk", "DATEV-Versand unklar, nach 20 Minuten im Editor erneut senden")
		}, me = (e) => E[e] ?? "", he = (e) => S("rechnungswerk", h4[e] ?? e), ge = (e) => S("rechnungswerk", g4[e] ?? e), D = (e) => e.relatedNumber ? S("rechnungswerk", "{type} zu Rechnung {number}", {
			type: ge(e.invoiceType),
			number: e.relatedNumber
		}) : ge(e.invoiceType);
		vt(() => {
			r.fetchAll().catch((e) => {
				o.value = e.message ?? S("rechnungswerk", "Laden fehlgeschlagen");
			}), a.fetch().catch(() => {});
		});
		function _e() {
			n.push({ name: "invoice-new" });
		}
		async function ve(e) {
			o.value = "";
			try {
				let t = await r.duplicate(e);
				t.warnings?.includes("DIRECT_DEBIT_RESET_TO_TRANSFER") && on(S("rechnungswerk", "Die Kopie wird per Überweisung bezahlt: Das Mandat der Vorlage ist nicht mehr verwendbar.")), n.push({
					name: "invoice-detail",
					params: { id: String(t.id) }
				});
			} catch (e) {
				o.value = e.message ?? S("rechnungswerk", "Duplizieren fehlgeschlagen");
			}
		}
		return (e, t) => {
			let s = u("tooltip");
			return O(), U("div", t3, [
				L("div", n3, [L("h2", null, K(W(S)("rechnungswerk", "Rechnungen")), 1), V(W(J), {
					variant: "primary",
					onClick: _e
				}, {
					icon: X(() => [V(vv, { size: 20 })]),
					default: X(() => [F(" " + K(W(S)("rechnungswerk", "Neue Rechnung")), 1)]),
					_: 1
				})]),
				o.value ? (O(), q(W(Q), {
					key: 0,
					type: "error",
					text: o.value
				}, null, 8, ["text"])) : B("", !0),
				!W(r).loading && W(r).invoices.length === 0 ? (O(), q(W(Se), {
					key: 1,
					name: W(S)("rechnungswerk", "Noch keine Rechnungen"),
					description: W(S)("rechnungswerk", "Lege deine erste Rechnung an.")
				}, {
					icon: X(() => [V(Su, { size: 20 })]),
					_: 1
				}, 8, ["name", "description"])) : W(r).invoices.length > 0 ? (O(), U("div", r3, [L("div", i3, [(O(), U(P, null, Y(d, (e) => L("button", {
					key: e.key,
					class: R(["rw-chip", {
						"rw-chip--active": f.value === e.key,
						"rw-chip--overdue": e.key === "overdue"
					}]),
					onClick: (t) => f.value = e.key
				}, [F(K(W(S)("rechnungswerk", e.label)) + " ", 1), L("span", o3, K(m.value[e.key]), 1)], 10, a3)), 64)), h.value > 0 ? (O(), U("span", s3, [F(K(W(S)("rechnungswerk", "Offen gesamt:")) + " ", 1), L("strong", null, K(W($)(h.value)), 1)])) : B("", !0)]), L("div", c3, [L("table", l3, [L("thead", null, [L("tr", null, [
					L("th", null, [L("span", u3, [F(K(W(S)("rechnungswerk", "Status")) + " ", 1), V(b0, null, {
						default: X(() => [L("div", d3, [
							L("p", f3, K(W(S)("rechnungswerk", "Pro Zeile: links der Rechnungsstatus, rechts (falls vorhanden) der DATEV-Status.")), 1),
							L("div", p3, [
								L("span", m3, K(W(S)("rechnungswerk", "Rechnung")), 1),
								L("span", h3, [V(np, {
									size: 16,
									class: "rw-sicon rw-sicon--committed"
								}), F(" " + K(W(S)("rechnungswerk", "Festgeschrieben")), 1)]),
								L("span", g3, [V(oy, {
									size: 16,
									class: "rw-sicon rw-sicon--draft"
								}), F(" " + K(W(S)("rechnungswerk", "Entwurf")), 1)]),
								L("span", _3, [V(dy, {
									size: 16,
									class: "rw-sicon rw-sicon--cancelled"
								}), F(" " + K(W(S)("rechnungswerk", "Storniert")), 1)])
							]),
							l.value ? (O(), U("div", v3, [
								L("span", y3, K(W(S)("rechnungswerk", "DATEV-Übergabe")), 1),
								L("span", b3, [V(gy, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-confirmed"
								}), F(" " + K(W(S)("rechnungswerk", "bestätigt")), 1)]),
								L("span", x3, [V(xy, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-pending"
								}), F(" " + K(W(S)("rechnungswerk", "gesendet")), 1)]),
								L("span", S3, [V(Ey, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-unknown"
								}), F(" " + K(W(S)("rechnungswerk", "Antwort prüfen")), 1)]),
								L("span", C3, [V(wf, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-send_failed"
								}), F(" " + K(W(S)("rechnungswerk", "nicht gesendet")), 1)]),
								L("span", w3, [V(Ey, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-sending"
								}), F(" " + K(W(S)("rechnungswerk", "Versand unklar")), 1)])
							])) : B("", !0)
						])]),
						_: 1
					})])]),
					L("th", null, K(W(S)("rechnungswerk", "Nummer")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Empfänger")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Datum")), 1),
					L("th", T3, K(W(S)("rechnungswerk", "Brutto")), 1),
					L("th", E3, K(W(S)("rechnungswerk", "Bezahlt")), 1),
					t[4] ||= L("th", { class: "rw-col-actions" }, null, -1)
				])]), L("tbody", null, [(O(!0), U(P, null, Y(g.value, (e) => {
					var r;
					return O(), U("tr", {
						key: e.id,
						class: R(["rw-row-clickable", { "rw-row--overdue": e.paymentStatus === "overdue" }]),
						onClick: (t) => function(e) {
							n.push({
								name: "invoice-detail",
								params: { id: String(e) }
							});
						}(e.id)
					}, [
						L("td", null, [L("span", t6, [(O(), q(pe(de(e.status)), {
							size: 20,
							class: R(["rw-sicon", `rw-sicon--${e.status}`]),
							title: he(e.status)
						}, null, 8, ["class", "title"])), l.value && e.datevStatus && fe(e.datevStatus) ? (O(), q(pe(fe(e.datevStatus)), {
							key: 0,
							size: 18,
							class: R(["rw-sicon", `rw-sicon--datev-${e.datevStatus}`]),
							title: me(e.datevStatus)
						}, null, 8, ["class", "title"])) : B("", !0)])]),
						L("td", n6, [
							F(K(e.number ?? W(S)("rechnungswerk", "(Entwurf)")) + " ", 1),
							e.invoiceType === "invoice" ? B("", !0) : i((O(), U("span", r6, [F(K(ge(e.invoiceType)), 1)])), [[s, D(e)]]),
							e.billingKind ? i((O(), U("span", i6, [F(K(e.billingKind === "final" ? W(S)("rechnungswerk", "Schlussrechnung") : W(S)("rechnungswerk", "Abschlag")), 1)])), [[s, e.orderTitle ?? ""]]) : B("", !0),
							V(pv, {
								status: e.directDebit?.status,
								paid: e.paidAt !== null,
								cancelled: e.status === "cancelled"
							}, null, 8, [
								"status",
								"paid",
								"cancelled"
							])
						]),
						L("td", null, K(e.recipientName ?? "—"), 1),
						L("td", null, K((r = e.issueDate ?? e.createdAt) ? new Date(r).toLocaleDateString() : "—"), 1),
						L("td", a6, [L("span", { class: R(b(e)) }, K(W($)(e.totalCents)), 3), oe.value === e.id ? (O(), U("div", {
							key: 0,
							class: "rw-paid-edit",
							onClick: t[1] ||= j(() => {}, ["stop"])
						}, [
							i(L("input", {
								"onUpdate:modelValue": t[0] ||= (e) => se.value = e,
								type: "date",
								class: "rw-input rw-paid-input",
								"aria-label": W(S)("rechnungswerk", "Zahldatum"),
								onKeyup: [ut((t) => ce(e), ["enter"]), ut(T, ["esc"])]
							}, null, 40, o6), [[H, se.value]]),
							V(W(J), {
								variant: "primary",
								"aria-label": W(S)("rechnungswerk", "Zahldatum speichern"),
								title: W(S)("rechnungswerk", "Zahldatum speichern"),
								onClick: j((t) => ce(e), ["stop"])
							}, {
								icon: X(() => [V(m2, { size: 18 })]),
								_: 1
							}, 8, [
								"aria-label",
								"title",
								"onClick"
							]),
							V(W(J), {
								variant: "tertiary",
								"aria-label": W(S)("rechnungswerk", "Abbrechen"),
								title: W(S)("rechnungswerk", "Abbrechen"),
								onClick: j(T, ["stop"])
							}, {
								icon: X(() => [V(y2, { size: 18 })]),
								_: 1
							}, 8, ["aria-label", "title"])
						])) : e.paymentStatus === "paid" ? (O(), U("button", {
							key: 1,
							type: "button",
							class: "rw-subline rw-subline--editable",
							title: W(S)("rechnungswerk", "Zahldatum ändern"),
							onClick: j((t) => function(e) {
								o.value = "", se.value = function(e) {
									let t = e ? _(e) : /* @__PURE__ */ new Date(), n = String(t.getMonth() + 1).padStart(2, "0"), r = String(t.getDate()).padStart(2, "0");
									return `${t.getFullYear()}-${n}-${r}`;
								}(e.paidAt), oe.value = e.id;
							}(e), ["stop"])
						}, K(ee(e)), 9, s6)) : ee(e) ? (O(), U("div", {
							key: 2,
							class: R(["rw-subline", { "rw-subline--overdue": e.paymentStatus === "overdue" }])
						}, K(ee(e)), 3)) : B("", !0)]),
						L("td", c6, [e.paymentStatus ? (O(), U("button", {
							key: 0,
							class: R(["rw-paybox", e.paymentStatus === "paid" ? "rw-paybox--paid" : "rw-paybox--open"]),
							"aria-label": x(e),
							title: e.paymentStatus === "paid" ? e.paidAt ? S("rechnungswerk", "Bezahlt am {date} – klicken, um die Zahlung zurückzunehmen", { date: y(e.paidAt) }) : S("rechnungswerk", "Bezahlt – klicken, um die Zahlung zurückzunehmen") : S("rechnungswerk", "Als bezahlt markieren"),
							onClick: j((t) => w(e), ["stop"])
						}, [(O(), q(pe(e.paymentStatus === "paid" ? l2 : i2), { size: 22 }))], 10, l6)) : B("", !0)]),
						L("td", u6, [L("div", d6, [e.invoiceType === "cancellation" ? B("", !0) : (O(), q(W(J), {
							key: 0,
							variant: "tertiary",
							"aria-label": W(S)("rechnungswerk", "Duplizieren"),
							title: W(S)("rechnungswerk", "Als Vorlage für neue Rechnung duplizieren"),
							onClick: j((t) => ve(e.id), ["stop"])
						}, {
							icon: X(() => [V(ty, { size: 20 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						])), e.status === "draft" ? B("", !0) : (O(), q(W(J), {
							key: 1,
							variant: "tertiary",
							"aria-label": W(S)("rechnungswerk", "PDF herunterladen"),
							title: W(S)("rechnungswerk", "PDF herunterladen"),
							onClick: j((t) => function(e) {
								a4(e);
							}(e.id), ["stop"])
						}, {
							icon: X(() => [V(Cv, { size: 20 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						]))])])
					], 10, e6);
				}), 128))])])])])) : B("", !0),
				V(fv, {
					invoice: te.value,
					today: W(a).settings?.today ?? "",
					error: ne.value,
					onClose: t[2] ||= (e) => te.value = null,
					onConfirm: ie
				}, null, 8, [
					"invoice",
					"today",
					"error"
				]),
				V(th, {
					open: re.value !== null,
					name: W(S)("rechnungswerk", "Zahlung zurücknehmen"),
					message: W(S)("rechnungswerk", "Die Rechnung gilt danach wieder als offen, der erfasste Betrag wird entfernt."),
					confirmLabel: W(S)("rechnungswerk", "Zurücknehmen"),
					onClose: t[3] ||= (e) => re.value = null,
					onConfirm: C
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				])
			]);
		};
	}
}), m6 = {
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
}, h6 = ["aria-hidden", "aria-label"], g6 = [
	"fill",
	"width",
	"height"
], _6 = { key: 0 }, v6 = /*#__PURE__*/ Z(m6, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon delete-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", _6, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" }, null, -1)], 8, g6))], 16, h6);
}]]), y6 = {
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
}, b6 = ["aria-hidden", "aria-label"], x6 = [
	"fill",
	"width",
	"height"
], S6 = { key: 0 }, C6 = /*#__PURE__*/ Z(y6, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon send-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", S6, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M2,21L23,12L2,3V10L17,12L2,14V21Z" }, null, -1)], 8, x6))], 16, b6);
}]]), w6 = {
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
}, T6 = ["aria-hidden", "aria-label"], E6 = [
	"fill",
	"width",
	"height"
], eb = { key: 0 }, tb = /*#__PURE__*/ Z(w6, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon upload-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", eb, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M9,16V10H5L12,3L19,10H15V16H9M5,20V18H19V20H5Z" }, null, -1)], 8, E6))], 16, T6);
}]]), nb = {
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
}, rb = ["aria-hidden", "aria-label"], ib = [
	"fill",
	"width",
	"height"
], ab = { key: 0 }, ob = /*#__PURE__*/ Z(nb, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon eye-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", ab, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z" }, null, -1)], 8, ib))], 16, rb);
}]]), sb = {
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
}, cb = ["aria-hidden", "aria-label"], lb = [
	"fill",
	"width",
	"height"
], ub = { key: 0 }, db = /*#__PURE__*/ Z(sb, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-move-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", ub, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 20.41 4.12 20.8 4.34 21.12C4.41 21.23 4.5 21.33 4.59 21.41C4.95 21.78 5.45 22 6 22H13.53C13 21.42 12.61 20.75 12.35 20H6V4H13V9H18V12C18.7 12 19.37 12.12 20 12.34V8L14 2M18 23L23 18.5L20 15.8L18 14V17H14V20H18V23Z" }, null, -1)], 8, lb))], 16, cb);
}]]), fb = {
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
}, pb = ["aria-hidden", "aria-label"], mb = [
	"fill",
	"width",
	"height"
], hb = { key: 0 }, gb = /*#__PURE__*/ Z(fb, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-edit-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", hb, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M10 20H6V4H13V9H18V12.1L20 10.1V8L14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H10V20M20.2 13C20.3 13 20.5 13.1 20.6 13.2L21.9 14.5C22.1 14.7 22.1 15.1 21.9 15.3L20.9 16.3L18.8 14.2L19.8 13.2C19.9 13.1 20 13 20.2 13M20.2 16.9L14.1 23H12V20.9L18.1 14.8L20.2 16.9Z" }, null, -1)], 8, mb))], 16, pb);
}]]), _b = (e) => Cp(`/contacts/search?q=${encodeURIComponent(e)}`), vb = () => Cp("/me"), yb = { class: "contact-picker" }, bb = ["value", "placeholder"], xb = {
	key: 0,
	class: "contact-picker__list"
}, Sb = ["onMousedown"], Cb = {
	key: 0,
	class: "muted"
}, wb = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "ContactPicker",
	props: { modelValue: {} },
	emits: ["update:modelValue", "select"],
	setup(e, { emit: t }) {
		let n = t, r = M([]), i = M(!1), a = null;
		function o(e) {
			n("update:modelValue", e), a && clearTimeout(a), e.trim().length < 2 ? (r.value = [], i.value = !1) : a = setTimeout(async () => {
				try {
					r.value = await _b(e.trim()), i.value = r.value.length > 0;
				} catch {
					r.value = [], i.value = !1;
				}
			}, 300);
		}
		function s() {
			setTimeout(() => {
				i.value = !1;
			}, 150);
		}
		return fr(() => {
			a && clearTimeout(a);
		}), (t, a) => (O(), U("div", yb, [L("input", {
			value: e.modelValue,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: W(S)("rechnungswerk", "Name eingeben oder Kontakt wählen\xA0…"),
			onInput: a[0] ||= (e) => o(e.target.value),
			onFocus: a[1] ||= (e) => i.value = r.value.length > 0,
			onBlur: s
		}, null, 40, bb), i.value && r.value.length > 0 ? (O(), U("ul", xb, [(O(!0), U(P, null, Y(r.value, (e, t) => (O(), U("li", {
			key: t,
			class: "contact-picker__item",
			onMousedown: j((t) => function(e) {
				n("update:modelValue", e.name), n("select", e), i.value = !1, r.value = [];
			}(e), ["prevent"])
		}, [L("strong", null, K(e.name), 1), e.email ? (O(), U("span", Cb, K(e.email), 1)) : B("", !0)], 40, Sb))), 128))])) : B("", !0)]));
	}
}), [["__scopeId", "data-v-23f7f625"]]), Tb = null, Eb = () => (Tb === null && (Tb = Cp("/countries").catch((e) => {
	throw Tb = null, e;
})), Tb), e8 = ["disabled", "title"], t8 = ["value"], n8 = ["value"], r8 = /* @__PURE__ */ G({
	__name: "CountrySelect",
	props: /*@__PURE__*/ tr({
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
		let n = ue(e, "modelValue"), r = M([]), a = t(() => {
			let e = r.value.find((e) => e.code === n.value);
			return e ? `${e.label} (${e.code})` : n.value ?? "";
		}), o = t(() => {
			let e = n.value ?? "";
			return e === "" || r.value.length === 0 ? e : r.value.some((t) => t.code === e) ? "" : e;
		});
		return vt(async () => {
			try {
				r.value = await Eb();
			} catch {
				r.value = [];
			}
		}), (t, s) => i((O(), U("select", {
			"onUpdate:modelValue": s[0] ||= (e) => n.value = e,
			class: R(e.selectClass),
			disabled: e.disabled,
			title: a.value
		}, [o.value === "" ? B("", !0) : (O(), U("option", {
			key: 0,
			value: o.value
		}, K(o.value), 9, t8)), (O(!0), U(P, null, Y(r.value, (e) => (O(), U("option", {
			key: e.code,
			value: e.code
		}, K(e.label) + " (" + K(e.code) + ")", 9, n8))), 128))], 10, e8)), [[oe, n.value]]);
	}
}), i8 = () => Cp("/customers"), a8 = (e) => wp("/customers", { data: e }), o8 = (e, t) => Tp(`/customers/${e}`, { data: t }), s8 = (e) => em(`/customers/${e}`), c8 = wi("customer", () => {
	let e = M([]), t = M(!1);
	function n() {
		e.value.sort((e, t) => e.name.localeCompare(t.name));
	}
	return {
		customers: e,
		loading: t,
		fetchAll: async function() {
			t.value = !0;
			try {
				e.value = await i8();
			} finally {
				t.value = !1;
			}
		},
		create: async function(t) {
			let r = await a8(t);
			return e.value.push(r), n(), r;
		},
		update: async function(t, r) {
			let i = await o8(t, r), a = e.value.findIndex((e) => e.id === t);
			return a >= 0 && (e.value[a] = i), n(), i;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await s8(t);
			} catch (t) {
				throw r && n >= 0 && e.value.splice(n, 0, r), t;
			}
		}
	};
}), l8 = { class: "customer-picker" }, u8 = ["value", "placeholder"], d8 = {
	key: 0,
	class: "customer-picker__list"
}, f8 = ["onMousedown"], p8 = { class: "muted" }, m8 = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "CustomerPicker",
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = t, r = c8(), i = M(""), a = M([]), o = M(!1);
		vt(() => {
			r.customers.length === 0 && r.fetchAll().catch((e) => console.error("[rechnungswerk] customer picker:", e));
		});
		function s(e) {
			i.value = e;
			let t = e.trim().toLowerCase();
			t === "" ? (a.value = [], o.value = !1) : (a.value = r.customers.filter((e) => `${e.name} ${e.customerNumber} ${e.city ?? ""} ${e.vatId ?? ""}`.toLowerCase().includes(t)).slice(0, 20), o.value = a.value.length > 0);
		}
		function c() {
			setTimeout(() => {
				o.value = !1;
			}, 150);
		}
		return (e, t) => (O(), U("div", l8, [L("input", {
			value: i.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: W(S)("rechnungswerk", "Kunde suchen oder anlegen\xA0…"),
			onInput: t[0] ||= (e) => s(e.target.value),
			onFocus: t[1] ||= (e) => o.value = a.value.length > 0,
			onBlur: c
		}, null, 40, u8), o.value && a.value.length > 0 ? (O(), U("ul", d8, [(O(!0), U(P, null, Y(a.value, (e) => (O(), U("li", {
			key: e.id,
			class: "customer-picker__item",
			onMousedown: j((t) => function(e) {
				i.value = "", a.value = [], o.value = !1, n("select", e);
			}(e), ["prevent"])
		}, [L("strong", null, K(e.name), 1), L("span", p8, K([
			e.customerNumber,
			[e.postalCode, e.city].filter(Boolean).join(" "),
			e.vatId
		].filter(Boolean).join(" · ")), 1)], 40, f8))), 128))])) : B("", !0)]));
	}
}), [["__scopeId", "data-v-32669ce5"]]), h8 = { class: "product-picker" }, g8 = ["value", "placeholder"], _8 = {
	key: 0,
	class: "product-picker__panel"
}, v8 = { class: "product-picker__head" }, y8 = { class: "product-picker__list" }, b8 = ["onMousedown"], x8 = { class: "muted" }, S8 = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "ProductPicker",
	props: { products: {} },
	emits: ["select"],
	setup(e, { emit: n }) {
		let r = e, i = n, a = M(""), o = M([]), s = M(!1), c = null, l = t(() => a.value.trim() === "" ? S("rechnungswerk", "Alle Produkte ({gesamt})", { gesamt: r.products.length }) : S("rechnungswerk", "{treffer} Treffer", { treffer: o.value.length }));
		function u(e) {
			let t = e.trim().toLowerCase();
			return t === "" ? r.products : r.products.filter((e) => `${e.name} ${e.description ?? ""}`.toLowerCase().includes(t));
		}
		function d() {
			c !== null && (clearTimeout(c), c = null), o.value = u(a.value), s.value = o.value.length > 0;
		}
		function f() {
			c = window.setTimeout(() => {
				s.value = !1, c = null;
			}, 150);
		}
		return (e, t) => (O(), U("div", h8, [L("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: W(S)("rechnungswerk", "Produkt wählen oder suchen\xA0…"),
			onInput: t[0] ||= (e) => function(e) {
				a.value = e, o.value = u(e), s.value = o.value.length > 0;
			}(e.target.value),
			onFocus: d,
			onClick: d,
			onBlur: f
		}, null, 40, g8), s.value && o.value.length > 0 ? (O(), U("div", _8, [L("div", v8, K(l.value), 1), L("ul", y8, [(O(!0), U(P, null, Y(o.value, (e) => (O(), U("li", {
			key: e.id,
			class: "product-picker__item",
			onMousedown: j((t) => function(e) {
				a.value = "", o.value = [], s.value = !1, i("select", e);
			}(e), ["prevent"])
		}, [L("strong", null, K(e.name), 1), L("span", x8, K([`${rv(e.defaultPriceE4)} €`, e.defaultUnitLabel || S("rechnungswerk", u4[e.defaultUnitCode])].filter(Boolean).join(" · ")), 1)], 40, b8))), 128))])])) : B("", !0)]));
	}
}), [["__scopeId", "data-v-defbe2a7"]]);
// src/types/editor.ts
function C8(e = 1900) {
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
function w8(e) {
	return {
		productId: e.productId,
		name: e.name,
		description: e.description ?? "",
		quantity: T0(e.quantity),
		unitCode: e.unitCode,
		unitLabel: e.unitLabel ?? "",
		priceInput: rv(e.unitPriceE4),
		taxRateBp: e.taxRateBp
	};
}
// src/utils/invoiceCalc.ts
var T8 = (e) => Math.sign(e) * Math.round(Math.abs(e));
function E8(e, t) {
	let n = S0(e);
	return n === null ? 0 : T8(Math.round(Number(n) * 1e3) * t / 1e5);
}
function ex(e, t = !1, n = 0) {
	let r = /* @__PURE__ */ new Map(), i = 0;
	for (let t of e) {
		let e = Number(t.taxRateBp), n = Number(t.lineTotalCents);
		i += n, r.set(e, (r.get(e) ?? 0) + n);
	}
	let a = [...r.entries()].sort((e, t) => e[0] - t[0]).map(([e, n]) => ({
		rateBp: e,
		netCents: n,
		taxCents: t ? 0 : T8(n * e / 1e4)
	})), o = a.reduce((e, t) => e + t.taxCents, 0);
	return {
		subtotalCents: i,
		taxBreakdown: a,
		totalCents: i + o + n,
		roundingAdjustmentCents: n
	};
}
// src/components/InvoiceItemsTable.vue?vue&type=script&setup=true&lang.ts
var tx = { class: "rw-table-wrap" }, nx = { class: "rw-table rw-table--positions" }, rx = {
	key: 0,
	class: "rw-col-actions"
}, ix = { class: "num" }, ax = { class: "num" }, ox = { class: "num" }, sx = { class: "rw-sum" }, cx = { key: 0 }, lx = { class: "rw-pos-main" }, ux = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], dx = { class: "num" }, fx = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], px = ["onUpdate:modelValue", "disabled"], mx = ["value"], hx = { class: "num" }, gx = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], _x = { class: "num" }, vx = ["onUpdate:modelValue", "disabled"], yx = ["value"], bx = { class: "rw-sum" }, xx = {
	key: 0,
	class: "num"
}, Sx = {
	key: 0,
	class: "rw-pos-desc"
}, Cx = ["colspan"], wx = { class: "rw-sub-row" }, Tx = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder",
	"title"
], Ex = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], e5 = { key: 0 }, t5 = ["colspan"], n5 = {
	key: 1,
	class: "rw-toolbar"
}, r5 = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "InvoiceItemsTable",
	props: /*@__PURE__*/ tr({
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
		let n = ue(e, "items"), r = e3(), a = e, o = t(() => n.value.some((e) => e.taxRateBp === 0)), s = (e) => E8(e.quantity, iv(e.priceInput));
		T(() => a.smallBusiness, (e) => {
			if (e) for (let e of n.value) e.taxRateBp = 0;
		}, { immediate: !0 });
		let c = gs();
		function l() {
			c.push({ name: "products" });
		}
		function u() {
			var e;
			let t = n.value.length - 1;
			return t >= 0 && (e = n.value[t]).name.trim() === "" && e.description.trim() === "" ? t : -1;
		}
		function d() {
			u() === -1 && n.value.push(C8(a.smallBusiness ? 0 : a.defaultTaxRateBp ?? 1900));
		}
		function f(e) {
			let t = function(e, t) {
				return {
					productId: e.id,
					name: e.name,
					description: e.description ?? "",
					quantity: "1",
					unitCode: e.defaultUnitCode,
					unitLabel: e.defaultUnitLabel ?? "",
					priceInput: rv(e.defaultPriceE4),
					taxRateBp: t ? 0 : e.defaultTaxRateBp
				};
			}(e, a.smallBusiness ?? !1), r = u();
			r === -1 ? n.value.push(t) : n.value.splice(r, 1, t);
		}
		return (t, a) => (O(), U("div", null, [
			L("div", tx, [L("table", nx, [
				L("colgroup", null, [
					a[0] ||= L("col", null, null, -1),
					a[1] ||= L("col", { class: "rw-col-qty" }, null, -1),
					a[2] ||= L("col", { class: "rw-col-unit" }, null, -1),
					a[3] ||= L("col", { class: "rw-col-price" }, null, -1),
					a[4] ||= L("col", { class: "rw-col-tax" }, null, -1),
					a[5] ||= L("col", { class: "rw-col-sum" }, null, -1),
					e.readonly ? B("", !0) : (O(), U("col", rx))
				]),
				L("thead", null, [L("tr", null, [
					L("th", null, K(W(S)("rechnungswerk", "Bezeichnung")), 1),
					L("th", ix, K(W(S)("rechnungswerk", "Menge")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Einheit")), 1),
					L("th", ax, K(W(S)("rechnungswerk", "Einzelpreis (€)")), 1),
					L("th", ox, K(W(S)("rechnungswerk", "USt")), 1),
					L("th", sx, K(W(S)("rechnungswerk", "Summe netto")), 1),
					e.readonly ? B("", !0) : (O(), U("th", cx))
				])]),
				L("tbody", null, [(O(!0), U(P, null, Y(n.value, (t, a) => (O(), U(P, { key: a }, [L("tr", lx, [
					L("td", null, [i(L("input", {
						"onUpdate:modelValue": (e) => t.name = e,
						class: "rw-input",
						type: "text",
						readonly: e.readonly,
						placeholder: W(S)("rechnungswerk", "Leistung")
					}, null, 8, ux), [[H, t.name]])]),
					L("td", dx, [i(L("input", {
						"onUpdate:modelValue": (e) => t.quantity = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => function(e) {
							let t = S0(e.quantity);
							t !== null && (e.quantity = w0(t));
						}(t)
					}, null, 40, fx), [[H, t.quantity]])]),
					L("td", null, [i(L("select", {
						"onUpdate:modelValue": (e) => t.unitCode = e,
						class: "rw-input",
						disabled: e.readonly
					}, [(O(!0), U(P, null, Y(W(l4), (e) => (O(), U("option", {
						key: e,
						value: e
					}, K(W(S)("rechnungswerk", W(u4)[e])), 9, mx))), 128))], 8, px), [[oe, t.unitCode]])]),
					L("td", hx, [i(L("input", {
						"onUpdate:modelValue": (e) => t.priceInput = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => function(e) {
							C0(e.priceInput) !== null && (e.priceInput = rv(iv(e.priceInput)));
						}(t)
					}, null, 40, gx), [[H, t.priceInput]])]),
					L("td", _x, [i(L("select", {
						"onUpdate:modelValue": (e) => t.taxRateBp = e,
						class: "rw-input",
						disabled: e.readonly || e.smallBusiness
					}, [(O(!0), U(P, null, Y(W(r).rateOptions(t.taxRateBp), (e) => (O(), U("option", {
						key: e.rateBp,
						value: e.rateBp
					}, K(e.rateBp === 0 ? W(S)("rechnungswerk", "0 % (Nullsteuersatz)") : W(ov)(e.rateBp)), 9, yx))), 128))], 8, vx), [[
						oe,
						t.taxRateBp,
						void 0,
						{ number: !0 }
					]])]),
					L("td", bx, K(W($)(s(t))), 1),
					e.readonly ? B("", !0) : (O(), U("td", xx, [V(W(J), {
						variant: "tertiary",
						"aria-label": W(S)("rechnungswerk", "Position entfernen"),
						onClick: (e) => function(e) {
							n.value.splice(e, 1);
						}(a)
					}, {
						icon: X(() => [V(v6, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])]))
				]), !e.readonly || t.description || t.unitLabel ? (O(), U("tr", Sx, [L("td", { colspan: e.readonly ? 6 : 7 }, [L("div", wx, [!e.readonly || t.unitLabel ? i((O(), U("input", {
					key: 0,
					"onUpdate:modelValue": (e) => t.unitLabel = e,
					class: "rw-input rw-input--sub rw-unit-label",
					type: "text",
					maxlength: "64",
					readonly: e.readonly,
					placeholder: W(S)("rechnungswerk", "eigene Einheit"),
					title: W(S)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF; in der E-Rechnung wird die Einheit generisch (Stück) abgebildet.")
				}, null, 8, Tx)), [[H, t.unitLabel]]) : B("", !0), !e.readonly || t.description ? i((O(), U("input", {
					key: 1,
					"onUpdate:modelValue": (e) => t.description = e,
					class: "rw-input rw-input--sub rw-desc",
					type: "text",
					readonly: e.readonly,
					placeholder: W(S)("rechnungswerk", "Beschreibung (optional)")
				}, null, 8, Ex)), [[H, t.description]]) : B("", !0)])], 8, Cx)])) : B("", !0)], 64))), 128)), n.value.length === 0 ? (O(), U("tr", e5, [L("td", {
					colspan: e.readonly ? 6 : 7,
					class: "rw-muted empty-row"
				}, K(W(S)("rechnungswerk", "Noch keine Positionen.")), 9, t5)])) : B("", !0)])
			])]),
			!e.readonly && !e.smallBusiness && !e.specialTaxCase && o.value ? (O(), q(W(Q), {
				key: 0,
				type: "info",
				text: W(S)("rechnungswerk", "0 % ist der Nullsteuersatz (z. B. Photovoltaik nach § 12 Abs. 3 UStG). Für steuerfreie Umsätze den Steuerfall „Steuerfrei im Inland“ wählen.")
			}, null, 8, ["text"])) : B("", !0),
			e.readonly ? B("", !0) : (O(), U("div", n5, [V(W(J), { onClick: d }, {
				icon: X(() => [V(vv, { size: 20 })]),
				default: X(() => [F(" " + K(W(S)("rechnungswerk", "Position hinzufügen")), 1)]),
				_: 1
			}), e.products.length > 0 ? (O(), q(S8, {
				key: 0,
				products: e.products,
				onSelect: f
			}, null, 8, ["products"])) : (O(), q(W(J), {
				key: 1,
				variant: "tertiary",
				onClick: l
			}, {
				icon: X(() => [V(ud, { size: 20 })]),
				default: X(() => [F(" " + K(W(S)("rechnungswerk", "Noch keine Produkte angelegt")), 1)]),
				_: 1
			}))]))
		]));
	}
}), [["__scopeId", "data-v-7006ffdd"]]), i5 = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"aria-valuenow"
], a5 = ["height", "width"], o5 = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], s5 = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], c5 = {
	key: 1,
	class: "progress-bar-container"
}, l5 = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"value"
], u5 = {
	key: 0,
	"aria-hidden": "true",
	class: "progress-bar__value"
}, d5 = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-grid-baseline")), f5 = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-clickable-area")), p5 = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--clickable-area-small")), m5 = /* @__PURE__ */ Ct(/* @__PURE__ */ G({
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
		ot((e) => ({
			v737c16c0: e.color,
			v0630ed12: a.value
		}));
		let n = e, r = t(() => Math.max(0, Math.min(100, n.value)) / 100), i = t(() => typeof n.size == "number" ? Math.round(n.size) : n.type === "circular" ? n.size === "medium" ? f5 : p5 : n.size === "medium" ? 1.5 * d5 : d5), a = t(() => `${i.value}px`), o = t(() => Math.max(d5, i.value / f5 * d5)), s = t(() => i.value / 2), c = t(() => i.value / 2 - o.value), l = t(() => c.value * 2 * Math.PI);
		return (t, n) => e.type === "circular" ? (O(), U("span", {
			key: 0,
			class: R(["progress-bar progress-bar--circular", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			"aria-valuenow": e.value,
			role: "progressbar"
		}, [(O(), U("svg", {
			height: i.value,
			width: i.value
		}, [L("circle", {
			stroke: "currentColor",
			fill: "transparent",
			"stroke-dasharray": `${r.value * l.value} ${(1 - r.value) * l.value}`,
			"stroke-dashoffset": .25 * l.value,
			"stroke-width": o.value,
			r: c.value,
			cx: s.value,
			cy: s.value
		}, null, 8, o5), L("circle", {
			stroke: "var(--color-background-darker)",
			fill: "transparent",
			"stroke-dasharray": `${(1 - r.value) * l.value} ${r.value * l.value}`,
			"stroke-dashoffset": (.25 - r.value) * l.value,
			"stroke-width": o.value,
			r: c.value,
			cx: s.value,
			cy: s.value
		}, null, 8, s5)], 8, a5))], 10, i5)) : (O(), U("div", c5, [L("progress", {
			class: R(["progress-bar progress-bar--linear vue", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			value: e.value,
			max: "100"
		}, null, 10, l5), e.showValue ? (O(), U("span", u5, K(e.value) + "%", 1)) : B("", !0)]));
	}
}), [["__scopeId", "data-v-461c5031"]]), h5 = {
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
}, g5 = ["aria-hidden", "aria-label"], _5 = [
	"fill",
	"width",
	"height"
], v5 = { key: 0 }, y5 = /*#__PURE__*/ Z(h5, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon paperclip-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", v5, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M16.5,6V17.5A4,4 0 0,1 12.5,21.5A4,4 0 0,1 8.5,17.5V5A2.5,2.5 0 0,1 11,2.5A2.5,2.5 0 0,1 13.5,5V15.5A1,1 0 0,1 12.5,16.5A1,1 0 0,1 11.5,15.5V6H10V15.5A2.5,2.5 0 0,0 12.5,18A2.5,2.5 0 0,0 15,15.5V5A4,4 0 0,0 11,1A4,4 0 0,0 7,5V17.5A5.5,5.5 0 0,0 12.5,23A5.5,5.5 0 0,0 18,17.5V6H16.5Z" }, null, -1)], 8, _5))], 16, g5);
}]]);
// src/api/attachments.ts
function b5(e, t) {
	return `/${{
		invoice: "invoices",
		quote: "quotes",
		recurring: "recurring"
	}[e]}/${t}/attachments`;
}
var x5 = (e, t) => Cp(b5(e, t)), S5 = (e, t, n, r) => tm(b5(e, t), n, r), C5 = (e, t, n) => em(`${b5(e, t)}?name=${encodeURIComponent(n)}`), w5 = [
	"B",
	"kB",
	"MB",
	"GB",
	"TB"
];
function T5(e) {
	if (!Number.isFinite(e) || e <= 0) return `0 ${w5[0]}`;
	let t = e, n = 0;
	for (; t >= 1024 && n < w5.length - 1;) t /= 1024, n++;
	return `${new Intl.NumberFormat(ge(), { maximumFractionDigits: n === 0 ? 0 : 1 }).format(t)} ${w5[n]}`;
}
// src/stores/attachmentStore.ts
function E5(e, t) {
	return `${e}:${t}`;
}
function e7(e, t) {
	return e.name.localeCompare(t.name);
}
function t7(e) {
	let t = e?.message;
	return t !== void 0 && t !== "" ? t : S("rechnungswerk", "Der Vorgang ist fehlgeschlagen.");
}
var n7 = wi("attachments", () => {
	let e = M({}), t = M(null), n = M({}), r = M({}), i = M({});
	return {
		byDocument: e,
		limits: t,
		uploads: n,
		errors: r,
		attachmentsFor: function(t, n) {
			return e.value[E5(t, n)] ?? [];
		},
		errorsFor: function(e, t) {
			return r.value[E5(e, t)] ?? "";
		},
		isLoading: function(e, t) {
			return i.value[E5(e, t)] === !0;
		},
		isUploading: function(e, t) {
			return (n.value[E5(e, t)] ?? []).length > 0;
		},
		pendingUploadsFor: function(e, t) {
			return n.value[E5(e, t)] ?? [];
		},
		load: async function(n, a) {
			let o = E5(n, a);
			i.value[o] = !0;
			try {
				let i = await x5(n, a);
				e.value[o] = [...i.attachments].sort(e7), t.value = i.limits, delete r.value[o];
			} catch (e) {
				r.value[o] = t7(e);
			} finally {
				i.value[o] = !1;
			}
		},
		upload: async function(i, a, o) {
			let s = E5(i, a);
			for (let c of o) {
				let o = c.name.includes(".") ? c.name.split(".").pop().toLowerCase() : "";
				if (t.value !== null && !t.value.extensions.includes(o)) {
					r.value[s] = S("rechnungswerk", "Dieser Dateityp ist nicht erlaubt.");
					continue;
				}
				if (t.value !== null && c.size > t.value.maxFileSize) {
					r.value[s] = S("rechnungswerk", "Die Datei überschreitet die Grenze von {size}.", { size: T5(t.value.maxFileSize) });
					continue;
				}
				n.value[s] = [...n.value[s] ?? [], {
					fileName: c.name,
					progress: 0
				}];
				let l = n.value[s][n.value[s].length - 1];
				try {
					let t = await S5(i, a, c, (e) => {
						l.progress = e;
					});
					e.value[s] = [...e.value[s] ?? [], t].sort(e7), delete r.value[s];
				} catch (e) {
					let t = e;
					r.value[s] = t.status === 413 ? S("rechnungswerk", "Die Datei überschreitet die Grenze des Servers.") : t7(e);
				} finally {
					n.value[s] = n.value[s].filter((e) => e !== l);
				}
			}
		},
		remove: async function(t, n, i) {
			let a = E5(t, n);
			try {
				await C5(t, n, i), e.value[a] = (e.value[a] ?? []).filter((e) => e.name !== i), delete r.value[a];
			} catch (e) {
				r.value[a] = t7(e);
			}
		}
	};
}), r7 = { class: "attachments" }, i7 = {
	key: 1,
	class: "attachments__list"
}, a7 = { class: "attachments__name" }, o7 = { class: "attachments__size" }, s7 = {
	key: 2,
	class: "attachments__hint"
}, c7 = {
	key: 3,
	class: "attachments__pending"
}, l7 = { class: "attachments__name" }, u7 = {
	key: 5,
	class: "attachments__limits"
}, d7 = ["accept"], f7 = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "DocumentAttachments",
	props: {
		kind: {},
		documentId: {},
		readonly: { type: Boolean }
	},
	setup(e) {
		let n = e, r = n7(), i = M(null), a = t(() => r.attachmentsFor(n.kind, n.documentId)), o = t(() => r.pendingUploadsFor(n.kind, n.documentId)), s = t(() => r.errorsFor(n.kind, n.documentId)), c = t(() => r.isLoading(n.kind, n.documentId)), l = t(() => (r.limits?.extensions ?? []).map((e) => `.${e}`).join(","));
		T(() => n.documentId, () => {
			r.load(n.kind, n.documentId);
		}, { immediate: !0 });
		function u() {
			i.value?.click();
		}
		function d(e) {
			let t = e.target, i = Array.from(t.files ?? []);
			t.value = "", i.length > 0 && r.upload(n.kind, n.documentId, i);
		}
		return (t, f) => (O(), U("div", r7, [
			c.value ? (O(), q(W(we), {
				key: 0,
				size: 22
			})) : a.value.length > 0 ? (O(), U("ul", i7, [(O(!0), U(P, null, Y(a.value, (t) => (O(), U("li", {
				key: t.name,
				class: "attachments__item"
			}, [
				L("span", a7, K(t.name), 1),
				L("span", o7, K(W(T5)(t.size)), 1),
				e.readonly ? B("", !0) : (O(), q(W(J), {
					key: 0,
					variant: "tertiary",
					"aria-label": W(S)("rechnungswerk", "Anhang {name} entfernen", { name: t.name }),
					onClick: (e) => function(e) {
						r.remove(n.kind, n.documentId, e);
					}(t.name)
				}, {
					icon: X(() => [V(v6, { size: 20 })]),
					_: 1
				}, 8, ["aria-label", "onClick"]))
			]))), 128))])) : s.value ? B("", !0) : (O(), U("p", s7, K(W(S)("rechnungswerk", "Noch keine Anhänge. Sie werden bei jedem Kundenversand als zusätzliche Dateien mitgesendet.")), 1)),
			o.value.length > 0 ? (O(), U("div", c7, [(O(!0), U(P, null, Y(o.value, (e) => (O(), U("div", {
				key: e.fileName,
				class: "attachments__pending-row"
			}, [L("span", l7, K(e.fileName), 1), V(W(m5), {
				value: e.progress,
				size: 8
			}, null, 8, ["value"])]))), 128))])) : B("", !0),
			s.value ? (O(), q(W(Q), {
				key: 4,
				type: "error",
				text: s.value
			}, null, 8, ["text"])) : B("", !0),
			!e.readonly && W(r).limits !== null ? (O(), U("p", u7, K(W(S)("rechnungswerk", "Je Beleg höchstens {count} Anhänge, zusammen {total}; pro Datei maximal {size}.", {
				count: W(r).limits.maxCount,
				total: W(T5)(W(r).limits.maxTotalSize),
				size: W(T5)(W(r).limits.maxFileSize)
			})), 1)) : B("", !0),
			e.readonly ? B("", !0) : (O(), q(W(J), {
				key: 6,
				variant: "secondary",
				onClick: u
			}, {
				icon: X(() => [V(y5, { size: 20 })]),
				default: X(() => [F(" " + K(W(S)("rechnungswerk", "Datei hinzufügen")), 1)]),
				_: 1
			})),
			L("input", {
				ref_key: "fileInput",
				ref: i,
				type: "file",
				multiple: "",
				class: "attachments__file-input",
				accept: l.value,
				onChange: d
			}, null, 40, d7)
		]));
	}
}), [["__scopeId", "data-v-23d048aa"]]), p7 = {
	invoice: "Rechnung",
	quote: "Angebot",
	cancellation: "Stornorechnung",
	recurring_template: "Serienvorlage",
	order: "Auftrag"
}, m7 = {
	invoice: "Ihre Rechnung",
	quote: "Ihr Angebot",
	cancellation: "Ihre Stornorechnung",
	recurring_template: "Ihre Serienvorlage",
	order: "Ihr Auftrag"
};
function h7(e, t) {
	let n = (t ?? "").trim();
	return n === "" ? m7[e] : `${p7[e]} ${n}`;
}
var g7 = h7("invoice", "{rechnungsnummer}"), _7 = { class: "send-modal" }, v7 = { class: "send-modal__hint" }, y7 = { class: "field" }, b7 = { class: "field" }, x7 = { class: "field" }, S7 = {
	key: 0,
	class: "attachments-block"
}, C7 = { class: "attachments-block__label" }, w7 = { class: "actions" }, T7 = /*#__PURE__*/ Z(/* @__PURE__ */ G({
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
		let r = e, a = n7(), o = t(() => r.kind === "quote"), s = t(() => o.value ? "quote" : "invoice"), c = t(() => r.invoice?.id ?? null), l = t(() => c.value === null ? 0 : a.attachmentsFor(s.value, c.value).length), u = t(() => c.value !== null && a.isUploading(s.value, c.value)), d = t(() => o.value ? S("rechnungswerk", "Angebot an Kunde senden") : S("rechnungswerk", "Rechnung an Kunde senden")), f = t(() => l.value === 1 ? o.value ? S("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu 1 weiterer Anhang.") : S("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu 1 weiterer Anhang.") : l.value > 1 ? o.value ? S("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu {count} weitere Anhänge.", { count: l.value }) : S("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu {count} weitere Anhänge.", { count: l.value }) : o.value ? S("rechnungswerk", "Das Angebot wird als PDF angehängt.") : S("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt.")), p = n, m = M(null), h = ie({
			to: "",
			subject: "",
			body: ""
		}), g = t(() => /\S+@\S+\.\S+/.test(h.to.trim()) && h.subject.trim() !== "");
		T(() => r.open, (e) => {
			if (!e) return;
			let t = r.invoice;
			h.to = t?.recipientEmail ?? "", h.subject = h7(t?.invoiceType ?? (o.value ? "quote" : "invoice"), t?.number), h.body = r.defaultBody, sn(() => m.value?.focus());
		}, { immediate: !0 });
		function _() {
			g.value && p("send", {
				to: h.to.trim(),
				subject: h.subject.trim(),
				body: h.body
			});
		}
		return (t, n) => e.open ? (O(), q(W(dr), {
			key: 0,
			name: d.value,
			onKeydown: n[4] ||= ut((e) => W(ug)(e, () => t.$emit("close")), ["esc"]),
			onClose: n[5] ||= (e) => t.$emit("close")
		}, {
			default: X(() => [L("div", _7, [
				L("h2", null, K(d.value), 1),
				L("p", v7, K(f.value), 1),
				L("label", y7, [L("span", null, K(W(S)("rechnungswerk", "Empfänger-E-Mail")) + " *", 1), i(L("input", {
					ref_key: "toInput",
					ref: m,
					"onUpdate:modelValue": n[0] ||= (e) => h.to = e,
					class: "input",
					type: "email"
				}, null, 512), [[H, h.to]])]),
				L("label", b7, [L("span", null, K(W(S)("rechnungswerk", "Betreff")) + " *", 1), i(L("input", {
					"onUpdate:modelValue": n[1] ||= (e) => h.subject = e,
					class: "input",
					type: "text"
				}, null, 512), [[H, h.subject]])]),
				L("label", x7, [L("span", null, K(W(S)("rechnungswerk", "Nachricht")), 1), i(L("textarea", {
					"onUpdate:modelValue": n[2] ||= (e) => h.body = e,
					class: "input",
					rows: "6"
				}, null, 512), [[H, h.body]])]),
				c.value === null ? B("", !0) : (O(), U("div", S7, [L("span", C7, K(W(S)("rechnungswerk", "Anhänge für den Kundenversand")), 1), V(f7, {
					kind: s.value,
					documentId: c.value
				}, null, 8, ["kind", "documentId"])])),
				L("div", w7, [V(W(J), { onClick: n[3] ||= (e) => t.$emit("close") }, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), V(W(J), {
					variant: "primary",
					disabled: e.saving || !g.value || u.value,
					onClick: _
				}, {
					icon: X(() => [V(C6, { size: 20 })]),
					default: X(() => [F(" " + K(W(S)("rechnungswerk", "Senden")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : B("", !0);
	}
}), [["__scopeId", "data-v-dc9c3951"]]), E7 = { class: "rw-form-row" }, e9 = { class: "rw-field" }, t9 = ["value", "disabled"], n9 = { value: "draft" }, r9 = { value: "commit" }, i9 = { value: "commit_send" }, a9 = { class: "rw-form-row" }, o9 = { class: "rw-field" }, s9 = ["value", "readonly"], c9 = { class: "rw-form-row" }, l9 = { class: "rw-field" }, u9 = ["value", "readonly"], d9 = { class: "rw-hint" }, f9 = { class: "rw-hint" }, p9 = /* @__PURE__ */ G({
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
	setup(e, { emit: n }) {
		let r = e, i = n, a = t(() => [
			r.mode === "commit_send" ? S("rechnungswerk", "Zu jedem Termin wird die Rechnung ohne weitere Prüfung festgeschrieben und an den Kunden gesendet.") : S("rechnungswerk", "Zu jedem Termin wird die Rechnung ohne weitere Prüfung festgeschrieben."),
			S("rechnungswerk", "Sie erhält ihre endgültige Nummer und kann danach nur noch storniert werden."),
			...r.datev ? [S("rechnungswerk", "Sie wird automatisch an DATEV übergeben.")] : [],
			S("rechnungswerk", "Nachgeholte Termine bleiben Entwürfe.")
		].join(" "));
		return (t, n) => (O(), U("div", null, [
			L("div", E7, [L("label", e9, [L("span", null, K(W(S)("rechnungswerk", "Zum Termin")), 1), L("select", {
				class: "rw-input",
				"data-test": "recurring-mode",
				value: e.mode,
				disabled: e.readonly,
				onChange: n[0] ||= (e) => function(e) {
					i("update:mode", e), e === "commit_send" && (r.mailSubject?.trim() || i("update:mailSubject", r.defaultSubject), r.mailBody?.trim() || i("update:mailBody", r.defaultBody));
				}(e.target.value)
			}, [
				L("option", n9, K(W(S)("rechnungswerk", "Nur Entwurf anlegen")), 1),
				L("option", r9, K(W(S)("rechnungswerk", "Rechnung festschreiben")), 1),
				L("option", i9, K(W(S)("rechnungswerk", "Rechnung festschreiben und an den Kunden senden")), 1)
			], 40, t9)])]),
			e.mode === "draft" ? (O(), q(W(Q), {
				key: 0,
				type: "info",
				text: W(S)("rechnungswerk", "Zu jedem Termin entsteht automatisch ein Rechnungsentwurf. Eine Person prüft ihn und schreibt ihn fest.")
			}, null, 8, ["text"])) : (O(), q(W(Q), {
				key: 1,
				type: "warning",
				text: a.value
			}, null, 8, ["text"])),
			e.mode === "commit_send" ? (O(), U(P, { key: 2 }, [
				e.recipientEmail.trim() === "" ? (O(), q(W(Q), {
					key: 0,
					type: "error",
					text: W(S)("rechnungswerk", "Zum automatischen Senden fehlt die E-Mail-Adresse des Empfängers.")
				}, null, 8, ["text"])) : B("", !0),
				L("div", a9, [L("label", o9, [L("span", null, K(W(S)("rechnungswerk", "Betreff der E-Mail")), 1), L("input", {
					class: "rw-input",
					type: "text",
					maxlength: "255",
					"data-test": "recurring-mail-subject",
					value: e.mailSubject ?? "",
					readonly: e.readonly,
					onInput: n[1] ||= (e) => i("update:mailSubject", e.target.value)
				}, null, 40, s9)])]),
				L("div", c9, [L("label", l9, [L("span", null, K(W(S)("rechnungswerk", "Nachricht")), 1), L("textarea", {
					class: "rw-input",
					rows: "6",
					maxlength: "10000",
					"data-test": "recurring-mail-body",
					value: e.mailBody ?? "",
					readonly: e.readonly,
					onInput: n[2] ||= (e) => i("update:mailBody", e.target.value)
				}, null, 40, u9)])]),
				L("p", d9, K(W(S)("rechnungswerk", "Bei einem verknüpften Kunden geht die E-Mail an die Adresse, die am Termin im Kundenstamm steht.")), 1),
				L("p", f9, K(W(S)("rechnungswerk", "Platzhalter wie im Zeitplan, dazu {placeholder}. Bleibt ein Feld leer, gilt der Wortlaut des Versanddialogs.", { placeholder: "{rechnungsnummer}" })), 1)
			], 64)) : B("", !0)
		]));
	}
}), m9 = (e) => gm(`/mandates?customerId=${encodeURIComponent(String(e))}`), h9 = async (e, t = "") => {
	let n = (e) => {
		let n = new URLSearchParams({
			...e,
			status: "active",
			limit: "500"
		});
		return t.trim() !== "" && n.set("q", t.trim()), gm(`/mandates?${n.toString()}`);
	};
	return (await Promise.all([...e === null ? [] : [n({ customerId: String(e) })], n({ withoutCustomer: "1" })])).flat().filter((e) => e.status === "active");
}, g9 = (e) => wp(`/mandates/${e}/revoke`, {}), _9 = { class: "rw-payment-method" }, v9 = {
	key: 0,
	class: "rw-payment-method__frozen"
}, y9 = { class: "rw-payment-method__status" }, b9 = { class: "rw-form-row" }, x9 = { class: "rw-field" }, S9 = ["value"], C9 = ["value"], w9 = {
	key: 0,
	class: "rw-field"
}, T9 = ["value"], E9 = { value: "" }, eS = ["value"], tS = {
	key: 0,
	class: "rw-field rw-payment-method__search"
}, nS = {
	key: 1,
	class: "rw-hint rw-payment-method__warn"
}, rS = {
	key: 2,
	class: "rw-hint rw-payment-method__warn"
}, iS = {
	key: 3,
	class: "rw-hint"
}, aS = /*#__PURE__*/ Z(/* @__PURE__ */ G({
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
	setup(e, { emit: n }) {
		let r = e, a = n, o = M([]), s = M(!1), c = M(!1), l = M(""), u = M(!1), d = !1, f = 0, p, m = t(() => s0() || r.method === "sepa_dd" ? [
			"transfer",
			"cash",
			"sepa_dd"
		] : ["transfer", "cash"]);
		function h(e) {
			return e === "sepa_dd" ? S("rechnungswerk", "SEPA-Lastschrift") : e === "cash" ? S("rechnungswerk", "Bargeld") : S("rechnungswerk", "Überweisung");
		}
		function g(e) {
			if (a("update:method", e), e !== "sepa_dd") {
				a("update:mandateId", null);
				return;
			}
			d = !0, a("update:discountTerms", "");
			let t = Number.parseInt(String(r.paymentTermDays), 10);
			(Number.isNaN(t) || t < r.prenoticeDays) && a("update:paymentTermDays", r.prenoticeDays);
		}
		async function _() {
			if (r.readonly || r.method !== "sepa_dd") return;
			let e = ++f, t;
			s.value = !1;
			try {
				t = await h9(r.customerId, l.value);
			} catch {
				e === f && (c.value = !0, s.value = !0);
				return;
			}
			if (e !== f) return;
			c.value = !1, o.value = t, s.value = !0;
			let n = d;
			d = !1;
			let i = l.value.trim() === "" && t.length < 500 && r.mandateId !== null && !t.some((e) => e.id === r.mandateId), u = t.length === 1 && t[0].customerId === r.customerId ? t[0].id : null;
			n && (r.mandateId === null || i) && u !== null ? a("update:mandateId", u) : i && a("update:mandateId", null);
		}
		return T(() => [
			r.method,
			r.customerId,
			am.value
		], (e, t) => {
			t !== void 0 && (e[1] !== t[1] || e[2] !== t[2]) && (d = !0), t !== void 0 && e[2] !== t[2] && (o.value = []), _();
		}, { immediate: !0 }), T(l, (e) => {
			e.trim() !== "" && (u.value = !0), clearTimeout(p), p = setTimeout(_, 300);
		}), _r(() => clearTimeout(p)), (t, n) => {
			var r;
			return O(), U("div", _9, [e.readonly ? (O(), U("p", v9, [
				L("span", null, K(W(S)("rechnungswerk", "Zahlungsart")) + ": " + K(h(e.method)), 1),
				e.method === "sepa_dd" && e.directDebit ? (O(), U(P, { key: 0 }, [n[4] ||= L("br", null, null, -1), F(" " + K(W(S)("rechnungswerk", "Mandat {reference}, Konto {iban}, Gläubiger-ID {creditor}", {
					reference: e.directDebit.mandateReference ?? "—",
					iban: e.directDebit.ibanMasked ?? "—",
					creditor: e.directDebit.creditorId ?? "—"
				})), 1)], 64)) : B("", !0),
				e.method === "sepa_dd" && e.directDebit?.status ? (O(), U(P, { key: 1 }, [
					n[5] ||= L("br", null, null, -1),
					L("span", y9, K((r = e.directDebit.status) === "scheduled" ? S("rechnungswerk", "In einer offenen Sammeldatei eingeplant") : r === "submitted" ? S("rechnungswerk", "Bei der Bank eingereicht") : S("rechnungswerk", "Zurückgegeben (Rücklastschrift)")), 1),
					e.canRecordReturn && e.directDebit.status === "submitted" ? (O(), q(W(J), {
						key: 0,
						class: "rw-return",
						variant: "tertiary",
						onClick: n[0] ||= (e) => a("recordReturn")
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Als Rücklastschrift erfassen")), 1)]),
						_: 1
					})) : B("", !0)
				], 64)) : B("", !0)
			])) : (O(), U(P, { key: 1 }, [
				L("div", b9, [L("label", x9, [L("span", null, K(W(S)("rechnungswerk", "Zahlungsart")), 1), L("select", {
					class: "rw-input",
					value: e.method,
					onChange: n[1] ||= (e) => g(e.target.value)
				}, [(O(!0), U(P, null, Y(m.value, (e) => (O(), U("option", {
					key: e,
					value: e
				}, K(h(e)), 9, C9))), 128))], 40, S9)]), e.method === "sepa_dd" ? (O(), U("label", w9, [L("span", null, K(W(S)("rechnungswerk", "Mandat")), 1), L("select", {
					class: "rw-input",
					value: e.mandateId ?? "",
					onChange: n[2] ||= (e) => function(e) {
						a("update:mandateId", e === "" ? null : Number(e));
					}(e.target.value)
				}, [L("option", E9, K(W(S)("rechnungswerk", "— Mandat wählen —")), 1), (O(!0), U(P, null, Y(o.value, (e) => (O(), U("option", {
					key: e.id,
					value: e.id
				}, K(function(e) {
					let t = e.scheme === "B2B" ? S("rechnungswerk", "Firmenlastschrift") : S("rechnungswerk", "Basislastschrift");
					return `${e.reference} · ${e.accountHolder} · ${e.ibanMasked} · ${t}`;
				}(e)), 9, eS))), 128))], 40, T9)])) : B("", !0)]),
				e.method === "sepa_dd" && (e.customerId === null || u.value || o.value.length >= W(500)) ? (O(), U("label", tS, [L("span", null, K(W(S)("rechnungswerk", "Mandat suchen (Referenz oder Kontoinhaber)")), 1), i(L("input", {
					"onUpdate:modelValue": n[3] ||= (e) => l.value = e,
					class: "rw-input",
					type: "search",
					maxlength: "70"
				}, null, 512), [[H, l.value]])])) : B("", !0),
				e.method === "sepa_dd" && c.value ? (O(), U("p", nS, K(W(S)("rechnungswerk", "Die Mandate konnten nicht geladen werden. Die bisherige Auswahl bleibt erhalten.")), 1)) : e.method === "sepa_dd" && s.value && o.value.length === 0 ? (O(), U("p", rS, K(W(S)("rechnungswerk", "Kein verwendbares Mandat für diesen Empfänger. Mandate kommen über die Schnittstelle herein.")), 1)) : B("", !0),
				e.method === "sepa_dd" ? (O(), U("p", iS, K(W(S)("rechnungswerk", "Die Rechnung kündigt den Einzug an; eingezogen wird am Fälligkeitstag. Er muss mindestens {days} Tage nach dem Rechnungsdatum liegen.", { days: e.prenoticeDays })), 1)) : B("", !0)
			], 64))]);
		};
	}
}), [["__scopeId", "data-v-066eafd2"]]), oS = { class: "rw-field rw-return-field" }, sS = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "DebitReturnDialog",
	props: {
		open: { type: Boolean },
		number: {},
		sequenceType: {}
	},
	emits: ["close", "confirm"],
	setup(e, { emit: n }) {
		let r = e, a = n, o = M("");
		T(() => r.open, (e) => {
			e && (o.value = "");
		});
		let s = t(() => {
			let e = S("rechnungswerk", "Die Lastschrift für Rechnung {number} ist zurückgekommen? Die Rechnung wird wieder fällig, ein erfasster Zahlungseingang wird zurückgenommen. Das Mandat wird nicht verändert.", { number: r.number ?? "" });
			return r.sequenceType === "OOFF" || r.sequenceType === "FNAL" ? e + " " + S("rechnungswerk", "Es war ein einmaliger oder letztmaliger Einzug: Ein erneuter Einzug ist nicht möglich, es bleiben eine Überweisung durch den Kunden oder der Storno.") : e;
		});
		return (t, n) => (O(), q(th, {
			open: e.open,
			name: W(S)("rechnungswerk", "Rücklastschrift erfassen"),
			message: s.value,
			confirmLabel: W(S)("rechnungswerk", "Erfassen"),
			onClose: n[1] ||= (e) => a("close"),
			onConfirm: n[2] ||= (e) => a("confirm", o.value)
		}, {
			default: X(() => [L("label", oS, [L("span", null, K(W(S)("rechnungswerk", "Grund (optional, z. B. Rückgabecode der Bank)")), 1), i(L("input", {
				"onUpdate:modelValue": n[0] ||= (e) => o.value = e,
				class: "rw-input rw-return-reason",
				type: "text",
				maxlength: "140"
			}, null, 512), [[H, o.value]])])]),
			_: 1
		}, 8, [
			"open",
			"name",
			"message",
			"confirmLabel"
		]));
	}
}), [["__scopeId", "data-v-c5195574"]]), cS = (e = "") => gm("/direct-debits/due" + (e === "" ? "" : `?until=${encodeURIComponent(e)}`)), lS = () => gm("/sepa-batches"), uS = (e) => Cp(`/sepa-batches/${e}`), dS = (e, t) => wp("/sepa-batches", { data: hm({
	invoiceIds: e,
	scheme: t
}) }), fS = (e) => wp(`/sepa-batches/${e}/submit`, {}), pS = (e) => wp(`/sepa-batches/${e}/discard`, {}), mS = (e) => {
	let t = document.createElement("a");
	t.href = xp(`/sepa-batches/${e}/xml`), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, hS = (e, t) => wp(`/invoices/${e}/debit-return`, { data: { reason: t.trim() === "" ? null : t.trim() } });
// src/utils/debitReturn.ts
async function gS(e, t, n) {
	let r = await hS(e, n), i = t ?? `#${e}`;
	return r.cancelled ? S("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist storniert; ein erfasster Zahlungseingang bleibt stehen.", { number: i }) : r.paymentCleared ? S("rechnungswerk", "Rücklastschrift für {number} erfasst; der Zahlungseingang ist zurückgenommen. Die Rechnung ist wieder fällig.", { number: i }) : S("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist wieder fällig.", { number: i });
}
// src/utils/sendNotice.ts
function _S(e, t, n) {
	return e ? n === 1 ? S("rechnungswerk", "Angebot mit 1 Anhang an {to} gesendet.", { to: t }) : n > 1 ? S("rechnungswerk", "Angebot mit {count} Anhängen an {to} gesendet.", {
		to: t,
		count: n
	}) : S("rechnungswerk", "Angebot an {to} gesendet.", { to: t }) : n === 1 ? S("rechnungswerk", "Rechnung mit 1 Anhang an {to} gesendet.", { to: t }) : n > 1 ? S("rechnungswerk", "Rechnung mit {count} Anhängen an {to} gesendet.", {
		to: t,
		count: n
	}) : S("rechnungswerk", "Rechnung an {to} gesendet.", { to: t });
}
var vS = /* @__PURE__ */ new Set([
	"",
	"send_failed",
	"unknown"
]);
function yS(e, t = Date.now()) {
	return e.status !== "committed" || e.invoiceType === "quote" || !e.hasUploadMail ? !1 : e.datevStatus === "sending" ? function(e, t) {
		let n = e ? Date.parse(e) : NaN;
		return Number.isNaN(n) || t - n > 12e5;
	}(e.datevStatusAt ?? null, t) : vS.has(e.datevStatus ?? "");
}
// src/api/audit.ts
var bS = (e, t) => Cp(`/audit/documents/${e}?type=${encodeURIComponent(t)}`), xS = (e, t, n) => gm(`/audit?number=${encodeURIComponent(e)}&limit=${t}&offset=${n}`);
// src/utils/auditLabels.ts
function SS(e) {
	switch (e) {
		case "create": return S("rechnungswerk", "Angelegt");
		case "update": return S("rechnungswerk", "Geändert");
		case "delete": return S("rechnungswerk", "Gelöscht");
		case "recurring_pause": return S("rechnungswerk", "Serie angehalten");
		case "recurring_create": return S("rechnungswerk", "Rechnung aus Serie angelegt");
		case "recurring_automatic": return S("rechnungswerk", "Automatische Verarbeitung durch die Serie");
		case "recurring_takeover": return S("rechnungswerk", "Serie übernommen");
		case "recurring_resume": return S("rechnungswerk", "Serie fortgesetzt");
		case "recurring_end": return S("rechnungswerk", "Serie beendet");
		case "commit": return S("rechnungswerk", "Festgeschrieben");
		case "send": return S("rechnungswerk", "Versendet");
		case "pay": return S("rechnungswerk", "Als bezahlt markiert");
		case "unpay": return S("rechnungswerk", "Als unbezahlt markiert");
		case "cancel": return S("rechnungswerk", "Storniert");
		case "cancel_document": return S("rechnungswerk", "Als Storno angelegt");
		case "duplicate": return S("rechnungswerk", "Als Kopie angelegt");
		case "revise": return S("rechnungswerk", "Als Überarbeitung angelegt");
		case "accept": return S("rechnungswerk", "Als angenommen markiert");
		case "reject": return S("rechnungswerk", "Als abgelehnt markiert");
		case "convert": return S("rechnungswerk", "In Rechnung oder Auftrag übernommen");
		case "convert_document": return S("rechnungswerk", "Aus Angebot angelegt");
		case "supersede": return S("rechnungswerk", "Durch Überarbeitung ersetzt");
		case "datev_send": return S("rechnungswerk", "An DATEV gesendet");
		case "datev_send_failed": return S("rechnungswerk", "DATEV-Versand fehlgeschlagen");
		case "datev_confirm": return S("rechnungswerk", "Von DATEV bestätigt");
		case "datev_unknown": return S("rechnungswerk", "DATEV-Antwort prüfen");
		case "debit_scheduled": return S("rechnungswerk", "In Lastschrift-Sammeldatei eingeplant");
		case "debit_submitted": return S("rechnungswerk", "Lastschrift bei der Bank eingereicht");
		case "debit_discarded": return S("rechnungswerk", "Lastschrift-Sammeldatei verworfen");
		case "debit_returned": return S("rechnungswerk", "Rücklastschrift erfasst");
		default: return e;
	}
}
function CS(e) {
	let t = e.userDisplayName ?? S("rechnungswerk", "System");
	if (e.apiKeyId === null) return t;
	let n = e.apiKeyName ?? `#${e.apiKeyId}`;
	return S("rechnungswerk", "{person} über API-Schlüssel „{key}“", {
		person: t,
		key: n
	}, void 0, { escape: !1 });
}
function wS(e) {
	return e.documentNumber ? e.documentNumber : e.documentType === "recurring" ? S("rechnungswerk", "Serie {id}", { id: e.documentId }) : e.documentType === "recurring_template" ? S("rechnungswerk", "Serienvorlage {id}", { id: e.documentId }) : e.documentType === "order" ? S("rechnungswerk", "Auftrag {id}", { id: e.documentId }) : e.documentType === "quote" ? S("rechnungswerk", "Angebotsentwurf {id}", { id: e.documentId }) : S("rechnungswerk", "Rechnungsentwurf {id}", { id: e.documentId });
}
function TS(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(ge(), {
		dateStyle: "short",
		timeStyle: "short"
	});
}
// src/components/AuditTrail.vue?vue&type=script&setup=true&lang.ts
var ES = { class: "rw-audit-trail" }, eC = {
	key: 1,
	class: "rw-hint"
}, tC = {
	key: 2,
	class: "rw-audit-trail__list"
}, nC = { class: "rw-audit-trail__time" }, rC = { class: "rw-audit-trail__action" }, iC = { class: "rw-muted" }, aC = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "AuditTrail",
	props: {
		documentId: {},
		documentType: {},
		refreshKey: {}
	},
	setup(e) {
		let t = e, n = M([]), r = M(!1), i = M(""), a = 0;
		return T(() => [
			t.documentId,
			t.documentType,
			t.refreshKey
		], async function() {
			let e = ++a;
			i.value = "";
			try {
				let r = await bS(t.documentId, t.documentType);
				e === a && (n.value = r);
			} catch {
				e === a && (i.value = S("rechnungswerk", "Der Verlauf konnte nicht geladen werden."));
			} finally {
				e === a && (r.value = !0);
			}
		}, { immediate: !0 }), (e, t) => (O(), U("div", ES, [i.value ? (O(), q(W(Q), {
			key: 0,
			type: "error",
			text: i.value
		}, null, 8, ["text"])) : r.value && n.value.length === 0 ? (O(), U("p", eC, K(W(S)("rechnungswerk", "Noch keine Einträge. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1)) : (O(), U("ul", tC, [(O(!0), U(P, null, Y(n.value, (e) => (O(), U("li", {
			key: e.id,
			class: "rw-audit-trail__item"
		}, [
			L("span", nC, K(W(TS)(e.createdAt)), 1),
			L("span", rC, K(W(SS)(e.action)), 1),
			L("span", iC, K(W(CS)(e)), 1)
		]))), 128))]))]));
	}
}), [["__scopeId", "data-v-841678e1"]]), oC = () => gm("/quotes"), sC = (e) => Cp(`/quotes/${e}`), cC = (e) => wp("/quotes", { data: hm(e) }), lC = (e, t) => Tp(`/quotes/${e}`, { data: t }), uC = (e) => em(`/quotes/${e}`), dC = (e) => wp(`/quotes/${e}/commit`, {}), fC = (e) => wp(`/quotes/${e}/accept`, {}), pC = (e) => wp(`/quotes/${e}/reject`, {}), mC = (e) => wp(`/quotes/${e}/convert`, {}), hC = (e) => wp(`/quotes/${e}/revise`, {}), gC = (e) => xp(`/quotes/${e}/pdf`), _C = (e) => xp(`/quotes/${e}/preview`) + "?t=" + Date.now(), vC = (e) => {
	let t = document.createElement("a");
	t.href = gC(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, yC = (e, t) => wp(`/quotes/${e}/send`, t), bC = wi("quote", () => {
	let e = M([]), t = M(!1);
	T(am, () => {
		e.value = [];
	}, { flush: "sync" });
	async function n() {
		t.value = !0;
		try {
			e.value = await oC();
		} finally {
			t.value = !1;
		}
	}
	return {
		quotes: e,
		loading: t,
		fetchAll: n,
		get: (e) => sC(e),
		create: async function(e) {
			let t = await cC(e);
			return await n(), t;
		},
		update: async function(e, t) {
			let r = await lC(e, t);
			return await n(), r;
		},
		remove: async function(t) {
			await uC(t), e.value = e.value.filter((e) => e.id !== t);
		},
		commit: async function(e) {
			let t = await dC(e);
			return await n(), t;
		},
		accept: async function(e) {
			let t = await fC(e);
			return await n(), t;
		},
		reject: async function(e) {
			let t = await pC(e);
			return await n(), t;
		},
		convert: async function(e) {
			let t = await mC(e);
			return await n(), t;
		},
		revise: async function(e) {
			let t = await hC(e);
			return await n(), t;
		}
	};
}), xC = (e = {}) => {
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
	return gm(`/recurring${t.size > 0 ? `?${t.toString()}` : ""}`);
}, SC = (e) => Cp(`/recurring/${e}`), CC = (e, t) => {
	let n = t ? { headers: { "Idempotency-Key": t } } : void 0;
	return wp("/recurring", { data: hm(e) }, n);
}, wC = (e, t) => Tp(`/recurring/${e}`, { data: t }), TC = (e) => em(`/recurring/${e}`), EC = (e) => wp(`/recurring/${e}/pause`, {}), ew = (e, t) => wp(`/recurring/${e}/resume`, { data: { catchUp: t } }), tw = (e) => wp(`/recurring/${e}/end`, {}), nw = (e) => Cp(`/recurring/${e}/preview`), rw = (e, t = {}) => {
	let n = new URLSearchParams();
	for (let e of ["limit", "offset"]) {
		let r = t[e];
		r != null && n.set(e, String(r));
	}
	return Cp(`/recurring/${e}/runs${n.size > 0 ? `?${n.toString()}` : ""}`);
}, iw = wi("recurring", () => {
	let e = M([]), t = M(!1);
	T(am, () => {
		e.value = [];
	}, { flush: "sync" });
	function n(t) {
		let n = e.value.findIndex((e) => e.id === t.id);
		n === -1 ? e.value.push(t) : e.value[n] = {
			openFailure: e.value[n].openFailure,
			...t
		};
	}
	async function r(n = {}) {
		let i = n.limit ?? 100, a = n.offset ?? 0, o = [], s = am.value;
		t.value = !0;
		try {
			for (;;) {
				let e = await xC({
					...n,
					limit: i,
					offset: a
				});
				if (o.push(...e), e.length === 0 || e.length < i) break;
				a += e.length;
			}
			if (s !== am.value) return await r(n);
			e.value = o;
		} finally {
			t.value = !1;
		}
	}
	return {
		series: e,
		loading: t,
		fetchAll: r,
		get: (e) => SC(e),
		create: async function(e) {
			let t = await CC(e);
			return n(t), t;
		},
		update: async function(e, t) {
			let r = await wC(e, t);
			return n(r), r;
		},
		remove: async function(t) {
			await TC(t), e.value = e.value.filter((e) => e.id !== t);
		},
		pause: async function(e) {
			let t = await EC(e);
			return n(t), t;
		},
		resume: async function(e, t) {
			let r = await ew(e, t);
			return n(r), r;
		},
		end: async function(e) {
			let t = await tw(e);
			return n(t), t;
		},
		preview: (e) => nw(e),
		runs: (e, t = {}) => rw(e, t)
	};
}), aw = () => Cp("/products"), ow = (e) => wp("/products", { data: e }), sw = (e, t) => Tp(`/products/${e}`, { data: t }), cw = (e) => em(`/products/${e}`), lw = wi("product", () => {
	let e = M([]), t = M(!1);
	return {
		products: e,
		loading: t,
		fetchAll: async function() {
			t.value = !0;
			try {
				e.value = await aw();
			} finally {
				t.value = !1;
			}
		},
		create: async function(t) {
			let n = await ow(t);
			return e.value.push(n), e.value.sort((e, t) => e.name.localeCompare(t.name)), n;
		},
		update: async function(t, n) {
			let r = await sw(t, n), i = e.value.findIndex((e) => e.id === t);
			return i >= 0 && (e.value[i] = r), e.value.sort((e, t) => e.name.localeCompare(t.name)), r;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await cw(t);
			} catch (t) {
				throw r && n >= 0 && e.value.splice(n, 0, r), t;
			}
		}
	};
}), uw = () => Cp("/text-snippets"), dw = (e) => wp("/text-snippets", { data: e }), fw = (e, t) => Tp(`/text-snippets/${e}`, { data: t }), pw = (e) => em(`/text-snippets/${e}`);
// src/stores/textSnippetStore.ts
function mw(e) {
	e.sort((e, t) => e.docType.localeCompare(t.docType) || e.slot.localeCompare(t.slot) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
}
var hw = wi("textSnippet", () => {
	let e = M([]), t = M(!1), n = M(!1);
	async function r() {
		t.value = !0;
		try {
			e.value = await uw(), n.value = !0;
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
			let n = await dw(t);
			return e.value.push(n), i(n), mw(e.value), n;
		},
		update: async function(t, n) {
			let r = await fw(t, n), a = e.value.findIndex((e) => e.id === t);
			return a >= 0 && (e.value[a] = r), i(r), mw(e.value), r;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await pw(t);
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
}), gw = () => gm("/orders"), _w = (e) => Cp(`/orders/${e}`), vw = (e) => wp("/orders", { data: hm(e) }), yw = (e, t) => Tp(`/orders/${e}`, { data: t }), bw = (e) => em(`/orders/${e}`), xw = (e) => wp(`/orders/${e}/final`, {}), Sw = (e, t) => wp(`/orders/${e}/advances`, { data: t }), Cw = () => Cp("/me/contact"), ww = (e) => Ep("/me/contact", { data: e }), Tw = { class: "rw-company" }, Ew = { class: "rw-company__text" }, eT = { key: 0 }, tT = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "CompanyBadge",
	props: {
		company: {},
		detail: {}
	},
	setup(e) {
		return (t, n) => (O(), U("div", Tw, [V(Tm, { company: e.company }, null, 8, ["company"]), L("div", Ew, [L("b", null, K(e.company.name || W(S)("rechnungswerk", "Firma ohne Namen")), 1), e.detail ? (O(), U("small", eT, K(e.detail), 1)) : B("", !0)])]));
	}
}), [["__scopeId", "data-v-642f3824"]]);
// src/utils/invoiceNumber.ts
function nT(e, t, n, r, i) {
	return e.replace(/\{YYYY\}/g, String(n).padStart(4, "0")).replace(/\{YY\}/g, String(n % 100).padStart(2, "0")).replace(/\{MM\}/g, String(r).padStart(2, "0")).replace(/\{DD\}/g, String(i).padStart(2, "0")).replace(/\{(#+)\}/g, (e, n) => String(t).padStart(n.length, "0"));
}
// src/utils/recurring.ts
function rT(e, t, n, r = null, i = !1) {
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
function iT(e) {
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
function aT(e) {
	return e ? new Intl.DateTimeFormat(ge(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		timeZone: "UTC"
	}).format(/* @__PURE__ */ new Date(e + "T00:00:00Z")) : "—";
}
function oT(e) {
	return new Intl.DateTimeFormat(ge(), {
		dateStyle: "short",
		timeStyle: "short"
	}).format(/* @__PURE__ */ new Date(e * 1e3));
}
// src/views/InvoiceEditorView.vue?vue&type=script&setup=true&lang.ts
var sT = { class: "rw-view rw-view--narrow" }, cT = { class: "rw-editor-head" }, lT = {
	key: 0,
	class: "rw-status-group"
}, uT = { class: "rw-status-tag" }, dT = {
	key: 0,
	class: "rw-pill"
}, fT = {
	key: 1,
	class: "rw-pill"
}, pT = {
	key: 2,
	class: "rw-pill"
}, mT = ["title"], hT = {
	key: 12,
	class: "rw-section",
	"data-test": "sender"
}, gT = {
	key: 0,
	class: "rw-hint"
}, _T = {
	key: 13,
	class: "rw-section"
}, vT = {
	key: 0,
	class: "rw-form-row"
}, yT = { class: "rw-field" }, bT = ["readonly", "placeholder"], xT = { class: "rw-form-row" }, ST = {
	key: 0,
	class: "rw-field invoice-no"
}, CT = ["value"], wT = { class: "rw-field" }, TT = ["readonly"], ET = { class: "rw-field" }, eE = ["readonly"], tE = { class: "rw-hint" }, nE = ["open"], rE = { class: "rw-form-row" }, iE = { class: "rw-field" }, aE = ["readonly"], oE = { class: "rw-field" }, sE = ["readonly"], cE = {
	key: 0,
	class: "rw-field"
}, lE = ["readonly", "placeholder"], uE = {
	key: 1,
	class: "rw-field",
	"aria-hidden": "true"
}, dE = { class: "rw-form-row" }, fE = { class: "rw-field" }, pE = ["readonly"], mE = { class: "rw-field" }, hE = ["readonly"], gE = {
	key: 14,
	class: "rw-section rw-recurring-schedule"
}, _E = { class: "rw-form-row" }, vE = { class: "rw-field" }, yE = ["readonly"], bE = { class: "rw-form-row" }, xE = { class: "rw-field" }, SE = ["disabled"], CE = { value: 1 }, wE = { value: 3 }, TE = { value: 6 }, EE = { value: 12 }, eD = { class: "rw-field" }, tD = ["readonly", "disabled"], nD = { class: "rw-field" }, rD = ["readonly", "disabled"], iD = { class: "rw-form-row" }, aD = { class: "rw-field" }, oD = ["disabled"], sD = { value: "advance" }, cD = { value: "arrears" }, lD = { class: "rw-field" }, uD = ["disabled"], dD = { value: "calendar" }, fD = { value: "from_run" }, pD = { class: "rw-field" }, mD = ["disabled"], hD = { value: "none" }, gD = { value: "count" }, _D = { value: "date" }, vD = {
	key: 0,
	class: "rw-form-row"
}, yD = { class: "rw-field" }, bD = ["readonly"], xD = {
	key: 1,
	class: "rw-form-row"
}, SD = { class: "rw-field" }, CD = ["readonly"], wD = { class: "rw-hint" }, TD = {
	key: 3,
	class: "rw-recurring-preview"
}, ED = {
	key: 4,
	class: "rw-hint"
}, eO = {
	key: 15,
	class: "rw-section"
}, tO = {
	key: 16,
	class: "rw-section"
}, nO = {
	key: 1,
	class: "rw-hint"
}, rO = {
	key: 2,
	class: "rw-table-wrap"
}, iO = { class: "rw-table" }, aO = { class: "num" }, oO = { "data-test": "recurring-run-status" }, sO = { key: 1 }, cO = { class: "num" }, lO = { class: "rw-section" }, uO = {
	key: 0,
	class: "rw-form-row"
}, dO = { class: "rw-field" }, fO = { class: "rw-hint" }, pO = { class: "rw-form-row" }, mO = { class: "rw-field" }, hO = ["readonly"], gO = ["value"], _O = { class: "rw-field" }, vO = ["readonly"], yO = { class: "rw-form-row" }, bO = { class: "rw-field" }, xO = ["readonly"], SO = { class: "rw-hint" }, CO = { class: "rw-form-row" }, wO = { class: "rw-field" }, TO = ["readonly"], EO = { class: "rw-field rw-field--narrow" }, ek = ["readonly"], tk = { class: "rw-field" }, nk = ["readonly"], rk = { class: "rw-field rw-field--country" }, ik = { class: "rw-form-row" }, ak = { class: "rw-field" }, ok = ["readonly"], sk = { class: "rw-field" }, ck = ["readonly"], lk = { class: "rw-field" }, uk = ["readonly"], dk = { class: "rw-form-row" }, fk = { class: "rw-field" }, pk = ["readonly"], mk = { class: "rw-field" }, hk = ["readonly"], gk = { class: "rw-section" }, _k = { class: "rw-form-row" }, vk = { class: "rw-field" }, yk = ["readonly"], bk = { class: "rw-field" }, xk = ["readonly"], Sk = { class: "rw-field" }, Ck = ["readonly"], wk = { class: "rw-hint" }, Tk = { class: "rw-section" }, Ek = { class: "rw-section-head" }, eA = { class: "rw-field" }, tA = ["readonly", "placeholder"], nA = { class: "rw-section" }, rA = {
	key: 17,
	class: "rw-section",
	"data-test": "deductions"
}, iA = { class: "rw-hint" }, aA = {
	key: 0,
	class: "rw-table-wrap"
}, oA = { class: "rw-table" }, sA = {
	key: 0,
	class: "num"
}, cA = { class: "num" }, lA = {
	key: 0,
	class: "num"
}, uA = { class: "num" }, dA = { class: "rw-section" }, fA = { class: "rw-taxsums" }, pA = { class: "rw-taxsums__fields" }, mA = { class: "rw-form-row" }, hA = { class: "rw-field" }, gA = ["disabled"], _A = { value: "" }, vA = { value: "reverse_charge" }, yA = { value: "intra_community" }, bA = { value: "export" }, xA = { value: "exempt_domestic" }, SA = {
	key: 0,
	class: "rw-form-row"
}, CA = { class: "rw-field" }, wA = ["disabled"], TA = {
	key: 2,
	class: "rw-form-row"
}, EA = { class: "rw-field" }, ej = ["readonly", "placeholder"], tj = { class: "rw-totals" }, nj = { class: "rw-kpi-card" }, rj = { class: "rw-kpi-row" }, ij = {
	key: 0,
	class: "rw-kpi-row"
}, aj = {
	key: 1,
	class: "rw-kpi-row rw-kpi-row--muted"
}, oj = { class: "rw-kpi-row rw-kpi-row--grand" }, sj = {
	key: 18,
	class: "rw-section"
}, cj = { class: "rw-form-row" }, lj = { class: "rw-field payterm-days" }, uj = ["readonly"], dj = {
	key: 0,
	class: "rw-field"
}, fj = ["value"], pj = {
	key: 1,
	class: "rw-field"
}, mj = ["readonly", "placeholder"], hj = {
	key: 19,
	class: "rw-section"
}, gj = { class: "rw-form-row" }, _j = { class: "rw-field payterm-days" }, vj = ["readonly"], yj = { class: "rw-field rw-checkbox-field" }, bj = { class: "rw-checkbox-row" }, xj = ["disabled"], Sj = { class: "rw-hint" }, Cj = { class: "rw-section" }, wj = { class: "rw-section-head" }, Tj = { class: "rw-field" }, Ej = ["readonly", "placeholder"], eM = {
	key: 20,
	class: "rw-section"
}, tM = [
	"onUpdate:modelValue",
	"readonly",
	"aria-label"
], nM = { class: "rw-hint" }, rM = {
	key: 21,
	class: "rw-section"
}, iM = { class: "rw-hint" }, aM = {
	key: 2,
	class: "rw-hint"
}, oM = {
	key: 22,
	class: "rw-section"
}, sM = { class: "rw-action-bar" }, cM = { class: "rw-field rw-order-title" }, lM = { class: "rw-resume-choice" }, uM = ["src", "title"], dM = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "InvoiceEditorView",
	props: { id: {} },
	setup(e) {
		let n = e, r = _s(), a = gs(), o = c4(), s = bC(), l = iw(), d = lw(), m = e3(), h = hw(), g = t(() => typeof r.name == "string" && r.name.startsWith("quote")), _ = t(() => typeof r.name == "string" && r.name.startsWith("recurring")), v = t(() => typeof r.name == "string" && r.name.startsWith("order")), b = t(() => g.value ? s : o), ee = t(() => g.value ? "quote" : "invoice"), x = t(() => h.forSlot(ee.value, "opening")), te = t(() => h.forSlot(ee.value, "closing")), ne = t(() => v.value ? "orders" : _.value ? "recurring" : g.value ? "quotes" : "invoices"), re = t(() => _.value ? "recurring-detail" : g.value ? "quote-detail" : "invoice-detail"), C = M(null), w = M(null), ae = M([]), se = M([]), ce = M(!1), le = M([]), ue = M(null), de = M(""), fe = () => ({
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
		}), E = ie(fe()), he = M(!1), ge = M(0);
		T(C, () => {
			ge.value++;
		});
		let D = t(() => C.value?.billingKind === "partial"), _e = t(() => !_.value && C.value?.billingKind === "final"), ve = t(() => D.value || _e.value), ye = t(() => _e.value ? C.value?.items.filter((e) => e.advanceInvoiceId != null) ?? [] : []), be = M([]), xe = t(() => v.value || D.value), Se = t(() => {
			let e = _.value ? null : C.value;
			return e !== null && (e.status !== "draft" || ve.value || v.value && e.invoices?.some((e) => e.status !== "cancelled") === !0) ? e.smallBusiness === !0 : m.settings?.smallBusiness ?? !1;
		}), Ce = M(""), we = M([C8()]), Te = M([]), Ee = M(""), et = M(""), k = M(!1), tt = M(!1), nt = M(!1), rt = M(!1), it = M(!1), at = M(""), A = M(null), ot = o0(), st = M(!1), ct = null, j = null, lt = M(!1), ut = M([]), dt = () => ({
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
		}), N = ie(dt()), pt = [
			"reverse_charge",
			"intra_community",
			"export",
			"exempt_domestic"
		], mt = t(() => Se.value || pt.includes(N.specialTaxCase));
		T(() => N.specialTaxCase, (e) => {
			if (e === "exempt_domestic" && N.taxExemptionReason.trim() === "") {
				let e = (m.settings?.exemptDomesticReasonDefault ?? "").trim();
				e !== "" && (N.taxExemptionReason = e);
			}
		});
		let ht = t(() => {
			let e = Number.parseInt(String(N.paymentTermDays), 10);
			if (Number.isNaN(e)) return "";
			let t = (e) => /* @__PURE__ */ new Date(`${e}T12:00:00`);
			if (C.value?.dueDate) return t(C.value.dueDate).toLocaleDateString();
			let n = C.value?.issueDate ? t(C.value.issueDate) : /* @__PURE__ */ new Date();
			return n.setDate(n.getDate() + e), n.toLocaleDateString();
		}), gt = t(() => ot.info?.canEdit === !0), _t = t(() => _.value && !l0()), yt = t(() => se.value.length > 0), bt = t(() => v.value && !n.id && !u0()), xt = t(() => D.value && C.value?.status === "draft" && !u0()), I = t(() => v.value ? !gt.value || bt.value : _.value ? !gt.value || _t.value || w.value?.status === "ended" : C.value !== null && C.value.status !== "draft"), St = t(() => !I.value && N.paymentMethod === "sepa_dd" && ut.value.includes("PAYMENT_TERM_BELOW_PRENOTICE")), Ct = {
			draft: oy,
			committed: np,
			cancelled: dy
		}, wt = {
			pending: xy,
			confirmed: gy,
			unknown: Ey,
			failed: dy,
			send_failed: wf,
			sending: Ey
		}, Tt = (e) => Ct[e] ?? oy, Et = (e) => wt[e] ?? Ey, tn = t(() => _.value && w.value ? {
			active: S("rechnungswerk", "Aktiv"),
			paused: S("rechnungswerk", "Angehalten"),
			ended: S("rechnungswerk", "Beendet")
		}[w.value.status] : C.value ? g.value && C.value.quoteStatus ? S("rechnungswerk", _4[C.value.quoteStatus] ?? C.value.status) : S("rechnungswerk", h4[C.value.status]) : ""), nn = t(() => C.value ? S("rechnungswerk", g4[C.value.invoiceType]) : ""), rn = t(() => {
			let e = {
				pending: S("rechnungswerk", "DATEV: gesendet"),
				confirmed: S("rechnungswerk", "DATEV: bestätigt"),
				failed: S("rechnungswerk", "DATEV: abgelehnt"),
				unknown: S("rechnungswerk", "DATEV: Antwort prüfen"),
				send_failed: S("rechnungswerk", "DATEV: nicht gesendet"),
				sending: S("rechnungswerk", "DATEV: Versand unklar")
			}, t = C.value?.datevStatus;
			return t ? e[t] ?? "" : "";
		}), an = M(Date.now()), on = window.setInterval(() => {
			an.value = Date.now();
		}, 3e4), sn = t(() => C.value ? yS({
			status: C.value.status,
			invoiceType: C.value.invoiceType,
			datevStatus: C.value.datevStatus,
			datevStatusAt: C.value.datevStatusAt,
			hasUploadMail: !!(m.settings?.datevUploadMail ?? "").trim()
		}, an.value) : !1), cn = t(() => C.value ? C.value.relatedNumber ? S("rechnungswerk", "{type} zu Rechnung {number}", {
			type: nn.value,
			number: C.value.relatedNumber
		}) : nn.value : ""), ln = t(() => {
			let e = m.settings;
			return !g.value && !_.value && !v.value && !!e && !e.vatId?.trim() && !e.registerNumber?.trim();
		}), un = t(() => !!m.settings?.datevAutoSend && !!m.settings.datevUploadMail), dn = t(() => {
			if (g.value) return S("rechnungswerk", "Das Angebot erhält seine endgültige Nummer und ist danach unveränderbar.");
			let e = S("rechnungswerk", "Die Rechnung erhält ihre endgültige Nummer und kann danach nur noch storniert werden.");
			return un.value ? e + " " + S("rechnungswerk", "Sie wird automatisch an DATEV übergeben.") : e;
		});
		function fn(e, t) {
			return [e.trim() === "" ? g.value ? "Guten Tag,\n\nanbei erhalten Sie unser Angebot als PDF." : "Guten Tag,\n\nanbei erhalten Sie Ihre Rechnung als E-Rechnung (ZUGFeRD-PDF)." : e.trim(), t.trim()].filter((e) => e !== "").join("\n\n");
		}
		let pn = t(() => fn(C.value?.greeting ?? h.defaultContent(ee.value, "opening"), C.value?.extraText ?? h.defaultContent(ee.value, "closing"))), mn = M(null), hn = t(() => mn.value?.openFailure === "commit_failed" ? S("rechnungswerk", "Das automatische Festschreiben ist gescheitert. Schreibe die Rechnung von Hand fest; falls etwas fehlt, siehst du dabei den Grund.") : mn.value?.errorCode === "RECURRING_SEND_UNCLEAR" ? S("rechnungswerk", "Der automatische Versand brach ab. Ob die E-Mail hinausging, ist unklar. Bitte prüfe das, bevor du die Rechnung erneut sendest.") : S("rechnungswerk", "Diese Rechnung wurde nicht automatisch an den Kunden gesendet. Bitte sende sie von Hand.")), gn = t(() => v.value ? Ce.value.trim() || S("rechnungswerk", "Neuer Auftrag") : _.value ? w.value?.name?.trim() || de.value.trim() || S("rechnungswerk", "Neue Serie") : C.value ? C.value.number ?? S("rechnungswerk", "Entwurf") : g.value ? S("rechnungswerk", "Neues Angebot") : S("rechnungswerk", "Neue Rechnung")), _n = t(() => {
			if (N.roundingAdjustmentCents === "") return 0;
			let e = Number(N.roundingAdjustmentCents), t = Math.round(e * 100);
			return Number.isSafeInteger(t) ? t : 0;
		}), vn = t(() => Math.abs(_n.value) > 99), yn = t(() => ex([...we.value.map((e) => ({
			taxRateBp: e.taxRateBp,
			lineTotalCents: E8(e.quantity, iv(e.priceInput))
		})), ...ye.value], mt.value, _n.value)), z = t(() => _e.value && C.value?.status === "draft" && (yn.value.subtotalCents < 0 || yn.value.totalCents < 0)), bn = t(() => yn.value.subtotalCents >= 0 && yn.value.totalCents >= yn.value.roundingAdjustmentCents), Sn = t(() => yn.value.taxBreakdown.reduce((e, t) => e + t.taxCents, 0)), Cn = 0;
		vt(async () => {
			let e = ++Cn;
			try {
				if (await Promise.all([
					d.fetchAll(),
					m.fetch(),
					h.ensureLoaded()
				]), e !== Cn) return;
				n.id ? await sr(Number(n.id), e) : await tr(e);
			} catch (e) {
				ta(e, S("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}), T(() => [r.name, n.id], async ([, e]) => {
			let t = ++Cn;
			try {
				if (!e) wn(), await tr(t);
				else {
					let n = _.value ? w.value?.id : C.value?.id, r = C.value !== null && (C.value.invoiceType === "quote" !== g.value || C.value.invoiceType === "order" !== v.value || _.value && C.value.invoiceType !== "recurring_template" || !_.value && C.value.invoiceType === "recurring_template");
					(n !== Number(e) || r) && (wn(), await sr(Number(e), t));
				}
			} catch (e) {
				ta(e, S("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function wn() {
			be.value = [], C.value = null, w.value = null, ae.value = [], ce.value = !1, se.value = [], le.value = [], ue.value = null, de.value = "", Ce.value = "", Object.assign(E, fe()), he.value = !1, j = null, we.value = [C8()], Te.value = [], Ee.value = "", et.value = "", rt.value = !1, it.value = !1, at.value = "", A.value = null, st.value = !1, Object.assign(N, dt()), ct = null, lt.value = !1, ut.value = [], mn.value = null;
		}
		function Tn(e) {
			N.customerId = e.customerId ?? null, N.recipientName = e.recipientName ?? "", N.recipientEmail = e.recipientEmail ?? "", N.recipientAddressAddition = e.recipientAddressAddition ?? "", N.recipientAddress = e.recipientAddress ?? "", N.recipientPostalCode = e.recipientPostalCode ?? "", N.recipientCity = e.recipientCity ?? "", N.recipientCountry = e.recipientCountry ?? "DE", N.recipientVatId = e.recipientVatId ?? "", N.supplierNumber = e.supplierNumber ?? "", N.recipientCustomerNumber = e.recipientCustomerNumber ?? "", N.recipientContactId = e.recipientContactId ?? "", N.recipientContactPerson = e.recipientContactPerson ?? "", N.recipientPhone = e.recipientPhone ?? "", N.sellerContactPerson = e.sellerContactPerson ?? "", N.sellerContactPhone = e.sellerContactPhone ?? "", N.sellerContactEmail = e.sellerContactEmail ?? "", N.performancePeriodStart = e.performancePeriodStart ?? e.performanceDate ?? "", N.performancePeriodEnd = e.performancePeriodEnd ?? "", N.referenceNumber = e.referenceNumber ?? "", N.orderNumber = e.orderNumber ?? "", N.buyerReference = e.buyerReference ?? "", N.contractNumber = e.contractNumber ?? "", N.projectReference = e.projectReference ?? "", st.value = [
				N.referenceNumber,
				N.orderNumber,
				g.value ? "" : N.buyerReference,
				N.contractNumber,
				N.projectReference
			].some((e) => e.trim() !== ""), Te.value = [...e.notes ?? []], N.specialTaxCase = e.specialTaxCase ?? "", N.taxExemptionReason = e.taxExemptionReason ?? "", N.greeting = e.greeting ?? "", N.extraText = e.extraText ?? "", N.paymentTermDays = e.paymentTermDays ?? "", N.paymentMethod = e.paymentMethod ?? "transfer", N.mandateId = e.mandateId ?? null, N.roundingAdjustmentCents = e.roundingAdjustmentCents ? (e.roundingAdjustmentCents / 100).toFixed(2) : "", N.discountTerms = e.discountTerms ?? "", N.validUntil = e.validUntil ?? "", Ce.value = e.orderTitle ?? "", N.offerFreeform = e.offerFreeform ?? !1;
			let t = e.invoiceType === "cancellation" ? e.items : e.items.filter((e) => e.advanceInvoiceId == null);
			we.value = t.length > 0 ? t.map(w8) : [C8()];
		}
		function En(e = "") {
			Object.assign(E, fe(), {
				startDate: e,
				anchorDay: e ? Number(e.slice(-2)) : 1
			});
		}
		function er() {
			if (I.value || !/^\d{4}-\d{2}-\d{2}$/.test(E.startDate)) return;
			let [e, t, n] = E.startDate.split("-").map(Number), r = new Date(Date.UTC(e, t, 0)).getUTCDate();
			n !== Math.min(E.anchorDay, r) && (E.anchorDay = Math.min(n, r));
		}
		async function tr(e = Cn) {
			let t = m.settings;
			_.value && En(t?.today ?? ""), N.greeting = h.defaultContent(ee.value, "opening"), N.extraText = h.defaultContent(ee.value, "closing"), N.paymentTermDays = g.value ? "" : t?.defaultPaymentTermDays ?? "";
			let n = null;
			if (_.value && typeof r.query.fromInvoiceId == "string") {
				let t = Number(r.query.fromInvoiceId);
				if (Number.isInteger(t) && t > 0) {
					if (n = await o.get(t), e !== Cn || pm(n.companyId) && (await m.fetch(), e !== Cn)) return;
					ue.value = t, Tn(n);
				}
			}
			if (!n) {
				let n = {
					person: "",
					phone: "",
					email: ""
				};
				try {
					n = await Cw();
				} catch {}
				if (e !== Cn) return;
				N.sellerContactPerson = n.person || (t?.contactPerson ?? ""), N.sellerContactPhone = n.phone || (t?.contactPhone ?? ""), N.sellerContactEmail = n.email || (t?.contactEmail ?? "");
			}
			br();
		}
		let nr = t(() => C.value === null && w.value === null), rr = t(() => {
			let e = w.value?.companyId ?? C.value?.companyId;
			return sm.value ? im.value.find((t) => t.id === e) ?? cm.value : null;
		}), ir = t(() => {
			let e = m.settings;
			if (!e || e.id !== rr.value?.id) return "";
			let t = [(e.companyAddress ?? "").split("\n").map((e) => e.trim()).filter((e) => e !== "").join(", ")], n = (e.today ?? "").split("-").map(Number);
			if (nr.value && !v.value && !_.value && n.length === 3) {
				let [r, i, a, o] = g.value ? [
					e.quoteNumberFormat || "AN-{YYYY}-{####}",
					e.quoteNumberResetMode,
					e.quoteNumberCounter,
					e.quoteNumberCounterYear
				] : [
					e.numberFormat || "RE-{YYYY}-{####}",
					e.numberResetMode,
					e.numberCounter,
					e.numberCounterYear
				], s = i === "continuous" || o === n[0] ? a : 0;
				t.push(S("rechnungswerk", "nächste Nummer {number}", { number: nT(r, s + 1, n[0], n[1], n[2]) }, void 0, { escape: !1 }));
			}
			return t.filter((e) => e !== "").join(" · ");
		}), or = () => nr.value && xr();
		Sm(or);
		let G = !1;
		_r(() => {
			Cm(or), G = !0, Cn++;
		}), T(am, async () => {
			if (!nr.value || n.id || !lt.value) return;
			let e = m.settings;
			N.mandateId = null;
			try {
				await m.fetch();
			} catch (e) {
				ta(e, S("rechnungswerk", "Laden fehlgeschlagen"));
				return;
			}
			let t = m.settings;
			!g.value && N.paymentTermDays === (e?.defaultPaymentTermDays ?? "") && (N.paymentTermDays = t?.defaultPaymentTermDays ?? "");
			for (let [n, r] of [
				["sellerContactPerson", "contactPerson"],
				["sellerContactPhone", "contactPhone"],
				["sellerContactEmail", "contactEmail"],
				["taxExemptionReason", "exemptDomesticReasonDefault"]
			]) N[n] !== "" && N[n] === e?.[r] && (N[n] = t?.[r] ?? "");
		});
		async function sr(e, t = Cn) {
			let n = null, r;
			if (_.value) {
				n = await l.get(e);
				let [i, a] = await Promise.all([l.preview(e), l.runs(e).catch(() => null)]);
				if (t !== Cn) return;
				r = n.template, ae.value = i.periods ?? [], se.value = a ?? [], ce.value = a === null, le.value = n.unknownPlaceholders ?? [];
			} else r = v.value ? await _w(e) : await b.value.get(e), dr(r, t);
			t === Cn && (G || pm(n?.companyId ?? r.companyId) && (await m.fetch(), t !== Cn) || (be.value = [], cr(r, t), w.value = n, C.value = r, ue.value = null, n ? (de.value = n.name, Object.assign(E, iT(n))) : (de.value = "", Object.assign(E, fe())), Tn(r), br()));
		}
		async function cr(e, t) {
			if (e.billingKind !== "final" || e.status !== "draft" || e.orderId == null) return;
			let n = await _w(e.orderId).catch(() => null);
			n !== null && t === Cn && (be.value = n.invoices.filter((e) => e.billingKind === "partial" && (e.status === "draft" || e.status === "committed" && e.paymentStatus !== "paid")).map((e) => e.number ?? S("rechnungswerk", "(Entwurf)")));
		}
		function lr() {
			Te.value.push("");
		}
		let ur = 0;
		async function dr(e, t) {
			if (!(g.value || e.recurringId == null)) try {
				let n = ++ur, r = await l.runs(e.recurringId);
				t === Cn && n === ur && (mn.value = r.find((t) => t.invoiceId === e.id && t.openFailure !== null) ?? null);
			} catch {}
		}
		async function fr(e) {
			try {
				let t = await l.runs(e);
				e === (w.value?.id ?? null) && (se.value = t, ce.value = !1);
			} catch {}
		}
		function pr(e) {
			N.customerId = e.id, N.recipientName = e.name, N.recipientContactId = "", N.recipientEmail = e.email ?? "", N.recipientAddressAddition = e.addressAddition ?? "", N.recipientAddress = e.address ?? "", N.recipientPostalCode = e.postalCode ?? "", N.recipientCity = e.city ?? "", N.recipientCountry = e.country ?? "DE", N.recipientVatId = e.vatId ?? "", N.supplierNumber = e.supplierNumber ?? "", N.recipientCustomerNumber = e.customerNumber ?? "", N.recipientContactPerson = e.contactPerson ?? "", N.recipientPhone = e.phone ?? "", e.defaultPaymentTermDays != null && (N.paymentTermDays = e.defaultPaymentTermDays);
		}
		function mr(e) {
			N.customerId = null, N.recipientName = e.name, N.recipientEmail = e.email, e.phone && (N.recipientPhone = e.phone), N.recipientAddressAddition = "", N.supplierNumber = "", N.recipientCustomerNumber = "", N.recipientAddress = e.address, N.recipientPostalCode = e.postalCode, N.recipientCity = e.city, e.country && (N.recipientCountry = e.country);
		}
		function hr() {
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
				roundingAdjustmentCents: _n.value,
				notes: Te.value.map((e) => e.trim()).filter((e) => e !== ""),
				items: we.value.filter((e) => e.name.trim() !== "").map((e) => ({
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
			return g.value ? (r.validUntil = N.validUntil === "" ? null : N.validUntil, r.offerFreeform = N.offerFreeform, r.paymentTermDays = null, r.discountTerms = null) : (delete r.validUntil, delete r.offerFreeform), v.value && (r.orderTitle = Ce.value.trim(), delete r.roundingAdjustmentCents, delete r.discountTerms), D.value && (delete r.items, delete r.customerId, delete r.specialTaxCase, delete r.taxExemptionReason, delete r.roundingAdjustmentCents, delete r.discountTerms), _e.value && (delete r.customerId, delete r.specialTaxCase, delete r.taxExemptionReason), r;
		}
		let gr = null;
		function vr() {
			if (!_.value || E.startDate === "") return !1;
			let e = m.settings?.today;
			return !e || E.startDate >= e ? !1 : w.value === null || j === null || E.intervalMonths !== j.intervalMonths || E.anchorDay !== j.anchorDay || E.startDate !== j.startDate;
		}
		function yr() {
			return _.value ? rT(hr(), de.value, E, ue.value, he.value) : hr();
		}
		function br(e = JSON.stringify(yr())) {
			ct = e, j = { ...E }, lt.value = !0;
		}
		function xr() {
			return !I.value && ct !== null && JSON.stringify(yr()) !== ct;
		}
		function Sr(e) {
			return !xr() || (gr = e.fullPath, A.value = "leave", !1);
		}
		function Cr(e) {
			A.value = null;
			let t = gr;
			gr = null, e && t !== null && (ct = null, a.push(t));
		}
		(function(e) {
			ds(en(c, {}), "leaveGuards", e);
		})(Sr), function(e) {
			ds(en(c, {}), "updateGuards", e);
		}(Sr);
		function wr(e) {
			xr() && e.preventDefault();
		}
		vt(() => window.addEventListener("beforeunload", wr)), _r(() => {
			window.removeEventListener("beforeunload", wr), window.clearInterval(on);
		});
		async function Tr(e = !1) {
			if (_t.value || bt.value) return null;
			if (_.value && !e && vr()) return he.value = !1, A.value = "catchUp", null;
			Ee.value = "", k.value = !0;
			try {
				if (_.value) {
					let e = rT(hr(), de.value, E, ue.value, he.value), t = w.value === null, n = t ? await l.create(e) : await l.update(w.value.id, e);
					return w.value = n, C.value = n.template, de.value = n.name, Object.assign(E, iT(n)), ae.value = n.preview?.periods ?? [], le.value = n.unknownPlaceholders ?? [], ut.value = n.warnings ?? [], ue.value = null, fr(n.id), br(JSON.stringify(rT(hr(), n.name, E, null, he.value))), t && a.replace({
						name: "recurring-detail",
						params: { id: String(n.id) }
					}), n;
				}
				let e = hr();
				if (v.value) {
					let t = n.id ? await yw(Number(n.id), e) : await vw(e);
					return ct = null, a.push({
						name: "order-detail",
						params: { id: String(t.id) }
					}), t;
				}
				let t = !C.value, r = C.value ? await b.value.update(C.value.id, e) : await b.value.create(e);
				return C.value = r, ut.value = r.warnings ?? [], br(JSON.stringify(e)), t && a.replace({
					name: re.value,
					params: { id: String(r.id) }
				}), r;
			} catch (e) {
				return ta(e, S("rechnungswerk", "Speichern fehlgeschlagen")), null;
			} finally {
				k.value = !1;
			}
		}
		async function Er() {
			let e = await Tr();
			e && (at.value = g.value ? _C(e.id) : i4(e.id), it.value = !0);
		}
		function ei(e) {
			e || (it.value = !1, at.value = "");
		}
		function ti() {
			A.value = "finalize";
		}
		function ni() {
			A.value = "delete";
		}
		function ri() {
			A.value = "cancel";
		}
		function ii() {
			A.value = "convert";
		}
		function ai() {
			A.value = "revise";
		}
		function oi() {
			A.value = null, he.value = !1;
		}
		async function si() {
			A.value = null, await Tr(!0);
		}
		let ci = t(() => g.value && C.value?.status === "committed" && !["converted", "superseded"].includes(C.value?.quoteStatus ?? "")), li = t(() => g.value && C.value?.status === "committed" && [
			"open",
			"expired",
			"accepted"
		].includes(C.value?.quoteStatus ?? "")), ui = t(() => g.value && C.value?.status === "committed" && ["open", "expired"].includes(C.value?.quoteStatus ?? ""));
		function di() {
			C.value && a.push({
				name: "einvoice-check",
				query: { invoice: String(C.value.id) }
			});
		}
		function fi() {
			C.value && (g.value ? vC(C.value.id) : a4(C.value.id));
		}
		function pi() {
			l0() && C.value && a.push({
				name: "recurring-new",
				query: { fromInvoiceId: String(C.value.id) }
			});
		}
		async function mi() {
			A.value = null;
			let e = await Tr();
			if (e) {
				k.value = !0;
				try {
					let t = await b.value.commit(e.id);
					if (dr(t, Cn), C.value = t, et.value = "", g.value) et.value = S("rechnungswerk", "Angebot festgeschrieben.");
					else {
						let e = t.datevMailSent;
						e === !0 ? et.value = S("rechnungswerk", "Festgeschrieben. E-Rechnung wurde automatisch an DATEV gesendet.") : e === null && (Ee.value = S("rechnungswerk", "Rechnung festgeschrieben, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich die Rechnung nachsenden."));
					}
				} catch (e) {
					ta(e, S("rechnungswerk", "Festschreiben fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function hi() {
			if (C.value) {
				k.value = !0, Ee.value = "";
				try {
					C.value = await s.accept(C.value.id), et.value = S("rechnungswerk", "Angebot als angenommen markiert.");
				} catch (e) {
					ta(e, S("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function gi() {
			if (C.value) {
				k.value = !0, Ee.value = "";
				try {
					C.value = await s.reject(C.value.id), et.value = S("rechnungswerk", "Angebot als abgelehnt markiert.");
				} catch (e) {
					ta(e, S("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function _i() {
			if (A.value = null, C.value) {
				k.value = !0, Ee.value = "";
				try {
					let e = await s.convert(C.value.id);
					a.push({
						name: "invoice-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					ta(e, S("rechnungswerk", "Übernahme fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		function vi() {
			Ce.value = "", A.value = "order";
		}
		async function yi() {
			if (A.value = null, C.value) {
				k.value = !0, Ee.value = "";
				try {
					let e = await vw({
						quoteId: C.value.id,
						orderTitle: Ce.value.trim()
					});
					a.push({
						name: "order-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					ta(e, S("rechnungswerk", "Anlegen fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function bi() {
			if (A.value = null, C.value) {
				k.value = !0, Ee.value = "";
				try {
					let e = await s.revise(C.value.id);
					a.push({
						name: "quote-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					ta(e, S("rechnungswerk", "Revidieren fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function xi(e) {
			if (C.value) {
				tt.value = !0, Ee.value = "";
				try {
					let t = g.value ? await yC(C.value.id, e) : await o4(C.value.id, e);
					ge.value++, ur++, mn.value = null, rt.value = !1, et.value = _S(g.value, e.to, t.attachments?.length ?? 0);
				} catch (e) {
					ta(e, S("rechnungswerk", "Versand fehlgeschlagen"));
				} finally {
					tt.value = !1;
				}
			}
		}
		async function Si() {
			if (A.value = null, _.value) {
				if (!w.value) {
					ea();
					return;
				}
				k.value = !0;
				try {
					await l.remove(w.value.id), ct = null, ea();
				} catch (e) {
					ta(e, S("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			} else if (!C.value) ea();
			else {
				k.value = !0;
				try {
					await b.value.remove(C.value.id), ct = null, ea();
				} catch (e) {
					ta(e, S("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		function Ci() {
			A.value = "debitReturn";
		}
		async function wi(e) {
			if (A.value = null, C.value) {
				k.value = !0;
				try {
					let t = await gS(C.value.id, C.value.number, e);
					await sr(C.value.id), et.value = t;
				} catch (e) {
					ta(e, S("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function Ti() {
			if (A.value = null, C.value) {
				k.value = !0;
				try {
					let e = await o.cancel(C.value.id), t = e.datevMailSent;
					await sr(e.id), et.value = "", t === !0 ? et.value = S("rechnungswerk", "Storniert. Der Stornobeleg wurde automatisch an DATEV gesendet.") : t === null && (Ee.value = S("rechnungswerk", "Storno erstellt, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich der Stornobeleg nachsenden."));
				} catch (e) {
					ta(e, S("rechnungswerk", "Stornieren fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function Ei() {
			if (C.value) {
				nt.value = !0, Ee.value = "", et.value = "";
				try {
					let e = await s4(C.value.id);
					await sr(C.value.id), e.sent ? et.value = S("rechnungswerk", "Rechnung wurde an DATEV gesendet.") : Ee.value = S("rechnungswerk", "Der DATEV-Versand ist fehlgeschlagen.");
				} catch (e) {
					ta(e, S("rechnungswerk", "DATEV-Versand fehlgeschlagen"));
				} finally {
					nt.value = !1;
				}
			}
		}
		function ea() {
			a.push({ name: ne.value });
		}
		function ta(e, t) {
			Ee.value = e.message ?? t, console.error("[rechnungswerk] editor:", e);
		}
		return (e, t) => {
			let n = p("router-link"), r = u("tooltip");
			return O(), U("div", sT, [
				L("div", cT, [V(W(xn), null, {
					default: X(() => [V(W(ar), {
						name: v.value ? W(S)("rechnungswerk", "Aufträge") : _.value ? W(S)("rechnungswerk", "Serienrechnungen") : g.value ? W(S)("rechnungswerk", "Angebote") : W(S)("rechnungswerk", "Rechnungen"),
						to: { name: ne.value }
					}, null, 8, ["name", "to"]), V(W(ar), { name: gn.value }, null, 8, ["name"])]),
					_: 1
				}), C.value && !v.value ? (O(), U("span", lT, [
					L("span", uT, [(O(), q(pe(Tt(C.value.status)), {
						size: 18,
						class: R(["rw-sicon", `rw-sicon--${C.value.status}`])
					}, null, 8, ["class"])), F(" " + K(tn.value), 1)]),
					!g.value && C.value.invoiceType !== "invoice" ? i((O(), U("span", dT, [F(K(nn.value), 1)])), [[r, cn.value]]) : B("", !0),
					C.value.billingKind ? (O(), U("span", fT, K(C.value.billingKind === "final" ? W(S)("rechnungswerk", "Schlussrechnung") : W(S)("rechnungswerk", "Abschlag")), 1)) : B("", !0),
					g.value && C.value.relatedQuoteNumber ? (O(), U("span", pT, K(W(S)("rechnungswerk", "Revision von {number}", { number: C.value.relatedQuoteNumber })), 1)) : B("", !0),
					C.value.datevStatus && rn.value ? (O(), U("span", {
						key: 3,
						class: "rw-status-tag",
						title: W(S)("rechnungswerk", "DATEV-Übergabe")
					}, [(O(), q(pe(Et(C.value.datevStatus)), {
						size: 18,
						class: R(["rw-sicon", `rw-sicon--datev-${C.value.datevStatus}`])
					}, null, 8, ["class"])), F(" " + K(rn.value), 1)], 8, mT)) : B("", !0)
				])) : B("", !0)]),
				Ee.value ? (O(), q(W(Q), {
					key: 0,
					type: "error",
					text: Ee.value
				}, null, 8, ["text"])) : B("", !0),
				et.value ? (O(), q(W(Q), {
					key: 1,
					type: "success",
					text: et.value
				}, null, 8, ["text"])) : B("", !0),
				bt.value ? (O(), q(W(Q), {
					key: 2,
					type: "info",
					text: W(S)("rechnungswerk", "Neue Aufträge und Abschlagsrechnungen sind Teil von WerkPlus. Angefangene Aufträge kannst du weiter bearbeiten.")
				}, {
					actions: X(() => [V(w_)]),
					_: 1
				}, 8, ["text"])) : B("", !0),
				xt.value ? (O(), q(W(Q), {
					key: 3,
					type: "info",
					text: W(S)("rechnungswerk", "Abschlagsrechnungen sind Teil von WerkPlus. Ohne WerkPlus lässt sich dieser Entwurf nicht festschreiben.")
				}, {
					actions: X(() => [V(w_)]),
					_: 1
				}, 8, ["text"])) : B("", !0),
				be.value.length > 0 ? (O(), q(W(Q), {
					key: 4,
					type: "warning",
					"data-test": "open-advances"
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Noch nicht erledigte Abschläge: {list}. Erfasse im Auftrag zuerst die Zahlung, storniere sie oder lösche den Entwurf. Danach lässt sich die Schlussrechnung festschreiben.", { list: be.value.join(", ") }, void 0, { escape: !1 })), 1)]),
					_: 1
				})) : z.value ? (O(), q(W(Q), {
					key: 5,
					type: "warning",
					text: bn.value ? W(S)("rechnungswerk", "Der Rundungsausgleich ist höher als der Rest. Setze ihn auf 0, dann lässt sich die Schlussrechnung festschreiben.") : W(S)("rechnungswerk", "Die erhaltenen Abschläge sind höher als die Endsumme. So lässt sich die Schlussrechnung nicht festschreiben.")
				}, null, 8, ["text"])) : B("", !0),
				I.value && !_t.value && !bt.value ? (O(), q(W(Q), {
					key: 6,
					type: "info",
					text: v.value ? W(S)("rechnungswerk", "Du hast keine Berechtigung, diesen Auftrag zu ändern.") : _.value ? w.value?.status === "ended" ? W(S)("rechnungswerk", "Diese Serie ist beendet und kann nicht mehr geändert werden.") : W(S)("rechnungswerk", "Du hast keine Berechtigung, diese Serie zu ändern.") : g.value ? W(S)("rechnungswerk", "Dieses Angebot ist festgeschrieben und kann nicht mehr geändert werden.") : W(S)("rechnungswerk", "Diese Rechnung ist festgeschrieben und kann nicht mehr geändert werden.")
				}, null, 8, ["text"])) : B("", !0),
				_t.value ? (O(), q(W(Q), {
					key: 7,
					type: "info",
					text: W(S)("rechnungswerk", "Serienrechnungen sind Teil von WerkPlus. Der geplante Lauf ist pausiert.")
				}, {
					actions: X(() => [V(w_)]),
					_: 1
				}, 8, ["text"])) : B("", !0),
				!g.value && C.value?.documentBackfilled ? (O(), q(W(Q), {
					key: 8,
					type: "info",
					text: W(S)("rechnungswerk", "Dieser Beleg wurde nicht beim Festschreiben abgelegt, sondern später aus dem Datensatz erzeugt. Beträge, Positionen und Steuerausweis stimmen; Firmendaten und Layout entsprechen dem heutigen Stand, nicht dem von damals.")
				}, null, 8, ["text"])) : B("", !0),
				!_.value && C.value?.recurringId != null ? (O(), q(W(Q), {
					key: 9,
					type: "info"
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Diese Rechnung wurde aus einer Serie erzeugt.")) + " ", 1), V(n, {
						class: "rw-doc-link",
						to: {
							name: "recurring-detail",
							params: { id: String(C.value.recurringId) }
						}
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Serie öffnen")), 1)]),
						_: 1
					}, 8, ["to"])]),
					_: 1
				})) : B("", !0),
				!v.value && C.value?.orderId != null ? (O(), q(W(Q), {
					key: 10,
					type: "info"
				}, {
					default: X(() => [F(K(D.value && !I.value ? W(S)("rechnungswerk", "Betrag, Kunde und Steuerfall kommen aus dem Auftrag „{title}“. Für einen anderen Betrag den Entwurf löschen und neu anlegen.", { title: C.value.orderTitle ?? "" }, void 0, { escape: !1 }) : _e.value && !I.value ? W(S)("rechnungswerk", "Diese Schlussrechnung gehört zum Auftrag „{title}“. Du kannst die Positionen anpassen, etwa für Nachträge. Kunde und Steuerfall kommen aus dem Auftrag. Prüfe den Leistungszeitraum: Er stammt aus der Planung.", { title: C.value.orderTitle ?? "" }, void 0, { escape: !1 }) : W(S)("rechnungswerk", "Diese Rechnung gehört zum Auftrag „{title}“.", { title: C.value.orderTitle ?? "" }, void 0, { escape: !1 })) + " ", 1), V(n, {
						class: "rw-doc-link",
						to: {
							name: "order-detail",
							params: { id: String(C.value.orderId) }
						}
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Auftrag öffnen")), 1)]),
						_: 1
					}, 8, ["to"])]),
					_: 1
				})) : B("", !0),
				mn.value ? (O(), q(W(Q), {
					key: 11,
					type: "warning",
					"data-test": "automation-failure",
					text: hn.value
				}, null, 8, ["text"])) : B("", !0),
				rr.value ? (O(), U("section", hT, [
					L("h3", null, K(W(S)("rechnungswerk", "Absender")), 1),
					V(tT, {
						company: rr.value,
						detail: ir.value
					}, null, 8, ["company", "detail"]),
					nr.value && ue.value === null ? (O(), U("p", gT, K(W(S)("rechnungswerk", "Die Firma wechselst du oben in der Navigation.")), 1)) : B("", !0)
				])) : B("", !0),
				_.value ? (O(), U("section", gE, [
					L("h3", null, K(W(S)("rechnungswerk", "Zeitplan")), 1),
					L("div", _E, [L("label", vE, [L("span", null, K(W(S)("rechnungswerk", "Name der Serie")), 1), i(L("input", {
						"onUpdate:modelValue": t[9] ||= (e) => de.value = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						"data-test": "recurring-name",
						readonly: I.value
					}, null, 8, yE), [[H, de.value]])])]),
					L("div", bE, [
						L("label", xE, [L("span", null, K(W(S)("rechnungswerk", "Intervall")), 1), i(L("select", {
							"onUpdate:modelValue": t[10] ||= (e) => E.intervalMonths = e,
							class: "rw-input",
							"data-test": "recurring-interval",
							disabled: I.value || yt.value
						}, [
							L("option", CE, K(W(S)("rechnungswerk", "monatlich")), 1),
							L("option", wE, K(W(S)("rechnungswerk", "vierteljährlich")), 1),
							L("option", TE, K(W(S)("rechnungswerk", "halbjährlich")), 1),
							L("option", EE, K(W(S)("rechnungswerk", "jährlich")), 1)
						], 8, SE), [[
							oe,
							E.intervalMonths,
							void 0,
							{ number: !0 }
						]])]),
						L("label", eD, [L("span", null, K(W(S)("rechnungswerk", "Termin am Tag des Monats")), 1), i(L("input", {
							"onUpdate:modelValue": t[11] ||= (e) => E.anchorDay = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "31",
							step: "1",
							"data-test": "recurring-anchor",
							readonly: I.value,
							disabled: yt.value
						}, null, 8, tD), [[
							H,
							E.anchorDay,
							void 0,
							{ number: !0 }
						]])]),
						L("label", nD, [L("span", null, K(W(S)("rechnungswerk", "Erster Termin")), 1), i(L("input", {
							"onUpdate:modelValue": t[12] ||= (e) => E.startDate = e,
							class: "rw-input",
							type: "date",
							"data-test": "recurring-start",
							readonly: I.value,
							disabled: yt.value,
							onChange: er
						}, null, 40, rD), [[H, E.startDate]])])
					]),
					L("div", iD, [
						L("label", aD, [L("span", null, K(W(S)("rechnungswerk", "Abrechnung")), 1), i(L("select", {
							"onUpdate:modelValue": t[13] ||= (e) => E.billingMode = e,
							class: "rw-input",
							"data-test": "recurring-billing",
							disabled: I.value
						}, [L("option", sD, K(W(S)("rechnungswerk", "im Voraus")), 1), L("option", cD, K(W(S)("rechnungswerk", "im Nachhinein")), 1)], 8, oD), [[oe, E.billingMode]])]),
						L("label", lD, [L("span", null, K(W(S)("rechnungswerk", "Leistungszeitraum")), 1), i(L("select", {
							"onUpdate:modelValue": t[14] ||= (e) => E.periodType = e,
							class: "rw-input",
							"data-test": "recurring-period-type",
							disabled: I.value
						}, [L("option", dD, K(W(S)("rechnungswerk", "volle Kalendermonate")), 1), L("option", fD, K(W(S)("rechnungswerk", "von Termin zu Termin")), 1)], 8, uD), [[oe, E.periodType]])]),
						L("label", pD, [L("span", null, K(W(S)("rechnungswerk", "Ende der Serie")), 1), i(L("select", {
							"onUpdate:modelValue": t[15] ||= (e) => E.endType = e,
							class: "rw-input",
							"data-test": "recurring-end-type",
							disabled: I.value
						}, [
							L("option", hD, K(W(S)("rechnungswerk", "nicht beendet")), 1),
							L("option", gD, K(W(S)("rechnungswerk", "nach Anzahl")), 1),
							L("option", _D, K(W(S)("rechnungswerk", "zu einem Datum")), 1)
						], 8, mD), [[oe, E.endType]])])
					]),
					E.endType === "count" ? (O(), U("div", vD, [L("label", yD, [L("span", null, K(W(S)("rechnungswerk", "Anzahl der Rechnungen")), 1), i(L("input", {
						"onUpdate:modelValue": t[16] ||= (e) => E.endCount = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1",
						readonly: I.value
					}, null, 8, bD), [[
						H,
						E.endCount,
						void 0,
						{ number: !0 }
					]])])])) : B("", !0),
					E.endType === "date" ? (O(), U("div", xD, [L("label", SD, [L("span", null, K(W(S)("rechnungswerk", "Enddatum")), 1), i(L("input", {
						"onUpdate:modelValue": t[17] ||= (e) => E.endDate = e,
						class: "rw-input",
						type: "date",
						readonly: I.value
					}, null, 8, CD), [[H, E.endDate]])])])) : B("", !0),
					L("p", wD, K(W(S)("rechnungswerk", "Platzhalter in Anrede, Positionen und Schlusstext: {placeholders}. Sie werden je Termin durch den Leistungszeitraum ersetzt.", { placeholders: "{leistungsmonat}, {quartal}, {jahr}, {zeitraum_von}, {zeitraum_bis}" })), 1),
					le.value.length > 0 ? (O(), q(W(Q), {
						key: 2,
						type: "warning",
						text: W(S)("rechnungswerk", "Unbekannte Platzhalter in der Vorlage: {names}. Prüfe bitte die Vorlage der Serie; sie werden nicht ersetzt.", { names: le.value.join(", ") })
					}, null, 8, ["text"])) : B("", !0),
					ae.value.length > 0 ? (O(), U("div", TD, [L("span", null, K(W(S)("rechnungswerk", "Nächste drei Termine")) + ":", 1), L("ol", null, [(O(!0), U(P, null, Y(ae.value, (e) => (O(), U("li", { key: e.date }, K(W(S)("rechnungswerk", "{date}: Leistungszeitraum {start} bis {end}", {
						date: W(aT)(e.date),
						start: W(aT)(e.start),
						end: W(aT)(e.end)
					})), 1))), 128))])])) : w.value ? B("", !0) : (O(), U("p", ED, K(W(S)("rechnungswerk", "Die nächsten drei Termine werden nach dem Speichern gezeigt.")), 1))
				])) : (O(), U("section", _T, [
					L("h3", null, K(v.value ? W(S)("rechnungswerk", "Auftragsdaten") : g.value ? W(S)("rechnungswerk", "Angebotsdaten") : W(S)("rechnungswerk", "Rechnungsdaten")), 1),
					v.value ? (O(), U("div", vT, [L("label", yT, [L("span", null, K(W(S)("rechnungswerk", "Bezeichnung des Auftrags")), 1), i(L("input", {
						"onUpdate:modelValue": t[0] ||= (e) => Ce.value = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						"data-test": "order-title",
						readonly: I.value,
						placeholder: W(S)("rechnungswerk", "z. B. Dachausbau Einfamilienhaus")
					}, null, 8, bT), [[H, Ce.value]])])])) : B("", !0),
					L("div", xT, [
						v.value ? B("", !0) : (O(), U("label", ST, [L("span", null, K(g.value ? W(S)("rechnungswerk", "Angebotsnummer") : W(S)("rechnungswerk", "Rechnungsnummer")), 1), L("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: C.value?.number ?? W(S)("rechnungswerk", "(wird vergeben)")
						}, null, 8, CT)])),
						L("label", wT, [L("span", null, K(xe.value ? W(S)("rechnungswerk", "Voraussichtlich ab (optional)") : g.value ? W(S)("rechnungswerk", "Geplanter Leistungszeitraum (optional)") : W(S)("rechnungswerk", "Leistungsdatum /-zeitraum")), 1), i(L("input", {
							"onUpdate:modelValue": t[1] ||= (e) => N.performancePeriodStart = e,
							class: "rw-input",
							type: "date",
							readonly: I.value
						}, null, 8, TT), [[H, N.performancePeriodStart]])]),
						L("label", ET, [L("span", null, K(W(S)("rechnungswerk", "bis (optional)")), 1), i(L("input", {
							"onUpdate:modelValue": t[2] ||= (e) => N.performancePeriodEnd = e,
							class: "rw-input",
							type: "date",
							readonly: I.value
						}, null, 8, eE), [[H, N.performancePeriodEnd]])])
					]),
					L("p", tE, K(xe.value ? W(S)("rechnungswerk", "Wann die Leistung voraussichtlich erbracht wird. Steht als Hinweis auf jeder Abschlagsrechnung; ohne Angabe steht dort, dass der Zeitpunkt noch nicht feststeht.") : g.value ? W(S)("rechnungswerk", "Optional: geplanter Termin oder Zeitraum der Leistung. Nur das erste Feld → Datum, beide Felder → Zeitraum. Für ein Angebot nicht verpflichtend.") : W(S)("rechnungswerk", "Pflichtangabe nach § 14 UStG: Nur das erste Feld ausfüllen → Leistungsdatum. Beide Felder → Leistungszeitraum.")), 1),
					L("details", {
						class: "more",
						open: st.value,
						onToggle: t[8] ||= (e) => st.value = e.target.open
					}, [
						L("summary", null, K(g.value ? W(S)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt)") : W(S)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt, Leitweg-ID)")), 1),
						L("div", rE, [
							L("label", iE, [L("span", null, K(W(S)("rechnungswerk", "Referenznummer")), 1), i(L("input", {
								"onUpdate:modelValue": t[3] ||= (e) => N.referenceNumber = e,
								class: "rw-input",
								type: "text",
								readonly: I.value
							}, null, 8, aE), [[H, N.referenceNumber]])]),
							L("label", oE, [L("span", null, K(W(S)("rechnungswerk", "Bestellnummer")), 1), i(L("input", {
								"onUpdate:modelValue": t[4] ||= (e) => N.orderNumber = e,
								class: "rw-input",
								type: "text",
								readonly: I.value
							}, null, 8, sE), [[H, N.orderNumber]])]),
							g.value ? (O(), U("span", uE)) : (O(), U("label", cE, [L("span", null, K(W(S)("rechnungswerk", "Käuferreferenz / Leitweg-ID (BT-10)")), 1), i(L("input", {
								"onUpdate:modelValue": t[5] ||= (e) => N.buyerReference = e,
								class: "rw-input",
								type: "text",
								readonly: I.value,
								placeholder: W(S)("rechnungswerk", "nur für öffentliche Auftraggeber")
							}, null, 8, lE), [[H, N.buyerReference]])]))
						]),
						L("div", dE, [
							L("label", fE, [L("span", null, K(W(S)("rechnungswerk", "Vertragsnummer (BT-12)")), 1), i(L("input", {
								"onUpdate:modelValue": t[6] ||= (e) => N.contractNumber = e,
								class: "rw-input",
								type: "text",
								readonly: I.value
							}, null, 8, pE), [[H, N.contractNumber]])]),
							L("label", mE, [L("span", null, K(W(S)("rechnungswerk", "Objekt-/Projektkennung (BT-18)")), 1), i(L("input", {
								"onUpdate:modelValue": t[7] ||= (e) => N.projectReference = e,
								class: "rw-input",
								type: "text",
								readonly: I.value
							}, null, 8, hE), [[H, N.projectReference]])]),
							t[67] ||= L("span", {
								class: "rw-field",
								"aria-hidden": "true"
							}, null, -1)
						])
					], 40, nE)
				])),
				_.value ? (O(), U("section", eO, [L("h3", null, K(W(S)("rechnungswerk", "Festschreiben und Versand")), 1), V(p9, {
					mode: E.mode,
					"onUpdate:mode": t[18] ||= (e) => E.mode = e,
					mailSubject: E.mailSubject,
					"onUpdate:mailSubject": t[19] ||= (e) => E.mailSubject = e,
					mailBody: E.mailBody,
					"onUpdate:mailBody": t[20] ||= (e) => E.mailBody = e,
					defaultSubject: W(g7),
					defaultBody: fn(N.greeting, N.extraText),
					recipientEmail: N.recipientEmail,
					datev: un.value,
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
				])])) : B("", !0),
				_.value && w.value ? (O(), U("section", tO, [L("h3", null, K(W(S)("rechnungswerk", "Erzeugte Rechnungen")), 1), ce.value ? (O(), q(W(Q), {
					key: 0,
					type: "warning",
					text: W(S)("rechnungswerk", "Die erzeugten Rechnungen konnten nicht geladen werden.")
				}, null, 8, ["text"])) : se.value.length === 0 ? (O(), U("p", nO, K(W(S)("rechnungswerk", "Für diese Serie wurde noch keine Rechnung erzeugt.")), 1)) : (O(), U("div", rO, [L("table", iO, [L("thead", null, [L("tr", null, [
					L("th", null, K(W(S)("rechnungswerk", "Termin")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Status")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Rechnung")), 1),
					L("th", aO, K(W(S)("rechnungswerk", "Betrag")), 1),
					t[68] ||= L("th", null, null, -1)
				])]), L("tbody", null, [(O(!0), U(P, null, Y(se.value, (e) => (O(), U("tr", { key: e.id }, [
					L("td", null, K(W(aT)(e.runDate)), 1),
					L("td", oO, K(e.openFailure ? e.openFailure === "commit_failed" ? S("rechnungswerk", "Festschreiben gescheitert") : S("rechnungswerk", "Versand gescheitert") : e.invoice ? S("rechnungswerk", h4[e.invoice.status]) : "—"), 1),
					L("td", null, [e.invoice ? (O(), q(n, {
						key: 0,
						class: "rw-doc-link",
						to: {
							name: "invoice-detail",
							params: { id: String(e.invoice.id) }
						}
					}, {
						default: X(() => [F(K(e.invoice.number ?? W(S)("rechnungswerk", "Entwurf")), 1)]),
						_: 2
					}, 1032, ["to"])) : (O(), U("span", sO, K(W(S)("rechnungswerk", "gelöscht")), 1))]),
					L("td", cO, K(e.invoice ? W($)(e.invoice.totalCents) : "—"), 1),
					L("td", null, K(e.catchUp ? W(S)("rechnungswerk", "nachgeholt") : e.status === "sent" ? W(S)("rechnungswerk", "an den Kunden gesendet") : ""), 1)
				]))), 128))])])]))])) : B("", !0),
				L("section", lO, [
					L("h3", null, K(W(S)("rechnungswerk", "Empfänger")), 1),
					!I.value && !ve.value ? (O(), U("div", uO, [L("label", dO, [
						L("span", null, K(W(S)("rechnungswerk", "Kunde übernehmen")), 1),
						V(m8, { onSelect: pr }),
						L("span", fO, K(W(S)("rechnungswerk", "Kunde auswählen, um die Empfängerdaten automatisch zu übernehmen.")), 1)
					])])) : B("", !0),
					L("div", pO, [L("label", mO, [L("span", null, K(W(S)("rechnungswerk", "Name")), 1), !I.value && !ve.value ? (O(), q(wb, {
						key: 0,
						modelValue: N.recipientName,
						"onUpdate:modelValue": t[21] ||= (e) => N.recipientName = e,
						onSelect: mr
					}, null, 8, ["modelValue"])) : I.value ? (O(), U("input", {
						key: 2,
						class: "rw-input",
						type: "text",
						readonly: "",
						value: N.recipientName
					}, null, 8, gO)) : i((O(), U("input", {
						key: 1,
						"onUpdate:modelValue": t[22] ||= (e) => N.recipientName = e,
						class: "rw-input",
						type: "text",
						readonly: ve.value && !!C.value?.recipientName
					}, null, 8, hO)), [[H, N.recipientName]])]), L("label", _O, [L("span", null, K(W(S)("rechnungswerk", "E-Mail")), 1), i(L("input", {
						"onUpdate:modelValue": t[23] ||= (e) => N.recipientEmail = e,
						class: "rw-input",
						type: "email",
						readonly: I.value
					}, null, 8, vO), [[H, N.recipientEmail]])])]),
					L("div", yO, [L("label", bO, [
						L("span", null, K(W(S)("rechnungswerk", "Adresszusatz")), 1),
						i(L("input", {
							"onUpdate:modelValue": t[24] ||= (e) => N.recipientAddressAddition = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, xO), [[H, N.recipientAddressAddition]]),
						L("span", SO, K(W(S)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					])]),
					L("div", CO, [
						L("label", wO, [L("span", null, K(W(S)("rechnungswerk", "Straße")), 1), i(L("input", {
							"onUpdate:modelValue": t[25] ||= (e) => N.recipientAddress = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, TO), [[H, N.recipientAddress]])]),
						L("label", EO, [L("span", null, K(W(S)("rechnungswerk", "PLZ")), 1), i(L("input", {
							"onUpdate:modelValue": t[26] ||= (e) => N.recipientPostalCode = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, ek), [[H, N.recipientPostalCode]])]),
						L("label", tk, [L("span", null, K(W(S)("rechnungswerk", "Ort")), 1), i(L("input", {
							"onUpdate:modelValue": t[27] ||= (e) => N.recipientCity = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, nk), [[H, N.recipientCity]])]),
						L("label", rk, [L("span", null, K(W(S)("rechnungswerk", "Land")), 1), V(r8, {
							modelValue: N.recipientCountry,
							"onUpdate:modelValue": t[28] ||= (e) => N.recipientCountry = e,
							disabled: I.value || ve.value && !!C.value?.recipientCountry
						}, null, 8, ["modelValue", "disabled"])])
					]),
					L("div", ik, [
						L("label", ak, [L("span", null, K(W(S)("rechnungswerk", "USt-IdNr. (optional)")), 1), i(L("input", {
							"onUpdate:modelValue": t[29] ||= (e) => N.recipientVatId = e,
							class: "rw-input",
							type: "text",
							readonly: I.value || ve.value && !!C.value?.recipientVatId
						}, null, 8, ok), [[H, N.recipientVatId]])]),
						L("label", sk, [L("span", null, K(W(S)("rechnungswerk", "Ansprechpartner (optional)")), 1), i(L("input", {
							"onUpdate:modelValue": t[30] ||= (e) => N.recipientContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, ck), [[H, N.recipientContactPerson]])]),
						L("label", lk, [L("span", null, K(W(S)("rechnungswerk", "Telefon (optional)")), 1), i(L("input", {
							"onUpdate:modelValue": t[31] ||= (e) => N.recipientPhone = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, uk), [[H, N.recipientPhone]])])
					]),
					L("div", dk, [L("label", fk, [L("span", null, K(W(S)("rechnungswerk", "Kundennummer (optional)")), 1), i(L("input", {
						"onUpdate:modelValue": t[32] ||= (e) => N.recipientCustomerNumber = e,
						class: "rw-input",
						type: "text",
						readonly: I.value
					}, null, 8, pk), [[H, N.recipientCustomerNumber]])]), L("label", mk, [L("span", null, K(W(S)("rechnungswerk", "Lieferantennummer (optional)")), 1), i(L("input", {
						"onUpdate:modelValue": t[33] ||= (e) => N.supplierNumber = e,
						class: "rw-input",
						type: "text",
						readonly: I.value
					}, null, 8, hk), [[H, N.supplierNumber]])])])
				]),
				L("section", gk, [
					L("h3", null, K(v.value ? W(S)("rechnungswerk", "Ansprechpartner (für diesen Auftrag)") : g.value ? W(S)("rechnungswerk", "Ansprechpartner (für dieses Angebot)") : W(S)("rechnungswerk", "Ansprechpartner (für diese Rechnung)")), 1),
					L("div", _k, [
						L("label", vk, [L("span", null, K(W(S)("rechnungswerk", "Name")), 1), i(L("input", {
							"onUpdate:modelValue": t[34] ||= (e) => N.sellerContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, yk), [[H, N.sellerContactPerson]])]),
						L("label", bk, [L("span", null, K(W(S)("rechnungswerk", "Telefon")), 1), i(L("input", {
							"onUpdate:modelValue": t[35] ||= (e) => N.sellerContactPhone = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, xk), [[H, N.sellerContactPhone]])]),
						L("label", Sk, [L("span", null, K(W(S)("rechnungswerk", "E-Mail")), 1), i(L("input", {
							"onUpdate:modelValue": t[36] ||= (e) => N.sellerContactEmail = e,
							class: "rw-input",
							type: "email",
							readonly: I.value
						}, null, 8, Ck), [[H, N.sellerContactEmail]])])
					]),
					L("p", wk, K(v.value ? W(S)("rechnungswerk", "Gilt für alle Rechnungen dieses Auftrags und lässt sich dort noch ändern; leer lassen → Firmenkontakt.") : g.value ? W(S)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für dieses Angebot änderbar; leer lassen → Firmenkontakt.") : W(S)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für diese Rechnung änderbar; leer lassen → Firmenkontakt.")), 1)
				]),
				L("section", Tk, [L("div", Ek, [L("h3", null, K(W(S)("rechnungswerk", "Anrede & Einleitung")), 1), !I.value && x.value.length > 0 ? (O(), q(W(f), {
					key: 0,
					forceMenu: "",
					menuName: W(S)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: X(() => [V(hd, { size: 18 })]),
					default: X(() => [(O(!0), U(P, null, Y(x.value, (e) => (O(), q(W(me), {
						key: e.id,
						onClick: (t) => function(e) {
							N.greeting = e.content ?? "";
						}(e)
					}, {
						default: X(() => [F(K(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : B("", !0)]), L("label", eA, [L("span", null, K(W(S)("rechnungswerk", "Anrede & Einleitung")), 1), i(L("textarea", {
					"onUpdate:modelValue": t[37] ||= (e) => N.greeting = e,
					class: "rw-input",
					rows: "3",
					readonly: I.value,
					placeholder: W(S)("rechnungswerk", "Anrede und Einleitung – Vorgabe aus den Textbausteinen")
				}, null, 8, tA), [[H, N.greeting]])])]),
				L("section", nA, [L("h3", null, K(W(S)("rechnungswerk", "Positionen")), 1), V(r5, {
					items: we.value,
					"onUpdate:items": t[38] ||= (e) => we.value = e,
					products: W(d).products,
					readonly: I.value || D.value,
					smallBusiness: Se.value,
					specialTaxCase: N.specialTaxCase,
					defaultTaxRateBp: W(m).settings?.defaultTaxRateBp ?? 1900
				}, null, 8, [
					"items",
					"products",
					"readonly",
					"smallBusiness",
					"specialTaxCase",
					"defaultTaxRateBp"
				])]),
				_e.value ? (O(), U("section", rA, [
					L("h3", null, K(W(S)("rechnungswerk", "Erhaltene Abschläge")), 1),
					L("p", iA, K(ye.value.length > 0 ? W(S)("rechnungswerk", "Erhaltene Abschläge werden automatisch abgezogen. Die Abzüge lassen sich nicht ändern.") : W(S)("rechnungswerk", "Zu diesem Auftrag gibt es keinen erhaltenen Abschlag.")), 1),
					ye.value.length > 0 ? (O(), U("div", aA, [L("table", oA, [L("thead", null, [L("tr", null, [
						L("th", null, K(W(S)("rechnungswerk", "Bezeichnung")), 1),
						Se.value ? B("", !0) : (O(), U("th", sA, K(W(S)("rechnungswerk", "USt")), 1)),
						L("th", cA, K(W(S)("rechnungswerk", "Summe netto")), 1)
					])]), L("tbody", null, [(O(!0), U(P, null, Y(ye.value, (e) => (O(), U("tr", { key: e.id }, [
						L("td", null, K(e.name), 1),
						Se.value ? B("", !0) : (O(), U("td", lA, K(W(ov)(mt.value ? 0 : e.taxRateBp)), 1)),
						L("td", uA, K(W($)(e.lineTotalCents)), 1)
					]))), 128))])])])) : B("", !0)
				])) : B("", !0),
				L("section", dA, [L("h3", null, K(W(S)("rechnungswerk", "Steuer & Summen")), 1), L("div", fA, [L("div", pA, [
					L("div", mA, [L("label", hA, [L("span", null, K(W(S)("rechnungswerk", "Steuerfall")), 1), i(L("select", {
						"onUpdate:modelValue": t[39] ||= (e) => N.specialTaxCase = e,
						class: "rw-input",
						disabled: I.value || ve.value
					}, [
						L("option", _A, K(W(S)("rechnungswerk", "Regelbesteuerung")), 1),
						L("option", vA, K(W(S)("rechnungswerk", "Reverse Charge (§ 13b – Steuerschuldnerschaft des Leistungsempfängers)")), 1),
						L("option", yA, K(W(S)("rechnungswerk", "Innergemeinschaftliche Lieferung (steuerfrei)")), 1),
						L("option", bA, K(W(S)("rechnungswerk", "Ausfuhrlieferung Drittland (steuerfrei)")), 1),
						L("option", xA, K(W(S)("rechnungswerk", "Steuerfrei im Inland (z. B. § 4 UStG)")), 1)
					], 8, gA), [[oe, N.specialTaxCase]])])]),
					N.specialTaxCase === "exempt_domestic" ? (O(), U("div", SA, [L("label", CA, [L("span", null, K(W(S)("rechnungswerk", "Befreiungsgrund")), 1), i(L("input", {
						"onUpdate:modelValue": t[40] ||= (e) => N.taxExemptionReason = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						disabled: I.value || ve.value
					}, null, 8, wA), [[H, N.taxExemptionReason]])])])) : B("", !0),
					N.specialTaxCase === "" ? B("", !0) : (O(), q(W(Q), {
						key: 1,
						type: "info",
						text: W(S)("rechnungswerk", "Für diesen Steuerfall wird keine Umsatzsteuer berechnet (0 %). Ein entsprechender Hinweis erscheint auf der Rechnung.")
					}, null, 8, ["text"])),
					!v.value && !D.value ? (O(), U("div", TA, [L("label", EA, [L("span", null, K(W(S)("rechnungswerk", "Rundungsausgleich")), 1), i(L("input", {
						"onUpdate:modelValue": t[41] ||= (e) => N.roundingAdjustmentCents = e,
						class: "rw-input",
						type: "number",
						step: "0.01",
						readonly: I.value,
						placeholder: W(S)("rechnungswerk", "z. B. 0,01 für einen festen Endbetrag")
					}, null, 8, ej), [[H, N.roundingAdjustmentCents]])])])) : B("", !0),
					vn.value ? (O(), q(W(Q), {
						key: 3,
						type: "error",
						text: W(S)("rechnungswerk", "Der Rundungsausgleich muss zwischen -0,99 € und 0,99 € liegen.")
					}, null, 8, ["text"])) : B("", !0)
				]), L("div", tj, [L("div", nj, [
					L("div", rj, [L("span", null, K(W(S)("rechnungswerk", "Zwischensumme (netto)")), 1), L("strong", null, K(W($)(yn.value.subtotalCents)), 1)]),
					(O(!0), U(P, null, Y(yn.value.taxBreakdown, (e) => (O(), U("div", {
						key: e.rateBp,
						class: "rw-kpi-row rw-kpi-row--muted"
					}, [L("span", null, K(W(S)("rechnungswerk", "USt {rate}", { rate: W(ov)(e.rateBp) })) + " (" + K(W($)(e.netCents)) + ")", 1), L("span", null, K(W($)(e.taxCents)), 1)]))), 128)),
					yn.value.roundingAdjustmentCents === 0 ? B("", !0) : (O(), U("div", ij, [L("span", null, K(W(S)("rechnungswerk", "Gesamtbetrag")), 1), L("strong", null, K(W($)(yn.value.subtotalCents + Sn.value)), 1)])),
					yn.value.roundingAdjustmentCents === 0 ? B("", !0) : (O(), U("div", aj, [L("span", null, K(W(S)("rechnungswerk", "Rundungsausgleich")), 1), L("span", null, K(W($)(yn.value.roundingAdjustmentCents)), 1)])),
					L("div", oj, [L("span", null, K(yn.value.roundingAdjustmentCents === 0 ? W(S)("rechnungswerk", "Gesamt (brutto)") : W(S)("rechnungswerk", "Zahlbetrag")), 1), L("strong", null, K(W($)(yn.value.totalCents)), 1)])
				])])])]),
				g.value ? (O(), U("section", hj, [
					L("h3", null, K(W(S)("rechnungswerk", "Gültigkeit")), 1),
					L("div", gj, [L("label", _j, [L("span", null, K(W(S)("rechnungswerk", "Gültig bis")), 1), i(L("input", {
						"onUpdate:modelValue": t[48] ||= (e) => N.validUntil = e,
						class: "rw-input",
						type: "date",
						readonly: I.value
					}, null, 8, vj), [[H, N.validUntil]])]), L("label", yj, [L("span", bj, [i(L("input", {
						"onUpdate:modelValue": t[49] ||= (e) => N.offerFreeform = e,
						type: "checkbox",
						disabled: I.value
					}, null, 8, xj), [[y, N.offerFreeform]]), F(" " + K(W(S)("rechnungswerk", "Freibleibendes Angebot (unverbindlich)")), 1)])])]),
					L("p", Sj, K(W(S)("rechnungswerk", "„Gültig bis“ setzt eine klare Annahmefrist (§ 148 BGB). „Freibleibend“ (§ 145 BGB) kennzeichnet das Angebot als unverbindlich – ein entsprechender Hinweis erscheint auf dem PDF.")), 1)
				])) : (O(), U("section", sj, [
					L("h3", null, K(W(S)("rechnungswerk", "Zahlungsbedingungen")), 1),
					lt.value ? (O(), q(aS, {
						key: 0,
						method: N.paymentMethod,
						"onUpdate:method": t[42] ||= (e) => N.paymentMethod = e,
						mandateId: N.mandateId,
						"onUpdate:mandateId": t[43] ||= (e) => N.mandateId = e,
						paymentTermDays: N.paymentTermDays,
						"onUpdate:paymentTermDays": t[44] ||= (e) => N.paymentTermDays = e,
						discountTerms: N.discountTerms,
						"onUpdate:discountTerms": t[45] ||= (e) => N.discountTerms = e,
						customerId: N.customerId,
						prenoticeDays: W(m).settings?.sepaPrenoticeDays ?? 14,
						readonly: I.value,
						directDebit: C.value?.directDebit ?? null,
						canRecordReturn: W(ot).info?.canEdit === !0,
						onRecordReturn: Ci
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
					])) : B("", !0),
					L("div", cj, [
						L("label", lj, [L("span", null, K(W(S)("rechnungswerk", "Zahlungsziel (Tage)")), 1), i(L("input", {
							"onUpdate:modelValue": t[46] ||= (e) => N.paymentTermDays = e,
							class: "rw-input",
							type: "number",
							min: "0",
							step: "1",
							readonly: I.value
						}, null, 8, uj), [[H, N.paymentTermDays]])]),
						v.value ? B("", !0) : (O(), U("label", dj, [L("span", null, K(W(S)("rechnungswerk", "Fällig am")), 1), L("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: ht.value || "—"
						}, null, 8, fj)])),
						N.paymentMethod !== "sepa_dd" && !v.value && !D.value ? (O(), U("label", pj, [L("span", null, K(W(S)("rechnungswerk", "Skonto")), 1), i(L("input", {
							"onUpdate:modelValue": t[47] ||= (e) => N.discountTerms = e,
							class: "rw-input",
							type: "text",
							readonly: I.value,
							placeholder: W(S)("rechnungswerk", "z. B. 2 % bei Zahlung bis\xA0…")
						}, null, 8, mj), [[H, N.discountTerms]])])) : B("", !0)
					]),
					St.value ? (O(), q(W(Q), {
						key: 1,
						type: "warning",
						text: W(S)("rechnungswerk", "Das Zahlungsziel ist kürzer als die Vorabankündigungsfrist von {days} Tagen. So lässt sich die Lastschrift-Rechnung nicht festschreiben.", { days: W(m).settings?.sepaPrenoticeDays ?? 14 })
					}, null, 8, ["text"])) : B("", !0)
				])),
				L("section", Cj, [L("div", wj, [L("h3", null, K(W(S)("rechnungswerk", "Schlusstext")), 1), !I.value && te.value.length > 0 ? (O(), q(W(f), {
					key: 0,
					forceMenu: "",
					menuName: W(S)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: X(() => [V(hd, { size: 18 })]),
					default: X(() => [(O(!0), U(P, null, Y(te.value, (e) => (O(), q(W(me), {
						key: e.id,
						onClick: (t) => function(e) {
							N.extraText = e.content ?? "";
						}(e)
					}, {
						default: X(() => [F(K(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : B("", !0)]), L("label", Tj, [L("span", null, K(W(S)("rechnungswerk", "Schlusstext / Anmerkungen")), 1), i(L("textarea", {
					"onUpdate:modelValue": t[50] ||= (e) => N.extraText = e,
					class: "rw-input",
					rows: "3",
					readonly: I.value,
					placeholder: W(S)("rechnungswerk", "Schlusstext – Vorgabe aus den Textbausteinen")
				}, null, 8, Ej), [[H, N.extraText]])])]),
				!I.value || Te.value.length > 0 ? (O(), U("section", eM, [
					L("h3", null, K(g.value ? W(S)("rechnungswerk", "Notizen / Hinweise auf dem Angebot") : W(S)("rechnungswerk", "Notizen / Hinweise auf der Rechnung")), 1),
					(O(!0), U(P, null, Y(Te.value, (e, t) => (O(), U("div", {
						key: t,
						class: "rw-note-row"
					}, [i(L("input", {
						"onUpdate:modelValue": (e) => Te.value[t] = e,
						class: "rw-input",
						type: "text",
						readonly: I.value,
						"aria-label": W(S)("rechnungswerk", "Notiz {index}", { index: t + 1 })
					}, null, 8, tM), [[H, Te.value[t]]]), I.value ? B("", !0) : (O(), q(W(J), {
						key: 0,
						variant: "tertiary",
						"aria-label": W(S)("rechnungswerk", "Notiz entfernen"),
						onClick: (e) => function(e) {
							Te.value.splice(e, 1);
						}(t)
					}, {
						icon: X(() => [V(v6, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"]))]))), 128)),
					I.value ? B("", !0) : (O(), q(W(J), {
						key: 0,
						variant: "tertiary",
						onClick: lr
					}, {
						icon: X(() => [V(vv, { size: 20 })]),
						default: X(() => [F(" " + K(W(S)("rechnungswerk", "Notiz hinzufügen")), 1)]),
						_: 1
					})),
					L("p", nM, K(g.value ? W(S)("rechnungswerk", "Erscheint als Freitext auf dem Angebot – kein strukturiertes Datenfeld.") : W(S)("rechnungswerk", "Erscheint als Freitext auf der Rechnung und in der E-Rechnung (Notiz, BT-22) – kein strukturiertes Datenfeld.")), 1)
				])) : B("", !0),
				v.value ? B("", !0) : (O(), U("section", rM, [L("h3", null, K(W(S)("rechnungswerk", "Anhänge für den Kundenversand")), 1), _.value && w.value ? (O(), U(P, { key: 0 }, [L("p", iM, K(W(S)("rechnungswerk", "Diese Anhänge übernimmt jede Rechnung, die die Serie ab jetzt erzeugt.")), 1), V(f7, {
					kind: "recurring",
					documentId: w.value.id,
					readonly: I.value
				}, null, 8, ["documentId", "readonly"])], 64)) : !_.value && C.value ? (O(), q(f7, {
					key: 1,
					kind: g.value ? "quote" : "invoice",
					documentId: C.value.id
				}, null, 8, ["kind", "documentId"])) : (O(), U("p", aM, K(W(S)("rechnungswerk", "Anhänge lassen sich nach dem ersten Speichern hinzufügen.")), 1))])),
				C.value && !v.value && (!_.value || w.value) ? (O(), U("section", oM, [L("h3", null, K(W(S)("rechnungswerk", "Verlauf")), 1), V(aC, {
					documentId: _.value && w.value ? w.value.id : C.value.id,
					documentType: _.value ? "recurring" : C.value.invoiceType,
					refreshKey: ge.value
				}, null, 8, [
					"documentId",
					"documentType",
					"refreshKey"
				])])) : B("", !0),
				L("div", sM, [v.value && !I.value ? (O(), q(W(J), {
					key: 0,
					variant: "primary",
					disabled: k.value,
					onClick: t[51] ||= (e) => Tr()
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])) : _.value ? (O(), U(P, { key: 1 }, [I.value ? B("", !0) : (O(), q(W(J), {
					key: 0,
					disabled: k.value,
					onClick: t[52] ||= (e) => Tr()
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])), w.value && gt.value ? (O(), q(W(J), {
					key: 1,
					variant: "error",
					disabled: k.value,
					onClick: ni
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Löschen")), 1)]),
					_: 1
				}, 8, ["disabled"])) : B("", !0)], 64)) : I.value ? C.value && !v.value ? (O(), U(P, { key: 3 }, [
					gt.value && W(l0)() && !g.value && C.value.invoiceType === "invoice" && C.value.status === "committed" ? (O(), q(W(J), {
						key: 0,
						onClick: pi
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Als Serie anlegen")), 1)]),
						_: 1
					})) : B("", !0),
					V(W(J), { onClick: fi }, {
						icon: X(() => [V(Cv, { size: 20 })]),
						default: X(() => [F(" " + K(W(S)("rechnungswerk", "PDF herunterladen")), 1)]),
						_: 1
					}),
					V(W(J), {
						variant: g.value ? "secondary" : "primary",
						disabled: tt.value,
						onClick: t[54] ||= (e) => rt.value = !0
					}, {
						icon: X(() => [V(C6, { size: 20 })]),
						default: X(() => [F(" " + K(W(S)("rechnungswerk", "An Kunde senden")), 1)]),
						_: 1
					}, 8, ["variant", "disabled"]),
					g.value ? B("", !0) : (O(), q(W(J), {
						key: 1,
						onClick: di
					}, {
						icon: X(() => [V(rf, { size: 20 })]),
						default: X(() => [F(" " + K(W(S)("rechnungswerk", "E-Rechnung prüfen")), 1)]),
						_: 1
					})),
					sn.value ? (O(), q(W(J), {
						key: 2,
						disabled: nt.value,
						onClick: Ei
					}, {
						icon: X(() => [V(tb, { size: 20 })]),
						default: X(() => [F(" " + K(W(S)("rechnungswerk", "An DATEV senden")), 1)]),
						_: 1
					}, 8, ["disabled"])) : B("", !0),
					C.value.invoiceType === "invoice" && C.value.status === "committed" ? (O(), q(W(J), {
						key: 3,
						variant: "error",
						disabled: k.value,
						onClick: ri
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Stornieren")), 1)]),
						_: 1
					}, 8, ["disabled"])) : B("", !0),
					g.value ? (O(), U(P, { key: 4 }, [
						ui.value ? (O(), q(W(J), {
							key: 0,
							disabled: k.value,
							onClick: hi
						}, {
							icon: X(() => [V(m2, { size: 20 })]),
							default: X(() => [F(" " + K(W(S)("rechnungswerk", "Annehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0),
						ui.value ? (O(), q(W(J), {
							key: 1,
							disabled: k.value,
							onClick: gi
						}, {
							icon: X(() => [V(y2, { size: 20 })]),
							default: X(() => [F(" " + K(W(S)("rechnungswerk", "Ablehnen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0),
						ci.value ? (O(), q(W(J), {
							key: 2,
							disabled: k.value,
							onClick: ai
						}, {
							icon: X(() => [V(gb, { size: 20 })]),
							default: X(() => [F(" " + K(W(S)("rechnungswerk", "Revidieren")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0),
						li.value && gt.value && W(u0)() ? (O(), q(W(J), {
							key: 3,
							disabled: k.value,
							"data-test": "quote-order",
							onClick: vi
						}, {
							icon: X(() => [V(fp, { size: 20 })]),
							default: X(() => [F(" " + K(W(S)("rechnungswerk", "Auftrag anlegen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0),
						li.value ? (O(), q(W(J), {
							key: 4,
							variant: "primary",
							disabled: k.value,
							onClick: ii
						}, {
							icon: X(() => [V(db, { size: 20 })]),
							default: X(() => [F(" " + K(W(S)("rechnungswerk", "In Rechnung übernehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0)
					], 64)) : B("", !0)
				], 64)) : B("", !0) : (O(), U(P, { key: 2 }, [
					V(W(J), {
						disabled: k.value,
						onClick: t[53] ||= (e) => Tr()
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Speichern")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					V(W(J), {
						disabled: k.value,
						onClick: Er
					}, {
						icon: X(() => [V(ob, { size: 20 })]),
						default: X(() => [F(" " + K(W(S)("rechnungswerk", "Vorschau")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					V(W(J), {
						variant: "primary",
						disabled: k.value || xt.value || be.value.length > 0 || z.value,
						onClick: ti
					}, {
						icon: X(() => [V(np, { size: 20 })]),
						default: X(() => [F(" " + K(W(S)("rechnungswerk", "Festschreiben")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					C.value ? (O(), q(W(J), {
						key: 0,
						variant: "error",
						disabled: k.value,
						onClick: ni
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : B("", !0)
				], 64))]),
				V(th, {
					open: A.value === "finalize",
					name: g.value ? W(S)("rechnungswerk", "Angebot festschreiben") : W(S)("rechnungswerk", "Rechnung festschreiben"),
					message: dn.value,
					confirmLabel: W(S)("rechnungswerk", "Festschreiben"),
					onClose: t[55] ||= (e) => A.value = null,
					onConfirm: mi
				}, {
					default: X(() => [rr.value ? (O(), q(tT, {
						key: 0,
						class: "rw-finalize-sender",
						company: rr.value,
						detail: W(S)("rechnungswerk", "Absender"),
						"data-test": "finalize-sender"
					}, null, 8, ["company", "detail"])) : B("", !0), ln.value ? (O(), q(W(Q), {
						key: 1,
						type: "warning",
						heading: W(S)("rechnungswerk", "Hinweis zur E-Rechnung"),
						text: W(S)("rechnungswerk", "Es ist weder eine USt-IdNr. noch eine Registernummer hinterlegt. Die Rechnung ist steuerlich in Ordnung, Prüfprogramme beim Empfänger melden aber einen Fehler und können sie zurückweisen.")
					}, null, 8, ["heading", "text"])) : B("", !0)]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				V(th, {
					open: A.value === "delete",
					name: _.value ? W(S)("rechnungswerk", "Serie löschen") : g.value ? W(S)("rechnungswerk", "Angebot löschen") : W(S)("rechnungswerk", "Entwurf löschen"),
					message: _.value ? W(S)("rechnungswerk", "Nur eine Serie ohne bereits erzeugte Läufe kann gelöscht werden.") : g.value ? W(S)("rechnungswerk", "Diesen Angebots-Entwurf wirklich löschen?") : W(S)("rechnungswerk", "Diesen Entwurf wirklich löschen?"),
					confirmLabel: W(S)("rechnungswerk", "Löschen"),
					destructive: "",
					onClose: t[56] ||= (e) => A.value = null,
					onConfirm: Si
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				V(th, {
					open: A.value === "cancel",
					name: W(S)("rechnungswerk", "Rechnung stornieren"),
					message: W(S)("rechnungswerk", "Es wird ein Stornobeleg erstellt und diese Rechnung als storniert markiert. Fortfahren?"),
					confirmLabel: W(S)("rechnungswerk", "Stornorechnung erstellen"),
					destructive: "",
					onClose: t[57] ||= (e) => A.value = null,
					onConfirm: Ti
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				V(sS, {
					open: A.value === "debitReturn",
					number: C.value?.number ?? null,
					sequenceType: null,
					onClose: t[58] ||= (e) => A.value = null,
					onConfirm: wi
				}, null, 8, ["open", "number"]),
				V(th, {
					open: A.value === "convert",
					name: W(S)("rechnungswerk", "In Rechnung übernehmen"),
					message: W(S)("rechnungswerk", "Aus diesem Angebot wird ein neuer Rechnungs-Entwurf mit denselben Positionen erstellt. Das Angebot wird als „übernommen“ markiert. Fortfahren?"),
					confirmLabel: W(S)("rechnungswerk", "Rechnung erstellen"),
					onClose: t[59] ||= (e) => A.value = null,
					onConfirm: _i
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				V(th, {
					open: A.value === "order",
					name: W(S)("rechnungswerk", "Auftrag anlegen"),
					message: W(S)("rechnungswerk", "Aus diesem Angebot wird ein Auftrag, den du in Abschlägen abrechnen kannst. Das Angebot wird als „übernommen“ markiert."),
					confirmLabel: W(S)("rechnungswerk", "Auftrag anlegen"),
					onClose: t[61] ||= (e) => A.value = null,
					onConfirm: yi
				}, {
					default: X(() => [L("label", cM, [L("span", null, K(W(S)("rechnungswerk", "Bezeichnung des Auftrags")), 1), i(L("input", {
						"onUpdate:modelValue": t[60] ||= (e) => Ce.value = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						"data-test": "quote-order-title"
					}, null, 512), [[H, Ce.value]])])]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				V(th, {
					open: A.value === "revise",
					name: W(S)("rechnungswerk", "Angebot revidieren"),
					message: W(S)("rechnungswerk", "Es wird eine überarbeitbare Kopie als neue Angebots-Revision erstellt. Beim Festschreiben erhält sie eine Revisionsnummer (z. B. AN-…-1) und dieses Angebot wird als „revidiert“ markiert. Fortfahren?"),
					confirmLabel: W(S)("rechnungswerk", "Revision erstellen"),
					onClose: t[62] ||= (e) => A.value = null,
					onConfirm: bi
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				V(th, {
					open: A.value === "catchUp",
					name: W(S)("rechnungswerk", "Verpasste Termine nachholen"),
					message: W(S)("rechnungswerk", "Der erste Termin liegt in der Vergangenheit. Standardmäßig wird der nächste künftige Termin verwendet. Verpasste Termine als Entwürfe nachholen?"),
					confirmLabel: W(S)("rechnungswerk", "Speichern"),
					onClose: oi,
					onConfirm: si
				}, {
					default: X(() => [L("label", lM, [i(L("input", {
						"onUpdate:modelValue": t[63] ||= (e) => he.value = e,
						type: "checkbox",
						"data-test": "recurring-catch-up"
					}, null, 512), [[y, he.value]]), F(" " + K(W(S)("rechnungswerk", "Verpasste Termine als Entwürfe nachholen")), 1)])]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				V(th, {
					open: A.value === "leave",
					name: W(S)("rechnungswerk", "Ungespeicherte Änderungen"),
					message: W(S)("rechnungswerk", "Deine Änderungen sind noch nicht gespeichert. Wenn du die Seite verlässt, gehen sie verloren."),
					cancelLabel: W(S)("rechnungswerk", "Weiter bearbeiten"),
					confirmLabel: W(S)("rechnungswerk", "Verwerfen"),
					destructive: "",
					onClose: t[64] ||= (e) => Cr(!1),
					onConfirm: t[65] ||= (e) => Cr(!0)
				}, null, 8, [
					"open",
					"name",
					"message",
					"cancelLabel",
					"confirmLabel"
				]),
				_.value ? B("", !0) : (O(), q(T7, {
					key: 23,
					open: rt.value,
					invoice: C.value,
					defaultBody: pn.value,
					saving: tt.value,
					kind: g.value ? "quote" : "invoice",
					onClose: t[66] ||= (e) => rt.value = !1,
					onSend: xi
				}, null, 8, [
					"open",
					"invoice",
					"defaultBody",
					"saving",
					"kind"
				])),
				_.value ? B("", !0) : (O(), q(W(ft), {
					key: 24,
					open: it.value,
					name: W(S)("rechnungswerk", "Vorschau (Entwurf)"),
					size: "large",
					"onUpdate:open": ei
				}, {
					default: X(() => [at.value ? (O(), U("iframe", {
						key: 0,
						src: at.value,
						class: "preview-frame",
						title: W(S)("rechnungswerk", "Vorschau (Entwurf)")
					}, null, 8, uM)) : B("", !0)]),
					_: 1
				}, 8, ["open", "name"]))
			]);
		};
	}
}), [["__scopeId", "data-v-4b322424"]]), fM = { class: "rw-view" }, pM = { class: "rw-view__head" }, mM = { key: 2 }, hM = { class: "rw-filterbar" }, gM = ["onClick"], _M = { class: "rw-chip__n" }, vM = { class: "rw-table-wrap" }, yM = { class: "rw-table" }, bM = { class: "num" }, xM = ["onClick"], SM = { class: "rw-status-cell" }, CM = { class: "rw-qstatus-text" }, wM = { class: "rw-nowrap" }, TM = { class: "num" }, EM = { class: "rw-col-actions" }, eN = { class: "rw-actions" }, tN = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "QuotesView",
	setup(e) {
		let n = gs(), r = bC(), i = M(""), a = [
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
		], o = M("all"), s = (e) => e.quoteStatus === "open" || e.quoteStatus === "expired", c = t(() => {
			let e = {
				all: r.quotes.length,
				open: 0,
				accepted: 0,
				rejected: 0,
				converted: 0
			};
			for (let t of r.quotes) s(t) && e.open++, t.quoteStatus === "accepted" && e.accepted++, t.quoteStatus === "rejected" && e.rejected++, t.quoteStatus === "converted" && e.converted++;
			return e;
		}), l = t(() => {
			switch (o.value) {
				case "open": return r.quotes.filter(s);
				case "accepted": return r.quotes.filter((e) => e.quoteStatus === "accepted");
				case "rejected": return r.quotes.filter((e) => e.quoteStatus === "rejected");
				case "converted": return r.quotes.filter((e) => e.quoteStatus === "converted");
				default: return r.quotes;
			}
		}), u = (e) => e.status === "committed" && (e.quoteStatus === "open" || e.quoteStatus === "expired" || e.quoteStatus === "accepted"), d = {
			draft: oy,
			open: xy,
			expired: wf,
			accepted: gy,
			rejected: dy,
			converted: db,
			superseded: gb
		}, f = (e) => e ? d[e] ?? oy : oy, p = (e) => e ? S("rechnungswerk", _4[e] ?? e) : "";
		function m(e) {
			return e ? (e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e)).toLocaleDateString() : "—";
		}
		vt(() => {
			r.fetchAll().catch((e) => {
				i.value = e.message ?? S("rechnungswerk", "Laden fehlgeschlagen");
			});
		});
		function h() {
			n.push({ name: "quote-new" });
		}
		async function g(e) {
			i.value = "";
			try {
				let t = await r.convert(e);
				n.push({
					name: "invoice-detail",
					params: { id: String(t.id) }
				});
			} catch (e) {
				i.value = e.message ?? S("rechnungswerk", "Übernahme fehlgeschlagen");
			}
		}
		return (e, t) => (O(), U("div", fM, [
			L("div", pM, [L("h2", null, K(W(S)("rechnungswerk", "Angebote")), 1), V(W(J), {
				variant: "primary",
				onClick: h
			}, {
				icon: X(() => [V(vv, { size: 20 })]),
				default: X(() => [F(" " + K(W(S)("rechnungswerk", "Neues Angebot")), 1)]),
				_: 1
			})]),
			i.value ? (O(), q(W(Q), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : B("", !0),
			!W(r).loading && W(r).quotes.length === 0 ? (O(), q(W(Se), {
				key: 1,
				name: W(S)("rechnungswerk", "Noch keine Angebote"),
				description: W(S)("rechnungswerk", "Lege dein erstes Angebot an.")
			}, {
				icon: X(() => [V(ed, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : W(r).quotes.length > 0 ? (O(), U("div", mM, [L("div", hM, [(O(), U(P, null, Y(a, (e) => L("button", {
				key: e.key,
				class: R(["rw-chip", { "rw-chip--active": o.value === e.key }]),
				onClick: (t) => o.value = e.key
			}, [F(K(W(S)("rechnungswerk", e.label)) + " ", 1), L("span", _M, K(c.value[e.key]), 1)], 10, gM)), 64))]), L("div", vM, [L("table", yM, [L("thead", null, [L("tr", null, [
				L("th", null, K(W(S)("rechnungswerk", "Status")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Nummer")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Empfänger")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Datum")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Gültig bis")), 1),
				L("th", bM, K(W(S)("rechnungswerk", "Brutto")), 1),
				t[0] ||= L("th", { class: "rw-col-actions" }, null, -1)
			])]), L("tbody", null, [(O(!0), U(P, null, Y(l.value, (e) => (O(), U("tr", {
				key: e.id,
				class: R(["rw-row-clickable", { "rw-row--overdue": e.quoteStatus === "expired" }]),
				onClick: (t) => function(e) {
					n.push({
						name: "quote-detail",
						params: { id: String(e) }
					});
				}(e.id)
			}, [
				L("td", null, [L("span", SM, [(O(), q(pe(f(e.quoteStatus)), {
					size: 20,
					class: R(["rw-sicon", `rw-qsicon--${e.quoteStatus}`]),
					title: p(e.quoteStatus)
				}, null, 8, ["class", "title"])), L("span", CM, K(p(e.quoteStatus)), 1)])]),
				L("td", wM, K(e.number ?? W(S)("rechnungswerk", "(Entwurf)")), 1),
				L("td", null, K(e.recipientName ?? "—"), 1),
				L("td", null, K(m(e.issueDate ?? e.createdAt)), 1),
				L("td", null, [L("span", { class: R({ "rw-amt-overdue": e.quoteStatus === "expired" }) }, K(m(e.validUntil)), 3)]),
				L("td", TM, K(W($)(e.totalCents)), 1),
				L("td", EM, [L("div", eN, [u(e) ? (O(), q(W(J), {
					key: 0,
					variant: "tertiary",
					"aria-label": W(S)("rechnungswerk", "In Rechnung übernehmen"),
					title: W(S)("rechnungswerk", "In Rechnung übernehmen"),
					onClick: j((t) => g(e.id), ["stop"])
				}, {
					icon: X(() => [V(db, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])) : B("", !0), e.status === "draft" ? B("", !0) : (O(), q(W(J), {
					key: 1,
					variant: "tertiary",
					"aria-label": W(S)("rechnungswerk", "PDF herunterladen"),
					title: W(S)("rechnungswerk", "PDF herunterladen"),
					onClick: j((t) => function(e) {
						vC(e);
					}(e.id), ["stop"])
				}, {
					icon: X(() => [V(Cv, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				]))])])
			], 10, xM))), 128))])])])])) : B("", !0)
		]));
	}
}), [["__scopeId", "data-v-c26e3d67"]]), nN = {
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
}, rN = ["aria-hidden", "aria-label"], iN = [
	"fill",
	"width",
	"height"
], aN = { key: 0 }, oN = /*#__PURE__*/ Z(nN, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chevron-left-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", aN, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" }, null, -1)], 8, iN))], 16, rN);
}]]), sN = {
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
}, cN = ["aria-hidden", "aria-label"], lN = [
	"fill",
	"width",
	"height"
], uN = { key: 0 }, dN = /*#__PURE__*/ Z(sN, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chevron-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", uN, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" }, null, -1)], 8, lN))], 16, cN);
}]]), fN = {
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
}, pN = ["aria-hidden", "aria-label"], mN = [
	"fill",
	"width",
	"height"
], hN = { key: 0 }, gN = /*#__PURE__*/ Z(fN, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-delimited-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", hN, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2M15 16L13 20H10L12 16H9V11H15V16M13 9V3.5L18.5 9H13Z" }, null, -1)], 8, mN))], 16, pN);
}]]), _N = {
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
}, vN = ["aria-hidden", "aria-label"], yN = [
	"fill",
	"width",
	"height"
], bN = { key: 0 }, xN = /*#__PURE__*/ Z(_N, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-pdf-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", bN, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z" }, null, -1)], 8, yN))], 16, vN);
}]]), SN = (e) => "?" + new URLSearchParams({
	from: e.from,
	to: e.to,
	basis: e.basis
}).toString(), CN = (e) => gm("/reports" + SN(e)), wN = (e, t) => {
	let n = document.createElement("a");
	n.href = xp(mm(`/reports/${e}` + SN(t))), n.download = "", n.rel = "noopener", n.style.display = "none", document.body.appendChild(n), n.click(), n.remove();
};
// src/utils/reportPeriod.ts
function TN(e) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${String(e.getFullYear()).padStart(4, "0")}-${t}-${n}`;
}
function EN(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r, 12);
}
function eP(e, t) {
	let n = t.getFullYear(), r = t.getMonth();
	switch (e) {
		case "year": return {
			from: TN(new Date(n, 0, 1, 12)),
			to: TN(new Date(n, 11, 31, 12))
		};
		case "quarter": {
			let e = r - r % 3;
			return {
				from: TN(new Date(n, e, 1, 12)),
				to: TN(new Date(n, e + 3, 0, 12))
			};
		}
		case "month": return {
			from: TN(new Date(n, r, 1, 12)),
			to: TN(new Date(n, r + 1, 0, 12))
		};
		case "week": {
			let e = (t.getDay() + 6) % 7, i = new Date(n, r, t.getDate() - e, 12), a = new Date(i.getFullYear(), i.getMonth(), i.getDate() + 6, 12);
			return {
				from: TN(i),
				to: TN(a)
			};
		}
	}
}
function tP(e, t, n) {
	let r = EN(t.from);
	switch (e) {
		case "year": return eP(e, new Date(r.getFullYear() + n, 0, 1, 12));
		case "quarter": return eP(e, new Date(r.getFullYear(), r.getMonth() + 3 * n, 1, 12));
		case "month": return eP(e, new Date(r.getFullYear(), r.getMonth() + n, 1, 12));
		case "week": return eP(e, new Date(r.getFullYear(), r.getMonth(), r.getDate() + 7 * n, 12));
	}
}
function nP(e) {
	let t = new Date(e.getFullYear(), e.getMonth(), e.getDate() + 3 - (e.getDay() + 6) % 7, 12), n = t.getFullYear(), r = new Date(n, 0, 1, 12), i = Math.round((t.getTime() - r.getTime()) / 864e5);
	return {
		week: Math.floor(i / 7) + 1,
		year: n
	};
}
function rP(e) {
	return Math.floor(e.getMonth() / 3) + 1;
}
// src/views/ReportsView.vue?vue&type=script&setup=true&lang.ts
var iP = { class: "rw-view" }, aP = { class: "rw-view__head" }, oP = {
	key: 0,
	class: "rw-muted",
	"data-test": "report-company"
}, sP = { class: "rw-toolbar" }, cP = ["aria-label"], lP = ["aria-pressed", "onClick"], uP = ["aria-label"], dP = ["aria-pressed", "onClick"], fP = {
	key: 0,
	class: "rw-toolbar__nav"
}, pP = ["aria-label"], mP = ["aria-label"], hP = {
	key: 1,
	class: "rw-toolbar__nav"
}, gP = {
	class: "rw-period",
	"aria-live": "polite"
}, _P = { class: "rw-period__label" }, vP = { class: "rw-hint" }, yP = { class: "rw-hint" }, bP = ["aria-busy"], xP = { class: "rw-kpi" }, SP = { class: "rw-kpi__lab" }, CP = { class: "rw-kpi__num" }, wP = { class: "rw-kpi" }, TP = { class: "rw-kpi__lab" }, EP = { class: "rw-kpi__num" }, eF = { class: "rw-kpi" }, tF = { class: "rw-kpi__lab" }, nF = { class: "rw-kpi__num" }, rF = { class: "rw-kpi" }, iF = { class: "rw-kpi__lab" }, aF = { class: "rw-kpi__num" }, oF = ["aria-busy"], sF = { class: "rw-section" }, cF = { class: "rw-table-wrap" }, lF = { class: "rw-table" }, uF = { class: "num" }, dF = { class: "num" }, fF = { class: "num" }, pF = { class: "num" }, mF = { class: "num" }, hF = { class: "num" }, gF = { class: "rw-report-sum" }, _F = { class: "num" }, vF = { class: "num" }, yF = { class: "num" }, bF = {
	key: 0,
	class: "rw-section"
}, xF = { class: "rw-table-wrap" }, SF = { class: "rw-table" }, CF = { class: "num" }, wF = { class: "num" }, TF = { class: "num" }, EF = { class: "num" }, eI = { class: "num" }, tI = { class: "num" }, nI = { class: "num" }, rI = { class: "num" }, iI = { class: "rw-section" }, aI = { class: "rw-table-wrap" }, oI = { class: "rw-table" }, sI = { class: "num" }, cI = { class: "num" }, lI = { class: "num" }, uI = ["onClick"], dI = {
	key: 0,
	class: "rw-pill"
}, fI = {
	key: 1,
	class: "rw-pill"
}, pI = {
	key: 2,
	class: "rw-pill"
}, mI = {
	key: 3,
	class: "rw-pill"
}, hI = {
	key: 4,
	class: "rw-subline"
}, gI = {
	key: 0,
	class: "rw-subline"
}, _I = { class: "num" }, vI = { class: "num" }, yI = { class: "num" }, bI = /* @__PURE__ */ G({
	__name: "ReportsView",
	setup(e) {
		let n = [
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
		}], a = gs(), o = e3(), s = M(/* @__PURE__ */ new Date()), c = M("year"), l = M("issue"), u = M(eP("year", s.value)), d = M(u.value.from), p = M(u.value.to), m = M(null), h = M(!1), g = M(""), _ = t(() => c.value === "custom" ? !d.value || !p.value || d.value > p.value ? null : {
			from: d.value,
			to: p.value,
			basis: l.value
		} : {
			...u.value,
			basis: l.value
		}), v = t(() => c.value === "custom" && !!d.value && !!p.value && d.value > p.value), y = t(() => _.value !== null && !!m.value && m.value.rows.length > 0);
		function b(e) {
			e === "custom" ? c.value !== "custom" && (d.value = u.value.from, p.value = u.value.to) : u.value = eP(e, s.value), c.value = e;
		}
		function ee(e) {
			c.value !== "custom" && (u.value = tP(c.value, u.value, e));
		}
		let x = t(() => c.value === "custom" || u.value.from === eP(c.value, s.value).from), te = (e) => EN(e).toLocaleDateString();
		function ne(e) {
			return EN(`${e}-01`).toLocaleDateString(void 0, {
				month: "long",
				year: "numeric"
			});
		}
		let re = t(() => {
			let e = EN(u.value.from);
			switch (c.value) {
				case "year": return String(e.getFullYear());
				case "quarter": return S("rechnungswerk", "{quarter}. Quartal {year}", {
					quarter: String(rP(e)),
					year: String(e.getFullYear())
				});
				case "month": return ne(u.value.from.slice(0, 7));
				case "week": {
					let { week: t, year: n } = nP(e);
					return S("rechnungswerk", "KW {week}/{year}", {
						week: String(t),
						year: String(n)
					});
				}
				default: return "";
			}
		}), ie = t(() => `${te(u.value.from)} – ${te(u.value.to)}`), C = t(() => l.value === "payment" ? S("rechnungswerk", "Was im Zeitraum bezahlt wurde (Ist-Versteuerung, EÜR).") : S("rechnungswerk", "Was im Zeitraum in Rechnung gestellt wurde, Stornos abgezogen.")), w = t(() => l.value === "payment" ? S("rechnungswerk", "In diesem Zeitraum ist keine Rechnung als bezahlt markiert.") : S("rechnungswerk", "In diesem Zeitraum wurde keine Rechnung festgeschrieben.")), ae = 0;
		async function oe() {
			let e = _.value;
			if (e === null) return;
			let t = ++ae;
			h.value = !0, g.value = "";
			try {
				let n = await CN(e);
				t === ae && (m.value = n);
			} catch (e) {
				t === ae && (m.value = null, g.value = e.message ?? S("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				t === ae && (h.value = !1);
			}
		}
		vt(async () => {
			try {
				await o.fetch();
			} catch {}
			let e = o.settings?.today;
			e && (s.value = EN(e), c.value !== "custom" && (u.value = eP(c.value, s.value))), T(_, oe), await oe();
		});
		function se(e) {
			_.value !== null && wN(e, _.value);
		}
		return (e, t) => (O(), U("div", iP, [
			L("div", aP, [L("div", null, [L("h2", null, K(W(S)("rechnungswerk", "Auswertung")), 1), W(sm) ? (O(), U("p", oP, K(W(cm)?.name), 1)) : B("", !0)]), V(W(f), {
				menuName: W(S)("rechnungswerk", "Exportieren"),
				disabled: !y.value
			}, {
				icon: X(() => [V(Cv, { size: 20 })]),
				default: X(() => [V(W(me), {
					closeAfterClick: !0,
					onClick: t[0] ||= (e) => se("csv")
				}, {
					icon: X(() => [V(gN, { size: 20 })]),
					default: X(() => [F(" " + K(W(S)("rechnungswerk", "Als CSV")), 1)]),
					_: 1
				}), V(W(me), {
					closeAfterClick: !0,
					onClick: t[1] ||= (e) => se("pdf")
				}, {
					icon: X(() => [V(xN, { size: 20 })]),
					default: X(() => [F(" " + K(W(S)("rechnungswerk", "Als PDF")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, ["menuName", "disabled"])]),
			L("div", sP, [
				L("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": W(S)("rechnungswerk", "Zeitraum")
				}, [(O(), U(P, null, Y(n, (e) => L("button", {
					key: e.key,
					type: "button",
					class: R(["rw-seg__btn", { active: c.value === e.key }]),
					"aria-pressed": c.value === e.key,
					onClick: (t) => b(e.key)
				}, K(W(S)("rechnungswerk", e.label)), 11, lP)), 64))], 8, cP),
				L("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": W(S)("rechnungswerk", "Grundlage")
				}, [(O(), U(P, null, Y(r, (e) => L("button", {
					key: e.key,
					type: "button",
					class: R(["rw-seg__btn", { active: l.value === e.key }]),
					"aria-pressed": l.value === e.key,
					onClick: (t) => l.value = e.key
				}, K(W(S)("rechnungswerk", e.label)), 11, dP)), 64))], 8, uP),
				c.value === "custom" ? (O(), U("div", fP, [
					i(L("input", {
						"onUpdate:modelValue": t[2] ||= (e) => d.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": W(S)("rechnungswerk", "Von")
					}, null, 8, pP), [[H, d.value]]),
					t[7] ||= L("span", null, "–", -1),
					i(L("input", {
						"onUpdate:modelValue": t[3] ||= (e) => p.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": W(S)("rechnungswerk", "Bis")
					}, null, 8, mP), [[H, p.value]])
				])) : (O(), U("div", hP, [
					V(W(J), {
						variant: "tertiary",
						"aria-label": W(S)("rechnungswerk", "Vorheriger Zeitraum"),
						title: W(S)("rechnungswerk", "Vorheriger Zeitraum"),
						onClick: t[4] ||= (e) => ee(-1)
					}, {
						icon: X(() => [V(oN, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					L("div", gP, [L("span", _P, K(re.value), 1), L("span", vP, K(ie.value), 1)]),
					V(W(J), {
						variant: "tertiary",
						"aria-label": W(S)("rechnungswerk", "Nächster Zeitraum"),
						title: W(S)("rechnungswerk", "Nächster Zeitraum"),
						onClick: t[5] ||= (e) => ee(1)
					}, {
						icon: X(() => [V(dN, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					x.value ? B("", !0) : (O(), q(W(J), {
						key: 0,
						variant: "tertiary",
						onClick: t[6] ||= (e) => b(c.value)
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Heute")), 1)]),
						_: 1
					}))
				]))
			]),
			L("p", yP, K(C.value), 1),
			l.value === "payment" ? (O(), q(W(Q), {
				key: 0,
				type: "info",
				text: W(S)("rechnungswerk", "Hier zählen nur Rechnungen, die als bezahlt markiert sind. Ohne gepflegtes Zahldatum fehlt eine Rechnung in dieser Ansicht.")
			}, null, 8, ["text"])) : B("", !0),
			v.value ? (O(), q(W(Q), {
				key: 1,
				type: "warning",
				text: W(S)("rechnungswerk", "Der Beginn des Zeitraums liegt nach seinem Ende.")
			}, null, 8, ["text"])) : B("", !0),
			g.value ? (O(), q(W(Q), {
				key: 2,
				type: "error",
				text: g.value
			}, null, 8, ["text"])) : B("", !0),
			h.value && !m.value ? (O(), q(W(we), {
				key: 3,
				size: 44,
				class: "rw-report-loading"
			})) : B("", !0),
			m.value ? (O(), U(P, { key: 4 }, [L("div", {
				class: R(["rw-kpis", { "rw-report--stale": h.value || v.value }]),
				"aria-busy": h.value
			}, [
				L("div", xP, [L("div", SP, K(W(S)("rechnungswerk", "Netto")), 1), L("div", CP, K(W($)(m.value.totals.netCents)), 1)]),
				L("div", wP, [L("div", TP, K(W(S)("rechnungswerk", "USt")), 1), L("div", EP, K(W($)(m.value.totals.taxCents)), 1)]),
				L("div", eF, [L("div", tF, K(W(S)("rechnungswerk", "Brutto")), 1), L("div", nF, K(W($)(m.value.totals.grossCents)), 1)]),
				L("div", rF, [L("div", iF, K(W(S)("rechnungswerk", "Belege")), 1), L("div", aF, K(m.value.totals.count), 1)])
			], 10, bP), m.value.rows.length === 0 ? (O(), q(W(Se), {
				key: 0,
				name: W(S)("rechnungswerk", "Keine Belege im Zeitraum."),
				description: w.value
			}, {
				icon: X(() => [V(Td, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : (O(), U("div", {
				key: 1,
				class: R({ "rw-report--stale": h.value || v.value }),
				"aria-busy": h.value
			}, [
				L("section", sF, [L("h3", null, K(W(S)("rechnungswerk", "Nach Steuersatz")), 1), L("div", cF, [L("table", lF, [L("thead", null, [L("tr", null, [
					L("th", null, K(W(S)("rechnungswerk", "Steuerfall")), 1),
					L("th", uF, K(W(S)("rechnungswerk", "Netto")), 1),
					L("th", dF, K(W(S)("rechnungswerk", "USt")), 1),
					L("th", fF, K(W(S)("rechnungswerk", "Brutto")), 1)
				])]), L("tbody", null, [(O(!0), U(P, null, Y(m.value.taxGroups, (e) => (O(), U("tr", { key: `${e.category}:${e.rateBp}` }, [
					L("td", null, K(e.label), 1),
					L("td", pF, K(W($)(e.netCents)), 1),
					L("td", mF, K(W($)(e.taxCents)), 1),
					L("td", hF, K(W($)(e.netCents + e.taxCents)), 1)
				]))), 128)), L("tr", gF, [
					L("td", null, K(W(S)("rechnungswerk", "Summe")), 1),
					L("td", _F, K(W($)(m.value.totals.netCents)), 1),
					L("td", vF, K(W($)(m.value.totals.taxCents)), 1),
					L("td", yF, K(W($)(m.value.totals.grossCents)), 1)
				])])])])]),
				m.value.months.length > 1 ? (O(), U("section", bF, [L("h3", null, K(W(S)("rechnungswerk", "Nach Monat")), 1), L("div", xF, [L("table", SF, [L("thead", null, [L("tr", null, [
					L("th", null, K(W(S)("rechnungswerk", "Monat")), 1),
					L("th", CF, K(W(S)("rechnungswerk", "Belege")), 1),
					L("th", wF, K(W(S)("rechnungswerk", "Netto")), 1),
					L("th", TF, K(W(S)("rechnungswerk", "USt")), 1),
					L("th", EF, K(W(S)("rechnungswerk", "Brutto")), 1)
				])]), L("tbody", null, [(O(!0), U(P, null, Y(m.value.months, (e) => (O(), U("tr", { key: e.month }, [
					L("td", null, K(ne(e.month)), 1),
					L("td", eI, K(e.count), 1),
					L("td", tI, K(W($)(e.netCents)), 1),
					L("td", nI, K(W($)(e.taxCents)), 1),
					L("td", rI, K(W($)(e.grossCents)), 1)
				]))), 128))])])])])) : B("", !0),
				L("section", iI, [L("h3", null, K(W(S)("rechnungswerk", "Belege")), 1), L("div", aI, [L("table", oI, [L("thead", null, [L("tr", null, [
					L("th", null, K(l.value === "payment" ? W(S)("rechnungswerk", "Zahldatum") : W(S)("rechnungswerk", "Rechnungsdatum")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Nummer")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Empfänger")), 1),
					L("th", sI, K(W(S)("rechnungswerk", "Netto")), 1),
					L("th", cI, K(W(S)("rechnungswerk", "USt")), 1),
					L("th", lI, K(W(S)("rechnungswerk", "Brutto")), 1)
				])]), L("tbody", null, [(O(!0), U(P, null, Y(m.value.rows, (e) => (O(), U("tr", {
					key: e.id,
					class: "rw-row-clickable",
					onClick: (t) => function(e) {
						a.push({
							name: "invoice-detail",
							params: { id: String(e) }
						});
					}(e.id)
				}, [
					L("td", null, K(te(e.date)), 1),
					L("td", null, [
						F(K(e.number) + " ", 1),
						e.billingKind === "partial" ? (O(), U("span", dI, K(W(S)("rechnungswerk", "Abschlag")), 1)) : e.billingKind === "final" ? (O(), U("span", fI, K(W(S)("rechnungswerk", "Schlussrechnung")), 1)) : B("", !0),
						e.invoiceType === "cancellation" ? (O(), U("span", pI, K(W(S)("rechnungswerk", "Storno")), 1)) : e.status === "cancelled" ? (O(), U("span", mI, K(W(S)("rechnungswerk", "Storniert")), 1)) : B("", !0),
						e.billingKind === "partial" && l.value !== "payment" ? (O(), U("div", hI, K(W(S)("rechnungswerk", "zählt am Zahlungstag")), 1)) : B("", !0)
					]),
					L("td", null, [F(K(e.recipientName ?? "—") + " ", 1), e.taxLabel ? (O(), U("div", gI, K(e.taxLabel), 1)) : B("", !0)]),
					L("td", _I, K(W($)(e.netCents)), 1),
					L("td", vI, K(W($)(e.taxCents)), 1),
					L("td", yI, K(W($)(e.grossCents)), 1)
				], 8, uI))), 128))])])])])
			], 10, oF))], 64)) : B("", !0)
		]));
	}
}), xI = { class: "product-modal" }, SI = { class: "field" }, CI = { class: "field" }, wI = { class: "field-row" }, TI = { class: "field" }, EI = ["value"], eL = { class: "field" }, tL = { class: "field" }, nL = ["value"], rL = { class: "field" }, iL = ["placeholder"], aL = { class: "hint" }, oL = { class: "actions" }, sL = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "ProductEditModal",
	props: {
		open: { type: Boolean },
		product: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: n }) {
		let r = e3(), a = e, o = n, s = M(null), c = ie({
			name: "",
			description: "",
			defaultUnitCode: "C62",
			defaultUnitLabel: "",
			defaultTaxRateBp: 1900
		}), l = M("0,00");
		function u() {
			C0(l.value) !== null && (l.value = rv(iv(l.value)));
		}
		let d = t(() => a.product ? S("rechnungswerk", "Produkt bearbeiten") : S("rechnungswerk", "Produkt anlegen")), f = t(() => c.name.trim() !== "");
		T(() => a.open, (e) => {
			if (!e) return;
			let t = a.product;
			c.name = t?.name ?? "", c.description = t?.description ?? "", c.defaultUnitCode = t?.defaultUnitCode ?? "C62", c.defaultUnitLabel = t?.defaultUnitLabel ?? "", c.defaultTaxRateBp = t?.defaultTaxRateBp ?? 1900, l.value = rv(t?.defaultPriceE4 ?? 0), sn(() => s.value?.focus());
		}, { immediate: !0 });
		function p() {
			f.value && o("save", {
				name: c.name.trim(),
				description: c.description.trim() === "" ? null : c.description.trim(),
				defaultUnitCode: c.defaultUnitCode,
				defaultUnitLabel: c.defaultUnitLabel.trim() === "" ? null : c.defaultUnitLabel.trim(),
				defaultPriceInput: l.value,
				defaultTaxRateBp: c.defaultTaxRateBp
			});
		}
		return (t, n) => e.open ? (O(), q(W(dr), {
			key: 0,
			name: d.value,
			onKeydown: n[7] ||= ut((e) => W(ug)(e, () => t.$emit("close")), ["esc"]),
			onClose: n[8] ||= (e) => t.$emit("close")
		}, {
			default: X(() => [L("div", xI, [
				L("h2", null, K(d.value), 1),
				L("label", SI, [L("span", null, K(W(S)("rechnungswerk", "Name")) + " *", 1), i(L("input", {
					ref_key: "nameInput",
					ref: s,
					"onUpdate:modelValue": n[0] ||= (e) => c.name = e,
					class: "input",
					type: "text"
				}, null, 512), [[H, c.name]])]),
				L("label", CI, [L("span", null, K(W(S)("rechnungswerk", "Beschreibung")), 1), i(L("textarea", {
					"onUpdate:modelValue": n[1] ||= (e) => c.description = e,
					class: "input",
					rows: "2"
				}, null, 512), [[H, c.description]])]),
				L("div", wI, [
					L("label", TI, [L("span", null, K(W(S)("rechnungswerk", "Einheit")), 1), i(L("select", {
						"onUpdate:modelValue": n[2] ||= (e) => c.defaultUnitCode = e,
						class: "input"
					}, [(O(!0), U(P, null, Y(W(l4), (e) => (O(), U("option", {
						key: e,
						value: e
					}, K(W(S)("rechnungswerk", W(u4)[e])), 9, EI))), 128))], 512), [[oe, c.defaultUnitCode]])]),
					L("label", eL, [L("span", null, K(W(S)("rechnungswerk", "Standard-Preis (€)")), 1), i(L("input", {
						"onUpdate:modelValue": n[3] ||= (e) => l.value = e,
						class: "input",
						type: "text",
						inputmode: "decimal",
						onBlur: u
					}, null, 544), [[H, l.value]])]),
					L("label", tL, [L("span", null, K(W(S)("rechnungswerk", "USt-Satz")), 1), i(L("select", {
						"onUpdate:modelValue": n[4] ||= (e) => c.defaultTaxRateBp = e,
						class: "input"
					}, [(O(!0), U(P, null, Y(W(r).rateOptions(c.defaultTaxRateBp), (e) => (O(), U("option", {
						key: e.rateBp,
						value: e.rateBp
					}, K(W(ov)(e.rateBp)), 9, nL))), 128))], 512), [[
						oe,
						c.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])
				]),
				L("label", rL, [
					L("span", null, K(W(S)("rechnungswerk", "Eigene Einheit (optional)")), 1),
					i(L("input", {
						"onUpdate:modelValue": n[5] ||= (e) => c.defaultUnitLabel = e,
						class: "input",
						type: "text",
						maxlength: "64",
						placeholder: W(S)("rechnungswerk", "z. B. Personen, Sitzung")
					}, null, 8, iL), [[H, c.defaultUnitLabel]]),
					L("span", aL, K(W(S)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF. In der E-Rechnung wird die Einheit generisch (Stück) abgebildet, damit sie gültig bleibt.")), 1)
				]),
				L("div", oL, [V(W(J), { onClick: n[6] ||= (e) => t.$emit("close") }, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), V(W(J), {
					variant: "primary",
					disabled: e.saving || !f.value,
					onClick: p
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : B("", !0);
	}
}), [["__scopeId", "data-v-03ba6684"]]), cL = { class: "rw-view" }, lL = { class: "rw-view__head" }, uL = {
	key: 3,
	class: "rw-table-wrap"
}, dL = { class: "rw-table" }, fL = { class: "num" }, pL = { class: "num" }, mL = ["onClick"], hL = {
	key: 0,
	class: "rw-muted"
}, gL = { class: "num" }, _L = { class: "num" }, vL = { class: "rw-col-actions" }, yL = { class: "rw-actions" }, bL = /* @__PURE__ */ G({
	__name: "ProductsView",
	setup(e) {
		let t = lw(), n = M(!1), r = M(null), i = M(null), a = M(""), o = (e) => u4[e] ?? e;
		function s(e, t) {
			let n = e.message ?? t;
			a.value = n, console.error("[rechnungswerk] products:", e);
		}
		vt(() => {
			t.fetchAll().catch((e) => s(e, S("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function c() {
			r.value = null, n.value = !0;
		}
		async function l(e) {
			a.value = "";
			try {
				r.value ? await t.update(r.value.id, e) : await t.create(e), n.value = !1;
			} catch (e) {
				s(e, S("rechnungswerk", "Speichern fehlgeschlagen"));
			}
		}
		async function u() {
			let e = i.value;
			if (i.value = null, e) {
				a.value = "";
				try {
					await t.remove(e.id);
				} catch (e) {
					s(e, S("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, s) => (O(), U("div", cL, [
			L("div", lL, [L("h2", null, K(W(S)("rechnungswerk", "Produkte")), 1), V(W(J), {
				variant: "primary",
				onClick: c
			}, {
				icon: X(() => [V(vv, { size: 20 })]),
				default: X(() => [F(" " + K(W(S)("rechnungswerk", "Produkt anlegen")), 1)]),
				_: 1
			})]),
			W(sm) ? (O(), q(W(Q), {
				key: 0,
				type: "info",
				text: W(S)("rechnungswerk", "Kunden und Produkte gelten für alle Firmen gemeinsam.")
			}, null, 8, ["text"])) : B("", !0),
			a.value ? (O(), q(W(Q), {
				key: 1,
				type: "error",
				text: a.value
			}, null, 8, ["text"])) : B("", !0),
			!W(t).loading && W(t).products.length === 0 ? (O(), q(W(Se), {
				key: 2,
				name: W(S)("rechnungswerk", "Noch keine Produkte"),
				description: W(S)("rechnungswerk", "Pflege wiederkehrende Leistungen, um sie schnell in Rechnungen zu übernehmen.")
			}, {
				icon: X(() => [V(ud, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : W(t).products.length > 0 ? (O(), U("div", uL, [L("table", dL, [L("thead", null, [L("tr", null, [
				L("th", null, K(W(S)("rechnungswerk", "Name")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Einheit")), 1),
				L("th", fL, K(W(S)("rechnungswerk", "Preis")), 1),
				L("th", pL, K(W(S)("rechnungswerk", "USt")), 1),
				s[2] ||= L("th", { class: "num" }, null, -1)
			])]), L("tbody", null, [(O(!0), U(P, null, Y(W(t).products, (e) => (O(), U("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => function(e) {
					r.value = e, n.value = !0;
				}(e)
			}, [
				L("td", null, [F(K(e.name) + " ", 1), e.description ? (O(), U("div", hL, K(e.description), 1)) : B("", !0)]),
				L("td", null, K(e.defaultUnitLabel || W(S)("rechnungswerk", o(e.defaultUnitCode))), 1),
				L("td", gL, K(W(av)(e.defaultPriceE4)), 1),
				L("td", _L, K(W(ov)(e.defaultTaxRateBp)), 1),
				L("td", vL, [L("div", yL, [V(W(J), {
					variant: "tertiary",
					"aria-label": W(S)("rechnungswerk", "Löschen"),
					title: W(S)("rechnungswerk", "Löschen"),
					onClick: j((t) => function(e) {
						i.value = e;
					}(e), ["stop"])
				}, {
					icon: X(() => [V(v6, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, mL))), 128))])])])) : B("", !0),
			V(sL, {
				open: n.value,
				product: r.value,
				saving: W(t).loading,
				onClose: s[0] ||= (e) => n.value = !1,
				onSave: l
			}, null, 8, [
				"open",
				"product",
				"saving"
			]),
			V(th, {
				open: i.value !== null,
				name: W(S)("rechnungswerk", "Produkt löschen"),
				message: i.value ? W(S)("rechnungswerk", "„{name}“ wirklich löschen?", { name: i.value.name }) : "",
				confirmLabel: W(S)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: s[1] ||= (e) => i.value = null,
				onConfirm: u
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), xL = {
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
}, SL = ["aria-hidden", "aria-label"], CL = [
	"fill",
	"width",
	"height"
], wL = { key: 0 }, TL = /*#__PURE__*/ Z(xL, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon star-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", wL, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z" }, null, -1)], 8, CL))], 16, SL);
}]]), EL = { class: "snippet-modal" }, eR = { class: "field" }, tR = ["placeholder"], nR = { class: "field-row" }, rR = { class: "field" }, iR = ["value"], aR = { class: "field" }, oR = ["value"], sR = { class: "field" }, cR = { class: "hint" }, lR = { class: "actions" }, uR = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "TextSnippetEditModal",
	props: {
		open: { type: Boolean },
		snippet: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: n }) {
		let r = ["invoice", "quote"], a = ["opening", "closing"], o = e, s = n, c = M(null), l = ie({
			label: "",
			docType: "invoice",
			slot: "opening",
			content: "",
			isDefault: !1
		}), u = t(() => o.snippet ? S("rechnungswerk", "Textbaustein bearbeiten") : S("rechnungswerk", "Textbaustein anlegen")), d = t(() => l.label.trim() !== "");
		T(() => o.open, (e) => {
			if (!e) return;
			let t = o.snippet;
			l.label = t?.label ?? "", l.docType = t?.docType ?? "invoice", l.slot = t?.slot ?? "opening", l.content = t?.content ?? "", l.isDefault = t?.isDefault ?? !1, sn(() => c.value?.focus());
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
		return (t, n) => e.open ? (O(), q(W(dr), {
			key: 0,
			name: u.value,
			onKeydown: n[6] ||= ut((e) => W(ug)(e, () => t.$emit("close")), ["esc"]),
			onClose: n[7] ||= (e) => t.$emit("close")
		}, {
			default: X(() => [L("div", EL, [
				L("h2", null, K(u.value), 1),
				L("label", eR, [L("span", null, K(W(S)("rechnungswerk", "Name")) + " *", 1), i(L("input", {
					ref_key: "nameInput",
					ref: c,
					"onUpdate:modelValue": n[0] ||= (e) => l.label = e,
					class: "input",
					type: "text",
					placeholder: W(S)("rechnungswerk", "z. B. Neukunde, Mahnfreundlich")
				}, null, 8, tR), [[H, l.label]])]),
				L("div", nR, [L("label", rR, [L("span", null, K(W(S)("rechnungswerk", "Dokument")), 1), i(L("select", {
					"onUpdate:modelValue": n[1] ||= (e) => l.docType = e,
					class: "input"
				}, [(O(), U(P, null, Y(r, (e) => L("option", {
					key: e,
					value: e
				}, K(W(S)("rechnungswerk", W(p4)[e])), 9, iR)), 64))], 512), [[oe, l.docType]])]), L("label", aR, [L("span", null, K(W(S)("rechnungswerk", "Textbereich")), 1), i(L("select", {
					"onUpdate:modelValue": n[2] ||= (e) => l.slot = e,
					class: "input"
				}, [(O(), U(P, null, Y(a, (e) => L("option", {
					key: e,
					value: e
				}, K(W(S)("rechnungswerk", W(m4)[e])), 9, oR)), 64))], 512), [[oe, l.slot]])])]),
				L("label", sR, [L("span", null, K(W(S)("rechnungswerk", "Text")), 1), i(L("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => l.content = e,
					class: "input",
					rows: "6"
				}, null, 512), [[H, l.content]])]),
				V(W(ht), {
					modelValue: l.isDefault,
					"onUpdate:modelValue": n[4] ||= (e) => l.isDefault = e
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Als Standard für neue Dokumente verwenden")), 1)]),
					_: 1
				}, 8, ["modelValue"]),
				L("p", cR, K(W(S)("rechnungswerk", "Der Standard-Baustein füllt neue Dokumente dieses Typs automatisch vor. Je Dokument und Textbereich gibt es genau einen Standard.")), 1),
				L("div", lR, [V(W(J), { onClick: n[5] ||= (e) => t.$emit("close") }, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), V(W(J), {
					variant: "primary",
					disabled: e.saving || !d.value,
					onClick: f
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : B("", !0);
	}
}), [["__scopeId", "data-v-b60fbea6"]]), dR = { class: "rw-view" }, fR = { class: "rw-view__head" }, pR = { class: "rw-muted rw-intro" }, mR = {
	key: 2,
	class: "rw-snippet-groups"
}, hR = { class: "rw-snippet-group__head" }, gR = { class: "rw-table-wrap" }, _R = { class: "rw-table" }, vR = ["onClick"], yR = {
	key: 0,
	class: "rw-muted rw-snippet-content"
}, bR = { class: "rw-snippet-actions" }, xR = { class: "rw-actions" }, SR = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "TextSnippetsView",
	setup(e) {
		let n = hw(), r = ["invoice", "quote"], i = ["opening", "closing"], a = t(() => {
			let e = [];
			for (let t of r) for (let r of i) {
				let i = n.snippets.filter((e) => e.docType === t && e.slot === r).sort((e, t) => Number(t.isDefault) - Number(e.isDefault) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
				i.length > 0 && e.push({
					key: `${t}-${r}`,
					docType: t,
					slot: r,
					items: i
				});
			}
			return e;
		}), o = M(!1), s = M(null), c = M(null), l = M("");
		function u(e, t) {
			let n = e.message ?? t;
			l.value = n, console.error("[rechnungswerk] text-snippets:", e);
		}
		vt(() => {
			n.fetchAll().catch((e) => u(e, S("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function d() {
			s.value = null, o.value = !0;
		}
		async function f(e) {
			if (!e.isDefault) {
				l.value = "";
				try {
					await n.update(e.id, { isDefault: !0 });
				} catch (e) {
					u(e, S("rechnungswerk", "Speichern fehlgeschlagen"));
				}
			}
		}
		async function p(e) {
			l.value = "";
			try {
				s.value ? await n.update(s.value.id, e) : await n.create(e), o.value = !1;
			} catch (e) {
				u(e, S("rechnungswerk", "Speichern fehlgeschlagen"));
			}
		}
		async function m() {
			let e = c.value;
			if (c.value = null, e) {
				l.value = "";
				try {
					await n.remove(e.id);
				} catch (e) {
					u(e, S("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, t) => (O(), U("div", dR, [
			L("div", fR, [L("h2", null, K(W(S)("rechnungswerk", "Textbausteine")), 1), V(W(J), {
				variant: "primary",
				onClick: d
			}, {
				icon: X(() => [V(vv, { size: 20 })]),
				default: X(() => [F(" " + K(W(S)("rechnungswerk", "Textbaustein anlegen")), 1)]),
				_: 1
			})]),
			L("p", pR, K(W(S)("rechnungswerk", "Pflege wiederverwendbare Anrede-/Einleitungs- und Schlusstexte – getrennt für Rechnungen und Angebote. Beim Anlegen eines Dokuments füllt der jeweilige Standard-Baustein die Texte vor; weitere Bausteine lassen sich im Editor per Klick einfügen.")), 1),
			l.value ? (O(), q(W(Q), {
				key: 0,
				type: "error",
				text: l.value
			}, null, 8, ["text"])) : B("", !0),
			!W(n).loading && W(n).snippets.length === 0 ? (O(), q(W(Se), {
				key: 1,
				name: W(S)("rechnungswerk", "Noch keine Textbausteine"),
				description: W(S)("rechnungswerk", "Lege wiederkehrende Einleitungs- und Schlusstexte an, um sie schnell in Dokumente zu übernehmen.")
			}, {
				icon: X(() => [V(hd, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : W(n).snippets.length > 0 ? (O(), U("div", mR, [(O(!0), U(P, null, Y(a.value, (e) => (O(), U("section", {
				key: e.key,
				class: "rw-snippet-group"
			}, [L("h3", hR, [
				F(K(W(S)("rechnungswerk", W(p4)[e.docType])) + " ", 1),
				t[2] ||= L("span", { class: "rw-snippet-group__sep" }, "–", -1),
				F(" " + K(W(S)("rechnungswerk", W(m4)[e.slot])), 1)
			]), L("div", gR, [L("table", _R, [L("tbody", null, [(O(!0), U(P, null, Y(e.items, (e) => (O(), U("tr", {
				key: e.id,
				class: "rw-row-clickable rw-snippet-row",
				onClick: (t) => function(e) {
					s.value = e, o.value = !0;
				}(e)
			}, [L("td", null, [L("strong", null, K(e.label), 1), e.content ? (O(), U("div", yR, K(e.content), 1)) : B("", !0)]), L("td", bR, [L("div", xR, [V(W(J), {
				variant: "tertiary",
				"aria-label": e.isDefault ? W(S)("rechnungswerk", "Standard-Vorlage") : W(S)("rechnungswerk", "Als Standard festlegen"),
				title: e.isDefault ? W(S)("rechnungswerk", "Standard-Vorlage") : W(S)("rechnungswerk", "Als Standard festlegen"),
				onClick: j((t) => f(e), ["stop"])
			}, {
				icon: X(() => [e.isDefault ? (O(), q(tg, {
					key: 0,
					size: 20,
					class: "rw-star rw-star--active"
				})) : (O(), q(TL, {
					key: 1,
					size: 20,
					class: "rw-star"
				}))]),
				_: 2
			}, 1032, [
				"aria-label",
				"title",
				"onClick"
			]), V(W(J), {
				variant: "tertiary",
				"aria-label": W(S)("rechnungswerk", "Löschen"),
				title: W(S)("rechnungswerk", "Löschen"),
				onClick: j((t) => function(e) {
					c.value = e;
				}(e), ["stop"])
			}, {
				icon: X(() => [V(v6, { size: 20 })]),
				_: 1
			}, 8, [
				"aria-label",
				"title",
				"onClick"
			])])])], 8, vR))), 128))])])])]))), 128))])) : B("", !0),
			V(uR, {
				open: o.value,
				snippet: s.value,
				saving: W(n).loading,
				onClose: t[0] ||= (e) => o.value = !1,
				onSave: p
			}, null, 8, [
				"open",
				"snippet",
				"saving"
			]),
			V(th, {
				open: c.value !== null,
				name: W(S)("rechnungswerk", "Textbaustein löschen"),
				message: c.value ? W(S)("rechnungswerk", "„{name}“ wirklich löschen?", { name: c.value.label }) : "",
				confirmLabel: W(S)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: t[1] ||= (e) => c.value = null,
				onConfirm: m
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-c438c8e2"]]), CR = {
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
}, wR = ["aria-hidden", "aria-label"], TR = [
	"fill",
	"width",
	"height"
], ER = { key: 0 }, ez = /*#__PURE__*/ Z(CR, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon account-arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", ER, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14" }, null, -1)], 8, TR))], 16, wR);
}]]), tz = { class: "rw-mandates" }, nz = {
	key: 1,
	class: "rw-mandates__wrap"
}, rz = { class: "rw-mandates__table" }, iz = { class: "rw-mandates__muted" }, az = { class: "rw-mandates__iban" }, oz = {
	key: 2,
	class: "rw-mandates__muted"
}, sz = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "CustomerMandates",
	props: { customerId: {} },
	setup(e) {
		let t = e, n = M([]), r = M(!1), i = M(!1), a = M(""), o = M(null);
		async function s() {
			try {
				n.value = await m9(t.customerId), a.value = "";
			} catch (e) {
				a.value = e.message ?? S("rechnungswerk", "Mandate konnten nicht geladen werden.");
			} finally {
				r.value = !0;
			}
		}
		async function c() {
			let e = o.value;
			if (o.value = null, e !== null) {
				i.value = !0;
				try {
					await g9(e.id), await s();
				} catch (e) {
					a.value = e.message ?? S("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					i.value = !1;
				}
			}
		}
		return T(() => t.customerId, s), vt(s), (e, t) => (O(), U("div", tz, [
			a.value ? (O(), q(W(Q), {
				key: 0,
				type: "error",
				text: a.value
			}, null, 8, ["text"])) : B("", !0),
			n.value.length > 0 ? (O(), U("div", nz, [L("table", rz, [L("thead", null, [L("tr", null, [
				L("th", null, K(W(S)("rechnungswerk", "Referenz")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Art")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Konto")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Unterschrift")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Status")), 1)
			])]), L("tbody", null, [(O(!0), U(P, null, Y(n.value, (e) => {
				var t;
				return O(), U("tr", {
					key: e.id,
					class: R({ "rw-mandates__row--inactive": e.status !== "active" })
				}, [
					L("td", null, K(e.reference), 1),
					L("td", null, [F(K(e.scheme === "B2B" ? S("rechnungswerk", "Firmenlastschrift") : S("rechnungswerk", "Basislastschrift")) + " ", 1), L("div", iz, K(e.recurring ? W(S)("rechnungswerk", "wiederkehrend") : W(S)("rechnungswerk", "einmalig")), 1)]),
					L("td", null, [F(K(e.accountHolder) + " ", 1), L("div", az, K(e.ibanMasked), 1)]),
					L("td", null, K(function(e) {
						let [t, n, r] = e.split("-").map(Number);
						return new Date(t, n - 1, r).toLocaleDateString();
					}(e.signedAt)), 1),
					L("td", null, [F(K((t = e.status) === "revoked" ? S("rechnungswerk", "Widerrufen") : t === "expired" ? S("rechnungswerk", "Abgelaufen") : t === "completed" ? S("rechnungswerk", "Beendet") : S("rechnungswerk", "Aktiv")) + " ", 1), e.status !== "revoked" && e.status !== "completed" ? (O(), q(W(J), {
						key: 0,
						variant: "tertiary",
						disabled: i.value,
						onClick: (t) => o.value = e
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Widerrufen")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : B("", !0)])
				], 2);
			}), 128))])])])) : r.value ? (O(), U("p", oz, K(W(S)("rechnungswerk", "Für diesen Kunden sind keine SEPA-Mandate hinterlegt.")), 1)) : B("", !0),
			V(th, {
				open: o.value !== null,
				name: W(S)("rechnungswerk", "Mandat widerrufen"),
				message: o.value ? W(S)("rechnungswerk", "Mandat {reference} widerrufen? Danach wird darüber nichts mehr eingezogen. Ein Widerruf lässt sich nicht rückgängig machen.", { reference: o.value.reference }) : "",
				confirmLabel: W(S)("rechnungswerk", "Widerrufen"),
				destructive: "",
				onClose: t[0] ||= (e) => o.value = null,
				onConfirm: c
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-4c6d9efd"]]), cz = { class: "customer-modal" }, lz = { class: "form-section" }, uz = { class: "row" }, dz = { class: "field" }, fz = { class: "field" }, pz = { class: "row" }, mz = { class: "field" }, hz = { class: "field" }, gz = { class: "hint" }, _z = { class: "form-section" }, vz = { class: "field" }, yz = ["placeholder"], bz = { class: "hint" }, xz = { class: "field" }, Sz = { class: "row" }, Cz = { class: "field" }, wz = { class: "field" }, Tz = { class: "row" }, Ez = { class: "field" }, eB = { class: "form-section" }, tB = { class: "row" }, nB = { class: "field" }, rB = { class: "field" }, iB = { class: "field" }, aB = { class: "form-section" }, oB = { class: "field" }, sB = { class: "row" }, cB = { class: "field" }, lB = { class: "field" }, uB = { class: "field" }, dB = {
	key: 0,
	class: "form-section"
}, fB = { class: "hint" }, pB = { class: "form-section" }, mB = { class: "row" }, hB = { class: "field" }, gB = { class: "field" }, _B = { value: "" }, vB = ["value"], yB = { class: "field" }, bB = { class: "actions" }, xB = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "CustomerEditModal",
	props: {
		open: { type: Boolean },
		customer: {},
		saving: { type: Boolean },
		takenNumbers: {},
		prefill: {}
	},
	emits: ["close", "save"],
	setup(e, { emit: n }) {
		let r = e3(), a = s0(), o = e, s = n, c = M(null), l = () => ({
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
		}), u = ie(l()), d = M(""), f = M(""), p = t(() => o.customer ? S("rechnungswerk", "Kunde bearbeiten") : S("rechnungswerk", "Kunde anlegen")), m = t(() => {
			let e = u.customerNumber.trim().toLowerCase();
			return e !== "" && (o.takenNumbers ?? []).includes(e);
		}), h = t(() => u.customerNumber.trim() !== "" && u.name.trim() !== "" && !m.value);
		T(() => o.open, (e) => {
			if (!e) return;
			let t = o.customer;
			Object.assign(u, l()), t ? (u.customerNumber = t.customerNumber ?? "", u.name = t.name ?? "", u.vatId = t.vatId ?? "", u.supplierNumber = t.supplierNumber ?? "", u.addressAddition = t.addressAddition ?? "", u.address = t.address ?? "", u.postalCode = t.postalCode ?? "", u.city = t.city ?? "", u.country = t.country ?? "DE", u.contactPerson = t.contactPerson ?? "", u.phone = t.phone ?? "", u.email = t.email ?? "", u.bankAccountHolder = t.bankAccountHolder ?? "", u.iban = t.iban ?? "", u.bic = t.bic ?? "", u.bankName = t.bankName ?? "", u.note = t.note ?? "", d.value = t.defaultPaymentTermDays == null ? "" : String(t.defaultPaymentTermDays), f.value = t.defaultTaxRateBp == null ? "" : String(t.defaultTaxRateBp)) : o.prefill && Object.assign(u, {
				...l(),
				...g(o.prefill)
			}), sn(() => c.value?.focus());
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
			h.value && s("save", {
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
		return (t, n) => e.open ? (O(), q(W(dr), {
			key: 0,
			name: p.value,
			onKeydown: n[20] ||= ut((e) => W(ug)(e, () => t.$emit("close")), ["esc"]),
			onClose: n[21] ||= (e) => t.$emit("close")
		}, {
			default: X(() => [L("div", cz, [
				L("h2", null, K(p.value), 1),
				L("div", lz, [
					L("h3", null, K(W(S)("rechnungswerk", "Stammdaten")), 1),
					L("div", uz, [L("label", dz, [L("span", null, K(W(S)("rechnungswerk", "Kundennr.")) + " *", 1), i(L("input", {
						ref_key: "numberInput",
						ref: c,
						"onUpdate:modelValue": n[0] ||= (e) => u.customerNumber = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, u.customerNumber]])]), L("label", fz, [L("span", null, K(W(S)("rechnungswerk", "Name / Firma")) + " *", 1), i(L("input", {
						"onUpdate:modelValue": n[1] ||= (e) => u.name = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, u.name]])])]),
					m.value ? (O(), q(W(Q), {
						key: 0,
						type: "error",
						text: W(S)("rechnungswerk", "Die Kundennummer {number} ist bereits vergeben. Bitte eine andere wählen.", { number: u.customerNumber.trim() })
					}, null, 8, ["text"])) : B("", !0),
					L("div", pz, [L("label", mz, [L("span", null, K(W(S)("rechnungswerk", "USt-IdNr.")), 1), i(L("input", {
						"onUpdate:modelValue": n[2] ||= (e) => u.vatId = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, u.vatId]])]), L("label", hz, [
						L("span", null, K(W(S)("rechnungswerk", "Lieferantennummer")), 1),
						i(L("input", {
							"onUpdate:modelValue": n[3] ||= (e) => u.supplierNumber = e,
							class: "input",
							type: "text"
						}, null, 512), [[H, u.supplierNumber]]),
						L("span", gz, K(W(S)("rechnungswerk", "Die Nummer, unter der dieser Kunde uns als Lieferanten führt. Erscheint auf Rechnung und Angebot und in der E-Rechnung.")), 1)
					])])
				]),
				L("div", _z, [
					L("h3", null, K(W(S)("rechnungswerk", "Anschrift")), 1),
					L("label", vz, [
						L("span", null, K(W(S)("rechnungswerk", "Adresszusatz")), 1),
						i(L("input", {
							"onUpdate:modelValue": n[4] ||= (e) => u.addressAddition = e,
							class: "input",
							type: "text",
							placeholder: W(S)("rechnungswerk", "z. Hd. Frau Meyer, Gebäude B, c/o\xA0…")
						}, null, 8, yz), [[H, u.addressAddition]]),
						L("span", bz, K(W(S)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					]),
					L("label", xz, [L("span", null, K(W(S)("rechnungswerk", "Straße & Hausnummer")), 1), i(L("input", {
						"onUpdate:modelValue": n[5] ||= (e) => u.address = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, u.address]])]),
					L("div", Sz, [L("label", Cz, [L("span", null, K(W(S)("rechnungswerk", "PLZ")), 1), i(L("input", {
						"onUpdate:modelValue": n[6] ||= (e) => u.postalCode = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, u.postalCode]])]), L("label", wz, [L("span", null, K(W(S)("rechnungswerk", "Ort")), 1), i(L("input", {
						"onUpdate:modelValue": n[7] ||= (e) => u.city = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, u.city]])])]),
					L("div", Tz, [L("label", Ez, [L("span", null, K(W(S)("rechnungswerk", "Land")), 1), V(r8, {
						modelValue: u.country,
						"onUpdate:modelValue": n[8] ||= (e) => u.country = e,
						selectClass: "input"
					}, null, 8, ["modelValue"])])])
				]),
				L("div", eB, [
					L("h3", null, K(W(S)("rechnungswerk", "Ansprechpartner & Kontakt")), 1),
					L("div", tB, [L("label", nB, [L("span", null, K(W(S)("rechnungswerk", "Ansprechpartner")), 1), i(L("input", {
						"onUpdate:modelValue": n[9] ||= (e) => u.contactPerson = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, u.contactPerson]])]), L("label", rB, [L("span", null, K(W(S)("rechnungswerk", "Telefon")), 1), i(L("input", {
						"onUpdate:modelValue": n[10] ||= (e) => u.phone = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, u.phone]])])]),
					L("label", iB, [L("span", null, K(W(S)("rechnungswerk", "E-Mail (für Rechnungsversand)")), 1), i(L("input", {
						"onUpdate:modelValue": n[11] ||= (e) => u.email = e,
						class: "input",
						type: "email"
					}, null, 512), [[H, u.email]])])
				]),
				L("div", aB, [
					L("h3", null, K(W(S)("rechnungswerk", "Bankverbindung")), 1),
					L("label", oB, [L("span", null, K(W(S)("rechnungswerk", "Kontoinhaber")), 1), i(L("input", {
						"onUpdate:modelValue": n[12] ||= (e) => u.bankAccountHolder = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, u.bankAccountHolder]])]),
					L("div", sB, [L("label", cB, [L("span", null, K(W(S)("rechnungswerk", "IBAN")), 1), i(L("input", {
						"onUpdate:modelValue": n[13] ||= (e) => u.iban = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, u.iban]])]), L("label", lB, [L("span", null, K(W(S)("rechnungswerk", "BIC")), 1), i(L("input", {
						"onUpdate:modelValue": n[14] ||= (e) => u.bic = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, u.bic]])])]),
					L("label", uB, [L("span", null, K(W(S)("rechnungswerk", "Bank")), 1), i(L("input", {
						"onUpdate:modelValue": n[15] ||= (e) => u.bankName = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, u.bankName]])])
				]),
				e.customer && W(a) ? (O(), U("div", dB, [
					L("h3", null, K(W(S)("rechnungswerk", "SEPA-Mandate")), 1),
					L("p", fB, K(W(S)("rechnungswerk", "Mandate kommen über die Schnittstelle herein. Hier lassen sie sich ansehen und widerrufen.")), 1),
					V(sz, { customerId: e.customer.id }, null, 8, ["customerId"])
				])) : B("", !0),
				L("div", pB, [
					L("h3", null, K(W(S)("rechnungswerk", "Vorgaben für neue Rechnungen")), 1),
					L("div", mB, [L("label", hB, [L("span", null, K(W(S)("rechnungswerk", "Zahlungsziel (Tage)")), 1), i(L("input", {
						"onUpdate:modelValue": n[16] ||= (e) => d.value = e,
						class: "input",
						type: "number",
						min: "0",
						inputmode: "numeric"
					}, null, 512), [[H, d.value]])]), L("label", gB, [L("span", null, K(W(S)("rechnungswerk", "Standard-Steuersatz")), 1), i(L("select", {
						"onUpdate:modelValue": n[17] ||= (e) => f.value = e,
						class: "input"
					}, [L("option", _B, K(W(S)("rechnungswerk", "— keine Vorgabe —")), 1), (O(!0), U(P, null, Y(W(r).rateOptions(f.value === "" ? null : Number(f.value)), (e) => (O(), U("option", {
						key: e.rateBp,
						value: String(e.rateBp)
					}, K(W(ov)(e.rateBp)), 9, vB))), 128))], 512), [[oe, f.value]])])]),
					L("label", yB, [L("span", null, K(W(S)("rechnungswerk", "Notiz (intern, nicht auf der Rechnung)")), 1), i(L("textarea", {
						"onUpdate:modelValue": n[18] ||= (e) => u.note = e,
						class: "input",
						rows: "2"
					}, null, 512), [[H, u.note]])])
				]),
				L("div", bB, [V(W(J), { onClick: n[19] ||= (e) => t.$emit("close") }, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), V(W(J), {
					variant: "primary",
					disabled: e.saving || !h.value,
					onClick: v
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : B("", !0);
	}
}), [["__scopeId", "data-v-51384b8f"]]), SB = { class: "rw-view" }, CB = { class: "rw-view__head" }, wB = { class: "rw-view__actions" }, TB = {
	key: 3,
	class: "rw-table-wrap"
}, EB = { class: "rw-table" }, eV = ["onClick"], tV = { class: "rw-muted" }, nV = {
	key: 0,
	class: "rw-muted"
}, rV = { class: "rw-col-actions" }, iV = { class: "rw-actions" }, aV = { class: "rw-import" }, oV = { class: "rw-muted" }, sV = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "CustomersView",
	setup(e) {
		let n = c8(), r = M(!1), i = M(null), a = M(null), o = M(null), s = M(!1), c = M(""), l = M(""), u = M(!1), d = t(() => n.customers.filter((e) => e.id !== i.value?.id).map((e) => e.customerNumber.trim().toLowerCase()));
		function f(e, t) {
			l.value = e.message ?? t, console.error("[rechnungswerk] customers:", e);
		}
		vt(() => {
			n.fetchAll().catch((e) => f(e, S("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function p() {
			i.value = null, a.value = null, r.value = !0;
		}
		function m() {
			c.value = "", s.value = !0;
		}
		function h(e) {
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
		async function g(e) {
			l.value = "", u.value = !0;
			try {
				i.value ? await n.update(i.value.id, e) : await n.create(e), r.value = !1, a.value = null;
			} catch (e) {
				f(e, S("rechnungswerk", "Speichern fehlgeschlagen"));
			} finally {
				u.value = !1;
			}
		}
		async function _() {
			let e = o.value;
			if (o.value = null, e) {
				l.value = "";
				try {
					await n.remove(e.id);
				} catch (e) {
					f(e, S("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, t) => (O(), U("div", SB, [
			L("div", CB, [L("h2", null, K(W(S)("rechnungswerk", "Kunden")), 1), L("div", wB, [V(W(J), { onClick: m }, {
				icon: X(() => [V(ez, { size: 20 })]),
				default: X(() => [F(" " + K(W(S)("rechnungswerk", "Aus Kontakten importieren")), 1)]),
				_: 1
			}), V(W(J), {
				variant: "primary",
				onClick: p
			}, {
				icon: X(() => [V(vv, { size: 20 })]),
				default: X(() => [F(" " + K(W(S)("rechnungswerk", "Neuer Kunde")), 1)]),
				_: 1
			})])]),
			W(sm) ? (O(), q(W(Q), {
				key: 0,
				type: "info",
				text: W(S)("rechnungswerk", "Kunden und Produkte gelten für alle Firmen gemeinsam.")
			}, null, 8, ["text"])) : B("", !0),
			l.value ? (O(), q(W(Q), {
				key: 1,
				type: "error",
				text: l.value
			}, null, 8, ["text"])) : B("", !0),
			!W(n).loading && W(n).customers.length === 0 ? (O(), q(W(Se), {
				key: 2,
				name: W(S)("rechnungswerk", "Noch keine Kunden"),
				description: W(S)("rechnungswerk", "Lege Kunden an oder übernimm sie aus deinen Nextcloud-Kontakten, um sie schnell in Rechnungen auszuwählen.")
			}, {
				icon: X(() => [V(ad, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : W(n).customers.length > 0 ? (O(), U("div", TB, [L("table", EB, [L("thead", null, [L("tr", null, [
				L("th", null, K(W(S)("rechnungswerk", "Kundennr.")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Kunde")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Ort")), 1),
				t[5] ||= L("th", { class: "num" }, null, -1)
			])]), L("tbody", null, [(O(!0), U(P, null, Y(W(n).customers, (e) => (O(), U("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => function(e) {
					i.value = e, a.value = null, r.value = !0;
				}(e)
			}, [
				L("td", tV, K(e.customerNumber), 1),
				L("td", null, [F(K(e.name) + " ", 1), e.contactPerson || e.vatId ? (O(), U("div", nV, K([e.contactPerson, e.vatId].filter(Boolean).join(" · ")), 1)) : B("", !0)]),
				L("td", null, K([e.postalCode, e.city].filter(Boolean).join(" ")), 1),
				L("td", rV, [L("div", iV, [V(W(J), {
					variant: "tertiary",
					"aria-label": W(S)("rechnungswerk", "Löschen"),
					title: W(S)("rechnungswerk", "Löschen"),
					onClick: j((t) => function(e) {
						o.value = e;
					}(e), ["stop"])
				}, {
					icon: X(() => [V(v6, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, eV))), 128))])])])) : B("", !0),
			V(xB, {
				open: r.value,
				customer: i.value,
				saving: u.value,
				takenNumbers: d.value,
				prefill: a.value,
				onClose: t[0] ||= (e) => r.value = !1,
				onSave: g
			}, null, 8, [
				"open",
				"customer",
				"saving",
				"takenNumbers",
				"prefill"
			]),
			s.value ? (O(), q(W(dr), {
				key: 4,
				name: W(S)("rechnungswerk", "Aus Nextcloud-Kontakten übernehmen"),
				onKeydown: t[2] ||= ut((e) => W(ug)(e, () => s.value = !1), ["esc"]),
				onClose: t[3] ||= (e) => s.value = !1
			}, {
				default: X(() => [L("div", aV, [L("p", oV, K(W(S)("rechnungswerk", "Einmaliger Import als Kopie – danach ist der Kunde unabhängig in RechnungsWerk. Kein automatischer Abgleich.")), 1), V(wb, {
					modelValue: c.value,
					"onUpdate:modelValue": t[1] ||= (e) => c.value = e,
					onSelect: h
				}, null, 8, ["modelValue"])])]),
				_: 1
			}, 8, ["name"])) : B("", !0),
			V(th, {
				open: o.value !== null,
				name: W(S)("rechnungswerk", "Kunde löschen"),
				message: o.value ? W(S)("rechnungswerk", "„{name}“ wirklich löschen?", { name: o.value.name }) : "",
				confirmLabel: W(S)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: t[4] ||= (e) => o.value = null,
				onConfirm: _
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-0f1573a0"]]), cV = {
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
}, lV = ["aria-hidden", "aria-label"], uV = [
	"fill",
	"width",
	"height"
], dV = { key: 0 }, fV = /*#__PURE__*/ Z(cV, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon content-save-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", dV, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z" }, null, -1)], 8, uV))], 16, lV);
}]]), pV = {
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
}, mV = ["aria-hidden", "aria-label"], hV = [
	"fill",
	"width",
	"height"
], gV = { key: 0 }, _V = /*#__PURE__*/ Z(pV, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", gV, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" }, null, -1)], 8, hV))], 16, mV);
}]]), vV = {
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
}, yV = ["aria-hidden", "aria-label"], bV = [
	"fill",
	"width",
	"height"
], xV = { key: 0 }, SV = /*#__PURE__*/ Z(vV, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon card-account-details-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", xV, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M2,3H22C23.05,3 24,3.95 24,5V19C24,20.05 23.05,21 22,21H2C0.95,21 0,20.05 0,19V5C0,3.95 0.95,3 2,3M14,6V7H22V6H14M14,8V9H21.5L22,9V8H14M14,10V11H21V10H14M8,13.91C6,13.91 2,15 2,17V18H14V17C14,15 10,13.91 8,13.91M8,6A3,3 0 0,0 5,9A3,3 0 0,0 8,12A3,3 0 0,0 11,9A3,3 0 0,0 8,6Z" }, null, -1)], 8, bV))], 16, yV);
}]]), CV = {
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
}, wV = ["aria-hidden", "aria-label"], TV = [
	"fill",
	"width",
	"height"
], EV = { key: 0 }, eH = /*#__PURE__*/ Z(CV, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon robot-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", EV, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M17.5 15.5C17.5 16.61 16.61 17.5 15.5 17.5S13.5 16.61 13.5 15.5 14.4 13.5 15.5 13.5 17.5 14.4 17.5 15.5M8.5 13.5C7.4 13.5 6.5 14.4 6.5 15.5S7.4 17.5 8.5 17.5 10.5 16.61 10.5 15.5 9.61 13.5 8.5 13.5M23 15V18C23 18.55 22.55 19 22 19H21V20C21 21.11 20.11 22 19 22H5C3.9 22 3 21.11 3 20V19H2C1.45 19 1 18.55 1 18V15C1 14.45 1.45 14 2 14H3C3 10.13 6.13 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2S14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C17.87 7 21 10.13 21 14H22C22.55 14 23 14.45 23 15M21 16H19V14C19 11.24 16.76 9 14 9H10C7.24 9 5 11.24 5 14V16H3V17H5V20H19V17H21V16Z" }, null, -1)], 8, TV))], 16, wV);
}]]), tH = ["aria-label"], nH = { class: "rw-subnav__group" }, rH = ["aria-current", "onClick"], iH = /* @__PURE__ */ G({
	__name: "RwSettingsNav",
	props: {
		groups: {},
		modelValue: {},
		ariaLabel: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = t;
		return (t, r) => (O(), U("nav", {
			class: "rw-subnav",
			"aria-label": e.ariaLabel || W(S)("rechnungswerk", "Bereiche")
		}, [(O(!0), U(P, null, Y(e.groups, (t) => (O(), U(P, { key: t.label }, [L("div", nH, K(t.label), 1), (O(!0), U(P, null, Y(t.items, (t) => (O(), U("button", {
			key: t.key,
			type: "button",
			class: R(["rw-subnav__item", { "rw-subnav__item--active": e.modelValue === t.key }]),
			"aria-current": e.modelValue === t.key ? "page" : void 0,
			onClick: (e) => n("update:modelValue", t.key)
		}, [(O(), q(pe(t.icon), { size: 18 })), F(" " + K(t.label), 1)], 10, rH))), 128))], 64))), 128))], 8, tH));
	}
}), aH = { class: "rw-view rw-view--narrow" }, oH = { class: "rw-mysettings-title" }, sH = {
	key: 1,
	class: "rw-settingspage"
}, cH = { class: "rw-settingspage__content" }, lH = { class: "rw-section" }, uH = { class: "rw-hint" }, dH = { class: "rw-form-row" }, fH = { class: "rw-field" }, pH = { class: "rw-field" }, mH = { class: "rw-field" }, hH = { class: "rw-mysettings-actions" }, gH = { class: "rw-section" }, _H = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "MyContactView",
	setup(e) {
		let t = M(null), n = M(""), r = M(""), a = M(!1), o = M("ansprechpartner"), s = [{
			label: S("rechnungswerk", "Persönlich"),
			items: [{
				key: "ansprechpartner",
				label: S("rechnungswerk", "Ansprechpartner"),
				icon: SV
			}, {
				key: "ki",
				label: S("rechnungswerk", "KI-Zugriff"),
				icon: eH
			}]
		}];
		vt(async () => {
			try {
				t.value = await Cw();
			} catch (e) {
				n.value = e.message ?? S("rechnungswerk", "Laden fehlgeschlagen");
			}
		});
		async function c() {
			n.value = "";
			try {
				let e = await vb();
				t.value = {
					person: e.person,
					phone: e.phone,
					email: e.email
				};
			} catch (e) {
				n.value = e.message ?? S("rechnungswerk", "Nextcloud-Konto konnte nicht geladen werden.");
			}
		}
		async function l() {
			if (t.value) {
				n.value = "", r.value = "", a.value = !0;
				try {
					t.value = await ww(t.value), r.value = S("rechnungswerk", "Gespeichert.");
				} catch (e) {
					n.value = e.message ?? S("rechnungswerk", "Speichern fehlgeschlagen");
				} finally {
					a.value = !1;
				}
			}
		}
		return (e, u) => (O(), U("div", aH, [
			L("h2", oH, K(W(S)("rechnungswerk", "Einstellungen")), 1),
			n.value ? (O(), q(W(Q), {
				key: 0,
				type: "error",
				text: n.value
			}, null, 8, ["text"])) : B("", !0),
			t.value ? (O(), U("div", sH, [V(iH, {
				groups: s,
				modelValue: o.value,
				ariaLabel: W(S)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": u[0] ||= (e) => o.value = e
			}, null, 8, ["modelValue", "ariaLabel"]), L("div", cH, [i(L("section", lH, [
				L("h3", null, K(W(S)("rechnungswerk", "Ansprechpartner")), 1),
				L("p", uH, K(W(S)("rechnungswerk", "Diese Kontaktdaten füllen deine neuen Rechnungen automatisch vor (nur für dich). Ohne Angabe greift der zentrale Firmenkontakt. Pro Rechnung bleibt eine Änderung möglich.")), 1),
				r.value ? (O(), q(W(Q), {
					key: 0,
					type: "success",
					text: r.value
				}, null, 8, ["text"])) : B("", !0),
				L("div", dH, [
					L("label", fH, [L("span", null, K(W(S)("rechnungswerk", "Name")), 1), i(L("input", {
						"onUpdate:modelValue": u[1] ||= (e) => t.value.person = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, t.value.person]])]),
					L("label", pH, [L("span", null, K(W(S)("rechnungswerk", "Telefon")), 1), i(L("input", {
						"onUpdate:modelValue": u[2] ||= (e) => t.value.phone = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, t.value.phone]])]),
					L("label", mH, [L("span", null, K(W(S)("rechnungswerk", "E-Mail")), 1), i(L("input", {
						"onUpdate:modelValue": u[3] ||= (e) => t.value.email = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[H, t.value.email]])])
				]),
				L("div", hH, [V(W(J), {
					variant: "primary",
					disabled: a.value,
					onClick: l
				}, {
					icon: X(() => [V(fV, { size: 20 })]),
					default: X(() => [F(" " + K(W(S)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"]), V(W(J), {
					variant: "tertiary",
					onClick: c
				}, {
					icon: X(() => [V(_V, { size: 20 })]),
					default: X(() => [F(" " + K(W(S)("rechnungswerk", "Aus meinem Nextcloud-Konto übernehmen")), 1)]),
					_: 1
				})])
			], 512), [[C, o.value === "ansprechpartner"]]), i(L("section", gH, [L("h3", null, K(W(S)("rechnungswerk", "KI-Zugriff")), 1), V(t0)], 512), [[C, o.value === "ki"]])])])) : B("", !0)
		]));
	}
}), [["__scopeId", "data-v-214b5472"]]);
// node_modules/@ckpack/vue-color/libs/style-inject.es-746bb8ed.js
function vH(e, t) {
	t === void 0 && (t = {});
	var n = t.insertAt;
	if (e && typeof document < "u") {
		var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
		i.type = "text/css", n === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = e : i.appendChild(document.createTextNode(e));
	}
}
// node_modules/@ckpack/vue-color/libs/utils/compoent.js
var yH = function(e, t) {
	let { componentPrefix: n = "" } = t || {};
	e.component(`${n}${this.name}`, this);
}, bH = {}, xH = {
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
		return { "background-image": `url(${CH(this.white, this.grey, this.size)})` };
	} }
};
function SH(e, t, n) {
	if (typeof document > "u") return null;
	let r = document.createElement("canvas");
	r.width = r.height = n * 2;
	let i = r.getContext("2d");
	return i ? (i.fillStyle = e, i.fillRect(0, 0, r.width, r.height), i.fillStyle = t, i.fillRect(0, 0, n, n), i.translate(n, n), i.fillRect(0, 0, n, n), r.toDataURL()) : null;
}
function CH(e, t, n) {
	let r = `${e},${t},${n}`;
	if (bH[r]) return bH[r];
	let i = SH(e, t, n);
	return bH[r] = i, i;
}
vH(".vc-checkerboard{background-size:contain;bottom:0;left:0;position:absolute;right:0;top:0}"), xH.render = function(e, t, n, r, i, a) {
	return O(), U("div", {
		class: "vc-checkerboard",
		style: Tn(a.bgStyle)
	}, null, 4);
}, xH.__file = "src/components/checkboard/checkboard.vue", xH.install = yH;
// node_modules/@ckpack/vue-color/libs/components/alpha/index.js
var wH = {
	name: "Alpha",
	components: { Checkboard: xH },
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
}, TH = { class: "vc-alpha" }, EH = { class: "vc-alpha-checkboard-wrap" }, eU = [/* @__PURE__ */ L("div", { class: "vc-alpha-picker" }, null, -1)];
vH(".vc-alpha,.vc-alpha-checkboard-wrap{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-checkboard-wrap{overflow:hidden}.vc-alpha-gradient{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-container{cursor:pointer;height:100%;margin:0 3px;position:relative;z-index:2}.vc-alpha-pointer{position:absolute;z-index:2}.vc-alpha-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), wH.render = function(e, t, n, r, i, a) {
	let o = p("Checkboard");
	return O(), U("div", TH, [
		L("div", EH, [V(o)]),
		L("div", {
			class: "vc-alpha-gradient",
			style: Tn({ background: a.gradientColor })
		}, null, 4),
		L("div", {
			ref: "container",
			class: "vc-alpha-container",
			onMousedown: t[0] ||= (...e) => a.handleMouseDown && a.handleMouseDown(...e),
			onTouchmove: t[1] ||= (...e) => a.handleChange && a.handleChange(...e),
			onTouchstart: t[2] ||= (...e) => a.handleChange && a.handleChange(...e)
		}, [L("div", {
			class: "vc-alpha-pointer",
			style: Tn({ left: `${a.colors.a * 100}%` })
		}, eU, 4)], 544)
	]);
}, wH.__file = "src/components/alpha/alpha.vue", wH.install = yH;
// node_modules/@ctrl/tinycolor/dist/module/util.js
function tU(e, t) {
	var n, r;
	typeof (n = e) == "string" && n.indexOf(".") !== -1 && parseFloat(n) === 1 && (e = "100%");
	var i = typeof (r = e) == "string" && r.indexOf("%") !== -1;
	return e = t === 360 ? e : Math.min(t, Math.max(0, parseFloat(e))), i && (e = parseInt(String(e * t), 10) / 100), Math.abs(e - t) < 1e-6 ? 1 : e = t === 360 ? (e < 0 ? e % t + t : e % t) / parseFloat(String(t)) : e % t / parseFloat(String(t));
}
function nU(e) {
	return Math.min(1, Math.max(0, e));
}
function rU(e) {
	return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e;
}
function iU(e) {
	return e <= 1 ? `${Number(e) * 100}%` : e;
}
function aU(e) {
	return e.length === 1 ? "0" + e : String(e);
}
function oU(e, t, n) {
	e = tU(e, 255), t = tU(t, 255), n = tU(n, 255);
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
function sU(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * (6 * n) : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function cU(e, t, n) {
	var r, i, a;
	if (e = tU(e, 360), t = tU(t, 100), n = tU(n, 100), t === 0) r = a = i = n;
	else {
		var o = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - o;
		r = sU(s, o, e + 1 / 3), i = sU(s, o, e), a = sU(s, o, e - 1 / 3);
	}
	return {
		r: r * 255,
		g: i * 255,
		b: a * 255
	};
}
function lU(e, t, n) {
	e = tU(e, 255), t = tU(t, 255), n = tU(n, 255);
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
function uU(e, t, n) {
	e = tU(e, 360) * 6, t = tU(t, 100), n = tU(n, 100);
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
function dU(e, t, n, r) {
	var i = [
		aU(Math.round(e).toString(16)),
		aU(Math.round(t).toString(16)),
		aU(Math.round(n).toString(16))
	];
	return r && i[0].startsWith(i[0].charAt(1)) && i[1].startsWith(i[1].charAt(1)) && i[2].startsWith(i[2].charAt(1)) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) : i.join("");
}
function fU(e, t, n, r, i) {
	var a = [
		aU(Math.round(e).toString(16)),
		aU(Math.round(t).toString(16)),
		aU(Math.round(n).toString(16)),
		aU(function(e) {
			return Math.round(parseFloat(e) * 255).toString(16);
		}(r))
	];
	return i && a[0].startsWith(a[0].charAt(1)) && a[1].startsWith(a[1].charAt(1)) && a[2].startsWith(a[2].charAt(1)) && a[3].startsWith(a[3].charAt(1)) ? a[0].charAt(0) + a[1].charAt(0) + a[2].charAt(0) + a[3].charAt(0) : a.join("");
}
function pU(e) {
	return mU(e) / 255;
}
function mU(e) {
	return parseInt(e, 16);
}
// node_modules/@ctrl/tinycolor/dist/module/css-color-names.js
var hU = {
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
function gU(e) {
	var t = {
		r: 0,
		g: 0,
		b: 0
	}, n = 1, r = null, i = null, a = null, o = !1, s = !1;
	return typeof e == "string" && (e = xU(e)), typeof e == "object" && (SU(e.r) && SU(e.g) && SU(e.b) ? (t = function(e, t, n) {
		return {
			r: tU(e, 255) * 255,
			g: tU(t, 255) * 255,
			b: tU(n, 255) * 255
		};
	}(e.r, e.g, e.b), o = !0, s = String(e.r).substr(-1) === "%" ? "prgb" : "rgb") : SU(e.h) && SU(e.s) && SU(e.v) ? (r = iU(e.s), i = iU(e.v), t = uU(e.h, r, i), o = !0, s = "hsv") : SU(e.h) && SU(e.s) && SU(e.l) && (r = iU(e.s), a = iU(e.l), t = cU(e.h, r, a), o = !0, s = "hsl"), Object.prototype.hasOwnProperty.call(e, "a") && (n = e.a)), n = rU(n), {
		ok: o,
		format: e.format || s,
		r: Math.min(255, Math.max(t.r, 0)),
		g: Math.min(255, Math.max(t.g, 0)),
		b: Math.min(255, Math.max(t.b, 0)),
		a: n
	};
}
var _U = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)", vU = `[\\s|\\(]+(${_U})[,|\\s]+(${_U})[,|\\s]+(${_U})\\s*\\)?`, yU = `[\\s|\\(]+(${_U})[,|\\s]+(${_U})[,|\\s]+(${_U})[,|\\s]+(${_U})\\s*\\)?`, bU = {
	CSS_UNIT: new RegExp(_U),
	rgb: RegExp("rgb" + vU),
	rgba: RegExp("rgba" + yU),
	hsl: RegExp("hsl" + vU),
	hsla: RegExp("hsla" + yU),
	hsv: RegExp("hsv" + vU),
	hsva: RegExp("hsva" + yU),
	hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
	hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
};
function xU(e) {
	if ((e = e.trim().toLowerCase()).length === 0) return !1;
	var t = !1;
	if (hU[e]) e = hU[e], t = !0;
	else if (e === "transparent") return {
		r: 0,
		g: 0,
		b: 0,
		a: 0,
		format: "name"
	};
	var n = bU.rgb.exec(e);
	return n ? {
		r: n[1],
		g: n[2],
		b: n[3]
	} : (n = bU.rgba.exec(e)) ? {
		r: n[1],
		g: n[2],
		b: n[3],
		a: n[4]
	} : (n = bU.hsl.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3]
	} : (n = bU.hsla.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3],
		a: n[4]
	} : (n = bU.hsv.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3]
	} : (n = bU.hsva.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3],
		a: n[4]
	} : (n = bU.hex8.exec(e)) ? {
		r: mU(n[1]),
		g: mU(n[2]),
		b: mU(n[3]),
		a: pU(n[4]),
		format: t ? "name" : "hex8"
	} : (n = bU.hex6.exec(e)) ? {
		r: mU(n[1]),
		g: mU(n[2]),
		b: mU(n[3]),
		format: t ? "name" : "hex"
	} : (n = bU.hex4.exec(e)) ? {
		r: mU(n[1] + n[1]),
		g: mU(n[2] + n[2]),
		b: mU(n[3] + n[3]),
		a: pU(n[4] + n[4]),
		format: t ? "name" : "hex8"
	} : (n = bU.hex3.exec(e)) ? {
		r: mU(n[1] + n[1]),
		g: mU(n[2] + n[2]),
		b: mU(n[3] + n[3]),
		format: t ? "name" : "hex"
	} : !1;
}
function SU(e) {
	return !!bU.CSS_UNIT.exec(String(e));
}
// node_modules/@ctrl/tinycolor/dist/module/index.js
var CU = function() {
	function e(t, n) {
		var r;
		if (t === void 0 && (t = ""), n === void 0 && (n = {}), t instanceof e) return t;
		typeof t == "number" && (t = (r = t, {
			r: r >> 16,
			g: (r & 65280) >> 8,
			b: r & 255
		})), this.originalInput = t;
		var i = gU(t);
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
		return this.a = rU(e), this.roundA = Math.round(100 * this.a) / 100, this;
	}, e.prototype.isMonochrome = function() {
		return this.toHsl().s === 0;
	}, e.prototype.toHsv = function() {
		var e = lU(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			v: e.v,
			a: this.a
		};
	}, e.prototype.toHsvString = function() {
		var e = lU(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.v * 100);
		return this.a === 1 ? `hsv(${t}, ${n}%, ${r}%)` : `hsva(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHsl = function() {
		var e = oU(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			l: e.l,
			a: this.a
		};
	}, e.prototype.toHslString = function() {
		var e = oU(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.l * 100);
		return this.a === 1 ? `hsl(${t}, ${n}%, ${r}%)` : `hsla(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHex = function(e) {
		return e === void 0 && (e = !1), dU(this.r, this.g, this.b, e);
	}, e.prototype.toHexString = function(e) {
		return e === void 0 && (e = !1), "#" + this.toHex(e);
	}, e.prototype.toHex8 = function(e) {
		return e === void 0 && (e = !1), fU(this.r, this.g, this.b, this.a, e);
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
			return `${Math.round(tU(e, 255) * 100)}%`;
		};
		return {
			r: e(this.r),
			g: e(this.g),
			b: e(this.b),
			a: this.a
		};
	}, e.prototype.toPercentageRgbString = function() {
		var e = function(e) {
			return Math.round(tU(e, 255) * 100);
		};
		return this.a === 1 ? `rgb(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%)` : `rgba(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%, ${this.roundA})`;
	}, e.prototype.toName = function() {
		if (this.a === 0) return "transparent";
		if (this.a < 1) return !1;
		for (var e = "#" + dU(this.r, this.g, this.b, !1), t = 0, n = Object.entries(hU); t < n.length; t++) {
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
		return n.l += t / 100, n.l = nU(n.l), new e(n);
	}, e.prototype.brighten = function(t) {
		t === void 0 && (t = 10);
		var n = this.toRgb();
		return n.r = Math.max(0, Math.min(255, n.r - Math.round(255 * -(t / 100)))), n.g = Math.max(0, Math.min(255, n.g - Math.round(255 * -(t / 100)))), n.b = Math.max(0, Math.min(255, n.b - Math.round(255 * -(t / 100)))), new e(n);
	}, e.prototype.darken = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.l -= t / 100, n.l = nU(n.l), new e(n);
	}, e.prototype.tint = function(e) {
		return e === void 0 && (e = 10), this.mix("white", e);
	}, e.prototype.shade = function(e) {
		return e === void 0 && (e = 10), this.mix("black", e);
	}, e.prototype.desaturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s -= t / 100, n.s = nU(n.s), new e(n);
	}, e.prototype.saturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s += t / 100, n.s = nU(n.s), new e(n);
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
function wU(...e) {
	return new CU(...e);
}
function TU(e, t) {
	let n = e && e.a, r;
	(r = e && e.hsl ? wU(e.hsl) : e && e.hex && e.hex.length > 0 ? wU(e.hex) : e && e.hsv ? wU(e.hsv) : e && e.rgba ? wU(e.rgba) : e && e.rgb ? wU(e.rgb) : wU(e)) && (r._a === void 0 || r._a === null) && r.setAlpha(n || r.getAlpha());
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
var EU = {
	model: {
		prop: "modelValue",
		event: "update:modelValue"
	},
	props: ["modelValue"],
	data() {
		return { val: TU(this.modelValue) };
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
		this.val = TU(e);
	} },
	methods: {
		colorChange(e, t) {
			this.oldHue = this.colors.hsl.h, this.colors = TU(e, t || this.oldHue);
		},
		isValidHex(e) {
			return wU(e).isValid;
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
			return wU(e).getAlpha() === 0;
		}
	}
}, eW = {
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
}, tW = { class: "vc-editable-input" }, nW = ["aria-labelledby"], rW = ["id", "for"], iW = { class: "vc-input__desc" };
vH(".vc-editable-input{position:relative}.vc-input__input{border:0;outline:none;padding:0}.vc-input__label{text-transform:capitalize}"), eW.render = function(e, t, n, r, a, o) {
	return O(), U("div", tW, [
		i(L("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.val = e,
			"aria-labelledby": o.labelId,
			class: "vc-input__input",
			onKeydown: t[1] ||= (...e) => o.handleKeyDown && o.handleKeyDown(...e),
			onInput: t[2] ||= (...e) => o.update && o.update(...e)
		}, null, 40, nW), [[H, o.val]]),
		L("span", {
			id: o.labelId,
			for: n.label,
			class: "vc-input__label"
		}, K(o.labelSpanText), 9, rW),
		L("span", iW, K(n.desc), 1)
	]);
}, eW.__file = "src/components/editable-input/editable-input.vue", eW.install = yH;
// node_modules/@ckpack/vue-color/libs/utils/utils.js
function aW(e, t, n) {
	return t < n ? e < t ? t : e > n ? n : e : e < n ? n : e > t ? t : e;
}
// node_modules/@ckpack/vue-color/libs/components/saturation/index.js
var oW = {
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
			let r = n.clientWidth, i = n.clientHeight, a = n.getBoundingClientRect().left + window.pageXOffset, o = n.getBoundingClientRect().top + window.pageYOffset, s = e.pageX || (e.touches ? e.touches[0].pageX : 0), c = e.pageY || (e.touches ? e.touches[0].pageY : 0), l = aW(s - a, 0, r), u = aW(c - o, 0, i), d = l / r, f = aW(-(u / i) + 1, 0, 1);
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
}, sW = /*#__PURE__*/ L("div", { class: "vc-saturation--white" }, null, -1), cW = /*#__PURE__*/ L("div", { class: "vc-saturation--black" }, null, -1), lW = [/* @__PURE__ */ L("div", { class: "vc-saturation-circle" }, null, -1)];
vH(".vc-saturation,.vc-saturation--black,.vc-saturation--white{bottom:0;cursor:pointer;left:0;position:absolute;right:0;top:0}.vc-saturation--white{background:linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.vc-saturation--black{background:linear-gradient(0deg,#000,transparent)}.vc-saturation-pointer{cursor:pointer;position:absolute}.vc-saturation-circle{border-radius:50%;box-shadow:0 0 0 1.5px #fff,inset 0 0 1px 1px rgba(0,0,0,.3),0 0 1px 2px rgba(0,0,0,.4);cursor:head;height:4px;transform:translate(-2px,-2px);width:4px}"), oW.render = function(e, t, n, r, i, a) {
	return O(), U("div", {
		ref: "container",
		class: "vc-saturation",
		style: Tn({ background: a.bgColor }),
		onMousedown: t[0] ||= (...e) => a.handleMouseDown && a.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => a.handleChange && a.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => a.handleChange && a.handleChange(...e)
	}, [
		sW,
		cW,
		L("div", {
			class: "vc-saturation-pointer",
			style: Tn({
				top: a.pointerTop,
				left: a.pointerLeft
			})
		}, lW, 4)
	], 36);
}, oW.__file = "src/components/saturation/saturation.vue", oW.install = yH;
// node_modules/@ckpack/vue-color/libs/components/hue/index.js
var uW = {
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
}, dW = ["aria-valuenow"], fW = [/* @__PURE__ */ L("div", { class: "vc-hue-picker" }, null, -1)];
vH(".vc-hue{border-radius:2px;bottom:0;left:0;position:absolute;right:0;top:0}.vc-hue--horizontal{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue--vertical{background:linear-gradient(0deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue-container{cursor:pointer;height:100%;margin:0 2px;position:relative}.vc-hue-pointer{position:absolute;z-index:2}.vc-hue-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), uW.render = function(e, t, n, r, i, a) {
	return O(), U("div", { class: R(["vc-hue", [a.directionClass]]) }, [L("div", {
		ref: "container",
		class: "vc-hue-container",
		role: "slider",
		"aria-valuenow": a.colors.hsl.h,
		"aria-valuemin": "0",
		"aria-valuemax": "360",
		onMousedown: t[0] ||= (...e) => a.handleMouseDown && a.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => a.handleChange && a.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => a.handleChange && a.handleChange(...e)
	}, [L("div", {
		class: "vc-hue-pointer",
		style: Tn({
			top: a.pointerTop,
			left: a.pointerLeft
		}),
		role: "presentation"
	}, fW, 4)], 40, dW)], 2);
}, uW.__file = "src/components/hue/hue.vue", uW.install = yH;
// node_modules/@ckpack/vue-color/libs/components/chrome/index.js
var pW = {
	name: "Chrome",
	components: {
		Saturation: oW,
		Hue: uW,
		Alpha: wH,
		EdIn: eW,
		Checkboard: xH
	},
	mixins: [EU],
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
}, mW = { class: "vc-chrome-saturation-wrap" }, hW = { class: "vc-chrome-body" }, gW = { class: "vc-chrome-controls" }, _W = { class: "vc-chrome-color-wrap" }, vW = ["aria-label"], yW = { class: "vc-chrome-sliders" }, bW = { class: "vc-chrome-hue-wrap" }, xW = {
	key: 0,
	class: "vc-chrome-alpha-wrap"
}, SW = {
	key: 0,
	class: "vc-chrome-fields-wrap"
}, CW = { class: "vc-chrome-fields" }, wW = { class: "vc-chrome-field" }, TW = { class: "vc-chrome-fields" }, EW = { class: "vc-chrome-field" }, eG = { class: "vc-chrome-field" }, tG = { class: "vc-chrome-field" }, nG = {
	key: 0,
	class: "vc-chrome-field"
}, rG = { class: "vc-chrome-fields" }, iG = { class: "vc-chrome-field" }, aG = { class: "vc-chrome-field" }, oG = { class: "vc-chrome-field" }, sG = {
	key: 0,
	class: "vc-chrome-field"
}, cG = { class: "vc-chrome-toggle-icon" }, lG = [/* @__PURE__ */ L("path", {
	fill: "#333",
	d: "M12,18.17L8.83,15L7.42,16.41L12,21L16.59,16.41L15.17,15M12,5.83L15.17,9L16.58,7.59L12,3L7.41,7.59L8.83,9L12,5.83Z"
}, null, -1)], uG = { class: "vc-chrome-toggle-icon-highlight" };
// node_modules/@nextcloud/vue/dist/chunks/colors.mjs
vH(".vc-chrome{background:#fff;background-color:#fff;border-radius:2px;box-shadow:0 0 2px rgba(0,0,0,.3),0 4px 8px rgba(0,0,0,.3);box-sizing:initial;font-family:Menlo;width:225px}.vc-chrome-controls{display:flex}.vc-chrome-color-wrap{position:relative;width:36px}.vc-chrome-active-color{border-radius:15px;height:30px;overflow:hidden;position:relative;width:30px;z-index:1}.vc-chrome-color-wrap .vc-checkerboard{background-size:auto;border-radius:15px;height:30px;width:30px}.vc-chrome-sliders{flex:1}.vc-chrome-fields-wrap{display:flex;padding-top:16px}.vc-chrome-fields{display:flex;flex:1;margin-left:-6px}.vc-chrome-field{padding-left:6px;width:100%}.vc-chrome-toggle-btn{position:relative;text-align:right;width:32px}.vc-chrome-toggle-icon{cursor:pointer;margin-right:-4px;margin-top:12px;position:relative;z-index:2}.vc-chrome-toggle-icon-highlight{background:#eee;border-radius:4px;height:28px;left:12px;position:absolute;top:10px;width:24px}.vc-chrome-hue-wrap{margin-bottom:8px}.vc-chrome-alpha-wrap,.vc-chrome-hue-wrap{height:10px;position:relative}.vc-chrome-alpha-wrap .vc-alpha-gradient,.vc-chrome-hue-wrap .vc-hue{border-radius:2px}.vc-chrome-alpha-wrap .vc-alpha-picker,.vc-chrome-hue-wrap .vc-hue-picker{background-color:#f8f8f8;border-radius:6px;box-shadow:0 1px 4px 0 rgba(0,0,0,.37);height:12px;transform:translate(-6px,-2px);width:12px}.vc-chrome-body{background-color:#fff;padding:16px 16px 12px}.vc-chrome-saturation-wrap{border-radius:2px 2px 0 0;overflow:hidden;padding-bottom:55%;position:relative;width:100%}.vc-chrome-saturation-wrap .vc-saturation-circle{height:12px;width:12px}.vc-chrome-fields .vc-input__input{border:none;border-radius:2px;box-shadow:inset 0 0 0 1px #dadada;color:#333;font-size:11px;height:21px;text-align:center;width:100%}.vc-chrome-fields .vc-input__label{color:#969696;display:block;font-size:11px;line-height:11px;margin-top:12px;text-align:center;text-transform:uppercase}.vc-chrome__disable-alpha .vc-chrome-active-color{height:18px;width:18px}.vc-chrome__disable-alpha .vc-chrome-color-wrap{width:30px}.vc-chrome__disable-alpha .vc-chrome-hue-wrap{margin-bottom:4px;margin-top:4px}"), pW.render = function(e, t, n, r, a, o) {
	let s = p("Saturation"), c = p("Checkboard"), l = p("Hue"), u = p("Alpha"), d = p("EdIn");
	return O(), U("div", {
		role: "application",
		"aria-label": "Chrome color picker",
		class: R(["vc-chrome", [n.disableAlpha ? "vc-chrome__disable-alpha" : ""]])
	}, [L("div", mW, [V(s, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), L("div", hW, [L("div", gW, [L("div", _W, [L("div", {
		"aria-label": `current color is ${e.colors.hex}`,
		class: "vc-chrome-active-color",
		style: Tn({ background: o.activeColor })
	}, null, 12, vW), n.disableAlpha ? B("v-if", !0) : (O(), q(c, { key: 0 }))]), L("div", yW, [L("div", bW, [V(l, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), n.disableAlpha ? B("v-if", !0) : (O(), U("div", xW, [V(u, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]))])]), n.disableFields ? B("v-if", !0) : (O(), U("div", SW, [
		i(L("div", CW, [B(" hex "), L("div", wW, [o.hasAlpha ? B("v-if", !0) : (O(), q(d, {
			key: 0,
			label: "hex",
			value: e.colors.hex,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])), o.hasAlpha ? (O(), q(d, {
			key: 1,
			label: "hex",
			value: e.colors.hex8,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])) : B("v-if", !0)])], 512), [[C, a.fieldsIndex === "hex"]]),
		i(L("div", TW, [
			B(" rgba "),
			L("div", EW, [V(d, {
				label: "r",
				value: e.colors.rgba.r,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			L("div", eG, [V(d, {
				label: "g",
				value: e.colors.rgba.g,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			L("div", tG, [V(d, {
				label: "b",
				value: e.colors.rgba.b,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n.disableAlpha ? B("v-if", !0) : (O(), U("div", nG, [V(d, {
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
		], 512), [[C, ["rgb", "rgba"].includes(a.fieldsIndex)]]),
		i(L("div", rG, [
			B(" hsla "),
			L("div", iG, [V(d, {
				label: "h",
				value: o.hsl.h,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			L("div", aG, [V(d, {
				label: "s",
				value: o.hsl.s,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			L("div", oG, [V(d, {
				label: "l",
				value: o.hsl.l,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n.disableAlpha ? B("v-if", !0) : (O(), U("div", sG, [V(d, {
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
		], 512), [[C, ["hsl", "hsla"].includes(a.fieldsIndex)]]),
		B(" btn "),
		L("div", {
			class: "vc-chrome-toggle-btn",
			role: "button",
			"aria-label": "Change another color definition",
			onClick: t[3] ||= (...e) => o.toggleViews && o.toggleViews(...e)
		}, [L("div", cG, [(O(), U("svg", {
			style: {
				width: "24px",
				height: "24px"
			},
			viewBox: "0 0 24 24",
			onMouseover: t[0] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseenter: t[1] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseout: t[2] ||= (...e) => o.hideHighlight && o.hideHighlight(...e)
		}, lG, 32))]), i(L("div", uG, null, 512), [[C, a.highlight]])]),
		B(" btn ")
	]))])], 2);
}, pW.__file = "src/components/chrome/chrome.vue", pW.install = yH, dt(dn);
var dG = class {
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
}, fG = new dG(182, 70, 157, D("Purple")), pG = new dG(221, 203, 85, D("Gold")), mG = new dG(0, 130, 201, D("Nextcloud blue")), hG = new dG(0, 0, 0, D("Black")), gG = new dG(255, 255, 255, D("White")), _G = [
	fG,
	new dG(191, 103, 139, D("Rosy brown")),
	new dG(201, 136, 121, D("Feldspar")),
	new dG(211, 169, 103, D("Whiskey")),
	pG,
	new dG(165, 184, 114, D("Olivine")),
	new dG(110, 166, 143, D("Acapulco")),
	new dG(55, 148, 172, D("Boston Blue")),
	mG,
	new dG(45, 115, 190, D("Mariner")),
	new dG(91, 100, 179, D("Blue Violet")),
	new dG(136, 85, 168, D("Deluge"))
];
// node_modules/@nextcloud/vue/dist/chunks/NcColorPicker.mjs
dt(e);
var vG = ["aria-label"], yG = {
	key: 0,
	class: "color-picker__simple"
}, bG = [
	"aria-label",
	"name",
	"checked",
	"onClick"
], xG = ["title"], SG = [
	"aria-label",
	"name",
	"checked"
], CG = {
	key: 0,
	class: "color-picker__navigation"
}, wG = /* @__PURE__ */ Ct(/* @__PURE__ */ G({
	__name: "NcColorPicker",
	props: /* @__PURE__ */ tr({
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
	emits: /* @__PURE__ */ tr(["submit", "closed"], ["update:modelValue", "update:open"]),
	setup(e, { emit: n }) {
		let r = ue(e, "modelValue"), i = ue(e, "open"), a = e, o = n, s = /^#([a-f0-9]{3}|[a-f0-9]{6})$/i, c = h(), u = M(!1), d = t(() => {
			let e = a.palette;
			for (let t of e) if (typeof t == "string" && !t.match(s) || typeof t == "object" && !t.color?.match(s)) {
				mn.error("[NcColorPicker] Invalid palette passed", { color: t }), e = [];
				break;
			}
			return e.length === 0 && (e = a.clearable ? [
				..._G,
				hG,
				gG
			] : [..._G]), e.map((e) => ({
				color: typeof e == "object" ? e.color : e,
				name: typeof e == "object" && e.name ? e.name : D("A color with a HEX value {hex}", { hex: typeof e == "string" ? e : e.color })
			}));
		});
		function f(e) {
			e = typeof e == "string" ? e : e.color, a.clearable && r.value === e ? r.value = void 0 : r.value = e;
		}
		function p(e) {
			r.value = e.hex;
		}
		function m(e) {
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
		return (t, n) => (O(), q(W(l), {
			shown: i.value,
			"onUpdate:shown": n[3] ||= (e) => i.value = e,
			container: e.container,
			popupRole: "dialog",
			onApplyHide: n[4] ||= (e) => o("closed")
		}, {
			trigger: X((e) => [Te(t.$slots, "default", gt(_n(e)), void 0, !0)]),
			default: X((t) => [L("div", {
				role: "dialog",
				class: R(["color-picker", {
					"color-picker--advanced-fields": u.value && e.advancedFields,
					"color-picker--clearable": e.clearable
				}]),
				"aria-modal": "true",
				"aria-label": W(D)("Color picker")
			}, [V(x, {
				name: "slide",
				mode: "out-in"
			}, {
				default: X(() => [u.value ? (O(), q(W(pW), {
					key: 1,
					class: "color-picker__advanced",
					disableAlpha: "",
					disableFields: !e.advancedFields,
					modelValue: r.value ?? "#000000",
					"onUpdate:modelValue": p
				}, null, 8, ["disableFields", "modelValue"])) : (O(), U("div", yG, [(O(!0), U(P, null, Y(d.value, ({ color: e, name: t }, n) => (O(), U("label", {
					key: n,
					class: R(["color-picker__simple-color-circle", { "color-picker__simple-color-circle--active": e === r.value }]),
					style: Tn({
						backgroundColor: e,
						color: function(e) {
							return function(e) {
								let [t, n, r] = m(e);
								return (.2126 * t + .7152 * n + .0722 * r) / 255;
							}(e) > .5 ? hG.color : gG.color;
						}(e)
					})
				}, [e === r.value ? (O(), q(W(vn), {
					key: 0,
					path: W(et)
				}, null, 8, ["path"])) : B("", !0), L("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": t,
					name: `color-picker-${W(c)}`,
					checked: e === r.value,
					onClick: (t) => f(e)
				}, null, 8, bG)], 6))), 128)), e.clearable ? (O(), U("label", {
					key: 0,
					class: "color-picker__clear",
					title: W(D)("No color")
				}, [V(W(vn), {
					size: r.value ? 28 : 34,
					path: W(_)
				}, null, 8, ["size", "path"]), L("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": W(D)("No color"),
					name: `color-picker-${W(c)}`,
					checked: !r.value,
					onClick: n[0] ||= (e) => r.value = void 0
				}, null, 8, SG)], 8, xG)) : B("", !0)]))]),
				_: 1
			}), e.paletteOnly ? B("", !0) : (O(), U("div", CG, [u.value ? (O(), q(W(J), {
				key: 0,
				"aria-label": W(D)("Back"),
				title: W(D)("Back"),
				variant: "tertiary",
				onClick: n[1] ||= (e) => u.value = !1
			}, {
				icon: X(() => [V(W(vn), {
					directional: "",
					path: W(nt)
				}, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])) : (O(), q(W(J), {
				key: 1,
				"aria-label": W(D)("More options"),
				title: W(D)("More options"),
				variant: "tertiary",
				onClick: n[2] ||= (e) => u.value = !0
			}, {
				icon: X(() => [V(W(vn), { path: W(rr) }, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])), V(W(J), {
				variant: "primary",
				onClick: (e) => function(e) {
					o("submit", r.value), e(), u.value = !1;
				}(t.hide)
			}, {
				default: X(() => [F(K(W(D)("Choose")), 1)]),
				_: 1
			}, 8, ["onClick"])]))], 10, vG)]),
			_: 3
		}, 8, ["shown", "container"]));
	}
}), [["__scopeId", "data-v-fab7cffe"]]);
// src/utils/infoFields.ts
function TG(e, t, n) {
	let r = e.filter((e) => e !== t);
	return n ? r : [...r, t];
}
// node_modules/vue-material-design-icons/OfficeBuilding.vue
var EG = {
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
}, eK = ["aria-hidden", "aria-label"], tK = [
	"fill",
	"width",
	"height"
], nK = { key: 0 }, rK = /*#__PURE__*/ Z(EG, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon office-building-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", nK, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M5,3V21H11V17.5H13V21H19V3H5M7,5H9V7H7V5M11,5H13V7H11V5M15,5H17V7H15V5M7,9H9V11H7V9M11,9H13V11H11V9M15,9H17V11H15V9M7,13H9V15H7V13M11,13H13V15H11V13M15,13H17V15H15V13M7,17H9V19H7V17M15,17H17V19H15V17Z" }, null, -1)], 8, tK))], 16, eK);
}]]), iK = {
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
}, aK = ["aria-hidden", "aria-label"], oK = [
	"fill",
	"width",
	"height"
], sK = { key: 0 }, cK = /*#__PURE__*/ Z(iK, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon bank-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", sK, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M11.5,1L2,6V8H21V6M16,10V17H19V10M2,22H21V19H2M10,10V17H13V10M4,10V17H7V10H4Z" }, null, -1)], 8, oK))], 16, aK);
}]]), lK = {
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
}, uK = ["aria-hidden", "aria-label"], dK = [
	"fill",
	"width",
	"height"
], fK = { key: 0 }, pK = /*#__PURE__*/ Z(lK, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon palette-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", fK, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z" }, null, -1)], 8, dK))], 16, uK);
}]]), mK = {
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
}, hK = ["aria-hidden", "aria-label"], gK = [
	"fill",
	"width",
	"height"
], _K = { key: 0 }, vK = /*#__PURE__*/ Z(mK, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-sign-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", _K, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M19.7 12.9L14 18.6H11.7V16.3L17.4 10.6L19.7 12.9M23.1 12.1C23.1 12.4 22.8 12.7 22.5 13L20 15.5L19.1 14.6L21.7 12L21.1 11.4L20.4 12.1L18.1 9.8L20.3 7.7C20.5 7.5 20.9 7.5 21.2 7.7L22.6 9.1C22.8 9.3 22.8 9.7 22.6 10C22.4 10.2 22.2 10.4 22.2 10.6C22.2 10.8 22.4 11 22.6 11.2C22.9 11.5 23.2 11.8 23.1 12.1M3 20V4H10V9H15V10.5L17 8.5V8L11 2H3C1.9 2 1 2.9 1 4V20C1 21.1 1.9 22 3 22H15C16.1 22 17 21.1 17 20H3M11 17.1C10.8 17.1 10.6 17.2 10.5 17.2L10 15H8.5L6.4 16.7L7 14H5.5L4.5 19H6L8.9 16.4L9.5 18.7H10.5L11 18.6V17.1Z" }, null, -1)], 8, gK))], 16, hK);
}]]), yK = {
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
}, bK = ["aria-hidden", "aria-label"], xK = [
	"fill",
	"width",
	"height"
], SK = { key: 0 }, CK = /*#__PURE__*/ Z(yK, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon text-box-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", SK, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z" }, null, -1)], 8, xK))], 16, bK);
}]]), wK = {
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
}, TK = ["aria-hidden", "aria-label"], EK = [
	"fill",
	"width",
	"height"
], eq = { key: 0 }, tq = /*#__PURE__*/ Z(wK, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon percent-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", eq, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M18.5,3.5L3.5,18.5L5.5,20.5L20.5,5.5M7,4A3,3 0 0,0 4,7A3,3 0 0,0 7,10A3,3 0 0,0 10,7A3,3 0 0,0 7,4M17,14A3,3 0 0,0 14,17A3,3 0 0,0 17,20A3,3 0 0,0 20,17A3,3 0 0,0 17,14Z" }, null, -1)], 8, EK))], 16, TK);
}]]), nq = {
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
}, rq = ["aria-hidden", "aria-label"], iq = [
	"fill",
	"width",
	"height"
], aq = { key: 0 }, oq = /*#__PURE__*/ Z(nq, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon credit-card-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", aq, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M20,8H4V6H20M20,18H4V12H20M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, iq))], 16, rq);
}]]), sq = {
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
}, cq = ["aria-hidden", "aria-label"], lq = [
	"fill",
	"width",
	"height"
], uq = { key: 0 }, dq = /*#__PURE__*/ Z(sq, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon email-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", uq, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M22 6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6M20 6L12 11L4 6H20M20 18H4V8L12 13L20 8V18Z" }, null, -1)], 8, lq))], 16, cq);
}]]), fq = {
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
}, pq = ["aria-hidden", "aria-label"], mq = [
	"fill",
	"width",
	"height"
], hq = { key: 0 }, gq = /*#__PURE__*/ Z(fq, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon server-network-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", hq, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z" }, null, -1)], 8, mq))], 16, pq);
}]]), _q = {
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
}, vq = ["aria-hidden", "aria-label"], yq = [
	"fill",
	"width",
	"height"
], bq = { key: 0 }, xq = /*#__PURE__*/ Z(_q, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon email-sync-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", bq, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M3 4C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H13.5A6.5 6.5 0 0 1 13 18H3V8L11 13L19 8V11A6.5 6.5 0 0 1 19.5 11A6.5 6.5 0 0 1 21 11.18V6C21 4.9 20.1 4 19 4H3M3 6H19L11 11L3 6M19 12L16.75 14.25L19 16.5V15C20.38 15 21.5 16.12 21.5 17.5C21.5 17.9 21.41 18.28 21.24 18.62L22.33 19.71C22.75 19.08 23 18.32 23 17.5C23 15.29 21.21 13.5 19 13.5V12M15.67 15.29C15.25 15.92 15 16.68 15 17.5C15 19.71 16.79 21.5 19 21.5V23L21.25 20.75L19 18.5V20C17.62 20 16.5 18.88 16.5 17.5C16.5 17.1 16.59 16.72 16.76 16.38L15.67 15.29Z" }, null, -1)], 8, yq))], 16, vq);
}]]), Sq = {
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
}, Cq = ["aria-hidden", "aria-label"], wq = [
	"fill",
	"width",
	"height"
], Tq = { key: 0 }, Eq = /*#__PURE__*/ Z(Sq, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon folder-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", Tq, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M20,18H4V8H20M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z" }, null, -1)], 8, wq))], 16, Cq);
}]]), eJ = {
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
}, tJ = ["aria-hidden", "aria-label"], nJ = [
	"fill",
	"width",
	"height"
], rJ = { key: 0 }, iJ = /*#__PURE__*/ Z(eJ, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon shield-account-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", rJ, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,3.18L19,6.3V11.22C19,12.92 18.5,14.65 17.65,16.17C16,14.94 13.26,14.5 12,14.5C10.74,14.5 8,14.94 6.35,16.17C5.5,14.65 5,12.92 5,11.22V6.3L12,3.18M12,6A3.5,3.5 0 0,0 8.5,9.5A3.5,3.5 0 0,0 12,13A3.5,3.5 0 0,0 15.5,9.5A3.5,3.5 0 0,0 12,6M12,8A1.5,1.5 0 0,1 13.5,9.5A1.5,1.5 0 0,1 12,11A1.5,1.5 0 0,1 10.5,9.5A1.5,1.5 0 0,1 12,8M12,16.5C13.57,16.5 15.64,17.11 16.53,17.84C15.29,19.38 13.7,20.55 12,21C10.3,20.55 8.71,19.38 7.47,17.84C8.37,17.11 10.43,16.5 12,16.5Z" }, null, -1)], 8, nJ))], 16, tJ);
}]]), aJ = {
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
}, oJ = ["aria-hidden", "aria-label"], sJ = [
	"fill",
	"width",
	"height"
], cJ = { key: 0 }, lJ = /*#__PURE__*/ Z(aJ, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon key-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", cJ, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M21 18H15V15H13.3C12.2 17.4 9.7 19 7 19C3.1 19 0 15.9 0 12S3.1 5 7 5C9.7 5 12.2 6.6 13.3 9H24V15H21V18M17 16H19V13H22V11H11.9L11.7 10.3C11 8.3 9.1 7 7 7C4.2 7 2 9.2 2 12S4.2 17 7 17C9.1 17 11 15.7 11.7 13.7L11.9 13H17V16M7 15C5.3 15 4 13.7 4 12S5.3 9 7 9 10 10.3 10 12 8.7 15 7 15M7 11C6.4 11 6 11.4 6 12S6.4 13 7 13 8 12.6 8 12 7.6 11 7 11Z" }, null, -1)], 8, sJ))], 16, oJ);
}]]), uJ = {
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
}, dJ = ["aria-hidden", "aria-label"], fJ = [
	"fill",
	"width",
	"height"
], pJ = { key: 0 }, mJ = /*#__PURE__*/ Z(uJ, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon robot-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", pJ, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2M7.5,13A2.5,2.5 0 0,0 5,15.5A2.5,2.5 0 0,0 7.5,18A2.5,2.5 0 0,0 10,15.5A2.5,2.5 0 0,0 7.5,13M16.5,13A2.5,2.5 0 0,0 14,15.5A2.5,2.5 0 0,0 16.5,18A2.5,2.5 0 0,0 19,15.5A2.5,2.5 0 0,0 16.5,13Z" }, null, -1)], 8, fJ))], 16, dJ);
}]]), hJ = {
	name: "DomainIcon",
	emits: ["click"],
	props: {
		title: { type: String },
		fillColor: {
			type: String,
			default: "currentColor"
		},
		size: {
			type: Number,
			default: 24
		}
	}
}, gJ = ["aria-hidden", "aria-label"], _J = [
	"fill",
	"width",
	"height"
], vJ = { key: 0 }, yJ = /*#__PURE__*/ Z(hJ, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon domain-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", vJ, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M18,15H16V17H18M18,11H16V13H18M20,19H12V17H14V15H12V13H14V11H12V9H20M10,7H8V5H10M10,11H8V9H10M10,15H8V13H10M10,19H8V17H10M6,7H4V5H6M6,11H4V9H6M6,15H4V13H6M6,19H4V17H6M12,7V3H2V21H22V7H12Z" }, null, -1)], 8, _J))], 16, gJ);
}]]), bJ = { class: "rw-muted" }, xJ = { class: "rw-companies" }, SJ = { class: "rw-companies__actions" }, CJ = { class: "rw-field rw-companies__name" }, wJ = ["onKeydown"], TJ = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "CompaniesSection",
	emits: ["edit"],
	setup(e, { emit: t }) {
		let n = t, r = a("rechnungswerk", "companiesEnabled", !1) === !0, o = M(!1), s = M(""), c = M(""), l = M(""), u = M(!1), d = M(null), f = (e) => e.message ?? S("rechnungswerk", "Speichern fehlgeschlagen");
		function p(e) {
			n("edit", e.id);
		}
		function m() {
			s.value = "", c.value = "", o.value = !0;
		}
		async function h() {
			if (!u.value) {
				u.value = !0, c.value = "";
				try {
					let e = await _m(s.value);
					await dm(), o.value = !1, p(e);
				} catch (e) {
					c.value = f(e);
				} finally {
					u.value = !1;
				}
			}
		}
		async function g(e, t) {
			if (!u.value) {
				u.value = !0, l.value = "", d.value = null;
				try {
					await vm(e.id, t), await dm();
				} catch (e) {
					l.value = f(e);
				} finally {
					u.value = !1;
				}
			}
		}
		return (e, t) => (O(), U("div", null, [
			L("p", bJ, K(W(S)("rechnungswerk", "Jede Firma hat eigene Daten, Rechnungsnummern, DATEV-Adresse und ein eigenes Mailkonto. Kunden, Produkte und Textbausteine gelten für alle Firmen gemeinsam.")), 1),
			l.value ? (O(), q(W(Q), {
				key: 0,
				type: "error",
				text: l.value
			}, null, 8, ["text"])) : B("", !0),
			L("ul", xJ, [(O(!0), U(P, null, Y(W(im), (e) => (O(), U("li", {
				key: e.id,
				class: "rw-companies__row"
			}, [V(tT, {
				company: e,
				detail: e.archived ? W(S)("rechnungswerk", "Archiviert") : e.first ? W(S)("rechnungswerk", "Erste Firma") : void 0
			}, null, 8, ["company", "detail"]), L("div", SJ, [V(W(J), {
				"aria-label": W(S)("rechnungswerk", "{name} bearbeiten", { name: e.name }, void 0, { escape: !1 }),
				onClick: (t) => p(e)
			}, {
				default: X(() => [F(K(W(S)("rechnungswerk", "Bearbeiten")), 1)]),
				_: 1
			}, 8, ["aria-label", "onClick"]), e.first ? B("", !0) : (O(), q(W(J), {
				key: 0,
				variant: "tertiary",
				disabled: u.value,
				onClick: (t) => e.archived ? g(e, !1) : d.value = e
			}, {
				default: X(() => [F(K(e.archived ? W(S)("rechnungswerk", "Wieder öffnen") : W(S)("rechnungswerk", "Archivieren")), 1)]),
				_: 2
			}, 1032, ["disabled", "onClick"]))])]))), 128))]),
			W(r) ? (O(), q(W(J), {
				key: 1,
				variant: "primary",
				onClick: m
			}, {
				icon: X(() => [V(vv, { size: 20 })]),
				default: X(() => [F(" " + K(W(S)("rechnungswerk", "Firma hinzufügen")), 1)]),
				_: 1
			})) : (O(), q(W(Q), {
				key: 2,
				type: "info",
				text: W(S)("rechnungswerk", "Weitere Firmen gehören zu WerkPlus. Die erste Firma bleibt kostenlos.")
			}, {
				actions: X(() => [V(w_)]),
				_: 1
			}, 8, ["text"])),
			V(th, {
				open: o.value,
				name: W(S)("rechnungswerk", "Firma hinzufügen"),
				message: W(S)("rechnungswerk", "Bankverbindung, DATEV-Adresse und Mailkonto werden nicht von einer anderen Firma übernommen. Du trägst sie danach ein."),
				confirmLabel: W(S)("rechnungswerk", "Anlegen"),
				onClose: t[1] ||= (e) => o.value = !1,
				onConfirm: h
			}, {
				default: X(() => [L("label", CJ, [L("span", null, K(W(S)("rechnungswerk", "Firmenname")), 1), i(L("input", {
					"onUpdate:modelValue": t[0] ||= (e) => s.value = e,
					class: "rw-input",
					type: "text",
					maxlength: "255",
					"data-test": "company-name",
					onKeydown: ut(j(h, ["prevent"]), ["enter"])
				}, null, 40, wJ), [[H, s.value]])]), c.value ? (O(), q(W(Q), {
					key: 0,
					type: "error",
					text: c.value
				}, null, 8, ["text"])) : B("", !0)]),
				_: 1
			}, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			V(th, {
				open: d.value !== null,
				name: W(S)("rechnungswerk", "Firma archivieren"),
				message: W(S)("rechnungswerk", "Alle Belege bleiben lesbar. Neue Belege lassen sich für diese Firma nicht mehr anlegen. Du kannst sie jederzeit wieder öffnen."),
				confirmLabel: W(S)("rechnungswerk", "Archivieren"),
				onClose: t[2] ||= (e) => d.value = null,
				onConfirm: t[3] ||= (e) => d.value && g(d.value, !0)
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-67becb54"]]), EJ = () => Cp("/api-keys"), eY = (e, t, n = null) => wp("/api-keys", { data: {
	name: e,
	scopes: t,
	rateLimit: n
} }), tY = (e) => em(`/api-keys/${e}`), nY = { class: "rw-api-keys" }, rY = { class: "rw-hint" }, iY = { class: "rw-api-keys__plaintext" }, aY = {
	key: 2,
	class: "rw-api-keys__wrap"
}, oY = { class: "rw-api-keys__table" }, sY = { class: "rw-api-keys__actions-head" }, cY = {
	key: 3,
	class: "rw-hint"
}, lY = { class: "rw-api-keys__modal" }, uY = { class: "field" }, dY = ["placeholder"], fY = { class: "rw-hint" }, pY = { class: "field" }, mY = ["value"], hY = { class: "field" }, gY = ["placeholder"], _Y = { class: "rw-api-keys__actions" }, vY = 1e4, yY = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "ApiKeysSection",
	setup(e) {
		let n = function() {
			let e = a("rechnungswerk", "apiKeyScopes", []);
			return Array.isArray(e) ? e.filter((e) => typeof e == "string") : [];
		}(), r = {
			"invoices:create": S("rechnungswerk", "Rechnungen anlegen"),
			"invoices:commit": S("rechnungswerk", "Festschreiben"),
			"invoices:send": S("rechnungswerk", "Versenden"),
			"invoices:pay": S("rechnungswerk", "Als bezahlt markieren"),
			"invoices:cancel": S("rechnungswerk", "Stornieren"),
			"invoices:read": S("rechnungswerk", "Rechnungen lesen"),
			"invoices:pdf": S("rechnungswerk", "PDF abrufen"),
			"invoices:delete": S("rechnungswerk", "Eigene Entwürfe löschen"),
			"mandates:create": S("rechnungswerk", "Mandate anlegen"),
			"mandates:read": S("rechnungswerk", "Alle Mandate lesen"),
			"mandates:revoke": S("rechnungswerk", "Selbst angelegte Mandate widerrufen"),
			"recurring:read": S("rechnungswerk", "Serienrechnungen lesen"),
			"recurring:write": S("rechnungswerk", "Serienrechnungen verwalten")
		}, o = M([]), s = M(!1), c = M(""), l = M([]), u = M(""), d = M(!1), f = M(""), p = M(""), m = M(!1), h = M(""), g = M(!1), _ = M(null), v = M(null), b = t(() => c.value.trim() !== "" && l.value.length > 0);
		function ee(e) {
			return r[e] ?? e;
		}
		async function x() {
			try {
				o.value = await EJ(), f.value = "";
			} catch (e) {
				f.value = e.message ?? S("rechnungswerk", "API-Schlüssel konnten nicht geladen werden.");
			}
		}
		async function te() {
			d.value = !0, p.value = "", m.value = !1;
			try {
				let e = u.value === "" ? null : Number(u.value), t = await eY(c.value.trim(), [...l.value], e);
				h.value = t.plaintext, g.value = !1, s.value = !1, c.value = "", l.value = [], u.value = "", await x();
			} catch (e) {
				let { message: t, werkplusLimit: n } = e;
				p.value = t ?? S("rechnungswerk", "Anlegen fehlgeschlagen."), m.value = n === !0;
			} finally {
				d.value = !1;
			}
		}
		async function ne() {
			let e = _.value;
			if (_.value = null, e !== null) {
				d.value = !0;
				try {
					await tY(e), await x();
				} catch (e) {
					f.value = e.message ?? S("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					d.value = !1;
				}
			}
		}
		async function re() {
			try {
				await navigator.clipboard.writeText(h.value);
			} catch {}
			g.value = !0;
		}
		return vt(x), (e, t) => (O(), U("div", nY, [
			L("p", rY, K(W(S)("rechnungswerk", "Ein API-Schlüssel erlaubt anderen Programmen Zugriff auf diese RechnungsWerk-Instanz, ohne eine Anmeldung. Der Schlüssel wird nur einmalig angezeigt.")), 1),
			f.value ? (O(), q(W(Q), {
				key: 0,
				type: "error",
				text: f.value
			}, null, 8, ["text"])) : B("", !0),
			h.value ? (O(), q(W(Q), {
				key: 1,
				type: "success"
			}, {
				default: X(() => [
					L("p", null, K(W(S)("rechnungswerk", "Das ist dein neuer API-Schlüssel:")), 1),
					L("p", null, [L("code", iY, K(h.value), 1)]),
					L("p", null, K(W(S)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er wird nie wieder angezeigt.")), 1),
					V(W(J), { onClick: re }, {
						default: X(() => [F(K(g.value ? W(S)("rechnungswerk", "Kopiert") : W(S)("rechnungswerk", "Kopieren")), 1)]),
						_: 1
					})
				]),
				_: 1
			})) : B("", !0),
			o.value.length > 0 ? (O(), U("div", aY, [L("table", oY, [L("thead", null, [L("tr", null, [
				L("th", null, K(W(S)("rechnungswerk", "Name")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Schlüssel")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Rechte")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Anfragen pro Minute")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Zuletzt verwendet")), 1),
				L("th", null, [L("span", sY, K(W(S)("rechnungswerk", "Aktionen")), 1)])
			])]), L("tbody", null, [(O(!0), U(P, null, Y(o.value, (e) => (O(), U("tr", {
				key: e.id,
				class: R({ "rw-api-keys__row--revoked": e.revokedAt !== null })
			}, [
				L("td", null, K(e.name), 1),
				L("td", null, [L("code", null, K(e.keyPrefix) + "…", 1)]),
				L("td", null, K(e.scopes.map(ee).join(", ")), 1),
				L("td", null, K(e.rateLimit ?? W(S)("rechnungswerk", "Standard (60)")), 1),
				L("td", null, [e.revokedAt === null ? e.lastUsedAt ? (O(), U(P, { key: 1 }, [F(K(function(e) {
					return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString();
				}(e.lastUsedAt)), 1)], 64)) : (O(), U(P, { key: 2 }, [F(K(W(S)("rechnungswerk", "nie")), 1)], 64)) : (O(), U(P, { key: 0 }, [F(K(W(S)("rechnungswerk", "Widerrufen")), 1)], 64))]),
				L("td", null, [e.revokedAt === null ? (O(), q(W(J), {
					key: 0,
					variant: "tertiary",
					disabled: d.value,
					onClick: (t) => _.value = e.id
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])) : B("", !0)])
			], 2))), 128))])])])) : (O(), U("p", cY, K(W(S)("rechnungswerk", "Noch kein API-Schlüssel angelegt.")), 1)),
			V(W(J), {
				variant: "primary",
				disabled: d.value,
				onClick: t[0] ||= (e) => s.value = !0
			}, {
				default: X(() => [F(K(W(S)("rechnungswerk", "API-Schlüssel anlegen")), 1)]),
				_: 1
			}, 8, ["disabled"]),
			s.value ? (O(), q(W(dr), {
				key: 4,
				name: W(S)("rechnungswerk", "API-Schlüssel anlegen"),
				onClose: t[5] ||= (e) => s.value = !1
			}, {
				default: X(() => [L("div", lY, [
					L("h3", null, K(W(S)("rechnungswerk", "API-Schlüssel anlegen")), 1),
					L("label", uY, [
						L("span", null, K(W(S)("rechnungswerk", "Name")), 1),
						i(L("input", {
							ref_key: "nameInput",
							ref: v,
							"onUpdate:modelValue": t[1] ||= (e) => c.value = e,
							class: "input",
							type: "text",
							maxlength: "64",
							placeholder: W(S)("rechnungswerk", "z. B. WerkPlus")
						}, null, 8, dY), [[H, c.value]]),
						L("span", fY, K(W(S)("rechnungswerk", "Der Name ist im Protokoll für alle App-Nutzer sichtbar.")), 1)
					]),
					L("div", pY, [L("span", null, K(W(S)("rechnungswerk", "Rechte")), 1), (O(!0), U(P, null, Y(W(n), (e) => (O(), U("label", {
						key: e,
						class: "rw-api-keys__scope"
					}, [i(L("input", {
						"onUpdate:modelValue": t[2] ||= (e) => l.value = e,
						type: "checkbox",
						value: e
					}, null, 8, mY), [[y, l.value]]), F(" " + K(ee(e)), 1)]))), 128))]),
					L("label", hY, [L("span", null, K(W(S)("rechnungswerk", "Anfragen pro Minute")), 1), i(L("input", {
						"onUpdate:modelValue": t[3] ||= (e) => u.value = e,
						class: "input",
						type: "number",
						min: "1",
						max: vY,
						placeholder: W(S)("rechnungswerk", "Standard: 60")
					}, null, 8, gY), [[H, u.value]])]),
					p.value ? (O(), q(W(Q), {
						key: 0,
						type: "error"
					}, {
						default: X(() => [L("p", null, K(p.value), 1), m.value ? (O(), q(w_, { key: 0 })) : B("", !0)]),
						_: 1
					})) : B("", !0),
					L("div", _Y, [V(W(J), { onClick: t[4] ||= (e) => s.value = !1 }, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Abbrechen")), 1)]),
						_: 1
					}), V(W(J), {
						variant: "primary",
						disabled: d.value || !b.value,
						onClick: te
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Anlegen")), 1)]),
						_: 1
					}, 8, ["disabled"])])
				])]),
				_: 1
			}, 8, ["name"])) : B("", !0),
			V(th, {
				open: _.value !== null,
				name: W(S)("rechnungswerk", "API-Schlüssel widerrufen"),
				message: W(S)("rechnungswerk", "Programme mit diesem Schlüssel verlieren sofort den Zugang. Widerrufen lässt sich ein Schlüssel nicht rückgängig machen. Fortfahren?"),
				confirmLabel: W(S)("rechnungswerk", "Widerrufen"),
				onClose: t[6] ||= (e) => _.value = null,
				onConfirm: ne
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-6e12905f"]]), bY = xe("/apps/rechnungswerk/api/v1/settings/mcp"), xY = {
	async get() {
		return (await gr.get(bY)).data;
	},
	async setSwitchedOn(e) {
		return (await gr.put(bY, { switchedOn: e })).data;
	},
	async setKeyDays(e) {
		return (await gr.put(bY, { keyDays: e })).data;
	},
	async blockAccess(e) {
		return (await gr.post(`${bY}/accesses/${e}/block`)).data;
	},
	async unblockAccess(e) {
		return (await gr.post(`${bY}/accesses/${e}/unblock`)).data;
	}
}, SY = { class: "mcp" }, CY = { class: "mcp__hint" }, wY = { class: "mcp__hint mcp__hint--small" }, TY = {
	class: "mcp__link",
	href: "https://github.com/cpcMomentum/rechnungswerk/blob/main/docs/mcp.md",
	target: "_blank",
	rel: "noopener noreferrer"
}, EY = { class: "mcp__subheading" }, eX = { class: "mcp__row" }, tX = { class: "mcp__hint mcp__hint--small" }, nX = { class: "mcp__subheading" }, rX = {
	key: 5,
	class: "mcp__hint"
}, iX = {
	key: 6,
	class: "mcp__scroll"
}, aX = { class: "mcp__table" }, oX = { scope: "col" }, sX = { scope: "col" }, cX = { scope: "col" }, lX = { scope: "col" }, uX = { scope: "col" }, dX = { class: "hidden-visually" }, fX = { scope: "row" }, pX = { class: "mcp__sub" }, mX = {
	key: 0,
	class: "mcp__blocked"
}, hX = { class: "mcp__hint mcp__hint--small" }, gX = { class: "mcp__hint mcp__hint--small" }, _X = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "McpSettings",
	setup(e) {
		let t = M(null), n = M(!1), r = M(""), i = M(!1), a = M(""), o = M(""), s = M("");
		async function c(e) {
			n.value = !0, a.value = "";
			try {
				t.value = await xY.setSwitchedOn(e);
			} catch (e) {
				a.value = l(e);
			} finally {
				n.value = !1;
			}
		}
		function l(e) {
			return e.response?.data?.error ?? S("rechnungswerk", "Die Einstellung konnte nicht gespeichert werden.");
		}
		async function u() {
			s.value = "";
			let e = Number(o.value);
			if (o.value.trim() === "" || !Number.isInteger(e)) s.value = S("rechnungswerk", "Bitte eine ganze Zahl eingeben.");
			else {
				n.value = !0;
				try {
					t.value = await xY.setKeyDays(e), o.value = String(t.value.keyDays);
				} catch (e) {
					s.value = l(e);
				} finally {
					n.value = !1;
				}
			}
		}
		function d(e) {
			if (e.via === "key") return e.keyName === null ? S("rechnungswerk", "Schlüssel (gelöscht)") : S("rechnungswerk", "Schlüssel „{name}“", { name: e.keyName });
			let t = e.credential.length > 16 ? `${e.credential.slice(0, 16)}…` : e.credential;
			return S("rechnungswerk", "OAuth-Client {id}", { id: t });
		}
		async function f(e, r) {
			n.value = !0, a.value = "";
			try {
				t.value = r ? await xY.blockAccess(e.id) : await xY.unblockAccess(e.id);
			} catch (e) {
				a.value = l(e);
			} finally {
				n.value = !1;
			}
		}
		return vt(async function() {
			try {
				t.value = await xY.get(), o.value = String(t.value.keyDays);
			} catch (e) {
				e.response?.status === 403 ? i.value = !0 : r.value = S("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}), (e, l) => (O(), U("div", SY, [
			L("p", CY, K(W(S)("rechnungswerk", "Claude kann RechnungsWerk über MCP lesen, Rechnungsentwürfe anlegen, festschreiben, stornieren und versenden, immer mit den Rechten der angemeldeten Person. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			i.value ? (O(), q(W(Q), {
				key: 0,
				type: "info",
				text: W(S)("rechnungswerk", "Diesen Bereich verwalten Nextcloud-Server-Administratoren.")
			}, null, 8, ["text"])) : B("", !0),
			r.value ? (O(), q(W(Q), {
				key: 1,
				type: "error",
				text: r.value
			}, null, 8, ["text"])) : B("", !0),
			t.value ? (O(), U(P, { key: 2 }, [
				t.value.licensed ? B("", !0) : (O(), q(W(Q), {
					key: 0,
					type: "info"
				}, {
					default: X(() => [L("p", null, K(W(S)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von Claude ab, die Einstellungen bleiben gespeichert.")), 1), V(w_)]),
					_: 1
				})),
				V(W(ht), {
					modelValue: t.value.switchedOn,
					disabled: n.value || !t.value.licensed && !t.value.switchedOn,
					type: "switch",
					"onUpdate:modelValue": c
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "MCP-Endpunkt eingeschaltet")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				a.value ? (O(), q(W(Q), {
					key: 1,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : B("", !0),
				t.value.switchedOn && t.value.ready ? (O(), q(W(Q), {
					key: 2,
					type: "success"
				}, {
					default: X(() => [L("p", null, K(W(S)("rechnungswerk", "Der Endpunkt ist eingerichtet. In Claude wird diese Adresse eingetragen:")), 1), L("p", null, [L("code", null, K(t.value.resourceUrl), 1)])]),
					_: 1
				})) : t.value.switchedOn && t.value.problems.length ? (O(), q(W(Q), {
					key: 3,
					type: "warning"
				}, {
					default: X(() => [(O(!0), U(P, null, Y(t.value.problems, (e) => (O(), U("p", {
						key: e,
						class: "mcp__problem"
					}, K(e), 1))), 128))]),
					_: 1
				})) : B("", !0),
				L("p", wY, [F(K(W(S)("rechnungswerk", "Für Schlüssel ist kein occ nötig: Die Endpunkt-URL wird beim Einschalten automatisch gesetzt, und die Nutzer erzeugen ihre Schlüssel selbst in RechnungsWerk unter Einstellungen › KI-Zugriff. Nur die zugelassenen oidc-Clients für claude.ai werden weiterhin per occ eingetragen. Die Schritte stehen in der Anleitung.")) + " ", 1), L("a", TY, K(W(S)("rechnungswerk", "Anleitung öffnen")), 1)]),
				L("h4", EY, K(W(S)("rechnungswerk", "Gültigkeit neuer Schlüssel")), 1),
				s.value ? (O(), q(W(Q), {
					key: 4,
					type: "error",
					text: s.value
				}, null, 8, ["text"])) : B("", !0),
				L("div", eX, [V(W(ln), {
					id: "mcp-key-days",
					modelValue: o.value,
					"onUpdate:modelValue": l[0] ||= (e) => o.value = e,
					class: "mcp__days",
					type: "number",
					min: t.value.minKeyDays,
					max: t.value.maxKeyDays,
					labelOutside: !0,
					label: W(S)("rechnungswerk", "Gültigkeit neuer Schlüssel (Tage)"),
					disabled: n.value
				}, null, 8, [
					"modelValue",
					"min",
					"max",
					"label",
					"disabled"
				]), V(W(J), {
					disabled: n.value || o.value === String(t.value.keyDays),
					onClick: u
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				L("p", tX, K(W(S)("rechnungswerk", "Zwischen {min} und {max} Tagen. Gilt für Schlüssel, die danach erzeugt werden.", {
					min: String(t.value.minKeyDays),
					max: String(t.value.maxKeyDays)
				})), 1),
				L("h4", nX, K(W(S)("rechnungswerk", "Zugänge")), 1),
				t.value.accesses.length === 0 ? (O(), U("p", rX, K(W(S)("rechnungswerk", "Noch keine Verbindungen.")), 1)) : (O(), U("div", iX, [L("table", aX, [L("thead", null, [L("tr", null, [
					L("th", oX, K(W(S)("rechnungswerk", "Person")), 1),
					L("th", sX, K(W(S)("rechnungswerk", "Seit")), 1),
					L("th", cX, K(W(S)("rechnungswerk", "Zuletzt benutzt")), 1),
					L("th", lX, K(W(S)("rechnungswerk", "Status")), 1),
					L("th", uX, [L("span", dX, K(W(S)("rechnungswerk", "Aktionen")), 1)])
				])]), L("tbody", null, [(O(!0), U(P, null, Y(t.value.accesses, (e) => (O(), U("tr", { key: e.id }, [
					L("th", fX, [F(K(e.displayName) + " ", 1), L("span", pX, K(d(e)), 1)]),
					L("td", null, K(W(S_)(e.firstSeen)), 1),
					L("td", null, K(W(S_)(e.lastUsed)), 1),
					L("td", null, [e.blockedAt === null ? (O(), U(P, { key: 1 }, [F(K(W(S)("rechnungswerk", "Aktiv")), 1)], 64)) : (O(), U("span", mX, K(W(S)("rechnungswerk", "Gesperrt")), 1))]),
					L("td", null, [e.blockedAt === null ? (O(), q(W(J), {
						key: 1,
						disabled: n.value,
						onClick: (t) => f(e, !0)
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Person sperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : (O(), q(W(J), {
						key: 0,
						disabled: n.value,
						onClick: (t) => f(e, !1)
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Person entsperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"]))])
				]))), 128))])])])),
				L("p", hX, K(W(S)("rechnungswerk", "Eine Sperre gilt für die ganze Person: für alle ihre Schlüssel und verbundenen Werkzeuge, auch für später angelegte.")), 1),
				L("p", gX, K(W(S)("rechnungswerk", "Alle Zugänge auf einmal sperrst du, indem du den MCP-Endpunkt ausschaltest.")), 1)
			], 64)) : B("", !0)
		]));
	}
}), [["__scopeId", "data-v-0e5dc714"]]), vX = () => Cp("/license"), yX = (e) => Ep("/license", { key: e }), bX = () => wp("/license/trial", {}), xX = () => wp("/license/refresh", {}), SX = () => em("/license"), CX = { class: "rw-werkplus" }, wX = { class: "rw-hint" }, TX = ["href"], EX = { key: 0 }, eZ = { key: 1 }, tZ = ["href"], nZ = {
	key: 6,
	class: "rw-werkplus__facts"
}, rZ = {
	key: 7,
	class: "rw-hint"
}, iZ = {
	key: 8,
	class: "rw-field"
}, aZ = ["placeholder"], oZ = {
	key: 9,
	class: "rw-hint"
}, sZ = { class: "rw-werkplus__actions" }, cZ = { class: "rw-werkplus__privacy" }, lZ = { class: "rw-werkplus__label" }, uZ = { class: "rw-hint" }, dZ = { class: "rw-hint" }, fZ = { class: "rw-hint" }, pZ = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "WerkPlusSettings",
	setup(e) {
		let n = dg(), r = M(null), a = M(""), o = M(!1), s = M(""), c = M(""), l = M(""), u = M(""), d = M(""), f = M(!1), p = M(!1), m = ["TRIAL_ALREADY_USED"], h = t(() => r.value?.canManage === !0 && !r.value.storeTooNew), g = t(() => r.value?.state === "valid" || r.value?.state === "grace"), _ = t(() => r.value?.trial === !0 && g.value), v = t(() => r.value?.trialEnded === !0 || r.value?.trial === !0 && r.value.state === "expired"), y = t(() => r.value?.tier === "werkplus" ? r.value.trial ? S("rechnungswerk", "WerkPlus – Testzeitraum") : "WerkPlus" : S("rechnungswerk", "Frei")), b = t(() => {
			let e = r.value;
			return !e || e.storeTooNew ? "" : e.keySet ? _.value || v.value ? S("rechnungswerk", "Jetzt kaufen") : "" : S("rechnungswerk", "WerkPlus kaufen");
		}), ee = t(() => _.value || v.value), x = t(() => {
			let e = r.value?.licenseValidUntil, t = e ? Math.max(0, Math.ceil((new Date(e).getTime() - Date.now()) / 864e5)) : 0;
			return t === 1 ? S("rechnungswerk", "noch 1 Tag") : S("rechnungswerk", "noch {days} Tage", { days: t });
		}), te = t(() => {
			let e = r.value;
			if (!e) return null;
			if (v.value) return {
				type: "warning",
				text: S("rechnungswerk", "Der Testzeitraum ist beendet. RechnungsWerk arbeitet im freien Umfang weiter, deine Daten bleiben erhalten.")
			};
			switch (e.state) {
				case "valid": return {
					type: "success",
					text: S("rechnungswerk", "WerkPlus ist aktiv.")
				};
				case "grace": return {
					type: "warning",
					text: S("rechnungswerk", "Die Lizenz ist abgelaufen und konnte noch nicht erneuert werden. Die Funktionen bleiben bis {date} erhalten.", { date: e.graceUntil ? ne(e.graceUntil) : "" })
				};
				case "expired": return {
					type: "error",
					text: S("rechnungswerk", "Die Lizenz ist abgelaufen. RechnungsWerk arbeitet im freien Umfang weiter.")
				};
				case "invalid": return {
					type: "error",
					text: S("rechnungswerk", "Der gespeicherte Lizenznachweis ist ungültig. Bitte prüfe die Lizenz erneut.")
				};
				default: return null;
			}
		});
		function ne(e) {
			return new Date(e).toLocaleDateString();
		}
		async function re() {
			try {
				r.value = await vX(), s.value = "";
			} catch (e) {
				s.value = e.message ?? S("rechnungswerk", "Lizenzstatus konnte nicht geladen werden.");
			}
		}
		async function ie(e) {
			o.value = !0, c.value = "", l.value = "", u.value = "";
			try {
				r.value = await e(), a.value = "";
			} catch (e) {
				let { message: t, code: n } = e, r = t ?? S("rechnungswerk", "WerkPlus hat einen Fehler gemeldet. Bitte versuche es später erneut.");
				n && m.includes(n) ? u.value = r : (c.value = r, l.value = n ?? ""), await re();
			} finally {
				o.value = !1;
			}
		}
		function C() {
			return d.value = "", ie(() => yX(a.value.trim()));
		}
		function w() {
			return p.value = !1, d.value = "", ie(async () => {
				let e = await bX();
				return d.value = e.key, e.status;
			});
		}
		function ae() {
			return ie(xX);
		}
		function oe() {
			return f.value = !1, d.value = "", ie(SX);
		}
		return vt(re), (e, t) => (O(), U("div", CX, [
			L("p", wX, [F(K(W(S)("rechnungswerk", "Mit einem WerkPlus-Schlüssel schaltet RechnungsWerk zusätzliche Funktionen frei. Ohne Schlüssel bleibt alles, wie es ist.")) + " " + K(W(S)("rechnungswerk", "Der Schlüssel gilt für alle Werk-Apps dieser Nextcloud und muss nur in einer davon eingetragen werden.")) + " ", 1), W(n).features ? (O(), U("a", {
				key: 0,
				class: "rw-werkplus__link",
				href: W(n).features,
				target: "_blank",
				rel: "noopener noreferrer"
			}, K(W(S)("rechnungswerk", "Welche Funktionen WerkPlus bietet")), 9, TX)) : B("", !0)]),
			s.value ? (O(), q(W(Q), {
				key: 0,
				type: "error",
				text: s.value
			}, null, 8, ["text"])) : B("", !0),
			r.value ? (O(), U(P, { key: 1 }, [
				r.value.storeTooNew ? (O(), q(W(Q), {
					key: 0,
					type: "warning",
					text: W(S)("rechnungswerk", "Eine andere Werk-App hat die Lizenz in einem neueren Format gespeichert. Bitte aktualisiere RechnungsWerk.")
				}, null, 8, ["text"])) : B("", !0),
				te.value ? (O(), q(W(Q), {
					key: 1,
					type: te.value.type,
					text: te.value.text
				}, null, 8, ["type", "text"])) : B("", !0),
				d.value ? (O(), q(W(Q), {
					key: 2,
					type: "success",
					class: "rw-werkplus__trial-key"
				}, {
					default: X(() => [
						g.value ? (O(), U("p", EX, K(W(S)("rechnungswerk", "Der Testzeitraum läuft. Das ist dein WerkPlus-Schlüssel:")), 1)) : (O(), U("p", eZ, K(W(S)("rechnungswerk", "Der Testzeitraum ist gestartet, die Lizenz konnte aber noch nicht geprüft werden. Mit „Jetzt prüfen“ versuchst du es erneut. Das ist dein WerkPlus-Schlüssel:")), 1)),
						L("p", null, [L("code", null, K(d.value), 1)]),
						L("p", null, K(W(S)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er ist hinterlegt, wird aber nur jetzt vollständig angezeigt.")), 1)
					]),
					_: 1
				})) : B("", !0),
				u.value ? (O(), q(W(Q), {
					key: 3,
					type: "info",
					text: u.value
				}, null, 8, ["text"])) : B("", !0),
				c.value ? (O(), q(W(Q), {
					key: 4,
					type: "error"
				}, {
					default: X(() => [L("p", null, K(c.value), 1), l.value === "TRIAL_UNAVAILABLE" && W(n).trial ? (O(), U("a", {
						key: 0,
						class: "rw-werkplus__link",
						href: W(n).trial,
						target: "_blank",
						rel: "noopener noreferrer"
					}, K(W(S)("rechnungswerk", "Testzeitraum auf werkwolke.de")), 9, tZ)) : B("", !0)]),
					_: 1
				})) : r.value.lastError && !v.value ? (O(), q(W(Q), {
					key: 5,
					type: "warning",
					text: r.value.lastError.message
				}, null, 8, ["text"])) : B("", !0),
				r.value.keySet ? (O(), U("dl", nZ, [
					L("dt", null, K(W(S)("rechnungswerk", "Tarif")), 1),
					L("dd", null, K(y.value), 1),
					_.value && r.value.licenseValidUntil ? (O(), U(P, { key: 0 }, [L("dt", null, K(W(S)("rechnungswerk", "Testzeitraum läuft bis")), 1), L("dd", null, K(ne(r.value.licenseValidUntil)) + " (" + K(x.value) + ")", 1)], 64)) : !r.value.trial && r.value.licenseValidUntil && g.value ? (O(), U(P, { key: 1 }, [function(e) {
						return new Date(e).getTime() <= Date.now();
					}(r.value.licenseValidUntil) ? (O(), U(P, { key: 0 }, [L("dt", null, K(W(S)("rechnungswerk", "Laufzeit")), 1), L("dd", null, K(W(S)("rechnungswerk", "abgelaufen, Karenz bis {date}", { date: r.value.graceUntil ? ne(r.value.graceUntil) : "" })), 1)], 64)) : (O(), U(P, { key: 1 }, [L("dt", null, K(W(S)("rechnungswerk", "Laufzeit bis")), 1), L("dd", null, K(ne(r.value.licenseValidUntil)), 1)], 64))], 64)) : B("", !0),
					r.value.licensedEmployees ? (O(), U(P, { key: 2 }, [L("dt", null, K(W(S)("rechnungswerk", "Lizenzierte Mitarbeitende")), 1), L("dd", null, K(r.value.licensedEmployees), 1)], 64)) : B("", !0),
					L("dt", null, K(W(S)("rechnungswerk", "Letzte erfolgreiche Prüfung")), 1),
					L("dd", null, K(r.value.lastCheckAt ? function(e) {
						return new Date(e).toLocaleString();
					}(r.value.lastCheckAt) : W(S)("rechnungswerk", "noch keine")), 1),
					L("dt", null, K(W(S)("rechnungswerk", "Schlüssel")), 1),
					L("dd", null, K(r.value.keyHint), 1)
				])) : B("", !0),
				!r.value.canManage && !r.value.storeTooNew ? (O(), U("p", rZ, K(W(S)("rechnungswerk", "Den Schlüssel können nur Nextcloud-Admins eintragen oder entfernen, weil er für alle Werk-Apps dieser Nextcloud gilt.")), 1)) : B("", !0),
				h.value ? (O(), U("label", iZ, [L("span", null, K(W(S)("rechnungswerk", "WerkPlus-Schlüssel")), 1), i(L("input", {
					"onUpdate:modelValue": t[0] ||= (e) => a.value = e,
					class: "rw-input",
					type: "text",
					autocomplete: "off",
					spellcheck: "false",
					placeholder: r.value.keySet ? W(S)("rechnungswerk", "gespeichert, leer lassen") : "wp_…"
				}, null, 8, aZ), [[H, a.value]])])) : B("", !0),
				ee.value ? (O(), U("p", oZ, K(W(S)("rechnungswerk", "Mit dem Kauf bekommst du einen eigenen Schlüssel. Trage ihn hier ein, er ersetzt den Testschlüssel.")), 1)) : B("", !0),
				L("div", sZ, [
					h.value ? (O(), q(W(J), {
						key: 0,
						variant: "primary",
						disabled: o.value || !a.value.trim() && !r.value.keySet,
						onClick: C
					}, {
						default: X(() => [F(K(r.value.keySet ? W(S)("rechnungswerk", "Speichern und prüfen") : W(S)("rechnungswerk", "Schlüssel prüfen und speichern")), 1)]),
						_: 1
					}, 8, ["disabled"])) : B("", !0),
					h.value && !r.value.keySet ? (O(), q(W(J), {
						key: 1,
						disabled: o.value,
						onClick: t[1] ||= (e) => p.value = !0
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "30 Tage testen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : B("", !0),
					b.value && W(n).buy ? (O(), q(W(J), {
						key: 2,
						href: W(n).buy,
						target: "_blank"
					}, {
						default: X(() => [F(K(b.value), 1)]),
						_: 1
					}, 8, ["href"])) : B("", !0),
					r.value.keySet && !r.value.storeTooNew ? (O(), q(W(J), {
						key: 3,
						disabled: o.value,
						onClick: ae
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Jetzt prüfen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : B("", !0),
					h.value && r.value.keySet ? (O(), q(W(J), {
						key: 4,
						variant: "tertiary",
						disabled: o.value,
						onClick: t[2] ||= (e) => f.value = !0
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Schlüssel entfernen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : B("", !0)
				]),
				L("div", cZ, [
					L("span", lZ, K(W(S)("rechnungswerk", "Was an WerkPlus übertragen wird")), 1),
					L("p", uZ, K(W(S)("rechnungswerk", "Eine aus dieser Nextcloud abgeleitete Kennung, die Versionen der aktivierten Werk-Apps und, sobald vorhanden, der Schlüssel. Nicht übertragen werden Rechnungen, Kunden oder andere Belegdaten, Personendaten, Nextcloud-Benutzer- oder Datei-IDs.")), 1),
					L("p", dZ, K(W(S)("rechnungswerk", "Die Lizenz wird auf diesem Server geprüft. Ist WerkPlus nicht erreichbar, arbeitet RechnungsWerk normal weiter.")), 1),
					L("p", fZ, [F(K(W(S)("rechnungswerk", "Kennung dieser Nextcloud:")) + " ", 1), L("code", null, K(r.value.instanceUuid), 1)])
				])
			], 64)) : B("", !0),
			V(th, {
				open: p.value,
				name: W(S)("rechnungswerk", "WerkPlus 30 Tage testen"),
				message: W(S)("rechnungswerk", "Der Testzeitraum läuft 30 Tage, braucht keine Zahlungsdaten, gilt für alle Werk-Apps dieser Nextcloud und ist je Nextcloud nur einmal möglich. Jetzt starten?"),
				confirmLabel: W(S)("rechnungswerk", "Testzeitraum starten"),
				onClose: t[3] ||= (e) => p.value = !1,
				onConfirm: w
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			V(th, {
				open: f.value,
				name: W(S)("rechnungswerk", "WerkPlus-Schlüssel entfernen"),
				message: W(S)("rechnungswerk", "Der Schlüssel wird für alle Werk-Apps dieser Nextcloud entfernt, sie arbeiten danach im freien Umfang. Den Schlüssel kannst du jederzeit wieder eintragen. Fortfahren?"),
				confirmLabel: W(S)("rechnungswerk", "Entfernen"),
				onClose: t[4] ||= (e) => f.value = !1,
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
function mZ(e) {
	if (typeof e != "string") return null;
	let t = e.trim().replace(/^#/, "");
	if (t.length === 3 && (t = t.split("").map((e) => e + e).join("")), !/^[0-9a-fA-F]{6}$/.test(t)) return null;
	let n = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, r = parseInt(t, 16);
	return .2126 * n(r >> 16 & 255) + .7152 * n(r >> 8 & 255) + .0722 * n(r & 255);
}
function hZ(e, t) {
	let [n, r] = e > t ? [e, t] : [t, e];
	return (n + .05) / (r + .05);
}
// src/utils/fileName.ts
var gZ = {
	ä: "ae",
	ö: "oe",
	ü: "ue",
	ß: "ss",
	Ä: "Ae",
	Ö: "Oe",
	Ü: "Ue"
};
function _Z(e, t) {
	let n = (e) => String(e).padStart(2, "0"), r = {
		"{nummer}": t.nummer,
		"{YYYY}": String(t.date.getFullYear()),
		"{MM}": n(t.date.getMonth() + 1),
		"{DD}": n(t.date.getDate()),
		"{kunde}": t.kunde.replace(/[äöüßÄÖÜ]/g, (e) => gZ[e] ?? e),
		"{typ}": t.typ
	}, i = e.replace(/\{nummer\}|\{YYYY\}|\{MM\}|\{DD\}|\{kunde\}|\{typ\}/g, (e) => r[e]);
	return ((i = i.replace(/[/\\:*?"<>|]/g, "-").replace(/\s+/g, " ").replace(/^[\s.]+|[\s.]+$/g, "").slice(0, 120)) || "rechnung-1") + ".pdf";
}
// src/utils/settingsAccess.ts
var vZ = ["mcp"], yZ = { class: "rw-view rw-view--narrow" }, bZ = { class: "rw-settings-title" }, xZ = {
	key: 0,
	class: "rw-settingspage"
}, SZ = { class: "rw-settingspage__content" }, CZ = {
	key: 0,
	class: "rw-section",
	"data-test": "settings-company"
}, wZ = { class: "rw-section" }, TZ = { class: "rw-section" }, EZ = { class: "rw-field" }, eQ = { class: "rw-field" }, tQ = { class: "rw-form-row" }, nQ = { class: "rw-field" }, rQ = { class: "rw-field" }, iQ = { class: "rw-form-row" }, aQ = { class: "rw-field" }, oQ = ["placeholder"], sQ = { class: "rw-field" }, cQ = ["placeholder"], lQ = { class: "rw-form-row" }, uQ = { class: "rw-field" }, dQ = ["placeholder"], fQ = { class: "rw-field" }, pQ = ["placeholder"], mQ = { class: "rw-field" }, hQ = ["placeholder"], gQ = { class: "rw-hint" }, _Q = { class: "rw-form-row" }, vQ = { class: "rw-field" }, yQ = { class: "rw-field" }, bQ = { class: "rw-field" }, xQ = { class: "rw-hint" }, SQ = { class: "rw-field" }, CQ = ["value"], wQ = { class: "rw-hint" }, TQ = { class: "rw-section" }, EQ = { class: "rw-field" }, e$ = ["placeholder"], t$ = { class: "rw-hint" }, n$ = { class: "rw-form-row" }, r$ = { class: "rw-field" }, i$ = { class: "rw-field" }, a$ = { class: "rw-field" }, o$ = { class: "rw-hint" }, s$ = { class: "rw-field" }, c$ = ["placeholder"], l$ = { class: "rw-form-row" }, u$ = { class: "rw-field" }, d$ = { class: "rw-field" }, f$ = { class: "rw-hint" }, p$ = { class: "rw-section" }, m$ = { class: "rw-field rw-field--inline" }, h$ = { class: "rw-accent" }, g$ = ["aria-label"], _$ = { class: "rw-field" }, v$ = { class: "rw-accent-preview" }, y$ = { class: "rw-hint" }, b$ = {
	key: 0,
	class: "rw-hint"
}, x$ = { class: "rw-field" }, S$ = { class: "rw-logo" }, C$ = ["src", "alt"], w$ = {
	key: 1,
	class: "rw-logo__empty"
}, T$ = { class: "rw-logo__actions" }, E$ = { class: "rw-hint" }, De = { class: "rw-field" }, Oe = { class: "rw-hint" }, ke = { class: "rw-field" }, Ae = { class: "rw-hint" }, je = { class: "rw-field" }, Me = ["placeholder"], Ne = { class: "rw-hint" }, Pe = { class: "rw-section" }, Fe = { class: "rw-field" }, Ie = { class: "rw-hint" }, Le = { class: "rw-field" }, Re = { class: "rw-hint" }, ze = { class: "rw-field rw-reset-mode" }, Be = { class: "rw-hint" }, Ve = { class: "rw-section" }, He = { class: "rw-field" }, Ue = { class: "rw-hint" }, We = { class: "rw-field rw-reset-mode" }, Ge = { class: "rw-hint" }, Ke = { class: "rw-section" }, qe = { class: "rw-field" }, Je = { class: "rw-hint" }, Ye = { class: "rw-section" }, Xe = {
	key: 0,
	class: "rw-field"
}, Ze = ["placeholder"], Qe = { class: "rw-hint" }, $e = {
	key: 1,
	class: "rw-field tax-rate-field"
}, Dt = ["value"], Ot = { class: "rw-field" }, kt = ["onUpdate:modelValue", "aria-label"], At = ["onUpdate:modelValue", "placeholder"], jt = { class: "rw-hint" }, Mt = { class: "rw-field" }, Nt = ["placeholder"], Pt = { class: "rw-section" }, Ft = { class: "rw-field rw-field--narrow" }, It = { class: "rw-hint" }, Lt = { class: "rw-section" }, Rt = { class: "rw-field" }, zt = { class: "rw-hint" }, Bt = { class: "rw-form-row" }, Vt = { class: "rw-field" }, Ht = { class: "rw-field" }, Ut = { class: "rw-section" }, Wt = { class: "rw-field" }, Gt = { class: "rw-archive-folder" }, Kt = {
	key: 0,
	class: "rw-archive-folder__path"
}, qt = {
	key: 1,
	class: "rw-archive-folder__empty"
}, Jt = { class: "rw-field" }, Yt = ["placeholder"], Xt = { class: "rw-hint" }, Zt = { class: "rw-section" }, Qt = { class: "rw-hint" }, $t = { class: "rw-form-row" }, Dn = { class: "rw-field" }, On = { class: "rw-field rw-field--narrow" }, kn = { class: "rw-field rw-field--narrow" }, An = { value: "none" }, jn = { class: "rw-form-row" }, Mn = { class: "rw-field" }, Nn = { class: "rw-field" }, Pn = ["placeholder"], Fn = { class: "smtp-test" }, In = { class: "rw-section" }, Ln = { class: "rw-hint" }, Rn = { class: "rw-form-row" }, zn = { class: "rw-field" }, Bn = { class: "rw-field rw-field--narrow" }, Vn = { class: "rw-field rw-field--narrow" }, Hn = { class: "rw-form-row" }, Un = { class: "rw-field" }, Wn = { class: "rw-field" }, Gn = ["placeholder"], Kn = { class: "rw-section" }, qn = { class: "rw-hint" }, Jn = { class: "rw-section" }, Yn = { class: "rw-hint rw-access-intro" }, Xn = { class: "rw-access-group" }, Zn = { class: "rw-access-label" }, Qn = { class: "rw-hint rw-access-desc" }, $n = { class: "rw-access-group" }, Dr = { class: "rw-access-label" }, Or = { class: "rw-hint rw-access-desc" }, kr = { class: "rw-section" }, Ar = { class: "rw-section" }, jr = {
	key: 1,
	class: "rw-section"
}, Mr = { class: "rw-action-bar" }, Nr = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "SettingsView",
	setup(e) {
		let n = gs(), r = e3(), a = o0(), o = s0(), s = (e) => function(e, t) {
			return !vZ.includes(e) || t?.isNextcloudAdmin === !0;
		}(e, a.info), c = M([]);
		T(() => r.settings, () => {
			if (r.settings === null) return;
			let e = r.taxRateOptions;
			c.value = e.map((e) => ({
				percentInput: function(e) {
					let t = e / 100;
					return Number.isInteger(t) ? String(t) : t.toFixed(1).replace(".", ",");
				}(e.rateBp),
				label: e.label ?? ""
			}));
		}, { immediate: !0 });
		let l = M(null), u = [
			{
				value: "left",
				label: S("rechnungswerk", "Links")
			},
			{
				value: "center",
				label: S("rechnungswerk", "Mittig")
			},
			{
				value: "right",
				label: S("rechnungswerk", "Rechts")
			}
		], d = {
			customerNumber: S("rechnungswerk", "Kundennummer"),
			contactPerson: S("rechnungswerk", "Ansprechpartner"),
			orderNumber: S("rechnungswerk", "Bestellnummer"),
			referenceNumber: S("rechnungswerk", "Referenznummer"),
			buyerReference: S("rechnungswerk", "Leitweg-ID"),
			contractNumber: S("rechnungswerk", "Vertragsnummer"),
			projectReference: S("rechnungswerk", "Projekt"),
			supplierNumber: S("rechnungswerk", "Lieferantennummer")
		}, f = v4.map((e) => ({
			value: e,
			label: d[e]
		})), p = M([]), m = t(() => {
			let e = p.value, t = l.value?.timezone ?? "";
			return t !== "" && !e.includes(t) && (e = [t, ...e]), [{
				id: "",
				label: S("rechnungswerk", "Automatisch")
			}, ...e.map((e) => ({
				id: e,
				label: e
			}))];
		}), h = t({
			get: () => l.value?.timezone ?? "",
			set(e) {
				l.value && (l.value.timezone = e || null);
			}
		}), g = t(() => !!l.value?.vatId?.trim() || !!l.value?.registerNumber?.trim()), _ = t(() => [
			{
				label: S("rechnungswerk", "Firma"),
				items: [
					{
						key: "firmen",
						label: S("rechnungswerk", "Firmen"),
						icon: yJ
					},
					{
						key: "firma",
						label: S("rechnungswerk", "Firma"),
						icon: rK
					},
					{
						key: "bank",
						label: S("rechnungswerk", "Bankverbindung"),
						icon: cK
					},
					{
						key: "branding",
						label: S("rechnungswerk", "Branding"),
						icon: pK
					}
				]
			},
			{
				label: S("rechnungswerk", "Belege"),
				items: [
					{
						key: "rechnungsnummer",
						label: S("rechnungswerk", "Rechnungsnummer"),
						icon: ch
					},
					{
						key: "angebotsnummer",
						label: S("rechnungswerk", "Angebotsnummer"),
						icon: vK
					},
					{
						key: "dateiname",
						label: S("rechnungswerk", "PDF-Dateiname"),
						icon: ed
					},
					{
						key: "texte",
						label: S("rechnungswerk", "Standardtexte"),
						icon: CK
					}
				]
			},
			{
				label: S("rechnungswerk", "Buchhaltung"),
				items: [{
					key: "steuer",
					label: S("rechnungswerk", "Steuer"),
					icon: tq
				}, {
					key: "zahlung",
					label: S("rechnungswerk", "Zahlung"),
					icon: oq
				}]
			},
			{
				label: S("rechnungswerk", "Versand"),
				items: [
					{
						key: "versand",
						label: S("rechnungswerk", "Versand"),
						icon: dq
					},
					{
						key: "smtp",
						label: S("rechnungswerk", "Eigenes SMTP-Konto"),
						icon: gq
					},
					{
						key: "datev",
						label: S("rechnungswerk", "DATEV-Rückmeldung"),
						icon: xq
					}
				]
			},
			{
				label: S("rechnungswerk", "Ablage & Zugriff"),
				items: [{
					key: "ablage",
					label: S("rechnungswerk", "Ablage in Nextcloud"),
					icon: Eq
				}, {
					key: "zugriff",
					label: S("rechnungswerk", "Zugriff & Administration"),
					icon: iJ
				}]
			},
			{
				label: S("rechnungswerk", "Lizenz"),
				items: [
					{
						key: "werkplus",
						label: S("rechnungswerk", "WerkPlus"),
						icon: lJ
					},
					{
						key: "apikeys",
						label: S("rechnungswerk", "API-Schlüssel"),
						icon: mJ
					},
					{
						key: "mcp",
						label: S("rechnungswerk", "KI-Zugriff über MCP"),
						icon: eH
					}
				]
			}
		].map((e) => ({
			...e,
			items: e.items.filter((e) => s(e.key))
		}))), v = _s(), y = M(v.query.section === "firmen" ? "firmen" : "firma");
		T(() => v.query.section, (e) => {
			e === "firmen" && (y.value = "firmen");
		});
		let b = [
			"firmen",
			"zugriff",
			"werkplus",
			"apikeys",
			"mcp"
		];
		function ee(e) {
			y.value = "firma", n.replace({
				name: "settings",
				query: { company: String(e) }
			});
		}
		function x() {
			n.push({ name: "text-snippets" });
		}
		let te = M(null), ne = M(!1), re = M(""), ie = M(null);
		async function w(e) {
			re.value = e, await sn(), ie.value?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}
		let ae = M(!1), se = M(!1), ce = M(!1), le = M(!1), ue = M(!1), de = M(0), fe = M((/* @__PURE__ */ new Date()).getFullYear()), pe = M((/* @__PURE__ */ new Date()).getMonth() + 1), E = M((/* @__PURE__ */ new Date()).getDate()), me = M(null), he = M(0), ge = M(null), D = M(null), _e = t(() => l.value?.accentColor || "#2c3e50"), ve = t(() => ({
			background: _e.value,
			color: function(e) {
				let t = mZ(e);
				return t === null ? "#000000" : hZ(t, 1) >= hZ(t, 0) ? "#ffffff" : "#000000";
			}(_e.value)
		})), ye = t(() => function(e) {
			let t = mZ(e);
			return t !== null && hZ(t, 1) < 4.5;
		}(_e.value));
		function be(e) {
			l.value && (l.value.accentColor = e ?? null);
		}
		let xe = M([]), Se = M([]), Ce = M([]), we = M(!1), Te = M(!1), Ee = M(""), et = null, k = M(""), tt = M(""), nt = M(!1), rt = M(""), it = M(!1), at = M(!1), A = t(() => l.value?.logoFileId ? w4(l.value.logoFileId) : ""), ot = t(() => we.value ? S("rechnungswerk", "Suche läuft\xA0…") : Ee.value.trim().length < 2 ? S("rechnungswerk", "Tippe einen Namen (mind. 2 Zeichen), um Nutzer oder Gruppen zu finden.") : S("rechnungswerk", "Keine Treffer.")), st = t(() => l.value?.numberResetMode === "continuous" || fe.value === me.value ? de.value : 0), ct = t(() => st.value + 1), j = t(() => {
			if (!l.value) return "";
			let e = D.value && D.value > 0 ? D.value : ct.value;
			return nT(l.value.numberFormat || "RE-{YYYY}-{####}", e, fe.value, pe.value, E.value);
		}), lt = t(() => {
			if (!l.value) return "";
			let e = l.value.quoteNumberResetMode === "continuous" || fe.value === ge.value ? he.value : 0;
			return nT(l.value.quoteNumberFormat || "AN-{YYYY}-{####}", e + 1, fe.value, pe.value, E.value);
		}), ut = t(() => l.value ? _Z(l.value.fileNameFormat || "{nummer}", {
			nummer: j.value,
			date: /* @__PURE__ */ new Date(),
			kunde: "Muster GmbH",
			typ: "Rechnung"
		}) : "");
		vt(async () => {
			try {
				await r.fetch(), ft();
				let e = await r0();
				xe.value = dt(e.admins), Se.value = dt(e.users);
			} catch (e) {
				rn(e, S("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function dt(e) {
			return e.map((e) => ({
				id: e,
				type: e.startsWith("group:") ? "group" : "user",
				displayName: e.replace(/^(user|group):/, "")
			}));
		}
		function N(e) {
			Ee.value = e, et && clearTimeout(et), e.trim().length < 2 ? (Ce.value = [], we.value = !1) : (we.value = !0, et = setTimeout(async () => {
				try {
					Ce.value = await a0(e.trim());
				} catch {
					Ce.value = [];
				} finally {
					we.value = !1;
				}
			}, 300));
		}
		function ft() {
			let e = r.settings;
			if (e) {
				de.value = e.numberCounter, me.value = e.numberCounterYear, he.value = e.quoteNumberCounter, ge.value = e.quoteNumberCounterYear;
				{
					let t = e.numberResetMode === "continuous" || fe.value === e.numberCounterYear ? e.numberCounter : 0;
					D.value = t + 1;
				}
				te.value = e.archiveFolderPath ?? null, p.value = e.timezones ?? [], l.value = {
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
					...o ? {
						sepaCreditorId: e.sepaCreditorId ?? "",
						sepaPrenoticeDays: e.sepaPrenoticeDays,
						sepaLeadDays: e.sepaLeadDays
					} : {}
				};
			}
		}
		function pt(e) {
			l.value && (e ? ae.value = !0 : l.value.smallBusiness = !1);
		}
		function mt() {
			ae.value = !1, l.value && (l.value.smallBusiness = !0);
		}
		function gt(e) {
			l.value && (e ? se.value = !0 : l.value.datevAutoSend = !1);
		}
		function _t() {
			se.value = !1, l.value && (l.value.datevAutoSend = !0);
		}
		function yt(e) {
			l.value && (e ? ce.value = !0 : l.value.archiveEnabled = !1);
		}
		function bt() {
			ce.value = !1, l.value && (l.value.archiveEnabled = !0);
		}
		function xt(e) {
			l.value && e !== l.value.numberResetMode && (e === "continuous" ? le.value = !0 : l.value.numberResetMode = "yearly");
		}
		function I() {
			le.value = !1, l.value && (l.value.numberResetMode = "continuous");
		}
		function St(e) {
			l.value && e !== l.value.quoteNumberResetMode && (e === "continuous" ? ue.value = !0 : l.value.quoteNumberResetMode = "yearly");
		}
		function Ct() {
			ue.value = !1, l.value && (l.value.quoteNumberResetMode = "continuous");
		}
		async function wt() {
			let e;
			try {
				e = await g_(S("rechnungswerk", "Zielordner für die Ablage wählen")).setMultiSelect(!1).setMimeTypeFilter(["httpd/unix-directory"]).allowDirectories(!0).addButton({
					label: S("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof p_) return;
				rn(e, S("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				ne.value = !0, re.value = "";
				try {
					let t = await T4(e);
					l.value && (l.value.archiveFolderId = t.archiveFolderId), te.value = t.archiveFolderPath;
				} catch (e) {
					rn(e, S("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				} finally {
					ne.value = !1;
				}
			}
		}
		async function Tt() {
			ne.value = !0, re.value = "";
			try {
				await E4(), l.value && (l.value.archiveFolderId = null, l.value.archiveEnabled = !1), te.value = null;
			} catch (e) {
				rn(e, S("rechnungswerk", "Zielordner konnte nicht entfernt werden."));
			} finally {
				ne.value = !1;
			}
		}
		async function Et() {
			let e;
			try {
				e = await g_(S("rechnungswerk", "Firmenlogo wählen")).setMultiSelect(!1).setMimeTypeFilter([
					"image/png",
					"image/jpeg",
					"image/gif"
				]).addButton({
					label: S("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof p_) return;
				rn(e, S("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				at.value = !0, re.value = "";
				try {
					let t = await S4(e);
					l.value && (l.value.logoFileId = t.logoFileId);
				} catch (e) {
					rn(e, S("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				} finally {
					at.value = !1;
				}
			}
		}
		async function en() {
			at.value = !0, re.value = "";
			try {
				await C4(), l.value && (l.value.logoFileId = null);
			} catch (e) {
				rn(e, S("rechnungswerk", "Logo konnte nicht entfernt werden."));
			} finally {
				at.value = !1;
			}
		}
		async function tn() {
			if (!l.value) return;
			re.value = "";
			let e = (l.value.numberFormat || "").trim();
			if (l.value.numberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(e)) {
				w(S("rechnungswerk", "Bei jährlichem Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let t = D.value;
			if (t == null || !Number.isInteger(t) || t < 1) {
				w(S("rechnungswerk", "Die nächste Rechnungsnummer muss eine ganze Zahl ab 1 sein."));
				return;
			}
			if (t < ct.value) {
				w(S("rechnungswerk", "Die nächste Rechnungsnummer muss mindestens {min} sein, da bereits die Nummer {issued} vergeben wurde.", {
					min: ct.value,
					issued: st.value
				}));
				return;
			}
			let n = (l.value.quoteNumberFormat || "").trim();
			if (l.value.quoteNumberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(n)) {
				w(S("rechnungswerk", "Bei jährlichem Angebots-Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let i = (l.value.fileNameFormat || "").trim();
			if (i !== "" && !i.includes("{nummer}")) {
				w(S("rechnungswerk", "Das Dateinamen-Schema muss den Platzhalter {nummer} enthalten, damit Dateinamen eindeutig bleiben."));
				return;
			}
			let a = [
				{
					value: l.value.contactEmail,
					label: S("rechnungswerk", "Kontakt-E-Mail")
				},
				{
					value: l.value.smtpFromEmail,
					label: S("rechnungswerk", "Absender-E-Mail")
				},
				{
					value: l.value.datevUploadMail,
					label: S("rechnungswerk", "DATEV-Upload-Mail")
				}
			];
			for (let { value: e, label: t } of a) {
				let n = (e || "").trim();
				if (n !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n)) {
					w(S("rechnungswerk", "Bitte eine gültige E-Mail-Adresse angeben ({field}).", { field: t }));
					return;
				}
			}
			let o = [];
			for (let e of c.value) {
				let t = sv(e.percentInput);
				if (t === null) {
					w(S("rechnungswerk", "Steuersätze bitte mit höchstens einer Nachkommastelle angeben (0 bis 99,9 %)."));
					return;
				}
				let n = e.label.trim();
				o.push({
					rateBp: t,
					label: n === "" ? null : n
				});
			}
			if (!l.value.smallBusiness && !o.some((e) => e.rateBp === l.value.defaultTaxRateBp)) w(S("rechnungswerk", "Der Standard-USt-Satz muss einer der konfigurierten Steuersätze sein."));
			else {
				Te.value = !0;
				try {
					let e = { ...l.value };
					e.taxRates = o, t > ct.value && (e.numberCounter = t - 1), delete e.logoFileId, delete e.archiveFolderId, k.value !== "" && (e.smtpPassword = k.value), tt.value !== "" && (e.imapPassword = tt.value);
					try {
						await r.save(e), await dm();
					} catch (e) {
						rn(e, S("rechnungswerk", "Speichern der Einstellungen fehlgeschlagen."));
						return;
					}
					try {
						await i0({
							admins: xe.value.map((e) => e.id),
							users: Se.value.map((e) => e.id)
						});
					} catch (e) {
						rn(e, S("rechnungswerk", "Einstellungen gespeichert, aber die Zugriffsrechte konnten nicht gespeichert werden. Bitte erneut speichern."));
						return;
					}
					k.value = "", tt.value = "", ft();
				} finally {
					Te.value = !1;
				}
			}
		}
		async function nn() {
			if (l.value?.smtpHost) {
				nt.value = !0, rt.value = "";
				try {
					await y4({
						host: l.value.smtpHost,
						port: l.value.smtpPort ?? 587,
						security: l.value.smtpSecurity || "starttls",
						user: l.value.smtpUser ?? "",
						password: k.value
					}), it.value = !0, rt.value = S("rechnungswerk", "Verbindung erfolgreich.");
				} catch (e) {
					it.value = !1, rt.value = e.message ?? S("rechnungswerk", "Verbindung fehlgeschlagen.");
				} finally {
					nt.value = !1;
				}
			}
		}
		function rn(e, t) {
			w(e.message ?? t), console.error("[rechnungswerk] settings:", e);
		}
		return (e, t) => (O(), U("div", yZ, [
			L("h2", bZ, K(W(S)("rechnungswerk", "Verwaltung")), 1),
			L("div", {
				ref_key: "errorAnchor",
				ref: ie
			}, [re.value ? (O(), q(W(Q), {
				key: 0,
				type: "error",
				text: re.value
			}, null, 8, ["text"])) : B("", !0)], 512),
			l.value ? (O(), U("div", xZ, [V(iH, {
				groups: _.value,
				modelValue: y.value,
				ariaLabel: W(S)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": t[0] ||= (e) => y.value = e
			}, null, 8, [
				"groups",
				"modelValue",
				"ariaLabel"
			]), L("div", SZ, [
				W(sm) && W(cm) && !b.includes(y.value) ? (O(), U("section", CZ, [V(tT, {
					company: W(cm),
					detail: W(S)("rechnungswerk", "Diese Angaben gelten nur für diese Firma.")
				}, null, 8, ["company", "detail"])])) : B("", !0),
				i(L("section", wZ, [L("h3", null, K(W(S)("rechnungswerk", "Firmen")), 1), V(TJ, { onEdit: ee })], 512), [[C, y.value === "firmen"]]),
				i(L("section", TZ, [
					L("h3", null, K(W(S)("rechnungswerk", "Firma")), 1),
					L("label", EZ, [L("span", null, K(W(S)("rechnungswerk", "Firmenname")), 1), i(L("input", {
						"onUpdate:modelValue": t[1] ||= (e) => l.value.companyName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, l.value.companyName]])]),
					L("label", eQ, [L("span", null, K(W(S)("rechnungswerk", "Adresse")), 1), i(L("textarea", {
						"onUpdate:modelValue": t[2] ||= (e) => l.value.companyAddress = e,
						class: "rw-input",
						rows: "3"
					}, null, 512), [[H, l.value.companyAddress]])]),
					L("div", tQ, [L("label", nQ, [L("span", null, K(W(S)("rechnungswerk", "USt-IdNr.")), 1), i(L("input", {
						"onUpdate:modelValue": t[3] ||= (e) => l.value.vatId = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, l.value.vatId]])]), L("label", rQ, [L("span", null, K(W(S)("rechnungswerk", "Steuernummer")), 1), i(L("input", {
						"onUpdate:modelValue": t[4] ||= (e) => l.value.taxNumber = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, l.value.taxNumber]])])]),
					L("div", iQ, [L("label", aQ, [L("span", null, K(W(S)("rechnungswerk", "Registergericht")), 1), i(L("input", {
						"onUpdate:modelValue": t[5] ||= (e) => l.value.registerCourt = e,
						class: "rw-input",
						type: "text",
						placeholder: W(S)("rechnungswerk", "z. B. Amtsgericht Stuttgart")
					}, null, 8, oQ), [[H, l.value.registerCourt]])]), L("label", sQ, [L("span", null, K(W(S)("rechnungswerk", "Registernummer")), 1), i(L("input", {
						"onUpdate:modelValue": t[6] ||= (e) => l.value.registerNumber = e,
						class: "rw-input",
						type: "text",
						placeholder: W(S)("rechnungswerk", "z. B. HRB 12345")
					}, null, 8, cQ), [[H, l.value.registerNumber]])])]),
					L("div", lQ, [L("label", uQ, [L("span", null, K(W(S)("rechnungswerk", "Sitz")), 1), i(L("input", {
						"onUpdate:modelValue": t[7] ||= (e) => l.value.registeredOffice = e,
						class: "rw-input",
						type: "text",
						placeholder: W(S)("rechnungswerk", "z. B. Stuttgart")
					}, null, 8, dQ), [[H, l.value.registeredOffice]])]), L("label", fQ, [L("span", null, K(W(S)("rechnungswerk", "Webseite")), 1), i(L("input", {
						"onUpdate:modelValue": t[8] ||= (e) => l.value.website = e,
						class: "rw-input",
						type: "text",
						placeholder: W(S)("rechnungswerk", "z. B. www.beispiel.de")
					}, null, 8, pQ), [[H, l.value.website]])])]),
					L("label", mQ, [L("span", null, K(W(S)("rechnungswerk", "Geschäftsführung oder Vorstand")), 1), i(L("input", {
						"onUpdate:modelValue": t[9] ||= (e) => l.value.management = e,
						class: "rw-input",
						type: "text",
						placeholder: W(S)("rechnungswerk", "z. B. Geschäftsführer: Max Mustermann")
					}, null, 8, hQ), [[H, l.value.management]])]),
					L("p", gQ, K(W(S)("rechnungswerk", "Pflichtangaben im Fuß: GmbH, UG und AG nennen Sitz, Registergericht und Registernummer, dazu GmbH und UG alle Geschäftsführer, eine AG alle Vorstandsmitglieder und den Vorsitz des Vorstands, jeweils mit ausgeschriebenem Vornamen. Gibt es einen Aufsichtsrat, gehört dessen Vorsitz in den zusätzlichen Text im Fuß. Eine GmbH & Co. KG nennt dort zusätzlich Firma, Sitz, Registergericht, Registernummer und Geschäftsführer der Komplementärin. Eingetragene Kaufleute, OHG und KG nennen Sitz, Registergericht und Registernummer. Der Sitz ist der Ort laut Handelsregister und steht zusätzlich zur Anschrift, auch wenn der Ort derselbe ist. Leere Felder erscheinen nicht auf der Rechnung.")), 1),
					g.value ? B("", !0) : (O(), q(W(Q), {
						key: 0,
						type: "warning",
						heading: W(S)("rechnungswerk", "Deine E-Rechnungen lösen bei Prüfprogrammen einen Fehler aus."),
						text: W(S)("rechnungswerk", "Ohne USt-IdNr. oder Registernummer (z. B. Handelsregister) meldet die Prüfung nach EN 16931 einen Fehler. Steuerlich ist das unschädlich, die Steuernummer reicht als Pflichtangabe. Manche Unternehmen weisen solche Rechnungen aber automatisch zurück. Trage für Rechnungen an Unternehmen deshalb eines der beiden Felder ein. Eine USt-IdNr. kannst du kostenlos beim Bundeszentralamt für Steuern beantragen, auch als Kleinunternehmer.")
					}, null, 8, ["heading", "text"])),
					L("div", _Q, [
						L("label", vQ, [L("span", null, K(W(S)("rechnungswerk", "Ansprechpartner")), 1), i(L("input", {
							"onUpdate:modelValue": t[10] ||= (e) => l.value.contactPerson = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[H, l.value.contactPerson]])]),
						L("label", yQ, [L("span", null, K(W(S)("rechnungswerk", "Telefon")), 1), i(L("input", {
							"onUpdate:modelValue": t[11] ||= (e) => l.value.contactPhone = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[H, l.value.contactPhone]])]),
						L("label", bQ, [L("span", null, K(W(S)("rechnungswerk", "Kontakt-E-Mail")), 1), i(L("input", {
							"onUpdate:modelValue": t[12] ||= (e) => l.value.contactEmail = e,
							class: "rw-input",
							type: "email"
						}, null, 512), [[H, l.value.contactEmail]])])
					]),
					L("p", xQ, K(W(S)("rechnungswerk", "Ansprechpartner und Kontaktdaten erscheinen auf jeder Rechnung (für Rückfragen des Kunden).")), 1),
					L("label", SQ, [L("span", null, K(W(S)("rechnungswerk", "Zeitzone")), 1), i(L("select", {
						"onUpdate:modelValue": t[13] ||= (e) => h.value = e,
						class: "rw-input"
					}, [(O(!0), U(P, null, Y(m.value, (e) => (O(), U("option", {
						key: e.id,
						value: e.id
					}, K(e.label), 9, CQ))), 128))], 512), [[oe, h.value]])]),
					L("p", wQ, K(W(S)("rechnungswerk", "Bestimmt, welcher Tag „heute“ ist: Rechnungsdatum, Jahr der Rechnungsnummer, Fälligkeit und Zahlungsdatum. Automatisch nimmt die Zeitzone des Servers, ist dort keine eingestellt, Europe/Berlin.")), 1)
				], 512), [[C, y.value === "firma"]]),
				i(L("section", TQ, [
					L("h3", null, K(W(S)("rechnungswerk", "Bankverbindung")), 1),
					L("label", EQ, [L("span", null, K(W(S)("rechnungswerk", "Kontoinhaber")), 1), i(L("input", {
						"onUpdate:modelValue": t[14] ||= (e) => l.value.accountHolder = e,
						class: "rw-input",
						type: "text",
						maxlength: "70",
						placeholder: l.value.companyName ?? ""
					}, null, 8, e$), [[H, l.value.accountHolder]])]),
					L("p", t$, K(W(S)("rechnungswerk", "Leer lassen, wenn das Konto auf den Firmennamen läuft.")), 1),
					L("div", n$, [L("label", r$, [L("span", null, K(W(S)("rechnungswerk", "IBAN")), 1), i(L("input", {
						"onUpdate:modelValue": t[15] ||= (e) => l.value.iban = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, l.value.iban]])]), L("label", i$, [L("span", null, K(W(S)("rechnungswerk", "BIC")), 1), i(L("input", {
						"onUpdate:modelValue": t[16] ||= (e) => l.value.bic = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, l.value.bic]])])]),
					L("label", a$, [L("span", null, K(W(S)("rechnungswerk", "Bankname")), 1), i(L("input", {
						"onUpdate:modelValue": t[17] ||= (e) => l.value.bankName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, l.value.bankName]])]),
					V(W(ht), {
						type: "switch",
						modelValue: l.value.girocodeEnabled,
						disabled: !l.value.iban && !l.value.girocodeEnabled,
						"onUpdate:modelValue": t[18] ||= (e) => {
							l.value && (l.value.girocodeEnabled = e);
						}
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Girocode (Bezahl-QR-Code) auf Rechnungen anzeigen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					L("p", o$, K(W(S)("rechnungswerk", "Druckt einen EPC-QR-Code neben die Bankverbindung: Kunden scannen ihn mit der Banking-App, Empfänger, Betrag und Verwendungszweck sind vorausgefüllt. Erscheint nur auf Rechnungen zum Überweisen mit positivem Betrag, nicht auf Stornobelegen, Lastschrift- oder Bar-Rechnungen.")), 1),
					W(o) ? (O(), U(P, { key: 0 }, [
						L("h3", null, K(W(S)("rechnungswerk", "SEPA-Lastschrift")), 1),
						L("label", s$, [L("span", null, K(W(S)("rechnungswerk", "Gläubiger-ID")), 1), i(L("input", {
							"onUpdate:modelValue": t[19] ||= (e) => l.value.sepaCreditorId = e,
							class: "rw-input",
							type: "text",
							maxlength: "35",
							placeholder: W(S)("rechnungswerk", "z. B. DE98ZZZ09999999999")
						}, null, 8, c$), [[H, l.value.sepaCreditorId]])]),
						L("div", l$, [L("label", u$, [L("span", null, K(W(S)("rechnungswerk", "Vorabankündigung (Kalendertage)")), 1), i(L("input", {
							"onUpdate:modelValue": t[20] ||= (e) => l.value.sepaPrenoticeDays = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "60",
							step: "1"
						}, null, 512), [[
							H,
							l.value.sepaPrenoticeDays,
							void 0,
							{ number: !0 }
						]])]), L("label", d$, [L("span", null, K(W(S)("rechnungswerk", "Einreichungsvorlauf (Bankarbeitstage)")), 1), i(L("input", {
							"onUpdate:modelValue": t[21] ||= (e) => l.value.sepaLeadDays = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "10",
							step: "1"
						}, null, 512), [[
							H,
							l.value.sepaLeadDays,
							void 0,
							{ number: !0 }
						]])])]),
						L("p", f$, K(W(S)("rechnungswerk", "Eingezogen wird auf das Konto oben. Die Rechnung kündigt den Einzug an; 14 Tage sind die Regel, kürzer nur, wenn es mit dem Kunden vereinbart ist. Der Vorlauf gibt an, wie viele Bankarbeitstage vor dem Einzugsdatum die Datei bei der Bank sein muss.")), 1)
					], 64)) : B("", !0)
				], 512), [[C, y.value === "bank"]]),
				i(L("section", p$, [
					L("h3", null, K(W(S)("rechnungswerk", "Branding")), 1),
					L("div", m$, [L("span", null, K(W(S)("rechnungswerk", "Akzentfarbe")), 1), L("div", h$, [V(W(wG), {
						modelValue: _e.value,
						advancedFields: "",
						"onUpdate:modelValue": be
					}, {
						default: X(() => [L("button", {
							type: "button",
							class: "rw-accent__trigger",
							"aria-label": W(S)("rechnungswerk", "Akzentfarbe") + ": " + _e.value.toUpperCase(),
							style: Tn(ve.value)
						}, K(_e.value.toUpperCase()), 13, g$)]),
						_: 1
					}, 8, ["modelValue"]), l.value.accentColor ? (O(), q(W(J), {
						key: 0,
						variant: "tertiary",
						onClick: t[22] ||= (e) => l.value.accentColor = null
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Zurücksetzen")), 1)]),
						_: 1
					})) : B("", !0)])]),
					L("div", _$, [
						L("table", v$, [L("thead", null, [L("tr", { style: Tn(ve.value) }, [...t[56] ||= [
							L("th", null, "Beschreibung", -1),
							L("th", { class: "num" }, "Menge", -1),
							L("th", { class: "num" }, "Einzelpreis", -1),
							L("th", { class: "num" }, "Betrag", -1)
						]], 4)]), t[57] ||= L("tbody", null, [L("tr", null, [
							L("td", null, "Beratungsleistung"),
							L("td", { class: "num" }, "2"),
							L("td", { class: "num" }, "95,00 €"),
							L("td", { class: "num" }, "190,00 €")
						])], -1)]),
						L("p", y$, K(W(S)("rechnungswerk", "So erscheint die Kopfzeile der Positionstabelle auf der Rechnung.")), 1),
						ye.value ? (O(), U("p", b$, K(W(S)("rechnungswerk", "Auf dieser Farbe wäre weiße Schrift zu blass, deshalb steht sie schwarz auf der Rechnung. Die Farbe selbst bleibt unverändert.")), 1)) : B("", !0)
					]),
					L("div", x$, [
						L("span", null, K(W(S)("rechnungswerk", "Firmenlogo")), 1),
						L("div", S$, [l.value.logoFileId ? (O(), U("img", {
							key: 0,
							src: A.value,
							alt: W(S)("rechnungswerk", "Firmenlogo"),
							class: "rw-logo__preview"
						}, null, 8, C$)) : (O(), U("span", w$, K(W(S)("rechnungswerk", "Kein Logo gewählt")), 1)), L("div", T$, [V(W(J), {
							disabled: at.value,
							onClick: Et
						}, {
							default: X(() => [F(K(l.value.logoFileId ? W(S)("rechnungswerk", "Logo ändern") : W(S)("rechnungswerk", "Logo wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]), l.value.logoFileId ? (O(), q(W(J), {
							key: 0,
							variant: "tertiary",
							disabled: at.value,
							onClick: en
						}, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0)])]),
						L("p", E$, K(W(S)("rechnungswerk", "Wird oben auf der Rechnung angezeigt. PNG, JPEG oder GIF.")), 1)
					]),
					L("div", De, [
						L("span", null, K(W(S)("rechnungswerk", "Position des Logos")), 1),
						(O(), U(P, null, Y(u, (e) => V(W(ht), {
							key: e.value,
							type: "radio",
							name: "rw-logo-position",
							value: e.value,
							modelValue: l.value.logoPosition,
							"onUpdate:modelValue": t[23] ||= (e) => {
								l.value && (l.value.logoPosition = e);
							}
						}, {
							default: X(() => [F(K(e.label), 1)]),
							_: 2
						}, 1032, ["value", "modelValue"])), 64)),
						L("p", Oe, K(W(S)("rechnungswerk", "Ohne Logo steht an dieser Stelle der Firmenname.")), 1)
					]),
					L("div", ke, [
						L("span", null, K(W(S)("rechnungswerk", "Angaben im Infoblock")), 1),
						(O(!0), U(P, null, Y(W(f), (e) => (O(), q(W(ht), {
							key: e.value,
							modelValue: !l.value.infoHidden.includes(e.value),
							"onUpdate:modelValue": (t) => function(e, t) {
								l.value && (l.value.infoHidden = TG(l.value.infoHidden, e, t));
							}(e.value, t)
						}, {
							default: X(() => [F(K(e.label), 1)]),
							_: 2
						}, 1032, ["modelValue", "onUpdate:modelValue"]))), 128)),
						L("p", Ae, K(W(S)("rechnungswerk", "Eingeschaltete Angaben erscheinen rechts neben der Anschrift, wenn sie auf der Rechnung ausgefüllt sind. Rechnungsnummer, Datum, Leistungszeitraum und Fälligkeit stehen immer dort. Die USt-IdNr. des Kunden erscheint bei innergemeinschaftlichen Lieferungen und Reverse Charge, wo sie Pflicht ist. In der E-Rechnung bleiben alle Angaben enthalten.")), 1)
					]),
					L("label", je, [L("span", null, K(W(S)("rechnungswerk", "Zusätzlicher Text im Fuß")), 1), i(L("textarea", {
						"onUpdate:modelValue": t[24] ||= (e) => l.value.footerText = e,
						class: "rw-input",
						rows: "2",
						maxlength: "300",
						placeholder: W(S)("rechnungswerk", "z. B. Vorstand: Erika Muster (Vorsitzende), Max Beispiel")
					}, null, 8, Me), [[H, l.value.footerText]])]),
					L("p", Ne, K(W(S)("rechnungswerk", "Erscheint unter den Firmenangaben im Fuß jeder Seite, etwa für den Vorstand eines Vereins oder den Vorsitz des Aufsichtsrats.")), 1)
				], 512), [[C, y.value === "branding"]]),
				i(L("section", Pe, [
					L("h3", null, K(W(S)("rechnungswerk", "Rechnungsnummer")), 1),
					L("label", Fe, [L("span", null, K(W(S)("rechnungswerk", "Format")), 1), i(L("input", {
						"onUpdate:modelValue": t[25] ||= (e) => l.value.numberFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, l.value.numberFormat]])]),
					L("p", Ie, [
						F(K(W(S)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[58] ||= L("br", null, null, -1),
						F(" " + K(W(S)("rechnungswerk", "Vorschau: {preview}", { preview: j.value })), 1)
					]),
					L("label", Le, [L("span", null, K(W(S)("rechnungswerk", "Nächste Rechnungsnummer")), 1), i(L("input", {
						"onUpdate:modelValue": t[26] ||= (e) => D.value = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1"
					}, null, 512), [[
						H,
						D.value,
						void 0,
						{ number: !0 }
					]])]),
					L("p", Re, K(W(S)("rechnungswerk", "Die laufende Nummer der nächsten Rechnung. Zum Einstieg in eine bestehende Nummernfolge hier den gewünschten Wert setzen. Nummern lassen sich nur vorwärts setzen, nie unter eine bereits vergebene.")), 1),
					L("div", ze, [
						L("span", null, K(W(S)("rechnungswerk", "Nummernkreis")), 1),
						V(W(ht), {
							type: "radio",
							name: "rw-reset-mode",
							value: "yearly",
							modelValue: l.value.numberResetMode,
							"onUpdate:modelValue": xt
						}, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						V(W(ht), {
							type: "radio",
							name: "rw-reset-mode",
							value: "continuous",
							modelValue: l.value.numberResetMode,
							"onUpdate:modelValue": xt
						}, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					L("p", Be, K(W(S)("rechnungswerk", "Bei „Jährlich zurücksetzen“ muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten, sonst entstehen doppelte Rechnungsnummern. „Fortlaufend“ kommt ohne Jahr aus.")), 1)
				], 512), [[C, y.value === "rechnungsnummer"]]),
				i(L("section", Ve, [
					L("h3", null, K(W(S)("rechnungswerk", "Angebotsnummer")), 1),
					L("label", He, [L("span", null, K(W(S)("rechnungswerk", "Format")), 1), i(L("input", {
						"onUpdate:modelValue": t[27] ||= (e) => l.value.quoteNumberFormat = e,
						class: "rw-input",
						type: "text",
						placeholder: "AN-{YYYY}-{####}"
					}, null, 512), [[H, l.value.quoteNumberFormat]])]),
					L("p", Ue, [
						F(K(W(S)("rechnungswerk", "Eigener, von den Rechnungen unabhängiger Nummernkreis. Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[59] ||= L("br", null, null, -1),
						F(" " + K(W(S)("rechnungswerk", "Vorschau: {preview}", { preview: lt.value })), 1)
					]),
					L("div", We, [
						L("span", null, K(W(S)("rechnungswerk", "Nummernkreis")), 1),
						V(W(ht), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "yearly",
							modelValue: l.value.quoteNumberResetMode,
							"onUpdate:modelValue": St
						}, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						V(W(ht), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "continuous",
							modelValue: l.value.quoteNumberResetMode,
							"onUpdate:modelValue": St
						}, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					L("p", Ge, K(W(S)("rechnungswerk", "Angebote haben keine gesetzliche Nummernkreis-Pflicht; Lücken sind erlaubt. Bei „Jährlich zurücksetzen“ muss das Format dennoch eine Jahreskomponente enthalten.")), 1)
				], 512), [[C, y.value === "angebotsnummer"]]),
				i(L("section", Ke, [
					L("h3", null, K(W(S)("rechnungswerk", "PDF-Dateiname")), 1),
					L("label", qe, [L("span", null, K(W(S)("rechnungswerk", "Schema")), 1), i(L("input", {
						"onUpdate:modelValue": t[28] ||= (e) => l.value.fileNameFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, l.value.fileNameFormat]])]),
					L("p", Je, [
						F(K(W(S)("rechnungswerk", "Gilt für Download, Kundenmail und DATEV-Mail. Platzhalter: {nummer} Rechnungsnummer, {YYYY}/{MM}/{DD} Rechnungsdatum, {kunde} Kundenname, {typ} Rechnung/Storno. {nummer} ist Pflicht.")) + " ", 1),
						t[60] ||= L("br", null, null, -1),
						F(" " + K(W(S)("rechnungswerk", "Vorschau: {preview}", { preview: ut.value })), 1)
					])
				], 512), [[C, y.value === "dateiname"]]),
				i(L("section", Ye, [
					L("h3", null, K(W(S)("rechnungswerk", "Steuer")), 1),
					V(W(ht), {
						type: "switch",
						modelValue: l.value.smallBusiness,
						"onUpdate:modelValue": pt
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Kleinunternehmer nach §19 UStG (kein USt-Ausweis)")), 1)]),
						_: 1
					}, 8, ["modelValue"]),
					l.value.smallBusiness ? (O(), U("label", Xe, [
						L("span", null, K(W(S)("rechnungswerk", "Hinweistext auf der Rechnung (§ 19 UStG)")), 1),
						i(L("textarea", {
							"onUpdate:modelValue": t[29] ||= (e) => l.value.smallBusinessNote = e,
							class: "rw-input",
							rows: "2",
							placeholder: W(f4)
						}, null, 8, Ze), [[H, l.value.smallBusinessNote]]),
						L("span", Qe, K(W(S)("rechnungswerk", "Erscheint bei aktiviertem Kleinunternehmer-Status auf der Rechnung. Leer lassen für den Standardtext.")), 1)
					])) : B("", !0),
					l.value.smallBusiness ? B("", !0) : (O(), U("label", $e, [L("span", null, K(W(S)("rechnungswerk", "Standard-USt-Satz")), 1), i(L("select", {
						"onUpdate:modelValue": t[30] ||= (e) => l.value.defaultTaxRateBp = e,
						class: "rw-input"
					}, [(O(!0), U(P, null, Y(W(r).rateOptions(l.value.defaultTaxRateBp), (e) => (O(), U("option", {
						key: e.rateBp,
						value: e.rateBp
					}, K(W(ov)(e.rateBp)), 9, Dt))), 128))], 512), [[
						oe,
						l.value.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])),
					L("div", Ot, [
						L("span", null, K(W(S)("rechnungswerk", "Steuersätze")), 1),
						(O(!0), U(P, null, Y(c.value, (e, t) => (O(), U("div", {
							key: t,
							class: "rw-taxrate-row"
						}, [
							i(L("input", {
								"onUpdate:modelValue": (t) => e.percentInput = t,
								class: "rw-input",
								type: "text",
								inputmode: "decimal",
								"aria-label": W(S)("rechnungswerk", "Satz in Prozent, Zeile {n}", { n: t + 1 })
							}, null, 8, kt), [[H, e.percentInput]]),
							i(L("input", {
								"onUpdate:modelValue": (t) => e.label = t,
								class: "rw-input",
								type: "text",
								maxlength: "80",
								placeholder: W(S)("rechnungswerk", "Beschriftung für die Steuerzeile (optional)")
							}, null, 8, At), [[H, e.label]]),
							V(W(J), {
								variant: "tertiary",
								disabled: c.value.length <= 1,
								"aria-label": W(S)("rechnungswerk", "Satz entfernen"),
								onClick: (e) => c.value.splice(t, 1)
							}, {
								icon: X(() => [V(v6, { size: 20 })]),
								_: 1
							}, 8, [
								"disabled",
								"aria-label",
								"onClick"
							])
						]))), 128)),
						V(W(J), {
							variant: "tertiary",
							onClick: t[31] ||= (e) => c.value.push({
								percentInput: "",
								label: ""
							})
						}, {
							icon: X(() => [V(vv, { size: 20 })]),
							default: X(() => [F(" " + K(W(S)("rechnungswerk", "Satz hinzufügen")), 1)]),
							_: 1
						}),
						L("span", jt, K(W(S)("rechnungswerk", "Satz in Prozent mit einer Nachkommastelle, z. B. 7,8. Die Beschriftung erscheint in der Steuerzeile des Belegs und in der E-Rechnung.")), 1)
					]),
					L("label", Mt, [L("span", null, K(W(S)("rechnungswerk", "Vorbelegung Befreiungsgrund (steuerfrei Inland)")), 1), i(L("input", {
						"onUpdate:modelValue": t[32] ||= (e) => l.value.exemptDomesticReasonDefault = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						placeholder: W(S)("rechnungswerk", "Steuerfrei nach § 4 Nr. 12 Buchst. a UStG")
					}, null, 8, Nt), [[H, l.value.exemptDomesticReasonDefault]])])
				], 512), [[C, y.value === "steuer"]]),
				i(L("section", Pt, [
					L("h3", null, K(W(S)("rechnungswerk", "Zahlung")), 1),
					L("label", Ft, [L("span", null, K(W(S)("rechnungswerk", "Standard-Zahlungsziel (Tage)")), 1), i(L("input", {
						"onUpdate:modelValue": t[33] ||= (e) => l.value.defaultPaymentTermDays = e,
						class: "rw-input",
						type: "number",
						min: "0",
						step: "1",
						placeholder: "14"
					}, null, 512), [[
						H,
						l.value.defaultPaymentTermDays,
						void 0,
						{ number: !0 }
					]])]),
					L("p", It, K(W(S)("rechnungswerk", "Wird bei neuen Rechnungen als Zahlungsziel vorbelegt. Leer lassen für kein Standardziel.")), 1)
				], 512), [[C, y.value === "zahlung"]]),
				i(L("section", Lt, [
					L("h3", null, K(W(S)("rechnungswerk", "Versand")), 1),
					L("label", Rt, [L("span", null, K(W(S)("rechnungswerk", "DATEV-Upload-Mail")), 1), i(L("input", {
						"onUpdate:modelValue": t[34] ||= (e) => l.value.datevUploadMail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[H, l.value.datevUploadMail]])]),
					V(W(ht), {
						type: "switch",
						modelValue: l.value.datevAutoSend,
						disabled: !l.value.datevUploadMail,
						"onUpdate:modelValue": gt
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "E-Rechnung beim Festschreiben automatisch an DATEV senden")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					L("p", zt, K(W(S)("rechnungswerk", "Sendet bei jedem Festschreiben automatisch eine E-Mail mit der ZUGFeRD-PDF an die DATEV-Upload-Mail.")), 1),
					L("div", Bt, [L("label", Vt, [L("span", null, K(W(S)("rechnungswerk", "Absender-Name")), 1), i(L("input", {
						"onUpdate:modelValue": t[35] ||= (e) => l.value.smtpFromName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, l.value.smtpFromName]])]), L("label", Ht, [L("span", null, K(W(S)("rechnungswerk", "Absender-E-Mail")), 1), i(L("input", {
						"onUpdate:modelValue": t[36] ||= (e) => l.value.smtpFromEmail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[H, l.value.smtpFromEmail]])])])
				], 512), [[C, y.value === "versand"]]),
				i(L("section", Ut, [
					L("h3", null, K(W(S)("rechnungswerk", "Ablage in Nextcloud")), 1),
					L("div", Wt, [L("span", null, K(W(S)("rechnungswerk", "Zielordner")), 1), L("div", Gt, [
						te.value ? (O(), U("span", Kt, K(te.value), 1)) : (O(), U("span", qt, K(W(S)("rechnungswerk", "Kein Ordner gewählt")), 1)),
						V(W(J), {
							disabled: ne.value,
							onClick: wt
						}, {
							default: X(() => [F(K(te.value ? W(S)("rechnungswerk", "Ordner ändern") : W(S)("rechnungswerk", "Ordner wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						te.value ? (O(), q(W(J), {
							key: 2,
							variant: "tertiary",
							disabled: ne.value,
							onClick: Tt
						}, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0)
					])]),
					V(W(ht), {
						type: "switch",
						modelValue: l.value.archiveEnabled,
						disabled: !l.value.archiveFolderId,
						"onUpdate:modelValue": yt
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "ZUGFeRD-PDF beim Festschreiben automatisch im Zielordner ablegen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					L("label", Jt, [L("span", null, K(W(S)("rechnungswerk", "Unterordner (optional)")), 1), i(L("input", {
						"onUpdate:modelValue": t[37] ||= (e) => l.value.archiveSubfolder = e,
						class: "rw-input",
						type: "text",
						placeholder: W(S)("rechnungswerk", "z. B. {YYYY}")
					}, null, 8, Yt), [[H, l.value.archiveSubfolder]])]),
					L("p", Xt, [
						F(K(W(S)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {MM} Monat, {DD} Tag (Rechnungsdatum). Unterordner werden bei Bedarf angelegt. Vorhandene Dateien werden nie überschrieben.")) + " ", 1),
						t[61] ||= L("br", null, null, -1),
						F(" " + K(W(S)("rechnungswerk", "Komfort-Ablage für den Team-Zugriff. Kein revisionssicheres Archiv, die GoBD-Archivierung erfolgt über DATEV bzw. Steuerberater.")), 1)
					])
				], 512), [[C, y.value === "ablage"]]),
				i(L("section", Zt, [
					L("h3", null, K(W(S)("rechnungswerk", "Eigenes SMTP-Konto (optional)")), 1),
					L("p", Qt, K(W(S)("rechnungswerk", "Ohne eigenes Konto wird der globale Nextcloud-Mailserver genutzt. Mit eigenem Konto gehen Rechnungs-Mails über diesen Server – nutze ein Konto, das die Absenderadresse besitzt (SPF/DMARC).")), 1),
					L("div", $t, [
						L("label", Dn, [L("span", null, K(W(S)("rechnungswerk", "Server (Host)")), 1), i(L("input", {
							"onUpdate:modelValue": t[38] ||= (e) => l.value.smtpHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "smtp.example.com"
						}, null, 512), [[H, l.value.smtpHost]])]),
						L("label", On, [L("span", null, K(W(S)("rechnungswerk", "Port")), 1), i(L("input", {
							"onUpdate:modelValue": t[39] ||= (e) => l.value.smtpPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "587"
						}, null, 512), [[
							H,
							l.value.smtpPort,
							void 0,
							{ number: !0 }
						]])]),
						L("label", kn, [L("span", null, K(W(S)("rechnungswerk", "Verschlüsselung")), 1), i(L("select", {
							"onUpdate:modelValue": t[40] ||= (e) => l.value.smtpSecurity = e,
							class: "rw-input"
						}, [
							t[62] ||= L("option", { value: "starttls" }, "STARTTLS", -1),
							t[63] ||= L("option", { value: "ssl" }, "SSL/TLS", -1),
							L("option", An, K(W(S)("rechnungswerk", "Keine")), 1)
						], 512), [[oe, l.value.smtpSecurity]])])
					]),
					L("div", jn, [L("label", Mn, [L("span", null, K(W(S)("rechnungswerk", "Benutzer")), 1), i(L("input", {
						"onUpdate:modelValue": t[41] ||= (e) => l.value.smtpUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, l.value.smtpUser]])]), L("label", Nn, [L("span", null, K(W(S)("rechnungswerk", "Passwort")), 1), i(L("input", {
						"onUpdate:modelValue": t[42] ||= (e) => k.value = e,
						class: "rw-input",
						type: "password",
						placeholder: l.value.smtpPasswordSet ? W(S)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, Pn), [[H, k.value]])])]),
					L("div", Fn, [V(W(J), {
						disabled: !l.value.smtpHost || nt.value,
						onClick: nn
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Verbindung testen")), 1)]),
						_: 1
					}, 8, ["disabled"]), rt.value ? (O(), U("span", {
						key: 0,
						class: R(["smtp-test__result", it.value ? "rw-ok" : "rw-err"])
					}, K(rt.value), 3)) : B("", !0)])
				], 512), [[C, y.value === "smtp"]]),
				i(L("section", In, [
					L("h3", null, K(W(S)("rechnungswerk", "DATEV-Rückmeldung (IMAP, optional)")), 1),
					L("p", Ln, K(W(S)("rechnungswerk", "DATEV bestätigt hochgeladene Belege per Antwort-Mail an die Absenderadresse. Mit diesem IMAP-Konto wird das Postfach periodisch geprüft und der Status (gesendet → bestätigt) automatisch gesetzt. In der Regel dasselbe Postfach wie der SMTP-Absender.")), 1),
					L("div", Rn, [
						L("label", zn, [L("span", null, K(W(S)("rechnungswerk", "Server (Host)")), 1), i(L("input", {
							"onUpdate:modelValue": t[43] ||= (e) => l.value.imapHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "imap.example.com"
						}, null, 512), [[H, l.value.imapHost]])]),
						L("label", Bn, [L("span", null, K(W(S)("rechnungswerk", "Port")), 1), i(L("input", {
							"onUpdate:modelValue": t[44] ||= (e) => l.value.imapPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "993"
						}, null, 512), [[
							H,
							l.value.imapPort,
							void 0,
							{ number: !0 }
						]])]),
						L("label", Vn, [L("span", null, K(W(S)("rechnungswerk", "Verschlüsselung")), 1), i(L("select", {
							"onUpdate:modelValue": t[45] ||= (e) => l.value.imapSecurity = e,
							class: "rw-input"
						}, [...t[64] ||= [
							L("option", { value: "ssl" }, "SSL/TLS", -1),
							L("option", { value: "starttls" }, "STARTTLS", -1),
							L("option", { value: "tls" }, "TLS", -1)
						]], 512), [[oe, l.value.imapSecurity]])])
					]),
					L("div", Hn, [L("label", Un, [L("span", null, K(W(S)("rechnungswerk", "Benutzer")), 1), i(L("input", {
						"onUpdate:modelValue": t[46] ||= (e) => l.value.imapUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, l.value.imapUser]])]), L("label", Wn, [L("span", null, K(W(S)("rechnungswerk", "Passwort")), 1), i(L("input", {
						"onUpdate:modelValue": t[47] ||= (e) => tt.value = e,
						class: "rw-input",
						type: "password",
						placeholder: l.value.imapPasswordSet ? W(S)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, Gn), [[H, tt.value]])])]),
					V(W(ht), {
						modelValue: l.value.imapCleanup,
						disabled: !l.value.imapHost,
						"onUpdate:modelValue": t[48] ||= (e) => l.value.imapCleanup = e
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Bestätigte DATEV-Quittungen nach Verarbeitung in den Papierkorb verschieben (nur eigene, bestätigte Mails)")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"])
				], 512), [[C, y.value === "datev"]]),
				i(L("section", Kn, [
					L("h3", null, K(W(S)("rechnungswerk", "Standardtexte")), 1),
					L("p", qn, K(W(S)("rechnungswerk", "Anrede-, Einleitungs- und Schlusstexte werden jetzt als Textbausteine verwaltet – getrennt für Rechnungen und Angebote, mit mehreren Vorlagen je Textbereich.")), 1),
					V(W(J), { onClick: x }, {
						icon: X(() => [V(hd, { size: 20 })]),
						default: X(() => [F(" " + K(W(S)("rechnungswerk", "Textbausteine verwalten")), 1)]),
						_: 1
					})
				], 512), [[C, y.value === "texte"]]),
				i(L("section", Jn, [
					L("h3", null, K(W(S)("rechnungswerk", "Zugriff & Administration")), 1),
					L("p", Yn, K(W(S)("rechnungswerk", "Lege fest, wer RechnungsWerk nutzen darf. Nextcloud-Server-Administratoren sind immer Admin.")), 1),
					L("div", Xn, [
						L("span", Zn, K(W(S)("rechnungswerk", "App-Administratoren")), 1),
						L("p", Qn, K(W(S)("rechnungswerk", "Dürfen Firmendaten, Nummernkreis, DATEV und den Zugriff festlegen.")), 1),
						V(W(cr), {
							modelValue: xe.value,
							"onUpdate:modelValue": t[49] ||= (e) => xe.value = e,
							options: Ce.value,
							loading: we.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: W(S)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: N
						}, {
							"no-options": X(() => [F(K(ot.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					]),
					L("div", $n, [
						L("span", Dr, K(W(S)("rechnungswerk", "Berechtigte Nutzer")), 1),
						L("p", Or, K(W(S)("rechnungswerk", "Dürfen Rechnungen anlegen, sehen, herunterladen und versenden.")), 1),
						V(W(cr), {
							modelValue: Se.value,
							"onUpdate:modelValue": t[50] ||= (e) => Se.value = e,
							options: Ce.value,
							loading: we.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: W(S)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: N
						}, {
							"no-options": X(() => [F(K(ot.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					])
				], 512), [[C, y.value === "zugriff"]]),
				i(L("section", kr, [L("h3", null, K(W(S)("rechnungswerk", "WerkPlus")), 1), V(pZ)], 512), [[C, y.value === "werkplus"]]),
				i(L("section", Ar, [L("h3", null, K(W(S)("rechnungswerk", "API-Schlüssel")), 1), V(yY)], 512), [[C, y.value === "apikeys"]]),
				s("mcp") ? i((O(), U("section", jr, [L("h3", null, K(W(S)("rechnungswerk", "KI-Zugriff über MCP")), 1), V(_X)], 512)), [[C, y.value === "mcp"]]) : B("", !0),
				i(L("div", Mr, [V(W(J), {
					variant: "primary",
					disabled: W(r).saving || Te.value,
					onClick: tn
				}, {
					icon: X(() => [V(fV, { size: 20 })]),
					default: X(() => [F(" " + K(W(S)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])], 512), [[C, ![
					"firmen",
					"werkplus",
					"mcp"
				].includes(y.value)]])
			])])) : B("", !0),
			V(th, {
				open: ae.value,
				name: W(S)("rechnungswerk", "Kleinunternehmer §19 aktivieren"),
				message: W(S)("rechnungswerk", "Damit werden künftige Rechnungen ohne Umsatzsteuer ausgewiesen (§19 UStG). Bestehende festgeschriebene Rechnungen bleiben unverändert. Fortfahren?"),
				confirmLabel: W(S)("rechnungswerk", "Aktivieren"),
				onClose: t[51] ||= (e) => ae.value = !1,
				onConfirm: mt
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			V(th, {
				open: se.value,
				name: W(S)("rechnungswerk", "Automatischen DATEV-Versand aktivieren"),
				message: W(S)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben automatisch eine E-Mail mit der E-Rechnung an die hinterlegte DATEV-Upload-Mail gesendet. Fortfahren?"),
				confirmLabel: W(S)("rechnungswerk", "Aktivieren"),
				onClose: t[52] ||= (e) => se.value = !1,
				onConfirm: _t
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			V(th, {
				open: ce.value,
				name: W(S)("rechnungswerk", "Automatische Ablage aktivieren"),
				message: W(S)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben die ZUGFeRD-PDF automatisch im gewählten Ordner abgelegt. Alle Personen mit Zugriff auf den Ordner können die Rechnungen sehen. Fortfahren?"),
				confirmLabel: W(S)("rechnungswerk", "Aktivieren"),
				onClose: t[53] ||= (e) => ce.value = !1,
				onConfirm: bt
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			V(th, {
				open: le.value,
				name: W(S)("rechnungswerk", "Nummernkreis auf „Fortlaufend“ stellen"),
				message: W(S)("rechnungswerk", "Der Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Der Modus wirkt sich auf alle künftig festgeschriebenen Rechnungen aus. Fortfahren?"),
				confirmLabel: W(S)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[54] ||= (e) => le.value = !1,
				onConfirm: I
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			V(th, {
				open: ue.value,
				name: W(S)("rechnungswerk", "Angebots-Nummernkreis auf „Fortlaufend“ stellen"),
				message: W(S)("rechnungswerk", "Der Angebots-Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Fortfahren?"),
				confirmLabel: W(S)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[55] ||= (e) => ue.value = !1,
				onConfirm: Ct
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-60630009"]]), Pr = { class: "rw-view" }, Fr = { class: "rw-view__head" }, Ir = { class: "rw-view__actions" }, Lr = ["placeholder", "aria-label"], Rr = { class: "rw-hint" }, zr = {
	key: 2,
	class: "rw-table-wrap"
}, Br = { class: "rw-table" }, Vr = { class: "rw-muted" }, Hr = 50, Ur = /* @__PURE__ */ G({
	__name: "AuditView",
	setup(e) {
		let t = M([]), n = M(""), r = M(!1), a = M(!1), o = M(!1), s = M(""), c = 0;
		async function l(e) {
			let i = ++c;
			r.value = !0, s.value = "";
			try {
				let r = await xS(n.value.trim(), Hr, e);
				if (i !== c) return;
				let a = new Set(t.value.map((e) => e.id));
				t.value = e === 0 ? r : [...t.value, ...r.filter((e) => !a.has(e.id))], o.value = r.length === Hr;
			} catch {
				i === c && (s.value = S("rechnungswerk", "Das Protokoll konnte nicht geladen werden."));
			} finally {
				i === c && (r.value = !1, a.value = !0);
			}
		}
		function u() {
			l(t.value.length);
		}
		let d;
		return T(n, () => {
			clearTimeout(d), d = setTimeout(() => l(0), 300);
		}), vt(() => l(0)), (e, c) => {
			let l = p("router-link");
			return O(), U("div", Pr, [
				L("div", Fr, [L("h2", null, K(W(S)("rechnungswerk", "Protokoll")), 1), L("div", Ir, [i(L("input", {
					"onUpdate:modelValue": c[0] ||= (e) => n.value = e,
					class: "rw-input",
					type: "search",
					placeholder: W(S)("rechnungswerk", "Nach Nummer filtern"),
					"aria-label": W(S)("rechnungswerk", "Nach Nummer filtern")
				}, null, 8, Lr), [[H, n.value]])])]),
				L("p", Rr, K(W(S)("rechnungswerk", "Wer was an Rechnungen und Angeboten getan hat, auch über API-Schlüssel. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1),
				s.value ? (O(), q(W(Q), {
					key: 0,
					type: "error",
					text: s.value
				}, null, 8, ["text"])) : B("", !0),
				a.value && t.value.length === 0 && !s.value ? (O(), q(W(Se), {
					key: 1,
					name: W(S)("rechnungswerk", "Keine Einträge")
				}, {
					icon: X(() => [V(yf, { size: 20 })]),
					_: 1
				}, 8, ["name"])) : t.value.length > 0 ? (O(), U("div", zr, [L("table", Br, [L("thead", null, [L("tr", null, [
					L("th", null, K(W(S)("rechnungswerk", "Zeitpunkt")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Beleg")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Vorgang")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Durch")), 1)
				])]), L("tbody", null, [(O(!0), U(P, null, Y(t.value, (e) => (O(), U("tr", { key: e.id }, [
					L("td", Vr, K(W(TS)(e.createdAt)), 1),
					L("td", null, [e.documentExists && e.documentType !== "recurring_template" ? (O(), q(l, {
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
						default: X(() => [F(K(W(wS)(e)), 1)]),
						_: 2
					}, 1032, ["to"])) : (O(), U(P, { key: 1 }, [F(K(W(wS)(e)), 1)], 64))]),
					L("td", null, K(W(SS)(e.action)), 1),
					L("td", null, K(W(CS)(e)), 1)
				]))), 128))])])])) : B("", !0),
				o.value ? (O(), q(W(J), {
					key: 3,
					disabled: r.value,
					onClick: u
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Mehr laden")), 1)]),
					_: 1
				}, 8, ["disabled"])) : B("", !0)
			]);
		};
	}
}), Wr = {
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
}, Gr = ["aria-hidden", "aria-label"], Kr = [
	"fill",
	"width",
	"height"
], qr = { key: 0 }, Jr = /*#__PURE__*/ Z(Wr, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chevron-down-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", qr, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z" }, null, -1)], 8, Kr))], 16, Gr);
}]]), Yr = {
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
}, Xr = ["aria-hidden", "aria-label"], Zr = [
	"fill",
	"width",
	"height"
], Qr = { key: 0 }, $r = /*#__PURE__*/ Z(Yr, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chevron-up-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", Qr, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, Zr))], 16, Xr);
}]]), Di = {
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
}, Oi = ["aria-hidden", "aria-label"], ki = [
	"fill",
	"width",
	"height"
], Ai = { key: 0 }, ji = /*#__PURE__*/ Z(Di, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon bank-check-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", Ai, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M17.8 21.2L15 18.2L16.2 17L17.8 18.6L21.4 15L22.6 16.4L17.8 21.2M13 10H10V17H12.1C12.2 16.2 12.6 15.4 13 14.7V10M16 10V12.3C16.6 12.1 17.3 12 18 12C18.3 12 18.7 12 19 12.1V10H16M12.1 19H2V22H13.5C12.8 21.2 12.3 20.1 12.1 19M21 6L11.5 1L2 6V8H21V6M7 17V10H4V17H7Z" }, null, -1)], 8, ki))], 16, Oi);
}]]), Mi = {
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
}, Ni = ["aria-hidden", "aria-label"], Pi = [
	"fill",
	"width",
	"height"
], Fi = { key: 0 }, Ii = /*#__PURE__*/ Z(Mi, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon delete-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", Fi, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z" }, null, -1)], 8, Pi))], 16, Ni);
}]]), Li = { class: "rw-view" }, Ri = { class: "rw-view__head" }, zi = { class: "rw-skipped" }, Bi = { class: "rw-section" }, Vi = { class: "rw-toolbar" }, Hi = ["aria-label"], Ui = [
	"data-scheme",
	"aria-pressed",
	"onClick"
], Wi = { class: "rw-field rw-until-field" }, Gi = { class: "rw-hint" }, Ki = {
	key: 1,
	class: "rw-hint"
}, qi = {
	key: 2,
	class: "rw-table-wrap"
}, Ji = { class: "rw-table" }, Yi = { class: "rw-col-check" }, Xi = { class: "hidden-visually" }, Zi = { class: "num" }, Qi = { class: "rw-due" }, $i = { class: "rw-col-check" }, Da = [
	"checked",
	"disabled",
	"aria-label",
	"onChange"
], Oa = { class: "rw-nowrap" }, ka = { class: "rw-nowrap" }, Aa = {
	key: 0,
	class: "rw-subline"
}, ja = { class: "rw-nowrap" }, Ma = { class: "rw-nowrap" }, Na = ["title"], Pa = { class: "hidden-visually" }, Fa = { class: "num" }, Ia = { class: "rw-due-actions" }, La = { class: "rw-chip rw-chip--sum rw-due-sum" }, Ra = {
	key: 0,
	class: "rw-section"
}, za = { class: "rw-hint" }, Ba = { class: "rw-table-wrap" }, Va = { class: "rw-table" }, Ha = { class: "num" }, Ua = { class: "rw-problems" }, Wa = { class: "rw-nowrap" }, Ga = { class: "rw-nowrap" }, Ka = { class: "rw-nowrap" }, qa = { class: "rw-problem-reason" }, Ja = { class: "num" }, Ya = { class: "rw-section" }, Xa = {
	key: 0,
	class: "rw-hint"
}, Za = {
	key: 1,
	class: "rw-table-wrap"
}, Qa = { class: "rw-table" }, $a = { class: "num" }, Do = { class: "num" }, Oo = { class: "rw-batches" }, ko = { class: "rw-batch" }, Ao = { class: "rw-nowrap" }, jo = { class: "rw-subline" }, Mo = { class: "rw-nowrap" }, No = { class: "num" }, Po = { class: "num" }, Fo = {
	key: 0,
	class: "rw-subline"
}, Io = { class: "rw-col-actions" }, Lo = { class: "rw-actions" }, Ro = {
	key: 0,
	class: "rw-batch-items"
}, zo = { colspan: "7" }, Bo = {
	key: 1,
	class: "rw-table rw-table--nested"
}, Vo = { class: "num" }, Ho = { class: "rw-nowrap" }, Uo = { class: "rw-nowrap" }, Wo = { class: "num" }, Go = { class: "rw-subline" }, Ko = { class: "rw-col-actions" }, qo = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "SepaBatchesView",
	setup(e) {
		let n = ["CORE", "B2B"], r = s0(), a = o0(), o = t(() => a.info?.canEdit === !0), s = M(null), c = M([]), l = M("CORE"), u = M(""), d = M(/* @__PURE__ */ new Set()), m = M(!1), h = M(!1), g = M(""), _ = M(""), v = M([]), y = M(null), b = t(() => (s.value?.items ?? []).filter((e) => e.problem === null && e.scheme === l.value)), ee = t(() => (s.value?.items ?? []).filter((e) => e.problem !== null)), x = M(null), te = M([]), ne = M(!1), re = M(null), ie = t(() => b.value.filter((e) => d.value.has(e.invoiceId)).map((e) => e.invoiceId)), C = t(() => b.value.filter((e) => d.value.has(e.invoiceId)).reduce((e, t) => e + t.totalCents, 0));
		function w(e) {
			return e === "B2B" ? S("rechnungswerk", "Firmenlastschrift") : S("rechnungswerk", "Basislastschrift");
		}
		let ae = aT;
		function oe(e) {
			return e.status === "submitted" && e.submittedAt !== null ? S("rechnungswerk", "am {date} von {user}", {
				date: oT(e.submittedAt),
				user: e.submittedByName ?? e.submittedBy ?? "—"
			}) : e.status === "discarded" && e.discardedAt !== null ? S("rechnungswerk", "am {date} von {user}", {
				date: oT(e.discardedAt),
				user: e.discardedByName ?? e.discardedBy ?? "—"
			}) : "";
		}
		async function se(e) {
			ne.value = !0;
			try {
				let t = (await uS(e)).items;
				x.value === e && (te.value = t);
			} catch (t) {
				x.value === e && (le(t, S("rechnungswerk", "Laden fehlgeschlagen")), te.value = []);
			} finally {
				x.value === e && (ne.value = !1);
			}
		}
		async function T(e) {
			x.value === e.id ? x.value = null : (x.value = e.id, await se(e.id));
		}
		async function ce(e) {
			let t = re.value;
			if (re.value = null, t !== null) {
				h.value = !0, g.value = "", _.value = "";
				try {
					_.value = await gS(t.invoiceId, t.number, e);
				} catch (e) {
					le(e, S("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					h.value = !1;
				}
				await ge();
			}
		}
		function le(e, t) {
			g.value = e.message ?? t;
		}
		async function ue() {
			m.value = !0;
			try {
				let e = await cS(u.value);
				s.value = e, u.value = e.until, d.value = new Set(e.items.filter((e) => e.problem === null).map((e) => e.invoiceId));
			} catch (e) {
				le(e, S("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				m.value = !1;
			}
		}
		async function de() {
			try {
				c.value = await lS();
			} catch (e) {
				le(e, S("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}
		let fe = t(() => {
			switch (y.value?.kind) {
				case "submit": return S("rechnungswerk", "Als eingereicht markieren");
				case "discard": return S("rechnungswerk", "Sammeldatei verwerfen");
				default: return S("rechnungswerk", "Sammeldatei erzeugen");
			}
		}), pe = t(() => {
			let e = y.value;
			return e === null ? "" : e.kind === "create" ? S("rechnungswerk", "In eine Sammeldatei übernehmen? Anzahl: {count}, Summe: {sum}, {scheme}. Die Rechnungen sind danach eingeplant und lassen sich erst wieder stornieren, wenn die Datei verworfen ist.", {
				count: ie.value.length,
				sum: $(C.value),
				scheme: w(l.value)
			}) : e.kind === "submit" ? S("rechnungswerk", "Erst markieren, wenn die Datei bei der Bank hochgeladen ist. Danach zählt der Einzug am Mandat, letztmalige und einmalige Mandate enden, und die Datei lässt sich nicht mehr verwerfen.") : S("rechnungswerk", "Nur verwerfen, wenn die Datei nicht bei der Bank eingereicht wurde. Die Rechnungen sind danach wieder fällig; ein erneutes Einreichen der alten Datei würde doppelt einziehen.");
		}), E = t(() => {
			switch (y.value?.kind) {
				case "submit": return S("rechnungswerk", "Eingereicht");
				case "discard": return S("rechnungswerk", "Verwerfen");
				default: return S("rechnungswerk", "Erzeugen");
			}
		});
		async function he() {
			let e = y.value;
			if (y.value = null, e !== null) {
				h.value = !0, g.value = "", _.value = "", v.value = [];
				try {
					if (e.kind === "create") {
						let e = await dS(ie.value, l.value);
						v.value = e.skipped, _.value = S("rechnungswerk", "Sammeldatei erzeugt, Anzahl Lastschriften: {count}. Jetzt herunterladen und bei der Bank einreichen.", { count: e.batch.txCount });
					} else if (e.kind === "submit") {
						let t = await fS(e.batch.id), n = Array.isArray(t.warnings) ? [] : t.warnings.revokedMandates ?? [];
						_.value = n.length > 0 ? S("rechnungswerk", "Als eingereicht markiert. Achtung, inzwischen widerrufen oder verfallen: {mandates}. Diese Einzüge bitte mit der Bank klären.", { mandates: n.join(", ") }) : S("rechnungswerk", "Als eingereicht markiert.");
					} else await pS(e.batch.id), _.value = S("rechnungswerk", "Sammeldatei verworfen. Die Rechnungen sind wieder fällig.");
				} catch (e) {
					le(e, S("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					h.value = !1;
				}
				await ge();
			}
		}
		async function ge() {
			await Promise.all(r ? [ue(), de()] : [de()]), x.value !== null && await se(x.value);
		}
		return vt(async () => {
			await Promise.all(r ? [ue(), de()] : [de()]);
		}), (e, t) => {
			let a = p("router-link");
			return O(), U("div", Li, [
				L("div", Ri, [L("h2", null, K(W(S)("rechnungswerk", "Lastschriften")), 1)]),
				g.value ? (O(), q(W(Q), {
					key: 0,
					type: "error",
					text: g.value
				}, null, 8, ["text"])) : B("", !0),
				_.value ? (O(), q(W(Q), {
					key: 1,
					type: "success",
					text: _.value
				}, null, 8, ["text"])) : B("", !0),
				v.value.length > 0 ? (O(), q(W(Q), {
					key: 2,
					type: "warning",
					text: W(S)("rechnungswerk", "Nicht in die Datei aufgenommen:")
				}, {
					default: X(() => [L("ul", zi, [(O(!0), U(P, null, Y(v.value, (e) => (O(), U("li", { key: e.invoiceId }, K(e.number ?? `#${e.invoiceId}`) + ": " + K(e.message), 1))), 128))])]),
					_: 1
				}, 8, ["text"])) : B("", !0),
				W(r) ? B("", !0) : (O(), q(W(Q), {
					key: 3,
					type: "warning",
					text: W(S)("rechnungswerk", "Neue Sammeldateien erfordern eine aktive WerkPlus-Lizenz. Offene Dateien lassen sich weiter herunterladen, als eingereicht markieren oder verwerfen.")
				}, null, 8, ["text"])),
				W(r) ? (O(), U(P, { key: 4 }, [L("section", Bi, [
					L("h3", null, K(W(S)("rechnungswerk", "Fällige Lastschriften")), 1),
					(O(!0), U(P, null, Y(s.value?.blocking ?? [], (e) => (O(), q(W(Q), {
						key: e,
						type: "error",
						text: e
					}, null, 8, ["text"]))), 128)),
					L("div", Vi, [L("div", {
						class: "rw-seg",
						role: "group",
						"aria-label": W(S)("rechnungswerk", "Lastschriftart")
					}, [(O(), U(P, null, Y(n, (e) => L("button", {
						key: e,
						type: "button",
						"data-scheme": e,
						class: R(["rw-seg__btn", { active: l.value === e }]),
						"aria-pressed": l.value === e,
						onClick: (t) => l.value = e
					}, K(w(e)), 11, Ui)), 64))], 8, Hi), L("label", Wi, [L("span", null, K(W(S)("rechnungswerk", "Fällig bis")), 1), i(L("input", {
						"onUpdate:modelValue": t[0] ||= (e) => u.value = e,
						class: "rw-input rw-until",
						type: "date",
						onChange: ue
					}, null, 544), [[H, u.value]])])]),
					L("p", Gi, K(W(S)("rechnungswerk", "Eingezogen wird am Fälligkeitstag, frühestens am {date} (Einreichungsvorlauf). Eine Datei enthält nur eine Lastschriftart.", { date: W(ae)(s.value?.earliestCollection ?? null) })), 1),
					m.value && !s.value ? (O(), q(W(we), {
						key: 0,
						size: 32
					})) : b.value.length === 0 ? (O(), U("p", Ki, K(W(S)("rechnungswerk", "Keine fälligen Lastschriften dieser Art.")), 1)) : (O(), U("div", qi, [L("table", Ji, [L("thead", null, [L("tr", null, [
						L("th", Yi, [L("span", Xi, K(W(S)("rechnungswerk", "Auswahl")), 1)]),
						L("th", null, K(W(S)("rechnungswerk", "Nummer")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Empfänger")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Mandat")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Fällig")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Einzug")), 1),
						L("th", Zi, K(W(S)("rechnungswerk", "Betrag")), 1)
					])]), L("tbody", Qi, [(O(!0), U(P, null, Y(b.value, (e) => (O(), U("tr", { key: e.invoiceId }, [
						L("td", $i, [L("input", {
							type: "checkbox",
							checked: d.value.has(e.invoiceId),
							disabled: !o.value,
							"aria-label": W(S)("rechnungswerk", "Rechnung {number} einziehen", { number: e.number ?? "" }),
							onChange: (t) => function(e, t) {
								let n = new Set(d.value);
								t ? n.add(e) : n.delete(e), d.value = n;
							}(e.invoiceId, t.target.checked)
						}, null, 40, Da)]),
						L("td", Oa, K(e.number), 1),
						L("td", null, K(e.recipientName ?? "—"), 1),
						L("td", ka, [F(K(e.mandateReference ?? "—") + " ", 1), e.sequenceType && e.sequenceType !== "RCUR" ? (O(), U("div", Aa, K(e.sequenceType === "FNAL" ? S("rechnungswerk", "Letztmalig, beendet das Mandat") : S("rechnungswerk", "Einmalig, beendet das Mandat")), 1)) : B("", !0)]),
						L("td", ja, K(W(ae)(e.dueDate)), 1),
						L("td", Ma, [F(K(W(ae)(e.collectionDate)) + " ", 1), e.dueDate && e.collectionDate > e.dueDate ? (O(), U(P, { key: 0 }, [L("span", {
							class: "rw-later",
							"aria-hidden": "true",
							title: W(S)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")
						}, "*", 8, Na), L("span", Pa, K(W(S)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")), 1)], 64)) : B("", !0)]),
						L("td", Fa, K(W($)(e.totalCents)), 1)
					]))), 128))])])])),
					L("div", Ia, [L("span", La, [F(K(W(S)("rechnungswerk", "{count} ausgewählt:", { count: ie.value.length })) + " ", 1), L("strong", null, K(W($)(C.value)), 1)]), o.value ? (O(), q(W(J), {
						key: 0,
						class: "rw-create",
						variant: "primary",
						disabled: ie.value.length === 0 || (s.value?.blocking.length ?? 0) > 0 || h.value,
						onClick: t[1] ||= (e) => y.value = { kind: "create" }
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Sammeldatei erzeugen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : B("", !0)])
				]), ee.value.length > 0 ? (O(), U("section", Ra, [
					L("h3", null, K(W(S)("rechnungswerk", "Probleme")), 1),
					L("p", za, K(W(S)("rechnungswerk", "Diese fälligen Lastschrift-Rechnungen können derzeit nicht eingezogen werden. Der Grund steht in der Zeile.")), 1),
					L("div", Ba, [L("table", Va, [L("thead", null, [L("tr", null, [
						L("th", null, K(W(S)("rechnungswerk", "Nummer")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Empfänger")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Mandat")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Fällig")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Grund")), 1),
						L("th", Ha, K(W(S)("rechnungswerk", "Betrag")), 1)
					])]), L("tbody", Ua, [(O(!0), U(P, null, Y(ee.value, (e) => (O(), U("tr", { key: e.invoiceId }, [
						L("td", Wa, [V(a, {
							class: "rw-doc-link",
							to: {
								name: "invoice-detail",
								params: { id: String(e.invoiceId) }
							}
						}, {
							default: X(() => [F(K(e.number), 1)]),
							_: 2
						}, 1032, ["to"])]),
						L("td", null, K(e.recipientName ?? "—"), 1),
						L("td", Ga, K(e.mandateReference ?? "—"), 1),
						L("td", Ka, K(W(ae)(e.dueDate)), 1),
						L("td", qa, K(e.problem?.message), 1),
						L("td", Ja, K(W($)(e.totalCents)), 1)
					]))), 128))])])])
				])) : B("", !0)], 64)) : B("", !0),
				L("section", Ya, [L("h3", null, K(W(S)("rechnungswerk", "Sammeldateien")), 1), c.value.length === 0 ? (O(), U("p", Xa, K(W(S)("rechnungswerk", "Noch keine Sammeldatei erzeugt.")), 1)) : (O(), U("div", Za, [L("table", Qa, [L("thead", null, [L("tr", null, [
					L("th", null, K(W(S)("rechnungswerk", "Erzeugt")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Art")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Einzug")), 1),
					L("th", $a, K(W(S)("rechnungswerk", "Anzahl")), 1),
					L("th", Do, K(W(S)("rechnungswerk", "Summe")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Status")), 1),
					t[4] ||= L("th", { class: "rw-col-actions" }, null, -1)
				])]), L("tbody", Oo, [(O(!0), U(P, null, Y(c.value, (e) => {
					var n;
					return O(), U(P, { key: e.id }, [L("tr", ko, [
						L("td", Ao, [F(K(W(oT)(e.createdAt)) + " ", 1), L("div", jo, K(e.msgId), 1)]),
						L("td", null, K(w(e.scheme)), 1),
						L("td", Mo, K(function(e) {
							let t = ae(e.collectionDateMin);
							return e.collectionDateMax && e.collectionDateMax !== e.collectionDateMin ? `${t} – ${ae(e.collectionDateMax)}` : t;
						}(e)), 1),
						L("td", No, K(e.txCount), 1),
						L("td", Po, K(W($)(e.totalCents)), 1),
						L("td", null, [F(K((n = e.status) === "submitted" ? S("rechnungswerk", "Eingereicht") : n === "discarded" ? S("rechnungswerk", "Verworfen") : S("rechnungswerk", "Offen")) + " ", 1), oe(e) ? (O(), U("div", Fo, K(oe(e)), 1)) : B("", !0)]),
						L("td", Io, [L("div", Lo, [
							V(W(J), {
								class: "rw-positions",
								variant: "tertiary",
								"aria-expanded": x.value === e.id ? "true" : "false",
								"aria-label": x.value === e.id ? W(S)("rechnungswerk", "Positionen ausblenden") : W(S)("rechnungswerk", "Positionen"),
								title: x.value === e.id ? W(S)("rechnungswerk", "Positionen ausblenden") : W(S)("rechnungswerk", "Positionen"),
								onClick: (t) => T(e)
							}, {
								icon: X(() => [x.value === e.id ? (O(), q($r, {
									key: 0,
									size: 20
								})) : (O(), q(Jr, {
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
							e.status === "discarded" ? B("", !0) : (O(), q(W(J), {
								key: 0,
								class: "rw-download",
								variant: "tertiary",
								"aria-label": W(S)("rechnungswerk", "Herunterladen"),
								title: W(S)("rechnungswerk", "Herunterladen"),
								onClick: (t) => W(mS)(e.id)
							}, {
								icon: X(() => [V(Cv, { size: 20 })]),
								_: 1
							}, 8, [
								"aria-label",
								"title",
								"onClick"
							])),
							o.value && e.status === "created" ? (O(), q(W(f), {
								key: 1,
								disabled: h.value,
								"aria-label": W(S)("rechnungswerk", "Aktionen")
							}, {
								default: X(() => [V(W(me), {
									class: "rw-submit",
									closeAfterClick: !0,
									onClick: (t) => y.value = {
										kind: "submit",
										batch: e
									}
								}, {
									icon: X(() => [V(ji, { size: 20 })]),
									default: X(() => [F(" " + K(W(S)("rechnungswerk", "Als eingereicht markieren")), 1)]),
									_: 1
								}, 8, ["onClick"]), V(W(me), {
									class: "rw-discard",
									closeAfterClick: !0,
									onClick: (t) => y.value = {
										kind: "discard",
										batch: e
									}
								}, {
									icon: X(() => [V(Ii, { size: 20 })]),
									default: X(() => [F(" " + K(W(S)("rechnungswerk", "Verwerfen")), 1)]),
									_: 1
								}, 8, ["onClick"])]),
								_: 2
							}, 1032, ["disabled", "aria-label"])) : B("", !0)
						])])
					]), x.value === e.id ? (O(), U("tr", Ro, [L("td", zo, [ne.value ? (O(), q(W(we), {
						key: 0,
						size: 24
					})) : (O(), U("table", Bo, [L("thead", null, [L("tr", null, [
						L("th", null, K(W(S)("rechnungswerk", "Rechnung")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Zahler")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Mandat")), 1),
						L("th", Vo, K(W(S)("rechnungswerk", "Betrag")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Stand")), 1),
						t[5] ||= L("th", { class: "rw-col-actions" }, null, -1)
					])]), L("tbody", null, [(O(!0), U(P, null, Y(te.value, (t) => (O(), U("tr", {
						key: t.id,
						class: "rw-item"
					}, [
						L("td", Ho, [V(a, {
							class: "rw-doc-link",
							to: {
								name: "invoice-detail",
								params: { id: String(t.invoiceId) }
							}
						}, {
							default: X(() => [F(K(t.invoiceNumber), 1)]),
							_: 2
						}, 1032, ["to"])]),
						L("td", null, K(t.debtorName ?? "—"), 1),
						L("td", Uo, K(t.mandateReference), 1),
						L("td", Wo, K(W($)(t.amountCents)), 1),
						L("td", null, [t.status === "returned" ? (O(), U(P, { key: 0 }, [F(K(W(S)("rechnungswerk", "Zurückgegeben")) + " ", 1), L("div", Go, K(function(e) {
							let t = e.returnedAt === null ? "—" : oT(e.returnedAt);
							return e.returnReason ? S("rechnungswerk", "{reason}, erfasst am {date}", {
								reason: e.returnReason,
								date: t
							}) : S("rechnungswerk", "erfasst am {date}", { date: t });
						}(t)), 1)], 64)) : (O(), U(P, { key: 1 }, [F(K(e.status === "submitted" ? W(S)("rechnungswerk", "Eingereicht") : W(S)("rechnungswerk", "In der Datei")), 1)], 64))]),
						L("td", Ko, [o.value && e.status === "submitted" && t.status === "included" ? (O(), q(W(J), {
							key: 0,
							class: "rw-return",
							variant: "tertiary",
							disabled: h.value,
							onClick: (e) => re.value = {
								invoiceId: t.invoiceId,
								number: t.invoiceNumber,
								sequenceType: t.sequenceType
							}
						}, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Als Rücklastschrift erfassen")), 1)]),
							_: 1
						}, 8, ["disabled", "onClick"])) : B("", !0)])
					]))), 128))])]))])])) : B("", !0)], 64);
				}), 128))])])]))]),
				V(th, {
					open: y.value !== null,
					name: fe.value,
					message: pe.value,
					confirmLabel: E.value,
					destructive: y.value?.kind === "discard",
					onClose: t[2] ||= (e) => y.value = null,
					onConfirm: he
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel",
					"destructive"
				]),
				V(sS, {
					open: re.value !== null,
					number: re.value?.number ?? null,
					sequenceType: re.value?.sequenceType ?? null,
					onClose: t[3] ||= (e) => re.value = null,
					onConfirm: ce
				}, null, 8, [
					"open",
					"number",
					"sequenceType"
				])
			]);
		};
	}
}), [["__scopeId", "data-v-a997f564"]]), Jo = wi("order", () => {
	let e = M([]), t = M(!1);
	return {
		orders: e,
		loading: t,
		fetchAll: async function() {
			t.value = !0;
			try {
				e.value = await gw();
			} finally {
				t.value = !1;
			}
		}
	};
}), Yo = { class: "rw-view" }, Xo = { class: "rw-view__head" }, Zo = {
	key: 4,
	class: "rw-table-wrap"
}, Qo = { class: "rw-table" }, $o = { class: "num" }, Ds = { class: "num" }, Os = ["onClick"], ks = { class: "num" }, As = { class: "num" }, js = /* @__PURE__ */ G({
	__name: "OrdersView",
	setup(e) {
		let n = gs(), r = Jo(), i = o0(), a = t(() => i.info?.canEdit === !0), o = !u0(), s = M("");
		return vt(() => {
			r.fetchAll().catch((e) => {
				s.value = e.message ?? S("rechnungswerk", "Laden fehlgeschlagen");
			});
		}), (e, t) => {
			let i = p("router-link");
			return O(), U("div", Yo, [
				L("div", Xo, [L("h2", null, K(W(S)("rechnungswerk", "Aufträge")), 1), a.value && !o ? (O(), q(W(J), {
					key: 0,
					variant: "primary",
					onClick: t[0] ||= (e) => W(n).push({ name: "order-new" })
				}, {
					icon: X(() => [V(vv, { size: 20 })]),
					default: X(() => [F(" " + K(W(S)("rechnungswerk", "Neuer Auftrag")), 1)]),
					_: 1
				})) : B("", !0)]),
				s.value ? (O(), q(W(Q), {
					key: 0,
					type: "error",
					text: s.value
				}, null, 8, ["text"])) : B("", !0),
				o ? (O(), q(W(Q), {
					key: 1,
					type: "info",
					text: W(S)("rechnungswerk", "Neue Aufträge und Abschlagsrechnungen sind Teil von WerkPlus. Angefangene Aufträge kannst du weiter bearbeiten.")
				}, {
					actions: X(() => [V(w_)]),
					_: 1
				}, 8, ["text"])) : B("", !0),
				W(r).loading && W(r).orders.length === 0 ? (O(), q(W(we), {
					key: 2,
					size: 32
				})) : W(r).orders.length === 0 && !s.value ? (O(), q(W(Se), {
					key: 3,
					name: W(S)("rechnungswerk", "Noch keine Aufträge"),
					description: W(S)("rechnungswerk", "Lege einen Auftrag an, um ihn in Abschlägen abzurechnen. Aus einem Angebot geht das auch direkt.")
				}, {
					icon: X(() => [V(fp, { size: 20 })]),
					_: 1
				}, 8, ["name", "description"])) : W(r).orders.length > 0 ? (O(), U("div", Zo, [L("table", Qo, [L("thead", null, [L("tr", null, [
					L("th", null, K(W(S)("rechnungswerk", "Status")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Auftrag")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Kunde")), 1),
					L("th", $o, K(W(S)("rechnungswerk", "Auftragssumme netto")), 1),
					L("th", Ds, K(W(S)("rechnungswerk", "Berechnet netto")), 1)
				])]), L("tbody", null, [(O(!0), U(P, null, Y(W(r).orders, (e) => (O(), U("tr", {
					key: e.id,
					class: "rw-row-clickable",
					onClick: (t) => function(e) {
						n.push({
							name: "order-detail",
							params: { id: String(e) }
						});
					}(e.id)
				}, [
					L("td", null, K(e.orderStatus === "settled" ? W(S)("rechnungswerk", "Abgerechnet") : W(S)("rechnungswerk", "Läuft")), 1),
					L("td", null, [V(i, {
						to: {
							name: "order-detail",
							params: { id: String(e.id) }
						},
						onClick: t[1] ||= j(() => {}, ["stop"])
					}, {
						default: X(() => [F(K(e.orderTitle), 1)]),
						_: 2
					}, 1032, ["to"])]),
					L("td", null, K(e.recipientName ?? "—"), 1),
					L("td", ks, K(W($)(e.subtotalCents)), 1),
					L("td", As, K(W($)(e.finalNetCents ?? e.invoicedNetCents)), 1)
				], 8, Os))), 128))])])])) : B("", !0)
			]);
		};
	}
}), Ms = { class: "rw-advance-fields" }, Ns = { class: "rw-field" }, Ps = ["placeholder"], Fs = { class: "rw-form-row" }, Is = { class: "rw-field" }, Ls = { class: "rw-field" }, Rs = { class: "rw-hint" }, zs = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "AdvanceDialog",
	props: {
		open: { type: Boolean },
		orderNetCents: {},
		remainingCents: {},
		error: {}
	},
	emits: ["close", "confirm"],
	setup(e, { emit: t }) {
		let n = e, r = t, a = M(""), o = M(""), s = M(""), c = M("");
		T([a, s], () => {
			c.value = "";
		}), T(() => n.open, (e) => {
			e && (a.value = "", o.value = "", s.value = "", c.value = "");
		});
		function l() {
			let e = E0(s.value);
			a.value.trim() === "" ? c.value = S("rechnungswerk", "Bitte angeben, wofür der Abschlag ist.") : e === null || e <= 0 ? c.value = S("rechnungswerk", "Bitte einen Betrag über 0 € eingeben, zum Beispiel 1.250,00.") : e > n.remainingCents ? c.value = S("rechnungswerk", "Der Betrag ist höher als der noch nicht berechnete Rest.") : (c.value = "", r("confirm", {
				label: a.value.trim(),
				netInput: s.value
			}));
		}
		return (t, n) => (O(), q(th, {
			open: e.open,
			name: W(S)("rechnungswerk", "Abschlagsrechnung erstellen"),
			message: W(S)("rechnungswerk", "Es entsteht ein Entwurf, den du vor dem Festschreiben noch prüfen kannst."),
			confirmLabel: W(S)("rechnungswerk", "Entwurf erstellen"),
			onClose: n[5] ||= (e) => r("close"),
			onConfirm: l
		}, {
			default: X(() => [L("div", Ms, [
				L("label", Ns, [L("span", null, K(W(S)("rechnungswerk", "Wofür ist der Abschlag?")), 1), i(L("input", {
					"onUpdate:modelValue": n[0] ||= (e) => a.value = e,
					class: "rw-input",
					type: "text",
					maxlength: "255",
					"data-test": "advance-label",
					placeholder: W(S)("rechnungswerk", "z. B. 1. Abschlag nach Baubeginn")
				}, null, 8, Ps), [[H, a.value]])]),
				L("div", Fs, [L("label", Is, [L("span", null, K(W(S)("rechnungswerk", "Prozent der Auftragssumme")), 1), i(L("input", {
					"onUpdate:modelValue": n[1] ||= (e) => o.value = e,
					class: "rw-input num",
					type: "text",
					inputmode: "decimal",
					"data-test": "advance-percent",
					onInput: n[2] ||= (t) => s.value = W(tv)(o.value, e.orderNetCents)
				}, null, 544), [[H, o.value]])]), L("label", Ls, [L("span", null, K(W(S)("rechnungswerk", "Betrag netto in Euro")), 1), i(L("input", {
					"onUpdate:modelValue": n[3] ||= (e) => s.value = e,
					class: "rw-input num",
					type: "text",
					inputmode: "decimal",
					"data-test": "advance-net",
					onInput: n[4] ||= (t) => o.value = W(nv)(s.value, e.orderNetCents)
				}, null, 544), [[H, s.value]])])]),
				L("p", Rs, K(W(S)("rechnungswerk", "Noch nicht berechnet: {amount} netto", { amount: W($)(e.remainingCents) })), 1),
				c.value || e.error ? (O(), q(W(Q), {
					key: 0,
					type: "error",
					text: c.value || e.error
				}, null, 8, ["text"])) : B("", !0)
			])]),
			_: 1
		}, 8, [
			"open",
			"name",
			"message",
			"confirmLabel"
		]));
	}
}), [["__scopeId", "data-v-0c02435e"]]), Bs = { class: "rw-view rw-view--narrow" }, Vs = { class: "rw-order-head" }, Hs = { class: "rw-hint" }, Us = { class: "rw-kpis" }, Ws = { class: "rw-kpi__lab" }, Gs = { class: "rw-kpi__num" }, Ks = { class: "rw-section" }, qs = {
	key: 0,
	class: "rw-hint"
}, Js = {
	key: 1,
	class: "rw-table-wrap"
}, Ys = { class: "rw-table" }, Xs = { class: "num" }, Zs = ["onClick"], Qs = { class: "rw-nowrap" }, $s = {
	key: 0,
	class: "rw-subline"
}, Dc = {
	key: 0,
	class: "rw-subline"
}, Oc = { class: "num" }, kc = {
	key: 0,
	class: "rw-subline"
}, Ac = { class: "rw-col-actions" }, jc = {
	key: 0,
	class: "rw-actions"
}, Mc = { class: "rw-section" }, Nc = { class: "rw-table-wrap" }, Pc = { class: "rw-table" }, Fc = { class: "num" }, Ic = { class: "num" }, Lc = { class: "num" }, Rc = { class: "num" }, zc = { class: "num" }, Bc = { class: "num" }, Vc = { class: "rw-section" }, Hc = {
	key: 1,
	class: "rw-action-bar"
}, Uc = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "OrderView",
	props: { id: {} },
	setup(e) {
		let n = e, r = gs(), i = o0(), a = e3(), o = t(() => i.info?.canEdit === !0), s = !u0(), c = M(null), l = t(() => c.value?.orderStatus === "running"), u = t(() => c.value?.invoices.some((e) => e.billingKind === "final" && e.status !== "cancelled") === !0), d = M(null), f = M(null), m = M(""), h = M(""), g = M(""), _ = M(!1), v = M(0), y = (e) => e.billingKind === "final" && e.totalCents === 0, b = t(() => {
			let e = c.value;
			return e === null ? [] : e.finalNetCents === null ? [
				{
					label: S("rechnungswerk", "Auftragssumme netto"),
					cents: e.subtotalCents
				},
				{
					label: S("rechnungswerk", "Berechnet netto"),
					cents: e.invoicedNetCents
				},
				{
					label: S("rechnungswerk", "Erhalten netto"),
					cents: e.receivedNetCents
				},
				{
					label: S("rechnungswerk", "Noch zu berechnen netto"),
					cents: e.subtotalCents - e.invoicedNetCents
				}
			] : [
				{
					label: S("rechnungswerk", "Auftragssumme netto"),
					cents: e.subtotalCents
				},
				{
					label: S("rechnungswerk", "Endsumme netto"),
					cents: e.finalNetCents
				},
				{
					label: S("rechnungswerk", "Erhaltene Abschläge netto"),
					cents: e.receivedNetCents
				},
				{
					label: S("rechnungswerk", "Rest netto"),
					cents: e.finalNetCents - e.receivedNetCents
				}
			];
		});
		function ee(e) {
			return e.paymentStatus === "paid" ? S("rechnungswerk", "Bezahlt") : e.paymentStatus === "overdue" ? S("rechnungswerk", "Überfällig") : e.paymentStatus === "unpaid" ? S("rechnungswerk", "Offen") : S("rechnungswerk", h4[e.status]);
		}
		function x(e, t) {
			return e.message ?? t;
		}
		let te = !1;
		_r(() => {
			te = !0;
		});
		async function ne() {
			let e = Number(n.id), t = await _w(e);
			e === Number(n.id) && !te && (pm(t.companyId) && a.fetch().catch(() => {}), c.value = t, v.value++);
		}
		T(() => n.id, () => {
			c.value = null, h.value = "", g.value = "", f.value = null, a.fetch().catch(() => {}), ne().catch((e) => {
				h.value = x(e, S("rechnungswerk", "Laden fehlgeschlagen"));
			});
		}, { immediate: !0 });
		function re(e) {
			r.push({
				name: "invoice-detail",
				params: { id: String(e) }
			});
		}
		async function ie(e) {
			if (!_.value) {
				_.value = !0;
				try {
					let t = await Sw(Number(n.id), e);
					t.warnings?.includes("DIRECT_DEBIT_RESET_TO_TRANSFER") && on(S("rechnungswerk", "Der Abschlag wird per Überweisung bezahlt: Das Mandat des Auftrags ist nicht mehr verwendbar.")), re(t.id);
				} catch (e) {
					m.value = x(e, S("rechnungswerk", "Anlegen fehlgeschlagen"));
				} finally {
					_.value = !1;
				}
			}
		}
		async function C() {
			if (!_.value) {
				_.value = !0, h.value = "", g.value = "";
				try {
					let e = await xw(Number(n.id));
					e.warnings?.includes("DIRECT_DEBIT_RESET_TO_TRANSFER") && on(S("rechnungswerk", "Die Schlussrechnung wird per Überweisung bezahlt: Das Mandat des Auftrags ist nicht mehr verwendbar.")), re(e.id);
				} catch (e) {
					h.value = x(e, S("rechnungswerk", "Anlegen fehlgeschlagen"));
				} finally {
					_.value = !1;
				}
			}
		}
		async function w(e) {
			if (!_.value && d.value) {
				_.value = !0;
				try {
					await t4(d.value.id, e.date, e.received), f.value = null, await ce(S("rechnungswerk", "Zahlung erfasst."));
				} catch (e) {
					m.value = x(e, S("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden"));
				} finally {
					_.value = !1;
				}
			}
		}
		let ae = () => se(async (e) => {
			await n4(e);
		}, S("rechnungswerk", "Zahlung zurückgenommen."), S("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden")), oe = () => se(async (e) => {
			(await E2(e)).datevMailSent === null && on(S("rechnungswerk", "Der Stornobeleg konnte nicht an DATEV gesendet werden. Du kannst ihn in der Rechnungsliste öffnen und nachsenden."));
		}, S("rechnungswerk", "Rechnung storniert."), S("rechnungswerk", "Stornieren fehlgeschlagen"));
		async function se(e, t, n) {
			if (f.value = null, !_.value && d.value) {
				_.value = !0;
				try {
					await e(d.value.id), await ce(t);
				} catch (e) {
					g.value = "", h.value = x(e, n);
				} finally {
					_.value = !1;
				}
			}
		}
		async function ce(e) {
			h.value = "", g.value = e;
			try {
				await ne();
			} catch (e) {
				h.value = x(e, S("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}
		async function le() {
			f.value = null, _.value = !0;
			try {
				await bw(Number(n.id)), r.push({ name: "orders" });
			} catch (e) {
				h.value = x(e, S("rechnungswerk", "Löschen fehlgeschlagen"));
			} finally {
				_.value = !1;
			}
		}
		return (e, t) => {
			let n = p("router-link");
			return O(), U("div", Bs, [
				V(W(xn), null, {
					default: X(() => [V(W(ar), {
						name: W(S)("rechnungswerk", "Aufträge"),
						to: { name: "orders" }
					}, null, 8, ["name"]), V(W(ar), { name: c.value?.orderTitle ?? W(S)("rechnungswerk", "Auftrag") }, null, 8, ["name"])]),
					_: 1
				}),
				h.value ? (O(), q(W(Q), {
					key: 0,
					type: "error",
					text: h.value
				}, null, 8, ["text"])) : B("", !0),
				g.value ? (O(), q(W(Q), {
					key: 1,
					type: "success",
					text: g.value
				}, null, 8, ["text"])) : B("", !0),
				!c.value && !h.value ? (O(), q(W(we), {
					key: 2,
					size: 32
				})) : B("", !0),
				c.value ? (O(), U(P, { key: 3 }, [
					L("div", Vs, [L("h2", null, K(c.value.orderTitle), 1), L("p", Hs, [F(K(c.value.recipientName ?? W(S)("rechnungswerk", "Ohne Empfänger")) + " ", 1), c.value.relatedQuoteId && c.value.relatedQuoteNumber ? (O(), U(P, { key: 0 }, [t[9] ||= F(" · ", -1), V(n, {
						class: "rw-doc-link",
						to: {
							name: "quote-detail",
							params: { id: String(c.value.relatedQuoteId) }
						}
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "aus Angebot {number}", { number: c.value.relatedQuoteNumber })), 1)]),
						_: 1
					}, 8, ["to"])], 64)) : B("", !0)])]),
					s ? (O(), q(W(Q), {
						key: 0,
						type: "info",
						text: W(S)("rechnungswerk", "Neue Aufträge und Abschlagsrechnungen sind Teil von WerkPlus. Angefangene Aufträge kannst du weiter bearbeiten.")
					}, {
						actions: X(() => [V(w_)]),
						_: 1
					}, 8, ["text"])) : B("", !0),
					L("div", Us, [(O(!0), U(P, null, Y(b.value, (e) => (O(), U("div", {
						key: e.label,
						class: "rw-kpi"
					}, [L("div", Ws, K(e.label), 1), L("div", Gs, K(W($)(e.cents)), 1)]))), 128))]),
					L("section", Ks, [L("h3", null, K(W(S)("rechnungswerk", "Rechnungen zum Auftrag")), 1), c.value.invoices.length === 0 ? (O(), U("p", qs, K(W(S)("rechnungswerk", "Zu diesem Auftrag gibt es noch keine Rechnung.")), 1)) : (O(), U("div", Js, [L("table", Ys, [L("thead", null, [L("tr", null, [
						L("th", null, K(W(S)("rechnungswerk", "Nummer")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Art")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Status")), 1),
						L("th", Xs, K(W(S)("rechnungswerk", "Brutto")), 1),
						t[10] ||= L("th", { class: "rw-col-actions" }, null, -1)
					])]), L("tbody", null, [(O(!0), U(P, null, Y(c.value.invoices, (e) => (O(), U("tr", {
						key: e.id,
						class: "rw-row-clickable",
						onClick: (t) => re(e.id)
					}, [
						L("td", Qs, [V(n, {
							to: {
								name: "invoice-detail",
								params: { id: String(e.id) }
							},
							onClick: t[0] ||= j(() => {}, ["stop"])
						}, {
							default: X(() => [F(K(e.number ?? W(S)("rechnungswerk", "(Entwurf)")), 1)]),
							_: 2
						}, 1032, ["to"]), e.issueDate ? (O(), U("div", $s, K(W(aT)(e.issueDate)), 1)) : B("", !0)]),
						L("td", null, K(e.billingKind === "final" ? W(S)("rechnungswerk", "Schlussrechnung") : W(S)("rechnungswerk", "Abschlag")), 1),
						L("td", null, [F(K(ee(e)) + " ", 1), e.paymentStatus === "paid" && e.paidAt ? (O(), U("div", Dc, K(W(S)("rechnungswerk", "am {date}", { date: W(aT)(e.paidAt.slice(0, 10)) })), 1)) : B("", !0)]),
						L("td", Oc, [F(K(W($)(e.totalCents)) + " ", 1), e.receivedCents === null ? B("", !0) : (O(), U("div", kc, K(W(S)("rechnungswerk", "erhalten {amount}", { amount: W($)(e.receivedCents) })), 1))]),
						L("td", Ac, [o.value && e.status === "committed" && (l.value || e.billingKind === "final") ? (O(), U("div", jc, [e.paymentStatus !== "paid" || y(e) ? (O(), U(P, { key: 0 }, [y(e) ? B("", !0) : (O(), q(W(J), {
							key: 0,
							variant: "tertiary",
							"data-test": "pay",
							disabled: _.value,
							onClick: j((t) => function(e) {
								d.value = e, m.value = "", f.value = "payment";
							}(e), ["stop"])
						}, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Zahlung erfassen")), 1)]),
							_: 1
						}, 8, ["disabled", "onClick"])), V(W(J), {
							variant: "tertiary",
							"data-test": "cancel",
							disabled: _.value,
							onClick: j((t) => {
								d.value = e, f.value = "cancel";
							}, ["stop"])
						}, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Stornieren")), 1)]),
							_: 1
						}, 8, ["disabled", "onClick"])], 64)) : (O(), q(W(J), {
							key: 1,
							variant: "tertiary",
							"data-test": "unpay",
							disabled: _.value,
							onClick: j((t) => {
								d.value = e, f.value = "unpay";
							}, ["stop"])
						}, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Zahlung zurücknehmen")), 1)]),
							_: 1
						}, 8, ["disabled", "onClick"]))])) : B("", !0)])
					], 8, Zs))), 128))])])]))]),
					L("section", Mc, [L("h3", null, K(W(S)("rechnungswerk", "Vereinbarte Leistungen")), 1), L("div", Nc, [L("table", Pc, [L("thead", null, [L("tr", null, [
						L("th", null, K(W(S)("rechnungswerk", "Bezeichnung")), 1),
						L("th", Fc, K(W(S)("rechnungswerk", "Menge")), 1),
						L("th", Ic, K(W(S)("rechnungswerk", "USt")), 1),
						L("th", Lc, K(W(S)("rechnungswerk", "Summe netto")), 1)
					])]), L("tbody", null, [(O(!0), U(P, null, Y(c.value.items, (e) => (O(), U("tr", { key: e.id }, [
						L("td", null, K(e.name), 1),
						L("td", Rc, K(W(T0)(e.quantity)) + " " + K(e.unitLabel ?? W(S)("rechnungswerk", W(u4)[e.unitCode])), 1),
						L("td", zc, K(W(ov)(e.taxRateBp)), 1),
						L("td", Bc, K(W($)(e.lineTotalCents)), 1)
					]))), 128))])])])]),
					L("section", Vc, [L("h3", null, K(W(S)("rechnungswerk", "Verlauf")), 1), V(aC, {
						documentId: c.value.id,
						documentType: "order",
						refreshKey: v.value
					}, null, 8, ["documentId", "refreshKey"])]),
					o.value ? (O(), U("div", Hc, [
						c.value.invoices.length === 0 ? (O(), q(W(J), {
							key: 0,
							variant: "error",
							"data-test": "delete",
							disabled: _.value,
							onClick: t[1] ||= (e) => f.value = "delete"
						}, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Löschen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0),
						l.value ? (O(), q(W(J), {
							key: 1,
							"data-test": "edit",
							disabled: _.value,
							onClick: t[2] ||= (e) => W(r).push({
								name: "order-edit",
								params: { id: String(c.value.id) }
							})
						}, {
							icon: X(() => [V(oy, { size: 20 })]),
							default: X(() => [F(" " + K(W(S)("rechnungswerk", "Bearbeiten")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0),
						l.value && !u.value && !s && c.value.remainingNetCents > 0 ? (O(), q(W(J), {
							key: 2,
							"data-test": "advance",
							disabled: _.value,
							onClick: t[3] ||= (e) => {
								m.value = "", f.value = "advance";
							}
						}, {
							icon: X(() => [V(vv, { size: 20 })]),
							default: X(() => [F(" " + K(W(S)("rechnungswerk", "Abschlagsrechnung erstellen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0),
						l.value && !u.value && (c.value.started || !s) ? (O(), q(W(J), {
							key: 3,
							variant: "primary",
							"data-test": "final",
							disabled: _.value,
							onClick: C
						}, {
							icon: X(() => [V(rf, { size: 20 })]),
							default: X(() => [F(" " + K(W(S)("rechnungswerk", "Schlussrechnung erstellen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0)
					])) : B("", !0),
					V(zs, {
						open: f.value === "advance",
						orderNetCents: c.value.subtotalCents,
						remainingCents: c.value.remainingNetCents,
						error: m.value,
						onClose: t[4] ||= (e) => f.value = null,
						onConfirm: ie
					}, null, 8, [
						"open",
						"orderNetCents",
						"remainingCents",
						"error"
					]),
					V(fv, {
						invoice: f.value === "payment" ? d.value : null,
						today: W(a).settings?.today ?? "",
						error: m.value,
						onClose: t[5] ||= (e) => f.value = null,
						onConfirm: w
					}, null, 8, [
						"invoice",
						"today",
						"error"
					]),
					V(th, {
						open: f.value === "unpay",
						name: W(S)("rechnungswerk", "Zahlung zurücknehmen"),
						message: W(S)("rechnungswerk", "Die Rechnung gilt danach wieder als offen, der erfasste Betrag wird entfernt."),
						confirmLabel: W(S)("rechnungswerk", "Zurücknehmen"),
						onClose: t[6] ||= (e) => f.value = null,
						onConfirm: ae
					}, null, 8, [
						"open",
						"name",
						"message",
						"confirmLabel"
					]),
					V(th, {
						open: f.value === "cancel",
						name: W(S)("rechnungswerk", "Rechnung stornieren"),
						message: d.value?.billingKind === "final" ? W(S)("rechnungswerk", "Es wird ein Stornobeleg erstellt. Danach kannst du die Abschläge wieder ändern und eine neue Schlussrechnung schreiben.") : W(S)("rechnungswerk", "Es wird ein Stornobeleg erstellt. Der Betrag gilt danach als nicht berechnet."),
						confirmLabel: W(S)("rechnungswerk", "Stornorechnung erstellen"),
						destructive: "",
						onClose: t[7] ||= (e) => f.value = null,
						onConfirm: oe
					}, null, 8, [
						"open",
						"name",
						"message",
						"confirmLabel"
					]),
					V(th, {
						open: f.value === "delete",
						name: W(S)("rechnungswerk", "Auftrag löschen"),
						message: W(S)("rechnungswerk", "Diesen Auftrag wirklich löschen?"),
						confirmLabel: W(S)("rechnungswerk", "Löschen"),
						destructive: "",
						onClose: t[8] ||= (e) => f.value = null,
						onConfirm: le
					}, null, 8, [
						"open",
						"name",
						"message",
						"confirmLabel"
					])
				], 64)) : B("", !0)
			]);
		};
	}
}), [["__scopeId", "data-v-03f91a67"]]), Wc = { class: "rw-view" }, Gc = { class: "rw-view__head" }, Kc = {
	key: 5,
	class: "rw-table-wrap"
}, qc = { class: "rw-table" }, Jc = { class: "num" }, Yc = ["onClick"], Xc = {
	key: 0,
	class: "rw-status-note"
}, Zc = {
	key: 1,
	class: "rw-status-note"
}, Qc = {
	key: 2,
	class: "rw-status-note"
}, $c = { class: "num" }, Dl = { class: "rw-col-actions" }, Ol = {
	key: 0,
	class: "rw-actions"
}, kl = { class: "rw-resume-choice" }, Al = /*#__PURE__*/ Z(/* @__PURE__ */ G({
	__name: "RecurringView",
	setup(e) {
		let n = gs(), r = iw(), a = o0(), o = t(() => !l0()), s = t(() => a.info?.canEdit === !0), c = t(() => s.value && !o.value), l = M(""), u = M(!1), d = M(""), f = M(null), p = M(null), m = M(!1), h = (e) => ({
			active: S("rechnungswerk", "Aktiv"),
			paused: S("rechnungswerk", "Angehalten"),
			ended: S("rechnungswerk", "Beendet")
		})[e], g = (e) => e === 1 ? S("rechnungswerk", "monatlich") : e === 3 ? S("rechnungswerk", "vierteljährlich") : e === 6 ? S("rechnungswerk", "halbjährlich") : S("rechnungswerk", "jährlich"), _ = (e) => ({
			draft: S("rechnungswerk", "Nur Entwürfe"),
			commit: S("rechnungswerk", "Festschreiben"),
			commit_send: S("rechnungswerk", "Festschreiben und senden")
		})[e];
		function v() {
			c.value && n.push({ name: "recurring-new" });
		}
		function b() {
			f.value = null, p.value = null;
		}
		function ee(e, t) {
			let n = e;
			l.value = n.message ?? t, u.value = n.werkplusLimit === !0;
		}
		async function x() {
			if (p.value) try {
				await r.pause(p.value.id), d.value = S("rechnungswerk", "Serie angehalten."), b();
			} catch (e) {
				ee(e, S("rechnungswerk", "Anhalten fehlgeschlagen"));
			}
		}
		async function te() {
			if (p.value) try {
				await r.resume(p.value.id, m.value), d.value = S("rechnungswerk", "Serie fortgesetzt."), b();
			} catch (e) {
				ee(e, S("rechnungswerk", "Fortsetzen fehlgeschlagen"));
			}
		}
		async function ne() {
			if (p.value) try {
				await r.end(p.value.id), d.value = S("rechnungswerk", "Serie beendet."), b();
			} catch (e) {
				ee(e, S("rechnungswerk", "Beenden fehlgeschlagen"));
			}
		}
		async function re() {
			if (p.value) try {
				await r.remove(p.value.id), d.value = S("rechnungswerk", "Serie gelöscht."), b();
			} catch (e) {
				ee(e, S("rechnungswerk", "Löschen fehlgeschlagen"));
			}
		}
		return vt(() => {
			r.fetchAll().catch((e) => ee(e, S("rechnungswerk", "Laden fehlgeschlagen")));
		}), (e, t) => (O(), U("div", Wc, [
			L("div", Gc, [L("h2", null, K(W(S)("rechnungswerk", "Serienrechnungen")), 1), c.value ? (O(), q(W(J), {
				key: 0,
				variant: "primary",
				onClick: v
			}, {
				default: X(() => [F(K(W(S)("rechnungswerk", "Serie anlegen")), 1)]),
				_: 1
			})) : B("", !0)]),
			l.value ? (O(), q(W(Q), {
				key: 0,
				type: "error",
				text: l.value
			}, un({ _: 2 }, [u.value ? {
				name: "actions",
				fn: X(() => [V(w_)]),
				key: "0"
			} : void 0]), 1032, ["text"])) : B("", !0),
			o.value ? (O(), q(W(Q), {
				key: 1,
				type: "info",
				text: W(S)("rechnungswerk", "Serienrechnungen sind Teil von WerkPlus. Der geplante Lauf ist pausiert.")
			}, {
				actions: X(() => [V(w_)]),
				_: 1
			}, 8, ["text"])) : B("", !0),
			d.value ? (O(), q(W(Q), {
				key: 2,
				type: "success",
				text: d.value
			}, null, 8, ["text"])) : B("", !0),
			W(r).loading && W(r).series.length === 0 ? (O(), q(W(we), {
				key: 3,
				size: 32
			})) : !W(r).loading && W(r).series.length === 0 ? (O(), q(W(Se), {
				key: 4,
				name: W(S)("rechnungswerk", "Noch keine Serienrechnungen"),
				description: W(S)("rechnungswerk", "Lege eine Serie aus einer Rechnungsvorlage an. Zu jedem Termin entsteht automatisch eine Rechnung, als Entwurf zur Prüfung oder gleich festgeschrieben.")
			}, {
				icon: X(() => [V(_p, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : W(r).series.length > 0 ? (O(), U("div", Kc, [L("table", qc, [L("thead", null, [L("tr", null, [
				L("th", null, K(W(S)("rechnungswerk", "Status")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Name")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Empfänger")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Intervall")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Nächster Termin")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Modus")), 1),
				L("th", Jc, K(W(S)("rechnungswerk", "Brutto")), 1),
				t[1] ||= L("th", { class: "rw-col-actions" }, null, -1)
			])]), L("tbody", null, [(O(!0), U(P, null, Y(W(r).series, (e) => (O(), U("tr", {
				key: e.id,
				class: "rw-row-clickable rw-recurring-row",
				onClick: (t) => function(e) {
					n.push({
						name: "recurring-detail",
						params: { id: String(e) }
					});
				}(e.id)
			}, [
				L("td", null, [
					F(K(h(e.status)) + " ", 1),
					e.status === "paused" && e.pauseReason === "owner_no_access" ? (O(), U("span", Xc, K(W(S)("rechnungswerk", "Zuständige Person ohne Zugriff")), 1)) : B("", !0),
					e.lastErrorCode ? (O(), U("span", Zc, K(W(S)("rechnungswerk", "Letzter Lauf fehlgeschlagen")), 1)) : B("", !0),
					e.openFailure ? (O(), U("span", Qc, K(e.openFailure === "commit_failed" ? W(S)("rechnungswerk", "Festschreiben gescheitert") : W(S)("rechnungswerk", "Versand gescheitert")), 1)) : B("", !0)
				]),
				L("td", null, K(e.name), 1),
				L("td", null, K(e.template.recipientName ?? W(S)("rechnungswerk", "Ohne Empfänger")), 1),
				L("td", null, K(g(e.intervalMonths)), 1),
				L("td", null, K(W(aT)(e.nextRunDate)), 1),
				L("td", null, K(_(e.mode)), 1),
				L("td", $c, K(W($)(e.template.totalCents)), 1),
				L("td", Dl, [s.value ? (O(), U("div", Ol, [
					e.status === "active" ? (O(), q(W(J), {
						key: 0,
						variant: "tertiary",
						onClick: j((t) => function(e) {
							p.value = e, f.value = "pause";
						}(e), ["stop"])
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Anhalten")), 1)]),
						_: 1
					}, 8, ["onClick"])) : e.status === "paused" && c.value ? (O(), q(W(J), {
						key: 1,
						variant: "tertiary",
						onClick: j((t) => function(e) {
							c.value && (p.value = e, m.value = !1, f.value = "resume");
						}(e), ["stop"])
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Fortsetzen")), 1)]),
						_: 1
					}, 8, ["onClick"])) : B("", !0),
					e.status !== "ended" && c.value ? (O(), q(W(J), {
						key: 2,
						variant: "tertiary",
						onClick: j((t) => function(e) {
							c.value && (p.value = e, f.value = "end");
						}(e), ["stop"])
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Beenden")), 1)]),
						_: 1
					}, 8, ["onClick"])) : B("", !0),
					V(W(J), {
						variant: "tertiary",
						onClick: j((t) => function(e) {
							p.value = e, f.value = "delete";
						}(e), ["stop"])
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["onClick"])
				])) : B("", !0)])
			], 8, Yc))), 128))])])])) : B("", !0),
			V(th, {
				open: f.value === "pause",
				name: W(S)("rechnungswerk", "Serie anhalten"),
				message: W(S)("rechnungswerk", "Solange die Serie angehalten ist, werden für sie keine Termine vorgemerkt."),
				confirmLabel: W(S)("rechnungswerk", "Anhalten"),
				onClose: b,
				onConfirm: x
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			V(th, {
				open: f.value === "resume",
				name: W(S)("rechnungswerk", "Serie fortsetzen"),
				message: W(S)("rechnungswerk", "Wie sollen verpasste Termine behandelt werden?"),
				confirmLabel: W(S)("rechnungswerk", "Fortsetzen"),
				onClose: b,
				onConfirm: te
			}, {
				default: X(() => [L("label", kl, [i(L("input", {
					"onUpdate:modelValue": t[0] ||= (e) => m.value = e,
					type: "checkbox"
				}, null, 512), [[y, m.value]]), F(" " + K(W(S)("rechnungswerk", "Verpasste Termine als Entwürfe nachholen")), 1)])]),
				_: 1
			}, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			V(th, {
				open: f.value === "end",
				name: W(S)("rechnungswerk", "Serie beenden"),
				message: W(S)("rechnungswerk", "Die Serie wird endgültig beendet. Bereits erzeugte Rechnungen bleiben unverändert."),
				confirmLabel: W(S)("rechnungswerk", "Beenden"),
				destructive: "",
				onClose: b,
				onConfirm: ne
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			V(th, {
				open: f.value === "delete",
				name: W(S)("rechnungswerk", "Serie löschen"),
				message: W(S)("rechnungswerk", "Nur eine Serie ohne bereits erzeugte Läufe kann gelöscht werden."),
				confirmLabel: W(S)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: b,
				onConfirm: re
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-e359f0e1"]]), jl = {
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
}, Ml = ["aria-hidden", "aria-label"], Nl = [
	"fill",
	"width",
	"height"
], Pl = { key: 0 }, Fl = /*#__PURE__*/ Z(jl, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon alert-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", Pl, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16" }, null, -1)], 8, Nl))], 16, Ml);
}]]), Il = {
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
}, Ll = ["aria-hidden", "aria-label"], Rl = [
	"fill",
	"width",
	"height"
], zl = { key: 0 }, Bl = /*#__PURE__*/ Z(Il, [["render", function(e, t, n, r, i, a) {
	return O(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-upload-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(O(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (O(), U("title", zl, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M14,2L20,8V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2H14M18,20V9H13V4H6V20H18M12,12L16,16H13.5V19H10.5V16H8L12,12Z" }, null, -1)], 8, Rl))], 16, Ll);
}]]), Vl = (e, t) => tm("/einvoice-check", e, t), Hl = (e) => Cp(`/invoices/${e}/einvoice-check`);
// src/utils/einvoiceLabels.ts
function Ul(e, t) {
	return t === null || t === "" ? "—" : Object.hasOwn(e, t) ? `${e[t]} (${t})` : t;
}
var Wl = (e) => Ul({
	326: S("rechnungswerk", "Teilrechnung"),
	380: S("rechnungswerk", "Rechnung"),
	381: S("rechnungswerk", "Gutschrift"),
	384: S("rechnungswerk", "Rechnungskorrektur"),
	386: S("rechnungswerk", "Vorauszahlungsrechnung"),
	389: S("rechnungswerk", "Selbst ausgestellte Rechnung"),
	751: S("rechnungswerk", "Rechnungsinformation"),
	875: S("rechnungswerk", "Abschlagsrechnung (Bau)"),
	876: S("rechnungswerk", "Teilschlussrechnung (Bau)"),
	877: S("rechnungswerk", "Schlussrechnung (Bau)")
}, e), Gl = (e) => Ul({
	1: S("rechnungswerk", "Nicht festgelegt"),
	10: S("rechnungswerk", "Bargeld"),
	30: S("rechnungswerk", "Überweisung"),
	42: S("rechnungswerk", "Zahlung auf Bankkonto"),
	48: S("rechnungswerk", "Kartenzahlung"),
	49: S("rechnungswerk", "Lastschrift"),
	57: S("rechnungswerk", "Dauerauftrag"),
	58: S("rechnungswerk", "SEPA-Überweisung"),
	59: S("rechnungswerk", "SEPA-Lastschrift"),
	97: S("rechnungswerk", "Verrechnung"),
	ZZZ: S("rechnungswerk", "Sonstige")
}, e), Kl = (e) => Ul({
	S: S("rechnungswerk", "Regelsteuersatz"),
	Z: S("rechnungswerk", "Nullsatz"),
	E: S("rechnungswerk", "Steuerbefreit"),
	AE: S("rechnungswerk", "Steuerschuldnerschaft des Leistungsempfängers"),
	K: S("rechnungswerk", "Innergemeinschaftliche Lieferung"),
	G: S("rechnungswerk", "Ausfuhr"),
	O: S("rechnungswerk", "Nicht steuerbar"),
	L: S("rechnungswerk", "Kanarische Inseln"),
	M: S("rechnungswerk", "Ceuta und Melilla")
}, e), ql = (e) => Ul({
	C62: S("rechnungswerk", "Stück"),
	H87: S("rechnungswerk", "Stück"),
	XPP: S("rechnungswerk", "Stück"),
	HUR: S("rechnungswerk", "Stunde"),
	MIN: S("rechnungswerk", "Minute"),
	DAY: S("rechnungswerk", "Tag"),
	WEE: S("rechnungswerk", "Woche"),
	MON: S("rechnungswerk", "Monat"),
	ANN: S("rechnungswerk", "Jahr"),
	LS: S("rechnungswerk", "Pauschal"),
	SET: S("rechnungswerk", "Satz"),
	GRM: S("rechnungswerk", "Gramm"),
	KGM: S("rechnungswerk", "kg"),
	TNE: S("rechnungswerk", "Tonne"),
	MTR: S("rechnungswerk", "Meter"),
	KMT: S("rechnungswerk", "Kilometer"),
	MTK: S("rechnungswerk", "m²"),
	MTQ: S("rechnungswerk", "Kubikmeter"),
	LTR: S("rechnungswerk", "Liter"),
	KWH: S("rechnungswerk", "kWh"),
	P1: S("rechnungswerk", "Prozent")
}, e);
function Jl(e) {
	return e === null ? "—" : new Intl.NumberFormat(ge(), {
		style: "percent",
		maximumFractionDigits: 2
	}).format(e / 1e4);
}
function Yl(e) {
	if (e === null) return "—";
	let t = /^(-?)(\d+)(?:\.(\d+))?$/.exec(e);
	if (t === null) return e;
	let n = new Intl.NumberFormat(ge()).formatToParts(1234.5), r = n.find((e) => e.type === "group")?.value ?? "", i = n.find((e) => e.type === "decimal")?.value ?? ",", a = t[2].replace(/\B(?=(\d{3})+(?!\d))/g, r);
	return t[1] + a + (t[3] ? i + t[3] : "");
}
function Xl(e) {
	return e === null ? "—" : /^\d{4}-\d{2}-\d{2}$/.test(e) && !Number.isNaN(Date.parse(e + "T00:00:00Z")) ? aT(e) : e;
}
// src/views/EInvoiceCheckView.vue?vue&type=script&setup=true&lang.ts
var Zl = { class: "rw-view" }, Ql = { class: "rw-view__head" }, $l = { class: "rw-section" }, Du = { class: "rw-hint" }, Ou = ["aria-label"], ku = {
	class: "rw-section",
	"data-test": "findings"
}, Au = {
	key: 0,
	class: "rw-hint"
}, ju = { class: "rw-einv-findings" }, Mu = {
	key: 0,
	class: "rw-einv-rule"
}, Nu = {
	key: 0,
	class: "rw-einv-rule"
}, Pu = { class: "rw-hint" }, Fu = { class: "rw-section" }, Iu = { class: "rw-einv-facts" }, Lu = {
	key: 0,
	class: "rw-einv-term"
}, Ru = { class: "rw-einv-parties" }, zu = { class: "rw-einv-facts" }, Bu = {
	key: 0,
	class: "rw-einv-term"
}, Vu = { class: "rw-section" }, Hu = { class: "rw-einv-facts" }, Uu = {
	key: 0,
	class: "rw-einv-term"
}, Wu = {
	class: "rw-section",
	"data-test": "lines"
}, Gu = {
	key: 0,
	class: "rw-hint"
}, Ku = {
	key: 1,
	class: "rw-table-wrap"
}, qu = { class: "rw-table" }, Ju = { class: "num" }, Yu = { class: "num" }, Xu = { class: "num" }, Zu = {
	key: 0,
	class: "rw-subline"
}, Qu = { class: "num" }, $u = { class: "num" }, Dd = { class: "num" }, Od = {
	key: 0,
	class: "rw-section"
}, kd = { class: "rw-table-wrap" }, Ad = { class: "rw-table" }, jd = { class: "num" }, Md = { class: "num" }, Nd = { class: "rw-section" }, Pd = {
	key: 0,
	class: "rw-hint"
}, Fd = {
	key: 1,
	class: "rw-table-wrap"
}, Id = { class: "rw-table" }, Ld = { class: "num" }, Rd = { class: "num" }, zd = { class: "num" }, Bd = { class: "num" }, Vd = {
	class: "rw-section",
	"data-test": "totals"
}, Hd = { class: "rw-einv-facts" }, Ud = {
	key: 0,
	class: "rw-einv-term"
}, Wd = { class: "rw-einv-amount" }, Gd = [
	{
		path: "/",
		redirect: { name: "invoices" }
	},
	{
		path: "/invoices",
		name: "invoices",
		component: p6
	},
	{
		path: "/invoices/new",
		name: "invoice-new",
		component: dM
	},
	{
		path: "/invoices/:id",
		name: "invoice-detail",
		component: dM,
		props: !0
	},
	{
		path: "/quotes",
		name: "quotes",
		component: tN
	},
	{
		path: "/quotes/new",
		name: "quote-new",
		component: dM
	},
	{
		path: "/quotes/:id",
		name: "quote-detail",
		component: dM,
		props: !0
	},
	{
		path: "/orders",
		name: "orders",
		component: js
	},
	{
		path: "/orders/new",
		name: "order-new",
		component: dM
	},
	{
		path: "/orders/:id",
		name: "order-detail",
		component: Uc,
		props: !0
	},
	{
		path: "/orders/:id/edit",
		name: "order-edit",
		component: dM,
		props: !0
	},
	{
		path: "/recurring",
		name: "recurring",
		component: Al
	},
	{
		path: "/recurring/new",
		name: "recurring-new",
		component: dM
	},
	{
		path: "/recurring/:id",
		name: "recurring-detail",
		component: dM,
		props: !0
	},
	{
		path: "/sepa-batches",
		name: "sepa-batches",
		component: qo
	},
	{
		path: "/customers",
		name: "customers",
		component: sV
	},
	{
		path: "/reports",
		name: "reports",
		component: bI
	},
	{
		path: "/einvoice-check",
		name: "einvoice-check",
		component: /* @__PURE__ */ Z(/* @__PURE__ */ G({
			__name: "EInvoiceCheckView",
			setup(e) {
				let n = _s(), r = M(null), i = M(null), a = M(!1), o = M(""), s = M(!1), c = (e) => e == null || e === "" ? "—" : e;
				function l(e) {
					if (e === null) return "—";
					let t = i.value?.invoice.document.currency ?? "", n = /^[A-Z]{3}$/.test(t) ? {
						style: "currency",
						currency: t
					} : { minimumFractionDigits: 2 };
					return new Intl.NumberFormat(void 0, n).format(e / 100);
				}
				let u = t(() => new Set((i.value?.errors ?? []).flatMap((e) => e.fields))), d = (e) => e.split(", ").some((e) => u.value.has(e)), f = t(() => i.value ? i.value.valid ? S("rechnungswerk", "Keine Fehler gefunden") : S("rechnungswerk", "{count} Fehler gefunden", { count: String(i.value.errors.length) }) : ""), p = t(() => {
					let e = i.value;
					if (!e) return "";
					let t = e.format === "pdf" ? S("rechnungswerk", "PDF mit eingebetteter E-Rechnung") : S("rechnungswerk", "XML-Datei"), n = [`${e.fileName} · ${t} · ${e.syntax} · ${e.profile.label}`];
					return e.warnings.length > 0 && n.push(S("rechnungswerk", "Hinweise: {count}", { count: String(e.warnings.length) })), n.join(" · ");
				}), m = t(() => {
					let e = i.value?.invoice.document;
					if (!e) return [];
					let t = e.periodStart || e.periodEnd ? `${Xl(e.periodStart)} – ${Xl(e.periodEnd)}` : "—";
					return [
						{
							label: S("rechnungswerk", "Rechnungsnummer"),
							terms: "BT-1",
							value: c(e.number)
						},
						{
							label: S("rechnungswerk", "Rechnungsdatum"),
							terms: "BT-2",
							value: Xl(e.issueDate)
						},
						{
							label: S("rechnungswerk", "Rechnungstyp"),
							terms: "BT-3",
							value: Wl(e.typeCode)
						},
						{
							label: S("rechnungswerk", "Währung"),
							terms: "BT-5",
							value: c(e.currency)
						},
						{
							label: S("rechnungswerk", "Fälligkeitsdatum"),
							terms: "BT-9",
							value: Xl(e.dueDate)
						},
						{
							label: S("rechnungswerk", "Käuferreferenz (Leitweg-ID)"),
							terms: "BT-10",
							value: c(e.buyerReference)
						},
						{
							label: S("rechnungswerk", "Vertragsnummer"),
							terms: "BT-12",
							value: c(e.contractReference)
						},
						{
							label: S("rechnungswerk", "Bestellnummer"),
							terms: "BT-13",
							value: c(e.orderReference)
						},
						{
							label: S("rechnungswerk", "Zahlungsbedingungen"),
							terms: "BT-20",
							value: c(e.paymentTerms)
						},
						{
							label: S("rechnungswerk", "Bemerkungen"),
							terms: "BT-22",
							value: e.notes.length > 0 ? e.notes.join(" / ") : "—"
						},
						{
							label: S("rechnungswerk", "Spezifikation"),
							terms: "BT-24",
							value: c(e.specificationId)
						},
						{
							label: S("rechnungswerk", "Vorausgehende Rechnung"),
							terms: "BT-25",
							value: c(e.precedingInvoice)
						},
						{
							label: S("rechnungswerk", "Lieferdatum"),
							terms: "BT-72",
							value: Xl(e.deliveryDate)
						},
						{
							label: S("rechnungswerk", "Leistungszeitraum"),
							terms: "BT-73, BT-74",
							value: t
						}
					];
				});
				function h(e, t) {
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
							label: S("rechnungswerk", "Name"),
							terms: n("BT-27", "BT-44"),
							value: c(e.name)
						},
						{
							label: S("rechnungswerk", "Handelsname"),
							terms: n("BT-28", "BT-45"),
							value: c(e.tradingName)
						},
						{
							label: S("rechnungswerk", "Anschrift"),
							terms: n("BG-5", "BG-8"),
							value: c(r)
						},
						{
							label: S("rechnungswerk", "USt-IdNr."),
							terms: n("BT-31", "BT-48"),
							value: c(e.vatId)
						},
						...t ? [{
							label: S("rechnungswerk", "Steuernummer"),
							terms: "BT-32",
							value: c(e.taxNumber)
						}] : [],
						{
							label: S("rechnungswerk", "Kennung"),
							terms: n("BT-29", "BT-46"),
							value: c(e.id)
						},
						{
							label: S("rechnungswerk", "Registernummer"),
							terms: n("BT-30", "BT-47"),
							value: c(e.legalId)
						},
						{
							label: S("rechnungswerk", "Elektronische Adresse"),
							terms: n("BT-34", "BT-49"),
							value: c(e.electronicAddress)
						},
						{
							label: S("rechnungswerk", "Kontakt"),
							terms: n("BG-6", "BG-9"),
							value: c(i)
						}
					];
				}
				let g = t(() => {
					let e = i.value?.invoice;
					return e ? [{
						title: S("rechnungswerk", "Verkäufer"),
						rows: h(e.seller, !0)
					}, {
						title: S("rechnungswerk", "Käufer"),
						rows: h(e.buyer, !1)
					}] : [];
				}), _ = t(() => {
					let e = i.value?.invoice.payment;
					return e ? [
						{
							label: S("rechnungswerk", "Zahlungsart"),
							terms: "BT-81",
							value: Gl(e.meansCode)
						},
						{
							label: S("rechnungswerk", "Verwendungszweck"),
							terms: "BT-83",
							value: c(e.remittanceInformation)
						},
						{
							label: S("rechnungswerk", "IBAN"),
							terms: "BT-84",
							value: c(e.iban)
						},
						{
							label: S("rechnungswerk", "Kontoinhaber"),
							terms: "BT-85",
							value: c(e.accountName)
						},
						{
							label: S("rechnungswerk", "BIC"),
							terms: "BT-86",
							value: c(e.bic)
						},
						{
							label: S("rechnungswerk", "Mandatsreferenz"),
							terms: "BT-89",
							value: c(e.mandateReference)
						},
						{
							label: S("rechnungswerk", "Gläubiger-ID"),
							terms: "BT-90",
							value: c(e.creditorId)
						},
						{
							label: S("rechnungswerk", "Belastetes Konto"),
							terms: "BT-91",
							value: c(e.debitedAccount)
						}
					] : [];
				}), v = t(() => {
					let e = i.value?.invoice.totals;
					return e ? [
						{
							label: S("rechnungswerk", "Summe der Positionen"),
							terms: "BT-106",
							value: l(e.lineTotalCents)
						},
						{
							label: S("rechnungswerk", "Nachlässe"),
							terms: "BT-107",
							value: l(e.allowanceTotalCents)
						},
						{
							label: S("rechnungswerk", "Zuschläge"),
							terms: "BT-108",
							value: l(e.chargeTotalCents)
						},
						{
							label: S("rechnungswerk", "Gesamt netto"),
							terms: "BT-109",
							value: l(e.taxBasisTotalCents)
						},
						{
							label: S("rechnungswerk", "Umsatzsteuer"),
							terms: "BT-110",
							value: l(e.taxTotalCents)
						},
						{
							label: S("rechnungswerk", "Gesamt brutto"),
							terms: "BT-112",
							value: l(e.grandTotalCents)
						},
						{
							label: S("rechnungswerk", "Vorauszahlungen"),
							terms: "BT-113",
							value: l(e.prepaidCents)
						},
						{
							label: S("rechnungswerk", "Rundung"),
							terms: "BT-114",
							value: l(e.roundingCents)
						},
						{
							label: S("rechnungswerk", "Fälliger Betrag"),
							terms: "BT-115",
							value: l(e.duePayableCents)
						}
					] : [];
				});
				function y() {
					r.value?.click();
				}
				function b(e) {
					let t = e.target, n = t.files?.[0];
					t.value = "", n && te(() => Vl(n));
				}
				function ee(e) {
					s.value = !1;
					let t = e.dataTransfer?.files?.[0];
					t && te(() => Vl(t));
				}
				let x = 0;
				async function te(e) {
					let t = ++x;
					a.value = !0, o.value = "", i.value = null;
					try {
						let n = await e();
						t === x && (i.value = n);
					} catch (e) {
						t === x && (o.value = e.message ?? S("rechnungswerk", "Die Prüfung ist fehlgeschlagen."));
					} finally {
						t === x && (a.value = !1);
					}
				}
				function ne() {
					let e = Number(n.query.invoice);
					Number.isInteger(e) && e > 0 && te(() => Hl(e));
				}
				return vt(ne), T(() => n.query.invoice, ne), (e, t) => (O(), U("div", Zl, [
					L("div", Ql, [L("h2", null, K(W(S)("rechnungswerk", "E-Rechnung prüfen")), 1)]),
					L("section", $l, [
						L("h3", null, K(W(S)("rechnungswerk", "Datei")), 1),
						L("p", Du, K(W(S)("rechnungswerk", "Prüfe eine erhaltene oder eigene E-Rechnung: ZUGFeRD- bzw. Factur-X-PDF oder XRechnung als XML (CII oder UBL). Die Datei wird nur geprüft und nicht gespeichert.")), 1),
						L("div", {
							class: R(["rw-einv-drop", { "rw-einv-drop--active": s.value }]),
							"data-test": "drop",
							onDragover: t[0] ||= j((e) => s.value = !0, ["prevent"]),
							onDragleave: t[1] ||= j((e) => s.value = !1, ["prevent"]),
							onDrop: j(ee, ["prevent"])
						}, [
							V(Bl, { size: 20 }),
							L("span", null, K(W(S)("rechnungswerk", "Datei hierher ziehen oder")), 1),
							V(W(J), {
								disabled: a.value,
								onClick: y
							}, {
								default: X(() => [F(K(W(S)("rechnungswerk", "Datei auswählen")), 1)]),
								_: 1
							}, 8, ["disabled"]),
							L("input", {
								ref_key: "fileInput",
								ref: r,
								class: "rw-einv-file",
								type: "file",
								accept: ".pdf,.xml,application/pdf,application/xml,text/xml",
								"aria-label": W(S)("rechnungswerk", "Datei auswählen"),
								onChange: b
							}, null, 40, Ou)
						], 34)
					]),
					a.value ? (O(), q(W(we), {
						key: 0,
						size: 44,
						class: "rw-einv-loading"
					})) : B("", !0),
					o.value ? (O(), q(W(Q), {
						key: 1,
						type: "error",
						text: o.value
					}, null, 8, ["text"])) : B("", !0),
					i.value && !a.value ? (O(), U(P, { key: 2 }, [
						V(W(Q), {
							type: i.value.valid ? "success" : "error",
							heading: f.value,
							text: p.value
						}, null, 8, [
							"type",
							"heading",
							"text"
						]),
						L("section", ku, [
							L("h3", null, K(W(S)("rechnungswerk", "Prüfergebnis")), 1),
							i.value.errors.length === 0 && i.value.warnings.length === 0 ? (O(), U("p", Au, K(W(S)("rechnungswerk", "Keine Fehler und keine Hinweise.")), 1)) : B("", !0),
							L("ul", ju, [(O(!0), U(P, null, Y(i.value.errors, (e, t) => (O(), U("li", {
								key: `e${t}`,
								class: "rw-einv-finding rw-einv-finding--error"
							}, [
								V(wf, { size: 18 }),
								e.rule ? (O(), U("span", Mu, K(e.rule), 1)) : B("", !0),
								L("span", null, K(e.message), 1)
							]))), 128)), (O(!0), U(P, null, Y(i.value.warnings, (e, t) => (O(), U("li", {
								key: `w${t}`,
								class: "rw-einv-finding rw-einv-finding--warning"
							}, [
								V(Fl, { size: 18 }),
								e.rule ? (O(), U("span", Nu, K(e.rule), 1)) : B("", !0),
								L("span", null, K(e.message), 1)
							]))), 128))]),
							L("p", Pu, K(W(S)("rechnungswerk", "Vorprüfung nach EN 16931 und XRechnung (Pflichtangaben, Rechenregeln, Umsatzsteuer, Schema). Verbindlich ist die Prüfung mit dem KoSIT-Validator.")), 1)
						]),
						L("section", Fu, [L("h3", null, K(W(S)("rechnungswerk", "Dokument")), 1), L("dl", Iu, [(O(!0), U(P, null, Y(m.value, (e) => (O(), U(P, { key: e.label }, [L("dt", { class: R({ "rw-einv-flag": d(e.terms) }) }, [F(K(e.label), 1), e.terms ? (O(), U("span", Lu, K(e.terms), 1)) : B("", !0)], 2), L("dd", null, K(e.value), 1)], 64))), 128))])]),
						L("div", Ru, [(O(!0), U(P, null, Y(g.value, (e) => (O(), U("section", {
							key: e.title,
							class: "rw-section"
						}, [L("h3", null, K(e.title), 1), L("dl", zu, [(O(!0), U(P, null, Y(e.rows, (e) => (O(), U(P, { key: e.label }, [L("dt", { class: R({ "rw-einv-flag": d(e.terms) }) }, [F(K(e.label), 1), e.terms ? (O(), U("span", Bu, K(e.terms), 1)) : B("", !0)], 2), L("dd", null, K(e.value), 1)], 64))), 128))])]))), 128))]),
						L("section", Vu, [L("h3", null, K(W(S)("rechnungswerk", "Zahlung")), 1), L("dl", Hu, [(O(!0), U(P, null, Y(_.value, (e) => (O(), U(P, { key: e.label }, [L("dt", { class: R({ "rw-einv-flag": d(e.terms) }) }, [F(K(e.label), 1), e.terms ? (O(), U("span", Uu, K(e.terms), 1)) : B("", !0)], 2), L("dd", null, K(e.value), 1)], 64))), 128))])]),
						L("section", Wu, [L("h3", null, K(W(S)("rechnungswerk", "Positionen")), 1), i.value.invoice.lines.length === 0 ? (O(), U("p", Gu, K(W(S)("rechnungswerk", "Die E-Rechnung enthält keine Positionen.")), 1)) : (O(), U("div", Ku, [L("table", qu, [L("thead", null, [L("tr", null, [
							L("th", null, K(W(S)("rechnungswerk", "Pos.")), 1),
							L("th", null, K(W(S)("rechnungswerk", "Bezeichnung")), 1),
							L("th", Ju, K(W(S)("rechnungswerk", "Menge")), 1),
							L("th", null, K(W(S)("rechnungswerk", "Einheit")), 1),
							L("th", Yu, K(W(S)("rechnungswerk", "Einzelpreis")), 1),
							L("th", null, K(W(S)("rechnungswerk", "USt")), 1),
							L("th", Xu, K(W(S)("rechnungswerk", "Netto")), 1)
						])]), L("tbody", null, [(O(!0), U(P, null, Y(i.value.invoice.lines, (e, t) => (O(), U("tr", { key: t }, [
							L("td", null, K(e.id ?? "—"), 1),
							L("td", null, [F(K(e.name ?? "—") + " ", 1), e.note ? (O(), U("div", Zu, K(e.note), 1)) : B("", !0)]),
							L("td", Qu, K(W(Yl)(e.quantity)), 1),
							L("td", null, K(W(ql)(e.unitCode)), 1),
							L("td", $u, K(W(Yl)(e.netPrice)), 1),
							L("td", null, K(e.vatCategory ?? "—") + " " + K(e.vatRateBp === null ? "" : W(Jl)(e.vatRateBp)), 1),
							L("td", Dd, K(l(e.netAmountCents)), 1)
						]))), 128))])])]))]),
						i.value.invoice.allowancesCharges.length > 0 ? (O(), U("section", Od, [L("h3", null, K(W(S)("rechnungswerk", "Nachlässe und Zuschläge")), 1), L("div", kd, [L("table", Ad, [L("thead", null, [L("tr", null, [
							L("th", null, K(W(S)("rechnungswerk", "Art")), 1),
							L("th", null, K(W(S)("rechnungswerk", "Grund")), 1),
							L("th", null, K(W(S)("rechnungswerk", "USt")), 1),
							L("th", jd, K(W(S)("rechnungswerk", "Betrag")), 1)
						])]), L("tbody", null, [(O(!0), U(P, null, Y(i.value.invoice.allowancesCharges, (e, t) => (O(), U("tr", { key: t }, [
							L("td", null, K(e.charge ? W(S)("rechnungswerk", "Zuschlag") : W(S)("rechnungswerk", "Nachlass")), 1),
							L("td", null, K(e.reason ?? "—"), 1),
							L("td", null, K(e.vatCategory ?? "—") + " " + K(e.vatRateBp === null ? "" : W(Jl)(e.vatRateBp)), 1),
							L("td", Md, K(l(e.amountCents)), 1)
						]))), 128))])])])])) : B("", !0),
						L("section", Nd, [L("h3", null, K(W(S)("rechnungswerk", "Umsatzsteuer")), 1), i.value.invoice.vatBreakdown.length === 0 ? (O(), U("p", Pd, K(W(S)("rechnungswerk", "Die E-Rechnung enthält keine Umsatzsteueraufschlüsselung.")), 1)) : (O(), U("div", Fd, [L("table", Id, [L("thead", null, [L("tr", null, [
							L("th", null, K(W(S)("rechnungswerk", "Kategorie")), 1),
							L("th", null, K(W(S)("rechnungswerk", "Satz")), 1),
							L("th", Ld, K(W(S)("rechnungswerk", "Bemessungsgrundlage")), 1),
							L("th", Rd, K(W(S)("rechnungswerk", "Steuer")), 1),
							L("th", null, K(W(S)("rechnungswerk", "Befreiungsgrund")), 1)
						])]), L("tbody", null, [(O(!0), U(P, null, Y(i.value.invoice.vatBreakdown, (e, t) => (O(), U("tr", { key: t }, [
							L("td", null, K(W(Kl)(e.category)), 1),
							L("td", null, K(W(Jl)(e.rateBp)), 1),
							L("td", zd, K(l(e.basisCents)), 1),
							L("td", Bd, K(l(e.taxCents)), 1),
							L("td", null, K([e.exemptionCode, e.exemptionReason].filter(Boolean).join(" · ") || "—"), 1)
						]))), 128))])])]))]),
						L("section", Vd, [L("h3", null, K(W(S)("rechnungswerk", "Summen")), 1), L("dl", Hd, [(O(!0), U(P, null, Y(v.value, (e) => (O(), U(P, { key: e.label }, [L("dt", { class: R({ "rw-einv-flag": d(e.terms) }) }, [F(K(e.label), 1), e.terms ? (O(), U("span", Ud, K(e.terms), 1)) : B("", !0)], 2), L("dd", Wd, K(e.value), 1)], 64))), 128))])])
					], 64)) : B("", !0)
				]));
			}
		}), [["__scopeId", "data-v-99c81c08"]])
	},
	{
		path: "/products",
		name: "products",
		component: bL
	},
	{
		path: "/text-snippets",
		name: "text-snippets",
		component: SR
	},
	{
		path: "/me",
		name: "my-contact",
		component: _H
	},
	{
		path: "/audit",
		name: "audit",
		component: Ur
	},
	{
		path: "/settings",
		name: "settings",
		component: Nr
	}
], Kd = function(e) {
	let t = e.matcher || ec(e.routes, e), n = e.parseQuery || ss, r = e.stringifyQuery || cs, i = e.history, a = us(), o = us(), s = us(), c = N(eo), l = N(0), u = eo;
	ro && e.scrollBehavior && "scrollRestoration" in history && (history.scrollRestoration = "manual");
	let f = cn.bind(null, (e) => "" + e), p = cn.bind(null, (e) => e == null ? e : function(e) {
		return function(e) {
			return pa(e).replace(Ti, "%23").replace(na, "%3F");
		}(e).replace(ea, "%2F");
	}(e)), h = cn.bind(null, ga);
	function g(e, a) {
		if (l.value, typeof e == "string") {
			a ||= e.startsWith("/") ? eo : c.value;
			let r = ya(n, e, a.path), o = t.resolve({ path: r.path }, a), s = i.createHref(r.fullPath);
			return an(r, o, {
				params: h(o.params),
				redirectedFrom: void 0,
				href: s
			});
		}
		a = an({}, a || (e.path != null && e.path.startsWith("/") && !("name" in e && e.name) ? eo : c.value));
		let o;
		e.path == null ? (o = an({}, e, { params: p(e.params) }), a.params = p(a.params)) : o = an({}, e, { path: ya(n, e.path, a.path).path });
		let s = t.resolve(o, a), u = e.hash || "";
		s.params = f(h(s.params));
		let d = function(e, t) {
			let n = t.query ? e(t.query) : "";
			return t.path + (n && "?") + n + (t.hash || "");
		}(r, an({}, e, {
			hash: function(e) {
				return pa(e).replace(la, "{").replace(da, "}").replace(sa, "^");
			}(u),
			path: s.path
		})), m = i.createHref(d);
		return an({
			fullPath: d,
			hash: u,
			query: r === cs ? ls(e.query) : e.query || {}
		}, s, {
			redirectedFrom: void 0,
			href: m
		});
	}
	function _(e) {
		return typeof e == "string" ? ya(n, e, c.value.path) : an({}, e);
	}
	function v(e, t) {
		if (u !== e) return mt(8, {
			from: t,
			to: e
		});
	}
	function y(e) {
		return ee(e);
	}
	function b(e, t) {
		let n = e.matched[e.matched.length - 1];
		if (n && n.redirect) {
			let { redirect: r } = n, i = typeof r == "function" ? r(e, t) : r;
			return typeof i == "string" && (i = i.includes("?") || i.includes("#") ? i = _(i) : { path: i }, i.params = {}), an({
				query: e.query,
				hash: e.hash,
				params: i.path == null ? e.params : {}
			}, i);
		}
	}
	function ee(e, t) {
		let n = u = g(e), i = c.value, a = e.state, o = e.force, s = e.replace === !0, l = b(n, i);
		if (l) return ee(an(_(l), {
			state: typeof l == "object" ? an({}, a, l.state) : a,
			force: o,
			replace: s
		}), t || n);
		let d = n, f;
		return d.redirectedFrom = t, !o && xa(r, i, n) && (f = mt(16, {
			to: d,
			from: i
		}), ce(i, i)), (f ? Promise.resolve(f) : ne(d, i)).catch((e) => vr(e) ? vr(e, 2) ? e : T(e) : se(e, d, i)).then((e) => {
			if (e) {
				if (vr(e, 2)) return ee(an({ replace: s }, _(e.to), {
					state: typeof e.to == "object" ? an({}, a, e.to.state) : a,
					force: o
				}), t || d);
			} else e = re(d, i, !0, s, a);
			return S(d, i, e), e;
		});
	}
	function x(e, t) {
		let n = v(e, t);
		return n ? Promise.reject(n) : Promise.resolve();
	}
	function te(e) {
		let t = de.values().next().value;
		return t && typeof t.runWithContext == "function" ? t.runWithContext(e) : e();
	}
	function ne(e, t) {
		let n, [r, i, s] = hs(e, t);
		n = ms(r.reverse(), "beforeRouteLeave", e, t);
		for (let i of r) i.leaveGuards.forEach((r) => {
			n.push(fs(r, e, t));
		});
		let c = x.bind(null, e, t);
		return n.push(c), pe(n).then(() => {
			n = [];
			for (let r of a.list()) n.push(fs(r, e, t));
			return n.push(c), pe(n);
		}).then(() => {
			n = ms(i, "beforeRouteUpdate", e, t);
			for (let r of i) r.updateGuards.forEach((r) => {
				n.push(fs(r, e, t));
			});
			return n.push(c), pe(n);
		}).then(() => {
			n = [];
			for (let r of s) if (r.beforeEnter) {
				if (br(r.beforeEnter)) for (let i of r.beforeEnter) n.push(fs(i, e, t));
				else n.push(fs(r.beforeEnter, e, t));
			}
			return n.push(c), pe(n);
		}).then(() => (e.matched.forEach((e) => e.enterCallbacks = {}), n = ms(s, "beforeRouteEnter", e, t, te), n.push(c), pe(n))).then(() => {
			n = [];
			for (let r of o.list()) n.push(fs(r, e, t));
			return n.push(c), pe(n);
		}).catch((e) => vr(e, 8) ? e : Promise.reject(e));
	}
	function S(e, t, n) {
		s.list().forEach((r) => te(() => r(e, t, n)));
	}
	function re(e, t, n, r, a) {
		let o = v(e, t);
		if (o) return o;
		let s = t === eo, l = ro && (s || !n) && function(e) {
			let t = Co(e, 0), n = xo[t];
			return delete xo[t], So(), n;
		}(e.fullPath);
		n && (r || s ? i.replace(e.fullPath, a) : i.push(e.fullPath, a)), c.value = e, ce(e, t, l), T();
	}
	let ie;
	function C() {
		ie ||= i.listen((e, t, n) => {
			if (!fe.listening) return;
			let r = g(e), a = b(r, fe.currentRoute.value);
			if (a) {
				ee(an(a, {
					replace: !0,
					force: !0
				}), r).catch(Ee);
				return;
			}
			u = r;
			let o = c.value;
			ro && n.delta && wo(o.fullPath, n.delta), ne(r, o).catch((e) => vr(e, 12) ? e : vr(e, 2) ? (ee(an(_(e.to), { force: !0 }), r).then((e) => {
				vr(e, 20) && !n.delta && n.type === "pop" && i.go(-1, !1);
			}).catch(Ee), Promise.reject()) : (n.delta && i.go(-n.delta, !1), se(e, r, o))).then((e) => {
				(e ||= re(r, o, !1)) && (n.delta && !vr(e, 8) ? i.go(-n.delta, !1) : n.type === "pop" && vr(e, 20) && i.go(-1, !1)), S(r, o, e);
			}).catch(Ee);
		});
	}
	let w = us(), ae = us(), oe;
	function se(e, t, n) {
		T(e);
		let r = ae.list();
		return r.length ? r.forEach((r) => r(e, t, n)) : console.error(e), Promise.reject(e);
	}
	function T(e) {
		return oe || (oe = !e, C(), w.list().forEach(([t, n]) => e ? n(e) : t()), w.reset()), e;
	}
	function ce(t, n, r) {
		let { scrollBehavior: i } = e;
		return !ro || !i ? Promise.resolve() : sn().then(() => i(t, n, r || null)).then((e) => t === c.value && e && yo(e)).catch((e) => t === c.value && se(e, t, n));
	}
	let le = (e) => i.go(e), ue, de = /* @__PURE__ */ new Set(), fe = {
		currentRoute: c,
		listening: !0,
		addRoute: function(e, n) {
			let r, i;
			no(e) ? (r = t.getRecordMatcher(e), i = n) : i = e;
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
		resolve: g,
		options: e,
		push: y,
		replace: function(e) {
			return y(an(_(e), { replace: !0 }));
		},
		go: le,
		back: () => le(-1),
		forward: () => le(1),
		beforeEach: a.add,
		beforeResolve: o.add,
		afterEach: s.add,
		onError: ae.add,
		isReady: function() {
			return oe && c.value !== eo ? Promise.resolve() : new Promise((e, t) => {
				w.add([e, t]);
			});
		},
		install(e) {
			e.vapor || (e.component("RouterLink", ao), e.component("RouterView", ho)), e.config.globalProperties.$router = fe, Object.defineProperty(e.config.globalProperties, "$route", {
				enumerable: !0,
				get: () => W(c)
			}), ro && !ue && c.value === eo && (ue = !0, y(i.location).catch((e) => {})), e.provide(d, fe), e.provide(m, to(c)), e.provide(E, c);
			let t = e.unmount;
			de.add(e), e.unmount = function() {
				de.delete(e), de.size < 1 && (u = eo, ie && ie(), ie = null, c.value = eo, ue = !1, oe = !1), t();
			};
		}
	};
	function pe(e) {
		return e.reduce((e, t) => e.then(() => te(t)), Promise.resolve());
	}
	return fe;
}({
	history: function(e) {
		return (e = location.host ? e || location.pathname + location.search : "").includes("#") || (e += "#"), rs(e);
	}(),
	routes: Gd
}), qd = null;
// src/main.js
Kd.beforeEach((e) => {
	if (typeof e.query.company != "string") return !0;
	qd = Number(e.query.company);
	let t = { ...e.query };
	return delete t.company, {
		path: e.path,
		query: t,
		replace: !0
	};
}), Kd.afterEach((e, t, n) => {
	qd !== null && !vr(n, bn.aborted) && fm(qd), qd = null;
}), document.addEventListener("DOMContentLoaded", () => {
	let e = tt(f0);
	e.use(ui()), e.use(Kd), e.use(it, { themes: { tooltip: { delay: {
		show: 100,
		hide: 0
	} } } }), e.mount(".app-rechnungswerk");
});
