import { $ as e, $n as t, $t as n, An as r, At as i, B as a, Bn as o, Bt as s, C as c, Cn as l, Ct as u, D as d, Dn as f, Dt as p, E as m, En as h, Et as g, F as _, Fn as v, Ft as y, G as ee, Gn as b, Gt as x, H as te, Hn as ne, Ht as S, I as C, In as w, J as re, Jn as T, Jt as E, K as ie, Kn as ae, Kt as D, L as O, Ln as oe, Lt as se, Mn as ce, Mt as le, N as ue, Nn as de, Nt as k, O as fe, On as pe, Ot as me, P as he, Pn as ge, Q as A, Qt as j, R as M, Rn as N, Rt as _e, S as ve, Sn as ye, St as be, T as xe, Tn as Se, Tt as Ce, U as we, Un as P, Ut as Te, V as Ee, Vn as et, Vt as tt, W as nt, Wn as F, Wt as rt, X as it, Xn as at, Xt as I, Y as ot, Yn as st, Yt as L, Z as ct, Zn as lt, Zt as ut, _ as dt, _n as ft, _t as pt, a as mt, an as R, ar as ht, at as gt, bn as _t, bt as vt, cn as yt, ct as bt, dn as xt, dt as St, en as z, et as Ct, f as wt, fn as Tt, ft as Et, g as en, gn as tn, gt as nn, h as rn, hn as an, ht as B, i as on, in as V, ir as sn, it as cn, jt as ln, k as un, kt as dn, ln as fn, lt as pn, m as mn, mn as hn, mt as gn, n as _n, nn as H, nr as U, nt as vn, o as yn, on as W, or as G, ot as bn, p as xn, pn as K, pt as Sn, q as Cn, qn as wn, qt as Tn, r as En, rn as er, rr as q, rt as tr, s as nr, sn as rr, st as ir, t as ar, tn as J, tr as or, tt as sr, un as cr, ut as Y, v as lr, vn as ur, vt as dr, w as fr, wn as pr, wt as mr, xn as X, xt as hr, y as gr, yn as _r, yt as vr, z as yr, zn as Z, zt as br } from "./NcSelect-We9x1YA8.chunk.mjs";
// node_modules/pinia/dist/pinia.js
var xr = typeof window < "u", Sr, Cr = (e) => Sr = e, wr = Symbol();
function Tr(e) {
	return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var Er = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof global == "object" && global.global === global ? global : typeof globalThis == "object" ? globalThis : { HTMLElement: null };
function ei(e, { autoBom: t = !1 } = {}) {
	return t && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob(["﻿", e], { type: e.type }) : e;
}
function ti(e, t, n) {
	let r = new XMLHttpRequest();
	r.open("GET", e), r.responseType = "blob", r.onload = function() {
		oi(r.response, t, n);
	}, r.onerror = function() {
		console.error("could not download file");
	}, r.send();
}
function ni(e) {
	let t = new XMLHttpRequest();
	t.open("HEAD", e, !1);
	try {
		t.send();
	} catch {}
	return t.status >= 200 && t.status <= 299;
}
function ri(e) {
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
var ii = typeof navigator == "object" ? navigator : { userAgent: "" }, ai = /Macintosh/.test(ii.userAgent) && /AppleWebKit/.test(ii.userAgent) && !/Safari/.test(ii.userAgent), oi = xr ? typeof HTMLAnchorElement < "u" && "download" in HTMLAnchorElement.prototype && !ai ? function(e, t = "download", n) {
	let r = document.createElement("a");
	r.download = t, r.rel = "noopener", typeof e == "string" ? (r.href = e, r.origin === location.origin ? ri(r) : ni(r.href) ? ti(e, t, n) : (r.target = "_blank", ri(r))) : (r.href = URL.createObjectURL(e), setTimeout(function() {
		URL.revokeObjectURL(r.href);
	}, 4e4), setTimeout(function() {
		ri(r);
	}, 0));
} : "msSaveOrOpenBlob" in ii ? function(e, t = "download", n) {
	if (typeof e == "string") {
		if (ni(e)) ti(e, t, n);
		else {
			let t = document.createElement("a");
			t.href = e, t.target = "_blank", setTimeout(function() {
				ri(t);
			});
		}
	} else navigator.msSaveOrOpenBlob(ei(e, n), t);
} : function(e, t, n, r) {
	if ((r ||= open("", "_blank")) && (r.document.title = r.document.body.innerText = "downloading..."), typeof e == "string") return ti(e, t, n);
	let i = e.type === "application/octet-stream", a = /constructor/i.test(String(Er.HTMLElement)) || "safari" in Er, o = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((o || i && a || ai) && typeof FileReader < "u") {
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
} : () => {}, { assign: si } = Object;
function ci() {
	let e = o(!0), t = e.run(() => T({})), n = [], r = [], i = b({
		install(e) {
			Cr(i), i._a = e, e.provide(wr, i), e.config.globalProperties.$pinia = i, r.forEach((e) => n.push(e)), r = [];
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
var li = () => {};
function ui(e, t, n, r = li) {
	e.add(t);
	let i = () => {
		e.delete(t) && r();
	};
	return !n && et() && ae(i), i;
}
function di(e, ...t) {
	e.forEach((e) => {
		e(...t);
	});
}
var fi = (e) => e(), pi = Symbol(), mi = Symbol();
function hi(e, t) {
	e instanceof Map && t instanceof Map ? t.forEach((t, n) => e.set(n, t)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
	for (let n in t) {
		if (!Object.hasOwn(t, n)) continue;
		let r = t[n], i = e[n];
		if (Tr(i) && Tr(r) && Object.hasOwn(e, n) && !P(r) && !ne(r)) {
			e[n] = hi(i, r);
			let t = lt(e)[n];
			P(t) && F(t) && or(t);
		} else e[n] = r;
	}
	return e;
}
var gi = Symbol();
function _i(e) {
	return !e || typeof e != "object" || !Object.hasOwn(e, gi);
}
var { assign: vi } = Object;
function yi(e) {
	return !!(P(e) && e.effect);
}
function bi(e, n, r, i) {
	let { state: a, actions: o, getters: s } = n, c = r.state.value[e];
	return xi(e, function() {
		return c || 
		/* istanbul ignore if */
		(r.state.value[e] = a ? a() : {}), vi(t(r.state.value[e]), o, Object.keys(s || {}).reduce((t, n) => (t[n] = b(j(() => {
			Cr(r);
			let t = r._s.get(e);
			return s[n].call(t, t);
		})), t), {}));
	}, n, r, i, !0);
}
function xi(e, t, n = {}, r, i, a) {
	let s, c = vi({ actions: {} }, n), l = { deep: !0 }, u, d, f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), m, h = r.state.value[e];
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
		}) : (hi(r.state.value[e], t), n = {
			type: "patch object",
			payload: t,
			storeId: e,
			events: m
		});
		let i = g = Symbol();
		hn().then(() => {
			g === i && (u = !0);
		}), d = !0, di(f, n, r.state.value[e]);
	}
	let v = a ? function() {
		let { state: e } = n, t = e ? e() : {};
		this.$patch((e) => {
			vi(e, t);
		});
	} : li, y = (t, n = "") => {
		if (pi in t) return t[mi] = n, t;
		let i = function() {
			Cr(r);
			let n = Array.from(arguments), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s;
			di(p, {
				args: n,
				name: i[mi],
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
				throw di(o, e), e;
			}
			return s instanceof Promise ? s.then((e) => (di(a, e), e)).catch((e) => (di(o, e), Promise.reject(e))) : (di(a, s), s);
		};
		return i[pi] = !0, i[mi] = n, i;
	}, ee = {
		_p: r,
		$id: e,
		$onAction: ui.bind(null, p),
		$patch: _,
		$reset: v,
		$subscribe(t, n = {}) {
			if (f.has(t)) return li;
			let i = ui(f, t, n.detached, () => a()), a = s.run(() => w(() => r.state.value[e], (r) => {
				(n.flush === "sync" ? d : u) && t({
					storeId: e,
					type: "direct",
					events: m
				}, r);
			}, vi({}, l, n)));
			return i;
		},
		$dispose: function() {
			s.stop(), f.clear(), p.clear(), r._s.delete(e);
		}
	}, b = wn(ee);
	r._s.set(e, b);
	let x = (r._a && r._a.runWithContext || fi)(() => r._e.run(() => (s = o()).run(() => t({ action: y }))));
	for (let t in x) {
		let n = x[t];
		P(n) && !yi(n) || ne(n) ? a || (h && _i(n) && (P(n) ? n.value = h[t] : (n instanceof Set || n instanceof Map ? n.clear() : Array.isArray(n) && (n.length = 0), hi(n, h[t]))), r.state.value[e][t] = n) : typeof n == "function" && (x[t] = y(n, t), c.actions[t] = n);
	}
	return vi(b, x), vi(lt(b), x), Object.defineProperty(b, "$state", {
		get: () => r.state.value[e],
		set: (e) => {
			_((t) => {
				vi(t, e);
			});
		}
	}), r._p.forEach((e) => {
		let t = s.run(() => e({
			store: b,
			app: r._a,
			pinia: r,
			options: c
		}));
		vi(b, t);
	}), h && a && n.hydrate && n.hydrate(b.$state, h), d = u = !0, b;
}
function Si(e, t, n) {
	let r, i = typeof t == "function";
	r = i ? n : t;
	function a(n, a) {
		let o = cr();
		return (n ||= o ? xt(wr, null) : null) && Cr(n), (n = Sr)._s.has(e) || (i ? xi(e, t, r, n) : bi(e, r, n)), n._s.get(e);
	}
	return a.$id = e, a;
}
// node_modules/vue-router/dist/typeGuards-a487bc08.js
var Ci = /#/g, wi = /&/g, Ti = /\//g, Ei = /=/g, ea = /\?/g, ta = /\+/g, na = /'/g, ra = /%5B/g, ia = /%5D/g, aa = /%5E/g, oa = /%60/g, sa = /%7B/g, ca = /%7C/g, la = /%7D/g, ua = /%20/g;
function da(e) {
	return e == null ? "" : encodeURI("" + e).replace(ca, "|").replace(ra, "[").replace(ia, "]");
}
function fa(e) {
	return da(e).replace(ta, "%2B").replace(ua, "+").replace(Ci, "%23").replace(wi, "%26").replace(na, "%27").replace(oa, "`").replace(sa, "{").replace(la, "}").replace(aa, "^");
}
function pa(e) {
	return fa(e).replace(Ei, "%3D");
}
function ma(e) {
	if (e == null) return null;
	try {
		return decodeURIComponent("" + e);
	} catch {}
	return "" + e;
}
var ha = /\/$/, ga = (e) => e.replace(ha, "");
function _a(e, t, n = "/") {
	let r, i = {}, a = "", o = "", s = t.indexOf("#"), c = t.indexOf("?");
	return (c = s >= 0 && c > s ? -1 : c) >= 0 && (r = t.slice(0, c), a = t.slice(c, s > 0 ? s : t.length), i = e(a.slice(1))), s >= 0 && (r ??= t.slice(0, s), o = t.slice(s, t.length)), r = wa(r ?? t, n), {
		fullPath: r + a + o,
		path: r,
		query: i,
		hash: ma(o)
	};
}
function va(e, t) {
	return !t || !e.toLowerCase().startsWith(t.toLowerCase()) ? e : e.slice(t.length) || "/";
}
function ya(e, t, n) {
	let r = t.matched.length - 1, i = n.matched.length - 1;
	return r > -1 && r === i && ba(t.matched[r], n.matched[i]) && xa(t.params, n.params) && e(t.query) === e(n.query) && t.hash === n.hash;
}
function ba(e, t) {
	return (e.aliasOf || e) === (t.aliasOf || t);
}
function xa(e, t) {
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (var n in e) if (!Sa(e[n], t[n])) return !1;
	return !0;
}
function Sa(e, t) {
	return dr(e) ? Ca(e, t) : dr(t) ? Ca(t, e) : (e && e.valueOf()) === (t && t.valueOf());
}
function Ca(e, t) {
	return dr(t) ? e.length === t.length && e.every((e, n) => e === t[n]) : e.length === 1 && e[0] === t;
}
function wa(e, t) {
	if (pt(e)) return e;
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
var Ta = {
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
function Ea(e) {
	let t = {};
	for (let n in Ta) Object.defineProperty(t, n, {
		get: () => e.value[n],
		enumerable: !0
	});
	return st(t);
}
function eo(e) {
	return typeof e == "string" || typeof e == "symbol";
}
// node_modules/vue-router/dist/RouterView-9b4182bc.js
var to = typeof document < "u";
function no(e) {
	let t = xt(g), n = xt(Ce), r = j(() => {
		let n = U(e.to);
		return t.resolve(n);
	}), i = j(() => {
		let { matched: e } = r.value, { length: t } = e, i = e[t - 1], a = n.matched;
		if (!i || !a.length) return -1;
		let o = a.findIndex(ba.bind(null, i));
		if (o > -1) return o;
		let s = so(e[t - 2]);
		return t > 1 && so(i) === s && a[a.length - 1].path !== s ? a.findIndex(ba.bind(null, e[t - 2])) : o;
	}), a = j(() => i.value > -1 && oo(n.params, r.value.params)), o = j(() => i.value > -1 && i.value === n.matched.length - 1 && xa(n.params, r.value.params));
	return {
		route: r,
		href: j(() => r.value.href),
		isActive: a,
		isExactActive: o,
		navigate: function(n = {}) {
			if (ao(n)) {
				n.preventDefault?.();
				let r = t[U(e.replace) ? "replace" : "push"](U(e.to)).catch(mr);
				return e.viewTransition && typeof document < "u" && "startViewTransition" in document && document.startViewTransition(() => r), r;
			}
			return Promise.resolve();
		}
	};
}
var ro = /* @__PURE__ */ W({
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
	useLink: no,
	setup(e, { slots: t }) {
		let n = wn(no(e)), { options: r } = xt(g), i = j(() => ({
			[co(e.activeClass, r.linkActiveClass, "router-link-active")]: n.isActive,
			[co(e.exactActiveClass, r.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
		}));
		return () => {
			var r;
			let a = t.default && ((r = t.default(n)).length === 1 ? r[0] : r);
			return e.custom ? a : fn("a", {
				"aria-current": n.isExactActive ? e.ariaCurrentValue : null,
				href: n.href,
				onClick: n.navigate,
				class: i.value
			}, a);
		};
	}
}), io = /\b_blank\b/i;
function ao(e, t = e.currentTarget) {
	return !(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || e.defaultPrevented || e.button || io.test(t?.getAttribute?.("target") || ""));
}
function oo(e, t) {
	for (let n in t) {
		let r = t[n], i = e[n];
		if (dr(r)) {
			if (!dr(i) || i.length !== r.length || r.some((e, t) => e.valueOf() !== i[t].valueOf())) return !1;
		} else if (r !== i) return !1;
	}
	return !0;
}
function so(e) {
	return e ? e.aliasOf ? e.aliasOf.path : e.path : "";
}
var co = (e, t, n) => e ?? t ?? n;
function lo(e, t) {
	let n = xt(p), r = j(() => e.route || n.value), i = xt(dn, 0), a = j(() => {
		let e = U(i), { matched: t } = r.value, n;
		for (; (n = t[e]) && !n.components;) e++;
		return e;
	}), o = j(() => r.value.matched[a.value]);
	ye(dn, j(() => a.value + 1)), ye(be, o), ye(p, r), ye(Ce, Ea(r));
	let s = /* @__PURE__ */ new Set();
	ye(me, s);
	let c = at(), l = Ta;
	return w(() => [
		c.value,
		o.value,
		e.name
	], ([e, n, r], [i, a, o]) => {
		n && a && a !== n && e && e === i && (n.leaveGuards.size || (n.leaveGuards = a.leaveGuards), n.updateGuards.size || (n.updateGuards = a.updateGuards)), t && e && n && (!a || !ba(n, a) || !i) && t(e, n, r);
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
function uo(e, t, n) {
	(t.enterCallbacks && t.enterCallbacks[n] || []).forEach((t) => t(e));
}
function fo(e, t) {
	if (!e) return null;
	let n = e(t);
	return n.length === 1 ? n[0] : n;
}
var po = /* @__PURE__ */ W({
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
		let [r, i, a, o, s] = lo(e, uo), { app: c } = rr().appContext;
		return () => {
			let s = r.value, l = e.name, u = i.value, d = u && u.components[l];
			if (!d) return fo(n.default, {
				Component: d,
				route: s
			});
			let f = (e) => {
				u.instances && (u.instances[l] = a.value), hn(() => {
					for (; !e.el && e.component;) e = e.component.subTree;
					e.el?.getRootNode() === c._container.getRootNode() && o(s);
				});
			}, p = u.props[l], m = p ? p === !0 ? s.params : typeof p == "function" ? p(s) : p : null, h = fn(d, B({}, m, t, {
				onVnodeUnmounted: (e) => {
					e.component.isUnmounted && u.instances && (u.instances[l] = null);
				},
				onVnodeMounted: f,
				onVnodeUpdated: f,
				ref: a
			}));
			return fo(n.default, {
				Component: h,
				route: s
			}) || h;
		};
	}
});
// node_modules/vue-router/dist/devtools-e9b65c50.js
function mo(e) {
	if (!e) {
		if (to) {
			let t = document.querySelector("base");
			e = t && t.getAttribute("href") || "/", e = e.replace(/^\w+:\/\/[^/]+/, "");
		} else e = "/";
	}
	return e[0] !== "/" && e[0] !== "#" && (e = "/" + e), ga(e);
}
var ho = /^[^#]+#/;
function go(e, t) {
	return e.replace(ho, "#") + t;
}
function _o(e) {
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
var vo = "vue-router:scroll", yo = /*#__PURE__*/ function() {
	try {
		return B({}, JSON.parse(sessionStorage[vo]));
	} catch {
		return {};
	}
}();
function bo() {
	try {
		sessionStorage[vo] = JSON.stringify(yo);
	} catch {}
}
function xo(e, t) {
	let n = history.state?.position ?? window.navigation?.currentEntry?.index;
	return (n == null ? -1 : n - t) + e;
}
function So(e, t = 0) {
	history.scrollRestoration === "manual" && (yo[xo(e, t)] = {
		left: window.scrollX,
		top: window.scrollY
	}, bo());
}
function Co(e, t = !1) {
	for (let n in yo) {
		let r = parseInt(n, 10);
		(r === e || !t && r > e) && delete yo[n];
	}
	bo();
}
function wo(e, t) {
	let { pathname: n, search: r, hash: i } = t, a = e.indexOf("#");
	if (a > -1) {
		let t = i.includes(e.slice(a)) ? e.slice(a).length : 1, n = i.slice(t);
		return n[0] !== "/" && (n = "/" + n), va(n, "");
	}
	return va(n, e) + r + i;
}
function To(e, t, n, r) {
	let i = [], a = [], o = null, s = ({ state: a }) => {
		let s = wo(e, location), c = n.value, l = t.value, u = 0;
		if (a) {
			if (n.value = s, t.value = a, o && o === c) {
				o = null;
				return;
			}
			u = l ? a.position - l.position : 0;
		} else t.value = B({}, l, {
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
		So(n.value);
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
function Eo(e, t, n, r = !1) {
	return {
		back: e,
		current: t,
		forward: n,
		replaced: r,
		position: window.history.length
	};
}
function es(e) {
	let { history: t, location: n } = window, r = { value: wo(e, n) }, i = { value: t.state };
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
			let o = B({}, i.value, t.state, { forward: e });
			a(o.current, o, !0), Co(o.position), So(o.current), a(e, B({}, Eo(r.value, e, null), { position: o.position + 1 }, n), !1), r.value = e;
		},
		replace: function(e, n) {
			let o = B({}, t.state, Eo(i.value.back, e, i.value.forward, !0), n, { position: i.value.position });
			a(e, o, !0), Co(o.position, !0), r.value = e;
		}
	};
}
function ts(e) {
	e = mo(e);
	let t = es(e), n = To(e, t.state, t.location, t.replace), r = B({
		location: "",
		base: e,
		go: function(e, t = !0) {
			t || n.pauseListeners(), history.go(e);
		},
		createHref: go.bind(null, e)
	}, t, n);
	return Object.defineProperty(r, "location", {
		enumerable: !0,
		get: () => t.location.value
	}), Object.defineProperty(r, "state", {
		enumerable: !0,
		get: () => t.state.value
	}), r;
}
var ns = {
	type: 0,
	value: ""
}, rs = /[a-zA-Z0-9_]/;
function is(e) {
	if (!e) return [[]];
	if (e === "/") return [[ns]];
	if (!pt(e)) throw Error(`Invalid path "${e}"`);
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
			c === "(" ? n = 2 : rs.test(c) ? f() : (d(), n = 0, c !== "*" && c !== "?" && c !== "+" && s--);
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
function as(e) {
	let t = {};
	if (e === "" || e === "?") return t;
	let n = (e[0] === "?" ? e.slice(1) : e).split("&");
	for (let e = 0; e < n.length; ++e) {
		let r = n[e].replace(ta, " "), i = r.indexOf("="), a = ma(i < 0 ? r : r.slice(0, i)), o = i < 0 ? null : ma(r.slice(i + 1));
		if (a in t) {
			let e = t[a];
			dr(e) || (e = t[a] = [e]), e.push(o);
		} else t[a] = o;
	}
	return t;
}
function os(e) {
	let t = "";
	for (let n in e) {
		let r = e[n];
		n = pa(n), r == null ? r !== void 0 && (t += (t.length ? "&" : "") + n) : (dr(r) ? r.map((e) => e && fa(e)) : [r && fa(r)]).forEach((e) => {
			e !== void 0 && (t += (t.length ? "&" : "") + n, e != null && (t += "=" + e));
		});
	}
	return t;
}
function ss(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[n] = dr(r) ? r.map((e) => e == null ? null : "" + e) : r == null ? r : "" + r);
	}
	return t;
}
function cs() {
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
function ls(e, t, n) {
	if (xt(pe, null)) return;
	let r = e.value;
	if (!r) return;
	let i = r, a = () => {
		i[t].delete(n);
	};
	_t(a), ur(a), an(() => {
		let r = e.value;
		r && (i = r), i[t].add(n);
	}), i[t].add(n);
}
function us(e, t, n, r, i, a = (e) => e()) {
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
function ds(e, t) {
	return e.__vapor ? void 0 : (e.__vccOpts || e)[t];
}
function fs(e, t, n, r, i = (e) => e()) {
	let a = [];
	for (let o of e) for (let e in o.components) {
		let s = o.components[e];
		if (t === "beforeRouteEnter" || o.instances[e]) {
			if (hr(s)) {
				let c = ds(s, t);
				c && a.push(us(c, n, r, o, e, i));
			} else {
				let c = s();
				a.push(() => c.then((a) => {
					if (!a) throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);
					let s = vr(a) ? a.default : a;
					o.mods[e] = a, o.components[e] = s;
					let c = ds(s, t);
					return c && us(c, n, r, o, e, i)();
				}));
			}
		}
	}
	return a;
}
function ps(e, t) {
	let n = [], r = [], i = [], a = Math.max(t.matched.length, e.matched.length);
	for (let o = 0; o < a; o++) {
		let a = t.matched[o];
		a && (e.matched.find((e) => ba(e, a)) ? r.push(a) : n.push(a));
		let s = e.matched[o];
		s && (t.matched.find((e) => ba(e, s)) || i.push(s));
	}
	return [
		n,
		r,
		i
	];
}
// node_modules/vue-router/dist/useApi-d90e6499.js
function ms() {
	return xt(g);
}
function hs(e) {
	return xt(Ce);
}
var gs = "[^/]+?", _s = {
	sensitive: !1,
	strict: !1,
	start: !0,
	end: !0
}, vs = /[.+*?^${}()[\]/\\|]/g;
function ys(e, t) {
	let n = B({}, _s, t), r = [], i = n.start ? "^" : "", a = [], o = e.some((e) => e.some((e) => e.type === 1 && /\\[1-9k]/.test(e.regexp || "")));
	for (let t of e) {
		let e = t.length ? [] : [90];
		n.strict && !t.length && (i += "/");
		for (let r = 0; r < t.length; r++) {
			let s = t[r], c = 40 + (n.sensitive ? .25 : 0);
			if (s.type === 0) r || (i += "/"), i += s.value.replace(vs, "\\$&"), c += 40;
			else if (s.type === 1) {
				let { value: e, repeatable: n, optional: l, regexp: u } = s;
				a.push({
					name: e,
					repeatable: n,
					optional: l
				});
				let d = u || gs;
				if (d !== gs) {
					c += 10;
					try {
						RegExp(`(${d})`);
					} catch (t) {
						throw Error(`Invalid custom RegExp for param "${e}" (${d}): ` + t.message);
					}
				}
				let f = n && d !== ".+" && d !== ".*" ? `((?:${d})(?:/(?:${d}))*)` : `(${d})`, p = t[r + 1], m = t[r + 2];
				o || u || n || !m || m.type !== 1 || m.regexp || p.type !== 0 || (f = `([^/](?:(?!${p.value.replace(vs, "\\$&")})[^/])*)`), r || (f = l && t.length < 2 ? `(?:/${f})` : "/" + f), l && (f += "?"), i += f, c += 20, l && (c += -8), n && (c += -20), d === ".*" && (c += -50);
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
					if (dr(c) && !o) throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);
					let l = dr(c) ? c.join("/") : c;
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
function bs(e, t) {
	let n = 0;
	for (; n < e.length && n < t.length;) {
		let r = t[n] - e[n];
		if (r) return r;
		n++;
	}
	return e.length < t.length ? e.length === 1 && e[0] === 80 ? -1 : 1 : e.length > t.length ? t.length === 1 && t[0] === 80 ? 1 : -1 : 0;
}
function xs(e, t) {
	let n = 0, r = e.score, i = t.score;
	for (; n < r.length && n < i.length;) {
		let e = bs(r[n], i[n]);
		if (e) return e;
		n++;
	}
	if (Math.abs(i.length - r.length) === 1) {
		if (Ss(r)) return 1;
		if (Ss(i)) return -1;
	}
	return i.length - r.length;
}
function Ss(e) {
	let t = e[e.length - 1];
	return e.length > 0 && t[t.length - 1] < 0;
}
var Cs = {
	strict: !1,
	end: !0,
	sensitive: !1
};
function ws(e, t, n) {
	let r = ys(is(e.path), n), i = B(r, {
		record: e,
		parent: t,
		children: [],
		alias: []
	});
	return t && !i.record.aliasOf == !t.record.aliasOf && t.children.push(i), i;
}
function Ts(e, t) {
	let n = [], r = /* @__PURE__ */ new Map();
	t = u(Cs, t);
	function i(e, n, r) {
		let s = !r, c = ec(e);
		c.aliasOf = r && r.record;
		let l = u(t, e), d = [c];
		if ("alias" in e) {
			let t = typeof e.alias == "string" ? [e.alias] : e.alias;
			for (let e of t) d.push(ec(B({}, c, {
				components: r ? r.record.components : c.components,
				path: e,
				aliasOf: r ? r.record : c
			})));
		}
		let f, p;
		for (let t of d) {
			let { path: u } = t;
			if (n && !pt(u)) {
				let e = n.record.path, r = e[e.length - 1] === "/" ? "" : "/";
				t.path = n.record.path + (u && r + u);
			}
			if (f = ws(t, n, l), r ? r.alias.push(f) : ((p ||= f) !== f && p.alias.push(f), s && e.name && !nc(f) && a(e.name)), oc(f) && o(f), c.children) {
				let e = c.children;
				for (let t = 0; t < e.length; t++) i(e[t], f, r && r.children[t]);
			}
			r ||= f;
		}
		return p ? () => {
			a(p);
		} : mr;
	}
	function a(e) {
		if (eo(e)) {
			let t = r.get(e);
			t && (r.delete(e), n.splice(n.indexOf(t), 1), t.children.forEach(a), t.alias.forEach(a));
		} else {
			let t = n.indexOf(e);
			t > -1 && (n.splice(t, 1), e.record.name && r.delete(e.record.name)), e.children.forEach(a), e.alias.forEach(a);
		}
	}
	function o(e) {
		let t = ic(e, n);
		n.splice(t, 0, e), e.record.name && !nc(e) && r.set(e.record.name, e);
	}
	return e.forEach((e) => i(e)), {
		addRoute: i,
		resolve: function(e, t) {
			let i, a = {}, o, s;
			if ("name" in e && e.name) {
				if (!(i = r.get(e.name))) throw nn(1, { location: e });
				s = i.record.name;
				let n = Es(t.params, i.keys.filter((e) => !e.optional).concat(i.parent ? i.parent.keys.filter((e) => e.optional) : []).map((e) => e.name));
				a = B({}, n, e.params && Es(e.params, i.keys.map((e) => e.name))), rc(i, a, n), o = i.stringify(a);
			} else if (e.path != null) o = e.path, (i = n.find((e) => e.re.test(o))) && (a = i.parse(o), s = i.record.name, i.keys.forEach((e) => {
				e.optional && !a[e.name] && delete a[e.name];
			}));
			else {
				if (!(i = t.name ? r.get(t.name) : n.find((e) => e.re.test(t.path)))) throw nn(1, {
					location: e,
					currentLocation: t
				});
				s = i.record.name, a = B({}, t.params, e.params), rc(i, a, t.params), o = i.stringify(a);
			}
			let c = [], l = i;
			for (; l;) c.unshift(l.record), l = l.parent;
			return {
				name: s,
				path: o,
				params: a,
				matched: c,
				meta: c.reduce((e, t) => B(e, t.meta), {})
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
function Es(e, t) {
	let n = {};
	for (let r of t) r in e && (n[r] = e[r]);
	return n;
}
function ec(e) {
	let t = {
		path: e.path,
		redirect: e.redirect,
		name: e.name,
		meta: e.meta || {},
		aliasOf: e.aliasOf,
		beforeEnter: e.beforeEnter,
		props: tc(e),
		children: e.children || [],
		instances: {},
		leaveGuards: /* @__PURE__ */ new Set(),
		updateGuards: /* @__PURE__ */ new Set(),
		enterCallbacks: {},
		components: "components" in e ? e.components || null : e.component && { default: e.component }
	};
	return Object.defineProperty(t, "mods", { value: {} }), t;
}
function tc(e) {
	let t = {}, n = e.props || !1;
	if ("component" in e) t.default = n;
	else for (let r in e.components) t[r] = typeof n == "object" ? n[r] : n;
	return t;
}
function nc(e) {
	for (; e;) {
		if (e.record.aliasOf) return !0;
		e = e.parent;
	}
	return !1;
}
function rc(e, t, n) {
	for (let r in t) if (t[r] == null) {
		let i = e.keys.find((e) => e.name === r);
		i && !i.optional && r in n ? t[r] = n[r] : delete t[r];
	}
}
function ic(e, t) {
	let n = 0, r = t.length;
	for (; n !== r;) {
		let i = n + r >> 1;
		xs(e, t[i]) < 0 ? r = i : n = i + 1;
	}
	let i = ac(e);
	return i && (r = t.lastIndexOf(i, r - 1)), r;
}
function ac(e) {
	let t = e;
	for (; t = t.parent;) if (oc(t) && xs(e, t) === 0) return t;
}
function oc({ record: e }) {
	return !!(e.name || e.components && Object.keys(e.components).length || e.redirect);
}
// node_modules/@nextcloud/vue/dist/chunks/constants2.mjs
var sc = /* @__PURE__ */ Symbol.for("NcContent:setHasAppNavigation"), cc = /* @__PURE__ */ Symbol.for("NcContent:selector");
// node_modules/@nextcloud/vue/dist/chunks/NcContent.mjs
ct(bn);
var lc = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM140 44C132.268 44 126 50.268 126 58V292C126 299.732 132.268 306 140 306H372C379.732 306 386 299.732 386 292V58C386 50.268 379.732 44 372 44H140Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", uc = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM112 44C119.732 44 126 50.268 126 58V292C126 299.732 119.732 306 112 306H20C12.268 306 6 299.732 6 292V58C6 50.268 12.268 44 20 44H112Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", dc = { class: "vue-skip-actions__container" }, fc = { class: "vue-skip-actions__headline" }, pc = { class: "vue-skip-actions__buttons" }, mc = /* @__PURE__ */ St(/* @__PURE__ */ W({
	__name: "NcContent",
	props: { appName: {} },
	setup(e) {
		let t = e;
		ye(sc, function(e) {
			a.value = e, o.value ||= "navigation";
		}), ye(cc, "#content-vue"), ye("appName", j(() => t.appName));
		let r = bt(), a = T(!1), o = T(), s = j(() => o.value === "navigation" ? uc : lc);
		tn(() => {
			let e = document.getElementById("skip-actions");
			e && (e.innerHTML = "", e.classList.add("vue-skip-actions"));
		});
		function c() {
			i("toggle-navigation", { open: !0 }), hn(() => {
				window.location.hash = "app-navigation-vue", document.getElementById("app-navigation-vue").focus();
			});
		}
		return (t, i) => (X(), H("div", {
			id: "content-vue",
			class: q(["content", [`app-${e.appName.toLowerCase()}`, { "content--legacy": U(Sn) }]])
		}, [(X(), z(ut, { to: "#skip-actions" }, [n("div", dc, [
			n("div", fc, G(U(A)("Keyboard navigation help")), 1),
			n("div", pc, [Z(R(Y, {
				href: "#app-navigation-vue",
				variant: "tertiary",
				onClick: L(c, ["prevent"]),
				onFocusin: i[0] ||= (e) => o.value = "navigation",
				onMouseover: i[1] ||= (e) => o.value = "navigation"
			}, {
				default: N(() => [V(G(U(A)("Skip to app navigation")), 1)]),
				_: 1
			}, 512), [[Tn, a.value]]), R(Y, {
				href: "#app-content-vue",
				variant: "tertiary",
				onFocusin: i[2] ||= (e) => o.value = "content",
				onMouseover: i[3] ||= (e) => o.value = "content"
			}, {
				default: N(() => [V(G(U(A)("Skip to main content")), 1)]),
				_: 1
			})]),
			Z(R(pn, {
				class: "vue-skip-actions__image",
				svg: s.value,
				size: "auto"
			}, null, 8, ["svg"]), [[Tn, !U(r)]])
		])])), pr(t.$slots, "default", {}, void 0, !0)], 2));
	}
}), [["__scopeId", "data-v-8ad15cd8"]]), hc = { name: "NcAppNavigationList" }, gc = { class: "app-navigation-list" }, _c = /* @__PURE__ */ St(hc, [["render", function(e, t, n, r, i, a) {
	return X(), H("ul", gc, [pr(e.$slots, "default", {}, void 0, !0)]);
}], ["__scopeId", "data-v-d72957ed"]]);
// node_modules/@nextcloud/vue/dist/chunks/NcAppNavigation.mjs
ct(sr);
var vc = { class: "app-navigation-toggle-wrapper" }, yc = /* @__PURE__ */ St(/* @__PURE__ */ W({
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
		return (e, r) => (X(), H("div", vc, [R(U(Y), {
			class: "app-navigation-toggle",
			"aria-controls": "app-navigation-vue",
			"aria-expanded": t.value ? "true" : "false",
			"aria-label": n.value,
			title: n.value,
			variant: "tertiary",
			onClick: r[0] ||= (e) => t.value = !t.value
		}, {
			icon: N(() => [R(pn, {
				path: U(ie),
				directional: ""
			}, null, 8, ["path"])]),
			_: 1
		}, 8, [
			"aria-expanded",
			"aria-label",
			"title"
		])]));
	}
}), [["__scopeId", "data-v-e8177cc7"]]), bc = [
	"aria-hidden",
	"aria-label",
	"aria-labelledby",
	"inert"
], xc = { class: "app-navigation__search" }, Sc = /* @__PURE__ */ St(/* @__PURE__ */ W({
	__name: "NcAppNavigation",
	props: {
		ariaLabel: {},
		ariaLabelledby: {}
	},
	setup(e) {
		let t = e, r, a = xt(sc, () => v("NcAppNavigation is not mounted inside NcContent, this is probably an error."), !1), o = ge("appNavigationContainer"), s = bt(), c = T(!s.value), l = j(() => s.value && c.value);
		oe(() => {
			!t.ariaLabel && !t.ariaLabelledby && v("NcAppNavigation requires either `ariaLabel` or `ariaLabelledby` to be set for accessibility.");
		}), w(s, (e) => {
			c.value = !e, i("navigation-toggled", { open: c.value });
		}), w(l, () => {
			f();
		}), _r(() => {
			a(!0), ln("toggle-navigation", d), i("navigation-toggled", { open: c.value }), r = it(o.value, {
				allowOutsideClick: !0,
				clickOutsideDeactivates: () => (s.value && (r.deactivate({ returnFocus: !1 }), u(!1)), !1),
				fallbackFocus: o.value,
				trapStack: M(),
				escapeDeactivates: !1
			}), f();
		}), _t(() => {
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
		return (t, r) => (X(), H("div", {
			ref: "appNavigationContainer",
			class: q(["app-navigation", {
				"app-navigation--closed": !c.value,
				"app-navigation--legacy": U(Sn)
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
			n("div", xc, [pr(t.$slots, "search", {}, void 0, !0)]),
			n("div", { class: q(["app-navigation__body", { "app-navigation__body--no-list": !t.$slots.list }]) }, [pr(t.$slots, "default", {}, void 0, !0)], 2),
			t.$slots.list ? (X(), z(_c, {
				key: 0,
				class: "app-navigation__list"
			}, {
				default: N(() => [pr(t.$slots, "list", {}, void 0, !0)]),
				_: 3
			})) : J("", !0),
			pr(t.$slots, "footer", {}, void 0, !0)
		], 40, bc), R(yc, {
			open: c.value,
			"onUpdate:open": u
		}, null, 8, ["open"])], 2));
	}
}), [["__scopeId", "data-v-afbf8e82"]]), Cc = {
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
}, wc = ["aria-hidden", "aria-label"], Tc = [
	"fill",
	"width",
	"height"
], Ec = { key: 0 }, el = /* @__PURE__ */ St(Cc, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Ec, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, Tc))], 16, wc);
}]]), tl = {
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
}, nl = ["aria-hidden", "aria-label"], rl = [
	"fill",
	"width",
	"height"
], il = { key: 0 }, al = /* @__PURE__ */ St(tl, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", il, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z" }, null, -1)], 8, rl))], 16, nl);
}]]);
// node_modules/@nextcloud/vue/dist/chunks/NcInputConfirmCancel.mjs
ct(Ct);
var ol = {
	name: "NcInputConfirmCancel",
	components: {
		IconArrowRight: al,
		IconClose: C,
		NcButton: Y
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
		return { isLegacy34: Sn };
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
}, sl = ["placeholder"], cl = /* @__PURE__ */ St(ol, [["render", function(e, t, r, i, a, o) {
	let s = Se("IconArrowRight"), c = Se("NcButton"), l = Se("IconClose");
	return X(), H("div", { class: q(["app-navigation-input-confirm", { "app-navigation-input-confirm--legacy": i.isLegacy34 }]) }, [n("form", {
		onSubmit: t[1] ||= L((...e) => o.confirm && o.confirm(...e), ["prevent"]),
		onKeydown: t[2] ||= E(L((...e) => o.cancel && o.cancel(...e), [
			"exact",
			"stop",
			"prevent"
		]), ["esc"]),
		onClick: t[3] ||= L(() => {}, ["stop", "prevent"])
	}, [
		Z(n("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.valueModel = e,
			type: "text",
			class: "app-navigation-input-confirm__input",
			placeholder: r.placeholder
		}, null, 8, sl), [[D, o.valueModel]]),
		R(c, {
			"aria-label": a.labelConfirm,
			type: "submit",
			variant: "primary",
			onClick: L(o.confirm, ["stop", "prevent"])
		}, {
			icon: N(() => [R(s, { size: 20 })]),
			_: 1
		}, 8, ["aria-label", "onClick"]),
		R(c, {
			"aria-label": a.labelCancel,
			type: "reset",
			variant: r.primary ? "primary" : "tertiary",
			onClick: L(o.cancel, ["stop", "prevent"])
		}, {
			icon: N(() => [R(l, { size: 20 })]),
			_: 1
		}, 8, [
			"aria-label",
			"variant",
			"onClick"
		])
	], 32)], 2);
}], ["__scopeId", "data-v-6926a0b8"]]), ll = /* @__PURE__ */ W({
	__name: "NcVNodes",
	props: { vnodes: {} },
	setup(e) {
		let t = e, n = de();
		function r() {
			let e = t.vnodes || n.default?.({});
			return Array.isArray(e) && e.length === 1 ? e[0] : e;
		}
		return (e, t) => (X(), z(f(r)));
	}
}), ul = {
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
}, dl = ["aria-hidden", "aria-label"], fl = [
	"fill",
	"width",
	"height"
], pl = { key: 0 }, ml = /* @__PURE__ */ St(ul, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", pl, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z" }, null, -1)], 8, fl))], 16, dl);
}]]), hl = {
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
}, gl = ["aria-hidden", "aria-label"], _l = [
	"fill",
	"width",
	"height"
], vl = { key: 0 }, yl = /* @__PURE__ */ St(hl, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", vl, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z" }, null, -1)], 8, _l))], 16, gl);
}]]);
ct(vn);
var bl = /* @__PURE__ */ St({
	name: "NcAppNavigationIconCollapsible",
	components: {
		NcButton: Y,
		ChevronDown: O,
		ChevronUp: el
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
		return { isLegacy34: Sn };
	},
	computed: { labelButton() {
		return this.open ? A("Collapse menu") : A("Open menu");
	} },
	methods: { onClick(e) {
		this.$emit("click", e);
	} }
}, [["render", function(e, t, n, r, i, a) {
	let o = Se("ChevronUp"), s = Se("ChevronDown"), c = Se("NcButton");
	return X(), z(c, {
		class: q(["icon-collapse", {
			"icon-collapse--active": n.active,
			"icon-collapse--open": n.open
		}]),
		"aria-label": a.labelButton,
		variant: n.active && r.isLegacy34 ? "tertiary-on-primary" : "tertiary",
		onClick: a.onClick
	}, {
		icon: N(() => [n.open ? (X(), z(o, {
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
}], ["__scopeId", "data-v-cfbd3794"]]);
ct(tr, ir);
var xl = {
	name: "NcAppNavigationItem",
	components: {
		NcActions: m,
		NcActionButton: he,
		NcAppNavigationIconCollapsible: bl,
		NcInputConfirmCancel: cl,
		NcLoadingIcon: xe,
		NcVNodes: ll,
		Pencil: ml,
		Undo: yl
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
			isLegacy34: Sn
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
}, Sl = ["id"], Cl = [
	"aria-current",
	"aria-description",
	"aria-expanded",
	"href",
	"target",
	"title",
	"onClick"
], wl = {
	key: 0,
	class: "editingContainer"
}, Tl = {
	key: 1,
	class: "app-navigation-entry__deleted"
}, El = { class: "app-navigation-entry__deleted-description" }, eu = {
	key: 0,
	class: "app-navigation-entry__counter-wrapper"
}, tu = {
	key: 0,
	class: "app-navigation-entry__children"
}, nu = /* @__PURE__ */ St(xl, [["render", function(e, t, r, i, a, o) {
	let s = Se("NcLoadingIcon"), c = Se("NcInputConfirmCancel"), l = Se("Pencil"), u = Se("NcActionButton"), d = Se("Undo"), p = Se("NcActions"), m = Se("NcAppNavigationIconCollapsible");
	return X(), H("li", {
		id: r.id,
		class: q([{
			"app-navigation-entry--opened": a.opened,
			"app-navigation-entry--pinned": r.pinned,
			"app-navigation-entry--collapsible": r.allowCollapse && !!e.$slots.default
		}, "app-navigation-entry-wrapper"])
	}, [(X(), z(f(o.isRouterLink ? "router-link" : "NcVNodes"), sn(yt({ ...o.isRouterLink && {
		custom: !0,
		to: r.to
	} })), {
		default: N(({ href: f, navigate: h, isActive: g }) => [n("div", { class: q(["app-navigation-entry", {
			"app-navigation-entry--editing": a.editingActive,
			"app-navigation-entry--deleted": r.undo,
			"app-navigation-entry--legacy": i.isLegacy34,
			active: r.to && g || r.active
		}]) }, [
			r.undo ? J("", !0) : (X(), H("a", {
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
				onKeydown: t[3] ||= E(L((...e) => o.handleTab && o.handleTab(...e), ["exact"]), ["tab"])
			}, [
				n("div", { class: q(["app-navigation-entry-icon", { [r.icon]: r.icon }]) }, [r.loading ? (X(), z(s, { key: 0 })) : pr(e.$slots, "icon", { active: r.active || r.to && g }, void 0, !0, 1)], 2),
				n("span", { class: q(["app-navigation-entry__name", { "hidden-visually": a.editingActive }]) }, G(r.name), 3),
				a.editingActive ? (X(), H("div", wl, [R(c, {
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
				])])) : J("", !0)
			], 40, Cl)),
			r.undo ? (X(), H("div", Tl, [n("div", El, G(r.name), 1)])) : J("", !0),
			(e.$slots.actions || e.$slots.counter || r.editable || r.undo) && !a.editingActive ? (X(), H("div", {
				key: 2,
				class: q(["app-navigation-entry__utils", { "app-navigation-entry__utils--display-actions": r.forceDisplayActions || a.menuOpenLocalValue || r.menuOpen }])
			}, [e.$slots.counter ? (X(), H("div", eu, [pr(e.$slots, "counter", {}, void 0, !0)])) : J("", !0), e.$slots.actions || r.editable && !a.editingActive || r.undo ? (X(), z(p, {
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
				icon: N(() => [pr(e.$slots, "menu-icon", {}, void 0, !0)]),
				default: N(() => [
					r.editable && !a.editingActive ? (X(), z(u, {
						key: 0,
						"aria-label": o.editButtonAriaLabel,
						onClick: o.handleEdit
					}, {
						icon: N(() => [R(l, { size: 20 })]),
						default: N(() => [V(" " + G(r.editLabel), 1)]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : J("", !0),
					r.undo ? (X(), z(u, {
						key: 1,
						"aria-label": o.undoButtonAriaLabel,
						onClick: o.handleUndo
					}, {
						icon: N(() => [R(d, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : J("", !0),
					pr(e.$slots, "actions", {}, void 0, !0)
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
			])) : J("", !0)], 2)) : J("", !0),
			r.allowCollapse && e.$slots.default ? (X(), z(m, {
				key: 3,
				active: r.to && g || r.active,
				open: a.opened,
				onClick: L(o.toggleCollapse, ["prevent", "stop"])
			}, null, 8, [
				"active",
				"open",
				"onClick"
			])) : J("", !0),
			pr(e.$slots, "extra", {}, void 0, !0)
		], 2)]),
		_: 3
	}, 16)), o.canHaveChildren && e.$slots.default ? (X(), H("ul", tu, [pr(e.$slots, "default", {}, void 0, !0)])) : J("", !0)], 10, Sl);
}], ["__scopeId", "data-v-b0315290"]]), ru = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
			}), s.value.forEach((e, t) => e.index = t), d.value && !fe && (fe = !0, hn(() => {
				ue(), he({ addedPane: s.value[t] }), _e("pane-add", { pane: s.value[t] }), fe = !1;
			}));
		}, me = (e) => {
			let t = s.value.findIndex((t) => t.id === e);
			s.value[t].el = null;
			let n = s.value.splice(t, 1)[0];
			s.value.forEach((e, t) => e.index = t), hn(() => {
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
		w(() => i.firstSplitter, () => ue()), w(() => i.horizontal, (e) => hn(() => {
			n("direction-changed", {
				horizontal: e,
				panes: s.value.map((e) => ({
					min: e.min,
					max: e.max,
					size: e.size
				}))
			});
		})), _r(() => {
			se(), ue(), he(), _e("ready"), d.value = !0;
		}), ft(() => d.value = !1);
		let ve = () => {
			let { class: e, ...t } = a;
			return fn("div", {
				ref: u,
				class: [h.value, e],
				...t
			}, o.default?.());
		};
		return ye("panes", s), ye("indexedPanes", c), ye("horizontal", j(() => i.horizontal)), ye("requestUpdate", k), ye("onPaneAdd", pe), ye("onPaneRemove", me), ye("onPaneClick", ne), (e, t) => (X(), z(f(ve)));
	}
}), iu = {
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
		let t = e, n = xt("requestUpdate"), r = xt("onPaneAdd"), i = xt("horizontal"), a = xt("onPaneRemove"), o = xt("onPaneClick"), s = rr()?.uid, c = xt("indexedPanes"), l = j(() => c.value[s]), u = T(null), d = j(() => {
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
		})), _r(() => {
			r({
				id: s,
				el: u.value,
				min: f.value,
				max: p.value,
				givenSize: t.size === void 0 ? null : d.value,
				size: d.value
			});
		}), ft(() => a(s)), (e, t) => (X(), H("div", {
			ref_key: "paneEl",
			ref: u,
			class: "splitpanes__pane",
			onClick: t[0] ||= (t) => U(o)(t, e._.uid),
			style: ht(m.value)
		}, [pr(e.$slots, "default")], 4));
	}
}, au = "missing-app-name";
try {
	au = "rechnungswerk";
} catch {
	un.error("The `@nextcloud/vue` library was used without setting / replacing the `appName`.");
}
var ou = au;
function su() {
	return U(xt("appName", ou));
}
var cu = function(e) {
	let t = !1, n;
	return (...r) => (t || (t = !0, n = e(...r)), n);
}(() => {
	let e = br("core", "apps", []), t = su();
	return e.find(({ id: e }) => e === t)?.name ?? t;
});
// node_modules/@nextcloud/vue/dist/chunks/NcAppContent.mjs
ct(gt);
var lu = /* @__PURE__ */ St(/* @__PURE__ */ W({
	__name: "NcAppContentDetailsToggle",
	setup(e) {
		let t = bt();
		w(t, n), _r(() => {
			n(t.value);
		}), ft(() => {
			t.value && n(!1);
		});
		function n(e = !0) {
			let t = document.querySelector(".app-navigation .app-navigation-toggle");
			t && (t.style.display = e ? "none" : "", e === !0 && i("toggle-navigation", { open: !1 }));
		}
		return (e, n) => (X(), z(U(Y), {
			"aria-label": U(A)("Go back to the list"),
			class: q(["app-details-toggle", { "app-details-toggle--mobile": U(t) }]),
			title: U(A)("Go back to the list"),
			variant: "tertiary"
		}, {
			icon: N(() => [R(U(pn), {
				directional: "",
				path: U(te)
			}, null, 8, ["path"])]),
			_: 1
		}, 8, [
			"aria-label",
			"class",
			"title"
		]));
	}
}), [["__scopeId", "data-v-a28923a1"]]), uu = {
	key: 0,
	class: "hidden-visually"
}, du = { class: "app-content-wrapper__list" }, fu = {
	key: 1,
	class: "app-content-wrapper"
}, pu = ue("nextcloud").persist().build(), mu = _e().theming?.name ?? "Nextcloud", hu = /* @__PURE__ */ St(/* @__PURE__ */ W({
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
		let r = ce(e, "showDetails"), a = t, o = su(), s = cu(), l = bt(), u = c(), d = fr(() => e.disableSwipe ? void 0 : u.value, { onSwipeEnd(e, t) {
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
			return t.add(mu), [...t.values()].join(" - ");
		});
		w(g, () => {
			g.value !== null && (document.title = g.value);
		}, { immediate: !0 }), w(() => e.paneConfigKey, v, { immediate: !0 }), _r(v);
		function _(e) {
			let t = Math.trunc(e.panes[0].size);
			pu.setItem(p.value, JSON.stringify(t)), f.value = t, a("resizeList", { size: t }), un.debug("[NcAppContent] pane config", { listPaneSize: t });
		}
		function v() {
			let e = parseInt(pu.getItem(p.value) ?? "", 10);
			!isNaN(e) && e !== f.value && (un.debug("[NcAppContent] pane config", { listPaneSize: e }), f.value = e);
		}
		return (t, i) => (X(), H("main", {
			id: "app-content-vue",
			class: q(["app-content no-snapper", { "app-content--has-list": !!t.$slots.list }])
		}, [
			e.pageHeading ? (X(), H("h1", uu, G(e.pageHeading), 1)) : J("", !0),
			t.$slots.list ? (X(), H(I, { key: 1 }, [U(l) || e.layout === "no-split" ? (X(), H("div", {
				key: 0,
				class: q(["app-content-wrapper app-content-wrapper--no-split", {
					"app-content-wrapper--show-details": r.value,
					"app-content-wrapper--show-list": !r.value,
					"app-content-wrapper--mobile": U(l)
				}])
			}, [
				r.value ? (X(), z(lu, {
					key: 0,
					onClick: i[0] ||= L((e) => r.value = !1, ["stop", "prevent"])
				})) : J("", !0),
				Z(n("div", du, [pr(t.$slots, "list", {}, void 0, !0)], 512), [[Tn, !r.value]]),
				r.value ? pr(t.$slots, "default", {}, void 0, !0, 1) : J("", !0)
			], 2)) : e.layout === "vertical-split" || e.layout === "horizontal-split" ? (X(), H("div", fu, [R(U(ru), {
				horizontal: e.layout === "horizontal-split",
				class: q(["default-theme", {
					"splitpanes--horizontal": e.layout === "horizontal-split",
					"splitpanes--vertical": e.layout === "vertical-split"
				}]),
				rtl: U(fe),
				onResized: _
			}, {
				default: N(() => [R(U(iu), {
					class: "splitpanes__pane-list",
					size: f.value || m.value.list.size,
					minSize: m.value.list.min,
					maxSize: m.value.list.max
				}, {
					default: N(() => [pr(t.$slots, "list", {}, void 0, !0)]),
					_: 3
				}, 8, [
					"size",
					"minSize",
					"maxSize"
				]), R(U(iu), {
					class: "splitpanes__pane-details",
					size: h.value,
					minSize: m.value.details.min,
					maxSize: m.value.details.max
				}, {
					default: N(() => [pr(t.$slots, "default", {}, void 0, !0)]),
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
			])])) : J("", !0)], 64)) : J("", !0),
			t.$slots.list ? J("", !0) : pr(t.$slots, "default", {}, void 0, !0, 2)
		], 2));
	}
}), [["__scopeId", "data-v-5de09463"]]), Q = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, gu = {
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
}, _u = ["aria-hidden", "aria-label"], vu = [
	"fill",
	"width",
	"height"
], yu = { key: 0 }, bu = /*#__PURE__*/ Q(gu, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", yu, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M13,9H18.5L13,3.5V9M6,2H14L20,8V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V4C4,2.89 4.89,2 6,2M15,18V16H6V18H15M18,14V12H6V14H18Z" }, null, -1)], 8, vu))], 16, _u);
}]]), xu = {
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
}, Su = ["aria-hidden", "aria-label"], Cu = [
	"fill",
	"width",
	"height"
], wu = { key: 0 }, Tu = /*#__PURE__*/ Q(xu, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", wu, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M6,2A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2H6M6,4H13V9H18V20H6V4M8,12V14H16V12H8M8,16V18H13V16H8Z" }, null, -1)], 8, Cu))], 16, Su);
}]]), Eu = {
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
}, ed = ["aria-hidden", "aria-label"], td = [
	"fill",
	"width",
	"height"
], nd = { key: 0 }, rd = /*#__PURE__*/ Q(Eu, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", nd, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z" }, null, -1)], 8, td))], 16, ed);
}]]), id = {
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
}, ad = ["aria-hidden", "aria-label"], od = [
	"fill",
	"width",
	"height"
], sd = { key: 0 }, cd = /*#__PURE__*/ Q(id, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", sd, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M2,10.96C1.5,10.68 1.35,10.07 1.63,9.59L3.13,7C3.24,6.8 3.41,6.66 3.6,6.58L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.66,6.72 20.82,6.88 20.91,7.08L22.36,9.6C22.64,10.08 22.47,10.69 22,10.96L21,11.54V16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V10.96C2.7,11.13 2.32,11.14 2,10.96M12,4.15V4.15L12,10.85V10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V12.69L14,15.59C13.67,15.77 13.3,15.76 13,15.6V19.29L19,15.91M13.85,13.36L20.13,9.73L19.55,8.72L13.27,12.35L13.85,13.36Z" }, null, -1)], 8, od))], 16, ad);
}]]), ld = {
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
}, ud = ["aria-hidden", "aria-label"], dd = [
	"fill",
	"width",
	"height"
], fd = { key: 0 }, pd = /*#__PURE__*/ Q(ld, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", fd, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M14,17H7V15H14M17,13H7V11H17M17,9H7V7H17M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, dd))], 16, ud);
}]]), md = {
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
}, hd = ["aria-hidden", "aria-label"], gd = [
	"fill",
	"width",
	"height"
], _d = { key: 0 }, vd = /*#__PURE__*/ Q(md, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", _d, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,8H4A2,2 0 0,0 2,10V14A2,2 0 0,0 4,16H5V20A1,1 0 0,0 6,21H8A1,1 0 0,0 9,20V16H12L17,20V4L12,8M15,15.6L13,14H4V10H13L15,8.4V15.6M21.5,12C21.5,13.71 20.54,15.26 19,16V8C20.53,8.75 21.5,10.3 21.5,12Z" }, null, -1)], 8, gd))], 16, hd);
}]]), yd = {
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
}, bd = ["aria-hidden", "aria-label"], xd = [
	"fill",
	"width",
	"height"
], Sd = { key: 0 }, Cd = /*#__PURE__*/ Q(yd, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Sd, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z" }, null, -1)], 8, xd))], 16, bd);
}]]), wd = {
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
}, Td = ["aria-hidden", "aria-label"], Ed = [
	"fill",
	"width",
	"height"
], ef = { key: 0 }, tf = /*#__PURE__*/ Q(wd, [["render", function(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-check-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", ef, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M23.5 17L18.5 22L15 18.5L16.5 17L18.5 19L22 15.5L23.5 17M13.09 20H6V4H13V9H18V13.09C18.33 13.04 18.66 13 19 13S19.67 13.04 20 13.09V8L14 2H6C4.89 2 4 2.9 4 4V20C4 21.11 4.89 22 6 22H13.81C13.46 21.39 13.21 20.72 13.09 20Z" }, null, -1)], 8, Ed))], 16, Td);
}]]), nf = {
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
}, rf = ["aria-hidden", "aria-label"], af = [
	"fill",
	"width",
	"height"
], of = { key: 0 }, sf = /*#__PURE__*/ Q(nf, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", of, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" }, null, -1)], 8, af))], 16, rf);
}]]), cf = {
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
}, lf = ["aria-hidden", "aria-label"], uf = [
	"fill",
	"width",
	"height"
], df = { key: 0 }, ff = /*#__PURE__*/ Q(cf, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", df, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,5A3,3 0 0,1 15,8A3,3 0 0,1 12,11A3,3 0 0,1 9,8A3,3 0 0,1 12,5M17.13,17C15.92,18.85 14.11,20.24 12,20.92C9.89,20.24 8.08,18.85 6.87,17C6.53,16.5 6.24,16 6,15.47C6,13.82 8.71,12.47 12,12.47C15.29,12.47 18,13.79 18,15.47C17.76,16 17.47,16.5 17.13,17Z" }, null, -1)], 8, uf))], 16, lf);
}]]), pf = {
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
}, mf = ["aria-hidden", "aria-label"], hf = [
	"fill",
	"width",
	"height"
], gf = { key: 0 }, _f = /*#__PURE__*/ Q(pf, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", gf, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3" }, null, -1)], 8, hf))], 16, mf);
}]]), vf = {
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
}, yf = ["aria-hidden", "aria-label"], bf = [
	"fill",
	"width",
	"height"
], xf = { key: 0 }, Sf = /*#__PURE__*/ Q(vf, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", xf, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z" }, null, -1)], 8, bf))], 16, yf);
}]]), Cf = {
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
}, wf = ["aria-hidden", "aria-label"], Tf = [
	"fill",
	"width",
	"height"
], Ef = { key: 0 }, ep = /*#__PURE__*/ Q(Cf, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Ef, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M2,15V12H5V10L9,13.5L5,17V15H2M22,8.7V10H10V8.7L16,5L22,8.7M10,17H22V19H10V17M15,11H17V16H15V11M11,11H13V16H11V11M19,11H21V16H19V11Z" }, null, -1)], 8, Tf))], 16, wf);
}]]), tp = {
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
}, np = ["aria-hidden", "aria-label"], rp = [
	"fill",
	"width",
	"height"
], ip = { key: 0 }, ap = /*#__PURE__*/ Q(tp, [["render", function(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon calendar-clock-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", ip, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M6 1V3H5C3.89 3 3 3.89 3 5V19C3 20.1 3.89 21 5 21H11.1C12.36 22.24 14.09 23 16 23C19.87 23 23 19.87 23 16C23 14.09 22.24 12.36 21 11.1V5C21 3.9 20.11 3 19 3H18V1H16V3H8V1M5 5H19V7H5M5 9H19V9.67C18.09 9.24 17.07 9 16 9C12.13 9 9 12.13 9 16C9 17.07 9.24 18.09 9.67 19H5M16 11.15C18.68 11.15 20.85 13.32 20.85 16C20.85 18.68 18.68 20.85 16 20.85C13.32 20.85 11.15 18.68 11.15 16C11.15 13.32 13.32 11.15 16 11.15M15 13V16.69L18.19 18.53L18.94 17.23L16.5 15.82V13Z" }, null, -1)], 8, rp))], 16, np);
}]]), op = {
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
}, sp = ["aria-hidden", "aria-label"], cp = [
	"fill",
	"width",
	"height"
], lp = { key: 0 }, up = /*#__PURE__*/ Q(op, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", lp, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M4,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M4,6V18H11V6H4M20,18V6H18.76C19,6.54 18.95,7.07 18.95,7.13C18.88,7.8 18.41,8.5 18.24,8.75L15.91,11.3L19.23,11.28L19.24,12.5L14.04,12.47L14,11.47C14,11.47 17.05,8.24 17.2,7.95C17.34,7.67 17.91,6 16.5,6C15.27,6.05 15.41,7.3 15.41,7.3L13.87,7.31C13.87,7.31 13.88,6.65 14.25,6H13V18H15.58L15.57,17.14L16.54,17.13C16.54,17.13 17.45,16.97 17.46,16.08C17.5,15.08 16.65,15.08 16.5,15.08C16.37,15.08 15.43,15.13 15.43,15.95H13.91C13.91,15.95 13.95,13.89 16.5,13.89C19.1,13.89 18.96,15.91 18.96,15.91C18.96,15.91 19,17.16 17.85,17.63L18.37,18H20M8.92,16H7.42V10.2L5.62,10.76V9.53L8.76,8.41H8.92V16Z" }, null, -1)], 8, cp))], 16, sp);
}]]), dp = {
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
}, fp = ["aria-hidden", "aria-label"], pp = [
	"fill",
	"width",
	"height"
], mp = { key: 0 }, hp = /*#__PURE__*/ Q(dp, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", mp, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, pp))], 16, fp);
}]]), gp = {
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
}, _p = ["aria-hidden", "aria-label"], vp = [
	"fill",
	"width",
	"height"
], yp = { key: 0 }, bp = /*#__PURE__*/ Q(gp, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", yp, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6H12L10,4Z" }, null, -1)], 8, vp))], 16, _p);
}]]), xp = {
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
}, Sp = ["aria-hidden", "aria-label"], Cp = [
	"fill",
	"width",
	"height"
], wp = { key: 0 }, Tp = /*#__PURE__*/ Q(xp, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", wp, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z" }, null, -1)], 8, Cp))], 16, Sp);
}]]), Ep = {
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
}, em = ["aria-hidden", "aria-label"], tm = [
	"fill",
	"width",
	"height"
], nm = { key: 0 }, rm = /*#__PURE__*/ Q(Ep, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", nm, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" }, null, -1)], 8, tm))], 16, em);
}]]), im = {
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
}, am = ["aria-hidden", "aria-label"], om = [
	"fill",
	"width",
	"height"
], sm = { key: 0 }, cm = /*#__PURE__*/ Q(im, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", sm, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12.87,15.07L10.33,12.56L10.36,12.53C12.1,10.59 13.34,8.36 14.07,6H17V4H10V2H8V4H1V6H12.17C11.5,7.92 10.44,9.75 9,11.35C8.07,10.32 7.3,9.19 6.69,8H4.69C5.42,9.63 6.42,11.17 7.67,12.56L2.58,17.58L4,19L9,14L12.11,17.11L12.87,15.07M18.5,10H16.5L12,22H14L15.12,19H19.87L21,22H23L18.5,10M15.88,17L17.5,12.67L19.12,17H15.88Z" }, null, -1)], 8, om))], 16, am);
}]]);
// src/api/client.ts
function lm(e) {
	return se(`/apps/rechnungswerk/api/v1${e}`);
}
function um(e) {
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
async function dm(e) {
	try {
		let { data: t } = await lr.get(lm(e));
		return t;
	} catch (e) {
		throw um(e);
	}
}
async function fm(e, t, n) {
	try {
		let { data: r } = n === void 0 ? await lr.post(lm(e), t) : await lr.post(lm(e), t, n);
		return r;
	} catch (e) {
		throw um(e);
	}
}
async function pm(e, t) {
	try {
		let { data: n } = await lr.patch(lm(e), t);
		return n;
	} catch (e) {
		throw um(e);
	}
}
async function mm(e, t) {
	try {
		let { data: n } = await lr.put(lm(e), t);
		return n;
	} catch (e) {
		throw um(e);
	}
}
async function hm(e) {
	try {
		let { data: t } = await lr.delete(lm(e));
		return t;
	} catch (e) {
		throw um(e);
	}
}
async function gm(e, t, n) {
	try {
		let r = new FormData();
		r.append("file", t);
		let { data: i } = await lr.post(lm(e), r, { onUploadProgress: (e) => {
			n !== void 0 && e.total !== void 0 && e.total > 0 && n(Math.round(e.loaded / e.total * 100));
		} });
		return i;
	} catch (e) {
		throw um(e);
	}
}
// src/api/whatsnew.ts
var _m = () => dm("/whatsnew"), vm = () => dm("/whatsnew/all"), ym = () => fm("/whatsnew/seen", {});
// src/utils/modalEsc.ts
function bm(e, t) {
	e.target?.closest?.(".v-select.vs--open") || t();
}
// src/werkplusLinks.ts
function xm() {
	return br("rechnungswerk", "werkplusLinks", {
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
}, ih = { key: 0 }, ah = ["href"], oh = { class: "actions" }, sh = "whatsnew-title", ch = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "WhatsNewDialog",
	setup(e, { expose: t }) {
		let r = xm(), i = {
			"account-group": rd,
			"chart-bar": Cd,
			cog: sf,
			counter: up,
			email: hp,
			"file-document": bu,
			folder: bp,
			magnify: Tp,
			star: rm,
			translate: cm
		}, a = T(!1), o = T([]), s = T(!1), c = y("rechnungswerk", "Was ist neu in RechnungsWerk");
		_r(async () => {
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
		} }), (e, t) => a.value ? (X(), z(U(gr), {
			key: 0,
			labelId: sh,
			onKeydown: t[0] ||= E((e) => U(bm)(e, u), ["esc"]),
			onClose: u
		}, {
			default: N(() => [n("div", Sm, [
				n("h2", { id: sh }, G(U(c)), 1),
				s.value && o.value.length === 0 ? (X(), H("p", Cm, G(U(y)("rechnungswerk", "Noch keine Neuerungen.")), 1)) : J("", !0),
				(X(!0), H(I, null, l(o.value, (e) => (X(), H("div", {
					key: e.version,
					class: "whatsnew__group"
				}, [n("p", wm, G(U(y)("rechnungswerk", "Version {version}", { version: e.version })), 1), (X(!0), H(I, null, l(e.entries, (t, a) => (X(), H("div", {
					key: e.version + "-" + a,
					class: "whatsnew__entry"
				}, [n("div", Tm, [(X(), z(f(function(e) {
					return i[e] ?? rm;
				}(t.icon)), { size: 22 }))]), n("div", Em, [
					n("h3", eh, [V(G(t.title) + " ", 1), t.plus ? (X(), H("span", th, "WerkPlus")) : J("", !0)]),
					n("p", nh, G(t.text), 1),
					t.where ? (X(), H("p", rh, [
						V(G(U(y)("rechnungswerk", "Zu finden unter")) + " ", 1),
						n("b", null, G(t.where), 1),
						t.adminOnly ? (X(), H("span", ih, G(" " + U(y)("rechnungswerk", "(nur für Administratoren)")), 1)) : J("", !0)
					])) : J("", !0),
					t.plus ? (X(), H("a", {
						key: 1,
						class: "whatsnew__link",
						href: U(r).features,
						target: "_blank",
						rel: "noreferrer noopener"
					}, G(U(y)("rechnungswerk", "Mehr zu WerkPlus")), 9, ah)) : J("", !0)
				])]))), 128))]))), 128)),
				n("div", oh, [R(U(Y), {
					variant: "primary",
					onClick: u
				}, {
					default: N(() => [V(G(s.value ? U(y)("rechnungswerk", "Schließen") : U(y)("rechnungswerk", "Alles klar")), 1)]),
					_: 1
				})])
			])]),
			_: 1
		})) : J("", !0);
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
], fh = { key: 0 }, ph = /*#__PURE__*/ Q(lh, [["render", function(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon source-repository-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", fh, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12.75,13.5C15.5,13.5 16.24,11.47 16.43,10.4C17.34,10.11 18,9.26 18,8.25C18,7 17,6 15.75,6C14.5,6 13.5,7 13.5,8.25C13.5,9.19 14.07,10 14.89,10.33C14.67,11 14,12 12,12C10.62,12 9.66,12.35 9,12.84V8.87C9.87,8.56 10.5,7.73 10.5,6.75C10.5,5.5 9.5,4.5 8.25,4.5C7,4.5 6,5.5 6,6.75C6,7.73 6.63,8.56 7.5,8.87V15.13C6.63,15.44 6,16.27 6,17.25C6,18.5 7,19.5 8.25,19.5C9.5,19.5 10.5,18.5 10.5,17.25C10.5,16.32 9.94,15.5 9.13,15.18C9.41,14.5 10.23,13.5 12.75,13.5M8.25,16.5A0.75,0.75 0 0,1 9,17.25A0.75,0.75 0 0,1 8.25,18A0.75,0.75 0 0,1 7.5,17.25A0.75,0.75 0 0,1 8.25,16.5M8.25,6A0.75,0.75 0 0,1 9,6.75A0.75,0.75 0 0,1 8.25,7.5A0.75,0.75 0 0,1 7.5,6.75A0.75,0.75 0 0,1 8.25,6M15.75,7.5A0.75,0.75 0 0,1 16.5,8.25A0.75,0.75 0 0,1 15.75,9A0.75,0.75 0 0,1 15,8.25A0.75,0.75 0 0,1 15.75,7.5Z" }, null, -1)], 8, dh))], 16, uh);
}]]), mh = /* @__PURE__ */ W({
	__name: "SourceCodeLink",
	setup(e) {
		let t = xm().source, n = T(null);
		return _r(() => {
			n.value?.$el?.querySelector("a")?.setAttribute("rel", "noopener noreferrer");
		}), (e, r) => U(t) ? (X(), z(U(nu), {
			key: 0,
			ref_key: "item",
			ref: n,
			name: U(y)("rechnungswerk", "Quellcode (AGPL)"),
			href: U(t)
		}, {
			icon: N(() => [R(ph, { size: 20 })]),
			_: 1
		}, 8, ["name", "href"])) : J("", !0);
	}
}), hh = () => dm("/permission-info"), gh = () => dm("/permissions"), _h = (e) => mm("/permissions", e), vh = (e) => dm(`/principals/search?query=${encodeURIComponent(e)}`), yh = Si("permissions", () => {
	let e = T(null), t = T(!1);
	return {
		info: e,
		loaded: t,
		fetch: async function() {
			try {
				e.value = await hh();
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
function bh() {
	return br("rechnungswerk", "sepaEnabled", !1) === !0;
}
function xh() {
	return br("rechnungswerk", "sepaOpenBatches", !1) === !0;
}
function Sh() {
	return br("rechnungswerk", "recurringEnabled", !1) === !0;
}
// src/App.vue
var Ch = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "App",
	setup(e) {
		let t = yh(), n = j(() => t.info?.hasAccess ?? !1), r = bh(), i = j(() => t.info?.isAdmin ?? !1), a = T(null);
		function o(e) {
			e?.preventDefault(), a.value?.openArchive();
		}
		return _r(() => {
			t.fetch();
		}), (e, s) => {
			let c = Se("router-view");
			return X(), z(U(mc), { appName: "rechnungswerk" }, {
				default: N(() => [U(t).loaded ? n.value ? (X(), H(I, { key: 2 }, [
					R(U(Sc), null, {
						footer: N(() => [
							R(U(nu), {
								name: U(y)("rechnungswerk", "Protokoll"),
								to: { name: "audit" }
							}, {
								icon: N(() => [R(_f, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(U(nu), {
								name: U(y)("rechnungswerk", "Neuerungen"),
								onClick: o
							}, {
								icon: N(() => [R(vd, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(U(nu), {
								name: U(y)("rechnungswerk", "Einstellungen"),
								to: { name: "my-contact" }
							}, {
								icon: N(() => [R(sf, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							i.value ? (X(), z(U(nu), {
								key: 0,
								name: U(y)("rechnungswerk", "Verwaltung"),
								to: { name: "settings" }
							}, {
								icon: N(() => [R(ff, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : J("", !0),
							R(mh)
						]),
						default: N(() => [
							R(U(nu), {
								name: U(y)("rechnungswerk", "Rechnungen"),
								to: { name: "invoices" }
							}, {
								icon: N(() => [R(bu, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							U(r) || U(xh)() ? (X(), z(U(nu), {
								key: 0,
								name: U(y)("rechnungswerk", "Lastschriften"),
								to: { name: "sepa-batches" }
							}, {
								icon: N(() => [R(ep, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : J("", !0),
							R(U(nu), {
								name: U(y)("rechnungswerk", "Serienrechnungen"),
								to: { name: "recurring" }
							}, {
								icon: N(() => [R(ap, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(U(nu), {
								name: U(y)("rechnungswerk", "Angebote"),
								to: { name: "quotes" }
							}, {
								icon: N(() => [R(Tu, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(U(nu), {
								name: U(y)("rechnungswerk", "Kunden"),
								to: { name: "customers" }
							}, {
								icon: N(() => [R(rd, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(U(nu), {
								name: U(y)("rechnungswerk", "Produkte"),
								to: { name: "products" }
							}, {
								icon: N(() => [R(cd, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(U(nu), {
								name: U(y)("rechnungswerk", "Textbausteine"),
								to: { name: "text-snippets" }
							}, {
								icon: N(() => [R(pd, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(U(nu), {
								name: U(y)("rechnungswerk", "Auswertung"),
								to: { name: "reports" }
							}, {
								icon: N(() => [R(Cd, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							R(U(nu), {
								name: U(y)("rechnungswerk", "E-Rechnung prüfen"),
								to: { name: "einvoice-check" }
							}, {
								icon: N(() => [R(tf, { size: 20 })]),
								_: 1
							}, 8, ["name"])
						]),
						_: 1
					}),
					R(U(hu), null, {
						default: N(() => [R(c)]),
						_: 1
					}),
					R(ch, {
						ref_key: "whatsNew",
						ref: a
					}, null, 512)
				], 64)) : (X(), z(U(hu), { key: 1 }, {
					default: N(() => [R(U(ve), {
						name: U(y)("rechnungswerk", "Kein Zugriff"),
						description: U(y)("rechnungswerk", "Du bist für RechnungsWerk nicht freigeschaltet. Wende dich an einen Administrator.")
					}, {
						icon: N(() => [R(Sf, { size: 20 })]),
						_: 1
					}, 8, ["name", "description"])]),
					_: 1
				})) : (X(), z(U(hu), { key: 0 }, {
					default: N(() => [R(U(xe), {
						class: "rw-app-loading",
						size: 44
					})]),
					_: 1
				}))]),
				_: 1
			});
		};
	}
}), [["__scopeId", "data-v-dc8391ee"]]);
// node_modules/@nextcloud/vue/dist/functions/dialog/index.mjs
function wh(e, t = {}, n = {}) {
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
var Th = ["role"], Eh = { class: "notecard__content" }, eg = {
	key: 0,
	class: "notecard__heading"
}, tg = { class: "notecard__text" }, ng = {
	key: 0,
	class: "notecard__actions"
}, $ = /* @__PURE__ */ St(/* @__PURE__ */ W({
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
				default: return yr;
			}
		});
		return (t, a) => (X(), H("div", {
			class: q(["notecard", {
				[`notecard--${e.type}`]: e.type,
				"notecard--legacy": U(Et),
				"notecard--with-actions": r.actions
			}]),
			role: i.value ? "alert" : "note"
		}, [
			pr(t.$slots, "icon", {}, () => [R(U(pn), {
				path: o.value,
				class: q(["notecard__icon", { "notecard__icon--heading": e.heading }]),
				inline: ""
			}, null, 8, ["path", "class"])], !0),
			n("div", Eh, [e.heading ? (X(), H("p", eg, G(e.heading), 1)) : J("", !0), pr(t.$slots, "default", {}, () => [n("p", tg, G(e.text), 1)], !0)]),
			r.actions ? (X(), H("div", ng, [pr(t.$slots, "actions", {}, void 0, !0)])) : J("", !0)
		], 10, Th));
	}
}), [["__scopeId", "data-v-c0e644a0"]]), rg = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-move\" viewBox=\"0 0 24 24\"><path d=\"M14,18V15H10V11H14V8L19,13M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z\" /></svg>", ig = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-multiple\" viewBox=\"0 0 24 24\"><path d=\"M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z\" /></svg>", ag = class extends Error {}, og = class {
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
		let { default: e } = await import("./FilePicker-qWi4RBGN-D4pwcTNY.chunk.mjs"), t = await wh(e, {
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
		if (!Array.isArray(t) || t.length === 0) throw new ag("FilePicker: No nodes selected");
		return t;
	}
	async pick() {
		let e = await this.pickNodes();
		return this.multiSelect ? e.map((e) => e.path) : e[0]?.path ?? "/";
	}
}, sg = class {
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
			let r = [], i = t[0]?.displayname || nr(n);
			if (e === 1) {
				let e = dt("Choose");
				t.length === 1 ? e = dt("Choose {file}", { file: i }) : this.multiSelect && (e = xn("Choose %n file", "Choose %n files", t.length)), r.push({
					callback: () => {},
					label: e,
					variant: "primary"
				});
			}
			return (e === 4 || e === 3) && r.push({
				callback: () => {},
				label: i ? dt("Copy to {target}", { target: i }) : dt("Copy"),
				icon: ig,
				variant: e === 3 ? "primary" : "secondary"
			}), (e === 4 || e === 2) && r.push({
				callback: () => {},
				label: i ? dt("Move to {target}", { target: i }) : dt("Move"),
				icon: rg,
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
		return new og(this.title, this.multiSelect, this.mimeTypeFilter, this.directoriesAllowed, this.noMenu, this.buttons, this.path, this.filter, this.canPick, this.container, this.disabledNavigation);
	}
};
function cg(e) {
	return new sg(e);
}
// node_modules/vue-material-design-icons/InformationOutline.vue
var lg = {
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
}, ug = ["aria-hidden", "aria-label"], dg = [
	"fill",
	"width",
	"height"
], fg = { key: 0 }, pg = /*#__PURE__*/ Q(lg, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", fg, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z" }, null, -1)], 8, dg))], 16, ug);
}]]), mg = { class: "info-icon-wrapper" }, hg = {
	class: "info-popup",
	tabindex: "0"
}, gg = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "InfoIcon",
	setup(e) {
		return (e, t) => (X(), H("span", mg, [R(U(d), {
			popupRole: "tooltip",
			noFocusTrap: ""
		}, {
			trigger: N(() => [R(pg, {
				class: "info-icon",
				size: 14,
				tabindex: "0"
			})]),
			default: N(() => [n("div", hg, [pr(e.$slots, "default", {}, void 0, !0)])]),
			_: 3
		})]));
	}
}), [["__scopeId", "data-v-6c57a620"]]), _g = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "DebitStatusChip",
	props: {
		status: {},
		paid: { type: Boolean },
		cancelled: { type: Boolean }
	},
	setup(e) {
		let t = e, n = j(() => t.status === "scheduled" ? y("rechnungswerk", "Lastschrift eingeplant") : t.status === "submitted" ? y("rechnungswerk", "Lastschrift eingereicht") : y("rechnungswerk", "Rücklastschrift"));
		return (t, r) => e.status && !e.cancelled ? (X(), H("span", {
			key: 0,
			class: q([
				"rw-pill",
				"rw-debit-chip",
				e.status === "returned" && e.paid ? "rw-debit-chip--settled" : `rw-debit-chip--${e.status}`
			])
		}, G(n.value), 3)) : J("", !0);
	}
}), [["__scopeId", "data-v-e26971ad"]]), vg = {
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
}, yg = ["aria-hidden", "aria-label"], bg = [
	"fill",
	"width",
	"height"
], xg = { key: 0 }, Sg = /*#__PURE__*/ Q(vg, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", xg, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" }, null, -1)], 8, bg))], 16, yg);
}]]), Cg = {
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
}, wg = ["aria-hidden", "aria-label"], Tg = [
	"fill",
	"width",
	"height"
], Eg = { key: 0 }, e_ = /*#__PURE__*/ Q(Cg, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Eg, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z" }, null, -1)], 8, Tg))], 16, wg);
}]]), t_ = {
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
}, n_ = ["aria-hidden", "aria-label"], r_ = [
	"fill",
	"width",
	"height"
], i_ = { key: 0 }, a_ = /*#__PURE__*/ Q(t_, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", i_, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z" }, null, -1)], 8, r_))], 16, n_);
}]]), o_ = {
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
}, s_ = ["aria-hidden", "aria-label"], c_ = [
	"fill",
	"width",
	"height"
], l_ = { key: 0 }, u_ = /*#__PURE__*/ Q(o_, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", l_, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z" }, null, -1)], 8, c_))], 16, s_);
}]]), d_ = {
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
}, f_ = ["aria-hidden", "aria-label"], p_ = [
	"fill",
	"width",
	"height"
], m_ = { key: 0 }, h_ = /*#__PURE__*/ Q(d_, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", m_, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z" }, null, -1)], 8, p_))], 16, f_);
}]]), g_ = {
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
}, __ = ["aria-hidden", "aria-label"], v_ = [
	"fill",
	"width",
	"height"
], y_ = { key: 0 }, b_ = /*#__PURE__*/ Q(g_, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", y_, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" }, null, -1)], 8, v_))], 16, __);
}]]), x_ = {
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
}, S_ = ["aria-hidden", "aria-label"], C_ = [
	"fill",
	"width",
	"height"
], w_ = { key: 0 }, T_ = /*#__PURE__*/ Q(x_, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", w_, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z" }, null, -1)], 8, C_))], 16, S_);
}]]), E_ = {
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
}, e1 = ["aria-hidden", "aria-label"], t1 = [
	"fill",
	"width",
	"height"
], n1 = { key: 0 }, r1 = /*#__PURE__*/ Q(E_, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", n1, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z" }, null, -1)], 8, t1))], 16, e1);
}]]), i1 = {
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
}, a1 = ["aria-hidden", "aria-label"], o1 = [
	"fill",
	"width",
	"height"
], s1 = { key: 0 }, c1 = /*#__PURE__*/ Q(i1, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", s1, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z" }, null, -1)], 8, o1))], 16, a1);
}]]), l1 = {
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
}, u1 = ["aria-hidden", "aria-label"], d1 = [
	"fill",
	"width",
	"height"
], f1 = { key: 0 }, p1 = /*#__PURE__*/ Q(l1, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", f1, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,5V19H5V5H19Z" }, null, -1)], 8, d1))], 16, u1);
}]]), m1 = {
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
}, h1 = ["aria-hidden", "aria-label"], g1 = [
	"fill",
	"width",
	"height"
], _1 = { key: 0 }, v1 = /*#__PURE__*/ Q(m1, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", _1, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M10,17L5,12L6.41,10.58L10,14.17L17.59,6.58L19,8M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, g1))], 16, h1);
}]]), y1 = {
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
}, b1 = ["aria-hidden", "aria-label"], x1 = [
	"fill",
	"width",
	"height"
], S1 = { key: 0 }, C1 = /*#__PURE__*/ Q(y1, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", S1, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" }, null, -1)], 8, x1))], 16, b1);
}]]), w1 = {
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
}, T1 = ["aria-hidden", "aria-label"], E1 = [
	"fill",
	"width",
	"height"
], e0 = { key: 0 }, t0 = /*#__PURE__*/ Q(w1, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", e0, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" }, null, -1)], 8, E1))], 16, T1);
}]]), n0 = () => dm("/invoices"), r0 = (e) => dm(`/invoices/${e}`), i0 = (e) => fm("/invoices", { data: e }), a0 = (e, t) => pm(`/invoices/${e}`, { data: t }), o0 = (e) => hm(`/invoices/${e}`), s0 = (e) => fm(`/invoices/${e}/commit`, {}), c0 = (e) => fm(`/invoices/${e}/cancel`, {}), l0 = (e) => fm(`/invoices/${e}/duplicate`, {}), u0 = (e, t) => fm(`/invoices/${e}/pay`, t ? { date: t } : {}), d0 = (e) => fm(`/invoices/${e}/unpay`, {}), f0 = (e) => lm(`/invoices/${e}/pdf`), p0 = (e) => lm(`/invoices/${e}/preview`) + "?t=" + Date.now(), m0 = (e) => {
	let t = document.createElement("a");
	t.href = f0(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, h0 = (e, t) => fm(`/invoices/${e}/send`, t), g0 = (e) => fm(`/invoices/${e}/datev`, {}), _0 = Si("invoice", () => {
	let e = T([]), t = T(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await n0();
		} finally {
			t.value = !1;
		}
	}
	return {
		invoices: e,
		loading: t,
		fetchAll: n,
		get: (e) => r0(e),
		create: async function(e) {
			let t = await i0(e);
			return await n(), t;
		},
		update: async function(e, t) {
			let r = await a0(e, t);
			return await n(), r;
		},
		remove: async function(t) {
			await o0(t), e.value = e.value.filter((e) => e.id !== t);
		},
		commit: async function(e) {
			let t = await s0(e);
			return await n(), t;
		},
		cancel: async function(e) {
			let t = await c0(e);
			return await n(), t;
		},
		duplicate: async function(e) {
			let t = await l0(e);
			return await n(), t;
		},
		markPaid: async function(e, t) {
			let r = await u0(e, t);
			return await n(), r;
		},
		markUnpaid: async function(e) {
			let t = await d0(e);
			return await n(), t;
		}
	};
}), v0 = [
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
], y0 = {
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
}, b0 = [
	1900,
	700,
	0
], x0 = "Gem. § 19 UStG enthält der Rechnungsbetrag keine Umsatzsteuer.", S0 = {
	invoice: "Rechnung",
	quote: "Angebot"
}, C0 = {
	opening: "Anrede & Einleitung",
	closing: "Schlusstext"
}, w0 = {
	draft: "Entwurf",
	committed: "Festgeschrieben",
	cancelled: "Storniert"
}, T0 = {
	invoice: "Rechnung",
	cancellation: "Storno",
	quote: "Angebot",
	recurring_template: "Serienvorlage"
}, E0 = {
	draft: "Entwurf",
	open: "Offen",
	expired: "Abgelaufen",
	accepted: "Angenommen",
	rejected: "Abgelehnt",
	converted: "Übernommen",
	superseded: "Revidiert"
}, ev = [
	"customerNumber",
	"contactPerson",
	"orderNumber",
	"referenceNumber",
	"buyerReference",
	"contractNumber",
	"projectReference",
	"supplierNumber"
], tv = (e) => fm("/smtp/test", e), nv = () => dm("/settings"), rv = (e) => mm("/settings", { data: e }), iv = (e) => mm("/settings/logo", { path: e }), av = () => hm("/settings/logo"), ov = (e) => `${lm("/settings/logo")}?v=${e}`, sv = (e) => mm("/settings/archive-folder", { path: e }), cv = () => hm("/settings/archive-folder"), lv = Si("settings", () => {
	let e = T(null), t = T(!1), n = T(!1), r = j(() => {
		let t = e.value?.taxRates;
		return Array.isArray(t) && t.length > 0 ? t : b0.map((e) => ({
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
				e.value = await nv();
			} finally {
				t.value = !1;
			}
		},
		save: async function(t) {
			n.value = !0;
			try {
				return e.value = await rv(t), e.value;
			} finally {
				n.value = !1;
			}
		}
	};
});
function uv(e, t, n) {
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
function dv(e) {
	return e == null || String(e).trim() === "" ? "1" : uv(e, 3, 9);
}
function fv(e) {
	return e == null || String(e).trim() === "" ? "0" : uv(e, 4, 9);
}
function pv(e) {
	if (e === null) return "";
	let [t, n] = e.split("."), r = t.startsWith("-") ? "-" : "";
	return r + (r ? t.slice(1) : t).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (n ? "," + n : "");
}
function mv(e) {
	if (e == null) return "";
	let t = String(e).trim();
	if (t === "") return "";
	if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(t)) return t;
	let n = t.startsWith("-");
	(n || t.startsWith("+")) && (t = t.slice(1));
	let [r, i = ""] = t.split("."), a = r.replace(/^0+/, "") || "0", o = i.replace(/0+$/, "");
	return pv((n && (a !== "0" || o !== "") ? "-" : "") + a + (o === "" ? "" : "." + o));
}
// src/utils/money.ts
function hv(e) {
	return e == null ? "" : pv((e / 1e4).toFixed(4).replace(/(\.\d\d)(\d*?)0+$/, "$1$2"));
}
function gv(e) {
	let t = fv(e);
	return t === null ? 0 : Math.round(Number.parseFloat(t) * 1e4);
}
function _v(e) {
	let t = (e ?? 0) / 1e4;
	return new Intl.NumberFormat(void 0, {
		style: "currency",
		currency: "EUR",
		minimumFractionDigits: 2,
		maximumFractionDigits: 4
	}).format(t);
}
function vv(e) {
	let t = (e ?? 0) / 100;
	return new Intl.NumberFormat(void 0, {
		style: "currency",
		currency: "EUR"
	}).format(t);
}
function yv(e) {
	let t = e / 100;
	return `${Number.isInteger(t) ? t : t.toFixed(1).replace(".", ",")} %`;
}
function bv(e) {
	let t = e.trim().replace(",", ".");
	return t === "" || !/^\d{1,2}(\.\d)?$/.test(t) ? null : Math.round(Number(t) * 100);
}
// src/views/InvoicesView.vue?vue&type=script&setup=true&lang.ts
var xv = { class: "rw-view" }, Sv = { class: "rw-view__head" }, Cv = { key: 2 }, wv = { class: "rw-filterbar" }, Tv = ["onClick"], Ev = { class: "rw-chip__n" }, ey = {
	key: 0,
	class: "rw-chip rw-chip--sum"
}, ty = { class: "rw-table-wrap" }, ny = { class: "rw-table" }, ry = { class: "rw-th-info" }, iy = { class: "rw-info-popup" }, ay = { class: "rw-info-popup__hint" }, oy = { class: "rw-info-popup__group" }, sy = { class: "rw-legend__label" }, cy = { class: "rw-legend__item" }, ly = { class: "rw-legend__item" }, uy = { class: "rw-legend__item" }, dy = {
	key: 0,
	class: "rw-info-popup__group"
}, fy = { class: "rw-legend__label" }, py = { class: "rw-legend__item" }, my = { class: "rw-legend__item" }, hy = { class: "rw-legend__item" }, gy = { class: "rw-legend__item" }, _y = { class: "rw-legend__item" }, vy = { class: "num" }, yy = { class: "rw-col-paid" }, by = ["onClick"], xy = { class: "rw-status-cell" }, Sy = { class: "rw-nowrap" }, Cy = {
	key: 0,
	class: "rw-pill"
}, wy = { class: "num" }, Ty = ["aria-label", "onKeyup"], Ey = ["title", "onClick"], e2 = { class: "rw-col-paid" }, t2 = [
	"aria-label",
	"title",
	"onClick"
], n2 = { class: "rw-col-actions" }, r2 = { class: "rw-actions" }, i2 = 864e5, a2 = /* @__PURE__ */ W({
	__name: "InvoicesView",
	setup(e) {
		let t = ms(), r = _0(), i = lv(), a = T(""), o = j(() => !!i.settings?.imapHost), s = j(() => r.invoices.some((e) => !!e.datevStatus)), c = j(() => o.value || s.value), u = [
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
			return n.setHours(0, 0, 0, 0), Math.round((t.getTime() - n.getTime()) / i2);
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
			draft: u_,
			committed: Sf,
			cancelled: h_
		}, O = {
			pending: T_,
			confirmed: b_,
			unknown: r1,
			failed: h_,
			send_failed: c1,
			sending: r1
		}, oe = (e) => ae[e] ?? bu, se = (e) => e ? O[e] ?? null : null, ce = {
			pending: y("rechnungswerk", "An DATEV gesendet – Bestätigung ausstehend"),
			confirmed: y("rechnungswerk", "Von DATEV bestätigt (Beleg angenommen)"),
			unknown: y("rechnungswerk", "DATEV-Antwort prüfen"),
			failed: y("rechnungswerk", "Von DATEV abgelehnt"),
			send_failed: y("rechnungswerk", "Nicht an DATEV gesendet, im Editor nachsenden"),
			sending: y("rechnungswerk", "DATEV-Versand unklar, nach 20 Minuten im Editor erneut senden")
		}, le = (e) => ce[e] ?? "", ue = (e) => y("rechnungswerk", w0[e] ?? e), de = (e) => y("rechnungswerk", T0[e] ?? e), k = (e) => e.relatedNumber ? y("rechnungswerk", "{type} zu Rechnung {number}", {
			type: de(e.invoiceType),
			number: e.relatedNumber
		}) : de(e.invoiceType);
		_r(() => {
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
				n.warnings?.includes("DIRECT_DEBIT_RESET_TO_TRANSFER") && en(y("rechnungswerk", "Die Kopie wird per Überweisung bezahlt: Das Mandat der Vorlage ist nicht mehr verwendbar.")), t.push({
					name: "invoice-detail",
					params: { id: String(n.id) }
				});
			} catch (e) {
				a.value = e.message ?? y("rechnungswerk", "Duplizieren fehlgeschlagen");
			}
		}
		return (e, i) => {
			let o = h("tooltip");
			return X(), H("div", xv, [
				n("div", Sv, [n("h2", null, G(U(y)("rechnungswerk", "Rechnungen")), 1), R(U(Y), {
					variant: "primary",
					onClick: fe
				}, {
					icon: N(() => [R(Sg, { size: 20 })]),
					default: N(() => [V(" " + G(U(y)("rechnungswerk", "Neue Rechnung")), 1)]),
					_: 1
				})]),
				a.value ? (X(), z(U($), {
					key: 0,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : J("", !0),
				!U(r).loading && U(r).invoices.length === 0 ? (X(), z(U(ve), {
					key: 1,
					name: U(y)("rechnungswerk", "Noch keine Rechnungen"),
					description: U(y)("rechnungswerk", "Lege deine erste Rechnung an.")
				}, {
					icon: N(() => [R(bu, { size: 20 })]),
					_: 1
				}, 8, ["name", "description"])) : U(r).invoices.length > 0 ? (X(), H("div", Cv, [n("div", wv, [(X(), H(I, null, l(u, (e) => n("button", {
					key: e.key,
					class: q(["rw-chip", {
						"rw-chip--active": d.value === e.key,
						"rw-chip--overdue": e.key === "overdue"
					}]),
					onClick: (t) => d.value = e.key
				}, [V(G(U(y)("rechnungswerk", e.label)) + " ", 1), n("span", Ev, G(m.value[e.key]), 1)], 10, Tv)), 64)), g.value > 0 ? (X(), H("span", ey, [V(G(U(y)("rechnungswerk", "Offen gesamt:")) + " ", 1), n("strong", null, G(U(vv)(g.value)), 1)])) : J("", !0)]), n("div", ty, [n("table", ny, [n("thead", null, [n("tr", null, [
					n("th", null, [n("span", ry, [V(G(U(y)("rechnungswerk", "Status")) + " ", 1), R(gg, null, {
						default: N(() => [n("div", iy, [
							n("p", ay, G(U(y)("rechnungswerk", "Pro Zeile: links der Rechnungsstatus, rechts (falls vorhanden) der DATEV-Status.")), 1),
							n("div", oy, [
								n("span", sy, G(U(y)("rechnungswerk", "Rechnung")), 1),
								n("span", cy, [R(Sf, {
									size: 16,
									class: "rw-sicon rw-sicon--committed"
								}), V(" " + G(U(y)("rechnungswerk", "Festgeschrieben")), 1)]),
								n("span", ly, [R(u_, {
									size: 16,
									class: "rw-sicon rw-sicon--draft"
								}), V(" " + G(U(y)("rechnungswerk", "Entwurf")), 1)]),
								n("span", uy, [R(h_, {
									size: 16,
									class: "rw-sicon rw-sicon--cancelled"
								}), V(" " + G(U(y)("rechnungswerk", "Storniert")), 1)])
							]),
							c.value ? (X(), H("div", dy, [
								n("span", fy, G(U(y)("rechnungswerk", "DATEV-Übergabe")), 1),
								n("span", py, [R(b_, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-confirmed"
								}), V(" " + G(U(y)("rechnungswerk", "bestätigt")), 1)]),
								n("span", my, [R(T_, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-pending"
								}), V(" " + G(U(y)("rechnungswerk", "gesendet")), 1)]),
								n("span", hy, [R(r1, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-unknown"
								}), V(" " + G(U(y)("rechnungswerk", "Antwort prüfen")), 1)]),
								n("span", gy, [R(c1, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-send_failed"
								}), V(" " + G(U(y)("rechnungswerk", "nicht gesendet")), 1)]),
								n("span", _y, [R(r1, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-sending"
								}), V(" " + G(U(y)("rechnungswerk", "Versand unklar")), 1)])
							])) : J("", !0)
						])]),
						_: 1
					})])]),
					n("th", null, G(U(y)("rechnungswerk", "Nummer")), 1),
					n("th", null, G(U(y)("rechnungswerk", "Empfänger")), 1),
					n("th", null, G(U(y)("rechnungswerk", "Datum")), 1),
					n("th", vy, G(U(y)("rechnungswerk", "Brutto")), 1),
					n("th", yy, G(U(y)("rechnungswerk", "Bezahlt")), 1),
					i[2] ||= n("th", { class: "rw-col-actions" }, null, -1)
				])]), n("tbody", null, [(X(!0), H(I, null, l(_.value, (e) => {
					var r;
					return X(), H("tr", {
						key: e.id,
						class: q(["rw-row-clickable", { "rw-row--overdue": e.paymentStatus === "overdue" }]),
						onClick: (n) => function(e) {
							t.push({
								name: "invoice-detail",
								params: { id: String(e) }
							});
						}(e.id)
					}, [
						n("td", null, [n("span", xy, [(X(), z(f(oe(e.status)), {
							size: 20,
							class: q(["rw-sicon", `rw-sicon--${e.status}`]),
							title: ue(e.status)
						}, null, 8, ["class", "title"])), c.value && e.datevStatus && se(e.datevStatus) ? (X(), z(f(se(e.datevStatus)), {
							key: 0,
							size: 18,
							class: q(["rw-sicon", `rw-sicon--datev-${e.datevStatus}`]),
							title: le(e.datevStatus)
						}, null, 8, ["class", "title"])) : J("", !0)])]),
						n("td", Sy, [
							V(G(e.number ?? U(y)("rechnungswerk", "(Entwurf)")) + " ", 1),
							e.invoiceType === "invoice" ? J("", !0) : Z((X(), H("span", Cy, [V(G(de(e.invoiceType)), 1)])), [[o, k(e)]]),
							R(_g, {
								status: e.directDebit?.status,
								paid: e.paidAt !== null,
								cancelled: e.status === "cancelled"
							}, null, 8, [
								"status",
								"paid",
								"cancelled"
							])
						]),
						n("td", null, G(e.recipientName ?? "—"), 1),
						n("td", null, G((r = e.issueDate ?? e.createdAt) ? new Date(r).toLocaleDateString() : "—"), 1),
						n("td", wy, [n("span", { class: q(x(e)) }, G(U(vv)(e.totalCents)), 3), C.value === e.id ? (X(), H("div", {
							key: 0,
							class: "rw-paid-edit",
							onClick: i[1] ||= L(() => {}, ["stop"])
						}, [
							Z(n("input", {
								"onUpdate:modelValue": i[0] ||= (e) => w.value = e,
								type: "date",
								class: "rw-input rw-paid-input",
								"aria-label": U(y)("rechnungswerk", "Zahldatum"),
								onKeyup: [E((t) => ie(e), ["enter"]), E(re, ["esc"])]
							}, null, 40, Ty), [[D, w.value]]),
							R(U(Y), {
								variant: "primary",
								"aria-label": U(y)("rechnungswerk", "Zahldatum speichern"),
								title: U(y)("rechnungswerk", "Zahldatum speichern"),
								onClick: L((t) => ie(e), ["stop"])
							}, {
								icon: N(() => [R(C1, { size: 18 })]),
								_: 1
							}, 8, [
								"aria-label",
								"title",
								"onClick"
							]),
							R(U(Y), {
								variant: "tertiary",
								"aria-label": U(y)("rechnungswerk", "Abbrechen"),
								title: U(y)("rechnungswerk", "Abbrechen"),
								onClick: L(re, ["stop"])
							}, {
								icon: N(() => [R(t0, { size: 18 })]),
								_: 1
							}, 8, ["aria-label", "title"])
						])) : e.paymentStatus === "paid" ? (X(), H("button", {
							key: 1,
							type: "button",
							class: "rw-subline rw-subline--editable",
							title: U(y)("rechnungswerk", "Zahldatum ändern"),
							onClick: L((t) => function(e) {
								a.value = "", w.value = function(e) {
									let t = e ? v(e) : /* @__PURE__ */ new Date(), n = String(t.getMonth() + 1).padStart(2, "0"), r = String(t.getDate()).padStart(2, "0");
									return `${t.getFullYear()}-${n}-${r}`;
								}(e.paidAt), C.value = e.id;
							}(e), ["stop"])
						}, G(te(e)), 9, Ey)) : te(e) ? (X(), H("div", {
							key: 2,
							class: q(["rw-subline", { "rw-subline--overdue": e.paymentStatus === "overdue" }])
						}, G(te(e)), 3)) : J("", !0)]),
						n("td", e2, [e.paymentStatus ? (X(), H("button", {
							key: 0,
							class: q(["rw-paybox", e.paymentStatus === "paid" ? "rw-paybox--paid" : "rw-paybox--open"]),
							"aria-label": ne(e),
							title: e.paymentStatus === "paid" ? e.paidAt ? y("rechnungswerk", "Bezahlt am {date} – klicken, um die Zahlung zurückzunehmen", { date: b(e.paidAt) }) : y("rechnungswerk", "Bezahlt – klicken, um die Zahlung zurückzunehmen") : y("rechnungswerk", "Als bezahlt markieren"),
							onClick: L((t) => S(e), ["stop"])
						}, [(X(), z(f(e.paymentStatus === "paid" ? v1 : p1), { size: 22 }))], 10, t2)) : J("", !0)]),
						n("td", n2, [n("div", r2, [e.invoiceType === "cancellation" ? J("", !0) : (X(), z(U(Y), {
							key: 0,
							variant: "tertiary",
							"aria-label": U(y)("rechnungswerk", "Duplizieren"),
							title: U(y)("rechnungswerk", "Als Vorlage für neue Rechnung duplizieren"),
							onClick: L((t) => pe(e.id), ["stop"])
						}, {
							icon: N(() => [R(a_, { size: 20 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						])), e.status === "draft" ? J("", !0) : (X(), z(U(Y), {
							key: 1,
							variant: "tertiary",
							"aria-label": U(y)("rechnungswerk", "PDF herunterladen"),
							title: U(y)("rechnungswerk", "PDF herunterladen"),
							onClick: L((t) => function(e) {
								m0(e);
							}(e.id), ["stop"])
						}, {
							icon: N(() => [R(e_, { size: 20 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						]))])])
					], 10, by);
				}), 128))])])])])) : J("", !0)
			]);
		};
	}
}), o2 = {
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
}, s2 = ["aria-hidden", "aria-label"], c2 = [
	"fill",
	"width",
	"height"
], l2 = { key: 0 }, u2 = /*#__PURE__*/ Q(o2, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", l2, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" }, null, -1)], 8, c2))], 16, s2);
}]]), d2 = {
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
}, f2 = ["aria-hidden", "aria-label"], p2 = [
	"fill",
	"width",
	"height"
], m2 = { key: 0 }, h2 = /*#__PURE__*/ Q(d2, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", m2, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M2,21L23,12L2,3V10L17,12L2,14V21Z" }, null, -1)], 8, p2))], 16, f2);
}]]), g2 = {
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
}, _2 = ["aria-hidden", "aria-label"], v2 = [
	"fill",
	"width",
	"height"
], y2 = { key: 0 }, b2 = /*#__PURE__*/ Q(g2, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", y2, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M9,16V10H5L12,3L19,10H15V16H9M5,20V18H19V20H5Z" }, null, -1)], 8, v2))], 16, _2);
}]]), x2 = {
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
}, S2 = ["aria-hidden", "aria-label"], C2 = [
	"fill",
	"width",
	"height"
], w2 = { key: 0 }, T2 = /*#__PURE__*/ Q(x2, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", w2, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z" }, null, -1)], 8, C2))], 16, S2);
}]]), E2 = {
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
}, e4 = ["aria-hidden", "aria-label"], t4 = [
	"fill",
	"width",
	"height"
], n4 = { key: 0 }, r4 = /*#__PURE__*/ Q(E2, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", n4, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 20.41 4.12 20.8 4.34 21.12C4.41 21.23 4.5 21.33 4.59 21.41C4.95 21.78 5.45 22 6 22H13.53C13 21.42 12.61 20.75 12.35 20H6V4H13V9H18V12C18.7 12 19.37 12.12 20 12.34V8L14 2M18 23L23 18.5L20 15.8L18 14V17H14V20H18V23Z" }, null, -1)], 8, t4))], 16, e4);
}]]), i4 = {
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
}, a4 = ["aria-hidden", "aria-label"], o4 = [
	"fill",
	"width",
	"height"
], s4 = { key: 0 }, c4 = /*#__PURE__*/ Q(i4, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", s4, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M10 20H6V4H13V9H18V12.1L20 10.1V8L14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H10V20M20.2 13C20.3 13 20.5 13.1 20.6 13.2L21.9 14.5C22.1 14.7 22.1 15.1 21.9 15.3L20.9 16.3L18.8 14.2L19.8 13.2C19.9 13.1 20 13 20.2 13M20.2 16.9L14.1 23H12V20.9L18.1 14.8L20.2 16.9Z" }, null, -1)], 8, o4))], 16, a4);
}]]), l4 = (e) => dm(`/contacts/search?q=${encodeURIComponent(e)}`), u4 = () => dm("/me"), d4 = { class: "contact-picker" }, f4 = ["value", "placeholder"], p4 = {
	key: 0,
	class: "contact-picker__list"
}, m4 = ["onMousedown"], h4 = {
	key: 0,
	class: "muted"
}, g4 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "ContactPicker",
	props: { modelValue: {} },
	emits: ["update:modelValue", "select"],
	setup(e, { emit: t }) {
		let r = t, i = T([]), a = T(!1), o = null;
		function s(e) {
			r("update:modelValue", e), o && clearTimeout(o), e.trim().length < 2 ? (i.value = [], a.value = !1) : o = setTimeout(async () => {
				try {
					i.value = await l4(e.trim()), a.value = i.value.length > 0;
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
		return ft(() => {
			o && clearTimeout(o);
		}), (t, o) => (X(), H("div", d4, [n("input", {
			value: e.modelValue,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: U(y)("rechnungswerk", "Name eingeben oder Kontakt wählen\xA0…"),
			onInput: o[0] ||= (e) => s(e.target.value),
			onFocus: o[1] ||= (e) => a.value = i.value.length > 0,
			onBlur: c
		}, null, 40, f4), a.value && i.value.length > 0 ? (X(), H("ul", p4, [(X(!0), H(I, null, l(i.value, (e, t) => (X(), H("li", {
			key: t,
			class: "contact-picker__item",
			onMousedown: L((t) => function(e) {
				r("update:modelValue", e.name), r("select", e), a.value = !1, i.value = [];
			}(e), ["prevent"])
		}, [n("strong", null, G(e.name), 1), e.email ? (X(), H("span", h4, G(e.email), 1)) : J("", !0)], 40, m4))), 128))])) : J("", !0)]));
	}
}), [["__scopeId", "data-v-23f7f625"]]), _4 = null, v4 = () => (_4 === null && (_4 = dm("/countries").catch((e) => {
	throw _4 = null, e;
})), _4), y4 = ["disabled", "title"], b4 = ["value"], x4 = ["value"], S4 = /* @__PURE__ */ W({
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
		let t = ce(e, "modelValue"), n = T([]), r = j(() => {
			let e = n.value.find((e) => e.code === t.value);
			return e ? `${e.label} (${e.code})` : t.value ?? "";
		}), i = j(() => {
			let e = t.value ?? "";
			return e === "" || n.value.length === 0 ? e : n.value.some((t) => t.code === e) ? "" : e;
		});
		return _r(async () => {
			try {
				n.value = await v4();
			} catch {
				n.value = [];
			}
		}), (a, o) => Z((X(), H("select", {
			"onUpdate:modelValue": o[0] ||= (e) => t.value = e,
			class: q(e.selectClass),
			disabled: e.disabled,
			title: r.value
		}, [i.value === "" ? J("", !0) : (X(), H("option", {
			key: 0,
			value: i.value
		}, G(i.value), 9, b4)), (X(!0), H(I, null, l(n.value, (e) => (X(), H("option", {
			key: e.code,
			value: e.code
		}, G(e.label) + " (" + G(e.code) + ")", 9, x4))), 128))], 10, y4)), [[x, t.value]]);
	}
}), C4 = () => dm("/customers"), w4 = (e) => fm("/customers", { data: e }), T4 = (e, t) => pm(`/customers/${e}`, { data: t }), E4 = (e) => hm(`/customers/${e}`), e3 = Si("customer", () => {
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
				e.value = await C4();
			} finally {
				t.value = !1;
			}
		},
		create: async function(t) {
			let r = await w4(t);
			return e.value.push(r), n(), r;
		},
		update: async function(t, r) {
			let i = await T4(t, r), a = e.value.findIndex((e) => e.id === t);
			return a >= 0 && (e.value[a] = i), n(), i;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await E4(t);
			} catch (t) {
				throw r && n >= 0 && e.value.splice(n, 0, r), t;
			}
		}
	};
}), t3 = { class: "customer-picker" }, n3 = ["value", "placeholder"], r3 = {
	key: 0,
	class: "customer-picker__list"
}, i3 = ["onMousedown"], a3 = { class: "muted" }, o3 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "CustomerPicker",
	emits: ["select"],
	setup(e, { emit: t }) {
		let r = t, i = e3(), a = T(""), o = T([]), s = T(!1);
		_r(() => {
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
		return (e, t) => (X(), H("div", t3, [n("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: U(y)("rechnungswerk", "Kunde suchen oder anlegen\xA0…"),
			onInput: t[0] ||= (e) => c(e.target.value),
			onFocus: t[1] ||= (e) => s.value = o.value.length > 0,
			onBlur: u
		}, null, 40, n3), s.value && o.value.length > 0 ? (X(), H("ul", r3, [(X(!0), H(I, null, l(o.value, (e) => (X(), H("li", {
			key: e.id,
			class: "customer-picker__item",
			onMousedown: L((t) => function(e) {
				a.value = "", o.value = [], s.value = !1, r("select", e);
			}(e), ["prevent"])
		}, [n("strong", null, G(e.name), 1), n("span", a3, G([
			e.customerNumber,
			[e.postalCode, e.city].filter(Boolean).join(" "),
			e.vatId
		].filter(Boolean).join(" · ")), 1)], 40, i3))), 128))])) : J("", !0)]));
	}
}), [["__scopeId", "data-v-32669ce5"]]), s3 = { class: "product-picker" }, c3 = ["value", "placeholder"], l3 = {
	key: 0,
	class: "product-picker__panel"
}, u3 = { class: "product-picker__head" }, d3 = { class: "product-picker__list" }, f3 = ["onMousedown"], p3 = { class: "muted" }, m3 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
		return (e, t) => (X(), H("div", s3, [n("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: U(y)("rechnungswerk", "Produkt wählen oder suchen\xA0…"),
			onInput: t[0] ||= (e) => function(e) {
				a.value = e, o.value = d(e), s.value = o.value.length > 0;
			}(e.target.value),
			onFocus: f,
			onClick: f,
			onBlur: p
		}, null, 40, c3), s.value && o.value.length > 0 ? (X(), H("div", l3, [n("div", u3, G(u.value), 1), n("ul", d3, [(X(!0), H(I, null, l(o.value, (e) => (X(), H("li", {
			key: e.id,
			class: "product-picker__item",
			onMousedown: L((t) => function(e) {
				a.value = "", o.value = [], s.value = !1, i("select", e);
			}(e), ["prevent"])
		}, [n("strong", null, G(e.name), 1), n("span", p3, G([`${hv(e.defaultPriceE4)} €`, e.defaultUnitLabel || y("rechnungswerk", y0[e.defaultUnitCode])].filter(Boolean).join(" · ")), 1)], 40, f3))), 128))])])) : J("", !0)]));
	}
}), [["__scopeId", "data-v-defbe2a7"]]);
// src/types/editor.ts
function h3(e = 1900) {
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
function g3(e) {
	return {
		productId: e.productId,
		name: e.name,
		description: e.description ?? "",
		quantity: mv(e.quantity),
		unitCode: e.unitCode,
		unitLabel: e.unitLabel ?? "",
		priceInput: hv(e.unitPriceE4),
		taxRateBp: e.taxRateBp
	};
}
// src/utils/invoiceCalc.ts
function _3(e, t) {
	let n = dv(e);
	if (n === null) return 0;
	let r = Math.round(Number(n) * 1e3);
	return Math.round(r * t / 1e5);
}
function v3(e, t = !1, n = 0) {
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
var y3 = { class: "rw-table-wrap" }, b3 = { class: "rw-table rw-table--positions" }, x3 = {
	key: 0,
	class: "rw-col-actions"
}, S3 = { class: "num" }, C3 = { class: "num" }, w3 = { class: "num" }, T3 = { class: "rw-sum" }, E3 = { key: 0 }, e6 = { class: "rw-pos-main" }, t6 = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], n6 = { class: "num" }, r6 = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], i6 = ["onUpdate:modelValue", "disabled"], a6 = ["value"], o6 = { class: "num" }, s6 = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], c6 = { class: "num" }, l6 = ["onUpdate:modelValue", "disabled"], u6 = ["value"], d6 = { class: "rw-sum" }, f6 = {
	key: 0,
	class: "num"
}, p6 = {
	key: 0,
	class: "rw-pos-desc"
}, m6 = ["colspan"], h6 = { class: "rw-sub-row" }, g6 = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder",
	"title"
], _6 = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], v6 = { key: 0 }, y6 = ["colspan"], b6 = {
	key: 1,
	class: "rw-toolbar"
}, x6 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
		let t = ce(e, "items"), r = lv(), i = e, a = j(() => t.value.some((e) => e.taxRateBp === 0)), o = (e) => _3(e.quantity, gv(e.priceInput));
		w(() => i.smallBusiness, (e) => {
			if (e) for (let e of t.value) e.taxRateBp = 0;
		}, { immediate: !0 });
		let s = ms();
		function c() {
			s.push({ name: "products" });
		}
		function u() {
			var e;
			let n = t.value.length - 1;
			return n >= 0 && (e = t.value[n]).name.trim() === "" && e.description.trim() === "" ? n : -1;
		}
		function d() {
			u() === -1 && t.value.push(h3(i.smallBusiness ? 0 : i.defaultTaxRateBp ?? 1900));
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
					priceInput: hv(e.defaultPriceE4),
					taxRateBp: t ? 0 : e.defaultTaxRateBp
				};
			}(e, i.smallBusiness ?? !1), r = u();
			r === -1 ? t.value.push(n) : t.value.splice(r, 1, n);
		}
		return (i, s) => (X(), H("div", null, [
			n("div", y3, [n("table", b3, [
				n("colgroup", null, [
					s[0] ||= n("col", null, null, -1),
					s[1] ||= n("col", { class: "rw-col-qty" }, null, -1),
					s[2] ||= n("col", { class: "rw-col-unit" }, null, -1),
					s[3] ||= n("col", { class: "rw-col-price" }, null, -1),
					s[4] ||= n("col", { class: "rw-col-tax" }, null, -1),
					s[5] ||= n("col", { class: "rw-col-sum" }, null, -1),
					e.readonly ? J("", !0) : (X(), H("col", x3))
				]),
				n("thead", null, [n("tr", null, [
					n("th", null, G(U(y)("rechnungswerk", "Bezeichnung")), 1),
					n("th", S3, G(U(y)("rechnungswerk", "Menge")), 1),
					n("th", null, G(U(y)("rechnungswerk", "Einheit")), 1),
					n("th", C3, G(U(y)("rechnungswerk", "Einzelpreis (€)")), 1),
					n("th", w3, G(U(y)("rechnungswerk", "USt")), 1),
					n("th", T3, G(U(y)("rechnungswerk", "Summe netto")), 1),
					e.readonly ? J("", !0) : (X(), H("th", E3))
				])]),
				n("tbody", null, [(X(!0), H(I, null, l(t.value, (i, a) => (X(), H(I, { key: a }, [n("tr", e6, [
					n("td", null, [Z(n("input", {
						"onUpdate:modelValue": (e) => i.name = e,
						class: "rw-input",
						type: "text",
						readonly: e.readonly,
						placeholder: U(y)("rechnungswerk", "Leistung")
					}, null, 8, t6), [[D, i.name]])]),
					n("td", n6, [Z(n("input", {
						"onUpdate:modelValue": (e) => i.quantity = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => function(e) {
							let t = dv(e.quantity);
							t !== null && (e.quantity = pv(t));
						}(i)
					}, null, 40, r6), [[D, i.quantity]])]),
					n("td", null, [Z(n("select", {
						"onUpdate:modelValue": (e) => i.unitCode = e,
						class: "rw-input",
						disabled: e.readonly
					}, [(X(!0), H(I, null, l(U(v0), (e) => (X(), H("option", {
						key: e,
						value: e
					}, G(U(y)("rechnungswerk", U(y0)[e])), 9, a6))), 128))], 8, i6), [[x, i.unitCode]])]),
					n("td", o6, [Z(n("input", {
						"onUpdate:modelValue": (e) => i.priceInput = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => function(e) {
							fv(e.priceInput) !== null && (e.priceInput = hv(gv(e.priceInput)));
						}(i)
					}, null, 40, s6), [[D, i.priceInput]])]),
					n("td", c6, [Z(n("select", {
						"onUpdate:modelValue": (e) => i.taxRateBp = e,
						class: "rw-input",
						disabled: e.readonly || e.smallBusiness
					}, [(X(!0), H(I, null, l(U(r).rateOptions(i.taxRateBp), (e) => (X(), H("option", {
						key: e.rateBp,
						value: e.rateBp
					}, G(e.rateBp === 0 ? U(y)("rechnungswerk", "0 % (Nullsteuersatz)") : U(yv)(e.rateBp)), 9, u6))), 128))], 8, l6), [[
						x,
						i.taxRateBp,
						void 0,
						{ number: !0 }
					]])]),
					n("td", d6, G(U(vv)(o(i))), 1),
					e.readonly ? J("", !0) : (X(), H("td", f6, [R(U(Y), {
						variant: "tertiary",
						"aria-label": U(y)("rechnungswerk", "Position entfernen"),
						onClick: (e) => function(e) {
							t.value.splice(e, 1);
						}(a)
					}, {
						icon: N(() => [R(u2, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])]))
				]), !e.readonly || i.description || i.unitLabel ? (X(), H("tr", p6, [n("td", { colspan: e.readonly ? 6 : 7 }, [n("div", h6, [!e.readonly || i.unitLabel ? Z((X(), H("input", {
					key: 0,
					"onUpdate:modelValue": (e) => i.unitLabel = e,
					class: "rw-input rw-input--sub rw-unit-label",
					type: "text",
					maxlength: "64",
					readonly: e.readonly,
					placeholder: U(y)("rechnungswerk", "eigene Einheit"),
					title: U(y)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF; in der E-Rechnung wird die Einheit generisch (Stück) abgebildet.")
				}, null, 8, g6)), [[D, i.unitLabel]]) : J("", !0), !e.readonly || i.description ? Z((X(), H("input", {
					key: 1,
					"onUpdate:modelValue": (e) => i.description = e,
					class: "rw-input rw-input--sub rw-desc",
					type: "text",
					readonly: e.readonly,
					placeholder: U(y)("rechnungswerk", "Beschreibung (optional)")
				}, null, 8, _6)), [[D, i.description]]) : J("", !0)])], 8, m6)])) : J("", !0)], 64))), 128)), t.value.length === 0 ? (X(), H("tr", v6, [n("td", {
					colspan: e.readonly ? 6 : 7,
					class: "rw-muted empty-row"
				}, G(U(y)("rechnungswerk", "Noch keine Positionen.")), 9, y6)])) : J("", !0)])
			])]),
			!e.readonly && !e.smallBusiness && !e.specialTaxCase && a.value ? (X(), z(U($), {
				key: 0,
				type: "info",
				text: U(y)("rechnungswerk", "0 % ist der Nullsteuersatz (z. B. Photovoltaik nach § 12 Abs. 3 UStG). Für steuerfreie Umsätze den Steuerfall „Steuerfrei im Inland“ wählen.")
			}, null, 8, ["text"])) : J("", !0),
			e.readonly ? J("", !0) : (X(), H("div", b6, [R(U(Y), { onClick: d }, {
				icon: N(() => [R(Sg, { size: 20 })]),
				default: N(() => [V(" " + G(U(y)("rechnungswerk", "Position hinzufügen")), 1)]),
				_: 1
			}), e.products.length > 0 ? (X(), z(m3, {
				key: 0,
				products: e.products,
				onSelect: f
			}, null, 8, ["products"])) : (X(), z(U(Y), {
				key: 1,
				variant: "tertiary",
				onClick: c
			}, {
				icon: N(() => [R(cd, { size: 20 })]),
				default: N(() => [V(" " + G(U(y)("rechnungswerk", "Noch keine Produkte angelegt")), 1)]),
				_: 1
			}))]))
		]));
	}
}), [["__scopeId", "data-v-7006ffdd"]]), S6 = { class: "confirm-dialog" }, C6 = { class: "confirm-dialog__message" }, w6 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
		return (t, r) => (X(), z(U(yn), {
			open: e.open,
			name: e.name,
			"onUpdate:open": i
		}, {
			actions: N(() => [R(U(Y), {
				variant: "secondary",
				onClick: r[0] ||= (e) => t.$emit("close")
			}, {
				default: N(() => [V(G(e.cancelLabel || U(y)("rechnungswerk", "Abbrechen")), 1)]),
				_: 1
			}), R(U(Y), {
				variant: e.destructive ? "error" : "primary",
				onClick: r[1] ||= (e) => t.$emit("confirm")
			}, {
				default: N(() => [V(G(e.confirmLabel || U(y)("rechnungswerk", "Bestätigen")), 1)]),
				_: 1
			}, 8, ["variant"])]),
			default: N(() => [n("div", S6, [n("p", C6, G(e.message), 1), pr(t.$slots, "default", {}, void 0, !0)])]),
			_: 3
		}, 8, ["open", "name"]));
	}
}), [["__scopeId", "data-v-aa305e87"]]), T6 = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"aria-valuenow"
], E6 = ["height", "width"], eb = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], tb = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], nb = {
	key: 1,
	class: "progress-bar-container"
}, rb = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"value"
], ib = {
	key: 0,
	"aria-hidden": "true",
	class: "progress-bar__value"
}, ab = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-grid-baseline")), ob = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-clickable-area")), sb = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--clickable-area-small")), cb = /* @__PURE__ */ St(/* @__PURE__ */ W({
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
		Te((e) => ({
			v737c16c0: e.color,
			v0630ed12: a.value
		}));
		let t = e, r = j(() => Math.max(0, Math.min(100, t.value)) / 100), i = j(() => typeof t.size == "number" ? Math.round(t.size) : t.type === "circular" ? t.size === "medium" ? ob : sb : t.size === "medium" ? 1.5 * ab : ab), a = j(() => `${i.value}px`), o = j(() => Math.max(ab, i.value / ob * ab)), s = j(() => i.value / 2), c = j(() => i.value / 2 - o.value), l = j(() => c.value * 2 * Math.PI);
		return (t, a) => e.type === "circular" ? (X(), H("span", {
			key: 0,
			class: q(["progress-bar progress-bar--circular", { "progress-bar--error": e.error }]),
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
		}, null, 8, eb), n("circle", {
			stroke: "var(--color-background-darker)",
			fill: "transparent",
			"stroke-dasharray": `${(1 - r.value) * l.value} ${r.value * l.value}`,
			"stroke-dashoffset": (.25 - r.value) * l.value,
			"stroke-width": o.value,
			r: c.value,
			cx: s.value,
			cy: s.value
		}, null, 8, tb)], 8, E6))], 10, T6)) : (X(), H("div", nb, [n("progress", {
			class: q(["progress-bar progress-bar--linear vue", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			value: e.value,
			max: "100"
		}, null, 10, rb), e.showValue ? (X(), H("span", ib, G(e.value) + "%", 1)) : J("", !0)]));
	}
}), [["__scopeId", "data-v-461c5031"]]), lb = {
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
}, ub = ["aria-hidden", "aria-label"], db = [
	"fill",
	"width",
	"height"
], fb = { key: 0 }, pb = /*#__PURE__*/ Q(lb, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", fb, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M16.5,6V17.5A4,4 0 0,1 12.5,21.5A4,4 0 0,1 8.5,17.5V5A2.5,2.5 0 0,1 11,2.5A2.5,2.5 0 0,1 13.5,5V15.5A1,1 0 0,1 12.5,16.5A1,1 0 0,1 11.5,15.5V6H10V15.5A2.5,2.5 0 0,0 12.5,18A2.5,2.5 0 0,0 15,15.5V5A4,4 0 0,0 11,1A4,4 0 0,0 7,5V17.5A5.5,5.5 0 0,0 12.5,23A5.5,5.5 0 0,0 18,17.5V6H16.5Z" }, null, -1)], 8, db))], 16, ub);
}]]);
// src/api/attachments.ts
function mb(e, t) {
	return e === "quote" ? `/quotes/${t}/attachments` : `/invoices/${t}/attachments`;
}
var hb = (e, t) => dm(mb(e, t)), gb = (e, t, n, r) => gm(mb(e, t), n, r), _b = (e, t, n) => hm(`${mb(e, t)}?name=${encodeURIComponent(n)}`), vb = [
	"B",
	"kB",
	"MB",
	"GB",
	"TB"
];
function yb(e) {
	if (!Number.isFinite(e) || e <= 0) return `0 ${vb[0]}`;
	let t = e, n = 0;
	for (; t >= 1024 && n < vb.length - 1;) t /= 1024, n++;
	return `${new Intl.NumberFormat(k(), { maximumFractionDigits: n === 0 ? 0 : 1 }).format(t)} ${vb[n]}`;
}
// src/stores/attachmentStore.ts
function bb(e, t) {
	return `${e}:${t}`;
}
function xb(e, t) {
	return e.name.localeCompare(t.name);
}
function Sb(e) {
	let t = e?.message;
	return t !== void 0 && t !== "" ? t : y("rechnungswerk", "Der Vorgang ist fehlgeschlagen.");
}
var Cb = Si("attachments", () => {
	let e = T({}), t = T(null), n = T({}), r = T({}), i = T({});
	return {
		byDocument: e,
		limits: t,
		uploads: n,
		errors: r,
		attachmentsFor: function(t, n) {
			return e.value[bb(t, n)] ?? [];
		},
		errorsFor: function(e, t) {
			return r.value[bb(e, t)] ?? "";
		},
		isLoading: function(e, t) {
			return i.value[bb(e, t)] === !0;
		},
		isUploading: function(e, t) {
			return (n.value[bb(e, t)] ?? []).length > 0;
		},
		pendingUploadsFor: function(e, t) {
			return n.value[bb(e, t)] ?? [];
		},
		load: async function(n, a) {
			let o = bb(n, a);
			i.value[o] = !0;
			try {
				let i = await hb(n, a);
				e.value[o] = [...i.attachments].sort(xb), t.value = i.limits, delete r.value[o];
			} catch (e) {
				r.value[o] = Sb(e);
			} finally {
				i.value[o] = !1;
			}
		},
		upload: async function(i, a, o) {
			let s = bb(i, a);
			for (let c of o) {
				let o = c.name.includes(".") ? c.name.split(".").pop().toLowerCase() : "";
				if (t.value !== null && !t.value.extensions.includes(o)) {
					r.value[s] = y("rechnungswerk", "Dieser Dateityp ist nicht erlaubt.");
					continue;
				}
				if (t.value !== null && c.size > t.value.maxFileSize) {
					r.value[s] = y("rechnungswerk", "Die Datei überschreitet die Grenze von {size}.", { size: yb(t.value.maxFileSize) });
					continue;
				}
				n.value[s] = [...n.value[s] ?? [], {
					fileName: c.name,
					progress: 0
				}];
				let l = n.value[s][n.value[s].length - 1];
				try {
					let t = await gb(i, a, c, (e) => {
						l.progress = e;
					});
					e.value[s] = [...e.value[s] ?? [], t].sort(xb), delete r.value[s];
				} catch (e) {
					let t = e;
					r.value[s] = t.status === 413 ? y("rechnungswerk", "Die Datei überschreitet die Grenze des Servers.") : Sb(e);
				} finally {
					n.value[s] = n.value[s].filter((e) => e !== l);
				}
			}
		},
		remove: async function(t, n, i) {
			let a = bb(t, n);
			try {
				await _b(t, n, i), e.value[a] = (e.value[a] ?? []).filter((e) => e.name !== i), delete r.value[a];
			} catch (e) {
				r.value[a] = Sb(e);
			}
		}
	};
}), wb = { class: "attachments" }, Tb = {
	key: 1,
	class: "attachments__list"
}, Eb = { class: "attachments__name" }, e8 = { class: "attachments__size" }, t8 = {
	key: 2,
	class: "attachments__hint"
}, n8 = {
	key: 3,
	class: "attachments__pending"
}, r8 = { class: "attachments__name" }, i8 = {
	key: 5,
	class: "attachments__limits"
}, a8 = ["accept"], o8 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "DocumentAttachments",
	props: {
		kind: {},
		documentId: {}
	},
	setup(e) {
		let t = e, r = Cb(), i = T(null), a = j(() => r.attachmentsFor(t.kind, t.documentId)), o = j(() => r.pendingUploadsFor(t.kind, t.documentId)), s = j(() => r.errorsFor(t.kind, t.documentId)), c = j(() => r.isLoading(t.kind, t.documentId)), u = j(() => (r.limits?.extensions ?? []).map((e) => `.${e}`).join(","));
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
		return (e, p) => (X(), H("div", wb, [
			c.value ? (X(), z(U(xe), {
				key: 0,
				size: 22
			})) : a.value.length > 0 ? (X(), H("ul", Tb, [(X(!0), H(I, null, l(a.value, (e) => (X(), H("li", {
				key: e.name,
				class: "attachments__item"
			}, [
				n("span", Eb, G(e.name), 1),
				n("span", e8, G(U(yb)(e.size)), 1),
				R(U(Y), {
					variant: "tertiary",
					"aria-label": U(y)("rechnungswerk", "Anhang {name} entfernen", { name: e.name }),
					onClick: (n) => function(e) {
						r.remove(t.kind, t.documentId, e);
					}(e.name)
				}, {
					icon: N(() => [R(u2, { size: 20 })]),
					_: 1
				}, 8, ["aria-label", "onClick"])
			]))), 128))])) : s.value ? J("", !0) : (X(), H("p", t8, G(U(y)("rechnungswerk", "Noch keine Anhänge. Sie werden bei jedem Kundenversand als zusätzliche Dateien mitgesendet.")), 1)),
			o.value.length > 0 ? (X(), H("div", n8, [(X(!0), H(I, null, l(o.value, (e) => (X(), H("div", {
				key: e.fileName,
				class: "attachments__pending-row"
			}, [n("span", r8, G(e.fileName), 1), R(U(cb), {
				value: e.progress,
				size: 8
			}, null, 8, ["value"])]))), 128))])) : J("", !0),
			s.value ? (X(), z(U($), {
				key: 4,
				type: "error",
				text: s.value
			}, null, 8, ["text"])) : J("", !0),
			U(r).limits === null ? J("", !0) : (X(), H("p", i8, G(U(y)("rechnungswerk", "Je Beleg höchstens {count} Anhänge, zusammen {total}; pro Datei maximal {size}.", {
				count: U(r).limits.maxCount,
				total: U(yb)(U(r).limits.maxTotalSize),
				size: U(yb)(U(r).limits.maxFileSize)
			})), 1)),
			R(U(Y), {
				variant: "secondary",
				onClick: d
			}, {
				icon: N(() => [R(pb, { size: 20 })]),
				default: N(() => [V(" " + G(U(y)("rechnungswerk", "Datei hinzufügen")), 1)]),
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
			}, null, 40, a8)
		]));
	}
}), [["__scopeId", "data-v-cc2ca6b6"]]), s8 = {
	invoice: "Rechnung",
	quote: "Angebot",
	cancellation: "Stornorechnung",
	recurring_template: "Serienvorlage"
}, c8 = {
	invoice: "Ihre Rechnung",
	quote: "Ihr Angebot",
	cancellation: "Ihre Stornorechnung",
	recurring_template: "Ihre Serienvorlage"
}, l8 = { class: "send-modal" }, u8 = { class: "send-modal__hint" }, d8 = { class: "field" }, f8 = { class: "field" }, p8 = { class: "field" }, m8 = {
	key: 0,
	class: "attachments-block"
}, h8 = { class: "attachments-block__label" }, g8 = { class: "actions" }, _8 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
		let r = e, i = Cb(), a = j(() => r.kind === "quote"), o = j(() => a.value ? "quote" : "invoice"), s = j(() => r.invoice?.id ?? null), c = j(() => s.value === null ? 0 : i.attachmentsFor(o.value, s.value).length), l = j(() => s.value !== null && i.isUploading(o.value, s.value)), u = j(() => a.value ? y("rechnungswerk", "Angebot an Kunde senden") : y("rechnungswerk", "Rechnung an Kunde senden")), d = j(() => c.value === 1 ? a.value ? y("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu 1 weiterer Anhang.") : y("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu 1 weiterer Anhang.") : c.value > 1 ? a.value ? y("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : y("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : a.value ? y("rechnungswerk", "Das Angebot wird als PDF angehängt.") : y("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt.")), f = t, p = T(null), m = wn({
			to: "",
			subject: "",
			body: ""
		}), h = j(() => /\S+@\S+\.\S+/.test(m.to.trim()) && m.subject.trim() !== "");
		w(() => r.open, (e) => {
			if (!e) return;
			let t = r.invoice;
			m.to = t?.recipientEmail ?? "", m.subject = function(e, t) {
				let n = (t ?? "").trim();
				return n === "" ? c8[e] : `${s8[e]} ${n}`;
			}(t?.invoiceType ?? (a.value ? "quote" : "invoice"), t?.number), m.body = r.defaultBody, hn(() => p.value?.focus());
		}, { immediate: !0 });
		function g() {
			h.value && f("send", {
				to: m.to.trim(),
				subject: m.subject.trim(),
				body: m.body
			});
		}
		return (t, r) => e.open ? (X(), z(U(gr), {
			key: 0,
			name: u.value,
			onKeydown: r[4] ||= E((e) => U(bm)(e, () => t.$emit("close")), ["esc"]),
			onClose: r[5] ||= (e) => t.$emit("close")
		}, {
			default: N(() => [n("div", l8, [
				n("h2", null, G(u.value), 1),
				n("p", u8, G(d.value), 1),
				n("label", d8, [n("span", null, G(U(y)("rechnungswerk", "Empfänger-E-Mail")) + " *", 1), Z(n("input", {
					ref_key: "toInput",
					ref: p,
					"onUpdate:modelValue": r[0] ||= (e) => m.to = e,
					class: "input",
					type: "email"
				}, null, 512), [[D, m.to]])]),
				n("label", f8, [n("span", null, G(U(y)("rechnungswerk", "Betreff")) + " *", 1), Z(n("input", {
					"onUpdate:modelValue": r[1] ||= (e) => m.subject = e,
					class: "input",
					type: "text"
				}, null, 512), [[D, m.subject]])]),
				n("label", p8, [n("span", null, G(U(y)("rechnungswerk", "Nachricht")), 1), Z(n("textarea", {
					"onUpdate:modelValue": r[2] ||= (e) => m.body = e,
					class: "input",
					rows: "6"
				}, null, 512), [[D, m.body]])]),
				s.value === null ? J("", !0) : (X(), H("div", m8, [n("span", h8, G(U(y)("rechnungswerk", "Anhänge für den Kundenversand")), 1), R(o8, {
					kind: o.value,
					documentId: s.value
				}, null, 8, ["kind", "documentId"])])),
				n("div", g8, [R(U(Y), { onClick: r[3] ||= (e) => t.$emit("close") }, {
					default: N(() => [V(G(U(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), R(U(Y), {
					variant: "primary",
					disabled: e.saving || !h.value || l.value,
					onClick: g
				}, {
					icon: N(() => [R(h2, { size: 20 })]),
					default: N(() => [V(" " + G(U(y)("rechnungswerk", "Senden")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : J("", !0);
	}
}), [["__scopeId", "data-v-dc9c3951"]]), v8 = (e) => dm(`/mandates?customerId=${encodeURIComponent(String(e))}`), y8 = async (e, t = "") => {
	let n = (e) => {
		let n = new URLSearchParams({
			...e,
			status: "active",
			limit: "500"
		});
		return t.trim() !== "" && n.set("q", t.trim()), dm(`/mandates?${n.toString()}`);
	};
	return (await Promise.all([...e === null ? [] : [n({ customerId: String(e) })], n({ withoutCustomer: "1" })])).flat().filter((e) => e.status === "active");
}, b8 = (e) => fm(`/mandates/${e}/revoke`, {}), x8 = { class: "rw-payment-method" }, S8 = {
	key: 0,
	class: "rw-payment-method__frozen"
}, C8 = { class: "rw-payment-method__status" }, w8 = { class: "rw-form-row" }, T8 = { class: "rw-field" }, E8 = ["value"], ex = ["value"], tx = {
	key: 0,
	class: "rw-field"
}, nx = ["value"], rx = { value: "" }, ix = ["value"], ax = {
	key: 0,
	class: "rw-field rw-payment-method__search"
}, ox = {
	key: 1,
	class: "rw-hint rw-payment-method__warn"
}, sx = {
	key: 2,
	class: "rw-hint rw-payment-method__warn"
}, cx = {
	key: 3,
	class: "rw-hint"
}, lx = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
		let r = e, i = t, a = T([]), o = T(!1), s = T(!1), c = T(""), u = T(!1), d = !1, f = 0, p, m = j(() => r.disableDirectDebit === !0 ? ["transfer", "cash"] : bh() || r.method === "sepa_dd" ? [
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
				t = await y8(r.customerId, c.value);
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
		}), _t(() => clearTimeout(p)), (t, r) => {
			var d;
			return X(), H("div", x8, [e.readonly ? (X(), H("p", S8, [
				n("span", null, G(U(y)("rechnungswerk", "Zahlungsart")) + ": " + G(h(e.method)), 1),
				e.method === "sepa_dd" && e.disableDirectDebit !== !0 && e.directDebit ? (X(), H(I, { key: 0 }, [r[4] ||= n("br", null, null, -1), V(" " + G(U(y)("rechnungswerk", "Mandat {reference}, Konto {iban}, Gläubiger-ID {creditor}", {
					reference: e.directDebit.mandateReference ?? "—",
					iban: e.directDebit.ibanMasked ?? "—",
					creditor: e.directDebit.creditorId ?? "—"
				})), 1)], 64)) : J("", !0),
				e.method === "sepa_dd" && e.disableDirectDebit !== !0 && e.directDebit?.status ? (X(), H(I, { key: 1 }, [
					r[5] ||= n("br", null, null, -1),
					n("span", C8, G((d = e.directDebit.status) === "scheduled" ? y("rechnungswerk", "In einer offenen Sammeldatei eingeplant") : d === "submitted" ? y("rechnungswerk", "Bei der Bank eingereicht") : y("rechnungswerk", "Zurückgegeben (Rücklastschrift)")), 1),
					e.canRecordReturn && e.disableDirectDebit !== !0 && e.directDebit.status === "submitted" ? (X(), z(U(Y), {
						key: 0,
						class: "rw-return",
						variant: "tertiary",
						onClick: r[0] ||= (e) => i("recordReturn")
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Als Rücklastschrift erfassen")), 1)]),
						_: 1
					})) : J("", !0)
				], 64)) : J("", !0)
			])) : (X(), H(I, { key: 1 }, [
				n("div", w8, [n("label", T8, [n("span", null, G(U(y)("rechnungswerk", "Zahlungsart")), 1), n("select", {
					class: "rw-input",
					value: e.method,
					onChange: r[1] ||= (e) => g(e.target.value)
				}, [(X(!0), H(I, null, l(m.value, (e) => (X(), H("option", {
					key: e,
					value: e
				}, G(h(e)), 9, ex))), 128))], 40, E8)]), e.method === "sepa_dd" && e.disableDirectDebit !== !0 ? (X(), H("label", tx, [n("span", null, G(U(y)("rechnungswerk", "Mandat")), 1), n("select", {
					class: "rw-input",
					value: e.mandateId ?? "",
					onChange: r[2] ||= (e) => function(e) {
						i("update:mandateId", e === "" ? null : Number(e));
					}(e.target.value)
				}, [n("option", rx, G(U(y)("rechnungswerk", "— Mandat wählen —")), 1), (X(!0), H(I, null, l(a.value, (e) => (X(), H("option", {
					key: e.id,
					value: e.id
				}, G(function(e) {
					let t = e.scheme === "B2B" ? y("rechnungswerk", "Firmenlastschrift") : y("rechnungswerk", "Basislastschrift");
					return `${e.reference} · ${e.accountHolder} · ${e.ibanMasked} · ${t}`;
				}(e)), 9, ix))), 128))], 40, nx)])) : J("", !0)]),
				e.method === "sepa_dd" && e.disableDirectDebit !== !0 && (e.customerId === null || u.value || a.value.length >= U(500)) ? (X(), H("label", ax, [n("span", null, G(U(y)("rechnungswerk", "Mandat suchen (Referenz oder Kontoinhaber)")), 1), Z(n("input", {
					"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
					class: "rw-input",
					type: "search",
					maxlength: "70"
				}, null, 512), [[D, c.value]])])) : J("", !0),
				e.method === "sepa_dd" && e.disableDirectDebit !== !0 && s.value ? (X(), H("p", ox, G(U(y)("rechnungswerk", "Die Mandate konnten nicht geladen werden. Die bisherige Auswahl bleibt erhalten.")), 1)) : e.method === "sepa_dd" && e.disableDirectDebit !== !0 && o.value && a.value.length === 0 ? (X(), H("p", sx, G(U(y)("rechnungswerk", "Kein verwendbares Mandat für diesen Empfänger. Mandate kommen über die Schnittstelle herein.")), 1)) : J("", !0),
				e.method === "sepa_dd" && e.disableDirectDebit !== !0 ? (X(), H("p", cx, G(U(y)("rechnungswerk", "Die Rechnung kündigt den Einzug an; eingezogen wird am Fälligkeitstag. Er muss mindestens {days} Tage nach dem Rechnungsdatum liegen.", { days: e.prenoticeDays })), 1)) : J("", !0)
			], 64))]);
		};
	}
}), [["__scopeId", "data-v-234988cc"]]), ux = { class: "rw-field rw-return-field" }, dx = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
		return (t, r) => (X(), z(w6, {
			open: e.open,
			name: U(y)("rechnungswerk", "Rücklastschrift erfassen"),
			message: o.value,
			confirmLabel: U(y)("rechnungswerk", "Erfassen"),
			onClose: r[1] ||= (e) => i("close"),
			onConfirm: r[2] ||= (e) => i("confirm", a.value)
		}, {
			default: N(() => [n("label", ux, [n("span", null, G(U(y)("rechnungswerk", "Grund (optional, z. B. Rückgabecode der Bank)")), 1), Z(n("input", {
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
}), [["__scopeId", "data-v-c5195574"]]), fx = ["href"], px = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "WerkPlusUnlockLink",
	setup(e) {
		let t = xm().buy;
		return (e, n) => U(t) ? (X(), H("a", {
			key: 0,
			class: "rw-werkplus-unlock",
			href: U(t),
			target: "_blank",
			rel: "noopener noreferrer"
		}, G(U(y)("rechnungswerk", "Mit WerkPlus freischalten")), 9, fx)) : J("", !0);
	}
}), [["__scopeId", "data-v-08e4816d"]]), mx = (e = "") => dm("/direct-debits/due" + (e === "" ? "" : `?until=${encodeURIComponent(e)}`)), hx = () => dm("/sepa-batches"), gx = (e) => dm(`/sepa-batches/${e}`), _x = (e, t) => fm("/sepa-batches", { data: {
	invoiceIds: e,
	scheme: t
} }), vx = (e) => fm(`/sepa-batches/${e}/submit`, {}), yx = (e) => fm(`/sepa-batches/${e}/discard`, {}), bx = (e) => {
	let t = document.createElement("a");
	t.href = lm(`/sepa-batches/${e}/xml`), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, xx = (e, t) => fm(`/invoices/${e}/debit-return`, { data: { reason: t.trim() === "" ? null : t.trim() } });
// src/utils/debitReturn.ts
async function Sx(e, t, n) {
	let r = await xx(e, n), i = t ?? `#${e}`;
	return r.cancelled ? y("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist storniert; ein erfasster Zahlungseingang bleibt stehen.", { number: i }) : r.paymentCleared ? y("rechnungswerk", "Rücklastschrift für {number} erfasst; der Zahlungseingang ist zurückgenommen. Die Rechnung ist wieder fällig.", { number: i }) : y("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist wieder fällig.", { number: i });
}
// src/utils/sendNotice.ts
function Cx(e, t, n) {
	return e ? n === 1 ? y("rechnungswerk", "Angebot mit 1 Anhang an {to} gesendet.", { to: t }) : n > 1 ? y("rechnungswerk", "Angebot mit {count} Anhängen an {to} gesendet.", {
		to: t,
		count: n
	}) : y("rechnungswerk", "Angebot an {to} gesendet.", { to: t }) : n === 1 ? y("rechnungswerk", "Rechnung mit 1 Anhang an {to} gesendet.", { to: t }) : n > 1 ? y("rechnungswerk", "Rechnung mit {count} Anhängen an {to} gesendet.", {
		to: t,
		count: n
	}) : y("rechnungswerk", "Rechnung an {to} gesendet.", { to: t });
}
var wx = /* @__PURE__ */ new Set([
	"",
	"send_failed",
	"unknown"
]);
function Tx(e, t = Date.now()) {
	return e.status !== "committed" || e.invoiceType === "quote" || !e.hasUploadMail ? !1 : e.datevStatus === "sending" ? function(e, t) {
		let n = e ? Date.parse(e) : NaN;
		return Number.isNaN(n) || t - n > 12e5;
	}(e.datevStatusAt ?? null, t) : wx.has(e.datevStatus ?? "");
}
// src/api/audit.ts
var Ex = (e, t) => dm(`/audit/documents/${e}?type=${encodeURIComponent(t)}`), e5 = (e, t, n) => dm(`/audit?number=${encodeURIComponent(e)}&limit=${t}&offset=${n}`);
// src/utils/auditLabels.ts
function t5(e) {
	switch (e) {
		case "create": return y("rechnungswerk", "Angelegt");
		case "update": return y("rechnungswerk", "Geändert");
		case "delete": return y("rechnungswerk", "Gelöscht");
		case "recurring_pause": return y("rechnungswerk", "Serie angehalten");
		case "recurring_create": return y("rechnungswerk", "Rechnung aus Serie angelegt");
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
function n5(e) {
	let t = e.userDisplayName ?? y("rechnungswerk", "System");
	if (e.apiKeyId === null) return t;
	let n = e.apiKeyName ?? `#${e.apiKeyId}`;
	return y("rechnungswerk", "{person} über API-Schlüssel „{key}“", {
		person: t,
		key: n
	}, void 0, { escape: !1 });
}
function r5(e) {
	return e.documentNumber ? e.documentNumber : e.documentType === "recurring" ? y("rechnungswerk", "Serie {id}", { id: e.documentId }) : e.documentType === "recurring_template" ? y("rechnungswerk", "Serienvorlage {id}", { id: e.documentId }) : e.documentType === "quote" ? y("rechnungswerk", "Angebotsentwurf {id}", { id: e.documentId }) : y("rechnungswerk", "Rechnungsentwurf {id}", { id: e.documentId });
}
function i5(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(k(), {
		dateStyle: "short",
		timeStyle: "short"
	});
}
// src/components/AuditTrail.vue?vue&type=script&setup=true&lang.ts
var a5 = { class: "rw-audit-trail" }, o5 = {
	key: 1,
	class: "rw-hint"
}, s5 = {
	key: 2,
	class: "rw-audit-trail__list"
}, c5 = { class: "rw-audit-trail__time" }, l5 = { class: "rw-audit-trail__action" }, u5 = { class: "rw-muted" }, d5 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
				let n = await Ex(t.documentId, t.documentType);
				e === o && (r.value = n);
			} catch {
				e === o && (a.value = y("rechnungswerk", "Der Verlauf konnte nicht geladen werden."));
			} finally {
				e === o && (i.value = !0);
			}
		}, { immediate: !0 }), (e, t) => (X(), H("div", a5, [a.value ? (X(), z(U($), {
			key: 0,
			type: "error",
			text: a.value
		}, null, 8, ["text"])) : i.value && r.value.length === 0 ? (X(), H("p", o5, G(U(y)("rechnungswerk", "Noch keine Einträge. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1)) : (X(), H("ul", s5, [(X(!0), H(I, null, l(r.value, (e) => (X(), H("li", {
			key: e.id,
			class: "rw-audit-trail__item"
		}, [
			n("span", c5, G(U(i5)(e.createdAt)), 1),
			n("span", l5, G(U(t5)(e.action)), 1),
			n("span", u5, G(U(n5)(e)), 1)
		]))), 128))]))]));
	}
}), [["__scopeId", "data-v-841678e1"]]), f5 = () => dm("/quotes"), p5 = (e) => dm(`/quotes/${e}`), m5 = (e) => fm("/quotes", { data: e }), h5 = (e, t) => pm(`/quotes/${e}`, { data: t }), g5 = (e) => hm(`/quotes/${e}`), _5 = (e) => fm(`/quotes/${e}/commit`, {}), v5 = (e) => fm(`/quotes/${e}/accept`, {}), y5 = (e) => fm(`/quotes/${e}/reject`, {}), b5 = (e) => fm(`/quotes/${e}/convert`, {}), x5 = (e) => fm(`/quotes/${e}/revise`, {}), S5 = (e) => lm(`/quotes/${e}/pdf`), C5 = (e) => lm(`/quotes/${e}/preview`) + "?t=" + Date.now(), w5 = (e) => {
	let t = document.createElement("a");
	t.href = S5(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, T5 = (e, t) => fm(`/quotes/${e}/send`, t), E5 = Si("quote", () => {
	let e = T([]), t = T(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await f5();
		} finally {
			t.value = !1;
		}
	}
	return {
		quotes: e,
		loading: t,
		fetchAll: n,
		get: (e) => p5(e),
		create: async function(e) {
			let t = await m5(e);
			return await n(), t;
		},
		update: async function(e, t) {
			let r = await h5(e, t);
			return await n(), r;
		},
		remove: async function(t) {
			await g5(t), e.value = e.value.filter((e) => e.id !== t);
		},
		commit: async function(e) {
			let t = await _5(e);
			return await n(), t;
		},
		accept: async function(e) {
			let t = await v5(e);
			return await n(), t;
		},
		reject: async function(e) {
			let t = await y5(e);
			return await n(), t;
		},
		convert: async function(e) {
			let t = await b5(e);
			return await n(), t;
		},
		revise: async function(e) {
			let t = await x5(e);
			return await n(), t;
		}
	};
}), e7 = (e = {}) => {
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
	return dm(`/recurring${t.size > 0 ? `?${t.toString()}` : ""}`);
}, t7 = (e) => dm(`/recurring/${e}`), n7 = (e, t) => fm("/recurring", { data: e }, t ? { headers: { "Idempotency-Key": t } } : void 0), r7 = (e, t) => pm(`/recurring/${e}`, { data: t }), i7 = (e) => hm(`/recurring/${e}`), a7 = (e) => fm(`/recurring/${e}/pause`, {}), o7 = (e, t) => fm(`/recurring/${e}/resume`, { data: { catchUp: t } }), s7 = (e) => fm(`/recurring/${e}/end`, {}), c7 = (e) => dm(`/recurring/${e}/preview`), l7 = Si("recurring", () => {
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
					let e = await e7({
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
		get: (e) => t7(e),
		create: async function(e) {
			let t = await n7(e);
			return n(t), t;
		},
		update: async function(e, t) {
			let r = await r7(e, t);
			return n(r), r;
		},
		remove: async function(t) {
			await i7(t), e.value = e.value.filter((e) => e.id !== t);
		},
		pause: async function(e) {
			let t = await a7(e);
			return n(t), t;
		},
		resume: async function(e, t) {
			let r = await o7(e, t);
			return n(r), r;
		},
		end: async function(e) {
			let t = await s7(e);
			return n(t), t;
		},
		preview: (e) => c7(e)
	};
}), u7 = () => dm("/products"), d7 = (e) => fm("/products", { data: e }), f7 = (e, t) => pm(`/products/${e}`, { data: t }), p7 = (e) => hm(`/products/${e}`), m7 = Si("product", () => {
	let e = T([]), t = T(!1);
	return {
		products: e,
		loading: t,
		fetchAll: async function() {
			t.value = !0;
			try {
				e.value = await u7();
			} finally {
				t.value = !1;
			}
		},
		create: async function(t) {
			let n = await d7(t);
			return e.value.push(n), e.value.sort((e, t) => e.name.localeCompare(t.name)), n;
		},
		update: async function(t, n) {
			let r = await f7(t, n), i = e.value.findIndex((e) => e.id === t);
			return i >= 0 && (e.value[i] = r), e.value.sort((e, t) => e.name.localeCompare(t.name)), r;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await p7(t);
			} catch (t) {
				throw r && n >= 0 && e.value.splice(n, 0, r), t;
			}
		}
	};
}), h7 = () => dm("/text-snippets"), g7 = (e) => fm("/text-snippets", { data: e }), _7 = (e, t) => pm(`/text-snippets/${e}`, { data: t }), v7 = (e) => hm(`/text-snippets/${e}`);
// src/stores/textSnippetStore.ts
function y7(e) {
	e.sort((e, t) => e.docType.localeCompare(t.docType) || e.slot.localeCompare(t.slot) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
}
var b7 = Si("textSnippet", () => {
	let e = T([]), t = T(!1), n = T(!1);
	async function r() {
		t.value = !0;
		try {
			e.value = await h7(), n.value = !0;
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
			let n = await g7(t);
			return e.value.push(n), i(n), y7(e.value), n;
		},
		update: async function(t, n) {
			let r = await _7(t, n), a = e.value.findIndex((e) => e.id === t);
			return a >= 0 && (e.value[a] = r), i(r), y7(e.value), r;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await v7(t);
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
}), x7 = () => dm("/me/contact"), S7 = (e) => mm("/me/contact", { data: e });
// src/utils/recurring.ts
function C7(e, t, n, r = null, i = !1) {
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
function w7(e) {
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
function T7(e) {
	return e ? new Intl.DateTimeFormat(k(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		timeZone: "UTC"
	}).format(/* @__PURE__ */ new Date(e + "T00:00:00Z")) : "—";
}
function E7(e) {
	return new Intl.DateTimeFormat(k(), {
		dateStyle: "short",
		timeStyle: "short"
	}).format(/* @__PURE__ */ new Date(e * 1e3));
}
// src/views/InvoiceEditorView.vue?vue&type=script&setup=true&lang.ts
var e9 = { class: "rw-view rw-view--narrow" }, t9 = { class: "rw-editor-head" }, n9 = {
	key: 0,
	class: "rw-status-group"
}, r9 = { class: "rw-status-tag" }, i9 = {
	key: 0,
	class: "rw-pill"
}, a9 = {
	key: 1,
	class: "rw-pill"
}, o9 = ["title"], s9 = {
	key: 5,
	class: "rw-section"
}, c9 = { class: "rw-form-row" }, l9 = { class: "rw-field invoice-no" }, u9 = ["value"], d9 = { class: "rw-field" }, f9 = ["readonly"], p9 = { class: "rw-field" }, m9 = ["readonly"], h9 = { class: "rw-hint" }, g9 = ["open"], _9 = { class: "rw-form-row" }, v9 = { class: "rw-field" }, y9 = ["readonly"], b9 = { class: "rw-field" }, x9 = ["readonly"], S9 = {
	key: 0,
	class: "rw-field"
}, C9 = ["readonly", "placeholder"], w9 = {
	key: 1,
	class: "rw-field",
	"aria-hidden": "true"
}, T9 = { class: "rw-form-row" }, E9 = { class: "rw-field" }, eS = ["readonly"], tS = { class: "rw-field" }, nS = ["readonly"], rS = {
	key: 6,
	class: "rw-section rw-recurring-schedule"
}, iS = { class: "rw-form-row" }, aS = { class: "rw-field" }, oS = ["readonly"], sS = { class: "rw-form-row" }, cS = { class: "rw-field" }, lS = ["disabled"], uS = { value: 1 }, dS = { value: 3 }, fS = { value: 6 }, pS = { value: 12 }, mS = { class: "rw-field" }, hS = ["readonly"], gS = { class: "rw-field" }, _S = ["readonly"], vS = { class: "rw-form-row" }, yS = { class: "rw-field" }, bS = ["disabled"], xS = { value: "advance" }, SS = { value: "arrears" }, CS = { class: "rw-field" }, wS = ["disabled"], TS = { value: "none" }, ES = { value: "count" }, eC = { value: "date" }, tC = {
	key: 0,
	class: "rw-form-row"
}, nC = { class: "rw-field" }, rC = ["readonly"], iC = {
	key: 1,
	class: "rw-form-row"
}, aC = { class: "rw-field" }, oC = ["readonly"], sC = {
	key: 2,
	class: "rw-recurring-preview"
}, cC = {
	key: 3,
	class: "rw-hint"
}, lC = { class: "rw-section" }, uC = {
	key: 0,
	class: "rw-form-row"
}, dC = { class: "rw-field" }, fC = { class: "rw-hint" }, pC = { class: "rw-form-row" }, mC = { class: "rw-field" }, hC = ["value"], gC = { class: "rw-field" }, _C = ["readonly"], vC = { class: "rw-form-row" }, yC = { class: "rw-field" }, bC = ["readonly"], xC = { class: "rw-hint" }, SC = { class: "rw-form-row" }, CC = { class: "rw-field" }, wC = ["readonly"], TC = { class: "rw-field rw-field--narrow" }, EC = ["readonly"], ew = { class: "rw-field" }, tw = ["readonly"], nw = { class: "rw-field rw-field--country" }, rw = { class: "rw-form-row" }, iw = { class: "rw-field" }, aw = ["readonly"], ow = { class: "rw-field" }, sw = ["readonly"], cw = { class: "rw-field" }, lw = ["readonly"], uw = { class: "rw-form-row" }, dw = { class: "rw-field" }, fw = ["readonly"], pw = { class: "rw-field" }, mw = ["readonly"], hw = { class: "rw-section" }, gw = { class: "rw-form-row" }, _w = { class: "rw-field" }, vw = ["readonly"], yw = { class: "rw-field" }, bw = ["readonly"], xw = { class: "rw-field" }, Sw = ["readonly"], Cw = { class: "rw-hint" }, ww = { class: "rw-section" }, Tw = { class: "rw-section-head" }, Ew = { class: "rw-field" }, eT = ["readonly", "placeholder"], tT = { class: "rw-section" }, nT = { class: "rw-section" }, rT = { class: "rw-taxsums" }, iT = { class: "rw-taxsums__fields" }, aT = { class: "rw-form-row" }, oT = { class: "rw-field" }, sT = ["disabled"], cT = { value: "" }, lT = { value: "reverse_charge" }, uT = { value: "intra_community" }, dT = { value: "export" }, fT = { value: "exempt_domestic" }, pT = {
	key: 0,
	class: "rw-form-row"
}, mT = { class: "rw-field" }, hT = ["disabled"], gT = { class: "rw-form-row" }, _T = { class: "rw-field" }, vT = ["readonly", "placeholder"], yT = { class: "rw-totals" }, bT = { class: "rw-kpi-card" }, xT = { class: "rw-kpi-row" }, ST = {
	key: 0,
	class: "rw-kpi-row"
}, CT = {
	key: 1,
	class: "rw-kpi-row rw-kpi-row--muted"
}, wT = { class: "rw-kpi-row rw-kpi-row--grand" }, TT = {
	key: 7,
	class: "rw-section"
}, ET = { class: "rw-form-row" }, eE = { class: "rw-field payterm-days" }, tE = ["readonly"], nE = { class: "rw-field" }, rE = ["value"], iE = {
	key: 0,
	class: "rw-field"
}, aE = ["readonly", "placeholder"], oE = {
	key: 8,
	class: "rw-section"
}, sE = { class: "rw-form-row" }, cE = { class: "rw-field payterm-days" }, lE = ["readonly"], uE = { class: "rw-field rw-checkbox-field" }, dE = { class: "rw-checkbox-row" }, fE = ["disabled"], pE = { class: "rw-hint" }, mE = { class: "rw-section" }, hE = { class: "rw-section-head" }, gE = { class: "rw-field" }, _E = ["readonly", "placeholder"], vE = {
	key: 9,
	class: "rw-section"
}, yE = [
	"onUpdate:modelValue",
	"readonly",
	"aria-label"
], bE = { class: "rw-hint" }, xE = {
	key: 10,
	class: "rw-section"
}, SE = {
	key: 1,
	class: "rw-hint"
}, CE = {
	key: 11,
	class: "rw-section"
}, wE = { class: "rw-action-bar" }, TE = { class: "rw-resume-choice" }, EE = ["src", "title"], eD = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "InvoiceEditorView",
	props: { id: {} },
	setup(e) {
		let t = e, r = hs(), i = ms(), a = _0(), o = E5(), s = l7(), c = m7(), u = lv(), d = b7(), p = j(() => typeof r.name == "string" && r.name.startsWith("quote")), g = j(() => typeof r.name == "string" && r.name.startsWith("recurring")), _ = j(() => p.value ? o : a), v = j(() => p.value ? "quote" : "invoice"), ee = j(() => d.forSlot(v.value, "opening")), b = j(() => d.forSlot(v.value, "closing")), te = j(() => g.value ? "recurring" : p.value ? "quotes" : "invoices"), ne = j(() => g.value ? "recurring-detail" : p.value ? "quote-detail" : "invoice-detail"), S = T(null), C = T(null), re = T([]), E = T(null), ie = T(""), ae = () => ({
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
		}), O = wn(ae()), oe = T(!1), se = T(0);
		w(S, () => {
			se.value++;
		});
		let ce = T([h3()]), le = T([]), ue = T(""), de = T(""), k = T(!1), fe = T(!1), pe = T(!1), me = T(!1), ge = T(!1), A = T(""), M = T(null), _e = yh(), ve = T(!1), ye = null, xe = null, Se = T(!1), Ce = T([]), we = () => ({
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
		}), P = wn(we()), Te = [
			"reverse_charge",
			"intra_community",
			"export",
			"exempt_domestic"
		], Ee = j(() => (u.settings?.smallBusiness ?? !1) || Te.includes(P.specialTaxCase));
		w(() => P.specialTaxCase, (e) => {
			if (e === "exempt_domestic" && P.taxExemptionReason.trim() === "") {
				let e = (u.settings?.exemptDomesticReasonDefault ?? "").trim();
				e !== "" && (P.taxExemptionReason = e);
			}
		});
		let et = j(() => {
			let e = Number.parseInt(String(P.paymentTermDays), 10);
			if (Number.isNaN(e)) return "";
			let t = (e) => /* @__PURE__ */ new Date(`${e}T12:00:00`);
			if (S.value?.dueDate) return t(S.value.dueDate).toLocaleDateString();
			let n = S.value?.issueDate ? t(S.value.issueDate) : /* @__PURE__ */ new Date();
			return n.setDate(n.getDate() + e), n.toLocaleDateString();
		}), tt = j(() => _e.info?.canEdit === !0), nt = j(() => g.value && !Sh()), F = j(() => g.value ? !tt.value || nt.value || C.value?.status === "ended" : S.value !== null && S.value.status !== "draft"), it = j(() => !F.value && P.paymentMethod === "sepa_dd" && Ce.value.includes("PAYMENT_TERM_BELOW_PRENOTICE")), at = {
			draft: u_,
			committed: Sf,
			cancelled: h_
		}, ot = {
			pending: T_,
			confirmed: b_,
			unknown: r1,
			failed: h_,
			send_failed: c1,
			sending: r1
		}, st = (e) => at[e] ?? u_, L = (e) => ot[e] ?? r1, ct = j(() => g.value && C.value ? {
			active: y("rechnungswerk", "Aktiv"),
			paused: y("rechnungswerk", "Angehalten"),
			ended: y("rechnungswerk", "Beendet")
		}[C.value.status] : S.value ? p.value && S.value.quoteStatus ? y("rechnungswerk", E0[S.value.quoteStatus] ?? S.value.status) : y("rechnungswerk", w0[S.value.status]) : ""), lt = j(() => S.value ? y("rechnungswerk", T0[S.value.invoiceType]) : ""), ut = j(() => {
			let e = {
				pending: y("rechnungswerk", "DATEV: gesendet"),
				confirmed: y("rechnungswerk", "DATEV: bestätigt"),
				failed: y("rechnungswerk", "DATEV: abgelehnt"),
				unknown: y("rechnungswerk", "DATEV: Antwort prüfen"),
				send_failed: y("rechnungswerk", "DATEV: nicht gesendet"),
				sending: y("rechnungswerk", "DATEV: Versand unklar")
			}, t = S.value?.datevStatus;
			return t ? e[t] ?? "" : "";
		}), dt = T(Date.now()), ft = window.setInterval(() => {
			dt.value = Date.now();
		}, 3e4), pt = j(() => S.value ? Tx({
			status: S.value.status,
			invoiceType: S.value.invoiceType,
			datevStatus: S.value.datevStatus,
			datevStatusAt: S.value.datevStatusAt,
			hasUploadMail: !!(u.settings?.datevUploadMail ?? "").trim()
		}, dt.value) : !1), ht = j(() => S.value ? S.value.relatedNumber ? y("rechnungswerk", "{type} zu Rechnung {number}", {
			type: lt.value,
			number: S.value.relatedNumber
		}) : lt.value : ""), gt = j(() => {
			let e = u.settings;
			return !p.value && !g.value && !!e && !e.vatId?.trim() && !e.registerNumber?.trim();
		}), vt = j(() => {
			if (p.value) return y("rechnungswerk", "Das Angebot erhält seine endgültige Nummer und ist danach unveränderbar.");
			let e = y("rechnungswerk", "Die Rechnung erhält ihre endgültige Nummer und kann danach nur noch storniert werden."), t = u.settings;
			return t?.datevAutoSend && t.datevUploadMail ? e + " " + y("rechnungswerk", "Sie wird automatisch an DATEV übergeben.") : e;
		}), yt = j(() => {
			let e = (S.value?.greeting ?? d.defaultContent(v.value, "opening")).trim(), t = (S.value?.extraText ?? d.defaultContent(v.value, "closing")).trim(), n = p.value ? "anbei erhalten Sie unser Angebot als PDF." : "anbei erhalten Sie Ihre Rechnung als E-Rechnung (ZUGFeRD-PDF).";
			return [e === "" ? n : e, t].filter((e) => e !== "").join("\n\n");
		}), bt = j(() => g.value ? C.value?.name?.trim() || ie.value.trim() || y("rechnungswerk", "Neue Serie") : S.value ? S.value.number ?? y("rechnungswerk", "Entwurf") : p.value ? y("rechnungswerk", "Neues Angebot") : y("rechnungswerk", "Neue Rechnung")), St = j(() => {
			if (P.roundingAdjustmentCents === "") return 0;
			let e = Number(P.roundingAdjustmentCents), t = Math.round(e * 100);
			return Number.isSafeInteger(t) ? t : 0;
		}), Ct = j(() => Math.abs(St.value) > 99), wt = j(() => v3(ce.value.map((e) => ({
			taxRateBp: e.taxRateBp,
			lineTotalCents: _3(e.quantity, gv(e.priceInput))
		})), Ee.value, St.value)), Tt = j(() => wt.value.taxBreakdown.reduce((e, t) => e + t.taxCents, 0)), Et = 0;
		_r(async () => {
			let e = ++Et;
			try {
				if (await Promise.all([
					c.fetchAll(),
					u.fetch(),
					d.ensureLoaded()
				]), e !== Et) return;
				t.id ? await B(Number(t.id), e) : await an(e);
			} catch (e) {
				xr(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}), w(() => [r.name, t.id], async ([, e]) => {
			let t = ++Et;
			try {
				if (!e) en(), await an(t);
				else {
					let n = g.value ? C.value?.id : S.value?.id, r = S.value !== null && (S.value.invoiceType === "quote" !== p.value || g.value && S.value.invoiceType !== "recurring_template" || !g.value && S.value.invoiceType === "recurring_template");
					(n !== Number(e) || r) && (en(), await B(Number(e), t));
				}
			} catch (e) {
				xr(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function en() {
			S.value = null, C.value = null, re.value = [], E.value = null, ie.value = "", Object.assign(O, ae()), oe.value = !1, xe = null, ce.value = [h3()], le.value = [], ue.value = "", de.value = "", me.value = !1, ge.value = !1, A.value = "", M.value = null, ve.value = !1, Object.assign(P, we()), ye = null, Se.value = !1, Ce.value = [];
		}
		function tn(e) {
			P.customerId = e.customerId ?? null, P.recipientName = e.recipientName ?? "", P.recipientEmail = e.recipientEmail ?? "", P.recipientAddressAddition = e.recipientAddressAddition ?? "", P.recipientAddress = e.recipientAddress ?? "", P.recipientPostalCode = e.recipientPostalCode ?? "", P.recipientCity = e.recipientCity ?? "", P.recipientCountry = e.recipientCountry ?? "DE", P.recipientVatId = e.recipientVatId ?? "", P.supplierNumber = e.supplierNumber ?? "", P.recipientCustomerNumber = e.recipientCustomerNumber ?? "", P.recipientContactId = e.recipientContactId ?? "", P.recipientContactPerson = e.recipientContactPerson ?? "", P.recipientPhone = e.recipientPhone ?? "", P.sellerContactPerson = e.sellerContactPerson ?? "", P.sellerContactPhone = e.sellerContactPhone ?? "", P.sellerContactEmail = e.sellerContactEmail ?? "", P.performancePeriodStart = e.performancePeriodStart ?? e.performanceDate ?? "", P.performancePeriodEnd = e.performancePeriodEnd ?? "", P.referenceNumber = e.referenceNumber ?? "", P.orderNumber = e.orderNumber ?? "", P.buyerReference = e.buyerReference ?? "", P.contractNumber = e.contractNumber ?? "", P.projectReference = e.projectReference ?? "", ve.value = [
				P.referenceNumber,
				P.orderNumber,
				p.value ? "" : P.buyerReference,
				P.contractNumber,
				P.projectReference
			].some((e) => e.trim() !== ""), le.value = [...e.notes ?? []], P.specialTaxCase = e.specialTaxCase ?? "", P.taxExemptionReason = e.taxExemptionReason ?? "", P.greeting = e.greeting ?? "", P.extraText = e.extraText ?? "", P.paymentTermDays = e.paymentTermDays ?? "", P.paymentMethod = g.value && e.paymentMethod === "sepa_dd" ? "transfer" : e.paymentMethod ?? "transfer", P.mandateId = g.value ? null : e.mandateId ?? null, P.roundingAdjustmentCents = e.roundingAdjustmentCents ? (e.roundingAdjustmentCents / 100).toFixed(2) : "", P.discountTerms = e.discountTerms ?? "", P.validUntil = e.validUntil ?? "", P.offerFreeform = e.offerFreeform ?? !1, ce.value = e.items.length > 0 ? e.items.map(g3) : [h3()];
		}
		function nn(e = "") {
			Object.assign(O, ae(), {
				startDate: e,
				anchorDay: e ? Number(e.slice(-2)) : 1
			});
		}
		function rn() {
			if (F.value || !/^\d{4}-\d{2}-\d{2}$/.test(O.startDate)) return;
			let [e, t, n] = O.startDate.split("-").map(Number), r = new Date(Date.UTC(e, t, 0)).getUTCDate();
			n !== Math.min(O.anchorDay, r) && (O.anchorDay = Math.min(n, r));
		}
		async function an(e = Et) {
			let t = u.settings;
			g.value && nn(t?.today ?? ""), P.greeting = d.defaultContent(v.value, "opening"), P.extraText = d.defaultContent(v.value, "closing"), P.paymentTermDays = p.value ? "" : t?.defaultPaymentTermDays ?? "";
			let n = null;
			if (g.value && typeof r.query.fromInvoiceId == "string") {
				let t = Number(r.query.fromInvoiceId);
				if (Number.isInteger(t) && t > 0) {
					if (n = await a.get(t), e !== Et) return;
					E.value = t, tn(n);
				}
			}
			if (!n) {
				let n = {
					person: "",
					phone: "",
					email: ""
				};
				try {
					n = await x7();
				} catch {}
				if (e !== Et) return;
				P.sellerContactPerson = n.person || (t?.contactPerson ?? ""), P.sellerContactPhone = n.phone || (t?.contactPhone ?? ""), P.sellerContactEmail = n.email || (t?.contactEmail ?? "");
			}
			mn();
		}
		async function B(e, t = Et) {
			let n = null, r;
			if (g.value) {
				n = await s.get(e);
				let i = await s.preview(e);
				if (t !== Et) return;
				r = n.template, re.value = i.dates;
			} else r = await _.value.get(e);
			t === Et && (C.value = n, S.value = r, E.value = null, n ? (ie.value = n.name, Object.assign(O, w7(n))) : (ie.value = "", Object.assign(O, ae())), tn(r), mn());
		}
		function sn() {
			le.value.push("");
		}
		function cn(e) {
			P.customerId = e.id, P.recipientName = e.name, P.recipientContactId = "", P.recipientEmail = e.email ?? "", P.recipientAddressAddition = e.addressAddition ?? "", P.recipientAddress = e.address ?? "", P.recipientPostalCode = e.postalCode ?? "", P.recipientCity = e.city ?? "", P.recipientCountry = e.country ?? "DE", P.recipientVatId = e.vatId ?? "", P.supplierNumber = e.supplierNumber ?? "", P.recipientCustomerNumber = e.customerNumber ?? "", P.recipientContactPerson = e.contactPerson ?? "", P.recipientPhone = e.phone ?? "", e.defaultPaymentTermDays != null && (P.paymentTermDays = e.defaultPaymentTermDays);
		}
		function ln(e) {
			P.customerId = null, P.recipientName = e.name, P.recipientEmail = e.email, e.phone && (P.recipientPhone = e.phone), P.recipientAddressAddition = "", P.supplierNumber = "", P.recipientCustomerNumber = "", P.recipientAddress = e.address, P.recipientPostalCode = e.postalCode, P.recipientCity = e.city, e.country && (P.recipientCountry = e.country);
		}
		function un() {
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
				roundingAdjustmentCents: St.value,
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
		let dn = null;
		function fn() {
			if (!g.value || O.startDate === "") return !1;
			let e = u.settings?.today;
			return !e || O.startDate >= e ? !1 : C.value === null || xe === null || JSON.stringify(O) !== JSON.stringify(xe);
		}
		function pn() {
			return g.value ? C7(un(), ie.value, O, E.value, oe.value) : un();
		}
		function mn(e = JSON.stringify(pn())) {
			ye = e, xe = { ...O }, Se.value = !0;
		}
		function hn() {
			return !F.value && ye !== null && JSON.stringify(pn()) !== ye;
		}
		function gn(e) {
			return !hn() || (dn = e.fullPath, M.value = "leave", !1);
		}
		function _n(e) {
			M.value = null;
			let t = dn;
			dn = null, e && t !== null && (ye = null, i.push(t));
		}
		(function(e) {
			ls(xt(be, {}), "leaveGuards", e);
		})(gn), function(e) {
			ls(xt(be, {}), "updateGuards", e);
		}(gn);
		function vn(e) {
			hn() && e.preventDefault();
		}
		_r(() => window.addEventListener("beforeunload", vn)), _t(() => {
			window.removeEventListener("beforeunload", vn), window.clearInterval(ft);
		});
		async function W(e = !1) {
			if (nt.value) return null;
			if (g.value && !e && fn()) return oe.value = !1, M.value = "catchUp", null;
			ue.value = "", k.value = !0;
			try {
				if (g.value) {
					let e = C7(un(), ie.value, O, E.value, oe.value), t = C.value === null, n = t ? await s.create(e) : await s.update(C.value.id, e);
					return C.value = n, S.value = n.template, ie.value = n.name, Object.assign(O, w7(n)), re.value = n.preview?.dates ?? [], E.value = null, mn(JSON.stringify(C7(un(), n.name, O, null, oe.value))), t && i.replace({
						name: "recurring-detail",
						params: { id: String(n.id) }
					}), n;
				}
				let e = un(), t = !S.value, n = S.value ? await _.value.update(S.value.id, e) : await _.value.create(e);
				return S.value = n, Ce.value = n.warnings ?? [], mn(JSON.stringify(e)), t && i.replace({
					name: ne.value,
					params: { id: String(n.id) }
				}), n;
			} catch (e) {
				return xr(e, y("rechnungswerk", "Speichern fehlgeschlagen")), null;
			} finally {
				k.value = !1;
			}
		}
		async function bn() {
			let e = await W();
			e && (A.value = p.value ? C5(e.id) : p0(e.id), ge.value = !0);
		}
		function xn(e) {
			e || (ge.value = !1, A.value = "");
		}
		function K() {
			M.value = "finalize";
		}
		function Sn() {
			M.value = "delete";
		}
		function Cn() {
			M.value = "cancel";
		}
		function Tn() {
			M.value = "convert";
		}
		function En() {
			M.value = "revise";
		}
		function er() {
			M.value = null, oe.value = !1;
		}
		async function tr() {
			M.value = null, await W(!0);
		}
		let nr = j(() => p.value && S.value?.status === "committed" && !["converted", "superseded"].includes(S.value?.quoteStatus ?? "")), rr = j(() => p.value && S.value?.status === "committed" && [
			"open",
			"expired",
			"accepted"
		].includes(S.value?.quoteStatus ?? "")), ir = j(() => p.value && S.value?.status === "committed" && ["open", "expired"].includes(S.value?.quoteStatus ?? ""));
		function ar() {
			S.value && i.push({
				name: "einvoice-check",
				query: { invoice: String(S.value.id) }
			});
		}
		function or() {
			S.value && (p.value ? w5(S.value.id) : m0(S.value.id));
		}
		function sr() {
			Sh() && S.value && i.push({
				name: "recurring-new",
				query: { fromInvoiceId: String(S.value.id) }
			});
		}
		async function cr() {
			M.value = null;
			let e = await W();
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
					xr(e, y("rechnungswerk", "Festschreiben fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function lr() {
			if (S.value) {
				k.value = !0, ue.value = "";
				try {
					S.value = await o.accept(S.value.id), de.value = y("rechnungswerk", "Angebot als angenommen markiert.");
				} catch (e) {
					xr(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function ur() {
			if (S.value) {
				k.value = !0, ue.value = "";
				try {
					S.value = await o.reject(S.value.id), de.value = y("rechnungswerk", "Angebot als abgelehnt markiert.");
				} catch (e) {
					xr(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function dr() {
			if (M.value = null, S.value) {
				k.value = !0, ue.value = "";
				try {
					let e = await o.convert(S.value.id);
					i.push({
						name: "invoice-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					xr(e, y("rechnungswerk", "Übernahme fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function fr() {
			if (M.value = null, S.value) {
				k.value = !0, ue.value = "";
				try {
					let e = await o.revise(S.value.id);
					i.push({
						name: "quote-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					xr(e, y("rechnungswerk", "Revidieren fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function pr(e) {
			if (S.value) {
				fe.value = !0, ue.value = "";
				try {
					let t = p.value ? await T5(S.value.id, e) : await h0(S.value.id, e);
					se.value++, me.value = !1, de.value = Cx(p.value, e.to, t.attachments?.length ?? 0);
				} catch (e) {
					xr(e, y("rechnungswerk", "Versand fehlgeschlagen"));
				} finally {
					fe.value = !1;
				}
			}
		}
		async function mr() {
			if (M.value = null, g.value) {
				if (!C.value) {
					br();
					return;
				}
				k.value = !0;
				try {
					await s.remove(C.value.id), ye = null, br();
				} catch (e) {
					xr(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			} else if (!S.value) br();
			else {
				k.value = !0;
				try {
					await _.value.remove(S.value.id), ye = null, br();
				} catch (e) {
					xr(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		function hr() {
			M.value = "debitReturn";
		}
		async function gr(e) {
			if (M.value = null, S.value) {
				k.value = !0;
				try {
					let t = await Sx(S.value.id, S.value.number, e);
					await B(S.value.id), de.value = t;
				} catch (e) {
					xr(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function vr() {
			if (M.value = null, S.value) {
				k.value = !0;
				try {
					let e = await a.cancel(S.value.id), t = e.datevMailSent;
					await B(e.id), de.value = "", t === !0 ? de.value = y("rechnungswerk", "Storniert. Der Stornobeleg wurde automatisch an DATEV gesendet.") : t === null && (ue.value = y("rechnungswerk", "Storno erstellt, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich der Stornobeleg nachsenden."));
				} catch (e) {
					xr(e, y("rechnungswerk", "Stornieren fehlgeschlagen"));
				} finally {
					k.value = !1;
				}
			}
		}
		async function yr() {
			if (S.value) {
				pe.value = !0, ue.value = "", de.value = "";
				try {
					let e = await g0(S.value.id);
					await B(S.value.id), e.sent ? de.value = y("rechnungswerk", "Rechnung wurde an DATEV gesendet.") : ue.value = y("rechnungswerk", "Der DATEV-Versand ist fehlgeschlagen.");
				} catch (e) {
					xr(e, y("rechnungswerk", "DATEV-Versand fehlgeschlagen"));
				} finally {
					pe.value = !1;
				}
			}
		}
		function br() {
			i.push({ name: te.value });
		}
		function xr(e, t) {
			ue.value = e.message ?? t, console.error("[rechnungswerk] editor:", e);
		}
		return (e, t) => {
			let r = h("tooltip");
			return X(), H("div", e9, [
				n("div", t9, [R(U(on), null, {
					default: N(() => [R(U(mt), {
						name: g.value ? U(y)("rechnungswerk", "Serienrechnungen") : p.value ? U(y)("rechnungswerk", "Angebote") : U(y)("rechnungswerk", "Rechnungen"),
						to: { name: te.value }
					}, null, 8, ["name", "to"]), R(U(mt), { name: bt.value }, null, 8, ["name"])]),
					_: 1
				}), S.value ? (X(), H("span", n9, [
					n("span", r9, [(X(), z(f(st(S.value.status)), {
						size: 18,
						class: q(["rw-sicon", `rw-sicon--${S.value.status}`])
					}, null, 8, ["class"])), V(" " + G(ct.value), 1)]),
					!p.value && S.value.invoiceType !== "invoice" ? Z((X(), H("span", i9, [V(G(lt.value), 1)])), [[r, ht.value]]) : J("", !0),
					p.value && S.value.relatedQuoteNumber ? (X(), H("span", a9, G(U(y)("rechnungswerk", "Revision von {number}", { number: S.value.relatedQuoteNumber })), 1)) : J("", !0),
					S.value.datevStatus && ut.value ? (X(), H("span", {
						key: 2,
						class: "rw-status-tag",
						title: U(y)("rechnungswerk", "DATEV-Übergabe")
					}, [(X(), z(f(L(S.value.datevStatus)), {
						size: 18,
						class: q(["rw-sicon", `rw-sicon--datev-${S.value.datevStatus}`])
					}, null, 8, ["class"])), V(" " + G(ut.value), 1)], 8, o9)) : J("", !0)
				])) : J("", !0)]),
				ue.value ? (X(), z(U($), {
					key: 0,
					type: "error",
					text: ue.value
				}, null, 8, ["text"])) : J("", !0),
				de.value ? (X(), z(U($), {
					key: 1,
					type: "success",
					text: de.value
				}, null, 8, ["text"])) : J("", !0),
				F.value && !nt.value ? (X(), z(U($), {
					key: 2,
					type: "info",
					text: g.value ? C.value?.status === "ended" ? U(y)("rechnungswerk", "Diese Serie ist beendet und kann nicht mehr geändert werden.") : U(y)("rechnungswerk", "Du hast keine Berechtigung, diese Serie zu ändern.") : p.value ? U(y)("rechnungswerk", "Dieses Angebot ist festgeschrieben und kann nicht mehr geändert werden.") : U(y)("rechnungswerk", "Diese Rechnung ist festgeschrieben und kann nicht mehr geändert werden.")
				}, null, 8, ["text"])) : J("", !0),
				nt.value ? (X(), z(U($), {
					key: 3,
					type: "info",
					text: U(y)("rechnungswerk", "Serienrechnungen sind Teil von WerkPlus. Der geplante Lauf ist pausiert.")
				}, {
					actions: N(() => [R(px)]),
					_: 1
				}, 8, ["text"])) : J("", !0),
				!p.value && S.value?.documentBackfilled ? (X(), z(U($), {
					key: 4,
					type: "info",
					text: U(y)("rechnungswerk", "Dieser Beleg wurde nicht beim Festschreiben abgelegt, sondern später aus dem Datensatz erzeugt. Beträge, Positionen und Steuerausweis stimmen; Firmendaten und Layout entsprechen dem heutigen Stand, nicht dem von damals.")
				}, null, 8, ["text"])) : J("", !0),
				g.value ? (X(), H("section", rS, [
					n("h3", null, G(U(y)("rechnungswerk", "Zeitplan")), 1),
					n("div", iS, [n("label", aS, [n("span", null, G(U(y)("rechnungswerk", "Name der Serie")), 1), Z(n("input", {
						"onUpdate:modelValue": t[8] ||= (e) => ie.value = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						"data-test": "recurring-name",
						readonly: F.value
					}, null, 8, oS), [[D, ie.value]])])]),
					n("div", sS, [
						n("label", cS, [n("span", null, G(U(y)("rechnungswerk", "Intervall")), 1), Z(n("select", {
							"onUpdate:modelValue": t[9] ||= (e) => O.intervalMonths = e,
							class: "rw-input",
							"data-test": "recurring-interval",
							disabled: F.value
						}, [
							n("option", uS, G(U(y)("rechnungswerk", "monatlich")), 1),
							n("option", dS, G(U(y)("rechnungswerk", "vierteljährlich")), 1),
							n("option", fS, G(U(y)("rechnungswerk", "halbjährlich")), 1),
							n("option", pS, G(U(y)("rechnungswerk", "jährlich")), 1)
						], 8, lS), [[
							x,
							O.intervalMonths,
							void 0,
							{ number: !0 }
						]])]),
						n("label", mS, [n("span", null, G(U(y)("rechnungswerk", "Termin am Tag des Monats")), 1), Z(n("input", {
							"onUpdate:modelValue": t[10] ||= (e) => O.anchorDay = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "31",
							step: "1",
							"data-test": "recurring-anchor",
							readonly: F.value
						}, null, 8, hS), [[
							D,
							O.anchorDay,
							void 0,
							{ number: !0 }
						]])]),
						n("label", gS, [n("span", null, G(U(y)("rechnungswerk", "Erster Termin")), 1), Z(n("input", {
							"onUpdate:modelValue": t[11] ||= (e) => O.startDate = e,
							class: "rw-input",
							type: "date",
							"data-test": "recurring-start",
							readonly: F.value,
							onChange: rn
						}, null, 40, _S), [[D, O.startDate]])])
					]),
					n("div", vS, [n("label", yS, [n("span", null, G(U(y)("rechnungswerk", "Abrechnung")), 1), Z(n("select", {
						"onUpdate:modelValue": t[12] ||= (e) => O.billingMode = e,
						class: "rw-input",
						disabled: F.value
					}, [n("option", xS, G(U(y)("rechnungswerk", "im Voraus")), 1), n("option", SS, G(U(y)("rechnungswerk", "im Nachhinein")), 1)], 8, bS), [[x, O.billingMode]])]), n("label", CS, [n("span", null, G(U(y)("rechnungswerk", "Ende der Serie")), 1), Z(n("select", {
						"onUpdate:modelValue": t[13] ||= (e) => O.endType = e,
						class: "rw-input",
						"data-test": "recurring-end-type",
						disabled: F.value
					}, [
						n("option", TS, G(U(y)("rechnungswerk", "nicht beendet")), 1),
						n("option", ES, G(U(y)("rechnungswerk", "nach Anzahl")), 1),
						n("option", eC, G(U(y)("rechnungswerk", "zu einem Datum")), 1)
					], 8, wS), [[x, O.endType]])])]),
					O.endType === "count" ? (X(), H("div", tC, [n("label", nC, [n("span", null, G(U(y)("rechnungswerk", "Anzahl der Rechnungen")), 1), Z(n("input", {
						"onUpdate:modelValue": t[14] ||= (e) => O.endCount = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1",
						readonly: F.value
					}, null, 8, rC), [[
						D,
						O.endCount,
						void 0,
						{ number: !0 }
					]])])])) : J("", !0),
					O.endType === "date" ? (X(), H("div", iC, [n("label", aC, [n("span", null, G(U(y)("rechnungswerk", "Enddatum")), 1), Z(n("input", {
						"onUpdate:modelValue": t[15] ||= (e) => O.endDate = e,
						class: "rw-input",
						type: "date",
						readonly: F.value
					}, null, 8, oC), [[D, O.endDate]])])])) : J("", !0),
					R(U($), {
						type: "info",
						text: U(y)("rechnungswerk", "In dieser Phase werden nur Rechnungsentwürfe vorbereitet. Automatisches Festschreiben und Versenden folgen in einer späteren Phase.")
					}, null, 8, ["text"]),
					re.value.length > 0 ? (X(), H("div", sC, [n("span", null, G(U(y)("rechnungswerk", "Nächste drei Termine")) + ":", 1), n("ol", null, [(X(!0), H(I, null, l(re.value, (e) => (X(), H("li", { key: e }, G(U(T7)(e)), 1))), 128))])])) : (X(), H("p", cC, G(U(y)("rechnungswerk", "Die nächsten drei Termine werden nach dem Speichern gezeigt.")), 1))
				])) : (X(), H("section", s9, [
					n("h3", null, G(p.value ? U(y)("rechnungswerk", "Angebotsdaten") : U(y)("rechnungswerk", "Rechnungsdaten")), 1),
					n("div", c9, [
						n("label", l9, [n("span", null, G(p.value ? U(y)("rechnungswerk", "Angebotsnummer") : U(y)("rechnungswerk", "Rechnungsnummer")), 1), n("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: S.value?.number ?? U(y)("rechnungswerk", "(wird vergeben)")
						}, null, 8, u9)]),
						n("label", d9, [n("span", null, G(p.value ? U(y)("rechnungswerk", "Geplanter Leistungszeitraum (optional)") : U(y)("rechnungswerk", "Leistungsdatum /-zeitraum")), 1), Z(n("input", {
							"onUpdate:modelValue": t[0] ||= (e) => P.performancePeriodStart = e,
							class: "rw-input",
							type: "date",
							readonly: F.value
						}, null, 8, f9), [[D, P.performancePeriodStart]])]),
						n("label", p9, [n("span", null, G(U(y)("rechnungswerk", "bis (optional)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[1] ||= (e) => P.performancePeriodEnd = e,
							class: "rw-input",
							type: "date",
							readonly: F.value
						}, null, 8, m9), [[D, P.performancePeriodEnd]])])
					]),
					n("p", h9, G(p.value ? U(y)("rechnungswerk", "Optional: geplanter Termin oder Zeitraum der Leistung. Nur das erste Feld → Datum, beide Felder → Zeitraum. Für ein Angebot nicht verpflichtend.") : U(y)("rechnungswerk", "Pflichtangabe nach § 14 UStG: Nur das erste Feld ausfüllen → Leistungsdatum. Beide Felder → Leistungszeitraum.")), 1),
					n("details", {
						class: "more",
						open: ve.value,
						onToggle: t[7] ||= (e) => ve.value = e.target.open
					}, [
						n("summary", null, G(p.value ? U(y)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt)") : U(y)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt, Leitweg-ID)")), 1),
						n("div", _9, [
							n("label", v9, [n("span", null, G(U(y)("rechnungswerk", "Referenznummer")), 1), Z(n("input", {
								"onUpdate:modelValue": t[2] ||= (e) => P.referenceNumber = e,
								class: "rw-input",
								type: "text",
								readonly: F.value
							}, null, 8, y9), [[D, P.referenceNumber]])]),
							n("label", b9, [n("span", null, G(U(y)("rechnungswerk", "Bestellnummer")), 1), Z(n("input", {
								"onUpdate:modelValue": t[3] ||= (e) => P.orderNumber = e,
								class: "rw-input",
								type: "text",
								readonly: F.value
							}, null, 8, x9), [[D, P.orderNumber]])]),
							p.value ? (X(), H("span", w9)) : (X(), H("label", S9, [n("span", null, G(U(y)("rechnungswerk", "Käuferreferenz / Leitweg-ID (BT-10)")), 1), Z(n("input", {
								"onUpdate:modelValue": t[4] ||= (e) => P.buyerReference = e,
								class: "rw-input",
								type: "text",
								readonly: F.value,
								placeholder: U(y)("rechnungswerk", "nur für öffentliche Auftraggeber")
							}, null, 8, C9), [[D, P.buyerReference]])]))
						]),
						n("div", T9, [
							n("label", E9, [n("span", null, G(U(y)("rechnungswerk", "Vertragsnummer (BT-12)")), 1), Z(n("input", {
								"onUpdate:modelValue": t[5] ||= (e) => P.contractNumber = e,
								class: "rw-input",
								type: "text",
								readonly: F.value
							}, null, 8, eS), [[D, P.contractNumber]])]),
							n("label", tS, [n("span", null, G(U(y)("rechnungswerk", "Objekt-/Projektkennung (BT-18)")), 1), Z(n("input", {
								"onUpdate:modelValue": t[6] ||= (e) => P.projectReference = e,
								class: "rw-input",
								type: "text",
								readonly: F.value
							}, null, 8, nS), [[D, P.projectReference]])]),
							t[58] ||= n("span", {
								class: "rw-field",
								"aria-hidden": "true"
							}, null, -1)
						])
					], 40, g9)
				])),
				n("section", lC, [
					n("h3", null, G(U(y)("rechnungswerk", "Empfänger")), 1),
					F.value ? J("", !0) : (X(), H("div", uC, [n("label", dC, [
						n("span", null, G(U(y)("rechnungswerk", "Kunde übernehmen")), 1),
						R(o3, { onSelect: cn }),
						n("span", fC, G(U(y)("rechnungswerk", "Kunde auswählen, um die Empfängerdaten automatisch zu übernehmen.")), 1)
					])])),
					n("div", pC, [n("label", mC, [n("span", null, G(U(y)("rechnungswerk", "Name")), 1), F.value ? (X(), H("input", {
						key: 1,
						class: "rw-input",
						type: "text",
						readonly: "",
						value: P.recipientName
					}, null, 8, hC)) : (X(), z(g4, {
						key: 0,
						modelValue: P.recipientName,
						"onUpdate:modelValue": t[16] ||= (e) => P.recipientName = e,
						onSelect: ln
					}, null, 8, ["modelValue"]))]), n("label", gC, [n("span", null, G(U(y)("rechnungswerk", "E-Mail")), 1), Z(n("input", {
						"onUpdate:modelValue": t[17] ||= (e) => P.recipientEmail = e,
						class: "rw-input",
						type: "email",
						readonly: F.value
					}, null, 8, _C), [[D, P.recipientEmail]])])]),
					n("div", vC, [n("label", yC, [
						n("span", null, G(U(y)("rechnungswerk", "Adresszusatz")), 1),
						Z(n("input", {
							"onUpdate:modelValue": t[18] ||= (e) => P.recipientAddressAddition = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, bC), [[D, P.recipientAddressAddition]]),
						n("span", xC, G(U(y)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					])]),
					n("div", SC, [
						n("label", CC, [n("span", null, G(U(y)("rechnungswerk", "Straße")), 1), Z(n("input", {
							"onUpdate:modelValue": t[19] ||= (e) => P.recipientAddress = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, wC), [[D, P.recipientAddress]])]),
						n("label", TC, [n("span", null, G(U(y)("rechnungswerk", "PLZ")), 1), Z(n("input", {
							"onUpdate:modelValue": t[20] ||= (e) => P.recipientPostalCode = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, EC), [[D, P.recipientPostalCode]])]),
						n("label", ew, [n("span", null, G(U(y)("rechnungswerk", "Ort")), 1), Z(n("input", {
							"onUpdate:modelValue": t[21] ||= (e) => P.recipientCity = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, tw), [[D, P.recipientCity]])]),
						n("label", nw, [n("span", null, G(U(y)("rechnungswerk", "Land")), 1), R(S4, {
							modelValue: P.recipientCountry,
							"onUpdate:modelValue": t[22] ||= (e) => P.recipientCountry = e,
							disabled: F.value
						}, null, 8, ["modelValue", "disabled"])])
					]),
					n("div", rw, [
						n("label", iw, [n("span", null, G(U(y)("rechnungswerk", "USt-IdNr. (optional)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[23] ||= (e) => P.recipientVatId = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, aw), [[D, P.recipientVatId]])]),
						n("label", ow, [n("span", null, G(U(y)("rechnungswerk", "Ansprechpartner (optional)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[24] ||= (e) => P.recipientContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, sw), [[D, P.recipientContactPerson]])]),
						n("label", cw, [n("span", null, G(U(y)("rechnungswerk", "Telefon (optional)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[25] ||= (e) => P.recipientPhone = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, lw), [[D, P.recipientPhone]])])
					]),
					n("div", uw, [n("label", dw, [n("span", null, G(U(y)("rechnungswerk", "Kundennummer (optional)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[26] ||= (e) => P.recipientCustomerNumber = e,
						class: "rw-input",
						type: "text",
						readonly: F.value
					}, null, 8, fw), [[D, P.recipientCustomerNumber]])]), n("label", pw, [n("span", null, G(U(y)("rechnungswerk", "Lieferantennummer (optional)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[27] ||= (e) => P.supplierNumber = e,
						class: "rw-input",
						type: "text",
						readonly: F.value
					}, null, 8, mw), [[D, P.supplierNumber]])])])
				]),
				n("section", hw, [
					n("h3", null, G(p.value ? U(y)("rechnungswerk", "Ansprechpartner (für dieses Angebot)") : U(y)("rechnungswerk", "Ansprechpartner (für diese Rechnung)")), 1),
					n("div", gw, [
						n("label", _w, [n("span", null, G(U(y)("rechnungswerk", "Name")), 1), Z(n("input", {
							"onUpdate:modelValue": t[28] ||= (e) => P.sellerContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, vw), [[D, P.sellerContactPerson]])]),
						n("label", yw, [n("span", null, G(U(y)("rechnungswerk", "Telefon")), 1), Z(n("input", {
							"onUpdate:modelValue": t[29] ||= (e) => P.sellerContactPhone = e,
							class: "rw-input",
							type: "text",
							readonly: F.value
						}, null, 8, bw), [[D, P.sellerContactPhone]])]),
						n("label", xw, [n("span", null, G(U(y)("rechnungswerk", "E-Mail")), 1), Z(n("input", {
							"onUpdate:modelValue": t[30] ||= (e) => P.sellerContactEmail = e,
							class: "rw-input",
							type: "email",
							readonly: F.value
						}, null, 8, Sw), [[D, P.sellerContactEmail]])])
					]),
					n("p", Cw, G(p.value ? U(y)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für dieses Angebot änderbar; leer lassen → Firmenkontakt.") : U(y)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für diese Rechnung änderbar; leer lassen → Firmenkontakt.")), 1)
				]),
				n("section", ww, [n("div", Tw, [n("h3", null, G(U(y)("rechnungswerk", "Anrede & Einleitung")), 1), !F.value && ee.value.length > 0 ? (X(), z(U(m), {
					key: 0,
					forceMenu: "",
					menuName: U(y)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: N(() => [R(pd, { size: 18 })]),
					default: N(() => [(X(!0), H(I, null, l(ee.value, (e) => (X(), z(U(he), {
						key: e.id,
						onClick: (t) => function(e) {
							P.greeting = e.content ?? "";
						}(e)
					}, {
						default: N(() => [V(G(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : J("", !0)]), n("label", Ew, [n("span", null, G(U(y)("rechnungswerk", "Anrede & Einleitung")), 1), Z(n("textarea", {
					"onUpdate:modelValue": t[31] ||= (e) => P.greeting = e,
					class: "rw-input",
					rows: "3",
					readonly: F.value,
					placeholder: U(y)("rechnungswerk", "Anrede und Einleitung – Vorgabe aus den Textbausteinen")
				}, null, 8, eT), [[D, P.greeting]])])]),
				n("section", tT, [n("h3", null, G(U(y)("rechnungswerk", "Positionen")), 1), R(x6, {
					items: ce.value,
					"onUpdate:items": t[32] ||= (e) => ce.value = e,
					products: U(c).products,
					readonly: F.value,
					smallBusiness: U(u).settings?.smallBusiness ?? !1,
					specialTaxCase: P.specialTaxCase,
					defaultTaxRateBp: U(u).settings?.defaultTaxRateBp ?? 1900
				}, null, 8, [
					"items",
					"products",
					"readonly",
					"smallBusiness",
					"specialTaxCase",
					"defaultTaxRateBp"
				])]),
				n("section", nT, [n("h3", null, G(U(y)("rechnungswerk", "Steuer & Summen")), 1), n("div", rT, [n("div", iT, [
					n("div", aT, [n("label", oT, [n("span", null, G(U(y)("rechnungswerk", "Steuerfall")), 1), Z(n("select", {
						"onUpdate:modelValue": t[33] ||= (e) => P.specialTaxCase = e,
						class: "rw-input",
						disabled: F.value
					}, [
						n("option", cT, G(U(y)("rechnungswerk", "Regelbesteuerung")), 1),
						n("option", lT, G(U(y)("rechnungswerk", "Reverse Charge (§ 13b – Steuerschuldnerschaft des Leistungsempfängers)")), 1),
						n("option", uT, G(U(y)("rechnungswerk", "Innergemeinschaftliche Lieferung (steuerfrei)")), 1),
						n("option", dT, G(U(y)("rechnungswerk", "Ausfuhrlieferung Drittland (steuerfrei)")), 1),
						n("option", fT, G(U(y)("rechnungswerk", "Steuerfrei im Inland (z. B. § 4 UStG)")), 1)
					], 8, sT), [[x, P.specialTaxCase]])])]),
					P.specialTaxCase === "exempt_domestic" ? (X(), H("div", pT, [n("label", mT, [n("span", null, G(U(y)("rechnungswerk", "Befreiungsgrund")), 1), Z(n("input", {
						"onUpdate:modelValue": t[34] ||= (e) => P.taxExemptionReason = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						disabled: F.value
					}, null, 8, hT), [[D, P.taxExemptionReason]])])])) : J("", !0),
					P.specialTaxCase === "" ? J("", !0) : (X(), z(U($), {
						key: 1,
						type: "info",
						text: U(y)("rechnungswerk", "Für diesen Steuerfall wird keine Umsatzsteuer berechnet (0 %). Ein entsprechender Hinweis erscheint auf der Rechnung.")
					}, null, 8, ["text"])),
					n("div", gT, [n("label", _T, [n("span", null, G(U(y)("rechnungswerk", "Rundungsausgleich")), 1), Z(n("input", {
						"onUpdate:modelValue": t[35] ||= (e) => P.roundingAdjustmentCents = e,
						class: "rw-input",
						type: "number",
						step: "0.01",
						readonly: F.value,
						placeholder: U(y)("rechnungswerk", "z. B. 0,01 für einen festen Endbetrag")
					}, null, 8, vT), [[D, P.roundingAdjustmentCents]])])]),
					Ct.value ? (X(), z(U($), {
						key: 2,
						type: "error",
						text: U(y)("rechnungswerk", "Der Rundungsausgleich muss zwischen -0,99 € und 0,99 € liegen.")
					}, null, 8, ["text"])) : J("", !0)
				]), n("div", yT, [n("div", bT, [
					n("div", xT, [n("span", null, G(U(y)("rechnungswerk", "Zwischensumme (netto)")), 1), n("strong", null, G(U(vv)(wt.value.subtotalCents)), 1)]),
					(X(!0), H(I, null, l(wt.value.taxBreakdown, (e) => (X(), H("div", {
						key: e.rateBp,
						class: "rw-kpi-row rw-kpi-row--muted"
					}, [n("span", null, G(U(y)("rechnungswerk", "USt {rate}", { rate: U(yv)(e.rateBp) })) + " (" + G(U(vv)(e.netCents)) + ")", 1), n("span", null, G(U(vv)(e.taxCents)), 1)]))), 128)),
					wt.value.roundingAdjustmentCents === 0 ? J("", !0) : (X(), H("div", ST, [n("span", null, G(U(y)("rechnungswerk", "Gesamtbetrag")), 1), n("strong", null, G(U(vv)(wt.value.subtotalCents + Tt.value)), 1)])),
					wt.value.roundingAdjustmentCents === 0 ? J("", !0) : (X(), H("div", CT, [n("span", null, G(U(y)("rechnungswerk", "Rundungsausgleich")), 1), n("span", null, G(U(vv)(wt.value.roundingAdjustmentCents)), 1)])),
					n("div", wT, [n("span", null, G(wt.value.roundingAdjustmentCents === 0 ? U(y)("rechnungswerk", "Gesamt (brutto)") : U(y)("rechnungswerk", "Zahlbetrag")), 1), n("strong", null, G(U(vv)(wt.value.totalCents)), 1)])
				])])])]),
				p.value ? (X(), H("section", oE, [
					n("h3", null, G(U(y)("rechnungswerk", "Gültigkeit")), 1),
					n("div", sE, [n("label", cE, [n("span", null, G(U(y)("rechnungswerk", "Gültig bis")), 1), Z(n("input", {
						"onUpdate:modelValue": t[42] ||= (e) => P.validUntil = e,
						class: "rw-input",
						type: "date",
						readonly: F.value
					}, null, 8, lE), [[D, P.validUntil]])]), n("label", uE, [n("span", dE, [Z(n("input", {
						"onUpdate:modelValue": t[43] ||= (e) => P.offerFreeform = e,
						type: "checkbox",
						disabled: F.value
					}, null, 8, fE), [[rt, P.offerFreeform]]), V(" " + G(U(y)("rechnungswerk", "Freibleibendes Angebot (unverbindlich)")), 1)])])]),
					n("p", pE, G(U(y)("rechnungswerk", "„Gültig bis“ setzt eine klare Annahmefrist (§ 148 BGB). „Freibleibend“ (§ 145 BGB) kennzeichnet das Angebot als unverbindlich – ein entsprechender Hinweis erscheint auf dem PDF.")), 1)
				])) : (X(), H("section", TT, [
					n("h3", null, G(U(y)("rechnungswerk", "Zahlungsbedingungen")), 1),
					Se.value ? (X(), z(lx, {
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
						prenoticeDays: U(u).settings?.sepaPrenoticeDays ?? 14,
						readonly: F.value,
						directDebit: S.value?.directDebit ?? null,
						canRecordReturn: U(_e).info?.canEdit === !0,
						disableDirectDebit: g.value,
						onRecordReturn: hr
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
					])) : J("", !0),
					n("div", ET, [
						n("label", eE, [n("span", null, G(U(y)("rechnungswerk", "Zahlungsziel (Tage)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[40] ||= (e) => P.paymentTermDays = e,
							class: "rw-input",
							type: "number",
							min: "0",
							step: "1",
							readonly: F.value
						}, null, 8, tE), [[D, P.paymentTermDays]])]),
						n("label", nE, [n("span", null, G(U(y)("rechnungswerk", "Fällig am")), 1), n("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: et.value || "—"
						}, null, 8, rE)]),
						P.paymentMethod === "sepa_dd" ? J("", !0) : (X(), H("label", iE, [n("span", null, G(U(y)("rechnungswerk", "Skonto")), 1), Z(n("input", {
							"onUpdate:modelValue": t[41] ||= (e) => P.discountTerms = e,
							class: "rw-input",
							type: "text",
							readonly: F.value,
							placeholder: U(y)("rechnungswerk", "z. B. 2 % bei Zahlung bis\xA0…")
						}, null, 8, aE), [[D, P.discountTerms]])]))
					]),
					it.value ? (X(), z(U($), {
						key: 1,
						type: "warning",
						text: U(y)("rechnungswerk", "Das Zahlungsziel ist kürzer als die Vorabankündigungsfrist von {days} Tagen. So lässt sich die Lastschrift-Rechnung nicht festschreiben.", { days: U(u).settings?.sepaPrenoticeDays ?? 14 })
					}, null, 8, ["text"])) : J("", !0)
				])),
				n("section", mE, [n("div", hE, [n("h3", null, G(U(y)("rechnungswerk", "Schlusstext")), 1), !F.value && b.value.length > 0 ? (X(), z(U(m), {
					key: 0,
					forceMenu: "",
					menuName: U(y)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: N(() => [R(pd, { size: 18 })]),
					default: N(() => [(X(!0), H(I, null, l(b.value, (e) => (X(), z(U(he), {
						key: e.id,
						onClick: (t) => function(e) {
							P.extraText = e.content ?? "";
						}(e)
					}, {
						default: N(() => [V(G(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : J("", !0)]), n("label", gE, [n("span", null, G(U(y)("rechnungswerk", "Schlusstext / Anmerkungen")), 1), Z(n("textarea", {
					"onUpdate:modelValue": t[44] ||= (e) => P.extraText = e,
					class: "rw-input",
					rows: "3",
					readonly: F.value,
					placeholder: U(y)("rechnungswerk", "Schlusstext – Vorgabe aus den Textbausteinen")
				}, null, 8, _E), [[D, P.extraText]])])]),
				!F.value || le.value.length > 0 ? (X(), H("section", vE, [
					n("h3", null, G(p.value ? U(y)("rechnungswerk", "Notizen / Hinweise auf dem Angebot") : U(y)("rechnungswerk", "Notizen / Hinweise auf der Rechnung")), 1),
					(X(!0), H(I, null, l(le.value, (e, t) => (X(), H("div", {
						key: t,
						class: "rw-note-row"
					}, [Z(n("input", {
						"onUpdate:modelValue": (e) => le.value[t] = e,
						class: "rw-input",
						type: "text",
						readonly: F.value,
						"aria-label": U(y)("rechnungswerk", "Notiz {index}", { index: t + 1 })
					}, null, 8, yE), [[D, le.value[t]]]), F.value ? J("", !0) : (X(), z(U(Y), {
						key: 0,
						variant: "tertiary",
						"aria-label": U(y)("rechnungswerk", "Notiz entfernen"),
						onClick: (e) => function(e) {
							le.value.splice(e, 1);
						}(t)
					}, {
						icon: N(() => [R(u2, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"]))]))), 128)),
					F.value ? J("", !0) : (X(), z(U(Y), {
						key: 0,
						variant: "tertiary",
						onClick: sn
					}, {
						icon: N(() => [R(Sg, { size: 20 })]),
						default: N(() => [V(" " + G(U(y)("rechnungswerk", "Notiz hinzufügen")), 1)]),
						_: 1
					})),
					n("p", bE, G(p.value ? U(y)("rechnungswerk", "Erscheint als Freitext auf dem Angebot – kein strukturiertes Datenfeld.") : U(y)("rechnungswerk", "Erscheint als Freitext auf der Rechnung und in der E-Rechnung (Notiz, BT-22) – kein strukturiertes Datenfeld.")), 1)
				])) : J("", !0),
				g.value ? J("", !0) : (X(), H("section", xE, [n("h3", null, G(U(y)("rechnungswerk", "Anhänge für den Kundenversand")), 1), S.value ? (X(), z(o8, {
					key: 0,
					kind: p.value ? "quote" : "invoice",
					documentId: S.value.id
				}, null, 8, ["kind", "documentId"])) : (X(), H("p", SE, G(U(y)("rechnungswerk", "Anhänge lassen sich nach dem ersten Speichern hinzufügen.")), 1))])),
				S.value && (!g.value || C.value) ? (X(), H("section", CE, [n("h3", null, G(U(y)("rechnungswerk", "Verlauf")), 1), R(d5, {
					documentId: g.value && C.value ? C.value.id : S.value.id,
					documentType: g.value ? "recurring" : S.value.invoiceType,
					refreshKey: se.value
				}, null, 8, [
					"documentId",
					"documentType",
					"refreshKey"
				])])) : J("", !0),
				n("div", wE, [g.value ? (X(), H(I, { key: 0 }, [F.value ? J("", !0) : (X(), z(U(Y), {
					key: 0,
					disabled: k.value,
					onClick: t[45] ||= (e) => W()
				}, {
					default: N(() => [V(G(U(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])), C.value && tt.value ? (X(), z(U(Y), {
					key: 1,
					variant: "error",
					disabled: k.value,
					onClick: Sn
				}, {
					default: N(() => [V(G(U(y)("rechnungswerk", "Löschen")), 1)]),
					_: 1
				}, 8, ["disabled"])) : J("", !0)], 64)) : F.value ? S.value ? (X(), H(I, { key: 2 }, [
					tt.value && U(Sh)() && !p.value && S.value.invoiceType === "invoice" && S.value.status === "committed" ? (X(), z(U(Y), {
						key: 0,
						onClick: sr
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Als Serie anlegen")), 1)]),
						_: 1
					})) : J("", !0),
					R(U(Y), { onClick: or }, {
						icon: N(() => [R(e_, { size: 20 })]),
						default: N(() => [V(" " + G(U(y)("rechnungswerk", "PDF herunterladen")), 1)]),
						_: 1
					}),
					R(U(Y), {
						variant: p.value ? "secondary" : "primary",
						disabled: fe.value,
						onClick: t[47] ||= (e) => me.value = !0
					}, {
						icon: N(() => [R(h2, { size: 20 })]),
						default: N(() => [V(" " + G(U(y)("rechnungswerk", "An Kunde senden")), 1)]),
						_: 1
					}, 8, ["variant", "disabled"]),
					p.value ? J("", !0) : (X(), z(U(Y), {
						key: 1,
						onClick: ar
					}, {
						icon: N(() => [R(tf, { size: 20 })]),
						default: N(() => [V(" " + G(U(y)("rechnungswerk", "E-Rechnung prüfen")), 1)]),
						_: 1
					})),
					pt.value ? (X(), z(U(Y), {
						key: 2,
						disabled: pe.value,
						onClick: yr
					}, {
						icon: N(() => [R(b2, { size: 20 })]),
						default: N(() => [V(" " + G(U(y)("rechnungswerk", "An DATEV senden")), 1)]),
						_: 1
					}, 8, ["disabled"])) : J("", !0),
					S.value.invoiceType === "invoice" && S.value.status === "committed" ? (X(), z(U(Y), {
						key: 3,
						variant: "error",
						disabled: k.value,
						onClick: Cn
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Stornieren")), 1)]),
						_: 1
					}, 8, ["disabled"])) : J("", !0),
					p.value ? (X(), H(I, { key: 4 }, [
						ir.value ? (X(), z(U(Y), {
							key: 0,
							disabled: k.value,
							onClick: lr
						}, {
							icon: N(() => [R(C1, { size: 20 })]),
							default: N(() => [V(" " + G(U(y)("rechnungswerk", "Annehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : J("", !0),
						ir.value ? (X(), z(U(Y), {
							key: 1,
							disabled: k.value,
							onClick: ur
						}, {
							icon: N(() => [R(t0, { size: 20 })]),
							default: N(() => [V(" " + G(U(y)("rechnungswerk", "Ablehnen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : J("", !0),
						nr.value ? (X(), z(U(Y), {
							key: 2,
							disabled: k.value,
							onClick: En
						}, {
							icon: N(() => [R(c4, { size: 20 })]),
							default: N(() => [V(" " + G(U(y)("rechnungswerk", "Revidieren")), 1)]),
							_: 1
						}, 8, ["disabled"])) : J("", !0),
						rr.value ? (X(), z(U(Y), {
							key: 3,
							variant: "primary",
							disabled: k.value,
							onClick: Tn
						}, {
							icon: N(() => [R(r4, { size: 20 })]),
							default: N(() => [V(" " + G(U(y)("rechnungswerk", "In Rechnung übernehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : J("", !0)
					], 64)) : J("", !0)
				], 64)) : J("", !0) : (X(), H(I, { key: 1 }, [
					R(U(Y), {
						disabled: k.value,
						onClick: t[46] ||= (e) => W()
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Speichern")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					R(U(Y), {
						disabled: k.value,
						onClick: bn
					}, {
						icon: N(() => [R(T2, { size: 20 })]),
						default: N(() => [V(" " + G(U(y)("rechnungswerk", "Vorschau")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					R(U(Y), {
						variant: "primary",
						disabled: k.value,
						onClick: K
					}, {
						icon: N(() => [R(Sf, { size: 20 })]),
						default: N(() => [V(" " + G(U(y)("rechnungswerk", "Festschreiben")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					S.value ? (X(), z(U(Y), {
						key: 0,
						variant: "error",
						disabled: k.value,
						onClick: Sn
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : J("", !0)
				], 64))]),
				R(w6, {
					open: M.value === "finalize",
					name: p.value ? U(y)("rechnungswerk", "Angebot festschreiben") : U(y)("rechnungswerk", "Rechnung festschreiben"),
					message: vt.value,
					confirmLabel: U(y)("rechnungswerk", "Festschreiben"),
					onClose: t[48] ||= (e) => M.value = null,
					onConfirm: cr
				}, {
					default: N(() => [gt.value ? (X(), z(U($), {
						key: 0,
						type: "warning",
						heading: U(y)("rechnungswerk", "Hinweis zur E-Rechnung"),
						text: U(y)("rechnungswerk", "Es ist weder eine USt-IdNr. noch eine Registernummer hinterlegt. Die Rechnung ist steuerlich in Ordnung, Prüfprogramme beim Empfänger melden aber einen Fehler und können sie zurückweisen.")
					}, null, 8, ["heading", "text"])) : J("", !0)]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				R(w6, {
					open: M.value === "delete",
					name: g.value ? U(y)("rechnungswerk", "Serie löschen") : p.value ? U(y)("rechnungswerk", "Angebot löschen") : U(y)("rechnungswerk", "Entwurf löschen"),
					message: g.value ? U(y)("rechnungswerk", "Nur eine Serie ohne bereits erzeugte Läufe kann gelöscht werden.") : p.value ? U(y)("rechnungswerk", "Diesen Angebots-Entwurf wirklich löschen?") : U(y)("rechnungswerk", "Diesen Entwurf wirklich löschen?"),
					confirmLabel: U(y)("rechnungswerk", "Löschen"),
					destructive: "",
					onClose: t[49] ||= (e) => M.value = null,
					onConfirm: mr
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				R(w6, {
					open: M.value === "cancel",
					name: U(y)("rechnungswerk", "Rechnung stornieren"),
					message: U(y)("rechnungswerk", "Es wird ein Stornobeleg erstellt und diese Rechnung als storniert markiert. Fortfahren?"),
					confirmLabel: U(y)("rechnungswerk", "Stornorechnung erstellen"),
					destructive: "",
					onClose: t[50] ||= (e) => M.value = null,
					onConfirm: vr
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				R(dx, {
					open: M.value === "debitReturn",
					number: S.value?.number ?? null,
					sequenceType: null,
					onClose: t[51] ||= (e) => M.value = null,
					onConfirm: gr
				}, null, 8, ["open", "number"]),
				R(w6, {
					open: M.value === "convert",
					name: U(y)("rechnungswerk", "In Rechnung übernehmen"),
					message: U(y)("rechnungswerk", "Aus diesem Angebot wird ein neuer Rechnungs-Entwurf mit denselben Positionen erstellt. Das Angebot wird als „übernommen“ markiert. Fortfahren?"),
					confirmLabel: U(y)("rechnungswerk", "Rechnung erstellen"),
					onClose: t[52] ||= (e) => M.value = null,
					onConfirm: dr
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				R(w6, {
					open: M.value === "revise",
					name: U(y)("rechnungswerk", "Angebot revidieren"),
					message: U(y)("rechnungswerk", "Es wird eine überarbeitbare Kopie als neue Angebots-Revision erstellt. Beim Festschreiben erhält sie eine Revisionsnummer (z. B. AN-…-1) und dieses Angebot wird als „revidiert“ markiert. Fortfahren?"),
					confirmLabel: U(y)("rechnungswerk", "Revision erstellen"),
					onClose: t[53] ||= (e) => M.value = null,
					onConfirm: fr
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				R(w6, {
					open: M.value === "catchUp",
					name: U(y)("rechnungswerk", "Verpasste Termine nachholen"),
					message: U(y)("rechnungswerk", "Der erste Termin liegt in der Vergangenheit. Standardmäßig wird der nächste künftige Termin verwendet. Verpasste Termine für spätere Entwürfe vormerken?"),
					confirmLabel: U(y)("rechnungswerk", "Speichern"),
					onClose: er,
					onConfirm: tr
				}, {
					default: N(() => [n("label", TE, [Z(n("input", {
						"onUpdate:modelValue": t[54] ||= (e) => oe.value = e,
						type: "checkbox",
						"data-test": "recurring-catch-up"
					}, null, 512), [[rt, oe.value]]), V(" " + G(U(y)("rechnungswerk", "Verpasste Termine für spätere Entwürfe vormerken")), 1)])]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				R(w6, {
					open: M.value === "leave",
					name: U(y)("rechnungswerk", "Ungespeicherte Änderungen"),
					message: U(y)("rechnungswerk", "Deine Änderungen sind noch nicht gespeichert. Wenn du die Seite verlässt, gehen sie verloren."),
					cancelLabel: U(y)("rechnungswerk", "Weiter bearbeiten"),
					confirmLabel: U(y)("rechnungswerk", "Verwerfen"),
					destructive: "",
					onClose: t[55] ||= (e) => _n(!1),
					onConfirm: t[56] ||= (e) => _n(!0)
				}, null, 8, [
					"open",
					"name",
					"message",
					"cancelLabel",
					"confirmLabel"
				]),
				g.value ? J("", !0) : (X(), z(_8, {
					key: 12,
					open: me.value,
					invoice: S.value,
					defaultBody: yt.value,
					saving: fe.value,
					kind: p.value ? "quote" : "invoice",
					onClose: t[57] ||= (e) => me.value = !1,
					onSend: pr
				}, null, 8, [
					"open",
					"invoice",
					"defaultBody",
					"saving",
					"kind"
				])),
				g.value ? J("", !0) : (X(), z(U(yn), {
					key: 13,
					open: ge.value,
					name: U(y)("rechnungswerk", "Vorschau (Entwurf)"),
					size: "large",
					"onUpdate:open": xn
				}, {
					default: N(() => [A.value ? (X(), H("iframe", {
						key: 0,
						src: A.value,
						class: "preview-frame",
						title: U(y)("rechnungswerk", "Vorschau (Entwurf)")
					}, null, 8, EE)) : J("", !0)]),
					_: 1
				}, 8, ["open", "name"]))
			]);
		};
	}
}), [["__scopeId", "data-v-e1f62638"]]), tD = { class: "rw-view" }, nD = { class: "rw-view__head" }, rD = { key: 2 }, iD = { class: "rw-filterbar" }, aD = ["onClick"], oD = { class: "rw-chip__n" }, sD = { class: "rw-table-wrap" }, cD = { class: "rw-table" }, lD = { class: "num" }, uD = ["onClick"], dD = { class: "rw-status-cell" }, fD = { class: "rw-qstatus-text" }, pD = { class: "rw-nowrap" }, mD = { class: "num" }, hD = { class: "rw-col-actions" }, gD = { class: "rw-actions" }, _D = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "QuotesView",
	setup(e) {
		let t = ms(), r = E5(), i = T(""), a = [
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
			draft: u_,
			open: T_,
			expired: c1,
			accepted: b_,
			rejected: h_,
			converted: r4,
			superseded: c4
		}, m = (e) => e ? p[e] ?? u_ : u_, h = (e) => e ? y("rechnungswerk", E0[e] ?? e) : "";
		function g(e) {
			return e ? (e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e)).toLocaleDateString() : "—";
		}
		_r(() => {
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
		return (e, s) => (X(), H("div", tD, [
			n("div", nD, [n("h2", null, G(U(y)("rechnungswerk", "Angebote")), 1), R(U(Y), {
				variant: "primary",
				onClick: _
			}, {
				icon: N(() => [R(Sg, { size: 20 })]),
				default: N(() => [V(" " + G(U(y)("rechnungswerk", "Neues Angebot")), 1)]),
				_: 1
			})]),
			i.value ? (X(), z(U($), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : J("", !0),
			!U(r).loading && U(r).quotes.length === 0 ? (X(), z(U(ve), {
				key: 1,
				name: U(y)("rechnungswerk", "Noch keine Angebote"),
				description: U(y)("rechnungswerk", "Lege dein erstes Angebot an.")
			}, {
				icon: N(() => [R(Tu, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : U(r).quotes.length > 0 ? (X(), H("div", rD, [n("div", iD, [(X(), H(I, null, l(a, (e) => n("button", {
				key: e.key,
				class: q(["rw-chip", { "rw-chip--active": o.value === e.key }]),
				onClick: (t) => o.value = e.key
			}, [V(G(U(y)("rechnungswerk", e.label)) + " ", 1), n("span", oD, G(c.value[e.key]), 1)], 10, aD)), 64))]), n("div", sD, [n("table", cD, [n("thead", null, [n("tr", null, [
				n("th", null, G(U(y)("rechnungswerk", "Status")), 1),
				n("th", null, G(U(y)("rechnungswerk", "Nummer")), 1),
				n("th", null, G(U(y)("rechnungswerk", "Empfänger")), 1),
				n("th", null, G(U(y)("rechnungswerk", "Datum")), 1),
				n("th", null, G(U(y)("rechnungswerk", "Gültig bis")), 1),
				n("th", lD, G(U(y)("rechnungswerk", "Brutto")), 1),
				s[0] ||= n("th", { class: "rw-col-actions" }, null, -1)
			])]), n("tbody", null, [(X(!0), H(I, null, l(u.value, (e) => (X(), H("tr", {
				key: e.id,
				class: q(["rw-row-clickable", { "rw-row--overdue": e.quoteStatus === "expired" }]),
				onClick: (n) => function(e) {
					t.push({
						name: "quote-detail",
						params: { id: String(e) }
					});
				}(e.id)
			}, [
				n("td", null, [n("span", dD, [(X(), z(f(m(e.quoteStatus)), {
					size: 20,
					class: q(["rw-sicon", `rw-qsicon--${e.quoteStatus}`]),
					title: h(e.quoteStatus)
				}, null, 8, ["class", "title"])), n("span", fD, G(h(e.quoteStatus)), 1)])]),
				n("td", pD, G(e.number ?? U(y)("rechnungswerk", "(Entwurf)")), 1),
				n("td", null, G(e.recipientName ?? "—"), 1),
				n("td", null, G(g(e.issueDate ?? e.createdAt)), 1),
				n("td", null, [n("span", { class: q({ "rw-amt-overdue": e.quoteStatus === "expired" }) }, G(g(e.validUntil)), 3)]),
				n("td", mD, G(U(vv)(e.totalCents)), 1),
				n("td", hD, [n("div", gD, [d(e) ? (X(), z(U(Y), {
					key: 0,
					variant: "tertiary",
					"aria-label": U(y)("rechnungswerk", "In Rechnung übernehmen"),
					title: U(y)("rechnungswerk", "In Rechnung übernehmen"),
					onClick: L((t) => v(e.id), ["stop"])
				}, {
					icon: N(() => [R(r4, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])) : J("", !0), e.status === "draft" ? J("", !0) : (X(), z(U(Y), {
					key: 1,
					variant: "tertiary",
					"aria-label": U(y)("rechnungswerk", "PDF herunterladen"),
					title: U(y)("rechnungswerk", "PDF herunterladen"),
					onClick: L((t) => function(e) {
						w5(e);
					}(e.id), ["stop"])
				}, {
					icon: N(() => [R(e_, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				]))])])
			], 10, uD))), 128))])])])])) : J("", !0)
		]));
	}
}), [["__scopeId", "data-v-c26e3d67"]]), vD = {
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
}, yD = ["aria-hidden", "aria-label"], bD = [
	"fill",
	"width",
	"height"
], xD = { key: 0 }, SD = /*#__PURE__*/ Q(vD, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", xD, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" }, null, -1)], 8, bD))], 16, yD);
}]]), CD = {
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
}, wD = ["aria-hidden", "aria-label"], TD = [
	"fill",
	"width",
	"height"
], ED = { key: 0 }, eO = /*#__PURE__*/ Q(CD, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", ED, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" }, null, -1)], 8, TD))], 16, wD);
}]]), tO = {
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
}, nO = ["aria-hidden", "aria-label"], rO = [
	"fill",
	"width",
	"height"
], iO = { key: 0 }, aO = /*#__PURE__*/ Q(tO, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", iO, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2M15 16L13 20H10L12 16H9V11H15V16M13 9V3.5L18.5 9H13Z" }, null, -1)], 8, rO))], 16, nO);
}]]), oO = {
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
}, sO = ["aria-hidden", "aria-label"], cO = [
	"fill",
	"width",
	"height"
], lO = { key: 0 }, uO = /*#__PURE__*/ Q(oO, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", lO, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z" }, null, -1)], 8, cO))], 16, sO);
}]]), dO = (e) => "?" + new URLSearchParams({
	from: e.from,
	to: e.to,
	basis: e.basis
}).toString(), fO = (e) => dm("/reports" + dO(e)), pO = (e, t) => {
	let n = document.createElement("a");
	n.href = lm(`/reports/${e}`) + dO(t), n.download = "", n.rel = "noopener", n.style.display = "none", document.body.appendChild(n), n.click(), n.remove();
};
// src/utils/reportPeriod.ts
function mO(e) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${String(e.getFullYear()).padStart(4, "0")}-${t}-${n}`;
}
function hO(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r, 12);
}
function gO(e, t) {
	let n = t.getFullYear(), r = t.getMonth();
	switch (e) {
		case "year": return {
			from: mO(new Date(n, 0, 1, 12)),
			to: mO(new Date(n, 11, 31, 12))
		};
		case "quarter": {
			let e = r - r % 3;
			return {
				from: mO(new Date(n, e, 1, 12)),
				to: mO(new Date(n, e + 3, 0, 12))
			};
		}
		case "month": return {
			from: mO(new Date(n, r, 1, 12)),
			to: mO(new Date(n, r + 1, 0, 12))
		};
		case "week": {
			let e = (t.getDay() + 6) % 7, i = new Date(n, r, t.getDate() - e, 12), a = new Date(i.getFullYear(), i.getMonth(), i.getDate() + 6, 12);
			return {
				from: mO(i),
				to: mO(a)
			};
		}
	}
}
function _O(e, t, n) {
	let r = hO(t.from);
	switch (e) {
		case "year": return gO(e, new Date(r.getFullYear() + n, 0, 1, 12));
		case "quarter": return gO(e, new Date(r.getFullYear(), r.getMonth() + 3 * n, 1, 12));
		case "month": return gO(e, new Date(r.getFullYear(), r.getMonth() + n, 1, 12));
		case "week": return gO(e, new Date(r.getFullYear(), r.getMonth(), r.getDate() + 7 * n, 12));
	}
}
function vO(e) {
	let t = new Date(e.getFullYear(), e.getMonth(), e.getDate() + 3 - (e.getDay() + 6) % 7, 12), n = t.getFullYear(), r = new Date(n, 0, 1, 12), i = Math.round((t.getTime() - r.getTime()) / 864e5);
	return {
		week: Math.floor(i / 7) + 1,
		year: n
	};
}
function yO(e) {
	return Math.floor(e.getMonth() / 3) + 1;
}
// src/views/ReportsView.vue?vue&type=script&setup=true&lang.ts
var bO = { class: "rw-view" }, xO = { class: "rw-view__head" }, SO = { class: "rw-toolbar" }, CO = ["aria-label"], wO = ["aria-pressed", "onClick"], TO = ["aria-label"], EO = ["aria-pressed", "onClick"], ek = {
	key: 0,
	class: "rw-toolbar__nav"
}, tk = ["aria-label"], nk = ["aria-label"], rk = {
	key: 1,
	class: "rw-toolbar__nav"
}, ik = {
	class: "rw-period",
	"aria-live": "polite"
}, ak = { class: "rw-period__label" }, ok = { class: "rw-hint" }, sk = { class: "rw-hint" }, ck = ["aria-busy"], lk = { class: "rw-kpi" }, uk = { class: "rw-kpi__lab" }, dk = { class: "rw-kpi__num" }, fk = { class: "rw-kpi" }, pk = { class: "rw-kpi__lab" }, mk = { class: "rw-kpi__num" }, hk = { class: "rw-kpi" }, gk = { class: "rw-kpi__lab" }, _k = { class: "rw-kpi__num" }, vk = { class: "rw-kpi" }, yk = { class: "rw-kpi__lab" }, bk = { class: "rw-kpi__num" }, xk = ["aria-busy"], Sk = { class: "rw-section" }, Ck = { class: "rw-table-wrap" }, wk = { class: "rw-table" }, Tk = { class: "num" }, Ek = { class: "num" }, eA = { class: "num" }, tA = { class: "num" }, nA = { class: "num" }, rA = { class: "num" }, iA = { class: "rw-report-sum" }, aA = { class: "num" }, oA = { class: "num" }, sA = { class: "num" }, cA = {
	key: 0,
	class: "rw-section"
}, lA = { class: "rw-table-wrap" }, uA = { class: "rw-table" }, dA = { class: "num" }, fA = { class: "num" }, pA = { class: "num" }, mA = { class: "num" }, hA = { class: "num" }, gA = { class: "num" }, _A = { class: "num" }, vA = { class: "num" }, yA = { class: "rw-section" }, bA = { class: "rw-table-wrap" }, xA = { class: "rw-table" }, SA = { class: "num" }, CA = { class: "num" }, wA = { class: "num" }, TA = ["onClick"], EA = {
	key: 0,
	class: "rw-pill"
}, ej = {
	key: 1,
	class: "rw-pill"
}, tj = {
	key: 0,
	class: "rw-subline"
}, nj = { class: "num" }, rj = { class: "num" }, ij = { class: "num" }, aj = /* @__PURE__ */ W({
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
		}], i = ms(), a = lv(), o = T(/* @__PURE__ */ new Date()), s = T("year"), c = T("issue"), u = T(gO("year", o.value)), d = T(u.value.from), f = T(u.value.to), p = T(null), h = T(!1), g = T(""), _ = j(() => s.value === "custom" ? !d.value || !f.value || d.value > f.value ? null : {
			from: d.value,
			to: f.value,
			basis: c.value
		} : {
			...u.value,
			basis: c.value
		}), v = j(() => s.value === "custom" && !!d.value && !!f.value && d.value > f.value), ee = j(() => _.value !== null && !!p.value && p.value.rows.length > 0);
		function b(e) {
			e === "custom" ? s.value !== "custom" && (d.value = u.value.from, f.value = u.value.to) : u.value = gO(e, o.value), s.value = e;
		}
		function x(e) {
			s.value !== "custom" && (u.value = _O(s.value, u.value, e));
		}
		let te = j(() => s.value === "custom" || u.value.from === gO(s.value, o.value).from), ne = (e) => hO(e).toLocaleDateString();
		function S(e) {
			return hO(`${e}-01`).toLocaleDateString(void 0, {
				month: "long",
				year: "numeric"
			});
		}
		let C = j(() => {
			let e = hO(u.value.from);
			switch (s.value) {
				case "year": return String(e.getFullYear());
				case "quarter": return y("rechnungswerk", "{quarter}. Quartal {year}", {
					quarter: String(yO(e)),
					year: String(e.getFullYear())
				});
				case "month": return S(u.value.from.slice(0, 7));
				case "week": {
					let { week: t, year: n } = vO(e);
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
				let n = await fO(e);
				t === ae && (p.value = n);
			} catch (e) {
				t === ae && (p.value = null, g.value = e.message ?? y("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				t === ae && (h.value = !1);
			}
		}
		_r(async () => {
			try {
				await a.fetch();
			} catch {}
			let e = a.settings?.today;
			e && (o.value = hO(e), s.value !== "custom" && (u.value = gO(s.value, o.value))), w(_, O), await O();
		});
		function oe(e) {
			_.value !== null && pO(e, _.value);
		}
		return (e, a) => (X(), H("div", bO, [
			n("div", xO, [n("h2", null, G(U(y)("rechnungswerk", "Auswertung")), 1), R(U(m), {
				menuName: U(y)("rechnungswerk", "Exportieren"),
				disabled: !ee.value
			}, {
				icon: N(() => [R(e_, { size: 20 })]),
				default: N(() => [R(U(he), {
					closeAfterClick: !0,
					onClick: a[0] ||= (e) => oe("csv")
				}, {
					icon: N(() => [R(aO, { size: 20 })]),
					default: N(() => [V(" " + G(U(y)("rechnungswerk", "Als CSV")), 1)]),
					_: 1
				}), R(U(he), {
					closeAfterClick: !0,
					onClick: a[1] ||= (e) => oe("pdf")
				}, {
					icon: N(() => [R(uO, { size: 20 })]),
					default: N(() => [V(" " + G(U(y)("rechnungswerk", "Als PDF")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, ["menuName", "disabled"])]),
			n("div", SO, [
				n("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": U(y)("rechnungswerk", "Zeitraum")
				}, [(X(), H(I, null, l(t, (e) => n("button", {
					key: e.key,
					type: "button",
					class: q(["rw-seg__btn", { active: s.value === e.key }]),
					"aria-pressed": s.value === e.key,
					onClick: (t) => b(e.key)
				}, G(U(y)("rechnungswerk", e.label)), 11, wO)), 64))], 8, CO),
				n("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": U(y)("rechnungswerk", "Grundlage")
				}, [(X(), H(I, null, l(r, (e) => n("button", {
					key: e.key,
					type: "button",
					class: q(["rw-seg__btn", { active: c.value === e.key }]),
					"aria-pressed": c.value === e.key,
					onClick: (t) => c.value = e.key
				}, G(U(y)("rechnungswerk", e.label)), 11, EO)), 64))], 8, TO),
				s.value === "custom" ? (X(), H("div", ek, [
					Z(n("input", {
						"onUpdate:modelValue": a[2] ||= (e) => d.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": U(y)("rechnungswerk", "Von")
					}, null, 8, tk), [[D, d.value]]),
					a[7] ||= n("span", null, "–", -1),
					Z(n("input", {
						"onUpdate:modelValue": a[3] ||= (e) => f.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": U(y)("rechnungswerk", "Bis")
					}, null, 8, nk), [[D, f.value]])
				])) : (X(), H("div", rk, [
					R(U(Y), {
						variant: "tertiary",
						"aria-label": U(y)("rechnungswerk", "Vorheriger Zeitraum"),
						title: U(y)("rechnungswerk", "Vorheriger Zeitraum"),
						onClick: a[4] ||= (e) => x(-1)
					}, {
						icon: N(() => [R(SD, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					n("div", ik, [n("span", ak, G(C.value), 1), n("span", ok, G(re.value), 1)]),
					R(U(Y), {
						variant: "tertiary",
						"aria-label": U(y)("rechnungswerk", "Nächster Zeitraum"),
						title: U(y)("rechnungswerk", "Nächster Zeitraum"),
						onClick: a[5] ||= (e) => x(1)
					}, {
						icon: N(() => [R(eO, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					te.value ? J("", !0) : (X(), z(U(Y), {
						key: 0,
						variant: "tertiary",
						onClick: a[6] ||= (e) => b(s.value)
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Heute")), 1)]),
						_: 1
					}))
				]))
			]),
			n("p", sk, G(E.value), 1),
			c.value === "payment" ? (X(), z(U($), {
				key: 0,
				type: "info",
				text: U(y)("rechnungswerk", "Hier zählen nur Rechnungen, die als bezahlt markiert sind. Ohne gepflegtes Zahldatum fehlt eine Rechnung in dieser Ansicht.")
			}, null, 8, ["text"])) : J("", !0),
			v.value ? (X(), z(U($), {
				key: 1,
				type: "warning",
				text: U(y)("rechnungswerk", "Der Beginn des Zeitraums liegt nach seinem Ende.")
			}, null, 8, ["text"])) : J("", !0),
			g.value ? (X(), z(U($), {
				key: 2,
				type: "error",
				text: g.value
			}, null, 8, ["text"])) : J("", !0),
			h.value && !p.value ? (X(), z(U(xe), {
				key: 3,
				size: 44,
				class: "rw-report-loading"
			})) : J("", !0),
			p.value ? (X(), H(I, { key: 4 }, [n("div", {
				class: q(["rw-kpis", { "rw-report--stale": h.value || v.value }]),
				"aria-busy": h.value
			}, [
				n("div", lk, [n("div", uk, G(U(y)("rechnungswerk", "Netto")), 1), n("div", dk, G(U(vv)(p.value.totals.netCents)), 1)]),
				n("div", fk, [n("div", pk, G(U(y)("rechnungswerk", "USt")), 1), n("div", mk, G(U(vv)(p.value.totals.taxCents)), 1)]),
				n("div", hk, [n("div", gk, G(U(y)("rechnungswerk", "Brutto")), 1), n("div", _k, G(U(vv)(p.value.totals.grossCents)), 1)]),
				n("div", vk, [n("div", yk, G(U(y)("rechnungswerk", "Belege")), 1), n("div", bk, G(p.value.totals.count), 1)])
			], 10, ck), p.value.rows.length === 0 ? (X(), z(U(ve), {
				key: 0,
				name: U(y)("rechnungswerk", "Keine Belege im Zeitraum."),
				description: ie.value
			}, {
				icon: N(() => [R(Cd, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : (X(), H("div", {
				key: 1,
				class: q({ "rw-report--stale": h.value || v.value }),
				"aria-busy": h.value
			}, [
				n("section", Sk, [n("h3", null, G(U(y)("rechnungswerk", "Nach Steuersatz")), 1), n("div", Ck, [n("table", wk, [n("thead", null, [n("tr", null, [
					n("th", null, G(U(y)("rechnungswerk", "Steuerfall")), 1),
					n("th", Tk, G(U(y)("rechnungswerk", "Netto")), 1),
					n("th", Ek, G(U(y)("rechnungswerk", "USt")), 1),
					n("th", eA, G(U(y)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(X(!0), H(I, null, l(p.value.taxGroups, (e) => (X(), H("tr", { key: `${e.category}:${e.rateBp}` }, [
					n("td", null, G(e.label), 1),
					n("td", tA, G(U(vv)(e.netCents)), 1),
					n("td", nA, G(U(vv)(e.taxCents)), 1),
					n("td", rA, G(U(vv)(e.netCents + e.taxCents)), 1)
				]))), 128)), n("tr", iA, [
					n("td", null, G(U(y)("rechnungswerk", "Summe")), 1),
					n("td", aA, G(U(vv)(p.value.totals.netCents)), 1),
					n("td", oA, G(U(vv)(p.value.totals.taxCents)), 1),
					n("td", sA, G(U(vv)(p.value.totals.grossCents)), 1)
				])])])])]),
				p.value.months.length > 1 ? (X(), H("section", cA, [n("h3", null, G(U(y)("rechnungswerk", "Nach Monat")), 1), n("div", lA, [n("table", uA, [n("thead", null, [n("tr", null, [
					n("th", null, G(U(y)("rechnungswerk", "Monat")), 1),
					n("th", dA, G(U(y)("rechnungswerk", "Belege")), 1),
					n("th", fA, G(U(y)("rechnungswerk", "Netto")), 1),
					n("th", pA, G(U(y)("rechnungswerk", "USt")), 1),
					n("th", mA, G(U(y)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(X(!0), H(I, null, l(p.value.months, (e) => (X(), H("tr", { key: e.month }, [
					n("td", null, G(S(e.month)), 1),
					n("td", hA, G(e.count), 1),
					n("td", gA, G(U(vv)(e.netCents)), 1),
					n("td", _A, G(U(vv)(e.taxCents)), 1),
					n("td", vA, G(U(vv)(e.grossCents)), 1)
				]))), 128))])])])])) : J("", !0),
				n("section", yA, [n("h3", null, G(U(y)("rechnungswerk", "Belege")), 1), n("div", bA, [n("table", xA, [n("thead", null, [n("tr", null, [
					n("th", null, G(c.value === "payment" ? U(y)("rechnungswerk", "Zahldatum") : U(y)("rechnungswerk", "Rechnungsdatum")), 1),
					n("th", null, G(U(y)("rechnungswerk", "Nummer")), 1),
					n("th", null, G(U(y)("rechnungswerk", "Empfänger")), 1),
					n("th", SA, G(U(y)("rechnungswerk", "Netto")), 1),
					n("th", CA, G(U(y)("rechnungswerk", "USt")), 1),
					n("th", wA, G(U(y)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(X(!0), H(I, null, l(p.value.rows, (e) => (X(), H("tr", {
					key: e.id,
					class: "rw-row-clickable",
					onClick: (t) => function(e) {
						i.push({
							name: "invoice-detail",
							params: { id: String(e) }
						});
					}(e.id)
				}, [
					n("td", null, G(ne(e.date)), 1),
					n("td", null, [V(G(e.number) + " ", 1), e.invoiceType === "cancellation" ? (X(), H("span", EA, G(U(y)("rechnungswerk", "Storno")), 1)) : e.status === "cancelled" ? (X(), H("span", ej, G(U(y)("rechnungswerk", "Storniert")), 1)) : J("", !0)]),
					n("td", null, [V(G(e.recipientName ?? "—") + " ", 1), e.taxLabel ? (X(), H("div", tj, G(e.taxLabel), 1)) : J("", !0)]),
					n("td", nj, G(U(vv)(e.netCents)), 1),
					n("td", rj, G(U(vv)(e.taxCents)), 1),
					n("td", ij, G(U(vv)(e.grossCents)), 1)
				], 8, TA))), 128))])])])])
			], 10, xk))], 64)) : J("", !0)
		]));
	}
}), oj = { class: "product-modal" }, sj = { class: "field" }, cj = { class: "field" }, lj = { class: "field-row" }, uj = { class: "field" }, dj = ["value"], fj = { class: "field" }, pj = { class: "field" }, mj = ["value"], hj = { class: "field" }, gj = ["placeholder"], _j = { class: "hint" }, vj = { class: "actions" }, yj = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "ProductEditModal",
	props: {
		open: { type: Boolean },
		product: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = lv(), i = e, a = t, o = T(null), s = wn({
			name: "",
			description: "",
			defaultUnitCode: "C62",
			defaultUnitLabel: "",
			defaultTaxRateBp: 1900
		}), c = T("0,00");
		function u() {
			fv(c.value) !== null && (c.value = hv(gv(c.value)));
		}
		let d = j(() => i.product ? y("rechnungswerk", "Produkt bearbeiten") : y("rechnungswerk", "Produkt anlegen")), f = j(() => s.name.trim() !== "");
		w(() => i.open, (e) => {
			if (!e) return;
			let t = i.product;
			s.name = t?.name ?? "", s.description = t?.description ?? "", s.defaultUnitCode = t?.defaultUnitCode ?? "C62", s.defaultUnitLabel = t?.defaultUnitLabel ?? "", s.defaultTaxRateBp = t?.defaultTaxRateBp ?? 1900, c.value = hv(t?.defaultPriceE4 ?? 0), hn(() => o.value?.focus());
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
		return (t, i) => e.open ? (X(), z(U(gr), {
			key: 0,
			name: d.value,
			onKeydown: i[7] ||= E((e) => U(bm)(e, () => t.$emit("close")), ["esc"]),
			onClose: i[8] ||= (e) => t.$emit("close")
		}, {
			default: N(() => [n("div", oj, [
				n("h2", null, G(d.value), 1),
				n("label", sj, [n("span", null, G(U(y)("rechnungswerk", "Name")) + " *", 1), Z(n("input", {
					ref_key: "nameInput",
					ref: o,
					"onUpdate:modelValue": i[0] ||= (e) => s.name = e,
					class: "input",
					type: "text"
				}, null, 512), [[D, s.name]])]),
				n("label", cj, [n("span", null, G(U(y)("rechnungswerk", "Beschreibung")), 1), Z(n("textarea", {
					"onUpdate:modelValue": i[1] ||= (e) => s.description = e,
					class: "input",
					rows: "2"
				}, null, 512), [[D, s.description]])]),
				n("div", lj, [
					n("label", uj, [n("span", null, G(U(y)("rechnungswerk", "Einheit")), 1), Z(n("select", {
						"onUpdate:modelValue": i[2] ||= (e) => s.defaultUnitCode = e,
						class: "input"
					}, [(X(!0), H(I, null, l(U(v0), (e) => (X(), H("option", {
						key: e,
						value: e
					}, G(U(y)("rechnungswerk", U(y0)[e])), 9, dj))), 128))], 512), [[x, s.defaultUnitCode]])]),
					n("label", fj, [n("span", null, G(U(y)("rechnungswerk", "Standard-Preis (€)")), 1), Z(n("input", {
						"onUpdate:modelValue": i[3] ||= (e) => c.value = e,
						class: "input",
						type: "text",
						inputmode: "decimal",
						onBlur: u
					}, null, 544), [[D, c.value]])]),
					n("label", pj, [n("span", null, G(U(y)("rechnungswerk", "USt-Satz")), 1), Z(n("select", {
						"onUpdate:modelValue": i[4] ||= (e) => s.defaultTaxRateBp = e,
						class: "input"
					}, [(X(!0), H(I, null, l(U(r).rateOptions(s.defaultTaxRateBp), (e) => (X(), H("option", {
						key: e.rateBp,
						value: e.rateBp
					}, G(U(yv)(e.rateBp)), 9, mj))), 128))], 512), [[
						x,
						s.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])
				]),
				n("label", hj, [
					n("span", null, G(U(y)("rechnungswerk", "Eigene Einheit (optional)")), 1),
					Z(n("input", {
						"onUpdate:modelValue": i[5] ||= (e) => s.defaultUnitLabel = e,
						class: "input",
						type: "text",
						maxlength: "64",
						placeholder: U(y)("rechnungswerk", "z. B. Personen, Sitzung")
					}, null, 8, gj), [[D, s.defaultUnitLabel]]),
					n("span", _j, G(U(y)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF. In der E-Rechnung wird die Einheit generisch (Stück) abgebildet, damit sie gültig bleibt.")), 1)
				]),
				n("div", vj, [R(U(Y), { onClick: i[6] ||= (e) => t.$emit("close") }, {
					default: N(() => [V(G(U(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), R(U(Y), {
					variant: "primary",
					disabled: e.saving || !f.value,
					onClick: p
				}, {
					default: N(() => [V(G(U(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : J("", !0);
	}
}), [["__scopeId", "data-v-03ba6684"]]), bj = { class: "rw-view" }, xj = { class: "rw-view__head" }, Sj = {
	key: 2,
	class: "rw-table-wrap"
}, Cj = { class: "rw-table" }, wj = { class: "num" }, Tj = { class: "num" }, Ej = ["onClick"], eM = {
	key: 0,
	class: "rw-muted"
}, tM = { class: "num" }, nM = { class: "num" }, rM = { class: "rw-col-actions" }, iM = { class: "rw-actions" }, aM = /* @__PURE__ */ W({
	__name: "ProductsView",
	setup(e) {
		let t = m7(), r = T(!1), i = T(null), a = T(null), o = T(""), s = (e) => y0[e] ?? e;
		function c(e, t) {
			let n = e.message ?? t;
			o.value = n, console.error("[rechnungswerk] products:", e);
		}
		_r(() => {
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
		return (e, c) => (X(), H("div", bj, [
			n("div", xj, [n("h2", null, G(U(y)("rechnungswerk", "Produkte")), 1), R(U(Y), {
				variant: "primary",
				onClick: u
			}, {
				icon: N(() => [R(Sg, { size: 20 })]),
				default: N(() => [V(" " + G(U(y)("rechnungswerk", "Produkt anlegen")), 1)]),
				_: 1
			})]),
			o.value ? (X(), z(U($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : J("", !0),
			!U(t).loading && U(t).products.length === 0 ? (X(), z(U(ve), {
				key: 1,
				name: U(y)("rechnungswerk", "Noch keine Produkte"),
				description: U(y)("rechnungswerk", "Pflege wiederkehrende Leistungen, um sie schnell in Rechnungen zu übernehmen.")
			}, {
				icon: N(() => [R(cd, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : U(t).products.length > 0 ? (X(), H("div", Sj, [n("table", Cj, [n("thead", null, [n("tr", null, [
				n("th", null, G(U(y)("rechnungswerk", "Name")), 1),
				n("th", null, G(U(y)("rechnungswerk", "Einheit")), 1),
				n("th", wj, G(U(y)("rechnungswerk", "Preis")), 1),
				n("th", Tj, G(U(y)("rechnungswerk", "USt")), 1),
				c[2] ||= n("th", { class: "num" }, null, -1)
			])]), n("tbody", null, [(X(!0), H(I, null, l(U(t).products, (e) => (X(), H("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => function(e) {
					i.value = e, r.value = !0;
				}(e)
			}, [
				n("td", null, [V(G(e.name) + " ", 1), e.description ? (X(), H("div", eM, G(e.description), 1)) : J("", !0)]),
				n("td", null, G(e.defaultUnitLabel || U(y)("rechnungswerk", s(e.defaultUnitCode))), 1),
				n("td", tM, G(U(_v)(e.defaultPriceE4)), 1),
				n("td", nM, G(U(yv)(e.defaultTaxRateBp)), 1),
				n("td", rM, [n("div", iM, [R(U(Y), {
					variant: "tertiary",
					"aria-label": U(y)("rechnungswerk", "Löschen"),
					title: U(y)("rechnungswerk", "Löschen"),
					onClick: L((t) => function(e) {
						a.value = e;
					}(e), ["stop"])
				}, {
					icon: N(() => [R(u2, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, Ej))), 128))])])])) : J("", !0),
			R(yj, {
				open: r.value,
				product: i.value,
				saving: U(t).loading,
				onClose: c[0] ||= (e) => r.value = !1,
				onSave: d
			}, null, 8, [
				"open",
				"product",
				"saving"
			]),
			R(w6, {
				open: a.value !== null,
				name: U(y)("rechnungswerk", "Produkt löschen"),
				message: a.value ? U(y)("rechnungswerk", "„{name}“ wirklich löschen?", { name: a.value.name }) : "",
				confirmLabel: U(y)("rechnungswerk", "Löschen"),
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
}), oM = {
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
}, sM = ["aria-hidden", "aria-label"], cM = [
	"fill",
	"width",
	"height"
], lM = { key: 0 }, uM = /*#__PURE__*/ Q(oM, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", lM, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z" }, null, -1)], 8, cM))], 16, sM);
}]]), dM = { class: "snippet-modal" }, fM = { class: "field" }, pM = ["placeholder"], mM = { class: "field-row" }, hM = { class: "field" }, gM = ["value"], _M = { class: "field" }, vM = ["value"], yM = { class: "field" }, bM = { class: "hint" }, xM = { class: "actions" }, SM = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "TextSnippetEditModal",
	props: {
		open: { type: Boolean },
		snippet: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = ["invoice", "quote"], i = ["opening", "closing"], a = e, o = t, s = T(null), c = wn({
			label: "",
			docType: "invoice",
			slot: "opening",
			content: "",
			isDefault: !1
		}), u = j(() => a.snippet ? y("rechnungswerk", "Textbaustein bearbeiten") : y("rechnungswerk", "Textbaustein anlegen")), d = j(() => c.label.trim() !== "");
		w(() => a.open, (e) => {
			if (!e) return;
			let t = a.snippet;
			c.label = t?.label ?? "", c.docType = t?.docType ?? "invoice", c.slot = t?.slot ?? "opening", c.content = t?.content ?? "", c.isDefault = t?.isDefault ?? !1, hn(() => s.value?.focus());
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
		return (t, a) => e.open ? (X(), z(U(gr), {
			key: 0,
			name: u.value,
			onKeydown: a[6] ||= E((e) => U(bm)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[7] ||= (e) => t.$emit("close")
		}, {
			default: N(() => [n("div", dM, [
				n("h2", null, G(u.value), 1),
				n("label", fM, [n("span", null, G(U(y)("rechnungswerk", "Name")) + " *", 1), Z(n("input", {
					ref_key: "nameInput",
					ref: s,
					"onUpdate:modelValue": a[0] ||= (e) => c.label = e,
					class: "input",
					type: "text",
					placeholder: U(y)("rechnungswerk", "z. B. Neukunde, Mahnfreundlich")
				}, null, 8, pM), [[D, c.label]])]),
				n("div", mM, [n("label", hM, [n("span", null, G(U(y)("rechnungswerk", "Dokument")), 1), Z(n("select", {
					"onUpdate:modelValue": a[1] ||= (e) => c.docType = e,
					class: "input"
				}, [(X(), H(I, null, l(r, (e) => n("option", {
					key: e,
					value: e
				}, G(U(y)("rechnungswerk", U(S0)[e])), 9, gM)), 64))], 512), [[x, c.docType]])]), n("label", _M, [n("span", null, G(U(y)("rechnungswerk", "Textbereich")), 1), Z(n("select", {
					"onUpdate:modelValue": a[2] ||= (e) => c.slot = e,
					class: "input"
				}, [(X(), H(I, null, l(i, (e) => n("option", {
					key: e,
					value: e
				}, G(U(y)("rechnungswerk", U(C0)[e])), 9, vM)), 64))], 512), [[x, c.slot]])])]),
				n("label", yM, [n("span", null, G(U(y)("rechnungswerk", "Text")), 1), Z(n("textarea", {
					"onUpdate:modelValue": a[3] ||= (e) => c.content = e,
					class: "input",
					rows: "6"
				}, null, 512), [[D, c.content]])]),
				R(U(En), {
					modelValue: c.isDefault,
					"onUpdate:modelValue": a[4] ||= (e) => c.isDefault = e
				}, {
					default: N(() => [V(G(U(y)("rechnungswerk", "Als Standard für neue Dokumente verwenden")), 1)]),
					_: 1
				}, 8, ["modelValue"]),
				n("p", bM, G(U(y)("rechnungswerk", "Der Standard-Baustein füllt neue Dokumente dieses Typs automatisch vor. Je Dokument und Textbereich gibt es genau einen Standard.")), 1),
				n("div", xM, [R(U(Y), { onClick: a[5] ||= (e) => t.$emit("close") }, {
					default: N(() => [V(G(U(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), R(U(Y), {
					variant: "primary",
					disabled: e.saving || !d.value,
					onClick: f
				}, {
					default: N(() => [V(G(U(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : J("", !0);
	}
}), [["__scopeId", "data-v-b60fbea6"]]), CM = { class: "rw-view" }, wM = { class: "rw-view__head" }, TM = { class: "rw-muted rw-intro" }, EM = {
	key: 2,
	class: "rw-snippet-groups"
}, eN = { class: "rw-snippet-group__head" }, tN = { class: "rw-table-wrap" }, nN = { class: "rw-table" }, rN = ["onClick"], iN = {
	key: 0,
	class: "rw-muted rw-snippet-content"
}, aN = { class: "rw-snippet-actions" }, oN = { class: "rw-actions" }, sN = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "TextSnippetsView",
	setup(e) {
		let t = b7(), r = ["invoice", "quote"], i = ["opening", "closing"], a = j(() => {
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
		_r(() => {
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
		return (e, r) => (X(), H("div", CM, [
			n("div", wM, [n("h2", null, G(U(y)("rechnungswerk", "Textbausteine")), 1), R(U(Y), {
				variant: "primary",
				onClick: f
			}, {
				icon: N(() => [R(Sg, { size: 20 })]),
				default: N(() => [V(" " + G(U(y)("rechnungswerk", "Textbaustein anlegen")), 1)]),
				_: 1
			})]),
			n("p", TM, G(U(y)("rechnungswerk", "Pflege wiederverwendbare Anrede-/Einleitungs- und Schlusstexte – getrennt für Rechnungen und Angebote. Beim Anlegen eines Dokuments füllt der jeweilige Standard-Baustein die Texte vor; weitere Bausteine lassen sich im Editor per Klick einfügen.")), 1),
			u.value ? (X(), z(U($), {
				key: 0,
				type: "error",
				text: u.value
			}, null, 8, ["text"])) : J("", !0),
			!U(t).loading && U(t).snippets.length === 0 ? (X(), z(U(ve), {
				key: 1,
				name: U(y)("rechnungswerk", "Noch keine Textbausteine"),
				description: U(y)("rechnungswerk", "Lege wiederkehrende Einleitungs- und Schlusstexte an, um sie schnell in Dokumente zu übernehmen.")
			}, {
				icon: N(() => [R(pd, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : U(t).snippets.length > 0 ? (X(), H("div", EM, [(X(!0), H(I, null, l(a.value, (e) => (X(), H("section", {
				key: e.key,
				class: "rw-snippet-group"
			}, [n("h3", eN, [
				V(G(U(y)("rechnungswerk", U(S0)[e.docType])) + " ", 1),
				r[2] ||= n("span", { class: "rw-snippet-group__sep" }, "–", -1),
				V(" " + G(U(y)("rechnungswerk", U(C0)[e.slot])), 1)
			]), n("div", tN, [n("table", nN, [n("tbody", null, [(X(!0), H(I, null, l(e.items, (e) => (X(), H("tr", {
				key: e.id,
				class: "rw-row-clickable rw-snippet-row",
				onClick: (t) => function(e) {
					s.value = e, o.value = !0;
				}(e)
			}, [n("td", null, [n("strong", null, G(e.label), 1), e.content ? (X(), H("div", iN, G(e.content), 1)) : J("", !0)]), n("td", aN, [n("div", oN, [R(U(Y), {
				variant: "tertiary",
				"aria-label": e.isDefault ? U(y)("rechnungswerk", "Standard-Vorlage") : U(y)("rechnungswerk", "Als Standard festlegen"),
				title: e.isDefault ? U(y)("rechnungswerk", "Standard-Vorlage") : U(y)("rechnungswerk", "Als Standard festlegen"),
				onClick: L((t) => p(e), ["stop"])
			}, {
				icon: N(() => [e.isDefault ? (X(), z(rm, {
					key: 0,
					size: 20,
					class: "rw-star rw-star--active"
				})) : (X(), z(uM, {
					key: 1,
					size: 20,
					class: "rw-star"
				}))]),
				_: 2
			}, 1032, [
				"aria-label",
				"title",
				"onClick"
			]), R(U(Y), {
				variant: "tertiary",
				"aria-label": U(y)("rechnungswerk", "Löschen"),
				title: U(y)("rechnungswerk", "Löschen"),
				onClick: L((t) => function(e) {
					c.value = e;
				}(e), ["stop"])
			}, {
				icon: N(() => [R(u2, { size: 20 })]),
				_: 1
			}, 8, [
				"aria-label",
				"title",
				"onClick"
			])])])], 8, rN))), 128))])])])]))), 128))])) : J("", !0),
			R(SM, {
				open: o.value,
				snippet: s.value,
				saving: U(t).loading,
				onClose: r[0] ||= (e) => o.value = !1,
				onSave: m
			}, null, 8, [
				"open",
				"snippet",
				"saving"
			]),
			R(w6, {
				open: c.value !== null,
				name: U(y)("rechnungswerk", "Textbaustein löschen"),
				message: c.value ? U(y)("rechnungswerk", "„{name}“ wirklich löschen?", { name: c.value.label }) : "",
				confirmLabel: U(y)("rechnungswerk", "Löschen"),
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
}), [["__scopeId", "data-v-c438c8e2"]]), cN = {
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
}, lN = ["aria-hidden", "aria-label"], uN = [
	"fill",
	"width",
	"height"
], dN = { key: 0 }, fN = /*#__PURE__*/ Q(cN, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", dN, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14" }, null, -1)], 8, uN))], 16, lN);
}]]), pN = { class: "rw-mandates" }, mN = {
	key: 1,
	class: "rw-mandates__wrap"
}, hN = { class: "rw-mandates__table" }, gN = { class: "rw-mandates__muted" }, _N = { class: "rw-mandates__iban" }, vN = {
	key: 2,
	class: "rw-mandates__muted"
}, yN = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "CustomerMandates",
	props: { customerId: {} },
	setup(e) {
		let t = e, r = T([]), i = T(!1), a = T(!1), o = T(""), s = T(null);
		async function c() {
			try {
				r.value = await v8(t.customerId), o.value = "";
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
					await b8(e.id), await c();
				} catch (e) {
					o.value = e.message ?? y("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					a.value = !1;
				}
			}
		}
		return w(() => t.customerId, c), _r(c), (e, t) => (X(), H("div", pN, [
			o.value ? (X(), z(U($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : J("", !0),
			r.value.length > 0 ? (X(), H("div", mN, [n("table", hN, [n("thead", null, [n("tr", null, [
				n("th", null, G(U(y)("rechnungswerk", "Referenz")), 1),
				n("th", null, G(U(y)("rechnungswerk", "Art")), 1),
				n("th", null, G(U(y)("rechnungswerk", "Konto")), 1),
				n("th", null, G(U(y)("rechnungswerk", "Unterschrift")), 1),
				n("th", null, G(U(y)("rechnungswerk", "Status")), 1)
			])]), n("tbody", null, [(X(!0), H(I, null, l(r.value, (e) => {
				var t;
				return X(), H("tr", {
					key: e.id,
					class: q({ "rw-mandates__row--inactive": e.status !== "active" })
				}, [
					n("td", null, G(e.reference), 1),
					n("td", null, [V(G(e.scheme === "B2B" ? y("rechnungswerk", "Firmenlastschrift") : y("rechnungswerk", "Basislastschrift")) + " ", 1), n("div", gN, G(e.recurring ? U(y)("rechnungswerk", "wiederkehrend") : U(y)("rechnungswerk", "einmalig")), 1)]),
					n("td", null, [V(G(e.accountHolder) + " ", 1), n("div", _N, G(e.ibanMasked), 1)]),
					n("td", null, G(function(e) {
						let [t, n, r] = e.split("-").map(Number);
						return new Date(t, n - 1, r).toLocaleDateString();
					}(e.signedAt)), 1),
					n("td", null, [V(G((t = e.status) === "revoked" ? y("rechnungswerk", "Widerrufen") : t === "expired" ? y("rechnungswerk", "Abgelaufen") : t === "completed" ? y("rechnungswerk", "Beendet") : y("rechnungswerk", "Aktiv")) + " ", 1), e.status !== "revoked" && e.status !== "completed" ? (X(), z(U(Y), {
						key: 0,
						variant: "tertiary",
						disabled: a.value,
						onClick: (t) => s.value = e
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Widerrufen")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : J("", !0)])
				], 2);
			}), 128))])])])) : i.value ? (X(), H("p", vN, G(U(y)("rechnungswerk", "Für diesen Kunden sind keine SEPA-Mandate hinterlegt.")), 1)) : J("", !0),
			R(w6, {
				open: s.value !== null,
				name: U(y)("rechnungswerk", "Mandat widerrufen"),
				message: s.value ? U(y)("rechnungswerk", "Mandat {reference} widerrufen? Danach wird darüber nichts mehr eingezogen. Ein Widerruf lässt sich nicht rückgängig machen.", { reference: s.value.reference }) : "",
				confirmLabel: U(y)("rechnungswerk", "Widerrufen"),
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
}), [["__scopeId", "data-v-4c6d9efd"]]), bN = { class: "customer-modal" }, xN = { class: "form-section" }, SN = { class: "row" }, CN = { class: "field" }, wN = { class: "field" }, TN = { class: "row" }, EN = { class: "field" }, eP = { class: "field" }, tP = { class: "hint" }, nP = { class: "form-section" }, rP = { class: "field" }, iP = ["placeholder"], aP = { class: "hint" }, oP = { class: "field" }, sP = { class: "row" }, cP = { class: "field" }, lP = { class: "field" }, uP = { class: "row" }, dP = { class: "field" }, fP = { class: "form-section" }, pP = { class: "row" }, mP = { class: "field" }, hP = { class: "field" }, gP = { class: "field" }, _P = { class: "form-section" }, vP = { class: "field" }, yP = { class: "row" }, bP = { class: "field" }, xP = { class: "field" }, SP = { class: "field" }, CP = {
	key: 0,
	class: "form-section"
}, wP = { class: "hint" }, TP = { class: "form-section" }, EP = { class: "row" }, eF = { class: "field" }, tF = { class: "field" }, nF = { value: "" }, rF = ["value"], iF = { class: "field" }, aF = { class: "actions" }, oF = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
		let r = lv(), i = bh(), a = e, o = t, s = T(null), c = () => ({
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
		}), u = wn(c()), d = T(""), f = T(""), p = j(() => a.customer ? y("rechnungswerk", "Kunde bearbeiten") : y("rechnungswerk", "Kunde anlegen")), m = j(() => {
			let e = u.customerNumber.trim().toLowerCase();
			return e !== "" && (a.takenNumbers ?? []).includes(e);
		}), h = j(() => u.customerNumber.trim() !== "" && u.name.trim() !== "" && !m.value);
		w(() => a.open, (e) => {
			if (!e) return;
			let t = a.customer;
			Object.assign(u, c()), t ? (u.customerNumber = t.customerNumber ?? "", u.name = t.name ?? "", u.vatId = t.vatId ?? "", u.supplierNumber = t.supplierNumber ?? "", u.addressAddition = t.addressAddition ?? "", u.address = t.address ?? "", u.postalCode = t.postalCode ?? "", u.city = t.city ?? "", u.country = t.country ?? "DE", u.contactPerson = t.contactPerson ?? "", u.phone = t.phone ?? "", u.email = t.email ?? "", u.bankAccountHolder = t.bankAccountHolder ?? "", u.iban = t.iban ?? "", u.bic = t.bic ?? "", u.bankName = t.bankName ?? "", u.note = t.note ?? "", d.value = t.defaultPaymentTermDays == null ? "" : String(t.defaultPaymentTermDays), f.value = t.defaultTaxRateBp == null ? "" : String(t.defaultTaxRateBp)) : a.prefill && Object.assign(u, {
				...c(),
				...g(a.prefill)
			}), hn(() => s.value?.focus());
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
		return (t, a) => e.open ? (X(), z(U(gr), {
			key: 0,
			name: p.value,
			onKeydown: a[20] ||= E((e) => U(bm)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[21] ||= (e) => t.$emit("close")
		}, {
			default: N(() => [n("div", bN, [
				n("h2", null, G(p.value), 1),
				n("div", xN, [
					n("h3", null, G(U(y)("rechnungswerk", "Stammdaten")), 1),
					n("div", SN, [n("label", CN, [n("span", null, G(U(y)("rechnungswerk", "Kundennr.")) + " *", 1), Z(n("input", {
						ref_key: "numberInput",
						ref: s,
						"onUpdate:modelValue": a[0] ||= (e) => u.customerNumber = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.customerNumber]])]), n("label", wN, [n("span", null, G(U(y)("rechnungswerk", "Name / Firma")) + " *", 1), Z(n("input", {
						"onUpdate:modelValue": a[1] ||= (e) => u.name = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.name]])])]),
					m.value ? (X(), z(U($), {
						key: 0,
						type: "error",
						text: U(y)("rechnungswerk", "Die Kundennummer {number} ist bereits vergeben. Bitte eine andere wählen.", { number: u.customerNumber.trim() })
					}, null, 8, ["text"])) : J("", !0),
					n("div", TN, [n("label", EN, [n("span", null, G(U(y)("rechnungswerk", "USt-IdNr.")), 1), Z(n("input", {
						"onUpdate:modelValue": a[2] ||= (e) => u.vatId = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.vatId]])]), n("label", eP, [
						n("span", null, G(U(y)("rechnungswerk", "Lieferantennummer")), 1),
						Z(n("input", {
							"onUpdate:modelValue": a[3] ||= (e) => u.supplierNumber = e,
							class: "input",
							type: "text"
						}, null, 512), [[D, u.supplierNumber]]),
						n("span", tP, G(U(y)("rechnungswerk", "Die Nummer, unter der dieser Kunde uns als Lieferanten führt. Erscheint auf Rechnung und Angebot und in der E-Rechnung.")), 1)
					])])
				]),
				n("div", nP, [
					n("h3", null, G(U(y)("rechnungswerk", "Anschrift")), 1),
					n("label", rP, [
						n("span", null, G(U(y)("rechnungswerk", "Adresszusatz")), 1),
						Z(n("input", {
							"onUpdate:modelValue": a[4] ||= (e) => u.addressAddition = e,
							class: "input",
							type: "text",
							placeholder: U(y)("rechnungswerk", "z. Hd. Frau Meyer, Gebäude B, c/o\xA0…")
						}, null, 8, iP), [[D, u.addressAddition]]),
						n("span", aP, G(U(y)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					]),
					n("label", oP, [n("span", null, G(U(y)("rechnungswerk", "Straße & Hausnummer")), 1), Z(n("input", {
						"onUpdate:modelValue": a[5] ||= (e) => u.address = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.address]])]),
					n("div", sP, [n("label", cP, [n("span", null, G(U(y)("rechnungswerk", "PLZ")), 1), Z(n("input", {
						"onUpdate:modelValue": a[6] ||= (e) => u.postalCode = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.postalCode]])]), n("label", lP, [n("span", null, G(U(y)("rechnungswerk", "Ort")), 1), Z(n("input", {
						"onUpdate:modelValue": a[7] ||= (e) => u.city = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.city]])])]),
					n("div", uP, [n("label", dP, [n("span", null, G(U(y)("rechnungswerk", "Land")), 1), R(S4, {
						modelValue: u.country,
						"onUpdate:modelValue": a[8] ||= (e) => u.country = e,
						selectClass: "input"
					}, null, 8, ["modelValue"])])])
				]),
				n("div", fP, [
					n("h3", null, G(U(y)("rechnungswerk", "Ansprechpartner & Kontakt")), 1),
					n("div", pP, [n("label", mP, [n("span", null, G(U(y)("rechnungswerk", "Ansprechpartner")), 1), Z(n("input", {
						"onUpdate:modelValue": a[9] ||= (e) => u.contactPerson = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.contactPerson]])]), n("label", hP, [n("span", null, G(U(y)("rechnungswerk", "Telefon")), 1), Z(n("input", {
						"onUpdate:modelValue": a[10] ||= (e) => u.phone = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.phone]])])]),
					n("label", gP, [n("span", null, G(U(y)("rechnungswerk", "E-Mail (für Rechnungsversand)")), 1), Z(n("input", {
						"onUpdate:modelValue": a[11] ||= (e) => u.email = e,
						class: "input",
						type: "email"
					}, null, 512), [[D, u.email]])])
				]),
				n("div", _P, [
					n("h3", null, G(U(y)("rechnungswerk", "Bankverbindung")), 1),
					n("label", vP, [n("span", null, G(U(y)("rechnungswerk", "Kontoinhaber")), 1), Z(n("input", {
						"onUpdate:modelValue": a[12] ||= (e) => u.bankAccountHolder = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.bankAccountHolder]])]),
					n("div", yP, [n("label", bP, [n("span", null, G(U(y)("rechnungswerk", "IBAN")), 1), Z(n("input", {
						"onUpdate:modelValue": a[13] ||= (e) => u.iban = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.iban]])]), n("label", xP, [n("span", null, G(U(y)("rechnungswerk", "BIC")), 1), Z(n("input", {
						"onUpdate:modelValue": a[14] ||= (e) => u.bic = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.bic]])])]),
					n("label", SP, [n("span", null, G(U(y)("rechnungswerk", "Bank")), 1), Z(n("input", {
						"onUpdate:modelValue": a[15] ||= (e) => u.bankName = e,
						class: "input",
						type: "text"
					}, null, 512), [[D, u.bankName]])])
				]),
				e.customer && U(i) ? (X(), H("div", CP, [
					n("h3", null, G(U(y)("rechnungswerk", "SEPA-Mandate")), 1),
					n("p", wP, G(U(y)("rechnungswerk", "Mandate kommen über die Schnittstelle herein. Hier lassen sie sich ansehen und widerrufen.")), 1),
					R(yN, { customerId: e.customer.id }, null, 8, ["customerId"])
				])) : J("", !0),
				n("div", TP, [
					n("h3", null, G(U(y)("rechnungswerk", "Vorgaben für neue Rechnungen")), 1),
					n("div", EP, [n("label", eF, [n("span", null, G(U(y)("rechnungswerk", "Zahlungsziel (Tage)")), 1), Z(n("input", {
						"onUpdate:modelValue": a[16] ||= (e) => d.value = e,
						class: "input",
						type: "number",
						min: "0",
						inputmode: "numeric"
					}, null, 512), [[D, d.value]])]), n("label", tF, [n("span", null, G(U(y)("rechnungswerk", "Standard-Steuersatz")), 1), Z(n("select", {
						"onUpdate:modelValue": a[17] ||= (e) => f.value = e,
						class: "input"
					}, [n("option", nF, G(U(y)("rechnungswerk", "— keine Vorgabe —")), 1), (X(!0), H(I, null, l(U(r).rateOptions(f.value === "" ? null : Number(f.value)), (e) => (X(), H("option", {
						key: e.rateBp,
						value: String(e.rateBp)
					}, G(U(yv)(e.rateBp)), 9, rF))), 128))], 512), [[x, f.value]])])]),
					n("label", iF, [n("span", null, G(U(y)("rechnungswerk", "Notiz (intern, nicht auf der Rechnung)")), 1), Z(n("textarea", {
						"onUpdate:modelValue": a[18] ||= (e) => u.note = e,
						class: "input",
						rows: "2"
					}, null, 512), [[D, u.note]])])
				]),
				n("div", aF, [R(U(Y), { onClick: a[19] ||= (e) => t.$emit("close") }, {
					default: N(() => [V(G(U(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), R(U(Y), {
					variant: "primary",
					disabled: e.saving || !h.value,
					onClick: v
				}, {
					default: N(() => [V(G(U(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : J("", !0);
	}
}), [["__scopeId", "data-v-51384b8f"]]), sF = { class: "rw-view" }, cF = { class: "rw-view__head" }, lF = { class: "rw-view__actions" }, uF = {
	key: 2,
	class: "rw-table-wrap"
}, dF = { class: "rw-table" }, fF = ["onClick"], pF = { class: "rw-muted" }, mF = {
	key: 0,
	class: "rw-muted"
}, hF = { class: "rw-col-actions" }, gF = { class: "rw-actions" }, _F = { class: "rw-import" }, vF = { class: "rw-muted" }, yF = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "CustomersView",
	setup(e) {
		let t = e3(), r = T(!1), i = T(null), a = T(null), o = T(null), s = T(!1), c = T(""), u = T(""), d = T(!1), f = j(() => t.customers.filter((e) => e.id !== i.value?.id).map((e) => e.customerNumber.trim().toLowerCase()));
		function p(e, t) {
			u.value = e.message ?? t, console.error("[rechnungswerk] customers:", e);
		}
		_r(() => {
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
		return (e, p) => (X(), H("div", sF, [
			n("div", cF, [n("h2", null, G(U(y)("rechnungswerk", "Kunden")), 1), n("div", lF, [R(U(Y), { onClick: h }, {
				icon: N(() => [R(fN, { size: 20 })]),
				default: N(() => [V(" " + G(U(y)("rechnungswerk", "Aus Kontakten importieren")), 1)]),
				_: 1
			}), R(U(Y), {
				variant: "primary",
				onClick: m
			}, {
				icon: N(() => [R(Sg, { size: 20 })]),
				default: N(() => [V(" " + G(U(y)("rechnungswerk", "Neuer Kunde")), 1)]),
				_: 1
			})])]),
			u.value ? (X(), z(U($), {
				key: 0,
				type: "error",
				text: u.value
			}, null, 8, ["text"])) : J("", !0),
			!U(t).loading && U(t).customers.length === 0 ? (X(), z(U(ve), {
				key: 1,
				name: U(y)("rechnungswerk", "Noch keine Kunden"),
				description: U(y)("rechnungswerk", "Lege Kunden an oder übernimm sie aus deinen Nextcloud-Kontakten, um sie schnell in Rechnungen auszuwählen.")
			}, {
				icon: N(() => [R(rd, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : U(t).customers.length > 0 ? (X(), H("div", uF, [n("table", dF, [n("thead", null, [n("tr", null, [
				n("th", null, G(U(y)("rechnungswerk", "Kundennr.")), 1),
				n("th", null, G(U(y)("rechnungswerk", "Kunde")), 1),
				n("th", null, G(U(y)("rechnungswerk", "Ort")), 1),
				p[5] ||= n("th", { class: "num" }, null, -1)
			])]), n("tbody", null, [(X(!0), H(I, null, l(U(t).customers, (e) => (X(), H("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => function(e) {
					i.value = e, a.value = null, r.value = !0;
				}(e)
			}, [
				n("td", pF, G(e.customerNumber), 1),
				n("td", null, [V(G(e.name) + " ", 1), e.contactPerson || e.vatId ? (X(), H("div", mF, G([e.contactPerson, e.vatId].filter(Boolean).join(" · ")), 1)) : J("", !0)]),
				n("td", null, G([e.postalCode, e.city].filter(Boolean).join(" ")), 1),
				n("td", hF, [n("div", gF, [R(U(Y), {
					variant: "tertiary",
					"aria-label": U(y)("rechnungswerk", "Löschen"),
					title: U(y)("rechnungswerk", "Löschen"),
					onClick: L((t) => function(e) {
						o.value = e;
					}(e), ["stop"])
				}, {
					icon: N(() => [R(u2, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, fF))), 128))])])])) : J("", !0),
			R(oF, {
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
			s.value ? (X(), z(U(gr), {
				key: 3,
				name: U(y)("rechnungswerk", "Aus Nextcloud-Kontakten übernehmen"),
				onKeydown: p[2] ||= E((e) => U(bm)(e, () => s.value = !1), ["esc"]),
				onClose: p[3] ||= (e) => s.value = !1
			}, {
				default: N(() => [n("div", _F, [n("p", vF, G(U(y)("rechnungswerk", "Einmaliger Import als Kopie – danach ist der Kunde unabhängig in RechnungsWerk. Kein automatischer Abgleich.")), 1), R(g4, {
					modelValue: c.value,
					"onUpdate:modelValue": p[1] ||= (e) => c.value = e,
					onSelect: g
				}, null, 8, ["modelValue"])])]),
				_: 1
			}, 8, ["name"])) : J("", !0),
			R(w6, {
				open: o.value !== null,
				name: U(y)("rechnungswerk", "Kunde löschen"),
				message: o.value ? U(y)("rechnungswerk", "„{name}“ wirklich löschen?", { name: o.value.name }) : "",
				confirmLabel: U(y)("rechnungswerk", "Löschen"),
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
}), [["__scopeId", "data-v-1eff74a5"]]), bF = {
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
}, xF = ["aria-hidden", "aria-label"], SF = [
	"fill",
	"width",
	"height"
], CF = { key: 0 }, wF = /*#__PURE__*/ Q(bF, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", CF, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z" }, null, -1)], 8, SF))], 16, xF);
}]]), TF = {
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
}, EF = ["aria-hidden", "aria-label"], eI = [
	"fill",
	"width",
	"height"
], tI = { key: 0 }, nI = /*#__PURE__*/ Q(TF, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", tI, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" }, null, -1)], 8, eI))], 16, EF);
}]]), rI = {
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
}, iI = ["aria-hidden", "aria-label"], aI = [
	"fill",
	"width",
	"height"
], oI = { key: 0 }, sI = /*#__PURE__*/ Q(rI, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", oI, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M2,3H22C23.05,3 24,3.95 24,5V19C24,20.05 23.05,21 22,21H2C0.95,21 0,20.05 0,19V5C0,3.95 0.95,3 2,3M14,6V7H22V6H14M14,8V9H21.5L22,9V8H14M14,10V11H21V10H14M8,13.91C6,13.91 2,15 2,17V18H14V17C14,15 10,13.91 8,13.91M8,6A3,3 0 0,0 5,9A3,3 0 0,0 8,12A3,3 0 0,0 11,9A3,3 0 0,0 8,6Z" }, null, -1)], 8, aI))], 16, iI);
}]]), cI = {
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
}, lI = ["aria-hidden", "aria-label"], uI = [
	"fill",
	"width",
	"height"
], dI = { key: 0 }, fI = /*#__PURE__*/ Q(cI, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", dI, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M17.5 15.5C17.5 16.61 16.61 17.5 15.5 17.5S13.5 16.61 13.5 15.5 14.4 13.5 15.5 13.5 17.5 14.4 17.5 15.5M8.5 13.5C7.4 13.5 6.5 14.4 6.5 15.5S7.4 17.5 8.5 17.5 10.5 16.61 10.5 15.5 9.61 13.5 8.5 13.5M23 15V18C23 18.55 22.55 19 22 19H21V20C21 21.11 20.11 22 19 22H5C3.9 22 3 21.11 3 20V19H2C1.45 19 1 18.55 1 18V15C1 14.45 1.45 14 2 14H3C3 10.13 6.13 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2S14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C17.87 7 21 10.13 21 14H22C22.55 14 23 14.45 23 15M21 16H19V14C19 11.24 16.76 9 14 9H10C7.24 9 5 11.24 5 14V16H3V17H5V20H19V17H21V16Z" }, null, -1)], 8, uI))], 16, lI);
}]]), pI = ["aria-label"], mI = { class: "rw-subnav__group" }, hI = ["aria-current", "onClick"], gI = /* @__PURE__ */ W({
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
			"aria-label": e.ariaLabel || U(y)("rechnungswerk", "Bereiche")
		}, [(X(!0), H(I, null, l(e.groups, (t) => (X(), H(I, { key: t.label }, [n("div", mI, G(t.label), 1), (X(!0), H(I, null, l(t.items, (t) => (X(), H("button", {
			key: t.key,
			type: "button",
			class: q(["rw-subnav__item", { "rw-subnav__item--active": e.modelValue === t.key }]),
			"aria-current": e.modelValue === t.key ? "page" : void 0,
			onClick: (e) => r("update:modelValue", t.key)
		}, [(X(), z(f(t.icon), { size: 18 })), V(" " + G(t.label), 1)], 10, hI))), 128))], 64))), 128))], 8, pI));
	}
}), _I = class extends Error {
	constructor() {
		super(y("rechnungswerk", "Die Passwortbestätigung wurde abgebrochen.")), this.name = "PasswordConfirmationCancelled";
	}
};
async function vI() {
	let e = globalThis.OC?.PasswordConfirmation;
	e?.requirePasswordConfirmation !== void 0 && await new Promise((t, n) => {
		e.requirePasswordConfirmation(t, {}, () => n(new _I()));
	});
}
// src/api/mcpKeys.ts
var yI = se("/apps/rechnungswerk/api/v1/mcp/keys"), bI = {
	async list() {
		return (await lr.get(yI)).data;
	},
	async create(e, t) {
		return await vI(), (await lr.post(yI, {
			name: e,
			readOnly: t
		})).data;
	},
	async revoke(e) {
		await lr.delete(`${yI}/${e}`);
	}
};
// src/utils/mcpUi.ts
async function xI(e) {
	try {
		await navigator.clipboard.writeText(e), rn(y("rechnungswerk", "In die Zwischenablage kopiert"));
	} catch {
		mn(y("rechnungswerk", "Kopieren nicht möglich, bitte manuell markieren"));
	}
}
function SI(e) {
	return e == null ? "" : (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString(k(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
	});
}
// src/components/McpKeysSettings.vue?vue&type=script&setup=true&lang.ts
var CI = { class: "mcp-keys" }, wI = { class: "mcp-keys__hint" }, TI = { class: "mcp-keys__block" }, EI = {
	class: "mcp-keys__label",
	for: "mcp-keys-url"
}, eL = { class: "mcp-keys__row" }, tL = { class: "mcp-keys__subheading" }, nL = { class: "mcp-keys__row" }, rL = { class: "mcp-keys__block" }, iL = {
	class: "mcp-keys__label",
	for: "mcp-keys-name"
}, aL = { class: "mcp-keys__hint" }, oL = { class: "mcp-keys__subheading" }, sL = {
	key: 4,
	class: "mcp-keys__hint"
}, cL = {
	key: 5,
	class: "mcp-keys__scroll"
}, lL = { class: "mcp-keys__table" }, uL = { scope: "col" }, dL = { scope: "col" }, fL = { scope: "col" }, pL = { scope: "col" }, mL = { class: "hidden-visually" }, hL = { scope: "row" }, gL = { class: "mcp-keys__sub" }, _L = { class: "mcp-keys__sub" }, vL = {
	key: 0,
	class: "mcp-keys__expired"
}, yL = { class: "mcp-keys__hint" }, bL = { class: "mcp-keys__subheading" }, xL = { class: "mcp-keys__hint" }, SL = { class: "mcp-keys__code" }, CL = { class: "mcp-keys__code" }, wL = { class: "mcp-keys__hint" }, TL = { key: 0 }, EL = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
				t.value = await bI.list();
			} catch {
				mn(y("rechnungswerk", "Die Liste konnte nicht aktualisiert werden."));
			}
		}
		async function g() {
			if (!(r.value || o.value.trim() === "")) {
				r.value = !0, a.value = "";
				try {
					let e = await bI.create(o.value.trim(), s.value);
					c.value = e.token, o.value = "", s.value = !1, await h();
				} catch (e) {
					let { status: t, message: n } = m(e);
					e instanceof _I ? a.value = e.message : t !== void 0 && [
						400,
						402,
						403,
						409
					].includes(t) && n ? a.value = n : mn(y("rechnungswerk", "Schlüssel konnte nicht erzeugt werden"));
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
					await bI.revoke(e.id), u.value = null, await h();
				} catch {
					mn(y("rechnungswerk", "Schlüssel konnte nicht widerrufen werden"));
				} finally {
					r.value = !1;
				}
			}
		}
		return _r(async function() {
			try {
				t.value = await bI.list();
			} catch (e) {
				let { status: t, message: n } = m(e);
				i.value = t === 403 && n ? n : y("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}), ft(() => {
			c.value = "";
		}), (e, m) => (X(), H("div", CI, [
			n("p", wI, G(U(y)("rechnungswerk", "Ein KI-Werkzeug wie Claude Code oder Cursor arbeitet mit deinem Schlüssel in deinem Namen. Es sieht und darf genau das, was du in RechnungsWerk siehst und darfst. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			i.value ? (X(), z(U($), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : J("", !0),
			t.value ? (X(), H(I, { key: 1 }, [
				t.value.licensed ? t.value.enabled ? J("", !0) : (X(), z(U($), {
					key: 1,
					type: "info",
					text: U(y)("rechnungswerk", "Der KI-Zugriff ist noch nicht eingeschaltet. Bitte deine Administration, ihn in der Verwaltung freizugeben.")
				}, null, 8, ["text"])) : (X(), z(U($), {
					key: 0,
					type: "info"
				}, {
					default: N(() => [n("p", null, G(U(y)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von KI-Werkzeugen ab.")), 1), R(px)]),
					_: 1
				})),
				n("div", TI, [n("label", EI, G(U(y)("rechnungswerk", "Server-Adresse")), 1), n("div", eL, [R(U(_n), {
					id: "mcp-keys-url",
					modelValue: t.value.url,
					labelOutside: !0,
					label: U(y)("rechnungswerk", "Server-Adresse"),
					readonly: ""
				}, null, 8, ["modelValue", "label"]), R(U(Y), {
					disabled: t.value.url === "",
					onClick: m[0] ||= (e) => U(xI)(t.value.url)
				}, {
					default: N(() => [V(G(U(y)("rechnungswerk", "Kopieren")), 1)]),
					_: 1
				}, 8, ["disabled"])])]),
				n("h4", tL, G(U(y)("rechnungswerk", "Neuen Schlüssel erzeugen")), 1),
				c.value === "" ? J("", !0) : (X(), z(U($), {
					key: 2,
					type: "success"
				}, {
					default: N(() => [n("p", null, G(U(y)("rechnungswerk", "Kopiere den Schlüssel jetzt. Er wird nur dieses eine Mal angezeigt.")), 1), n("div", nL, [
						R(U(_n), {
							modelValue: c.value,
							labelOutside: !0,
							label: U(y)("rechnungswerk", "Neuer Schlüssel"),
							readonly: ""
						}, null, 8, ["modelValue", "label"]),
						R(U(Y), { onClick: m[1] ||= (e) => U(xI)(c.value) }, {
							default: N(() => [V(G(U(y)("rechnungswerk", "Kopieren")), 1)]),
							_: 1
						}),
						R(U(Y), { onClick: m[2] ||= (e) => c.value = "" }, {
							default: N(() => [V(G(U(y)("rechnungswerk", "Schließen")), 1)]),
							_: 1
						})
					])]),
					_: 1
				})),
				a.value ? (X(), z(U($), {
					key: 3,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : J("", !0),
				n("div", rL, [n("label", iL, G(U(y)("rechnungswerk", "Name des Schlüssels")), 1), R(U(_n), {
					id: "mcp-keys-name",
					modelValue: o.value,
					"onUpdate:modelValue": m[3] ||= (e) => o.value = e,
					class: "mcp-keys__name",
					labelOutside: !0,
					label: U(y)("rechnungswerk", "Name des Schlüssels"),
					placeholder: U(y)("rechnungswerk", "z. B. Claude Code auf dem Laptop"),
					maxlength: 64,
					disabled: r.value,
					onKeydown: E(g, ["enter"])
				}, null, 8, [
					"modelValue",
					"label",
					"placeholder",
					"disabled"
				])]),
				R(U(En), {
					modelValue: s.value,
					"onUpdate:modelValue": m[4] ||= (e) => s.value = e,
					type: "switch",
					disabled: r.value
				}, {
					default: N(() => [V(G(U(y)("rechnungswerk", "Nur lesen")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				n("p", aL, G(U(y)("rechnungswerk", "Das Werkzeug kann dann nichts ändern.")), 1),
				R(U(Y), {
					variant: "primary",
					disabled: r.value || o.value.trim() === "",
					onClick: g
				}, {
					default: N(() => [V(G(U(y)("rechnungswerk", "Schlüssel erzeugen")), 1)]),
					_: 1
				}, 8, ["disabled"]),
				n("h4", oL, G(U(y)("rechnungswerk", "Deine Schlüssel")), 1),
				t.value.keys.length === 0 ? (X(), H("p", sL, G(U(y)("rechnungswerk", "Du hast noch keinen Schlüssel.")), 1)) : (X(), H("div", cL, [n("table", lL, [n("thead", null, [n("tr", null, [
					n("th", uL, G(U(y)("rechnungswerk", "Name")), 1),
					n("th", dL, G(U(y)("rechnungswerk", "Läuft ab")), 1),
					n("th", fL, G(U(y)("rechnungswerk", "Zuletzt benutzt")), 1),
					n("th", pL, [n("span", mL, G(U(y)("rechnungswerk", "Aktionen")), 1)])
				])]), n("tbody", null, [(X(!0), H(I, null, l(t.value.keys, (e) => (X(), H("tr", { key: e.id }, [
					n("th", hL, [
						V(G(e.name) + " ", 1),
						n("span", gL, G(e.readOnly ? U(y)("rechnungswerk", "Nur lesen") : U(y)("rechnungswerk", "Lesen und schreiben")), 1),
						n("span", _L, G(U(y)("rechnungswerk", "Erstellt")) + " " + G(U(SI)(e.createdAt)), 1)
					]),
					n("td", null, [e.expired ? (X(), H("span", vL, G(U(y)("rechnungswerk", "Abgelaufen")), 1)) : (X(), H(I, { key: 1 }, [V(G(U(SI)(e.expiresAt)), 1)], 64))]),
					n("td", null, G(e.lastUsedAt === null ? U(y)("rechnungswerk", "Noch nie") : U(SI)(e.lastUsedAt)), 1),
					n("td", null, [R(U(Y), {
						disabled: r.value,
						onClick: (t) => u.value = e
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Widerrufen")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])])
				]))), 128))])])])),
				n("p", yL, G(U(y)("rechnungswerk", "Höchstens {count} gültige Schlüssel gleichzeitig.", { count: String(t.value.maxKeys) })) + " " + G(U(y)("rechnungswerk", "Gültigkeit eines neuen Schlüssels in Tagen: {days}", { days: String(t.value.keyDays) })), 1),
				n("h4", bL, G(U(y)("rechnungswerk", "Werkzeug einrichten")), 1),
				n("p", xL, G(U(y)("rechnungswerk", "Ersetze {placeholder} durch den Schlüssel, den du oben erzeugt hast.", { placeholder: d.value })), 1),
				m[7] ||= n("h5", { class: "mcp-keys__tool" }, " Claude Code ", -1),
				n("pre", SL, G(f.value), 1),
				m[8] ||= n("h5", { class: "mcp-keys__tool" }, " Cursor (~/.cursor/mcp.json) ", -1),
				n("pre", CL, G(p.value), 1),
				m[9] ||= n("h5", { class: "mcp-keys__tool" }, " claude.ai ", -1),
				n("p", wL, G(U(y)("rechnungswerk", "claude.ai verbindet sich ohne Schlüssel über die Anmeldung mit deinem Nextcloud-Konto, wenn deine Administration das eingerichtet hat.")), 1)
			], 64)) : J("", !0),
			R(U(yn), {
				open: u.value !== null,
				name: U(y)("rechnungswerk", "Schlüssel widerrufen?"),
				size: "normal",
				"onUpdate:open": m[6] ||= (e) => u.value = null
			}, {
				actions: N(() => [R(U(Y), {
					disabled: r.value,
					onClick: m[5] ||= (e) => u.value = null
				}, {
					default: N(() => [V(G(U(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}, 8, ["disabled"]), R(U(Y), {
					variant: "error",
					disabled: r.value,
					onClick: _
				}, {
					default: N(() => [V(G(U(y)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				default: N(() => [u.value === null ? J("", !0) : (X(), H("p", TL, G(U(y)("rechnungswerk", "Schlüssel „{name}“ widerrufen? Werkzeuge mit diesem Schlüssel verlieren sofort den Zugriff.", { name: u.value.name })), 1))]),
				_: 1
			}, 8, ["open", "name"])
		]));
	}
}), [["__scopeId", "data-v-697b0cdb"]]), eR = { class: "rw-view rw-view--narrow" }, tR = { class: "rw-mysettings-title" }, nR = {
	key: 1,
	class: "rw-settingspage"
}, rR = { class: "rw-settingspage__content" }, iR = { class: "rw-section" }, aR = { class: "rw-hint" }, oR = { class: "rw-form-row" }, sR = { class: "rw-field" }, cR = { class: "rw-field" }, lR = { class: "rw-field" }, uR = { class: "rw-mysettings-actions" }, dR = { class: "rw-section" }, fR = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "MyContactView",
	setup(e) {
		let t = T(null), r = T(""), i = T(""), a = T(!1), o = T("ansprechpartner"), s = [{
			label: y("rechnungswerk", "Persönlich"),
			items: [{
				key: "ansprechpartner",
				label: y("rechnungswerk", "Ansprechpartner"),
				icon: sI
			}, {
				key: "ki",
				label: y("rechnungswerk", "KI-Zugriff"),
				icon: fI
			}]
		}];
		_r(async () => {
			try {
				t.value = await x7();
			} catch (e) {
				r.value = e.message ?? y("rechnungswerk", "Laden fehlgeschlagen");
			}
		});
		async function c() {
			r.value = "";
			try {
				let e = await u4();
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
					t.value = await S7(t.value), i.value = y("rechnungswerk", "Gespeichert.");
				} catch (e) {
					r.value = e.message ?? y("rechnungswerk", "Speichern fehlgeschlagen");
				} finally {
					a.value = !1;
				}
			}
		}
		return (e, u) => (X(), H("div", eR, [
			n("h2", tR, G(U(y)("rechnungswerk", "Einstellungen")), 1),
			r.value ? (X(), z(U($), {
				key: 0,
				type: "error",
				text: r.value
			}, null, 8, ["text"])) : J("", !0),
			t.value ? (X(), H("div", nR, [R(gI, {
				groups: s,
				modelValue: o.value,
				ariaLabel: U(y)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": u[0] ||= (e) => o.value = e
			}, null, 8, ["modelValue", "ariaLabel"]), n("div", rR, [Z(n("section", iR, [
				n("h3", null, G(U(y)("rechnungswerk", "Ansprechpartner")), 1),
				n("p", aR, G(U(y)("rechnungswerk", "Diese Kontaktdaten füllen deine neuen Rechnungen automatisch vor (nur für dich). Ohne Angabe greift der zentrale Firmenkontakt. Pro Rechnung bleibt eine Änderung möglich.")), 1),
				i.value ? (X(), z(U($), {
					key: 0,
					type: "success",
					text: i.value
				}, null, 8, ["text"])) : J("", !0),
				n("div", oR, [
					n("label", sR, [n("span", null, G(U(y)("rechnungswerk", "Name")), 1), Z(n("input", {
						"onUpdate:modelValue": u[1] ||= (e) => t.value.person = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, t.value.person]])]),
					n("label", cR, [n("span", null, G(U(y)("rechnungswerk", "Telefon")), 1), Z(n("input", {
						"onUpdate:modelValue": u[2] ||= (e) => t.value.phone = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, t.value.phone]])]),
					n("label", lR, [n("span", null, G(U(y)("rechnungswerk", "E-Mail")), 1), Z(n("input", {
						"onUpdate:modelValue": u[3] ||= (e) => t.value.email = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[D, t.value.email]])])
				]),
				n("div", uR, [R(U(Y), {
					variant: "primary",
					disabled: a.value,
					onClick: l
				}, {
					icon: N(() => [R(wF, { size: 20 })]),
					default: N(() => [V(" " + G(U(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"]), R(U(Y), {
					variant: "tertiary",
					onClick: c
				}, {
					icon: N(() => [R(nI, { size: 20 })]),
					default: N(() => [V(" " + G(U(y)("rechnungswerk", "Aus meinem Nextcloud-Konto übernehmen")), 1)]),
					_: 1
				})])
			], 512), [[Tn, o.value === "ansprechpartner"]]), Z(n("section", dR, [n("h3", null, G(U(y)("rechnungswerk", "KI-Zugriff")), 1), R(EL)], 512), [[Tn, o.value === "ki"]])])])) : J("", !0)
		]));
	}
}), [["__scopeId", "data-v-214b5472"]]);
// node_modules/@ckpack/vue-color/libs/style-inject.es-746bb8ed.js
function pR(e, t) {
	t === void 0 && (t = {});
	var n = t.insertAt;
	if (e && typeof document < "u") {
		var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
		i.type = "text/css", n === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = e : i.appendChild(document.createTextNode(e));
	}
}
// node_modules/@ckpack/vue-color/libs/utils/compoent.js
var mR = function(e, t) {
	let { componentPrefix: n = "" } = t || {};
	e.component(`${n}${this.name}`, this);
}, hR = {}, gR = {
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
		return { "background-image": `url(${vR(this.white, this.grey, this.size)})` };
	} }
};
function _R(e, t, n) {
	if (typeof document > "u") return null;
	let r = document.createElement("canvas");
	r.width = r.height = n * 2;
	let i = r.getContext("2d");
	return i ? (i.fillStyle = e, i.fillRect(0, 0, r.width, r.height), i.fillStyle = t, i.fillRect(0, 0, n, n), i.translate(n, n), i.fillRect(0, 0, n, n), r.toDataURL()) : null;
}
function vR(e, t, n) {
	let r = `${e},${t},${n}`;
	if (hR[r]) return hR[r];
	let i = _R(e, t, n);
	return hR[r] = i, i;
}
pR(".vc-checkerboard{background-size:contain;bottom:0;left:0;position:absolute;right:0;top:0}"), gR.render = function(e, t, n, r, i, a) {
	return X(), H("div", {
		class: "vc-checkerboard",
		style: ht(a.bgStyle)
	}, null, 4);
}, gR.__file = "src/components/checkboard/checkboard.vue", gR.install = mR;
// node_modules/@ckpack/vue-color/libs/components/alpha/index.js
var yR = {
	name: "Alpha",
	components: { Checkboard: gR },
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
}, bR = { class: "vc-alpha" }, xR = { class: "vc-alpha-checkboard-wrap" }, SR = [/* @__PURE__ */ n("div", { class: "vc-alpha-picker" }, null, -1)];
pR(".vc-alpha,.vc-alpha-checkboard-wrap{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-checkboard-wrap{overflow:hidden}.vc-alpha-gradient{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-container{cursor:pointer;height:100%;margin:0 3px;position:relative;z-index:2}.vc-alpha-pointer{position:absolute;z-index:2}.vc-alpha-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), yR.render = function(e, t, r, i, a, o) {
	let s = Se("Checkboard");
	return X(), H("div", bR, [
		n("div", xR, [R(s)]),
		n("div", {
			class: "vc-alpha-gradient",
			style: ht({ background: o.gradientColor })
		}, null, 4),
		n("div", {
			ref: "container",
			class: "vc-alpha-container",
			onMousedown: t[0] ||= (...e) => o.handleMouseDown && o.handleMouseDown(...e),
			onTouchmove: t[1] ||= (...e) => o.handleChange && o.handleChange(...e),
			onTouchstart: t[2] ||= (...e) => o.handleChange && o.handleChange(...e)
		}, [n("div", {
			class: "vc-alpha-pointer",
			style: ht({ left: `${o.colors.a * 100}%` })
		}, SR, 4)], 544)
	]);
}, yR.__file = "src/components/alpha/alpha.vue", yR.install = mR;
// node_modules/@ctrl/tinycolor/dist/module/util.js
function CR(e, t) {
	var n, r;
	typeof (n = e) == "string" && n.indexOf(".") !== -1 && parseFloat(n) === 1 && (e = "100%");
	var i = typeof (r = e) == "string" && r.indexOf("%") !== -1;
	return e = t === 360 ? e : Math.min(t, Math.max(0, parseFloat(e))), i && (e = parseInt(String(e * t), 10) / 100), Math.abs(e - t) < 1e-6 ? 1 : e = t === 360 ? (e < 0 ? e % t + t : e % t) / parseFloat(String(t)) : e % t / parseFloat(String(t));
}
function wR(e) {
	return Math.min(1, Math.max(0, e));
}
function TR(e) {
	return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e;
}
function ER(e) {
	return e <= 1 ? `${Number(e) * 100}%` : e;
}
function ez(e) {
	return e.length === 1 ? "0" + e : String(e);
}
function tz(e, t, n) {
	e = CR(e, 255), t = CR(t, 255), n = CR(n, 255);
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
function nz(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * (6 * n) : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function rz(e, t, n) {
	var r, i, a;
	if (e = CR(e, 360), t = CR(t, 100), n = CR(n, 100), t === 0) r = a = i = n;
	else {
		var o = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - o;
		r = nz(s, o, e + 1 / 3), i = nz(s, o, e), a = nz(s, o, e - 1 / 3);
	}
	return {
		r: r * 255,
		g: i * 255,
		b: a * 255
	};
}
function iz(e, t, n) {
	e = CR(e, 255), t = CR(t, 255), n = CR(n, 255);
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
function az(e, t, n) {
	e = CR(e, 360) * 6, t = CR(t, 100), n = CR(n, 100);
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
function oz(e, t, n, r) {
	var i = [
		ez(Math.round(e).toString(16)),
		ez(Math.round(t).toString(16)),
		ez(Math.round(n).toString(16))
	];
	return r && i[0].startsWith(i[0].charAt(1)) && i[1].startsWith(i[1].charAt(1)) && i[2].startsWith(i[2].charAt(1)) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) : i.join("");
}
function sz(e, t, n, r, i) {
	var a = [
		ez(Math.round(e).toString(16)),
		ez(Math.round(t).toString(16)),
		ez(Math.round(n).toString(16)),
		ez(function(e) {
			return Math.round(parseFloat(e) * 255).toString(16);
		}(r))
	];
	return i && a[0].startsWith(a[0].charAt(1)) && a[1].startsWith(a[1].charAt(1)) && a[2].startsWith(a[2].charAt(1)) && a[3].startsWith(a[3].charAt(1)) ? a[0].charAt(0) + a[1].charAt(0) + a[2].charAt(0) + a[3].charAt(0) : a.join("");
}
function cz(e) {
	return lz(e) / 255;
}
function lz(e) {
	return parseInt(e, 16);
}
// node_modules/@ctrl/tinycolor/dist/module/css-color-names.js
var uz = {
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
function dz(e) {
	var t = {
		r: 0,
		g: 0,
		b: 0
	}, n = 1, r = null, i = null, a = null, o = !1, s = !1;
	return typeof e == "string" && (e = gz(e)), typeof e == "object" && (_z(e.r) && _z(e.g) && _z(e.b) ? (t = function(e, t, n) {
		return {
			r: CR(e, 255) * 255,
			g: CR(t, 255) * 255,
			b: CR(n, 255) * 255
		};
	}(e.r, e.g, e.b), o = !0, s = String(e.r).substr(-1) === "%" ? "prgb" : "rgb") : _z(e.h) && _z(e.s) && _z(e.v) ? (r = ER(e.s), i = ER(e.v), t = az(e.h, r, i), o = !0, s = "hsv") : _z(e.h) && _z(e.s) && _z(e.l) && (r = ER(e.s), a = ER(e.l), t = rz(e.h, r, a), o = !0, s = "hsl"), Object.prototype.hasOwnProperty.call(e, "a") && (n = e.a)), n = TR(n), {
		ok: o,
		format: e.format || s,
		r: Math.min(255, Math.max(t.r, 0)),
		g: Math.min(255, Math.max(t.g, 0)),
		b: Math.min(255, Math.max(t.b, 0)),
		a: n
	};
}
var fz = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)", pz = `[\\s|\\(]+(${fz})[,|\\s]+(${fz})[,|\\s]+(${fz})\\s*\\)?`, mz = `[\\s|\\(]+(${fz})[,|\\s]+(${fz})[,|\\s]+(${fz})[,|\\s]+(${fz})\\s*\\)?`, hz = {
	CSS_UNIT: new RegExp(fz),
	rgb: RegExp("rgb" + pz),
	rgba: RegExp("rgba" + mz),
	hsl: RegExp("hsl" + pz),
	hsla: RegExp("hsla" + mz),
	hsv: RegExp("hsv" + pz),
	hsva: RegExp("hsva" + mz),
	hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
	hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
};
function gz(e) {
	if ((e = e.trim().toLowerCase()).length === 0) return !1;
	var t = !1;
	if (uz[e]) e = uz[e], t = !0;
	else if (e === "transparent") return {
		r: 0,
		g: 0,
		b: 0,
		a: 0,
		format: "name"
	};
	var n = hz.rgb.exec(e);
	return n ? {
		r: n[1],
		g: n[2],
		b: n[3]
	} : (n = hz.rgba.exec(e)) ? {
		r: n[1],
		g: n[2],
		b: n[3],
		a: n[4]
	} : (n = hz.hsl.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3]
	} : (n = hz.hsla.exec(e)) ? {
		h: n[1],
		s: n[2],
		l: n[3],
		a: n[4]
	} : (n = hz.hsv.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3]
	} : (n = hz.hsva.exec(e)) ? {
		h: n[1],
		s: n[2],
		v: n[3],
		a: n[4]
	} : (n = hz.hex8.exec(e)) ? {
		r: lz(n[1]),
		g: lz(n[2]),
		b: lz(n[3]),
		a: cz(n[4]),
		format: t ? "name" : "hex8"
	} : (n = hz.hex6.exec(e)) ? {
		r: lz(n[1]),
		g: lz(n[2]),
		b: lz(n[3]),
		format: t ? "name" : "hex"
	} : (n = hz.hex4.exec(e)) ? {
		r: lz(n[1] + n[1]),
		g: lz(n[2] + n[2]),
		b: lz(n[3] + n[3]),
		a: cz(n[4] + n[4]),
		format: t ? "name" : "hex8"
	} : (n = hz.hex3.exec(e)) ? {
		r: lz(n[1] + n[1]),
		g: lz(n[2] + n[2]),
		b: lz(n[3] + n[3]),
		format: t ? "name" : "hex"
	} : !1;
}
function _z(e) {
	return !!hz.CSS_UNIT.exec(String(e));
}
// node_modules/@ctrl/tinycolor/dist/module/index.js
var vz = function() {
	function e(t, n) {
		var r;
		if (t === void 0 && (t = ""), n === void 0 && (n = {}), t instanceof e) return t;
		typeof t == "number" && (t = (r = t, {
			r: r >> 16,
			g: (r & 65280) >> 8,
			b: r & 255
		})), this.originalInput = t;
		var i = dz(t);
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
		return this.a = TR(e), this.roundA = Math.round(100 * this.a) / 100, this;
	}, e.prototype.isMonochrome = function() {
		return this.toHsl().s === 0;
	}, e.prototype.toHsv = function() {
		var e = iz(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			v: e.v,
			a: this.a
		};
	}, e.prototype.toHsvString = function() {
		var e = iz(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.v * 100);
		return this.a === 1 ? `hsv(${t}, ${n}%, ${r}%)` : `hsva(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHsl = function() {
		var e = tz(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			l: e.l,
			a: this.a
		};
	}, e.prototype.toHslString = function() {
		var e = tz(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.l * 100);
		return this.a === 1 ? `hsl(${t}, ${n}%, ${r}%)` : `hsla(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHex = function(e) {
		return e === void 0 && (e = !1), oz(this.r, this.g, this.b, e);
	}, e.prototype.toHexString = function(e) {
		return e === void 0 && (e = !1), "#" + this.toHex(e);
	}, e.prototype.toHex8 = function(e) {
		return e === void 0 && (e = !1), sz(this.r, this.g, this.b, this.a, e);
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
			return `${Math.round(CR(e, 255) * 100)}%`;
		};
		return {
			r: e(this.r),
			g: e(this.g),
			b: e(this.b),
			a: this.a
		};
	}, e.prototype.toPercentageRgbString = function() {
		var e = function(e) {
			return Math.round(CR(e, 255) * 100);
		};
		return this.a === 1 ? `rgb(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%)` : `rgba(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%, ${this.roundA})`;
	}, e.prototype.toName = function() {
		if (this.a === 0) return "transparent";
		if (this.a < 1) return !1;
		for (var e = "#" + oz(this.r, this.g, this.b, !1), t = 0, n = Object.entries(uz); t < n.length; t++) {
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
		return n.l += t / 100, n.l = wR(n.l), new e(n);
	}, e.prototype.brighten = function(t) {
		t === void 0 && (t = 10);
		var n = this.toRgb();
		return n.r = Math.max(0, Math.min(255, n.r - Math.round(255 * -(t / 100)))), n.g = Math.max(0, Math.min(255, n.g - Math.round(255 * -(t / 100)))), n.b = Math.max(0, Math.min(255, n.b - Math.round(255 * -(t / 100)))), new e(n);
	}, e.prototype.darken = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.l -= t / 100, n.l = wR(n.l), new e(n);
	}, e.prototype.tint = function(e) {
		return e === void 0 && (e = 10), this.mix("white", e);
	}, e.prototype.shade = function(e) {
		return e === void 0 && (e = 10), this.mix("black", e);
	}, e.prototype.desaturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s -= t / 100, n.s = wR(n.s), new e(n);
	}, e.prototype.saturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s += t / 100, n.s = wR(n.s), new e(n);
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
function yz(...e) {
	return new vz(...e);
}
function bz(e, t) {
	let n = e && e.a, r;
	(r = e && e.hsl ? yz(e.hsl) : e && e.hex && e.hex.length > 0 ? yz(e.hex) : e && e.hsv ? yz(e.hsv) : e && e.rgba ? yz(e.rgba) : e && e.rgb ? yz(e.rgb) : yz(e)) && (r._a === void 0 || r._a === null) && r.setAlpha(n || r.getAlpha());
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
var xz = {
	model: {
		prop: "modelValue",
		event: "update:modelValue"
	},
	props: ["modelValue"],
	data() {
		return { val: bz(this.modelValue) };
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
		this.val = bz(e);
	} },
	methods: {
		colorChange(e, t) {
			this.oldHue = this.colors.hsl.h, this.colors = bz(e, t || this.oldHue);
		},
		isValidHex(e) {
			return yz(e).isValid;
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
			return yz(e).getAlpha() === 0;
		}
	}
}, Sz = {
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
}, Cz = { class: "vc-editable-input" }, wz = ["aria-labelledby"], Tz = ["id", "for"], Ez = { class: "vc-input__desc" };
pR(".vc-editable-input{position:relative}.vc-input__input{border:0;outline:none;padding:0}.vc-input__label{text-transform:capitalize}"), Sz.render = function(e, t, r, i, a, o) {
	return X(), H("div", Cz, [
		Z(n("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.val = e,
			"aria-labelledby": o.labelId,
			class: "vc-input__input",
			onKeydown: t[1] ||= (...e) => o.handleKeyDown && o.handleKeyDown(...e),
			onInput: t[2] ||= (...e) => o.update && o.update(...e)
		}, null, 40, wz), [[D, o.val]]),
		n("span", {
			id: o.labelId,
			for: r.label,
			class: "vc-input__label"
		}, G(o.labelSpanText), 9, Tz),
		n("span", Ez, G(r.desc), 1)
	]);
}, Sz.__file = "src/components/editable-input/editable-input.vue", Sz.install = mR;
// node_modules/@ckpack/vue-color/libs/utils/utils.js
function eB(e, t, n) {
	return t < n ? e < t ? t : e > n ? n : e : e < n ? n : e > t ? t : e;
}
// node_modules/@ckpack/vue-color/libs/components/saturation/index.js
var tB = {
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
			let r = n.clientWidth, i = n.clientHeight, a = n.getBoundingClientRect().left + window.pageXOffset, o = n.getBoundingClientRect().top + window.pageYOffset, s = e.pageX || (e.touches ? e.touches[0].pageX : 0), c = e.pageY || (e.touches ? e.touches[0].pageY : 0), l = eB(s - a, 0, r), u = eB(c - o, 0, i), d = l / r, f = eB(-(u / i) + 1, 0, 1);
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
}, nB = /*#__PURE__*/ n("div", { class: "vc-saturation--white" }, null, -1), rB = /*#__PURE__*/ n("div", { class: "vc-saturation--black" }, null, -1), iB = [/* @__PURE__ */ n("div", { class: "vc-saturation-circle" }, null, -1)];
pR(".vc-saturation,.vc-saturation--black,.vc-saturation--white{bottom:0;cursor:pointer;left:0;position:absolute;right:0;top:0}.vc-saturation--white{background:linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.vc-saturation--black{background:linear-gradient(0deg,#000,transparent)}.vc-saturation-pointer{cursor:pointer;position:absolute}.vc-saturation-circle{border-radius:50%;box-shadow:0 0 0 1.5px #fff,inset 0 0 1px 1px rgba(0,0,0,.3),0 0 1px 2px rgba(0,0,0,.4);cursor:head;height:4px;transform:translate(-2px,-2px);width:4px}"), tB.render = function(e, t, r, i, a, o) {
	return X(), H("div", {
		ref: "container",
		class: "vc-saturation",
		style: ht({ background: o.bgColor }),
		onMousedown: t[0] ||= (...e) => o.handleMouseDown && o.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => o.handleChange && o.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => o.handleChange && o.handleChange(...e)
	}, [
		nB,
		rB,
		n("div", {
			class: "vc-saturation-pointer",
			style: ht({
				top: o.pointerTop,
				left: o.pointerLeft
			})
		}, iB, 4)
	], 36);
}, tB.__file = "src/components/saturation/saturation.vue", tB.install = mR;
// node_modules/@ckpack/vue-color/libs/components/hue/index.js
var aB = {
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
}, oB = ["aria-valuenow"], sB = [/* @__PURE__ */ n("div", { class: "vc-hue-picker" }, null, -1)];
pR(".vc-hue{border-radius:2px;bottom:0;left:0;position:absolute;right:0;top:0}.vc-hue--horizontal{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue--vertical{background:linear-gradient(0deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue-container{cursor:pointer;height:100%;margin:0 2px;position:relative}.vc-hue-pointer{position:absolute;z-index:2}.vc-hue-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), aB.render = function(e, t, r, i, a, o) {
	return X(), H("div", { class: q(["vc-hue", [o.directionClass]]) }, [n("div", {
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
		style: ht({
			top: o.pointerTop,
			left: o.pointerLeft
		}),
		role: "presentation"
	}, sB, 4)], 40, oB)], 2);
}, aB.__file = "src/components/hue/hue.vue", aB.install = mR;
// node_modules/@ckpack/vue-color/libs/components/chrome/index.js
var cB = {
	name: "Chrome",
	components: {
		Saturation: tB,
		Hue: aB,
		Alpha: yR,
		EdIn: Sz,
		Checkboard: gR
	},
	mixins: [xz],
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
}, lB = { class: "vc-chrome-saturation-wrap" }, uB = { class: "vc-chrome-body" }, dB = { class: "vc-chrome-controls" }, fB = { class: "vc-chrome-color-wrap" }, pB = ["aria-label"], mB = { class: "vc-chrome-sliders" }, hB = { class: "vc-chrome-hue-wrap" }, gB = {
	key: 0,
	class: "vc-chrome-alpha-wrap"
}, _B = {
	key: 0,
	class: "vc-chrome-fields-wrap"
}, vB = { class: "vc-chrome-fields" }, yB = { class: "vc-chrome-field" }, bB = { class: "vc-chrome-fields" }, xB = { class: "vc-chrome-field" }, SB = { class: "vc-chrome-field" }, CB = { class: "vc-chrome-field" }, wB = {
	key: 0,
	class: "vc-chrome-field"
}, TB = { class: "vc-chrome-fields" }, EB = { class: "vc-chrome-field" }, eV = { class: "vc-chrome-field" }, tV = { class: "vc-chrome-field" }, nV = {
	key: 0,
	class: "vc-chrome-field"
}, rV = { class: "vc-chrome-toggle-icon" }, iV = [/* @__PURE__ */ n("path", {
	fill: "#333",
	d: "M12,18.17L8.83,15L7.42,16.41L12,21L16.59,16.41L15.17,15M12,5.83L15.17,9L16.58,7.59L12,3L7.41,7.59L8.83,9L12,5.83Z"
}, null, -1)], aV = { class: "vc-chrome-toggle-icon-highlight" };
// node_modules/@nextcloud/vue/dist/chunks/colors.mjs
pR(".vc-chrome{background:#fff;background-color:#fff;border-radius:2px;box-shadow:0 0 2px rgba(0,0,0,.3),0 4px 8px rgba(0,0,0,.3);box-sizing:initial;font-family:Menlo;width:225px}.vc-chrome-controls{display:flex}.vc-chrome-color-wrap{position:relative;width:36px}.vc-chrome-active-color{border-radius:15px;height:30px;overflow:hidden;position:relative;width:30px;z-index:1}.vc-chrome-color-wrap .vc-checkerboard{background-size:auto;border-radius:15px;height:30px;width:30px}.vc-chrome-sliders{flex:1}.vc-chrome-fields-wrap{display:flex;padding-top:16px}.vc-chrome-fields{display:flex;flex:1;margin-left:-6px}.vc-chrome-field{padding-left:6px;width:100%}.vc-chrome-toggle-btn{position:relative;text-align:right;width:32px}.vc-chrome-toggle-icon{cursor:pointer;margin-right:-4px;margin-top:12px;position:relative;z-index:2}.vc-chrome-toggle-icon-highlight{background:#eee;border-radius:4px;height:28px;left:12px;position:absolute;top:10px;width:24px}.vc-chrome-hue-wrap{margin-bottom:8px}.vc-chrome-alpha-wrap,.vc-chrome-hue-wrap{height:10px;position:relative}.vc-chrome-alpha-wrap .vc-alpha-gradient,.vc-chrome-hue-wrap .vc-hue{border-radius:2px}.vc-chrome-alpha-wrap .vc-alpha-picker,.vc-chrome-hue-wrap .vc-hue-picker{background-color:#f8f8f8;border-radius:6px;box-shadow:0 1px 4px 0 rgba(0,0,0,.37);height:12px;transform:translate(-6px,-2px);width:12px}.vc-chrome-body{background-color:#fff;padding:16px 16px 12px}.vc-chrome-saturation-wrap{border-radius:2px 2px 0 0;overflow:hidden;padding-bottom:55%;position:relative;width:100%}.vc-chrome-saturation-wrap .vc-saturation-circle{height:12px;width:12px}.vc-chrome-fields .vc-input__input{border:none;border-radius:2px;box-shadow:inset 0 0 0 1px #dadada;color:#333;font-size:11px;height:21px;text-align:center;width:100%}.vc-chrome-fields .vc-input__label{color:#969696;display:block;font-size:11px;line-height:11px;margin-top:12px;text-align:center;text-transform:uppercase}.vc-chrome__disable-alpha .vc-chrome-active-color{height:18px;width:18px}.vc-chrome__disable-alpha .vc-chrome-color-wrap{width:30px}.vc-chrome__disable-alpha .vc-chrome-hue-wrap{margin-bottom:4px;margin-top:4px}"), cB.render = function(e, t, r, i, a, o) {
	let s = Se("Saturation"), c = Se("Checkboard"), l = Se("Hue"), u = Se("Alpha"), d = Se("EdIn");
	return X(), H("div", {
		role: "application",
		"aria-label": "Chrome color picker",
		class: q(["vc-chrome", [r.disableAlpha ? "vc-chrome__disable-alpha" : ""]])
	}, [n("div", lB, [R(s, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), n("div", uB, [n("div", dB, [n("div", fB, [n("div", {
		"aria-label": `current color is ${e.colors.hex}`,
		class: "vc-chrome-active-color",
		style: ht({ background: o.activeColor })
	}, null, 12, pB), r.disableAlpha ? J("v-if", !0) : (X(), z(c, { key: 0 }))]), n("div", mB, [n("div", hB, [R(l, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), r.disableAlpha ? J("v-if", !0) : (X(), H("div", gB, [R(u, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]))])]), r.disableFields ? J("v-if", !0) : (X(), H("div", _B, [
		Z(n("div", vB, [J(" hex "), n("div", yB, [o.hasAlpha ? J("v-if", !0) : (X(), z(d, {
			key: 0,
			label: "hex",
			value: e.colors.hex,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])), o.hasAlpha ? (X(), z(d, {
			key: 1,
			label: "hex",
			value: e.colors.hex8,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])) : J("v-if", !0)])], 512), [[Tn, a.fieldsIndex === "hex"]]),
		Z(n("div", bB, [
			J(" rgba "),
			n("div", xB, [R(d, {
				label: "r",
				value: e.colors.rgba.r,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", SB, [R(d, {
				label: "g",
				value: e.colors.rgba.g,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", CB, [R(d, {
				label: "b",
				value: e.colors.rgba.b,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? J("v-if", !0) : (X(), H("div", wB, [R(d, {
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
		], 512), [[Tn, ["rgb", "rgba"].includes(a.fieldsIndex)]]),
		Z(n("div", TB, [
			J(" hsla "),
			n("div", EB, [R(d, {
				label: "h",
				value: o.hsl.h,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", eV, [R(d, {
				label: "s",
				value: o.hsl.s,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", tV, [R(d, {
				label: "l",
				value: o.hsl.l,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? J("v-if", !0) : (X(), H("div", nV, [R(d, {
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
		], 512), [[Tn, ["hsl", "hsla"].includes(a.fieldsIndex)]]),
		J(" btn "),
		n("div", {
			class: "vc-chrome-toggle-btn",
			role: "button",
			"aria-label": "Change another color definition",
			onClick: t[3] ||= (...e) => o.toggleViews && o.toggleViews(...e)
		}, [n("div", rV, [(X(), H("svg", {
			style: {
				width: "24px",
				height: "24px"
			},
			viewBox: "0 0 24 24",
			onMouseover: t[0] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseenter: t[1] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseout: t[2] ||= (...e) => o.hideHighlight && o.hideHighlight(...e)
		}, iV, 32))]), Z(n("div", aV, null, 512), [[Tn, a.highlight]])]),
		J(" btn ")
	]))])], 2);
}, cB.__file = "src/components/chrome/chrome.vue", cB.install = mR, ct(cn);
var oV = class {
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
}, sV = new oV(182, 70, 157, A("Purple")), cV = new oV(221, 203, 85, A("Gold")), lV = new oV(0, 130, 201, A("Nextcloud blue")), uV = new oV(0, 0, 0, A("Black")), dV = new oV(255, 255, 255, A("White")), fV = [
	sV,
	new oV(191, 103, 139, A("Rosy brown")),
	new oV(201, 136, 121, A("Feldspar")),
	new oV(211, 169, 103, A("Whiskey")),
	cV,
	new oV(165, 184, 114, A("Olivine")),
	new oV(110, 166, 143, A("Acapulco")),
	new oV(55, 148, 172, A("Boston Blue")),
	lV,
	new oV(45, 115, 190, A("Mariner")),
	new oV(91, 100, 179, A("Blue Violet")),
	new oV(136, 85, 168, A("Deluge"))
];
// node_modules/@nextcloud/vue/dist/chunks/NcColorPicker.mjs
ct(e);
var pV = ["aria-label"], mV = {
	key: 0,
	class: "color-picker__simple"
}, hV = [
	"aria-label",
	"name",
	"checked",
	"onClick"
], gV = ["title"], _V = [
	"aria-label",
	"name",
	"checked"
], vV = {
	key: 0,
	class: "color-picker__navigation"
}, yV = /* @__PURE__ */ St(/* @__PURE__ */ W({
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
		let r = ce(e, "modelValue"), i = ce(e, "open"), a = e, o = t, s = /^#([a-f0-9]{3}|[a-f0-9]{6})$/i, c = _(), u = T(!1), f = j(() => {
			let e = a.palette;
			for (let t of e) if (typeof t == "string" && !t.match(s) || typeof t == "object" && !t.color?.match(s)) {
				un.error("[NcColorPicker] Invalid palette passed", { color: t }), e = [];
				break;
			}
			return e.length === 0 && (e = a.clearable ? [
				...fV,
				uV,
				dV
			] : [...fV]), e.map((e) => ({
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
		return (t, a) => (X(), z(U(d), {
			shown: i.value,
			"onUpdate:shown": a[3] ||= (e) => i.value = e,
			container: e.container,
			popupRole: "dialog",
			onApplyHide: a[4] ||= (e) => o("closed")
		}, {
			trigger: N((e) => [pr(t.$slots, "default", sn(yt(e)), void 0, !0)]),
			default: N((t) => [n("div", {
				role: "dialog",
				class: q(["color-picker", {
					"color-picker--advanced-fields": u.value && e.advancedFields,
					"color-picker--clearable": e.clearable
				}]),
				"aria-modal": "true",
				"aria-label": U(A)("Color picker")
			}, [R(tt, {
				name: "slide",
				mode: "out-in"
			}, {
				default: N(() => [u.value ? (X(), z(U(cB), {
					key: 1,
					class: "color-picker__advanced",
					disableAlpha: "",
					disableFields: !e.advancedFields,
					modelValue: r.value ?? "#000000",
					"onUpdate:modelValue": m
				}, null, 8, ["disableFields", "modelValue"])) : (X(), H("div", mV, [(X(!0), H(I, null, l(f.value, ({ color: e, name: t }, i) => (X(), H("label", {
					key: i,
					class: q(["color-picker__simple-color-circle", { "color-picker__simple-color-circle--active": e === r.value }]),
					style: ht({
						backgroundColor: e,
						color: function(e) {
							return function(e) {
								let [t, n, r] = h(e);
								return (.2126 * t + .7152 * n + .0722 * r) / 255;
							}(e) > .5 ? uV.color : dV.color;
						}(e)
					})
				}, [e === r.value ? (X(), z(U(pn), {
					key: 0,
					path: U(we)
				}, null, 8, ["path"])) : J("", !0), n("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": t,
					name: `color-picker-${U(c)}`,
					checked: e === r.value,
					onClick: (t) => p(e)
				}, null, 8, hV)], 6))), 128)), e.clearable ? (X(), H("label", {
					key: 0,
					class: "color-picker__clear",
					title: U(A)("No color")
				}, [R(U(pn), {
					size: r.value ? 28 : 34,
					path: U(ee)
				}, null, 8, ["size", "path"]), n("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": U(A)("No color"),
					name: `color-picker-${U(c)}`,
					checked: !r.value,
					onClick: a[0] ||= (e) => r.value = void 0
				}, null, 8, _V)], 8, gV)) : J("", !0)]))]),
				_: 1
			}), e.paletteOnly ? J("", !0) : (X(), H("div", vV, [u.value ? (X(), z(U(Y), {
				key: 0,
				"aria-label": U(A)("Back"),
				title: U(A)("Back"),
				variant: "tertiary",
				onClick: a[1] ||= (e) => u.value = !1
			}, {
				icon: N(() => [R(U(pn), {
					directional: "",
					path: U(Ee)
				}, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])) : (X(), z(U(Y), {
				key: 1,
				"aria-label": U(A)("More options"),
				title: U(A)("More options"),
				variant: "tertiary",
				onClick: a[2] ||= (e) => u.value = !0
			}, {
				icon: N(() => [R(U(pn), { path: U(Cn) }, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])), R(U(Y), {
				variant: "primary",
				onClick: (e) => function(e) {
					o("submit", r.value), e(), u.value = !1;
				}(t.hide)
			}, {
				default: N(() => [V(G(U(A)("Choose")), 1)]),
				_: 1
			}, 8, ["onClick"])]))], 10, pV)]),
			_: 3
		}, 8, ["shown", "container"]));
	}
}), [["__scopeId", "data-v-fab7cffe"]]);
// src/utils/infoFields.ts
function bV(e, t, n) {
	let r = e.filter((e) => e !== t);
	return n ? r : [...r, t];
}
// node_modules/vue-material-design-icons/OfficeBuilding.vue
var xV = {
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
}, SV = ["aria-hidden", "aria-label"], CV = [
	"fill",
	"width",
	"height"
], wV = { key: 0 }, TV = /*#__PURE__*/ Q(xV, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", wV, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M5,3V21H11V17.5H13V21H19V3H5M7,5H9V7H7V5M11,5H13V7H11V5M15,5H17V7H15V5M7,9H9V11H7V9M11,9H13V11H11V9M15,9H17V11H15V9M7,13H9V15H7V13M11,13H13V15H11V13M15,13H17V15H15V13M7,17H9V19H7V17M15,17H17V19H15V17Z" }, null, -1)], 8, CV))], 16, SV);
}]]), EV = {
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
}, eH = ["aria-hidden", "aria-label"], tH = [
	"fill",
	"width",
	"height"
], nH = { key: 0 }, rH = /*#__PURE__*/ Q(EV, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", nH, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M11.5,1L2,6V8H21V6M16,10V17H19V10M2,22H21V19H2M10,10V17H13V10M4,10V17H7V10H4Z" }, null, -1)], 8, tH))], 16, eH);
}]]), iH = {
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
}, aH = ["aria-hidden", "aria-label"], oH = [
	"fill",
	"width",
	"height"
], sH = { key: 0 }, cH = /*#__PURE__*/ Q(iH, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", sH, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z" }, null, -1)], 8, oH))], 16, aH);
}]]), lH = {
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
}, uH = ["aria-hidden", "aria-label"], dH = [
	"fill",
	"width",
	"height"
], fH = { key: 0 }, pH = /*#__PURE__*/ Q(lH, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", fH, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M19.7 12.9L14 18.6H11.7V16.3L17.4 10.6L19.7 12.9M23.1 12.1C23.1 12.4 22.8 12.7 22.5 13L20 15.5L19.1 14.6L21.7 12L21.1 11.4L20.4 12.1L18.1 9.8L20.3 7.7C20.5 7.5 20.9 7.5 21.2 7.7L22.6 9.1C22.8 9.3 22.8 9.7 22.6 10C22.4 10.2 22.2 10.4 22.2 10.6C22.2 10.8 22.4 11 22.6 11.2C22.9 11.5 23.2 11.8 23.1 12.1M3 20V4H10V9H15V10.5L17 8.5V8L11 2H3C1.9 2 1 2.9 1 4V20C1 21.1 1.9 22 3 22H15C16.1 22 17 21.1 17 20H3M11 17.1C10.8 17.1 10.6 17.2 10.5 17.2L10 15H8.5L6.4 16.7L7 14H5.5L4.5 19H6L8.9 16.4L9.5 18.7H10.5L11 18.6V17.1Z" }, null, -1)], 8, dH))], 16, uH);
}]]), mH = {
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
}, hH = ["aria-hidden", "aria-label"], gH = [
	"fill",
	"width",
	"height"
], _H = { key: 0 }, vH = /*#__PURE__*/ Q(mH, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", _H, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z" }, null, -1)], 8, gH))], 16, hH);
}]]), yH = {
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
}, bH = ["aria-hidden", "aria-label"], xH = [
	"fill",
	"width",
	"height"
], SH = { key: 0 }, CH = /*#__PURE__*/ Q(yH, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", SH, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M18.5,3.5L3.5,18.5L5.5,20.5L20.5,5.5M7,4A3,3 0 0,0 4,7A3,3 0 0,0 7,10A3,3 0 0,0 10,7A3,3 0 0,0 7,4M17,14A3,3 0 0,0 14,17A3,3 0 0,0 17,20A3,3 0 0,0 20,17A3,3 0 0,0 17,14Z" }, null, -1)], 8, xH))], 16, bH);
}]]), wH = {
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
}, TH = ["aria-hidden", "aria-label"], EH = [
	"fill",
	"width",
	"height"
], eU = { key: 0 }, tU = /*#__PURE__*/ Q(wH, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", eU, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M20,8H4V6H20M20,18H4V12H20M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, EH))], 16, TH);
}]]), nU = {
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
}, rU = ["aria-hidden", "aria-label"], iU = [
	"fill",
	"width",
	"height"
], aU = { key: 0 }, oU = /*#__PURE__*/ Q(nU, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", aU, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M22 6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6M20 6L12 11L4 6H20M20 18H4V8L12 13L20 8V18Z" }, null, -1)], 8, iU))], 16, rU);
}]]), sU = {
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
}, cU = ["aria-hidden", "aria-label"], lU = [
	"fill",
	"width",
	"height"
], uU = { key: 0 }, dU = /*#__PURE__*/ Q(sU, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", uU, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z" }, null, -1)], 8, lU))], 16, cU);
}]]), fU = {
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
}, pU = ["aria-hidden", "aria-label"], mU = [
	"fill",
	"width",
	"height"
], hU = { key: 0 }, gU = /*#__PURE__*/ Q(fU, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", hU, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M3 4C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H13.5A6.5 6.5 0 0 1 13 18H3V8L11 13L19 8V11A6.5 6.5 0 0 1 19.5 11A6.5 6.5 0 0 1 21 11.18V6C21 4.9 20.1 4 19 4H3M3 6H19L11 11L3 6M19 12L16.75 14.25L19 16.5V15C20.38 15 21.5 16.12 21.5 17.5C21.5 17.9 21.41 18.28 21.24 18.62L22.33 19.71C22.75 19.08 23 18.32 23 17.5C23 15.29 21.21 13.5 19 13.5V12M15.67 15.29C15.25 15.92 15 16.68 15 17.5C15 19.71 16.79 21.5 19 21.5V23L21.25 20.75L19 18.5V20C17.62 20 16.5 18.88 16.5 17.5C16.5 17.1 16.59 16.72 16.76 16.38L15.67 15.29Z" }, null, -1)], 8, mU))], 16, pU);
}]]), _U = {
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
}, vU = ["aria-hidden", "aria-label"], yU = [
	"fill",
	"width",
	"height"
], bU = { key: 0 }, xU = /*#__PURE__*/ Q(_U, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", bU, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M20,18H4V8H20M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z" }, null, -1)], 8, yU))], 16, vU);
}]]), SU = {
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
}, CU = ["aria-hidden", "aria-label"], wU = [
	"fill",
	"width",
	"height"
], TU = { key: 0 }, EU = /*#__PURE__*/ Q(SU, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", TU, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,3.18L19,6.3V11.22C19,12.92 18.5,14.65 17.65,16.17C16,14.94 13.26,14.5 12,14.5C10.74,14.5 8,14.94 6.35,16.17C5.5,14.65 5,12.92 5,11.22V6.3L12,3.18M12,6A3.5,3.5 0 0,0 8.5,9.5A3.5,3.5 0 0,0 12,13A3.5,3.5 0 0,0 15.5,9.5A3.5,3.5 0 0,0 12,6M12,8A1.5,1.5 0 0,1 13.5,9.5A1.5,1.5 0 0,1 12,11A1.5,1.5 0 0,1 10.5,9.5A1.5,1.5 0 0,1 12,8M12,16.5C13.57,16.5 15.64,17.11 16.53,17.84C15.29,19.38 13.7,20.55 12,21C10.3,20.55 8.71,19.38 7.47,17.84C8.37,17.11 10.43,16.5 12,16.5Z" }, null, -1)], 8, wU))], 16, CU);
}]]), eW = {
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
}, tW = ["aria-hidden", "aria-label"], nW = [
	"fill",
	"width",
	"height"
], rW = { key: 0 }, iW = /*#__PURE__*/ Q(eW, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", rW, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M21 18H15V15H13.3C12.2 17.4 9.7 19 7 19C3.1 19 0 15.9 0 12S3.1 5 7 5C9.7 5 12.2 6.6 13.3 9H24V15H21V18M17 16H19V13H22V11H11.9L11.7 10.3C11 8.3 9.1 7 7 7C4.2 7 2 9.2 2 12S4.2 17 7 17C9.1 17 11 15.7 11.7 13.7L11.9 13H17V16M7 15C5.3 15 4 13.7 4 12S5.3 9 7 9 10 10.3 10 12 8.7 15 7 15M7 11C6.4 11 6 11.4 6 12S6.4 13 7 13 8 12.6 8 12 7.6 11 7 11Z" }, null, -1)], 8, nW))], 16, tW);
}]]), aW = {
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
}, oW = ["aria-hidden", "aria-label"], sW = [
	"fill",
	"width",
	"height"
], cW = { key: 0 }, lW = /*#__PURE__*/ Q(aW, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", cW, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2M7.5,13A2.5,2.5 0 0,0 5,15.5A2.5,2.5 0 0,0 7.5,18A2.5,2.5 0 0,0 10,15.5A2.5,2.5 0 0,0 7.5,13M16.5,13A2.5,2.5 0 0,0 14,15.5A2.5,2.5 0 0,0 16.5,18A2.5,2.5 0 0,0 19,15.5A2.5,2.5 0 0,0 16.5,13Z" }, null, -1)], 8, sW))], 16, oW);
}]]), uW = () => dm("/api-keys"), dW = (e, t, n = null) => fm("/api-keys", { data: {
	name: e,
	scopes: t,
	rateLimit: n
} }), fW = (e) => hm(`/api-keys/${e}`), pW = { class: "rw-api-keys" }, mW = { class: "rw-hint" }, hW = { class: "rw-api-keys__plaintext" }, gW = {
	key: 2,
	class: "rw-api-keys__wrap"
}, _W = { class: "rw-api-keys__table" }, vW = { class: "rw-api-keys__actions-head" }, yW = {
	key: 3,
	class: "rw-hint"
}, bW = { class: "rw-api-keys__modal" }, xW = { class: "field" }, SW = ["placeholder"], CW = { class: "rw-hint" }, wW = { class: "field" }, TW = ["value"], EW = { class: "field" }, eG = ["placeholder"], tG = { class: "rw-api-keys__actions" }, nG = 1e4, rG = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "ApiKeysSection",
	setup(e) {
		let t = function() {
			let e = br("rechnungswerk", "apiKeyScopes", []);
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
				i.value = await uW(), d.value = "";
			} catch (e) {
				d.value = e.message ?? y("rechnungswerk", "API-Schlüssel konnten nicht geladen werden.");
			}
		}
		async function x() {
			u.value = !0, f.value = "", p.value = !1;
			try {
				let e = c.value === "" ? null : Number(c.value), t = await dW(o.value.trim(), [...s.value], e);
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
					await fW(e), await b();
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
		return _r(b), (e, r) => (X(), H("div", pW, [
			n("p", mW, G(U(y)("rechnungswerk", "Ein API-Schlüssel erlaubt anderen Programmen Zugriff auf diese RechnungsWerk-Instanz, ohne eine Anmeldung. Der Schlüssel wird nur einmalig angezeigt.")), 1),
			d.value ? (X(), z(U($), {
				key: 0,
				type: "error",
				text: d.value
			}, null, 8, ["text"])) : J("", !0),
			m.value ? (X(), z(U($), {
				key: 1,
				type: "success"
			}, {
				default: N(() => [
					n("p", null, G(U(y)("rechnungswerk", "Das ist dein neuer API-Schlüssel:")), 1),
					n("p", null, [n("code", hW, G(m.value), 1)]),
					n("p", null, G(U(y)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er wird nie wieder angezeigt.")), 1),
					R(U(Y), { onClick: ne }, {
						default: N(() => [V(G(h.value ? U(y)("rechnungswerk", "Kopiert") : U(y)("rechnungswerk", "Kopieren")), 1)]),
						_: 1
					})
				]),
				_: 1
			})) : J("", !0),
			i.value.length > 0 ? (X(), H("div", gW, [n("table", _W, [n("thead", null, [n("tr", null, [
				n("th", null, G(U(y)("rechnungswerk", "Name")), 1),
				n("th", null, G(U(y)("rechnungswerk", "Schlüssel")), 1),
				n("th", null, G(U(y)("rechnungswerk", "Rechte")), 1),
				n("th", null, G(U(y)("rechnungswerk", "Anfragen pro Minute")), 1),
				n("th", null, G(U(y)("rechnungswerk", "Zuletzt verwendet")), 1),
				n("th", null, [n("span", vW, G(U(y)("rechnungswerk", "Aktionen")), 1)])
			])]), n("tbody", null, [(X(!0), H(I, null, l(i.value, (e) => (X(), H("tr", {
				key: e.id,
				class: q({ "rw-api-keys__row--revoked": e.revokedAt !== null })
			}, [
				n("td", null, G(e.name), 1),
				n("td", null, [n("code", null, G(e.keyPrefix) + "…", 1)]),
				n("td", null, G(e.scopes.map(ee).join(", ")), 1),
				n("td", null, G(e.rateLimit ?? U(y)("rechnungswerk", "Standard (60)")), 1),
				n("td", null, [e.revokedAt === null ? e.lastUsedAt ? (X(), H(I, { key: 1 }, [V(G(function(e) {
					return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString();
				}(e.lastUsedAt)), 1)], 64)) : (X(), H(I, { key: 2 }, [V(G(U(y)("rechnungswerk", "nie")), 1)], 64)) : (X(), H(I, { key: 0 }, [V(G(U(y)("rechnungswerk", "Widerrufen")), 1)], 64))]),
				n("td", null, [e.revokedAt === null ? (X(), z(U(Y), {
					key: 0,
					variant: "tertiary",
					disabled: u.value,
					onClick: (t) => g.value = e.id
				}, {
					default: N(() => [V(G(U(y)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])) : J("", !0)])
			], 2))), 128))])])])) : (X(), H("p", yW, G(U(y)("rechnungswerk", "Noch kein API-Schlüssel angelegt.")), 1)),
			R(U(Y), {
				variant: "primary",
				disabled: u.value,
				onClick: r[0] ||= (e) => a.value = !0
			}, {
				default: N(() => [V(G(U(y)("rechnungswerk", "API-Schlüssel anlegen")), 1)]),
				_: 1
			}, 8, ["disabled"]),
			a.value ? (X(), z(U(gr), {
				key: 4,
				name: U(y)("rechnungswerk", "API-Schlüssel anlegen"),
				onClose: r[5] ||= (e) => a.value = !1
			}, {
				default: N(() => [n("div", bW, [
					n("h3", null, G(U(y)("rechnungswerk", "API-Schlüssel anlegen")), 1),
					n("label", xW, [
						n("span", null, G(U(y)("rechnungswerk", "Name")), 1),
						Z(n("input", {
							ref_key: "nameInput",
							ref: _,
							"onUpdate:modelValue": r[1] ||= (e) => o.value = e,
							class: "input",
							type: "text",
							maxlength: "64",
							placeholder: U(y)("rechnungswerk", "z. B. WerkPlus")
						}, null, 8, SW), [[D, o.value]]),
						n("span", CW, G(U(y)("rechnungswerk", "Der Name ist im Protokoll für alle App-Nutzer sichtbar.")), 1)
					]),
					n("div", wW, [n("span", null, G(U(y)("rechnungswerk", "Rechte")), 1), (X(!0), H(I, null, l(U(t), (e) => (X(), H("label", {
						key: e,
						class: "rw-api-keys__scope"
					}, [Z(n("input", {
						"onUpdate:modelValue": r[2] ||= (e) => s.value = e,
						type: "checkbox",
						value: e
					}, null, 8, TW), [[rt, s.value]]), V(" " + G(ee(e)), 1)]))), 128))]),
					n("label", EW, [n("span", null, G(U(y)("rechnungswerk", "Anfragen pro Minute")), 1), Z(n("input", {
						"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
						class: "input",
						type: "number",
						min: "1",
						max: nG,
						placeholder: U(y)("rechnungswerk", "Standard: 60")
					}, null, 8, eG), [[D, c.value]])]),
					f.value ? (X(), z(U($), {
						key: 0,
						type: "error"
					}, {
						default: N(() => [n("p", null, G(f.value), 1), p.value ? (X(), z(px, { key: 0 })) : J("", !0)]),
						_: 1
					})) : J("", !0),
					n("div", tG, [R(U(Y), { onClick: r[4] ||= (e) => a.value = !1 }, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Abbrechen")), 1)]),
						_: 1
					}), R(U(Y), {
						variant: "primary",
						disabled: u.value || !v.value,
						onClick: x
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Anlegen")), 1)]),
						_: 1
					}, 8, ["disabled"])])
				])]),
				_: 1
			}, 8, ["name"])) : J("", !0),
			R(w6, {
				open: g.value !== null,
				name: U(y)("rechnungswerk", "API-Schlüssel widerrufen"),
				message: U(y)("rechnungswerk", "Programme mit diesem Schlüssel verlieren sofort den Zugang. Widerrufen lässt sich ein Schlüssel nicht rückgängig machen. Fortfahren?"),
				confirmLabel: U(y)("rechnungswerk", "Widerrufen"),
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
}), [["__scopeId", "data-v-6e12905f"]]), iG = se("/apps/rechnungswerk/api/v1/settings/mcp"), aG = {
	async get() {
		return (await lr.get(iG)).data;
	},
	async setSwitchedOn(e) {
		return (await lr.put(iG, { switchedOn: e })).data;
	},
	async setKeyDays(e) {
		return (await lr.put(iG, { keyDays: e })).data;
	},
	async blockAccess(e) {
		return (await lr.post(`${iG}/accesses/${e}/block`)).data;
	},
	async unblockAccess(e) {
		return (await lr.post(`${iG}/accesses/${e}/unblock`)).data;
	}
}, oG = { class: "mcp" }, sG = { class: "mcp__hint" }, cG = { class: "mcp__hint mcp__hint--small" }, lG = {
	class: "mcp__link",
	href: "https://github.com/cpcMomentum/rechnungswerk/blob/main/docs/mcp.md",
	target: "_blank",
	rel: "noopener noreferrer"
}, uG = { class: "mcp__subheading" }, dG = { class: "mcp__row" }, fG = { class: "mcp__hint mcp__hint--small" }, pG = { class: "mcp__subheading" }, mG = {
	key: 5,
	class: "mcp__hint"
}, hG = {
	key: 6,
	class: "mcp__scroll"
}, gG = { class: "mcp__table" }, _G = { scope: "col" }, vG = { scope: "col" }, yG = { scope: "col" }, bG = { scope: "col" }, xG = { scope: "col" }, SG = { class: "hidden-visually" }, CG = { scope: "row" }, wG = { class: "mcp__sub" }, TG = {
	key: 0,
	class: "mcp__blocked"
}, EG = { class: "mcp__hint mcp__hint--small" }, eK = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "McpSettings",
	setup(e) {
		let t = T(null), r = T(!1), i = T(""), a = T(!1), o = T(""), s = T(""), c = T("");
		async function u(e) {
			r.value = !0, o.value = "";
			try {
				t.value = await aG.setSwitchedOn(e);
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
					t.value = await aG.setKeyDays(e), s.value = String(t.value.keyDays);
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
				t.value = n ? await aG.blockAccess(e.id) : await aG.unblockAccess(e.id);
			} catch (e) {
				o.value = d(e);
			} finally {
				r.value = !1;
			}
		}
		return _r(async function() {
			try {
				t.value = await aG.get(), s.value = String(t.value.keyDays);
			} catch (e) {
				e.response?.status === 403 ? a.value = !0 : i.value = y("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}), (e, d) => (X(), H("div", oG, [
			n("p", sG, G(U(y)("rechnungswerk", "Claude kann RechnungsWerk über MCP lesen, Rechnungsentwürfe anlegen, festschreiben, stornieren und versenden, immer mit den Rechten der angemeldeten Person. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			a.value ? (X(), z(U($), {
				key: 0,
				type: "info",
				text: U(y)("rechnungswerk", "Diesen Bereich verwalten Nextcloud-Server-Administratoren.")
			}, null, 8, ["text"])) : J("", !0),
			i.value ? (X(), z(U($), {
				key: 1,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : J("", !0),
			t.value ? (X(), H(I, { key: 2 }, [
				t.value.licensed ? J("", !0) : (X(), z(U($), {
					key: 0,
					type: "info"
				}, {
					default: N(() => [n("p", null, G(U(y)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von Claude ab, die Einstellungen bleiben gespeichert.")), 1), R(px)]),
					_: 1
				})),
				R(U(En), {
					modelValue: t.value.switchedOn,
					disabled: r.value || !t.value.licensed && !t.value.switchedOn,
					type: "switch",
					"onUpdate:modelValue": u
				}, {
					default: N(() => [V(G(U(y)("rechnungswerk", "MCP-Endpunkt eingeschaltet")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				o.value ? (X(), z(U($), {
					key: 1,
					type: "error",
					text: o.value
				}, null, 8, ["text"])) : J("", !0),
				t.value.switchedOn && t.value.ready ? (X(), z(U($), {
					key: 2,
					type: "success"
				}, {
					default: N(() => [n("p", null, G(U(y)("rechnungswerk", "Der Endpunkt ist eingerichtet. In Claude wird diese Adresse eingetragen:")), 1), n("p", null, [n("code", null, G(t.value.resourceUrl), 1)])]),
					_: 1
				})) : t.value.switchedOn && t.value.problems.length ? (X(), z(U($), {
					key: 3,
					type: "warning"
				}, {
					default: N(() => [(X(!0), H(I, null, l(t.value.problems, (e) => (X(), H("p", {
						key: e,
						class: "mcp__problem"
					}, G(e), 1))), 128))]),
					_: 1
				})) : J("", !0),
				n("p", cG, [V(G(U(y)("rechnungswerk", "Für Schlüssel ist kein occ nötig: Die Endpunkt-URL wird beim Einschalten automatisch gesetzt, und die Nutzer erzeugen ihre Schlüssel selbst in RechnungsWerk unter Einstellungen › KI-Zugriff. Nur die zugelassenen oidc-Clients für claude.ai werden weiterhin per occ eingetragen. Die Schritte stehen in der Anleitung.")) + " ", 1), n("a", lG, G(U(y)("rechnungswerk", "Anleitung öffnen")), 1)]),
				n("h4", uG, G(U(y)("rechnungswerk", "Gültigkeit neuer Schlüssel")), 1),
				c.value ? (X(), z(U($), {
					key: 4,
					type: "error",
					text: c.value
				}, null, 8, ["text"])) : J("", !0),
				n("div", dG, [R(U(_n), {
					id: "mcp-key-days",
					modelValue: s.value,
					"onUpdate:modelValue": d[0] ||= (e) => s.value = e,
					class: "mcp__days",
					type: "number",
					min: t.value.minKeyDays,
					max: t.value.maxKeyDays,
					labelOutside: !0,
					label: U(y)("rechnungswerk", "Gültigkeit neuer Schlüssel (Tage)"),
					disabled: r.value
				}, null, 8, [
					"modelValue",
					"min",
					"max",
					"label",
					"disabled"
				]), R(U(Y), {
					disabled: r.value || s.value === String(t.value.keyDays),
					onClick: f
				}, {
					default: N(() => [V(G(U(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				n("p", fG, G(U(y)("rechnungswerk", "Zwischen {min} und {max} Tagen. Gilt für Schlüssel, die danach erzeugt werden.", {
					min: String(t.value.minKeyDays),
					max: String(t.value.maxKeyDays)
				})), 1),
				n("h4", pG, G(U(y)("rechnungswerk", "Zugänge")), 1),
				t.value.accesses.length === 0 ? (X(), H("p", mG, G(U(y)("rechnungswerk", "Noch keine Verbindungen.")), 1)) : (X(), H("div", hG, [n("table", gG, [n("thead", null, [n("tr", null, [
					n("th", _G, G(U(y)("rechnungswerk", "Person")), 1),
					n("th", vG, G(U(y)("rechnungswerk", "Seit")), 1),
					n("th", yG, G(U(y)("rechnungswerk", "Zuletzt benutzt")), 1),
					n("th", bG, G(U(y)("rechnungswerk", "Status")), 1),
					n("th", xG, [n("span", SG, G(U(y)("rechnungswerk", "Aktionen")), 1)])
				])]), n("tbody", null, [(X(!0), H(I, null, l(t.value.accesses, (e) => (X(), H("tr", { key: e.id }, [
					n("th", CG, [V(G(e.displayName) + " ", 1), n("span", wG, G(p(e)), 1)]),
					n("td", null, G(U(SI)(e.firstSeen)), 1),
					n("td", null, G(U(SI)(e.lastUsed)), 1),
					n("td", null, [e.blockedAt === null ? (X(), H(I, { key: 1 }, [V(G(U(y)("rechnungswerk", "Aktiv")), 1)], 64)) : (X(), H("span", TG, G(U(y)("rechnungswerk", "Gesperrt")), 1))]),
					n("td", null, [e.blockedAt === null ? (X(), z(U(Y), {
						key: 1,
						disabled: r.value,
						onClick: (t) => m(e, !0)
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Sperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : (X(), z(U(Y), {
						key: 0,
						disabled: r.value,
						onClick: (t) => m(e, !1)
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Entsperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"]))])
				]))), 128))])])])),
				n("p", EG, G(U(y)("rechnungswerk", "Alle Zugänge auf einmal sperrst du, indem du den MCP-Endpunkt ausschaltest.")), 1)
			], 64)) : J("", !0)
		]));
	}
}), [["__scopeId", "data-v-53604882"]]), tK = () => dm("/license"), nK = (e) => mm("/license", { key: e }), rK = () => fm("/license/trial", {}), iK = () => fm("/license/refresh", {}), aK = () => hm("/license"), oK = { class: "rw-werkplus" }, sK = { class: "rw-hint" }, cK = ["href"], lK = { key: 0 }, uK = { key: 1 }, dK = ["href"], fK = {
	key: 6,
	class: "rw-werkplus__facts"
}, pK = {
	key: 7,
	class: "rw-hint"
}, mK = {
	key: 8,
	class: "rw-field"
}, hK = ["placeholder"], gK = {
	key: 9,
	class: "rw-hint"
}, _K = { class: "rw-werkplus__actions" }, vK = { class: "rw-werkplus__privacy" }, yK = { class: "rw-werkplus__label" }, bK = { class: "rw-hint" }, xK = { class: "rw-hint" }, SK = { class: "rw-hint" }, CK = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
				r.value = await tK(), o.value = "";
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
			return u.value = "", C(() => nK(i.value.trim()));
		}
		function re() {
			return f.value = !1, u.value = "", C(async () => {
				let e = await rK();
				return u.value = e.key, e.status;
			});
		}
		function E() {
			return C(iK);
		}
		function ie() {
			return d.value = !1, u.value = "", C(aK);
		}
		return _r(S), (e, p) => (X(), H("div", oK, [
			n("p", sK, [V(G(U(y)("rechnungswerk", "Mit einem WerkPlus-Schlüssel schaltet RechnungsWerk zusätzliche Funktionen frei. Ohne Schlüssel bleibt alles, wie es ist.")) + " " + G(U(y)("rechnungswerk", "Der Schlüssel gilt für alle Werk-Apps dieser Nextcloud und muss nur in einer davon eingetragen werden.")) + " ", 1), U(t).features ? (X(), H("a", {
				key: 0,
				class: "rw-werkplus__link",
				href: U(t).features,
				target: "_blank",
				rel: "noopener noreferrer"
			}, G(U(y)("rechnungswerk", "Welche Funktionen WerkPlus bietet")), 9, cK)) : J("", !0)]),
			o.value ? (X(), z(U($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : J("", !0),
			r.value ? (X(), H(I, { key: 1 }, [
				r.value.storeTooNew ? (X(), z(U($), {
					key: 0,
					type: "warning",
					text: U(y)("rechnungswerk", "Eine andere Werk-App hat die Lizenz in einem neueren Format gespeichert. Bitte aktualisiere RechnungsWerk.")
				}, null, 8, ["text"])) : J("", !0),
				te.value ? (X(), z(U($), {
					key: 1,
					type: te.value.type,
					text: te.value.text
				}, null, 8, ["type", "text"])) : J("", !0),
				u.value ? (X(), z(U($), {
					key: 2,
					type: "success",
					class: "rw-werkplus__trial-key"
				}, {
					default: N(() => [
						h.value ? (X(), H("p", lK, G(U(y)("rechnungswerk", "Der Testzeitraum läuft. Das ist dein WerkPlus-Schlüssel:")), 1)) : (X(), H("p", uK, G(U(y)("rechnungswerk", "Der Testzeitraum ist gestartet, die Lizenz konnte aber noch nicht geprüft werden. Mit „Jetzt prüfen“ versuchst du es erneut. Das ist dein WerkPlus-Schlüssel:")), 1)),
						n("p", null, [n("code", null, G(u.value), 1)]),
						n("p", null, G(U(y)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er ist hinterlegt, wird aber nur jetzt vollständig angezeigt.")), 1)
					]),
					_: 1
				})) : J("", !0),
				l.value ? (X(), z(U($), {
					key: 3,
					type: "info",
					text: l.value
				}, null, 8, ["text"])) : J("", !0),
				s.value ? (X(), z(U($), {
					key: 4,
					type: "error"
				}, {
					default: N(() => [n("p", null, G(s.value), 1), c.value === "TRIAL_UNAVAILABLE" && U(t).trial ? (X(), H("a", {
						key: 0,
						class: "rw-werkplus__link",
						href: U(t).trial,
						target: "_blank",
						rel: "noopener noreferrer"
					}, G(U(y)("rechnungswerk", "Testzeitraum auf werkwolke.de")), 9, dK)) : J("", !0)]),
					_: 1
				})) : r.value.lastError && !_.value ? (X(), z(U($), {
					key: 5,
					type: "warning",
					text: r.value.lastError.message
				}, null, 8, ["text"])) : J("", !0),
				r.value.keySet ? (X(), H("dl", fK, [
					n("dt", null, G(U(y)("rechnungswerk", "Tarif")), 1),
					n("dd", null, G(v.value), 1),
					g.value && r.value.licenseValidUntil ? (X(), H(I, { key: 0 }, [n("dt", null, G(U(y)("rechnungswerk", "Testzeitraum läuft bis")), 1), n("dd", null, G(ne(r.value.licenseValidUntil)) + " (" + G(x.value) + ")", 1)], 64)) : !r.value.trial && r.value.licenseValidUntil && h.value ? (X(), H(I, { key: 1 }, [function(e) {
						return new Date(e).getTime() <= Date.now();
					}(r.value.licenseValidUntil) ? (X(), H(I, { key: 0 }, [n("dt", null, G(U(y)("rechnungswerk", "Laufzeit")), 1), n("dd", null, G(U(y)("rechnungswerk", "abgelaufen, Karenz bis {date}", { date: r.value.graceUntil ? ne(r.value.graceUntil) : "" })), 1)], 64)) : (X(), H(I, { key: 1 }, [n("dt", null, G(U(y)("rechnungswerk", "Laufzeit bis")), 1), n("dd", null, G(ne(r.value.licenseValidUntil)), 1)], 64))], 64)) : J("", !0),
					r.value.licensedEmployees ? (X(), H(I, { key: 2 }, [n("dt", null, G(U(y)("rechnungswerk", "Lizenzierte Mitarbeitende")), 1), n("dd", null, G(r.value.licensedEmployees), 1)], 64)) : J("", !0),
					n("dt", null, G(U(y)("rechnungswerk", "Letzte erfolgreiche Prüfung")), 1),
					n("dd", null, G(r.value.lastCheckAt ? function(e) {
						return new Date(e).toLocaleString();
					}(r.value.lastCheckAt) : U(y)("rechnungswerk", "noch keine")), 1),
					n("dt", null, G(U(y)("rechnungswerk", "Schlüssel")), 1),
					n("dd", null, G(r.value.keyHint), 1)
				])) : J("", !0),
				!r.value.canManage && !r.value.storeTooNew ? (X(), H("p", pK, G(U(y)("rechnungswerk", "Den Schlüssel können nur Nextcloud-Admins eintragen oder entfernen, weil er für alle Werk-Apps dieser Nextcloud gilt.")), 1)) : J("", !0),
				m.value ? (X(), H("label", mK, [n("span", null, G(U(y)("rechnungswerk", "WerkPlus-Schlüssel")), 1), Z(n("input", {
					"onUpdate:modelValue": p[0] ||= (e) => i.value = e,
					class: "rw-input",
					type: "text",
					autocomplete: "off",
					spellcheck: "false",
					placeholder: r.value.keySet ? U(y)("rechnungswerk", "gespeichert, leer lassen") : "wp_…"
				}, null, 8, hK), [[D, i.value]])])) : J("", !0),
				b.value ? (X(), H("p", gK, G(U(y)("rechnungswerk", "Mit dem Kauf bekommst du einen eigenen Schlüssel. Trage ihn hier ein, er ersetzt den Testschlüssel.")), 1)) : J("", !0),
				n("div", _K, [
					m.value ? (X(), z(U(Y), {
						key: 0,
						variant: "primary",
						disabled: a.value || !i.value.trim() && !r.value.keySet,
						onClick: w
					}, {
						default: N(() => [V(G(r.value.keySet ? U(y)("rechnungswerk", "Speichern und prüfen") : U(y)("rechnungswerk", "Schlüssel prüfen und speichern")), 1)]),
						_: 1
					}, 8, ["disabled"])) : J("", !0),
					m.value && !r.value.keySet ? (X(), z(U(Y), {
						key: 1,
						disabled: a.value,
						onClick: p[1] ||= (e) => f.value = !0
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "30 Tage testen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : J("", !0),
					ee.value && U(t).buy ? (X(), z(U(Y), {
						key: 2,
						href: U(t).buy,
						target: "_blank"
					}, {
						default: N(() => [V(G(ee.value), 1)]),
						_: 1
					}, 8, ["href"])) : J("", !0),
					r.value.keySet && !r.value.storeTooNew ? (X(), z(U(Y), {
						key: 3,
						disabled: a.value,
						onClick: E
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Jetzt prüfen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : J("", !0),
					m.value && r.value.keySet ? (X(), z(U(Y), {
						key: 4,
						variant: "tertiary",
						disabled: a.value,
						onClick: p[2] ||= (e) => d.value = !0
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Schlüssel entfernen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : J("", !0)
				]),
				n("div", vK, [
					n("span", yK, G(U(y)("rechnungswerk", "Was an WerkPlus übertragen wird")), 1),
					n("p", bK, G(U(y)("rechnungswerk", "Eine aus dieser Nextcloud abgeleitete Kennung, die Versionen der aktivierten Werk-Apps und, sobald vorhanden, der Schlüssel. Nicht übertragen werden Rechnungen, Kunden oder andere Belegdaten, Personendaten, Nextcloud-Benutzer- oder Datei-IDs.")), 1),
					n("p", xK, G(U(y)("rechnungswerk", "Die Lizenz wird auf diesem Server geprüft. Ist WerkPlus nicht erreichbar, arbeitet RechnungsWerk normal weiter.")), 1),
					n("p", SK, [V(G(U(y)("rechnungswerk", "Kennung dieser Nextcloud:")) + " ", 1), n("code", null, G(r.value.instanceUuid), 1)])
				])
			], 64)) : J("", !0),
			R(w6, {
				open: f.value,
				name: U(y)("rechnungswerk", "WerkPlus 30 Tage testen"),
				message: U(y)("rechnungswerk", "Der Testzeitraum läuft 30 Tage, braucht keine Zahlungsdaten, gilt für alle Werk-Apps dieser Nextcloud und ist je Nextcloud nur einmal möglich. Jetzt starten?"),
				confirmLabel: U(y)("rechnungswerk", "Testzeitraum starten"),
				onClose: p[3] ||= (e) => f.value = !1,
				onConfirm: re
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			R(w6, {
				open: d.value,
				name: U(y)("rechnungswerk", "WerkPlus-Schlüssel entfernen"),
				message: U(y)("rechnungswerk", "Der Schlüssel wird für alle Werk-Apps dieser Nextcloud entfernt, sie arbeiten danach im freien Umfang. Den Schlüssel kannst du jederzeit wieder eintragen. Fortfahren?"),
				confirmLabel: U(y)("rechnungswerk", "Entfernen"),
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
function wK(e) {
	if (typeof e != "string") return null;
	let t = e.trim().replace(/^#/, "");
	if (t.length === 3 && (t = t.split("").map((e) => e + e).join("")), !/^[0-9a-fA-F]{6}$/.test(t)) return null;
	let n = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, r = parseInt(t, 16);
	return .2126 * n(r >> 16 & 255) + .7152 * n(r >> 8 & 255) + .0722 * n(r & 255);
}
function TK(e, t) {
	let [n, r] = e > t ? [e, t] : [t, e];
	return (n + .05) / (r + .05);
}
// src/utils/invoiceNumber.ts
function EK(e, t, n, r, i) {
	return e.replace(/\{YYYY\}/g, String(n).padStart(4, "0")).replace(/\{YY\}/g, String(n % 100).padStart(2, "0")).replace(/\{MM\}/g, String(r).padStart(2, "0")).replace(/\{DD\}/g, String(i).padStart(2, "0")).replace(/\{(#+)\}/g, (e, n) => String(t).padStart(n.length, "0"));
}
// src/utils/fileName.ts
var eq = {
	ä: "ae",
	ö: "oe",
	ü: "ue",
	ß: "ss",
	Ä: "Ae",
	Ö: "Oe",
	Ü: "Ue"
};
function tq(e, t) {
	let n = (e) => String(e).padStart(2, "0"), r = {
		"{nummer}": t.nummer,
		"{YYYY}": String(t.date.getFullYear()),
		"{MM}": n(t.date.getMonth() + 1),
		"{DD}": n(t.date.getDate()),
		"{kunde}": t.kunde.replace(/[äöüßÄÖÜ]/g, (e) => eq[e] ?? e),
		"{typ}": t.typ
	}, i = e.replace(/\{nummer\}|\{YYYY\}|\{MM\}|\{DD\}|\{kunde\}|\{typ\}/g, (e) => r[e]);
	return ((i = i.replace(/[/\\:*?"<>|]/g, "-").replace(/\s+/g, " ").replace(/^[\s.]+|[\s.]+$/g, "").slice(0, 120)) || "rechnung-1") + ".pdf";
}
// src/utils/settingsAccess.ts
var nq = ["mcp"], rq = { class: "rw-view rw-view--narrow" }, iq = { class: "rw-settings-title" }, aq = {
	key: 0,
	class: "rw-settingspage"
}, oq = { class: "rw-settingspage__content" }, sq = { class: "rw-section" }, cq = { class: "rw-field" }, lq = { class: "rw-field" }, uq = { class: "rw-form-row" }, dq = { class: "rw-field" }, fq = { class: "rw-field" }, pq = { class: "rw-form-row" }, mq = { class: "rw-field" }, hq = ["placeholder"], gq = { class: "rw-field" }, _q = ["placeholder"], vq = { class: "rw-form-row" }, yq = { class: "rw-field" }, bq = ["placeholder"], xq = { class: "rw-field" }, Sq = ["placeholder"], Cq = { class: "rw-field" }, wq = ["placeholder"], Tq = { class: "rw-hint" }, Eq = { class: "rw-form-row" }, eJ = { class: "rw-field" }, tJ = { class: "rw-field" }, nJ = { class: "rw-field" }, rJ = { class: "rw-hint" }, iJ = { class: "rw-field" }, aJ = ["value"], oJ = { class: "rw-hint" }, sJ = { class: "rw-section" }, cJ = { class: "rw-field" }, lJ = ["placeholder"], uJ = { class: "rw-hint" }, dJ = { class: "rw-form-row" }, fJ = { class: "rw-field" }, pJ = { class: "rw-field" }, mJ = { class: "rw-field" }, hJ = { class: "rw-hint" }, gJ = { class: "rw-field" }, _J = ["placeholder"], vJ = { class: "rw-form-row" }, yJ = { class: "rw-field" }, bJ = { class: "rw-field" }, xJ = { class: "rw-hint" }, SJ = { class: "rw-section" }, CJ = { class: "rw-field rw-field--inline" }, wJ = { class: "rw-accent" }, TJ = ["aria-label"], EJ = { class: "rw-field" }, eY = { class: "rw-accent-preview" }, tY = { class: "rw-hint" }, nY = {
	key: 0,
	class: "rw-hint"
}, rY = { class: "rw-field" }, iY = { class: "rw-logo" }, aY = ["src", "alt"], oY = {
	key: 1,
	class: "rw-logo__empty"
}, sY = { class: "rw-logo__actions" }, cY = { class: "rw-hint" }, lY = { class: "rw-field" }, uY = { class: "rw-hint" }, dY = { class: "rw-field" }, fY = { class: "rw-hint" }, pY = { class: "rw-field" }, mY = ["placeholder"], hY = { class: "rw-hint" }, gY = { class: "rw-section" }, _Y = { class: "rw-field" }, vY = { class: "rw-hint" }, yY = { class: "rw-field" }, bY = { class: "rw-hint" }, xY = { class: "rw-field rw-reset-mode" }, SY = { class: "rw-hint" }, CY = { class: "rw-section" }, wY = { class: "rw-field" }, TY = { class: "rw-hint" }, EY = { class: "rw-field rw-reset-mode" }, eX = { class: "rw-hint" }, tX = { class: "rw-section" }, nX = { class: "rw-field" }, rX = { class: "rw-hint" }, iX = { class: "rw-section" }, aX = {
	key: 0,
	class: "rw-field"
}, oX = ["placeholder"], sX = { class: "rw-hint" }, cX = {
	key: 1,
	class: "rw-field tax-rate-field"
}, lX = ["value"], uX = { class: "rw-field" }, dX = ["onUpdate:modelValue", "aria-label"], fX = ["onUpdate:modelValue", "placeholder"], pX = { class: "rw-hint" }, mX = { class: "rw-field" }, hX = ["placeholder"], gX = { class: "rw-section" }, _X = { class: "rw-field rw-field--narrow" }, vX = { class: "rw-hint" }, yX = { class: "rw-section" }, bX = { class: "rw-field" }, xX = { class: "rw-hint" }, SX = { class: "rw-form-row" }, CX = { class: "rw-field" }, wX = { class: "rw-field" }, TX = { class: "rw-section" }, EX = { class: "rw-field" }, eZ = { class: "rw-archive-folder" }, tZ = {
	key: 0,
	class: "rw-archive-folder__path"
}, nZ = {
	key: 1,
	class: "rw-archive-folder__empty"
}, rZ = { class: "rw-field" }, iZ = ["placeholder"], aZ = { class: "rw-hint" }, oZ = { class: "rw-section" }, sZ = { class: "rw-hint" }, cZ = { class: "rw-form-row" }, lZ = { class: "rw-field" }, uZ = { class: "rw-field rw-field--narrow" }, dZ = { class: "rw-field rw-field--narrow" }, fZ = { value: "none" }, pZ = { class: "rw-form-row" }, mZ = { class: "rw-field" }, hZ = { class: "rw-field" }, gZ = ["placeholder"], _Z = { class: "smtp-test" }, vZ = { class: "rw-section" }, yZ = { class: "rw-hint" }, bZ = { class: "rw-form-row" }, xZ = { class: "rw-field" }, SZ = { class: "rw-field rw-field--narrow" }, CZ = { class: "rw-field rw-field--narrow" }, wZ = { class: "rw-form-row" }, TZ = { class: "rw-field" }, EZ = { class: "rw-field" }, eQ = ["placeholder"], tQ = { class: "rw-section" }, nQ = { class: "rw-hint" }, rQ = { class: "rw-section" }, iQ = { class: "rw-hint rw-access-intro" }, aQ = { class: "rw-access-group" }, oQ = { class: "rw-access-label" }, sQ = { class: "rw-hint rw-access-desc" }, cQ = { class: "rw-access-group" }, lQ = { class: "rw-access-label" }, uQ = { class: "rw-hint rw-access-desc" }, dQ = { class: "rw-section" }, fQ = { class: "rw-section" }, pQ = {
	key: 0,
	class: "rw-section"
}, mQ = { class: "rw-action-bar" }, hQ = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "SettingsView",
	setup(e) {
		let t = ms(), r = lv(), i = yh(), a = bh(), o = (e) => function(e, t) {
			return !nq.includes(e) || t?.isNextcloudAdmin === !0;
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
		}, f = ev.map((e) => ({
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
						icon: TV
					},
					{
						key: "bank",
						label: y("rechnungswerk", "Bankverbindung"),
						icon: rH
					},
					{
						key: "branding",
						label: y("rechnungswerk", "Branding"),
						icon: cH
					}
				]
			},
			{
				label: y("rechnungswerk", "Belege"),
				items: [
					{
						key: "rechnungsnummer",
						label: y("rechnungswerk", "Rechnungsnummer"),
						icon: up
					},
					{
						key: "angebotsnummer",
						label: y("rechnungswerk", "Angebotsnummer"),
						icon: pH
					},
					{
						key: "dateiname",
						label: y("rechnungswerk", "PDF-Dateiname"),
						icon: Tu
					},
					{
						key: "texte",
						label: y("rechnungswerk", "Standardtexte"),
						icon: vH
					}
				]
			},
			{
				label: y("rechnungswerk", "Buchhaltung"),
				items: [{
					key: "steuer",
					label: y("rechnungswerk", "Steuer"),
					icon: CH
				}, {
					key: "zahlung",
					label: y("rechnungswerk", "Zahlung"),
					icon: tU
				}]
			},
			{
				label: y("rechnungswerk", "Versand"),
				items: [
					{
						key: "versand",
						label: y("rechnungswerk", "Versand"),
						icon: oU
					},
					{
						key: "smtp",
						label: y("rechnungswerk", "Eigenes SMTP-Konto"),
						icon: dU
					},
					{
						key: "datev",
						label: y("rechnungswerk", "DATEV-Rückmeldung"),
						icon: gU
					}
				]
			},
			{
				label: y("rechnungswerk", "Ablage & Zugriff"),
				items: [{
					key: "ablage",
					label: y("rechnungswerk", "Ablage in Nextcloud"),
					icon: xU
				}, {
					key: "zugriff",
					label: y("rechnungswerk", "Zugriff & Administration"),
					icon: EU
				}]
			},
			{
				label: y("rechnungswerk", "Lizenz"),
				items: [
					{
						key: "werkplus",
						label: y("rechnungswerk", "WerkPlus"),
						icon: iW
					},
					{
						key: "apikeys",
						label: y("rechnungswerk", "API-Schlüssel"),
						icon: lW
					},
					{
						key: "mcp",
						label: y("rechnungswerk", "KI-Zugriff über MCP"),
						icon: fI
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
			ne.value = e, await hn(), S.value?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}
		let re = T(!1), E = T(!1), ie = T(!1), ae = T(!1), O = T(!1), oe = T(0), se = T((/* @__PURE__ */ new Date()).getFullYear()), ce = T((/* @__PURE__ */ new Date()).getMonth() + 1), le = T((/* @__PURE__ */ new Date()).getDate()), ue = T(null), de = T(0), k = T(null), fe = T(null), pe = j(() => c.value?.accentColor || "#2c3e50"), me = j(() => ({
			background: pe.value,
			color: function(e) {
				let t = wK(e);
				return t === null ? "#000000" : TK(t, 1) >= TK(t, 0) ? "#ffffff" : "#000000";
			}(pe.value)
		})), he = j(() => function(e) {
			let t = wK(e);
			return t !== null && TK(t, 1) < 4.5;
		}(pe.value));
		function ge(e) {
			c.value && (c.value.accentColor = e ?? null);
		}
		let A = T([]), M = T([]), _e = T([]), ve = T(!1), ye = T(!1), be = T(""), xe = null, Se = T(""), Ce = T(""), we = T(!1), P = T(""), Te = T(!1), Ee = T(!1), et = j(() => c.value?.logoFileId ? ov(c.value.logoFileId) : ""), tt = j(() => ve.value ? y("rechnungswerk", "Suche läuft\xA0…") : be.value.trim().length < 2 ? y("rechnungswerk", "Tippe einen Namen (mind. 2 Zeichen), um Nutzer oder Gruppen zu finden.") : y("rechnungswerk", "Keine Treffer.")), nt = j(() => c.value?.numberResetMode === "continuous" || se.value === ue.value ? oe.value : 0), F = j(() => nt.value + 1), rt = j(() => {
			if (!c.value) return "";
			let e = fe.value && fe.value > 0 ? fe.value : F.value;
			return EK(c.value.numberFormat || "RE-{YYYY}-{####}", e, se.value, ce.value, le.value);
		}), it = j(() => {
			if (!c.value) return "";
			let e = c.value.quoteNumberResetMode === "continuous" || se.value === k.value ? de.value : 0;
			return EK(c.value.quoteNumberFormat || "AN-{YYYY}-{####}", e + 1, se.value, ce.value, le.value);
		}), at = j(() => c.value ? tq(c.value.fileNameFormat || "{nummer}", {
			nummer: rt.value,
			date: /* @__PURE__ */ new Date(),
			kunde: "Muster GmbH",
			typ: "Rechnung"
		}) : "");
		_r(async () => {
			try {
				await r.fetch(), L();
				let e = await gh();
				A.value = ot(e.admins), M.value = ot(e.users);
			} catch (e) {
				Tt(e, y("rechnungswerk", "Laden fehlgeschlagen"));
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
					_e.value = await vh(e.trim());
				} catch {
					_e.value = [];
				} finally {
					ve.value = !1;
				}
			}, 300));
		}
		function L() {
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
		function ct(e) {
			c.value && (e ? re.value = !0 : c.value.smallBusiness = !1);
		}
		function lt() {
			re.value = !1, c.value && (c.value.smallBusiness = !0);
		}
		function ut(e) {
			c.value && (e ? E.value = !0 : c.value.datevAutoSend = !1);
		}
		function dt() {
			E.value = !1, c.value && (c.value.datevAutoSend = !0);
		}
		function ft(e) {
			c.value && (e ? ie.value = !0 : c.value.archiveEnabled = !1);
		}
		function pt() {
			ie.value = !1, c.value && (c.value.archiveEnabled = !0);
		}
		function mt(e) {
			c.value && e !== c.value.numberResetMode && (e === "continuous" ? ae.value = !0 : c.value.numberResetMode = "yearly");
		}
		function gt() {
			ae.value = !1, c.value && (c.value.numberResetMode = "continuous");
		}
		function _t(e) {
			c.value && e !== c.value.quoteNumberResetMode && (e === "continuous" ? O.value = !0 : c.value.quoteNumberResetMode = "yearly");
		}
		function vt() {
			O.value = !1, c.value && (c.value.quoteNumberResetMode = "continuous");
		}
		async function yt() {
			let e;
			try {
				e = await cg(y("rechnungswerk", "Zielordner für die Ablage wählen")).setMultiSelect(!1).setMimeTypeFilter(["httpd/unix-directory"]).allowDirectories(!0).addButton({
					label: y("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof ag) return;
				Tt(e, y("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				te.value = !0, ne.value = "";
				try {
					let t = await sv(e);
					c.value && (c.value.archiveFolderId = t.archiveFolderId), b.value = t.archiveFolderPath;
				} catch (e) {
					Tt(e, y("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				} finally {
					te.value = !1;
				}
			}
		}
		async function bt() {
			te.value = !0, ne.value = "";
			try {
				await cv(), c.value && (c.value.archiveFolderId = null, c.value.archiveEnabled = !1), b.value = null;
			} catch (e) {
				Tt(e, y("rechnungswerk", "Zielordner konnte nicht entfernt werden."));
			} finally {
				te.value = !1;
			}
		}
		async function xt() {
			let e;
			try {
				e = await cg(y("rechnungswerk", "Firmenlogo wählen")).setMultiSelect(!1).setMimeTypeFilter([
					"image/png",
					"image/jpeg",
					"image/gif"
				]).addButton({
					label: y("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof ag) return;
				Tt(e, y("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				Ee.value = !0, ne.value = "";
				try {
					let t = await iv(e);
					c.value && (c.value.logoFileId = t.logoFileId);
				} catch (e) {
					Tt(e, y("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				} finally {
					Ee.value = !1;
				}
			}
		}
		async function St() {
			Ee.value = !0, ne.value = "";
			try {
				await av(), c.value && (c.value.logoFileId = null);
			} catch (e) {
				Tt(e, y("rechnungswerk", "Logo konnte nicht entfernt werden."));
			} finally {
				Ee.value = !1;
			}
		}
		async function Ct() {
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
			if (t < F.value) {
				C(y("rechnungswerk", "Die nächste Rechnungsnummer muss mindestens {min} sein, da bereits die Nummer {issued} vergeben wurde.", {
					min: F.value,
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
				let t = bv(e.percentInput);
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
					e.taxRates = o, t > F.value && (e.numberCounter = t - 1), delete e.logoFileId, delete e.archiveFolderId, Se.value !== "" && (e.smtpPassword = Se.value), Ce.value !== "" && (e.imapPassword = Ce.value);
					try {
						await r.save(e);
					} catch (e) {
						Tt(e, y("rechnungswerk", "Speichern der Einstellungen fehlgeschlagen."));
						return;
					}
					try {
						await _h({
							admins: A.value.map((e) => e.id),
							users: M.value.map((e) => e.id)
						});
					} catch (e) {
						Tt(e, y("rechnungswerk", "Einstellungen gespeichert, aber die Zugriffsrechte konnten nicht gespeichert werden. Bitte erneut speichern."));
						return;
					}
					Se.value = "", Ce.value = "", L();
				} finally {
					ye.value = !1;
				}
			}
		}
		async function wt() {
			if (c.value?.smtpHost) {
				we.value = !0, P.value = "";
				try {
					await tv({
						host: c.value.smtpHost,
						port: c.value.smtpPort ?? 587,
						security: c.value.smtpSecurity || "starttls",
						user: c.value.smtpUser ?? "",
						password: Se.value
					}), Te.value = !0, P.value = y("rechnungswerk", "Verbindung erfolgreich.");
				} catch (e) {
					Te.value = !1, P.value = e.message ?? y("rechnungswerk", "Verbindung fehlgeschlagen.");
				} finally {
					we.value = !1;
				}
			}
		}
		function Tt(e, t) {
			C(e.message ?? t), console.error("[rechnungswerk] settings:", e);
		}
		return (e, t) => (X(), H("div", rq, [
			n("h2", iq, G(U(y)("rechnungswerk", "Verwaltung")), 1),
			n("div", {
				ref_key: "errorAnchor",
				ref: S
			}, [ne.value ? (X(), z(U($), {
				key: 0,
				type: "error",
				text: ne.value
			}, null, 8, ["text"])) : J("", !0)], 512),
			c.value ? (X(), H("div", aq, [R(gI, {
				groups: _.value,
				modelValue: v.value,
				ariaLabel: U(y)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": t[0] ||= (e) => v.value = e
			}, null, 8, [
				"groups",
				"modelValue",
				"ariaLabel"
			]), n("div", oq, [
				Z(n("section", sq, [
					n("h3", null, G(U(y)("rechnungswerk", "Firma")), 1),
					n("label", cq, [n("span", null, G(U(y)("rechnungswerk", "Firmenname")), 1), Z(n("input", {
						"onUpdate:modelValue": t[1] ||= (e) => c.value.companyName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.companyName]])]),
					n("label", lq, [n("span", null, G(U(y)("rechnungswerk", "Adresse")), 1), Z(n("textarea", {
						"onUpdate:modelValue": t[2] ||= (e) => c.value.companyAddress = e,
						class: "rw-input",
						rows: "3"
					}, null, 512), [[D, c.value.companyAddress]])]),
					n("div", uq, [n("label", dq, [n("span", null, G(U(y)("rechnungswerk", "USt-IdNr.")), 1), Z(n("input", {
						"onUpdate:modelValue": t[3] ||= (e) => c.value.vatId = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.vatId]])]), n("label", fq, [n("span", null, G(U(y)("rechnungswerk", "Steuernummer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[4] ||= (e) => c.value.taxNumber = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.taxNumber]])])]),
					n("div", pq, [n("label", mq, [n("span", null, G(U(y)("rechnungswerk", "Registergericht")), 1), Z(n("input", {
						"onUpdate:modelValue": t[5] ||= (e) => c.value.registerCourt = e,
						class: "rw-input",
						type: "text",
						placeholder: U(y)("rechnungswerk", "z. B. Amtsgericht Stuttgart")
					}, null, 8, hq), [[D, c.value.registerCourt]])]), n("label", gq, [n("span", null, G(U(y)("rechnungswerk", "Registernummer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[6] ||= (e) => c.value.registerNumber = e,
						class: "rw-input",
						type: "text",
						placeholder: U(y)("rechnungswerk", "z. B. HRB 12345")
					}, null, 8, _q), [[D, c.value.registerNumber]])])]),
					n("div", vq, [n("label", yq, [n("span", null, G(U(y)("rechnungswerk", "Sitz")), 1), Z(n("input", {
						"onUpdate:modelValue": t[7] ||= (e) => c.value.registeredOffice = e,
						class: "rw-input",
						type: "text",
						placeholder: U(y)("rechnungswerk", "z. B. Stuttgart")
					}, null, 8, bq), [[D, c.value.registeredOffice]])]), n("label", xq, [n("span", null, G(U(y)("rechnungswerk", "Webseite")), 1), Z(n("input", {
						"onUpdate:modelValue": t[8] ||= (e) => c.value.website = e,
						class: "rw-input",
						type: "text",
						placeholder: U(y)("rechnungswerk", "z. B. www.beispiel.de")
					}, null, 8, Sq), [[D, c.value.website]])])]),
					n("label", Cq, [n("span", null, G(U(y)("rechnungswerk", "Geschäftsführung oder Vorstand")), 1), Z(n("input", {
						"onUpdate:modelValue": t[9] ||= (e) => c.value.management = e,
						class: "rw-input",
						type: "text",
						placeholder: U(y)("rechnungswerk", "z. B. Geschäftsführer: Max Mustermann")
					}, null, 8, wq), [[D, c.value.management]])]),
					n("p", Tq, G(U(y)("rechnungswerk", "Pflichtangaben im Fuß: GmbH, UG und AG nennen Sitz, Registergericht und Registernummer, dazu GmbH und UG alle Geschäftsführer, eine AG alle Vorstandsmitglieder und den Vorsitz des Vorstands, jeweils mit ausgeschriebenem Vornamen. Gibt es einen Aufsichtsrat, gehört dessen Vorsitz in den zusätzlichen Text im Fuß. Eine GmbH & Co. KG nennt dort zusätzlich Firma, Sitz, Registergericht, Registernummer und Geschäftsführer der Komplementärin. Eingetragene Kaufleute, OHG und KG nennen Sitz, Registergericht und Registernummer. Der Sitz ist der Ort laut Handelsregister und steht zusätzlich zur Anschrift, auch wenn der Ort derselbe ist. Leere Felder erscheinen nicht auf der Rechnung.")), 1),
					g.value ? J("", !0) : (X(), z(U($), {
						key: 0,
						type: "warning",
						heading: U(y)("rechnungswerk", "Deine E-Rechnungen lösen bei Prüfprogrammen einen Fehler aus."),
						text: U(y)("rechnungswerk", "Ohne USt-IdNr. oder Registernummer (z. B. Handelsregister) meldet die Prüfung nach EN 16931 einen Fehler. Steuerlich ist das unschädlich, die Steuernummer reicht als Pflichtangabe. Manche Unternehmen weisen solche Rechnungen aber automatisch zurück. Trage für Rechnungen an Unternehmen deshalb eines der beiden Felder ein. Eine USt-IdNr. kannst du kostenlos beim Bundeszentralamt für Steuern beantragen, auch als Kleinunternehmer.")
					}, null, 8, ["heading", "text"])),
					n("div", Eq, [
						n("label", eJ, [n("span", null, G(U(y)("rechnungswerk", "Ansprechpartner")), 1), Z(n("input", {
							"onUpdate:modelValue": t[10] ||= (e) => c.value.contactPerson = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[D, c.value.contactPerson]])]),
						n("label", tJ, [n("span", null, G(U(y)("rechnungswerk", "Telefon")), 1), Z(n("input", {
							"onUpdate:modelValue": t[11] ||= (e) => c.value.contactPhone = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[D, c.value.contactPhone]])]),
						n("label", nJ, [n("span", null, G(U(y)("rechnungswerk", "Kontakt-E-Mail")), 1), Z(n("input", {
							"onUpdate:modelValue": t[12] ||= (e) => c.value.contactEmail = e,
							class: "rw-input",
							type: "email"
						}, null, 512), [[D, c.value.contactEmail]])])
					]),
					n("p", rJ, G(U(y)("rechnungswerk", "Ansprechpartner und Kontaktdaten erscheinen auf jeder Rechnung (für Rückfragen des Kunden).")), 1),
					n("label", iJ, [n("span", null, G(U(y)("rechnungswerk", "Zeitzone")), 1), Z(n("select", {
						"onUpdate:modelValue": t[13] ||= (e) => h.value = e,
						class: "rw-input"
					}, [(X(!0), H(I, null, l(m.value, (e) => (X(), H("option", {
						key: e.id,
						value: e.id
					}, G(e.label), 9, aJ))), 128))], 512), [[x, h.value]])]),
					n("p", oJ, G(U(y)("rechnungswerk", "Bestimmt, welcher Tag „heute“ ist: Rechnungsdatum, Jahr der Rechnungsnummer, Fälligkeit und Zahlungsdatum. Automatisch nimmt die Zeitzone des Servers, ist dort keine eingestellt, Europe/Berlin.")), 1)
				], 512), [[Tn, v.value === "firma"]]),
				Z(n("section", sJ, [
					n("h3", null, G(U(y)("rechnungswerk", "Bankverbindung")), 1),
					n("label", cJ, [n("span", null, G(U(y)("rechnungswerk", "Kontoinhaber")), 1), Z(n("input", {
						"onUpdate:modelValue": t[14] ||= (e) => c.value.accountHolder = e,
						class: "rw-input",
						type: "text",
						maxlength: "70",
						placeholder: c.value.companyName ?? ""
					}, null, 8, lJ), [[D, c.value.accountHolder]])]),
					n("p", uJ, G(U(y)("rechnungswerk", "Leer lassen, wenn das Konto auf den Firmennamen läuft.")), 1),
					n("div", dJ, [n("label", fJ, [n("span", null, G(U(y)("rechnungswerk", "IBAN")), 1), Z(n("input", {
						"onUpdate:modelValue": t[15] ||= (e) => c.value.iban = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.iban]])]), n("label", pJ, [n("span", null, G(U(y)("rechnungswerk", "BIC")), 1), Z(n("input", {
						"onUpdate:modelValue": t[16] ||= (e) => c.value.bic = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.bic]])])]),
					n("label", mJ, [n("span", null, G(U(y)("rechnungswerk", "Bankname")), 1), Z(n("input", {
						"onUpdate:modelValue": t[17] ||= (e) => c.value.bankName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.bankName]])]),
					R(U(En), {
						type: "switch",
						modelValue: c.value.girocodeEnabled,
						disabled: !c.value.iban && !c.value.girocodeEnabled,
						"onUpdate:modelValue": t[18] ||= (e) => {
							c.value && (c.value.girocodeEnabled = e);
						}
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Girocode (Bezahl-QR-Code) auf Rechnungen anzeigen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("p", hJ, G(U(y)("rechnungswerk", "Druckt einen EPC-QR-Code neben die Bankverbindung: Kunden scannen ihn mit der Banking-App, Empfänger, Betrag und Verwendungszweck sind vorausgefüllt. Erscheint nur auf Rechnungen zum Überweisen mit positivem Betrag, nicht auf Stornobelegen, Lastschrift- oder Bar-Rechnungen.")), 1),
					U(a) ? (X(), H(I, { key: 0 }, [
						n("h3", null, G(U(y)("rechnungswerk", "SEPA-Lastschrift")), 1),
						n("label", gJ, [n("span", null, G(U(y)("rechnungswerk", "Gläubiger-ID")), 1), Z(n("input", {
							"onUpdate:modelValue": t[19] ||= (e) => c.value.sepaCreditorId = e,
							class: "rw-input",
							type: "text",
							maxlength: "35",
							placeholder: U(y)("rechnungswerk", "z. B. DE98ZZZ09999999999")
						}, null, 8, _J), [[D, c.value.sepaCreditorId]])]),
						n("div", vJ, [n("label", yJ, [n("span", null, G(U(y)("rechnungswerk", "Vorabankündigung (Kalendertage)")), 1), Z(n("input", {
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
						]])]), n("label", bJ, [n("span", null, G(U(y)("rechnungswerk", "Einreichungsvorlauf (Bankarbeitstage)")), 1), Z(n("input", {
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
						n("p", xJ, G(U(y)("rechnungswerk", "Eingezogen wird auf das Konto oben. Die Rechnung kündigt den Einzug an; 14 Tage sind die Regel, kürzer nur, wenn es mit dem Kunden vereinbart ist. Der Vorlauf gibt an, wie viele Bankarbeitstage vor dem Einzugsdatum die Datei bei der Bank sein muss.")), 1)
					], 64)) : J("", !0)
				], 512), [[Tn, v.value === "bank"]]),
				Z(n("section", SJ, [
					n("h3", null, G(U(y)("rechnungswerk", "Branding")), 1),
					n("div", CJ, [n("span", null, G(U(y)("rechnungswerk", "Akzentfarbe")), 1), n("div", wJ, [R(U(yV), {
						modelValue: pe.value,
						advancedFields: "",
						"onUpdate:modelValue": ge
					}, {
						default: N(() => [n("button", {
							type: "button",
							class: "rw-accent__trigger",
							"aria-label": U(y)("rechnungswerk", "Akzentfarbe") + ": " + pe.value.toUpperCase(),
							style: ht(me.value)
						}, G(pe.value.toUpperCase()), 13, TJ)]),
						_: 1
					}, 8, ["modelValue"]), c.value.accentColor ? (X(), z(U(Y), {
						key: 0,
						variant: "tertiary",
						onClick: t[22] ||= (e) => c.value.accentColor = null
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Zurücksetzen")), 1)]),
						_: 1
					})) : J("", !0)])]),
					n("div", EJ, [
						n("table", eY, [n("thead", null, [n("tr", { style: ht(me.value) }, [...t[56] ||= [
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
						n("p", tY, G(U(y)("rechnungswerk", "So erscheint die Kopfzeile der Positionstabelle auf der Rechnung.")), 1),
						he.value ? (X(), H("p", nY, G(U(y)("rechnungswerk", "Auf dieser Farbe wäre weiße Schrift zu blass, deshalb steht sie schwarz auf der Rechnung. Die Farbe selbst bleibt unverändert.")), 1)) : J("", !0)
					]),
					n("div", rY, [
						n("span", null, G(U(y)("rechnungswerk", "Firmenlogo")), 1),
						n("div", iY, [c.value.logoFileId ? (X(), H("img", {
							key: 0,
							src: et.value,
							alt: U(y)("rechnungswerk", "Firmenlogo"),
							class: "rw-logo__preview"
						}, null, 8, aY)) : (X(), H("span", oY, G(U(y)("rechnungswerk", "Kein Logo gewählt")), 1)), n("div", sY, [R(U(Y), {
							disabled: Ee.value,
							onClick: xt
						}, {
							default: N(() => [V(G(c.value.logoFileId ? U(y)("rechnungswerk", "Logo ändern") : U(y)("rechnungswerk", "Logo wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]), c.value.logoFileId ? (X(), z(U(Y), {
							key: 0,
							variant: "tertiary",
							disabled: Ee.value,
							onClick: St
						}, {
							default: N(() => [V(G(U(y)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : J("", !0)])]),
						n("p", cY, G(U(y)("rechnungswerk", "Wird oben auf der Rechnung angezeigt. PNG, JPEG oder GIF.")), 1)
					]),
					n("div", lY, [
						n("span", null, G(U(y)("rechnungswerk", "Position des Logos")), 1),
						(X(), H(I, null, l(u, (e) => R(U(En), {
							key: e.value,
							type: "radio",
							name: "rw-logo-position",
							value: e.value,
							modelValue: c.value.logoPosition,
							"onUpdate:modelValue": t[23] ||= (e) => {
								c.value && (c.value.logoPosition = e);
							}
						}, {
							default: N(() => [V(G(e.label), 1)]),
							_: 2
						}, 1032, ["value", "modelValue"])), 64)),
						n("p", uY, G(U(y)("rechnungswerk", "Ohne Logo steht an dieser Stelle der Firmenname.")), 1)
					]),
					n("div", dY, [
						n("span", null, G(U(y)("rechnungswerk", "Angaben im Infoblock")), 1),
						(X(!0), H(I, null, l(U(f), (e) => (X(), z(U(En), {
							key: e.value,
							modelValue: !c.value.infoHidden.includes(e.value),
							"onUpdate:modelValue": (t) => function(e, t) {
								c.value && (c.value.infoHidden = bV(c.value.infoHidden, e, t));
							}(e.value, t)
						}, {
							default: N(() => [V(G(e.label), 1)]),
							_: 2
						}, 1032, ["modelValue", "onUpdate:modelValue"]))), 128)),
						n("p", fY, G(U(y)("rechnungswerk", "Eingeschaltete Angaben erscheinen rechts neben der Anschrift, wenn sie auf der Rechnung ausgefüllt sind. Rechnungsnummer, Datum, Leistungszeitraum und Fälligkeit stehen immer dort. Die USt-IdNr. des Kunden erscheint bei innergemeinschaftlichen Lieferungen und Reverse Charge, wo sie Pflicht ist. In der E-Rechnung bleiben alle Angaben enthalten.")), 1)
					]),
					n("label", pY, [n("span", null, G(U(y)("rechnungswerk", "Zusätzlicher Text im Fuß")), 1), Z(n("textarea", {
						"onUpdate:modelValue": t[24] ||= (e) => c.value.footerText = e,
						class: "rw-input",
						rows: "2",
						maxlength: "300",
						placeholder: U(y)("rechnungswerk", "z. B. Vorstand: Erika Muster (Vorsitzende), Max Beispiel")
					}, null, 8, mY), [[D, c.value.footerText]])]),
					n("p", hY, G(U(y)("rechnungswerk", "Erscheint unter den Firmenangaben im Fuß jeder Seite, etwa für den Vorstand eines Vereins oder den Vorsitz des Aufsichtsrats.")), 1)
				], 512), [[Tn, v.value === "branding"]]),
				Z(n("section", gY, [
					n("h3", null, G(U(y)("rechnungswerk", "Rechnungsnummer")), 1),
					n("label", _Y, [n("span", null, G(U(y)("rechnungswerk", "Format")), 1), Z(n("input", {
						"onUpdate:modelValue": t[25] ||= (e) => c.value.numberFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.numberFormat]])]),
					n("p", vY, [
						V(G(U(y)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[58] ||= n("br", null, null, -1),
						V(" " + G(U(y)("rechnungswerk", "Vorschau: {preview}", { preview: rt.value })), 1)
					]),
					n("label", yY, [n("span", null, G(U(y)("rechnungswerk", "Nächste Rechnungsnummer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[26] ||= (e) => fe.value = e,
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
					n("p", bY, G(U(y)("rechnungswerk", "Die laufende Nummer der nächsten Rechnung. Zum Einstieg in eine bestehende Nummernfolge hier den gewünschten Wert setzen. Nummern lassen sich nur vorwärts setzen, nie unter eine bereits vergebene.")), 1),
					n("div", xY, [
						n("span", null, G(U(y)("rechnungswerk", "Nummernkreis")), 1),
						R(U(En), {
							type: "radio",
							name: "rw-reset-mode",
							value: "yearly",
							modelValue: c.value.numberResetMode,
							"onUpdate:modelValue": mt
						}, {
							default: N(() => [V(G(U(y)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						R(U(En), {
							type: "radio",
							name: "rw-reset-mode",
							value: "continuous",
							modelValue: c.value.numberResetMode,
							"onUpdate:modelValue": mt
						}, {
							default: N(() => [V(G(U(y)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					n("p", SY, G(U(y)("rechnungswerk", "Bei „Jährlich zurücksetzen“ muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten, sonst entstehen doppelte Rechnungsnummern. „Fortlaufend“ kommt ohne Jahr aus.")), 1)
				], 512), [[Tn, v.value === "rechnungsnummer"]]),
				Z(n("section", CY, [
					n("h3", null, G(U(y)("rechnungswerk", "Angebotsnummer")), 1),
					n("label", wY, [n("span", null, G(U(y)("rechnungswerk", "Format")), 1), Z(n("input", {
						"onUpdate:modelValue": t[27] ||= (e) => c.value.quoteNumberFormat = e,
						class: "rw-input",
						type: "text",
						placeholder: "AN-{YYYY}-{####}"
					}, null, 512), [[D, c.value.quoteNumberFormat]])]),
					n("p", TY, [
						V(G(U(y)("rechnungswerk", "Eigener, von den Rechnungen unabhängiger Nummernkreis. Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[59] ||= n("br", null, null, -1),
						V(" " + G(U(y)("rechnungswerk", "Vorschau: {preview}", { preview: it.value })), 1)
					]),
					n("div", EY, [
						n("span", null, G(U(y)("rechnungswerk", "Nummernkreis")), 1),
						R(U(En), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "yearly",
							modelValue: c.value.quoteNumberResetMode,
							"onUpdate:modelValue": _t
						}, {
							default: N(() => [V(G(U(y)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						R(U(En), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "continuous",
							modelValue: c.value.quoteNumberResetMode,
							"onUpdate:modelValue": _t
						}, {
							default: N(() => [V(G(U(y)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					n("p", eX, G(U(y)("rechnungswerk", "Angebote haben keine gesetzliche Nummernkreis-Pflicht; Lücken sind erlaubt. Bei „Jährlich zurücksetzen“ muss das Format dennoch eine Jahreskomponente enthalten.")), 1)
				], 512), [[Tn, v.value === "angebotsnummer"]]),
				Z(n("section", tX, [
					n("h3", null, G(U(y)("rechnungswerk", "PDF-Dateiname")), 1),
					n("label", nX, [n("span", null, G(U(y)("rechnungswerk", "Schema")), 1), Z(n("input", {
						"onUpdate:modelValue": t[28] ||= (e) => c.value.fileNameFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.fileNameFormat]])]),
					n("p", rX, [
						V(G(U(y)("rechnungswerk", "Gilt für Download, Kundenmail und DATEV-Mail. Platzhalter: {nummer} Rechnungsnummer, {YYYY}/{MM}/{DD} Rechnungsdatum, {kunde} Kundenname, {typ} Rechnung/Storno. {nummer} ist Pflicht.")) + " ", 1),
						t[60] ||= n("br", null, null, -1),
						V(" " + G(U(y)("rechnungswerk", "Vorschau: {preview}", { preview: at.value })), 1)
					])
				], 512), [[Tn, v.value === "dateiname"]]),
				Z(n("section", iX, [
					n("h3", null, G(U(y)("rechnungswerk", "Steuer")), 1),
					R(U(En), {
						type: "switch",
						modelValue: c.value.smallBusiness,
						"onUpdate:modelValue": ct
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Kleinunternehmer nach §19 UStG (kein USt-Ausweis)")), 1)]),
						_: 1
					}, 8, ["modelValue"]),
					c.value.smallBusiness ? (X(), H("label", aX, [
						n("span", null, G(U(y)("rechnungswerk", "Hinweistext auf der Rechnung (§ 19 UStG)")), 1),
						Z(n("textarea", {
							"onUpdate:modelValue": t[29] ||= (e) => c.value.smallBusinessNote = e,
							class: "rw-input",
							rows: "2",
							placeholder: U(x0)
						}, null, 8, oX), [[D, c.value.smallBusinessNote]]),
						n("span", sX, G(U(y)("rechnungswerk", "Erscheint bei aktiviertem Kleinunternehmer-Status auf der Rechnung. Leer lassen für den Standardtext.")), 1)
					])) : J("", !0),
					c.value.smallBusiness ? J("", !0) : (X(), H("label", cX, [n("span", null, G(U(y)("rechnungswerk", "Standard-USt-Satz")), 1), Z(n("select", {
						"onUpdate:modelValue": t[30] ||= (e) => c.value.defaultTaxRateBp = e,
						class: "rw-input"
					}, [(X(!0), H(I, null, l(U(r).rateOptions(c.value.defaultTaxRateBp), (e) => (X(), H("option", {
						key: e.rateBp,
						value: e.rateBp
					}, G(U(yv)(e.rateBp)), 9, lX))), 128))], 512), [[
						x,
						c.value.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])),
					n("div", uX, [
						n("span", null, G(U(y)("rechnungswerk", "Steuersätze")), 1),
						(X(!0), H(I, null, l(s.value, (e, t) => (X(), H("div", {
							key: t,
							class: "rw-taxrate-row"
						}, [
							Z(n("input", {
								"onUpdate:modelValue": (t) => e.percentInput = t,
								class: "rw-input",
								type: "text",
								inputmode: "decimal",
								"aria-label": U(y)("rechnungswerk", "Satz in Prozent, Zeile {n}", { n: t + 1 })
							}, null, 8, dX), [[D, e.percentInput]]),
							Z(n("input", {
								"onUpdate:modelValue": (t) => e.label = t,
								class: "rw-input",
								type: "text",
								maxlength: "80",
								placeholder: U(y)("rechnungswerk", "Beschriftung für die Steuerzeile (optional)")
							}, null, 8, fX), [[D, e.label]]),
							R(U(Y), {
								variant: "tertiary",
								disabled: s.value.length <= 1,
								"aria-label": U(y)("rechnungswerk", "Satz entfernen"),
								onClick: (e) => s.value.splice(t, 1)
							}, {
								icon: N(() => [R(u2, { size: 20 })]),
								_: 1
							}, 8, [
								"disabled",
								"aria-label",
								"onClick"
							])
						]))), 128)),
						R(U(Y), {
							variant: "tertiary",
							onClick: t[31] ||= (e) => s.value.push({
								percentInput: "",
								label: ""
							})
						}, {
							icon: N(() => [R(Sg, { size: 20 })]),
							default: N(() => [V(" " + G(U(y)("rechnungswerk", "Satz hinzufügen")), 1)]),
							_: 1
						}),
						n("span", pX, G(U(y)("rechnungswerk", "Satz in Prozent mit einer Nachkommastelle, z. B. 7,8. Die Beschriftung erscheint in der Steuerzeile des Belegs und in der E-Rechnung.")), 1)
					]),
					n("label", mX, [n("span", null, G(U(y)("rechnungswerk", "Vorbelegung Befreiungsgrund (steuerfrei Inland)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[32] ||= (e) => c.value.exemptDomesticReasonDefault = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						placeholder: U(y)("rechnungswerk", "Steuerfrei nach § 4 Nr. 12 Buchst. a UStG")
					}, null, 8, hX), [[D, c.value.exemptDomesticReasonDefault]])])
				], 512), [[Tn, v.value === "steuer"]]),
				Z(n("section", gX, [
					n("h3", null, G(U(y)("rechnungswerk", "Zahlung")), 1),
					n("label", _X, [n("span", null, G(U(y)("rechnungswerk", "Standard-Zahlungsziel (Tage)")), 1), Z(n("input", {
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
					n("p", vX, G(U(y)("rechnungswerk", "Wird bei neuen Rechnungen als Zahlungsziel vorbelegt. Leer lassen für kein Standardziel.")), 1)
				], 512), [[Tn, v.value === "zahlung"]]),
				Z(n("section", yX, [
					n("h3", null, G(U(y)("rechnungswerk", "Versand")), 1),
					n("label", bX, [n("span", null, G(U(y)("rechnungswerk", "DATEV-Upload-Mail")), 1), Z(n("input", {
						"onUpdate:modelValue": t[34] ||= (e) => c.value.datevUploadMail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[D, c.value.datevUploadMail]])]),
					R(U(En), {
						type: "switch",
						modelValue: c.value.datevAutoSend,
						disabled: !c.value.datevUploadMail,
						"onUpdate:modelValue": ut
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "E-Rechnung beim Festschreiben automatisch an DATEV senden")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("p", xX, G(U(y)("rechnungswerk", "Sendet bei jedem Festschreiben automatisch eine E-Mail mit der ZUGFeRD-PDF an die DATEV-Upload-Mail.")), 1),
					n("div", SX, [n("label", CX, [n("span", null, G(U(y)("rechnungswerk", "Absender-Name")), 1), Z(n("input", {
						"onUpdate:modelValue": t[35] ||= (e) => c.value.smtpFromName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.smtpFromName]])]), n("label", wX, [n("span", null, G(U(y)("rechnungswerk", "Absender-E-Mail")), 1), Z(n("input", {
						"onUpdate:modelValue": t[36] ||= (e) => c.value.smtpFromEmail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[D, c.value.smtpFromEmail]])])])
				], 512), [[Tn, v.value === "versand"]]),
				Z(n("section", TX, [
					n("h3", null, G(U(y)("rechnungswerk", "Ablage in Nextcloud")), 1),
					n("div", EX, [n("span", null, G(U(y)("rechnungswerk", "Zielordner")), 1), n("div", eZ, [
						b.value ? (X(), H("span", tZ, G(b.value), 1)) : (X(), H("span", nZ, G(U(y)("rechnungswerk", "Kein Ordner gewählt")), 1)),
						R(U(Y), {
							disabled: te.value,
							onClick: yt
						}, {
							default: N(() => [V(G(b.value ? U(y)("rechnungswerk", "Ordner ändern") : U(y)("rechnungswerk", "Ordner wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						b.value ? (X(), z(U(Y), {
							key: 2,
							variant: "tertiary",
							disabled: te.value,
							onClick: bt
						}, {
							default: N(() => [V(G(U(y)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : J("", !0)
					])]),
					R(U(En), {
						type: "switch",
						modelValue: c.value.archiveEnabled,
						disabled: !c.value.archiveFolderId,
						"onUpdate:modelValue": ft
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "ZUGFeRD-PDF beim Festschreiben automatisch im Zielordner ablegen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("label", rZ, [n("span", null, G(U(y)("rechnungswerk", "Unterordner (optional)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[37] ||= (e) => c.value.archiveSubfolder = e,
						class: "rw-input",
						type: "text",
						placeholder: U(y)("rechnungswerk", "z. B. {YYYY}")
					}, null, 8, iZ), [[D, c.value.archiveSubfolder]])]),
					n("p", aZ, [
						V(G(U(y)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {MM} Monat, {DD} Tag (Rechnungsdatum). Unterordner werden bei Bedarf angelegt. Vorhandene Dateien werden nie überschrieben.")) + " ", 1),
						t[61] ||= n("br", null, null, -1),
						V(" " + G(U(y)("rechnungswerk", "Komfort-Ablage für den Team-Zugriff. Kein revisionssicheres Archiv, die GoBD-Archivierung erfolgt über DATEV bzw. Steuerberater.")), 1)
					])
				], 512), [[Tn, v.value === "ablage"]]),
				Z(n("section", oZ, [
					n("h3", null, G(U(y)("rechnungswerk", "Eigenes SMTP-Konto (optional)")), 1),
					n("p", sZ, G(U(y)("rechnungswerk", "Ohne eigenes Konto wird der globale Nextcloud-Mailserver genutzt. Mit eigenem Konto gehen Rechnungs-Mails über diesen Server – nutze ein Konto, das die Absenderadresse besitzt (SPF/DMARC).")), 1),
					n("div", cZ, [
						n("label", lZ, [n("span", null, G(U(y)("rechnungswerk", "Server (Host)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[38] ||= (e) => c.value.smtpHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "smtp.example.com"
						}, null, 512), [[D, c.value.smtpHost]])]),
						n("label", uZ, [n("span", null, G(U(y)("rechnungswerk", "Port")), 1), Z(n("input", {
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
						n("label", dZ, [n("span", null, G(U(y)("rechnungswerk", "Verschlüsselung")), 1), Z(n("select", {
							"onUpdate:modelValue": t[40] ||= (e) => c.value.smtpSecurity = e,
							class: "rw-input"
						}, [
							t[62] ||= n("option", { value: "starttls" }, "STARTTLS", -1),
							t[63] ||= n("option", { value: "ssl" }, "SSL/TLS", -1),
							n("option", fZ, G(U(y)("rechnungswerk", "Keine")), 1)
						], 512), [[x, c.value.smtpSecurity]])])
					]),
					n("div", pZ, [n("label", mZ, [n("span", null, G(U(y)("rechnungswerk", "Benutzer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[41] ||= (e) => c.value.smtpUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.smtpUser]])]), n("label", hZ, [n("span", null, G(U(y)("rechnungswerk", "Passwort")), 1), Z(n("input", {
						"onUpdate:modelValue": t[42] ||= (e) => Se.value = e,
						class: "rw-input",
						type: "password",
						placeholder: c.value.smtpPasswordSet ? U(y)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, gZ), [[D, Se.value]])])]),
					n("div", _Z, [R(U(Y), {
						disabled: !c.value.smtpHost || we.value,
						onClick: wt
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Verbindung testen")), 1)]),
						_: 1
					}, 8, ["disabled"]), P.value ? (X(), H("span", {
						key: 0,
						class: q(["smtp-test__result", Te.value ? "rw-ok" : "rw-err"])
					}, G(P.value), 3)) : J("", !0)])
				], 512), [[Tn, v.value === "smtp"]]),
				Z(n("section", vZ, [
					n("h3", null, G(U(y)("rechnungswerk", "DATEV-Rückmeldung (IMAP, optional)")), 1),
					n("p", yZ, G(U(y)("rechnungswerk", "DATEV bestätigt hochgeladene Belege per Antwort-Mail an die Absenderadresse. Mit diesem IMAP-Konto wird das Postfach periodisch geprüft und der Status (gesendet → bestätigt) automatisch gesetzt. In der Regel dasselbe Postfach wie der SMTP-Absender.")), 1),
					n("div", bZ, [
						n("label", xZ, [n("span", null, G(U(y)("rechnungswerk", "Server (Host)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[43] ||= (e) => c.value.imapHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "imap.example.com"
						}, null, 512), [[D, c.value.imapHost]])]),
						n("label", SZ, [n("span", null, G(U(y)("rechnungswerk", "Port")), 1), Z(n("input", {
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
						n("label", CZ, [n("span", null, G(U(y)("rechnungswerk", "Verschlüsselung")), 1), Z(n("select", {
							"onUpdate:modelValue": t[45] ||= (e) => c.value.imapSecurity = e,
							class: "rw-input"
						}, [...t[64] ||= [
							n("option", { value: "ssl" }, "SSL/TLS", -1),
							n("option", { value: "starttls" }, "STARTTLS", -1),
							n("option", { value: "tls" }, "TLS", -1)
						]], 512), [[x, c.value.imapSecurity]])])
					]),
					n("div", wZ, [n("label", TZ, [n("span", null, G(U(y)("rechnungswerk", "Benutzer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[46] ||= (e) => c.value.imapUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[D, c.value.imapUser]])]), n("label", EZ, [n("span", null, G(U(y)("rechnungswerk", "Passwort")), 1), Z(n("input", {
						"onUpdate:modelValue": t[47] ||= (e) => Ce.value = e,
						class: "rw-input",
						type: "password",
						placeholder: c.value.imapPasswordSet ? U(y)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, eQ), [[D, Ce.value]])])]),
					R(U(En), {
						modelValue: c.value.imapCleanup,
						disabled: !c.value.imapHost,
						"onUpdate:modelValue": t[48] ||= (e) => c.value.imapCleanup = e
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Bestätigte DATEV-Quittungen nach Verarbeitung in den Papierkorb verschieben (nur eigene, bestätigte Mails)")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"])
				], 512), [[Tn, v.value === "datev"]]),
				Z(n("section", tQ, [
					n("h3", null, G(U(y)("rechnungswerk", "Standardtexte")), 1),
					n("p", nQ, G(U(y)("rechnungswerk", "Anrede-, Einleitungs- und Schlusstexte werden jetzt als Textbausteine verwaltet – getrennt für Rechnungen und Angebote, mit mehreren Vorlagen je Textbereich.")), 1),
					R(U(Y), { onClick: ee }, {
						icon: N(() => [R(pd, { size: 20 })]),
						default: N(() => [V(" " + G(U(y)("rechnungswerk", "Textbausteine verwalten")), 1)]),
						_: 1
					})
				], 512), [[Tn, v.value === "texte"]]),
				Z(n("section", rQ, [
					n("h3", null, G(U(y)("rechnungswerk", "Zugriff & Administration")), 1),
					n("p", iQ, G(U(y)("rechnungswerk", "Lege fest, wer RechnungsWerk nutzen darf. Nextcloud-Server-Administratoren sind immer Admin.")), 1),
					n("div", aQ, [
						n("span", oQ, G(U(y)("rechnungswerk", "App-Administratoren")), 1),
						n("p", sQ, G(U(y)("rechnungswerk", "Dürfen Firmendaten, Nummernkreis, DATEV und den Zugriff festlegen.")), 1),
						R(U(ar), {
							modelValue: A.value,
							"onUpdate:modelValue": t[49] ||= (e) => A.value = e,
							options: _e.value,
							loading: ve.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: U(y)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: st
						}, {
							"no-options": N(() => [V(G(tt.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					]),
					n("div", cQ, [
						n("span", lQ, G(U(y)("rechnungswerk", "Berechtigte Nutzer")), 1),
						n("p", uQ, G(U(y)("rechnungswerk", "Dürfen Rechnungen anlegen, sehen, herunterladen und versenden.")), 1),
						R(U(ar), {
							modelValue: M.value,
							"onUpdate:modelValue": t[50] ||= (e) => M.value = e,
							options: _e.value,
							loading: ve.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: U(y)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: st
						}, {
							"no-options": N(() => [V(G(tt.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					])
				], 512), [[Tn, v.value === "zugriff"]]),
				Z(n("section", dQ, [n("h3", null, G(U(y)("rechnungswerk", "WerkPlus")), 1), R(CK)], 512), [[Tn, v.value === "werkplus"]]),
				Z(n("section", fQ, [n("h3", null, G(U(y)("rechnungswerk", "API-Schlüssel")), 1), R(rG)], 512), [[Tn, v.value === "apikeys"]]),
				o("mcp") ? Z((X(), H("section", pQ, [n("h3", null, G(U(y)("rechnungswerk", "KI-Zugriff über MCP")), 1), R(eK)], 512)), [[Tn, v.value === "mcp"]]) : J("", !0),
				Z(n("div", mQ, [R(U(Y), {
					variant: "primary",
					disabled: U(r).saving || ye.value,
					onClick: Ct
				}, {
					icon: N(() => [R(wF, { size: 20 })]),
					default: N(() => [V(" " + G(U(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])], 512), [[Tn, !["werkplus", "mcp"].includes(v.value)]])
			])])) : J("", !0),
			R(w6, {
				open: re.value,
				name: U(y)("rechnungswerk", "Kleinunternehmer §19 aktivieren"),
				message: U(y)("rechnungswerk", "Damit werden künftige Rechnungen ohne Umsatzsteuer ausgewiesen (§19 UStG). Bestehende festgeschriebene Rechnungen bleiben unverändert. Fortfahren?"),
				confirmLabel: U(y)("rechnungswerk", "Aktivieren"),
				onClose: t[51] ||= (e) => re.value = !1,
				onConfirm: lt
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			R(w6, {
				open: E.value,
				name: U(y)("rechnungswerk", "Automatischen DATEV-Versand aktivieren"),
				message: U(y)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben automatisch eine E-Mail mit der E-Rechnung an die hinterlegte DATEV-Upload-Mail gesendet. Fortfahren?"),
				confirmLabel: U(y)("rechnungswerk", "Aktivieren"),
				onClose: t[52] ||= (e) => E.value = !1,
				onConfirm: dt
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			R(w6, {
				open: ie.value,
				name: U(y)("rechnungswerk", "Automatische Ablage aktivieren"),
				message: U(y)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben die ZUGFeRD-PDF automatisch im gewählten Ordner abgelegt. Alle Personen mit Zugriff auf den Ordner können die Rechnungen sehen. Fortfahren?"),
				confirmLabel: U(y)("rechnungswerk", "Aktivieren"),
				onClose: t[53] ||= (e) => ie.value = !1,
				onConfirm: pt
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			R(w6, {
				open: ae.value,
				name: U(y)("rechnungswerk", "Nummernkreis auf „Fortlaufend“ stellen"),
				message: U(y)("rechnungswerk", "Der Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Der Modus wirkt sich auf alle künftig festgeschriebenen Rechnungen aus. Fortfahren?"),
				confirmLabel: U(y)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[54] ||= (e) => ae.value = !1,
				onConfirm: gt
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			R(w6, {
				open: O.value,
				name: U(y)("rechnungswerk", "Angebots-Nummernkreis auf „Fortlaufend“ stellen"),
				message: U(y)("rechnungswerk", "Der Angebots-Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Fortfahren?"),
				confirmLabel: U(y)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[55] ||= (e) => O.value = !1,
				onConfirm: vt
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-b7118c8b"]]), gQ = { class: "rw-view" }, _Q = { class: "rw-view__head" }, vQ = { class: "rw-view__actions" }, yQ = ["placeholder", "aria-label"], bQ = { class: "rw-hint" }, xQ = {
	key: 2,
	class: "rw-table-wrap"
}, SQ = { class: "rw-table" }, CQ = { class: "rw-muted" }, wQ = 50, TQ = /* @__PURE__ */ W({
	__name: "AuditView",
	setup(e) {
		let t = T([]), r = T(""), i = T(!1), a = T(!1), o = T(!1), s = T(""), c = 0;
		async function u(e) {
			let n = ++c;
			i.value = !0, s.value = "";
			try {
				let i = await e5(r.value.trim(), wQ, e);
				if (n !== c) return;
				let a = new Set(t.value.map((e) => e.id));
				t.value = e === 0 ? i : [...t.value, ...i.filter((e) => !a.has(e.id))], o.value = i.length === wQ;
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
		}), _r(() => u(0)), (e, c) => {
			let u = Se("router-link");
			return X(), H("div", gQ, [
				n("div", _Q, [n("h2", null, G(U(y)("rechnungswerk", "Protokoll")), 1), n("div", vQ, [Z(n("input", {
					"onUpdate:modelValue": c[0] ||= (e) => r.value = e,
					class: "rw-input",
					type: "search",
					placeholder: U(y)("rechnungswerk", "Nach Nummer filtern"),
					"aria-label": U(y)("rechnungswerk", "Nach Nummer filtern")
				}, null, 8, yQ), [[D, r.value]])])]),
				n("p", bQ, G(U(y)("rechnungswerk", "Wer was an Rechnungen und Angeboten getan hat, auch über API-Schlüssel. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1),
				s.value ? (X(), z(U($), {
					key: 0,
					type: "error",
					text: s.value
				}, null, 8, ["text"])) : J("", !0),
				a.value && t.value.length === 0 && !s.value ? (X(), z(U(ve), {
					key: 1,
					name: U(y)("rechnungswerk", "Keine Einträge")
				}, {
					icon: N(() => [R(_f, { size: 20 })]),
					_: 1
				}, 8, ["name"])) : t.value.length > 0 ? (X(), H("div", xQ, [n("table", SQ, [n("thead", null, [n("tr", null, [
					n("th", null, G(U(y)("rechnungswerk", "Zeitpunkt")), 1),
					n("th", null, G(U(y)("rechnungswerk", "Beleg")), 1),
					n("th", null, G(U(y)("rechnungswerk", "Vorgang")), 1),
					n("th", null, G(U(y)("rechnungswerk", "Durch")), 1)
				])]), n("tbody", null, [(X(!0), H(I, null, l(t.value, (e) => (X(), H("tr", { key: e.id }, [
					n("td", CQ, G(U(i5)(e.createdAt)), 1),
					n("td", null, [e.documentExists && e.documentType !== "recurring_template" ? (X(), z(u, {
						key: 0,
						to: (e.documentType === "recurring_template" ? null : {
							name: e.documentType === "recurring" ? "recurring-detail" : e.documentType === "quote" ? "quote-detail" : "invoice-detail",
							params: { id: String(e.documentId) }
						}) ?? {
							name: "audit",
							params: {}
						}
					}, {
						default: N(() => [V(G(U(r5)(e)), 1)]),
						_: 2
					}, 1032, ["to"])) : (X(), H(I, { key: 1 }, [V(G(U(r5)(e)), 1)], 64))]),
					n("td", null, G(U(t5)(e.action)), 1),
					n("td", null, G(U(n5)(e)), 1)
				]))), 128))])])])) : J("", !0),
				o.value ? (X(), z(U(Y), {
					key: 3,
					disabled: i.value,
					onClick: d
				}, {
					default: N(() => [V(G(U(y)("rechnungswerk", "Mehr laden")), 1)]),
					_: 1
				}, 8, ["disabled"])) : J("", !0)
			]);
		};
	}
}), EQ = {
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
}, e$ = ["aria-hidden", "aria-label"], t$ = [
	"fill",
	"width",
	"height"
], n$ = { key: 0 }, r$ = /*#__PURE__*/ Q(EQ, [["render", function(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon chevron-down-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", n$, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z" }, null, -1)], 8, t$))], 16, e$);
}]]), i$ = {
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
}, a$ = ["aria-hidden", "aria-label"], o$ = [
	"fill",
	"width",
	"height"
], s$ = { key: 0 }, c$ = /*#__PURE__*/ Q(i$, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", s$, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, o$))], 16, a$);
}]]), l$ = {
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
}, u$ = ["aria-hidden", "aria-label"], d$ = [
	"fill",
	"width",
	"height"
], f$ = { key: 0 }, p$ = /*#__PURE__*/ Q(l$, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", f$, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M17.8 21.2L15 18.2L16.2 17L17.8 18.6L21.4 15L22.6 16.4L17.8 21.2M13 10H10V17H12.1C12.2 16.2 12.6 15.4 13 14.7V10M16 10V12.3C16.6 12.1 17.3 12 18 12C18.3 12 18.7 12 19 12.1V10H16M12.1 19H2V22H13.5C12.8 21.2 12.3 20.1 12.1 19M21 6L11.5 1L2 6V8H21V6M7 17V10H4V17H7Z" }, null, -1)], 8, d$))], 16, u$);
}]]), m$ = {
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
}, h$ = ["aria-hidden", "aria-label"], g$ = [
	"fill",
	"width",
	"height"
], _$ = { key: 0 }, v$ = /*#__PURE__*/ Q(m$, [["render", function(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", _$, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z" }, null, -1)], 8, g$))], 16, h$);
}]]), y$ = { class: "rw-view" }, b$ = { class: "rw-view__head" }, x$ = { class: "rw-skipped" }, S$ = { class: "rw-section" }, C$ = { class: "rw-toolbar" }, w$ = ["aria-label"], T$ = [
	"data-scheme",
	"aria-pressed",
	"onClick"
], E$ = { class: "rw-field rw-until-field" }, De = { class: "rw-hint" }, Oe = {
	key: 1,
	class: "rw-hint"
}, ke = {
	key: 2,
	class: "rw-table-wrap"
}, Ae = { class: "rw-table" }, je = { class: "rw-col-check" }, Me = { class: "hidden-visually" }, Ne = { class: "num" }, Pe = { class: "rw-due" }, Fe = { class: "rw-col-check" }, Ie = [
	"checked",
	"disabled",
	"aria-label",
	"onChange"
], Le = { class: "rw-nowrap" }, Re = { class: "rw-nowrap" }, ze = {
	key: 0,
	class: "rw-subline"
}, Be = { class: "rw-nowrap" }, Ve = { class: "rw-nowrap" }, He = ["title"], Ue = { class: "hidden-visually" }, We = { class: "num" }, Ge = { class: "rw-due-actions" }, Ke = { class: "rw-chip rw-chip--sum rw-due-sum" }, qe = {
	key: 0,
	class: "rw-section"
}, Je = { class: "rw-hint" }, Ye = { class: "rw-table-wrap" }, Xe = { class: "rw-table" }, Ze = { class: "num" }, Qe = { class: "rw-problems" }, $e = { class: "rw-nowrap" }, Dt = { class: "rw-nowrap" }, Ot = { class: "rw-nowrap" }, kt = { class: "rw-problem-reason" }, At = { class: "num" }, jt = { class: "rw-section" }, Mt = {
	key: 0,
	class: "rw-hint"
}, Nt = {
	key: 1,
	class: "rw-table-wrap"
}, Pt = { class: "rw-table" }, Ft = { class: "num" }, It = { class: "num" }, Lt = { class: "rw-batches" }, Rt = { class: "rw-batch" }, zt = { class: "rw-nowrap" }, Bt = { class: "rw-subline" }, Vt = { class: "rw-nowrap" }, Ht = { class: "num" }, Ut = { class: "num" }, Wt = {
	key: 0,
	class: "rw-subline"
}, Gt = { class: "rw-col-actions" }, Kt = { class: "rw-actions" }, qt = {
	key: 0,
	class: "rw-batch-items"
}, Jt = { colspan: "7" }, Yt = {
	key: 1,
	class: "rw-table rw-table--nested"
}, Xt = { class: "num" }, Zt = { class: "rw-nowrap" }, Qt = { class: "rw-nowrap" }, $t = { class: "num" }, Dn = { class: "rw-subline" }, On = { class: "rw-col-actions" }, kn = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "SepaBatchesView",
	setup(e) {
		let t = ["CORE", "B2B"], r = bh(), i = yh(), a = j(() => i.info?.canEdit === !0), o = T(null), s = T([]), c = T("CORE"), u = T(""), d = T(/* @__PURE__ */ new Set()), f = T(!1), p = T(!1), h = T(""), g = T(""), _ = T([]), v = T(null), ee = j(() => (o.value?.items ?? []).filter((e) => e.problem === null && e.scheme === c.value)), b = j(() => (o.value?.items ?? []).filter((e) => e.problem !== null)), x = T(null), te = T([]), ne = T(!1), S = T(null), C = j(() => ee.value.filter((e) => d.value.has(e.invoiceId)).map((e) => e.invoiceId)), w = j(() => ee.value.filter((e) => d.value.has(e.invoiceId)).reduce((e, t) => e + t.totalCents, 0));
		function re(e) {
			return e === "B2B" ? y("rechnungswerk", "Firmenlastschrift") : y("rechnungswerk", "Basislastschrift");
		}
		let E = T7;
		function ie(e) {
			return e.status === "submitted" && e.submittedAt !== null ? y("rechnungswerk", "am {date} von {user}", {
				date: E7(e.submittedAt),
				user: e.submittedByName ?? e.submittedBy ?? "—"
			}) : e.status === "discarded" && e.discardedAt !== null ? y("rechnungswerk", "am {date} von {user}", {
				date: E7(e.discardedAt),
				user: e.discardedByName ?? e.discardedBy ?? "—"
			}) : "";
		}
		async function ae(e) {
			ne.value = !0;
			try {
				let t = (await gx(e)).items;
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
					g.value = await Sx(t.invoiceId, t.number, e);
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
				let e = await mx(u.value);
				o.value = e, u.value = e.until, d.value = new Set(e.items.filter((e) => e.problem === null).map((e) => e.invoiceId));
			} catch (e) {
				se(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				f.value = !1;
			}
		}
		async function le() {
			try {
				s.value = await hx();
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
				sum: vv(w.value),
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
						let e = await _x(C.value, c.value);
						_.value = e.skipped, g.value = y("rechnungswerk", "Sammeldatei erzeugt, Anzahl Lastschriften: {count}. Jetzt herunterladen und bei der Bank einreichen.", { count: e.batch.txCount });
					} else if (e.kind === "submit") {
						let t = await vx(e.batch.id), n = Array.isArray(t.warnings) ? [] : t.warnings.revokedMandates ?? [];
						g.value = n.length > 0 ? y("rechnungswerk", "Als eingereicht markiert. Achtung, inzwischen widerrufen oder verfallen: {mandates}. Diese Einzüge bitte mit der Bank klären.", { mandates: n.join(", ") }) : y("rechnungswerk", "Als eingereicht markiert.");
					} else await yx(e.batch.id), g.value = y("rechnungswerk", "Sammeldatei verworfen. Die Rechnungen sind wieder fällig.");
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
		return _r(async () => {
			await Promise.all(r ? [ce(), le()] : [le()]);
		}), (e, i) => {
			let T = Se("router-link");
			return X(), H("div", y$, [
				n("div", b$, [n("h2", null, G(U(y)("rechnungswerk", "Lastschriften")), 1)]),
				h.value ? (X(), z(U($), {
					key: 0,
					type: "error",
					text: h.value
				}, null, 8, ["text"])) : J("", !0),
				g.value ? (X(), z(U($), {
					key: 1,
					type: "success",
					text: g.value
				}, null, 8, ["text"])) : J("", !0),
				_.value.length > 0 ? (X(), z(U($), {
					key: 2,
					type: "warning",
					text: U(y)("rechnungswerk", "Nicht in die Datei aufgenommen:")
				}, {
					default: N(() => [n("ul", x$, [(X(!0), H(I, null, l(_.value, (e) => (X(), H("li", { key: e.invoiceId }, G(e.number ?? `#${e.invoiceId}`) + ": " + G(e.message), 1))), 128))])]),
					_: 1
				}, 8, ["text"])) : J("", !0),
				U(r) ? J("", !0) : (X(), z(U($), {
					key: 3,
					type: "warning",
					text: U(y)("rechnungswerk", "Neue Sammeldateien erfordern eine aktive WerkPlus-Lizenz. Offene Dateien lassen sich weiter herunterladen, als eingereicht markieren oder verwerfen.")
				}, null, 8, ["text"])),
				U(r) ? (X(), H(I, { key: 4 }, [n("section", S$, [
					n("h3", null, G(U(y)("rechnungswerk", "Fällige Lastschriften")), 1),
					(X(!0), H(I, null, l(o.value?.blocking ?? [], (e) => (X(), z(U($), {
						key: e,
						type: "error",
						text: e
					}, null, 8, ["text"]))), 128)),
					n("div", C$, [n("div", {
						class: "rw-seg",
						role: "group",
						"aria-label": U(y)("rechnungswerk", "Lastschriftart")
					}, [(X(), H(I, null, l(t, (e) => n("button", {
						key: e,
						type: "button",
						"data-scheme": e,
						class: q(["rw-seg__btn", { active: c.value === e }]),
						"aria-pressed": c.value === e,
						onClick: (t) => c.value = e
					}, G(re(e)), 11, T$)), 64))], 8, w$), n("label", E$, [n("span", null, G(U(y)("rechnungswerk", "Fällig bis")), 1), Z(n("input", {
						"onUpdate:modelValue": i[0] ||= (e) => u.value = e,
						class: "rw-input rw-until",
						type: "date",
						onChange: ce
					}, null, 544), [[D, u.value]])])]),
					n("p", De, G(U(y)("rechnungswerk", "Eingezogen wird am Fälligkeitstag, frühestens am {date} (Einreichungsvorlauf). Eine Datei enthält nur eine Lastschriftart.", { date: U(E)(o.value?.earliestCollection ?? null) })), 1),
					f.value && !o.value ? (X(), z(U(xe), {
						key: 0,
						size: 32
					})) : ee.value.length === 0 ? (X(), H("p", Oe, G(U(y)("rechnungswerk", "Keine fälligen Lastschriften dieser Art.")), 1)) : (X(), H("div", ke, [n("table", Ae, [n("thead", null, [n("tr", null, [
						n("th", je, [n("span", Me, G(U(y)("rechnungswerk", "Auswahl")), 1)]),
						n("th", null, G(U(y)("rechnungswerk", "Nummer")), 1),
						n("th", null, G(U(y)("rechnungswerk", "Empfänger")), 1),
						n("th", null, G(U(y)("rechnungswerk", "Mandat")), 1),
						n("th", null, G(U(y)("rechnungswerk", "Fällig")), 1),
						n("th", null, G(U(y)("rechnungswerk", "Einzug")), 1),
						n("th", Ne, G(U(y)("rechnungswerk", "Betrag")), 1)
					])]), n("tbody", Pe, [(X(!0), H(I, null, l(ee.value, (e) => (X(), H("tr", { key: e.invoiceId }, [
						n("td", Fe, [n("input", {
							type: "checkbox",
							checked: d.value.has(e.invoiceId),
							disabled: !a.value,
							"aria-label": U(y)("rechnungswerk", "Rechnung {number} einziehen", { number: e.number ?? "" }),
							onChange: (t) => function(e, t) {
								let n = new Set(d.value);
								t ? n.add(e) : n.delete(e), d.value = n;
							}(e.invoiceId, t.target.checked)
						}, null, 40, Ie)]),
						n("td", Le, G(e.number), 1),
						n("td", null, G(e.recipientName ?? "—"), 1),
						n("td", Re, [V(G(e.mandateReference ?? "—") + " ", 1), e.sequenceType && e.sequenceType !== "RCUR" ? (X(), H("div", ze, G(e.sequenceType === "FNAL" ? y("rechnungswerk", "Letztmalig, beendet das Mandat") : y("rechnungswerk", "Einmalig, beendet das Mandat")), 1)) : J("", !0)]),
						n("td", Be, G(U(E)(e.dueDate)), 1),
						n("td", Ve, [V(G(U(E)(e.collectionDate)) + " ", 1), e.dueDate && e.collectionDate > e.dueDate ? (X(), H(I, { key: 0 }, [n("span", {
							class: "rw-later",
							"aria-hidden": "true",
							title: U(y)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")
						}, "*", 8, He), n("span", Ue, G(U(y)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")), 1)], 64)) : J("", !0)]),
						n("td", We, G(U(vv)(e.totalCents)), 1)
					]))), 128))])])])),
					n("div", Ge, [n("span", Ke, [V(G(U(y)("rechnungswerk", "{count} ausgewählt:", { count: C.value.length })) + " ", 1), n("strong", null, G(U(vv)(w.value)), 1)]), a.value ? (X(), z(U(Y), {
						key: 0,
						class: "rw-create",
						variant: "primary",
						disabled: C.value.length === 0 || (o.value?.blocking.length ?? 0) > 0 || p.value,
						onClick: i[1] ||= (e) => v.value = { kind: "create" }
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Sammeldatei erzeugen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : J("", !0)])
				]), b.value.length > 0 ? (X(), H("section", qe, [
					n("h3", null, G(U(y)("rechnungswerk", "Probleme")), 1),
					n("p", Je, G(U(y)("rechnungswerk", "Diese fälligen Lastschrift-Rechnungen können derzeit nicht eingezogen werden. Der Grund steht in der Zeile.")), 1),
					n("div", Ye, [n("table", Xe, [n("thead", null, [n("tr", null, [
						n("th", null, G(U(y)("rechnungswerk", "Nummer")), 1),
						n("th", null, G(U(y)("rechnungswerk", "Empfänger")), 1),
						n("th", null, G(U(y)("rechnungswerk", "Mandat")), 1),
						n("th", null, G(U(y)("rechnungswerk", "Fällig")), 1),
						n("th", null, G(U(y)("rechnungswerk", "Grund")), 1),
						n("th", Ze, G(U(y)("rechnungswerk", "Betrag")), 1)
					])]), n("tbody", Qe, [(X(!0), H(I, null, l(b.value, (e) => (X(), H("tr", { key: e.invoiceId }, [
						n("td", $e, [R(T, {
							class: "rw-doc-link",
							to: {
								name: "invoice-detail",
								params: { id: String(e.invoiceId) }
							}
						}, {
							default: N(() => [V(G(e.number), 1)]),
							_: 2
						}, 1032, ["to"])]),
						n("td", null, G(e.recipientName ?? "—"), 1),
						n("td", Dt, G(e.mandateReference ?? "—"), 1),
						n("td", Ot, G(U(E)(e.dueDate)), 1),
						n("td", kt, G(e.problem?.message), 1),
						n("td", At, G(U(vv)(e.totalCents)), 1)
					]))), 128))])])])
				])) : J("", !0)], 64)) : J("", !0),
				n("section", jt, [n("h3", null, G(U(y)("rechnungswerk", "Sammeldateien")), 1), s.value.length === 0 ? (X(), H("p", Mt, G(U(y)("rechnungswerk", "Noch keine Sammeldatei erzeugt.")), 1)) : (X(), H("div", Nt, [n("table", Pt, [n("thead", null, [n("tr", null, [
					n("th", null, G(U(y)("rechnungswerk", "Erzeugt")), 1),
					n("th", null, G(U(y)("rechnungswerk", "Art")), 1),
					n("th", null, G(U(y)("rechnungswerk", "Einzug")), 1),
					n("th", Ft, G(U(y)("rechnungswerk", "Anzahl")), 1),
					n("th", It, G(U(y)("rechnungswerk", "Summe")), 1),
					n("th", null, G(U(y)("rechnungswerk", "Status")), 1),
					i[4] ||= n("th", { class: "rw-col-actions" }, null, -1)
				])]), n("tbody", Lt, [(X(!0), H(I, null, l(s.value, (e) => {
					var t;
					return X(), H(I, { key: e.id }, [n("tr", Rt, [
						n("td", zt, [V(G(U(E7)(e.createdAt)) + " ", 1), n("div", Bt, G(e.msgId), 1)]),
						n("td", null, G(re(e.scheme)), 1),
						n("td", Vt, G(function(e) {
							let t = E(e.collectionDateMin);
							return e.collectionDateMax && e.collectionDateMax !== e.collectionDateMin ? `${t} – ${E(e.collectionDateMax)}` : t;
						}(e)), 1),
						n("td", Ht, G(e.txCount), 1),
						n("td", Ut, G(U(vv)(e.totalCents)), 1),
						n("td", null, [V(G((t = e.status) === "submitted" ? y("rechnungswerk", "Eingereicht") : t === "discarded" ? y("rechnungswerk", "Verworfen") : y("rechnungswerk", "Offen")) + " ", 1), ie(e) ? (X(), H("div", Wt, G(ie(e)), 1)) : J("", !0)]),
						n("td", Gt, [n("div", Kt, [
							R(U(Y), {
								class: "rw-positions",
								variant: "tertiary",
								"aria-expanded": x.value === e.id ? "true" : "false",
								"aria-label": x.value === e.id ? U(y)("rechnungswerk", "Positionen ausblenden") : U(y)("rechnungswerk", "Positionen"),
								title: x.value === e.id ? U(y)("rechnungswerk", "Positionen ausblenden") : U(y)("rechnungswerk", "Positionen"),
								onClick: (t) => O(e)
							}, {
								icon: N(() => [x.value === e.id ? (X(), z(c$, {
									key: 0,
									size: 20
								})) : (X(), z(r$, {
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
							e.status === "discarded" ? J("", !0) : (X(), z(U(Y), {
								key: 0,
								class: "rw-download",
								variant: "tertiary",
								"aria-label": U(y)("rechnungswerk", "Herunterladen"),
								title: U(y)("rechnungswerk", "Herunterladen"),
								onClick: (t) => U(bx)(e.id)
							}, {
								icon: N(() => [R(e_, { size: 20 })]),
								_: 1
							}, 8, [
								"aria-label",
								"title",
								"onClick"
							])),
							a.value && e.status === "created" ? (X(), z(U(m), {
								key: 1,
								disabled: p.value,
								"aria-label": U(y)("rechnungswerk", "Aktionen")
							}, {
								default: N(() => [R(U(he), {
									class: "rw-submit",
									closeAfterClick: !0,
									onClick: (t) => v.value = {
										kind: "submit",
										batch: e
									}
								}, {
									icon: N(() => [R(p$, { size: 20 })]),
									default: N(() => [V(" " + G(U(y)("rechnungswerk", "Als eingereicht markieren")), 1)]),
									_: 1
								}, 8, ["onClick"]), R(U(he), {
									class: "rw-discard",
									closeAfterClick: !0,
									onClick: (t) => v.value = {
										kind: "discard",
										batch: e
									}
								}, {
									icon: N(() => [R(v$, { size: 20 })]),
									default: N(() => [V(" " + G(U(y)("rechnungswerk", "Verwerfen")), 1)]),
									_: 1
								}, 8, ["onClick"])]),
								_: 2
							}, 1032, ["disabled", "aria-label"])) : J("", !0)
						])])
					]), x.value === e.id ? (X(), H("tr", qt, [n("td", Jt, [ne.value ? (X(), z(U(xe), {
						key: 0,
						size: 24
					})) : (X(), H("table", Yt, [n("thead", null, [n("tr", null, [
						n("th", null, G(U(y)("rechnungswerk", "Rechnung")), 1),
						n("th", null, G(U(y)("rechnungswerk", "Zahler")), 1),
						n("th", null, G(U(y)("rechnungswerk", "Mandat")), 1),
						n("th", Xt, G(U(y)("rechnungswerk", "Betrag")), 1),
						n("th", null, G(U(y)("rechnungswerk", "Stand")), 1),
						i[5] ||= n("th", { class: "rw-col-actions" }, null, -1)
					])]), n("tbody", null, [(X(!0), H(I, null, l(te.value, (t) => (X(), H("tr", {
						key: t.id,
						class: "rw-item"
					}, [
						n("td", Zt, [R(T, {
							class: "rw-doc-link",
							to: {
								name: "invoice-detail",
								params: { id: String(t.invoiceId) }
							}
						}, {
							default: N(() => [V(G(t.invoiceNumber), 1)]),
							_: 2
						}, 1032, ["to"])]),
						n("td", null, G(t.debtorName ?? "—"), 1),
						n("td", Qt, G(t.mandateReference), 1),
						n("td", $t, G(U(vv)(t.amountCents)), 1),
						n("td", null, [t.status === "returned" ? (X(), H(I, { key: 0 }, [V(G(U(y)("rechnungswerk", "Zurückgegeben")) + " ", 1), n("div", Dn, G(function(e) {
							let t = e.returnedAt === null ? "—" : E7(e.returnedAt);
							return e.returnReason ? y("rechnungswerk", "{reason}, erfasst am {date}", {
								reason: e.returnReason,
								date: t
							}) : y("rechnungswerk", "erfasst am {date}", { date: t });
						}(t)), 1)], 64)) : (X(), H(I, { key: 1 }, [V(G(e.status === "submitted" ? U(y)("rechnungswerk", "Eingereicht") : U(y)("rechnungswerk", "In der Datei")), 1)], 64))]),
						n("td", On, [a.value && e.status === "submitted" && t.status === "included" ? (X(), z(U(Y), {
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
							default: N(() => [V(G(U(y)("rechnungswerk", "Als Rücklastschrift erfassen")), 1)]),
							_: 1
						}, 8, ["disabled", "onClick"])) : J("", !0)])
					]))), 128))])]))])])) : J("", !0)], 64);
				}), 128))])])]))]),
				R(w6, {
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
				R(dx, {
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
}), [["__scopeId", "data-v-a997f564"]]), An = { class: "rw-view" }, jn = { class: "rw-view__head" }, Mn = {
	key: 5,
	class: "rw-table-wrap"
}, Nn = { class: "rw-table" }, Pn = { class: "num" }, Fn = ["onClick"], In = { class: "num" }, Ln = { class: "rw-col-actions" }, Rn = {
	key: 0,
	class: "rw-actions"
}, zn = { class: "rw-resume-choice" }, Bn = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "RecurringView",
	setup(e) {
		let t = ms(), r = l7(), i = yh(), a = j(() => !Sh()), o = j(() => i.info?.canEdit === !0), s = j(() => o.value && !a.value), c = T(""), u = T(!1), d = T(""), f = T(null), p = T(null), m = T(!1), h = (e) => ({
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
		return _r(() => {
			r.fetchAll().catch((e) => b(e, y("rechnungswerk", "Laden fehlgeschlagen")));
		}), (e, i) => (X(), H("div", An, [
			n("div", jn, [n("h2", null, G(U(y)("rechnungswerk", "Serienrechnungen")), 1), s.value ? (X(), z(U(Y), {
				key: 0,
				variant: "primary",
				onClick: v
			}, {
				default: N(() => [V(G(U(y)("rechnungswerk", "Serie anlegen")), 1)]),
				_: 1
			})) : J("", !0)]),
			c.value ? (X(), z(U($), {
				key: 0,
				type: "error",
				text: c.value
			}, er({ _: 2 }, [u.value ? {
				name: "actions",
				fn: N(() => [R(px)]),
				key: "0"
			} : void 0]), 1032, ["text"])) : J("", !0),
			a.value ? (X(), z(U($), {
				key: 1,
				type: "info",
				text: U(y)("rechnungswerk", "Serienrechnungen sind Teil von WerkPlus. Der geplante Lauf ist pausiert.")
			}, {
				actions: N(() => [R(px)]),
				_: 1
			}, 8, ["text"])) : J("", !0),
			d.value ? (X(), z(U($), {
				key: 2,
				type: "success",
				text: d.value
			}, null, 8, ["text"])) : J("", !0),
			U(r).loading && U(r).series.length === 0 ? (X(), z(U(xe), {
				key: 3,
				size: 32
			})) : !U(r).loading && U(r).series.length === 0 ? (X(), z(U(ve), {
				key: 4,
				name: U(y)("rechnungswerk", "Noch keine Serienrechnungen"),
				description: U(y)("rechnungswerk", "Lege eine Serie aus einer Rechnungsvorlage an. In dieser Phase werden dabei noch keine Rechnungen erzeugt.")
			}, {
				icon: N(() => [R(ap, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : U(r).series.length > 0 ? (X(), H("div", Mn, [n("table", Nn, [n("thead", null, [n("tr", null, [
				n("th", null, G(U(y)("rechnungswerk", "Status")), 1),
				n("th", null, G(U(y)("rechnungswerk", "Name")), 1),
				n("th", null, G(U(y)("rechnungswerk", "Empfänger")), 1),
				n("th", null, G(U(y)("rechnungswerk", "Intervall")), 1),
				n("th", null, G(U(y)("rechnungswerk", "Nächster Termin")), 1),
				n("th", null, G(U(y)("rechnungswerk", "Modus")), 1),
				n("th", Pn, G(U(y)("rechnungswerk", "Brutto")), 1),
				i[1] ||= n("th", { class: "rw-col-actions" }, null, -1)
			])]), n("tbody", null, [(X(!0), H(I, null, l(U(r).series, (e) => (X(), H("tr", {
				key: e.id,
				class: "rw-row-clickable rw-recurring-row",
				onClick: (n) => function(e) {
					t.push({
						name: "recurring-detail",
						params: { id: String(e) }
					});
				}(e.id)
			}, [
				n("td", null, G(h(e.status)), 1),
				n("td", null, G(e.name), 1),
				n("td", null, G(e.template.recipientName ?? U(y)("rechnungswerk", "Ohne Empfänger")), 1),
				n("td", null, G(g(e.intervalMonths)), 1),
				n("td", null, G(U(T7)(e.nextRunDate)), 1),
				n("td", null, G(_(e.mode)), 1),
				n("td", In, G(U(vv)(e.template.totalCents)), 1),
				n("td", Ln, [o.value ? (X(), H("div", Rn, [
					e.status === "active" ? (X(), z(U(Y), {
						key: 0,
						variant: "tertiary",
						onClick: L((t) => function(e) {
							p.value = e, f.value = "pause";
						}(e), ["stop"])
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Anhalten")), 1)]),
						_: 1
					}, 8, ["onClick"])) : e.status === "paused" && s.value ? (X(), z(U(Y), {
						key: 1,
						variant: "tertiary",
						onClick: L((t) => function(e) {
							s.value && (p.value = e, m.value = !1, f.value = "resume");
						}(e), ["stop"])
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Fortsetzen")), 1)]),
						_: 1
					}, 8, ["onClick"])) : J("", !0),
					e.status !== "ended" && s.value ? (X(), z(U(Y), {
						key: 2,
						variant: "tertiary",
						onClick: L((t) => function(e) {
							s.value && (p.value = e, f.value = "end");
						}(e), ["stop"])
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Beenden")), 1)]),
						_: 1
					}, 8, ["onClick"])) : J("", !0),
					R(U(Y), {
						variant: "tertiary",
						onClick: L((t) => function(e) {
							p.value = e, f.value = "delete";
						}(e), ["stop"])
					}, {
						default: N(() => [V(G(U(y)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["onClick"])
				])) : J("", !0)])
			], 8, Fn))), 128))])])])) : J("", !0),
			R(w6, {
				open: f.value === "pause",
				name: U(y)("rechnungswerk", "Serie anhalten"),
				message: U(y)("rechnungswerk", "Solange die Serie angehalten ist, werden für sie keine Termine vorgemerkt."),
				confirmLabel: U(y)("rechnungswerk", "Anhalten"),
				onClose: ee,
				onConfirm: x
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			R(w6, {
				open: f.value === "resume",
				name: U(y)("rechnungswerk", "Serie fortsetzen"),
				message: U(y)("rechnungswerk", "Wie sollen verpasste Termine behandelt werden?"),
				confirmLabel: U(y)("rechnungswerk", "Fortsetzen"),
				onClose: ee,
				onConfirm: te
			}, {
				default: N(() => [n("label", zn, [Z(n("input", {
					"onUpdate:modelValue": i[0] ||= (e) => m.value = e,
					type: "checkbox"
				}, null, 512), [[rt, m.value]]), V(" " + G(U(y)("rechnungswerk", "Verpasste Termine für spätere Entwürfe vormerken")), 1)])]),
				_: 1
			}, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			R(w6, {
				open: f.value === "end",
				name: U(y)("rechnungswerk", "Serie beenden"),
				message: U(y)("rechnungswerk", "Die Serie wird endgültig beendet. Bereits erzeugte Rechnungen bleiben unverändert."),
				confirmLabel: U(y)("rechnungswerk", "Beenden"),
				destructive: "",
				onClose: ee,
				onConfirm: ne
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			R(w6, {
				open: f.value === "delete",
				name: U(y)("rechnungswerk", "Serie löschen"),
				message: U(y)("rechnungswerk", "Nur eine Serie ohne bereits erzeugte Läufe kann gelöscht werden."),
				confirmLabel: U(y)("rechnungswerk", "Löschen"),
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
}), [["__scopeId", "data-v-7e7efa41"]]), Vn = {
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
}, Hn = ["aria-hidden", "aria-label"], Un = [
	"fill",
	"width",
	"height"
], Wn = { key: 0 }, Gn = /*#__PURE__*/ Q(Vn, [["render", function(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon alert-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Wn, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16" }, null, -1)], 8, Un))], 16, Hn);
}]]), Kn = {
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
}, qn = ["aria-hidden", "aria-label"], Jn = [
	"fill",
	"width",
	"height"
], Yn = { key: 0 }, Xn = /*#__PURE__*/ Q(Kn, [["render", function(e, t, r, i, a, o) {
	return X(), H("span", K(e.$attrs, {
		"aria-hidden": r.title ? null : "true",
		"aria-label": r.title,
		class: "material-design-icon file-upload-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(X(), H("svg", {
		fill: r.fillColor,
		class: "material-design-icon__svg",
		width: r.size,
		height: r.size,
		viewBox: "0 0 24 24"
	}, [r.title ? (X(), H("title", Yn, G(r.title), 1)) : J("", !0), t[1] ||= n("path", { d: "M14,2L20,8V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2H14M18,20V9H13V4H6V20H18M12,12L16,16H13.5V19H10.5V16H8L12,12Z" }, null, -1)], 8, Jn))], 16, qn);
}]]), Zn = (e, t) => gm("/einvoice-check", e, t), Qn = (e) => dm(`/invoices/${e}/einvoice-check`);
// src/utils/einvoiceLabels.ts
function $n(e, t) {
	return t === null || t === "" ? "—" : Object.hasOwn(e, t) ? `${e[t]} (${t})` : t;
}
var Dr = (e) => $n({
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
}, e), Or = (e) => $n({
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
}, e), kr = (e) => $n({
	S: y("rechnungswerk", "Regelsteuersatz"),
	Z: y("rechnungswerk", "Nullsatz"),
	E: y("rechnungswerk", "Steuerbefreit"),
	AE: y("rechnungswerk", "Steuerschuldnerschaft des Leistungsempfängers"),
	K: y("rechnungswerk", "Innergemeinschaftliche Lieferung"),
	G: y("rechnungswerk", "Ausfuhr"),
	O: y("rechnungswerk", "Nicht steuerbar"),
	L: y("rechnungswerk", "Kanarische Inseln"),
	M: y("rechnungswerk", "Ceuta und Melilla")
}, e), Ar = (e) => $n({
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
function jr(e) {
	return e === null ? "—" : new Intl.NumberFormat(k(), {
		style: "percent",
		maximumFractionDigits: 2
	}).format(e / 1e4);
}
function Mr(e) {
	if (e === null) return "—";
	let t = /^(-?)(\d+)(?:\.(\d+))?$/.exec(e);
	if (t === null) return e;
	let n = new Intl.NumberFormat(k()).formatToParts(1234.5), r = n.find((e) => e.type === "group")?.value ?? "", i = n.find((e) => e.type === "decimal")?.value ?? ",", a = t[2].replace(/\B(?=(\d{3})+(?!\d))/g, r);
	return t[1] + a + (t[3] ? i + t[3] : "");
}
function Nr(e) {
	return e === null ? "—" : /^\d{4}-\d{2}-\d{2}$/.test(e) && !Number.isNaN(Date.parse(e + "T00:00:00Z")) ? T7(e) : e;
}
// src/views/EInvoiceCheckView.vue?vue&type=script&setup=true&lang.ts
var Pr = { class: "rw-view" }, Fr = { class: "rw-view__head" }, Ir = { class: "rw-section" }, Lr = { class: "rw-hint" }, Rr = ["aria-label"], zr = {
	class: "rw-section",
	"data-test": "findings"
}, Br = {
	key: 0,
	class: "rw-hint"
}, Vr = { class: "rw-einv-findings" }, Hr = {
	key: 0,
	class: "rw-einv-rule"
}, Ur = {
	key: 0,
	class: "rw-einv-rule"
}, Wr = { class: "rw-hint" }, Gr = { class: "rw-section" }, Kr = { class: "rw-einv-facts" }, qr = {
	key: 0,
	class: "rw-einv-term"
}, Jr = { class: "rw-einv-parties" }, Yr = { class: "rw-einv-facts" }, Xr = {
	key: 0,
	class: "rw-einv-term"
}, Zr = { class: "rw-section" }, Qr = { class: "rw-einv-facts" }, $r = {
	key: 0,
	class: "rw-einv-term"
}, Di = {
	class: "rw-section",
	"data-test": "lines"
}, Oi = {
	key: 0,
	class: "rw-hint"
}, ki = {
	key: 1,
	class: "rw-table-wrap"
}, Ai = { class: "rw-table" }, ji = { class: "num" }, Mi = { class: "num" }, Ni = { class: "num" }, Pi = {
	key: 0,
	class: "rw-subline"
}, Fi = { class: "num" }, Ii = { class: "num" }, Li = { class: "num" }, Ri = {
	key: 0,
	class: "rw-section"
}, zi = { class: "rw-table-wrap" }, Bi = { class: "rw-table" }, Vi = { class: "num" }, Hi = { class: "num" }, Ui = { class: "rw-section" }, Wi = {
	key: 0,
	class: "rw-hint"
}, Gi = {
	key: 1,
	class: "rw-table-wrap"
}, Ki = { class: "rw-table" }, qi = { class: "num" }, Ji = { class: "num" }, Yi = { class: "num" }, Xi = { class: "num" }, Zi = {
	class: "rw-section",
	"data-test": "totals"
}, Qi = { class: "rw-einv-facts" }, $i = {
	key: 0,
	class: "rw-einv-term"
}, Da = { class: "rw-einv-amount" }, Oa = [
	{
		path: "/",
		redirect: { name: "invoices" }
	},
	{
		path: "/invoices",
		name: "invoices",
		component: a2
	},
	{
		path: "/invoices/new",
		name: "invoice-new",
		component: eD
	},
	{
		path: "/invoices/:id",
		name: "invoice-detail",
		component: eD,
		props: !0
	},
	{
		path: "/quotes",
		name: "quotes",
		component: _D
	},
	{
		path: "/quotes/new",
		name: "quote-new",
		component: eD
	},
	{
		path: "/quotes/:id",
		name: "quote-detail",
		component: eD,
		props: !0
	},
	{
		path: "/recurring",
		name: "recurring",
		component: Bn
	},
	{
		path: "/recurring/new",
		name: "recurring-new",
		component: eD
	},
	{
		path: "/recurring/:id",
		name: "recurring-detail",
		component: eD,
		props: !0
	},
	{
		path: "/sepa-batches",
		name: "sepa-batches",
		component: kn
	},
	{
		path: "/customers",
		name: "customers",
		component: yF
	},
	{
		path: "/reports",
		name: "reports",
		component: aj
	},
	{
		path: "/einvoice-check",
		name: "einvoice-check",
		component: /* @__PURE__ */ Q(/* @__PURE__ */ W({
			__name: "EInvoiceCheckView",
			setup(e) {
				let t = hs(), r = T(null), i = T(null), a = T(!1), o = T(""), s = T(!1), c = (e) => e == null || e === "" ? "—" : e;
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
					let t = e.periodStart || e.periodEnd ? `${Nr(e.periodStart)} – ${Nr(e.periodEnd)}` : "—";
					return [
						{
							label: y("rechnungswerk", "Rechnungsnummer"),
							terms: "BT-1",
							value: c(e.number)
						},
						{
							label: y("rechnungswerk", "Rechnungsdatum"),
							terms: "BT-2",
							value: Nr(e.issueDate)
						},
						{
							label: y("rechnungswerk", "Rechnungstyp"),
							terms: "BT-3",
							value: Dr(e.typeCode)
						},
						{
							label: y("rechnungswerk", "Währung"),
							terms: "BT-5",
							value: c(e.currency)
						},
						{
							label: y("rechnungswerk", "Fälligkeitsdatum"),
							terms: "BT-9",
							value: Nr(e.dueDate)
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
							value: Nr(e.deliveryDate)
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
							value: Or(e.meansCode)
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
					t.value = "", n && S(() => Zn(n));
				}
				function te(e) {
					s.value = !1;
					let t = e.dataTransfer?.files?.[0];
					t && S(() => Zn(t));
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
					Number.isInteger(e) && e > 0 && S(() => Qn(e));
				}
				return _r(C), w(() => t.query.invoice, C), (e, t) => (X(), H("div", Pr, [
					n("div", Fr, [n("h2", null, G(U(y)("rechnungswerk", "E-Rechnung prüfen")), 1)]),
					n("section", Ir, [
						n("h3", null, G(U(y)("rechnungswerk", "Datei")), 1),
						n("p", Lr, G(U(y)("rechnungswerk", "Prüfe eine erhaltene oder eigene E-Rechnung: ZUGFeRD- bzw. Factur-X-PDF oder XRechnung als XML (CII oder UBL). Die Datei wird nur geprüft und nicht gespeichert.")), 1),
						n("div", {
							class: q(["rw-einv-drop", { "rw-einv-drop--active": s.value }]),
							"data-test": "drop",
							onDragover: t[0] ||= L((e) => s.value = !0, ["prevent"]),
							onDragleave: t[1] ||= L((e) => s.value = !1, ["prevent"]),
							onDrop: L(te, ["prevent"])
						}, [
							R(Xn, { size: 20 }),
							n("span", null, G(U(y)("rechnungswerk", "Datei hierher ziehen oder")), 1),
							R(U(Y), {
								disabled: a.value,
								onClick: b
							}, {
								default: N(() => [V(G(U(y)("rechnungswerk", "Datei auswählen")), 1)]),
								_: 1
							}, 8, ["disabled"]),
							n("input", {
								ref_key: "fileInput",
								ref: r,
								class: "rw-einv-file",
								type: "file",
								accept: ".pdf,.xml,application/pdf,application/xml,text/xml",
								"aria-label": U(y)("rechnungswerk", "Datei auswählen"),
								onChange: x
							}, null, 40, Rr)
						], 34)
					]),
					a.value ? (X(), z(U(xe), {
						key: 0,
						size: 44,
						class: "rw-einv-loading"
					})) : J("", !0),
					o.value ? (X(), z(U($), {
						key: 1,
						type: "error",
						text: o.value
					}, null, 8, ["text"])) : J("", !0),
					i.value && !a.value ? (X(), H(I, { key: 2 }, [
						R(U($), {
							type: i.value.valid ? "success" : "error",
							heading: p.value,
							text: m.value
						}, null, 8, [
							"type",
							"heading",
							"text"
						]),
						n("section", zr, [
							n("h3", null, G(U(y)("rechnungswerk", "Prüfergebnis")), 1),
							i.value.errors.length === 0 && i.value.warnings.length === 0 ? (X(), H("p", Br, G(U(y)("rechnungswerk", "Keine Fehler und keine Hinweise.")), 1)) : J("", !0),
							n("ul", Vr, [(X(!0), H(I, null, l(i.value.errors, (e, t) => (X(), H("li", {
								key: `e${t}`,
								class: "rw-einv-finding rw-einv-finding--error"
							}, [
								R(c1, { size: 18 }),
								e.rule ? (X(), H("span", Hr, G(e.rule), 1)) : J("", !0),
								n("span", null, G(e.message), 1)
							]))), 128)), (X(!0), H(I, null, l(i.value.warnings, (e, t) => (X(), H("li", {
								key: `w${t}`,
								class: "rw-einv-finding rw-einv-finding--warning"
							}, [
								R(Gn, { size: 18 }),
								e.rule ? (X(), H("span", Ur, G(e.rule), 1)) : J("", !0),
								n("span", null, G(e.message), 1)
							]))), 128))]),
							n("p", Wr, G(U(y)("rechnungswerk", "Vorprüfung nach EN 16931 und XRechnung (Pflichtangaben, Rechenregeln, Umsatzsteuer, Schema). Verbindlich ist die Prüfung mit dem KoSIT-Validator.")), 1)
						]),
						n("section", Gr, [n("h3", null, G(U(y)("rechnungswerk", "Dokument")), 1), n("dl", Kr, [(X(!0), H(I, null, l(h.value, (e) => (X(), H(I, { key: e.label }, [n("dt", { class: q({ "rw-einv-flag": f(e.terms) }) }, [V(G(e.label), 1), e.terms ? (X(), H("span", qr, G(e.terms), 1)) : J("", !0)], 2), n("dd", null, G(e.value), 1)], 64))), 128))])]),
						n("div", Jr, [(X(!0), H(I, null, l(_.value, (e) => (X(), H("section", {
							key: e.title,
							class: "rw-section"
						}, [n("h3", null, G(e.title), 1), n("dl", Yr, [(X(!0), H(I, null, l(e.rows, (e) => (X(), H(I, { key: e.label }, [n("dt", { class: q({ "rw-einv-flag": f(e.terms) }) }, [V(G(e.label), 1), e.terms ? (X(), H("span", Xr, G(e.terms), 1)) : J("", !0)], 2), n("dd", null, G(e.value), 1)], 64))), 128))])]))), 128))]),
						n("section", Zr, [n("h3", null, G(U(y)("rechnungswerk", "Zahlung")), 1), n("dl", Qr, [(X(!0), H(I, null, l(v.value, (e) => (X(), H(I, { key: e.label }, [n("dt", { class: q({ "rw-einv-flag": f(e.terms) }) }, [V(G(e.label), 1), e.terms ? (X(), H("span", $r, G(e.terms), 1)) : J("", !0)], 2), n("dd", null, G(e.value), 1)], 64))), 128))])]),
						n("section", Di, [n("h3", null, G(U(y)("rechnungswerk", "Positionen")), 1), i.value.invoice.lines.length === 0 ? (X(), H("p", Oi, G(U(y)("rechnungswerk", "Die E-Rechnung enthält keine Positionen.")), 1)) : (X(), H("div", ki, [n("table", Ai, [n("thead", null, [n("tr", null, [
							n("th", null, G(U(y)("rechnungswerk", "Pos.")), 1),
							n("th", null, G(U(y)("rechnungswerk", "Bezeichnung")), 1),
							n("th", ji, G(U(y)("rechnungswerk", "Menge")), 1),
							n("th", null, G(U(y)("rechnungswerk", "Einheit")), 1),
							n("th", Mi, G(U(y)("rechnungswerk", "Einzelpreis")), 1),
							n("th", null, G(U(y)("rechnungswerk", "USt")), 1),
							n("th", Ni, G(U(y)("rechnungswerk", "Netto")), 1)
						])]), n("tbody", null, [(X(!0), H(I, null, l(i.value.invoice.lines, (e, t) => (X(), H("tr", { key: t }, [
							n("td", null, G(e.id ?? "—"), 1),
							n("td", null, [V(G(e.name ?? "—") + " ", 1), e.note ? (X(), H("div", Pi, G(e.note), 1)) : J("", !0)]),
							n("td", Fi, G(U(Mr)(e.quantity)), 1),
							n("td", null, G(U(Ar)(e.unitCode)), 1),
							n("td", Ii, G(U(Mr)(e.netPrice)), 1),
							n("td", null, G(e.vatCategory ?? "—") + " " + G(e.vatRateBp === null ? "" : U(jr)(e.vatRateBp)), 1),
							n("td", Li, G(u(e.netAmountCents)), 1)
						]))), 128))])])]))]),
						i.value.invoice.allowancesCharges.length > 0 ? (X(), H("section", Ri, [n("h3", null, G(U(y)("rechnungswerk", "Nachlässe und Zuschläge")), 1), n("div", zi, [n("table", Bi, [n("thead", null, [n("tr", null, [
							n("th", null, G(U(y)("rechnungswerk", "Art")), 1),
							n("th", null, G(U(y)("rechnungswerk", "Grund")), 1),
							n("th", null, G(U(y)("rechnungswerk", "USt")), 1),
							n("th", Vi, G(U(y)("rechnungswerk", "Betrag")), 1)
						])]), n("tbody", null, [(X(!0), H(I, null, l(i.value.invoice.allowancesCharges, (e, t) => (X(), H("tr", { key: t }, [
							n("td", null, G(e.charge ? U(y)("rechnungswerk", "Zuschlag") : U(y)("rechnungswerk", "Nachlass")), 1),
							n("td", null, G(e.reason ?? "—"), 1),
							n("td", null, G(e.vatCategory ?? "—") + " " + G(e.vatRateBp === null ? "" : U(jr)(e.vatRateBp)), 1),
							n("td", Hi, G(u(e.amountCents)), 1)
						]))), 128))])])])])) : J("", !0),
						n("section", Ui, [n("h3", null, G(U(y)("rechnungswerk", "Umsatzsteuer")), 1), i.value.invoice.vatBreakdown.length === 0 ? (X(), H("p", Wi, G(U(y)("rechnungswerk", "Die E-Rechnung enthält keine Umsatzsteueraufschlüsselung.")), 1)) : (X(), H("div", Gi, [n("table", Ki, [n("thead", null, [n("tr", null, [
							n("th", null, G(U(y)("rechnungswerk", "Kategorie")), 1),
							n("th", null, G(U(y)("rechnungswerk", "Satz")), 1),
							n("th", qi, G(U(y)("rechnungswerk", "Bemessungsgrundlage")), 1),
							n("th", Ji, G(U(y)("rechnungswerk", "Steuer")), 1),
							n("th", null, G(U(y)("rechnungswerk", "Befreiungsgrund")), 1)
						])]), n("tbody", null, [(X(!0), H(I, null, l(i.value.invoice.vatBreakdown, (e, t) => (X(), H("tr", { key: t }, [
							n("td", null, G(U(kr)(e.category)), 1),
							n("td", null, G(U(jr)(e.rateBp)), 1),
							n("td", Yi, G(u(e.basisCents)), 1),
							n("td", Xi, G(u(e.taxCents)), 1),
							n("td", null, G([e.exemptionCode, e.exemptionReason].filter(Boolean).join(" · ") || "—"), 1)
						]))), 128))])])]))]),
						n("section", Zi, [n("h3", null, G(U(y)("rechnungswerk", "Summen")), 1), n("dl", Qi, [(X(!0), H(I, null, l(ee.value, (e) => (X(), H(I, { key: e.label }, [n("dt", { class: q({ "rw-einv-flag": f(e.terms) }) }, [V(G(e.label), 1), e.terms ? (X(), H("span", $i, G(e.terms), 1)) : J("", !0)], 2), n("dd", Da, G(e.value), 1)], 64))), 128))])])
					], 64)) : J("", !0)
				]));
			}
		}), [["__scopeId", "data-v-99c81c08"]])
	},
	{
		path: "/products",
		name: "products",
		component: aM
	},
	{
		path: "/text-snippets",
		name: "text-snippets",
		component: sN
	},
	{
		path: "/me",
		name: "my-contact",
		component: fR
	},
	{
		path: "/audit",
		name: "audit",
		component: TQ
	},
	{
		path: "/settings",
		name: "settings",
		component: hQ
	}
], ka = function(e) {
	let t = e.matcher || Ts(e.routes, e), n = e.parseQuery || as, r = e.stringifyQuery || os, i = e.history, a = cs(), o = cs(), s = cs(), c = at(Ta), l = at(0), u = Ta;
	to && e.scrollBehavior && "scrollRestoration" in history && (history.scrollRestoration = "manual");
	let d = gn.bind(null, (e) => "" + e), f = gn.bind(null, (e) => e == null ? e : function(e) {
		return function(e) {
			return da(e).replace(Ci, "%23").replace(ea, "%3F");
		}(e).replace(Ti, "%2F");
	}(e)), m = gn.bind(null, ma);
	function h(e, a) {
		if (l.value, typeof e == "string") {
			a ||= e.startsWith("/") ? Ta : c.value;
			let r = _a(n, e, a.path), o = t.resolve({ path: r.path }, a), s = i.createHref(r.fullPath);
			return B(r, o, {
				params: m(o.params),
				redirectedFrom: void 0,
				href: s
			});
		}
		a = B({}, a || (e.path != null && e.path.startsWith("/") && !("name" in e && e.name) ? Ta : c.value));
		let o;
		e.path == null ? (o = B({}, e, { params: f(e.params) }), a.params = f(a.params)) : o = B({}, e, { path: _a(n, e.path, a.path).path });
		let s = t.resolve(o, a), u = e.hash || "";
		s.params = d(m(s.params));
		let p = function(e, t) {
			let n = t.query ? e(t.query) : "";
			return t.path + (n && "?") + n + (t.hash || "");
		}(r, B({}, e, {
			hash: function(e) {
				return da(e).replace(sa, "{").replace(la, "}").replace(aa, "^");
			}(u),
			path: s.path
		})), h = i.createHref(p);
		return B({
			fullPath: p,
			hash: u,
			query: r === os ? ss(e.query) : e.query || {}
		}, s, {
			redirectedFrom: void 0,
			href: h
		});
	}
	function _(e) {
		return typeof e == "string" ? _a(n, e, c.value.path) : B({}, e);
	}
	function v(e, t) {
		if (u !== e) return nn(8, {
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
			return typeof i == "string" && (i = i.includes("?") || i.includes("#") ? i = _(i) : { path: i }, i.params = {}), B({
				query: e.query,
				hash: e.hash,
				params: i.path == null ? e.params : {}
			}, i);
		}
	}
	function b(e, t) {
		let n = u = h(e), i = c.value, a = e.state, o = e.force, s = e.replace === !0, l = ee(n, i);
		if (l) return b(B(_(l), {
			state: typeof l == "object" ? B({}, a, l.state) : a,
			force: o,
			replace: s
		}), t || n);
		let d = n, f;
		return d.redirectedFrom = t, !o && ya(r, i, n) && (f = nn(16, {
			to: d,
			from: i
		}), O(i, i)), (f ? Promise.resolve(f) : ne(d, i)).catch((e) => vt(e) ? vt(e, 2) ? e : D(e) : ae(e, d, i)).then((e) => {
			if (e) {
				if (vt(e, 2)) return b(B({ replace: s }, _(e.to), {
					state: typeof e.to == "object" ? B({}, a, e.to.state) : a,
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
		let n, [r, i, s] = ps(e, t);
		n = fs(r.reverse(), "beforeRouteLeave", e, t);
		for (let i of r) i.leaveGuards.forEach((r) => {
			n.push(us(r, e, t));
		});
		let c = x.bind(null, e, t);
		return n.push(c), ue(n).then(() => {
			n = [];
			for (let r of a.list()) n.push(us(r, e, t));
			return n.push(c), ue(n);
		}).then(() => {
			n = fs(i, "beforeRouteUpdate", e, t);
			for (let r of i) r.updateGuards.forEach((r) => {
				n.push(us(r, e, t));
			});
			return n.push(c), ue(n);
		}).then(() => {
			n = [];
			for (let r of s) if (r.beforeEnter) {
				if (dr(r.beforeEnter)) for (let i of r.beforeEnter) n.push(us(i, e, t));
				else n.push(us(r.beforeEnter, e, t));
			}
			return n.push(c), ue(n);
		}).then(() => (e.matched.forEach((e) => e.enterCallbacks = {}), n = fs(s, "beforeRouteEnter", e, t, te), n.push(c), ue(n))).then(() => {
			n = [];
			for (let r of o.list()) n.push(us(r, e, t));
			return n.push(c), ue(n);
		}).catch((e) => vt(e, 8) ? e : Promise.reject(e));
	}
	function S(e, t, n) {
		s.list().forEach((r) => te(() => r(e, t, n)));
	}
	function C(e, t, n, r, a) {
		let o = v(e, t);
		if (o) return o;
		let s = t === Ta, l = to && (s || !n) && function(e) {
			let t = xo(e, 0), n = yo[t];
			return delete yo[t], bo(), n;
		}(e.fullPath);
		n && (r || s ? i.replace(e.fullPath, a) : i.push(e.fullPath, a)), c.value = e, O(e, t, l), D();
	}
	let w;
	function re() {
		w ||= i.listen((e, t, n) => {
			if (!le.listening) return;
			let r = h(e), a = ee(r, le.currentRoute.value);
			if (a) {
				b(B(a, {
					replace: !0,
					force: !0
				}), r).catch(mr);
				return;
			}
			u = r;
			let o = c.value;
			to && n.delta && So(o.fullPath, n.delta), ne(r, o).catch((e) => vt(e, 12) ? e : vt(e, 2) ? (b(B(_(e.to), { force: !0 }), r).then((e) => {
				vt(e, 20) && !n.delta && n.type === "pop" && i.go(-1, !1);
			}).catch(mr), Promise.reject()) : (n.delta && i.go(-n.delta, !1), ae(e, r, o))).then((e) => {
				(e ||= C(r, o, !1)) && (n.delta && !vt(e, 8) ? i.go(-n.delta, !1) : n.type === "pop" && vt(e, 20) && i.go(-1, !1)), S(r, o, e);
			}).catch(mr);
		});
	}
	let T = cs(), E = cs(), ie;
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
		return !to || !i ? Promise.resolve() : hn().then(() => i(t, n, r || null)).then((e) => t === c.value && e && _o(e)).catch((e) => t === c.value && ae(e, t, n));
	}
	let oe = (e) => i.go(e), se, ce = /* @__PURE__ */ new Set(), le = {
		currentRoute: c,
		listening: !0,
		addRoute: function(e, n) {
			let r, i;
			eo(e) ? (r = t.getRecordMatcher(e), i = n) : i = e;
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
			return y(B(_(e), { replace: !0 }));
		},
		go: oe,
		back: () => oe(-1),
		forward: () => oe(1),
		beforeEach: a.add,
		beforeResolve: o.add,
		afterEach: s.add,
		onError: E.add,
		isReady: function() {
			return ie && c.value !== Ta ? Promise.resolve() : new Promise((e, t) => {
				T.add([e, t]);
			});
		},
		install(e) {
			e.vapor || (e.component("RouterLink", ro), e.component("RouterView", po)), e.config.globalProperties.$router = le, Object.defineProperty(e.config.globalProperties, "$route", {
				enumerable: !0,
				get: () => U(c)
			}), to && !se && c.value === Ta && (se = !0, y(i.location).catch((e) => {})), e.provide(g, le), e.provide(Ce, Ea(c)), e.provide(p, c);
			let t = e.unmount;
			ce.add(e), e.unmount = function() {
				ce.delete(e), ce.size < 1 && (u = Ta, w && w(), w = null, c.value = Ta, se = !1, ie = !1), t();
			};
		}
	};
	function ue(e) {
		return e.reduce((e, t) => e.then(() => te(t)), Promise.resolve());
	}
	return le;
}({
	history: function(e) {
		return (e = location.host ? e || location.pathname + location.search : "").includes("#") || (e += "#"), ts(e);
	}(),
	routes: Oa
});
// src/main.js
document.addEventListener("DOMContentLoaded", () => {
	let e = S(Ch);
	e.use(ci()), e.use(ka), e.use(s, { themes: { tooltip: { delay: {
		show: 100,
		hide: 0
	} } } }), e.mount(".app-rechnungswerk");
});
