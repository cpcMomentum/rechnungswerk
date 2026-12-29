import { $ as e, $n as S, $t as D, An as O, At as i, B as a, Bn as o, Bt as s, C as c, Cn as l, Ct as u, D as d, Dn as f, Dt as p, E as m, En as h, Et as g, F as _, Fn as v, Ft as y, G as ee, Gn as b, Gt as x, H as te, Hn as ne, Ht as re, I as t, In as C, J as w, Jn as T, Jt as ie, K as ae, Kn as oe, Kt as E, L as n, Ln as se, Lt as ce, Mn as le, Mt as ue, N as r, Nn as de, Nt as fe, O as pe, On as me, Ot as he, P as ge, Pn as _e, Q as k, Qt as A, R as ve, Rn as j, Rt as ye, S as be, Sn as xe, St as Se, T as Ce, Tn as we, Tt as Te, U as Ee, Un as M, Ut as De, V as Oe, Vn as ke, Vt as Ae, W as je, Wn as N, Wt as Me, X as Ne, Xn as Pe, Xt as P, Y as Fe, Yn as Ie, Yt as F, Z as Le, Zn as Re, Zt as I, _ as ze, _n as et, _t as tt, a as nt, an as L, ar as rt, at as it, bn as at, bt as ot, cn as st, ct as R, dn as ct, dt as lt, en as z, et as ut, f as dt, fn as ft, ft as pt, g as mt, gn as ht, gt, h as _t, hn as vt, ht as yt, i as bt, in as B, ir as xt, it as St, jt as Ct, k as wt, kt as Tt, ln as Et, lt as Dt, m as Ot, mn as kt, mt as At, n as jt, nn as V, nr as H, nt as Mt, o as Nt, on as U, or as W, ot as Pt, p as Ft, pn as G, pt as It, q as Lt, qn as Rt, qt as zt, r as en, rn as tn, rr as K, rt as nn, s as rn, sn as an, st as on, t as sn, tn as q, tr as cn, tt as ln, un, ut as J, v as dn, vn as fn, vt as pn, w as mn, wn as hn, wt as gn, xn as Y, xt as _n, y as vn, yn, yt as bn, z as xn, zn as X, zt as Sn } from "./NcSelect-Dke4HPvN.chunk.mjs";
// node_modules/pinia/dist/pinia.js
var Cn = typeof window < "u", wn, Tn = (e) => wn = e, En = /* istanbul ignore next */ Symbol();
function Dn(e) {
	return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var On = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof global == "object" && global.global === global ? global : typeof globalThis == "object" ? globalThis : { HTMLElement: null };
function kn(e, { autoBom: t = !1 } = {}) {
	return t && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob(["﻿", e], { type: e.type }) : e;
}
function An(e, t, n) {
	let r = new XMLHttpRequest();
	r.open("GET", e), r.responseType = "blob", r.onload = function() {
		Fn(r.response, t, n);
	}, r.onerror = function() {
		console.error("could not download file");
	}, r.send();
}
function jn(e) {
	let t = new XMLHttpRequest();
	t.open("HEAD", e, !1);
	try {
		t.send();
	} catch {}
	return t.status >= 200 && t.status <= 299;
}
function Mn(e) {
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
var Nn = typeof navigator == "object" ? navigator : { userAgent: "" }, Pn = /Macintosh/.test(Nn.userAgent) && /AppleWebKit/.test(Nn.userAgent) && !/Safari/.test(Nn.userAgent), Fn = Cn ? typeof HTMLAnchorElement < "u" && "download" in HTMLAnchorElement.prototype && !Pn ? function(e, t = "download", n) {
	let r = document.createElement("a");
	r.download = t, r.rel = "noopener", typeof e == "string" ? (r.href = e, r.origin === location.origin ? Mn(r) : jn(r.href) ? An(e, t, n) : (r.target = "_blank", Mn(r))) : (r.href = URL.createObjectURL(e), setTimeout(function() {
		URL.revokeObjectURL(r.href);
	}, 4e4), setTimeout(function() {
		Mn(r);
	}, 0));
} : "msSaveOrOpenBlob" in Nn ? function(e, t = "download", n) {
	if (typeof e == "string") {
		if (jn(e)) An(e, t, n);
		else {
			let t = document.createElement("a");
			t.href = e, t.target = "_blank", setTimeout(function() {
				Mn(t);
			});
		}
	} else navigator.msSaveOrOpenBlob(kn(e, n), t);
} : function(e, t, n, r) {
	if ((r ||= open("", "_blank")) && (r.document.title = r.document.body.innerText = "downloading..."), typeof e == "string") return An(e, t, n);
	let i = e.type === "application/octet-stream", a = /constructor/i.test(String(On.HTMLElement)) || "safari" in On, o = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((o || i && a || Pn) && typeof FileReader < "u") {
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
} : () => {}, { assign: In } = Object, Ln = () => {};
function Rn(e, t, n, r = Ln) {
	e.add(t);
	let i = () => {
		e.delete(t) && r();
	};
	return !n && ke() && oe(i), i;
}
function zn(e, ...t) {
	e.forEach((e) => {
		e(...t);
	});
}
var er = (e) => e(), tr = Symbol(), nr = Symbol();
function rr(e, t) {
	e instanceof Map && t instanceof Map ? t.forEach((t, n) => e.set(n, t)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
	for (let n in t) {
		if (!Object.hasOwn(t, n)) continue;
		let r = t[n], i = e[n];
		if (Dn(i) && Dn(r) && Object.hasOwn(e, n) && !M(r) && !ne(r)) {
			e[n] = rr(i, r);
			let t = Re(e)[n];
			M(t) && N(t) && cn(t);
		} else e[n] = r;
	}
	return e;
}
var ir = /* istanbul ignore next */ Symbol();
function ar(e) {
	return !e || typeof e != "object" || !Object.hasOwn(e, ir);
}
var { assign: or } = Object;
function sr(e) {
	return !!(M(e) && e.effect);
}
function cr(e, t, n = {}, r, i, a) {
	let s, c = or({ actions: {} }, n), l = { deep: !0 }, u, d, f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), m, h = r.state.value[e];
	!a && !h && (r.state.value[e] = {});
	let g;
	function _(t) {
		let n;
		u = d = !1, typeof t == "function" ? (t(r.state.value[e]), n = {
			type: "patch function",
			storeId: e,
			events: m
		}) : (rr(r.state.value[e], t), n = {
			type: "patch object",
			payload: t,
			storeId: e,
			events: m
		});
		let i = g = Symbol();
		kt().then(() => {
			g === i && (u = !0);
		}), d = !0, zn(f, n, r.state.value[e]);
	}
	let v = a ? function() {
		let { state: e } = n, t = e ? e() : {};
		this.$patch((e) => {
			or(e, t);
		});
	} : Ln, y = (t, n = "") => {
		if (tr in t) return t[nr] = n, t;
		let i = function() {
			Tn(r);
			let n = Array.from(arguments), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s;
			zn(p, {
				args: n,
				name: i[nr],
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
				throw zn(o, e), e;
			}
			return s instanceof Promise ? s.then((e) => (zn(a, e), e)).catch((e) => (zn(o, e), Promise.reject(e))) : (zn(a, s), s);
		};
		return i[tr] = !0, i[nr] = n, i;
	}, ee = {
		_p: r,
		$id: e,
		$onAction: Rn.bind(null, p),
		$patch: _,
		$reset: v,
		$subscribe(t, n = {}) {
			if (f.has(t)) return Ln;
			let i = Rn(f, t, n.detached, () => a()), a = s.run(() => C(() => r.state.value[e], (r) => {
				(n.flush === "sync" ? d : u) && t({
					storeId: e,
					type: "direct",
					events: m
				}, r);
			}, or({}, l, n)));
			return i;
		},
		$dispose: function() {
			s.stop(), f.clear(), p.clear(), r._s.delete(e);
		}
	}, b = Rt(ee);
	r._s.set(e, b);
	let x = (r._a && r._a.runWithContext || er)(() => r._e.run(() => (s = o()).run(() => t({ action: y }))));
	for (let t in x) {
		let n = x[t];
		M(n) && !sr(n) || ne(n) ? a || (h && ar(n) && (M(n) ? n.value = h[t] : (n instanceof Set || n instanceof Map ? n.clear() : Array.isArray(n) && (n.length = 0), rr(n, h[t]))), r.state.value[e][t] = n) : typeof n == "function" && (x[t] = y(n, t), c.actions[t] = n);
	}
	return or(b, x), or(Re(b), x), Object.defineProperty(b, "$state", {
		get: () => r.state.value[e],
		set: (e) => {
			_((t) => {
				or(t, e);
			});
		}
	}), r._p.forEach((e) => {
		let t = s.run(() => e({
			store: b,
			app: r._a,
			pinia: r,
			options: c
		}));
		or(b, t);
	}), h && a && n.hydrate && n.hydrate(b.$state, h), d = u = !0, b;
}
function lr(e, t, n) {
	let r, i = typeof t == "function";
	function a(n, a) {
		let o = un();
		return (n ||= o ? ct(En, null) : null) && Tn(n), (n = wn)._s.has(e) || (i ? cr(e, t, r, n) : function(e, t, n, r) {
			let { state: i, actions: a, getters: o } = t, s = n.state.value[e];
			return cr(e, function() {
				return s || (n.state.value[e] = i ? i() : {}), or(S(n.state.value[e]), a, Object.keys(o || {}).reduce((t, r) => (t[r] = b(A(() => {
					Tn(n);
					let t = n._s.get(e);
					return o[r].call(t, t);
				})), t), {}));
			}, t, n, r, !0);
		}(e, r, n)), n._s.get(e);
	}
	return r = i ? n : t, a.$id = e, a;
}
// node_modules/vue-router/dist/typeGuards-a487bc08.js
var ur = /#/g, dr = /&/g, fr = /\//g, pr = /=/g, mr = /\?/g, hr = /\+/g, gr = /'/g, _r = /%5B/g, vr = /%5D/g, yr = /%5E/g, br = /%60/g, xr = /%7B/g, Sr = /%7C/g, Cr = /%7D/g, wr = /%20/g;
function Tr(e) {
	return e == null ? "" : encodeURI("" + e).replace(Sr, "|").replace(_r, "[").replace(vr, "]");
}
function Er(e) {
	return Tr(e).replace(hr, "%2B").replace(wr, "+").replace(ur, "%23").replace(dr, "%26").replace(gr, "%27").replace(br, "`").replace(xr, "{").replace(Cr, "}").replace(yr, "^");
}
function Dr(e) {
	return Er(e).replace(pr, "%3D");
}
function Or(e) {
	if (e == null) return null;
	try {
		return decodeURIComponent("" + e);
	} catch {}
	return "" + e;
}
var kr = /\/$/;
function Ar(e, t, n = "/") {
	let r, i = {}, a = "", o = "", s = t.indexOf("#"), c = t.indexOf("?");
	return (c = s >= 0 && c > s ? -1 : c) >= 0 && (r = t.slice(0, c), a = t.slice(c, s > 0 ? s : t.length), i = e(a.slice(1))), s >= 0 && (r ??= t.slice(0, s), o = t.slice(s, t.length)), r = function(e, t) {
		if (tt(e)) return e;
		if (!e) return t;
		let n = t.split("/"), r = e.split("/"), i = r[r.length - 1];
		(i === ".." || i === ".") && r.push("");
		let a = n.length - 1, o, s;
		for (o = 0; o < r.length; o++) if ((s = r[o]) !== ".") {
			if (s === "..") a > 1 && a--;
			else break;
		}
		return n.slice(0, a).join("/") + "/" + r.slice(o).join("/");
	}(r ?? t, n), {
		fullPath: r + a + o,
		path: r,
		query: i,
		hash: Or(o)
	};
}
function jr(e, t) {
	return !t || !e.toLowerCase().startsWith(t.toLowerCase()) ? e : e.slice(t.length) || "/";
}
function Mr(e, t) {
	return (e.aliasOf || e) === (t.aliasOf || t);
}
function Nr(e, t) {
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (var n in e) if (!Pr(e[n], t[n])) return !1;
	return !0;
}
function Pr(e, t) {
	return pn(e) ? Fr(e, t) : pn(t) ? Fr(t, e) : (e && e.valueOf()) === (t && t.valueOf());
}
function Fr(e, t) {
	return pn(t) ? e.length === t.length && e.every((e, n) => e === t[n]) : e.length === 1 && e[0] === t;
}
var Ir = {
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
function Lr(e) {
	let t = {};
	for (let n in Ir) Object.defineProperty(t, n, {
		get: () => e.value[n],
		enumerable: !0
	});
	return Ie(t);
}
function Rr(e) {
	return typeof e == "string" || typeof e == "symbol";
}
// node_modules/vue-router/dist/RouterView-9b4182bc.js
var zr = typeof document < "u";
function ei(e) {
	let t = ct(g), n = ct(Te), r = A(() => {
		let n = H(e.to);
		return t.resolve(n);
	}), i = A(() => {
		let { matched: e } = r.value, { length: t } = e, i = e[t - 1], a = n.matched;
		if (!i || !a.length) return -1;
		let o = a.findIndex(Mr.bind(null, i));
		if (o > -1) return o;
		let s = ii(e[t - 2]);
		return t > 1 && ii(i) === s && a[a.length - 1].path !== s ? a.findIndex(Mr.bind(null, e[t - 2])) : o;
	}), a = A(() => i.value > -1 && function(e, t) {
		for (let n in t) {
			let r = t[n], i = e[n];
			if (pn(r)) {
				if (!pn(i) || i.length !== r.length || r.some((e, t) => e.valueOf() !== i[t].valueOf())) return !1;
			} else if (r !== i) return !1;
		}
		return !0;
	}(n.params, r.value.params)), o = A(() => i.value > -1 && i.value === n.matched.length - 1 && Nr(n.params, r.value.params));
	return {
		route: r,
		href: A(() => r.value.href),
		isActive: a,
		isExactActive: o,
		navigate: function(n = {}) {
			if (ri(n)) {
				n.preventDefault?.();
				let r = t[H(e.replace) ? "replace" : "push"](H(e.to)).catch(gn);
				return e.viewTransition && typeof document < "u" && "startViewTransition" in document && document.startViewTransition(() => r), r;
			}
			return Promise.resolve();
		}
	};
}
var ti = /* @__PURE__ */ U({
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
	useLink: ei,
	setup(e, { slots: t }) {
		let n = Rt(ei(e)), { options: r } = ct(g), i = A(() => ({
			[ai(e.activeClass, r.linkActiveClass, "router-link-active")]: n.isActive,
			[ai(e.exactActiveClass, r.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
		}));
		return () => {
			var r;
			let a = t.default && ((r = t.default(n)).length === 1 ? r[0] : r);
			return e.custom ? a : Et("a", {
				"aria-current": n.isExactActive ? e.ariaCurrentValue : null,
				href: n.href,
				onClick: n.navigate,
				class: i.value
			}, a);
		};
	}
}), ni = /\b_blank\b/i;
function ri(e, t = e.currentTarget) {
	return !(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || e.defaultPrevented || e.button || ni.test(t?.getAttribute?.("target") || ""));
}
function ii(e) {
	return e ? e.aliasOf ? e.aliasOf.path : e.path : "";
}
var ai = (e, t, n) => e ?? t ?? n;
function oi(e, t, n) {
	(t.enterCallbacks && t.enterCallbacks[n] || []).forEach((t) => t(e));
}
function si(e, t) {
	if (!e) return null;
	let n = e(t);
	return n.length === 1 ? n[0] : n;
}
var ci = /*#__PURE__*/ U({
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
		let [r, i, a, o, s] = function(e, t) {
			let n = ct(p), r = A(() => e.route || n.value), i = ct(Tt, 0), a = A(() => {
				let e = H(i), { matched: t } = r.value, n;
				for (; (n = t[e]) && !n.components;) e++;
				return e;
			}), o = A(() => r.value.matched[a.value]);
			xe(Tt, A(() => a.value + 1)), xe(Se, o), xe(p, r), xe(Te, Lr(r));
			let s = /* @__PURE__ */ new Set();
			xe(he, s);
			let c = Pe(), l = Ir;
			return C(() => [
				c.value,
				o.value,
				e.name
			], ([e, n, r], [i, a, o]) => {
				n && a && a !== n && e && e === i && (n.leaveGuards.size || (n.leaveGuards = a.leaveGuards), n.updateGuards.size || (n.updateGuards = a.updateGuards)), t && e && n && (!a || !Mr(n, a) || !i) && t(e, n, r);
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
		}(e, oi), { app: c } = an().appContext;
		return () => {
			let s = r.value, l = e.name, u = i.value, d = u && u.components[l];
			if (!d) return si(n.default, {
				Component: d,
				route: s
			});
			let f = (e) => {
				u.instances && (u.instances[l] = a.value), kt(() => {
					for (; !e.el && e.component;) e = e.component.subTree;
					e.el?.getRootNode() === c._container.getRootNode() && o(s);
				});
			}, p = u.props[l], m = p ? p === !0 ? s.params : typeof p == "function" ? p(s) : p : null, h = Et(d, yt({}, m, t, {
				onVnodeUnmounted: (e) => {
					e.component.isUnmounted && u.instances && (u.instances[l] = null);
				},
				onVnodeMounted: f,
				onVnodeUpdated: f,
				ref: a
			}));
			return si(n.default, {
				Component: h,
				route: s
			}) || h;
		};
	}
}), li = /^[^#]+#/;
function ui(e, t) {
	return e.replace(li, "#") + t;
}
var di = "vue-router:scroll", fi = /*#__PURE__*/ function() {
	try {
		return yt({}, JSON.parse(sessionStorage[di]));
	} catch {
		return {};
	}
}();
function pi() {
	try {
		sessionStorage[di] = JSON.stringify(fi);
	} catch {}
}
function mi(e, t) {
	let n = history.state?.position ?? window.navigation?.currentEntry?.index;
	return (n == null ? -1 : n - t) + e;
}
function hi(e, t = 0) {
	history.scrollRestoration === "manual" && (fi[mi(e, t)] = {
		left: window.scrollX,
		top: window.scrollY
	}, pi());
}
function gi(e, t = !1) {
	for (let n in fi) {
		let r = parseInt(n, 10);
		(r === e || !t && r > e) && delete fi[n];
	}
	pi();
}
function _i(e, t) {
	let { pathname: n, search: r, hash: i } = t, a = e.indexOf("#");
	if (a > -1) {
		let t = i.includes(e.slice(a)) ? e.slice(a).length : 1, n = i.slice(t);
		return n[0] !== "/" && (n = "/" + n), jr(n, "");
	}
	return jr(n, e) + r + i;
}
function vi(e, t, n, r = !1) {
	return {
		back: e,
		current: t,
		forward: n,
		replaced: r,
		position: window.history.length
	};
}
var yi = {
	type: 0,
	value: ""
}, bi = /[a-zA-Z0-9_]/;
function xi(e) {
	let t = {};
	if (e === "" || e === "?") return t;
	let n = (e[0] === "?" ? e.slice(1) : e).split("&");
	for (let e = 0; e < n.length; ++e) {
		let r = n[e].replace(hr, " "), i = r.indexOf("="), a = Or(i < 0 ? r : r.slice(0, i)), o = i < 0 ? null : Or(r.slice(i + 1));
		if (a in t) {
			let e = t[a];
			pn(e) || (e = t[a] = [e]), e.push(o);
		} else t[a] = o;
	}
	return t;
}
function Si(e) {
	let t = "";
	for (let n in e) {
		let r = e[n];
		n = Dr(n), r == null ? r !== void 0 && (t += (t.length ? "&" : "") + n) : (pn(r) ? r.map((e) => e && Er(e)) : [r && Er(r)]).forEach((e) => {
			e !== void 0 && (t += (t.length ? "&" : "") + n, e != null && (t += "=" + e));
		});
	}
	return t;
}
function Ci() {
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
function wi(e, t, n) {
	if (ct(me, null)) return;
	let r = e.value;
	if (!r) return;
	let i = r, a = () => {
		i[t].delete(n);
	};
	at(a), fn(a), vt(() => {
		let r = e.value;
		r && (i = r), i[t].add(n);
	}), i[t].add(n);
}
function Ti(e, t, n, r, i, a = (e) => e()) {
	let o = r && (r.enterCallbacks[i] = r.enterCallbacks[i] || []);
	return () => new Promise((s, c) => {
		let l = (e) => {
			e === !1 ? c(gt(4, {
				from: n,
				to: t
			})) : e instanceof Error ? c(e) : typeof e == "string" || e && typeof e == "object" ? c(gt(2, {
				from: t,
				to: e
			})) : (o && r.enterCallbacks[i] === o && typeof e == "function" && o.push(e), s());
		}, u = a(() => e.call(r ? r.instances[i] : void 0, t, n, l)), d = Promise.resolve(u);
		e.length < 3 && (d = d.then(l)), d.catch((e) => c(e));
	});
}
function Ei(e, t) {
	return e.__vapor ? void 0 : (e.__vccOpts || e)[t];
}
function Di(e, t, n, r, i = (e) => e()) {
	let a = [];
	for (let o of e) for (let e in o.components) {
		let s = o.components[e];
		if (t === "beforeRouteEnter" || o.instances[e]) {
			if (_n(s)) {
				let c = Ei(s, t);
				c && a.push(Ti(c, n, r, o, e, i));
			} else {
				let c = s();
				a.push(() => c.then((a) => {
					if (!a) throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);
					let s = bn(a) ? a.default : a;
					o.mods[e] = a, o.components[e] = s;
					let c = Ei(s, t);
					return c && Ti(c, n, r, o, e, i)();
				}));
			}
		}
	}
	return a;
}
// node_modules/vue-router/dist/useApi-d90e6499.js
function Oi() {
	return ct(g);
}
function ki(e) {
	return ct(Te);
}
var Ai = "[^/]+?", ji = {
	sensitive: !1,
	strict: !1,
	start: !0,
	end: !0
}, Mi = /[.+*?^${}()[\]/\\|]/g;
function Ni(e, t) {
	let n = 0;
	for (; n < e.length && n < t.length;) {
		let r = t[n] - e[n];
		if (r) return r;
		n++;
	}
	return e.length < t.length ? e.length === 1 && e[0] === 80 ? -1 : 1 : e.length > t.length ? t.length === 1 && t[0] === 80 ? 1 : -1 : 0;
}
function Pi(e, t) {
	let n = 0, r = e.score, i = t.score;
	for (; n < r.length && n < i.length;) {
		let e = Ni(r[n], i[n]);
		if (e) return e;
		n++;
	}
	if (Math.abs(i.length - r.length) === 1) {
		if (Fi(r)) return 1;
		if (Fi(i)) return -1;
	}
	return i.length - r.length;
}
function Fi(e) {
	let t = e[e.length - 1];
	return e.length > 0 && t[t.length - 1] < 0;
}
var Ii = {
	strict: !1,
	end: !0,
	sensitive: !1
};
function Li(e, t, n) {
	let r = function(e, t) {
		let n = yt({}, ji, t), r = [], i = n.start ? "^" : "", a = [], o = e.some((e) => e.some((e) => e.type === 1 && /\\[1-9k]/.test(e.regexp || "")));
		for (let t of e) {
			let e = t.length ? [] : [90];
			n.strict && !t.length && (i += "/");
			for (let r = 0; r < t.length; r++) {
				let s = t[r], c = 40 + (n.sensitive ? .25 : 0);
				if (s.type === 0) r || (i += "/"), i += s.value.replace(Mi, "\\$&"), c += 40;
				else if (s.type === 1) {
					let { value: e, repeatable: n, optional: l, regexp: u } = s;
					a.push({
						name: e,
						repeatable: n,
						optional: l
					});
					let d = u || Ai;
					if (d !== Ai) {
						c += 10;
						try {
							RegExp(`(${d})`);
						} catch (t) {
							throw Error(`Invalid custom RegExp for param "${e}" (${d}): ` + t.message);
						}
					}
					let f = n && d !== ".+" && d !== ".*" ? `((?:${d})(?:/(?:${d}))*)` : `(${d})`, p = t[r + 1], m = t[r + 2];
					o || u || n || !m || m.type !== 1 || m.regexp || p.type !== 0 || (f = `([^/](?:(?!${p.value.replace(Mi, "\\$&")})[^/])*)`), r || (f = l && t.length < 2 ? `(?:/${f})` : "/" + f), l && (f += "?"), i += f, c += 20, l && (c += -8), n && (c += -20), d === ".*" && (c += -50);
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
						if (pn(c) && !o) throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);
						let l = pn(c) ? c.join("/") : c;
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
	}(function(e) {
		if (!e) return [[]];
		if (e === "/") return [[yi]];
		if (!tt(e)) throw Error(`Invalid path "${e}"`);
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
				c === "(" ? n = 2 : bi.test(c) ? f() : (d(), n = 0, c !== "*" && c !== "?" && c !== "+" && s--);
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
	}(e.path), n), i = yt(r, {
		record: e,
		parent: t,
		children: [],
		alias: []
	});
	return t && !i.record.aliasOf == !t.record.aliasOf && t.children.push(i), i;
}
function Ri(e, t) {
	let n = {};
	for (let r of t) r in e && (n[r] = e[r]);
	return n;
}
function zi(e) {
	let t = {
		path: e.path,
		redirect: e.redirect,
		name: e.name,
		meta: e.meta || {},
		aliasOf: e.aliasOf,
		beforeEnter: e.beforeEnter,
		props: function(e) {
			let t = {}, n = e.props || !1;
			if ("component" in e) t.default = n;
			else for (let r in e.components) t[r] = typeof n == "object" ? n[r] : n;
			return t;
		}(e),
		children: e.children || [],
		instances: {},
		leaveGuards: /* @__PURE__ */ new Set(),
		updateGuards: /* @__PURE__ */ new Set(),
		enterCallbacks: {},
		components: "components" in e ? e.components || null : e.component && { default: e.component }
	};
	return Object.defineProperty(t, "mods", { value: {} }), t;
}
function ea(e) {
	for (; e;) {
		if (e.record.aliasOf) return !0;
		e = e.parent;
	}
	return !1;
}
function ta(e, t, n) {
	for (let r in t) if (t[r] == null) {
		let i = e.keys.find((e) => e.name === r);
		i && !i.optional && r in n ? t[r] = n[r] : delete t[r];
	}
}
function na({ record: e }) {
	return !!(e.name || e.components && Object.keys(e.components).length || e.redirect);
}
// node_modules/@nextcloud/vue/dist/chunks/constants2.mjs
var ra = /* @__PURE__ */ Symbol.for("NcContent:setHasAppNavigation"), ia = /* @__PURE__ */ Symbol.for("NcContent:selector");
// node_modules/@nextcloud/vue/dist/chunks/NcContent.mjs
Le(Pt);
var aa = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM140 44C132.268 44 126 50.268 126 58V292C126 299.732 132.268 306 140 306H372C379.732 306 386 299.732 386 292V58C386 50.268 379.732 44 372 44H140Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", oa = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM112 44C119.732 44 126 50.268 126 58V292C126 299.732 119.732 306 112 306H20C12.268 306 6 299.732 6 292V58C6 50.268 12.268 44 20 44H112Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", sa = { class: "vue-skip-actions__container" }, ca = { class: "vue-skip-actions__headline" }, la = { class: "vue-skip-actions__buttons" }, ua = /* @__PURE__ */ lt(/* @__PURE__ */ U({
	__name: "NcContent",
	props: { appName: {} },
	setup(e) {
		let t = e;
		xe(ra, function(e) {
			r.value = e, a.value ||= "navigation";
		}), xe(ia, "#content-vue"), xe("appName", A(() => t.appName));
		let n = R(), r = T(!1), a = T(), o = A(() => a.value === "navigation" ? oa : aa);
		ht(() => {
			let e = document.getElementById("skip-actions");
			e && (e.innerHTML = "", e.classList.add("vue-skip-actions"));
		});
		function s() {
			i("toggle-navigation", { open: !0 }), kt(() => {
				window.location.hash = "app-navigation-vue", document.getElementById("app-navigation-vue").focus();
			});
		}
		return (t, i) => (Y(), V("div", {
			id: "content-vue",
			class: K(["content", [`app-${e.appName.toLowerCase()}`, { "content--legacy": H(It) }]])
		}, [(Y(), z(I, { to: "#skip-actions" }, [D("div", sa, [
			D("div", ca, W(H(k)("Keyboard navigation help")), 1),
			D("div", la, [X(L(J, {
				href: "#app-navigation-vue",
				variant: "tertiary",
				onClick: F(s, ["prevent"]),
				onFocusin: i[0] ||= (e) => a.value = "navigation",
				onMouseover: i[1] ||= (e) => a.value = "navigation"
			}, {
				default: j(() => [B(W(H(k)("Skip to app navigation")), 1)]),
				_: 1
			}, 512), [[zt, r.value]]), L(J, {
				href: "#app-content-vue",
				variant: "tertiary",
				onFocusin: i[2] ||= (e) => a.value = "content",
				onMouseover: i[3] ||= (e) => a.value = "content"
			}, {
				default: j(() => [B(W(H(k)("Skip to main content")), 1)]),
				_: 1
			})]),
			X(L(Dt, {
				class: "vue-skip-actions__image",
				svg: o.value,
				size: "auto"
			}, null, 8, ["svg"]), [[zt, !H(n)]])
		])])), hn(t.$slots, "default", {}, void 0, !0)], 2));
	}
}), [["__scopeId", "data-v-8ad15cd8"]]), 
// node_modules/@nextcloud/vue/dist/chunks/NcAppNavigationList.mjs
da = { name: "NcAppNavigationList" }, fa = { class: "app-navigation-list" }, pa = /* @__PURE__ */ lt(da, [["render", function(e, t, n, r, i, a) {
	return Y(), V("ul", fa, [hn(e.$slots, "default", {}, void 0, !0)]);
}], ["__scopeId", "data-v-d72957ed"]]);
// node_modules/@nextcloud/vue/dist/chunks/NcAppNavigation.mjs
Le(ln);
var ma = { class: "app-navigation-toggle-wrapper" }, ha = /* @__PURE__ */ lt(/* @__PURE__ */ U({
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
		return (e, r) => (Y(), V("div", ma, [L(H(J), {
			class: "app-navigation-toggle",
			"aria-controls": "app-navigation-vue",
			"aria-expanded": t.value ? "true" : "false",
			"aria-label": n.value,
			title: n.value,
			variant: "tertiary",
			onClick: r[0] ||= (e) => t.value = !t.value
		}, {
			icon: j(() => [L(Dt, {
				path: H(ae),
				directional: ""
			}, null, 8, ["path"])]),
			_: 1
		}, 8, [
			"aria-expanded",
			"aria-label",
			"title"
		])]));
	}
}), [["__scopeId", "data-v-e8177cc7"]]), ga = [
	"aria-hidden",
	"aria-label",
	"aria-labelledby",
	"inert"
], _a = { class: "app-navigation__search" }, va = /* @__PURE__ */ lt(/* @__PURE__ */ U({
	__name: "NcAppNavigation",
	props: {
		ariaLabel: {},
		ariaLabelledby: {}
	},
	setup(e) {
		let t = e, n, r = ct(ra, () => v("NcAppNavigation is not mounted inside NcContent, this is probably an error."), !1), a = _e("appNavigationContainer"), o = R(), s = T(!o.value), c = A(() => o.value && s.value);
		se(() => {
			!t.ariaLabel && !t.ariaLabelledby && v("NcAppNavigation requires either `ariaLabel` or `ariaLabelledby` to be set for accessibility.");
		}), C(o, (e) => {
			s.value = !e, i("navigation-toggled", { open: s.value });
		}), C(c, () => {
			d();
		}), yn(() => {
			r(!0), Ct("toggle-navigation", u), i("navigation-toggled", { open: s.value }), n = Ne(a.value, {
				allowOutsideClick: !0,
				clickOutsideDeactivates: () => (o.value && (n.deactivate({ returnFocus: !1 }), l(!1)), !1),
				fallbackFocus: a.value,
				trapStack: ve(),
				escapeDeactivates: !1
			}), d();
		}), at(() => {
			r(!1), ue("toggle-navigation", u), n.deactivate();
		});
		function l(e) {
			if (s.value === e) {
				i("navigation-toggled", { open: s.value });
				return;
			}
			s.value = e === void 0 ? !s.value : e;
			let t = getComputedStyle(document.body), n = parseInt(t.getPropertyValue("--animation-slow")) || 200;
			setTimeout(() => {
				i("navigation-toggled", { open: s.value });
			}, 1.5 * n);
		}
		function u({ open: e }) {
			return l(e);
		}
		function d() {
			c.value ? n.activate() : n.deactivate();
		}
		function f() {
			o.value && l(!1);
		}
		return (t, n) => (Y(), V("div", {
			ref: "appNavigationContainer",
			class: K(["app-navigation", {
				"app-navigation--closed": !s.value,
				"app-navigation--legacy": H(It)
			}])
		}, [D("nav", {
			id: "app-navigation-vue",
			"aria-hidden": s.value ? "false" : "true",
			"aria-label": e.ariaLabel || void 0,
			"aria-labelledby": e.ariaLabelledby || void 0,
			class: "app-navigation__content",
			inert: !s.value || void 0,
			onKeydown: ie(f, ["esc"])
		}, [
			D("div", _a, [hn(t.$slots, "search", {}, void 0, !0)]),
			D("div", { class: K(["app-navigation__body", { "app-navigation__body--no-list": !t.$slots.list }]) }, [hn(t.$slots, "default", {}, void 0, !0)], 2),
			t.$slots.list ? (Y(), z(pa, {
				key: 0,
				class: "app-navigation__list"
			}, {
				default: j(() => [hn(t.$slots, "list", {}, void 0, !0)]),
				_: 3
			})) : q("", !0),
			hn(t.$slots, "footer", {}, void 0, !0)
		], 40, ga), L(ha, {
			open: s.value,
			"onUpdate:open": l
		}, null, 8, ["open"])], 2));
	}
}), [["__scopeId", "data-v-afbf8e82"]]), 
// node_modules/@nextcloud/vue/dist/chunks/ChevronUp.mjs
ya = {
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
}, ba = ["aria-hidden", "aria-label"], xa = [
	"fill",
	"width",
	"height"
], Sa = { key: 0 }, Ca = /* @__PURE__ */ lt(ya, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chevron-up-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", Sa, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, xa))], 16, ba);
}]]), 
// node_modules/@nextcloud/vue/dist/chunks/ArrowRight.mjs
wa = {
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
}, Ta = ["aria-hidden", "aria-label"], Ea = [
	"fill",
	"width",
	"height"
], Da = { key: 0 }, Oa = /* @__PURE__ */ lt(wa, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", Da, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z" }, null, -1)], 8, Ea))], 16, Ta);
}]]);
// node_modules/@nextcloud/vue/dist/chunks/NcInputConfirmCancel.mjs
Le(ut);
var ka = {
	name: "NcInputConfirmCancel",
	components: {
		IconArrowRight: Oa,
		IconClose: t,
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
		return { isLegacy34: It };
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
}, Aa = ["placeholder"], ja = /* @__PURE__ */ lt(ka, [["render", function(e, t, n, r, i, a) {
	let o = we("IconArrowRight"), s = we("NcButton"), c = we("IconClose");
	return Y(), V("div", { class: K(["app-navigation-input-confirm", { "app-navigation-input-confirm--legacy": r.isLegacy34 }]) }, [D("form", {
		onSubmit: t[1] ||= F((...e) => a.confirm && a.confirm(...e), ["prevent"]),
		onKeydown: t[2] ||= ie(F((...e) => a.cancel && a.cancel(...e), [
			"exact",
			"stop",
			"prevent"
		]), ["esc"]),
		onClick: t[3] ||= F(() => {}, ["stop", "prevent"])
	}, [
		X(D("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => a.valueModel = e,
			type: "text",
			class: "app-navigation-input-confirm__input",
			placeholder: n.placeholder
		}, null, 8, Aa), [[E, a.valueModel]]),
		L(s, {
			"aria-label": i.labelConfirm,
			type: "submit",
			variant: "primary",
			onClick: F(a.confirm, ["stop", "prevent"])
		}, {
			icon: j(() => [L(o, { size: 20 })]),
			_: 1
		}, 8, ["aria-label", "onClick"]),
		L(s, {
			"aria-label": i.labelCancel,
			type: "reset",
			variant: n.primary ? "primary" : "tertiary",
			onClick: F(a.cancel, ["stop", "prevent"])
		}, {
			icon: j(() => [L(c, { size: 20 })]),
			_: 1
		}, 8, [
			"aria-label",
			"variant",
			"onClick"
		])
	], 32)], 2);
}], ["__scopeId", "data-v-6926a0b8"]]), 
// node_modules/@nextcloud/vue/dist/chunks/NcVNodes.vue_vue_type_script_setup_true_lang.mjs
Ma = /* @__PURE__ */ U({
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
}), 
// node_modules/@nextcloud/vue/dist/chunks/NcAppNavigationItem.mjs
Na = {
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
}, Pa = ["aria-hidden", "aria-label"], Fa = [
	"fill",
	"width",
	"height"
], Ia = { key: 0 }, La = /* @__PURE__ */ lt(Na, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon pencil-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", Ia, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z" }, null, -1)], 8, Fa))], 16, Pa);
}]]), Ra = {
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
}, za = ["aria-hidden", "aria-label"], eo = [
	"fill",
	"width",
	"height"
], to = { key: 0 }, no = /* @__PURE__ */ lt(Ra, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon undo-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", to, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z" }, null, -1)], 8, eo))], 16, za);
}]]);
Le(Mt);
var ro = /* @__PURE__ */ lt({
	name: "NcAppNavigationIconCollapsible",
	components: {
		NcButton: J,
		ChevronDown: n,
		ChevronUp: Ca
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
		return { isLegacy34: It };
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
Le(nn, on);
var io = {
	name: "NcAppNavigationItem",
	components: {
		NcActions: m,
		NcActionButton: ge,
		NcAppNavigationIconCollapsible: ro,
		NcInputConfirmCancel: ja,
		NcLoadingIcon: Ce,
		NcVNodes: Ma,
		Pencil: La,
		Undo: no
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
			isLegacy34: It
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
}, ao = ["id"], oo = [
	"aria-current",
	"aria-description",
	"aria-expanded",
	"href",
	"target",
	"title",
	"onClick"
], so = {
	key: 0,
	class: "editingContainer"
}, co = {
	key: 1,
	class: "app-navigation-entry__deleted"
}, lo = { class: "app-navigation-entry__deleted-description" }, uo = {
	key: 0,
	class: "app-navigation-entry__counter-wrapper"
}, fo = {
	key: 0,
	class: "app-navigation-entry__children"
}, po = /* @__PURE__ */ lt(io, [["render", function(e, t, n, r, i, a) {
	let o = we("NcLoadingIcon"), s = we("NcInputConfirmCancel"), c = we("Pencil"), l = we("NcActionButton"), u = we("Undo"), d = we("NcActions"), p = we("NcAppNavigationIconCollapsible");
	return Y(), V("li", {
		id: n.id,
		class: K([{
			"app-navigation-entry--opened": i.opened,
			"app-navigation-entry--pinned": n.pinned,
			"app-navigation-entry--collapsible": n.allowCollapse && !!e.$slots.default
		}, "app-navigation-entry-wrapper"])
	}, [(Y(), z(f(a.isRouterLink ? "router-link" : "NcVNodes"), xt(st({ ...a.isRouterLink && {
		custom: !0,
		to: n.to
	} })), {
		default: j(({ href: f, navigate: m, isActive: h }) => [D("div", { class: K(["app-navigation-entry", {
			"app-navigation-entry--editing": i.editingActive,
			"app-navigation-entry--deleted": n.undo,
			"app-navigation-entry--legacy": r.isLegacy34,
			active: n.to && h || n.active
		}]) }, [
			n.undo ? q("", !0) : (Y(), V("a", {
				key: 0,
				class: "app-navigation-entry-link",
				"aria-current": n.active || n.to && h ? "page" : void 0,
				"aria-description": n.ariaDescription,
				"aria-expanded": e.$slots.default ? i.opened.toString() : void 0,
				href: n.href || f || "#",
				target: a.isExternal(n.href) ? "_blank" : void 0,
				title: n.title || n.name,
				onBlur: t[1] ||= (...e) => a.handleBlur && a.handleBlur(...e),
				onClick: (e) => a.onClick(e, m, f),
				onFocus: t[2] ||= (...e) => a.handleFocus && a.handleFocus(...e),
				onKeydown: t[3] ||= ie(F((...e) => a.handleTab && a.handleTab(...e), ["exact"]), ["tab"])
			}, [
				D("div", { class: K(["app-navigation-entry-icon", { [n.icon]: n.icon }]) }, [n.loading ? (Y(), z(o, { key: 0 })) : hn(e.$slots, "icon", { active: n.active || n.to && h }, void 0, !0, 1)], 2),
				D("span", { class: K(["app-navigation-entry__name", { "hidden-visually": i.editingActive }]) }, W(n.name), 3),
				i.editingActive ? (Y(), V("div", so, [L(s, {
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
				])])) : q("", !0)
			], 40, oo)),
			n.undo ? (Y(), V("div", co, [D("div", lo, W(n.name), 1)])) : q("", !0),
			(e.$slots.actions || e.$slots.counter || n.editable || n.undo) && !i.editingActive ? (Y(), V("div", {
				key: 2,
				class: K(["app-navigation-entry__utils", { "app-navigation-entry__utils--display-actions": n.forceDisplayActions || i.menuOpenLocalValue || n.menuOpen }])
			}, [e.$slots.counter ? (Y(), V("div", uo, [hn(e.$slots, "counter", {}, void 0, !0)])) : q("", !0), e.$slots.actions || n.editable && !i.editingActive || n.undo ? (Y(), z(d, {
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
				icon: j(() => [hn(e.$slots, "menu-icon", {}, void 0, !0)]),
				default: j(() => [
					n.editable && !i.editingActive ? (Y(), z(l, {
						key: 0,
						"aria-label": a.editButtonAriaLabel,
						onClick: a.handleEdit
					}, {
						icon: j(() => [L(c, { size: 20 })]),
						default: j(() => [B(" " + W(n.editLabel), 1)]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : q("", !0),
					n.undo ? (Y(), z(l, {
						key: 1,
						"aria-label": a.undoButtonAriaLabel,
						onClick: a.handleUndo
					}, {
						icon: j(() => [L(u, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : q("", !0),
					hn(e.$slots, "actions", {}, void 0, !0)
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
			n.allowCollapse && e.$slots.default ? (Y(), z(p, {
				key: 3,
				active: n.to && h || n.active,
				open: i.opened,
				onClick: F(a.toggleCollapse, ["prevent", "stop"])
			}, null, 8, [
				"active",
				"open",
				"onClick"
			])) : q("", !0),
			hn(e.$slots, "extra", {}, void 0, !0)
		], 2)]),
		_: 3
	}, 16)), a.canHaveChildren && e.$slots.default ? (Y(), V("ul", fo, [hn(e.$slots, "default", {}, void 0, !0)])) : q("", !0)], 10, ao);
}], ["__scopeId", "data-v-b0315290"]]), 
// node_modules/splitpanes/dist/splitpanes.esm.js
mo = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
		let n = t, r = e, i = O(), a = de(), o = T([]), s = A(() => o.value.reduce((e, t) => (e[~~t.id] = t) && e, {})), c = A(() => o.value.length), l = T(null), u = T(!1), d = T({
			mouseDown: !1,
			dragging: !1,
			activeSplitter: null,
			cursorOffset: 0
		}), p = T({
			splitter: null,
			timeoutId: null
		}), m = A(() => ({
			[`splitpanes splitpanes--${r.horizontal ? "horizontal" : "vertical"}`]: !0,
			"splitpanes--dragging": d.value.dragging,
			"splitpanes--ready": u.value
		})), h = () => {
			document.addEventListener("mousemove", v, { passive: !1 }), document.addEventListener("mouseup", y), "ontouchstart" in window && (document.addEventListener("touchmove", v, { passive: !1 }), document.addEventListener("touchend", y));
		}, g = () => {
			document.removeEventListener("mousemove", v, { passive: !1 }), document.removeEventListener("mouseup", y), "ontouchstart" in window && (document.removeEventListener("touchmove", v, { passive: !1 }), document.removeEventListener("touchend", y));
		}, _ = (e, t) => {
			let n = e.target.closest(".splitpanes__splitter");
			if (n) {
				let { left: t, top: i } = n.getBoundingClientRect(), { clientX: a, clientY: o } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
				d.value.cursorOffset = r.horizontal ? o - i : a - t;
			}
			h(), d.value.mouseDown = !0, d.value.activeSplitter = t, document.documentElement.style.cursor = r.horizontal ? "row-resize" : "col-resize";
		}, v = (e) => {
			d.value.mouseDown && (e.preventDefault(), d.value.dragging || (window.getSelection()?.removeAllRanges(), d.value.dragging = !0), requestAnimationFrame(() => {
				S(ne(e)), ye("resize", { event: e }, !0);
			}));
		}, y = (e) => {
			d.value.dragging && (window.getSelection()?.removeAllRanges(), ye("resized", { event: e }, !0)), d.value.mouseDown = !1, d.value.activeSplitter = null, setTimeout(() => {
				d.value.dragging = !1, g(), document.documentElement.style.cursor = "";
			}, 100);
		}, ee = (e, t) => {
			"ontouchstart" in window && (e.preventDefault(), p.value.splitter === t ? (clearTimeout(p.value.timeoutId), p.value.timeoutId = null, b(e, t), p.value.splitter = null) : (p.value.splitter = t, p.value.timeoutId = setTimeout(() => p.value.splitter = null, 500))), d.value.dragging || ye("splitter-click", {
				event: e,
				index: t
			}, !0);
		}, b = (e, t) => {
			if (ye("splitter-dblclick", {
				event: e,
				index: t
			}, !0), r.maximizePanes) {
				let n = 0;
				o.value = o.value.map((e, r) => (e.size = r === t ? e.max : e.min, r !== t && (n += e.min), e)), o.value[t].size -= n, ye("pane-maximize", {
					event: e,
					index: t,
					pane: o.value[t]
				}), ye("resized", {
					event: e,
					index: t
				}, !0);
			}
		}, x = (e, t) => {
			if (!r.keyboardStep) return;
			let n = r.horizontal ? e.key === "ArrowDown" : e.key === "ArrowRight", i = r.horizontal ? e.key === "ArrowUp" : e.key === "ArrowLeft";
			if (!n && !i) return;
			e.preventDefault(), d.value.activeSplitter = t;
			let a = (n ? 1 : -1) * (r.rtl && !r.horizontal ? -1 : 1), s = ae(t) + o.value[t].size;
			w(Math.min(Math.max(s + a * r.keyboardStep, 0), 100)), ye("resize", { event: e }, !0), ye("resized", { event: e }, !0), d.value.activeSplitter = null;
		}, te = (e, t) => {
			let n = s.value[t];
			n && ye("pane-click", {
				event: e,
				index: n.index,
				pane: n
			});
		}, ne = (e) => {
			let t = l.value.getBoundingClientRect(), { clientX: n, clientY: i } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
			return {
				x: n - (r.horizontal ? 0 : d.value.cursorOffset) - t.left,
				y: i - (r.horizontal ? d.value.cursorOffset : 0) - t.top
			};
		}, re = (e) => {
			e = e[r.horizontal ? "y" : "x"];
			let t = l.value[r.horizontal ? "clientHeight" : "clientWidth"];
			return r.rtl && !r.horizontal && (e = t - e), e * 100 / t;
		}, S = (e) => {
			w(re(e));
		}, w = (e) => {
			let t = d.value.activeSplitter;
			if (t === null || t >= o.value.length - 1) return;
			let n = {
				prevPanesSize: ae(t),
				nextPanesSize: oe(t),
				prevReachedMinPanes: 0,
				nextReachedMinPanes: 0
			}, i = 0 + (r.pushOtherPanes ? 0 : n.prevPanesSize), a = 100 - (r.pushOtherPanes ? 0 : n.nextPanesSize);
			e = Math.max(Math.min(e, a), i);
			let s = [t, t + 1], c = o.value[s[0]] || null, l = o.value[s[1]] || null, u = c !== null && c.max < 100 && e >= c.max + n.prevPanesSize, f = l !== null && l.max < 100 && e <= 100 - (l.max + oe(t + 1));
			if (u || f) u ? (c.size = c.max, l.size = Math.min(Math.max(100 - c.max - n.prevPanesSize - n.nextPanesSize, l.min), l.max)) : (c.size = Math.min(Math.max(100 - l.max - n.prevPanesSize - oe(t + 1), c.min), c.max), l.size = l.max);
			else {
				if (r.pushOtherPanes) {
					let t = ie(n, e);
					if (!t) return;
					({sums: n, panesToResize: s} = t), c = o.value[s[0]] || null, l = o.value[s[1]] || null;
				}
				c !== null && (c.size = Math.min(Math.max(e - n.prevPanesSize - n.prevReachedMinPanes, c.min), c.max)), l !== null && (l.size = Math.min(Math.max(100 - e - n.nextPanesSize - n.nextReachedMinPanes, l.min), l.max));
			}
		}, ie = (e, t) => {
			let n = d.value.activeSplitter, r = [n, n + 1];
			if (t < e.prevPanesSize + o.value[r[0]].min) {
				if (r[0] = E(n).index, e.prevReachedMinPanes = 0, r[0] < n && o.value.forEach((t, i) => {
					i > r[0] && i <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), r[0] === void 0) return e.prevReachedMinPanes = 0, o.value[0].size = o.value[0].min, o.value.forEach((t, r) => {
					r > 0 && r <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), o.value[r[1]].size = 100 - e.prevReachedMinPanes - o.value[0].min - e.prevPanesSize - e.nextPanesSize, null;
				e.prevPanesSize = ae(r[0]);
			}
			return t > 100 - e.nextPanesSize - o.value[r[1]].min && (r[1] = D(n).index, e.nextReachedMinPanes = 0, r[1] > n + 1 && o.value.forEach((t, i) => {
				i > n && i < r[1] && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), e.nextPanesSize = r[1] === void 0 ? 0 : oe(r[1] - 1), r[1] === void 0) ? (e.nextReachedMinPanes = 0, o.value.forEach((t, r) => {
				r >= n + 1 && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), r[0] !== void 0 && (o.value[r[0]].size = 100 - e.prevPanesSize - oe(r[0] - 1)), null) : {
				sums: e,
				panesToResize: r
			};
		}, ae = (e) => o.value.reduce((t, n, r) => t + (r < e ? n.size : 0), 0), oe = (e) => o.value.reduce((t, n, r) => t + (r > e + 1 ? n.size : 0), 0), E = (e) => [...o.value].reverse().find((t) => t.index < e && t.size > t.min) || {}, D = (e) => o.value.find((t) => t.index > e + 1 && t.size > t.min) || {}, se = () => {
			let e = Array.from(l.value?.children || []);
			for (let t of e) {
				let e = t.classList.contains("splitpanes__pane"), n = t.classList.contains("splitpanes__splitter");
				!e && !n && (t.remove(), console.warn("Splitpanes: Only <pane> elements are allowed at the root of <splitpanes>. One of your DOM nodes was removed."));
			}
		}, ce = (e, t, n = !1) => {
			let i = e - 1, a = document.createElement("div");
			a.classList.add("splitpanes__splitter"), n || (a.onmousedown = (e) => _(e, i), typeof window < "u" && "ontouchstart" in window && (a.ontouchstart = (e) => _(e, i)), a.onclick = (e) => ee(e, i + 1), r.keyboardStep && (a.setAttribute("tabindex", "0"), a.setAttribute("role", "separator"), a.setAttribute("aria-orientation", r.horizontal ? "horizontal" : "vertical"), a.onkeydown = (e) => x(e, i))), a.ondblclick = (e) => b(e, i + 1), t.parentNode.insertBefore(a, t);
		}, le = (e) => {
			e.onmousedown = null, e.onclick = null, e.ondblclick = null, e.onkeydown = null, e.remove();
		}, ue = () => {
			let e = Array.from(l.value?.children || []);
			for (let t of e) t.className.includes("splitpanes__splitter") && le(t);
			let t = 0;
			for (let n of e) n.className.includes("splitpanes__pane") && (!t && r.firstSplitter ? ce(t, n, !0) : t && ce(t, n), t++);
		}, fe = ({ uid: e, ...t }) => {
			let n = s.value[e];
			for (let [e, r] of Object.entries(t)) n[e] = r;
		}, pe = !1, me = (e) => {
			let t = -1;
			Array.from(l.value?.children || []).some((n) => (n.className.includes("splitpanes__pane") && t++, n.isSameNode(e.el))), o.value.splice(t, 0, {
				...e,
				index: t
			}), o.value.forEach((e, t) => e.index = t), u.value && !pe && (pe = !0, kt(() => {
				ue(), ge({ addedPane: o.value[t] }), ye("pane-add", { pane: o.value[t] }), pe = !1;
			}));
		}, he = (e) => {
			let t = o.value.findIndex((t) => t.id === e);
			o.value[t].el = null;
			let n = o.value.splice(t, 1)[0];
			o.value.forEach((e, t) => e.index = t), kt(() => {
				ue(), ye("pane-remove", { pane: n }), ge({ removedPane: {
					...n,
					index: t
				} });
			});
		}, ge = (e = {}) => {
			!e.addedPane && !e.removedPane ? k() : o.value.some((e) => e.givenSize !== null || e.min || e.max < 100) ? ve(e) : _e(), u.value && ye("resized");
		}, _e = () => {
			let e = 100 / c.value, t = 100, n = [], r = [];
			for (let i of o.value) i.size = Math.max(Math.min(e, i.max), i.min), t -= i.size, i.size >= i.max && n.push(i.id), i.size <= i.min && r.push(i.id);
			Math.abs(t) > .1 && j(t, n, r);
		}, k = () => {
			let e = 100, t = [], n = [], r = 0;
			for (let i of o.value) e -= i.size, i.givenSize !== null && r++, i.size >= i.max && t.push(i.id), i.size <= i.min && n.push(i.id);
			let i = 100;
			if (e > .1) {
				for (let t of o.value) t.givenSize === null && (t.size = Math.max(Math.min(e / (c.value - r), t.max), t.min)), i -= t.size;
				i > .1 && j(i, t, n);
			}
		}, ve = ({ addedPane: e, removedPane: t } = {}) => {
			let n = o.value.reduce((e, t) => e + (t.givenSize === null ? 0 : t.givenSize), 0), r = o.value.filter((e) => e.givenSize === null).length, i = r > 0 ? (100 - n) / r : 0, a = 0, s = [], c = [];
			for (let e of o.value) a -= e.size, e.size >= e.max && s.push(e.id), e.size <= e.min && c.push(e.id);
			if (!(Math.abs(a) < .1)) {
				a = 100;
				for (let e of o.value) e.givenSize === null && (e.size = Math.max(Math.min(i, e.max), e.min)), a -= e.size, e.size >= e.max && s.push(e.id), e.size <= e.min && c.push(e.id);
				Math.abs(a) > .1 && j(a, s, c);
			}
		}, j = (e, t, n) => {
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
		}, ye = (e, t = void 0, i = !1) => {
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
		C(() => r.firstSplitter, () => ue()), C(() => r.horizontal, (e) => kt(() => {
			n("direction-changed", {
				horizontal: e,
				panes: o.value.map((e) => ({
					min: e.min,
					max: e.max,
					size: e.size
				}))
			});
		})), yn(() => {
			se(), ue(), ge(), ye("ready"), u.value = !0;
		}), et(() => u.value = !1);
		let be = () => {
			let { class: e, ...t } = i;
			return Et("div", {
				ref: l,
				class: [m.value, e],
				...t
			}, a.default?.());
		};
		return xe("panes", o), xe("indexedPanes", s), xe("horizontal", A(() => r.horizontal)), xe("requestUpdate", fe), xe("onPaneAdd", me), xe("onPaneRemove", he), xe("onPaneClick", te), (e, t) => (Y(), z(f(be)));
	}
}), ho = {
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
		let t = e, n = ct("requestUpdate"), r = ct("onPaneAdd"), i = ct("horizontal"), a = ct("onPaneRemove"), o = ct("onPaneClick"), s = an()?.uid, c = ct("indexedPanes"), l = A(() => c.value[s]), u = T(null), d = A(() => {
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
		})), yn(() => {
			r({
				id: s,
				el: u.value,
				min: f.value,
				max: p.value,
				givenSize: t.size === void 0 ? null : d.value,
				size: d.value
			});
		}), et(() => a(s)), (e, t) => (Y(), V("div", {
			ref_key: "paneEl",
			ref: u,
			class: "splitpanes__pane",
			onClick: t[0] ||= (t) => H(o)(t, e._.uid),
			style: rt(m.value)
		}, [hn(e.$slots, "default")], 4));
	}
}, go = "missing-app-name";
try {
	go = "rechnungswerk";
} catch {
	wt.error("The `@nextcloud/vue` library was used without setting / replacing the `appName`.");
}
var _o = go;
function vo() {
	return H(ct("appName", _o));
}
var yo = (
// node_modules/@nextcloud/vue/dist/chunks/appName.mjs
function(e) {
	let t = !1, n;
	return (...r) => (t || (t = !0, n = e(...r)), n);
})(() => {
	let e = Sn("core", "apps", []), t = vo();
	return e.find(({ id: e }) => e === t)?.name ?? t;
});
// node_modules/@nextcloud/vue/dist/chunks/NcAppContent.mjs
Le(it);
var bo = /* @__PURE__ */ lt(/* @__PURE__ */ U({
	__name: "NcAppContentDetailsToggle",
	setup(e) {
		let t = R();
		C(t, n), yn(() => {
			n(t.value);
		}), et(() => {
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
			icon: j(() => [L(H(Dt), {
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
}), [["__scopeId", "data-v-a28923a1"]]), xo = {
	key: 0,
	class: "hidden-visually"
}, So = { class: "app-content-wrapper__list" }, Co = {
	key: 1,
	class: "app-content-wrapper"
}, wo = r("nextcloud").persist().build(), To = ye().theming?.name ?? "Nextcloud", Eo = /* @__PURE__ */ lt(/* @__PURE__ */ U({
	__name: "NcAppContent",
	props: /* @__PURE__ */ ft({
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
	emits: /* @__PURE__ */ ft(["resizeList", "update:showDetails"], ["update:showDetails"]),
	setup(e, { emit: t }) {
		let n = le(e, "showDetails"), r = t, a = vo(), o = yo(), s = R(), l = c(), u = mn(() => e.disableSwipe ? void 0 : l.value, { onSwipeEnd(e, t) {
			Math.abs(u.lengthX.value) > 70 && (u.coordsStart.x < 150 && t === "right" ? i("toggle-navigation", { open: !0 }) : u.coordsStart.x < 450 && t === "left" && i("toggle-navigation", { open: !1 }));
		} }), d = T(), f = A(() => e.paneConfigKey === "" ? `pane-list-size-${a}` : `pane-list-size-${e.paneConfigKey}`), p = A(() => ({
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
		})), m = A(() => d.value ? 100 - d.value : p.value.details.size), h = A(() => {
			let t = /* @__PURE__ */ new Set();
			if (e.pageTitle) for (let n of e.pageTitle.split(" - ")) t.add(n);
			else if (e.pageHeading) {
				for (let n of e.pageHeading.split(" - ")) t.add(n);
				t.size > 0 && t.add(o);
			} else return null;
			return t.add(To), [...t.values()].join(" - ");
		});
		C(h, () => {
			h.value !== null && (document.title = h.value);
		}, { immediate: !0 }), C(() => e.paneConfigKey, _, { immediate: !0 }), yn(_);
		function g(e) {
			let t = Math.trunc(e.panes[0].size);
			wo.setItem(f.value, JSON.stringify(t)), d.value = t, r("resizeList", { size: t }), wt.debug("[NcAppContent] pane config", { listPaneSize: t });
		}
		function _() {
			let e = parseInt(wo.getItem(f.value) ?? "", 10);
			!isNaN(e) && e !== d.value && (wt.debug("[NcAppContent] pane config", { listPaneSize: e }), d.value = e);
		}
		return (t, r) => (Y(), V("main", {
			id: "app-content-vue",
			class: K(["app-content no-snapper", { "app-content--has-list": !!t.$slots.list }])
		}, [
			e.pageHeading ? (Y(), V("h1", xo, W(e.pageHeading), 1)) : q("", !0),
			t.$slots.list ? (Y(), V(P, { key: 1 }, [H(s) || e.layout === "no-split" ? (Y(), V("div", {
				key: 0,
				class: K(["app-content-wrapper app-content-wrapper--no-split", {
					"app-content-wrapper--show-details": n.value,
					"app-content-wrapper--show-list": !n.value,
					"app-content-wrapper--mobile": H(s)
				}])
			}, [
				n.value ? (Y(), z(bo, {
					key: 0,
					onClick: r[0] ||= F((e) => n.value = !1, ["stop", "prevent"])
				})) : q("", !0),
				X(D("div", So, [hn(t.$slots, "list", {}, void 0, !0)], 512), [[zt, !n.value]]),
				n.value ? hn(t.$slots, "default", {}, void 0, !0, 1) : q("", !0)
			], 2)) : e.layout === "vertical-split" || e.layout === "horizontal-split" ? (Y(), V("div", Co, [L(H(mo), {
				horizontal: e.layout === "horizontal-split",
				class: K(["default-theme", {
					"splitpanes--horizontal": e.layout === "horizontal-split",
					"splitpanes--vertical": e.layout === "vertical-split"
				}]),
				rtl: H(pe),
				onResized: g
			}, {
				default: j(() => [L(H(ho), {
					class: "splitpanes__pane-list",
					size: d.value || p.value.list.size,
					minSize: p.value.list.min,
					maxSize: p.value.list.max
				}, {
					default: j(() => [hn(t.$slots, "list", {}, void 0, !0)]),
					_: 3
				}, 8, [
					"size",
					"minSize",
					"maxSize"
				]), L(H(ho), {
					class: "splitpanes__pane-details",
					size: m.value,
					minSize: p.value.details.min,
					maxSize: p.value.details.max
				}, {
					default: j(() => [hn(t.$slots, "default", {}, void 0, !0)]),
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
			t.$slots.list ? q("", !0) : hn(t.$slots, "default", {}, void 0, !0, 2)
		], 2));
	}
}), [["__scopeId", "data-v-5de09463"]]), 
// \0plugin-vue:export-helper
Z = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, 
// node_modules/vue-material-design-icons/FileDocument.vue
Do = {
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
}, Oo = ["aria-hidden", "aria-label"], ko = [
	"fill",
	"width",
	"height"
], Ao = { key: 0 }, jo = /*#__PURE__*/ Z(Do, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-document-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", Ao, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M13,9H18.5L13,3.5V9M6,2H14L20,8V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V4C4,2.89 4.89,2 6,2M15,18V16H6V18H15M18,14V12H6V14H18Z" }, null, -1)], 8, ko))], 16, Oo);
}]]), 
// node_modules/vue-material-design-icons/FileDocumentOutline.vue
Mo = {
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
}, No = ["aria-hidden", "aria-label"], Po = [
	"fill",
	"width",
	"height"
], Fo = { key: 0 }, Io = /*#__PURE__*/ Z(Mo, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-document-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", Fo, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M6,2A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2H6M6,4H13V9H18V20H6V4M8,12V14H16V12H8M8,16V18H13V16H8Z" }, null, -1)], 8, Po))], 16, No);
}]]), 
// node_modules/vue-material-design-icons/AccountGroup.vue
Lo = {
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
}, Ro = ["aria-hidden", "aria-label"], zo = [
	"fill",
	"width",
	"height"
], es = { key: 0 }, ts = /*#__PURE__*/ Z(Lo, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon account-group-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", es, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z" }, null, -1)], 8, zo))], 16, Ro);
}]]), 
// node_modules/vue-material-design-icons/PackageVariant.vue
ns = {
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
}, rs = ["aria-hidden", "aria-label"], is = [
	"fill",
	"width",
	"height"
], as = { key: 0 }, os = /*#__PURE__*/ Z(ns, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon package-variant-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", as, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M2,10.96C1.5,10.68 1.35,10.07 1.63,9.59L3.13,7C3.24,6.8 3.41,6.66 3.6,6.58L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.66,6.72 20.82,6.88 20.91,7.08L22.36,9.6C22.64,10.08 22.47,10.69 22,10.96L21,11.54V16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V10.96C2.7,11.13 2.32,11.14 2,10.96M12,4.15V4.15L12,10.85V10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V12.69L14,15.59C13.67,15.77 13.3,15.76 13,15.6V19.29L19,15.91M13.85,13.36L20.13,9.73L19.55,8.72L13.27,12.35L13.85,13.36Z" }, null, -1)], 8, is))], 16, rs);
}]]), 
// node_modules/vue-material-design-icons/TextBox.vue
ss = {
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
}, cs = ["aria-hidden", "aria-label"], ls = [
	"fill",
	"width",
	"height"
], us = { key: 0 }, ds = /*#__PURE__*/ Z(ss, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon text-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", us, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M14,17H7V15H14M17,13H7V11H17M17,9H7V7H17M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, ls))], 16, cs);
}]]), 
// node_modules/vue-material-design-icons/BullhornOutline.vue
fs = {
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
}, ps = ["aria-hidden", "aria-label"], ms = [
	"fill",
	"width",
	"height"
], hs = { key: 0 }, gs = /*#__PURE__*/ Z(fs, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon bullhorn-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", hs, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M12,8H4A2,2 0 0,0 2,10V14A2,2 0 0,0 4,16H5V20A1,1 0 0,0 6,21H8A1,1 0 0,0 9,20V16H12L17,20V4L12,8M15,15.6L13,14H4V10H13L15,8.4V15.6M21.5,12C21.5,13.71 20.54,15.26 19,16V8C20.53,8.75 21.5,10.3 21.5,12Z" }, null, -1)], 8, ms))], 16, ps);
}]]), 
// node_modules/vue-material-design-icons/ChartBar.vue
_s = {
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
}, vs = ["aria-hidden", "aria-label"], ys = [
	"fill",
	"width",
	"height"
], bs = { key: 0 }, xs = /*#__PURE__*/ Z(_s, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chart-bar-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", bs, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z" }, null, -1)], 8, ys))], 16, vs);
}]]), 
// node_modules/vue-material-design-icons/FileCheckOutline.vue
Ss = {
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
}, Cs = ["aria-hidden", "aria-label"], ws = [
	"fill",
	"width",
	"height"
], Ts = { key: 0 }, Es = /*#__PURE__*/ Z(Ss, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-check-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", Ts, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M23.5 17L18.5 22L15 18.5L16.5 17L18.5 19L22 15.5L23.5 17M13.09 20H6V4H13V9H18V13.09C18.33 13.04 18.66 13 19 13S19.67 13.04 20 13.09V8L14 2H6C4.89 2 4 2.9 4 4V20C4 21.11 4.89 22 6 22H13.81C13.46 21.39 13.21 20.72 13.09 20Z" }, null, -1)], 8, ws))], 16, Cs);
}]]), 
// node_modules/vue-material-design-icons/Cog.vue
Ds = {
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
}, Os = ["aria-hidden", "aria-label"], ks = [
	"fill",
	"width",
	"height"
], As = { key: 0 }, js = /*#__PURE__*/ Z(Ds, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon cog-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", As, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" }, null, -1)], 8, ks))], 16, Os);
}]]), 
// node_modules/vue-material-design-icons/ShieldAccount.vue
Ms = {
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
}, Ns = ["aria-hidden", "aria-label"], Ps = [
	"fill",
	"width",
	"height"
], Fs = { key: 0 }, Is = /*#__PURE__*/ Z(Ms, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon shield-account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", Fs, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,5A3,3 0 0,1 15,8A3,3 0 0,1 12,11A3,3 0 0,1 9,8A3,3 0 0,1 12,5M17.13,17C15.92,18.85 14.11,20.24 12,20.92C9.89,20.24 8.08,18.85 6.87,17C6.53,16.5 6.24,16 6,15.47C6,13.82 8.71,12.47 12,12.47C15.29,12.47 18,13.79 18,15.47C17.76,16 17.47,16.5 17.13,17Z" }, null, -1)], 8, Ps))], 16, Ns);
}]]), 
// node_modules/vue-material-design-icons/History.vue
Ls = {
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
}, Rs = ["aria-hidden", "aria-label"], zs = [
	"fill",
	"width",
	"height"
], ec = { key: 0 }, tc = /*#__PURE__*/ Z(Ls, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon history-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", ec, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3" }, null, -1)], 8, zs))], 16, Rs);
}]]), 
// node_modules/vue-material-design-icons/Lock.vue
nc = {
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
}, rc = ["aria-hidden", "aria-label"], ic = [
	"fill",
	"width",
	"height"
], ac = { key: 0 }, oc = /*#__PURE__*/ Z(nc, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon lock-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", ac, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z" }, null, -1)], 8, ic))], 16, rc);
}]]), 
// node_modules/vue-material-design-icons/BankTransferIn.vue
sc = {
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
}, cc = ["aria-hidden", "aria-label"], lc = [
	"fill",
	"width",
	"height"
], uc = { key: 0 }, dc = /*#__PURE__*/ Z(sc, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon bank-transfer-in-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", uc, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M2,15V12H5V10L9,13.5L5,17V15H2M22,8.7V10H10V8.7L16,5L22,8.7M10,17H22V19H10V17M15,11H17V16H15V11M11,11H13V16H11V11M19,11H21V16H19V11Z" }, null, -1)], 8, lc))], 16, cc);
}]]), 
// node_modules/vue-material-design-icons/ClipboardTextOutline.vue
fc = {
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
}, pc = ["aria-hidden", "aria-label"], mc = [
	"fill",
	"width",
	"height"
], hc = { key: 0 }, gc = /*#__PURE__*/ Z(fc, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon clipboard-text-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", hc, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M19,3H14.82C14.25,1.44 12.53,0.64 11,1.2C10.14,1.5 9.5,2.16 9.18,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M12,3A1,1 0 0,1 13,4A1,1 0 0,1 12,5A1,1 0 0,1 11,4A1,1 0 0,1 12,3M7,7H17V5H19V19H5V5H7V7M17,11H7V9H17V11M15,15H7V13H15V15Z" }, null, -1)], 8, mc))], 16, pc);
}]]), 
// node_modules/vue-material-design-icons/CalendarClockOutline.vue
_c = {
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
}, vc = ["aria-hidden", "aria-label"], yc = [
	"fill",
	"width",
	"height"
], bc = { key: 0 }, xc = /*#__PURE__*/ Z(_c, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon calendar-clock-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", bc, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M6 1V3H5C3.89 3 3 3.89 3 5V19C3 20.1 3.89 21 5 21H11.1C12.36 22.24 14.09 23 16 23C19.87 23 23 19.87 23 16C23 14.09 22.24 12.36 21 11.1V5C21 3.9 20.11 3 19 3H18V1H16V3H8V1M5 5H19V7H5M5 9H19V9.67C18.09 9.24 17.07 9 16 9C12.13 9 9 12.13 9 16C9 17.07 9.24 18.09 9.67 19H5M16 11.15C18.68 11.15 20.85 13.32 20.85 16C20.85 18.68 18.68 20.85 16 20.85C13.32 20.85 11.15 18.68 11.15 16C11.15 13.32 13.32 11.15 16 11.15M15 13V16.69L18.19 18.53L18.94 17.23L16.5 15.82V13Z" }, null, -1)], 8, yc))], 16, vc);
}]]), 
// node_modules/vue-material-design-icons/Counter.vue
Sc = {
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
}, Cc = ["aria-hidden", "aria-label"], wc = [
	"fill",
	"width",
	"height"
], Tc = { key: 0 }, Ec = /*#__PURE__*/ Z(Sc, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon counter-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", Tc, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M4,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M4,6V18H11V6H4M20,18V6H18.76C19,6.54 18.95,7.07 18.95,7.13C18.88,7.8 18.41,8.5 18.24,8.75L15.91,11.3L19.23,11.28L19.24,12.5L14.04,12.47L14,11.47C14,11.47 17.05,8.24 17.2,7.95C17.34,7.67 17.91,6 16.5,6C15.27,6.05 15.41,7.3 15.41,7.3L13.87,7.31C13.87,7.31 13.88,6.65 14.25,6H13V18H15.58L15.57,17.14L16.54,17.13C16.54,17.13 17.45,16.97 17.46,16.08C17.5,15.08 16.65,15.08 16.5,15.08C16.37,15.08 15.43,15.13 15.43,15.95H13.91C13.91,15.95 13.95,13.89 16.5,13.89C19.1,13.89 18.96,15.91 18.96,15.91C18.96,15.91 19,17.16 17.85,17.63L18.37,18H20M8.92,16H7.42V10.2L5.62,10.76V9.53L8.76,8.41H8.92V16Z" }, null, -1)], 8, wc))], 16, Cc);
}]]), 
// node_modules/vue-material-design-icons/Email.vue
Dc = {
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
}, Oc = ["aria-hidden", "aria-label"], kc = [
	"fill",
	"width",
	"height"
], Ac = { key: 0 }, jc = /*#__PURE__*/ Z(Dc, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon email-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", Ac, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, kc))], 16, Oc);
}]]), 
// node_modules/vue-material-design-icons/Folder.vue
Mc = {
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
}, Nc = ["aria-hidden", "aria-label"], Pc = [
	"fill",
	"width",
	"height"
], Fc = { key: 0 }, Ic = /*#__PURE__*/ Z(Mc, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon folder-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", Fc, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6H12L10,4Z" }, null, -1)], 8, Pc))], 16, Nc);
}]]), 
// node_modules/vue-material-design-icons/Magnify.vue
Lc = {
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
}, Rc = ["aria-hidden", "aria-label"], zc = [
	"fill",
	"width",
	"height"
], el = { key: 0 }, tl = /*#__PURE__*/ Z(Lc, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon magnify-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", el, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z" }, null, -1)], 8, zc))], 16, Rc);
}]]), 
// node_modules/vue-material-design-icons/Star.vue
nl = {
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
}, rl = ["aria-hidden", "aria-label"], il = [
	"fill",
	"width",
	"height"
], al = { key: 0 }, ol = /*#__PURE__*/ Z(nl, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon star-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", al, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" }, null, -1)], 8, il))], 16, rl);
}]]), 
// node_modules/vue-material-design-icons/Translate.vue
sl = {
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
}, cl = ["aria-hidden", "aria-label"], ll = [
	"fill",
	"width",
	"height"
], ul = { key: 0 }, dl = /*#__PURE__*/ Z(sl, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon translate-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", ul, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M12.87,15.07L10.33,12.56L10.36,12.53C12.1,10.59 13.34,8.36 14.07,6H17V4H10V2H8V4H1V6H12.17C11.5,7.92 10.44,9.75 9,11.35C8.07,10.32 7.3,9.19 6.69,8H4.69C5.42,9.63 6.42,11.17 7.67,12.56L2.58,17.58L4,19L9,14L12.11,17.11L12.87,15.07M18.5,10H16.5L12,22H14L15.12,19H19.87L21,22H23L18.5,10M15.88,17L17.5,12.67L19.12,17H15.88Z" }, null, -1)], 8, ll))], 16, cl);
}]]);
// src/api/client.ts
function fl(e) {
	return ce(`/apps/rechnungswerk/api/v1${e}`);
}
function pl(e) {
	let t = e.response?.status ?? 0, n = e.response?.data?.error ?? e.message ?? "Unknown error", r = e.response?.data?.code, i = r ? {
		status: t,
		message: n,
		code: r
	} : {
		status: t,
		message: n
	};
	return e.response?.data?.werkplusLimit === !0 && (i.werkplusLimit = !0), i;
}
async function ml(e) {
	try {
		let { data: t } = await dn.get(fl(e));
		return t;
	} catch (e) {
		throw pl(e);
	}
}
async function hl(e, t, n) {
	try {
		let { data: r } = n === void 0 ? await dn.post(fl(e), t) : await dn.post(fl(e), t, n);
		return r;
	} catch (e) {
		throw pl(e);
	}
}
async function gl(e, t) {
	try {
		let { data: n } = await dn.patch(fl(e), t);
		return n;
	} catch (e) {
		throw pl(e);
	}
}
async function _l(e, t) {
	try {
		let { data: n } = await dn.put(fl(e), t);
		return n;
	} catch (e) {
		throw pl(e);
	}
}
async function vl(e) {
	try {
		let { data: t } = await dn.delete(fl(e));
		return t;
	} catch (e) {
		throw pl(e);
	}
}
async function yl(e, t, n) {
	try {
		let r = new FormData();
		r.append("file", t);
		let { data: i } = await dn.post(fl(e), r, { onUploadProgress: (e) => {
			n !== void 0 && e.total !== void 0 && e.total > 0 && n(Math.round(e.loaded / e.total * 100));
		} });
		return i;
	} catch (e) {
		throw pl(e);
	}
}
// src/api/whatsnew.ts
var bl = () => ml("/whatsnew"), xl = () => ml("/whatsnew/all"), Sl = () => hl("/whatsnew/seen", {});
// src/utils/modalEsc.ts
function Cl(e, t) {
	e.target?.closest?.(".v-select.vs--open") || t();
}
// src/werkplusLinks.ts
function wl() {
	return Sn("rechnungswerk", "werkplusLinks", {
		buy: "",
		features: "",
		trial: "",
		source: ""
	});
}
// src/components/WhatsNewDialog.vue?vue&type=script&setup=true&lang.ts
var Tl = { class: "whatsnew" }, El = {
	key: 0,
	class: "whatsnew__empty"
}, Dl = { class: "whatsnew__version" }, Ol = { class: "whatsnew__icon" }, kl = { class: "whatsnew__body" }, Al = { class: "whatsnew__entry-title" }, jl = {
	key: 0,
	class: "whatsnew__badge"
}, Ml = { class: "whatsnew__entry-text" }, Nl = {
	key: 0,
	class: "whatsnew__where"
}, Pl = { key: 0 }, Fl = ["href"], Il = { class: "actions" }, Ll = "whatsnew-title", 
// src/components/WhatsNewDialog.vue
Rl = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "WhatsNewDialog",
	setup(e, { expose: t }) {
		let n = wl(), r = {
			"account-group": ts,
			"chart-bar": xs,
			cog: js,
			counter: Ec,
			email: jc,
			"file-document": jo,
			folder: Ic,
			magnify: tl,
			star: ol,
			translate: dl
		}, i = T(!1), a = T([]), o = T(!1), s = y("rechnungswerk", "Was ist neu in RechnungsWerk");
		async function c() {
			if (i.value = !1, !o.value) try {
				await Sl();
			} catch {}
		}
		return yn(async () => {
			try {
				let e = await bl();
				e.entries.length > 0 && (a.value = [{
					version: e.version,
					entries: e.entries
				}], o.value = !1, i.value = !0);
			} catch {}
		}), t({ openArchive: async function() {
			try {
				let e = await xl();
				if (i.value && !o.value) return;
				a.value = e.versions, o.value = !0, i.value = !0;
			} catch {}
		} }), (e, t) => i.value ? (Y(), z(H(vn), {
			key: 0,
			labelId: Ll,
			onKeydown: t[0] ||= ie((e) => H(Cl)(e, c), ["esc"]),
			onClose: c
		}, {
			default: j(() => [D("div", Tl, [
				D("h2", { id: Ll }, W(H(s)), 1),
				o.value && a.value.length === 0 ? (Y(), V("p", El, W(H(y)("rechnungswerk", "Noch keine Neuerungen.")), 1)) : q("", !0),
				(Y(!0), V(P, null, l(a.value, (e) => (Y(), V("div", {
					key: e.version,
					class: "whatsnew__group"
				}, [D("p", Dl, W(H(y)("rechnungswerk", "Version {version}", { version: e.version })), 1), (Y(!0), V(P, null, l(e.entries, (t, i) => (Y(), V("div", {
					key: e.version + "-" + i,
					class: "whatsnew__entry"
				}, [D("div", Ol, [(Y(), z(f(function(e) {
					return r[e] ?? ol;
				}(t.icon)), { size: 22 }))]), D("div", kl, [
					D("h3", Al, [B(W(t.title) + " ", 1), t.plus ? (Y(), V("span", jl, "WerkPlus")) : q("", !0)]),
					D("p", Ml, W(t.text), 1),
					t.where ? (Y(), V("p", Nl, [
						B(W(H(y)("rechnungswerk", "Zu finden unter")) + " ", 1),
						D("b", null, W(t.where), 1),
						t.adminOnly ? (Y(), V("span", Pl, W(" " + H(y)("rechnungswerk", "(nur für Administratoren)")), 1)) : q("", !0)
					])) : q("", !0),
					t.plus ? (Y(), V("a", {
						key: 1,
						class: "whatsnew__link",
						href: H(n).features,
						target: "_blank",
						rel: "noreferrer noopener"
					}, W(H(y)("rechnungswerk", "Mehr zu WerkPlus")), 9, Fl)) : q("", !0)
				])]))), 128))]))), 128)),
				D("div", Il, [L(H(J), {
					variant: "primary",
					onClick: c
				}, {
					default: j(() => [B(W(o.value ? H(y)("rechnungswerk", "Schließen") : H(y)("rechnungswerk", "Alles klar")), 1)]),
					_: 1
				})])
			])]),
			_: 1
		})) : q("", !0);
	}
}), [["__scopeId", "data-v-20e2cd4c"]]), 
// node_modules/vue-material-design-icons/SourceRepository.vue
zl = {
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
}, eu = ["aria-hidden", "aria-label"], tu = [
	"fill",
	"width",
	"height"
], nu = { key: 0 }, ru = /*#__PURE__*/ Z(zl, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon source-repository-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", nu, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12.75,13.5C15.5,13.5 16.24,11.47 16.43,10.4C17.34,10.11 18,9.26 18,8.25C18,7 17,6 15.75,6C14.5,6 13.5,7 13.5,8.25C13.5,9.19 14.07,10 14.89,10.33C14.67,11 14,12 12,12C10.62,12 9.66,12.35 9,12.84V8.87C9.87,8.56 10.5,7.73 10.5,6.75C10.5,5.5 9.5,4.5 8.25,4.5C7,4.5 6,5.5 6,6.75C6,7.73 6.63,8.56 7.5,8.87V15.13C6.63,15.44 6,16.27 6,17.25C6,18.5 7,19.5 8.25,19.5C9.5,19.5 10.5,18.5 10.5,17.25C10.5,16.32 9.94,15.5 9.13,15.18C9.41,14.5 10.23,13.5 12.75,13.5M8.25,16.5A0.75,0.75 0 0,1 9,17.25A0.75,0.75 0 0,1 8.25,18A0.75,0.75 0 0,1 7.5,17.25A0.75,0.75 0 0,1 8.25,16.5M8.25,6A0.75,0.75 0 0,1 9,6.75A0.75,0.75 0 0,1 8.25,7.5A0.75,0.75 0 0,1 7.5,6.75A0.75,0.75 0 0,1 8.25,6M15.75,7.5A0.75,0.75 0 0,1 16.5,8.25A0.75,0.75 0 0,1 15.75,9A0.75,0.75 0 0,1 15,8.25A0.75,0.75 0 0,1 15.75,7.5Z" }, null, -1)], 8, tu))], 16, eu);
}]]), 
// src/components/SourceCodeLink.vue
iu = /*@__PURE__*/ U({
	__name: "SourceCodeLink",
	setup(e) {
		let t = wl().source, n = T(null);
		return yn(() => {
			n.value?.$el?.querySelector("a")?.setAttribute("rel", "noopener noreferrer");
		}), (e, r) => H(t) ? (Y(), z(H(po), {
			key: 0,
			ref_key: "item",
			ref: n,
			name: H(y)("rechnungswerk", "Quellcode (AGPL)"),
			href: H(t)
		}, {
			icon: j(() => [L(ru, { size: 20 })]),
			_: 1
		}, 8, ["name", "href"])) : q("", !0);
	}
});
// node_modules/@nextcloud/vue/dist/functions/dialog/index.mjs
function au(e, t = {}, n = {}) {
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
var ou = ["role"], su = { class: "notecard__content" }, cu = {
	key: 0,
	class: "notecard__heading"
}, lu = { class: "notecard__text" }, uu = {
	key: 0,
	class: "notecard__actions"
}, Q = /* @__PURE__ */ lt(/* @__PURE__ */ U({
	__name: "NcNoteCard",
	props: {
		heading: { default: void 0 },
		showAlert: { type: Boolean },
		text: { default: void 0 },
		type: { default: "warning" }
	},
	setup(e) {
		let t = e, n = de(), r = A(() => t.showAlert || t.type === "error"), i = A(() => {
			switch (t.type) {
				case "error": return a;
				case "success": return je;
				case "info": return w;
				case "neutral": return Fe;
				default: return xn;
			}
		});
		return (t, a) => (Y(), V("div", {
			class: K(["notecard", {
				[`notecard--${e.type}`]: e.type,
				"notecard--legacy": H(pt),
				"notecard--with-actions": n.actions
			}]),
			role: r.value ? "alert" : "note"
		}, [
			hn(t.$slots, "icon", {}, () => [L(H(Dt), {
				path: i.value,
				class: K(["notecard__icon", { "notecard__icon--heading": e.heading }]),
				inline: ""
			}, null, 8, ["path", "class"])], !0),
			D("div", su, [e.heading ? (Y(), V("p", cu, W(e.heading), 1)) : q("", !0), hn(t.$slots, "default", {}, () => [D("p", lu, W(e.text), 1)], !0)]),
			n.actions ? (Y(), V("div", uu, [hn(t.$slots, "actions", {}, void 0, !0)])) : q("", !0)
		], 10, ou));
	}
}), [["__scopeId", "data-v-c0e644a0"]]), 
// node_modules/@nextcloud/dialogs/dist/index.mjs
du = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-move\" viewBox=\"0 0 24 24\"><path d=\"M14,18V15H10V11H14V8L19,13M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z\" /></svg>", fu = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-multiple\" viewBox=\"0 0 24 24\"><path d=\"M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z\" /></svg>", pu = class extends Error {}, mu = class {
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
		let { default: e } = await import("./FilePicker-qWi4RBGN-6JDIDgBz.chunk.mjs"), t = await au(e, {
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
		if (!Array.isArray(t) || t.length === 0) throw new pu("FilePicker: No nodes selected");
		return t;
	}
	async pick() {
		let e = await this.pickNodes();
		return this.multiSelect ? e.map((e) => e.path) : e[0]?.path ?? "/";
	}
}, hu = class {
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
		return typeof this.buttons == "function" && (dt.warn("FilePicker buttons were set to factory, now overwritten with button object."), this.buttons = []), this.buttons.push(e), this;
	}
	setButtonFactory(e) {
		return this.buttons = e, this;
	}
	setType(e) {
		return this.buttons = (t, n) => {
			let r = [], i = t[0]?.displayname || rn(n);
			if (e === 1) {
				let e = ze("Choose");
				t.length === 1 ? e = ze("Choose {file}", { file: i }) : this.multiSelect && (e = Ft("Choose %n file", "Choose %n files", t.length)), r.push({
					callback: () => {},
					label: e,
					variant: "primary"
				});
			}
			return (e === 4 || e === 3) && r.push({
				callback: () => {},
				label: i ? ze("Copy to {target}", { target: i }) : ze("Copy"),
				icon: fu,
				variant: e === 3 ? "primary" : "secondary"
			}), (e === 4 || e === 2) && r.push({
				callback: () => {},
				label: i ? ze("Move to {target}", { target: i }) : ze("Move"),
				icon: du,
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
		return new mu(this.title, this.multiSelect, this.mimeTypeFilter, this.directoriesAllowed, this.noMenu, this.buttons, this.path, this.filter, this.canPick, this.container, this.disabledNavigation);
	}
};
function gu(e) {
	return new hu(e);
}
// src/utils/passwordConfirmation.ts
var _u = class extends Error {
	constructor() {
		super(y("rechnungswerk", "Die Passwortbestätigung wurde abgebrochen.")), this.name = "PasswordConfirmationCancelled";
	}
};
async function vu() {
	let e = globalThis.OC?.PasswordConfirmation;
	e?.requirePasswordConfirmation !== void 0 && await new Promise((t, n) => {
		e.requirePasswordConfirmation(t, {}, () => n(new _u()));
	});
}
// src/api/mcpKeys.ts
var yu = ce("/apps/rechnungswerk/api/v1/mcp/keys"), bu = {
	async list() {
		return (await dn.get(yu)).data;
	},
	async create(e, t) {
		return await vu(), (await dn.post(yu, {
			name: e,
			readOnly: t
		})).data;
	},
	async revoke(e) {
		await dn.delete(`${yu}/${e}`);
	}
};
// src/utils/mcpUi.ts
async function xu(e) {
	try {
		await navigator.clipboard.writeText(e), _t(y("rechnungswerk", "In die Zwischenablage kopiert"));
	} catch {
		Ot(y("rechnungswerk", "Kopieren nicht möglich, bitte manuell markieren"));
	}
}
function Su(e) {
	return e == null ? "" : (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString(fe(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
	});
}
// src/components/WerkPlusUnlockLink.vue?vue&type=script&setup=true&lang.ts
var Cu = ["href"], 
// src/components/WerkPlusUnlockLink.vue
wu = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "WerkPlusUnlockLink",
	setup(e) {
		let t = wl().buy;
		return (e, n) => H(t) ? (Y(), V("a", {
			key: 0,
			class: "rw-werkplus-unlock",
			href: H(t),
			target: "_blank",
			rel: "noopener noreferrer"
		}, W(H(y)("rechnungswerk", "Mit WerkPlus freischalten")), 9, Cu)) : q("", !0);
	}
}), [["__scopeId", "data-v-08e4816d"]]), 
// src/components/McpKeysSettings.vue?vue&type=script&setup=true&lang.ts
Tu = {
	key: 0,
	class: "mcp-keys"
}, Eu = {
	key: 0,
	class: "mcp-keys__hint"
}, Du = { class: "mcp-keys__block" }, Ou = {
	class: "mcp-keys__label",
	for: "mcp-keys-url"
}, ku = { class: "mcp-keys__row" }, Au = { class: "mcp-keys__subheading" }, ju = { class: "mcp-keys__row" }, Mu = { class: "mcp-keys__block" }, Nu = {
	class: "mcp-keys__label",
	for: "mcp-keys-name"
}, Pu = { class: "mcp-keys__hint" }, Fu = { class: "mcp-keys__subheading" }, Iu = {
	key: 0,
	class: "mcp-keys__hint"
}, Lu = {
	key: 1,
	class: "mcp-keys__scroll"
}, Ru = { class: "mcp-keys__table" }, zu = { scope: "col" }, ed = { scope: "col" }, td = { scope: "col" }, nd = { scope: "col" }, rd = { class: "hidden-visually" }, id = { scope: "row" }, ad = { class: "mcp-keys__sub" }, od = { class: "mcp-keys__sub" }, sd = {
	key: 0,
	class: "mcp-keys__expired"
}, cd = { class: "mcp-keys__hint" }, ld = { class: "mcp-keys__subheading" }, ud = { class: "mcp-keys__hint" }, dd = { class: "mcp-keys__code" }, fd = { class: "mcp-keys__code" }, pd = { class: "mcp-keys__hint" }, md = { key: 0 }, 
// src/components/McpKeysSettings.vue
hd = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "McpKeysSettings",
	props: { silent: { type: Boolean } },
	setup(e) {
		let t = e, n = T(null), r = T(!1), i = T(""), a = T(""), o = T(""), s = T(!1), c = T(""), u = T(null), d = A(() => n.value === null ? t.silent === !0 : !n.value.allowed && n.value.keys.length === 0), f = A(() => y("rechnungswerk", "DEIN_SCHLÜSSEL")), p = A(() => `claude mcp add --transport http rechnungswerk ${n.value?.url ?? ""} --header "Authorization: Bearer ${f.value}"`), m = A(() => JSON.stringify({ mcpServers: { rechnungswerk: {
			url: n.value?.url ?? "",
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
				n.value = await bu.list();
			} catch {
				Ot(y("rechnungswerk", "Die Liste konnte nicht aktualisiert werden."));
			}
		}
		async function _() {
			if (!(r.value || o.value.trim() === "")) {
				r.value = !0, a.value = "";
				try {
					let e = await bu.create(o.value.trim(), s.value);
					c.value = e.token, o.value = "", s.value = !1, await g();
				} catch (e) {
					let { status: t, message: n } = h(e);
					e instanceof _u ? a.value = e.message : t !== void 0 && [
						400,
						402,
						403,
						409
					].includes(t) && n ? a.value = n : Ot(y("rechnungswerk", "Schlüssel konnte nicht erzeugt werden"));
				} finally {
					r.value = !1;
				}
			}
		}
		async function v() {
			let e = u.value;
			if (!(r.value || e === null)) {
				r.value = !0;
				try {
					await bu.revoke(e.id), u.value = null, await g();
				} catch {
					Ot(y("rechnungswerk", "Schlüssel konnte nicht widerrufen werden"));
				} finally {
					r.value = !1;
				}
			}
		}
		return yn(async function() {
			try {
				n.value = await bu.list();
			} catch (e) {
				let { status: t, message: n } = h(e);
				i.value = t === 403 && n ? n : y("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}), et(() => {
			c.value = "";
		}), (t, h) => d.value ? q("", !0) : (Y(), V("div", Tu, [
			(n.value ? n.value.allowed : !e.silent) ? (Y(), V("p", Eu, W(H(y)("rechnungswerk", "Ein KI-Werkzeug wie Claude Code oder Cursor arbeitet mit deinem Schlüssel in deinem Namen. Es sieht und darf genau das, was du in RechnungsWerk siehst und darfst. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1)) : q("", !0),
			i.value && !e.silent ? (Y(), z(H(Q), {
				key: 1,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : q("", !0),
			n.value && !n.value.allowed ? (Y(), z(H(Q), {
				key: 2,
				type: "info",
				text: H(y)("rechnungswerk", "Du hast keinen Zugriff mehr auf RechnungsWerk. Deine Schlüssel funktionieren deshalb nicht, würden aber wieder gelten, sobald du den Zugriff zurückbekommst. Hier kannst du sie widerrufen.")
			}, null, 8, ["text"])) : q("", !0),
			n.value?.allowed ? (Y(), V(P, { key: 3 }, [
				n.value.licensed ? n.value.enabled ? q("", !0) : (Y(), z(H(Q), {
					key: 1,
					type: "info",
					text: H(y)("rechnungswerk", "Der KI-Zugriff ist noch nicht eingeschaltet. Bitte deine Administration, ihn in der Verwaltung freizugeben.")
				}, null, 8, ["text"])) : (Y(), z(H(Q), {
					key: 0,
					type: "info"
				}, {
					default: j(() => [D("p", null, W(H(y)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von KI-Werkzeugen ab.")), 1), L(wu)]),
					_: 1
				})),
				D("div", Du, [D("label", Ou, W(H(y)("rechnungswerk", "Server-Adresse")), 1), D("div", ku, [L(H(bt), {
					id: "mcp-keys-url",
					modelValue: n.value.url,
					labelOutside: !0,
					label: H(y)("rechnungswerk", "Server-Adresse"),
					readonly: ""
				}, null, 8, ["modelValue", "label"]), L(H(J), {
					disabled: n.value.url === "",
					onClick: h[0] ||= (e) => H(xu)(n.value.url)
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Kopieren")), 1)]),
					_: 1
				}, 8, ["disabled"])])]),
				D("h4", Au, W(H(y)("rechnungswerk", "Neuen Schlüssel erzeugen")), 1),
				c.value === "" ? q("", !0) : (Y(), z(H(Q), {
					key: 2,
					type: "success"
				}, {
					default: j(() => [D("p", null, W(H(y)("rechnungswerk", "Kopiere den Schlüssel jetzt. Er wird nur dieses eine Mal angezeigt.")), 1), D("div", ju, [
						L(H(bt), {
							modelValue: c.value,
							labelOutside: !0,
							label: H(y)("rechnungswerk", "Neuer Schlüssel"),
							readonly: ""
						}, null, 8, ["modelValue", "label"]),
						L(H(J), { onClick: h[1] ||= (e) => H(xu)(c.value) }, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Kopieren")), 1)]),
							_: 1
						}),
						L(H(J), { onClick: h[2] ||= (e) => c.value = "" }, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Schließen")), 1)]),
							_: 1
						})
					])]),
					_: 1
				})),
				a.value ? (Y(), z(H(Q), {
					key: 3,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : q("", !0),
				D("div", Mu, [D("label", Nu, W(H(y)("rechnungswerk", "Name des Schlüssels")), 1), L(H(bt), {
					id: "mcp-keys-name",
					modelValue: o.value,
					"onUpdate:modelValue": h[3] ||= (e) => o.value = e,
					class: "mcp-keys__name",
					labelOutside: !0,
					label: H(y)("rechnungswerk", "Name des Schlüssels"),
					placeholder: H(y)("rechnungswerk", "z. B. Claude Code auf dem Laptop"),
					maxlength: 64,
					disabled: r.value,
					onKeydown: ie(_, ["enter"])
				}, null, 8, [
					"modelValue",
					"label",
					"placeholder",
					"disabled"
				])]),
				L(H(nt), {
					modelValue: s.value,
					"onUpdate:modelValue": h[4] ||= (e) => s.value = e,
					type: "switch",
					disabled: r.value
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Nur lesen")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				D("p", Pu, W(H(y)("rechnungswerk", "Das Werkzeug kann dann nichts ändern.")), 1),
				L(H(J), {
					variant: "primary",
					disabled: r.value || o.value.trim() === "",
					onClick: _
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Schlüssel erzeugen")), 1)]),
					_: 1
				}, 8, ["disabled"])
			], 64)) : q("", !0),
			n.value ? (Y(), V(P, { key: 4 }, [D("h4", Fu, W(H(y)("rechnungswerk", "Deine Schlüssel")), 1), n.value.keys.length === 0 && n.value.allowed ? (Y(), V("p", Iu, W(H(y)("rechnungswerk", "Du hast noch keinen Schlüssel.")), 1)) : n.value.keys.length > 0 ? (Y(), V("div", Lu, [D("table", Ru, [D("thead", null, [D("tr", null, [
				D("th", zu, W(H(y)("rechnungswerk", "Name")), 1),
				D("th", ed, W(H(y)("rechnungswerk", "Läuft ab")), 1),
				D("th", td, W(H(y)("rechnungswerk", "Zuletzt benutzt")), 1),
				D("th", nd, [D("span", rd, W(H(y)("rechnungswerk", "Aktionen")), 1)])
			])]), D("tbody", null, [(Y(!0), V(P, null, l(n.value.keys, (e) => (Y(), V("tr", { key: e.id }, [
				D("th", id, [
					B(W(e.name) + " ", 1),
					D("span", ad, W(e.readOnly ? H(y)("rechnungswerk", "Nur lesen") : H(y)("rechnungswerk", "Lesen und schreiben")), 1),
					D("span", od, W(H(y)("rechnungswerk", "Erstellt")) + " " + W(H(Su)(e.createdAt)), 1)
				]),
				D("td", null, [e.expired ? (Y(), V("span", sd, W(H(y)("rechnungswerk", "Abgelaufen")), 1)) : (Y(), V(P, { key: 1 }, [B(W(H(Su)(e.expiresAt)), 1)], 64))]),
				D("td", null, W(e.lastUsedAt === null ? H(y)("rechnungswerk", "Noch nie") : H(Su)(e.lastUsedAt)), 1),
				D("td", null, [L(H(J), {
					disabled: r.value,
					onClick: (t) => u.value = e
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])])
			]))), 128))])])])) : q("", !0)], 64)) : q("", !0),
			n.value?.allowed ? (Y(), V(P, { key: 5 }, [
				D("p", cd, W(H(y)("rechnungswerk", "Höchstens {count} gültige Schlüssel gleichzeitig.", { count: String(n.value.maxKeys) })) + " " + W(H(y)("rechnungswerk", "Gültigkeit eines neuen Schlüssels in Tagen: {days}", { days: String(n.value.keyDays) })), 1),
				D("h4", ld, W(H(y)("rechnungswerk", "Werkzeug einrichten")), 1),
				D("p", ud, W(H(y)("rechnungswerk", "Ersetze {placeholder} durch den Schlüssel, den du oben erzeugt hast.", { placeholder: f.value })), 1),
				h[7] ||= D("h5", { class: "mcp-keys__tool" }, " Claude Code ", -1),
				D("pre", dd, W(p.value), 1),
				h[8] ||= D("h5", { class: "mcp-keys__tool" }, " Cursor (~/.cursor/mcp.json) ", -1),
				D("pre", fd, W(m.value), 1),
				h[9] ||= D("h5", { class: "mcp-keys__tool" }, " claude.ai ", -1),
				D("p", pd, W(H(y)("rechnungswerk", "claude.ai verbindet sich ohne Schlüssel über die Anmeldung mit deinem Nextcloud-Konto, wenn deine Administration das eingerichtet hat.")), 1)
			], 64)) : q("", !0),
			L(H(Nt), {
				open: u.value !== null,
				name: H(y)("rechnungswerk", "Schlüssel widerrufen?"),
				size: "normal",
				"onUpdate:open": h[6] ||= (e) => u.value = null
			}, {
				actions: j(() => [L(H(J), {
					disabled: r.value,
					onClick: h[5] ||= (e) => u.value = null
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}, 8, ["disabled"]), L(H(J), {
					variant: "error",
					disabled: r.value,
					onClick: v
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				default: j(() => [u.value === null ? q("", !0) : (Y(), V("p", md, W(H(y)("rechnungswerk", "Schlüssel „{name}“ widerrufen? Werkzeuge mit diesem Schlüssel verlieren sofort den Zugriff.", { name: u.value.name })), 1))]),
				_: 1
			}, 8, ["open", "name"])
		]));
	}
}), [["__scopeId", "data-v-6b78d99f"]]), 
// src/api/permissions.ts
gd = () => ml("/permission-info"), _d = () => ml("/permissions"), vd = (e) => _l("/permissions", e), yd = (e) => ml(`/principals/search?query=${encodeURIComponent(e)}`), 
// src/stores/permissionStore.ts
bd = lr("permissions", () => {
	let e = T(null), t = T(!1);
	return {
		info: e,
		loaded: t,
		fetch: async function() {
			try {
				e.value = await gd();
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
function xd() {
	return Sn("rechnungswerk", "sepaEnabled", !1) === !0;
}
function Sd() {
	return Sn("rechnungswerk", "sepaOpenBatches", !1) === !0;
}
function Cd() {
	return Sn("rechnungswerk", "recurringEnabled", !1) === !0;
}
function wd() {
	return Sn("rechnungswerk", "progressInvoicesEnabled", !1) === !0;
}
// src/App.vue?vue&type=script&setup=true&lang.ts
var Td = { class: "rw-no-access-keys" }, 
// src/App.vue
Ed = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "App",
	setup(e) {
		let t = bd(), n = A(() => t.info?.hasAccess ?? !1), r = xd(), i = A(() => t.info?.isAdmin ?? !1), a = T(null);
		function o(e) {
			e?.preventDefault(), a.value?.openArchive();
		}
		return yn(() => {
			t.fetch();
		}), (e, s) => {
			let c = we("router-view");
			return Y(), z(H(ua), { appName: "rechnungswerk" }, {
				default: j(() => [H(t).loaded ? n.value ? (Y(), V(P, { key: 2 }, [
					L(H(va), null, {
						footer: j(() => [
							L(H(po), {
								name: H(y)("rechnungswerk", "Protokoll"),
								to: { name: "audit" }
							}, {
								icon: j(() => [L(tc, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(po), {
								name: H(y)("rechnungswerk", "Neuerungen"),
								onClick: o
							}, {
								icon: j(() => [L(gs, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(po), {
								name: H(y)("rechnungswerk", "Einstellungen"),
								to: { name: "my-contact" }
							}, {
								icon: j(() => [L(js, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							i.value ? (Y(), z(H(po), {
								key: 0,
								name: H(y)("rechnungswerk", "Verwaltung"),
								to: { name: "settings" }
							}, {
								icon: j(() => [L(Is, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : q("", !0),
							L(iu)
						]),
						default: j(() => [
							L(H(po), {
								name: H(y)("rechnungswerk", "Rechnungen"),
								to: { name: "invoices" }
							}, {
								icon: j(() => [L(jo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(po), {
								name: H(y)("rechnungswerk", "Aufträge"),
								to: { name: "orders" }
							}, {
								icon: j(() => [L(gc, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							H(r) || H(Sd)() ? (Y(), z(H(po), {
								key: 0,
								name: H(y)("rechnungswerk", "Lastschriften"),
								to: { name: "sepa-batches" }
							}, {
								icon: j(() => [L(dc, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : q("", !0),
							L(H(po), {
								name: H(y)("rechnungswerk", "Serienrechnungen"),
								to: { name: "recurring" }
							}, {
								icon: j(() => [L(xc, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(po), {
								name: H(y)("rechnungswerk", "Angebote"),
								to: { name: "quotes" }
							}, {
								icon: j(() => [L(Io, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(po), {
								name: H(y)("rechnungswerk", "Kunden"),
								to: { name: "customers" }
							}, {
								icon: j(() => [L(ts, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(po), {
								name: H(y)("rechnungswerk", "Produkte"),
								to: { name: "products" }
							}, {
								icon: j(() => [L(os, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(po), {
								name: H(y)("rechnungswerk", "Textbausteine"),
								to: { name: "text-snippets" }
							}, {
								icon: j(() => [L(ds, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(po), {
								name: H(y)("rechnungswerk", "Auswertung"),
								to: { name: "reports" }
							}, {
								icon: j(() => [L(xs, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(H(po), {
								name: H(y)("rechnungswerk", "E-Rechnung prüfen"),
								to: { name: "einvoice-check" }
							}, {
								icon: j(() => [L(Es, { size: 20 })]),
								_: 1
							}, 8, ["name"])
						]),
						_: 1
					}),
					L(H(Eo), null, {
						default: j(() => [L(c)]),
						_: 1
					}),
					L(Rl, {
						ref_key: "whatsNew",
						ref: a
					}, null, 512)
				], 64)) : (Y(), z(H(Eo), { key: 1 }, {
					default: j(() => [L(H(be), {
						name: H(y)("rechnungswerk", "Kein Zugriff"),
						description: H(y)("rechnungswerk", "Du bist für RechnungsWerk nicht freigeschaltet. Wende dich an einen Administrator.")
					}, {
						icon: j(() => [L(oc, { size: 20 })]),
						action: j(() => [D("div", Td, [L(hd, { silent: "" })])]),
						_: 1
					}, 8, ["name", "description"])]),
					_: 1
				})) : (Y(), z(H(Eo), { key: 0 }, {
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
}), [["__scopeId", "data-v-fc5fee69"]]), 
// node_modules/vue-material-design-icons/InformationOutline.vue
Dd = {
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
}, Od = ["aria-hidden", "aria-label"], kd = [
	"fill",
	"width",
	"height"
], Ad = { key: 0 }, jd = /*#__PURE__*/ Z(Dd, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon information-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", Ad, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z" }, null, -1)], 8, kd))], 16, Od);
}]]), 
// src/components/InfoIcon.vue?vue&type=script&setup=true&lang.ts
Md = { class: "info-icon-wrapper" }, Nd = {
	class: "info-popup",
	tabindex: "0"
}, 
// src/components/InfoIcon.vue
Pd = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "InfoIcon",
	setup(e) {
		return (e, t) => (Y(), V("span", Md, [L(H(d), {
			popupRole: "tooltip",
			noFocusTrap: ""
		}, {
			trigger: j(() => [L(jd, {
				class: "info-icon",
				size: 14,
				tabindex: "0"
			})]),
			default: j(() => [D("div", Nd, [hn(e.$slots, "default", {}, void 0, !0)])]),
			_: 3
		})]));
	}
}), [["__scopeId", "data-v-6c57a620"]]), 
// src/components/ConfirmDialog.vue?vue&type=script&setup=true&lang.ts
Fd = { class: "confirm-dialog app-rechnungswerk" }, Id = { class: "confirm-dialog__message" }, 
// src/components/ConfirmDialog.vue
Ld = /*#__PURE__*/ Z(/*@__PURE__*/ U({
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
		return (t, n) => (Y(), z(H(Nt), {
			open: e.open,
			name: e.name,
			"onUpdate:open": r
		}, {
			actions: j(() => [L(H(J), {
				variant: "secondary",
				onClick: n[0] ||= (e) => t.$emit("close")
			}, {
				default: j(() => [B(W(e.cancelLabel || H(y)("rechnungswerk", "Abbrechen")), 1)]),
				_: 1
			}), L(H(J), {
				variant: e.destructive ? "error" : "primary",
				onClick: n[1] ||= (e) => t.$emit("confirm")
			}, {
				default: j(() => [B(W(e.confirmLabel || H(y)("rechnungswerk", "Bestätigen")), 1)]),
				_: 1
			}, 8, ["variant"])]),
			default: j(() => [D("div", Fd, [D("p", Id, W(e.message), 1), hn(t.$slots, "default", {}, void 0, !0)])]),
			_: 3
		}, 8, ["open", "name"]));
	}
}), [["__scopeId", "data-v-c1531801"]]);
function Rd(e, t, n) {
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
function zd(e) {
	return e == null || String(e).trim() === "" ? "1" : Rd(e, 3, 9);
}
function ef(e) {
	return e == null || String(e).trim() === "" ? "0" : Rd(e, 4, 9);
}
function tf(e) {
	if (e === null) return "";
	let [t, n] = e.split("."), r = t.startsWith("-") ? "-" : "";
	return r + (r ? t.slice(1) : t).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (n ? "," + n : "");
}
function nf(e) {
	if (e == null) return "";
	let t = String(e).trim();
	if (t === "") return "";
	if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(t)) return t;
	let n = t.startsWith("-");
	(n || t.startsWith("+")) && (t = t.slice(1));
	let [r, i = ""] = t.split("."), a = r.replace(/^0+/, "") || "0", o = i.replace(/0+$/, "");
	return tf((n && (a !== "0" || o !== "") ? "-" : "") + a + (o === "" ? "" : "." + o));
}
// src/utils/advance.ts
function rf(e) {
	let t = Rd(e, 2, 9);
	return t === null ? null : Math.round(Number(t) * 100);
}
function af(e) {
	let [t, n] = (e / 100).toFixed(2).split(".");
	return `${t.replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${n}`;
}
function of(e, t) {
	let n = Rd(e, 2, 3);
	return n === null ? "" : af(Math.round(t * Math.round(Number(n) * 100) / 1e4));
}
function sf(e, t) {
	let n = rf(e);
	return n === null || t <= 0 ? "" : nf((n / t * 100).toFixed(2));
}
// src/utils/money.ts
function cf(e) {
	return e == null ? "" : tf((e / 1e4).toFixed(4).replace(/(\.\d\d)(\d*?)0+$/, "$1$2"));
}
function lf(e) {
	let t = ef(e);
	return t === null ? 0 : Math.round(Number.parseFloat(t) * 1e4);
}
function uf(e) {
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
function df(e) {
	let t = e / 100;
	return `${Number.isInteger(t) ? t : t.toFixed(1).replace(".", ",")} %`;
}
function ff(e) {
	let t = e.trim().replace(",", ".");
	return t === "" || !/^\d{1,2}(\.\d)?$/.test(t) ? null : Math.round(Number(t) * 100);
}
// src/components/AdvancePaymentDialog.vue?vue&type=script&setup=true&lang.ts
var pf = { class: "rw-form-row rw-payment-fields" }, mf = {
	key: 0,
	class: "rw-field"
}, hf = { class: "rw-field" }, gf = {
	key: 0,
	class: "rw-hint"
}, 
// src/components/AdvancePaymentDialog.vue
_f = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "AdvancePaymentDialog",
	props: {
		invoice: {},
		today: {},
		error: {}
	},
	emits: ["close", "confirm"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = A(() => n.invoice?.billingKind === "partial"), a = T(""), o = T(""), s = T("");
		C([a, o], () => {
			s.value = "";
		}), C(() => n.invoice, (e) => {
			e && (a.value = af(e.receivedCents ?? e.totalCents), o.value = n.today, s.value = "");
		}, { immediate: !0 });
		function c() {
			let e = rf(a.value);
			i.value && (e === null || e < 1 || e > (n.invoice?.totalCents ?? 0)) ? s.value = y("rechnungswerk", "Der Betrag muss über 0 € liegen und darf nicht höher sein als die Rechnung.") : o.value === "" ? s.value = y("rechnungswerk", "Bitte das Datum des Zahlungseingangs angeben.") : (s.value = "", r("confirm", i.value ? {
				date: o.value,
				received: a.value
			} : { date: o.value }));
		}
		return (t, n) => (Y(), z(Ld, {
			open: e.invoice !== null,
			name: H(y)("rechnungswerk", "Zahlung erfassen"),
			message: H(y)("rechnungswerk", "Zahlung zu Rechnung {number}", { number: e.invoice?.number ?? "" }),
			confirmLabel: H(y)("rechnungswerk", "Speichern"),
			onClose: n[2] ||= (e) => r("close"),
			onConfirm: c
		}, {
			default: j(() => [
				D("div", pf, [i.value ? (Y(), V("label", mf, [D("span", null, W(H(y)("rechnungswerk", "Erhaltener Betrag in Euro")), 1), X(D("input", {
					"onUpdate:modelValue": n[0] ||= (e) => a.value = e,
					class: "rw-input num",
					type: "text",
					inputmode: "decimal",
					"data-test": "payment-received"
				}, null, 512), [[E, a.value]])])) : q("", !0), D("label", hf, [D("span", null, W(H(y)("rechnungswerk", "Eingegangen am")), 1), X(D("input", {
					"onUpdate:modelValue": n[1] ||= (e) => o.value = e,
					class: "rw-input",
					type: "date",
					"data-test": "payment-date"
				}, null, 512), [[E, o.value]])])]),
				i.value ? (Y(), V("p", gf, W(H(y)("rechnungswerk", "Berechnet: {amount}. Kam weniger an, wird in der Schlussrechnung nur dieser Betrag abgezogen.", { amount: H($)(e.invoice?.totalCents) })), 1)) : q("", !0),
				s.value || e.error ? (Y(), z(H(Q), {
					key: 1,
					type: "error",
					text: s.value || e.error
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
}), [["__scopeId", "data-v-435a4889"]]), 
// src/components/DebitStatusChip.vue
vf = /*#__PURE__*/ Z(/*@__PURE__*/ U({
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
}), [["__scopeId", "data-v-e26971ad"]]), 
// node_modules/vue-material-design-icons/Plus.vue
yf = {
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
}, bf = ["aria-hidden", "aria-label"], xf = [
	"fill",
	"width",
	"height"
], Sf = { key: 0 }, Cf = /*#__PURE__*/ Z(yf, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon plus-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", Sf, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" }, null, -1)], 8, xf))], 16, bf);
}]]), 
// node_modules/vue-material-design-icons/Download.vue
wf = {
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
}, Tf = ["aria-hidden", "aria-label"], Ef = [
	"fill",
	"width",
	"height"
], Df = { key: 0 }, Of = /*#__PURE__*/ Z(wf, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon download-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", Df, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z" }, null, -1)], 8, Ef))], 16, Tf);
}]]), 
// node_modules/vue-material-design-icons/ContentCopy.vue
kf = {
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
}, Af = ["aria-hidden", "aria-label"], jf = [
	"fill",
	"width",
	"height"
], Mf = { key: 0 }, Nf = /*#__PURE__*/ Z(kf, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon content-copy-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", Mf, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z" }, null, -1)], 8, jf))], 16, Af);
}]]), 
// node_modules/vue-material-design-icons/PencilOutline.vue
Pf = {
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
}, Ff = ["aria-hidden", "aria-label"], If = [
	"fill",
	"width",
	"height"
], Lf = { key: 0 }, Rf = /*#__PURE__*/ Z(Pf, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon pencil-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", Lf, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z" }, null, -1)], 8, If))], 16, Ff);
}]]), 
// node_modules/vue-material-design-icons/CloseCircle.vue
zf = {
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
}, ep = ["aria-hidden", "aria-label"], tp = [
	"fill",
	"width",
	"height"
], np = { key: 0 }, rp = /*#__PURE__*/ Z(zf, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon close-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", np, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z" }, null, -1)], 8, tp))], 16, ep);
}]]), 
// node_modules/vue-material-design-icons/CheckCircle.vue
ip = {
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
}, ap = ["aria-hidden", "aria-label"], op = [
	"fill",
	"width",
	"height"
], sp = { key: 0 }, cp = /*#__PURE__*/ Z(ip, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon check-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", sp, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" }, null, -1)], 8, op))], 16, ap);
}]]), 
// node_modules/vue-material-design-icons/ClockOutline.vue
lp = {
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
}, up = ["aria-hidden", "aria-label"], dp = [
	"fill",
	"width",
	"height"
], fp = { key: 0 }, pp = /*#__PURE__*/ Z(lp, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon clock-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", fp, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z" }, null, -1)], 8, dp))], 16, up);
}]]), 
// node_modules/vue-material-design-icons/HelpCircleOutline.vue
mp = {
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
}, hp = ["aria-hidden", "aria-label"], gp = [
	"fill",
	"width",
	"height"
], _p = { key: 0 }, vp = /*#__PURE__*/ Z(mp, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon help-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", _p, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z" }, null, -1)], 8, gp))], 16, hp);
}]]), 
// node_modules/vue-material-design-icons/AlertCircleOutline.vue
yp = {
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
}, bp = ["aria-hidden", "aria-label"], xp = [
	"fill",
	"width",
	"height"
], Sp = { key: 0 }, Cp = /*#__PURE__*/ Z(yp, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon alert-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", Sp, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z" }, null, -1)], 8, xp))], 16, bp);
}]]), 
// node_modules/vue-material-design-icons/CheckboxBlankOutline.vue
wp = {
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
}, Tp = ["aria-hidden", "aria-label"], Ep = [
	"fill",
	"width",
	"height"
], Dp = { key: 0 }, Op = /*#__PURE__*/ Z(wp, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon checkbox-blank-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", Dp, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,5V19H5V5H19Z" }, null, -1)], 8, Ep))], 16, Tp);
}]]), 
// node_modules/vue-material-design-icons/CheckboxMarked.vue
kp = {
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
}, Ap = ["aria-hidden", "aria-label"], jp = [
	"fill",
	"width",
	"height"
], Mp = { key: 0 }, Np = /*#__PURE__*/ Z(kp, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon checkbox-marked-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", Mp, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M10,17L5,12L6.41,10.58L10,14.17L17.59,6.58L19,8M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, jp))], 16, Ap);
}]]), 
// node_modules/vue-material-design-icons/Check.vue
Pp = {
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
}, Fp = ["aria-hidden", "aria-label"], Ip = [
	"fill",
	"width",
	"height"
], Lp = { key: 0 }, Rp = /*#__PURE__*/ Z(Pp, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon check-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", Lp, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" }, null, -1)], 8, Ip))], 16, Fp);
}]]), 
// node_modules/vue-material-design-icons/Close.vue
zp = {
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
}, em = ["aria-hidden", "aria-label"], tm = [
	"fill",
	"width",
	"height"
], nm = { key: 0 }, rm = /*#__PURE__*/ Z(zp, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon close-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", nm, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" }, null, -1)], 8, tm))], 16, em);
}]]), 
// src/api/invoices.ts
im = () => ml("/invoices"), am = (e) => hl(`/invoices/${e}/cancel`, {}), om = (e, t, n) => hl(`/invoices/${e}/pay`, {
	...t ? { date: t } : {},
	...n ? { received: n } : {}
}), sm = (e) => hl(`/invoices/${e}/unpay`, {}), cm = (e) => {
	let t = document.createElement("a");
	t.href = ((e) => fl(`/invoices/${e}/pdf`))(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, lm = (e, t) => hl(`/invoices/${e}/send`, t), um = (e) => hl(`/invoices/${e}/datev`, {}), 
// src/stores/invoiceStore.ts
dm = lr("invoice", () => {
	let e = T([]), t = T(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await im();
		} finally {
			t.value = !1;
		}
	}
	return {
		invoices: e,
		loading: t,
		fetchAll: n,
		get: (e) => ((e) => ml(`/invoices/${e}`))(e),
		create: async function(e) {
			let t = await ((e) => hl("/invoices", { data: e }))(e);
			return await n(), t;
		},
		update: async function(e, t) {
			let r = await gl(`/invoices/${e}`, { data: t });
			return await n(), r;
		},
		remove: async function(t) {
			await ((e) => vl(`/invoices/${e}`))(t), e.value = e.value.filter((e) => e.id !== t);
		},
		commit: async function(e) {
			let t = await ((e) => hl(`/invoices/${e}/commit`, {}))(e);
			return await n(), t;
		},
		cancel: async function(e) {
			let t = await am(e);
			return await n(), t;
		},
		duplicate: async function(e) {
			let t = await ((e) => hl(`/invoices/${e}/duplicate`, {}))(e);
			return await n(), t;
		},
		markPaid: async function(e, t, r) {
			let i = await om(e, t, r);
			return await n(), i;
		},
		markUnpaid: async function(e) {
			let t = await sm(e);
			return await n(), t;
		}
	};
}), 
// src/types/api.ts
fm = [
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
], pm = {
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
}, mm = [
	1900,
	700,
	0
], hm = "Gem. § 19 UStG enthält der Rechnungsbetrag keine Umsatzsteuer.", gm = {
	invoice: "Rechnung",
	quote: "Angebot"
}, _m = {
	opening: "Anrede & Einleitung",
	closing: "Schlusstext"
}, vm = {
	draft: "Entwurf",
	committed: "Festgeschrieben",
	cancelled: "Storniert"
}, ym = {
	invoice: "Rechnung",
	cancellation: "Storno",
	quote: "Angebot",
	recurring_template: "Serienvorlage",
	order: "Auftrag"
}, bm = {
	draft: "Entwurf",
	open: "Offen",
	expired: "Abgelaufen",
	accepted: "Angenommen",
	rejected: "Abgelehnt",
	converted: "Übernommen",
	superseded: "Revidiert"
}, xm = [
	"customerNumber",
	"contactPerson",
	"orderNumber",
	"referenceNumber",
	"buyerReference",
	"contractNumber",
	"projectReference",
	"supplierNumber"
], 
// src/api/settings.ts
Sm = (e) => hl("/smtp/test", e), Cm = () => ml("/settings"), wm = (e) => _l("/settings", { data: e }), Tm = (e) => _l("/settings/logo", { path: e }), Em = () => vl("/settings/logo"), Dm = (e) => _l("/settings/archive-folder", { path: e }), Om = () => vl("/settings/archive-folder"), 
// src/stores/settingsStore.ts
km = lr("settings", () => {
	let e = T(null), t = T(!1), n = T(!1), r = A(() => {
		let t = e.value?.taxRates;
		return Array.isArray(t) && t.length > 0 ? t : mm.map((e) => ({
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
				e.value = await Cm();
			} finally {
				t.value = !1;
			}
		},
		save: async function(t) {
			n.value = !0;
			try {
				return e.value = await wm(t), e.value;
			} finally {
				n.value = !1;
			}
		}
	};
}), 
// src/views/InvoicesView.vue?vue&type=script&setup=true&lang.ts
Am = { class: "rw-view" }, jm = { class: "rw-view__head" }, Mm = { key: 2 }, Nm = { class: "rw-filterbar" }, Pm = ["onClick"], Fm = { class: "rw-chip__n" }, Im = {
	key: 0,
	class: "rw-chip rw-chip--sum"
}, Lm = { class: "rw-table-wrap" }, Rm = { class: "rw-table" }, zm = { class: "rw-th-info" }, eh = { class: "rw-info-popup" }, th = { class: "rw-info-popup__hint" }, nh = { class: "rw-info-popup__group" }, rh = { class: "rw-legend__label" }, ih = { class: "rw-legend__item" }, ah = { class: "rw-legend__item" }, oh = { class: "rw-legend__item" }, sh = {
	key: 0,
	class: "rw-info-popup__group"
}, ch = { class: "rw-legend__label" }, lh = { class: "rw-legend__item" }, uh = { class: "rw-legend__item" }, dh = { class: "rw-legend__item" }, fh = { class: "rw-legend__item" }, ph = { class: "rw-legend__item" }, mh = { class: "num" }, hh = { class: "rw-col-paid" }, gh = ["onClick"], _h = { class: "rw-status-cell" }, vh = { class: "rw-nowrap" }, yh = {
	key: 0,
	class: "rw-pill"
}, bh = {
	key: 1,
	class: "rw-pill"
}, xh = { class: "num" }, Sh = ["aria-label", "onKeyup"], Ch = ["title", "onClick"], wh = { class: "rw-col-paid" }, Th = [
	"aria-label",
	"title",
	"onClick"
], Eh = { class: "rw-col-actions" }, Dh = { class: "rw-actions" }, Oh = 864e5, kh = /*@__PURE__*/ U({
	__name: "InvoicesView",
	setup(e) {
		let t = Oi(), n = dm(), r = km(), i = T(""), a = A(() => !!r.settings?.imapHost), o = A(() => n.invoices.some((e) => !!e.datevStatus)), s = A(() => a.value || o.value), c = [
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
		], u = T("all"), d = (e) => e.paymentStatus === "unpaid" || e.paymentStatus === "overdue", p = A(() => {
			let e = {
				all: n.invoices.length,
				open: 0,
				overdue: 0,
				paid: 0
			};
			for (let t of n.invoices) d(t) && e.open++, t.paymentStatus === "overdue" && e.overdue++, t.paymentStatus === "paid" && e.paid++;
			return e;
		}), m = A(() => n.invoices.reduce((e, t) => e + (d(t) ? t.totalCents : 0), 0)), g = A(() => {
			switch (u.value) {
				case "open": return n.invoices.filter(d);
				case "overdue": return n.invoices.filter((e) => e.paymentStatus === "overdue");
				case "paid": return n.invoices.filter((e) => e.paymentStatus === "paid");
				default: return n.invoices;
			}
		});
		function _(e) {
			return e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e);
		}
		function v(e) {
			return e ? _(e).toLocaleDateString(void 0, {
				day: "numeric",
				month: "numeric"
			}) : "";
		}
		function ee(e) {
			if (e.paymentStatus === "paid") return e.receivedCents !== null && e.paidAt ? y("rechnungswerk", "{amount} erhalten am {date}", {
				amount: $(e.receivedCents),
				date: v(e.paidAt)
			}) : e.paidAt ? y("rechnungswerk", "bezahlt am {date}", { date: v(e.paidAt) }) : y("rechnungswerk", "bezahlt");
			if (!e.dueDate) return "";
			let t = function(e) {
				let t = _(e);
				t.setHours(0, 0, 0, 0);
				let n = /* @__PURE__ */ new Date();
				return n.setHours(0, 0, 0, 0), Math.round((t.getTime() - n.getTime()) / Oh);
			}(e.dueDate);
			if (e.paymentStatus === "overdue") {
				let e = -t;
				return e === 1 ? y("rechnungswerk", "1 Tag überfällig") : y("rechnungswerk", "{days} Tage überfällig", { days: String(e) });
			}
			return e.paymentStatus === "unpaid" ? t <= 0 ? y("rechnungswerk", "fällig heute") : t === 1 ? y("rechnungswerk", "fällig morgen ({date})", { date: v(e.dueDate) }) : y("rechnungswerk", "fällig in {days} Tagen ({date})", {
				days: String(t),
				date: v(e.dueDate)
			}) : "";
		}
		let b = T(null), x = T(""), te = T(null);
		async function ne(e) {
			if (b.value) try {
				await n.markPaid(b.value.id, e.date, e.received), b.value = null;
			} catch (e) {
				x.value = e.message ?? y("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden");
			}
		}
		async function re() {
			let e = te.value;
			te.value = null, e && await C(e);
		}
		async function S(e) {
			e.billingKind === "partial" ? e.paymentStatus === "paid" ? te.value = e : (x.value = "", b.value = e) : await C(e);
		}
		async function C(e) {
			i.value = "";
			try {
				e.paymentStatus === "paid" ? await n.markUnpaid(e.id) : await n.markPaid(e.id);
			} catch (e) {
				i.value = e.message ?? y("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden");
			}
		}
		let w = T(null), ae = T("");
		function oe() {
			w.value = null;
		}
		async function se(e) {
			if (!ae.value) oe();
			else {
				i.value = "";
				try {
					await n.markPaid(e.id, ae.value), w.value = null;
				} catch (e) {
					i.value = e.message ?? y("rechnungswerk", "Zahldatum konnte nicht geändert werden");
				}
			}
		}
		let ce = {
			draft: Rf,
			committed: oc,
			cancelled: rp
		}, le = {
			pending: pp,
			confirmed: cp,
			unknown: vp,
			failed: rp,
			send_failed: Cp,
			sending: vp
		}, ue = (e) => e ? le[e] ?? null : null, O = {
			pending: y("rechnungswerk", "An DATEV gesendet – Bestätigung ausstehend"),
			confirmed: y("rechnungswerk", "Von DATEV bestätigt (Beleg angenommen)"),
			unknown: y("rechnungswerk", "DATEV-Antwort prüfen"),
			failed: y("rechnungswerk", "Von DATEV abgelehnt"),
			send_failed: y("rechnungswerk", "Nicht an DATEV gesendet, im Editor nachsenden"),
			sending: y("rechnungswerk", "DATEV-Versand unklar, nach 20 Minuten im Editor erneut senden")
		}, de = (e) => y("rechnungswerk", ym[e] ?? e);
		yn(() => {
			n.fetchAll().catch((e) => {
				i.value = e.message ?? y("rechnungswerk", "Laden fehlgeschlagen");
			}), r.fetch().catch(() => {});
		});
		function fe() {
			t.push({ name: "invoice-new" });
		}
		async function pe(e) {
			i.value = "";
			try {
				let r = await n.duplicate(e);
				r.warnings?.includes("DIRECT_DEBIT_RESET_TO_TRANSFER") && mt(y("rechnungswerk", "Die Kopie wird per Überweisung bezahlt: Das Mandat der Vorlage ist nicht mehr verwendbar.")), t.push({
					name: "invoice-detail",
					params: { id: String(r.id) }
				});
			} catch (e) {
				i.value = e.message ?? y("rechnungswerk", "Duplizieren fehlgeschlagen");
			}
		}
		return (e, a) => {
			let o = h("tooltip");
			return Y(), V("div", Am, [
				D("div", jm, [D("h2", null, W(H(y)("rechnungswerk", "Rechnungen")), 1), L(H(J), {
					variant: "primary",
					onClick: fe
				}, {
					icon: j(() => [L(Cf, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Neue Rechnung")), 1)]),
					_: 1
				})]),
				i.value ? (Y(), z(H(Q), {
					key: 0,
					type: "error",
					text: i.value
				}, null, 8, ["text"])) : q("", !0),
				!H(n).loading && H(n).invoices.length === 0 ? (Y(), z(H(be), {
					key: 1,
					name: H(y)("rechnungswerk", "Noch keine Rechnungen"),
					description: H(y)("rechnungswerk", "Lege deine erste Rechnung an.")
				}, {
					icon: j(() => [L(jo, { size: 20 })]),
					_: 1
				}, 8, ["name", "description"])) : H(n).invoices.length > 0 ? (Y(), V("div", Mm, [D("div", Nm, [(Y(), V(P, null, l(c, (e) => D("button", {
					key: e.key,
					class: K(["rw-chip", {
						"rw-chip--active": u.value === e.key,
						"rw-chip--overdue": e.key === "overdue"
					}]),
					onClick: (t) => u.value = e.key
				}, [B(W(H(y)("rechnungswerk", e.label)) + " ", 1), D("span", Fm, W(p.value[e.key]), 1)], 10, Pm)), 64)), m.value > 0 ? (Y(), V("span", Im, [B(W(H(y)("rechnungswerk", "Offen gesamt:")) + " ", 1), D("strong", null, W(H($)(m.value)), 1)])) : q("", !0)]), D("div", Lm, [D("table", Rm, [D("thead", null, [D("tr", null, [
					D("th", null, [D("span", zm, [B(W(H(y)("rechnungswerk", "Status")) + " ", 1), L(Pd, null, {
						default: j(() => [D("div", eh, [
							D("p", th, W(H(y)("rechnungswerk", "Pro Zeile: links der Rechnungsstatus, rechts (falls vorhanden) der DATEV-Status.")), 1),
							D("div", nh, [
								D("span", rh, W(H(y)("rechnungswerk", "Rechnung")), 1),
								D("span", ih, [L(oc, {
									size: 16,
									class: "rw-sicon rw-sicon--committed"
								}), B(" " + W(H(y)("rechnungswerk", "Festgeschrieben")), 1)]),
								D("span", ah, [L(Rf, {
									size: 16,
									class: "rw-sicon rw-sicon--draft"
								}), B(" " + W(H(y)("rechnungswerk", "Entwurf")), 1)]),
								D("span", oh, [L(rp, {
									size: 16,
									class: "rw-sicon rw-sicon--cancelled"
								}), B(" " + W(H(y)("rechnungswerk", "Storniert")), 1)])
							]),
							s.value ? (Y(), V("div", sh, [
								D("span", ch, W(H(y)("rechnungswerk", "DATEV-Übergabe")), 1),
								D("span", lh, [L(cp, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-confirmed"
								}), B(" " + W(H(y)("rechnungswerk", "bestätigt")), 1)]),
								D("span", uh, [L(pp, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-pending"
								}), B(" " + W(H(y)("rechnungswerk", "gesendet")), 1)]),
								D("span", dh, [L(vp, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-unknown"
								}), B(" " + W(H(y)("rechnungswerk", "Antwort prüfen")), 1)]),
								D("span", fh, [L(Cp, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-send_failed"
								}), B(" " + W(H(y)("rechnungswerk", "nicht gesendet")), 1)]),
								D("span", ph, [L(vp, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-sending"
								}), B(" " + W(H(y)("rechnungswerk", "Versand unklar")), 1)])
							])) : q("", !0)
						])]),
						_: 1
					})])]),
					D("th", null, W(H(y)("rechnungswerk", "Nummer")), 1),
					D("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
					D("th", null, W(H(y)("rechnungswerk", "Datum")), 1),
					D("th", mh, W(H(y)("rechnungswerk", "Brutto")), 1),
					D("th", hh, W(H(y)("rechnungswerk", "Bezahlt")), 1),
					a[4] ||= D("th", { class: "rw-col-actions" }, null, -1)
				])]), D("tbody", null, [(Y(!0), V(P, null, l(g.value, (e) => {
					var n;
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
						D("td", null, [D("span", _h, [(Y(), z(f(((e) => ce[e] ?? jo)(e.status)), {
							size: 20,
							class: K(["rw-sicon", `rw-sicon--${e.status}`]),
							title: ((e) => y("rechnungswerk", vm[e] ?? e))(e.status)
						}, null, 8, ["class", "title"])), s.value && e.datevStatus && ue(e.datevStatus) ? (Y(), z(f(ue(e.datevStatus)), {
							key: 0,
							size: 18,
							class: K(["rw-sicon", `rw-sicon--datev-${e.datevStatus}`]),
							title: ((e) => O[e] ?? "")(e.datevStatus)
						}, null, 8, ["class", "title"])) : q("", !0)])]),
						D("td", vh, [
							B(W(e.number ?? H(y)("rechnungswerk", "(Entwurf)")) + " ", 1),
							e.invoiceType === "invoice" ? q("", !0) : X((Y(), V("span", yh, [B(W(de(e.invoiceType)), 1)])), [[o, e.relatedNumber ? y("rechnungswerk", "{type} zu Rechnung {number}", {
								type: de(e.invoiceType),
								number: e.relatedNumber
							}) : de(e.invoiceType)]]),
							e.billingKind ? X((Y(), V("span", bh, [B(W(e.billingKind === "final" ? H(y)("rechnungswerk", "Schlussrechnung") : H(y)("rechnungswerk", "Abschlag")), 1)])), [[o, e.orderTitle ?? ""]]) : q("", !0),
							L(vf, {
								status: e.directDebit?.status,
								paid: e.paidAt !== null,
								cancelled: e.status === "cancelled"
							}, null, 8, [
								"status",
								"paid",
								"cancelled"
							])
						]),
						D("td", null, W(e.recipientName ?? "—"), 1),
						D("td", null, W((n = e.issueDate ?? e.createdAt) ? new Date(n).toLocaleDateString() : "—"), 1),
						D("td", xh, [D("span", { class: K(e.paymentStatus === "overdue" ? "rw-amt-overdue" : e.paymentStatus === "paid" ? "rw-amt-paid" : "") }, W(H($)(e.totalCents)), 3), w.value === e.id ? (Y(), V("div", {
							key: 0,
							class: "rw-paid-edit",
							onClick: a[1] ||= F(() => {}, ["stop"])
						}, [
							X(D("input", {
								"onUpdate:modelValue": a[0] ||= (e) => ae.value = e,
								type: "date",
								class: "rw-input rw-paid-input",
								"aria-label": H(y)("rechnungswerk", "Zahldatum"),
								onKeyup: [ie((t) => se(e), ["enter"]), ie(oe, ["esc"])]
							}, null, 40, Sh), [[E, ae.value]]),
							L(H(J), {
								variant: "primary",
								"aria-label": H(y)("rechnungswerk", "Zahldatum speichern"),
								title: H(y)("rechnungswerk", "Zahldatum speichern"),
								onClick: F((t) => se(e), ["stop"])
							}, {
								icon: j(() => [L(Rp, { size: 18 })]),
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
								onClick: F(oe, ["stop"])
							}, {
								icon: j(() => [L(rm, { size: 18 })]),
								_: 1
							}, 8, ["aria-label", "title"])
						])) : e.paymentStatus === "paid" ? (Y(), V("button", {
							key: 1,
							type: "button",
							class: "rw-subline rw-subline--editable",
							title: H(y)("rechnungswerk", "Zahldatum ändern"),
							onClick: F((t) => function(e) {
								i.value = "", ae.value = function(e) {
									let t = e ? _(e) : /* @__PURE__ */ new Date(), n = String(t.getMonth() + 1).padStart(2, "0"), r = String(t.getDate()).padStart(2, "0");
									return `${t.getFullYear()}-${n}-${r}`;
								}(e.paidAt), w.value = e.id;
							}(e), ["stop"])
						}, W(ee(e)), 9, Ch)) : ee(e) ? (Y(), V("div", {
							key: 2,
							class: K(["rw-subline", { "rw-subline--overdue": e.paymentStatus === "overdue" }])
						}, W(ee(e)), 3)) : q("", !0)]),
						D("td", wh, [e.paymentStatus ? (Y(), V("button", {
							key: 0,
							class: K(["rw-paybox", e.paymentStatus === "paid" ? "rw-paybox--paid" : "rw-paybox--open"]),
							"aria-label": e.paymentStatus === "paid" ? y("rechnungswerk", "Als unbezahlt markieren") : y("rechnungswerk", "Als bezahlt markieren"),
							title: e.paymentStatus === "paid" ? e.paidAt ? y("rechnungswerk", "Bezahlt am {date} – klicken, um die Zahlung zurückzunehmen", { date: v(e.paidAt) }) : y("rechnungswerk", "Bezahlt – klicken, um die Zahlung zurückzunehmen") : y("rechnungswerk", "Als bezahlt markieren"),
							onClick: F((t) => S(e), ["stop"])
						}, [(Y(), z(f(e.paymentStatus === "paid" ? Np : Op), { size: 22 }))], 10, Th)) : q("", !0)]),
						D("td", Eh, [D("div", Dh, [e.invoiceType === "cancellation" ? q("", !0) : (Y(), z(H(J), {
							key: 0,
							variant: "tertiary",
							"aria-label": H(y)("rechnungswerk", "Duplizieren"),
							title: H(y)("rechnungswerk", "Als Vorlage für neue Rechnung duplizieren"),
							onClick: F((t) => pe(e.id), ["stop"])
						}, {
							icon: j(() => [L(Nf, { size: 20 })]),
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
								cm(e);
							}(e.id), ["stop"])
						}, {
							icon: j(() => [L(Of, { size: 20 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						]))])])
					], 10, gh);
				}), 128))])])])])) : q("", !0),
				L(_f, {
					invoice: b.value,
					today: H(r).settings?.today ?? "",
					error: x.value,
					onClose: a[2] ||= (e) => b.value = null,
					onConfirm: ne
				}, null, 8, [
					"invoice",
					"today",
					"error"
				]),
				L(Ld, {
					open: te.value !== null,
					name: H(y)("rechnungswerk", "Zahlung zurücknehmen"),
					message: H(y)("rechnungswerk", "Die Rechnung gilt danach wieder als offen, der erfasste Betrag wird entfernt."),
					confirmLabel: H(y)("rechnungswerk", "Zurücknehmen"),
					onClose: a[3] ||= (e) => te.value = null,
					onConfirm: re
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				])
			]);
		};
	}
}), 
// node_modules/vue-material-design-icons/Delete.vue
Ah = {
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
}, jh = ["aria-hidden", "aria-label"], Mh = [
	"fill",
	"width",
	"height"
], Nh = { key: 0 }, Ph = /*#__PURE__*/ Z(Ah, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon delete-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", Nh, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" }, null, -1)], 8, Mh))], 16, jh);
}]]), 
// node_modules/vue-material-design-icons/Send.vue
Fh = {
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
}, Ih = ["aria-hidden", "aria-label"], Lh = [
	"fill",
	"width",
	"height"
], Rh = { key: 0 }, zh = /*#__PURE__*/ Z(Fh, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon send-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", Rh, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M2,21L23,12L2,3V10L17,12L2,14V21Z" }, null, -1)], 8, Lh))], 16, Ih);
}]]), 
// node_modules/vue-material-design-icons/Upload.vue
eg = {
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
}, tg = ["aria-hidden", "aria-label"], ng = [
	"fill",
	"width",
	"height"
], rg = { key: 0 }, ig = /*#__PURE__*/ Z(eg, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon upload-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", rg, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M9,16V10H5L12,3L19,10H15V16H9M5,20V18H19V20H5Z" }, null, -1)], 8, ng))], 16, tg);
}]]), 
// node_modules/vue-material-design-icons/EyeOutline.vue
ag = {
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
}, og = ["aria-hidden", "aria-label"], sg = [
	"fill",
	"width",
	"height"
], cg = { key: 0 }, lg = /*#__PURE__*/ Z(ag, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon eye-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", cg, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z" }, null, -1)], 8, sg))], 16, og);
}]]), 
// node_modules/vue-material-design-icons/FileMoveOutline.vue
ug = {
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
}, dg = ["aria-hidden", "aria-label"], fg = [
	"fill",
	"width",
	"height"
], pg = { key: 0 }, mg = /*#__PURE__*/ Z(ug, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-move-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", pg, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 20.41 4.12 20.8 4.34 21.12C4.41 21.23 4.5 21.33 4.59 21.41C4.95 21.78 5.45 22 6 22H13.53C13 21.42 12.61 20.75 12.35 20H6V4H13V9H18V12C18.7 12 19.37 12.12 20 12.34V8L14 2M18 23L23 18.5L20 15.8L18 14V17H14V20H18V23Z" }, null, -1)], 8, fg))], 16, dg);
}]]), 
// node_modules/vue-material-design-icons/FileEditOutline.vue
hg = {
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
}, gg = ["aria-hidden", "aria-label"], _g = [
	"fill",
	"width",
	"height"
], vg = { key: 0 }, yg = /*#__PURE__*/ Z(hg, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-edit-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", vg, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M10 20H6V4H13V9H18V12.1L20 10.1V8L14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H10V20M20.2 13C20.3 13 20.5 13.1 20.6 13.2L21.9 14.5C22.1 14.7 22.1 15.1 21.9 15.3L20.9 16.3L18.8 14.2L19.8 13.2C19.9 13.1 20 13 20.2 13M20.2 16.9L14.1 23H12V20.9L18.1 14.8L20.2 16.9Z" }, null, -1)], 8, _g))], 16, gg);
}]]), 
// src/api/contacts.ts
bg = (e) => ml(`/contacts/search?q=${encodeURIComponent(e)}`), xg = () => ml("/me"), 
// src/components/ContactPicker.vue?vue&type=script&setup=true&lang.ts
Sg = { class: "contact-picker" }, Cg = ["value", "placeholder"], wg = {
	key: 0,
	class: "contact-picker__list"
}, Tg = ["onMousedown"], Eg = {
	key: 0,
	class: "muted"
}, 
// src/components/ContactPicker.vue
Dg = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "ContactPicker",
	props: { modelValue: {} },
	emits: ["update:modelValue", "select"],
	setup(e, { emit: t }) {
		let n = t, r = T([]), i = T(!1), a = null;
		function o() {
			setTimeout(() => {
				i.value = !1;
			}, 150);
		}
		return et(() => {
			a && clearTimeout(a);
		}), (t, s) => (Y(), V("div", Sg, [D("input", {
			value: e.modelValue,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: H(y)("rechnungswerk", "Name eingeben oder Kontakt wählen\xA0…"),
			onInput: s[0] ||= (e) => function(e) {
				n("update:modelValue", e), a && clearTimeout(a), e.trim().length < 2 ? (r.value = [], i.value = !1) : a = setTimeout(async () => {
					try {
						r.value = await bg(e.trim()), i.value = r.value.length > 0;
					} catch {
						r.value = [], i.value = !1;
					}
				}, 300);
			}(e.target.value),
			onFocus: s[1] ||= (e) => i.value = r.value.length > 0,
			onBlur: o
		}, null, 40, Cg), i.value && r.value.length > 0 ? (Y(), V("ul", wg, [(Y(!0), V(P, null, l(r.value, (e, t) => (Y(), V("li", {
			key: t,
			class: "contact-picker__item",
			onMousedown: F((t) => function(e) {
				n("update:modelValue", e.name), n("select", e), i.value = !1, r.value = [];
			}(e), ["prevent"])
		}, [D("strong", null, W(e.name), 1), e.email ? (Y(), V("span", Eg, W(e.email), 1)) : q("", !0)], 40, Tg))), 128))])) : q("", !0)]));
	}
}), [["__scopeId", "data-v-23f7f625"]]), 
// src/api/countries.ts
Og = null, kg = () => (Og === null && (Og = ml("/countries").catch((e) => {
	throw Og = null, e;
})), Og), 
// src/components/CountrySelect.vue?vue&type=script&setup=true&lang.ts
Ag = ["disabled", "title"], jg = ["value"], Mg = ["value"], 
// src/components/CountrySelect.vue
Ng = /*@__PURE__*/ U({
	__name: "CountrySelect",
	props: /*@__PURE__*/ ft({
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
		return yn(async () => {
			try {
				n.value = await kg();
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
		}, W(i.value), 9, jg)), (Y(!0), V(P, null, l(n.value, (e) => (Y(), V("option", {
			key: e.code,
			value: e.code
		}, W(e.label) + " (" + W(e.code) + ")", 9, Mg))), 128))], 10, Ag)), [[x, t.value]]);
	}
}), 
// src/api/customers.ts
Pg = () => ml("/customers"), Fg = (e) => vl(`/customers/${e}`), 
// src/stores/customerStore.ts
Ig = lr("customer", () => {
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
				e.value = await Pg();
			} finally {
				t.value = !1;
			}
		},
		create: async function(t) {
			let r = await ((e) => hl("/customers", { data: e }))(t);
			return e.value.push(r), n(), r;
		},
		update: async function(t, r) {
			let i = await gl(`/customers/${t}`, { data: r }), a = e.value.findIndex((e) => e.id === t);
			return a >= 0 && (e.value[a] = i), n(), i;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await Fg(t);
			} catch (t) {
				throw r && n >= 0 && e.value.splice(n, 0, r), t;
			}
		}
	};
}), 
// src/components/CustomerPicker.vue?vue&type=script&setup=true&lang.ts
Lg = { class: "customer-picker" }, Rg = ["value", "placeholder"], zg = {
	key: 0,
	class: "customer-picker__list"
}, e_ = ["onMousedown"], t_ = { class: "muted" }, 
// src/components/CustomerPicker.vue
n_ = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "CustomerPicker",
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = t, r = Ig(), i = T(""), a = T([]), o = T(!1);
		yn(() => {
			r.customers.length === 0 && r.fetchAll().catch((e) => console.error("[rechnungswerk] customer picker:", e));
		});
		function s() {
			setTimeout(() => {
				o.value = !1;
			}, 150);
		}
		return (e, t) => (Y(), V("div", Lg, [D("input", {
			value: i.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: H(y)("rechnungswerk", "Kunde suchen oder anlegen\xA0…"),
			onInput: t[0] ||= (e) => function(e) {
				i.value = e;
				let t = e.trim().toLowerCase();
				t === "" ? (a.value = [], o.value = !1) : (a.value = r.customers.filter((e) => `${e.name} ${e.customerNumber} ${e.city ?? ""} ${e.vatId ?? ""}`.toLowerCase().includes(t)).slice(0, 20), o.value = a.value.length > 0);
			}(e.target.value),
			onFocus: t[1] ||= (e) => o.value = a.value.length > 0,
			onBlur: s
		}, null, 40, Rg), o.value && a.value.length > 0 ? (Y(), V("ul", zg, [(Y(!0), V(P, null, l(a.value, (e) => (Y(), V("li", {
			key: e.id,
			class: "customer-picker__item",
			onMousedown: F((t) => function(e) {
				i.value = "", a.value = [], o.value = !1, n("select", e);
			}(e), ["prevent"])
		}, [D("strong", null, W(e.name), 1), D("span", t_, W([
			e.customerNumber,
			[e.postalCode, e.city].filter(Boolean).join(" "),
			e.vatId
		].filter(Boolean).join(" · ")), 1)], 40, e_))), 128))])) : q("", !0)]));
	}
}), [["__scopeId", "data-v-32669ce5"]]), 
// src/components/ProductPicker.vue?vue&type=script&setup=true&lang.ts
r_ = { class: "product-picker" }, i_ = ["value", "placeholder"], a_ = {
	key: 0,
	class: "product-picker__panel"
}, o_ = { class: "product-picker__head" }, s_ = { class: "product-picker__list" }, c_ = ["onMousedown"], l_ = { class: "muted" }, 
// src/components/ProductPicker.vue
u_ = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "ProductPicker",
	props: { products: {} },
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = T(""), a = T([]), o = T(!1), s = null, c = A(() => i.value.trim() === "" ? y("rechnungswerk", "Alle Produkte ({gesamt})", { gesamt: n.products.length }) : y("rechnungswerk", "{treffer} Treffer", { treffer: a.value.length }));
		function u(e) {
			let t = e.trim().toLowerCase();
			return t === "" ? n.products : n.products.filter((e) => `${e.name} ${e.description ?? ""}`.toLowerCase().includes(t));
		}
		function d() {
			s !== null && (clearTimeout(s), s = null), a.value = u(i.value), o.value = a.value.length > 0;
		}
		function f() {
			s = window.setTimeout(() => {
				o.value = !1, s = null;
			}, 150);
		}
		return (e, t) => (Y(), V("div", r_, [D("input", {
			value: i.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: H(y)("rechnungswerk", "Produkt wählen oder suchen\xA0…"),
			onInput: t[0] ||= (e) => function(e) {
				i.value = e, a.value = u(e), o.value = a.value.length > 0;
			}(e.target.value),
			onFocus: d,
			onClick: d,
			onBlur: f
		}, null, 40, i_), o.value && a.value.length > 0 ? (Y(), V("div", a_, [D("div", o_, W(c.value), 1), D("ul", s_, [(Y(!0), V(P, null, l(a.value, (e) => (Y(), V("li", {
			key: e.id,
			class: "product-picker__item",
			onMousedown: F((t) => function(e) {
				i.value = "", a.value = [], o.value = !1, r("select", e);
			}(e), ["prevent"])
		}, [D("strong", null, W(e.name), 1), D("span", l_, W([`${cf(e.defaultPriceE4)} €`, e.defaultUnitLabel || y("rechnungswerk", pm[e.defaultUnitCode])].filter(Boolean).join(" · ")), 1)], 40, c_))), 128))])])) : q("", !0)]));
	}
}), [["__scopeId", "data-v-defbe2a7"]]);
// src/types/editor.ts
function d_(e = 1900) {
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
function f_(e) {
	return {
		productId: e.productId,
		name: e.name,
		description: e.description ?? "",
		quantity: nf(e.quantity),
		unitCode: e.unitCode,
		unitLabel: e.unitLabel ?? "",
		priceInput: cf(e.unitPriceE4),
		taxRateBp: e.taxRateBp
	};
}
// src/utils/invoiceCalc.ts
var p_ = (e) => Math.sign(e) * Math.round(Math.abs(e));
function m_(e, t) {
	let n = zd(e);
	return n === null ? 0 : p_(Math.round(Number(n) * 1e3) * t / 1e5);
}
function h_(e, t = !1, n = 0) {
	let r = /* @__PURE__ */ new Map(), i = 0;
	for (let t of e) {
		let e = Number(t.taxRateBp), n = Number(t.lineTotalCents);
		i += n, r.set(e, (r.get(e) ?? 0) + n);
	}
	let a = [...r.entries()].sort((e, t) => e[0] - t[0]).map(([e, n]) => ({
		rateBp: e,
		netCents: n,
		taxCents: t ? 0 : p_(n * e / 1e4)
	})), o = a.reduce((e, t) => e + t.taxCents, 0);
	return {
		subtotalCents: i,
		taxBreakdown: a,
		totalCents: i + o + n,
		roundingAdjustmentCents: n
	};
}
// src/components/InvoiceItemsTable.vue?vue&type=script&setup=true&lang.ts
var g_ = { class: "rw-table-wrap" }, __ = { class: "rw-table rw-table--positions" }, v_ = {
	key: 0,
	class: "rw-col-actions"
}, y_ = { class: "num" }, b_ = { class: "num" }, x_ = { class: "num" }, S_ = { class: "rw-sum" }, C_ = { key: 0 }, w_ = { class: "rw-pos-main" }, T_ = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], E_ = { class: "num" }, D_ = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], O_ = ["onUpdate:modelValue", "disabled"], k_ = ["value"], A_ = { class: "num" }, j_ = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], M_ = { class: "num" }, N_ = ["onUpdate:modelValue", "disabled"], P_ = ["value"], F_ = { class: "rw-sum" }, I_ = {
	key: 0,
	class: "num"
}, L_ = {
	key: 0,
	class: "rw-pos-desc"
}, R_ = ["colspan"], z_ = { class: "rw-sub-row" }, e1 = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder",
	"title"
], t1 = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], n1 = { key: 0 }, r1 = ["colspan"], i1 = {
	key: 1,
	class: "rw-toolbar"
}, 
// src/components/InvoiceItemsTable.vue
a1 = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "InvoiceItemsTable",
	props: /*@__PURE__*/ ft({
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
		let t = le(e, "items"), n = km(), r = e, i = A(() => t.value.some((e) => e.taxRateBp === 0));
		C(() => r.smallBusiness, (e) => {
			if (e) for (let e of t.value) e.taxRateBp = 0;
		}, { immediate: !0 });
		let a = Oi();
		function o() {
			a.push({ name: "products" });
		}
		function s() {
			var e;
			let n = t.value.length - 1;
			return n >= 0 && (e = t.value[n]).name.trim() === "" && e.description.trim() === "" ? n : -1;
		}
		function c() {
			s() === -1 && t.value.push(d_(r.smallBusiness ? 0 : r.defaultTaxRateBp ?? 1900));
		}
		function u(e) {
			let n = function(e, t) {
				return {
					productId: e.id,
					name: e.name,
					description: e.description ?? "",
					quantity: "1",
					unitCode: e.defaultUnitCode,
					unitLabel: e.defaultUnitLabel ?? "",
					priceInput: cf(e.defaultPriceE4),
					taxRateBp: t ? 0 : e.defaultTaxRateBp
				};
			}(e, r.smallBusiness ?? !1), i = s();
			i === -1 ? t.value.push(n) : t.value.splice(i, 1, n);
		}
		return (r, a) => (Y(), V("div", null, [
			D("div", g_, [D("table", __, [
				D("colgroup", null, [
					a[0] ||= D("col", null, null, -1),
					a[1] ||= D("col", { class: "rw-col-qty" }, null, -1),
					a[2] ||= D("col", { class: "rw-col-unit" }, null, -1),
					a[3] ||= D("col", { class: "rw-col-price" }, null, -1),
					a[4] ||= D("col", { class: "rw-col-tax" }, null, -1),
					a[5] ||= D("col", { class: "rw-col-sum" }, null, -1),
					e.readonly ? q("", !0) : (Y(), V("col", v_))
				]),
				D("thead", null, [D("tr", null, [
					D("th", null, W(H(y)("rechnungswerk", "Bezeichnung")), 1),
					D("th", y_, W(H(y)("rechnungswerk", "Menge")), 1),
					D("th", null, W(H(y)("rechnungswerk", "Einheit")), 1),
					D("th", b_, W(H(y)("rechnungswerk", "Einzelpreis (€)")), 1),
					D("th", x_, W(H(y)("rechnungswerk", "USt")), 1),
					D("th", S_, W(H(y)("rechnungswerk", "Summe netto")), 1),
					e.readonly ? q("", !0) : (Y(), V("th", C_))
				])]),
				D("tbody", null, [(Y(!0), V(P, null, l(t.value, (r, i) => (Y(), V(P, { key: i }, [D("tr", w_, [
					D("td", null, [X(D("input", {
						"onUpdate:modelValue": (e) => r.name = e,
						class: "rw-input",
						type: "text",
						readonly: e.readonly,
						placeholder: H(y)("rechnungswerk", "Leistung")
					}, null, 8, T_), [[E, r.name]])]),
					D("td", E_, [X(D("input", {
						"onUpdate:modelValue": (e) => r.quantity = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => function(e) {
							let t = zd(e.quantity);
							t !== null && (e.quantity = tf(t));
						}(r)
					}, null, 40, D_), [[E, r.quantity]])]),
					D("td", null, [X(D("select", {
						"onUpdate:modelValue": (e) => r.unitCode = e,
						class: "rw-input",
						disabled: e.readonly
					}, [(Y(!0), V(P, null, l(H(fm), (e) => (Y(), V("option", {
						key: e,
						value: e
					}, W(H(y)("rechnungswerk", H(pm)[e])), 9, k_))), 128))], 8, O_), [[x, r.unitCode]])]),
					D("td", A_, [X(D("input", {
						"onUpdate:modelValue": (e) => r.priceInput = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => function(e) {
							ef(e.priceInput) !== null && (e.priceInput = cf(lf(e.priceInput)));
						}(r)
					}, null, 40, j_), [[E, r.priceInput]])]),
					D("td", M_, [X(D("select", {
						"onUpdate:modelValue": (e) => r.taxRateBp = e,
						class: "rw-input",
						disabled: e.readonly || e.smallBusiness
					}, [(Y(!0), V(P, null, l(H(n).rateOptions(r.taxRateBp), (e) => (Y(), V("option", {
						key: e.rateBp,
						value: e.rateBp
					}, W(e.rateBp === 0 ? H(y)("rechnungswerk", "0 % (Nullsteuersatz)") : H(df)(e.rateBp)), 9, P_))), 128))], 8, N_), [[
						x,
						r.taxRateBp,
						void 0,
						{ number: !0 }
					]])]),
					D("td", F_, W(H($)(m_(r.quantity, lf(r.priceInput)))), 1),
					e.readonly ? q("", !0) : (Y(), V("td", I_, [L(H(J), {
						variant: "tertiary",
						"aria-label": H(y)("rechnungswerk", "Position entfernen"),
						onClick: (e) => function(e) {
							t.value.splice(e, 1);
						}(i)
					}, {
						icon: j(() => [L(Ph, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])]))
				]), !e.readonly || r.description || r.unitLabel ? (Y(), V("tr", L_, [D("td", { colspan: e.readonly ? 6 : 7 }, [D("div", z_, [!e.readonly || r.unitLabel ? X((Y(), V("input", {
					key: 0,
					"onUpdate:modelValue": (e) => r.unitLabel = e,
					class: "rw-input rw-input--sub rw-unit-label",
					type: "text",
					maxlength: "64",
					readonly: e.readonly,
					placeholder: H(y)("rechnungswerk", "eigene Einheit"),
					title: H(y)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF; in der E-Rechnung wird die Einheit generisch (Stück) abgebildet.")
				}, null, 8, e1)), [[E, r.unitLabel]]) : q("", !0), !e.readonly || r.description ? X((Y(), V("input", {
					key: 1,
					"onUpdate:modelValue": (e) => r.description = e,
					class: "rw-input rw-input--sub rw-desc",
					type: "text",
					readonly: e.readonly,
					placeholder: H(y)("rechnungswerk", "Beschreibung (optional)")
				}, null, 8, t1)), [[E, r.description]]) : q("", !0)])], 8, R_)])) : q("", !0)], 64))), 128)), t.value.length === 0 ? (Y(), V("tr", n1, [D("td", {
					colspan: e.readonly ? 6 : 7,
					class: "rw-muted empty-row"
				}, W(H(y)("rechnungswerk", "Noch keine Positionen.")), 9, r1)])) : q("", !0)])
			])]),
			!e.readonly && !e.smallBusiness && !e.specialTaxCase && i.value ? (Y(), z(H(Q), {
				key: 0,
				type: "info",
				text: H(y)("rechnungswerk", "0 % ist der Nullsteuersatz (z. B. Photovoltaik nach § 12 Abs. 3 UStG). Für steuerfreie Umsätze den Steuerfall „Steuerfrei im Inland“ wählen.")
			}, null, 8, ["text"])) : q("", !0),
			e.readonly ? q("", !0) : (Y(), V("div", i1, [L(H(J), { onClick: c }, {
				icon: j(() => [L(Cf, { size: 20 })]),
				default: j(() => [B(" " + W(H(y)("rechnungswerk", "Position hinzufügen")), 1)]),
				_: 1
			}), e.products.length > 0 ? (Y(), z(u_, {
				key: 0,
				products: e.products,
				onSelect: u
			}, null, 8, ["products"])) : (Y(), z(H(J), {
				key: 1,
				variant: "tertiary",
				onClick: o
			}, {
				icon: j(() => [L(os, { size: 20 })]),
				default: j(() => [B(" " + W(H(y)("rechnungswerk", "Noch keine Produkte angelegt")), 1)]),
				_: 1
			}))]))
		]));
	}
}), [["__scopeId", "data-v-7006ffdd"]]), 
// node_modules/@nextcloud/vue/dist/chunks/NcProgressBar.mjs
o1 = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"aria-valuenow"
], s1 = ["height", "width"], c1 = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], l1 = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], u1 = {
	key: 1,
	class: "progress-bar-container"
}, d1 = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"value"
], f1 = {
	key: 0,
	"aria-hidden": "true",
	class: "progress-bar__value"
}, p1 = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-grid-baseline")), m1 = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-clickable-area")), h1 = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--clickable-area-small")), g1 = /* @__PURE__ */ lt(/* @__PURE__ */ U({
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
		De((e) => ({
			v737c16c0: e.color,
			v0630ed12: i.value
		}));
		let t = e, n = A(() => Math.max(0, Math.min(100, t.value)) / 100), r = A(() => typeof t.size == "number" ? Math.round(t.size) : t.type === "circular" ? t.size === "medium" ? m1 : h1 : t.size === "medium" ? 1.5 * p1 : p1), i = A(() => `${r.value}px`), a = A(() => Math.max(p1, r.value / m1 * p1)), o = A(() => r.value / 2), s = A(() => r.value / 2 - a.value), c = A(() => s.value * 2 * Math.PI);
		return (t, i) => e.type === "circular" ? (Y(), V("span", {
			key: 0,
			class: K(["progress-bar progress-bar--circular", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			"aria-valuenow": e.value,
			role: "progressbar"
		}, [(Y(), V("svg", {
			height: r.value,
			width: r.value
		}, [D("circle", {
			stroke: "currentColor",
			fill: "transparent",
			"stroke-dasharray": `${n.value * c.value} ${(1 - n.value) * c.value}`,
			"stroke-dashoffset": .25 * c.value,
			"stroke-width": a.value,
			r: s.value,
			cx: o.value,
			cy: o.value
		}, null, 8, c1), D("circle", {
			stroke: "var(--color-background-darker)",
			fill: "transparent",
			"stroke-dasharray": `${(1 - n.value) * c.value} ${n.value * c.value}`,
			"stroke-dashoffset": (.25 - n.value) * c.value,
			"stroke-width": a.value,
			r: s.value,
			cx: o.value,
			cy: o.value
		}, null, 8, l1)], 8, s1))], 10, o1)) : (Y(), V("div", u1, [D("progress", {
			class: K(["progress-bar progress-bar--linear vue", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			value: e.value,
			max: "100"
		}, null, 10, d1), e.showValue ? (Y(), V("span", f1, W(e.value) + "%", 1)) : q("", !0)]));
	}
}), [["__scopeId", "data-v-461c5031"]]), 
// node_modules/vue-material-design-icons/Paperclip.vue
_1 = {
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
}, v1 = ["aria-hidden", "aria-label"], y1 = [
	"fill",
	"width",
	"height"
], b1 = { key: 0 }, x1 = /*#__PURE__*/ Z(_1, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon paperclip-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", b1, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M16.5,6V17.5A4,4 0 0,1 12.5,21.5A4,4 0 0,1 8.5,17.5V5A2.5,2.5 0 0,1 11,2.5A2.5,2.5 0 0,1 13.5,5V15.5A1,1 0 0,1 12.5,16.5A1,1 0 0,1 11.5,15.5V6H10V15.5A2.5,2.5 0 0,0 12.5,18A2.5,2.5 0 0,0 15,15.5V5A4,4 0 0,0 11,1A4,4 0 0,0 7,5V17.5A5.5,5.5 0 0,0 12.5,23A5.5,5.5 0 0,0 18,17.5V6H16.5Z" }, null, -1)], 8, y1))], 16, v1);
}]]);
// src/api/attachments.ts
function S1(e, t) {
	return `/${{
		invoice: "invoices",
		quote: "quotes",
		recurring: "recurring"
	}[e]}/${t}/attachments`;
}
var C1 = (e, t) => ml(S1(e, t)), w1 = (e, t, n, r) => yl(S1(e, t), n, r), T1 = (e, t, n) => vl(`${S1(e, t)}?name=${encodeURIComponent(n)}`), 
// src/utils/fileSize.ts
E1 = [
	"B",
	"kB",
	"MB",
	"GB",
	"TB"
];
function D1(e) {
	if (!Number.isFinite(e) || e <= 0) return `0 ${E1[0]}`;
	let t = e, n = 0;
	for (; t >= 1024 && n < E1.length - 1;) t /= 1024, n++;
	return `${new Intl.NumberFormat(fe(), { maximumFractionDigits: n === 0 ? 0 : 1 }).format(t)} ${E1[n]}`;
}
// src/stores/attachmentStore.ts
function O1(e, t) {
	return `${e}:${t}`;
}
function k1(e, t) {
	return e.name.localeCompare(t.name);
}
function A1(e) {
	let t = e?.message;
	return t !== void 0 && t !== "" ? t : y("rechnungswerk", "Der Vorgang ist fehlgeschlagen.");
}
var j1 = lr("attachments", () => {
	let e = T({}), t = T(null), n = T({}), r = T({}), i = T({});
	return {
		byDocument: e,
		limits: t,
		uploads: n,
		errors: r,
		attachmentsFor: function(t, n) {
			return e.value[O1(t, n)] ?? [];
		},
		errorsFor: function(e, t) {
			return r.value[O1(e, t)] ?? "";
		},
		isLoading: function(e, t) {
			return i.value[O1(e, t)] === !0;
		},
		isUploading: function(e, t) {
			return (n.value[O1(e, t)] ?? []).length > 0;
		},
		pendingUploadsFor: function(e, t) {
			return n.value[O1(e, t)] ?? [];
		},
		load: async function(n, a) {
			let o = O1(n, a);
			i.value[o] = !0;
			try {
				let i = await C1(n, a);
				e.value[o] = [...i.attachments].sort(k1), t.value = i.limits, delete r.value[o];
			} catch (e) {
				r.value[o] = A1(e);
			} finally {
				i.value[o] = !1;
			}
		},
		upload: async function(i, a, o) {
			let s = O1(i, a);
			for (let c of o) {
				let o = c.name.includes(".") ? c.name.split(".").pop().toLowerCase() : "";
				if (t.value !== null && !t.value.extensions.includes(o)) {
					r.value[s] = y("rechnungswerk", "Dieser Dateityp ist nicht erlaubt.");
					continue;
				}
				if (t.value !== null && c.size > t.value.maxFileSize) {
					r.value[s] = y("rechnungswerk", "Die Datei überschreitet die Grenze von {size}.", { size: D1(t.value.maxFileSize) });
					continue;
				}
				n.value[s] = [...n.value[s] ?? [], {
					fileName: c.name,
					progress: 0
				}];
				let l = n.value[s][n.value[s].length - 1];
				try {
					let t = await w1(i, a, c, (e) => {
						l.progress = e;
					});
					e.value[s] = [...e.value[s] ?? [], t].sort(k1), delete r.value[s];
				} catch (e) {
					let t = e;
					r.value[s] = t.status === 413 ? y("rechnungswerk", "Die Datei überschreitet die Grenze des Servers.") : A1(e);
				} finally {
					n.value[s] = n.value[s].filter((e) => e !== l);
				}
			}
		},
		remove: async function(t, n, i) {
			let a = O1(t, n);
			try {
				await T1(t, n, i), e.value[a] = (e.value[a] ?? []).filter((e) => e.name !== i), delete r.value[a];
			} catch (e) {
				r.value[a] = A1(e);
			}
		}
	};
}), 
// src/components/DocumentAttachments.vue?vue&type=script&setup=true&lang.ts
M1 = { class: "attachments" }, N1 = {
	key: 1,
	class: "attachments__list"
}, P1 = { class: "attachments__name" }, F1 = { class: "attachments__size" }, I1 = {
	key: 2,
	class: "attachments__hint"
}, L1 = {
	key: 3,
	class: "attachments__pending"
}, R1 = { class: "attachments__name" }, z1 = {
	key: 5,
	class: "attachments__limits"
}, e0 = ["accept"], 
// src/components/DocumentAttachments.vue
t0 = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "DocumentAttachments",
	props: {
		kind: {},
		documentId: {},
		readonly: { type: Boolean }
	},
	setup(e) {
		let t = e, n = j1(), r = T(null), i = A(() => n.attachmentsFor(t.kind, t.documentId)), a = A(() => n.pendingUploadsFor(t.kind, t.documentId)), o = A(() => n.errorsFor(t.kind, t.documentId)), s = A(() => n.isLoading(t.kind, t.documentId)), c = A(() => (n.limits?.extensions ?? []).map((e) => `.${e}`).join(","));
		C(() => t.documentId, () => {
			n.load(t.kind, t.documentId);
		}, { immediate: !0 });
		function u() {
			r.value?.click();
		}
		function d(e) {
			let r = e.target, i = Array.from(r.files ?? []);
			r.value = "", i.length > 0 && n.upload(t.kind, t.documentId, i);
		}
		return (f, p) => (Y(), V("div", M1, [
			s.value ? (Y(), z(H(Ce), {
				key: 0,
				size: 22
			})) : i.value.length > 0 ? (Y(), V("ul", N1, [(Y(!0), V(P, null, l(i.value, (r) => (Y(), V("li", {
				key: r.name,
				class: "attachments__item"
			}, [
				D("span", P1, W(r.name), 1),
				D("span", F1, W(H(D1)(r.size)), 1),
				e.readonly ? q("", !0) : (Y(), z(H(J), {
					key: 0,
					variant: "tertiary",
					"aria-label": H(y)("rechnungswerk", "Anhang {name} entfernen", { name: r.name }),
					onClick: (e) => function(e) {
						n.remove(t.kind, t.documentId, e);
					}(r.name)
				}, {
					icon: j(() => [L(Ph, { size: 20 })]),
					_: 1
				}, 8, ["aria-label", "onClick"]))
			]))), 128))])) : o.value ? q("", !0) : (Y(), V("p", I1, W(H(y)("rechnungswerk", "Noch keine Anhänge. Sie werden bei jedem Kundenversand als zusätzliche Dateien mitgesendet.")), 1)),
			a.value.length > 0 ? (Y(), V("div", L1, [(Y(!0), V(P, null, l(a.value, (e) => (Y(), V("div", {
				key: e.fileName,
				class: "attachments__pending-row"
			}, [D("span", R1, W(e.fileName), 1), L(H(g1), {
				value: e.progress,
				size: 8
			}, null, 8, ["value"])]))), 128))])) : q("", !0),
			o.value ? (Y(), z(H(Q), {
				key: 4,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : q("", !0),
			!e.readonly && H(n).limits !== null ? (Y(), V("p", z1, W(H(y)("rechnungswerk", "Je Beleg höchstens {count} Anhänge, zusammen {total}; pro Datei maximal {size}.", {
				count: H(n).limits.maxCount,
				total: H(D1)(H(n).limits.maxTotalSize),
				size: H(D1)(H(n).limits.maxFileSize)
			})), 1)) : q("", !0),
			e.readonly ? q("", !0) : (Y(), z(H(J), {
				key: 6,
				variant: "secondary",
				onClick: u
			}, {
				icon: j(() => [L(x1, { size: 20 })]),
				default: j(() => [B(" " + W(H(y)("rechnungswerk", "Datei hinzufügen")), 1)]),
				_: 1
			})),
			D("input", {
				ref_key: "fileInput",
				ref: r,
				type: "file",
				multiple: "",
				class: "attachments__file-input",
				accept: c.value,
				onChange: d
			}, null, 40, e0)
		]));
	}
}), [["__scopeId", "data-v-23d048aa"]]), 
// src/utils/customerMail.ts
n0 = {
	invoice: "Rechnung",
	quote: "Angebot",
	cancellation: "Stornorechnung",
	recurring_template: "Serienvorlage",
	order: "Auftrag"
}, r0 = {
	invoice: "Ihre Rechnung",
	quote: "Ihr Angebot",
	cancellation: "Ihre Stornorechnung",
	recurring_template: "Ihre Serienvorlage",
	order: "Ihr Auftrag"
};
function i0(e, t) {
	let n = (t ?? "").trim();
	return n === "" ? r0[e] : `${n0[e]} ${n}`;
}
var a0 = i0("invoice", "{rechnungsnummer}"), 
// src/components/SendInvoiceDialog.vue?vue&type=script&setup=true&lang.ts
o0 = { class: "send-modal" }, s0 = { class: "send-modal__hint" }, c0 = { class: "field" }, l0 = { class: "field" }, u0 = {
	key: 0,
	class: "field"
}, d0 = { value: null }, f0 = ["label"], p0 = ["value"], m0 = { class: "field" }, h0 = {
	key: 1,
	class: "attachments-block"
}, g0 = { class: "attachments-block__label" }, _0 = { class: "actions" }, 
// src/components/SendInvoiceDialog.vue
v0 = /*#__PURE__*/ Z(/*@__PURE__*/ U({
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
		let n = e, r = j1(), i = A(() => n.kind === "quote"), a = A(() => i.value ? "quote" : "invoice"), o = A(() => n.invoice?.id ?? null), s = A(() => o.value === null ? 0 : r.attachmentsFor(a.value, o.value).length), c = A(() => o.value !== null && r.isUploading(a.value, o.value)), u = A(() => i.value ? y("rechnungswerk", "Angebot an Kunde senden") : y("rechnungswerk", "Rechnung an Kunde senden")), d = A(() => s.value === 1 ? i.value ? y("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu 1 weiterer Anhang.") : y("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu 1 weiterer Anhang.") : s.value > 1 ? i.value ? y("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu {count} weitere Anhänge.", { count: s.value }) : y("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu {count} weitere Anhänge.", { count: s.value }) : i.value ? y("rechnungswerk", "Das Angebot wird als PDF angehängt.") : y("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt.")), f = t, p = T(null), m = Rt({
			to: "",
			subject: "",
			body: ""
		}), h = T(null), g = ["opening", "closing"], _ = A(() => g.map((e) => ({
			slot: e,
			items: (n.snippets ?? []).filter((t) => t.slot === e && (t.content ?? "").trim() !== "")
		})).filter((e) => e.items.length > 0));
		function v() {
			let e = n.snippets?.find((e) => e.id === h.value);
			m.body = e ? e.content ?? "" : n.defaultBody;
		}
		let ee = A(() => /\S+@\S+\.\S+/.test(m.to.trim()) && m.subject.trim() !== "");
		C(() => n.open, (e) => {
			if (!e) return;
			let t = n.invoice;
			m.to = t?.recipientEmail ?? "", m.subject = i0(t?.invoiceType ?? (i.value ? "quote" : "invoice"), t?.number), h.value = null, m.body = n.defaultBody, kt(() => p.value?.focus());
		}, { immediate: !0 });
		function b() {
			ee.value && f("send", {
				to: m.to.trim(),
				subject: m.subject.trim(),
				body: m.body
			});
		}
		return (t, n) => e.open ? (Y(), z(H(vn), {
			key: 0,
			name: u.value,
			onKeydown: n[5] ||= ie((e) => H(Cl)(e, () => t.$emit("close")), ["esc"]),
			onClose: n[6] ||= (e) => t.$emit("close")
		}, {
			default: j(() => [D("div", o0, [
				D("h2", null, W(u.value), 1),
				D("p", s0, W(d.value), 1),
				D("label", c0, [D("span", null, W(H(y)("rechnungswerk", "Empfänger-E-Mail")) + " *", 1), X(D("input", {
					ref_key: "toInput",
					ref: p,
					"onUpdate:modelValue": n[0] ||= (e) => m.to = e,
					class: "input",
					type: "email"
				}, null, 512), [[E, m.to]])]),
				D("label", l0, [D("span", null, W(H(y)("rechnungswerk", "Betreff")) + " *", 1), X(D("input", {
					"onUpdate:modelValue": n[1] ||= (e) => m.subject = e,
					class: "input",
					type: "text"
				}, null, 512), [[E, m.subject]])]),
				_.value.length > 0 ? (Y(), V("label", u0, [D("span", null, W(H(y)("rechnungswerk", "Aus Textbaustein einfügen")), 1), X(D("select", {
					"onUpdate:modelValue": n[2] ||= (e) => h.value = e,
					class: "input",
					onChange: v
				}, [D("option", d0, W(H(y)("rechnungswerk", "— Standardtext —")), 1), (Y(!0), V(P, null, l(_.value, (e) => (Y(), V("optgroup", {
					key: e.slot,
					label: H(y)("rechnungswerk", H(_m)[e.slot])
				}, [(Y(!0), V(P, null, l(e.items, (e) => (Y(), V("option", {
					key: e.id,
					value: e.id
				}, W(e.label), 9, p0))), 128))], 8, f0))), 128))], 544), [[x, h.value]])])) : q("", !0),
				D("label", m0, [D("span", null, W(H(y)("rechnungswerk", "Nachricht")), 1), X(D("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => m.body = e,
					class: "input",
					rows: "6"
				}, null, 512), [[E, m.body]])]),
				o.value === null ? q("", !0) : (Y(), V("div", h0, [D("span", g0, W(H(y)("rechnungswerk", "Anhänge für den Kundenversand")), 1), L(t0, {
					kind: a.value,
					documentId: o.value
				}, null, 8, ["kind", "documentId"])])),
				D("div", _0, [L(H(J), { onClick: n[4] ||= (e) => t.$emit("close") }, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(H(J), {
					variant: "primary",
					disabled: e.saving || !ee.value || c.value,
					onClick: b
				}, {
					icon: j(() => [L(zh, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Senden")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : q("", !0);
	}
}), [["__scopeId", "data-v-0af5c086"]]), 
// src/components/RecurringModeFields.vue?vue&type=script&setup=true&lang.ts
y0 = { class: "rw-form-row" }, b0 = { class: "rw-field" }, x0 = ["value", "disabled"], S0 = { value: "draft" }, C0 = { value: "commit" }, w0 = { value: "commit_send" }, T0 = { class: "rw-form-row" }, E0 = { class: "rw-field" }, D0 = ["value", "readonly"], O0 = { class: "rw-form-row" }, k0 = { class: "rw-field" }, A0 = ["value", "readonly"], j0 = { class: "rw-hint" }, M0 = { class: "rw-hint" }, 
// src/components/RecurringModeFields.vue
N0 = /*@__PURE__*/ U({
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
		let n = e, r = t, i = A(() => [
			n.mode === "commit_send" ? y("rechnungswerk", "Zu jedem Termin wird die Rechnung ohne weitere Prüfung festgeschrieben und an den Kunden gesendet.") : y("rechnungswerk", "Zu jedem Termin wird die Rechnung ohne weitere Prüfung festgeschrieben."),
			y("rechnungswerk", "Sie erhält ihre endgültige Nummer und kann danach nur noch storniert werden."),
			...n.datev ? [y("rechnungswerk", "Sie wird automatisch an DATEV übergeben.")] : [],
			y("rechnungswerk", "Nachgeholte Termine bleiben Entwürfe.")
		].join(" "));
		return (t, a) => (Y(), V("div", null, [
			D("div", y0, [D("label", b0, [D("span", null, W(H(y)("rechnungswerk", "Zum Termin")), 1), D("select", {
				class: "rw-input",
				"data-test": "recurring-mode",
				value: e.mode,
				disabled: e.readonly,
				onChange: a[0] ||= (e) => function(e) {
					r("update:mode", e), e === "commit_send" && (n.mailSubject?.trim() || r("update:mailSubject", n.defaultSubject), n.mailBody?.trim() || r("update:mailBody", n.defaultBody));
				}(e.target.value)
			}, [
				D("option", S0, W(H(y)("rechnungswerk", "Nur Entwurf anlegen")), 1),
				D("option", C0, W(H(y)("rechnungswerk", "Rechnung festschreiben")), 1),
				D("option", w0, W(H(y)("rechnungswerk", "Rechnung festschreiben und an den Kunden senden")), 1)
			], 40, x0)])]),
			e.mode === "draft" ? (Y(), z(H(Q), {
				key: 0,
				type: "info",
				text: H(y)("rechnungswerk", "Zu jedem Termin entsteht automatisch ein Rechnungsentwurf. Eine Person prüft ihn und schreibt ihn fest.")
			}, null, 8, ["text"])) : (Y(), z(H(Q), {
				key: 1,
				type: "warning",
				text: i.value
			}, null, 8, ["text"])),
			e.mode === "commit_send" ? (Y(), V(P, { key: 2 }, [
				e.recipientEmail.trim() === "" ? (Y(), z(H(Q), {
					key: 0,
					type: "error",
					text: H(y)("rechnungswerk", "Zum automatischen Senden fehlt die E-Mail-Adresse des Empfängers.")
				}, null, 8, ["text"])) : q("", !0),
				D("div", T0, [D("label", E0, [D("span", null, W(H(y)("rechnungswerk", "Betreff der E-Mail")), 1), D("input", {
					class: "rw-input",
					type: "text",
					maxlength: "255",
					"data-test": "recurring-mail-subject",
					value: e.mailSubject ?? "",
					readonly: e.readonly,
					onInput: a[1] ||= (e) => r("update:mailSubject", e.target.value)
				}, null, 40, D0)])]),
				D("div", O0, [D("label", k0, [D("span", null, W(H(y)("rechnungswerk", "Nachricht")), 1), D("textarea", {
					class: "rw-input",
					rows: "6",
					maxlength: "10000",
					"data-test": "recurring-mail-body",
					value: e.mailBody ?? "",
					readonly: e.readonly,
					onInput: a[2] ||= (e) => r("update:mailBody", e.target.value)
				}, null, 40, A0)])]),
				D("p", j0, W(H(y)("rechnungswerk", "Bei einem verknüpften Kunden geht die E-Mail an die Adresse, die am Termin im Kundenstamm steht.")), 1),
				D("p", M0, W(H(y)("rechnungswerk", "Platzhalter wie im Zeitplan, dazu {placeholder}. Bleibt ein Feld leer, gilt der Wortlaut des Versanddialogs.", { placeholder: "{rechnungsnummer}" })), 1)
			], 64)) : q("", !0)
		]));
	}
}), 
// src/api/mandates.ts
P0 = (e) => ml(`/mandates?customerId=${encodeURIComponent(String(e))}`), F0 = async (e, t = "") => {
	let n = (e) => {
		let n = new URLSearchParams({
			...e,
			status: "active",
			limit: "500"
		});
		return t.trim() !== "" && n.set("q", t.trim()), ml(`/mandates?${n.toString()}`);
	};
	return (await Promise.all([...e === null ? [] : [n({ customerId: String(e) })], n({ withoutCustomer: "1" })])).flat().filter((e) => e.status === "active");
}, I0 = (e) => hl(`/mandates/${e}/revoke`, {}), 
// src/components/PaymentMethodField.vue?vue&type=script&setup=true&lang.ts
L0 = { class: "rw-payment-method" }, R0 = {
	key: 0,
	class: "rw-payment-method__frozen"
}, z0 = { class: "rw-payment-method__status" }, ev = { class: "rw-form-row" }, tv = { class: "rw-field" }, nv = ["value"], rv = ["value"], iv = {
	key: 0,
	class: "rw-field"
}, av = ["value"], ov = { value: "" }, sv = ["value"], cv = {
	key: 0,
	class: "rw-field rw-payment-method__search"
}, lv = {
	key: 1,
	class: "rw-hint rw-payment-method__warn"
}, uv = {
	key: 2,
	class: "rw-hint rw-payment-method__warn"
}, dv = {
	key: 3,
	class: "rw-hint"
}, 
// src/components/PaymentMethodField.vue
fv = /*#__PURE__*/ Z(/*@__PURE__*/ U({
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
		let n = e, r = t, i = T([]), a = T(!1), o = T(!1), s = T(""), c = T(!1), u = !1, d = 0, f, p = A(() => xd() || n.method === "sepa_dd" ? [
			"transfer",
			"cash",
			"sepa_dd"
		] : ["transfer", "cash"]);
		function m(e) {
			return e === "sepa_dd" ? y("rechnungswerk", "SEPA-Lastschrift") : e === "cash" ? y("rechnungswerk", "Bargeld") : y("rechnungswerk", "Überweisung");
		}
		async function h() {
			if (n.readonly || n.method !== "sepa_dd") return;
			let e = ++d, t;
			a.value = !1;
			try {
				t = await F0(n.customerId, s.value);
			} catch {
				e === d && (o.value = !0, a.value = !0);
				return;
			}
			if (e !== d) return;
			o.value = !1, i.value = t, a.value = !0;
			let c = u;
			u = !1;
			let l = s.value.trim() === "" && t.length < 500 && n.mandateId !== null && !t.some((e) => e.id === n.mandateId), f = t.length === 1 && t[0].customerId === n.customerId ? t[0].id : null;
			c && (n.mandateId === null || l) && f !== null ? r("update:mandateId", f) : l && r("update:mandateId", null);
		}
		return C(() => [n.method, n.customerId], (e, t) => {
			t !== void 0 && e[1] !== t[1] && (u = !0), h();
		}, { immediate: !0 }), C(s, (e) => {
			e.trim() !== "" && (c.value = !0), clearTimeout(f), f = setTimeout(h, 300);
		}), at(() => clearTimeout(f)), (t, d) => {
			var f;
			return Y(), V("div", L0, [e.readonly ? (Y(), V("p", R0, [
				D("span", null, W(H(y)("rechnungswerk", "Zahlungsart")) + ": " + W(m(e.method)), 1),
				e.method === "sepa_dd" && e.directDebit ? (Y(), V(P, { key: 0 }, [d[4] ||= D("br", null, null, -1), B(" " + W(H(y)("rechnungswerk", "Mandat {reference}, Konto {iban}, Gläubiger-ID {creditor}", {
					reference: e.directDebit.mandateReference ?? "—",
					iban: e.directDebit.ibanMasked ?? "—",
					creditor: e.directDebit.creditorId ?? "—"
				})), 1)], 64)) : q("", !0),
				e.method === "sepa_dd" && e.directDebit?.status ? (Y(), V(P, { key: 1 }, [
					d[5] ||= D("br", null, null, -1),
					D("span", z0, W((f = e.directDebit.status) === "scheduled" ? y("rechnungswerk", "In einer offenen Sammeldatei eingeplant") : f === "submitted" ? y("rechnungswerk", "Bei der Bank eingereicht") : y("rechnungswerk", "Zurückgegeben (Rücklastschrift)")), 1),
					e.canRecordReturn && e.directDebit.status === "submitted" ? (Y(), z(H(J), {
						key: 0,
						class: "rw-return",
						variant: "tertiary",
						onClick: d[0] ||= (e) => r("recordReturn")
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Als Rücklastschrift erfassen")), 1)]),
						_: 1
					})) : q("", !0)
				], 64)) : q("", !0)
			])) : (Y(), V(P, { key: 1 }, [
				D("div", ev, [D("label", tv, [D("span", null, W(H(y)("rechnungswerk", "Zahlungsart")), 1), D("select", {
					class: "rw-input",
					value: e.method,
					onChange: d[1] ||= (e) => function(e) {
						if (r("update:method", e), e !== "sepa_dd") {
							r("update:mandateId", null);
							return;
						}
						u = !0, r("update:discountTerms", "");
						let t = Number.parseInt(String(n.paymentTermDays), 10);
						(Number.isNaN(t) || t < n.prenoticeDays) && r("update:paymentTermDays", n.prenoticeDays);
					}(e.target.value)
				}, [(Y(!0), V(P, null, l(p.value, (e) => (Y(), V("option", {
					key: e,
					value: e
				}, W(m(e)), 9, rv))), 128))], 40, nv)]), e.method === "sepa_dd" ? (Y(), V("label", iv, [D("span", null, W(H(y)("rechnungswerk", "Mandat")), 1), D("select", {
					class: "rw-input",
					value: e.mandateId ?? "",
					onChange: d[2] ||= (e) => function(e) {
						r("update:mandateId", e === "" ? null : Number(e));
					}(e.target.value)
				}, [D("option", ov, W(H(y)("rechnungswerk", "— Mandat wählen —")), 1), (Y(!0), V(P, null, l(i.value, (e) => (Y(), V("option", {
					key: e.id,
					value: e.id
				}, W(function(e) {
					let t = e.scheme === "B2B" ? y("rechnungswerk", "Firmenlastschrift") : y("rechnungswerk", "Basislastschrift");
					return `${e.reference} · ${e.accountHolder} · ${e.ibanMasked} · ${t}`;
				}(e)), 9, sv))), 128))], 40, av)])) : q("", !0)]),
				e.method === "sepa_dd" && (e.customerId === null || c.value || i.value.length >= H(500)) ? (Y(), V("label", cv, [D("span", null, W(H(y)("rechnungswerk", "Mandat suchen (Referenz oder Kontoinhaber)")), 1), X(D("input", {
					"onUpdate:modelValue": d[3] ||= (e) => s.value = e,
					class: "rw-input",
					type: "search",
					maxlength: "70"
				}, null, 512), [[E, s.value]])])) : q("", !0),
				e.method === "sepa_dd" && o.value ? (Y(), V("p", lv, W(H(y)("rechnungswerk", "Die Mandate konnten nicht geladen werden. Die bisherige Auswahl bleibt erhalten.")), 1)) : e.method === "sepa_dd" && a.value && i.value.length === 0 ? (Y(), V("p", uv, W(H(y)("rechnungswerk", "Kein verwendbares Mandat für diesen Empfänger. Mandate kommen über die Schnittstelle herein.")), 1)) : q("", !0),
				e.method === "sepa_dd" ? (Y(), V("p", dv, W(H(y)("rechnungswerk", "Die Rechnung kündigt den Einzug an; eingezogen wird am Fälligkeitstag. Er muss mindestens {days} Tage nach dem Rechnungsdatum liegen.", { days: e.prenoticeDays })), 1)) : q("", !0)
			], 64))]);
		};
	}
}), [["__scopeId", "data-v-3131a6fc"]]), 
// src/components/DebitReturnDialog.vue?vue&type=script&setup=true&lang.ts
pv = { class: "rw-field rw-return-field" }, 
// src/components/DebitReturnDialog.vue
mv = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "DebitReturnDialog",
	props: {
		open: { type: Boolean },
		number: {},
		sequenceType: {}
	},
	emits: ["close", "confirm"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = T("");
		C(() => n.open, (e) => {
			e && (i.value = "");
		});
		let a = A(() => {
			let e = y("rechnungswerk", "Die Lastschrift für Rechnung {number} ist zurückgekommen? Die Rechnung wird wieder fällig, ein erfasster Zahlungseingang wird zurückgenommen. Das Mandat wird nicht verändert.", { number: n.number ?? "" });
			return n.sequenceType === "OOFF" || n.sequenceType === "FNAL" ? e + " " + y("rechnungswerk", "Es war ein einmaliger oder letztmaliger Einzug: Ein erneuter Einzug ist nicht möglich, es bleiben eine Überweisung durch den Kunden oder der Storno.") : e;
		});
		return (t, n) => (Y(), z(Ld, {
			open: e.open,
			name: H(y)("rechnungswerk", "Rücklastschrift erfassen"),
			message: a.value,
			confirmLabel: H(y)("rechnungswerk", "Erfassen"),
			onClose: n[1] ||= (e) => r("close"),
			onConfirm: n[2] ||= (e) => r("confirm", i.value)
		}, {
			default: j(() => [D("label", pv, [D("span", null, W(H(y)("rechnungswerk", "Grund (optional, z. B. Rückgabecode der Bank)")), 1), X(D("input", {
				"onUpdate:modelValue": n[0] ||= (e) => i.value = e,
				class: "rw-input rw-return-reason",
				type: "text",
				maxlength: "140"
			}, null, 512), [[E, i.value]])])]),
			_: 1
		}, 8, [
			"open",
			"name",
			"message",
			"confirmLabel"
		]));
	}
}), [["__scopeId", "data-v-c5195574"]]), 
// src/api/sepaBatches.ts
hv = (e = "") => ml("/direct-debits/due" + (e === "" ? "" : `?until=${encodeURIComponent(e)}`)), gv = () => ml("/sepa-batches"), _v = (e) => ml(`/sepa-batches/${e}`), vv = (e, t) => hl("/sepa-batches", { data: {
	invoiceIds: e,
	scheme: t
} }), yv = (e) => hl(`/sepa-batches/${e}/submit`, {}), bv = (e) => hl(`/sepa-batches/${e}/discard`, {}), xv = (e) => {
	let t = document.createElement("a");
	t.href = fl(`/sepa-batches/${e}/xml`), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, Sv = (e, t) => hl(`/invoices/${e}/debit-return`, { data: { reason: t.trim() === "" ? null : t.trim() } });
// src/utils/debitReturn.ts
async function Cv(e, t, n) {
	let r = await Sv(e, n), i = t ?? `#${e}`;
	return r.cancelled ? y("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist storniert; ein erfasster Zahlungseingang bleibt stehen.", { number: i }) : r.paymentCleared ? y("rechnungswerk", "Rücklastschrift für {number} erfasst; der Zahlungseingang ist zurückgenommen. Die Rechnung ist wieder fällig.", { number: i }) : y("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist wieder fällig.", { number: i });
}
// src/utils/sendNotice.ts
function wv(e, t, n) {
	return e ? n === 1 ? y("rechnungswerk", "Angebot mit 1 Anhang an {to} gesendet.", { to: t }) : n > 1 ? y("rechnungswerk", "Angebot mit {count} Anhängen an {to} gesendet.", {
		to: t,
		count: n
	}) : y("rechnungswerk", "Angebot an {to} gesendet.", { to: t }) : n === 1 ? y("rechnungswerk", "Rechnung mit 1 Anhang an {to} gesendet.", { to: t }) : n > 1 ? y("rechnungswerk", "Rechnung mit {count} Anhängen an {to} gesendet.", {
		to: t,
		count: n
	}) : y("rechnungswerk", "Rechnung an {to} gesendet.", { to: t });
}
var Tv = /* @__PURE__ */ new Set([
	"",
	"send_failed",
	"unknown"
]);
function Ev(e, t = Date.now()) {
	return e.status !== "committed" || e.invoiceType === "quote" || !e.hasUploadMail ? !1 : e.datevStatus === "sending" ? function(e, t) {
		let n = e ? Date.parse(e) : NaN;
		return Number.isNaN(n) || t - n > 12e5;
	}(e.datevStatusAt ?? null, t) : Tv.has(e.datevStatus ?? "");
}
// src/api/audit.ts
var Dv = (e, t) => ml(`/audit/documents/${e}?type=${encodeURIComponent(t)}`), Ov = (e, t, n) => ml(`/audit?number=${encodeURIComponent(e)}&limit=${t}&offset=${n}`);
// src/utils/auditLabels.ts
function kv(e) {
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
function Av(e) {
	let t = e.userDisplayName ?? y("rechnungswerk", "System");
	if (e.apiKeyId === null) return t;
	let n = e.apiKeyName ?? `#${e.apiKeyId}`;
	return y("rechnungswerk", "{person} über API-Schlüssel „{key}“", {
		person: t,
		key: n
	}, void 0, { escape: !1 });
}
function jv(e) {
	return e.documentNumber ? e.documentNumber : e.documentType === "recurring" ? y("rechnungswerk", "Serie {id}", { id: e.documentId }) : e.documentType === "recurring_template" ? y("rechnungswerk", "Serienvorlage {id}", { id: e.documentId }) : e.documentType === "order" ? y("rechnungswerk", "Auftrag {id}", { id: e.documentId }) : e.documentType === "quote" ? y("rechnungswerk", "Angebotsentwurf {id}", { id: e.documentId }) : y("rechnungswerk", "Rechnungsentwurf {id}", { id: e.documentId });
}
function Mv(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(fe(), {
		dateStyle: "short",
		timeStyle: "short"
	});
}
// src/components/AuditTrail.vue?vue&type=script&setup=true&lang.ts
var Nv = { class: "rw-audit-trail" }, Pv = {
	key: 1,
	class: "rw-hint"
}, Fv = {
	key: 2,
	class: "rw-audit-trail__list"
}, Iv = { class: "rw-audit-trail__time" }, Lv = { class: "rw-audit-trail__action" }, Rv = { class: "rw-muted" }, 
// src/components/AuditTrail.vue
zv = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "AuditTrail",
	props: {
		documentId: {},
		documentType: {},
		refreshKey: {}
	},
	setup(e) {
		let t = e, n = T([]), r = T(!1), i = T(""), a = 0;
		return C(() => [
			t.documentId,
			t.documentType,
			t.refreshKey
		], async function() {
			let e = ++a;
			i.value = "";
			try {
				let r = await Dv(t.documentId, t.documentType);
				e === a && (n.value = r);
			} catch {
				e === a && (i.value = y("rechnungswerk", "Der Verlauf konnte nicht geladen werden."));
			} finally {
				e === a && (r.value = !0);
			}
		}, { immediate: !0 }), (e, t) => (Y(), V("div", Nv, [i.value ? (Y(), z(H(Q), {
			key: 0,
			type: "error",
			text: i.value
		}, null, 8, ["text"])) : r.value && n.value.length === 0 ? (Y(), V("p", Pv, W(H(y)("rechnungswerk", "Noch keine Einträge. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1)) : (Y(), V("ul", Fv, [(Y(!0), V(P, null, l(n.value, (e) => (Y(), V("li", {
			key: e.id,
			class: "rw-audit-trail__item"
		}, [
			D("span", Iv, W(H(Mv)(e.createdAt)), 1),
			D("span", Lv, W(H(kv)(e.action)), 1),
			D("span", Rv, W(H(Av)(e)), 1)
		]))), 128))]))]));
	}
}), [["__scopeId", "data-v-841678e1"]]), 
// src/api/quotes.ts
ey = () => ml("/quotes"), ty = (e) => {
	let t = document.createElement("a");
	t.href = ((e) => fl(`/quotes/${e}/pdf`))(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, ny = (e, t) => hl(`/quotes/${e}/send`, t), 
// src/stores/quoteStore.ts
ry = lr("quote", () => {
	let e = T([]), t = T(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await ey();
		} finally {
			t.value = !1;
		}
	}
	return {
		quotes: e,
		loading: t,
		fetchAll: n,
		get: (e) => ((e) => ml(`/quotes/${e}`))(e),
		create: async function(e) {
			let t = await ((e) => hl("/quotes", { data: e }))(e);
			return await n(), t;
		},
		update: async function(e, t) {
			let r = await gl(`/quotes/${e}`, { data: t });
			return await n(), r;
		},
		remove: async function(t) {
			await ((e) => vl(`/quotes/${e}`))(t), e.value = e.value.filter((e) => e.id !== t);
		},
		commit: async function(e) {
			let t = await ((e) => hl(`/quotes/${e}/commit`, {}))(e);
			return await n(), t;
		},
		accept: async function(e) {
			let t = await ((e) => hl(`/quotes/${e}/accept`, {}))(e);
			return await n(), t;
		},
		reject: async function(e) {
			let t = await ((e) => hl(`/quotes/${e}/reject`, {}))(e);
			return await n(), t;
		},
		convert: async function(e) {
			let t = await ((e) => hl(`/quotes/${e}/convert`, {}))(e);
			return await n(), t;
		},
		revise: async function(e) {
			let t = await ((e) => hl(`/quotes/${e}/revise`, {}))(e);
			return await n(), t;
		}
	};
}), 
// src/api/recurring.ts
iy = (e = {}) => {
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
	return ml(`/recurring${t.size > 0 ? `?${t.toString()}` : ""}`);
}, ay = (e, t = {}) => {
	let n = new URLSearchParams();
	for (let e of ["limit", "offset"]) {
		let r = t[e];
		r != null && n.set(e, String(r));
	}
	return ml(`/recurring/${e}/runs${n.size > 0 ? `?${n.toString()}` : ""}`);
}, 
// src/stores/recurringStore.ts
oy = lr("recurring", () => {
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
					let e = await iy({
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
		get: (e) => ((e) => ml(`/recurring/${e}`))(e),
		create: async function(e) {
			let t = await hl("/recurring", { data: e }, void 0);
			return n(t), t;
		},
		update: async function(e, t) {
			let r = await gl(`/recurring/${e}`, { data: t });
			return n(r), r;
		},
		remove: async function(t) {
			await ((e) => vl(`/recurring/${e}`))(t), e.value = e.value.filter((e) => e.id !== t);
		},
		pause: async function(e) {
			let t = await ((e) => hl(`/recurring/${e}/pause`, {}))(e);
			return n(t), t;
		},
		resume: async function(e, t) {
			let r = await hl(`/recurring/${e}/resume`, { data: { catchUp: t } });
			return n(r), r;
		},
		end: async function(e) {
			let t = await ((e) => hl(`/recurring/${e}/end`, {}))(e);
			return n(t), t;
		},
		preview: (e) => ((e) => ml(`/recurring/${e}/preview`))(e),
		runs: (e, t = {}) => ay(e, t)
	};
}), 
// src/api/products.ts
sy = () => ml("/products"), cy = (e) => vl(`/products/${e}`), 
// src/stores/productStore.ts
ly = lr("product", () => {
	let e = T([]), t = T(!1);
	return {
		products: e,
		loading: t,
		fetchAll: async function() {
			t.value = !0;
			try {
				e.value = await sy();
			} finally {
				t.value = !1;
			}
		},
		create: async function(t) {
			let n = await ((e) => hl("/products", { data: e }))(t);
			return e.value.push(n), e.value.sort((e, t) => e.name.localeCompare(t.name)), n;
		},
		update: async function(t, n) {
			let r = await gl(`/products/${t}`, { data: n }), i = e.value.findIndex((e) => e.id === t);
			return i >= 0 && (e.value[i] = r), e.value.sort((e, t) => e.name.localeCompare(t.name)), r;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await cy(t);
			} catch (t) {
				throw r && n >= 0 && e.value.splice(n, 0, r), t;
			}
		}
	};
}), 
// src/api/textSnippets.ts
uy = () => ml("/text-snippets"), dy = (e) => vl(`/text-snippets/${e}`);
// src/stores/textSnippetStore.ts
function fy(e) {
	e.sort((e, t) => e.docType.localeCompare(t.docType) || e.slot.localeCompare(t.slot) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
}
var py = lr("textSnippet", () => {
	let e = T([]), t = T(!1), n = T(!1);
	async function r() {
		t.value = !0;
		try {
			e.value = await uy(), n.value = !0;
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
			let n = await ((e) => hl("/text-snippets", { data: e }))(t);
			return e.value.push(n), i(n), fy(e.value), n;
		},
		update: async function(t, n) {
			let r = await gl(`/text-snippets/${t}`, { data: n }), a = e.value.findIndex((e) => e.id === t);
			return a >= 0 && (e.value[a] = r), i(r), fy(e.value), r;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await dy(t);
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
}), 
// src/api/orders.ts
my = () => ml("/orders"), hy = (e) => ml(`/orders/${e}`), gy = (e) => hl("/orders", { data: e }), _y = (e, t) => gl(`/orders/${e}`, { data: t }), vy = (e) => vl(`/orders/${e}`), yy = (e) => hl(`/orders/${e}/final`, {}), by = (e, t) => hl(`/orders/${e}/advances`, { data: t }), 
// src/api/me.ts
xy = () => ml("/me/contact"), Sy = (e) => _l("/me/contact", { data: e });
// src/utils/recurring.ts
function Cy(e, t, n, r = null, i = !1) {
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
function wy(e) {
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
function Ty(e) {
	return e ? new Intl.DateTimeFormat(fe(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		timeZone: "UTC"
	}).format(/* @__PURE__ */ new Date(e + "T00:00:00Z")) : "—";
}
function Ey(e) {
	return new Intl.DateTimeFormat(fe(), {
		dateStyle: "short",
		timeStyle: "short"
	}).format(/* @__PURE__ */ new Date(e * 1e3));
}
// src/views/InvoiceEditorView.vue?vue&type=script&setup=true&lang.ts
var Dy = { class: "rw-view rw-view--narrow" }, Oy = { class: "rw-editor-head" }, ky = {
	key: 0,
	class: "rw-status-group"
}, Ay = { class: "rw-status-tag" }, jy = {
	key: 0,
	class: "rw-pill"
}, My = {
	key: 1,
	class: "rw-pill"
}, Ny = {
	key: 2,
	class: "rw-pill"
}, Py = ["title"], Fy = {
	key: 12,
	class: "rw-section"
}, Iy = {
	key: 0,
	class: "rw-form-row"
}, Ly = { class: "rw-field" }, Ry = ["readonly", "placeholder"], zy = { class: "rw-form-row" }, e2 = {
	key: 0,
	class: "rw-field invoice-no"
}, t2 = ["value"], n2 = { class: "rw-field" }, r2 = ["readonly"], i2 = { class: "rw-field" }, a2 = ["readonly"], o2 = { class: "rw-hint" }, s2 = ["open"], c2 = { class: "rw-form-row" }, l2 = { class: "rw-field" }, u2 = ["readonly"], d2 = { class: "rw-field" }, f2 = ["readonly"], p2 = {
	key: 0,
	class: "rw-field"
}, m2 = ["readonly", "placeholder"], h2 = {
	key: 1,
	class: "rw-field",
	"aria-hidden": "true"
}, g2 = { class: "rw-form-row" }, _2 = { class: "rw-field" }, v2 = ["readonly"], y2 = { class: "rw-field" }, b2 = ["readonly"], x2 = {
	key: 13,
	class: "rw-section rw-recurring-schedule"
}, S2 = { class: "rw-form-row" }, C2 = { class: "rw-field" }, w2 = ["readonly"], T2 = { class: "rw-form-row" }, E2 = { class: "rw-field" }, D2 = ["disabled"], O2 = { value: 1 }, k2 = { value: 3 }, A2 = { value: 6 }, j2 = { value: 12 }, M2 = { class: "rw-field" }, N2 = ["readonly", "disabled"], P2 = { class: "rw-field" }, F2 = ["readonly", "disabled"], I2 = { class: "rw-form-row" }, L2 = { class: "rw-field" }, R2 = ["disabled"], z2 = { value: "advance" }, e4 = { value: "arrears" }, t4 = { class: "rw-field" }, n4 = ["disabled"], r4 = { value: "calendar" }, i4 = { value: "from_run" }, a4 = { class: "rw-field" }, o4 = ["disabled"], s4 = { value: "none" }, c4 = { value: "count" }, l4 = { value: "date" }, u4 = {
	key: 0,
	class: "rw-form-row"
}, d4 = { class: "rw-field" }, f4 = ["readonly"], p4 = {
	key: 1,
	class: "rw-form-row"
}, m4 = { class: "rw-field" }, h4 = ["readonly"], g4 = { class: "rw-hint" }, _4 = {
	key: 3,
	class: "rw-recurring-preview"
}, v4 = {
	key: 4,
	class: "rw-hint"
}, y4 = {
	key: 14,
	class: "rw-section"
}, b4 = {
	key: 15,
	class: "rw-section"
}, x4 = {
	key: 1,
	class: "rw-hint"
}, S4 = {
	key: 2,
	class: "rw-table-wrap"
}, C4 = { class: "rw-table" }, w4 = { class: "num" }, T4 = { "data-test": "recurring-run-status" }, E4 = { key: 1 }, D4 = { class: "num" }, O4 = { class: "rw-section" }, k4 = {
	key: 0,
	class: "rw-form-row"
}, A4 = { class: "rw-field" }, j4 = { class: "rw-hint" }, M4 = { class: "rw-form-row" }, N4 = { class: "rw-field" }, P4 = ["readonly"], F4 = ["value"], I4 = { class: "rw-field" }, L4 = ["readonly"], R4 = { class: "rw-form-row" }, z4 = { class: "rw-field" }, e3 = ["readonly"], t3 = { class: "rw-hint" }, n3 = { class: "rw-form-row" }, r3 = { class: "rw-field" }, i3 = ["readonly"], a3 = { class: "rw-field rw-field--narrow" }, o3 = ["readonly"], s3 = { class: "rw-field" }, c3 = ["readonly"], l3 = { class: "rw-field rw-field--country" }, u3 = { class: "rw-form-row" }, d3 = { class: "rw-field" }, f3 = ["readonly"], p3 = { class: "rw-field" }, m3 = ["readonly"], h3 = { class: "rw-field" }, g3 = ["readonly"], _3 = { class: "rw-form-row" }, v3 = { class: "rw-field" }, y3 = ["readonly"], b3 = { class: "rw-field" }, x3 = ["readonly"], S3 = { class: "rw-section" }, C3 = { class: "rw-form-row" }, w3 = { class: "rw-field" }, T3 = ["readonly"], E3 = { class: "rw-field" }, D3 = ["readonly"], O3 = { class: "rw-field" }, k3 = ["readonly"], A3 = { class: "rw-hint" }, j3 = { class: "rw-section" }, M3 = { class: "rw-section-head" }, N3 = { class: "rw-field" }, P3 = ["readonly", "placeholder"], F3 = { class: "rw-section" }, I3 = {
	key: 16,
	class: "rw-section",
	"data-test": "deductions"
}, L3 = { class: "rw-hint" }, R3 = {
	key: 0,
	class: "rw-table-wrap"
}, z3 = { class: "rw-table" }, e6 = {
	key: 0,
	class: "num"
}, t6 = { class: "num" }, n6 = {
	key: 0,
	class: "num"
}, r6 = { class: "num" }, i6 = { class: "rw-section" }, a6 = { class: "rw-taxsums" }, o6 = { class: "rw-taxsums__fields" }, s6 = { class: "rw-form-row" }, c6 = { class: "rw-field" }, l6 = ["disabled"], u6 = { value: "" }, d6 = { value: "reverse_charge" }, f6 = { value: "intra_community" }, p6 = { value: "export" }, m6 = { value: "exempt_domestic" }, h6 = {
	key: 0,
	class: "rw-form-row"
}, g6 = { class: "rw-field" }, _6 = ["disabled"], v6 = {
	key: 2,
	class: "rw-form-row"
}, y6 = { class: "rw-field" }, b6 = ["readonly", "placeholder"], x6 = { class: "rw-totals" }, S6 = { class: "rw-kpi-card" }, C6 = { class: "rw-kpi-row" }, w6 = {
	key: 0,
	class: "rw-kpi-row"
}, T6 = {
	key: 1,
	class: "rw-kpi-row rw-kpi-row--muted"
}, E6 = { class: "rw-kpi-row rw-kpi-row--grand" }, D6 = {
	key: 17,
	class: "rw-section"
}, O6 = { class: "rw-form-row" }, k6 = { class: "rw-field payterm-days" }, A6 = ["readonly"], j6 = {
	key: 0,
	class: "rw-field"
}, M6 = ["value"], N6 = {
	key: 1,
	class: "rw-field"
}, P6 = ["readonly", "placeholder"], F6 = {
	key: 18,
	class: "rw-section"
}, I6 = { class: "rw-form-row" }, L6 = { class: "rw-field payterm-days" }, R6 = ["readonly"], z6 = { class: "rw-field rw-checkbox-field" }, eb = { class: "rw-checkbox-row" }, tb = ["disabled"], nb = { class: "rw-hint" }, rb = { class: "rw-section" }, ib = { class: "rw-section-head" }, ab = { class: "rw-field" }, ob = ["readonly", "placeholder"], sb = {
	key: 19,
	class: "rw-section"
}, cb = [
	"onUpdate:modelValue",
	"readonly",
	"aria-label"
], lb = { class: "rw-hint" }, ub = {
	key: 20,
	class: "rw-section"
}, db = { class: "rw-hint" }, fb = {
	key: 2,
	class: "rw-hint"
}, pb = {
	key: 21,
	class: "rw-section"
}, mb = { class: "rw-action-bar" }, hb = { class: "rw-field rw-order-title" }, gb = { class: "rw-resume-choice" }, _b = ["src", "title"], 
// src/views/InvoiceEditorView.vue
vb = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "InvoiceEditorView",
	props: { id: {} },
	setup(e) {
		let t = e, n = ki(), r = Oi(), i = dm(), a = ry(), o = oy(), s = ly(), c = km(), u = py(), d = A(() => typeof n.name == "string" && n.name.startsWith("quote")), p = A(() => typeof n.name == "string" && n.name.startsWith("recurring")), g = A(() => typeof n.name == "string" && n.name.startsWith("order")), _ = A(() => d.value ? a : i), v = A(() => d.value ? "quote" : "invoice"), ee = A(() => u.forSlot(v.value, "opening")), b = A(() => u.forSlot(v.value, "closing")), te = A(() => [...ee.value, ...b.value]), ne = A(() => g.value ? "orders" : p.value ? "recurring" : d.value ? "quotes" : "invoices"), re = A(() => p.value ? "recurring-detail" : d.value ? "quote-detail" : "invoice-detail"), S = T(null), w = T(null), ie = T([]), ae = T([]), oe = T(!1), se = T([]), ce = T(null), le = T(""), ue = () => ({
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
		}), O = Rt(ue()), de = T(!1), fe = T(0);
		C(S, () => {
			fe.value++;
		});
		let pe = A(() => S.value?.billingKind === "partial"), me = A(() => !p.value && S.value?.billingKind === "final"), he = A(() => pe.value || me.value), _e = A(() => me.value ? S.value?.items.filter((e) => e.advanceInvoiceId != null) ?? [] : []), k = T([]), ve = A(() => g.value || pe.value), ye = A(() => {
			let e = p.value ? null : S.value;
			return e !== null && (e.status !== "draft" || he.value || g.value && e.invoices?.some((e) => e.status !== "cancelled") === !0) ? e.smallBusiness === !0 : c.settings?.smallBusiness ?? !1;
		}), be = T(""), xe = T([d_()]), Ce = T([]), Te = T(""), Ee = T(""), M = T(!1), De = T(!1), Oe = T(!1), ke = T(!1), Ae = T(!1), je = T(""), N = T(null), Ne = bd(), Pe = T(!1), Fe = null, Ie = null, F = T(!1), Le = T([]), Re = () => ({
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
		}), I = Rt(Re()), ze = [
			"reverse_charge",
			"intra_community",
			"export",
			"exempt_domestic"
		], et = A(() => ye.value || ze.includes(I.specialTaxCase));
		C(() => I.specialTaxCase, (e) => {
			if (e === "exempt_domestic" && I.taxExemptionReason.trim() === "") {
				let e = (c.settings?.exemptDomesticReasonDefault ?? "").trim();
				e !== "" && (I.taxExemptionReason = e);
			}
		});
		let tt = A(() => {
			let e = Number.parseInt(String(I.paymentTermDays), 10);
			if (Number.isNaN(e)) return "";
			let t = (e) => /* @__PURE__ */ new Date(`${e}T12:00:00`);
			if (S.value?.dueDate) return t(S.value.dueDate).toLocaleDateString();
			let n = S.value?.issueDate ? t(S.value.issueDate) : /* @__PURE__ */ new Date();
			return n.setDate(n.getDate() + e), n.toLocaleDateString();
		}), nt = A(() => Ne.info?.canEdit === !0), rt = A(() => p.value && !Cd()), it = A(() => ae.value.length > 0), ot = A(() => g.value && !t.id && !wd()), st = A(() => pe.value && S.value?.status === "draft" && !wd()), R = A(() => g.value ? !nt.value || ot.value : p.value ? !nt.value || rt.value || w.value?.status === "ended" : S.value !== null && S.value.status !== "draft"), lt = A(() => !R.value && I.paymentMethod === "sepa_dd" && Le.value.includes("PAYMENT_TERM_BELOW_PRENOTICE")), ut = {
			draft: Rf,
			committed: oc,
			cancelled: rp
		}, dt = {
			pending: pp,
			confirmed: cp,
			unknown: vp,
			failed: rp,
			send_failed: Cp,
			sending: vp
		}, ft = A(() => p.value && w.value ? {
			active: y("rechnungswerk", "Aktiv"),
			paused: y("rechnungswerk", "Angehalten"),
			ended: y("rechnungswerk", "Beendet")
		}[w.value.status] : S.value ? d.value && S.value.quoteStatus ? y("rechnungswerk", bm[S.value.quoteStatus] ?? S.value.status) : y("rechnungswerk", vm[S.value.status]) : ""), pt = A(() => S.value ? y("rechnungswerk", ym[S.value.invoiceType]) : ""), mt = A(() => {
			let e = {
				pending: y("rechnungswerk", "DATEV: gesendet"),
				confirmed: y("rechnungswerk", "DATEV: bestätigt"),
				failed: y("rechnungswerk", "DATEV: abgelehnt"),
				unknown: y("rechnungswerk", "DATEV: Antwort prüfen"),
				send_failed: y("rechnungswerk", "DATEV: nicht gesendet"),
				sending: y("rechnungswerk", "DATEV: Versand unklar")
			}, t = S.value?.datevStatus;
			return t ? e[t] ?? "" : "";
		}), ht = T(Date.now()), gt = window.setInterval(() => {
			ht.value = Date.now();
		}, 3e4), _t = A(() => S.value ? Ev({
			status: S.value.status,
			invoiceType: S.value.invoiceType,
			datevStatus: S.value.datevStatus,
			datevStatusAt: S.value.datevStatusAt,
			hasUploadMail: !!(c.settings?.datevUploadMail ?? "").trim()
		}, ht.value) : !1), vt = A(() => S.value ? S.value.relatedNumber ? y("rechnungswerk", "{type} zu Rechnung {number}", {
			type: pt.value,
			number: S.value.relatedNumber
		}) : pt.value : ""), yt = A(() => {
			let e = c.settings;
			return !d.value && !p.value && !g.value && !!e && !e.vatId?.trim() && !e.registerNumber?.trim();
		}), bt = A(() => !!c.settings?.datevAutoSend && !!c.settings.datevUploadMail), xt = A(() => {
			if (d.value) return y("rechnungswerk", "Das Angebot erhält seine endgültige Nummer und ist danach unveränderbar.");
			let e = y("rechnungswerk", "Die Rechnung erhält ihre endgültige Nummer und kann danach nur noch storniert werden.");
			return bt.value ? e + " " + y("rechnungswerk", "Sie wird automatisch an DATEV übergeben.") : e;
		});
		function St(e, t) {
			return [e.trim() === "" ? d.value ? "Guten Tag,\n\nanbei erhalten Sie unser Angebot als PDF." : "Guten Tag,\n\nanbei erhalten Sie Ihre Rechnung als E-Rechnung (ZUGFeRD-PDF)." : e.trim(), t.trim()].filter((e) => e !== "").join("\n\n");
		}
		let Ct = A(() => St(S.value?.greeting ?? u.defaultContent(v.value, "opening"), S.value?.extraText ?? u.defaultContent(v.value, "closing"))), wt = T(null), Tt = A(() => wt.value?.openFailure === "commit_failed" ? y("rechnungswerk", "Das automatische Festschreiben ist gescheitert. Schreibe die Rechnung von Hand fest; falls etwas fehlt, siehst du dabei den Grund.") : wt.value?.errorCode === "RECURRING_SEND_UNCLEAR" ? y("rechnungswerk", "Der automatische Versand brach ab. Ob die E-Mail hinausging, ist unklar. Bitte prüfe das, bevor du die Rechnung erneut sendest.") : y("rechnungswerk", "Diese Rechnung wurde nicht automatisch an den Kunden gesendet. Bitte sende sie von Hand.")), Et = A(() => g.value ? be.value.trim() || y("rechnungswerk", "Neuer Auftrag") : p.value ? w.value?.name?.trim() || le.value.trim() || y("rechnungswerk", "Neue Serie") : S.value ? S.value.number ?? y("rechnungswerk", "Entwurf") : d.value ? y("rechnungswerk", "Neues Angebot") : y("rechnungswerk", "Neue Rechnung")), Dt = A(() => {
			if (I.roundingAdjustmentCents === "") return 0;
			let e = Number(I.roundingAdjustmentCents), t = Math.round(e * 100);
			return Number.isSafeInteger(t) ? t : 0;
		}), Ot = A(() => Math.abs(Dt.value) > 99), kt = A(() => h_([...xe.value.map((e) => ({
			taxRateBp: e.taxRateBp,
			lineTotalCents: m_(e.quantity, lf(e.priceInput))
		})), ..._e.value], et.value, Dt.value)), At = A(() => me.value && S.value?.status === "draft" && (kt.value.subtotalCents < 0 || kt.value.totalCents < 0)), Mt = A(() => kt.value.subtotalCents >= 0 && kt.value.totalCents >= kt.value.roundingAdjustmentCents), U = A(() => kt.value.taxBreakdown.reduce((e, t) => e + t.taxCents, 0)), Pt = 0;
		yn(async () => {
			let e = ++Pt;
			try {
				if (await Promise.all([
					s.fetchAll(),
					c.fetch(),
					u.ensureLoaded()
				]), e !== Pt) return;
				t.id ? await tn(Number(t.id), e) : await zt(e);
			} catch (e) {
				lr(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}), C(() => [n.name, t.id], async ([, e]) => {
			let t = ++Pt;
			try {
				if (!e) Ft(), await zt(t);
				else {
					let n = p.value ? w.value?.id : S.value?.id, r = S.value !== null && (S.value.invoiceType === "quote" !== d.value || S.value.invoiceType === "order" !== g.value || p.value && S.value.invoiceType !== "recurring_template" || !p.value && S.value.invoiceType === "recurring_template");
					(n !== Number(e) || r) && (Ft(), await tn(Number(e), t));
				}
			} catch (e) {
				lr(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function Ft() {
			k.value = [], S.value = null, w.value = null, ie.value = [], oe.value = !1, ae.value = [], se.value = [], ce.value = null, le.value = "", be.value = "", Object.assign(O, ue()), de.value = !1, Ie = null, xe.value = [d_()], Ce.value = [], Te.value = "", Ee.value = "", ke.value = !1, Ae.value = !1, je.value = "", N.value = null, Pe.value = !1, Object.assign(I, Re()), Fe = null, F.value = !1, Le.value = [], wt.value = null;
		}
		function G(e) {
			I.customerId = e.customerId ?? null, I.recipientName = e.recipientName ?? "", I.recipientEmail = e.recipientEmail ?? "", I.recipientAddressAddition = e.recipientAddressAddition ?? "", I.recipientAddress = e.recipientAddress ?? "", I.recipientPostalCode = e.recipientPostalCode ?? "", I.recipientCity = e.recipientCity ?? "", I.recipientCountry = e.recipientCountry ?? "DE", I.recipientVatId = e.recipientVatId ?? "", I.supplierNumber = e.supplierNumber ?? "", I.recipientCustomerNumber = e.recipientCustomerNumber ?? "", I.recipientContactId = e.recipientContactId ?? "", I.recipientContactPerson = e.recipientContactPerson ?? "", I.recipientPhone = e.recipientPhone ?? "", I.sellerContactPerson = e.sellerContactPerson ?? "", I.sellerContactPhone = e.sellerContactPhone ?? "", I.sellerContactEmail = e.sellerContactEmail ?? "", I.performancePeriodStart = e.performancePeriodStart ?? e.performanceDate ?? "", I.performancePeriodEnd = e.performancePeriodEnd ?? "", I.referenceNumber = e.referenceNumber ?? "", I.orderNumber = e.orderNumber ?? "", I.buyerReference = e.buyerReference ?? "", I.contractNumber = e.contractNumber ?? "", I.projectReference = e.projectReference ?? "", Pe.value = [
				I.referenceNumber,
				I.orderNumber,
				d.value ? "" : I.buyerReference,
				I.contractNumber,
				I.projectReference
			].some((e) => e.trim() !== ""), Ce.value = [...e.notes ?? []], I.specialTaxCase = e.specialTaxCase ?? "", I.taxExemptionReason = e.taxExemptionReason ?? "", I.greeting = e.greeting ?? "", I.extraText = e.extraText ?? "", I.paymentTermDays = e.paymentTermDays ?? "", I.paymentMethod = e.paymentMethod ?? "transfer", I.mandateId = e.mandateId ?? null, I.roundingAdjustmentCents = e.roundingAdjustmentCents ? (e.roundingAdjustmentCents / 100).toFixed(2) : "", I.discountTerms = e.discountTerms ?? "", I.validUntil = e.validUntil ?? "", be.value = e.orderTitle ?? "", I.offerFreeform = e.offerFreeform ?? !1;
			let t = e.invoiceType === "cancellation" ? e.items : e.items.filter((e) => e.advanceInvoiceId == null);
			xe.value = t.length > 0 ? t.map(f_) : [d_()];
		}
		function It(e = "") {
			Object.assign(O, ue(), {
				startDate: e,
				anchorDay: e ? Number(e.slice(-2)) : 1
			});
		}
		function Lt() {
			if (R.value || !/^\d{4}-\d{2}-\d{2}$/.test(O.startDate)) return;
			let [e, t, n] = O.startDate.split("-").map(Number), r = new Date(Date.UTC(e, t, 0)).getUTCDate();
			n !== Math.min(O.anchorDay, r) && (O.anchorDay = Math.min(n, r));
		}
		async function zt(e = Pt) {
			let t = c.settings;
			p.value && It(t?.today ?? ""), I.greeting = u.defaultContent(v.value, "opening"), I.extraText = u.defaultContent(v.value, "closing"), I.paymentTermDays = d.value ? "" : t?.defaultPaymentTermDays ?? "";
			let r = null;
			if (p.value && typeof n.query.fromInvoiceId == "string") {
				let t = Number(n.query.fromInvoiceId);
				if (Number.isInteger(t) && t > 0) {
					if (r = await i.get(t), e !== Pt) return;
					ce.value = t, G(r);
				}
			}
			if (!r) {
				let n = {
					person: "",
					phone: "",
					email: ""
				};
				try {
					n = await xy();
				} catch {}
				if (e !== Pt) return;
				I.sellerContactPerson = n.person || (t?.contactPerson ?? ""), I.sellerContactPhone = n.phone || (t?.contactPhone ?? ""), I.sellerContactEmail = n.email || (t?.contactEmail ?? "");
			}
			pn();
		}
		async function tn(e, t = Pt) {
			let n = null, r;
			if (p.value) {
				n = await o.get(e);
				let [i, a] = await Promise.all([o.preview(e), o.runs(e).catch(() => null)]);
				if (t !== Pt) return;
				r = n.template, ie.value = i.periods ?? [], ae.value = a ?? [], oe.value = a === null, se.value = n.unknownPlaceholders ?? [];
			} else r = g.value ? await hy(e) : await _.value.get(e), on(r, t);
			t === Pt && (k.value = [], nn(r, t), w.value = n, S.value = r, ce.value = null, n ? (le.value = n.name, Object.assign(O, wy(n))) : (le.value = "", Object.assign(O, ue())), G(r), pn());
		}
		async function nn(e, t) {
			if (e.billingKind !== "final" || e.status !== "draft" || e.orderId == null) return;
			let n = await hy(e.orderId).catch(() => null);
			n !== null && t === Pt && (k.value = n.invoices.filter((e) => e.billingKind === "partial" && (e.status === "draft" || e.status === "committed" && e.paymentStatus !== "paid")).map((e) => e.number ?? y("rechnungswerk", "(Entwurf)")));
		}
		function rn() {
			Ce.value.push("");
		}
		let an = 0;
		async function on(e, t) {
			if (!(d.value || e.recurringId == null)) try {
				let n = ++an, r = await o.runs(e.recurringId);
				t === Pt && n === an && (wt.value = r.find((t) => t.invoiceId === e.id && t.openFailure !== null) ?? null);
			} catch {}
		}
		async function sn(e) {
			try {
				let t = await o.runs(e);
				e === (w.value?.id ?? null) && (ae.value = t, oe.value = !1);
			} catch {}
		}
		function cn(e) {
			I.customerId = e.id, I.recipientName = e.name, I.recipientContactId = "", I.recipientEmail = e.email ?? "", I.recipientAddressAddition = e.addressAddition ?? "", I.recipientAddress = e.address ?? "", I.recipientPostalCode = e.postalCode ?? "", I.recipientCity = e.city ?? "", I.recipientCountry = e.country ?? "DE", I.recipientVatId = e.vatId ?? "", I.supplierNumber = e.supplierNumber ?? "", I.recipientCustomerNumber = e.customerNumber ?? "", I.recipientContactPerson = e.contactPerson ?? "", I.recipientPhone = e.phone ?? "", e.defaultPaymentTermDays != null && (I.paymentTermDays = e.defaultPaymentTermDays);
		}
		function ln(e) {
			I.customerId = null, I.recipientName = e.name, I.recipientEmail = e.email, e.phone && (I.recipientPhone = e.phone), I.recipientAddressAddition = "", I.supplierNumber = "", I.recipientCustomerNumber = "", I.recipientAddress = e.address, I.recipientPostalCode = e.postalCode, I.recipientCity = e.city, e.country && (I.recipientCountry = e.country);
		}
		function un() {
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
				roundingAdjustmentCents: Dt.value,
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
			return d.value ? (r.validUntil = I.validUntil === "" ? null : I.validUntil, r.offerFreeform = I.offerFreeform, r.paymentTermDays = null, r.discountTerms = null) : (delete r.validUntil, delete r.offerFreeform), g.value && (r.orderTitle = be.value.trim(), delete r.roundingAdjustmentCents, delete r.discountTerms), pe.value && (delete r.items, delete r.customerId, delete r.specialTaxCase, delete r.taxExemptionReason, delete r.roundingAdjustmentCents, delete r.discountTerms), me.value && (delete r.customerId, delete r.specialTaxCase, delete r.taxExemptionReason), r;
		}
		let dn = null;
		function fn() {
			return p.value ? Cy(un(), le.value, O, ce.value, de.value) : un();
		}
		function pn(e = JSON.stringify(fn())) {
			Fe = e, Ie = { ...O }, F.value = !0;
		}
		function mn() {
			return !R.value && Fe !== null && JSON.stringify(fn()) !== Fe;
		}
		function hn(e) {
			return !mn() || (dn = e.fullPath, N.value = "leave", !1);
		}
		function gn(e) {
			N.value = null;
			let t = dn;
			dn = null, e && t !== null && (Fe = null, r.push(t));
		}
		function _n(e) {
			mn() && e.preventDefault();
		}
		(function(e) {
			wi(ct(Se, {}), "leaveGuards", e);
		})(hn), function(e) {
			wi(ct(Se, {}), "updateGuards", e);
		}(hn), yn(() => window.addEventListener("beforeunload", _n)), at(() => {
			window.removeEventListener("beforeunload", _n), window.clearInterval(gt);
		});
		async function vn(e = !1) {
			if (rt.value || ot.value) return null;
			if (p.value && !e && function() {
				if (!p.value || O.startDate === "") return !1;
				let e = c.settings?.today;
				return !e || O.startDate >= e ? !1 : w.value === null || Ie === null || O.intervalMonths !== Ie.intervalMonths || O.anchorDay !== Ie.anchorDay || O.startDate !== Ie.startDate;
			}()) return de.value = !1, N.value = "catchUp", null;
			Te.value = "", M.value = !0;
			try {
				if (p.value) {
					let e = Cy(un(), le.value, O, ce.value, de.value), t = w.value === null, n = t ? await o.create(e) : await o.update(w.value.id, e);
					return w.value = n, S.value = n.template, le.value = n.name, Object.assign(O, wy(n)), ie.value = n.preview?.periods ?? [], se.value = n.unknownPlaceholders ?? [], Le.value = n.warnings ?? [], ce.value = null, sn(n.id), pn(JSON.stringify(Cy(un(), n.name, O, null, de.value))), t && r.replace({
						name: "recurring-detail",
						params: { id: String(n.id) }
					}), n;
				}
				let e = un();
				if (g.value) {
					let n = t.id ? await _y(Number(t.id), e) : await gy(e);
					return Fe = null, r.push({
						name: "order-detail",
						params: { id: String(n.id) }
					}), n;
				}
				let n = !S.value, i = S.value ? await _.value.update(S.value.id, e) : await _.value.create(e);
				return S.value = i, Le.value = i.warnings ?? [], pn(JSON.stringify(e)), n && r.replace({
					name: re.value,
					params: { id: String(i.id) }
				}), i;
			} catch (e) {
				return lr(e, y("rechnungswerk", "Speichern fehlgeschlagen")), null;
			} finally {
				M.value = !1;
			}
		}
		async function bn() {
			let e = await vn();
			e && (je.value = d.value ? ((e) => fl(`/quotes/${e}/preview`) + "?t=" + Date.now())(e.id) : ((e) => fl(`/invoices/${e}/preview`) + "?t=" + Date.now())(e.id), Ae.value = !0);
		}
		function xn(e) {
			e || (Ae.value = !1, je.value = "");
		}
		function Sn() {
			N.value = "finalize";
		}
		function Cn() {
			N.value = "delete";
		}
		function wn() {
			N.value = "cancel";
		}
		function Tn() {
			N.value = "convert";
		}
		function En() {
			N.value = "revise";
		}
		function Dn() {
			N.value = null, de.value = !1;
		}
		async function On() {
			N.value = null, await vn(!0);
		}
		let kn = A(() => d.value && S.value?.status === "committed" && !["converted", "superseded"].includes(S.value?.quoteStatus ?? "")), An = A(() => d.value && S.value?.status === "committed" && [
			"open",
			"expired",
			"accepted"
		].includes(S.value?.quoteStatus ?? "")), jn = A(() => d.value && S.value?.status === "committed" && ["open", "expired"].includes(S.value?.quoteStatus ?? ""));
		function Mn() {
			S.value && r.push({
				name: "einvoice-check",
				query: { invoice: String(S.value.id) }
			});
		}
		function Nn() {
			S.value && (d.value ? ty(S.value.id) : cm(S.value.id));
		}
		function Pn() {
			Cd() && S.value && r.push({
				name: "recurring-new",
				query: { fromInvoiceId: String(S.value.id) }
			});
		}
		async function Fn() {
			N.value = null;
			let e = await vn();
			if (e) {
				M.value = !0;
				try {
					let t = await _.value.commit(e.id);
					if (on(t, Pt), S.value = t, Ee.value = "", d.value) Ee.value = y("rechnungswerk", "Angebot festgeschrieben.");
					else {
						let e = t.datevMailSent;
						e === !0 ? Ee.value = y("rechnungswerk", "Festgeschrieben. E-Rechnung wurde automatisch an DATEV gesendet.") : e === null && (Te.value = y("rechnungswerk", "Rechnung festgeschrieben, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich die Rechnung nachsenden."));
					}
				} catch (e) {
					lr(e, y("rechnungswerk", "Festschreiben fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		async function In() {
			if (S.value) {
				M.value = !0, Te.value = "";
				try {
					S.value = await a.accept(S.value.id), Ee.value = y("rechnungswerk", "Angebot als angenommen markiert.");
				} catch (e) {
					lr(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		async function Ln() {
			if (S.value) {
				M.value = !0, Te.value = "";
				try {
					S.value = await a.reject(S.value.id), Ee.value = y("rechnungswerk", "Angebot als abgelehnt markiert.");
				} catch (e) {
					lr(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		async function Rn() {
			if (N.value = null, S.value) {
				M.value = !0, Te.value = "";
				try {
					let e = await a.convert(S.value.id);
					r.push({
						name: "invoice-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					lr(e, y("rechnungswerk", "Übernahme fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		function zn() {
			be.value = "", N.value = "order";
		}
		async function er() {
			if (N.value = null, S.value) {
				M.value = !0, Te.value = "";
				try {
					let e = await gy({
						quoteId: S.value.id,
						orderTitle: be.value.trim()
					});
					r.push({
						name: "order-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					lr(e, y("rechnungswerk", "Anlegen fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		async function tr() {
			if (N.value = null, S.value) {
				M.value = !0, Te.value = "";
				try {
					let e = await a.revise(S.value.id);
					r.push({
						name: "quote-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					lr(e, y("rechnungswerk", "Revidieren fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		async function nr(e) {
			if (S.value) {
				De.value = !0, Te.value = "";
				try {
					let t = d.value ? await ny(S.value.id, e) : await lm(S.value.id, e);
					fe.value++, an++, wt.value = null, ke.value = !1, Ee.value = wv(d.value, e.to, t.attachments?.length ?? 0);
				} catch (e) {
					lr(e, y("rechnungswerk", "Versand fehlgeschlagen"));
				} finally {
					De.value = !1;
				}
			}
		}
		async function rr() {
			if (N.value = null, p.value) {
				if (!w.value) {
					cr();
					return;
				}
				M.value = !0;
				try {
					await o.remove(w.value.id), Fe = null, cr();
				} catch (e) {
					lr(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			} else if (!S.value) cr();
			else {
				M.value = !0;
				try {
					await _.value.remove(S.value.id), Fe = null, cr();
				} catch (e) {
					lr(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		function ir() {
			N.value = "debitReturn";
		}
		async function ar(e) {
			if (N.value = null, S.value) {
				M.value = !0;
				try {
					let t = await Cv(S.value.id, S.value.number, e);
					await tn(S.value.id), Ee.value = t;
				} catch (e) {
					lr(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		async function or() {
			if (N.value = null, S.value) {
				M.value = !0;
				try {
					let e = await i.cancel(S.value.id), t = e.datevMailSent;
					await tn(e.id), Ee.value = "", t === !0 ? Ee.value = y("rechnungswerk", "Storniert. Der Stornobeleg wurde automatisch an DATEV gesendet.") : t === null && (Te.value = y("rechnungswerk", "Storno erstellt, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich der Stornobeleg nachsenden."));
				} catch (e) {
					lr(e, y("rechnungswerk", "Stornieren fehlgeschlagen"));
				} finally {
					M.value = !1;
				}
			}
		}
		async function sr() {
			if (S.value) {
				Oe.value = !0, Te.value = "", Ee.value = "";
				try {
					let e = await um(S.value.id);
					await tn(S.value.id), e.sent ? Ee.value = y("rechnungswerk", "Rechnung wurde an DATEV gesendet.") : Te.value = y("rechnungswerk", "Der DATEV-Versand ist fehlgeschlagen.");
				} catch (e) {
					lr(e, y("rechnungswerk", "DATEV-Versand fehlgeschlagen"));
				} finally {
					Oe.value = !1;
				}
			}
		}
		function cr() {
			r.push({ name: ne.value });
		}
		function lr(e, t) {
			Te.value = e.message ?? t, console.error("[rechnungswerk] editor:", e);
		}
		return (e, t) => {
			let n = we("router-link"), r = h("tooltip");
			return Y(), V("div", Dy, [
				D("div", Oy, [L(H(jt), null, {
					default: j(() => [L(H(en), {
						name: g.value ? H(y)("rechnungswerk", "Aufträge") : p.value ? H(y)("rechnungswerk", "Serienrechnungen") : d.value ? H(y)("rechnungswerk", "Angebote") : H(y)("rechnungswerk", "Rechnungen"),
						to: { name: ne.value }
					}, null, 8, ["name", "to"]), L(H(en), { name: Et.value }, null, 8, ["name"])]),
					_: 1
				}), S.value && !g.value ? (Y(), V("span", ky, [
					D("span", Ay, [(Y(), z(f(((e) => ut[e] ?? Rf)(S.value.status)), {
						size: 18,
						class: K(["rw-sicon", `rw-sicon--${S.value.status}`])
					}, null, 8, ["class"])), B(" " + W(ft.value), 1)]),
					!d.value && S.value.invoiceType !== "invoice" ? X((Y(), V("span", jy, [B(W(pt.value), 1)])), [[r, vt.value]]) : q("", !0),
					S.value.billingKind ? (Y(), V("span", My, W(S.value.billingKind === "final" ? H(y)("rechnungswerk", "Schlussrechnung") : H(y)("rechnungswerk", "Abschlag")), 1)) : q("", !0),
					d.value && S.value.relatedQuoteNumber ? (Y(), V("span", Ny, W(H(y)("rechnungswerk", "Revision von {number}", { number: S.value.relatedQuoteNumber })), 1)) : q("", !0),
					S.value.datevStatus && mt.value ? (Y(), V("span", {
						key: 3,
						class: "rw-status-tag",
						title: H(y)("rechnungswerk", "DATEV-Übergabe")
					}, [(Y(), z(f(((e) => dt[e] ?? vp)(S.value.datevStatus)), {
						size: 18,
						class: K(["rw-sicon", `rw-sicon--datev-${S.value.datevStatus}`])
					}, null, 8, ["class"])), B(" " + W(mt.value), 1)], 8, Py)) : q("", !0)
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
				ot.value ? (Y(), z(H(Q), {
					key: 2,
					type: "info",
					text: H(y)("rechnungswerk", "Neue Aufträge und Abschlagsrechnungen sind Teil von WerkPlus. Angefangene Aufträge kannst du weiter bearbeiten.")
				}, {
					actions: j(() => [L(wu)]),
					_: 1
				}, 8, ["text"])) : q("", !0),
				st.value ? (Y(), z(H(Q), {
					key: 3,
					type: "info",
					text: H(y)("rechnungswerk", "Abschlagsrechnungen sind Teil von WerkPlus. Ohne WerkPlus lässt sich dieser Entwurf nicht festschreiben.")
				}, {
					actions: j(() => [L(wu)]),
					_: 1
				}, 8, ["text"])) : q("", !0),
				k.value.length > 0 ? (Y(), z(H(Q), {
					key: 4,
					type: "warning",
					"data-test": "open-advances"
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Noch nicht erledigte Abschläge: {list}. Erfasse im Auftrag zuerst die Zahlung, storniere sie oder lösche den Entwurf. Danach lässt sich die Schlussrechnung festschreiben.", { list: k.value.join(", ") }, void 0, { escape: !1 })), 1)]),
					_: 1
				})) : At.value ? (Y(), z(H(Q), {
					key: 5,
					type: "warning",
					text: Mt.value ? H(y)("rechnungswerk", "Der Rundungsausgleich ist höher als der Rest. Setze ihn auf 0, dann lässt sich die Schlussrechnung festschreiben.") : H(y)("rechnungswerk", "Die erhaltenen Abschläge sind höher als die Endsumme. So lässt sich die Schlussrechnung nicht festschreiben.")
				}, null, 8, ["text"])) : q("", !0),
				R.value && !rt.value && !ot.value ? (Y(), z(H(Q), {
					key: 6,
					type: "info",
					text: g.value ? H(y)("rechnungswerk", "Du hast keine Berechtigung, diesen Auftrag zu ändern.") : p.value ? w.value?.status === "ended" ? H(y)("rechnungswerk", "Diese Serie ist beendet und kann nicht mehr geändert werden.") : H(y)("rechnungswerk", "Du hast keine Berechtigung, diese Serie zu ändern.") : d.value ? H(y)("rechnungswerk", "Dieses Angebot ist festgeschrieben und kann nicht mehr geändert werden.") : H(y)("rechnungswerk", "Diese Rechnung ist festgeschrieben und kann nicht mehr geändert werden.")
				}, null, 8, ["text"])) : q("", !0),
				rt.value ? (Y(), z(H(Q), {
					key: 7,
					type: "info",
					text: H(y)("rechnungswerk", "Serienrechnungen sind Teil von WerkPlus. Der geplante Lauf ist pausiert.")
				}, {
					actions: j(() => [L(wu)]),
					_: 1
				}, 8, ["text"])) : q("", !0),
				!d.value && S.value?.documentBackfilled ? (Y(), z(H(Q), {
					key: 8,
					type: "info",
					text: H(y)("rechnungswerk", "Dieser Beleg wurde nicht beim Festschreiben abgelegt, sondern später aus dem Datensatz erzeugt. Beträge, Positionen und Steuerausweis stimmen; Firmendaten und Layout entsprechen dem heutigen Stand, nicht dem von damals.")
				}, null, 8, ["text"])) : q("", !0),
				!p.value && S.value?.recurringId != null ? (Y(), z(H(Q), {
					key: 9,
					type: "info"
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Diese Rechnung wurde aus einer Serie erzeugt.")) + " ", 1), L(n, {
						class: "rw-doc-link",
						to: {
							name: "recurring-detail",
							params: { id: String(S.value.recurringId) }
						}
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Serie öffnen")), 1)]),
						_: 1
					}, 8, ["to"])]),
					_: 1
				})) : q("", !0),
				!g.value && S.value?.orderId != null ? (Y(), z(H(Q), {
					key: 10,
					type: "info"
				}, {
					default: j(() => [B(W(pe.value && !R.value ? H(y)("rechnungswerk", "Betrag, Kunde und Steuerfall kommen aus dem Auftrag „{title}“. Für einen anderen Betrag den Entwurf löschen und neu anlegen.", { title: S.value.orderTitle ?? "" }, void 0, { escape: !1 }) : me.value && !R.value ? H(y)("rechnungswerk", "Diese Schlussrechnung gehört zum Auftrag „{title}“. Du kannst die Positionen anpassen, etwa für Nachträge. Kunde und Steuerfall kommen aus dem Auftrag. Prüfe den Leistungszeitraum: Er stammt aus der Planung.", { title: S.value.orderTitle ?? "" }, void 0, { escape: !1 }) : H(y)("rechnungswerk", "Diese Rechnung gehört zum Auftrag „{title}“.", { title: S.value.orderTitle ?? "" }, void 0, { escape: !1 })) + " ", 1), L(n, {
						class: "rw-doc-link",
						to: {
							name: "order-detail",
							params: { id: String(S.value.orderId) }
						}
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Auftrag öffnen")), 1)]),
						_: 1
					}, 8, ["to"])]),
					_: 1
				})) : q("", !0),
				wt.value ? (Y(), z(H(Q), {
					key: 11,
					type: "warning",
					"data-test": "automation-failure",
					text: Tt.value
				}, null, 8, ["text"])) : q("", !0),
				p.value ? (Y(), V("section", x2, [
					D("h3", null, W(H(y)("rechnungswerk", "Zeitplan")), 1),
					D("div", S2, [D("label", C2, [D("span", null, W(H(y)("rechnungswerk", "Name der Serie")), 1), X(D("input", {
						"onUpdate:modelValue": t[9] ||= (e) => le.value = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						"data-test": "recurring-name",
						readonly: R.value
					}, null, 8, w2), [[E, le.value]])])]),
					D("div", T2, [
						D("label", E2, [D("span", null, W(H(y)("rechnungswerk", "Intervall")), 1), X(D("select", {
							"onUpdate:modelValue": t[10] ||= (e) => O.intervalMonths = e,
							class: "rw-input",
							"data-test": "recurring-interval",
							disabled: R.value || it.value
						}, [
							D("option", O2, W(H(y)("rechnungswerk", "monatlich")), 1),
							D("option", k2, W(H(y)("rechnungswerk", "vierteljährlich")), 1),
							D("option", A2, W(H(y)("rechnungswerk", "halbjährlich")), 1),
							D("option", j2, W(H(y)("rechnungswerk", "jährlich")), 1)
						], 8, D2), [[
							x,
							O.intervalMonths,
							void 0,
							{ number: !0 }
						]])]),
						D("label", M2, [D("span", null, W(H(y)("rechnungswerk", "Termin am Tag des Monats")), 1), X(D("input", {
							"onUpdate:modelValue": t[11] ||= (e) => O.anchorDay = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "31",
							step: "1",
							"data-test": "recurring-anchor",
							readonly: R.value,
							disabled: it.value
						}, null, 8, N2), [[
							E,
							O.anchorDay,
							void 0,
							{ number: !0 }
						]])]),
						D("label", P2, [D("span", null, W(H(y)("rechnungswerk", "Erster Termin")), 1), X(D("input", {
							"onUpdate:modelValue": t[12] ||= (e) => O.startDate = e,
							class: "rw-input",
							type: "date",
							"data-test": "recurring-start",
							readonly: R.value,
							disabled: it.value,
							onChange: Lt
						}, null, 40, F2), [[E, O.startDate]])])
					]),
					D("div", I2, [
						D("label", L2, [D("span", null, W(H(y)("rechnungswerk", "Abrechnung")), 1), X(D("select", {
							"onUpdate:modelValue": t[13] ||= (e) => O.billingMode = e,
							class: "rw-input",
							"data-test": "recurring-billing",
							disabled: R.value
						}, [D("option", z2, W(H(y)("rechnungswerk", "im Voraus")), 1), D("option", e4, W(H(y)("rechnungswerk", "im Nachhinein")), 1)], 8, R2), [[x, O.billingMode]])]),
						D("label", t4, [D("span", null, W(H(y)("rechnungswerk", "Leistungszeitraum")), 1), X(D("select", {
							"onUpdate:modelValue": t[14] ||= (e) => O.periodType = e,
							class: "rw-input",
							"data-test": "recurring-period-type",
							disabled: R.value
						}, [D("option", r4, W(H(y)("rechnungswerk", "volle Kalendermonate")), 1), D("option", i4, W(H(y)("rechnungswerk", "von Termin zu Termin")), 1)], 8, n4), [[x, O.periodType]])]),
						D("label", a4, [D("span", null, W(H(y)("rechnungswerk", "Ende der Serie")), 1), X(D("select", {
							"onUpdate:modelValue": t[15] ||= (e) => O.endType = e,
							class: "rw-input",
							"data-test": "recurring-end-type",
							disabled: R.value
						}, [
							D("option", s4, W(H(y)("rechnungswerk", "nicht beendet")), 1),
							D("option", c4, W(H(y)("rechnungswerk", "nach Anzahl")), 1),
							D("option", l4, W(H(y)("rechnungswerk", "zu einem Datum")), 1)
						], 8, o4), [[x, O.endType]])])
					]),
					O.endType === "count" ? (Y(), V("div", u4, [D("label", d4, [D("span", null, W(H(y)("rechnungswerk", "Anzahl der Rechnungen")), 1), X(D("input", {
						"onUpdate:modelValue": t[16] ||= (e) => O.endCount = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1",
						readonly: R.value
					}, null, 8, f4), [[
						E,
						O.endCount,
						void 0,
						{ number: !0 }
					]])])])) : q("", !0),
					O.endType === "date" ? (Y(), V("div", p4, [D("label", m4, [D("span", null, W(H(y)("rechnungswerk", "Enddatum")), 1), X(D("input", {
						"onUpdate:modelValue": t[17] ||= (e) => O.endDate = e,
						class: "rw-input",
						type: "date",
						readonly: R.value
					}, null, 8, h4), [[E, O.endDate]])])])) : q("", !0),
					D("p", g4, W(H(y)("rechnungswerk", "Platzhalter in Anrede, Positionen und Schlusstext: {placeholders}. Sie werden je Termin durch den Leistungszeitraum ersetzt.", { placeholders: "{leistungsmonat}, {quartal}, {jahr}, {zeitraum_von}, {zeitraum_bis}" })), 1),
					se.value.length > 0 ? (Y(), z(H(Q), {
						key: 2,
						type: "warning",
						text: H(y)("rechnungswerk", "Unbekannte Platzhalter in der Vorlage: {names}. Prüfe bitte die Vorlage der Serie; sie werden nicht ersetzt.", { names: se.value.join(", ") })
					}, null, 8, ["text"])) : q("", !0),
					ie.value.length > 0 ? (Y(), V("div", _4, [D("span", null, W(H(y)("rechnungswerk", "Nächste drei Termine")) + ":", 1), D("ol", null, [(Y(!0), V(P, null, l(ie.value, (e) => (Y(), V("li", { key: e.date }, W(H(y)("rechnungswerk", "{date}: Leistungszeitraum {start} bis {end}", {
						date: H(Ty)(e.date),
						start: H(Ty)(e.start),
						end: H(Ty)(e.end)
					})), 1))), 128))])])) : w.value ? q("", !0) : (Y(), V("p", v4, W(H(y)("rechnungswerk", "Die nächsten drei Termine werden nach dem Speichern gezeigt.")), 1))
				])) : (Y(), V("section", Fy, [
					D("h3", null, W(g.value ? H(y)("rechnungswerk", "Auftragsdaten") : d.value ? H(y)("rechnungswerk", "Angebotsdaten") : H(y)("rechnungswerk", "Rechnungsdaten")), 1),
					g.value ? (Y(), V("div", Iy, [D("label", Ly, [D("span", null, W(H(y)("rechnungswerk", "Bezeichnung des Auftrags")), 1), X(D("input", {
						"onUpdate:modelValue": t[0] ||= (e) => be.value = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						"data-test": "order-title",
						readonly: R.value,
						placeholder: H(y)("rechnungswerk", "z. B. Dachausbau Einfamilienhaus")
					}, null, 8, Ry), [[E, be.value]])])])) : q("", !0),
					D("div", zy, [
						g.value ? q("", !0) : (Y(), V("label", e2, [D("span", null, W(d.value ? H(y)("rechnungswerk", "Angebotsnummer") : H(y)("rechnungswerk", "Rechnungsnummer")), 1), D("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: S.value?.number ?? H(y)("rechnungswerk", "(wird vergeben)")
						}, null, 8, t2)])),
						D("label", n2, [D("span", null, W(ve.value ? H(y)("rechnungswerk", "Voraussichtlich ab (optional)") : d.value ? H(y)("rechnungswerk", "Geplanter Leistungszeitraum (optional)") : H(y)("rechnungswerk", "Leistungsdatum /-zeitraum")), 1), X(D("input", {
							"onUpdate:modelValue": t[1] ||= (e) => I.performancePeriodStart = e,
							class: "rw-input",
							type: "date",
							readonly: R.value
						}, null, 8, r2), [[E, I.performancePeriodStart]])]),
						D("label", i2, [D("span", null, W(H(y)("rechnungswerk", "bis (optional)")), 1), X(D("input", {
							"onUpdate:modelValue": t[2] ||= (e) => I.performancePeriodEnd = e,
							class: "rw-input",
							type: "date",
							readonly: R.value
						}, null, 8, a2), [[E, I.performancePeriodEnd]])])
					]),
					D("p", o2, W(ve.value ? H(y)("rechnungswerk", "Wann die Leistung voraussichtlich erbracht wird. Steht als Hinweis auf jeder Abschlagsrechnung; ohne Angabe steht dort, dass der Zeitpunkt noch nicht feststeht.") : d.value ? H(y)("rechnungswerk", "Optional: geplanter Termin oder Zeitraum der Leistung. Nur das erste Feld → Datum, beide Felder → Zeitraum. Für ein Angebot nicht verpflichtend.") : H(y)("rechnungswerk", "Pflichtangabe nach § 14 UStG: Nur das erste Feld ausfüllen → Leistungsdatum. Beide Felder → Leistungszeitraum.")), 1),
					D("details", {
						class: "more",
						open: Pe.value,
						onToggle: t[8] ||= (e) => Pe.value = e.target.open
					}, [
						D("summary", null, W(d.value ? H(y)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt)") : H(y)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt, Leitweg-ID)")), 1),
						D("div", c2, [
							D("label", l2, [D("span", null, W(H(y)("rechnungswerk", "Referenznummer")), 1), X(D("input", {
								"onUpdate:modelValue": t[3] ||= (e) => I.referenceNumber = e,
								class: "rw-input",
								type: "text",
								readonly: R.value
							}, null, 8, u2), [[E, I.referenceNumber]])]),
							D("label", d2, [D("span", null, W(H(y)("rechnungswerk", "Bestellnummer")), 1), X(D("input", {
								"onUpdate:modelValue": t[4] ||= (e) => I.orderNumber = e,
								class: "rw-input",
								type: "text",
								readonly: R.value
							}, null, 8, f2), [[E, I.orderNumber]])]),
							d.value ? (Y(), V("span", h2)) : (Y(), V("label", p2, [D("span", null, W(H(y)("rechnungswerk", "Käuferreferenz / Leitweg-ID (BT-10)")), 1), X(D("input", {
								"onUpdate:modelValue": t[5] ||= (e) => I.buyerReference = e,
								class: "rw-input",
								type: "text",
								readonly: R.value,
								placeholder: H(y)("rechnungswerk", "nur für öffentliche Auftraggeber")
							}, null, 8, m2), [[E, I.buyerReference]])]))
						]),
						D("div", g2, [
							D("label", _2, [D("span", null, W(H(y)("rechnungswerk", "Vertragsnummer (BT-12)")), 1), X(D("input", {
								"onUpdate:modelValue": t[6] ||= (e) => I.contractNumber = e,
								class: "rw-input",
								type: "text",
								readonly: R.value
							}, null, 8, v2), [[E, I.contractNumber]])]),
							D("label", y2, [D("span", null, W(H(y)("rechnungswerk", "Objekt-/Projektkennung (BT-18)")), 1), X(D("input", {
								"onUpdate:modelValue": t[7] ||= (e) => I.projectReference = e,
								class: "rw-input",
								type: "text",
								readonly: R.value
							}, null, 8, b2), [[E, I.projectReference]])]),
							t[67] ||= D("span", {
								class: "rw-field",
								"aria-hidden": "true"
							}, null, -1)
						])
					], 40, s2)
				])),
				p.value ? (Y(), V("section", y4, [D("h3", null, W(H(y)("rechnungswerk", "Festschreiben und Versand")), 1), L(N0, {
					mode: O.mode,
					"onUpdate:mode": t[18] ||= (e) => O.mode = e,
					mailSubject: O.mailSubject,
					"onUpdate:mailSubject": t[19] ||= (e) => O.mailSubject = e,
					mailBody: O.mailBody,
					"onUpdate:mailBody": t[20] ||= (e) => O.mailBody = e,
					defaultSubject: H(a0),
					defaultBody: St(I.greeting, I.extraText),
					recipientEmail: I.recipientEmail,
					datev: bt.value,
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
				p.value && w.value ? (Y(), V("section", b4, [D("h3", null, W(H(y)("rechnungswerk", "Erzeugte Rechnungen")), 1), oe.value ? (Y(), z(H(Q), {
					key: 0,
					type: "warning",
					text: H(y)("rechnungswerk", "Die erzeugten Rechnungen konnten nicht geladen werden.")
				}, null, 8, ["text"])) : ae.value.length === 0 ? (Y(), V("p", x4, W(H(y)("rechnungswerk", "Für diese Serie wurde noch keine Rechnung erzeugt.")), 1)) : (Y(), V("div", S4, [D("table", C4, [D("thead", null, [D("tr", null, [
					D("th", null, W(H(y)("rechnungswerk", "Termin")), 1),
					D("th", null, W(H(y)("rechnungswerk", "Status")), 1),
					D("th", null, W(H(y)("rechnungswerk", "Rechnung")), 1),
					D("th", w4, W(H(y)("rechnungswerk", "Betrag")), 1),
					t[68] ||= D("th", null, null, -1)
				])]), D("tbody", null, [(Y(!0), V(P, null, l(ae.value, (e) => (Y(), V("tr", { key: e.id }, [
					D("td", null, W(H(Ty)(e.runDate)), 1),
					D("td", T4, W(e.openFailure ? e.openFailure === "commit_failed" ? y("rechnungswerk", "Festschreiben gescheitert") : y("rechnungswerk", "Versand gescheitert") : e.invoice ? y("rechnungswerk", vm[e.invoice.status]) : "—"), 1),
					D("td", null, [e.invoice ? (Y(), z(n, {
						key: 0,
						class: "rw-doc-link",
						to: {
							name: "invoice-detail",
							params: { id: String(e.invoice.id) }
						}
					}, {
						default: j(() => [B(W(e.invoice.number ?? H(y)("rechnungswerk", "Entwurf")), 1)]),
						_: 2
					}, 1032, ["to"])) : (Y(), V("span", E4, W(H(y)("rechnungswerk", "gelöscht")), 1))]),
					D("td", D4, W(e.invoice ? H($)(e.invoice.totalCents) : "—"), 1),
					D("td", null, W(e.catchUp ? H(y)("rechnungswerk", "nachgeholt") : e.status === "sent" ? H(y)("rechnungswerk", "an den Kunden gesendet") : ""), 1)
				]))), 128))])])]))])) : q("", !0),
				D("section", O4, [
					D("h3", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
					!R.value && !he.value ? (Y(), V("div", k4, [D("label", A4, [
						D("span", null, W(H(y)("rechnungswerk", "Kunde übernehmen")), 1),
						L(n_, { onSelect: cn }),
						D("span", j4, W(H(y)("rechnungswerk", "Kunde auswählen, um die Empfängerdaten automatisch zu übernehmen.")), 1)
					])])) : q("", !0),
					D("div", M4, [D("label", N4, [D("span", null, W(H(y)("rechnungswerk", "Name")), 1), !R.value && !he.value ? (Y(), z(Dg, {
						key: 0,
						modelValue: I.recipientName,
						"onUpdate:modelValue": t[21] ||= (e) => I.recipientName = e,
						onSelect: ln
					}, null, 8, ["modelValue"])) : R.value ? (Y(), V("input", {
						key: 2,
						class: "rw-input",
						type: "text",
						readonly: "",
						value: I.recipientName
					}, null, 8, F4)) : X((Y(), V("input", {
						key: 1,
						"onUpdate:modelValue": t[22] ||= (e) => I.recipientName = e,
						class: "rw-input",
						type: "text",
						readonly: he.value && !!S.value?.recipientName
					}, null, 8, P4)), [[E, I.recipientName]])]), D("label", I4, [D("span", null, W(H(y)("rechnungswerk", "E-Mail")), 1), X(D("input", {
						"onUpdate:modelValue": t[23] ||= (e) => I.recipientEmail = e,
						class: "rw-input",
						type: "email",
						readonly: R.value
					}, null, 8, L4), [[E, I.recipientEmail]])])]),
					D("div", R4, [D("label", z4, [
						D("span", null, W(H(y)("rechnungswerk", "Adresszusatz")), 1),
						X(D("input", {
							"onUpdate:modelValue": t[24] ||= (e) => I.recipientAddressAddition = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, e3), [[E, I.recipientAddressAddition]]),
						D("span", t3, W(H(y)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					])]),
					D("div", n3, [
						D("label", r3, [D("span", null, W(H(y)("rechnungswerk", "Straße")), 1), X(D("input", {
							"onUpdate:modelValue": t[25] ||= (e) => I.recipientAddress = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, i3), [[E, I.recipientAddress]])]),
						D("label", a3, [D("span", null, W(H(y)("rechnungswerk", "PLZ")), 1), X(D("input", {
							"onUpdate:modelValue": t[26] ||= (e) => I.recipientPostalCode = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, o3), [[E, I.recipientPostalCode]])]),
						D("label", s3, [D("span", null, W(H(y)("rechnungswerk", "Ort")), 1), X(D("input", {
							"onUpdate:modelValue": t[27] ||= (e) => I.recipientCity = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, c3), [[E, I.recipientCity]])]),
						D("label", l3, [D("span", null, W(H(y)("rechnungswerk", "Land")), 1), L(Ng, {
							modelValue: I.recipientCountry,
							"onUpdate:modelValue": t[28] ||= (e) => I.recipientCountry = e,
							disabled: R.value || he.value && !!S.value?.recipientCountry
						}, null, 8, ["modelValue", "disabled"])])
					]),
					D("div", u3, [
						D("label", d3, [D("span", null, W(H(y)("rechnungswerk", "USt-IdNr. (optional)")), 1), X(D("input", {
							"onUpdate:modelValue": t[29] ||= (e) => I.recipientVatId = e,
							class: "rw-input",
							type: "text",
							readonly: R.value || he.value && !!S.value?.recipientVatId
						}, null, 8, f3), [[E, I.recipientVatId]])]),
						D("label", p3, [D("span", null, W(H(y)("rechnungswerk", "Ansprechpartner (optional)")), 1), X(D("input", {
							"onUpdate:modelValue": t[30] ||= (e) => I.recipientContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, m3), [[E, I.recipientContactPerson]])]),
						D("label", h3, [D("span", null, W(H(y)("rechnungswerk", "Telefon (optional)")), 1), X(D("input", {
							"onUpdate:modelValue": t[31] ||= (e) => I.recipientPhone = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, g3), [[E, I.recipientPhone]])])
					]),
					D("div", _3, [D("label", v3, [D("span", null, W(H(y)("rechnungswerk", "Kundennummer (optional)")), 1), X(D("input", {
						"onUpdate:modelValue": t[32] ||= (e) => I.recipientCustomerNumber = e,
						class: "rw-input",
						type: "text",
						readonly: R.value
					}, null, 8, y3), [[E, I.recipientCustomerNumber]])]), D("label", b3, [D("span", null, W(H(y)("rechnungswerk", "Lieferantennummer (optional)")), 1), X(D("input", {
						"onUpdate:modelValue": t[33] ||= (e) => I.supplierNumber = e,
						class: "rw-input",
						type: "text",
						readonly: R.value
					}, null, 8, x3), [[E, I.supplierNumber]])])])
				]),
				D("section", S3, [
					D("h3", null, W(g.value ? H(y)("rechnungswerk", "Ansprechpartner (für diesen Auftrag)") : d.value ? H(y)("rechnungswerk", "Ansprechpartner (für dieses Angebot)") : H(y)("rechnungswerk", "Ansprechpartner (für diese Rechnung)")), 1),
					D("div", C3, [
						D("label", w3, [D("span", null, W(H(y)("rechnungswerk", "Name")), 1), X(D("input", {
							"onUpdate:modelValue": t[34] ||= (e) => I.sellerContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, T3), [[E, I.sellerContactPerson]])]),
						D("label", E3, [D("span", null, W(H(y)("rechnungswerk", "Telefon")), 1), X(D("input", {
							"onUpdate:modelValue": t[35] ||= (e) => I.sellerContactPhone = e,
							class: "rw-input",
							type: "text",
							readonly: R.value
						}, null, 8, D3), [[E, I.sellerContactPhone]])]),
						D("label", O3, [D("span", null, W(H(y)("rechnungswerk", "E-Mail")), 1), X(D("input", {
							"onUpdate:modelValue": t[36] ||= (e) => I.sellerContactEmail = e,
							class: "rw-input",
							type: "email",
							readonly: R.value
						}, null, 8, k3), [[E, I.sellerContactEmail]])])
					]),
					D("p", A3, W(g.value ? H(y)("rechnungswerk", "Gilt für alle Rechnungen dieses Auftrags und lässt sich dort noch ändern; leer lassen → Firmenkontakt.") : d.value ? H(y)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für dieses Angebot änderbar; leer lassen → Firmenkontakt.") : H(y)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für diese Rechnung änderbar; leer lassen → Firmenkontakt.")), 1)
				]),
				D("section", j3, [D("div", M3, [D("h3", null, W(H(y)("rechnungswerk", "Anrede & Einleitung")), 1), !R.value && ee.value.length > 0 ? (Y(), z(H(m), {
					key: 0,
					forceMenu: "",
					menuName: H(y)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: j(() => [L(ds, { size: 18 })]),
					default: j(() => [(Y(!0), V(P, null, l(ee.value, (e) => (Y(), z(H(ge), {
						key: e.id,
						onClick: (t) => function(e) {
							I.greeting = e.content ?? "";
						}(e)
					}, {
						default: j(() => [B(W(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : q("", !0)]), D("label", N3, [D("span", null, W(H(y)("rechnungswerk", "Anrede & Einleitung")), 1), X(D("textarea", {
					"onUpdate:modelValue": t[37] ||= (e) => I.greeting = e,
					class: "rw-input",
					rows: "3",
					readonly: R.value,
					placeholder: H(y)("rechnungswerk", "Anrede und Einleitung – Vorgabe aus den Textbausteinen")
				}, null, 8, P3), [[E, I.greeting]])])]),
				D("section", F3, [D("h3", null, W(H(y)("rechnungswerk", "Positionen")), 1), L(a1, {
					items: xe.value,
					"onUpdate:items": t[38] ||= (e) => xe.value = e,
					products: H(s).products,
					readonly: R.value || pe.value,
					smallBusiness: ye.value,
					specialTaxCase: I.specialTaxCase,
					defaultTaxRateBp: H(c).settings?.defaultTaxRateBp ?? 1900
				}, null, 8, [
					"items",
					"products",
					"readonly",
					"smallBusiness",
					"specialTaxCase",
					"defaultTaxRateBp"
				])]),
				me.value ? (Y(), V("section", I3, [
					D("h3", null, W(H(y)("rechnungswerk", "Erhaltene Abschläge")), 1),
					D("p", L3, W(_e.value.length > 0 ? H(y)("rechnungswerk", "Erhaltene Abschläge werden automatisch abgezogen. Die Abzüge lassen sich nicht ändern.") : H(y)("rechnungswerk", "Zu diesem Auftrag gibt es keinen erhaltenen Abschlag.")), 1),
					_e.value.length > 0 ? (Y(), V("div", R3, [D("table", z3, [D("thead", null, [D("tr", null, [
						D("th", null, W(H(y)("rechnungswerk", "Bezeichnung")), 1),
						ye.value ? q("", !0) : (Y(), V("th", e6, W(H(y)("rechnungswerk", "USt")), 1)),
						D("th", t6, W(H(y)("rechnungswerk", "Summe netto")), 1)
					])]), D("tbody", null, [(Y(!0), V(P, null, l(_e.value, (e) => (Y(), V("tr", { key: e.id }, [
						D("td", null, W(e.name), 1),
						ye.value ? q("", !0) : (Y(), V("td", n6, W(H(df)(et.value ? 0 : e.taxRateBp)), 1)),
						D("td", r6, W(H($)(e.lineTotalCents)), 1)
					]))), 128))])])])) : q("", !0)
				])) : q("", !0),
				D("section", i6, [D("h3", null, W(H(y)("rechnungswerk", "Steuer & Summen")), 1), D("div", a6, [D("div", o6, [
					D("div", s6, [D("label", c6, [D("span", null, W(H(y)("rechnungswerk", "Steuerfall")), 1), X(D("select", {
						"onUpdate:modelValue": t[39] ||= (e) => I.specialTaxCase = e,
						class: "rw-input",
						disabled: R.value || he.value
					}, [
						D("option", u6, W(H(y)("rechnungswerk", "Regelbesteuerung")), 1),
						D("option", d6, W(H(y)("rechnungswerk", "Reverse Charge (§ 13b – Steuerschuldnerschaft des Leistungsempfängers)")), 1),
						D("option", f6, W(H(y)("rechnungswerk", "Innergemeinschaftliche Lieferung (steuerfrei)")), 1),
						D("option", p6, W(H(y)("rechnungswerk", "Ausfuhrlieferung Drittland (steuerfrei)")), 1),
						D("option", m6, W(H(y)("rechnungswerk", "Steuerfrei im Inland (z. B. § 4 UStG)")), 1)
					], 8, l6), [[x, I.specialTaxCase]])])]),
					I.specialTaxCase === "exempt_domestic" ? (Y(), V("div", h6, [D("label", g6, [D("span", null, W(H(y)("rechnungswerk", "Befreiungsgrund")), 1), X(D("input", {
						"onUpdate:modelValue": t[40] ||= (e) => I.taxExemptionReason = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						disabled: R.value || he.value
					}, null, 8, _6), [[E, I.taxExemptionReason]])])])) : q("", !0),
					I.specialTaxCase === "" ? q("", !0) : (Y(), z(H(Q), {
						key: 1,
						type: "info",
						text: H(y)("rechnungswerk", "Für diesen Steuerfall wird keine Umsatzsteuer berechnet (0 %). Ein entsprechender Hinweis erscheint auf der Rechnung.")
					}, null, 8, ["text"])),
					!g.value && !pe.value ? (Y(), V("div", v6, [D("label", y6, [D("span", null, W(H(y)("rechnungswerk", "Rundungsausgleich")), 1), X(D("input", {
						"onUpdate:modelValue": t[41] ||= (e) => I.roundingAdjustmentCents = e,
						class: "rw-input",
						type: "number",
						step: "0.01",
						readonly: R.value,
						placeholder: H(y)("rechnungswerk", "z. B. 0,01 für einen festen Endbetrag")
					}, null, 8, b6), [[E, I.roundingAdjustmentCents]])])])) : q("", !0),
					Ot.value ? (Y(), z(H(Q), {
						key: 3,
						type: "error",
						text: H(y)("rechnungswerk", "Der Rundungsausgleich muss zwischen -0,99 € und 0,99 € liegen.")
					}, null, 8, ["text"])) : q("", !0)
				]), D("div", x6, [D("div", S6, [
					D("div", C6, [D("span", null, W(H(y)("rechnungswerk", "Zwischensumme (netto)")), 1), D("strong", null, W(H($)(kt.value.subtotalCents)), 1)]),
					(Y(!0), V(P, null, l(kt.value.taxBreakdown, (e) => (Y(), V("div", {
						key: e.rateBp,
						class: "rw-kpi-row rw-kpi-row--muted"
					}, [D("span", null, W(H(y)("rechnungswerk", "USt {rate}", { rate: H(df)(e.rateBp) })) + " (" + W(H($)(e.netCents)) + ")", 1), D("span", null, W(H($)(e.taxCents)), 1)]))), 128)),
					kt.value.roundingAdjustmentCents === 0 ? q("", !0) : (Y(), V("div", w6, [D("span", null, W(H(y)("rechnungswerk", "Gesamtbetrag")), 1), D("strong", null, W(H($)(kt.value.subtotalCents + U.value)), 1)])),
					kt.value.roundingAdjustmentCents === 0 ? q("", !0) : (Y(), V("div", T6, [D("span", null, W(H(y)("rechnungswerk", "Rundungsausgleich")), 1), D("span", null, W(H($)(kt.value.roundingAdjustmentCents)), 1)])),
					D("div", E6, [D("span", null, W(kt.value.roundingAdjustmentCents === 0 ? H(y)("rechnungswerk", "Gesamt (brutto)") : H(y)("rechnungswerk", "Zahlbetrag")), 1), D("strong", null, W(H($)(kt.value.totalCents)), 1)])
				])])])]),
				d.value ? (Y(), V("section", F6, [
					D("h3", null, W(H(y)("rechnungswerk", "Gültigkeit")), 1),
					D("div", I6, [D("label", L6, [D("span", null, W(H(y)("rechnungswerk", "Gültig bis")), 1), X(D("input", {
						"onUpdate:modelValue": t[48] ||= (e) => I.validUntil = e,
						class: "rw-input",
						type: "date",
						readonly: R.value
					}, null, 8, R6), [[E, I.validUntil]])]), D("label", z6, [D("span", eb, [X(D("input", {
						"onUpdate:modelValue": t[49] ||= (e) => I.offerFreeform = e,
						type: "checkbox",
						disabled: R.value
					}, null, 8, tb), [[Me, I.offerFreeform]]), B(" " + W(H(y)("rechnungswerk", "Freibleibendes Angebot (unverbindlich)")), 1)])])]),
					D("p", nb, W(H(y)("rechnungswerk", "„Gültig bis“ setzt eine klare Annahmefrist (§ 148 BGB). „Freibleibend“ (§ 145 BGB) kennzeichnet das Angebot als unverbindlich – ein entsprechender Hinweis erscheint auf dem PDF.")), 1)
				])) : (Y(), V("section", D6, [
					D("h3", null, W(H(y)("rechnungswerk", "Zahlungsbedingungen")), 1),
					F.value ? (Y(), z(fv, {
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
						prenoticeDays: H(c).settings?.sepaPrenoticeDays ?? 14,
						readonly: R.value,
						directDebit: S.value?.directDebit ?? null,
						canRecordReturn: H(Ne).info?.canEdit === !0,
						onRecordReturn: ir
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
					D("div", O6, [
						D("label", k6, [D("span", null, W(H(y)("rechnungswerk", "Zahlungsziel (Tage)")), 1), X(D("input", {
							"onUpdate:modelValue": t[46] ||= (e) => I.paymentTermDays = e,
							class: "rw-input",
							type: "number",
							min: "0",
							step: "1",
							readonly: R.value
						}, null, 8, A6), [[E, I.paymentTermDays]])]),
						g.value ? q("", !0) : (Y(), V("label", j6, [D("span", null, W(H(y)("rechnungswerk", "Fällig am")), 1), D("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: tt.value || "—"
						}, null, 8, M6)])),
						I.paymentMethod !== "sepa_dd" && !g.value && !pe.value ? (Y(), V("label", N6, [D("span", null, W(H(y)("rechnungswerk", "Skonto")), 1), X(D("input", {
							"onUpdate:modelValue": t[47] ||= (e) => I.discountTerms = e,
							class: "rw-input",
							type: "text",
							readonly: R.value,
							placeholder: H(y)("rechnungswerk", "z. B. 2 % bei Zahlung bis\xA0…")
						}, null, 8, P6), [[E, I.discountTerms]])])) : q("", !0)
					]),
					lt.value ? (Y(), z(H(Q), {
						key: 1,
						type: "warning",
						text: H(y)("rechnungswerk", "Das Zahlungsziel ist kürzer als die Vorabankündigungsfrist von {days} Tagen. So lässt sich die Lastschrift-Rechnung nicht festschreiben.", { days: H(c).settings?.sepaPrenoticeDays ?? 14 })
					}, null, 8, ["text"])) : q("", !0)
				])),
				D("section", rb, [D("div", ib, [D("h3", null, W(H(y)("rechnungswerk", "Schlusstext")), 1), !R.value && b.value.length > 0 ? (Y(), z(H(m), {
					key: 0,
					forceMenu: "",
					menuName: H(y)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: j(() => [L(ds, { size: 18 })]),
					default: j(() => [(Y(!0), V(P, null, l(b.value, (e) => (Y(), z(H(ge), {
						key: e.id,
						onClick: (t) => function(e) {
							I.extraText = e.content ?? "";
						}(e)
					}, {
						default: j(() => [B(W(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : q("", !0)]), D("label", ab, [D("span", null, W(H(y)("rechnungswerk", "Schlusstext / Anmerkungen")), 1), X(D("textarea", {
					"onUpdate:modelValue": t[50] ||= (e) => I.extraText = e,
					class: "rw-input",
					rows: "3",
					readonly: R.value,
					placeholder: H(y)("rechnungswerk", "Schlusstext – Vorgabe aus den Textbausteinen")
				}, null, 8, ob), [[E, I.extraText]])])]),
				!R.value || Ce.value.length > 0 ? (Y(), V("section", sb, [
					D("h3", null, W(d.value ? H(y)("rechnungswerk", "Notizen / Hinweise auf dem Angebot") : H(y)("rechnungswerk", "Notizen / Hinweise auf der Rechnung")), 1),
					(Y(!0), V(P, null, l(Ce.value, (e, t) => (Y(), V("div", {
						key: t,
						class: "rw-note-row"
					}, [X(D("input", {
						"onUpdate:modelValue": (e) => Ce.value[t] = e,
						class: "rw-input",
						type: "text",
						readonly: R.value,
						"aria-label": H(y)("rechnungswerk", "Notiz {index}", { index: t + 1 })
					}, null, 8, cb), [[E, Ce.value[t]]]), R.value ? q("", !0) : (Y(), z(H(J), {
						key: 0,
						variant: "tertiary",
						"aria-label": H(y)("rechnungswerk", "Notiz entfernen"),
						onClick: (e) => function(e) {
							Ce.value.splice(e, 1);
						}(t)
					}, {
						icon: j(() => [L(Ph, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"]))]))), 128)),
					R.value ? q("", !0) : (Y(), z(H(J), {
						key: 0,
						variant: "tertiary",
						onClick: rn
					}, {
						icon: j(() => [L(Cf, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "Notiz hinzufügen")), 1)]),
						_: 1
					})),
					D("p", lb, W(d.value ? H(y)("rechnungswerk", "Erscheint als Freitext auf dem Angebot – kein strukturiertes Datenfeld.") : H(y)("rechnungswerk", "Erscheint als Freitext auf der Rechnung und in der E-Rechnung (Notiz, BT-22) – kein strukturiertes Datenfeld.")), 1)
				])) : q("", !0),
				g.value ? q("", !0) : (Y(), V("section", ub, [D("h3", null, W(H(y)("rechnungswerk", "Anhänge für den Kundenversand")), 1), p.value && w.value ? (Y(), V(P, { key: 0 }, [D("p", db, W(H(y)("rechnungswerk", "Diese Anhänge übernimmt jede Rechnung, die die Serie ab jetzt erzeugt.")), 1), L(t0, {
					kind: "recurring",
					documentId: w.value.id,
					readonly: R.value
				}, null, 8, ["documentId", "readonly"])], 64)) : !p.value && S.value ? (Y(), z(t0, {
					key: 1,
					kind: d.value ? "quote" : "invoice",
					documentId: S.value.id
				}, null, 8, ["kind", "documentId"])) : (Y(), V("p", fb, W(H(y)("rechnungswerk", "Anhänge lassen sich nach dem ersten Speichern hinzufügen.")), 1))])),
				S.value && !g.value && (!p.value || w.value) ? (Y(), V("section", pb, [D("h3", null, W(H(y)("rechnungswerk", "Verlauf")), 1), L(zv, {
					documentId: p.value && w.value ? w.value.id : S.value.id,
					documentType: p.value ? "recurring" : S.value.invoiceType,
					refreshKey: fe.value
				}, null, 8, [
					"documentId",
					"documentType",
					"refreshKey"
				])])) : q("", !0),
				D("div", mb, [g.value && !R.value ? (Y(), z(H(J), {
					key: 0,
					variant: "primary",
					disabled: M.value,
					onClick: t[51] ||= (e) => vn()
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])) : p.value ? (Y(), V(P, { key: 1 }, [R.value ? q("", !0) : (Y(), z(H(J), {
					key: 0,
					disabled: M.value,
					onClick: t[52] ||= (e) => vn()
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])), w.value && nt.value ? (Y(), z(H(J), {
					key: 1,
					variant: "error",
					disabled: M.value,
					onClick: Cn
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Löschen")), 1)]),
					_: 1
				}, 8, ["disabled"])) : q("", !0)], 64)) : R.value ? S.value && !g.value ? (Y(), V(P, { key: 3 }, [
					nt.value && H(Cd)() && !d.value && S.value.invoiceType === "invoice" && S.value.status === "committed" ? (Y(), z(H(J), {
						key: 0,
						onClick: Pn
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Als Serie anlegen")), 1)]),
						_: 1
					})) : q("", !0),
					L(H(J), { onClick: Nn }, {
						icon: j(() => [L(Of, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "PDF herunterladen")), 1)]),
						_: 1
					}),
					L(H(J), {
						variant: d.value ? "secondary" : "primary",
						disabled: De.value,
						onClick: t[54] ||= (e) => ke.value = !0
					}, {
						icon: j(() => [L(zh, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "An Kunde senden")), 1)]),
						_: 1
					}, 8, ["variant", "disabled"]),
					d.value ? q("", !0) : (Y(), z(H(J), {
						key: 1,
						onClick: Mn
					}, {
						icon: j(() => [L(Es, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "E-Rechnung prüfen")), 1)]),
						_: 1
					})),
					_t.value ? (Y(), z(H(J), {
						key: 2,
						disabled: Oe.value,
						onClick: sr
					}, {
						icon: j(() => [L(ig, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "An DATEV senden")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0),
					S.value.invoiceType === "invoice" && S.value.status === "committed" ? (Y(), z(H(J), {
						key: 3,
						variant: "error",
						disabled: M.value,
						onClick: wn
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Stornieren")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0),
					d.value ? (Y(), V(P, { key: 4 }, [
						jn.value ? (Y(), z(H(J), {
							key: 0,
							disabled: M.value,
							onClick: In
						}, {
							icon: j(() => [L(Rp, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "Annehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0),
						jn.value ? (Y(), z(H(J), {
							key: 1,
							disabled: M.value,
							onClick: Ln
						}, {
							icon: j(() => [L(rm, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "Ablehnen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0),
						kn.value ? (Y(), z(H(J), {
							key: 2,
							disabled: M.value,
							onClick: En
						}, {
							icon: j(() => [L(yg, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "Revidieren")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0),
						An.value && nt.value && H(wd)() ? (Y(), z(H(J), {
							key: 3,
							disabled: M.value,
							"data-test": "quote-order",
							onClick: zn
						}, {
							icon: j(() => [L(gc, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "Auftrag anlegen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0),
						An.value ? (Y(), z(H(J), {
							key: 4,
							variant: "primary",
							disabled: M.value,
							onClick: Tn
						}, {
							icon: j(() => [L(mg, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "In Rechnung übernehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0)
					], 64)) : q("", !0)
				], 64)) : q("", !0) : (Y(), V(P, { key: 2 }, [
					L(H(J), {
						disabled: M.value,
						onClick: t[53] ||= (e) => vn()
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					L(H(J), {
						disabled: M.value,
						onClick: bn
					}, {
						icon: j(() => [L(lg, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "Vorschau")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					L(H(J), {
						variant: "primary",
						disabled: M.value || st.value || k.value.length > 0 || At.value,
						onClick: Sn
					}, {
						icon: j(() => [L(oc, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "Festschreiben")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					S.value ? (Y(), z(H(J), {
						key: 0,
						variant: "error",
						disabled: M.value,
						onClick: Cn
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0)
				], 64))]),
				L(Ld, {
					open: N.value === "finalize",
					name: d.value ? H(y)("rechnungswerk", "Angebot festschreiben") : H(y)("rechnungswerk", "Rechnung festschreiben"),
					message: xt.value,
					confirmLabel: H(y)("rechnungswerk", "Festschreiben"),
					onClose: t[55] ||= (e) => N.value = null,
					onConfirm: Fn
				}, {
					default: j(() => [yt.value ? (Y(), z(H(Q), {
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
				L(Ld, {
					open: N.value === "delete",
					name: p.value ? H(y)("rechnungswerk", "Serie löschen") : d.value ? H(y)("rechnungswerk", "Angebot löschen") : H(y)("rechnungswerk", "Entwurf löschen"),
					message: p.value ? H(y)("rechnungswerk", "Nur eine Serie ohne bereits erzeugte Läufe kann gelöscht werden.") : d.value ? H(y)("rechnungswerk", "Diesen Angebots-Entwurf wirklich löschen?") : H(y)("rechnungswerk", "Diesen Entwurf wirklich löschen?"),
					confirmLabel: H(y)("rechnungswerk", "Löschen"),
					destructive: "",
					onClose: t[56] ||= (e) => N.value = null,
					onConfirm: rr
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(Ld, {
					open: N.value === "cancel",
					name: H(y)("rechnungswerk", "Rechnung stornieren"),
					message: H(y)("rechnungswerk", "Es wird ein Stornobeleg erstellt und diese Rechnung als storniert markiert. Fortfahren?"),
					confirmLabel: H(y)("rechnungswerk", "Stornorechnung erstellen"),
					destructive: "",
					onClose: t[57] ||= (e) => N.value = null,
					onConfirm: or
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(mv, {
					open: N.value === "debitReturn",
					number: S.value?.number ?? null,
					sequenceType: null,
					onClose: t[58] ||= (e) => N.value = null,
					onConfirm: ar
				}, null, 8, ["open", "number"]),
				L(Ld, {
					open: N.value === "convert",
					name: H(y)("rechnungswerk", "In Rechnung übernehmen"),
					message: H(y)("rechnungswerk", "Aus diesem Angebot wird ein neuer Rechnungs-Entwurf mit denselben Positionen erstellt. Das Angebot wird als „übernommen“ markiert. Fortfahren?"),
					confirmLabel: H(y)("rechnungswerk", "Rechnung erstellen"),
					onClose: t[59] ||= (e) => N.value = null,
					onConfirm: Rn
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(Ld, {
					open: N.value === "order",
					name: H(y)("rechnungswerk", "Auftrag anlegen"),
					message: H(y)("rechnungswerk", "Aus diesem Angebot wird ein Auftrag, den du in Abschlägen abrechnen kannst. Das Angebot wird als „übernommen“ markiert."),
					confirmLabel: H(y)("rechnungswerk", "Auftrag anlegen"),
					onClose: t[61] ||= (e) => N.value = null,
					onConfirm: er
				}, {
					default: j(() => [D("label", hb, [D("span", null, W(H(y)("rechnungswerk", "Bezeichnung des Auftrags")), 1), X(D("input", {
						"onUpdate:modelValue": t[60] ||= (e) => be.value = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						"data-test": "quote-order-title"
					}, null, 512), [[E, be.value]])])]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(Ld, {
					open: N.value === "revise",
					name: H(y)("rechnungswerk", "Angebot revidieren"),
					message: H(y)("rechnungswerk", "Es wird eine überarbeitbare Kopie als neue Angebots-Revision erstellt. Beim Festschreiben erhält sie eine Revisionsnummer (z. B. AN-…-1) und dieses Angebot wird als „revidiert“ markiert. Fortfahren?"),
					confirmLabel: H(y)("rechnungswerk", "Revision erstellen"),
					onClose: t[62] ||= (e) => N.value = null,
					onConfirm: tr
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(Ld, {
					open: N.value === "catchUp",
					name: H(y)("rechnungswerk", "Verpasste Termine nachholen"),
					message: H(y)("rechnungswerk", "Der erste Termin liegt in der Vergangenheit. Standardmäßig wird der nächste künftige Termin verwendet. Verpasste Termine als Entwürfe nachholen?"),
					confirmLabel: H(y)("rechnungswerk", "Speichern"),
					onClose: Dn,
					onConfirm: On
				}, {
					default: j(() => [D("label", gb, [X(D("input", {
						"onUpdate:modelValue": t[63] ||= (e) => de.value = e,
						type: "checkbox",
						"data-test": "recurring-catch-up"
					}, null, 512), [[Me, de.value]]), B(" " + W(H(y)("rechnungswerk", "Verpasste Termine als Entwürfe nachholen")), 1)])]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(Ld, {
					open: N.value === "leave",
					name: H(y)("rechnungswerk", "Ungespeicherte Änderungen"),
					message: H(y)("rechnungswerk", "Deine Änderungen sind noch nicht gespeichert. Wenn du die Seite verlässt, gehen sie verloren."),
					cancelLabel: H(y)("rechnungswerk", "Weiter bearbeiten"),
					confirmLabel: H(y)("rechnungswerk", "Verwerfen"),
					destructive: "",
					onClose: t[64] ||= (e) => gn(!1),
					onConfirm: t[65] ||= (e) => gn(!0)
				}, null, 8, [
					"open",
					"name",
					"message",
					"cancelLabel",
					"confirmLabel"
				]),
				p.value ? q("", !0) : (Y(), z(v0, {
					key: 22,
					open: ke.value,
					invoice: S.value,
					defaultBody: Ct.value,
					snippets: te.value,
					saving: De.value,
					kind: d.value ? "quote" : "invoice",
					onClose: t[66] ||= (e) => ke.value = !1,
					onSend: nr
				}, null, 8, [
					"open",
					"invoice",
					"defaultBody",
					"snippets",
					"saving",
					"kind"
				])),
				p.value ? q("", !0) : (Y(), z(H(Nt), {
					key: 23,
					open: Ae.value,
					name: H(y)("rechnungswerk", "Vorschau (Entwurf)"),
					size: "large",
					"onUpdate:open": xn
				}, {
					default: j(() => [je.value ? (Y(), V("iframe", {
						key: 0,
						src: je.value,
						class: "preview-frame",
						title: H(y)("rechnungswerk", "Vorschau (Entwurf)")
					}, null, 8, _b)) : q("", !0)]),
					_: 1
				}, 8, ["open", "name"]))
			]);
		};
	}
}), [["__scopeId", "data-v-407e8c31"]]), 
// src/views/QuotesView.vue?vue&type=script&setup=true&lang.ts
yb = { class: "rw-view" }, bb = { class: "rw-view__head" }, xb = { key: 2 }, Sb = { class: "rw-filterbar" }, Cb = ["onClick"], wb = { class: "rw-chip__n" }, Tb = { class: "rw-table-wrap" }, Eb = { class: "rw-table" }, Db = { class: "num" }, Ob = ["onClick"], kb = { class: "rw-status-cell" }, Ab = { class: "rw-qstatus-text" }, jb = { class: "rw-nowrap" }, Mb = { class: "num" }, Nb = { class: "rw-col-actions" }, Pb = { class: "rw-actions" }, 
// src/views/QuotesView.vue
Fb = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "QuotesView",
	setup(e) {
		let t = Oi(), n = ry(), r = T(""), i = [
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
		], a = T("all"), o = (e) => e.quoteStatus === "open" || e.quoteStatus === "expired", s = A(() => {
			let e = {
				all: n.quotes.length,
				open: 0,
				accepted: 0,
				rejected: 0,
				converted: 0
			};
			for (let t of n.quotes) o(t) && e.open++, t.quoteStatus === "accepted" && e.accepted++, t.quoteStatus === "rejected" && e.rejected++, t.quoteStatus === "converted" && e.converted++;
			return e;
		}), c = A(() => {
			switch (a.value) {
				case "open": return n.quotes.filter(o);
				case "accepted": return n.quotes.filter((e) => e.quoteStatus === "accepted");
				case "rejected": return n.quotes.filter((e) => e.quoteStatus === "rejected");
				case "converted": return n.quotes.filter((e) => e.quoteStatus === "converted");
				default: return n.quotes;
			}
		}), u = {
			draft: Rf,
			open: pp,
			expired: Cp,
			accepted: cp,
			rejected: rp,
			converted: mg,
			superseded: yg
		}, d = (e) => e ? y("rechnungswerk", bm[e] ?? e) : "";
		function p(e) {
			return e ? (e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e)).toLocaleDateString() : "—";
		}
		yn(() => {
			n.fetchAll().catch((e) => {
				r.value = e.message ?? y("rechnungswerk", "Laden fehlgeschlagen");
			});
		});
		function m() {
			t.push({ name: "quote-new" });
		}
		async function h(e) {
			r.value = "";
			try {
				let r = await n.convert(e);
				t.push({
					name: "invoice-detail",
					params: { id: String(r.id) }
				});
			} catch (e) {
				r.value = e.message ?? y("rechnungswerk", "Übernahme fehlgeschlagen");
			}
		}
		return (e, o) => (Y(), V("div", yb, [
			D("div", bb, [D("h2", null, W(H(y)("rechnungswerk", "Angebote")), 1), L(H(J), {
				variant: "primary",
				onClick: m
			}, {
				icon: j(() => [L(Cf, { size: 20 })]),
				default: j(() => [B(" " + W(H(y)("rechnungswerk", "Neues Angebot")), 1)]),
				_: 1
			})]),
			r.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: r.value
			}, null, 8, ["text"])) : q("", !0),
			!H(n).loading && H(n).quotes.length === 0 ? (Y(), z(H(be), {
				key: 1,
				name: H(y)("rechnungswerk", "Noch keine Angebote"),
				description: H(y)("rechnungswerk", "Lege dein erstes Angebot an.")
			}, {
				icon: j(() => [L(Io, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(n).quotes.length > 0 ? (Y(), V("div", xb, [D("div", Sb, [(Y(), V(P, null, l(i, (e) => D("button", {
				key: e.key,
				class: K(["rw-chip", { "rw-chip--active": a.value === e.key }]),
				onClick: (t) => a.value = e.key
			}, [B(W(H(y)("rechnungswerk", e.label)) + " ", 1), D("span", wb, W(s.value[e.key]), 1)], 10, Cb)), 64))]), D("div", Tb, [D("table", Eb, [D("thead", null, [D("tr", null, [
				D("th", null, W(H(y)("rechnungswerk", "Status")), 1),
				D("th", null, W(H(y)("rechnungswerk", "Nummer")), 1),
				D("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
				D("th", null, W(H(y)("rechnungswerk", "Datum")), 1),
				D("th", null, W(H(y)("rechnungswerk", "Gültig bis")), 1),
				D("th", Db, W(H(y)("rechnungswerk", "Brutto")), 1),
				o[0] ||= D("th", { class: "rw-col-actions" }, null, -1)
			])]), D("tbody", null, [(Y(!0), V(P, null, l(c.value, (e) => (Y(), V("tr", {
				key: e.id,
				class: K(["rw-row-clickable", { "rw-row--overdue": e.quoteStatus === "expired" }]),
				onClick: (n) => function(e) {
					t.push({
						name: "quote-detail",
						params: { id: String(e) }
					});
				}(e.id)
			}, [
				D("td", null, [D("span", kb, [(Y(), z(f(((e) => e ? u[e] ?? Rf : Rf)(e.quoteStatus)), {
					size: 20,
					class: K(["rw-sicon", `rw-qsicon--${e.quoteStatus}`]),
					title: d(e.quoteStatus)
				}, null, 8, ["class", "title"])), D("span", Ab, W(d(e.quoteStatus)), 1)])]),
				D("td", jb, W(e.number ?? H(y)("rechnungswerk", "(Entwurf)")), 1),
				D("td", null, W(e.recipientName ?? "—"), 1),
				D("td", null, W(p(e.issueDate ?? e.createdAt)), 1),
				D("td", null, [D("span", { class: K({ "rw-amt-overdue": e.quoteStatus === "expired" }) }, W(p(e.validUntil)), 3)]),
				D("td", Mb, W(H($)(e.totalCents)), 1),
				D("td", Nb, [D("div", Pb, [e.status === "committed" && (e.quoteStatus === "open" || e.quoteStatus === "expired" || e.quoteStatus === "accepted") ? (Y(), z(H(J), {
					key: 0,
					variant: "tertiary",
					"aria-label": H(y)("rechnungswerk", "In Rechnung übernehmen"),
					title: H(y)("rechnungswerk", "In Rechnung übernehmen"),
					onClick: F((t) => h(e.id), ["stop"])
				}, {
					icon: j(() => [L(mg, { size: 20 })]),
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
						ty(e);
					}(e.id), ["stop"])
				}, {
					icon: j(() => [L(Of, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				]))])])
			], 10, Ob))), 128))])])])])) : q("", !0)
		]));
	}
}), [["__scopeId", "data-v-c26e3d67"]]), 
// node_modules/vue-material-design-icons/ChevronLeft.vue
Ib = {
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
}, Lb = ["aria-hidden", "aria-label"], Rb = [
	"fill",
	"width",
	"height"
], zb = { key: 0 }, e8 = /*#__PURE__*/ Z(Ib, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chevron-left-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", zb, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" }, null, -1)], 8, Rb))], 16, Lb);
}]]), 
// node_modules/vue-material-design-icons/ChevronRight.vue
t8 = {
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
}, n8 = ["aria-hidden", "aria-label"], r8 = [
	"fill",
	"width",
	"height"
], i8 = { key: 0 }, a8 = /*#__PURE__*/ Z(t8, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chevron-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", i8, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" }, null, -1)], 8, r8))], 16, n8);
}]]), 
// node_modules/vue-material-design-icons/FileDelimited.vue
o8 = {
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
}, s8 = ["aria-hidden", "aria-label"], c8 = [
	"fill",
	"width",
	"height"
], l8 = { key: 0 }, u8 = /*#__PURE__*/ Z(o8, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-delimited-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", l8, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2M15 16L13 20H10L12 16H9V11H15V16M13 9V3.5L18.5 9H13Z" }, null, -1)], 8, c8))], 16, s8);
}]]), 
// node_modules/vue-material-design-icons/FilePdfBox.vue
d8 = {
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
}, f8 = ["aria-hidden", "aria-label"], p8 = [
	"fill",
	"width",
	"height"
], m8 = { key: 0 }, h8 = /*#__PURE__*/ Z(d8, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-pdf-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", m8, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z" }, null, -1)], 8, p8))], 16, f8);
}]]), 
// src/api/reports.ts
g8 = (e) => "?" + new URLSearchParams({
	from: e.from,
	to: e.to,
	basis: e.basis
}).toString(), _8 = (e) => ml("/reports" + g8(e)), v8 = (e, t) => {
	let n = document.createElement("a");
	n.href = fl(`/reports/${e}`) + g8(t), n.download = "", n.rel = "noopener", n.style.display = "none", document.body.appendChild(n), n.click(), n.remove();
};
// src/utils/reportPeriod.ts
function y8(e) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${String(e.getFullYear()).padStart(4, "0")}-${t}-${n}`;
}
function b8(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r, 12);
}
function x8(e, t) {
	let n = t.getFullYear(), r = t.getMonth();
	switch (e) {
		case "year": return {
			from: y8(new Date(n, 0, 1, 12)),
			to: y8(new Date(n, 11, 31, 12))
		};
		case "quarter": {
			let e = r - r % 3;
			return {
				from: y8(new Date(n, e, 1, 12)),
				to: y8(new Date(n, e + 3, 0, 12))
			};
		}
		case "month": return {
			from: y8(new Date(n, r, 1, 12)),
			to: y8(new Date(n, r + 1, 0, 12))
		};
		case "week": {
			let e = (t.getDay() + 6) % 7, i = new Date(n, r, t.getDate() - e, 12), a = new Date(i.getFullYear(), i.getMonth(), i.getDate() + 6, 12);
			return {
				from: y8(i),
				to: y8(a)
			};
		}
	}
}
function S8(e) {
	let t = new Date(e.getFullYear(), e.getMonth(), e.getDate() + 3 - (e.getDay() + 6) % 7, 12), n = t.getFullYear(), r = new Date(n, 0, 1, 12), i = Math.round((t.getTime() - r.getTime()) / 864e5);
	return {
		week: Math.floor(i / 7) + 1,
		year: n
	};
}
function C8(e) {
	return Math.floor(e.getMonth() / 3) + 1;
}
// src/views/ReportsView.vue?vue&type=script&setup=true&lang.ts
var w8 = { class: "rw-view" }, T8 = { class: "rw-view__head" }, E8 = { class: "rw-toolbar" }, D8 = ["aria-label"], O8 = ["aria-pressed", "onClick"], k8 = ["aria-label"], A8 = ["aria-pressed", "onClick"], j8 = {
	key: 0,
	class: "rw-toolbar__nav"
}, M8 = ["aria-label"], N8 = ["aria-label"], P8 = {
	key: 1,
	class: "rw-toolbar__nav"
}, F8 = {
	class: "rw-period",
	"aria-live": "polite"
}, I8 = { class: "rw-period__label" }, L8 = { class: "rw-hint" }, R8 = { class: "rw-hint" }, z8 = ["aria-busy"], ex = { class: "rw-kpi" }, tx = { class: "rw-kpi__lab" }, nx = { class: "rw-kpi__num" }, rx = { class: "rw-kpi" }, ix = { class: "rw-kpi__lab" }, ax = { class: "rw-kpi__num" }, ox = { class: "rw-kpi" }, sx = { class: "rw-kpi__lab" }, cx = { class: "rw-kpi__num" }, lx = { class: "rw-kpi" }, ux = { class: "rw-kpi__lab" }, dx = { class: "rw-kpi__num" }, fx = ["aria-busy"], px = { class: "rw-section" }, mx = { class: "rw-table-wrap" }, hx = { class: "rw-table" }, gx = { class: "num" }, _x = { class: "num" }, vx = { class: "num" }, yx = { class: "num" }, bx = { class: "num" }, xx = { class: "num" }, Sx = { class: "rw-report-sum" }, Cx = { class: "num" }, wx = { class: "num" }, Tx = { class: "num" }, Ex = {
	key: 0,
	class: "rw-section"
}, Dx = { class: "rw-table-wrap" }, Ox = { class: "rw-table" }, kx = { class: "num" }, Ax = { class: "num" }, jx = { class: "num" }, Mx = { class: "num" }, Nx = { class: "num" }, Px = { class: "num" }, Fx = { class: "num" }, Ix = { class: "num" }, Lx = { class: "rw-section" }, Rx = { class: "rw-table-wrap" }, zx = { class: "rw-table" }, e5 = { class: "num" }, t5 = { class: "num" }, n5 = { class: "num" }, r5 = ["onClick"], i5 = {
	key: 0,
	class: "rw-pill"
}, a5 = {
	key: 1,
	class: "rw-pill"
}, o5 = {
	key: 2,
	class: "rw-pill"
}, s5 = {
	key: 3,
	class: "rw-pill"
}, c5 = {
	key: 4,
	class: "rw-subline"
}, l5 = {
	key: 0,
	class: "rw-subline"
}, u5 = { class: "num" }, d5 = { class: "num" }, f5 = { class: "num" }, p5 = /*@__PURE__*/ U({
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
		], n = [{
			key: "issue",
			label: "Nach Rechnungsdatum"
		}, {
			key: "payment",
			label: "Nach Zahlungseingang"
		}], r = Oi(), i = km(), a = T(/* @__PURE__ */ new Date()), o = T("year"), s = T("issue"), c = T(x8("year", a.value)), u = T(c.value.from), d = T(c.value.to), f = T(null), p = T(!1), h = T(""), g = A(() => o.value === "custom" ? !u.value || !d.value || u.value > d.value ? null : {
			from: u.value,
			to: d.value,
			basis: s.value
		} : {
			...c.value,
			basis: s.value
		}), _ = A(() => o.value === "custom" && !!u.value && !!d.value && u.value > d.value), v = A(() => g.value !== null && !!f.value && f.value.rows.length > 0);
		function ee(e) {
			e === "custom" ? o.value !== "custom" && (u.value = c.value.from, d.value = c.value.to) : c.value = x8(e, a.value), o.value = e;
		}
		function b(e) {
			o.value !== "custom" && (c.value = function(e, t, n) {
				let r = b8(t.from);
				switch (e) {
					case "year": return x8(e, new Date(r.getFullYear() + n, 0, 1, 12));
					case "quarter": return x8(e, new Date(r.getFullYear(), r.getMonth() + 3 * n, 1, 12));
					case "month": return x8(e, new Date(r.getFullYear(), r.getMonth() + n, 1, 12));
					case "week": return x8(e, new Date(r.getFullYear(), r.getMonth(), r.getDate() + 7 * n, 12));
				}
			}(o.value, c.value, e));
		}
		let x = A(() => o.value === "custom" || c.value.from === x8(o.value, a.value).from), te = (e) => b8(e).toLocaleDateString();
		function ne(e) {
			return b8(`${e}-01`).toLocaleDateString(void 0, {
				month: "long",
				year: "numeric"
			});
		}
		let re = A(() => {
			let e = b8(c.value.from);
			switch (o.value) {
				case "year": return String(e.getFullYear());
				case "quarter": return y("rechnungswerk", "{quarter}. Quartal {year}", {
					quarter: String(C8(e)),
					year: String(e.getFullYear())
				});
				case "month": return ne(c.value.from.slice(0, 7));
				case "week": {
					let { week: t, year: n } = S8(e);
					return y("rechnungswerk", "KW {week}/{year}", {
						week: String(t),
						year: String(n)
					});
				}
				default: return "";
			}
		}), S = A(() => `${te(c.value.from)} – ${te(c.value.to)}`), w = A(() => s.value === "payment" ? y("rechnungswerk", "Was im Zeitraum bezahlt wurde (Ist-Versteuerung, EÜR).") : y("rechnungswerk", "Was im Zeitraum in Rechnung gestellt wurde, Stornos abgezogen.")), ie = A(() => s.value === "payment" ? y("rechnungswerk", "In diesem Zeitraum ist keine Rechnung als bezahlt markiert.") : y("rechnungswerk", "In diesem Zeitraum wurde keine Rechnung festgeschrieben.")), ae = 0;
		async function oe() {
			let e = g.value;
			if (e === null) return;
			let t = ++ae;
			p.value = !0, h.value = "";
			try {
				let n = await _8(e);
				t === ae && (f.value = n);
			} catch (e) {
				t === ae && (f.value = null, h.value = e.message ?? y("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				t === ae && (p.value = !1);
			}
		}
		yn(async () => {
			try {
				await i.fetch();
			} catch {}
			let e = i.settings?.today;
			e && (a.value = b8(e), o.value !== "custom" && (c.value = x8(o.value, a.value))), C(g, oe), await oe();
		});
		function se(e) {
			g.value !== null && v8(e, g.value);
		}
		return (e, i) => (Y(), V("div", w8, [
			D("div", T8, [D("h2", null, W(H(y)("rechnungswerk", "Auswertung")), 1), L(H(m), {
				menuName: H(y)("rechnungswerk", "Exportieren"),
				disabled: !v.value
			}, {
				icon: j(() => [L(Of, { size: 20 })]),
				default: j(() => [L(H(ge), {
					closeAfterClick: !0,
					onClick: i[0] ||= (e) => se("csv")
				}, {
					icon: j(() => [L(u8, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Als CSV")), 1)]),
					_: 1
				}), L(H(ge), {
					closeAfterClick: !0,
					onClick: i[1] ||= (e) => se("pdf")
				}, {
					icon: j(() => [L(h8, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Als PDF")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, ["menuName", "disabled"])]),
			D("div", E8, [
				D("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": H(y)("rechnungswerk", "Zeitraum")
				}, [(Y(), V(P, null, l(t, (e) => D("button", {
					key: e.key,
					type: "button",
					class: K(["rw-seg__btn", { active: o.value === e.key }]),
					"aria-pressed": o.value === e.key,
					onClick: (t) => ee(e.key)
				}, W(H(y)("rechnungswerk", e.label)), 11, O8)), 64))], 8, D8),
				D("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": H(y)("rechnungswerk", "Grundlage")
				}, [(Y(), V(P, null, l(n, (e) => D("button", {
					key: e.key,
					type: "button",
					class: K(["rw-seg__btn", { active: s.value === e.key }]),
					"aria-pressed": s.value === e.key,
					onClick: (t) => s.value = e.key
				}, W(H(y)("rechnungswerk", e.label)), 11, A8)), 64))], 8, k8),
				o.value === "custom" ? (Y(), V("div", j8, [
					X(D("input", {
						"onUpdate:modelValue": i[2] ||= (e) => u.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": H(y)("rechnungswerk", "Von")
					}, null, 8, M8), [[E, u.value]]),
					i[7] ||= D("span", null, "–", -1),
					X(D("input", {
						"onUpdate:modelValue": i[3] ||= (e) => d.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": H(y)("rechnungswerk", "Bis")
					}, null, 8, N8), [[E, d.value]])
				])) : (Y(), V("div", P8, [
					L(H(J), {
						variant: "tertiary",
						"aria-label": H(y)("rechnungswerk", "Vorheriger Zeitraum"),
						title: H(y)("rechnungswerk", "Vorheriger Zeitraum"),
						onClick: i[4] ||= (e) => b(-1)
					}, {
						icon: j(() => [L(e8, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					D("div", F8, [D("span", I8, W(re.value), 1), D("span", L8, W(S.value), 1)]),
					L(H(J), {
						variant: "tertiary",
						"aria-label": H(y)("rechnungswerk", "Nächster Zeitraum"),
						title: H(y)("rechnungswerk", "Nächster Zeitraum"),
						onClick: i[5] ||= (e) => b(1)
					}, {
						icon: j(() => [L(a8, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					x.value ? q("", !0) : (Y(), z(H(J), {
						key: 0,
						variant: "tertiary",
						onClick: i[6] ||= (e) => ee(o.value)
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Heute")), 1)]),
						_: 1
					}))
				]))
			]),
			D("p", R8, W(w.value), 1),
			s.value === "payment" ? (Y(), z(H(Q), {
				key: 0,
				type: "info",
				text: H(y)("rechnungswerk", "Hier zählen nur Rechnungen, die als bezahlt markiert sind. Ohne gepflegtes Zahldatum fehlt eine Rechnung in dieser Ansicht.")
			}, null, 8, ["text"])) : q("", !0),
			_.value ? (Y(), z(H(Q), {
				key: 1,
				type: "warning",
				text: H(y)("rechnungswerk", "Der Beginn des Zeitraums liegt nach seinem Ende.")
			}, null, 8, ["text"])) : q("", !0),
			h.value ? (Y(), z(H(Q), {
				key: 2,
				type: "error",
				text: h.value
			}, null, 8, ["text"])) : q("", !0),
			p.value && !f.value ? (Y(), z(H(Ce), {
				key: 3,
				size: 44,
				class: "rw-report-loading"
			})) : q("", !0),
			f.value ? (Y(), V(P, { key: 4 }, [D("div", {
				class: K(["rw-kpis", { "rw-report--stale": p.value || _.value }]),
				"aria-busy": p.value
			}, [
				D("div", ex, [D("div", tx, W(H(y)("rechnungswerk", "Netto")), 1), D("div", nx, W(H($)(f.value.totals.netCents)), 1)]),
				D("div", rx, [D("div", ix, W(H(y)("rechnungswerk", "USt")), 1), D("div", ax, W(H($)(f.value.totals.taxCents)), 1)]),
				D("div", ox, [D("div", sx, W(H(y)("rechnungswerk", "Brutto")), 1), D("div", cx, W(H($)(f.value.totals.grossCents)), 1)]),
				D("div", lx, [D("div", ux, W(H(y)("rechnungswerk", "Belege")), 1), D("div", dx, W(f.value.totals.count), 1)])
			], 10, z8), f.value.rows.length === 0 ? (Y(), z(H(be), {
				key: 0,
				name: H(y)("rechnungswerk", "Keine Belege im Zeitraum."),
				description: ie.value
			}, {
				icon: j(() => [L(xs, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : (Y(), V("div", {
				key: 1,
				class: K({ "rw-report--stale": p.value || _.value }),
				"aria-busy": p.value
			}, [
				D("section", px, [D("h3", null, W(H(y)("rechnungswerk", "Nach Steuersatz")), 1), D("div", mx, [D("table", hx, [D("thead", null, [D("tr", null, [
					D("th", null, W(H(y)("rechnungswerk", "Steuerfall")), 1),
					D("th", gx, W(H(y)("rechnungswerk", "Netto")), 1),
					D("th", _x, W(H(y)("rechnungswerk", "USt")), 1),
					D("th", vx, W(H(y)("rechnungswerk", "Brutto")), 1)
				])]), D("tbody", null, [(Y(!0), V(P, null, l(f.value.taxGroups, (e) => (Y(), V("tr", { key: `${e.category}:${e.rateBp}` }, [
					D("td", null, W(e.label), 1),
					D("td", yx, W(H($)(e.netCents)), 1),
					D("td", bx, W(H($)(e.taxCents)), 1),
					D("td", xx, W(H($)(e.netCents + e.taxCents)), 1)
				]))), 128)), D("tr", Sx, [
					D("td", null, W(H(y)("rechnungswerk", "Summe")), 1),
					D("td", Cx, W(H($)(f.value.totals.netCents)), 1),
					D("td", wx, W(H($)(f.value.totals.taxCents)), 1),
					D("td", Tx, W(H($)(f.value.totals.grossCents)), 1)
				])])])])]),
				f.value.months.length > 1 ? (Y(), V("section", Ex, [D("h3", null, W(H(y)("rechnungswerk", "Nach Monat")), 1), D("div", Dx, [D("table", Ox, [D("thead", null, [D("tr", null, [
					D("th", null, W(H(y)("rechnungswerk", "Monat")), 1),
					D("th", kx, W(H(y)("rechnungswerk", "Belege")), 1),
					D("th", Ax, W(H(y)("rechnungswerk", "Netto")), 1),
					D("th", jx, W(H(y)("rechnungswerk", "USt")), 1),
					D("th", Mx, W(H(y)("rechnungswerk", "Brutto")), 1)
				])]), D("tbody", null, [(Y(!0), V(P, null, l(f.value.months, (e) => (Y(), V("tr", { key: e.month }, [
					D("td", null, W(ne(e.month)), 1),
					D("td", Nx, W(e.count), 1),
					D("td", Px, W(H($)(e.netCents)), 1),
					D("td", Fx, W(H($)(e.taxCents)), 1),
					D("td", Ix, W(H($)(e.grossCents)), 1)
				]))), 128))])])])])) : q("", !0),
				D("section", Lx, [D("h3", null, W(H(y)("rechnungswerk", "Belege")), 1), D("div", Rx, [D("table", zx, [D("thead", null, [D("tr", null, [
					D("th", null, W(s.value === "payment" ? H(y)("rechnungswerk", "Zahldatum") : H(y)("rechnungswerk", "Rechnungsdatum")), 1),
					D("th", null, W(H(y)("rechnungswerk", "Nummer")), 1),
					D("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
					D("th", e5, W(H(y)("rechnungswerk", "Netto")), 1),
					D("th", t5, W(H(y)("rechnungswerk", "USt")), 1),
					D("th", n5, W(H(y)("rechnungswerk", "Brutto")), 1)
				])]), D("tbody", null, [(Y(!0), V(P, null, l(f.value.rows, (e) => (Y(), V("tr", {
					key: e.id,
					class: "rw-row-clickable",
					onClick: (t) => function(e) {
						r.push({
							name: "invoice-detail",
							params: { id: String(e) }
						});
					}(e.id)
				}, [
					D("td", null, W(te(e.date)), 1),
					D("td", null, [
						B(W(e.number) + " ", 1),
						e.billingKind === "partial" ? (Y(), V("span", i5, W(H(y)("rechnungswerk", "Abschlag")), 1)) : e.billingKind === "final" ? (Y(), V("span", a5, W(H(y)("rechnungswerk", "Schlussrechnung")), 1)) : q("", !0),
						e.invoiceType === "cancellation" ? (Y(), V("span", o5, W(H(y)("rechnungswerk", "Storno")), 1)) : e.status === "cancelled" ? (Y(), V("span", s5, W(H(y)("rechnungswerk", "Storniert")), 1)) : q("", !0),
						e.billingKind === "partial" && s.value !== "payment" ? (Y(), V("div", c5, W(H(y)("rechnungswerk", "zählt am Zahlungstag")), 1)) : q("", !0)
					]),
					D("td", null, [B(W(e.recipientName ?? "—") + " ", 1), e.taxLabel ? (Y(), V("div", l5, W(e.taxLabel), 1)) : q("", !0)]),
					D("td", u5, W(H($)(e.netCents)), 1),
					D("td", d5, W(H($)(e.taxCents)), 1),
					D("td", f5, W(H($)(e.grossCents)), 1)
				], 8, r5))), 128))])])])])
			], 10, fx))], 64)) : q("", !0)
		]));
	}
}), 
// src/components/ProductEditModal.vue?vue&type=script&setup=true&lang.ts
m5 = { class: "product-modal" }, h5 = { class: "field" }, g5 = { class: "field" }, _5 = { class: "field-row" }, v5 = { class: "field" }, y5 = ["value"], b5 = { class: "field" }, x5 = { class: "field" }, S5 = ["value"], C5 = { class: "field" }, w5 = ["placeholder"], T5 = { class: "hint" }, E5 = { class: "actions" }, 
// src/components/ProductEditModal.vue
D5 = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "ProductEditModal",
	props: {
		open: { type: Boolean },
		product: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let n = km(), r = e, i = t, a = T(null), o = Rt({
			name: "",
			description: "",
			defaultUnitCode: "C62",
			defaultUnitLabel: "",
			defaultTaxRateBp: 1900
		}), s = T("0,00");
		function c() {
			ef(s.value) !== null && (s.value = cf(lf(s.value)));
		}
		let u = A(() => r.product ? y("rechnungswerk", "Produkt bearbeiten") : y("rechnungswerk", "Produkt anlegen")), d = A(() => o.name.trim() !== "");
		C(() => r.open, (e) => {
			if (!e) return;
			let t = r.product;
			o.name = t?.name ?? "", o.description = t?.description ?? "", o.defaultUnitCode = t?.defaultUnitCode ?? "C62", o.defaultUnitLabel = t?.defaultUnitLabel ?? "", o.defaultTaxRateBp = t?.defaultTaxRateBp ?? 1900, s.value = cf(t?.defaultPriceE4 ?? 0), kt(() => a.value?.focus());
		}, { immediate: !0 });
		function f() {
			d.value && i("save", {
				name: o.name.trim(),
				description: o.description.trim() === "" ? null : o.description.trim(),
				defaultUnitCode: o.defaultUnitCode,
				defaultUnitLabel: o.defaultUnitLabel.trim() === "" ? null : o.defaultUnitLabel.trim(),
				defaultPriceInput: s.value,
				defaultTaxRateBp: o.defaultTaxRateBp
			});
		}
		return (t, r) => e.open ? (Y(), z(H(vn), {
			key: 0,
			name: u.value,
			onKeydown: r[7] ||= ie((e) => H(Cl)(e, () => t.$emit("close")), ["esc"]),
			onClose: r[8] ||= (e) => t.$emit("close")
		}, {
			default: j(() => [D("div", m5, [
				D("h2", null, W(u.value), 1),
				D("label", h5, [D("span", null, W(H(y)("rechnungswerk", "Name")) + " *", 1), X(D("input", {
					ref_key: "nameInput",
					ref: a,
					"onUpdate:modelValue": r[0] ||= (e) => o.name = e,
					class: "input",
					type: "text"
				}, null, 512), [[E, o.name]])]),
				D("label", g5, [D("span", null, W(H(y)("rechnungswerk", "Beschreibung")), 1), X(D("textarea", {
					"onUpdate:modelValue": r[1] ||= (e) => o.description = e,
					class: "input",
					rows: "2"
				}, null, 512), [[E, o.description]])]),
				D("div", _5, [
					D("label", v5, [D("span", null, W(H(y)("rechnungswerk", "Einheit")), 1), X(D("select", {
						"onUpdate:modelValue": r[2] ||= (e) => o.defaultUnitCode = e,
						class: "input"
					}, [(Y(!0), V(P, null, l(H(fm), (e) => (Y(), V("option", {
						key: e,
						value: e
					}, W(H(y)("rechnungswerk", H(pm)[e])), 9, y5))), 128))], 512), [[x, o.defaultUnitCode]])]),
					D("label", b5, [D("span", null, W(H(y)("rechnungswerk", "Standard-Preis (€)")), 1), X(D("input", {
						"onUpdate:modelValue": r[3] ||= (e) => s.value = e,
						class: "input",
						type: "text",
						inputmode: "decimal",
						onBlur: c
					}, null, 544), [[E, s.value]])]),
					D("label", x5, [D("span", null, W(H(y)("rechnungswerk", "USt-Satz")), 1), X(D("select", {
						"onUpdate:modelValue": r[4] ||= (e) => o.defaultTaxRateBp = e,
						class: "input"
					}, [(Y(!0), V(P, null, l(H(n).rateOptions(o.defaultTaxRateBp), (e) => (Y(), V("option", {
						key: e.rateBp,
						value: e.rateBp
					}, W(H(df)(e.rateBp)), 9, S5))), 128))], 512), [[
						x,
						o.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])
				]),
				D("label", C5, [
					D("span", null, W(H(y)("rechnungswerk", "Eigene Einheit (optional)")), 1),
					X(D("input", {
						"onUpdate:modelValue": r[5] ||= (e) => o.defaultUnitLabel = e,
						class: "input",
						type: "text",
						maxlength: "64",
						placeholder: H(y)("rechnungswerk", "z. B. Personen, Sitzung")
					}, null, 8, w5), [[E, o.defaultUnitLabel]]),
					D("span", T5, W(H(y)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF. In der E-Rechnung wird die Einheit generisch (Stück) abgebildet, damit sie gültig bleibt.")), 1)
				]),
				D("div", E5, [L(H(J), { onClick: r[6] ||= (e) => t.$emit("close") }, {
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
}), [["__scopeId", "data-v-03ba6684"]]), 
// src/views/ProductsView.vue?vue&type=script&setup=true&lang.ts
O5 = { class: "rw-view" }, k5 = { class: "rw-view__head" }, A5 = {
	key: 2,
	class: "rw-table-wrap"
}, j5 = { class: "rw-table" }, M5 = { class: "num" }, N5 = { class: "num" }, P5 = ["onClick"], F5 = {
	key: 0,
	class: "rw-muted"
}, I5 = { class: "num" }, L5 = { class: "num" }, R5 = { class: "rw-col-actions" }, z5 = { class: "rw-actions" }, e7 = /*@__PURE__*/ U({
	__name: "ProductsView",
	setup(e) {
		let t = ly(), n = T(!1), r = T(null), i = T(null), a = T("");
		function o(e, t) {
			let n = e.message ?? t;
			a.value = n, console.error("[rechnungswerk] products:", e);
		}
		yn(() => {
			t.fetchAll().catch((e) => o(e, y("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function s() {
			r.value = null, n.value = !0;
		}
		async function c(e) {
			a.value = "";
			try {
				r.value ? await t.update(r.value.id, e) : await t.create(e), n.value = !1;
			} catch (e) {
				o(e, y("rechnungswerk", "Speichern fehlgeschlagen"));
			}
		}
		async function u() {
			let e = i.value;
			if (i.value = null, e) {
				a.value = "";
				try {
					await t.remove(e.id);
				} catch (e) {
					o(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, o) => (Y(), V("div", O5, [
			D("div", k5, [D("h2", null, W(H(y)("rechnungswerk", "Produkte")), 1), L(H(J), {
				variant: "primary",
				onClick: s
			}, {
				icon: j(() => [L(Cf, { size: 20 })]),
				default: j(() => [B(" " + W(H(y)("rechnungswerk", "Produkt anlegen")), 1)]),
				_: 1
			})]),
			a.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: a.value
			}, null, 8, ["text"])) : q("", !0),
			!H(t).loading && H(t).products.length === 0 ? (Y(), z(H(be), {
				key: 1,
				name: H(y)("rechnungswerk", "Noch keine Produkte"),
				description: H(y)("rechnungswerk", "Pflege wiederkehrende Leistungen, um sie schnell in Rechnungen zu übernehmen.")
			}, {
				icon: j(() => [L(os, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(t).products.length > 0 ? (Y(), V("div", A5, [D("table", j5, [D("thead", null, [D("tr", null, [
				D("th", null, W(H(y)("rechnungswerk", "Name")), 1),
				D("th", null, W(H(y)("rechnungswerk", "Einheit")), 1),
				D("th", M5, W(H(y)("rechnungswerk", "Preis")), 1),
				D("th", N5, W(H(y)("rechnungswerk", "USt")), 1),
				o[2] ||= D("th", { class: "num" }, null, -1)
			])]), D("tbody", null, [(Y(!0), V(P, null, l(H(t).products, (e) => (Y(), V("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => function(e) {
					r.value = e, n.value = !0;
				}(e)
			}, [
				D("td", null, [B(W(e.name) + " ", 1), e.description ? (Y(), V("div", F5, W(e.description), 1)) : q("", !0)]),
				D("td", null, W(e.defaultUnitLabel || H(y)("rechnungswerk", ((e) => pm[e] ?? e)(e.defaultUnitCode))), 1),
				D("td", I5, W(H(uf)(e.defaultPriceE4)), 1),
				D("td", L5, W(H(df)(e.defaultTaxRateBp)), 1),
				D("td", R5, [D("div", z5, [L(H(J), {
					variant: "tertiary",
					"aria-label": H(y)("rechnungswerk", "Löschen"),
					title: H(y)("rechnungswerk", "Löschen"),
					onClick: F((t) => function(e) {
						i.value = e;
					}(e), ["stop"])
				}, {
					icon: j(() => [L(Ph, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, P5))), 128))])])])) : q("", !0),
			L(D5, {
				open: n.value,
				product: r.value,
				saving: H(t).loading,
				onClose: o[0] ||= (e) => n.value = !1,
				onSave: c
			}, null, 8, [
				"open",
				"product",
				"saving"
			]),
			L(Ld, {
				open: i.value !== null,
				name: H(y)("rechnungswerk", "Produkt löschen"),
				message: i.value ? H(y)("rechnungswerk", "„{name}“ wirklich löschen?", { name: i.value.name }) : "",
				confirmLabel: H(y)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: o[1] ||= (e) => i.value = null,
				onConfirm: u
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), 
// node_modules/vue-material-design-icons/StarOutline.vue
t7 = {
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
}, n7 = ["aria-hidden", "aria-label"], r7 = [
	"fill",
	"width",
	"height"
], i7 = { key: 0 }, a7 = /*#__PURE__*/ Z(t7, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon star-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", i7, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z" }, null, -1)], 8, r7))], 16, n7);
}]]), 
// src/components/TextSnippetEditModal.vue?vue&type=script&setup=true&lang.ts
o7 = { class: "snippet-modal" }, s7 = { class: "field" }, c7 = ["placeholder"], l7 = { class: "field-row" }, u7 = { class: "field" }, d7 = ["value"], f7 = { class: "field" }, p7 = ["value"], m7 = { class: "field" }, h7 = { class: "hint" }, g7 = { class: "actions" }, 
// src/components/TextSnippetEditModal.vue
_7 = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "TextSnippetEditModal",
	props: {
		open: { type: Boolean },
		snippet: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let n = ["invoice", "quote"], r = ["opening", "closing"], i = e, a = t, o = T(null), s = Rt({
			label: "",
			docType: "invoice",
			slot: "opening",
			content: "",
			isDefault: !1
		}), c = A(() => i.snippet ? y("rechnungswerk", "Textbaustein bearbeiten") : y("rechnungswerk", "Textbaustein anlegen")), u = A(() => s.label.trim() !== "");
		C(() => i.open, (e) => {
			if (!e) return;
			let t = i.snippet;
			s.label = t?.label ?? "", s.docType = t?.docType ?? "invoice", s.slot = t?.slot ?? "opening", s.content = t?.content ?? "", s.isDefault = t?.isDefault ?? !1, kt(() => o.value?.focus());
		}, { immediate: !0 });
		function d() {
			u.value && a("save", {
				label: s.label.trim(),
				docType: s.docType,
				slot: s.slot,
				content: s.content.trim() === "" ? null : s.content,
				isDefault: s.isDefault
			});
		}
		return (t, i) => e.open ? (Y(), z(H(vn), {
			key: 0,
			name: c.value,
			onKeydown: i[6] ||= ie((e) => H(Cl)(e, () => t.$emit("close")), ["esc"]),
			onClose: i[7] ||= (e) => t.$emit("close")
		}, {
			default: j(() => [D("div", o7, [
				D("h2", null, W(c.value), 1),
				D("label", s7, [D("span", null, W(H(y)("rechnungswerk", "Name")) + " *", 1), X(D("input", {
					ref_key: "nameInput",
					ref: o,
					"onUpdate:modelValue": i[0] ||= (e) => s.label = e,
					class: "input",
					type: "text",
					placeholder: H(y)("rechnungswerk", "z. B. Neukunde, Mahnfreundlich")
				}, null, 8, c7), [[E, s.label]])]),
				D("div", l7, [D("label", u7, [D("span", null, W(H(y)("rechnungswerk", "Dokument")), 1), X(D("select", {
					"onUpdate:modelValue": i[1] ||= (e) => s.docType = e,
					class: "input"
				}, [(Y(), V(P, null, l(n, (e) => D("option", {
					key: e,
					value: e
				}, W(H(y)("rechnungswerk", H(gm)[e])), 9, d7)), 64))], 512), [[x, s.docType]])]), D("label", f7, [D("span", null, W(H(y)("rechnungswerk", "Textbereich")), 1), X(D("select", {
					"onUpdate:modelValue": i[2] ||= (e) => s.slot = e,
					class: "input"
				}, [(Y(), V(P, null, l(r, (e) => D("option", {
					key: e,
					value: e
				}, W(H(y)("rechnungswerk", H(_m)[e])), 9, p7)), 64))], 512), [[x, s.slot]])])]),
				D("label", m7, [D("span", null, W(H(y)("rechnungswerk", "Text")), 1), X(D("textarea", {
					"onUpdate:modelValue": i[3] ||= (e) => s.content = e,
					class: "input",
					rows: "6"
				}, null, 512), [[E, s.content]])]),
				L(H(nt), {
					modelValue: s.isDefault,
					"onUpdate:modelValue": i[4] ||= (e) => s.isDefault = e
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Als Standard für neue Dokumente verwenden")), 1)]),
					_: 1
				}, 8, ["modelValue"]),
				D("p", h7, W(H(y)("rechnungswerk", "Der Standard-Baustein füllt neue Dokumente dieses Typs automatisch vor. Je Dokument und Textbereich gibt es genau einen Standard.")), 1),
				D("div", g7, [L(H(J), { onClick: i[5] ||= (e) => t.$emit("close") }, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(H(J), {
					variant: "primary",
					disabled: e.saving || !u.value,
					onClick: d
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : q("", !0);
	}
}), [["__scopeId", "data-v-b60fbea6"]]), 
// src/views/TextSnippetsView.vue?vue&type=script&setup=true&lang.ts
v7 = { class: "rw-view" }, y7 = { class: "rw-view__head" }, b7 = { class: "rw-muted rw-intro" }, x7 = {
	key: 2,
	class: "rw-snippet-groups"
}, S7 = { class: "rw-snippet-group__head" }, C7 = { class: "rw-table-wrap" }, w7 = { class: "rw-table" }, T7 = ["onClick"], E7 = {
	key: 0,
	class: "rw-muted rw-snippet-content"
}, D7 = { class: "rw-snippet-actions" }, O7 = { class: "rw-actions" }, 
// src/views/TextSnippetsView.vue
k7 = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "TextSnippetsView",
	setup(e) {
		let t = py(), n = ["invoice", "quote"], r = ["opening", "closing"], i = A(() => {
			let e = [];
			for (let i of n) for (let n of r) {
				let r = t.snippets.filter((e) => e.docType === i && e.slot === n).sort((e, t) => Number(t.isDefault) - Number(e.isDefault) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
				r.length > 0 && e.push({
					key: `${i}-${n}`,
					docType: i,
					slot: n,
					items: r
				});
			}
			return e;
		}), a = T(!1), o = T(null), s = T(null), c = T("");
		function u(e, t) {
			let n = e.message ?? t;
			c.value = n, console.error("[rechnungswerk] text-snippets:", e);
		}
		yn(() => {
			t.fetchAll().catch((e) => u(e, y("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function d() {
			o.value = null, a.value = !0;
		}
		async function f(e) {
			if (!e.isDefault) {
				c.value = "";
				try {
					await t.update(e.id, { isDefault: !0 });
				} catch (e) {
					u(e, y("rechnungswerk", "Speichern fehlgeschlagen"));
				}
			}
		}
		async function p(e) {
			c.value = "";
			try {
				o.value ? await t.update(o.value.id, e) : await t.create(e), a.value = !1;
			} catch (e) {
				u(e, y("rechnungswerk", "Speichern fehlgeschlagen"));
			}
		}
		async function m() {
			let e = s.value;
			if (s.value = null, e) {
				c.value = "";
				try {
					await t.remove(e.id);
				} catch (e) {
					u(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, n) => (Y(), V("div", v7, [
			D("div", y7, [D("h2", null, W(H(y)("rechnungswerk", "Textbausteine")), 1), L(H(J), {
				variant: "primary",
				onClick: d
			}, {
				icon: j(() => [L(Cf, { size: 20 })]),
				default: j(() => [B(" " + W(H(y)("rechnungswerk", "Textbaustein anlegen")), 1)]),
				_: 1
			})]),
			D("p", b7, W(H(y)("rechnungswerk", "Pflege wiederverwendbare Anrede-/Einleitungs- und Schlusstexte – getrennt für Rechnungen und Angebote. Beim Anlegen eines Dokuments füllt der jeweilige Standard-Baustein die Texte vor; weitere Bausteine lassen sich im Editor per Klick einfügen.")), 1),
			c.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: c.value
			}, null, 8, ["text"])) : q("", !0),
			!H(t).loading && H(t).snippets.length === 0 ? (Y(), z(H(be), {
				key: 1,
				name: H(y)("rechnungswerk", "Noch keine Textbausteine"),
				description: H(y)("rechnungswerk", "Lege wiederkehrende Einleitungs- und Schlusstexte an, um sie schnell in Dokumente zu übernehmen.")
			}, {
				icon: j(() => [L(ds, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(t).snippets.length > 0 ? (Y(), V("div", x7, [(Y(!0), V(P, null, l(i.value, (e) => (Y(), V("section", {
				key: e.key,
				class: "rw-snippet-group"
			}, [D("h3", S7, [
				B(W(H(y)("rechnungswerk", H(gm)[e.docType])) + " ", 1),
				n[2] ||= D("span", { class: "rw-snippet-group__sep" }, "–", -1),
				B(" " + W(H(y)("rechnungswerk", H(_m)[e.slot])), 1)
			]), D("div", C7, [D("table", w7, [D("tbody", null, [(Y(!0), V(P, null, l(e.items, (e) => (Y(), V("tr", {
				key: e.id,
				class: "rw-row-clickable rw-snippet-row",
				onClick: (t) => function(e) {
					o.value = e, a.value = !0;
				}(e)
			}, [D("td", null, [D("strong", null, W(e.label), 1), e.content ? (Y(), V("div", E7, W(e.content), 1)) : q("", !0)]), D("td", D7, [D("div", O7, [L(H(J), {
				variant: "tertiary",
				"aria-label": e.isDefault ? H(y)("rechnungswerk", "Standard-Vorlage") : H(y)("rechnungswerk", "Als Standard festlegen"),
				title: e.isDefault ? H(y)("rechnungswerk", "Standard-Vorlage") : H(y)("rechnungswerk", "Als Standard festlegen"),
				onClick: F((t) => f(e), ["stop"])
			}, {
				icon: j(() => [e.isDefault ? (Y(), z(ol, {
					key: 0,
					size: 20,
					class: "rw-star rw-star--active"
				})) : (Y(), z(a7, {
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
					s.value = e;
				}(e), ["stop"])
			}, {
				icon: j(() => [L(Ph, { size: 20 })]),
				_: 1
			}, 8, [
				"aria-label",
				"title",
				"onClick"
			])])])], 8, T7))), 128))])])])]))), 128))])) : q("", !0),
			L(_7, {
				open: a.value,
				snippet: o.value,
				saving: H(t).loading,
				onClose: n[0] ||= (e) => a.value = !1,
				onSave: p
			}, null, 8, [
				"open",
				"snippet",
				"saving"
			]),
			L(Ld, {
				open: s.value !== null,
				name: H(y)("rechnungswerk", "Textbaustein löschen"),
				message: s.value ? H(y)("rechnungswerk", "„{name}“ wirklich löschen?", { name: s.value.label }) : "",
				confirmLabel: H(y)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: n[1] ||= (e) => s.value = null,
				onConfirm: m
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-c438c8e2"]]), 
// node_modules/vue-material-design-icons/AccountArrowRight.vue
A7 = {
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
}, j7 = ["aria-hidden", "aria-label"], M7 = [
	"fill",
	"width",
	"height"
], N7 = { key: 0 }, P7 = /*#__PURE__*/ Z(A7, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon account-arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", N7, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14" }, null, -1)], 8, M7))], 16, j7);
}]]), 
// src/components/CustomerMandates.vue?vue&type=script&setup=true&lang.ts
F7 = { class: "rw-mandates" }, I7 = {
	key: 1,
	class: "rw-mandates__wrap"
}, L7 = { class: "rw-mandates__table" }, R7 = { class: "rw-mandates__muted" }, z7 = { class: "rw-mandates__iban" }, e9 = {
	key: 2,
	class: "rw-mandates__muted"
}, 
// src/components/CustomerMandates.vue
t9 = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "CustomerMandates",
	props: { customerId: {} },
	setup(e) {
		let t = e, n = T([]), r = T(!1), i = T(!1), a = T(""), o = T(null);
		async function s() {
			try {
				n.value = await P0(t.customerId), a.value = "";
			} catch (e) {
				a.value = e.message ?? y("rechnungswerk", "Mandate konnten nicht geladen werden.");
			} finally {
				r.value = !0;
			}
		}
		async function c() {
			let e = o.value;
			if (o.value = null, e !== null) {
				i.value = !0;
				try {
					await I0(e.id), await s();
				} catch (e) {
					a.value = e.message ?? y("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					i.value = !1;
				}
			}
		}
		return C(() => t.customerId, s), yn(s), (e, t) => (Y(), V("div", F7, [
			a.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: a.value
			}, null, 8, ["text"])) : q("", !0),
			n.value.length > 0 ? (Y(), V("div", I7, [D("table", L7, [D("thead", null, [D("tr", null, [
				D("th", null, W(H(y)("rechnungswerk", "Referenz")), 1),
				D("th", null, W(H(y)("rechnungswerk", "Art")), 1),
				D("th", null, W(H(y)("rechnungswerk", "Konto")), 1),
				D("th", null, W(H(y)("rechnungswerk", "Unterschrift")), 1),
				D("th", null, W(H(y)("rechnungswerk", "Status")), 1)
			])]), D("tbody", null, [(Y(!0), V(P, null, l(n.value, (e) => {
				var t;
				return Y(), V("tr", {
					key: e.id,
					class: K({ "rw-mandates__row--inactive": e.status !== "active" })
				}, [
					D("td", null, W(e.reference), 1),
					D("td", null, [B(W(e.scheme === "B2B" ? y("rechnungswerk", "Firmenlastschrift") : y("rechnungswerk", "Basislastschrift")) + " ", 1), D("div", R7, W(e.recurring ? H(y)("rechnungswerk", "wiederkehrend") : H(y)("rechnungswerk", "einmalig")), 1)]),
					D("td", null, [B(W(e.accountHolder) + " ", 1), D("div", z7, W(e.ibanMasked), 1)]),
					D("td", null, W(function(e) {
						let [t, n, r] = e.split("-").map(Number);
						return new Date(t, n - 1, r).toLocaleDateString();
					}(e.signedAt)), 1),
					D("td", null, [B(W((t = e.status) === "revoked" ? y("rechnungswerk", "Widerrufen") : t === "expired" ? y("rechnungswerk", "Abgelaufen") : t === "completed" ? y("rechnungswerk", "Beendet") : y("rechnungswerk", "Aktiv")) + " ", 1), e.status !== "revoked" && e.status !== "completed" ? (Y(), z(H(J), {
						key: 0,
						variant: "tertiary",
						disabled: i.value,
						onClick: (t) => o.value = e
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Widerrufen")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : q("", !0)])
				], 2);
			}), 128))])])])) : r.value ? (Y(), V("p", e9, W(H(y)("rechnungswerk", "Für diesen Kunden sind keine SEPA-Mandate hinterlegt.")), 1)) : q("", !0),
			L(Ld, {
				open: o.value !== null,
				name: H(y)("rechnungswerk", "Mandat widerrufen"),
				message: o.value ? H(y)("rechnungswerk", "Mandat {reference} widerrufen? Danach wird darüber nichts mehr eingezogen. Ein Widerruf lässt sich nicht rückgängig machen.", { reference: o.value.reference }) : "",
				confirmLabel: H(y)("rechnungswerk", "Widerrufen"),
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
}), [["__scopeId", "data-v-4c6d9efd"]]), 
// src/components/CustomerEditModal.vue?vue&type=script&setup=true&lang.ts
n9 = { class: "customer-modal" }, r9 = { class: "form-section" }, i9 = { class: "row" }, a9 = { class: "field" }, o9 = { class: "field" }, s9 = { class: "row" }, c9 = { class: "field" }, l9 = { class: "field" }, u9 = { class: "hint" }, d9 = { class: "form-section" }, f9 = { class: "field" }, p9 = ["placeholder"], m9 = { class: "hint" }, h9 = { class: "field" }, g9 = { class: "row" }, _9 = { class: "field" }, v9 = { class: "field" }, y9 = { class: "row" }, b9 = { class: "field" }, x9 = { class: "form-section" }, S9 = { class: "row" }, C9 = { class: "field" }, w9 = { class: "field" }, T9 = { class: "field" }, E9 = { class: "form-section" }, D9 = { class: "field" }, O9 = { class: "row" }, k9 = { class: "field" }, A9 = { class: "field" }, j9 = { class: "field" }, M9 = {
	key: 0,
	class: "form-section"
}, N9 = { class: "hint" }, P9 = { class: "form-section" }, F9 = { class: "row" }, I9 = { class: "field" }, L9 = { class: "field" }, R9 = { value: "" }, z9 = ["value"], eS = { class: "field" }, tS = { class: "actions" }, 
// src/components/CustomerEditModal.vue
nS = /*#__PURE__*/ Z(/*@__PURE__*/ U({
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
		let n = km(), r = xd(), i = e, a = t, o = T(null), s = () => ({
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
		}), c = Rt(s()), u = T(""), d = T(""), f = A(() => i.customer ? y("rechnungswerk", "Kunde bearbeiten") : y("rechnungswerk", "Kunde anlegen")), p = A(() => {
			let e = c.customerNumber.trim().toLowerCase();
			return e !== "" && (i.takenNumbers ?? []).includes(e);
		}), m = A(() => c.customerNumber.trim() !== "" && c.name.trim() !== "" && !p.value);
		C(() => i.open, (e) => {
			if (!e) return;
			let t = i.customer;
			Object.assign(c, s()), t ? (c.customerNumber = t.customerNumber ?? "", c.name = t.name ?? "", c.vatId = t.vatId ?? "", c.supplierNumber = t.supplierNumber ?? "", c.addressAddition = t.addressAddition ?? "", c.address = t.address ?? "", c.postalCode = t.postalCode ?? "", c.city = t.city ?? "", c.country = t.country ?? "DE", c.contactPerson = t.contactPerson ?? "", c.phone = t.phone ?? "", c.email = t.email ?? "", c.bankAccountHolder = t.bankAccountHolder ?? "", c.iban = t.iban ?? "", c.bic = t.bic ?? "", c.bankName = t.bankName ?? "", c.note = t.note ?? "", u.value = t.defaultPaymentTermDays == null ? "" : String(t.defaultPaymentTermDays), d.value = t.defaultTaxRateBp == null ? "" : String(t.defaultTaxRateBp)) : i.prefill && Object.assign(c, {
				...s(),
				...function(e) {
					let t = {};
					for (let [n, r] of Object.entries(e)) typeof r == "string" && (t[n] = r);
					return t;
				}(i.prefill)
			}), kt(() => o.value?.focus());
		}, { immediate: !0 });
		function h(e) {
			let t = e.trim();
			return t === "" ? null : t;
		}
		function g() {
			m.value && a("save", {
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
				defaultPaymentTermDays: String(u.value).trim() === "" ? null : Math.max(0, Number(u.value)),
				defaultTaxRateBp: d.value === "" ? null : Number(d.value),
				note: h(c.note)
			});
		}
		return (t, i) => e.open ? (Y(), z(H(vn), {
			key: 0,
			name: f.value,
			onKeydown: i[20] ||= ie((e) => H(Cl)(e, () => t.$emit("close")), ["esc"]),
			onClose: i[21] ||= (e) => t.$emit("close")
		}, {
			default: j(() => [D("div", n9, [
				D("h2", null, W(f.value), 1),
				D("div", r9, [
					D("h3", null, W(H(y)("rechnungswerk", "Stammdaten")), 1),
					D("div", i9, [D("label", a9, [D("span", null, W(H(y)("rechnungswerk", "Kundennr.")) + " *", 1), X(D("input", {
						ref_key: "numberInput",
						ref: o,
						"onUpdate:modelValue": i[0] ||= (e) => c.customerNumber = e,
						class: "input",
						type: "text"
					}, null, 512), [[E, c.customerNumber]])]), D("label", o9, [D("span", null, W(H(y)("rechnungswerk", "Name / Firma")) + " *", 1), X(D("input", {
						"onUpdate:modelValue": i[1] ||= (e) => c.name = e,
						class: "input",
						type: "text"
					}, null, 512), [[E, c.name]])])]),
					p.value ? (Y(), z(H(Q), {
						key: 0,
						type: "error",
						text: H(y)("rechnungswerk", "Die Kundennummer {number} ist bereits vergeben. Bitte eine andere wählen.", { number: c.customerNumber.trim() })
					}, null, 8, ["text"])) : q("", !0),
					D("div", s9, [D("label", c9, [D("span", null, W(H(y)("rechnungswerk", "USt-IdNr.")), 1), X(D("input", {
						"onUpdate:modelValue": i[2] ||= (e) => c.vatId = e,
						class: "input",
						type: "text"
					}, null, 512), [[E, c.vatId]])]), D("label", l9, [
						D("span", null, W(H(y)("rechnungswerk", "Lieferantennummer")), 1),
						X(D("input", {
							"onUpdate:modelValue": i[3] ||= (e) => c.supplierNumber = e,
							class: "input",
							type: "text"
						}, null, 512), [[E, c.supplierNumber]]),
						D("span", u9, W(H(y)("rechnungswerk", "Die Nummer, unter der dieser Kunde uns als Lieferanten führt. Erscheint auf Rechnung und Angebot und in der E-Rechnung.")), 1)
					])])
				]),
				D("div", d9, [
					D("h3", null, W(H(y)("rechnungswerk", "Anschrift")), 1),
					D("label", f9, [
						D("span", null, W(H(y)("rechnungswerk", "Adresszusatz")), 1),
						X(D("input", {
							"onUpdate:modelValue": i[4] ||= (e) => c.addressAddition = e,
							class: "input",
							type: "text",
							placeholder: H(y)("rechnungswerk", "z. Hd. Frau Meyer, Gebäude B, c/o\xA0…")
						}, null, 8, p9), [[E, c.addressAddition]]),
						D("span", m9, W(H(y)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					]),
					D("label", h9, [D("span", null, W(H(y)("rechnungswerk", "Straße & Hausnummer")), 1), X(D("input", {
						"onUpdate:modelValue": i[5] ||= (e) => c.address = e,
						class: "input",
						type: "text"
					}, null, 512), [[E, c.address]])]),
					D("div", g9, [D("label", _9, [D("span", null, W(H(y)("rechnungswerk", "PLZ")), 1), X(D("input", {
						"onUpdate:modelValue": i[6] ||= (e) => c.postalCode = e,
						class: "input",
						type: "text"
					}, null, 512), [[E, c.postalCode]])]), D("label", v9, [D("span", null, W(H(y)("rechnungswerk", "Ort")), 1), X(D("input", {
						"onUpdate:modelValue": i[7] ||= (e) => c.city = e,
						class: "input",
						type: "text"
					}, null, 512), [[E, c.city]])])]),
					D("div", y9, [D("label", b9, [D("span", null, W(H(y)("rechnungswerk", "Land")), 1), L(Ng, {
						modelValue: c.country,
						"onUpdate:modelValue": i[8] ||= (e) => c.country = e,
						selectClass: "input"
					}, null, 8, ["modelValue"])])])
				]),
				D("div", x9, [
					D("h3", null, W(H(y)("rechnungswerk", "Ansprechpartner & Kontakt")), 1),
					D("div", S9, [D("label", C9, [D("span", null, W(H(y)("rechnungswerk", "Ansprechpartner")), 1), X(D("input", {
						"onUpdate:modelValue": i[9] ||= (e) => c.contactPerson = e,
						class: "input",
						type: "text"
					}, null, 512), [[E, c.contactPerson]])]), D("label", w9, [D("span", null, W(H(y)("rechnungswerk", "Telefon")), 1), X(D("input", {
						"onUpdate:modelValue": i[10] ||= (e) => c.phone = e,
						class: "input",
						type: "text"
					}, null, 512), [[E, c.phone]])])]),
					D("label", T9, [D("span", null, W(H(y)("rechnungswerk", "E-Mail (für Rechnungsversand)")), 1), X(D("input", {
						"onUpdate:modelValue": i[11] ||= (e) => c.email = e,
						class: "input",
						type: "email"
					}, null, 512), [[E, c.email]])])
				]),
				D("div", E9, [
					D("h3", null, W(H(y)("rechnungswerk", "Bankverbindung")), 1),
					D("label", D9, [D("span", null, W(H(y)("rechnungswerk", "Kontoinhaber")), 1), X(D("input", {
						"onUpdate:modelValue": i[12] ||= (e) => c.bankAccountHolder = e,
						class: "input",
						type: "text"
					}, null, 512), [[E, c.bankAccountHolder]])]),
					D("div", O9, [D("label", k9, [D("span", null, W(H(y)("rechnungswerk", "IBAN")), 1), X(D("input", {
						"onUpdate:modelValue": i[13] ||= (e) => c.iban = e,
						class: "input",
						type: "text"
					}, null, 512), [[E, c.iban]])]), D("label", A9, [D("span", null, W(H(y)("rechnungswerk", "BIC")), 1), X(D("input", {
						"onUpdate:modelValue": i[14] ||= (e) => c.bic = e,
						class: "input",
						type: "text"
					}, null, 512), [[E, c.bic]])])]),
					D("label", j9, [D("span", null, W(H(y)("rechnungswerk", "Bank")), 1), X(D("input", {
						"onUpdate:modelValue": i[15] ||= (e) => c.bankName = e,
						class: "input",
						type: "text"
					}, null, 512), [[E, c.bankName]])])
				]),
				e.customer && H(r) ? (Y(), V("div", M9, [
					D("h3", null, W(H(y)("rechnungswerk", "SEPA-Mandate")), 1),
					D("p", N9, W(H(y)("rechnungswerk", "Mandate kommen über die Schnittstelle herein. Hier lassen sie sich ansehen und widerrufen.")), 1),
					L(t9, { customerId: e.customer.id }, null, 8, ["customerId"])
				])) : q("", !0),
				D("div", P9, [
					D("h3", null, W(H(y)("rechnungswerk", "Vorgaben für neue Rechnungen")), 1),
					D("div", F9, [D("label", I9, [D("span", null, W(H(y)("rechnungswerk", "Zahlungsziel (Tage)")), 1), X(D("input", {
						"onUpdate:modelValue": i[16] ||= (e) => u.value = e,
						class: "input",
						type: "number",
						min: "0",
						inputmode: "numeric"
					}, null, 512), [[E, u.value]])]), D("label", L9, [D("span", null, W(H(y)("rechnungswerk", "Standard-Steuersatz")), 1), X(D("select", {
						"onUpdate:modelValue": i[17] ||= (e) => d.value = e,
						class: "input"
					}, [D("option", R9, W(H(y)("rechnungswerk", "— keine Vorgabe —")), 1), (Y(!0), V(P, null, l(H(n).rateOptions(d.value === "" ? null : Number(d.value)), (e) => (Y(), V("option", {
						key: e.rateBp,
						value: String(e.rateBp)
					}, W(H(df)(e.rateBp)), 9, z9))), 128))], 512), [[x, d.value]])])]),
					D("label", eS, [D("span", null, W(H(y)("rechnungswerk", "Notiz (intern, nicht auf der Rechnung)")), 1), X(D("textarea", {
						"onUpdate:modelValue": i[18] ||= (e) => c.note = e,
						class: "input",
						rows: "2"
					}, null, 512), [[E, c.note]])])
				]),
				D("div", tS, [L(H(J), { onClick: i[19] ||= (e) => t.$emit("close") }, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(H(J), {
					variant: "primary",
					disabled: e.saving || !m.value,
					onClick: g
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : q("", !0);
	}
}), [["__scopeId", "data-v-51384b8f"]]), 
// src/views/CustomersView.vue?vue&type=script&setup=true&lang.ts
rS = { class: "rw-view" }, iS = { class: "rw-view__head" }, aS = { class: "rw-view__actions" }, oS = {
	key: 2,
	class: "rw-table-wrap"
}, sS = { class: "rw-table" }, cS = ["onClick"], lS = { class: "rw-muted" }, uS = {
	key: 0,
	class: "rw-muted"
}, dS = { class: "rw-col-actions" }, fS = { class: "rw-actions" }, pS = { class: "rw-import" }, mS = { class: "rw-muted" }, 
// src/views/CustomersView.vue
hS = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "CustomersView",
	setup(e) {
		let t = Ig(), n = T(!1), r = T(null), i = T(null), a = T(null), o = T(!1), s = T(""), c = T(""), u = T(!1), d = A(() => t.customers.filter((e) => e.id !== r.value?.id).map((e) => e.customerNumber.trim().toLowerCase()));
		function f(e, t) {
			c.value = e.message ?? t, console.error("[rechnungswerk] customers:", e);
		}
		yn(() => {
			t.fetchAll().catch((e) => f(e, y("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function p() {
			r.value = null, i.value = null, n.value = !0;
		}
		function m() {
			s.value = "", o.value = !0;
		}
		function h(e) {
			o.value = !1, r.value = null, i.value = {
				name: e.name,
				email: e.email || null,
				phone: e.phone || null,
				address: e.address || null,
				postalCode: e.postalCode || null,
				city: e.city || null,
				country: e.country || "DE"
			}, n.value = !0;
		}
		async function g(e) {
			c.value = "", u.value = !0;
			try {
				r.value ? await t.update(r.value.id, e) : await t.create(e), n.value = !1, i.value = null;
			} catch (e) {
				f(e, y("rechnungswerk", "Speichern fehlgeschlagen"));
			} finally {
				u.value = !1;
			}
		}
		async function _() {
			let e = a.value;
			if (a.value = null, e) {
				c.value = "";
				try {
					await t.remove(e.id);
				} catch (e) {
					f(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, f) => (Y(), V("div", rS, [
			D("div", iS, [D("h2", null, W(H(y)("rechnungswerk", "Kunden")), 1), D("div", aS, [L(H(J), { onClick: m }, {
				icon: j(() => [L(P7, { size: 20 })]),
				default: j(() => [B(" " + W(H(y)("rechnungswerk", "Aus Kontakten importieren")), 1)]),
				_: 1
			}), L(H(J), {
				variant: "primary",
				onClick: p
			}, {
				icon: j(() => [L(Cf, { size: 20 })]),
				default: j(() => [B(" " + W(H(y)("rechnungswerk", "Neuer Kunde")), 1)]),
				_: 1
			})])]),
			c.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: c.value
			}, null, 8, ["text"])) : q("", !0),
			!H(t).loading && H(t).customers.length === 0 ? (Y(), z(H(be), {
				key: 1,
				name: H(y)("rechnungswerk", "Noch keine Kunden"),
				description: H(y)("rechnungswerk", "Lege Kunden an oder übernimm sie aus deinen Nextcloud-Kontakten, um sie schnell in Rechnungen auszuwählen.")
			}, {
				icon: j(() => [L(ts, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(t).customers.length > 0 ? (Y(), V("div", oS, [D("table", sS, [D("thead", null, [D("tr", null, [
				D("th", null, W(H(y)("rechnungswerk", "Kundennr.")), 1),
				D("th", null, W(H(y)("rechnungswerk", "Kunde")), 1),
				D("th", null, W(H(y)("rechnungswerk", "Ort")), 1),
				f[5] ||= D("th", { class: "num" }, null, -1)
			])]), D("tbody", null, [(Y(!0), V(P, null, l(H(t).customers, (e) => (Y(), V("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => function(e) {
					r.value = e, i.value = null, n.value = !0;
				}(e)
			}, [
				D("td", lS, W(e.customerNumber), 1),
				D("td", null, [B(W(e.name) + " ", 1), e.contactPerson || e.vatId ? (Y(), V("div", uS, W([e.contactPerson, e.vatId].filter(Boolean).join(" · ")), 1)) : q("", !0)]),
				D("td", null, W([e.postalCode, e.city].filter(Boolean).join(" ")), 1),
				D("td", dS, [D("div", fS, [L(H(J), {
					variant: "tertiary",
					"aria-label": H(y)("rechnungswerk", "Löschen"),
					title: H(y)("rechnungswerk", "Löschen"),
					onClick: F((t) => function(e) {
						a.value = e;
					}(e), ["stop"])
				}, {
					icon: j(() => [L(Ph, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, cS))), 128))])])])) : q("", !0),
			L(nS, {
				open: n.value,
				customer: r.value,
				saving: u.value,
				takenNumbers: d.value,
				prefill: i.value,
				onClose: f[0] ||= (e) => n.value = !1,
				onSave: g
			}, null, 8, [
				"open",
				"customer",
				"saving",
				"takenNumbers",
				"prefill"
			]),
			o.value ? (Y(), z(H(vn), {
				key: 3,
				name: H(y)("rechnungswerk", "Aus Nextcloud-Kontakten übernehmen"),
				onKeydown: f[2] ||= ie((e) => H(Cl)(e, () => o.value = !1), ["esc"]),
				onClose: f[3] ||= (e) => o.value = !1
			}, {
				default: j(() => [D("div", pS, [D("p", mS, W(H(y)("rechnungswerk", "Einmaliger Import als Kopie – danach ist der Kunde unabhängig in RechnungsWerk. Kein automatischer Abgleich.")), 1), L(Dg, {
					modelValue: s.value,
					"onUpdate:modelValue": f[1] ||= (e) => s.value = e,
					onSelect: h
				}, null, 8, ["modelValue"])])]),
				_: 1
			}, 8, ["name"])) : q("", !0),
			L(Ld, {
				open: a.value !== null,
				name: H(y)("rechnungswerk", "Kunde löschen"),
				message: a.value ? H(y)("rechnungswerk", "„{name}“ wirklich löschen?", { name: a.value.name }) : "",
				confirmLabel: H(y)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: f[4] ||= (e) => a.value = null,
				onConfirm: _
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-4a598f1b"]]), 
// node_modules/vue-material-design-icons/ContentSave.vue
gS = {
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
}, _S = ["aria-hidden", "aria-label"], vS = [
	"fill",
	"width",
	"height"
], yS = { key: 0 }, bS = /*#__PURE__*/ Z(gS, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon content-save-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", yS, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z" }, null, -1)], 8, vS))], 16, _S);
}]]), 
// node_modules/vue-material-design-icons/Account.vue
xS = {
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
}, SS = ["aria-hidden", "aria-label"], CS = [
	"fill",
	"width",
	"height"
], wS = { key: 0 }, TS = /*#__PURE__*/ Z(xS, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", wS, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" }, null, -1)], 8, CS))], 16, SS);
}]]), 
// node_modules/vue-material-design-icons/CardAccountDetails.vue
ES = {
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
}, DS = ["aria-hidden", "aria-label"], OS = [
	"fill",
	"width",
	"height"
], kS = { key: 0 }, AS = /*#__PURE__*/ Z(ES, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon card-account-details-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", kS, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M2,3H22C23.05,3 24,3.95 24,5V19C24,20.05 23.05,21 22,21H2C0.95,21 0,20.05 0,19V5C0,3.95 0.95,3 2,3M14,6V7H22V6H14M14,8V9H21.5L22,9V8H14M14,10V11H21V10H14M8,13.91C6,13.91 2,15 2,17V18H14V17C14,15 10,13.91 8,13.91M8,6A3,3 0 0,0 5,9A3,3 0 0,0 8,12A3,3 0 0,0 11,9A3,3 0 0,0 8,6Z" }, null, -1)], 8, OS))], 16, DS);
}]]), 
// node_modules/vue-material-design-icons/RobotOutline.vue
jS = {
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
}, MS = ["aria-hidden", "aria-label"], NS = [
	"fill",
	"width",
	"height"
], PS = { key: 0 }, FS = /*#__PURE__*/ Z(jS, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon robot-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", PS, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M17.5 15.5C17.5 16.61 16.61 17.5 15.5 17.5S13.5 16.61 13.5 15.5 14.4 13.5 15.5 13.5 17.5 14.4 17.5 15.5M8.5 13.5C7.4 13.5 6.5 14.4 6.5 15.5S7.4 17.5 8.5 17.5 10.5 16.61 10.5 15.5 9.61 13.5 8.5 13.5M23 15V18C23 18.55 22.55 19 22 19H21V20C21 21.11 20.11 22 19 22H5C3.9 22 3 21.11 3 20V19H2C1.45 19 1 18.55 1 18V15C1 14.45 1.45 14 2 14H3C3 10.13 6.13 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2S14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C17.87 7 21 10.13 21 14H22C22.55 14 23 14.45 23 15M21 16H19V14C19 11.24 16.76 9 14 9H10C7.24 9 5 11.24 5 14V16H3V17H5V20H19V17H21V16Z" }, null, -1)], 8, NS))], 16, MS);
}]]), 
// src/components/RwSettingsNav.vue?vue&type=script&setup=true&lang.ts
IS = ["aria-label"], LS = { class: "rw-subnav__group" }, RS = ["aria-current", "onClick"], 
// src/components/RwSettingsNav.vue
zS = /*@__PURE__*/ U({
	__name: "RwSettingsNav",
	props: {
		groups: {},
		modelValue: {},
		ariaLabel: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = t;
		return (t, r) => (Y(), V("nav", {
			class: "rw-subnav",
			"aria-label": e.ariaLabel || H(y)("rechnungswerk", "Bereiche")
		}, [(Y(!0), V(P, null, l(e.groups, (t) => (Y(), V(P, { key: t.label }, [D("div", LS, W(t.label), 1), (Y(!0), V(P, null, l(t.items, (t) => (Y(), V("button", {
			key: t.key,
			type: "button",
			class: K(["rw-subnav__item", { "rw-subnav__item--active": e.modelValue === t.key }]),
			"aria-current": e.modelValue === t.key ? "page" : void 0,
			onClick: (e) => n("update:modelValue", t.key)
		}, [(Y(), z(f(t.icon), { size: 18 })), B(" " + W(t.label), 1)], 10, RS))), 128))], 64))), 128))], 8, IS));
	}
}), 
// src/views/MyContactView.vue?vue&type=script&setup=true&lang.ts
eC = { class: "rw-view rw-view--narrow" }, tC = { class: "rw-mysettings-title" }, nC = {
	key: 1,
	class: "rw-settingspage"
}, rC = { class: "rw-settingspage__content" }, iC = { class: "rw-section" }, aC = { class: "rw-hint" }, oC = { class: "rw-form-row" }, sC = { class: "rw-field" }, cC = { class: "rw-field" }, lC = { class: "rw-field" }, uC = { class: "rw-mysettings-actions" }, dC = { class: "rw-section" }, 
// src/views/MyContactView.vue
fC = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "MyContactView",
	setup(e) {
		let t = T(null), n = T(""), r = T(""), i = T(!1), a = T("ansprechpartner"), o = [{
			label: y("rechnungswerk", "Persönlich"),
			items: [{
				key: "ansprechpartner",
				label: y("rechnungswerk", "Ansprechpartner"),
				icon: AS
			}, {
				key: "ki",
				label: y("rechnungswerk", "KI-Zugriff"),
				icon: FS
			}]
		}];
		yn(async () => {
			try {
				t.value = await xy();
			} catch (e) {
				n.value = e.message ?? y("rechnungswerk", "Laden fehlgeschlagen");
			}
		});
		async function s() {
			n.value = "";
			try {
				let e = await xg();
				t.value = {
					person: e.person,
					phone: e.phone,
					email: e.email
				};
			} catch (e) {
				n.value = e.message ?? y("rechnungswerk", "Nextcloud-Konto konnte nicht geladen werden.");
			}
		}
		async function c() {
			if (t.value) {
				n.value = "", r.value = "", i.value = !0;
				try {
					t.value = await Sy(t.value), r.value = y("rechnungswerk", "Gespeichert.");
				} catch (e) {
					n.value = e.message ?? y("rechnungswerk", "Speichern fehlgeschlagen");
				} finally {
					i.value = !1;
				}
			}
		}
		return (e, l) => (Y(), V("div", eC, [
			D("h2", tC, W(H(y)("rechnungswerk", "Einstellungen")), 1),
			n.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: n.value
			}, null, 8, ["text"])) : q("", !0),
			t.value ? (Y(), V("div", nC, [L(zS, {
				groups: o,
				modelValue: a.value,
				ariaLabel: H(y)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": l[0] ||= (e) => a.value = e
			}, null, 8, ["modelValue", "ariaLabel"]), D("div", rC, [X(D("section", iC, [
				D("h3", null, W(H(y)("rechnungswerk", "Ansprechpartner")), 1),
				D("p", aC, W(H(y)("rechnungswerk", "Diese Kontaktdaten füllen deine neuen Rechnungen automatisch vor (nur für dich). Ohne Angabe greift der zentrale Firmenkontakt. Pro Rechnung bleibt eine Änderung möglich.")), 1),
				r.value ? (Y(), z(H(Q), {
					key: 0,
					type: "success",
					text: r.value
				}, null, 8, ["text"])) : q("", !0),
				D("div", oC, [
					D("label", sC, [D("span", null, W(H(y)("rechnungswerk", "Name")), 1), X(D("input", {
						"onUpdate:modelValue": l[1] ||= (e) => t.value.person = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[E, t.value.person]])]),
					D("label", cC, [D("span", null, W(H(y)("rechnungswerk", "Telefon")), 1), X(D("input", {
						"onUpdate:modelValue": l[2] ||= (e) => t.value.phone = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[E, t.value.phone]])]),
					D("label", lC, [D("span", null, W(H(y)("rechnungswerk", "E-Mail")), 1), X(D("input", {
						"onUpdate:modelValue": l[3] ||= (e) => t.value.email = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[E, t.value.email]])])
				]),
				D("div", uC, [L(H(J), {
					variant: "primary",
					disabled: i.value,
					onClick: c
				}, {
					icon: j(() => [L(bS, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"]), L(H(J), {
					variant: "tertiary",
					onClick: s
				}, {
					icon: j(() => [L(TS, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Aus meinem Nextcloud-Konto übernehmen")), 1)]),
					_: 1
				})])
			], 512), [[zt, a.value === "ansprechpartner"]]), X(D("section", dC, [D("h3", null, W(H(y)("rechnungswerk", "KI-Zugriff")), 1), L(hd)], 512), [[zt, a.value === "ki"]])])])) : q("", !0)
		]));
	}
}), [["__scopeId", "data-v-214b5472"]]);
// node_modules/@ckpack/vue-color/libs/style-inject.es-746bb8ed.js
function pC(e, t) {
	t === void 0 && (t = {});
	var n = t.insertAt;
	if (e && typeof document < "u") {
		var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
		i.type = "text/css", n === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = e : i.appendChild(document.createTextNode(e));
	}
}
// node_modules/@ckpack/vue-color/libs/utils/compoent.js
var mC = function(e, t) {
	let { componentPrefix: n = "" } = t || {};
	e.component(`${n}${this.name}`, this);
}, 
// node_modules/@ckpack/vue-color/libs/components/checkboard/index.js
hC = {}, gC = {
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
		return { "background-image": `url(${function(e, t, n) {
			let r = `${e},${t},${n}`;
			if (hC[r]) return hC[r];
			let i = function(e, t, n) {
				if (typeof document > "u") return null;
				let r = document.createElement("canvas");
				r.width = r.height = n * 2;
				let i = r.getContext("2d");
				return i ? (i.fillStyle = e, i.fillRect(0, 0, r.width, r.height), i.fillStyle = t, i.fillRect(0, 0, n, n), i.translate(n, n), i.fillRect(0, 0, n, n), r.toDataURL()) : null;
			}(e, t, n);
			return hC[r] = i, i;
		}(this.white, this.grey, this.size)})` };
	} }
};
pC(".vc-checkerboard{background-size:contain;bottom:0;left:0;position:absolute;right:0;top:0}"), gC.render = function(e, t, n, r, i, a) {
	return Y(), V("div", {
		class: "vc-checkerboard",
		style: rt(a.bgStyle)
	}, null, 4);
}, gC.__file = "src/components/checkboard/checkboard.vue", gC.install = mC;
// node_modules/@ckpack/vue-color/libs/components/alpha/index.js
var _C = {
	name: "Alpha",
	components: { Checkboard: gC },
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
}, vC = { class: "vc-alpha" }, yC = { class: "vc-alpha-checkboard-wrap" }, bC = [/*#__PURE__*/ D("div", { class: "vc-alpha-picker" }, null, -1)];
pC(".vc-alpha,.vc-alpha-checkboard-wrap{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-checkboard-wrap{overflow:hidden}.vc-alpha-gradient{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-container{cursor:pointer;height:100%;margin:0 3px;position:relative;z-index:2}.vc-alpha-pointer{position:absolute;z-index:2}.vc-alpha-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), _C.render = function(e, t, n, r, i, a) {
	let o = we("Checkboard");
	return Y(), V("div", vC, [
		D("div", yC, [L(o)]),
		D("div", {
			class: "vc-alpha-gradient",
			style: rt({ background: a.gradientColor })
		}, null, 4),
		D("div", {
			ref: "container",
			class: "vc-alpha-container",
			onMousedown: t[0] ||= (...e) => a.handleMouseDown && a.handleMouseDown(...e),
			onTouchmove: t[1] ||= (...e) => a.handleChange && a.handleChange(...e),
			onTouchstart: t[2] ||= (...e) => a.handleChange && a.handleChange(...e)
		}, [D("div", {
			class: "vc-alpha-pointer",
			style: rt({ left: `${a.colors.a * 100}%` })
		}, bC, 4)], 544)
	]);
}, _C.__file = "src/components/alpha/alpha.vue", _C.install = mC;
// node_modules/@ctrl/tinycolor/dist/module/util.js
function xC(e, t) {
	var n, r;
	typeof (n = e) == "string" && n.indexOf(".") !== -1 && parseFloat(n) === 1 && (e = "100%");
	var i = typeof (r = e) == "string" && r.indexOf("%") !== -1;
	return e = t === 360 ? e : Math.min(t, Math.max(0, parseFloat(e))), i && (e = parseInt(String(e * t), 10) / 100), Math.abs(e - t) < 1e-6 ? 1 : e = t === 360 ? (e < 0 ? e % t + t : e % t) / parseFloat(String(t)) : e % t / parseFloat(String(t));
}
function SC(e) {
	return Math.min(1, Math.max(0, e));
}
function CC(e) {
	return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e;
}
function wC(e) {
	return e <= 1 ? `${Number(e) * 100}%` : e;
}
function TC(e) {
	return e.length === 1 ? "0" + e : String(e);
}
function EC(e, t, n) {
	e = xC(e, 255), t = xC(t, 255), n = xC(n, 255);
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
function DC(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * (6 * n) : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function OC(e, t, n) {
	e = xC(e, 255), t = xC(t, 255), n = xC(n, 255);
	var r = Math.max(e, t, n), i = Math.min(e, t, n), a = 0, o = r - i, s = r === 0 ? 0 : o / r;
	if (r === i) a = 0;
	else {
		switch (r) {
			case e:
				a = (t - n) / o + (t < n ? 6 : 0);
				break;
			case t:
				a = (n - e) / o + 2;
				break;
			case n: a = (e - t) / o + 4;
		}
		a /= 6;
	}
	return {
		h: a,
		s,
		v: r
	};
}
function kC(e, t, n, r) {
	var i = [
		TC(Math.round(e).toString(16)),
		TC(Math.round(t).toString(16)),
		TC(Math.round(n).toString(16))
	];
	return r && i[0].startsWith(i[0].charAt(1)) && i[1].startsWith(i[1].charAt(1)) && i[2].startsWith(i[2].charAt(1)) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) : i.join("");
}
function AC(e) {
	return jC(e) / 255;
}
function jC(e) {
	return parseInt(e, 16);
}
// node_modules/@ctrl/tinycolor/dist/module/css-color-names.js
var MC = {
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
}, NC = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)", PC = `[\\s|\\(]+(${NC})[,|\\s]+(${NC})[,|\\s]+(${NC})\\s*\\)?`, FC = `[\\s|\\(]+(${NC})[,|\\s]+(${NC})[,|\\s]+(${NC})[,|\\s]+(${NC})\\s*\\)?`, IC = {
	CSS_UNIT: new RegExp(NC),
	rgb: RegExp("rgb" + PC),
	rgba: RegExp("rgba" + FC),
	hsl: RegExp("hsl" + PC),
	hsla: RegExp("hsla" + FC),
	hsv: RegExp("hsv" + PC),
	hsva: RegExp("hsva" + FC),
	hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
	hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
};
function LC(e) {
	return !!IC.CSS_UNIT.exec(String(e));
}
// node_modules/@ctrl/tinycolor/dist/module/index.js
var RC = function() {
	function e(t, n) {
		var r;
		if (t === void 0 && (t = ""), n === void 0 && (n = {}), t instanceof e) return t;
		typeof t == "number" && (t = (r = t, {
			r: r >> 16,
			g: (r & 65280) >> 8,
			b: r & 255
		})), this.originalInput = t;
		var i = (
		// node_modules/@ctrl/tinycolor/dist/module/format-input.js
		function(e) {
			var t = {
				r: 0,
				g: 0,
				b: 0
			}, n = 1, r = null, i = null, a = null, o = !1, s = !1;
			return typeof e == "string" && (e = function(e) {
				if ((e = e.trim().toLowerCase()).length === 0) return !1;
				var t = !1;
				if (MC[e]) e = MC[e], t = !0;
				else if (e === "transparent") return {
					r: 0,
					g: 0,
					b: 0,
					a: 0,
					format: "name"
				};
				var n = IC.rgb.exec(e);
				return n ? {
					r: n[1],
					g: n[2],
					b: n[3]
				} : (n = IC.rgba.exec(e)) ? {
					r: n[1],
					g: n[2],
					b: n[3],
					a: n[4]
				} : (n = IC.hsl.exec(e)) ? {
					h: n[1],
					s: n[2],
					l: n[3]
				} : (n = IC.hsla.exec(e)) ? {
					h: n[1],
					s: n[2],
					l: n[3],
					a: n[4]
				} : (n = IC.hsv.exec(e)) ? {
					h: n[1],
					s: n[2],
					v: n[3]
				} : (n = IC.hsva.exec(e)) ? {
					h: n[1],
					s: n[2],
					v: n[3],
					a: n[4]
				} : (n = IC.hex8.exec(e)) ? {
					r: jC(n[1]),
					g: jC(n[2]),
					b: jC(n[3]),
					a: AC(n[4]),
					format: t ? "name" : "hex8"
				} : (n = IC.hex6.exec(e)) ? {
					r: jC(n[1]),
					g: jC(n[2]),
					b: jC(n[3]),
					format: t ? "name" : "hex"
				} : (n = IC.hex4.exec(e)) ? {
					r: jC(n[1] + n[1]),
					g: jC(n[2] + n[2]),
					b: jC(n[3] + n[3]),
					a: AC(n[4] + n[4]),
					format: t ? "name" : "hex8"
				} : (n = IC.hex3.exec(e)) ? {
					r: jC(n[1] + n[1]),
					g: jC(n[2] + n[2]),
					b: jC(n[3] + n[3]),
					format: t ? "name" : "hex"
				} : !1;
			}(e)), typeof e == "object" && (LC(e.r) && LC(e.g) && LC(e.b) ? (t = (
			// node_modules/@ctrl/tinycolor/dist/module/conversion.js
			function(e, t, n) {
				return {
					r: xC(e, 255) * 255,
					g: xC(t, 255) * 255,
					b: xC(n, 255) * 255
				};
			})(e.r, e.g, e.b), o = !0, s = String(e.r).substr(-1) === "%" ? "prgb" : "rgb") : LC(e.h) && LC(e.s) && LC(e.v) ? (r = wC(e.s), i = wC(e.v), t = function(e, t, n) {
				e = xC(e, 360) * 6, t = xC(t, 100), n = xC(n, 100);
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
			}(e.h, r, i), o = !0, s = "hsv") : LC(e.h) && LC(e.s) && LC(e.l) && (r = wC(e.s), a = wC(e.l), t = function(e, t, n) {
				var r, i, a;
				if (e = xC(e, 360), t = xC(t, 100), n = xC(n, 100), t === 0) r = a = i = n;
				else {
					var o = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - o;
					r = DC(s, o, e + 1 / 3), i = DC(s, o, e), a = DC(s, o, e - 1 / 3);
				}
				return {
					r: r * 255,
					g: i * 255,
					b: a * 255
				};
			}(e.h, r, a), o = !0, s = "hsl"), Object.prototype.hasOwnProperty.call(e, "a") && (n = e.a)), n = CC(n), {
				ok: o,
				format: e.format || s,
				r: Math.min(255, Math.max(t.r, 0)),
				g: Math.min(255, Math.max(t.g, 0)),
				b: Math.min(255, Math.max(t.b, 0)),
				a: n
			};
		})(t);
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
		return this.a = CC(e), this.roundA = Math.round(100 * this.a) / 100, this;
	}, e.prototype.isMonochrome = function() {
		return this.toHsl().s === 0;
	}, e.prototype.toHsv = function() {
		var e = OC(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			v: e.v,
			a: this.a
		};
	}, e.prototype.toHsvString = function() {
		var e = OC(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.v * 100);
		return this.a === 1 ? `hsv(${t}, ${n}%, ${r}%)` : `hsva(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHsl = function() {
		var e = EC(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			l: e.l,
			a: this.a
		};
	}, e.prototype.toHslString = function() {
		var e = EC(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.l * 100);
		return this.a === 1 ? `hsl(${t}, ${n}%, ${r}%)` : `hsla(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHex = function(e) {
		return e === void 0 && (e = !1), kC(this.r, this.g, this.b, e);
	}, e.prototype.toHexString = function(e) {
		return e === void 0 && (e = !1), "#" + this.toHex(e);
	}, e.prototype.toHex8 = function(e) {
		return e === void 0 && (e = !1), function(e, t, n, r, i) {
			var a = [
				TC(Math.round(e).toString(16)),
				TC(Math.round(t).toString(16)),
				TC(Math.round(n).toString(16)),
				TC(function(e) {
					return Math.round(parseFloat(e) * 255).toString(16);
				}(r))
			];
			return i && a[0].startsWith(a[0].charAt(1)) && a[1].startsWith(a[1].charAt(1)) && a[2].startsWith(a[2].charAt(1)) && a[3].startsWith(a[3].charAt(1)) ? a[0].charAt(0) + a[1].charAt(0) + a[2].charAt(0) + a[3].charAt(0) : a.join("");
		}(this.r, this.g, this.b, this.a, e);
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
			return `${Math.round(xC(e, 255) * 100)}%`;
		};
		return {
			r: e(this.r),
			g: e(this.g),
			b: e(this.b),
			a: this.a
		};
	}, e.prototype.toPercentageRgbString = function() {
		var e = function(e) {
			return Math.round(xC(e, 255) * 100);
		};
		return this.a === 1 ? `rgb(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%)` : `rgba(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%, ${this.roundA})`;
	}, e.prototype.toName = function() {
		if (this.a === 0) return "transparent";
		if (this.a < 1) return !1;
		for (var e = "#" + kC(this.r, this.g, this.b, !1), t = 0, n = Object.entries(MC); t < n.length; t++) {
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
		return n.l += t / 100, n.l = SC(n.l), new e(n);
	}, e.prototype.brighten = function(t) {
		t === void 0 && (t = 10);
		var n = this.toRgb();
		return n.r = Math.max(0, Math.min(255, n.r - Math.round(255 * -(t / 100)))), n.g = Math.max(0, Math.min(255, n.g - Math.round(255 * -(t / 100)))), n.b = Math.max(0, Math.min(255, n.b - Math.round(255 * -(t / 100)))), new e(n);
	}, e.prototype.darken = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.l -= t / 100, n.l = SC(n.l), new e(n);
	}, e.prototype.tint = function(e) {
		return e === void 0 && (e = 10), this.mix("white", e);
	}, e.prototype.shade = function(e) {
		return e === void 0 && (e = 10), this.mix("black", e);
	}, e.prototype.desaturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s -= t / 100, n.s = SC(n.s), new e(n);
	}, e.prototype.saturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s += t / 100, n.s = SC(n.s), new e(n);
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
function zC(...e) {
	return new RC(...e);
}
function ew(e, t) {
	let n = e && e.a, r;
	(r = e && e.hsl ? zC(e.hsl) : e && e.hex && e.hex.length > 0 ? zC(e.hex) : e && e.hsv ? zC(e.hsv) : e && e.rgba ? zC(e.rgba) : e && e.rgb ? zC(e.rgb) : zC(e)) && (r._a === void 0 || r._a === null) && r.setAlpha(n || r.getAlpha());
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
var tw = {
	model: {
		prop: "modelValue",
		event: "update:modelValue"
	},
	props: ["modelValue"],
	data() {
		return { val: ew(this.modelValue) };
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
		this.val = ew(e);
	} },
	methods: {
		colorChange(e, t) {
			this.oldHue = this.colors.hsl.h, this.colors = ew(e, t || this.oldHue);
		},
		isValidHex(e) {
			return zC(e).isValid;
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
			return zC(e).getAlpha() === 0;
		}
	}
}, 
// node_modules/@ckpack/vue-color/libs/components/editable-input/index.js
nw = {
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
}, rw = { class: "vc-editable-input" }, iw = ["aria-labelledby"], aw = ["id", "for"], ow = { class: "vc-input__desc" };
pC(".vc-editable-input{position:relative}.vc-input__input{border:0;outline:none;padding:0}.vc-input__label{text-transform:capitalize}"), nw.render = function(e, t, n, r, i, a) {
	return Y(), V("div", rw, [
		X(D("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => a.val = e,
			"aria-labelledby": a.labelId,
			class: "vc-input__input",
			onKeydown: t[1] ||= (...e) => a.handleKeyDown && a.handleKeyDown(...e),
			onInput: t[2] ||= (...e) => a.update && a.update(...e)
		}, null, 40, iw), [[E, a.val]]),
		D("span", {
			id: a.labelId,
			for: n.label,
			class: "vc-input__label"
		}, W(a.labelSpanText), 9, aw),
		D("span", ow, W(n.desc), 1)
	]);
}, nw.__file = "src/components/editable-input/editable-input.vue", nw.install = mC;
// node_modules/@ckpack/vue-color/libs/utils/utils.js
function sw(e, t, n) {
	return t < n ? e < t ? t : e > n ? n : e : e < n ? n : e > t ? t : e;
}
// node_modules/@ckpack/vue-color/libs/components/saturation/index.js
var cw = {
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
			let r = n.clientWidth, i = n.clientHeight, a = n.getBoundingClientRect().left + window.pageXOffset, o = n.getBoundingClientRect().top + window.pageYOffset, s = e.pageX || (e.touches ? e.touches[0].pageX : 0), c = e.pageY || (e.touches ? e.touches[0].pageY : 0), l = sw(s - a, 0, r), u = sw(c - o, 0, i), d = l / r, f = sw(-(u / i) + 1, 0, 1);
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
}, lw = /*#__PURE__*/ D("div", { class: "vc-saturation--white" }, null, -1), uw = /*#__PURE__*/ D("div", { class: "vc-saturation--black" }, null, -1), dw = [/*#__PURE__*/ D("div", { class: "vc-saturation-circle" }, null, -1)];
pC(".vc-saturation,.vc-saturation--black,.vc-saturation--white{bottom:0;cursor:pointer;left:0;position:absolute;right:0;top:0}.vc-saturation--white{background:linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.vc-saturation--black{background:linear-gradient(0deg,#000,transparent)}.vc-saturation-pointer{cursor:pointer;position:absolute}.vc-saturation-circle{border-radius:50%;box-shadow:0 0 0 1.5px #fff,inset 0 0 1px 1px rgba(0,0,0,.3),0 0 1px 2px rgba(0,0,0,.4);cursor:head;height:4px;transform:translate(-2px,-2px);width:4px}"), cw.render = function(e, t, n, r, i, a) {
	return Y(), V("div", {
		ref: "container",
		class: "vc-saturation",
		style: rt({ background: a.bgColor }),
		onMousedown: t[0] ||= (...e) => a.handleMouseDown && a.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => a.handleChange && a.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => a.handleChange && a.handleChange(...e)
	}, [
		lw,
		uw,
		D("div", {
			class: "vc-saturation-pointer",
			style: rt({
				top: a.pointerTop,
				left: a.pointerLeft
			})
		}, dw, 4)
	], 36);
}, cw.__file = "src/components/saturation/saturation.vue", cw.install = mC;
// node_modules/@ckpack/vue-color/libs/components/hue/index.js
var fw = {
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
			this.direction === "vertical" ? u < 0 ? d = 360 : u > i ? d = 0 : (f = -(u * 100 / i) + 100, d = 360 * f / 100) : l < 0 ? d = 0 : l > r ? d = 360 : (f = l * 100 / r, d = 360 * f / 100), this.colors.hsl.h !== d && this.$emit("change", {
				h: d,
				s: this.colors.hsl.s,
				l: this.colors.hsl.l,
				a: this.colors.hsl.a,
				source: "hsl"
			});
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
}, pw = ["aria-valuenow"], mw = [/*#__PURE__*/ D("div", { class: "vc-hue-picker" }, null, -1)];
pC(".vc-hue{border-radius:2px;bottom:0;left:0;position:absolute;right:0;top:0}.vc-hue--horizontal{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue--vertical{background:linear-gradient(0deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue-container{cursor:pointer;height:100%;margin:0 2px;position:relative}.vc-hue-pointer{position:absolute;z-index:2}.vc-hue-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), fw.render = function(e, t, n, r, i, a) {
	return Y(), V("div", { class: K(["vc-hue", [a.directionClass]]) }, [D("div", {
		ref: "container",
		class: "vc-hue-container",
		role: "slider",
		"aria-valuenow": a.colors.hsl.h,
		"aria-valuemin": "0",
		"aria-valuemax": "360",
		onMousedown: t[0] ||= (...e) => a.handleMouseDown && a.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => a.handleChange && a.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => a.handleChange && a.handleChange(...e)
	}, [D("div", {
		class: "vc-hue-pointer",
		style: rt({
			top: a.pointerTop,
			left: a.pointerLeft
		}),
		role: "presentation"
	}, mw, 4)], 40, pw)], 2);
}, fw.__file = "src/components/hue/hue.vue", fw.install = mC;
// node_modules/@ckpack/vue-color/libs/components/chrome/index.js
var hw = {
	name: "Chrome",
	components: {
		Saturation: cw,
		Hue: fw,
		Alpha: _C,
		EdIn: nw,
		Checkboard: gC
	},
	mixins: [tw],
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
}, gw = { class: "vc-chrome-saturation-wrap" }, _w = { class: "vc-chrome-body" }, vw = { class: "vc-chrome-controls" }, yw = { class: "vc-chrome-color-wrap" }, bw = ["aria-label"], xw = { class: "vc-chrome-sliders" }, Sw = { class: "vc-chrome-hue-wrap" }, Cw = {
	key: 0,
	class: "vc-chrome-alpha-wrap"
}, ww = {
	key: 0,
	class: "vc-chrome-fields-wrap"
}, Tw = { class: "vc-chrome-fields" }, Ew = { class: "vc-chrome-field" }, Dw = { class: "vc-chrome-fields" }, Ow = { class: "vc-chrome-field" }, kw = { class: "vc-chrome-field" }, Aw = { class: "vc-chrome-field" }, jw = {
	key: 0,
	class: "vc-chrome-field"
}, Mw = { class: "vc-chrome-fields" }, Nw = { class: "vc-chrome-field" }, Pw = { class: "vc-chrome-field" }, Fw = { class: "vc-chrome-field" }, Iw = {
	key: 0,
	class: "vc-chrome-field"
}, Lw = { class: "vc-chrome-toggle-icon" }, Rw = [/*#__PURE__*/ D("path", {
	fill: "#333",
	d: "M12,18.17L8.83,15L7.42,16.41L12,21L16.59,16.41L15.17,15M12,5.83L15.17,9L16.58,7.59L12,3L7.41,7.59L8.83,9L12,5.83Z"
}, null, -1)], zw = { class: "vc-chrome-toggle-icon-highlight" };
// node_modules/@nextcloud/vue/dist/chunks/colors.mjs
pC(".vc-chrome{background:#fff;background-color:#fff;border-radius:2px;box-shadow:0 0 2px rgba(0,0,0,.3),0 4px 8px rgba(0,0,0,.3);box-sizing:initial;font-family:Menlo;width:225px}.vc-chrome-controls{display:flex}.vc-chrome-color-wrap{position:relative;width:36px}.vc-chrome-active-color{border-radius:15px;height:30px;overflow:hidden;position:relative;width:30px;z-index:1}.vc-chrome-color-wrap .vc-checkerboard{background-size:auto;border-radius:15px;height:30px;width:30px}.vc-chrome-sliders{flex:1}.vc-chrome-fields-wrap{display:flex;padding-top:16px}.vc-chrome-fields{display:flex;flex:1;margin-left:-6px}.vc-chrome-field{padding-left:6px;width:100%}.vc-chrome-toggle-btn{position:relative;text-align:right;width:32px}.vc-chrome-toggle-icon{cursor:pointer;margin-right:-4px;margin-top:12px;position:relative;z-index:2}.vc-chrome-toggle-icon-highlight{background:#eee;border-radius:4px;height:28px;left:12px;position:absolute;top:10px;width:24px}.vc-chrome-hue-wrap{margin-bottom:8px}.vc-chrome-alpha-wrap,.vc-chrome-hue-wrap{height:10px;position:relative}.vc-chrome-alpha-wrap .vc-alpha-gradient,.vc-chrome-hue-wrap .vc-hue{border-radius:2px}.vc-chrome-alpha-wrap .vc-alpha-picker,.vc-chrome-hue-wrap .vc-hue-picker{background-color:#f8f8f8;border-radius:6px;box-shadow:0 1px 4px 0 rgba(0,0,0,.37);height:12px;transform:translate(-6px,-2px);width:12px}.vc-chrome-body{background-color:#fff;padding:16px 16px 12px}.vc-chrome-saturation-wrap{border-radius:2px 2px 0 0;overflow:hidden;padding-bottom:55%;position:relative;width:100%}.vc-chrome-saturation-wrap .vc-saturation-circle{height:12px;width:12px}.vc-chrome-fields .vc-input__input{border:none;border-radius:2px;box-shadow:inset 0 0 0 1px #dadada;color:#333;font-size:11px;height:21px;text-align:center;width:100%}.vc-chrome-fields .vc-input__label{color:#969696;display:block;font-size:11px;line-height:11px;margin-top:12px;text-align:center;text-transform:uppercase}.vc-chrome__disable-alpha .vc-chrome-active-color{height:18px;width:18px}.vc-chrome__disable-alpha .vc-chrome-color-wrap{width:30px}.vc-chrome__disable-alpha .vc-chrome-hue-wrap{margin-bottom:4px;margin-top:4px}"), hw.render = function(e, t, n, r, i, a) {
	let o = we("Saturation"), s = we("Checkboard"), c = we("Hue"), l = we("Alpha"), u = we("EdIn");
	return Y(), V("div", {
		role: "application",
		"aria-label": "Chrome color picker",
		class: K(["vc-chrome", [n.disableAlpha ? "vc-chrome__disable-alpha" : ""]])
	}, [D("div", gw, [L(o, {
		value: e.colors,
		onChange: a.childChange
	}, null, 8, ["value", "onChange"])]), D("div", _w, [D("div", vw, [D("div", yw, [D("div", {
		"aria-label": `current color is ${e.colors.hex}`,
		class: "vc-chrome-active-color",
		style: rt({ background: a.activeColor })
	}, null, 12, bw), n.disableAlpha ? q("v-if", !0) : (Y(), z(s, { key: 0 }))]), D("div", xw, [D("div", Sw, [L(c, {
		value: e.colors,
		onChange: a.childChange
	}, null, 8, ["value", "onChange"])]), n.disableAlpha ? q("v-if", !0) : (Y(), V("div", Cw, [L(l, {
		value: e.colors,
		onChange: a.childChange
	}, null, 8, ["value", "onChange"])]))])]), n.disableFields ? q("v-if", !0) : (Y(), V("div", ww, [
		X(D("div", Tw, [q(" hex "), D("div", Ew, [a.hasAlpha ? q("v-if", !0) : (Y(), z(u, {
			key: 0,
			label: "hex",
			value: e.colors.hex,
			onChange: a.inputChange
		}, null, 8, ["value", "onChange"])), a.hasAlpha ? (Y(), z(u, {
			key: 1,
			label: "hex",
			value: e.colors.hex8,
			onChange: a.inputChange
		}, null, 8, ["value", "onChange"])) : q("v-if", !0)])], 512), [[zt, i.fieldsIndex === "hex"]]),
		X(D("div", Dw, [
			q(" rgba "),
			D("div", Ow, [L(u, {
				label: "r",
				value: e.colors.rgba.r,
				onChange: a.inputChange
			}, null, 8, ["value", "onChange"])]),
			D("div", kw, [L(u, {
				label: "g",
				value: e.colors.rgba.g,
				onChange: a.inputChange
			}, null, 8, ["value", "onChange"])]),
			D("div", Aw, [L(u, {
				label: "b",
				value: e.colors.rgba.b,
				onChange: a.inputChange
			}, null, 8, ["value", "onChange"])]),
			n.disableAlpha ? q("v-if", !0) : (Y(), V("div", jw, [L(u, {
				label: "a",
				value: e.colors.a,
				"arrow-offset": .01,
				max: 1,
				onChange: a.inputChange
			}, null, 8, [
				"value",
				"arrow-offset",
				"onChange"
			])]))
		], 512), [[zt, ["rgb", "rgba"].includes(i.fieldsIndex)]]),
		X(D("div", Mw, [
			q(" hsla "),
			D("div", Nw, [L(u, {
				label: "h",
				value: a.hsl.h,
				onChange: a.inputChange
			}, null, 8, ["value", "onChange"])]),
			D("div", Pw, [L(u, {
				label: "s",
				value: a.hsl.s,
				onChange: a.inputChange
			}, null, 8, ["value", "onChange"])]),
			D("div", Fw, [L(u, {
				label: "l",
				value: a.hsl.l,
				onChange: a.inputChange
			}, null, 8, ["value", "onChange"])]),
			n.disableAlpha ? q("v-if", !0) : (Y(), V("div", Iw, [L(u, {
				label: "a",
				value: e.colors.a,
				"arrow-offset": .01,
				max: 1,
				onChange: a.inputChange
			}, null, 8, [
				"value",
				"arrow-offset",
				"onChange"
			])]))
		], 512), [[zt, ["hsl", "hsla"].includes(i.fieldsIndex)]]),
		q(" btn "),
		D("div", {
			class: "vc-chrome-toggle-btn",
			role: "button",
			"aria-label": "Change another color definition",
			onClick: t[3] ||= (...e) => a.toggleViews && a.toggleViews(...e)
		}, [D("div", Lw, [(Y(), V("svg", {
			style: {
				width: "24px",
				height: "24px"
			},
			viewBox: "0 0 24 24",
			onMouseover: t[0] ||= (...e) => a.showHighlight && a.showHighlight(...e),
			onMouseenter: t[1] ||= (...e) => a.showHighlight && a.showHighlight(...e),
			onMouseout: t[2] ||= (...e) => a.hideHighlight && a.hideHighlight(...e)
		}, Rw, 32))]), X(D("div", zw, null, 512), [[zt, i.highlight]])]),
		q(" btn ")
	]))])], 2);
}, hw.__file = "src/components/chrome/chrome.vue", hw.install = mC, Le(St);
var eT = class {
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
}, tT = new eT(182, 70, 157, k("Purple")), nT = new eT(221, 203, 85, k("Gold")), rT = new eT(0, 130, 201, k("Nextcloud blue")), iT = new eT(0, 0, 0, k("Black")), aT = new eT(255, 255, 255, k("White")), oT = [
	tT,
	new eT(191, 103, 139, k("Rosy brown")),
	new eT(201, 136, 121, k("Feldspar")),
	new eT(211, 169, 103, k("Whiskey")),
	nT,
	new eT(165, 184, 114, k("Olivine")),
	new eT(110, 166, 143, k("Acapulco")),
	new eT(55, 148, 172, k("Boston Blue")),
	rT,
	new eT(45, 115, 190, k("Mariner")),
	new eT(91, 100, 179, k("Blue Violet")),
	new eT(136, 85, 168, k("Deluge"))
];
// node_modules/@nextcloud/vue/dist/chunks/NcColorPicker.mjs
Le(e);
var sT = ["aria-label"], cT = {
	key: 0,
	class: "color-picker__simple"
}, lT = [
	"aria-label",
	"name",
	"checked",
	"onClick"
], uT = ["title"], dT = [
	"aria-label",
	"name",
	"checked"
], fT = {
	key: 0,
	class: "color-picker__navigation"
}, pT = /* @__PURE__ */ lt(/* @__PURE__ */ U({
	__name: "NcColorPicker",
	props: /* @__PURE__ */ ft({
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
	emits: /* @__PURE__ */ ft(["submit", "closed"], ["update:modelValue", "update:open"]),
	setup(e, { emit: t }) {
		let n = le(e, "modelValue"), r = le(e, "open"), i = e, a = t, o = /^#([a-f0-9]{3}|[a-f0-9]{6})$/i, s = _(), c = T(!1), u = A(() => {
			let e = i.palette;
			for (let t of e) if (typeof t == "string" && !t.match(o) || typeof t == "object" && !t.color?.match(o)) {
				wt.error("[NcColorPicker] Invalid palette passed", { color: t }), e = [];
				break;
			}
			return e.length === 0 && (e = i.clearable ? [
				...oT,
				iT,
				aT
			] : [...oT]), e.map((e) => ({
				color: typeof e == "object" ? e.color : e,
				name: typeof e == "object" && e.name ? e.name : k("A color with a HEX value {hex}", { hex: typeof e == "string" ? e : e.color })
			}));
		});
		function f(e) {
			e = typeof e == "string" ? e : e.color, i.clearable && n.value === e ? n.value = void 0 : n.value = e;
		}
		function p(e) {
			n.value = e.hex;
		}
		return (t, i) => (Y(), z(H(d), {
			shown: r.value,
			"onUpdate:shown": i[3] ||= (e) => r.value = e,
			container: e.container,
			popupRole: "dialog",
			onApplyHide: i[4] ||= (e) => a("closed")
		}, {
			trigger: j((e) => [hn(t.$slots, "default", xt(st(e)), void 0, !0)]),
			default: j((t) => [D("div", {
				role: "dialog",
				class: K(["color-picker", {
					"color-picker--advanced-fields": c.value && e.advancedFields,
					"color-picker--clearable": e.clearable
				}]),
				"aria-modal": "true",
				"aria-label": H(k)("Color picker")
			}, [L(Ae, {
				name: "slide",
				mode: "out-in"
			}, {
				default: j(() => [c.value ? (Y(), z(H(hw), {
					key: 1,
					class: "color-picker__advanced",
					disableAlpha: "",
					disableFields: !e.advancedFields,
					modelValue: n.value ?? "#000000",
					"onUpdate:modelValue": p
				}, null, 8, ["disableFields", "modelValue"])) : (Y(), V("div", cT, [(Y(!0), V(P, null, l(u.value, ({ color: e, name: t }, r) => (Y(), V("label", {
					key: r,
					class: K(["color-picker__simple-color-circle", { "color-picker__simple-color-circle--active": e === n.value }]),
					style: rt({
						backgroundColor: e,
						color: function(e) {
							return function(e) {
								let [t, n, r] = function(e) {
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
								}(e);
								return (.2126 * t + .7152 * n + .0722 * r) / 255;
							}(e) > .5 ? iT.color : aT.color;
						}(e)
					})
				}, [e === n.value ? (Y(), z(H(Dt), {
					key: 0,
					path: H(Ee)
				}, null, 8, ["path"])) : q("", !0), D("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": t,
					name: `color-picker-${H(s)}`,
					checked: e === n.value,
					onClick: (t) => f(e)
				}, null, 8, lT)], 6))), 128)), e.clearable ? (Y(), V("label", {
					key: 0,
					class: "color-picker__clear",
					title: H(k)("No color")
				}, [L(H(Dt), {
					size: n.value ? 28 : 34,
					path: H(ee)
				}, null, 8, ["size", "path"]), D("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": H(k)("No color"),
					name: `color-picker-${H(s)}`,
					checked: !n.value,
					onClick: i[0] ||= (e) => n.value = void 0
				}, null, 8, dT)], 8, uT)) : q("", !0)]))]),
				_: 1
			}), e.paletteOnly ? q("", !0) : (Y(), V("div", fT, [c.value ? (Y(), z(H(J), {
				key: 0,
				"aria-label": H(k)("Back"),
				title: H(k)("Back"),
				variant: "tertiary",
				onClick: i[1] ||= (e) => c.value = !1
			}, {
				icon: j(() => [L(H(Dt), {
					directional: "",
					path: H(Oe)
				}, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])) : (Y(), z(H(J), {
				key: 1,
				"aria-label": H(k)("More options"),
				title: H(k)("More options"),
				variant: "tertiary",
				onClick: i[2] ||= (e) => c.value = !0
			}, {
				icon: j(() => [L(H(Dt), { path: H(Lt) }, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])), L(H(J), {
				variant: "primary",
				onClick: (e) => function(e) {
					a("submit", n.value), e(), c.value = !1;
				}(t.hide)
			}, {
				default: j(() => [B(W(H(k)("Choose")), 1)]),
				_: 1
			}, 8, ["onClick"])]))], 10, sT)]),
			_: 3
		}, 8, ["shown", "container"]));
	}
}), [["__scopeId", "data-v-fab7cffe"]]);
// src/utils/infoFields.ts
function mT(e, t, n) {
	let r = e.filter((e) => e !== t);
	return n ? r : [...r, t];
}
// node_modules/vue-material-design-icons/OfficeBuilding.vue
var hT = {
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
}, gT = ["aria-hidden", "aria-label"], _T = [
	"fill",
	"width",
	"height"
], vT = { key: 0 }, yT = /*#__PURE__*/ Z(hT, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon office-building-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", vT, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M5,3V21H11V17.5H13V21H19V3H5M7,5H9V7H7V5M11,5H13V7H11V5M15,5H17V7H15V5M7,9H9V11H7V9M11,9H13V11H11V9M15,9H17V11H15V9M7,13H9V15H7V13M11,13H13V15H11V13M15,13H17V15H15V13M7,17H9V19H7V17M15,17H17V19H15V17Z" }, null, -1)], 8, _T))], 16, gT);
}]]), 
// node_modules/vue-material-design-icons/Bank.vue
bT = {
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
}, xT = ["aria-hidden", "aria-label"], ST = [
	"fill",
	"width",
	"height"
], CT = { key: 0 }, wT = /*#__PURE__*/ Z(bT, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon bank-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", CT, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M11.5,1L2,6V8H21V6M16,10V17H19V10M2,22H21V19H2M10,10V17H13V10M4,10V17H7V10H4Z" }, null, -1)], 8, ST))], 16, xT);
}]]), 
// node_modules/vue-material-design-icons/Palette.vue
TT = {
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
}, ET = ["aria-hidden", "aria-label"], DT = [
	"fill",
	"width",
	"height"
], OT = { key: 0 }, kT = /*#__PURE__*/ Z(TT, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon palette-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", OT, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z" }, null, -1)], 8, DT))], 16, ET);
}]]), 
// node_modules/vue-material-design-icons/FileSign.vue
AT = {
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
}, jT = ["aria-hidden", "aria-label"], MT = [
	"fill",
	"width",
	"height"
], NT = { key: 0 }, PT = /*#__PURE__*/ Z(AT, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-sign-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", NT, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M19.7 12.9L14 18.6H11.7V16.3L17.4 10.6L19.7 12.9M23.1 12.1C23.1 12.4 22.8 12.7 22.5 13L20 15.5L19.1 14.6L21.7 12L21.1 11.4L20.4 12.1L18.1 9.8L20.3 7.7C20.5 7.5 20.9 7.5 21.2 7.7L22.6 9.1C22.8 9.3 22.8 9.7 22.6 10C22.4 10.2 22.2 10.4 22.2 10.6C22.2 10.8 22.4 11 22.6 11.2C22.9 11.5 23.2 11.8 23.1 12.1M3 20V4H10V9H15V10.5L17 8.5V8L11 2H3C1.9 2 1 2.9 1 4V20C1 21.1 1.9 22 3 22H15C16.1 22 17 21.1 17 20H3M11 17.1C10.8 17.1 10.6 17.2 10.5 17.2L10 15H8.5L6.4 16.7L7 14H5.5L4.5 19H6L8.9 16.4L9.5 18.7H10.5L11 18.6V17.1Z" }, null, -1)], 8, MT))], 16, jT);
}]]), 
// node_modules/vue-material-design-icons/TextBoxOutline.vue
FT = {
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
}, IT = ["aria-hidden", "aria-label"], LT = [
	"fill",
	"width",
	"height"
], RT = { key: 0 }, zT = /*#__PURE__*/ Z(FT, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon text-box-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", RT, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z" }, null, -1)], 8, LT))], 16, IT);
}]]), 
// node_modules/vue-material-design-icons/Percent.vue
eE = {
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
}, tE = ["aria-hidden", "aria-label"], nE = [
	"fill",
	"width",
	"height"
], rE = { key: 0 }, iE = /*#__PURE__*/ Z(eE, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon percent-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", rE, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M18.5,3.5L3.5,18.5L5.5,20.5L20.5,5.5M7,4A3,3 0 0,0 4,7A3,3 0 0,0 7,10A3,3 0 0,0 10,7A3,3 0 0,0 7,4M17,14A3,3 0 0,0 14,17A3,3 0 0,0 17,20A3,3 0 0,0 20,17A3,3 0 0,0 17,14Z" }, null, -1)], 8, nE))], 16, tE);
}]]), 
// node_modules/vue-material-design-icons/CreditCardOutline.vue
aE = {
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
}, oE = ["aria-hidden", "aria-label"], sE = [
	"fill",
	"width",
	"height"
], cE = { key: 0 }, lE = /*#__PURE__*/ Z(aE, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon credit-card-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", cE, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M20,8H4V6H20M20,18H4V12H20M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, sE))], 16, oE);
}]]), 
// node_modules/vue-material-design-icons/EmailOutline.vue
uE = {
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
}, dE = ["aria-hidden", "aria-label"], fE = [
	"fill",
	"width",
	"height"
], pE = { key: 0 }, mE = /*#__PURE__*/ Z(uE, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon email-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", pE, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M22 6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6M20 6L12 11L4 6H20M20 18H4V8L12 13L20 8V18Z" }, null, -1)], 8, fE))], 16, dE);
}]]), 
// node_modules/vue-material-design-icons/ServerNetwork.vue
hE = {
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
}, gE = ["aria-hidden", "aria-label"], _E = [
	"fill",
	"width",
	"height"
], vE = { key: 0 }, yE = /*#__PURE__*/ Z(hE, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon server-network-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", vE, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z" }, null, -1)], 8, _E))], 16, gE);
}]]), 
// node_modules/vue-material-design-icons/EmailSyncOutline.vue
bE = {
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
}, xE = ["aria-hidden", "aria-label"], SE = [
	"fill",
	"width",
	"height"
], CE = { key: 0 }, wE = /*#__PURE__*/ Z(bE, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon email-sync-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", CE, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M3 4C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H13.5A6.5 6.5 0 0 1 13 18H3V8L11 13L19 8V11A6.5 6.5 0 0 1 19.5 11A6.5 6.5 0 0 1 21 11.18V6C21 4.9 20.1 4 19 4H3M3 6H19L11 11L3 6M19 12L16.75 14.25L19 16.5V15C20.38 15 21.5 16.12 21.5 17.5C21.5 17.9 21.41 18.28 21.24 18.62L22.33 19.71C22.75 19.08 23 18.32 23 17.5C23 15.29 21.21 13.5 19 13.5V12M15.67 15.29C15.25 15.92 15 16.68 15 17.5C15 19.71 16.79 21.5 19 21.5V23L21.25 20.75L19 18.5V20C17.62 20 16.5 18.88 16.5 17.5C16.5 17.1 16.59 16.72 16.76 16.38L15.67 15.29Z" }, null, -1)], 8, SE))], 16, xE);
}]]), 
// node_modules/vue-material-design-icons/FolderOutline.vue
TE = {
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
}, EE = ["aria-hidden", "aria-label"], DE = [
	"fill",
	"width",
	"height"
], OE = { key: 0 }, kE = /*#__PURE__*/ Z(TE, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon folder-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", OE, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M20,18H4V8H20M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z" }, null, -1)], 8, DE))], 16, EE);
}]]), 
// node_modules/vue-material-design-icons/ShieldAccountOutline.vue
AE = {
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
}, jE = ["aria-hidden", "aria-label"], ME = [
	"fill",
	"width",
	"height"
], NE = { key: 0 }, PE = /*#__PURE__*/ Z(AE, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon shield-account-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", NE, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,3.18L19,6.3V11.22C19,12.92 18.5,14.65 17.65,16.17C16,14.94 13.26,14.5 12,14.5C10.74,14.5 8,14.94 6.35,16.17C5.5,14.65 5,12.92 5,11.22V6.3L12,3.18M12,6A3.5,3.5 0 0,0 8.5,9.5A3.5,3.5 0 0,0 12,13A3.5,3.5 0 0,0 15.5,9.5A3.5,3.5 0 0,0 12,6M12,8A1.5,1.5 0 0,1 13.5,9.5A1.5,1.5 0 0,1 12,11A1.5,1.5 0 0,1 10.5,9.5A1.5,1.5 0 0,1 12,8M12,16.5C13.57,16.5 15.64,17.11 16.53,17.84C15.29,19.38 13.7,20.55 12,21C10.3,20.55 8.71,19.38 7.47,17.84C8.37,17.11 10.43,16.5 12,16.5Z" }, null, -1)], 8, ME))], 16, jE);
}]]), 
// node_modules/vue-material-design-icons/KeyOutline.vue
FE = {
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
}, IE = ["aria-hidden", "aria-label"], LE = [
	"fill",
	"width",
	"height"
], RE = { key: 0 }, zE = /*#__PURE__*/ Z(FE, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon key-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", RE, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M21 18H15V15H13.3C12.2 17.4 9.7 19 7 19C3.1 19 0 15.9 0 12S3.1 5 7 5C9.7 5 12.2 6.6 13.3 9H24V15H21V18M17 16H19V13H22V11H11.9L11.7 10.3C11 8.3 9.1 7 7 7C4.2 7 2 9.2 2 12S4.2 17 7 17C9.1 17 11 15.7 11.7 13.7L11.9 13H17V16M7 15C5.3 15 4 13.7 4 12S5.3 9 7 9 10 10.3 10 12 8.7 15 7 15M7 11C6.4 11 6 11.4 6 12S6.4 13 7 13 8 12.6 8 12 7.6 11 7 11Z" }, null, -1)], 8, LE))], 16, IE);
}]]), 
// node_modules/vue-material-design-icons/Robot.vue
eD = {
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
}, tD = ["aria-hidden", "aria-label"], nD = [
	"fill",
	"width",
	"height"
], rD = { key: 0 }, iD = /*#__PURE__*/ Z(eD, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon robot-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", rD, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2M7.5,13A2.5,2.5 0 0,0 5,15.5A2.5,2.5 0 0,0 7.5,18A2.5,2.5 0 0,0 10,15.5A2.5,2.5 0 0,0 7.5,13M16.5,13A2.5,2.5 0 0,0 14,15.5A2.5,2.5 0 0,0 16.5,18A2.5,2.5 0 0,0 19,15.5A2.5,2.5 0 0,0 16.5,13Z" }, null, -1)], 8, nD))], 16, tD);
}]]), 
// src/api/apiKeys.ts
aD = () => ml("/api-keys"), oD = (e, t, n = null) => hl("/api-keys", { data: {
	name: e,
	scopes: t,
	rateLimit: n
} }), sD = (e) => vl(`/api-keys/${e}`), 
// src/components/ApiKeysSection.vue?vue&type=script&setup=true&lang.ts
cD = { class: "rw-api-keys" }, lD = { class: "rw-hint" }, uD = { class: "rw-api-keys__plaintext" }, dD = {
	key: 2,
	class: "rw-api-keys__wrap"
}, fD = { class: "rw-api-keys__table" }, pD = { class: "rw-api-keys__actions-head" }, mD = {
	key: 3,
	class: "rw-hint"
}, hD = { class: "rw-api-keys__modal" }, gD = { class: "field" }, _D = ["placeholder"], vD = { class: "rw-hint" }, yD = { class: "field" }, bD = ["value"], xD = { class: "field" }, SD = ["placeholder"], CD = { class: "rw-api-keys__actions" }, wD = 1e4, 
// src/components/ApiKeysSection.vue
TD = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "ApiKeysSection",
	setup(e) {
		let t = (
		// src/apiKeyScopes.ts
		function() {
			let e = Sn("rechnungswerk", "apiKeyScopes", []);
			return Array.isArray(e) ? e.filter((e) => typeof e == "string") : [];
		})(), n = {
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
		}, r = T([]), i = T(!1), a = T(""), o = T([]), s = T(""), c = T(!1), u = T(""), d = T(""), f = T(!1), p = T(""), m = T(!1), h = T(null), g = T(null), _ = A(() => a.value.trim() !== "" && o.value.length > 0);
		function v(e) {
			return n[e] ?? e;
		}
		async function ee() {
			try {
				r.value = await aD(), u.value = "";
			} catch (e) {
				u.value = e.message ?? y("rechnungswerk", "API-Schlüssel konnten nicht geladen werden.");
			}
		}
		async function b() {
			c.value = !0, d.value = "", f.value = !1;
			try {
				let e = s.value === "" ? null : Number(s.value), t = await oD(a.value.trim(), [...o.value], e);
				p.value = t.plaintext, m.value = !1, i.value = !1, a.value = "", o.value = [], s.value = "", await ee();
			} catch (e) {
				let { message: t, werkplusLimit: n } = e;
				d.value = t ?? y("rechnungswerk", "Anlegen fehlgeschlagen."), f.value = n === !0;
			} finally {
				c.value = !1;
			}
		}
		async function x() {
			let e = h.value;
			if (h.value = null, e !== null) {
				c.value = !0;
				try {
					await sD(e), await ee();
				} catch (e) {
					u.value = e.message ?? y("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					c.value = !1;
				}
			}
		}
		async function te() {
			try {
				await navigator.clipboard.writeText(p.value);
			} catch {}
			m.value = !0;
		}
		return yn(ee), (e, n) => (Y(), V("div", cD, [
			D("p", lD, W(H(y)("rechnungswerk", "Ein API-Schlüssel erlaubt anderen Programmen Zugriff auf diese RechnungsWerk-Instanz, ohne eine Anmeldung. Der Schlüssel wird nur einmalig angezeigt.")), 1),
			u.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: u.value
			}, null, 8, ["text"])) : q("", !0),
			p.value ? (Y(), z(H(Q), {
				key: 1,
				type: "success"
			}, {
				default: j(() => [
					D("p", null, W(H(y)("rechnungswerk", "Das ist dein neuer API-Schlüssel:")), 1),
					D("p", null, [D("code", uD, W(p.value), 1)]),
					D("p", null, W(H(y)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er wird nie wieder angezeigt.")), 1),
					L(H(J), { onClick: te }, {
						default: j(() => [B(W(m.value ? H(y)("rechnungswerk", "Kopiert") : H(y)("rechnungswerk", "Kopieren")), 1)]),
						_: 1
					})
				]),
				_: 1
			})) : q("", !0),
			r.value.length > 0 ? (Y(), V("div", dD, [D("table", fD, [D("thead", null, [D("tr", null, [
				D("th", null, W(H(y)("rechnungswerk", "Name")), 1),
				D("th", null, W(H(y)("rechnungswerk", "Schlüssel")), 1),
				D("th", null, W(H(y)("rechnungswerk", "Rechte")), 1),
				D("th", null, W(H(y)("rechnungswerk", "Anfragen pro Minute")), 1),
				D("th", null, W(H(y)("rechnungswerk", "Zuletzt verwendet")), 1),
				D("th", null, [D("span", pD, W(H(y)("rechnungswerk", "Aktionen")), 1)])
			])]), D("tbody", null, [(Y(!0), V(P, null, l(r.value, (e) => (Y(), V("tr", {
				key: e.id,
				class: K({ "rw-api-keys__row--revoked": e.revokedAt !== null })
			}, [
				D("td", null, W(e.name), 1),
				D("td", null, [D("code", null, W(e.keyPrefix) + "…", 1)]),
				D("td", null, W(e.scopes.map(v).join(", ")), 1),
				D("td", null, W(e.rateLimit ?? H(y)("rechnungswerk", "Standard (60)")), 1),
				D("td", null, [e.revokedAt === null ? e.lastUsedAt ? (Y(), V(P, { key: 1 }, [B(W(function(e) {
					return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString();
				}(e.lastUsedAt)), 1)], 64)) : (Y(), V(P, { key: 2 }, [B(W(H(y)("rechnungswerk", "nie")), 1)], 64)) : (Y(), V(P, { key: 0 }, [B(W(H(y)("rechnungswerk", "Widerrufen")), 1)], 64))]),
				D("td", null, [e.revokedAt === null ? (Y(), z(H(J), {
					key: 0,
					variant: "tertiary",
					disabled: c.value,
					onClick: (t) => h.value = e.id
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])) : q("", !0)])
			], 2))), 128))])])])) : (Y(), V("p", mD, W(H(y)("rechnungswerk", "Noch kein API-Schlüssel angelegt.")), 1)),
			L(H(J), {
				variant: "primary",
				disabled: c.value,
				onClick: n[0] ||= (e) => i.value = !0
			}, {
				default: j(() => [B(W(H(y)("rechnungswerk", "API-Schlüssel anlegen")), 1)]),
				_: 1
			}, 8, ["disabled"]),
			i.value ? (Y(), z(H(vn), {
				key: 4,
				name: H(y)("rechnungswerk", "API-Schlüssel anlegen"),
				onClose: n[5] ||= (e) => i.value = !1
			}, {
				default: j(() => [D("div", hD, [
					D("h3", null, W(H(y)("rechnungswerk", "API-Schlüssel anlegen")), 1),
					D("label", gD, [
						D("span", null, W(H(y)("rechnungswerk", "Name")), 1),
						X(D("input", {
							ref_key: "nameInput",
							ref: g,
							"onUpdate:modelValue": n[1] ||= (e) => a.value = e,
							class: "input",
							type: "text",
							maxlength: "64",
							placeholder: H(y)("rechnungswerk", "z. B. WerkPlus")
						}, null, 8, _D), [[E, a.value]]),
						D("span", vD, W(H(y)("rechnungswerk", "Der Name ist im Protokoll für alle App-Nutzer sichtbar.")), 1)
					]),
					D("div", yD, [D("span", null, W(H(y)("rechnungswerk", "Rechte")), 1), (Y(!0), V(P, null, l(H(t), (e) => (Y(), V("label", {
						key: e,
						class: "rw-api-keys__scope"
					}, [X(D("input", {
						"onUpdate:modelValue": n[2] ||= (e) => o.value = e,
						type: "checkbox",
						value: e
					}, null, 8, bD), [[Me, o.value]]), B(" " + W(v(e)), 1)]))), 128))]),
					D("label", xD, [D("span", null, W(H(y)("rechnungswerk", "Anfragen pro Minute")), 1), X(D("input", {
						"onUpdate:modelValue": n[3] ||= (e) => s.value = e,
						class: "input",
						type: "number",
						min: "1",
						max: wD,
						placeholder: H(y)("rechnungswerk", "Standard: 60")
					}, null, 8, SD), [[E, s.value]])]),
					d.value ? (Y(), z(H(Q), {
						key: 0,
						type: "error"
					}, {
						default: j(() => [D("p", null, W(d.value), 1), f.value ? (Y(), z(wu, { key: 0 })) : q("", !0)]),
						_: 1
					})) : q("", !0),
					D("div", CD, [L(H(J), { onClick: n[4] ||= (e) => i.value = !1 }, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Abbrechen")), 1)]),
						_: 1
					}), L(H(J), {
						variant: "primary",
						disabled: c.value || !_.value,
						onClick: b
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Anlegen")), 1)]),
						_: 1
					}, 8, ["disabled"])])
				])]),
				_: 1
			}, 8, ["name"])) : q("", !0),
			L(Ld, {
				open: h.value !== null,
				name: H(y)("rechnungswerk", "API-Schlüssel widerrufen"),
				message: H(y)("rechnungswerk", "Programme mit diesem Schlüssel verlieren sofort den Zugang. Widerrufen lässt sich ein Schlüssel nicht rückgängig machen. Fortfahren?"),
				confirmLabel: H(y)("rechnungswerk", "Widerrufen"),
				onClose: n[6] ||= (e) => h.value = null,
				onConfirm: x
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-6e12905f"]]), 
// src/api/mcp.ts
ED = ce("/apps/rechnungswerk/api/v1/settings/mcp"), DD = {
	async get() {
		return (await dn.get(ED)).data;
	},
	async setSwitchedOn(e) {
		return (await dn.put(ED, { switchedOn: e })).data;
	},
	async setKeyDays(e) {
		return (await dn.put(ED, { keyDays: e })).data;
	},
	async blockAccess(e) {
		return (await dn.post(`${ED}/accesses/${e}/block`)).data;
	},
	async unblockAccess(e) {
		return (await dn.post(`${ED}/accesses/${e}/unblock`)).data;
	}
}, 
// src/components/McpSettings.vue?vue&type=script&setup=true&lang.ts
OD = { class: "mcp" }, kD = { class: "mcp__hint" }, AD = { class: "mcp__hint mcp__hint--small" }, jD = {
	class: "mcp__link",
	href: "https://github.com/cpcMomentum/rechnungswerk/blob/main/docs/mcp.md",
	target: "_blank",
	rel: "noopener noreferrer"
}, MD = { class: "mcp__subheading" }, ND = { class: "mcp__row" }, PD = { class: "mcp__hint mcp__hint--small" }, FD = { class: "mcp__subheading" }, ID = {
	key: 5,
	class: "mcp__hint"
}, LD = {
	key: 6,
	class: "mcp__scroll"
}, RD = { class: "mcp__table" }, zD = { scope: "col" }, eO = { scope: "col" }, tO = { scope: "col" }, nO = { scope: "col" }, rO = { scope: "col" }, iO = { class: "hidden-visually" }, aO = { scope: "row" }, oO = { class: "mcp__sub" }, sO = {
	key: 0,
	class: "mcp__blocked"
}, cO = { class: "mcp__hint mcp__hint--small" }, lO = { class: "mcp__hint mcp__hint--small" }, 
// src/components/McpSettings.vue
uO = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "McpSettings",
	setup(e) {
		let t = T(null), n = T(!1), r = T(""), i = T(!1), a = T(""), o = T(""), s = T("");
		async function c(e) {
			n.value = !0, a.value = "";
			try {
				t.value = await DD.setSwitchedOn(e);
			} catch (e) {
				a.value = u(e);
			} finally {
				n.value = !1;
			}
		}
		function u(e) {
			return e.response?.data?.error ?? y("rechnungswerk", "Die Einstellung konnte nicht gespeichert werden.");
		}
		async function d() {
			s.value = "";
			let e = Number(o.value);
			if (o.value.trim() === "" || !Number.isInteger(e)) s.value = y("rechnungswerk", "Bitte eine ganze Zahl eingeben.");
			else {
				n.value = !0;
				try {
					t.value = await DD.setKeyDays(e), o.value = String(t.value.keyDays);
				} catch (e) {
					s.value = u(e);
				} finally {
					n.value = !1;
				}
			}
		}
		async function f(e, r) {
			n.value = !0, a.value = "";
			try {
				t.value = r ? await DD.blockAccess(e.id) : await DD.unblockAccess(e.id);
			} catch (e) {
				a.value = u(e);
			} finally {
				n.value = !1;
			}
		}
		return yn(async function() {
			try {
				t.value = await DD.get(), o.value = String(t.value.keyDays);
			} catch (e) {
				e.response?.status === 403 ? i.value = !0 : r.value = y("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}), (e, u) => (Y(), V("div", OD, [
			D("p", kD, W(H(y)("rechnungswerk", "Claude kann RechnungsWerk über MCP lesen, Rechnungsentwürfe anlegen, festschreiben, stornieren und versenden, immer mit den Rechten der angemeldeten Person. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			i.value ? (Y(), z(H(Q), {
				key: 0,
				type: "info",
				text: H(y)("rechnungswerk", "Diesen Bereich verwalten Nextcloud-Server-Administratoren.")
			}, null, 8, ["text"])) : q("", !0),
			r.value ? (Y(), z(H(Q), {
				key: 1,
				type: "error",
				text: r.value
			}, null, 8, ["text"])) : q("", !0),
			t.value ? (Y(), V(P, { key: 2 }, [
				t.value.licensed ? q("", !0) : (Y(), z(H(Q), {
					key: 0,
					type: "info"
				}, {
					default: j(() => [D("p", null, W(H(y)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von Claude ab, die Einstellungen bleiben gespeichert.")), 1), L(wu)]),
					_: 1
				})),
				L(H(nt), {
					modelValue: t.value.switchedOn,
					disabled: n.value || !t.value.licensed && !t.value.switchedOn,
					type: "switch",
					"onUpdate:modelValue": c
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "MCP-Endpunkt eingeschaltet")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				a.value ? (Y(), z(H(Q), {
					key: 1,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : q("", !0),
				t.value.switchedOn && t.value.ready ? (Y(), z(H(Q), {
					key: 2,
					type: "success"
				}, {
					default: j(() => [D("p", null, W(H(y)("rechnungswerk", "Der Endpunkt ist eingerichtet. In Claude wird diese Adresse eingetragen:")), 1), D("p", null, [D("code", null, W(t.value.resourceUrl), 1)])]),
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
				D("p", AD, [B(W(H(y)("rechnungswerk", "Für Schlüssel ist kein occ nötig: Die Endpunkt-URL wird beim Einschalten automatisch gesetzt, und die Nutzer erzeugen ihre Schlüssel selbst in RechnungsWerk unter Einstellungen › KI-Zugriff. Nur die zugelassenen oidc-Clients für claude.ai werden weiterhin per occ eingetragen. Die Schritte stehen in der Anleitung.")) + " ", 1), D("a", jD, W(H(y)("rechnungswerk", "Anleitung öffnen")), 1)]),
				D("h4", MD, W(H(y)("rechnungswerk", "Gültigkeit neuer Schlüssel")), 1),
				s.value ? (Y(), z(H(Q), {
					key: 4,
					type: "error",
					text: s.value
				}, null, 8, ["text"])) : q("", !0),
				D("div", ND, [L(H(bt), {
					id: "mcp-key-days",
					modelValue: o.value,
					"onUpdate:modelValue": u[0] ||= (e) => o.value = e,
					class: "mcp__days",
					type: "number",
					min: t.value.minKeyDays,
					max: t.value.maxKeyDays,
					labelOutside: !0,
					label: H(y)("rechnungswerk", "Gültigkeit neuer Schlüssel (Tage)"),
					disabled: n.value
				}, null, 8, [
					"modelValue",
					"min",
					"max",
					"label",
					"disabled"
				]), L(H(J), {
					disabled: n.value || o.value === String(t.value.keyDays),
					onClick: d
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				D("p", PD, W(H(y)("rechnungswerk", "Zwischen {min} und {max} Tagen. Gilt für Schlüssel, die danach erzeugt werden.", {
					min: String(t.value.minKeyDays),
					max: String(t.value.maxKeyDays)
				})), 1),
				D("h4", FD, W(H(y)("rechnungswerk", "Zugänge")), 1),
				t.value.accesses.length === 0 ? (Y(), V("p", ID, W(H(y)("rechnungswerk", "Noch keine Verbindungen.")), 1)) : (Y(), V("div", LD, [D("table", RD, [D("thead", null, [D("tr", null, [
					D("th", zD, W(H(y)("rechnungswerk", "Person")), 1),
					D("th", eO, W(H(y)("rechnungswerk", "Seit")), 1),
					D("th", tO, W(H(y)("rechnungswerk", "Zuletzt benutzt")), 1),
					D("th", nO, W(H(y)("rechnungswerk", "Status")), 1),
					D("th", rO, [D("span", iO, W(H(y)("rechnungswerk", "Aktionen")), 1)])
				])]), D("tbody", null, [(Y(!0), V(P, null, l(t.value.accesses, (e) => (Y(), V("tr", { key: e.id }, [
					D("th", aO, [B(W(e.displayName) + " ", 1), D("span", oO, W(function(e) {
						if (e.via === "key") return e.keyName === null ? y("rechnungswerk", "Schlüssel (gelöscht)") : y("rechnungswerk", "Schlüssel „{name}“", { name: e.keyName });
						let t = e.credential.length > 16 ? `${e.credential.slice(0, 16)}…` : e.credential;
						return y("rechnungswerk", "OAuth-Client {id}", { id: t });
					}(e)), 1)]),
					D("td", null, W(H(Su)(e.firstSeen)), 1),
					D("td", null, W(H(Su)(e.lastUsed)), 1),
					D("td", null, [e.blockedAt === null ? (Y(), V(P, { key: 1 }, [B(W(H(y)("rechnungswerk", "Aktiv")), 1)], 64)) : (Y(), V("span", sO, W(H(y)("rechnungswerk", "Gesperrt")), 1))]),
					D("td", null, [e.blockedAt === null ? (Y(), z(H(J), {
						key: 1,
						disabled: n.value,
						onClick: (t) => f(e, !0)
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Person sperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : (Y(), z(H(J), {
						key: 0,
						disabled: n.value,
						onClick: (t) => f(e, !1)
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Person entsperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"]))])
				]))), 128))])])])),
				D("p", cO, W(H(y)("rechnungswerk", "Eine Sperre gilt für die ganze Person: für alle ihre Schlüssel und verbundenen Werkzeuge, auch für später angelegte.")), 1),
				D("p", lO, W(H(y)("rechnungswerk", "Alle Zugänge auf einmal sperrst du, indem du den MCP-Endpunkt ausschaltest.")), 1)
			], 64)) : q("", !0)
		]));
	}
}), [["__scopeId", "data-v-0e5dc714"]]), 
// src/api/license.ts
dO = () => ml("/license"), fO = () => hl("/license/refresh", {}), pO = () => vl("/license"), 
// src/components/WerkPlusSettings.vue?vue&type=script&setup=true&lang.ts
mO = { class: "rw-werkplus" }, hO = { class: "rw-hint" }, gO = ["href"], _O = { key: 0 }, vO = { key: 1 }, yO = ["href"], bO = {
	key: 6,
	class: "rw-werkplus__facts"
}, xO = {
	key: 7,
	class: "rw-hint"
}, SO = {
	key: 8,
	class: "rw-field"
}, CO = ["placeholder"], wO = {
	key: 9,
	class: "rw-hint"
}, TO = { class: "rw-werkplus__actions" }, EO = { class: "rw-werkplus__privacy" }, DO = { class: "rw-werkplus__label" }, OO = { class: "rw-hint" }, kO = { class: "rw-hint" }, AO = { class: "rw-hint" }, 
// src/components/WerkPlusSettings.vue
jO = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "WerkPlusSettings",
	setup(e) {
		let t = wl(), n = T(null), r = T(""), i = T(!1), a = T(""), o = T(""), s = T(""), c = T(""), l = T(""), u = T(!1), d = T(!1), f = ["TRIAL_ALREADY_USED"], p = A(() => n.value?.canManage === !0 && !n.value.storeTooNew), m = A(() => n.value?.state === "valid" || n.value?.state === "grace"), h = A(() => n.value?.trial === !0 && m.value), g = A(() => n.value?.trialEnded === !0 || n.value?.trial === !0 && n.value.state === "expired"), _ = A(() => n.value?.tier === "werkplus" ? n.value.trial ? y("rechnungswerk", "WerkPlus – Testzeitraum") : "WerkPlus" : y("rechnungswerk", "Frei")), v = A(() => {
			let e = n.value;
			return !e || e.storeTooNew ? "" : e.keySet ? h.value || g.value ? y("rechnungswerk", "Jetzt kaufen") : "" : y("rechnungswerk", "WerkPlus kaufen");
		}), ee = A(() => h.value || g.value), b = A(() => {
			let e = n.value?.licenseValidUntil, t = e ? Math.max(0, Math.ceil((new Date(e).getTime() - Date.now()) / 864e5)) : 0;
			return t === 1 ? y("rechnungswerk", "noch 1 Tag") : y("rechnungswerk", "noch {days} Tage", { days: t });
		}), x = A(() => {
			let e = n.value;
			if (!e) return null;
			if (g.value) return {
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
				n.value = await dO(), a.value = "";
			} catch (e) {
				a.value = e.message ?? y("rechnungswerk", "Lizenzstatus konnte nicht geladen werden.");
			}
		}
		async function re(e) {
			i.value = !0, o.value = "", s.value = "", c.value = "";
			try {
				n.value = await e(), r.value = "";
			} catch (e) {
				let { message: t, code: n } = e, r = t ?? y("rechnungswerk", "WerkPlus hat einen Fehler gemeldet. Bitte versuche es später erneut.");
				n && f.includes(n) ? c.value = r : (o.value = r, s.value = n ?? ""), await ne();
			} finally {
				i.value = !1;
			}
		}
		function S() {
			return l.value = "", re(() => ((e) => _l("/license", { key: e }))(r.value.trim()));
		}
		function C() {
			return d.value = !1, l.value = "", re(async () => {
				let e = await hl("/license/trial", {});
				return l.value = e.key, e.status;
			});
		}
		function w() {
			return re(fO);
		}
		function ie() {
			return u.value = !1, l.value = "", re(pO);
		}
		return yn(ne), (e, f) => (Y(), V("div", mO, [
			D("p", hO, [B(W(H(y)("rechnungswerk", "Mit einem WerkPlus-Schlüssel schaltet RechnungsWerk zusätzliche Funktionen frei. Ohne Schlüssel bleibt alles, wie es ist.")) + " " + W(H(y)("rechnungswerk", "Der Schlüssel gilt für alle Werk-Apps dieser Nextcloud und muss nur in einer davon eingetragen werden.")) + " ", 1), H(t).features ? (Y(), V("a", {
				key: 0,
				class: "rw-werkplus__link",
				href: H(t).features,
				target: "_blank",
				rel: "noopener noreferrer"
			}, W(H(y)("rechnungswerk", "Welche Funktionen WerkPlus bietet")), 9, gO)) : q("", !0)]),
			a.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: a.value
			}, null, 8, ["text"])) : q("", !0),
			n.value ? (Y(), V(P, { key: 1 }, [
				n.value.storeTooNew ? (Y(), z(H(Q), {
					key: 0,
					type: "warning",
					text: H(y)("rechnungswerk", "Eine andere Werk-App hat die Lizenz in einem neueren Format gespeichert. Bitte aktualisiere RechnungsWerk.")
				}, null, 8, ["text"])) : q("", !0),
				x.value ? (Y(), z(H(Q), {
					key: 1,
					type: x.value.type,
					text: x.value.text
				}, null, 8, ["type", "text"])) : q("", !0),
				l.value ? (Y(), z(H(Q), {
					key: 2,
					type: "success",
					class: "rw-werkplus__trial-key"
				}, {
					default: j(() => [
						m.value ? (Y(), V("p", _O, W(H(y)("rechnungswerk", "Der Testzeitraum läuft. Das ist dein WerkPlus-Schlüssel:")), 1)) : (Y(), V("p", vO, W(H(y)("rechnungswerk", "Der Testzeitraum ist gestartet, die Lizenz konnte aber noch nicht geprüft werden. Mit „Jetzt prüfen“ versuchst du es erneut. Das ist dein WerkPlus-Schlüssel:")), 1)),
						D("p", null, [D("code", null, W(l.value), 1)]),
						D("p", null, W(H(y)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er ist hinterlegt, wird aber nur jetzt vollständig angezeigt.")), 1)
					]),
					_: 1
				})) : q("", !0),
				c.value ? (Y(), z(H(Q), {
					key: 3,
					type: "info",
					text: c.value
				}, null, 8, ["text"])) : q("", !0),
				o.value ? (Y(), z(H(Q), {
					key: 4,
					type: "error"
				}, {
					default: j(() => [D("p", null, W(o.value), 1), s.value === "TRIAL_UNAVAILABLE" && H(t).trial ? (Y(), V("a", {
						key: 0,
						class: "rw-werkplus__link",
						href: H(t).trial,
						target: "_blank",
						rel: "noopener noreferrer"
					}, W(H(y)("rechnungswerk", "Testzeitraum auf werkwolke.de")), 9, yO)) : q("", !0)]),
					_: 1
				})) : n.value.lastError && !g.value ? (Y(), z(H(Q), {
					key: 5,
					type: "warning",
					text: n.value.lastError.message
				}, null, 8, ["text"])) : q("", !0),
				n.value.keySet ? (Y(), V("dl", bO, [
					D("dt", null, W(H(y)("rechnungswerk", "Tarif")), 1),
					D("dd", null, W(_.value), 1),
					h.value && n.value.licenseValidUntil ? (Y(), V(P, { key: 0 }, [D("dt", null, W(H(y)("rechnungswerk", "Testzeitraum läuft bis")), 1), D("dd", null, W(te(n.value.licenseValidUntil)) + " (" + W(b.value) + ")", 1)], 64)) : !n.value.trial && n.value.licenseValidUntil && m.value ? (Y(), V(P, { key: 1 }, [function(e) {
						return new Date(e).getTime() <= Date.now();
					}(n.value.licenseValidUntil) ? (Y(), V(P, { key: 0 }, [D("dt", null, W(H(y)("rechnungswerk", "Laufzeit")), 1), D("dd", null, W(H(y)("rechnungswerk", "abgelaufen, Karenz bis {date}", { date: n.value.graceUntil ? te(n.value.graceUntil) : "" })), 1)], 64)) : (Y(), V(P, { key: 1 }, [D("dt", null, W(H(y)("rechnungswerk", "Laufzeit bis")), 1), D("dd", null, W(te(n.value.licenseValidUntil)), 1)], 64))], 64)) : q("", !0),
					n.value.licensedEmployees ? (Y(), V(P, { key: 2 }, [D("dt", null, W(H(y)("rechnungswerk", "Lizenzierte Mitarbeitende")), 1), D("dd", null, W(n.value.licensedEmployees), 1)], 64)) : q("", !0),
					D("dt", null, W(H(y)("rechnungswerk", "Letzte erfolgreiche Prüfung")), 1),
					D("dd", null, W(n.value.lastCheckAt ? function(e) {
						return new Date(e).toLocaleString();
					}(n.value.lastCheckAt) : H(y)("rechnungswerk", "noch keine")), 1),
					D("dt", null, W(H(y)("rechnungswerk", "Schlüssel")), 1),
					D("dd", null, W(n.value.keyHint), 1)
				])) : q("", !0),
				!n.value.canManage && !n.value.storeTooNew ? (Y(), V("p", xO, W(H(y)("rechnungswerk", "Den Schlüssel können nur Nextcloud-Admins eintragen oder entfernen, weil er für alle Werk-Apps dieser Nextcloud gilt.")), 1)) : q("", !0),
				p.value ? (Y(), V("label", SO, [D("span", null, W(H(y)("rechnungswerk", "WerkPlus-Schlüssel")), 1), X(D("input", {
					"onUpdate:modelValue": f[0] ||= (e) => r.value = e,
					class: "rw-input",
					type: "text",
					autocomplete: "off",
					spellcheck: "false",
					placeholder: n.value.keySet ? H(y)("rechnungswerk", "gespeichert, leer lassen") : "wp_…"
				}, null, 8, CO), [[E, r.value]])])) : q("", !0),
				ee.value ? (Y(), V("p", wO, W(H(y)("rechnungswerk", "Mit dem Kauf bekommst du einen eigenen Schlüssel. Trage ihn hier ein, er ersetzt den Testschlüssel.")), 1)) : q("", !0),
				D("div", TO, [
					p.value ? (Y(), z(H(J), {
						key: 0,
						variant: "primary",
						disabled: i.value || !r.value.trim() && !n.value.keySet,
						onClick: S
					}, {
						default: j(() => [B(W(n.value.keySet ? H(y)("rechnungswerk", "Speichern und prüfen") : H(y)("rechnungswerk", "Schlüssel prüfen und speichern")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0),
					p.value && !n.value.keySet ? (Y(), z(H(J), {
						key: 1,
						disabled: i.value,
						onClick: f[1] ||= (e) => d.value = !0
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "30 Tage testen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0),
					v.value && H(t).buy ? (Y(), z(H(J), {
						key: 2,
						href: H(t).buy,
						target: "_blank"
					}, {
						default: j(() => [B(W(v.value), 1)]),
						_: 1
					}, 8, ["href"])) : q("", !0),
					n.value.keySet && !n.value.storeTooNew ? (Y(), z(H(J), {
						key: 3,
						disabled: i.value,
						onClick: w
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Jetzt prüfen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0),
					p.value && n.value.keySet ? (Y(), z(H(J), {
						key: 4,
						variant: "tertiary",
						disabled: i.value,
						onClick: f[2] ||= (e) => u.value = !0
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Schlüssel entfernen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0)
				]),
				D("div", EO, [
					D("span", DO, W(H(y)("rechnungswerk", "Was an WerkPlus übertragen wird")), 1),
					D("p", OO, W(H(y)("rechnungswerk", "Eine aus dieser Nextcloud abgeleitete Kennung, die Versionen der aktivierten Werk-Apps und, sobald vorhanden, der Schlüssel. Nicht übertragen werden Rechnungen, Kunden oder andere Belegdaten, Personendaten, Nextcloud-Benutzer- oder Datei-IDs.")), 1),
					D("p", kO, W(H(y)("rechnungswerk", "Die Lizenz wird auf diesem Server geprüft. Ist WerkPlus nicht erreichbar, arbeitet RechnungsWerk normal weiter.")), 1),
					D("p", AO, [B(W(H(y)("rechnungswerk", "Kennung dieser Nextcloud:")) + " ", 1), D("code", null, W(n.value.instanceUuid), 1)])
				])
			], 64)) : q("", !0),
			L(Ld, {
				open: d.value,
				name: H(y)("rechnungswerk", "WerkPlus 30 Tage testen"),
				message: H(y)("rechnungswerk", "Der Testzeitraum läuft 30 Tage, braucht keine Zahlungsdaten, gilt für alle Werk-Apps dieser Nextcloud und ist je Nextcloud nur einmal möglich. Jetzt starten?"),
				confirmLabel: H(y)("rechnungswerk", "Testzeitraum starten"),
				onClose: f[3] ||= (e) => d.value = !1,
				onConfirm: C
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(Ld, {
				open: u.value,
				name: H(y)("rechnungswerk", "WerkPlus-Schlüssel entfernen"),
				message: H(y)("rechnungswerk", "Der Schlüssel wird für alle Werk-Apps dieser Nextcloud entfernt, sie arbeiten danach im freien Umfang. Den Schlüssel kannst du jederzeit wieder eintragen. Fortfahren?"),
				confirmLabel: H(y)("rechnungswerk", "Entfernen"),
				onClose: f[4] ||= (e) => u.value = !1,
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
function MO(e) {
	if (typeof e != "string") return null;
	let t = e.trim().replace(/^#/, "");
	if (t.length === 3 && (t = t.split("").map((e) => e + e).join("")), !/^[0-9a-fA-F]{6}$/.test(t)) return null;
	let n = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, r = parseInt(t, 16);
	return .2126 * n(r >> 16 & 255) + .7152 * n(r >> 8 & 255) + .0722 * n(r & 255);
}
function NO(e, t) {
	let [n, r] = e > t ? [e, t] : [t, e];
	return (n + .05) / (r + .05);
}
// src/utils/invoiceNumber.ts
function PO(e, t, n, r, i) {
	return e.replace(/\{YYYY\}/g, String(n).padStart(4, "0")).replace(/\{YY\}/g, String(n % 100).padStart(2, "0")).replace(/\{MM\}/g, String(r).padStart(2, "0")).replace(/\{DD\}/g, String(i).padStart(2, "0")).replace(/\{(#+)\}/g, (e, n) => String(t).padStart(n.length, "0"));
}
// src/utils/fileName.ts
var FO = {
	ä: "ae",
	ö: "oe",
	ü: "ue",
	ß: "ss",
	Ä: "Ae",
	Ö: "Oe",
	Ü: "Ue"
}, 
// src/utils/settingsAccess.ts
IO = ["mcp"], 
// src/views/SettingsView.vue?vue&type=script&setup=true&lang.ts
LO = { class: "rw-view rw-view--narrow" }, RO = { class: "rw-settings-title" }, zO = {
	key: 0,
	class: "rw-settingspage"
}, ek = { class: "rw-settingspage__content" }, tk = { class: "rw-section" }, nk = { class: "rw-field" }, rk = { class: "rw-field" }, ik = { class: "rw-form-row" }, ak = { class: "rw-field" }, ok = { class: "rw-field" }, sk = { class: "rw-form-row" }, ck = { class: "rw-field" }, lk = ["placeholder"], uk = { class: "rw-field" }, dk = ["placeholder"], fk = { class: "rw-form-row" }, pk = { class: "rw-field" }, mk = ["placeholder"], hk = { class: "rw-field" }, gk = ["placeholder"], _k = { class: "rw-field" }, vk = ["placeholder"], yk = { class: "rw-hint" }, bk = { class: "rw-form-row" }, xk = { class: "rw-field" }, Sk = { class: "rw-field" }, Ck = { class: "rw-field" }, wk = { class: "rw-hint" }, Tk = { class: "rw-field" }, Ek = ["value"], Dk = { class: "rw-hint" }, Ok = { class: "rw-section" }, kk = { class: "rw-field" }, Ak = ["placeholder"], jk = { class: "rw-hint" }, Mk = { class: "rw-form-row" }, Nk = { class: "rw-field" }, Pk = { class: "rw-field" }, Fk = { class: "rw-field" }, Ik = { class: "rw-hint" }, Lk = { class: "rw-field" }, Rk = ["placeholder"], zk = { class: "rw-form-row" }, eA = { class: "rw-field" }, tA = { class: "rw-field" }, nA = { class: "rw-hint" }, rA = { class: "rw-section" }, iA = { class: "rw-field rw-field--inline" }, aA = { class: "rw-accent" }, oA = ["aria-label"], sA = { class: "rw-field" }, cA = { class: "rw-accent-preview" }, lA = { class: "rw-hint" }, uA = {
	key: 0,
	class: "rw-hint"
}, dA = { class: "rw-field" }, fA = { class: "rw-logo" }, pA = ["src", "alt"], mA = {
	key: 1,
	class: "rw-logo__empty"
}, hA = { class: "rw-logo__actions" }, gA = { class: "rw-hint" }, _A = { class: "rw-field" }, vA = { class: "rw-hint" }, yA = { class: "rw-field" }, bA = { class: "rw-hint" }, xA = { class: "rw-field" }, SA = ["placeholder"], CA = { class: "rw-hint" }, wA = { class: "rw-section" }, TA = { class: "rw-field" }, EA = { class: "rw-hint" }, DA = { class: "rw-field" }, OA = { class: "rw-hint" }, kA = { class: "rw-field rw-reset-mode" }, AA = { class: "rw-hint" }, jA = { class: "rw-section" }, MA = { class: "rw-field" }, NA = { class: "rw-hint" }, PA = { class: "rw-field rw-reset-mode" }, FA = { class: "rw-hint" }, IA = { class: "rw-section" }, LA = { class: "rw-field" }, RA = { class: "rw-hint" }, zA = { class: "rw-section" }, ej = {
	key: 0,
	class: "rw-field"
}, tj = ["placeholder"], nj = { class: "rw-hint" }, rj = {
	key: 1,
	class: "rw-field tax-rate-field"
}, ij = ["value"], aj = { class: "rw-field" }, oj = ["onUpdate:modelValue", "aria-label"], sj = ["onUpdate:modelValue", "placeholder"], cj = { class: "rw-hint" }, lj = { class: "rw-field" }, uj = ["placeholder"], dj = { class: "rw-section" }, fj = { class: "rw-field rw-field--narrow" }, pj = { class: "rw-hint" }, mj = { class: "rw-section" }, hj = { class: "rw-field" }, gj = { class: "rw-hint" }, _j = { class: "rw-form-row" }, vj = { class: "rw-field" }, yj = { class: "rw-field" }, bj = { class: "rw-section" }, xj = { class: "rw-field" }, Sj = { class: "rw-archive-folder" }, Cj = {
	key: 0,
	class: "rw-archive-folder__path"
}, wj = {
	key: 1,
	class: "rw-archive-folder__empty"
}, Tj = { class: "rw-field" }, Ej = ["placeholder"], Dj = { class: "rw-hint" }, Oj = { class: "rw-section" }, kj = { class: "rw-hint" }, Aj = { class: "rw-form-row" }, jj = { class: "rw-field" }, Mj = { class: "rw-field rw-field--narrow" }, Nj = { class: "rw-field rw-field--narrow" }, Pj = { value: "none" }, Fj = { class: "rw-form-row" }, Ij = { class: "rw-field" }, Lj = { class: "rw-field" }, Rj = ["placeholder"], zj = { class: "smtp-test" }, eM = { class: "rw-section" }, tM = { class: "rw-hint" }, nM = { class: "rw-form-row" }, rM = { class: "rw-field" }, iM = { class: "rw-field rw-field--narrow" }, aM = { class: "rw-field rw-field--narrow" }, oM = { class: "rw-form-row" }, sM = { class: "rw-field" }, cM = { class: "rw-field" }, lM = ["placeholder"], uM = { class: "rw-section" }, dM = { class: "rw-hint" }, fM = { class: "rw-section" }, pM = { class: "rw-hint rw-access-intro" }, mM = { class: "rw-access-group" }, hM = { class: "rw-access-label" }, gM = { class: "rw-hint rw-access-desc" }, _M = { class: "rw-access-group" }, vM = { class: "rw-access-label" }, yM = { class: "rw-hint rw-access-desc" }, bM = { class: "rw-section" }, xM = { class: "rw-section" }, SM = {
	key: 0,
	class: "rw-section"
}, CM = { class: "rw-action-bar" }, 
// src/views/SettingsView.vue
wM = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "SettingsView",
	setup(e) {
		let t = Oi(), n = km(), r = bd(), i = xd(), a = (e) => function(e, t) {
			return !IO.includes(e) || t?.isNextcloudAdmin === !0;
		}(e, r.info), o = T([]);
		C(() => n.settings, () => {
			if (n.settings === null) return;
			let e = n.taxRateOptions;
			o.value = e.map((e) => ({
				percentInput: function(e) {
					let t = e / 100;
					return Number.isInteger(t) ? String(t) : t.toFixed(1).replace(".", ",");
				}(e.rateBp),
				label: e.label ?? ""
			}));
		}, { immediate: !0 });
		let s = T(null), c = [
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
		], u = {
			customerNumber: y("rechnungswerk", "Kundennummer"),
			contactPerson: y("rechnungswerk", "Ansprechpartner"),
			orderNumber: y("rechnungswerk", "Bestellnummer"),
			referenceNumber: y("rechnungswerk", "Referenznummer"),
			buyerReference: y("rechnungswerk", "Leitweg-ID"),
			contractNumber: y("rechnungswerk", "Vertragsnummer"),
			projectReference: y("rechnungswerk", "Projekt"),
			supplierNumber: y("rechnungswerk", "Lieferantennummer")
		}, d = xm.map((e) => ({
			value: e,
			label: u[e]
		})), f = T([]), p = A(() => {
			let e = f.value, t = s.value?.timezone ?? "";
			return t !== "" && !e.includes(t) && (e = [t, ...e]), [{
				id: "",
				label: y("rechnungswerk", "Automatisch")
			}, ...e.map((e) => ({
				id: e,
				label: e
			}))];
		}), m = A({
			get: () => s.value?.timezone ?? "",
			set(e) {
				s.value && (s.value.timezone = e || null);
			}
		}), h = A(() => !!s.value?.vatId?.trim() || !!s.value?.registerNumber?.trim()), g = A(() => [
			{
				label: y("rechnungswerk", "Firma"),
				items: [
					{
						key: "firma",
						label: y("rechnungswerk", "Firma"),
						icon: yT
					},
					{
						key: "bank",
						label: y("rechnungswerk", "Bankverbindung"),
						icon: wT
					},
					{
						key: "branding",
						label: y("rechnungswerk", "Branding"),
						icon: kT
					}
				]
			},
			{
				label: y("rechnungswerk", "Belege"),
				items: [
					{
						key: "rechnungsnummer",
						label: y("rechnungswerk", "Rechnungsnummer"),
						icon: Ec
					},
					{
						key: "angebotsnummer",
						label: y("rechnungswerk", "Angebotsnummer"),
						icon: PT
					},
					{
						key: "dateiname",
						label: y("rechnungswerk", "PDF-Dateiname"),
						icon: Io
					},
					{
						key: "texte",
						label: y("rechnungswerk", "Standardtexte"),
						icon: zT
					}
				]
			},
			{
				label: y("rechnungswerk", "Buchhaltung"),
				items: [{
					key: "steuer",
					label: y("rechnungswerk", "Steuer"),
					icon: iE
				}, {
					key: "zahlung",
					label: y("rechnungswerk", "Zahlung"),
					icon: lE
				}]
			},
			{
				label: y("rechnungswerk", "Versand"),
				items: [
					{
						key: "versand",
						label: y("rechnungswerk", "Versand"),
						icon: mE
					},
					{
						key: "smtp",
						label: y("rechnungswerk", "Eigenes SMTP-Konto"),
						icon: yE
					},
					{
						key: "datev",
						label: y("rechnungswerk", "DATEV-Rückmeldung"),
						icon: wE
					}
				]
			},
			{
				label: y("rechnungswerk", "Ablage & Zugriff"),
				items: [{
					key: "ablage",
					label: y("rechnungswerk", "Ablage in Nextcloud"),
					icon: kE
				}, {
					key: "zugriff",
					label: y("rechnungswerk", "Zugriff & Administration"),
					icon: PE
				}]
			},
			{
				label: y("rechnungswerk", "Lizenz"),
				items: [
					{
						key: "werkplus",
						label: y("rechnungswerk", "WerkPlus"),
						icon: zE
					},
					{
						key: "apikeys",
						label: y("rechnungswerk", "API-Schlüssel"),
						icon: iD
					},
					{
						key: "mcp",
						label: y("rechnungswerk", "KI-Zugriff über MCP"),
						icon: FS
					}
				]
			}
		].map((e) => ({
			...e,
			items: e.items.filter((e) => a(e.key))
		}))), _ = T("firma");
		function v() {
			t.push({ name: "text-snippets" });
		}
		let ee = T(null), b = T(!1), te = T(""), ne = T(null);
		async function re(e) {
			te.value = e, await kt(), ne.value?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}
		let S = T(!1), w = T(!1), ie = T(!1), ae = T(!1), oe = T(!1), se = T(0), ce = T((/* @__PURE__ */ new Date()).getFullYear()), le = T((/* @__PURE__ */ new Date()).getMonth() + 1), ue = T((/* @__PURE__ */ new Date()).getDate()), O = T(null), de = T(0), fe = T(null), pe = T(null), me = A(() => s.value?.accentColor || "#2c3e50"), he = A(() => ({
			background: me.value,
			color: function(e) {
				let t = MO(e);
				return t === null ? "#000000" : NO(t, 1) >= NO(t, 0) ? "#ffffff" : "#000000";
			}(me.value)
		})), ge = A(() => function(e) {
			let t = MO(e);
			return t !== null && NO(t, 1) < 4.5;
		}(me.value));
		function _e(e) {
			s.value && (s.value.accentColor = e ?? null);
		}
		let k = T([]), ve = T([]), ye = T([]), be = T(!1), xe = T(!1), Se = T(""), Ce = null, we = T(""), Te = T(""), Ee = T(!1), M = T(""), De = T(!1), Oe = T(!1), ke = A(() => s.value?.logoFileId ? ((e) => `${fl("/settings/logo")}?v=${e}`)(s.value.logoFileId) : ""), Ae = A(() => be.value ? y("rechnungswerk", "Suche läuft\xA0…") : Se.value.trim().length < 2 ? y("rechnungswerk", "Tippe einen Namen (mind. 2 Zeichen), um Nutzer oder Gruppen zu finden.") : y("rechnungswerk", "Keine Treffer.")), je = A(() => s.value?.numberResetMode === "continuous" || ce.value === O.value ? se.value : 0), N = A(() => je.value + 1), Me = A(() => {
			if (!s.value) return "";
			let e = pe.value && pe.value > 0 ? pe.value : N.value;
			return PO(s.value.numberFormat || "RE-{YYYY}-{####}", e, ce.value, le.value, ue.value);
		}), Ne = A(() => {
			if (!s.value) return "";
			let e = s.value.quoteNumberResetMode === "continuous" || ce.value === fe.value ? de.value : 0;
			return PO(s.value.quoteNumberFormat || "AN-{YYYY}-{####}", e + 1, ce.value, le.value, ue.value);
		}), Pe = A(() => s.value ? function(e, t) {
			let n = (e) => String(e).padStart(2, "0"), r = {
				"{nummer}": t.nummer,
				"{YYYY}": String(t.date.getFullYear()),
				"{MM}": n(t.date.getMonth() + 1),
				"{DD}": n(t.date.getDate()),
				"{kunde}": t.kunde.replace(/[äöüßÄÖÜ]/g, (e) => FO[e] ?? e),
				"{typ}": t.typ
			}, i = e.replace(/\{nummer\}|\{YYYY\}|\{MM\}|\{DD\}|\{kunde\}|\{typ\}/g, (e) => r[e]);
			return ((i = i.replace(/[/\\:*?"<>|]/g, "-").replace(/\s+/g, " ").replace(/^[\s.]+|[\s.]+$/g, "").slice(0, 120)) || "rechnung-1") + ".pdf";
		}(s.value.fileNameFormat || "{nummer}", {
			nummer: Me.value,
			date: /* @__PURE__ */ new Date(),
			kunde: "Muster GmbH",
			typ: "Rechnung"
		}) : "");
		yn(async () => {
			try {
				await n.fetch(), F();
				let e = await _d();
				k.value = Fe(e.admins), ve.value = Fe(e.users);
			} catch (e) {
				pt(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function Fe(e) {
			return e.map((e) => ({
				id: e,
				type: e.startsWith("group:") ? "group" : "user",
				displayName: e.replace(/^(user|group):/, "")
			}));
		}
		function Ie(e) {
			Se.value = e, Ce && clearTimeout(Ce), e.trim().length < 2 ? (ye.value = [], be.value = !1) : (be.value = !0, Ce = setTimeout(async () => {
				try {
					ye.value = await yd(e.trim());
				} catch {
					ye.value = [];
				} finally {
					be.value = !1;
				}
			}, 300));
		}
		function F() {
			let e = n.settings;
			if (e) {
				se.value = e.numberCounter, O.value = e.numberCounterYear, de.value = e.quoteNumberCounter, fe.value = e.quoteNumberCounterYear;
				{
					let t = e.numberResetMode === "continuous" || ce.value === e.numberCounterYear ? e.numberCounter : 0;
					pe.value = t + 1;
				}
				ee.value = e.archiveFolderPath ?? null, f.value = e.timezones ?? [], s.value = {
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
					...i ? {
						sepaCreditorId: e.sepaCreditorId ?? "",
						sepaPrenoticeDays: e.sepaPrenoticeDays,
						sepaLeadDays: e.sepaLeadDays
					} : {}
				};
			}
		}
		function Le(e) {
			s.value && (e ? S.value = !0 : s.value.smallBusiness = !1);
		}
		function Re() {
			S.value = !1, s.value && (s.value.smallBusiness = !0);
		}
		function I(e) {
			s.value && (e ? w.value = !0 : s.value.datevAutoSend = !1);
		}
		function ze() {
			w.value = !1, s.value && (s.value.datevAutoSend = !0);
		}
		function et(e) {
			s.value && (e ? ie.value = !0 : s.value.archiveEnabled = !1);
		}
		function tt() {
			ie.value = !1, s.value && (s.value.archiveEnabled = !0);
		}
		function it(e) {
			s.value && e !== s.value.numberResetMode && (e === "continuous" ? ae.value = !0 : s.value.numberResetMode = "yearly");
		}
		function at() {
			ae.value = !1, s.value && (s.value.numberResetMode = "continuous");
		}
		function ot(e) {
			s.value && e !== s.value.quoteNumberResetMode && (e === "continuous" ? oe.value = !0 : s.value.quoteNumberResetMode = "yearly");
		}
		function st() {
			oe.value = !1, s.value && (s.value.quoteNumberResetMode = "continuous");
		}
		async function R() {
			let e;
			try {
				e = await gu(y("rechnungswerk", "Zielordner für die Ablage wählen")).setMultiSelect(!1).setMimeTypeFilter(["httpd/unix-directory"]).allowDirectories(!0).addButton({
					label: y("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof pu) return;
				pt(e, y("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				b.value = !0, te.value = "";
				try {
					let t = await Dm(e);
					s.value && (s.value.archiveFolderId = t.archiveFolderId), ee.value = t.archiveFolderPath;
				} catch (e) {
					pt(e, y("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				} finally {
					b.value = !1;
				}
			}
		}
		async function ct() {
			b.value = !0, te.value = "";
			try {
				await Om(), s.value && (s.value.archiveFolderId = null, s.value.archiveEnabled = !1), ee.value = null;
			} catch (e) {
				pt(e, y("rechnungswerk", "Zielordner konnte nicht entfernt werden."));
			} finally {
				b.value = !1;
			}
		}
		async function lt() {
			let e;
			try {
				e = await gu(y("rechnungswerk", "Firmenlogo wählen")).setMultiSelect(!1).setMimeTypeFilter([
					"image/png",
					"image/jpeg",
					"image/gif"
				]).addButton({
					label: y("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof pu) return;
				pt(e, y("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				Oe.value = !0, te.value = "";
				try {
					let t = await Tm(e);
					s.value && (s.value.logoFileId = t.logoFileId);
				} catch (e) {
					pt(e, y("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				} finally {
					Oe.value = !1;
				}
			}
		}
		async function ut() {
			Oe.value = !0, te.value = "";
			try {
				await Em(), s.value && (s.value.logoFileId = null);
			} catch (e) {
				pt(e, y("rechnungswerk", "Logo konnte nicht entfernt werden."));
			} finally {
				Oe.value = !1;
			}
		}
		async function dt() {
			if (!s.value) return;
			te.value = "";
			let e = (s.value.numberFormat || "").trim();
			if (s.value.numberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(e)) {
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
					issued: je.value
				}));
				return;
			}
			let r = (s.value.quoteNumberFormat || "").trim();
			if (s.value.quoteNumberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(r)) {
				re(y("rechnungswerk", "Bei jährlichem Angebots-Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let i = (s.value.fileNameFormat || "").trim();
			if (i !== "" && !i.includes("{nummer}")) {
				re(y("rechnungswerk", "Das Dateinamen-Schema muss den Platzhalter {nummer} enthalten, damit Dateinamen eindeutig bleiben."));
				return;
			}
			let a = [
				{
					value: s.value.contactEmail,
					label: y("rechnungswerk", "Kontakt-E-Mail")
				},
				{
					value: s.value.smtpFromEmail,
					label: y("rechnungswerk", "Absender-E-Mail")
				},
				{
					value: s.value.datevUploadMail,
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
			let c = [];
			for (let e of o.value) {
				let t = ff(e.percentInput);
				if (t === null) {
					re(y("rechnungswerk", "Steuersätze bitte mit höchstens einer Nachkommastelle angeben (0 bis 99,9 %)."));
					return;
				}
				let n = e.label.trim();
				c.push({
					rateBp: t,
					label: n === "" ? null : n
				});
			}
			if (!s.value.smallBusiness && !c.some((e) => e.rateBp === s.value.defaultTaxRateBp)) re(y("rechnungswerk", "Der Standard-USt-Satz muss einer der konfigurierten Steuersätze sein."));
			else {
				xe.value = !0;
				try {
					let e = { ...s.value };
					e.taxRates = c, t > N.value && (e.numberCounter = t - 1), delete e.logoFileId, delete e.archiveFolderId, we.value !== "" && (e.smtpPassword = we.value), Te.value !== "" && (e.imapPassword = Te.value);
					try {
						await n.save(e);
					} catch (e) {
						pt(e, y("rechnungswerk", "Speichern der Einstellungen fehlgeschlagen."));
						return;
					}
					try {
						await vd({
							admins: k.value.map((e) => e.id),
							users: ve.value.map((e) => e.id)
						});
					} catch (e) {
						pt(e, y("rechnungswerk", "Einstellungen gespeichert, aber die Zugriffsrechte konnten nicht gespeichert werden. Bitte erneut speichern."));
						return;
					}
					we.value = "", Te.value = "", F();
				} finally {
					xe.value = !1;
				}
			}
		}
		async function ft() {
			if (s.value?.smtpHost) {
				Ee.value = !0, M.value = "";
				try {
					await Sm({
						host: s.value.smtpHost,
						port: s.value.smtpPort ?? 587,
						security: s.value.smtpSecurity || "starttls",
						user: s.value.smtpUser ?? "",
						password: we.value
					}), De.value = !0, M.value = y("rechnungswerk", "Verbindung erfolgreich.");
				} catch (e) {
					De.value = !1, M.value = e.message ?? y("rechnungswerk", "Verbindung fehlgeschlagen.");
				} finally {
					Ee.value = !1;
				}
			}
		}
		function pt(e, t) {
			re(e.message ?? t), console.error("[rechnungswerk] settings:", e);
		}
		return (e, t) => (Y(), V("div", LO, [
			D("h2", RO, W(H(y)("rechnungswerk", "Verwaltung")), 1),
			D("div", {
				ref_key: "errorAnchor",
				ref: ne
			}, [te.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: te.value
			}, null, 8, ["text"])) : q("", !0)], 512),
			s.value ? (Y(), V("div", zO, [L(zS, {
				groups: g.value,
				modelValue: _.value,
				ariaLabel: H(y)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": t[0] ||= (e) => _.value = e
			}, null, 8, [
				"groups",
				"modelValue",
				"ariaLabel"
			]), D("div", ek, [
				X(D("section", tk, [
					D("h3", null, W(H(y)("rechnungswerk", "Firma")), 1),
					D("label", nk, [D("span", null, W(H(y)("rechnungswerk", "Firmenname")), 1), X(D("input", {
						"onUpdate:modelValue": t[1] ||= (e) => s.value.companyName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[E, s.value.companyName]])]),
					D("label", rk, [D("span", null, W(H(y)("rechnungswerk", "Adresse")), 1), X(D("textarea", {
						"onUpdate:modelValue": t[2] ||= (e) => s.value.companyAddress = e,
						class: "rw-input",
						rows: "3"
					}, null, 512), [[E, s.value.companyAddress]])]),
					D("div", ik, [D("label", ak, [D("span", null, W(H(y)("rechnungswerk", "USt-IdNr.")), 1), X(D("input", {
						"onUpdate:modelValue": t[3] ||= (e) => s.value.vatId = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[E, s.value.vatId]])]), D("label", ok, [D("span", null, W(H(y)("rechnungswerk", "Steuernummer")), 1), X(D("input", {
						"onUpdate:modelValue": t[4] ||= (e) => s.value.taxNumber = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[E, s.value.taxNumber]])])]),
					D("div", sk, [D("label", ck, [D("span", null, W(H(y)("rechnungswerk", "Registergericht")), 1), X(D("input", {
						"onUpdate:modelValue": t[5] ||= (e) => s.value.registerCourt = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. Amtsgericht Stuttgart")
					}, null, 8, lk), [[E, s.value.registerCourt]])]), D("label", uk, [D("span", null, W(H(y)("rechnungswerk", "Registernummer")), 1), X(D("input", {
						"onUpdate:modelValue": t[6] ||= (e) => s.value.registerNumber = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. HRB 12345")
					}, null, 8, dk), [[E, s.value.registerNumber]])])]),
					D("div", fk, [D("label", pk, [D("span", null, W(H(y)("rechnungswerk", "Sitz")), 1), X(D("input", {
						"onUpdate:modelValue": t[7] ||= (e) => s.value.registeredOffice = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. Stuttgart")
					}, null, 8, mk), [[E, s.value.registeredOffice]])]), D("label", hk, [D("span", null, W(H(y)("rechnungswerk", "Webseite")), 1), X(D("input", {
						"onUpdate:modelValue": t[8] ||= (e) => s.value.website = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. www.beispiel.de")
					}, null, 8, gk), [[E, s.value.website]])])]),
					D("label", _k, [D("span", null, W(H(y)("rechnungswerk", "Geschäftsführung oder Vorstand")), 1), X(D("input", {
						"onUpdate:modelValue": t[9] ||= (e) => s.value.management = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. Geschäftsführer: Max Mustermann")
					}, null, 8, vk), [[E, s.value.management]])]),
					D("p", yk, W(H(y)("rechnungswerk", "Pflichtangaben im Fuß: GmbH, UG und AG nennen Sitz, Registergericht und Registernummer, dazu GmbH und UG alle Geschäftsführer, eine AG alle Vorstandsmitglieder und den Vorsitz des Vorstands, jeweils mit ausgeschriebenem Vornamen. Gibt es einen Aufsichtsrat, gehört dessen Vorsitz in den zusätzlichen Text im Fuß. Eine GmbH & Co. KG nennt dort zusätzlich Firma, Sitz, Registergericht, Registernummer und Geschäftsführer der Komplementärin. Eingetragene Kaufleute, OHG und KG nennen Sitz, Registergericht und Registernummer. Der Sitz ist der Ort laut Handelsregister und steht zusätzlich zur Anschrift, auch wenn der Ort derselbe ist. Leere Felder erscheinen nicht auf der Rechnung.")), 1),
					h.value ? q("", !0) : (Y(), z(H(Q), {
						key: 0,
						type: "warning",
						heading: H(y)("rechnungswerk", "Deine E-Rechnungen lösen bei Prüfprogrammen einen Fehler aus."),
						text: H(y)("rechnungswerk", "Ohne USt-IdNr. oder Registernummer (z. B. Handelsregister) meldet die Prüfung nach EN 16931 einen Fehler. Steuerlich ist das unschädlich, die Steuernummer reicht als Pflichtangabe. Manche Unternehmen weisen solche Rechnungen aber automatisch zurück. Trage für Rechnungen an Unternehmen deshalb eines der beiden Felder ein. Eine USt-IdNr. kannst du kostenlos beim Bundeszentralamt für Steuern beantragen, auch als Kleinunternehmer.")
					}, null, 8, ["heading", "text"])),
					D("div", bk, [
						D("label", xk, [D("span", null, W(H(y)("rechnungswerk", "Ansprechpartner")), 1), X(D("input", {
							"onUpdate:modelValue": t[10] ||= (e) => s.value.contactPerson = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[E, s.value.contactPerson]])]),
						D("label", Sk, [D("span", null, W(H(y)("rechnungswerk", "Telefon")), 1), X(D("input", {
							"onUpdate:modelValue": t[11] ||= (e) => s.value.contactPhone = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[E, s.value.contactPhone]])]),
						D("label", Ck, [D("span", null, W(H(y)("rechnungswerk", "Kontakt-E-Mail")), 1), X(D("input", {
							"onUpdate:modelValue": t[12] ||= (e) => s.value.contactEmail = e,
							class: "rw-input",
							type: "email"
						}, null, 512), [[E, s.value.contactEmail]])])
					]),
					D("p", wk, W(H(y)("rechnungswerk", "Ansprechpartner und Kontaktdaten erscheinen auf jeder Rechnung (für Rückfragen des Kunden).")), 1),
					D("label", Tk, [D("span", null, W(H(y)("rechnungswerk", "Zeitzone")), 1), X(D("select", {
						"onUpdate:modelValue": t[13] ||= (e) => m.value = e,
						class: "rw-input"
					}, [(Y(!0), V(P, null, l(p.value, (e) => (Y(), V("option", {
						key: e.id,
						value: e.id
					}, W(e.label), 9, Ek))), 128))], 512), [[x, m.value]])]),
					D("p", Dk, W(H(y)("rechnungswerk", "Bestimmt, welcher Tag „heute“ ist: Rechnungsdatum, Jahr der Rechnungsnummer, Fälligkeit und Zahlungsdatum. Automatisch nimmt die Zeitzone des Servers, ist dort keine eingestellt, Europe/Berlin.")), 1)
				], 512), [[zt, _.value === "firma"]]),
				X(D("section", Ok, [
					D("h3", null, W(H(y)("rechnungswerk", "Bankverbindung")), 1),
					D("label", kk, [D("span", null, W(H(y)("rechnungswerk", "Kontoinhaber")), 1), X(D("input", {
						"onUpdate:modelValue": t[14] ||= (e) => s.value.accountHolder = e,
						class: "rw-input",
						type: "text",
						maxlength: "70",
						placeholder: s.value.companyName ?? ""
					}, null, 8, Ak), [[E, s.value.accountHolder]])]),
					D("p", jk, W(H(y)("rechnungswerk", "Leer lassen, wenn das Konto auf den Firmennamen läuft.")), 1),
					D("div", Mk, [D("label", Nk, [D("span", null, W(H(y)("rechnungswerk", "IBAN")), 1), X(D("input", {
						"onUpdate:modelValue": t[15] ||= (e) => s.value.iban = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[E, s.value.iban]])]), D("label", Pk, [D("span", null, W(H(y)("rechnungswerk", "BIC")), 1), X(D("input", {
						"onUpdate:modelValue": t[16] ||= (e) => s.value.bic = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[E, s.value.bic]])])]),
					D("label", Fk, [D("span", null, W(H(y)("rechnungswerk", "Bankname")), 1), X(D("input", {
						"onUpdate:modelValue": t[17] ||= (e) => s.value.bankName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[E, s.value.bankName]])]),
					L(H(nt), {
						type: "switch",
						modelValue: s.value.girocodeEnabled,
						disabled: !s.value.iban && !s.value.girocodeEnabled,
						"onUpdate:modelValue": t[18] ||= (e) => {
							s.value && (s.value.girocodeEnabled = e);
						}
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Girocode (Bezahl-QR-Code) auf Rechnungen anzeigen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					D("p", Ik, W(H(y)("rechnungswerk", "Druckt einen EPC-QR-Code neben die Bankverbindung: Kunden scannen ihn mit der Banking-App, Empfänger, Betrag und Verwendungszweck sind vorausgefüllt. Erscheint nur auf Rechnungen zum Überweisen mit positivem Betrag, nicht auf Stornobelegen, Lastschrift- oder Bar-Rechnungen.")), 1),
					H(i) ? (Y(), V(P, { key: 0 }, [
						D("h3", null, W(H(y)("rechnungswerk", "SEPA-Lastschrift")), 1),
						D("label", Lk, [D("span", null, W(H(y)("rechnungswerk", "Gläubiger-ID")), 1), X(D("input", {
							"onUpdate:modelValue": t[19] ||= (e) => s.value.sepaCreditorId = e,
							class: "rw-input",
							type: "text",
							maxlength: "35",
							placeholder: H(y)("rechnungswerk", "z. B. DE98ZZZ09999999999")
						}, null, 8, Rk), [[E, s.value.sepaCreditorId]])]),
						D("div", zk, [D("label", eA, [D("span", null, W(H(y)("rechnungswerk", "Vorabankündigung (Kalendertage)")), 1), X(D("input", {
							"onUpdate:modelValue": t[20] ||= (e) => s.value.sepaPrenoticeDays = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "60",
							step: "1"
						}, null, 512), [[
							E,
							s.value.sepaPrenoticeDays,
							void 0,
							{ number: !0 }
						]])]), D("label", tA, [D("span", null, W(H(y)("rechnungswerk", "Einreichungsvorlauf (Bankarbeitstage)")), 1), X(D("input", {
							"onUpdate:modelValue": t[21] ||= (e) => s.value.sepaLeadDays = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "10",
							step: "1"
						}, null, 512), [[
							E,
							s.value.sepaLeadDays,
							void 0,
							{ number: !0 }
						]])])]),
						D("p", nA, W(H(y)("rechnungswerk", "Eingezogen wird auf das Konto oben. Die Rechnung kündigt den Einzug an; 14 Tage sind die Regel, kürzer nur, wenn es mit dem Kunden vereinbart ist. Der Vorlauf gibt an, wie viele Bankarbeitstage vor dem Einzugsdatum die Datei bei der Bank sein muss.")), 1)
					], 64)) : q("", !0)
				], 512), [[zt, _.value === "bank"]]),
				X(D("section", rA, [
					D("h3", null, W(H(y)("rechnungswerk", "Branding")), 1),
					D("div", iA, [D("span", null, W(H(y)("rechnungswerk", "Akzentfarbe")), 1), D("div", aA, [L(H(pT), {
						modelValue: me.value,
						advancedFields: "",
						"onUpdate:modelValue": _e
					}, {
						default: j(() => [D("button", {
							type: "button",
							class: "rw-accent__trigger",
							"aria-label": H(y)("rechnungswerk", "Akzentfarbe") + ": " + me.value.toUpperCase(),
							style: rt(he.value)
						}, W(me.value.toUpperCase()), 13, oA)]),
						_: 1
					}, 8, ["modelValue"]), s.value.accentColor ? (Y(), z(H(J), {
						key: 0,
						variant: "tertiary",
						onClick: t[22] ||= (e) => s.value.accentColor = null
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Zurücksetzen")), 1)]),
						_: 1
					})) : q("", !0)])]),
					D("div", sA, [
						D("table", cA, [D("thead", null, [D("tr", { style: rt(he.value) }, [...t[56] ||= [
							D("th", null, "Beschreibung", -1),
							D("th", { class: "num" }, "Menge", -1),
							D("th", { class: "num" }, "Einzelpreis", -1),
							D("th", { class: "num" }, "Betrag", -1)
						]], 4)]), t[57] ||= D("tbody", null, [D("tr", null, [
							D("td", null, "Beratungsleistung"),
							D("td", { class: "num" }, "2"),
							D("td", { class: "num" }, "95,00 €"),
							D("td", { class: "num" }, "190,00 €")
						])], -1)]),
						D("p", lA, W(H(y)("rechnungswerk", "So erscheint die Kopfzeile der Positionstabelle auf der Rechnung.")), 1),
						ge.value ? (Y(), V("p", uA, W(H(y)("rechnungswerk", "Auf dieser Farbe wäre weiße Schrift zu blass, deshalb steht sie schwarz auf der Rechnung. Die Farbe selbst bleibt unverändert.")), 1)) : q("", !0)
					]),
					D("div", dA, [
						D("span", null, W(H(y)("rechnungswerk", "Firmenlogo")), 1),
						D("div", fA, [s.value.logoFileId ? (Y(), V("img", {
							key: 0,
							src: ke.value,
							alt: H(y)("rechnungswerk", "Firmenlogo"),
							class: "rw-logo__preview"
						}, null, 8, pA)) : (Y(), V("span", mA, W(H(y)("rechnungswerk", "Kein Logo gewählt")), 1)), D("div", hA, [L(H(J), {
							disabled: Oe.value,
							onClick: lt
						}, {
							default: j(() => [B(W(s.value.logoFileId ? H(y)("rechnungswerk", "Logo ändern") : H(y)("rechnungswerk", "Logo wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]), s.value.logoFileId ? (Y(), z(H(J), {
							key: 0,
							variant: "tertiary",
							disabled: Oe.value,
							onClick: ut
						}, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0)])]),
						D("p", gA, W(H(y)("rechnungswerk", "Wird oben auf der Rechnung angezeigt. PNG, JPEG oder GIF.")), 1)
					]),
					D("div", _A, [
						D("span", null, W(H(y)("rechnungswerk", "Position des Logos")), 1),
						(Y(), V(P, null, l(c, (e) => L(H(nt), {
							key: e.value,
							type: "radio",
							name: "rw-logo-position",
							value: e.value,
							modelValue: s.value.logoPosition,
							"onUpdate:modelValue": t[23] ||= (e) => {
								s.value && (s.value.logoPosition = e);
							}
						}, {
							default: j(() => [B(W(e.label), 1)]),
							_: 2
						}, 1032, ["value", "modelValue"])), 64)),
						D("p", vA, W(H(y)("rechnungswerk", "Ohne Logo steht an dieser Stelle der Firmenname.")), 1)
					]),
					D("div", yA, [
						D("span", null, W(H(y)("rechnungswerk", "Angaben im Infoblock")), 1),
						(Y(!0), V(P, null, l(H(d), (e) => (Y(), z(H(nt), {
							key: e.value,
							modelValue: !s.value.infoHidden.includes(e.value),
							"onUpdate:modelValue": (t) => function(e, t) {
								s.value && (s.value.infoHidden = mT(s.value.infoHidden, e, t));
							}(e.value, t)
						}, {
							default: j(() => [B(W(e.label), 1)]),
							_: 2
						}, 1032, ["modelValue", "onUpdate:modelValue"]))), 128)),
						D("p", bA, W(H(y)("rechnungswerk", "Eingeschaltete Angaben erscheinen rechts neben der Anschrift, wenn sie auf der Rechnung ausgefüllt sind. Rechnungsnummer, Datum, Leistungszeitraum und Fälligkeit stehen immer dort. Die USt-IdNr. des Kunden erscheint bei innergemeinschaftlichen Lieferungen und Reverse Charge, wo sie Pflicht ist. In der E-Rechnung bleiben alle Angaben enthalten.")), 1)
					]),
					D("label", xA, [D("span", null, W(H(y)("rechnungswerk", "Zusätzlicher Text im Fuß")), 1), X(D("textarea", {
						"onUpdate:modelValue": t[24] ||= (e) => s.value.footerText = e,
						class: "rw-input",
						rows: "2",
						maxlength: "300",
						placeholder: H(y)("rechnungswerk", "z. B. Vorstand: Erika Muster (Vorsitzende), Max Beispiel")
					}, null, 8, SA), [[E, s.value.footerText]])]),
					D("p", CA, W(H(y)("rechnungswerk", "Erscheint unter den Firmenangaben im Fuß jeder Seite, etwa für den Vorstand eines Vereins oder den Vorsitz des Aufsichtsrats.")), 1)
				], 512), [[zt, _.value === "branding"]]),
				X(D("section", wA, [
					D("h3", null, W(H(y)("rechnungswerk", "Rechnungsnummer")), 1),
					D("label", TA, [D("span", null, W(H(y)("rechnungswerk", "Format")), 1), X(D("input", {
						"onUpdate:modelValue": t[25] ||= (e) => s.value.numberFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[E, s.value.numberFormat]])]),
					D("p", EA, [
						B(W(H(y)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[58] ||= D("br", null, null, -1),
						B(" " + W(H(y)("rechnungswerk", "Vorschau: {preview}", { preview: Me.value })), 1)
					]),
					D("label", DA, [D("span", null, W(H(y)("rechnungswerk", "Nächste Rechnungsnummer")), 1), X(D("input", {
						"onUpdate:modelValue": t[26] ||= (e) => pe.value = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1"
					}, null, 512), [[
						E,
						pe.value,
						void 0,
						{ number: !0 }
					]])]),
					D("p", OA, W(H(y)("rechnungswerk", "Die laufende Nummer der nächsten Rechnung. Zum Einstieg in eine bestehende Nummernfolge hier den gewünschten Wert setzen. Nummern lassen sich nur vorwärts setzen, nie unter eine bereits vergebene.")), 1),
					D("div", kA, [
						D("span", null, W(H(y)("rechnungswerk", "Nummernkreis")), 1),
						L(H(nt), {
							type: "radio",
							name: "rw-reset-mode",
							value: "yearly",
							modelValue: s.value.numberResetMode,
							"onUpdate:modelValue": it
						}, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						L(H(nt), {
							type: "radio",
							name: "rw-reset-mode",
							value: "continuous",
							modelValue: s.value.numberResetMode,
							"onUpdate:modelValue": it
						}, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					D("p", AA, W(H(y)("rechnungswerk", "Bei „Jährlich zurücksetzen“ muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten, sonst entstehen doppelte Rechnungsnummern. „Fortlaufend“ kommt ohne Jahr aus.")), 1)
				], 512), [[zt, _.value === "rechnungsnummer"]]),
				X(D("section", jA, [
					D("h3", null, W(H(y)("rechnungswerk", "Angebotsnummer")), 1),
					D("label", MA, [D("span", null, W(H(y)("rechnungswerk", "Format")), 1), X(D("input", {
						"onUpdate:modelValue": t[27] ||= (e) => s.value.quoteNumberFormat = e,
						class: "rw-input",
						type: "text",
						placeholder: "AN-{YYYY}-{####}"
					}, null, 512), [[E, s.value.quoteNumberFormat]])]),
					D("p", NA, [
						B(W(H(y)("rechnungswerk", "Eigener, von den Rechnungen unabhängiger Nummernkreis. Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[59] ||= D("br", null, null, -1),
						B(" " + W(H(y)("rechnungswerk", "Vorschau: {preview}", { preview: Ne.value })), 1)
					]),
					D("div", PA, [
						D("span", null, W(H(y)("rechnungswerk", "Nummernkreis")), 1),
						L(H(nt), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "yearly",
							modelValue: s.value.quoteNumberResetMode,
							"onUpdate:modelValue": ot
						}, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						L(H(nt), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "continuous",
							modelValue: s.value.quoteNumberResetMode,
							"onUpdate:modelValue": ot
						}, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					D("p", FA, W(H(y)("rechnungswerk", "Angebote haben keine gesetzliche Nummernkreis-Pflicht; Lücken sind erlaubt. Bei „Jährlich zurücksetzen“ muss das Format dennoch eine Jahreskomponente enthalten.")), 1)
				], 512), [[zt, _.value === "angebotsnummer"]]),
				X(D("section", IA, [
					D("h3", null, W(H(y)("rechnungswerk", "PDF-Dateiname")), 1),
					D("label", LA, [D("span", null, W(H(y)("rechnungswerk", "Schema")), 1), X(D("input", {
						"onUpdate:modelValue": t[28] ||= (e) => s.value.fileNameFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[E, s.value.fileNameFormat]])]),
					D("p", RA, [
						B(W(H(y)("rechnungswerk", "Gilt für Download, Kundenmail und DATEV-Mail. Platzhalter: {nummer} Rechnungsnummer, {YYYY}/{MM}/{DD} Rechnungsdatum, {kunde} Kundenname, {typ} Rechnung/Storno. {nummer} ist Pflicht.")) + " ", 1),
						t[60] ||= D("br", null, null, -1),
						B(" " + W(H(y)("rechnungswerk", "Vorschau: {preview}", { preview: Pe.value })), 1)
					])
				], 512), [[zt, _.value === "dateiname"]]),
				X(D("section", zA, [
					D("h3", null, W(H(y)("rechnungswerk", "Steuer")), 1),
					L(H(nt), {
						type: "switch",
						modelValue: s.value.smallBusiness,
						"onUpdate:modelValue": Le
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Kleinunternehmer nach §19 UStG (kein USt-Ausweis)")), 1)]),
						_: 1
					}, 8, ["modelValue"]),
					s.value.smallBusiness ? (Y(), V("label", ej, [
						D("span", null, W(H(y)("rechnungswerk", "Hinweistext auf der Rechnung (§ 19 UStG)")), 1),
						X(D("textarea", {
							"onUpdate:modelValue": t[29] ||= (e) => s.value.smallBusinessNote = e,
							class: "rw-input",
							rows: "2",
							placeholder: H(hm)
						}, null, 8, tj), [[E, s.value.smallBusinessNote]]),
						D("span", nj, W(H(y)("rechnungswerk", "Erscheint bei aktiviertem Kleinunternehmer-Status auf der Rechnung. Leer lassen für den Standardtext.")), 1)
					])) : q("", !0),
					s.value.smallBusiness ? q("", !0) : (Y(), V("label", rj, [D("span", null, W(H(y)("rechnungswerk", "Standard-USt-Satz")), 1), X(D("select", {
						"onUpdate:modelValue": t[30] ||= (e) => s.value.defaultTaxRateBp = e,
						class: "rw-input"
					}, [(Y(!0), V(P, null, l(H(n).rateOptions(s.value.defaultTaxRateBp), (e) => (Y(), V("option", {
						key: e.rateBp,
						value: e.rateBp
					}, W(H(df)(e.rateBp)), 9, ij))), 128))], 512), [[
						x,
						s.value.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])),
					D("div", aj, [
						D("span", null, W(H(y)("rechnungswerk", "Steuersätze")), 1),
						(Y(!0), V(P, null, l(o.value, (e, t) => (Y(), V("div", {
							key: t,
							class: "rw-taxrate-row"
						}, [
							X(D("input", {
								"onUpdate:modelValue": (t) => e.percentInput = t,
								class: "rw-input",
								type: "text",
								inputmode: "decimal",
								"aria-label": H(y)("rechnungswerk", "Satz in Prozent, Zeile {n}", { n: t + 1 })
							}, null, 8, oj), [[E, e.percentInput]]),
							X(D("input", {
								"onUpdate:modelValue": (t) => e.label = t,
								class: "rw-input",
								type: "text",
								maxlength: "80",
								placeholder: H(y)("rechnungswerk", "Beschriftung für die Steuerzeile (optional)")
							}, null, 8, sj), [[E, e.label]]),
							L(H(J), {
								variant: "tertiary",
								disabled: o.value.length <= 1,
								"aria-label": H(y)("rechnungswerk", "Satz entfernen"),
								onClick: (e) => o.value.splice(t, 1)
							}, {
								icon: j(() => [L(Ph, { size: 20 })]),
								_: 1
							}, 8, [
								"disabled",
								"aria-label",
								"onClick"
							])
						]))), 128)),
						L(H(J), {
							variant: "tertiary",
							onClick: t[31] ||= (e) => o.value.push({
								percentInput: "",
								label: ""
							})
						}, {
							icon: j(() => [L(Cf, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "Satz hinzufügen")), 1)]),
							_: 1
						}),
						D("span", cj, W(H(y)("rechnungswerk", "Satz in Prozent mit einer Nachkommastelle, z. B. 7,8. Die Beschriftung erscheint in der Steuerzeile des Belegs und in der E-Rechnung.")), 1)
					]),
					D("label", lj, [D("span", null, W(H(y)("rechnungswerk", "Vorbelegung Befreiungsgrund (steuerfrei Inland)")), 1), X(D("input", {
						"onUpdate:modelValue": t[32] ||= (e) => s.value.exemptDomesticReasonDefault = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						placeholder: H(y)("rechnungswerk", "Steuerfrei nach § 4 Nr. 12 Buchst. a UStG")
					}, null, 8, uj), [[E, s.value.exemptDomesticReasonDefault]])])
				], 512), [[zt, _.value === "steuer"]]),
				X(D("section", dj, [
					D("h3", null, W(H(y)("rechnungswerk", "Zahlung")), 1),
					D("label", fj, [D("span", null, W(H(y)("rechnungswerk", "Standard-Zahlungsziel (Tage)")), 1), X(D("input", {
						"onUpdate:modelValue": t[33] ||= (e) => s.value.defaultPaymentTermDays = e,
						class: "rw-input",
						type: "number",
						min: "0",
						step: "1",
						placeholder: "14"
					}, null, 512), [[
						E,
						s.value.defaultPaymentTermDays,
						void 0,
						{ number: !0 }
					]])]),
					D("p", pj, W(H(y)("rechnungswerk", "Wird bei neuen Rechnungen als Zahlungsziel vorbelegt. Leer lassen für kein Standardziel.")), 1)
				], 512), [[zt, _.value === "zahlung"]]),
				X(D("section", mj, [
					D("h3", null, W(H(y)("rechnungswerk", "Versand")), 1),
					D("label", hj, [D("span", null, W(H(y)("rechnungswerk", "DATEV-Upload-Mail")), 1), X(D("input", {
						"onUpdate:modelValue": t[34] ||= (e) => s.value.datevUploadMail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[E, s.value.datevUploadMail]])]),
					L(H(nt), {
						type: "switch",
						modelValue: s.value.datevAutoSend,
						disabled: !s.value.datevUploadMail,
						"onUpdate:modelValue": I
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "E-Rechnung beim Festschreiben automatisch an DATEV senden")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					D("p", gj, W(H(y)("rechnungswerk", "Sendet bei jedem Festschreiben automatisch eine E-Mail mit der ZUGFeRD-PDF an die DATEV-Upload-Mail.")), 1),
					D("div", _j, [D("label", vj, [D("span", null, W(H(y)("rechnungswerk", "Absender-Name")), 1), X(D("input", {
						"onUpdate:modelValue": t[35] ||= (e) => s.value.smtpFromName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[E, s.value.smtpFromName]])]), D("label", yj, [D("span", null, W(H(y)("rechnungswerk", "Absender-E-Mail")), 1), X(D("input", {
						"onUpdate:modelValue": t[36] ||= (e) => s.value.smtpFromEmail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[E, s.value.smtpFromEmail]])])])
				], 512), [[zt, _.value === "versand"]]),
				X(D("section", bj, [
					D("h3", null, W(H(y)("rechnungswerk", "Ablage in Nextcloud")), 1),
					D("div", xj, [D("span", null, W(H(y)("rechnungswerk", "Zielordner")), 1), D("div", Sj, [
						ee.value ? (Y(), V("span", Cj, W(ee.value), 1)) : (Y(), V("span", wj, W(H(y)("rechnungswerk", "Kein Ordner gewählt")), 1)),
						L(H(J), {
							disabled: b.value,
							onClick: R
						}, {
							default: j(() => [B(W(ee.value ? H(y)("rechnungswerk", "Ordner ändern") : H(y)("rechnungswerk", "Ordner wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						ee.value ? (Y(), z(H(J), {
							key: 2,
							variant: "tertiary",
							disabled: b.value,
							onClick: ct
						}, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0)
					])]),
					L(H(nt), {
						type: "switch",
						modelValue: s.value.archiveEnabled,
						disabled: !s.value.archiveFolderId,
						"onUpdate:modelValue": et
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "ZUGFeRD-PDF beim Festschreiben automatisch im Zielordner ablegen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					D("label", Tj, [D("span", null, W(H(y)("rechnungswerk", "Unterordner (optional)")), 1), X(D("input", {
						"onUpdate:modelValue": t[37] ||= (e) => s.value.archiveSubfolder = e,
						class: "rw-input",
						type: "text",
						placeholder: H(y)("rechnungswerk", "z. B. {YYYY}")
					}, null, 8, Ej), [[E, s.value.archiveSubfolder]])]),
					D("p", Dj, [
						B(W(H(y)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {MM} Monat, {DD} Tag (Rechnungsdatum). Unterordner werden bei Bedarf angelegt. Vorhandene Dateien werden nie überschrieben.")) + " ", 1),
						t[61] ||= D("br", null, null, -1),
						B(" " + W(H(y)("rechnungswerk", "Komfort-Ablage für den Team-Zugriff. Kein revisionssicheres Archiv, die GoBD-Archivierung erfolgt über DATEV bzw. Steuerberater.")), 1)
					])
				], 512), [[zt, _.value === "ablage"]]),
				X(D("section", Oj, [
					D("h3", null, W(H(y)("rechnungswerk", "Eigenes SMTP-Konto (optional)")), 1),
					D("p", kj, W(H(y)("rechnungswerk", "Ohne eigenes Konto wird der globale Nextcloud-Mailserver genutzt. Mit eigenem Konto gehen Rechnungs-Mails über diesen Server – nutze ein Konto, das die Absenderadresse besitzt (SPF/DMARC).")), 1),
					D("div", Aj, [
						D("label", jj, [D("span", null, W(H(y)("rechnungswerk", "Server (Host)")), 1), X(D("input", {
							"onUpdate:modelValue": t[38] ||= (e) => s.value.smtpHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "smtp.example.com"
						}, null, 512), [[E, s.value.smtpHost]])]),
						D("label", Mj, [D("span", null, W(H(y)("rechnungswerk", "Port")), 1), X(D("input", {
							"onUpdate:modelValue": t[39] ||= (e) => s.value.smtpPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "587"
						}, null, 512), [[
							E,
							s.value.smtpPort,
							void 0,
							{ number: !0 }
						]])]),
						D("label", Nj, [D("span", null, W(H(y)("rechnungswerk", "Verschlüsselung")), 1), X(D("select", {
							"onUpdate:modelValue": t[40] ||= (e) => s.value.smtpSecurity = e,
							class: "rw-input"
						}, [
							t[62] ||= D("option", { value: "starttls" }, "STARTTLS", -1),
							t[63] ||= D("option", { value: "ssl" }, "SSL/TLS", -1),
							D("option", Pj, W(H(y)("rechnungswerk", "Keine")), 1)
						], 512), [[x, s.value.smtpSecurity]])])
					]),
					D("div", Fj, [D("label", Ij, [D("span", null, W(H(y)("rechnungswerk", "Benutzer")), 1), X(D("input", {
						"onUpdate:modelValue": t[41] ||= (e) => s.value.smtpUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[E, s.value.smtpUser]])]), D("label", Lj, [D("span", null, W(H(y)("rechnungswerk", "Passwort")), 1), X(D("input", {
						"onUpdate:modelValue": t[42] ||= (e) => we.value = e,
						class: "rw-input",
						type: "password",
						placeholder: s.value.smtpPasswordSet ? H(y)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, Rj), [[E, we.value]])])]),
					D("div", zj, [L(H(J), {
						disabled: !s.value.smtpHost || Ee.value,
						onClick: ft
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Verbindung testen")), 1)]),
						_: 1
					}, 8, ["disabled"]), M.value ? (Y(), V("span", {
						key: 0,
						class: K(["smtp-test__result", De.value ? "rw-ok" : "rw-err"])
					}, W(M.value), 3)) : q("", !0)])
				], 512), [[zt, _.value === "smtp"]]),
				X(D("section", eM, [
					D("h3", null, W(H(y)("rechnungswerk", "DATEV-Rückmeldung (IMAP, optional)")), 1),
					D("p", tM, W(H(y)("rechnungswerk", "DATEV bestätigt hochgeladene Belege per Antwort-Mail an die Absenderadresse. Mit diesem IMAP-Konto wird das Postfach periodisch geprüft und der Status (gesendet → bestätigt) automatisch gesetzt. In der Regel dasselbe Postfach wie der SMTP-Absender.")), 1),
					D("div", nM, [
						D("label", rM, [D("span", null, W(H(y)("rechnungswerk", "Server (Host)")), 1), X(D("input", {
							"onUpdate:modelValue": t[43] ||= (e) => s.value.imapHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "imap.example.com"
						}, null, 512), [[E, s.value.imapHost]])]),
						D("label", iM, [D("span", null, W(H(y)("rechnungswerk", "Port")), 1), X(D("input", {
							"onUpdate:modelValue": t[44] ||= (e) => s.value.imapPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "993"
						}, null, 512), [[
							E,
							s.value.imapPort,
							void 0,
							{ number: !0 }
						]])]),
						D("label", aM, [D("span", null, W(H(y)("rechnungswerk", "Verschlüsselung")), 1), X(D("select", {
							"onUpdate:modelValue": t[45] ||= (e) => s.value.imapSecurity = e,
							class: "rw-input"
						}, [...t[64] ||= [
							D("option", { value: "ssl" }, "SSL/TLS", -1),
							D("option", { value: "starttls" }, "STARTTLS", -1),
							D("option", { value: "tls" }, "TLS", -1)
						]], 512), [[x, s.value.imapSecurity]])])
					]),
					D("div", oM, [D("label", sM, [D("span", null, W(H(y)("rechnungswerk", "Benutzer")), 1), X(D("input", {
						"onUpdate:modelValue": t[46] ||= (e) => s.value.imapUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[E, s.value.imapUser]])]), D("label", cM, [D("span", null, W(H(y)("rechnungswerk", "Passwort")), 1), X(D("input", {
						"onUpdate:modelValue": t[47] ||= (e) => Te.value = e,
						class: "rw-input",
						type: "password",
						placeholder: s.value.imapPasswordSet ? H(y)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, lM), [[E, Te.value]])])]),
					L(H(nt), {
						modelValue: s.value.imapCleanup,
						disabled: !s.value.imapHost,
						"onUpdate:modelValue": t[48] ||= (e) => s.value.imapCleanup = e
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Bestätigte DATEV-Quittungen nach Verarbeitung in den Papierkorb verschieben (nur eigene, bestätigte Mails)")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"])
				], 512), [[zt, _.value === "datev"]]),
				X(D("section", uM, [
					D("h3", null, W(H(y)("rechnungswerk", "Standardtexte")), 1),
					D("p", dM, W(H(y)("rechnungswerk", "Anrede-, Einleitungs- und Schlusstexte werden jetzt als Textbausteine verwaltet – getrennt für Rechnungen und Angebote, mit mehreren Vorlagen je Textbereich.")), 1),
					L(H(J), { onClick: v }, {
						icon: j(() => [L(ds, { size: 20 })]),
						default: j(() => [B(" " + W(H(y)("rechnungswerk", "Textbausteine verwalten")), 1)]),
						_: 1
					})
				], 512), [[zt, _.value === "texte"]]),
				X(D("section", fM, [
					D("h3", null, W(H(y)("rechnungswerk", "Zugriff & Administration")), 1),
					D("p", pM, W(H(y)("rechnungswerk", "Lege fest, wer RechnungsWerk nutzen darf. Nextcloud-Server-Administratoren sind immer Admin.")), 1),
					D("div", mM, [
						D("span", hM, W(H(y)("rechnungswerk", "App-Administratoren")), 1),
						D("p", gM, W(H(y)("rechnungswerk", "Dürfen Firmendaten, Nummernkreis, DATEV und den Zugriff festlegen.")), 1),
						L(H(sn), {
							modelValue: k.value,
							"onUpdate:modelValue": t[49] ||= (e) => k.value = e,
							options: ye.value,
							loading: be.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: H(y)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: Ie
						}, {
							"no-options": j(() => [B(W(Ae.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					]),
					D("div", _M, [
						D("span", vM, W(H(y)("rechnungswerk", "Berechtigte Nutzer")), 1),
						D("p", yM, W(H(y)("rechnungswerk", "Dürfen Rechnungen anlegen, sehen, herunterladen und versenden.")), 1),
						L(H(sn), {
							modelValue: ve.value,
							"onUpdate:modelValue": t[50] ||= (e) => ve.value = e,
							options: ye.value,
							loading: be.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: H(y)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: Ie
						}, {
							"no-options": j(() => [B(W(Ae.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					])
				], 512), [[zt, _.value === "zugriff"]]),
				X(D("section", bM, [D("h3", null, W(H(y)("rechnungswerk", "WerkPlus")), 1), L(jO)], 512), [[zt, _.value === "werkplus"]]),
				X(D("section", xM, [D("h3", null, W(H(y)("rechnungswerk", "API-Schlüssel")), 1), L(TD)], 512), [[zt, _.value === "apikeys"]]),
				a("mcp") ? X((Y(), V("section", SM, [D("h3", null, W(H(y)("rechnungswerk", "KI-Zugriff über MCP")), 1), L(uO)], 512)), [[zt, _.value === "mcp"]]) : q("", !0),
				X(D("div", CM, [L(H(J), {
					variant: "primary",
					disabled: H(n).saving || xe.value,
					onClick: dt
				}, {
					icon: j(() => [L(bS, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])], 512), [[zt, !["werkplus", "mcp"].includes(_.value)]])
			])])) : q("", !0),
			L(Ld, {
				open: S.value,
				name: H(y)("rechnungswerk", "Kleinunternehmer §19 aktivieren"),
				message: H(y)("rechnungswerk", "Damit werden künftige Rechnungen ohne Umsatzsteuer ausgewiesen (§19 UStG). Bestehende festgeschriebene Rechnungen bleiben unverändert. Fortfahren?"),
				confirmLabel: H(y)("rechnungswerk", "Aktivieren"),
				onClose: t[51] ||= (e) => S.value = !1,
				onConfirm: Re
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(Ld, {
				open: w.value,
				name: H(y)("rechnungswerk", "Automatischen DATEV-Versand aktivieren"),
				message: H(y)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben automatisch eine E-Mail mit der E-Rechnung an die hinterlegte DATEV-Upload-Mail gesendet. Fortfahren?"),
				confirmLabel: H(y)("rechnungswerk", "Aktivieren"),
				onClose: t[52] ||= (e) => w.value = !1,
				onConfirm: ze
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(Ld, {
				open: ie.value,
				name: H(y)("rechnungswerk", "Automatische Ablage aktivieren"),
				message: H(y)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben die ZUGFeRD-PDF automatisch im gewählten Ordner abgelegt. Alle Personen mit Zugriff auf den Ordner können die Rechnungen sehen. Fortfahren?"),
				confirmLabel: H(y)("rechnungswerk", "Aktivieren"),
				onClose: t[53] ||= (e) => ie.value = !1,
				onConfirm: tt
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(Ld, {
				open: ae.value,
				name: H(y)("rechnungswerk", "Nummernkreis auf „Fortlaufend“ stellen"),
				message: H(y)("rechnungswerk", "Der Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Der Modus wirkt sich auf alle künftig festgeschriebenen Rechnungen aus. Fortfahren?"),
				confirmLabel: H(y)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[54] ||= (e) => ae.value = !1,
				onConfirm: at
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(Ld, {
				open: oe.value,
				name: H(y)("rechnungswerk", "Angebots-Nummernkreis auf „Fortlaufend“ stellen"),
				message: H(y)("rechnungswerk", "Der Angebots-Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Fortfahren?"),
				confirmLabel: H(y)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[55] ||= (e) => oe.value = !1,
				onConfirm: st
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-b7118c8b"]]), 
// src/views/AuditView.vue?vue&type=script&setup=true&lang.ts
TM = { class: "rw-view" }, EM = { class: "rw-view__head" }, DM = { class: "rw-view__actions" }, OM = ["placeholder", "aria-label"], kM = { class: "rw-hint" }, AM = {
	key: 2,
	class: "rw-table-wrap"
}, jM = { class: "rw-table" }, MM = { class: "rw-muted" }, NM = 50, PM = /*@__PURE__*/ U({
	__name: "AuditView",
	setup(e) {
		let t = T([]), n = T(""), r = T(!1), i = T(!1), a = T(!1), o = T(""), s = 0;
		async function c(e) {
			let c = ++s;
			r.value = !0, o.value = "";
			try {
				let r = await Ov(n.value.trim(), NM, e);
				if (c !== s) return;
				let i = new Set(t.value.map((e) => e.id));
				t.value = e === 0 ? r : [...t.value, ...r.filter((e) => !i.has(e.id))], a.value = r.length === NM;
			} catch {
				c === s && (o.value = y("rechnungswerk", "Das Protokoll konnte nicht geladen werden."));
			} finally {
				c === s && (r.value = !1, i.value = !0);
			}
		}
		function u() {
			c(t.value.length);
		}
		let d;
		return C(n, () => {
			clearTimeout(d), d = setTimeout(() => c(0), 300);
		}), yn(() => c(0)), (e, s) => {
			let c = we("router-link");
			return Y(), V("div", TM, [
				D("div", EM, [D("h2", null, W(H(y)("rechnungswerk", "Protokoll")), 1), D("div", DM, [X(D("input", {
					"onUpdate:modelValue": s[0] ||= (e) => n.value = e,
					class: "rw-input",
					type: "search",
					placeholder: H(y)("rechnungswerk", "Nach Nummer filtern"),
					"aria-label": H(y)("rechnungswerk", "Nach Nummer filtern")
				}, null, 8, OM), [[E, n.value]])])]),
				D("p", kM, W(H(y)("rechnungswerk", "Wer was an Rechnungen und Angeboten getan hat, auch über API-Schlüssel. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1),
				o.value ? (Y(), z(H(Q), {
					key: 0,
					type: "error",
					text: o.value
				}, null, 8, ["text"])) : q("", !0),
				i.value && t.value.length === 0 && !o.value ? (Y(), z(H(be), {
					key: 1,
					name: H(y)("rechnungswerk", "Keine Einträge")
				}, {
					icon: j(() => [L(tc, { size: 20 })]),
					_: 1
				}, 8, ["name"])) : t.value.length > 0 ? (Y(), V("div", AM, [D("table", jM, [D("thead", null, [D("tr", null, [
					D("th", null, W(H(y)("rechnungswerk", "Zeitpunkt")), 1),
					D("th", null, W(H(y)("rechnungswerk", "Beleg")), 1),
					D("th", null, W(H(y)("rechnungswerk", "Vorgang")), 1),
					D("th", null, W(H(y)("rechnungswerk", "Durch")), 1)
				])]), D("tbody", null, [(Y(!0), V(P, null, l(t.value, (e) => (Y(), V("tr", { key: e.id }, [
					D("td", MM, W(H(Mv)(e.createdAt)), 1),
					D("td", null, [e.documentExists && e.documentType !== "recurring_template" ? (Y(), z(c, {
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
						default: j(() => [B(W(H(jv)(e)), 1)]),
						_: 2
					}, 1032, ["to"])) : (Y(), V(P, { key: 1 }, [B(W(H(jv)(e)), 1)], 64))]),
					D("td", null, W(H(kv)(e.action)), 1),
					D("td", null, W(H(Av)(e)), 1)
				]))), 128))])])])) : q("", !0),
				a.value ? (Y(), z(H(J), {
					key: 3,
					disabled: r.value,
					onClick: u
				}, {
					default: j(() => [B(W(H(y)("rechnungswerk", "Mehr laden")), 1)]),
					_: 1
				}, 8, ["disabled"])) : q("", !0)
			]);
		};
	}
}), 
// node_modules/vue-material-design-icons/ChevronDown.vue
FM = {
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
}, IM = ["aria-hidden", "aria-label"], LM = [
	"fill",
	"width",
	"height"
], RM = { key: 0 }, zM = /*#__PURE__*/ Z(FM, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chevron-down-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", RM, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z" }, null, -1)], 8, LM))], 16, IM);
}]]), 
// node_modules/vue-material-design-icons/ChevronUp.vue
eN = {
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
}, tN = ["aria-hidden", "aria-label"], nN = [
	"fill",
	"width",
	"height"
], rN = { key: 0 }, iN = /*#__PURE__*/ Z(eN, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chevron-up-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", rN, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, nN))], 16, tN);
}]]), 
// node_modules/vue-material-design-icons/BankCheck.vue
aN = {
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
}, oN = ["aria-hidden", "aria-label"], sN = [
	"fill",
	"width",
	"height"
], cN = { key: 0 }, lN = /*#__PURE__*/ Z(aN, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon bank-check-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", cN, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M17.8 21.2L15 18.2L16.2 17L17.8 18.6L21.4 15L22.6 16.4L17.8 21.2M13 10H10V17H12.1C12.2 16.2 12.6 15.4 13 14.7V10M16 10V12.3C16.6 12.1 17.3 12 18 12C18.3 12 18.7 12 19 12.1V10H16M12.1 19H2V22H13.5C12.8 21.2 12.3 20.1 12.1 19M21 6L11.5 1L2 6V8H21V6M7 17V10H4V17H7Z" }, null, -1)], 8, sN))], 16, oN);
}]]), 
// node_modules/vue-material-design-icons/DeleteOutline.vue
uN = {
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
}, dN = ["aria-hidden", "aria-label"], fN = [
	"fill",
	"width",
	"height"
], pN = { key: 0 }, mN = /*#__PURE__*/ Z(uN, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon delete-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", pN, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z" }, null, -1)], 8, fN))], 16, dN);
}]]), 
// src/views/SepaBatchesView.vue?vue&type=script&setup=true&lang.ts
hN = { class: "rw-view" }, gN = { class: "rw-view__head" }, _N = { class: "rw-skipped" }, vN = { class: "rw-section" }, yN = { class: "rw-toolbar" }, bN = ["aria-label"], xN = [
	"data-scheme",
	"aria-pressed",
	"onClick"
], SN = { class: "rw-field rw-until-field" }, CN = { class: "rw-hint" }, wN = {
	key: 1,
	class: "rw-hint"
}, TN = {
	key: 2,
	class: "rw-table-wrap"
}, EN = { class: "rw-table" }, DN = { class: "rw-col-check" }, ON = { class: "hidden-visually" }, kN = { class: "num" }, AN = { class: "rw-due" }, jN = { class: "rw-col-check" }, MN = [
	"checked",
	"disabled",
	"aria-label",
	"onChange"
], NN = { class: "rw-nowrap" }, PN = { class: "rw-nowrap" }, FN = {
	key: 0,
	class: "rw-subline"
}, IN = { class: "rw-nowrap" }, LN = { class: "rw-nowrap" }, RN = ["title"], zN = { class: "hidden-visually" }, eP = { class: "num" }, tP = { class: "rw-due-actions" }, nP = { class: "rw-chip rw-chip--sum rw-due-sum" }, rP = {
	key: 0,
	class: "rw-section"
}, iP = { class: "rw-hint" }, aP = { class: "rw-table-wrap" }, oP = { class: "rw-table" }, sP = { class: "num" }, cP = { class: "rw-problems" }, lP = { class: "rw-nowrap" }, uP = { class: "rw-nowrap" }, dP = { class: "rw-nowrap" }, fP = { class: "rw-problem-reason" }, pP = { class: "num" }, mP = { class: "rw-section" }, hP = {
	key: 0,
	class: "rw-hint"
}, gP = {
	key: 1,
	class: "rw-table-wrap"
}, _P = { class: "rw-table" }, vP = { class: "num" }, yP = { class: "num" }, bP = { class: "rw-batches" }, xP = { class: "rw-batch" }, SP = { class: "rw-nowrap" }, CP = { class: "rw-subline" }, wP = { class: "rw-nowrap" }, TP = { class: "num" }, EP = { class: "num" }, DP = {
	key: 0,
	class: "rw-subline"
}, OP = { class: "rw-col-actions" }, kP = { class: "rw-actions" }, AP = {
	key: 0,
	class: "rw-batch-items"
}, jP = { colspan: "7" }, MP = {
	key: 1,
	class: "rw-table rw-table--nested"
}, NP = { class: "num" }, PP = { class: "rw-nowrap" }, FP = { class: "rw-nowrap" }, IP = { class: "num" }, LP = { class: "rw-subline" }, RP = { class: "rw-col-actions" }, 
// src/views/SepaBatchesView.vue
zP = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "SepaBatchesView",
	setup(e) {
		let t = ["CORE", "B2B"], n = xd(), r = bd(), i = A(() => r.info?.canEdit === !0), a = T(null), o = T([]), s = T("CORE"), c = T(""), u = T(/* @__PURE__ */ new Set()), d = T(!1), f = T(!1), p = T(""), h = T(""), g = T([]), _ = T(null), v = A(() => (a.value?.items ?? []).filter((e) => e.problem === null && e.scheme === s.value)), ee = A(() => (a.value?.items ?? []).filter((e) => e.problem !== null)), b = T(null), x = T([]), te = T(!1), ne = T(null), re = A(() => v.value.filter((e) => u.value.has(e.invoiceId)).map((e) => e.invoiceId)), S = A(() => v.value.filter((e) => u.value.has(e.invoiceId)).reduce((e, t) => e + t.totalCents, 0));
		function C(e) {
			return e === "B2B" ? y("rechnungswerk", "Firmenlastschrift") : y("rechnungswerk", "Basislastschrift");
		}
		let w = Ty;
		function ie(e) {
			return e.status === "submitted" && e.submittedAt !== null ? y("rechnungswerk", "am {date} von {user}", {
				date: Ey(e.submittedAt),
				user: e.submittedByName ?? e.submittedBy ?? "—"
			}) : e.status === "discarded" && e.discardedAt !== null ? y("rechnungswerk", "am {date} von {user}", {
				date: Ey(e.discardedAt),
				user: e.discardedByName ?? e.discardedBy ?? "—"
			}) : "";
		}
		async function ae(e) {
			te.value = !0;
			try {
				let t = (await _v(e)).items;
				b.value === e && (x.value = t);
			} catch (t) {
				b.value === e && (ce(t, y("rechnungswerk", "Laden fehlgeschlagen")), x.value = []);
			} finally {
				b.value === e && (te.value = !1);
			}
		}
		async function oe(e) {
			b.value === e.id ? b.value = null : (b.value = e.id, await ae(e.id));
		}
		async function se(e) {
			let t = ne.value;
			if (ne.value = null, t !== null) {
				f.value = !0, p.value = "", h.value = "";
				try {
					h.value = await Cv(t.invoiceId, t.number, e);
				} catch (e) {
					ce(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					f.value = !1;
				}
				await me();
			}
		}
		function ce(e, t) {
			p.value = e.message ?? t;
		}
		async function le() {
			d.value = !0;
			try {
				let e = await hv(c.value);
				a.value = e, c.value = e.until, u.value = new Set(e.items.filter((e) => e.problem === null).map((e) => e.invoiceId));
			} catch (e) {
				ce(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				d.value = !1;
			}
		}
		async function ue() {
			try {
				o.value = await gv();
			} catch (e) {
				ce(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}
		let O = A(() => {
			switch (_.value?.kind) {
				case "submit": return y("rechnungswerk", "Als eingereicht markieren");
				case "discard": return y("rechnungswerk", "Sammeldatei verwerfen");
				default: return y("rechnungswerk", "Sammeldatei erzeugen");
			}
		}), de = A(() => {
			let e = _.value;
			return e === null ? "" : e.kind === "create" ? y("rechnungswerk", "In eine Sammeldatei übernehmen? Anzahl: {count}, Summe: {sum}, {scheme}. Die Rechnungen sind danach eingeplant und lassen sich erst wieder stornieren, wenn die Datei verworfen ist.", {
				count: re.value.length,
				sum: $(S.value),
				scheme: C(s.value)
			}) : e.kind === "submit" ? y("rechnungswerk", "Erst markieren, wenn die Datei bei der Bank hochgeladen ist. Danach zählt der Einzug am Mandat, letztmalige und einmalige Mandate enden, und die Datei lässt sich nicht mehr verwerfen.") : y("rechnungswerk", "Nur verwerfen, wenn die Datei nicht bei der Bank eingereicht wurde. Die Rechnungen sind danach wieder fällig; ein erneutes Einreichen der alten Datei würde doppelt einziehen.");
		}), fe = A(() => {
			switch (_.value?.kind) {
				case "submit": return y("rechnungswerk", "Eingereicht");
				case "discard": return y("rechnungswerk", "Verwerfen");
				default: return y("rechnungswerk", "Erzeugen");
			}
		});
		async function pe() {
			let e = _.value;
			if (_.value = null, e !== null) {
				f.value = !0, p.value = "", h.value = "", g.value = [];
				try {
					if (e.kind === "create") {
						let e = await vv(re.value, s.value);
						g.value = e.skipped, h.value = y("rechnungswerk", "Sammeldatei erzeugt, Anzahl Lastschriften: {count}. Jetzt herunterladen und bei der Bank einreichen.", { count: e.batch.txCount });
					} else if (e.kind === "submit") {
						let t = await yv(e.batch.id), n = Array.isArray(t.warnings) ? [] : t.warnings.revokedMandates ?? [];
						h.value = n.length > 0 ? y("rechnungswerk", "Als eingereicht markiert. Achtung, inzwischen widerrufen oder verfallen: {mandates}. Diese Einzüge bitte mit der Bank klären.", { mandates: n.join(", ") }) : y("rechnungswerk", "Als eingereicht markiert.");
					} else await bv(e.batch.id), h.value = y("rechnungswerk", "Sammeldatei verworfen. Die Rechnungen sind wieder fällig.");
				} catch (e) {
					ce(e, y("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					f.value = !1;
				}
				await me();
			}
		}
		async function me() {
			await Promise.all(n ? [le(), ue()] : [ue()]), b.value !== null && await ae(b.value);
		}
		return yn(async () => {
			await Promise.all(n ? [le(), ue()] : [ue()]);
		}), (e, r) => {
			let T = we("router-link");
			return Y(), V("div", hN, [
				D("div", gN, [D("h2", null, W(H(y)("rechnungswerk", "Lastschriften")), 1)]),
				p.value ? (Y(), z(H(Q), {
					key: 0,
					type: "error",
					text: p.value
				}, null, 8, ["text"])) : q("", !0),
				h.value ? (Y(), z(H(Q), {
					key: 1,
					type: "success",
					text: h.value
				}, null, 8, ["text"])) : q("", !0),
				g.value.length > 0 ? (Y(), z(H(Q), {
					key: 2,
					type: "warning",
					text: H(y)("rechnungswerk", "Nicht in die Datei aufgenommen:")
				}, {
					default: j(() => [D("ul", _N, [(Y(!0), V(P, null, l(g.value, (e) => (Y(), V("li", { key: e.invoiceId }, W(e.number ?? `#${e.invoiceId}`) + ": " + W(e.message), 1))), 128))])]),
					_: 1
				}, 8, ["text"])) : q("", !0),
				H(n) ? q("", !0) : (Y(), z(H(Q), {
					key: 3,
					type: "warning",
					text: H(y)("rechnungswerk", "Neue Sammeldateien erfordern eine aktive WerkPlus-Lizenz. Offene Dateien lassen sich weiter herunterladen, als eingereicht markieren oder verwerfen.")
				}, null, 8, ["text"])),
				H(n) ? (Y(), V(P, { key: 4 }, [D("section", vN, [
					D("h3", null, W(H(y)("rechnungswerk", "Fällige Lastschriften")), 1),
					(Y(!0), V(P, null, l(a.value?.blocking ?? [], (e) => (Y(), z(H(Q), {
						key: e,
						type: "error",
						text: e
					}, null, 8, ["text"]))), 128)),
					D("div", yN, [D("div", {
						class: "rw-seg",
						role: "group",
						"aria-label": H(y)("rechnungswerk", "Lastschriftart")
					}, [(Y(), V(P, null, l(t, (e) => D("button", {
						key: e,
						type: "button",
						"data-scheme": e,
						class: K(["rw-seg__btn", { active: s.value === e }]),
						"aria-pressed": s.value === e,
						onClick: (t) => s.value = e
					}, W(C(e)), 11, xN)), 64))], 8, bN), D("label", SN, [D("span", null, W(H(y)("rechnungswerk", "Fällig bis")), 1), X(D("input", {
						"onUpdate:modelValue": r[0] ||= (e) => c.value = e,
						class: "rw-input rw-until",
						type: "date",
						onChange: le
					}, null, 544), [[E, c.value]])])]),
					D("p", CN, W(H(y)("rechnungswerk", "Eingezogen wird am Fälligkeitstag, frühestens am {date} (Einreichungsvorlauf). Eine Datei enthält nur eine Lastschriftart.", { date: H(w)(a.value?.earliestCollection ?? null) })), 1),
					d.value && !a.value ? (Y(), z(H(Ce), {
						key: 0,
						size: 32
					})) : v.value.length === 0 ? (Y(), V("p", wN, W(H(y)("rechnungswerk", "Keine fälligen Lastschriften dieser Art.")), 1)) : (Y(), V("div", TN, [D("table", EN, [D("thead", null, [D("tr", null, [
						D("th", DN, [D("span", ON, W(H(y)("rechnungswerk", "Auswahl")), 1)]),
						D("th", null, W(H(y)("rechnungswerk", "Nummer")), 1),
						D("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
						D("th", null, W(H(y)("rechnungswerk", "Mandat")), 1),
						D("th", null, W(H(y)("rechnungswerk", "Fällig")), 1),
						D("th", null, W(H(y)("rechnungswerk", "Einzug")), 1),
						D("th", kN, W(H(y)("rechnungswerk", "Betrag")), 1)
					])]), D("tbody", AN, [(Y(!0), V(P, null, l(v.value, (e) => (Y(), V("tr", { key: e.invoiceId }, [
						D("td", jN, [D("input", {
							type: "checkbox",
							checked: u.value.has(e.invoiceId),
							disabled: !i.value,
							"aria-label": H(y)("rechnungswerk", "Rechnung {number} einziehen", { number: e.number ?? "" }),
							onChange: (t) => function(e, t) {
								let n = new Set(u.value);
								t ? n.add(e) : n.delete(e), u.value = n;
							}(e.invoiceId, t.target.checked)
						}, null, 40, MN)]),
						D("td", NN, W(e.number), 1),
						D("td", null, W(e.recipientName ?? "—"), 1),
						D("td", PN, [B(W(e.mandateReference ?? "—") + " ", 1), e.sequenceType && e.sequenceType !== "RCUR" ? (Y(), V("div", FN, W(e.sequenceType === "FNAL" ? y("rechnungswerk", "Letztmalig, beendet das Mandat") : y("rechnungswerk", "Einmalig, beendet das Mandat")), 1)) : q("", !0)]),
						D("td", IN, W(H(w)(e.dueDate)), 1),
						D("td", LN, [B(W(H(w)(e.collectionDate)) + " ", 1), e.dueDate && e.collectionDate > e.dueDate ? (Y(), V(P, { key: 0 }, [D("span", {
							class: "rw-later",
							"aria-hidden": "true",
							title: H(y)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")
						}, "*", 8, RN), D("span", zN, W(H(y)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")), 1)], 64)) : q("", !0)]),
						D("td", eP, W(H($)(e.totalCents)), 1)
					]))), 128))])])])),
					D("div", tP, [D("span", nP, [B(W(H(y)("rechnungswerk", "{count} ausgewählt:", { count: re.value.length })) + " ", 1), D("strong", null, W(H($)(S.value)), 1)]), i.value ? (Y(), z(H(J), {
						key: 0,
						class: "rw-create",
						variant: "primary",
						disabled: re.value.length === 0 || (a.value?.blocking.length ?? 0) > 0 || f.value,
						onClick: r[1] ||= (e) => _.value = { kind: "create" }
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Sammeldatei erzeugen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : q("", !0)])
				]), ee.value.length > 0 ? (Y(), V("section", rP, [
					D("h3", null, W(H(y)("rechnungswerk", "Probleme")), 1),
					D("p", iP, W(H(y)("rechnungswerk", "Diese fälligen Lastschrift-Rechnungen können derzeit nicht eingezogen werden. Der Grund steht in der Zeile.")), 1),
					D("div", aP, [D("table", oP, [D("thead", null, [D("tr", null, [
						D("th", null, W(H(y)("rechnungswerk", "Nummer")), 1),
						D("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
						D("th", null, W(H(y)("rechnungswerk", "Mandat")), 1),
						D("th", null, W(H(y)("rechnungswerk", "Fällig")), 1),
						D("th", null, W(H(y)("rechnungswerk", "Grund")), 1),
						D("th", sP, W(H(y)("rechnungswerk", "Betrag")), 1)
					])]), D("tbody", cP, [(Y(!0), V(P, null, l(ee.value, (e) => (Y(), V("tr", { key: e.invoiceId }, [
						D("td", lP, [L(T, {
							class: "rw-doc-link",
							to: {
								name: "invoice-detail",
								params: { id: String(e.invoiceId) }
							}
						}, {
							default: j(() => [B(W(e.number), 1)]),
							_: 2
						}, 1032, ["to"])]),
						D("td", null, W(e.recipientName ?? "—"), 1),
						D("td", uP, W(e.mandateReference ?? "—"), 1),
						D("td", dP, W(H(w)(e.dueDate)), 1),
						D("td", fP, W(e.problem?.message), 1),
						D("td", pP, W(H($)(e.totalCents)), 1)
					]))), 128))])])])
				])) : q("", !0)], 64)) : q("", !0),
				D("section", mP, [D("h3", null, W(H(y)("rechnungswerk", "Sammeldateien")), 1), o.value.length === 0 ? (Y(), V("p", hP, W(H(y)("rechnungswerk", "Noch keine Sammeldatei erzeugt.")), 1)) : (Y(), V("div", gP, [D("table", _P, [D("thead", null, [D("tr", null, [
					D("th", null, W(H(y)("rechnungswerk", "Erzeugt")), 1),
					D("th", null, W(H(y)("rechnungswerk", "Art")), 1),
					D("th", null, W(H(y)("rechnungswerk", "Einzug")), 1),
					D("th", vP, W(H(y)("rechnungswerk", "Anzahl")), 1),
					D("th", yP, W(H(y)("rechnungswerk", "Summe")), 1),
					D("th", null, W(H(y)("rechnungswerk", "Status")), 1),
					r[4] ||= D("th", { class: "rw-col-actions" }, null, -1)
				])]), D("tbody", bP, [(Y(!0), V(P, null, l(o.value, (e) => {
					var t;
					return Y(), V(P, { key: e.id }, [D("tr", xP, [
						D("td", SP, [B(W(H(Ey)(e.createdAt)) + " ", 1), D("div", CP, W(e.msgId), 1)]),
						D("td", null, W(C(e.scheme)), 1),
						D("td", wP, W(function(e) {
							let t = w(e.collectionDateMin);
							return e.collectionDateMax && e.collectionDateMax !== e.collectionDateMin ? `${t} – ${w(e.collectionDateMax)}` : t;
						}(e)), 1),
						D("td", TP, W(e.txCount), 1),
						D("td", EP, W(H($)(e.totalCents)), 1),
						D("td", null, [B(W((t = e.status) === "submitted" ? y("rechnungswerk", "Eingereicht") : t === "discarded" ? y("rechnungswerk", "Verworfen") : y("rechnungswerk", "Offen")) + " ", 1), ie(e) ? (Y(), V("div", DP, W(ie(e)), 1)) : q("", !0)]),
						D("td", OP, [D("div", kP, [
							L(H(J), {
								class: "rw-positions",
								variant: "tertiary",
								"aria-expanded": b.value === e.id ? "true" : "false",
								"aria-label": b.value === e.id ? H(y)("rechnungswerk", "Positionen ausblenden") : H(y)("rechnungswerk", "Positionen"),
								title: b.value === e.id ? H(y)("rechnungswerk", "Positionen ausblenden") : H(y)("rechnungswerk", "Positionen"),
								onClick: (t) => oe(e)
							}, {
								icon: j(() => [b.value === e.id ? (Y(), z(iN, {
									key: 0,
									size: 20
								})) : (Y(), z(zM, {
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
								onClick: (t) => H(xv)(e.id)
							}, {
								icon: j(() => [L(Of, { size: 20 })]),
								_: 1
							}, 8, [
								"aria-label",
								"title",
								"onClick"
							])),
							i.value && e.status === "created" ? (Y(), z(H(m), {
								key: 1,
								disabled: f.value,
								"aria-label": H(y)("rechnungswerk", "Aktionen")
							}, {
								default: j(() => [L(H(ge), {
									class: "rw-submit",
									closeAfterClick: !0,
									onClick: (t) => _.value = {
										kind: "submit",
										batch: e
									}
								}, {
									icon: j(() => [L(lN, { size: 20 })]),
									default: j(() => [B(" " + W(H(y)("rechnungswerk", "Als eingereicht markieren")), 1)]),
									_: 1
								}, 8, ["onClick"]), L(H(ge), {
									class: "rw-discard",
									closeAfterClick: !0,
									onClick: (t) => _.value = {
										kind: "discard",
										batch: e
									}
								}, {
									icon: j(() => [L(mN, { size: 20 })]),
									default: j(() => [B(" " + W(H(y)("rechnungswerk", "Verwerfen")), 1)]),
									_: 1
								}, 8, ["onClick"])]),
								_: 2
							}, 1032, ["disabled", "aria-label"])) : q("", !0)
						])])
					]), b.value === e.id ? (Y(), V("tr", AP, [D("td", jP, [te.value ? (Y(), z(H(Ce), {
						key: 0,
						size: 24
					})) : (Y(), V("table", MP, [D("thead", null, [D("tr", null, [
						D("th", null, W(H(y)("rechnungswerk", "Rechnung")), 1),
						D("th", null, W(H(y)("rechnungswerk", "Zahler")), 1),
						D("th", null, W(H(y)("rechnungswerk", "Mandat")), 1),
						D("th", NP, W(H(y)("rechnungswerk", "Betrag")), 1),
						D("th", null, W(H(y)("rechnungswerk", "Stand")), 1),
						r[5] ||= D("th", { class: "rw-col-actions" }, null, -1)
					])]), D("tbody", null, [(Y(!0), V(P, null, l(x.value, (t) => (Y(), V("tr", {
						key: t.id,
						class: "rw-item"
					}, [
						D("td", PP, [L(T, {
							class: "rw-doc-link",
							to: {
								name: "invoice-detail",
								params: { id: String(t.invoiceId) }
							}
						}, {
							default: j(() => [B(W(t.invoiceNumber), 1)]),
							_: 2
						}, 1032, ["to"])]),
						D("td", null, W(t.debtorName ?? "—"), 1),
						D("td", FP, W(t.mandateReference), 1),
						D("td", IP, W(H($)(t.amountCents)), 1),
						D("td", null, [t.status === "returned" ? (Y(), V(P, { key: 0 }, [B(W(H(y)("rechnungswerk", "Zurückgegeben")) + " ", 1), D("div", LP, W(function(e) {
							let t = e.returnedAt === null ? "—" : Ey(e.returnedAt);
							return e.returnReason ? y("rechnungswerk", "{reason}, erfasst am {date}", {
								reason: e.returnReason,
								date: t
							}) : y("rechnungswerk", "erfasst am {date}", { date: t });
						}(t)), 1)], 64)) : (Y(), V(P, { key: 1 }, [B(W(e.status === "submitted" ? H(y)("rechnungswerk", "Eingereicht") : H(y)("rechnungswerk", "In der Datei")), 1)], 64))]),
						D("td", RP, [i.value && e.status === "submitted" && t.status === "included" ? (Y(), z(H(J), {
							key: 0,
							class: "rw-return",
							variant: "tertiary",
							disabled: f.value,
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
				L(Ld, {
					open: _.value !== null,
					name: O.value,
					message: de.value,
					confirmLabel: fe.value,
					destructive: _.value?.kind === "discard",
					onClose: r[2] ||= (e) => _.value = null,
					onConfirm: pe
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel",
					"destructive"
				]),
				L(mv, {
					open: ne.value !== null,
					number: ne.value?.number ?? null,
					sequenceType: ne.value?.sequenceType ?? null,
					onClose: r[3] ||= (e) => ne.value = null,
					onConfirm: se
				}, null, 8, [
					"open",
					"number",
					"sequenceType"
				])
			]);
		};
	}
}), [["__scopeId", "data-v-a997f564"]]), 
// src/stores/orderStore.ts
eF = lr("order", () => {
	let e = T([]), t = T(!1);
	return {
		orders: e,
		loading: t,
		fetchAll: async function() {
			t.value = !0;
			try {
				e.value = await my();
			} finally {
				t.value = !1;
			}
		}
	};
}), 
// src/views/OrdersView.vue?vue&type=script&setup=true&lang.ts
tF = { class: "rw-view" }, nF = { class: "rw-view__head" }, rF = {
	key: 4,
	class: "rw-table-wrap"
}, iF = { class: "rw-table" }, aF = { class: "num" }, oF = { class: "num" }, sF = ["onClick"], cF = { class: "num" }, lF = { class: "num" }, uF = /*@__PURE__*/ U({
	__name: "OrdersView",
	setup(e) {
		let t = Oi(), n = eF(), r = bd(), i = A(() => r.info?.canEdit === !0), a = !wd(), o = T("");
		return yn(() => {
			n.fetchAll().catch((e) => {
				o.value = e.message ?? y("rechnungswerk", "Laden fehlgeschlagen");
			});
		}), (e, r) => {
			let s = we("router-link");
			return Y(), V("div", tF, [
				D("div", nF, [D("h2", null, W(H(y)("rechnungswerk", "Aufträge")), 1), i.value && !a ? (Y(), z(H(J), {
					key: 0,
					variant: "primary",
					onClick: r[0] ||= (e) => H(t).push({ name: "order-new" })
				}, {
					icon: j(() => [L(Cf, { size: 20 })]),
					default: j(() => [B(" " + W(H(y)("rechnungswerk", "Neuer Auftrag")), 1)]),
					_: 1
				})) : q("", !0)]),
				o.value ? (Y(), z(H(Q), {
					key: 0,
					type: "error",
					text: o.value
				}, null, 8, ["text"])) : q("", !0),
				a ? (Y(), z(H(Q), {
					key: 1,
					type: "info",
					text: H(y)("rechnungswerk", "Neue Aufträge und Abschlagsrechnungen sind Teil von WerkPlus. Angefangene Aufträge kannst du weiter bearbeiten.")
				}, {
					actions: j(() => [L(wu)]),
					_: 1
				}, 8, ["text"])) : q("", !0),
				H(n).loading && H(n).orders.length === 0 ? (Y(), z(H(Ce), {
					key: 2,
					size: 32
				})) : H(n).orders.length === 0 && !o.value ? (Y(), z(H(be), {
					key: 3,
					name: H(y)("rechnungswerk", "Noch keine Aufträge"),
					description: H(y)("rechnungswerk", "Lege einen Auftrag an, um ihn in Abschlägen abzurechnen. Aus einem Angebot geht das auch direkt.")
				}, {
					icon: j(() => [L(gc, { size: 20 })]),
					_: 1
				}, 8, ["name", "description"])) : H(n).orders.length > 0 ? (Y(), V("div", rF, [D("table", iF, [D("thead", null, [D("tr", null, [
					D("th", null, W(H(y)("rechnungswerk", "Status")), 1),
					D("th", null, W(H(y)("rechnungswerk", "Auftrag")), 1),
					D("th", null, W(H(y)("rechnungswerk", "Kunde")), 1),
					D("th", aF, W(H(y)("rechnungswerk", "Auftragssumme netto")), 1),
					D("th", oF, W(H(y)("rechnungswerk", "Berechnet netto")), 1)
				])]), D("tbody", null, [(Y(!0), V(P, null, l(H(n).orders, (e) => (Y(), V("tr", {
					key: e.id,
					class: "rw-row-clickable",
					onClick: (n) => function(e) {
						t.push({
							name: "order-detail",
							params: { id: String(e) }
						});
					}(e.id)
				}, [
					D("td", null, W(e.orderStatus === "settled" ? H(y)("rechnungswerk", "Abgerechnet") : H(y)("rechnungswerk", "Läuft")), 1),
					D("td", null, [L(s, {
						to: {
							name: "order-detail",
							params: { id: String(e.id) }
						},
						onClick: r[1] ||= F(() => {}, ["stop"])
					}, {
						default: j(() => [B(W(e.orderTitle), 1)]),
						_: 2
					}, 1032, ["to"])]),
					D("td", null, W(e.recipientName ?? "—"), 1),
					D("td", cF, W(H($)(e.subtotalCents)), 1),
					D("td", lF, W(H($)(e.finalNetCents ?? e.invoicedNetCents)), 1)
				], 8, sF))), 128))])])])) : q("", !0)
			]);
		};
	}
}), 
// src/components/AdvanceDialog.vue?vue&type=script&setup=true&lang.ts
dF = { class: "rw-advance-fields" }, fF = { class: "rw-field" }, pF = ["placeholder"], mF = { class: "rw-form-row" }, hF = { class: "rw-field" }, gF = { class: "rw-field" }, _F = { class: "rw-hint" }, 
// src/components/AdvanceDialog.vue
vF = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "AdvanceDialog",
	props: {
		open: { type: Boolean },
		orderNetCents: {},
		remainingCents: {},
		error: {}
	},
	emits: ["close", "confirm"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = T(""), a = T(""), o = T(""), s = T("");
		C([i, o], () => {
			s.value = "";
		}), C(() => n.open, (e) => {
			e && (i.value = "", a.value = "", o.value = "", s.value = "");
		});
		function c() {
			let e = rf(o.value);
			i.value.trim() === "" ? s.value = y("rechnungswerk", "Bitte angeben, wofür der Abschlag ist.") : e === null || e <= 0 ? s.value = y("rechnungswerk", "Bitte einen Betrag über 0 € eingeben, zum Beispiel 1.250,00.") : e > n.remainingCents ? s.value = y("rechnungswerk", "Der Betrag ist höher als der noch nicht berechnete Rest.") : (s.value = "", r("confirm", {
				label: i.value.trim(),
				netInput: o.value
			}));
		}
		return (t, n) => (Y(), z(Ld, {
			open: e.open,
			name: H(y)("rechnungswerk", "Abschlagsrechnung erstellen"),
			message: H(y)("rechnungswerk", "Es entsteht ein Entwurf, den du vor dem Festschreiben noch prüfen kannst."),
			confirmLabel: H(y)("rechnungswerk", "Entwurf erstellen"),
			onClose: n[5] ||= (e) => r("close"),
			onConfirm: c
		}, {
			default: j(() => [D("div", dF, [
				D("label", fF, [D("span", null, W(H(y)("rechnungswerk", "Wofür ist der Abschlag?")), 1), X(D("input", {
					"onUpdate:modelValue": n[0] ||= (e) => i.value = e,
					class: "rw-input",
					type: "text",
					maxlength: "255",
					"data-test": "advance-label",
					placeholder: H(y)("rechnungswerk", "z. B. 1. Abschlag nach Baubeginn")
				}, null, 8, pF), [[E, i.value]])]),
				D("div", mF, [D("label", hF, [D("span", null, W(H(y)("rechnungswerk", "Prozent der Auftragssumme")), 1), X(D("input", {
					"onUpdate:modelValue": n[1] ||= (e) => a.value = e,
					class: "rw-input num",
					type: "text",
					inputmode: "decimal",
					"data-test": "advance-percent",
					onInput: n[2] ||= (t) => o.value = H(of)(a.value, e.orderNetCents)
				}, null, 544), [[E, a.value]])]), D("label", gF, [D("span", null, W(H(y)("rechnungswerk", "Betrag netto in Euro")), 1), X(D("input", {
					"onUpdate:modelValue": n[3] ||= (e) => o.value = e,
					class: "rw-input num",
					type: "text",
					inputmode: "decimal",
					"data-test": "advance-net",
					onInput: n[4] ||= (t) => a.value = H(sf)(o.value, e.orderNetCents)
				}, null, 544), [[E, o.value]])])]),
				D("p", _F, W(H(y)("rechnungswerk", "Noch nicht berechnet: {amount} netto", { amount: H($)(e.remainingCents) })), 1),
				s.value || e.error ? (Y(), z(H(Q), {
					key: 0,
					type: "error",
					text: s.value || e.error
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
}), [["__scopeId", "data-v-0c02435e"]]), 
// src/views/OrderView.vue?vue&type=script&setup=true&lang.ts
yF = { class: "rw-view rw-view--narrow" }, bF = { class: "rw-order-head" }, xF = { class: "rw-hint" }, SF = { class: "rw-kpis" }, CF = { class: "rw-kpi__lab" }, wF = { class: "rw-kpi__num" }, TF = { class: "rw-section" }, EF = {
	key: 0,
	class: "rw-hint"
}, DF = {
	key: 1,
	class: "rw-table-wrap"
}, OF = { class: "rw-table" }, kF = { class: "num" }, AF = ["onClick"], jF = { class: "rw-nowrap" }, MF = {
	key: 0,
	class: "rw-subline"
}, NF = {
	key: 0,
	class: "rw-subline"
}, PF = { class: "num" }, FF = {
	key: 0,
	class: "rw-subline"
}, IF = { class: "rw-col-actions" }, LF = {
	key: 0,
	class: "rw-actions"
}, RF = { class: "rw-section" }, zF = { class: "rw-table-wrap" }, eI = { class: "rw-table" }, tI = { class: "num" }, nI = { class: "num" }, rI = { class: "num" }, iI = { class: "num" }, aI = { class: "num" }, oI = { class: "num" }, sI = { class: "rw-section" }, cI = {
	key: 1,
	class: "rw-action-bar"
}, 
// src/views/OrderView.vue
lI = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "OrderView",
	props: { id: {} },
	setup(e) {
		let t = e, n = Oi(), r = bd(), i = km(), a = A(() => r.info?.canEdit === !0), o = !wd(), s = T(null), c = A(() => s.value?.orderStatus === "running"), u = A(() => s.value?.invoices.some((e) => e.billingKind === "final" && e.status !== "cancelled") === !0), d = T(null), f = T(null), p = T(""), m = T(""), h = T(""), g = T(!1), _ = T(0), v = (e) => e.billingKind === "final" && e.totalCents === 0, ee = A(() => {
			let e = s.value;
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
		function b(e, t) {
			return e.message ?? t;
		}
		async function x() {
			let e = Number(t.id), n = await hy(e);
			e === Number(t.id) && (s.value = n, _.value++);
		}
		C(() => t.id, () => {
			s.value = null, m.value = "", h.value = "", f.value = null, i.fetch().catch(() => {}), x().catch((e) => {
				m.value = b(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			});
		}, { immediate: !0 });
		function te(e) {
			n.push({
				name: "invoice-detail",
				params: { id: String(e) }
			});
		}
		async function ne(e) {
			if (!g.value) {
				g.value = !0;
				try {
					let n = await by(Number(t.id), e);
					n.warnings?.includes("DIRECT_DEBIT_RESET_TO_TRANSFER") && mt(y("rechnungswerk", "Der Abschlag wird per Überweisung bezahlt: Das Mandat des Auftrags ist nicht mehr verwendbar.")), te(n.id);
				} catch (e) {
					p.value = b(e, y("rechnungswerk", "Anlegen fehlgeschlagen"));
				} finally {
					g.value = !1;
				}
			}
		}
		async function re() {
			if (!g.value) {
				g.value = !0, m.value = "", h.value = "";
				try {
					let e = await yy(Number(t.id));
					e.warnings?.includes("DIRECT_DEBIT_RESET_TO_TRANSFER") && mt(y("rechnungswerk", "Die Schlussrechnung wird per Überweisung bezahlt: Das Mandat des Auftrags ist nicht mehr verwendbar.")), te(e.id);
				} catch (e) {
					m.value = b(e, y("rechnungswerk", "Anlegen fehlgeschlagen"));
				} finally {
					g.value = !1;
				}
			}
		}
		async function S(e) {
			if (!g.value && d.value) {
				g.value = !0;
				try {
					await om(d.value.id, e.date, e.received), f.value = null, await oe(y("rechnungswerk", "Zahlung erfasst."));
				} catch (e) {
					p.value = b(e, y("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden"));
				} finally {
					g.value = !1;
				}
			}
		}
		let w = () => ae(async (e) => {
			await sm(e);
		}, y("rechnungswerk", "Zahlung zurückgenommen."), y("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden")), ie = () => ae(async (e) => {
			(await am(e)).datevMailSent === null && mt(y("rechnungswerk", "Der Stornobeleg konnte nicht an DATEV gesendet werden. Du kannst ihn in der Rechnungsliste öffnen und nachsenden."));
		}, y("rechnungswerk", "Rechnung storniert."), y("rechnungswerk", "Stornieren fehlgeschlagen"));
		async function ae(e, t, n) {
			if (f.value = null, !g.value && d.value) {
				g.value = !0;
				try {
					await e(d.value.id), await oe(t);
				} catch (e) {
					h.value = "", m.value = b(e, n);
				} finally {
					g.value = !1;
				}
			}
		}
		async function oe(e) {
			m.value = "", h.value = e;
			try {
				await x();
			} catch (e) {
				m.value = b(e, y("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}
		async function E() {
			f.value = null, g.value = !0;
			try {
				await vy(Number(t.id)), n.push({ name: "orders" });
			} catch (e) {
				m.value = b(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
			} finally {
				g.value = !1;
			}
		}
		return (e, t) => {
			let r = we("router-link");
			return Y(), V("div", yF, [
				L(H(jt), null, {
					default: j(() => [L(H(en), {
						name: H(y)("rechnungswerk", "Aufträge"),
						to: { name: "orders" }
					}, null, 8, ["name"]), L(H(en), { name: s.value?.orderTitle ?? H(y)("rechnungswerk", "Auftrag") }, null, 8, ["name"])]),
					_: 1
				}),
				m.value ? (Y(), z(H(Q), {
					key: 0,
					type: "error",
					text: m.value
				}, null, 8, ["text"])) : q("", !0),
				h.value ? (Y(), z(H(Q), {
					key: 1,
					type: "success",
					text: h.value
				}, null, 8, ["text"])) : q("", !0),
				!s.value && !m.value ? (Y(), z(H(Ce), {
					key: 2,
					size: 32
				})) : q("", !0),
				s.value ? (Y(), V(P, { key: 3 }, [
					D("div", bF, [D("h2", null, W(s.value.orderTitle), 1), D("p", xF, [B(W(s.value.recipientName ?? H(y)("rechnungswerk", "Ohne Empfänger")) + " ", 1), s.value.relatedQuoteId && s.value.relatedQuoteNumber ? (Y(), V(P, { key: 0 }, [t[9] ||= B(" · ", -1), L(r, {
						class: "rw-doc-link",
						to: {
							name: "quote-detail",
							params: { id: String(s.value.relatedQuoteId) }
						}
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "aus Angebot {number}", { number: s.value.relatedQuoteNumber })), 1)]),
						_: 1
					}, 8, ["to"])], 64)) : q("", !0)])]),
					o ? (Y(), z(H(Q), {
						key: 0,
						type: "info",
						text: H(y)("rechnungswerk", "Neue Aufträge und Abschlagsrechnungen sind Teil von WerkPlus. Angefangene Aufträge kannst du weiter bearbeiten.")
					}, {
						actions: j(() => [L(wu)]),
						_: 1
					}, 8, ["text"])) : q("", !0),
					D("div", SF, [(Y(!0), V(P, null, l(ee.value, (e) => (Y(), V("div", {
						key: e.label,
						class: "rw-kpi"
					}, [D("div", CF, W(e.label), 1), D("div", wF, W(H($)(e.cents)), 1)]))), 128))]),
					D("section", TF, [D("h3", null, W(H(y)("rechnungswerk", "Rechnungen zum Auftrag")), 1), s.value.invoices.length === 0 ? (Y(), V("p", EF, W(H(y)("rechnungswerk", "Zu diesem Auftrag gibt es noch keine Rechnung.")), 1)) : (Y(), V("div", DF, [D("table", OF, [D("thead", null, [D("tr", null, [
						D("th", null, W(H(y)("rechnungswerk", "Nummer")), 1),
						D("th", null, W(H(y)("rechnungswerk", "Art")), 1),
						D("th", null, W(H(y)("rechnungswerk", "Status")), 1),
						D("th", kF, W(H(y)("rechnungswerk", "Brutto")), 1),
						t[10] ||= D("th", { class: "rw-col-actions" }, null, -1)
					])]), D("tbody", null, [(Y(!0), V(P, null, l(s.value.invoices, (e) => (Y(), V("tr", {
						key: e.id,
						class: "rw-row-clickable",
						onClick: (t) => te(e.id)
					}, [
						D("td", jF, [L(r, {
							to: {
								name: "invoice-detail",
								params: { id: String(e.id) }
							},
							onClick: t[0] ||= F(() => {}, ["stop"])
						}, {
							default: j(() => [B(W(e.number ?? H(y)("rechnungswerk", "(Entwurf)")), 1)]),
							_: 2
						}, 1032, ["to"]), e.issueDate ? (Y(), V("div", MF, W(H(Ty)(e.issueDate)), 1)) : q("", !0)]),
						D("td", null, W(e.billingKind === "final" ? H(y)("rechnungswerk", "Schlussrechnung") : H(y)("rechnungswerk", "Abschlag")), 1),
						D("td", null, [B(W(e.paymentStatus === "paid" ? y("rechnungswerk", "Bezahlt") : e.paymentStatus === "overdue" ? y("rechnungswerk", "Überfällig") : e.paymentStatus === "unpaid" ? y("rechnungswerk", "Offen") : y("rechnungswerk", vm[e.status])) + " ", 1), e.paymentStatus === "paid" && e.paidAt ? (Y(), V("div", NF, W(H(y)("rechnungswerk", "am {date}", { date: H(Ty)(e.paidAt.slice(0, 10)) })), 1)) : q("", !0)]),
						D("td", PF, [B(W(H($)(e.totalCents)) + " ", 1), e.receivedCents === null ? q("", !0) : (Y(), V("div", FF, W(H(y)("rechnungswerk", "erhalten {amount}", { amount: H($)(e.receivedCents) })), 1))]),
						D("td", IF, [a.value && e.status === "committed" && (c.value || e.billingKind === "final") ? (Y(), V("div", LF, [e.paymentStatus !== "paid" || v(e) ? (Y(), V(P, { key: 0 }, [v(e) ? q("", !0) : (Y(), z(H(J), {
							key: 0,
							variant: "tertiary",
							"data-test": "pay",
							disabled: g.value,
							onClick: F((t) => function(e) {
								d.value = e, p.value = "", f.value = "payment";
							}(e), ["stop"])
						}, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Zahlung erfassen")), 1)]),
							_: 1
						}, 8, ["disabled", "onClick"])), L(H(J), {
							variant: "tertiary",
							"data-test": "cancel",
							disabled: g.value,
							onClick: F((t) => {
								d.value = e, f.value = "cancel";
							}, ["stop"])
						}, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Stornieren")), 1)]),
							_: 1
						}, 8, ["disabled", "onClick"])], 64)) : (Y(), z(H(J), {
							key: 1,
							variant: "tertiary",
							"data-test": "unpay",
							disabled: g.value,
							onClick: F((t) => {
								d.value = e, f.value = "unpay";
							}, ["stop"])
						}, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Zahlung zurücknehmen")), 1)]),
							_: 1
						}, 8, ["disabled", "onClick"]))])) : q("", !0)])
					], 8, AF))), 128))])])]))]),
					D("section", RF, [D("h3", null, W(H(y)("rechnungswerk", "Vereinbarte Leistungen")), 1), D("div", zF, [D("table", eI, [D("thead", null, [D("tr", null, [
						D("th", null, W(H(y)("rechnungswerk", "Bezeichnung")), 1),
						D("th", tI, W(H(y)("rechnungswerk", "Menge")), 1),
						D("th", nI, W(H(y)("rechnungswerk", "USt")), 1),
						D("th", rI, W(H(y)("rechnungswerk", "Summe netto")), 1)
					])]), D("tbody", null, [(Y(!0), V(P, null, l(s.value.items, (e) => (Y(), V("tr", { key: e.id }, [
						D("td", null, W(e.name), 1),
						D("td", iI, W(H(nf)(e.quantity)) + " " + W(e.unitLabel ?? H(y)("rechnungswerk", H(pm)[e.unitCode])), 1),
						D("td", aI, W(H(df)(e.taxRateBp)), 1),
						D("td", oI, W(H($)(e.lineTotalCents)), 1)
					]))), 128))])])])]),
					D("section", sI, [D("h3", null, W(H(y)("rechnungswerk", "Verlauf")), 1), L(zv, {
						documentId: s.value.id,
						documentType: "order",
						refreshKey: _.value
					}, null, 8, ["documentId", "refreshKey"])]),
					a.value ? (Y(), V("div", cI, [
						s.value.invoices.length === 0 ? (Y(), z(H(J), {
							key: 0,
							variant: "error",
							"data-test": "delete",
							disabled: g.value,
							onClick: t[1] ||= (e) => f.value = "delete"
						}, {
							default: j(() => [B(W(H(y)("rechnungswerk", "Löschen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0),
						c.value ? (Y(), z(H(J), {
							key: 1,
							"data-test": "edit",
							disabled: g.value,
							onClick: t[2] ||= (e) => H(n).push({
								name: "order-edit",
								params: { id: String(s.value.id) }
							})
						}, {
							icon: j(() => [L(Rf, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "Bearbeiten")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0),
						c.value && !u.value && !o && s.value.remainingNetCents > 0 ? (Y(), z(H(J), {
							key: 2,
							"data-test": "advance",
							disabled: g.value,
							onClick: t[3] ||= (e) => {
								p.value = "", f.value = "advance";
							}
						}, {
							icon: j(() => [L(Cf, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "Abschlagsrechnung erstellen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0),
						c.value && !u.value && (s.value.started || !o) ? (Y(), z(H(J), {
							key: 3,
							variant: "primary",
							"data-test": "final",
							disabled: g.value,
							onClick: re
						}, {
							icon: j(() => [L(Es, { size: 20 })]),
							default: j(() => [B(" " + W(H(y)("rechnungswerk", "Schlussrechnung erstellen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : q("", !0)
					])) : q("", !0),
					L(vF, {
						open: f.value === "advance",
						orderNetCents: s.value.subtotalCents,
						remainingCents: s.value.remainingNetCents,
						error: p.value,
						onClose: t[4] ||= (e) => f.value = null,
						onConfirm: ne
					}, null, 8, [
						"open",
						"orderNetCents",
						"remainingCents",
						"error"
					]),
					L(_f, {
						invoice: f.value === "payment" ? d.value : null,
						today: H(i).settings?.today ?? "",
						error: p.value,
						onClose: t[5] ||= (e) => f.value = null,
						onConfirm: S
					}, null, 8, [
						"invoice",
						"today",
						"error"
					]),
					L(Ld, {
						open: f.value === "unpay",
						name: H(y)("rechnungswerk", "Zahlung zurücknehmen"),
						message: H(y)("rechnungswerk", "Die Rechnung gilt danach wieder als offen, der erfasste Betrag wird entfernt."),
						confirmLabel: H(y)("rechnungswerk", "Zurücknehmen"),
						onClose: t[6] ||= (e) => f.value = null,
						onConfirm: w
					}, null, 8, [
						"open",
						"name",
						"message",
						"confirmLabel"
					]),
					L(Ld, {
						open: f.value === "cancel",
						name: H(y)("rechnungswerk", "Rechnung stornieren"),
						message: d.value?.billingKind === "final" ? H(y)("rechnungswerk", "Es wird ein Stornobeleg erstellt. Danach kannst du die Abschläge wieder ändern und eine neue Schlussrechnung schreiben.") : H(y)("rechnungswerk", "Es wird ein Stornobeleg erstellt. Der Betrag gilt danach als nicht berechnet."),
						confirmLabel: H(y)("rechnungswerk", "Stornorechnung erstellen"),
						destructive: "",
						onClose: t[7] ||= (e) => f.value = null,
						onConfirm: ie
					}, null, 8, [
						"open",
						"name",
						"message",
						"confirmLabel"
					]),
					L(Ld, {
						open: f.value === "delete",
						name: H(y)("rechnungswerk", "Auftrag löschen"),
						message: H(y)("rechnungswerk", "Diesen Auftrag wirklich löschen?"),
						confirmLabel: H(y)("rechnungswerk", "Löschen"),
						destructive: "",
						onClose: t[8] ||= (e) => f.value = null,
						onConfirm: E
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
}), [["__scopeId", "data-v-196005eb"]]), 
// src/views/RecurringView.vue?vue&type=script&setup=true&lang.ts
uI = { class: "rw-view" }, dI = { class: "rw-view__head" }, fI = {
	key: 5,
	class: "rw-table-wrap"
}, pI = { class: "rw-table" }, mI = { class: "num" }, hI = ["onClick"], gI = {
	key: 0,
	class: "rw-status-note"
}, _I = {
	key: 1,
	class: "rw-status-note"
}, vI = {
	key: 2,
	class: "rw-status-note"
}, yI = { class: "num" }, bI = { class: "rw-col-actions" }, xI = {
	key: 0,
	class: "rw-actions"
}, SI = { class: "rw-resume-choice" }, 
// src/views/RecurringView.vue
CI = /*#__PURE__*/ Z(/*@__PURE__*/ U({
	__name: "RecurringView",
	setup(e) {
		let t = Oi(), n = oy(), r = bd(), i = A(() => !Cd()), a = A(() => r.info?.canEdit === !0), o = A(() => a.value && !i.value), s = T(""), c = T(!1), u = T(""), d = T(null), f = T(null), p = T(!1);
		function m() {
			o.value && t.push({ name: "recurring-new" });
		}
		function h() {
			d.value = null, f.value = null;
		}
		function g(e, t) {
			s.value = e.message ?? t, c.value = e.werkplusLimit === !0;
		}
		async function _() {
			if (f.value) try {
				await n.pause(f.value.id), u.value = y("rechnungswerk", "Serie angehalten."), h();
			} catch (e) {
				g(e, y("rechnungswerk", "Anhalten fehlgeschlagen"));
			}
		}
		async function v() {
			if (f.value) try {
				await n.resume(f.value.id, p.value), u.value = y("rechnungswerk", "Serie fortgesetzt."), h();
			} catch (e) {
				g(e, y("rechnungswerk", "Fortsetzen fehlgeschlagen"));
			}
		}
		async function ee() {
			if (f.value) try {
				await n.end(f.value.id), u.value = y("rechnungswerk", "Serie beendet."), h();
			} catch (e) {
				g(e, y("rechnungswerk", "Beenden fehlgeschlagen"));
			}
		}
		async function b() {
			if (f.value) try {
				await n.remove(f.value.id), u.value = y("rechnungswerk", "Serie gelöscht."), h();
			} catch (e) {
				g(e, y("rechnungswerk", "Löschen fehlgeschlagen"));
			}
		}
		return yn(() => {
			n.fetchAll().catch((e) => g(e, y("rechnungswerk", "Laden fehlgeschlagen")));
		}), (e, r) => (Y(), V("div", uI, [
			D("div", dI, [D("h2", null, W(H(y)("rechnungswerk", "Serienrechnungen")), 1), o.value ? (Y(), z(H(J), {
				key: 0,
				variant: "primary",
				onClick: m
			}, {
				default: j(() => [B(W(H(y)("rechnungswerk", "Serie anlegen")), 1)]),
				_: 1
			})) : q("", !0)]),
			s.value ? (Y(), z(H(Q), {
				key: 0,
				type: "error",
				text: s.value
			}, tn({ _: 2 }, [c.value ? {
				name: "actions",
				fn: j(() => [L(wu)]),
				key: "0"
			} : void 0]), 1032, ["text"])) : q("", !0),
			i.value ? (Y(), z(H(Q), {
				key: 1,
				type: "info",
				text: H(y)("rechnungswerk", "Serienrechnungen sind Teil von WerkPlus. Der geplante Lauf ist pausiert.")
			}, {
				actions: j(() => [L(wu)]),
				_: 1
			}, 8, ["text"])) : q("", !0),
			u.value ? (Y(), z(H(Q), {
				key: 2,
				type: "success",
				text: u.value
			}, null, 8, ["text"])) : q("", !0),
			H(n).loading && H(n).series.length === 0 ? (Y(), z(H(Ce), {
				key: 3,
				size: 32
			})) : !H(n).loading && H(n).series.length === 0 ? (Y(), z(H(be), {
				key: 4,
				name: H(y)("rechnungswerk", "Noch keine Serienrechnungen"),
				description: H(y)("rechnungswerk", "Lege eine Serie aus einer Rechnungsvorlage an. Zu jedem Termin entsteht automatisch eine Rechnung, als Entwurf zur Prüfung oder gleich festgeschrieben.")
			}, {
				icon: j(() => [L(xc, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : H(n).series.length > 0 ? (Y(), V("div", fI, [D("table", pI, [D("thead", null, [D("tr", null, [
				D("th", null, W(H(y)("rechnungswerk", "Status")), 1),
				D("th", null, W(H(y)("rechnungswerk", "Name")), 1),
				D("th", null, W(H(y)("rechnungswerk", "Empfänger")), 1),
				D("th", null, W(H(y)("rechnungswerk", "Intervall")), 1),
				D("th", null, W(H(y)("rechnungswerk", "Nächster Termin")), 1),
				D("th", null, W(H(y)("rechnungswerk", "Modus")), 1),
				D("th", mI, W(H(y)("rechnungswerk", "Brutto")), 1),
				r[1] ||= D("th", { class: "rw-col-actions" }, null, -1)
			])]), D("tbody", null, [(Y(!0), V(P, null, l(H(n).series, (e) => (Y(), V("tr", {
				key: e.id,
				class: "rw-row-clickable rw-recurring-row",
				onClick: (n) => function(e) {
					t.push({
						name: "recurring-detail",
						params: { id: String(e) }
					});
				}(e.id)
			}, [
				D("td", null, [
					B(W(((e) => ({
						active: y("rechnungswerk", "Aktiv"),
						paused: y("rechnungswerk", "Angehalten"),
						ended: y("rechnungswerk", "Beendet")
					})[e])(e.status)) + " ", 1),
					e.status === "paused" && e.pauseReason === "owner_no_access" ? (Y(), V("span", gI, W(H(y)("rechnungswerk", "Zuständige Person ohne Zugriff")), 1)) : q("", !0),
					e.lastErrorCode ? (Y(), V("span", _I, W(H(y)("rechnungswerk", "Letzter Lauf fehlgeschlagen")), 1)) : q("", !0),
					e.openFailure ? (Y(), V("span", vI, W(e.openFailure === "commit_failed" ? H(y)("rechnungswerk", "Festschreiben gescheitert") : H(y)("rechnungswerk", "Versand gescheitert")), 1)) : q("", !0)
				]),
				D("td", null, W(e.name), 1),
				D("td", null, W(e.template.recipientName ?? H(y)("rechnungswerk", "Ohne Empfänger")), 1),
				D("td", null, W(((e) => e === 1 ? y("rechnungswerk", "monatlich") : e === 3 ? y("rechnungswerk", "vierteljährlich") : e === 6 ? y("rechnungswerk", "halbjährlich") : y("rechnungswerk", "jährlich"))(e.intervalMonths)), 1),
				D("td", null, W(H(Ty)(e.nextRunDate)), 1),
				D("td", null, W(((e) => ({
					draft: y("rechnungswerk", "Nur Entwürfe"),
					commit: y("rechnungswerk", "Festschreiben"),
					commit_send: y("rechnungswerk", "Festschreiben und senden")
				})[e])(e.mode)), 1),
				D("td", yI, W(H($)(e.template.totalCents)), 1),
				D("td", bI, [a.value ? (Y(), V("div", xI, [
					e.status === "active" ? (Y(), z(H(J), {
						key: 0,
						variant: "tertiary",
						onClick: F((t) => function(e) {
							f.value = e, d.value = "pause";
						}(e), ["stop"])
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Anhalten")), 1)]),
						_: 1
					}, 8, ["onClick"])) : e.status === "paused" && o.value ? (Y(), z(H(J), {
						key: 1,
						variant: "tertiary",
						onClick: F((t) => function(e) {
							o.value && (f.value = e, p.value = !1, d.value = "resume");
						}(e), ["stop"])
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Fortsetzen")), 1)]),
						_: 1
					}, 8, ["onClick"])) : q("", !0),
					e.status !== "ended" && o.value ? (Y(), z(H(J), {
						key: 2,
						variant: "tertiary",
						onClick: F((t) => function(e) {
							o.value && (f.value = e, d.value = "end");
						}(e), ["stop"])
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Beenden")), 1)]),
						_: 1
					}, 8, ["onClick"])) : q("", !0),
					L(H(J), {
						variant: "tertiary",
						onClick: F((t) => function(e) {
							f.value = e, d.value = "delete";
						}(e), ["stop"])
					}, {
						default: j(() => [B(W(H(y)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["onClick"])
				])) : q("", !0)])
			], 8, hI))), 128))])])])) : q("", !0),
			L(Ld, {
				open: d.value === "pause",
				name: H(y)("rechnungswerk", "Serie anhalten"),
				message: H(y)("rechnungswerk", "Solange die Serie angehalten ist, werden für sie keine Termine vorgemerkt."),
				confirmLabel: H(y)("rechnungswerk", "Anhalten"),
				onClose: h,
				onConfirm: _
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(Ld, {
				open: d.value === "resume",
				name: H(y)("rechnungswerk", "Serie fortsetzen"),
				message: H(y)("rechnungswerk", "Wie sollen verpasste Termine behandelt werden?"),
				confirmLabel: H(y)("rechnungswerk", "Fortsetzen"),
				onClose: h,
				onConfirm: v
			}, {
				default: j(() => [D("label", SI, [X(D("input", {
					"onUpdate:modelValue": r[0] ||= (e) => p.value = e,
					type: "checkbox"
				}, null, 512), [[Me, p.value]]), B(" " + W(H(y)("rechnungswerk", "Verpasste Termine als Entwürfe nachholen")), 1)])]),
				_: 1
			}, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(Ld, {
				open: d.value === "end",
				name: H(y)("rechnungswerk", "Serie beenden"),
				message: H(y)("rechnungswerk", "Die Serie wird endgültig beendet. Bereits erzeugte Rechnungen bleiben unverändert."),
				confirmLabel: H(y)("rechnungswerk", "Beenden"),
				destructive: "",
				onClose: h,
				onConfirm: ee
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(Ld, {
				open: d.value === "delete",
				name: H(y)("rechnungswerk", "Serie löschen"),
				message: H(y)("rechnungswerk", "Nur eine Serie ohne bereits erzeugte Läufe kann gelöscht werden."),
				confirmLabel: H(y)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: h,
				onConfirm: b
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-e359f0e1"]]), 
// node_modules/vue-material-design-icons/AlertOutline.vue
wI = {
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
}, TI = ["aria-hidden", "aria-label"], EI = [
	"fill",
	"width",
	"height"
], DI = { key: 0 }, OI = /*#__PURE__*/ Z(wI, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon alert-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", DI, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16" }, null, -1)], 8, EI))], 16, TI);
}]]), 
// node_modules/vue-material-design-icons/FileUploadOutline.vue
kI = {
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
}, AI = ["aria-hidden", "aria-label"], jI = [
	"fill",
	"width",
	"height"
], MI = { key: 0 }, NI = /*#__PURE__*/ Z(kI, [["render", function(e, t, n, r, i, a) {
	return Y(), V("span", G(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-upload-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(Y(), V("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (Y(), V("title", MI, W(n.title), 1)) : q("", !0), t[1] ||= D("path", { d: "M14,2L20,8V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2H14M18,20V9H13V4H6V20H18M12,12L16,16H13.5V19H10.5V16H8L12,12Z" }, null, -1)], 8, jI))], 16, AI);
}]]), 
// src/api/einvoiceCheck.ts
PI = (e, t) => yl("/einvoice-check", e, t);
// src/utils/einvoiceLabels.ts
function FI(e, t) {
	return t === null || t === "" ? "—" : Object.hasOwn(e, t) ? `${e[t]} (${t})` : t;
}
var II = (e) => FI({
	S: y("rechnungswerk", "Regelsteuersatz"),
	Z: y("rechnungswerk", "Nullsatz"),
	E: y("rechnungswerk", "Steuerbefreit"),
	AE: y("rechnungswerk", "Steuerschuldnerschaft des Leistungsempfängers"),
	K: y("rechnungswerk", "Innergemeinschaftliche Lieferung"),
	G: y("rechnungswerk", "Ausfuhr"),
	O: y("rechnungswerk", "Nicht steuerbar"),
	L: y("rechnungswerk", "Kanarische Inseln"),
	M: y("rechnungswerk", "Ceuta und Melilla")
}, e), LI = (e) => FI({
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
function RI(e) {
	return e === null ? "—" : new Intl.NumberFormat(fe(), {
		style: "percent",
		maximumFractionDigits: 2
	}).format(e / 1e4);
}
function zI(e) {
	if (e === null) return "—";
	let t = /^(-?)(\d+)(?:\.(\d+))?$/.exec(e);
	if (t === null) return e;
	let n = new Intl.NumberFormat(fe()).formatToParts(1234.5), r = n.find((e) => e.type === "group")?.value ?? "", i = n.find((e) => e.type === "decimal")?.value ?? ",", a = t[2].replace(/\B(?=(\d{3})+(?!\d))/g, r);
	return t[1] + a + (t[3] ? i + t[3] : "");
}
function eL(e) {
	return e === null ? "—" : /^\d{4}-\d{2}-\d{2}$/.test(e) && !Number.isNaN(Date.parse(e + "T00:00:00Z")) ? Ty(e) : e;
}
// src/views/EInvoiceCheckView.vue?vue&type=script&setup=true&lang.ts
var tL = { class: "rw-view" }, nL = { class: "rw-view__head" }, rL = { class: "rw-section" }, iL = { class: "rw-hint" }, aL = ["aria-label"], oL = {
	class: "rw-section",
	"data-test": "findings"
}, sL = {
	key: 0,
	class: "rw-hint"
}, cL = { class: "rw-einv-findings" }, lL = {
	key: 0,
	class: "rw-einv-rule"
}, uL = {
	key: 0,
	class: "rw-einv-rule"
}, dL = { class: "rw-hint" }, fL = { class: "rw-section" }, pL = { class: "rw-einv-facts" }, mL = {
	key: 0,
	class: "rw-einv-term"
}, hL = { class: "rw-einv-parties" }, gL = { class: "rw-einv-facts" }, _L = {
	key: 0,
	class: "rw-einv-term"
}, vL = { class: "rw-section" }, yL = { class: "rw-einv-facts" }, bL = {
	key: 0,
	class: "rw-einv-term"
}, xL = {
	class: "rw-section",
	"data-test": "lines"
}, SL = {
	key: 0,
	class: "rw-hint"
}, CL = {
	key: 1,
	class: "rw-table-wrap"
}, wL = { class: "rw-table" }, TL = { class: "num" }, EL = { class: "num" }, DL = { class: "num" }, OL = {
	key: 0,
	class: "rw-subline"
}, kL = { class: "num" }, AL = { class: "num" }, jL = { class: "num" }, ML = {
	key: 0,
	class: "rw-section"
}, NL = { class: "rw-table-wrap" }, PL = { class: "rw-table" }, FL = { class: "num" }, IL = { class: "num" }, LL = { class: "rw-section" }, RL = {
	key: 0,
	class: "rw-hint"
}, zL = {
	key: 1,
	class: "rw-table-wrap"
}, eR = { class: "rw-table" }, tR = { class: "num" }, nR = { class: "num" }, rR = { class: "num" }, iR = { class: "num" }, aR = {
	class: "rw-section",
	"data-test": "totals"
}, oR = { class: "rw-einv-facts" }, sR = {
	key: 0,
	class: "rw-einv-term"
}, cR = { class: "rw-einv-amount" }, 
// src/router.ts
lR = [
	{
		path: "/",
		redirect: { name: "invoices" }
	},
	{
		path: "/invoices",
		name: "invoices",
		component: kh
	},
	{
		path: "/invoices/new",
		name: "invoice-new",
		component: vb
	},
	{
		path: "/invoices/:id",
		name: "invoice-detail",
		component: vb,
		props: !0
	},
	{
		path: "/quotes",
		name: "quotes",
		component: Fb
	},
	{
		path: "/quotes/new",
		name: "quote-new",
		component: vb
	},
	{
		path: "/quotes/:id",
		name: "quote-detail",
		component: vb,
		props: !0
	},
	{
		path: "/orders",
		name: "orders",
		component: uF
	},
	{
		path: "/orders/new",
		name: "order-new",
		component: vb
	},
	{
		path: "/orders/:id",
		name: "order-detail",
		component: lI,
		props: !0
	},
	{
		path: "/orders/:id/edit",
		name: "order-edit",
		component: vb,
		props: !0
	},
	{
		path: "/recurring",
		name: "recurring",
		component: CI
	},
	{
		path: "/recurring/new",
		name: "recurring-new",
		component: vb
	},
	{
		path: "/recurring/:id",
		name: "recurring-detail",
		component: vb,
		props: !0
	},
	{
		path: "/sepa-batches",
		name: "sepa-batches",
		component: zP
	},
	{
		path: "/customers",
		name: "customers",
		component: hS
	},
	{
		path: "/reports",
		name: "reports",
		component: p5
	},
	{
		path: "/einvoice-check",
		name: "einvoice-check",
		component: /*#__PURE__*/ Z(/*@__PURE__*/ U({
			__name: "EInvoiceCheckView",
			setup(e) {
				let t = ki(), n = T(null), r = T(null), i = T(!1), a = T(""), o = T(!1), s = (e) => e == null || e === "" ? "—" : e;
				function c(e) {
					if (e === null) return "—";
					let t = r.value?.invoice.document.currency ?? "", n = /^[A-Z]{3}$/.test(t) ? {
						style: "currency",
						currency: t
					} : { minimumFractionDigits: 2 };
					return new Intl.NumberFormat(void 0, n).format(e / 100);
				}
				let u = A(() => new Set((r.value?.errors ?? []).flatMap((e) => e.fields))), d = (e) => e.split(", ").some((e) => u.value.has(e)), f = A(() => r.value ? r.value.valid ? y("rechnungswerk", "Keine Fehler gefunden") : y("rechnungswerk", "{count} Fehler gefunden", { count: String(r.value.errors.length) }) : ""), p = A(() => {
					let e = r.value;
					if (!e) return "";
					let t = e.format === "pdf" ? y("rechnungswerk", "PDF mit eingebetteter E-Rechnung") : y("rechnungswerk", "XML-Datei"), n = [`${e.fileName} · ${t} · ${e.syntax} · ${e.profile.label}`];
					return e.warnings.length > 0 && n.push(y("rechnungswerk", "Hinweise: {count}", { count: String(e.warnings.length) })), n.join(" · ");
				}), m = A(() => {
					let e = r.value?.invoice.document;
					if (!e) return [];
					let t = e.periodStart || e.periodEnd ? `${eL(e.periodStart)} – ${eL(e.periodEnd)}` : "—";
					return [
						{
							label: y("rechnungswerk", "Rechnungsnummer"),
							terms: "BT-1",
							value: s(e.number)
						},
						{
							label: y("rechnungswerk", "Rechnungsdatum"),
							terms: "BT-2",
							value: eL(e.issueDate)
						},
						{
							label: y("rechnungswerk", "Rechnungstyp"),
							terms: "BT-3",
							value: ((e) => FI({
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
							}, e))(e.typeCode)
						},
						{
							label: y("rechnungswerk", "Währung"),
							terms: "BT-5",
							value: s(e.currency)
						},
						{
							label: y("rechnungswerk", "Fälligkeitsdatum"),
							terms: "BT-9",
							value: eL(e.dueDate)
						},
						{
							label: y("rechnungswerk", "Käuferreferenz (Leitweg-ID)"),
							terms: "BT-10",
							value: s(e.buyerReference)
						},
						{
							label: y("rechnungswerk", "Vertragsnummer"),
							terms: "BT-12",
							value: s(e.contractReference)
						},
						{
							label: y("rechnungswerk", "Bestellnummer"),
							terms: "BT-13",
							value: s(e.orderReference)
						},
						{
							label: y("rechnungswerk", "Zahlungsbedingungen"),
							terms: "BT-20",
							value: s(e.paymentTerms)
						},
						{
							label: y("rechnungswerk", "Bemerkungen"),
							terms: "BT-22",
							value: e.notes.length > 0 ? e.notes.join(" / ") : "—"
						},
						{
							label: y("rechnungswerk", "Spezifikation"),
							terms: "BT-24",
							value: s(e.specificationId)
						},
						{
							label: y("rechnungswerk", "Vorausgehende Rechnung"),
							terms: "BT-25",
							value: s(e.precedingInvoice)
						},
						{
							label: y("rechnungswerk", "Lieferdatum"),
							terms: "BT-72",
							value: eL(e.deliveryDate)
						},
						{
							label: y("rechnungswerk", "Leistungszeitraum"),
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
							label: y("rechnungswerk", "Name"),
							terms: n("BT-27", "BT-44"),
							value: s(e.name)
						},
						{
							label: y("rechnungswerk", "Handelsname"),
							terms: n("BT-28", "BT-45"),
							value: s(e.tradingName)
						},
						{
							label: y("rechnungswerk", "Anschrift"),
							terms: n("BG-5", "BG-8"),
							value: s(r)
						},
						{
							label: y("rechnungswerk", "USt-IdNr."),
							terms: n("BT-31", "BT-48"),
							value: s(e.vatId)
						},
						...t ? [{
							label: y("rechnungswerk", "Steuernummer"),
							terms: "BT-32",
							value: s(e.taxNumber)
						}] : [],
						{
							label: y("rechnungswerk", "Kennung"),
							terms: n("BT-29", "BT-46"),
							value: s(e.id)
						},
						{
							label: y("rechnungswerk", "Registernummer"),
							terms: n("BT-30", "BT-47"),
							value: s(e.legalId)
						},
						{
							label: y("rechnungswerk", "Elektronische Adresse"),
							terms: n("BT-34", "BT-49"),
							value: s(e.electronicAddress)
						},
						{
							label: y("rechnungswerk", "Kontakt"),
							terms: n("BG-6", "BG-9"),
							value: s(i)
						}
					];
				}
				let g = A(() => {
					let e = r.value?.invoice;
					return e ? [{
						title: y("rechnungswerk", "Verkäufer"),
						rows: h(e.seller, !0)
					}, {
						title: y("rechnungswerk", "Käufer"),
						rows: h(e.buyer, !1)
					}] : [];
				}), _ = A(() => {
					let e = r.value?.invoice.payment;
					return e ? [
						{
							label: y("rechnungswerk", "Zahlungsart"),
							terms: "BT-81",
							value: ((e) => FI({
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
							}, e))(e.meansCode)
						},
						{
							label: y("rechnungswerk", "Verwendungszweck"),
							terms: "BT-83",
							value: s(e.remittanceInformation)
						},
						{
							label: y("rechnungswerk", "IBAN"),
							terms: "BT-84",
							value: s(e.iban)
						},
						{
							label: y("rechnungswerk", "Kontoinhaber"),
							terms: "BT-85",
							value: s(e.accountName)
						},
						{
							label: y("rechnungswerk", "BIC"),
							terms: "BT-86",
							value: s(e.bic)
						},
						{
							label: y("rechnungswerk", "Mandatsreferenz"),
							terms: "BT-89",
							value: s(e.mandateReference)
						},
						{
							label: y("rechnungswerk", "Gläubiger-ID"),
							terms: "BT-90",
							value: s(e.creditorId)
						},
						{
							label: y("rechnungswerk", "Belastetes Konto"),
							terms: "BT-91",
							value: s(e.debitedAccount)
						}
					] : [];
				}), v = A(() => {
					let e = r.value?.invoice.totals;
					return e ? [
						{
							label: y("rechnungswerk", "Summe der Positionen"),
							terms: "BT-106",
							value: c(e.lineTotalCents)
						},
						{
							label: y("rechnungswerk", "Nachlässe"),
							terms: "BT-107",
							value: c(e.allowanceTotalCents)
						},
						{
							label: y("rechnungswerk", "Zuschläge"),
							terms: "BT-108",
							value: c(e.chargeTotalCents)
						},
						{
							label: y("rechnungswerk", "Gesamt netto"),
							terms: "BT-109",
							value: c(e.taxBasisTotalCents)
						},
						{
							label: y("rechnungswerk", "Umsatzsteuer"),
							terms: "BT-110",
							value: c(e.taxTotalCents)
						},
						{
							label: y("rechnungswerk", "Gesamt brutto"),
							terms: "BT-112",
							value: c(e.grandTotalCents)
						},
						{
							label: y("rechnungswerk", "Vorauszahlungen"),
							terms: "BT-113",
							value: c(e.prepaidCents)
						},
						{
							label: y("rechnungswerk", "Rundung"),
							terms: "BT-114",
							value: c(e.roundingCents)
						},
						{
							label: y("rechnungswerk", "Fälliger Betrag"),
							terms: "BT-115",
							value: c(e.duePayableCents)
						}
					] : [];
				});
				function ee() {
					n.value?.click();
				}
				function b(e) {
					let t = e.target, n = t.files?.[0];
					t.value = "", n && ne(() => PI(n));
				}
				function x(e) {
					o.value = !1;
					let t = e.dataTransfer?.files?.[0];
					t && ne(() => PI(t));
				}
				let te = 0;
				async function ne(e) {
					let t = ++te;
					i.value = !0, a.value = "", r.value = null;
					try {
						let n = await e();
						t === te && (r.value = n);
					} catch (e) {
						t === te && (a.value = e.message ?? y("rechnungswerk", "Die Prüfung ist fehlgeschlagen."));
					} finally {
						t === te && (i.value = !1);
					}
				}
				function re() {
					let e = Number(t.query.invoice);
					Number.isInteger(e) && e > 0 && ne(() => ((e) => ml(`/invoices/${e}/einvoice-check`))(e));
				}
				return yn(re), C(() => t.query.invoice, re), (e, t) => (Y(), V("div", tL, [
					D("div", nL, [D("h2", null, W(H(y)("rechnungswerk", "E-Rechnung prüfen")), 1)]),
					D("section", rL, [
						D("h3", null, W(H(y)("rechnungswerk", "Datei")), 1),
						D("p", iL, W(H(y)("rechnungswerk", "Prüfe eine erhaltene oder eigene E-Rechnung: ZUGFeRD- bzw. Factur-X-PDF oder XRechnung als XML (CII oder UBL). Die Datei wird nur geprüft und nicht gespeichert.")), 1),
						D("div", {
							class: K(["rw-einv-drop", { "rw-einv-drop--active": o.value }]),
							"data-test": "drop",
							onDragover: t[0] ||= F((e) => o.value = !0, ["prevent"]),
							onDragleave: t[1] ||= F((e) => o.value = !1, ["prevent"]),
							onDrop: F(x, ["prevent"])
						}, [
							L(NI, { size: 20 }),
							D("span", null, W(H(y)("rechnungswerk", "Datei hierher ziehen oder")), 1),
							L(H(J), {
								disabled: i.value,
								onClick: ee
							}, {
								default: j(() => [B(W(H(y)("rechnungswerk", "Datei auswählen")), 1)]),
								_: 1
							}, 8, ["disabled"]),
							D("input", {
								ref_key: "fileInput",
								ref: n,
								class: "rw-einv-file",
								type: "file",
								accept: ".pdf,.xml,application/pdf,application/xml,text/xml",
								"aria-label": H(y)("rechnungswerk", "Datei auswählen"),
								onChange: b
							}, null, 40, aL)
						], 34)
					]),
					i.value ? (Y(), z(H(Ce), {
						key: 0,
						size: 44,
						class: "rw-einv-loading"
					})) : q("", !0),
					a.value ? (Y(), z(H(Q), {
						key: 1,
						type: "error",
						text: a.value
					}, null, 8, ["text"])) : q("", !0),
					r.value && !i.value ? (Y(), V(P, { key: 2 }, [
						L(H(Q), {
							type: r.value.valid ? "success" : "error",
							heading: f.value,
							text: p.value
						}, null, 8, [
							"type",
							"heading",
							"text"
						]),
						D("section", oL, [
							D("h3", null, W(H(y)("rechnungswerk", "Prüfergebnis")), 1),
							r.value.errors.length === 0 && r.value.warnings.length === 0 ? (Y(), V("p", sL, W(H(y)("rechnungswerk", "Keine Fehler und keine Hinweise.")), 1)) : q("", !0),
							D("ul", cL, [(Y(!0), V(P, null, l(r.value.errors, (e, t) => (Y(), V("li", {
								key: `e${t}`,
								class: "rw-einv-finding rw-einv-finding--error"
							}, [
								L(Cp, { size: 18 }),
								e.rule ? (Y(), V("span", lL, W(e.rule), 1)) : q("", !0),
								D("span", null, W(e.message), 1)
							]))), 128)), (Y(!0), V(P, null, l(r.value.warnings, (e, t) => (Y(), V("li", {
								key: `w${t}`,
								class: "rw-einv-finding rw-einv-finding--warning"
							}, [
								L(OI, { size: 18 }),
								e.rule ? (Y(), V("span", uL, W(e.rule), 1)) : q("", !0),
								D("span", null, W(e.message), 1)
							]))), 128))]),
							D("p", dL, W(H(y)("rechnungswerk", "Vorprüfung nach EN 16931 und XRechnung (Pflichtangaben, Rechenregeln, Umsatzsteuer, Schema). Verbindlich ist die Prüfung mit dem KoSIT-Validator.")), 1)
						]),
						D("section", fL, [D("h3", null, W(H(y)("rechnungswerk", "Dokument")), 1), D("dl", pL, [(Y(!0), V(P, null, l(m.value, (e) => (Y(), V(P, { key: e.label }, [D("dt", { class: K({ "rw-einv-flag": d(e.terms) }) }, [B(W(e.label), 1), e.terms ? (Y(), V("span", mL, W(e.terms), 1)) : q("", !0)], 2), D("dd", null, W(e.value), 1)], 64))), 128))])]),
						D("div", hL, [(Y(!0), V(P, null, l(g.value, (e) => (Y(), V("section", {
							key: e.title,
							class: "rw-section"
						}, [D("h3", null, W(e.title), 1), D("dl", gL, [(Y(!0), V(P, null, l(e.rows, (e) => (Y(), V(P, { key: e.label }, [D("dt", { class: K({ "rw-einv-flag": d(e.terms) }) }, [B(W(e.label), 1), e.terms ? (Y(), V("span", _L, W(e.terms), 1)) : q("", !0)], 2), D("dd", null, W(e.value), 1)], 64))), 128))])]))), 128))]),
						D("section", vL, [D("h3", null, W(H(y)("rechnungswerk", "Zahlung")), 1), D("dl", yL, [(Y(!0), V(P, null, l(_.value, (e) => (Y(), V(P, { key: e.label }, [D("dt", { class: K({ "rw-einv-flag": d(e.terms) }) }, [B(W(e.label), 1), e.terms ? (Y(), V("span", bL, W(e.terms), 1)) : q("", !0)], 2), D("dd", null, W(e.value), 1)], 64))), 128))])]),
						D("section", xL, [D("h3", null, W(H(y)("rechnungswerk", "Positionen")), 1), r.value.invoice.lines.length === 0 ? (Y(), V("p", SL, W(H(y)("rechnungswerk", "Die E-Rechnung enthält keine Positionen.")), 1)) : (Y(), V("div", CL, [D("table", wL, [D("thead", null, [D("tr", null, [
							D("th", null, W(H(y)("rechnungswerk", "Pos.")), 1),
							D("th", null, W(H(y)("rechnungswerk", "Bezeichnung")), 1),
							D("th", TL, W(H(y)("rechnungswerk", "Menge")), 1),
							D("th", null, W(H(y)("rechnungswerk", "Einheit")), 1),
							D("th", EL, W(H(y)("rechnungswerk", "Einzelpreis")), 1),
							D("th", null, W(H(y)("rechnungswerk", "USt")), 1),
							D("th", DL, W(H(y)("rechnungswerk", "Netto")), 1)
						])]), D("tbody", null, [(Y(!0), V(P, null, l(r.value.invoice.lines, (e, t) => (Y(), V("tr", { key: t }, [
							D("td", null, W(e.id ?? "—"), 1),
							D("td", null, [B(W(e.name ?? "—") + " ", 1), e.note ? (Y(), V("div", OL, W(e.note), 1)) : q("", !0)]),
							D("td", kL, W(H(zI)(e.quantity)), 1),
							D("td", null, W(H(LI)(e.unitCode)), 1),
							D("td", AL, W(H(zI)(e.netPrice)), 1),
							D("td", null, W(e.vatCategory ?? "—") + " " + W(e.vatRateBp === null ? "" : H(RI)(e.vatRateBp)), 1),
							D("td", jL, W(c(e.netAmountCents)), 1)
						]))), 128))])])]))]),
						r.value.invoice.allowancesCharges.length > 0 ? (Y(), V("section", ML, [D("h3", null, W(H(y)("rechnungswerk", "Nachlässe und Zuschläge")), 1), D("div", NL, [D("table", PL, [D("thead", null, [D("tr", null, [
							D("th", null, W(H(y)("rechnungswerk", "Art")), 1),
							D("th", null, W(H(y)("rechnungswerk", "Grund")), 1),
							D("th", null, W(H(y)("rechnungswerk", "USt")), 1),
							D("th", FL, W(H(y)("rechnungswerk", "Betrag")), 1)
						])]), D("tbody", null, [(Y(!0), V(P, null, l(r.value.invoice.allowancesCharges, (e, t) => (Y(), V("tr", { key: t }, [
							D("td", null, W(e.charge ? H(y)("rechnungswerk", "Zuschlag") : H(y)("rechnungswerk", "Nachlass")), 1),
							D("td", null, W(e.reason ?? "—"), 1),
							D("td", null, W(e.vatCategory ?? "—") + " " + W(e.vatRateBp === null ? "" : H(RI)(e.vatRateBp)), 1),
							D("td", IL, W(c(e.amountCents)), 1)
						]))), 128))])])])])) : q("", !0),
						D("section", LL, [D("h3", null, W(H(y)("rechnungswerk", "Umsatzsteuer")), 1), r.value.invoice.vatBreakdown.length === 0 ? (Y(), V("p", RL, W(H(y)("rechnungswerk", "Die E-Rechnung enthält keine Umsatzsteueraufschlüsselung.")), 1)) : (Y(), V("div", zL, [D("table", eR, [D("thead", null, [D("tr", null, [
							D("th", null, W(H(y)("rechnungswerk", "Kategorie")), 1),
							D("th", null, W(H(y)("rechnungswerk", "Satz")), 1),
							D("th", tR, W(H(y)("rechnungswerk", "Bemessungsgrundlage")), 1),
							D("th", nR, W(H(y)("rechnungswerk", "Steuer")), 1),
							D("th", null, W(H(y)("rechnungswerk", "Befreiungsgrund")), 1)
						])]), D("tbody", null, [(Y(!0), V(P, null, l(r.value.invoice.vatBreakdown, (e, t) => (Y(), V("tr", { key: t }, [
							D("td", null, W(H(II)(e.category)), 1),
							D("td", null, W(H(RI)(e.rateBp)), 1),
							D("td", rR, W(c(e.basisCents)), 1),
							D("td", iR, W(c(e.taxCents)), 1),
							D("td", null, W([e.exemptionCode, e.exemptionReason].filter(Boolean).join(" · ") || "—"), 1)
						]))), 128))])])]))]),
						D("section", aR, [D("h3", null, W(H(y)("rechnungswerk", "Summen")), 1), D("dl", oR, [(Y(!0), V(P, null, l(v.value, (e) => (Y(), V(P, { key: e.label }, [D("dt", { class: K({ "rw-einv-flag": d(e.terms) }) }, [B(W(e.label), 1), e.terms ? (Y(), V("span", sR, W(e.terms), 1)) : q("", !0)], 2), D("dd", cR, W(e.value), 1)], 64))), 128))])])
					], 64)) : q("", !0)
				]));
			}
		}), [["__scopeId", "data-v-99c81c08"]])
	},
	{
		path: "/products",
		name: "products",
		component: e7
	},
	{
		path: "/text-snippets",
		name: "text-snippets",
		component: k7
	},
	{
		path: "/me",
		name: "my-contact",
		component: fC
	},
	{
		path: "/audit",
		name: "audit",
		component: PM
	},
	{
		path: "/settings",
		name: "settings",
		component: wM
	}
], uR = function(e) {
	let t = e.matcher || function(e, t) {
		let n = [], r = /* @__PURE__ */ new Map();
		function i(e, n, r) {
			let s = !r, c = zi(e);
			c.aliasOf = r && r.record;
			let l = u(t, e), d = [c];
			if ("alias" in e) {
				let t = typeof e.alias == "string" ? [e.alias] : e.alias;
				for (let e of t) d.push(zi(yt({}, c, {
					components: r ? r.record.components : c.components,
					path: e,
					aliasOf: r ? r.record : c
				})));
			}
			let f, p;
			for (let t of d) {
				let { path: u } = t;
				if (n && !tt(u)) {
					let e = n.record.path, r = e[e.length - 1] === "/" ? "" : "/";
					t.path = n.record.path + (u && r + u);
				}
				if (f = Li(t, n, l), r ? r.alias.push(f) : ((p ||= f) !== f && p.alias.push(f), s && e.name && !ea(f) && a(e.name)), na(f) && o(f), c.children) {
					let e = c.children;
					for (let t = 0; t < e.length; t++) i(e[t], f, r && r.children[t]);
				}
				r ||= f;
			}
			return p ? () => {
				a(p);
			} : gn;
		}
		function a(e) {
			if (Rr(e)) {
				let t = r.get(e);
				t && (r.delete(e), n.splice(n.indexOf(t), 1), t.children.forEach(a), t.alias.forEach(a));
			} else {
				let t = n.indexOf(e);
				t > -1 && (n.splice(t, 1), e.record.name && r.delete(e.record.name)), e.children.forEach(a), e.alias.forEach(a);
			}
		}
		function o(e) {
			let t = function(e, t) {
				let n = 0, r = t.length;
				for (; n !== r;) {
					let i = n + r >> 1;
					Pi(e, t[i]) < 0 ? r = i : n = i + 1;
				}
				let i = function(e) {
					let t = e;
					for (; t = t.parent;) if (na(t) && Pi(e, t) === 0) return t;
				}(e);
				return i && (r = t.lastIndexOf(i, r - 1)), r;
			}(e, n);
			n.splice(t, 0, e), e.record.name && !ea(e) && r.set(e.record.name, e);
		}
		return t = u(Ii, t), e.forEach((e) => i(e)), {
			addRoute: i,
			resolve: function(e, t) {
				let i, a = {}, o, s;
				if ("name" in e && e.name) {
					if (!(i = r.get(e.name))) throw gt(1, { location: e });
					s = i.record.name;
					let n = Ri(t.params, i.keys.filter((e) => !e.optional).concat(i.parent ? i.parent.keys.filter((e) => e.optional) : []).map((e) => e.name));
					a = yt({}, n, e.params && Ri(e.params, i.keys.map((e) => e.name))), ta(i, a, n), o = i.stringify(a);
				} else if (e.path != null) o = e.path, (i = n.find((e) => e.re.test(o))) && (a = i.parse(o), s = i.record.name, i.keys.forEach((e) => {
					e.optional && !a[e.name] && delete a[e.name];
				}));
				else {
					if (!(i = t.name ? r.get(t.name) : n.find((e) => e.re.test(t.path)))) throw gt(1, {
						location: e,
						currentLocation: t
					});
					s = i.record.name, a = yt({}, t.params, e.params), ta(i, a, t.params), o = i.stringify(a);
				}
				let c = [], l = i;
				for (; l;) c.unshift(l.record), l = l.parent;
				return {
					name: s,
					path: o,
					params: a,
					matched: c,
					meta: c.reduce((e, t) => yt(e, t.meta), {})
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
	}(e.routes, e), n = e.parseQuery || xi, r = e.stringifyQuery || Si, i = e.history, a = Ci(), o = Ci(), s = Ci(), c = Pe(Ir), l = Pe(0), d = Ir;
	zr && e.scrollBehavior && "scrollRestoration" in history && (history.scrollRestoration = "manual");
	let f = At.bind(null, (e) => "" + e), m = At.bind(null, (e) => e == null ? e : function(e) {
		return function(e) {
			return Tr(e).replace(ur, "%23").replace(mr, "%3F");
		}(e).replace(fr, "%2F");
	}(e)), h = At.bind(null, Or);
	function _(e, a) {
		if (l.value, typeof e == "string") {
			a ||= e.startsWith("/") ? Ir : c.value;
			let r = Ar(n, e, a.path), o = t.resolve({ path: r.path }, a), s = i.createHref(r.fullPath);
			return yt(r, o, {
				params: h(o.params),
				redirectedFrom: void 0,
				href: s
			});
		}
		a = yt({}, a || (e.path != null && e.path.startsWith("/") && !("name" in e && e.name) ? Ir : c.value));
		let o;
		e.path == null ? (o = yt({}, e, { params: m(e.params) }), a.params = m(a.params)) : o = yt({}, e, { path: Ar(n, e.path, a.path).path });
		let s = t.resolve(o, a), u = e.hash || "";
		s.params = f(h(s.params));
		let d = function(e, t) {
			let n = t.query ? e(t.query) : "";
			return t.path + (n && "?") + n + (t.hash || "");
		}(r, yt({}, e, {
			hash: function(e) {
				return Tr(e).replace(xr, "{").replace(Cr, "}").replace(yr, "^");
			}(u),
			path: s.path
		})), p = i.createHref(d);
		return yt({
			fullPath: d,
			hash: u,
			query: r === Si ? function(e) {
				let t = {};
				for (let n in e) {
					let r = e[n];
					r !== void 0 && (t[n] = pn(r) ? r.map((e) => e == null ? null : "" + e) : r == null ? r : "" + r);
				}
				return t;
			}(e.query) : e.query || {}
		}, s, {
			redirectedFrom: void 0,
			href: p
		});
	}
	function v(e) {
		return typeof e == "string" ? Ar(n, e, c.value.path) : yt({}, e);
	}
	function y(e, t) {
		if (d !== e) return gt(8, {
			from: t,
			to: e
		});
	}
	function ee(e) {
		return x(e);
	}
	function b(e, t) {
		let n = e.matched[e.matched.length - 1];
		if (n && n.redirect) {
			let { redirect: r } = n, i = typeof r == "function" ? r(e, t) : r;
			return typeof i == "string" && (i = i.includes("?") || i.includes("#") ? i = v(i) : { path: i }, i.params = {}), yt({
				query: e.query,
				hash: e.hash,
				params: i.path == null ? e.params : {}
			}, i);
		}
	}
	function x(e, t) {
		let n = d = _(e), i = c.value, a = e.state, o = e.force, s = e.replace === !0, l = b(n, i);
		if (l) return x(yt(v(l), {
			state: typeof l == "object" ? yt({}, a, l.state) : a,
			force: o,
			replace: s
		}), t || n);
		let u = n, f;
		return u.redirectedFrom = t, !o && function(e, t, n) {
			let r = t.matched.length - 1, i = n.matched.length - 1;
			return r > -1 && r === i && Mr(t.matched[r], n.matched[i]) && Nr(t.params, n.params) && e(t.query) === e(n.query) && t.hash === n.hash;
		}(r, i, n) && (f = gt(16, {
			to: u,
			from: i
		}), D(i, i)), (f ? Promise.resolve(f) : re(u, i)).catch((e) => ot(e) ? ot(e, 2) ? e : E(e) : oe(e, u, i)).then((e) => {
			if (e) {
				if (ot(e, 2)) return x(yt({ replace: s }, v(e.to), {
					state: typeof e.to == "object" ? yt({}, a, e.to.state) : a,
					force: o
				}), t || u);
			} else e = C(u, i, !0, s, a);
			return S(u, i, e), e;
		});
	}
	function te(e, t) {
		let n = y(e, t);
		return n ? Promise.reject(n) : Promise.resolve();
	}
	function ne(e) {
		let t = le.values().next().value;
		return t && typeof t.runWithContext == "function" ? t.runWithContext(e) : e();
	}
	function re(e, t) {
		let n, [r, i, s] = function(e, t) {
			let n = [], r = [], i = [], a = Math.max(t.matched.length, e.matched.length);
			for (let o = 0; o < a; o++) {
				let a = t.matched[o];
				a && (e.matched.find((e) => Mr(e, a)) ? r.push(a) : n.push(a));
				let s = e.matched[o];
				s && (t.matched.find((e) => Mr(e, s)) || i.push(s));
			}
			return [
				n,
				r,
				i
			];
		}(e, t);
		n = Di(r.reverse(), "beforeRouteLeave", e, t);
		for (let i of r) i.leaveGuards.forEach((r) => {
			n.push(Ti(r, e, t));
		});
		let c = te.bind(null, e, t);
		return n.push(c), O(n).then(() => {
			n = [];
			for (let r of a.list()) n.push(Ti(r, e, t));
			return n.push(c), O(n);
		}).then(() => {
			n = Di(i, "beforeRouteUpdate", e, t);
			for (let r of i) r.updateGuards.forEach((r) => {
				n.push(Ti(r, e, t));
			});
			return n.push(c), O(n);
		}).then(() => {
			n = [];
			for (let r of s) if (r.beforeEnter) {
				if (pn(r.beforeEnter)) for (let i of r.beforeEnter) n.push(Ti(i, e, t));
				else n.push(Ti(r.beforeEnter, e, t));
			}
			return n.push(c), O(n);
		}).then(() => (e.matched.forEach((e) => e.enterCallbacks = {}), n = Di(s, "beforeRouteEnter", e, t, ne), n.push(c), O(n))).then(() => {
			n = [];
			for (let r of o.list()) n.push(Ti(r, e, t));
			return n.push(c), O(n);
		}).catch((e) => ot(e, 8) ? e : Promise.reject(e));
	}
	function S(e, t, n) {
		s.list().forEach((r) => ne(() => r(e, t, n)));
	}
	function C(e, t, n, r, a) {
		let o = y(e, t);
		if (o) return o;
		let s = t === Ir, l = zr && (s || !n) && function(e) {
			let t = mi(e, 0), n = fi[t];
			return delete fi[t], pi(), n;
		}(e.fullPath);
		n && (r || s ? i.replace(e.fullPath, a) : i.push(e.fullPath, a)), c.value = e, D(e, t, l), E();
	}
	let w, T = Ci(), ie = Ci(), ae;
	function oe(e, t, n) {
		E(e);
		let r = ie.list();
		return r.length ? r.forEach((r) => r(e, t, n)) : console.error(e), Promise.reject(e);
	}
	function E(e) {
		return ae || (ae = !e, w ||= i.listen((e, t, n) => {
			if (!ue.listening) return;
			let r = _(e), a = b(r, ue.currentRoute.value);
			if (a) {
				x(yt(a, {
					replace: !0,
					force: !0
				}), r).catch(gn);
				return;
			}
			d = r;
			let o = c.value;
			zr && n.delta && hi(o.fullPath, n.delta), re(r, o).catch((e) => ot(e, 12) ? e : ot(e, 2) ? (x(yt(v(e.to), { force: !0 }), r).then((e) => {
				ot(e, 20) && !n.delta && n.type === "pop" && i.go(-1, !1);
			}).catch(gn), Promise.reject()) : (n.delta && i.go(-n.delta, !1), oe(e, r, o))).then((e) => {
				(e ||= C(r, o, !1)) && (n.delta && !ot(e, 8) ? i.go(-n.delta, !1) : n.type === "pop" && ot(e, 20) && i.go(-1, !1)), S(r, o, e);
			}).catch(gn);
		}), T.list().forEach(([t, n]) => e ? n(e) : t()), T.reset()), e;
	}
	function D(t, n, r) {
		let { scrollBehavior: i } = e;
		return !zr || !i ? Promise.resolve() : kt().then(() => i(t, n, r || null)).then((e) => t === c.value && e && function(e) {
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
		}(e)).catch((e) => t === c.value && oe(e, t, n));
	}
	let se = (e) => i.go(e), ce, le = /* @__PURE__ */ new Set(), ue = {
		currentRoute: c,
		listening: !0,
		addRoute: function(e, n) {
			let r, i;
			Rr(e) ? (r = t.getRecordMatcher(e), i = n) : i = e;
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
		resolve: _,
		options: e,
		push: ee,
		replace: function(e) {
			return ee(yt(v(e), { replace: !0 }));
		},
		go: se,
		back: () => se(-1),
		forward: () => se(1),
		beforeEach: a.add,
		beforeResolve: o.add,
		afterEach: s.add,
		onError: ie.add,
		isReady: function() {
			return ae && c.value !== Ir ? Promise.resolve() : new Promise((e, t) => {
				T.add([e, t]);
			});
		},
		install(e) {
			e.vapor || (e.component("RouterLink", ti), e.component("RouterView", ci)), e.config.globalProperties.$router = ue, Object.defineProperty(e.config.globalProperties, "$route", {
				enumerable: !0,
				get: () => H(c)
			}), zr && !ce && c.value === Ir && (ce = !0, ee(i.location).catch((e) => {})), e.provide(g, ue), e.provide(Te, Lr(c)), e.provide(p, c);
			let t = e.unmount;
			le.add(e), e.unmount = function() {
				le.delete(e), le.size < 1 && (d = Ir, w && w(), w = null, c.value = Ir, ce = !1, ae = !1), t();
			};
		}
	};
	function O(e) {
		return e.reduce((e, t) => e.then(() => ne(t)), Promise.resolve());
	}
	return ue;
}({
	history: (
	// node_modules/vue-router/dist/vue-router.js
	function(e) {
		return (e = location.host ? e || location.pathname + location.search : "").includes("#") || (e += "#"), function(e) {
			e = (
			// node_modules/vue-router/dist/devtools-e9b65c50.js
			function(e) {
				if (!e) {
					if (zr) {
						let t = document.querySelector("base");
						e = t && t.getAttribute("href") || "/", e = e.replace(/^\w+:\/\/[^/]+/, "");
					} else e = "/";
				}
				return e[0] !== "/" && e[0] !== "#" && (e = "/" + e), e.replace(kr, "");
			})(e);
			let t = function(e) {
				let { history: t, location: n } = window, r = { value: _i(e, n) }, i = { value: t.state };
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
						let o = yt({}, i.value, t.state, { forward: e });
						a(o.current, o, !0), gi(o.position), hi(o.current), a(e, yt({}, vi(r.value, e, null), { position: o.position + 1 }, n), !1), r.value = e;
					},
					replace: function(e, n) {
						let o = yt({}, t.state, vi(i.value.back, e, i.value.forward, !0), n, { position: i.value.position });
						a(e, o, !0), gi(o.position, !0), r.value = e;
					}
				};
			}(e), n = function(e, t, n, r) {
				let i = [], a = [], o = null, s = ({ state: a }) => {
					let s = _i(e, location), c = n.value, l = t.value, u = 0;
					if (a) {
						if (n.value = s, t.value = a, o && o === c) {
							o = null;
							return;
						}
						u = l ? a.position - l.position : 0;
					} else t.value = yt({}, l, {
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
					hi(n.value);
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
			}(e, t.state, t.location, t.replace), r = yt({
				location: "",
				base: e,
				go: function(e, t = !0) {
					t || n.pauseListeners(), history.go(e);
				},
				createHref: ui.bind(null, e)
			}, t, n);
			return Object.defineProperty(r, "location", {
				enumerable: !0,
				get: () => t.location.value
			}), Object.defineProperty(r, "state", {
				enumerable: !0,
				get: () => t.state.value
			}), r;
		}(e);
	})(),
	routes: lR
});
// src/main.js
document.addEventListener("DOMContentLoaded", () => {
	let e = re(Ed);
	e.use(function() {
		let e = o(!0), t = e.run(() => T({})), n = [], r = [], i = b({
			install(e) {
				Tn(i), i._a = e, e.provide(En, i), e.config.globalProperties.$pinia = i, r.forEach((e) => n.push(e)), r = [];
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
	}()), e.use(uR), e.use(s, { themes: { tooltip: { delay: {
		show: 100,
		hide: 0
	} } } }), e.mount(".app-rechnungswerk");
});
