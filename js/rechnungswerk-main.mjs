import { $ as e, $n as t, $t as n, An as r, At as i, B as a, Bn as o, Bt as s, C as c, Cn as l, Ct as u, D as d, Dn as f, Dt as p, E as m, En as h, Et as g, F as _, Fn as v, Ft as y, G as ee, Gn as b, Gt as x, H as te, Hn as ne, Ht as S, I as C, In as w, J as re, Jn as T, Jt as E, K as ie, Kn as ae, Kt as D, L as O, Ln as oe, Lt as se, Mn as ce, Mt as le, N as ue, Nn as de, Nt as k, O as fe, On as pe, Ot as me, P as he, Pn as ge, Q as A, Qt as j, R as M, Rn as N, Rt as _e, S as ve, Sn as ye, St as be, T as xe, Tn as Se, Tt as Ce, U as we, Un as Te, Ut as P, V as Ee, Vn as et, Vt as tt, W as nt, Wn as rt, Wt as it, X as F, Xn as at, Xt as I, Y as ot, Yn as st, Yt as ct, Z as lt, Zn as ut, Zt as dt, _ as ft, _n as pt, _t as mt, a as ht, an as L, ar as gt, at as _t, bn as vt, bt as yt, cn as bt, ct as xt, dn as St, dt as Ct, en as R, et as wt, f as Tt, fn as Et, ft as en, g as tn, gn as nn, gt as rn, h as an, hn as on, ht as sn, i as cn, in as z, ir as ln, it as un, jt as dn, k as fn, kt as pn, ln as mn, lt as hn, m as gn, mn as _n, mt as vn, n as yn, nn as B, nr as V, nt as bn, o as xn, on as H, or as U, ot as Sn, p as Cn, pn as W, pt as wn, q as Tn, qn as En, qt as er, r as tr, rn as nr, rr as G, rt as rr, s as ir, sn as ar, st as or, t as sr, tn as K, tr as cr, tt as lr, un as ur, ut as q, v as dr, vn as fr, vt as pr, w as mr, wn as hr, wt as gr, xn as J, xt as _r, y as vr, yn as yr, yt as br, z as xr, zn as Y, zt as Sr } from "./NcSelect-We9x1YA8.chunk.mjs";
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
	let e = o(!0), t = e.run(() => T({})), n = [], r = [], i = b({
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
	return !n && et() && ae(i), i;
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
		if (ei(i) && ei(r) && Object.hasOwn(e, n) && !Te(r) && !ne(r)) {
			e[n] = _i(i, r);
			let t = ut(e)[n];
			Te(t) && rt(t) && cr(t);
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
	return !!(Te(e) && e.effect);
}
function Si(e, n, r, i) {
	let { state: a, actions: o, getters: s } = n, c = r.state.value[e];
	return Ci(e, function() {
		return c || 
		/* istanbul ignore if */
		(r.state.value[e] = a ? a() : {}), bi(t(r.state.value[e]), o, Object.keys(s || {}).reduce((t, n) => (t[n] = b(j(() => {
			Tr(r);
			let t = r._s.get(e);
			return s[n].call(t, t);
		})), t), {}));
	}, n, r, i, !0);
}
function Ci(e, t, n = {}, r, i, a) {
	let s, c = bi({ actions: {} }, n), l = { deep: !0 }, u, d, f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), m, h = r.state.value[e];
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
		}) : (_i(r.state.value[e], t), n = {
			type: "patch object",
			payload: t,
			storeId: e,
			events: m
		});
		let i = g = Symbol();
		_n().then(() => {
			g === i && (u = !0);
		}), d = !0, pi(f, n, r.state.value[e]);
	}
	let v = a ? function() {
		let { state: e } = n, t = e ? e() : {};
		this.$patch((e) => {
			bi(e, t);
		});
	} : di, y = (t, n = "") => {
		if (hi in t) return t[gi] = n, t;
		let i = function() {
			Tr(r);
			let n = Array.from(arguments), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s;
			pi(p, {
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
	}, ee = {
		_p: r,
		$id: e,
		$onAction: fi.bind(null, p),
		$patch: _,
		$reset: v,
		$subscribe(t, n = {}) {
			if (f.has(t)) return di;
			let i = fi(f, t, n.detached, () => a()), a = s.run(() => w(() => r.state.value[e], (r) => {
				(n.flush === "sync" ? d : u) && t({
					storeId: e,
					type: "direct",
					events: m
				}, r);
			}, bi({}, l, n)));
			return i;
		},
		$dispose: function() {
			s.stop(), f.clear(), p.clear(), r._s.delete(e);
		}
	}, b = En(ee);
	r._s.set(e, b);
	let x = (r._a && r._a.runWithContext || mi)(() => r._e.run(() => (s = o()).run(() => t({ action: y }))));
	for (let t in x) {
		let n = x[t];
		Te(n) && !xi(n) || ne(n) ? a || (h && yi(n) && (Te(n) ? n.value = h[t] : (n instanceof Set || n instanceof Map ? n.clear() : Array.isArray(n) && (n.length = 0), _i(n, h[t]))), r.state.value[e][t] = n) : typeof n == "function" && (x[t] = y(n, t), c.actions[t] = n);
	}
	return bi(b, x), bi(ut(b), x), Object.defineProperty(b, "$state", {
		get: () => r.state.value[e],
		set: (e) => {
			_((t) => {
				bi(t, e);
			});
		}
	}), r._p.forEach((e) => {
		let t = s.run(() => e({
			store: b,
			app: r._a,
			pinia: r,
			options: c
		}));
		bi(b, t);
	}), h && a && n.hydrate && n.hydrate(b.$state, h), d = u = !0, b;
}
function wi(e, t, n) {
	let r, i = typeof t == "function";
	r = i ? n : t;
	function a(n, a) {
		let o = ur();
		return (n ||= o ? St(Er, null) : null) && Tr(n), (n = wr)._s.has(e) || (i ? Ci(e, t, r, n) : Si(e, r, n)), n._s.get(e);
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
	return pr(e) ? Ta(e, t) : pr(t) ? Ta(t, e) : (e && e.valueOf()) === (t && t.valueOf());
}
function Ta(e, t) {
	return pr(t) ? e.length === t.length && e.every((e, n) => e === t[n]) : e.length === 1 && e[0] === t;
}
function Ea(e, t) {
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
	return st(t);
}
function no(e) {
	return typeof e == "string" || typeof e == "symbol";
}
// node_modules/vue-router/dist/RouterView-9b4182bc.js
var ro = typeof document < "u";
function io(e) {
	let t = St(g), n = St(Ce), r = j(() => {
		let n = V(e.to);
		return t.resolve(n);
	}), i = j(() => {
		let { matched: e } = r.value, { length: t } = e, i = e[t - 1], a = n.matched;
		if (!i || !a.length) return -1;
		let o = a.findIndex(Sa.bind(null, i));
		if (o > -1) return o;
		let s = lo(e[t - 2]);
		return t > 1 && lo(i) === s && a[a.length - 1].path !== s ? a.findIndex(Sa.bind(null, e[t - 2])) : o;
	}), a = j(() => i.value > -1 && co(n.params, r.value.params)), o = j(() => i.value > -1 && i.value === n.matched.length - 1 && Ca(n.params, r.value.params));
	return {
		route: r,
		href: j(() => r.value.href),
		isActive: a,
		isExactActive: o,
		navigate: function(n = {}) {
			if (so(n)) {
				n.preventDefault?.();
				let r = t[V(e.replace) ? "replace" : "push"](V(e.to)).catch(gr);
				return e.viewTransition && typeof document < "u" && "startViewTransition" in document && document.startViewTransition(() => r), r;
			}
			return Promise.resolve();
		}
	};
}
var ao = /* @__PURE__ */ H({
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
	setup(e, { slots: t }) {
		let n = En(io(e)), { options: r } = St(g), i = j(() => ({
			[uo(e.activeClass, r.linkActiveClass, "router-link-active")]: n.isActive,
			[uo(e.exactActiveClass, r.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
		}));
		return () => {
			var r;
			let a = t.default && ((r = t.default(n)).length === 1 ? r[0] : r);
			return e.custom ? a : mn("a", {
				"aria-current": n.isExactActive ? e.ariaCurrentValue : null,
				href: n.href,
				onClick: n.navigate,
				class: i.value
			}, a);
		};
	}
}), oo = /\b_blank\b/i;
function so(e, t = e.currentTarget) {
	return !(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || e.defaultPrevented || e.button || oo.test(t?.getAttribute?.("target") || ""));
}
function co(e, t) {
	for (let n in t) {
		let r = t[n], i = e[n];
		if (pr(r)) {
			if (!pr(i) || i.length !== r.length || r.some((e, t) => e.valueOf() !== i[t].valueOf())) return !1;
		} else if (r !== i) return !1;
	}
	return !0;
}
function lo(e) {
	return e ? e.aliasOf ? e.aliasOf.path : e.path : "";
}
var uo = (e, t, n) => e ?? t ?? n;
function fo(e, t) {
	let n = St(p), r = j(() => e.route || n.value), i = St(pn, 0), a = j(() => {
		let e = V(i), { matched: t } = r.value, n;
		for (; (n = t[e]) && !n.components;) e++;
		return e;
	}), o = j(() => r.value.matched[a.value]);
	ye(pn, j(() => a.value + 1)), ye(be, o), ye(p, r), ye(Ce, to(r));
	let s = /* @__PURE__ */ new Set();
	ye(me, s);
	let c = at(), l = eo;
	return w(() => [
		c.value,
		o.value,
		e.name
	], ([e, n, r], [i, a, o]) => {
		n && a && a !== n && e && e === i && (n.leaveGuards.size || (n.leaveGuards = a.leaveGuards), n.updateGuards.size || (n.updateGuards = a.updateGuards)), t && e && n && (!a || !Sa(n, a) || !i) && t(e, n, r);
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
function po(e, t, n) {
	(t.enterCallbacks && t.enterCallbacks[n] || []).forEach((t) => t(e));
}
function mo(e, t) {
	if (!e) return null;
	let n = e(t);
	return n.length === 1 ? n[0] : n;
}
var ho = /* @__PURE__ */ H({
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
		let [r, i, a, o, s] = fo(e, po), { app: c } = ar().appContext;
		return () => {
			let s = r.value, l = e.name, u = i.value, d = u && u.components[l];
			if (!d) return mo(n.default, {
				Component: d,
				route: s
			});
			let f = (e) => {
				u.instances && (u.instances[l] = a.value), _n(() => {
					for (; !e.el && e.component;) e = e.component.subTree;
					e.el?.getRootNode() === c._container.getRootNode() && o(s);
				});
			}, p = u.props[l], m = p ? p === !0 ? s.params : typeof p == "function" ? p(s) : p : null, h = mn(d, sn({}, m, t, {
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
		return sn({}, JSON.parse(sessionStorage[bo]));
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
		} else t.value = sn({}, l, {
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
			let o = sn({}, i.value, t.state, { forward: e });
			a(o.current, o, !0), To(o.position), wo(o.current), a(e, sn({}, ts(r.value, e, null), { position: o.position + 1 }, n), !1), r.value = e;
		},
		replace: function(e, n) {
			let o = sn({}, t.state, ts(i.value.back, e, i.value.forward, !0), n, { position: i.value.position });
			a(e, o, !0), To(o.position, !0), r.value = e;
		}
	};
}
function rs(e) {
	e = go(e);
	let t = ns(e), n = es(e, t.state, t.location, t.replace), r = sn({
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
			pr(e) || (e = t[a] = [e]), e.push(o);
		} else t[a] = o;
	}
	return t;
}
function cs(e) {
	let t = "";
	for (let n in e) {
		let r = e[n];
		n = ha(n), r == null ? r !== void 0 && (t += (t.length ? "&" : "") + n) : (pr(r) ? r.map((e) => e && ma(e)) : [r && ma(r)]).forEach((e) => {
			e !== void 0 && (t += (t.length ? "&" : "") + n, e != null && (t += "=" + e));
		});
	}
	return t;
}
function ls(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[n] = pr(r) ? r.map((e) => e == null ? null : "" + e) : r == null ? r : "" + r);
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
	if (St(pe, null)) return;
	let r = e.value;
	if (!r) return;
	let i = r, a = () => {
		i[t].delete(n);
	};
	vt(a), fr(a), on(() => {
		let r = e.value;
		r && (i = r), i[t].add(n);
	}), i[t].add(n);
}
function fs(e, t, n, r, i, a = (e) => e()) {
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
function ps(e, t) {
	return e.__vapor ? void 0 : (e.__vccOpts || e)[t];
}
function ms(e, t, n, r, i = (e) => e()) {
	let a = [];
	for (let o of e) for (let e in o.components) {
		let s = o.components[e];
		if (t === "beforeRouteEnter" || o.instances[e]) {
			if (_r(s)) {
				let c = ps(s, t);
				c && a.push(fs(c, n, r, o, e, i));
			} else {
				let c = s();
				a.push(() => c.then((a) => {
					if (!a) throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);
					let s = br(a) ? a.default : a;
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
	return St(g);
}
var _s = "[^/]+?", vs = {
	sensitive: !1,
	strict: !1,
	start: !0,
	end: !0
}, ys = /[.+*?^${}()[\]/\\|]/g;
function bs(e, t) {
	let n = sn({}, vs, t), r = [], i = n.start ? "^" : "", a = [], o = e.some((e) => e.some((e) => e.type === 1 && /\\[1-9k]/.test(e.regexp || "")));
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
					if (pr(c) && !o) throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);
					let l = pr(c) ? c.join("/") : c;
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
	let r = bs(os(e.path), n), i = sn(r, {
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
			for (let e of t) d.push(tc(sn({}, c, {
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
		} : gr;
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
				a = sn({}, n, e.params && ec(e.params, i.keys.map((e) => e.name))), ic(i, a, n), o = i.stringify(a);
			} else if (e.path != null) o = e.path, (i = n.find((e) => e.re.test(o))) && (a = i.parse(o), s = i.record.name, i.keys.forEach((e) => {
				e.optional && !a[e.name] && delete a[e.name];
			}));
			else {
				if (!(i = t.name ? r.get(t.name) : n.find((e) => e.re.test(t.path)))) throw rn(1, {
					location: e,
					currentLocation: t
				});
				s = i.record.name, a = sn({}, t.params, e.params), ic(i, a, t.params), o = i.stringify(a);
			}
			let c = [], l = i;
			for (; l;) c.unshift(l.record), l = l.parent;
			return {
				name: s,
				path: o,
				params: a,
				matched: c,
				meta: c.reduce((e, t) => sn(e, t.meta), {})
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
lt(Sn);
var uc = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM140 44C132.268 44 126 50.268 126 58V292C126 299.732 132.268 306 140 306H372C379.732 306 386 299.732 386 292V58C386 50.268 379.732 44 372 44H140Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", dc = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM112 44C119.732 44 126 50.268 126 58V292C126 299.732 119.732 306 112 306H20C12.268 306 6 299.732 6 292V58C6 50.268 12.268 44 20 44H112Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", fc = { class: "vue-skip-actions__container" }, pc = { class: "vue-skip-actions__headline" }, mc = { class: "vue-skip-actions__buttons" }, hc = /* @__PURE__ */ Ct(/* @__PURE__ */ H({
	__name: "NcContent",
	props: { appName: {} },
	setup(e) {
		let t = e;
		ye(cc, function(e) {
			a.value = e, o.value ||= "navigation";
		}), ye(lc, "#content-vue"), ye("appName", j(() => t.appName));
		let r = xt(), a = T(!1), o = T(), s = j(() => o.value === "navigation" ? dc : uc);
		nn(() => {
			let e = document.getElementById("skip-actions");
			e && (e.innerHTML = "", e.classList.add("vue-skip-actions"));
		});
		function c() {
			i("toggle-navigation", { open: !0 }), _n(() => {
				window.location.hash = "app-navigation-vue", document.getElementById("app-navigation-vue").focus();
			});
		}
		return (t, i) => (J(), B("div", {
			id: "content-vue",
			class: G(["content", [`app-${e.appName.toLowerCase()}`, { "content--legacy": V(wn) }]])
		}, [(J(), R(dt, { to: "#skip-actions" }, [n("div", fc, [
			n("div", pc, U(V(A)("Keyboard navigation help")), 1),
			n("div", mc, [Y(L(q, {
				href: "#app-navigation-vue",
				variant: "tertiary",
				onClick: ct(c, ["prevent"]),
				onFocusin: i[0] ||= (e) => o.value = "navigation",
				onMouseover: i[1] ||= (e) => o.value = "navigation"
			}, {
				default: N(() => [z(U(V(A)("Skip to app navigation")), 1)]),
				_: 1
			}, 512), [[er, a.value]]), L(q, {
				href: "#app-content-vue",
				variant: "tertiary",
				onFocusin: i[2] ||= (e) => o.value = "content",
				onMouseover: i[3] ||= (e) => o.value = "content"
			}, {
				default: N(() => [z(U(V(A)("Skip to main content")), 1)]),
				_: 1
			})]),
			Y(L(hn, {
				class: "vue-skip-actions__image",
				svg: s.value,
				size: "auto"
			}, null, 8, ["svg"]), [[er, !V(r)]])
		])])), hr(t.$slots, "default", {}, void 0, !0)], 2));
	}
}), [["__scopeId", "data-v-8ad15cd8"]]), gc = { name: "NcAppNavigationList" }, _c = { class: "app-navigation-list" }, vc = /* @__PURE__ */ Ct(gc, [["render", function(e, t, n, r, i, a) {
	return J(), B("ul", _c, [hr(e.$slots, "default", {}, void 0, !0)]);
}], ["__scopeId", "data-v-d72957ed"]]);
// node_modules/@nextcloud/vue/dist/chunks/NcAppNavigation.mjs
lt(lr);
var yc = { class: "app-navigation-toggle-wrapper" }, bc = /* @__PURE__ */ Ct(/* @__PURE__ */ H({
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
		let t = ce(e, "open"), n = j(() => t.value ? A("Close navigation") : A("Open navigation"));
		return (e, r) => (J(), B("div", yc, [L(V(q), {
			class: "app-navigation-toggle",
			"aria-controls": "app-navigation-vue",
			"aria-expanded": t.value ? "true" : "false",
			"aria-label": n.value,
			title: n.value,
			variant: "tertiary",
			onClick: r[0] ||= (e) => t.value = !t.value
		}, {
			icon: N(() => [L(hn, {
				path: V(ie),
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
], Sc = { class: "app-navigation__search" }, Cc = /* @__PURE__ */ Ct(/* @__PURE__ */ H({
	__name: "NcAppNavigation",
	props: {
		ariaLabel: {},
		ariaLabelledby: {}
	},
	setup(e) {
		let t = e, r, a = St(cc, () => v("NcAppNavigation is not mounted inside NcContent, this is probably an error."), !1), o = ge("appNavigationContainer"), s = xt(), c = T(!s.value), l = j(() => s.value && c.value);
		oe(() => {
			!t.ariaLabel && !t.ariaLabelledby && v("NcAppNavigation requires either `ariaLabel` or `ariaLabelledby` to be set for accessibility.");
		}), w(s, (e) => {
			c.value = !e, i("navigation-toggled", { open: c.value });
		}), w(l, () => {
			f();
		}), yr(() => {
			a(!0), dn("toggle-navigation", d), i("navigation-toggled", { open: c.value }), r = F(o.value, {
				allowOutsideClick: !0,
				clickOutsideDeactivates: () => (s.value && (r.deactivate({ returnFocus: !1 }), u(!1)), !1),
				fallbackFocus: o.value,
				trapStack: M(),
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
		return (t, r) => (J(), B("div", {
			ref: "appNavigationContainer",
			class: G(["app-navigation", {
				"app-navigation--closed": !c.value,
				"app-navigation--legacy": V(wn)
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
			n("div", Sc, [hr(t.$slots, "search", {}, void 0, !0)]),
			n("div", { class: G(["app-navigation__body", { "app-navigation__body--no-list": !t.$slots.list }]) }, [hr(t.$slots, "default", {}, void 0, !0)], 2),
			t.$slots.list ? (J(), R(vc, {
				key: 0,
				class: "app-navigation__list"
			}, {
				default: N(() => [hr(t.$slots, "list", {}, void 0, !0)]),
				_: 3
			})) : K("", !0),
			hr(t.$slots, "footer", {}, void 0, !0)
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
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-up-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", el, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, Ec))], 16, Tc);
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
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", al, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z" }, null, -1)], 8, il))], 16, rl);
}]]);
// node_modules/@nextcloud/vue/dist/chunks/NcInputConfirmCancel.mjs
lt(wt);
var sl = {
	name: "NcInputConfirmCancel",
	components: {
		IconArrowRight: ol,
		IconClose: C,
		NcButton: q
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
		return { isLegacy34: wn };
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
	return J(), B("div", { class: G(["app-navigation-input-confirm", { "app-navigation-input-confirm--legacy": i.isLegacy34 }]) }, [n("form", {
		onSubmit: t[1] ||= ct((...e) => o.confirm && o.confirm(...e), ["prevent"]),
		onKeydown: t[2] ||= E(ct((...e) => o.cancel && o.cancel(...e), [
			"exact",
			"stop",
			"prevent"
		]), ["esc"]),
		onClick: t[3] ||= ct(() => {}, ["stop", "prevent"])
	}, [
		Y(n("input", {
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
			onClick: ct(o.confirm, ["stop", "prevent"])
		}, {
			icon: N(() => [L(s, { size: 20 })]),
			_: 1
		}, 8, ["aria-label", "onClick"]),
		L(c, {
			"aria-label": a.labelCancel,
			type: "reset",
			variant: r.primary ? "primary" : "tertiary",
			onClick: ct(o.cancel, ["stop", "prevent"])
		}, {
			icon: N(() => [L(l, { size: 20 })]),
			_: 1
		}, 8, [
			"aria-label",
			"variant",
			"onClick"
		])
	], 32)], 2);
}], ["__scopeId", "data-v-6926a0b8"]]), ul = /* @__PURE__ */ H({
	__name: "NcVNodes",
	props: { vnodes: {} },
	setup(e) {
		let t = e, n = de();
		function r() {
			let e = t.vnodes || n.default?.({});
			return Array.isArray(e) && e.length === 1 ? e[0] : e;
		}
		return (e, t) => (J(), R(f(r)));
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
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon pencil-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", ml, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z" }, null, -1)], 8, pl))], 16, fl);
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
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon undo-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", yl, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z" }, null, -1)], 8, vl))], 16, _l);
}]]);
lt(bn);
var xl = /* @__PURE__ */ Ct({
	name: "NcAppNavigationIconCollapsible",
	components: {
		NcButton: q,
		ChevronDown: O,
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
		return { isLegacy34: wn };
	},
	computed: { labelButton() {
		return this.open ? A("Collapse menu") : A("Open menu");
	} },
	methods: { onClick(e) {
		this.$emit("click", e);
	} }
}, [["render", function(e, t, n, r, i, a) {
	let o = Se("ChevronUp"), s = Se("ChevronDown"), c = Se("NcButton");
	return J(), R(c, {
		class: G(["icon-collapse", {
			"icon-collapse--active": n.active,
			"icon-collapse--open": n.open
		}]),
		"aria-label": a.labelButton,
		variant: n.active && r.isLegacy34 ? "tertiary-on-primary" : "tertiary",
		onClick: a.onClick
	}, {
		icon: N(() => [n.open ? (J(), R(o, {
			key: 0,
			size: 20
		})) : (J(), R(s, {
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
lt(rr, or);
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
			isLegacy34: wn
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
	return J(), B("li", {
		id: r.id,
		class: G([{
			"app-navigation-entry--opened": a.opened,
			"app-navigation-entry--pinned": r.pinned,
			"app-navigation-entry--collapsible": r.allowCollapse && !!e.$slots.default
		}, "app-navigation-entry-wrapper"])
	}, [(J(), R(f(o.isRouterLink ? "router-link" : "NcVNodes"), ln(bt({ ...o.isRouterLink && {
		custom: !0,
		to: r.to
	} })), {
		default: N(({ href: f, navigate: h, isActive: g }) => [n("div", { class: G(["app-navigation-entry", {
			"app-navigation-entry--editing": a.editingActive,
			"app-navigation-entry--deleted": r.undo,
			"app-navigation-entry--legacy": i.isLegacy34,
			active: r.to && g || r.active
		}]) }, [
			r.undo ? K("", !0) : (J(), B("a", {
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
				onKeydown: t[3] ||= E(ct((...e) => o.handleTab && o.handleTab(...e), ["exact"]), ["tab"])
			}, [
				n("div", { class: G(["app-navigation-entry-icon", { [r.icon]: r.icon }]) }, [r.loading ? (J(), R(s, { key: 0 })) : hr(e.$slots, "icon", { active: r.active || r.to && g }, void 0, !0, 1)], 2),
				n("span", { class: G(["app-navigation-entry__name", { "hidden-visually": a.editingActive }]) }, U(r.name), 3),
				a.editingActive ? (J(), B("div", Tl, [L(c, {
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
				])])) : K("", !0)
			], 40, wl)),
			r.undo ? (J(), B("div", El, [n("div", eu, U(r.name), 1)])) : K("", !0),
			(e.$slots.actions || e.$slots.counter || r.editable || r.undo) && !a.editingActive ? (J(), B("div", {
				key: 2,
				class: G(["app-navigation-entry__utils", { "app-navigation-entry__utils--display-actions": r.forceDisplayActions || a.menuOpenLocalValue || r.menuOpen }])
			}, [e.$slots.counter ? (J(), B("div", tu, [hr(e.$slots, "counter", {}, void 0, !0)])) : K("", !0), e.$slots.actions || r.editable && !a.editingActive || r.undo ? (J(), R(p, {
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
				icon: N(() => [hr(e.$slots, "menu-icon", {}, void 0, !0)]),
				default: N(() => [
					r.editable && !a.editingActive ? (J(), R(u, {
						key: 0,
						"aria-label": o.editButtonAriaLabel,
						onClick: o.handleEdit
					}, {
						icon: N(() => [L(l, { size: 20 })]),
						default: N(() => [z(" " + U(r.editLabel), 1)]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : K("", !0),
					r.undo ? (J(), R(u, {
						key: 1,
						"aria-label": o.undoButtonAriaLabel,
						onClick: o.handleUndo
					}, {
						icon: N(() => [L(d, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : K("", !0),
					hr(e.$slots, "actions", {}, void 0, !0)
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
			])) : K("", !0)], 2)) : K("", !0),
			r.allowCollapse && e.$slots.default ? (J(), R(m, {
				key: 3,
				active: r.to && g || r.active,
				open: a.opened,
				onClick: ct(o.toggleCollapse, ["prevent", "stop"])
			}, null, 8, [
				"active",
				"open",
				"onClick"
			])) : K("", !0),
			hr(e.$slots, "extra", {}, void 0, !0)
		], 2)]),
		_: 3
	}, 16)), o.canHaveChildren && e.$slots.default ? (J(), B("ul", nu, [hr(e.$slots, "default", {}, void 0, !0)])) : K("", !0)], 10, Cl);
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
				re(S(e)), _e("resize", { event: e }, !0);
			}));
		}, ee = (e) => {
			p.value.dragging && (window.getSelection()?.removeAllRanges(), _e("resized", { event: e }, !0)), p.value.mouseDown = !1, p.value.activeSplitter = null, setTimeout(() => {
				p.value.dragging = !1, _(), document.documentElement.style.cursor = "";
			}, 100);
		}, b = (e, t) => {
			"ontouchstart" in window && (e.preventDefault(), m.value.splitter === t ? (clearTimeout(m.value.timeoutId), m.value.timeoutId = null, x(e, t), m.value.splitter = null) : (m.value.splitter = t, m.value.timeoutId = setTimeout(() => m.value.splitter = null, 500))), p.value.dragging || _e("splitter-click", {
				event: e,
				index: t
			}, !0);
		}, x = (e, t) => {
			if (_e("splitter-dblclick", {
				event: e,
				index: t
			}, !0), i.maximizePanes) {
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
		}, te = (e, t) => {
			if (!i.keyboardStep) return;
			let n = i.horizontal ? e.key === "ArrowDown" : e.key === "ArrowRight", r = i.horizontal ? e.key === "ArrowUp" : e.key === "ArrowLeft";
			if (!n && !r) return;
			e.preventDefault(), p.value.activeSplitter = t;
			let a = (n ? 1 : -1) * (i.rtl && !i.horizontal ? -1 : 1), o = ae(t) + s.value[t].size;
			E(Math.min(Math.max(o + a * i.keyboardStep, 0), 100)), _e("resize", { event: e }, !0), _e("resized", { event: e }, !0), p.value.activeSplitter = null;
		}, ne = (e, t) => {
			let n = c.value[t];
			n && _e("pane-click", {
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
				if (r[0] = O(n).index, e.prevReachedMinPanes = 0, r[0] < n && s.value.forEach((t, i) => {
					i > r[0] && i <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), r[0] === void 0) return e.prevReachedMinPanes = 0, s.value[0].size = s.value[0].min, s.value.forEach((t, r) => {
					r > 0 && r <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), s.value[r[1]].size = 100 - e.prevReachedMinPanes - s.value[0].min - e.prevPanesSize - e.nextPanesSize, null;
				e.prevPanesSize = ae(r[0]);
			}
			return t > 100 - e.nextPanesSize - s.value[r[1]].min && (r[1] = oe(n).index, e.nextReachedMinPanes = 0, r[1] > n + 1 && s.value.forEach((t, i) => {
				i > n && i < r[1] && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), e.nextPanesSize = r[1] === void 0 ? 0 : D(r[1] - 1), r[1] === void 0) ? (e.nextReachedMinPanes = 0, s.value.forEach((t, r) => {
				r >= n + 1 && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), r[0] !== void 0 && (s.value[r[0]].size = 100 - e.prevPanesSize - D(r[0] - 1)), null) : {
				sums: e,
				panesToResize: r
			};
		}, ae = (e) => s.value.reduce((t, n, r) => t + (r < e ? n.size : 0), 0), D = (e) => s.value.reduce((t, n, r) => t + (r > e + 1 ? n.size : 0), 0), O = (e) => [...s.value].reverse().find((t) => t.index < e && t.size > t.min) || {}, oe = (e) => s.value.find((t) => t.index > e + 1 && t.size > t.min) || {}, se = () => {
			let e = Array.from(u.value?.children || []);
			for (let t of e) {
				let e = t.classList.contains("splitpanes__pane"), n = t.classList.contains("splitpanes__splitter");
				!e && !n && (t.remove(), console.warn("Splitpanes: Only <pane> elements are allowed at the root of <splitpanes>. One of your DOM nodes was removed."));
			}
		}, ce = (e, t, n = !1) => {
			let r = e - 1, a = document.createElement("div");
			a.classList.add("splitpanes__splitter"), n || (a.onmousedown = (e) => v(e, r), typeof window < "u" && "ontouchstart" in window && (a.ontouchstart = (e) => v(e, r)), a.onclick = (e) => b(e, r + 1), i.keyboardStep && (a.setAttribute("tabindex", "0"), a.setAttribute("role", "separator"), a.setAttribute("aria-orientation", i.horizontal ? "horizontal" : "vertical"), a.onkeydown = (e) => te(e, r))), a.ondblclick = (e) => x(e, r + 1), t.parentNode.insertBefore(a, t);
		}, le = (e) => {
			e.onmousedown = null, e.onclick = null, e.ondblclick = null, e.onkeydown = null, e.remove();
		}, ue = () => {
			let e = Array.from(u.value?.children || []);
			for (let t of e) t.className.includes("splitpanes__splitter") && le(t);
			let t = 0;
			for (let n of e) n.className.includes("splitpanes__pane") && (!t && i.firstSplitter ? ce(t, n, !0) : t && ce(t, n), t++);
		}, k = ({ uid: e, ...t }) => {
			let n = c.value[e];
			for (let [e, r] of Object.entries(t)) n[e] = r;
		}, fe = !1, pe = (e) => {
			let t = -1;
			Array.from(u.value?.children || []).some((n) => (n.className.includes("splitpanes__pane") && t++, n.isSameNode(e.el))), s.value.splice(t, 0, {
				...e,
				index: t
			}), s.value.forEach((e, t) => e.index = t), d.value && !fe && (fe = !0, _n(() => {
				ue(), he({ addedPane: s.value[t] }), _e("pane-add", { pane: s.value[t] }), fe = !1;
			}));
		}, me = (e) => {
			let t = s.value.findIndex((t) => t.id === e);
			s.value[t].el = null;
			let n = s.value.splice(t, 1)[0];
			s.value.forEach((e, t) => e.index = t), _n(() => {
				ue(), _e("pane-remove", { pane: n }), he({ removedPane: {
					...n,
					index: t
				} });
			});
		}, he = (e = {}) => {
			!e.addedPane && !e.removedPane ? A() : s.value.some((e) => e.givenSize !== null || e.min || e.max < 100) ? M(e) : ge(), d.value && _e("resized");
		}, ge = () => {
			let e = 100 / l.value, t = 100, n = [], r = [];
			for (let i of s.value) i.size = Math.max(Math.min(e, i.max), i.min), t -= i.size, i.size >= i.max && n.push(i.id), i.size <= i.min && r.push(i.id);
			Math.abs(t) > .1 && N(t, n, r);
		}, A = () => {
			let e = 100, t = [], n = [], r = 0;
			for (let i of s.value) e -= i.size, i.givenSize !== null && r++, i.size >= i.max && t.push(i.id), i.size <= i.min && n.push(i.id);
			let i = 100;
			if (e > .1) {
				for (let t of s.value) t.givenSize === null && (t.size = Math.max(Math.min(e / (l.value - r), t.max), t.min)), i -= t.size;
				i > .1 && N(i, t, n);
			}
		}, M = ({ addedPane: e, removedPane: t } = {}) => {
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
		}, _e = (e, t = void 0, r = !1) => {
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
		w(() => i.firstSplitter, () => ue()), w(() => i.horizontal, (e) => _n(() => {
			n("direction-changed", {
				horizontal: e,
				panes: s.value.map((e) => ({
					min: e.min,
					max: e.max,
					size: e.size
				}))
			});
		})), yr(() => {
			se(), ue(), he(), _e("ready"), d.value = !0;
		}), pt(() => d.value = !1);
		let ve = () => {
			let { class: e, ...t } = a;
			return mn("div", {
				ref: u,
				class: [h.value, e],
				...t
			}, o.default?.());
		};
		return ye("panes", s), ye("indexedPanes", c), ye("horizontal", j(() => i.horizontal)), ye("requestUpdate", k), ye("onPaneAdd", pe), ye("onPaneRemove", me), ye("onPaneClick", ne), (e, t) => (J(), R(f(ve)));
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
		let t = e, n = St("requestUpdate"), r = St("onPaneAdd"), i = St("horizontal"), a = St("onPaneRemove"), o = St("onPaneClick"), s = ar()?.uid, c = St("indexedPanes"), l = j(() => c.value[s]), u = T(null), d = j(() => {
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
		})), yr(() => {
			r({
				id: s,
				el: u.value,
				min: f.value,
				max: p.value,
				givenSize: t.size === void 0 ? null : d.value,
				size: d.value
			});
		}), pt(() => a(s)), (e, t) => (J(), B("div", {
			ref_key: "paneEl",
			ref: u,
			class: "splitpanes__pane",
			onClick: t[0] ||= (t) => V(o)(t, e._.uid),
			style: gt(m.value)
		}, [hr(e.$slots, "default")], 4));
	}
}, ou = "missing-app-name";
try {
	ou = "rechnungswerk";
} catch {
	fn.error("The `@nextcloud/vue` library was used without setting / replacing the `appName`.");
}
var su = ou;
function cu() {
	return V(St("appName", su));
}
var lu = function(e) {
	let t = !1, n;
	return (...r) => (t || (t = !0, n = e(...r)), n);
}(() => {
	let e = Sr("core", "apps", []), t = cu();
	return e.find(({ id: e }) => e === t)?.name ?? t;
});
// node_modules/@nextcloud/vue/dist/chunks/NcAppContent.mjs
lt(_t);
var uu = /* @__PURE__ */ Ct(/* @__PURE__ */ H({
	__name: "NcAppContentDetailsToggle",
	setup(e) {
		let t = xt();
		w(t, n), yr(() => {
			n(t.value);
		}), pt(() => {
			t.value && n(!1);
		});
		function n(e = !0) {
			let t = document.querySelector(".app-navigation .app-navigation-toggle");
			t && (t.style.display = e ? "none" : "", e === !0 && i("toggle-navigation", { open: !1 }));
		}
		return (e, n) => (J(), R(V(q), {
			"aria-label": V(A)("Go back to the list"),
			class: G(["app-details-toggle", { "app-details-toggle--mobile": V(t) }]),
			title: V(A)("Go back to the list"),
			variant: "tertiary"
		}, {
			icon: N(() => [L(V(hn), {
				directional: "",
				path: V(te)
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
}, mu = ue("nextcloud").persist().build(), hu = _e().theming?.name ?? "Nextcloud", gu = /* @__PURE__ */ Ct(/* @__PURE__ */ H({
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
		let r = ce(e, "showDetails"), a = t, o = cu(), s = lu(), l = xt(), u = c(), d = mr(() => e.disableSwipe ? void 0 : u.value, { onSwipeEnd(e, t) {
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
		}, { immediate: !0 }), w(() => e.paneConfigKey, v, { immediate: !0 }), yr(v);
		function _(e) {
			let t = Math.trunc(e.panes[0].size);
			mu.setItem(p.value, JSON.stringify(t)), f.value = t, a("resizeList", { size: t }), fn.debug("[NcAppContent] pane config", { listPaneSize: t });
		}
		function v() {
			let e = parseInt(mu.getItem(p.value) ?? "", 10);
			!isNaN(e) && e !== f.value && (fn.debug("[NcAppContent] pane config", { listPaneSize: e }), f.value = e);
		}
		return (t, i) => (J(), B("main", {
			id: "app-content-vue",
			class: G(["app-content no-snapper", { "app-content--has-list": !!t.$slots.list }])
		}, [
			e.pageHeading ? (J(), B("h1", du, U(e.pageHeading), 1)) : K("", !0),
			t.$slots.list ? (J(), B(I, { key: 1 }, [V(l) || e.layout === "no-split" ? (J(), B("div", {
				key: 0,
				class: G(["app-content-wrapper app-content-wrapper--no-split", {
					"app-content-wrapper--show-details": r.value,
					"app-content-wrapper--show-list": !r.value,
					"app-content-wrapper--mobile": V(l)
				}])
			}, [
				r.value ? (J(), R(uu, {
					key: 0,
					onClick: i[0] ||= ct((e) => r.value = !1, ["stop", "prevent"])
				})) : K("", !0),
				Y(n("div", fu, [hr(t.$slots, "list", {}, void 0, !0)], 512), [[er, !r.value]]),
				r.value ? hr(t.$slots, "default", {}, void 0, !0, 1) : K("", !0)
			], 2)) : e.layout === "vertical-split" || e.layout === "horizontal-split" ? (J(), B("div", pu, [L(V(iu), {
				horizontal: e.layout === "horizontal-split",
				class: G(["default-theme", {
					"splitpanes--horizontal": e.layout === "horizontal-split",
					"splitpanes--vertical": e.layout === "vertical-split"
				}]),
				rtl: V(fe),
				onResized: _
			}, {
				default: N(() => [L(V(au), {
					class: "splitpanes__pane-list",
					size: f.value || m.value.list.size,
					minSize: m.value.list.min,
					maxSize: m.value.list.max
				}, {
					default: N(() => [hr(t.$slots, "list", {}, void 0, !0)]),
					_: 3
				}, 8, [
					"size",
					"minSize",
					"maxSize"
				]), L(V(au), {
					class: "splitpanes__pane-details",
					size: h.value,
					minSize: m.value.details.min,
					maxSize: m.value.details.max
				}, {
					default: N(() => [hr(t.$slots, "default", {}, void 0, !0)]),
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
			])])) : K("", !0)], 64)) : K("", !0),
			t.$slots.list ? K("", !0) : hr(t.$slots, "default", {}, void 0, !0, 2)
		], 2));
	}
}), [["__scopeId", "data-v-5de09463"]]), X = (e, t) => {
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
], bu = { key: 0 }, xu = /*#__PURE__*/ X(_u, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-document-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", bu, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M13,9H18.5L13,3.5V9M6,2H14L20,8V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V4C4,2.89 4.89,2 6,2M15,18V16H6V18H15M18,14V12H6V14H18Z" }, null, -1)], 8, yu))], 16, vu);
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
], Tu = { key: 0 }, Eu = /*#__PURE__*/ X(Su, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-document-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", Tu, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M6,2A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2H6M6,4H13V9H18V20H6V4M8,12V14H16V12H8M8,16V18H13V16H8Z" }, null, -1)], 8, wu))], 16, Cu);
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
], rd = { key: 0 }, id = /*#__PURE__*/ X(ed, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon account-group-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", rd, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z" }, null, -1)], 8, nd))], 16, td);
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
], cd = { key: 0 }, ld = /*#__PURE__*/ X(ad, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon package-variant-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", cd, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M2,10.96C1.5,10.68 1.35,10.07 1.63,9.59L3.13,7C3.24,6.8 3.41,6.66 3.6,6.58L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.66,6.72 20.82,6.88 20.91,7.08L22.36,9.6C22.64,10.08 22.47,10.69 22,10.96L21,11.54V16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V10.96C2.7,11.13 2.32,11.14 2,10.96M12,4.15V4.15L12,10.85V10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V12.69L14,15.59C13.67,15.77 13.3,15.76 13,15.6V19.29L19,15.91M13.85,13.36L20.13,9.73L19.55,8.72L13.27,12.35L13.85,13.36Z" }, null, -1)], 8, sd))], 16, od);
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
], pd = { key: 0 }, md = /*#__PURE__*/ X(ud, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon text-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", pd, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M14,17H7V15H14M17,13H7V11H17M17,9H7V7H17M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, fd))], 16, dd);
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
], vd = { key: 0 }, yd = /*#__PURE__*/ X(hd, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bullhorn-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", vd, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M12,8H4A2,2 0 0,0 2,10V14A2,2 0 0,0 4,16H5V20A1,1 0 0,0 6,21H8A1,1 0 0,0 9,20V16H12L17,20V4L12,8M15,15.6L13,14H4V10H13L15,8.4V15.6M21.5,12C21.5,13.71 20.54,15.26 19,16V8C20.53,8.75 21.5,10.3 21.5,12Z" }, null, -1)], 8, _d))], 16, gd);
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
], Cd = { key: 0 }, wd = /*#__PURE__*/ X(bd, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chart-bar-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", Cd, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z" }, null, -1)], 8, Sd))], 16, xd);
}]]), Td = {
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
}, Ed = ["aria-hidden", "aria-label"], ef = [
	"fill",
	"width",
	"height"
], tf = { key: 0 }, nf = /*#__PURE__*/ X(Td, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon cog-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", tf, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" }, null, -1)], 8, ef))], 16, Ed);
}]]), rf = {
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
}, af = ["aria-hidden", "aria-label"], of = [
	"fill",
	"width",
	"height"
], sf = { key: 0 }, cf = /*#__PURE__*/ X(rf, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon shield-account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", sf, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,5A3,3 0 0,1 15,8A3,3 0 0,1 12,11A3,3 0 0,1 9,8A3,3 0 0,1 12,5M17.13,17C15.92,18.85 14.11,20.24 12,20.92C9.89,20.24 8.08,18.85 6.87,17C6.53,16.5 6.24,16 6,15.47C6,13.82 8.71,12.47 12,12.47C15.29,12.47 18,13.79 18,15.47C17.76,16 17.47,16.5 17.13,17Z" }, null, -1)], 8, of))], 16, af);
}]]), lf = {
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
}, uf = ["aria-hidden", "aria-label"], df = [
	"fill",
	"width",
	"height"
], ff = { key: 0 }, pf = /*#__PURE__*/ X(lf, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon history-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", ff, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3" }, null, -1)], 8, df))], 16, uf);
}]]), mf = {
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
}, hf = ["aria-hidden", "aria-label"], gf = [
	"fill",
	"width",
	"height"
], _f = { key: 0 }, vf = /*#__PURE__*/ X(mf, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon lock-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", _f, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z" }, null, -1)], 8, gf))], 16, hf);
}]]), yf = {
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
}, bf = ["aria-hidden", "aria-label"], xf = [
	"fill",
	"width",
	"height"
], Sf = { key: 0 }, Cf = /*#__PURE__*/ X(yf, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bank-transfer-in-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", Sf, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M2,15V12H5V10L9,13.5L5,17V15H2M22,8.7V10H10V8.7L16,5L22,8.7M10,17H22V19H10V17M15,11H17V16H15V11M11,11H13V16H11V11M19,11H21V16H19V11Z" }, null, -1)], 8, xf))], 16, bf);
}]]), wf = {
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
}, Tf = ["aria-hidden", "aria-label"], Ef = [
	"fill",
	"width",
	"height"
], ep = { key: 0 }, tp = /*#__PURE__*/ X(wf, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon calendar-clock-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", ep, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M6 1V3H5C3.89 3 3 3.89 3 5V19C3 20.1 3.89 21 5 21H11.1C12.36 22.24 14.09 23 16 23C19.87 23 23 19.87 23 16C23 14.09 22.24 12.36 21 11.1V5C21 3.9 20.11 3 19 3H18V1H16V3H8V1M5 5H19V7H5M5 9H19V9.67C18.09 9.24 17.07 9 16 9C12.13 9 9 12.13 9 16C9 17.07 9.24 18.09 9.67 19H5M16 11.15C18.68 11.15 20.85 13.32 20.85 16C20.85 18.68 18.68 20.85 16 20.85C13.32 20.85 11.15 18.68 11.15 16C11.15 13.32 13.32 11.15 16 11.15M15 13V16.69L18.19 18.53L18.94 17.23L16.5 15.82V13Z" }, null, -1)], 8, Ef))], 16, Tf);
}]]), np = {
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
}, rp = ["aria-hidden", "aria-label"], ip = [
	"fill",
	"width",
	"height"
], ap = { key: 0 }, op = /*#__PURE__*/ X(np, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon counter-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", ap, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M4,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M4,6V18H11V6H4M20,18V6H18.76C19,6.54 18.95,7.07 18.95,7.13C18.88,7.8 18.41,8.5 18.24,8.75L15.91,11.3L19.23,11.28L19.24,12.5L14.04,12.47L14,11.47C14,11.47 17.05,8.24 17.2,7.95C17.34,7.67 17.91,6 16.5,6C15.27,6.05 15.41,7.3 15.41,7.3L13.87,7.31C13.87,7.31 13.88,6.65 14.25,6H13V18H15.58L15.57,17.14L16.54,17.13C16.54,17.13 17.45,16.97 17.46,16.08C17.5,15.08 16.65,15.08 16.5,15.08C16.37,15.08 15.43,15.13 15.43,15.95H13.91C13.91,15.95 13.95,13.89 16.5,13.89C19.1,13.89 18.96,15.91 18.96,15.91C18.96,15.91 19,17.16 17.85,17.63L18.37,18H20M8.92,16H7.42V10.2L5.62,10.76V9.53L8.76,8.41H8.92V16Z" }, null, -1)], 8, ip))], 16, rp);
}]]), sp = {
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
}, cp = ["aria-hidden", "aria-label"], lp = [
	"fill",
	"width",
	"height"
], up = { key: 0 }, dp = /*#__PURE__*/ X(sp, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon email-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", up, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, lp))], 16, cp);
}]]), fp = {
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
}, pp = ["aria-hidden", "aria-label"], mp = [
	"fill",
	"width",
	"height"
], hp = { key: 0 }, gp = /*#__PURE__*/ X(fp, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon folder-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", hp, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6H12L10,4Z" }, null, -1)], 8, mp))], 16, pp);
}]]), _p = {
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
}, vp = ["aria-hidden", "aria-label"], yp = [
	"fill",
	"width",
	"height"
], bp = { key: 0 }, xp = /*#__PURE__*/ X(_p, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon magnify-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", bp, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z" }, null, -1)], 8, yp))], 16, vp);
}]]), Sp = {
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
}, Cp = ["aria-hidden", "aria-label"], wp = [
	"fill",
	"width",
	"height"
], Tp = { key: 0 }, Ep = /*#__PURE__*/ X(Sp, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon star-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", Tp, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" }, null, -1)], 8, wp))], 16, Cp);
}]]), em = {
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
}, tm = ["aria-hidden", "aria-label"], nm = [
	"fill",
	"width",
	"height"
], rm = { key: 0 }, im = /*#__PURE__*/ X(em, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon translate-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", rm, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M12.87,15.07L10.33,12.56L10.36,12.53C12.1,10.59 13.34,8.36 14.07,6H17V4H10V2H8V4H1V6H12.17C11.5,7.92 10.44,9.75 9,11.35C8.07,10.32 7.3,9.19 6.69,8H4.69C5.42,9.63 6.42,11.17 7.67,12.56L2.58,17.58L4,19L9,14L12.11,17.11L12.87,15.07M18.5,10H16.5L12,22H14L15.12,19H19.87L21,22H23L18.5,10M15.88,17L17.5,12.67L19.12,17H15.88Z" }, null, -1)], 8, nm))], 16, tm);
}]]);
// src/api/client.ts
function am(e) {
	return se(`/apps/rechnungswerk/api/v1${e}`);
}
function om(e) {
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
async function sm(e) {
	try {
		let { data: t } = await dr.get(am(e));
		return t;
	} catch (e) {
		throw om(e);
	}
}
async function Z(e, t, n) {
	try {
		let { data: r } = n === void 0 ? await dr.post(am(e), t) : await dr.post(am(e), t, n);
		return r;
	} catch (e) {
		throw om(e);
	}
}
async function cm(e, t) {
	try {
		let { data: n } = await dr.patch(am(e), t);
		return n;
	} catch (e) {
		throw om(e);
	}
}
async function lm(e, t) {
	try {
		let { data: n } = await dr.put(am(e), t);
		return n;
	} catch (e) {
		throw om(e);
	}
}
async function um(e) {
	try {
		let { data: t } = await dr.delete(am(e));
		return t;
	} catch (e) {
		throw om(e);
	}
}
async function dm(e, t, n) {
	try {
		let r = new FormData();
		r.append("file", t);
		let { data: i } = await dr.post(am(e), r, { onUploadProgress: (e) => {
			n !== void 0 && e.total !== void 0 && e.total > 0 && n(Math.round(e.loaded / e.total * 100));
		} });
		return i;
	} catch (e) {
		throw om(e);
	}
}
// src/api/whatsnew.ts
var fm = () => sm("/whatsnew"), pm = () => sm("/whatsnew/all"), mm = () => Z("/whatsnew/seen", {});
// src/utils/modalEsc.ts
function hm(e, t) {
	e.target?.closest?.(".v-select.vs--open") || t();
}
// src/werkplusLinks.ts
function gm() {
	return Sr("rechnungswerk", "werkplusLinks", {
		buy: "",
		features: "",
		trial: ""
	});
}
// src/components/WhatsNewDialog.vue?vue&type=script&setup=true&lang.ts
var _m = { class: "whatsnew" }, vm = {
	key: 0,
	class: "whatsnew__empty"
}, ym = { class: "whatsnew__version" }, bm = { class: "whatsnew__icon" }, xm = { class: "whatsnew__body" }, Sm = { class: "whatsnew__entry-title" }, Cm = {
	key: 0,
	class: "whatsnew__badge"
}, wm = { class: "whatsnew__entry-text" }, Tm = {
	key: 0,
	class: "whatsnew__where"
}, Em = { key: 0 }, eh = ["href"], th = { class: "actions" }, nh = "whatsnew-title", rh = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "WhatsNewDialog",
	setup(e, { expose: t }) {
		let r = gm(), i = {
			"account-group": id,
			"chart-bar": wd,
			cog: nf,
			counter: op,
			email: dp,
			"file-document": xu,
			folder: gp,
			magnify: xp,
			star: Ep,
			translate: im
		}, a = T(!1), o = T([]), s = T(!1), c = y("rechnungswerk", "Was ist neu in RechnungsWerk");
		yr(async () => {
			try {
				let e = await fm();
				e.entries.length > 0 && (o.value = [{
					version: e.version,
					entries: e.entries
				}], s.value = !1, a.value = !0);
			} catch {}
		});
		async function u() {
			if (a.value = !1, !s.value) try {
				await mm();
			} catch {}
		}
		return t({ openArchive: async function() {
			try {
				let e = await pm();
				if (a.value && !s.value) return;
				o.value = e.versions, s.value = !0, a.value = !0;
			} catch {}
		} }), (e, t) => a.value ? (J(), R(V(vr), {
			key: 0,
			labelId: nh,
			onKeydown: t[0] ||= E((e) => V(hm)(e, u), ["esc"]),
			onClose: u
		}, {
			default: N(() => [n("div", _m, [
				n("h2", { id: nh }, U(V(c)), 1),
				s.value && o.value.length === 0 ? (J(), B("p", vm, U(V(y)("rechnungswerk", "Noch keine Neuerungen.")), 1)) : K("", !0),
				(J(!0), B(I, null, l(o.value, (e) => (J(), B("div", {
					key: e.version,
					class: "whatsnew__group"
				}, [n("p", ym, U(V(y)("rechnungswerk", "Version {version}", { version: e.version })), 1), (J(!0), B(I, null, l(e.entries, (t, a) => (J(), B("div", {
					key: e.version + "-" + a,
					class: "whatsnew__entry"
				}, [n("div", bm, [(J(), R(f(function(e) {
					return i[e] ?? Ep;
				}(t.icon)), { size: 22 }))]), n("div", xm, [
					n("h3", Sm, [z(U(t.title) + " ", 1), t.plus ? (J(), B("span", Cm, "WerkPlus")) : K("", !0)]),
					n("p", wm, U(t.text), 1),
					t.where ? (J(), B("p", Tm, [
						z(U(V(y)("rechnungswerk", "Zu finden unter")) + " ", 1),
						n("b", null, U(t.where), 1),
						t.adminOnly ? (J(), B("span", Em, U(" " + V(y)("rechnungswerk", "(nur für Administratoren)")), 1)) : K("", !0)
					])) : K("", !0),
					t.plus ? (J(), B("a", {
						key: 1,
						class: "whatsnew__link",
						href: V(r).features,
						target: "_blank",
						rel: "noreferrer noopener"
					}, U(V(y)("rechnungswerk", "Mehr zu WerkPlus")), 9, eh)) : K("", !0)
				])]))), 128))]))), 128)),
				n("div", th, [L(V(q), {
					variant: "primary",
					onClick: u
				}, {
					default: N(() => [z(U(s.value ? V(y)("rechnungswerk", "Schließen") : V(y)("rechnungswerk", "Alles klar")), 1)]),
					_: 1
				})])
			])]),
			_: 1
		})) : K("", !0);
	}
}), [["__scopeId", "data-v-20e2cd4c"]]), ih = () => sm("/permission-info"), ah = () => sm("/permissions"), oh = (e) => lm("/permissions", e), sh = (e) => sm(`/principals/search?query=${encodeURIComponent(e)}`), ch = wi("permissions", () => {
	let e = T(null), t = T(!1);
	return {
		info: e,
		loaded: t,
		fetch: async function() {
			try {
				e.value = await ih();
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
function lh() {
	return Sr("rechnungswerk", "sepaEnabled", !1) === !0;
}
function uh() {
	return Sr("rechnungswerk", "sepaOpenBatches", !1) === !0;
}
function dh() {
	return Sr("rechnungswerk", "recurringEnabled", !1) === !0;
}
// src/App.vue
var fh = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "App",
	setup(e) {
		let t = ch(), n = j(() => t.info?.hasAccess ?? !1), r = lh(), i = j(() => t.info?.isAdmin ?? !1), a = T(null);
		function o(e) {
			e?.preventDefault(), a.value?.openArchive();
		}
		return yr(() => {
			t.fetch();
		}), (e, s) => {
			let c = Se("router-view");
			return J(), R(V(hc), { appName: "rechnungswerk" }, {
				default: N(() => [V(t).loaded ? n.value ? (J(), B(I, { key: 2 }, [
					L(V(Cc), null, {
						footer: N(() => [
							L(V(ru), {
								name: V(y)("rechnungswerk", "Protokoll"),
								to: { name: "audit" }
							}, {
								icon: N(() => [L(pf, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(V(ru), {
								name: V(y)("rechnungswerk", "Neuerungen"),
								onClick: o
							}, {
								icon: N(() => [L(yd, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(V(ru), {
								name: V(y)("rechnungswerk", "Einstellungen"),
								to: { name: "my-contact" }
							}, {
								icon: N(() => [L(nf, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							i.value ? (J(), R(V(ru), {
								key: 0,
								name: V(y)("rechnungswerk", "Verwaltung"),
								to: { name: "settings" }
							}, {
								icon: N(() => [L(cf, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : K("", !0)
						]),
						default: N(() => [
							L(V(ru), {
								name: V(y)("rechnungswerk", "Rechnungen"),
								to: { name: "invoices" }
							}, {
								icon: N(() => [L(xu, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							V(r) || V(uh)() ? (J(), R(V(ru), {
								key: 0,
								name: V(y)("rechnungswerk", "Lastschriften"),
								to: { name: "sepa-batches" }
							}, {
								icon: N(() => [L(Cf, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : K("", !0),
							L(V(ru), {
								name: V(y)("rechnungswerk", "Serienrechnungen"),
								to: { name: "recurring" }
							}, {
								icon: N(() => [L(tp, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(V(ru), {
								name: V(y)("rechnungswerk", "Angebote"),
								to: { name: "quotes" }
							}, {
								icon: N(() => [L(Eu, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(V(ru), {
								name: V(y)("rechnungswerk", "Kunden"),
								to: { name: "customers" }
							}, {
								icon: N(() => [L(id, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(V(ru), {
								name: V(y)("rechnungswerk", "Produkte"),
								to: { name: "products" }
							}, {
								icon: N(() => [L(ld, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(V(ru), {
								name: V(y)("rechnungswerk", "Textbausteine"),
								to: { name: "text-snippets" }
							}, {
								icon: N(() => [L(md, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(V(ru), {
								name: V(y)("rechnungswerk", "Auswertung"),
								to: { name: "reports" }
							}, {
								icon: N(() => [L(wd, { size: 20 })]),
								_: 1
							}, 8, ["name"])
						]),
						_: 1
					}),
					L(V(gu), null, {
						default: N(() => [L(c)]),
						_: 1
					}),
					L(rh, {
						ref_key: "whatsNew",
						ref: a
					}, null, 512)
				], 64)) : (J(), R(V(gu), { key: 1 }, {
					default: N(() => [L(V(ve), {
						name: V(y)("rechnungswerk", "Kein Zugriff"),
						description: V(y)("rechnungswerk", "Du bist für RechnungsWerk nicht freigeschaltet. Wende dich an einen Administrator.")
					}, {
						icon: N(() => [L(vf, { size: 20 })]),
						_: 1
					}, 8, ["name", "description"])]),
					_: 1
				})) : (J(), R(V(gu), { key: 0 }, {
					default: N(() => [L(V(xe), {
						class: "rw-app-loading",
						size: 44
					})]),
					_: 1
				}))]),
				_: 1
			});
		};
	}
}), [["__scopeId", "data-v-0346dcc0"]]);
// node_modules/@nextcloud/vue/dist/functions/dialog/index.mjs
function ph(e, t = {}, n = {}) {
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
var mh = ["role"], hh = { class: "notecard__content" }, gh = {
	key: 0,
	class: "notecard__heading"
}, _h = { class: "notecard__text" }, vh = {
	key: 0,
	class: "notecard__actions"
}, Q = /* @__PURE__ */ Ct(/* @__PURE__ */ H({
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
				case "neutral": return ot;
				default: return xr;
			}
		});
		return (t, a) => (J(), B("div", {
			class: G(["notecard", {
				[`notecard--${e.type}`]: e.type,
				"notecard--legacy": V(en),
				"notecard--with-actions": r.actions
			}]),
			role: i.value ? "alert" : "note"
		}, [
			hr(t.$slots, "icon", {}, () => [L(V(hn), {
				path: o.value,
				class: G(["notecard__icon", { "notecard__icon--heading": e.heading }]),
				inline: ""
			}, null, 8, ["path", "class"])], !0),
			n("div", hh, [e.heading ? (J(), B("p", gh, U(e.heading), 1)) : K("", !0), hr(t.$slots, "default", {}, () => [n("p", _h, U(e.text), 1)], !0)]),
			r.actions ? (J(), B("div", vh, [hr(t.$slots, "actions", {}, void 0, !0)])) : K("", !0)
		], 10, mh));
	}
}), [["__scopeId", "data-v-c0e644a0"]]), yh = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-move\" viewBox=\"0 0 24 24\"><path d=\"M14,18V15H10V11H14V8L19,13M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z\" /></svg>", bh = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-multiple\" viewBox=\"0 0 24 24\"><path d=\"M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z\" /></svg>", xh = class extends Error {}, Sh = class {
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
		let { default: e } = await import("./FilePicker-qWi4RBGN-D4pwcTNY.chunk.mjs"), t = await ph(e, {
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
		if (!Array.isArray(t) || t.length === 0) throw new xh("FilePicker: No nodes selected");
		return t;
	}
	async pick() {
		let e = await this.pickNodes();
		return this.multiSelect ? e.map((e) => e.path) : e[0]?.path ?? "/";
	}
}, Ch = class {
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
			let r = [], i = t[0]?.displayname || ir(n);
			if (e === 1) {
				let e = ft("Choose");
				t.length === 1 ? e = ft("Choose {file}", { file: i }) : this.multiSelect && (e = Cn("Choose %n file", "Choose %n files", t.length)), r.push({
					callback: () => {},
					label: e,
					variant: "primary"
				});
			}
			return (e === 4 || e === 3) && r.push({
				callback: () => {},
				label: i ? ft("Copy to {target}", { target: i }) : ft("Copy"),
				icon: bh,
				variant: e === 3 ? "primary" : "secondary"
			}), (e === 4 || e === 2) && r.push({
				callback: () => {},
				label: i ? ft("Move to {target}", { target: i }) : ft("Move"),
				icon: yh,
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
		return new Sh(this.title, this.multiSelect, this.mimeTypeFilter, this.directoriesAllowed, this.noMenu, this.buttons, this.path, this.filter, this.canPick, this.container, this.disabledNavigation);
	}
};
function wh(e) {
	return new Ch(e);
}
// node_modules/vue-material-design-icons/InformationOutline.vue
var Th = {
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
}, Eh = ["aria-hidden", "aria-label"], eg = [
	"fill",
	"width",
	"height"
], tg = { key: 0 }, ng = /*#__PURE__*/ X(Th, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon information-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", tg, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z" }, null, -1)], 8, eg))], 16, Eh);
}]]), rg = { class: "info-icon-wrapper" }, ig = {
	class: "info-popup",
	tabindex: "0"
}, ag = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "InfoIcon",
	setup(e) {
		return (e, t) => (J(), B("span", rg, [L(V(d), {
			popupRole: "tooltip",
			noFocusTrap: ""
		}, {
			trigger: N(() => [L(ng, {
				class: "info-icon",
				size: 14,
				tabindex: "0"
			})]),
			default: N(() => [n("div", ig, [hr(e.$slots, "default", {}, void 0, !0)])]),
			_: 3
		})]));
	}
}), [["__scopeId", "data-v-6c57a620"]]), og = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "DebitStatusChip",
	props: {
		status: {},
		paid: { type: Boolean },
		cancelled: { type: Boolean }
	},
	setup(e) {
		let t = e, n = j(() => t.status === "scheduled" ? y("rechnungswerk", "Lastschrift eingeplant") : t.status === "submitted" ? y("rechnungswerk", "Lastschrift eingereicht") : y("rechnungswerk", "Rücklastschrift"));
		return (t, r) => e.status && !e.cancelled ? (J(), B("span", {
			key: 0,
			class: G([
				"rw-pill",
				"rw-debit-chip",
				e.status === "returned" && e.paid ? "rw-debit-chip--settled" : `rw-debit-chip--${e.status}`
			])
		}, U(n.value), 3)) : K("", !0);
	}
}), [["__scopeId", "data-v-e26971ad"]]), sg = {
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
}, cg = ["aria-hidden", "aria-label"], lg = [
	"fill",
	"width",
	"height"
], ug = { key: 0 }, dg = /*#__PURE__*/ X(sg, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon plus-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", ug, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" }, null, -1)], 8, lg))], 16, cg);
}]]), fg = {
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
}, pg = ["aria-hidden", "aria-label"], mg = [
	"fill",
	"width",
	"height"
], hg = { key: 0 }, gg = /*#__PURE__*/ X(fg, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon download-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", hg, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z" }, null, -1)], 8, mg))], 16, pg);
}]]), _g = {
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
}, vg = ["aria-hidden", "aria-label"], yg = [
	"fill",
	"width",
	"height"
], bg = { key: 0 }, xg = /*#__PURE__*/ X(_g, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon content-copy-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", bg, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z" }, null, -1)], 8, yg))], 16, vg);
}]]), Sg = {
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
}, Cg = ["aria-hidden", "aria-label"], wg = [
	"fill",
	"width",
	"height"
], Tg = { key: 0 }, Eg = /*#__PURE__*/ X(Sg, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon pencil-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", Tg, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z" }, null, -1)], 8, wg))], 16, Cg);
}]]), e_ = {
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
}, t_ = ["aria-hidden", "aria-label"], n_ = [
	"fill",
	"width",
	"height"
], r_ = { key: 0 }, i_ = /*#__PURE__*/ X(e_, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon close-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", r_, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z" }, null, -1)], 8, n_))], 16, t_);
}]]), a_ = {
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
}, o_ = ["aria-hidden", "aria-label"], s_ = [
	"fill",
	"width",
	"height"
], c_ = { key: 0 }, l_ = /*#__PURE__*/ X(a_, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon check-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", c_, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" }, null, -1)], 8, s_))], 16, o_);
}]]), u_ = {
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
}, d_ = ["aria-hidden", "aria-label"], f_ = [
	"fill",
	"width",
	"height"
], p_ = { key: 0 }, m_ = /*#__PURE__*/ X(u_, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon clock-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", p_, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z" }, null, -1)], 8, f_))], 16, d_);
}]]), h_ = {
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
}, g_ = ["aria-hidden", "aria-label"], __ = [
	"fill",
	"width",
	"height"
], v_ = { key: 0 }, y_ = /*#__PURE__*/ X(h_, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon help-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", v_, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z" }, null, -1)], 8, __))], 16, g_);
}]]), b_ = {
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
}, x_ = ["aria-hidden", "aria-label"], S_ = [
	"fill",
	"width",
	"height"
], C_ = { key: 0 }, w_ = /*#__PURE__*/ X(b_, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon alert-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", C_, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z" }, null, -1)], 8, S_))], 16, x_);
}]]), T_ = {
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
}, E_ = ["aria-hidden", "aria-label"], e1 = [
	"fill",
	"width",
	"height"
], t1 = { key: 0 }, n1 = /*#__PURE__*/ X(T_, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon checkbox-blank-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", t1, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,5V19H5V5H19Z" }, null, -1)], 8, e1))], 16, E_);
}]]), r1 = {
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
}, i1 = ["aria-hidden", "aria-label"], a1 = [
	"fill",
	"width",
	"height"
], o1 = { key: 0 }, s1 = /*#__PURE__*/ X(r1, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon checkbox-marked-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", o1, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M10,17L5,12L6.41,10.58L10,14.17L17.59,6.58L19,8M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, a1))], 16, i1);
}]]), c1 = {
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
}, l1 = ["aria-hidden", "aria-label"], u1 = [
	"fill",
	"width",
	"height"
], d1 = { key: 0 }, f1 = /*#__PURE__*/ X(c1, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon check-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", d1, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" }, null, -1)], 8, u1))], 16, l1);
}]]), p1 = {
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
}, m1 = ["aria-hidden", "aria-label"], h1 = [
	"fill",
	"width",
	"height"
], g1 = { key: 0 }, _1 = /*#__PURE__*/ X(p1, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon close-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", g1, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" }, null, -1)], 8, h1))], 16, m1);
}]]), v1 = () => sm("/invoices"), y1 = (e) => sm(`/invoices/${e}`), b1 = (e) => Z("/invoices", { data: e }), x1 = (e, t) => cm(`/invoices/${e}`, { data: t }), S1 = (e) => um(`/invoices/${e}`), C1 = (e) => Z(`/invoices/${e}/commit`, {}), w1 = (e) => Z(`/invoices/${e}/cancel`, {}), T1 = (e) => Z(`/invoices/${e}/duplicate`, {}), E1 = (e, t) => Z(`/invoices/${e}/pay`, t ? { date: t } : {}), e0 = (e) => Z(`/invoices/${e}/unpay`, {}), t0 = (e) => am(`/invoices/${e}/pdf`), n0 = (e) => am(`/invoices/${e}/preview`) + "?t=" + Date.now(), r0 = (e) => {
	let t = document.createElement("a");
	t.href = t0(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, i0 = (e, t) => Z(`/invoices/${e}/send`, t), a0 = (e) => Z(`/invoices/${e}/datev`, {}), o0 = wi("invoice", () => {
	let e = T([]), t = T(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await v1();
		} finally {
			t.value = !1;
		}
	}
	return {
		invoices: e,
		loading: t,
		fetchAll: n,
		get: (e) => y1(e),
		create: async function(e) {
			let t = await b1(e);
			return await n(), t;
		},
		update: async function(e, t) {
			let r = await x1(e, t);
			return await n(), r;
		},
		remove: async function(t) {
			await S1(t), e.value = e.value.filter((e) => e.id !== t);
		},
		commit: async function(e) {
			let t = await C1(e);
			return await n(), t;
		},
		cancel: async function(e) {
			let t = await w1(e);
			return await n(), t;
		},
		duplicate: async function(e) {
			let t = await T1(e);
			return await n(), t;
		},
		markPaid: async function(e, t) {
			let r = await E1(e, t);
			return await n(), r;
		},
		markUnpaid: async function(e) {
			let t = await e0(e);
			return await n(), t;
		}
	};
}), s0 = [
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
], c0 = {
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
}, l0 = [
	1900,
	700,
	0
], u0 = "Gem. § 19 UStG enthält der Rechnungsbetrag keine Umsatzsteuer.", d0 = {
	invoice: "Rechnung",
	quote: "Angebot"
}, f0 = {
	opening: "Anrede & Einleitung",
	closing: "Schlusstext"
}, p0 = {
	draft: "Entwurf",
	committed: "Festgeschrieben",
	cancelled: "Storniert"
}, m0 = {
	invoice: "Rechnung",
	cancellation: "Storno",
	quote: "Angebot",
	recurring_template: "Serienvorlage"
}, h0 = {
	draft: "Entwurf",
	open: "Offen",
	expired: "Abgelaufen",
	accepted: "Angenommen",
	rejected: "Abgelehnt",
	converted: "Übernommen",
	superseded: "Revidiert"
}, g0 = [
	"customerNumber",
	"contactPerson",
	"orderNumber",
	"referenceNumber",
	"buyerReference",
	"contractNumber",
	"projectReference",
	"supplierNumber"
], _0 = (e) => Z("/smtp/test", e), v0 = () => sm("/settings"), y0 = (e) => lm("/settings", { data: e }), b0 = (e) => lm("/settings/logo", { path: e }), x0 = () => um("/settings/logo"), S0 = (e) => `${am("/settings/logo")}?v=${e}`, C0 = (e) => lm("/settings/archive-folder", { path: e }), w0 = () => um("/settings/archive-folder"), T0 = wi("settings", () => {
	let e = T(null), t = T(!1), n = T(!1), r = j(() => {
		let t = e.value?.taxRates;
		return Array.isArray(t) && t.length > 0 ? t : l0.map((e) => ({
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
				e.value = await v0();
			} finally {
				t.value = !1;
			}
		},
		save: async function(t) {
			n.value = !0;
			try {
				return e.value = await y0(t), e.value;
			} finally {
				n.value = !1;
			}
		}
	};
});
function E0(e, t, n) {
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
function ev(e) {
	return e == null || String(e).trim() === "" ? "1" : E0(e, 3, 9);
}
function tv(e) {
	return e == null || String(e).trim() === "" ? "0" : E0(e, 4, 9);
}
function nv(e) {
	if (e === null) return "";
	let [t, n] = e.split("."), r = t.startsWith("-") ? "-" : "";
	return r + (r ? t.slice(1) : t).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (n ? "," + n : "");
}
function rv(e) {
	if (e == null) return "";
	let t = String(e).trim();
	if (t === "") return "";
	if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(t)) return t;
	let n = t.startsWith("-");
	(n || t.startsWith("+")) && (t = t.slice(1));
	let [r, i = ""] = t.split("."), a = r.replace(/^0+/, "") || "0", o = i.replace(/0+$/, "");
	return nv((n && (a !== "0" || o !== "") ? "-" : "") + a + (o === "" ? "" : "." + o));
}
// src/utils/money.ts
function iv(e) {
	return e == null ? "" : nv((e / 1e4).toFixed(4).replace(/(\.\d\d)(\d*?)0+$/, "$1$2"));
}
function av(e) {
	let t = tv(e);
	return t === null ? 0 : Math.round(Number.parseFloat(t) * 1e4);
}
function ov(e) {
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
function sv(e) {
	let t = e / 100;
	return `${Number.isInteger(t) ? t : t.toFixed(1).replace(".", ",")} %`;
}
function cv(e) {
	let t = e.trim().replace(",", ".");
	return t === "" || !/^\d{1,2}(\.\d)?$/.test(t) ? null : Math.round(Number(t) * 100);
}
// src/views/InvoicesView.vue?vue&type=script&setup=true&lang.ts
var lv = { class: "rw-view" }, uv = { class: "rw-view__head" }, dv = { key: 2 }, fv = { class: "rw-filterbar" }, pv = ["onClick"], mv = { class: "rw-chip__n" }, hv = {
	key: 0,
	class: "rw-chip rw-chip--sum"
}, gv = { class: "rw-table-wrap" }, _v = { class: "rw-table" }, vv = { class: "rw-th-info" }, yv = { class: "rw-info-popup" }, bv = { class: "rw-info-popup__hint" }, xv = { class: "rw-info-popup__group" }, Sv = { class: "rw-legend__label" }, Cv = { class: "rw-legend__item" }, wv = { class: "rw-legend__item" }, Tv = { class: "rw-legend__item" }, Ev = {
	key: 0,
	class: "rw-info-popup__group"
}, ey = { class: "rw-legend__label" }, ty = { class: "rw-legend__item" }, ny = { class: "rw-legend__item" }, ry = { class: "rw-legend__item" }, iy = { class: "rw-legend__item" }, ay = { class: "rw-legend__item" }, oy = { class: "num" }, sy = { class: "rw-col-paid" }, cy = ["onClick"], ly = { class: "rw-status-cell" }, uy = { class: "rw-nowrap" }, dy = {
	key: 0,
	class: "rw-pill"
}, fy = { class: "num" }, py = ["aria-label", "onKeyup"], my = ["title", "onClick"], hy = { class: "rw-col-paid" }, gy = [
	"aria-label",
	"title",
	"onClick"
], _y = { class: "rw-col-actions" }, vy = { class: "rw-actions" }, yy = 864e5, by = /* @__PURE__ */ H({
	__name: "InvoicesView",
	setup(e) {
		let t = gs(), r = o0(), i = T0(), a = T(""), o = j(() => !!i.settings?.imapHost), s = j(() => r.invoices.some((e) => !!e.datevStatus)), c = j(() => o.value || s.value), u = [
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
			return n.setHours(0, 0, 0, 0), Math.round((t.getTime() - n.getTime()) / yy);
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
			draft: Eg,
			committed: vf,
			cancelled: i_
		}, O = {
			pending: m_,
			confirmed: l_,
			unknown: y_,
			failed: i_,
			send_failed: w_,
			sending: y_
		}, oe = (e) => ae[e] ?? xu, se = (e) => e ? O[e] ?? null : null, ce = {
			pending: y("rechnungswerk", "An DATEV gesendet – Bestätigung ausstehend"),
			confirmed: y("rechnungswerk", "Von DATEV bestätigt (Beleg angenommen)"),
			unknown: y("rechnungswerk", "DATEV-Antwort prüfen"),
			failed: y("rechnungswerk", "Von DATEV abgelehnt"),
			send_failed: y("rechnungswerk", "Nicht an DATEV gesendet, im Editor nachsenden"),
			sending: y("rechnungswerk", "DATEV-Versand unklar, nach 20 Minuten im Editor erneut senden")
		}, le = (e) => ce[e] ?? "", ue = (e) => y("rechnungswerk", p0[e] ?? e), de = (e) => y("rechnungswerk", m0[e] ?? e), k = (e) => e.relatedNumber ? y("rechnungswerk", "{type} zu Rechnung {number}", {
			type: de(e.invoiceType),
			number: e.relatedNumber
		}) : de(e.invoiceType);
		yr(() => {
			r.fetchAll().catch((e) => {
				a.value = e.message ?? y("rechnungswerk", "Laden fehlgeschlagen");
			}), i.fetch().catch(() => {});
		});
		function fe() {
			t.push({ name: "invoice-new" });
		}
		async function pe(e) {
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
			return J(), B("div", lv, [
				n("div", uv, [n("h2", null, U(V(y)("rechnungswerk", "Rechnungen")), 1), L(V(q), {
					variant: "primary",
					onClick: fe
				}, {
					icon: N(() => [L(dg, { size: 20 })]),
					default: N(() => [z(" " + U(V(y)("rechnungswerk", "Neue Rechnung")), 1)]),
					_: 1
				})]),
				a.value ? (J(), R(V(Q), {
					key: 0,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : K("", !0),
				!V(r).loading && V(r).invoices.length === 0 ? (J(), R(V(ve), {
					key: 1,
					name: V(y)("rechnungswerk", "Noch keine Rechnungen"),
					description: V(y)("rechnungswerk", "Lege deine erste Rechnung an.")
				}, {
					icon: N(() => [L(xu, { size: 20 })]),
					_: 1
				}, 8, ["name", "description"])) : V(r).invoices.length > 0 ? (J(), B("div", dv, [n("div", fv, [(J(), B(I, null, l(u, (e) => n("button", {
					key: e.key,
					class: G(["rw-chip", {
						"rw-chip--active": d.value === e.key,
						"rw-chip--overdue": e.key === "overdue"
					}]),
					onClick: (t) => d.value = e.key
				}, [z(U(V(y)("rechnungswerk", e.label)) + " ", 1), n("span", mv, U(m.value[e.key]), 1)], 10, pv)), 64)), g.value > 0 ? (J(), B("span", hv, [z(U(V(y)("rechnungswerk", "Offen gesamt:")) + " ", 1), n("strong", null, U(V($)(g.value)), 1)])) : K("", !0)]), n("div", gv, [n("table", _v, [n("thead", null, [n("tr", null, [
					n("th", null, [n("span", vv, [z(U(V(y)("rechnungswerk", "Status")) + " ", 1), L(ag, null, {
						default: N(() => [n("div", yv, [
							n("p", bv, U(V(y)("rechnungswerk", "Pro Zeile: links der Rechnungsstatus, rechts (falls vorhanden) der DATEV-Status.")), 1),
							n("div", xv, [
								n("span", Sv, U(V(y)("rechnungswerk", "Rechnung")), 1),
								n("span", Cv, [L(vf, {
									size: 16,
									class: "rw-sicon rw-sicon--committed"
								}), z(" " + U(V(y)("rechnungswerk", "Festgeschrieben")), 1)]),
								n("span", wv, [L(Eg, {
									size: 16,
									class: "rw-sicon rw-sicon--draft"
								}), z(" " + U(V(y)("rechnungswerk", "Entwurf")), 1)]),
								n("span", Tv, [L(i_, {
									size: 16,
									class: "rw-sicon rw-sicon--cancelled"
								}), z(" " + U(V(y)("rechnungswerk", "Storniert")), 1)])
							]),
							c.value ? (J(), B("div", Ev, [
								n("span", ey, U(V(y)("rechnungswerk", "DATEV-Übergabe")), 1),
								n("span", ty, [L(l_, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-confirmed"
								}), z(" " + U(V(y)("rechnungswerk", "bestätigt")), 1)]),
								n("span", ny, [L(m_, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-pending"
								}), z(" " + U(V(y)("rechnungswerk", "gesendet")), 1)]),
								n("span", ry, [L(y_, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-unknown"
								}), z(" " + U(V(y)("rechnungswerk", "Antwort prüfen")), 1)]),
								n("span", iy, [L(w_, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-send_failed"
								}), z(" " + U(V(y)("rechnungswerk", "nicht gesendet")), 1)]),
								n("span", ay, [L(y_, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-sending"
								}), z(" " + U(V(y)("rechnungswerk", "Versand unklar")), 1)])
							])) : K("", !0)
						])]),
						_: 1
					})])]),
					n("th", null, U(V(y)("rechnungswerk", "Nummer")), 1),
					n("th", null, U(V(y)("rechnungswerk", "Empfänger")), 1),
					n("th", null, U(V(y)("rechnungswerk", "Datum")), 1),
					n("th", oy, U(V(y)("rechnungswerk", "Brutto")), 1),
					n("th", sy, U(V(y)("rechnungswerk", "Bezahlt")), 1),
					i[2] ||= n("th", { class: "rw-col-actions" }, null, -1)
				])]), n("tbody", null, [(J(!0), B(I, null, l(_.value, (e) => {
					var r;
					return J(), B("tr", {
						key: e.id,
						class: G(["rw-row-clickable", { "rw-row--overdue": e.paymentStatus === "overdue" }]),
						onClick: (n) => function(e) {
							t.push({
								name: "invoice-detail",
								params: { id: String(e) }
							});
						}(e.id)
					}, [
						n("td", null, [n("span", ly, [(J(), R(f(oe(e.status)), {
							size: 20,
							class: G(["rw-sicon", `rw-sicon--${e.status}`]),
							title: ue(e.status)
						}, null, 8, ["class", "title"])), c.value && e.datevStatus && se(e.datevStatus) ? (J(), R(f(se(e.datevStatus)), {
							key: 0,
							size: 18,
							class: G(["rw-sicon", `rw-sicon--datev-${e.datevStatus}`]),
							title: le(e.datevStatus)
						}, null, 8, ["class", "title"])) : K("", !0)])]),
						n("td", uy, [
							z(U(e.number ?? V(y)("rechnungswerk", "(Entwurf)")) + " ", 1),
							e.invoiceType === "invoice" ? K("", !0) : Y((J(), B("span", dy, [z(U(de(e.invoiceType)), 1)])), [[o, k(e)]]),
							L(og, {
								status: e.directDebit?.status,
								paid: e.paidAt !== null,
								cancelled: e.status === "cancelled"
							}, null, 8, [
								"status",
								"paid",
								"cancelled"
							])
						]),
						n("td", null, U(e.recipientName ?? "—"), 1),
						n("td", null, U((r = e.issueDate ?? e.createdAt) ? new Date(r).toLocaleDateString() : "—"), 1),
						n("td", fy, [n("span", { class: G(x(e)) }, U(V($)(e.totalCents)), 3), C.value === e.id ? (J(), B("div", {
							key: 0,
							class: "rw-paid-edit",
							onClick: i[1] ||= ct(() => {}, ["stop"])
						}, [
							Y(n("input", {
								"onUpdate:modelValue": i[0] ||= (e) => w.value = e,
								type: "date",
								class: "rw-input rw-paid-input",
								"aria-label": V(y)("rechnungswerk", "Zahldatum"),
								onKeyup: [E((t) => ie(e), ["enter"]), E(re, ["esc"])]
							}, null, 40, py), [[D, w.value]]),
							L(V(q), {
								variant: "primary",
								"aria-label": V(y)("rechnungswerk", "Zahldatum speichern"),
								title: V(y)("rechnungswerk", "Zahldatum speichern"),
								onClick: ct((t) => ie(e), ["stop"])
							}, {
								icon: N(() => [L(f1, { size: 18 })]),
								_: 1
							}, 8, [
								"aria-label",
								"title",
								"onClick"
							]),
							L(V(q), {
								variant: "tertiary",
								"aria-label": V(y)("rechnungswerk", "Abbrechen"),
								title: V(y)("rechnungswerk", "Abbrechen"),
								onClick: ct(re, ["stop"])
							}, {
								icon: N(() => [L(_1, { size: 18 })]),
								_: 1
							}, 8, ["aria-label", "title"])
						])) : e.paymentStatus === "paid" ? (J(), B("button", {
							key: 1,
							type: "button",
							class: "rw-subline rw-subline--editable",
							title: V(y)("rechnungswerk", "Zahldatum ändern"),
							onClick: ct((t) => function(e) {
								a.value = "", w.value = function(e) {
									let t = e ? v(e) : /* @__PURE__ */ new Date(), n = String(t.getMonth() + 1).padStart(2, "0"), r = String(t.getDate()).padStart(2, "0");
									return `${t.getFullYear()}-${n}-${r}`;
								}(e.paidAt), C.value = e.id;
							}(e), ["stop"])
						}, U(te(e)), 9, my)) : te(e) ? (J(), B("div", {
							key: 2,
							class: G(["rw-subline", { "rw-subline--overdue": e.paymentStatus === "overdue" }])
						}, U(te(e)), 3)) : K("", !0)]),
						n("td", hy, [e.paymentStatus ? (J(), B("button", {
							key: 0,
							class: G(["rw-paybox", e.paymentStatus === "paid" ? "rw-paybox--paid" : "rw-paybox--open"]),
							"aria-label": ne(e),
							title: e.paymentStatus === "paid" ? e.paidAt ? y("rechnungswerk", "Bezahlt am {date} – klicken, um die Zahlung zurückzunehmen", { date: b(e.paidAt) }) : y("rechnungswerk", "Bezahlt – klicken, um die Zahlung zurückzunehmen") : y("rechnungswerk", "Als bezahlt markieren"),
							onClick: ct((t) => S(e), ["stop"])
						}, [(J(), R(f(e.paymentStatus === "paid" ? s1 : n1), { size: 22 }))], 10, gy)) : K("", !0)]),
						n("td", _y, [n("div", vy, [e.invoiceType === "cancellation" ? K("", !0) : (J(), R(V(q), {
							key: 0,
							variant: "tertiary",
							"aria-label": V(y)("rechnungswerk", "Duplizieren"),
							title: V(y)("rechnungswerk", "Als Vorlage für neue Rechnung duplizieren"),
							onClick: ct((t) => pe(e.id), ["stop"])
						}, {
							icon: N(() => [L(xg, { size: 20 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						])), e.status === "draft" ? K("", !0) : (J(), R(V(q), {
							key: 1,
							variant: "tertiary",
							"aria-label": V(y)("rechnungswerk", "PDF herunterladen"),
							title: V(y)("rechnungswerk", "PDF herunterladen"),
							onClick: ct((t) => function(e) {
								r0(e);
							}(e.id), ["stop"])
						}, {
							icon: N(() => [L(gg, { size: 20 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						]))])])
					], 10, cy);
				}), 128))])])])])) : K("", !0)
			]);
		};
	}
}), xy = {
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
}, Sy = ["aria-hidden", "aria-label"], Cy = [
	"fill",
	"width",
	"height"
], wy = { key: 0 }, Ty = /*#__PURE__*/ X(xy, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon delete-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", wy, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" }, null, -1)], 8, Cy))], 16, Sy);
}]]), Ey = {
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
}, e2 = ["aria-hidden", "aria-label"], t2 = [
	"fill",
	"width",
	"height"
], n2 = { key: 0 }, r2 = /*#__PURE__*/ X(Ey, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon send-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", n2, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M2,21L23,12L2,3V10L17,12L2,14V21Z" }, null, -1)], 8, t2))], 16, e2);
}]]), i2 = {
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
}, a2 = ["aria-hidden", "aria-label"], o2 = [
	"fill",
	"width",
	"height"
], s2 = { key: 0 }, c2 = /*#__PURE__*/ X(i2, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon upload-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", s2, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M9,16V10H5L12,3L19,10H15V16H9M5,20V18H19V20H5Z" }, null, -1)], 8, o2))], 16, a2);
}]]), l2 = {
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
}, u2 = ["aria-hidden", "aria-label"], d2 = [
	"fill",
	"width",
	"height"
], f2 = { key: 0 }, p2 = /*#__PURE__*/ X(l2, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon eye-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", f2, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z" }, null, -1)], 8, d2))], 16, u2);
}]]), m2 = {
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
}, h2 = ["aria-hidden", "aria-label"], g2 = [
	"fill",
	"width",
	"height"
], _2 = { key: 0 }, v2 = /*#__PURE__*/ X(m2, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-move-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", _2, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 20.41 4.12 20.8 4.34 21.12C4.41 21.23 4.5 21.33 4.59 21.41C4.95 21.78 5.45 22 6 22H13.53C13 21.42 12.61 20.75 12.35 20H6V4H13V9H18V12C18.7 12 19.37 12.12 20 12.34V8L14 2M18 23L23 18.5L20 15.8L18 14V17H14V20H18V23Z" }, null, -1)], 8, g2))], 16, h2);
}]]), y2 = {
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
}, b2 = ["aria-hidden", "aria-label"], x2 = [
	"fill",
	"width",
	"height"
], S2 = { key: 0 }, C2 = /*#__PURE__*/ X(y2, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-edit-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", S2, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M10 20H6V4H13V9H18V12.1L20 10.1V8L14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H10V20M20.2 13C20.3 13 20.5 13.1 20.6 13.2L21.9 14.5C22.1 14.7 22.1 15.1 21.9 15.3L20.9 16.3L18.8 14.2L19.8 13.2C19.9 13.1 20 13 20.2 13M20.2 16.9L14.1 23H12V20.9L18.1 14.8L20.2 16.9Z" }, null, -1)], 8, x2))], 16, b2);
}]]), w2 = (e) => sm(`/contacts/search?q=${encodeURIComponent(e)}`), T2 = () => sm("/me"), E2 = { class: "contact-picker" }, e4 = ["value", "placeholder"], t4 = {
	key: 0,
	class: "contact-picker__list"
}, n4 = ["onMousedown"], r4 = {
	key: 0,
	class: "muted"
}, i4 = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "ContactPicker",
	props: { modelValue: {} },
	emits: ["update:modelValue", "select"],
	setup(e, { emit: t }) {
		let r = t, i = T([]), a = T(!1), o = null;
		function s(e) {
			r("update:modelValue", e), o && clearTimeout(o), e.trim().length < 2 ? (i.value = [], a.value = !1) : o = setTimeout(async () => {
				try {
					i.value = await w2(e.trim()), a.value = i.value.length > 0;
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
		}), (t, o) => (J(), B("div", E2, [n("input", {
			value: e.modelValue,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: V(y)("rechnungswerk", "Name eingeben oder Kontakt wählen\xA0…"),
			onInput: o[0] ||= (e) => s(e.target.value),
			onFocus: o[1] ||= (e) => a.value = i.value.length > 0,
			onBlur: c
		}, null, 40, e4), a.value && i.value.length > 0 ? (J(), B("ul", t4, [(J(!0), B(I, null, l(i.value, (e, t) => (J(), B("li", {
			key: t,
			class: "contact-picker__item",
			onMousedown: ct((t) => function(e) {
				r("update:modelValue", e.name), r("select", e), a.value = !1, i.value = [];
			}(e), ["prevent"])
		}, [n("strong", null, U(e.name), 1), e.email ? (J(), B("span", r4, U(e.email), 1)) : K("", !0)], 40, n4))), 128))])) : K("", !0)]));
	}
}), [["__scopeId", "data-v-23f7f625"]]), a4 = null, o4 = () => (a4 === null && (a4 = sm("/countries").catch((e) => {
	throw a4 = null, e;
})), a4), s4 = ["disabled", "title"], c4 = ["value"], l4 = ["value"], u4 = /* @__PURE__ */ H({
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
		let t = ce(e, "modelValue"), n = T([]), r = j(() => {
			let e = n.value.find((e) => e.code === t.value);
			return e ? `${e.label} (${e.code})` : t.value ?? "";
		}), i = j(() => {
			let e = t.value ?? "";
			return e === "" || n.value.length === 0 ? e : n.value.some((t) => t.code === e) ? "" : e;
		});
		return yr(async () => {
			try {
				n.value = await o4();
			} catch {
				n.value = [];
			}
		}), (a, o) => Y((J(), B("select", {
			"onUpdate:modelValue": o[0] ||= (e) => t.value = e,
			class: G(e.selectClass),
			disabled: e.disabled,
			title: r.value
		}, [i.value === "" ? K("", !0) : (J(), B("option", {
			key: 0,
			value: i.value
		}, U(i.value), 9, c4)), (J(!0), B(I, null, l(n.value, (e) => (J(), B("option", {
			key: e.code,
			value: e.code
		}, U(e.label) + " (" + U(e.code) + ")", 9, l4))), 128))], 10, s4)), [[x, t.value]]);
	}
}), d4 = () => sm("/customers"), f4 = (e) => Z("/customers", { data: e }), p4 = (e, t) => cm(`/customers/${e}`, { data: t }), m4 = (e) => um(`/customers/${e}`), h4 = wi("customer", () => {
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
				e.value = await d4();
			} finally {
				t.value = !1;
			}
		},
		create: async function(t) {
			let r = await f4(t);
			return e.value.push(r), n(), r;
		},
		update: async function(t, r) {
			let i = await p4(t, r), a = e.value.findIndex((e) => e.id === t);
			return a >= 0 && (e.value[a] = i), n(), i;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await m4(t);
			} catch (t) {
				throw r && n >= 0 && e.value.splice(n, 0, r), t;
			}
		}
	};
}), g4 = { class: "customer-picker" }, _4 = ["value", "placeholder"], v4 = {
	key: 0,
	class: "customer-picker__list"
}, y4 = ["onMousedown"], b4 = { class: "muted" }, x4 = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "CustomerPicker",
	emits: ["select"],
	setup(e, { emit: t }) {
		let r = t, i = h4(), a = T(""), o = T([]), s = T(!1);
		yr(() => {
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
		return (e, t) => (J(), B("div", g4, [n("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: V(y)("rechnungswerk", "Kunde suchen oder anlegen\xA0…"),
			onInput: t[0] ||= (e) => c(e.target.value),
			onFocus: t[1] ||= (e) => s.value = o.value.length > 0,
			onBlur: u
		}, null, 40, _4), s.value && o.value.length > 0 ? (J(), B("ul", v4, [(J(!0), B(I, null, l(o.value, (e) => (J(), B("li", {
			key: e.id,
			class: "customer-picker__item",
			onMousedown: ct((t) => function(e) {
				a.value = "", o.value = [], s.value = !1, r("select", e);
			}(e), ["prevent"])
		}, [n("strong", null, U(e.name), 1), n("span", b4, U([
			e.customerNumber,
			[e.postalCode, e.city].filter(Boolean).join(" "),
			e.vatId
		].filter(Boolean).join(" · ")), 1)], 40, y4))), 128))])) : K("", !0)]));
	}
}), [["__scopeId", "data-v-32669ce5"]]), S4 = { class: "product-picker" }, C4 = ["value", "placeholder"], w4 = {
	key: 0,
	class: "product-picker__panel"
}, T4 = { class: "product-picker__head" }, E4 = { class: "product-picker__list" }, e3 = ["onMousedown"], t3 = { class: "muted" }, n3 = /*#__PURE__*/ X(/* @__PURE__ */ H({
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
		return (e, t) => (J(), B("div", S4, [n("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: V(y)("rechnungswerk", "Produkt wählen oder suchen\xA0…"),
			onInput: t[0] ||= (e) => function(e) {
				a.value = e, o.value = d(e), s.value = o.value.length > 0;
			}(e.target.value),
			onFocus: f,
			onClick: f,
			onBlur: p
		}, null, 40, C4), s.value && o.value.length > 0 ? (J(), B("div", w4, [n("div", T4, U(u.value), 1), n("ul", E4, [(J(!0), B(I, null, l(o.value, (e) => (J(), B("li", {
			key: e.id,
			class: "product-picker__item",
			onMousedown: ct((t) => function(e) {
				a.value = "", o.value = [], s.value = !1, i("select", e);
			}(e), ["prevent"])
		}, [n("strong", null, U(e.name), 1), n("span", t3, U([`${iv(e.defaultPriceE4)} €`, e.defaultUnitLabel || y("rechnungswerk", c0[e.defaultUnitCode])].filter(Boolean).join(" · ")), 1)], 40, e3))), 128))])])) : K("", !0)]));
	}
}), [["__scopeId", "data-v-defbe2a7"]]);
// src/types/editor.ts
function r3(e = 1900) {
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
function i3(e) {
	return {
		productId: e.productId,
		name: e.name,
		description: e.description ?? "",
		quantity: rv(e.quantity),
		unitCode: e.unitCode,
		unitLabel: e.unitLabel ?? "",
		priceInput: iv(e.unitPriceE4),
		taxRateBp: e.taxRateBp
	};
}
// src/utils/invoiceCalc.ts
function a3(e, t) {
	let n = ev(e);
	if (n === null) return 0;
	let r = Math.round(Number(n) * 1e3);
	return Math.round(r * t / 1e5);
}
function o3(e, t = !1, n = 0) {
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
var s3 = { class: "rw-table-wrap" }, c3 = { class: "rw-table rw-table--positions" }, l3 = {
	key: 0,
	class: "rw-col-actions"
}, u3 = { class: "num" }, d3 = { class: "num" }, f3 = { class: "num" }, p3 = { class: "rw-sum" }, m3 = { key: 0 }, h3 = { class: "rw-pos-main" }, g3 = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], _3 = { class: "num" }, v3 = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], y3 = ["onUpdate:modelValue", "disabled"], b3 = ["value"], x3 = { class: "num" }, S3 = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], C3 = { class: "num" }, w3 = ["onUpdate:modelValue", "disabled"], T3 = ["value"], E3 = { class: "rw-sum" }, e6 = {
	key: 0,
	class: "num"
}, t6 = {
	key: 0,
	class: "rw-pos-desc"
}, n6 = ["colspan"], r6 = { class: "rw-sub-row" }, i6 = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder",
	"title"
], a6 = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], o6 = { key: 0 }, s6 = ["colspan"], c6 = {
	key: 1,
	class: "rw-toolbar"
}, l6 = /*#__PURE__*/ X(/* @__PURE__ */ H({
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
		let t = ce(e, "items"), r = T0(), i = e, a = j(() => t.value.some((e) => e.taxRateBp === 0)), o = (e) => a3(e.quantity, av(e.priceInput));
		w(() => i.smallBusiness, (e) => {
			if (e) for (let e of t.value) e.taxRateBp = 0;
		}, { immediate: !0 });
		let s = gs();
		function c() {
			s.push({ name: "products" });
		}
		function u() {
			var e;
			let n = t.value.length - 1;
			return n >= 0 && (e = t.value[n]).name.trim() === "" && e.description.trim() === "" ? n : -1;
		}
		function d() {
			u() === -1 && t.value.push(r3(i.smallBusiness ? 0 : i.defaultTaxRateBp ?? 1900));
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
					priceInput: iv(e.defaultPriceE4),
					taxRateBp: t ? 0 : e.defaultTaxRateBp
				};
			}(e, i.smallBusiness ?? !1), r = u();
			r === -1 ? t.value.push(n) : t.value.splice(r, 1, n);
		}
		return (i, s) => (J(), B("div", null, [
			n("div", s3, [n("table", c3, [
				n("colgroup", null, [
					s[0] ||= n("col", null, null, -1),
					s[1] ||= n("col", { class: "rw-col-qty" }, null, -1),
					s[2] ||= n("col", { class: "rw-col-unit" }, null, -1),
					s[3] ||= n("col", { class: "rw-col-price" }, null, -1),
					s[4] ||= n("col", { class: "rw-col-tax" }, null, -1),
					s[5] ||= n("col", { class: "rw-col-sum" }, null, -1),
					e.readonly ? K("", !0) : (J(), B("col", l3))
				]),
				n("thead", null, [n("tr", null, [
					n("th", null, U(V(y)("rechnungswerk", "Bezeichnung")), 1),
					n("th", u3, U(V(y)("rechnungswerk", "Menge")), 1),
					n("th", null, U(V(y)("rechnungswerk", "Einheit")), 1),
					n("th", d3, U(V(y)("rechnungswerk", "Einzelpreis (€)")), 1),
					n("th", f3, U(V(y)("rechnungswerk", "USt")), 1),
					n("th", p3, U(V(y)("rechnungswerk", "Summe netto")), 1),
					e.readonly ? K("", !0) : (J(), B("th", m3))
				])]),
				n("tbody", null, [(J(!0), B(I, null, l(t.value, (i, a) => (J(), B(I, { key: a }, [n("tr", h3, [
					n("td", null, [Y(n("input", {
						"onUpdate:modelValue": (e) => i.name = e,
						class: "rw-input",
						type: "text",
						readonly: e.readonly,
						placeholder: V(y)("rechnungswerk", "Leistung")
					}, null, 8, g3), [[D, i.name]])]),
					n("td", _3, [Y(n("input", {
						"onUpdate:modelValue": (e) => i.quantity = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => function(e) {
							let t = ev(e.quantity);
							t !== null && (e.quantity = nv(t));
						}(i)
					}, null, 40, v3), [[D, i.quantity]])]),
					n("td", null, [Y(n("select", {
						"onUpdate:modelValue": (e) => i.unitCode = e,
						class: "rw-input",
						disabled: e.readonly
					}, [(J(!0), B(I, null, l(V(s0), (e) => (J(), B("option", {
						key: e,
						value: e
					}, U(V(y)("rechnungswerk", V(c0)[e])), 9, b3))), 128))], 8, y3), [[x, i.unitCode]])]),
					n("td", x3, [Y(n("input", {
						"onUpdate:modelValue": (e) => i.priceInput = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => function(e) {
							tv(e.priceInput) !== null && (e.priceInput = iv(av(e.priceInput)));
						}(i)
					}, null, 40, S3), [[D, i.priceInput]])]),
					n("td", C3, [Y(n("select", {
						"onUpdate:modelValue": (e) => i.taxRateBp = e,
						class: "rw-input",
						disabled: e.readonly || e.smallBusiness
					}, [(J(!0), B(I, null, l(V(r).rateOptions(i.taxRateBp), (e) => (J(), B("option", {
						key: e.rateBp,
						value: e.rateBp
					}, U(e.rateBp === 0 ? V(y)("rechnungswerk", "0 % (Nullsteuersatz)") : V(sv)(e.rateBp)), 9, T3))), 128))], 8, w3), [[
						x,
						i.taxRateBp,
						void 0,
						{ number: !0 }
					]])]),
					n("td", E3, U(V($)(o(i))), 1),
					e.readonly ? K("", !0) : (J(), B("td", e6, [L(V(q), {
						variant: "tertiary",
						"aria-label": V(y)("rechnungswerk", "Position entfernen"),
						onClick: (e) => function(e) {
							t.value.splice(e, 1);
						}(a)
					}, {
						icon: N(() => [L(Ty, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])]))
				]), !e.readonly || i.description || i.unitLabel ? (J(), B("tr", t6, [n("td", { colspan: e.readonly ? 6 : 7 }, [n("div", r6, [!e.readonly || i.unitLabel ? Y((J(), B("input", {
					key: 0,
					"onUpdate:modelValue": (e) => i.unitLabel = e,
					class: "rw-input rw-input--sub rw-unit-label",
					type: "text",
					maxlength: "64",
					readonly: e.readonly,
					placeholder: V(y)("rechnungswerk", "eigene Einheit"),
					title: V(y)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF; in der E-Rechnung wird die Einheit generisch (Stück) abgebildet.")
				}, null, 8, i6)), [[D, i.unitLabel]]) : K("", !0), !e.readonly || i.description ? Y((J(), B("input", {
					key: 1,
					"onUpdate:modelValue": (e) => i.description = e,
					class: "rw-input rw-input--sub rw-desc",
					type: "text",
					readonly: e.readonly,
					placeholder: V(y)("rechnungswerk", "Beschreibung (optional)")
				}, null, 8, a6)), [[D, i.description]]) : K("", !0)])], 8, n6)])) : K("", !0)], 64))), 128)), t.value.length === 0 ? (J(), B("tr", o6, [n("td", {
					colspan: e.readonly ? 6 : 7,
					class: "rw-muted empty-row"
				}, U(V(y)("rechnungswerk", "Noch keine Positionen.")), 9, s6)])) : K("", !0)])
			])]),
			!e.readonly && !e.smallBusiness && !e.specialTaxCase && a.value ? (J(), R(V(Q), {
				key: 0,
				type: "info",
				text: V(y)("rechnungswerk", "0 % ist der Nullsteuersatz (z. B. Photovoltaik nach § 12 Abs. 3 UStG). Für steuerfreie Umsätze den Steuerfall „Steuerfrei im Inland“ wählen.")
			}, null, 8, ["text"])) : K("", !0),
			e.readonly ? K("", !0) : (J(), B("div", c6, [L(V(q), { onClick: d }, {
				icon: N(() => [L(dg, { size: 20 })]),
				default: N(() => [z(" " + U(V(y)("rechnungswerk", "Position hinzufügen")), 1)]),
				_: 1
			}), e.products.length > 0 ? (J(), R(n3, {
				key: 0,
				products: e.products,
				onSelect: f
			}, null, 8, ["products"])) : (J(), R(V(q), {
				key: 1,
				variant: "tertiary",
				onClick: c
			}, {
				icon: N(() => [L(ld, { size: 20 })]),
				default: N(() => [z(" " + U(V(y)("rechnungswerk", "Noch keine Produkte angelegt")), 1)]),
				_: 1
			}))]))
		]));
	}
}), [["__scopeId", "data-v-7006ffdd"]]), u6 = { class: "confirm-dialog" }, d6 = { class: "confirm-dialog__message" }, f6 = /*#__PURE__*/ X(/* @__PURE__ */ H({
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
		return (t, r) => (J(), R(V(xn), {
			open: e.open,
			name: e.name,
			"onUpdate:open": i
		}, {
			actions: N(() => [L(V(q), {
				variant: "secondary",
				onClick: r[0] ||= (e) => t.$emit("close")
			}, {
				default: N(() => [z(U(e.cancelLabel || V(y)("rechnungswerk", "Abbrechen")), 1)]),
				_: 1
			}), L(V(q), {
				variant: e.destructive ? "error" : "primary",
				onClick: r[1] ||= (e) => t.$emit("confirm")
			}, {
				default: N(() => [z(U(e.confirmLabel || V(y)("rechnungswerk", "Bestätigen")), 1)]),
				_: 1
			}, 8, ["variant"])]),
			default: N(() => [n("div", u6, [n("p", d6, U(e.message), 1), hr(t.$slots, "default", {}, void 0, !0)])]),
			_: 3
		}, 8, ["open", "name"]));
	}
}), [["__scopeId", "data-v-aa305e87"]]), p6 = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"aria-valuenow"
], m6 = ["height", "width"], h6 = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], g6 = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], _6 = {
	key: 1,
	class: "progress-bar-container"
}, v6 = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"value"
], y6 = {
	key: 0,
	"aria-hidden": "true",
	class: "progress-bar__value"
}, b6 = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-grid-baseline")), x6 = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-clickable-area")), S6 = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--clickable-area-small")), C6 = /* @__PURE__ */ Ct(/* @__PURE__ */ H({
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
		P((e) => ({
			v737c16c0: e.color,
			v0630ed12: a.value
		}));
		let t = e, r = j(() => Math.max(0, Math.min(100, t.value)) / 100), i = j(() => typeof t.size == "number" ? Math.round(t.size) : t.type === "circular" ? t.size === "medium" ? x6 : S6 : t.size === "medium" ? 1.5 * b6 : b6), a = j(() => `${i.value}px`), o = j(() => Math.max(b6, i.value / x6 * b6)), s = j(() => i.value / 2), c = j(() => i.value / 2 - o.value), l = j(() => c.value * 2 * Math.PI);
		return (t, a) => e.type === "circular" ? (J(), B("span", {
			key: 0,
			class: G(["progress-bar progress-bar--circular", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			"aria-valuenow": e.value,
			role: "progressbar"
		}, [(J(), B("svg", {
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
		}, null, 8, h6), n("circle", {
			stroke: "var(--color-background-darker)",
			fill: "transparent",
			"stroke-dasharray": `${(1 - r.value) * l.value} ${r.value * l.value}`,
			"stroke-dashoffset": (.25 - r.value) * l.value,
			"stroke-width": o.value,
			r: c.value,
			cx: s.value,
			cy: s.value
		}, null, 8, g6)], 8, m6))], 10, p6)) : (J(), B("div", _6, [n("progress", {
			class: G(["progress-bar progress-bar--linear vue", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			value: e.value,
			max: "100"
		}, null, 10, v6), e.showValue ? (J(), B("span", y6, U(e.value) + "%", 1)) : K("", !0)]));
	}
}), [["__scopeId", "data-v-461c5031"]]), w6 = {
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
}, T6 = ["aria-hidden", "aria-label"], E6 = [
	"fill",
	"width",
	"height"
], eb = { key: 0 }, tb = /*#__PURE__*/ X(w6, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon paperclip-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", eb, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M16.5,6V17.5A4,4 0 0,1 12.5,21.5A4,4 0 0,1 8.5,17.5V5A2.5,2.5 0 0,1 11,2.5A2.5,2.5 0 0,1 13.5,5V15.5A1,1 0 0,1 12.5,16.5A1,1 0 0,1 11.5,15.5V6H10V15.5A2.5,2.5 0 0,0 12.5,18A2.5,2.5 0 0,0 15,15.5V5A4,4 0 0,0 11,1A4,4 0 0,0 7,5V17.5A5.5,5.5 0 0,0 12.5,23A5.5,5.5 0 0,0 18,17.5V6H16.5Z" }, null, -1)], 8, E6))], 16, T6);
}]]);
// src/api/attachments.ts
function nb(e, t) {
	return e === "quote" ? `/quotes/${t}/attachments` : `/invoices/${t}/attachments`;
}
var rb = (e, t) => sm(nb(e, t)), ib = (e, t, n, r) => dm(nb(e, t), n, r), ab = (e, t, n) => um(`${nb(e, t)}?name=${encodeURIComponent(n)}`), ob = [
	"B",
	"kB",
	"MB",
	"GB",
	"TB"
];
function sb(e) {
	if (!Number.isFinite(e) || e <= 0) return `0 ${ob[0]}`;
	let t = e, n = 0;
	for (; t >= 1024 && n < ob.length - 1;) t /= 1024, n++;
	return `${new Intl.NumberFormat(k(), { maximumFractionDigits: n === 0 ? 0 : 1 }).format(t)} ${ob[n]}`;
}
// src/stores/attachmentStore.ts
function cb(e, t) {
	return `${e}:${t}`;
}
function lb(e, t) {
	return e.name.localeCompare(t.name);
}
function ub(e) {
	let t = e?.message;
	return t !== void 0 && t !== "" ? t : y("rechnungswerk", "Der Vorgang ist fehlgeschlagen.");
}
var db = wi("attachments", () => {
	let e = T({}), t = T(null), n = T({}), r = T({}), i = T({});
	return {
		byDocument: e,
		limits: t,
		uploads: n,
		errors: r,
		attachmentsFor: function(t, n) {
			return e.value[cb(t, n)] ?? [];
		},
		errorsFor: function(e, t) {
			return r.value[cb(e, t)] ?? "";
		},
		isLoading: function(e, t) {
			return i.value[cb(e, t)] === !0;
		},
		isUploading: function(e, t) {
			return (n.value[cb(e, t)] ?? []).length > 0;
		},
		pendingUploadsFor: function(e, t) {
			return n.value[cb(e, t)] ?? [];
		},
		load: async function(n, a) {
			let o = cb(n, a);
			i.value[o] = !0;
			try {
				let i = await rb(n, a);
				e.value[o] = [...i.attachments].sort(lb), t.value = i.limits, delete r.value[o];
			} catch (e) {
				r.value[o] = ub(e);
			} finally {
				i.value[o] = !1;
			}
		},
		upload: async function(i, a, o) {
			let s = cb(i, a);
			for (let c of o) {
				let o = c.name.includes(".") ? c.name.split(".").pop().toLowerCase() : "";
				if (t.value !== null && !t.value.extensions.includes(o)) {
					r.value[s] = y("rechnungswerk", "Dieser Dateityp ist nicht erlaubt.");
					continue;
				}
				if (t.value !== null && c.size > t.value.maxFileSize) {
					r.value[s] = y("rechnungswerk", "Die Datei überschreitet die Grenze von {size}.", { size: sb(t.value.maxFileSize) });
					continue;
				}
				n.value[s] = [...n.value[s] ?? [], {
					fileName: c.name,
					progress: 0
				}];
				let l = n.value[s][n.value[s].length - 1];
				try {
					let t = await ib(i, a, c, (e) => {
						l.progress = e;
					});
					e.value[s] = [...e.value[s] ?? [], t].sort(lb), delete r.value[s];
				} catch (e) {
					let t = e;
					r.value[s] = t.status === 413 ? y("rechnungswerk", "Die Datei überschreitet die Grenze des Servers.") : ub(e);
				} finally {
					n.value[s] = n.value[s].filter((e) => e !== l);
				}
			}
		},
		remove: async function(t, n, i) {
			let a = cb(t, n);
			try {
				await ab(t, n, i), e.value[a] = (e.value[a] ?? []).filter((e) => e.name !== i), delete r.value[a];
			} catch (e) {
				r.value[a] = ub(e);
			}
		}
	};
}), fb = { class: "attachments" }, pb = {
	key: 1,
	class: "attachments__list"
}, mb = { class: "attachments__name" }, hb = { class: "attachments__size" }, gb = {
	key: 2,
	class: "attachments__hint"
}, _b = {
	key: 3,
	class: "attachments__pending"
}, vb = { class: "attachments__name" }, yb = {
	key: 5,
	class: "attachments__limits"
}, bb = ["accept"], xb = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "DocumentAttachments",
	props: {
		kind: {},
		documentId: {}
	},
	setup(e) {
		let t = e, r = db(), i = T(null), a = j(() => r.attachmentsFor(t.kind, t.documentId)), o = j(() => r.pendingUploadsFor(t.kind, t.documentId)), s = j(() => r.errorsFor(t.kind, t.documentId)), c = j(() => r.isLoading(t.kind, t.documentId)), u = j(() => (r.limits?.extensions ?? []).map((e) => `.${e}`).join(","));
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
		return (e, p) => (J(), B("div", fb, [
			c.value ? (J(), R(V(xe), {
				key: 0,
				size: 22
			})) : a.value.length > 0 ? (J(), B("ul", pb, [(J(!0), B(I, null, l(a.value, (e) => (J(), B("li", {
				key: e.name,
				class: "attachments__item"
			}, [
				n("span", mb, U(e.name), 1),
				n("span", hb, U(V(sb)(e.size)), 1),
				L(V(q), {
					variant: "tertiary",
					"aria-label": V(y)("rechnungswerk", "Anhang {name} entfernen", { name: e.name }),
					onClick: (n) => function(e) {
						r.remove(t.kind, t.documentId, e);
					}(e.name)
				}, {
					icon: N(() => [L(Ty, { size: 20 })]),
					_: 1
				}, 8, ["aria-label", "onClick"])
			]))), 128))])) : s.value ? K("", !0) : (J(), B("p", gb, U(V(y)("rechnungswerk", "Noch keine Anhänge. Sie werden bei jedem Kundenversand als zusätzliche Dateien mitgesendet.")), 1)),
			o.value.length > 0 ? (J(), B("div", _b, [(J(!0), B(I, null, l(o.value, (e) => (J(), B("div", {
				key: e.fileName,
				class: "attachments__pending-row"
			}, [n("span", vb, U(e.fileName), 1), L(V(C6), {
				value: e.progress,
				size: 8
			}, null, 8, ["value"])]))), 128))])) : K("", !0),
			s.value ? (J(), R(V(Q), {
				key: 4,
				type: "error",
				text: s.value
			}, null, 8, ["text"])) : K("", !0),
			V(r).limits === null ? K("", !0) : (J(), B("p", yb, U(V(y)("rechnungswerk", "Je Beleg höchstens {count} Anhänge, zusammen {total}; pro Datei maximal {size}.", {
				count: V(r).limits.maxCount,
				total: V(sb)(V(r).limits.maxTotalSize),
				size: V(sb)(V(r).limits.maxFileSize)
			})), 1)),
			L(V(q), {
				variant: "secondary",
				onClick: d
			}, {
				icon: N(() => [L(tb, { size: 20 })]),
				default: N(() => [z(" " + U(V(y)("rechnungswerk", "Datei hinzufügen")), 1)]),
				_: 1
			}),
			n("input", {
				ref_key: "fileInput",
				ref: i,
				type: "file",
				multiple: "",
				class: "attachments__file-input",
				accept: u.value,
				onChange: f
			}, null, 40, bb)
		]));
	}
}), [["__scopeId", "data-v-cc2ca6b6"]]), Sb = {
	invoice: "Rechnung",
	quote: "Angebot",
	cancellation: "Stornorechnung",
	recurring_template: "Serienvorlage"
}, Cb = {
	invoice: "Ihre Rechnung",
	quote: "Ihr Angebot",
	cancellation: "Ihre Stornorechnung",
	recurring_template: "Ihre Serienvorlage"
}, wb = { class: "send-modal" }, Tb = { class: "send-modal__hint" }, Eb = { class: "field" }, e8 = { class: "field" }, t8 = { class: "field" }, n8 = {
	key: 0,
	class: "attachments-block"
}, r8 = { class: "attachments-block__label" }, i8 = { class: "actions" }, a8 = /*#__PURE__*/ X(/* @__PURE__ */ H({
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
		let r = e, i = db(), a = j(() => r.kind === "quote"), o = j(() => a.value ? "quote" : "invoice"), s = j(() => r.invoice?.id ?? null), c = j(() => s.value === null ? 0 : i.attachmentsFor(o.value, s.value).length), l = j(() => s.value !== null && i.isUploading(o.value, s.value)), u = j(() => a.value ? y("rechnungswerk", "Angebot an Kunde senden") : y("rechnungswerk", "Rechnung an Kunde senden")), d = j(() => c.value === 1 ? a.value ? y("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu 1 weiterer Anhang.") : y("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu 1 weiterer Anhang.") : c.value > 1 ? a.value ? y("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : y("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : a.value ? y("rechnungswerk", "Das Angebot wird als PDF angehängt.") : y("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt.")), f = t, p = T(null), m = En({
			to: "",
			subject: "",
			body: ""
		}), h = j(() => /\S+@\S+\.\S+/.test(m.to.trim()) && m.subject.trim() !== "");
		w(() => r.open, (e) => {
			if (!e) return;
			let t = r.invoice;
			m.to = t?.recipientEmail ?? "", m.subject = function(e, t) {
				let n = (t ?? "").trim();
				return n === "" ? Cb[e] : `${Sb[e]} ${n}`;
			}(t?.invoiceType ?? (a.value ? "quote" : "invoice"), t?.number), m.body = r.defaultBody, _n(() => p.value?.focus());
		}, { immediate: !0 });
		function g() {
			h.value && f("send", {
				to: m.to.trim(),
				subject: m.subject.trim(),
				body: m.body
			});
		}
		return (t, r) => e.open ? (J(), R(V(vr), {
			key: 0,
			name: u.value,
			onKeydown: r[4] ||= E((e) => V(hm)(e, () => t.$emit("close")), ["esc"]),
			onClose: r[5] ||= (e) => t.$emit("close")
		}, {
			default: N(() => [n("div", wb, [
				n("h2", null, U(u.value), 1),
				n("p", Tb, U(d.value), 1),
				n("label", Eb, [n("span", null, U(V(y)("rechnungswerk", "Empfänger-E-Mail")) + " *", 1), Y(n("input", {
					ref_key: "toInput",
					ref: p,
					"onUpdate:modelValue": r[0] ||= (e) => m.to = e,
					class: "input",
					type: "email"
				}, null, 512), [[D, m.to]])]),
				n("label", e8, [n("span", null, U(V(y)("rechnungswerk", "Betreff")) + " *", 1), Y(n("input", {
					"onUpdate:modelValue": r[1] ||= (e) => m.subject = e,
					class: "input",
					type: "text"
				}, null, 512), [[D, m.subject]])]),
				n("label", t8, [n("span", null, U(V(y)("rechnungswerk", "Nachricht")), 1), Y(n("textarea", {
					"onUpdate:modelValue": r[2] ||= (e) => m.body = e,
					class: "input",
					rows: "6"
				}, null, 512), [[D, m.body]])]),
				s.value === null ? K("", !0) : (J(), B("div", n8, [n("span", r8, U(V(y)("rechnungswerk", "Anhänge für den Kundenversand")), 1), L(xb, {
					kind: o.value,
					documentId: s.value
				}, null, 8, ["kind", "documentId"])])),
				n("div", i8, [L(V(q), { onClick: r[3] ||= (e) => t.$emit("close") }, {
					default: N(() => [z(U(V(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(V(q), {
					variant: "primary",
					disabled: e.saving || !h.value || l.value,
					onClick: g
				}, {
					icon: N(() => [L(r2, { size: 20 })]),
					default: N(() => [z(" " + U(V(y)("rechnungswerk", "Senden")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : K("", !0);
	}
}), [["__scopeId", "data-v-dc9c3951"]]), o8 = (e) => sm(`/mandates?customerId=${encodeURIComponent(String(e))}`), s8 = async (e, t = "") => {
	let n = (e) => {
		let n = new URLSearchParams({
			...e,
			status: "active",
			limit: "500"
		});
		return t.trim() !== "" && n.set("q", t.trim()), sm(`/mandates?${n.toString()}`);
	};
	return (await Promise.all([...e === null ? [] : [n({ customerId: String(e) })], n({ withoutCustomer: "1" })])).flat().filter((e) => e.status === "active");
}, c8 = (e) => Z(`/mandates/${e}/revoke`, {}), l8 = { class: "rw-payment-method" }, u8 = {
	key: 0,
	class: "rw-payment-method__frozen"
}, d8 = { class: "rw-payment-method__status" }, f8 = { class: "rw-form-row" }, p8 = { class: "rw-field" }, m8 = ["value"], h8 = ["value"], g8 = {
	key: 0,
	class: "rw-field"
}, _8 = ["value"], v8 = { value: "" }, y8 = ["value"], b8 = {
	key: 0,
	class: "rw-field rw-payment-method__search"
}, x8 = {
	key: 1,
	class: "rw-hint rw-payment-method__warn"
}, S8 = {
	key: 2,
	class: "rw-hint rw-payment-method__warn"
}, C8 = {
	key: 3,
	class: "rw-hint"
}, w8 = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "PaymentMethodField",
	props: {
		method: {},
		mandateId: {},
		customerId: {},
		paymentTermDays: {},
		prenoticeDays: {},
		readonly: { type: Boolean },
		directDebit: {},
		canRecordReturn: { type: Boolean },
		disableDirectDebit: { type: Boolean }
	},
	emits: [
		"update:method",
		"update:mandateId",
		"update:paymentTermDays",
		"update:discountTerms",
		"recordReturn"
	],
	setup(e, { emit: t }) {
		let r = e, i = t, a = T([]), o = T(!1), s = T(!1), c = T(""), u = T(!1), d = !1, f = 0, p, m = j(() => r.disableDirectDebit === !0 ? ["transfer", "cash"] : lh() || r.method === "sepa_dd" ? [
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
			if (r.readonly || r.method !== "sepa_dd" || r.disableDirectDebit === !0) return;
			let e = ++f, t;
			o.value = !1;
			try {
				t = await s8(r.customerId, c.value);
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
			return J(), B("div", l8, [e.readonly ? (J(), B("p", u8, [
				n("span", null, U(V(y)("rechnungswerk", "Zahlungsart")) + ": " + U(h(e.method)), 1),
				e.method === "sepa_dd" && e.disableDirectDebit !== !0 && e.directDebit ? (J(), B(I, { key: 0 }, [r[4] ||= n("br", null, null, -1), z(" " + U(V(y)("rechnungswerk", "Mandat {reference}, Konto {iban}, Gläubiger-ID {creditor}", {
					reference: e.directDebit.mandateReference ?? "—",
					iban: e.directDebit.ibanMasked ?? "—",
					creditor: e.directDebit.creditorId ?? "—"
				})), 1)], 64)) : K("", !0),
				e.method === "sepa_dd" && e.disableDirectDebit !== !0 && e.directDebit?.status ? (J(), B(I, { key: 1 }, [
					r[5] ||= n("br", null, null, -1),
					n("span", d8, U((d = e.directDebit.status) === "scheduled" ? y("rechnungswerk", "In einer offenen Sammeldatei eingeplant") : d === "submitted" ? y("rechnungswerk", "Bei der Bank eingereicht") : y("rechnungswerk", "Zurückgegeben (Rücklastschrift)")), 1),
					e.canRecordReturn && e.disableDirectDebit !== !0 && e.directDebit.status === "submitted" ? (J(), R(V(q), {
						key: 0,
						class: "rw-return",
						variant: "tertiary",
						onClick: r[0] ||= (e) => i("recordReturn")
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "Als Rücklastschrift erfassen")), 1)]),
						_: 1
					})) : K("", !0)
				], 64)) : K("", !0)
			])) : (J(), B(I, { key: 1 }, [
				n("div", f8, [n("label", p8, [n("span", null, U(V(y)("rechnungswerk", "Zahlungsart")), 1), n("select", {
					class: "rw-input",
					value: e.method,
					onChange: r[1] ||= (e) => g(e.target.value)
				}, [(J(!0), B(I, null, l(m.value, (e) => (J(), B("option", {
					key: e,
					value: e
				}, U(h(e)), 9, h8))), 128))], 40, m8)]), e.method === "sepa_dd" && e.disableDirectDebit !== !0 ? (J(), B("label", g8, [n("span", null, U(V(y)("rechnungswerk", "Mandat")), 1), n("select", {
					class: "rw-input",
					value: e.mandateId ?? "",
					onChange: r[2] ||= (e) => function(e) {
						i("update:mandateId", e === "" ? null : Number(e));
					}(e.target.value)
				}, [n("option", v8, U(V(y)("rechnungswerk", "— Mandat wählen —")), 1), (J(!0), B(I, null, l(a.value, (e) => (J(), B("option", {
					key: e.id,
					value: e.id
				}, U(function(e) {
					let t = e.scheme === "B2B" ? y("rechnungswerk", "Firmenlastschrift") : y("rechnungswerk", "Basislastschrift");
					return `${e.reference} · ${e.accountHolder} · ${e.ibanMasked} · ${t}`;
				}(e)), 9, y8))), 128))], 40, _8)])) : K("", !0)]),
				e.method === "sepa_dd" && e.disableDirectDebit !== !0 && (e.customerId === null || u.value || a.value.length >= V(500)) ? (J(), B("label", b8, [n("span", null, U(V(y)("rechnungswerk", "Mandat suchen (Referenz oder Kontoinhaber)")), 1), Y(n("input", {
					"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
					class: "rw-input",
					type: "search",
					maxlength: "70"
				}, null, 512), [[D, c.value]])])) : K("", !0),
				e.method === "sepa_dd" && e.disableDirectDebit !== !0 && s.value ? (J(), B("p", x8, U(V(y)("rechnungswerk", "Die Mandate konnten nicht geladen werden. Die bisherige Auswahl bleibt erhalten.")), 1)) : e.method === "sepa_dd" && e.disableDirectDebit !== !0 && o.value && a.value.length === 0 ? (J(), B("p", S8, U(V(y)("rechnungswerk", "Kein verwendbares Mandat für diesen Empfänger. Mandate kommen über die Schnittstelle herein.")), 1)) : K("", !0),
				e.method === "sepa_dd" && e.disableDirectDebit !== !0 ? (J(), B("p", C8, U(V(y)("rechnungswerk", "Die Rechnung kündigt den Einzug an; eingezogen wird am Fälligkeitstag. Er muss mindestens {days} Tage nach dem Rechnungsdatum liegen.", { days: e.prenoticeDays })), 1)) : K("", !0)
			], 64))]);
		};
	}
}), [["__scopeId", "data-v-234988cc"]]), T8 = { class: "rw-field rw-return-field" }, E8 = /*#__PURE__*/ X(/* @__PURE__ */ H({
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
		return (t, r) => (J(), R(f6, {
			open: e.open,
			name: V(y)("rechnungswerk", "Rücklastschrift erfassen"),
			message: o.value,
			confirmLabel: V(y)("rechnungswerk", "Erfassen"),
			onClose: r[1] ||= (e) => i("close"),
			onConfirm: r[2] ||= (e) => i("confirm", a.value)
		}, {
			default: N(() => [n("label", T8, [n("span", null, U(V(y)("rechnungswerk", "Grund (optional, z. B. Rückgabecode der Bank)")), 1), Y(n("input", {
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
}), [["__scopeId", "data-v-c5195574"]]), ex = ["href"], tx = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "WerkPlusUnlockLink",
	setup(e) {
		let t = gm().buy;
		return (e, n) => V(t) ? (J(), B("a", {
			key: 0,
			class: "rw-werkplus-unlock",
			href: V(t),
			target: "_blank",
			rel: "noopener noreferrer"
		}, U(V(y)("rechnungswerk", "Mit WerkPlus freischalten")), 9, ex)) : K("", !0);
	}
}), [["__scopeId", "data-v-08e4816d"]]), nx = (e = "") => sm("/direct-debits/due" + (e === "" ? "" : `?until=${encodeURIComponent(e)}`)), rx = () => sm("/sepa-batches"), ix = (e) => sm(`/sepa-batches/${e}`), ax = (e, t) => Z("/sepa-batches", { data: {
	invoiceIds: e,
	scheme: t
} }), ox = (e) => Z(`/sepa-batches/${e}/submit`, {}), sx = (e) => Z(`/sepa-batches/${e}/discard`, {}), cx = (e) => {
	let t = document.createElement("a");
	t.href = am(`/sepa-batches/${e}/xml`), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, lx = (e, t) => Z(`/invoices/${e}/debit-return`, { data: { reason: t.trim() === "" ? null : t.trim() } });
// src/utils/debitReturn.ts
async function ux(e, t, n) {
	let r = await lx(e, n), i = t ?? `#${e}`;
	return r.cancelled ? y("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist storniert; ein erfasster Zahlungseingang bleibt stehen.", { number: i }) : r.paymentCleared ? y("rechnungswerk", "Rücklastschrift für {number} erfasst; der Zahlungseingang ist zurückgenommen. Die Rechnung ist wieder fällig.", { number: i }) : y("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist wieder fällig.", { number: i });
}
// src/utils/sendNotice.ts
function dx(e, t, n) {
	return e ? n === 1 ? y("rechnungswerk", "Angebot mit 1 Anhang an {to} gesendet.", { to: t }) : n > 1 ? y("rechnungswerk", "Angebot mit {count} Anhängen an {to} gesendet.", {
		to: t,
		count: n
	}) : y("rechnungswerk", "Angebot an {to} gesendet.", { to: t }) : n === 1 ? y("rechnungswerk", "Rechnung mit 1 Anhang an {to} gesendet.", { to: t }) : n > 1 ? y("rechnungswerk", "Rechnung mit {count} Anhängen an {to} gesendet.", {
		to: t,
		count: n
	}) : y("rechnungswerk", "Rechnung an {to} gesendet.", { to: t });
}
var fx = /* @__PURE__ */ new Set([
	"",
	"send_failed",
	"unknown"
]);
function px(e, t = Date.now()) {
	return e.status !== "committed" || e.invoiceType === "quote" || !e.hasUploadMail ? !1 : e.datevStatus === "sending" ? function(e, t) {
		let n = e ? Date.parse(e) : NaN;
		return Number.isNaN(n) || t - n > 12e5;
	}(e.datevStatusAt ?? null, t) : fx.has(e.datevStatus ?? "");
}
// src/api/audit.ts
var mx = (e, t) => sm(`/audit/documents/${e}?type=${encodeURIComponent(t)}`), hx = (e, t, n) => sm(`/audit?number=${encodeURIComponent(e)}&limit=${t}&offset=${n}`);
// src/utils/auditLabels.ts
function gx(e) {
	switch (e) {
		case "create": return y("rechnungswerk", "Angelegt");
		case "update": return y("rechnungswerk", "Geändert");
		case "delete": return y("rechnungswerk", "Gelöscht");
		case "recurring_pause": return y("rechnungswerk", "Serie angehalten");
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
function _x(e) {
	let t = e.userDisplayName ?? y("rechnungswerk", "System");
	if (e.apiKeyId === null) return t;
	let n = e.apiKeyName ?? `#${e.apiKeyId}`;
	return y("rechnungswerk", "{person} über API-Schlüssel „{key}“", {
		person: t,
		key: n
	}, void 0, { escape: !1 });
}
function vx(e) {
	return e.documentNumber ? e.documentNumber : e.documentType === "recurring" ? y("rechnungswerk", "Serie {id}", { id: e.documentId }) : e.documentType === "recurring_template" ? y("rechnungswerk", "Serienvorlage {id}", { id: e.documentId }) : e.documentType === "quote" ? y("rechnungswerk", "Angebotsentwurf {id}", { id: e.documentId }) : y("rechnungswerk", "Rechnungsentwurf {id}", { id: e.documentId });
}
function yx(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(k(), {
		dateStyle: "short",
		timeStyle: "short"
	});
}
// src/components/AuditTrail.vue?vue&type=script&setup=true&lang.ts
var bx = { class: "rw-audit-trail" }, xx = {
	key: 1,
	class: "rw-hint"
}, Sx = {
	key: 2,
	class: "rw-audit-trail__list"
}, Cx = { class: "rw-audit-trail__time" }, wx = { class: "rw-audit-trail__action" }, Tx = { class: "rw-muted" }, Ex = /*#__PURE__*/ X(/* @__PURE__ */ H({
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
				let n = await mx(t.documentId, t.documentType);
				e === o && (r.value = n);
			} catch {
				e === o && (a.value = y("rechnungswerk", "Der Verlauf konnte nicht geladen werden."));
			} finally {
				e === o && (i.value = !0);
			}
		}, { immediate: !0 }), (e, t) => (J(), B("div", bx, [a.value ? (J(), R(V(Q), {
			key: 0,
			type: "error",
			text: a.value
		}, null, 8, ["text"])) : i.value && r.value.length === 0 ? (J(), B("p", xx, U(V(y)("rechnungswerk", "Noch keine Einträge. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1)) : (J(), B("ul", Sx, [(J(!0), B(I, null, l(r.value, (e) => (J(), B("li", {
			key: e.id,
			class: "rw-audit-trail__item"
		}, [
			n("span", Cx, U(V(yx)(e.createdAt)), 1),
			n("span", wx, U(V(gx)(e.action)), 1),
			n("span", Tx, U(V(_x)(e)), 1)
		]))), 128))]))]));
	}
}), [["__scopeId", "data-v-841678e1"]]), e5 = () => sm("/quotes"), t5 = (e) => sm(`/quotes/${e}`), n5 = (e) => Z("/quotes", { data: e }), r5 = (e, t) => cm(`/quotes/${e}`, { data: t }), i5 = (e) => um(`/quotes/${e}`), a5 = (e) => Z(`/quotes/${e}/commit`, {}), o5 = (e) => Z(`/quotes/${e}/accept`, {}), s5 = (e) => Z(`/quotes/${e}/reject`, {}), c5 = (e) => Z(`/quotes/${e}/convert`, {}), l5 = (e) => Z(`/quotes/${e}/revise`, {}), u5 = (e) => am(`/quotes/${e}/pdf`), d5 = (e) => am(`/quotes/${e}/preview`) + "?t=" + Date.now(), f5 = (e) => {
	let t = document.createElement("a");
	t.href = u5(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, p5 = (e, t) => Z(`/quotes/${e}/send`, t), m5 = wi("quote", () => {
	let e = T([]), t = T(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await e5();
		} finally {
			t.value = !1;
		}
	}
	return {
		quotes: e,
		loading: t,
		fetchAll: n,
		get: (e) => t5(e),
		create: async function(e) {
			let t = await n5(e);
			return await n(), t;
		},
		update: async function(e, t) {
			let r = await r5(e, t);
			return await n(), r;
		},
		remove: async function(t) {
			await i5(t), e.value = e.value.filter((e) => e.id !== t);
		},
		commit: async function(e) {
			let t = await a5(e);
			return await n(), t;
		},
		accept: async function(e) {
			let t = await o5(e);
			return await n(), t;
		},
		reject: async function(e) {
			let t = await s5(e);
			return await n(), t;
		},
		convert: async function(e) {
			let t = await c5(e);
			return await n(), t;
		},
		revise: async function(e) {
			let t = await l5(e);
			return await n(), t;
		}
	};
}), h5 = (e = {}) => {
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
	return sm(`/recurring${t.size > 0 ? `?${t.toString()}` : ""}`);
}, g5 = (e) => sm(`/recurring/${e}`), _5 = (e, t) => Z("/recurring", { data: e }, t ? { headers: { "Idempotency-Key": t } } : void 0), v5 = (e, t) => cm(`/recurring/${e}`, { data: t }), y5 = (e) => um(`/recurring/${e}`), b5 = (e) => Z(`/recurring/${e}/pause`, {}), x5 = (e, t) => Z(`/recurring/${e}/resume`, { data: { catchUp: t } }), S5 = (e) => Z(`/recurring/${e}/end`, {}), C5 = (e) => sm(`/recurring/${e}/preview`), w5 = wi("recurring", () => {
	let e = T([]), t = T(!1);
	function n(t) {
		let n = e.value.findIndex((e) => e.id === t.id);
		n === -1 ? e.value.push(t) : e.value[n] = t;
	}
	return {
		series: e,
		loading: t,
		fetchAll: async function(n = {}) {
			let r = n.limit ?? 100, i = n.offset ?? 0, a = [];
			t.value = !0;
			try {
				for (;;) {
					let e = await h5({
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
		get: (e) => g5(e),
		create: async function(e) {
			let t = await _5(e);
			return n(t), t;
		},
		update: async function(e, t) {
			let r = await v5(e, t);
			return n(r), r;
		},
		remove: async function(t) {
			await y5(t), e.value = e.value.filter((e) => e.id !== t);
		},
		pause: async function(e) {
			let t = await b5(e);
			return n(t), t;
		},
		resume: async function(e, t) {
			let r = await x5(e, t);
			return n(r), r;
		},
		end: async function(e) {
			let t = await S5(e);
			return n(t), t;
		},
		preview: (e) => C5(e)
	};
}), T5 = () => sm("/products"), E5 = (e) => Z("/products", { data: e }), e7 = (e, t) => cm(`/products/${e}`, { data: t }), t7 = (e) => um(`/products/${e}`), n7 = wi("product", () => {
	let e = T([]), t = T(!1);
	return {
		products: e,
		loading: t,
		fetchAll: async function() {
			t.value = !0;
			try {
				e.value = await T5();
			} finally {
				t.value = !1;
			}
		},
		create: async function(t) {
			let n = await E5(t);
			return e.value.push(n), e.value.sort((e, t) => e.name.localeCompare(t.name)), n;
		},
		update: async function(t, n) {
			let r = await e7(t, n), i = e.value.findIndex((e) => e.id === t);
			return i >= 0 && (e.value[i] = r), e.value.sort((e, t) => e.name.localeCompare(t.name)), r;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await t7(t);
			} catch (t) {
				throw r && n >= 0 && e.value.splice(n, 0, r), t;
			}
		}
	};
}), r7 = () => sm("/text-snippets"), i7 = (e) => Z("/text-snippets", { data: e }), a7 = (e, t) => cm(`/text-snippets/${e}`, { data: t }), o7 = (e) => um(`/text-snippets/${e}`);
// src/stores/textSnippetStore.ts
function s7(e) {
	e.sort((e, t) => e.docType.localeCompare(t.docType) || e.slot.localeCompare(t.slot) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
}
var c7 = wi("textSnippet", () => {
	let e = T([]), t = T(!1), n = T(!1);
	async function r() {
		t.value = !0;
		try {
			e.value = await r7(), n.value = !0;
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
			let n = await i7(t);
			return e.value.push(n), i(n), s7(e.value), n;
		},
		update: async function(t, n) {
			let r = await a7(t, n), a = e.value.findIndex((e) => e.id === t);
			return a >= 0 && (e.value[a] = r), i(r), s7(e.value), r;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await o7(t);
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
}), l7 = () => sm("/me/contact"), u7 = (e) => lm("/me/contact", { data: e });
// src/utils/recurring.ts
function d7(e, t, n, r = null, i = !1) {
	return {
		...e,
		name: t,
		intervalMonths: n.intervalMonths,
		anchorDay: n.anchorDay,
		startDate: n.startDate,
		billingMode: n.billingMode,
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
function f7(e) {
	return {
		intervalMonths: e.intervalMonths,
		anchorDay: e.anchorDay,
		startDate: e.startDate,
		billingMode: e.billingMode,
		endType: e.endType,
		endCount: e.endCount,
		endDate: e.endDate,
		mode: e.mode,
		mailSubject: e.mailSubject,
		mailBody: e.mailBody
	};
}
// src/utils/dateFormat.ts
function p7(e) {
	return e ? new Intl.DateTimeFormat(k(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		timeZone: "UTC"
	}).format(/* @__PURE__ */ new Date(e + "T00:00:00Z")) : "—";
}
function m7(e) {
	return new Intl.DateTimeFormat(k(), {
		dateStyle: "short",
		timeStyle: "short"
	}).format(/* @__PURE__ */ new Date(e * 1e3));
}
// src/views/InvoiceEditorView.vue?vue&type=script&setup=true&lang.ts
var h7 = { class: "rw-view rw-view--narrow" }, g7 = { class: "rw-editor-head" }, _7 = {
	key: 0,
	class: "rw-status-group"
}, v7 = { class: "rw-status-tag" }, y7 = {
	key: 0,
	class: "rw-pill"
}, b7 = {
	key: 1,
	class: "rw-pill"
}, x7 = ["title"], S7 = {
	key: 5,
	class: "rw-section"
}, C7 = { class: "rw-form-row" }, w7 = { class: "rw-field invoice-no" }, T7 = ["value"], E7 = { class: "rw-field" }, e9 = ["readonly"], t9 = { class: "rw-field" }, n9 = ["readonly"], r9 = { class: "rw-hint" }, i9 = ["open"], a9 = { class: "rw-form-row" }, o9 = { class: "rw-field" }, s9 = ["readonly"], c9 = { class: "rw-field" }, l9 = ["readonly"], u9 = {
	key: 0,
	class: "rw-field"
}, d9 = ["readonly", "placeholder"], f9 = {
	key: 1,
	class: "rw-field",
	"aria-hidden": "true"
}, p9 = { class: "rw-form-row" }, m9 = { class: "rw-field" }, h9 = ["readonly"], g9 = { class: "rw-field" }, _9 = ["readonly"], v9 = {
	key: 6,
	class: "rw-section rw-recurring-schedule"
}, y9 = { class: "rw-form-row" }, b9 = { class: "rw-field" }, x9 = ["readonly"], S9 = { class: "rw-form-row" }, C9 = { class: "rw-field" }, w9 = ["disabled"], T9 = { value: 1 }, E9 = { value: 3 }, eS = { value: 6 }, tS = { value: 12 }, nS = { class: "rw-field" }, rS = ["readonly"], iS = { class: "rw-field" }, aS = ["readonly"], oS = { class: "rw-form-row" }, sS = { class: "rw-field" }, cS = ["disabled"], lS = { value: "advance" }, uS = { value: "arrears" }, dS = { class: "rw-field" }, fS = ["disabled"], pS = { value: "none" }, mS = { value: "count" }, hS = { value: "date" }, gS = {
	key: 0,
	class: "rw-form-row"
}, _S = { class: "rw-field" }, vS = ["readonly"], yS = {
	key: 1,
	class: "rw-form-row"
}, bS = { class: "rw-field" }, xS = ["readonly"], SS = {
	key: 2,
	class: "rw-recurring-preview"
}, CS = {
	key: 3,
	class: "rw-hint"
}, wS = { class: "rw-section" }, TS = {
	key: 0,
	class: "rw-form-row"
}, ES = { class: "rw-field" }, eC = { class: "rw-hint" }, tC = { class: "rw-form-row" }, nC = { class: "rw-field" }, rC = ["value"], iC = { class: "rw-field" }, aC = ["readonly"], oC = { class: "rw-form-row" }, sC = { class: "rw-field" }, cC = ["readonly"], lC = { class: "rw-hint" }, uC = { class: "rw-form-row" }, dC = { class: "rw-field" }, fC = ["readonly"], pC = { class: "rw-field rw-field--narrow" }, mC = ["readonly"], hC = { class: "rw-field" }, gC = ["readonly"], _C = { class: "rw-field rw-field--country" }, vC = { class: "rw-form-row" }, yC = { class: "rw-field" }, bC = ["readonly"], xC = { class: "rw-field" }, SC = ["readonly"], CC = { class: "rw-field" }, wC = ["readonly"], TC = { class: "rw-form-row" }, EC = { class: "rw-field" }, ew = ["readonly"], tw = { class: "rw-field" }, nw = ["readonly"], rw = { class: "rw-section" }, iw = { class: "rw-form-row" }, aw = { class: "rw-field" }, ow = ["readonly"], sw = { class: "rw-field" }, cw = ["readonly"], lw = { class: "rw-field" }, uw = ["readonly"], dw = { class: "rw-hint" }, fw = { class: "rw-section" }, pw = { class: "rw-section-head" }, mw = { class: "rw-field" }, hw = ["readonly", "placeholder"], gw = { class: "rw-section" }, _w = { class: "rw-section" }, vw = { class: "rw-form-row" }, yw = { class: "rw-field" }, bw = ["disabled"], xw = { value: "" }, Sw = { value: "reverse_charge" }, Cw = { value: "intra_community" }, ww = { value: "export" }, Tw = { value: "exempt_domestic" }, Ew = {
	key: 0,
	class: "rw-form-row"
}, eT = { class: "rw-field" }, tT = ["disabled"], nT = { class: "rw-form-row" }, rT = { class: "rw-field" }, iT = ["readonly", "placeholder"], aT = { class: "rw-totals" }, oT = { class: "rw-kpi-card" }, sT = { class: "rw-kpi-row" }, cT = {
	key: 0,
	class: "rw-kpi-row"
}, lT = {
	key: 1,
	class: "rw-kpi-row rw-kpi-row--muted"
}, uT = { class: "rw-kpi-row rw-kpi-row--grand" }, dT = {
	key: 7,
	class: "rw-section"
}, fT = { class: "rw-form-row" }, pT = { class: "rw-field payterm-days" }, mT = ["readonly"], hT = { class: "rw-field" }, gT = ["value"], _T = {
	key: 0,
	class: "rw-field"
}, vT = ["readonly", "placeholder"], yT = {
	key: 8,
	class: "rw-section"
}, bT = { class: "rw-form-row" }, xT = { class: "rw-field payterm-days" }, ST = ["readonly"], CT = { class: "rw-field rw-checkbox-field" }, wT = { class: "rw-checkbox-row" }, TT = ["disabled"], ET = { class: "rw-hint" }, eE = { class: "rw-section" }, tE = { class: "rw-section-head" }, nE = { class: "rw-field" }, rE = ["readonly", "placeholder"], iE = {
	key: 9,
	class: "rw-section"
}, aE = [
	"onUpdate:modelValue",
	"readonly",
	"aria-label"
], oE = { class: "rw-hint" }, sE = {
	key: 10,
	class: "rw-section"
}, cE = {
	key: 1,
	class: "rw-hint"
}, lE = {
	key: 11,
	class: "rw-section"
}, uE = { class: "rw-action-bar" }, dE = { class: "rw-resume-choice" }, fE = ["src", "title"], pE = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "InvoiceEditorView",
	props: { id: {} },
	setup(e) {
		let t = e, r = St(Ce), i = gs(), a = o0(), o = m5(), s = w5(), c = n7(), u = T0(), d = c7(), p = j(() => typeof r.name == "string" && r.name.startsWith("quote")), g = j(() => typeof r.name == "string" && r.name.startsWith("recurring")), _ = j(() => p.value ? o : a), v = j(() => p.value ? "quote" : "invoice"), ee = j(() => d.forSlot(v.value, "opening")), b = j(() => d.forSlot(v.value, "closing")), te = j(() => g.value ? "recurring" : p.value ? "quotes" : "invoices"), ne = j(() => g.value ? "recurring-detail" : p.value ? "quote-detail" : "invoice-detail"), S = T(null), C = T(null), re = T([]), E = T(null), ie = T(""), ae = () => ({
			intervalMonths: 1,
			anchorDay: 1,
			startDate: "",
			billingMode: "advance",
			endType: "none",
			endCount: null,
			endDate: null,
			mode: "draft",
			mailSubject: null,
			mailBody: null
		}), O = En(ae()), oe = T(!1), se = T(0);
		w(S, () => {
			se.value++;
		});
		let ce = T([r3()]), le = T([]), ue = T(""), de = T(""), k = T(!1), fe = T(!1), pe = T(!1), me = T(!1), ge = T(!1), A = T(""), M = T(null), _e = ch(), ve = T(!1), ye = null, xe = null, Se = T(!1), we = T([]), Te = () => ({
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
		}), P = En(Te()), Ee = [
			"reverse_charge",
			"intra_community",
			"export",
			"exempt_domestic"
		], et = j(() => (u.settings?.smallBusiness ?? !1) || Ee.includes(P.specialTaxCase));
		w(() => P.specialTaxCase, (e) => {
			if (e === "exempt_domestic" && P.taxExemptionReason.trim() === "") {
				let e = (u.settings?.exemptDomesticReasonDefault ?? "").trim();
				e !== "" && (P.taxExemptionReason = e);
			}
		});
		let tt = j(() => {
			let e = Number.parseInt(String(P.paymentTermDays), 10);
			if (Number.isNaN(e)) return "";
			let t = (e) => /* @__PURE__ */ new Date(`${e}T12:00:00`);
			if (S.value?.dueDate) return t(S.value.dueDate).toLocaleDateString();
			let n = S.value?.issueDate ? t(S.value.issueDate) : /* @__PURE__ */ new Date();
			return n.setDate(n.getDate() + e), n.toLocaleDateString();
		}), nt = j(() => _e.info?.canEdit === !0), rt = j(() => g.value && !dh()), F = j(() => g.value ? !nt.value || rt.value || C.value?.status === "ended" : S.value !== null && S.value.status !== "draft"), at = j(() => !F.value && P.paymentMethod === "sepa_dd" && we.value.includes("PAYMENT_TERM_BELOW_PRENOTICE")), ot = {
			draft: Eg,
			committed: vf,
			cancelled: i_
		}, st = {
			pending: m_,
			confirmed: l_,
			unknown: y_,
			failed: i_,
			send_failed: w_,
			sending: y_
		}, ct = (e) => ot[e] ?? Eg, lt = (e) => st[e] ?? y_, ut = j(() => g.value && C.value ? {
			active: y("rechnungswerk", "Aktiv"),
			paused: y("rechnungswerk", "Angehalten"),
			ended: y("rechnungswerk", "Beendet")
		}[C.value.status] : S.value ? p.value && S.value.quoteStatus ? y("rechnungswerk", h0[S.value.quoteStatus] ?? S.value.status) : y("rechnungswerk", p0[S.value.status]) : ""), dt = j(() => S.value ? y("rechnungswerk", m0[S.value.invoiceType]) : ""), ft = j(() => {
			let e = {
				pending: y("rechnungswerk", "DATEV: gesendet"),
				confirmed: y("rechnungswerk", "DATEV: bestätigt"),
				failed: y("rechnungswerk", "DATEV: abgelehnt"),
				unknown: y("rechnungswerk", "DATEV: Antwort prüfen"),
				send_failed: y("rechnungswerk", "DATEV: nicht gesendet"),
				sending: y("rechnungswerk", "DATEV: Versand unklar")
			}, t = S.value?.datevStatus;
			return t ? e[t] ?? "" : "";
		}), pt = T(Date.now()), mt = window.setInterval(() => {
			pt.value = Date.now();
		}, 3e4), gt = j(() => S.value ? px({
			status: S.value.status,
			invoiceType: S.value.invoiceType,
			datevStatus: S.value.datevStatus,
			datevStatusAt: S.value.datevStatusAt,
			hasUploadMail: !!(u.settings?.datevUploadMail ?? "").trim()
		}, pt.value) : !1), _t = j(() => S.value ? S.value.relatedNumber ? y("rechnungswerk", "{type} zu Rechnung {number}", {
			type: dt.value,
			number: S.value.relatedNumber
		}) : dt.value : ""), yt = j(() => {
			let e = u.settings;
			return !p.value && !g.value && !!e && !e.vatId?.trim() && !e.registerNumber?.trim();
		}), bt = j(() => {
			if (p.value) return y("rechnungswerk", "Das Angebot erhält seine endgültige Nummer und ist danach unveränderbar.");
			let e = y("rechnungswerk", "Die Rechnung erhält ihre endgültige Nummer und kann danach nur noch storniert werden."), t = u.settings;
			return t?.datevAutoSend && t.datevUploadMail ? e + " " + y("rechnungswerk", "Sie wird automatisch an DATEV übergeben.") : e;
		}), xt = j(() => {
			let e = (S.value?.greeting ?? d.defaultContent(v.value, "opening")).trim(), t = (S.value?.extraText ?? d.defaultContent(v.value, "closing")).trim(), n = p.value ? "anbei erhalten Sie unser Angebot als PDF." : "anbei erhalten Sie Ihre Rechnung als E-Rechnung (ZUGFeRD-PDF).";
			return [e === "" ? n : e, t].filter((e) => e !== "").join("\n\n");
		}), Ct = j(() => g.value ? C.value?.name?.trim() || ie.value.trim() || y("rechnungswerk", "Neue Serie") : S.value ? S.value.number ?? y("rechnungswerk", "Entwurf") : p.value ? y("rechnungswerk", "Neues Angebot") : y("rechnungswerk", "Neue Rechnung")), wt = j(() => {
			if (P.roundingAdjustmentCents === "") return 0;
			let e = Number(P.roundingAdjustmentCents), t = Math.round(e * 100);
			return Number.isSafeInteger(t) ? t : 0;
		}), Tt = j(() => Math.abs(wt.value) > 99), Et = j(() => o3(ce.value.map((e) => ({
			taxRateBp: e.taxRateBp,
			lineTotalCents: a3(e.quantity, av(e.priceInput))
		})), et.value, wt.value)), en = j(() => Et.value.taxBreakdown.reduce((e, t) => e + t.taxCents, 0)), tn = 0;
		yr(async () => {
			let e = ++tn;
			try {
				if (await Promise.all([
					c.fetchAll(),
					u.fetch(),
					d.ensureLoaded()
				]), e !== tn) return;
				t.id ? await ln(Number(t.id), e) : await sn(e);
			} catch (e) {
				Cr(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}), w(() => [r.name, t.id], async ([, e]) => {
			let t = ++tn;
			try {
				if (!e) nn(), await sn(t);
				else {
					let n = g.value ? C.value?.id : S.value?.id, r = S.value !== null && (S.value.invoiceType === "quote" !== p.value || g.value && S.value.invoiceType !== "recurring_template" || !g.value && S.value.invoiceType === "recurring_template");
					(n !== Number(e) || r) && (nn(), await ln(Number(e), t));
				}
			} catch (e) {
				Cr(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function nn() {
			S.value = null, C.value = null, re.value = [], E.value = null, ie.value = "", Object.assign(O, ae()), oe.value = !1, xe = null, ce.value = [r3()], le.value = [], ue.value = "", de.value = "", me.value = !1, ge.value = !1, A.value = "", M.value = null, ve.value = !1, Object.assign(P, Te()), ye = null, Se.value = !1, we.value = [];
		}
		function rn(e) {
			P.customerId = e.customerId ?? null, P.recipientName = e.recipientName ?? "", P.recipientEmail = e.recipientEmail ?? "", P.recipientAddressAddition = e.recipientAddressAddition ?? "", P.recipientAddress = e.recipientAddress ?? "", P.recipientPostalCode = e.recipientPostalCode ?? "", P.recipientCity = e.recipientCity ?? "", P.recipientCountry = e.recipientCountry ?? "DE", P.recipientVatId = e.recipientVatId ?? "", P.supplierNumber = e.supplierNumber ?? "", P.recipientCustomerNumber = e.recipientCustomerNumber ?? "", P.recipientContactId = e.recipientContactId ?? "", P.recipientContactPerson = e.recipientContactPerson ?? "", P.recipientPhone = e.recipientPhone ?? "", P.sellerContactPerson = e.sellerContactPerson ?? "", P.sellerContactPhone = e.sellerContactPhone ?? "", P.sellerContactEmail = e.sellerContactEmail ?? "", P.performancePeriodStart = e.performancePeriodStart ?? e.performanceDate ?? "", P.performancePeriodEnd = e.performancePeriodEnd ?? "", P.referenceNumber = e.referenceNumber ?? "", P.orderNumber = e.orderNumber ?? "", P.buyerReference = e.buyerReference ?? "", P.contractNumber = e.contractNumber ?? "", P.projectReference = e.projectReference ?? "", ve.value = [
				P.referenceNumber,
				P.orderNumber,
				p.value ? "" : P.buyerReference,
				P.contractNumber,
				P.projectReference
			].some((e) => e.trim() !== ""), le.value = [...e.notes ?? []], P.specialTaxCase = e.specialTaxCase ?? "", P.taxExemptionReason = e.taxExemptionReason ?? "", P.greeting = e.greeting ?? "", P.extraText = e.extraText ?? "", P.paymentTermDays = e.paymentTermDays ?? "", P.paymentMethod = g.value && e.paymentMethod === "sepa_dd" ? "transfer" : e.paymentMethod ?? "transfer", P.mandateId = g.value ? null : e.mandateId ?? null, P.roundingAdjustmentCents = e.roundingAdjustmentCents ? (e.roundingAdjustmentCents / 100).toFixed(2) : "", P.discountTerms = e.discountTerms ?? "", P.validUntil = e.validUntil ?? "", P.offerFreeform = e.offerFreeform ?? !1, ce.value = e.items.length > 0 ? e.items.map(i3) : [r3()];
		}
		function an(e = "") {
			Object.assign(O, ae(), {
				startDate: e,
				anchorDay: e ? Number(e.slice(-2)) : 1
			});
		}
		function on() {
			if (F.value || !/^\d{4}-\d{2}-\d{2}$/.test(O.startDate)) return;
			let [e, t, n] = O.startDate.split("-").map(Number), r = new Date(Date.UTC(e, t, 0)).getUTCDate();
			n !== Math.min(O.anchorDay, r) && (O.anchorDay = Math.min(n, r));
		}
		async function sn(e = tn) {
			let t = u.settings;
			g.value && an(t?.today ?? ""), P.greeting = d.defaultContent(v.value, "opening"), P.extraText = d.defaultContent(v.value, "closing"), P.paymentTermDays = p.value ? "" : t?.defaultPaymentTermDays ?? "";
			let n = null;
			if (g.value && typeof r.query.fromInvoiceId == "string") {
				let t = Number(r.query.fromInvoiceId);
				if (Number.isInteger(t) && t > 0) {
					if (n = await a.get(t), e !== tn) return;
					E.value = t, rn(n);
				}
			}
			if (!n) {
				let n = {
					person: "",
					phone: "",
					email: ""
				};
				try {
					n = await l7();
				} catch {}
				if (e !== tn) return;
				P.sellerContactPerson = n.person || (t?.contactPerson ?? ""), P.sellerContactPhone = n.phone || (t?.contactPhone ?? ""), P.sellerContactEmail = n.email || (t?.contactEmail ?? "");
			}
			_n();
		}
		async function ln(e, t = tn) {
			let n = null, r;
			if (g.value) {
				n = await s.get(e);
				let i = await s.preview(e);
				if (t !== tn) return;
				r = n.template, re.value = i.dates;
			} else r = await _.value.get(e);
			t === tn && (C.value = n, S.value = r, E.value = null, n ? (ie.value = n.name, Object.assign(O, f7(n))) : (ie.value = "", Object.assign(O, ae())), rn(r), _n());
		}
		function un() {
			le.value.push("");
		}
		function dn(e) {
			P.customerId = e.id, P.recipientName = e.name, P.recipientContactId = "", P.recipientEmail = e.email ?? "", P.recipientAddressAddition = e.addressAddition ?? "", P.recipientAddress = e.address ?? "", P.recipientPostalCode = e.postalCode ?? "", P.recipientCity = e.city ?? "", P.recipientCountry = e.country ?? "DE", P.recipientVatId = e.vatId ?? "", P.supplierNumber = e.supplierNumber ?? "", P.recipientCustomerNumber = e.customerNumber ?? "", P.recipientContactPerson = e.contactPerson ?? "", P.recipientPhone = e.phone ?? "", e.defaultPaymentTermDays != null && (P.paymentTermDays = e.defaultPaymentTermDays);
		}
		function fn(e) {
			P.customerId = null, P.recipientName = e.name, P.recipientEmail = e.email, e.phone && (P.recipientPhone = e.phone), P.recipientAddressAddition = "", P.supplierNumber = "", P.recipientCustomerNumber = "", P.recipientAddress = e.address, P.recipientPostalCode = e.postalCode, P.recipientCity = e.city, e.country && (P.recipientCountry = e.country);
		}
		function pn() {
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
				roundingAdjustmentCents: wt.value,
				notes: le.value.map((e) => e.trim()).filter((e) => e !== ""),
				items: ce.value.filter((e) => e.name.trim() !== "").map((e) => ({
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
			return p.value ? (r.validUntil = P.validUntil === "" ? null : P.validUntil, r.offerFreeform = P.offerFreeform, r.paymentTermDays = null, r.discountTerms = null) : (delete r.validUntil, delete r.offerFreeform), g.value && (r.paymentMethod = P.paymentMethod === "cash" ? "cash" : "transfer", r.mandateId = null), r;
		}
		let mn = null;
		function hn() {
			if (!g.value || O.startDate === "") return !1;
			let e = u.settings?.today;
			return !e || O.startDate >= e ? !1 : C.value === null || xe === null || JSON.stringify(O) !== JSON.stringify(xe);
		}
		function gn() {
			return g.value ? d7(pn(), ie.value, O, E.value, oe.value) : pn();
		}
		function _n(e = JSON.stringify(gn())) {
			ye = e, xe = { ...O }, Se.value = !0;
		}
		function vn() {
			return !F.value && ye !== null && JSON.stringify(gn()) !== ye;
		}
		function yn(e) {
			return !vn() || (mn = e.fullPath, M.value = "leave", !1);
		}
		function bn(e) {
			M.value = null;
			let t = mn;
			mn = null, e && t !== null && (ye = null, i.push(t));
		}
		(function(e) {
			ds(St(be, {}), "leaveGuards", e);
		})(yn), function(e) {
			ds(St(be, {}), "updateGuards", e);
		}(yn);
		function H(e) {
			vn() && e.preventDefault();
		}
		yr(() => window.addEventListener("beforeunload", H)), vt(() => {
			window.removeEventListener("beforeunload", H), window.clearInterval(mt);
		});
		async function Sn(e = !1) {
			if (rt.value) return null;
			if (g.value && !e && hn()) return oe.value = !1, M.value = "catchUp", null;
			ue.value = "", k.value = !0;
			try {
				if (g.value) {
					let e = d7(pn(), ie.value, O, E.value, oe.value), t = C.value === null, n = t ? await s.create(e) : await s.update(C.value.id, e);
					return C.value = n, S.value = n.template, ie.value = n.name, Object.assign(O, f7(n)), re.value = n.preview?.dates ?? [], E.value = null, _n(JSON.stringify(d7(pn(), n.name, O, null, oe.value))), t && i.replace({
						name: "recurring-detail",
						params: { id: String(n.id) }
					}), n;
				}
				let e = pn(), t = !S.value, n = S.value ? await _.value.update(S.value.id, e) : await _.value.create(e);
				return S.value = n, we.value = n.warnings ?? [], _n(JSON.stringify(e)), t && i.replace({
					name: ne.value,
					params: { id: String(n.id) }
				}), n;
			} catch (e) {
				return Cr(e, y("rechnungswerk", "Speichern fehlgeschlagen")), null;
			} finally {
				k.value = !1;
			}
		}
		async function Cn() {
			let e = await Sn();
			e && (A.value = p.value ? d5(e.id) : n0(e.id), ge.value = !0);
		}
		function W(e) {
			e || (ge.value = !1, A.value = "");
		}
		function wn() {
			M.value = "finalize";
		}
		function Tn() {
			M.value = "delete";
		}
		function er() {
			M.value = "cancel";
		}
		function tr() {
			M.value = "convert";
		}
		function nr() {
			M.value = "revise";
		}
		function rr() {
			M.value = null, oe.value = !1;
		}
		async function ir() {
			M.value = null, await Sn(!0);
		}
		let ar = j(() => p.value && S.value?.status === "committed" && !["converted", "superseded"].includes(S.value?.quoteStatus ?? "")), or = j(() => p.value && S.value?.status === "committed" && [
			"open",
			"expired",
			"accepted"
		].includes(S.value?.quoteStatus ?? "")), sr = j(() => p.value && S.value?.status === "committed" && ["open", "expired"].includes(S.value?.quoteStatus ?? ""));
		function cr() {
			S.value && (p.value ? f5(S.value.id) : r0(S.value.id));
		}
		function lr() {
			dh() && S.value && i.push({
				name: "recurring-new",
				query: { fromInvoiceId: String(S.value.id) }
			});
		}
		async function ur() {
			M.value = null;
			let e = await Sn();
			if (e) {
				k.value = !0;
				try {
					let t = await _.value.commit(e.id);
					if (S.value = t, de.value = "", p.value) de.value = y("rechnungswerk", "Angebot festgeschrieben.");
					else {
						let e = t.datevMailSent;
						e === !0 ? de.value = y("rechnungswerk", "Festgeschrieben. E-Rechnung wurde automatisch an DATEV gesendet.") : e === null && (ue.value = y("rechnungswerk", "Rechnung festgeschrieben, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich die Rechnung nachsenden."));
					}
				} catch (e) {
					Cr(e, y("rechnungswerk", "Festschreiben fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function dr() {
			if (S.value) {
				k.value = !0, ue.value = "";
				try {
					S.value = await o.accept(S.value.id), de.value = y("rechnungswerk", "Angebot als angenommen markiert.");
				} catch (e) {
					Cr(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function fr() {
			if (S.value) {
				k.value = !0, ue.value = "";
				try {
					S.value = await o.reject(S.value.id), de.value = y("rechnungswerk", "Angebot als abgelehnt markiert.");
				} catch (e) {
					Cr(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function pr() {
			if (M.value = null, S.value) {
				k.value = !0, ue.value = "";
				try {
					let e = await o.convert(S.value.id);
					i.push({
						name: "invoice-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					Cr(e, y("rechnungswerk", "Übernahme fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function mr() {
			if (M.value = null, S.value) {
				k.value = !0, ue.value = "";
				try {
					let e = await o.revise(S.value.id);
					i.push({
						name: "quote-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					Cr(e, y("rechnungswerk", "Revidieren fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function hr(e) {
			if (S.value) {
				fe.value = !0, ue.value = "";
				try {
					let t = p.value ? await p5(S.value.id, e) : await i0(S.value.id, e);
					se.value++, me.value = !1, de.value = dx(p.value, e.to, t.attachments?.length ?? 0);
				} catch (e) {
					Cr(e, y("rechnungswerk", "Versand fehlgeschlagen"));
				} finally {
					fe.value = !1;
				}
			}
		}
		async function gr() {
			if (M.value = null, g.value) {
				if (!C.value) {
					Sr();
					return;
				}
				k.value = !0;
				try {
					await s.remove(C.value.id), ye = null, Sr();
				} catch (e) {
					Cr(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			} else if (!S.value) Sr();
			else {
				k.value = !0;
				try {
					await _.value.remove(S.value.id), ye = null, Sr();
				} catch (e) {
					Cr(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		function _r() {
			M.value = "debitReturn";
		}
		async function vr(e) {
			if (M.value = null, S.value) {
				k.value = !0;
				try {
					let t = await ux(S.value.id, S.value.number, e);
					await ln(S.value.id), de.value = t;
				} catch (e) {
					Cr(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function br() {
			if (M.value = null, S.value) {
				k.value = !0;
				try {
					let e = await a.cancel(S.value.id), t = e.datevMailSent;
					await ln(e.id), de.value = "", t === !0 ? de.value = y("rechnungswerk", "Storniert. Der Stornobeleg wurde automatisch an DATEV gesendet.") : t === null && (ue.value = y("rechnungswerk", "Storno erstellt, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich der Stornobeleg nachsenden."));
				} catch (e) {
					Cr(e, y("rechnungswerk", "Stornieren fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function xr() {
			if (S.value) {
				pe.value = !0, ue.value = "", de.value = "";
				try {
					let e = await a0(S.value.id);
					await ln(S.value.id), e.sent ? de.value = y("rechnungswerk", "Rechnung wurde an DATEV gesendet.") : ue.value = y("rechnungswerk", "Der DATEV-Versand ist fehlgeschlagen.");
				} catch (e) {
					Cr(e, y("rechnungswerk", "DATEV-Versand fehlgeschlagen"));
				} finally {
					pe.value = !1;
				}
			}
		}
		function Sr() {
			i.push({ name: te.value });
		}
		function Cr(e, t) {
			ue.value = e.message ?? t, console.error("[rechnungswerk] editor:", e);
		}
		return (e, t) => {
			let r = h("tooltip");
			return J(), B("div", h7, [
				n("div", g7, [L(V(cn), null, {
					default: N(() => [L(V(ht), {
						name: g.value ? V(y)("rechnungswerk", "Serienrechnungen") : p.value ? V(y)("rechnungswerk", "Angebote") : V(y)("rechnungswerk", "Rechnungen"),
						to: { name: te.value }
					}, null, 8, ["name", "to"]), L(V(ht), { name: Ct.value }, null, 8, ["name"])]),
					_: 1
				}), S.value ? (J(), B("span", _7, [
					n("span", v7, [(J(), R(f(ct(S.value.status)), {
						size: 18,
						class: G(["rw-sicon", `rw-sicon--${S.value.status}`])
					}, null, 8, ["class"])), z(" " + U(ut.value), 1)]),
					!p.value && S.value.invoiceType !== "invoice" ? Y((J(), B("span", y7, [z(U(dt.value), 1)])), [[r, _t.value]]) : K("", !0),
					p.value && S.value.relatedQuoteNumber ? (J(), B("span", b7, U(V(y)("rechnungswerk", "Revision von {number}", { number: S.value.relatedQuoteNumber })), 1)) : K("", !0),
					S.value.datevStatus && ft.value ? (J(), B("span", {
						key: 2,
						class: "rw-status-tag",
						title: V(y)("rechnungswerk", "DATEV-Übergabe")
					}, [(J(), R(f(lt(S.value.datevStatus)), {
						size: 18,
						class: G(["rw-sicon", `rw-sicon--datev-${S.value.datevStatus}`])
					}, null, 8, ["class"])), z(" " + U(ft.value), 1)], 8, x7)) : K("", !0)
				])) : K("", !0)]),
				ue.value ? (J(), R(V(Q), {
					key: 0,
					type: "error",
					text: ue.value
				}, null, 8, ["text"])) : K("", !0),
				de.value ? (J(), R(V(Q), {
					key: 1,
					type: "success",
					text: de.value
				}, null, 8, ["text"])) : K("", !0),
				F.value && !rt.value ? (J(), R(V(Q), {
					key: 2,
					type: "info",
					text: g.value ? C.value?.status === "ended" ? V(y)("rechnungswerk", "Diese Serie ist beendet und kann nicht mehr geändert werden.") : V(y)("rechnungswerk", "Du hast keine Berechtigung, diese Serie zu ändern.") : p.value ? V(y)("rechnungswerk", "Dieses Angebot ist festgeschrieben und kann nicht mehr geändert werden.") : V(y)("rechnungswerk", "Diese Rechnung ist festgeschrieben und kann nicht mehr geändert werden.")
				}, null, 8, ["text"])) : K("", !0),
				rt.value ? (J(), R(V(Q), {
					key: 3,
					type: "info",
					text: V(y)("rechnungswerk", "Serienrechnungen sind Teil von WerkPlus. Der geplante Lauf ist pausiert.")
				}, {
					actions: N(() => [L(tx)]),
					_: 1
				}, 8, ["text"])) : K("", !0),
				!p.value && S.value?.documentBackfilled ? (J(), R(V(Q), {
					key: 4,
					type: "info",
					text: V(y)("rechnungswerk", "Dieser Beleg wurde nicht beim Festschreiben abgelegt, sondern später aus dem Datensatz erzeugt. Beträge, Positionen und Steuerausweis stimmen; Firmendaten und Layout entsprechen dem heutigen Stand, nicht dem von damals.")
				}, null, 8, ["text"])) : K("", !0),
				g.value ? (J(), B("section", v9, [
					n("h3", null, U(V(y)("rechnungswerk", "Zeitplan")), 1),
					n("div", y9, [n("label", b9, [n("span", null, U(V(y)("rechnungswerk", "Name der Serie")), 1), Y(n("input", {
						"onUpdate:modelValue": t[8] ||= (e) => ie.value = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						"data-test": "recurring-name",
						readonly: F.value
					}, null, 8, x9), [[D, ie.value]])])]),
					n("div", S9, [
						n("label", C9, [n("span", null, U(V(y)("rechnungswerk", "Intervall")), 1), Y(n("select", {
							"onUpdate:modelValue": t[9] ||= (e) => O.intervalMonths = e,
							class: "rw-input",
							"data-test": "recurring-interval",
							disabled: F.value
						}, [
							n("option", T9, U(V(y)("rechnungswerk", "monatlich")), 1),
							n("option", E9, U(V(y)("rechnungswerk", "vierteljährlich")), 1),
							n("option", eS, U(V(y)("rechnungswerk", "halbjährlich")), 1),
							n("option", tS, U(V(y)("rechnungswerk", "jährlich")), 1)
						], 8, w9), [[
							x,
							O.intervalMonths,
							void 0,
							{ number: !0 }
						]])]),
						n("label", nS, [n("span", null, U(V(y)("rechnungswerk", "Termin am Tag des Monats")), 1), Y(n("input", {
							"onUpdate:modelValue": t[10] ||= (e) => O.anchorDay = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "31",
							step: "1",
							"data-test": "recurring-anchor",
							readonly: F.value
						}, null, 8, rS), [[
							D,
							O.anchorDay,
							void 0,
							{ number: !0 }
						]])]),
						n("label", iS, [n("span", null, U(V(y)("rechnungswerk", "Erster Termin")), 1), Y(n("input", {
							"onUpdate:modelValue": t[11] ||= (e) => O.startDate = e,
							class: "rw-input",
							type: "date",
							"data-test": "recurring-start",
							readonly: F.value,
							onChange: on
						}, null, 40, aS), [[D, O.startDate]])])
					]),
					n("div", oS, [n("label", sS, [n("span", null, U(V(y)("rechnungswerk", "Abrechnung")), 1), Y(n("select", {
						"onUpdate:modelValue": t[12] ||= (e) => O.billingMode = e,
						class: "rw-input",
						disabled: F.value
					}, [n("option", lS, U(V(y)("rechnungswerk", "im Voraus")), 1), n("option", uS, U(V(y)("rechnungswerk", "im Nachhinein")), 1)], 8, cS), [[x, O.billingMode]])]), n("label", dS, [n("span", null, U(V(y)("rechnungswerk", "Ende der Serie")), 1), Y(n("select", {
						"onUpdate:modelValue": t[13] ||= (e) => O.endType = e,
						class: "rw-input",
						"data-test": "recurring-end-type",
						disabled: F.value
					}, [
						n("option", pS, U(V(y)("rechnungswerk", "nicht beendet")), 1),
						n("option", mS, U(V(y)("rechnungswerk", "nach Anzahl")), 1),
						n("option", hS, U(V(y)("rechnungswerk", "zu einem Datum")), 1)
					], 8, fS), [[x, O.endType]])])]),
					O.endType === "count" ? (J(), B("div", gS, [n("label", _S, [n("span", null, U(V(y)("rechnungswerk", "Anzahl der Rechnungen")), 1), Y(n("input", {
						"onUpdate:modelValue": t[14] ||= (e) => O.endCount = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1",
						readonly: F.value
					}, null, 8, vS), [[
						D,
						O.endCount,
						void 0,
						{ number: !0 }
					]])])])) : K("", !0),
					O.endType === "date" ? (J(), B("div", yS, [n("label", bS, [n("span", null, U(V(y)("rechnungswerk", "Enddatum")), 1), Y(n("input", {
						"onUpdate:modelValue": t[15] ||= (e) => O.endDate = e,
						class: "rw-input",
						type: "date",
						readonly: F.value
					}, null, 8, xS), [[D, O.endDate]])])])) : K("", !0),
					L(V(Q), {
						type: "info",
						text: V(y)("rechnungswerk", "In dieser Phase werden nur Rechnungsentwürfe vorbereitet. Automatisches Festschreiben und Versenden folgen in einer späteren Phase.")
					}, null, 8, ["text"]),
					re.value.length > 0 ? (J(), B("div", SS, [n("span", null, U(V(y)("rechnungswerk", "Nächste drei Termine")) + ":", 1), n("ol", null, [(J(!0), B(I, null, l(re.value, (e) => (J(), B("li", { key: e }, U(V(p7)(e)), 1))), 128))])])) : (J(), B("p", CS, U(V(y)("rechnungswerk", "Die nächsten drei Termine werden nach dem Speichern gezeigt.")), 1))
				])) : (J(), B("section", S7, [
					n("h3", null, U(p.value ? V(y)("rechnungswerk", "Angebotsdaten") : V(y)("rechnungswerk", "Rechnungsdaten")), 1),
					n("div", C7, [
						n("label", w7, [n("span", null, U(p.value ? V(y)("rechnungswerk", "Angebotsnummer") : V(y)("rechnungswerk", "Rechnungsnummer")), 1), n("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: S.value?.number ?? V(y)("rechnungswerk", "(wird vergeben)")
						}, null, 8, T7)]),
						n("label", E7, [n("span", null, U(p.value ? V(y)("rechnungswerk", "Geplanter Leistungszeitraum (optional)") : V(y)("rechnungswerk", "Leistungsdatum /-zeitraum")), 1), Y(n("input", {
							"onUpdate:modelValue": t[0] ||= (e) => P.performancePeriodStart = e,
							class: "rw-input",
							type: "date",
							readonly: F.value
						}, null, 8, e9), [[D, P.performancePeriodStart]])]),
						n("label", t9, [n("span", null, U(V(y)("rechnungswerk", "bis (optional)")), 1), Y(n("input", {
							"onUpdate:modelValue": t[1] ||= (e) => P.performancePeriodEnd = e,
							class: "rw-input",
							type: "date",
							readonly: F.value
						}, null, 8, n9), [[D, P.performancePeriodEnd]])])
					]),
					n("p", r9, U(p.value ? V(y)("rechnungswerk", "Optional: geplanter Termin oder Zeitraum der Leistung. Nur das erste Feld → Datum, beide Felder → Zeitraum. Für ein Angebot nicht verpflichtend.") : V(y)("rechnungswerk", "Pflichtangabe nach § 14 UStG: Nur das erste Feld ausfüllen → Leistungsdatum. Beide Felder → Leistungszeitraum.")), 1),
					n("details", {
						class: "more",
						open: ve.value,
						onToggle: t[7] ||= (e) => ve.value = e.target.open
					}, [
						n("summary", null, U(p.value ? V(y)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt)") : V(y)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt, Leitweg-ID)")), 1),
						n("div", a9, [
							n("label", o9, [n("span", null, U(V(y)("rechnungswerk", "Referenznummer")), 1), Y(n("input", {
								"onUpdate:modelValue": t[2] ||= (e) => P.referenceNumber = e,
								class: "rw-input",
								type: "text",
								readonly: F.value
							}, null, 8, s9), [[D, P.referenceNumber]])]),
							n("label", c9, [n("span", null, U(V(y)("rechnungswerk", "Bestellnummer")), 1), Y(n("input", {
								"onUpdate:modelValue": t[3] ||= (e) => P.orderNumber = e,
								class: "rw-input",
								type: "text",
								readonly: F.value
							}, null, 8, l9), [[D, P.orderNumber]])]),
							p.value ? (J(), B("span", f9)) : (J(), B("label", u9, [n("span", null, U(V(y)("rechnungswerk", "Käuferreferenz / Leitweg-ID (BT-10)")), 1), Y(n("input", {
								"onUpdate:modelValue": t[4] ||= (e) => P.buyerReference = e,
								class: "rw-input",
								type: "text",
								readonly: F.value,
								placeholder: V(y)("rechnungswerk", "nur für öffentliche Auftraggeber")
							}, null, 8, d9), [[D, P.buyerReference]])]))
						]),
						n("div", p9, [
							n("label", m9, [n("span", null, U(V(y)("rechnungswerk", "Vertragsnummer (BT-12)")), 1), Y(n("input", {
								"onUpdate:modelValue": t[5] ||= (e) => P.contractNumber = e,
								class: "rw-input",
								type: "text",
								readonly: F.value
							}, null, 8, h9), [[D, P.contractNumber]])]),
							n("label", g9, [n("span", null, U(V(y)("rechnungswerk", "Objekt-/Projektkennung (BT-18)")), 1), Y(n("input", {
								"onUpdate:modelValue": t[6] ||= (e) => P.projectReference = e,
								class: "rw-input",
								type: "text",
								readonly: F.value
							}, null, 8, _9), [[D, P.projectReference]])]),
							t[58] ||= n("span", {
								class: "rw-field",
								"aria-hidden": "true"
							}, null, -1)
						])
					], 40, i9)
				])),
				n("section", wS, [
					n("h3", null, U(V(y)("rechnungswerk", "Empfänger")), 1),
					F.value ? K("", !0) : (J(), B("div", TS, [n("label", ES, [
						n("span", null, U(V(y)("rechnungswerk", "Kunde übernehmen")), 1),
						L(x4, { onSelect: dn }),
						n("span", eC, U(V(y)("rechnungswerk", "Kunde auswählen, um die Empfängerdaten automatisch zu übernehmen.")), 1)
					])])),
					n("div", tC, [n("label", nC, [n("span", null, U(V(y)("rechnungswerk", "Name")), 1), F.value ? (J(), B("input", {
						key: 1,
						class: "rw-input",
						type: "text",
						readonly: "",
						value: P.recipientName
					}, null, 8, rC)) : (J(), R(i4, {
						key: 0,
						modelValue: P.recipientName,
						"onUpdate:modelValue": t[16] ||= (e) => P.recipientName = e,
						onSelect: fn
					}, null, 8, ["modelValue"]))]), n("label", iC, [n("span", null, U(V(y)("rechnungswerk", "E-Mail")), 1), Y(n("input", {
						"onUpdate:modelValue": t[17] ||= (e) => P.recipientEmail = e,
						class: "rw-input",
						type: "email",
						readonly: F.value
					}, null, 8, aC), [[D, P.recipientEmail]])])]),
					n("div", oC, [n("label", sC, [
						n("span", null, U(V(y)("rechnungswerk", "Adresszusatz")), 1),
						Y(n("input", {
							"onUpdate:modelValue": t[18] ||= (e) => P.recipientAddressAddition = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, cC), [[D, P.recipientAddressAddition]]),
						n("span", lC, U(V(y)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					])]),
					n("div", uC, [
						n("label", dC, [n("span", null, U(V(y)("rechnungswerk", "Straße")), 1), Y(n("input", {
							"onUpdate:modelValue": t[19] ||= (e) => P.recipientAddress = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, fC), [[D, P.recipientAddress]])]),
						n("label", pC, [n("span", null, U(V(y)("rechnungswerk", "PLZ")), 1), Y(n("input", {
							"onUpdate:modelValue": t[20] ||= (e) => P.recipientPostalCode = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, mC), [[D, P.recipientPostalCode]])]),
						n("label", hC, [n("span", null, U(V(y)("rechnungswerk", "Ort")), 1), Y(n("input", {
							"onUpdate:modelValue": t[21] ||= (e) => P.recipientCity = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, gC), [[D, P.recipientCity]])]),
						n("label", _C, [n("span", null, U(V(y)("rechnungswerk", "Land")), 1), L(u4, {
							modelValue: P.recipientCountry,
							"onUpdate:modelValue": t[22] ||= (e) => P.recipientCountry = e,
							disabled: F.value
						}, null, 8, ["modelValue", "disabled"])])
					]),
					n("div", vC, [
						n("label", yC, [n("span", null, U(V(y)("rechnungswerk", "USt-IdNr. (optional)")), 1), Y(n("input", {
							"onUpdate:modelValue": t[23] ||= (e) => P.recipientVatId = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, bC), [[D, P.recipientVatId]])]),
						n("label", xC, [n("span", null, U(V(y)("rechnungswerk", "Ansprechpartner (optional)")), 1), Y(n("input", {
							"onUpdate:modelValue": t[24] ||= (e) => P.recipientContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, SC), [[D, P.recipientContactPerson]])]),
						n("label", CC, [n("span", null, U(V(y)("rechnungswerk", "Telefon (optional)")), 1), Y(n("input", {
							"onUpdate:modelValue": t[25] ||= (e) => P.recipientPhone = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, wC), [[D, P.recipientPhone]])])
					]),
					n("div", TC, [n("label", EC, [n("span", null, U(V(y)("rechnungswerk", "Kundennummer (optional)")), 1), Y(n("input", {
						"onUpdate:modelValue": t[26] ||= (e) => P.recipientCustomerNumber = e,
						class: "rw-input",
						type: "text",
						readonly: F.value
					}, null, 8, ew), [[D, P.recipientCustomerNumber]])]), n("label", tw, [n("span", null, U(V(y)("rechnungswerk", "Lieferantennummer (optional)")), 1), Y(n("input", {
						"onUpdate:modelValue": t[27] ||= (e) => P.supplierNumber = e,
						class: "rw-input",
						type: "text",
						readonly: F.value
					}, null, 8, nw), [[D, P.supplierNumber]])])])
				]),
				n("section", rw, [
					n("h3", null, U(p.value ? V(y)("rechnungswerk", "Ansprechpartner (für dieses Angebot)") : V(y)("rechnungswerk", "Ansprechpartner (für diese Rechnung)")), 1),
					n("div", iw, [
						n("label", aw, [n("span", null, U(V(y)("rechnungswerk", "Name")), 1), Y(n("input", {
							"onUpdate:modelValue": t[28] ||= (e) => P.sellerContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, ow), [[D, P.sellerContactPerson]])]),
						n("label", sw, [n("span", null, U(V(y)("rechnungswerk", "Telefon")), 1), Y(n("input", {
							"onUpdate:modelValue": t[29] ||= (e) => P.sellerContactPhone = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, cw), [[D, P.sellerContactPhone]])]),
						n("label", lw, [n("span", null, U(V(y)("rechnungswerk", "E-Mail")), 1), Y(n("input", {
							"onUpdate:modelValue": t[30] ||= (e) => P.sellerContactEmail = e,
							class: "rw-input",
							type: "email",
							readonly: F.value
						}, null, 8, uw), [[D, P.sellerContactEmail]])])
					]),
					n("p", dw, U(p.value ? V(y)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für dieses Angebot änderbar; leer lassen → Firmenkontakt.") : V(y)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für diese Rechnung änderbar; leer lassen → Firmenkontakt.")), 1)
				]),
				n("section", fw, [n("div", pw, [n("h3", null, U(V(y)("rechnungswerk", "Anrede & Einleitung")), 1), !F.value && ee.value.length > 0 ? (J(), R(V(m), {
					key: 0,
					menuName: V(y)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: N(() => [L(md, { size: 18 })]),
					default: N(() => [(J(!0), B(I, null, l(ee.value, (e) => (J(), R(V(he), {
						key: e.id,
						onClick: (t) => function(e) {
							P.greeting = e.content ?? "";
						}(e)
					}, {
						default: N(() => [z(U(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : K("", !0)]), n("label", mw, [n("span", null, U(V(y)("rechnungswerk", "Anrede & Einleitung")), 1), Y(n("textarea", {
					"onUpdate:modelValue": t[31] ||= (e) => P.greeting = e,
					class: "rw-input",
					rows: "3",
					readonly: F.value,
					placeholder: V(y)("rechnungswerk", "Anrede und Einleitung – Vorgabe aus den Textbausteinen")
				}, null, 8, hw), [[D, P.greeting]])])]),
				n("section", gw, [n("h3", null, U(V(y)("rechnungswerk", "Positionen")), 1), L(l6, {
					items: ce.value,
					"onUpdate:items": t[32] ||= (e) => ce.value = e,
					products: V(c).products,
					readonly: F.value,
					smallBusiness: V(u).settings?.smallBusiness ?? !1,
					specialTaxCase: P.specialTaxCase,
					defaultTaxRateBp: V(u).settings?.defaultTaxRateBp ?? 1900
				}, null, 8, [
					"items",
					"products",
					"readonly",
					"smallBusiness",
					"specialTaxCase",
					"defaultTaxRateBp"
				])]),
				n("section", _w, [
					n("h3", null, U(V(y)("rechnungswerk", "Steuer & Summen")), 1),
					n("div", vw, [n("label", yw, [n("span", null, U(V(y)("rechnungswerk", "Steuerfall")), 1), Y(n("select", {
						"onUpdate:modelValue": t[33] ||= (e) => P.specialTaxCase = e,
						class: "rw-input",
						disabled: F.value
					}, [
						n("option", xw, U(V(y)("rechnungswerk", "Regelbesteuerung")), 1),
						n("option", Sw, U(V(y)("rechnungswerk", "Reverse Charge (§ 13b – Steuerschuldnerschaft des Leistungsempfängers)")), 1),
						n("option", Cw, U(V(y)("rechnungswerk", "Innergemeinschaftliche Lieferung (steuerfrei)")), 1),
						n("option", ww, U(V(y)("rechnungswerk", "Ausfuhrlieferung Drittland (steuerfrei)")), 1),
						n("option", Tw, U(V(y)("rechnungswerk", "Steuerfrei im Inland (z. B. § 4 UStG)")), 1)
					], 8, bw), [[x, P.specialTaxCase]])]), t[59] ||= n("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)]),
					P.specialTaxCase === "exempt_domestic" ? (J(), B("div", Ew, [n("label", eT, [n("span", null, U(V(y)("rechnungswerk", "Befreiungsgrund")), 1), Y(n("input", {
						"onUpdate:modelValue": t[34] ||= (e) => P.taxExemptionReason = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						disabled: F.value
					}, null, 8, tT), [[D, P.taxExemptionReason]])]), t[60] ||= n("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)])) : K("", !0),
					P.specialTaxCase === "" ? K("", !0) : (J(), R(V(Q), {
						key: 1,
						type: "info",
						text: V(y)("rechnungswerk", "Für diesen Steuerfall wird keine Umsatzsteuer berechnet (0 %). Ein entsprechender Hinweis erscheint auf der Rechnung.")
					}, null, 8, ["text"])),
					n("div", nT, [n("label", rT, [n("span", null, U(V(y)("rechnungswerk", "Rundungsausgleich")), 1), Y(n("input", {
						"onUpdate:modelValue": t[35] ||= (e) => P.roundingAdjustmentCents = e,
						class: "rw-input",
						type: "number",
						step: "0.01",
						readonly: F.value,
						placeholder: V(y)("rechnungswerk", "z. B. 0,01 für einen festen Endbetrag")
					}, null, 8, iT), [[D, P.roundingAdjustmentCents]])]), t[61] ||= n("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)]),
					Tt.value ? (J(), R(V(Q), {
						key: 2,
						type: "error",
						text: V(y)("rechnungswerk", "Der Rundungsausgleich muss zwischen -0,99 € und 0,99 € liegen.")
					}, null, 8, ["text"])) : K("", !0),
					n("div", aT, [n("div", oT, [
						n("div", sT, [n("span", null, U(V(y)("rechnungswerk", "Zwischensumme (netto)")), 1), n("strong", null, U(V($)(Et.value.subtotalCents)), 1)]),
						(J(!0), B(I, null, l(Et.value.taxBreakdown, (e) => (J(), B("div", {
							key: e.rateBp,
							class: "rw-kpi-row rw-kpi-row--muted"
						}, [n("span", null, U(V(y)("rechnungswerk", "USt {rate}", { rate: V(sv)(e.rateBp) })) + " (" + U(V($)(e.netCents)) + ")", 1), n("span", null, U(V($)(e.taxCents)), 1)]))), 128)),
						Et.value.roundingAdjustmentCents === 0 ? K("", !0) : (J(), B("div", cT, [n("span", null, U(V(y)("rechnungswerk", "Gesamtbetrag")), 1), n("strong", null, U(V($)(Et.value.subtotalCents + en.value)), 1)])),
						Et.value.roundingAdjustmentCents === 0 ? K("", !0) : (J(), B("div", lT, [n("span", null, U(V(y)("rechnungswerk", "Rundungsausgleich")), 1), n("span", null, U(V($)(Et.value.roundingAdjustmentCents)), 1)])),
						n("div", uT, [n("span", null, U(Et.value.roundingAdjustmentCents === 0 ? V(y)("rechnungswerk", "Gesamt (brutto)") : V(y)("rechnungswerk", "Zahlbetrag")), 1), n("strong", null, U(V($)(Et.value.totalCents)), 1)])
					])])
				]),
				p.value ? (J(), B("section", yT, [
					n("h3", null, U(V(y)("rechnungswerk", "Gültigkeit")), 1),
					n("div", bT, [n("label", xT, [n("span", null, U(V(y)("rechnungswerk", "Gültig bis")), 1), Y(n("input", {
						"onUpdate:modelValue": t[42] ||= (e) => P.validUntil = e,
						class: "rw-input",
						type: "date",
						readonly: F.value
					}, null, 8, ST), [[D, P.validUntil]])]), n("label", CT, [n("span", wT, [Y(n("input", {
						"onUpdate:modelValue": t[43] ||= (e) => P.offerFreeform = e,
						type: "checkbox",
						disabled: F.value
					}, null, 8, TT), [[it, P.offerFreeform]]), z(" " + U(V(y)("rechnungswerk", "Freibleibendes Angebot (unverbindlich)")), 1)])])]),
					n("p", ET, U(V(y)("rechnungswerk", "„Gültig bis“ setzt eine klare Annahmefrist (§ 148 BGB). „Freibleibend“ (§ 145 BGB) kennzeichnet das Angebot als unverbindlich – ein entsprechender Hinweis erscheint auf dem PDF.")), 1)
				])) : (J(), B("section", dT, [
					n("h3", null, U(V(y)("rechnungswerk", "Zahlungsbedingungen")), 1),
					Se.value ? (J(), R(w8, {
						key: 0,
						method: P.paymentMethod,
						"onUpdate:method": t[36] ||= (e) => P.paymentMethod = e,
						mandateId: P.mandateId,
						"onUpdate:mandateId": t[37] ||= (e) => P.mandateId = e,
						paymentTermDays: P.paymentTermDays,
						"onUpdate:paymentTermDays": t[38] ||= (e) => P.paymentTermDays = e,
						discountTerms: P.discountTerms,
						"onUpdate:discountTerms": t[39] ||= (e) => P.discountTerms = e,
						customerId: P.customerId,
						prenoticeDays: V(u).settings?.sepaPrenoticeDays ?? 14,
						readonly: F.value,
						directDebit: S.value?.directDebit ?? null,
						canRecordReturn: V(_e).info?.canEdit === !0,
						disableDirectDebit: g.value,
						onRecordReturn: _r
					}, null, 8, [
						"method",
						"mandateId",
						"paymentTermDays",
						"discountTerms",
						"customerId",
						"prenoticeDays",
						"readonly",
						"directDebit",
						"canRecordReturn",
						"disableDirectDebit"
					])) : K("", !0),
					n("div", fT, [
						n("label", pT, [n("span", null, U(V(y)("rechnungswerk", "Zahlungsziel (Tage)")), 1), Y(n("input", {
							"onUpdate:modelValue": t[40] ||= (e) => P.paymentTermDays = e,
							class: "rw-input",
							type: "number",
							min: "0",
							step: "1",
							readonly: F.value
						}, null, 8, mT), [[D, P.paymentTermDays]])]),
						n("label", hT, [n("span", null, U(V(y)("rechnungswerk", "Fällig am")), 1), n("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: tt.value || "—"
						}, null, 8, gT)]),
						P.paymentMethod === "sepa_dd" ? K("", !0) : (J(), B("label", _T, [n("span", null, U(V(y)("rechnungswerk", "Skonto")), 1), Y(n("input", {
							"onUpdate:modelValue": t[41] ||= (e) => P.discountTerms = e,
							class: "rw-input",
							type: "text",
							readonly: F.value,
							placeholder: V(y)("rechnungswerk", "z. B. 2 % bei Zahlung bis\xA0…")
						}, null, 8, vT), [[D, P.discountTerms]])]))
					]),
					at.value ? (J(), R(V(Q), {
						key: 1,
						type: "warning",
						text: V(y)("rechnungswerk", "Das Zahlungsziel ist kürzer als die Vorabankündigungsfrist von {days} Tagen. So lässt sich die Lastschrift-Rechnung nicht festschreiben.", { days: V(u).settings?.sepaPrenoticeDays ?? 14 })
					}, null, 8, ["text"])) : K("", !0)
				])),
				n("section", eE, [n("div", tE, [n("h3", null, U(V(y)("rechnungswerk", "Schlusstext")), 1), !F.value && b.value.length > 0 ? (J(), R(V(m), {
					key: 0,
					menuName: V(y)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: N(() => [L(md, { size: 18 })]),
					default: N(() => [(J(!0), B(I, null, l(b.value, (e) => (J(), R(V(he), {
						key: e.id,
						onClick: (t) => function(e) {
							P.extraText = e.content ?? "";
						}(e)
					}, {
						default: N(() => [z(U(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : K("", !0)]), n("label", nE, [n("span", null, U(V(y)("rechnungswerk", "Schlusstext / Anmerkungen")), 1), Y(n("textarea", {
					"onUpdate:modelValue": t[44] ||= (e) => P.extraText = e,
					class: "rw-input",
					rows: "3",
					readonly: F.value,
					placeholder: V(y)("rechnungswerk", "Schlusstext – Vorgabe aus den Textbausteinen")
				}, null, 8, rE), [[D, P.extraText]])])]),
				!F.value || le.value.length > 0 ? (J(), B("section", iE, [
					n("h3", null, U(p.value ? V(y)("rechnungswerk", "Notizen / Hinweise auf dem Angebot") : V(y)("rechnungswerk", "Notizen / Hinweise auf der Rechnung")), 1),
					(J(!0), B(I, null, l(le.value, (e, t) => (J(), B("div", {
						key: t,
						class: "rw-note-row"
					}, [Y(n("input", {
						"onUpdate:modelValue": (e) => le.value[t] = e,
						class: "rw-input",
						type: "text",
						readonly: F.value,
						"aria-label": V(y)("rechnungswerk", "Notiz {index}", { index: t + 1 })
					}, null, 8, aE), [[D, le.value[t]]]), F.value ? K("", !0) : (J(), R(V(q), {
						key: 0,
						variant: "tertiary",
						"aria-label": V(y)("rechnungswerk", "Notiz entfernen"),
						onClick: (e) => function(e) {
							le.value.splice(e, 1);
						}(t)
					}, {
						icon: N(() => [L(Ty, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"]))]))), 128)),
					F.value ? K("", !0) : (J(), R(V(q), {
						key: 0,
						variant: "tertiary",
						onClick: un
					}, {
						icon: N(() => [L(dg, { size: 20 })]),
						default: N(() => [z(" " + U(V(y)("rechnungswerk", "Notiz hinzufügen")), 1)]),
						_: 1
					})),
					n("p", oE, U(p.value ? V(y)("rechnungswerk", "Erscheint als Freitext auf dem Angebot – kein strukturiertes Datenfeld.") : V(y)("rechnungswerk", "Erscheint als Freitext auf der Rechnung und in der E-Rechnung (Notiz, BT-22) – kein strukturiertes Datenfeld.")), 1)
				])) : K("", !0),
				g.value ? K("", !0) : (J(), B("section", sE, [n("h3", null, U(V(y)("rechnungswerk", "Anhänge für den Kundenversand")), 1), S.value ? (J(), R(xb, {
					key: 0,
					kind: p.value ? "quote" : "invoice",
					documentId: S.value.id
				}, null, 8, ["kind", "documentId"])) : (J(), B("p", cE, U(V(y)("rechnungswerk", "Anhänge lassen sich nach dem ersten Speichern hinzufügen.")), 1))])),
				S.value && (!g.value || C.value) ? (J(), B("section", lE, [n("h3", null, U(V(y)("rechnungswerk", "Verlauf")), 1), L(Ex, {
					documentId: g.value && C.value ? C.value.id : S.value.id,
					documentType: g.value ? "recurring" : S.value.invoiceType,
					refreshKey: se.value
				}, null, 8, [
					"documentId",
					"documentType",
					"refreshKey"
				])])) : K("", !0),
				n("div", uE, [g.value ? (J(), B(I, { key: 0 }, [F.value ? K("", !0) : (J(), R(V(q), {
					key: 0,
					disabled: k.value,
					onClick: t[45] ||= (e) => Sn()
				}, {
					default: N(() => [z(U(V(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])), C.value && nt.value ? (J(), R(V(q), {
					key: 1,
					variant: "error",
					disabled: k.value,
					onClick: Tn
				}, {
					default: N(() => [z(U(V(y)("rechnungswerk", "Löschen")), 1)]),
					_: 1
				}, 8, ["disabled"])) : K("", !0)], 64)) : F.value ? S.value ? (J(), B(I, { key: 2 }, [
					nt.value && V(dh)() && !p.value && S.value.invoiceType === "invoice" && S.value.status === "committed" ? (J(), R(V(q), {
						key: 0,
						onClick: lr
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "Als Serie anlegen")), 1)]),
						_: 1
					})) : K("", !0),
					L(V(q), { onClick: cr }, {
						icon: N(() => [L(gg, { size: 20 })]),
						default: N(() => [z(" " + U(V(y)("rechnungswerk", "PDF herunterladen")), 1)]),
						_: 1
					}),
					L(V(q), {
						variant: p.value ? "secondary" : "primary",
						disabled: fe.value,
						onClick: t[47] ||= (e) => me.value = !0
					}, {
						icon: N(() => [L(r2, { size: 20 })]),
						default: N(() => [z(" " + U(V(y)("rechnungswerk", "An Kunde senden")), 1)]),
						_: 1
					}, 8, ["variant", "disabled"]),
					gt.value ? (J(), R(V(q), {
						key: 1,
						disabled: pe.value,
						onClick: xr
					}, {
						icon: N(() => [L(c2, { size: 20 })]),
						default: N(() => [z(" " + U(V(y)("rechnungswerk", "An DATEV senden")), 1)]),
						_: 1
					}, 8, ["disabled"])) : K("", !0),
					S.value.invoiceType === "invoice" && S.value.status === "committed" ? (J(), R(V(q), {
						key: 2,
						variant: "error",
						disabled: k.value,
						onClick: er
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "Stornieren")), 1)]),
						_: 1
					}, 8, ["disabled"])) : K("", !0),
					p.value ? (J(), B(I, { key: 3 }, [
						sr.value ? (J(), R(V(q), {
							key: 0,
							disabled: k.value,
							onClick: dr
						}, {
							icon: N(() => [L(f1, { size: 20 })]),
							default: N(() => [z(" " + U(V(y)("rechnungswerk", "Annehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : K("", !0),
						sr.value ? (J(), R(V(q), {
							key: 1,
							disabled: k.value,
							onClick: fr
						}, {
							icon: N(() => [L(_1, { size: 20 })]),
							default: N(() => [z(" " + U(V(y)("rechnungswerk", "Ablehnen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : K("", !0),
						ar.value ? (J(), R(V(q), {
							key: 2,
							disabled: k.value,
							onClick: nr
						}, {
							icon: N(() => [L(C2, { size: 20 })]),
							default: N(() => [z(" " + U(V(y)("rechnungswerk", "Revidieren")), 1)]),
							_: 1
						}, 8, ["disabled"])) : K("", !0),
						or.value ? (J(), R(V(q), {
							key: 3,
							variant: "primary",
							disabled: k.value,
							onClick: tr
						}, {
							icon: N(() => [L(v2, { size: 20 })]),
							default: N(() => [z(" " + U(V(y)("rechnungswerk", "In Rechnung übernehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : K("", !0)
					], 64)) : K("", !0)
				], 64)) : K("", !0) : (J(), B(I, { key: 1 }, [
					L(V(q), {
						disabled: k.value,
						onClick: t[46] ||= (e) => Sn()
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "Speichern")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					L(V(q), {
						disabled: k.value,
						onClick: Cn
					}, {
						icon: N(() => [L(p2, { size: 20 })]),
						default: N(() => [z(" " + U(V(y)("rechnungswerk", "Vorschau")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					L(V(q), {
						variant: "primary",
						disabled: k.value,
						onClick: wn
					}, {
						icon: N(() => [L(vf, { size: 20 })]),
						default: N(() => [z(" " + U(V(y)("rechnungswerk", "Festschreiben")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					S.value ? (J(), R(V(q), {
						key: 0,
						variant: "error",
						disabled: k.value,
						onClick: Tn
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : K("", !0)
				], 64))]),
				L(f6, {
					open: M.value === "finalize",
					name: p.value ? V(y)("rechnungswerk", "Angebot festschreiben") : V(y)("rechnungswerk", "Rechnung festschreiben"),
					message: bt.value,
					confirmLabel: V(y)("rechnungswerk", "Festschreiben"),
					onClose: t[48] ||= (e) => M.value = null,
					onConfirm: ur
				}, {
					default: N(() => [yt.value ? (J(), R(V(Q), {
						key: 0,
						type: "warning",
						heading: V(y)("rechnungswerk", "Hinweis zur E-Rechnung"),
						text: V(y)("rechnungswerk", "Es ist weder eine USt-IdNr. noch eine Registernummer hinterlegt. Die Rechnung ist steuerlich in Ordnung, Prüfprogramme beim Empfänger melden aber einen Fehler und können sie zurückweisen.")
					}, null, 8, ["heading", "text"])) : K("", !0)]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(f6, {
					open: M.value === "delete",
					name: g.value ? V(y)("rechnungswerk", "Serie löschen") : p.value ? V(y)("rechnungswerk", "Angebot löschen") : V(y)("rechnungswerk", "Entwurf löschen"),
					message: g.value ? V(y)("rechnungswerk", "Nur eine Serie ohne bereits erzeugte Läufe kann gelöscht werden.") : p.value ? V(y)("rechnungswerk", "Diesen Angebots-Entwurf wirklich löschen?") : V(y)("rechnungswerk", "Diesen Entwurf wirklich löschen?"),
					confirmLabel: V(y)("rechnungswerk", "Löschen"),
					destructive: "",
					onClose: t[49] ||= (e) => M.value = null,
					onConfirm: gr
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(f6, {
					open: M.value === "cancel",
					name: V(y)("rechnungswerk", "Rechnung stornieren"),
					message: V(y)("rechnungswerk", "Es wird ein Stornobeleg erstellt und diese Rechnung als storniert markiert. Fortfahren?"),
					confirmLabel: V(y)("rechnungswerk", "Stornorechnung erstellen"),
					destructive: "",
					onClose: t[50] ||= (e) => M.value = null,
					onConfirm: br
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(E8, {
					open: M.value === "debitReturn",
					number: S.value?.number ?? null,
					sequenceType: null,
					onClose: t[51] ||= (e) => M.value = null,
					onConfirm: vr
				}, null, 8, ["open", "number"]),
				L(f6, {
					open: M.value === "convert",
					name: V(y)("rechnungswerk", "In Rechnung übernehmen"),
					message: V(y)("rechnungswerk", "Aus diesem Angebot wird ein neuer Rechnungs-Entwurf mit denselben Positionen erstellt. Das Angebot wird als „übernommen“ markiert. Fortfahren?"),
					confirmLabel: V(y)("rechnungswerk", "Rechnung erstellen"),
					onClose: t[52] ||= (e) => M.value = null,
					onConfirm: pr
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(f6, {
					open: M.value === "revise",
					name: V(y)("rechnungswerk", "Angebot revidieren"),
					message: V(y)("rechnungswerk", "Es wird eine überarbeitbare Kopie als neue Angebots-Revision erstellt. Beim Festschreiben erhält sie eine Revisionsnummer (z. B. AN-…-1) und dieses Angebot wird als „revidiert“ markiert. Fortfahren?"),
					confirmLabel: V(y)("rechnungswerk", "Revision erstellen"),
					onClose: t[53] ||= (e) => M.value = null,
					onConfirm: mr
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(f6, {
					open: M.value === "catchUp",
					name: V(y)("rechnungswerk", "Verpasste Termine nachholen"),
					message: V(y)("rechnungswerk", "Der erste Termin liegt in der Vergangenheit. Standardmäßig wird der nächste künftige Termin verwendet. Verpasste Termine für spätere Entwürfe vormerken?"),
					confirmLabel: V(y)("rechnungswerk", "Speichern"),
					onClose: rr,
					onConfirm: ir
				}, {
					default: N(() => [n("label", dE, [Y(n("input", {
						"onUpdate:modelValue": t[54] ||= (e) => oe.value = e,
						type: "checkbox",
						"data-test": "recurring-catch-up"
					}, null, 512), [[it, oe.value]]), z(" " + U(V(y)("rechnungswerk", "Verpasste Termine für spätere Entwürfe vormerken")), 1)])]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(f6, {
					open: M.value === "leave",
					name: V(y)("rechnungswerk", "Ungespeicherte Änderungen"),
					message: V(y)("rechnungswerk", "Deine Änderungen sind noch nicht gespeichert. Wenn du die Seite verlässt, gehen sie verloren."),
					cancelLabel: V(y)("rechnungswerk", "Weiter bearbeiten"),
					confirmLabel: V(y)("rechnungswerk", "Verwerfen"),
					destructive: "",
					onClose: t[55] ||= (e) => bn(!1),
					onConfirm: t[56] ||= (e) => bn(!0)
				}, null, 8, [
					"open",
					"name",
					"message",
					"cancelLabel",
					"confirmLabel"
				]),
				g.value ? K("", !0) : (J(), R(a8, {
					key: 12,
					open: me.value,
					invoice: S.value,
					defaultBody: xt.value,
					saving: fe.value,
					kind: p.value ? "quote" : "invoice",
					onClose: t[57] ||= (e) => me.value = !1,
					onSend: hr
				}, null, 8, [
					"open",
					"invoice",
					"defaultBody",
					"saving",
					"kind"
				])),
				g.value ? K("", !0) : (J(), R(V(xn), {
					key: 13,
					open: ge.value,
					name: V(y)("rechnungswerk", "Vorschau (Entwurf)"),
					size: "large",
					"onUpdate:open": W
				}, {
					default: N(() => [A.value ? (J(), B("iframe", {
						key: 0,
						src: A.value,
						class: "preview-frame",
						title: V(y)("rechnungswerk", "Vorschau (Entwurf)")
					}, null, 8, fE)) : K("", !0)]),
					_: 1
				}, 8, ["open", "name"]))
			]);
		};
	}
}), [["__scopeId", "data-v-c8b747c2"]]), mE = { class: "rw-view" }, hE = { class: "rw-view__head" }, gE = { key: 2 }, _E = { class: "rw-filterbar" }, vE = ["onClick"], yE = { class: "rw-chip__n" }, bE = { class: "rw-table-wrap" }, xE = { class: "rw-table" }, SE = { class: "num" }, CE = ["onClick"], wE = { class: "rw-status-cell" }, TE = { class: "rw-qstatus-text" }, EE = { class: "rw-nowrap" }, eD = { class: "num" }, tD = { class: "rw-col-actions" }, nD = { class: "rw-actions" }, rD = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "QuotesView",
	setup(e) {
		let t = gs(), r = m5(), i = T(""), a = [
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
			draft: Eg,
			open: m_,
			expired: w_,
			accepted: l_,
			rejected: i_,
			converted: v2,
			superseded: C2
		}, m = (e) => e ? p[e] ?? Eg : Eg, h = (e) => e ? y("rechnungswerk", h0[e] ?? e) : "";
		function g(e) {
			return e ? (e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e)).toLocaleDateString() : "—";
		}
		yr(() => {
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
		return (e, s) => (J(), B("div", mE, [
			n("div", hE, [n("h2", null, U(V(y)("rechnungswerk", "Angebote")), 1), L(V(q), {
				variant: "primary",
				onClick: _
			}, {
				icon: N(() => [L(dg, { size: 20 })]),
				default: N(() => [z(" " + U(V(y)("rechnungswerk", "Neues Angebot")), 1)]),
				_: 1
			})]),
			i.value ? (J(), R(V(Q), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : K("", !0),
			!V(r).loading && V(r).quotes.length === 0 ? (J(), R(V(ve), {
				key: 1,
				name: V(y)("rechnungswerk", "Noch keine Angebote"),
				description: V(y)("rechnungswerk", "Lege dein erstes Angebot an.")
			}, {
				icon: N(() => [L(Eu, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : V(r).quotes.length > 0 ? (J(), B("div", gE, [n("div", _E, [(J(), B(I, null, l(a, (e) => n("button", {
				key: e.key,
				class: G(["rw-chip", { "rw-chip--active": o.value === e.key }]),
				onClick: (t) => o.value = e.key
			}, [z(U(V(y)("rechnungswerk", e.label)) + " ", 1), n("span", yE, U(c.value[e.key]), 1)], 10, vE)), 64))]), n("div", bE, [n("table", xE, [n("thead", null, [n("tr", null, [
				n("th", null, U(V(y)("rechnungswerk", "Status")), 1),
				n("th", null, U(V(y)("rechnungswerk", "Nummer")), 1),
				n("th", null, U(V(y)("rechnungswerk", "Empfänger")), 1),
				n("th", null, U(V(y)("rechnungswerk", "Datum")), 1),
				n("th", null, U(V(y)("rechnungswerk", "Gültig bis")), 1),
				n("th", SE, U(V(y)("rechnungswerk", "Brutto")), 1),
				s[0] ||= n("th", { class: "rw-col-actions" }, null, -1)
			])]), n("tbody", null, [(J(!0), B(I, null, l(u.value, (e) => (J(), B("tr", {
				key: e.id,
				class: G(["rw-row-clickable", { "rw-row--overdue": e.quoteStatus === "expired" }]),
				onClick: (n) => function(e) {
					t.push({
						name: "quote-detail",
						params: { id: String(e) }
					});
				}(e.id)
			}, [
				n("td", null, [n("span", wE, [(J(), R(f(m(e.quoteStatus)), {
					size: 20,
					class: G(["rw-sicon", `rw-qsicon--${e.quoteStatus}`]),
					title: h(e.quoteStatus)
				}, null, 8, ["class", "title"])), n("span", TE, U(h(e.quoteStatus)), 1)])]),
				n("td", EE, U(e.number ?? V(y)("rechnungswerk", "(Entwurf)")), 1),
				n("td", null, U(e.recipientName ?? "—"), 1),
				n("td", null, U(g(e.issueDate ?? e.createdAt)), 1),
				n("td", null, [n("span", { class: G({ "rw-amt-overdue": e.quoteStatus === "expired" }) }, U(g(e.validUntil)), 3)]),
				n("td", eD, U(V($)(e.totalCents)), 1),
				n("td", tD, [n("div", nD, [d(e) ? (J(), R(V(q), {
					key: 0,
					variant: "tertiary",
					"aria-label": V(y)("rechnungswerk", "In Rechnung übernehmen"),
					title: V(y)("rechnungswerk", "In Rechnung übernehmen"),
					onClick: ct((t) => v(e.id), ["stop"])
				}, {
					icon: N(() => [L(v2, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])) : K("", !0), e.status === "draft" ? K("", !0) : (J(), R(V(q), {
					key: 1,
					variant: "tertiary",
					"aria-label": V(y)("rechnungswerk", "PDF herunterladen"),
					title: V(y)("rechnungswerk", "PDF herunterladen"),
					onClick: ct((t) => function(e) {
						f5(e);
					}(e.id), ["stop"])
				}, {
					icon: N(() => [L(gg, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				]))])])
			], 10, CE))), 128))])])])])) : K("", !0)
		]));
	}
}), [["__scopeId", "data-v-c26e3d67"]]), iD = {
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
}, aD = ["aria-hidden", "aria-label"], oD = [
	"fill",
	"width",
	"height"
], sD = { key: 0 }, cD = /*#__PURE__*/ X(iD, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-left-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", sD, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" }, null, -1)], 8, oD))], 16, aD);
}]]), lD = {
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
}, uD = ["aria-hidden", "aria-label"], dD = [
	"fill",
	"width",
	"height"
], fD = { key: 0 }, pD = /*#__PURE__*/ X(lD, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", fD, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" }, null, -1)], 8, dD))], 16, uD);
}]]), mD = {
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
}, hD = ["aria-hidden", "aria-label"], gD = [
	"fill",
	"width",
	"height"
], _D = { key: 0 }, vD = /*#__PURE__*/ X(mD, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-delimited-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", _D, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2M15 16L13 20H10L12 16H9V11H15V16M13 9V3.5L18.5 9H13Z" }, null, -1)], 8, gD))], 16, hD);
}]]), yD = {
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
}, bD = ["aria-hidden", "aria-label"], xD = [
	"fill",
	"width",
	"height"
], SD = { key: 0 }, CD = /*#__PURE__*/ X(yD, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-pdf-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", SD, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z" }, null, -1)], 8, xD))], 16, bD);
}]]), wD = (e) => "?" + new URLSearchParams({
	from: e.from,
	to: e.to,
	basis: e.basis
}).toString(), TD = (e) => sm("/reports" + wD(e)), ED = (e, t) => {
	let n = document.createElement("a");
	n.href = am(`/reports/${e}`) + wD(t), n.download = "", n.rel = "noopener", n.style.display = "none", document.body.appendChild(n), n.click(), n.remove();
};
// src/utils/reportPeriod.ts
function eO(e) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${String(e.getFullYear()).padStart(4, "0")}-${t}-${n}`;
}
function tO(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r, 12);
}
function nO(e, t) {
	let n = t.getFullYear(), r = t.getMonth();
	switch (e) {
		case "year": return {
			from: eO(new Date(n, 0, 1, 12)),
			to: eO(new Date(n, 11, 31, 12))
		};
		case "quarter": {
			let e = r - r % 3;
			return {
				from: eO(new Date(n, e, 1, 12)),
				to: eO(new Date(n, e + 3, 0, 12))
			};
		}
		case "month": return {
			from: eO(new Date(n, r, 1, 12)),
			to: eO(new Date(n, r + 1, 0, 12))
		};
		case "week": {
			let e = (t.getDay() + 6) % 7, i = new Date(n, r, t.getDate() - e, 12), a = new Date(i.getFullYear(), i.getMonth(), i.getDate() + 6, 12);
			return {
				from: eO(i),
				to: eO(a)
			};
		}
	}
}
function rO(e, t, n) {
	let r = tO(t.from);
	switch (e) {
		case "year": return nO(e, new Date(r.getFullYear() + n, 0, 1, 12));
		case "quarter": return nO(e, new Date(r.getFullYear(), r.getMonth() + 3 * n, 1, 12));
		case "month": return nO(e, new Date(r.getFullYear(), r.getMonth() + n, 1, 12));
		case "week": return nO(e, new Date(r.getFullYear(), r.getMonth(), r.getDate() + 7 * n, 12));
	}
}
function iO(e) {
	let t = new Date(e.getFullYear(), e.getMonth(), e.getDate() + 3 - (e.getDay() + 6) % 7, 12), n = t.getFullYear(), r = new Date(n, 0, 1, 12), i = Math.round((t.getTime() - r.getTime()) / 864e5);
	return {
		week: Math.floor(i / 7) + 1,
		year: n
	};
}
function aO(e) {
	return Math.floor(e.getMonth() / 3) + 1;
}
// src/views/ReportsView.vue?vue&type=script&setup=true&lang.ts
var oO = { class: "rw-view" }, sO = { class: "rw-view__head" }, cO = { class: "rw-toolbar" }, lO = ["aria-label"], uO = ["aria-pressed", "onClick"], dO = ["aria-label"], fO = ["aria-pressed", "onClick"], pO = {
	key: 0,
	class: "rw-toolbar__nav"
}, mO = ["aria-label"], hO = ["aria-label"], gO = {
	key: 1,
	class: "rw-toolbar__nav"
}, _O = {
	class: "rw-period",
	"aria-live": "polite"
}, vO = { class: "rw-period__label" }, yO = { class: "rw-hint" }, bO = { class: "rw-hint" }, xO = ["aria-busy"], SO = { class: "rw-kpi" }, CO = { class: "rw-kpi__lab" }, wO = { class: "rw-kpi__num" }, TO = { class: "rw-kpi" }, EO = { class: "rw-kpi__lab" }, ek = { class: "rw-kpi__num" }, tk = { class: "rw-kpi" }, nk = { class: "rw-kpi__lab" }, rk = { class: "rw-kpi__num" }, ik = { class: "rw-kpi" }, ak = { class: "rw-kpi__lab" }, ok = { class: "rw-kpi__num" }, sk = ["aria-busy"], ck = { class: "rw-section" }, lk = { class: "rw-table-wrap" }, uk = { class: "rw-table" }, dk = { class: "num" }, fk = { class: "num" }, pk = { class: "num" }, mk = { class: "num" }, hk = { class: "num" }, gk = { class: "num" }, _k = { class: "rw-report-sum" }, vk = { class: "num" }, yk = { class: "num" }, bk = { class: "num" }, xk = {
	key: 0,
	class: "rw-section"
}, Sk = { class: "rw-table-wrap" }, Ck = { class: "rw-table" }, wk = { class: "num" }, Tk = { class: "num" }, Ek = { class: "num" }, eA = { class: "num" }, tA = { class: "num" }, nA = { class: "num" }, rA = { class: "num" }, iA = { class: "num" }, aA = { class: "rw-section" }, oA = { class: "rw-table-wrap" }, sA = { class: "rw-table" }, cA = { class: "num" }, lA = { class: "num" }, uA = { class: "num" }, dA = ["onClick"], fA = {
	key: 0,
	class: "rw-pill"
}, pA = {
	key: 1,
	class: "rw-pill"
}, mA = {
	key: 0,
	class: "rw-subline"
}, hA = { class: "num" }, gA = { class: "num" }, _A = { class: "num" }, vA = /* @__PURE__ */ H({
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
		}], i = gs(), a = T0(), o = T(/* @__PURE__ */ new Date()), s = T("year"), c = T("issue"), u = T(nO("year", o.value)), d = T(u.value.from), f = T(u.value.to), p = T(null), h = T(!1), g = T(""), _ = j(() => s.value === "custom" ? !d.value || !f.value || d.value > f.value ? null : {
			from: d.value,
			to: f.value,
			basis: c.value
		} : {
			...u.value,
			basis: c.value
		}), v = j(() => s.value === "custom" && !!d.value && !!f.value && d.value > f.value), ee = j(() => _.value !== null && !!p.value && p.value.rows.length > 0);
		function b(e) {
			e === "custom" ? s.value !== "custom" && (d.value = u.value.from, f.value = u.value.to) : u.value = nO(e, o.value), s.value = e;
		}
		function x(e) {
			s.value !== "custom" && (u.value = rO(s.value, u.value, e));
		}
		let te = j(() => s.value === "custom" || u.value.from === nO(s.value, o.value).from), ne = (e) => tO(e).toLocaleDateString();
		function S(e) {
			return tO(`${e}-01`).toLocaleDateString(void 0, {
				month: "long",
				year: "numeric"
			});
		}
		let C = j(() => {
			let e = tO(u.value.from);
			switch (s.value) {
				case "year": return String(e.getFullYear());
				case "quarter": return y("rechnungswerk", "{quarter}. Quartal {year}", {
					quarter: String(aO(e)),
					year: String(e.getFullYear())
				});
				case "month": return S(u.value.from.slice(0, 7));
				case "week": {
					let { week: t, year: n } = iO(e);
					return y("rechnungswerk", "KW {week}/{year}", {
						week: String(t),
						year: String(n)
					});
				}
				default: return "";
			}
		}), re = j(() => `${ne(u.value.from)} – ${ne(u.value.to)}`), E = j(() => c.value === "payment" ? y("rechnungswerk", "Was im Zeitraum bezahlt wurde (Ist-Versteuerung, EÜR).") : y("rechnungswerk", "Was im Zeitraum in Rechnung gestellt wurde, Stornos abgezogen.")), ie = j(() => c.value === "payment" ? y("rechnungswerk", "In diesem Zeitraum ist keine Rechnung als bezahlt markiert.") : y("rechnungswerk", "In diesem Zeitraum wurde keine Rechnung festgeschrieben.")), ae = 0;
		async function O() {
			let e = _.value;
			if (e === null) return;
			let t = ++ae;
			h.value = !0, g.value = "";
			try {
				let n = await TD(e);
				t === ae && (p.value = n);
			} catch (e) {
				t === ae && (p.value = null, g.value = e.message ?? y("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				t === ae && (h.value = !1);
			}
		}
		yr(async () => {
			try {
				await a.fetch();
			} catch {}
			let e = a.settings?.today;
			e && (o.value = tO(e), s.value !== "custom" && (u.value = nO(s.value, o.value))), w(_, O), await O();
		});
		function oe(e) {
			_.value !== null && ED(e, _.value);
		}
		return (e, a) => (J(), B("div", oO, [
			n("div", sO, [n("h2", null, U(V(y)("rechnungswerk", "Auswertung")), 1), L(V(m), {
				menuName: V(y)("rechnungswerk", "Exportieren"),
				disabled: !ee.value
			}, {
				icon: N(() => [L(gg, { size: 20 })]),
				default: N(() => [L(V(he), {
					closeAfterClick: !0,
					onClick: a[0] ||= (e) => oe("csv")
				}, {
					icon: N(() => [L(vD, { size: 20 })]),
					default: N(() => [z(" " + U(V(y)("rechnungswerk", "Als CSV")), 1)]),
					_: 1
				}), L(V(he), {
					closeAfterClick: !0,
					onClick: a[1] ||= (e) => oe("pdf")
				}, {
					icon: N(() => [L(CD, { size: 20 })]),
					default: N(() => [z(" " + U(V(y)("rechnungswerk", "Als PDF")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, ["menuName", "disabled"])]),
			n("div", cO, [
				n("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": V(y)("rechnungswerk", "Zeitraum")
				}, [(J(), B(I, null, l(t, (e) => n("button", {
					key: e.key,
					type: "button",
					class: G(["rw-seg__btn", { active: s.value === e.key }]),
					"aria-pressed": s.value === e.key,
					onClick: (t) => b(e.key)
				}, U(V(y)("rechnungswerk", e.label)), 11, uO)), 64))], 8, lO),
				n("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": V(y)("rechnungswerk", "Grundlage")
				}, [(J(), B(I, null, l(r, (e) => n("button", {
					key: e.key,
					type: "button",
					class: G(["rw-seg__btn", { active: c.value === e.key }]),
					"aria-pressed": c.value === e.key,
					onClick: (t) => c.value = e.key
				}, U(V(y)("rechnungswerk", e.label)), 11, fO)), 64))], 8, dO),
				s.value === "custom" ? (J(), B("div", pO, [
					Y(n("input", {
						"onUpdate:modelValue": a[2] ||= (e) => d.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": V(y)("rechnungswerk", "Von")
					}, null, 8, mO), [[D, d.value]]),
					a[7] ||= n("span", null, "–", -1),
					Y(n("input", {
						"onUpdate:modelValue": a[3] ||= (e) => f.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": V(y)("rechnungswerk", "Bis")
					}, null, 8, hO), [[D, f.value]])
				])) : (J(), B("div", gO, [
					L(V(q), {
						variant: "tertiary",
						"aria-label": V(y)("rechnungswerk", "Vorheriger Zeitraum"),
						title: V(y)("rechnungswerk", "Vorheriger Zeitraum"),
						onClick: a[4] ||= (e) => x(-1)
					}, {
						icon: N(() => [L(cD, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					n("div", _O, [n("span", vO, U(C.value), 1), n("span", yO, U(re.value), 1)]),
					L(V(q), {
						variant: "tertiary",
						"aria-label": V(y)("rechnungswerk", "Nächster Zeitraum"),
						title: V(y)("rechnungswerk", "Nächster Zeitraum"),
						onClick: a[5] ||= (e) => x(1)
					}, {
						icon: N(() => [L(pD, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					te.value ? K("", !0) : (J(), R(V(q), {
						key: 0,
						variant: "tertiary",
						onClick: a[6] ||= (e) => b(s.value)
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "Heute")), 1)]),
						_: 1
					}))
				]))
			]),
			n("p", bO, U(E.value), 1),
			c.value === "payment" ? (J(), R(V(Q), {
				key: 0,
				type: "info",
				text: V(y)("rechnungswerk", "Hier zählen nur Rechnungen, die als bezahlt markiert sind. Ohne gepflegtes Zahldatum fehlt eine Rechnung in dieser Ansicht.")
			}, null, 8, ["text"])) : K("", !0),
			v.value ? (J(), R(V(Q), {
				key: 1,
				type: "warning",
				text: V(y)("rechnungswerk", "Der Beginn des Zeitraums liegt nach seinem Ende.")
			}, null, 8, ["text"])) : K("", !0),
			g.value ? (J(), R(V(Q), {
				key: 2,
				type: "error",
				text: g.value
			}, null, 8, ["text"])) : K("", !0),
			h.value && !p.value ? (J(), R(V(xe), {
				key: 3,
				size: 44,
				class: "rw-report-loading"
			})) : K("", !0),
			p.value ? (J(), B(I, { key: 4 }, [n("div", {
				class: G(["rw-kpis", { "rw-report--stale": h.value || v.value }]),
				"aria-busy": h.value
			}, [
				n("div", SO, [n("div", CO, U(V(y)("rechnungswerk", "Netto")), 1), n("div", wO, U(V($)(p.value.totals.netCents)), 1)]),
				n("div", TO, [n("div", EO, U(V(y)("rechnungswerk", "USt")), 1), n("div", ek, U(V($)(p.value.totals.taxCents)), 1)]),
				n("div", tk, [n("div", nk, U(V(y)("rechnungswerk", "Brutto")), 1), n("div", rk, U(V($)(p.value.totals.grossCents)), 1)]),
				n("div", ik, [n("div", ak, U(V(y)("rechnungswerk", "Belege")), 1), n("div", ok, U(p.value.totals.count), 1)])
			], 10, xO), p.value.rows.length === 0 ? (J(), R(V(ve), {
				key: 0,
				name: V(y)("rechnungswerk", "Keine Belege im Zeitraum."),
				description: ie.value
			}, {
				icon: N(() => [L(wd, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : (J(), B("div", {
				key: 1,
				class: G({ "rw-report--stale": h.value || v.value }),
				"aria-busy": h.value
			}, [
				n("section", ck, [n("h3", null, U(V(y)("rechnungswerk", "Nach Steuersatz")), 1), n("div", lk, [n("table", uk, [n("thead", null, [n("tr", null, [
					n("th", null, U(V(y)("rechnungswerk", "Steuerfall")), 1),
					n("th", dk, U(V(y)("rechnungswerk", "Netto")), 1),
					n("th", fk, U(V(y)("rechnungswerk", "USt")), 1),
					n("th", pk, U(V(y)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(J(!0), B(I, null, l(p.value.taxGroups, (e) => (J(), B("tr", { key: `${e.category}:${e.rateBp}` }, [
					n("td", null, U(e.label), 1),
					n("td", mk, U(V($)(e.netCents)), 1),
					n("td", hk, U(V($)(e.taxCents)), 1),
					n("td", gk, U(V($)(e.netCents + e.taxCents)), 1)
				]))), 128)), n("tr", _k, [
					n("td", null, U(V(y)("rechnungswerk", "Summe")), 1),
					n("td", vk, U(V($)(p.value.totals.netCents)), 1),
					n("td", yk, U(V($)(p.value.totals.taxCents)), 1),
					n("td", bk, U(V($)(p.value.totals.grossCents)), 1)
				])])])])]),
				p.value.months.length > 1 ? (J(), B("section", xk, [n("h3", null, U(V(y)("rechnungswerk", "Nach Monat")), 1), n("div", Sk, [n("table", Ck, [n("thead", null, [n("tr", null, [
					n("th", null, U(V(y)("rechnungswerk", "Monat")), 1),
					n("th", wk, U(V(y)("rechnungswerk", "Belege")), 1),
					n("th", Tk, U(V(y)("rechnungswerk", "Netto")), 1),
					n("th", Ek, U(V(y)("rechnungswerk", "USt")), 1),
					n("th", eA, U(V(y)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(J(!0), B(I, null, l(p.value.months, (e) => (J(), B("tr", { key: e.month }, [
					n("td", null, U(S(e.month)), 1),
					n("td", tA, U(e.count), 1),
					n("td", nA, U(V($)(e.netCents)), 1),
					n("td", rA, U(V($)(e.taxCents)), 1),
					n("td", iA, U(V($)(e.grossCents)), 1)
				]))), 128))])])])])) : K("", !0),
				n("section", aA, [n("h3", null, U(V(y)("rechnungswerk", "Belege")), 1), n("div", oA, [n("table", sA, [n("thead", null, [n("tr", null, [
					n("th", null, U(c.value === "payment" ? V(y)("rechnungswerk", "Zahldatum") : V(y)("rechnungswerk", "Rechnungsdatum")), 1),
					n("th", null, U(V(y)("rechnungswerk", "Nummer")), 1),
					n("th", null, U(V(y)("rechnungswerk", "Empfänger")), 1),
					n("th", cA, U(V(y)("rechnungswerk", "Netto")), 1),
					n("th", lA, U(V(y)("rechnungswerk", "USt")), 1),
					n("th", uA, U(V(y)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(J(!0), B(I, null, l(p.value.rows, (e) => (J(), B("tr", {
					key: e.id,
					class: "rw-row-clickable",
					onClick: (t) => function(e) {
						i.push({
							name: "invoice-detail",
							params: { id: String(e) }
						});
					}(e.id)
				}, [
					n("td", null, U(ne(e.date)), 1),
					n("td", null, [z(U(e.number) + " ", 1), e.invoiceType === "cancellation" ? (J(), B("span", fA, U(V(y)("rechnungswerk", "Storno")), 1)) : e.status === "cancelled" ? (J(), B("span", pA, U(V(y)("rechnungswerk", "Storniert")), 1)) : K("", !0)]),
					n("td", null, [z(U(e.recipientName ?? "—") + " ", 1), e.taxLabel ? (J(), B("div", mA, U(e.taxLabel), 1)) : K("", !0)]),
					n("td", hA, U(V($)(e.netCents)), 1),
					n("td", gA, U(V($)(e.taxCents)), 1),
					n("td", _A, U(V($)(e.grossCents)), 1)
				], 8, dA))), 128))])])])])
			], 10, sk))], 64)) : K("", !0)
		]));
	}
}), yA = { class: "product-modal" }, bA = { class: "field" }, xA = { class: "field" }, SA = { class: "field-row" }, CA = { class: "field" }, wA = ["value"], TA = { class: "field" }, EA = { class: "field" }, ej = ["value"], tj = { class: "field" }, nj = ["placeholder"], rj = { class: "hint" }, ij = { class: "actions" }, aj = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "ProductEditModal",
	props: {
		open: { type: Boolean },
		product: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = T0(), i = e, a = t, o = T(null), s = En({
			name: "",
			description: "",
			defaultUnitCode: "C62",
			defaultUnitLabel: "",
			defaultTaxRateBp: 1900
		}), c = T("0,00");
		function u() {
			tv(c.value) !== null && (c.value = iv(av(c.value)));
		}
		let d = j(() => i.product ? y("rechnungswerk", "Produkt bearbeiten") : y("rechnungswerk", "Produkt anlegen")), f = j(() => s.name.trim() !== "");
		w(() => i.open, (e) => {
			if (!e) return;
			let t = i.product;
			s.name = t?.name ?? "", s.description = t?.description ?? "", s.defaultUnitCode = t?.defaultUnitCode ?? "C62", s.defaultUnitLabel = t?.defaultUnitLabel ?? "", s.defaultTaxRateBp = t?.defaultTaxRateBp ?? 1900, c.value = iv(t?.defaultPriceE4 ?? 0), _n(() => o.value?.focus());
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
		return (t, i) => e.open ? (J(), R(V(vr), {
			key: 0,
			name: d.value,
			onKeydown: i[7] ||= E((e) => V(hm)(e, () => t.$emit("close")), ["esc"]),
			onClose: i[8] ||= (e) => t.$emit("close")
		}, {
			default: N(() => [n("div", yA, [
				n("h2", null, U(d.value), 1),
				n("label", bA, [n("span", null, U(V(y)("rechnungswerk", "Name")) + " *", 1), Y(n("input", {
					ref_key: "nameInput",
					ref: o,
					"onUpdate:modelValue": i[0] ||= (e) => s.name = e,
					class: "input",
					type: "text"
				}, null, 512), [[D, s.name]])]),
				n("label", xA, [n("span", null, U(V(y)("rechnungswerk", "Beschreibung")), 1), Y(n("textarea", {
					"onUpdate:modelValue": i[1] ||= (e) => s.description = e,
					class: "input",
					rows: "2"
				}, null, 512), [[D, s.description]])]),
				n("div", SA, [
					n("label", CA, [n("span", null, U(V(y)("rechnungswerk", "Einheit")), 1), Y(n("select", {
						"onUpdate:modelValue": i[2] ||= (e) => s.defaultUnitCode = e,
						class: "input"
					}, [(J(!0), B(I, null, l(V(s0), (e) => (J(), B("option", {
						key: e,
						value: e
					}, U(V(y)("rechnungswerk", V(c0)[e])), 9, wA))), 128))], 512), [[x, s.defaultUnitCode]])]),
					n("label", TA, [n("span", null, U(V(y)("rechnungswerk", "Standard-Preis (€)")), 1), Y(n("input", {
						"onUpdate:modelValue": i[3] ||= (e) => c.value = e,
						class: "input",
						type: "text",
						inputmode: "decimal",
						onBlur: u
					}, null, 544), [[D, c.value]])]),
					n("label", EA, [n("span", null, U(V(y)("rechnungswerk", "USt-Satz")), 1), Y(n("select", {
						"onUpdate:modelValue": i[4] ||= (e) => s.defaultTaxRateBp = e,
						class: "input"
					}, [(J(!0), B(I, null, l(V(r).rateOptions(s.defaultTaxRateBp), (e) => (J(), B("option", {
						key: e.rateBp,
						value: e.rateBp
					}, U(V(sv)(e.rateBp)), 9, ej))), 128))], 512), [[
						x,
						s.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])
				]),
				n("label", tj, [
					n("span", null, U(V(y)("rechnungswerk", "Eigene Einheit (optional)")), 1),
					Y(n("input", {
						"onUpdate:modelValue": i[5] ||= (e) => s.defaultUnitLabel = e,
						class: "input",
						type: "text",
						maxlength: "64",
						placeholder: V(y)("rechnungswerk", "z. B. Personen, Sitzung")
					}, null, 8, nj), [[D, s.defaultUnitLabel]]),
					n("span", rj, U(V(y)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF. In der E-Rechnung wird die Einheit generisch (Stück) abgebildet, damit sie gültig bleibt.")), 1)
				]),
				n("div", ij, [L(V(q), { onClick: i[6] ||= (e) => t.$emit("close") }, {
					default: N(() => [z(U(V(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(V(q), {
					variant: "primary",
					disabled: e.saving || !f.value,
					onClick: p
				}, {
					default: N(() => [z(U(V(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : K("", !0);
	}
}), [["__scopeId", "data-v-03ba6684"]]), oj = { class: "rw-view" }, sj = { class: "rw-view__head" }, cj = {
	key: 2,
	class: "rw-table-wrap"
}, lj = { class: "rw-table" }, uj = { class: "num" }, dj = { class: "num" }, fj = ["onClick"], pj = {
	key: 0,
	class: "rw-muted"
}, mj = { class: "num" }, hj = { class: "num" }, gj = { class: "rw-col-actions" }, _j = { class: "rw-actions" }, vj = /* @__PURE__ */ H({
	__name: "ProductsView",
	setup(e) {
		let t = n7(), r = T(!1), i = T(null), a = T(null), o = T(""), s = (e) => c0[e] ?? e;
		function c(e, t) {
			let n = e.message ?? t;
			o.value = n, console.error("[rechnungswerk] products:", e);
		}
		yr(() => {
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
		return (e, c) => (J(), B("div", oj, [
			n("div", sj, [n("h2", null, U(V(y)("rechnungswerk", "Produkte")), 1), L(V(q), {
				variant: "primary",
				onClick: u
			}, {
				icon: N(() => [L(dg, { size: 20 })]),
				default: N(() => [z(" " + U(V(y)("rechnungswerk", "Produkt anlegen")), 1)]),
				_: 1
			})]),
			o.value ? (J(), R(V(Q), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : K("", !0),
			!V(t).loading && V(t).products.length === 0 ? (J(), R(V(ve), {
				key: 1,
				name: V(y)("rechnungswerk", "Noch keine Produkte"),
				description: V(y)("rechnungswerk", "Pflege wiederkehrende Leistungen, um sie schnell in Rechnungen zu übernehmen.")
			}, {
				icon: N(() => [L(ld, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : V(t).products.length > 0 ? (J(), B("div", cj, [n("table", lj, [n("thead", null, [n("tr", null, [
				n("th", null, U(V(y)("rechnungswerk", "Name")), 1),
				n("th", null, U(V(y)("rechnungswerk", "Einheit")), 1),
				n("th", uj, U(V(y)("rechnungswerk", "Preis")), 1),
				n("th", dj, U(V(y)("rechnungswerk", "USt")), 1),
				c[2] ||= n("th", { class: "num" }, null, -1)
			])]), n("tbody", null, [(J(!0), B(I, null, l(V(t).products, (e) => (J(), B("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => function(e) {
					i.value = e, r.value = !0;
				}(e)
			}, [
				n("td", null, [z(U(e.name) + " ", 1), e.description ? (J(), B("div", pj, U(e.description), 1)) : K("", !0)]),
				n("td", null, U(e.defaultUnitLabel || V(y)("rechnungswerk", s(e.defaultUnitCode))), 1),
				n("td", mj, U(V(ov)(e.defaultPriceE4)), 1),
				n("td", hj, U(V(sv)(e.defaultTaxRateBp)), 1),
				n("td", gj, [n("div", _j, [L(V(q), {
					variant: "tertiary",
					"aria-label": V(y)("rechnungswerk", "Löschen"),
					title: V(y)("rechnungswerk", "Löschen"),
					onClick: ct((t) => function(e) {
						a.value = e;
					}(e), ["stop"])
				}, {
					icon: N(() => [L(Ty, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, fj))), 128))])])])) : K("", !0),
			L(aj, {
				open: r.value,
				product: i.value,
				saving: V(t).loading,
				onClose: c[0] ||= (e) => r.value = !1,
				onSave: d
			}, null, 8, [
				"open",
				"product",
				"saving"
			]),
			L(f6, {
				open: a.value !== null,
				name: V(y)("rechnungswerk", "Produkt löschen"),
				message: a.value ? V(y)("rechnungswerk", "„{name}“ wirklich löschen?", { name: a.value.name }) : "",
				confirmLabel: V(y)("rechnungswerk", "Löschen"),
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
}), yj = {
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
}, bj = ["aria-hidden", "aria-label"], xj = [
	"fill",
	"width",
	"height"
], Sj = { key: 0 }, Cj = /*#__PURE__*/ X(yj, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon star-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", Sj, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z" }, null, -1)], 8, xj))], 16, bj);
}]]), wj = { class: "snippet-modal" }, Tj = { class: "field" }, Ej = ["placeholder"], eM = { class: "field-row" }, tM = { class: "field" }, nM = ["value"], rM = { class: "field" }, iM = ["value"], aM = { class: "field" }, oM = { class: "hint" }, sM = { class: "actions" }, cM = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "TextSnippetEditModal",
	props: {
		open: { type: Boolean },
		snippet: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = ["invoice", "quote"], i = ["opening", "closing"], a = e, o = t, s = T(null), c = En({
			label: "",
			docType: "invoice",
			slot: "opening",
			content: "",
			isDefault: !1
		}), u = j(() => a.snippet ? y("rechnungswerk", "Textbaustein bearbeiten") : y("rechnungswerk", "Textbaustein anlegen")), d = j(() => c.label.trim() !== "");
		w(() => a.open, (e) => {
			if (!e) return;
			let t = a.snippet;
			c.label = t?.label ?? "", c.docType = t?.docType ?? "invoice", c.slot = t?.slot ?? "opening", c.content = t?.content ?? "", c.isDefault = t?.isDefault ?? !1, _n(() => s.value?.focus());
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
		return (t, a) => e.open ? (J(), R(V(vr), {
			key: 0,
			name: u.value,
			onKeydown: a[6] ||= E((e) => V(hm)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[7] ||= (e) => t.$emit("close")
		}, {
			default: N(() => [n("div", wj, [
				n("h2", null, U(u.value), 1),
				n("label", Tj, [n("span", null, U(V(y)("rechnungswerk", "Name")) + " *", 1), Y(n("input", {
					ref_key: "nameInput",
					ref: s,
					"onUpdate:modelValue": a[0] ||= (e) => c.label = e,
					class: "input",
					type: "text",
					placeholder: V(y)("rechnungswerk", "z. B. Neukunde, Mahnfreundlich")
				}, null, 8, Ej), [[D, c.label]])]),
				n("div", eM, [n("label", tM, [n("span", null, U(V(y)("rechnungswerk", "Dokument")), 1), Y(n("select", {
					"onUpdate:modelValue": a[1] ||= (e) => c.docType = e,
					class: "input"
				}, [(J(), B(I, null, l(r, (e) => n("option", {
					key: e,
					value: e
				}, U(V(y)("rechnungswerk", V(d0)[e])), 9, nM)), 64))], 512), [[x, c.docType]])]), n("label", rM, [n("span", null, U(V(y)("rechnungswerk", "Textbereich")), 1), Y(n("select", {
					"onUpdate:modelValue": a[2] ||= (e) => c.slot = e,
					class: "input"
				}, [(J(), B(I, null, l(i, (e) => n("option", {
					key: e,
					value: e
				}, U(V(y)("rechnungswerk", V(f0)[e])), 9, iM)), 64))], 512), [[x, c.slot]])])]),
				n("label", aM, [n("span", null, U(V(y)("rechnungswerk", "Text")), 1), Y(n("textarea", {
					"onUpdate:modelValue": a[3] ||= (e) => c.content = e,
					class: "input",
					rows: "6"
				}, null, 512), [[D, c.content]])]),
				L(V(tr), {
					modelValue: c.isDefault,
					"onUpdate:modelValue": a[4] ||= (e) => c.isDefault = e
				}, {
					default: N(() => [z(U(V(y)("rechnungswerk", "Als Standard für neue Dokumente verwenden")), 1)]),
					_: 1
				}, 8, ["modelValue"]),
				n("p", oM, U(V(y)("rechnungswerk", "Der Standard-Baustein füllt neue Dokumente dieses Typs automatisch vor. Je Dokument und Textbereich gibt es genau einen Standard.")), 1),
				n("div", sM, [L(V(q), { onClick: a[5] ||= (e) => t.$emit("close") }, {
					default: N(() => [z(U(V(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(V(q), {
					variant: "primary",
					disabled: e.saving || !d.value,
					onClick: f
				}, {
					default: N(() => [z(U(V(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : K("", !0);
	}
}), [["__scopeId", "data-v-b60fbea6"]]), lM = { class: "rw-view" }, uM = { class: "rw-view__head" }, dM = { class: "rw-muted rw-intro" }, fM = {
	key: 2,
	class: "rw-snippet-groups"
}, pM = { class: "rw-snippet-group__head" }, mM = { class: "rw-table-wrap" }, hM = { class: "rw-table" }, gM = ["onClick"], _M = {
	key: 0,
	class: "rw-muted rw-snippet-content"
}, vM = { class: "rw-snippet-actions" }, yM = { class: "rw-actions" }, bM = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "TextSnippetsView",
	setup(e) {
		let t = c7(), r = ["invoice", "quote"], i = ["opening", "closing"], a = j(() => {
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
		yr(() => {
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
		return (e, r) => (J(), B("div", lM, [
			n("div", uM, [n("h2", null, U(V(y)("rechnungswerk", "Textbausteine")), 1), L(V(q), {
				variant: "primary",
				onClick: f
			}, {
				icon: N(() => [L(dg, { size: 20 })]),
				default: N(() => [z(" " + U(V(y)("rechnungswerk", "Textbaustein anlegen")), 1)]),
				_: 1
			})]),
			n("p", dM, U(V(y)("rechnungswerk", "Pflege wiederverwendbare Anrede-/Einleitungs- und Schlusstexte – getrennt für Rechnungen und Angebote. Beim Anlegen eines Dokuments füllt der jeweilige Standard-Baustein die Texte vor; weitere Bausteine lassen sich im Editor per Klick einfügen.")), 1),
			u.value ? (J(), R(V(Q), {
				key: 0,
				type: "error",
				text: u.value
			}, null, 8, ["text"])) : K("", !0),
			!V(t).loading && V(t).snippets.length === 0 ? (J(), R(V(ve), {
				key: 1,
				name: V(y)("rechnungswerk", "Noch keine Textbausteine"),
				description: V(y)("rechnungswerk", "Lege wiederkehrende Einleitungs- und Schlusstexte an, um sie schnell in Dokumente zu übernehmen.")
			}, {
				icon: N(() => [L(md, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : V(t).snippets.length > 0 ? (J(), B("div", fM, [(J(!0), B(I, null, l(a.value, (e) => (J(), B("section", {
				key: e.key,
				class: "rw-snippet-group"
			}, [n("h3", pM, [
				z(U(V(y)("rechnungswerk", V(d0)[e.docType])) + " ", 1),
				r[2] ||= n("span", { class: "rw-snippet-group__sep" }, "–", -1),
				z(" " + U(V(y)("rechnungswerk", V(f0)[e.slot])), 1)
			]), n("div", mM, [n("table", hM, [n("tbody", null, [(J(!0), B(I, null, l(e.items, (e) => (J(), B("tr", {
				key: e.id,
				class: "rw-row-clickable rw-snippet-row",
				onClick: (t) => function(e) {
					s.value = e, o.value = !0;
				}(e)
			}, [n("td", null, [n("strong", null, U(e.label), 1), e.content ? (J(), B("div", _M, U(e.content), 1)) : K("", !0)]), n("td", vM, [n("div", yM, [L(V(q), {
				variant: "tertiary",
				"aria-label": e.isDefault ? V(y)("rechnungswerk", "Standard-Vorlage") : V(y)("rechnungswerk", "Als Standard festlegen"),
				title: e.isDefault ? V(y)("rechnungswerk", "Standard-Vorlage") : V(y)("rechnungswerk", "Als Standard festlegen"),
				onClick: ct((t) => p(e), ["stop"])
			}, {
				icon: N(() => [e.isDefault ? (J(), R(Ep, {
					key: 0,
					size: 20,
					class: "rw-star rw-star--active"
				})) : (J(), R(Cj, {
					key: 1,
					size: 20,
					class: "rw-star"
				}))]),
				_: 2
			}, 1032, [
				"aria-label",
				"title",
				"onClick"
			]), L(V(q), {
				variant: "tertiary",
				"aria-label": V(y)("rechnungswerk", "Löschen"),
				title: V(y)("rechnungswerk", "Löschen"),
				onClick: ct((t) => function(e) {
					c.value = e;
				}(e), ["stop"])
			}, {
				icon: N(() => [L(Ty, { size: 20 })]),
				_: 1
			}, 8, [
				"aria-label",
				"title",
				"onClick"
			])])])], 8, gM))), 128))])])])]))), 128))])) : K("", !0),
			L(cM, {
				open: o.value,
				snippet: s.value,
				saving: V(t).loading,
				onClose: r[0] ||= (e) => o.value = !1,
				onSave: m
			}, null, 8, [
				"open",
				"snippet",
				"saving"
			]),
			L(f6, {
				open: c.value !== null,
				name: V(y)("rechnungswerk", "Textbaustein löschen"),
				message: c.value ? V(y)("rechnungswerk", "„{name}“ wirklich löschen?", { name: c.value.label }) : "",
				confirmLabel: V(y)("rechnungswerk", "Löschen"),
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
}), [["__scopeId", "data-v-c438c8e2"]]), xM = {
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
}, SM = ["aria-hidden", "aria-label"], CM = [
	"fill",
	"width",
	"height"
], wM = { key: 0 }, TM = /*#__PURE__*/ X(xM, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon account-arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", wM, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14" }, null, -1)], 8, CM))], 16, SM);
}]]), EM = { class: "rw-mandates" }, eN = {
	key: 1,
	class: "rw-mandates__wrap"
}, tN = { class: "rw-mandates__table" }, nN = { class: "rw-mandates__muted" }, rN = { class: "rw-mandates__iban" }, iN = {
	key: 2,
	class: "rw-mandates__muted"
}, aN = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "CustomerMandates",
	props: { customerId: {} },
	setup(e) {
		let t = e, r = T([]), i = T(!1), a = T(!1), o = T(""), s = T(null);
		async function c() {
			try {
				r.value = await o8(t.customerId), o.value = "";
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
					await c8(e.id), await c();
				} catch (e) {
					o.value = e.message ?? y("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					a.value = !1;
				}
			}
		}
		return w(() => t.customerId, c), yr(c), (e, t) => (J(), B("div", EM, [
			o.value ? (J(), R(V(Q), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : K("", !0),
			r.value.length > 0 ? (J(), B("div", eN, [n("table", tN, [n("thead", null, [n("tr", null, [
				n("th", null, U(V(y)("rechnungswerk", "Referenz")), 1),
				n("th", null, U(V(y)("rechnungswerk", "Art")), 1),
				n("th", null, U(V(y)("rechnungswerk", "Konto")), 1),
				n("th", null, U(V(y)("rechnungswerk", "Unterschrift")), 1),
				n("th", null, U(V(y)("rechnungswerk", "Status")), 1)
			])]), n("tbody", null, [(J(!0), B(I, null, l(r.value, (e) => {
				var t;
				return J(), B("tr", {
					key: e.id,
					class: G({ "rw-mandates__row--inactive": e.status !== "active" })
				}, [
					n("td", null, U(e.reference), 1),
					n("td", null, [z(U(e.scheme === "B2B" ? y("rechnungswerk", "Firmenlastschrift") : y("rechnungswerk", "Basislastschrift")) + " ", 1), n("div", nN, U(e.recurring ? V(y)("rechnungswerk", "wiederkehrend") : V(y)("rechnungswerk", "einmalig")), 1)]),
					n("td", null, [z(U(e.accountHolder) + " ", 1), n("div", rN, U(e.ibanMasked), 1)]),
					n("td", null, U(function(e) {
						let [t, n, r] = e.split("-").map(Number);
						return new Date(t, n - 1, r).toLocaleDateString();
					}(e.signedAt)), 1),
					n("td", null, [z(U((t = e.status) === "revoked" ? y("rechnungswerk", "Widerrufen") : t === "expired" ? y("rechnungswerk", "Abgelaufen") : t === "completed" ? y("rechnungswerk", "Beendet") : y("rechnungswerk", "Aktiv")) + " ", 1), e.status !== "revoked" && e.status !== "completed" ? (J(), R(V(q), {
						key: 0,
						variant: "tertiary",
						disabled: a.value,
						onClick: (t) => s.value = e
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "Widerrufen")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : K("", !0)])
				], 2);
			}), 128))])])])) : i.value ? (J(), B("p", iN, U(V(y)("rechnungswerk", "Für diesen Kunden sind keine SEPA-Mandate hinterlegt.")), 1)) : K("", !0),
			L(f6, {
				open: s.value !== null,
				name: V(y)("rechnungswerk", "Mandat widerrufen"),
				message: s.value ? V(y)("rechnungswerk", "Mandat {reference} widerrufen? Danach wird darüber nichts mehr eingezogen. Ein Widerruf lässt sich nicht rückgängig machen.", { reference: s.value.reference }) : "",
				confirmLabel: V(y)("rechnungswerk", "Widerrufen"),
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
}), [["__scopeId", "data-v-4c6d9efd"]]), oN = { class: "customer-modal" }, sN = { class: "form-section" }, cN = { class: "row" }, lN = { class: "field" }, uN = { class: "field" }, dN = { class: "row" }, fN = { class: "field" }, pN = { class: "field" }, mN = { class: "hint" }, hN = { class: "form-section" }, gN = { class: "field" }, _N = ["placeholder"], vN = { class: "hint" }, yN = { class: "field" }, bN = { class: "row" }, xN = { class: "field" }, SN = { class: "field" }, CN = { class: "row" }, wN = { class: "field" }, TN = { class: "form-section" }, EN = { class: "row" }, eP = { class: "field" }, tP = { class: "field" }, nP = { class: "field" }, rP = { class: "form-section" }, iP = { class: "field" }, aP = { class: "row" }, oP = { class: "field" }, sP = { class: "field" }, cP = { class: "field" }, lP = {
	key: 0,
	class: "form-section"
}, uP = { class: "hint" }, dP = { class: "form-section" }, fP = { class: "row" }, pP = { class: "field" }, mP = { class: "field" }, hP = { value: "" }, gP = ["value"], _P = { class: "field" }, vP = { class: "actions" }, yP = /*#__PURE__*/ X(/* @__PURE__ */ H({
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
		let r = T0(), i = lh(), a = e, o = t, s = T(null), c = () => ({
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
		}), u = En(c()), d = T(""), f = T(""), p = j(() => a.customer ? y("rechnungswerk", "Kunde bearbeiten") : y("rechnungswerk", "Kunde anlegen")), m = j(() => {
			let e = u.customerNumber.trim().toLowerCase();
			return e !== "" && (a.takenNumbers ?? []).includes(e);
		}), h = j(() => u.customerNumber.trim() !== "" && u.name.trim() !== "" && !m.value);
		w(() => a.open, (e) => {
			if (!e) return;
			let t = a.customer;
			Object.assign(u, c()), t ? (u.customerNumber = t.customerNumber ?? "", u.name = t.name ?? "", u.vatId = t.vatId ?? "", u.supplierNumber = t.supplierNumber ?? "", u.addressAddition = t.addressAddition ?? "", u.address = t.address ?? "", u.postalCode = t.postalCode ?? "", u.city = t.city ?? "", u.country = t.country ?? "DE", u.contactPerson = t.contactPerson ?? "", u.phone = t.phone ?? "", u.email = t.email ?? "", u.bankAccountHolder = t.bankAccountHolder ?? "", u.iban = t.iban ?? "", u.bic = t.bic ?? "", u.bankName = t.bankName ?? "", u.note = t.note ?? "", d.value = t.defaultPaymentTermDays == null ? "" : String(t.defaultPaymentTermDays), f.value = t.defaultTaxRateBp == null ? "" : String(t.defaultTaxRateBp)) : a.prefill && Object.assign(u, {
				...c(),
				...g(a.prefill)
			}), _n(() => s.value?.focus());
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
		return (t, a) => e.open ? (J(), R(V(vr), {
			key: 0,
			name: p.value,
			onKeydown: a[20] ||= E((e) => V(hm)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[21] ||= (e) => t.$emit("close")
		}, {
			default: N(() => [n("div", oN, [
				n("h2", null, U(p.value), 1),
				n("div", sN, [
					n("h3", null, U(V(y)("rechnungswerk", "Stammdaten")), 1),
					n("div", cN, [n("label", lN, [n("span", null, U(V(y)("rechnungswerk", "Kundennr.")) + " *", 1), Y(n("input", {
						ref_key: "numberInput",
						ref: s,
						"onUpdate:modelValue": a[0] ||= (e) => u.customerNumber = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.customerNumber]])]), n("label", uN, [n("span", null, U(V(y)("rechnungswerk", "Name / Firma")) + " *", 1), Y(n("input", {
						"onUpdate:modelValue": a[1] ||= (e) => u.name = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.name]])])]),
					m.value ? (J(), R(V(Q), {
						key: 0,
						type: "error",
						text: V(y)("rechnungswerk", "Die Kundennummer {number} ist bereits vergeben. Bitte eine andere wählen.", { number: u.customerNumber.trim() })
					}, null, 8, ["text"])) : K("", !0),
					n("div", dN, [n("label", fN, [n("span", null, U(V(y)("rechnungswerk", "USt-IdNr.")), 1), Y(n("input", {
						"onUpdate:modelValue": a[2] ||= (e) => u.vatId = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.vatId]])]), n("label", pN, [
						n("span", null, U(V(y)("rechnungswerk", "Lieferantennummer")), 1),
						Y(n("input", {
							"onUpdate:modelValue": a[3] ||= (e) => u.supplierNumber = e,
							class: "input",
							type: "text"
						}, null, 512), [[D, u.supplierNumber]]),
						n("span", mN, U(V(y)("rechnungswerk", "Die Nummer, unter der dieser Kunde uns als Lieferanten führt. Erscheint auf Rechnung und Angebot und in der E-Rechnung.")), 1)
					])])
				]),
				n("div", hN, [
					n("h3", null, U(V(y)("rechnungswerk", "Anschrift")), 1),
					n("label", gN, [
						n("span", null, U(V(y)("rechnungswerk", "Adresszusatz")), 1),
						Y(n("input", {
							"onUpdate:modelValue": a[4] ||= (e) => u.addressAddition = e,
							class: "input",
							type: "text",
							placeholder: V(y)("rechnungswerk", "z. Hd. Frau Meyer, Gebäude B, c/o\xA0…")
						}, null, 8, _N), [[D, u.addressAddition]]),
						n("span", vN, U(V(y)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					]),
					n("label", yN, [n("span", null, U(V(y)("rechnungswerk", "Straße & Hausnummer")), 1), Y(n("input", {
						"onUpdate:modelValue": a[5] ||= (e) => u.address = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.address]])]),
					n("div", bN, [n("label", xN, [n("span", null, U(V(y)("rechnungswerk", "PLZ")), 1), Y(n("input", {
						"onUpdate:modelValue": a[6] ||= (e) => u.postalCode = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.postalCode]])]), n("label", SN, [n("span", null, U(V(y)("rechnungswerk", "Ort")), 1), Y(n("input", {
						"onUpdate:modelValue": a[7] ||= (e) => u.city = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.city]])])]),
					n("div", CN, [n("label", wN, [n("span", null, U(V(y)("rechnungswerk", "Land")), 1), L(u4, {
						modelValue: u.country,
						"onUpdate:modelValue": a[8] ||= (e) => u.country = e,
						selectClass: "input"
					}, null, 8, ["modelValue"])])])
				]),
				n("div", TN, [
					n("h3", null, U(V(y)("rechnungswerk", "Ansprechpartner & Kontakt")), 1),
					n("div", EN, [n("label", eP, [n("span", null, U(V(y)("rechnungswerk", "Ansprechpartner")), 1), Y(n("input", {
						"onUpdate:modelValue": a[9] ||= (e) => u.contactPerson = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.contactPerson]])]), n("label", tP, [n("span", null, U(V(y)("rechnungswerk", "Telefon")), 1), Y(n("input", {
						"onUpdate:modelValue": a[10] ||= (e) => u.phone = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.phone]])])]),
					n("label", nP, [n("span", null, U(V(y)("rechnungswerk", "E-Mail (für Rechnungsversand)")), 1), Y(n("input", {
						"onUpdate:modelValue": a[11] ||= (e) => u.email = e,
						class: "input",
						type: "email"
					}, null, 512), [[D, u.email]])])
				]),
				n("div", rP, [
					n("h3", null, U(V(y)("rechnungswerk", "Bankverbindung")), 1),
					n("label", iP, [n("span", null, U(V(y)("rechnungswerk", "Kontoinhaber")), 1), Y(n("input", {
						"onUpdate:modelValue": a[12] ||= (e) => u.bankAccountHolder = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.bankAccountHolder]])]),
					n("div", aP, [n("label", oP, [n("span", null, U(V(y)("rechnungswerk", "IBAN")), 1), Y(n("input", {
						"onUpdate:modelValue": a[13] ||= (e) => u.iban = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.iban]])]), n("label", sP, [n("span", null, U(V(y)("rechnungswerk", "BIC")), 1), Y(n("input", {
						"onUpdate:modelValue": a[14] ||= (e) => u.bic = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.bic]])])]),
					n("label", cP, [n("span", null, U(V(y)("rechnungswerk", "Bank")), 1), Y(n("input", {
						"onUpdate:modelValue": a[15] ||= (e) => u.bankName = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.bankName]])])
				]),
				e.customer && V(i) ? (J(), B("div", lP, [
					n("h3", null, U(V(y)("rechnungswerk", "SEPA-Mandate")), 1),
					n("p", uP, U(V(y)("rechnungswerk", "Mandate kommen über die Schnittstelle herein. Hier lassen sie sich ansehen und widerrufen.")), 1),
					L(aN, { customerId: e.customer.id }, null, 8, ["customerId"])
				])) : K("", !0),
				n("div", dP, [
					n("h3", null, U(V(y)("rechnungswerk", "Vorgaben für neue Rechnungen")), 1),
					n("div", fP, [n("label", pP, [n("span", null, U(V(y)("rechnungswerk", "Zahlungsziel (Tage)")), 1), Y(n("input", {
						"onUpdate:modelValue": a[16] ||= (e) => d.value = e,
						class: "input",
						type: "number",
						min: "0",
						inputmode: "numeric"
					}, null, 512), [[D, d.value]])]), n("label", mP, [n("span", null, U(V(y)("rechnungswerk", "Standard-Steuersatz")), 1), Y(n("select", {
						"onUpdate:modelValue": a[17] ||= (e) => f.value = e,
						class: "input"
					}, [n("option", hP, U(V(y)("rechnungswerk", "— keine Vorgabe —")), 1), (J(!0), B(I, null, l(V(r).rateOptions(f.value === "" ? null : Number(f.value)), (e) => (J(), B("option", {
						key: e.rateBp,
						value: String(e.rateBp)
					}, U(V(sv)(e.rateBp)), 9, gP))), 128))], 512), [[x, f.value]])])]),
					n("label", _P, [n("span", null, U(V(y)("rechnungswerk", "Notiz (intern, nicht auf der Rechnung)")), 1), Y(n("textarea", {
						"onUpdate:modelValue": a[18] ||= (e) => u.note = e,
						class: "input",
						rows: "2"
					}, null, 512), [[D, u.note]])])
				]),
				n("div", vP, [L(V(q), { onClick: a[19] ||= (e) => t.$emit("close") }, {
					default: N(() => [z(U(V(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(V(q), {
					variant: "primary",
					disabled: e.saving || !h.value,
					onClick: v
				}, {
					default: N(() => [z(U(V(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : K("", !0);
	}
}), [["__scopeId", "data-v-51384b8f"]]), bP = { class: "rw-view" }, xP = { class: "rw-view__head" }, SP = { class: "rw-view__actions" }, CP = {
	key: 2,
	class: "rw-table-wrap"
}, wP = { class: "rw-table" }, TP = ["onClick"], EP = { class: "rw-muted" }, eF = {
	key: 0,
	class: "rw-muted"
}, tF = { class: "rw-col-actions" }, nF = { class: "rw-actions" }, rF = { class: "rw-import" }, iF = { class: "rw-muted" }, aF = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "CustomersView",
	setup(e) {
		let t = h4(), r = T(!1), i = T(null), a = T(null), o = T(null), s = T(!1), c = T(""), u = T(""), d = T(!1), f = j(() => t.customers.filter((e) => e.id !== i.value?.id).map((e) => e.customerNumber.trim().toLowerCase()));
		function p(e, t) {
			u.value = e.message ?? t, console.error("[rechnungswerk] customers:", e);
		}
		yr(() => {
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
		return (e, p) => (J(), B("div", bP, [
			n("div", xP, [n("h2", null, U(V(y)("rechnungswerk", "Kunden")), 1), n("div", SP, [L(V(q), { onClick: h }, {
				icon: N(() => [L(TM, { size: 20 })]),
				default: N(() => [z(" " + U(V(y)("rechnungswerk", "Aus Kontakten importieren")), 1)]),
				_: 1
			}), L(V(q), {
				variant: "primary",
				onClick: m
			}, {
				icon: N(() => [L(dg, { size: 20 })]),
				default: N(() => [z(" " + U(V(y)("rechnungswerk", "Neuer Kunde")), 1)]),
				_: 1
			})])]),
			u.value ? (J(), R(V(Q), {
				key: 0,
				type: "error",
				text: u.value
			}, null, 8, ["text"])) : K("", !0),
			!V(t).loading && V(t).customers.length === 0 ? (J(), R(V(ve), {
				key: 1,
				name: V(y)("rechnungswerk", "Noch keine Kunden"),
				description: V(y)("rechnungswerk", "Lege Kunden an oder übernimm sie aus deinen Nextcloud-Kontakten, um sie schnell in Rechnungen auszuwählen.")
			}, {
				icon: N(() => [L(id, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : V(t).customers.length > 0 ? (J(), B("div", CP, [n("table", wP, [n("thead", null, [n("tr", null, [
				n("th", null, U(V(y)("rechnungswerk", "Kundennr.")), 1),
				n("th", null, U(V(y)("rechnungswerk", "Kunde")), 1),
				n("th", null, U(V(y)("rechnungswerk", "Ort")), 1),
				p[5] ||= n("th", { class: "num" }, null, -1)
			])]), n("tbody", null, [(J(!0), B(I, null, l(V(t).customers, (e) => (J(), B("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => function(e) {
					i.value = e, a.value = null, r.value = !0;
				}(e)
			}, [
				n("td", EP, U(e.customerNumber), 1),
				n("td", null, [z(U(e.name) + " ", 1), e.contactPerson || e.vatId ? (J(), B("div", eF, U([e.contactPerson, e.vatId].filter(Boolean).join(" · ")), 1)) : K("", !0)]),
				n("td", null, U([e.postalCode, e.city].filter(Boolean).join(" ")), 1),
				n("td", tF, [n("div", nF, [L(V(q), {
					variant: "tertiary",
					"aria-label": V(y)("rechnungswerk", "Löschen"),
					title: V(y)("rechnungswerk", "Löschen"),
					onClick: ct((t) => function(e) {
						o.value = e;
					}(e), ["stop"])
				}, {
					icon: N(() => [L(Ty, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, TP))), 128))])])])) : K("", !0),
			L(yP, {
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
			s.value ? (J(), R(V(vr), {
				key: 3,
				name: V(y)("rechnungswerk", "Aus Nextcloud-Kontakten übernehmen"),
				onKeydown: p[2] ||= E((e) => V(hm)(e, () => s.value = !1), ["esc"]),
				onClose: p[3] ||= (e) => s.value = !1
			}, {
				default: N(() => [n("div", rF, [n("p", iF, U(V(y)("rechnungswerk", "Einmaliger Import als Kopie – danach ist der Kunde unabhängig in RechnungsWerk. Kein automatischer Abgleich.")), 1), L(i4, {
					modelValue: c.value,
					"onUpdate:modelValue": p[1] ||= (e) => c.value = e,
					onSelect: g
				}, null, 8, ["modelValue"])])]),
				_: 1
			}, 8, ["name"])) : K("", !0),
			L(f6, {
				open: o.value !== null,
				name: V(y)("rechnungswerk", "Kunde löschen"),
				message: o.value ? V(y)("rechnungswerk", "„{name}“ wirklich löschen?", { name: o.value.name }) : "",
				confirmLabel: V(y)("rechnungswerk", "Löschen"),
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
}), [["__scopeId", "data-v-1eff74a5"]]), oF = {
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
}, sF = ["aria-hidden", "aria-label"], cF = [
	"fill",
	"width",
	"height"
], lF = { key: 0 }, uF = /*#__PURE__*/ X(oF, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon content-save-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", lF, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z" }, null, -1)], 8, cF))], 16, sF);
}]]), dF = {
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
}, fF = ["aria-hidden", "aria-label"], pF = [
	"fill",
	"width",
	"height"
], mF = { key: 0 }, hF = /*#__PURE__*/ X(dF, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", mF, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" }, null, -1)], 8, pF))], 16, fF);
}]]), gF = {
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
}, _F = ["aria-hidden", "aria-label"], vF = [
	"fill",
	"width",
	"height"
], yF = { key: 0 }, bF = /*#__PURE__*/ X(gF, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon card-account-details-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", yF, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M2,3H22C23.05,3 24,3.95 24,5V19C24,20.05 23.05,21 22,21H2C0.95,21 0,20.05 0,19V5C0,3.95 0.95,3 2,3M14,6V7H22V6H14M14,8V9H21.5L22,9V8H14M14,10V11H21V10H14M8,13.91C6,13.91 2,15 2,17V18H14V17C14,15 10,13.91 8,13.91M8,6A3,3 0 0,0 5,9A3,3 0 0,0 8,12A3,3 0 0,0 11,9A3,3 0 0,0 8,6Z" }, null, -1)], 8, vF))], 16, _F);
}]]), xF = {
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
}, SF = ["aria-hidden", "aria-label"], CF = [
	"fill",
	"width",
	"height"
], wF = { key: 0 }, TF = /*#__PURE__*/ X(xF, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon robot-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", wF, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M17.5 15.5C17.5 16.61 16.61 17.5 15.5 17.5S13.5 16.61 13.5 15.5 14.4 13.5 15.5 13.5 17.5 14.4 17.5 15.5M8.5 13.5C7.4 13.5 6.5 14.4 6.5 15.5S7.4 17.5 8.5 17.5 10.5 16.61 10.5 15.5 9.61 13.5 8.5 13.5M23 15V18C23 18.55 22.55 19 22 19H21V20C21 21.11 20.11 22 19 22H5C3.9 22 3 21.11 3 20V19H2C1.45 19 1 18.55 1 18V15C1 14.45 1.45 14 2 14H3C3 10.13 6.13 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2S14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C17.87 7 21 10.13 21 14H22C22.55 14 23 14.45 23 15M21 16H19V14C19 11.24 16.76 9 14 9H10C7.24 9 5 11.24 5 14V16H3V17H5V20H19V17H21V16Z" }, null, -1)], 8, CF))], 16, SF);
}]]), EF = ["aria-label"], eI = { class: "rw-subnav__group" }, tI = ["aria-current", "onClick"], nI = /* @__PURE__ */ H({
	__name: "RwSettingsNav",
	props: {
		groups: {},
		modelValue: {},
		ariaLabel: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let r = t;
		return (t, i) => (J(), B("nav", {
			class: "rw-subnav",
			"aria-label": e.ariaLabel || V(y)("rechnungswerk", "Bereiche")
		}, [(J(!0), B(I, null, l(e.groups, (t) => (J(), B(I, { key: t.label }, [n("div", eI, U(t.label), 1), (J(!0), B(I, null, l(t.items, (t) => (J(), B("button", {
			key: t.key,
			type: "button",
			class: G(["rw-subnav__item", { "rw-subnav__item--active": e.modelValue === t.key }]),
			"aria-current": e.modelValue === t.key ? "page" : void 0,
			onClick: (e) => r("update:modelValue", t.key)
		}, [(J(), R(f(t.icon), { size: 18 })), z(" " + U(t.label), 1)], 10, tI))), 128))], 64))), 128))], 8, EF));
	}
}), rI = class extends Error {
	constructor() {
		super(y("rechnungswerk", "Die Passwortbestätigung wurde abgebrochen.")), this.name = "PasswordConfirmationCancelled";
	}
};
async function iI() {
	let e = globalThis.OC?.PasswordConfirmation;
	e?.requirePasswordConfirmation !== void 0 && await new Promise((t, n) => {
		e.requirePasswordConfirmation(t, {}, () => n(new rI()));
	});
}
// src/api/mcpKeys.ts
var aI = se("/apps/rechnungswerk/api/v1/mcp/keys"), oI = {
	async list() {
		return (await dr.get(aI)).data;
	},
	async create(e, t) {
		return await iI(), (await dr.post(aI, {
			name: e,
			readOnly: t
		})).data;
	},
	async revoke(e) {
		await dr.delete(`${aI}/${e}`);
	}
};
// src/utils/mcpUi.ts
async function sI(e) {
	try {
		await navigator.clipboard.writeText(e), an(y("rechnungswerk", "In die Zwischenablage kopiert"));
	} catch {
		gn(y("rechnungswerk", "Kopieren nicht möglich, bitte manuell markieren"));
	}
}
function cI(e) {
	return e == null ? "" : (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString(k(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
	});
}
// src/components/McpKeysSettings.vue?vue&type=script&setup=true&lang.ts
var lI = { class: "mcp-keys" }, uI = { class: "mcp-keys__hint" }, dI = { class: "mcp-keys__block" }, fI = {
	class: "mcp-keys__label",
	for: "mcp-keys-url"
}, pI = { class: "mcp-keys__row" }, mI = { class: "mcp-keys__subheading" }, hI = { class: "mcp-keys__row" }, gI = { class: "mcp-keys__block" }, _I = {
	class: "mcp-keys__label",
	for: "mcp-keys-name"
}, vI = { class: "mcp-keys__hint" }, yI = { class: "mcp-keys__subheading" }, bI = {
	key: 4,
	class: "mcp-keys__hint"
}, xI = {
	key: 5,
	class: "mcp-keys__scroll"
}, SI = { class: "mcp-keys__table" }, CI = { scope: "col" }, wI = { scope: "col" }, TI = { scope: "col" }, EI = { scope: "col" }, eL = { class: "hidden-visually" }, tL = { scope: "row" }, nL = { class: "mcp-keys__sub" }, rL = { class: "mcp-keys__sub" }, iL = {
	key: 0,
	class: "mcp-keys__expired"
}, aL = { class: "mcp-keys__hint" }, oL = { class: "mcp-keys__subheading" }, sL = { class: "mcp-keys__hint" }, cL = { class: "mcp-keys__code" }, lL = { class: "mcp-keys__code" }, uL = { class: "mcp-keys__hint" }, dL = { key: 0 }, fL = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "McpKeysSettings",
	setup(e) {
		let t = T(null), r = T(!1), i = T(""), a = T(""), o = T(""), s = T(!1), c = T(""), u = T(null), d = j(() => y("rechnungswerk", "DEIN_SCHLÜSSEL")), f = j(() => `claude mcp add --transport http rechnungswerk ${t.value?.url ?? ""} --header "Authorization: Bearer ${d.value}"`), p = j(() => JSON.stringify({ mcpServers: { rechnungswerk: {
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
				t.value = await oI.list();
			} catch {
				gn(y("rechnungswerk", "Die Liste konnte nicht aktualisiert werden."));
			}
		}
		async function g() {
			if (!(r.value || o.value.trim() === "")) {
				r.value = !0, a.value = "";
				try {
					let e = await oI.create(o.value.trim(), s.value);
					c.value = e.token, o.value = "", s.value = !1, await h();
				} catch (e) {
					let { status: t, message: n } = m(e);
					e instanceof rI ? a.value = e.message : t !== void 0 && [
						400,
						402,
						403,
						409
					].includes(t) && n ? a.value = n : gn(y("rechnungswerk", "Schlüssel konnte nicht erzeugt werden"));
				} finally {
					r.value = !1;
				}
			}
		}
		async function _() {
			let e = u.value;
			if (!(r.value || e === null)) {
				r.value = !0;
				try {
					await oI.revoke(e.id), u.value = null, await h();
				} catch {
					gn(y("rechnungswerk", "Schlüssel konnte nicht widerrufen werden"));
				} finally {
					r.value = !1;
				}
			}
		}
		return yr(async function() {
			try {
				t.value = await oI.list();
			} catch (e) {
				let { status: t, message: n } = m(e);
				i.value = t === 403 && n ? n : y("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}), pt(() => {
			c.value = "";
		}), (e, m) => (J(), B("div", lI, [
			n("p", uI, U(V(y)("rechnungswerk", "Ein KI-Werkzeug wie Claude Code oder Cursor arbeitet mit deinem Schlüssel in deinem Namen. Es sieht und darf genau das, was du in RechnungsWerk siehst und darfst. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			i.value ? (J(), R(V(Q), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : K("", !0),
			t.value ? (J(), B(I, { key: 1 }, [
				t.value.licensed ? t.value.enabled ? K("", !0) : (J(), R(V(Q), {
					key: 1,
					type: "info",
					text: V(y)("rechnungswerk", "Der KI-Zugriff ist noch nicht eingeschaltet. Bitte deine Administration, ihn in der Verwaltung freizugeben.")
				}, null, 8, ["text"])) : (J(), R(V(Q), {
					key: 0,
					type: "info"
				}, {
					default: N(() => [n("p", null, U(V(y)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von KI-Werkzeugen ab.")), 1), L(tx)]),
					_: 1
				})),
				n("div", dI, [n("label", fI, U(V(y)("rechnungswerk", "Server-Adresse")), 1), n("div", pI, [L(V(yn), {
					id: "mcp-keys-url",
					modelValue: t.value.url,
					labelOutside: !0,
					label: V(y)("rechnungswerk", "Server-Adresse"),
					readonly: ""
				}, null, 8, ["modelValue", "label"]), L(V(q), {
					disabled: t.value.url === "",
					onClick: m[0] ||= (e) => V(sI)(t.value.url)
				}, {
					default: N(() => [z(U(V(y)("rechnungswerk", "Kopieren")), 1)]),
					_: 1
				}, 8, ["disabled"])])]),
				n("h4", mI, U(V(y)("rechnungswerk", "Neuen Schlüssel erzeugen")), 1),
				c.value === "" ? K("", !0) : (J(), R(V(Q), {
					key: 2,
					type: "success"
				}, {
					default: N(() => [n("p", null, U(V(y)("rechnungswerk", "Kopiere den Schlüssel jetzt. Er wird nur dieses eine Mal angezeigt.")), 1), n("div", hI, [
						L(V(yn), {
							modelValue: c.value,
							labelOutside: !0,
							label: V(y)("rechnungswerk", "Neuer Schlüssel"),
							readonly: ""
						}, null, 8, ["modelValue", "label"]),
						L(V(q), { onClick: m[1] ||= (e) => V(sI)(c.value) }, {
							default: N(() => [z(U(V(y)("rechnungswerk", "Kopieren")), 1)]),
							_: 1
						}),
						L(V(q), { onClick: m[2] ||= (e) => c.value = "" }, {
							default: N(() => [z(U(V(y)("rechnungswerk", "Schließen")), 1)]),
							_: 1
						})
					])]),
					_: 1
				})),
				a.value ? (J(), R(V(Q), {
					key: 3,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : K("", !0),
				n("div", gI, [n("label", _I, U(V(y)("rechnungswerk", "Name des Schlüssels")), 1), L(V(yn), {
					id: "mcp-keys-name",
					modelValue: o.value,
					"onUpdate:modelValue": m[3] ||= (e) => o.value = e,
					class: "mcp-keys__name",
					labelOutside: !0,
					label: V(y)("rechnungswerk", "Name des Schlüssels"),
					placeholder: V(y)("rechnungswerk", "z. B. Claude Code auf dem Laptop"),
					maxlength: 64,
					disabled: r.value,
					onKeydown: E(g, ["enter"])
				}, null, 8, [
					"modelValue",
					"label",
					"placeholder",
					"disabled"
				])]),
				L(V(tr), {
					modelValue: s.value,
					"onUpdate:modelValue": m[4] ||= (e) => s.value = e,
					type: "switch",
					disabled: r.value
				}, {
					default: N(() => [z(U(V(y)("rechnungswerk", "Nur lesen")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				n("p", vI, U(V(y)("rechnungswerk", "Das Werkzeug kann dann nichts ändern.")), 1),
				L(V(q), {
					variant: "primary",
					disabled: r.value || o.value.trim() === "",
					onClick: g
				}, {
					default: N(() => [z(U(V(y)("rechnungswerk", "Schlüssel erzeugen")), 1)]),
					_: 1
				}, 8, ["disabled"]),
				n("h4", yI, U(V(y)("rechnungswerk", "Deine Schlüssel")), 1),
				t.value.keys.length === 0 ? (J(), B("p", bI, U(V(y)("rechnungswerk", "Du hast noch keinen Schlüssel.")), 1)) : (J(), B("div", xI, [n("table", SI, [n("thead", null, [n("tr", null, [
					n("th", CI, U(V(y)("rechnungswerk", "Name")), 1),
					n("th", wI, U(V(y)("rechnungswerk", "Läuft ab")), 1),
					n("th", TI, U(V(y)("rechnungswerk", "Zuletzt benutzt")), 1),
					n("th", EI, [n("span", eL, U(V(y)("rechnungswerk", "Aktionen")), 1)])
				])]), n("tbody", null, [(J(!0), B(I, null, l(t.value.keys, (e) => (J(), B("tr", { key: e.id }, [
					n("th", tL, [
						z(U(e.name) + " ", 1),
						n("span", nL, U(e.readOnly ? V(y)("rechnungswerk", "Nur lesen") : V(y)("rechnungswerk", "Lesen und schreiben")), 1),
						n("span", rL, U(V(y)("rechnungswerk", "Erstellt")) + " " + U(V(cI)(e.createdAt)), 1)
					]),
					n("td", null, [e.expired ? (J(), B("span", iL, U(V(y)("rechnungswerk", "Abgelaufen")), 1)) : (J(), B(I, { key: 1 }, [z(U(V(cI)(e.expiresAt)), 1)], 64))]),
					n("td", null, U(e.lastUsedAt === null ? V(y)("rechnungswerk", "Noch nie") : V(cI)(e.lastUsedAt)), 1),
					n("td", null, [L(V(q), {
						disabled: r.value,
						onClick: (t) => u.value = e
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "Widerrufen")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])])
				]))), 128))])])])),
				n("p", aL, U(V(y)("rechnungswerk", "Höchstens {count} gültige Schlüssel gleichzeitig.", { count: String(t.value.maxKeys) })) + " " + U(V(y)("rechnungswerk", "Gültigkeit eines neuen Schlüssels in Tagen: {days}", { days: String(t.value.keyDays) })), 1),
				n("h4", oL, U(V(y)("rechnungswerk", "Werkzeug einrichten")), 1),
				n("p", sL, U(V(y)("rechnungswerk", "Ersetze {placeholder} durch den Schlüssel, den du oben erzeugt hast.", { placeholder: d.value })), 1),
				m[7] ||= n("h5", { class: "mcp-keys__tool" }, " Claude Code ", -1),
				n("pre", cL, U(f.value), 1),
				m[8] ||= n("h5", { class: "mcp-keys__tool" }, " Cursor (~/.cursor/mcp.json) ", -1),
				n("pre", lL, U(p.value), 1),
				m[9] ||= n("h5", { class: "mcp-keys__tool" }, " claude.ai ", -1),
				n("p", uL, U(V(y)("rechnungswerk", "claude.ai verbindet sich ohne Schlüssel über die Anmeldung mit deinem Nextcloud-Konto, wenn deine Administration das eingerichtet hat.")), 1)
			], 64)) : K("", !0),
			L(V(xn), {
				open: u.value !== null,
				name: V(y)("rechnungswerk", "Schlüssel widerrufen?"),
				size: "normal",
				"onUpdate:open": m[6] ||= (e) => u.value = null
			}, {
				actions: N(() => [L(V(q), {
					disabled: r.value,
					onClick: m[5] ||= (e) => u.value = null
				}, {
					default: N(() => [z(U(V(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}, 8, ["disabled"]), L(V(q), {
					variant: "error",
					disabled: r.value,
					onClick: _
				}, {
					default: N(() => [z(U(V(y)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				default: N(() => [u.value === null ? K("", !0) : (J(), B("p", dL, U(V(y)("rechnungswerk", "Schlüssel „{name}“ widerrufen? Werkzeuge mit diesem Schlüssel verlieren sofort den Zugriff.", { name: u.value.name })), 1))]),
				_: 1
			}, 8, ["open", "name"])
		]));
	}
}), [["__scopeId", "data-v-697b0cdb"]]), pL = { class: "rw-view rw-view--narrow" }, mL = { class: "rw-mysettings-title" }, hL = {
	key: 1,
	class: "rw-settingspage"
}, gL = { class: "rw-settingspage__content" }, _L = { class: "rw-section" }, vL = { class: "rw-hint" }, yL = { class: "rw-form-row" }, bL = { class: "rw-field" }, xL = { class: "rw-field" }, SL = { class: "rw-field" }, CL = { class: "rw-mysettings-actions" }, wL = { class: "rw-section" }, TL = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "MyContactView",
	setup(e) {
		let t = T(null), r = T(""), i = T(""), a = T(!1), o = T("ansprechpartner"), s = [{
			label: y("rechnungswerk", "Persönlich"),
			items: [{
				key: "ansprechpartner",
				label: y("rechnungswerk", "Ansprechpartner"),
				icon: bF
			}, {
				key: "ki",
				label: y("rechnungswerk", "KI-Zugriff"),
				icon: TF
			}]
		}];
		yr(async () => {
			try {
				t.value = await l7();
			} catch (e) {
				r.value = e.message ?? y("rechnungswerk", "Laden fehlgeschlagen");
			}
		});
		async function c() {
			r.value = "";
			try {
				let e = await T2();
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
					t.value = await u7(t.value), i.value = y("rechnungswerk", "Gespeichert.");
				} catch (e) {
					r.value = e.message ?? y("rechnungswerk", "Speichern fehlgeschlagen");
				} finally {
					a.value = !1;
				}
			}
		}
		return (e, u) => (J(), B("div", pL, [
			n("h2", mL, U(V(y)("rechnungswerk", "Einstellungen")), 1),
			r.value ? (J(), R(V(Q), {
				key: 0,
				type: "error",
				text: r.value
			}, null, 8, ["text"])) : K("", !0),
			t.value ? (J(), B("div", hL, [L(nI, {
				groups: s,
				modelValue: o.value,
				ariaLabel: V(y)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": u[0] ||= (e) => o.value = e
			}, null, 8, ["modelValue", "ariaLabel"]), n("div", gL, [Y(n("section", _L, [
				n("h3", null, U(V(y)("rechnungswerk", "Ansprechpartner")), 1),
				n("p", vL, U(V(y)("rechnungswerk", "Diese Kontaktdaten füllen deine neuen Rechnungen automatisch vor (nur für dich). Ohne Angabe greift der zentrale Firmenkontakt. Pro Rechnung bleibt eine Änderung möglich.")), 1),
				i.value ? (J(), R(V(Q), {
					key: 0,
					type: "success",
					text: i.value
				}, null, 8, ["text"])) : K("", !0),
				n("div", yL, [
					n("label", bL, [n("span", null, U(V(y)("rechnungswerk", "Name")), 1), Y(n("input", {
						"onUpdate:modelValue": u[1] ||= (e) => t.value.person = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, t.value.person]])]),
					n("label", xL, [n("span", null, U(V(y)("rechnungswerk", "Telefon")), 1), Y(n("input", {
						"onUpdate:modelValue": u[2] ||= (e) => t.value.phone = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, t.value.phone]])]),
					n("label", SL, [n("span", null, U(V(y)("rechnungswerk", "E-Mail")), 1), Y(n("input", {
						"onUpdate:modelValue": u[3] ||= (e) => t.value.email = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[D, t.value.email]])])
				]),
				n("div", CL, [L(V(q), {
					variant: "primary",
					disabled: a.value,
					onClick: l
				}, {
					icon: N(() => [L(uF, { size: 20 })]),
					default: N(() => [z(" " + U(V(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"]), L(V(q), {
					variant: "tertiary",
					onClick: c
				}, {
					icon: N(() => [L(hF, { size: 20 })]),
					default: N(() => [z(" " + U(V(y)("rechnungswerk", "Aus meinem Nextcloud-Konto übernehmen")), 1)]),
					_: 1
				})])
			], 512), [[er, o.value === "ansprechpartner"]]), Y(n("section", wL, [n("h3", null, U(V(y)("rechnungswerk", "KI-Zugriff")), 1), L(fL)], 512), [[er, o.value === "ki"]])])])) : K("", !0)
		]));
	}
}), [["__scopeId", "data-v-214b5472"]]);
// node_modules/@ckpack/vue-color/libs/style-inject.es-746bb8ed.js
function EL(e, t) {
	t === void 0 && (t = {});
	var n = t.insertAt;
	if (e && typeof document < "u") {
		var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
		i.type = "text/css", n === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = e : i.appendChild(document.createTextNode(e));
	}
}
// node_modules/@ckpack/vue-color/libs/utils/compoent.js
var eR = function(e, t) {
	let { componentPrefix: n = "" } = t || {};
	e.component(`${n}${this.name}`, this);
}, tR = {}, nR = {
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
		return { "background-image": `url(${iR(this.white, this.grey, this.size)})` };
	} }
};
function rR(e, t, n) {
	if (typeof document > "u") return null;
	let r = document.createElement("canvas");
	r.width = r.height = n * 2;
	let i = r.getContext("2d");
	return i ? (i.fillStyle = e, i.fillRect(0, 0, r.width, r.height), i.fillStyle = t, i.fillRect(0, 0, n, n), i.translate(n, n), i.fillRect(0, 0, n, n), r.toDataURL()) : null;
}
function iR(e, t, n) {
	let r = `${e},${t},${n}`;
	if (tR[r]) return tR[r];
	let i = rR(e, t, n);
	return tR[r] = i, i;
}
EL(".vc-checkerboard{background-size:contain;bottom:0;left:0;position:absolute;right:0;top:0}"), nR.render = function(e, t, n, r, i, a) {
	return J(), B("div", {
		class: "vc-checkerboard",
		style: gt(a.bgStyle)
	}, null, 4);
}, nR.__file = "src/components/checkboard/checkboard.vue", nR.install = eR;
// node_modules/@ckpack/vue-color/libs/components/alpha/index.js
var aR = {
	name: "Alpha",
	components: { Checkboard: nR },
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
}, oR = { class: "vc-alpha" }, sR = { class: "vc-alpha-checkboard-wrap" }, cR = [/* @__PURE__ */ n("div", { class: "vc-alpha-picker" }, null, -1)];
EL(".vc-alpha,.vc-alpha-checkboard-wrap{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-checkboard-wrap{overflow:hidden}.vc-alpha-gradient{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-container{cursor:pointer;height:100%;margin:0 3px;position:relative;z-index:2}.vc-alpha-pointer{position:absolute;z-index:2}.vc-alpha-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), aR.render = function(e, t, r, i, a, o) {
	let s = Se("Checkboard");
	return J(), B("div", oR, [
		n("div", sR, [L(s)]),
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
		}, cR, 4)], 544)
	]);
}, aR.__file = "src/components/alpha/alpha.vue", aR.install = eR;
// node_modules/@ctrl/tinycolor/dist/module/util.js
function lR(e, t) {
	var n, r;
	typeof (n = e) == "string" && n.indexOf(".") !== -1 && parseFloat(n) === 1 && (e = "100%");
	var i = typeof (r = e) == "string" && r.indexOf("%") !== -1;
	return e = t === 360 ? e : Math.min(t, Math.max(0, parseFloat(e))), i && (e = parseInt(String(e * t), 10) / 100), Math.abs(e - t) < 1e-6 ? 1 : e = t === 360 ? (e < 0 ? e % t + t : e % t) / parseFloat(String(t)) : e % t / parseFloat(String(t));
}
function uR(e) {
	return Math.min(1, Math.max(0, e));
}
function dR(e) {
	return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e;
}
function fR(e) {
	return e <= 1 ? `${Number(e) * 100}%` : e;
}
function pR(e) {
	return e.length === 1 ? "0" + e : String(e);
}
function mR(e, t, n) {
	e = lR(e, 255), t = lR(t, 255), n = lR(n, 255);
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
function hR(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * (6 * n) : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function gR(e, t, n) {
	var r, i, a;
	if (e = lR(e, 360), t = lR(t, 100), n = lR(n, 100), t === 0) r = a = i = n;
	else {
		var o = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - o;
		r = hR(s, o, e + 1 / 3), i = hR(s, o, e), a = hR(s, o, e - 1 / 3);
	}
	return {
		r: r * 255,
		g: i * 255,
		b: a * 255
	};
}
function _R(e, t, n) {
	e = lR(e, 255), t = lR(t, 255), n = lR(n, 255);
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
function vR(e, t, n) {
	e = lR(e, 360) * 6, t = lR(t, 100), n = lR(n, 100);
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
function yR(e, t, n, r) {
	var i = [
		pR(Math.round(e).toString(16)),
		pR(Math.round(t).toString(16)),
		pR(Math.round(n).toString(16))
	];
	return r && i[0].startsWith(i[0].charAt(1)) && i[1].startsWith(i[1].charAt(1)) && i[2].startsWith(i[2].charAt(1)) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) : i.join("");
}
function bR(e, t, n, r, i) {
	var a = [
		pR(Math.round(e).toString(16)),
		pR(Math.round(t).toString(16)),
		pR(Math.round(n).toString(16)),
		pR(function(e) {
			return Math.round(parseFloat(e) * 255).toString(16);
		}(r))
	];
	return i && a[0].startsWith(a[0].charAt(1)) && a[1].startsWith(a[1].charAt(1)) && a[2].startsWith(a[2].charAt(1)) && a[3].startsWith(a[3].charAt(1)) ? a[0].charAt(0) + a[1].charAt(0) + a[2].charAt(0) + a[3].charAt(0) : a.join("");
}
function xR(e) {
	return SR(e) / 255;
}
function SR(e) {
	return parseInt(e, 16);
}
// node_modules/@ctrl/tinycolor/dist/module/css-color-names.js
var CR = {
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
function wR(e) {
	var t = {
		r: 0,
		g: 0,
		b: 0
	}, n = 1, r = null, i = null, a = null, o = !1, s = !1;
	return typeof e == "string" && (e = nz(e)), typeof e == "object" && (rz(e.r) && rz(e.g) && rz(e.b) ? (t = function(e, t, n) {
		return {
			r: lR(e, 255) * 255,
			g: lR(t, 255) * 255,
			b: lR(n, 255) * 255
		};
	}(e.r, e.g, e.b), o = !0, s = String(e.r).substr(-1) === "%" ? "prgb" : "rgb") : rz(e.h) && rz(e.s) && rz(e.v) ? (r = fR(e.s), i = fR(e.v), t = vR(e.h, r, i), o = !0, s = "hsv") : rz(e.h) && rz(e.s) && rz(e.l) && (r = fR(e.s), a = fR(e.l), t = gR(e.h, r, a), o = !0, s = "hsl"), Object.prototype.hasOwnProperty.call(e, "a") && (n = e.a)), n = dR(n), {
		ok: o,
		format: e.format || s,
		r: Math.min(255, Math.max(t.r, 0)),
		g: Math.min(255, Math.max(t.g, 0)),
		b: Math.min(255, Math.max(t.b, 0)),
		a: n
	};
}
var TR = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)", ER = `[\\s|\\(]+(${TR})[,|\\s]+(${TR})[,|\\s]+(${TR})\\s*\\)?`, ez = `[\\s|\\(]+(${TR})[,|\\s]+(${TR})[,|\\s]+(${TR})[,|\\s]+(${TR})\\s*\\)?`, tz = {
	CSS_UNIT: new RegExp(TR),
	rgb: RegExp("rgb" + ER),
	rgba: RegExp("rgba" + ez),
	hsl: RegExp("hsl" + ER),
	hsla: RegExp("hsla" + ez),
	hsv: RegExp("hsv" + ER),
	hsva: RegExp("hsva" + ez),
	hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
	hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
};
function nz(e) {
	if ((e = e.trim().toLowerCase()).length === 0) return !1;
	var t = !1;
	if (CR[e]) e = CR[e], t = !0;
	else if (e === "transparent") return {
		r: 0,
		g: 0,
		b: 0,
		a: 0,
		format: "name"
	};
	var n = tz.rgb.exec(e);
	return n ? {
		r: n[1],
		g: n[2],
		b: n[3]
	} : (n = tz.rgba.exec(e)) ? {
		r: n[1],
		g: n[2],
		b: n[3],
		a: n[4]
	} : (n = tz.hsl.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3]
	} : (n = tz.hsla.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3],
		a: n[4]
	} : (n = tz.hsv.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3]
	} : (n = tz.hsva.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3],
		a: n[4]
	} : (n = tz.hex8.exec(e)) ? {
		r: SR(n[1]),
		g: SR(n[2]),
		b: SR(n[3]),
		a: xR(n[4]),
		format: t ? "name" : "hex8"
	} : (n = tz.hex6.exec(e)) ? {
		r: SR(n[1]),
		g: SR(n[2]),
		b: SR(n[3]),
		format: t ? "name" : "hex"
	} : (n = tz.hex4.exec(e)) ? {
		r: SR(n[1] + n[1]),
		g: SR(n[2] + n[2]),
		b: SR(n[3] + n[3]),
		a: xR(n[4] + n[4]),
		format: t ? "name" : "hex8"
	} : (n = tz.hex3.exec(e)) ? {
		r: SR(n[1] + n[1]),
		g: SR(n[2] + n[2]),
		b: SR(n[3] + n[3]),
		format: t ? "name" : "hex"
	} : !1;
}
function rz(e) {
	return !!tz.CSS_UNIT.exec(String(e));
}
// node_modules/@ctrl/tinycolor/dist/module/index.js
var iz = function() {
	function e(t, n) {
		var r;
		if (t === void 0 && (t = ""), n === void 0 && (n = {}), t instanceof e) return t;
		typeof t == "number" && (t = (r = t, {
			r: r >> 16,
			g: (r & 65280) >> 8,
			b: r & 255
		})), this.originalInput = t;
		var i = wR(t);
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
		return this.a = dR(e), this.roundA = Math.round(100 * this.a) / 100, this;
	}, e.prototype.isMonochrome = function() {
		return this.toHsl().s === 0;
	}, e.prototype.toHsv = function() {
		var e = _R(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			v: e.v,
			a: this.a
		};
	}, e.prototype.toHsvString = function() {
		var e = _R(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.v * 100);
		return this.a === 1 ? `hsv(${t}, ${n}%, ${r}%)` : `hsva(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHsl = function() {
		var e = mR(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			l: e.l,
			a: this.a
		};
	}, e.prototype.toHslString = function() {
		var e = mR(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.l * 100);
		return this.a === 1 ? `hsl(${t}, ${n}%, ${r}%)` : `hsla(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHex = function(e) {
		return e === void 0 && (e = !1), yR(this.r, this.g, this.b, e);
	}, e.prototype.toHexString = function(e) {
		return e === void 0 && (e = !1), "#" + this.toHex(e);
	}, e.prototype.toHex8 = function(e) {
		return e === void 0 && (e = !1), bR(this.r, this.g, this.b, this.a, e);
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
			return `${Math.round(lR(e, 255) * 100)}%`;
		};
		return {
			r: e(this.r),
			g: e(this.g),
			b: e(this.b),
			a: this.a
		};
	}, e.prototype.toPercentageRgbString = function() {
		var e = function(e) {
			return Math.round(lR(e, 255) * 100);
		};
		return this.a === 1 ? `rgb(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%)` : `rgba(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%, ${this.roundA})`;
	}, e.prototype.toName = function() {
		if (this.a === 0) return "transparent";
		if (this.a < 1) return !1;
		for (var e = "#" + yR(this.r, this.g, this.b, !1), t = 0, n = Object.entries(CR); t < n.length; t++) {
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
		return n.l += t / 100, n.l = uR(n.l), new e(n);
	}, e.prototype.brighten = function(t) {
		t === void 0 && (t = 10);
		var n = this.toRgb();
		return n.r = Math.max(0, Math.min(255, n.r - Math.round(255 * -(t / 100)))), n.g = Math.max(0, Math.min(255, n.g - Math.round(255 * -(t / 100)))), n.b = Math.max(0, Math.min(255, n.b - Math.round(255 * -(t / 100)))), new e(n);
	}, e.prototype.darken = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.l -= t / 100, n.l = uR(n.l), new e(n);
	}, e.prototype.tint = function(e) {
		return e === void 0 && (e = 10), this.mix("white", e);
	}, e.prototype.shade = function(e) {
		return e === void 0 && (e = 10), this.mix("black", e);
	}, e.prototype.desaturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s -= t / 100, n.s = uR(n.s), new e(n);
	}, e.prototype.saturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s += t / 100, n.s = uR(n.s), new e(n);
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
function az(...e) {
	return new iz(...e);
}
function oz(e, t) {
	let n = e && e.a, r;
	(r = e && e.hsl ? az(e.hsl) : e && e.hex && e.hex.length > 0 ? az(e.hex) : e && e.hsv ? az(e.hsv) : e && e.rgba ? az(e.rgba) : e && e.rgb ? az(e.rgb) : az(e)) && (r._a === void 0 || r._a === null) && r.setAlpha(n || r.getAlpha());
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
var sz = {
	model: {
		prop: "modelValue",
		event: "update:modelValue"
	},
	props: ["modelValue"],
	data() {
		return { val: oz(this.modelValue) };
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
		this.val = oz(e);
	} },
	methods: {
		colorChange(e, t) {
			this.oldHue = this.colors.hsl.h, this.colors = oz(e, t || this.oldHue);
		},
		isValidHex(e) {
			return az(e).isValid;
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
			return az(e).getAlpha() === 0;
		}
	}
}, cz = {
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
}, lz = { class: "vc-editable-input" }, uz = ["aria-labelledby"], dz = ["id", "for"], fz = { class: "vc-input__desc" };
EL(".vc-editable-input{position:relative}.vc-input__input{border:0;outline:none;padding:0}.vc-input__label{text-transform:capitalize}"), cz.render = function(e, t, r, i, a, o) {
	return J(), B("div", lz, [
		Y(n("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.val = e,
			"aria-labelledby": o.labelId,
			class: "vc-input__input",
			onKeydown: t[1] ||= (...e) => o.handleKeyDown && o.handleKeyDown(...e),
			onInput: t[2] ||= (...e) => o.update && o.update(...e)
		}, null, 40, uz), [[D, o.val]]),
		n("span", {
			id: o.labelId,
			for: r.label,
			class: "vc-input__label"
		}, U(o.labelSpanText), 9, dz),
		n("span", fz, U(r.desc), 1)
	]);
}, cz.__file = "src/components/editable-input/editable-input.vue", cz.install = eR;
// node_modules/@ckpack/vue-color/libs/utils/utils.js
function pz(e, t, n) {
	return t < n ? e < t ? t : e > n ? n : e : e < n ? n : e > t ? t : e;
}
// node_modules/@ckpack/vue-color/libs/components/saturation/index.js
var mz = {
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
			let r = n.clientWidth, i = n.clientHeight, a = n.getBoundingClientRect().left + window.pageXOffset, o = n.getBoundingClientRect().top + window.pageYOffset, s = e.pageX || (e.touches ? e.touches[0].pageX : 0), c = e.pageY || (e.touches ? e.touches[0].pageY : 0), l = pz(s - a, 0, r), u = pz(c - o, 0, i), d = l / r, f = pz(-(u / i) + 1, 0, 1);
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
}, hz = /*#__PURE__*/ n("div", { class: "vc-saturation--white" }, null, -1), gz = /*#__PURE__*/ n("div", { class: "vc-saturation--black" }, null, -1), _z = [/* @__PURE__ */ n("div", { class: "vc-saturation-circle" }, null, -1)];
EL(".vc-saturation,.vc-saturation--black,.vc-saturation--white{bottom:0;cursor:pointer;left:0;position:absolute;right:0;top:0}.vc-saturation--white{background:linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.vc-saturation--black{background:linear-gradient(0deg,#000,transparent)}.vc-saturation-pointer{cursor:pointer;position:absolute}.vc-saturation-circle{border-radius:50%;box-shadow:0 0 0 1.5px #fff,inset 0 0 1px 1px rgba(0,0,0,.3),0 0 1px 2px rgba(0,0,0,.4);cursor:head;height:4px;transform:translate(-2px,-2px);width:4px}"), mz.render = function(e, t, r, i, a, o) {
	return J(), B("div", {
		ref: "container",
		class: "vc-saturation",
		style: gt({ background: o.bgColor }),
		onMousedown: t[0] ||= (...e) => o.handleMouseDown && o.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => o.handleChange && o.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => o.handleChange && o.handleChange(...e)
	}, [
		hz,
		gz,
		n("div", {
			class: "vc-saturation-pointer",
			style: gt({
				top: o.pointerTop,
				left: o.pointerLeft
			})
		}, _z, 4)
	], 36);
}, mz.__file = "src/components/saturation/saturation.vue", mz.install = eR;
// node_modules/@ckpack/vue-color/libs/components/hue/index.js
var vz = {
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
}, yz = ["aria-valuenow"], bz = [/* @__PURE__ */ n("div", { class: "vc-hue-picker" }, null, -1)];
EL(".vc-hue{border-radius:2px;bottom:0;left:0;position:absolute;right:0;top:0}.vc-hue--horizontal{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue--vertical{background:linear-gradient(0deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue-container{cursor:pointer;height:100%;margin:0 2px;position:relative}.vc-hue-pointer{position:absolute;z-index:2}.vc-hue-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), vz.render = function(e, t, r, i, a, o) {
	return J(), B("div", { class: G(["vc-hue", [o.directionClass]]) }, [n("div", {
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
	}, bz, 4)], 40, yz)], 2);
}, vz.__file = "src/components/hue/hue.vue", vz.install = eR;
// node_modules/@ckpack/vue-color/libs/components/chrome/index.js
var xz = {
	name: "Chrome",
	components: {
		Saturation: mz,
		Hue: vz,
		Alpha: aR,
		EdIn: cz,
		Checkboard: nR
	},
	mixins: [sz],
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
}, Sz = { class: "vc-chrome-saturation-wrap" }, Cz = { class: "vc-chrome-body" }, wz = { class: "vc-chrome-controls" }, Tz = { class: "vc-chrome-color-wrap" }, Ez = ["aria-label"], eB = { class: "vc-chrome-sliders" }, tB = { class: "vc-chrome-hue-wrap" }, nB = {
	key: 0,
	class: "vc-chrome-alpha-wrap"
}, rB = {
	key: 0,
	class: "vc-chrome-fields-wrap"
}, iB = { class: "vc-chrome-fields" }, aB = { class: "vc-chrome-field" }, oB = { class: "vc-chrome-fields" }, sB = { class: "vc-chrome-field" }, cB = { class: "vc-chrome-field" }, lB = { class: "vc-chrome-field" }, uB = {
	key: 0,
	class: "vc-chrome-field"
}, dB = { class: "vc-chrome-fields" }, fB = { class: "vc-chrome-field" }, pB = { class: "vc-chrome-field" }, mB = { class: "vc-chrome-field" }, hB = {
	key: 0,
	class: "vc-chrome-field"
}, gB = { class: "vc-chrome-toggle-icon" }, _B = [/* @__PURE__ */ n("path", {
	fill: "#333",
	d: "M12,18.17L8.83,15L7.42,16.41L12,21L16.59,16.41L15.17,15M12,5.83L15.17,9L16.58,7.59L12,3L7.41,7.59L8.83,9L12,5.83Z"
}, null, -1)], vB = { class: "vc-chrome-toggle-icon-highlight" };
// node_modules/@nextcloud/vue/dist/chunks/colors.mjs
EL(".vc-chrome{background:#fff;background-color:#fff;border-radius:2px;box-shadow:0 0 2px rgba(0,0,0,.3),0 4px 8px rgba(0,0,0,.3);box-sizing:initial;font-family:Menlo;width:225px}.vc-chrome-controls{display:flex}.vc-chrome-color-wrap{position:relative;width:36px}.vc-chrome-active-color{border-radius:15px;height:30px;overflow:hidden;position:relative;width:30px;z-index:1}.vc-chrome-color-wrap .vc-checkerboard{background-size:auto;border-radius:15px;height:30px;width:30px}.vc-chrome-sliders{flex:1}.vc-chrome-fields-wrap{display:flex;padding-top:16px}.vc-chrome-fields{display:flex;flex:1;margin-left:-6px}.vc-chrome-field{padding-left:6px;width:100%}.vc-chrome-toggle-btn{position:relative;text-align:right;width:32px}.vc-chrome-toggle-icon{cursor:pointer;margin-right:-4px;margin-top:12px;position:relative;z-index:2}.vc-chrome-toggle-icon-highlight{background:#eee;border-radius:4px;height:28px;left:12px;position:absolute;top:10px;width:24px}.vc-chrome-hue-wrap{margin-bottom:8px}.vc-chrome-alpha-wrap,.vc-chrome-hue-wrap{height:10px;position:relative}.vc-chrome-alpha-wrap .vc-alpha-gradient,.vc-chrome-hue-wrap .vc-hue{border-radius:2px}.vc-chrome-alpha-wrap .vc-alpha-picker,.vc-chrome-hue-wrap .vc-hue-picker{background-color:#f8f8f8;border-radius:6px;box-shadow:0 1px 4px 0 rgba(0,0,0,.37);height:12px;transform:translate(-6px,-2px);width:12px}.vc-chrome-body{background-color:#fff;padding:16px 16px 12px}.vc-chrome-saturation-wrap{border-radius:2px 2px 0 0;overflow:hidden;padding-bottom:55%;position:relative;width:100%}.vc-chrome-saturation-wrap .vc-saturation-circle{height:12px;width:12px}.vc-chrome-fields .vc-input__input{border:none;border-radius:2px;box-shadow:inset 0 0 0 1px #dadada;color:#333;font-size:11px;height:21px;text-align:center;width:100%}.vc-chrome-fields .vc-input__label{color:#969696;display:block;font-size:11px;line-height:11px;margin-top:12px;text-align:center;text-transform:uppercase}.vc-chrome__disable-alpha .vc-chrome-active-color{height:18px;width:18px}.vc-chrome__disable-alpha .vc-chrome-color-wrap{width:30px}.vc-chrome__disable-alpha .vc-chrome-hue-wrap{margin-bottom:4px;margin-top:4px}"), xz.render = function(e, t, r, i, a, o) {
	let s = Se("Saturation"), c = Se("Checkboard"), l = Se("Hue"), u = Se("Alpha"), d = Se("EdIn");
	return J(), B("div", {
		role: "application",
		"aria-label": "Chrome color picker",
		class: G(["vc-chrome", [r.disableAlpha ? "vc-chrome__disable-alpha" : ""]])
	}, [n("div", Sz, [L(s, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), n("div", Cz, [n("div", wz, [n("div", Tz, [n("div", {
		"aria-label": `current color is ${e.colors.hex}`,
		class: "vc-chrome-active-color",
		style: gt({ background: o.activeColor })
	}, null, 12, Ez), r.disableAlpha ? K("v-if", !0) : (J(), R(c, { key: 0 }))]), n("div", eB, [n("div", tB, [L(l, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), r.disableAlpha ? K("v-if", !0) : (J(), B("div", nB, [L(u, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]))])]), r.disableFields ? K("v-if", !0) : (J(), B("div", rB, [
		Y(n("div", iB, [K(" hex "), n("div", aB, [o.hasAlpha ? K("v-if", !0) : (J(), R(d, {
			key: 0,
			label: "hex",
			value: e.colors.hex,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])), o.hasAlpha ? (J(), R(d, {
			key: 1,
			label: "hex",
			value: e.colors.hex8,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])) : K("v-if", !0)])], 512), [[er, a.fieldsIndex === "hex"]]),
		Y(n("div", oB, [
			K(" rgba "),
			n("div", sB, [L(d, {
				label: "r",
				value: e.colors.rgba.r,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", cB, [L(d, {
				label: "g",
				value: e.colors.rgba.g,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", lB, [L(d, {
				label: "b",
				value: e.colors.rgba.b,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? K("v-if", !0) : (J(), B("div", uB, [L(d, {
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
		], 512), [[er, ["rgb", "rgba"].includes(a.fieldsIndex)]]),
		Y(n("div", dB, [
			K(" hsla "),
			n("div", fB, [L(d, {
				label: "h",
				value: o.hsl.h,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", pB, [L(d, {
				label: "s",
				value: o.hsl.s,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", mB, [L(d, {
				label: "l",
				value: o.hsl.l,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? K("v-if", !0) : (J(), B("div", hB, [L(d, {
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
		], 512), [[er, ["hsl", "hsla"].includes(a.fieldsIndex)]]),
		K(" btn "),
		n("div", {
			class: "vc-chrome-toggle-btn",
			role: "button",
			"aria-label": "Change another color definition",
			onClick: t[3] ||= (...e) => o.toggleViews && o.toggleViews(...e)
		}, [n("div", gB, [(J(), B("svg", {
			style: {
				width: "24px",
				height: "24px"
			},
			viewBox: "0 0 24 24",
			onMouseover: t[0] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseenter: t[1] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseout: t[2] ||= (...e) => o.hideHighlight && o.hideHighlight(...e)
		}, _B, 32))]), Y(n("div", vB, null, 512), [[er, a.highlight]])]),
		K(" btn ")
	]))])], 2);
}, xz.__file = "src/components/chrome/chrome.vue", xz.install = eR, lt(un);
var yB = class {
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
}, bB = new yB(182, 70, 157, A("Purple")), xB = new yB(221, 203, 85, A("Gold")), SB = new yB(0, 130, 201, A("Nextcloud blue")), CB = new yB(0, 0, 0, A("Black")), wB = new yB(255, 255, 255, A("White")), TB = [
	bB,
	new yB(191, 103, 139, A("Rosy brown")),
	new yB(201, 136, 121, A("Feldspar")),
	new yB(211, 169, 103, A("Whiskey")),
	xB,
	new yB(165, 184, 114, A("Olivine")),
	new yB(110, 166, 143, A("Acapulco")),
	new yB(55, 148, 172, A("Boston Blue")),
	SB,
	new yB(45, 115, 190, A("Mariner")),
	new yB(91, 100, 179, A("Blue Violet")),
	new yB(136, 85, 168, A("Deluge"))
];
// node_modules/@nextcloud/vue/dist/chunks/NcColorPicker.mjs
lt(e);
var EB = ["aria-label"], eV = {
	key: 0,
	class: "color-picker__simple"
}, tV = [
	"aria-label",
	"name",
	"checked",
	"onClick"
], nV = ["title"], rV = [
	"aria-label",
	"name",
	"checked"
], iV = {
	key: 0,
	class: "color-picker__navigation"
}, aV = /* @__PURE__ */ Ct(/* @__PURE__ */ H({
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
		let r = ce(e, "modelValue"), i = ce(e, "open"), a = e, o = t, s = /^#([a-f0-9]{3}|[a-f0-9]{6})$/i, c = _(), u = T(!1), f = j(() => {
			let e = a.palette;
			for (let t of e) if (typeof t == "string" && !t.match(s) || typeof t == "object" && !t.color?.match(s)) {
				fn.error("[NcColorPicker] Invalid palette passed", { color: t }), e = [];
				break;
			}
			return e.length === 0 && (e = a.clearable ? [
				...TB,
				CB,
				wB
			] : [...TB]), e.map((e) => ({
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
		return (t, a) => (J(), R(V(d), {
			shown: i.value,
			"onUpdate:shown": a[3] ||= (e) => i.value = e,
			container: e.container,
			popupRole: "dialog",
			onApplyHide: a[4] ||= (e) => o("closed")
		}, {
			trigger: N((e) => [hr(t.$slots, "default", ln(bt(e)), void 0, !0)]),
			default: N((t) => [n("div", {
				role: "dialog",
				class: G(["color-picker", {
					"color-picker--advanced-fields": u.value && e.advancedFields,
					"color-picker--clearable": e.clearable
				}]),
				"aria-modal": "true",
				"aria-label": V(A)("Color picker")
			}, [L(tt, {
				name: "slide",
				mode: "out-in"
			}, {
				default: N(() => [u.value ? (J(), R(V(xz), {
					key: 1,
					class: "color-picker__advanced",
					disableAlpha: "",
					disableFields: !e.advancedFields,
					modelValue: r.value ?? "#000000",
					"onUpdate:modelValue": m
				}, null, 8, ["disableFields", "modelValue"])) : (J(), B("div", eV, [(J(!0), B(I, null, l(f.value, ({ color: e, name: t }, i) => (J(), B("label", {
					key: i,
					class: G(["color-picker__simple-color-circle", { "color-picker__simple-color-circle--active": e === r.value }]),
					style: gt({
						backgroundColor: e,
						color: function(e) {
							return function(e) {
								let [t, n, r] = h(e);
								return (.2126 * t + .7152 * n + .0722 * r) / 255;
							}(e) > .5 ? CB.color : wB.color;
						}(e)
					})
				}, [e === r.value ? (J(), R(V(hn), {
					key: 0,
					path: V(we)
				}, null, 8, ["path"])) : K("", !0), n("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": t,
					name: `color-picker-${V(c)}`,
					checked: e === r.value,
					onClick: (t) => p(e)
				}, null, 8, tV)], 6))), 128)), e.clearable ? (J(), B("label", {
					key: 0,
					class: "color-picker__clear",
					title: V(A)("No color")
				}, [L(V(hn), {
					size: r.value ? 28 : 34,
					path: V(ee)
				}, null, 8, ["size", "path"]), n("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": V(A)("No color"),
					name: `color-picker-${V(c)}`,
					checked: !r.value,
					onClick: a[0] ||= (e) => r.value = void 0
				}, null, 8, rV)], 8, nV)) : K("", !0)]))]),
				_: 1
			}), e.paletteOnly ? K("", !0) : (J(), B("div", iV, [u.value ? (J(), R(V(q), {
				key: 0,
				"aria-label": V(A)("Back"),
				title: V(A)("Back"),
				variant: "tertiary",
				onClick: a[1] ||= (e) => u.value = !1
			}, {
				icon: N(() => [L(V(hn), {
					directional: "",
					path: V(Ee)
				}, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])) : (J(), R(V(q), {
				key: 1,
				"aria-label": V(A)("More options"),
				title: V(A)("More options"),
				variant: "tertiary",
				onClick: a[2] ||= (e) => u.value = !0
			}, {
				icon: N(() => [L(V(hn), { path: V(Tn) }, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])), L(V(q), {
				variant: "primary",
				onClick: (e) => function(e) {
					o("submit", r.value), e(), u.value = !1;
				}(t.hide)
			}, {
				default: N(() => [z(U(V(A)("Choose")), 1)]),
				_: 1
			}, 8, ["onClick"])]))], 10, EB)]),
			_: 3
		}, 8, ["shown", "container"]));
	}
}), [["__scopeId", "data-v-fab7cffe"]]);
// src/utils/infoFields.ts
function oV(e, t, n) {
	let r = e.filter((e) => e !== t);
	return n ? r : [...r, t];
}
// node_modules/vue-material-design-icons/OfficeBuilding.vue
var sV = {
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
}, cV = ["aria-hidden", "aria-label"], lV = [
	"fill",
	"width",
	"height"
], uV = { key: 0 }, dV = /*#__PURE__*/ X(sV, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon office-building-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", uV, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M5,3V21H11V17.5H13V21H19V3H5M7,5H9V7H7V5M11,5H13V7H11V5M15,5H17V7H15V5M7,9H9V11H7V9M11,9H13V11H11V9M15,9H17V11H15V9M7,13H9V15H7V13M11,13H13V15H11V13M15,13H17V15H15V13M7,17H9V19H7V17M15,17H17V19H15V17Z" }, null, -1)], 8, lV))], 16, cV);
}]]), fV = {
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
}, pV = ["aria-hidden", "aria-label"], mV = [
	"fill",
	"width",
	"height"
], hV = { key: 0 }, gV = /*#__PURE__*/ X(fV, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bank-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", hV, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M11.5,1L2,6V8H21V6M16,10V17H19V10M2,22H21V19H2M10,10V17H13V10M4,10V17H7V10H4Z" }, null, -1)], 8, mV))], 16, pV);
}]]), _V = {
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
}, vV = ["aria-hidden", "aria-label"], yV = [
	"fill",
	"width",
	"height"
], bV = { key: 0 }, xV = /*#__PURE__*/ X(_V, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon palette-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", bV, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z" }, null, -1)], 8, yV))], 16, vV);
}]]), SV = {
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
}, CV = ["aria-hidden", "aria-label"], wV = [
	"fill",
	"width",
	"height"
], TV = { key: 0 }, EV = /*#__PURE__*/ X(SV, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-sign-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", TV, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M19.7 12.9L14 18.6H11.7V16.3L17.4 10.6L19.7 12.9M23.1 12.1C23.1 12.4 22.8 12.7 22.5 13L20 15.5L19.1 14.6L21.7 12L21.1 11.4L20.4 12.1L18.1 9.8L20.3 7.7C20.5 7.5 20.9 7.5 21.2 7.7L22.6 9.1C22.8 9.3 22.8 9.7 22.6 10C22.4 10.2 22.2 10.4 22.2 10.6C22.2 10.8 22.4 11 22.6 11.2C22.9 11.5 23.2 11.8 23.1 12.1M3 20V4H10V9H15V10.5L17 8.5V8L11 2H3C1.9 2 1 2.9 1 4V20C1 21.1 1.9 22 3 22H15C16.1 22 17 21.1 17 20H3M11 17.1C10.8 17.1 10.6 17.2 10.5 17.2L10 15H8.5L6.4 16.7L7 14H5.5L4.5 19H6L8.9 16.4L9.5 18.7H10.5L11 18.6V17.1Z" }, null, -1)], 8, wV))], 16, CV);
}]]), eH = {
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
}, tH = ["aria-hidden", "aria-label"], nH = [
	"fill",
	"width",
	"height"
], rH = { key: 0 }, iH = /*#__PURE__*/ X(eH, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon text-box-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", rH, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z" }, null, -1)], 8, nH))], 16, tH);
}]]), aH = {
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
}, oH = ["aria-hidden", "aria-label"], sH = [
	"fill",
	"width",
	"height"
], cH = { key: 0 }, lH = /*#__PURE__*/ X(aH, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon percent-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", cH, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M18.5,3.5L3.5,18.5L5.5,20.5L20.5,5.5M7,4A3,3 0 0,0 4,7A3,3 0 0,0 7,10A3,3 0 0,0 10,7A3,3 0 0,0 7,4M17,14A3,3 0 0,0 14,17A3,3 0 0,0 17,20A3,3 0 0,0 20,17A3,3 0 0,0 17,14Z" }, null, -1)], 8, sH))], 16, oH);
}]]), uH = {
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
}, dH = ["aria-hidden", "aria-label"], fH = [
	"fill",
	"width",
	"height"
], pH = { key: 0 }, mH = /*#__PURE__*/ X(uH, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon credit-card-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", pH, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M20,8H4V6H20M20,18H4V12H20M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, fH))], 16, dH);
}]]), hH = {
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
}, gH = ["aria-hidden", "aria-label"], _H = [
	"fill",
	"width",
	"height"
], vH = { key: 0 }, yH = /*#__PURE__*/ X(hH, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon email-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", vH, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M22 6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6M20 6L12 11L4 6H20M20 18H4V8L12 13L20 8V18Z" }, null, -1)], 8, _H))], 16, gH);
}]]), bH = {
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
}, xH = ["aria-hidden", "aria-label"], SH = [
	"fill",
	"width",
	"height"
], CH = { key: 0 }, wH = /*#__PURE__*/ X(bH, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon server-network-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", CH, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z" }, null, -1)], 8, SH))], 16, xH);
}]]), TH = {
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
}, EH = ["aria-hidden", "aria-label"], eU = [
	"fill",
	"width",
	"height"
], tU = { key: 0 }, nU = /*#__PURE__*/ X(TH, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon email-sync-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", tU, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M3 4C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H13.5A6.5 6.5 0 0 1 13 18H3V8L11 13L19 8V11A6.5 6.5 0 0 1 19.5 11A6.5 6.5 0 0 1 21 11.18V6C21 4.9 20.1 4 19 4H3M3 6H19L11 11L3 6M19 12L16.75 14.25L19 16.5V15C20.38 15 21.5 16.12 21.5 17.5C21.5 17.9 21.41 18.28 21.24 18.62L22.33 19.71C22.75 19.08 23 18.32 23 17.5C23 15.29 21.21 13.5 19 13.5V12M15.67 15.29C15.25 15.92 15 16.68 15 17.5C15 19.71 16.79 21.5 19 21.5V23L21.25 20.75L19 18.5V20C17.62 20 16.5 18.88 16.5 17.5C16.5 17.1 16.59 16.72 16.76 16.38L15.67 15.29Z" }, null, -1)], 8, eU))], 16, EH);
}]]), rU = {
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
}, iU = ["aria-hidden", "aria-label"], aU = [
	"fill",
	"width",
	"height"
], oU = { key: 0 }, sU = /*#__PURE__*/ X(rU, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon folder-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", oU, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M20,18H4V8H20M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z" }, null, -1)], 8, aU))], 16, iU);
}]]), cU = {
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
}, lU = ["aria-hidden", "aria-label"], uU = [
	"fill",
	"width",
	"height"
], dU = { key: 0 }, fU = /*#__PURE__*/ X(cU, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon shield-account-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", dU, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,3.18L19,6.3V11.22C19,12.92 18.5,14.65 17.65,16.17C16,14.94 13.26,14.5 12,14.5C10.74,14.5 8,14.94 6.35,16.17C5.5,14.65 5,12.92 5,11.22V6.3L12,3.18M12,6A3.5,3.5 0 0,0 8.5,9.5A3.5,3.5 0 0,0 12,13A3.5,3.5 0 0,0 15.5,9.5A3.5,3.5 0 0,0 12,6M12,8A1.5,1.5 0 0,1 13.5,9.5A1.5,1.5 0 0,1 12,11A1.5,1.5 0 0,1 10.5,9.5A1.5,1.5 0 0,1 12,8M12,16.5C13.57,16.5 15.64,17.11 16.53,17.84C15.29,19.38 13.7,20.55 12,21C10.3,20.55 8.71,19.38 7.47,17.84C8.37,17.11 10.43,16.5 12,16.5Z" }, null, -1)], 8, uU))], 16, lU);
}]]), pU = {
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
}, mU = ["aria-hidden", "aria-label"], hU = [
	"fill",
	"width",
	"height"
], gU = { key: 0 }, _U = /*#__PURE__*/ X(pU, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon key-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", gU, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M21 18H15V15H13.3C12.2 17.4 9.7 19 7 19C3.1 19 0 15.9 0 12S3.1 5 7 5C9.7 5 12.2 6.6 13.3 9H24V15H21V18M17 16H19V13H22V11H11.9L11.7 10.3C11 8.3 9.1 7 7 7C4.2 7 2 9.2 2 12S4.2 17 7 17C9.1 17 11 15.7 11.7 13.7L11.9 13H17V16M7 15C5.3 15 4 13.7 4 12S5.3 9 7 9 10 10.3 10 12 8.7 15 7 15M7 11C6.4 11 6 11.4 6 12S6.4 13 7 13 8 12.6 8 12 7.6 11 7 11Z" }, null, -1)], 8, hU))], 16, mU);
}]]), vU = {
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
}, yU = ["aria-hidden", "aria-label"], bU = [
	"fill",
	"width",
	"height"
], xU = { key: 0 }, SU = /*#__PURE__*/ X(vU, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon robot-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", xU, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2M7.5,13A2.5,2.5 0 0,0 5,15.5A2.5,2.5 0 0,0 7.5,18A2.5,2.5 0 0,0 10,15.5A2.5,2.5 0 0,0 7.5,13M16.5,13A2.5,2.5 0 0,0 14,15.5A2.5,2.5 0 0,0 16.5,18A2.5,2.5 0 0,0 19,15.5A2.5,2.5 0 0,0 16.5,13Z" }, null, -1)], 8, bU))], 16, yU);
}]]), CU = () => sm("/api-keys"), wU = (e, t, n = null) => Z("/api-keys", { data: {
	name: e,
	scopes: t,
	rateLimit: n
} }), TU = (e) => um(`/api-keys/${e}`), EU = { class: "rw-api-keys" }, eW = { class: "rw-hint" }, tW = { class: "rw-api-keys__plaintext" }, nW = {
	key: 2,
	class: "rw-api-keys__table"
}, rW = { class: "rw-api-keys__actions-head" }, iW = { class: "rw-api-keys__scopes" }, aW = {
	key: 3,
	class: "rw-hint"
}, oW = { class: "rw-api-keys__modal" }, sW = { class: "field" }, cW = ["placeholder"], lW = { class: "rw-hint" }, uW = { class: "field" }, dW = ["value"], fW = { class: "field" }, pW = ["placeholder"], mW = { class: "rw-api-keys__actions" }, hW = 1e4, gW = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "ApiKeysSection",
	setup(e) {
		let t = function() {
			let e = Sr("rechnungswerk", "apiKeyScopes", []);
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
				i.value = await CU(), d.value = "";
			} catch (e) {
				d.value = e.message ?? y("rechnungswerk", "API-Schlüssel konnten nicht geladen werden.");
			}
		}
		async function x() {
			u.value = !0, f.value = "", p.value = !1;
			try {
				let e = c.value === "" ? null : Number(c.value), t = await wU(o.value.trim(), [...s.value], e);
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
					await TU(e), await b();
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
		return yr(b), (e, r) => (J(), B("div", EU, [
			n("p", eW, U(V(y)("rechnungswerk", "Ein API-Schlüssel erlaubt anderen Programmen Zugriff auf diese RechnungsWerk-Instanz, ohne eine Anmeldung. Der Schlüssel wird nur einmalig angezeigt.")), 1),
			d.value ? (J(), R(V(Q), {
				key: 0,
				type: "error",
				text: d.value
			}, null, 8, ["text"])) : K("", !0),
			m.value ? (J(), R(V(Q), {
				key: 1,
				type: "success"
			}, {
				default: N(() => [
					n("p", null, U(V(y)("rechnungswerk", "Das ist dein neuer API-Schlüssel:")), 1),
					n("p", null, [n("code", tW, U(m.value), 1)]),
					n("p", null, U(V(y)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er wird nie wieder angezeigt.")), 1),
					L(V(q), { onClick: ne }, {
						default: N(() => [z(U(h.value ? V(y)("rechnungswerk", "Kopiert") : V(y)("rechnungswerk", "Kopieren")), 1)]),
						_: 1
					})
				]),
				_: 1
			})) : K("", !0),
			i.value.length > 0 ? (J(), B("table", nW, [n("thead", null, [n("tr", null, [
				n("th", null, U(V(y)("rechnungswerk", "Name")), 1),
				n("th", null, U(V(y)("rechnungswerk", "Schlüssel")), 1),
				n("th", null, U(V(y)("rechnungswerk", "Rechte")), 1),
				n("th", null, U(V(y)("rechnungswerk", "Anfragen pro Minute")), 1),
				n("th", null, U(V(y)("rechnungswerk", "Zuletzt verwendet")), 1),
				n("th", null, [n("span", rW, U(V(y)("rechnungswerk", "Aktionen")), 1)])
			])]), n("tbody", null, [(J(!0), B(I, null, l(i.value, (e) => (J(), B("tr", {
				key: e.id,
				class: G({ "rw-api-keys__row--revoked": e.revokedAt !== null })
			}, [
				n("td", null, U(e.name), 1),
				n("td", null, [n("code", null, U(e.keyPrefix) + "…", 1)]),
				n("td", null, [n("span", iW, U(e.scopes.map(ee).join(", ")), 1)]),
				n("td", null, U(e.rateLimit ?? V(y)("rechnungswerk", "Standard (60)")), 1),
				n("td", null, [e.revokedAt === null ? e.lastUsedAt ? (J(), B(I, { key: 1 }, [z(U(function(e) {
					return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString();
				}(e.lastUsedAt)), 1)], 64)) : (J(), B(I, { key: 2 }, [z(U(V(y)("rechnungswerk", "nie")), 1)], 64)) : (J(), B(I, { key: 0 }, [z(U(V(y)("rechnungswerk", "Widerrufen")), 1)], 64))]),
				n("td", null, [e.revokedAt === null ? (J(), R(V(q), {
					key: 0,
					variant: "tertiary",
					disabled: u.value,
					onClick: (t) => g.value = e.id
				}, {
					default: N(() => [z(U(V(y)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])) : K("", !0)])
			], 2))), 128))])])) : (J(), B("p", aW, U(V(y)("rechnungswerk", "Noch kein API-Schlüssel angelegt.")), 1)),
			L(V(q), {
				variant: "primary",
				disabled: u.value,
				onClick: r[0] ||= (e) => a.value = !0
			}, {
				default: N(() => [z(U(V(y)("rechnungswerk", "API-Schlüssel anlegen")), 1)]),
				_: 1
			}, 8, ["disabled"]),
			a.value ? (J(), R(V(vr), {
				key: 4,
				name: V(y)("rechnungswerk", "API-Schlüssel anlegen"),
				onClose: r[5] ||= (e) => a.value = !1
			}, {
				default: N(() => [n("div", oW, [
					n("h3", null, U(V(y)("rechnungswerk", "API-Schlüssel anlegen")), 1),
					n("label", sW, [
						n("span", null, U(V(y)("rechnungswerk", "Name")), 1),
						Y(n("input", {
							ref_key: "nameInput",
							ref: _,
							"onUpdate:modelValue": r[1] ||= (e) => o.value = e,
							class: "input",
							type: "text",
							maxlength: "64",
							placeholder: V(y)("rechnungswerk", "z. B. WerkPlus")
						}, null, 8, cW), [[D, o.value]]),
						n("span", lW, U(V(y)("rechnungswerk", "Der Name ist im Protokoll für alle App-Nutzer sichtbar.")), 1)
					]),
					n("div", uW, [n("span", null, U(V(y)("rechnungswerk", "Rechte")), 1), (J(!0), B(I, null, l(V(t), (e) => (J(), B("label", {
						key: e,
						class: "rw-api-keys__scope"
					}, [Y(n("input", {
						"onUpdate:modelValue": r[2] ||= (e) => s.value = e,
						type: "checkbox",
						value: e
					}, null, 8, dW), [[it, s.value]]), z(" " + U(ee(e)), 1)]))), 128))]),
					n("label", fW, [n("span", null, U(V(y)("rechnungswerk", "Anfragen pro Minute")), 1), Y(n("input", {
						"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
						class: "input",
						type: "number",
						min: "1",
						max: hW,
						placeholder: V(y)("rechnungswerk", "Standard: 60")
					}, null, 8, pW), [[D, c.value]])]),
					f.value ? (J(), R(V(Q), {
						key: 0,
						type: "error"
					}, {
						default: N(() => [n("p", null, U(f.value), 1), p.value ? (J(), R(tx, { key: 0 })) : K("", !0)]),
						_: 1
					})) : K("", !0),
					n("div", mW, [L(V(q), { onClick: r[4] ||= (e) => a.value = !1 }, {
						default: N(() => [z(U(V(y)("rechnungswerk", "Abbrechen")), 1)]),
						_: 1
					}), L(V(q), {
						variant: "primary",
						disabled: u.value || !v.value,
						onClick: x
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "Anlegen")), 1)]),
						_: 1
					}, 8, ["disabled"])])
				])]),
				_: 1
			}, 8, ["name"])) : K("", !0),
			L(f6, {
				open: g.value !== null,
				name: V(y)("rechnungswerk", "API-Schlüssel widerrufen"),
				message: V(y)("rechnungswerk", "Programme mit diesem Schlüssel verlieren sofort den Zugang. Widerrufen lässt sich ein Schlüssel nicht rückgängig machen. Fortfahren?"),
				confirmLabel: V(y)("rechnungswerk", "Widerrufen"),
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
}), [["__scopeId", "data-v-079e17d1"]]), _W = se("/apps/rechnungswerk/api/v1/settings/mcp"), vW = {
	async get() {
		return (await dr.get(_W)).data;
	},
	async setSwitchedOn(e) {
		return (await dr.put(_W, { switchedOn: e })).data;
	},
	async setKeyDays(e) {
		return (await dr.put(_W, { keyDays: e })).data;
	},
	async blockAccess(e) {
		return (await dr.post(`${_W}/accesses/${e}/block`)).data;
	},
	async unblockAccess(e) {
		return (await dr.post(`${_W}/accesses/${e}/unblock`)).data;
	}
}, yW = { class: "mcp" }, bW = { class: "mcp__hint" }, xW = { class: "mcp__hint mcp__hint--small" }, SW = {
	class: "mcp__link",
	href: "https://github.com/cpcMomentum/rechnungswerk/blob/main/docs/mcp.md",
	target: "_blank",
	rel: "noopener noreferrer"
}, CW = { class: "mcp__subheading" }, wW = { class: "mcp__row" }, TW = { class: "mcp__hint mcp__hint--small" }, EW = { class: "mcp__subheading" }, eG = {
	key: 5,
	class: "mcp__hint"
}, tG = {
	key: 6,
	class: "mcp__scroll"
}, nG = { class: "mcp__table" }, rG = { scope: "col" }, iG = { scope: "col" }, aG = { scope: "col" }, oG = { scope: "col" }, sG = { scope: "col" }, cG = { class: "hidden-visually" }, lG = { scope: "row" }, uG = { class: "mcp__sub" }, dG = {
	key: 0,
	class: "mcp__blocked"
}, fG = { class: "mcp__hint mcp__hint--small" }, pG = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "McpSettings",
	setup(e) {
		let t = T(null), r = T(!1), i = T(""), a = T(!1), o = T(""), s = T(""), c = T("");
		async function u(e) {
			r.value = !0, o.value = "";
			try {
				t.value = await vW.setSwitchedOn(e);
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
					t.value = await vW.setKeyDays(e), s.value = String(t.value.keyDays);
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
				t.value = n ? await vW.blockAccess(e.id) : await vW.unblockAccess(e.id);
			} catch (e) {
				o.value = d(e);
			} finally {
				r.value = !1;
			}
		}
		return yr(async function() {
			try {
				t.value = await vW.get(), s.value = String(t.value.keyDays);
			} catch (e) {
				e.response?.status === 403 ? a.value = !0 : i.value = y("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}), (e, d) => (J(), B("div", yW, [
			n("p", bW, U(V(y)("rechnungswerk", "Claude kann RechnungsWerk über MCP lesen, Rechnungsentwürfe anlegen, festschreiben, stornieren und versenden, immer mit den Rechten der angemeldeten Person. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			a.value ? (J(), R(V(Q), {
				key: 0,
				type: "info",
				text: V(y)("rechnungswerk", "Diesen Bereich verwalten Nextcloud-Server-Administratoren.")
			}, null, 8, ["text"])) : K("", !0),
			i.value ? (J(), R(V(Q), {
				key: 1,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : K("", !0),
			t.value ? (J(), B(I, { key: 2 }, [
				t.value.licensed ? K("", !0) : (J(), R(V(Q), {
					key: 0,
					type: "info"
				}, {
					default: N(() => [n("p", null, U(V(y)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von Claude ab, die Einstellungen bleiben gespeichert.")), 1), L(tx)]),
					_: 1
				})),
				L(V(tr), {
					modelValue: t.value.switchedOn,
					disabled: r.value || !t.value.licensed && !t.value.switchedOn,
					type: "switch",
					"onUpdate:modelValue": u
				}, {
					default: N(() => [z(U(V(y)("rechnungswerk", "MCP-Endpunkt eingeschaltet")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				o.value ? (J(), R(V(Q), {
					key: 1,
					type: "error",
					text: o.value
				}, null, 8, ["text"])) : K("", !0),
				t.value.switchedOn && t.value.ready ? (J(), R(V(Q), {
					key: 2,
					type: "success"
				}, {
					default: N(() => [n("p", null, U(V(y)("rechnungswerk", "Der Endpunkt ist eingerichtet. In Claude wird diese Adresse eingetragen:")), 1), n("p", null, [n("code", null, U(t.value.resourceUrl), 1)])]),
					_: 1
				})) : t.value.switchedOn && t.value.problems.length ? (J(), R(V(Q), {
					key: 3,
					type: "warning"
				}, {
					default: N(() => [(J(!0), B(I, null, l(t.value.problems, (e) => (J(), B("p", {
						key: e,
						class: "mcp__problem"
					}, U(e), 1))), 128))]),
					_: 1
				})) : K("", !0),
				n("p", xW, [z(U(V(y)("rechnungswerk", "Für Schlüssel ist kein occ nötig: Die Endpunkt-URL wird beim Einschalten automatisch gesetzt, und die Nutzer erzeugen ihre Schlüssel selbst in RechnungsWerk unter Einstellungen › KI-Zugriff. Nur die zugelassenen oidc-Clients für claude.ai werden weiterhin per occ eingetragen. Die Schritte stehen in der Anleitung.")) + " ", 1), n("a", SW, U(V(y)("rechnungswerk", "Anleitung öffnen")), 1)]),
				n("h4", CW, U(V(y)("rechnungswerk", "Gültigkeit neuer Schlüssel")), 1),
				c.value ? (J(), R(V(Q), {
					key: 4,
					type: "error",
					text: c.value
				}, null, 8, ["text"])) : K("", !0),
				n("div", wW, [L(V(yn), {
					id: "mcp-key-days",
					modelValue: s.value,
					"onUpdate:modelValue": d[0] ||= (e) => s.value = e,
					class: "mcp__days",
					type: "number",
					min: t.value.minKeyDays,
					max: t.value.maxKeyDays,
					labelOutside: !0,
					label: V(y)("rechnungswerk", "Gültigkeit neuer Schlüssel (Tage)"),
					disabled: r.value
				}, null, 8, [
					"modelValue",
					"min",
					"max",
					"label",
					"disabled"
				]), L(V(q), {
					disabled: r.value || s.value === String(t.value.keyDays),
					onClick: f
				}, {
					default: N(() => [z(U(V(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				n("p", TW, U(V(y)("rechnungswerk", "Zwischen {min} und {max} Tagen. Gilt für Schlüssel, die danach erzeugt werden.", {
					min: String(t.value.minKeyDays),
					max: String(t.value.maxKeyDays)
				})), 1),
				n("h4", EW, U(V(y)("rechnungswerk", "Zugänge")), 1),
				t.value.accesses.length === 0 ? (J(), B("p", eG, U(V(y)("rechnungswerk", "Noch keine Verbindungen.")), 1)) : (J(), B("div", tG, [n("table", nG, [n("thead", null, [n("tr", null, [
					n("th", rG, U(V(y)("rechnungswerk", "Person")), 1),
					n("th", iG, U(V(y)("rechnungswerk", "Seit")), 1),
					n("th", aG, U(V(y)("rechnungswerk", "Zuletzt benutzt")), 1),
					n("th", oG, U(V(y)("rechnungswerk", "Status")), 1),
					n("th", sG, [n("span", cG, U(V(y)("rechnungswerk", "Aktionen")), 1)])
				])]), n("tbody", null, [(J(!0), B(I, null, l(t.value.accesses, (e) => (J(), B("tr", { key: e.id }, [
					n("th", lG, [z(U(e.displayName) + " ", 1), n("span", uG, U(p(e)), 1)]),
					n("td", null, U(V(cI)(e.firstSeen)), 1),
					n("td", null, U(V(cI)(e.lastUsed)), 1),
					n("td", null, [e.blockedAt === null ? (J(), B(I, { key: 1 }, [z(U(V(y)("rechnungswerk", "Aktiv")), 1)], 64)) : (J(), B("span", dG, U(V(y)("rechnungswerk", "Gesperrt")), 1))]),
					n("td", null, [e.blockedAt === null ? (J(), R(V(q), {
						key: 1,
						disabled: r.value,
						onClick: (t) => m(e, !0)
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "Sperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : (J(), R(V(q), {
						key: 0,
						disabled: r.value,
						onClick: (t) => m(e, !1)
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "Entsperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"]))])
				]))), 128))])])])),
				n("p", fG, U(V(y)("rechnungswerk", "Alle Zugänge auf einmal sperrst du, indem du den MCP-Endpunkt ausschaltest.")), 1)
			], 64)) : K("", !0)
		]));
	}
}), [["__scopeId", "data-v-53604882"]]), mG = () => sm("/license"), hG = (e) => lm("/license", { key: e }), gG = () => Z("/license/trial", {}), _G = () => Z("/license/refresh", {}), vG = () => um("/license"), yG = { class: "rw-werkplus" }, bG = { class: "rw-hint" }, xG = ["href"], SG = { key: 0 }, CG = { key: 1 }, wG = ["href"], TG = {
	key: 6,
	class: "rw-werkplus__facts"
}, EG = {
	key: 7,
	class: "rw-hint"
}, eK = {
	key: 8,
	class: "rw-field"
}, tK = ["placeholder"], nK = {
	key: 9,
	class: "rw-hint"
}, rK = { class: "rw-werkplus__actions" }, iK = { class: "rw-werkplus__privacy" }, aK = { class: "rw-werkplus__label" }, oK = { class: "rw-hint" }, sK = { class: "rw-hint" }, cK = { class: "rw-hint" }, lK = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "WerkPlusSettings",
	setup(e) {
		let t = gm(), r = T(null), i = T(""), a = T(!1), o = T(""), s = T(""), c = T(""), l = T(""), u = T(""), d = T(!1), f = T(!1), p = ["TRIAL_ALREADY_USED"], m = j(() => r.value?.canManage === !0 && !r.value.storeTooNew), h = j(() => r.value?.state === "valid" || r.value?.state === "grace"), g = j(() => r.value?.trial === !0 && h.value), _ = j(() => r.value?.trialEnded === !0 || r.value?.trial === !0 && r.value.state === "expired"), v = j(() => r.value?.tier === "werkplus" ? r.value.trial ? y("rechnungswerk", "WerkPlus – Testzeitraum") : "WerkPlus" : y("rechnungswerk", "Frei")), ee = j(() => {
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
				r.value = await mG(), o.value = "";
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
			return u.value = "", C(() => hG(i.value.trim()));
		}
		function re() {
			return f.value = !1, u.value = "", C(async () => {
				let e = await gG();
				return u.value = e.key, e.status;
			});
		}
		function E() {
			return C(_G);
		}
		function ie() {
			return d.value = !1, u.value = "", C(vG);
		}
		return yr(S), (e, p) => (J(), B("div", yG, [
			n("p", bG, [z(U(V(y)("rechnungswerk", "Mit einem WerkPlus-Schlüssel schaltet RechnungsWerk zusätzliche Funktionen frei. Ohne Schlüssel bleibt alles, wie es ist.")) + " " + U(V(y)("rechnungswerk", "Der Schlüssel gilt für alle Werk-Apps dieser Nextcloud und muss nur in einer davon eingetragen werden.")) + " ", 1), V(t).features ? (J(), B("a", {
				key: 0,
				class: "rw-werkplus__link",
				href: V(t).features,
				target: "_blank",
				rel: "noopener noreferrer"
			}, U(V(y)("rechnungswerk", "Welche Funktionen WerkPlus bietet")), 9, xG)) : K("", !0)]),
			o.value ? (J(), R(V(Q), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : K("", !0),
			r.value ? (J(), B(I, { key: 1 }, [
				r.value.storeTooNew ? (J(), R(V(Q), {
					key: 0,
					type: "warning",
					text: V(y)("rechnungswerk", "Eine andere Werk-App hat die Lizenz in einem neueren Format gespeichert. Bitte aktualisiere RechnungsWerk.")
				}, null, 8, ["text"])) : K("", !0),
				te.value ? (J(), R(V(Q), {
					key: 1,
					type: te.value.type,
					text: te.value.text
				}, null, 8, ["type", "text"])) : K("", !0),
				u.value ? (J(), R(V(Q), {
					key: 2,
					type: "success",
					class: "rw-werkplus__trial-key"
				}, {
					default: N(() => [
						h.value ? (J(), B("p", SG, U(V(y)("rechnungswerk", "Der Testzeitraum läuft. Das ist dein WerkPlus-Schlüssel:")), 1)) : (J(), B("p", CG, U(V(y)("rechnungswerk", "Der Testzeitraum ist gestartet, die Lizenz konnte aber noch nicht geprüft werden. Mit „Jetzt prüfen“ versuchst du es erneut. Das ist dein WerkPlus-Schlüssel:")), 1)),
						n("p", null, [n("code", null, U(u.value), 1)]),
						n("p", null, U(V(y)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er ist hinterlegt, wird aber nur jetzt vollständig angezeigt.")), 1)
					]),
					_: 1
				})) : K("", !0),
				l.value ? (J(), R(V(Q), {
					key: 3,
					type: "info",
					text: l.value
				}, null, 8, ["text"])) : K("", !0),
				s.value ? (J(), R(V(Q), {
					key: 4,
					type: "error"
				}, {
					default: N(() => [n("p", null, U(s.value), 1), c.value === "TRIAL_UNAVAILABLE" && V(t).trial ? (J(), B("a", {
						key: 0,
						class: "rw-werkplus__link",
						href: V(t).trial,
						target: "_blank",
						rel: "noopener noreferrer"
					}, U(V(y)("rechnungswerk", "Testzeitraum auf werkwolke.de")), 9, wG)) : K("", !0)]),
					_: 1
				})) : r.value.lastError && !_.value ? (J(), R(V(Q), {
					key: 5,
					type: "warning",
					text: r.value.lastError.message
				}, null, 8, ["text"])) : K("", !0),
				r.value.keySet ? (J(), B("dl", TG, [
					n("dt", null, U(V(y)("rechnungswerk", "Tarif")), 1),
					n("dd", null, U(v.value), 1),
					g.value && r.value.licenseValidUntil ? (J(), B(I, { key: 0 }, [n("dt", null, U(V(y)("rechnungswerk", "Testzeitraum läuft bis")), 1), n("dd", null, U(ne(r.value.licenseValidUntil)) + " (" + U(x.value) + ")", 1)], 64)) : !r.value.trial && r.value.licenseValidUntil && h.value ? (J(), B(I, { key: 1 }, [function(e) {
						return new Date(e).getTime() <= Date.now();
					}(r.value.licenseValidUntil) ? (J(), B(I, { key: 0 }, [n("dt", null, U(V(y)("rechnungswerk", "Laufzeit")), 1), n("dd", null, U(V(y)("rechnungswerk", "abgelaufen, Karenz bis {date}", { date: r.value.graceUntil ? ne(r.value.graceUntil) : "" })), 1)], 64)) : (J(), B(I, { key: 1 }, [n("dt", null, U(V(y)("rechnungswerk", "Laufzeit bis")), 1), n("dd", null, U(ne(r.value.licenseValidUntil)), 1)], 64))], 64)) : K("", !0),
					r.value.licensedEmployees ? (J(), B(I, { key: 2 }, [n("dt", null, U(V(y)("rechnungswerk", "Lizenzierte Mitarbeitende")), 1), n("dd", null, U(r.value.licensedEmployees), 1)], 64)) : K("", !0),
					n("dt", null, U(V(y)("rechnungswerk", "Letzte erfolgreiche Prüfung")), 1),
					n("dd", null, U(r.value.lastCheckAt ? function(e) {
						return new Date(e).toLocaleString();
					}(r.value.lastCheckAt) : V(y)("rechnungswerk", "noch keine")), 1),
					n("dt", null, U(V(y)("rechnungswerk", "Schlüssel")), 1),
					n("dd", null, U(r.value.keyHint), 1)
				])) : K("", !0),
				!r.value.canManage && !r.value.storeTooNew ? (J(), B("p", EG, U(V(y)("rechnungswerk", "Den Schlüssel können nur Nextcloud-Admins eintragen oder entfernen, weil er für alle Werk-Apps dieser Nextcloud gilt.")), 1)) : K("", !0),
				m.value ? (J(), B("label", eK, [n("span", null, U(V(y)("rechnungswerk", "WerkPlus-Schlüssel")), 1), Y(n("input", {
					"onUpdate:modelValue": p[0] ||= (e) => i.value = e,
					class: "rw-input",
					type: "text",
					autocomplete: "off",
					spellcheck: "false",
					placeholder: r.value.keySet ? V(y)("rechnungswerk", "gespeichert, leer lassen") : "wp_…"
				}, null, 8, tK), [[D, i.value]])])) : K("", !0),
				b.value ? (J(), B("p", nK, U(V(y)("rechnungswerk", "Mit dem Kauf bekommst du einen eigenen Schlüssel. Trage ihn hier ein, er ersetzt den Testschlüssel.")), 1)) : K("", !0),
				n("div", rK, [
					m.value ? (J(), R(V(q), {
						key: 0,
						variant: "primary",
						disabled: a.value || !i.value.trim() && !r.value.keySet,
						onClick: w
					}, {
						default: N(() => [z(U(r.value.keySet ? V(y)("rechnungswerk", "Speichern und prüfen") : V(y)("rechnungswerk", "Schlüssel prüfen und speichern")), 1)]),
						_: 1
					}, 8, ["disabled"])) : K("", !0),
					m.value && !r.value.keySet ? (J(), R(V(q), {
						key: 1,
						disabled: a.value,
						onClick: p[1] ||= (e) => f.value = !0
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "30 Tage testen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : K("", !0),
					ee.value && V(t).buy ? (J(), R(V(q), {
						key: 2,
						href: V(t).buy,
						target: "_blank"
					}, {
						default: N(() => [z(U(ee.value), 1)]),
						_: 1
					}, 8, ["href"])) : K("", !0),
					r.value.keySet && !r.value.storeTooNew ? (J(), R(V(q), {
						key: 3,
						disabled: a.value,
						onClick: E
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "Jetzt prüfen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : K("", !0),
					m.value && r.value.keySet ? (J(), R(V(q), {
						key: 4,
						variant: "tertiary",
						disabled: a.value,
						onClick: p[2] ||= (e) => d.value = !0
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "Schlüssel entfernen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : K("", !0)
				]),
				n("div", iK, [
					n("span", aK, U(V(y)("rechnungswerk", "Was an WerkPlus übertragen wird")), 1),
					n("p", oK, U(V(y)("rechnungswerk", "Eine aus dieser Nextcloud abgeleitete Kennung, die Versionen der aktivierten Werk-Apps und, sobald vorhanden, der Schlüssel. Nicht übertragen werden Rechnungen, Kunden oder andere Belegdaten, Personendaten, Nextcloud-Benutzer- oder Datei-IDs.")), 1),
					n("p", sK, U(V(y)("rechnungswerk", "Die Lizenz wird auf diesem Server geprüft. Ist WerkPlus nicht erreichbar, arbeitet RechnungsWerk normal weiter.")), 1),
					n("p", cK, [z(U(V(y)("rechnungswerk", "Kennung dieser Nextcloud:")) + " ", 1), n("code", null, U(r.value.instanceUuid), 1)])
				])
			], 64)) : K("", !0),
			L(f6, {
				open: f.value,
				name: V(y)("rechnungswerk", "WerkPlus 30 Tage testen"),
				message: V(y)("rechnungswerk", "Der Testzeitraum läuft 30 Tage, braucht keine Zahlungsdaten, gilt für alle Werk-Apps dieser Nextcloud und ist je Nextcloud nur einmal möglich. Jetzt starten?"),
				confirmLabel: V(y)("rechnungswerk", "Testzeitraum starten"),
				onClose: p[3] ||= (e) => f.value = !1,
				onConfirm: re
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(f6, {
				open: d.value,
				name: V(y)("rechnungswerk", "WerkPlus-Schlüssel entfernen"),
				message: V(y)("rechnungswerk", "Der Schlüssel wird für alle Werk-Apps dieser Nextcloud entfernt, sie arbeiten danach im freien Umfang. Den Schlüssel kannst du jederzeit wieder eintragen. Fortfahren?"),
				confirmLabel: V(y)("rechnungswerk", "Entfernen"),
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
function uK(e) {
	if (typeof e != "string") return null;
	let t = e.trim().replace(/^#/, "");
	if (t.length === 3 && (t = t.split("").map((e) => e + e).join("")), !/^[0-9a-fA-F]{6}$/.test(t)) return null;
	let n = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, r = parseInt(t, 16);
	return .2126 * n(r >> 16 & 255) + .7152 * n(r >> 8 & 255) + .0722 * n(r & 255);
}
function dK(e, t) {
	let [n, r] = e > t ? [e, t] : [t, e];
	return (n + .05) / (r + .05);
}
// src/utils/invoiceNumber.ts
function fK(e, t, n, r, i) {
	return e.replace(/\{YYYY\}/g, String(n).padStart(4, "0")).replace(/\{YY\}/g, String(n % 100).padStart(2, "0")).replace(/\{MM\}/g, String(r).padStart(2, "0")).replace(/\{DD\}/g, String(i).padStart(2, "0")).replace(/\{(#+)\}/g, (e, n) => String(t).padStart(n.length, "0"));
}
// src/utils/fileName.ts
var pK = {
	ä: "ae",
	ö: "oe",
	ü: "ue",
	ß: "ss",
	Ä: "Ae",
	Ö: "Oe",
	Ü: "Ue"
};
function mK(e, t) {
	let n = (e) => String(e).padStart(2, "0"), r = {
		"{nummer}": t.nummer,
		"{YYYY}": String(t.date.getFullYear()),
		"{MM}": n(t.date.getMonth() + 1),
		"{DD}": n(t.date.getDate()),
		"{kunde}": t.kunde.replace(/[äöüßÄÖÜ]/g, (e) => pK[e] ?? e),
		"{typ}": t.typ
	}, i = e.replace(/\{nummer\}|\{YYYY\}|\{MM\}|\{DD\}|\{kunde\}|\{typ\}/g, (e) => r[e]);
	return ((i = i.replace(/[/\\:*?"<>|]/g, "-").replace(/\s+/g, " ").replace(/^[\s.]+|[\s.]+$/g, "").slice(0, 120)) || "rechnung-1") + ".pdf";
}
// src/utils/settingsAccess.ts
var hK = ["mcp"], gK = { class: "rw-view rw-view--narrow" }, _K = { class: "rw-settings-title" }, vK = {
	key: 0,
	class: "rw-settingspage"
}, yK = { class: "rw-settingspage__content" }, bK = { class: "rw-section" }, xK = { class: "rw-field" }, SK = { class: "rw-field" }, CK = { class: "rw-form-row" }, wK = { class: "rw-field" }, TK = { class: "rw-field" }, EK = { class: "rw-form-row" }, eq = { class: "rw-field" }, tq = ["placeholder"], nq = { class: "rw-field" }, rq = ["placeholder"], iq = { class: "rw-form-row" }, aq = { class: "rw-field" }, oq = ["placeholder"], sq = { class: "rw-field" }, cq = ["placeholder"], lq = { class: "rw-field" }, uq = ["placeholder"], dq = { class: "rw-hint" }, fq = { class: "rw-form-row" }, pq = { class: "rw-field" }, mq = { class: "rw-field" }, hq = { class: "rw-field" }, gq = { class: "rw-hint" }, _q = { class: "rw-field" }, vq = ["value"], yq = { class: "rw-hint" }, bq = { class: "rw-section" }, xq = { class: "rw-form-row" }, Sq = { class: "rw-field" }, Cq = { class: "rw-field" }, wq = { class: "rw-field" }, Tq = { class: "rw-hint" }, Eq = { class: "rw-field" }, eJ = ["placeholder"], tJ = { class: "rw-form-row" }, nJ = { class: "rw-field" }, rJ = { class: "rw-field" }, iJ = { class: "rw-hint" }, aJ = { class: "rw-section" }, oJ = { class: "rw-field rw-field--inline" }, sJ = { class: "rw-accent" }, cJ = ["aria-label"], lJ = { class: "rw-field" }, uJ = { class: "rw-accent-preview" }, dJ = { class: "rw-hint" }, fJ = {
	key: 0,
	class: "rw-hint"
}, pJ = { class: "rw-field" }, mJ = { class: "rw-logo" }, hJ = ["src", "alt"], gJ = {
	key: 1,
	class: "rw-logo__empty"
}, _J = { class: "rw-logo__actions" }, vJ = { class: "rw-hint" }, yJ = { class: "rw-field" }, bJ = { class: "rw-hint" }, xJ = { class: "rw-field" }, SJ = { class: "rw-hint" }, CJ = { class: "rw-field" }, wJ = ["placeholder"], TJ = { class: "rw-hint" }, EJ = { class: "rw-section" }, eY = { class: "rw-field" }, tY = { class: "rw-hint" }, nY = { class: "rw-field" }, rY = { class: "rw-hint" }, iY = { class: "rw-field rw-reset-mode" }, aY = { class: "rw-hint" }, oY = { class: "rw-section" }, sY = { class: "rw-field" }, cY = { class: "rw-hint" }, lY = { class: "rw-field rw-reset-mode" }, uY = { class: "rw-hint" }, dY = { class: "rw-section" }, fY = { class: "rw-field" }, pY = { class: "rw-hint" }, mY = { class: "rw-section" }, hY = {
	key: 0,
	class: "rw-field"
}, gY = ["placeholder"], _Y = { class: "rw-hint" }, vY = {
	key: 1,
	class: "rw-field tax-rate-field"
}, yY = ["value"], bY = { class: "rw-field" }, xY = ["onUpdate:modelValue", "aria-label"], SY = ["onUpdate:modelValue", "placeholder"], CY = { class: "rw-hint" }, wY = { class: "rw-field" }, TY = ["placeholder"], EY = { class: "rw-section" }, eX = { class: "rw-field rw-field--narrow" }, tX = { class: "rw-hint" }, nX = { class: "rw-section" }, rX = { class: "rw-field" }, iX = { class: "rw-hint" }, aX = { class: "rw-form-row" }, oX = { class: "rw-field" }, sX = { class: "rw-field" }, cX = { class: "rw-section" }, lX = { class: "rw-field" }, uX = { class: "rw-archive-folder" }, dX = {
	key: 0,
	class: "rw-archive-folder__path"
}, fX = {
	key: 1,
	class: "rw-archive-folder__empty"
}, pX = { class: "rw-field" }, mX = ["placeholder"], hX = { class: "rw-hint" }, gX = { class: "rw-section" }, _X = { class: "rw-hint" }, vX = { class: "rw-form-row" }, yX = { class: "rw-field" }, bX = { class: "rw-field rw-field--narrow" }, xX = { class: "rw-field rw-field--narrow" }, SX = { value: "none" }, CX = { class: "rw-form-row" }, wX = { class: "rw-field" }, TX = { class: "rw-field" }, EX = ["placeholder"], eZ = { class: "smtp-test" }, tZ = { class: "rw-section" }, nZ = { class: "rw-hint" }, rZ = { class: "rw-form-row" }, iZ = { class: "rw-field" }, aZ = { class: "rw-field rw-field--narrow" }, oZ = { class: "rw-field rw-field--narrow" }, sZ = { class: "rw-form-row" }, cZ = { class: "rw-field" }, lZ = { class: "rw-field" }, uZ = ["placeholder"], dZ = { class: "rw-section" }, fZ = { class: "rw-hint" }, pZ = { class: "rw-section" }, mZ = { class: "rw-hint rw-access-intro" }, hZ = { class: "rw-access-group" }, gZ = { class: "rw-access-label" }, _Z = { class: "rw-hint rw-access-desc" }, vZ = { class: "rw-access-group" }, yZ = { class: "rw-access-label" }, bZ = { class: "rw-hint rw-access-desc" }, xZ = { class: "rw-section" }, SZ = { class: "rw-section" }, CZ = {
	key: 0,
	class: "rw-section"
}, wZ = { class: "rw-action-bar" }, TZ = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "SettingsView",
	setup(e) {
		let t = gs(), r = T0(), i = ch(), a = lh(), o = (e) => function(e, t) {
			return !hK.includes(e) || t?.isNextcloudAdmin === !0;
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
		}, f = g0.map((e) => ({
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
						icon: dV
					},
					{
						key: "bank",
						label: y("rechnungswerk", "Bankverbindung"),
						icon: gV
					},
					{
						key: "branding",
						label: y("rechnungswerk", "Branding"),
						icon: xV
					}
				]
			},
			{
				label: y("rechnungswerk", "Belege"),
				items: [
					{
						key: "rechnungsnummer",
						label: y("rechnungswerk", "Rechnungsnummer"),
						icon: op
					},
					{
						key: "angebotsnummer",
						label: y("rechnungswerk", "Angebotsnummer"),
						icon: EV
					},
					{
						key: "dateiname",
						label: y("rechnungswerk", "PDF-Dateiname"),
						icon: Eu
					},
					{
						key: "texte",
						label: y("rechnungswerk", "Standardtexte"),
						icon: iH
					}
				]
			},
			{
				label: y("rechnungswerk", "Buchhaltung"),
				items: [{
					key: "steuer",
					label: y("rechnungswerk", "Steuer"),
					icon: lH
				}, {
					key: "zahlung",
					label: y("rechnungswerk", "Zahlung"),
					icon: mH
				}]
			},
			{
				label: y("rechnungswerk", "Versand"),
				items: [
					{
						key: "versand",
						label: y("rechnungswerk", "Versand"),
						icon: yH
					},
					{
						key: "smtp",
						label: y("rechnungswerk", "Eigenes SMTP-Konto"),
						icon: wH
					},
					{
						key: "datev",
						label: y("rechnungswerk", "DATEV-Rückmeldung"),
						icon: nU
					}
				]
			},
			{
				label: y("rechnungswerk", "Ablage & Zugriff"),
				items: [{
					key: "ablage",
					label: y("rechnungswerk", "Ablage in Nextcloud"),
					icon: sU
				}, {
					key: "zugriff",
					label: y("rechnungswerk", "Zugriff & Administration"),
					icon: fU
				}]
			},
			{
				label: y("rechnungswerk", "Lizenz"),
				items: [
					{
						key: "werkplus",
						label: y("rechnungswerk", "WerkPlus"),
						icon: _U
					},
					{
						key: "apikeys",
						label: y("rechnungswerk", "API-Schlüssel"),
						icon: SU
					},
					{
						key: "mcp",
						label: y("rechnungswerk", "KI-Zugriff über MCP"),
						icon: TF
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
			ne.value = e, await _n(), S.value?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}
		let re = T(!1), E = T(!1), ie = T(!1), ae = T(!1), O = T(!1), oe = T(0), se = T((/* @__PURE__ */ new Date()).getFullYear()), ce = T((/* @__PURE__ */ new Date()).getMonth() + 1), le = T((/* @__PURE__ */ new Date()).getDate()), ue = T(null), de = T(0), k = T(null), fe = T(null), pe = j(() => c.value?.accentColor || "#2c3e50"), me = j(() => ({
			background: pe.value,
			color: function(e) {
				let t = uK(e);
				return t === null ? "#000000" : dK(t, 1) >= dK(t, 0) ? "#ffffff" : "#000000";
			}(pe.value)
		})), he = j(() => function(e) {
			let t = uK(e);
			return t !== null && dK(t, 1) < 4.5;
		}(pe.value));
		function ge(e) {
			c.value && (c.value.accentColor = e ?? null);
		}
		let A = T([]), M = T([]), _e = T([]), ve = T(!1), ye = T(!1), be = T(""), xe = null, Se = T(""), Ce = T(""), we = T(!1), Te = T(""), P = T(!1), Ee = T(!1), et = j(() => c.value?.logoFileId ? S0(c.value.logoFileId) : ""), tt = j(() => ve.value ? y("rechnungswerk", "Suche läuft\xA0…") : be.value.trim().length < 2 ? y("rechnungswerk", "Tippe einen Namen (mind. 2 Zeichen), um Nutzer oder Gruppen zu finden.") : y("rechnungswerk", "Keine Treffer.")), nt = j(() => c.value?.numberResetMode === "continuous" || se.value === ue.value ? oe.value : 0), rt = j(() => nt.value + 1), it = j(() => {
			if (!c.value) return "";
			let e = fe.value && fe.value > 0 ? fe.value : rt.value;
			return fK(c.value.numberFormat || "RE-{YYYY}-{####}", e, se.value, ce.value, le.value);
		}), F = j(() => {
			if (!c.value) return "";
			let e = c.value.quoteNumberResetMode === "continuous" || se.value === k.value ? de.value : 0;
			return fK(c.value.quoteNumberFormat || "AN-{YYYY}-{####}", e + 1, se.value, ce.value, le.value);
		}), at = j(() => c.value ? mK(c.value.fileNameFormat || "{nummer}", {
			nummer: it.value,
			date: /* @__PURE__ */ new Date(),
			kunde: "Muster GmbH",
			typ: "Rechnung"
		}) : "");
		yr(async () => {
			try {
				await r.fetch(), ct();
				let e = await ah();
				A.value = ot(e.admins), M.value = ot(e.users);
			} catch (e) {
				Et(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function ot(e) {
			return e.map((e) => ({
				id: e,
				type: e.startsWith("group:") ? "group" : "user",
				displayName: e.replace(/^(user|group):/, "")
			}));
		}
		function st(e) {
			be.value = e, xe && clearTimeout(xe), e.trim().length < 2 ? (_e.value = [], ve.value = !1) : (ve.value = !0, xe = setTimeout(async () => {
				try {
					_e.value = await sh(e.trim());
				} catch {
					_e.value = [];
				} finally {
					ve.value = !1;
				}
			}, 300));
		}
		function ct() {
			let e = r.settings;
			if (e) {
				oe.value = e.numberCounter, ue.value = e.numberCounterYear, de.value = e.quoteNumberCounter, k.value = e.quoteNumberCounterYear;
				{
					let t = e.numberResetMode === "continuous" || se.value === e.numberCounterYear ? e.numberCounter : 0;
					fe.value = t + 1;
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
		function ht(e) {
			c.value && e !== c.value.numberResetMode && (e === "continuous" ? ae.value = !0 : c.value.numberResetMode = "yearly");
		}
		function _t() {
			ae.value = !1, c.value && (c.value.numberResetMode = "continuous");
		}
		function vt(e) {
			c.value && e !== c.value.quoteNumberResetMode && (e === "continuous" ? O.value = !0 : c.value.quoteNumberResetMode = "yearly");
		}
		function yt() {
			O.value = !1, c.value && (c.value.quoteNumberResetMode = "continuous");
		}
		async function bt() {
			let e;
			try {
				e = await wh(y("rechnungswerk", "Zielordner für die Ablage wählen")).setMultiSelect(!1).setMimeTypeFilter(["httpd/unix-directory"]).allowDirectories(!0).addButton({
					label: y("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof xh) return;
				Et(e, y("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				te.value = !0, ne.value = "";
				try {
					let t = await C0(e);
					c.value && (c.value.archiveFolderId = t.archiveFolderId), b.value = t.archiveFolderPath;
				} catch (e) {
					Et(e, y("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				} finally {
					te.value = !1;
				}
			}
		}
		async function xt() {
			te.value = !0, ne.value = "";
			try {
				await w0(), c.value && (c.value.archiveFolderId = null, c.value.archiveEnabled = !1), b.value = null;
			} catch (e) {
				Et(e, y("rechnungswerk", "Zielordner konnte nicht entfernt werden."));
			} finally {
				te.value = !1;
			}
		}
		async function St() {
			let e;
			try {
				e = await wh(y("rechnungswerk", "Firmenlogo wählen")).setMultiSelect(!1).setMimeTypeFilter([
					"image/png",
					"image/jpeg",
					"image/gif"
				]).addButton({
					label: y("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof xh) return;
				Et(e, y("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				Ee.value = !0, ne.value = "";
				try {
					let t = await b0(e);
					c.value && (c.value.logoFileId = t.logoFileId);
				} catch (e) {
					Et(e, y("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				} finally {
					Ee.value = !1;
				}
			}
		}
		async function Ct() {
			Ee.value = !0, ne.value = "";
			try {
				await x0(), c.value && (c.value.logoFileId = null);
			} catch (e) {
				Et(e, y("rechnungswerk", "Logo konnte nicht entfernt werden."));
			} finally {
				Ee.value = !1;
			}
		}
		async function wt() {
			if (!c.value) return;
			ne.value = "";
			let e = (c.value.numberFormat || "").trim();
			if (c.value.numberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(e)) {
				C(y("rechnungswerk", "Bei jährlichem Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let t = fe.value;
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
				let t = cv(e.percentInput);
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
				ye.value = !0;
				try {
					let e = { ...c.value };
					e.taxRates = o, t > rt.value && (e.numberCounter = t - 1), delete e.logoFileId, delete e.archiveFolderId, Se.value !== "" && (e.smtpPassword = Se.value), Ce.value !== "" && (e.imapPassword = Ce.value);
					try {
						await r.save(e);
					} catch (e) {
						Et(e, y("rechnungswerk", "Speichern der Einstellungen fehlgeschlagen."));
						return;
					}
					try {
						await oh({
							admins: A.value.map((e) => e.id),
							users: M.value.map((e) => e.id)
						});
					} catch (e) {
						Et(e, y("rechnungswerk", "Einstellungen gespeichert, aber die Zugriffsrechte konnten nicht gespeichert werden. Bitte erneut speichern."));
						return;
					}
					Se.value = "", Ce.value = "", ct();
				} finally {
					ye.value = !1;
				}
			}
		}
		async function Tt() {
			if (c.value?.smtpHost) {
				we.value = !0, Te.value = "";
				try {
					await _0({
						host: c.value.smtpHost,
						port: c.value.smtpPort ?? 587,
						security: c.value.smtpSecurity || "starttls",
						user: c.value.smtpUser ?? "",
						password: Se.value
					}), P.value = !0, Te.value = y("rechnungswerk", "Verbindung erfolgreich.");
				} catch (e) {
					P.value = !1, Te.value = e.message ?? y("rechnungswerk", "Verbindung fehlgeschlagen.");
				} finally {
					we.value = !1;
				}
			}
		}
		function Et(e, t) {
			C(e.message ?? t), console.error("[rechnungswerk] settings:", e);
		}
		return (e, t) => (J(), B("div", gK, [
			n("h2", _K, U(V(y)("rechnungswerk", "Verwaltung")), 1),
			n("div", {
				ref_key: "errorAnchor",
				ref: S
			}, [ne.value ? (J(), R(V(Q), {
				key: 0,
				type: "error",
				text: ne.value
			}, null, 8, ["text"])) : K("", !0)], 512),
			c.value ? (J(), B("div", vK, [L(nI, {
				groups: _.value,
				modelValue: v.value,
				ariaLabel: V(y)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": t[0] ||= (e) => v.value = e
			}, null, 8, [
				"groups",
				"modelValue",
				"ariaLabel"
			]), n("div", yK, [
				Y(n("section", bK, [
					n("h3", null, U(V(y)("rechnungswerk", "Firma")), 1),
					n("label", xK, [n("span", null, U(V(y)("rechnungswerk", "Firmenname")), 1), Y(n("input", {
						"onUpdate:modelValue": t[1] ||= (e) => c.value.companyName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.companyName]])]),
					n("label", SK, [n("span", null, U(V(y)("rechnungswerk", "Adresse")), 1), Y(n("textarea", {
						"onUpdate:modelValue": t[2] ||= (e) => c.value.companyAddress = e,
						class: "rw-input",
						rows: "3"
					}, null, 512), [[D, c.value.companyAddress]])]),
					n("div", CK, [n("label", wK, [n("span", null, U(V(y)("rechnungswerk", "USt-IdNr.")), 1), Y(n("input", {
						"onUpdate:modelValue": t[3] ||= (e) => c.value.vatId = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.vatId]])]), n("label", TK, [n("span", null, U(V(y)("rechnungswerk", "Steuernummer")), 1), Y(n("input", {
						"onUpdate:modelValue": t[4] ||= (e) => c.value.taxNumber = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.taxNumber]])])]),
					n("div", EK, [n("label", eq, [n("span", null, U(V(y)("rechnungswerk", "Registergericht")), 1), Y(n("input", {
						"onUpdate:modelValue": t[5] ||= (e) => c.value.registerCourt = e,
						class: "rw-input",
						type: "text",
						placeholder: V(y)("rechnungswerk", "z. B. Amtsgericht Stuttgart")
					}, null, 8, tq), [[D, c.value.registerCourt]])]), n("label", nq, [n("span", null, U(V(y)("rechnungswerk", "Registernummer")), 1), Y(n("input", {
						"onUpdate:modelValue": t[6] ||= (e) => c.value.registerNumber = e,
						class: "rw-input",
						type: "text",
						placeholder: V(y)("rechnungswerk", "z. B. HRB 12345")
					}, null, 8, rq), [[D, c.value.registerNumber]])])]),
					n("div", iq, [n("label", aq, [n("span", null, U(V(y)("rechnungswerk", "Sitz")), 1), Y(n("input", {
						"onUpdate:modelValue": t[7] ||= (e) => c.value.registeredOffice = e,
						class: "rw-input",
						type: "text",
						placeholder: V(y)("rechnungswerk", "z. B. Stuttgart")
					}, null, 8, oq), [[D, c.value.registeredOffice]])]), n("label", sq, [n("span", null, U(V(y)("rechnungswerk", "Webseite")), 1), Y(n("input", {
						"onUpdate:modelValue": t[8] ||= (e) => c.value.website = e,
						class: "rw-input",
						type: "text",
						placeholder: V(y)("rechnungswerk", "z. B. www.beispiel.de")
					}, null, 8, cq), [[D, c.value.website]])])]),
					n("label", lq, [n("span", null, U(V(y)("rechnungswerk", "Geschäftsführung oder Vorstand")), 1), Y(n("input", {
						"onUpdate:modelValue": t[9] ||= (e) => c.value.management = e,
						class: "rw-input",
						type: "text",
						placeholder: V(y)("rechnungswerk", "z. B. Geschäftsführer: Max Mustermann")
					}, null, 8, uq), [[D, c.value.management]])]),
					n("p", dq, U(V(y)("rechnungswerk", "Pflichtangaben im Fuß: GmbH, UG und AG nennen Sitz, Registergericht und Registernummer, dazu GmbH und UG alle Geschäftsführer, eine AG alle Vorstandsmitglieder und den Vorsitz des Vorstands, jeweils mit ausgeschriebenem Vornamen. Gibt es einen Aufsichtsrat, gehört dessen Vorsitz in den zusätzlichen Text im Fuß. Eine GmbH & Co. KG nennt dort zusätzlich Firma, Sitz, Registergericht, Registernummer und Geschäftsführer der Komplementärin. Eingetragene Kaufleute, OHG und KG nennen Sitz, Registergericht und Registernummer. Der Sitz ist der Ort laut Handelsregister und steht zusätzlich zur Anschrift, auch wenn der Ort derselbe ist. Leere Felder erscheinen nicht auf der Rechnung.")), 1),
					g.value ? K("", !0) : (J(), R(V(Q), {
						key: 0,
						type: "warning",
						heading: V(y)("rechnungswerk", "Deine E-Rechnungen lösen bei Prüfprogrammen einen Fehler aus."),
						text: V(y)("rechnungswerk", "Ohne USt-IdNr. oder Registernummer (z. B. Handelsregister) meldet die Prüfung nach EN 16931 einen Fehler. Steuerlich ist das unschädlich, die Steuernummer reicht als Pflichtangabe. Manche Unternehmen weisen solche Rechnungen aber automatisch zurück. Trage für Rechnungen an Unternehmen deshalb eines der beiden Felder ein. Eine USt-IdNr. kannst du kostenlos beim Bundeszentralamt für Steuern beantragen, auch als Kleinunternehmer.")
					}, null, 8, ["heading", "text"])),
					n("div", fq, [
						n("label", pq, [n("span", null, U(V(y)("rechnungswerk", "Ansprechpartner")), 1), Y(n("input", {
							"onUpdate:modelValue": t[10] ||= (e) => c.value.contactPerson = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[D, c.value.contactPerson]])]),
						n("label", mq, [n("span", null, U(V(y)("rechnungswerk", "Telefon")), 1), Y(n("input", {
							"onUpdate:modelValue": t[11] ||= (e) => c.value.contactPhone = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[D, c.value.contactPhone]])]),
						n("label", hq, [n("span", null, U(V(y)("rechnungswerk", "Kontakt-E-Mail")), 1), Y(n("input", {
							"onUpdate:modelValue": t[12] ||= (e) => c.value.contactEmail = e,
							class: "rw-input",
							type: "email"
						}, null, 512), [[D, c.value.contactEmail]])])
					]),
					n("p", gq, U(V(y)("rechnungswerk", "Ansprechpartner und Kontaktdaten erscheinen auf jeder Rechnung (für Rückfragen des Kunden).")), 1),
					n("label", _q, [n("span", null, U(V(y)("rechnungswerk", "Zeitzone")), 1), Y(n("select", {
						"onUpdate:modelValue": t[13] ||= (e) => h.value = e,
						class: "rw-input"
					}, [(J(!0), B(I, null, l(m.value, (e) => (J(), B("option", {
						key: e.id,
						value: e.id
					}, U(e.label), 9, vq))), 128))], 512), [[x, h.value]])]),
					n("p", yq, U(V(y)("rechnungswerk", "Bestimmt, welcher Tag „heute“ ist: Rechnungsdatum, Jahr der Rechnungsnummer, Fälligkeit und Zahlungsdatum. Automatisch nimmt die Zeitzone des Servers, ist dort keine eingestellt, Europe/Berlin.")), 1)
				], 512), [[er, v.value === "firma"]]),
				Y(n("section", bq, [
					n("h3", null, U(V(y)("rechnungswerk", "Bankverbindung")), 1),
					n("div", xq, [n("label", Sq, [n("span", null, U(V(y)("rechnungswerk", "IBAN")), 1), Y(n("input", {
						"onUpdate:modelValue": t[14] ||= (e) => c.value.iban = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.iban]])]), n("label", Cq, [n("span", null, U(V(y)("rechnungswerk", "BIC")), 1), Y(n("input", {
						"onUpdate:modelValue": t[15] ||= (e) => c.value.bic = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.bic]])])]),
					n("label", wq, [n("span", null, U(V(y)("rechnungswerk", "Bankname")), 1), Y(n("input", {
						"onUpdate:modelValue": t[16] ||= (e) => c.value.bankName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.bankName]])]),
					L(V(tr), {
						type: "switch",
						modelValue: c.value.girocodeEnabled,
						disabled: !c.value.iban && !c.value.girocodeEnabled,
						"onUpdate:modelValue": t[17] ||= (e) => {
							c.value && (c.value.girocodeEnabled = e);
						}
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "Girocode (Bezahl-QR-Code) auf Rechnungen anzeigen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("p", Tq, U(V(y)("rechnungswerk", "Druckt einen EPC-QR-Code neben die Bankverbindung: Kunden scannen ihn mit der Banking-App, Empfänger, Betrag und Verwendungszweck sind vorausgefüllt. Erscheint nur auf Rechnungen zum Überweisen mit positivem Betrag, nicht auf Stornobelegen, Lastschrift- oder Bar-Rechnungen.")), 1),
					V(a) ? (J(), B(I, { key: 0 }, [
						n("h3", null, U(V(y)("rechnungswerk", "SEPA-Lastschrift")), 1),
						n("label", Eq, [n("span", null, U(V(y)("rechnungswerk", "Gläubiger-ID")), 1), Y(n("input", {
							"onUpdate:modelValue": t[18] ||= (e) => c.value.sepaCreditorId = e,
							class: "rw-input",
							type: "text",
							maxlength: "35",
							placeholder: V(y)("rechnungswerk", "z. B. DE98ZZZ09999999999")
						}, null, 8, eJ), [[D, c.value.sepaCreditorId]])]),
						n("div", tJ, [n("label", nJ, [n("span", null, U(V(y)("rechnungswerk", "Vorabankündigung (Kalendertage)")), 1), Y(n("input", {
							"onUpdate:modelValue": t[19] ||= (e) => c.value.sepaPrenoticeDays = e,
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
						]])]), n("label", rJ, [n("span", null, U(V(y)("rechnungswerk", "Einreichungsvorlauf (Bankarbeitstage)")), 1), Y(n("input", {
							"onUpdate:modelValue": t[20] ||= (e) => c.value.sepaLeadDays = e,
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
						n("p", iJ, U(V(y)("rechnungswerk", "Eingezogen wird auf das Konto oben. Die Rechnung kündigt den Einzug an; 14 Tage sind die Regel, kürzer nur, wenn es mit dem Kunden vereinbart ist. Der Vorlauf gibt an, wie viele Bankarbeitstage vor dem Einzugsdatum die Datei bei der Bank sein muss.")), 1)
					], 64)) : K("", !0)
				], 512), [[er, v.value === "bank"]]),
				Y(n("section", aJ, [
					n("h3", null, U(V(y)("rechnungswerk", "Branding")), 1),
					n("div", oJ, [n("span", null, U(V(y)("rechnungswerk", "Akzentfarbe")), 1), n("div", sJ, [L(V(aV), {
						modelValue: pe.value,
						advancedFields: "",
						"onUpdate:modelValue": ge
					}, {
						default: N(() => [n("button", {
							type: "button",
							class: "rw-accent__trigger",
							"aria-label": V(y)("rechnungswerk", "Akzentfarbe") + ": " + pe.value.toUpperCase(),
							style: gt(me.value)
						}, U(pe.value.toUpperCase()), 13, cJ)]),
						_: 1
					}, 8, ["modelValue"]), c.value.accentColor ? (J(), R(V(q), {
						key: 0,
						variant: "tertiary",
						onClick: t[21] ||= (e) => c.value.accentColor = null
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "Zurücksetzen")), 1)]),
						_: 1
					})) : K("", !0)])]),
					n("div", lJ, [
						n("table", uJ, [n("thead", null, [n("tr", { style: gt(me.value) }, [...t[55] ||= [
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
						n("p", dJ, U(V(y)("rechnungswerk", "So erscheint die Kopfzeile der Positionstabelle auf der Rechnung.")), 1),
						he.value ? (J(), B("p", fJ, U(V(y)("rechnungswerk", "Auf dieser Farbe wäre weiße Schrift zu blass, deshalb steht sie schwarz auf der Rechnung. Die Farbe selbst bleibt unverändert.")), 1)) : K("", !0)
					]),
					n("div", pJ, [
						n("span", null, U(V(y)("rechnungswerk", "Firmenlogo")), 1),
						n("div", mJ, [c.value.logoFileId ? (J(), B("img", {
							key: 0,
							src: et.value,
							alt: V(y)("rechnungswerk", "Firmenlogo"),
							class: "rw-logo__preview"
						}, null, 8, hJ)) : (J(), B("span", gJ, U(V(y)("rechnungswerk", "Kein Logo gewählt")), 1)), n("div", _J, [L(V(q), {
							disabled: Ee.value,
							onClick: St
						}, {
							default: N(() => [z(U(c.value.logoFileId ? V(y)("rechnungswerk", "Logo ändern") : V(y)("rechnungswerk", "Logo wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]), c.value.logoFileId ? (J(), R(V(q), {
							key: 0,
							variant: "tertiary",
							disabled: Ee.value,
							onClick: Ct
						}, {
							default: N(() => [z(U(V(y)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : K("", !0)])]),
						n("p", vJ, U(V(y)("rechnungswerk", "Wird oben auf der Rechnung angezeigt. PNG, JPEG oder GIF.")), 1)
					]),
					n("div", yJ, [
						n("span", null, U(V(y)("rechnungswerk", "Position des Logos")), 1),
						(J(), B(I, null, l(u, (e) => L(V(tr), {
							key: e.value,
							type: "radio",
							name: "rw-logo-position",
							value: e.value,
							modelValue: c.value.logoPosition,
							"onUpdate:modelValue": t[22] ||= (e) => {
								c.value && (c.value.logoPosition = e);
							}
						}, {
							default: N(() => [z(U(e.label), 1)]),
							_: 2
						}, 1032, ["value", "modelValue"])), 64)),
						n("p", bJ, U(V(y)("rechnungswerk", "Ohne Logo steht an dieser Stelle der Firmenname.")), 1)
					]),
					n("div", xJ, [
						n("span", null, U(V(y)("rechnungswerk", "Angaben im Infoblock")), 1),
						(J(!0), B(I, null, l(V(f), (e) => (J(), R(V(tr), {
							key: e.value,
							modelValue: !c.value.infoHidden.includes(e.value),
							"onUpdate:modelValue": (t) => function(e, t) {
								c.value && (c.value.infoHidden = oV(c.value.infoHidden, e, t));
							}(e.value, t)
						}, {
							default: N(() => [z(U(e.label), 1)]),
							_: 2
						}, 1032, ["modelValue", "onUpdate:modelValue"]))), 128)),
						n("p", SJ, U(V(y)("rechnungswerk", "Eingeschaltete Angaben erscheinen rechts neben der Anschrift, wenn sie auf der Rechnung ausgefüllt sind. Rechnungsnummer, Datum, Leistungszeitraum und Fälligkeit stehen immer dort. Die USt-IdNr. des Kunden erscheint bei innergemeinschaftlichen Lieferungen und Reverse Charge, wo sie Pflicht ist. In der E-Rechnung bleiben alle Angaben enthalten.")), 1)
					]),
					n("label", CJ, [n("span", null, U(V(y)("rechnungswerk", "Zusätzlicher Text im Fuß")), 1), Y(n("textarea", {
						"onUpdate:modelValue": t[23] ||= (e) => c.value.footerText = e,
						class: "rw-input",
						rows: "2",
						maxlength: "300",
						placeholder: V(y)("rechnungswerk", "z. B. Vorstand: Erika Muster (Vorsitzende), Max Beispiel")
					}, null, 8, wJ), [[D, c.value.footerText]])]),
					n("p", TJ, U(V(y)("rechnungswerk", "Erscheint unter den Firmenangaben im Fuß jeder Seite, etwa für den Vorstand eines Vereins oder den Vorsitz des Aufsichtsrats.")), 1)
				], 512), [[er, v.value === "branding"]]),
				Y(n("section", EJ, [
					n("h3", null, U(V(y)("rechnungswerk", "Rechnungsnummer")), 1),
					n("label", eY, [n("span", null, U(V(y)("rechnungswerk", "Format")), 1), Y(n("input", {
						"onUpdate:modelValue": t[24] ||= (e) => c.value.numberFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.numberFormat]])]),
					n("p", tY, [
						z(U(V(y)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[57] ||= n("br", null, null, -1),
						z(" " + U(V(y)("rechnungswerk", "Vorschau: {preview}", { preview: it.value })), 1)
					]),
					n("label", nY, [n("span", null, U(V(y)("rechnungswerk", "Nächste Rechnungsnummer")), 1), Y(n("input", {
						"onUpdate:modelValue": t[25] ||= (e) => fe.value = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1"
					}, null, 512), [[
						D,
						fe.value,
						void 0,
						{ number: !0 }
					]])]),
					n("p", rY, U(V(y)("rechnungswerk", "Die laufende Nummer der nächsten Rechnung. Zum Einstieg in eine bestehende Nummernfolge hier den gewünschten Wert setzen. Nummern lassen sich nur vorwärts setzen, nie unter eine bereits vergebene.")), 1),
					n("div", iY, [
						n("span", null, U(V(y)("rechnungswerk", "Nummernkreis")), 1),
						L(V(tr), {
							type: "radio",
							name: "rw-reset-mode",
							value: "yearly",
							modelValue: c.value.numberResetMode,
							"onUpdate:modelValue": ht
						}, {
							default: N(() => [z(U(V(y)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						L(V(tr), {
							type: "radio",
							name: "rw-reset-mode",
							value: "continuous",
							modelValue: c.value.numberResetMode,
							"onUpdate:modelValue": ht
						}, {
							default: N(() => [z(U(V(y)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					n("p", aY, U(V(y)("rechnungswerk", "Bei „Jährlich zurücksetzen“ muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten, sonst entstehen doppelte Rechnungsnummern. „Fortlaufend“ kommt ohne Jahr aus.")), 1)
				], 512), [[er, v.value === "rechnungsnummer"]]),
				Y(n("section", oY, [
					n("h3", null, U(V(y)("rechnungswerk", "Angebotsnummer")), 1),
					n("label", sY, [n("span", null, U(V(y)("rechnungswerk", "Format")), 1), Y(n("input", {
						"onUpdate:modelValue": t[26] ||= (e) => c.value.quoteNumberFormat = e,
						class: "rw-input",
						type: "text",
						placeholder: "AN-{YYYY}-{####}"
					}, null, 512), [[D, c.value.quoteNumberFormat]])]),
					n("p", cY, [
						z(U(V(y)("rechnungswerk", "Eigener, von den Rechnungen unabhängiger Nummernkreis. Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[58] ||= n("br", null, null, -1),
						z(" " + U(V(y)("rechnungswerk", "Vorschau: {preview}", { preview: F.value })), 1)
					]),
					n("div", lY, [
						n("span", null, U(V(y)("rechnungswerk", "Nummernkreis")), 1),
						L(V(tr), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "yearly",
							modelValue: c.value.quoteNumberResetMode,
							"onUpdate:modelValue": vt
						}, {
							default: N(() => [z(U(V(y)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						L(V(tr), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "continuous",
							modelValue: c.value.quoteNumberResetMode,
							"onUpdate:modelValue": vt
						}, {
							default: N(() => [z(U(V(y)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					n("p", uY, U(V(y)("rechnungswerk", "Angebote haben keine gesetzliche Nummernkreis-Pflicht; Lücken sind erlaubt. Bei „Jährlich zurücksetzen“ muss das Format dennoch eine Jahreskomponente enthalten.")), 1)
				], 512), [[er, v.value === "angebotsnummer"]]),
				Y(n("section", dY, [
					n("h3", null, U(V(y)("rechnungswerk", "PDF-Dateiname")), 1),
					n("label", fY, [n("span", null, U(V(y)("rechnungswerk", "Schema")), 1), Y(n("input", {
						"onUpdate:modelValue": t[27] ||= (e) => c.value.fileNameFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.fileNameFormat]])]),
					n("p", pY, [
						z(U(V(y)("rechnungswerk", "Gilt für Download, Kundenmail und DATEV-Mail. Platzhalter: {nummer} Rechnungsnummer, {YYYY}/{MM}/{DD} Rechnungsdatum, {kunde} Kundenname, {typ} Rechnung/Storno. {nummer} ist Pflicht.")) + " ", 1),
						t[59] ||= n("br", null, null, -1),
						z(" " + U(V(y)("rechnungswerk", "Vorschau: {preview}", { preview: at.value })), 1)
					])
				], 512), [[er, v.value === "dateiname"]]),
				Y(n("section", mY, [
					n("h3", null, U(V(y)("rechnungswerk", "Steuer")), 1),
					L(V(tr), {
						type: "switch",
						modelValue: c.value.smallBusiness,
						"onUpdate:modelValue": lt
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "Kleinunternehmer nach §19 UStG (kein USt-Ausweis)")), 1)]),
						_: 1
					}, 8, ["modelValue"]),
					c.value.smallBusiness ? (J(), B("label", hY, [
						n("span", null, U(V(y)("rechnungswerk", "Hinweistext auf der Rechnung (§ 19 UStG)")), 1),
						Y(n("textarea", {
							"onUpdate:modelValue": t[28] ||= (e) => c.value.smallBusinessNote = e,
							class: "rw-input",
							rows: "2",
							placeholder: V(u0)
						}, null, 8, gY), [[D, c.value.smallBusinessNote]]),
						n("span", _Y, U(V(y)("rechnungswerk", "Erscheint bei aktiviertem Kleinunternehmer-Status auf der Rechnung. Leer lassen für den Standardtext.")), 1)
					])) : K("", !0),
					c.value.smallBusiness ? K("", !0) : (J(), B("label", vY, [n("span", null, U(V(y)("rechnungswerk", "Standard-USt-Satz")), 1), Y(n("select", {
						"onUpdate:modelValue": t[29] ||= (e) => c.value.defaultTaxRateBp = e,
						class: "rw-input"
					}, [(J(!0), B(I, null, l(V(r).rateOptions(c.value.defaultTaxRateBp), (e) => (J(), B("option", {
						key: e.rateBp,
						value: e.rateBp
					}, U(V(sv)(e.rateBp)), 9, yY))), 128))], 512), [[
						x,
						c.value.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])),
					n("div", bY, [
						n("span", null, U(V(y)("rechnungswerk", "Steuersätze")), 1),
						(J(!0), B(I, null, l(s.value, (e, t) => (J(), B("div", {
							key: t,
							class: "rw-taxrate-row"
						}, [
							Y(n("input", {
								"onUpdate:modelValue": (t) => e.percentInput = t,
								class: "rw-input",
								type: "text",
								inputmode: "decimal",
								"aria-label": V(y)("rechnungswerk", "Satz in Prozent, Zeile {n}", { n: t + 1 })
							}, null, 8, xY), [[D, e.percentInput]]),
							Y(n("input", {
								"onUpdate:modelValue": (t) => e.label = t,
								class: "rw-input",
								type: "text",
								maxlength: "80",
								placeholder: V(y)("rechnungswerk", "Beschriftung für die Steuerzeile (optional)")
							}, null, 8, SY), [[D, e.label]]),
							L(V(q), {
								variant: "tertiary",
								disabled: s.value.length <= 1,
								"aria-label": V(y)("rechnungswerk", "Satz entfernen"),
								onClick: (e) => s.value.splice(t, 1)
							}, {
								icon: N(() => [L(Ty, { size: 20 })]),
								_: 1
							}, 8, [
								"disabled",
								"aria-label",
								"onClick"
							])
						]))), 128)),
						L(V(q), {
							variant: "tertiary",
							onClick: t[30] ||= (e) => s.value.push({
								percentInput: "",
								label: ""
							})
						}, {
							icon: N(() => [L(dg, { size: 20 })]),
							default: N(() => [z(" " + U(V(y)("rechnungswerk", "Satz hinzufügen")), 1)]),
							_: 1
						}),
						n("span", CY, U(V(y)("rechnungswerk", "Satz in Prozent mit einer Nachkommastelle, z. B. 7,8. Die Beschriftung erscheint in der Steuerzeile des Belegs und in der E-Rechnung.")), 1)
					]),
					n("label", wY, [n("span", null, U(V(y)("rechnungswerk", "Vorbelegung Befreiungsgrund (steuerfrei Inland)")), 1), Y(n("input", {
						"onUpdate:modelValue": t[31] ||= (e) => c.value.exemptDomesticReasonDefault = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						placeholder: V(y)("rechnungswerk", "Steuerfrei nach § 4 Nr. 12 Buchst. a UStG")
					}, null, 8, TY), [[D, c.value.exemptDomesticReasonDefault]])])
				], 512), [[er, v.value === "steuer"]]),
				Y(n("section", EY, [
					n("h3", null, U(V(y)("rechnungswerk", "Zahlung")), 1),
					n("label", eX, [n("span", null, U(V(y)("rechnungswerk", "Standard-Zahlungsziel (Tage)")), 1), Y(n("input", {
						"onUpdate:modelValue": t[32] ||= (e) => c.value.defaultPaymentTermDays = e,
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
					n("p", tX, U(V(y)("rechnungswerk", "Wird bei neuen Rechnungen als Zahlungsziel vorbelegt. Leer lassen für kein Standardziel.")), 1)
				], 512), [[er, v.value === "zahlung"]]),
				Y(n("section", nX, [
					n("h3", null, U(V(y)("rechnungswerk", "Versand")), 1),
					n("label", rX, [n("span", null, U(V(y)("rechnungswerk", "DATEV-Upload-Mail")), 1), Y(n("input", {
						"onUpdate:modelValue": t[33] ||= (e) => c.value.datevUploadMail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[D, c.value.datevUploadMail]])]),
					L(V(tr), {
						type: "switch",
						modelValue: c.value.datevAutoSend,
						disabled: !c.value.datevUploadMail,
						"onUpdate:modelValue": dt
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "E-Rechnung beim Festschreiben automatisch an DATEV senden")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("p", iX, U(V(y)("rechnungswerk", "Sendet bei jedem Festschreiben automatisch eine E-Mail mit der ZUGFeRD-PDF an die DATEV-Upload-Mail.")), 1),
					n("div", aX, [n("label", oX, [n("span", null, U(V(y)("rechnungswerk", "Absender-Name")), 1), Y(n("input", {
						"onUpdate:modelValue": t[34] ||= (e) => c.value.smtpFromName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.smtpFromName]])]), n("label", sX, [n("span", null, U(V(y)("rechnungswerk", "Absender-E-Mail")), 1), Y(n("input", {
						"onUpdate:modelValue": t[35] ||= (e) => c.value.smtpFromEmail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[D, c.value.smtpFromEmail]])])])
				], 512), [[er, v.value === "versand"]]),
				Y(n("section", cX, [
					n("h3", null, U(V(y)("rechnungswerk", "Ablage in Nextcloud")), 1),
					n("div", lX, [n("span", null, U(V(y)("rechnungswerk", "Zielordner")), 1), n("div", uX, [
						b.value ? (J(), B("span", dX, U(b.value), 1)) : (J(), B("span", fX, U(V(y)("rechnungswerk", "Kein Ordner gewählt")), 1)),
						L(V(q), {
							disabled: te.value,
							onClick: bt
						}, {
							default: N(() => [z(U(b.value ? V(y)("rechnungswerk", "Ordner ändern") : V(y)("rechnungswerk", "Ordner wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						b.value ? (J(), R(V(q), {
							key: 2,
							variant: "tertiary",
							disabled: te.value,
							onClick: xt
						}, {
							default: N(() => [z(U(V(y)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : K("", !0)
					])]),
					L(V(tr), {
						type: "switch",
						modelValue: c.value.archiveEnabled,
						disabled: !c.value.archiveFolderId,
						"onUpdate:modelValue": pt
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "ZUGFeRD-PDF beim Festschreiben automatisch im Zielordner ablegen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("label", pX, [n("span", null, U(V(y)("rechnungswerk", "Unterordner (optional)")), 1), Y(n("input", {
						"onUpdate:modelValue": t[36] ||= (e) => c.value.archiveSubfolder = e,
						class: "rw-input",
						type: "text",
						placeholder: V(y)("rechnungswerk", "z. B. {YYYY}")
					}, null, 8, mX), [[D, c.value.archiveSubfolder]])]),
					n("p", hX, [
						z(U(V(y)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {MM} Monat, {DD} Tag (Rechnungsdatum). Unterordner werden bei Bedarf angelegt. Vorhandene Dateien werden nie überschrieben.")) + " ", 1),
						t[60] ||= n("br", null, null, -1),
						z(" " + U(V(y)("rechnungswerk", "Komfort-Ablage für den Team-Zugriff. Kein revisionssicheres Archiv, die GoBD-Archivierung erfolgt über DATEV bzw. Steuerberater.")), 1)
					])
				], 512), [[er, v.value === "ablage"]]),
				Y(n("section", gX, [
					n("h3", null, U(V(y)("rechnungswerk", "Eigenes SMTP-Konto (optional)")), 1),
					n("p", _X, U(V(y)("rechnungswerk", "Ohne eigenes Konto wird der globale Nextcloud-Mailserver genutzt. Mit eigenem Konto gehen Rechnungs-Mails über diesen Server – nutze ein Konto, das die Absenderadresse besitzt (SPF/DMARC).")), 1),
					n("div", vX, [
						n("label", yX, [n("span", null, U(V(y)("rechnungswerk", "Server (Host)")), 1), Y(n("input", {
							"onUpdate:modelValue": t[37] ||= (e) => c.value.smtpHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "smtp.example.com"
						}, null, 512), [[D, c.value.smtpHost]])]),
						n("label", bX, [n("span", null, U(V(y)("rechnungswerk", "Port")), 1), Y(n("input", {
							"onUpdate:modelValue": t[38] ||= (e) => c.value.smtpPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "587"
						}, null, 512), [[
							D,
							c.value.smtpPort,
							void 0,
							{ number: !0 }
						]])]),
						n("label", xX, [n("span", null, U(V(y)("rechnungswerk", "Verschlüsselung")), 1), Y(n("select", {
							"onUpdate:modelValue": t[39] ||= (e) => c.value.smtpSecurity = e,
							class: "rw-input"
						}, [
							t[61] ||= n("option", { value: "starttls" }, "STARTTLS", -1),
							t[62] ||= n("option", { value: "ssl" }, "SSL/TLS", -1),
							n("option", SX, U(V(y)("rechnungswerk", "Keine")), 1)
						], 512), [[x, c.value.smtpSecurity]])])
					]),
					n("div", CX, [n("label", wX, [n("span", null, U(V(y)("rechnungswerk", "Benutzer")), 1), Y(n("input", {
						"onUpdate:modelValue": t[40] ||= (e) => c.value.smtpUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.smtpUser]])]), n("label", TX, [n("span", null, U(V(y)("rechnungswerk", "Passwort")), 1), Y(n("input", {
						"onUpdate:modelValue": t[41] ||= (e) => Se.value = e,
						class: "rw-input",
						type: "password",
						placeholder: c.value.smtpPasswordSet ? V(y)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, EX), [[D, Se.value]])])]),
					n("div", eZ, [L(V(q), {
						disabled: !c.value.smtpHost || we.value,
						onClick: Tt
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "Verbindung testen")), 1)]),
						_: 1
					}, 8, ["disabled"]), Te.value ? (J(), B("span", {
						key: 0,
						class: G(["smtp-test__result", P.value ? "rw-ok" : "rw-err"])
					}, U(Te.value), 3)) : K("", !0)])
				], 512), [[er, v.value === "smtp"]]),
				Y(n("section", tZ, [
					n("h3", null, U(V(y)("rechnungswerk", "DATEV-Rückmeldung (IMAP, optional)")), 1),
					n("p", nZ, U(V(y)("rechnungswerk", "DATEV bestätigt hochgeladene Belege per Antwort-Mail an die Absenderadresse. Mit diesem IMAP-Konto wird das Postfach periodisch geprüft und der Status (gesendet → bestätigt) automatisch gesetzt. In der Regel dasselbe Postfach wie der SMTP-Absender.")), 1),
					n("div", rZ, [
						n("label", iZ, [n("span", null, U(V(y)("rechnungswerk", "Server (Host)")), 1), Y(n("input", {
							"onUpdate:modelValue": t[42] ||= (e) => c.value.imapHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "imap.example.com"
						}, null, 512), [[D, c.value.imapHost]])]),
						n("label", aZ, [n("span", null, U(V(y)("rechnungswerk", "Port")), 1), Y(n("input", {
							"onUpdate:modelValue": t[43] ||= (e) => c.value.imapPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "993"
						}, null, 512), [[
							D,
							c.value.imapPort,
							void 0,
							{ number: !0 }
						]])]),
						n("label", oZ, [n("span", null, U(V(y)("rechnungswerk", "Verschlüsselung")), 1), Y(n("select", {
							"onUpdate:modelValue": t[44] ||= (e) => c.value.imapSecurity = e,
							class: "rw-input"
						}, [...t[63] ||= [
							n("option", { value: "ssl" }, "SSL/TLS", -1),
							n("option", { value: "starttls" }, "STARTTLS", -1),
							n("option", { value: "tls" }, "TLS", -1)
						]], 512), [[x, c.value.imapSecurity]])])
					]),
					n("div", sZ, [n("label", cZ, [n("span", null, U(V(y)("rechnungswerk", "Benutzer")), 1), Y(n("input", {
						"onUpdate:modelValue": t[45] ||= (e) => c.value.imapUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.imapUser]])]), n("label", lZ, [n("span", null, U(V(y)("rechnungswerk", "Passwort")), 1), Y(n("input", {
						"onUpdate:modelValue": t[46] ||= (e) => Ce.value = e,
						class: "rw-input",
						type: "password",
						placeholder: c.value.imapPasswordSet ? V(y)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, uZ), [[D, Ce.value]])])]),
					L(V(tr), {
						modelValue: c.value.imapCleanup,
						disabled: !c.value.imapHost,
						"onUpdate:modelValue": t[47] ||= (e) => c.value.imapCleanup = e
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "Bestätigte DATEV-Quittungen nach Verarbeitung in den Papierkorb verschieben (nur eigene, bestätigte Mails)")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"])
				], 512), [[er, v.value === "datev"]]),
				Y(n("section", dZ, [
					n("h3", null, U(V(y)("rechnungswerk", "Standardtexte")), 1),
					n("p", fZ, U(V(y)("rechnungswerk", "Anrede-, Einleitungs- und Schlusstexte werden jetzt als Textbausteine verwaltet – getrennt für Rechnungen und Angebote, mit mehreren Vorlagen je Textbereich.")), 1),
					L(V(q), { onClick: ee }, {
						icon: N(() => [L(md, { size: 20 })]),
						default: N(() => [z(" " + U(V(y)("rechnungswerk", "Textbausteine verwalten")), 1)]),
						_: 1
					})
				], 512), [[er, v.value === "texte"]]),
				Y(n("section", pZ, [
					n("h3", null, U(V(y)("rechnungswerk", "Zugriff & Administration")), 1),
					n("p", mZ, U(V(y)("rechnungswerk", "Lege fest, wer RechnungsWerk nutzen darf. Nextcloud-Server-Administratoren sind immer Admin.")), 1),
					n("div", hZ, [
						n("span", gZ, U(V(y)("rechnungswerk", "App-Administratoren")), 1),
						n("p", _Z, U(V(y)("rechnungswerk", "Dürfen Firmendaten, Nummernkreis, DATEV und den Zugriff festlegen.")), 1),
						L(V(sr), {
							modelValue: A.value,
							"onUpdate:modelValue": t[48] ||= (e) => A.value = e,
							options: _e.value,
							loading: ve.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: V(y)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: st
						}, {
							"no-options": N(() => [z(U(tt.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					]),
					n("div", vZ, [
						n("span", yZ, U(V(y)("rechnungswerk", "Berechtigte Nutzer")), 1),
						n("p", bZ, U(V(y)("rechnungswerk", "Dürfen Rechnungen anlegen, sehen, herunterladen und versenden.")), 1),
						L(V(sr), {
							modelValue: M.value,
							"onUpdate:modelValue": t[49] ||= (e) => M.value = e,
							options: _e.value,
							loading: ve.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: V(y)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: st
						}, {
							"no-options": N(() => [z(U(tt.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					])
				], 512), [[er, v.value === "zugriff"]]),
				Y(n("section", xZ, [n("h3", null, U(V(y)("rechnungswerk", "WerkPlus")), 1), L(lK)], 512), [[er, v.value === "werkplus"]]),
				Y(n("section", SZ, [n("h3", null, U(V(y)("rechnungswerk", "API-Schlüssel")), 1), L(gW)], 512), [[er, v.value === "apikeys"]]),
				o("mcp") ? Y((J(), B("section", CZ, [n("h3", null, U(V(y)("rechnungswerk", "KI-Zugriff über MCP")), 1), L(pG)], 512)), [[er, v.value === "mcp"]]) : K("", !0),
				Y(n("div", wZ, [L(V(q), {
					variant: "primary",
					disabled: V(r).saving || ye.value,
					onClick: wt
				}, {
					icon: N(() => [L(uF, { size: 20 })]),
					default: N(() => [z(" " + U(V(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])], 512), [[er, !["werkplus", "mcp"].includes(v.value)]])
			])])) : K("", !0),
			L(f6, {
				open: re.value,
				name: V(y)("rechnungswerk", "Kleinunternehmer §19 aktivieren"),
				message: V(y)("rechnungswerk", "Damit werden künftige Rechnungen ohne Umsatzsteuer ausgewiesen (§19 UStG). Bestehende festgeschriebene Rechnungen bleiben unverändert. Fortfahren?"),
				confirmLabel: V(y)("rechnungswerk", "Aktivieren"),
				onClose: t[50] ||= (e) => re.value = !1,
				onConfirm: ut
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(f6, {
				open: E.value,
				name: V(y)("rechnungswerk", "Automatischen DATEV-Versand aktivieren"),
				message: V(y)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben automatisch eine E-Mail mit der E-Rechnung an die hinterlegte DATEV-Upload-Mail gesendet. Fortfahren?"),
				confirmLabel: V(y)("rechnungswerk", "Aktivieren"),
				onClose: t[51] ||= (e) => E.value = !1,
				onConfirm: ft
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(f6, {
				open: ie.value,
				name: V(y)("rechnungswerk", "Automatische Ablage aktivieren"),
				message: V(y)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben die ZUGFeRD-PDF automatisch im gewählten Ordner abgelegt. Alle Personen mit Zugriff auf den Ordner können die Rechnungen sehen. Fortfahren?"),
				confirmLabel: V(y)("rechnungswerk", "Aktivieren"),
				onClose: t[52] ||= (e) => ie.value = !1,
				onConfirm: mt
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(f6, {
				open: ae.value,
				name: V(y)("rechnungswerk", "Nummernkreis auf „Fortlaufend“ stellen"),
				message: V(y)("rechnungswerk", "Der Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Der Modus wirkt sich auf alle künftig festgeschriebenen Rechnungen aus. Fortfahren?"),
				confirmLabel: V(y)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[53] ||= (e) => ae.value = !1,
				onConfirm: _t
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(f6, {
				open: O.value,
				name: V(y)("rechnungswerk", "Angebots-Nummernkreis auf „Fortlaufend“ stellen"),
				message: V(y)("rechnungswerk", "Der Angebots-Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Fortfahren?"),
				confirmLabel: V(y)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[54] ||= (e) => O.value = !1,
				onConfirm: yt
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-a913772d"]]), EZ = { class: "rw-view" }, eQ = { class: "rw-view__head" }, tQ = { class: "rw-view__actions" }, nQ = ["placeholder", "aria-label"], rQ = { class: "rw-hint" }, iQ = {
	key: 2,
	class: "rw-table-wrap"
}, aQ = { class: "rw-table" }, oQ = { class: "rw-muted" }, sQ = 50, cQ = /* @__PURE__ */ H({
	__name: "AuditView",
	setup(e) {
		let t = T([]), r = T(""), i = T(!1), a = T(!1), o = T(!1), s = T(""), c = 0;
		async function u(e) {
			let n = ++c;
			i.value = !0, s.value = "";
			try {
				let i = await hx(r.value.trim(), sQ, e);
				if (n !== c) return;
				let a = new Set(t.value.map((e) => e.id));
				t.value = e === 0 ? i : [...t.value, ...i.filter((e) => !a.has(e.id))], o.value = i.length === sQ;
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
		}), yr(() => u(0)), (e, c) => {
			let u = Se("router-link");
			return J(), B("div", EZ, [
				n("div", eQ, [n("h2", null, U(V(y)("rechnungswerk", "Protokoll")), 1), n("div", tQ, [Y(n("input", {
					"onUpdate:modelValue": c[0] ||= (e) => r.value = e,
					class: "rw-input",
					type: "search",
					placeholder: V(y)("rechnungswerk", "Nach Nummer filtern"),
					"aria-label": V(y)("rechnungswerk", "Nach Nummer filtern")
				}, null, 8, nQ), [[D, r.value]])])]),
				n("p", rQ, U(V(y)("rechnungswerk", "Wer was an Rechnungen und Angeboten getan hat, auch über API-Schlüssel. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1),
				s.value ? (J(), R(V(Q), {
					key: 0,
					type: "error",
					text: s.value
				}, null, 8, ["text"])) : K("", !0),
				a.value && t.value.length === 0 && !s.value ? (J(), R(V(ve), {
					key: 1,
					name: V(y)("rechnungswerk", "Keine Einträge")
				}, {
					icon: N(() => [L(pf, { size: 20 })]),
					_: 1
				}, 8, ["name"])) : t.value.length > 0 ? (J(), B("div", iQ, [n("table", aQ, [n("thead", null, [n("tr", null, [
					n("th", null, U(V(y)("rechnungswerk", "Zeitpunkt")), 1),
					n("th", null, U(V(y)("rechnungswerk", "Beleg")), 1),
					n("th", null, U(V(y)("rechnungswerk", "Vorgang")), 1),
					n("th", null, U(V(y)("rechnungswerk", "Durch")), 1)
				])]), n("tbody", null, [(J(!0), B(I, null, l(t.value, (e) => (J(), B("tr", { key: e.id }, [
					n("td", oQ, U(V(yx)(e.createdAt)), 1),
					n("td", null, [e.documentExists && e.documentType !== "recurring_template" ? (J(), R(u, {
						key: 0,
						to: (e.documentType === "recurring_template" ? null : {
							name: e.documentType === "recurring" ? "recurring-detail" : e.documentType === "quote" ? "quote-detail" : "invoice-detail",
							params: { id: String(e.documentId) }
						}) ?? {
							name: "audit",
							params: {}
						}
					}, {
						default: N(() => [z(U(V(vx)(e)), 1)]),
						_: 2
					}, 1032, ["to"])) : (J(), B(I, { key: 1 }, [z(U(V(vx)(e)), 1)], 64))]),
					n("td", null, U(V(gx)(e.action)), 1),
					n("td", null, U(V(_x)(e)), 1)
				]))), 128))])])])) : K("", !0),
				o.value ? (J(), R(V(q), {
					key: 3,
					disabled: i.value,
					onClick: d
				}, {
					default: N(() => [z(U(V(y)("rechnungswerk", "Mehr laden")), 1)]),
					_: 1
				}, 8, ["disabled"])) : K("", !0)
			]);
		};
	}
}), lQ = {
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
}, uQ = ["aria-hidden", "aria-label"], dQ = [
	"fill",
	"width",
	"height"
], fQ = { key: 0 }, pQ = /*#__PURE__*/ X(lQ, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-down-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", fQ, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z" }, null, -1)], 8, dQ))], 16, uQ);
}]]), mQ = {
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
}, hQ = ["aria-hidden", "aria-label"], gQ = [
	"fill",
	"width",
	"height"
], _Q = { key: 0 }, vQ = /*#__PURE__*/ X(mQ, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-up-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", _Q, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, gQ))], 16, hQ);
}]]), yQ = {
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
}, bQ = ["aria-hidden", "aria-label"], xQ = [
	"fill",
	"width",
	"height"
], SQ = { key: 0 }, CQ = /*#__PURE__*/ X(yQ, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon bank-check-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", SQ, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M17.8 21.2L15 18.2L16.2 17L17.8 18.6L21.4 15L22.6 16.4L17.8 21.2M13 10H10V17H12.1C12.2 16.2 12.6 15.4 13 14.7V10M16 10V12.3C16.6 12.1 17.3 12 18 12C18.3 12 18.7 12 19 12.1V10H16M12.1 19H2V22H13.5C12.8 21.2 12.3 20.1 12.1 19M21 6L11.5 1L2 6V8H21V6M7 17V10H4V17H7Z" }, null, -1)], 8, xQ))], 16, bQ);
}]]), wQ = {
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
}, TQ = ["aria-hidden", "aria-label"], EQ = [
	"fill",
	"width",
	"height"
], e$ = { key: 0 }, t$ = /*#__PURE__*/ X(wQ, [["render", function(e, t, r, i, a, o) {
	return J(), B("span", W(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon delete-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(J(), B("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (J(), B("title", e$, U(r.title), 1)) : K("", !0), t[1] ||= n("path", { d: "M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z" }, null, -1)], 8, EQ))], 16, TQ);
}]]), n$ = { class: "rw-view" }, r$ = { class: "rw-view__head" }, i$ = { class: "rw-skipped" }, a$ = { class: "rw-section" }, o$ = { class: "rw-toolbar" }, s$ = ["aria-label"], c$ = [
	"data-scheme",
	"aria-pressed",
	"onClick"
], l$ = { class: "rw-field rw-until-field" }, u$ = { class: "rw-hint" }, d$ = {
	key: 1,
	class: "rw-hint"
}, f$ = {
	key: 2,
	class: "rw-table-wrap"
}, p$ = { class: "rw-table" }, m$ = { class: "rw-col-check" }, h$ = { class: "hidden-visually" }, g$ = { class: "num" }, _$ = { class: "rw-due" }, v$ = { class: "rw-col-check" }, y$ = [
	"checked",
	"disabled",
	"aria-label",
	"onChange"
], b$ = { class: "rw-nowrap" }, x$ = { class: "rw-nowrap" }, S$ = {
	key: 0,
	class: "rw-subline"
}, C$ = { class: "rw-nowrap" }, w$ = { class: "rw-nowrap" }, T$ = ["title"], E$ = { class: "hidden-visually" }, De = { class: "num" }, Oe = { class: "rw-due-actions" }, ke = { class: "rw-chip rw-chip--sum rw-due-sum" }, Ae = {
	key: 0,
	class: "rw-section"
}, je = { class: "rw-hint" }, Me = { class: "rw-table-wrap" }, Ne = { class: "rw-table" }, Pe = { class: "num" }, Fe = { class: "rw-problems" }, Ie = { class: "rw-nowrap" }, Le = { class: "rw-nowrap" }, Re = { class: "rw-nowrap" }, ze = { class: "rw-problem-reason" }, Be = { class: "num" }, Ve = { class: "rw-section" }, He = {
	key: 0,
	class: "rw-hint"
}, Ue = {
	key: 1,
	class: "rw-table-wrap"
}, We = { class: "rw-table" }, Ge = { class: "num" }, Ke = { class: "num" }, qe = { class: "rw-batches" }, Je = { class: "rw-batch" }, Ye = { class: "rw-nowrap" }, Xe = { class: "rw-subline" }, Ze = { class: "rw-nowrap" }, Qe = { class: "num" }, $e = { class: "num" }, Dt = {
	key: 0,
	class: "rw-subline"
}, Ot = { class: "rw-col-actions" }, kt = { class: "rw-actions" }, At = {
	key: 0,
	class: "rw-batch-items"
}, jt = { colspan: "7" }, Mt = {
	key: 1,
	class: "rw-table rw-table--nested"
}, Nt = { class: "num" }, Pt = { class: "rw-nowrap" }, Ft = { class: "rw-nowrap" }, It = { class: "num" }, Lt = { class: "rw-subline" }, Rt = { class: "rw-col-actions" }, zt = /*#__PURE__*/ X(/* @__PURE__ */ H({
	__name: "SepaBatchesView",
	setup(e) {
		let t = ["CORE", "B2B"], r = lh(), i = ch(), a = j(() => i.info?.canEdit === !0), o = T(null), s = T([]), c = T("CORE"), u = T(""), d = T(/* @__PURE__ */ new Set()), f = T(!1), p = T(!1), h = T(""), g = T(""), _ = T([]), v = T(null), ee = j(() => (o.value?.items ?? []).filter((e) => e.problem === null && e.scheme === c.value)), b = j(() => (o.value?.items ?? []).filter((e) => e.problem !== null)), x = T(null), te = T([]), ne = T(!1), S = T(null), C = j(() => ee.value.filter((e) => d.value.has(e.invoiceId)).map((e) => e.invoiceId)), w = j(() => ee.value.filter((e) => d.value.has(e.invoiceId)).reduce((e, t) => e + t.totalCents, 0));
		function re(e) {
			return e === "B2B" ? y("rechnungswerk", "Firmenlastschrift") : y("rechnungswerk", "Basislastschrift");
		}
		let E = p7;
		function ie(e) {
			return e.status === "submitted" && e.submittedAt !== null ? y("rechnungswerk", "am {date} von {user}", {
				date: m7(e.submittedAt),
				user: e.submittedByName ?? e.submittedBy ?? "—"
			}) : e.status === "discarded" && e.discardedAt !== null ? y("rechnungswerk", "am {date} von {user}", {
				date: m7(e.discardedAt),
				user: e.discardedByName ?? e.discardedBy ?? "—"
			}) : "";
		}
		async function ae(e) {
			ne.value = !0;
			try {
				let t = (await ix(e)).items;
				x.value === e && (te.value = t);
			} catch (t) {
				x.value === e && (se(t, y("rechnungswerk", "Laden fehlgeschlagen")), te.value = []);
			} finally {
				x.value === e && (ne.value = !1);
			}
		}
		async function O(e) {
			x.value === e.id ? x.value = null : (x.value = e.id, await ae(e.id));
		}
		async function oe(e) {
			let t = S.value;
			if (S.value = null, t !== null) {
				p.value = !0, h.value = "", g.value = "";
				try {
					g.value = await ux(t.invoiceId, t.number, e);
				} catch (e) {
					se(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					p.value = !1;
				}
				await pe();
			}
		}
		function se(e, t) {
			h.value = e.message ?? t;
		}
		async function ce() {
			f.value = !0;
			try {
				let e = await nx(u.value);
				o.value = e, u.value = e.until, d.value = new Set(e.items.filter((e) => e.problem === null).map((e) => e.invoiceId));
			} catch (e) {
				se(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				f.value = !1;
			}
		}
		async function le() {
			try {
				s.value = await rx();
			} catch (e) {
				se(e, y("rechnungswerk", "Laden fehlgeschlagen"));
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
				sum: $(w.value),
				scheme: re(c.value)
			}) : e.kind === "submit" ? y("rechnungswerk", "Erst markieren, wenn die Datei bei der Bank hochgeladen ist. Danach zählt der Einzug am Mandat, letztmalige und einmalige Mandate enden, und die Datei lässt sich nicht mehr verwerfen.") : y("rechnungswerk", "Nur verwerfen, wenn die Datei nicht bei der Bank eingereicht wurde. Die Rechnungen sind danach wieder fällig; ein erneutes Einreichen der alten Datei würde doppelt einziehen.");
		}), k = j(() => {
			switch (v.value?.kind) {
				case "submit": return y("rechnungswerk", "Eingereicht");
				case "discard": return y("rechnungswerk", "Verwerfen");
				default: return y("rechnungswerk", "Erzeugen");
			}
		});
		async function fe() {
			let e = v.value;
			if (v.value = null, e !== null) {
				p.value = !0, h.value = "", g.value = "", _.value = [];
				try {
					if (e.kind === "create") {
						let e = await ax(C.value, c.value);
						_.value = e.skipped, g.value = y("rechnungswerk", "Sammeldatei erzeugt, Anzahl Lastschriften: {count}. Jetzt herunterladen und bei der Bank einreichen.", { count: e.batch.txCount });
					} else if (e.kind === "submit") {
						let t = await ox(e.batch.id), n = Array.isArray(t.warnings) ? [] : t.warnings.revokedMandates ?? [];
						g.value = n.length > 0 ? y("rechnungswerk", "Als eingereicht markiert. Achtung, inzwischen widerrufen oder verfallen: {mandates}. Diese Einzüge bitte mit der Bank klären.", { mandates: n.join(", ") }) : y("rechnungswerk", "Als eingereicht markiert.");
					} else await sx(e.batch.id), g.value = y("rechnungswerk", "Sammeldatei verworfen. Die Rechnungen sind wieder fällig.");
				} catch (e) {
					se(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					p.value = !1;
				}
				await pe();
			}
		}
		async function pe() {
			await Promise.all(r ? [ce(), le()] : [le()]), x.value !== null && await ae(x.value);
		}
		return yr(async () => {
			await Promise.all(r ? [ce(), le()] : [le()]);
		}), (e, i) => {
			let T = Se("router-link");
			return J(), B("div", n$, [
				n("div", r$, [n("h2", null, U(V(y)("rechnungswerk", "Lastschriften")), 1)]),
				h.value ? (J(), R(V(Q), {
					key: 0,
					type: "error",
					text: h.value
				}, null, 8, ["text"])) : K("", !0),
				g.value ? (J(), R(V(Q), {
					key: 1,
					type: "success",
					text: g.value
				}, null, 8, ["text"])) : K("", !0),
				_.value.length > 0 ? (J(), R(V(Q), {
					key: 2,
					type: "warning",
					text: V(y)("rechnungswerk", "Nicht in die Datei aufgenommen:")
				}, {
					default: N(() => [n("ul", i$, [(J(!0), B(I, null, l(_.value, (e) => (J(), B("li", { key: e.invoiceId }, U(e.number ?? `#${e.invoiceId}`) + ": " + U(e.message), 1))), 128))])]),
					_: 1
				}, 8, ["text"])) : K("", !0),
				V(r) ? K("", !0) : (J(), R(V(Q), {
					key: 3,
					type: "warning",
					text: V(y)("rechnungswerk", "Neue Sammeldateien erfordern eine aktive WerkPlus-Lizenz. Offene Dateien lassen sich weiter herunterladen, als eingereicht markieren oder verwerfen.")
				}, null, 8, ["text"])),
				V(r) ? (J(), B(I, { key: 4 }, [n("section", a$, [
					n("h3", null, U(V(y)("rechnungswerk", "Fällige Lastschriften")), 1),
					(J(!0), B(I, null, l(o.value?.blocking ?? [], (e) => (J(), R(V(Q), {
						key: e,
						type: "error",
						text: e
					}, null, 8, ["text"]))), 128)),
					n("div", o$, [n("div", {
						class: "rw-seg",
						role: "group",
						"aria-label": V(y)("rechnungswerk", "Lastschriftart")
					}, [(J(), B(I, null, l(t, (e) => n("button", {
						key: e,
						type: "button",
						"data-scheme": e,
						class: G(["rw-seg__btn", { active: c.value === e }]),
						"aria-pressed": c.value === e,
						onClick: (t) => c.value = e
					}, U(re(e)), 11, c$)), 64))], 8, s$), n("label", l$, [n("span", null, U(V(y)("rechnungswerk", "Fällig bis")), 1), Y(n("input", {
						"onUpdate:modelValue": i[0] ||= (e) => u.value = e,
						class: "rw-input rw-until",
						type: "date",
						onChange: ce
					}, null, 544), [[D, u.value]])])]),
					n("p", u$, U(V(y)("rechnungswerk", "Eingezogen wird am Fälligkeitstag, frühestens am {date} (Einreichungsvorlauf). Eine Datei enthält nur eine Lastschriftart.", { date: V(E)(o.value?.earliestCollection ?? null) })), 1),
					f.value && !o.value ? (J(), R(V(xe), {
						key: 0,
						size: 32
					})) : ee.value.length === 0 ? (J(), B("p", d$, U(V(y)("rechnungswerk", "Keine fälligen Lastschriften dieser Art.")), 1)) : (J(), B("div", f$, [n("table", p$, [n("thead", null, [n("tr", null, [
						n("th", m$, [n("span", h$, U(V(y)("rechnungswerk", "Auswahl")), 1)]),
						n("th", null, U(V(y)("rechnungswerk", "Nummer")), 1),
						n("th", null, U(V(y)("rechnungswerk", "Empfänger")), 1),
						n("th", null, U(V(y)("rechnungswerk", "Mandat")), 1),
						n("th", null, U(V(y)("rechnungswerk", "Fällig")), 1),
						n("th", null, U(V(y)("rechnungswerk", "Einzug")), 1),
						n("th", g$, U(V(y)("rechnungswerk", "Betrag")), 1)
					])]), n("tbody", _$, [(J(!0), B(I, null, l(ee.value, (e) => (J(), B("tr", { key: e.invoiceId }, [
						n("td", v$, [n("input", {
							type: "checkbox",
							checked: d.value.has(e.invoiceId),
							disabled: !a.value,
							"aria-label": V(y)("rechnungswerk", "Rechnung {number} einziehen", { number: e.number ?? "" }),
							onChange: (t) => function(e, t) {
								let n = new Set(d.value);
								t ? n.add(e) : n.delete(e), d.value = n;
							}(e.invoiceId, t.target.checked)
						}, null, 40, y$)]),
						n("td", b$, U(e.number), 1),
						n("td", null, U(e.recipientName ?? "—"), 1),
						n("td", x$, [z(U(e.mandateReference ?? "—") + " ", 1), e.sequenceType && e.sequenceType !== "RCUR" ? (J(), B("div", S$, U(e.sequenceType === "FNAL" ? y("rechnungswerk", "Letztmalig, beendet das Mandat") : y("rechnungswerk", "Einmalig, beendet das Mandat")), 1)) : K("", !0)]),
						n("td", C$, U(V(E)(e.dueDate)), 1),
						n("td", w$, [z(U(V(E)(e.collectionDate)) + " ", 1), e.dueDate && e.collectionDate > e.dueDate ? (J(), B(I, { key: 0 }, [n("span", {
							class: "rw-later",
							"aria-hidden": "true",
							title: V(y)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")
						}, "*", 8, T$), n("span", E$, U(V(y)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")), 1)], 64)) : K("", !0)]),
						n("td", De, U(V($)(e.totalCents)), 1)
					]))), 128))])])])),
					n("div", Oe, [n("span", ke, [z(U(V(y)("rechnungswerk", "{count} ausgewählt:", { count: C.value.length })) + " ", 1), n("strong", null, U(V($)(w.value)), 1)]), a.value ? (J(), R(V(q), {
						key: 0,
						class: "rw-create",
						variant: "primary",
						disabled: C.value.length === 0 || (o.value?.blocking.length ?? 0) > 0 || p.value,
						onClick: i[1] ||= (e) => v.value = { kind: "create" }
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "Sammeldatei erzeugen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : K("", !0)])
				]), b.value.length > 0 ? (J(), B("section", Ae, [
					n("h3", null, U(V(y)("rechnungswerk", "Probleme")), 1),
					n("p", je, U(V(y)("rechnungswerk", "Diese fälligen Lastschrift-Rechnungen können derzeit nicht eingezogen werden. Der Grund steht in der Zeile.")), 1),
					n("div", Me, [n("table", Ne, [n("thead", null, [n("tr", null, [
						n("th", null, U(V(y)("rechnungswerk", "Nummer")), 1),
						n("th", null, U(V(y)("rechnungswerk", "Empfänger")), 1),
						n("th", null, U(V(y)("rechnungswerk", "Mandat")), 1),
						n("th", null, U(V(y)("rechnungswerk", "Fällig")), 1),
						n("th", null, U(V(y)("rechnungswerk", "Grund")), 1),
						n("th", Pe, U(V(y)("rechnungswerk", "Betrag")), 1)
					])]), n("tbody", Fe, [(J(!0), B(I, null, l(b.value, (e) => (J(), B("tr", { key: e.invoiceId }, [
						n("td", Ie, [L(T, {
							class: "rw-doc-link",
							to: {
								name: "invoice-detail",
								params: { id: String(e.invoiceId) }
							}
						}, {
							default: N(() => [z(U(e.number), 1)]),
							_: 2
						}, 1032, ["to"])]),
						n("td", null, U(e.recipientName ?? "—"), 1),
						n("td", Le, U(e.mandateReference ?? "—"), 1),
						n("td", Re, U(V(E)(e.dueDate)), 1),
						n("td", ze, U(e.problem?.message), 1),
						n("td", Be, U(V($)(e.totalCents)), 1)
					]))), 128))])])])
				])) : K("", !0)], 64)) : K("", !0),
				n("section", Ve, [n("h3", null, U(V(y)("rechnungswerk", "Sammeldateien")), 1), s.value.length === 0 ? (J(), B("p", He, U(V(y)("rechnungswerk", "Noch keine Sammeldatei erzeugt.")), 1)) : (J(), B("div", Ue, [n("table", We, [n("thead", null, [n("tr", null, [
					n("th", null, U(V(y)("rechnungswerk", "Erzeugt")), 1),
					n("th", null, U(V(y)("rechnungswerk", "Art")), 1),
					n("th", null, U(V(y)("rechnungswerk", "Einzug")), 1),
					n("th", Ge, U(V(y)("rechnungswerk", "Anzahl")), 1),
					n("th", Ke, U(V(y)("rechnungswerk", "Summe")), 1),
					n("th", null, U(V(y)("rechnungswerk", "Status")), 1),
					i[4] ||= n("th", { class: "rw-col-actions" }, null, -1)
				])]), n("tbody", qe, [(J(!0), B(I, null, l(s.value, (e) => {
					var t;
					return J(), B(I, { key: e.id }, [n("tr", Je, [
						n("td", Ye, [z(U(V(m7)(e.createdAt)) + " ", 1), n("div", Xe, U(e.msgId), 1)]),
						n("td", null, U(re(e.scheme)), 1),
						n("td", Ze, U(function(e) {
							let t = E(e.collectionDateMin);
							return e.collectionDateMax && e.collectionDateMax !== e.collectionDateMin ? `${t} – ${E(e.collectionDateMax)}` : t;
						}(e)), 1),
						n("td", Qe, U(e.txCount), 1),
						n("td", $e, U(V($)(e.totalCents)), 1),
						n("td", null, [z(U((t = e.status) === "submitted" ? y("rechnungswerk", "Eingereicht") : t === "discarded" ? y("rechnungswerk", "Verworfen") : y("rechnungswerk", "Offen")) + " ", 1), ie(e) ? (J(), B("div", Dt, U(ie(e)), 1)) : K("", !0)]),
						n("td", Ot, [n("div", kt, [
							L(V(q), {
								class: "rw-positions",
								variant: "tertiary",
								"aria-expanded": x.value === e.id ? "true" : "false",
								"aria-label": x.value === e.id ? V(y)("rechnungswerk", "Positionen ausblenden") : V(y)("rechnungswerk", "Positionen"),
								title: x.value === e.id ? V(y)("rechnungswerk", "Positionen ausblenden") : V(y)("rechnungswerk", "Positionen"),
								onClick: (t) => O(e)
							}, {
								icon: N(() => [x.value === e.id ? (J(), R(vQ, {
									key: 0,
									size: 20
								})) : (J(), R(pQ, {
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
							e.status === "discarded" ? K("", !0) : (J(), R(V(q), {
								key: 0,
								class: "rw-download",
								variant: "tertiary",
								"aria-label": V(y)("rechnungswerk", "Herunterladen"),
								title: V(y)("rechnungswerk", "Herunterladen"),
								onClick: (t) => V(cx)(e.id)
							}, {
								icon: N(() => [L(gg, { size: 20 })]),
								_: 1
							}, 8, [
								"aria-label",
								"title",
								"onClick"
							])),
							a.value && e.status === "created" ? (J(), R(V(m), {
								key: 1,
								disabled: p.value,
								"aria-label": V(y)("rechnungswerk", "Aktionen")
							}, {
								default: N(() => [L(V(he), {
									class: "rw-submit",
									closeAfterClick: !0,
									onClick: (t) => v.value = {
										kind: "submit",
										batch: e
									}
								}, {
									icon: N(() => [L(CQ, { size: 20 })]),
									default: N(() => [z(" " + U(V(y)("rechnungswerk", "Als eingereicht markieren")), 1)]),
									_: 1
								}, 8, ["onClick"]), L(V(he), {
									class: "rw-discard",
									closeAfterClick: !0,
									onClick: (t) => v.value = {
										kind: "discard",
										batch: e
									}
								}, {
									icon: N(() => [L(t$, { size: 20 })]),
									default: N(() => [z(" " + U(V(y)("rechnungswerk", "Verwerfen")), 1)]),
									_: 1
								}, 8, ["onClick"])]),
								_: 2
							}, 1032, ["disabled", "aria-label"])) : K("", !0)
						])])
					]), x.value === e.id ? (J(), B("tr", At, [n("td", jt, [ne.value ? (J(), R(V(xe), {
						key: 0,
						size: 24
					})) : (J(), B("table", Mt, [n("thead", null, [n("tr", null, [
						n("th", null, U(V(y)("rechnungswerk", "Rechnung")), 1),
						n("th", null, U(V(y)("rechnungswerk", "Zahler")), 1),
						n("th", null, U(V(y)("rechnungswerk", "Mandat")), 1),
						n("th", Nt, U(V(y)("rechnungswerk", "Betrag")), 1),
						n("th", null, U(V(y)("rechnungswerk", "Stand")), 1),
						i[5] ||= n("th", { class: "rw-col-actions" }, null, -1)
					])]), n("tbody", null, [(J(!0), B(I, null, l(te.value, (t) => (J(), B("tr", {
						key: t.id,
						class: "rw-item"
					}, [
						n("td", Pt, [L(T, {
							class: "rw-doc-link",
							to: {
								name: "invoice-detail",
								params: { id: String(t.invoiceId) }
							}
						}, {
							default: N(() => [z(U(t.invoiceNumber), 1)]),
							_: 2
						}, 1032, ["to"])]),
						n("td", null, U(t.debtorName ?? "—"), 1),
						n("td", Ft, U(t.mandateReference), 1),
						n("td", It, U(V($)(t.amountCents)), 1),
						n("td", null, [t.status === "returned" ? (J(), B(I, { key: 0 }, [z(U(V(y)("rechnungswerk", "Zurückgegeben")) + " ", 1), n("div", Lt, U(function(e) {
							let t = e.returnedAt === null ? "—" : m7(e.returnedAt);
							return e.returnReason ? y("rechnungswerk", "{reason}, erfasst am {date}", {
								reason: e.returnReason,
								date: t
							}) : y("rechnungswerk", "erfasst am {date}", { date: t });
						}(t)), 1)], 64)) : (J(), B(I, { key: 1 }, [z(U(e.status === "submitted" ? V(y)("rechnungswerk", "Eingereicht") : V(y)("rechnungswerk", "In der Datei")), 1)], 64))]),
						n("td", Rt, [a.value && e.status === "submitted" && t.status === "included" ? (J(), R(V(q), {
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
							default: N(() => [z(U(V(y)("rechnungswerk", "Als Rücklastschrift erfassen")), 1)]),
							_: 1
						}, 8, ["disabled", "onClick"])) : K("", !0)])
					]))), 128))])]))])])) : K("", !0)], 64);
				}), 128))])])]))]),
				L(f6, {
					open: v.value !== null,
					name: ue.value,
					message: de.value,
					confirmLabel: k.value,
					destructive: v.value?.kind === "discard",
					onClose: i[2] ||= (e) => v.value = null,
					onConfirm: fe
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel",
					"destructive"
				]),
				L(E8, {
					open: S.value !== null,
					number: S.value?.number ?? null,
					sequenceType: S.value?.sequenceType ?? null,
					onClose: i[3] ||= (e) => S.value = null,
					onConfirm: oe
				}, null, 8, [
					"open",
					"number",
					"sequenceType"
				])
			]);
		};
	}
}), [["__scopeId", "data-v-a997f564"]]), Bt = { class: "rw-view" }, Vt = { class: "rw-view__head" }, Ht = {
	key: 5,
	class: "rw-table-wrap"
}, Ut = { class: "rw-table" }, Wt = { class: "num" }, Gt = ["onClick"], Kt = { class: "num" }, qt = { class: "rw-col-actions" }, Jt = {
	key: 0,
	class: "rw-actions"
}, Yt = { class: "rw-resume-choice" }, Xt = [
	{
		path: "/",
		redirect: { name: "invoices" }
	},
	{
		path: "/invoices",
		name: "invoices",
		component: by
	},
	{
		path: "/invoices/new",
		name: "invoice-new",
		component: pE
	},
	{
		path: "/invoices/:id",
		name: "invoice-detail",
		component: pE,
		props: !0
	},
	{
		path: "/quotes",
		name: "quotes",
		component: rD
	},
	{
		path: "/quotes/new",
		name: "quote-new",
		component: pE
	},
	{
		path: "/quotes/:id",
		name: "quote-detail",
		component: pE,
		props: !0
	},
	{
		path: "/recurring",
		name: "recurring",
		component: /* @__PURE__ */ X(/* @__PURE__ */ H({
			__name: "RecurringView",
			setup(e) {
				let t = gs(), r = w5(), i = ch(), a = j(() => !dh()), o = j(() => i.info?.canEdit === !0), s = j(() => o.value && !a.value), c = T(""), u = T(!1), d = T(""), f = T(null), p = T(null), m = T(!1), h = (e) => ({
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
				return yr(() => {
					r.fetchAll().catch((e) => b(e, y("rechnungswerk", "Laden fehlgeschlagen")));
				}), (e, i) => (J(), B("div", Bt, [
					n("div", Vt, [n("h2", null, U(V(y)("rechnungswerk", "Serienrechnungen")), 1), s.value ? (J(), R(V(q), {
						key: 0,
						variant: "primary",
						onClick: v
					}, {
						default: N(() => [z(U(V(y)("rechnungswerk", "Serie anlegen")), 1)]),
						_: 1
					})) : K("", !0)]),
					c.value ? (J(), R(V(Q), {
						key: 0,
						type: "error",
						text: c.value
					}, nr({ _: 2 }, [u.value ? {
						name: "actions",
						fn: N(() => [L(tx)]),
						key: "0"
					} : void 0]), 1032, ["text"])) : K("", !0),
					a.value ? (J(), R(V(Q), {
						key: 1,
						type: "info",
						text: V(y)("rechnungswerk", "Serienrechnungen sind Teil von WerkPlus. Der geplante Lauf ist pausiert.")
					}, {
						actions: N(() => [L(tx)]),
						_: 1
					}, 8, ["text"])) : K("", !0),
					d.value ? (J(), R(V(Q), {
						key: 2,
						type: "success",
						text: d.value
					}, null, 8, ["text"])) : K("", !0),
					V(r).loading && V(r).series.length === 0 ? (J(), R(V(xe), {
						key: 3,
						size: 32
					})) : !V(r).loading && V(r).series.length === 0 ? (J(), R(V(ve), {
						key: 4,
						name: V(y)("rechnungswerk", "Noch keine Serienrechnungen"),
						description: V(y)("rechnungswerk", "Lege eine Serie aus einer Rechnungsvorlage an. In dieser Phase werden dabei noch keine Rechnungen erzeugt.")
					}, {
						icon: N(() => [L(tp, { size: 20 })]),
						_: 1
					}, 8, ["name", "description"])) : V(r).series.length > 0 ? (J(), B("div", Ht, [n("table", Ut, [n("thead", null, [n("tr", null, [
						n("th", null, U(V(y)("rechnungswerk", "Status")), 1),
						n("th", null, U(V(y)("rechnungswerk", "Name")), 1),
						n("th", null, U(V(y)("rechnungswerk", "Empfänger")), 1),
						n("th", null, U(V(y)("rechnungswerk", "Intervall")), 1),
						n("th", null, U(V(y)("rechnungswerk", "Nächster Termin")), 1),
						n("th", null, U(V(y)("rechnungswerk", "Modus")), 1),
						n("th", Wt, U(V(y)("rechnungswerk", "Brutto")), 1),
						i[1] ||= n("th", { class: "rw-col-actions" }, null, -1)
					])]), n("tbody", null, [(J(!0), B(I, null, l(V(r).series, (e) => (J(), B("tr", {
						key: e.id,
						class: "rw-row-clickable rw-recurring-row",
						onClick: (n) => function(e) {
							t.push({
								name: "recurring-detail",
								params: { id: String(e) }
							});
						}(e.id)
					}, [
						n("td", null, U(h(e.status)), 1),
						n("td", null, U(e.name), 1),
						n("td", null, U(e.template.recipientName ?? V(y)("rechnungswerk", "Ohne Empfänger")), 1),
						n("td", null, U(g(e.intervalMonths)), 1),
						n("td", null, U(V(p7)(e.nextRunDate)), 1),
						n("td", null, U(_(e.mode)), 1),
						n("td", Kt, U(V($)(e.template.totalCents)), 1),
						n("td", qt, [o.value ? (J(), B("div", Jt, [
							e.status === "active" ? (J(), R(V(q), {
								key: 0,
								variant: "tertiary",
								onClick: ct((t) => function(e) {
									p.value = e, f.value = "pause";
								}(e), ["stop"])
							}, {
								default: N(() => [z(U(V(y)("rechnungswerk", "Anhalten")), 1)]),
								_: 1
							}, 8, ["onClick"])) : e.status === "paused" && s.value ? (J(), R(V(q), {
								key: 1,
								variant: "tertiary",
								onClick: ct((t) => function(e) {
									s.value && (p.value = e, m.value = !1, f.value = "resume");
								}(e), ["stop"])
							}, {
								default: N(() => [z(U(V(y)("rechnungswerk", "Fortsetzen")), 1)]),
								_: 1
							}, 8, ["onClick"])) : K("", !0),
							e.status !== "ended" && s.value ? (J(), R(V(q), {
								key: 2,
								variant: "tertiary",
								onClick: ct((t) => function(e) {
									s.value && (p.value = e, f.value = "end");
								}(e), ["stop"])
							}, {
								default: N(() => [z(U(V(y)("rechnungswerk", "Beenden")), 1)]),
								_: 1
							}, 8, ["onClick"])) : K("", !0),
							L(V(q), {
								variant: "tertiary",
								onClick: ct((t) => function(e) {
									p.value = e, f.value = "delete";
								}(e), ["stop"])
							}, {
								default: N(() => [z(U(V(y)("rechnungswerk", "Löschen")), 1)]),
								_: 1
							}, 8, ["onClick"])
						])) : K("", !0)])
					], 8, Gt))), 128))])])])) : K("", !0),
					L(f6, {
						open: f.value === "pause",
						name: V(y)("rechnungswerk", "Serie anhalten"),
						message: V(y)("rechnungswerk", "Solange die Serie angehalten ist, werden für sie keine Termine vorgemerkt."),
						confirmLabel: V(y)("rechnungswerk", "Anhalten"),
						onClose: ee,
						onConfirm: x
					}, null, 8, [
						"open",
						"name",
						"message",
						"confirmLabel"
					]),
					L(f6, {
						open: f.value === "resume",
						name: V(y)("rechnungswerk", "Serie fortsetzen"),
						message: V(y)("rechnungswerk", "Wie sollen verpasste Termine behandelt werden?"),
						confirmLabel: V(y)("rechnungswerk", "Fortsetzen"),
						onClose: ee,
						onConfirm: te
					}, {
						default: N(() => [n("label", Yt, [Y(n("input", {
							"onUpdate:modelValue": i[0] ||= (e) => m.value = e,
							type: "checkbox"
						}, null, 512), [[it, m.value]]), z(" " + U(V(y)("rechnungswerk", "Verpasste Termine für spätere Entwürfe vormerken")), 1)])]),
						_: 1
					}, 8, [
						"open",
						"name",
						"message",
						"confirmLabel"
					]),
					L(f6, {
						open: f.value === "end",
						name: V(y)("rechnungswerk", "Serie beenden"),
						message: V(y)("rechnungswerk", "Die Serie wird endgültig beendet. Bereits erzeugte Rechnungen bleiben unverändert."),
						confirmLabel: V(y)("rechnungswerk", "Beenden"),
						destructive: "",
						onClose: ee,
						onConfirm: ne
					}, null, 8, [
						"open",
						"name",
						"message",
						"confirmLabel"
					]),
					L(f6, {
						open: f.value === "delete",
						name: V(y)("rechnungswerk", "Serie löschen"),
						message: V(y)("rechnungswerk", "Nur eine Serie ohne bereits erzeugte Läufe kann gelöscht werden."),
						confirmLabel: V(y)("rechnungswerk", "Löschen"),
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
		}), [["__scopeId", "data-v-7e7efa41"]])
	},
	{
		path: "/recurring/new",
		name: "recurring-new",
		component: pE
	},
	{
		path: "/recurring/:id",
		name: "recurring-detail",
		component: pE,
		props: !0
	},
	{
		path: "/sepa-batches",
		name: "sepa-batches",
		component: zt
	},
	{
		path: "/customers",
		name: "customers",
		component: aF
	},
	{
		path: "/reports",
		name: "reports",
		component: vA
	},
	{
		path: "/products",
		name: "products",
		component: vj
	},
	{
		path: "/text-snippets",
		name: "text-snippets",
		component: bM
	},
	{
		path: "/me",
		name: "my-contact",
		component: TL
	},
	{
		path: "/audit",
		name: "audit",
		component: cQ
	},
	{
		path: "/settings",
		name: "settings",
		component: TZ
	}
], Zt = function(e) {
	let t = e.matcher || Es(e.routes, e), n = e.parseQuery || ss, r = e.stringifyQuery || cs, i = e.history, a = us(), o = us(), s = us(), c = at(eo), l = at(0), u = eo;
	ro && e.scrollBehavior && "scrollRestoration" in history && (history.scrollRestoration = "manual");
	let d = vn.bind(null, (e) => "" + e), f = vn.bind(null, (e) => e == null ? e : function(e) {
		return function(e) {
			return pa(e).replace(Ti, "%23").replace(na, "%3F");
		}(e).replace(ea, "%2F");
	}(e)), m = vn.bind(null, ga);
	function h(e, a) {
		if (l.value, typeof e == "string") {
			a ||= e.startsWith("/") ? eo : c.value;
			let r = ya(n, e, a.path), o = t.resolve({ path: r.path }, a), s = i.createHref(r.fullPath);
			return sn(r, o, {
				params: m(o.params),
				redirectedFrom: void 0,
				href: s
			});
		}
		a = sn({}, a || (e.path != null && e.path.startsWith("/") && !("name" in e && e.name) ? eo : c.value));
		let o;
		e.path == null ? (o = sn({}, e, { params: f(e.params) }), a.params = f(a.params)) : o = sn({}, e, { path: ya(n, e.path, a.path).path });
		let s = t.resolve(o, a), u = e.hash || "";
		s.params = d(m(s.params));
		let p = function(e, t) {
			let n = t.query ? e(t.query) : "";
			return t.path + (n && "?") + n + (t.hash || "");
		}(r, sn({}, e, {
			hash: function(e) {
				return pa(e).replace(la, "{").replace(da, "}").replace(sa, "^");
			}(u),
			path: s.path
		})), h = i.createHref(p);
		return sn({
			fullPath: p,
			hash: u,
			query: r === cs ? ls(e.query) : e.query || {}
		}, s, {
			redirectedFrom: void 0,
			href: h
		});
	}
	function _(e) {
		return typeof e == "string" ? ya(n, e, c.value.path) : sn({}, e);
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
			return typeof i == "string" && (i = i.includes("?") || i.includes("#") ? i = _(i) : { path: i }, i.params = {}), sn({
				query: e.query,
				hash: e.hash,
				params: i.path == null ? e.params : {}
			}, i);
		}
	}
	function b(e, t) {
		let n = u = h(e), i = c.value, a = e.state, o = e.force, s = e.replace === !0, l = ee(n, i);
		if (l) return b(sn(_(l), {
			state: typeof l == "object" ? sn({}, a, l.state) : a,
			force: o,
			replace: s
		}), t || n);
		let d = n, f;
		return d.redirectedFrom = t, !o && xa(r, i, n) && (f = rn(16, {
			to: d,
			from: i
		}), O(i, i)), (f ? Promise.resolve(f) : ne(d, i)).catch((e) => yt(e) ? yt(e, 2) ? e : D(e) : ae(e, d, i)).then((e) => {
			if (e) {
				if (yt(e, 2)) return b(sn({ replace: s }, _(e.to), {
					state: typeof e.to == "object" ? sn({}, a, e.to.state) : a,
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
		let t = ce.values().next().value;
		return t && typeof t.runWithContext == "function" ? t.runWithContext(e) : e();
	}
	function ne(e, t) {
		let n, [r, i, s] = hs(e, t);
		n = ms(r.reverse(), "beforeRouteLeave", e, t);
		for (let i of r) i.leaveGuards.forEach((r) => {
			n.push(fs(r, e, t));
		});
		let c = x.bind(null, e, t);
		return n.push(c), ue(n).then(() => {
			n = [];
			for (let r of a.list()) n.push(fs(r, e, t));
			return n.push(c), ue(n);
		}).then(() => {
			n = ms(i, "beforeRouteUpdate", e, t);
			for (let r of i) r.updateGuards.forEach((r) => {
				n.push(fs(r, e, t));
			});
			return n.push(c), ue(n);
		}).then(() => {
			n = [];
			for (let r of s) if (r.beforeEnter) {
				if (pr(r.beforeEnter)) for (let i of r.beforeEnter) n.push(fs(i, e, t));
				else n.push(fs(r.beforeEnter, e, t));
			}
			return n.push(c), ue(n);
		}).then(() => (e.matched.forEach((e) => e.enterCallbacks = {}), n = ms(s, "beforeRouteEnter", e, t, te), n.push(c), ue(n))).then(() => {
			n = [];
			for (let r of o.list()) n.push(fs(r, e, t));
			return n.push(c), ue(n);
		}).catch((e) => yt(e, 8) ? e : Promise.reject(e));
	}
	function S(e, t, n) {
		s.list().forEach((r) => te(() => r(e, t, n)));
	}
	function C(e, t, n, r, a) {
		let o = v(e, t);
		if (o) return o;
		let s = t === eo, l = ro && (s || !n) && function(e) {
			let t = Co(e, 0), n = xo[t];
			return delete xo[t], So(), n;
		}(e.fullPath);
		n && (r || s ? i.replace(e.fullPath, a) : i.push(e.fullPath, a)), c.value = e, O(e, t, l), D();
	}
	let w;
	function re() {
		w ||= i.listen((e, t, n) => {
			if (!le.listening) return;
			let r = h(e), a = ee(r, le.currentRoute.value);
			if (a) {
				b(sn(a, {
					replace: !0,
					force: !0
				}), r).catch(gr);
				return;
			}
			u = r;
			let o = c.value;
			ro && n.delta && wo(o.fullPath, n.delta), ne(r, o).catch((e) => yt(e, 12) ? e : yt(e, 2) ? (b(sn(_(e.to), { force: !0 }), r).then((e) => {
				yt(e, 20) && !n.delta && n.type === "pop" && i.go(-1, !1);
			}).catch(gr), Promise.reject()) : (n.delta && i.go(-n.delta, !1), ae(e, r, o))).then((e) => {
				(e ||= C(r, o, !1)) && (n.delta && !yt(e, 8) ? i.go(-n.delta, !1) : n.type === "pop" && yt(e, 20) && i.go(-1, !1)), S(r, o, e);
			}).catch(gr);
		});
	}
	let T = us(), E = us(), ie;
	function ae(e, t, n) {
		D(e);
		let r = E.list();
		return r.length ? r.forEach((r) => r(e, t, n)) : console.error(e), Promise.reject(e);
	}
	function D(e) {
		return ie || (ie = !e, re(), T.list().forEach(([t, n]) => e ? n(e) : t()), T.reset()), e;
	}
	function O(t, n, r) {
		let { scrollBehavior: i } = e;
		return !ro || !i ? Promise.resolve() : _n().then(() => i(t, n, r || null)).then((e) => t === c.value && e && yo(e)).catch((e) => t === c.value && ae(e, t, n));
	}
	let oe = (e) => i.go(e), se, ce = /* @__PURE__ */ new Set(), le = {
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
		resolve: h,
		options: e,
		push: y,
		replace: function(e) {
			return y(sn(_(e), { replace: !0 }));
		},
		go: oe,
		back: () => oe(-1),
		forward: () => oe(1),
		beforeEach: a.add,
		beforeResolve: o.add,
		afterEach: s.add,
		onError: E.add,
		isReady: function() {
			return ie && c.value !== eo ? Promise.resolve() : new Promise((e, t) => {
				T.add([e, t]);
			});
		},
		install(e) {
			e.vapor || (e.component("RouterLink", ao), e.component("RouterView", ho)), e.config.globalProperties.$router = le, Object.defineProperty(e.config.globalProperties, "$route", {
				enumerable: !0,
				get: () => V(c)
			}), ro && !se && c.value === eo && (se = !0, y(i.location).catch((e) => {})), e.provide(g, le), e.provide(Ce, to(c)), e.provide(p, c);
			let t = e.unmount;
			ce.add(e), e.unmount = function() {
				ce.delete(e), ce.size < 1 && (u = eo, w && w(), w = null, c.value = eo, se = !1, ie = !1), t();
			};
		}
	};
	function ue(e) {
		return e.reduce((e, t) => e.then(() => te(t)), Promise.resolve());
	}
	return le;
}({
	history: function(e) {
		return (e = location.host ? e || location.pathname + location.search : "").includes("#") || (e += "#"), rs(e);
	}(),
	routes: Xt
});
// src/main.js
document.addEventListener("DOMContentLoaded", () => {
	let e = S(fh);
	e.use(ui()), e.use(Zt), e.use(s, { themes: { tooltip: { delay: {
		show: 100,
		hide: 0
	} } } }), e.mount(".app-rechnungswerk");
});
