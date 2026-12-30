import { $ as e, $t as x, At as oe, B as ce, Bn as i, Bt as a, C as o, Cn as s, Ct as c, D as l, Dn as u, Dt as d, E as f, En as p, Et as m, F as h, Fn as g, G as _, Gn as v, Gt as ee, H as y, Hn as b, Ht as te, I as t, In as ne, It as S, J as re, Jn as ie, Jt as C, K as w, Kn as T, Kt as ae, L as n, Ln as E, Mt as se, N as r, Nn as le, Nt as ue, O as de, On as fe, Ot as pe, P as me, Pn as D, Pt as he, Q as O, Qn as ge, Qt as _e, R as ve, Rn as ye, Rt as be, S as xe, Sn as k, St as Se, T as Ce, Tn as we, Tt as Te, U as Ee, Un as De, Ut as Oe, V as ke, Vn as Ae, Vt as je, W as Me, Wn as Ne, Wt as A, X as Pe, Xn as Fe, Xt as j, Y as Ie, Yn as M, Yt as Le, Z as Re, Zn as ze, Zt as N, _ as et, _n as P, _t as tt, a as nt, an as F, ar as rt, at as it, bn as at, bt as ot, cn as st, ct, d as lt, dn as ut, dt as I, en as L, er as dt, et as ft, f as pt, fn as mt, ft as ht, g as gt, gn as _t, gt as vt, h as yt, hn as bt, ht as xt, i as St, in as Ct, ir as R, it as wt, jn as Tt, jt as Et, k as Dt, kn as Ot, kt, ln as At, lt as jt, m as Mt, mn as z, mt as Nt, n as Pt, nn as B, nr as Ft, nt as It, o as Lt, on as V, or as Rt, ot as zt, p as en, pn as tn, pt as nn, q as rn, qn as an, qt as H, r as on, rn as U, rr as W, rt as sn, sn as G, sr as K, st as cn, t as ln, tn as q, tt as un, un as dn, ut as J, v as fn, vn as pn, vt as mn, w as hn, wn as Y, wt as gn, x as _n, xn as vn, xt as yn, yn as bn, yt as xn, z as Sn, zn as X, zt as Cn } from "./NcSelect-BOjyA0bD.chunk.mjs";
// node_modules/pinia/dist/pinia.js
var wn = typeof window < "u", Tn, En = (e) => Tn = e, Dn = /* istanbul ignore next */ Symbol();
function On(e) {
	return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var kn = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof global == "object" && global.global === global ? global : typeof globalThis == "object" ? globalThis : { HTMLElement: null };
function An(e, { autoBom: t = !1 } = {}) {
	return t && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob(["﻿", e], { type: e.type }) : e;
}
function jn(e, t, n) {
	let r = new XMLHttpRequest();
	r.open("GET", e), r.responseType = "blob", r.onload = function() {
		In(r.response, t, n);
	}, r.onerror = function() {
		console.error("could not download file");
	}, r.send();
}
function Mn(e) {
	let t = new XMLHttpRequest();
	t.open("HEAD", e, !1);
	try {
		t.send();
	} catch {}
	return t.status >= 200 && t.status <= 299;
}
function Nn(e) {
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
var Pn = typeof navigator == "object" ? navigator : { userAgent: "" }, Fn = /Macintosh/.test(Pn.userAgent) && /AppleWebKit/.test(Pn.userAgent) && !/Safari/.test(Pn.userAgent), In = wn ? typeof HTMLAnchorElement < "u" && "download" in HTMLAnchorElement.prototype && !Fn ? function(e, t = "download", n) {
	let r = document.createElement("a");
	r.download = t, r.rel = "noopener", typeof e == "string" ? (r.href = e, r.origin === location.origin ? Nn(r) : Mn(r.href) ? jn(e, t, n) : (r.target = "_blank", Nn(r))) : (r.href = URL.createObjectURL(e), setTimeout(function() {
		URL.revokeObjectURL(r.href);
	}, 4e4), setTimeout(function() {
		Nn(r);
	}, 0));
} : "msSaveOrOpenBlob" in Pn ? function(e, t = "download", n) {
	if (typeof e == "string") {
		if (Mn(e)) jn(e, t, n);
		else {
			let t = document.createElement("a");
			t.href = e, t.target = "_blank", setTimeout(function() {
				Nn(t);
			});
		}
	} else navigator.msSaveOrOpenBlob(An(e, n), t);
} : function(e, t, n, r) {
	if ((r ||= open("", "_blank")) && (r.document.title = r.document.body.innerText = "downloading..."), typeof e == "string") return jn(e, t, n);
	let i = e.type === "application/octet-stream", a = /constructor/i.test(String(kn.HTMLElement)) || "safari" in kn, o = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((o || i && a || Fn) && typeof FileReader < "u") {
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
} : () => {}, { assign: Ln } = Object, Rn = () => {};
function zn(e, t, n, r = Rn) {
	e.add(t);
	let i = () => {
		e.delete(t) && r();
	};
	return !n && b() && an(i), i;
}
function er(e, ...t) {
	e.forEach((e) => {
		e(...t);
	});
}
var tr = (e) => e(), nr = Symbol(), rr = Symbol();
function ir(e, t) {
	e instanceof Map && t instanceof Map ? t.forEach((t, n) => e.set(n, t)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
	for (let n in t) {
		if (!Object.hasOwn(t, n)) continue;
		let r = t[n], i = e[n];
		if (On(i) && On(r) && Object.hasOwn(e, n) && !Ne(r) && !De(r)) {
			e[n] = ir(i, r);
			let t = ge(e)[n];
			Ne(t) && v(t) && Ft(t);
		} else e[n] = r;
	}
	return e;
}
var ar = /* istanbul ignore next */ Symbol();
function or(e) {
	return !e || typeof e != "object" || !Object.hasOwn(e, ar);
}
var { assign: sr } = Object;
function cr(e) {
	return !!(Ne(e) && e.effect);
}
function lr(e, t, n = {}, r, i, a) {
	let o, s = sr({ actions: {} }, n), c = { deep: !0 }, l, u, d = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), p, m = r.state.value[e];
	!a && !m && (r.state.value[e] = {});
	let h;
	function g(t) {
		let n;
		l = u = !1, typeof t == "function" ? (t(r.state.value[e]), n = {
			type: "patch function",
			storeId: e,
			events: p
		}) : (ir(r.state.value[e], t), n = {
			type: "patch object",
			payload: t,
			storeId: e,
			events: p
		});
		let i = h = Symbol();
		bt().then(() => {
			h === i && (l = !0);
		}), u = !0, er(d, n, r.state.value[e]);
	}
	let _ = a ? function() {
		let { state: e } = n, t = e ? e() : {};
		this.$patch((e) => {
			sr(e, t);
		});
	} : Rn, v = (t, n = "") => {
		if (nr in t) return t[rr] = n, t;
		let i = function() {
			En(r);
			let n = Array.from(arguments), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s;
			er(f, {
				args: n,
				name: i[rr],
				store: y,
				after: function(e) {
					a.add(e);
				},
				onError: function(e) {
					o.add(e);
				}
			});
			try {
				s = t.apply(this && this.$id === e ? this : y, n);
			} catch (e) {
				throw er(o, e), e;
			}
			return s instanceof Promise ? s.then((e) => (er(a, e), e)).catch((e) => (er(o, e), Promise.reject(e))) : (er(a, s), s);
		};
		return i[nr] = !0, i[rr] = n, i;
	}, ee = {
		_p: r,
		$id: e,
		$onAction: zn.bind(null, f),
		$patch: g,
		$reset: _,
		$subscribe(t, n = {}) {
			if (d.has(t)) return Rn;
			let i = zn(d, t, n.detached, () => a()), a = o.run(() => E(() => r.state.value[e], (r) => {
				(n.flush === "sync" ? u : l) && t({
					storeId: e,
					type: "direct",
					events: p
				}, r);
			}, sr({}, c, n)));
			return i;
		},
		$dispose: function() {
			o.stop(), d.clear(), f.clear(), r._s.delete(e);
		}
	}, y = ie(ee);
	r._s.set(e, y);
	let b = (r._a && r._a.runWithContext || tr)(() => r._e.run(() => (o = Ae()).run(() => t({ action: v }))));
	for (let t in b) {
		let n = b[t];
		Ne(n) && !cr(n) || De(n) ? a || (m && or(n) && (Ne(n) ? n.value = m[t] : (n instanceof Set || n instanceof Map ? n.clear() : Array.isArray(n) && (n.length = 0), ir(n, m[t]))), r.state.value[e][t] = n) : typeof n == "function" && (b[t] = v(n, t), s.actions[t] = n);
	}
	return sr(y, b), sr(ge(y), b), Object.defineProperty(y, "$state", {
		get: () => r.state.value[e],
		set: (e) => {
			g((t) => {
				sr(t, e);
			});
		}
	}), r._p.forEach((e) => {
		let t = o.run(() => e({
			store: y,
			app: r._a,
			pinia: r,
			options: s
		}));
		sr(y, t);
	}), m && a && n.hydrate && n.hydrate(y.$state, m), u = l = !0, y;
}
function ur(e, t, n) {
	let r, i = typeof t == "function";
	function a(n, a) {
		let o = ut();
		return (n ||= o ? mt(Dn, null) : null) && En(n), (n = Tn)._s.has(e) || (i ? lr(e, t, r, n) : function(e, t, n, r) {
			let { state: i, actions: a, getters: o } = t, s = n.state.value[e];
			return lr(e, function() {
				return s || (n.state.value[e] = i ? i() : {}), sr(dt(n.state.value[e]), a, Object.keys(o || {}).reduce((t, r) => (t[r] = T(x(() => {
					En(n);
					let t = n._s.get(e);
					return o[r].call(t, t);
				})), t), {}));
			}, t, n, r, !0);
		}(e, r, n)), n._s.get(e);
	}
	return r = i ? n : t, a.$id = e, a;
}
// node_modules/vue-router/dist/typeGuards-a487bc08.js
var dr = /#/g, fr = /&/g, pr = /\//g, mr = /=/g, hr = /\?/g, gr = /\+/g, _r = /'/g, vr = /%5B/g, yr = /%5D/g, br = /%5E/g, xr = /%60/g, Sr = /%7B/g, Cr = /%7C/g, wr = /%7D/g, Tr = /%20/g;
function Er(e) {
	return e == null ? "" : encodeURI("" + e).replace(Cr, "|").replace(vr, "[").replace(yr, "]");
}
function Dr(e) {
	return Er(e).replace(gr, "%2B").replace(Tr, "+").replace(dr, "%23").replace(fr, "%26").replace(_r, "%27").replace(xr, "`").replace(Sr, "{").replace(wr, "}").replace(br, "^");
}
function Or(e) {
	return Dr(e).replace(mr, "%3D");
}
function kr(e) {
	if (e == null) return null;
	try {
		return decodeURIComponent("" + e);
	} catch {}
	return "" + e;
}
var Ar = /\/$/;
function jr(e, t, n = "/") {
	let r, i = {}, a = "", o = "", s = t.indexOf("#"), c = t.indexOf("?");
	return (c = s >= 0 && c > s ? -1 : c) >= 0 && (r = t.slice(0, c), a = t.slice(c, s > 0 ? s : t.length), i = e(a.slice(1))), s >= 0 && (r ??= t.slice(0, s), o = t.slice(s, t.length)), r = function(e, t) {
		if (mn(e)) return e;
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
		hash: kr(o)
	};
}
function Mr(e, t) {
	return !t || !e.toLowerCase().startsWith(t.toLowerCase()) ? e : e.slice(t.length) || "/";
}
function Nr(e, t) {
	return (e.aliasOf || e) === (t.aliasOf || t);
}
function Pr(e, t) {
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (var n in e) if (!Fr(e[n], t[n])) return !1;
	return !0;
}
function Fr(e, t) {
	return xn(e) ? Ir(e, t) : xn(t) ? Ir(t, e) : (e && e.valueOf()) === (t && t.valueOf());
}
function Ir(e, t) {
	return xn(t) ? e.length === t.length && e.every((e, n) => e === t[n]) : e.length === 1 && e[0] === t;
}
var Lr = {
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
function Rr(e) {
	let t = {};
	for (let n in Lr) Object.defineProperty(t, n, {
		get: () => e.value[n],
		enumerable: !0
	});
	return Fe(t);
}
function zr(e) {
	return typeof e == "string" || typeof e == "symbol";
}
// node_modules/vue-router/dist/RouterView-9b4182bc.js
var ei = typeof document < "u";
function ti(e) {
	let t = mt(d), n = mt(m), r = x(() => {
		let n = W(e.to);
		return t.resolve(n);
	}), i = x(() => {
		let { matched: e } = r.value, { length: t } = e, i = e[t - 1], a = n.matched;
		if (!i || !a.length) return -1;
		let o = a.findIndex(Nr.bind(null, i));
		if (o > -1) return o;
		let s = ai(e[t - 2]);
		return t > 1 && ai(i) === s && a[a.length - 1].path !== s ? a.findIndex(Nr.bind(null, e[t - 2])) : o;
	}), a = x(() => i.value > -1 && function(e, t) {
		for (let n in t) {
			let r = t[n], i = e[n];
			if (xn(r)) {
				if (!xn(i) || i.length !== r.length || r.some((e, t) => e.valueOf() !== i[t].valueOf())) return !1;
			} else if (r !== i) return !1;
		}
		return !0;
	}(n.params, r.value.params)), o = x(() => i.value > -1 && i.value === n.matched.length - 1 && Pr(n.params, r.value.params));
	return {
		route: r,
		href: x(() => r.value.href),
		isActive: a,
		isExactActive: o,
		navigate: function(n = {}) {
			if (ii(n)) {
				n.preventDefault?.();
				let r = t[W(e.replace) ? "replace" : "push"](W(e.to)).catch(Te);
				return e.viewTransition && typeof document < "u" && "startViewTransition" in document && document.startViewTransition(() => r), r;
			}
			return Promise.resolve();
		}
	};
}
var ni = /* @__PURE__ */ G({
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
	useLink: ti,
	setup(e, { slots: t }) {
		let n = ie(ti(e)), { options: r } = mt(d), i = x(() => ({
			[oi(e.activeClass, r.linkActiveClass, "router-link-active")]: n.isActive,
			[oi(e.exactActiveClass, r.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
		}));
		return () => {
			var r;
			let a = t.default && ((r = t.default(n)).length === 1 ? r[0] : r);
			return e.custom ? a : dn("a", {
				"aria-current": n.isExactActive ? e.ariaCurrentValue : null,
				href: n.href,
				onClick: n.navigate,
				class: i.value
			}, a);
		};
	}
}), ri = /\b_blank\b/i;
function ii(e, t = e.currentTarget) {
	return !(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || e.defaultPrevented || e.button || ri.test(t?.getAttribute?.("target") || ""));
}
function ai(e) {
	return e ? e.aliasOf ? e.aliasOf.path : e.path : "";
}
var oi = (e, t, n) => e ?? t ?? n;
function si(e, t, n) {
	(t.enterCallbacks && t.enterCallbacks[n] || []).forEach((t) => t(e));
}
function ci(e, t) {
	if (!e) return null;
	let n = e(t);
	return n.length === 1 ? n[0] : n;
}
var li = /*#__PURE__*/ G({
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
		let [r, i, a, o, l] = function(e, t) {
			let n = mt(pe), r = x(() => e.route || n.value), i = mt(oe, 0), a = x(() => {
				let e = W(i), { matched: t } = r.value, n;
				for (; (n = t[e]) && !n.components;) e++;
				return e;
			}), o = x(() => r.value.matched[a.value]);
			s(oe, x(() => a.value + 1)), s(c, o), s(pe, r), s(m, Rr(r));
			let l = /* @__PURE__ */ new Set();
			s(kt, l);
			let u = ze(), d = Lr;
			return E(() => [
				u.value,
				o.value,
				e.name
			], ([e, n, r], [i, a, o]) => {
				n && a && a !== n && e && e === i && (n.leaveGuards.size || (n.leaveGuards = a.leaveGuards), n.updateGuards.size || (n.updateGuards = a.updateGuards)), t && e && n && (!a || !Nr(n, a) || !i) && t(e, n, r);
			}, { flush: "post" }), [
				r,
				o,
				u,
				(e) => {
					if (d !== e && r.value === e) {
						let t = d;
						d = e;
						for (let n of l) n(e, t);
					}
				}
			];
		}(e, si), { app: u } = st().appContext;
		return () => {
			let s = r.value, c = e.name, l = i.value, d = l && l.components[c];
			if (!d) return ci(n.default, {
				Component: d,
				route: s
			});
			let f = (e) => {
				l.instances && (l.instances[c] = a.value), bt(() => {
					for (; !e.el && e.component;) e = e.component.subTree;
					e.el?.getRootNode() === u._container.getRootNode() && o(s);
				});
			}, p = l.props[c], m = p ? p === !0 ? s.params : typeof p == "function" ? p(s) : p : null, h = dn(d, vt({}, m, t, {
				onVnodeUnmounted: (e) => {
					e.component.isUnmounted && l.instances && (l.instances[c] = null);
				},
				onVnodeMounted: f,
				onVnodeUpdated: f,
				ref: a
			}));
			return ci(n.default, {
				Component: h,
				route: s
			}) || h;
		};
	}
}), ui = /^[^#]+#/;
function di(e, t) {
	return e.replace(ui, "#") + t;
}
var fi = "vue-router:scroll", pi = /*#__PURE__*/ function() {
	try {
		return vt({}, JSON.parse(sessionStorage[fi]));
	} catch {
		return {};
	}
}();
function mi() {
	try {
		sessionStorage[fi] = JSON.stringify(pi);
	} catch {}
}
function hi(e, t) {
	let n = history.state?.position ?? window.navigation?.currentEntry?.index;
	return (n == null ? -1 : n - t) + e;
}
function gi(e, t = 0) {
	history.scrollRestoration === "manual" && (pi[hi(e, t)] = {
		left: window.scrollX,
		top: window.scrollY
	}, mi());
}
function _i(e, t = !1) {
	for (let n in pi) {
		let r = parseInt(n, 10);
		(r === e || !t && r > e) && delete pi[n];
	}
	mi();
}
function vi(e, t) {
	let { pathname: n, search: r, hash: i } = t, a = e.indexOf("#");
	if (a > -1) {
		let t = i.includes(e.slice(a)) ? e.slice(a).length : 1, n = i.slice(t);
		return n[0] !== "/" && (n = "/" + n), Mr(n, "");
	}
	return Mr(n, e) + r + i;
}
function yi(e, t, n, r = !1) {
	return {
		back: e,
		current: t,
		forward: n,
		replaced: r,
		position: window.history.length
	};
}
var bi = {
	type: 0,
	value: ""
}, xi = /[a-zA-Z0-9_]/;
function Si(e) {
	let t = {};
	if (e === "" || e === "?") return t;
	let n = (e[0] === "?" ? e.slice(1) : e).split("&");
	for (let e = 0; e < n.length; ++e) {
		let r = n[e].replace(gr, " "), i = r.indexOf("="), a = kr(i < 0 ? r : r.slice(0, i)), o = i < 0 ? null : kr(r.slice(i + 1));
		if (a in t) {
			let e = t[a];
			xn(e) || (e = t[a] = [e]), e.push(o);
		} else t[a] = o;
	}
	return t;
}
function Ci(e) {
	let t = "";
	for (let n in e) {
		let r = e[n];
		n = Or(n), r == null ? r !== void 0 && (t += (t.length ? "&" : "") + n) : (xn(r) ? r.map((e) => e && Dr(e)) : [r && Dr(r)]).forEach((e) => {
			e !== void 0 && (t += (t.length ? "&" : "") + n, e != null && (t += "=" + e));
		});
	}
	return t;
}
function wi() {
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
function Ti(e, t, n) {
	if (mt(Ot, null)) return;
	let r = e.value;
	if (!r) return;
	let i = r, a = () => {
		i[t].delete(n);
	};
	vn(a), bn(a), _t(() => {
		let r = e.value;
		r && (i = r), i[t].add(n);
	}), i[t].add(n);
}
function Ei(e, t, n, r, i, a = (e) => e()) {
	let o = r && (r.enterCallbacks[i] = r.enterCallbacks[i] || []);
	return () => new Promise((s, c) => {
		let l = (e) => {
			e === !1 ? c(tt(4, {
				from: n,
				to: t
			})) : e instanceof Error ? c(e) : typeof e == "string" || e && typeof e == "object" ? c(tt(2, {
				from: t,
				to: e
			})) : (o && r.enterCallbacks[i] === o && typeof e == "function" && o.push(e), s());
		}, u = a(() => e.call(r ? r.instances[i] : void 0, t, n, l)), d = Promise.resolve(u);
		e.length < 3 && (d = d.then(l)), d.catch((e) => c(e));
	});
}
function Di(e, t) {
	return e.__vapor ? void 0 : (e.__vccOpts || e)[t];
}
function Oi(e, t, n, r, i = (e) => e()) {
	let a = [];
	for (let o of e) for (let e in o.components) {
		let s = o.components[e];
		if (t === "beforeRouteEnter" || o.instances[e]) {
			if (Se(s)) {
				let c = Di(s, t);
				c && a.push(Ei(c, n, r, o, e, i));
			} else {
				let c = s();
				a.push(() => c.then((a) => {
					if (!a) throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);
					let s = ot(a) ? a.default : a;
					o.mods[e] = a, o.components[e] = s;
					let c = Di(s, t);
					return c && Ei(c, n, r, o, e, i)();
				}));
			}
		}
	}
	return a;
}
// node_modules/vue-router/dist/useApi-d90e6499.js
function ki() {
	return mt(d);
}
function Ai(e) {
	return mt(m);
}
var ji = "[^/]+?", Mi = {
	sensitive: !1,
	strict: !1,
	start: !0,
	end: !0
}, Ni = /[.+*?^${}()[\]/\\|]/g;
function Pi(e, t) {
	let n = 0;
	for (; n < e.length && n < t.length;) {
		let r = t[n] - e[n];
		if (r) return r;
		n++;
	}
	return e.length < t.length ? e.length === 1 && e[0] === 80 ? -1 : 1 : e.length > t.length ? t.length === 1 && t[0] === 80 ? 1 : -1 : 0;
}
function Fi(e, t) {
	let n = 0, r = e.score, i = t.score;
	for (; n < r.length && n < i.length;) {
		let e = Pi(r[n], i[n]);
		if (e) return e;
		n++;
	}
	if (Math.abs(i.length - r.length) === 1) {
		if (Ii(r)) return 1;
		if (Ii(i)) return -1;
	}
	return i.length - r.length;
}
function Ii(e) {
	let t = e[e.length - 1];
	return e.length > 0 && t[t.length - 1] < 0;
}
var Li = {
	strict: !1,
	end: !0,
	sensitive: !1
};
function Ri(e, t, n) {
	let r = function(e, t) {
		let n = vt({}, Mi, t), r = [], i = n.start ? "^" : "", a = [], o = e.some((e) => e.some((e) => e.type === 1 && /\\[1-9k]/.test(e.regexp || "")));
		for (let t of e) {
			let e = t.length ? [] : [90];
			n.strict && !t.length && (i += "/");
			for (let r = 0; r < t.length; r++) {
				let s = t[r], c = 40 + (n.sensitive ? .25 : 0);
				if (s.type === 0) r || (i += "/"), i += s.value.replace(Ni, "\\$&"), c += 40;
				else if (s.type === 1) {
					let { value: e, repeatable: n, optional: l, regexp: u } = s;
					a.push({
						name: e,
						repeatable: n,
						optional: l
					});
					let d = u || ji;
					if (d !== ji) {
						c += 10;
						try {
							RegExp(`(${d})`);
						} catch (t) {
							throw Error(`Invalid custom RegExp for param "${e}" (${d}): ` + t.message);
						}
					}
					let f = n && d !== ".+" && d !== ".*" ? `((?:${d})(?:/(?:${d}))*)` : `(${d})`, p = t[r + 1], m = t[r + 2];
					o || u || n || !m || m.type !== 1 || m.regexp || p.type !== 0 || (f = `([^/](?:(?!${p.value.replace(Ni, "\\$&")})[^/])*)`), r || (f = l && t.length < 2 ? `(?:/${f})` : "/" + f), l && (f += "?"), i += f, c += 20, l && (c += -8), n && (c += -20), d === ".*" && (c += -50);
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
						if (xn(c) && !o) throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);
						let l = xn(c) ? c.join("/") : c;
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
		if (e === "/") return [[bi]];
		if (!mn(e)) throw Error(`Invalid path "${e}"`);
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
				c === "(" ? n = 2 : xi.test(c) ? f() : (d(), n = 0, c !== "*" && c !== "?" && c !== "+" && s--);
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
	}(e.path), n), i = vt(r, {
		record: e,
		parent: t,
		children: [],
		alias: []
	});
	return t && !i.record.aliasOf == !t.record.aliasOf && t.children.push(i), i;
}
function zi(e, t) {
	let n = {};
	for (let r of t) r in e && (n[r] = e[r]);
	return n;
}
function ea(e) {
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
function ta(e) {
	for (; e;) {
		if (e.record.aliasOf) return !0;
		e = e.parent;
	}
	return !1;
}
function na(e, t, n) {
	for (let r in t) if (t[r] == null) {
		let i = e.keys.find((e) => e.name === r);
		i && !i.optional && r in n ? t[r] = n[r] : delete t[r];
	}
}
function ra({ record: e }) {
	return !!(e.name || e.components && Object.keys(e.components).length || e.redirect);
}
// node_modules/@nextcloud/vue/dist/chunks/constants2.mjs
var ia = /* @__PURE__ */ Symbol.for("NcContent:setHasAppNavigation"), aa = /* @__PURE__ */ Symbol.for("NcContent:selector");
// node_modules/@nextcloud/vue/dist/chunks/NcContent.mjs
Re(zt);
var oa = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM140 44C132.268 44 126 50.268 126 58V292C126 299.732 132.268 306 140 306H372C379.732 306 386 299.732 386 292V58C386 50.268 379.732 44 372 44H140Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", sa = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM112 44C119.732 44 126 50.268 126 58V292C126 299.732 119.732 306 112 306H20C12.268 306 6 299.732 6 292V58C6 50.268 12.268 44 20 44H112Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", ca = { class: "vue-skip-actions__container" }, la = { class: "vue-skip-actions__headline" }, ua = { class: "vue-skip-actions__buttons" }, da = /* @__PURE__ */ I(/* @__PURE__ */ G({
	__name: "NcContent",
	props: { appName: {} },
	setup(e) {
		let t = e;
		s(ia, function(e) {
			r.value = e, a.value ||= "navigation";
		}), s(aa, "#content-vue"), s("appName", x(() => t.appName));
		let n = ct(), r = M(!1), a = M(), o = x(() => a.value === "navigation" ? sa : oa);
		P(() => {
			let e = document.getElementById("skip-actions");
			e && (e.innerHTML = "", e.classList.add("vue-skip-actions"));
		});
		function c() {
			Et("toggle-navigation", { open: !0 }), bt(() => {
				window.location.hash = "app-navigation-vue", document.getElementById("app-navigation-vue").focus();
			});
		}
		return (t, s) => (k(), U("div", {
			id: "content-vue",
			class: R(["content", [`app-${e.appName.toLowerCase()}`, { "content--legacy": W(nn) }]])
		}, [(k(), q(_e, { to: "#skip-actions" }, [L("div", ca, [
			L("div", la, K(W(O)("Keyboard navigation help")), 1),
			L("div", ua, [i(V(J, {
				href: "#app-navigation-vue",
				variant: "tertiary",
				onClick: j(c, ["prevent"]),
				onFocusin: s[0] ||= (e) => a.value = "navigation",
				onMouseover: s[1] ||= (e) => a.value = "navigation"
			}, {
				default: X(() => [F(K(W(O)("Skip to app navigation")), 1)]),
				_: 1
			}, 512), [[C, r.value]]), V(J, {
				href: "#app-content-vue",
				variant: "tertiary",
				onFocusin: s[2] ||= (e) => a.value = "content",
				onMouseover: s[3] ||= (e) => a.value = "content"
			}, {
				default: X(() => [F(K(W(O)("Skip to main content")), 1)]),
				_: 1
			})]),
			i(V(jt, {
				class: "vue-skip-actions__image",
				svg: o.value,
				size: "auto"
			}, null, 8, ["svg"]), [[C, !W(n)]])
		])])), we(t.$slots, "default", {}, void 0, !0)], 2));
	}
}), [["__scopeId", "data-v-8ad15cd8"]]), 
// node_modules/@nextcloud/vue/dist/chunks/NcAppNavigationList.mjs
fa = { name: "NcAppNavigationList" }, pa = { class: "app-navigation-list" }, ma = /* @__PURE__ */ I(fa, [["render", function(e, t, n, r, i, a) {
	return k(), U("ul", pa, [we(e.$slots, "default", {}, void 0, !0)]);
}], ["__scopeId", "data-v-d72957ed"]]);
// node_modules/@nextcloud/vue/dist/chunks/NcAppNavigation.mjs
Re(un);
var ha = { class: "app-navigation-toggle-wrapper" }, ga = /* @__PURE__ */ I(/* @__PURE__ */ G({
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
		let t = le(e, "open"), n = x(() => t.value ? O("Close navigation") : O("Open navigation"));
		return (e, r) => (k(), U("div", ha, [V(W(J), {
			class: "app-navigation-toggle",
			"aria-controls": "app-navigation-vue",
			"aria-expanded": t.value ? "true" : "false",
			"aria-label": n.value,
			title: n.value,
			variant: "tertiary",
			onClick: r[0] ||= (e) => t.value = !t.value
		}, {
			icon: X(() => [V(jt, {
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
}), [["__scopeId", "data-v-e8177cc7"]]), _a = [
	"aria-hidden",
	"aria-label",
	"aria-labelledby",
	"inert"
], va = { class: "app-navigation__search" }, ya = /* @__PURE__ */ I(/* @__PURE__ */ G({
	__name: "NcAppNavigation",
	props: {
		ariaLabel: {},
		ariaLabelledby: {}
	},
	setup(e) {
		let t = e, n, r = mt(ia, () => ne("NcAppNavigation is not mounted inside NcContent, this is probably an error."), !1), i = g("appNavigationContainer"), a = ct(), o = M(!a.value), s = x(() => a.value && o.value);
		ye(() => {
			!t.ariaLabel && !t.ariaLabelledby && ne("NcAppNavigation requires either `ariaLabel` or `ariaLabelledby` to be set for accessibility.");
		}), E(a, (e) => {
			o.value = !e, Et("navigation-toggled", { open: o.value });
		}), E(s, () => {
			u();
		}), at(() => {
			r(!0), se("toggle-navigation", l), Et("navigation-toggled", { open: o.value }), n = Pe(i.value, {
				allowOutsideClick: !0,
				clickOutsideDeactivates: () => (a.value && (n.deactivate({ returnFocus: !1 }), c(!1)), !1),
				fallbackFocus: i.value,
				trapStack: ve(),
				escapeDeactivates: !1
			}), u();
		}), vn(() => {
			r(!1), ue("toggle-navigation", l), n.deactivate();
		});
		function c(e) {
			if (o.value === e) {
				Et("navigation-toggled", { open: o.value });
				return;
			}
			o.value = e === void 0 ? !o.value : e;
			let t = getComputedStyle(document.body), n = parseInt(t.getPropertyValue("--animation-slow")) || 200;
			setTimeout(() => {
				Et("navigation-toggled", { open: o.value });
			}, 1.5 * n);
		}
		function l({ open: e }) {
			return c(e);
		}
		function u() {
			s.value ? n.activate() : n.deactivate();
		}
		function d() {
			a.value && c(!1);
		}
		return (t, n) => (k(), U("div", {
			ref: "appNavigationContainer",
			class: R(["app-navigation", {
				"app-navigation--closed": !o.value,
				"app-navigation--legacy": W(nn)
			}])
		}, [L("nav", {
			id: "app-navigation-vue",
			"aria-hidden": o.value ? "false" : "true",
			"aria-label": e.ariaLabel || void 0,
			"aria-labelledby": e.ariaLabelledby || void 0,
			class: "app-navigation__content",
			inert: !o.value || void 0,
			onKeydown: Le(d, ["esc"])
		}, [
			L("div", va, [we(t.$slots, "search", {}, void 0, !0)]),
			L("div", { class: R(["app-navigation__body", { "app-navigation__body--no-list": !t.$slots.list }]) }, [we(t.$slots, "default", {}, void 0, !0)], 2),
			t.$slots.list ? (k(), q(ma, {
				key: 0,
				class: "app-navigation__list"
			}, {
				default: X(() => [we(t.$slots, "list", {}, void 0, !0)]),
				_: 3
			})) : B("", !0),
			we(t.$slots, "footer", {}, void 0, !0)
		], 40, _a), V(ga, {
			open: o.value,
			"onUpdate:open": c
		}, null, 8, ["open"])], 2));
	}
}), [["__scopeId", "data-v-afbf8e82"]]), 
// node_modules/@nextcloud/vue/dist/chunks/ChevronUp.mjs
ba = {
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
}, xa = ["aria-hidden", "aria-label"], Sa = [
	"fill",
	"width",
	"height"
], Ca = { key: 0 }, wa = /* @__PURE__ */ I(ba, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chevron-up-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", Ca, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, Sa))], 16, xa);
}]]), 
// node_modules/@nextcloud/vue/dist/chunks/ArrowRight.mjs
Ta = {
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
}, Ea = ["aria-hidden", "aria-label"], Da = [
	"fill",
	"width",
	"height"
], Oa = { key: 0 }, ka = /* @__PURE__ */ I(Ta, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", Oa, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z" }, null, -1)], 8, Da))], 16, Ea);
}]]);
// node_modules/@nextcloud/vue/dist/chunks/NcInputConfirmCancel.mjs
Re(ft);
var Aa = {
	name: "NcInputConfirmCancel",
	components: {
		IconArrowRight: ka,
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
		return { isLegacy34: nn };
	},
	data() {
		return {
			labelConfirm: O("Confirm changes"),
			labelCancel: O("Cancel changes")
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
}, ja = ["placeholder"], Ma = /* @__PURE__ */ I(Aa, [["render", function(e, t, n, r, a, o) {
	let s = p("IconArrowRight"), c = p("NcButton"), l = p("IconClose");
	return k(), U("div", { class: R(["app-navigation-input-confirm", { "app-navigation-input-confirm--legacy": r.isLegacy34 }]) }, [L("form", {
		onSubmit: t[1] ||= j((...e) => o.confirm && o.confirm(...e), ["prevent"]),
		onKeydown: t[2] ||= Le(j((...e) => o.cancel && o.cancel(...e), [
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
		}, null, 8, ja), [[H, o.valueModel]]),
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
}], ["__scopeId", "data-v-6926a0b8"]]), 
// node_modules/@nextcloud/vue/dist/chunks/NcVNodes.vue_vue_type_script_setup_true_lang.mjs
Na = /* @__PURE__ */ G({
	__name: "NcVNodes",
	props: { vnodes: {} },
	setup(e) {
		let t = e, n = D();
		function r() {
			let e = t.vnodes || n.default?.({});
			return Array.isArray(e) && e.length === 1 ? e[0] : e;
		}
		return (e, t) => (k(), q(fe(r)));
	}
}), 
// node_modules/@nextcloud/vue/dist/chunks/NcAppNavigationItem.mjs
Pa = {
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
}, Fa = ["aria-hidden", "aria-label"], Ia = [
	"fill",
	"width",
	"height"
], La = { key: 0 }, Ra = /* @__PURE__ */ I(Pa, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon pencil-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", La, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z" }, null, -1)], 8, Ia))], 16, Fa);
}]]), za = {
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
}, eo = ["aria-hidden", "aria-label"], to = [
	"fill",
	"width",
	"height"
], no = { key: 0 }, ro = /* @__PURE__ */ I(za, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon undo-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", no, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z" }, null, -1)], 8, to))], 16, eo);
}]]);
Re(It);
var io = /* @__PURE__ */ I({
	name: "NcAppNavigationIconCollapsible",
	components: {
		NcButton: J,
		ChevronDown: n,
		ChevronUp: wa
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
		return { isLegacy34: nn };
	},
	computed: { labelButton() {
		return this.open ? O("Collapse menu") : O("Open menu");
	} },
	methods: { onClick(e) {
		this.$emit("click", e);
	} }
}, [["render", function(e, t, n, r, i, a) {
	let o = p("ChevronUp"), s = p("ChevronDown"), c = p("NcButton");
	return k(), q(c, {
		class: R(["icon-collapse", {
			"icon-collapse--active": n.active,
			"icon-collapse--open": n.open
		}]),
		"aria-label": a.labelButton,
		variant: n.active && r.isLegacy34 ? "tertiary-on-primary" : "tertiary",
		onClick: a.onClick
	}, {
		icon: X(() => [n.open ? (k(), q(o, {
			key: 0,
			size: 20
		})) : (k(), q(s, {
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
Re(sn, cn);
var ao = {
	name: "NcAppNavigationItem",
	components: {
		NcActions: f,
		NcActionButton: me,
		NcAppNavigationIconCollapsible: io,
		NcInputConfirmCancel: Ma,
		NcLoadingIcon: Ce,
		NcVNodes: Na,
		Pencil: Ra,
		Undo: ro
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
			isMobile: ct(),
			isLegacy34: nn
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
			return this.editLabel ? this.editLabel : O("Edit item");
		},
		undoButtonAriaLabel() {
			return O("Undo changes");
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
			this.$emit("click", e), this.to === null && this.href === null && this.allowCollapse && this.$slots.default && (this.toggleCollapse(), e.preventDefault()), e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || n && (t?.(e), e.preventDefault(), this.isMobile && Et("toggle-navigation", { open: !1 }));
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
}, oo = ["id"], so = [
	"aria-current",
	"aria-description",
	"aria-expanded",
	"href",
	"target",
	"title",
	"onClick"
], co = {
	key: 0,
	class: "editingContainer"
}, lo = {
	key: 1,
	class: "app-navigation-entry__deleted"
}, uo = { class: "app-navigation-entry__deleted-description" }, fo = {
	key: 0,
	class: "app-navigation-entry__counter-wrapper"
}, po = {
	key: 0,
	class: "app-navigation-entry__children"
}, mo = /* @__PURE__ */ I(ao, [["render", function(e, t, n, r, i, a) {
	let o = p("NcLoadingIcon"), s = p("NcInputConfirmCancel"), c = p("Pencil"), l = p("NcActionButton"), u = p("Undo"), d = p("NcActions"), f = p("NcAppNavigationIconCollapsible");
	return k(), U("li", {
		id: n.id,
		class: R([{
			"app-navigation-entry--opened": i.opened,
			"app-navigation-entry--pinned": n.pinned,
			"app-navigation-entry--collapsible": n.allowCollapse && !!e.$slots.default
		}, "app-navigation-entry-wrapper"])
	}, [(k(), q(fe(a.isRouterLink ? "router-link" : "NcVNodes"), rt(At({ ...a.isRouterLink && {
		custom: !0,
		to: n.to
	} })), {
		default: X(({ href: p, navigate: m, isActive: h }) => [L("div", { class: R(["app-navigation-entry", {
			"app-navigation-entry--editing": i.editingActive,
			"app-navigation-entry--deleted": n.undo,
			"app-navigation-entry--legacy": r.isLegacy34,
			active: n.to && h || n.active
		}]) }, [
			n.undo ? B("", !0) : (k(), U("a", {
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
				onKeydown: t[3] ||= Le(j((...e) => a.handleTab && a.handleTab(...e), ["exact"]), ["tab"])
			}, [
				L("div", { class: R(["app-navigation-entry-icon", { [n.icon]: n.icon }]) }, [n.loading ? (k(), q(o, { key: 0 })) : we(e.$slots, "icon", { active: n.active || n.to && h }, void 0, !0, 1)], 2),
				L("span", { class: R(["app-navigation-entry__name", { "hidden-visually": i.editingActive }]) }, K(n.name), 3),
				i.editingActive ? (k(), U("div", co, [V(s, {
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
			], 40, so)),
			n.undo ? (k(), U("div", lo, [L("div", uo, K(n.name), 1)])) : B("", !0),
			(e.$slots.actions || e.$slots.counter || n.editable || n.undo) && !i.editingActive ? (k(), U("div", {
				key: 2,
				class: R(["app-navigation-entry__utils", { "app-navigation-entry__utils--display-actions": n.forceDisplayActions || i.menuOpenLocalValue || n.menuOpen }])
			}, [e.$slots.counter ? (k(), U("div", fo, [we(e.$slots, "counter", {}, void 0, !0)])) : B("", !0), e.$slots.actions || n.editable && !i.editingActive || n.undo ? (k(), q(d, {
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
				icon: X(() => [we(e.$slots, "menu-icon", {}, void 0, !0)]),
				default: X(() => [
					n.editable && !i.editingActive ? (k(), q(l, {
						key: 0,
						"aria-label": a.editButtonAriaLabel,
						onClick: a.handleEdit
					}, {
						icon: X(() => [V(c, { size: 20 })]),
						default: X(() => [F(" " + K(n.editLabel), 1)]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : B("", !0),
					n.undo ? (k(), q(l, {
						key: 1,
						"aria-label": a.undoButtonAriaLabel,
						onClick: a.handleUndo
					}, {
						icon: X(() => [V(u, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : B("", !0),
					we(e.$slots, "actions", {}, void 0, !0)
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
			n.allowCollapse && e.$slots.default ? (k(), q(f, {
				key: 3,
				active: n.to && h || n.active,
				open: i.opened,
				onClick: j(a.toggleCollapse, ["prevent", "stop"])
			}, null, 8, [
				"active",
				"open",
				"onClick"
			])) : B("", !0),
			we(e.$slots, "extra", {}, void 0, !0)
		], 2)]),
		_: 3
	}, 16)), a.canHaveChildren && e.$slots.default ? (k(), U("ul", po, [we(e.$slots, "default", {}, void 0, !0)])) : B("", !0)], 10, oo);
}], ["__scopeId", "data-v-b0315290"]]), 
// node_modules/splitpanes/dist/splitpanes.esm.js
ho = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
		let n = t, r = e, i = Tt(), a = D(), o = M([]), c = x(() => o.value.reduce((e, t) => (e[~~t.id] = t) && e, {})), l = x(() => o.value.length), u = M(null), d = M(!1), f = M({
			mouseDown: !1,
			dragging: !1,
			activeSplitter: null,
			cursorOffset: 0
		}), p = M({
			splitter: null,
			timeoutId: null
		}), m = x(() => ({
			[`splitpanes splitpanes--${r.horizontal ? "horizontal" : "vertical"}`]: !0,
			"splitpanes--dragging": f.value.dragging,
			"splitpanes--ready": d.value
		})), h = () => {
			document.addEventListener("mousemove", v, { passive: !1 }), document.addEventListener("mouseup", ee), "ontouchstart" in window && (document.addEventListener("touchmove", v, { passive: !1 }), document.addEventListener("touchend", ee));
		}, g = () => {
			document.removeEventListener("mousemove", v, { passive: !1 }), document.removeEventListener("mouseup", ee), "ontouchstart" in window && (document.removeEventListener("touchmove", v, { passive: !1 }), document.removeEventListener("touchend", ee));
		}, _ = (e, t) => {
			let n = e.target.closest(".splitpanes__splitter");
			if (n) {
				let { left: t, top: i } = n.getBoundingClientRect(), { clientX: a, clientY: o } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
				f.value.cursorOffset = r.horizontal ? o - i : a - t;
			}
			h(), f.value.mouseDown = !0, f.value.activeSplitter = t, document.documentElement.style.cursor = r.horizontal ? "row-resize" : "col-resize";
		}, v = (e) => {
			f.value.mouseDown && (e.preventDefault(), f.value.dragging || (window.getSelection()?.removeAllRanges(), f.value.dragging = !0), requestAnimationFrame(() => {
				ie(S(e)), xe("resize", { event: e }, !0);
			}));
		}, ee = (e) => {
			f.value.dragging && (window.getSelection()?.removeAllRanges(), xe("resized", { event: e }, !0)), f.value.mouseDown = !1, f.value.activeSplitter = null, setTimeout(() => {
				f.value.dragging = !1, g(), document.documentElement.style.cursor = "";
			}, 100);
		}, y = (e, t) => {
			"ontouchstart" in window && (e.preventDefault(), p.value.splitter === t ? (clearTimeout(p.value.timeoutId), p.value.timeoutId = null, b(e, t), p.value.splitter = null) : (p.value.splitter = t, p.value.timeoutId = setTimeout(() => p.value.splitter = null, 500))), f.value.dragging || xe("splitter-click", {
				event: e,
				index: t
			}, !0);
		}, b = (e, t) => {
			if (xe("splitter-dblclick", {
				event: e,
				index: t
			}, !0), r.maximizePanes) {
				let n = 0;
				o.value = o.value.map((e, r) => (e.size = r === t ? e.max : e.min, r !== t && (n += e.min), e)), o.value[t].size -= n, xe("pane-maximize", {
					event: e,
					index: t,
					pane: o.value[t]
				}), xe("resized", {
					event: e,
					index: t
				}, !0);
			}
		}, te = (e, t) => {
			if (!r.keyboardStep) return;
			let n = r.horizontal ? e.key === "ArrowDown" : e.key === "ArrowRight", i = r.horizontal ? e.key === "ArrowUp" : e.key === "ArrowLeft";
			if (!n && !i) return;
			e.preventDefault(), f.value.activeSplitter = t;
			let a = (n ? 1 : -1) * (r.rtl && !r.horizontal ? -1 : 1), s = T(t) + o.value[t].size;
			C(Math.min(Math.max(s + a * r.keyboardStep, 0), 100)), xe("resize", { event: e }, !0), xe("resized", { event: e }, !0), f.value.activeSplitter = null;
		}, ne = (e, t) => {
			let n = c.value[t];
			n && xe("pane-click", {
				event: e,
				index: n.index,
				pane: n
			});
		}, S = (e) => {
			let t = u.value.getBoundingClientRect(), { clientX: n, clientY: i } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
			return {
				x: n - (r.horizontal ? 0 : f.value.cursorOffset) - t.left,
				y: i - (r.horizontal ? f.value.cursorOffset : 0) - t.top
			};
		}, re = (e) => {
			e = e[r.horizontal ? "y" : "x"];
			let t = u.value[r.horizontal ? "clientHeight" : "clientWidth"];
			return r.rtl && !r.horizontal && (e = t - e), e * 100 / t;
		}, ie = (e) => {
			C(re(e));
		}, C = (e) => {
			let t = f.value.activeSplitter;
			if (t === null || t >= o.value.length - 1) return;
			let n = {
				prevPanesSize: T(t),
				nextPanesSize: ae(t),
				prevReachedMinPanes: 0,
				nextReachedMinPanes: 0
			}, i = 0 + (r.pushOtherPanes ? 0 : n.prevPanesSize), a = 100 - (r.pushOtherPanes ? 0 : n.nextPanesSize);
			e = Math.max(Math.min(e, a), i);
			let s = [t, t + 1], c = o.value[s[0]] || null, l = o.value[s[1]] || null, u = c !== null && c.max < 100 && e >= c.max + n.prevPanesSize, d = l !== null && l.max < 100 && e <= 100 - (l.max + ae(t + 1));
			if (u || d) u ? (c.size = c.max, l.size = Math.min(Math.max(100 - c.max - n.prevPanesSize - n.nextPanesSize, l.min), l.max)) : (c.size = Math.min(Math.max(100 - l.max - n.prevPanesSize - ae(t + 1), c.min), c.max), l.size = l.max);
			else {
				if (r.pushOtherPanes) {
					let t = w(n, e);
					if (!t) return;
					({sums: n, panesToResize: s} = t), c = o.value[s[0]] || null, l = o.value[s[1]] || null;
				}
				c !== null && (c.size = Math.min(Math.max(e - n.prevPanesSize - n.prevReachedMinPanes, c.min), c.max)), l !== null && (l.size = Math.min(Math.max(100 - e - n.nextPanesSize - n.nextReachedMinPanes, l.min), l.max));
			}
		}, w = (e, t) => {
			let n = f.value.activeSplitter, r = [n, n + 1];
			if (t < e.prevPanesSize + o.value[r[0]].min) {
				if (r[0] = oe(n).index, e.prevReachedMinPanes = 0, r[0] < n && o.value.forEach((t, i) => {
					i > r[0] && i <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), r[0] === void 0) return e.prevReachedMinPanes = 0, o.value[0].size = o.value[0].min, o.value.forEach((t, r) => {
					r > 0 && r <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), o.value[r[1]].size = 100 - e.prevReachedMinPanes - o.value[0].min - e.prevPanesSize - e.nextPanesSize, null;
				e.prevPanesSize = T(r[0]);
			}
			return t > 100 - e.nextPanesSize - o.value[r[1]].min && (r[1] = se(n).index, e.nextReachedMinPanes = 0, r[1] > n + 1 && o.value.forEach((t, i) => {
				i > n && i < r[1] && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), e.nextPanesSize = r[1] === void 0 ? 0 : ae(r[1] - 1), r[1] === void 0) ? (e.nextReachedMinPanes = 0, o.value.forEach((t, r) => {
				r >= n + 1 && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), r[0] !== void 0 && (o.value[r[0]].size = 100 - e.prevPanesSize - ae(r[0] - 1)), null) : {
				sums: e,
				panesToResize: r
			};
		}, T = (e) => o.value.reduce((t, n, r) => t + (r < e ? n.size : 0), 0), ae = (e) => o.value.reduce((t, n, r) => t + (r > e + 1 ? n.size : 0), 0), oe = (e) => [...o.value].reverse().find((t) => t.index < e && t.size > t.min) || {}, se = (e) => o.value.find((t) => t.index > e + 1 && t.size > t.min) || {}, ce = () => {
			let e = Array.from(u.value?.children || []);
			for (let t of e) {
				let e = t.classList.contains("splitpanes__pane"), n = t.classList.contains("splitpanes__splitter");
				!e && !n && (t.remove(), console.warn("Splitpanes: Only <pane> elements are allowed at the root of <splitpanes>. One of your DOM nodes was removed."));
			}
		}, le = (e, t, n = !1) => {
			let i = e - 1, a = document.createElement("div");
			a.classList.add("splitpanes__splitter"), n || (a.onmousedown = (e) => _(e, i), typeof window < "u" && "ontouchstart" in window && (a.ontouchstart = (e) => _(e, i)), a.onclick = (e) => y(e, i + 1), r.keyboardStep && (a.setAttribute("tabindex", "0"), a.setAttribute("role", "separator"), a.setAttribute("aria-orientation", r.horizontal ? "horizontal" : "vertical"), a.onkeydown = (e) => te(e, i))), a.ondblclick = (e) => b(e, i + 1), t.parentNode.insertBefore(a, t);
		}, ue = (e) => {
			e.onmousedown = null, e.onclick = null, e.ondblclick = null, e.onkeydown = null, e.remove();
		}, de = () => {
			let e = Array.from(u.value?.children || []);
			for (let t of e) t.className.includes("splitpanes__splitter") && ue(t);
			let t = 0;
			for (let n of e) n.className.includes("splitpanes__pane") && (!t && r.firstSplitter ? le(t, n, !0) : t && le(t, n), t++);
		}, pe = ({ uid: e, ...t }) => {
			let n = c.value[e];
			for (let [e, r] of Object.entries(t)) n[e] = r;
		}, me = !1, he = (e) => {
			let t = -1;
			Array.from(u.value?.children || []).some((n) => (n.className.includes("splitpanes__pane") && t++, n.isSameNode(e.el))), o.value.splice(t, 0, {
				...e,
				index: t
			}), o.value.forEach((e, t) => e.index = t), d.value && !me && (me = !0, bt(() => {
				de(), ge({ addedPane: o.value[t] }), xe("pane-add", { pane: o.value[t] }), me = !1;
			}));
		}, O = (e) => {
			let t = o.value.findIndex((t) => t.id === e);
			o.value[t].el = null;
			let n = o.value.splice(t, 1)[0];
			o.value.forEach((e, t) => e.index = t), bt(() => {
				de(), xe("pane-remove", { pane: n }), ge({ removedPane: {
					...n,
					index: t
				} });
			});
		}, ge = (e = {}) => {
			!e.addedPane && !e.removedPane ? ve() : o.value.some((e) => e.givenSize !== null || e.min || e.max < 100) ? ye(e) : _e(), d.value && xe("resized");
		}, _e = () => {
			let e = 100 / l.value, t = 100, n = [], r = [];
			for (let i of o.value) i.size = Math.max(Math.min(e, i.max), i.min), t -= i.size, i.size >= i.max && n.push(i.id), i.size <= i.min && r.push(i.id);
			Math.abs(t) > .1 && be(t, n, r);
		}, ve = () => {
			let e = 100, t = [], n = [], r = 0;
			for (let i of o.value) e -= i.size, i.givenSize !== null && r++, i.size >= i.max && t.push(i.id), i.size <= i.min && n.push(i.id);
			let i = 100;
			if (e > .1) {
				for (let t of o.value) t.givenSize === null && (t.size = Math.max(Math.min(e / (l.value - r), t.max), t.min)), i -= t.size;
				i > .1 && be(i, t, n);
			}
		}, ye = ({ addedPane: e, removedPane: t } = {}) => {
			let n = o.value.reduce((e, t) => e + (t.givenSize === null ? 0 : t.givenSize), 0), r = o.value.filter((e) => e.givenSize === null).length, i = r > 0 ? (100 - n) / r : 0, a = 0, s = [], c = [];
			for (let e of o.value) a -= e.size, e.size >= e.max && s.push(e.id), e.size <= e.min && c.push(e.id);
			if (!(Math.abs(a) < .1)) {
				a = 100;
				for (let e of o.value) e.givenSize === null && (e.size = Math.max(Math.min(i, e.max), e.min)), a -= e.size, e.size >= e.max && s.push(e.id), e.size <= e.min && c.push(e.id);
				Math.abs(a) > .1 && be(a, s, c);
			}
		}, be = (e, t, n) => {
			let r;
			r = e > 0 ? e / (l.value - t.length) : e / (l.value - n.length), o.value.forEach((i, a) => {
				if (e > 0 && !t.includes(i.id)) {
					let t = Math.max(Math.min(i.size + r, i.max), i.min), n = t - i.size;
					e -= n, i.size = t;
				} else if (!n.includes(i.id)) {
					let t = Math.max(Math.min(i.size + r, i.max), i.min), n = t - i.size;
					e -= n, i.size = t;
				}
			}), Math.abs(e) > .1 && d.value && console.warn("Splitpanes: Could not resize panes correctly due to their constraints.");
		}, xe = (e, t = void 0, i = !1) => {
			let a = t?.index ?? f.value.activeSplitter ?? null;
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
		E(() => r.firstSplitter, () => de()), E(() => r.horizontal, (e) => bt(() => {
			n("direction-changed", {
				horizontal: e,
				panes: o.value.map((e) => ({
					min: e.min,
					max: e.max,
					size: e.size
				}))
			});
		})), at(() => {
			ce(), de(), ge(), xe("ready"), d.value = !0;
		}), pn(() => d.value = !1);
		let Se = () => {
			let { class: e, ...t } = i;
			return dn("div", {
				ref: u,
				class: [m.value, e],
				...t
			}, a.default?.());
		};
		return s("panes", o), s("indexedPanes", c), s("horizontal", x(() => r.horizontal)), s("requestUpdate", pe), s("onPaneAdd", he), s("onPaneRemove", O), s("onPaneClick", ne), (e, t) => (k(), q(fe(Se)));
	}
}), go = {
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
		let t = e, n = mt("requestUpdate"), r = mt("onPaneAdd"), i = mt("horizontal"), a = mt("onPaneRemove"), o = mt("onPaneClick"), s = st()?.uid, c = mt("indexedPanes"), l = x(() => c.value[s]), u = M(null), d = x(() => {
			let e = isNaN(t.size) || t.size === void 0 ? 0 : parseFloat(t.size);
			return Math.max(Math.min(e, p.value), f.value);
		}), f = x(() => {
			let e = parseFloat(t.minSize);
			return isNaN(e) ? 0 : e;
		}), p = x(() => {
			let e = parseFloat(t.maxSize);
			return isNaN(e) ? 100 : e;
		}), m = x(() => {
			let e = l.value?.size ?? (t.size === void 0 ? void 0 : d.value);
			return e === void 0 ? "" : `${i.value ? "height" : "width"}: ${e}%`;
		});
		return E(() => d.value, (e) => n({
			uid: s,
			size: e
		})), E(() => f.value, (e) => n({
			uid: s,
			min: e
		})), E(() => p.value, (e) => n({
			uid: s,
			max: e
		})), at(() => {
			r({
				id: s,
				el: u.value,
				min: f.value,
				max: p.value,
				givenSize: t.size === void 0 ? null : d.value,
				size: d.value
			});
		}), pn(() => a(s)), (e, t) => (k(), U("div", {
			ref_key: "paneEl",
			ref: u,
			class: "splitpanes__pane",
			onClick: t[0] ||= (t) => W(o)(t, e._.uid),
			style: Rt(m.value)
		}, [we(e.$slots, "default")], 4));
	}
}, _o = "missing-app-name";
try {
	_o = "rechnungswerk";
} catch {
	Dt.error("The `@nextcloud/vue` library was used without setting / replacing the `appName`.");
}
var vo = _o;
function yo() {
	return W(mt("appName", vo));
}
var bo = (
// node_modules/@nextcloud/vue/dist/chunks/appName.mjs
function(e) {
	let t = !1, n;
	return (...r) => (t || (t = !0, n = e(...r)), n);
})(() => {
	let e = a("core", "apps", []), t = yo();
	return e.find(({ id: e }) => e === t)?.name ?? t;
});
// node_modules/@nextcloud/vue/dist/chunks/NcAppContent.mjs
Re(it);
var xo = /* @__PURE__ */ I(/* @__PURE__ */ G({
	__name: "NcAppContentDetailsToggle",
	setup(e) {
		let t = ct();
		E(t, n), at(() => {
			n(t.value);
		}), pn(() => {
			t.value && n(!1);
		});
		function n(e = !0) {
			let t = document.querySelector(".app-navigation .app-navigation-toggle");
			t && (t.style.display = e ? "none" : "", e === !0 && Et("toggle-navigation", { open: !1 }));
		}
		return (e, n) => (k(), q(W(J), {
			"aria-label": W(O)("Go back to the list"),
			class: R(["app-details-toggle", { "app-details-toggle--mobile": W(t) }]),
			title: W(O)("Go back to the list"),
			variant: "tertiary"
		}, {
			icon: X(() => [V(W(jt), {
				directional: "",
				path: W(y)
			}, null, 8, ["path"])]),
			_: 1
		}, 8, [
			"aria-label",
			"class",
			"title"
		]));
	}
}), [["__scopeId", "data-v-a28923a1"]]), So = {
	key: 0,
	class: "hidden-visually"
}, Co = { class: "app-content-wrapper__list" }, wo = {
	key: 1,
	class: "app-content-wrapper"
}, To = r("nextcloud").persist().build(), Eo = Cn().theming?.name ?? "Nextcloud", Do = /* @__PURE__ */ I(/* @__PURE__ */ G({
	__name: "NcAppContent",
	props: /* @__PURE__ */ tn({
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
	emits: /* @__PURE__ */ tn(["resizeList", "update:showDetails"], ["update:showDetails"]),
	setup(e, { emit: t }) {
		let n = le(e, "showDetails"), r = t, a = yo(), s = bo(), c = ct(), l = o(), u = hn(() => e.disableSwipe ? void 0 : l.value, { onSwipeEnd(e, t) {
			Math.abs(u.lengthX.value) > 70 && (u.coordsStart.x < 150 && t === "right" ? Et("toggle-navigation", { open: !0 }) : u.coordsStart.x < 450 && t === "left" && Et("toggle-navigation", { open: !1 }));
		} }), d = M(), f = x(() => e.paneConfigKey === "" ? `pane-list-size-${a}` : `pane-list-size-${e.paneConfigKey}`), p = x(() => ({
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
		})), m = x(() => d.value ? 100 - d.value : p.value.details.size), h = x(() => {
			let t = /* @__PURE__ */ new Set();
			if (e.pageTitle) for (let n of e.pageTitle.split(" - ")) t.add(n);
			else if (e.pageHeading) {
				for (let n of e.pageHeading.split(" - ")) t.add(n);
				t.size > 0 && t.add(s);
			} else return null;
			return t.add(Eo), [...t.values()].join(" - ");
		});
		E(h, () => {
			h.value !== null && (document.title = h.value);
		}, { immediate: !0 }), E(() => e.paneConfigKey, _, { immediate: !0 }), at(_);
		function g(e) {
			let t = Math.trunc(e.panes[0].size);
			To.setItem(f.value, JSON.stringify(t)), d.value = t, r("resizeList", { size: t }), Dt.debug("[NcAppContent] pane config", { listPaneSize: t });
		}
		function _() {
			let e = parseInt(To.getItem(f.value) ?? "", 10);
			!isNaN(e) && e !== d.value && (Dt.debug("[NcAppContent] pane config", { listPaneSize: e }), d.value = e);
		}
		return (t, r) => (k(), U("main", {
			id: "app-content-vue",
			class: R(["app-content no-snapper", { "app-content--has-list": !!t.$slots.list }])
		}, [
			e.pageHeading ? (k(), U("h1", So, K(e.pageHeading), 1)) : B("", !0),
			t.$slots.list ? (k(), U(N, { key: 1 }, [W(c) || e.layout === "no-split" ? (k(), U("div", {
				key: 0,
				class: R(["app-content-wrapper app-content-wrapper--no-split", {
					"app-content-wrapper--show-details": n.value,
					"app-content-wrapper--show-list": !n.value,
					"app-content-wrapper--mobile": W(c)
				}])
			}, [
				n.value ? (k(), q(xo, {
					key: 0,
					onClick: r[0] ||= j((e) => n.value = !1, ["stop", "prevent"])
				})) : B("", !0),
				i(L("div", Co, [we(t.$slots, "list", {}, void 0, !0)], 512), [[C, !n.value]]),
				n.value ? we(t.$slots, "default", {}, void 0, !0, 1) : B("", !0)
			], 2)) : e.layout === "vertical-split" || e.layout === "horizontal-split" ? (k(), U("div", wo, [V(W(ho), {
				horizontal: e.layout === "horizontal-split",
				class: R(["default-theme", {
					"splitpanes--horizontal": e.layout === "horizontal-split",
					"splitpanes--vertical": e.layout === "vertical-split"
				}]),
				rtl: W(de),
				onResized: g
			}, {
				default: X(() => [V(W(go), {
					class: "splitpanes__pane-list",
					size: d.value || p.value.list.size,
					minSize: p.value.list.min,
					maxSize: p.value.list.max
				}, {
					default: X(() => [we(t.$slots, "list", {}, void 0, !0)]),
					_: 3
				}, 8, [
					"size",
					"minSize",
					"maxSize"
				]), V(W(go), {
					class: "splitpanes__pane-details",
					size: m.value,
					minSize: p.value.details.min,
					maxSize: p.value.details.max
				}, {
					default: X(() => [we(t.$slots, "default", {}, void 0, !0)]),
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
			t.$slots.list ? B("", !0) : we(t.$slots, "default", {}, void 0, !0, 2)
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
Oo = {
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
}, ko = ["aria-hidden", "aria-label"], Ao = [
	"fill",
	"width",
	"height"
], jo = { key: 0 }, Mo = /*#__PURE__*/ Z(Oo, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-document-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", jo, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M13,9H18.5L13,3.5V9M6,2H14L20,8V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V4C4,2.89 4.89,2 6,2M15,18V16H6V18H15M18,14V12H6V14H18Z" }, null, -1)], 8, Ao))], 16, ko);
}]]), 
// node_modules/vue-material-design-icons/FileDocumentOutline.vue
No = {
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
}, Po = ["aria-hidden", "aria-label"], Fo = [
	"fill",
	"width",
	"height"
], Io = { key: 0 }, Lo = /*#__PURE__*/ Z(No, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-document-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", Io, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M6,2A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2H6M6,4H13V9H18V20H6V4M8,12V14H16V12H8M8,16V18H13V16H8Z" }, null, -1)], 8, Fo))], 16, Po);
}]]), 
// node_modules/vue-material-design-icons/AccountGroup.vue
Ro = {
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
}, zo = ["aria-hidden", "aria-label"], es = [
	"fill",
	"width",
	"height"
], ts = { key: 0 }, ns = /*#__PURE__*/ Z(Ro, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon account-group-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", ts, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z" }, null, -1)], 8, es))], 16, zo);
}]]), 
// node_modules/vue-material-design-icons/PackageVariant.vue
rs = {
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
}, is = ["aria-hidden", "aria-label"], as = [
	"fill",
	"width",
	"height"
], os = { key: 0 }, ss = /*#__PURE__*/ Z(rs, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon package-variant-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", os, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M2,10.96C1.5,10.68 1.35,10.07 1.63,9.59L3.13,7C3.24,6.8 3.41,6.66 3.6,6.58L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.66,6.72 20.82,6.88 20.91,7.08L22.36,9.6C22.64,10.08 22.47,10.69 22,10.96L21,11.54V16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V10.96C2.7,11.13 2.32,11.14 2,10.96M12,4.15V4.15L12,10.85V10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V12.69L14,15.59C13.67,15.77 13.3,15.76 13,15.6V19.29L19,15.91M13.85,13.36L20.13,9.73L19.55,8.72L13.27,12.35L13.85,13.36Z" }, null, -1)], 8, as))], 16, is);
}]]), 
// node_modules/vue-material-design-icons/TextBox.vue
cs = {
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
}, ls = ["aria-hidden", "aria-label"], us = [
	"fill",
	"width",
	"height"
], ds = { key: 0 }, fs = /*#__PURE__*/ Z(cs, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon text-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", ds, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M14,17H7V15H14M17,13H7V11H17M17,9H7V7H17M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, us))], 16, ls);
}]]), 
// node_modules/vue-material-design-icons/BullhornOutline.vue
ps = {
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
}, ms = ["aria-hidden", "aria-label"], hs = [
	"fill",
	"width",
	"height"
], gs = { key: 0 }, _s = /*#__PURE__*/ Z(ps, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon bullhorn-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", gs, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,8H4A2,2 0 0,0 2,10V14A2,2 0 0,0 4,16H5V20A1,1 0 0,0 6,21H8A1,1 0 0,0 9,20V16H12L17,20V4L12,8M15,15.6L13,14H4V10H13L15,8.4V15.6M21.5,12C21.5,13.71 20.54,15.26 19,16V8C20.53,8.75 21.5,10.3 21.5,12Z" }, null, -1)], 8, hs))], 16, ms);
}]]), 
// node_modules/vue-material-design-icons/ChartBar.vue
vs = {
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
}, ys = ["aria-hidden", "aria-label"], bs = [
	"fill",
	"width",
	"height"
], xs = { key: 0 }, Ss = /*#__PURE__*/ Z(vs, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chart-bar-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", xs, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z" }, null, -1)], 8, bs))], 16, ys);
}]]), 
// node_modules/vue-material-design-icons/FileCheckOutline.vue
Cs = {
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
}, ws = ["aria-hidden", "aria-label"], Ts = [
	"fill",
	"width",
	"height"
], Es = { key: 0 }, Ds = /*#__PURE__*/ Z(Cs, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-check-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", Es, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M23.5 17L18.5 22L15 18.5L16.5 17L18.5 19L22 15.5L23.5 17M13.09 20H6V4H13V9H18V13.09C18.33 13.04 18.66 13 19 13S19.67 13.04 20 13.09V8L14 2H6C4.89 2 4 2.9 4 4V20C4 21.11 4.89 22 6 22H13.81C13.46 21.39 13.21 20.72 13.09 20Z" }, null, -1)], 8, Ts))], 16, ws);
}]]), 
// node_modules/vue-material-design-icons/Cog.vue
Os = {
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
}, ks = ["aria-hidden", "aria-label"], As = [
	"fill",
	"width",
	"height"
], js = { key: 0 }, Ms = /*#__PURE__*/ Z(Os, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon cog-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", js, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" }, null, -1)], 8, As))], 16, ks);
}]]), 
// node_modules/vue-material-design-icons/ShieldAccount.vue
Ns = {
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
}, Ps = ["aria-hidden", "aria-label"], Fs = [
	"fill",
	"width",
	"height"
], Is = { key: 0 }, Ls = /*#__PURE__*/ Z(Ns, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon shield-account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", Is, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,5A3,3 0 0,1 15,8A3,3 0 0,1 12,11A3,3 0 0,1 9,8A3,3 0 0,1 12,5M17.13,17C15.92,18.85 14.11,20.24 12,20.92C9.89,20.24 8.08,18.85 6.87,17C6.53,16.5 6.24,16 6,15.47C6,13.82 8.71,12.47 12,12.47C15.29,12.47 18,13.79 18,15.47C17.76,16 17.47,16.5 17.13,17Z" }, null, -1)], 8, Fs))], 16, Ps);
}]]), 
// node_modules/vue-material-design-icons/History.vue
Rs = {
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
}, zs = ["aria-hidden", "aria-label"], ec = [
	"fill",
	"width",
	"height"
], tc = { key: 0 }, nc = /*#__PURE__*/ Z(Rs, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon history-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", tc, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3" }, null, -1)], 8, ec))], 16, zs);
}]]), 
// node_modules/vue-material-design-icons/AlertCircleOutline.vue
rc = {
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
}, ic = ["aria-hidden", "aria-label"], ac = [
	"fill",
	"width",
	"height"
], oc = { key: 0 }, sc = /*#__PURE__*/ Z(rc, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon alert-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", oc, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z" }, null, -1)], 8, ac))], 16, ic);
}]]), 
// node_modules/vue-material-design-icons/Lock.vue
cc = {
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
}, lc = ["aria-hidden", "aria-label"], uc = [
	"fill",
	"width",
	"height"
], dc = { key: 0 }, fc = /*#__PURE__*/ Z(cc, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon lock-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", dc, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z" }, null, -1)], 8, uc))], 16, lc);
}]]), 
// node_modules/vue-material-design-icons/BankTransferIn.vue
pc = {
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
}, mc = ["aria-hidden", "aria-label"], hc = [
	"fill",
	"width",
	"height"
], gc = { key: 0 }, _c = /*#__PURE__*/ Z(pc, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon bank-transfer-in-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", gc, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M2,15V12H5V10L9,13.5L5,17V15H2M22,8.7V10H10V8.7L16,5L22,8.7M10,17H22V19H10V17M15,11H17V16H15V11M11,11H13V16H11V11M19,11H21V16H19V11Z" }, null, -1)], 8, hc))], 16, mc);
}]]), 
// node_modules/vue-material-design-icons/ClipboardTextOutline.vue
vc = {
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
}, yc = ["aria-hidden", "aria-label"], bc = [
	"fill",
	"width",
	"height"
], xc = { key: 0 }, Sc = /*#__PURE__*/ Z(vc, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon clipboard-text-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", xc, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M19,3H14.82C14.25,1.44 12.53,0.64 11,1.2C10.14,1.5 9.5,2.16 9.18,3H5A2,2 0 0,0 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5A2,2 0 0,0 19,3M12,3A1,1 0 0,1 13,4A1,1 0 0,1 12,5A1,1 0 0,1 11,4A1,1 0 0,1 12,3M7,7H17V5H19V19H5V5H7V7M17,11H7V9H17V11M15,15H7V13H15V15Z" }, null, -1)], 8, bc))], 16, yc);
}]]), 
// node_modules/vue-material-design-icons/CalendarClockOutline.vue
Cc = {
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
}, wc = ["aria-hidden", "aria-label"], Tc = [
	"fill",
	"width",
	"height"
], Ec = { key: 0 }, Dc = /*#__PURE__*/ Z(Cc, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon calendar-clock-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", Ec, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M6 1V3H5C3.89 3 3 3.89 3 5V19C3 20.1 3.89 21 5 21H11.1C12.36 22.24 14.09 23 16 23C19.87 23 23 19.87 23 16C23 14.09 22.24 12.36 21 11.1V5C21 3.9 20.11 3 19 3H18V1H16V3H8V1M5 5H19V7H5M5 9H19V9.67C18.09 9.24 17.07 9 16 9C12.13 9 9 12.13 9 16C9 17.07 9.24 18.09 9.67 19H5M16 11.15C18.68 11.15 20.85 13.32 20.85 16C20.85 18.68 18.68 20.85 16 20.85C13.32 20.85 11.15 18.68 11.15 16C11.15 13.32 13.32 11.15 16 11.15M15 13V16.69L18.19 18.53L18.94 17.23L16.5 15.82V13Z" }, null, -1)], 8, Tc))], 16, wc);
}]]), 
// node_modules/@nextcloud/vue/dist/chunks/NcActionSeparator.mjs
Oc = { name: "NcActionSeparator" }, kc = {
	class: "action action-separator action--disabled",
	role: "separator"
}, Ac = /* @__PURE__ */ I(Oc, [["render", function(e, t, n, r, i, a) {
	return k(), U("li", kc);
}], ["__scopeId", "data-v-3e2324b7"]]);
// src/api/client.ts
function jc(e) {
	return be(`/apps/rechnungswerk/api/v1${e}`);
}
function Mc(e) {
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
async function Nc(e) {
	try {
		let { data: t } = await _n.get(jc(e));
		return t;
	} catch (e) {
		throw Mc(e);
	}
}
async function Pc(e, t, n) {
	try {
		let { data: r } = n === void 0 ? await _n.post(jc(e), t) : await _n.post(jc(e), t, n);
		return r;
	} catch (e) {
		throw Mc(e);
	}
}
async function Fc(e, t) {
	try {
		let { data: n } = await _n.patch(jc(e), t);
		return n;
	} catch (e) {
		throw Mc(e);
	}
}
async function Ic(e, t) {
	try {
		let { data: n } = await _n.put(jc(e), t);
		return n;
	} catch (e) {
		throw Mc(e);
	}
}
async function Lc(e) {
	try {
		let { data: t } = await _n.delete(jc(e));
		return t;
	} catch (e) {
		throw Mc(e);
	}
}
async function Rc(e, t, n) {
	try {
		let r = new FormData();
		r.append("file", t);
		let { data: i } = await _n.post(jc(e), r, { onUploadProgress: (e) => {
			n !== void 0 && e.total !== void 0 && e.total > 0 && n(Math.round(e.loaded / e.total * 100));
		} });
		return i;
	} catch (e) {
		throw Mc(e);
	}
}
// src/company.ts
var zc = "rechnungswerk.company", el = [
	"#00679e",
	"#7a4b12",
	"#2d6a4f",
	"#7b2d8b",
	"#9b2226",
	"#3d405b"
], tl = M([]), nl = M(null), rl = M(0), il = x(() => tl.value.length > 1), al = x(() => tl.value.find((e) => e.id === nl.value) ?? null), ol = (e) => tl.value.some((t) => t.id === e);
function sl(e) {
	nl.value = e;
	try {
		localStorage.setItem(zc, String(e));
	} catch {}
}
async function cl() {
	tl.value = await Nc("/companies"), nl.value = [nl.value, function() {
		try {
			return Number(localStorage.getItem(zc)) || null;
		} catch {
			return null;
		}
	}()].find(ol) ?? tl.value[0]?.id ?? null;
}
function ll(e) {
	ol(e) && e !== nl.value && (sl(e), rl.value++);
}
function ul(e) {
	return !ol(e) || e === nl.value ? !1 : (sl(e), !0);
}
function dl(e) {
	return il.value ? `${e}${e.includes("?") ? "&" : "?"}companyId=${nl.value}` : e;
}
function fl(e) {
	return il.value ? {
		...e,
		companyId: nl.value
	} : e;
}
async function pl(e) {
	let t = nl.value, n = await Nc(dl(e));
	return t === nl.value ? n : pl(e);
}
var ml = (e) => Pc("/companies", { data: { name: e } }), hl = (e, t) => Ic(`/companies/${e}/archive`, { archived: t });
function gl(e) {
	return e.split(/\s+/).filter((e) => /^[\p{L}\p{N}]/u.test(e) && !/^(gmbh|ag|kg|ug|ohg|gbr|mbh|co\.?|e\.?k\.?|e\.?v\.?)$/i.test(e)).slice(0, 2).map((e) => [...e][0].toUpperCase()).join("") || "?";
}
function _l(e) {
	return el[Math.max(0, tl.value.findIndex((t) => t.id === e)) % el.length];
}
var vl = null, yl = (e) => {
	vl = e;
}, bl = (e) => {
	vl === e && (vl = null);
}, xl = () => vl?.() ?? !1, 
// src/components/CompanyDot.vue
Sl = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "CompanyDot",
	props: {
		company: {},
		menu: { type: Boolean }
	},
	setup(e) {
		return (t, n) => (k(), U("span", {
			class: R(["rw-company-dot", { "rw-company-dot--menu": e.menu }]),
			style: Rt({ background: W(_l)(e.company.id) }),
			"aria-hidden": "true"
		}, K(W(gl)(e.company.name)), 7));
	}
}), [["__scopeId", "data-v-2c1178b2"]]), 
// src/components/ConfirmDialog.vue?vue&type=script&setup=true&lang.ts
Cl = { class: "confirm-dialog app-rechnungswerk" }, wl = { class: "confirm-dialog__message" }, 
// src/components/ConfirmDialog.vue
Tl = /*#__PURE__*/ Z(/*@__PURE__*/ G({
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
		return (t, n) => (k(), q(W(et), {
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
			default: X(() => [L("div", Cl, [L("p", wl, K(e.message), 1), we(t.$slots, "default", {}, void 0, !0)])]),
			_: 3
		}, 8, ["open", "name"]));
	}
}), [["__scopeId", "data-v-c1531801"]]), 
// src/components/CompanySwitcher.vue?vue&type=script&setup=true&lang.ts
El = {
	key: 0,
	class: "rw-company-switcher"
}, 
// src/components/CompanySwitcher.vue
Dl = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "CompanySwitcher",
	props: { isAdmin: { type: Boolean } },
	setup(e) {
		let t = {
			"invoice-detail": "invoices",
			"quote-detail": "quotes",
			"order-detail": "orders",
			"order-edit": "orders",
			"recurring-detail": "recurring"
		}, n = Ai(), r = ki(), i = M(null), a = x(() => n.name === "settings"), o = x(() => [...tl.value].sort((e, t) => Number(e.archived) - Number(t.archived))), s = (e) => e.name || S("rechnungswerk", "Firma ohne Namen");
		function c() {
			i.value !== null && (a.value ? ll : ul)(i.value.id), i.value = null;
		}
		return (l, u) => W(il) && W(al) ? (k(), U("div", El, [V(W(f), {
			class: "rw-company-switcher__menu",
			forceMenu: !0,
			menuName: s(W(al)),
			"aria-label": W(S)("rechnungswerk", "Firma wechseln, aktuell {name}", { name: s(W(al)) }, void 0, { escape: !1 }),
			variant: "secondary"
		}, {
			icon: X(() => [V(Sl, { company: W(al) }, null, 8, ["company"])]),
			default: X(() => [
				(k(!0), U(N, null, Y(o.value, (e) => (k(), q(W(me), {
					key: e.id,
					type: "radio",
					modelValue: e.id === W(al).id,
					closeAfterClick: !0,
					onClick: (a) => function(e) {
						if (e.id === al.value?.id) return;
						let a = n.query.fromInvoiceId ? "recurring" : n.query.invoice ? "invoices" : t[String(n.name)];
						a === void 0 ? xl() ? i.value = e : ll(e.id) : r.push({
							name: a,
							query: { company: String(e.id) }
						});
					}(e)
				}, {
					icon: X(() => [V(Sl, {
						company: e,
						menu: ""
					}, null, 8, ["company"])]),
					default: X(() => [F(" " + K(e.archived ? W(S)("rechnungswerk", "{name} (archiviert)", { name: s(e) }, void 0, { escape: !1 }) : s(e)), 1)]),
					_: 2
				}, 1032, ["modelValue", "onClick"]))), 128)),
				e.isAdmin ? (k(), q(W(Ac), { key: 0 })) : B("", !0),
				e.isAdmin ? (k(), q(W(me), {
					key: 1,
					closeAfterClick: !0,
					onClick: u[0] ||= (e) => W(r).push({
						name: "settings",
						query: { section: "firmen" }
					})
				}, {
					icon: X(() => [V(Ms, { size: 20 })]),
					default: X(() => [F(" " + K(W(S)("rechnungswerk", "Firmen verwalten")), 1)]),
					_: 1
				})) : B("", !0)
			]),
			_: 1
		}, 8, ["menuName", "aria-label"]), V(Tl, {
			open: i.value !== null,
			name: a.value ? W(S)("rechnungswerk", "Ungespeicherte Änderungen") : W(S)("rechnungswerk", "Firma wechseln?"),
			message: a.value ? W(S)("rechnungswerk", "Deine Änderungen sind noch nicht gespeichert. Wenn du die Firma wechselst, gehen sie verloren.") : W(S)("rechnungswerk", "Der Entwurf wird dann ein Beleg von „{name}“, mit Briefkopf, Bankverbindung und Nummer dieser Firma.", { name: i.value ? s(i.value) : "" }, void 0, { escape: !1 }),
			confirmLabel: W(S)("rechnungswerk", "Wechseln"),
			onClose: u[1] ||= (e) => i.value = null,
			onConfirm: c
		}, null, 8, [
			"open",
			"name",
			"message",
			"confirmLabel"
		])])) : B("", !0);
	}
}), [["__scopeId", "data-v-b0a37fca"]]), 
// node_modules/vue-material-design-icons/Counter.vue
Ol = {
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
}, kl = ["aria-hidden", "aria-label"], Al = [
	"fill",
	"width",
	"height"
], jl = { key: 0 }, Ml = /*#__PURE__*/ Z(Ol, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon counter-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", jl, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M4,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M4,6V18H11V6H4M20,18V6H18.76C19,6.54 18.95,7.07 18.95,7.13C18.88,7.8 18.41,8.5 18.24,8.75L15.91,11.3L19.23,11.28L19.24,12.5L14.04,12.47L14,11.47C14,11.47 17.05,8.24 17.2,7.95C17.34,7.67 17.91,6 16.5,6C15.27,6.05 15.41,7.3 15.41,7.3L13.87,7.31C13.87,7.31 13.88,6.65 14.25,6H13V18H15.58L15.57,17.14L16.54,17.13C16.54,17.13 17.45,16.97 17.46,16.08C17.5,15.08 16.65,15.08 16.5,15.08C16.37,15.08 15.43,15.13 15.43,15.95H13.91C13.91,15.95 13.95,13.89 16.5,13.89C19.1,13.89 18.96,15.91 18.96,15.91C18.96,15.91 19,17.16 17.85,17.63L18.37,18H20M8.92,16H7.42V10.2L5.62,10.76V9.53L8.76,8.41H8.92V16Z" }, null, -1)], 8, Al))], 16, kl);
}]]), 
// node_modules/vue-material-design-icons/Email.vue
Nl = {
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
}, Pl = ["aria-hidden", "aria-label"], Fl = [
	"fill",
	"width",
	"height"
], Il = { key: 0 }, Ll = /*#__PURE__*/ Z(Nl, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon email-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", Il, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, Fl))], 16, Pl);
}]]), 
// node_modules/vue-material-design-icons/Folder.vue
Rl = {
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
}, zl = ["aria-hidden", "aria-label"], eu = [
	"fill",
	"width",
	"height"
], tu = { key: 0 }, nu = /*#__PURE__*/ Z(Rl, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon folder-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", tu, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6H12L10,4Z" }, null, -1)], 8, eu))], 16, zl);
}]]), 
// node_modules/vue-material-design-icons/Magnify.vue
ru = {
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
}, iu = ["aria-hidden", "aria-label"], au = [
	"fill",
	"width",
	"height"
], ou = { key: 0 }, su = /*#__PURE__*/ Z(ru, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon magnify-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", ou, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z" }, null, -1)], 8, au))], 16, iu);
}]]), 
// node_modules/vue-material-design-icons/Star.vue
cu = {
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
}, lu = ["aria-hidden", "aria-label"], uu = [
	"fill",
	"width",
	"height"
], du = { key: 0 }, fu = /*#__PURE__*/ Z(cu, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon star-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", du, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" }, null, -1)], 8, uu))], 16, lu);
}]]), 
// node_modules/vue-material-design-icons/Translate.vue
pu = {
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
}, mu = ["aria-hidden", "aria-label"], hu = [
	"fill",
	"width",
	"height"
], gu = { key: 0 }, _u = /*#__PURE__*/ Z(pu, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon translate-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", gu, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12.87,15.07L10.33,12.56L10.36,12.53C12.1,10.59 13.34,8.36 14.07,6H17V4H10V2H8V4H1V6H12.17C11.5,7.92 10.44,9.75 9,11.35C8.07,10.32 7.3,9.19 6.69,8H4.69C5.42,9.63 6.42,11.17 7.67,12.56L2.58,17.58L4,19L9,14L12.11,17.11L12.87,15.07M18.5,10H16.5L12,22H14L15.12,19H19.87L21,22H23L18.5,10M15.88,17L17.5,12.67L19.12,17H15.88Z" }, null, -1)], 8, hu))], 16, mu);
}]]), 
// src/api/whatsnew.ts
vu = () => Nc("/whatsnew"), yu = () => Nc("/whatsnew/all"), bu = () => Pc("/whatsnew/seen", {});
// src/utils/modalEsc.ts
function xu(e, t) {
	e.target?.closest?.(".v-select.vs--open") || t();
}
// src/werkplusLinks.ts
function Su() {
	return a("rechnungswerk", "werkplusLinks", {
		buy: "",
		features: "",
		trial: "",
		source: ""
	});
}
// src/components/WhatsNewDialog.vue?vue&type=script&setup=true&lang.ts
var Cu = { class: "whatsnew" }, wu = {
	key: 0,
	class: "whatsnew__empty"
}, Tu = { class: "whatsnew__version" }, Eu = { class: "whatsnew__icon" }, Du = { class: "whatsnew__body" }, Ou = { class: "whatsnew__entry-title" }, ku = {
	key: 0,
	class: "whatsnew__badge"
}, Au = { class: "whatsnew__entry-text" }, ju = {
	key: 0,
	class: "whatsnew__where"
}, Mu = { key: 0 }, Nu = ["href"], Pu = { class: "actions" }, Fu = "whatsnew-title", 
// src/components/WhatsNewDialog.vue
Iu = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "WhatsNewDialog",
	setup(e, { expose: t }) {
		let n = Su(), r = {
			"account-group": ns,
			"chart-bar": Ss,
			cog: Ms,
			counter: Ml,
			email: Ll,
			"file-document": Mo,
			folder: nu,
			magnify: su,
			star: fu,
			translate: _u
		}, i = M(!1), a = M([]), o = M(!1), s = S("rechnungswerk", "Was ist neu in RechnungsWerk");
		async function c() {
			if (i.value = !1, !o.value) try {
				await bu();
			} catch {}
		}
		return at(async () => {
			try {
				let e = await vu();
				e.entries.length > 0 && (a.value = [{
					version: e.version,
					entries: e.entries
				}], o.value = !1, i.value = !0);
			} catch {}
		}), t({ openArchive: async function() {
			try {
				let e = await yu();
				if (i.value && !o.value) return;
				a.value = e.versions, o.value = !0, i.value = !0;
			} catch {}
		} }), (e, t) => i.value ? (k(), q(W(fn), {
			key: 0,
			labelId: Fu,
			onKeydown: t[0] ||= Le((e) => W(xu)(e, c), ["esc"]),
			onClose: c
		}, {
			default: X(() => [L("div", Cu, [
				L("h2", { id: Fu }, K(W(s)), 1),
				o.value && a.value.length === 0 ? (k(), U("p", wu, K(W(S)("rechnungswerk", "Noch keine Neuerungen.")), 1)) : B("", !0),
				(k(!0), U(N, null, Y(a.value, (e) => (k(), U("div", {
					key: e.version,
					class: "whatsnew__group"
				}, [L("p", Tu, K(W(S)("rechnungswerk", "Version {version}", { version: e.version })), 1), (k(!0), U(N, null, Y(e.entries, (t, i) => (k(), U("div", {
					key: e.version + "-" + i,
					class: "whatsnew__entry"
				}, [L("div", Eu, [(k(), q(fe(function(e) {
					return r[e] ?? fu;
				}(t.icon)), { size: 22 }))]), L("div", Du, [
					L("h3", Ou, [F(K(t.title) + " ", 1), t.plus ? (k(), U("span", ku, "WerkPlus")) : B("", !0)]),
					L("p", Au, K(t.text), 1),
					t.where ? (k(), U("p", ju, [
						F(K(W(S)("rechnungswerk", "Zu finden unter")) + " ", 1),
						L("b", null, K(t.where), 1),
						t.adminOnly ? (k(), U("span", Mu, K(" " + W(S)("rechnungswerk", "(nur für Administratoren)")), 1)) : B("", !0)
					])) : B("", !0),
					t.plus ? (k(), U("a", {
						key: 1,
						class: "whatsnew__link",
						href: W(n).features,
						target: "_blank",
						rel: "noreferrer noopener"
					}, K(W(S)("rechnungswerk", "Mehr zu WerkPlus")), 9, Nu)) : B("", !0)
				])]))), 128))]))), 128)),
				L("div", Pu, [V(W(J), {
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
}), [["__scopeId", "data-v-20e2cd4c"]]), 
// node_modules/vue-material-design-icons/SourceRepository.vue
Lu = {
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
}, Ru = ["aria-hidden", "aria-label"], zu = [
	"fill",
	"width",
	"height"
], ed = { key: 0 }, td = /*#__PURE__*/ Z(Lu, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon source-repository-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", ed, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12.75,13.5C15.5,13.5 16.24,11.47 16.43,10.4C17.34,10.11 18,9.26 18,8.25C18,7 17,6 15.75,6C14.5,6 13.5,7 13.5,8.25C13.5,9.19 14.07,10 14.89,10.33C14.67,11 14,12 12,12C10.62,12 9.66,12.35 9,12.84V8.87C9.87,8.56 10.5,7.73 10.5,6.75C10.5,5.5 9.5,4.5 8.25,4.5C7,4.5 6,5.5 6,6.75C6,7.73 6.63,8.56 7.5,8.87V15.13C6.63,15.44 6,16.27 6,17.25C6,18.5 7,19.5 8.25,19.5C9.5,19.5 10.5,18.5 10.5,17.25C10.5,16.32 9.94,15.5 9.13,15.18C9.41,14.5 10.23,13.5 12.75,13.5M8.25,16.5A0.75,0.75 0 0,1 9,17.25A0.75,0.75 0 0,1 8.25,18A0.75,0.75 0 0,1 7.5,17.25A0.75,0.75 0 0,1 8.25,16.5M8.25,6A0.75,0.75 0 0,1 9,6.75A0.75,0.75 0 0,1 8.25,7.5A0.75,0.75 0 0,1 7.5,6.75A0.75,0.75 0 0,1 8.25,6M15.75,7.5A0.75,0.75 0 0,1 16.5,8.25A0.75,0.75 0 0,1 15.75,9A0.75,0.75 0 0,1 15,8.25A0.75,0.75 0 0,1 15.75,7.5Z" }, null, -1)], 8, zu))], 16, Ru);
}]]), 
// src/components/SourceCodeLink.vue
nd = /*@__PURE__*/ G({
	__name: "SourceCodeLink",
	setup(e) {
		let t = Su().source, n = M(null);
		return at(() => {
			n.value?.$el?.querySelector("a")?.setAttribute("rel", "noopener noreferrer");
		}), (e, r) => W(t) ? (k(), q(W(mo), {
			key: 0,
			ref_key: "item",
			ref: n,
			name: W(S)("rechnungswerk", "Quellcode (AGPL)"),
			href: W(t)
		}, {
			icon: X(() => [V(td, { size: 20 })]),
			_: 1
		}, 8, ["name", "href"])) : B("", !0);
	}
});
// node_modules/@nextcloud/vue/dist/functions/dialog/index.mjs
function rd(e, t = {}, n = {}) {
	let { container: r } = n;
	"container" in t && typeof t.container == "string" && (r ??= t.container);
	let i = (typeof r == "string" && document.querySelector(r) || document.body).appendChild(document.createElement("div"));
	return new Promise((n, r) => {
		let a = Oe(e, {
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
var id = ["role"], ad = { class: "notecard__content" }, od = {
	key: 0,
	class: "notecard__heading"
}, sd = { class: "notecard__text" }, cd = {
	key: 0,
	class: "notecard__actions"
}, Q = /* @__PURE__ */ I(/* @__PURE__ */ G({
	__name: "NcNoteCard",
	props: {
		heading: { default: void 0 },
		showAlert: { type: Boolean },
		text: { default: void 0 },
		type: { default: "warning" }
	},
	setup(e) {
		let t = e, n = D(), r = x(() => t.showAlert || t.type === "error"), i = x(() => {
			switch (t.type) {
				case "error": return ce;
				case "success": return Me;
				case "info": return re;
				case "neutral": return Ie;
				default: return Sn;
			}
		});
		return (t, a) => (k(), U("div", {
			class: R(["notecard", {
				[`notecard--${e.type}`]: e.type,
				"notecard--legacy": W(ht),
				"notecard--with-actions": n.actions
			}]),
			role: r.value ? "alert" : "note"
		}, [
			we(t.$slots, "icon", {}, () => [V(W(jt), {
				path: i.value,
				class: R(["notecard__icon", { "notecard__icon--heading": e.heading }]),
				inline: ""
			}, null, 8, ["path", "class"])], !0),
			L("div", ad, [e.heading ? (k(), U("p", od, K(e.heading), 1)) : B("", !0), we(t.$slots, "default", {}, () => [L("p", sd, K(e.text), 1)], !0)]),
			n.actions ? (k(), U("div", cd, [we(t.$slots, "actions", {}, void 0, !0)])) : B("", !0)
		], 10, id));
	}
}), [["__scopeId", "data-v-c0e644a0"]]), 
// node_modules/@nextcloud/dialogs/dist/index.mjs
ld = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-move\" viewBox=\"0 0 24 24\"><path d=\"M14,18V15H10V11H14V8L19,13M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z\" /></svg>", ud = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-multiple\" viewBox=\"0 0 24 24\"><path d=\"M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z\" /></svg>", dd = class extends Error {}, fd = class {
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
		let { default: e } = await import("./FilePicker-qWi4RBGN-CRSIlt_b.chunk.mjs"), t = await rd(e, {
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
		if (!Array.isArray(t) || t.length === 0) throw new dd("FilePicker: No nodes selected");
		return t;
	}
	async pick() {
		let e = await this.pickNodes();
		return this.multiSelect ? e.map((e) => e.path) : e[0]?.path ?? "/";
	}
}, pd = class {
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
		return typeof this.buttons == "function" && (lt.warn("FilePicker buttons were set to factory, now overwritten with button object."), this.buttons = []), this.buttons.push(e), this;
	}
	setButtonFactory(e) {
		return this.buttons = e, this;
	}
	setType(e) {
		return this.buttons = (t, n) => {
			let r = [], i = t[0]?.displayname || Lt(n);
			if (e === 1) {
				let e = gt("Choose");
				t.length === 1 ? e = gt("Choose {file}", { file: i }) : this.multiSelect && (e = pt("Choose %n file", "Choose %n files", t.length)), r.push({
					callback: () => {},
					label: e,
					variant: "primary"
				});
			}
			return (e === 4 || e === 3) && r.push({
				callback: () => {},
				label: i ? gt("Copy to {target}", { target: i }) : gt("Copy"),
				icon: ud,
				variant: e === 3 ? "primary" : "secondary"
			}), (e === 4 || e === 2) && r.push({
				callback: () => {},
				label: i ? gt("Move to {target}", { target: i }) : gt("Move"),
				icon: ld,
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
		return new fd(this.title, this.multiSelect, this.mimeTypeFilter, this.directoriesAllowed, this.noMenu, this.buttons, this.path, this.filter, this.canPick, this.container, this.disabledNavigation);
	}
};
function md(e) {
	return new pd(e);
}
// src/utils/passwordConfirmation.ts
var hd = class extends Error {
	constructor() {
		super(S("rechnungswerk", "Die Passwortbestätigung wurde abgebrochen.")), this.name = "PasswordConfirmationCancelled";
	}
};
async function gd() {
	let e = globalThis.OC?.PasswordConfirmation;
	e?.requirePasswordConfirmation !== void 0 && await new Promise((t, n) => {
		e.requirePasswordConfirmation(t, {}, () => n(new hd()));
	});
}
// src/api/mcpKeys.ts
var _d = be("/apps/rechnungswerk/api/v1/mcp/keys"), vd = {
	async list() {
		return (await _n.get(_d)).data;
	},
	async create(e, t) {
		return await gd(), (await _n.post(_d, {
			name: e,
			readOnly: t
		})).data;
	},
	async revoke(e) {
		await _n.delete(`${_d}/${e}`);
	}
};
// src/utils/mcpUi.ts
async function yd(e) {
	try {
		await navigator.clipboard.writeText(e), Mt(S("rechnungswerk", "In die Zwischenablage kopiert"));
	} catch {
		en(S("rechnungswerk", "Kopieren nicht möglich, bitte manuell markieren"));
	}
}
function bd(e) {
	return e == null ? "" : (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString(he(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
	});
}
// src/components/WerkPlusUnlockLink.vue?vue&type=script&setup=true&lang.ts
var xd = ["href"], 
// src/components/WerkPlusUnlockLink.vue
Sd = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "WerkPlusUnlockLink",
	setup(e) {
		let t = Su().buy;
		return (e, n) => W(t) ? (k(), U("a", {
			key: 0,
			class: "rw-werkplus-unlock",
			href: W(t),
			target: "_blank",
			rel: "noopener noreferrer"
		}, K(W(S)("rechnungswerk", "Mit WerkPlus freischalten")), 9, xd)) : B("", !0);
	}
}), [["__scopeId", "data-v-08e4816d"]]), 
// src/components/McpKeysSettings.vue?vue&type=script&setup=true&lang.ts
Cd = {
	key: 0,
	class: "mcp-keys"
}, wd = {
	key: 0,
	class: "mcp-keys__hint"
}, Td = { class: "mcp-keys__block" }, Ed = {
	class: "mcp-keys__label",
	for: "mcp-keys-url"
}, Dd = { class: "mcp-keys__row" }, Od = { class: "mcp-keys__subheading" }, kd = { class: "mcp-keys__row" }, Ad = { class: "mcp-keys__block" }, jd = {
	class: "mcp-keys__label",
	for: "mcp-keys-name"
}, Md = { class: "mcp-keys__hint" }, Nd = { class: "mcp-keys__subheading" }, Pd = {
	key: 0,
	class: "mcp-keys__hint"
}, Fd = {
	key: 1,
	class: "mcp-keys__scroll"
}, Id = { class: "mcp-keys__table" }, Ld = { scope: "col" }, Rd = { scope: "col" }, zd = { scope: "col" }, ef = { scope: "col" }, tf = { class: "hidden-visually" }, nf = { scope: "row" }, rf = { class: "mcp-keys__sub" }, af = { class: "mcp-keys__sub" }, of = {
	key: 0,
	class: "mcp-keys__expired"
}, sf = { class: "mcp-keys__hint" }, cf = { class: "mcp-keys__subheading" }, lf = { class: "mcp-keys__hint" }, uf = { class: "mcp-keys__code" }, df = { class: "mcp-keys__code" }, ff = { class: "mcp-keys__hint" }, pf = { key: 0 }, 
// src/components/McpKeysSettings.vue
mf = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "McpKeysSettings",
	props: { silent: { type: Boolean } },
	setup(e) {
		let t = e, n = M(null), r = M(!1), i = M(""), a = M(""), o = M(""), s = M(!1), c = M(""), l = M(null), u = x(() => n.value === null ? t.silent === !0 : !n.value.allowed && n.value.keys.length === 0), d = x(() => S("rechnungswerk", "DEIN_SCHLÜSSEL")), f = x(() => `claude mcp add --transport http rechnungswerk ${n.value?.url ?? ""} --header "Authorization: Bearer ${d.value}"`), p = x(() => JSON.stringify({ mcpServers: { rechnungswerk: {
			url: n.value?.url ?? "",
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
				n.value = await vd.list();
			} catch {
				en(S("rechnungswerk", "Die Liste konnte nicht aktualisiert werden."));
			}
		}
		async function g() {
			if (!(r.value || o.value.trim() === "")) {
				r.value = !0, a.value = "";
				try {
					let e = await vd.create(o.value.trim(), s.value);
					c.value = e.token, o.value = "", s.value = !1, await h();
				} catch (e) {
					let { status: t, message: n } = m(e);
					e instanceof hd ? a.value = e.message : t !== void 0 && [
						400,
						402,
						403,
						409
					].includes(t) && n ? a.value = n : en(S("rechnungswerk", "Schlüssel konnte nicht erzeugt werden"));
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
					await vd.revoke(e.id), l.value = null, await h();
				} catch {
					en(S("rechnungswerk", "Schlüssel konnte nicht widerrufen werden"));
				} finally {
					r.value = !1;
				}
			}
		}
		return at(async function() {
			try {
				n.value = await vd.list();
			} catch (e) {
				let { status: t, message: n } = m(e);
				i.value = t === 403 && n ? n : S("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}), pn(() => {
			c.value = "";
		}), (t, m) => u.value ? B("", !0) : (k(), U("div", Cd, [
			(n.value ? n.value.allowed : !e.silent) ? (k(), U("p", wd, K(W(S)("rechnungswerk", "Ein KI-Werkzeug wie Claude Code oder Cursor arbeitet mit deinem Schlüssel in deinem Namen. Es sieht und darf genau das, was du in RechnungsWerk siehst und darfst. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1)) : B("", !0),
			i.value && !e.silent ? (k(), q(W(Q), {
				key: 1,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : B("", !0),
			n.value && !n.value.allowed ? (k(), q(W(Q), {
				key: 2,
				type: "info",
				text: W(S)("rechnungswerk", "Du hast keinen Zugriff mehr auf RechnungsWerk. Deine Schlüssel funktionieren deshalb nicht, würden aber wieder gelten, sobald du den Zugriff zurückbekommst. Hier kannst du sie widerrufen.")
			}, null, 8, ["text"])) : B("", !0),
			n.value?.allowed ? (k(), U(N, { key: 3 }, [
				n.value.licensed ? n.value.enabled ? B("", !0) : (k(), q(W(Q), {
					key: 1,
					type: "info",
					text: W(S)("rechnungswerk", "Der KI-Zugriff ist noch nicht eingeschaltet. Bitte deine Administration, ihn in der Verwaltung freizugeben.")
				}, null, 8, ["text"])) : (k(), q(W(Q), {
					key: 0,
					type: "info"
				}, {
					default: X(() => [L("p", null, K(W(S)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von KI-Werkzeugen ab.")), 1), V(Sd)]),
					_: 1
				})),
				L("div", Td, [L("label", Ed, K(W(S)("rechnungswerk", "Server-Adresse")), 1), L("div", Dd, [V(W(St), {
					id: "mcp-keys-url",
					modelValue: n.value.url,
					labelOutside: !0,
					label: W(S)("rechnungswerk", "Server-Adresse"),
					readonly: ""
				}, null, 8, ["modelValue", "label"]), V(W(J), {
					disabled: n.value.url === "",
					onClick: m[0] ||= (e) => W(yd)(n.value.url)
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Kopieren")), 1)]),
					_: 1
				}, 8, ["disabled"])])]),
				L("h4", Od, K(W(S)("rechnungswerk", "Neuen Schlüssel erzeugen")), 1),
				c.value === "" ? B("", !0) : (k(), q(W(Q), {
					key: 2,
					type: "success"
				}, {
					default: X(() => [L("p", null, K(W(S)("rechnungswerk", "Kopiere den Schlüssel jetzt. Er wird nur dieses eine Mal angezeigt.")), 1), L("div", kd, [
						V(W(St), {
							modelValue: c.value,
							labelOutside: !0,
							label: W(S)("rechnungswerk", "Neuer Schlüssel"),
							readonly: ""
						}, null, 8, ["modelValue", "label"]),
						V(W(J), { onClick: m[1] ||= (e) => W(yd)(c.value) }, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Kopieren")), 1)]),
							_: 1
						}),
						V(W(J), { onClick: m[2] ||= (e) => c.value = "" }, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Schließen")), 1)]),
							_: 1
						})
					])]),
					_: 1
				})),
				a.value ? (k(), q(W(Q), {
					key: 3,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : B("", !0),
				L("div", Ad, [L("label", jd, K(W(S)("rechnungswerk", "Name des Schlüssels")), 1), V(W(St), {
					id: "mcp-keys-name",
					modelValue: o.value,
					"onUpdate:modelValue": m[3] ||= (e) => o.value = e,
					class: "mcp-keys__name",
					labelOutside: !0,
					label: W(S)("rechnungswerk", "Name des Schlüssels"),
					placeholder: W(S)("rechnungswerk", "z. B. Claude Code auf dem Laptop"),
					maxlength: 64,
					disabled: r.value,
					onKeydown: Le(g, ["enter"])
				}, null, 8, [
					"modelValue",
					"label",
					"placeholder",
					"disabled"
				])]),
				V(W(nt), {
					modelValue: s.value,
					"onUpdate:modelValue": m[4] ||= (e) => s.value = e,
					type: "switch",
					disabled: r.value
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Nur lesen")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				L("p", Md, K(W(S)("rechnungswerk", "Das Werkzeug kann dann nichts ändern.")), 1),
				V(W(J), {
					variant: "primary",
					disabled: r.value || o.value.trim() === "",
					onClick: g
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Schlüssel erzeugen")), 1)]),
					_: 1
				}, 8, ["disabled"])
			], 64)) : B("", !0),
			n.value ? (k(), U(N, { key: 4 }, [L("h4", Nd, K(W(S)("rechnungswerk", "Deine Schlüssel")), 1), n.value.keys.length === 0 && n.value.allowed ? (k(), U("p", Pd, K(W(S)("rechnungswerk", "Du hast noch keinen Schlüssel.")), 1)) : n.value.keys.length > 0 ? (k(), U("div", Fd, [L("table", Id, [L("thead", null, [L("tr", null, [
				L("th", Ld, K(W(S)("rechnungswerk", "Name")), 1),
				L("th", Rd, K(W(S)("rechnungswerk", "Läuft ab")), 1),
				L("th", zd, K(W(S)("rechnungswerk", "Zuletzt benutzt")), 1),
				L("th", ef, [L("span", tf, K(W(S)("rechnungswerk", "Aktionen")), 1)])
			])]), L("tbody", null, [(k(!0), U(N, null, Y(n.value.keys, (e) => (k(), U("tr", { key: e.id }, [
				L("th", nf, [
					F(K(e.name) + " ", 1),
					L("span", rf, K(e.readOnly ? W(S)("rechnungswerk", "Nur lesen") : W(S)("rechnungswerk", "Lesen und schreiben")), 1),
					L("span", af, K(W(S)("rechnungswerk", "Erstellt")) + " " + K(W(bd)(e.createdAt)), 1)
				]),
				L("td", null, [e.expired ? (k(), U("span", of, K(W(S)("rechnungswerk", "Abgelaufen")), 1)) : (k(), U(N, { key: 1 }, [F(K(W(bd)(e.expiresAt)), 1)], 64))]),
				L("td", null, K(e.lastUsedAt === null ? W(S)("rechnungswerk", "Noch nie") : W(bd)(e.lastUsedAt)), 1),
				L("td", null, [V(W(J), {
					disabled: r.value,
					onClick: (t) => l.value = e
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])])
			]))), 128))])])])) : B("", !0)], 64)) : B("", !0),
			n.value?.allowed ? (k(), U(N, { key: 5 }, [
				L("p", sf, K(W(S)("rechnungswerk", "Höchstens {count} gültige Schlüssel gleichzeitig.", { count: String(n.value.maxKeys) })) + " " + K(W(S)("rechnungswerk", "Gültigkeit eines neuen Schlüssels in Tagen: {days}", { days: String(n.value.keyDays) })), 1),
				L("h4", cf, K(W(S)("rechnungswerk", "Werkzeug einrichten")), 1),
				L("p", lf, K(W(S)("rechnungswerk", "Ersetze {placeholder} durch den Schlüssel, den du oben erzeugt hast.", { placeholder: d.value })), 1),
				m[7] ||= L("h5", { class: "mcp-keys__tool" }, " Claude Code ", -1),
				L("pre", uf, K(f.value), 1),
				m[8] ||= L("h5", { class: "mcp-keys__tool" }, " Cursor (~/.cursor/mcp.json) ", -1),
				L("pre", df, K(p.value), 1),
				m[9] ||= L("h5", { class: "mcp-keys__tool" }, " claude.ai ", -1),
				L("p", ff, K(W(S)("rechnungswerk", "claude.ai verbindet sich ohne Schlüssel über die Anmeldung mit deinem Nextcloud-Konto, wenn deine Administration das eingerichtet hat.")), 1)
			], 64)) : B("", !0),
			V(W(et), {
				open: l.value !== null,
				name: W(S)("rechnungswerk", "Schlüssel widerrufen?"),
				size: "normal",
				"onUpdate:open": m[6] ||= (e) => l.value = null
			}, {
				actions: X(() => [V(W(J), {
					disabled: r.value,
					onClick: m[5] ||= (e) => l.value = null
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}, 8, ["disabled"]), V(W(J), {
					variant: "error",
					disabled: r.value,
					onClick: _
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				default: X(() => [l.value === null ? B("", !0) : (k(), U("p", pf, K(W(S)("rechnungswerk", "Schlüssel „{name}“ widerrufen? Werkzeuge mit diesem Schlüssel verlieren sofort den Zugriff.", { name: l.value.name })), 1))]),
				_: 1
			}, 8, ["open", "name"])
		]));
	}
}), [["__scopeId", "data-v-6b78d99f"]]), 
// src/api/permissions.ts
hf = () => Nc("/permission-info"), gf = () => Nc("/permissions"), _f = (e) => Ic("/permissions", e), vf = (e) => Nc(`/principals/search?query=${encodeURIComponent(e)}`), 
// src/stores/permissionStore.ts
yf = ur("permissions", () => {
	let e = M(null), t = M(!1);
	return {
		info: e,
		loaded: t,
		fetch: async function() {
			try {
				e.value = await hf();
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
function bf() {
	return a("rechnungswerk", "sepaEnabled", !1) === !0;
}
function xf() {
	return a("rechnungswerk", "sepaOpenBatches", !1) === !0;
}
function Sf() {
	return a("rechnungswerk", "recurringEnabled", !1) === !0;
}
function Cf() {
	return a("rechnungswerk", "companiesEnabled", !1) === !0;
}
function wf() {
	return a("rechnungswerk", "progressInvoicesEnabled", !1) === !0;
}
// src/App.vue?vue&type=script&setup=true&lang.ts
var Tf = { class: "rw-no-access-keys" }, 
// src/App.vue
Ef = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "App",
	setup(e) {
		let t = yf(), n = x(() => t.info?.hasAccess ?? !1), r = bf(), i = x(() => t.info?.isAdmin ?? !1), a = M(null);
		function o(e) {
			e?.preventDefault(), a.value?.openArchive();
		}
		let s = M(!1), c = M(!1);
		async function l() {
			c.value = !1;
			try {
				await cl(), s.value = !0;
			} catch {
				c.value = !0;
			}
		}
		return at(async () => {
			await t.fetch(), n.value && await l();
		}), (e, u) => {
			let d = p("router-view");
			return k(), q(W(da), { appName: "rechnungswerk" }, {
				default: X(() => [!W(t).loaded || n.value && !s.value && !c.value ? (k(), q(W(Do), { key: 0 }, {
					default: X(() => [V(W(Ce), {
						class: "rw-app-loading",
						size: 44
					})]),
					_: 1
				})) : n.value ? c.value ? (k(), q(W(Do), { key: 2 }, {
					default: X(() => [V(W(xe), { name: W(S)("rechnungswerk", "Laden fehlgeschlagen") }, {
						icon: X(() => [V(sc, { size: 20 })]),
						action: X(() => [V(W(J), { onClick: l }, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Erneut versuchen")), 1)]),
							_: 1
						})]),
						_: 1
					}, 8, ["name"])]),
					_: 1
				})) : (k(), U(N, { key: 3 }, [
					V(W(ya), null, {
						footer: X(() => [
							V(W(mo), {
								name: W(S)("rechnungswerk", "Protokoll"),
								to: { name: "audit" }
							}, {
								icon: X(() => [V(nc, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							V(W(mo), {
								name: W(S)("rechnungswerk", "Neuerungen"),
								onClick: o
							}, {
								icon: X(() => [V(_s, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							V(W(mo), {
								name: W(S)("rechnungswerk", "Einstellungen"),
								to: { name: "my-contact" }
							}, {
								icon: X(() => [V(Ms, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							i.value ? (k(), q(W(mo), {
								key: 0,
								name: W(S)("rechnungswerk", "Verwaltung"),
								to: { name: "settings" }
							}, {
								icon: X(() => [V(Ls, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : B("", !0),
							V(nd)
						]),
						default: X(() => [
							V(Dl, { isAdmin: i.value }, null, 8, ["isAdmin"]),
							V(W(mo), {
								name: W(S)("rechnungswerk", "Rechnungen"),
								to: { name: "invoices" }
							}, {
								icon: X(() => [V(Mo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							V(W(mo), {
								name: W(S)("rechnungswerk", "Aufträge"),
								to: { name: "orders" }
							}, {
								icon: X(() => [V(Sc, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							W(r) || W(xf)() ? (k(), q(W(mo), {
								key: 0,
								name: W(S)("rechnungswerk", "Lastschriften"),
								to: { name: "sepa-batches" }
							}, {
								icon: X(() => [V(_c, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : B("", !0),
							V(W(mo), {
								name: W(S)("rechnungswerk", "Serienrechnungen"),
								to: { name: "recurring" }
							}, {
								icon: X(() => [V(Dc, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							V(W(mo), {
								name: W(S)("rechnungswerk", "Angebote"),
								to: { name: "quotes" }
							}, {
								icon: X(() => [V(Lo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							V(W(mo), {
								name: W(S)("rechnungswerk", "Kunden"),
								to: { name: "customers" }
							}, {
								icon: X(() => [V(ns, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							V(W(mo), {
								name: W(S)("rechnungswerk", "Produkte"),
								to: { name: "products" }
							}, {
								icon: X(() => [V(ss, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							V(W(mo), {
								name: W(S)("rechnungswerk", "Textbausteine"),
								to: { name: "text-snippets" }
							}, {
								icon: X(() => [V(fs, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							V(W(mo), {
								name: W(S)("rechnungswerk", "Auswertung"),
								to: { name: "reports" }
							}, {
								icon: X(() => [V(Ss, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							V(W(mo), {
								name: W(S)("rechnungswerk", "E-Rechnung prüfen"),
								to: { name: "einvoice-check" }
							}, {
								icon: X(() => [V(Ds, { size: 20 })]),
								_: 1
							}, 8, ["name"])
						]),
						_: 1
					}),
					V(W(Do), null, {
						default: X(() => [(k(), q(d, { key: W(rl) }))]),
						_: 1
					}),
					V(Iu, {
						ref_key: "whatsNew",
						ref: a
					}, null, 512)
				], 64)) : (k(), q(W(Do), { key: 1 }, {
					default: X(() => [V(W(xe), {
						name: W(S)("rechnungswerk", "Kein Zugriff"),
						description: W(S)("rechnungswerk", "Du bist für RechnungsWerk nicht freigeschaltet. Wende dich an einen Administrator.")
					}, {
						icon: X(() => [V(fc, { size: 20 })]),
						action: X(() => [L("div", Tf, [V(mf, { silent: "" })])]),
						_: 1
					}, 8, ["name", "description"])]),
					_: 1
				}))]),
				_: 1
			});
		};
	}
}), [["__scopeId", "data-v-d0dd1544"]]), 
// node_modules/vue-material-design-icons/InformationOutline.vue
Df = {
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
}, Of = ["aria-hidden", "aria-label"], kf = [
	"fill",
	"width",
	"height"
], Af = { key: 0 }, jf = /*#__PURE__*/ Z(Df, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon information-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", Af, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z" }, null, -1)], 8, kf))], 16, Of);
}]]), 
// src/components/InfoIcon.vue?vue&type=script&setup=true&lang.ts
Mf = { class: "info-icon-wrapper" }, Nf = {
	class: "info-popup",
	tabindex: "0"
}, 
// src/components/InfoIcon.vue
Pf = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "InfoIcon",
	setup(e) {
		return (e, t) => (k(), U("span", Mf, [V(W(l), {
			popupRole: "tooltip",
			noFocusTrap: ""
		}, {
			trigger: X(() => [V(jf, {
				class: "info-icon",
				size: 14,
				tabindex: "0"
			})]),
			default: X(() => [L("div", Nf, [we(e.$slots, "default", {}, void 0, !0)])]),
			_: 3
		})]));
	}
}), [["__scopeId", "data-v-6c57a620"]]);
function Ff(e, t, n) {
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
function If(e) {
	return e == null || String(e).trim() === "" ? "1" : Ff(e, 3, 9);
}
function Lf(e) {
	return e == null || String(e).trim() === "" ? "0" : Ff(e, 4, 9);
}
function Rf(e) {
	if (e === null) return "";
	let [t, n] = e.split("."), r = t.startsWith("-") ? "-" : "";
	return r + (r ? t.slice(1) : t).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (n ? "," + n : "");
}
function zf(e) {
	if (e == null) return "";
	let t = String(e).trim();
	if (t === "") return "";
	if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(t)) return t;
	let n = t.startsWith("-");
	(n || t.startsWith("+")) && (t = t.slice(1));
	let [r, i = ""] = t.split("."), a = r.replace(/^0+/, "") || "0", o = i.replace(/0+$/, "");
	return Rf((n && (a !== "0" || o !== "") ? "-" : "") + a + (o === "" ? "" : "." + o));
}
// src/utils/advance.ts
function ep(e) {
	let t = Ff(e, 2, 9);
	return t === null ? null : Math.round(Number(t) * 100);
}
function tp(e) {
	let [t, n] = (e / 100).toFixed(2).split(".");
	return `${t.replace(/\B(?=(\d{3})+(?!\d))/g, ".")},${n}`;
}
function np(e, t) {
	let n = Ff(e, 2, 3);
	return n === null ? "" : tp(Math.round(t * Math.round(Number(n) * 100) / 1e4));
}
function rp(e, t) {
	let n = ep(e);
	return n === null || t <= 0 ? "" : zf((n / t * 100).toFixed(2));
}
// src/utils/money.ts
function ip(e) {
	return e == null ? "" : Rf((e / 1e4).toFixed(4).replace(/(\.\d\d)(\d*?)0+$/, "$1$2"));
}
function ap(e) {
	let t = Lf(e);
	return t === null ? 0 : Math.round(Number.parseFloat(t) * 1e4);
}
function op(e) {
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
function sp(e) {
	let t = e / 100;
	return `${Number.isInteger(t) ? t : t.toFixed(1).replace(".", ",")} %`;
}
function cp(e) {
	let t = e.trim().replace(",", ".");
	return t === "" || !/^\d{1,2}(\.\d)?$/.test(t) ? null : Math.round(Number(t) * 100);
}
// src/components/AdvancePaymentDialog.vue?vue&type=script&setup=true&lang.ts
var lp = { class: "rw-form-row rw-payment-fields" }, up = {
	key: 0,
	class: "rw-field"
}, dp = { class: "rw-field" }, fp = {
	key: 0,
	class: "rw-hint"
}, 
// src/components/AdvancePaymentDialog.vue
pp = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "AdvancePaymentDialog",
	props: {
		invoice: {},
		today: {},
		error: {}
	},
	emits: ["close", "confirm"],
	setup(e, { emit: t }) {
		let n = e, r = t, a = x(() => n.invoice?.billingKind === "partial"), o = M(""), s = M(""), c = M("");
		E([o, s], () => {
			c.value = "";
		}), E(() => n.invoice, (e) => {
			e && (o.value = tp(e.receivedCents ?? e.totalCents), s.value = n.today, c.value = "");
		}, { immediate: !0 });
		function l() {
			let e = ep(o.value);
			a.value && (e === null || e < 1 || e > (n.invoice?.totalCents ?? 0)) ? c.value = S("rechnungswerk", "Der Betrag muss über 0 € liegen und darf nicht höher sein als die Rechnung.") : s.value === "" ? c.value = S("rechnungswerk", "Bitte das Datum des Zahlungseingangs angeben.") : (c.value = "", r("confirm", a.value ? {
				date: s.value,
				received: o.value
			} : { date: s.value }));
		}
		return (t, n) => (k(), q(Tl, {
			open: e.invoice !== null,
			name: W(S)("rechnungswerk", "Zahlung erfassen"),
			message: W(S)("rechnungswerk", "Zahlung zu Rechnung {number}", { number: e.invoice?.number ?? "" }),
			confirmLabel: W(S)("rechnungswerk", "Speichern"),
			onClose: n[2] ||= (e) => r("close"),
			onConfirm: l
		}, {
			default: X(() => [
				L("div", lp, [a.value ? (k(), U("label", up, [L("span", null, K(W(S)("rechnungswerk", "Erhaltener Betrag in Euro")), 1), i(L("input", {
					"onUpdate:modelValue": n[0] ||= (e) => o.value = e,
					class: "rw-input num",
					type: "text",
					inputmode: "decimal",
					"data-test": "payment-received"
				}, null, 512), [[H, o.value]])])) : B("", !0), L("label", dp, [L("span", null, K(W(S)("rechnungswerk", "Eingegangen am")), 1), i(L("input", {
					"onUpdate:modelValue": n[1] ||= (e) => s.value = e,
					class: "rw-input",
					type: "date",
					"data-test": "payment-date"
				}, null, 512), [[H, s.value]])])]),
				a.value ? (k(), U("p", fp, K(W(S)("rechnungswerk", "Berechnet: {amount}. Kam weniger an, wird in der Schlussrechnung nur dieser Betrag abgezogen.", { amount: W($)(e.invoice?.totalCents) })), 1)) : B("", !0),
				c.value || e.error ? (k(), q(W(Q), {
					key: 1,
					type: "error",
					text: c.value || e.error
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
}), [["__scopeId", "data-v-435a4889"]]), 
// src/components/DebitStatusChip.vue
mp = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "DebitStatusChip",
	props: {
		status: {},
		paid: { type: Boolean },
		cancelled: { type: Boolean }
	},
	setup(e) {
		let t = e, n = x(() => t.status === "scheduled" ? S("rechnungswerk", "Lastschrift eingeplant") : t.status === "submitted" ? S("rechnungswerk", "Lastschrift eingereicht") : S("rechnungswerk", "Rücklastschrift"));
		return (t, r) => e.status && !e.cancelled ? (k(), U("span", {
			key: 0,
			class: R([
				"rw-pill",
				"rw-debit-chip",
				e.status === "returned" && e.paid ? "rw-debit-chip--settled" : `rw-debit-chip--${e.status}`
			])
		}, K(n.value), 3)) : B("", !0);
	}
}), [["__scopeId", "data-v-e26971ad"]]), 
// node_modules/vue-material-design-icons/Plus.vue
hp = {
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
}, gp = ["aria-hidden", "aria-label"], _p = [
	"fill",
	"width",
	"height"
], vp = { key: 0 }, yp = /*#__PURE__*/ Z(hp, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon plus-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", vp, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" }, null, -1)], 8, _p))], 16, gp);
}]]), 
// node_modules/vue-material-design-icons/Download.vue
bp = {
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
}, xp = ["aria-hidden", "aria-label"], Sp = [
	"fill",
	"width",
	"height"
], Cp = { key: 0 }, wp = /*#__PURE__*/ Z(bp, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon download-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", Cp, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z" }, null, -1)], 8, Sp))], 16, xp);
}]]), 
// node_modules/vue-material-design-icons/ContentCopy.vue
Tp = {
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
}, Ep = ["aria-hidden", "aria-label"], Dp = [
	"fill",
	"width",
	"height"
], Op = { key: 0 }, kp = /*#__PURE__*/ Z(Tp, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon content-copy-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", Op, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z" }, null, -1)], 8, Dp))], 16, Ep);
}]]), 
// node_modules/vue-material-design-icons/PencilOutline.vue
Ap = {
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
}, jp = ["aria-hidden", "aria-label"], Mp = [
	"fill",
	"width",
	"height"
], Np = { key: 0 }, Pp = /*#__PURE__*/ Z(Ap, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon pencil-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", Np, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z" }, null, -1)], 8, Mp))], 16, jp);
}]]), 
// node_modules/vue-material-design-icons/CloseCircle.vue
Fp = {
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
}, Ip = ["aria-hidden", "aria-label"], Lp = [
	"fill",
	"width",
	"height"
], Rp = { key: 0 }, zp = /*#__PURE__*/ Z(Fp, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon close-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", Rp, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z" }, null, -1)], 8, Lp))], 16, Ip);
}]]), 
// node_modules/vue-material-design-icons/CheckCircle.vue
em = {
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
}, tm = ["aria-hidden", "aria-label"], nm = [
	"fill",
	"width",
	"height"
], rm = { key: 0 }, im = /*#__PURE__*/ Z(em, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon check-circle-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", rm, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" }, null, -1)], 8, nm))], 16, tm);
}]]), 
// node_modules/vue-material-design-icons/ClockOutline.vue
am = {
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
}, om = ["aria-hidden", "aria-label"], sm = [
	"fill",
	"width",
	"height"
], cm = { key: 0 }, lm = /*#__PURE__*/ Z(am, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon clock-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", cm, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z" }, null, -1)], 8, sm))], 16, om);
}]]), 
// node_modules/vue-material-design-icons/HelpCircleOutline.vue
um = {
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
}, dm = ["aria-hidden", "aria-label"], fm = [
	"fill",
	"width",
	"height"
], pm = { key: 0 }, mm = /*#__PURE__*/ Z(um, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon help-circle-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", pm, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z" }, null, -1)], 8, fm))], 16, dm);
}]]), 
// node_modules/vue-material-design-icons/CheckboxBlankOutline.vue
hm = {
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
}, gm = ["aria-hidden", "aria-label"], _m = [
	"fill",
	"width",
	"height"
], vm = { key: 0 }, ym = /*#__PURE__*/ Z(hm, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon checkbox-blank-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", vm, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,5V19H5V5H19Z" }, null, -1)], 8, _m))], 16, gm);
}]]), 
// node_modules/vue-material-design-icons/CheckboxMarked.vue
bm = {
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
}, xm = ["aria-hidden", "aria-label"], Sm = [
	"fill",
	"width",
	"height"
], Cm = { key: 0 }, wm = /*#__PURE__*/ Z(bm, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon checkbox-marked-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", Cm, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M10,17L5,12L6.41,10.58L10,14.17L17.59,6.58L19,8M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, Sm))], 16, xm);
}]]), 
// node_modules/vue-material-design-icons/Check.vue
Tm = {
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
}, Em = ["aria-hidden", "aria-label"], Dm = [
	"fill",
	"width",
	"height"
], Om = { key: 0 }, km = /*#__PURE__*/ Z(Tm, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon check-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", Om, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" }, null, -1)], 8, Dm))], 16, Em);
}]]), 
// node_modules/vue-material-design-icons/Close.vue
Am = {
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
}, jm = ["aria-hidden", "aria-label"], Mm = [
	"fill",
	"width",
	"height"
], Nm = { key: 0 }, Pm = /*#__PURE__*/ Z(Am, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon close-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", Nm, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" }, null, -1)], 8, Mm))], 16, jm);
}]]), 
// src/api/invoices.ts
Fm = () => pl("/invoices"), Im = (e) => Pc(`/invoices/${e}/cancel`, {}), Lm = (e, t, n) => Pc(`/invoices/${e}/pay`, {
	...t ? { date: t } : {},
	...n ? { received: n } : {}
}), Rm = (e) => Pc(`/invoices/${e}/unpay`, {}), zm = (e) => {
	let t = document.createElement("a");
	t.href = ((e) => jc(`/invoices/${e}/pdf`))(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, eh = (e, t) => Pc(`/invoices/${e}/send`, t), th = (e) => Pc(`/invoices/${e}/datev`, {}), 
// src/stores/invoiceStore.ts
nh = ur("invoice", () => {
	let e = M([]), t = M(!1);
	E(nl, () => {
		e.value = [];
	}, { flush: "sync" });
	async function n() {
		t.value = !0;
		try {
			e.value = await Fm();
		} finally {
			t.value = !1;
		}
	}
	return {
		invoices: e,
		loading: t,
		fetchAll: n,
		get: (e) => ((e) => Nc(`/invoices/${e}`))(e),
		create: async function(e) {
			let t = await ((e) => Pc("/invoices", { data: fl(e) }))(e);
			return await n(), t;
		},
		update: async function(e, t) {
			let r = await Fc(`/invoices/${e}`, { data: t });
			return await n(), r;
		},
		remove: async function(t) {
			await ((e) => Lc(`/invoices/${e}`))(t), e.value = e.value.filter((e) => e.id !== t);
		},
		commit: async function(e) {
			let t = await ((e) => Pc(`/invoices/${e}/commit`, {}))(e);
			return await n(), t;
		},
		cancel: async function(e) {
			let t = await Im(e);
			return await n(), t;
		},
		duplicate: async function(e) {
			let t = await ((e) => Pc(`/invoices/${e}/duplicate`, {}))(e);
			return await n(), t;
		},
		markPaid: async function(e, t, r) {
			let i = await Lm(e, t, r);
			return await n(), i;
		},
		markUnpaid: async function(e) {
			let t = await Rm(e);
			return await n(), t;
		}
	};
}), 
// src/types/api.ts
rh = [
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
], ih = {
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
}, ah = [
	1900,
	700,
	0
], oh = "Gem. § 19 UStG enthält der Rechnungsbetrag keine Umsatzsteuer.", sh = {
	invoice: "Rechnung",
	quote: "Angebot"
}, ch = {
	opening: "Anrede & Einleitung",
	closing: "Schlusstext"
}, lh = {
	draft: "Entwurf",
	committed: "Festgeschrieben",
	cancelled: "Storniert"
}, uh = {
	invoice: "Rechnung",
	cancellation: "Storno",
	quote: "Angebot",
	recurring_template: "Serienvorlage",
	order: "Auftrag"
}, dh = {
	draft: "Entwurf",
	open: "Offen",
	expired: "Abgelaufen",
	accepted: "Angenommen",
	rejected: "Abgelehnt",
	converted: "Übernommen",
	superseded: "Revidiert"
}, fh = [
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
ph = (e) => Pc("/smtp/test", fl(e)), mh = () => pl("/settings"), hh = (e) => Ic(dl("/settings"), { data: e }), gh = (e) => Ic(dl("/settings/logo"), { path: e }), _h = () => Lc(dl("/settings/logo")), vh = (e) => Ic(dl("/settings/archive-folder"), { path: e }), yh = () => Lc(dl("/settings/archive-folder")), 
// src/stores/settingsStore.ts
bh = ur("settings", () => {
	let e = M(null), t = M(!1), n = M(!1), r = x(() => {
		let t = e.value?.taxRates;
		return Array.isArray(t) && t.length > 0 ? t : ah.map((e) => ({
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
				e.value = await mh();
			} finally {
				t.value = !1;
			}
		},
		save: async function(t) {
			n.value = !0;
			try {
				let n = nl.value, r = await hh(t);
				return n === nl.value && (e.value = r), r;
			} finally {
				n.value = !1;
			}
		}
	};
}), 
// src/views/InvoicesView.vue?vue&type=script&setup=true&lang.ts
xh = { class: "rw-view" }, Sh = { class: "rw-view__head" }, Ch = { key: 2 }, wh = { class: "rw-filterbar" }, Th = ["onClick"], Eh = { class: "rw-chip__n" }, Dh = {
	key: 0,
	class: "rw-chip rw-chip--sum"
}, Oh = { class: "rw-table-wrap" }, kh = { class: "rw-table" }, Ah = { class: "rw-th-info" }, jh = { class: "rw-info-popup" }, Mh = { class: "rw-info-popup__hint" }, Nh = { class: "rw-info-popup__group" }, Ph = { class: "rw-legend__label" }, Fh = { class: "rw-legend__item" }, Ih = { class: "rw-legend__item" }, Lh = { class: "rw-legend__item" }, Rh = {
	key: 0,
	class: "rw-info-popup__group"
}, zh = { class: "rw-legend__label" }, eg = { class: "rw-legend__item" }, tg = { class: "rw-legend__item" }, ng = { class: "rw-legend__item" }, rg = { class: "rw-legend__item" }, ig = { class: "rw-legend__item" }, ag = { class: "num" }, og = { class: "rw-col-paid" }, sg = ["onClick"], cg = { class: "rw-status-cell" }, lg = { class: "rw-nowrap" }, ug = {
	key: 0,
	class: "rw-pill"
}, dg = {
	key: 1,
	class: "rw-pill"
}, fg = { class: "num" }, pg = ["aria-label", "onKeyup"], mg = ["title", "onClick"], hg = { class: "rw-col-paid" }, gg = [
	"aria-label",
	"title",
	"onClick"
], _g = { class: "rw-col-actions" }, vg = { class: "rw-actions" }, yg = 864e5, bg = /*@__PURE__*/ G({
	__name: "InvoicesView",
	setup(e) {
		let t = ki(), n = nh(), r = bh(), a = M(""), o = x(() => !!r.settings?.imapHost), s = x(() => n.invoices.some((e) => !!e.datevStatus)), c = x(() => o.value || s.value), l = [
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
		], d = M("all"), f = (e) => e.paymentStatus === "unpaid" || e.paymentStatus === "overdue", p = x(() => {
			let e = {
				all: n.invoices.length,
				open: 0,
				overdue: 0,
				paid: 0
			};
			for (let t of n.invoices) f(t) && e.open++, t.paymentStatus === "overdue" && e.overdue++, t.paymentStatus === "paid" && e.paid++;
			return e;
		}), m = x(() => n.invoices.reduce((e, t) => e + (f(t) ? t.totalCents : 0), 0)), h = x(() => {
			switch (d.value) {
				case "open": return n.invoices.filter(f);
				case "overdue": return n.invoices.filter((e) => e.paymentStatus === "overdue");
				case "paid": return n.invoices.filter((e) => e.paymentStatus === "paid");
				default: return n.invoices;
			}
		});
		function g(e) {
			return e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e);
		}
		function _(e) {
			return e ? g(e).toLocaleDateString(void 0, {
				day: "numeric",
				month: "numeric"
			}) : "";
		}
		function v(e) {
			if (e.paymentStatus === "paid") return e.receivedCents !== null && e.paidAt ? S("rechnungswerk", "{amount} erhalten am {date}", {
				amount: $(e.receivedCents),
				date: _(e.paidAt)
			}) : e.paidAt ? S("rechnungswerk", "bezahlt am {date}", { date: _(e.paidAt) }) : S("rechnungswerk", "bezahlt");
			if (!e.dueDate) return "";
			let t = function(e) {
				let t = g(e);
				t.setHours(0, 0, 0, 0);
				let n = /* @__PURE__ */ new Date();
				return n.setHours(0, 0, 0, 0), Math.round((t.getTime() - n.getTime()) / yg);
			}(e.dueDate);
			if (e.paymentStatus === "overdue") {
				let e = -t;
				return e === 1 ? S("rechnungswerk", "1 Tag überfällig") : S("rechnungswerk", "{days} Tage überfällig", { days: String(e) });
			}
			return e.paymentStatus === "unpaid" ? t <= 0 ? S("rechnungswerk", "fällig heute") : t === 1 ? S("rechnungswerk", "fällig morgen ({date})", { date: _(e.dueDate) }) : S("rechnungswerk", "fällig in {days} Tagen ({date})", {
				days: String(t),
				date: _(e.dueDate)
			}) : "";
		}
		let ee = M(null), y = M(""), b = M(null);
		async function te(e) {
			if (ee.value) try {
				await n.markPaid(ee.value.id, e.date, e.received), ee.value = null;
			} catch (e) {
				y.value = e.message ?? S("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden");
			}
		}
		async function ne() {
			let e = b.value;
			b.value = null, e && await ie(e);
		}
		async function re(e) {
			e.billingKind === "partial" ? e.paymentStatus === "paid" ? b.value = e : (y.value = "", ee.value = e) : await ie(e);
		}
		async function ie(e) {
			a.value = "";
			try {
				e.paymentStatus === "paid" ? await n.markUnpaid(e.id) : await n.markPaid(e.id);
			} catch (e) {
				a.value = e.message ?? S("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden");
			}
		}
		let C = M(null), w = M("");
		function T() {
			C.value = null;
		}
		async function ae(e) {
			if (!w.value) T();
			else {
				a.value = "";
				try {
					await n.markPaid(e.id, w.value), C.value = null;
				} catch (e) {
					a.value = e.message ?? S("rechnungswerk", "Zahldatum konnte nicht geändert werden");
				}
			}
		}
		let oe = {
			draft: Pp,
			committed: fc,
			cancelled: zp
		}, E = {
			pending: lm,
			confirmed: im,
			unknown: mm,
			failed: zp,
			send_failed: sc,
			sending: mm
		}, se = (e) => e ? E[e] ?? null : null, ce = {
			pending: S("rechnungswerk", "An DATEV gesendet – Bestätigung ausstehend"),
			confirmed: S("rechnungswerk", "Von DATEV bestätigt (Beleg angenommen)"),
			unknown: S("rechnungswerk", "DATEV-Antwort prüfen"),
			failed: S("rechnungswerk", "Von DATEV abgelehnt"),
			send_failed: S("rechnungswerk", "Nicht an DATEV gesendet, im Editor nachsenden"),
			sending: S("rechnungswerk", "DATEV-Versand unklar, nach 20 Minuten im Editor erneut senden")
		}, le = (e) => S("rechnungswerk", uh[e] ?? e);
		at(() => {
			n.fetchAll().catch((e) => {
				a.value = e.message ?? S("rechnungswerk", "Laden fehlgeschlagen");
			}), r.fetch().catch(() => {});
		});
		function ue() {
			t.push({ name: "invoice-new" });
		}
		async function de(e) {
			a.value = "";
			try {
				let r = await n.duplicate(e);
				r.warnings?.includes("DIRECT_DEBIT_RESET_TO_TRANSFER") && yt(S("rechnungswerk", "Die Kopie wird per Überweisung bezahlt: Das Mandat der Vorlage ist nicht mehr verwendbar.")), t.push({
					name: "invoice-detail",
					params: { id: String(r.id) }
				});
			} catch (e) {
				a.value = e.message ?? S("rechnungswerk", "Duplizieren fehlgeschlagen");
			}
		}
		return (e, o) => {
			let s = u("tooltip");
			return k(), U("div", xh, [
				L("div", Sh, [L("h2", null, K(W(S)("rechnungswerk", "Rechnungen")), 1), V(W(J), {
					variant: "primary",
					onClick: ue
				}, {
					icon: X(() => [V(yp, { size: 20 })]),
					default: X(() => [F(" " + K(W(S)("rechnungswerk", "Neue Rechnung")), 1)]),
					_: 1
				})]),
				a.value ? (k(), q(W(Q), {
					key: 0,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : B("", !0),
				!W(n).loading && W(n).invoices.length === 0 ? (k(), q(W(xe), {
					key: 1,
					name: W(S)("rechnungswerk", "Noch keine Rechnungen"),
					description: W(S)("rechnungswerk", "Lege deine erste Rechnung an.")
				}, {
					icon: X(() => [V(Mo, { size: 20 })]),
					_: 1
				}, 8, ["name", "description"])) : W(n).invoices.length > 0 ? (k(), U("div", Ch, [L("div", wh, [(k(), U(N, null, Y(l, (e) => L("button", {
					key: e.key,
					class: R(["rw-chip", {
						"rw-chip--active": d.value === e.key,
						"rw-chip--overdue": e.key === "overdue"
					}]),
					onClick: (t) => d.value = e.key
				}, [F(K(W(S)("rechnungswerk", e.label)) + " ", 1), L("span", Eh, K(p.value[e.key]), 1)], 10, Th)), 64)), m.value > 0 ? (k(), U("span", Dh, [F(K(W(S)("rechnungswerk", "Offen gesamt:")) + " ", 1), L("strong", null, K(W($)(m.value)), 1)])) : B("", !0)]), L("div", Oh, [L("table", kh, [L("thead", null, [L("tr", null, [
					L("th", null, [L("span", Ah, [F(K(W(S)("rechnungswerk", "Status")) + " ", 1), V(Pf, null, {
						default: X(() => [L("div", jh, [
							L("p", Mh, K(W(S)("rechnungswerk", "Pro Zeile: links der Rechnungsstatus, rechts (falls vorhanden) der DATEV-Status.")), 1),
							L("div", Nh, [
								L("span", Ph, K(W(S)("rechnungswerk", "Rechnung")), 1),
								L("span", Fh, [V(fc, {
									size: 16,
									class: "rw-sicon rw-sicon--committed"
								}), F(" " + K(W(S)("rechnungswerk", "Festgeschrieben")), 1)]),
								L("span", Ih, [V(Pp, {
									size: 16,
									class: "rw-sicon rw-sicon--draft"
								}), F(" " + K(W(S)("rechnungswerk", "Entwurf")), 1)]),
								L("span", Lh, [V(zp, {
									size: 16,
									class: "rw-sicon rw-sicon--cancelled"
								}), F(" " + K(W(S)("rechnungswerk", "Storniert")), 1)])
							]),
							c.value ? (k(), U("div", Rh, [
								L("span", zh, K(W(S)("rechnungswerk", "DATEV-Übergabe")), 1),
								L("span", eg, [V(im, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-confirmed"
								}), F(" " + K(W(S)("rechnungswerk", "bestätigt")), 1)]),
								L("span", tg, [V(lm, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-pending"
								}), F(" " + K(W(S)("rechnungswerk", "gesendet")), 1)]),
								L("span", ng, [V(mm, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-unknown"
								}), F(" " + K(W(S)("rechnungswerk", "Antwort prüfen")), 1)]),
								L("span", rg, [V(sc, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-send_failed"
								}), F(" " + K(W(S)("rechnungswerk", "nicht gesendet")), 1)]),
								L("span", ig, [V(mm, {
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
					L("th", ag, K(W(S)("rechnungswerk", "Brutto")), 1),
					L("th", og, K(W(S)("rechnungswerk", "Bezahlt")), 1),
					o[4] ||= L("th", { class: "rw-col-actions" }, null, -1)
				])]), L("tbody", null, [(k(!0), U(N, null, Y(h.value, (e) => {
					var n;
					return k(), U("tr", {
						key: e.id,
						class: R(["rw-row-clickable", { "rw-row--overdue": e.paymentStatus === "overdue" }]),
						onClick: (n) => function(e) {
							t.push({
								name: "invoice-detail",
								params: { id: String(e) }
							});
						}(e.id)
					}, [
						L("td", null, [L("span", cg, [(k(), q(fe(((e) => oe[e] ?? Mo)(e.status)), {
							size: 20,
							class: R(["rw-sicon", `rw-sicon--${e.status}`]),
							title: ((e) => S("rechnungswerk", lh[e] ?? e))(e.status)
						}, null, 8, ["class", "title"])), c.value && e.datevStatus && se(e.datevStatus) ? (k(), q(fe(se(e.datevStatus)), {
							key: 0,
							size: 18,
							class: R(["rw-sicon", `rw-sicon--datev-${e.datevStatus}`]),
							title: ((e) => ce[e] ?? "")(e.datevStatus)
						}, null, 8, ["class", "title"])) : B("", !0)])]),
						L("td", lg, [
							F(K(e.number ?? W(S)("rechnungswerk", "(Entwurf)")) + " ", 1),
							e.invoiceType === "invoice" ? B("", !0) : i((k(), U("span", ug, [F(K(le(e.invoiceType)), 1)])), [[s, e.relatedNumber ? S("rechnungswerk", "{type} zu Rechnung {number}", {
								type: le(e.invoiceType),
								number: e.relatedNumber
							}) : le(e.invoiceType)]]),
							e.billingKind ? i((k(), U("span", dg, [F(K(e.billingKind === "final" ? W(S)("rechnungswerk", "Schlussrechnung") : W(S)("rechnungswerk", "Abschlag")), 1)])), [[s, e.orderTitle ?? ""]]) : B("", !0),
							V(mp, {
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
						L("td", null, K((n = e.issueDate ?? e.createdAt) ? new Date(n).toLocaleDateString() : "—"), 1),
						L("td", fg, [L("span", { class: R(e.paymentStatus === "overdue" ? "rw-amt-overdue" : e.paymentStatus === "paid" ? "rw-amt-paid" : "") }, K(W($)(e.totalCents)), 3), C.value === e.id ? (k(), U("div", {
							key: 0,
							class: "rw-paid-edit",
							onClick: o[1] ||= j(() => {}, ["stop"])
						}, [
							i(L("input", {
								"onUpdate:modelValue": o[0] ||= (e) => w.value = e,
								type: "date",
								class: "rw-input rw-paid-input",
								"aria-label": W(S)("rechnungswerk", "Zahldatum"),
								onKeyup: [Le((t) => ae(e), ["enter"]), Le(T, ["esc"])]
							}, null, 40, pg), [[H, w.value]]),
							V(W(J), {
								variant: "primary",
								"aria-label": W(S)("rechnungswerk", "Zahldatum speichern"),
								title: W(S)("rechnungswerk", "Zahldatum speichern"),
								onClick: j((t) => ae(e), ["stop"])
							}, {
								icon: X(() => [V(km, { size: 18 })]),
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
								icon: X(() => [V(Pm, { size: 18 })]),
								_: 1
							}, 8, ["aria-label", "title"])
						])) : e.paymentStatus === "paid" ? (k(), U("button", {
							key: 1,
							type: "button",
							class: "rw-subline rw-subline--editable",
							title: W(S)("rechnungswerk", "Zahldatum ändern"),
							onClick: j((t) => function(e) {
								a.value = "", w.value = function(e) {
									let t = e ? g(e) : /* @__PURE__ */ new Date(), n = String(t.getMonth() + 1).padStart(2, "0"), r = String(t.getDate()).padStart(2, "0");
									return `${t.getFullYear()}-${n}-${r}`;
								}(e.paidAt), C.value = e.id;
							}(e), ["stop"])
						}, K(v(e)), 9, mg)) : v(e) ? (k(), U("div", {
							key: 2,
							class: R(["rw-subline", { "rw-subline--overdue": e.paymentStatus === "overdue" }])
						}, K(v(e)), 3)) : B("", !0)]),
						L("td", hg, [e.paymentStatus ? (k(), U("button", {
							key: 0,
							class: R(["rw-paybox", e.paymentStatus === "paid" ? "rw-paybox--paid" : "rw-paybox--open"]),
							"aria-label": e.paymentStatus === "paid" ? S("rechnungswerk", "Als unbezahlt markieren") : S("rechnungswerk", "Als bezahlt markieren"),
							title: e.paymentStatus === "paid" ? e.paidAt ? S("rechnungswerk", "Bezahlt am {date} – klicken, um die Zahlung zurückzunehmen", { date: _(e.paidAt) }) : S("rechnungswerk", "Bezahlt – klicken, um die Zahlung zurückzunehmen") : S("rechnungswerk", "Als bezahlt markieren"),
							onClick: j((t) => re(e), ["stop"])
						}, [(k(), q(fe(e.paymentStatus === "paid" ? wm : ym), { size: 22 }))], 10, gg)) : B("", !0)]),
						L("td", _g, [L("div", vg, [e.invoiceType === "cancellation" ? B("", !0) : (k(), q(W(J), {
							key: 0,
							variant: "tertiary",
							"aria-label": W(S)("rechnungswerk", "Duplizieren"),
							title: W(S)("rechnungswerk", "Als Vorlage für neue Rechnung duplizieren"),
							onClick: j((t) => de(e.id), ["stop"])
						}, {
							icon: X(() => [V(kp, { size: 20 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						])), e.status === "draft" ? B("", !0) : (k(), q(W(J), {
							key: 1,
							variant: "tertiary",
							"aria-label": W(S)("rechnungswerk", "PDF herunterladen"),
							title: W(S)("rechnungswerk", "PDF herunterladen"),
							onClick: j((t) => function(e) {
								zm(e);
							}(e.id), ["stop"])
						}, {
							icon: X(() => [V(wp, { size: 20 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						]))])])
					], 10, sg);
				}), 128))])])])])) : B("", !0),
				V(pp, {
					invoice: ee.value,
					today: W(r).settings?.today ?? "",
					error: y.value,
					onClose: o[2] ||= (e) => ee.value = null,
					onConfirm: te
				}, null, 8, [
					"invoice",
					"today",
					"error"
				]),
				V(Tl, {
					open: b.value !== null,
					name: W(S)("rechnungswerk", "Zahlung zurücknehmen"),
					message: W(S)("rechnungswerk", "Die Rechnung gilt danach wieder als offen, der erfasste Betrag wird entfernt."),
					confirmLabel: W(S)("rechnungswerk", "Zurücknehmen"),
					onClose: o[3] ||= (e) => b.value = null,
					onConfirm: ne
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
xg = {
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
}, Sg = ["aria-hidden", "aria-label"], Cg = [
	"fill",
	"width",
	"height"
], wg = { key: 0 }, Tg = /*#__PURE__*/ Z(xg, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon delete-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", wg, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" }, null, -1)], 8, Cg))], 16, Sg);
}]]), 
// node_modules/vue-material-design-icons/Send.vue
Eg = {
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
}, Dg = ["aria-hidden", "aria-label"], Og = [
	"fill",
	"width",
	"height"
], kg = { key: 0 }, Ag = /*#__PURE__*/ Z(Eg, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon send-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", kg, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M2,21L23,12L2,3V10L17,12L2,14V21Z" }, null, -1)], 8, Og))], 16, Dg);
}]]), 
// node_modules/vue-material-design-icons/Upload.vue
jg = {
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
}, Mg = ["aria-hidden", "aria-label"], Ng = [
	"fill",
	"width",
	"height"
], Pg = { key: 0 }, Fg = /*#__PURE__*/ Z(jg, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon upload-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", Pg, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M9,16V10H5L12,3L19,10H15V16H9M5,20V18H19V20H5Z" }, null, -1)], 8, Ng))], 16, Mg);
}]]), 
// node_modules/vue-material-design-icons/EyeOutline.vue
Ig = {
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
}, Lg = ["aria-hidden", "aria-label"], Rg = [
	"fill",
	"width",
	"height"
], zg = { key: 0 }, e_ = /*#__PURE__*/ Z(Ig, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon eye-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", zg, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z" }, null, -1)], 8, Rg))], 16, Lg);
}]]), 
// node_modules/vue-material-design-icons/FileMoveOutline.vue
t_ = {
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
}, n_ = ["aria-hidden", "aria-label"], r_ = [
	"fill",
	"width",
	"height"
], i_ = { key: 0 }, a_ = /*#__PURE__*/ Z(t_, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-move-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", i_, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 20.41 4.12 20.8 4.34 21.12C4.41 21.23 4.5 21.33 4.59 21.41C4.95 21.78 5.45 22 6 22H13.53C13 21.42 12.61 20.75 12.35 20H6V4H13V9H18V12C18.7 12 19.37 12.12 20 12.34V8L14 2M18 23L23 18.5L20 15.8L18 14V17H14V20H18V23Z" }, null, -1)], 8, r_))], 16, n_);
}]]), 
// node_modules/vue-material-design-icons/FileEditOutline.vue
o_ = {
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
}, s_ = ["aria-hidden", "aria-label"], c_ = [
	"fill",
	"width",
	"height"
], l_ = { key: 0 }, u_ = /*#__PURE__*/ Z(o_, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-edit-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", l_, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M10 20H6V4H13V9H18V12.1L20 10.1V8L14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H10V20M20.2 13C20.3 13 20.5 13.1 20.6 13.2L21.9 14.5C22.1 14.7 22.1 15.1 21.9 15.3L20.9 16.3L18.8 14.2L19.8 13.2C19.9 13.1 20 13 20.2 13M20.2 16.9L14.1 23H12V20.9L18.1 14.8L20.2 16.9Z" }, null, -1)], 8, c_))], 16, s_);
}]]), 
// src/api/contacts.ts
d_ = (e) => Nc(`/contacts/search?q=${encodeURIComponent(e)}`), f_ = () => Nc("/me"), 
// src/components/ContactPicker.vue?vue&type=script&setup=true&lang.ts
p_ = { class: "contact-picker" }, m_ = ["value", "placeholder"], h_ = {
	key: 0,
	class: "contact-picker__list"
}, g_ = ["onMousedown"], __ = {
	key: 0,
	class: "muted"
}, 
// src/components/ContactPicker.vue
v_ = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "ContactPicker",
	props: { modelValue: {} },
	emits: ["update:modelValue", "select"],
	setup(e, { emit: t }) {
		let n = t, r = M([]), i = M(!1), a = null;
		function o() {
			setTimeout(() => {
				i.value = !1;
			}, 150);
		}
		return pn(() => {
			a && clearTimeout(a);
		}), (t, s) => (k(), U("div", p_, [L("input", {
			value: e.modelValue,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: W(S)("rechnungswerk", "Name eingeben oder Kontakt wählen\xA0…"),
			onInput: s[0] ||= (e) => function(e) {
				n("update:modelValue", e), a && clearTimeout(a), e.trim().length < 2 ? (r.value = [], i.value = !1) : a = setTimeout(async () => {
					try {
						r.value = await d_(e.trim()), i.value = r.value.length > 0;
					} catch {
						r.value = [], i.value = !1;
					}
				}, 300);
			}(e.target.value),
			onFocus: s[1] ||= (e) => i.value = r.value.length > 0,
			onBlur: o
		}, null, 40, m_), i.value && r.value.length > 0 ? (k(), U("ul", h_, [(k(!0), U(N, null, Y(r.value, (e, t) => (k(), U("li", {
			key: t,
			class: "contact-picker__item",
			onMousedown: j((t) => function(e) {
				n("update:modelValue", e.name), n("select", e), i.value = !1, r.value = [];
			}(e), ["prevent"])
		}, [L("strong", null, K(e.name), 1), e.email ? (k(), U("span", __, K(e.email), 1)) : B("", !0)], 40, g_))), 128))])) : B("", !0)]));
	}
}), [["__scopeId", "data-v-23f7f625"]]), 
// src/api/countries.ts
y_ = null, b_ = () => (y_ === null && (y_ = Nc("/countries").catch((e) => {
	throw y_ = null, e;
})), y_), 
// src/components/CountrySelect.vue?vue&type=script&setup=true&lang.ts
x_ = ["disabled", "title"], S_ = ["value"], C_ = ["value"], 
// src/components/CountrySelect.vue
w_ = /*@__PURE__*/ G({
	__name: "CountrySelect",
	props: /*@__PURE__*/ tn({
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
		let t = le(e, "modelValue"), n = M([]), r = x(() => {
			let e = n.value.find((e) => e.code === t.value);
			return e ? `${e.label} (${e.code})` : t.value ?? "";
		}), a = x(() => {
			let e = t.value ?? "";
			return e === "" || n.value.length === 0 ? e : n.value.some((t) => t.code === e) ? "" : e;
		});
		return at(async () => {
			try {
				n.value = await b_();
			} catch {
				n.value = [];
			}
		}), (o, s) => i((k(), U("select", {
			"onUpdate:modelValue": s[0] ||= (e) => t.value = e,
			class: R(e.selectClass),
			disabled: e.disabled,
			title: r.value
		}, [a.value === "" ? B("", !0) : (k(), U("option", {
			key: 0,
			value: a.value
		}, K(a.value), 9, S_)), (k(!0), U(N, null, Y(n.value, (e) => (k(), U("option", {
			key: e.code,
			value: e.code
		}, K(e.label) + " (" + K(e.code) + ")", 9, C_))), 128))], 10, x_)), [[ae, t.value]]);
	}
}), 
// src/api/customers.ts
T_ = () => Nc("/customers"), E_ = (e) => Lc(`/customers/${e}`), 
// src/stores/customerStore.ts
D_ = ur("customer", () => {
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
				e.value = await T_();
			} finally {
				t.value = !1;
			}
		},
		create: async function(t) {
			let r = await ((e) => Pc("/customers", { data: e }))(t);
			return e.value.push(r), n(), r;
		},
		update: async function(t, r) {
			let i = await Fc(`/customers/${t}`, { data: r }), a = e.value.findIndex((e) => e.id === t);
			return a >= 0 && (e.value[a] = i), n(), i;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await E_(t);
			} catch (t) {
				throw r && n >= 0 && e.value.splice(n, 0, r), t;
			}
		}
	};
}), 
// src/components/CustomerPicker.vue?vue&type=script&setup=true&lang.ts
O_ = { class: "customer-picker" }, k_ = ["value", "placeholder"], A_ = {
	key: 0,
	class: "customer-picker__list"
}, j_ = ["onMousedown"], M_ = { class: "muted" }, 
// src/components/CustomerPicker.vue
N_ = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "CustomerPicker",
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = t, r = D_(), i = M(""), a = M([]), o = M(!1);
		at(() => {
			r.customers.length === 0 && r.fetchAll().catch((e) => console.error("[rechnungswerk] customer picker:", e));
		});
		function s() {
			setTimeout(() => {
				o.value = !1;
			}, 150);
		}
		return (e, t) => (k(), U("div", O_, [L("input", {
			value: i.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: W(S)("rechnungswerk", "Kunde suchen oder anlegen\xA0…"),
			onInput: t[0] ||= (e) => function(e) {
				i.value = e;
				let t = e.trim().toLowerCase();
				t === "" ? (a.value = [], o.value = !1) : (a.value = r.customers.filter((e) => `${e.name} ${e.customerNumber} ${e.city ?? ""} ${e.vatId ?? ""}`.toLowerCase().includes(t)).slice(0, 20), o.value = a.value.length > 0);
			}(e.target.value),
			onFocus: t[1] ||= (e) => o.value = a.value.length > 0,
			onBlur: s
		}, null, 40, k_), o.value && a.value.length > 0 ? (k(), U("ul", A_, [(k(!0), U(N, null, Y(a.value, (e) => (k(), U("li", {
			key: e.id,
			class: "customer-picker__item",
			onMousedown: j((t) => function(e) {
				i.value = "", a.value = [], o.value = !1, n("select", e);
			}(e), ["prevent"])
		}, [L("strong", null, K(e.name), 1), L("span", M_, K([
			e.customerNumber,
			[e.postalCode, e.city].filter(Boolean).join(" "),
			e.vatId
		].filter(Boolean).join(" · ")), 1)], 40, j_))), 128))])) : B("", !0)]));
	}
}), [["__scopeId", "data-v-32669ce5"]]), 
// src/components/ProductPicker.vue?vue&type=script&setup=true&lang.ts
P_ = { class: "product-picker" }, F_ = ["value", "placeholder"], I_ = {
	key: 0,
	class: "product-picker__panel"
}, L_ = { class: "product-picker__head" }, R_ = { class: "product-picker__list" }, z_ = ["onMousedown"], e1 = { class: "muted" }, 
// src/components/ProductPicker.vue
t1 = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "ProductPicker",
	props: { products: {} },
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = M(""), a = M([]), o = M(!1), s = null, c = x(() => i.value.trim() === "" ? S("rechnungswerk", "Alle Produkte ({gesamt})", { gesamt: n.products.length }) : S("rechnungswerk", "{treffer} Treffer", { treffer: a.value.length }));
		function l(e) {
			let t = e.trim().toLowerCase();
			return t === "" ? n.products : n.products.filter((e) => `${e.name} ${e.description ?? ""}`.toLowerCase().includes(t));
		}
		function u() {
			s !== null && (clearTimeout(s), s = null), a.value = l(i.value), o.value = a.value.length > 0;
		}
		function d() {
			s = window.setTimeout(() => {
				o.value = !1, s = null;
			}, 150);
		}
		return (e, t) => (k(), U("div", P_, [L("input", {
			value: i.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: W(S)("rechnungswerk", "Produkt wählen oder suchen\xA0…"),
			onInput: t[0] ||= (e) => function(e) {
				i.value = e, a.value = l(e), o.value = a.value.length > 0;
			}(e.target.value),
			onFocus: u,
			onClick: u,
			onBlur: d
		}, null, 40, F_), o.value && a.value.length > 0 ? (k(), U("div", I_, [L("div", L_, K(c.value), 1), L("ul", R_, [(k(!0), U(N, null, Y(a.value, (e) => (k(), U("li", {
			key: e.id,
			class: "product-picker__item",
			onMousedown: j((t) => function(e) {
				i.value = "", a.value = [], o.value = !1, r("select", e);
			}(e), ["prevent"])
		}, [L("strong", null, K(e.name), 1), L("span", e1, K([`${ip(e.defaultPriceE4)} €`, e.defaultUnitLabel || S("rechnungswerk", ih[e.defaultUnitCode])].filter(Boolean).join(" · ")), 1)], 40, z_))), 128))])])) : B("", !0)]));
	}
}), [["__scopeId", "data-v-defbe2a7"]]);
// src/types/editor.ts
function n1(e = 1900) {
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
function r1(e) {
	return {
		productId: e.productId,
		name: e.name,
		description: e.description ?? "",
		quantity: zf(e.quantity),
		unitCode: e.unitCode,
		unitLabel: e.unitLabel ?? "",
		priceInput: ip(e.unitPriceE4),
		taxRateBp: e.taxRateBp
	};
}
// src/utils/invoiceCalc.ts
var i1 = (e) => Math.sign(e) * Math.round(Math.abs(e));
function a1(e, t) {
	let n = If(e);
	return n === null ? 0 : i1(Math.round(Number(n) * 1e3) * t / 1e5);
}
function o1(e, t = !1, n = 0) {
	let r = /* @__PURE__ */ new Map(), i = 0;
	for (let t of e) {
		let e = Number(t.taxRateBp), n = Number(t.lineTotalCents);
		i += n, r.set(e, (r.get(e) ?? 0) + n);
	}
	let a = [...r.entries()].sort((e, t) => e[0] - t[0]).map(([e, n]) => ({
		rateBp: e,
		netCents: n,
		taxCents: t ? 0 : i1(n * e / 1e4)
	})), o = a.reduce((e, t) => e + t.taxCents, 0);
	return {
		subtotalCents: i,
		taxBreakdown: a,
		totalCents: i + o + n,
		roundingAdjustmentCents: n
	};
}
// src/components/InvoiceItemsTable.vue?vue&type=script&setup=true&lang.ts
var s1 = { class: "rw-table-wrap" }, c1 = { class: "rw-table rw-table--positions" }, l1 = {
	key: 0,
	class: "rw-col-actions"
}, u1 = { class: "num" }, d1 = { class: "num" }, f1 = { class: "num" }, p1 = { class: "rw-sum" }, m1 = { key: 0 }, h1 = { class: "rw-pos-main" }, g1 = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], _1 = { class: "num" }, v1 = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], y1 = ["onUpdate:modelValue", "disabled"], b1 = ["value"], x1 = { class: "num" }, S1 = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], C1 = { class: "num" }, w1 = ["onUpdate:modelValue", "disabled"], T1 = ["value"], E1 = { class: "rw-sum" }, D1 = {
	key: 0,
	class: "num"
}, O1 = {
	key: 0,
	class: "rw-pos-desc"
}, k1 = ["colspan"], A1 = { class: "rw-sub-row" }, j1 = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder",
	"title"
], M1 = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], N1 = { key: 0 }, P1 = ["colspan"], F1 = {
	key: 1,
	class: "rw-toolbar"
}, 
// src/components/InvoiceItemsTable.vue
I1 = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "InvoiceItemsTable",
	props: /*@__PURE__*/ tn({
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
		let t = le(e, "items"), n = bh(), r = e, a = x(() => t.value.some((e) => e.taxRateBp === 0));
		E(() => r.smallBusiness, (e) => {
			if (e) for (let e of t.value) e.taxRateBp = 0;
		}, { immediate: !0 });
		let o = ki();
		function s() {
			o.push({ name: "products" });
		}
		function c() {
			var e;
			let n = t.value.length - 1;
			return n >= 0 && (e = t.value[n]).name.trim() === "" && e.description.trim() === "" ? n : -1;
		}
		function l() {
			c() === -1 && t.value.push(n1(r.smallBusiness ? 0 : r.defaultTaxRateBp ?? 1900));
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
					priceInput: ip(e.defaultPriceE4),
					taxRateBp: t ? 0 : e.defaultTaxRateBp
				};
			}(e, r.smallBusiness ?? !1), i = c();
			i === -1 ? t.value.push(n) : t.value.splice(i, 1, n);
		}
		return (r, o) => (k(), U("div", null, [
			L("div", s1, [L("table", c1, [
				L("colgroup", null, [
					o[0] ||= L("col", null, null, -1),
					o[1] ||= L("col", { class: "rw-col-qty" }, null, -1),
					o[2] ||= L("col", { class: "rw-col-unit" }, null, -1),
					o[3] ||= L("col", { class: "rw-col-price" }, null, -1),
					o[4] ||= L("col", { class: "rw-col-tax" }, null, -1),
					o[5] ||= L("col", { class: "rw-col-sum" }, null, -1),
					e.readonly ? B("", !0) : (k(), U("col", l1))
				]),
				L("thead", null, [L("tr", null, [
					L("th", null, K(W(S)("rechnungswerk", "Bezeichnung")), 1),
					L("th", u1, K(W(S)("rechnungswerk", "Menge")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Einheit")), 1),
					L("th", d1, K(W(S)("rechnungswerk", "Einzelpreis (€)")), 1),
					L("th", f1, K(W(S)("rechnungswerk", "USt")), 1),
					L("th", p1, K(W(S)("rechnungswerk", "Summe netto")), 1),
					e.readonly ? B("", !0) : (k(), U("th", m1))
				])]),
				L("tbody", null, [(k(!0), U(N, null, Y(t.value, (r, a) => (k(), U(N, { key: a }, [L("tr", h1, [
					L("td", null, [i(L("input", {
						"onUpdate:modelValue": (e) => r.name = e,
						class: "rw-input",
						type: "text",
						readonly: e.readonly,
						placeholder: W(S)("rechnungswerk", "Leistung")
					}, null, 8, g1), [[H, r.name]])]),
					L("td", _1, [i(L("input", {
						"onUpdate:modelValue": (e) => r.quantity = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => function(e) {
							let t = If(e.quantity);
							t !== null && (e.quantity = Rf(t));
						}(r)
					}, null, 40, v1), [[H, r.quantity]])]),
					L("td", null, [i(L("select", {
						"onUpdate:modelValue": (e) => r.unitCode = e,
						class: "rw-input",
						disabled: e.readonly
					}, [(k(!0), U(N, null, Y(W(rh), (e) => (k(), U("option", {
						key: e,
						value: e
					}, K(W(S)("rechnungswerk", W(ih)[e])), 9, b1))), 128))], 8, y1), [[ae, r.unitCode]])]),
					L("td", x1, [i(L("input", {
						"onUpdate:modelValue": (e) => r.priceInput = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => function(e) {
							Lf(e.priceInput) !== null && (e.priceInput = ip(ap(e.priceInput)));
						}(r)
					}, null, 40, S1), [[H, r.priceInput]])]),
					L("td", C1, [i(L("select", {
						"onUpdate:modelValue": (e) => r.taxRateBp = e,
						class: "rw-input",
						disabled: e.readonly || e.smallBusiness
					}, [(k(!0), U(N, null, Y(W(n).rateOptions(r.taxRateBp), (e) => (k(), U("option", {
						key: e.rateBp,
						value: e.rateBp
					}, K(e.rateBp === 0 ? W(S)("rechnungswerk", "0 % (Nullsteuersatz)") : W(sp)(e.rateBp)), 9, T1))), 128))], 8, w1), [[
						ae,
						r.taxRateBp,
						void 0,
						{ number: !0 }
					]])]),
					L("td", E1, K(W($)(a1(r.quantity, ap(r.priceInput)))), 1),
					e.readonly ? B("", !0) : (k(), U("td", D1, [V(W(J), {
						variant: "tertiary",
						"aria-label": W(S)("rechnungswerk", "Position entfernen"),
						onClick: (e) => function(e) {
							t.value.splice(e, 1);
						}(a)
					}, {
						icon: X(() => [V(Tg, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])]))
				]), !e.readonly || r.description || r.unitLabel ? (k(), U("tr", O1, [L("td", { colspan: e.readonly ? 6 : 7 }, [L("div", A1, [!e.readonly || r.unitLabel ? i((k(), U("input", {
					key: 0,
					"onUpdate:modelValue": (e) => r.unitLabel = e,
					class: "rw-input rw-input--sub rw-unit-label",
					type: "text",
					maxlength: "64",
					readonly: e.readonly,
					placeholder: W(S)("rechnungswerk", "eigene Einheit"),
					title: W(S)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF; in der E-Rechnung wird die Einheit generisch (Stück) abgebildet.")
				}, null, 8, j1)), [[H, r.unitLabel]]) : B("", !0), !e.readonly || r.description ? i((k(), U("input", {
					key: 1,
					"onUpdate:modelValue": (e) => r.description = e,
					class: "rw-input rw-input--sub rw-desc",
					type: "text",
					readonly: e.readonly,
					placeholder: W(S)("rechnungswerk", "Beschreibung (optional)")
				}, null, 8, M1)), [[H, r.description]]) : B("", !0)])], 8, k1)])) : B("", !0)], 64))), 128)), t.value.length === 0 ? (k(), U("tr", N1, [L("td", {
					colspan: e.readonly ? 6 : 7,
					class: "rw-muted empty-row"
				}, K(W(S)("rechnungswerk", "Noch keine Positionen.")), 9, P1)])) : B("", !0)])
			])]),
			!e.readonly && !e.smallBusiness && !e.specialTaxCase && a.value ? (k(), q(W(Q), {
				key: 0,
				type: "info",
				text: W(S)("rechnungswerk", "0 % ist der Nullsteuersatz (z. B. Photovoltaik nach § 12 Abs. 3 UStG). Für steuerfreie Umsätze den Steuerfall „Steuerfrei im Inland“ wählen.")
			}, null, 8, ["text"])) : B("", !0),
			e.readonly ? B("", !0) : (k(), U("div", F1, [V(W(J), { onClick: l }, {
				icon: X(() => [V(yp, { size: 20 })]),
				default: X(() => [F(" " + K(W(S)("rechnungswerk", "Position hinzufügen")), 1)]),
				_: 1
			}), e.products.length > 0 ? (k(), q(t1, {
				key: 0,
				products: e.products,
				onSelect: u
			}, null, 8, ["products"])) : (k(), q(W(J), {
				key: 1,
				variant: "tertiary",
				onClick: s
			}, {
				icon: X(() => [V(ss, { size: 20 })]),
				default: X(() => [F(" " + K(W(S)("rechnungswerk", "Noch keine Produkte angelegt")), 1)]),
				_: 1
			}))]))
		]));
	}
}), [["__scopeId", "data-v-7006ffdd"]]), 
// node_modules/@nextcloud/vue/dist/chunks/NcProgressBar.mjs
L1 = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"aria-valuenow"
], R1 = ["height", "width"], z1 = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], e0 = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], t0 = {
	key: 1,
	class: "progress-bar-container"
}, n0 = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"value"
], r0 = {
	key: 0,
	"aria-hidden": "true",
	class: "progress-bar__value"
}, i0 = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-grid-baseline")), a0 = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-clickable-area")), o0 = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--clickable-area-small")), s0 = /* @__PURE__ */ I(/* @__PURE__ */ G({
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
		A((e) => ({
			v737c16c0: e.color,
			v0630ed12: i.value
		}));
		let t = e, n = x(() => Math.max(0, Math.min(100, t.value)) / 100), r = x(() => typeof t.size == "number" ? Math.round(t.size) : t.type === "circular" ? t.size === "medium" ? a0 : o0 : t.size === "medium" ? 1.5 * i0 : i0), i = x(() => `${r.value}px`), a = x(() => Math.max(i0, r.value / a0 * i0)), o = x(() => r.value / 2), s = x(() => r.value / 2 - a.value), c = x(() => s.value * 2 * Math.PI);
		return (t, i) => e.type === "circular" ? (k(), U("span", {
			key: 0,
			class: R(["progress-bar progress-bar--circular", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			"aria-valuenow": e.value,
			role: "progressbar"
		}, [(k(), U("svg", {
			height: r.value,
			width: r.value
		}, [L("circle", {
			stroke: "currentColor",
			fill: "transparent",
			"stroke-dasharray": `${n.value * c.value} ${(1 - n.value) * c.value}`,
			"stroke-dashoffset": .25 * c.value,
			"stroke-width": a.value,
			r: s.value,
			cx: o.value,
			cy: o.value
		}, null, 8, z1), L("circle", {
			stroke: "var(--color-background-darker)",
			fill: "transparent",
			"stroke-dasharray": `${(1 - n.value) * c.value} ${n.value * c.value}`,
			"stroke-dashoffset": (.25 - n.value) * c.value,
			"stroke-width": a.value,
			r: s.value,
			cx: o.value,
			cy: o.value
		}, null, 8, e0)], 8, R1))], 10, L1)) : (k(), U("div", t0, [L("progress", {
			class: R(["progress-bar progress-bar--linear vue", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			value: e.value,
			max: "100"
		}, null, 10, n0), e.showValue ? (k(), U("span", r0, K(e.value) + "%", 1)) : B("", !0)]));
	}
}), [["__scopeId", "data-v-461c5031"]]), 
// node_modules/vue-material-design-icons/Paperclip.vue
c0 = {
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
}, l0 = ["aria-hidden", "aria-label"], u0 = [
	"fill",
	"width",
	"height"
], d0 = { key: 0 }, f0 = /*#__PURE__*/ Z(c0, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon paperclip-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", d0, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M16.5,6V17.5A4,4 0 0,1 12.5,21.5A4,4 0 0,1 8.5,17.5V5A2.5,2.5 0 0,1 11,2.5A2.5,2.5 0 0,1 13.5,5V15.5A1,1 0 0,1 12.5,16.5A1,1 0 0,1 11.5,15.5V6H10V15.5A2.5,2.5 0 0,0 12.5,18A2.5,2.5 0 0,0 15,15.5V5A4,4 0 0,0 11,1A4,4 0 0,0 7,5V17.5A5.5,5.5 0 0,0 12.5,23A5.5,5.5 0 0,0 18,17.5V6H16.5Z" }, null, -1)], 8, u0))], 16, l0);
}]]);
// src/api/attachments.ts
function p0(e, t) {
	return `/${{
		invoice: "invoices",
		quote: "quotes",
		recurring: "recurring"
	}[e]}/${t}/attachments`;
}
var m0 = (e, t) => Nc(p0(e, t)), h0 = (e, t, n, r) => Rc(p0(e, t), n, r), g0 = (e, t, n) => Lc(`${p0(e, t)}?name=${encodeURIComponent(n)}`), 
// src/utils/fileSize.ts
_0 = [
	"B",
	"kB",
	"MB",
	"GB",
	"TB"
];
function v0(e) {
	if (!Number.isFinite(e) || e <= 0) return `0 ${_0[0]}`;
	let t = e, n = 0;
	for (; t >= 1024 && n < _0.length - 1;) t /= 1024, n++;
	return `${new Intl.NumberFormat(he(), { maximumFractionDigits: n === 0 ? 0 : 1 }).format(t)} ${_0[n]}`;
}
// src/stores/attachmentStore.ts
function y0(e, t) {
	return `${e}:${t}`;
}
function b0(e, t) {
	return e.name.localeCompare(t.name);
}
function x0(e) {
	let t = e?.message;
	return t !== void 0 && t !== "" ? t : S("rechnungswerk", "Der Vorgang ist fehlgeschlagen.");
}
var S0 = ur("attachments", () => {
	let e = M({}), t = M(null), n = M({}), r = M({}), i = M({});
	return {
		byDocument: e,
		limits: t,
		uploads: n,
		errors: r,
		attachmentsFor: function(t, n) {
			return e.value[y0(t, n)] ?? [];
		},
		errorsFor: function(e, t) {
			return r.value[y0(e, t)] ?? "";
		},
		isLoading: function(e, t) {
			return i.value[y0(e, t)] === !0;
		},
		isUploading: function(e, t) {
			return (n.value[y0(e, t)] ?? []).length > 0;
		},
		pendingUploadsFor: function(e, t) {
			return n.value[y0(e, t)] ?? [];
		},
		load: async function(n, a) {
			let o = y0(n, a);
			i.value[o] = !0;
			try {
				let i = await m0(n, a);
				e.value[o] = [...i.attachments].sort(b0), t.value = i.limits, delete r.value[o];
			} catch (e) {
				r.value[o] = x0(e);
			} finally {
				i.value[o] = !1;
			}
		},
		upload: async function(i, a, o) {
			let s = y0(i, a);
			for (let c of o) {
				let o = c.name.includes(".") ? c.name.split(".").pop().toLowerCase() : "";
				if (t.value !== null && !t.value.extensions.includes(o)) {
					r.value[s] = S("rechnungswerk", "Dieser Dateityp ist nicht erlaubt.");
					continue;
				}
				if (t.value !== null && c.size > t.value.maxFileSize) {
					r.value[s] = S("rechnungswerk", "Die Datei überschreitet die Grenze von {size}.", { size: v0(t.value.maxFileSize) });
					continue;
				}
				n.value[s] = [...n.value[s] ?? [], {
					fileName: c.name,
					progress: 0
				}];
				let l = n.value[s][n.value[s].length - 1];
				try {
					let t = await h0(i, a, c, (e) => {
						l.progress = e;
					});
					e.value[s] = [...e.value[s] ?? [], t].sort(b0), delete r.value[s];
				} catch (e) {
					let t = e;
					r.value[s] = t.status === 413 ? S("rechnungswerk", "Die Datei überschreitet die Grenze des Servers.") : x0(e);
				} finally {
					n.value[s] = n.value[s].filter((e) => e !== l);
				}
			}
		},
		remove: async function(t, n, i) {
			let a = y0(t, n);
			try {
				await g0(t, n, i), e.value[a] = (e.value[a] ?? []).filter((e) => e.name !== i), delete r.value[a];
			} catch (e) {
				r.value[a] = x0(e);
			}
		}
	};
}), 
// src/components/DocumentAttachments.vue?vue&type=script&setup=true&lang.ts
C0 = { class: "attachments" }, w0 = {
	key: 1,
	class: "attachments__list"
}, T0 = { class: "attachments__name" }, E0 = { class: "attachments__size" }, D0 = {
	key: 2,
	class: "attachments__hint"
}, O0 = {
	key: 3,
	class: "attachments__pending"
}, k0 = { class: "attachments__name" }, A0 = {
	key: 5,
	class: "attachments__limits"
}, j0 = ["accept"], 
// src/components/DocumentAttachments.vue
M0 = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "DocumentAttachments",
	props: {
		kind: {},
		documentId: {},
		readonly: { type: Boolean }
	},
	setup(e) {
		let t = e, n = S0(), r = M(null), i = x(() => n.attachmentsFor(t.kind, t.documentId)), a = x(() => n.pendingUploadsFor(t.kind, t.documentId)), o = x(() => n.errorsFor(t.kind, t.documentId)), s = x(() => n.isLoading(t.kind, t.documentId)), c = x(() => (n.limits?.extensions ?? []).map((e) => `.${e}`).join(","));
		E(() => t.documentId, () => {
			n.load(t.kind, t.documentId);
		}, { immediate: !0 });
		function l() {
			r.value?.click();
		}
		function u(e) {
			let r = e.target, i = Array.from(r.files ?? []);
			r.value = "", i.length > 0 && n.upload(t.kind, t.documentId, i);
		}
		return (d, f) => (k(), U("div", C0, [
			s.value ? (k(), q(W(Ce), {
				key: 0,
				size: 22
			})) : i.value.length > 0 ? (k(), U("ul", w0, [(k(!0), U(N, null, Y(i.value, (r) => (k(), U("li", {
				key: r.name,
				class: "attachments__item"
			}, [
				L("span", T0, K(r.name), 1),
				L("span", E0, K(W(v0)(r.size)), 1),
				e.readonly ? B("", !0) : (k(), q(W(J), {
					key: 0,
					variant: "tertiary",
					"aria-label": W(S)("rechnungswerk", "Anhang {name} entfernen", { name: r.name }),
					onClick: (e) => function(e) {
						n.remove(t.kind, t.documentId, e);
					}(r.name)
				}, {
					icon: X(() => [V(Tg, { size: 20 })]),
					_: 1
				}, 8, ["aria-label", "onClick"]))
			]))), 128))])) : o.value ? B("", !0) : (k(), U("p", D0, K(W(S)("rechnungswerk", "Noch keine Anhänge. Sie werden bei jedem Kundenversand als zusätzliche Dateien mitgesendet.")), 1)),
			a.value.length > 0 ? (k(), U("div", O0, [(k(!0), U(N, null, Y(a.value, (e) => (k(), U("div", {
				key: e.fileName,
				class: "attachments__pending-row"
			}, [L("span", k0, K(e.fileName), 1), V(W(s0), {
				value: e.progress,
				size: 8
			}, null, 8, ["value"])]))), 128))])) : B("", !0),
			o.value ? (k(), q(W(Q), {
				key: 4,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : B("", !0),
			!e.readonly && W(n).limits !== null ? (k(), U("p", A0, K(W(S)("rechnungswerk", "Je Beleg höchstens {count} Anhänge, zusammen {total}; pro Datei maximal {size}.", {
				count: W(n).limits.maxCount,
				total: W(v0)(W(n).limits.maxTotalSize),
				size: W(v0)(W(n).limits.maxFileSize)
			})), 1)) : B("", !0),
			e.readonly ? B("", !0) : (k(), q(W(J), {
				key: 6,
				variant: "secondary",
				onClick: l
			}, {
				icon: X(() => [V(f0, { size: 20 })]),
				default: X(() => [F(" " + K(W(S)("rechnungswerk", "Datei hinzufügen")), 1)]),
				_: 1
			})),
			L("input", {
				ref_key: "fileInput",
				ref: r,
				type: "file",
				multiple: "",
				class: "attachments__file-input",
				accept: c.value,
				onChange: u
			}, null, 40, j0)
		]));
	}
}), [["__scopeId", "data-v-23d048aa"]]), 
// src/utils/customerMail.ts
N0 = {
	invoice: "Rechnung",
	quote: "Angebot",
	cancellation: "Stornorechnung",
	recurring_template: "Serienvorlage",
	order: "Auftrag"
}, P0 = {
	invoice: "Ihre Rechnung",
	quote: "Ihr Angebot",
	cancellation: "Ihre Stornorechnung",
	recurring_template: "Ihre Serienvorlage",
	order: "Ihr Auftrag"
};
function F0(e, t) {
	let n = (t ?? "").trim();
	return n === "" ? P0[e] : `${N0[e]} ${n}`;
}
var I0 = F0("invoice", "{rechnungsnummer}"), 
// src/components/SendInvoiceDialog.vue?vue&type=script&setup=true&lang.ts
L0 = { class: "send-modal" }, R0 = { class: "send-modal__hint" }, z0 = { class: "field" }, ev = { class: "field" }, tv = {
	key: 0,
	class: "field"
}, nv = { value: null }, rv = ["label"], iv = ["value"], av = { class: "field" }, ov = {
	key: 1,
	class: "attachments-block"
}, sv = { class: "attachments-block__label" }, cv = { class: "actions" }, 
// src/components/SendInvoiceDialog.vue
lv = /*#__PURE__*/ Z(/*@__PURE__*/ G({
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
		let n = e, r = S0(), a = x(() => n.kind === "quote"), o = x(() => a.value ? "quote" : "invoice"), s = x(() => n.invoice?.id ?? null), c = x(() => s.value === null ? 0 : r.attachmentsFor(o.value, s.value).length), l = x(() => s.value !== null && r.isUploading(o.value, s.value)), u = x(() => a.value ? S("rechnungswerk", "Angebot an Kunde senden") : S("rechnungswerk", "Rechnung an Kunde senden")), d = x(() => c.value === 1 ? a.value ? S("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu 1 weiterer Anhang.") : S("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu 1 weiterer Anhang.") : c.value > 1 ? a.value ? S("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : S("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : a.value ? S("rechnungswerk", "Das Angebot wird als PDF angehängt.") : S("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt.")), f = t, p = M(null), m = ie({
			to: "",
			subject: "",
			body: ""
		}), h = M(null), g = ["opening", "closing"], _ = x(() => g.map((e) => ({
			slot: e,
			items: (n.snippets ?? []).filter((t) => t.slot === e && (t.content ?? "").trim() !== "")
		})).filter((e) => e.items.length > 0));
		function v() {
			let e = n.snippets?.find((e) => e.id === h.value);
			m.body = e ? e.content ?? "" : n.defaultBody;
		}
		let ee = x(() => /\S+@\S+\.\S+/.test(m.to.trim()) && m.subject.trim() !== "");
		E(() => n.open, (e) => {
			if (!e) return;
			let t = n.invoice;
			m.to = t?.recipientEmail ?? "", m.subject = F0(t?.invoiceType ?? (a.value ? "quote" : "invoice"), t?.number), h.value = null, m.body = n.defaultBody, bt(() => p.value?.focus());
		}, { immediate: !0 });
		function y() {
			ee.value && f("send", {
				to: m.to.trim(),
				subject: m.subject.trim(),
				body: m.body
			});
		}
		return (t, n) => e.open ? (k(), q(W(fn), {
			key: 0,
			name: u.value,
			onKeydown: n[5] ||= Le((e) => W(xu)(e, () => t.$emit("close")), ["esc"]),
			onClose: n[6] ||= (e) => t.$emit("close")
		}, {
			default: X(() => [L("div", L0, [
				L("h2", null, K(u.value), 1),
				L("p", R0, K(d.value), 1),
				L("label", z0, [L("span", null, K(W(S)("rechnungswerk", "Empfänger-E-Mail")) + " *", 1), i(L("input", {
					ref_key: "toInput",
					ref: p,
					"onUpdate:modelValue": n[0] ||= (e) => m.to = e,
					class: "input",
					type: "email"
				}, null, 512), [[H, m.to]])]),
				L("label", ev, [L("span", null, K(W(S)("rechnungswerk", "Betreff")) + " *", 1), i(L("input", {
					"onUpdate:modelValue": n[1] ||= (e) => m.subject = e,
					class: "input",
					type: "text"
				}, null, 512), [[H, m.subject]])]),
				_.value.length > 0 ? (k(), U("label", tv, [L("span", null, K(W(S)("rechnungswerk", "Aus Textbaustein einfügen")), 1), i(L("select", {
					"onUpdate:modelValue": n[2] ||= (e) => h.value = e,
					class: "input",
					onChange: v
				}, [L("option", nv, K(W(S)("rechnungswerk", "— Standardtext —")), 1), (k(!0), U(N, null, Y(_.value, (e) => (k(), U("optgroup", {
					key: e.slot,
					label: W(S)("rechnungswerk", W(ch)[e.slot])
				}, [(k(!0), U(N, null, Y(e.items, (e) => (k(), U("option", {
					key: e.id,
					value: e.id
				}, K(e.label), 9, iv))), 128))], 8, rv))), 128))], 544), [[ae, h.value]])])) : B("", !0),
				L("label", av, [L("span", null, K(W(S)("rechnungswerk", "Nachricht")), 1), i(L("textarea", {
					"onUpdate:modelValue": n[3] ||= (e) => m.body = e,
					class: "input",
					rows: "6"
				}, null, 512), [[H, m.body]])]),
				s.value === null ? B("", !0) : (k(), U("div", ov, [L("span", sv, K(W(S)("rechnungswerk", "Anhänge für den Kundenversand")), 1), V(M0, {
					kind: o.value,
					documentId: s.value
				}, null, 8, ["kind", "documentId"])])),
				L("div", cv, [V(W(J), { onClick: n[4] ||= (e) => t.$emit("close") }, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), V(W(J), {
					variant: "primary",
					disabled: e.saving || !ee.value || l.value,
					onClick: y
				}, {
					icon: X(() => [V(Ag, { size: 20 })]),
					default: X(() => [F(" " + K(W(S)("rechnungswerk", "Senden")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : B("", !0);
	}
}), [["__scopeId", "data-v-0af5c086"]]), 
// src/components/RecurringModeFields.vue?vue&type=script&setup=true&lang.ts
uv = { class: "rw-form-row" }, dv = { class: "rw-field" }, fv = ["value", "disabled"], pv = { value: "draft" }, mv = { value: "commit" }, hv = { value: "commit_send" }, gv = { class: "rw-form-row" }, _v = { class: "rw-field" }, vv = ["value", "readonly"], yv = { class: "rw-form-row" }, bv = { class: "rw-field" }, xv = ["value", "readonly"], Sv = { class: "rw-hint" }, Cv = { class: "rw-hint" }, 
// src/components/RecurringModeFields.vue
wv = /*@__PURE__*/ G({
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
		let n = e, r = t, i = x(() => [
			n.mode === "commit_send" ? S("rechnungswerk", "Zu jedem Termin wird die Rechnung ohne weitere Prüfung festgeschrieben und an den Kunden gesendet.") : S("rechnungswerk", "Zu jedem Termin wird die Rechnung ohne weitere Prüfung festgeschrieben."),
			S("rechnungswerk", "Sie erhält ihre endgültige Nummer und kann danach nur noch storniert werden."),
			...n.datev ? [S("rechnungswerk", "Sie wird automatisch an DATEV übergeben.")] : [],
			S("rechnungswerk", "Nachgeholte Termine bleiben Entwürfe.")
		].join(" "));
		return (t, a) => (k(), U("div", null, [
			L("div", uv, [L("label", dv, [L("span", null, K(W(S)("rechnungswerk", "Zum Termin")), 1), L("select", {
				class: "rw-input",
				"data-test": "recurring-mode",
				value: e.mode,
				disabled: e.readonly,
				onChange: a[0] ||= (e) => function(e) {
					r("update:mode", e), e === "commit_send" && (n.mailSubject?.trim() || r("update:mailSubject", n.defaultSubject), n.mailBody?.trim() || r("update:mailBody", n.defaultBody));
				}(e.target.value)
			}, [
				L("option", pv, K(W(S)("rechnungswerk", "Nur Entwurf anlegen")), 1),
				L("option", mv, K(W(S)("rechnungswerk", "Rechnung festschreiben")), 1),
				L("option", hv, K(W(S)("rechnungswerk", "Rechnung festschreiben und an den Kunden senden")), 1)
			], 40, fv)])]),
			e.mode === "draft" ? (k(), q(W(Q), {
				key: 0,
				type: "info",
				text: W(S)("rechnungswerk", "Zu jedem Termin entsteht automatisch ein Rechnungsentwurf. Eine Person prüft ihn und schreibt ihn fest.")
			}, null, 8, ["text"])) : (k(), q(W(Q), {
				key: 1,
				type: "warning",
				text: i.value
			}, null, 8, ["text"])),
			e.mode === "commit_send" ? (k(), U(N, { key: 2 }, [
				e.recipientEmail.trim() === "" ? (k(), q(W(Q), {
					key: 0,
					type: "error",
					text: W(S)("rechnungswerk", "Zum automatischen Senden fehlt die E-Mail-Adresse des Empfängers.")
				}, null, 8, ["text"])) : B("", !0),
				L("div", gv, [L("label", _v, [L("span", null, K(W(S)("rechnungswerk", "Betreff der E-Mail")), 1), L("input", {
					class: "rw-input",
					type: "text",
					maxlength: "255",
					"data-test": "recurring-mail-subject",
					value: e.mailSubject ?? "",
					readonly: e.readonly,
					onInput: a[1] ||= (e) => r("update:mailSubject", e.target.value)
				}, null, 40, vv)])]),
				L("div", yv, [L("label", bv, [L("span", null, K(W(S)("rechnungswerk", "Nachricht")), 1), L("textarea", {
					class: "rw-input",
					rows: "6",
					maxlength: "10000",
					"data-test": "recurring-mail-body",
					value: e.mailBody ?? "",
					readonly: e.readonly,
					onInput: a[2] ||= (e) => r("update:mailBody", e.target.value)
				}, null, 40, xv)])]),
				L("p", Sv, K(W(S)("rechnungswerk", "Bei einem verknüpften Kunden geht die E-Mail an die Adresse, die am Termin im Kundenstamm steht.")), 1),
				L("p", Cv, K(W(S)("rechnungswerk", "Platzhalter wie im Zeitplan, dazu {placeholder}. Bleibt ein Feld leer, gilt der Wortlaut des Versanddialogs.", { placeholder: "{rechnungsnummer}" })), 1)
			], 64)) : B("", !0)
		]));
	}
}), 
// src/api/mandates.ts
Tv = (e) => pl(`/mandates?customerId=${encodeURIComponent(String(e))}`), Ev = async (e, t = "") => {
	let n = (e) => {
		let n = new URLSearchParams({
			...e,
			status: "active",
			limit: "500"
		});
		return t.trim() !== "" && n.set("q", t.trim()), pl(`/mandates?${n.toString()}`);
	};
	return (await Promise.all([...e === null ? [] : [n({ customerId: String(e) })], n({ withoutCustomer: "1" })])).flat().filter((e) => e.status === "active");
}, Dv = (e) => Pc(`/mandates/${e}/revoke`, {}), 
// src/components/PaymentMethodField.vue?vue&type=script&setup=true&lang.ts
Ov = { class: "rw-payment-method" }, kv = {
	key: 0,
	class: "rw-payment-method__frozen"
}, Av = { class: "rw-payment-method__status" }, jv = { class: "rw-form-row" }, Mv = { class: "rw-field" }, Nv = ["value"], Pv = ["value"], Fv = {
	key: 0,
	class: "rw-field"
}, Iv = ["value"], Lv = { value: "" }, Rv = ["value"], zv = {
	key: 0,
	class: "rw-field rw-payment-method__search"
}, ey = {
	key: 1,
	class: "rw-hint rw-payment-method__warn"
}, ty = {
	key: 2,
	class: "rw-hint rw-payment-method__warn"
}, ny = {
	key: 3,
	class: "rw-hint"
}, 
// src/components/PaymentMethodField.vue
ry = /*#__PURE__*/ Z(/*@__PURE__*/ G({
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
		let n = e, r = t, a = M([]), o = M(!1), s = M(!1), c = M(""), l = M(!1), u = !1, d = 0, f, p = x(() => bf() || n.method === "sepa_dd" ? [
			"transfer",
			"cash",
			"sepa_dd"
		] : ["transfer", "cash"]);
		function m(e) {
			return e === "sepa_dd" ? S("rechnungswerk", "SEPA-Lastschrift") : e === "cash" ? S("rechnungswerk", "Bargeld") : S("rechnungswerk", "Überweisung");
		}
		async function h() {
			if (n.readonly || n.method !== "sepa_dd") return;
			let e = ++d, t;
			o.value = !1;
			try {
				t = await Ev(n.customerId, c.value);
			} catch {
				e === d && (s.value = !0, o.value = !0);
				return;
			}
			if (e !== d) return;
			s.value = !1, a.value = t, o.value = !0;
			let i = u;
			u = !1;
			let l = c.value.trim() === "" && t.length < 500 && n.mandateId !== null && !t.some((e) => e.id === n.mandateId), f = t.length === 1 && t[0].customerId === n.customerId ? t[0].id : null;
			i && (n.mandateId === null || l) && f !== null ? r("update:mandateId", f) : l && r("update:mandateId", null);
		}
		return E(() => [
			n.method,
			n.customerId,
			nl.value
		], (e, t) => {
			t !== void 0 && (e[1] !== t[1] || e[2] !== t[2]) && (u = !0), t !== void 0 && e[2] !== t[2] && (a.value = []), h();
		}, { immediate: !0 }), E(c, (e) => {
			e.trim() !== "" && (l.value = !0), clearTimeout(f), f = setTimeout(h, 300);
		}), vn(() => clearTimeout(f)), (t, d) => {
			var f;
			return k(), U("div", Ov, [e.readonly ? (k(), U("p", kv, [
				L("span", null, K(W(S)("rechnungswerk", "Zahlungsart")) + ": " + K(m(e.method)), 1),
				e.method === "sepa_dd" && e.directDebit ? (k(), U(N, { key: 0 }, [d[4] ||= L("br", null, null, -1), F(" " + K(W(S)("rechnungswerk", "Mandat {reference}, Konto {iban}, Gläubiger-ID {creditor}", {
					reference: e.directDebit.mandateReference ?? "—",
					iban: e.directDebit.ibanMasked ?? "—",
					creditor: e.directDebit.creditorId ?? "—"
				})), 1)], 64)) : B("", !0),
				e.method === "sepa_dd" && e.directDebit?.status ? (k(), U(N, { key: 1 }, [
					d[5] ||= L("br", null, null, -1),
					L("span", Av, K((f = e.directDebit.status) === "scheduled" ? S("rechnungswerk", "In einer offenen Sammeldatei eingeplant") : f === "submitted" ? S("rechnungswerk", "Bei der Bank eingereicht") : S("rechnungswerk", "Zurückgegeben (Rücklastschrift)")), 1),
					e.canRecordReturn && e.directDebit.status === "submitted" ? (k(), q(W(J), {
						key: 0,
						class: "rw-return",
						variant: "tertiary",
						onClick: d[0] ||= (e) => r("recordReturn")
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Als Rücklastschrift erfassen")), 1)]),
						_: 1
					})) : B("", !0)
				], 64)) : B("", !0)
			])) : (k(), U(N, { key: 1 }, [
				L("div", jv, [L("label", Mv, [L("span", null, K(W(S)("rechnungswerk", "Zahlungsart")), 1), L("select", {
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
				}, [(k(!0), U(N, null, Y(p.value, (e) => (k(), U("option", {
					key: e,
					value: e
				}, K(m(e)), 9, Pv))), 128))], 40, Nv)]), e.method === "sepa_dd" ? (k(), U("label", Fv, [L("span", null, K(W(S)("rechnungswerk", "Mandat")), 1), L("select", {
					class: "rw-input",
					value: e.mandateId ?? "",
					onChange: d[2] ||= (e) => function(e) {
						r("update:mandateId", e === "" ? null : Number(e));
					}(e.target.value)
				}, [L("option", Lv, K(W(S)("rechnungswerk", "— Mandat wählen —")), 1), (k(!0), U(N, null, Y(a.value, (e) => (k(), U("option", {
					key: e.id,
					value: e.id
				}, K(function(e) {
					let t = e.scheme === "B2B" ? S("rechnungswerk", "Firmenlastschrift") : S("rechnungswerk", "Basislastschrift");
					return `${e.reference} · ${e.accountHolder} · ${e.ibanMasked} · ${t}`;
				}(e)), 9, Rv))), 128))], 40, Iv)])) : B("", !0)]),
				e.method === "sepa_dd" && (e.customerId === null || l.value || a.value.length >= W(500)) ? (k(), U("label", zv, [L("span", null, K(W(S)("rechnungswerk", "Mandat suchen (Referenz oder Kontoinhaber)")), 1), i(L("input", {
					"onUpdate:modelValue": d[3] ||= (e) => c.value = e,
					class: "rw-input",
					type: "search",
					maxlength: "70"
				}, null, 512), [[H, c.value]])])) : B("", !0),
				e.method === "sepa_dd" && s.value ? (k(), U("p", ey, K(W(S)("rechnungswerk", "Die Mandate konnten nicht geladen werden. Die bisherige Auswahl bleibt erhalten.")), 1)) : e.method === "sepa_dd" && o.value && a.value.length === 0 ? (k(), U("p", ty, K(W(S)("rechnungswerk", "Kein verwendbares Mandat für diesen Empfänger. Mandate kommen über die Schnittstelle herein.")), 1)) : B("", !0),
				e.method === "sepa_dd" ? (k(), U("p", ny, K(W(S)("rechnungswerk", "Die Rechnung kündigt den Einzug an; eingezogen wird am Fälligkeitstag. Er muss mindestens {days} Tage nach dem Rechnungsdatum liegen.", { days: e.prenoticeDays })), 1)) : B("", !0)
			], 64))]);
		};
	}
}), [["__scopeId", "data-v-066eafd2"]]), 
// src/components/DebitReturnDialog.vue?vue&type=script&setup=true&lang.ts
iy = { class: "rw-field rw-return-field" }, 
// src/components/DebitReturnDialog.vue
ay = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "DebitReturnDialog",
	props: {
		open: { type: Boolean },
		number: {},
		sequenceType: {}
	},
	emits: ["close", "confirm"],
	setup(e, { emit: t }) {
		let n = e, r = t, a = M("");
		E(() => n.open, (e) => {
			e && (a.value = "");
		});
		let o = x(() => {
			let e = S("rechnungswerk", "Die Lastschrift für Rechnung {number} ist zurückgekommen? Die Rechnung wird wieder fällig, ein erfasster Zahlungseingang wird zurückgenommen. Das Mandat wird nicht verändert.", { number: n.number ?? "" });
			return n.sequenceType === "OOFF" || n.sequenceType === "FNAL" ? e + " " + S("rechnungswerk", "Es war ein einmaliger oder letztmaliger Einzug: Ein erneuter Einzug ist nicht möglich, es bleiben eine Überweisung durch den Kunden oder der Storno.") : e;
		});
		return (t, n) => (k(), q(Tl, {
			open: e.open,
			name: W(S)("rechnungswerk", "Rücklastschrift erfassen"),
			message: o.value,
			confirmLabel: W(S)("rechnungswerk", "Erfassen"),
			onClose: n[1] ||= (e) => r("close"),
			onConfirm: n[2] ||= (e) => r("confirm", a.value)
		}, {
			default: X(() => [L("label", iy, [L("span", null, K(W(S)("rechnungswerk", "Grund (optional, z. B. Rückgabecode der Bank)")), 1), i(L("input", {
				"onUpdate:modelValue": n[0] ||= (e) => a.value = e,
				class: "rw-input rw-return-reason",
				type: "text",
				maxlength: "140"
			}, null, 512), [[H, a.value]])])]),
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
oy = (e = "") => pl("/direct-debits/due" + (e === "" ? "" : `?until=${encodeURIComponent(e)}`)), sy = () => pl("/sepa-batches"), cy = (e) => Nc(`/sepa-batches/${e}`), ly = (e, t) => Pc("/sepa-batches", { data: fl({
	invoiceIds: e,
	scheme: t
}) }), uy = (e) => Pc(`/sepa-batches/${e}/submit`, {}), dy = (e) => Pc(`/sepa-batches/${e}/discard`, {}), fy = (e) => {
	let t = document.createElement("a");
	t.href = jc(`/sepa-batches/${e}/xml`), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, py = (e, t) => Pc(`/invoices/${e}/debit-return`, { data: { reason: t.trim() === "" ? null : t.trim() } });
// src/utils/debitReturn.ts
async function my(e, t, n) {
	let r = await py(e, n), i = t ?? `#${e}`;
	return r.cancelled ? S("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist storniert; ein erfasster Zahlungseingang bleibt stehen.", { number: i }) : r.paymentCleared ? S("rechnungswerk", "Rücklastschrift für {number} erfasst; der Zahlungseingang ist zurückgenommen. Die Rechnung ist wieder fällig.", { number: i }) : S("rechnungswerk", "Rücklastschrift für {number} erfasst. Die Rechnung ist wieder fällig.", { number: i });
}
// src/utils/sendNotice.ts
function hy(e, t, n) {
	return e ? n === 1 ? S("rechnungswerk", "Angebot mit 1 Anhang an {to} gesendet.", { to: t }) : n > 1 ? S("rechnungswerk", "Angebot mit {count} Anhängen an {to} gesendet.", {
		to: t,
		count: n
	}) : S("rechnungswerk", "Angebot an {to} gesendet.", { to: t }) : n === 1 ? S("rechnungswerk", "Rechnung mit 1 Anhang an {to} gesendet.", { to: t }) : n > 1 ? S("rechnungswerk", "Rechnung mit {count} Anhängen an {to} gesendet.", {
		to: t,
		count: n
	}) : S("rechnungswerk", "Rechnung an {to} gesendet.", { to: t });
}
var gy = /* @__PURE__ */ new Set([
	"",
	"send_failed",
	"unknown"
]);
function _y(e, t = Date.now()) {
	return e.status !== "committed" || e.invoiceType === "quote" || !e.hasUploadMail ? !1 : e.datevStatus === "sending" ? function(e, t) {
		let n = e ? Date.parse(e) : NaN;
		return Number.isNaN(n) || t - n > 12e5;
	}(e.datevStatusAt ?? null, t) : gy.has(e.datevStatus ?? "");
}
// src/api/audit.ts
var vy = (e, t) => Nc(`/audit/documents/${e}?type=${encodeURIComponent(t)}`), yy = (e, t, n) => pl(`/audit?number=${encodeURIComponent(e)}&limit=${t}&offset=${n}`);
// src/utils/auditLabels.ts
function by(e) {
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
function xy(e) {
	let t = e.userDisplayName ?? S("rechnungswerk", "System");
	if (e.apiKeyId === null) return t;
	let n = e.apiKeyName ?? `#${e.apiKeyId}`;
	return S("rechnungswerk", "{person} über API-Schlüssel „{key}“", {
		person: t,
		key: n
	}, void 0, { escape: !1 });
}
function Sy(e) {
	return e.documentNumber ? e.documentNumber : e.documentType === "recurring" ? S("rechnungswerk", "Serie {id}", { id: e.documentId }) : e.documentType === "recurring_template" ? S("rechnungswerk", "Serienvorlage {id}", { id: e.documentId }) : e.documentType === "order" ? S("rechnungswerk", "Auftrag {id}", { id: e.documentId }) : e.documentType === "quote" ? S("rechnungswerk", "Angebotsentwurf {id}", { id: e.documentId }) : S("rechnungswerk", "Rechnungsentwurf {id}", { id: e.documentId });
}
function Cy(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(he(), {
		dateStyle: "short",
		timeStyle: "short"
	});
}
// src/components/AuditTrail.vue?vue&type=script&setup=true&lang.ts
var wy = { class: "rw-audit-trail" }, Ty = {
	key: 1,
	class: "rw-hint"
}, Ey = {
	key: 2,
	class: "rw-audit-trail__list"
}, Dy = { class: "rw-audit-trail__time" }, Oy = { class: "rw-audit-trail__action" }, ky = { class: "rw-muted" }, 
// src/components/AuditTrail.vue
Ay = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "AuditTrail",
	props: {
		documentId: {},
		documentType: {},
		refreshKey: {}
	},
	setup(e) {
		let t = e, n = M([]), r = M(!1), i = M(""), a = 0;
		return E(() => [
			t.documentId,
			t.documentType,
			t.refreshKey
		], async function() {
			let e = ++a;
			i.value = "";
			try {
				let r = await vy(t.documentId, t.documentType);
				e === a && (n.value = r);
			} catch {
				e === a && (i.value = S("rechnungswerk", "Der Verlauf konnte nicht geladen werden."));
			} finally {
				e === a && (r.value = !0);
			}
		}, { immediate: !0 }), (e, t) => (k(), U("div", wy, [i.value ? (k(), q(W(Q), {
			key: 0,
			type: "error",
			text: i.value
		}, null, 8, ["text"])) : r.value && n.value.length === 0 ? (k(), U("p", Ty, K(W(S)("rechnungswerk", "Noch keine Einträge. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1)) : (k(), U("ul", Ey, [(k(!0), U(N, null, Y(n.value, (e) => (k(), U("li", {
			key: e.id,
			class: "rw-audit-trail__item"
		}, [
			L("span", Dy, K(W(Cy)(e.createdAt)), 1),
			L("span", Oy, K(W(by)(e.action)), 1),
			L("span", ky, K(W(xy)(e)), 1)
		]))), 128))]))]));
	}
}), [["__scopeId", "data-v-841678e1"]]), 
// src/api/quotes.ts
jy = () => pl("/quotes"), My = (e) => {
	let t = document.createElement("a");
	t.href = ((e) => jc(`/quotes/${e}/pdf`))(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, Ny = (e, t) => Pc(`/quotes/${e}/send`, t), 
// src/stores/quoteStore.ts
Py = ur("quote", () => {
	let e = M([]), t = M(!1);
	E(nl, () => {
		e.value = [];
	}, { flush: "sync" });
	async function n() {
		t.value = !0;
		try {
			e.value = await jy();
		} finally {
			t.value = !1;
		}
	}
	return {
		quotes: e,
		loading: t,
		fetchAll: n,
		get: (e) => ((e) => Nc(`/quotes/${e}`))(e),
		create: async function(e) {
			let t = await ((e) => Pc("/quotes", { data: fl(e) }))(e);
			return await n(), t;
		},
		update: async function(e, t) {
			let r = await Fc(`/quotes/${e}`, { data: t });
			return await n(), r;
		},
		remove: async function(t) {
			await ((e) => Lc(`/quotes/${e}`))(t), e.value = e.value.filter((e) => e.id !== t);
		},
		commit: async function(e) {
			let t = await ((e) => Pc(`/quotes/${e}/commit`, {}))(e);
			return await n(), t;
		},
		accept: async function(e) {
			let t = await ((e) => Pc(`/quotes/${e}/accept`, {}))(e);
			return await n(), t;
		},
		reject: async function(e) {
			let t = await ((e) => Pc(`/quotes/${e}/reject`, {}))(e);
			return await n(), t;
		},
		convert: async function(e) {
			let t = await ((e) => Pc(`/quotes/${e}/convert`, {}))(e);
			return await n(), t;
		},
		revise: async function(e) {
			let t = await ((e) => Pc(`/quotes/${e}/revise`, {}))(e);
			return await n(), t;
		}
	};
}), 
// src/api/recurring.ts
Fy = (e = {}) => {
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
	return pl(`/recurring${t.size > 0 ? `?${t.toString()}` : ""}`);
}, Iy = (e, t) => {
	let n = t ? { headers: { "Idempotency-Key": t } } : void 0;
	return Pc("/recurring", { data: fl(e) }, n);
}, Ly = (e, t = {}) => {
	let n = new URLSearchParams();
	for (let e of ["limit", "offset"]) {
		let r = t[e];
		r != null && n.set(e, String(r));
	}
	return Nc(`/recurring/${e}/runs${n.size > 0 ? `?${n.toString()}` : ""}`);
}, 
// src/stores/recurringStore.ts
Ry = ur("recurring", () => {
	let e = M([]), t = M(!1);
	E(nl, () => {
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
		let i = n.limit ?? 100, a = n.offset ?? 0, o = [], s = nl.value;
		t.value = !0;
		try {
			for (;;) {
				let e = await Fy({
					...n,
					limit: i,
					offset: a
				});
				if (o.push(...e), e.length === 0 || e.length < i) break;
				a += e.length;
			}
			if (s !== nl.value) return await r(n);
			e.value = o;
		} finally {
			t.value = !1;
		}
	}
	return {
		series: e,
		loading: t,
		fetchAll: r,
		get: (e) => ((e) => Nc(`/recurring/${e}`))(e),
		create: async function(e) {
			let t = await Iy(e);
			return n(t), t;
		},
		update: async function(e, t) {
			let r = await Fc(`/recurring/${e}`, { data: t });
			return n(r), r;
		},
		remove: async function(t) {
			await ((e) => Lc(`/recurring/${e}`))(t), e.value = e.value.filter((e) => e.id !== t);
		},
		pause: async function(e) {
			let t = await ((e) => Pc(`/recurring/${e}/pause`, {}))(e);
			return n(t), t;
		},
		resume: async function(e, t) {
			let r = await Pc(`/recurring/${e}/resume`, { data: { catchUp: t } });
			return n(r), r;
		},
		end: async function(e) {
			let t = await ((e) => Pc(`/recurring/${e}/end`, {}))(e);
			return n(t), t;
		},
		preview: (e) => ((e) => Nc(`/recurring/${e}/preview`))(e),
		runs: (e, t = {}) => Ly(e, t)
	};
}), 
// src/api/products.ts
zy = () => Nc("/products"), e2 = (e) => Lc(`/products/${e}`), 
// src/stores/productStore.ts
t2 = ur("product", () => {
	let e = M([]), t = M(!1);
	return {
		products: e,
		loading: t,
		fetchAll: async function() {
			t.value = !0;
			try {
				e.value = await zy();
			} finally {
				t.value = !1;
			}
		},
		create: async function(t) {
			let n = await ((e) => Pc("/products", { data: e }))(t);
			return e.value.push(n), e.value.sort((e, t) => e.name.localeCompare(t.name)), n;
		},
		update: async function(t, n) {
			let r = await Fc(`/products/${t}`, { data: n }), i = e.value.findIndex((e) => e.id === t);
			return i >= 0 && (e.value[i] = r), e.value.sort((e, t) => e.name.localeCompare(t.name)), r;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await e2(t);
			} catch (t) {
				throw r && n >= 0 && e.value.splice(n, 0, r), t;
			}
		}
	};
}), 
// src/api/textSnippets.ts
n2 = () => Nc("/text-snippets"), r2 = (e) => Lc(`/text-snippets/${e}`);
// src/stores/textSnippetStore.ts
function i2(e) {
	e.sort((e, t) => e.docType.localeCompare(t.docType) || e.slot.localeCompare(t.slot) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
}
var a2 = ur("textSnippet", () => {
	let e = M([]), t = M(!1), n = M(!1);
	async function r() {
		t.value = !0;
		try {
			e.value = await n2(), n.value = !0;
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
			let n = await ((e) => Pc("/text-snippets", { data: e }))(t);
			return e.value.push(n), i(n), i2(e.value), n;
		},
		update: async function(t, n) {
			let r = await Fc(`/text-snippets/${t}`, { data: n }), a = e.value.findIndex((e) => e.id === t);
			return a >= 0 && (e.value[a] = r), i(r), i2(e.value), r;
		},
		remove: async function(t) {
			let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
			n >= 0 && e.value.splice(n, 1);
			try {
				await r2(t);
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
o2 = () => pl("/orders"), s2 = (e) => Nc(`/orders/${e}`), c2 = (e) => Pc("/orders", { data: fl(e) }), l2 = (e, t) => Fc(`/orders/${e}`, { data: t }), u2 = (e) => Lc(`/orders/${e}`), d2 = (e) => Pc(`/orders/${e}/final`, {}), f2 = (e, t) => Pc(`/orders/${e}/advances`, { data: t }), 
// src/api/me.ts
p2 = () => Nc("/me/contact"), m2 = (e) => Ic("/me/contact", { data: e }), 
// src/components/CompanyBadge.vue?vue&type=script&setup=true&lang.ts
h2 = { class: "rw-company" }, g2 = { class: "rw-company__text" }, _2 = { key: 0 }, 
// src/components/CompanyBadge.vue
v2 = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "CompanyBadge",
	props: {
		company: {},
		detail: {}
	},
	setup(e) {
		return (t, n) => (k(), U("div", h2, [V(Sl, { company: e.company }, null, 8, ["company"]), L("div", g2, [L("b", null, K(e.company.name || W(S)("rechnungswerk", "Firma ohne Namen")), 1), e.detail ? (k(), U("small", _2, K(e.detail), 1)) : B("", !0)])]));
	}
}), [["__scopeId", "data-v-642f3824"]]);
// src/utils/invoiceNumber.ts
function y2(e, t, n, r, i) {
	return e.replace(/\{YYYY\}/g, String(n).padStart(4, "0")).replace(/\{YY\}/g, String(n % 100).padStart(2, "0")).replace(/\{MM\}/g, String(r).padStart(2, "0")).replace(/\{DD\}/g, String(i).padStart(2, "0")).replace(/\{(#+)\}/g, (e, n) => String(t).padStart(n.length, "0"));
}
// src/utils/recurring.ts
function b2(e, t, n, r = null, i = !1) {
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
function x2(e) {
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
function S2(e) {
	return e ? new Intl.DateTimeFormat(he(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		timeZone: "UTC"
	}).format(/* @__PURE__ */ new Date(e + "T00:00:00Z")) : "—";
}
function C2(e) {
	return new Intl.DateTimeFormat(he(), {
		dateStyle: "short",
		timeStyle: "short"
	}).format(/* @__PURE__ */ new Date(e * 1e3));
}
// src/views/InvoiceEditorView.vue?vue&type=script&setup=true&lang.ts
var w2 = { class: "rw-view rw-view--narrow" }, T2 = { class: "rw-editor-head" }, E2 = {
	key: 0,
	class: "rw-status-group"
}, D2 = { class: "rw-status-tag" }, O2 = {
	key: 0,
	class: "rw-pill"
}, k2 = {
	key: 1,
	class: "rw-pill"
}, A2 = {
	key: 2,
	class: "rw-pill"
}, j2 = ["title"], M2 = {
	key: 14,
	class: "rw-section",
	"data-test": "sender"
}, N2 = {
	key: 0,
	class: "rw-hint"
}, P2 = {
	key: 15,
	class: "rw-section"
}, F2 = {
	key: 0,
	class: "rw-form-row"
}, I2 = { class: "rw-field" }, L2 = ["readonly", "placeholder"], R2 = { class: "rw-form-row" }, z2 = {
	key: 0,
	class: "rw-field invoice-no"
}, e4 = ["value"], t4 = { class: "rw-field" }, n4 = ["readonly"], r4 = { class: "rw-field" }, i4 = ["readonly"], a4 = { class: "rw-hint" }, o4 = ["open"], s4 = { class: "rw-form-row" }, c4 = { class: "rw-field" }, l4 = ["readonly"], u4 = { class: "rw-field" }, d4 = ["readonly"], f4 = {
	key: 0,
	class: "rw-field"
}, p4 = ["readonly", "placeholder"], m4 = {
	key: 1,
	class: "rw-field",
	"aria-hidden": "true"
}, h4 = { class: "rw-form-row" }, g4 = { class: "rw-field" }, _4 = ["readonly"], v4 = { class: "rw-field" }, y4 = ["readonly"], b4 = {
	key: 16,
	class: "rw-section rw-recurring-schedule"
}, x4 = { class: "rw-form-row" }, S4 = { class: "rw-field" }, C4 = ["readonly"], w4 = { class: "rw-form-row" }, T4 = { class: "rw-field" }, E4 = ["disabled"], D4 = { value: 1 }, O4 = { value: 3 }, k4 = { value: 6 }, A4 = { value: 12 }, j4 = { class: "rw-field" }, M4 = ["readonly", "disabled"], N4 = { class: "rw-field" }, P4 = ["readonly", "disabled"], F4 = { class: "rw-form-row" }, I4 = { class: "rw-field" }, L4 = ["disabled"], R4 = { value: "advance" }, z4 = { value: "arrears" }, e3 = { class: "rw-field" }, t3 = ["disabled"], n3 = { value: "calendar" }, r3 = { value: "from_run" }, i3 = { class: "rw-field" }, a3 = ["disabled"], o3 = { value: "none" }, s3 = { value: "count" }, c3 = { value: "date" }, l3 = {
	key: 0,
	class: "rw-form-row"
}, u3 = { class: "rw-field" }, d3 = ["readonly"], f3 = {
	key: 1,
	class: "rw-form-row"
}, p3 = { class: "rw-field" }, m3 = ["readonly"], h3 = { class: "rw-hint" }, g3 = {
	key: 3,
	class: "rw-recurring-preview"
}, _3 = {
	key: 4,
	class: "rw-hint"
}, v3 = {
	key: 17,
	class: "rw-section"
}, y3 = {
	key: 18,
	class: "rw-section"
}, b3 = {
	key: 1,
	class: "rw-hint"
}, x3 = {
	key: 2,
	class: "rw-table-wrap"
}, S3 = { class: "rw-table" }, C3 = { class: "num" }, w3 = { "data-test": "recurring-run-status" }, T3 = { key: 1 }, E3 = { class: "num" }, D3 = { class: "rw-section" }, O3 = {
	key: 0,
	class: "rw-form-row"
}, k3 = { class: "rw-field" }, A3 = { class: "rw-hint" }, j3 = { class: "rw-form-row" }, M3 = { class: "rw-field" }, N3 = ["readonly"], P3 = ["value"], F3 = { class: "rw-field" }, I3 = ["readonly"], L3 = { class: "rw-form-row" }, R3 = { class: "rw-field" }, z3 = ["readonly"], e6 = { class: "rw-hint" }, t6 = { class: "rw-form-row" }, n6 = { class: "rw-field" }, r6 = ["readonly"], i6 = { class: "rw-field rw-field--narrow" }, a6 = ["readonly"], o6 = { class: "rw-field" }, s6 = ["readonly"], c6 = { class: "rw-field rw-field--country" }, l6 = { class: "rw-form-row" }, u6 = { class: "rw-field" }, d6 = ["readonly"], f6 = { class: "rw-field" }, p6 = ["readonly"], m6 = { class: "rw-field" }, h6 = ["readonly"], g6 = { class: "rw-form-row" }, _6 = { class: "rw-field" }, v6 = ["readonly"], y6 = { class: "rw-field" }, b6 = ["readonly"], x6 = { class: "rw-section" }, S6 = { class: "rw-form-row" }, C6 = { class: "rw-field" }, w6 = ["readonly"], T6 = { class: "rw-field" }, E6 = ["readonly"], D6 = { class: "rw-field" }, O6 = ["readonly"], k6 = { class: "rw-hint" }, A6 = { class: "rw-section" }, j6 = { class: "rw-section-head" }, M6 = { class: "rw-field" }, N6 = ["readonly", "placeholder"], P6 = { class: "rw-section" }, F6 = {
	key: 19,
	class: "rw-section",
	"data-test": "deductions"
}, I6 = { class: "rw-hint" }, L6 = {
	key: 0,
	class: "rw-table-wrap"
}, R6 = { class: "rw-table" }, z6 = {
	key: 0,
	class: "num"
}, eb = { class: "num" }, tb = {
	key: 0,
	class: "num"
}, nb = { class: "num" }, rb = { class: "rw-section" }, ib = { class: "rw-taxsums" }, ab = { class: "rw-taxsums__fields" }, ob = { class: "rw-form-row" }, sb = { class: "rw-field" }, cb = ["disabled"], lb = { value: "" }, ub = { value: "reverse_charge" }, db = { value: "intra_community" }, fb = { value: "export" }, pb = { value: "exempt_domestic" }, mb = {
	key: 0,
	class: "rw-form-row"
}, hb = { class: "rw-field" }, gb = ["disabled"], _b = {
	key: 2,
	class: "rw-form-row"
}, vb = { class: "rw-field" }, yb = ["readonly", "placeholder"], bb = { class: "rw-totals" }, xb = { class: "rw-kpi-card" }, Sb = { class: "rw-kpi-row" }, Cb = {
	key: 0,
	class: "rw-kpi-row"
}, wb = {
	key: 1,
	class: "rw-kpi-row rw-kpi-row--muted"
}, Tb = { class: "rw-kpi-row rw-kpi-row--grand" }, Eb = {
	key: 20,
	class: "rw-section"
}, Db = { class: "rw-form-row" }, Ob = { class: "rw-field payterm-days" }, kb = ["readonly"], Ab = {
	key: 0,
	class: "rw-field"
}, jb = ["value"], Mb = {
	key: 1,
	class: "rw-field"
}, Nb = ["readonly", "placeholder"], Pb = {
	key: 21,
	class: "rw-section"
}, Fb = { class: "rw-form-row" }, Ib = { class: "rw-field payterm-days" }, Lb = ["readonly"], Rb = { class: "rw-field rw-checkbox-field" }, zb = { class: "rw-checkbox-row" }, e8 = ["disabled"], t8 = { class: "rw-hint" }, n8 = { class: "rw-section" }, r8 = { class: "rw-section-head" }, i8 = { class: "rw-field" }, a8 = ["readonly", "placeholder"], o8 = {
	key: 22,
	class: "rw-section"
}, s8 = [
	"onUpdate:modelValue",
	"readonly",
	"aria-label"
], c8 = { class: "rw-hint" }, l8 = {
	key: 23,
	class: "rw-section"
}, u8 = { class: "rw-hint" }, d8 = {
	key: 2,
	class: "rw-hint"
}, f8 = {
	key: 24,
	class: "rw-section"
}, p8 = { class: "rw-action-bar" }, m8 = { class: "rw-field rw-order-title" }, h8 = { class: "rw-resume-choice" }, g8 = ["src", "title"], 
// src/views/InvoiceEditorView.vue
_8 = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "InvoiceEditorView",
	props: { id: {} },
	setup(e) {
		let t = e, n = Ai(), r = ki(), a = nh(), o = Py(), s = Ry(), l = t2(), d = bh(), m = a2(), h = x(() => typeof n.name == "string" && n.name.startsWith("quote")), g = x(() => typeof n.name == "string" && n.name.startsWith("recurring")), _ = x(() => typeof n.name == "string" && n.name.startsWith("order")), v = x(() => h.value ? o : a), y = x(() => h.value ? "quote" : "invoice"), b = x(() => m.forSlot(y.value, "opening")), te = x(() => m.forSlot(y.value, "closing")), ne = x(() => [...b.value, ...te.value]), re = x(() => _.value ? "orders" : g.value ? "recurring" : h.value ? "quotes" : "invoices"), C = x(() => g.value ? "recurring-detail" : h.value ? "quote-detail" : "invoice-detail"), w = M(null), T = M(null), oe = M([]), se = M([]), ce = M(!1), le = M([]), ue = M(null), de = M(""), pe = () => ({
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
		}), D = ie(pe()), he = M(!1), O = M(0);
		E(w, () => {
			O.value++;
		});
		let ge = x(() => w.value?.billingKind === "partial"), _e = x(() => !g.value && w.value?.billingKind === "final"), ve = x(() => ge.value || _e.value), ye = x(() => _e.value ? w.value?.items.filter((e) => e.advanceInvoiceId != null) ?? [] : []), be = M([]), xe = x(() => _.value || ge.value), Se = x(() => {
			let e = g.value ? null : w.value;
			return e !== null && (e.status !== "draft" || ve.value || _.value && e.invoices?.some((e) => e.status !== "cancelled") === !0) ? e.smallBusiness === !0 : d.settings?.smallBusiness ?? !1;
		}), Ce = M(""), we = M([n1()]), Te = M([]), Ee = M(""), De = M(""), Oe = M(!1), ke = M(!1), Ae = M(!1), je = M(!1), Me = M(!1), Ne = M(""), A = M(null), Pe = yf(), Fe = M(!1), j = null, Ie = null, Le = M(!1), Re = M([]), ze = () => ({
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
		}), P = ie(ze()), tt = !1, nt = [
			"reverse_charge",
			"intra_community",
			"export",
			"exempt_domestic"
		], rt = x(() => Se.value || nt.includes(P.specialTaxCase));
		E(() => P.specialTaxCase, (e) => {
			if (e === "exempt_domestic" && P.taxExemptionReason.trim() === "") {
				let e = (d.settings?.exemptDomesticReasonDefault ?? "").trim();
				e !== "" && (P.taxExemptionReason = e);
			}
		});
		let it = x(() => {
			let e = Number.parseInt(String(P.paymentTermDays), 10);
			if (Number.isNaN(e)) return "";
			let t = (e) => /* @__PURE__ */ new Date(`${e}T12:00:00`);
			if (w.value?.dueDate) return t(w.value.dueDate).toLocaleDateString();
			let n = w.value?.issueDate ? t(w.value.issueDate) : /* @__PURE__ */ new Date();
			return n.setDate(n.getDate() + e), n.toLocaleDateString();
		}), ot = x(() => Pe.info?.canEdit === !0), st = x(() => g.value && !Sf()), ct = x(() => se.value.length > 0), lt = x(() => _.value && !t.id && !wf()), ut = x(() => ge.value && w.value?.status === "draft" && !wf()), I = x(() => _.value ? !ot.value || lt.value : g.value ? !ot.value || st.value || T.value?.status === "ended" : w.value !== null && w.value.status !== "draft"), dt = x(() => !I.value && P.paymentMethod === "sepa_dd" && Re.value.includes("PAYMENT_TERM_BELOW_PRENOTICE")), ft = {
			draft: Pp,
			committed: fc,
			cancelled: zp
		}, pt = {
			pending: lm,
			confirmed: im,
			unknown: mm,
			failed: zp,
			send_failed: sc,
			sending: mm
		}, ht = x(() => g.value && T.value ? {
			active: S("rechnungswerk", "Aktiv"),
			paused: S("rechnungswerk", "Angehalten"),
			ended: S("rechnungswerk", "Beendet")
		}[T.value.status] : w.value ? h.value && w.value.quoteStatus ? S("rechnungswerk", dh[w.value.quoteStatus] ?? w.value.status) : S("rechnungswerk", lh[w.value.status]) : ""), gt = x(() => w.value ? S("rechnungswerk", uh[w.value.invoiceType]) : ""), _t = x(() => {
			let e = {
				pending: S("rechnungswerk", "DATEV: gesendet"),
				confirmed: S("rechnungswerk", "DATEV: bestätigt"),
				failed: S("rechnungswerk", "DATEV: abgelehnt"),
				unknown: S("rechnungswerk", "DATEV: Antwort prüfen"),
				send_failed: S("rechnungswerk", "DATEV: nicht gesendet"),
				sending: S("rechnungswerk", "DATEV: Versand unklar")
			}, t = w.value?.datevStatus;
			return t ? e[t] ?? "" : "";
		}), vt = M(Date.now()), yt = window.setInterval(() => {
			vt.value = Date.now();
		}, 3e4), bt = x(() => w.value ? _y({
			status: w.value.status,
			invoiceType: w.value.invoiceType,
			datevStatus: w.value.datevStatus,
			datevStatusAt: w.value.datevStatusAt,
			hasUploadMail: !!(d.settings?.datevUploadMail ?? "").trim()
		}, vt.value) : !1), xt = x(() => w.value ? w.value.relatedNumber ? S("rechnungswerk", "{type} zu Rechnung {number}", {
			type: gt.value,
			number: w.value.relatedNumber
		}) : gt.value : ""), St = x(() => {
			let e = d.settings;
			return !h.value && !g.value && !_.value && !!e && !e.vatId?.trim() && !e.registerNumber?.trim();
		}), Ct = x(() => !!d.settings?.datevAutoSend && !!d.settings.datevUploadMail), wt = x(() => {
			if (h.value) return S("rechnungswerk", "Das Angebot erhält seine endgültige Nummer und ist danach unveränderbar.");
			let e = S("rechnungswerk", "Die Rechnung erhält ihre endgültige Nummer und kann danach nur noch storniert werden.");
			return Ct.value ? e + " " + S("rechnungswerk", "Sie wird automatisch an DATEV übergeben.") : e;
		});
		function Tt(e, t) {
			return [e.trim() === "" ? h.value ? "Guten Tag,\n\nanbei erhalten Sie unser Angebot als PDF." : "Guten Tag,\n\nanbei erhalten Sie Ihre Rechnung als E-Rechnung (ZUGFeRD-PDF)." : e.trim(), t.trim()].filter((e) => e !== "").join("\n\n");
		}
		let Et = x(() => Tt(w.value?.greeting ?? m.defaultContent(y.value, "opening"), w.value?.extraText ?? m.defaultContent(y.value, "closing"))), Dt = M(null), Ot = x(() => Dt.value?.openFailure === "commit_failed" ? S("rechnungswerk", "Das automatische Festschreiben ist gescheitert. Schreibe die Rechnung von Hand fest; falls etwas fehlt, siehst du dabei den Grund.") : Dt.value?.errorCode === "RECURRING_SEND_UNCLEAR" ? S("rechnungswerk", "Der automatische Versand brach ab. Ob die E-Mail hinausging, ist unklar. Bitte prüfe das, bevor du die Rechnung erneut sendest.") : S("rechnungswerk", "Diese Rechnung wurde nicht automatisch an den Kunden gesendet. Bitte sende sie von Hand.")), kt = x(() => _.value ? Ce.value.trim() || S("rechnungswerk", "Neuer Auftrag") : g.value ? T.value?.name?.trim() || de.value.trim() || S("rechnungswerk", "Neue Serie") : w.value ? w.value.number ?? S("rechnungswerk", "Entwurf") : h.value ? S("rechnungswerk", "Neues Angebot") : S("rechnungswerk", "Neue Rechnung")), At = x(() => {
			if (P.roundingAdjustmentCents === "") return 0;
			let e = Number(P.roundingAdjustmentCents), t = Math.round(e * 100);
			return Number.isSafeInteger(t) ? t : 0;
		}), jt = x(() => Math.abs(At.value) > 99), Mt = x(() => o1([...we.value.map((e) => ({
			taxRateBp: e.taxRateBp,
			lineTotalCents: a1(e.quantity, ap(e.priceInput))
		})), ...ye.value], rt.value, At.value)), z = x(() => _e.value && w.value?.status === "draft" && (Mt.value.subtotalCents < 0 || Mt.value.totalCents < 0)), Nt = x(() => Mt.value.subtotalCents >= 0 && Mt.value.totalCents >= Mt.value.roundingAdjustmentCents), Ft = x(() => Mt.value.taxBreakdown.reduce((e, t) => e + t.taxCents, 0)), It = 0;
		at(async () => {
			let e = ++It;
			try {
				if (await Promise.all([
					l.fetchAll(),
					d.fetch(),
					m.ensureLoaded()
				]), e !== It) return;
				t.id ? await fn(Number(t.id), e) : await tn(e);
			} catch (e) {
				yr(e, S("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}), E(() => [n.name, t.id], async ([, e]) => {
			let t = ++It;
			try {
				if (!e) Lt(), await tn(t);
				else {
					let n = g.value ? T.value?.id : w.value?.id, r = w.value !== null && (w.value.invoiceType === "quote" !== h.value || w.value.invoiceType === "order" !== _.value || g.value && w.value.invoiceType !== "recurring_template" || !g.value && w.value.invoiceType === "recurring_template");
					(n !== Number(e) || r) && (Lt(), await fn(Number(e), t));
				}
			} catch (e) {
				yr(e, S("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function Lt() {
			be.value = [], w.value = null, T.value = null, oe.value = [], ce.value = !1, se.value = [], le.value = [], ue.value = null, de.value = "", Ce.value = "", Object.assign(D, pe()), he.value = !1, Ie = null, we.value = [n1()], Te.value = [], Ee.value = "", De.value = "", je.value = !1, Me.value = !1, Ne.value = "", A.value = null, Fe.value = !1, Object.assign(P, ze()), j = null, Le.value = !1, Re.value = [], Dt.value = null;
		}
		function Rt(e) {
			P.customerId = e.customerId ?? null, P.recipientName = e.recipientName ?? "", P.recipientEmail = e.recipientEmail ?? "", P.recipientAddressAddition = e.recipientAddressAddition ?? "", P.recipientAddress = e.recipientAddress ?? "", P.recipientPostalCode = e.recipientPostalCode ?? "", P.recipientCity = e.recipientCity ?? "", P.recipientCountry = e.recipientCountry ?? "DE", P.recipientVatId = e.recipientVatId ?? "", P.supplierNumber = e.supplierNumber ?? "", P.recipientCustomerNumber = e.recipientCustomerNumber ?? "", P.recipientContactId = e.recipientContactId ?? "", P.recipientContactPerson = e.recipientContactPerson ?? "", P.recipientPhone = e.recipientPhone ?? "", P.sellerContactPerson = e.sellerContactPerson ?? "", P.sellerContactPhone = e.sellerContactPhone ?? "", P.sellerContactEmail = e.sellerContactEmail ?? "", P.performancePeriodStart = e.performancePeriodStart ?? e.performanceDate ?? "", P.performancePeriodEnd = e.performancePeriodEnd ?? "", P.referenceNumber = e.referenceNumber ?? "", P.orderNumber = e.orderNumber ?? "", P.buyerReference = e.buyerReference ?? "", P.contractNumber = e.contractNumber ?? "", P.projectReference = e.projectReference ?? "", Fe.value = [
				P.referenceNumber,
				P.orderNumber,
				h.value ? "" : P.buyerReference,
				P.contractNumber,
				P.projectReference
			].some((e) => e.trim() !== ""), Te.value = [...e.notes ?? []], P.specialTaxCase = e.specialTaxCase ?? "", P.taxExemptionReason = e.taxExemptionReason ?? "", P.greeting = e.greeting ?? "", P.extraText = e.extraText ?? "", P.paymentTermDays = e.paymentTermDays ?? "", P.paymentMethod = e.paymentMethod ?? "transfer", P.mandateId = e.mandateId ?? null, P.roundingAdjustmentCents = e.roundingAdjustmentCents ? (e.roundingAdjustmentCents / 100).toFixed(2) : "", P.discountTerms = e.discountTerms ?? "", P.validUntil = e.validUntil ?? "", Ce.value = e.orderTitle ?? "", P.offerFreeform = e.offerFreeform ?? !1;
			let t = e.invoiceType === "cancellation" ? e.items : e.items.filter((e) => e.advanceInvoiceId == null);
			we.value = t.length > 0 ? t.map(r1) : [n1()];
		}
		function zt(e = "") {
			Object.assign(D, pe(), {
				startDate: e,
				anchorDay: e ? Number(e.slice(-2)) : 1
			});
		}
		function en() {
			if (I.value || !/^\d{4}-\d{2}-\d{2}$/.test(D.startDate)) return;
			let [e, t, n] = D.startDate.split("-").map(Number), r = new Date(Date.UTC(e, t, 0)).getUTCDate();
			n !== Math.min(D.anchorDay, r) && (D.anchorDay = Math.min(n, r));
		}
		async function tn(e = It) {
			let t = d.settings;
			g.value && zt(t?.today ?? ""), P.greeting = m.defaultContent(y.value, "opening"), P.extraText = m.defaultContent(y.value, "closing"), P.paymentTermDays = h.value ? "" : t?.defaultPaymentTermDays ?? "", tt = !1;
			let r = null;
			if (g.value && typeof n.query.fromInvoiceId == "string") {
				let t = Number(n.query.fromInvoiceId);
				if (Number.isInteger(t) && t > 0) {
					if (r = await a.get(t), e !== It || ul(r.companyId) && (await d.fetch(), e !== It)) return;
					ue.value = t, Rt(r);
				}
			}
			if (!r) {
				let n = {
					person: "",
					phone: "",
					email: ""
				};
				try {
					n = await p2();
				} catch {}
				if (e !== It) return;
				P.sellerContactPerson = n.person || (t?.contactPerson ?? ""), P.sellerContactPhone = n.phone || (t?.contactPhone ?? ""), P.sellerContactEmail = n.email || (t?.contactEmail ?? "");
			}
			wn();
		}
		let nn = x(() => w.value === null && T.value === null), rn = x(() => {
			if (!il.value) return null;
			let e = T.value?.companyId ?? w.value?.companyId;
			return e == null ? al.value : tl.value.find((t) => t.id === e) ?? null;
		}), an = x(() => {
			let e = nn.value && !t.id ? rn.value : null;
			return e?.archived ? "archived" : e && !e.first && !Cf() ? "werkplus" : null;
		}), sn = M(!1), G = x(() => sn.value || an.value !== null), cn = x(() => {
			let e = d.settings;
			if (!e || e.id !== rn.value?.id) return "";
			let t = [(e.companyAddress ?? "").split("\n").map((e) => e.trim()).filter((e) => e !== "").join(", ")], n = (e.today ?? "").split("-").map(Number);
			if (nn.value && !_.value && !g.value && n.length === 3) {
				let [r, i, a, o] = h.value ? [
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
				t.push(S("rechnungswerk", "nächste Nummer {number}", { number: y2(r, s + 1, n[0], n[1], n[2]) }, void 0, { escape: !1 }));
			}
			return t.filter((e) => e !== "").join(" · ");
		}), ln = () => nn.value && Tn();
		yl(ln);
		let un = !1;
		vn(() => {
			bl(ln), un = !0, It++;
		});
		let dn = /* @__PURE__ */ new WeakMap();
		E(nl, async () => {
			if (!nn.value || t.id || !Le.value) return;
			let e = d.settings;
			P.mandateId = null, e?.smallBusiness || we.value.forEach((e) => dn.set(e, e.taxRateBp)), sn.value = !0;
			try {
				await d.fetch();
			} catch (e) {
				yr(e, S("rechnungswerk", "Laden fehlgeschlagen"));
				return;
			}
			sn.value = !1;
			let n = d.settings;
			(function(e, t) {
				if (t && !t.smallBusiness) for (let n of we.value) {
					let r = n.name.trim() === "" && n.description.trim() === "";
					if (e?.smallBusiness) {
						let e = l.products.find((e) => e.id === n.productId)?.defaultTaxRateBp;
						n.taxRateBp = (r ? void 0 : dn.get(n) ?? e) ?? t.defaultTaxRateBp;
					} else r && n.taxRateBp === e?.defaultTaxRateBp && (n.taxRateBp = t.defaultTaxRateBp);
				}
			})(e, n), !h.value && !tt && P.paymentTermDays === (e?.defaultPaymentTermDays ?? "") && (P.paymentTermDays = n?.defaultPaymentTermDays ?? "");
			for (let [t, r] of [
				["sellerContactPerson", "contactPerson"],
				["sellerContactPhone", "contactPhone"],
				["sellerContactEmail", "contactEmail"]
			]) P[t] === (e?.[r] ?? "") && (P[t] = n?.[r] ?? "");
			P.taxExemptionReason !== "" && P.taxExemptionReason === e?.exemptDomesticReasonDefault && (P.taxExemptionReason = n?.exemptDomesticReasonDefault ?? "");
		});
		async function fn(e, t = It) {
			let n = null, r;
			if (g.value) {
				n = await s.get(e);
				let [i, a] = await Promise.all([s.preview(e), s.runs(e).catch(() => null)]);
				if (t !== It) return;
				r = n.template, oe.value = i.periods ?? [], se.value = a ?? [], ce.value = a === null, le.value = n.unknownPlaceholders ?? [];
			} else r = _.value ? await s2(e) : await v.value.get(e), gn(r, t);
			t === It && (un || ul(n?.companyId ?? r.companyId) && (await d.fetch(), t !== It) || (be.value = [], pn(r, t), T.value = n, w.value = r, ue.value = null, n ? (de.value = n.name, Object.assign(D, x2(n))) : (de.value = "", Object.assign(D, pe())), Rt(r), wn()));
		}
		async function pn(e, t) {
			if (e.billingKind !== "final" || e.status !== "draft" || e.orderId == null) return;
			let n = await s2(e.orderId).catch(() => null);
			n !== null && t === It && (be.value = n.invoices.filter((e) => e.billingKind === "partial" && (e.status === "draft" || e.status === "committed" && e.paymentStatus !== "paid")).map((e) => e.number ?? S("rechnungswerk", "(Entwurf)")));
		}
		function mn() {
			Te.value.push("");
		}
		let hn = 0;
		async function gn(e, t) {
			if (!(h.value || e.recurringId == null)) try {
				let n = ++hn, r = await s.runs(e.recurringId);
				t === It && n === hn && (Dt.value = r.find((t) => t.invoiceId === e.id && t.openFailure !== null) ?? null);
			} catch {}
		}
		async function _n(e) {
			try {
				let t = await s.runs(e);
				e === (T.value?.id ?? null) && (se.value = t, ce.value = !1);
			} catch {}
		}
		function yn(e) {
			P.customerId = e.id, P.recipientName = e.name, P.recipientContactId = "", P.recipientEmail = e.email ?? "", P.recipientAddressAddition = e.addressAddition ?? "", P.recipientAddress = e.address ?? "", P.recipientPostalCode = e.postalCode ?? "", P.recipientCity = e.city ?? "", P.recipientCountry = e.country ?? "DE", P.recipientVatId = e.vatId ?? "", P.supplierNumber = e.supplierNumber ?? "", P.recipientCustomerNumber = e.customerNumber ?? "", P.recipientContactPerson = e.contactPerson ?? "", P.recipientPhone = e.phone ?? "", e.defaultPaymentTermDays != null && (P.paymentTermDays = e.defaultPaymentTermDays, tt = !0);
		}
		function bn(e) {
			P.customerId = null, P.recipientName = e.name, P.recipientEmail = e.email, e.phone && (P.recipientPhone = e.phone), P.recipientAddressAddition = "", P.supplierNumber = "", P.recipientCustomerNumber = "", P.recipientAddress = e.address, P.recipientPostalCode = e.postalCode, P.recipientCity = e.city, e.country && (P.recipientCountry = e.country);
		}
		function xn() {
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
				roundingAdjustmentCents: At.value,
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
			return h.value ? (r.validUntil = P.validUntil === "" ? null : P.validUntil, r.offerFreeform = P.offerFreeform, r.paymentTermDays = null, r.discountTerms = null) : (delete r.validUntil, delete r.offerFreeform), _.value && (r.orderTitle = Ce.value.trim(), delete r.roundingAdjustmentCents, delete r.discountTerms), ge.value && (delete r.items, delete r.customerId, delete r.specialTaxCase, delete r.taxExemptionReason, delete r.roundingAdjustmentCents, delete r.discountTerms), _e.value && (delete r.customerId, delete r.specialTaxCase, delete r.taxExemptionReason), r;
		}
		let Sn = null;
		function Cn() {
			return g.value ? b2(xn(), de.value, D, ue.value, he.value) : xn();
		}
		function wn(e = JSON.stringify(Cn())) {
			j = e, Ie = { ...D }, Le.value = !0;
		}
		function Tn() {
			return !I.value && j !== null && JSON.stringify(Cn()) !== j;
		}
		function En(e) {
			return !Tn() || (Sn = e.fullPath, A.value = "leave", !1);
		}
		function Dn(e) {
			A.value = null;
			let t = Sn;
			Sn = null, e && t !== null && (j = null, r.push(t));
		}
		function On(e) {
			Tn() && e.preventDefault();
		}
		(function(e) {
			Ti(mt(c, {}), "leaveGuards", e);
		})(En), function(e) {
			Ti(mt(c, {}), "updateGuards", e);
		}(En), at(() => window.addEventListener("beforeunload", On)), vn(() => {
			window.removeEventListener("beforeunload", On), window.clearInterval(yt);
		});
		async function kn(e = !1) {
			if (st.value || lt.value) return null;
			if (g.value && !e && function() {
				if (!g.value || D.startDate === "") return !1;
				let e = d.settings?.today;
				return !e || D.startDate >= e ? !1 : T.value === null || Ie === null || D.intervalMonths !== Ie.intervalMonths || D.anchorDay !== Ie.anchorDay || D.startDate !== Ie.startDate;
			}()) return he.value = !1, A.value = "catchUp", null;
			Ee.value = "", Oe.value = !0;
			try {
				if (g.value) {
					let e = b2(xn(), de.value, D, ue.value, he.value), t = T.value === null, n = t ? await s.create(e) : await s.update(T.value.id, e);
					return T.value = n, w.value = n.template, de.value = n.name, Object.assign(D, x2(n)), oe.value = n.preview?.periods ?? [], le.value = n.unknownPlaceholders ?? [], Re.value = n.warnings ?? [], ue.value = null, _n(n.id), wn(JSON.stringify(b2(xn(), n.name, D, null, he.value))), t && r.replace({
						name: "recurring-detail",
						params: { id: String(n.id) }
					}), n;
				}
				let e = xn();
				if (_.value) {
					let n = t.id ? await l2(Number(t.id), e) : await c2(e);
					return j = null, r.push({
						name: "order-detail",
						params: { id: String(n.id) }
					}), n;
				}
				let n = !w.value, i = w.value ? await v.value.update(w.value.id, e) : await v.value.create(e);
				return w.value = i, Re.value = i.warnings ?? [], wn(JSON.stringify(e)), n && r.replace({
					name: C.value,
					params: { id: String(i.id) }
				}), i;
			} catch (e) {
				return yr(e, S("rechnungswerk", "Speichern fehlgeschlagen")), null;
			} finally {
				Oe.value = !1;
			}
		}
		async function An() {
			let e = await kn();
			e && (Ne.value = h.value ? ((e) => jc(`/quotes/${e}/preview`) + "?t=" + Date.now())(e.id) : ((e) => jc(`/invoices/${e}/preview`) + "?t=" + Date.now())(e.id), Me.value = !0);
		}
		function jn(e) {
			e || (Me.value = !1, Ne.value = "");
		}
		function Mn() {
			A.value = "finalize";
		}
		function Nn() {
			A.value = "delete";
		}
		function Pn() {
			A.value = "cancel";
		}
		function Fn() {
			A.value = "convert";
		}
		function In() {
			A.value = "revise";
		}
		function Ln() {
			A.value = null, he.value = !1;
		}
		async function Rn() {
			A.value = null, await kn(!0);
		}
		let zn = x(() => h.value && w.value?.status === "committed" && !["converted", "superseded"].includes(w.value?.quoteStatus ?? "")), er = x(() => h.value && w.value?.status === "committed" && [
			"open",
			"expired",
			"accepted"
		].includes(w.value?.quoteStatus ?? "")), tr = x(() => h.value && w.value?.status === "committed" && ["open", "expired"].includes(w.value?.quoteStatus ?? ""));
		function nr() {
			w.value && r.push({
				name: "einvoice-check",
				query: { invoice: String(w.value.id) }
			});
		}
		function rr() {
			w.value && (h.value ? My(w.value.id) : zm(w.value.id));
		}
		function ir() {
			Sf() && w.value && r.push({
				name: "recurring-new",
				query: { fromInvoiceId: String(w.value.id) }
			});
		}
		async function ar() {
			A.value = null;
			let e = await kn();
			if (e) {
				Oe.value = !0;
				try {
					let t = await v.value.commit(e.id);
					if (gn(t, It), w.value = t, De.value = "", h.value) De.value = S("rechnungswerk", "Angebot festgeschrieben.");
					else {
						let e = t.datevMailSent;
						e === !0 ? De.value = S("rechnungswerk", "Festgeschrieben. E-Rechnung wurde automatisch an DATEV gesendet.") : e === null && (Ee.value = S("rechnungswerk", "Rechnung festgeschrieben, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich die Rechnung nachsenden."));
					}
				} catch (e) {
					yr(e, S("rechnungswerk", "Festschreiben fehlgeschlagen"));
				} finally {
					Oe.value = !1;
				}
			}
		}
		async function or() {
			if (w.value) {
				Oe.value = !0, Ee.value = "";
				try {
					w.value = await o.accept(w.value.id), De.value = S("rechnungswerk", "Angebot als angenommen markiert.");
				} catch (e) {
					yr(e, S("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					Oe.value = !1;
				}
			}
		}
		async function sr() {
			if (w.value) {
				Oe.value = !0, Ee.value = "";
				try {
					w.value = await o.reject(w.value.id), De.value = S("rechnungswerk", "Angebot als abgelehnt markiert.");
				} catch (e) {
					yr(e, S("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					Oe.value = !1;
				}
			}
		}
		async function cr() {
			if (A.value = null, w.value) {
				Oe.value = !0, Ee.value = "";
				try {
					let e = await o.convert(w.value.id);
					r.push({
						name: "invoice-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					yr(e, S("rechnungswerk", "Übernahme fehlgeschlagen"));
				} finally {
					Oe.value = !1;
				}
			}
		}
		function lr() {
			Ce.value = "", A.value = "order";
		}
		async function ur() {
			if (A.value = null, w.value) {
				Oe.value = !0, Ee.value = "";
				try {
					let e = await c2({
						quoteId: w.value.id,
						orderTitle: Ce.value.trim()
					});
					r.push({
						name: "order-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					yr(e, S("rechnungswerk", "Anlegen fehlgeschlagen"));
				} finally {
					Oe.value = !1;
				}
			}
		}
		async function dr() {
			if (A.value = null, w.value) {
				Oe.value = !0, Ee.value = "";
				try {
					let e = await o.revise(w.value.id);
					r.push({
						name: "quote-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					yr(e, S("rechnungswerk", "Revidieren fehlgeschlagen"));
				} finally {
					Oe.value = !1;
				}
			}
		}
		async function fr(e) {
			if (w.value) {
				ke.value = !0, Ee.value = "";
				try {
					let t = h.value ? await Ny(w.value.id, e) : await eh(w.value.id, e);
					O.value++, hn++, Dt.value = null, je.value = !1, De.value = hy(h.value, e.to, t.attachments?.length ?? 0);
				} catch (e) {
					yr(e, S("rechnungswerk", "Versand fehlgeschlagen"));
				} finally {
					ke.value = !1;
				}
			}
		}
		async function pr() {
			if (A.value = null, g.value) {
				if (!T.value) {
					vr();
					return;
				}
				Oe.value = !0;
				try {
					await s.remove(T.value.id), j = null, vr();
				} catch (e) {
					yr(e, S("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					Oe.value = !1;
				}
			} else if (!w.value) vr();
			else {
				Oe.value = !0;
				try {
					await v.value.remove(w.value.id), j = null, vr();
				} catch (e) {
					yr(e, S("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					Oe.value = !1;
				}
			}
		}
		function mr() {
			A.value = "debitReturn";
		}
		async function hr(e) {
			if (A.value = null, w.value) {
				Oe.value = !0;
				try {
					let t = await my(w.value.id, w.value.number, e);
					await fn(w.value.id), De.value = t;
				} catch (e) {
					yr(e, S("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					Oe.value = !1;
				}
			}
		}
		async function gr() {
			if (A.value = null, w.value) {
				Oe.value = !0;
				try {
					let e = await a.cancel(w.value.id), t = e.datevMailSent;
					await fn(e.id), De.value = "", t === !0 ? De.value = S("rechnungswerk", "Storniert. Der Stornobeleg wurde automatisch an DATEV gesendet.") : t === null && (Ee.value = S("rechnungswerk", "Storno erstellt, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich der Stornobeleg nachsenden."));
				} catch (e) {
					yr(e, S("rechnungswerk", "Stornieren fehlgeschlagen"));
				} finally {
					Oe.value = !1;
				}
			}
		}
		async function _r() {
			if (w.value) {
				Ae.value = !0, Ee.value = "", De.value = "";
				try {
					let e = await th(w.value.id);
					await fn(w.value.id), e.sent ? De.value = S("rechnungswerk", "Rechnung wurde an DATEV gesendet.") : Ee.value = S("rechnungswerk", "Der DATEV-Versand ist fehlgeschlagen.");
				} catch (e) {
					yr(e, S("rechnungswerk", "DATEV-Versand fehlgeschlagen"));
				} finally {
					Ae.value = !1;
				}
			}
		}
		function vr() {
			r.push({ name: re.value });
		}
		function yr(e, t) {
			Ee.value = e.message ?? t, console.error("[rechnungswerk] editor:", e);
		}
		return (e, t) => {
			let n = p("router-link"), r = u("tooltip");
			return k(), U("div", w2, [
				L("div", T2, [V(W(Pt), null, {
					default: X(() => [V(W(on), {
						name: _.value ? W(S)("rechnungswerk", "Aufträge") : g.value ? W(S)("rechnungswerk", "Serienrechnungen") : h.value ? W(S)("rechnungswerk", "Angebote") : W(S)("rechnungswerk", "Rechnungen"),
						to: { name: re.value }
					}, null, 8, ["name", "to"]), V(W(on), { name: kt.value }, null, 8, ["name"])]),
					_: 1
				}), w.value && !_.value ? (k(), U("span", E2, [
					L("span", D2, [(k(), q(fe(((e) => ft[e] ?? Pp)(w.value.status)), {
						size: 18,
						class: R(["rw-sicon", `rw-sicon--${w.value.status}`])
					}, null, 8, ["class"])), F(" " + K(ht.value), 1)]),
					!h.value && w.value.invoiceType !== "invoice" ? i((k(), U("span", O2, [F(K(gt.value), 1)])), [[r, xt.value]]) : B("", !0),
					w.value.billingKind ? (k(), U("span", k2, K(w.value.billingKind === "final" ? W(S)("rechnungswerk", "Schlussrechnung") : W(S)("rechnungswerk", "Abschlag")), 1)) : B("", !0),
					h.value && w.value.relatedQuoteNumber ? (k(), U("span", A2, K(W(S)("rechnungswerk", "Revision von {number}", { number: w.value.relatedQuoteNumber })), 1)) : B("", !0),
					w.value.datevStatus && _t.value ? (k(), U("span", {
						key: 3,
						class: "rw-status-tag",
						title: W(S)("rechnungswerk", "DATEV-Übergabe")
					}, [(k(), q(fe(((e) => pt[e] ?? mm)(w.value.datevStatus)), {
						size: 18,
						class: R(["rw-sicon", `rw-sicon--datev-${w.value.datevStatus}`])
					}, null, 8, ["class"])), F(" " + K(_t.value), 1)], 8, j2)) : B("", !0)
				])) : B("", !0)]),
				Ee.value ? (k(), q(W(Q), {
					key: 0,
					type: "error",
					text: Ee.value
				}, null, 8, ["text"])) : B("", !0),
				De.value ? (k(), q(W(Q), {
					key: 1,
					type: "success",
					text: De.value
				}, null, 8, ["text"])) : B("", !0),
				lt.value ? (k(), q(W(Q), {
					key: 2,
					type: "info",
					text: W(S)("rechnungswerk", "Neue Aufträge und Abschlagsrechnungen sind Teil von WerkPlus. Angefangene Aufträge kannst du weiter bearbeiten.")
				}, {
					actions: X(() => [V(Sd)]),
					_: 1
				}, 8, ["text"])) : B("", !0),
				ut.value ? (k(), q(W(Q), {
					key: 3,
					type: "info",
					text: W(S)("rechnungswerk", "Abschlagsrechnungen sind Teil von WerkPlus. Ohne WerkPlus lässt sich dieser Entwurf nicht festschreiben.")
				}, {
					actions: X(() => [V(Sd)]),
					_: 1
				}, 8, ["text"])) : B("", !0),
				be.value.length > 0 ? (k(), q(W(Q), {
					key: 4,
					type: "warning",
					"data-test": "open-advances"
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Noch nicht erledigte Abschläge: {list}. Erfasse im Auftrag zuerst die Zahlung, storniere sie oder lösche den Entwurf. Danach lässt sich die Schlussrechnung festschreiben.", { list: be.value.join(", ") }, void 0, { escape: !1 })), 1)]),
					_: 1
				})) : z.value ? (k(), q(W(Q), {
					key: 5,
					type: "warning",
					text: Nt.value ? W(S)("rechnungswerk", "Der Rundungsausgleich ist höher als der Rest. Setze ihn auf 0, dann lässt sich die Schlussrechnung festschreiben.") : W(S)("rechnungswerk", "Die erhaltenen Abschläge sind höher als die Endsumme. So lässt sich die Schlussrechnung nicht festschreiben.")
				}, null, 8, ["text"])) : B("", !0),
				I.value && !st.value && !lt.value ? (k(), q(W(Q), {
					key: 6,
					type: "info",
					text: _.value ? W(S)("rechnungswerk", "Du hast keine Berechtigung, diesen Auftrag zu ändern.") : g.value ? T.value?.status === "ended" ? W(S)("rechnungswerk", "Diese Serie ist beendet und kann nicht mehr geändert werden.") : W(S)("rechnungswerk", "Du hast keine Berechtigung, diese Serie zu ändern.") : h.value ? W(S)("rechnungswerk", "Dieses Angebot ist festgeschrieben und kann nicht mehr geändert werden.") : W(S)("rechnungswerk", "Diese Rechnung ist festgeschrieben und kann nicht mehr geändert werden.")
				}, null, 8, ["text"])) : B("", !0),
				an.value === "archived" ? (k(), q(W(Q), {
					key: 7,
					type: "warning",
					text: W(S)("rechnungswerk", "Diese Firma ist archiviert. Neue Belege sind nicht möglich.")
				}, null, 8, ["text"])) : an.value === "werkplus" ? (k(), q(W(Q), {
					key: 8,
					type: "info",
					text: W(S)("rechnungswerk", "Weitere Firmen gehören zu WerkPlus. Die erste Firma bleibt kostenlos.")
				}, {
					actions: X(() => [V(Sd)]),
					_: 1
				}, 8, ["text"])) : B("", !0),
				st.value ? (k(), q(W(Q), {
					key: 9,
					type: "info",
					text: W(S)("rechnungswerk", "Serienrechnungen sind Teil von WerkPlus. Der geplante Lauf ist pausiert.")
				}, {
					actions: X(() => [V(Sd)]),
					_: 1
				}, 8, ["text"])) : B("", !0),
				!h.value && w.value?.documentBackfilled ? (k(), q(W(Q), {
					key: 10,
					type: "info",
					text: W(S)("rechnungswerk", "Dieser Beleg wurde nicht beim Festschreiben abgelegt, sondern später aus dem Datensatz erzeugt. Beträge, Positionen und Steuerausweis stimmen; Firmendaten und Layout entsprechen dem heutigen Stand, nicht dem von damals.")
				}, null, 8, ["text"])) : B("", !0),
				!g.value && w.value?.recurringId != null ? (k(), q(W(Q), {
					key: 11,
					type: "info"
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Diese Rechnung wurde aus einer Serie erzeugt.")) + " ", 1), V(n, {
						class: "rw-doc-link",
						to: {
							name: "recurring-detail",
							params: { id: String(w.value.recurringId) }
						}
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Serie öffnen")), 1)]),
						_: 1
					}, 8, ["to"])]),
					_: 1
				})) : B("", !0),
				!_.value && w.value?.orderId != null ? (k(), q(W(Q), {
					key: 12,
					type: "info"
				}, {
					default: X(() => [F(K(ge.value && !I.value ? W(S)("rechnungswerk", "Betrag, Kunde und Steuerfall kommen aus dem Auftrag „{title}“. Für einen anderen Betrag den Entwurf löschen und neu anlegen.", { title: w.value.orderTitle ?? "" }, void 0, { escape: !1 }) : _e.value && !I.value ? W(S)("rechnungswerk", "Diese Schlussrechnung gehört zum Auftrag „{title}“. Du kannst die Positionen anpassen, etwa für Nachträge. Kunde und Steuerfall kommen aus dem Auftrag. Prüfe den Leistungszeitraum: Er stammt aus der Planung.", { title: w.value.orderTitle ?? "" }, void 0, { escape: !1 }) : W(S)("rechnungswerk", "Diese Rechnung gehört zum Auftrag „{title}“.", { title: w.value.orderTitle ?? "" }, void 0, { escape: !1 })) + " ", 1), V(n, {
						class: "rw-doc-link",
						to: {
							name: "order-detail",
							params: { id: String(w.value.orderId) }
						}
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Auftrag öffnen")), 1)]),
						_: 1
					}, 8, ["to"])]),
					_: 1
				})) : B("", !0),
				Dt.value ? (k(), q(W(Q), {
					key: 13,
					type: "warning",
					"data-test": "automation-failure",
					text: Ot.value
				}, null, 8, ["text"])) : B("", !0),
				rn.value ? (k(), U("section", M2, [
					L("h3", null, K(W(S)("rechnungswerk", "Absender")), 1),
					V(v2, {
						company: rn.value,
						detail: cn.value
					}, null, 8, ["company", "detail"]),
					nn.value && ue.value === null ? (k(), U("p", N2, K(W(S)("rechnungswerk", "Die Firma wechselst du oben in der Navigation.")), 1)) : B("", !0)
				])) : B("", !0),
				g.value ? (k(), U("section", b4, [
					L("h3", null, K(W(S)("rechnungswerk", "Zeitplan")), 1),
					L("div", x4, [L("label", S4, [L("span", null, K(W(S)("rechnungswerk", "Name der Serie")), 1), i(L("input", {
						"onUpdate:modelValue": t[9] ||= (e) => de.value = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						"data-test": "recurring-name",
						readonly: I.value
					}, null, 8, C4), [[H, de.value]])])]),
					L("div", w4, [
						L("label", T4, [L("span", null, K(W(S)("rechnungswerk", "Intervall")), 1), i(L("select", {
							"onUpdate:modelValue": t[10] ||= (e) => D.intervalMonths = e,
							class: "rw-input",
							"data-test": "recurring-interval",
							disabled: I.value || ct.value
						}, [
							L("option", D4, K(W(S)("rechnungswerk", "monatlich")), 1),
							L("option", O4, K(W(S)("rechnungswerk", "vierteljährlich")), 1),
							L("option", k4, K(W(S)("rechnungswerk", "halbjährlich")), 1),
							L("option", A4, K(W(S)("rechnungswerk", "jährlich")), 1)
						], 8, E4), [[
							ae,
							D.intervalMonths,
							void 0,
							{ number: !0 }
						]])]),
						L("label", j4, [L("span", null, K(W(S)("rechnungswerk", "Termin am Tag des Monats")), 1), i(L("input", {
							"onUpdate:modelValue": t[11] ||= (e) => D.anchorDay = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "31",
							step: "1",
							"data-test": "recurring-anchor",
							readonly: I.value,
							disabled: ct.value
						}, null, 8, M4), [[
							H,
							D.anchorDay,
							void 0,
							{ number: !0 }
						]])]),
						L("label", N4, [L("span", null, K(W(S)("rechnungswerk", "Erster Termin")), 1), i(L("input", {
							"onUpdate:modelValue": t[12] ||= (e) => D.startDate = e,
							class: "rw-input",
							type: "date",
							"data-test": "recurring-start",
							readonly: I.value,
							disabled: ct.value,
							onChange: en
						}, null, 40, P4), [[H, D.startDate]])])
					]),
					L("div", F4, [
						L("label", I4, [L("span", null, K(W(S)("rechnungswerk", "Abrechnung")), 1), i(L("select", {
							"onUpdate:modelValue": t[13] ||= (e) => D.billingMode = e,
							class: "rw-input",
							"data-test": "recurring-billing",
							disabled: I.value
						}, [L("option", R4, K(W(S)("rechnungswerk", "im Voraus")), 1), L("option", z4, K(W(S)("rechnungswerk", "im Nachhinein")), 1)], 8, L4), [[ae, D.billingMode]])]),
						L("label", e3, [L("span", null, K(W(S)("rechnungswerk", "Leistungszeitraum")), 1), i(L("select", {
							"onUpdate:modelValue": t[14] ||= (e) => D.periodType = e,
							class: "rw-input",
							"data-test": "recurring-period-type",
							disabled: I.value
						}, [L("option", n3, K(W(S)("rechnungswerk", "volle Kalendermonate")), 1), L("option", r3, K(W(S)("rechnungswerk", "von Termin zu Termin")), 1)], 8, t3), [[ae, D.periodType]])]),
						L("label", i3, [L("span", null, K(W(S)("rechnungswerk", "Ende der Serie")), 1), i(L("select", {
							"onUpdate:modelValue": t[15] ||= (e) => D.endType = e,
							class: "rw-input",
							"data-test": "recurring-end-type",
							disabled: I.value
						}, [
							L("option", o3, K(W(S)("rechnungswerk", "nicht beendet")), 1),
							L("option", s3, K(W(S)("rechnungswerk", "nach Anzahl")), 1),
							L("option", c3, K(W(S)("rechnungswerk", "zu einem Datum")), 1)
						], 8, a3), [[ae, D.endType]])])
					]),
					D.endType === "count" ? (k(), U("div", l3, [L("label", u3, [L("span", null, K(W(S)("rechnungswerk", "Anzahl der Rechnungen")), 1), i(L("input", {
						"onUpdate:modelValue": t[16] ||= (e) => D.endCount = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1",
						readonly: I.value
					}, null, 8, d3), [[
						H,
						D.endCount,
						void 0,
						{ number: !0 }
					]])])])) : B("", !0),
					D.endType === "date" ? (k(), U("div", f3, [L("label", p3, [L("span", null, K(W(S)("rechnungswerk", "Enddatum")), 1), i(L("input", {
						"onUpdate:modelValue": t[17] ||= (e) => D.endDate = e,
						class: "rw-input",
						type: "date",
						readonly: I.value
					}, null, 8, m3), [[H, D.endDate]])])])) : B("", !0),
					L("p", h3, K(W(S)("rechnungswerk", "Platzhalter in Anrede, Positionen und Schlusstext: {placeholders}. Sie werden je Termin durch den Leistungszeitraum ersetzt.", { placeholders: "{leistungsmonat}, {quartal}, {jahr}, {zeitraum_von}, {zeitraum_bis}" })), 1),
					le.value.length > 0 ? (k(), q(W(Q), {
						key: 2,
						type: "warning",
						text: W(S)("rechnungswerk", "Unbekannte Platzhalter in der Vorlage: {names}. Prüfe bitte die Vorlage der Serie; sie werden nicht ersetzt.", { names: le.value.join(", ") })
					}, null, 8, ["text"])) : B("", !0),
					oe.value.length > 0 ? (k(), U("div", g3, [L("span", null, K(W(S)("rechnungswerk", "Nächste drei Termine")) + ":", 1), L("ol", null, [(k(!0), U(N, null, Y(oe.value, (e) => (k(), U("li", { key: e.date }, K(W(S)("rechnungswerk", "{date}: Leistungszeitraum {start} bis {end}", {
						date: W(S2)(e.date),
						start: W(S2)(e.start),
						end: W(S2)(e.end)
					})), 1))), 128))])])) : T.value ? B("", !0) : (k(), U("p", _3, K(W(S)("rechnungswerk", "Die nächsten drei Termine werden nach dem Speichern gezeigt.")), 1))
				])) : (k(), U("section", P2, [
					L("h3", null, K(_.value ? W(S)("rechnungswerk", "Auftragsdaten") : h.value ? W(S)("rechnungswerk", "Angebotsdaten") : W(S)("rechnungswerk", "Rechnungsdaten")), 1),
					_.value ? (k(), U("div", F2, [L("label", I2, [L("span", null, K(W(S)("rechnungswerk", "Bezeichnung des Auftrags")), 1), i(L("input", {
						"onUpdate:modelValue": t[0] ||= (e) => Ce.value = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						"data-test": "order-title",
						readonly: I.value,
						placeholder: W(S)("rechnungswerk", "z. B. Dachausbau Einfamilienhaus")
					}, null, 8, L2), [[H, Ce.value]])])])) : B("", !0),
					L("div", R2, [
						_.value ? B("", !0) : (k(), U("label", z2, [L("span", null, K(h.value ? W(S)("rechnungswerk", "Angebotsnummer") : W(S)("rechnungswerk", "Rechnungsnummer")), 1), L("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: w.value?.number ?? W(S)("rechnungswerk", "(wird vergeben)")
						}, null, 8, e4)])),
						L("label", t4, [L("span", null, K(xe.value ? W(S)("rechnungswerk", "Voraussichtlich ab (optional)") : h.value ? W(S)("rechnungswerk", "Geplanter Leistungszeitraum (optional)") : W(S)("rechnungswerk", "Leistungsdatum /-zeitraum")), 1), i(L("input", {
							"onUpdate:modelValue": t[1] ||= (e) => P.performancePeriodStart = e,
							class: "rw-input",
							type: "date",
							readonly: I.value
						}, null, 8, n4), [[H, P.performancePeriodStart]])]),
						L("label", r4, [L("span", null, K(W(S)("rechnungswerk", "bis (optional)")), 1), i(L("input", {
							"onUpdate:modelValue": t[2] ||= (e) => P.performancePeriodEnd = e,
							class: "rw-input",
							type: "date",
							readonly: I.value
						}, null, 8, i4), [[H, P.performancePeriodEnd]])])
					]),
					L("p", a4, K(xe.value ? W(S)("rechnungswerk", "Wann die Leistung voraussichtlich erbracht wird. Steht als Hinweis auf jeder Abschlagsrechnung; ohne Angabe steht dort, dass der Zeitpunkt noch nicht feststeht.") : h.value ? W(S)("rechnungswerk", "Optional: geplanter Termin oder Zeitraum der Leistung. Nur das erste Feld → Datum, beide Felder → Zeitraum. Für ein Angebot nicht verpflichtend.") : W(S)("rechnungswerk", "Pflichtangabe nach § 14 UStG: Nur das erste Feld ausfüllen → Leistungsdatum. Beide Felder → Leistungszeitraum.")), 1),
					L("details", {
						class: "more",
						open: Fe.value,
						onToggle: t[8] ||= (e) => Fe.value = e.target.open
					}, [
						L("summary", null, K(h.value ? W(S)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt)") : W(S)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt, Leitweg-ID)")), 1),
						L("div", s4, [
							L("label", c4, [L("span", null, K(W(S)("rechnungswerk", "Referenznummer")), 1), i(L("input", {
								"onUpdate:modelValue": t[3] ||= (e) => P.referenceNumber = e,
								class: "rw-input",
								type: "text",
								readonly: I.value
							}, null, 8, l4), [[H, P.referenceNumber]])]),
							L("label", u4, [L("span", null, K(W(S)("rechnungswerk", "Bestellnummer")), 1), i(L("input", {
								"onUpdate:modelValue": t[4] ||= (e) => P.orderNumber = e,
								class: "rw-input",
								type: "text",
								readonly: I.value
							}, null, 8, d4), [[H, P.orderNumber]])]),
							h.value ? (k(), U("span", m4)) : (k(), U("label", f4, [L("span", null, K(W(S)("rechnungswerk", "Käuferreferenz / Leitweg-ID (BT-10)")), 1), i(L("input", {
								"onUpdate:modelValue": t[5] ||= (e) => P.buyerReference = e,
								class: "rw-input",
								type: "text",
								readonly: I.value,
								placeholder: W(S)("rechnungswerk", "nur für öffentliche Auftraggeber")
							}, null, 8, p4), [[H, P.buyerReference]])]))
						]),
						L("div", h4, [
							L("label", g4, [L("span", null, K(W(S)("rechnungswerk", "Vertragsnummer (BT-12)")), 1), i(L("input", {
								"onUpdate:modelValue": t[6] ||= (e) => P.contractNumber = e,
								class: "rw-input",
								type: "text",
								readonly: I.value
							}, null, 8, _4), [[H, P.contractNumber]])]),
							L("label", v4, [L("span", null, K(W(S)("rechnungswerk", "Objekt-/Projektkennung (BT-18)")), 1), i(L("input", {
								"onUpdate:modelValue": t[7] ||= (e) => P.projectReference = e,
								class: "rw-input",
								type: "text",
								readonly: I.value
							}, null, 8, y4), [[H, P.projectReference]])]),
							t[67] ||= L("span", {
								class: "rw-field",
								"aria-hidden": "true"
							}, null, -1)
						])
					], 40, o4)
				])),
				g.value ? (k(), U("section", v3, [L("h3", null, K(W(S)("rechnungswerk", "Festschreiben und Versand")), 1), V(wv, {
					mode: D.mode,
					"onUpdate:mode": t[18] ||= (e) => D.mode = e,
					mailSubject: D.mailSubject,
					"onUpdate:mailSubject": t[19] ||= (e) => D.mailSubject = e,
					mailBody: D.mailBody,
					"onUpdate:mailBody": t[20] ||= (e) => D.mailBody = e,
					defaultSubject: W(I0),
					defaultBody: Tt(P.greeting, P.extraText),
					recipientEmail: P.recipientEmail,
					datev: Ct.value,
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
				g.value && T.value ? (k(), U("section", y3, [L("h3", null, K(W(S)("rechnungswerk", "Erzeugte Rechnungen")), 1), ce.value ? (k(), q(W(Q), {
					key: 0,
					type: "warning",
					text: W(S)("rechnungswerk", "Die erzeugten Rechnungen konnten nicht geladen werden.")
				}, null, 8, ["text"])) : se.value.length === 0 ? (k(), U("p", b3, K(W(S)("rechnungswerk", "Für diese Serie wurde noch keine Rechnung erzeugt.")), 1)) : (k(), U("div", x3, [L("table", S3, [L("thead", null, [L("tr", null, [
					L("th", null, K(W(S)("rechnungswerk", "Termin")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Status")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Rechnung")), 1),
					L("th", C3, K(W(S)("rechnungswerk", "Betrag")), 1),
					t[68] ||= L("th", null, null, -1)
				])]), L("tbody", null, [(k(!0), U(N, null, Y(se.value, (e) => (k(), U("tr", { key: e.id }, [
					L("td", null, K(W(S2)(e.runDate)), 1),
					L("td", w3, K(e.openFailure ? e.openFailure === "commit_failed" ? S("rechnungswerk", "Festschreiben gescheitert") : S("rechnungswerk", "Versand gescheitert") : e.invoice ? S("rechnungswerk", lh[e.invoice.status]) : "—"), 1),
					L("td", null, [e.invoice ? (k(), q(n, {
						key: 0,
						class: "rw-doc-link",
						to: {
							name: "invoice-detail",
							params: { id: String(e.invoice.id) }
						}
					}, {
						default: X(() => [F(K(e.invoice.number ?? W(S)("rechnungswerk", "Entwurf")), 1)]),
						_: 2
					}, 1032, ["to"])) : (k(), U("span", T3, K(W(S)("rechnungswerk", "gelöscht")), 1))]),
					L("td", E3, K(e.invoice ? W($)(e.invoice.totalCents) : "—"), 1),
					L("td", null, K(e.catchUp ? W(S)("rechnungswerk", "nachgeholt") : e.status === "sent" ? W(S)("rechnungswerk", "an den Kunden gesendet") : ""), 1)
				]))), 128))])])]))])) : B("", !0),
				L("section", D3, [
					L("h3", null, K(W(S)("rechnungswerk", "Empfänger")), 1),
					!I.value && !ve.value ? (k(), U("div", O3, [L("label", k3, [
						L("span", null, K(W(S)("rechnungswerk", "Kunde übernehmen")), 1),
						V(N_, { onSelect: yn }),
						L("span", A3, K(W(S)("rechnungswerk", "Kunde auswählen, um die Empfängerdaten automatisch zu übernehmen.")), 1)
					])])) : B("", !0),
					L("div", j3, [L("label", M3, [L("span", null, K(W(S)("rechnungswerk", "Name")), 1), !I.value && !ve.value ? (k(), q(v_, {
						key: 0,
						modelValue: P.recipientName,
						"onUpdate:modelValue": t[21] ||= (e) => P.recipientName = e,
						onSelect: bn
					}, null, 8, ["modelValue"])) : I.value ? (k(), U("input", {
						key: 2,
						class: "rw-input",
						type: "text",
						readonly: "",
						value: P.recipientName
					}, null, 8, P3)) : i((k(), U("input", {
						key: 1,
						"onUpdate:modelValue": t[22] ||= (e) => P.recipientName = e,
						class: "rw-input",
						type: "text",
						readonly: ve.value && !!w.value?.recipientName
					}, null, 8, N3)), [[H, P.recipientName]])]), L("label", F3, [L("span", null, K(W(S)("rechnungswerk", "E-Mail")), 1), i(L("input", {
						"onUpdate:modelValue": t[23] ||= (e) => P.recipientEmail = e,
						class: "rw-input",
						type: "email",
						readonly: I.value
					}, null, 8, I3), [[H, P.recipientEmail]])])]),
					L("div", L3, [L("label", R3, [
						L("span", null, K(W(S)("rechnungswerk", "Adresszusatz")), 1),
						i(L("input", {
							"onUpdate:modelValue": t[24] ||= (e) => P.recipientAddressAddition = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, z3), [[H, P.recipientAddressAddition]]),
						L("span", e6, K(W(S)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					])]),
					L("div", t6, [
						L("label", n6, [L("span", null, K(W(S)("rechnungswerk", "Straße")), 1), i(L("input", {
							"onUpdate:modelValue": t[25] ||= (e) => P.recipientAddress = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, r6), [[H, P.recipientAddress]])]),
						L("label", i6, [L("span", null, K(W(S)("rechnungswerk", "PLZ")), 1), i(L("input", {
							"onUpdate:modelValue": t[26] ||= (e) => P.recipientPostalCode = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, a6), [[H, P.recipientPostalCode]])]),
						L("label", o6, [L("span", null, K(W(S)("rechnungswerk", "Ort")), 1), i(L("input", {
							"onUpdate:modelValue": t[27] ||= (e) => P.recipientCity = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, s6), [[H, P.recipientCity]])]),
						L("label", c6, [L("span", null, K(W(S)("rechnungswerk", "Land")), 1), V(w_, {
							modelValue: P.recipientCountry,
							"onUpdate:modelValue": t[28] ||= (e) => P.recipientCountry = e,
							disabled: I.value || ve.value && !!w.value?.recipientCountry
						}, null, 8, ["modelValue", "disabled"])])
					]),
					L("div", l6, [
						L("label", u6, [L("span", null, K(W(S)("rechnungswerk", "USt-IdNr. (optional)")), 1), i(L("input", {
							"onUpdate:modelValue": t[29] ||= (e) => P.recipientVatId = e,
							class: "rw-input",
							type: "text",
							readonly: I.value || ve.value && !!w.value?.recipientVatId
						}, null, 8, d6), [[H, P.recipientVatId]])]),
						L("label", f6, [L("span", null, K(W(S)("rechnungswerk", "Ansprechpartner (optional)")), 1), i(L("input", {
							"onUpdate:modelValue": t[30] ||= (e) => P.recipientContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, p6), [[H, P.recipientContactPerson]])]),
						L("label", m6, [L("span", null, K(W(S)("rechnungswerk", "Telefon (optional)")), 1), i(L("input", {
							"onUpdate:modelValue": t[31] ||= (e) => P.recipientPhone = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, h6), [[H, P.recipientPhone]])])
					]),
					L("div", g6, [L("label", _6, [L("span", null, K(W(S)("rechnungswerk", "Kundennummer (optional)")), 1), i(L("input", {
						"onUpdate:modelValue": t[32] ||= (e) => P.recipientCustomerNumber = e,
						class: "rw-input",
						type: "text",
						readonly: I.value
					}, null, 8, v6), [[H, P.recipientCustomerNumber]])]), L("label", y6, [L("span", null, K(W(S)("rechnungswerk", "Lieferantennummer (optional)")), 1), i(L("input", {
						"onUpdate:modelValue": t[33] ||= (e) => P.supplierNumber = e,
						class: "rw-input",
						type: "text",
						readonly: I.value
					}, null, 8, b6), [[H, P.supplierNumber]])])])
				]),
				L("section", x6, [
					L("h3", null, K(_.value ? W(S)("rechnungswerk", "Ansprechpartner (für diesen Auftrag)") : h.value ? W(S)("rechnungswerk", "Ansprechpartner (für dieses Angebot)") : W(S)("rechnungswerk", "Ansprechpartner (für diese Rechnung)")), 1),
					L("div", S6, [
						L("label", C6, [L("span", null, K(W(S)("rechnungswerk", "Name")), 1), i(L("input", {
							"onUpdate:modelValue": t[34] ||= (e) => P.sellerContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, w6), [[H, P.sellerContactPerson]])]),
						L("label", T6, [L("span", null, K(W(S)("rechnungswerk", "Telefon")), 1), i(L("input", {
							"onUpdate:modelValue": t[35] ||= (e) => P.sellerContactPhone = e,
							class: "rw-input",
							type: "text",
							readonly: I.value
						}, null, 8, E6), [[H, P.sellerContactPhone]])]),
						L("label", D6, [L("span", null, K(W(S)("rechnungswerk", "E-Mail")), 1), i(L("input", {
							"onUpdate:modelValue": t[36] ||= (e) => P.sellerContactEmail = e,
							class: "rw-input",
							type: "email",
							readonly: I.value
						}, null, 8, O6), [[H, P.sellerContactEmail]])])
					]),
					L("p", k6, K(_.value ? W(S)("rechnungswerk", "Gilt für alle Rechnungen dieses Auftrags und lässt sich dort noch ändern; leer lassen → Firmenkontakt.") : h.value ? W(S)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für dieses Angebot änderbar; leer lassen → Firmenkontakt.") : W(S)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für diese Rechnung änderbar; leer lassen → Firmenkontakt.")), 1)
				]),
				L("section", A6, [L("div", j6, [L("h3", null, K(W(S)("rechnungswerk", "Anrede & Einleitung")), 1), !I.value && b.value.length > 0 ? (k(), q(W(f), {
					key: 0,
					forceMenu: "",
					menuName: W(S)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: X(() => [V(fs, { size: 18 })]),
					default: X(() => [(k(!0), U(N, null, Y(b.value, (e) => (k(), q(W(me), {
						key: e.id,
						onClick: (t) => function(e) {
							P.greeting = e.content ?? "";
						}(e)
					}, {
						default: X(() => [F(K(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : B("", !0)]), L("label", M6, [L("span", null, K(W(S)("rechnungswerk", "Anrede & Einleitung")), 1), i(L("textarea", {
					"onUpdate:modelValue": t[37] ||= (e) => P.greeting = e,
					class: "rw-input",
					rows: "3",
					readonly: I.value,
					placeholder: W(S)("rechnungswerk", "Anrede und Einleitung – Vorgabe aus den Textbausteinen")
				}, null, 8, N6), [[H, P.greeting]])])]),
				L("section", P6, [L("h3", null, K(W(S)("rechnungswerk", "Positionen")), 1), V(I1, {
					items: we.value,
					"onUpdate:items": t[38] ||= (e) => we.value = e,
					products: W(l).products,
					readonly: I.value || ge.value,
					smallBusiness: Se.value,
					specialTaxCase: P.specialTaxCase,
					defaultTaxRateBp: W(d).settings?.defaultTaxRateBp ?? 1900
				}, null, 8, [
					"items",
					"products",
					"readonly",
					"smallBusiness",
					"specialTaxCase",
					"defaultTaxRateBp"
				])]),
				_e.value ? (k(), U("section", F6, [
					L("h3", null, K(W(S)("rechnungswerk", "Erhaltene Abschläge")), 1),
					L("p", I6, K(ye.value.length > 0 ? W(S)("rechnungswerk", "Erhaltene Abschläge werden automatisch abgezogen. Die Abzüge lassen sich nicht ändern.") : W(S)("rechnungswerk", "Zu diesem Auftrag gibt es keinen erhaltenen Abschlag.")), 1),
					ye.value.length > 0 ? (k(), U("div", L6, [L("table", R6, [L("thead", null, [L("tr", null, [
						L("th", null, K(W(S)("rechnungswerk", "Bezeichnung")), 1),
						Se.value ? B("", !0) : (k(), U("th", z6, K(W(S)("rechnungswerk", "USt")), 1)),
						L("th", eb, K(W(S)("rechnungswerk", "Summe netto")), 1)
					])]), L("tbody", null, [(k(!0), U(N, null, Y(ye.value, (e) => (k(), U("tr", { key: e.id }, [
						L("td", null, K(e.name), 1),
						Se.value ? B("", !0) : (k(), U("td", tb, K(W(sp)(rt.value ? 0 : e.taxRateBp)), 1)),
						L("td", nb, K(W($)(e.lineTotalCents)), 1)
					]))), 128))])])])) : B("", !0)
				])) : B("", !0),
				L("section", rb, [L("h3", null, K(W(S)("rechnungswerk", "Steuer & Summen")), 1), L("div", ib, [L("div", ab, [
					L("div", ob, [L("label", sb, [L("span", null, K(W(S)("rechnungswerk", "Steuerfall")), 1), i(L("select", {
						"onUpdate:modelValue": t[39] ||= (e) => P.specialTaxCase = e,
						class: "rw-input",
						disabled: I.value || ve.value
					}, [
						L("option", lb, K(W(S)("rechnungswerk", "Regelbesteuerung")), 1),
						L("option", ub, K(W(S)("rechnungswerk", "Reverse Charge (§ 13b – Steuerschuldnerschaft des Leistungsempfängers)")), 1),
						L("option", db, K(W(S)("rechnungswerk", "Innergemeinschaftliche Lieferung (steuerfrei)")), 1),
						L("option", fb, K(W(S)("rechnungswerk", "Ausfuhrlieferung Drittland (steuerfrei)")), 1),
						L("option", pb, K(W(S)("rechnungswerk", "Steuerfrei im Inland (z. B. § 4 UStG)")), 1)
					], 8, cb), [[ae, P.specialTaxCase]])])]),
					P.specialTaxCase === "exempt_domestic" ? (k(), U("div", mb, [L("label", hb, [L("span", null, K(W(S)("rechnungswerk", "Befreiungsgrund")), 1), i(L("input", {
						"onUpdate:modelValue": t[40] ||= (e) => P.taxExemptionReason = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						disabled: I.value || ve.value
					}, null, 8, gb), [[H, P.taxExemptionReason]])])])) : B("", !0),
					P.specialTaxCase === "" ? B("", !0) : (k(), q(W(Q), {
						key: 1,
						type: "info",
						text: W(S)("rechnungswerk", "Für diesen Steuerfall wird keine Umsatzsteuer berechnet (0 %). Ein entsprechender Hinweis erscheint auf der Rechnung.")
					}, null, 8, ["text"])),
					!_.value && !ge.value ? (k(), U("div", _b, [L("label", vb, [L("span", null, K(W(S)("rechnungswerk", "Rundungsausgleich")), 1), i(L("input", {
						"onUpdate:modelValue": t[41] ||= (e) => P.roundingAdjustmentCents = e,
						class: "rw-input",
						type: "number",
						step: "0.01",
						readonly: I.value,
						placeholder: W(S)("rechnungswerk", "z. B. 0,01 für einen festen Endbetrag")
					}, null, 8, yb), [[H, P.roundingAdjustmentCents]])])])) : B("", !0),
					jt.value ? (k(), q(W(Q), {
						key: 3,
						type: "error",
						text: W(S)("rechnungswerk", "Der Rundungsausgleich muss zwischen -0,99 € und 0,99 € liegen.")
					}, null, 8, ["text"])) : B("", !0)
				]), L("div", bb, [L("div", xb, [
					L("div", Sb, [L("span", null, K(W(S)("rechnungswerk", "Zwischensumme (netto)")), 1), L("strong", null, K(W($)(Mt.value.subtotalCents)), 1)]),
					(k(!0), U(N, null, Y(Mt.value.taxBreakdown, (e) => (k(), U("div", {
						key: e.rateBp,
						class: "rw-kpi-row rw-kpi-row--muted"
					}, [L("span", null, K(W(S)("rechnungswerk", "USt {rate}", { rate: W(sp)(e.rateBp) })) + " (" + K(W($)(e.netCents)) + ")", 1), L("span", null, K(W($)(e.taxCents)), 1)]))), 128)),
					Mt.value.roundingAdjustmentCents === 0 ? B("", !0) : (k(), U("div", Cb, [L("span", null, K(W(S)("rechnungswerk", "Gesamtbetrag")), 1), L("strong", null, K(W($)(Mt.value.subtotalCents + Ft.value)), 1)])),
					Mt.value.roundingAdjustmentCents === 0 ? B("", !0) : (k(), U("div", wb, [L("span", null, K(W(S)("rechnungswerk", "Rundungsausgleich")), 1), L("span", null, K(W($)(Mt.value.roundingAdjustmentCents)), 1)])),
					L("div", Tb, [L("span", null, K(Mt.value.roundingAdjustmentCents === 0 ? W(S)("rechnungswerk", "Gesamt (brutto)") : W(S)("rechnungswerk", "Zahlbetrag")), 1), L("strong", null, K(W($)(Mt.value.totalCents)), 1)])
				])])])]),
				h.value ? (k(), U("section", Pb, [
					L("h3", null, K(W(S)("rechnungswerk", "Gültigkeit")), 1),
					L("div", Fb, [L("label", Ib, [L("span", null, K(W(S)("rechnungswerk", "Gültig bis")), 1), i(L("input", {
						"onUpdate:modelValue": t[48] ||= (e) => P.validUntil = e,
						class: "rw-input",
						type: "date",
						readonly: I.value
					}, null, 8, Lb), [[H, P.validUntil]])]), L("label", Rb, [L("span", zb, [i(L("input", {
						"onUpdate:modelValue": t[49] ||= (e) => P.offerFreeform = e,
						type: "checkbox",
						disabled: I.value
					}, null, 8, e8), [[ee, P.offerFreeform]]), F(" " + K(W(S)("rechnungswerk", "Freibleibendes Angebot (unverbindlich)")), 1)])])]),
					L("p", t8, K(W(S)("rechnungswerk", "„Gültig bis“ setzt eine klare Annahmefrist (§ 148 BGB). „Freibleibend“ (§ 145 BGB) kennzeichnet das Angebot als unverbindlich – ein entsprechender Hinweis erscheint auf dem PDF.")), 1)
				])) : (k(), U("section", Eb, [
					L("h3", null, K(W(S)("rechnungswerk", "Zahlungsbedingungen")), 1),
					Le.value ? (k(), q(ry, {
						key: 0,
						method: P.paymentMethod,
						"onUpdate:method": t[42] ||= (e) => P.paymentMethod = e,
						mandateId: P.mandateId,
						"onUpdate:mandateId": t[43] ||= (e) => P.mandateId = e,
						paymentTermDays: P.paymentTermDays,
						"onUpdate:paymentTermDays": t[44] ||= (e) => P.paymentTermDays = e,
						discountTerms: P.discountTerms,
						"onUpdate:discountTerms": t[45] ||= (e) => P.discountTerms = e,
						customerId: P.customerId,
						prenoticeDays: W(d).settings?.sepaPrenoticeDays ?? 14,
						readonly: I.value,
						directDebit: w.value?.directDebit ?? null,
						canRecordReturn: W(Pe).info?.canEdit === !0,
						onRecordReturn: mr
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
					L("div", Db, [
						L("label", Ob, [L("span", null, K(W(S)("rechnungswerk", "Zahlungsziel (Tage)")), 1), i(L("input", {
							"onUpdate:modelValue": t[46] ||= (e) => P.paymentTermDays = e,
							class: "rw-input",
							type: "number",
							min: "0",
							step: "1",
							readonly: I.value
						}, null, 8, kb), [[H, P.paymentTermDays]])]),
						_.value ? B("", !0) : (k(), U("label", Ab, [L("span", null, K(W(S)("rechnungswerk", "Fällig am")), 1), L("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: it.value || "—"
						}, null, 8, jb)])),
						P.paymentMethod !== "sepa_dd" && !_.value && !ge.value ? (k(), U("label", Mb, [L("span", null, K(W(S)("rechnungswerk", "Skonto")), 1), i(L("input", {
							"onUpdate:modelValue": t[47] ||= (e) => P.discountTerms = e,
							class: "rw-input",
							type: "text",
							readonly: I.value,
							placeholder: W(S)("rechnungswerk", "z. B. 2 % bei Zahlung bis\xA0…")
						}, null, 8, Nb), [[H, P.discountTerms]])])) : B("", !0)
					]),
					dt.value ? (k(), q(W(Q), {
						key: 1,
						type: "warning",
						text: W(S)("rechnungswerk", "Das Zahlungsziel ist kürzer als die Vorabankündigungsfrist von {days} Tagen. So lässt sich die Lastschrift-Rechnung nicht festschreiben.", { days: W(d).settings?.sepaPrenoticeDays ?? 14 })
					}, null, 8, ["text"])) : B("", !0)
				])),
				L("section", n8, [L("div", r8, [L("h3", null, K(W(S)("rechnungswerk", "Schlusstext")), 1), !I.value && te.value.length > 0 ? (k(), q(W(f), {
					key: 0,
					forceMenu: "",
					menuName: W(S)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: X(() => [V(fs, { size: 18 })]),
					default: X(() => [(k(!0), U(N, null, Y(te.value, (e) => (k(), q(W(me), {
						key: e.id,
						onClick: (t) => function(e) {
							P.extraText = e.content ?? "";
						}(e)
					}, {
						default: X(() => [F(K(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : B("", !0)]), L("label", i8, [L("span", null, K(W(S)("rechnungswerk", "Schlusstext / Anmerkungen")), 1), i(L("textarea", {
					"onUpdate:modelValue": t[50] ||= (e) => P.extraText = e,
					class: "rw-input",
					rows: "3",
					readonly: I.value,
					placeholder: W(S)("rechnungswerk", "Schlusstext – Vorgabe aus den Textbausteinen")
				}, null, 8, a8), [[H, P.extraText]])])]),
				!I.value || Te.value.length > 0 ? (k(), U("section", o8, [
					L("h3", null, K(h.value ? W(S)("rechnungswerk", "Notizen / Hinweise auf dem Angebot") : W(S)("rechnungswerk", "Notizen / Hinweise auf der Rechnung")), 1),
					(k(!0), U(N, null, Y(Te.value, (e, t) => (k(), U("div", {
						key: t,
						class: "rw-note-row"
					}, [i(L("input", {
						"onUpdate:modelValue": (e) => Te.value[t] = e,
						class: "rw-input",
						type: "text",
						readonly: I.value,
						"aria-label": W(S)("rechnungswerk", "Notiz {index}", { index: t + 1 })
					}, null, 8, s8), [[H, Te.value[t]]]), I.value ? B("", !0) : (k(), q(W(J), {
						key: 0,
						variant: "tertiary",
						"aria-label": W(S)("rechnungswerk", "Notiz entfernen"),
						onClick: (e) => function(e) {
							Te.value.splice(e, 1);
						}(t)
					}, {
						icon: X(() => [V(Tg, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"]))]))), 128)),
					I.value ? B("", !0) : (k(), q(W(J), {
						key: 0,
						variant: "tertiary",
						onClick: mn
					}, {
						icon: X(() => [V(yp, { size: 20 })]),
						default: X(() => [F(" " + K(W(S)("rechnungswerk", "Notiz hinzufügen")), 1)]),
						_: 1
					})),
					L("p", c8, K(h.value ? W(S)("rechnungswerk", "Erscheint als Freitext auf dem Angebot – kein strukturiertes Datenfeld.") : W(S)("rechnungswerk", "Erscheint als Freitext auf der Rechnung und in der E-Rechnung (Notiz, BT-22) – kein strukturiertes Datenfeld.")), 1)
				])) : B("", !0),
				_.value ? B("", !0) : (k(), U("section", l8, [L("h3", null, K(W(S)("rechnungswerk", "Anhänge für den Kundenversand")), 1), g.value && T.value ? (k(), U(N, { key: 0 }, [L("p", u8, K(W(S)("rechnungswerk", "Diese Anhänge übernimmt jede Rechnung, die die Serie ab jetzt erzeugt.")), 1), V(M0, {
					kind: "recurring",
					documentId: T.value.id,
					readonly: I.value
				}, null, 8, ["documentId", "readonly"])], 64)) : !g.value && w.value ? (k(), q(M0, {
					key: 1,
					kind: h.value ? "quote" : "invoice",
					documentId: w.value.id
				}, null, 8, ["kind", "documentId"])) : (k(), U("p", d8, K(W(S)("rechnungswerk", "Anhänge lassen sich nach dem ersten Speichern hinzufügen.")), 1))])),
				w.value && !_.value && (!g.value || T.value) ? (k(), U("section", f8, [L("h3", null, K(W(S)("rechnungswerk", "Verlauf")), 1), V(Ay, {
					documentId: g.value && T.value ? T.value.id : w.value.id,
					documentType: g.value ? "recurring" : w.value.invoiceType,
					refreshKey: O.value
				}, null, 8, [
					"documentId",
					"documentType",
					"refreshKey"
				])])) : B("", !0),
				L("div", p8, [_.value && !I.value ? (k(), q(W(J), {
					key: 0,
					variant: "primary",
					disabled: Oe.value || G.value,
					onClick: t[51] ||= (e) => kn()
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])) : g.value ? (k(), U(N, { key: 1 }, [I.value ? B("", !0) : (k(), q(W(J), {
					key: 0,
					disabled: Oe.value || G.value,
					onClick: t[52] ||= (e) => kn()
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])), T.value && ot.value ? (k(), q(W(J), {
					key: 1,
					variant: "error",
					disabled: Oe.value,
					onClick: Nn
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Löschen")), 1)]),
					_: 1
				}, 8, ["disabled"])) : B("", !0)], 64)) : I.value ? w.value && !_.value ? (k(), U(N, { key: 3 }, [
					ot.value && W(Sf)() && !h.value && w.value.invoiceType === "invoice" && w.value.status === "committed" ? (k(), q(W(J), {
						key: 0,
						onClick: ir
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Als Serie anlegen")), 1)]),
						_: 1
					})) : B("", !0),
					V(W(J), { onClick: rr }, {
						icon: X(() => [V(wp, { size: 20 })]),
						default: X(() => [F(" " + K(W(S)("rechnungswerk", "PDF herunterladen")), 1)]),
						_: 1
					}),
					V(W(J), {
						variant: h.value ? "secondary" : "primary",
						disabled: ke.value,
						onClick: t[54] ||= (e) => je.value = !0
					}, {
						icon: X(() => [V(Ag, { size: 20 })]),
						default: X(() => [F(" " + K(W(S)("rechnungswerk", "An Kunde senden")), 1)]),
						_: 1
					}, 8, ["variant", "disabled"]),
					h.value ? B("", !0) : (k(), q(W(J), {
						key: 1,
						onClick: nr
					}, {
						icon: X(() => [V(Ds, { size: 20 })]),
						default: X(() => [F(" " + K(W(S)("rechnungswerk", "E-Rechnung prüfen")), 1)]),
						_: 1
					})),
					bt.value ? (k(), q(W(J), {
						key: 2,
						disabled: Ae.value,
						onClick: _r
					}, {
						icon: X(() => [V(Fg, { size: 20 })]),
						default: X(() => [F(" " + K(W(S)("rechnungswerk", "An DATEV senden")), 1)]),
						_: 1
					}, 8, ["disabled"])) : B("", !0),
					w.value.invoiceType === "invoice" && w.value.status === "committed" ? (k(), q(W(J), {
						key: 3,
						variant: "error",
						disabled: Oe.value,
						onClick: Pn
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Stornieren")), 1)]),
						_: 1
					}, 8, ["disabled"])) : B("", !0),
					h.value ? (k(), U(N, { key: 4 }, [
						tr.value ? (k(), q(W(J), {
							key: 0,
							disabled: Oe.value,
							onClick: or
						}, {
							icon: X(() => [V(km, { size: 20 })]),
							default: X(() => [F(" " + K(W(S)("rechnungswerk", "Annehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0),
						tr.value ? (k(), q(W(J), {
							key: 1,
							disabled: Oe.value,
							onClick: sr
						}, {
							icon: X(() => [V(Pm, { size: 20 })]),
							default: X(() => [F(" " + K(W(S)("rechnungswerk", "Ablehnen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0),
						zn.value ? (k(), q(W(J), {
							key: 2,
							disabled: Oe.value,
							onClick: In
						}, {
							icon: X(() => [V(u_, { size: 20 })]),
							default: X(() => [F(" " + K(W(S)("rechnungswerk", "Revidieren")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0),
						er.value && ot.value && W(wf)() ? (k(), q(W(J), {
							key: 3,
							disabled: Oe.value,
							"data-test": "quote-order",
							onClick: lr
						}, {
							icon: X(() => [V(Sc, { size: 20 })]),
							default: X(() => [F(" " + K(W(S)("rechnungswerk", "Auftrag anlegen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0),
						er.value ? (k(), q(W(J), {
							key: 4,
							variant: "primary",
							disabled: Oe.value,
							onClick: Fn
						}, {
							icon: X(() => [V(a_, { size: 20 })]),
							default: X(() => [F(" " + K(W(S)("rechnungswerk", "In Rechnung übernehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0)
					], 64)) : B("", !0)
				], 64)) : B("", !0) : (k(), U(N, { key: 2 }, [
					V(W(J), {
						disabled: Oe.value || G.value,
						onClick: t[53] ||= (e) => kn()
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Speichern")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					V(W(J), {
						disabled: Oe.value || G.value,
						onClick: An
					}, {
						icon: X(() => [V(e_, { size: 20 })]),
						default: X(() => [F(" " + K(W(S)("rechnungswerk", "Vorschau")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					V(W(J), {
						variant: "primary",
						disabled: Oe.value || G.value || ut.value || be.value.length > 0 || z.value,
						onClick: Mn
					}, {
						icon: X(() => [V(fc, { size: 20 })]),
						default: X(() => [F(" " + K(W(S)("rechnungswerk", "Festschreiben")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					w.value ? (k(), q(W(J), {
						key: 0,
						variant: "error",
						disabled: Oe.value,
						onClick: Nn
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : B("", !0)
				], 64))]),
				V(Tl, {
					open: A.value === "finalize",
					name: h.value ? W(S)("rechnungswerk", "Angebot festschreiben") : W(S)("rechnungswerk", "Rechnung festschreiben"),
					message: wt.value,
					confirmLabel: W(S)("rechnungswerk", "Festschreiben"),
					onClose: t[55] ||= (e) => A.value = null,
					onConfirm: ar
				}, {
					default: X(() => [rn.value ? (k(), q(v2, {
						key: 0,
						class: "rw-finalize-sender",
						company: rn.value,
						detail: W(S)("rechnungswerk", "Absender"),
						"data-test": "finalize-sender"
					}, null, 8, ["company", "detail"])) : B("", !0), St.value ? (k(), q(W(Q), {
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
				V(Tl, {
					open: A.value === "delete",
					name: g.value ? W(S)("rechnungswerk", "Serie löschen") : h.value ? W(S)("rechnungswerk", "Angebot löschen") : W(S)("rechnungswerk", "Entwurf löschen"),
					message: g.value ? W(S)("rechnungswerk", "Nur eine Serie ohne bereits erzeugte Läufe kann gelöscht werden.") : h.value ? W(S)("rechnungswerk", "Diesen Angebots-Entwurf wirklich löschen?") : W(S)("rechnungswerk", "Diesen Entwurf wirklich löschen?"),
					confirmLabel: W(S)("rechnungswerk", "Löschen"),
					destructive: "",
					onClose: t[56] ||= (e) => A.value = null,
					onConfirm: pr
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				V(Tl, {
					open: A.value === "cancel",
					name: W(S)("rechnungswerk", "Rechnung stornieren"),
					message: W(S)("rechnungswerk", "Es wird ein Stornobeleg erstellt und diese Rechnung als storniert markiert. Fortfahren?"),
					confirmLabel: W(S)("rechnungswerk", "Stornorechnung erstellen"),
					destructive: "",
					onClose: t[57] ||= (e) => A.value = null,
					onConfirm: gr
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				V(ay, {
					open: A.value === "debitReturn",
					number: w.value?.number ?? null,
					sequenceType: null,
					onClose: t[58] ||= (e) => A.value = null,
					onConfirm: hr
				}, null, 8, ["open", "number"]),
				V(Tl, {
					open: A.value === "convert",
					name: W(S)("rechnungswerk", "In Rechnung übernehmen"),
					message: W(S)("rechnungswerk", "Aus diesem Angebot wird ein neuer Rechnungs-Entwurf mit denselben Positionen erstellt. Das Angebot wird als „übernommen“ markiert. Fortfahren?"),
					confirmLabel: W(S)("rechnungswerk", "Rechnung erstellen"),
					onClose: t[59] ||= (e) => A.value = null,
					onConfirm: cr
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				V(Tl, {
					open: A.value === "order",
					name: W(S)("rechnungswerk", "Auftrag anlegen"),
					message: W(S)("rechnungswerk", "Aus diesem Angebot wird ein Auftrag, den du in Abschlägen abrechnen kannst. Das Angebot wird als „übernommen“ markiert."),
					confirmLabel: W(S)("rechnungswerk", "Auftrag anlegen"),
					onClose: t[61] ||= (e) => A.value = null,
					onConfirm: ur
				}, {
					default: X(() => [L("label", m8, [L("span", null, K(W(S)("rechnungswerk", "Bezeichnung des Auftrags")), 1), i(L("input", {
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
				V(Tl, {
					open: A.value === "revise",
					name: W(S)("rechnungswerk", "Angebot revidieren"),
					message: W(S)("rechnungswerk", "Es wird eine überarbeitbare Kopie als neue Angebots-Revision erstellt. Beim Festschreiben erhält sie eine Revisionsnummer (z. B. AN-…-1) und dieses Angebot wird als „revidiert“ markiert. Fortfahren?"),
					confirmLabel: W(S)("rechnungswerk", "Revision erstellen"),
					onClose: t[62] ||= (e) => A.value = null,
					onConfirm: dr
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				V(Tl, {
					open: A.value === "catchUp",
					name: W(S)("rechnungswerk", "Verpasste Termine nachholen"),
					message: W(S)("rechnungswerk", "Der erste Termin liegt in der Vergangenheit. Standardmäßig wird der nächste künftige Termin verwendet. Verpasste Termine als Entwürfe nachholen?"),
					confirmLabel: W(S)("rechnungswerk", "Speichern"),
					onClose: Ln,
					onConfirm: Rn
				}, {
					default: X(() => [L("label", h8, [i(L("input", {
						"onUpdate:modelValue": t[63] ||= (e) => he.value = e,
						type: "checkbox",
						"data-test": "recurring-catch-up"
					}, null, 512), [[ee, he.value]]), F(" " + K(W(S)("rechnungswerk", "Verpasste Termine als Entwürfe nachholen")), 1)])]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				V(Tl, {
					open: A.value === "leave",
					name: W(S)("rechnungswerk", "Ungespeicherte Änderungen"),
					message: W(S)("rechnungswerk", "Deine Änderungen sind noch nicht gespeichert. Wenn du die Seite verlässt, gehen sie verloren."),
					cancelLabel: W(S)("rechnungswerk", "Weiter bearbeiten"),
					confirmLabel: W(S)("rechnungswerk", "Verwerfen"),
					destructive: "",
					onClose: t[64] ||= (e) => Dn(!1),
					onConfirm: t[65] ||= (e) => Dn(!0)
				}, null, 8, [
					"open",
					"name",
					"message",
					"cancelLabel",
					"confirmLabel"
				]),
				g.value ? B("", !0) : (k(), q(lv, {
					key: 25,
					open: je.value,
					invoice: w.value,
					defaultBody: Et.value,
					snippets: ne.value,
					saving: ke.value,
					kind: h.value ? "quote" : "invoice",
					onClose: t[66] ||= (e) => je.value = !1,
					onSend: fr
				}, null, 8, [
					"open",
					"invoice",
					"defaultBody",
					"snippets",
					"saving",
					"kind"
				])),
				g.value ? B("", !0) : (k(), q(W(et), {
					key: 26,
					open: Me.value,
					name: W(S)("rechnungswerk", "Vorschau (Entwurf)"),
					size: "large",
					"onUpdate:open": jn
				}, {
					default: X(() => [Ne.value ? (k(), U("iframe", {
						key: 0,
						src: Ne.value,
						class: "preview-frame",
						title: W(S)("rechnungswerk", "Vorschau (Entwurf)")
					}, null, 8, g8)) : B("", !0)]),
					_: 1
				}, 8, ["open", "name"]))
			]);
		};
	}
}), [["__scopeId", "data-v-7c1dc68a"]]), 
// src/views/QuotesView.vue?vue&type=script&setup=true&lang.ts
v8 = { class: "rw-view" }, y8 = { class: "rw-view__head" }, b8 = { key: 2 }, x8 = { class: "rw-filterbar" }, S8 = ["onClick"], C8 = { class: "rw-chip__n" }, w8 = { class: "rw-table-wrap" }, T8 = { class: "rw-table" }, E8 = { class: "num" }, D8 = ["onClick"], O8 = { class: "rw-status-cell" }, k8 = { class: "rw-qstatus-text" }, A8 = { class: "rw-nowrap" }, j8 = { class: "num" }, M8 = { class: "rw-col-actions" }, N8 = { class: "rw-actions" }, 
// src/views/QuotesView.vue
P8 = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "QuotesView",
	setup(e) {
		let t = ki(), n = Py(), r = M(""), i = [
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
		], a = M("all"), o = (e) => e.quoteStatus === "open" || e.quoteStatus === "expired", s = x(() => {
			let e = {
				all: n.quotes.length,
				open: 0,
				accepted: 0,
				rejected: 0,
				converted: 0
			};
			for (let t of n.quotes) o(t) && e.open++, t.quoteStatus === "accepted" && e.accepted++, t.quoteStatus === "rejected" && e.rejected++, t.quoteStatus === "converted" && e.converted++;
			return e;
		}), c = x(() => {
			switch (a.value) {
				case "open": return n.quotes.filter(o);
				case "accepted": return n.quotes.filter((e) => e.quoteStatus === "accepted");
				case "rejected": return n.quotes.filter((e) => e.quoteStatus === "rejected");
				case "converted": return n.quotes.filter((e) => e.quoteStatus === "converted");
				default: return n.quotes;
			}
		}), l = {
			draft: Pp,
			open: lm,
			expired: sc,
			accepted: im,
			rejected: zp,
			converted: a_,
			superseded: u_
		}, u = (e) => e ? S("rechnungswerk", dh[e] ?? e) : "";
		function d(e) {
			return e ? (e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e)).toLocaleDateString() : "—";
		}
		at(() => {
			n.fetchAll().catch((e) => {
				r.value = e.message ?? S("rechnungswerk", "Laden fehlgeschlagen");
			});
		});
		function f() {
			t.push({ name: "quote-new" });
		}
		async function p(e) {
			r.value = "";
			try {
				let r = await n.convert(e);
				t.push({
					name: "invoice-detail",
					params: { id: String(r.id) }
				});
			} catch (e) {
				r.value = e.message ?? S("rechnungswerk", "Übernahme fehlgeschlagen");
			}
		}
		return (e, o) => (k(), U("div", v8, [
			L("div", y8, [L("h2", null, K(W(S)("rechnungswerk", "Angebote")), 1), V(W(J), {
				variant: "primary",
				onClick: f
			}, {
				icon: X(() => [V(yp, { size: 20 })]),
				default: X(() => [F(" " + K(W(S)("rechnungswerk", "Neues Angebot")), 1)]),
				_: 1
			})]),
			r.value ? (k(), q(W(Q), {
				key: 0,
				type: "error",
				text: r.value
			}, null, 8, ["text"])) : B("", !0),
			!W(n).loading && W(n).quotes.length === 0 ? (k(), q(W(xe), {
				key: 1,
				name: W(S)("rechnungswerk", "Noch keine Angebote"),
				description: W(S)("rechnungswerk", "Lege dein erstes Angebot an.")
			}, {
				icon: X(() => [V(Lo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : W(n).quotes.length > 0 ? (k(), U("div", b8, [L("div", x8, [(k(), U(N, null, Y(i, (e) => L("button", {
				key: e.key,
				class: R(["rw-chip", { "rw-chip--active": a.value === e.key }]),
				onClick: (t) => a.value = e.key
			}, [F(K(W(S)("rechnungswerk", e.label)) + " ", 1), L("span", C8, K(s.value[e.key]), 1)], 10, S8)), 64))]), L("div", w8, [L("table", T8, [L("thead", null, [L("tr", null, [
				L("th", null, K(W(S)("rechnungswerk", "Status")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Nummer")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Empfänger")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Datum")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Gültig bis")), 1),
				L("th", E8, K(W(S)("rechnungswerk", "Brutto")), 1),
				o[0] ||= L("th", { class: "rw-col-actions" }, null, -1)
			])]), L("tbody", null, [(k(!0), U(N, null, Y(c.value, (e) => (k(), U("tr", {
				key: e.id,
				class: R(["rw-row-clickable", { "rw-row--overdue": e.quoteStatus === "expired" }]),
				onClick: (n) => function(e) {
					t.push({
						name: "quote-detail",
						params: { id: String(e) }
					});
				}(e.id)
			}, [
				L("td", null, [L("span", O8, [(k(), q(fe(((e) => e ? l[e] ?? Pp : Pp)(e.quoteStatus)), {
					size: 20,
					class: R(["rw-sicon", `rw-qsicon--${e.quoteStatus}`]),
					title: u(e.quoteStatus)
				}, null, 8, ["class", "title"])), L("span", k8, K(u(e.quoteStatus)), 1)])]),
				L("td", A8, K(e.number ?? W(S)("rechnungswerk", "(Entwurf)")), 1),
				L("td", null, K(e.recipientName ?? "—"), 1),
				L("td", null, K(d(e.issueDate ?? e.createdAt)), 1),
				L("td", null, [L("span", { class: R({ "rw-amt-overdue": e.quoteStatus === "expired" }) }, K(d(e.validUntil)), 3)]),
				L("td", j8, K(W($)(e.totalCents)), 1),
				L("td", M8, [L("div", N8, [e.status === "committed" && (e.quoteStatus === "open" || e.quoteStatus === "expired" || e.quoteStatus === "accepted") ? (k(), q(W(J), {
					key: 0,
					variant: "tertiary",
					"aria-label": W(S)("rechnungswerk", "In Rechnung übernehmen"),
					title: W(S)("rechnungswerk", "In Rechnung übernehmen"),
					onClick: j((t) => p(e.id), ["stop"])
				}, {
					icon: X(() => [V(a_, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])) : B("", !0), e.status === "draft" ? B("", !0) : (k(), q(W(J), {
					key: 1,
					variant: "tertiary",
					"aria-label": W(S)("rechnungswerk", "PDF herunterladen"),
					title: W(S)("rechnungswerk", "PDF herunterladen"),
					onClick: j((t) => function(e) {
						My(e);
					}(e.id), ["stop"])
				}, {
					icon: X(() => [V(wp, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				]))])])
			], 10, D8))), 128))])])])])) : B("", !0)
		]));
	}
}), [["__scopeId", "data-v-c26e3d67"]]), 
// node_modules/vue-material-design-icons/ChevronLeft.vue
F8 = {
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
}, I8 = ["aria-hidden", "aria-label"], L8 = [
	"fill",
	"width",
	"height"
], R8 = { key: 0 }, z8 = /*#__PURE__*/ Z(F8, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chevron-left-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", R8, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" }, null, -1)], 8, L8))], 16, I8);
}]]), 
// node_modules/vue-material-design-icons/ChevronRight.vue
ex = {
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
}, tx = ["aria-hidden", "aria-label"], nx = [
	"fill",
	"width",
	"height"
], rx = { key: 0 }, ix = /*#__PURE__*/ Z(ex, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chevron-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", rx, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" }, null, -1)], 8, nx))], 16, tx);
}]]), 
// node_modules/vue-material-design-icons/FileDelimited.vue
ax = {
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
}, ox = ["aria-hidden", "aria-label"], sx = [
	"fill",
	"width",
	"height"
], cx = { key: 0 }, lx = /*#__PURE__*/ Z(ax, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-delimited-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", cx, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2M15 16L13 20H10L12 16H9V11H15V16M13 9V3.5L18.5 9H13Z" }, null, -1)], 8, sx))], 16, ox);
}]]), 
// node_modules/vue-material-design-icons/FilePdfBox.vue
ux = {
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
}, dx = ["aria-hidden", "aria-label"], fx = [
	"fill",
	"width",
	"height"
], px = { key: 0 }, mx = /*#__PURE__*/ Z(ux, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-pdf-box-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", px, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z" }, null, -1)], 8, fx))], 16, dx);
}]]), 
// src/api/reports.ts
hx = (e) => "?" + new URLSearchParams({
	from: e.from,
	to: e.to,
	basis: e.basis
}).toString(), gx = (e) => pl("/reports" + hx(e)), _x = (e, t) => {
	let n = document.createElement("a");
	n.href = jc(dl(`/reports/${e}` + hx(t))), n.download = "", n.rel = "noopener", n.style.display = "none", document.body.appendChild(n), n.click(), n.remove();
};
// src/utils/reportPeriod.ts
function vx(e) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${String(e.getFullYear()).padStart(4, "0")}-${t}-${n}`;
}
function yx(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r, 12);
}
function bx(e, t) {
	let n = t.getFullYear(), r = t.getMonth();
	switch (e) {
		case "year": return {
			from: vx(new Date(n, 0, 1, 12)),
			to: vx(new Date(n, 11, 31, 12))
		};
		case "quarter": {
			let e = r - r % 3;
			return {
				from: vx(new Date(n, e, 1, 12)),
				to: vx(new Date(n, e + 3, 0, 12))
			};
		}
		case "month": return {
			from: vx(new Date(n, r, 1, 12)),
			to: vx(new Date(n, r + 1, 0, 12))
		};
		case "week": {
			let e = (t.getDay() + 6) % 7, i = new Date(n, r, t.getDate() - e, 12), a = new Date(i.getFullYear(), i.getMonth(), i.getDate() + 6, 12);
			return {
				from: vx(i),
				to: vx(a)
			};
		}
	}
}
function xx(e) {
	let t = new Date(e.getFullYear(), e.getMonth(), e.getDate() + 3 - (e.getDay() + 6) % 7, 12), n = t.getFullYear(), r = new Date(n, 0, 1, 12), i = Math.round((t.getTime() - r.getTime()) / 864e5);
	return {
		week: Math.floor(i / 7) + 1,
		year: n
	};
}
function Sx(e) {
	return Math.floor(e.getMonth() / 3) + 1;
}
// src/views/ReportsView.vue?vue&type=script&setup=true&lang.ts
var Cx = { class: "rw-view" }, wx = { class: "rw-view__head" }, Tx = {
	key: 0,
	class: "rw-muted",
	"data-test": "report-company"
}, Ex = { class: "rw-toolbar" }, Dx = ["aria-label"], Ox = ["aria-pressed", "onClick"], kx = ["aria-label"], Ax = ["aria-pressed", "onClick"], jx = {
	key: 0,
	class: "rw-toolbar__nav"
}, Mx = ["aria-label"], Nx = ["aria-label"], Px = {
	key: 1,
	class: "rw-toolbar__nav"
}, Fx = {
	class: "rw-period",
	"aria-live": "polite"
}, Ix = { class: "rw-period__label" }, Lx = { class: "rw-hint" }, Rx = { class: "rw-hint" }, zx = ["aria-busy"], e5 = { class: "rw-kpi" }, t5 = { class: "rw-kpi__lab" }, n5 = { class: "rw-kpi__num" }, r5 = { class: "rw-kpi" }, i5 = { class: "rw-kpi__lab" }, a5 = { class: "rw-kpi__num" }, o5 = { class: "rw-kpi" }, s5 = { class: "rw-kpi__lab" }, c5 = { class: "rw-kpi__num" }, l5 = { class: "rw-kpi" }, u5 = { class: "rw-kpi__lab" }, d5 = { class: "rw-kpi__num" }, f5 = ["aria-busy"], p5 = { class: "rw-section" }, m5 = { class: "rw-table-wrap" }, h5 = { class: "rw-table" }, g5 = { class: "num" }, _5 = { class: "num" }, v5 = { class: "num" }, y5 = { class: "num" }, b5 = { class: "num" }, x5 = { class: "num" }, S5 = { class: "rw-report-sum" }, C5 = { class: "num" }, w5 = { class: "num" }, T5 = { class: "num" }, E5 = {
	key: 0,
	class: "rw-section"
}, D5 = { class: "rw-table-wrap" }, O5 = { class: "rw-table" }, k5 = { class: "num" }, A5 = { class: "num" }, j5 = { class: "num" }, M5 = { class: "num" }, N5 = { class: "num" }, P5 = { class: "num" }, F5 = { class: "num" }, I5 = { class: "num" }, L5 = { class: "rw-section" }, R5 = { class: "rw-table-wrap" }, z5 = { class: "rw-table" }, e7 = { class: "num" }, t7 = { class: "num" }, n7 = { class: "num" }, r7 = ["onClick"], i7 = {
	key: 0,
	class: "rw-pill"
}, a7 = {
	key: 1,
	class: "rw-pill"
}, o7 = {
	key: 2,
	class: "rw-pill"
}, s7 = {
	key: 3,
	class: "rw-pill"
}, c7 = {
	key: 4,
	class: "rw-subline"
}, l7 = {
	key: 0,
	class: "rw-subline"
}, u7 = { class: "num" }, d7 = { class: "num" }, f7 = { class: "num" }, p7 = /*@__PURE__*/ G({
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
		}], r = ki(), a = bh(), o = M(/* @__PURE__ */ new Date()), s = M("year"), c = M("issue"), l = M(bx("year", o.value)), u = M(l.value.from), d = M(l.value.to), p = M(null), m = M(!1), h = M(""), g = x(() => s.value === "custom" ? !u.value || !d.value || u.value > d.value ? null : {
			from: u.value,
			to: d.value,
			basis: c.value
		} : {
			...l.value,
			basis: c.value
		}), _ = x(() => s.value === "custom" && !!u.value && !!d.value && u.value > d.value), v = x(() => g.value !== null && !!p.value && p.value.rows.length > 0);
		function ee(e) {
			e === "custom" ? s.value !== "custom" && (u.value = l.value.from, d.value = l.value.to) : l.value = bx(e, o.value), s.value = e;
		}
		function y(e) {
			s.value !== "custom" && (l.value = function(e, t, n) {
				let r = yx(t.from);
				switch (e) {
					case "year": return bx(e, new Date(r.getFullYear() + n, 0, 1, 12));
					case "quarter": return bx(e, new Date(r.getFullYear(), r.getMonth() + 3 * n, 1, 12));
					case "month": return bx(e, new Date(r.getFullYear(), r.getMonth() + n, 1, 12));
					case "week": return bx(e, new Date(r.getFullYear(), r.getMonth(), r.getDate() + 7 * n, 12));
				}
			}(s.value, l.value, e));
		}
		let b = x(() => s.value === "custom" || l.value.from === bx(s.value, o.value).from), te = (e) => yx(e).toLocaleDateString();
		function ne(e) {
			return yx(`${e}-01`).toLocaleDateString(void 0, {
				month: "long",
				year: "numeric"
			});
		}
		let re = x(() => {
			let e = yx(l.value.from);
			switch (s.value) {
				case "year": return String(e.getFullYear());
				case "quarter": return S("rechnungswerk", "{quarter}. Quartal {year}", {
					quarter: String(Sx(e)),
					year: String(e.getFullYear())
				});
				case "month": return ne(l.value.from.slice(0, 7));
				case "week": {
					let { week: t, year: n } = xx(e);
					return S("rechnungswerk", "KW {week}/{year}", {
						week: String(t),
						year: String(n)
					});
				}
				default: return "";
			}
		}), ie = x(() => `${te(l.value.from)} – ${te(l.value.to)}`), C = x(() => c.value === "payment" ? S("rechnungswerk", "Was im Zeitraum bezahlt wurde (Ist-Versteuerung, EÜR).") : S("rechnungswerk", "Was im Zeitraum in Rechnung gestellt wurde, Stornos abgezogen.")), w = x(() => c.value === "payment" ? S("rechnungswerk", "In diesem Zeitraum ist keine Rechnung als bezahlt markiert.") : S("rechnungswerk", "In diesem Zeitraum wurde keine Rechnung festgeschrieben.")), T = 0;
		async function ae() {
			let e = g.value;
			if (e === null) return;
			let t = ++T;
			m.value = !0, h.value = "";
			try {
				let n = await gx(e);
				t === T && (p.value = n);
			} catch (e) {
				t === T && (p.value = null, h.value = e.message ?? S("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				t === T && (m.value = !1);
			}
		}
		at(async () => {
			try {
				await a.fetch();
			} catch {}
			let e = a.settings?.today;
			e && (o.value = yx(e), s.value !== "custom" && (l.value = bx(s.value, o.value))), E(g, ae), await ae();
		});
		function oe(e) {
			g.value !== null && _x(e, g.value);
		}
		return (e, a) => (k(), U("div", Cx, [
			L("div", wx, [L("div", null, [L("h2", null, K(W(S)("rechnungswerk", "Auswertung")), 1), W(il) ? (k(), U("p", Tx, K(W(al)?.name), 1)) : B("", !0)]), V(W(f), {
				menuName: W(S)("rechnungswerk", "Exportieren"),
				disabled: !v.value
			}, {
				icon: X(() => [V(wp, { size: 20 })]),
				default: X(() => [V(W(me), {
					closeAfterClick: !0,
					onClick: a[0] ||= (e) => oe("csv")
				}, {
					icon: X(() => [V(lx, { size: 20 })]),
					default: X(() => [F(" " + K(W(S)("rechnungswerk", "Als CSV")), 1)]),
					_: 1
				}), V(W(me), {
					closeAfterClick: !0,
					onClick: a[1] ||= (e) => oe("pdf")
				}, {
					icon: X(() => [V(mx, { size: 20 })]),
					default: X(() => [F(" " + K(W(S)("rechnungswerk", "Als PDF")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, ["menuName", "disabled"])]),
			L("div", Ex, [
				L("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": W(S)("rechnungswerk", "Zeitraum")
				}, [(k(), U(N, null, Y(t, (e) => L("button", {
					key: e.key,
					type: "button",
					class: R(["rw-seg__btn", { active: s.value === e.key }]),
					"aria-pressed": s.value === e.key,
					onClick: (t) => ee(e.key)
				}, K(W(S)("rechnungswerk", e.label)), 11, Ox)), 64))], 8, Dx),
				L("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": W(S)("rechnungswerk", "Grundlage")
				}, [(k(), U(N, null, Y(n, (e) => L("button", {
					key: e.key,
					type: "button",
					class: R(["rw-seg__btn", { active: c.value === e.key }]),
					"aria-pressed": c.value === e.key,
					onClick: (t) => c.value = e.key
				}, K(W(S)("rechnungswerk", e.label)), 11, Ax)), 64))], 8, kx),
				s.value === "custom" ? (k(), U("div", jx, [
					i(L("input", {
						"onUpdate:modelValue": a[2] ||= (e) => u.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": W(S)("rechnungswerk", "Von")
					}, null, 8, Mx), [[H, u.value]]),
					a[7] ||= L("span", null, "–", -1),
					i(L("input", {
						"onUpdate:modelValue": a[3] ||= (e) => d.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": W(S)("rechnungswerk", "Bis")
					}, null, 8, Nx), [[H, d.value]])
				])) : (k(), U("div", Px, [
					V(W(J), {
						variant: "tertiary",
						"aria-label": W(S)("rechnungswerk", "Vorheriger Zeitraum"),
						title: W(S)("rechnungswerk", "Vorheriger Zeitraum"),
						onClick: a[4] ||= (e) => y(-1)
					}, {
						icon: X(() => [V(z8, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					L("div", Fx, [L("span", Ix, K(re.value), 1), L("span", Lx, K(ie.value), 1)]),
					V(W(J), {
						variant: "tertiary",
						"aria-label": W(S)("rechnungswerk", "Nächster Zeitraum"),
						title: W(S)("rechnungswerk", "Nächster Zeitraum"),
						onClick: a[5] ||= (e) => y(1)
					}, {
						icon: X(() => [V(ix, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					b.value ? B("", !0) : (k(), q(W(J), {
						key: 0,
						variant: "tertiary",
						onClick: a[6] ||= (e) => ee(s.value)
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Heute")), 1)]),
						_: 1
					}))
				]))
			]),
			L("p", Rx, K(C.value), 1),
			c.value === "payment" ? (k(), q(W(Q), {
				key: 0,
				type: "info",
				text: W(S)("rechnungswerk", "Hier zählen nur Rechnungen, die als bezahlt markiert sind. Ohne gepflegtes Zahldatum fehlt eine Rechnung in dieser Ansicht.")
			}, null, 8, ["text"])) : B("", !0),
			_.value ? (k(), q(W(Q), {
				key: 1,
				type: "warning",
				text: W(S)("rechnungswerk", "Der Beginn des Zeitraums liegt nach seinem Ende.")
			}, null, 8, ["text"])) : B("", !0),
			h.value ? (k(), q(W(Q), {
				key: 2,
				type: "error",
				text: h.value
			}, null, 8, ["text"])) : B("", !0),
			m.value && !p.value ? (k(), q(W(Ce), {
				key: 3,
				size: 44,
				class: "rw-report-loading"
			})) : B("", !0),
			p.value ? (k(), U(N, { key: 4 }, [L("div", {
				class: R(["rw-kpis", { "rw-report--stale": m.value || _.value }]),
				"aria-busy": m.value
			}, [
				L("div", e5, [L("div", t5, K(W(S)("rechnungswerk", "Netto")), 1), L("div", n5, K(W($)(p.value.totals.netCents)), 1)]),
				L("div", r5, [L("div", i5, K(W(S)("rechnungswerk", "USt")), 1), L("div", a5, K(W($)(p.value.totals.taxCents)), 1)]),
				L("div", o5, [L("div", s5, K(W(S)("rechnungswerk", "Brutto")), 1), L("div", c5, K(W($)(p.value.totals.grossCents)), 1)]),
				L("div", l5, [L("div", u5, K(W(S)("rechnungswerk", "Belege")), 1), L("div", d5, K(p.value.totals.count), 1)])
			], 10, zx), p.value.rows.length === 0 ? (k(), q(W(xe), {
				key: 0,
				name: W(S)("rechnungswerk", "Keine Belege im Zeitraum."),
				description: w.value
			}, {
				icon: X(() => [V(Ss, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : (k(), U("div", {
				key: 1,
				class: R({ "rw-report--stale": m.value || _.value }),
				"aria-busy": m.value
			}, [
				L("section", p5, [L("h3", null, K(W(S)("rechnungswerk", "Nach Steuersatz")), 1), L("div", m5, [L("table", h5, [L("thead", null, [L("tr", null, [
					L("th", null, K(W(S)("rechnungswerk", "Steuerfall")), 1),
					L("th", g5, K(W(S)("rechnungswerk", "Netto")), 1),
					L("th", _5, K(W(S)("rechnungswerk", "USt")), 1),
					L("th", v5, K(W(S)("rechnungswerk", "Brutto")), 1)
				])]), L("tbody", null, [(k(!0), U(N, null, Y(p.value.taxGroups, (e) => (k(), U("tr", { key: `${e.category}:${e.rateBp}` }, [
					L("td", null, K(e.label), 1),
					L("td", y5, K(W($)(e.netCents)), 1),
					L("td", b5, K(W($)(e.taxCents)), 1),
					L("td", x5, K(W($)(e.netCents + e.taxCents)), 1)
				]))), 128)), L("tr", S5, [
					L("td", null, K(W(S)("rechnungswerk", "Summe")), 1),
					L("td", C5, K(W($)(p.value.totals.netCents)), 1),
					L("td", w5, K(W($)(p.value.totals.taxCents)), 1),
					L("td", T5, K(W($)(p.value.totals.grossCents)), 1)
				])])])])]),
				p.value.months.length > 1 ? (k(), U("section", E5, [L("h3", null, K(W(S)("rechnungswerk", "Nach Monat")), 1), L("div", D5, [L("table", O5, [L("thead", null, [L("tr", null, [
					L("th", null, K(W(S)("rechnungswerk", "Monat")), 1),
					L("th", k5, K(W(S)("rechnungswerk", "Belege")), 1),
					L("th", A5, K(W(S)("rechnungswerk", "Netto")), 1),
					L("th", j5, K(W(S)("rechnungswerk", "USt")), 1),
					L("th", M5, K(W(S)("rechnungswerk", "Brutto")), 1)
				])]), L("tbody", null, [(k(!0), U(N, null, Y(p.value.months, (e) => (k(), U("tr", { key: e.month }, [
					L("td", null, K(ne(e.month)), 1),
					L("td", N5, K(e.count), 1),
					L("td", P5, K(W($)(e.netCents)), 1),
					L("td", F5, K(W($)(e.taxCents)), 1),
					L("td", I5, K(W($)(e.grossCents)), 1)
				]))), 128))])])])])) : B("", !0),
				L("section", L5, [L("h3", null, K(W(S)("rechnungswerk", "Belege")), 1), L("div", R5, [L("table", z5, [L("thead", null, [L("tr", null, [
					L("th", null, K(c.value === "payment" ? W(S)("rechnungswerk", "Zahldatum") : W(S)("rechnungswerk", "Rechnungsdatum")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Nummer")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Empfänger")), 1),
					L("th", e7, K(W(S)("rechnungswerk", "Netto")), 1),
					L("th", t7, K(W(S)("rechnungswerk", "USt")), 1),
					L("th", n7, K(W(S)("rechnungswerk", "Brutto")), 1)
				])]), L("tbody", null, [(k(!0), U(N, null, Y(p.value.rows, (e) => (k(), U("tr", {
					key: e.id,
					class: "rw-row-clickable",
					onClick: (t) => function(e) {
						r.push({
							name: "invoice-detail",
							params: { id: String(e) }
						});
					}(e.id)
				}, [
					L("td", null, K(te(e.date)), 1),
					L("td", null, [
						F(K(e.number) + " ", 1),
						e.billingKind === "partial" ? (k(), U("span", i7, K(W(S)("rechnungswerk", "Abschlag")), 1)) : e.billingKind === "final" ? (k(), U("span", a7, K(W(S)("rechnungswerk", "Schlussrechnung")), 1)) : B("", !0),
						e.invoiceType === "cancellation" ? (k(), U("span", o7, K(W(S)("rechnungswerk", "Storno")), 1)) : e.status === "cancelled" ? (k(), U("span", s7, K(W(S)("rechnungswerk", "Storniert")), 1)) : B("", !0),
						e.billingKind === "partial" && c.value !== "payment" ? (k(), U("div", c7, K(W(S)("rechnungswerk", "zählt am Zahlungstag")), 1)) : B("", !0)
					]),
					L("td", null, [F(K(e.recipientName ?? "—") + " ", 1), e.taxLabel ? (k(), U("div", l7, K(e.taxLabel), 1)) : B("", !0)]),
					L("td", u7, K(W($)(e.netCents)), 1),
					L("td", d7, K(W($)(e.taxCents)), 1),
					L("td", f7, K(W($)(e.grossCents)), 1)
				], 8, r7))), 128))])])])])
			], 10, f5))], 64)) : B("", !0)
		]));
	}
}), 
// src/components/ProductEditModal.vue?vue&type=script&setup=true&lang.ts
m7 = { class: "product-modal" }, h7 = { class: "field" }, g7 = { class: "field" }, _7 = { class: "field-row" }, v7 = { class: "field" }, y7 = ["value"], b7 = { class: "field" }, x7 = { class: "field" }, S7 = ["value"], C7 = { class: "field" }, w7 = ["placeholder"], T7 = { class: "hint" }, E7 = { class: "actions" }, 
// src/components/ProductEditModal.vue
D7 = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "ProductEditModal",
	props: {
		open: { type: Boolean },
		product: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let n = bh(), r = e, a = t, o = M(null), s = ie({
			name: "",
			description: "",
			defaultUnitCode: "C62",
			defaultUnitLabel: "",
			defaultTaxRateBp: 1900
		}), c = M("0,00");
		function l() {
			Lf(c.value) !== null && (c.value = ip(ap(c.value)));
		}
		let u = x(() => r.product ? S("rechnungswerk", "Produkt bearbeiten") : S("rechnungswerk", "Produkt anlegen")), d = x(() => s.name.trim() !== "");
		E(() => r.open, (e) => {
			if (!e) return;
			let t = r.product;
			s.name = t?.name ?? "", s.description = t?.description ?? "", s.defaultUnitCode = t?.defaultUnitCode ?? "C62", s.defaultUnitLabel = t?.defaultUnitLabel ?? "", s.defaultTaxRateBp = t?.defaultTaxRateBp ?? 1900, c.value = ip(t?.defaultPriceE4 ?? 0), bt(() => o.value?.focus());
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
		return (t, r) => e.open ? (k(), q(W(fn), {
			key: 0,
			name: u.value,
			onKeydown: r[7] ||= Le((e) => W(xu)(e, () => t.$emit("close")), ["esc"]),
			onClose: r[8] ||= (e) => t.$emit("close")
		}, {
			default: X(() => [L("div", m7, [
				L("h2", null, K(u.value), 1),
				L("label", h7, [L("span", null, K(W(S)("rechnungswerk", "Name")) + " *", 1), i(L("input", {
					ref_key: "nameInput",
					ref: o,
					"onUpdate:modelValue": r[0] ||= (e) => s.name = e,
					class: "input",
					type: "text"
				}, null, 512), [[H, s.name]])]),
				L("label", g7, [L("span", null, K(W(S)("rechnungswerk", "Beschreibung")), 1), i(L("textarea", {
					"onUpdate:modelValue": r[1] ||= (e) => s.description = e,
					class: "input",
					rows: "2"
				}, null, 512), [[H, s.description]])]),
				L("div", _7, [
					L("label", v7, [L("span", null, K(W(S)("rechnungswerk", "Einheit")), 1), i(L("select", {
						"onUpdate:modelValue": r[2] ||= (e) => s.defaultUnitCode = e,
						class: "input"
					}, [(k(!0), U(N, null, Y(W(rh), (e) => (k(), U("option", {
						key: e,
						value: e
					}, K(W(S)("rechnungswerk", W(ih)[e])), 9, y7))), 128))], 512), [[ae, s.defaultUnitCode]])]),
					L("label", b7, [L("span", null, K(W(S)("rechnungswerk", "Standard-Preis (€)")), 1), i(L("input", {
						"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
						class: "input",
						type: "text",
						inputmode: "decimal",
						onBlur: l
					}, null, 544), [[H, c.value]])]),
					L("label", x7, [L("span", null, K(W(S)("rechnungswerk", "USt-Satz")), 1), i(L("select", {
						"onUpdate:modelValue": r[4] ||= (e) => s.defaultTaxRateBp = e,
						class: "input"
					}, [(k(!0), U(N, null, Y(W(n).rateOptions(s.defaultTaxRateBp), (e) => (k(), U("option", {
						key: e.rateBp,
						value: e.rateBp
					}, K(W(sp)(e.rateBp)), 9, S7))), 128))], 512), [[
						ae,
						s.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])
				]),
				L("label", C7, [
					L("span", null, K(W(S)("rechnungswerk", "Eigene Einheit (optional)")), 1),
					i(L("input", {
						"onUpdate:modelValue": r[5] ||= (e) => s.defaultUnitLabel = e,
						class: "input",
						type: "text",
						maxlength: "64",
						placeholder: W(S)("rechnungswerk", "z. B. Personen, Sitzung")
					}, null, 8, w7), [[H, s.defaultUnitLabel]]),
					L("span", T7, K(W(S)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF. In der E-Rechnung wird die Einheit generisch (Stück) abgebildet, damit sie gültig bleibt.")), 1)
				]),
				L("div", E7, [V(W(J), { onClick: r[6] ||= (e) => t.$emit("close") }, {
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
}), [["__scopeId", "data-v-03ba6684"]]), 
// src/views/ProductsView.vue?vue&type=script&setup=true&lang.ts
O7 = { class: "rw-view" }, k7 = { class: "rw-view__head" }, A7 = {
	key: 3,
	class: "rw-table-wrap"
}, j7 = { class: "rw-table" }, M7 = { class: "num" }, N7 = { class: "num" }, P7 = ["onClick"], F7 = {
	key: 0,
	class: "rw-muted"
}, I7 = { class: "num" }, L7 = { class: "num" }, R7 = { class: "rw-col-actions" }, z7 = { class: "rw-actions" }, e9 = /*@__PURE__*/ G({
	__name: "ProductsView",
	setup(e) {
		let t = t2(), n = M(!1), r = M(null), i = M(null), a = M("");
		function o(e, t) {
			let n = e.message ?? t;
			a.value = n, console.error("[rechnungswerk] products:", e);
		}
		at(() => {
			t.fetchAll().catch((e) => o(e, S("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function s() {
			r.value = null, n.value = !0;
		}
		async function c(e) {
			a.value = "";
			try {
				r.value ? await t.update(r.value.id, e) : await t.create(e), n.value = !1;
			} catch (e) {
				o(e, S("rechnungswerk", "Speichern fehlgeschlagen"));
			}
		}
		async function l() {
			let e = i.value;
			if (i.value = null, e) {
				a.value = "";
				try {
					await t.remove(e.id);
				} catch (e) {
					o(e, S("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, o) => (k(), U("div", O7, [
			L("div", k7, [L("h2", null, K(W(S)("rechnungswerk", "Produkte")), 1), V(W(J), {
				variant: "primary",
				onClick: s
			}, {
				icon: X(() => [V(yp, { size: 20 })]),
				default: X(() => [F(" " + K(W(S)("rechnungswerk", "Produkt anlegen")), 1)]),
				_: 1
			})]),
			W(il) ? (k(), q(W(Q), {
				key: 0,
				type: "info",
				text: W(S)("rechnungswerk", "Kunden und Produkte gelten für alle Firmen gemeinsam.")
			}, null, 8, ["text"])) : B("", !0),
			a.value ? (k(), q(W(Q), {
				key: 1,
				type: "error",
				text: a.value
			}, null, 8, ["text"])) : B("", !0),
			!W(t).loading && W(t).products.length === 0 ? (k(), q(W(xe), {
				key: 2,
				name: W(S)("rechnungswerk", "Noch keine Produkte"),
				description: W(S)("rechnungswerk", "Pflege wiederkehrende Leistungen, um sie schnell in Rechnungen zu übernehmen.")
			}, {
				icon: X(() => [V(ss, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : W(t).products.length > 0 ? (k(), U("div", A7, [L("table", j7, [L("thead", null, [L("tr", null, [
				L("th", null, K(W(S)("rechnungswerk", "Name")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Einheit")), 1),
				L("th", M7, K(W(S)("rechnungswerk", "Preis")), 1),
				L("th", N7, K(W(S)("rechnungswerk", "USt")), 1),
				o[2] ||= L("th", { class: "num" }, null, -1)
			])]), L("tbody", null, [(k(!0), U(N, null, Y(W(t).products, (e) => (k(), U("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => function(e) {
					r.value = e, n.value = !0;
				}(e)
			}, [
				L("td", null, [F(K(e.name) + " ", 1), e.description ? (k(), U("div", F7, K(e.description), 1)) : B("", !0)]),
				L("td", null, K(e.defaultUnitLabel || W(S)("rechnungswerk", ((e) => ih[e] ?? e)(e.defaultUnitCode))), 1),
				L("td", I7, K(W(op)(e.defaultPriceE4)), 1),
				L("td", L7, K(W(sp)(e.defaultTaxRateBp)), 1),
				L("td", R7, [L("div", z7, [V(W(J), {
					variant: "tertiary",
					"aria-label": W(S)("rechnungswerk", "Löschen"),
					title: W(S)("rechnungswerk", "Löschen"),
					onClick: j((t) => function(e) {
						i.value = e;
					}(e), ["stop"])
				}, {
					icon: X(() => [V(Tg, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, P7))), 128))])])])) : B("", !0),
			V(D7, {
				open: n.value,
				product: r.value,
				saving: W(t).loading,
				onClose: o[0] ||= (e) => n.value = !1,
				onSave: c
			}, null, 8, [
				"open",
				"product",
				"saving"
			]),
			V(Tl, {
				open: i.value !== null,
				name: W(S)("rechnungswerk", "Produkt löschen"),
				message: i.value ? W(S)("rechnungswerk", "„{name}“ wirklich löschen?", { name: i.value.name }) : "",
				confirmLabel: W(S)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: o[1] ||= (e) => i.value = null,
				onConfirm: l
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
t9 = {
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
}, n9 = ["aria-hidden", "aria-label"], r9 = [
	"fill",
	"width",
	"height"
], i9 = { key: 0 }, a9 = /*#__PURE__*/ Z(t9, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon star-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", i9, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z" }, null, -1)], 8, r9))], 16, n9);
}]]), 
// src/components/TextSnippetEditModal.vue?vue&type=script&setup=true&lang.ts
o9 = { class: "snippet-modal" }, s9 = { class: "field" }, c9 = ["placeholder"], l9 = { class: "field-row" }, u9 = { class: "field" }, d9 = ["value"], f9 = { class: "field" }, p9 = ["value"], m9 = { class: "field" }, h9 = { class: "hint" }, g9 = { class: "actions" }, 
// src/components/TextSnippetEditModal.vue
_9 = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "TextSnippetEditModal",
	props: {
		open: { type: Boolean },
		snippet: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let n = ["invoice", "quote"], r = ["opening", "closing"], a = e, o = t, s = M(null), c = ie({
			label: "",
			docType: "invoice",
			slot: "opening",
			content: "",
			isDefault: !1
		}), l = x(() => a.snippet ? S("rechnungswerk", "Textbaustein bearbeiten") : S("rechnungswerk", "Textbaustein anlegen")), u = x(() => c.label.trim() !== "");
		E(() => a.open, (e) => {
			if (!e) return;
			let t = a.snippet;
			c.label = t?.label ?? "", c.docType = t?.docType ?? "invoice", c.slot = t?.slot ?? "opening", c.content = t?.content ?? "", c.isDefault = t?.isDefault ?? !1, bt(() => s.value?.focus());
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
		return (t, a) => e.open ? (k(), q(W(fn), {
			key: 0,
			name: l.value,
			onKeydown: a[6] ||= Le((e) => W(xu)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[7] ||= (e) => t.$emit("close")
		}, {
			default: X(() => [L("div", o9, [
				L("h2", null, K(l.value), 1),
				L("label", s9, [L("span", null, K(W(S)("rechnungswerk", "Name")) + " *", 1), i(L("input", {
					ref_key: "nameInput",
					ref: s,
					"onUpdate:modelValue": a[0] ||= (e) => c.label = e,
					class: "input",
					type: "text",
					placeholder: W(S)("rechnungswerk", "z. B. Neukunde, Mahnfreundlich")
				}, null, 8, c9), [[H, c.label]])]),
				L("div", l9, [L("label", u9, [L("span", null, K(W(S)("rechnungswerk", "Dokument")), 1), i(L("select", {
					"onUpdate:modelValue": a[1] ||= (e) => c.docType = e,
					class: "input"
				}, [(k(), U(N, null, Y(n, (e) => L("option", {
					key: e,
					value: e
				}, K(W(S)("rechnungswerk", W(sh)[e])), 9, d9)), 64))], 512), [[ae, c.docType]])]), L("label", f9, [L("span", null, K(W(S)("rechnungswerk", "Textbereich")), 1), i(L("select", {
					"onUpdate:modelValue": a[2] ||= (e) => c.slot = e,
					class: "input"
				}, [(k(), U(N, null, Y(r, (e) => L("option", {
					key: e,
					value: e
				}, K(W(S)("rechnungswerk", W(ch)[e])), 9, p9)), 64))], 512), [[ae, c.slot]])])]),
				L("label", m9, [L("span", null, K(W(S)("rechnungswerk", "Text")), 1), i(L("textarea", {
					"onUpdate:modelValue": a[3] ||= (e) => c.content = e,
					class: "input",
					rows: "6"
				}, null, 512), [[H, c.content]])]),
				V(W(nt), {
					modelValue: c.isDefault,
					"onUpdate:modelValue": a[4] ||= (e) => c.isDefault = e
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Als Standard für neue Dokumente verwenden")), 1)]),
					_: 1
				}, 8, ["modelValue"]),
				L("p", h9, K(W(S)("rechnungswerk", "Der Standard-Baustein füllt neue Dokumente dieses Typs automatisch vor. Je Dokument und Textbereich gibt es genau einen Standard.")), 1),
				L("div", g9, [V(W(J), { onClick: a[5] ||= (e) => t.$emit("close") }, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), V(W(J), {
					variant: "primary",
					disabled: e.saving || !u.value,
					onClick: d
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : B("", !0);
	}
}), [["__scopeId", "data-v-b60fbea6"]]), 
// src/views/TextSnippetsView.vue?vue&type=script&setup=true&lang.ts
v9 = { class: "rw-view" }, y9 = { class: "rw-view__head" }, b9 = { class: "rw-muted rw-intro" }, x9 = {
	key: 2,
	class: "rw-snippet-groups"
}, S9 = { class: "rw-snippet-group__head" }, C9 = { class: "rw-table-wrap" }, w9 = { class: "rw-table" }, T9 = ["onClick"], E9 = {
	key: 0,
	class: "rw-muted rw-snippet-content"
}, D9 = { class: "rw-snippet-actions" }, O9 = { class: "rw-actions" }, 
// src/views/TextSnippetsView.vue
k9 = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "TextSnippetsView",
	setup(e) {
		let t = a2(), n = ["invoice", "quote"], r = ["opening", "closing"], i = x(() => {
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
		}), a = M(!1), o = M(null), s = M(null), c = M("");
		function l(e, t) {
			let n = e.message ?? t;
			c.value = n, console.error("[rechnungswerk] text-snippets:", e);
		}
		at(() => {
			t.fetchAll().catch((e) => l(e, S("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function u() {
			o.value = null, a.value = !0;
		}
		async function d(e) {
			if (!e.isDefault) {
				c.value = "";
				try {
					await t.update(e.id, { isDefault: !0 });
				} catch (e) {
					l(e, S("rechnungswerk", "Speichern fehlgeschlagen"));
				}
			}
		}
		async function f(e) {
			c.value = "";
			try {
				o.value ? await t.update(o.value.id, e) : await t.create(e), a.value = !1;
			} catch (e) {
				l(e, S("rechnungswerk", "Speichern fehlgeschlagen"));
			}
		}
		async function p() {
			let e = s.value;
			if (s.value = null, e) {
				c.value = "";
				try {
					await t.remove(e.id);
				} catch (e) {
					l(e, S("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, n) => (k(), U("div", v9, [
			L("div", y9, [L("h2", null, K(W(S)("rechnungswerk", "Textbausteine")), 1), V(W(J), {
				variant: "primary",
				onClick: u
			}, {
				icon: X(() => [V(yp, { size: 20 })]),
				default: X(() => [F(" " + K(W(S)("rechnungswerk", "Textbaustein anlegen")), 1)]),
				_: 1
			})]),
			L("p", b9, K(W(S)("rechnungswerk", "Pflege wiederverwendbare Anrede-/Einleitungs- und Schlusstexte – getrennt für Rechnungen und Angebote. Beim Anlegen eines Dokuments füllt der jeweilige Standard-Baustein die Texte vor; weitere Bausteine lassen sich im Editor per Klick einfügen.")), 1),
			c.value ? (k(), q(W(Q), {
				key: 0,
				type: "error",
				text: c.value
			}, null, 8, ["text"])) : B("", !0),
			!W(t).loading && W(t).snippets.length === 0 ? (k(), q(W(xe), {
				key: 1,
				name: W(S)("rechnungswerk", "Noch keine Textbausteine"),
				description: W(S)("rechnungswerk", "Lege wiederkehrende Einleitungs- und Schlusstexte an, um sie schnell in Dokumente zu übernehmen.")
			}, {
				icon: X(() => [V(fs, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : W(t).snippets.length > 0 ? (k(), U("div", x9, [(k(!0), U(N, null, Y(i.value, (e) => (k(), U("section", {
				key: e.key,
				class: "rw-snippet-group"
			}, [L("h3", S9, [
				F(K(W(S)("rechnungswerk", W(sh)[e.docType])) + " ", 1),
				n[2] ||= L("span", { class: "rw-snippet-group__sep" }, "–", -1),
				F(" " + K(W(S)("rechnungswerk", W(ch)[e.slot])), 1)
			]), L("div", C9, [L("table", w9, [L("tbody", null, [(k(!0), U(N, null, Y(e.items, (e) => (k(), U("tr", {
				key: e.id,
				class: "rw-row-clickable rw-snippet-row",
				onClick: (t) => function(e) {
					o.value = e, a.value = !0;
				}(e)
			}, [L("td", null, [L("strong", null, K(e.label), 1), e.content ? (k(), U("div", E9, K(e.content), 1)) : B("", !0)]), L("td", D9, [L("div", O9, [V(W(J), {
				variant: "tertiary",
				"aria-label": e.isDefault ? W(S)("rechnungswerk", "Standard-Vorlage") : W(S)("rechnungswerk", "Als Standard festlegen"),
				title: e.isDefault ? W(S)("rechnungswerk", "Standard-Vorlage") : W(S)("rechnungswerk", "Als Standard festlegen"),
				onClick: j((t) => d(e), ["stop"])
			}, {
				icon: X(() => [e.isDefault ? (k(), q(fu, {
					key: 0,
					size: 20,
					class: "rw-star rw-star--active"
				})) : (k(), q(a9, {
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
					s.value = e;
				}(e), ["stop"])
			}, {
				icon: X(() => [V(Tg, { size: 20 })]),
				_: 1
			}, 8, [
				"aria-label",
				"title",
				"onClick"
			])])])], 8, T9))), 128))])])])]))), 128))])) : B("", !0),
			V(_9, {
				open: a.value,
				snippet: o.value,
				saving: W(t).loading,
				onClose: n[0] ||= (e) => a.value = !1,
				onSave: f
			}, null, 8, [
				"open",
				"snippet",
				"saving"
			]),
			V(Tl, {
				open: s.value !== null,
				name: W(S)("rechnungswerk", "Textbaustein löschen"),
				message: s.value ? W(S)("rechnungswerk", "„{name}“ wirklich löschen?", { name: s.value.label }) : "",
				confirmLabel: W(S)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: n[1] ||= (e) => s.value = null,
				onConfirm: p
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
A9 = {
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
}, j9 = ["aria-hidden", "aria-label"], M9 = [
	"fill",
	"width",
	"height"
], N9 = { key: 0 }, P9 = /*#__PURE__*/ Z(A9, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon account-arrow-right-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", N9, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14" }, null, -1)], 8, M9))], 16, j9);
}]]), 
// src/components/CustomerMandates.vue?vue&type=script&setup=true&lang.ts
F9 = { class: "rw-mandates" }, I9 = {
	key: 1,
	class: "rw-mandates__wrap"
}, L9 = { class: "rw-mandates__table" }, R9 = { class: "rw-mandates__muted" }, z9 = { class: "rw-mandates__iban" }, eS = {
	key: 2,
	class: "rw-mandates__muted"
}, 
// src/components/CustomerMandates.vue
tS = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "CustomerMandates",
	props: { customerId: {} },
	setup(e) {
		let t = e, n = M([]), r = M(!1), i = M(!1), a = M(""), o = M(null);
		async function s() {
			try {
				n.value = await Tv(t.customerId), a.value = "";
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
					await Dv(e.id), await s();
				} catch (e) {
					a.value = e.message ?? S("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					i.value = !1;
				}
			}
		}
		return E(() => t.customerId, s), at(s), (e, t) => (k(), U("div", F9, [
			a.value ? (k(), q(W(Q), {
				key: 0,
				type: "error",
				text: a.value
			}, null, 8, ["text"])) : B("", !0),
			n.value.length > 0 ? (k(), U("div", I9, [L("table", L9, [L("thead", null, [L("tr", null, [
				L("th", null, K(W(S)("rechnungswerk", "Referenz")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Art")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Konto")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Unterschrift")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Status")), 1)
			])]), L("tbody", null, [(k(!0), U(N, null, Y(n.value, (e) => {
				var t;
				return k(), U("tr", {
					key: e.id,
					class: R({ "rw-mandates__row--inactive": e.status !== "active" })
				}, [
					L("td", null, K(e.reference), 1),
					L("td", null, [F(K(e.scheme === "B2B" ? S("rechnungswerk", "Firmenlastschrift") : S("rechnungswerk", "Basislastschrift")) + " ", 1), L("div", R9, K(e.recurring ? W(S)("rechnungswerk", "wiederkehrend") : W(S)("rechnungswerk", "einmalig")), 1)]),
					L("td", null, [F(K(e.accountHolder) + " ", 1), L("div", z9, K(e.ibanMasked), 1)]),
					L("td", null, K(function(e) {
						let [t, n, r] = e.split("-").map(Number);
						return new Date(t, n - 1, r).toLocaleDateString();
					}(e.signedAt)), 1),
					L("td", null, [F(K((t = e.status) === "revoked" ? S("rechnungswerk", "Widerrufen") : t === "expired" ? S("rechnungswerk", "Abgelaufen") : t === "completed" ? S("rechnungswerk", "Beendet") : S("rechnungswerk", "Aktiv")) + " ", 1), e.status !== "revoked" && e.status !== "completed" ? (k(), q(W(J), {
						key: 0,
						variant: "tertiary",
						disabled: i.value,
						onClick: (t) => o.value = e
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Widerrufen")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : B("", !0)])
				], 2);
			}), 128))])])])) : r.value ? (k(), U("p", eS, K(W(S)("rechnungswerk", "Für diesen Kunden sind keine SEPA-Mandate hinterlegt.")), 1)) : B("", !0),
			V(Tl, {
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
}), [["__scopeId", "data-v-4c6d9efd"]]), 
// src/components/CustomerEditModal.vue?vue&type=script&setup=true&lang.ts
nS = { class: "customer-modal" }, rS = { class: "form-section" }, iS = { class: "row" }, aS = { class: "field" }, oS = { class: "field" }, sS = { class: "row" }, cS = { class: "field" }, lS = { class: "field" }, uS = { class: "hint" }, dS = { class: "form-section" }, fS = { class: "field" }, pS = ["placeholder"], mS = { class: "hint" }, hS = { class: "field" }, gS = { class: "row" }, _S = { class: "field" }, vS = { class: "field" }, yS = { class: "row" }, bS = { class: "field" }, xS = { class: "form-section" }, SS = { class: "row" }, CS = { class: "field" }, wS = { class: "field" }, TS = { class: "field" }, ES = { class: "form-section" }, DS = { class: "field" }, OS = { class: "row" }, kS = { class: "field" }, AS = { class: "field" }, jS = { class: "field" }, MS = {
	key: 0,
	class: "form-section"
}, NS = { class: "hint" }, PS = { class: "form-section" }, FS = { class: "row" }, IS = { class: "field" }, LS = { class: "field" }, RS = { value: "" }, zS = ["value"], eC = { class: "field" }, tC = { class: "actions" }, 
// src/components/CustomerEditModal.vue
nC = /*#__PURE__*/ Z(/*@__PURE__*/ G({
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
		let n = bh(), r = bf(), a = e, o = t, s = M(null), c = () => ({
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
		}), l = ie(c()), u = M(""), d = M(""), f = x(() => a.customer ? S("rechnungswerk", "Kunde bearbeiten") : S("rechnungswerk", "Kunde anlegen")), p = x(() => {
			let e = l.customerNumber.trim().toLowerCase();
			return e !== "" && (a.takenNumbers ?? []).includes(e);
		}), m = x(() => l.customerNumber.trim() !== "" && l.name.trim() !== "" && !p.value);
		E(() => a.open, (e) => {
			if (!e) return;
			let t = a.customer;
			Object.assign(l, c()), t ? (l.customerNumber = t.customerNumber ?? "", l.name = t.name ?? "", l.vatId = t.vatId ?? "", l.supplierNumber = t.supplierNumber ?? "", l.addressAddition = t.addressAddition ?? "", l.address = t.address ?? "", l.postalCode = t.postalCode ?? "", l.city = t.city ?? "", l.country = t.country ?? "DE", l.contactPerson = t.contactPerson ?? "", l.phone = t.phone ?? "", l.email = t.email ?? "", l.bankAccountHolder = t.bankAccountHolder ?? "", l.iban = t.iban ?? "", l.bic = t.bic ?? "", l.bankName = t.bankName ?? "", l.note = t.note ?? "", u.value = t.defaultPaymentTermDays == null ? "" : String(t.defaultPaymentTermDays), d.value = t.defaultTaxRateBp == null ? "" : String(t.defaultTaxRateBp)) : a.prefill && Object.assign(l, {
				...c(),
				...function(e) {
					let t = {};
					for (let [n, r] of Object.entries(e)) typeof r == "string" && (t[n] = r);
					return t;
				}(a.prefill)
			}), bt(() => s.value?.focus());
		}, { immediate: !0 });
		function h(e) {
			let t = e.trim();
			return t === "" ? null : t;
		}
		function g() {
			m.value && o("save", {
				customerNumber: l.customerNumber.trim(),
				name: l.name.trim(),
				vatId: h(l.vatId),
				supplierNumber: h(l.supplierNumber),
				addressAddition: h(l.addressAddition),
				address: h(l.address),
				postalCode: h(l.postalCode),
				city: h(l.city),
				country: l.country.trim() === "" ? "DE" : l.country.trim().toUpperCase(),
				contactPerson: h(l.contactPerson),
				phone: h(l.phone),
				email: h(l.email),
				bankAccountHolder: h(l.bankAccountHolder),
				iban: h(l.iban),
				bic: h(l.bic),
				bankName: h(l.bankName),
				defaultPaymentTermDays: String(u.value).trim() === "" ? null : Math.max(0, Number(u.value)),
				defaultTaxRateBp: d.value === "" ? null : Number(d.value),
				note: h(l.note)
			});
		}
		return (t, a) => e.open ? (k(), q(W(fn), {
			key: 0,
			name: f.value,
			onKeydown: a[20] ||= Le((e) => W(xu)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[21] ||= (e) => t.$emit("close")
		}, {
			default: X(() => [L("div", nS, [
				L("h2", null, K(f.value), 1),
				L("div", rS, [
					L("h3", null, K(W(S)("rechnungswerk", "Stammdaten")), 1),
					L("div", iS, [L("label", aS, [L("span", null, K(W(S)("rechnungswerk", "Kundennr.")) + " *", 1), i(L("input", {
						ref_key: "numberInput",
						ref: s,
						"onUpdate:modelValue": a[0] ||= (e) => l.customerNumber = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, l.customerNumber]])]), L("label", oS, [L("span", null, K(W(S)("rechnungswerk", "Name / Firma")) + " *", 1), i(L("input", {
						"onUpdate:modelValue": a[1] ||= (e) => l.name = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, l.name]])])]),
					p.value ? (k(), q(W(Q), {
						key: 0,
						type: "error",
						text: W(S)("rechnungswerk", "Die Kundennummer {number} ist bereits vergeben. Bitte eine andere wählen.", { number: l.customerNumber.trim() })
					}, null, 8, ["text"])) : B("", !0),
					L("div", sS, [L("label", cS, [L("span", null, K(W(S)("rechnungswerk", "USt-IdNr.")), 1), i(L("input", {
						"onUpdate:modelValue": a[2] ||= (e) => l.vatId = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, l.vatId]])]), L("label", lS, [
						L("span", null, K(W(S)("rechnungswerk", "Lieferantennummer")), 1),
						i(L("input", {
							"onUpdate:modelValue": a[3] ||= (e) => l.supplierNumber = e,
							class: "input",
							type: "text"
						}, null, 512), [[H, l.supplierNumber]]),
						L("span", uS, K(W(S)("rechnungswerk", "Die Nummer, unter der dieser Kunde uns als Lieferanten führt. Erscheint auf Rechnung und Angebot und in der E-Rechnung.")), 1)
					])])
				]),
				L("div", dS, [
					L("h3", null, K(W(S)("rechnungswerk", "Anschrift")), 1),
					L("label", fS, [
						L("span", null, K(W(S)("rechnungswerk", "Adresszusatz")), 1),
						i(L("input", {
							"onUpdate:modelValue": a[4] ||= (e) => l.addressAddition = e,
							class: "input",
							type: "text",
							placeholder: W(S)("rechnungswerk", "z. Hd. Frau Meyer, Gebäude B, c/o\xA0…")
						}, null, 8, pS), [[H, l.addressAddition]]),
						L("span", mS, K(W(S)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					]),
					L("label", hS, [L("span", null, K(W(S)("rechnungswerk", "Straße & Hausnummer")), 1), i(L("input", {
						"onUpdate:modelValue": a[5] ||= (e) => l.address = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, l.address]])]),
					L("div", gS, [L("label", _S, [L("span", null, K(W(S)("rechnungswerk", "PLZ")), 1), i(L("input", {
						"onUpdate:modelValue": a[6] ||= (e) => l.postalCode = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, l.postalCode]])]), L("label", vS, [L("span", null, K(W(S)("rechnungswerk", "Ort")), 1), i(L("input", {
						"onUpdate:modelValue": a[7] ||= (e) => l.city = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, l.city]])])]),
					L("div", yS, [L("label", bS, [L("span", null, K(W(S)("rechnungswerk", "Land")), 1), V(w_, {
						modelValue: l.country,
						"onUpdate:modelValue": a[8] ||= (e) => l.country = e,
						selectClass: "input"
					}, null, 8, ["modelValue"])])])
				]),
				L("div", xS, [
					L("h3", null, K(W(S)("rechnungswerk", "Ansprechpartner & Kontakt")), 1),
					L("div", SS, [L("label", CS, [L("span", null, K(W(S)("rechnungswerk", "Ansprechpartner")), 1), i(L("input", {
						"onUpdate:modelValue": a[9] ||= (e) => l.contactPerson = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, l.contactPerson]])]), L("label", wS, [L("span", null, K(W(S)("rechnungswerk", "Telefon")), 1), i(L("input", {
						"onUpdate:modelValue": a[10] ||= (e) => l.phone = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, l.phone]])])]),
					L("label", TS, [L("span", null, K(W(S)("rechnungswerk", "E-Mail (für Rechnungsversand)")), 1), i(L("input", {
						"onUpdate:modelValue": a[11] ||= (e) => l.email = e,
						class: "input",
						type: "email"
					}, null, 512), [[H, l.email]])])
				]),
				L("div", ES, [
					L("h3", null, K(W(S)("rechnungswerk", "Bankverbindung")), 1),
					L("label", DS, [L("span", null, K(W(S)("rechnungswerk", "Kontoinhaber")), 1), i(L("input", {
						"onUpdate:modelValue": a[12] ||= (e) => l.bankAccountHolder = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, l.bankAccountHolder]])]),
					L("div", OS, [L("label", kS, [L("span", null, K(W(S)("rechnungswerk", "IBAN")), 1), i(L("input", {
						"onUpdate:modelValue": a[13] ||= (e) => l.iban = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, l.iban]])]), L("label", AS, [L("span", null, K(W(S)("rechnungswerk", "BIC")), 1), i(L("input", {
						"onUpdate:modelValue": a[14] ||= (e) => l.bic = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, l.bic]])])]),
					L("label", jS, [L("span", null, K(W(S)("rechnungswerk", "Bank")), 1), i(L("input", {
						"onUpdate:modelValue": a[15] ||= (e) => l.bankName = e,
						class: "input",
						type: "text"
					}, null, 512), [[H, l.bankName]])])
				]),
				e.customer && W(r) ? (k(), U("div", MS, [
					L("h3", null, K(W(S)("rechnungswerk", "SEPA-Mandate")), 1),
					L("p", NS, K(W(S)("rechnungswerk", "Mandate kommen über die Schnittstelle herein. Hier lassen sie sich ansehen und widerrufen.")), 1),
					V(tS, { customerId: e.customer.id }, null, 8, ["customerId"])
				])) : B("", !0),
				L("div", PS, [
					L("h3", null, K(W(S)("rechnungswerk", "Vorgaben für neue Rechnungen")), 1),
					L("div", FS, [L("label", IS, [L("span", null, K(W(S)("rechnungswerk", "Zahlungsziel (Tage)")), 1), i(L("input", {
						"onUpdate:modelValue": a[16] ||= (e) => u.value = e,
						class: "input",
						type: "number",
						min: "0",
						inputmode: "numeric"
					}, null, 512), [[H, u.value]])]), L("label", LS, [L("span", null, K(W(S)("rechnungswerk", "Standard-Steuersatz")), 1), i(L("select", {
						"onUpdate:modelValue": a[17] ||= (e) => d.value = e,
						class: "input"
					}, [L("option", RS, K(W(S)("rechnungswerk", "— keine Vorgabe —")), 1), (k(!0), U(N, null, Y(W(n).rateOptions(d.value === "" ? null : Number(d.value)), (e) => (k(), U("option", {
						key: e.rateBp,
						value: String(e.rateBp)
					}, K(W(sp)(e.rateBp)), 9, zS))), 128))], 512), [[ae, d.value]])])]),
					L("label", eC, [L("span", null, K(W(S)("rechnungswerk", "Notiz (intern, nicht auf der Rechnung)")), 1), i(L("textarea", {
						"onUpdate:modelValue": a[18] ||= (e) => l.note = e,
						class: "input",
						rows: "2"
					}, null, 512), [[H, l.note]])])
				]),
				L("div", tC, [V(W(J), { onClick: a[19] ||= (e) => t.$emit("close") }, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), V(W(J), {
					variant: "primary",
					disabled: e.saving || !m.value,
					onClick: g
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : B("", !0);
	}
}), [["__scopeId", "data-v-51384b8f"]]), 
// src/views/CustomersView.vue?vue&type=script&setup=true&lang.ts
rC = { class: "rw-view" }, iC = { class: "rw-view__head" }, aC = { class: "rw-view__actions" }, oC = {
	key: 3,
	class: "rw-table-wrap"
}, sC = { class: "rw-table" }, cC = ["onClick"], lC = { class: "rw-muted" }, uC = {
	key: 0,
	class: "rw-muted"
}, dC = { class: "rw-col-actions" }, fC = { class: "rw-actions" }, pC = { class: "rw-import" }, mC = { class: "rw-muted" }, 
// src/views/CustomersView.vue
hC = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "CustomersView",
	setup(e) {
		let t = D_(), n = M(!1), r = M(null), i = M(null), a = M(null), o = M(!1), s = M(""), c = M(""), l = M(!1), u = x(() => t.customers.filter((e) => e.id !== r.value?.id).map((e) => e.customerNumber.trim().toLowerCase()));
		function d(e, t) {
			c.value = e.message ?? t, console.error("[rechnungswerk] customers:", e);
		}
		at(() => {
			t.fetchAll().catch((e) => d(e, S("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function f() {
			r.value = null, i.value = null, n.value = !0;
		}
		function p() {
			s.value = "", o.value = !0;
		}
		function m(e) {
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
		async function h(e) {
			c.value = "", l.value = !0;
			try {
				r.value ? await t.update(r.value.id, e) : await t.create(e), n.value = !1, i.value = null;
			} catch (e) {
				d(e, S("rechnungswerk", "Speichern fehlgeschlagen"));
			} finally {
				l.value = !1;
			}
		}
		async function g() {
			let e = a.value;
			if (a.value = null, e) {
				c.value = "";
				try {
					await t.remove(e.id);
				} catch (e) {
					d(e, S("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, d) => (k(), U("div", rC, [
			L("div", iC, [L("h2", null, K(W(S)("rechnungswerk", "Kunden")), 1), L("div", aC, [V(W(J), { onClick: p }, {
				icon: X(() => [V(P9, { size: 20 })]),
				default: X(() => [F(" " + K(W(S)("rechnungswerk", "Aus Kontakten importieren")), 1)]),
				_: 1
			}), V(W(J), {
				variant: "primary",
				onClick: f
			}, {
				icon: X(() => [V(yp, { size: 20 })]),
				default: X(() => [F(" " + K(W(S)("rechnungswerk", "Neuer Kunde")), 1)]),
				_: 1
			})])]),
			W(il) ? (k(), q(W(Q), {
				key: 0,
				type: "info",
				text: W(S)("rechnungswerk", "Kunden und Produkte gelten für alle Firmen gemeinsam.")
			}, null, 8, ["text"])) : B("", !0),
			c.value ? (k(), q(W(Q), {
				key: 1,
				type: "error",
				text: c.value
			}, null, 8, ["text"])) : B("", !0),
			!W(t).loading && W(t).customers.length === 0 ? (k(), q(W(xe), {
				key: 2,
				name: W(S)("rechnungswerk", "Noch keine Kunden"),
				description: W(S)("rechnungswerk", "Lege Kunden an oder übernimm sie aus deinen Nextcloud-Kontakten, um sie schnell in Rechnungen auszuwählen.")
			}, {
				icon: X(() => [V(ns, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : W(t).customers.length > 0 ? (k(), U("div", oC, [L("table", sC, [L("thead", null, [L("tr", null, [
				L("th", null, K(W(S)("rechnungswerk", "Kundennr.")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Kunde")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Ort")), 1),
				d[5] ||= L("th", { class: "num" }, null, -1)
			])]), L("tbody", null, [(k(!0), U(N, null, Y(W(t).customers, (e) => (k(), U("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => function(e) {
					r.value = e, i.value = null, n.value = !0;
				}(e)
			}, [
				L("td", lC, K(e.customerNumber), 1),
				L("td", null, [F(K(e.name) + " ", 1), e.contactPerson || e.vatId ? (k(), U("div", uC, K([e.contactPerson, e.vatId].filter(Boolean).join(" · ")), 1)) : B("", !0)]),
				L("td", null, K([e.postalCode, e.city].filter(Boolean).join(" ")), 1),
				L("td", dC, [L("div", fC, [V(W(J), {
					variant: "tertiary",
					"aria-label": W(S)("rechnungswerk", "Löschen"),
					title: W(S)("rechnungswerk", "Löschen"),
					onClick: j((t) => function(e) {
						a.value = e;
					}(e), ["stop"])
				}, {
					icon: X(() => [V(Tg, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, cC))), 128))])])])) : B("", !0),
			V(nC, {
				open: n.value,
				customer: r.value,
				saving: l.value,
				takenNumbers: u.value,
				prefill: i.value,
				onClose: d[0] ||= (e) => n.value = !1,
				onSave: h
			}, null, 8, [
				"open",
				"customer",
				"saving",
				"takenNumbers",
				"prefill"
			]),
			o.value ? (k(), q(W(fn), {
				key: 4,
				name: W(S)("rechnungswerk", "Aus Nextcloud-Kontakten übernehmen"),
				onKeydown: d[2] ||= Le((e) => W(xu)(e, () => o.value = !1), ["esc"]),
				onClose: d[3] ||= (e) => o.value = !1
			}, {
				default: X(() => [L("div", pC, [L("p", mC, K(W(S)("rechnungswerk", "Einmaliger Import als Kopie – danach ist der Kunde unabhängig in RechnungsWerk. Kein automatischer Abgleich.")), 1), V(v_, {
					modelValue: s.value,
					"onUpdate:modelValue": d[1] ||= (e) => s.value = e,
					onSelect: m
				}, null, 8, ["modelValue"])])]),
				_: 1
			}, 8, ["name"])) : B("", !0),
			V(Tl, {
				open: a.value !== null,
				name: W(S)("rechnungswerk", "Kunde löschen"),
				message: a.value ? W(S)("rechnungswerk", "„{name}“ wirklich löschen?", { name: a.value.name }) : "",
				confirmLabel: W(S)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: d[4] ||= (e) => a.value = null,
				onConfirm: g
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-0f1573a0"]]), 
// node_modules/vue-material-design-icons/ContentSave.vue
gC = {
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
}, _C = ["aria-hidden", "aria-label"], vC = [
	"fill",
	"width",
	"height"
], yC = { key: 0 }, bC = /*#__PURE__*/ Z(gC, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon content-save-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", yC, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z" }, null, -1)], 8, vC))], 16, _C);
}]]), 
// node_modules/vue-material-design-icons/Account.vue
xC = {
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
}, SC = ["aria-hidden", "aria-label"], CC = [
	"fill",
	"width",
	"height"
], wC = { key: 0 }, TC = /*#__PURE__*/ Z(xC, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon account-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", wC, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" }, null, -1)], 8, CC))], 16, SC);
}]]), 
// node_modules/vue-material-design-icons/CardAccountDetails.vue
EC = {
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
}, DC = ["aria-hidden", "aria-label"], OC = [
	"fill",
	"width",
	"height"
], kC = { key: 0 }, AC = /*#__PURE__*/ Z(EC, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon card-account-details-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", kC, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M2,3H22C23.05,3 24,3.95 24,5V19C24,20.05 23.05,21 22,21H2C0.95,21 0,20.05 0,19V5C0,3.95 0.95,3 2,3M14,6V7H22V6H14M14,8V9H21.5L22,9V8H14M14,10V11H21V10H14M8,13.91C6,13.91 2,15 2,17V18H14V17C14,15 10,13.91 8,13.91M8,6A3,3 0 0,0 5,9A3,3 0 0,0 8,12A3,3 0 0,0 11,9A3,3 0 0,0 8,6Z" }, null, -1)], 8, OC))], 16, DC);
}]]), 
// node_modules/vue-material-design-icons/RobotOutline.vue
jC = {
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
}, MC = ["aria-hidden", "aria-label"], NC = [
	"fill",
	"width",
	"height"
], PC = { key: 0 }, FC = /*#__PURE__*/ Z(jC, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon robot-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", PC, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M17.5 15.5C17.5 16.61 16.61 17.5 15.5 17.5S13.5 16.61 13.5 15.5 14.4 13.5 15.5 13.5 17.5 14.4 17.5 15.5M8.5 13.5C7.4 13.5 6.5 14.4 6.5 15.5S7.4 17.5 8.5 17.5 10.5 16.61 10.5 15.5 9.61 13.5 8.5 13.5M23 15V18C23 18.55 22.55 19 22 19H21V20C21 21.11 20.11 22 19 22H5C3.9 22 3 21.11 3 20V19H2C1.45 19 1 18.55 1 18V15C1 14.45 1.45 14 2 14H3C3 10.13 6.13 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2S14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C17.87 7 21 10.13 21 14H22C22.55 14 23 14.45 23 15M21 16H19V14C19 11.24 16.76 9 14 9H10C7.24 9 5 11.24 5 14V16H3V17H5V20H19V17H21V16Z" }, null, -1)], 8, NC))], 16, MC);
}]]), 
// src/components/RwSettingsNav.vue?vue&type=script&setup=true&lang.ts
IC = ["aria-label"], LC = { class: "rw-subnav__group" }, RC = ["aria-current", "onClick"], 
// src/components/RwSettingsNav.vue
zC = /*@__PURE__*/ G({
	__name: "RwSettingsNav",
	props: {
		groups: {},
		modelValue: {},
		ariaLabel: {}
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = t;
		return (t, r) => (k(), U("nav", {
			class: "rw-subnav",
			"aria-label": e.ariaLabel || W(S)("rechnungswerk", "Bereiche")
		}, [(k(!0), U(N, null, Y(e.groups, (t) => (k(), U(N, { key: t.label }, [L("div", LC, K(t.label), 1), (k(!0), U(N, null, Y(t.items, (t) => (k(), U("button", {
			key: t.key,
			type: "button",
			class: R(["rw-subnav__item", { "rw-subnav__item--active": e.modelValue === t.key }]),
			"aria-current": e.modelValue === t.key ? "page" : void 0,
			onClick: (e) => n("update:modelValue", t.key)
		}, [(k(), q(fe(t.icon), { size: 18 })), F(" " + K(t.label), 1)], 10, RC))), 128))], 64))), 128))], 8, IC));
	}
}), 
// src/views/MyContactView.vue?vue&type=script&setup=true&lang.ts
ew = { class: "rw-view rw-view--narrow" }, tw = { class: "rw-mysettings-title" }, nw = {
	key: 1,
	class: "rw-settingspage"
}, rw = { class: "rw-settingspage__content" }, iw = { class: "rw-section" }, aw = { class: "rw-hint" }, ow = { class: "rw-form-row" }, sw = { class: "rw-field" }, cw = { class: "rw-field" }, lw = { class: "rw-field" }, uw = { class: "rw-mysettings-actions" }, dw = { class: "rw-section" }, 
// src/views/MyContactView.vue
fw = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "MyContactView",
	setup(e) {
		let t = M(null), n = M(""), r = M(""), a = M(!1), o = M("ansprechpartner"), s = [{
			label: S("rechnungswerk", "Persönlich"),
			items: [{
				key: "ansprechpartner",
				label: S("rechnungswerk", "Ansprechpartner"),
				icon: AC
			}, {
				key: "ki",
				label: S("rechnungswerk", "KI-Zugriff"),
				icon: FC
			}]
		}];
		at(async () => {
			try {
				t.value = await p2();
			} catch (e) {
				n.value = e.message ?? S("rechnungswerk", "Laden fehlgeschlagen");
			}
		});
		async function c() {
			n.value = "";
			try {
				let e = await f_();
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
					t.value = await m2(t.value), r.value = S("rechnungswerk", "Gespeichert.");
				} catch (e) {
					n.value = e.message ?? S("rechnungswerk", "Speichern fehlgeschlagen");
				} finally {
					a.value = !1;
				}
			}
		}
		return (e, u) => (k(), U("div", ew, [
			L("h2", tw, K(W(S)("rechnungswerk", "Einstellungen")), 1),
			n.value ? (k(), q(W(Q), {
				key: 0,
				type: "error",
				text: n.value
			}, null, 8, ["text"])) : B("", !0),
			t.value ? (k(), U("div", nw, [V(zC, {
				groups: s,
				modelValue: o.value,
				ariaLabel: W(S)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": u[0] ||= (e) => o.value = e
			}, null, 8, ["modelValue", "ariaLabel"]), L("div", rw, [i(L("section", iw, [
				L("h3", null, K(W(S)("rechnungswerk", "Ansprechpartner")), 1),
				L("p", aw, K(W(S)("rechnungswerk", "Diese Kontaktdaten füllen deine neuen Rechnungen automatisch vor (nur für dich). Ohne Angabe greift der zentrale Firmenkontakt. Pro Rechnung bleibt eine Änderung möglich.")), 1),
				r.value ? (k(), q(W(Q), {
					key: 0,
					type: "success",
					text: r.value
				}, null, 8, ["text"])) : B("", !0),
				L("div", ow, [
					L("label", sw, [L("span", null, K(W(S)("rechnungswerk", "Name")), 1), i(L("input", {
						"onUpdate:modelValue": u[1] ||= (e) => t.value.person = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, t.value.person]])]),
					L("label", cw, [L("span", null, K(W(S)("rechnungswerk", "Telefon")), 1), i(L("input", {
						"onUpdate:modelValue": u[2] ||= (e) => t.value.phone = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, t.value.phone]])]),
					L("label", lw, [L("span", null, K(W(S)("rechnungswerk", "E-Mail")), 1), i(L("input", {
						"onUpdate:modelValue": u[3] ||= (e) => t.value.email = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[H, t.value.email]])])
				]),
				L("div", uw, [V(W(J), {
					variant: "primary",
					disabled: a.value,
					onClick: l
				}, {
					icon: X(() => [V(bC, { size: 20 })]),
					default: X(() => [F(" " + K(W(S)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"]), V(W(J), {
					variant: "tertiary",
					onClick: c
				}, {
					icon: X(() => [V(TC, { size: 20 })]),
					default: X(() => [F(" " + K(W(S)("rechnungswerk", "Aus meinem Nextcloud-Konto übernehmen")), 1)]),
					_: 1
				})])
			], 512), [[C, o.value === "ansprechpartner"]]), i(L("section", dw, [L("h3", null, K(W(S)("rechnungswerk", "KI-Zugriff")), 1), V(mf)], 512), [[C, o.value === "ki"]])])])) : B("", !0)
		]));
	}
}), [["__scopeId", "data-v-214b5472"]]);
// node_modules/@ckpack/vue-color/libs/style-inject.es-746bb8ed.js
function pw(e, t) {
	t === void 0 && (t = {});
	var n = t.insertAt;
	if (e && typeof document < "u") {
		var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
		i.type = "text/css", n === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = e : i.appendChild(document.createTextNode(e));
	}
}
// node_modules/@ckpack/vue-color/libs/utils/compoent.js
var mw = function(e, t) {
	let { componentPrefix: n = "" } = t || {};
	e.component(`${n}${this.name}`, this);
}, 
// node_modules/@ckpack/vue-color/libs/components/checkboard/index.js
hw = {}, gw = {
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
			if (hw[r]) return hw[r];
			let i = function(e, t, n) {
				if (typeof document > "u") return null;
				let r = document.createElement("canvas");
				r.width = r.height = n * 2;
				let i = r.getContext("2d");
				return i ? (i.fillStyle = e, i.fillRect(0, 0, r.width, r.height), i.fillStyle = t, i.fillRect(0, 0, n, n), i.translate(n, n), i.fillRect(0, 0, n, n), r.toDataURL()) : null;
			}(e, t, n);
			return hw[r] = i, i;
		}(this.white, this.grey, this.size)})` };
	} }
};
pw(".vc-checkerboard{background-size:contain;bottom:0;left:0;position:absolute;right:0;top:0}"), gw.render = function(e, t, n, r, i, a) {
	return k(), U("div", {
		class: "vc-checkerboard",
		style: Rt(a.bgStyle)
	}, null, 4);
}, gw.__file = "src/components/checkboard/checkboard.vue", gw.install = mw;
// node_modules/@ckpack/vue-color/libs/components/alpha/index.js
var _w = {
	name: "Alpha",
	components: { Checkboard: gw },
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
}, vw = { class: "vc-alpha" }, yw = { class: "vc-alpha-checkboard-wrap" }, bw = [/*#__PURE__*/ L("div", { class: "vc-alpha-picker" }, null, -1)];
pw(".vc-alpha,.vc-alpha-checkboard-wrap{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-checkboard-wrap{overflow:hidden}.vc-alpha-gradient{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-container{cursor:pointer;height:100%;margin:0 3px;position:relative;z-index:2}.vc-alpha-pointer{position:absolute;z-index:2}.vc-alpha-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), _w.render = function(e, t, n, r, i, a) {
	let o = p("Checkboard");
	return k(), U("div", vw, [
		L("div", yw, [V(o)]),
		L("div", {
			class: "vc-alpha-gradient",
			style: Rt({ background: a.gradientColor })
		}, null, 4),
		L("div", {
			ref: "container",
			class: "vc-alpha-container",
			onMousedown: t[0] ||= (...e) => a.handleMouseDown && a.handleMouseDown(...e),
			onTouchmove: t[1] ||= (...e) => a.handleChange && a.handleChange(...e),
			onTouchstart: t[2] ||= (...e) => a.handleChange && a.handleChange(...e)
		}, [L("div", {
			class: "vc-alpha-pointer",
			style: Rt({ left: `${a.colors.a * 100}%` })
		}, bw, 4)], 544)
	]);
}, _w.__file = "src/components/alpha/alpha.vue", _w.install = mw;
// node_modules/@ctrl/tinycolor/dist/module/util.js
function xw(e, t) {
	var n, r;
	typeof (n = e) == "string" && n.indexOf(".") !== -1 && parseFloat(n) === 1 && (e = "100%");
	var i = typeof (r = e) == "string" && r.indexOf("%") !== -1;
	return e = t === 360 ? e : Math.min(t, Math.max(0, parseFloat(e))), i && (e = parseInt(String(e * t), 10) / 100), Math.abs(e - t) < 1e-6 ? 1 : e = t === 360 ? (e < 0 ? e % t + t : e % t) / parseFloat(String(t)) : e % t / parseFloat(String(t));
}
function Sw(e) {
	return Math.min(1, Math.max(0, e));
}
function Cw(e) {
	return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e;
}
function ww(e) {
	return e <= 1 ? `${Number(e) * 100}%` : e;
}
function Tw(e) {
	return e.length === 1 ? "0" + e : String(e);
}
function Ew(e, t, n) {
	e = xw(e, 255), t = xw(t, 255), n = xw(n, 255);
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
function Dw(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * (6 * n) : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function Ow(e, t, n) {
	e = xw(e, 255), t = xw(t, 255), n = xw(n, 255);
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
function kw(e, t, n, r) {
	var i = [
		Tw(Math.round(e).toString(16)),
		Tw(Math.round(t).toString(16)),
		Tw(Math.round(n).toString(16))
	];
	return r && i[0].startsWith(i[0].charAt(1)) && i[1].startsWith(i[1].charAt(1)) && i[2].startsWith(i[2].charAt(1)) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) : i.join("");
}
function Aw(e) {
	return jw(e) / 255;
}
function jw(e) {
	return parseInt(e, 16);
}
// node_modules/@ctrl/tinycolor/dist/module/css-color-names.js
var Mw = {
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
}, Nw = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)", Pw = `[\\s|\\(]+(${Nw})[,|\\s]+(${Nw})[,|\\s]+(${Nw})\\s*\\)?`, Fw = `[\\s|\\(]+(${Nw})[,|\\s]+(${Nw})[,|\\s]+(${Nw})[,|\\s]+(${Nw})\\s*\\)?`, Iw = {
	CSS_UNIT: new RegExp(Nw),
	rgb: RegExp("rgb" + Pw),
	rgba: RegExp("rgba" + Fw),
	hsl: RegExp("hsl" + Pw),
	hsla: RegExp("hsla" + Fw),
	hsv: RegExp("hsv" + Pw),
	hsva: RegExp("hsva" + Fw),
	hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
	hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
};
function Lw(e) {
	return !!Iw.CSS_UNIT.exec(String(e));
}
// node_modules/@ctrl/tinycolor/dist/module/index.js
var Rw = function() {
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
				if (Mw[e]) e = Mw[e], t = !0;
				else if (e === "transparent") return {
					r: 0,
					g: 0,
					b: 0,
					a: 0,
					format: "name"
				};
				var n = Iw.rgb.exec(e);
				return n ? {
					r: n[1],
					g: n[2],
					b: n[3]
				} : (n = Iw.rgba.exec(e)) ? {
					r: n[1],
					g: n[2],
					b: n[3],
					a: n[4]
				} : (n = Iw.hsl.exec(e)) ? {
					h: n[1],
					s: n[2],
					l: n[3]
				} : (n = Iw.hsla.exec(e)) ? {
					h: n[1],
					s: n[2],
					l: n[3],
					a: n[4]
				} : (n = Iw.hsv.exec(e)) ? {
					h: n[1],
					s: n[2],
					v: n[3]
				} : (n = Iw.hsva.exec(e)) ? {
					h: n[1],
					s: n[2],
					v: n[3],
					a: n[4]
				} : (n = Iw.hex8.exec(e)) ? {
					r: jw(n[1]),
					g: jw(n[2]),
					b: jw(n[3]),
					a: Aw(n[4]),
					format: t ? "name" : "hex8"
				} : (n = Iw.hex6.exec(e)) ? {
					r: jw(n[1]),
					g: jw(n[2]),
					b: jw(n[3]),
					format: t ? "name" : "hex"
				} : (n = Iw.hex4.exec(e)) ? {
					r: jw(n[1] + n[1]),
					g: jw(n[2] + n[2]),
					b: jw(n[3] + n[3]),
					a: Aw(n[4] + n[4]),
					format: t ? "name" : "hex8"
				} : (n = Iw.hex3.exec(e)) ? {
					r: jw(n[1] + n[1]),
					g: jw(n[2] + n[2]),
					b: jw(n[3] + n[3]),
					format: t ? "name" : "hex"
				} : !1;
			}(e)), typeof e == "object" && (Lw(e.r) && Lw(e.g) && Lw(e.b) ? (t = (
			// node_modules/@ctrl/tinycolor/dist/module/conversion.js
			function(e, t, n) {
				return {
					r: xw(e, 255) * 255,
					g: xw(t, 255) * 255,
					b: xw(n, 255) * 255
				};
			})(e.r, e.g, e.b), o = !0, s = String(e.r).substr(-1) === "%" ? "prgb" : "rgb") : Lw(e.h) && Lw(e.s) && Lw(e.v) ? (r = ww(e.s), i = ww(e.v), t = function(e, t, n) {
				e = xw(e, 360) * 6, t = xw(t, 100), n = xw(n, 100);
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
			}(e.h, r, i), o = !0, s = "hsv") : Lw(e.h) && Lw(e.s) && Lw(e.l) && (r = ww(e.s), a = ww(e.l), t = function(e, t, n) {
				var r, i, a;
				if (e = xw(e, 360), t = xw(t, 100), n = xw(n, 100), t === 0) r = a = i = n;
				else {
					var o = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - o;
					r = Dw(s, o, e + 1 / 3), i = Dw(s, o, e), a = Dw(s, o, e - 1 / 3);
				}
				return {
					r: r * 255,
					g: i * 255,
					b: a * 255
				};
			}(e.h, r, a), o = !0, s = "hsl"), Object.prototype.hasOwnProperty.call(e, "a") && (n = e.a)), n = Cw(n), {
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
		return this.a = Cw(e), this.roundA = Math.round(100 * this.a) / 100, this;
	}, e.prototype.isMonochrome = function() {
		return this.toHsl().s === 0;
	}, e.prototype.toHsv = function() {
		var e = Ow(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			v: e.v,
			a: this.a
		};
	}, e.prototype.toHsvString = function() {
		var e = Ow(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.v * 100);
		return this.a === 1 ? `hsv(${t}, ${n}%, ${r}%)` : `hsva(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHsl = function() {
		var e = Ew(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			l: e.l,
			a: this.a
		};
	}, e.prototype.toHslString = function() {
		var e = Ew(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.l * 100);
		return this.a === 1 ? `hsl(${t}, ${n}%, ${r}%)` : `hsla(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHex = function(e) {
		return e === void 0 && (e = !1), kw(this.r, this.g, this.b, e);
	}, e.prototype.toHexString = function(e) {
		return e === void 0 && (e = !1), "#" + this.toHex(e);
	}, e.prototype.toHex8 = function(e) {
		return e === void 0 && (e = !1), function(e, t, n, r, i) {
			var a = [
				Tw(Math.round(e).toString(16)),
				Tw(Math.round(t).toString(16)),
				Tw(Math.round(n).toString(16)),
				Tw(function(e) {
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
			return `${Math.round(xw(e, 255) * 100)}%`;
		};
		return {
			r: e(this.r),
			g: e(this.g),
			b: e(this.b),
			a: this.a
		};
	}, e.prototype.toPercentageRgbString = function() {
		var e = function(e) {
			return Math.round(xw(e, 255) * 100);
		};
		return this.a === 1 ? `rgb(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%)` : `rgba(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%, ${this.roundA})`;
	}, e.prototype.toName = function() {
		if (this.a === 0) return "transparent";
		if (this.a < 1) return !1;
		for (var e = "#" + kw(this.r, this.g, this.b, !1), t = 0, n = Object.entries(Mw); t < n.length; t++) {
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
		return n.l += t / 100, n.l = Sw(n.l), new e(n);
	}, e.prototype.brighten = function(t) {
		t === void 0 && (t = 10);
		var n = this.toRgb();
		return n.r = Math.max(0, Math.min(255, n.r - Math.round(255 * -(t / 100)))), n.g = Math.max(0, Math.min(255, n.g - Math.round(255 * -(t / 100)))), n.b = Math.max(0, Math.min(255, n.b - Math.round(255 * -(t / 100)))), new e(n);
	}, e.prototype.darken = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.l -= t / 100, n.l = Sw(n.l), new e(n);
	}, e.prototype.tint = function(e) {
		return e === void 0 && (e = 10), this.mix("white", e);
	}, e.prototype.shade = function(e) {
		return e === void 0 && (e = 10), this.mix("black", e);
	}, e.prototype.desaturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s -= t / 100, n.s = Sw(n.s), new e(n);
	}, e.prototype.saturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s += t / 100, n.s = Sw(n.s), new e(n);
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
function zw(...e) {
	return new Rw(...e);
}
function eT(e, t) {
	let n = e && e.a, r;
	(r = e && e.hsl ? zw(e.hsl) : e && e.hex && e.hex.length > 0 ? zw(e.hex) : e && e.hsv ? zw(e.hsv) : e && e.rgba ? zw(e.rgba) : e && e.rgb ? zw(e.rgb) : zw(e)) && (r._a === void 0 || r._a === null) && r.setAlpha(n || r.getAlpha());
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
var tT = {
	model: {
		prop: "modelValue",
		event: "update:modelValue"
	},
	props: ["modelValue"],
	data() {
		return { val: eT(this.modelValue) };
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
		this.val = eT(e);
	} },
	methods: {
		colorChange(e, t) {
			this.oldHue = this.colors.hsl.h, this.colors = eT(e, t || this.oldHue);
		},
		isValidHex(e) {
			return zw(e).isValid;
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
			return zw(e).getAlpha() === 0;
		}
	}
}, 
// node_modules/@ckpack/vue-color/libs/components/editable-input/index.js
nT = {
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
}, rT = { class: "vc-editable-input" }, iT = ["aria-labelledby"], aT = ["id", "for"], oT = { class: "vc-input__desc" };
pw(".vc-editable-input{position:relative}.vc-input__input{border:0;outline:none;padding:0}.vc-input__label{text-transform:capitalize}"), nT.render = function(e, t, n, r, a, o) {
	return k(), U("div", rT, [
		i(L("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.val = e,
			"aria-labelledby": o.labelId,
			class: "vc-input__input",
			onKeydown: t[1] ||= (...e) => o.handleKeyDown && o.handleKeyDown(...e),
			onInput: t[2] ||= (...e) => o.update && o.update(...e)
		}, null, 40, iT), [[H, o.val]]),
		L("span", {
			id: o.labelId,
			for: n.label,
			class: "vc-input__label"
		}, K(o.labelSpanText), 9, aT),
		L("span", oT, K(n.desc), 1)
	]);
}, nT.__file = "src/components/editable-input/editable-input.vue", nT.install = mw;
// node_modules/@ckpack/vue-color/libs/utils/utils.js
function sT(e, t, n) {
	return t < n ? e < t ? t : e > n ? n : e : e < n ? n : e > t ? t : e;
}
// node_modules/@ckpack/vue-color/libs/components/saturation/index.js
var cT = {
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
			let r = n.clientWidth, i = n.clientHeight, a = n.getBoundingClientRect().left + window.pageXOffset, o = n.getBoundingClientRect().top + window.pageYOffset, s = e.pageX || (e.touches ? e.touches[0].pageX : 0), c = e.pageY || (e.touches ? e.touches[0].pageY : 0), l = sT(s - a, 0, r), u = sT(c - o, 0, i), d = l / r, f = sT(-(u / i) + 1, 0, 1);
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
}, lT = /*#__PURE__*/ L("div", { class: "vc-saturation--white" }, null, -1), uT = /*#__PURE__*/ L("div", { class: "vc-saturation--black" }, null, -1), dT = [/*#__PURE__*/ L("div", { class: "vc-saturation-circle" }, null, -1)];
pw(".vc-saturation,.vc-saturation--black,.vc-saturation--white{bottom:0;cursor:pointer;left:0;position:absolute;right:0;top:0}.vc-saturation--white{background:linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.vc-saturation--black{background:linear-gradient(0deg,#000,transparent)}.vc-saturation-pointer{cursor:pointer;position:absolute}.vc-saturation-circle{border-radius:50%;box-shadow:0 0 0 1.5px #fff,inset 0 0 1px 1px rgba(0,0,0,.3),0 0 1px 2px rgba(0,0,0,.4);cursor:head;height:4px;transform:translate(-2px,-2px);width:4px}"), cT.render = function(e, t, n, r, i, a) {
	return k(), U("div", {
		ref: "container",
		class: "vc-saturation",
		style: Rt({ background: a.bgColor }),
		onMousedown: t[0] ||= (...e) => a.handleMouseDown && a.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => a.handleChange && a.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => a.handleChange && a.handleChange(...e)
	}, [
		lT,
		uT,
		L("div", {
			class: "vc-saturation-pointer",
			style: Rt({
				top: a.pointerTop,
				left: a.pointerLeft
			})
		}, dT, 4)
	], 36);
}, cT.__file = "src/components/saturation/saturation.vue", cT.install = mw;
// node_modules/@ckpack/vue-color/libs/components/hue/index.js
var fT = {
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
}, pT = ["aria-valuenow"], mT = [/*#__PURE__*/ L("div", { class: "vc-hue-picker" }, null, -1)];
pw(".vc-hue{border-radius:2px;bottom:0;left:0;position:absolute;right:0;top:0}.vc-hue--horizontal{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue--vertical{background:linear-gradient(0deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue-container{cursor:pointer;height:100%;margin:0 2px;position:relative}.vc-hue-pointer{position:absolute;z-index:2}.vc-hue-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), fT.render = function(e, t, n, r, i, a) {
	return k(), U("div", { class: R(["vc-hue", [a.directionClass]]) }, [L("div", {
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
		style: Rt({
			top: a.pointerTop,
			left: a.pointerLeft
		}),
		role: "presentation"
	}, mT, 4)], 40, pT)], 2);
}, fT.__file = "src/components/hue/hue.vue", fT.install = mw;
// node_modules/@ckpack/vue-color/libs/components/chrome/index.js
var hT = {
	name: "Chrome",
	components: {
		Saturation: cT,
		Hue: fT,
		Alpha: _w,
		EdIn: nT,
		Checkboard: gw
	},
	mixins: [tT],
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
}, gT = { class: "vc-chrome-saturation-wrap" }, _T = { class: "vc-chrome-body" }, vT = { class: "vc-chrome-controls" }, yT = { class: "vc-chrome-color-wrap" }, bT = ["aria-label"], xT = { class: "vc-chrome-sliders" }, ST = { class: "vc-chrome-hue-wrap" }, CT = {
	key: 0,
	class: "vc-chrome-alpha-wrap"
}, wT = {
	key: 0,
	class: "vc-chrome-fields-wrap"
}, TT = { class: "vc-chrome-fields" }, ET = { class: "vc-chrome-field" }, DT = { class: "vc-chrome-fields" }, OT = { class: "vc-chrome-field" }, kT = { class: "vc-chrome-field" }, AT = { class: "vc-chrome-field" }, jT = {
	key: 0,
	class: "vc-chrome-field"
}, MT = { class: "vc-chrome-fields" }, NT = { class: "vc-chrome-field" }, PT = { class: "vc-chrome-field" }, FT = { class: "vc-chrome-field" }, IT = {
	key: 0,
	class: "vc-chrome-field"
}, LT = { class: "vc-chrome-toggle-icon" }, RT = [/*#__PURE__*/ L("path", {
	fill: "#333",
	d: "M12,18.17L8.83,15L7.42,16.41L12,21L16.59,16.41L15.17,15M12,5.83L15.17,9L16.58,7.59L12,3L7.41,7.59L8.83,9L12,5.83Z"
}, null, -1)], zT = { class: "vc-chrome-toggle-icon-highlight" };
// node_modules/@nextcloud/vue/dist/chunks/colors.mjs
pw(".vc-chrome{background:#fff;background-color:#fff;border-radius:2px;box-shadow:0 0 2px rgba(0,0,0,.3),0 4px 8px rgba(0,0,0,.3);box-sizing:initial;font-family:Menlo;width:225px}.vc-chrome-controls{display:flex}.vc-chrome-color-wrap{position:relative;width:36px}.vc-chrome-active-color{border-radius:15px;height:30px;overflow:hidden;position:relative;width:30px;z-index:1}.vc-chrome-color-wrap .vc-checkerboard{background-size:auto;border-radius:15px;height:30px;width:30px}.vc-chrome-sliders{flex:1}.vc-chrome-fields-wrap{display:flex;padding-top:16px}.vc-chrome-fields{display:flex;flex:1;margin-left:-6px}.vc-chrome-field{padding-left:6px;width:100%}.vc-chrome-toggle-btn{position:relative;text-align:right;width:32px}.vc-chrome-toggle-icon{cursor:pointer;margin-right:-4px;margin-top:12px;position:relative;z-index:2}.vc-chrome-toggle-icon-highlight{background:#eee;border-radius:4px;height:28px;left:12px;position:absolute;top:10px;width:24px}.vc-chrome-hue-wrap{margin-bottom:8px}.vc-chrome-alpha-wrap,.vc-chrome-hue-wrap{height:10px;position:relative}.vc-chrome-alpha-wrap .vc-alpha-gradient,.vc-chrome-hue-wrap .vc-hue{border-radius:2px}.vc-chrome-alpha-wrap .vc-alpha-picker,.vc-chrome-hue-wrap .vc-hue-picker{background-color:#f8f8f8;border-radius:6px;box-shadow:0 1px 4px 0 rgba(0,0,0,.37);height:12px;transform:translate(-6px,-2px);width:12px}.vc-chrome-body{background-color:#fff;padding:16px 16px 12px}.vc-chrome-saturation-wrap{border-radius:2px 2px 0 0;overflow:hidden;padding-bottom:55%;position:relative;width:100%}.vc-chrome-saturation-wrap .vc-saturation-circle{height:12px;width:12px}.vc-chrome-fields .vc-input__input{border:none;border-radius:2px;box-shadow:inset 0 0 0 1px #dadada;color:#333;font-size:11px;height:21px;text-align:center;width:100%}.vc-chrome-fields .vc-input__label{color:#969696;display:block;font-size:11px;line-height:11px;margin-top:12px;text-align:center;text-transform:uppercase}.vc-chrome__disable-alpha .vc-chrome-active-color{height:18px;width:18px}.vc-chrome__disable-alpha .vc-chrome-color-wrap{width:30px}.vc-chrome__disable-alpha .vc-chrome-hue-wrap{margin-bottom:4px;margin-top:4px}"), hT.render = function(e, t, n, r, a, o) {
	let s = p("Saturation"), c = p("Checkboard"), l = p("Hue"), u = p("Alpha"), d = p("EdIn");
	return k(), U("div", {
		role: "application",
		"aria-label": "Chrome color picker",
		class: R(["vc-chrome", [n.disableAlpha ? "vc-chrome__disable-alpha" : ""]])
	}, [L("div", gT, [V(s, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), L("div", _T, [L("div", vT, [L("div", yT, [L("div", {
		"aria-label": `current color is ${e.colors.hex}`,
		class: "vc-chrome-active-color",
		style: Rt({ background: o.activeColor })
	}, null, 12, bT), n.disableAlpha ? B("v-if", !0) : (k(), q(c, { key: 0 }))]), L("div", xT, [L("div", ST, [V(l, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), n.disableAlpha ? B("v-if", !0) : (k(), U("div", CT, [V(u, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]))])]), n.disableFields ? B("v-if", !0) : (k(), U("div", wT, [
		i(L("div", TT, [B(" hex "), L("div", ET, [o.hasAlpha ? B("v-if", !0) : (k(), q(d, {
			key: 0,
			label: "hex",
			value: e.colors.hex,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])), o.hasAlpha ? (k(), q(d, {
			key: 1,
			label: "hex",
			value: e.colors.hex8,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])) : B("v-if", !0)])], 512), [[C, a.fieldsIndex === "hex"]]),
		i(L("div", DT, [
			B(" rgba "),
			L("div", OT, [V(d, {
				label: "r",
				value: e.colors.rgba.r,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			L("div", kT, [V(d, {
				label: "g",
				value: e.colors.rgba.g,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			L("div", AT, [V(d, {
				label: "b",
				value: e.colors.rgba.b,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n.disableAlpha ? B("v-if", !0) : (k(), U("div", jT, [V(d, {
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
		i(L("div", MT, [
			B(" hsla "),
			L("div", NT, [V(d, {
				label: "h",
				value: o.hsl.h,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			L("div", PT, [V(d, {
				label: "s",
				value: o.hsl.s,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			L("div", FT, [V(d, {
				label: "l",
				value: o.hsl.l,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n.disableAlpha ? B("v-if", !0) : (k(), U("div", IT, [V(d, {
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
		}, [L("div", LT, [(k(), U("svg", {
			style: {
				width: "24px",
				height: "24px"
			},
			viewBox: "0 0 24 24",
			onMouseover: t[0] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseenter: t[1] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseout: t[2] ||= (...e) => o.hideHighlight && o.hideHighlight(...e)
		}, RT, 32))]), i(L("div", zT, null, 512), [[C, a.highlight]])]),
		B(" btn ")
	]))])], 2);
}, hT.__file = "src/components/chrome/chrome.vue", hT.install = mw, Re(wt);
var eE = class {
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
}, tE = new eE(182, 70, 157, O("Purple")), nE = new eE(221, 203, 85, O("Gold")), rE = new eE(0, 130, 201, O("Nextcloud blue")), iE = new eE(0, 0, 0, O("Black")), aE = new eE(255, 255, 255, O("White")), oE = [
	tE,
	new eE(191, 103, 139, O("Rosy brown")),
	new eE(201, 136, 121, O("Feldspar")),
	new eE(211, 169, 103, O("Whiskey")),
	nE,
	new eE(165, 184, 114, O("Olivine")),
	new eE(110, 166, 143, O("Acapulco")),
	new eE(55, 148, 172, O("Boston Blue")),
	rE,
	new eE(45, 115, 190, O("Mariner")),
	new eE(91, 100, 179, O("Blue Violet")),
	new eE(136, 85, 168, O("Deluge"))
];
// node_modules/@nextcloud/vue/dist/chunks/NcColorPicker.mjs
Re(e);
var sE = ["aria-label"], cE = {
	key: 0,
	class: "color-picker__simple"
}, lE = [
	"aria-label",
	"name",
	"checked",
	"onClick"
], uE = ["title"], dE = [
	"aria-label",
	"name",
	"checked"
], fE = {
	key: 0,
	class: "color-picker__navigation"
}, pE = /* @__PURE__ */ I(/* @__PURE__ */ G({
	__name: "NcColorPicker",
	props: /* @__PURE__ */ tn({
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
	emits: /* @__PURE__ */ tn(["submit", "closed"], ["update:modelValue", "update:open"]),
	setup(e, { emit: t }) {
		let n = le(e, "modelValue"), r = le(e, "open"), i = e, a = t, o = /^#([a-f0-9]{3}|[a-f0-9]{6})$/i, s = h(), c = M(!1), u = x(() => {
			let e = i.palette;
			for (let t of e) if (typeof t == "string" && !t.match(o) || typeof t == "object" && !t.color?.match(o)) {
				Dt.error("[NcColorPicker] Invalid palette passed", { color: t }), e = [];
				break;
			}
			return e.length === 0 && (e = i.clearable ? [
				...oE,
				iE,
				aE
			] : [...oE]), e.map((e) => ({
				color: typeof e == "object" ? e.color : e,
				name: typeof e == "object" && e.name ? e.name : O("A color with a HEX value {hex}", { hex: typeof e == "string" ? e : e.color })
			}));
		});
		function d(e) {
			e = typeof e == "string" ? e : e.color, i.clearable && n.value === e ? n.value = void 0 : n.value = e;
		}
		function f(e) {
			n.value = e.hex;
		}
		return (t, i) => (k(), q(W(l), {
			shown: r.value,
			"onUpdate:shown": i[3] ||= (e) => r.value = e,
			container: e.container,
			popupRole: "dialog",
			onApplyHide: i[4] ||= (e) => a("closed")
		}, {
			trigger: X((e) => [we(t.$slots, "default", rt(At(e)), void 0, !0)]),
			default: X((t) => [L("div", {
				role: "dialog",
				class: R(["color-picker", {
					"color-picker--advanced-fields": c.value && e.advancedFields,
					"color-picker--clearable": e.clearable
				}]),
				"aria-modal": "true",
				"aria-label": W(O)("Color picker")
			}, [V(te, {
				name: "slide",
				mode: "out-in"
			}, {
				default: X(() => [c.value ? (k(), q(W(hT), {
					key: 1,
					class: "color-picker__advanced",
					disableAlpha: "",
					disableFields: !e.advancedFields,
					modelValue: n.value ?? "#000000",
					"onUpdate:modelValue": f
				}, null, 8, ["disableFields", "modelValue"])) : (k(), U("div", cE, [(k(!0), U(N, null, Y(u.value, ({ color: e, name: t }, r) => (k(), U("label", {
					key: r,
					class: R(["color-picker__simple-color-circle", { "color-picker__simple-color-circle--active": e === n.value }]),
					style: Rt({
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
							}(e) > .5 ? iE.color : aE.color;
						}(e)
					})
				}, [e === n.value ? (k(), q(W(jt), {
					key: 0,
					path: W(Ee)
				}, null, 8, ["path"])) : B("", !0), L("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": t,
					name: `color-picker-${W(s)}`,
					checked: e === n.value,
					onClick: (t) => d(e)
				}, null, 8, lE)], 6))), 128)), e.clearable ? (k(), U("label", {
					key: 0,
					class: "color-picker__clear",
					title: W(O)("No color")
				}, [V(W(jt), {
					size: n.value ? 28 : 34,
					path: W(_)
				}, null, 8, ["size", "path"]), L("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": W(O)("No color"),
					name: `color-picker-${W(s)}`,
					checked: !n.value,
					onClick: i[0] ||= (e) => n.value = void 0
				}, null, 8, dE)], 8, uE)) : B("", !0)]))]),
				_: 1
			}), e.paletteOnly ? B("", !0) : (k(), U("div", fE, [c.value ? (k(), q(W(J), {
				key: 0,
				"aria-label": W(O)("Back"),
				title: W(O)("Back"),
				variant: "tertiary",
				onClick: i[1] ||= (e) => c.value = !1
			}, {
				icon: X(() => [V(W(jt), {
					directional: "",
					path: W(ke)
				}, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])) : (k(), q(W(J), {
				key: 1,
				"aria-label": W(O)("More options"),
				title: W(O)("More options"),
				variant: "tertiary",
				onClick: i[2] ||= (e) => c.value = !0
			}, {
				icon: X(() => [V(W(jt), { path: W(rn) }, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])), V(W(J), {
				variant: "primary",
				onClick: (e) => function(e) {
					a("submit", n.value), e(), c.value = !1;
				}(t.hide)
			}, {
				default: X(() => [F(K(W(O)("Choose")), 1)]),
				_: 1
			}, 8, ["onClick"])]))], 10, sE)]),
			_: 3
		}, 8, ["shown", "container"]));
	}
}), [["__scopeId", "data-v-fab7cffe"]]);
// src/utils/infoFields.ts
function mE(e, t, n) {
	let r = e.filter((e) => e !== t);
	return n ? r : [...r, t];
}
// node_modules/vue-material-design-icons/OfficeBuilding.vue
var hE = {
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
}, gE = ["aria-hidden", "aria-label"], _E = [
	"fill",
	"width",
	"height"
], vE = { key: 0 }, yE = /*#__PURE__*/ Z(hE, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon office-building-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", vE, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M5,3V21H11V17.5H13V21H19V3H5M7,5H9V7H7V5M11,5H13V7H11V5M15,5H17V7H15V5M7,9H9V11H7V9M11,9H13V11H11V9M15,9H17V11H15V9M7,13H9V15H7V13M11,13H13V15H11V13M15,13H17V15H15V13M7,17H9V19H7V17M15,17H17V19H15V17Z" }, null, -1)], 8, _E))], 16, gE);
}]]), 
// node_modules/vue-material-design-icons/Bank.vue
bE = {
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
}, xE = ["aria-hidden", "aria-label"], SE = [
	"fill",
	"width",
	"height"
], CE = { key: 0 }, wE = /*#__PURE__*/ Z(bE, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon bank-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", CE, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M11.5,1L2,6V8H21V6M16,10V17H19V10M2,22H21V19H2M10,10V17H13V10M4,10V17H7V10H4Z" }, null, -1)], 8, SE))], 16, xE);
}]]), 
// node_modules/vue-material-design-icons/Palette.vue
TE = {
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
}, EE = ["aria-hidden", "aria-label"], DE = [
	"fill",
	"width",
	"height"
], OE = { key: 0 }, kE = /*#__PURE__*/ Z(TE, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon palette-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", OE, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z" }, null, -1)], 8, DE))], 16, EE);
}]]), 
// node_modules/vue-material-design-icons/FileSign.vue
AE = {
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
}, jE = ["aria-hidden", "aria-label"], ME = [
	"fill",
	"width",
	"height"
], NE = { key: 0 }, PE = /*#__PURE__*/ Z(AE, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-sign-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", NE, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M19.7 12.9L14 18.6H11.7V16.3L17.4 10.6L19.7 12.9M23.1 12.1C23.1 12.4 22.8 12.7 22.5 13L20 15.5L19.1 14.6L21.7 12L21.1 11.4L20.4 12.1L18.1 9.8L20.3 7.7C20.5 7.5 20.9 7.5 21.2 7.7L22.6 9.1C22.8 9.3 22.8 9.7 22.6 10C22.4 10.2 22.2 10.4 22.2 10.6C22.2 10.8 22.4 11 22.6 11.2C22.9 11.5 23.2 11.8 23.1 12.1M3 20V4H10V9H15V10.5L17 8.5V8L11 2H3C1.9 2 1 2.9 1 4V20C1 21.1 1.9 22 3 22H15C16.1 22 17 21.1 17 20H3M11 17.1C10.8 17.1 10.6 17.2 10.5 17.2L10 15H8.5L6.4 16.7L7 14H5.5L4.5 19H6L8.9 16.4L9.5 18.7H10.5L11 18.6V17.1Z" }, null, -1)], 8, ME))], 16, jE);
}]]), 
// node_modules/vue-material-design-icons/TextBoxOutline.vue
FE = {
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
}, IE = ["aria-hidden", "aria-label"], LE = [
	"fill",
	"width",
	"height"
], RE = { key: 0 }, zE = /*#__PURE__*/ Z(FE, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon text-box-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", RE, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z" }, null, -1)], 8, LE))], 16, IE);
}]]), 
// node_modules/vue-material-design-icons/Percent.vue
eD = {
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
}, tD = ["aria-hidden", "aria-label"], nD = [
	"fill",
	"width",
	"height"
], rD = { key: 0 }, iD = /*#__PURE__*/ Z(eD, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon percent-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", rD, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M18.5,3.5L3.5,18.5L5.5,20.5L20.5,5.5M7,4A3,3 0 0,0 4,7A3,3 0 0,0 7,10A3,3 0 0,0 10,7A3,3 0 0,0 7,4M17,14A3,3 0 0,0 14,17A3,3 0 0,0 17,20A3,3 0 0,0 20,17A3,3 0 0,0 17,14Z" }, null, -1)], 8, nD))], 16, tD);
}]]), 
// node_modules/vue-material-design-icons/CreditCardOutline.vue
aD = {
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
}, oD = ["aria-hidden", "aria-label"], sD = [
	"fill",
	"width",
	"height"
], cD = { key: 0 }, lD = /*#__PURE__*/ Z(aD, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon credit-card-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", cD, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M20,8H4V6H20M20,18H4V12H20M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, sD))], 16, oD);
}]]), 
// node_modules/vue-material-design-icons/EmailOutline.vue
uD = {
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
}, dD = ["aria-hidden", "aria-label"], fD = [
	"fill",
	"width",
	"height"
], pD = { key: 0 }, mD = /*#__PURE__*/ Z(uD, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon email-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", pD, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M22 6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6M20 6L12 11L4 6H20M20 18H4V8L12 13L20 8V18Z" }, null, -1)], 8, fD))], 16, dD);
}]]), 
// node_modules/vue-material-design-icons/ServerNetwork.vue
hD = {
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
}, gD = ["aria-hidden", "aria-label"], _D = [
	"fill",
	"width",
	"height"
], vD = { key: 0 }, yD = /*#__PURE__*/ Z(hD, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon server-network-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", vD, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z" }, null, -1)], 8, _D))], 16, gD);
}]]), 
// node_modules/vue-material-design-icons/EmailSyncOutline.vue
bD = {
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
}, xD = ["aria-hidden", "aria-label"], SD = [
	"fill",
	"width",
	"height"
], CD = { key: 0 }, wD = /*#__PURE__*/ Z(bD, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon email-sync-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", CD, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M3 4C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H13.5A6.5 6.5 0 0 1 13 18H3V8L11 13L19 8V11A6.5 6.5 0 0 1 19.5 11A6.5 6.5 0 0 1 21 11.18V6C21 4.9 20.1 4 19 4H3M3 6H19L11 11L3 6M19 12L16.75 14.25L19 16.5V15C20.38 15 21.5 16.12 21.5 17.5C21.5 17.9 21.41 18.28 21.24 18.62L22.33 19.71C22.75 19.08 23 18.32 23 17.5C23 15.29 21.21 13.5 19 13.5V12M15.67 15.29C15.25 15.92 15 16.68 15 17.5C15 19.71 16.79 21.5 19 21.5V23L21.25 20.75L19 18.5V20C17.62 20 16.5 18.88 16.5 17.5C16.5 17.1 16.59 16.72 16.76 16.38L15.67 15.29Z" }, null, -1)], 8, SD))], 16, xD);
}]]), 
// node_modules/vue-material-design-icons/FolderOutline.vue
TD = {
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
}, ED = ["aria-hidden", "aria-label"], DD = [
	"fill",
	"width",
	"height"
], OD = { key: 0 }, kD = /*#__PURE__*/ Z(TD, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon folder-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", OD, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M20,18H4V8H20M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z" }, null, -1)], 8, DD))], 16, ED);
}]]), 
// node_modules/vue-material-design-icons/ShieldAccountOutline.vue
AD = {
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
}, jD = ["aria-hidden", "aria-label"], MD = [
	"fill",
	"width",
	"height"
], ND = { key: 0 }, PD = /*#__PURE__*/ Z(AD, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon shield-account-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", ND, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,3.18L19,6.3V11.22C19,12.92 18.5,14.65 17.65,16.17C16,14.94 13.26,14.5 12,14.5C10.74,14.5 8,14.94 6.35,16.17C5.5,14.65 5,12.92 5,11.22V6.3L12,3.18M12,6A3.5,3.5 0 0,0 8.5,9.5A3.5,3.5 0 0,0 12,13A3.5,3.5 0 0,0 15.5,9.5A3.5,3.5 0 0,0 12,6M12,8A1.5,1.5 0 0,1 13.5,9.5A1.5,1.5 0 0,1 12,11A1.5,1.5 0 0,1 10.5,9.5A1.5,1.5 0 0,1 12,8M12,16.5C13.57,16.5 15.64,17.11 16.53,17.84C15.29,19.38 13.7,20.55 12,21C10.3,20.55 8.71,19.38 7.47,17.84C8.37,17.11 10.43,16.5 12,16.5Z" }, null, -1)], 8, MD))], 16, jD);
}]]), 
// node_modules/vue-material-design-icons/KeyOutline.vue
FD = {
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
}, ID = ["aria-hidden", "aria-label"], LD = [
	"fill",
	"width",
	"height"
], RD = { key: 0 }, zD = /*#__PURE__*/ Z(FD, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon key-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", RD, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M21 18H15V15H13.3C12.2 17.4 9.7 19 7 19C3.1 19 0 15.9 0 12S3.1 5 7 5C9.7 5 12.2 6.6 13.3 9H24V15H21V18M17 16H19V13H22V11H11.9L11.7 10.3C11 8.3 9.1 7 7 7C4.2 7 2 9.2 2 12S4.2 17 7 17C9.1 17 11 15.7 11.7 13.7L11.9 13H17V16M7 15C5.3 15 4 13.7 4 12S5.3 9 7 9 10 10.3 10 12 8.7 15 7 15M7 11C6.4 11 6 11.4 6 12S6.4 13 7 13 8 12.6 8 12 7.6 11 7 11Z" }, null, -1)], 8, LD))], 16, ID);
}]]), 
// node_modules/vue-material-design-icons/Robot.vue
eO = {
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
}, tO = ["aria-hidden", "aria-label"], nO = [
	"fill",
	"width",
	"height"
], rO = { key: 0 }, iO = /*#__PURE__*/ Z(eO, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon robot-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", rO, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2M7.5,13A2.5,2.5 0 0,0 5,15.5A2.5,2.5 0 0,0 7.5,18A2.5,2.5 0 0,0 10,15.5A2.5,2.5 0 0,0 7.5,13M16.5,13A2.5,2.5 0 0,0 14,15.5A2.5,2.5 0 0,0 16.5,18A2.5,2.5 0 0,0 19,15.5A2.5,2.5 0 0,0 16.5,13Z" }, null, -1)], 8, nO))], 16, tO);
}]]), 
// node_modules/vue-material-design-icons/Domain.vue
aO = {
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
}, oO = ["aria-hidden", "aria-label"], sO = [
	"fill",
	"width",
	"height"
], cO = { key: 0 }, lO = /*#__PURE__*/ Z(aO, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon domain-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", cO, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M18,15H16V17H18M18,11H16V13H18M20,19H12V17H14V15H12V13H14V11H12V9H20M10,7H8V5H10M10,11H8V9H10M10,15H8V13H10M10,19H8V17H10M6,7H4V5H6M6,11H4V9H6M6,15H4V13H6M6,19H4V17H6M12,7V3H2V21H22V7H12Z" }, null, -1)], 8, sO))], 16, oO);
}]]), 
// src/components/CompaniesSection.vue?vue&type=script&setup=true&lang.ts
uO = { class: "rw-muted" }, dO = { class: "rw-companies" }, fO = { class: "rw-companies__actions" }, pO = { class: "rw-field rw-companies__name" }, mO = ["onKeydown"], 
// src/components/CompaniesSection.vue
hO = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "CompaniesSection",
	emits: ["edit"],
	setup(e, { emit: t }) {
		let n = t, r = Cf(), a = M(!1), o = M(""), s = M(""), c = M(""), l = M(!1), u = M(null), d = (e) => e.message ?? S("rechnungswerk", "Speichern fehlgeschlagen");
		function f(e) {
			n("edit", e.id);
		}
		function p() {
			o.value = "", s.value = "", a.value = !0;
		}
		async function m() {
			if (!l.value) {
				l.value = !0, s.value = "";
				try {
					let e = await ml(o.value);
					await cl(), a.value = !1, f(e);
				} catch (e) {
					s.value = d(e);
				} finally {
					l.value = !1;
				}
			}
		}
		async function h(e, t) {
			if (!l.value) {
				l.value = !0, c.value = "", u.value = null;
				try {
					await hl(e.id, t), await cl();
				} catch (e) {
					c.value = d(e);
				} finally {
					l.value = !1;
				}
			}
		}
		return (e, t) => (k(), U("div", null, [
			L("p", uO, K(W(S)("rechnungswerk", "Jede Firma hat eigene Daten, Rechnungsnummern, DATEV-Adresse und ein eigenes Mailkonto. Kunden, Produkte und Textbausteine gelten für alle Firmen gemeinsam.")), 1),
			c.value ? (k(), q(W(Q), {
				key: 0,
				type: "error",
				text: c.value
			}, null, 8, ["text"])) : B("", !0),
			L("ul", dO, [(k(!0), U(N, null, Y(W(tl), (e) => (k(), U("li", {
				key: e.id,
				class: "rw-companies__row"
			}, [V(v2, {
				company: e,
				detail: e.archived ? W(S)("rechnungswerk", "Archiviert") : e.first ? W(S)("rechnungswerk", "Erste Firma") : void 0
			}, null, 8, ["company", "detail"]), L("div", fO, [V(W(J), {
				"aria-label": W(S)("rechnungswerk", "{name} bearbeiten", { name: e.name }, void 0, { escape: !1 }),
				onClick: (t) => f(e)
			}, {
				default: X(() => [F(K(W(S)("rechnungswerk", "Bearbeiten")), 1)]),
				_: 1
			}, 8, ["aria-label", "onClick"]), e.first ? B("", !0) : (k(), q(W(J), {
				key: 0,
				variant: "tertiary",
				disabled: l.value,
				"aria-label": e.archived ? W(S)("rechnungswerk", "{name} wieder öffnen", { name: e.name }, void 0, { escape: !1 }) : W(S)("rechnungswerk", "{name} archivieren", { name: e.name }, void 0, { escape: !1 }),
				onClick: (t) => e.archived ? h(e, !1) : u.value = e
			}, {
				default: X(() => [F(K(e.archived ? W(S)("rechnungswerk", "Wieder öffnen") : W(S)("rechnungswerk", "Archivieren")), 1)]),
				_: 2
			}, 1032, [
				"disabled",
				"aria-label",
				"onClick"
			]))])]))), 128))]),
			W(r) ? (k(), q(W(J), {
				key: 1,
				variant: "primary",
				onClick: p
			}, {
				icon: X(() => [V(yp, { size: 20 })]),
				default: X(() => [F(" " + K(W(S)("rechnungswerk", "Firma hinzufügen")), 1)]),
				_: 1
			})) : (k(), q(W(Q), {
				key: 2,
				type: "info",
				text: W(S)("rechnungswerk", "Weitere Firmen gehören zu WerkPlus. Die erste Firma bleibt kostenlos.")
			}, {
				actions: X(() => [V(Sd)]),
				_: 1
			}, 8, ["text"])),
			V(Tl, {
				open: a.value,
				name: W(S)("rechnungswerk", "Firma hinzufügen"),
				message: W(S)("rechnungswerk", "Bankverbindung, DATEV-Adresse und Mailkonto werden nicht von einer anderen Firma übernommen. Du trägst sie danach ein."),
				confirmLabel: W(S)("rechnungswerk", "Anlegen"),
				onClose: t[1] ||= (e) => a.value = !1,
				onConfirm: m
			}, {
				default: X(() => [L("label", pO, [L("span", null, K(W(S)("rechnungswerk", "Firmenname")), 1), i(L("input", {
					"onUpdate:modelValue": t[0] ||= (e) => o.value = e,
					class: "rw-input",
					type: "text",
					maxlength: "255",
					"data-test": "company-name",
					onKeydown: Le(j(m, ["prevent"]), ["enter"])
				}, null, 40, mO), [[H, o.value]])]), s.value ? (k(), q(W(Q), {
					key: 0,
					type: "error",
					text: s.value
				}, null, 8, ["text"])) : B("", !0)]),
				_: 1
			}, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			V(Tl, {
				open: u.value !== null,
				name: W(S)("rechnungswerk", "Firma archivieren"),
				message: W(S)("rechnungswerk", "Alle Belege bleiben lesbar. Neue Belege lassen sich für diese Firma nicht mehr anlegen. Du kannst sie jederzeit wieder öffnen."),
				confirmLabel: W(S)("rechnungswerk", "Archivieren"),
				onClose: t[2] ||= (e) => u.value = null,
				onConfirm: t[3] ||= (e) => u.value && h(u.value, !0)
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-889c22d0"]]), 
// src/api/apiKeys.ts
gO = () => Nc("/api-keys"), _O = (e, t, n = null) => Pc("/api-keys", { data: {
	name: e,
	scopes: t,
	rateLimit: n
} }), vO = (e) => Lc(`/api-keys/${e}`), 
// src/components/ApiKeysSection.vue?vue&type=script&setup=true&lang.ts
yO = { class: "rw-api-keys" }, bO = { class: "rw-hint" }, xO = { class: "rw-api-keys__plaintext" }, SO = {
	key: 2,
	class: "rw-api-keys__wrap"
}, CO = { class: "rw-api-keys__table" }, wO = { class: "rw-api-keys__actions-head" }, TO = {
	key: 3,
	class: "rw-hint"
}, EO = { class: "rw-api-keys__modal" }, DO = { class: "field" }, OO = ["placeholder"], kO = { class: "rw-hint" }, AO = { class: "field" }, jO = ["value"], MO = { class: "field" }, NO = ["placeholder"], PO = { class: "rw-api-keys__actions" }, FO = 1e4, 
// src/components/ApiKeysSection.vue
IO = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "ApiKeysSection",
	setup(e) {
		let t = (
		// src/apiKeyScopes.ts
		function() {
			let e = a("rechnungswerk", "apiKeyScopes", []);
			return Array.isArray(e) ? e.filter((e) => typeof e == "string") : [];
		})(), n = {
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
		}, r = M([]), o = M(!1), s = M(""), c = M([]), l = M(""), u = M(!1), d = M(""), f = M(""), p = M(!1), m = M(""), h = M(!1), g = M(null), _ = M(null), v = x(() => s.value.trim() !== "" && c.value.length > 0);
		function y(e) {
			return n[e] ?? e;
		}
		async function b() {
			try {
				r.value = await gO(), d.value = "";
			} catch (e) {
				d.value = e.message ?? S("rechnungswerk", "API-Schlüssel konnten nicht geladen werden.");
			}
		}
		async function te() {
			u.value = !0, f.value = "", p.value = !1;
			try {
				let e = l.value === "" ? null : Number(l.value), t = await _O(s.value.trim(), [...c.value], e);
				m.value = t.plaintext, h.value = !1, o.value = !1, s.value = "", c.value = [], l.value = "", await b();
			} catch (e) {
				let { message: t, werkplusLimit: n } = e;
				f.value = t ?? S("rechnungswerk", "Anlegen fehlgeschlagen."), p.value = n === !0;
			} finally {
				u.value = !1;
			}
		}
		async function ne() {
			let e = g.value;
			if (g.value = null, e !== null) {
				u.value = !0;
				try {
					await vO(e), await b();
				} catch (e) {
					d.value = e.message ?? S("rechnungswerk", "Widerrufen fehlgeschlagen.");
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
		return at(b), (e, n) => (k(), U("div", yO, [
			L("p", bO, K(W(S)("rechnungswerk", "Ein API-Schlüssel erlaubt anderen Programmen Zugriff auf diese RechnungsWerk-Instanz, ohne eine Anmeldung. Der Schlüssel wird nur einmalig angezeigt.")), 1),
			d.value ? (k(), q(W(Q), {
				key: 0,
				type: "error",
				text: d.value
			}, null, 8, ["text"])) : B("", !0),
			m.value ? (k(), q(W(Q), {
				key: 1,
				type: "success"
			}, {
				default: X(() => [
					L("p", null, K(W(S)("rechnungswerk", "Das ist dein neuer API-Schlüssel:")), 1),
					L("p", null, [L("code", xO, K(m.value), 1)]),
					L("p", null, K(W(S)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er wird nie wieder angezeigt.")), 1),
					V(W(J), { onClick: re }, {
						default: X(() => [F(K(h.value ? W(S)("rechnungswerk", "Kopiert") : W(S)("rechnungswerk", "Kopieren")), 1)]),
						_: 1
					})
				]),
				_: 1
			})) : B("", !0),
			r.value.length > 0 ? (k(), U("div", SO, [L("table", CO, [L("thead", null, [L("tr", null, [
				L("th", null, K(W(S)("rechnungswerk", "Name")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Schlüssel")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Rechte")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Anfragen pro Minute")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Zuletzt verwendet")), 1),
				L("th", null, [L("span", wO, K(W(S)("rechnungswerk", "Aktionen")), 1)])
			])]), L("tbody", null, [(k(!0), U(N, null, Y(r.value, (e) => (k(), U("tr", {
				key: e.id,
				class: R({ "rw-api-keys__row--revoked": e.revokedAt !== null })
			}, [
				L("td", null, K(e.name), 1),
				L("td", null, [L("code", null, K(e.keyPrefix) + "…", 1)]),
				L("td", null, K(e.scopes.map(y).join(", ")), 1),
				L("td", null, K(e.rateLimit ?? W(S)("rechnungswerk", "Standard (60)")), 1),
				L("td", null, [e.revokedAt === null ? e.lastUsedAt ? (k(), U(N, { key: 1 }, [F(K(function(e) {
					return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString();
				}(e.lastUsedAt)), 1)], 64)) : (k(), U(N, { key: 2 }, [F(K(W(S)("rechnungswerk", "nie")), 1)], 64)) : (k(), U(N, { key: 0 }, [F(K(W(S)("rechnungswerk", "Widerrufen")), 1)], 64))]),
				L("td", null, [e.revokedAt === null ? (k(), q(W(J), {
					key: 0,
					variant: "tertiary",
					disabled: u.value,
					onClick: (t) => g.value = e.id
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])) : B("", !0)])
			], 2))), 128))])])])) : (k(), U("p", TO, K(W(S)("rechnungswerk", "Noch kein API-Schlüssel angelegt.")), 1)),
			V(W(J), {
				variant: "primary",
				disabled: u.value,
				onClick: n[0] ||= (e) => o.value = !0
			}, {
				default: X(() => [F(K(W(S)("rechnungswerk", "API-Schlüssel anlegen")), 1)]),
				_: 1
			}, 8, ["disabled"]),
			o.value ? (k(), q(W(fn), {
				key: 4,
				name: W(S)("rechnungswerk", "API-Schlüssel anlegen"),
				onClose: n[5] ||= (e) => o.value = !1
			}, {
				default: X(() => [L("div", EO, [
					L("h3", null, K(W(S)("rechnungswerk", "API-Schlüssel anlegen")), 1),
					L("label", DO, [
						L("span", null, K(W(S)("rechnungswerk", "Name")), 1),
						i(L("input", {
							ref_key: "nameInput",
							ref: _,
							"onUpdate:modelValue": n[1] ||= (e) => s.value = e,
							class: "input",
							type: "text",
							maxlength: "64",
							placeholder: W(S)("rechnungswerk", "z. B. WerkPlus")
						}, null, 8, OO), [[H, s.value]]),
						L("span", kO, K(W(S)("rechnungswerk", "Der Name ist im Protokoll für alle App-Nutzer sichtbar.")), 1)
					]),
					L("div", AO, [L("span", null, K(W(S)("rechnungswerk", "Rechte")), 1), (k(!0), U(N, null, Y(W(t), (e) => (k(), U("label", {
						key: e,
						class: "rw-api-keys__scope"
					}, [i(L("input", {
						"onUpdate:modelValue": n[2] ||= (e) => c.value = e,
						type: "checkbox",
						value: e
					}, null, 8, jO), [[ee, c.value]]), F(" " + K(y(e)), 1)]))), 128))]),
					L("label", MO, [L("span", null, K(W(S)("rechnungswerk", "Anfragen pro Minute")), 1), i(L("input", {
						"onUpdate:modelValue": n[3] ||= (e) => l.value = e,
						class: "input",
						type: "number",
						min: "1",
						max: FO,
						placeholder: W(S)("rechnungswerk", "Standard: 60")
					}, null, 8, NO), [[H, l.value]])]),
					f.value ? (k(), q(W(Q), {
						key: 0,
						type: "error"
					}, {
						default: X(() => [L("p", null, K(f.value), 1), p.value ? (k(), q(Sd, { key: 0 })) : B("", !0)]),
						_: 1
					})) : B("", !0),
					L("div", PO, [V(W(J), { onClick: n[4] ||= (e) => o.value = !1 }, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Abbrechen")), 1)]),
						_: 1
					}), V(W(J), {
						variant: "primary",
						disabled: u.value || !v.value,
						onClick: te
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Anlegen")), 1)]),
						_: 1
					}, 8, ["disabled"])])
				])]),
				_: 1
			}, 8, ["name"])) : B("", !0),
			V(Tl, {
				open: g.value !== null,
				name: W(S)("rechnungswerk", "API-Schlüssel widerrufen"),
				message: W(S)("rechnungswerk", "Programme mit diesem Schlüssel verlieren sofort den Zugang. Widerrufen lässt sich ein Schlüssel nicht rückgängig machen. Fortfahren?"),
				confirmLabel: W(S)("rechnungswerk", "Widerrufen"),
				onClose: n[6] ||= (e) => g.value = null,
				onConfirm: ne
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
LO = be("/apps/rechnungswerk/api/v1/settings/mcp"), RO = {
	async get() {
		return (await _n.get(LO)).data;
	},
	async setSwitchedOn(e) {
		return (await _n.put(LO, { switchedOn: e })).data;
	},
	async setKeyDays(e) {
		return (await _n.put(LO, { keyDays: e })).data;
	},
	async blockAccess(e) {
		return (await _n.post(`${LO}/accesses/${e}/block`)).data;
	},
	async unblockAccess(e) {
		return (await _n.post(`${LO}/accesses/${e}/unblock`)).data;
	}
}, 
// src/components/McpSettings.vue?vue&type=script&setup=true&lang.ts
zO = { class: "mcp" }, ek = { class: "mcp__hint" }, tk = { class: "mcp__hint mcp__hint--small" }, nk = {
	class: "mcp__link",
	href: "https://github.com/cpcMomentum/rechnungswerk/blob/main/docs/mcp.md",
	target: "_blank",
	rel: "noopener noreferrer"
}, rk = { class: "mcp__subheading" }, ik = { class: "mcp__row" }, ak = { class: "mcp__hint mcp__hint--small" }, ok = { class: "mcp__subheading" }, sk = {
	key: 5,
	class: "mcp__hint"
}, ck = {
	key: 6,
	class: "mcp__scroll"
}, lk = { class: "mcp__table" }, uk = { scope: "col" }, dk = { scope: "col" }, fk = { scope: "col" }, pk = { scope: "col" }, mk = { scope: "col" }, hk = { class: "hidden-visually" }, gk = { scope: "row" }, _k = { class: "mcp__sub" }, vk = {
	key: 0,
	class: "mcp__blocked"
}, yk = { class: "mcp__hint mcp__hint--small" }, bk = { class: "mcp__hint mcp__hint--small" }, 
// src/components/McpSettings.vue
xk = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "McpSettings",
	setup(e) {
		let t = M(null), n = M(!1), r = M(""), i = M(!1), a = M(""), o = M(""), s = M("");
		async function c(e) {
			n.value = !0, a.value = "";
			try {
				t.value = await RO.setSwitchedOn(e);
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
					t.value = await RO.setKeyDays(e), o.value = String(t.value.keyDays);
				} catch (e) {
					s.value = l(e);
				} finally {
					n.value = !1;
				}
			}
		}
		async function d(e, r) {
			n.value = !0, a.value = "";
			try {
				t.value = r ? await RO.blockAccess(e.id) : await RO.unblockAccess(e.id);
			} catch (e) {
				a.value = l(e);
			} finally {
				n.value = !1;
			}
		}
		return at(async function() {
			try {
				t.value = await RO.get(), o.value = String(t.value.keyDays);
			} catch (e) {
				e.response?.status === 403 ? i.value = !0 : r.value = S("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}), (e, l) => (k(), U("div", zO, [
			L("p", ek, K(W(S)("rechnungswerk", "Claude kann RechnungsWerk über MCP lesen, Rechnungsentwürfe anlegen, festschreiben, stornieren und versenden, immer mit den Rechten der angemeldeten Person. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			i.value ? (k(), q(W(Q), {
				key: 0,
				type: "info",
				text: W(S)("rechnungswerk", "Diesen Bereich verwalten Nextcloud-Server-Administratoren.")
			}, null, 8, ["text"])) : B("", !0),
			r.value ? (k(), q(W(Q), {
				key: 1,
				type: "error",
				text: r.value
			}, null, 8, ["text"])) : B("", !0),
			t.value ? (k(), U(N, { key: 2 }, [
				t.value.licensed ? B("", !0) : (k(), q(W(Q), {
					key: 0,
					type: "info"
				}, {
					default: X(() => [L("p", null, K(W(S)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von Claude ab, die Einstellungen bleiben gespeichert.")), 1), V(Sd)]),
					_: 1
				})),
				V(W(nt), {
					modelValue: t.value.switchedOn,
					disabled: n.value || !t.value.licensed && !t.value.switchedOn,
					type: "switch",
					"onUpdate:modelValue": c
				}, {
					default: X(() => [F(K(W(S)("rechnungswerk", "MCP-Endpunkt eingeschaltet")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				a.value ? (k(), q(W(Q), {
					key: 1,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : B("", !0),
				t.value.switchedOn && t.value.ready ? (k(), q(W(Q), {
					key: 2,
					type: "success"
				}, {
					default: X(() => [L("p", null, K(W(S)("rechnungswerk", "Der Endpunkt ist eingerichtet. In Claude wird diese Adresse eingetragen:")), 1), L("p", null, [L("code", null, K(t.value.resourceUrl), 1)])]),
					_: 1
				})) : t.value.switchedOn && t.value.problems.length ? (k(), q(W(Q), {
					key: 3,
					type: "warning"
				}, {
					default: X(() => [(k(!0), U(N, null, Y(t.value.problems, (e) => (k(), U("p", {
						key: e,
						class: "mcp__problem"
					}, K(e), 1))), 128))]),
					_: 1
				})) : B("", !0),
				L("p", tk, [F(K(W(S)("rechnungswerk", "Für Schlüssel ist kein occ nötig: Die Endpunkt-URL wird beim Einschalten automatisch gesetzt, und die Nutzer erzeugen ihre Schlüssel selbst in RechnungsWerk unter Einstellungen › KI-Zugriff. Nur die zugelassenen oidc-Clients für claude.ai werden weiterhin per occ eingetragen. Die Schritte stehen in der Anleitung.")) + " ", 1), L("a", nk, K(W(S)("rechnungswerk", "Anleitung öffnen")), 1)]),
				L("h4", rk, K(W(S)("rechnungswerk", "Gültigkeit neuer Schlüssel")), 1),
				s.value ? (k(), q(W(Q), {
					key: 4,
					type: "error",
					text: s.value
				}, null, 8, ["text"])) : B("", !0),
				L("div", ik, [V(W(St), {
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
				L("p", ak, K(W(S)("rechnungswerk", "Zwischen {min} und {max} Tagen. Gilt für Schlüssel, die danach erzeugt werden.", {
					min: String(t.value.minKeyDays),
					max: String(t.value.maxKeyDays)
				})), 1),
				L("h4", ok, K(W(S)("rechnungswerk", "Zugänge")), 1),
				t.value.accesses.length === 0 ? (k(), U("p", sk, K(W(S)("rechnungswerk", "Noch keine Verbindungen.")), 1)) : (k(), U("div", ck, [L("table", lk, [L("thead", null, [L("tr", null, [
					L("th", uk, K(W(S)("rechnungswerk", "Person")), 1),
					L("th", dk, K(W(S)("rechnungswerk", "Seit")), 1),
					L("th", fk, K(W(S)("rechnungswerk", "Zuletzt benutzt")), 1),
					L("th", pk, K(W(S)("rechnungswerk", "Status")), 1),
					L("th", mk, [L("span", hk, K(W(S)("rechnungswerk", "Aktionen")), 1)])
				])]), L("tbody", null, [(k(!0), U(N, null, Y(t.value.accesses, (e) => (k(), U("tr", { key: e.id }, [
					L("th", gk, [F(K(e.displayName) + " ", 1), L("span", _k, K(function(e) {
						if (e.via === "key") return e.keyName === null ? S("rechnungswerk", "Schlüssel (gelöscht)") : S("rechnungswerk", "Schlüssel „{name}“", { name: e.keyName });
						let t = e.credential.length > 16 ? `${e.credential.slice(0, 16)}…` : e.credential;
						return S("rechnungswerk", "OAuth-Client {id}", { id: t });
					}(e)), 1)]),
					L("td", null, K(W(bd)(e.firstSeen)), 1),
					L("td", null, K(W(bd)(e.lastUsed)), 1),
					L("td", null, [e.blockedAt === null ? (k(), U(N, { key: 1 }, [F(K(W(S)("rechnungswerk", "Aktiv")), 1)], 64)) : (k(), U("span", vk, K(W(S)("rechnungswerk", "Gesperrt")), 1))]),
					L("td", null, [e.blockedAt === null ? (k(), q(W(J), {
						key: 1,
						disabled: n.value,
						onClick: (t) => d(e, !0)
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Person sperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : (k(), q(W(J), {
						key: 0,
						disabled: n.value,
						onClick: (t) => d(e, !1)
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Person entsperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"]))])
				]))), 128))])])])),
				L("p", yk, K(W(S)("rechnungswerk", "Eine Sperre gilt für die ganze Person: für alle ihre Schlüssel und verbundenen Werkzeuge, auch für später angelegte.")), 1),
				L("p", bk, K(W(S)("rechnungswerk", "Alle Zugänge auf einmal sperrst du, indem du den MCP-Endpunkt ausschaltest.")), 1)
			], 64)) : B("", !0)
		]));
	}
}), [["__scopeId", "data-v-0e5dc714"]]), 
// src/api/license.ts
Sk = () => Nc("/license"), Ck = () => Pc("/license/refresh", {}), wk = () => Lc("/license"), 
// src/components/WerkPlusSettings.vue?vue&type=script&setup=true&lang.ts
Tk = { class: "rw-werkplus" }, Ek = { class: "rw-hint" }, Dk = ["href"], Ok = { key: 0 }, kk = { key: 1 }, Ak = ["href"], jk = {
	key: 6,
	class: "rw-werkplus__facts"
}, Mk = {
	key: 7,
	class: "rw-hint"
}, Nk = {
	key: 8,
	class: "rw-field"
}, Pk = ["placeholder"], Fk = {
	key: 9,
	class: "rw-hint"
}, Ik = { class: "rw-werkplus__actions" }, Lk = { class: "rw-werkplus__privacy" }, Rk = { class: "rw-werkplus__label" }, zk = { class: "rw-hint" }, eA = { class: "rw-hint" }, tA = { class: "rw-hint" }, 
// src/components/WerkPlusSettings.vue
nA = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "WerkPlusSettings",
	setup(e) {
		let t = Su(), n = M(null), r = M(""), a = M(!1), o = M(""), s = M(""), c = M(""), l = M(""), u = M(""), d = M(!1), f = M(!1), p = ["TRIAL_ALREADY_USED"], m = x(() => n.value?.canManage === !0 && !n.value.storeTooNew), h = x(() => n.value?.state === "valid" || n.value?.state === "grace"), g = x(() => n.value?.trial === !0 && h.value), _ = x(() => n.value?.trialEnded === !0 || n.value?.trial === !0 && n.value.state === "expired"), v = x(() => n.value?.tier === "werkplus" ? n.value.trial ? S("rechnungswerk", "WerkPlus – Testzeitraum") : "WerkPlus" : S("rechnungswerk", "Frei")), ee = x(() => {
			let e = n.value;
			return !e || e.storeTooNew ? "" : e.keySet ? g.value || _.value ? S("rechnungswerk", "Jetzt kaufen") : "" : S("rechnungswerk", "WerkPlus kaufen");
		}), y = x(() => g.value || _.value), b = x(() => {
			let e = n.value?.licenseValidUntil, t = e ? Math.max(0, Math.ceil((new Date(e).getTime() - Date.now()) / 864e5)) : 0;
			return t === 1 ? S("rechnungswerk", "noch 1 Tag") : S("rechnungswerk", "noch {days} Tage", { days: t });
		}), te = x(() => {
			let e = n.value;
			if (!e) return null;
			if (_.value) return {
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
				n.value = await Sk(), o.value = "";
			} catch (e) {
				o.value = e.message ?? S("rechnungswerk", "Lizenzstatus konnte nicht geladen werden.");
			}
		}
		async function ie(e) {
			a.value = !0, s.value = "", c.value = "", l.value = "";
			try {
				n.value = await e(), r.value = "";
			} catch (e) {
				let { message: t, code: n } = e, r = t ?? S("rechnungswerk", "WerkPlus hat einen Fehler gemeldet. Bitte versuche es später erneut.");
				n && p.includes(n) ? l.value = r : (s.value = r, c.value = n ?? ""), await re();
			} finally {
				a.value = !1;
			}
		}
		function C() {
			return u.value = "", ie(() => ((e) => Ic("/license", { key: e }))(r.value.trim()));
		}
		function w() {
			return f.value = !1, u.value = "", ie(async () => {
				let e = await Pc("/license/trial", {});
				return u.value = e.key, e.status;
			});
		}
		function T() {
			return ie(Ck);
		}
		function ae() {
			return d.value = !1, u.value = "", ie(wk);
		}
		return at(re), (e, p) => (k(), U("div", Tk, [
			L("p", Ek, [F(K(W(S)("rechnungswerk", "Mit einem WerkPlus-Schlüssel schaltet RechnungsWerk zusätzliche Funktionen frei. Ohne Schlüssel bleibt alles, wie es ist.")) + " " + K(W(S)("rechnungswerk", "Der Schlüssel gilt für alle Werk-Apps dieser Nextcloud und muss nur in einer davon eingetragen werden.")) + " ", 1), W(t).features ? (k(), U("a", {
				key: 0,
				class: "rw-werkplus__link",
				href: W(t).features,
				target: "_blank",
				rel: "noopener noreferrer"
			}, K(W(S)("rechnungswerk", "Welche Funktionen WerkPlus bietet")), 9, Dk)) : B("", !0)]),
			o.value ? (k(), q(W(Q), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : B("", !0),
			n.value ? (k(), U(N, { key: 1 }, [
				n.value.storeTooNew ? (k(), q(W(Q), {
					key: 0,
					type: "warning",
					text: W(S)("rechnungswerk", "Eine andere Werk-App hat die Lizenz in einem neueren Format gespeichert. Bitte aktualisiere RechnungsWerk.")
				}, null, 8, ["text"])) : B("", !0),
				te.value ? (k(), q(W(Q), {
					key: 1,
					type: te.value.type,
					text: te.value.text
				}, null, 8, ["type", "text"])) : B("", !0),
				u.value ? (k(), q(W(Q), {
					key: 2,
					type: "success",
					class: "rw-werkplus__trial-key"
				}, {
					default: X(() => [
						h.value ? (k(), U("p", Ok, K(W(S)("rechnungswerk", "Der Testzeitraum läuft. Das ist dein WerkPlus-Schlüssel:")), 1)) : (k(), U("p", kk, K(W(S)("rechnungswerk", "Der Testzeitraum ist gestartet, die Lizenz konnte aber noch nicht geprüft werden. Mit „Jetzt prüfen“ versuchst du es erneut. Das ist dein WerkPlus-Schlüssel:")), 1)),
						L("p", null, [L("code", null, K(u.value), 1)]),
						L("p", null, K(W(S)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er ist hinterlegt, wird aber nur jetzt vollständig angezeigt.")), 1)
					]),
					_: 1
				})) : B("", !0),
				l.value ? (k(), q(W(Q), {
					key: 3,
					type: "info",
					text: l.value
				}, null, 8, ["text"])) : B("", !0),
				s.value ? (k(), q(W(Q), {
					key: 4,
					type: "error"
				}, {
					default: X(() => [L("p", null, K(s.value), 1), c.value === "TRIAL_UNAVAILABLE" && W(t).trial ? (k(), U("a", {
						key: 0,
						class: "rw-werkplus__link",
						href: W(t).trial,
						target: "_blank",
						rel: "noopener noreferrer"
					}, K(W(S)("rechnungswerk", "Testzeitraum auf werkwolke.de")), 9, Ak)) : B("", !0)]),
					_: 1
				})) : n.value.lastError && !_.value ? (k(), q(W(Q), {
					key: 5,
					type: "warning",
					text: n.value.lastError.message
				}, null, 8, ["text"])) : B("", !0),
				n.value.keySet ? (k(), U("dl", jk, [
					L("dt", null, K(W(S)("rechnungswerk", "Tarif")), 1),
					L("dd", null, K(v.value), 1),
					g.value && n.value.licenseValidUntil ? (k(), U(N, { key: 0 }, [L("dt", null, K(W(S)("rechnungswerk", "Testzeitraum läuft bis")), 1), L("dd", null, K(ne(n.value.licenseValidUntil)) + " (" + K(b.value) + ")", 1)], 64)) : !n.value.trial && n.value.licenseValidUntil && h.value ? (k(), U(N, { key: 1 }, [function(e) {
						return new Date(e).getTime() <= Date.now();
					}(n.value.licenseValidUntil) ? (k(), U(N, { key: 0 }, [L("dt", null, K(W(S)("rechnungswerk", "Laufzeit")), 1), L("dd", null, K(W(S)("rechnungswerk", "abgelaufen, Karenz bis {date}", { date: n.value.graceUntil ? ne(n.value.graceUntil) : "" })), 1)], 64)) : (k(), U(N, { key: 1 }, [L("dt", null, K(W(S)("rechnungswerk", "Laufzeit bis")), 1), L("dd", null, K(ne(n.value.licenseValidUntil)), 1)], 64))], 64)) : B("", !0),
					n.value.licensedEmployees ? (k(), U(N, { key: 2 }, [L("dt", null, K(W(S)("rechnungswerk", "Lizenzierte Mitarbeitende")), 1), L("dd", null, K(n.value.licensedEmployees), 1)], 64)) : B("", !0),
					L("dt", null, K(W(S)("rechnungswerk", "Letzte erfolgreiche Prüfung")), 1),
					L("dd", null, K(n.value.lastCheckAt ? function(e) {
						return new Date(e).toLocaleString();
					}(n.value.lastCheckAt) : W(S)("rechnungswerk", "noch keine")), 1),
					L("dt", null, K(W(S)("rechnungswerk", "Schlüssel")), 1),
					L("dd", null, K(n.value.keyHint), 1)
				])) : B("", !0),
				!n.value.canManage && !n.value.storeTooNew ? (k(), U("p", Mk, K(W(S)("rechnungswerk", "Den Schlüssel können nur Nextcloud-Admins eintragen oder entfernen, weil er für alle Werk-Apps dieser Nextcloud gilt.")), 1)) : B("", !0),
				m.value ? (k(), U("label", Nk, [L("span", null, K(W(S)("rechnungswerk", "WerkPlus-Schlüssel")), 1), i(L("input", {
					"onUpdate:modelValue": p[0] ||= (e) => r.value = e,
					class: "rw-input",
					type: "text",
					autocomplete: "off",
					spellcheck: "false",
					placeholder: n.value.keySet ? W(S)("rechnungswerk", "gespeichert, leer lassen") : "wp_…"
				}, null, 8, Pk), [[H, r.value]])])) : B("", !0),
				y.value ? (k(), U("p", Fk, K(W(S)("rechnungswerk", "Mit dem Kauf bekommst du einen eigenen Schlüssel. Trage ihn hier ein, er ersetzt den Testschlüssel.")), 1)) : B("", !0),
				L("div", Ik, [
					m.value ? (k(), q(W(J), {
						key: 0,
						variant: "primary",
						disabled: a.value || !r.value.trim() && !n.value.keySet,
						onClick: C
					}, {
						default: X(() => [F(K(n.value.keySet ? W(S)("rechnungswerk", "Speichern und prüfen") : W(S)("rechnungswerk", "Schlüssel prüfen und speichern")), 1)]),
						_: 1
					}, 8, ["disabled"])) : B("", !0),
					m.value && !n.value.keySet ? (k(), q(W(J), {
						key: 1,
						disabled: a.value,
						onClick: p[1] ||= (e) => f.value = !0
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "30 Tage testen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : B("", !0),
					ee.value && W(t).buy ? (k(), q(W(J), {
						key: 2,
						href: W(t).buy,
						target: "_blank"
					}, {
						default: X(() => [F(K(ee.value), 1)]),
						_: 1
					}, 8, ["href"])) : B("", !0),
					n.value.keySet && !n.value.storeTooNew ? (k(), q(W(J), {
						key: 3,
						disabled: a.value,
						onClick: T
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Jetzt prüfen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : B("", !0),
					m.value && n.value.keySet ? (k(), q(W(J), {
						key: 4,
						variant: "tertiary",
						disabled: a.value,
						onClick: p[2] ||= (e) => d.value = !0
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Schlüssel entfernen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : B("", !0)
				]),
				L("div", Lk, [
					L("span", Rk, K(W(S)("rechnungswerk", "Was an WerkPlus übertragen wird")), 1),
					L("p", zk, K(W(S)("rechnungswerk", "Eine aus dieser Nextcloud abgeleitete Kennung, die Versionen der aktivierten Werk-Apps und, sobald vorhanden, der Schlüssel. Nicht übertragen werden Rechnungen, Kunden oder andere Belegdaten, Personendaten, Nextcloud-Benutzer- oder Datei-IDs.")), 1),
					L("p", eA, K(W(S)("rechnungswerk", "Die Lizenz wird auf diesem Server geprüft. Ist WerkPlus nicht erreichbar, arbeitet RechnungsWerk normal weiter.")), 1),
					L("p", tA, [F(K(W(S)("rechnungswerk", "Kennung dieser Nextcloud:")) + " ", 1), L("code", null, K(n.value.instanceUuid), 1)])
				])
			], 64)) : B("", !0),
			V(Tl, {
				open: f.value,
				name: W(S)("rechnungswerk", "WerkPlus 30 Tage testen"),
				message: W(S)("rechnungswerk", "Der Testzeitraum läuft 30 Tage, braucht keine Zahlungsdaten, gilt für alle Werk-Apps dieser Nextcloud und ist je Nextcloud nur einmal möglich. Jetzt starten?"),
				confirmLabel: W(S)("rechnungswerk", "Testzeitraum starten"),
				onClose: p[3] ||= (e) => f.value = !1,
				onConfirm: w
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			V(Tl, {
				open: d.value,
				name: W(S)("rechnungswerk", "WerkPlus-Schlüssel entfernen"),
				message: W(S)("rechnungswerk", "Der Schlüssel wird für alle Werk-Apps dieser Nextcloud entfernt, sie arbeiten danach im freien Umfang. Den Schlüssel kannst du jederzeit wieder eintragen. Fortfahren?"),
				confirmLabel: W(S)("rechnungswerk", "Entfernen"),
				onClose: p[4] ||= (e) => d.value = !1,
				onConfirm: ae
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-6a87e4b9"]]);
function rA(e) {
	if (typeof e != "string") return null;
	let t = e.trim().replace(/^#/, "");
	if (t.length === 3 && (t = t.split("").map((e) => e + e).join("")), !/^[0-9a-fA-F]{6}$/.test(t)) return null;
	let n = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, r = parseInt(t, 16);
	return .2126 * n(r >> 16 & 255) + .7152 * n(r >> 8 & 255) + .0722 * n(r & 255);
}
function iA(e, t) {
	let [n, r] = e > t ? [e, t] : [t, e];
	return (n + .05) / (r + .05);
}
// src/utils/fileName.ts
var aA = {
	ä: "ae",
	ö: "oe",
	ü: "ue",
	ß: "ss",
	Ä: "Ae",
	Ö: "Oe",
	Ü: "Ue"
}, 
// src/utils/settingsAccess.ts
oA = ["mcp"], 
// src/views/SettingsView.vue?vue&type=script&setup=true&lang.ts
sA = { class: "rw-view rw-view--narrow" }, cA = { class: "rw-settings-title" }, lA = {
	key: 0,
	class: "rw-settingspage"
}, uA = { class: "rw-settingspage__content" }, dA = {
	key: 0,
	class: "rw-section",
	"data-test": "settings-company"
}, fA = { class: "rw-section" }, pA = { class: "rw-section" }, mA = { class: "rw-field" }, hA = { class: "rw-field" }, gA = { class: "rw-form-row" }, _A = { class: "rw-field" }, vA = { class: "rw-field" }, yA = { class: "rw-form-row" }, bA = { class: "rw-field" }, xA = ["placeholder"], SA = { class: "rw-field" }, CA = ["placeholder"], wA = { class: "rw-form-row" }, TA = { class: "rw-field" }, EA = ["placeholder"], DA = { class: "rw-field" }, OA = ["placeholder"], kA = { class: "rw-field" }, AA = ["placeholder"], jA = { class: "rw-hint" }, MA = { class: "rw-form-row" }, NA = { class: "rw-field" }, PA = { class: "rw-field" }, FA = { class: "rw-field" }, IA = { class: "rw-hint" }, LA = { class: "rw-field" }, RA = ["value"], zA = { class: "rw-hint" }, ej = { class: "rw-section" }, tj = { class: "rw-field" }, nj = ["placeholder"], rj = { class: "rw-hint" }, ij = { class: "rw-form-row" }, aj = { class: "rw-field" }, oj = { class: "rw-field" }, sj = { class: "rw-field" }, cj = { class: "rw-hint" }, lj = { class: "rw-field" }, uj = ["placeholder"], dj = { class: "rw-form-row" }, fj = { class: "rw-field" }, pj = { class: "rw-field" }, mj = { class: "rw-hint" }, hj = { class: "rw-section" }, gj = { class: "rw-field rw-field--inline" }, _j = { class: "rw-accent" }, vj = ["aria-label"], yj = { class: "rw-field" }, bj = { class: "rw-accent-preview" }, xj = { class: "rw-hint" }, Sj = {
	key: 0,
	class: "rw-hint"
}, Cj = { class: "rw-field" }, wj = { class: "rw-logo" }, Tj = ["src", "alt"], Ej = {
	key: 1,
	class: "rw-logo__empty"
}, Dj = { class: "rw-logo__actions" }, Oj = { class: "rw-hint" }, kj = { class: "rw-field" }, Aj = { class: "rw-hint" }, jj = { class: "rw-field" }, Mj = { class: "rw-hint" }, Nj = { class: "rw-field" }, Pj = ["placeholder"], Fj = { class: "rw-hint" }, Ij = { class: "rw-section" }, Lj = { class: "rw-field" }, Rj = { class: "rw-hint" }, zj = { class: "rw-field" }, eM = { class: "rw-hint" }, tM = { class: "rw-field rw-reset-mode" }, nM = { class: "rw-hint" }, rM = { class: "rw-section" }, iM = { class: "rw-field" }, aM = { class: "rw-hint" }, oM = { class: "rw-field rw-reset-mode" }, sM = { class: "rw-hint" }, cM = { class: "rw-section" }, lM = { class: "rw-field" }, uM = { class: "rw-hint" }, dM = { class: "rw-section" }, fM = {
	key: 0,
	class: "rw-field"
}, pM = ["placeholder"], mM = { class: "rw-hint" }, hM = {
	key: 1,
	class: "rw-field tax-rate-field"
}, gM = ["value"], _M = { class: "rw-field" }, vM = ["onUpdate:modelValue", "aria-label"], yM = ["onUpdate:modelValue", "placeholder"], bM = { class: "rw-hint" }, xM = { class: "rw-field" }, SM = ["placeholder"], CM = { class: "rw-section" }, wM = { class: "rw-field rw-field--narrow" }, TM = { class: "rw-hint" }, EM = { class: "rw-section" }, DM = { class: "rw-field" }, OM = { class: "rw-hint" }, kM = { class: "rw-form-row" }, AM = { class: "rw-field" }, jM = { class: "rw-field" }, MM = { class: "rw-section" }, NM = { class: "rw-field" }, PM = { class: "rw-archive-folder" }, FM = {
	key: 0,
	class: "rw-archive-folder__path"
}, IM = {
	key: 1,
	class: "rw-archive-folder__empty"
}, LM = { class: "rw-field" }, RM = ["placeholder"], zM = { class: "rw-hint" }, eN = { class: "rw-section" }, tN = { class: "rw-hint" }, nN = { class: "rw-form-row" }, rN = { class: "rw-field" }, iN = { class: "rw-field rw-field--narrow" }, aN = { class: "rw-field rw-field--narrow" }, oN = { value: "none" }, sN = { class: "rw-form-row" }, cN = { class: "rw-field" }, lN = { class: "rw-field" }, uN = ["placeholder"], dN = { class: "smtp-test" }, fN = { class: "rw-section" }, pN = { class: "rw-hint" }, mN = { class: "rw-form-row" }, hN = { class: "rw-field" }, gN = { class: "rw-field rw-field--narrow" }, _N = { class: "rw-field rw-field--narrow" }, vN = { class: "rw-form-row" }, yN = { class: "rw-field" }, bN = { class: "rw-field" }, xN = ["placeholder"], SN = { class: "rw-section" }, CN = { class: "rw-hint" }, wN = { class: "rw-section" }, TN = { class: "rw-hint rw-access-intro" }, EN = { class: "rw-access-group" }, DN = { class: "rw-access-label" }, ON = { class: "rw-hint rw-access-desc" }, kN = { class: "rw-access-group" }, AN = { class: "rw-access-label" }, jN = { class: "rw-hint rw-access-desc" }, MN = { class: "rw-section" }, NN = { class: "rw-section" }, PN = {
	key: 1,
	class: "rw-section"
}, FN = { class: "rw-action-bar" }, 
// src/views/SettingsView.vue
IN = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "SettingsView",
	setup(e) {
		let t = ki(), n = bh(), r = yf(), a = bf(), o = (e) => function(e, t) {
			return !oA.includes(e) || t?.isNextcloudAdmin === !0;
		}(e, r.info), s = M([]);
		E(() => n.settings, () => {
			if (n.settings === null) return;
			let e = n.taxRateOptions;
			s.value = e.map((e) => ({
				percentInput: function(e) {
					let t = e / 100;
					return Number.isInteger(t) ? String(t) : t.toFixed(1).replace(".", ",");
				}(e.rateBp),
				label: e.label ?? ""
			}));
		}, { immediate: !0 });
		let c = M(null), l = [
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
		], u = {
			customerNumber: S("rechnungswerk", "Kundennummer"),
			contactPerson: S("rechnungswerk", "Ansprechpartner"),
			orderNumber: S("rechnungswerk", "Bestellnummer"),
			referenceNumber: S("rechnungswerk", "Referenznummer"),
			buyerReference: S("rechnungswerk", "Leitweg-ID"),
			contractNumber: S("rechnungswerk", "Vertragsnummer"),
			projectReference: S("rechnungswerk", "Projekt"),
			supplierNumber: S("rechnungswerk", "Lieferantennummer")
		}, d = fh.map((e) => ({
			value: e,
			label: u[e]
		})), f = M([]), p = x(() => {
			let e = f.value, t = c.value?.timezone ?? "";
			return t !== "" && !e.includes(t) && (e = [t, ...e]), [{
				id: "",
				label: S("rechnungswerk", "Automatisch")
			}, ...e.map((e) => ({
				id: e,
				label: e
			}))];
		}), m = x({
			get: () => c.value?.timezone ?? "",
			set(e) {
				c.value && (c.value.timezone = e || null);
			}
		}), h = x(() => !!c.value?.vatId?.trim() || !!c.value?.registerNumber?.trim()), g = x(() => [
			{
				label: S("rechnungswerk", "Firma"),
				items: [
					{
						key: "firmen",
						label: S("rechnungswerk", "Firmen"),
						icon: lO
					},
					{
						key: "firma",
						label: S("rechnungswerk", "Firma"),
						icon: yE
					},
					{
						key: "bank",
						label: S("rechnungswerk", "Bankverbindung"),
						icon: wE
					},
					{
						key: "branding",
						label: S("rechnungswerk", "Branding"),
						icon: kE
					}
				]
			},
			{
				label: S("rechnungswerk", "Belege"),
				items: [
					{
						key: "rechnungsnummer",
						label: S("rechnungswerk", "Rechnungsnummer"),
						icon: Ml
					},
					{
						key: "angebotsnummer",
						label: S("rechnungswerk", "Angebotsnummer"),
						icon: PE
					},
					{
						key: "dateiname",
						label: S("rechnungswerk", "PDF-Dateiname"),
						icon: Lo
					},
					{
						key: "texte",
						label: S("rechnungswerk", "Standardtexte"),
						icon: zE
					}
				]
			},
			{
				label: S("rechnungswerk", "Buchhaltung"),
				items: [{
					key: "steuer",
					label: S("rechnungswerk", "Steuer"),
					icon: iD
				}, {
					key: "zahlung",
					label: S("rechnungswerk", "Zahlung"),
					icon: lD
				}]
			},
			{
				label: S("rechnungswerk", "Versand"),
				items: [
					{
						key: "versand",
						label: S("rechnungswerk", "Versand"),
						icon: mD
					},
					{
						key: "smtp",
						label: S("rechnungswerk", "Eigenes SMTP-Konto"),
						icon: yD
					},
					{
						key: "datev",
						label: S("rechnungswerk", "DATEV-Rückmeldung"),
						icon: wD
					}
				]
			},
			{
				label: S("rechnungswerk", "Ablage & Zugriff"),
				items: [{
					key: "ablage",
					label: S("rechnungswerk", "Ablage in Nextcloud"),
					icon: kD
				}, {
					key: "zugriff",
					label: S("rechnungswerk", "Zugriff & Administration"),
					icon: PD
				}]
			},
			{
				label: S("rechnungswerk", "Lizenz"),
				items: [
					{
						key: "werkplus",
						label: S("rechnungswerk", "WerkPlus"),
						icon: zD
					},
					{
						key: "apikeys",
						label: S("rechnungswerk", "API-Schlüssel"),
						icon: iO
					},
					{
						key: "mcp",
						label: S("rechnungswerk", "KI-Zugriff über MCP"),
						icon: FC
					}
				]
			}
		].map((e) => ({
			...e,
			items: e.items.filter((e) => o(e.key))
		}))), _ = Ai(), v = M(_.query.section === "firmen" ? "firmen" : "firma");
		E(() => _.query.section, (e) => {
			e === "firmen" && (v.value = "firmen");
		});
		let ee = [
			"firmen",
			"zugriff",
			"werkplus",
			"apikeys",
			"mcp"
		];
		function y() {
			t.push({ name: "text-snippets" });
		}
		let b = M(null), te = M(!1), ne = M(""), re = M(null);
		async function ie(e) {
			ne.value = e, await bt(), re.value?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}
		let w = M(!1), T = M(!1), oe = M(!1), se = M(!1), ce = M(!1), le = M(0), ue = M((/* @__PURE__ */ new Date()).getFullYear()), de = M((/* @__PURE__ */ new Date()).getMonth() + 1), fe = M((/* @__PURE__ */ new Date()).getDate()), pe = M(null), me = M(0), D = M(null), he = M(null), O = x(() => c.value?.accentColor || "#2c3e50"), ge = x(() => ({
			background: O.value,
			color: function(e) {
				let t = rA(e);
				return t === null ? "#000000" : iA(t, 1) >= iA(t, 0) ? "#ffffff" : "#000000";
			}(O.value)
		})), _e = x(() => function(e) {
			let t = rA(e);
			return t !== null && iA(t, 1) < 4.5;
		}(O.value));
		function ve(e) {
			c.value && (c.value.accentColor = e ?? null);
		}
		let ye = M([]), be = M([]), xe = M([]), Se = M(!1), Ce = M(!1), we = M(""), Te = null, Ee = M(""), De = M(""), Oe = () => JSON.stringify([
			{
				...c.value,
				logoFileId: null,
				archiveFolderId: null
			},
			s.value,
			he.value,
			Ee.value,
			De.value,
			ye.value.map((e) => e.id),
			be.value.map((e) => e.id)
		]), ke = null, Ae = () => {
			ke = Oe();
		}, je = () => ke !== null && Oe() !== ke;
		function Me(e) {
			let t = !je();
			e(), t && Ae();
		}
		yl(je), vn(() => bl(je));
		let Ne = M(null);
		function A(e, n = !1) {
			!n && e !== nl.value && je() ? Ne.value = e : (Ne.value = null, v.value = "firma", t.replace({
				name: "settings",
				query: { company: String(e) }
			}));
		}
		let Pe = M(!1), Fe = M(""), j = M(!1), Ie = M(!1), Le = x(() => c.value?.logoFileId ? ((e) => jc(dl(`/settings/logo?v=${e}`)))(c.value.logoFileId) : ""), Re = x(() => Se.value ? S("rechnungswerk", "Suche läuft\xA0…") : we.value.trim().length < 2 ? S("rechnungswerk", "Tippe einen Namen (mind. 2 Zeichen), um Nutzer oder Gruppen zu finden.") : S("rechnungswerk", "Keine Treffer.")), ze = x(() => c.value?.numberResetMode === "continuous" || ue.value === pe.value ? le.value : 0), et = x(() => ze.value + 1), P = x(() => {
			if (!c.value) return "";
			let e = he.value && he.value > 0 ? he.value : et.value;
			return y2(c.value.numberFormat || "RE-{YYYY}-{####}", e, ue.value, de.value, fe.value);
		}), tt = x(() => {
			if (!c.value) return "";
			let e = c.value.quoteNumberResetMode === "continuous" || ue.value === D.value ? me.value : 0;
			return y2(c.value.quoteNumberFormat || "AN-{YYYY}-{####}", e + 1, ue.value, de.value, fe.value);
		}), rt = x(() => c.value ? function(e, t) {
			let n = (e) => String(e).padStart(2, "0"), r = {
				"{nummer}": t.nummer,
				"{YYYY}": String(t.date.getFullYear()),
				"{MM}": n(t.date.getMonth() + 1),
				"{DD}": n(t.date.getDate()),
				"{kunde}": t.kunde.replace(/[äöüßÄÖÜ]/g, (e) => aA[e] ?? e),
				"{typ}": t.typ
			}, i = e.replace(/\{nummer\}|\{YYYY\}|\{MM\}|\{DD\}|\{kunde\}|\{typ\}/g, (e) => r[e]);
			return ((i = i.replace(/[/\\:*?"<>|]/g, "-").replace(/\s+/g, " ").replace(/^[\s.]+|[\s.]+$/g, "").slice(0, 120)) || "rechnung-1") + ".pdf";
		}(c.value.fileNameFormat || "{nummer}", {
			nummer: P.value,
			date: /* @__PURE__ */ new Date(),
			kunde: "Muster GmbH",
			typ: "Rechnung"
		}) : "");
		at(async () => {
			try {
				await n.fetch(), st(), Ae();
				let e = await gf();
				Me(() => {
					ye.value = it(e.admins), be.value = it(e.users);
				});
			} catch (e) {
				wt(e, S("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function it(e) {
			return e.map((e) => ({
				id: e,
				type: e.startsWith("group:") ? "group" : "user",
				displayName: e.replace(/^(user|group):/, "")
			}));
		}
		function ot(e) {
			we.value = e, Te && clearTimeout(Te), e.trim().length < 2 ? (xe.value = [], Se.value = !1) : (Se.value = !0, Te = setTimeout(async () => {
				try {
					xe.value = await vf(e.trim());
				} catch {
					xe.value = [];
				} finally {
					Se.value = !1;
				}
			}, 300));
		}
		function st() {
			let e = n.settings;
			if (e) {
				le.value = e.numberCounter, pe.value = e.numberCounterYear, me.value = e.quoteNumberCounter, D.value = e.quoteNumberCounterYear;
				{
					let t = e.numberResetMode === "continuous" || ue.value === e.numberCounterYear ? e.numberCounter : 0;
					he.value = t + 1;
				}
				b.value = e.archiveFolderPath ?? null, f.value = e.timezones ?? [], c.value = {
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
			c.value && (e ? w.value = !0 : c.value.smallBusiness = !1);
		}
		function lt() {
			w.value = !1, c.value && (c.value.smallBusiness = !0);
		}
		function ut(e) {
			c.value && (e ? T.value = !0 : c.value.datevAutoSend = !1);
		}
		function I() {
			T.value = !1, c.value && (c.value.datevAutoSend = !0);
		}
		function dt(e) {
			c.value && (e ? oe.value = !0 : c.value.archiveEnabled = !1);
		}
		function ft() {
			oe.value = !1, c.value && (c.value.archiveEnabled = !0);
		}
		function pt(e) {
			c.value && e !== c.value.numberResetMode && (e === "continuous" ? se.value = !0 : c.value.numberResetMode = "yearly");
		}
		function mt() {
			se.value = !1, c.value && (c.value.numberResetMode = "continuous");
		}
		function ht(e) {
			c.value && e !== c.value.quoteNumberResetMode && (e === "continuous" ? ce.value = !0 : c.value.quoteNumberResetMode = "yearly");
		}
		function gt() {
			ce.value = !1, c.value && (c.value.quoteNumberResetMode = "continuous");
		}
		async function _t() {
			let e;
			try {
				e = await md(S("rechnungswerk", "Zielordner für die Ablage wählen")).setMultiSelect(!1).setMimeTypeFilter(["httpd/unix-directory"]).allowDirectories(!0).addButton({
					label: S("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof dd) return;
				wt(e, S("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				te.value = !0, ne.value = "";
				try {
					let t = await vh(e);
					c.value && (c.value.archiveFolderId = t.archiveFolderId), b.value = t.archiveFolderPath;
				} catch (e) {
					wt(e, S("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				} finally {
					te.value = !1;
				}
			}
		}
		async function vt() {
			te.value = !0, ne.value = "";
			try {
				await yh(), Me(() => {
					c.value && (c.value.archiveFolderId = null, c.value.archiveEnabled = !1);
				}), b.value = null;
			} catch (e) {
				wt(e, S("rechnungswerk", "Zielordner konnte nicht entfernt werden."));
			} finally {
				te.value = !1;
			}
		}
		async function yt() {
			let e;
			try {
				e = await md(S("rechnungswerk", "Firmenlogo wählen")).setMultiSelect(!1).setMimeTypeFilter([
					"image/png",
					"image/jpeg",
					"image/gif"
				]).addButton({
					label: S("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof dd) return;
				wt(e, S("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				Ie.value = !0, ne.value = "";
				try {
					let t = await gh(e);
					c.value && (c.value.logoFileId = t.logoFileId);
				} catch (e) {
					wt(e, S("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				} finally {
					Ie.value = !1;
				}
			}
		}
		async function xt() {
			Ie.value = !0, ne.value = "";
			try {
				await _h(), c.value && (c.value.logoFileId = null);
			} catch (e) {
				wt(e, S("rechnungswerk", "Logo konnte nicht entfernt werden."));
			} finally {
				Ie.value = !1;
			}
		}
		async function St() {
			if (!c.value) return;
			ne.value = "";
			let e = (c.value.numberFormat || "").trim();
			if (c.value.numberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(e)) {
				ie(S("rechnungswerk", "Bei jährlichem Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let t = he.value;
			if (t == null || !Number.isInteger(t) || t < 1) {
				ie(S("rechnungswerk", "Die nächste Rechnungsnummer muss eine ganze Zahl ab 1 sein."));
				return;
			}
			if (t < et.value) {
				ie(S("rechnungswerk", "Die nächste Rechnungsnummer muss mindestens {min} sein, da bereits die Nummer {issued} vergeben wurde.", {
					min: et.value,
					issued: ze.value
				}));
				return;
			}
			let r = (c.value.quoteNumberFormat || "").trim();
			if (c.value.quoteNumberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(r)) {
				ie(S("rechnungswerk", "Bei jährlichem Angebots-Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let i = (c.value.fileNameFormat || "").trim();
			if (i !== "" && !i.includes("{nummer}")) {
				ie(S("rechnungswerk", "Das Dateinamen-Schema muss den Platzhalter {nummer} enthalten, damit Dateinamen eindeutig bleiben."));
				return;
			}
			let a = [
				{
					value: c.value.contactEmail,
					label: S("rechnungswerk", "Kontakt-E-Mail")
				},
				{
					value: c.value.smtpFromEmail,
					label: S("rechnungswerk", "Absender-E-Mail")
				},
				{
					value: c.value.datevUploadMail,
					label: S("rechnungswerk", "DATEV-Upload-Mail")
				}
			];
			for (let { value: e, label: t } of a) {
				let n = (e || "").trim();
				if (n !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n)) {
					ie(S("rechnungswerk", "Bitte eine gültige E-Mail-Adresse angeben ({field}).", { field: t }));
					return;
				}
			}
			let o = [];
			for (let e of s.value) {
				let t = cp(e.percentInput);
				if (t === null) {
					ie(S("rechnungswerk", "Steuersätze bitte mit höchstens einer Nachkommastelle angeben (0 bis 99,9 %)."));
					return;
				}
				let n = e.label.trim();
				o.push({
					rateBp: t,
					label: n === "" ? null : n
				});
			}
			if (!c.value.smallBusiness && !o.some((e) => e.rateBp === c.value.defaultTaxRateBp)) ie(S("rechnungswerk", "Der Standard-USt-Satz muss einer der konfigurierten Steuersätze sein."));
			else {
				Ce.value = !0;
				try {
					let e = { ...c.value };
					e.taxRates = o, t > et.value && (e.numberCounter = t - 1), delete e.logoFileId, delete e.archiveFolderId, Ee.value !== "" && (e.smtpPassword = Ee.value), De.value !== "" && (e.imapPassword = De.value);
					try {
						await n.save(e), cl().catch(() => {});
					} catch (e) {
						wt(e, S("rechnungswerk", "Speichern der Einstellungen fehlgeschlagen."));
						return;
					}
					try {
						await _f({
							admins: ye.value.map((e) => e.id),
							users: be.value.map((e) => e.id)
						});
					} catch (e) {
						wt(e, S("rechnungswerk", "Einstellungen gespeichert, aber die Zugriffsrechte konnten nicht gespeichert werden. Bitte erneut speichern."));
						return;
					}
					Ee.value = "", De.value = "", st(), Ae();
				} finally {
					Ce.value = !1;
				}
			}
		}
		async function Ct() {
			if (c.value?.smtpHost) {
				Pe.value = !0, Fe.value = "";
				try {
					await ph({
						host: c.value.smtpHost,
						port: c.value.smtpPort ?? 587,
						security: c.value.smtpSecurity || "starttls",
						user: c.value.smtpUser ?? "",
						password: Ee.value
					}), j.value = !0, Fe.value = S("rechnungswerk", "Verbindung erfolgreich.");
				} catch (e) {
					j.value = !1, Fe.value = e.message ?? S("rechnungswerk", "Verbindung fehlgeschlagen.");
				} finally {
					Pe.value = !1;
				}
			}
		}
		function wt(e, t) {
			ie(e.message ?? t), console.error("[rechnungswerk] settings:", e);
		}
		return (e, t) => (k(), U("div", sA, [
			L("h2", cA, K(W(S)("rechnungswerk", "Verwaltung")), 1),
			L("div", {
				ref_key: "errorAnchor",
				ref: re
			}, [ne.value ? (k(), q(W(Q), {
				key: 0,
				type: "error",
				text: ne.value
			}, null, 8, ["text"])) : B("", !0)], 512),
			c.value ? (k(), U("div", lA, [V(zC, {
				groups: g.value,
				modelValue: v.value,
				ariaLabel: W(S)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": t[0] ||= (e) => v.value = e
			}, null, 8, [
				"groups",
				"modelValue",
				"ariaLabel"
			]), L("div", uA, [
				W(il) && W(al) && !ee.includes(v.value) ? (k(), U("section", dA, [V(v2, {
					company: W(al),
					detail: W(S)("rechnungswerk", "Diese Angaben gelten nur für diese Firma.")
				}, null, 8, ["company", "detail"])])) : B("", !0),
				i(L("section", fA, [L("h3", null, K(W(S)("rechnungswerk", "Firmen")), 1), V(hO, { onEdit: A })], 512), [[C, v.value === "firmen"]]),
				i(L("section", pA, [
					L("h3", null, K(W(S)("rechnungswerk", "Firma")), 1),
					L("label", mA, [L("span", null, K(W(S)("rechnungswerk", "Firmenname")), 1), i(L("input", {
						"onUpdate:modelValue": t[1] ||= (e) => c.value.companyName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, c.value.companyName]])]),
					L("label", hA, [L("span", null, K(W(S)("rechnungswerk", "Adresse")), 1), i(L("textarea", {
						"onUpdate:modelValue": t[2] ||= (e) => c.value.companyAddress = e,
						class: "rw-input",
						rows: "3"
					}, null, 512), [[H, c.value.companyAddress]])]),
					L("div", gA, [L("label", _A, [L("span", null, K(W(S)("rechnungswerk", "USt-IdNr.")), 1), i(L("input", {
						"onUpdate:modelValue": t[3] ||= (e) => c.value.vatId = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, c.value.vatId]])]), L("label", vA, [L("span", null, K(W(S)("rechnungswerk", "Steuernummer")), 1), i(L("input", {
						"onUpdate:modelValue": t[4] ||= (e) => c.value.taxNumber = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, c.value.taxNumber]])])]),
					L("div", yA, [L("label", bA, [L("span", null, K(W(S)("rechnungswerk", "Registergericht")), 1), i(L("input", {
						"onUpdate:modelValue": t[5] ||= (e) => c.value.registerCourt = e,
						class: "rw-input",
						type: "text",
						placeholder: W(S)("rechnungswerk", "z. B. Amtsgericht Stuttgart")
					}, null, 8, xA), [[H, c.value.registerCourt]])]), L("label", SA, [L("span", null, K(W(S)("rechnungswerk", "Registernummer")), 1), i(L("input", {
						"onUpdate:modelValue": t[6] ||= (e) => c.value.registerNumber = e,
						class: "rw-input",
						type: "text",
						placeholder: W(S)("rechnungswerk", "z. B. HRB 12345")
					}, null, 8, CA), [[H, c.value.registerNumber]])])]),
					L("div", wA, [L("label", TA, [L("span", null, K(W(S)("rechnungswerk", "Sitz")), 1), i(L("input", {
						"onUpdate:modelValue": t[7] ||= (e) => c.value.registeredOffice = e,
						class: "rw-input",
						type: "text",
						placeholder: W(S)("rechnungswerk", "z. B. Stuttgart")
					}, null, 8, EA), [[H, c.value.registeredOffice]])]), L("label", DA, [L("span", null, K(W(S)("rechnungswerk", "Webseite")), 1), i(L("input", {
						"onUpdate:modelValue": t[8] ||= (e) => c.value.website = e,
						class: "rw-input",
						type: "text",
						placeholder: W(S)("rechnungswerk", "z. B. www.beispiel.de")
					}, null, 8, OA), [[H, c.value.website]])])]),
					L("label", kA, [L("span", null, K(W(S)("rechnungswerk", "Geschäftsführung oder Vorstand")), 1), i(L("input", {
						"onUpdate:modelValue": t[9] ||= (e) => c.value.management = e,
						class: "rw-input",
						type: "text",
						placeholder: W(S)("rechnungswerk", "z. B. Geschäftsführer: Max Mustermann")
					}, null, 8, AA), [[H, c.value.management]])]),
					L("p", jA, K(W(S)("rechnungswerk", "Pflichtangaben im Fuß: GmbH, UG und AG nennen Sitz, Registergericht und Registernummer, dazu GmbH und UG alle Geschäftsführer, eine AG alle Vorstandsmitglieder und den Vorsitz des Vorstands, jeweils mit ausgeschriebenem Vornamen. Gibt es einen Aufsichtsrat, gehört dessen Vorsitz in den zusätzlichen Text im Fuß. Eine GmbH & Co. KG nennt dort zusätzlich Firma, Sitz, Registergericht, Registernummer und Geschäftsführer der Komplementärin. Eingetragene Kaufleute, OHG und KG nennen Sitz, Registergericht und Registernummer. Der Sitz ist der Ort laut Handelsregister und steht zusätzlich zur Anschrift, auch wenn der Ort derselbe ist. Leere Felder erscheinen nicht auf der Rechnung.")), 1),
					h.value ? B("", !0) : (k(), q(W(Q), {
						key: 0,
						type: "warning",
						heading: W(S)("rechnungswerk", "Deine E-Rechnungen lösen bei Prüfprogrammen einen Fehler aus."),
						text: W(S)("rechnungswerk", "Ohne USt-IdNr. oder Registernummer (z. B. Handelsregister) meldet die Prüfung nach EN 16931 einen Fehler. Steuerlich ist das unschädlich, die Steuernummer reicht als Pflichtangabe. Manche Unternehmen weisen solche Rechnungen aber automatisch zurück. Trage für Rechnungen an Unternehmen deshalb eines der beiden Felder ein. Eine USt-IdNr. kannst du kostenlos beim Bundeszentralamt für Steuern beantragen, auch als Kleinunternehmer.")
					}, null, 8, ["heading", "text"])),
					L("div", MA, [
						L("label", NA, [L("span", null, K(W(S)("rechnungswerk", "Ansprechpartner")), 1), i(L("input", {
							"onUpdate:modelValue": t[10] ||= (e) => c.value.contactPerson = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[H, c.value.contactPerson]])]),
						L("label", PA, [L("span", null, K(W(S)("rechnungswerk", "Telefon")), 1), i(L("input", {
							"onUpdate:modelValue": t[11] ||= (e) => c.value.contactPhone = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[H, c.value.contactPhone]])]),
						L("label", FA, [L("span", null, K(W(S)("rechnungswerk", "Kontakt-E-Mail")), 1), i(L("input", {
							"onUpdate:modelValue": t[12] ||= (e) => c.value.contactEmail = e,
							class: "rw-input",
							type: "email"
						}, null, 512), [[H, c.value.contactEmail]])])
					]),
					L("p", IA, K(W(S)("rechnungswerk", "Ansprechpartner und Kontaktdaten erscheinen auf jeder Rechnung (für Rückfragen des Kunden).")), 1),
					L("label", LA, [L("span", null, K(W(S)("rechnungswerk", "Zeitzone")), 1), i(L("select", {
						"onUpdate:modelValue": t[13] ||= (e) => m.value = e,
						class: "rw-input"
					}, [(k(!0), U(N, null, Y(p.value, (e) => (k(), U("option", {
						key: e.id,
						value: e.id
					}, K(e.label), 9, RA))), 128))], 512), [[ae, m.value]])]),
					L("p", zA, K(W(S)("rechnungswerk", "Bestimmt, welcher Tag „heute“ ist: Rechnungsdatum, Jahr der Rechnungsnummer, Fälligkeit und Zahlungsdatum. Automatisch nimmt die Zeitzone des Servers, ist dort keine eingestellt, Europe/Berlin.")), 1)
				], 512), [[C, v.value === "firma"]]),
				i(L("section", ej, [
					L("h3", null, K(W(S)("rechnungswerk", "Bankverbindung")), 1),
					L("label", tj, [L("span", null, K(W(S)("rechnungswerk", "Kontoinhaber")), 1), i(L("input", {
						"onUpdate:modelValue": t[14] ||= (e) => c.value.accountHolder = e,
						class: "rw-input",
						type: "text",
						maxlength: "70",
						placeholder: c.value.companyName ?? ""
					}, null, 8, nj), [[H, c.value.accountHolder]])]),
					L("p", rj, K(W(S)("rechnungswerk", "Leer lassen, wenn das Konto auf den Firmennamen läuft.")), 1),
					L("div", ij, [L("label", aj, [L("span", null, K(W(S)("rechnungswerk", "IBAN")), 1), i(L("input", {
						"onUpdate:modelValue": t[15] ||= (e) => c.value.iban = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, c.value.iban]])]), L("label", oj, [L("span", null, K(W(S)("rechnungswerk", "BIC")), 1), i(L("input", {
						"onUpdate:modelValue": t[16] ||= (e) => c.value.bic = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, c.value.bic]])])]),
					L("label", sj, [L("span", null, K(W(S)("rechnungswerk", "Bankname")), 1), i(L("input", {
						"onUpdate:modelValue": t[17] ||= (e) => c.value.bankName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, c.value.bankName]])]),
					V(W(nt), {
						type: "switch",
						modelValue: c.value.girocodeEnabled,
						disabled: !c.value.iban && !c.value.girocodeEnabled,
						"onUpdate:modelValue": t[18] ||= (e) => {
							c.value && (c.value.girocodeEnabled = e);
						}
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Girocode (Bezahl-QR-Code) auf Rechnungen anzeigen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					L("p", cj, K(W(S)("rechnungswerk", "Druckt einen EPC-QR-Code neben die Bankverbindung: Kunden scannen ihn mit der Banking-App, Empfänger, Betrag und Verwendungszweck sind vorausgefüllt. Erscheint nur auf Rechnungen zum Überweisen mit positivem Betrag, nicht auf Stornobelegen, Lastschrift- oder Bar-Rechnungen.")), 1),
					W(a) ? (k(), U(N, { key: 0 }, [
						L("h3", null, K(W(S)("rechnungswerk", "SEPA-Lastschrift")), 1),
						L("label", lj, [L("span", null, K(W(S)("rechnungswerk", "Gläubiger-ID")), 1), i(L("input", {
							"onUpdate:modelValue": t[19] ||= (e) => c.value.sepaCreditorId = e,
							class: "rw-input",
							type: "text",
							maxlength: "35",
							placeholder: W(S)("rechnungswerk", "z. B. DE98ZZZ09999999999")
						}, null, 8, uj), [[H, c.value.sepaCreditorId]])]),
						L("div", dj, [L("label", fj, [L("span", null, K(W(S)("rechnungswerk", "Vorabankündigung (Kalendertage)")), 1), i(L("input", {
							"onUpdate:modelValue": t[20] ||= (e) => c.value.sepaPrenoticeDays = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "60",
							step: "1"
						}, null, 512), [[
							H,
							c.value.sepaPrenoticeDays,
							void 0,
							{ number: !0 }
						]])]), L("label", pj, [L("span", null, K(W(S)("rechnungswerk", "Einreichungsvorlauf (Bankarbeitstage)")), 1), i(L("input", {
							"onUpdate:modelValue": t[21] ||= (e) => c.value.sepaLeadDays = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "10",
							step: "1"
						}, null, 512), [[
							H,
							c.value.sepaLeadDays,
							void 0,
							{ number: !0 }
						]])])]),
						L("p", mj, K(W(S)("rechnungswerk", "Eingezogen wird auf das Konto oben. Die Rechnung kündigt den Einzug an; 14 Tage sind die Regel, kürzer nur, wenn es mit dem Kunden vereinbart ist. Der Vorlauf gibt an, wie viele Bankarbeitstage vor dem Einzugsdatum die Datei bei der Bank sein muss.")), 1)
					], 64)) : B("", !0)
				], 512), [[C, v.value === "bank"]]),
				i(L("section", hj, [
					L("h3", null, K(W(S)("rechnungswerk", "Branding")), 1),
					L("div", gj, [L("span", null, K(W(S)("rechnungswerk", "Akzentfarbe")), 1), L("div", _j, [V(W(pE), {
						modelValue: O.value,
						advancedFields: "",
						"onUpdate:modelValue": ve
					}, {
						default: X(() => [L("button", {
							type: "button",
							class: "rw-accent__trigger",
							"aria-label": W(S)("rechnungswerk", "Akzentfarbe") + ": " + O.value.toUpperCase(),
							style: Rt(ge.value)
						}, K(O.value.toUpperCase()), 13, vj)]),
						_: 1
					}, 8, ["modelValue"]), c.value.accentColor ? (k(), q(W(J), {
						key: 0,
						variant: "tertiary",
						onClick: t[22] ||= (e) => c.value.accentColor = null
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Zurücksetzen")), 1)]),
						_: 1
					})) : B("", !0)])]),
					L("div", yj, [
						L("table", bj, [L("thead", null, [L("tr", { style: Rt(ge.value) }, [...t[58] ||= [
							L("th", null, "Beschreibung", -1),
							L("th", { class: "num" }, "Menge", -1),
							L("th", { class: "num" }, "Einzelpreis", -1),
							L("th", { class: "num" }, "Betrag", -1)
						]], 4)]), t[59] ||= L("tbody", null, [L("tr", null, [
							L("td", null, "Beratungsleistung"),
							L("td", { class: "num" }, "2"),
							L("td", { class: "num" }, "95,00 €"),
							L("td", { class: "num" }, "190,00 €")
						])], -1)]),
						L("p", xj, K(W(S)("rechnungswerk", "So erscheint die Kopfzeile der Positionstabelle auf der Rechnung.")), 1),
						_e.value ? (k(), U("p", Sj, K(W(S)("rechnungswerk", "Auf dieser Farbe wäre weiße Schrift zu blass, deshalb steht sie schwarz auf der Rechnung. Die Farbe selbst bleibt unverändert.")), 1)) : B("", !0)
					]),
					L("div", Cj, [
						L("span", null, K(W(S)("rechnungswerk", "Firmenlogo")), 1),
						L("div", wj, [c.value.logoFileId ? (k(), U("img", {
							key: 0,
							src: Le.value,
							alt: W(S)("rechnungswerk", "Firmenlogo"),
							class: "rw-logo__preview"
						}, null, 8, Tj)) : (k(), U("span", Ej, K(W(S)("rechnungswerk", "Kein Logo gewählt")), 1)), L("div", Dj, [V(W(J), {
							disabled: Ie.value,
							onClick: yt
						}, {
							default: X(() => [F(K(c.value.logoFileId ? W(S)("rechnungswerk", "Logo ändern") : W(S)("rechnungswerk", "Logo wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]), c.value.logoFileId ? (k(), q(W(J), {
							key: 0,
							variant: "tertiary",
							disabled: Ie.value,
							onClick: xt
						}, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0)])]),
						L("p", Oj, K(W(S)("rechnungswerk", "Wird oben auf der Rechnung angezeigt. PNG, JPEG oder GIF.")), 1)
					]),
					L("div", kj, [
						L("span", null, K(W(S)("rechnungswerk", "Position des Logos")), 1),
						(k(), U(N, null, Y(l, (e) => V(W(nt), {
							key: e.value,
							type: "radio",
							name: "rw-logo-position",
							value: e.value,
							modelValue: c.value.logoPosition,
							"onUpdate:modelValue": t[23] ||= (e) => {
								c.value && (c.value.logoPosition = e);
							}
						}, {
							default: X(() => [F(K(e.label), 1)]),
							_: 2
						}, 1032, ["value", "modelValue"])), 64)),
						L("p", Aj, K(W(S)("rechnungswerk", "Ohne Logo steht an dieser Stelle der Firmenname.")), 1)
					]),
					L("div", jj, [
						L("span", null, K(W(S)("rechnungswerk", "Angaben im Infoblock")), 1),
						(k(!0), U(N, null, Y(W(d), (e) => (k(), q(W(nt), {
							key: e.value,
							modelValue: !c.value.infoHidden.includes(e.value),
							"onUpdate:modelValue": (t) => function(e, t) {
								c.value && (c.value.infoHidden = mE(c.value.infoHidden, e, t));
							}(e.value, t)
						}, {
							default: X(() => [F(K(e.label), 1)]),
							_: 2
						}, 1032, ["modelValue", "onUpdate:modelValue"]))), 128)),
						L("p", Mj, K(W(S)("rechnungswerk", "Eingeschaltete Angaben erscheinen rechts neben der Anschrift, wenn sie auf der Rechnung ausgefüllt sind. Rechnungsnummer, Datum, Leistungszeitraum und Fälligkeit stehen immer dort. Die USt-IdNr. des Kunden erscheint bei innergemeinschaftlichen Lieferungen und Reverse Charge, wo sie Pflicht ist. In der E-Rechnung bleiben alle Angaben enthalten.")), 1)
					]),
					L("label", Nj, [L("span", null, K(W(S)("rechnungswerk", "Zusätzlicher Text im Fuß")), 1), i(L("textarea", {
						"onUpdate:modelValue": t[24] ||= (e) => c.value.footerText = e,
						class: "rw-input",
						rows: "2",
						maxlength: "300",
						placeholder: W(S)("rechnungswerk", "z. B. Vorstand: Erika Muster (Vorsitzende), Max Beispiel")
					}, null, 8, Pj), [[H, c.value.footerText]])]),
					L("p", Fj, K(W(S)("rechnungswerk", "Erscheint unter den Firmenangaben im Fuß jeder Seite, etwa für den Vorstand eines Vereins oder den Vorsitz des Aufsichtsrats.")), 1)
				], 512), [[C, v.value === "branding"]]),
				i(L("section", Ij, [
					L("h3", null, K(W(S)("rechnungswerk", "Rechnungsnummer")), 1),
					L("label", Lj, [L("span", null, K(W(S)("rechnungswerk", "Format")), 1), i(L("input", {
						"onUpdate:modelValue": t[25] ||= (e) => c.value.numberFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, c.value.numberFormat]])]),
					L("p", Rj, [
						F(K(W(S)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[60] ||= L("br", null, null, -1),
						F(" " + K(W(S)("rechnungswerk", "Vorschau: {preview}", { preview: P.value })), 1)
					]),
					L("label", zj, [L("span", null, K(W(S)("rechnungswerk", "Nächste Rechnungsnummer")), 1), i(L("input", {
						"onUpdate:modelValue": t[26] ||= (e) => he.value = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1"
					}, null, 512), [[
						H,
						he.value,
						void 0,
						{ number: !0 }
					]])]),
					L("p", eM, K(W(S)("rechnungswerk", "Die laufende Nummer der nächsten Rechnung. Zum Einstieg in eine bestehende Nummernfolge hier den gewünschten Wert setzen. Nummern lassen sich nur vorwärts setzen, nie unter eine bereits vergebene.")), 1),
					L("div", tM, [
						L("span", null, K(W(S)("rechnungswerk", "Nummernkreis")), 1),
						V(W(nt), {
							type: "radio",
							name: "rw-reset-mode",
							value: "yearly",
							modelValue: c.value.numberResetMode,
							"onUpdate:modelValue": pt
						}, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						V(W(nt), {
							type: "radio",
							name: "rw-reset-mode",
							value: "continuous",
							modelValue: c.value.numberResetMode,
							"onUpdate:modelValue": pt
						}, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					L("p", nM, K(W(S)("rechnungswerk", "Bei „Jährlich zurücksetzen“ muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten, sonst entstehen doppelte Rechnungsnummern. „Fortlaufend“ kommt ohne Jahr aus.")), 1)
				], 512), [[C, v.value === "rechnungsnummer"]]),
				i(L("section", rM, [
					L("h3", null, K(W(S)("rechnungswerk", "Angebotsnummer")), 1),
					L("label", iM, [L("span", null, K(W(S)("rechnungswerk", "Format")), 1), i(L("input", {
						"onUpdate:modelValue": t[27] ||= (e) => c.value.quoteNumberFormat = e,
						class: "rw-input",
						type: "text",
						placeholder: "AN-{YYYY}-{####}"
					}, null, 512), [[H, c.value.quoteNumberFormat]])]),
					L("p", aM, [
						F(K(W(S)("rechnungswerk", "Eigener, von den Rechnungen unabhängiger Nummernkreis. Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[61] ||= L("br", null, null, -1),
						F(" " + K(W(S)("rechnungswerk", "Vorschau: {preview}", { preview: tt.value })), 1)
					]),
					L("div", oM, [
						L("span", null, K(W(S)("rechnungswerk", "Nummernkreis")), 1),
						V(W(nt), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "yearly",
							modelValue: c.value.quoteNumberResetMode,
							"onUpdate:modelValue": ht
						}, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						V(W(nt), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "continuous",
							modelValue: c.value.quoteNumberResetMode,
							"onUpdate:modelValue": ht
						}, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					L("p", sM, K(W(S)("rechnungswerk", "Angebote haben keine gesetzliche Nummernkreis-Pflicht; Lücken sind erlaubt. Bei „Jährlich zurücksetzen“ muss das Format dennoch eine Jahreskomponente enthalten.")), 1)
				], 512), [[C, v.value === "angebotsnummer"]]),
				i(L("section", cM, [
					L("h3", null, K(W(S)("rechnungswerk", "PDF-Dateiname")), 1),
					L("label", lM, [L("span", null, K(W(S)("rechnungswerk", "Schema")), 1), i(L("input", {
						"onUpdate:modelValue": t[28] ||= (e) => c.value.fileNameFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, c.value.fileNameFormat]])]),
					L("p", uM, [
						F(K(W(S)("rechnungswerk", "Gilt für Download, Kundenmail und DATEV-Mail. Platzhalter: {nummer} Rechnungsnummer, {YYYY}/{MM}/{DD} Rechnungsdatum, {kunde} Kundenname, {typ} Rechnung/Storno. {nummer} ist Pflicht.")) + " ", 1),
						t[62] ||= L("br", null, null, -1),
						F(" " + K(W(S)("rechnungswerk", "Vorschau: {preview}", { preview: rt.value })), 1)
					])
				], 512), [[C, v.value === "dateiname"]]),
				i(L("section", dM, [
					L("h3", null, K(W(S)("rechnungswerk", "Steuer")), 1),
					V(W(nt), {
						type: "switch",
						modelValue: c.value.smallBusiness,
						"onUpdate:modelValue": ct
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Kleinunternehmer nach §19 UStG (kein USt-Ausweis)")), 1)]),
						_: 1
					}, 8, ["modelValue"]),
					c.value.smallBusiness ? (k(), U("label", fM, [
						L("span", null, K(W(S)("rechnungswerk", "Hinweistext auf der Rechnung (§ 19 UStG)")), 1),
						i(L("textarea", {
							"onUpdate:modelValue": t[29] ||= (e) => c.value.smallBusinessNote = e,
							class: "rw-input",
							rows: "2",
							placeholder: W(oh)
						}, null, 8, pM), [[H, c.value.smallBusinessNote]]),
						L("span", mM, K(W(S)("rechnungswerk", "Erscheint bei aktiviertem Kleinunternehmer-Status auf der Rechnung. Leer lassen für den Standardtext.")), 1)
					])) : B("", !0),
					c.value.smallBusiness ? B("", !0) : (k(), U("label", hM, [L("span", null, K(W(S)("rechnungswerk", "Standard-USt-Satz")), 1), i(L("select", {
						"onUpdate:modelValue": t[30] ||= (e) => c.value.defaultTaxRateBp = e,
						class: "rw-input"
					}, [(k(!0), U(N, null, Y(W(n).rateOptions(c.value.defaultTaxRateBp), (e) => (k(), U("option", {
						key: e.rateBp,
						value: e.rateBp
					}, K(W(sp)(e.rateBp)), 9, gM))), 128))], 512), [[
						ae,
						c.value.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])),
					L("div", _M, [
						L("span", null, K(W(S)("rechnungswerk", "Steuersätze")), 1),
						(k(!0), U(N, null, Y(s.value, (e, t) => (k(), U("div", {
							key: t,
							class: "rw-taxrate-row"
						}, [
							i(L("input", {
								"onUpdate:modelValue": (t) => e.percentInput = t,
								class: "rw-input",
								type: "text",
								inputmode: "decimal",
								"aria-label": W(S)("rechnungswerk", "Satz in Prozent, Zeile {n}", { n: t + 1 })
							}, null, 8, vM), [[H, e.percentInput]]),
							i(L("input", {
								"onUpdate:modelValue": (t) => e.label = t,
								class: "rw-input",
								type: "text",
								maxlength: "80",
								placeholder: W(S)("rechnungswerk", "Beschriftung für die Steuerzeile (optional)")
							}, null, 8, yM), [[H, e.label]]),
							V(W(J), {
								variant: "tertiary",
								disabled: s.value.length <= 1,
								"aria-label": W(S)("rechnungswerk", "Satz entfernen"),
								onClick: (e) => s.value.splice(t, 1)
							}, {
								icon: X(() => [V(Tg, { size: 20 })]),
								_: 1
							}, 8, [
								"disabled",
								"aria-label",
								"onClick"
							])
						]))), 128)),
						V(W(J), {
							variant: "tertiary",
							onClick: t[31] ||= (e) => s.value.push({
								percentInput: "",
								label: ""
							})
						}, {
							icon: X(() => [V(yp, { size: 20 })]),
							default: X(() => [F(" " + K(W(S)("rechnungswerk", "Satz hinzufügen")), 1)]),
							_: 1
						}),
						L("span", bM, K(W(S)("rechnungswerk", "Satz in Prozent mit einer Nachkommastelle, z. B. 7,8. Die Beschriftung erscheint in der Steuerzeile des Belegs und in der E-Rechnung.")), 1)
					]),
					L("label", xM, [L("span", null, K(W(S)("rechnungswerk", "Vorbelegung Befreiungsgrund (steuerfrei Inland)")), 1), i(L("input", {
						"onUpdate:modelValue": t[32] ||= (e) => c.value.exemptDomesticReasonDefault = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						placeholder: W(S)("rechnungswerk", "Steuerfrei nach § 4 Nr. 12 Buchst. a UStG")
					}, null, 8, SM), [[H, c.value.exemptDomesticReasonDefault]])])
				], 512), [[C, v.value === "steuer"]]),
				i(L("section", CM, [
					L("h3", null, K(W(S)("rechnungswerk", "Zahlung")), 1),
					L("label", wM, [L("span", null, K(W(S)("rechnungswerk", "Standard-Zahlungsziel (Tage)")), 1), i(L("input", {
						"onUpdate:modelValue": t[33] ||= (e) => c.value.defaultPaymentTermDays = e,
						class: "rw-input",
						type: "number",
						min: "0",
						step: "1",
						placeholder: "14"
					}, null, 512), [[
						H,
						c.value.defaultPaymentTermDays,
						void 0,
						{ number: !0 }
					]])]),
					L("p", TM, K(W(S)("rechnungswerk", "Wird bei neuen Rechnungen als Zahlungsziel vorbelegt. Leer lassen für kein Standardziel.")), 1)
				], 512), [[C, v.value === "zahlung"]]),
				i(L("section", EM, [
					L("h3", null, K(W(S)("rechnungswerk", "Versand")), 1),
					L("label", DM, [L("span", null, K(W(S)("rechnungswerk", "DATEV-Upload-Mail")), 1), i(L("input", {
						"onUpdate:modelValue": t[34] ||= (e) => c.value.datevUploadMail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[H, c.value.datevUploadMail]])]),
					V(W(nt), {
						type: "switch",
						modelValue: c.value.datevAutoSend,
						disabled: !c.value.datevUploadMail,
						"onUpdate:modelValue": ut
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "E-Rechnung beim Festschreiben automatisch an DATEV senden")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					L("p", OM, K(W(S)("rechnungswerk", "Sendet bei jedem Festschreiben automatisch eine E-Mail mit der ZUGFeRD-PDF an die DATEV-Upload-Mail.")), 1),
					L("div", kM, [L("label", AM, [L("span", null, K(W(S)("rechnungswerk", "Absender-Name")), 1), i(L("input", {
						"onUpdate:modelValue": t[35] ||= (e) => c.value.smtpFromName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, c.value.smtpFromName]])]), L("label", jM, [L("span", null, K(W(S)("rechnungswerk", "Absender-E-Mail")), 1), i(L("input", {
						"onUpdate:modelValue": t[36] ||= (e) => c.value.smtpFromEmail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[H, c.value.smtpFromEmail]])])])
				], 512), [[C, v.value === "versand"]]),
				i(L("section", MM, [
					L("h3", null, K(W(S)("rechnungswerk", "Ablage in Nextcloud")), 1),
					L("div", NM, [L("span", null, K(W(S)("rechnungswerk", "Zielordner")), 1), L("div", PM, [
						b.value ? (k(), U("span", FM, K(b.value), 1)) : (k(), U("span", IM, K(W(S)("rechnungswerk", "Kein Ordner gewählt")), 1)),
						V(W(J), {
							disabled: te.value,
							onClick: _t
						}, {
							default: X(() => [F(K(b.value ? W(S)("rechnungswerk", "Ordner ändern") : W(S)("rechnungswerk", "Ordner wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						b.value ? (k(), q(W(J), {
							key: 2,
							variant: "tertiary",
							disabled: te.value,
							onClick: vt
						}, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0)
					])]),
					V(W(nt), {
						type: "switch",
						modelValue: c.value.archiveEnabled,
						disabled: !c.value.archiveFolderId,
						"onUpdate:modelValue": dt
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "ZUGFeRD-PDF beim Festschreiben automatisch im Zielordner ablegen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					L("label", LM, [L("span", null, K(W(S)("rechnungswerk", "Unterordner (optional)")), 1), i(L("input", {
						"onUpdate:modelValue": t[37] ||= (e) => c.value.archiveSubfolder = e,
						class: "rw-input",
						type: "text",
						placeholder: W(S)("rechnungswerk", "z. B. {YYYY}")
					}, null, 8, RM), [[H, c.value.archiveSubfolder]])]),
					L("p", zM, [
						F(K(W(S)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {MM} Monat, {DD} Tag (Rechnungsdatum). Unterordner werden bei Bedarf angelegt. Vorhandene Dateien werden nie überschrieben.")) + " ", 1),
						t[63] ||= L("br", null, null, -1),
						F(" " + K(W(S)("rechnungswerk", "Komfort-Ablage für den Team-Zugriff. Kein revisionssicheres Archiv, die GoBD-Archivierung erfolgt über DATEV bzw. Steuerberater.")), 1)
					])
				], 512), [[C, v.value === "ablage"]]),
				i(L("section", eN, [
					L("h3", null, K(W(S)("rechnungswerk", "Eigenes SMTP-Konto (optional)")), 1),
					L("p", tN, K(W(S)("rechnungswerk", "Ohne eigenes Konto wird der globale Nextcloud-Mailserver genutzt. Mit eigenem Konto gehen Rechnungs-Mails über diesen Server – nutze ein Konto, das die Absenderadresse besitzt (SPF/DMARC).")), 1),
					L("div", nN, [
						L("label", rN, [L("span", null, K(W(S)("rechnungswerk", "Server (Host)")), 1), i(L("input", {
							"onUpdate:modelValue": t[38] ||= (e) => c.value.smtpHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "smtp.example.com"
						}, null, 512), [[H, c.value.smtpHost]])]),
						L("label", iN, [L("span", null, K(W(S)("rechnungswerk", "Port")), 1), i(L("input", {
							"onUpdate:modelValue": t[39] ||= (e) => c.value.smtpPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "587"
						}, null, 512), [[
							H,
							c.value.smtpPort,
							void 0,
							{ number: !0 }
						]])]),
						L("label", aN, [L("span", null, K(W(S)("rechnungswerk", "Verschlüsselung")), 1), i(L("select", {
							"onUpdate:modelValue": t[40] ||= (e) => c.value.smtpSecurity = e,
							class: "rw-input"
						}, [
							t[64] ||= L("option", { value: "starttls" }, "STARTTLS", -1),
							t[65] ||= L("option", { value: "ssl" }, "SSL/TLS", -1),
							L("option", oN, K(W(S)("rechnungswerk", "Keine")), 1)
						], 512), [[ae, c.value.smtpSecurity]])])
					]),
					L("div", sN, [L("label", cN, [L("span", null, K(W(S)("rechnungswerk", "Benutzer")), 1), i(L("input", {
						"onUpdate:modelValue": t[41] ||= (e) => c.value.smtpUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, c.value.smtpUser]])]), L("label", lN, [L("span", null, K(W(S)("rechnungswerk", "Passwort")), 1), i(L("input", {
						"onUpdate:modelValue": t[42] ||= (e) => Ee.value = e,
						class: "rw-input",
						type: "password",
						placeholder: c.value.smtpPasswordSet ? W(S)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, uN), [[H, Ee.value]])])]),
					L("div", dN, [V(W(J), {
						disabled: !c.value.smtpHost || Pe.value,
						onClick: Ct
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Verbindung testen")), 1)]),
						_: 1
					}, 8, ["disabled"]), Fe.value ? (k(), U("span", {
						key: 0,
						class: R(["smtp-test__result", j.value ? "rw-ok" : "rw-err"])
					}, K(Fe.value), 3)) : B("", !0)])
				], 512), [[C, v.value === "smtp"]]),
				i(L("section", fN, [
					L("h3", null, K(W(S)("rechnungswerk", "DATEV-Rückmeldung (IMAP, optional)")), 1),
					L("p", pN, K(W(S)("rechnungswerk", "DATEV bestätigt hochgeladene Belege per Antwort-Mail an die Absenderadresse. Mit diesem IMAP-Konto wird das Postfach periodisch geprüft und der Status (gesendet → bestätigt) automatisch gesetzt. In der Regel dasselbe Postfach wie der SMTP-Absender.")), 1),
					L("div", mN, [
						L("label", hN, [L("span", null, K(W(S)("rechnungswerk", "Server (Host)")), 1), i(L("input", {
							"onUpdate:modelValue": t[43] ||= (e) => c.value.imapHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "imap.example.com"
						}, null, 512), [[H, c.value.imapHost]])]),
						L("label", gN, [L("span", null, K(W(S)("rechnungswerk", "Port")), 1), i(L("input", {
							"onUpdate:modelValue": t[44] ||= (e) => c.value.imapPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "993"
						}, null, 512), [[
							H,
							c.value.imapPort,
							void 0,
							{ number: !0 }
						]])]),
						L("label", _N, [L("span", null, K(W(S)("rechnungswerk", "Verschlüsselung")), 1), i(L("select", {
							"onUpdate:modelValue": t[45] ||= (e) => c.value.imapSecurity = e,
							class: "rw-input"
						}, [...t[66] ||= [
							L("option", { value: "ssl" }, "SSL/TLS", -1),
							L("option", { value: "starttls" }, "STARTTLS", -1),
							L("option", { value: "tls" }, "TLS", -1)
						]], 512), [[ae, c.value.imapSecurity]])])
					]),
					L("div", vN, [L("label", yN, [L("span", null, K(W(S)("rechnungswerk", "Benutzer")), 1), i(L("input", {
						"onUpdate:modelValue": t[46] ||= (e) => c.value.imapUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[H, c.value.imapUser]])]), L("label", bN, [L("span", null, K(W(S)("rechnungswerk", "Passwort")), 1), i(L("input", {
						"onUpdate:modelValue": t[47] ||= (e) => De.value = e,
						class: "rw-input",
						type: "password",
						placeholder: c.value.imapPasswordSet ? W(S)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, xN), [[H, De.value]])])]),
					V(W(nt), {
						modelValue: c.value.imapCleanup,
						disabled: !c.value.imapHost,
						"onUpdate:modelValue": t[48] ||= (e) => c.value.imapCleanup = e
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Bestätigte DATEV-Quittungen nach Verarbeitung in den Papierkorb verschieben (nur eigene, bestätigte Mails)")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"])
				], 512), [[C, v.value === "datev"]]),
				i(L("section", SN, [
					L("h3", null, K(W(S)("rechnungswerk", "Standardtexte")), 1),
					L("p", CN, K(W(S)("rechnungswerk", "Anrede-, Einleitungs- und Schlusstexte werden jetzt als Textbausteine verwaltet – getrennt für Rechnungen und Angebote, mit mehreren Vorlagen je Textbereich.")), 1),
					V(W(J), { onClick: y }, {
						icon: X(() => [V(fs, { size: 20 })]),
						default: X(() => [F(" " + K(W(S)("rechnungswerk", "Textbausteine verwalten")), 1)]),
						_: 1
					})
				], 512), [[C, v.value === "texte"]]),
				i(L("section", wN, [
					L("h3", null, K(W(S)("rechnungswerk", "Zugriff & Administration")), 1),
					L("p", TN, K(W(S)("rechnungswerk", "Lege fest, wer RechnungsWerk nutzen darf. Nextcloud-Server-Administratoren sind immer Admin.")), 1),
					L("div", EN, [
						L("span", DN, K(W(S)("rechnungswerk", "App-Administratoren")), 1),
						L("p", ON, K(W(S)("rechnungswerk", "Dürfen Firmendaten, Nummernkreis, DATEV und den Zugriff festlegen.")), 1),
						V(W(ln), {
							modelValue: ye.value,
							"onUpdate:modelValue": t[49] ||= (e) => ye.value = e,
							options: xe.value,
							loading: Se.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: W(S)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: ot
						}, {
							"no-options": X(() => [F(K(Re.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					]),
					L("div", kN, [
						L("span", AN, K(W(S)("rechnungswerk", "Berechtigte Nutzer")), 1),
						L("p", jN, K(W(S)("rechnungswerk", "Dürfen Rechnungen anlegen, sehen, herunterladen und versenden.")), 1),
						V(W(ln), {
							modelValue: be.value,
							"onUpdate:modelValue": t[50] ||= (e) => be.value = e,
							options: xe.value,
							loading: Se.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: W(S)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: ot
						}, {
							"no-options": X(() => [F(K(Re.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					])
				], 512), [[C, v.value === "zugriff"]]),
				i(L("section", MN, [L("h3", null, K(W(S)("rechnungswerk", "WerkPlus")), 1), V(nA)], 512), [[C, v.value === "werkplus"]]),
				i(L("section", NN, [L("h3", null, K(W(S)("rechnungswerk", "API-Schlüssel")), 1), V(IO)], 512), [[C, v.value === "apikeys"]]),
				o("mcp") ? i((k(), U("section", PN, [L("h3", null, K(W(S)("rechnungswerk", "KI-Zugriff über MCP")), 1), V(xk)], 512)), [[C, v.value === "mcp"]]) : B("", !0),
				i(L("div", FN, [V(W(J), {
					variant: "primary",
					disabled: W(n).saving || Ce.value,
					onClick: St
				}, {
					icon: X(() => [V(bC, { size: 20 })]),
					default: X(() => [F(" " + K(W(S)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])], 512), [[C, ![
					"firmen",
					"werkplus",
					"mcp"
				].includes(v.value)]])
			])])) : B("", !0),
			V(Tl, {
				open: w.value,
				name: W(S)("rechnungswerk", "Kleinunternehmer §19 aktivieren"),
				message: W(S)("rechnungswerk", "Damit werden künftige Rechnungen ohne Umsatzsteuer ausgewiesen (§19 UStG). Bestehende festgeschriebene Rechnungen bleiben unverändert. Fortfahren?"),
				confirmLabel: W(S)("rechnungswerk", "Aktivieren"),
				onClose: t[51] ||= (e) => w.value = !1,
				onConfirm: lt
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			V(Tl, {
				open: T.value,
				name: W(S)("rechnungswerk", "Automatischen DATEV-Versand aktivieren"),
				message: W(S)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben automatisch eine E-Mail mit der E-Rechnung an die hinterlegte DATEV-Upload-Mail gesendet. Fortfahren?"),
				confirmLabel: W(S)("rechnungswerk", "Aktivieren"),
				onClose: t[52] ||= (e) => T.value = !1,
				onConfirm: I
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			V(Tl, {
				open: oe.value,
				name: W(S)("rechnungswerk", "Automatische Ablage aktivieren"),
				message: W(S)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben die ZUGFeRD-PDF automatisch im gewählten Ordner abgelegt. Alle Personen mit Zugriff auf den Ordner können die Rechnungen sehen. Fortfahren?"),
				confirmLabel: W(S)("rechnungswerk", "Aktivieren"),
				onClose: t[53] ||= (e) => oe.value = !1,
				onConfirm: ft
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			V(Tl, {
				open: se.value,
				name: W(S)("rechnungswerk", "Nummernkreis auf „Fortlaufend“ stellen"),
				message: W(S)("rechnungswerk", "Der Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Der Modus wirkt sich auf alle künftig festgeschriebenen Rechnungen aus. Fortfahren?"),
				confirmLabel: W(S)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[54] ||= (e) => se.value = !1,
				onConfirm: mt
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			V(Tl, {
				open: ce.value,
				name: W(S)("rechnungswerk", "Angebots-Nummernkreis auf „Fortlaufend“ stellen"),
				message: W(S)("rechnungswerk", "Der Angebots-Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Fortfahren?"),
				confirmLabel: W(S)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[55] ||= (e) => ce.value = !1,
				onConfirm: gt
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			V(Tl, {
				open: Ne.value !== null,
				name: W(S)("rechnungswerk", "Ungespeicherte Änderungen"),
				message: W(S)("rechnungswerk", "Deine Änderungen sind noch nicht gespeichert. Wenn du die Firma wechselst, gehen sie verloren."),
				confirmLabel: W(S)("rechnungswerk", "Wechseln"),
				onClose: t[56] ||= (e) => Ne.value = null,
				onConfirm: t[57] ||= (e) => Ne.value !== null && A(Ne.value, !0)
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-18663ba3"]]), 
// src/views/AuditView.vue?vue&type=script&setup=true&lang.ts
LN = { class: "rw-view" }, RN = { class: "rw-view__head" }, zN = { class: "rw-view__actions" }, eP = ["placeholder", "aria-label"], tP = { class: "rw-hint" }, nP = {
	key: 2,
	class: "rw-table-wrap"
}, rP = { class: "rw-table" }, iP = { class: "rw-muted" }, aP = 50, oP = /*@__PURE__*/ G({
	__name: "AuditView",
	setup(e) {
		let t = M([]), n = M(""), r = M(!1), a = M(!1), o = M(!1), s = M(""), c = 0;
		async function l(e) {
			let i = ++c;
			r.value = !0, s.value = "";
			try {
				let r = await yy(n.value.trim(), aP, e);
				if (i !== c) return;
				let a = new Set(t.value.map((e) => e.id));
				t.value = e === 0 ? r : [...t.value, ...r.filter((e) => !a.has(e.id))], o.value = r.length === aP;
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
		return E(n, () => {
			clearTimeout(d), d = setTimeout(() => l(0), 300);
		}), at(() => l(0)), (e, c) => {
			let l = p("router-link");
			return k(), U("div", LN, [
				L("div", RN, [L("h2", null, K(W(S)("rechnungswerk", "Protokoll")), 1), L("div", zN, [i(L("input", {
					"onUpdate:modelValue": c[0] ||= (e) => n.value = e,
					class: "rw-input",
					type: "search",
					placeholder: W(S)("rechnungswerk", "Nach Nummer filtern"),
					"aria-label": W(S)("rechnungswerk", "Nach Nummer filtern")
				}, null, 8, eP), [[H, n.value]])])]),
				L("p", tP, K(W(S)("rechnungswerk", "Wer was an Rechnungen und Angeboten getan hat, auch über API-Schlüssel. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1),
				s.value ? (k(), q(W(Q), {
					key: 0,
					type: "error",
					text: s.value
				}, null, 8, ["text"])) : B("", !0),
				a.value && t.value.length === 0 && !s.value ? (k(), q(W(xe), {
					key: 1,
					name: W(S)("rechnungswerk", "Keine Einträge")
				}, {
					icon: X(() => [V(nc, { size: 20 })]),
					_: 1
				}, 8, ["name"])) : t.value.length > 0 ? (k(), U("div", nP, [L("table", rP, [L("thead", null, [L("tr", null, [
					L("th", null, K(W(S)("rechnungswerk", "Zeitpunkt")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Beleg")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Vorgang")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Durch")), 1)
				])]), L("tbody", null, [(k(!0), U(N, null, Y(t.value, (e) => (k(), U("tr", { key: e.id }, [
					L("td", iP, K(W(Cy)(e.createdAt)), 1),
					L("td", null, [e.documentExists && e.documentType !== "recurring_template" ? (k(), q(l, {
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
						default: X(() => [F(K(W(Sy)(e)), 1)]),
						_: 2
					}, 1032, ["to"])) : (k(), U(N, { key: 1 }, [F(K(W(Sy)(e)), 1)], 64))]),
					L("td", null, K(W(by)(e.action)), 1),
					L("td", null, K(W(xy)(e)), 1)
				]))), 128))])])])) : B("", !0),
				o.value ? (k(), q(W(J), {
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
}), 
// node_modules/vue-material-design-icons/ChevronDown.vue
sP = {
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
}, cP = ["aria-hidden", "aria-label"], lP = [
	"fill",
	"width",
	"height"
], uP = { key: 0 }, dP = /*#__PURE__*/ Z(sP, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chevron-down-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", uP, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z" }, null, -1)], 8, lP))], 16, cP);
}]]), 
// node_modules/vue-material-design-icons/ChevronUp.vue
fP = {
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
}, pP = ["aria-hidden", "aria-label"], mP = [
	"fill",
	"width",
	"height"
], hP = { key: 0 }, gP = /*#__PURE__*/ Z(fP, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon chevron-up-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", hP, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, mP))], 16, pP);
}]]), 
// node_modules/vue-material-design-icons/BankCheck.vue
_P = {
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
}, vP = ["aria-hidden", "aria-label"], yP = [
	"fill",
	"width",
	"height"
], bP = { key: 0 }, xP = /*#__PURE__*/ Z(_P, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon bank-check-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", bP, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M17.8 21.2L15 18.2L16.2 17L17.8 18.6L21.4 15L22.6 16.4L17.8 21.2M13 10H10V17H12.1C12.2 16.2 12.6 15.4 13 14.7V10M16 10V12.3C16.6 12.1 17.3 12 18 12C18.3 12 18.7 12 19 12.1V10H16M12.1 19H2V22H13.5C12.8 21.2 12.3 20.1 12.1 19M21 6L11.5 1L2 6V8H21V6M7 17V10H4V17H7Z" }, null, -1)], 8, yP))], 16, vP);
}]]), 
// node_modules/vue-material-design-icons/DeleteOutline.vue
SP = {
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
}, CP = ["aria-hidden", "aria-label"], wP = [
	"fill",
	"width",
	"height"
], TP = { key: 0 }, EP = /*#__PURE__*/ Z(SP, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon delete-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", TP, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z" }, null, -1)], 8, wP))], 16, CP);
}]]), 
// src/views/SepaBatchesView.vue?vue&type=script&setup=true&lang.ts
DP = { class: "rw-view" }, OP = { class: "rw-view__head" }, kP = { class: "rw-skipped" }, AP = { class: "rw-section" }, jP = { class: "rw-toolbar" }, MP = ["aria-label"], NP = [
	"data-scheme",
	"aria-pressed",
	"onClick"
], PP = { class: "rw-field rw-until-field" }, FP = { class: "rw-hint" }, IP = {
	key: 1,
	class: "rw-hint"
}, LP = {
	key: 2,
	class: "rw-table-wrap"
}, RP = { class: "rw-table" }, zP = { class: "rw-col-check" }, eF = { class: "hidden-visually" }, tF = { class: "num" }, nF = { class: "rw-due" }, rF = { class: "rw-col-check" }, iF = [
	"checked",
	"disabled",
	"aria-label",
	"onChange"
], aF = { class: "rw-nowrap" }, oF = { class: "rw-nowrap" }, sF = {
	key: 0,
	class: "rw-subline"
}, cF = { class: "rw-nowrap" }, lF = { class: "rw-nowrap" }, uF = ["title"], dF = { class: "hidden-visually" }, fF = { class: "num" }, pF = { class: "rw-due-actions" }, mF = { class: "rw-chip rw-chip--sum rw-due-sum" }, hF = {
	key: 0,
	class: "rw-section"
}, gF = { class: "rw-hint" }, _F = { class: "rw-table-wrap" }, vF = { class: "rw-table" }, yF = { class: "num" }, bF = { class: "rw-problems" }, xF = { class: "rw-nowrap" }, SF = { class: "rw-nowrap" }, CF = { class: "rw-nowrap" }, wF = { class: "rw-problem-reason" }, TF = { class: "num" }, EF = { class: "rw-section" }, DF = {
	key: 0,
	class: "rw-hint"
}, OF = {
	key: 1,
	class: "rw-table-wrap"
}, kF = { class: "rw-table" }, AF = { class: "num" }, jF = { class: "num" }, MF = { class: "rw-batches" }, NF = { class: "rw-batch" }, PF = { class: "rw-nowrap" }, FF = { class: "rw-subline" }, IF = { class: "rw-nowrap" }, LF = { class: "num" }, RF = { class: "num" }, zF = {
	key: 0,
	class: "rw-subline"
}, eI = { class: "rw-col-actions" }, tI = { class: "rw-actions" }, nI = {
	key: 0,
	class: "rw-batch-items"
}, rI = { colspan: "7" }, iI = {
	key: 1,
	class: "rw-table rw-table--nested"
}, aI = { class: "num" }, oI = { class: "rw-nowrap" }, sI = { class: "rw-nowrap" }, cI = { class: "num" }, lI = { class: "rw-subline" }, uI = { class: "rw-col-actions" }, 
// src/views/SepaBatchesView.vue
dI = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "SepaBatchesView",
	setup(e) {
		let t = ["CORE", "B2B"], n = bf(), r = yf(), a = x(() => r.info?.canEdit === !0), o = M(null), s = M([]), c = M("CORE"), l = M(""), u = M(/* @__PURE__ */ new Set()), d = M(!1), m = M(!1), h = M(""), g = M(""), _ = M([]), v = M(null), ee = x(() => (o.value?.items ?? []).filter((e) => e.problem === null && e.scheme === c.value)), y = x(() => (o.value?.items ?? []).filter((e) => e.problem !== null)), b = M(null), te = M([]), ne = M(!1), re = M(null), ie = x(() => ee.value.filter((e) => u.value.has(e.invoiceId)).map((e) => e.invoiceId)), C = x(() => ee.value.filter((e) => u.value.has(e.invoiceId)).reduce((e, t) => e + t.totalCents, 0));
		function w(e) {
			return e === "B2B" ? S("rechnungswerk", "Firmenlastschrift") : S("rechnungswerk", "Basislastschrift");
		}
		let T = S2;
		function ae(e) {
			return e.status === "submitted" && e.submittedAt !== null ? S("rechnungswerk", "am {date} von {user}", {
				date: C2(e.submittedAt),
				user: e.submittedByName ?? e.submittedBy ?? "—"
			}) : e.status === "discarded" && e.discardedAt !== null ? S("rechnungswerk", "am {date} von {user}", {
				date: C2(e.discardedAt),
				user: e.discardedByName ?? e.discardedBy ?? "—"
			}) : "";
		}
		async function oe(e) {
			ne.value = !0;
			try {
				let t = (await cy(e)).items;
				b.value === e && (te.value = t);
			} catch (t) {
				b.value === e && (ce(t, S("rechnungswerk", "Laden fehlgeschlagen")), te.value = []);
			} finally {
				b.value === e && (ne.value = !1);
			}
		}
		async function E(e) {
			b.value === e.id ? b.value = null : (b.value = e.id, await oe(e.id));
		}
		async function se(e) {
			let t = re.value;
			if (re.value = null, t !== null) {
				m.value = !0, h.value = "", g.value = "";
				try {
					g.value = await my(t.invoiceId, t.number, e);
				} catch (e) {
					ce(e, S("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					m.value = !1;
				}
				await he();
			}
		}
		function ce(e, t) {
			h.value = e.message ?? t;
		}
		async function le() {
			d.value = !0;
			try {
				let e = await oy(l.value);
				o.value = e, l.value = e.until, u.value = new Set(e.items.filter((e) => e.problem === null).map((e) => e.invoiceId));
			} catch (e) {
				ce(e, S("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				d.value = !1;
			}
		}
		async function ue() {
			try {
				s.value = await sy();
			} catch (e) {
				ce(e, S("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}
		let de = x(() => {
			switch (v.value?.kind) {
				case "submit": return S("rechnungswerk", "Als eingereicht markieren");
				case "discard": return S("rechnungswerk", "Sammeldatei verwerfen");
				default: return S("rechnungswerk", "Sammeldatei erzeugen");
			}
		}), fe = x(() => {
			let e = v.value;
			return e === null ? "" : e.kind === "create" ? S("rechnungswerk", "In eine Sammeldatei übernehmen? Anzahl: {count}, Summe: {sum}, {scheme}. Die Rechnungen sind danach eingeplant und lassen sich erst wieder stornieren, wenn die Datei verworfen ist.", {
				count: ie.value.length,
				sum: $(C.value),
				scheme: w(c.value)
			}) : e.kind === "submit" ? S("rechnungswerk", "Erst markieren, wenn die Datei bei der Bank hochgeladen ist. Danach zählt der Einzug am Mandat, letztmalige und einmalige Mandate enden, und die Datei lässt sich nicht mehr verwerfen.") : S("rechnungswerk", "Nur verwerfen, wenn die Datei nicht bei der Bank eingereicht wurde. Die Rechnungen sind danach wieder fällig; ein erneutes Einreichen der alten Datei würde doppelt einziehen.");
		}), pe = x(() => {
			switch (v.value?.kind) {
				case "submit": return S("rechnungswerk", "Eingereicht");
				case "discard": return S("rechnungswerk", "Verwerfen");
				default: return S("rechnungswerk", "Erzeugen");
			}
		});
		async function D() {
			let e = v.value;
			if (v.value = null, e !== null) {
				m.value = !0, h.value = "", g.value = "", _.value = [];
				try {
					if (e.kind === "create") {
						let e = await ly(ie.value, c.value);
						_.value = e.skipped, g.value = S("rechnungswerk", "Sammeldatei erzeugt, Anzahl Lastschriften: {count}. Jetzt herunterladen und bei der Bank einreichen.", { count: e.batch.txCount });
					} else if (e.kind === "submit") {
						let t = await uy(e.batch.id), n = Array.isArray(t.warnings) ? [] : t.warnings.revokedMandates ?? [];
						g.value = n.length > 0 ? S("rechnungswerk", "Als eingereicht markiert. Achtung, inzwischen widerrufen oder verfallen: {mandates}. Diese Einzüge bitte mit der Bank klären.", { mandates: n.join(", ") }) : S("rechnungswerk", "Als eingereicht markiert.");
					} else await dy(e.batch.id), g.value = S("rechnungswerk", "Sammeldatei verworfen. Die Rechnungen sind wieder fällig.");
				} catch (e) {
					ce(e, S("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					m.value = !1;
				}
				await he();
			}
		}
		async function he() {
			await Promise.all(n ? [le(), ue()] : [ue()]), b.value !== null && await oe(b.value);
		}
		return at(async () => {
			await Promise.all(n ? [le(), ue()] : [ue()]);
		}), (e, r) => {
			let x = p("router-link");
			return k(), U("div", DP, [
				L("div", OP, [L("h2", null, K(W(S)("rechnungswerk", "Lastschriften")), 1)]),
				h.value ? (k(), q(W(Q), {
					key: 0,
					type: "error",
					text: h.value
				}, null, 8, ["text"])) : B("", !0),
				g.value ? (k(), q(W(Q), {
					key: 1,
					type: "success",
					text: g.value
				}, null, 8, ["text"])) : B("", !0),
				_.value.length > 0 ? (k(), q(W(Q), {
					key: 2,
					type: "warning",
					text: W(S)("rechnungswerk", "Nicht in die Datei aufgenommen:")
				}, {
					default: X(() => [L("ul", kP, [(k(!0), U(N, null, Y(_.value, (e) => (k(), U("li", { key: e.invoiceId }, K(e.number ?? `#${e.invoiceId}`) + ": " + K(e.message), 1))), 128))])]),
					_: 1
				}, 8, ["text"])) : B("", !0),
				W(n) ? B("", !0) : (k(), q(W(Q), {
					key: 3,
					type: "warning",
					text: W(S)("rechnungswerk", "Neue Sammeldateien erfordern eine aktive WerkPlus-Lizenz. Offene Dateien lassen sich weiter herunterladen, als eingereicht markieren oder verwerfen.")
				}, null, 8, ["text"])),
				W(n) ? (k(), U(N, { key: 4 }, [L("section", AP, [
					L("h3", null, K(W(S)("rechnungswerk", "Fällige Lastschriften")), 1),
					(k(!0), U(N, null, Y(o.value?.blocking ?? [], (e) => (k(), q(W(Q), {
						key: e,
						type: "error",
						text: e
					}, null, 8, ["text"]))), 128)),
					L("div", jP, [L("div", {
						class: "rw-seg",
						role: "group",
						"aria-label": W(S)("rechnungswerk", "Lastschriftart")
					}, [(k(), U(N, null, Y(t, (e) => L("button", {
						key: e,
						type: "button",
						"data-scheme": e,
						class: R(["rw-seg__btn", { active: c.value === e }]),
						"aria-pressed": c.value === e,
						onClick: (t) => c.value = e
					}, K(w(e)), 11, NP)), 64))], 8, MP), L("label", PP, [L("span", null, K(W(S)("rechnungswerk", "Fällig bis")), 1), i(L("input", {
						"onUpdate:modelValue": r[0] ||= (e) => l.value = e,
						class: "rw-input rw-until",
						type: "date",
						onChange: le
					}, null, 544), [[H, l.value]])])]),
					L("p", FP, K(W(S)("rechnungswerk", "Eingezogen wird am Fälligkeitstag, frühestens am {date} (Einreichungsvorlauf). Eine Datei enthält nur eine Lastschriftart.", { date: W(T)(o.value?.earliestCollection ?? null) })), 1),
					d.value && !o.value ? (k(), q(W(Ce), {
						key: 0,
						size: 32
					})) : ee.value.length === 0 ? (k(), U("p", IP, K(W(S)("rechnungswerk", "Keine fälligen Lastschriften dieser Art.")), 1)) : (k(), U("div", LP, [L("table", RP, [L("thead", null, [L("tr", null, [
						L("th", zP, [L("span", eF, K(W(S)("rechnungswerk", "Auswahl")), 1)]),
						L("th", null, K(W(S)("rechnungswerk", "Nummer")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Empfänger")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Mandat")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Fällig")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Einzug")), 1),
						L("th", tF, K(W(S)("rechnungswerk", "Betrag")), 1)
					])]), L("tbody", nF, [(k(!0), U(N, null, Y(ee.value, (e) => (k(), U("tr", { key: e.invoiceId }, [
						L("td", rF, [L("input", {
							type: "checkbox",
							checked: u.value.has(e.invoiceId),
							disabled: !a.value,
							"aria-label": W(S)("rechnungswerk", "Rechnung {number} einziehen", { number: e.number ?? "" }),
							onChange: (t) => function(e, t) {
								let n = new Set(u.value);
								t ? n.add(e) : n.delete(e), u.value = n;
							}(e.invoiceId, t.target.checked)
						}, null, 40, iF)]),
						L("td", aF, K(e.number), 1),
						L("td", null, K(e.recipientName ?? "—"), 1),
						L("td", oF, [F(K(e.mandateReference ?? "—") + " ", 1), e.sequenceType && e.sequenceType !== "RCUR" ? (k(), U("div", sF, K(e.sequenceType === "FNAL" ? S("rechnungswerk", "Letztmalig, beendet das Mandat") : S("rechnungswerk", "Einmalig, beendet das Mandat")), 1)) : B("", !0)]),
						L("td", cF, K(W(T)(e.dueDate)), 1),
						L("td", lF, [F(K(W(T)(e.collectionDate)) + " ", 1), e.dueDate && e.collectionDate > e.dueDate ? (k(), U(N, { key: 0 }, [L("span", {
							class: "rw-later",
							"aria-hidden": "true",
							title: W(S)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")
						}, "*", 8, uF), L("span", dF, K(W(S)("rechnungswerk", "Später als angekündigt, wegen des Einreichungsvorlaufs")), 1)], 64)) : B("", !0)]),
						L("td", fF, K(W($)(e.totalCents)), 1)
					]))), 128))])])])),
					L("div", pF, [L("span", mF, [F(K(W(S)("rechnungswerk", "{count} ausgewählt:", { count: ie.value.length })) + " ", 1), L("strong", null, K(W($)(C.value)), 1)]), a.value ? (k(), q(W(J), {
						key: 0,
						class: "rw-create",
						variant: "primary",
						disabled: ie.value.length === 0 || (o.value?.blocking.length ?? 0) > 0 || m.value,
						onClick: r[1] ||= (e) => v.value = { kind: "create" }
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Sammeldatei erzeugen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : B("", !0)])
				]), y.value.length > 0 ? (k(), U("section", hF, [
					L("h3", null, K(W(S)("rechnungswerk", "Probleme")), 1),
					L("p", gF, K(W(S)("rechnungswerk", "Diese fälligen Lastschrift-Rechnungen können derzeit nicht eingezogen werden. Der Grund steht in der Zeile.")), 1),
					L("div", _F, [L("table", vF, [L("thead", null, [L("tr", null, [
						L("th", null, K(W(S)("rechnungswerk", "Nummer")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Empfänger")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Mandat")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Fällig")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Grund")), 1),
						L("th", yF, K(W(S)("rechnungswerk", "Betrag")), 1)
					])]), L("tbody", bF, [(k(!0), U(N, null, Y(y.value, (e) => (k(), U("tr", { key: e.invoiceId }, [
						L("td", xF, [V(x, {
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
						L("td", SF, K(e.mandateReference ?? "—"), 1),
						L("td", CF, K(W(T)(e.dueDate)), 1),
						L("td", wF, K(e.problem?.message), 1),
						L("td", TF, K(W($)(e.totalCents)), 1)
					]))), 128))])])])
				])) : B("", !0)], 64)) : B("", !0),
				L("section", EF, [L("h3", null, K(W(S)("rechnungswerk", "Sammeldateien")), 1), s.value.length === 0 ? (k(), U("p", DF, K(W(S)("rechnungswerk", "Noch keine Sammeldatei erzeugt.")), 1)) : (k(), U("div", OF, [L("table", kF, [L("thead", null, [L("tr", null, [
					L("th", null, K(W(S)("rechnungswerk", "Erzeugt")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Art")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Einzug")), 1),
					L("th", AF, K(W(S)("rechnungswerk", "Anzahl")), 1),
					L("th", jF, K(W(S)("rechnungswerk", "Summe")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Status")), 1),
					r[4] ||= L("th", { class: "rw-col-actions" }, null, -1)
				])]), L("tbody", MF, [(k(!0), U(N, null, Y(s.value, (e) => {
					var t;
					return k(), U(N, { key: e.id }, [L("tr", NF, [
						L("td", PF, [F(K(W(C2)(e.createdAt)) + " ", 1), L("div", FF, K(e.msgId), 1)]),
						L("td", null, K(w(e.scheme)), 1),
						L("td", IF, K(function(e) {
							let t = T(e.collectionDateMin);
							return e.collectionDateMax && e.collectionDateMax !== e.collectionDateMin ? `${t} – ${T(e.collectionDateMax)}` : t;
						}(e)), 1),
						L("td", LF, K(e.txCount), 1),
						L("td", RF, K(W($)(e.totalCents)), 1),
						L("td", null, [F(K((t = e.status) === "submitted" ? S("rechnungswerk", "Eingereicht") : t === "discarded" ? S("rechnungswerk", "Verworfen") : S("rechnungswerk", "Offen")) + " ", 1), ae(e) ? (k(), U("div", zF, K(ae(e)), 1)) : B("", !0)]),
						L("td", eI, [L("div", tI, [
							V(W(J), {
								class: "rw-positions",
								variant: "tertiary",
								"aria-expanded": b.value === e.id ? "true" : "false",
								"aria-label": b.value === e.id ? W(S)("rechnungswerk", "Positionen ausblenden") : W(S)("rechnungswerk", "Positionen"),
								title: b.value === e.id ? W(S)("rechnungswerk", "Positionen ausblenden") : W(S)("rechnungswerk", "Positionen"),
								onClick: (t) => E(e)
							}, {
								icon: X(() => [b.value === e.id ? (k(), q(gP, {
									key: 0,
									size: 20
								})) : (k(), q(dP, {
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
							e.status === "discarded" ? B("", !0) : (k(), q(W(J), {
								key: 0,
								class: "rw-download",
								variant: "tertiary",
								"aria-label": W(S)("rechnungswerk", "Herunterladen"),
								title: W(S)("rechnungswerk", "Herunterladen"),
								onClick: (t) => W(fy)(e.id)
							}, {
								icon: X(() => [V(wp, { size: 20 })]),
								_: 1
							}, 8, [
								"aria-label",
								"title",
								"onClick"
							])),
							a.value && e.status === "created" ? (k(), q(W(f), {
								key: 1,
								disabled: m.value,
								"aria-label": W(S)("rechnungswerk", "Aktionen")
							}, {
								default: X(() => [V(W(me), {
									class: "rw-submit",
									closeAfterClick: !0,
									onClick: (t) => v.value = {
										kind: "submit",
										batch: e
									}
								}, {
									icon: X(() => [V(xP, { size: 20 })]),
									default: X(() => [F(" " + K(W(S)("rechnungswerk", "Als eingereicht markieren")), 1)]),
									_: 1
								}, 8, ["onClick"]), V(W(me), {
									class: "rw-discard",
									closeAfterClick: !0,
									onClick: (t) => v.value = {
										kind: "discard",
										batch: e
									}
								}, {
									icon: X(() => [V(EP, { size: 20 })]),
									default: X(() => [F(" " + K(W(S)("rechnungswerk", "Verwerfen")), 1)]),
									_: 1
								}, 8, ["onClick"])]),
								_: 2
							}, 1032, ["disabled", "aria-label"])) : B("", !0)
						])])
					]), b.value === e.id ? (k(), U("tr", nI, [L("td", rI, [ne.value ? (k(), q(W(Ce), {
						key: 0,
						size: 24
					})) : (k(), U("table", iI, [L("thead", null, [L("tr", null, [
						L("th", null, K(W(S)("rechnungswerk", "Rechnung")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Zahler")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Mandat")), 1),
						L("th", aI, K(W(S)("rechnungswerk", "Betrag")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Stand")), 1),
						r[5] ||= L("th", { class: "rw-col-actions" }, null, -1)
					])]), L("tbody", null, [(k(!0), U(N, null, Y(te.value, (t) => (k(), U("tr", {
						key: t.id,
						class: "rw-item"
					}, [
						L("td", oI, [V(x, {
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
						L("td", sI, K(t.mandateReference), 1),
						L("td", cI, K(W($)(t.amountCents)), 1),
						L("td", null, [t.status === "returned" ? (k(), U(N, { key: 0 }, [F(K(W(S)("rechnungswerk", "Zurückgegeben")) + " ", 1), L("div", lI, K(function(e) {
							let t = e.returnedAt === null ? "—" : C2(e.returnedAt);
							return e.returnReason ? S("rechnungswerk", "{reason}, erfasst am {date}", {
								reason: e.returnReason,
								date: t
							}) : S("rechnungswerk", "erfasst am {date}", { date: t });
						}(t)), 1)], 64)) : (k(), U(N, { key: 1 }, [F(K(e.status === "submitted" ? W(S)("rechnungswerk", "Eingereicht") : W(S)("rechnungswerk", "In der Datei")), 1)], 64))]),
						L("td", uI, [a.value && e.status === "submitted" && t.status === "included" ? (k(), q(W(J), {
							key: 0,
							class: "rw-return",
							variant: "tertiary",
							disabled: m.value,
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
				V(Tl, {
					open: v.value !== null,
					name: de.value,
					message: fe.value,
					confirmLabel: pe.value,
					destructive: v.value?.kind === "discard",
					onClose: r[2] ||= (e) => v.value = null,
					onConfirm: D
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel",
					"destructive"
				]),
				V(ay, {
					open: re.value !== null,
					number: re.value?.number ?? null,
					sequenceType: re.value?.sequenceType ?? null,
					onClose: r[3] ||= (e) => re.value = null,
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
fI = ur("order", () => {
	let e = M([]), t = M(!1);
	return E(nl, () => {
		e.value = [];
	}, { flush: "sync" }), {
		orders: e,
		loading: t,
		fetchAll: async function() {
			t.value = !0;
			try {
				e.value = await o2();
			} finally {
				t.value = !1;
			}
		}
	};
}), 
// src/views/OrdersView.vue?vue&type=script&setup=true&lang.ts
pI = { class: "rw-view" }, mI = { class: "rw-view__head" }, hI = {
	key: 4,
	class: "rw-table-wrap"
}, gI = { class: "rw-table" }, _I = { class: "num" }, vI = { class: "num" }, yI = ["onClick"], bI = { class: "num" }, xI = { class: "num" }, SI = /*@__PURE__*/ G({
	__name: "OrdersView",
	setup(e) {
		let t = ki(), n = fI(), r = yf(), i = x(() => r.info?.canEdit === !0), a = !wf(), o = M("");
		return at(() => {
			n.fetchAll().catch((e) => {
				o.value = e.message ?? S("rechnungswerk", "Laden fehlgeschlagen");
			});
		}), (e, r) => {
			let s = p("router-link");
			return k(), U("div", pI, [
				L("div", mI, [L("h2", null, K(W(S)("rechnungswerk", "Aufträge")), 1), i.value && !a ? (k(), q(W(J), {
					key: 0,
					variant: "primary",
					onClick: r[0] ||= (e) => W(t).push({ name: "order-new" })
				}, {
					icon: X(() => [V(yp, { size: 20 })]),
					default: X(() => [F(" " + K(W(S)("rechnungswerk", "Neuer Auftrag")), 1)]),
					_: 1
				})) : B("", !0)]),
				o.value ? (k(), q(W(Q), {
					key: 0,
					type: "error",
					text: o.value
				}, null, 8, ["text"])) : B("", !0),
				a ? (k(), q(W(Q), {
					key: 1,
					type: "info",
					text: W(S)("rechnungswerk", "Neue Aufträge und Abschlagsrechnungen sind Teil von WerkPlus. Angefangene Aufträge kannst du weiter bearbeiten.")
				}, {
					actions: X(() => [V(Sd)]),
					_: 1
				}, 8, ["text"])) : B("", !0),
				W(n).loading && W(n).orders.length === 0 ? (k(), q(W(Ce), {
					key: 2,
					size: 32
				})) : W(n).orders.length === 0 && !o.value ? (k(), q(W(xe), {
					key: 3,
					name: W(S)("rechnungswerk", "Noch keine Aufträge"),
					description: W(S)("rechnungswerk", "Lege einen Auftrag an, um ihn in Abschlägen abzurechnen. Aus einem Angebot geht das auch direkt.")
				}, {
					icon: X(() => [V(Sc, { size: 20 })]),
					_: 1
				}, 8, ["name", "description"])) : W(n).orders.length > 0 ? (k(), U("div", hI, [L("table", gI, [L("thead", null, [L("tr", null, [
					L("th", null, K(W(S)("rechnungswerk", "Status")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Auftrag")), 1),
					L("th", null, K(W(S)("rechnungswerk", "Kunde")), 1),
					L("th", _I, K(W(S)("rechnungswerk", "Auftragssumme netto")), 1),
					L("th", vI, K(W(S)("rechnungswerk", "Berechnet netto")), 1)
				])]), L("tbody", null, [(k(!0), U(N, null, Y(W(n).orders, (e) => (k(), U("tr", {
					key: e.id,
					class: "rw-row-clickable",
					onClick: (n) => function(e) {
						t.push({
							name: "order-detail",
							params: { id: String(e) }
						});
					}(e.id)
				}, [
					L("td", null, K(e.orderStatus === "settled" ? W(S)("rechnungswerk", "Abgerechnet") : W(S)("rechnungswerk", "Läuft")), 1),
					L("td", null, [V(s, {
						to: {
							name: "order-detail",
							params: { id: String(e.id) }
						},
						onClick: r[1] ||= j(() => {}, ["stop"])
					}, {
						default: X(() => [F(K(e.orderTitle), 1)]),
						_: 2
					}, 1032, ["to"])]),
					L("td", null, K(e.recipientName ?? "—"), 1),
					L("td", bI, K(W($)(e.subtotalCents)), 1),
					L("td", xI, K(W($)(e.finalNetCents ?? e.invoicedNetCents)), 1)
				], 8, yI))), 128))])])])) : B("", !0)
			]);
		};
	}
}), 
// src/components/AdvanceDialog.vue?vue&type=script&setup=true&lang.ts
CI = { class: "rw-advance-fields" }, wI = { class: "rw-field" }, TI = ["placeholder"], EI = { class: "rw-form-row" }, DI = { class: "rw-field" }, OI = { class: "rw-field" }, kI = { class: "rw-hint" }, 
// src/components/AdvanceDialog.vue
AI = /*#__PURE__*/ Z(/*@__PURE__*/ G({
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
		E([a, s], () => {
			c.value = "";
		}), E(() => n.open, (e) => {
			e && (a.value = "", o.value = "", s.value = "", c.value = "");
		});
		function l() {
			let e = ep(s.value);
			a.value.trim() === "" ? c.value = S("rechnungswerk", "Bitte angeben, wofür der Abschlag ist.") : e === null || e <= 0 ? c.value = S("rechnungswerk", "Bitte einen Betrag über 0 € eingeben, zum Beispiel 1.250,00.") : e > n.remainingCents ? c.value = S("rechnungswerk", "Der Betrag ist höher als der noch nicht berechnete Rest.") : (c.value = "", r("confirm", {
				label: a.value.trim(),
				netInput: s.value
			}));
		}
		return (t, n) => (k(), q(Tl, {
			open: e.open,
			name: W(S)("rechnungswerk", "Abschlagsrechnung erstellen"),
			message: W(S)("rechnungswerk", "Es entsteht ein Entwurf, den du vor dem Festschreiben noch prüfen kannst."),
			confirmLabel: W(S)("rechnungswerk", "Entwurf erstellen"),
			onClose: n[5] ||= (e) => r("close"),
			onConfirm: l
		}, {
			default: X(() => [L("div", CI, [
				L("label", wI, [L("span", null, K(W(S)("rechnungswerk", "Wofür ist der Abschlag?")), 1), i(L("input", {
					"onUpdate:modelValue": n[0] ||= (e) => a.value = e,
					class: "rw-input",
					type: "text",
					maxlength: "255",
					"data-test": "advance-label",
					placeholder: W(S)("rechnungswerk", "z. B. 1. Abschlag nach Baubeginn")
				}, null, 8, TI), [[H, a.value]])]),
				L("div", EI, [L("label", DI, [L("span", null, K(W(S)("rechnungswerk", "Prozent der Auftragssumme")), 1), i(L("input", {
					"onUpdate:modelValue": n[1] ||= (e) => o.value = e,
					class: "rw-input num",
					type: "text",
					inputmode: "decimal",
					"data-test": "advance-percent",
					onInput: n[2] ||= (t) => s.value = W(np)(o.value, e.orderNetCents)
				}, null, 544), [[H, o.value]])]), L("label", OI, [L("span", null, K(W(S)("rechnungswerk", "Betrag netto in Euro")), 1), i(L("input", {
					"onUpdate:modelValue": n[3] ||= (e) => s.value = e,
					class: "rw-input num",
					type: "text",
					inputmode: "decimal",
					"data-test": "advance-net",
					onInput: n[4] ||= (t) => o.value = W(rp)(s.value, e.orderNetCents)
				}, null, 544), [[H, s.value]])])]),
				L("p", kI, K(W(S)("rechnungswerk", "Noch nicht berechnet: {amount} netto", { amount: W($)(e.remainingCents) })), 1),
				c.value || e.error ? (k(), q(W(Q), {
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
}), [["__scopeId", "data-v-0c02435e"]]), 
// src/views/OrderView.vue?vue&type=script&setup=true&lang.ts
jI = { class: "rw-view rw-view--narrow" }, MI = { class: "rw-order-head" }, NI = { class: "rw-hint" }, PI = { class: "rw-kpis" }, FI = { class: "rw-kpi__lab" }, II = { class: "rw-kpi__num" }, LI = { class: "rw-section" }, RI = {
	key: 0,
	class: "rw-hint"
}, zI = {
	key: 1,
	class: "rw-table-wrap"
}, eL = { class: "rw-table" }, tL = { class: "num" }, nL = ["onClick"], rL = { class: "rw-nowrap" }, iL = {
	key: 0,
	class: "rw-subline"
}, aL = {
	key: 0,
	class: "rw-subline"
}, oL = { class: "num" }, sL = {
	key: 0,
	class: "rw-subline"
}, cL = { class: "rw-col-actions" }, lL = {
	key: 0,
	class: "rw-actions"
}, uL = { class: "rw-section" }, dL = { class: "rw-table-wrap" }, fL = { class: "rw-table" }, pL = { class: "num" }, mL = { class: "num" }, hL = { class: "num" }, gL = { class: "num" }, _L = { class: "num" }, vL = { class: "num" }, yL = { class: "rw-section" }, bL = {
	key: 1,
	class: "rw-action-bar"
}, 
// src/views/OrderView.vue
xL = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "OrderView",
	props: { id: {} },
	setup(e) {
		let t = e, n = ki(), r = yf(), i = bh(), a = x(() => r.info?.canEdit === !0), o = !wf(), s = M(null), c = x(() => s.value?.orderStatus === "running"), l = x(() => s.value?.invoices.some((e) => e.billingKind === "final" && e.status !== "cancelled") === !0), u = M(null), d = M(null), f = M(""), m = M(""), h = M(""), g = M(!1), _ = M(0), v = (e) => e.billingKind === "final" && e.totalCents === 0, ee = x(() => {
			let e = s.value;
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
		function y(e, t) {
			return e.message ?? t;
		}
		let b = !1;
		async function te() {
			let e = Number(t.id), n = await s2(e);
			e === Number(t.id) && !b && (ul(n.companyId) && i.fetch().catch(() => {}), s.value = n, _.value++);
		}
		vn(() => {
			b = !0;
		}), E(() => t.id, () => {
			s.value = null, m.value = "", h.value = "", d.value = null, i.fetch().catch(() => {}), te().catch((e) => {
				m.value = y(e, S("rechnungswerk", "Laden fehlgeschlagen"));
			});
		}, { immediate: !0 });
		function ne(e) {
			n.push({
				name: "invoice-detail",
				params: { id: String(e) }
			});
		}
		async function re(e) {
			if (!g.value) {
				g.value = !0;
				try {
					let n = await f2(Number(t.id), e);
					n.warnings?.includes("DIRECT_DEBIT_RESET_TO_TRANSFER") && yt(S("rechnungswerk", "Der Abschlag wird per Überweisung bezahlt: Das Mandat des Auftrags ist nicht mehr verwendbar.")), ne(n.id);
				} catch (e) {
					f.value = y(e, S("rechnungswerk", "Anlegen fehlgeschlagen"));
				} finally {
					g.value = !1;
				}
			}
		}
		async function ie() {
			if (!g.value) {
				g.value = !0, m.value = "", h.value = "";
				try {
					let e = await d2(Number(t.id));
					e.warnings?.includes("DIRECT_DEBIT_RESET_TO_TRANSFER") && yt(S("rechnungswerk", "Die Schlussrechnung wird per Überweisung bezahlt: Das Mandat des Auftrags ist nicht mehr verwendbar.")), ne(e.id);
				} catch (e) {
					m.value = y(e, S("rechnungswerk", "Anlegen fehlgeschlagen"));
				} finally {
					g.value = !1;
				}
			}
		}
		async function C(e) {
			if (!g.value && u.value) {
				g.value = !0;
				try {
					await Lm(u.value.id, e.date, e.received), d.value = null, await oe(S("rechnungswerk", "Zahlung erfasst."));
				} catch (e) {
					f.value = y(e, S("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden"));
				} finally {
					g.value = !1;
				}
			}
		}
		let w = () => ae(async (e) => {
			await Rm(e);
		}, S("rechnungswerk", "Zahlung zurückgenommen."), S("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden")), T = () => ae(async (e) => {
			(await Im(e)).datevMailSent === null && yt(S("rechnungswerk", "Der Stornobeleg konnte nicht an DATEV gesendet werden. Du kannst ihn in der Rechnungsliste öffnen und nachsenden."));
		}, S("rechnungswerk", "Rechnung storniert."), S("rechnungswerk", "Stornieren fehlgeschlagen"));
		async function ae(e, t, n) {
			if (d.value = null, !g.value && u.value) {
				g.value = !0;
				try {
					await e(u.value.id), await oe(t);
				} catch (e) {
					h.value = "", m.value = y(e, n);
				} finally {
					g.value = !1;
				}
			}
		}
		async function oe(e) {
			m.value = "", h.value = e;
			try {
				await te();
			} catch (e) {
				m.value = y(e, S("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}
		async function se() {
			d.value = null, g.value = !0;
			try {
				await u2(Number(t.id)), n.push({ name: "orders" });
			} catch (e) {
				m.value = y(e, S("rechnungswerk", "Löschen fehlgeschlagen"));
			} finally {
				g.value = !1;
			}
		}
		return (e, t) => {
			let r = p("router-link");
			return k(), U("div", jI, [
				V(W(Pt), null, {
					default: X(() => [V(W(on), {
						name: W(S)("rechnungswerk", "Aufträge"),
						to: { name: "orders" }
					}, null, 8, ["name"]), V(W(on), { name: s.value?.orderTitle ?? W(S)("rechnungswerk", "Auftrag") }, null, 8, ["name"])]),
					_: 1
				}),
				m.value ? (k(), q(W(Q), {
					key: 0,
					type: "error",
					text: m.value
				}, null, 8, ["text"])) : B("", !0),
				h.value ? (k(), q(W(Q), {
					key: 1,
					type: "success",
					text: h.value
				}, null, 8, ["text"])) : B("", !0),
				!s.value && !m.value ? (k(), q(W(Ce), {
					key: 2,
					size: 32
				})) : B("", !0),
				s.value ? (k(), U(N, { key: 3 }, [
					L("div", MI, [L("h2", null, K(s.value.orderTitle), 1), L("p", NI, [F(K(s.value.recipientName ?? W(S)("rechnungswerk", "Ohne Empfänger")) + " ", 1), s.value.relatedQuoteId && s.value.relatedQuoteNumber ? (k(), U(N, { key: 0 }, [t[9] ||= F(" · ", -1), V(r, {
						class: "rw-doc-link",
						to: {
							name: "quote-detail",
							params: { id: String(s.value.relatedQuoteId) }
						}
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "aus Angebot {number}", { number: s.value.relatedQuoteNumber })), 1)]),
						_: 1
					}, 8, ["to"])], 64)) : B("", !0)])]),
					o ? (k(), q(W(Q), {
						key: 0,
						type: "info",
						text: W(S)("rechnungswerk", "Neue Aufträge und Abschlagsrechnungen sind Teil von WerkPlus. Angefangene Aufträge kannst du weiter bearbeiten.")
					}, {
						actions: X(() => [V(Sd)]),
						_: 1
					}, 8, ["text"])) : B("", !0),
					L("div", PI, [(k(!0), U(N, null, Y(ee.value, (e) => (k(), U("div", {
						key: e.label,
						class: "rw-kpi"
					}, [L("div", FI, K(e.label), 1), L("div", II, K(W($)(e.cents)), 1)]))), 128))]),
					L("section", LI, [L("h3", null, K(W(S)("rechnungswerk", "Rechnungen zum Auftrag")), 1), s.value.invoices.length === 0 ? (k(), U("p", RI, K(W(S)("rechnungswerk", "Zu diesem Auftrag gibt es noch keine Rechnung.")), 1)) : (k(), U("div", zI, [L("table", eL, [L("thead", null, [L("tr", null, [
						L("th", null, K(W(S)("rechnungswerk", "Nummer")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Art")), 1),
						L("th", null, K(W(S)("rechnungswerk", "Status")), 1),
						L("th", tL, K(W(S)("rechnungswerk", "Brutto")), 1),
						t[10] ||= L("th", { class: "rw-col-actions" }, null, -1)
					])]), L("tbody", null, [(k(!0), U(N, null, Y(s.value.invoices, (e) => (k(), U("tr", {
						key: e.id,
						class: "rw-row-clickable",
						onClick: (t) => ne(e.id)
					}, [
						L("td", rL, [V(r, {
							to: {
								name: "invoice-detail",
								params: { id: String(e.id) }
							},
							onClick: t[0] ||= j(() => {}, ["stop"])
						}, {
							default: X(() => [F(K(e.number ?? W(S)("rechnungswerk", "(Entwurf)")), 1)]),
							_: 2
						}, 1032, ["to"]), e.issueDate ? (k(), U("div", iL, K(W(S2)(e.issueDate)), 1)) : B("", !0)]),
						L("td", null, K(e.billingKind === "final" ? W(S)("rechnungswerk", "Schlussrechnung") : W(S)("rechnungswerk", "Abschlag")), 1),
						L("td", null, [F(K(e.paymentStatus === "paid" ? S("rechnungswerk", "Bezahlt") : e.paymentStatus === "overdue" ? S("rechnungswerk", "Überfällig") : e.paymentStatus === "unpaid" ? S("rechnungswerk", "Offen") : S("rechnungswerk", lh[e.status])) + " ", 1), e.paymentStatus === "paid" && e.paidAt ? (k(), U("div", aL, K(W(S)("rechnungswerk", "am {date}", { date: W(S2)(e.paidAt.slice(0, 10)) })), 1)) : B("", !0)]),
						L("td", oL, [F(K(W($)(e.totalCents)) + " ", 1), e.receivedCents === null ? B("", !0) : (k(), U("div", sL, K(W(S)("rechnungswerk", "erhalten {amount}", { amount: W($)(e.receivedCents) })), 1))]),
						L("td", cL, [a.value && e.status === "committed" && (c.value || e.billingKind === "final") ? (k(), U("div", lL, [e.paymentStatus !== "paid" || v(e) ? (k(), U(N, { key: 0 }, [v(e) ? B("", !0) : (k(), q(W(J), {
							key: 0,
							variant: "tertiary",
							"data-test": "pay",
							disabled: g.value,
							onClick: j((t) => function(e) {
								u.value = e, f.value = "", d.value = "payment";
							}(e), ["stop"])
						}, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Zahlung erfassen")), 1)]),
							_: 1
						}, 8, ["disabled", "onClick"])), V(W(J), {
							variant: "tertiary",
							"data-test": "cancel",
							disabled: g.value,
							onClick: j((t) => {
								u.value = e, d.value = "cancel";
							}, ["stop"])
						}, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Stornieren")), 1)]),
							_: 1
						}, 8, ["disabled", "onClick"])], 64)) : (k(), q(W(J), {
							key: 1,
							variant: "tertiary",
							"data-test": "unpay",
							disabled: g.value,
							onClick: j((t) => {
								u.value = e, d.value = "unpay";
							}, ["stop"])
						}, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Zahlung zurücknehmen")), 1)]),
							_: 1
						}, 8, ["disabled", "onClick"]))])) : B("", !0)])
					], 8, nL))), 128))])])]))]),
					L("section", uL, [L("h3", null, K(W(S)("rechnungswerk", "Vereinbarte Leistungen")), 1), L("div", dL, [L("table", fL, [L("thead", null, [L("tr", null, [
						L("th", null, K(W(S)("rechnungswerk", "Bezeichnung")), 1),
						L("th", pL, K(W(S)("rechnungswerk", "Menge")), 1),
						L("th", mL, K(W(S)("rechnungswerk", "USt")), 1),
						L("th", hL, K(W(S)("rechnungswerk", "Summe netto")), 1)
					])]), L("tbody", null, [(k(!0), U(N, null, Y(s.value.items, (e) => (k(), U("tr", { key: e.id }, [
						L("td", null, K(e.name), 1),
						L("td", gL, K(W(zf)(e.quantity)) + " " + K(e.unitLabel ?? W(S)("rechnungswerk", W(ih)[e.unitCode])), 1),
						L("td", _L, K(W(sp)(e.taxRateBp)), 1),
						L("td", vL, K(W($)(e.lineTotalCents)), 1)
					]))), 128))])])])]),
					L("section", yL, [L("h3", null, K(W(S)("rechnungswerk", "Verlauf")), 1), V(Ay, {
						documentId: s.value.id,
						documentType: "order",
						refreshKey: _.value
					}, null, 8, ["documentId", "refreshKey"])]),
					a.value ? (k(), U("div", bL, [
						s.value.invoices.length === 0 ? (k(), q(W(J), {
							key: 0,
							variant: "error",
							"data-test": "delete",
							disabled: g.value,
							onClick: t[1] ||= (e) => d.value = "delete"
						}, {
							default: X(() => [F(K(W(S)("rechnungswerk", "Löschen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0),
						c.value ? (k(), q(W(J), {
							key: 1,
							"data-test": "edit",
							disabled: g.value,
							onClick: t[2] ||= (e) => W(n).push({
								name: "order-edit",
								params: { id: String(s.value.id) }
							})
						}, {
							icon: X(() => [V(Pp, { size: 20 })]),
							default: X(() => [F(" " + K(W(S)("rechnungswerk", "Bearbeiten")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0),
						c.value && !l.value && !o && s.value.remainingNetCents > 0 ? (k(), q(W(J), {
							key: 2,
							"data-test": "advance",
							disabled: g.value,
							onClick: t[3] ||= (e) => {
								f.value = "", d.value = "advance";
							}
						}, {
							icon: X(() => [V(yp, { size: 20 })]),
							default: X(() => [F(" " + K(W(S)("rechnungswerk", "Abschlagsrechnung erstellen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0),
						c.value && !l.value && (s.value.started || !o) ? (k(), q(W(J), {
							key: 3,
							variant: "primary",
							"data-test": "final",
							disabled: g.value,
							onClick: ie
						}, {
							icon: X(() => [V(Ds, { size: 20 })]),
							default: X(() => [F(" " + K(W(S)("rechnungswerk", "Schlussrechnung erstellen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : B("", !0)
					])) : B("", !0),
					V(AI, {
						open: d.value === "advance",
						orderNetCents: s.value.subtotalCents,
						remainingCents: s.value.remainingNetCents,
						error: f.value,
						onClose: t[4] ||= (e) => d.value = null,
						onConfirm: re
					}, null, 8, [
						"open",
						"orderNetCents",
						"remainingCents",
						"error"
					]),
					V(pp, {
						invoice: d.value === "payment" ? u.value : null,
						today: W(i).settings?.today ?? "",
						error: f.value,
						onClose: t[5] ||= (e) => d.value = null,
						onConfirm: C
					}, null, 8, [
						"invoice",
						"today",
						"error"
					]),
					V(Tl, {
						open: d.value === "unpay",
						name: W(S)("rechnungswerk", "Zahlung zurücknehmen"),
						message: W(S)("rechnungswerk", "Die Rechnung gilt danach wieder als offen, der erfasste Betrag wird entfernt."),
						confirmLabel: W(S)("rechnungswerk", "Zurücknehmen"),
						onClose: t[6] ||= (e) => d.value = null,
						onConfirm: w
					}, null, 8, [
						"open",
						"name",
						"message",
						"confirmLabel"
					]),
					V(Tl, {
						open: d.value === "cancel",
						name: W(S)("rechnungswerk", "Rechnung stornieren"),
						message: u.value?.billingKind === "final" ? W(S)("rechnungswerk", "Es wird ein Stornobeleg erstellt. Danach kannst du die Abschläge wieder ändern und eine neue Schlussrechnung schreiben.") : W(S)("rechnungswerk", "Es wird ein Stornobeleg erstellt. Der Betrag gilt danach als nicht berechnet."),
						confirmLabel: W(S)("rechnungswerk", "Stornorechnung erstellen"),
						destructive: "",
						onClose: t[7] ||= (e) => d.value = null,
						onConfirm: T
					}, null, 8, [
						"open",
						"name",
						"message",
						"confirmLabel"
					]),
					V(Tl, {
						open: d.value === "delete",
						name: W(S)("rechnungswerk", "Auftrag löschen"),
						message: W(S)("rechnungswerk", "Diesen Auftrag wirklich löschen?"),
						confirmLabel: W(S)("rechnungswerk", "Löschen"),
						destructive: "",
						onClose: t[8] ||= (e) => d.value = null,
						onConfirm: se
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
}), [["__scopeId", "data-v-03f91a67"]]), 
// src/views/RecurringView.vue?vue&type=script&setup=true&lang.ts
SL = { class: "rw-view" }, CL = { class: "rw-view__head" }, wL = {
	key: 5,
	class: "rw-table-wrap"
}, TL = { class: "rw-table" }, EL = { class: "num" }, DL = ["onClick"], OL = {
	key: 0,
	class: "rw-status-note"
}, kL = {
	key: 1,
	class: "rw-status-note"
}, AL = {
	key: 2,
	class: "rw-status-note"
}, jL = { class: "num" }, ML = { class: "rw-col-actions" }, NL = {
	key: 0,
	class: "rw-actions"
}, PL = { class: "rw-resume-choice" }, 
// src/views/RecurringView.vue
FL = /*#__PURE__*/ Z(/*@__PURE__*/ G({
	__name: "RecurringView",
	setup(e) {
		let t = ki(), n = Ry(), r = yf(), a = x(() => !Sf()), o = x(() => r.info?.canEdit === !0), s = x(() => o.value && !a.value), c = M(""), l = M(!1), u = M(""), d = M(null), f = M(null), p = M(!1);
		function m() {
			s.value && t.push({ name: "recurring-new" });
		}
		function h() {
			d.value = null, f.value = null;
		}
		function g(e, t) {
			c.value = e.message ?? t, l.value = e.werkplusLimit === !0;
		}
		async function _() {
			if (f.value) try {
				await n.pause(f.value.id), u.value = S("rechnungswerk", "Serie angehalten."), h();
			} catch (e) {
				g(e, S("rechnungswerk", "Anhalten fehlgeschlagen"));
			}
		}
		async function v() {
			if (f.value) try {
				await n.resume(f.value.id, p.value), u.value = S("rechnungswerk", "Serie fortgesetzt."), h();
			} catch (e) {
				g(e, S("rechnungswerk", "Fortsetzen fehlgeschlagen"));
			}
		}
		async function y() {
			if (f.value) try {
				await n.end(f.value.id), u.value = S("rechnungswerk", "Serie beendet."), h();
			} catch (e) {
				g(e, S("rechnungswerk", "Beenden fehlgeschlagen"));
			}
		}
		async function b() {
			if (f.value) try {
				await n.remove(f.value.id), u.value = S("rechnungswerk", "Serie gelöscht."), h();
			} catch (e) {
				g(e, S("rechnungswerk", "Löschen fehlgeschlagen"));
			}
		}
		return at(() => {
			n.fetchAll().catch((e) => g(e, S("rechnungswerk", "Laden fehlgeschlagen")));
		}), (e, r) => (k(), U("div", SL, [
			L("div", CL, [L("h2", null, K(W(S)("rechnungswerk", "Serienrechnungen")), 1), s.value ? (k(), q(W(J), {
				key: 0,
				variant: "primary",
				onClick: m
			}, {
				default: X(() => [F(K(W(S)("rechnungswerk", "Serie anlegen")), 1)]),
				_: 1
			})) : B("", !0)]),
			c.value ? (k(), q(W(Q), {
				key: 0,
				type: "error",
				text: c.value
			}, Ct({ _: 2 }, [l.value ? {
				name: "actions",
				fn: X(() => [V(Sd)]),
				key: "0"
			} : void 0]), 1032, ["text"])) : B("", !0),
			a.value ? (k(), q(W(Q), {
				key: 1,
				type: "info",
				text: W(S)("rechnungswerk", "Serienrechnungen sind Teil von WerkPlus. Der geplante Lauf ist pausiert.")
			}, {
				actions: X(() => [V(Sd)]),
				_: 1
			}, 8, ["text"])) : B("", !0),
			u.value ? (k(), q(W(Q), {
				key: 2,
				type: "success",
				text: u.value
			}, null, 8, ["text"])) : B("", !0),
			W(n).loading && W(n).series.length === 0 ? (k(), q(W(Ce), {
				key: 3,
				size: 32
			})) : !W(n).loading && W(n).series.length === 0 ? (k(), q(W(xe), {
				key: 4,
				name: W(S)("rechnungswerk", "Noch keine Serienrechnungen"),
				description: W(S)("rechnungswerk", "Lege eine Serie aus einer Rechnungsvorlage an. Zu jedem Termin entsteht automatisch eine Rechnung, als Entwurf zur Prüfung oder gleich festgeschrieben.")
			}, {
				icon: X(() => [V(Dc, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : W(n).series.length > 0 ? (k(), U("div", wL, [L("table", TL, [L("thead", null, [L("tr", null, [
				L("th", null, K(W(S)("rechnungswerk", "Status")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Name")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Empfänger")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Intervall")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Nächster Termin")), 1),
				L("th", null, K(W(S)("rechnungswerk", "Modus")), 1),
				L("th", EL, K(W(S)("rechnungswerk", "Brutto")), 1),
				r[1] ||= L("th", { class: "rw-col-actions" }, null, -1)
			])]), L("tbody", null, [(k(!0), U(N, null, Y(W(n).series, (e) => (k(), U("tr", {
				key: e.id,
				class: "rw-row-clickable rw-recurring-row",
				onClick: (n) => function(e) {
					t.push({
						name: "recurring-detail",
						params: { id: String(e) }
					});
				}(e.id)
			}, [
				L("td", null, [
					F(K(((e) => ({
						active: S("rechnungswerk", "Aktiv"),
						paused: S("rechnungswerk", "Angehalten"),
						ended: S("rechnungswerk", "Beendet")
					})[e])(e.status)) + " ", 1),
					e.status === "paused" && e.pauseReason === "owner_no_access" ? (k(), U("span", OL, K(W(S)("rechnungswerk", "Zuständige Person ohne Zugriff")), 1)) : B("", !0),
					e.lastErrorCode ? (k(), U("span", kL, K(W(S)("rechnungswerk", "Letzter Lauf fehlgeschlagen")), 1)) : B("", !0),
					e.openFailure ? (k(), U("span", AL, K(e.openFailure === "commit_failed" ? W(S)("rechnungswerk", "Festschreiben gescheitert") : W(S)("rechnungswerk", "Versand gescheitert")), 1)) : B("", !0)
				]),
				L("td", null, K(e.name), 1),
				L("td", null, K(e.template.recipientName ?? W(S)("rechnungswerk", "Ohne Empfänger")), 1),
				L("td", null, K(((e) => e === 1 ? S("rechnungswerk", "monatlich") : e === 3 ? S("rechnungswerk", "vierteljährlich") : e === 6 ? S("rechnungswerk", "halbjährlich") : S("rechnungswerk", "jährlich"))(e.intervalMonths)), 1),
				L("td", null, K(W(S2)(e.nextRunDate)), 1),
				L("td", null, K(((e) => ({
					draft: S("rechnungswerk", "Nur Entwürfe"),
					commit: S("rechnungswerk", "Festschreiben"),
					commit_send: S("rechnungswerk", "Festschreiben und senden")
				})[e])(e.mode)), 1),
				L("td", jL, K(W($)(e.template.totalCents)), 1),
				L("td", ML, [o.value ? (k(), U("div", NL, [
					e.status === "active" ? (k(), q(W(J), {
						key: 0,
						variant: "tertiary",
						onClick: j((t) => function(e) {
							f.value = e, d.value = "pause";
						}(e), ["stop"])
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Anhalten")), 1)]),
						_: 1
					}, 8, ["onClick"])) : e.status === "paused" && s.value ? (k(), q(W(J), {
						key: 1,
						variant: "tertiary",
						onClick: j((t) => function(e) {
							s.value && (f.value = e, p.value = !1, d.value = "resume");
						}(e), ["stop"])
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Fortsetzen")), 1)]),
						_: 1
					}, 8, ["onClick"])) : B("", !0),
					e.status !== "ended" && s.value ? (k(), q(W(J), {
						key: 2,
						variant: "tertiary",
						onClick: j((t) => function(e) {
							s.value && (f.value = e, d.value = "end");
						}(e), ["stop"])
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Beenden")), 1)]),
						_: 1
					}, 8, ["onClick"])) : B("", !0),
					V(W(J), {
						variant: "tertiary",
						onClick: j((t) => function(e) {
							f.value = e, d.value = "delete";
						}(e), ["stop"])
					}, {
						default: X(() => [F(K(W(S)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["onClick"])
				])) : B("", !0)])
			], 8, DL))), 128))])])])) : B("", !0),
			V(Tl, {
				open: d.value === "pause",
				name: W(S)("rechnungswerk", "Serie anhalten"),
				message: W(S)("rechnungswerk", "Solange die Serie angehalten ist, werden für sie keine Termine vorgemerkt."),
				confirmLabel: W(S)("rechnungswerk", "Anhalten"),
				onClose: h,
				onConfirm: _
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			V(Tl, {
				open: d.value === "resume",
				name: W(S)("rechnungswerk", "Serie fortsetzen"),
				message: W(S)("rechnungswerk", "Wie sollen verpasste Termine behandelt werden?"),
				confirmLabel: W(S)("rechnungswerk", "Fortsetzen"),
				onClose: h,
				onConfirm: v
			}, {
				default: X(() => [L("label", PL, [i(L("input", {
					"onUpdate:modelValue": r[0] ||= (e) => p.value = e,
					type: "checkbox"
				}, null, 512), [[ee, p.value]]), F(" " + K(W(S)("rechnungswerk", "Verpasste Termine als Entwürfe nachholen")), 1)])]),
				_: 1
			}, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			V(Tl, {
				open: d.value === "end",
				name: W(S)("rechnungswerk", "Serie beenden"),
				message: W(S)("rechnungswerk", "Die Serie wird endgültig beendet. Bereits erzeugte Rechnungen bleiben unverändert."),
				confirmLabel: W(S)("rechnungswerk", "Beenden"),
				destructive: "",
				onClose: h,
				onConfirm: y
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			V(Tl, {
				open: d.value === "delete",
				name: W(S)("rechnungswerk", "Serie löschen"),
				message: W(S)("rechnungswerk", "Nur eine Serie ohne bereits erzeugte Läufe kann gelöscht werden."),
				confirmLabel: W(S)("rechnungswerk", "Löschen"),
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
IL = {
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
}, LL = ["aria-hidden", "aria-label"], RL = [
	"fill",
	"width",
	"height"
], zL = { key: 0 }, eR = /*#__PURE__*/ Z(IL, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon alert-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", zL, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M12,2L1,21H23M12,6L19.53,19H4.47M11,10V14H13V10M11,16V18H13V16" }, null, -1)], 8, RL))], 16, LL);
}]]), 
// node_modules/vue-material-design-icons/FileUploadOutline.vue
tR = {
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
}, nR = ["aria-hidden", "aria-label"], rR = [
	"fill",
	"width",
	"height"
], iR = { key: 0 }, aR = /*#__PURE__*/ Z(tR, [["render", function(e, t, n, r, i, a) {
	return k(), U("span", z(e.$attrs, {
		"aria-hidden": n.title ? null : "true",
		"aria-label": n.title,
		class: "material-design-icon file-upload-outline-icon",
		role: "img",
		onClick: t[0] ||= (t) => e.$emit("click", t)
	}), [(k(), U("svg", {
		fill: n.fillColor,
		class: "material-design-icon__svg",
		width: n.size,
		height: n.size,
		viewBox: "0 0 24 24"
	}, [n.title ? (k(), U("title", iR, K(n.title), 1)) : B("", !0), t[1] ||= L("path", { d: "M14,2L20,8V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2H14M18,20V9H13V4H6V20H18M12,12L16,16H13.5V19H10.5V16H8L12,12Z" }, null, -1)], 8, rR))], 16, nR);
}]]), 
// src/api/einvoiceCheck.ts
oR = (e, t) => Rc("/einvoice-check", e, t);
// src/utils/einvoiceLabels.ts
function sR(e, t) {
	return t === null || t === "" ? "—" : Object.hasOwn(e, t) ? `${e[t]} (${t})` : t;
}
var cR = (e) => sR({
	S: S("rechnungswerk", "Regelsteuersatz"),
	Z: S("rechnungswerk", "Nullsatz"),
	E: S("rechnungswerk", "Steuerbefreit"),
	AE: S("rechnungswerk", "Steuerschuldnerschaft des Leistungsempfängers"),
	K: S("rechnungswerk", "Innergemeinschaftliche Lieferung"),
	G: S("rechnungswerk", "Ausfuhr"),
	O: S("rechnungswerk", "Nicht steuerbar"),
	L: S("rechnungswerk", "Kanarische Inseln"),
	M: S("rechnungswerk", "Ceuta und Melilla")
}, e), lR = (e) => sR({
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
function uR(e) {
	return e === null ? "—" : new Intl.NumberFormat(he(), {
		style: "percent",
		maximumFractionDigits: 2
	}).format(e / 1e4);
}
function dR(e) {
	if (e === null) return "—";
	let t = /^(-?)(\d+)(?:\.(\d+))?$/.exec(e);
	if (t === null) return e;
	let n = new Intl.NumberFormat(he()).formatToParts(1234.5), r = n.find((e) => e.type === "group")?.value ?? "", i = n.find((e) => e.type === "decimal")?.value ?? ",", a = t[2].replace(/\B(?=(\d{3})+(?!\d))/g, r);
	return t[1] + a + (t[3] ? i + t[3] : "");
}
function fR(e) {
	return e === null ? "—" : /^\d{4}-\d{2}-\d{2}$/.test(e) && !Number.isNaN(Date.parse(e + "T00:00:00Z")) ? S2(e) : e;
}
// src/views/EInvoiceCheckView.vue?vue&type=script&setup=true&lang.ts
var pR = { class: "rw-view" }, mR = { class: "rw-view__head" }, hR = { class: "rw-section" }, gR = { class: "rw-hint" }, _R = ["aria-label"], vR = {
	class: "rw-section",
	"data-test": "findings"
}, yR = {
	key: 0,
	class: "rw-hint"
}, bR = { class: "rw-einv-findings" }, xR = {
	key: 0,
	class: "rw-einv-rule"
}, SR = {
	key: 0,
	class: "rw-einv-rule"
}, CR = { class: "rw-hint" }, wR = { class: "rw-section" }, TR = { class: "rw-einv-facts" }, ER = {
	key: 0,
	class: "rw-einv-term"
}, DR = { class: "rw-einv-parties" }, OR = { class: "rw-einv-facts" }, kR = {
	key: 0,
	class: "rw-einv-term"
}, AR = { class: "rw-section" }, jR = { class: "rw-einv-facts" }, MR = {
	key: 0,
	class: "rw-einv-term"
}, NR = {
	class: "rw-section",
	"data-test": "lines"
}, PR = {
	key: 0,
	class: "rw-hint"
}, FR = {
	key: 1,
	class: "rw-table-wrap"
}, IR = { class: "rw-table" }, LR = { class: "num" }, RR = { class: "num" }, zR = { class: "num" }, ez = {
	key: 0,
	class: "rw-subline"
}, tz = { class: "num" }, nz = { class: "num" }, rz = { class: "num" }, iz = {
	key: 0,
	class: "rw-section"
}, az = { class: "rw-table-wrap" }, oz = { class: "rw-table" }, sz = { class: "num" }, cz = { class: "num" }, lz = { class: "rw-section" }, uz = {
	key: 0,
	class: "rw-hint"
}, dz = {
	key: 1,
	class: "rw-table-wrap"
}, fz = { class: "rw-table" }, pz = { class: "num" }, mz = { class: "num" }, hz = { class: "num" }, gz = { class: "num" }, _z = {
	class: "rw-section",
	"data-test": "totals"
}, vz = { class: "rw-einv-facts" }, yz = {
	key: 0,
	class: "rw-einv-term"
}, bz = { class: "rw-einv-amount" }, 
// src/router.ts
xz = [
	{
		path: "/",
		redirect: { name: "invoices" }
	},
	{
		path: "/invoices",
		name: "invoices",
		component: bg
	},
	{
		path: "/invoices/new",
		name: "invoice-new",
		component: _8
	},
	{
		path: "/invoices/:id",
		name: "invoice-detail",
		component: _8,
		props: !0
	},
	{
		path: "/quotes",
		name: "quotes",
		component: P8
	},
	{
		path: "/quotes/new",
		name: "quote-new",
		component: _8
	},
	{
		path: "/quotes/:id",
		name: "quote-detail",
		component: _8,
		props: !0
	},
	{
		path: "/orders",
		name: "orders",
		component: SI
	},
	{
		path: "/orders/new",
		name: "order-new",
		component: _8
	},
	{
		path: "/orders/:id",
		name: "order-detail",
		component: xL,
		props: !0
	},
	{
		path: "/orders/:id/edit",
		name: "order-edit",
		component: _8,
		props: !0
	},
	{
		path: "/recurring",
		name: "recurring",
		component: FL
	},
	{
		path: "/recurring/new",
		name: "recurring-new",
		component: _8
	},
	{
		path: "/recurring/:id",
		name: "recurring-detail",
		component: _8,
		props: !0
	},
	{
		path: "/sepa-batches",
		name: "sepa-batches",
		component: dI
	},
	{
		path: "/customers",
		name: "customers",
		component: hC
	},
	{
		path: "/reports",
		name: "reports",
		component: p7
	},
	{
		path: "/einvoice-check",
		name: "einvoice-check",
		component: /*#__PURE__*/ Z(/*@__PURE__*/ G({
			__name: "EInvoiceCheckView",
			setup(e) {
				let t = Ai(), n = M(null), r = M(null), i = M(!1), a = M(""), o = M(!1), s = (e) => e == null || e === "" ? "—" : e;
				function c(e) {
					if (e === null) return "—";
					let t = r.value?.invoice.document.currency ?? "", n = /^[A-Z]{3}$/.test(t) ? {
						style: "currency",
						currency: t
					} : { minimumFractionDigits: 2 };
					return new Intl.NumberFormat(void 0, n).format(e / 100);
				}
				let l = x(() => new Set((r.value?.errors ?? []).flatMap((e) => e.fields))), u = (e) => e.split(", ").some((e) => l.value.has(e)), d = x(() => r.value ? r.value.valid ? S("rechnungswerk", "Keine Fehler gefunden") : S("rechnungswerk", "{count} Fehler gefunden", { count: String(r.value.errors.length) }) : ""), f = x(() => {
					let e = r.value;
					if (!e) return "";
					let t = e.format === "pdf" ? S("rechnungswerk", "PDF mit eingebetteter E-Rechnung") : S("rechnungswerk", "XML-Datei"), n = [`${e.fileName} · ${t} · ${e.syntax} · ${e.profile.label}`];
					return e.warnings.length > 0 && n.push(S("rechnungswerk", "Hinweise: {count}", { count: String(e.warnings.length) })), n.join(" · ");
				}), p = x(() => {
					let e = r.value?.invoice.document;
					if (!e) return [];
					let t = e.periodStart || e.periodEnd ? `${fR(e.periodStart)} – ${fR(e.periodEnd)}` : "—";
					return [
						{
							label: S("rechnungswerk", "Rechnungsnummer"),
							terms: "BT-1",
							value: s(e.number)
						},
						{
							label: S("rechnungswerk", "Rechnungsdatum"),
							terms: "BT-2",
							value: fR(e.issueDate)
						},
						{
							label: S("rechnungswerk", "Rechnungstyp"),
							terms: "BT-3",
							value: ((e) => sR({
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
							}, e))(e.typeCode)
						},
						{
							label: S("rechnungswerk", "Währung"),
							terms: "BT-5",
							value: s(e.currency)
						},
						{
							label: S("rechnungswerk", "Fälligkeitsdatum"),
							terms: "BT-9",
							value: fR(e.dueDate)
						},
						{
							label: S("rechnungswerk", "Käuferreferenz (Leitweg-ID)"),
							terms: "BT-10",
							value: s(e.buyerReference)
						},
						{
							label: S("rechnungswerk", "Vertragsnummer"),
							terms: "BT-12",
							value: s(e.contractReference)
						},
						{
							label: S("rechnungswerk", "Bestellnummer"),
							terms: "BT-13",
							value: s(e.orderReference)
						},
						{
							label: S("rechnungswerk", "Zahlungsbedingungen"),
							terms: "BT-20",
							value: s(e.paymentTerms)
						},
						{
							label: S("rechnungswerk", "Bemerkungen"),
							terms: "BT-22",
							value: e.notes.length > 0 ? e.notes.join(" / ") : "—"
						},
						{
							label: S("rechnungswerk", "Spezifikation"),
							terms: "BT-24",
							value: s(e.specificationId)
						},
						{
							label: S("rechnungswerk", "Vorausgehende Rechnung"),
							terms: "BT-25",
							value: s(e.precedingInvoice)
						},
						{
							label: S("rechnungswerk", "Lieferdatum"),
							terms: "BT-72",
							value: fR(e.deliveryDate)
						},
						{
							label: S("rechnungswerk", "Leistungszeitraum"),
							terms: "BT-73, BT-74",
							value: t
						}
					];
				});
				function m(e, t) {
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
							value: s(e.name)
						},
						{
							label: S("rechnungswerk", "Handelsname"),
							terms: n("BT-28", "BT-45"),
							value: s(e.tradingName)
						},
						{
							label: S("rechnungswerk", "Anschrift"),
							terms: n("BG-5", "BG-8"),
							value: s(r)
						},
						{
							label: S("rechnungswerk", "USt-IdNr."),
							terms: n("BT-31", "BT-48"),
							value: s(e.vatId)
						},
						...t ? [{
							label: S("rechnungswerk", "Steuernummer"),
							terms: "BT-32",
							value: s(e.taxNumber)
						}] : [],
						{
							label: S("rechnungswerk", "Kennung"),
							terms: n("BT-29", "BT-46"),
							value: s(e.id)
						},
						{
							label: S("rechnungswerk", "Registernummer"),
							terms: n("BT-30", "BT-47"),
							value: s(e.legalId)
						},
						{
							label: S("rechnungswerk", "Elektronische Adresse"),
							terms: n("BT-34", "BT-49"),
							value: s(e.electronicAddress)
						},
						{
							label: S("rechnungswerk", "Kontakt"),
							terms: n("BG-6", "BG-9"),
							value: s(i)
						}
					];
				}
				let h = x(() => {
					let e = r.value?.invoice;
					return e ? [{
						title: S("rechnungswerk", "Verkäufer"),
						rows: m(e.seller, !0)
					}, {
						title: S("rechnungswerk", "Käufer"),
						rows: m(e.buyer, !1)
					}] : [];
				}), g = x(() => {
					let e = r.value?.invoice.payment;
					return e ? [
						{
							label: S("rechnungswerk", "Zahlungsart"),
							terms: "BT-81",
							value: ((e) => sR({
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
							}, e))(e.meansCode)
						},
						{
							label: S("rechnungswerk", "Verwendungszweck"),
							terms: "BT-83",
							value: s(e.remittanceInformation)
						},
						{
							label: S("rechnungswerk", "IBAN"),
							terms: "BT-84",
							value: s(e.iban)
						},
						{
							label: S("rechnungswerk", "Kontoinhaber"),
							terms: "BT-85",
							value: s(e.accountName)
						},
						{
							label: S("rechnungswerk", "BIC"),
							terms: "BT-86",
							value: s(e.bic)
						},
						{
							label: S("rechnungswerk", "Mandatsreferenz"),
							terms: "BT-89",
							value: s(e.mandateReference)
						},
						{
							label: S("rechnungswerk", "Gläubiger-ID"),
							terms: "BT-90",
							value: s(e.creditorId)
						},
						{
							label: S("rechnungswerk", "Belastetes Konto"),
							terms: "BT-91",
							value: s(e.debitedAccount)
						}
					] : [];
				}), _ = x(() => {
					let e = r.value?.invoice.totals;
					return e ? [
						{
							label: S("rechnungswerk", "Summe der Positionen"),
							terms: "BT-106",
							value: c(e.lineTotalCents)
						},
						{
							label: S("rechnungswerk", "Nachlässe"),
							terms: "BT-107",
							value: c(e.allowanceTotalCents)
						},
						{
							label: S("rechnungswerk", "Zuschläge"),
							terms: "BT-108",
							value: c(e.chargeTotalCents)
						},
						{
							label: S("rechnungswerk", "Gesamt netto"),
							terms: "BT-109",
							value: c(e.taxBasisTotalCents)
						},
						{
							label: S("rechnungswerk", "Umsatzsteuer"),
							terms: "BT-110",
							value: c(e.taxTotalCents)
						},
						{
							label: S("rechnungswerk", "Gesamt brutto"),
							terms: "BT-112",
							value: c(e.grandTotalCents)
						},
						{
							label: S("rechnungswerk", "Vorauszahlungen"),
							terms: "BT-113",
							value: c(e.prepaidCents)
						},
						{
							label: S("rechnungswerk", "Rundung"),
							terms: "BT-114",
							value: c(e.roundingCents)
						},
						{
							label: S("rechnungswerk", "Fälliger Betrag"),
							terms: "BT-115",
							value: c(e.duePayableCents)
						}
					] : [];
				});
				function v() {
					n.value?.click();
				}
				function ee(e) {
					let t = e.target, n = t.files?.[0];
					t.value = "", n && te(() => oR(n));
				}
				function y(e) {
					o.value = !1;
					let t = e.dataTransfer?.files?.[0];
					t && te(() => oR(t));
				}
				let b = 0;
				async function te(e) {
					let t = ++b;
					i.value = !0, a.value = "", r.value = null;
					try {
						let n = await e();
						t === b && (r.value = n);
					} catch (e) {
						t === b && (a.value = e.message ?? S("rechnungswerk", "Die Prüfung ist fehlgeschlagen."));
					} finally {
						t === b && (i.value = !1);
					}
				}
				function ne() {
					let e = Number(t.query.invoice);
					Number.isInteger(e) && e > 0 && te(() => ((e) => Nc(`/invoices/${e}/einvoice-check`))(e));
				}
				return at(ne), E(() => t.query.invoice, ne), (e, t) => (k(), U("div", pR, [
					L("div", mR, [L("h2", null, K(W(S)("rechnungswerk", "E-Rechnung prüfen")), 1)]),
					L("section", hR, [
						L("h3", null, K(W(S)("rechnungswerk", "Datei")), 1),
						L("p", gR, K(W(S)("rechnungswerk", "Prüfe eine erhaltene oder eigene E-Rechnung: ZUGFeRD- bzw. Factur-X-PDF oder XRechnung als XML (CII oder UBL). Die Datei wird nur geprüft und nicht gespeichert.")), 1),
						L("div", {
							class: R(["rw-einv-drop", { "rw-einv-drop--active": o.value }]),
							"data-test": "drop",
							onDragover: t[0] ||= j((e) => o.value = !0, ["prevent"]),
							onDragleave: t[1] ||= j((e) => o.value = !1, ["prevent"]),
							onDrop: j(y, ["prevent"])
						}, [
							V(aR, { size: 20 }),
							L("span", null, K(W(S)("rechnungswerk", "Datei hierher ziehen oder")), 1),
							V(W(J), {
								disabled: i.value,
								onClick: v
							}, {
								default: X(() => [F(K(W(S)("rechnungswerk", "Datei auswählen")), 1)]),
								_: 1
							}, 8, ["disabled"]),
							L("input", {
								ref_key: "fileInput",
								ref: n,
								class: "rw-einv-file",
								type: "file",
								accept: ".pdf,.xml,application/pdf,application/xml,text/xml",
								"aria-label": W(S)("rechnungswerk", "Datei auswählen"),
								onChange: ee
							}, null, 40, _R)
						], 34)
					]),
					i.value ? (k(), q(W(Ce), {
						key: 0,
						size: 44,
						class: "rw-einv-loading"
					})) : B("", !0),
					a.value ? (k(), q(W(Q), {
						key: 1,
						type: "error",
						text: a.value
					}, null, 8, ["text"])) : B("", !0),
					r.value && !i.value ? (k(), U(N, { key: 2 }, [
						V(W(Q), {
							type: r.value.valid ? "success" : "error",
							heading: d.value,
							text: f.value
						}, null, 8, [
							"type",
							"heading",
							"text"
						]),
						L("section", vR, [
							L("h3", null, K(W(S)("rechnungswerk", "Prüfergebnis")), 1),
							r.value.errors.length === 0 && r.value.warnings.length === 0 ? (k(), U("p", yR, K(W(S)("rechnungswerk", "Keine Fehler und keine Hinweise.")), 1)) : B("", !0),
							L("ul", bR, [(k(!0), U(N, null, Y(r.value.errors, (e, t) => (k(), U("li", {
								key: `e${t}`,
								class: "rw-einv-finding rw-einv-finding--error"
							}, [
								V(sc, { size: 18 }),
								e.rule ? (k(), U("span", xR, K(e.rule), 1)) : B("", !0),
								L("span", null, K(e.message), 1)
							]))), 128)), (k(!0), U(N, null, Y(r.value.warnings, (e, t) => (k(), U("li", {
								key: `w${t}`,
								class: "rw-einv-finding rw-einv-finding--warning"
							}, [
								V(eR, { size: 18 }),
								e.rule ? (k(), U("span", SR, K(e.rule), 1)) : B("", !0),
								L("span", null, K(e.message), 1)
							]))), 128))]),
							L("p", CR, K(W(S)("rechnungswerk", "Vorprüfung nach EN 16931 und XRechnung (Pflichtangaben, Rechenregeln, Umsatzsteuer, Schema). Verbindlich ist die Prüfung mit dem KoSIT-Validator.")), 1)
						]),
						L("section", wR, [L("h3", null, K(W(S)("rechnungswerk", "Dokument")), 1), L("dl", TR, [(k(!0), U(N, null, Y(p.value, (e) => (k(), U(N, { key: e.label }, [L("dt", { class: R({ "rw-einv-flag": u(e.terms) }) }, [F(K(e.label), 1), e.terms ? (k(), U("span", ER, K(e.terms), 1)) : B("", !0)], 2), L("dd", null, K(e.value), 1)], 64))), 128))])]),
						L("div", DR, [(k(!0), U(N, null, Y(h.value, (e) => (k(), U("section", {
							key: e.title,
							class: "rw-section"
						}, [L("h3", null, K(e.title), 1), L("dl", OR, [(k(!0), U(N, null, Y(e.rows, (e) => (k(), U(N, { key: e.label }, [L("dt", { class: R({ "rw-einv-flag": u(e.terms) }) }, [F(K(e.label), 1), e.terms ? (k(), U("span", kR, K(e.terms), 1)) : B("", !0)], 2), L("dd", null, K(e.value), 1)], 64))), 128))])]))), 128))]),
						L("section", AR, [L("h3", null, K(W(S)("rechnungswerk", "Zahlung")), 1), L("dl", jR, [(k(!0), U(N, null, Y(g.value, (e) => (k(), U(N, { key: e.label }, [L("dt", { class: R({ "rw-einv-flag": u(e.terms) }) }, [F(K(e.label), 1), e.terms ? (k(), U("span", MR, K(e.terms), 1)) : B("", !0)], 2), L("dd", null, K(e.value), 1)], 64))), 128))])]),
						L("section", NR, [L("h3", null, K(W(S)("rechnungswerk", "Positionen")), 1), r.value.invoice.lines.length === 0 ? (k(), U("p", PR, K(W(S)("rechnungswerk", "Die E-Rechnung enthält keine Positionen.")), 1)) : (k(), U("div", FR, [L("table", IR, [L("thead", null, [L("tr", null, [
							L("th", null, K(W(S)("rechnungswerk", "Pos.")), 1),
							L("th", null, K(W(S)("rechnungswerk", "Bezeichnung")), 1),
							L("th", LR, K(W(S)("rechnungswerk", "Menge")), 1),
							L("th", null, K(W(S)("rechnungswerk", "Einheit")), 1),
							L("th", RR, K(W(S)("rechnungswerk", "Einzelpreis")), 1),
							L("th", null, K(W(S)("rechnungswerk", "USt")), 1),
							L("th", zR, K(W(S)("rechnungswerk", "Netto")), 1)
						])]), L("tbody", null, [(k(!0), U(N, null, Y(r.value.invoice.lines, (e, t) => (k(), U("tr", { key: t }, [
							L("td", null, K(e.id ?? "—"), 1),
							L("td", null, [F(K(e.name ?? "—") + " ", 1), e.note ? (k(), U("div", ez, K(e.note), 1)) : B("", !0)]),
							L("td", tz, K(W(dR)(e.quantity)), 1),
							L("td", null, K(W(lR)(e.unitCode)), 1),
							L("td", nz, K(W(dR)(e.netPrice)), 1),
							L("td", null, K(e.vatCategory ?? "—") + " " + K(e.vatRateBp === null ? "" : W(uR)(e.vatRateBp)), 1),
							L("td", rz, K(c(e.netAmountCents)), 1)
						]))), 128))])])]))]),
						r.value.invoice.allowancesCharges.length > 0 ? (k(), U("section", iz, [L("h3", null, K(W(S)("rechnungswerk", "Nachlässe und Zuschläge")), 1), L("div", az, [L("table", oz, [L("thead", null, [L("tr", null, [
							L("th", null, K(W(S)("rechnungswerk", "Art")), 1),
							L("th", null, K(W(S)("rechnungswerk", "Grund")), 1),
							L("th", null, K(W(S)("rechnungswerk", "USt")), 1),
							L("th", sz, K(W(S)("rechnungswerk", "Betrag")), 1)
						])]), L("tbody", null, [(k(!0), U(N, null, Y(r.value.invoice.allowancesCharges, (e, t) => (k(), U("tr", { key: t }, [
							L("td", null, K(e.charge ? W(S)("rechnungswerk", "Zuschlag") : W(S)("rechnungswerk", "Nachlass")), 1),
							L("td", null, K(e.reason ?? "—"), 1),
							L("td", null, K(e.vatCategory ?? "—") + " " + K(e.vatRateBp === null ? "" : W(uR)(e.vatRateBp)), 1),
							L("td", cz, K(c(e.amountCents)), 1)
						]))), 128))])])])])) : B("", !0),
						L("section", lz, [L("h3", null, K(W(S)("rechnungswerk", "Umsatzsteuer")), 1), r.value.invoice.vatBreakdown.length === 0 ? (k(), U("p", uz, K(W(S)("rechnungswerk", "Die E-Rechnung enthält keine Umsatzsteueraufschlüsselung.")), 1)) : (k(), U("div", dz, [L("table", fz, [L("thead", null, [L("tr", null, [
							L("th", null, K(W(S)("rechnungswerk", "Kategorie")), 1),
							L("th", null, K(W(S)("rechnungswerk", "Satz")), 1),
							L("th", pz, K(W(S)("rechnungswerk", "Bemessungsgrundlage")), 1),
							L("th", mz, K(W(S)("rechnungswerk", "Steuer")), 1),
							L("th", null, K(W(S)("rechnungswerk", "Befreiungsgrund")), 1)
						])]), L("tbody", null, [(k(!0), U(N, null, Y(r.value.invoice.vatBreakdown, (e, t) => (k(), U("tr", { key: t }, [
							L("td", null, K(W(cR)(e.category)), 1),
							L("td", null, K(W(uR)(e.rateBp)), 1),
							L("td", hz, K(c(e.basisCents)), 1),
							L("td", gz, K(c(e.taxCents)), 1),
							L("td", null, K([e.exemptionCode, e.exemptionReason].filter(Boolean).join(" · ") || "—"), 1)
						]))), 128))])])]))]),
						L("section", _z, [L("h3", null, K(W(S)("rechnungswerk", "Summen")), 1), L("dl", vz, [(k(!0), U(N, null, Y(_.value, (e) => (k(), U(N, { key: e.label }, [L("dt", { class: R({ "rw-einv-flag": u(e.terms) }) }, [F(K(e.label), 1), e.terms ? (k(), U("span", yz, K(e.terms), 1)) : B("", !0)], 2), L("dd", bz, K(e.value), 1)], 64))), 128))])])
					], 64)) : B("", !0)
				]));
			}
		}), [["__scopeId", "data-v-99c81c08"]])
	},
	{
		path: "/products",
		name: "products",
		component: e9
	},
	{
		path: "/text-snippets",
		name: "text-snippets",
		component: k9
	},
	{
		path: "/me",
		name: "my-contact",
		component: fw
	},
	{
		path: "/audit",
		name: "audit",
		component: oP
	},
	{
		path: "/settings",
		name: "settings",
		component: IN
	}
], Sz = function(e) {
	let t = e.matcher || function(e, t) {
		let n = [], r = /* @__PURE__ */ new Map();
		function i(e, n, r) {
			let s = !r, c = ea(e);
			c.aliasOf = r && r.record;
			let l = gn(t, e), u = [c];
			if ("alias" in e) {
				let t = typeof e.alias == "string" ? [e.alias] : e.alias;
				for (let e of t) u.push(ea(vt({}, c, {
					components: r ? r.record.components : c.components,
					path: e,
					aliasOf: r ? r.record : c
				})));
			}
			let d, f;
			for (let t of u) {
				let { path: u } = t;
				if (n && !mn(u)) {
					let e = n.record.path, r = e[e.length - 1] === "/" ? "" : "/";
					t.path = n.record.path + (u && r + u);
				}
				if (d = Ri(t, n, l), r ? r.alias.push(d) : ((f ||= d) !== d && f.alias.push(d), s && e.name && !ta(d) && a(e.name)), ra(d) && o(d), c.children) {
					let e = c.children;
					for (let t = 0; t < e.length; t++) i(e[t], d, r && r.children[t]);
				}
				r ||= d;
			}
			return f ? () => {
				a(f);
			} : Te;
		}
		function a(e) {
			if (zr(e)) {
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
					Fi(e, t[i]) < 0 ? r = i : n = i + 1;
				}
				let i = function(e) {
					let t = e;
					for (; t = t.parent;) if (ra(t) && Fi(e, t) === 0) return t;
				}(e);
				return i && (r = t.lastIndexOf(i, r - 1)), r;
			}(e, n);
			n.splice(t, 0, e), e.record.name && !ta(e) && r.set(e.record.name, e);
		}
		return t = gn(Li, t), e.forEach((e) => i(e)), {
			addRoute: i,
			resolve: function(e, t) {
				let i, a = {}, o, s;
				if ("name" in e && e.name) {
					if (!(i = r.get(e.name))) throw tt(1, { location: e });
					s = i.record.name;
					let n = zi(t.params, i.keys.filter((e) => !e.optional).concat(i.parent ? i.parent.keys.filter((e) => e.optional) : []).map((e) => e.name));
					a = vt({}, n, e.params && zi(e.params, i.keys.map((e) => e.name))), na(i, a, n), o = i.stringify(a);
				} else if (e.path != null) o = e.path, (i = n.find((e) => e.re.test(o))) && (a = i.parse(o), s = i.record.name, i.keys.forEach((e) => {
					e.optional && !a[e.name] && delete a[e.name];
				}));
				else {
					if (!(i = t.name ? r.get(t.name) : n.find((e) => e.re.test(t.path)))) throw tt(1, {
						location: e,
						currentLocation: t
					});
					s = i.record.name, a = vt({}, t.params, e.params), na(i, a, t.params), o = i.stringify(a);
				}
				let c = [], l = i;
				for (; l;) c.unshift(l.record), l = l.parent;
				return {
					name: s,
					path: o,
					params: a,
					matched: c,
					meta: c.reduce((e, t) => vt(e, t.meta), {})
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
	}(e.routes, e), n = e.parseQuery || Si, r = e.stringifyQuery || Ci, i = e.history, a = wi(), o = wi(), s = wi(), c = ze(Lr), l = ze(0), u = Lr;
	ei && e.scrollBehavior && "scrollRestoration" in history && (history.scrollRestoration = "manual");
	let f = xt.bind(null, (e) => "" + e), p = xt.bind(null, (e) => e == null ? e : function(e) {
		return function(e) {
			return Er(e).replace(dr, "%23").replace(hr, "%3F");
		}(e).replace(pr, "%2F");
	}(e)), h = xt.bind(null, kr);
	function g(e, a) {
		if (l.value, typeof e == "string") {
			a ||= e.startsWith("/") ? Lr : c.value;
			let r = jr(n, e, a.path), o = t.resolve({ path: r.path }, a), s = i.createHref(r.fullPath);
			return vt(r, o, {
				params: h(o.params),
				redirectedFrom: void 0,
				href: s
			});
		}
		a = vt({}, a || (e.path != null && e.path.startsWith("/") && !("name" in e && e.name) ? Lr : c.value));
		let o;
		e.path == null ? (o = vt({}, e, { params: p(e.params) }), a.params = p(a.params)) : o = vt({}, e, { path: jr(n, e.path, a.path).path });
		let s = t.resolve(o, a), u = e.hash || "";
		s.params = f(h(s.params));
		let d = function(e, t) {
			let n = t.query ? e(t.query) : "";
			return t.path + (n && "?") + n + (t.hash || "");
		}(r, vt({}, e, {
			hash: function(e) {
				return Er(e).replace(Sr, "{").replace(wr, "}").replace(br, "^");
			}(u),
			path: s.path
		})), m = i.createHref(d);
		return vt({
			fullPath: d,
			hash: u,
			query: r === Ci ? function(e) {
				let t = {};
				for (let n in e) {
					let r = e[n];
					r !== void 0 && (t[n] = xn(r) ? r.map((e) => e == null ? null : "" + e) : r == null ? r : "" + r);
				}
				return t;
			}(e.query) : e.query || {}
		}, s, {
			redirectedFrom: void 0,
			href: m
		});
	}
	function _(e) {
		return typeof e == "string" ? jr(n, e, c.value.path) : vt({}, e);
	}
	function v(e, t) {
		if (u !== e) return tt(8, {
			from: t,
			to: e
		});
	}
	function ee(e) {
		return b(e);
	}
	function y(e, t) {
		let n = e.matched[e.matched.length - 1];
		if (n && n.redirect) {
			let { redirect: r } = n, i = typeof r == "function" ? r(e, t) : r;
			return typeof i == "string" && (i = i.includes("?") || i.includes("#") ? i = _(i) : { path: i }, i.params = {}), vt({
				query: e.query,
				hash: e.hash,
				params: i.path == null ? e.params : {}
			}, i);
		}
	}
	function b(e, t) {
		let n = u = g(e), i = c.value, a = e.state, o = e.force, s = e.replace === !0, l = y(n, i);
		if (l) return b(vt(_(l), {
			state: typeof l == "object" ? vt({}, a, l.state) : a,
			force: o,
			replace: s
		}), t || n);
		let d = n, f;
		return d.redirectedFrom = t, !o && function(e, t, n) {
			let r = t.matched.length - 1, i = n.matched.length - 1;
			return r > -1 && r === i && Nr(t.matched[r], n.matched[i]) && Pr(t.params, n.params) && e(t.query) === e(n.query) && t.hash === n.hash;
		}(r, i, n) && (f = tt(16, {
			to: d,
			from: i
		}), E(i, i)), (f ? Promise.resolve(f) : ne(d, i)).catch((e) => yn(e) ? yn(e, 2) ? e : oe(e) : ae(e, d, i)).then((e) => {
			if (e) {
				if (yn(e, 2)) return b(vt({ replace: s }, _(e.to), {
					state: typeof e.to == "object" ? vt({}, a, e.to.state) : a,
					force: o
				}), t || d);
			} else e = re(d, i, !0, s, a);
			return S(d, i, e), e;
		});
	}
	function te(e, t) {
		let n = v(e, t);
		return n ? Promise.reject(n) : Promise.resolve();
	}
	function x(e) {
		let t = le.values().next().value;
		return t && typeof t.runWithContext == "function" ? t.runWithContext(e) : e();
	}
	function ne(e, t) {
		let n, [r, i, s] = function(e, t) {
			let n = [], r = [], i = [], a = Math.max(t.matched.length, e.matched.length);
			for (let o = 0; o < a; o++) {
				let a = t.matched[o];
				a && (e.matched.find((e) => Nr(e, a)) ? r.push(a) : n.push(a));
				let s = e.matched[o];
				s && (t.matched.find((e) => Nr(e, s)) || i.push(s));
			}
			return [
				n,
				r,
				i
			];
		}(e, t);
		n = Oi(r.reverse(), "beforeRouteLeave", e, t);
		for (let i of r) i.leaveGuards.forEach((r) => {
			n.push(Ei(r, e, t));
		});
		let c = te.bind(null, e, t);
		return n.push(c), de(n).then(() => {
			n = [];
			for (let r of a.list()) n.push(Ei(r, e, t));
			return n.push(c), de(n);
		}).then(() => {
			n = Oi(i, "beforeRouteUpdate", e, t);
			for (let r of i) r.updateGuards.forEach((r) => {
				n.push(Ei(r, e, t));
			});
			return n.push(c), de(n);
		}).then(() => {
			n = [];
			for (let r of s) if (r.beforeEnter) {
				if (xn(r.beforeEnter)) for (let i of r.beforeEnter) n.push(Ei(i, e, t));
				else n.push(Ei(r.beforeEnter, e, t));
			}
			return n.push(c), de(n);
		}).then(() => (e.matched.forEach((e) => e.enterCallbacks = {}), n = Oi(s, "beforeRouteEnter", e, t, x), n.push(c), de(n))).then(() => {
			n = [];
			for (let r of o.list()) n.push(Ei(r, e, t));
			return n.push(c), de(n);
		}).catch((e) => yn(e, 8) ? e : Promise.reject(e));
	}
	function S(e, t, n) {
		s.list().forEach((r) => x(() => r(e, t, n)));
	}
	function re(e, t, n, r, a) {
		let o = v(e, t);
		if (o) return o;
		let s = t === Lr, l = ei && (s || !n) && function(e) {
			let t = hi(e, 0), n = pi[t];
			return delete pi[t], mi(), n;
		}(e.fullPath);
		n && (r || s ? i.replace(e.fullPath, a) : i.push(e.fullPath, a)), c.value = e, E(e, t, l), oe();
	}
	let ie, C = wi(), w = wi(), T;
	function ae(e, t, n) {
		oe(e);
		let r = w.list();
		return r.length ? r.forEach((r) => r(e, t, n)) : console.error(e), Promise.reject(e);
	}
	function oe(e) {
		return T || (T = !e, ie ||= i.listen((e, t, n) => {
			if (!ue.listening) return;
			let r = g(e), a = y(r, ue.currentRoute.value);
			if (a) {
				b(vt(a, {
					replace: !0,
					force: !0
				}), r).catch(Te);
				return;
			}
			u = r;
			let o = c.value;
			ei && n.delta && gi(o.fullPath, n.delta), ne(r, o).catch((e) => yn(e, 12) ? e : yn(e, 2) ? (b(vt(_(e.to), { force: !0 }), r).then((e) => {
				yn(e, 20) && !n.delta && n.type === "pop" && i.go(-1, !1);
			}).catch(Te), Promise.reject()) : (n.delta && i.go(-n.delta, !1), ae(e, r, o))).then((e) => {
				(e ||= re(r, o, !1)) && (n.delta && !yn(e, 8) ? i.go(-n.delta, !1) : n.type === "pop" && yn(e, 20) && i.go(-1, !1)), S(r, o, e);
			}).catch(Te);
		}), C.list().forEach(([t, n]) => e ? n(e) : t()), C.reset()), e;
	}
	function E(t, n, r) {
		let { scrollBehavior: i } = e;
		return !ei || !i ? Promise.resolve() : bt().then(() => i(t, n, r || null)).then((e) => t === c.value && e && function(e) {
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
		}(e)).catch((e) => t === c.value && ae(e, t, n));
	}
	let se = (e) => i.go(e), ce, le = /* @__PURE__ */ new Set(), ue = {
		currentRoute: c,
		listening: !0,
		addRoute: function(e, n) {
			let r, i;
			zr(e) ? (r = t.getRecordMatcher(e), i = n) : i = e;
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
		push: ee,
		replace: function(e) {
			return ee(vt(_(e), { replace: !0 }));
		},
		go: se,
		back: () => se(-1),
		forward: () => se(1),
		beforeEach: a.add,
		beforeResolve: o.add,
		afterEach: s.add,
		onError: w.add,
		isReady: function() {
			return T && c.value !== Lr ? Promise.resolve() : new Promise((e, t) => {
				C.add([e, t]);
			});
		},
		install(e) {
			e.vapor || (e.component("RouterLink", ni), e.component("RouterView", li)), e.config.globalProperties.$router = ue, Object.defineProperty(e.config.globalProperties, "$route", {
				enumerable: !0,
				get: () => W(c)
			}), ei && !ce && c.value === Lr && (ce = !0, ee(i.location).catch((e) => {})), e.provide(d, ue), e.provide(m, Rr(c)), e.provide(pe, c);
			let t = e.unmount;
			le.add(e), e.unmount = function() {
				le.delete(e), le.size < 1 && (u = Lr, ie && ie(), ie = null, c.value = Lr, ce = !1, T = !1), t();
			};
		}
	};
	function de(e) {
		return e.reduce((e, t) => e.then(() => x(t)), Promise.resolve());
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
					if (ei) {
						let t = document.querySelector("base");
						e = t && t.getAttribute("href") || "/", e = e.replace(/^\w+:\/\/[^/]+/, "");
					} else e = "/";
				}
				return e[0] !== "/" && e[0] !== "#" && (e = "/" + e), e.replace(Ar, "");
			})(e);
			let t = function(e) {
				let { history: t, location: n } = window, r = { value: vi(e, n) }, i = { value: t.state };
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
						let o = vt({}, i.value, t.state, { forward: e });
						a(o.current, o, !0), _i(o.position), gi(o.current), a(e, vt({}, yi(r.value, e, null), { position: o.position + 1 }, n), !1), r.value = e;
					},
					replace: function(e, n) {
						let o = vt({}, t.state, yi(i.value.back, e, i.value.forward, !0), n, { position: i.value.position });
						a(e, o, !0), _i(o.position, !0), r.value = e;
					}
				};
			}(e), n = function(e, t, n, r) {
				let i = [], a = [], o = null, s = ({ state: a }) => {
					let s = vi(e, location), c = n.value, l = t.value, u = 0;
					if (a) {
						if (n.value = s, t.value = a, o && o === c) {
							o = null;
							return;
						}
						u = l ? a.position - l.position : 0;
					} else t.value = vt({}, l, {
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
					gi(n.value);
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
			}(e, t.state, t.location, t.replace), r = vt({
				location: "",
				base: e,
				go: function(e, t = !0) {
					t || n.pauseListeners(), history.go(e);
				},
				createHref: di.bind(null, e)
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
	routes: xz
}), Cz = null;
// src/main.js
Sz.beforeEach((e) => {
	if (typeof e.query.company != "string") return !0;
	Cz = Number(e.query.company);
	let t = { ...e.query };
	return delete t.company, {
		path: e.path,
		query: t
	};
}), Sz.afterEach((e, t, n) => {
	Cz !== null && !yn(n, Nt.aborted) && ll(Cz), Cz = null;
}), document.addEventListener("DOMContentLoaded", () => {
	let e = Oe(Ef);
	e.use(function() {
		let e = Ae(!0), t = e.run(() => M({})), n = [], r = [], i = T({
			install(e) {
				En(i), i._a = e, e.provide(Dn, i), e.config.globalProperties.$pinia = i, r.forEach((e) => n.push(e)), r = [];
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
	}()), e.use(Sz), e.use(je, { themes: { tooltip: { delay: {
		show: 100,
		hide: 0
	} } } }), e.mount(".app-rechnungswerk");
});
