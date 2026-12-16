import { $ as e, $n as t, $t as n, A as r, An as i, At as a, B as o, Bn as s, Bt as c, C as l, Cn as u, Ct as d, D as f, Dn as p, Dt as m, E as h, En as g, Et as _, F as ee, Fn as te, Ft as v, G as ne, Gn as y, Gt as b, H as re, Hn as ie, Ht as ae, I as oe, In as x, J as se, Jn as S, Jt as C, K as w, Kn as ce, Kt as T, L as le, Ln as ue, Lt as E, Mn as de, Mt as fe, Nn as D, Nt as pe, O as me, On as he, Ot as ge, Pn as _e, Pt as ve, Q as O, Qt as k, R as ye, Rn as A, S as j, Sn as be, St as M, T as xe, Tn as N, Tt as Se, U as Ce, Un as we, Ut as Te, V as Ee, Vn as De, Vt as Oe, W as ke, Wn as Ae, Wt as je, X as Me, Xn as Ne, Xt as P, Y as Pe, Yn as Fe, Yt as F, Z as Ie, Zn as Le, Zt as Re, _ as ze, _n as Be, _t as I, a as Ve, an as L, ar as He, at as Ue, bn as We, bt as Ge, cn as Ke, ct as qe, dn as Je, dt as Ye, en as R, et as z, f as Xe, fn as Ze, ft as B, g as Qe, gn as $e, gt as et, h as tt, hn as nt, ht as rt, i as it, in as V, ir as at, it as ot, j as st, jt as ct, k as lt, kt as ut, ln as dt, lt as ft, m as pt, mn as mt, mt as ht, n as gt, nn as H, nr as U, nt as _t, o as vt, on as W, or as G, ot as yt, p as bt, pn as K, pt as xt, q as St, qn as Ct, qt as q, r as wt, rr as J, rt as Tt, s as Et, sn as Dt, st as Ot, t as kt, tn as Y, tr as At, tt as jt, un as Mt, ut as Nt, v as Pt, vn as Ft, vt as It, w as Lt, wn as Rt, wt as zt, xn as X, xt as Bt, y as Vt, yn as Ht, yt as Ut, z as Wt, zn as Z, zt as Gt } from "./NcSelect-ojJDGZUV.chunk.mjs";
// node_modules/pinia/dist/pinia.js
var Kt = typeof window < "u", qt, Jt = (e) => qt = e, Yt = Symbol();
function Xt(e) {
	return e && typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" && typeof e.toJSON != "function";
}
var Zt = typeof window == "object" && window.window === window ? window : typeof self == "object" && self.self === self ? self : typeof global == "object" && global.global === global ? global : typeof globalThis == "object" ? globalThis : { HTMLElement: null };
function Qt(e, { autoBom: t = !1 } = {}) {
	return t && /^\s*(?:text\/\S*|application\/xml|\S*\/\S*\+xml)\s*;.*charset\s*=\s*utf-8/i.test(e.type) ? new Blob(["﻿", e], { type: e.type }) : e;
}
function $t(e, t, n) {
	let r = new XMLHttpRequest();
	r.open("GET", e), r.responseType = "blob", r.onload = function() {
		an(r.response, t, n);
	}, r.onerror = function() {
		console.error("could not download file");
	}, r.send();
}
function en(e) {
	let t = new XMLHttpRequest();
	t.open("HEAD", e, !1);
	try {
		t.send();
	} catch {}
	return t.status >= 200 && t.status <= 299;
}
function tn(e) {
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
var nn = typeof navigator == "object" ? navigator : { userAgent: "" }, rn = /Macintosh/.test(nn.userAgent) && /AppleWebKit/.test(nn.userAgent) && !/Safari/.test(nn.userAgent), an = Kt ? typeof HTMLAnchorElement < "u" && "download" in HTMLAnchorElement.prototype && !rn ? on : "msSaveOrOpenBlob" in nn ? sn : cn : () => {};
function on(e, t = "download", n) {
	let r = document.createElement("a");
	r.download = t, r.rel = "noopener", typeof e == "string" ? (r.href = e, r.origin === location.origin ? tn(r) : en(r.href) ? $t(e, t, n) : (r.target = "_blank", tn(r))) : (r.href = URL.createObjectURL(e), setTimeout(function() {
		URL.revokeObjectURL(r.href);
	}, 4e4), setTimeout(function() {
		tn(r);
	}, 0));
}
function sn(e, t = "download", n) {
	if (typeof e == "string") {
		if (en(e)) $t(e, t, n);
		else {
			let t = document.createElement("a");
			t.href = e, t.target = "_blank", setTimeout(function() {
				tn(t);
			});
		}
	} else navigator.msSaveOrOpenBlob(Qt(e, n), t);
}
function cn(e, t, n, r) {
	if (r ||= open("", "_blank"), r && (r.document.title = r.document.body.innerText = "downloading..."), typeof e == "string") return $t(e, t, n);
	let i = e.type === "application/octet-stream", a = /constructor/i.test(String(Zt.HTMLElement)) || "safari" in Zt, o = /CriOS\/[\d]+/.test(navigator.userAgent);
	if ((o || i && a || rn) && typeof FileReader < "u") {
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
var { assign: ln } = Object;
function un() {
	let e = s(!0), t = e.run(() => S({})), n = [], r = [], i = y({
		install(e) {
			Jt(i), i._a = e, e.provide(Yt, i), e.config.globalProperties.$pinia = i, r.forEach((e) => n.push(e)), r = [];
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
var dn = () => {};
function fn(e, t, n, r = dn) {
	e.add(t);
	let i = () => {
		e.delete(t) && r();
	};
	return !n && De() && ce(i), i;
}
function pn(e, ...t) {
	e.forEach((e) => {
		e(...t);
	});
}
var mn = (e) => e(), hn = Symbol(), gn = Symbol();
function _n(e, t) {
	e instanceof Map && t instanceof Map ? t.forEach((t, n) => e.set(n, t)) : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
	for (let n in t) {
		if (!Object.hasOwn(t, n)) continue;
		let r = t[n], i = e[n];
		if (Xt(i) && Xt(r) && Object.hasOwn(e, n) && !we(r) && !ie(r)) {
			e[n] = _n(i, r);
			let t = Le(e)[n];
			we(t) && Ae(t) && At(t);
		} else e[n] = r;
	}
	return e;
}
var vn = Symbol();
function yn(e) {
	return !e || typeof e != "object" || !Object.hasOwn(e, vn);
}
var { assign: bn } = Object;
function xn(e) {
	return !!(we(e) && e.effect);
}
function Sn(e, n, r, i) {
	let { state: a, actions: o, getters: s } = n, c = r.state.value[e], l;
	function u() {
		return c || 
		/* istanbul ignore if */
		(r.state.value[e] = a ? a() : {}), bn(t(r.state.value[e]), o, Object.keys(s || {}).reduce((t, n) => (t[n] = y(k(() => {
			Jt(r);
			let t = r._s.get(e);
			return s[n].call(t, t);
		})), t), {}));
	}
	return l = Cn(e, u, n, r, i, !0), l;
}
function Cn(e, t, n = {}, r, i, a) {
	let o, c = bn({ actions: {} }, n), l = { deep: !0 }, u, d, f = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), m, h = r.state.value[e];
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
		}) : (_n(r.state.value[e], t), n = {
			type: "patch object",
			payload: t,
			storeId: e,
			events: m
		});
		let i = g = Symbol();
		mt().then(() => {
			g === i && (u = !0);
		}), d = !0, pn(f, n, r.state.value[e]);
	}
	let ee = a ? function() {
		let { state: e } = n, t = e ? e() : {};
		this.$patch((e) => {
			bn(e, t);
		});
	} : dn;
	function te() {
		o.stop(), f.clear(), p.clear(), r._s.delete(e);
	}
	let v = (t, n = "") => {
		if (hn in t) return t[gn] = n, t;
		let i = function() {
			Jt(r);
			let n = Array.from(arguments), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
			function s(e) {
				a.add(e);
			}
			function c(e) {
				o.add(e);
			}
			pn(p, {
				args: n,
				name: i[gn],
				store: y,
				after: s,
				onError: c
			});
			let l;
			try {
				l = t.apply(this && this.$id === e ? this : y, n);
			} catch (e) {
				throw pn(o, e), e;
			}
			return l instanceof Promise ? l.then((e) => (pn(a, e), e)).catch((e) => (pn(o, e), Promise.reject(e))) : (pn(a, l), l);
		};
		return i[hn] = !0, i[gn] = n, i;
	}, ne = {
		_p: r,
		$id: e,
		$onAction: fn.bind(null, p),
		$patch: _,
		$reset: ee,
		$subscribe(t, n = {}) {
			if (f.has(t)) return dn;
			let i = fn(f, t, n.detached, () => a()), a = o.run(() => x(() => r.state.value[e], (r) => {
				(n.flush === "sync" ? d : u) && t({
					storeId: e,
					type: "direct",
					events: m
				}, r);
			}, bn({}, l, n)));
			return i;
		},
		$dispose: te
	}, y = Ct(ne);
	r._s.set(e, y);
	let b = (r._a && r._a.runWithContext || mn)(() => r._e.run(() => (o = s()).run(() => t({ action: v }))));
	for (let t in b) {
		let n = b[t];
		we(n) && !xn(n) || ie(n) ? a || (h && yn(n) && (we(n) ? n.value = h[t] : ((n instanceof Set || n instanceof Map) && n.clear(), _n(n, h[t]))), r.state.value[e][t] = n) : typeof n == "function" && (b[t] = v(n, t), c.actions[t] = n);
	}
	return bn(y, b), bn(Le(y), b), Object.defineProperty(y, "$state", {
		get: () => r.state.value[e],
		set: (e) => {
			_((t) => {
				bn(t, e);
			});
		}
	}), r._p.forEach((e) => {
		let t = o.run(() => e({
			store: y,
			app: r._a,
			pinia: r,
			options: c
		}));
		bn(y, t);
	}), h && a && n.hydrate && n.hydrate(y.$state, h), u = !0, d = !0, y;
}
function wn(e, t, n) {
	let r, i = typeof t == "function";
	r = i ? n : t;
	function a(n, a) {
		let o = Mt();
		return n ||= o ? Je(Yt, null) : null, n && Jt(n), n = qt, n._s.has(e) || (i ? Cn(e, t, r, n) : Sn(e, r, n)), n._s.get(e);
	}
	return a.$id = e, a;
}
// node_modules/vue-router/dist/RouterLink-CPUnr16d.js
var Tn = typeof document < "u", En = /#/g, Dn = /&/g, On = /\//g, kn = /=/g, An = /\?/g, jn = /\+/g, Mn = /'/g, Nn = /%5B/g, Pn = /%5D/g, Fn = /%5E/g, In = /%60/g, Ln = /%7B/g, Rn = /%7C/g, zn = /%7D/g, Bn = /%20/g;
function Vn(e) {
	return e == null ? "" : encodeURI("" + e).replace(Rn, "|").replace(Nn, "[").replace(Pn, "]");
}
function Hn(e) {
	return Vn(e).replace(Ln, "{").replace(zn, "}").replace(Fn, "^");
}
function Un(e) {
	return Vn(e).replace(jn, "%2B").replace(Bn, "+").replace(En, "%23").replace(Dn, "%26").replace(Mn, "%27").replace(In, "`").replace(Ln, "{").replace(zn, "}").replace(Fn, "^");
}
function Wn(e) {
	return Un(e).replace(kn, "%3D");
}
function Gn(e) {
	return Vn(e).replace(En, "%23").replace(An, "%3F");
}
function Kn(e) {
	return Gn(e).replace(On, "%2F");
}
function qn(e) {
	if (e == null) return null;
	try {
		return decodeURIComponent("" + e);
	} catch {}
	return "" + e;
}
var Jn = /\/$/, Yn = (e) => e.replace(Jn, "");
function Xn(e, t, n = "/") {
	let r, i = {}, a = "", o = "", s = t.indexOf("#"), c = t.indexOf("?");
	return c = s >= 0 && c > s ? -1 : c, c >= 0 && (r = t.slice(0, c), a = t.slice(c, s > 0 ? s : t.length), i = e(a.slice(1))), s >= 0 && (r ??= t.slice(0, s), o = t.slice(s, t.length)), r = ir(r ?? t, n), {
		fullPath: r + a + o,
		path: r,
		query: i,
		hash: qn(o)
	};
}
function Zn(e, t) {
	let n = t.query ? e(t.query) : "";
	return t.path + (n && "?") + n + (t.hash || "");
}
function Qn(e, t) {
	return !t || !e.toLowerCase().startsWith(t.toLowerCase()) ? e : e.slice(t.length) || "/";
}
function $n(e, t, n) {
	let r = t.matched.length - 1, i = n.matched.length - 1;
	return r > -1 && r === i && er(t.matched[r], n.matched[i]) && tr(t.params, n.params) && e(t.query) === e(n.query) && t.hash === n.hash;
}
function er(e, t) {
	return (e.aliasOf || e) === (t.aliasOf || t);
}
function tr(e, t) {
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (var n in e) if (!nr(e[n], t[n])) return !1;
	return !0;
}
function nr(e, t) {
	return Ge(e) ? rr(e, t) : Ge(t) ? rr(t, e) : (e && e.valueOf()) === (t && t.valueOf());
}
function rr(e, t) {
	return Ge(t) ? e.length === t.length && e.every((e, n) => e === t[n]) : e.length === 1 && e[0] === t;
}
function ir(e, t) {
	if (Ut(e)) return e;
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
var ar = {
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
function or(e) {
	let t = {};
	for (let n in ar) Object.defineProperty(t, n, {
		get: () => e.value[n],
		enumerable: !0
	});
	return Fe(t);
}
function sr(e) {
	return typeof e == "string" || e && typeof e == "object";
}
function cr(e) {
	return typeof e == "string" || typeof e == "symbol";
}
function lr(e) {
	let t = Je(ge), n = Je(m), r = k(() => {
		let n = U(e.to);
		return t.resolve(n);
	}), i = k(() => {
		let { matched: e } = r.value, { length: t } = e, i = e[t - 1], a = n.matched;
		if (!i || !a.length) return -1;
		let o = a.findIndex(er.bind(null, i));
		if (o > -1) return o;
		let s = hr(e[t - 2]);
		return t > 1 && hr(i) === s && a[a.length - 1].path !== s ? a.findIndex(er.bind(null, e[t - 2])) : o;
	}), a = k(() => i.value > -1 && mr(n.params, r.value.params)), o = k(() => i.value > -1 && i.value === n.matched.length - 1 && tr(n.params, r.value.params));
	function s(n = {}) {
		if (pr(n)) {
			n.preventDefault?.();
			let r = t[U(e.replace) ? "replace" : "push"](U(e.to)).catch(_);
			return e.viewTransition && typeof document < "u" && "startViewTransition" in document && document.startViewTransition(() => r), r;
		}
		return Promise.resolve();
	}
	return {
		route: r,
		href: k(() => r.value.href),
		isActive: a,
		isExactActive: o,
		navigate: s
	};
}
function ur(e) {
	return e.length === 1 ? e[0] : e;
}
var dr = /* @__PURE__ */ W({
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
	useLink: lr,
	setup(e, { slots: t }) {
		let n = Ct(lr(e)), { options: r } = Je(ge), i = k(() => ({
			[gr(e.activeClass, r.linkActiveClass, "router-link-active")]: n.isActive,
			[gr(e.exactActiveClass, r.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
		}));
		return () => {
			let r = t.default && ur(t.default(n));
			return e.custom ? r : dt("a", {
				"aria-current": n.isExactActive ? e.ariaCurrentValue : null,
				href: n.href,
				onClick: n.navigate,
				class: i.value
			}, r);
		};
	}
}), fr = /\b_blank\b/i;
function pr(e, t = e.currentTarget) {
	return !(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || e.defaultPrevented || e.button || fr.test(t?.getAttribute?.("target") || ""));
}
function mr(e, t) {
	for (let n in t) {
		let r = t[n], i = e[n];
		if (Ge(r)) {
			if (!Ge(i) || i.length !== r.length || r.some((e, t) => e.valueOf() !== i[t].valueOf())) return !1;
		} else if (r !== i) return !1;
	}
	return !0;
}
function hr(e) {
	return e ? e.aliasOf ? e.aliasOf.path : e.path : "";
}
var gr = (e, t, n) => e ?? t ?? n;
// node_modules/vue-router/dist/devtools-BbgG-2Xl.js
function _r(e) {
	if (!e) {
		if (Tn) {
			let t = document.querySelector("base");
			e = t && t.getAttribute("href") || "/", e = e.replace(/^\w+:\/\/[^/]+/, "");
		} else e = "/";
	}
	return e[0] !== "/" && e[0] !== "#" && (e = "/" + e), Yn(e);
}
var vr = /^[^#]+#/;
function yr(e, t) {
	return e.replace(vr, "#") + t;
}
function br(e, t) {
	let n = document.documentElement.getBoundingClientRect(), r = e.getBoundingClientRect();
	return {
		behavior: t.behavior,
		left: r.left - n.left - (t.left || 0),
		top: r.top - n.top - (t.top || 0)
	};
}
function xr(e) {
	let t;
	if ("el" in e) {
		let n = e.el, r = typeof n == "string" && n.startsWith("#"), i = typeof n == "string" ? r ? document.getElementById(n.slice(1)) : document.querySelector(n) : n;
		if (!i) return;
		t = br(i, e);
	} else t = e;
	"scrollBehavior" in document.documentElement.style ? window.scrollTo(t) : window.scrollTo(t.left == null ? window.scrollX : t.left, t.top == null ? window.scrollY : t.top);
}
var Sr = "vue-router:scroll";
function Cr() {
	try {
		return I({}, JSON.parse(sessionStorage[Sr]));
	} catch {
		return {};
	}
}
var wr = /*#__PURE__*/ Cr();
function Tr() {
	try {
		sessionStorage[Sr] = JSON.stringify(wr);
	} catch {}
}
function Er(e, t) {
	return (history.state ? history.state.position - t : -1) + e;
}
function Dr(e, t = 0) {
	history.scrollRestoration === "manual" && (wr[Er(e, t)] = {
		left: window.scrollX,
		top: window.scrollY
	}, Tr());
}
function Or(e) {
	let t = Er(e, 0), n = wr[t];
	return delete wr[t], Tr(), n;
}
function kr(e, t = !1) {
	for (let n in wr) {
		let r = parseInt(n, 10);
		(r === e || !t && r > e) && delete wr[n];
	}
	Tr();
}
function Ar(e) {
	let t = {};
	if (e === "" || e === "?") return t;
	let n = (e[0] === "?" ? e.slice(1) : e).split("&");
	for (let e = 0; e < n.length; ++e) {
		let r = n[e].replace(jn, " "), i = r.indexOf("="), a = qn(i < 0 ? r : r.slice(0, i)), o = i < 0 ? null : qn(r.slice(i + 1));
		if (a in t) {
			let e = t[a];
			Ge(e) || (e = t[a] = [e]), e.push(o);
		} else t[a] = o;
	}
	return t;
}
function jr(e) {
	let t = "";
	for (let n in e) {
		let r = e[n];
		n = Wn(n), r == null ? r !== void 0 && (t += (t.length ? "&" : "") + n) : (Ge(r) ? r.map((e) => e && Un(e)) : [r && Un(r)]).forEach((e) => {
			e !== void 0 && (t += (t.length ? "&" : "") + n, e != null && (t += "=" + e));
		});
	}
	return t;
}
function Mr(e) {
	let t = {};
	for (let n in e) {
		let r = e[n];
		r !== void 0 && (t[n] = Ge(r) ? r.map((e) => e == null ? null : "" + e) : r == null ? r : "" + r);
	}
	return t;
}
function Nr() {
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
function Pr(e, t, n) {
	if (Je(he, null)) return;
	let r = e.value;
	if (!r) return;
	let i = r, a = () => {
		i[t].delete(n);
	};
	We(a), Ft(a), nt(() => {
		let r = e.value;
		r && (i = r), i[t].add(n);
	}), i[t].add(n);
}
function Fr(e) {
	Pr(Je(zt, {}), "leaveGuards", e);
}
function Ir(e) {
	Pr(Je(zt, {}), "updateGuards", e);
}
function Lr(e, t, n, r, i, a = (e) => e()) {
	let o = r && (r.enterCallbacks[i] = r.enterCallbacks[i] || []);
	return () => new Promise((s, c) => {
		let l = (e) => {
			e === !1 ? c(It(4, {
				from: n,
				to: t
			})) : e instanceof Error ? c(e) : sr(e) ? c(It(2, {
				from: t,
				to: e
			})) : (o && r.enterCallbacks[i] === o && typeof e == "function" && o.push(e), s());
		}, u = a(() => e.call(r ? r.instances[i] : void 0, t, n, l)), d = Promise.resolve(u);
		e.length < 3 && (d = d.then(l)), d.catch((e) => c(e));
	});
}
function Rr(e, t) {
	return e.__vapor ? void 0 : (e.__vccOpts || e)[t];
}
function zr(e, t, n, r, i = (e) => e()) {
	let a = [];
	for (let o of e) for (let e in o.components) {
		let s = o.components[e];
		if (t === "beforeRouteEnter" || o.instances[e]) {
			if (d(s)) {
				let c = Rr(s, t);
				c && a.push(Lr(c, n, r, o, e, i));
			} else {
				let c = s();
				a.push(() => c.then((a) => {
					if (!a) throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);
					let s = Bt(a) ? a.default : a;
					o.mods[e] = a, o.components[e] = s;
					let c = Rr(s, t);
					return c && Lr(c, n, r, o, e, i)();
				}));
			}
		}
	}
	return a;
}
function Br(e, t) {
	let n = [], r = [], i = [], a = Math.max(t.matched.length, e.matched.length);
	for (let o = 0; o < a; o++) {
		let a = t.matched[o];
		a && (e.matched.find((e) => er(e, a)) ? r.push(a) : n.push(a));
		let s = e.matched[o];
		s && (t.matched.find((e) => er(e, s)) || i.push(s));
	}
	return [
		n,
		r,
		i
	];
}
// node_modules/vue-router/dist/RouterView-CuTPa8eW.js
var Vr = {
	name: {
		type: String,
		default: "default"
	},
	route: Object
};
function Hr(e) {
	let t = Je(ut), n = k(() => e.route || t.value), r = Je(ct, 0), i = k(() => {
		let e = U(r), { matched: t } = n.value, i;
		for (; (i = t[e]) && !i.components;) e++;
		return e;
	}), o = k(() => n.value.matched[i.value]);
	be(ct, k(() => i.value + 1)), be(zt, o), be(ut, n), be(m, or(n));
	let s = /* @__PURE__ */ new Set();
	be(a, s);
	let c = Ne(), l = ar;
	return x(() => [
		c.value,
		o.value,
		e.name
	], ([e, t, n], [r, i, a]) => {
		t && i && i !== t && e && e === r && (t.leaveGuards.size || (t.leaveGuards = i.leaveGuards), t.updateGuards.size || (t.updateGuards = i.updateGuards)), !e || !t || i && er(t, i) && r || (t.enterCallbacks[n] || []).forEach((t) => t(e));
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
var Ur = /*#__PURE__*/ W({
	name: "RouterView",
	inheritAttrs: !1,
	props: Vr,
	compatConfig: { MODE: 3 },
	setup(e, { attrs: t, slots: n }) {
		let [r, i, a, o, s] = Hr(e), { app: c } = Dt().appContext;
		return () => {
			let s = r.value, l = e.name, u = i.value, d = u && u.components[l];
			if (!d) return Wr(n.default, {
				Component: d,
				route: s
			});
			let f = (e) => {
				u.instances[l] = a.value, mt(() => {
					for (; !e.el && e.component;) e = e.component.subTree;
					e.el?.getRootNode() === c._container.getRootNode() && o(s);
				});
			}, p = u.props[l], m = p ? p === !0 ? s.params : typeof p == "function" ? p(s) : p : null, h = dt(d, I({}, m, t, {
				onVnodeUnmounted: (e) => {
					e.component.isUnmounted && (u.instances[l] = null);
				},
				onVnodeMounted: f,
				onVnodeUpdated: f,
				ref: a
			}));
			return Wr(n.default, {
				Component: h,
				route: s
			}) || h;
		};
	}
});
function Wr(e, t) {
	if (!e) return null;
	let n = e(t);
	return n.length === 1 ? n[0] : n;
}
var Gr = Ur;
// node_modules/vue-router/dist/useApi--qCRhwkd.js
function Kr() {
	return Je(ge);
}
function qr(e) {
	return Je(m);
}
// node_modules/vue-router/dist/vue-router.js
function Jr(e, t) {
	let { pathname: n, search: r, hash: i } = t, a = e.indexOf("#");
	if (a > -1) {
		let t = i.includes(e.slice(a)) ? e.slice(a).length : 1, n = i.slice(t);
		return n[0] !== "/" && (n = "/" + n), Qn(n, "");
	}
	return Qn(n, e) + r + i;
}
function Yr(e, t, n, r) {
	let i = [], a = [], o = null, s = ({ state: a }) => {
		let s = Jr(e, location), c = n.value, l = t.value, u = 0;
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
		Dr(n.value);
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
function Xr(e, t, n, r = !1) {
	return {
		back: e,
		current: t,
		forward: n,
		replaced: r,
		position: window.history.length
	};
}
function Zr(e) {
	let { history: t, location: n } = window, r = { value: Jr(e, n) }, i = { value: t.state };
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
		let o = I({}, t.state, Xr(i.value.back, e, i.value.forward, !0), n, { position: i.value.position });
		a(e, o, !0), kr(o.position, !0), r.value = e;
	}
	function s(e, n) {
		let o = I({}, i.value, t.state, { forward: e });
		a(o.current, o, !0), kr(o.position), Dr(o.current), a(e, I({}, Xr(r.value, e, null), { position: o.position + 1 }, n), !1), r.value = e;
	}
	return {
		location: r,
		state: i,
		push: s,
		replace: o
	};
}
function Qr(e) {
	e = _r(e);
	let t = Zr(e), n = Yr(e, t.state, t.location, t.replace);
	function r(e, t = !0) {
		t || n.pauseListeners(), history.go(e);
	}
	let i = I({
		location: "",
		base: e,
		go: r,
		createHref: yr.bind(null, e)
	}, t, n);
	return Object.defineProperty(i, "location", {
		enumerable: !0,
		get: () => t.location.value
	}), Object.defineProperty(i, "state", {
		enumerable: !0,
		get: () => t.state.value
	}), i;
}
function $r(e) {
	return e = location.host ? e || location.pathname + location.search : "", e.includes("#") || (e += "#"), Qr(e);
}
var ei = {
	type: 0,
	value: ""
}, ti = /[a-zA-Z0-9_]/;
function ni(e) {
	if (!e) return [[]];
	if (e === "/") return [[ei]];
	if (!Ut(e)) throw Error(`Invalid path "${e}"`);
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
			c === "(" ? n = 2 : ti.test(c) ? f() : (d(), n = 0, c !== "*" && c !== "?" && c !== "+" && s--);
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
var ri = "[^/]+?", ii = {
	sensitive: !1,
	strict: !1,
	start: !0,
	end: !0
}, ai = /[.+*?^${}()[\]/\\|]/g;
function oi(e, t) {
	let n = I({}, ii, t), r = [], i = n.start ? "^" : "", a = [], o = e.some((e) => e.some((e) => e.type === 1 && /\\[1-9k]/.test(e.regexp || "")));
	for (let t of e) {
		let e = t.length ? [] : [90];
		n.strict && !t.length && (i += "/");
		for (let r = 0; r < t.length; r++) {
			let s = t[r], c = 40 + (n.sensitive ? .25 : 0);
			if (s.type === 0) r || (i += "/"), i += s.value.replace(ai, "\\$&"), c += 40;
			else if (s.type === 1) {
				let { value: e, repeatable: n, optional: l, regexp: u } = s;
				a.push({
					name: e,
					repeatable: n,
					optional: l
				});
				let d = u || ri;
				if (d !== ri) {
					c += 10;
					try {
						RegExp(`(${d})`);
					} catch (t) {
						throw Error(`Invalid custom RegExp for param "${e}" (${d}): ` + t.message);
					}
				}
				let f = n && d !== ".+" && d !== ".*" ? `((?:${d})(?:/(?:${d}))*)` : `(${d})`, p = t[r + 1], m = t[r + 2];
				o || u || n || !m || m.type !== 1 || m.regexp || p.type !== 0 || (f = `([^/](?:(?!${p.value.replace(ai, "\\$&")})[^/])*)`), r || (f = l && t.length < 2 ? `(?:/${f})` : "/" + f), l && (f += "?"), i += f, c += 20, l && (c += -8), n && (c += -20), d === ".*" && (c += -50);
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
				if (Ge(c) && !o) throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);
				let l = Ge(c) ? c.join("/") : c;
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
function si(e, t) {
	let n = 0;
	for (; n < e.length && n < t.length;) {
		let r = t[n] - e[n];
		if (r) return r;
		n++;
	}
	return e.length < t.length ? e.length === 1 && e[0] === 80 ? -1 : 1 : e.length > t.length ? t.length === 1 && t[0] === 80 ? 1 : -1 : 0;
}
function ci(e, t) {
	let n = 0, r = e.score, i = t.score;
	for (; n < r.length && n < i.length;) {
		let e = si(r[n], i[n]);
		if (e) return e;
		n++;
	}
	if (Math.abs(i.length - r.length) === 1) {
		if (li(r)) return 1;
		if (li(i)) return -1;
	}
	return i.length - r.length;
}
function li(e) {
	let t = e[e.length - 1];
	return e.length > 0 && t[t.length - 1] < 0;
}
var ui = {
	strict: !1,
	end: !0,
	sensitive: !1
};
function di(e, t, n) {
	let r = oi(ni(e.path), n), i = I(r, {
		record: e,
		parent: t,
		children: [],
		alias: []
	});
	return t && !i.record.aliasOf == !t.record.aliasOf && t.children.push(i), i;
}
function fi(e, t) {
	let n = [], r = /* @__PURE__ */ new Map();
	t = Se(ui, t);
	function i(e) {
		return r.get(e);
	}
	function a(e, n, r) {
		let i = !r, s = mi(e);
		s.aliasOf = r && r.record;
		let l = Se(t, e), u = [s];
		if ("alias" in e) {
			let t = typeof e.alias == "string" ? [e.alias] : e.alias;
			for (let e of t) u.push(mi(I({}, s, {
				components: r ? r.record.components : s.components,
				path: e,
				aliasOf: r ? r.record : s
			})));
		}
		let d, f;
		for (let t of u) {
			let { path: u } = t;
			if (n && !Ut(u)) {
				let e = n.record.path, r = e[e.length - 1] === "/" ? "" : "/";
				t.path = n.record.path + (u && r + u);
			}
			if (d = di(t, n, l), r ? r.alias.push(d) : (f ||= d, f !== d && f.alias.push(d), i && e.name && !gi(d) && o(e.name)), xi(d) && c(d), s.children) {
				let e = s.children;
				for (let t = 0; t < e.length; t++) a(e[t], d, r && r.children[t]);
			}
			r ||= d;
		}
		return f ? () => {
			o(f);
		} : _;
	}
	function o(e) {
		if (cr(e)) {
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
		let t = yi(e, n);
		n.splice(t, 0, e), e.record.name && !gi(e) && r.set(e.record.name, e);
	}
	function l(e, t) {
		let i, a = {}, o, s;
		if ("name" in e && e.name) {
			if (i = r.get(e.name), !i) throw It(1, { location: e });
			s = i.record.name;
			let n = pi(t.params, i.keys.filter((e) => !e.optional).concat(i.parent ? i.parent.keys.filter((e) => e.optional) : []).map((e) => e.name));
			a = I({}, n, e.params && pi(e.params, i.keys.map((e) => e.name))), vi(i, a, n), o = i.stringify(a);
		} else if (e.path != null) o = e.path, i = n.find((e) => e.re.test(o)), i && (a = i.parse(o), s = i.record.name, i.keys.forEach((e) => {
			e.optional && !a[e.name] && delete a[e.name];
		}));
		else {
			if (i = t.name ? r.get(t.name) : n.find((e) => e.re.test(t.path)), !i) throw It(1, {
				location: e,
				currentLocation: t
			});
			s = i.record.name, a = I({}, t.params, e.params), vi(i, a, t.params), o = i.stringify(a);
		}
		let c = [], l = i;
		for (; l;) c.unshift(l.record), l = l.parent;
		return {
			name: s,
			path: o,
			params: a,
			matched: c,
			meta: _i(c)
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
function pi(e, t) {
	let n = {};
	for (let r of t) r in e && (n[r] = e[r]);
	return n;
}
function mi(e) {
	let t = {
		path: e.path,
		redirect: e.redirect,
		name: e.name,
		meta: e.meta || {},
		aliasOf: e.aliasOf,
		beforeEnter: e.beforeEnter,
		props: hi(e),
		children: e.children || [],
		instances: {},
		leaveGuards: /* @__PURE__ */ new Set(),
		updateGuards: /* @__PURE__ */ new Set(),
		enterCallbacks: {},
		components: "components" in e ? e.components || null : e.component && { default: e.component }
	};
	return Object.defineProperty(t, "mods", { value: {} }), t;
}
function hi(e) {
	let t = {}, n = e.props || !1;
	if ("component" in e) t.default = n;
	else for (let r in e.components) t[r] = typeof n == "object" ? n[r] : n;
	return t;
}
function gi(e) {
	for (; e;) {
		if (e.record.aliasOf) return !0;
		e = e.parent;
	}
	return !1;
}
function _i(e) {
	return e.reduce((e, t) => I(e, t.meta), {});
}
function vi(e, t, n) {
	for (let r in t) if (t[r] == null) {
		let i = e.keys.find((e) => e.name === r);
		i && !i.optional && r in n ? t[r] = n[r] : delete t[r];
	}
}
function yi(e, t) {
	let n = 0, r = t.length;
	for (; n !== r;) {
		let i = n + r >> 1;
		ci(e, t[i]) < 0 ? r = i : n = i + 1;
	}
	let i = bi(e);
	return i && (r = t.lastIndexOf(i, r - 1)), r;
}
function bi(e) {
	let t = e;
	for (; t = t.parent;) if (xi(t) && ci(e, t) === 0) return t;
}
function xi({ record: e }) {
	return !!(e.name || e.components && Object.keys(e.components).length || e.redirect);
}
function Si(e) {
	let t = e.matcher || fi(e.routes, e), n = e.parseQuery || Ar, r = e.stringifyQuery || jr, i = e.history, a = Nr(), o = Nr(), s = Nr(), c = Ne(ar), l = Ne(0), u = ar;
	Tn && e.scrollBehavior && "scrollRestoration" in history && (history.scrollRestoration = "manual");
	let d = et.bind(null, (e) => "" + e), f = et.bind(null, (e) => e == null ? e : Kn(e)), p = et.bind(null, qn);
	function h(e, n) {
		let r, i;
		cr(e) ? (r = t.getRecordMatcher(e), i = n) : i = e;
		let a = t.addRoute(i, r);
		return l.value++, () => {
			a(), l.value++;
		};
	}
	function g(e) {
		let n = t.getRecordMatcher(e);
		n && (t.removeRoute(n), l.value++);
	}
	function ee() {
		t.clearRoutes(), l.value++;
	}
	function te() {
		return t.getRoutes().map((e) => e.record);
	}
	function v(e) {
		return !!t.getRecordMatcher(e);
	}
	function ne(e, a) {
		if (l.value, typeof e == "string") {
			a ||= e.startsWith("/") ? ar : c.value;
			let r = Xn(n, e, a.path), o = t.resolve({ path: r.path }, a), s = i.createHref(r.fullPath);
			return I(r, o, {
				params: p(o.params),
				redirectedFrom: void 0,
				href: s
			});
		}
		a = I({}, a || (e.path != null && e.path.startsWith("/") && !("name" in e && e.name) ? ar : c.value));
		let o;
		e.path == null ? (o = I({}, e, { params: f(e.params) }), a.params = f(a.params)) : o = I({}, e, { path: Xn(n, e.path, a.path).path });
		let s = t.resolve(o, a), u = e.hash || "";
		s.params = d(p(s.params));
		let m = Zn(r, I({}, e, {
			hash: Hn(u),
			path: s.path
		})), h = i.createHref(m);
		return I({
			fullPath: m,
			hash: u,
			query: r === jr ? Mr(e.query) : e.query || {}
		}, s, {
			redirectedFrom: void 0,
			href: h
		});
	}
	function y(e) {
		return typeof e == "string" ? Xn(n, e, c.value.path) : I({}, e);
	}
	function b(e, t) {
		if (u !== e) return It(8, {
			from: t,
			to: e
		});
	}
	function re(e) {
		return oe(e);
	}
	function ie(e) {
		return re(I(y(e), { replace: !0 }));
	}
	function ae(e, t) {
		let n = e.matched[e.matched.length - 1];
		if (n && n.redirect) {
			let { redirect: r } = n, i = typeof r == "function" ? r(e, t) : r;
			return typeof i == "string" && (i = i.includes("?") || i.includes("#") ? i = y(i) : { path: i }, i.params = {}), I({
				query: e.query,
				hash: e.hash,
				params: i.path == null ? e.params : {}
			}, i);
		}
	}
	function oe(e, t) {
		let n = u = ne(e), i = c.value, a = e.state, o = e.force, s = e.replace === !0, l = ae(n, i);
		if (l) return oe(I(y(l), {
			state: typeof l == "object" ? I({}, a, l.state) : a,
			force: o,
			replace: s
		}), t || n);
		let d = n;
		d.redirectedFrom = t;
		let f;
		return !o && $n(r, i, n) && (f = It(16, {
			to: d,
			from: i
		}), pe(i, i)), (f ? Promise.resolve(f) : S(d, i)).catch((e) => M(e) ? M(e, 2) ? e : D(e) : de(e, d, i)).then((e) => {
			if (e) {
				if (M(e, 2)) return oe(I({ replace: s }, y(e.to), {
					state: typeof e.to == "object" ? I({}, a, e.to.state) : a,
					force: o
				}), t || d);
			} else e = w(d, i, !0, s, a);
			return C(d, i, e), e;
		});
	}
	function x(e, t) {
		let n = b(e, t);
		return n ? Promise.reject(n) : Promise.resolve();
	}
	function se(e) {
		let t = _e.values().next().value;
		return t && typeof t.runWithContext == "function" ? t.runWithContext(e) : e();
	}
	function S(e, t) {
		let n, [r, i, s] = Br(e, t);
		n = zr(r.reverse(), "beforeRouteLeave", e, t);
		for (let i of r) i.leaveGuards.forEach((r) => {
			n.push(Lr(r, e, t));
		});
		let c = x.bind(null, e, t);
		return n.push(c), O(n).then(() => {
			n = [];
			for (let r of a.list()) n.push(Lr(r, e, t));
			return n.push(c), O(n);
		}).then(() => {
			n = zr(i, "beforeRouteUpdate", e, t);
			for (let r of i) r.updateGuards.forEach((r) => {
				n.push(Lr(r, e, t));
			});
			return n.push(c), O(n);
		}).then(() => {
			n = [];
			for (let r of s) if (r.beforeEnter) {
				if (Ge(r.beforeEnter)) for (let i of r.beforeEnter) n.push(Lr(i, e, t));
				else n.push(Lr(r.beforeEnter, e, t));
			}
			return n.push(c), O(n);
		}).then(() => (e.matched.forEach((e) => e.enterCallbacks = {}), n = zr(s, "beforeRouteEnter", e, t, se), n.push(c), O(n))).then(() => {
			n = [];
			for (let r of o.list()) n.push(Lr(r, e, t));
			return n.push(c), O(n);
		}).catch((e) => M(e, 8) ? e : Promise.reject(e));
	}
	function C(e, t, n) {
		s.list().forEach((r) => se(() => r(e, t, n)));
	}
	function w(e, t, n, r, a) {
		let o = b(e, t);
		if (o) return o;
		let s = t === ar, l = Tn && (s || !n) && Or(e.fullPath);
		n && (r || s ? i.replace(e.fullPath, a) : i.push(e.fullPath, a)), c.value = e, pe(e, t, l), D();
	}
	let ce;
	function T() {
		ce ||= i.listen((e, t, n) => {
			if (!ve.listening) return;
			let r = ne(e), a = ae(r, ve.currentRoute.value);
			if (a) {
				oe(I(a, {
					replace: !0,
					force: !0
				}), r).catch(_);
				return;
			}
			u = r;
			let o = c.value;
			Tn && n.delta && Dr(o.fullPath, n.delta), S(r, o).catch((e) => M(e, 12) ? e : M(e, 2) ? (oe(I(y(e.to), { force: !0 }), r).then((e) => {
				M(e, 20) && !n.delta && n.type === "pop" && i.go(-1, !1);
			}).catch(_), Promise.reject()) : (n.delta && i.go(-n.delta, !1), de(e, r, o))).then((e) => {
				e ||= w(r, o, !1), e && (n.delta && !M(e, 8) ? i.go(-n.delta, !1) : n.type === "pop" && M(e, 20) && i.go(-1, !1)), C(r, o, e);
			}).catch(_);
		});
	}
	let le = Nr(), ue = Nr(), E;
	function de(e, t, n) {
		D(e);
		let r = ue.list();
		return r.length ? r.forEach((r) => r(e, t, n)) : console.error(e), Promise.reject(e);
	}
	function fe() {
		return E && c.value !== ar ? Promise.resolve() : new Promise((e, t) => {
			le.add([e, t]);
		});
	}
	function D(e) {
		return E || (E = !e, T(), le.list().forEach(([t, n]) => e ? n(e) : t()), le.reset()), e;
	}
	function pe(t, n, r) {
		let { scrollBehavior: i } = e;
		return !Tn || !i ? Promise.resolve() : mt().then(() => i(t, n, r || null)).then((e) => t === c.value && e && xr(e)).catch((e) => t === c.value && de(e, t, n));
	}
	let me = (e) => i.go(e), he, _e = /* @__PURE__ */ new Set(), ve = {
		currentRoute: c,
		listening: !0,
		addRoute: h,
		removeRoute: g,
		clearRoutes: ee,
		hasRoute: v,
		getRoutes: te,
		resolve: ne,
		options: e,
		push: re,
		replace: ie,
		go: me,
		back: () => me(-1),
		forward: () => me(1),
		beforeEach: a.add,
		beforeResolve: o.add,
		afterEach: s.add,
		onError: ue.add,
		isReady: fe,
		install(e) {
			e.vapor || (e.component("RouterLink", dr), e.component("RouterView", Gr)), e.config.globalProperties.$router = ve, Object.defineProperty(e.config.globalProperties, "$route", {
				enumerable: !0,
				get: () => U(c)
			}), Tn && !he && c.value === ar && (he = !0, re(i.location).catch((e) => {})), e.provide(ge, ve), e.provide(m, or(c)), e.provide(ut, c);
			let t = e.unmount;
			_e.add(e), e.unmount = function() {
				_e.delete(e), _e.size < 1 && (u = ar, ce && ce(), ce = null, c.value = ar, he = !1, E = !1), t();
			};
		}
	};
	function O(e) {
		return e.reduce((e, t) => e.then(() => se(t)), Promise.resolve());
	}
	return ve;
}
// node_modules/@nextcloud/vue/dist/chunks/constants2.mjs
var Ci = /* @__PURE__ */ Symbol.for("NcContent:setHasAppNavigation"), wi = /* @__PURE__ */ Symbol.for("NcContent:selector");
// node_modules/@nextcloud/vue/dist/chunks/NcContent.mjs
e(qe);
var Ti = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM140 44C132.268 44 126 50.268 126 58V292C126 299.732 132.268 306 140 306H372C379.732 306 386 299.732 386 292V58C386 50.268 379.732 44 372 44H140Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", Ei = "<!--\n  - SPDX-FileCopyrightText: 2023 Nextcloud GmbH and Nextcloud contributors\n  - SPDX-License-Identifier: AGPL-3.0-or-later\n-->\n<svg width=\"395\" height=\"314\" viewBox=\"0 0 395 314\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<rect width=\"395\" height=\"314\" rx=\"11\" fill=\"#439DCD\"/>\n<rect x=\"13\" y=\"51\" width=\"366\" height=\"248\" rx=\"8\" fill=\"white\"/>\n<rect x=\"22\" y=\"111\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"127\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"63\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"191\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"143\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"79\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"159\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"95\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<rect x=\"22\" y=\"175\" width=\"92\" height=\"12\" rx=\"6\" fill=\"#DEDEDE\"/>\n<path d=\"M288 145C277.56 147.8 265.32 149 254 149C242.68 149 230.44 147.8 220 145L218 153C225.44 155 234 156.32 242 157V209H250V185H258V209H266V157C274 156.32 282.56 155 290 153L288 145ZM254 145C258.4 145 262 141.4 262 137C262 132.6 258.4 129 254 129C249.6 129 246 132.6 246 137C246 141.4 249.6 145 254 145Z\" fill=\"#DEDEDE\"/>\n<path d=\"M43.5358 13C38.6641 13 34.535 16.2415 33.2552 20.6333C32.143 18.3038 29.7327 16.6718 26.9564 16.6718C23.1385 16.6718 20 19.7521 20 23.4993C20 27.2465 23.1385 30.3282 26.9564 30.3282C29.7327 30.3282 32.1429 28.6952 33.2552 26.3653C34.535 30.7575 38.6641 34 43.5358 34C48.3715 34 52.4796 30.8064 53.7921 26.4637C54.9249 28.7407 57.3053 30.3282 60.0421 30.3282C63.8601 30.3282 67 27.2465 67 23.4993C67 19.7521 63.8601 16.6718 60.0421 16.6718C57.3053 16.6718 54.9249 18.2583 53.7921 20.5349C52.4796 16.1926 48.3715 13 43.5358 13ZM43.5358 17.0079C47.2134 17.0079 50.1512 19.8899 50.1512 23.4993C50.1512 27.1087 47.2134 29.9921 43.5358 29.9921C39.8583 29.9921 36.9218 27.1087 36.9218 23.4993C36.9218 19.8899 39.8583 17.0079 43.5358 17.0079ZM26.9564 20.6797C28.5677 20.6797 29.8307 21.9179 29.8307 23.4993C29.8307 25.0807 28.5677 26.3203 26.9564 26.3203C25.3452 26.3203 24.0836 25.0807 24.0836 23.4993C24.0836 21.9179 25.3452 20.6797 26.9564 20.6797ZM60.0421 20.6797C61.6534 20.6797 62.9164 21.9179 62.9164 23.4993C62.9164 25.0807 61.6534 26.3203 60.0421 26.3203C58.4309 26.3203 57.1693 25.0807 57.1693 23.4993C57.1693 21.9179 58.4309 20.6797 60.0421 20.6797Z\" fill=\"white\"/>\n<rect x=\"79\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"99\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"119\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"139\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"159\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<rect x=\"179\" y=\"20\" width=\"8\" height=\"8\" rx=\"4\" fill=\"white\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M12 0C5.37258 0 0 5.37259 0 12V302C0 308.627 5.37259 314 12 314H383C389.627 314 395 308.627 395 302V12C395 5.37258 389.627 0 383 0H12ZM112 44C119.732 44 126 50.268 126 58V292C126 299.732 119.732 306 112 306H20C12.268 306 6 299.732 6 292V58C6 50.268 12.268 44 20 44H112Z\" fill=\"black\" fill-opacity=\"0.35\"/>\n</svg>\n", Di = { class: "vue-skip-actions__container" }, Oi = { class: "vue-skip-actions__headline" }, ki = { class: "vue-skip-actions__buttons" }, Ai = /* @__PURE__ */ xt(/* @__PURE__ */ W({
	__name: "NcContent",
	props: { appName: {} },
	setup(e) {
		let t = e;
		be(Ci, c), be(wi, "#content-vue"), be("appName", k(() => t.appName));
		let r = Nt(), i = S(!1), a = S(), o = k(() => a.value === "navigation" ? Ei : Ti);
		$e(() => {
			let e = document.getElementById("skip-actions");
			e && (e.innerHTML = "", e.classList.add("vue-skip-actions"));
		});
		function s() {
			fe("toggle-navigation", { open: !0 }), mt(() => {
				window.location.hash = "app-navigation-vue", document.getElementById("app-navigation-vue").focus();
			});
		}
		function c(e) {
			i.value = e, a.value ||= "navigation";
		}
		return (t, c) => (X(), H("div", {
			id: "content-vue",
			class: J(["content", [`app-${e.appName.toLowerCase()}`, { "content--legacy": U(rt) }]])
		}, [(X(), R(Re, { to: "#skip-actions" }, [n("div", Di, [
			n("div", Oi, G(U(z)("Keyboard navigation help")), 1),
			n("div", ki, [Z(L(B, {
				href: "#app-navigation-vue",
				variant: "tertiary",
				onClick: F(s, ["prevent"]),
				onFocusin: c[0] ||= (e) => a.value = "navigation",
				onMouseover: c[1] ||= (e) => a.value = "navigation"
			}, {
				default: A(() => [V(G(U(z)("Skip to app navigation")), 1)]),
				_: 1
			}, 512), [[q, i.value]]), L(B, {
				href: "#app-content-vue",
				variant: "tertiary",
				onFocusin: c[2] ||= (e) => a.value = "content",
				onMouseover: c[3] ||= (e) => a.value = "content"
			}, {
				default: A(() => [V(G(U(z)("Skip to main content")), 1)]),
				_: 1
			})]),
			Z(L(Ye, {
				class: "vue-skip-actions__image",
				svg: o.value,
				size: "auto"
			}, null, 8, ["svg"]), [[q, !U(r)]])
		])])), Rt(t.$slots, "default", {}, void 0, !0)], 2));
	}
}), [["__scopeId", "data-v-8ad15cd8"]]), ji = { name: "NcAppNavigationList" }, Mi = { class: "app-navigation-list" };
function Ni(e, t, n, r, i, a) {
	return X(), H("ul", Mi, [Rt(e.$slots, "default", {}, void 0, !0)]);
}
var Pi = /* @__PURE__ */ xt(ji, [["render", Ni], ["__scopeId", "data-v-d72957ed"]]);
// node_modules/@nextcloud/vue/dist/chunks/NcAppNavigation.mjs
e(Tt);
var Fi = { class: "app-navigation-toggle-wrapper" }, Ii = /* @__PURE__ */ xt(/* @__PURE__ */ W({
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
		let t = de(e, "open"), n = k(() => t.value ? z("Close navigation") : z("Open navigation"));
		return (e, r) => (X(), H("div", Fi, [L(U(B), {
			class: "app-navigation-toggle",
			"aria-controls": "app-navigation-vue",
			"aria-expanded": t.value ? "true" : "false",
			"aria-label": n.value,
			title: n.value,
			variant: "tertiary",
			onClick: r[0] ||= (e) => t.value = !t.value
		}, {
			icon: A(() => [L(Ye, {
				path: U(se),
				directional: ""
			}, null, 8, ["path"])]),
			_: 1
		}, 8, [
			"aria-expanded",
			"aria-label",
			"title"
		])]));
	}
}), [["__scopeId", "data-v-e8177cc7"]]), Li = [
	"aria-hidden",
	"aria-label",
	"aria-labelledby",
	"inert"
], Ri = { class: "app-navigation__search" }, zi = /* @__PURE__ */ xt(/* @__PURE__ */ W({
	__name: "NcAppNavigation",
	props: {
		ariaLabel: {},
		ariaLabelledby: {}
	},
	setup(e) {
		let t = e, r, i = Je(Ci, () => te("NcAppNavigation is not mounted inside NcContent, this is probably an error."), !1), a = _e("appNavigationContainer"), s = Nt(), c = S(!s.value), l = k(() => s.value && c.value);
		ue(() => {
			!t.ariaLabel && !t.ariaLabelledby && te("NcAppNavigation requires either `ariaLabel` or `ariaLabelledby` to be set for accessibility.");
		}), x(s, (e) => {
			c.value = !e, fe("navigation-toggled", { open: c.value });
		}), x(l, () => {
			f();
		}), Ht(() => {
			i(!0), pe("toggle-navigation", d), fe("navigation-toggled", { open: c.value }), r = O(a.value, {
				allowOutsideClick: !0,
				clickOutsideDeactivates: () => (s.value && (r.deactivate({ returnFocus: !1 }), u(!1)), !1),
				fallbackFocus: a.value,
				trapStack: o(),
				escapeDeactivates: !1
			}), f();
		}), We(() => {
			i(!1), ve("toggle-navigation", d), r.deactivate();
		});
		function u(e) {
			if (c.value === e) {
				fe("navigation-toggled", { open: c.value });
				return;
			}
			c.value = e === void 0 ? !c.value : e;
			let t = getComputedStyle(document.body), n = parseInt(t.getPropertyValue("--animation-slow")) || 200;
			setTimeout(() => {
				fe("navigation-toggled", { open: c.value });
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
			class: J(["app-navigation", {
				"app-navigation--closed": !c.value,
				"app-navigation--legacy": U(rt)
			}])
		}, [n("nav", {
			id: "app-navigation-vue",
			"aria-hidden": c.value ? "false" : "true",
			"aria-label": e.ariaLabel || void 0,
			"aria-labelledby": e.ariaLabelledby || void 0,
			class: "app-navigation__content",
			inert: !c.value || void 0,
			onKeydown: C(p, ["esc"])
		}, [
			n("div", Ri, [Rt(t.$slots, "search", {}, void 0, !0)]),
			n("div", { class: J(["app-navigation__body", { "app-navigation__body--no-list": !t.$slots.list }]) }, [Rt(t.$slots, "default", {}, void 0, !0)], 2),
			t.$slots.list ? (X(), R(Pi, {
				key: 0,
				class: "app-navigation__list"
			}, {
				default: A(() => [Rt(t.$slots, "list", {}, void 0, !0)]),
				_: 3
			})) : Y("", !0),
			Rt(t.$slots, "footer", {}, void 0, !0)
		], 40, Li), L(Ii, {
			open: c.value,
			"onUpdate:open": u
		}, null, 8, ["open"])], 2));
	}
}), [["__scopeId", "data-v-afbf8e82"]]), Bi = {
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
}, Vi = ["aria-hidden", "aria-label"], Hi = [
	"fill",
	"width",
	"height"
], Ui = { key: 0 };
function Wi(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Ui, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M7.41,15.41L12,10.83L16.59,15.41L18,14L12,8L6,14L7.41,15.41Z" }, null, -1)], 8, Hi))], 16, Vi);
}
var Gi = /* @__PURE__ */ xt(Bi, [["render", Wi]]), Ki = {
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
}, qi = ["aria-hidden", "aria-label"], Ji = [
	"fill",
	"width",
	"height"
], Yi = { key: 0 };
function Xi(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Yi, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z" }, null, -1)], 8, Ji))], 16, qi);
}
var Zi = /* @__PURE__ */ xt(Ki, [["render", Xi]]);
// node_modules/@nextcloud/vue/dist/chunks/NcInputConfirmCancel.mjs
e(_t);
var Qi = {
	name: "NcInputConfirmCancel",
	components: {
		IconArrowRight: Zi,
		IconClose: ye,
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
		return { isLegacy34: rt };
	},
	data() {
		return {
			labelConfirm: z("Confirm changes"),
			labelCancel: z("Cancel changes")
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
}, $i = ["placeholder"];
function ea(e, t, r, i, a, o) {
	let s = N("IconArrowRight"), c = N("NcButton"), l = N("IconClose");
	return X(), H("div", { class: J(["app-navigation-input-confirm", { "app-navigation-input-confirm--legacy": i.isLegacy34 }]) }, [n("form", {
		onSubmit: t[1] ||= F((...e) => o.confirm && o.confirm(...e), ["prevent"]),
		onKeydown: t[2] ||= C(F((...e) => o.cancel && o.cancel(...e), [
			"exact",
			"stop",
			"prevent"
		]), ["esc"]),
		onClick: t[3] ||= F(() => {}, ["stop", "prevent"])
	}, [
		Z(n("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.valueModel = e,
			type: "text",
			class: "app-navigation-input-confirm__input",
			placeholder: r.placeholder
		}, null, 8, $i), [[T, o.valueModel]]),
		L(c, {
			"aria-label": a.labelConfirm,
			type: "submit",
			variant: "primary",
			onClick: F(o.confirm, ["stop", "prevent"])
		}, {
			icon: A(() => [L(s, { size: 20 })]),
			_: 1
		}, 8, ["aria-label", "onClick"]),
		L(c, {
			"aria-label": a.labelCancel,
			type: "reset",
			variant: r.primary ? "primary" : "tertiary",
			onClick: F(o.cancel, ["stop", "prevent"])
		}, {
			icon: A(() => [L(l, { size: 20 })]),
			_: 1
		}, 8, [
			"aria-label",
			"variant",
			"onClick"
		])
	], 32)], 2);
}
var ta = /* @__PURE__ */ xt(Qi, [["render", ea], ["__scopeId", "data-v-6926a0b8"]]), na = /* @__PURE__ */ W({
	__name: "NcVNodes",
	props: { vnodes: {} },
	setup(e) {
		let t = e, n = D();
		function r() {
			let e = t.vnodes || n.default?.({});
			return Array.isArray(e) ? i(e) : e;
		}
		function i(e) {
			return e.length === 1 ? e[0] : e;
		}
		return (e, t) => (X(), R(p(r)));
	}
}), ra = {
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
}, ia = ["aria-hidden", "aria-label"], aa = [
	"fill",
	"width",
	"height"
], oa = { key: 0 };
function sa(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", oa, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18,2.9 17.35,2.9 16.96,3.29L15.12,5.12L18.87,8.87M3,17.25V21H6.75L17.81,9.93L14.06,6.18L3,17.25Z" }, null, -1)], 8, aa))], 16, ia);
}
var ca = /* @__PURE__ */ xt(ra, [["render", sa]]), la = {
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
}, ua = ["aria-hidden", "aria-label"], da = [
	"fill",
	"width",
	"height"
], fa = { key: 0 };
function pa(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", fa, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12.5,8C9.85,8 7.45,9 5.6,10.6L2,7V16H11L7.38,12.38C8.77,11.22 10.54,10.5 12.5,10.5C16.04,10.5 19.05,12.81 20.1,16L22.47,15.22C21.08,11.03 17.15,8 12.5,8Z" }, null, -1)], 8, da))], 16, ua);
}
var ma = /* @__PURE__ */ xt(la, [["render", pa]]);
e(ot);
var ha = {
	name: "NcAppNavigationIconCollapsible",
	components: {
		NcButton: B,
		ChevronDown: Wt,
		ChevronUp: Gi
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
		return { isLegacy34: rt };
	},
	computed: { labelButton() {
		return this.open ? z("Collapse menu") : z("Open menu");
	} },
	methods: { onClick(e) {
		this.$emit("click", e);
	} }
};
function ga(e, t, n, r, i, a) {
	let o = N("ChevronUp"), s = N("ChevronDown"), c = N("NcButton");
	return X(), R(c, {
		class: J(["icon-collapse", {
			"icon-collapse--active": n.active,
			"icon-collapse--open": n.open
		}]),
		"aria-label": a.labelButton,
		variant: n.active && r.isLegacy34 ? "tertiary-on-primary" : "tertiary",
		onClick: a.onClick
	}, {
		icon: A(() => [n.open ? (X(), R(o, {
			key: 0,
			size: 20
		})) : (X(), R(s, {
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
var _a = /* @__PURE__ */ xt(ha, [["render", ga], ["__scopeId", "data-v-cfbd3794"]]);
e(Ue, ft);
var va = {
	name: "NcAppNavigationItem",
	components: {
		NcActions: me,
		NcActionButton: oe,
		NcAppNavigationIconCollapsible: _a,
		NcInputConfirmCancel: ta,
		NcLoadingIcon: f,
		NcVNodes: na,
		Pencil: ca,
		Undo: ma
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
			default: () => le(),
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
			isMobile: Nt(),
			isLegacy34: rt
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
			return this.editLabel ? this.editLabel : z("Edit item");
		},
		undoButtonAriaLabel() {
			return z("Undo changes");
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
			this.$emit("click", e), this.to === null && this.href === null && this.allowCollapse && this.$slots.default && (this.toggleCollapse(), e.preventDefault()), e.metaKey || e.altKey || e.ctrlKey || e.shiftKey || n && (t?.(e), e.preventDefault(), this.isMobile && fe("toggle-navigation", { open: !1 }));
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
}, ya = ["id"], ba = [
	"aria-current",
	"aria-description",
	"aria-expanded",
	"href",
	"target",
	"title",
	"onClick"
], xa = {
	key: 0,
	class: "editingContainer"
}, Sa = {
	key: 1,
	class: "app-navigation-entry__deleted"
}, Ca = { class: "app-navigation-entry__deleted-description" }, wa = {
	key: 0,
	class: "app-navigation-entry__counter-wrapper"
}, Ta = {
	key: 0,
	class: "app-navigation-entry__children"
};
function Ea(e, t, r, i, a, o) {
	let s = N("NcLoadingIcon"), c = N("NcInputConfirmCancel"), l = N("Pencil"), u = N("NcActionButton"), d = N("Undo"), f = N("NcActions"), m = N("NcAppNavigationIconCollapsible");
	return X(), H("li", {
		id: r.id,
		class: J([{
			"app-navigation-entry--opened": a.opened,
			"app-navigation-entry--pinned": r.pinned,
			"app-navigation-entry--collapsible": r.allowCollapse && !!e.$slots.default
		}, "app-navigation-entry-wrapper"])
	}, [(X(), R(p(o.isRouterLink ? "router-link" : "NcVNodes"), at(Ke({ ...o.isRouterLink && {
		custom: !0,
		to: r.to
	} })), {
		default: A(({ href: p, navigate: h, isActive: g }) => [n("div", { class: J(["app-navigation-entry", {
			"app-navigation-entry--editing": a.editingActive,
			"app-navigation-entry--deleted": r.undo,
			"app-navigation-entry--legacy": i.isLegacy34,
			active: r.to && g || r.active
		}]) }, [
			r.undo ? Y("", !0) : (X(), H("a", {
				key: 0,
				class: "app-navigation-entry-link",
				"aria-current": r.active || r.to && g ? "page" : void 0,
				"aria-description": r.ariaDescription,
				"aria-expanded": e.$slots.default ? a.opened.toString() : void 0,
				href: r.href || p || "#",
				target: o.isExternal(r.href) ? "_blank" : void 0,
				title: r.title || r.name,
				onBlur: t[1] ||= (...e) => o.handleBlur && o.handleBlur(...e),
				onClick: (e) => o.onClick(e, h, p),
				onFocus: t[2] ||= (...e) => o.handleFocus && o.handleFocus(...e),
				onKeydown: t[3] ||= C(F((...e) => o.handleTab && o.handleTab(...e), ["exact"]), ["tab"])
			}, [
				n("div", { class: J(["app-navigation-entry-icon", { [r.icon]: r.icon }]) }, [r.loading ? (X(), R(s, { key: 0 })) : Rt(e.$slots, "icon", { active: r.active || r.to && g }, void 0, !0, 1)], 2),
				n("span", { class: J(["app-navigation-entry__name", { "hidden-visually": a.editingActive }]) }, G(r.name), 3),
				a.editingActive ? (X(), H("div", xa, [L(c, {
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
				])])) : Y("", !0)
			], 40, ba)),
			r.undo ? (X(), H("div", Sa, [n("div", Ca, G(r.name), 1)])) : Y("", !0),
			(e.$slots.actions || e.$slots.counter || r.editable || r.undo) && !a.editingActive ? (X(), H("div", {
				key: 2,
				class: J(["app-navigation-entry__utils", { "app-navigation-entry__utils--display-actions": r.forceDisplayActions || a.menuOpenLocalValue || r.menuOpen }])
			}, [e.$slots.counter ? (X(), H("div", wa, [Rt(e.$slots, "counter", {}, void 0, !0)])) : Y("", !0), e.$slots.actions || r.editable && !a.editingActive || r.undo ? (X(), R(f, {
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
				icon: A(() => [Rt(e.$slots, "menu-icon", {}, void 0, !0)]),
				default: A(() => [
					r.editable && !a.editingActive ? (X(), R(u, {
						key: 0,
						"aria-label": o.editButtonAriaLabel,
						onClick: o.handleEdit
					}, {
						icon: A(() => [L(l, { size: 20 })]),
						default: A(() => [V(" " + G(r.editLabel), 1)]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : Y("", !0),
					r.undo ? (X(), R(u, {
						key: 1,
						"aria-label": o.undoButtonAriaLabel,
						onClick: o.handleUndo
					}, {
						icon: A(() => [L(d, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])) : Y("", !0),
					Rt(e.$slots, "actions", {}, void 0, !0)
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
			])) : Y("", !0)], 2)) : Y("", !0),
			r.allowCollapse && e.$slots.default ? (X(), R(m, {
				key: 3,
				active: r.to && g || r.active,
				open: a.opened,
				onClick: F(o.toggleCollapse, ["prevent", "stop"])
			}, null, 8, [
				"active",
				"open",
				"onClick"
			])) : Y("", !0),
			Rt(e.$slots, "extra", {}, void 0, !0)
		], 2)]),
		_: 3
	}, 16)), o.canHaveChildren && e.$slots.default ? (X(), H("ul", Ta, [Rt(e.$slots, "default", {}, void 0, !0)])) : Y("", !0)], 10, ya);
}
var Da = /* @__PURE__ */ xt(va, [["render", Ea], ["__scopeId", "data-v-b0315290"]]), Oa = /* @__PURE__ */ Object.assign({ inheritAttrs: !1 }, {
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
		let n = t, r = e, a = i(), o = D(), s = S([]), c = k(() => s.value.reduce((e, t) => (e[~~t.id] = t) && e, {})), l = k(() => s.value.length), u = S(null), d = S(!1), f = S({
			mouseDown: !1,
			dragging: !1,
			activeSplitter: null,
			cursorOffset: 0
		}), m = S({
			splitter: null,
			timeoutId: null
		}), h = k(() => ({
			[`splitpanes splitpanes--${r.horizontal ? "horizontal" : "vertical"}`]: !0,
			"splitpanes--dragging": f.value.dragging,
			"splitpanes--ready": d.value
		})), g = () => {
			document.addEventListener("mousemove", te, { passive: !1 }), document.addEventListener("mouseup", v), "ontouchstart" in window && (document.addEventListener("touchmove", te, { passive: !1 }), document.addEventListener("touchend", v));
		}, _ = () => {
			document.removeEventListener("mousemove", te, { passive: !1 }), document.removeEventListener("mouseup", v), "ontouchstart" in window && (document.removeEventListener("touchmove", te, { passive: !1 }), document.removeEventListener("touchend", v));
		}, ee = (e, t) => {
			let n = e.target.closest(".splitpanes__splitter");
			if (n) {
				let { left: t, top: i } = n.getBoundingClientRect(), { clientX: a, clientY: o } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
				f.value.cursorOffset = r.horizontal ? o - i : a - t;
			}
			g(), f.value.mouseDown = !0, f.value.activeSplitter = t, document.documentElement.style.cursor = r.horizontal ? "row-resize" : "col-resize";
		}, te = (e) => {
			f.value.mouseDown && (e.preventDefault(), f.value.dragging || (window.getSelection()?.removeAllRanges(), f.value.dragging = !0), requestAnimationFrame(() => {
				oe(ie(e)), j("resize", { event: e }, !0);
			}));
		}, v = (e) => {
			f.value.dragging && (window.getSelection()?.removeAllRanges(), j("resized", { event: e }, !0)), f.value.mouseDown = !1, f.value.activeSplitter = null, setTimeout(() => {
				f.value.dragging = !1, _(), document.documentElement.style.cursor = "";
			}, 100);
		}, ne = (e, t) => {
			"ontouchstart" in window && (e.preventDefault(), m.value.splitter === t ? (clearTimeout(m.value.timeoutId), m.value.timeoutId = null, y(e, t), m.value.splitter = null) : (m.value.splitter = t, m.value.timeoutId = setTimeout(() => m.value.splitter = null, 500))), f.value.dragging || j("splitter-click", {
				event: e,
				index: t
			}, !0);
		}, y = (e, t) => {
			if (j("splitter-dblclick", {
				event: e,
				index: t
			}, !0), r.maximizePanes) {
				let n = 0;
				s.value = s.value.map((e, r) => (e.size = r === t ? e.max : e.min, r !== t && (n += e.min), e)), s.value[t].size -= n, j("pane-maximize", {
					event: e,
					index: t,
					pane: s.value[t]
				}), j("resized", {
					event: e,
					index: t
				}, !0);
			}
		}, b = (e, t) => {
			if (!r.keyboardStep) return;
			let n = r.horizontal ? e.key === "ArrowDown" : e.key === "ArrowRight", i = r.horizontal ? e.key === "ArrowUp" : e.key === "ArrowLeft";
			if (!n && !i) return;
			e.preventDefault(), f.value.activeSplitter = t;
			let a = (n ? 1 : -1) * (r.rtl && !r.horizontal ? -1 : 1), o = w(t) + s.value[t].size;
			se(Math.min(Math.max(o + a * r.keyboardStep, 0), 100)), j("resize", { event: e }, !0), j("resized", { event: e }, !0), f.value.activeSplitter = null;
		}, re = (e, t) => {
			let n = c.value[t];
			n && j("pane-click", {
				event: e,
				index: n.index,
				pane: n
			});
		}, ie = (e) => {
			let t = u.value.getBoundingClientRect(), { clientX: n, clientY: i } = "ontouchstart" in window && e.touches ? e.touches[0] : e;
			return {
				x: n - (r.horizontal ? 0 : f.value.cursorOffset) - t.left,
				y: i - (r.horizontal ? f.value.cursorOffset : 0) - t.top
			};
		}, ae = (e) => {
			e = e[r.horizontal ? "y" : "x"];
			let t = u.value[r.horizontal ? "clientHeight" : "clientWidth"];
			return r.rtl && !r.horizontal && (e = t - e), e * 100 / t;
		}, oe = (e) => {
			se(ae(e));
		}, se = (e) => {
			let t = f.value.activeSplitter;
			if (t === null || t >= s.value.length - 1) return;
			let n = {
				prevPanesSize: w(t),
				nextPanesSize: ce(t),
				prevReachedMinPanes: 0,
				nextReachedMinPanes: 0
			}, i = 0 + (r.pushOtherPanes ? 0 : n.prevPanesSize), a = 100 - (r.pushOtherPanes ? 0 : n.nextPanesSize);
			e = Math.max(Math.min(e, a), i);
			let o = [t, t + 1], c = s.value[o[0]] || null, l = s.value[o[1]] || null, u = c !== null && c.max < 100 && e >= c.max + n.prevPanesSize, d = l !== null && l.max < 100 && e <= 100 - (l.max + ce(t + 1));
			if (u || d) u ? (c.size = c.max, l.size = Math.min(Math.max(100 - c.max - n.prevPanesSize - n.nextPanesSize, l.min), l.max)) : (c.size = Math.min(Math.max(100 - l.max - n.prevPanesSize - ce(t + 1), c.min), c.max), l.size = l.max);
			else {
				if (r.pushOtherPanes) {
					let t = C(n, e);
					if (!t) return;
					({sums: n, panesToResize: o} = t), c = s.value[o[0]] || null, l = s.value[o[1]] || null;
				}
				c !== null && (c.size = Math.min(Math.max(e - n.prevPanesSize - n.prevReachedMinPanes, c.min), c.max)), l !== null && (l.size = Math.min(Math.max(100 - e - n.nextPanesSize - n.nextReachedMinPanes, l.min), l.max));
			}
		}, C = (e, t) => {
			let n = f.value.activeSplitter, r = [n, n + 1];
			if (t < e.prevPanesSize + s.value[r[0]].min) {
				if (r[0] = T(n).index, e.prevReachedMinPanes = 0, r[0] < n && s.value.forEach((t, i) => {
					i > r[0] && i <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), r[0] === void 0) return e.prevReachedMinPanes = 0, s.value[0].size = s.value[0].min, s.value.forEach((t, r) => {
					r > 0 && r <= n && (t.size = t.min, e.prevReachedMinPanes += t.min);
				}), s.value[r[1]].size = 100 - e.prevReachedMinPanes - s.value[0].min - e.prevPanesSize - e.nextPanesSize, null;
				e.prevPanesSize = w(r[0]);
			}
			return t > 100 - e.nextPanesSize - s.value[r[1]].min && (r[1] = le(n).index, e.nextReachedMinPanes = 0, r[1] > n + 1 && s.value.forEach((t, i) => {
				i > n && i < r[1] && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), e.nextPanesSize = r[1] === void 0 ? 0 : ce(r[1] - 1), r[1] === void 0) ? (e.nextReachedMinPanes = 0, s.value.forEach((t, r) => {
				r >= n + 1 && (t.size = t.min, e.nextReachedMinPanes += t.min);
			}), r[0] !== void 0 && (s.value[r[0]].size = 100 - e.prevPanesSize - ce(r[0] - 1)), null) : {
				sums: e,
				panesToResize: r
			};
		}, w = (e) => s.value.reduce((t, n, r) => t + (r < e ? n.size : 0), 0), ce = (e) => s.value.reduce((t, n, r) => t + (r > e + 1 ? n.size : 0), 0), T = (e) => [...s.value].reverse().find((t) => t.index < e && t.size > t.min) || {}, le = (e) => s.value.find((t) => t.index > e + 1 && t.size > t.min) || {}, ue = () => {
			let e = Array.from(u.value?.children || []);
			for (let t of e) {
				let e = t.classList.contains("splitpanes__pane"), n = t.classList.contains("splitpanes__splitter");
				!e && !n && (t.remove(), console.warn("Splitpanes: Only <pane> elements are allowed at the root of <splitpanes>. One of your DOM nodes was removed."));
			}
		}, E = (e, t, n = !1) => {
			let i = e - 1, a = document.createElement("div");
			a.classList.add("splitpanes__splitter"), n || (a.onmousedown = (e) => ee(e, i), typeof window < "u" && "ontouchstart" in window && (a.ontouchstart = (e) => ee(e, i)), a.onclick = (e) => ne(e, i + 1), r.keyboardStep && (a.setAttribute("tabindex", "0"), a.setAttribute("role", "separator"), a.setAttribute("aria-orientation", r.horizontal ? "horizontal" : "vertical"), a.onkeydown = (e) => b(e, i))), a.ondblclick = (e) => y(e, i + 1), t.parentNode.insertBefore(a, t);
		}, de = (e) => {
			e.onmousedown = null, e.onclick = null, e.ondblclick = null, e.onkeydown = null, e.remove();
		}, fe = () => {
			let e = Array.from(u.value?.children || []);
			for (let t of e) t.className.includes("splitpanes__splitter") && de(t);
			let t = 0;
			for (let n of e) n.className.includes("splitpanes__pane") && (!t && r.firstSplitter ? E(t, n, !0) : t && E(t, n), t++);
		}, pe = ({ uid: e, ...t }) => {
			let n = c.value[e];
			for (let [e, r] of Object.entries(t)) n[e] = r;
		}, me = !1, he = (e) => {
			let t = -1;
			Array.from(u.value?.children || []).some((n) => (n.className.includes("splitpanes__pane") && t++, n.isSameNode(e.el))), s.value.splice(t, 0, {
				...e,
				index: t
			}), s.value.forEach((e, t) => e.index = t), d.value && !me && (me = !0, mt(() => {
				fe(), _e({ addedPane: s.value[t] }), j("pane-add", { pane: s.value[t] }), me = !1;
			}));
		}, ge = (e) => {
			let t = s.value.findIndex((t) => t.id === e);
			s.value[t].el = null;
			let n = s.value.splice(t, 1)[0];
			s.value.forEach((e, t) => e.index = t), mt(() => {
				fe(), j("pane-remove", { pane: n }), _e({ removedPane: {
					...n,
					index: t
				} });
			});
		}, _e = (e = {}) => {
			!e.addedPane && !e.removedPane ? O() : s.value.some((e) => e.givenSize !== null || e.min || e.max < 100) ? ye(e) : ve(), d.value && j("resized");
		}, ve = () => {
			let e = 100 / l.value, t = 100, n = [], r = [];
			for (let i of s.value) i.size = Math.max(Math.min(e, i.max), i.min), t -= i.size, i.size >= i.max && n.push(i.id), i.size <= i.min && r.push(i.id);
			Math.abs(t) > .1 && A(t, n, r);
		}, O = () => {
			let e = 100, t = [], n = [], r = 0;
			for (let i of s.value) e -= i.size, i.givenSize !== null && r++, i.size >= i.max && t.push(i.id), i.size <= i.min && n.push(i.id);
			let i = 100;
			if (e > .1) {
				for (let t of s.value) t.givenSize === null && (t.size = Math.max(Math.min(e / (l.value - r), t.max), t.min)), i -= t.size;
				i > .1 && A(i, t, n);
			}
		}, ye = ({ addedPane: e, removedPane: t } = {}) => {
			let n = s.value.reduce((e, t) => e + (t.givenSize === null ? 0 : t.givenSize), 0), r = s.value.filter((e) => e.givenSize === null).length, i = r > 0 ? (100 - n) / r : 0, a = 0, o = [], c = [];
			for (let e of s.value) a -= e.size, e.size >= e.max && o.push(e.id), e.size <= e.min && c.push(e.id);
			if (!(Math.abs(a) < .1)) {
				a = 100;
				for (let e of s.value) e.givenSize === null && (e.size = Math.max(Math.min(i, e.max), e.min)), a -= e.size, e.size >= e.max && o.push(e.id), e.size <= e.min && c.push(e.id);
				Math.abs(a) > .1 && A(a, o, c);
			}
		}, A = (e, t, n) => {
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
		}, j = (e, t = void 0, i = !1) => {
			let a = t?.index ?? f.value.activeSplitter ?? null;
			n(e, {
				...t,
				...a !== null && { index: a },
				...i && a !== null && {
					prevPane: s.value[a - +!!r.firstSplitter],
					nextPane: s.value[a + +!r.firstSplitter]
				},
				panes: s.value.map((e) => ({
					min: e.min,
					max: e.max,
					size: e.size
				}))
			});
		};
		x(() => r.firstSplitter, () => fe()), x(() => r.horizontal, (e) => mt(() => {
			n("direction-changed", {
				horizontal: e,
				panes: s.value.map((e) => ({
					min: e.min,
					max: e.max,
					size: e.size
				}))
			});
		})), Ht(() => {
			ue(), fe(), _e(), j("ready"), d.value = !0;
		}), Be(() => d.value = !1);
		let M = () => {
			let { class: e, ...t } = a;
			return dt("div", {
				ref: u,
				class: [h.value, e],
				...t
			}, o.default?.());
		};
		return be("panes", s), be("indexedPanes", c), be("horizontal", k(() => r.horizontal)), be("requestUpdate", pe), be("onPaneAdd", he), be("onPaneRemove", ge), be("onPaneClick", re), (e, t) => (X(), R(p(M)));
	}
}), ka = {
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
		let t = e, n = Je("requestUpdate"), r = Je("onPaneAdd"), i = Je("horizontal"), a = Je("onPaneRemove"), o = Je("onPaneClick"), s = Dt()?.uid, c = Je("indexedPanes"), l = k(() => c.value[s]), u = S(null), d = k(() => {
			let e = isNaN(t.size) || t.size === void 0 ? 0 : parseFloat(t.size);
			return Math.max(Math.min(e, p.value), f.value);
		}), f = k(() => {
			let e = parseFloat(t.minSize);
			return isNaN(e) ? 0 : e;
		}), p = k(() => {
			let e = parseFloat(t.maxSize);
			return isNaN(e) ? 100 : e;
		}), m = k(() => {
			let e = l.value?.size ?? (t.size === void 0 ? void 0 : d.value);
			return e === void 0 ? "" : `${i.value ? "height" : "width"}: ${e}%`;
		});
		return x(() => d.value, (e) => n({
			uid: s,
			size: e
		})), x(() => f.value, (e) => n({
			uid: s,
			min: e
		})), x(() => p.value, (e) => n({
			uid: s,
			max: e
		})), Ht(() => {
			r({
				id: s,
				el: u.value,
				min: f.value,
				max: p.value,
				givenSize: t.size === void 0 ? null : d.value,
				size: d.value
			});
		}), Be(() => a(s)), (e, t) => (X(), H("div", {
			ref_key: "paneEl",
			ref: u,
			class: "splitpanes__pane",
			onClick: t[0] ||= (t) => U(o)(t, e._.uid),
			style: He(m.value)
		}, [Rt(e.$slots, "default")], 4));
	}
};
// node_modules/@nextcloud/vue/dist/chunks/appName.mjs
function Aa(e) {
	let t = !1, n;
	return (...r) => (t || (t = !0, n = e(...r)), n);
}
var ja = "missing-app-name";
try {
	ja = "rechnungswerk";
} catch {
	st.error("The `@nextcloud/vue` library was used without setting / replacing the `appName`.");
}
var Ma = ja;
function Na() {
	return U(Je("appName", Ma));
}
var Pa = Aa(() => {
	let e = Lt("core", "apps", []), t = Na();
	return e.find(({ id: e }) => e === t)?.name ?? t;
});
// node_modules/@nextcloud/vue/dist/chunks/NcAppContent.mjs
e(Ot);
var Fa = /* @__PURE__ */ xt(/* @__PURE__ */ W({
	__name: "NcAppContentDetailsToggle",
	setup(e) {
		let t = Nt();
		x(t, n), Ht(() => {
			n(t.value);
		}), Be(() => {
			t.value && n(!1);
		});
		function n(e = !0) {
			let t = document.querySelector(".app-navigation .app-navigation-toggle");
			t && (t.style.display = e ? "none" : "", e === !0 && fe("toggle-navigation", { open: !1 }));
		}
		return (e, n) => (X(), R(U(B), {
			"aria-label": U(z)("Go back to the list"),
			class: J(["app-details-toggle", { "app-details-toggle--mobile": U(t) }]),
			title: U(z)("Go back to the list"),
			variant: "tertiary"
		}, {
			icon: A(() => [L(U(Ye), {
				directional: "",
				path: U(ke)
			}, null, 8, ["path"])]),
			_: 1
		}, 8, [
			"aria-label",
			"class",
			"title"
		]));
	}
}), [["__scopeId", "data-v-a28923a1"]]), Ia = {
	key: 0,
	class: "hidden-visually"
}, La = { class: "app-content-wrapper__list" }, Ra = {
	key: 1,
	class: "app-content-wrapper"
}, za = ee("nextcloud").persist().build(), Ba = l().theming?.name ?? "Nextcloud", Va = /* @__PURE__ */ xt(/* @__PURE__ */ W({
	__name: "NcAppContent",
	props: /* @__PURE__ */ Ze({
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
	emits: /* @__PURE__ */ Ze(["resizeList", "update:showDetails"], ["update:showDetails"]),
	setup(e, { emit: t }) {
		let i = de(e, "showDetails"), a = t, o = Na(), s = Pa(), c = Nt(), l = xe(), u = h(() => e.disableSwipe ? void 0 : l.value, { onSwipeEnd(e, t) {
			Math.abs(u.lengthX.value) > 70 && (u.coordsStart.x < 150 && t === "right" ? fe("toggle-navigation", { open: !0 }) : u.coordsStart.x < 450 && t === "left" && fe("toggle-navigation", { open: !1 }));
		} }), d = S(), f = k(() => e.paneConfigKey === "" ? `pane-list-size-${o}` : `pane-list-size-${e.paneConfigKey}`), p = k(() => ({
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
		})), m = k(() => d.value ? 100 - d.value : p.value.details.size), g = k(() => {
			let t = /* @__PURE__ */ new Set();
			if (e.pageTitle) for (let n of e.pageTitle.split(" - ")) t.add(n);
			else if (e.pageHeading) {
				for (let n of e.pageHeading.split(" - ")) t.add(n);
				t.size > 0 && t.add(s);
			} else return null;
			return t.add(Ba), [...t.values()].join(" - ");
		});
		x(g, () => {
			g.value !== null && (document.title = g.value);
		}, { immediate: !0 }), x(() => e.paneConfigKey, ee, { immediate: !0 }), Ht(ee);
		function _(e) {
			let t = Math.trunc(e.panes[0].size);
			za.setItem(f.value, JSON.stringify(t)), d.value = t, a("resizeList", { size: t }), st.debug("[NcAppContent] pane config", { listPaneSize: t });
		}
		function ee() {
			let e = parseInt(za.getItem(f.value) ?? "", 10);
			!isNaN(e) && e !== d.value && (st.debug("[NcAppContent] pane config", { listPaneSize: e }), d.value = e);
		}
		return (t, a) => (X(), H("main", {
			id: "app-content-vue",
			class: J(["app-content no-snapper", { "app-content--has-list": !!t.$slots.list }])
		}, [
			e.pageHeading ? (X(), H("h1", Ia, G(e.pageHeading), 1)) : Y("", !0),
			t.$slots.list ? (X(), H(P, { key: 1 }, [U(c) || e.layout === "no-split" ? (X(), H("div", {
				key: 0,
				class: J(["app-content-wrapper app-content-wrapper--no-split", {
					"app-content-wrapper--show-details": i.value,
					"app-content-wrapper--show-list": !i.value,
					"app-content-wrapper--mobile": U(c)
				}])
			}, [
				i.value ? (X(), R(Fa, {
					key: 0,
					onClick: a[0] ||= F((e) => i.value = !1, ["stop", "prevent"])
				})) : Y("", !0),
				Z(n("div", La, [Rt(t.$slots, "list", {}, void 0, !0)], 512), [[q, !i.value]]),
				i.value ? Rt(t.$slots, "default", {}, void 0, !0, 1) : Y("", !0)
			], 2)) : e.layout === "vertical-split" || e.layout === "horizontal-split" ? (X(), H("div", Ra, [L(U(Oa), {
				horizontal: e.layout === "horizontal-split",
				class: J(["default-theme", {
					"splitpanes--horizontal": e.layout === "horizontal-split",
					"splitpanes--vertical": e.layout === "vertical-split"
				}]),
				rtl: U(r),
				onResized: _
			}, {
				default: A(() => [L(U(ka), {
					class: "splitpanes__pane-list",
					size: d.value || p.value.list.size,
					minSize: p.value.list.min,
					maxSize: p.value.list.max
				}, {
					default: A(() => [Rt(t.$slots, "list", {}, void 0, !0)]),
					_: 3
				}, 8, [
					"size",
					"minSize",
					"maxSize"
				]), L(U(ka), {
					class: "splitpanes__pane-details",
					size: m.value,
					minSize: p.value.details.min,
					maxSize: p.value.details.max
				}, {
					default: A(() => [Rt(t.$slots, "default", {}, void 0, !0)]),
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
			])])) : Y("", !0)], 64)) : Y("", !0),
			t.$slots.list ? Y("", !0) : Rt(t.$slots, "default", {}, void 0, !0, 2)
		], 2));
	}
}), [["__scopeId", "data-v-5de09463"]]), Q = (e, t) => {
	let n = e.__vccOpts || e;
	for (let [e, r] of t) n[e] = r;
	return n;
}, Ha = {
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
}, Ua = ["aria-hidden", "aria-label"], Wa = [
	"fill",
	"width",
	"height"
], Ga = { key: 0 };
function Ka(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Ga, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M13,9H18.5L13,3.5V9M6,2H14L20,8V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V4C4,2.89 4.89,2 6,2M15,18V16H6V18H15M18,14V12H6V14H18Z" }, null, -1)], 8, Wa))], 16, Ua);
}
var qa = /*#__PURE__*/ Q(Ha, [["render", Ka]]), Ja = {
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
}, Ya = ["aria-hidden", "aria-label"], Xa = [
	"fill",
	"width",
	"height"
], Za = { key: 0 };
function Qa(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Za, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M6,2A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2H6M6,4H13V9H18V20H6V4M8,12V14H16V12H8M8,16V18H13V16H8Z" }, null, -1)], 8, Xa))], 16, Ya);
}
var $a = /*#__PURE__*/ Q(Ja, [["render", Qa]]), eo = {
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
}, to = ["aria-hidden", "aria-label"], no = [
	"fill",
	"width",
	"height"
], ro = { key: 0 };
function io(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", ro, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,5.5A3.5,3.5 0 0,1 15.5,9A3.5,3.5 0 0,1 12,12.5A3.5,3.5 0 0,1 8.5,9A3.5,3.5 0 0,1 12,5.5M5,8C5.56,8 6.08,8.15 6.53,8.42C6.38,9.85 6.8,11.27 7.66,12.38C7.16,13.34 6.16,14 5,14A3,3 0 0,1 2,11A3,3 0 0,1 5,8M19,8A3,3 0 0,1 22,11A3,3 0 0,1 19,14C17.84,14 16.84,13.34 16.34,12.38C17.2,11.27 17.62,9.85 17.47,8.42C17.92,8.15 18.44,8 19,8M5.5,18.25C5.5,16.18 8.41,14.5 12,14.5C15.59,14.5 18.5,16.18 18.5,18.25V20H5.5V18.25M0,20V18.5C0,17.11 1.89,15.94 4.45,15.6C3.86,16.28 3.5,17.22 3.5,18.25V20H0M24,20H20.5V18.25C20.5,17.22 20.14,16.28 19.55,15.6C22.11,15.94 24,17.11 24,18.5V20Z" }, null, -1)], 8, no))], 16, to);
}
var ao = /*#__PURE__*/ Q(eo, [["render", io]]), oo = {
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
}, so = ["aria-hidden", "aria-label"], co = [
	"fill",
	"width",
	"height"
], lo = { key: 0 };
function uo(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", lo, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M2,10.96C1.5,10.68 1.35,10.07 1.63,9.59L3.13,7C3.24,6.8 3.41,6.66 3.6,6.58L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.66,6.72 20.82,6.88 20.91,7.08L22.36,9.6C22.64,10.08 22.47,10.69 22,10.96L21,11.54V16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V10.96C2.7,11.13 2.32,11.14 2,10.96M12,4.15V4.15L12,10.85V10.85L17.96,7.5L12,4.15M5,15.91L11,19.29V12.58L5,9.21V15.91M19,15.91V12.69L14,15.59C13.67,15.77 13.3,15.76 13,15.6V19.29L19,15.91M13.85,13.36L20.13,9.73L19.55,8.72L13.27,12.35L13.85,13.36Z" }, null, -1)], 8, co))], 16, so);
}
var fo = /*#__PURE__*/ Q(oo, [["render", uo]]), po = {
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
}, mo = ["aria-hidden", "aria-label"], ho = [
	"fill",
	"width",
	"height"
], go = { key: 0 };
function _o(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", go, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M14,17H7V15H14M17,13H7V11H17M17,9H7V7H17M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, ho))], 16, mo);
}
var vo = /*#__PURE__*/ Q(po, [["render", _o]]), yo = {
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
}, bo = ["aria-hidden", "aria-label"], xo = [
	"fill",
	"width",
	"height"
], So = { key: 0 };
function Co(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", So, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,8H4A2,2 0 0,0 2,10V14A2,2 0 0,0 4,16H5V20A1,1 0 0,0 6,21H8A1,1 0 0,0 9,20V16H12L17,20V4L12,8M15,15.6L13,14H4V10H13L15,8.4V15.6M21.5,12C21.5,13.71 20.54,15.26 19,16V8C20.53,8.75 21.5,10.3 21.5,12Z" }, null, -1)], 8, xo))], 16, bo);
}
var wo = /*#__PURE__*/ Q(yo, [["render", Co]]), To = {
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
}, Eo = ["aria-hidden", "aria-label"], Do = [
	"fill",
	"width",
	"height"
], Oo = { key: 0 };
function ko(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Oo, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M22,21H2V3H4V19H6V10H10V19H12V6H16V19H18V14H22V21Z" }, null, -1)], 8, Do))], 16, Eo);
}
var Ao = /*#__PURE__*/ Q(To, [["render", ko]]), jo = {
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
}, Mo = ["aria-hidden", "aria-label"], No = [
	"fill",
	"width",
	"height"
], Po = { key: 0 };
function Fo(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Po, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,15.5A3.5,3.5 0 0,1 8.5,12A3.5,3.5 0 0,1 12,8.5A3.5,3.5 0 0,1 15.5,12A3.5,3.5 0 0,1 12,15.5M19.43,12.97C19.47,12.65 19.5,12.33 19.5,12C19.5,11.67 19.47,11.34 19.43,11L21.54,9.37C21.73,9.22 21.78,8.95 21.66,8.73L19.66,5.27C19.54,5.05 19.27,4.96 19.05,5.05L16.56,6.05C16.04,5.66 15.5,5.32 14.87,5.07L14.5,2.42C14.46,2.18 14.25,2 14,2H10C9.75,2 9.54,2.18 9.5,2.42L9.13,5.07C8.5,5.32 7.96,5.66 7.44,6.05L4.95,5.05C4.73,4.96 4.46,5.05 4.34,5.27L2.34,8.73C2.21,8.95 2.27,9.22 2.46,9.37L4.57,11C4.53,11.34 4.5,11.67 4.5,12C4.5,12.33 4.53,12.65 4.57,12.97L2.46,14.63C2.27,14.78 2.21,15.05 2.34,15.27L4.34,18.73C4.46,18.95 4.73,19.03 4.95,18.95L7.44,17.94C7.96,18.34 8.5,18.68 9.13,18.93L9.5,21.58C9.54,21.82 9.75,22 10,22H14C14.25,22 14.46,21.82 14.5,21.58L14.87,18.93C15.5,18.67 16.04,18.34 16.56,17.94L19.05,18.95C19.27,19.03 19.54,18.95 19.66,18.73L21.66,15.27C21.78,15.05 21.73,14.78 21.54,14.63L19.43,12.97Z" }, null, -1)], 8, No))], 16, Mo);
}
var Io = /*#__PURE__*/ Q(jo, [["render", Fo]]), Lo = {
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
}, Ro = ["aria-hidden", "aria-label"], zo = [
	"fill",
	"width",
	"height"
], Bo = { key: 0 };
function Vo(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Bo, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,5A3,3 0 0,1 15,8A3,3 0 0,1 12,11A3,3 0 0,1 9,8A3,3 0 0,1 12,5M17.13,17C15.92,18.85 14.11,20.24 12,20.92C9.89,20.24 8.08,18.85 6.87,17C6.53,16.5 6.24,16 6,15.47C6,13.82 8.71,12.47 12,12.47C15.29,12.47 18,13.79 18,15.47C17.76,16 17.47,16.5 17.13,17Z" }, null, -1)], 8, zo))], 16, Ro);
}
var Ho = /*#__PURE__*/ Q(Lo, [["render", Vo]]), Uo = {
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
}, Wo = ["aria-hidden", "aria-label"], Go = [
	"fill",
	"width",
	"height"
], Ko = { key: 0 };
function qo(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Ko, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M13.5,8H12V13L16.28,15.54L17,14.33L13.5,12.25V8M13,3A9,9 0 0,0 4,12H1L4.96,16.03L9,12H6A7,7 0 0,1 13,5A7,7 0 0,1 20,12A7,7 0 0,1 13,19C11.07,19 9.32,18.21 8.06,16.94L6.64,18.36C8.27,20 10.5,21 13,21A9,9 0 0,0 22,12A9,9 0 0,0 13,3" }, null, -1)], 8, Go))], 16, Wo);
}
var Jo = /*#__PURE__*/ Q(Uo, [["render", qo]]), Yo = {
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
}, Xo = ["aria-hidden", "aria-label"], Zo = [
	"fill",
	"width",
	"height"
], Qo = { key: 0 };
function $o(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Qo, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,17A2,2 0 0,0 14,15C14,13.89 13.1,13 12,13A2,2 0 0,0 10,15A2,2 0 0,0 12,17M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V10C4,8.89 4.9,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z" }, null, -1)], 8, Zo))], 16, Xo);
}
var es = /*#__PURE__*/ Q(Yo, [["render", $o]]), ts = {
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
}, ns = ["aria-hidden", "aria-label"], rs = [
	"fill",
	"width",
	"height"
], is = { key: 0 };
function as(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", is, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M4,4H20A2,2 0 0,1 22,6V18A2,2 0 0,1 20,20H4A2,2 0 0,1 2,18V6A2,2 0 0,1 4,4M4,6V18H11V6H4M20,18V6H18.76C19,6.54 18.95,7.07 18.95,7.13C18.88,7.8 18.41,8.5 18.24,8.75L15.91,11.3L19.23,11.28L19.24,12.5L14.04,12.47L14,11.47C14,11.47 17.05,8.24 17.2,7.95C17.34,7.67 17.91,6 16.5,6C15.27,6.05 15.41,7.3 15.41,7.3L13.87,7.31C13.87,7.31 13.88,6.65 14.25,6H13V18H15.58L15.57,17.14L16.54,17.13C16.54,17.13 17.45,16.97 17.46,16.08C17.5,15.08 16.65,15.08 16.5,15.08C16.37,15.08 15.43,15.13 15.43,15.95H13.91C13.91,15.95 13.95,13.89 16.5,13.89C19.1,13.89 18.96,15.91 18.96,15.91C18.96,15.91 19,17.16 17.85,17.63L18.37,18H20M8.92,16H7.42V10.2L5.62,10.76V9.53L8.76,8.41H8.92V16Z" }, null, -1)], 8, rs))], 16, ns);
}
var os = /*#__PURE__*/ Q(ts, [["render", as]]), ss = {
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
}, cs = ["aria-hidden", "aria-label"], ls = [
	"fill",
	"width",
	"height"
], us = { key: 0 };
function ds(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", us, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M20,8L12,13L4,8V6L12,11L20,6M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, ls))], 16, cs);
}
var fs = /*#__PURE__*/ Q(ss, [["render", ds]]), ps = {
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
}, ms = ["aria-hidden", "aria-label"], hs = [
	"fill",
	"width",
	"height"
], gs = { key: 0 };
function _s(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", gs, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6H12L10,4Z" }, null, -1)], 8, hs))], 16, ms);
}
var vs = /*#__PURE__*/ Q(ps, [["render", _s]]), ys = {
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
}, bs = ["aria-hidden", "aria-label"], xs = [
	"fill",
	"width",
	"height"
], Ss = { key: 0 };
function Cs(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Ss, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M9.5,3A6.5,6.5 0 0,1 16,9.5C16,11.11 15.41,12.59 14.44,13.73L14.71,14H15.5L20.5,19L19,20.5L14,15.5V14.71L13.73,14.44C12.59,15.41 11.11,16 9.5,16A6.5,6.5 0 0,1 3,9.5A6.5,6.5 0 0,1 9.5,3M9.5,5C7,5 5,7 5,9.5C5,12 7,14 9.5,14C12,14 14,12 14,9.5C14,7 12,5 9.5,5Z" }, null, -1)], 8, xs))], 16, bs);
}
var ws = /*#__PURE__*/ Q(ys, [["render", Cs]]), Ts = {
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
}, Es = ["aria-hidden", "aria-label"], Ds = [
	"fill",
	"width",
	"height"
], Os = { key: 0 };
function ks(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Os, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,17.27L18.18,21L16.54,13.97L22,9.24L14.81,8.62L12,2L9.19,8.62L2,9.24L7.45,13.97L5.82,21L12,17.27Z" }, null, -1)], 8, Ds))], 16, Es);
}
var As = /*#__PURE__*/ Q(Ts, [["render", ks]]), js = {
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
}, Ms = ["aria-hidden", "aria-label"], Ns = [
	"fill",
	"width",
	"height"
], Ps = { key: 0 };
function Fs(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Ps, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12.87,15.07L10.33,12.56L10.36,12.53C12.1,10.59 13.34,8.36 14.07,6H17V4H10V2H8V4H1V6H12.17C11.5,7.92 10.44,9.75 9,11.35C8.07,10.32 7.3,9.19 6.69,8H4.69C5.42,9.63 6.42,11.17 7.67,12.56L2.58,17.58L4,19L9,14L12.11,17.11L12.87,15.07M18.5,10H16.5L12,22H14L15.12,19H19.87L21,22H23L18.5,10M15.88,17L17.5,12.67L19.12,17H15.88Z" }, null, -1)], 8, Ns))], 16, Ms);
}
var Is = /*#__PURE__*/ Q(js, [["render", Fs]]);
// src/api/client.ts
function Ls(e) {
	return Gt(`/apps/rechnungswerk/api/v1${e}`);
}
function Rs(e) {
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
async function zs(e) {
	try {
		let { data: t } = await Pt.get(Ls(e));
		return t;
	} catch (e) {
		throw Rs(e);
	}
}
async function Bs(e, t) {
	try {
		let { data: n } = await Pt.post(Ls(e), t);
		return n;
	} catch (e) {
		throw Rs(e);
	}
}
async function Vs(e, t) {
	try {
		let { data: n } = await Pt.patch(Ls(e), t);
		return n;
	} catch (e) {
		throw Rs(e);
	}
}
async function Hs(e, t) {
	try {
		let { data: n } = await Pt.put(Ls(e), t);
		return n;
	} catch (e) {
		throw Rs(e);
	}
}
async function Us(e) {
	try {
		let { data: t } = await Pt.delete(Ls(e));
		return t;
	} catch (e) {
		throw Rs(e);
	}
}
async function Ws(e, t, n) {
	try {
		let r = new FormData();
		r.append("file", t);
		let { data: i } = await Pt.post(Ls(e), r, { onUploadProgress: (e) => {
			n !== void 0 && e.total !== void 0 && e.total > 0 && n(Math.round(e.loaded / e.total * 100));
		} });
		return i;
	} catch (e) {
		throw Rs(e);
	}
}
// src/api/whatsnew.ts
var Gs = () => zs("/whatsnew"), Ks = () => zs("/whatsnew/all"), qs = () => Bs("/whatsnew/seen", {});
// src/utils/modalEsc.ts
function Js(e, t) {
	e.target?.closest?.(".v-select.vs--open") || t();
}
// src/werkplusLinks.ts
function Ys() {
	return Lt("rechnungswerk", "werkplusLinks", {
		buy: "",
		features: "",
		trial: ""
	});
}
// src/components/WhatsNewDialog.vue?vue&type=script&setup=true&lang.ts
var Xs = { class: "whatsnew" }, Zs = {
	key: 0,
	class: "whatsnew__empty"
}, Qs = { class: "whatsnew__version" }, $s = { class: "whatsnew__icon" }, ec = { class: "whatsnew__body" }, tc = { class: "whatsnew__entry-title" }, nc = {
	key: 0,
	class: "whatsnew__badge"
}, rc = { class: "whatsnew__entry-text" }, ic = {
	key: 0,
	class: "whatsnew__where"
}, ac = { key: 0 }, oc = ["href"], sc = { class: "actions" }, cc = "whatsnew-title", lc = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "WhatsNewDialog",
	setup(e, { expose: t }) {
		let r = Ys(), i = {
			"account-group": ao,
			"chart-bar": Ao,
			cog: Io,
			counter: os,
			email: fs,
			"file-document": qa,
			folder: vs,
			magnify: ws,
			star: As,
			translate: Is
		}, a = S(!1), o = S([]), s = S(!1), c = E("rechnungswerk", "Was ist neu in RechnungsWerk");
		function l(e) {
			return i[e] ?? As;
		}
		Ht(async () => {
			try {
				let e = await Gs();
				e.entries.length > 0 && (o.value = [{
					version: e.version,
					entries: e.entries
				}], s.value = !1, a.value = !0);
			} catch {}
		});
		async function d() {
			try {
				let e = await Ks();
				if (a.value && !s.value) return;
				o.value = e.versions, s.value = !0, a.value = !0;
			} catch {}
		}
		async function f() {
			if (a.value = !1, !s.value) try {
				await qs();
			} catch {}
		}
		return t({ openArchive: d }), (e, t) => a.value ? (X(), R(U(Vt), {
			key: 0,
			labelId: cc,
			onKeydown: t[0] ||= C((e) => U(Js)(e, f), ["esc"]),
			onClose: f
		}, {
			default: A(() => [n("div", Xs, [
				n("h2", { id: cc }, G(U(c)), 1),
				s.value && o.value.length === 0 ? (X(), H("p", Zs, G(U(E)("rechnungswerk", "Noch keine Neuerungen.")), 1)) : Y("", !0),
				(X(!0), H(P, null, u(o.value, (e) => (X(), H("div", {
					key: e.version,
					class: "whatsnew__group"
				}, [n("p", Qs, G(U(E)("rechnungswerk", "Version {version}", { version: e.version })), 1), (X(!0), H(P, null, u(e.entries, (t, i) => (X(), H("div", {
					key: e.version + "-" + i,
					class: "whatsnew__entry"
				}, [n("div", $s, [(X(), R(p(l(t.icon)), { size: 22 }))]), n("div", ec, [
					n("h3", tc, [V(G(t.title) + " ", 1), t.plus ? (X(), H("span", nc, "WerkPlus")) : Y("", !0)]),
					n("p", rc, G(t.text), 1),
					t.where ? (X(), H("p", ic, [
						V(G(U(E)("rechnungswerk", "Zu finden unter")) + " ", 1),
						n("b", null, G(t.where), 1),
						t.adminOnly ? (X(), H("span", ac, G(" " + U(E)("rechnungswerk", "(nur für Administratoren)")), 1)) : Y("", !0)
					])) : Y("", !0),
					t.plus ? (X(), H("a", {
						key: 1,
						class: "whatsnew__link",
						href: U(r).features,
						target: "_blank",
						rel: "noreferrer noopener"
					}, G(U(E)("rechnungswerk", "Mehr zu WerkPlus")), 9, oc)) : Y("", !0)
				])]))), 128))]))), 128)),
				n("div", sc, [L(U(B), {
					variant: "primary",
					onClick: f
				}, {
					default: A(() => [V(G(s.value ? U(E)("rechnungswerk", "Schließen") : U(E)("rechnungswerk", "Alles klar")), 1)]),
					_: 1
				})])
			])]),
			_: 1
		})) : Y("", !0);
	}
}), [["__scopeId", "data-v-20e2cd4c"]]), uc = () => zs("/permission-info"), dc = () => zs("/permissions"), fc = (e) => Hs("/permissions", e), pc = (e) => zs(`/principals/search?query=${encodeURIComponent(e)}`), mc = wn("permissions", () => {
	let e = S(null), t = S(!1);
	async function n() {
		try {
			e.value = await uc();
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
}), hc = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "App",
	setup(e) {
		let t = mc(), n = k(() => t.info?.hasAccess ?? !1), r = k(() => t.info?.isAdmin ?? !1), i = S(null);
		function a(e) {
			e?.preventDefault(), i.value?.openArchive();
		}
		return Ht(() => {
			t.fetch();
		}), (e, o) => {
			let s = N("router-view");
			return X(), R(U(Ai), { appName: "rechnungswerk" }, {
				default: A(() => [U(t).loaded ? n.value ? (X(), H(P, { key: 2 }, [
					L(U(zi), null, {
						footer: A(() => [
							L(U(Da), {
								name: U(E)("rechnungswerk", "Protokoll"),
								to: { name: "audit" }
							}, {
								icon: A(() => [L(Jo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(U(Da), {
								name: U(E)("rechnungswerk", "Neuerungen"),
								onClick: a
							}, {
								icon: A(() => [L(wo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(U(Da), {
								name: U(E)("rechnungswerk", "Einstellungen"),
								to: { name: "my-contact" }
							}, {
								icon: A(() => [L(Io, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							r.value ? (X(), R(U(Da), {
								key: 0,
								name: U(E)("rechnungswerk", "Verwaltung"),
								to: { name: "settings" }
							}, {
								icon: A(() => [L(Ho, { size: 20 })]),
								_: 1
							}, 8, ["name"])) : Y("", !0)
						]),
						default: A(() => [
							L(U(Da), {
								name: U(E)("rechnungswerk", "Rechnungen"),
								to: { name: "invoices" }
							}, {
								icon: A(() => [L(qa, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(U(Da), {
								name: U(E)("rechnungswerk", "Angebote"),
								to: { name: "quotes" }
							}, {
								icon: A(() => [L($a, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(U(Da), {
								name: U(E)("rechnungswerk", "Kunden"),
								to: { name: "customers" }
							}, {
								icon: A(() => [L(ao, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(U(Da), {
								name: U(E)("rechnungswerk", "Produkte"),
								to: { name: "products" }
							}, {
								icon: A(() => [L(fo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(U(Da), {
								name: U(E)("rechnungswerk", "Textbausteine"),
								to: { name: "text-snippets" }
							}, {
								icon: A(() => [L(vo, { size: 20 })]),
								_: 1
							}, 8, ["name"]),
							L(U(Da), {
								name: U(E)("rechnungswerk", "Auswertung"),
								to: { name: "reports" }
							}, {
								icon: A(() => [L(Ao, { size: 20 })]),
								_: 1
							}, 8, ["name"])
						]),
						_: 1
					}),
					L(U(Va), null, {
						default: A(() => [L(s)]),
						_: 1
					}),
					L(lc, {
						ref_key: "whatsNew",
						ref: i
					}, null, 512)
				], 64)) : (X(), R(U(Va), { key: 1 }, {
					default: A(() => [L(U(j), {
						name: U(E)("rechnungswerk", "Kein Zugriff"),
						description: U(E)("rechnungswerk", "Du bist für RechnungsWerk nicht freigeschaltet. Wende dich an einen Administrator.")
					}, {
						icon: A(() => [L(es, { size: 20 })]),
						_: 1
					}, 8, ["name", "description"])]),
					_: 1
				})) : (X(), R(U(Va), { key: 0 }, {
					default: A(() => [L(U(f), {
						class: "rw-app-loading",
						size: 44
					})]),
					_: 1
				}))]),
				_: 1
			});
		};
	}
}), [["__scopeId", "data-v-64349ca9"]]);
// node_modules/@nextcloud/vue/dist/functions/dialog/index.mjs
function gc(e, t = {}, n = {}) {
	let { container: r } = n;
	"container" in t && typeof t.container == "string" && (r ??= t.container);
	let i = (typeof r == "string" && document.querySelector(r) || document.body).appendChild(document.createElement("div"));
	return new Promise((n, r) => {
		let a = ae(e, {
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
var _c = ["role"], vc = { class: "notecard__content" }, yc = {
	key: 0,
	class: "notecard__heading"
}, bc = { class: "notecard__text" }, xc = {
	key: 0,
	class: "notecard__actions"
}, $ = /* @__PURE__ */ xt(/* @__PURE__ */ W({
	__name: "NcNoteCard",
	props: {
		heading: { default: void 0 },
		showAlert: { type: Boolean },
		text: { default: void 0 },
		type: { default: "warning" }
	},
	setup(e) {
		let t = e, r = D(), i = k(() => t.showAlert || t.type === "error"), a = k(() => {
			switch (t.type) {
				case "error": return re;
				case "success": return w;
				case "info": return Me;
				case "neutral": return Ie;
				default: return Ee;
			}
		});
		return (t, o) => (X(), H("div", {
			class: J(["notecard", {
				[`notecard--${e.type}`]: e.type,
				"notecard--legacy": U(ht),
				"notecard--with-actions": r.actions
			}]),
			role: i.value ? "alert" : "note"
		}, [
			Rt(t.$slots, "icon", {}, () => [L(U(Ye), {
				path: a.value,
				class: J(["notecard__icon", { "notecard__icon--heading": e.heading }]),
				inline: ""
			}, null, 8, ["path", "class"])], !0),
			n("div", vc, [e.heading ? (X(), H("p", yc, G(e.heading), 1)) : Y("", !0), Rt(t.$slots, "default", {}, () => [n("p", bc, G(e.text), 1)], !0)]),
			r.actions ? (X(), H("div", xc, [Rt(t.$slots, "actions", {}, void 0, !0)])) : Y("", !0)
		], 10, _c));
	}
}), [["__scopeId", "data-v-c0e644a0"]]), Sc = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-move\" viewBox=\"0 0 24 24\"><path d=\"M14,18V15H10V11H14V8L19,13M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z\" /></svg>", Cc = "<svg xmlns=\"http://www.w3.org/2000/svg\" id=\"mdi-folder-multiple\" viewBox=\"0 0 24 24\"><path d=\"M22,4H14L12,2H6A2,2 0 0,0 4,4V16A2,2 0 0,0 6,18H22A2,2 0 0,0 24,16V6A2,2 0 0,0 22,4M2,6H0V11H0V20A2,2 0 0,0 2,22H20V20H2V6Z\" /></svg>", wc = class extends Error {}, Tc = class {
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
		let { default: e } = await import("./FilePicker-qWi4RBGN-f1LuMGpx.chunk.mjs"), t = await gc(e, {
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
		if (!Array.isArray(t) || t.length === 0) throw new wc("FilePicker: No nodes selected");
		return t;
	}
	async pick() {
		let e = await this.pickNodes();
		return this.multiSelect ? e.map((e) => e.path) : e[0]?.path ?? "/";
	}
}, Ec = class {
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
		return typeof this.buttons == "function" && (Xe.warn("FilePicker buttons were set to factory, now overwritten with button object."), this.buttons = []), this.buttons.push(e), this;
	}
	setButtonFactory(e) {
		return this.buttons = e, this;
	}
	setType(e) {
		return this.buttons = (t, n) => {
			let r = [], i = t[0]?.displayname || Et(n);
			if (e === 1) {
				let e = ze("Choose");
				t.length === 1 ? e = ze("Choose {file}", { file: i }) : this.multiSelect && (e = bt("Choose %n file", "Choose %n files", t.length)), r.push({
					callback: () => {},
					label: e,
					variant: "primary"
				});
			}
			return (e === 4 || e === 3) && r.push({
				callback: () => {},
				label: i ? ze("Copy to {target}", { target: i }) : ze("Copy"),
				icon: Cc,
				variant: e === 3 ? "primary" : "secondary"
			}), (e === 4 || e === 2) && r.push({
				callback: () => {},
				label: i ? ze("Move to {target}", { target: i }) : ze("Move"),
				icon: Sc,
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
		return new Tc(this.title, this.multiSelect, this.mimeTypeFilter, this.directoriesAllowed, this.noMenu, this.buttons, this.path, this.filter, this.canPick, this.container, this.disabledNavigation);
	}
};
function Dc(e) {
	return new Ec(e);
}
// node_modules/vue-material-design-icons/InformationOutline.vue
var Oc = {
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
}, kc = ["aria-hidden", "aria-label"], Ac = [
	"fill",
	"width",
	"height"
], jc = { key: 0 };
function Mc(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", jc, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M11,17H13V11H11V17Z" }, null, -1)], 8, Ac))], 16, kc);
}
var Nc = /*#__PURE__*/ Q(Oc, [["render", Mc]]), Pc = { class: "info-icon-wrapper" }, Fc = {
	class: "info-popup",
	tabindex: "0"
}, Ic = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "InfoIcon",
	setup(e) {
		return (e, t) => (X(), H("span", Pc, [L(U(lt), {
			popupRole: "tooltip",
			noFocusTrap: ""
		}, {
			trigger: A(() => [L(Nc, {
				class: "info-icon",
				size: 14,
				tabindex: "0"
			})]),
			default: A(() => [n("div", Fc, [Rt(e.$slots, "default", {}, void 0, !0)])]),
			_: 3
		})]));
	}
}), [["__scopeId", "data-v-6c57a620"]]), Lc = {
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
}, Rc = ["aria-hidden", "aria-label"], zc = [
	"fill",
	"width",
	"height"
], Bc = { key: 0 };
function Vc(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Bc, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19,13H13V19H11V13H5V11H11V5H13V11H19V13Z" }, null, -1)], 8, zc))], 16, Rc);
}
var Hc = /*#__PURE__*/ Q(Lc, [["render", Vc]]), Uc = {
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
}, Wc = ["aria-hidden", "aria-label"], Gc = [
	"fill",
	"width",
	"height"
], Kc = { key: 0 };
function qc(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Kc, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M5,20H19V18H5M19,9H15V3H9V9H5L12,16L19,9Z" }, null, -1)], 8, Gc))], 16, Wc);
}
var Jc = /*#__PURE__*/ Q(Uc, [["render", qc]]), Yc = {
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
}, Xc = ["aria-hidden", "aria-label"], Zc = [
	"fill",
	"width",
	"height"
], Qc = { key: 0 };
function $c(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Qc, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19,21H8V7H19M19,5H8A2,2 0 0,0 6,7V21A2,2 0 0,0 8,23H19A2,2 0 0,0 21,21V7A2,2 0 0,0 19,5M16,1H4A2,2 0 0,0 2,3V17H4V3H16V1Z" }, null, -1)], 8, Zc))], 16, Xc);
}
var el = /*#__PURE__*/ Q(Yc, [["render", $c]]), tl = {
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
}, nl = ["aria-hidden", "aria-label"], rl = [
	"fill",
	"width",
	"height"
], il = { key: 0 };
function al(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", il, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M14.06,9L15,9.94L5.92,19H5V18.08L14.06,9M17.66,3C17.41,3 17.15,3.1 16.96,3.29L15.13,5.12L18.88,8.87L20.71,7.04C21.1,6.65 21.1,6 20.71,5.63L18.37,3.29C18.17,3.09 17.92,3 17.66,3M14.06,6.19L3,17.25V21H6.75L17.81,9.94L14.06,6.19Z" }, null, -1)], 8, rl))], 16, nl);
}
var ol = /*#__PURE__*/ Q(tl, [["render", al]]), sl = {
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
}, cl = ["aria-hidden", "aria-label"], ll = [
	"fill",
	"width",
	"height"
], ul = { key: 0 };
function dl(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", ul, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z" }, null, -1)], 8, ll))], 16, cl);
}
var fl = /*#__PURE__*/ Q(sl, [["render", dl]]), pl = {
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
}, ml = ["aria-hidden", "aria-label"], hl = [
	"fill",
	"width",
	"height"
], gl = { key: 0 };
function _l(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", gl, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z" }, null, -1)], 8, hl))], 16, ml);
}
var vl = /*#__PURE__*/ Q(pl, [["render", _l]]), yl = {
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
}, bl = ["aria-hidden", "aria-label"], xl = [
	"fill",
	"width",
	"height"
], Sl = { key: 0 };
function Cl(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Sl, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z" }, null, -1)], 8, xl))], 16, bl);
}
var wl = /*#__PURE__*/ Q(yl, [["render", Cl]]), Tl = {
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
}, El = ["aria-hidden", "aria-label"], Dl = [
	"fill",
	"width",
	"height"
], Ol = { key: 0 };
function kl(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Ol, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M11,18H13V16H11V18M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20,12C20,16.41 16.41,20 12,20M12,6A4,4 0 0,0 8,10H10A2,2 0 0,1 12,8A2,2 0 0,1 14,10C14,12 11,11.75 11,15H13C13,12.75 16,12.5 16,10A4,4 0 0,0 12,6Z" }, null, -1)], 8, Dl))], 16, El);
}
var Al = /*#__PURE__*/ Q(Tl, [["render", kl]]), jl = {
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
}, Ml = ["aria-hidden", "aria-label"], Nl = [
	"fill",
	"width",
	"height"
], Pl = { key: 0 };
function Fl(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Pl, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z" }, null, -1)], 8, Nl))], 16, Ml);
}
var Il = /*#__PURE__*/ Q(jl, [["render", Fl]]), Ll = {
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
}, Rl = ["aria-hidden", "aria-label"], zl = [
	"fill",
	"width",
	"height"
], Bl = { key: 0 };
function Vl(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Bl, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3M19,5V19H5V5H19Z" }, null, -1)], 8, zl))], 16, Rl);
}
var Hl = /*#__PURE__*/ Q(Ll, [["render", Vl]]), Ul = {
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
}, Wl = ["aria-hidden", "aria-label"], Gl = [
	"fill",
	"width",
	"height"
], Kl = { key: 0 };
function ql(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Kl, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M10,17L5,12L6.41,10.58L10,14.17L17.59,6.58L19,8M19,3H5C3.89,3 3,3.89 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V5C21,3.89 20.1,3 19,3Z" }, null, -1)], 8, Gl))], 16, Wl);
}
var Jl = /*#__PURE__*/ Q(Ul, [["render", ql]]), Yl = {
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
}, Xl = ["aria-hidden", "aria-label"], Zl = [
	"fill",
	"width",
	"height"
], Ql = { key: 0 };
function $l(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Ql, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z" }, null, -1)], 8, Zl))], 16, Xl);
}
var eu = /*#__PURE__*/ Q(Yl, [["render", $l]]), tu = {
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
}, nu = ["aria-hidden", "aria-label"], ru = [
	"fill",
	"width",
	"height"
], iu = { key: 0 };
function au(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", iu, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z" }, null, -1)], 8, ru))], 16, nu);
}
var ou = /*#__PURE__*/ Q(tu, [["render", au]]), su = () => zs("/invoices"), cu = (e) => zs(`/invoices/${e}`), lu = (e) => Bs("/invoices", { data: e }), uu = (e, t) => Vs(`/invoices/${e}`, { data: t }), du = (e) => Us(`/invoices/${e}`), fu = (e) => Bs(`/invoices/${e}/commit`, {}), pu = (e) => Bs(`/invoices/${e}/cancel`, {}), mu = (e) => Bs(`/invoices/${e}/duplicate`, {}), hu = (e, t) => Bs(`/invoices/${e}/pay`, t ? { date: t } : {}), gu = (e) => Bs(`/invoices/${e}/unpay`, {}), _u = (e) => Ls(`/invoices/${e}/pdf`), vu = (e) => Ls(`/invoices/${e}/preview`) + "?t=" + Date.now(), yu = (e) => {
	let t = document.createElement("a");
	t.href = _u(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, bu = (e, t) => Bs(`/invoices/${e}/send`, t), xu = (e) => Bs(`/invoices/${e}/datev`, {}), Su = wn("invoice", () => {
	let e = S([]), t = S(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await su();
		} finally {
			t.value = !1;
		}
	}
	let r = (e) => cu(e);
	async function i(e) {
		let t = await lu(e);
		return await n(), t;
	}
	async function a(e, t) {
		let r = await uu(e, t);
		return await n(), r;
	}
	async function o(t) {
		await du(t), e.value = e.value.filter((e) => e.id !== t);
	}
	async function s(e) {
		let t = await fu(e);
		return await n(), t;
	}
	async function c(e) {
		let t = await pu(e);
		return await n(), t;
	}
	async function l(e) {
		let t = await mu(e);
		return await n(), t;
	}
	async function u(e, t) {
		let r = await hu(e, t);
		return await n(), r;
	}
	async function d(e) {
		let t = await gu(e);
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
}), Cu = [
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
], wu = {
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
}, Tu = [
	1900,
	700,
	0
], Eu = "Gem. § 19 UStG enthält der Rechnungsbetrag keine Umsatzsteuer.", Du = {
	invoice: "Rechnung",
	quote: "Angebot"
}, Ou = {
	opening: "Anrede & Einleitung",
	closing: "Schlusstext"
}, ku = {
	draft: "Entwurf",
	committed: "Festgeschrieben",
	cancelled: "Storniert"
}, Au = {
	invoice: "Rechnung",
	cancellation: "Storno",
	quote: "Angebot"
}, ju = {
	draft: "Entwurf",
	open: "Offen",
	expired: "Abgelaufen",
	accepted: "Angenommen",
	rejected: "Abgelehnt",
	converted: "Übernommen",
	superseded: "Revidiert"
}, Mu = [
	"customerNumber",
	"contactPerson",
	"orderNumber",
	"referenceNumber",
	"buyerReference",
	"contractNumber",
	"projectReference",
	"supplierNumber"
], Nu = (e) => Bs("/smtp/test", e), Pu = () => zs("/settings"), Fu = (e) => Hs("/settings", { data: e }), Iu = (e) => Hs("/settings/logo", { path: e }), Lu = () => Us("/settings/logo"), Ru = (e) => `${Ls("/settings/logo")}?v=${e}`, zu = (e) => Hs("/settings/archive-folder", { path: e }), Bu = () => Us("/settings/archive-folder"), Vu = wn("settings", () => {
	let e = S(null), t = S(!1), n = S(!1), r = k(() => {
		let t = e.value?.taxRates;
		return Array.isArray(t) && t.length > 0 ? t : Tu.map((e) => ({
			rateBp: e,
			label: null
		}));
	});
	async function i() {
		t.value = !0;
		try {
			e.value = await Pu();
		} finally {
			t.value = !1;
		}
	}
	async function a(t) {
		n.value = !0;
		try {
			return e.value = await Fu(t), e.value;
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
function Hu(e) {
	return e.includes(".") ? /^\d{1,3}(\.\d{3})+$/.test(e) : /^\d*$/.test(e);
}
function Uu(e, t, n) {
	if (e == null) return null;
	let r = String(e).replace(/[\s  ]+/g, "");
	if (r === "") return null;
	let i = !1;
	if (r.startsWith("-") ? (i = !0, r = r.slice(1)) : r.startsWith("+") && (r = r.slice(1)), r === "" || !/^[0-9.,]+$/.test(r)) return null;
	let a = r.indexOf(","), o, s;
	if (a >= 0) {
		if (r.includes(",", a + 1) || (o = r.slice(0, a), s = r.slice(a + 1), s.includes("."))) return null;
	} else o = r, s = "";
	if (!Hu(o) || (o = o.split(".").join(""), o === "" && s === "") || (o === "" && (o = "0"), !/^\d+$/.test(o)) || s !== "" && !/^\d+$/.test(s) || s.length > t || (o = o.replace(/^0+/, ""), o === "" && (o = "0"), o.length > n)) return null;
	s = s.replace(/0+$/, "");
	let c = o + (s === "" ? "" : "." + s);
	return i && c !== "0" ? "-" + c : c;
}
function Wu(e) {
	return e == null || String(e).trim() === "" ? "1" : Uu(e, 3, 9);
}
function Gu(e) {
	return e == null || String(e).trim() === "" ? "0" : Uu(e, 4, 9);
}
function Ku(e) {
	if (e === null) return "";
	let [t, n] = e.split("."), r = t.startsWith("-") ? "-" : "";
	return r + (r ? t.slice(1) : t).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (n ? "," + n : "");
}
function qu(e) {
	if (e == null) return "";
	let t = String(e).trim();
	if (t === "") return "";
	if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(t)) return t;
	let n = t.startsWith("-");
	(n || t.startsWith("+")) && (t = t.slice(1));
	let [r, i = ""] = t.split("."), a = r.replace(/^0+/, "") || "0", o = i.replace(/0+$/, "");
	return Ku((n && (a !== "0" || o !== "") ? "-" : "") + a + (o === "" ? "" : "." + o));
}
// src/utils/money.ts
function Ju(e) {
	return e == null ? "" : Ku((e / 1e4).toFixed(4).replace(/(\.\d\d)(\d*?)0+$/, "$1$2"));
}
function Yu(e) {
	let t = Gu(e);
	return t === null ? 0 : Math.round(Number.parseFloat(t) * 1e4);
}
function Xu(e) {
	let t = (e ?? 0) / 1e4;
	return new Intl.NumberFormat(void 0, {
		style: "currency",
		currency: "EUR",
		minimumFractionDigits: 2,
		maximumFractionDigits: 4
	}).format(t);
}
function Zu(e) {
	let t = (e ?? 0) / 100;
	return new Intl.NumberFormat(void 0, {
		style: "currency",
		currency: "EUR"
	}).format(t);
}
function Qu(e) {
	let t = e / 100;
	return `${Number.isInteger(t) ? t : t.toFixed(1).replace(".", ",")} %`;
}
function $u(e) {
	let t = e.trim().replace(",", ".");
	return t === "" || !/^\d{1,2}(\.\d)?$/.test(t) ? null : Math.round(Number(t) * 100);
}
function ed(e) {
	let t = e / 100;
	return Number.isInteger(t) ? String(t) : t.toFixed(1).replace(".", ",");
}
// src/views/InvoicesView.vue?vue&type=script&setup=true&lang.ts
var td = { class: "rw-view" }, nd = { class: "rw-view__head" }, rd = { key: 2 }, id = { class: "rw-filterbar" }, ad = ["onClick"], od = { class: "rw-chip__n" }, sd = {
	key: 0,
	class: "rw-chip rw-chip--sum"
}, cd = { class: "rw-table-wrap" }, ld = { class: "rw-table" }, ud = { class: "rw-th-info" }, dd = { class: "rw-info-popup" }, fd = { class: "rw-info-popup__hint" }, pd = { class: "rw-info-popup__group" }, md = { class: "rw-legend__label" }, hd = { class: "rw-legend__item" }, gd = { class: "rw-legend__item" }, _d = { class: "rw-legend__item" }, vd = {
	key: 0,
	class: "rw-info-popup__group"
}, yd = { class: "rw-legend__label" }, bd = { class: "rw-legend__item" }, xd = { class: "rw-legend__item" }, Sd = { class: "rw-legend__item" }, Cd = { class: "rw-legend__item" }, wd = { class: "rw-legend__item" }, Td = { class: "num" }, Ed = { class: "rw-col-paid" }, Dd = ["onClick"], Od = { class: "rw-status-cell" }, kd = { class: "rw-nowrap" }, Ad = {
	key: 0,
	class: "rw-pill"
}, jd = { class: "num" }, Md = ["aria-label", "onKeyup"], Nd = ["title", "onClick"], Pd = { class: "rw-col-paid" }, Fd = [
	"aria-label",
	"title",
	"onClick"
], Id = { class: "rw-col-actions" }, Ld = { class: "rw-actions" }, Rd = 864e5, zd = /* @__PURE__ */ W({
	__name: "InvoicesView",
	setup(e) {
		let t = Kr(), r = Su(), i = Vu(), a = S(""), o = k(() => !!i.settings?.imapHost), s = k(() => r.invoices.some((e) => !!e.datevStatus)), c = k(() => o.value || s.value), l = [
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
		], d = S("all"), f = (e) => e.paymentStatus === "unpaid" || e.paymentStatus === "overdue", m = k(() => {
			let e = {
				all: r.invoices.length,
				open: 0,
				overdue: 0,
				paid: 0
			};
			for (let t of r.invoices) f(t) && e.open++, t.paymentStatus === "overdue" && e.overdue++, t.paymentStatus === "paid" && e.paid++;
			return e;
		}), h = k(() => r.invoices.reduce((e, t) => e + (f(t) ? t.totalCents : 0), 0)), _ = k(() => {
			switch (d.value) {
				case "open": return r.invoices.filter(f);
				case "overdue": return r.invoices.filter((e) => e.paymentStatus === "overdue");
				case "paid": return r.invoices.filter((e) => e.paymentStatus === "paid");
				default: return r.invoices;
			}
		});
		function ee(e) {
			return e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e);
		}
		function te(e) {
			let t = ee(e);
			t.setHours(0, 0, 0, 0);
			let n = /* @__PURE__ */ new Date();
			return n.setHours(0, 0, 0, 0), Math.round((t.getTime() - n.getTime()) / Rd);
		}
		function v(e) {
			return e ? ee(e).toLocaleDateString(void 0, {
				day: "numeric",
				month: "numeric"
			}) : "";
		}
		let ne = (e) => e.paymentStatus === "overdue" ? "rw-amt-overdue" : e.paymentStatus === "paid" ? "rw-amt-paid" : "";
		function y(e) {
			if (e.paymentStatus === "paid") return e.paidAt ? E("rechnungswerk", "bezahlt am {date}", { date: v(e.paidAt) }) : E("rechnungswerk", "bezahlt");
			if (!e.dueDate) return "";
			let t = te(e.dueDate);
			if (e.paymentStatus === "overdue") {
				let e = -t;
				return e === 1 ? E("rechnungswerk", "1 Tag überfällig") : E("rechnungswerk", "{days} Tage überfällig", { days: String(e) });
			}
			return e.paymentStatus === "unpaid" ? t <= 0 ? E("rechnungswerk", "fällig heute") : t === 1 ? E("rechnungswerk", "fällig morgen ({date})", { date: v(e.dueDate) }) : E("rechnungswerk", "fällig in {days} Tagen ({date})", {
				days: String(t),
				date: v(e.dueDate)
			}) : "";
		}
		let b = (e) => e.paymentStatus === "paid" ? E("rechnungswerk", "Als unbezahlt markieren") : E("rechnungswerk", "Als bezahlt markieren");
		function re(e) {
			return e.paymentStatus === "paid" ? e.paidAt ? E("rechnungswerk", "Bezahlt am {date} – klicken, um die Zahlung zurückzunehmen", { date: v(e.paidAt) }) : E("rechnungswerk", "Bezahlt – klicken, um die Zahlung zurückzunehmen") : E("rechnungswerk", "Als bezahlt markieren");
		}
		async function ie(e) {
			a.value = "";
			try {
				e.paymentStatus === "paid" ? await r.markUnpaid(e.id) : await r.markPaid(e.id);
			} catch (e) {
				a.value = e.message ?? E("rechnungswerk", "Zahlungsstatus konnte nicht geändert werden");
			}
		}
		let ae = S(null), oe = S("");
		function x(e) {
			let t = e ? ee(e) : /* @__PURE__ */ new Date(), n = String(t.getMonth() + 1).padStart(2, "0"), r = String(t.getDate()).padStart(2, "0");
			return `${t.getFullYear()}-${n}-${r}`;
		}
		function se(e) {
			a.value = "", oe.value = x(e.paidAt), ae.value = e.id;
		}
		function w() {
			ae.value = null;
		}
		async function ce(e) {
			if (!oe.value) w();
			else {
				a.value = "";
				try {
					await r.markPaid(e.id, oe.value), ae.value = null;
				} catch (e) {
					a.value = e.message ?? E("rechnungswerk", "Zahldatum konnte nicht geändert werden");
				}
			}
		}
		let le = {
			draft: ol,
			committed: es,
			cancelled: fl
		}, ue = {
			pending: wl,
			confirmed: vl,
			unknown: Al,
			failed: fl,
			send_failed: Il,
			sending: Al
		}, de = (e) => le[e] ?? qa, fe = (e) => e ? ue[e] ?? null : null, D = {
			pending: E("rechnungswerk", "An DATEV gesendet – Bestätigung ausstehend"),
			confirmed: E("rechnungswerk", "Von DATEV bestätigt (Beleg angenommen)"),
			unknown: E("rechnungswerk", "DATEV-Antwort prüfen"),
			failed: E("rechnungswerk", "Von DATEV abgelehnt"),
			send_failed: E("rechnungswerk", "Nicht an DATEV gesendet, im Editor nachsenden"),
			sending: E("rechnungswerk", "DATEV-Versand unklar, nach 20 Minuten im Editor erneut senden")
		}, pe = (e) => D[e] ?? "", me = (e) => E("rechnungswerk", ku[e] ?? e), he = (e) => E("rechnungswerk", Au[e] ?? e), ge = (e) => e.relatedNumber ? E("rechnungswerk", "{type} zu Rechnung {number}", {
			type: he(e.invoiceType),
			number: e.relatedNumber
		}) : he(e.invoiceType);
		function _e(e) {
			return e ? new Date(e).toLocaleDateString() : "—";
		}
		Ht(() => {
			r.fetchAll().catch((e) => {
				a.value = e.message ?? E("rechnungswerk", "Laden fehlgeschlagen");
			}), i.fetch().catch(() => {});
		});
		function ve() {
			t.push({ name: "invoice-new" });
		}
		function O(e) {
			t.push({
				name: "invoice-detail",
				params: { id: String(e) }
			});
		}
		function ye(e) {
			yu(e);
		}
		async function be(e) {
			a.value = "";
			try {
				let n = await r.duplicate(e);
				n.warnings?.includes("DIRECT_DEBIT_RESET_TO_TRANSFER") && Qe(E("rechnungswerk", "Die Kopie wird per Überweisung bezahlt: Das Mandat der Vorlage ist nicht mehr verwendbar.")), t.push({
					name: "invoice-detail",
					params: { id: String(n.id) }
				});
			} catch (e) {
				a.value = e.message ?? E("rechnungswerk", "Duplizieren fehlgeschlagen");
			}
		}
		return (e, t) => {
			let i = g("tooltip");
			return X(), H("div", td, [
				n("div", nd, [n("h2", null, G(U(E)("rechnungswerk", "Rechnungen")), 1), L(U(B), {
					variant: "primary",
					onClick: ve
				}, {
					icon: A(() => [L(Hc, { size: 20 })]),
					default: A(() => [V(" " + G(U(E)("rechnungswerk", "Neue Rechnung")), 1)]),
					_: 1
				})]),
				a.value ? (X(), R(U($), {
					key: 0,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : Y("", !0),
				!U(r).loading && U(r).invoices.length === 0 ? (X(), R(U(j), {
					key: 1,
					name: U(E)("rechnungswerk", "Noch keine Rechnungen"),
					description: U(E)("rechnungswerk", "Lege deine erste Rechnung an.")
				}, {
					icon: A(() => [L(qa, { size: 20 })]),
					_: 1
				}, 8, ["name", "description"])) : U(r).invoices.length > 0 ? (X(), H("div", rd, [n("div", id, [(X(), H(P, null, u(l, (e) => n("button", {
					key: e.key,
					class: J(["rw-chip", {
						"rw-chip--active": d.value === e.key,
						"rw-chip--overdue": e.key === "overdue"
					}]),
					onClick: (t) => d.value = e.key
				}, [V(G(U(E)("rechnungswerk", e.label)) + " ", 1), n("span", od, G(m.value[e.key]), 1)], 10, ad)), 64)), h.value > 0 ? (X(), H("span", sd, [V(G(U(E)("rechnungswerk", "Offen gesamt:")) + " ", 1), n("strong", null, G(U(Zu)(h.value)), 1)])) : Y("", !0)]), n("div", cd, [n("table", ld, [n("thead", null, [n("tr", null, [
					n("th", null, [n("span", ud, [V(G(U(E)("rechnungswerk", "Status")) + " ", 1), L(Ic, null, {
						default: A(() => [n("div", dd, [
							n("p", fd, G(U(E)("rechnungswerk", "Pro Zeile: links der Rechnungsstatus, rechts (falls vorhanden) der DATEV-Status.")), 1),
							n("div", pd, [
								n("span", md, G(U(E)("rechnungswerk", "Rechnung")), 1),
								n("span", hd, [L(es, {
									size: 16,
									class: "rw-sicon rw-sicon--committed"
								}), V(" " + G(U(E)("rechnungswerk", "Festgeschrieben")), 1)]),
								n("span", gd, [L(ol, {
									size: 16,
									class: "rw-sicon rw-sicon--draft"
								}), V(" " + G(U(E)("rechnungswerk", "Entwurf")), 1)]),
								n("span", _d, [L(fl, {
									size: 16,
									class: "rw-sicon rw-sicon--cancelled"
								}), V(" " + G(U(E)("rechnungswerk", "Storniert")), 1)])
							]),
							c.value ? (X(), H("div", vd, [
								n("span", yd, G(U(E)("rechnungswerk", "DATEV-Übergabe")), 1),
								n("span", bd, [L(vl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-confirmed"
								}), V(" " + G(U(E)("rechnungswerk", "bestätigt")), 1)]),
								n("span", xd, [L(wl, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-pending"
								}), V(" " + G(U(E)("rechnungswerk", "gesendet")), 1)]),
								n("span", Sd, [L(Al, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-unknown"
								}), V(" " + G(U(E)("rechnungswerk", "Antwort prüfen")), 1)]),
								n("span", Cd, [L(Il, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-send_failed"
								}), V(" " + G(U(E)("rechnungswerk", "nicht gesendet")), 1)]),
								n("span", wd, [L(Al, {
									size: 16,
									class: "rw-sicon rw-sicon--datev-sending"
								}), V(" " + G(U(E)("rechnungswerk", "Versand unklar")), 1)])
							])) : Y("", !0)
						])]),
						_: 1
					})])]),
					n("th", null, G(U(E)("rechnungswerk", "Nummer")), 1),
					n("th", null, G(U(E)("rechnungswerk", "Empfänger")), 1),
					n("th", null, G(U(E)("rechnungswerk", "Datum")), 1),
					n("th", Td, G(U(E)("rechnungswerk", "Brutto")), 1),
					n("th", Ed, G(U(E)("rechnungswerk", "Bezahlt")), 1),
					t[2] ||= n("th", { class: "rw-col-actions" }, null, -1)
				])]), n("tbody", null, [(X(!0), H(P, null, u(_.value, (e) => (X(), H("tr", {
					key: e.id,
					class: J(["rw-row-clickable", { "rw-row--overdue": e.paymentStatus === "overdue" }]),
					onClick: (t) => O(e.id)
				}, [
					n("td", null, [n("span", Od, [(X(), R(p(de(e.status)), {
						size: 20,
						class: J(["rw-sicon", `rw-sicon--${e.status}`]),
						title: me(e.status)
					}, null, 8, ["class", "title"])), c.value && e.datevStatus && fe(e.datevStatus) ? (X(), R(p(fe(e.datevStatus)), {
						key: 0,
						size: 18,
						class: J(["rw-sicon", `rw-sicon--datev-${e.datevStatus}`]),
						title: pe(e.datevStatus)
					}, null, 8, ["class", "title"])) : Y("", !0)])]),
					n("td", kd, [V(G(e.number ?? U(E)("rechnungswerk", "(Entwurf)")) + " ", 1), e.invoiceType === "invoice" ? Y("", !0) : Z((X(), H("span", Ad, [V(G(he(e.invoiceType)), 1)])), [[i, ge(e)]])]),
					n("td", null, G(e.recipientName ?? "—"), 1),
					n("td", null, G(_e(e.issueDate ?? e.createdAt)), 1),
					n("td", jd, [n("span", { class: J(ne(e)) }, G(U(Zu)(e.totalCents)), 3), ae.value === e.id ? (X(), H("div", {
						key: 0,
						class: "rw-paid-edit",
						onClick: t[1] ||= F(() => {}, ["stop"])
					}, [
						Z(n("input", {
							"onUpdate:modelValue": t[0] ||= (e) => oe.value = e,
							type: "date",
							class: "rw-input rw-paid-input",
							"aria-label": U(E)("rechnungswerk", "Zahldatum"),
							onKeyup: [C((t) => ce(e), ["enter"]), C(w, ["esc"])]
						}, null, 40, Md), [[T, oe.value]]),
						L(U(B), {
							variant: "primary",
							"aria-label": U(E)("rechnungswerk", "Zahldatum speichern"),
							title: U(E)("rechnungswerk", "Zahldatum speichern"),
							onClick: F((t) => ce(e), ["stop"])
						}, {
							icon: A(() => [L(eu, { size: 18 })]),
							_: 1
						}, 8, [
							"aria-label",
							"title",
							"onClick"
						]),
						L(U(B), {
							variant: "tertiary",
							"aria-label": U(E)("rechnungswerk", "Abbrechen"),
							title: U(E)("rechnungswerk", "Abbrechen"),
							onClick: F(w, ["stop"])
						}, {
							icon: A(() => [L(ou, { size: 18 })]),
							_: 1
						}, 8, ["aria-label", "title"])
					])) : e.paymentStatus === "paid" ? (X(), H("button", {
						key: 1,
						type: "button",
						class: "rw-subline rw-subline--editable",
						title: U(E)("rechnungswerk", "Zahldatum ändern"),
						onClick: F((t) => se(e), ["stop"])
					}, G(y(e)), 9, Nd)) : y(e) ? (X(), H("div", {
						key: 2,
						class: J(["rw-subline", { "rw-subline--overdue": e.paymentStatus === "overdue" }])
					}, G(y(e)), 3)) : Y("", !0)]),
					n("td", Pd, [e.paymentStatus ? (X(), H("button", {
						key: 0,
						class: J(["rw-paybox", e.paymentStatus === "paid" ? "rw-paybox--paid" : "rw-paybox--open"]),
						"aria-label": b(e),
						title: re(e),
						onClick: F((t) => ie(e), ["stop"])
					}, [(X(), R(p(e.paymentStatus === "paid" ? Jl : Hl), { size: 22 }))], 10, Fd)) : Y("", !0)]),
					n("td", Id, [n("div", Ld, [e.invoiceType === "cancellation" ? Y("", !0) : (X(), R(U(B), {
						key: 0,
						variant: "tertiary",
						"aria-label": U(E)("rechnungswerk", "Duplizieren"),
						title: U(E)("rechnungswerk", "Als Vorlage für neue Rechnung duplizieren"),
						onClick: F((t) => be(e.id), ["stop"])
					}, {
						icon: A(() => [L(el, { size: 20 })]),
						_: 1
					}, 8, [
						"aria-label",
						"title",
						"onClick"
					])), e.status === "draft" ? Y("", !0) : (X(), R(U(B), {
						key: 1,
						variant: "tertiary",
						"aria-label": U(E)("rechnungswerk", "PDF herunterladen"),
						title: U(E)("rechnungswerk", "PDF herunterladen"),
						onClick: F((t) => ye(e.id), ["stop"])
					}, {
						icon: A(() => [L(Jc, { size: 20 })]),
						_: 1
					}, 8, [
						"aria-label",
						"title",
						"onClick"
					]))])])
				], 10, Dd))), 128))])])])])) : Y("", !0)
			]);
		};
	}
}), Bd = {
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
}, Vd = ["aria-hidden", "aria-label"], Hd = [
	"fill",
	"width",
	"height"
], Ud = { key: 0 };
function Wd(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Ud, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19,4H15.5L14.5,3H9.5L8.5,4H5V6H19M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19Z" }, null, -1)], 8, Hd))], 16, Vd);
}
var Gd = /*#__PURE__*/ Q(Bd, [["render", Wd]]), Kd = {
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
}, qd = ["aria-hidden", "aria-label"], Jd = [
	"fill",
	"width",
	"height"
], Yd = { key: 0 };
function Xd(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Yd, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M2,21L23,12L2,3V10L17,12L2,14V21Z" }, null, -1)], 8, Jd))], 16, qd);
}
var Zd = /*#__PURE__*/ Q(Kd, [["render", Xd]]), Qd = {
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
}, $d = ["aria-hidden", "aria-label"], ef = [
	"fill",
	"width",
	"height"
], tf = { key: 0 };
function nf(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", tf, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M9,16V10H5L12,3L19,10H15V16H9M5,20V18H19V20H5Z" }, null, -1)], 8, ef))], 16, $d);
}
var rf = /*#__PURE__*/ Q(Qd, [["render", nf]]), af = {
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
}, of = ["aria-hidden", "aria-label"], sf = [
	"fill",
	"width",
	"height"
], cf = { key: 0 };
function lf(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", cf, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,9A3,3 0 0,1 15,12A3,3 0 0,1 12,15A3,3 0 0,1 9,12A3,3 0 0,1 12,9M12,4.5C17,4.5 21.27,7.61 23,12C21.27,16.39 17,19.5 12,19.5C7,19.5 2.73,16.39 1,12C2.73,7.61 7,4.5 12,4.5M3.18,12C4.83,15.36 8.24,17.5 12,17.5C15.76,17.5 19.17,15.36 20.82,12C19.17,8.64 15.76,6.5 12,6.5C8.24,6.5 4.83,8.64 3.18,12Z" }, null, -1)], 8, sf))], 16, of);
}
var uf = /*#__PURE__*/ Q(af, [["render", lf]]), df = {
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
}, ff = ["aria-hidden", "aria-label"], pf = [
	"fill",
	"width",
	"height"
], mf = { key: 0 };
function hf(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", mf, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 20.41 4.12 20.8 4.34 21.12C4.41 21.23 4.5 21.33 4.59 21.41C4.95 21.78 5.45 22 6 22H13.53C13 21.42 12.61 20.75 12.35 20H6V4H13V9H18V12C18.7 12 19.37 12.12 20 12.34V8L14 2M18 23L23 18.5L20 15.8L18 14V17H14V20H18V23Z" }, null, -1)], 8, pf))], 16, ff);
}
var gf = /*#__PURE__*/ Q(df, [["render", hf]]), _f = {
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
}, vf = ["aria-hidden", "aria-label"], yf = [
	"fill",
	"width",
	"height"
], bf = { key: 0 };
function xf(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", bf, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M10 20H6V4H13V9H18V12.1L20 10.1V8L14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H10V20M20.2 13C20.3 13 20.5 13.1 20.6 13.2L21.9 14.5C22.1 14.7 22.1 15.1 21.9 15.3L20.9 16.3L18.8 14.2L19.8 13.2C19.9 13.1 20 13 20.2 13M20.2 16.9L14.1 23H12V20.9L18.1 14.8L20.2 16.9Z" }, null, -1)], 8, yf))], 16, vf);
}
var Sf = /*#__PURE__*/ Q(_f, [["render", xf]]), Cf = (e) => zs(`/contacts/search?q=${encodeURIComponent(e)}`), wf = () => zs("/me"), Tf = { class: "contact-picker" }, Ef = ["value", "placeholder"], Df = {
	key: 0,
	class: "contact-picker__list"
}, Of = ["onMousedown"], kf = {
	key: 0,
	class: "muted"
}, Af = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "ContactPicker",
	props: { modelValue: {} },
	emits: ["update:modelValue", "select"],
	setup(e, { emit: t }) {
		let r = t, i = S([]), a = S(!1), o = null;
		function s(e) {
			r("update:modelValue", e), o && clearTimeout(o), e.trim().length < 2 ? (i.value = [], a.value = !1) : o = setTimeout(async () => {
				try {
					i.value = await Cf(e.trim()), a.value = i.value.length > 0;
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
		return Be(() => {
			o && clearTimeout(o);
		}), (t, r) => (X(), H("div", Tf, [n("input", {
			value: e.modelValue,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: U(E)("rechnungswerk", "Name eingeben oder Kontakt wählen\xA0…"),
			onInput: r[0] ||= (e) => s(e.target.value),
			onFocus: r[1] ||= (e) => a.value = i.value.length > 0,
			onBlur: l
		}, null, 40, Ef), a.value && i.value.length > 0 ? (X(), H("ul", Df, [(X(!0), H(P, null, u(i.value, (e, t) => (X(), H("li", {
			key: t,
			class: "contact-picker__item",
			onMousedown: F((t) => c(e), ["prevent"])
		}, [n("strong", null, G(e.name), 1), e.email ? (X(), H("span", kf, G(e.email), 1)) : Y("", !0)], 40, Of))), 128))])) : Y("", !0)]));
	}
}), [["__scopeId", "data-v-23f7f625"]]), jf = null, Mf = () => (jf === null && (jf = zs("/countries").catch((e) => {
	throw jf = null, e;
})), jf), Nf = ["disabled", "title"], Pf = ["value"], Ff = ["value"], If = /* @__PURE__ */ W({
	__name: "CountrySelect",
	props: /*@__PURE__*/ Ze({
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
		let t = de(e, "modelValue"), n = S([]), r = k(() => {
			let e = n.value.find((e) => e.code === t.value);
			return e ? `${e.label} (${e.code})` : t.value ?? "";
		}), i = k(() => {
			let e = t.value ?? "";
			return e === "" || n.value.length === 0 ? e : n.value.some((t) => t.code === e) ? "" : e;
		});
		return Ht(async () => {
			try {
				n.value = await Mf();
			} catch {
				n.value = [];
			}
		}), (a, o) => Z((X(), H("select", {
			"onUpdate:modelValue": o[0] ||= (e) => t.value = e,
			class: J(e.selectClass),
			disabled: e.disabled,
			title: r.value
		}, [i.value === "" ? Y("", !0) : (X(), H("option", {
			key: 0,
			value: i.value
		}, G(i.value), 9, Pf)), (X(!0), H(P, null, u(n.value, (e) => (X(), H("option", {
			key: e.code,
			value: e.code
		}, G(e.label) + " (" + G(e.code) + ")", 9, Ff))), 128))], 10, Nf)), [[b, t.value]]);
	}
}), Lf = () => zs("/customers"), Rf = (e) => Bs("/customers", { data: e }), zf = (e, t) => Vs(`/customers/${e}`, { data: t }), Bf = (e) => Us(`/customers/${e}`), Vf = wn("customer", () => {
	let e = S([]), t = S(!1);
	function n() {
		e.value.sort((e, t) => e.name.localeCompare(t.name));
	}
	async function r() {
		t.value = !0;
		try {
			e.value = await Lf();
		} finally {
			t.value = !1;
		}
	}
	async function i(t) {
		let r = await Rf(t);
		return e.value.push(r), n(), r;
	}
	async function a(t, r) {
		let i = await zf(t, r), a = e.value.findIndex((e) => e.id === t);
		return a >= 0 && (e.value[a] = i), n(), i;
	}
	async function o(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await Bf(t);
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
}), Hf = { class: "customer-picker" }, Uf = ["value", "placeholder"], Wf = {
	key: 0,
	class: "customer-picker__list"
}, Gf = ["onMousedown"], Kf = { class: "muted" }, qf = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "CustomerPicker",
	emits: ["select"],
	setup(e, { emit: t }) {
		let r = t, i = Vf(), a = S(""), o = S([]), s = S(!1);
		Ht(() => {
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
		function d() {
			setTimeout(() => {
				s.value = !1;
			}, 150);
		}
		return (e, t) => (X(), H("div", Hf, [n("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: U(E)("rechnungswerk", "Kunde suchen oder anlegen\xA0…"),
			onInput: t[0] ||= (e) => c(e.target.value),
			onFocus: t[1] ||= (e) => s.value = o.value.length > 0,
			onBlur: d
		}, null, 40, Uf), s.value && o.value.length > 0 ? (X(), H("ul", Wf, [(X(!0), H(P, null, u(o.value, (e) => (X(), H("li", {
			key: e.id,
			class: "customer-picker__item",
			onMousedown: F((t) => l(e), ["prevent"])
		}, [n("strong", null, G(e.name), 1), n("span", Kf, G([
			e.customerNumber,
			[e.postalCode, e.city].filter(Boolean).join(" "),
			e.vatId
		].filter(Boolean).join(" · ")), 1)], 40, Gf))), 128))])) : Y("", !0)]));
	}
}), [["__scopeId", "data-v-4ad9c538"]]), Jf = { class: "product-picker" }, Yf = ["value", "placeholder"], Xf = {
	key: 0,
	class: "product-picker__panel"
}, Zf = { class: "product-picker__head" }, Qf = { class: "product-picker__list" }, $f = ["onMousedown"], ep = { class: "muted" }, tp = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "ProductPicker",
	props: { products: {} },
	emits: ["select"],
	setup(e, { emit: t }) {
		let r = e, i = t, a = S(""), o = S([]), s = S(!1), c = null, l = k(() => a.value.trim() === "" ? E("rechnungswerk", "Alle Produkte ({gesamt})", { gesamt: r.products.length }) : E("rechnungswerk", "{treffer} Treffer", { treffer: o.value.length }));
		function d(e) {
			return [`${Ju(e.defaultPriceE4)} €`, e.defaultUnitLabel || E("rechnungswerk", wu[e.defaultUnitCode])].filter(Boolean).join(" · ");
		}
		function f(e) {
			let t = e.trim().toLowerCase();
			return t === "" ? r.products : r.products.filter((e) => `${e.name} ${e.description ?? ""}`.toLowerCase().includes(t));
		}
		function p(e) {
			a.value = e, o.value = f(e), s.value = o.value.length > 0;
		}
		function m() {
			c !== null && (clearTimeout(c), c = null), o.value = f(a.value), s.value = o.value.length > 0;
		}
		function h(e) {
			a.value = "", o.value = [], s.value = !1, i("select", e);
		}
		function g() {
			c = window.setTimeout(() => {
				s.value = !1, c = null;
			}, 150);
		}
		return (e, t) => (X(), H("div", Jf, [n("input", {
			value: a.value,
			class: "input",
			type: "text",
			autocomplete: "off",
			placeholder: U(E)("rechnungswerk", "Produkt wählen oder suchen\xA0…"),
			onInput: t[0] ||= (e) => p(e.target.value),
			onFocus: m,
			onClick: m,
			onBlur: g
		}, null, 40, Yf), s.value && o.value.length > 0 ? (X(), H("div", Xf, [n("div", Zf, G(l.value), 1), n("ul", Qf, [(X(!0), H(P, null, u(o.value, (e) => (X(), H("li", {
			key: e.id,
			class: "product-picker__item",
			onMousedown: F((t) => h(e), ["prevent"])
		}, [n("strong", null, G(e.name), 1), n("span", ep, G(d(e)), 1)], 40, $f))), 128))])])) : Y("", !0)]));
	}
}), [["__scopeId", "data-v-6469714c"]]);
// src/types/editor.ts
function np(e = 1900) {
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
function rp(e, t) {
	return {
		productId: e.id,
		name: e.name,
		description: e.description ?? "",
		quantity: "1",
		unitCode: e.defaultUnitCode,
		unitLabel: e.defaultUnitLabel ?? "",
		priceInput: Ju(e.defaultPriceE4),
		taxRateBp: t ? 0 : e.defaultTaxRateBp
	};
}
function ip(e) {
	return {
		productId: e.productId,
		name: e.name,
		description: e.description ?? "",
		quantity: qu(e.quantity),
		unitCode: e.unitCode,
		unitLabel: e.unitLabel ?? "",
		priceInput: Ju(e.unitPriceE4),
		taxRateBp: e.taxRateBp
	};
}
// src/utils/invoiceCalc.ts
function ap(e, t) {
	let n = Wu(e);
	if (n === null) return 0;
	let r = Math.round(Number(n) * 1e3);
	return Math.round(r * t / 1e5);
}
function op(e, t = !1, n = 0) {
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
var sp = { class: "rw-table-wrap" }, cp = { class: "rw-table rw-table--positions" }, lp = {
	key: 0,
	class: "rw-col-actions"
}, up = { class: "num" }, dp = { class: "num" }, fp = { class: "num" }, pp = { class: "rw-sum" }, mp = { key: 0 }, hp = { class: "rw-pos-main" }, gp = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], _p = { class: "num" }, vp = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], yp = ["onUpdate:modelValue", "disabled"], bp = ["value"], xp = { class: "num" }, Sp = [
	"onUpdate:modelValue",
	"readonly",
	"onBlur"
], Cp = { class: "num" }, wp = ["onUpdate:modelValue", "disabled"], Tp = ["value"], Ep = { class: "rw-sum" }, Dp = {
	key: 0,
	class: "num"
}, Op = {
	key: 0,
	class: "rw-pos-desc"
}, kp = ["colspan"], Ap = { class: "rw-sub-row" }, jp = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder",
	"title"
], Mp = [
	"onUpdate:modelValue",
	"readonly",
	"placeholder"
], Np = { key: 0 }, Pp = ["colspan"], Fp = {
	key: 1,
	class: "rw-toolbar"
}, Ip = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "InvoiceItemsTable",
	props: /*@__PURE__*/ Ze({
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
		let t = de(e, "items"), r = Vu(), i = e, a = k(() => t.value.some((e) => e.taxRateBp === 0)), o = (e) => ap(e.quantity, Yu(e.priceInput));
		function s(e) {
			let t = Wu(e.quantity);
			t !== null && (e.quantity = Ku(t));
		}
		function c(e) {
			Gu(e.priceInput) !== null && (e.priceInput = Ju(Yu(e.priceInput)));
		}
		x(() => i.smallBusiness, (e) => {
			if (e) for (let e of t.value) e.taxRateBp = 0;
		}, { immediate: !0 });
		let l = Kr();
		function d() {
			l.push({ name: "products" });
		}
		function f(e) {
			return e.name.trim() === "" && e.description.trim() === "";
		}
		function p() {
			let e = t.value.length - 1;
			return e >= 0 && f(t.value[e]) ? e : -1;
		}
		function m() {
			p() === -1 && t.value.push(np(i.smallBusiness ? 0 : i.defaultTaxRateBp ?? 1900));
		}
		function h(e) {
			let n = rp(e, i.smallBusiness ?? !1), r = p();
			r === -1 ? t.value.push(n) : t.value.splice(r, 1, n);
		}
		function g(e) {
			t.value.splice(e, 1);
		}
		return (i, l) => (X(), H("div", null, [
			n("div", sp, [n("table", cp, [
				n("colgroup", null, [
					l[0] ||= n("col", null, null, -1),
					l[1] ||= n("col", { class: "rw-col-qty" }, null, -1),
					l[2] ||= n("col", { class: "rw-col-unit" }, null, -1),
					l[3] ||= n("col", { class: "rw-col-price" }, null, -1),
					l[4] ||= n("col", { class: "rw-col-tax" }, null, -1),
					l[5] ||= n("col", { class: "rw-col-sum" }, null, -1),
					e.readonly ? Y("", !0) : (X(), H("col", lp))
				]),
				n("thead", null, [n("tr", null, [
					n("th", null, G(U(E)("rechnungswerk", "Bezeichnung")), 1),
					n("th", up, G(U(E)("rechnungswerk", "Menge")), 1),
					n("th", null, G(U(E)("rechnungswerk", "Einheit")), 1),
					n("th", dp, G(U(E)("rechnungswerk", "Einzelpreis (€)")), 1),
					n("th", fp, G(U(E)("rechnungswerk", "USt")), 1),
					n("th", pp, G(U(E)("rechnungswerk", "Summe netto")), 1),
					e.readonly ? Y("", !0) : (X(), H("th", mp))
				])]),
				n("tbody", null, [(X(!0), H(P, null, u(t.value, (t, i) => (X(), H(P, { key: i }, [n("tr", hp, [
					n("td", null, [Z(n("input", {
						"onUpdate:modelValue": (e) => t.name = e,
						class: "rw-input",
						type: "text",
						readonly: e.readonly,
						placeholder: U(E)("rechnungswerk", "Leistung")
					}, null, 8, gp), [[T, t.name]])]),
					n("td", _p, [Z(n("input", {
						"onUpdate:modelValue": (e) => t.quantity = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => s(t)
					}, null, 40, vp), [[T, t.quantity]])]),
					n("td", null, [Z(n("select", {
						"onUpdate:modelValue": (e) => t.unitCode = e,
						class: "rw-input",
						disabled: e.readonly
					}, [(X(!0), H(P, null, u(U(Cu), (e) => (X(), H("option", {
						key: e,
						value: e
					}, G(U(E)("rechnungswerk", U(wu)[e])), 9, bp))), 128))], 8, yp), [[b, t.unitCode]])]),
					n("td", xp, [Z(n("input", {
						"onUpdate:modelValue": (e) => t.priceInput = e,
						class: "rw-input num",
						type: "text",
						inputmode: "decimal",
						readonly: e.readonly,
						onBlur: (e) => c(t)
					}, null, 40, Sp), [[T, t.priceInput]])]),
					n("td", Cp, [Z(n("select", {
						"onUpdate:modelValue": (e) => t.taxRateBp = e,
						class: "rw-input",
						disabled: e.readonly || e.smallBusiness
					}, [(X(!0), H(P, null, u(U(r).rateOptions(t.taxRateBp), (e) => (X(), H("option", {
						key: e.rateBp,
						value: e.rateBp
					}, G(e.rateBp === 0 ? U(E)("rechnungswerk", "0 % (Nullsteuersatz)") : U(Qu)(e.rateBp)), 9, Tp))), 128))], 8, wp), [[
						b,
						t.taxRateBp,
						void 0,
						{ number: !0 }
					]])]),
					n("td", Ep, G(U(Zu)(o(t))), 1),
					e.readonly ? Y("", !0) : (X(), H("td", Dp, [L(U(B), {
						variant: "tertiary",
						"aria-label": U(E)("rechnungswerk", "Position entfernen"),
						onClick: (e) => g(i)
					}, {
						icon: A(() => [L(Gd, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"])]))
				]), !e.readonly || t.description || t.unitLabel ? (X(), H("tr", Op, [n("td", { colspan: e.readonly ? 6 : 7 }, [n("div", Ap, [!e.readonly || t.unitLabel ? Z((X(), H("input", {
					key: 0,
					"onUpdate:modelValue": (e) => t.unitLabel = e,
					class: "rw-input rw-input--sub rw-unit-label",
					type: "text",
					maxlength: "64",
					readonly: e.readonly,
					placeholder: U(E)("rechnungswerk", "eigene Einheit"),
					title: U(E)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF; in der E-Rechnung wird die Einheit generisch (Stück) abgebildet.")
				}, null, 8, jp)), [[T, t.unitLabel]]) : Y("", !0), !e.readonly || t.description ? Z((X(), H("input", {
					key: 1,
					"onUpdate:modelValue": (e) => t.description = e,
					class: "rw-input rw-input--sub rw-desc",
					type: "text",
					readonly: e.readonly,
					placeholder: U(E)("rechnungswerk", "Beschreibung (optional)")
				}, null, 8, Mp)), [[T, t.description]]) : Y("", !0)])], 8, kp)])) : Y("", !0)], 64))), 128)), t.value.length === 0 ? (X(), H("tr", Np, [n("td", {
					colspan: e.readonly ? 6 : 7,
					class: "rw-muted empty-row"
				}, G(U(E)("rechnungswerk", "Noch keine Positionen.")), 9, Pp)])) : Y("", !0)])
			])]),
			!e.readonly && !e.smallBusiness && !e.specialTaxCase && a.value ? (X(), R(U($), {
				key: 0,
				type: "info",
				text: U(E)("rechnungswerk", "0 % ist der Nullsteuersatz (z. B. Photovoltaik nach § 12 Abs. 3 UStG). Für steuerfreie Umsätze den Steuerfall „Steuerfrei im Inland“ wählen.")
			}, null, 8, ["text"])) : Y("", !0),
			e.readonly ? Y("", !0) : (X(), H("div", Fp, [L(U(B), { onClick: m }, {
				icon: A(() => [L(Hc, { size: 20 })]),
				default: A(() => [V(" " + G(U(E)("rechnungswerk", "Position hinzufügen")), 1)]),
				_: 1
			}), e.products.length > 0 ? (X(), R(tp, {
				key: 0,
				products: e.products,
				onSelect: h
			}, null, 8, ["products"])) : (X(), R(U(B), {
				key: 1,
				variant: "tertiary",
				onClick: d
			}, {
				icon: A(() => [L(fo, { size: 20 })]),
				default: A(() => [V(" " + G(U(E)("rechnungswerk", "Noch keine Produkte angelegt")), 1)]),
				_: 1
			}))]))
		]));
	}
}), [["__scopeId", "data-v-7006ffdd"]]), Lp = { class: "confirm-dialog" }, Rp = { class: "confirm-dialog__message" }, zp = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
		return (t, r) => (X(), R(U(vt), {
			open: e.open,
			name: e.name,
			"onUpdate:open": i
		}, {
			actions: A(() => [L(U(B), {
				variant: "secondary",
				onClick: r[0] ||= (e) => t.$emit("close")
			}, {
				default: A(() => [V(G(e.cancelLabel || U(E)("rechnungswerk", "Abbrechen")), 1)]),
				_: 1
			}), L(U(B), {
				variant: e.destructive ? "error" : "primary",
				onClick: r[1] ||= (e) => t.$emit("confirm")
			}, {
				default: A(() => [V(G(e.confirmLabel || U(E)("rechnungswerk", "Bestätigen")), 1)]),
				_: 1
			}, 8, ["variant"])]),
			default: A(() => [n("div", Lp, [n("p", Rp, G(e.message), 1), Rt(t.$slots, "default", {}, void 0, !0)])]),
			_: 3
		}, 8, ["open", "name"]));
	}
}), [["__scopeId", "data-v-aa305e87"]]), Bp = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"aria-valuenow"
], Vp = ["height", "width"], Hp = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], Up = [
	"stroke-dasharray",
	"stroke-dashoffset",
	"stroke-width",
	"r",
	"cx",
	"cy"
], Wp = {
	key: 1,
	class: "progress-bar-container"
}, Gp = [
	"aria-label",
	"aria-labelledby",
	"aria-describedby",
	"value"
], Kp = {
	key: 0,
	"aria-hidden": "true",
	class: "progress-bar__value"
}, qp = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-grid-baseline")), Jp = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--default-clickable-area")), Yp = Number.parseInt(window.getComputedStyle(document.body).getPropertyValue("--clickable-area-small")), Xp = /* @__PURE__ */ xt(/* @__PURE__ */ W({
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
		let t = e, r = k(() => Math.max(0, Math.min(100, t.value)) / 100), i = k(() => typeof t.size == "number" ? Math.round(t.size) : t.type === "circular" ? t.size === "medium" ? Jp : Yp : t.size === "medium" ? 1.5 * qp : qp), a = k(() => `${i.value}px`), o = k(() => Math.max(qp, i.value / Jp * qp)), s = k(() => i.value / 2), c = k(() => i.value / 2 - o.value), l = k(() => c.value * 2 * Math.PI);
		return (t, a) => e.type === "circular" ? (X(), H("span", {
			key: 0,
			class: J(["progress-bar progress-bar--circular", { "progress-bar--error": e.error }]),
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
		}, null, 8, Hp), n("circle", {
			stroke: "var(--color-background-darker)",
			fill: "transparent",
			"stroke-dasharray": `${(1 - r.value) * l.value} ${r.value * l.value}`,
			"stroke-dashoffset": (.25 - r.value) * l.value,
			"stroke-width": o.value,
			r: c.value,
			cx: s.value,
			cy: s.value
		}, null, 8, Up)], 8, Vp))], 10, Bp)) : (X(), H("div", Wp, [n("progress", {
			class: J(["progress-bar progress-bar--linear vue", { "progress-bar--error": e.error }]),
			"aria-label": e.ariaLabel,
			"aria-labelledby": e.ariaLabelledby,
			"aria-describedby": e.ariaDescribedby,
			value: e.value,
			max: "100"
		}, null, 10, Gp), e.showValue ? (X(), H("span", Kp, G(e.value) + "%", 1)) : Y("", !0)]));
	}
}), [["__scopeId", "data-v-461c5031"]]), Zp = {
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
}, Qp = ["aria-hidden", "aria-label"], $p = [
	"fill",
	"width",
	"height"
], em = { key: 0 };
function tm(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", em, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M16.5,6V17.5A4,4 0 0,1 12.5,21.5A4,4 0 0,1 8.5,17.5V5A2.5,2.5 0 0,1 11,2.5A2.5,2.5 0 0,1 13.5,5V15.5A1,1 0 0,1 12.5,16.5A1,1 0 0,1 11.5,15.5V6H10V15.5A2.5,2.5 0 0,0 12.5,18A2.5,2.5 0 0,0 15,15.5V5A4,4 0 0,0 11,1A4,4 0 0,0 7,5V17.5A5.5,5.5 0 0,0 12.5,23A5.5,5.5 0 0,0 18,17.5V6H16.5Z" }, null, -1)], 8, $p))], 16, Qp);
}
var nm = /*#__PURE__*/ Q(Zp, [["render", tm]]);
// src/api/attachments.ts
function rm(e, t) {
	return e === "quote" ? `/quotes/${t}/attachments` : `/invoices/${t}/attachments`;
}
var im = (e, t) => zs(rm(e, t)), am = (e, t, n, r) => Ws(rm(e, t), n, r), om = (e, t, n) => Us(`${rm(e, t)}?name=${encodeURIComponent(n)}`), sm = [
	"B",
	"kB",
	"MB",
	"GB",
	"TB"
];
function cm(e) {
	if (!Number.isFinite(e) || e <= 0) return `0 ${sm[0]}`;
	let t = e, n = 0;
	for (; t >= 1024 && n < sm.length - 1;) t /= 1024, n++;
	return `${new Intl.NumberFormat(v(), { maximumFractionDigits: n === 0 ? 0 : 1 }).format(t)} ${sm[n]}`;
}
// src/stores/attachmentStore.ts
function lm(e, t) {
	return `${e}:${t}`;
}
function um(e, t) {
	return e.name.localeCompare(t.name);
}
function dm(e) {
	let t = e?.message;
	return t !== void 0 && t !== "" ? t : E("rechnungswerk", "Der Vorgang ist fehlgeschlagen.");
}
var fm = wn("attachments", () => {
	let e = S({}), t = S(null), n = S({}), r = S({}), i = S({});
	function a(t, n) {
		return e.value[lm(t, n)] ?? [];
	}
	function o(e, t) {
		return r.value[lm(e, t)] ?? "";
	}
	function s(e, t) {
		return i.value[lm(e, t)] === !0;
	}
	function c(e, t) {
		return (n.value[lm(e, t)] ?? []).length > 0;
	}
	function l(e, t) {
		return n.value[lm(e, t)] ?? [];
	}
	async function u(n, a) {
		let o = lm(n, a);
		i.value[o] = !0;
		try {
			let i = await im(n, a);
			e.value[o] = [...i.attachments].sort(um), t.value = i.limits, delete r.value[o];
		} catch (e) {
			r.value[o] = dm(e);
		} finally {
			i.value[o] = !1;
		}
	}
	async function d(i, a, o) {
		let s = lm(i, a);
		for (let c of o) {
			let o = c.name.includes(".") ? c.name.split(".").pop().toLowerCase() : "";
			if (t.value !== null && !t.value.extensions.includes(o)) {
				r.value[s] = E("rechnungswerk", "Dieser Dateityp ist nicht erlaubt.");
				continue;
			}
			if (t.value !== null && c.size > t.value.maxFileSize) {
				r.value[s] = E("rechnungswerk", "Die Datei überschreitet die Grenze von {size}.", { size: cm(t.value.maxFileSize) });
				continue;
			}
			n.value[s] = [...n.value[s] ?? [], {
				fileName: c.name,
				progress: 0
			}];
			let l = n.value[s][n.value[s].length - 1];
			try {
				let t = await am(i, a, c, (e) => {
					l.progress = e;
				});
				e.value[s] = [...e.value[s] ?? [], t].sort(um), delete r.value[s];
			} catch (e) {
				let t = e;
				r.value[s] = t.status === 413 ? E("rechnungswerk", "Die Datei überschreitet die Grenze des Servers.") : dm(e);
			} finally {
				n.value[s] = n.value[s].filter((e) => e !== l);
			}
		}
	}
	async function f(t, n, i) {
		let a = lm(t, n);
		try {
			await om(t, n, i), e.value[a] = (e.value[a] ?? []).filter((e) => e.name !== i), delete r.value[a];
		} catch (e) {
			r.value[a] = dm(e);
		}
	}
	return {
		byDocument: e,
		limits: t,
		uploads: n,
		errors: r,
		attachmentsFor: a,
		errorsFor: o,
		isLoading: s,
		isUploading: c,
		pendingUploadsFor: l,
		load: u,
		upload: d,
		remove: f
	};
}), pm = { class: "attachments" }, mm = {
	key: 1,
	class: "attachments__list"
}, hm = { class: "attachments__name" }, gm = { class: "attachments__size" }, _m = {
	key: 2,
	class: "attachments__hint"
}, vm = {
	key: 3,
	class: "attachments__pending"
}, ym = { class: "attachments__name" }, bm = {
	key: 5,
	class: "attachments__limits"
}, xm = ["accept"], Sm = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "DocumentAttachments",
	props: {
		kind: {},
		documentId: {}
	},
	setup(e) {
		let t = e, r = fm(), i = S(null), a = k(() => r.attachmentsFor(t.kind, t.documentId)), o = k(() => r.pendingUploadsFor(t.kind, t.documentId)), s = k(() => r.errorsFor(t.kind, t.documentId)), c = k(() => r.isLoading(t.kind, t.documentId)), l = k(() => (r.limits?.extensions ?? []).map((e) => `.${e}`).join(","));
		x(() => t.documentId, () => {
			r.load(t.kind, t.documentId);
		}, { immediate: !0 });
		function d() {
			i.value?.click();
		}
		function p(e) {
			let n = e.target, i = Array.from(n.files ?? []);
			n.value = "", i.length > 0 && r.upload(t.kind, t.documentId, i);
		}
		function m(e) {
			r.remove(t.kind, t.documentId, e);
		}
		return (e, t) => (X(), H("div", pm, [
			c.value ? (X(), R(U(f), {
				key: 0,
				size: 22
			})) : a.value.length > 0 ? (X(), H("ul", mm, [(X(!0), H(P, null, u(a.value, (e) => (X(), H("li", {
				key: e.name,
				class: "attachments__item"
			}, [
				n("span", hm, G(e.name), 1),
				n("span", gm, G(U(cm)(e.size)), 1),
				L(U(B), {
					variant: "tertiary",
					"aria-label": U(E)("rechnungswerk", "Anhang {name} entfernen", { name: e.name }),
					onClick: (t) => m(e.name)
				}, {
					icon: A(() => [L(Gd, { size: 20 })]),
					_: 1
				}, 8, ["aria-label", "onClick"])
			]))), 128))])) : s.value ? Y("", !0) : (X(), H("p", _m, G(U(E)("rechnungswerk", "Noch keine Anhänge. Sie werden bei jedem Kundenversand als zusätzliche Dateien mitgesendet.")), 1)),
			o.value.length > 0 ? (X(), H("div", vm, [(X(!0), H(P, null, u(o.value, (e) => (X(), H("div", {
				key: e.fileName,
				class: "attachments__pending-row"
			}, [n("span", ym, G(e.fileName), 1), L(U(Xp), {
				value: e.progress,
				size: 8
			}, null, 8, ["value"])]))), 128))])) : Y("", !0),
			s.value ? (X(), R(U($), {
				key: 4,
				type: "error",
				text: s.value
			}, null, 8, ["text"])) : Y("", !0),
			U(r).limits === null ? Y("", !0) : (X(), H("p", bm, G(U(E)("rechnungswerk", "Je Beleg höchstens {count} Anhänge, zusammen {total}; pro Datei maximal {size}.", {
				count: U(r).limits.maxCount,
				total: U(cm)(U(r).limits.maxTotalSize),
				size: U(cm)(U(r).limits.maxFileSize)
			})), 1)),
			L(U(B), {
				variant: "secondary",
				onClick: d
			}, {
				icon: A(() => [L(nm, { size: 20 })]),
				default: A(() => [V(" " + G(U(E)("rechnungswerk", "Datei hinzufügen")), 1)]),
				_: 1
			}),
			n("input", {
				ref_key: "fileInput",
				ref: i,
				type: "file",
				multiple: "",
				class: "attachments__file-input",
				accept: l.value,
				onChange: p
			}, null, 40, xm)
		]));
	}
}), [["__scopeId", "data-v-cc2ca6b6"]]), Cm = {
	invoice: "Rechnung",
	quote: "Angebot",
	cancellation: "Stornorechnung"
}, wm = {
	invoice: "Ihre Rechnung",
	quote: "Ihr Angebot",
	cancellation: "Ihre Stornorechnung"
};
function Tm(e, t) {
	let n = (t ?? "").trim();
	return n === "" ? wm[e] : `${Cm[e]} ${n}`;
}
function Em(e) {
	return e ? "anbei erhalten Sie unser Angebot als PDF." : "anbei erhalten Sie Ihre Rechnung als E-Rechnung (ZUGFeRD-PDF).";
}
// src/components/SendInvoiceDialog.vue?vue&type=script&setup=true&lang.ts
var Dm = { class: "send-modal" }, Om = { class: "send-modal__hint" }, km = { class: "field" }, Am = { class: "field" }, jm = { class: "field" }, Mm = {
	key: 0,
	class: "attachments-block"
}, Nm = { class: "attachments-block__label" }, Pm = { class: "actions" }, Fm = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
		let r = e, i = fm(), a = k(() => r.kind === "quote"), o = k(() => a.value ? "quote" : "invoice"), s = k(() => r.invoice?.id ?? null), c = k(() => s.value === null ? 0 : i.attachmentsFor(o.value, s.value).length), l = k(() => s.value !== null && i.isUploading(o.value, s.value)), u = k(() => a.value ? E("rechnungswerk", "Angebot an Kunde senden") : E("rechnungswerk", "Rechnung an Kunde senden")), d = k(() => c.value === 1 ? a.value ? E("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu 1 weiterer Anhang.") : E("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu 1 weiterer Anhang.") : c.value > 1 ? a.value ? E("rechnungswerk", "Das Angebot wird als PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : E("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt, dazu {count} weitere Anhänge.", { count: c.value }) : a.value ? E("rechnungswerk", "Das Angebot wird als PDF angehängt.") : E("rechnungswerk", "Die E-Rechnung wird als ZUGFeRD-PDF angehängt.")), f = t, p = S(null), m = Ct({
			to: "",
			subject: "",
			body: ""
		}), h = k(() => /\S+@\S+\.\S+/.test(m.to.trim()) && m.subject.trim() !== "");
		x(() => r.open, (e) => {
			if (!e) return;
			let t = r.invoice;
			m.to = t?.recipientEmail ?? "", m.subject = Tm(t?.invoiceType ?? (a.value ? "quote" : "invoice"), t?.number), m.body = r.defaultBody, mt(() => p.value?.focus());
		}, { immediate: !0 });
		function g() {
			h.value && f("send", {
				to: m.to.trim(),
				subject: m.subject.trim(),
				body: m.body
			});
		}
		return (t, r) => e.open ? (X(), R(U(Vt), {
			key: 0,
			name: u.value,
			onKeydown: r[4] ||= C((e) => U(Js)(e, () => t.$emit("close")), ["esc"]),
			onClose: r[5] ||= (e) => t.$emit("close")
		}, {
			default: A(() => [n("div", Dm, [
				n("h2", null, G(u.value), 1),
				n("p", Om, G(d.value), 1),
				n("label", km, [n("span", null, G(U(E)("rechnungswerk", "Empfänger-E-Mail")) + " *", 1), Z(n("input", {
					ref_key: "toInput",
					ref: p,
					"onUpdate:modelValue": r[0] ||= (e) => m.to = e,
					class: "input",
					type: "email"
				}, null, 512), [[T, m.to]])]),
				n("label", Am, [n("span", null, G(U(E)("rechnungswerk", "Betreff")) + " *", 1), Z(n("input", {
					"onUpdate:modelValue": r[1] ||= (e) => m.subject = e,
					class: "input",
					type: "text"
				}, null, 512), [[T, m.subject]])]),
				n("label", jm, [n("span", null, G(U(E)("rechnungswerk", "Nachricht")), 1), Z(n("textarea", {
					"onUpdate:modelValue": r[2] ||= (e) => m.body = e,
					class: "input",
					rows: "6"
				}, null, 512), [[T, m.body]])]),
				s.value === null ? Y("", !0) : (X(), H("div", Mm, [n("span", Nm, G(U(E)("rechnungswerk", "Anhänge für den Kundenversand")), 1), L(Sm, {
					kind: o.value,
					documentId: s.value
				}, null, 8, ["kind", "documentId"])])),
				n("div", Pm, [L(U(B), { onClick: r[3] ||= (e) => t.$emit("close") }, {
					default: A(() => [V(G(U(E)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(U(B), {
					variant: "primary",
					disabled: e.saving || !h.value || l.value,
					onClick: g
				}, {
					icon: A(() => [L(Zd, { size: 20 })]),
					default: A(() => [V(" " + G(U(E)("rechnungswerk", "Senden")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : Y("", !0);
	}
}), [["__scopeId", "data-v-dc9c3951"]]), Im = (e) => zs(`/mandates?customerId=${encodeURIComponent(String(e))}`), Lm = async (e, t = "") => {
	let n = (e) => {
		let n = new URLSearchParams({
			...e,
			status: "active",
			limit: "500"
		});
		return t.trim() !== "" && n.set("q", t.trim()), zs(`/mandates?${n.toString()}`);
	};
	return (await Promise.all([...e === null ? [] : [n({ customerId: String(e) })], n({ withoutCustomer: "1" })])).flat().filter((e) => e.status === "active");
}, Rm = (e) => Bs(`/mandates/${e}/revoke`, {});
// src/werkplusFeatures.ts
function zm() {
	return Lt("rechnungswerk", "sepaEnabled", !1) === !0;
}
// src/components/PaymentMethodField.vue?vue&type=script&setup=true&lang.ts
var Bm = { class: "rw-payment-method" }, Vm = {
	key: 0,
	class: "rw-payment-method__frozen"
}, Hm = { class: "rw-form-row" }, Um = { class: "rw-field" }, Wm = ["value"], Gm = ["value"], Km = {
	key: 0,
	class: "rw-field"
}, qm = ["value"], Jm = { value: "" }, Ym = ["value"], Xm = {
	key: 0,
	class: "rw-field rw-payment-method__search"
}, Zm = {
	key: 1,
	class: "rw-hint rw-payment-method__warn"
}, Qm = {
	key: 2,
	class: "rw-hint rw-payment-method__warn"
}, $m = {
	key: 3,
	class: "rw-hint"
}, eh = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "PaymentMethodField",
	props: {
		method: {},
		mandateId: {},
		customerId: {},
		paymentTermDays: {},
		prenoticeDays: {},
		readonly: { type: Boolean },
		directDebit: {}
	},
	emits: [
		"update:method",
		"update:mandateId",
		"update:paymentTermDays",
		"update:discountTerms"
	],
	setup(e, { emit: t }) {
		let r = e, i = t, a = S([]), o = S(!1), s = S(!1), c = S(""), l = S(!1), d = !1, f = 0, p, m = k(() => zm() || r.method === "sepa_dd" ? [
			"transfer",
			"cash",
			"sepa_dd"
		] : ["transfer", "cash"]);
		function h(e) {
			return e === "sepa_dd" ? E("rechnungswerk", "SEPA-Lastschrift") : e === "cash" ? E("rechnungswerk", "Bargeld") : E("rechnungswerk", "Überweisung");
		}
		function g(e) {
			let t = e.scheme === "B2B" ? E("rechnungswerk", "Firmenlastschrift") : E("rechnungswerk", "Basislastschrift");
			return `${e.reference} · ${e.accountHolder} · ${e.ibanMasked} · ${t}`;
		}
		function _(e) {
			if (i("update:method", e), e !== "sepa_dd") {
				i("update:mandateId", null);
				return;
			}
			d = !0, i("update:discountTerms", "");
			let t = Number.parseInt(String(r.paymentTermDays), 10);
			(Number.isNaN(t) || t < r.prenoticeDays) && i("update:paymentTermDays", r.prenoticeDays);
		}
		function ee(e) {
			i("update:mandateId", e === "" ? null : Number(e));
		}
		async function te() {
			if (r.readonly || r.method !== "sepa_dd") return;
			let e = ++f;
			o.value = !1;
			let t;
			try {
				t = await Lm(r.customerId, c.value);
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
		return x(() => [r.method, r.customerId], (e, t) => {
			t !== void 0 && e[1] !== t[1] && (d = !0), te();
		}, { immediate: !0 }), x(c, (e) => {
			e.trim() !== "" && (l.value = !0), clearTimeout(p), p = setTimeout(te, 300);
		}), We(() => clearTimeout(p)), (t, r) => (X(), H("div", Bm, [e.readonly ? (X(), H("p", Vm, [n("span", null, G(U(E)("rechnungswerk", "Zahlungsart")) + ": " + G(h(e.method)), 1), e.method === "sepa_dd" && e.directDebit ? (X(), H(P, { key: 0 }, [r[3] ||= n("br", null, null, -1), V(" " + G(U(E)("rechnungswerk", "Mandat {reference}, Konto {iban}, Gläubiger-ID {creditor}", {
			reference: e.directDebit.mandateReference ?? "—",
			iban: e.directDebit.ibanMasked ?? "—",
			creditor: e.directDebit.creditorId ?? "—"
		})), 1)], 64)) : Y("", !0)])) : (X(), H(P, { key: 1 }, [
			n("div", Hm, [n("label", Um, [n("span", null, G(U(E)("rechnungswerk", "Zahlungsart")), 1), n("select", {
				class: "rw-input",
				value: e.method,
				onChange: r[0] ||= (e) => _(e.target.value)
			}, [(X(!0), H(P, null, u(m.value, (e) => (X(), H("option", {
				key: e,
				value: e
			}, G(h(e)), 9, Gm))), 128))], 40, Wm)]), e.method === "sepa_dd" ? (X(), H("label", Km, [n("span", null, G(U(E)("rechnungswerk", "Mandat")), 1), n("select", {
				class: "rw-input",
				value: e.mandateId ?? "",
				onChange: r[1] ||= (e) => ee(e.target.value)
			}, [n("option", Jm, G(U(E)("rechnungswerk", "— Mandat wählen —")), 1), (X(!0), H(P, null, u(a.value, (e) => (X(), H("option", {
				key: e.id,
				value: e.id
			}, G(g(e)), 9, Ym))), 128))], 40, qm)])) : Y("", !0)]),
			e.method === "sepa_dd" && (e.customerId === null || l.value || a.value.length >= U(500)) ? (X(), H("label", Xm, [n("span", null, G(U(E)("rechnungswerk", "Mandat suchen (Referenz oder Kontoinhaber)")), 1), Z(n("input", {
				"onUpdate:modelValue": r[2] ||= (e) => c.value = e,
				class: "rw-input",
				type: "search",
				maxlength: "70"
			}, null, 512), [[T, c.value]])])) : Y("", !0),
			e.method === "sepa_dd" && s.value ? (X(), H("p", Zm, G(U(E)("rechnungswerk", "Die Mandate konnten nicht geladen werden. Die bisherige Auswahl bleibt erhalten.")), 1)) : e.method === "sepa_dd" && o.value && a.value.length === 0 ? (X(), H("p", Qm, G(U(E)("rechnungswerk", "Kein verwendbares Mandat für diesen Empfänger. Mandate kommen über die Schnittstelle herein.")), 1)) : Y("", !0),
			e.method === "sepa_dd" ? (X(), H("p", $m, G(U(E)("rechnungswerk", "Die Rechnung kündigt den Einzug an; eingezogen wird am Fälligkeitstag. Er muss mindestens {days} Tage nach dem Rechnungsdatum liegen.", { days: e.prenoticeDays })), 1)) : Y("", !0)
		], 64))]));
	}
}), [["__scopeId", "data-v-43bb548d"]]), th = /* @__PURE__ */ new Set([
	"",
	"send_failed",
	"unknown"
]);
function nh(e, t = Date.now()) {
	return e.status !== "committed" || e.invoiceType === "quote" || !e.hasUploadMail ? !1 : e.datevStatus === "sending" ? rh(e.datevStatusAt ?? null, t) : th.has(e.datevStatus ?? "");
}
function rh(e, t) {
	let n = e ? Date.parse(e) : NaN;
	return Number.isNaN(n) || t - n > 12e5;
}
// src/api/audit.ts
var ih = (e) => zs(`/audit/documents/${e}`), ah = (e, t, n) => zs(`/audit?number=${encodeURIComponent(e)}&limit=${t}&offset=${n}`);
// src/utils/auditLabels.ts
function oh(e) {
	switch (e) {
		case "create": return E("rechnungswerk", "Angelegt");
		case "update": return E("rechnungswerk", "Geändert");
		case "delete": return E("rechnungswerk", "Gelöscht");
		case "commit": return E("rechnungswerk", "Festgeschrieben");
		case "send": return E("rechnungswerk", "Versendet");
		case "pay": return E("rechnungswerk", "Als bezahlt markiert");
		case "unpay": return E("rechnungswerk", "Als unbezahlt markiert");
		case "cancel": return E("rechnungswerk", "Storniert");
		case "cancel_document": return E("rechnungswerk", "Als Storno angelegt");
		case "duplicate": return E("rechnungswerk", "Als Kopie angelegt");
		case "revise": return E("rechnungswerk", "Als Überarbeitung angelegt");
		case "accept": return E("rechnungswerk", "Als angenommen markiert");
		case "reject": return E("rechnungswerk", "Als abgelehnt markiert");
		case "convert": return E("rechnungswerk", "In Rechnung übernommen");
		case "convert_document": return E("rechnungswerk", "Aus Angebot angelegt");
		case "supersede": return E("rechnungswerk", "Durch Überarbeitung ersetzt");
		case "datev_send": return E("rechnungswerk", "An DATEV gesendet");
		case "datev_send_failed": return E("rechnungswerk", "DATEV-Versand fehlgeschlagen");
		case "datev_confirm": return E("rechnungswerk", "Von DATEV bestätigt");
		case "datev_unknown": return E("rechnungswerk", "DATEV-Antwort prüfen");
		default: return e;
	}
}
function sh(e) {
	let t = e.userDisplayName ?? E("rechnungswerk", "System");
	if (e.apiKeyId === null) return t;
	let n = e.apiKeyName ?? `#${e.apiKeyId}`;
	return E("rechnungswerk", "{person} über API-Schlüssel „{key}“", {
		person: t,
		key: n
	}, void 0, { escape: !1 });
}
function ch(e) {
	return e.documentNumber ? e.documentNumber : e.documentType === "quote" ? E("rechnungswerk", "Angebotsentwurf {id}", { id: e.documentId }) : E("rechnungswerk", "Rechnungsentwurf {id}", { id: e.documentId });
}
function lh(e) {
	return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleString(v(), {
		dateStyle: "short",
		timeStyle: "short"
	});
}
// src/components/AuditTrail.vue?vue&type=script&setup=true&lang.ts
var uh = { class: "rw-audit-trail" }, dh = {
	key: 1,
	class: "rw-hint"
}, fh = {
	key: 2,
	class: "rw-audit-trail__list"
}, ph = { class: "rw-audit-trail__time" }, mh = { class: "rw-audit-trail__action" }, hh = { class: "rw-muted" }, gh = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "AuditTrail",
	props: {
		documentId: {},
		refreshKey: {}
	},
	setup(e) {
		let t = e, r = S([]), i = S(!1), a = S(""), o = 0;
		async function s() {
			let e = ++o;
			a.value = "";
			try {
				let n = await ih(t.documentId);
				e === o && (r.value = n);
			} catch {
				e === o && (a.value = E("rechnungswerk", "Der Verlauf konnte nicht geladen werden."));
			} finally {
				e === o && (i.value = !0);
			}
		}
		return x(() => [t.documentId, t.refreshKey], s, { immediate: !0 }), (e, t) => (X(), H("div", uh, [a.value ? (X(), R(U($), {
			key: 0,
			type: "error",
			text: a.value
		}, null, 8, ["text"])) : i.value && r.value.length === 0 ? (X(), H("p", dh, G(U(E)("rechnungswerk", "Noch keine Einträge. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1)) : (X(), H("ul", fh, [(X(!0), H(P, null, u(r.value, (e) => (X(), H("li", {
			key: e.id,
			class: "rw-audit-trail__item"
		}, [
			n("span", ph, G(U(lh)(e.createdAt)), 1),
			n("span", mh, G(U(oh)(e.action)), 1),
			n("span", hh, G(U(sh)(e)), 1)
		]))), 128))]))]));
	}
}), [["__scopeId", "data-v-080f49f3"]]), _h = () => zs("/quotes"), vh = (e) => zs(`/quotes/${e}`), yh = (e) => Bs("/quotes", { data: e }), bh = (e, t) => Vs(`/quotes/${e}`, { data: t }), xh = (e) => Us(`/quotes/${e}`), Sh = (e) => Bs(`/quotes/${e}/commit`, {}), Ch = (e) => Bs(`/quotes/${e}/accept`, {}), wh = (e) => Bs(`/quotes/${e}/reject`, {}), Th = (e) => Bs(`/quotes/${e}/convert`, {}), Eh = (e) => Bs(`/quotes/${e}/revise`, {}), Dh = (e) => Ls(`/quotes/${e}/pdf`), Oh = (e) => Ls(`/quotes/${e}/preview`) + "?t=" + Date.now(), kh = (e) => {
	let t = document.createElement("a");
	t.href = Dh(e), t.download = "", t.rel = "noopener", t.style.display = "none", document.body.appendChild(t), t.click(), t.remove();
}, Ah = (e, t) => Bs(`/quotes/${e}/send`, t), jh = wn("quote", () => {
	let e = S([]), t = S(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await _h();
		} finally {
			t.value = !1;
		}
	}
	let r = (e) => vh(e);
	async function i(e) {
		let t = await yh(e);
		return await n(), t;
	}
	async function a(e, t) {
		let r = await bh(e, t);
		return await n(), r;
	}
	async function o(t) {
		await xh(t), e.value = e.value.filter((e) => e.id !== t);
	}
	async function s(e) {
		let t = await Sh(e);
		return await n(), t;
	}
	async function c(e) {
		let t = await Ch(e);
		return await n(), t;
	}
	async function l(e) {
		let t = await wh(e);
		return await n(), t;
	}
	async function u(e) {
		let t = await Th(e);
		return await n(), t;
	}
	async function d(e) {
		let t = await Eh(e);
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
}), Mh = () => zs("/products"), Nh = (e) => Bs("/products", { data: e }), Ph = (e, t) => Vs(`/products/${e}`, { data: t }), Fh = (e) => Us(`/products/${e}`), Ih = wn("product", () => {
	let e = S([]), t = S(!1);
	async function n() {
		t.value = !0;
		try {
			e.value = await Mh();
		} finally {
			t.value = !1;
		}
	}
	async function r(t) {
		let n = await Nh(t);
		return e.value.push(n), e.value.sort((e, t) => e.name.localeCompare(t.name)), n;
	}
	async function i(t, n) {
		let r = await Ph(t, n), i = e.value.findIndex((e) => e.id === t);
		return i >= 0 && (e.value[i] = r), e.value.sort((e, t) => e.name.localeCompare(t.name)), r;
	}
	async function a(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await Fh(t);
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
}), Lh = () => zs("/text-snippets"), Rh = (e) => Bs("/text-snippets", { data: e }), zh = (e, t) => Vs(`/text-snippets/${e}`, { data: t }), Bh = (e) => Us(`/text-snippets/${e}`);
// src/stores/textSnippetStore.ts
function Vh(e) {
	e.sort((e, t) => e.docType.localeCompare(t.docType) || e.slot.localeCompare(t.slot) || e.sortOrder - t.sortOrder || e.label.localeCompare(t.label));
}
var Hh = wn("textSnippet", () => {
	let e = S([]), t = S(!1), n = S(!1);
	async function r() {
		t.value = !0;
		try {
			e.value = await Lh(), n.value = !0;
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
		let n = await Rh(t);
		return e.value.push(n), a(n), Vh(e.value), n;
	}
	async function s(t, n) {
		let r = await zh(t, n), i = e.value.findIndex((e) => e.id === t);
		return i >= 0 && (e.value[i] = r), a(r), Vh(e.value), r;
	}
	async function c(t) {
		let n = e.value.findIndex((e) => e.id === t), r = n >= 0 ? e.value[n] : null;
		n >= 0 && e.value.splice(n, 1);
		try {
			await Bh(t);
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
}), Uh = () => zs("/me/contact"), Wh = (e) => Hs("/me/contact", { data: e }), Gh = { class: "rw-view rw-view--narrow" }, Kh = { class: "rw-editor-head" }, qh = {
	key: 0,
	class: "rw-status-group"
}, Jh = { class: "rw-status-tag" }, Yh = {
	key: 0,
	class: "rw-pill"
}, Xh = {
	key: 1,
	class: "rw-pill"
}, Zh = ["title"], Qh = { class: "rw-section" }, $h = { class: "rw-form-row" }, eg = { class: "rw-field invoice-no" }, tg = ["value"], ng = { class: "rw-field" }, rg = ["readonly"], ig = { class: "rw-field" }, ag = ["readonly"], og = { class: "rw-hint" }, sg = ["open"], cg = { class: "rw-form-row" }, lg = { class: "rw-field" }, ug = ["readonly"], dg = { class: "rw-field" }, fg = ["readonly"], pg = {
	key: 0,
	class: "rw-field"
}, mg = ["readonly", "placeholder"], hg = {
	key: 1,
	class: "rw-field",
	"aria-hidden": "true"
}, gg = { class: "rw-form-row" }, _g = { class: "rw-field" }, vg = ["readonly"], yg = { class: "rw-field" }, bg = ["readonly"], xg = { class: "rw-section" }, Sg = {
	key: 0,
	class: "rw-form-row"
}, Cg = { class: "rw-field" }, wg = { class: "rw-hint" }, Tg = { class: "rw-form-row" }, Eg = { class: "rw-field" }, Dg = ["value"], Og = { class: "rw-field" }, kg = ["readonly"], Ag = { class: "rw-form-row" }, jg = { class: "rw-field" }, Mg = ["readonly"], Ng = { class: "rw-hint" }, Pg = { class: "rw-form-row" }, Fg = { class: "rw-field" }, Ig = ["readonly"], Lg = { class: "rw-field rw-field--narrow" }, Rg = ["readonly"], zg = { class: "rw-field" }, Bg = ["readonly"], Vg = { class: "rw-field rw-field--country" }, Hg = { class: "rw-form-row" }, Ug = { class: "rw-field" }, Wg = ["readonly"], Gg = { class: "rw-field" }, Kg = ["readonly"], qg = { class: "rw-field" }, Jg = ["readonly"], Yg = { class: "rw-form-row" }, Xg = { class: "rw-field" }, Zg = ["readonly"], Qg = { class: "rw-field" }, $g = ["readonly"], e_ = { class: "rw-section" }, t_ = { class: "rw-form-row" }, n_ = { class: "rw-field" }, r_ = ["readonly"], i_ = { class: "rw-field" }, a_ = ["readonly"], o_ = { class: "rw-field" }, s_ = ["readonly"], c_ = { class: "rw-hint" }, l_ = { class: "rw-section" }, u_ = { class: "rw-section-head" }, d_ = { class: "rw-field" }, f_ = ["readonly", "placeholder"], p_ = { class: "rw-section" }, m_ = { class: "rw-section" }, h_ = { class: "rw-form-row" }, g_ = { class: "rw-field" }, __ = ["disabled"], v_ = { value: "" }, y_ = { value: "reverse_charge" }, b_ = { value: "intra_community" }, x_ = { value: "export" }, S_ = { value: "exempt_domestic" }, C_ = {
	key: 0,
	class: "rw-form-row"
}, w_ = { class: "rw-field" }, T_ = ["disabled"], E_ = { class: "rw-form-row" }, D_ = { class: "rw-field" }, O_ = ["readonly", "placeholder"], k_ = { class: "rw-totals" }, A_ = { class: "rw-kpi-card" }, j_ = { class: "rw-kpi-row" }, M_ = {
	key: 0,
	class: "rw-kpi-row"
}, N_ = {
	key: 1,
	class: "rw-kpi-row rw-kpi-row--muted"
}, P_ = { class: "rw-kpi-row rw-kpi-row--grand" }, F_ = {
	key: 4,
	class: "rw-section"
}, I_ = { class: "rw-form-row" }, L_ = { class: "rw-field payterm-days" }, R_ = ["readonly"], z_ = { class: "rw-field" }, B_ = ["value"], V_ = {
	key: 0,
	class: "rw-field"
}, H_ = ["readonly", "placeholder"], U_ = {
	key: 5,
	class: "rw-section"
}, W_ = { class: "rw-form-row" }, G_ = { class: "rw-field payterm-days" }, K_ = ["readonly"], q_ = { class: "rw-field rw-checkbox-field" }, J_ = { class: "rw-checkbox-row" }, Y_ = ["disabled"], X_ = { class: "rw-hint" }, Z_ = { class: "rw-section" }, Q_ = { class: "rw-section-head" }, $_ = { class: "rw-field" }, e1 = ["readonly", "placeholder"], t1 = {
	key: 6,
	class: "rw-section"
}, n1 = [
	"onUpdate:modelValue",
	"readonly",
	"aria-label"
], r1 = { class: "rw-hint" }, i1 = { class: "rw-section" }, a1 = {
	key: 1,
	class: "rw-hint"
}, o1 = {
	key: 7,
	class: "rw-section"
}, s1 = { class: "rw-action-bar" }, c1 = ["src", "title"], l1 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "InvoiceEditorView",
	props: { id: {} },
	setup(e) {
		let t = e, r = qr(), i = Kr(), a = Su(), o = jh(), s = Ih(), c = Vu(), l = Hh(), d = k(() => typeof r.name == "string" && r.name.startsWith("quote")), f = k(() => d.value ? o : a), m = k(() => d.value ? "quote" : "invoice"), h = k(() => l.forSlot(m.value, "opening")), _ = k(() => l.forSlot(m.value, "closing"));
		function ee(e) {
			O.greeting = e.content ?? "";
		}
		function te(e) {
			O.extraText = e.content ?? "";
		}
		let v = k(() => d.value ? "quotes" : "invoices"), ne = k(() => d.value ? "quote-detail" : "invoice-detail"), y = S(null), re = S(0);
		x(y, () => {
			re.value++;
		});
		let ie = S([np()]), ae = S([]), se = S(""), C = S(""), w = S(!1), ce = S(!1), le = S(!1), ue = S(!1), de = S(!1), fe = S(""), D = S(null), pe = S(!1), he = null, ge = S(!1), _e = S([]), ve = () => ({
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
		}), O = Ct(ve()), ye = [
			"reverse_charge",
			"intra_community",
			"export",
			"exempt_domestic"
		], j = k(() => (c.settings?.smallBusiness ?? !1) || ye.includes(O.specialTaxCase));
		x(() => O.specialTaxCase, (e) => {
			if (e === "exempt_domestic" && O.taxExemptionReason.trim() === "") {
				let e = (c.settings?.exemptDomesticReasonDefault ?? "").trim();
				e !== "" && (O.taxExemptionReason = e);
			}
		});
		let be = k(() => {
			let e = Number.parseInt(String(O.paymentTermDays), 10);
			if (Number.isNaN(e)) return "";
			let t = (e) => /* @__PURE__ */ new Date(`${e}T12:00:00`);
			if (y.value?.dueDate) return t(y.value.dueDate).toLocaleDateString();
			let n = y.value?.issueDate ? t(y.value.issueDate) : /* @__PURE__ */ new Date();
			return n.setDate(n.getDate() + e), n.toLocaleDateString();
		}), M = k(() => y.value !== null && y.value.status !== "draft"), xe = k(() => !M.value && O.paymentMethod === "sepa_dd" && _e.value.includes("PAYMENT_TERM_BELOW_PRENOTICE")), N = {
			draft: ol,
			committed: es,
			cancelled: fl
		}, Se = {
			pending: wl,
			confirmed: vl,
			unknown: Al,
			failed: fl,
			send_failed: Il,
			sending: Al
		}, Ce = (e) => N[e] ?? ol, we = (e) => Se[e] ?? Al, Te = k(() => y.value ? d.value && y.value.quoteStatus ? E("rechnungswerk", ju[y.value.quoteStatus] ?? y.value.status) : E("rechnungswerk", ku[y.value.status]) : ""), Ee = k(() => y.value ? E("rechnungswerk", Au[y.value.invoiceType]) : ""), De = k(() => {
			let e = {
				pending: E("rechnungswerk", "DATEV: gesendet"),
				confirmed: E("rechnungswerk", "DATEV: bestätigt"),
				failed: E("rechnungswerk", "DATEV: abgelehnt"),
				unknown: E("rechnungswerk", "DATEV: Antwort prüfen"),
				send_failed: E("rechnungswerk", "DATEV: nicht gesendet"),
				sending: E("rechnungswerk", "DATEV: Versand unklar")
			}, t = y.value?.datevStatus;
			return t ? e[t] ?? "" : "";
		}), Oe = S(Date.now()), ke = window.setInterval(() => {
			Oe.value = Date.now();
		}, 3e4), Ae = k(() => y.value ? nh({
			status: y.value.status,
			invoiceType: y.value.invoiceType,
			datevStatus: y.value.datevStatus,
			datevStatusAt: y.value.datevStatusAt,
			hasUploadMail: !!(c.settings?.datevUploadMail ?? "").trim()
		}, Oe.value) : !1), Me = k(() => y.value ? y.value.relatedNumber ? E("rechnungswerk", "{type} zu Rechnung {number}", {
			type: Ee.value,
			number: y.value.relatedNumber
		}) : Ee.value : ""), Ne = k(() => {
			let e = c.settings;
			return !d.value && !!e && !e.vatId?.trim() && !e.registerNumber?.trim();
		}), Pe = k(() => {
			if (d.value) return E("rechnungswerk", "Das Angebot erhält seine endgültige Nummer und ist danach unveränderbar.");
			let e = E("rechnungswerk", "Die Rechnung erhält ihre endgültige Nummer und kann danach nur noch storniert werden."), t = c.settings;
			return t?.datevAutoSend && t.datevUploadMail ? e + " " + E("rechnungswerk", "Sie wird automatisch an DATEV übergeben.") : e;
		}), Fe = k(() => {
			let e = (y.value?.greeting ?? l.defaultContent(m.value, "opening")).trim(), t = (y.value?.extraText ?? l.defaultContent(m.value, "closing")).trim(), n = Em(d.value);
			return [e === "" ? n : e, t].filter((e) => e !== "").join("\n\n");
		}), F = k(() => y.value ? y.value.number ?? E("rechnungswerk", "Entwurf") : d.value ? E("rechnungswerk", "Neues Angebot") : E("rechnungswerk", "Neue Rechnung")), Ie = k(() => {
			if (O.roundingAdjustmentCents === "") return 0;
			let e = Number(O.roundingAdjustmentCents), t = Math.round(e * 100);
			return Number.isSafeInteger(t) ? t : 0;
		}), Le = k(() => Math.abs(Ie.value) > 99), Re = k(() => op(ie.value.map((e) => ({
			taxRateBp: e.taxRateBp,
			lineTotalCents: ap(e.quantity, Yu(e.priceInput))
		})), j.value, Ie.value)), ze = k(() => Re.value.taxBreakdown.reduce((e, t) => e + t.taxCents, 0)), Be = 0;
		Ht(async () => {
			let e = ++Be;
			try {
				if (await Promise.all([
					s.fetchAll(),
					c.fetch(),
					l.ensureLoaded()
				]), e !== Be) return;
				t.id ? await Ue(Number(t.id), e) : await He(e);
			} catch (e) {
				q(e, E("rechnungswerk", "Laden fehlgeschlagen"));
			}
		}), x(() => [r.name, t.id], async ([, e]) => {
			let t = ++Be;
			try {
				if (!e) I(), await He(t);
				else {
					let n = y.value !== null && y.value.invoiceType === "quote" !== d.value;
					(y.value?.id !== Number(e) || n) && (I(), await Ue(Number(e), t));
				}
			} catch (e) {
				q(e, E("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function I() {
			y.value = null, ie.value = [np()], ae.value = [], se.value = "", C.value = "", ue.value = !1, de.value = !1, fe.value = "", D.value = null, pe.value = !1, Object.assign(O, ve()), he = null, ge.value = !1, _e.value = [];
		}
		async function He(e = Be) {
			let t = c.settings;
			O.greeting = l.defaultContent(m.value, "opening"), O.extraText = l.defaultContent(m.value, "closing"), O.paymentTermDays = d.value ? "" : t?.defaultPaymentTermDays ?? "";
			let n = {
				person: "",
				phone: "",
				email: ""
			};
			try {
				n = await Uh();
			} catch {}
			e === Be && (O.sellerContactPerson = n.person || (t?.contactPerson ?? ""), O.sellerContactPhone = n.phone || (t?.contactPhone ?? ""), O.sellerContactEmail = n.email || (t?.contactEmail ?? ""), Xe());
		}
		async function Ue(e, t = Be) {
			let n = await f.value.get(e);
			t === Be && (y.value = n, O.customerId = n.customerId ?? null, O.recipientName = n.recipientName ?? "", O.recipientEmail = n.recipientEmail ?? "", O.recipientAddressAddition = n.recipientAddressAddition ?? "", O.recipientAddress = n.recipientAddress ?? "", O.recipientPostalCode = n.recipientPostalCode ?? "", O.recipientCity = n.recipientCity ?? "", O.recipientCountry = n.recipientCountry ?? "DE", O.recipientVatId = n.recipientVatId ?? "", O.supplierNumber = n.supplierNumber ?? "", O.recipientCustomerNumber = n.recipientCustomerNumber ?? "", O.recipientContactId = n.recipientContactId ?? "", O.recipientContactPerson = n.recipientContactPerson ?? "", O.recipientPhone = n.recipientPhone ?? "", O.sellerContactPerson = n.sellerContactPerson ?? "", O.sellerContactPhone = n.sellerContactPhone ?? "", O.sellerContactEmail = n.sellerContactEmail ?? "", O.performancePeriodStart = n.performancePeriodStart ?? n.performanceDate ?? "", O.performancePeriodEnd = n.performancePeriodEnd ?? "", O.referenceNumber = n.referenceNumber ?? "", O.orderNumber = n.orderNumber ?? "", O.buyerReference = n.buyerReference ?? "", O.contractNumber = n.contractNumber ?? "", O.projectReference = n.projectReference ?? "", pe.value = [
				O.referenceNumber,
				O.orderNumber,
				d.value ? "" : O.buyerReference,
				O.contractNumber,
				O.projectReference
			].some((e) => e.trim() !== ""), ae.value = [...n.notes ?? []], O.specialTaxCase = n.specialTaxCase ?? "", O.taxExemptionReason = n.taxExemptionReason ?? "", O.greeting = n.greeting ?? "", O.extraText = n.extraText ?? "", O.paymentTermDays = n.paymentTermDays ?? "", O.paymentMethod = n.paymentMethod ?? "transfer", O.mandateId = n.mandateId ?? null, O.roundingAdjustmentCents = n.roundingAdjustmentCents ? (n.roundingAdjustmentCents / 100).toFixed(2) : "", O.discountTerms = n.discountTerms ?? "", O.validUntil = n.validUntil ?? "", O.offerFreeform = n.offerFreeform ?? !1, ie.value = n.items.length > 0 ? n.items.map(ip) : [np()], Xe());
		}
		function Ge() {
			ae.value.push("");
		}
		function Ke(e) {
			ae.value.splice(e, 1);
		}
		function qe(e) {
			O.customerId = e.id, O.recipientName = e.name, O.recipientContactId = "", O.recipientEmail = e.email ?? "", O.recipientAddressAddition = e.addressAddition ?? "", O.recipientAddress = e.address ?? "", O.recipientPostalCode = e.postalCode ?? "", O.recipientCity = e.city ?? "", O.recipientCountry = e.country ?? "DE", O.recipientVatId = e.vatId ?? "", O.supplierNumber = e.supplierNumber ?? "", O.recipientCustomerNumber = e.customerNumber ?? "", O.recipientContactPerson = e.contactPerson ?? "", O.recipientPhone = e.phone ?? "", e.defaultPaymentTermDays != null && (O.paymentTermDays = e.defaultPaymentTermDays);
		}
		function Je(e) {
			O.customerId = null, O.recipientName = e.name, O.recipientEmail = e.email, e.phone && (O.recipientPhone = e.phone), O.recipientAddressAddition = "", O.supplierNumber = "", O.recipientCustomerNumber = "", O.recipientAddress = e.address, O.recipientPostalCode = e.postalCode, O.recipientCity = e.city, e.country && (O.recipientCountry = e.country);
		}
		function Ye() {
			let e = O.performancePeriodStart, t = O.performancePeriodEnd, n = e && t ? {
				performanceDate: "",
				performancePeriodStart: e,
				performancePeriodEnd: t
			} : {
				performanceDate: e || t || "",
				performancePeriodStart: "",
				performancePeriodEnd: ""
			}, r = {
				...O,
				...n,
				paymentTermDays: O.paymentTermDays === "" ? null : Number(O.paymentTermDays),
				roundingAdjustmentCents: Ie.value,
				notes: ae.value.map((e) => e.trim()).filter((e) => e !== ""),
				items: ie.value.filter((e) => e.name.trim() !== "").map((e) => ({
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
			return d.value ? (r.validUntil = O.validUntil === "" ? null : O.validUntil, r.offerFreeform = O.offerFreeform, r.paymentTermDays = null, r.discountTerms = null) : (delete r.validUntil, delete r.offerFreeform), r;
		}
		let z = null;
		function Xe(e = JSON.stringify(Ye())) {
			he = e, ge.value = !0;
		}
		function Ze() {
			return !M.value && he !== null && JSON.stringify(Ye()) !== he;
		}
		function Qe(e) {
			return !Ze() || (z = e.fullPath, D.value = "leave", !1);
		}
		function $e(e) {
			D.value = null;
			let t = z;
			z = null, e && t !== null && (he = null, i.push(t));
		}
		Fr(Qe), Ir(Qe);
		function et(e) {
			Ze() && e.preventDefault();
		}
		Ht(() => window.addEventListener("beforeunload", et)), We(() => {
			window.removeEventListener("beforeunload", et), window.clearInterval(ke);
		});
		async function tt() {
			se.value = "", w.value = !0;
			try {
				let e = Ye(), t = !y.value, n = y.value ? await f.value.update(y.value.id, e) : await f.value.create(e);
				return y.value = n, _e.value = n.warnings ?? [], Xe(JSON.stringify(e)), t && i.replace({
					name: ne.value,
					params: { id: String(n.id) }
				}), n;
			} catch (e) {
				return q(e, E("rechnungswerk", "Speichern fehlgeschlagen")), null;
			} finally {
				w.value = !1;
			}
		}
		async function nt() {
			let e = await tt();
			e && (fe.value = d.value ? Oh(e.id) : vu(e.id), de.value = !0);
		}
		function rt(e) {
			e || (de.value = !1, fe.value = "");
		}
		function at() {
			D.value = "finalize";
		}
		function ot() {
			D.value = "delete";
		}
		function st() {
			D.value = "cancel";
		}
		function ct() {
			D.value = "convert";
		}
		function lt() {
			D.value = "revise";
		}
		let ut = k(() => d.value && y.value?.status === "committed" && !["converted", "superseded"].includes(y.value?.quoteStatus ?? "")), dt = k(() => d.value && y.value?.status === "committed" && [
			"open",
			"expired",
			"accepted"
		].includes(y.value?.quoteStatus ?? "")), ft = k(() => d.value && y.value?.status === "committed" && ["open", "expired"].includes(y.value?.quoteStatus ?? ""));
		function pt() {
			y.value && (d.value ? kh(y.value.id) : yu(y.value.id));
		}
		async function mt() {
			D.value = null;
			let e = await tt();
			if (e) {
				w.value = !0;
				try {
					let t = await f.value.commit(e.id);
					if (y.value = t, C.value = "", d.value) C.value = E("rechnungswerk", "Angebot festgeschrieben.");
					else {
						let e = t.datevMailSent;
						e === !0 ? C.value = E("rechnungswerk", "Festgeschrieben. E-Rechnung wurde automatisch an DATEV gesendet.") : e === null && (se.value = E("rechnungswerk", "Rechnung festgeschrieben, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich die Rechnung nachsenden."));
					}
				} catch (e) {
					q(e, E("rechnungswerk", "Festschreiben fehlgeschlagen"));
				} finally {
					w.value = !1;
				}
			}
		}
		async function ht() {
			if (y.value) {
				w.value = !0, se.value = "";
				try {
					y.value = await o.accept(y.value.id), C.value = E("rechnungswerk", "Angebot als angenommen markiert.");
				} catch (e) {
					q(e, E("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					w.value = !1;
				}
			}
		}
		async function gt() {
			if (y.value) {
				w.value = !0, se.value = "";
				try {
					y.value = await o.reject(y.value.id), C.value = E("rechnungswerk", "Angebot als abgelehnt markiert.");
				} catch (e) {
					q(e, E("rechnungswerk", "Aktion fehlgeschlagen"));
				} finally {
					w.value = !1;
				}
			}
		}
		async function _t() {
			if (D.value = null, y.value) {
				w.value = !0, se.value = "";
				try {
					let e = await o.convert(y.value.id);
					i.push({
						name: "invoice-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					q(e, E("rechnungswerk", "Übernahme fehlgeschlagen"));
				} finally {
					w.value = !1;
				}
			}
		}
		async function W() {
			if (D.value = null, y.value) {
				w.value = !0, se.value = "";
				try {
					let e = await o.revise(y.value.id);
					i.push({
						name: "quote-detail",
						params: { id: String(e.id) }
					});
				} catch (e) {
					q(e, E("rechnungswerk", "Revidieren fehlgeschlagen"));
				} finally {
					w.value = !1;
				}
			}
		}
		async function yt(e) {
			if (y.value) {
				ce.value = !0, se.value = "";
				try {
					let t = d.value ? await Ah(y.value.id, e) : await bu(y.value.id, e);
					re.value++, ue.value = !1, C.value = sendNotice(d.value, e.to, t.attachments?.length ?? 0);
				} catch (e) {
					q(e, E("rechnungswerk", "Versand fehlgeschlagen"));
				} finally {
					ce.value = !1;
				}
			}
		}
		async function bt() {
			if (D.value = null, !y.value) St();
			else {
				w.value = !0;
				try {
					await f.value.remove(y.value.id), he = null, St();
				} catch (e) {
					q(e, E("rechnungswerk", "Löschen fehlgeschlagen"));
				} finally {
					w.value = !1;
				}
			}
		}
		async function K() {
			if (D.value = null, y.value) {
				w.value = !0;
				try {
					let e = await a.cancel(y.value.id), t = e.datevMailSent;
					await Ue(e.id), C.value = "", t === !0 ? C.value = E("rechnungswerk", "Storniert. Der Stornobeleg wurde automatisch an DATEV gesendet.") : t === null && (se.value = E("rechnungswerk", "Storno erstellt, aber der automatische DATEV-Versand ist fehlgeschlagen. Über die Schaltfläche „An DATEV senden\" lässt sich der Stornobeleg nachsenden."));
				} catch (e) {
					q(e, E("rechnungswerk", "Stornieren fehlgeschlagen"));
				} finally {
					w.value = !1;
				}
			}
		}
		async function xt() {
			if (y.value) {
				le.value = !0, se.value = "", C.value = "";
				try {
					let e = await xu(y.value.id);
					await Ue(y.value.id), e.sent ? C.value = E("rechnungswerk", "Rechnung wurde an DATEV gesendet.") : se.value = E("rechnungswerk", "Der DATEV-Versand ist fehlgeschlagen.");
				} catch (e) {
					q(e, E("rechnungswerk", "DATEV-Versand fehlgeschlagen"));
				} finally {
					le.value = !1;
				}
			}
		}
		function St() {
			i.push({ name: v.value });
		}
		function q(e, t) {
			se.value = e.message ?? t, console.error("[rechnungswerk] editor:", e);
		}
		return (e, t) => {
			let r = g("tooltip");
			return X(), H("div", Gh, [
				n("div", Kh, [L(U(it), null, {
					default: A(() => [L(U(Ve), {
						name: d.value ? U(E)("rechnungswerk", "Angebote") : U(E)("rechnungswerk", "Rechnungen"),
						to: { name: v.value }
					}, null, 8, ["name", "to"]), L(U(Ve), { name: F.value }, null, 8, ["name"])]),
					_: 1
				}), y.value ? (X(), H("span", qh, [
					n("span", Jh, [(X(), R(p(Ce(y.value.status)), {
						size: 18,
						class: J(["rw-sicon", `rw-sicon--${y.value.status}`])
					}, null, 8, ["class"])), V(" " + G(Te.value), 1)]),
					!d.value && y.value.invoiceType !== "invoice" ? Z((X(), H("span", Yh, [V(G(Ee.value), 1)])), [[r, Me.value]]) : Y("", !0),
					d.value && y.value.relatedQuoteNumber ? (X(), H("span", Xh, G(U(E)("rechnungswerk", "Revision von {number}", { number: y.value.relatedQuoteNumber })), 1)) : Y("", !0),
					y.value.datevStatus && De.value ? (X(), H("span", {
						key: 2,
						class: "rw-status-tag",
						title: U(E)("rechnungswerk", "DATEV-Übergabe")
					}, [(X(), R(p(we(y.value.datevStatus)), {
						size: 18,
						class: J(["rw-sicon", `rw-sicon--datev-${y.value.datevStatus}`])
					}, null, 8, ["class"])), V(" " + G(De.value), 1)], 8, Zh)) : Y("", !0)
				])) : Y("", !0)]),
				se.value ? (X(), R(U($), {
					key: 0,
					type: "error",
					text: se.value
				}, null, 8, ["text"])) : Y("", !0),
				C.value ? (X(), R(U($), {
					key: 1,
					type: "success",
					text: C.value
				}, null, 8, ["text"])) : Y("", !0),
				M.value ? (X(), R(U($), {
					key: 2,
					type: "info",
					text: d.value ? U(E)("rechnungswerk", "Dieses Angebot ist festgeschrieben und kann nicht mehr geändert werden.") : U(E)("rechnungswerk", "Diese Rechnung ist festgeschrieben und kann nicht mehr geändert werden.")
				}, null, 8, ["text"])) : Y("", !0),
				!d.value && y.value?.documentBackfilled ? (X(), R(U($), {
					key: 3,
					type: "info",
					text: U(E)("rechnungswerk", "Dieser Beleg wurde nicht beim Festschreiben abgelegt, sondern später aus dem Datensatz erzeugt. Beträge, Positionen und Steuerausweis stimmen; Firmendaten und Layout entsprechen dem heutigen Stand, nicht dem von damals.")
				}, null, 8, ["text"])) : Y("", !0),
				n("section", Qh, [
					n("h3", null, G(d.value ? U(E)("rechnungswerk", "Angebotsdaten") : U(E)("rechnungswerk", "Rechnungsdaten")), 1),
					n("div", $h, [
						n("label", eg, [n("span", null, G(d.value ? U(E)("rechnungswerk", "Angebotsnummer") : U(E)("rechnungswerk", "Rechnungsnummer")), 1), n("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: y.value?.number ?? U(E)("rechnungswerk", "(wird vergeben)")
						}, null, 8, tg)]),
						n("label", ng, [n("span", null, G(d.value ? U(E)("rechnungswerk", "Geplanter Leistungszeitraum (optional)") : U(E)("rechnungswerk", "Leistungsdatum /-zeitraum")), 1), Z(n("input", {
							"onUpdate:modelValue": t[0] ||= (e) => O.performancePeriodStart = e,
							class: "rw-input",
							type: "date",
							readonly: M.value
						}, null, 8, rg), [[T, O.performancePeriodStart]])]),
						n("label", ig, [n("span", null, G(U(E)("rechnungswerk", "bis (optional)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[1] ||= (e) => O.performancePeriodEnd = e,
							class: "rw-input",
							type: "date",
							readonly: M.value
						}, null, 8, ag), [[T, O.performancePeriodEnd]])])
					]),
					n("p", og, G(d.value ? U(E)("rechnungswerk", "Optional: geplanter Termin oder Zeitraum der Leistung. Nur das erste Feld → Datum, beide Felder → Zeitraum. Für ein Angebot nicht verpflichtend.") : U(E)("rechnungswerk", "Pflichtangabe nach § 14 UStG: Nur das erste Feld ausfüllen → Leistungsdatum. Beide Felder → Leistungszeitraum.")), 1),
					n("details", {
						class: "more",
						open: pe.value,
						onToggle: t[7] ||= (e) => pe.value = e.target.open
					}, [
						n("summary", null, G(d.value ? U(E)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt)") : U(E)("rechnungswerk", "Weitere Felder (Referenz, Bestellnummer, Vertrag, Projekt, Leitweg-ID)")), 1),
						n("div", cg, [
							n("label", lg, [n("span", null, G(U(E)("rechnungswerk", "Referenznummer")), 1), Z(n("input", {
								"onUpdate:modelValue": t[2] ||= (e) => O.referenceNumber = e,
								class: "rw-input",
								type: "text",
								readonly: M.value
							}, null, 8, ug), [[T, O.referenceNumber]])]),
							n("label", dg, [n("span", null, G(U(E)("rechnungswerk", "Bestellnummer")), 1), Z(n("input", {
								"onUpdate:modelValue": t[3] ||= (e) => O.orderNumber = e,
								class: "rw-input",
								type: "text",
								readonly: M.value
							}, null, 8, fg), [[T, O.orderNumber]])]),
							d.value ? (X(), H("span", hg)) : (X(), H("label", pg, [n("span", null, G(U(E)("rechnungswerk", "Käuferreferenz / Leitweg-ID (BT-10)")), 1), Z(n("input", {
								"onUpdate:modelValue": t[4] ||= (e) => O.buyerReference = e,
								class: "rw-input",
								type: "text",
								readonly: M.value,
								placeholder: U(E)("rechnungswerk", "nur für öffentliche Auftraggeber")
							}, null, 8, mg), [[T, O.buyerReference]])]))
						]),
						n("div", gg, [
							n("label", _g, [n("span", null, G(U(E)("rechnungswerk", "Vertragsnummer (BT-12)")), 1), Z(n("input", {
								"onUpdate:modelValue": t[5] ||= (e) => O.contractNumber = e,
								class: "rw-input",
								type: "text",
								readonly: M.value
							}, null, 8, vg), [[T, O.contractNumber]])]),
							n("label", yg, [n("span", null, G(U(E)("rechnungswerk", "Objekt-/Projektkennung (BT-18)")), 1), Z(n("input", {
								"onUpdate:modelValue": t[6] ||= (e) => O.projectReference = e,
								class: "rw-input",
								type: "text",
								readonly: M.value
							}, null, 8, bg), [[T, O.projectReference]])]),
							t[47] ||= n("span", {
								class: "rw-field",
								"aria-hidden": "true"
							}, null, -1)
						])
					], 40, sg)
				]),
				n("section", xg, [
					n("h3", null, G(U(E)("rechnungswerk", "Empfänger")), 1),
					M.value ? Y("", !0) : (X(), H("div", Sg, [n("label", Cg, [
						n("span", null, G(U(E)("rechnungswerk", "Kunde übernehmen")), 1),
						L(qf, { onSelect: qe }),
						n("span", wg, G(U(E)("rechnungswerk", "Kunde auswählen, um die Empfängerdaten automatisch zu übernehmen.")), 1)
					])])),
					n("div", Tg, [n("label", Eg, [n("span", null, G(U(E)("rechnungswerk", "Name")), 1), M.value ? (X(), H("input", {
						key: 1,
						class: "rw-input",
						type: "text",
						readonly: "",
						value: O.recipientName
					}, null, 8, Dg)) : (X(), R(Af, {
						key: 0,
						modelValue: O.recipientName,
						"onUpdate:modelValue": t[8] ||= (e) => O.recipientName = e,
						onSelect: Je
					}, null, 8, ["modelValue"]))]), n("label", Og, [n("span", null, G(U(E)("rechnungswerk", "E-Mail")), 1), Z(n("input", {
						"onUpdate:modelValue": t[9] ||= (e) => O.recipientEmail = e,
						class: "rw-input",
						type: "email",
						readonly: M.value
					}, null, 8, kg), [[T, O.recipientEmail]])])]),
					n("div", Ag, [n("label", jg, [
						n("span", null, G(U(E)("rechnungswerk", "Adresszusatz")), 1),
						Z(n("input", {
							"onUpdate:modelValue": t[10] ||= (e) => O.recipientAddressAddition = e,
							class: "rw-input",
							type: "text",
							readonly: M.value
						}, null, 8, Mg), [[T, O.recipientAddressAddition]]),
						n("span", Ng, G(U(E)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					])]),
					n("div", Pg, [
						n("label", Fg, [n("span", null, G(U(E)("rechnungswerk", "Straße")), 1), Z(n("input", {
							"onUpdate:modelValue": t[11] ||= (e) => O.recipientAddress = e,
							class: "rw-input",
							type: "text",
							readonly: M.value
						}, null, 8, Ig), [[T, O.recipientAddress]])]),
						n("label", Lg, [n("span", null, G(U(E)("rechnungswerk", "PLZ")), 1), Z(n("input", {
							"onUpdate:modelValue": t[12] ||= (e) => O.recipientPostalCode = e,
							class: "rw-input",
							type: "text",
							readonly: M.value
						}, null, 8, Rg), [[T, O.recipientPostalCode]])]),
						n("label", zg, [n("span", null, G(U(E)("rechnungswerk", "Ort")), 1), Z(n("input", {
							"onUpdate:modelValue": t[13] ||= (e) => O.recipientCity = e,
							class: "rw-input",
							type: "text",
							readonly: M.value
						}, null, 8, Bg), [[T, O.recipientCity]])]),
						n("label", Vg, [n("span", null, G(U(E)("rechnungswerk", "Land")), 1), L(If, {
							modelValue: O.recipientCountry,
							"onUpdate:modelValue": t[14] ||= (e) => O.recipientCountry = e,
							disabled: M.value
						}, null, 8, ["modelValue", "disabled"])])
					]),
					n("div", Hg, [
						n("label", Ug, [n("span", null, G(U(E)("rechnungswerk", "USt-IdNr. (optional)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[15] ||= (e) => O.recipientVatId = e,
							class: "rw-input",
							type: "text",
							readonly: M.value
						}, null, 8, Wg), [[T, O.recipientVatId]])]),
						n("label", Gg, [n("span", null, G(U(E)("rechnungswerk", "Ansprechpartner (optional)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[16] ||= (e) => O.recipientContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: M.value
						}, null, 8, Kg), [[T, O.recipientContactPerson]])]),
						n("label", qg, [n("span", null, G(U(E)("rechnungswerk", "Telefon (optional)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[17] ||= (e) => O.recipientPhone = e,
							class: "rw-input",
							type: "text",
							readonly: M.value
						}, null, 8, Jg), [[T, O.recipientPhone]])])
					]),
					n("div", Yg, [n("label", Xg, [n("span", null, G(U(E)("rechnungswerk", "Kundennummer (optional)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[18] ||= (e) => O.recipientCustomerNumber = e,
						class: "rw-input",
						type: "text",
						readonly: M.value
					}, null, 8, Zg), [[T, O.recipientCustomerNumber]])]), n("label", Qg, [n("span", null, G(U(E)("rechnungswerk", "Lieferantennummer (optional)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[19] ||= (e) => O.supplierNumber = e,
						class: "rw-input",
						type: "text",
						readonly: M.value
					}, null, 8, $g), [[T, O.supplierNumber]])])])
				]),
				n("section", e_, [
					n("h3", null, G(d.value ? U(E)("rechnungswerk", "Ansprechpartner (für dieses Angebot)") : U(E)("rechnungswerk", "Ansprechpartner (für diese Rechnung)")), 1),
					n("div", t_, [
						n("label", n_, [n("span", null, G(U(E)("rechnungswerk", "Name")), 1), Z(n("input", {
							"onUpdate:modelValue": t[20] ||= (e) => O.sellerContactPerson = e,
							class: "rw-input",
							type: "text",
							readonly: M.value
						}, null, 8, r_), [[T, O.sellerContactPerson]])]),
						n("label", i_, [n("span", null, G(U(E)("rechnungswerk", "Telefon")), 1), Z(n("input", {
							"onUpdate:modelValue": t[21] ||= (e) => O.sellerContactPhone = e,
							class: "rw-input",
							type: "text",
							readonly: M.value
						}, null, 8, a_), [[T, O.sellerContactPhone]])]),
						n("label", o_, [n("span", null, G(U(E)("rechnungswerk", "E-Mail")), 1), Z(n("input", {
							"onUpdate:modelValue": t[22] ||= (e) => O.sellerContactEmail = e,
							class: "rw-input",
							type: "email",
							readonly: M.value
						}, null, 8, s_), [[T, O.sellerContactEmail]])])
					]),
					n("p", c_, G(d.value ? U(E)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für dieses Angebot änderbar; leer lassen → Firmenkontakt.") : U(E)("rechnungswerk", "Vorbelegt aus deinem Ansprechpartner unter „Einstellungen“, sonst aus dem zentralen Firmenkontakt. Für diese Rechnung änderbar; leer lassen → Firmenkontakt.")), 1)
				]),
				n("section", l_, [n("div", u_, [n("h3", null, G(U(E)("rechnungswerk", "Anrede & Einleitung")), 1), !M.value && h.value.length > 0 ? (X(), R(U(me), {
					key: 0,
					menuName: U(E)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: A(() => [L(vo, { size: 18 })]),
					default: A(() => [(X(!0), H(P, null, u(h.value, (e) => (X(), R(U(oe), {
						key: e.id,
						onClick: (t) => ee(e)
					}, {
						default: A(() => [V(G(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : Y("", !0)]), n("label", d_, [n("span", null, G(U(E)("rechnungswerk", "Anrede & Einleitung")), 1), Z(n("textarea", {
					"onUpdate:modelValue": t[23] ||= (e) => O.greeting = e,
					class: "rw-input",
					rows: "3",
					readonly: M.value,
					placeholder: U(E)("rechnungswerk", "Anrede und Einleitung – Vorgabe aus den Textbausteinen")
				}, null, 8, f_), [[T, O.greeting]])])]),
				n("section", p_, [n("h3", null, G(U(E)("rechnungswerk", "Positionen")), 1), L(Ip, {
					items: ie.value,
					"onUpdate:items": t[24] ||= (e) => ie.value = e,
					products: U(s).products,
					readonly: M.value,
					smallBusiness: U(c).settings?.smallBusiness ?? !1,
					specialTaxCase: O.specialTaxCase,
					defaultTaxRateBp: U(c).settings?.defaultTaxRateBp ?? 1900
				}, null, 8, [
					"items",
					"products",
					"readonly",
					"smallBusiness",
					"specialTaxCase",
					"defaultTaxRateBp"
				])]),
				n("section", m_, [
					n("h3", null, G(U(E)("rechnungswerk", "Steuer & Summen")), 1),
					n("div", h_, [n("label", g_, [n("span", null, G(U(E)("rechnungswerk", "Steuerfall")), 1), Z(n("select", {
						"onUpdate:modelValue": t[25] ||= (e) => O.specialTaxCase = e,
						class: "rw-input",
						disabled: M.value
					}, [
						n("option", v_, G(U(E)("rechnungswerk", "Regelbesteuerung")), 1),
						n("option", y_, G(U(E)("rechnungswerk", "Reverse Charge (§ 13b – Steuerschuldnerschaft des Leistungsempfängers)")), 1),
						n("option", b_, G(U(E)("rechnungswerk", "Innergemeinschaftliche Lieferung (steuerfrei)")), 1),
						n("option", x_, G(U(E)("rechnungswerk", "Ausfuhrlieferung Drittland (steuerfrei)")), 1),
						n("option", S_, G(U(E)("rechnungswerk", "Steuerfrei im Inland (z. B. § 4 UStG)")), 1)
					], 8, __), [[b, O.specialTaxCase]])]), t[48] ||= n("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)]),
					O.specialTaxCase === "exempt_domestic" ? (X(), H("div", C_, [n("label", w_, [n("span", null, G(U(E)("rechnungswerk", "Befreiungsgrund")), 1), Z(n("input", {
						"onUpdate:modelValue": t[26] ||= (e) => O.taxExemptionReason = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						disabled: M.value
					}, null, 8, T_), [[T, O.taxExemptionReason]])]), t[49] ||= n("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)])) : Y("", !0),
					O.specialTaxCase === "" ? Y("", !0) : (X(), R(U($), {
						key: 1,
						type: "info",
						text: U(E)("rechnungswerk", "Für diesen Steuerfall wird keine Umsatzsteuer berechnet (0 %). Ein entsprechender Hinweis erscheint auf der Rechnung.")
					}, null, 8, ["text"])),
					n("div", E_, [n("label", D_, [n("span", null, G(U(E)("rechnungswerk", "Rundungsausgleich")), 1), Z(n("input", {
						"onUpdate:modelValue": t[27] ||= (e) => O.roundingAdjustmentCents = e,
						class: "rw-input",
						type: "number",
						step: "0.01",
						readonly: M.value,
						placeholder: U(E)("rechnungswerk", "z. B. 0,01 für einen festen Endbetrag")
					}, null, 8, O_), [[T, O.roundingAdjustmentCents]])]), t[50] ||= n("span", {
						class: "rw-field",
						"aria-hidden": "true"
					}, null, -1)]),
					Le.value ? (X(), R(U($), {
						key: 2,
						type: "error",
						text: U(E)("rechnungswerk", "Der Rundungsausgleich muss zwischen -0,99 € und 0,99 € liegen.")
					}, null, 8, ["text"])) : Y("", !0),
					n("div", k_, [n("div", A_, [
						n("div", j_, [n("span", null, G(U(E)("rechnungswerk", "Zwischensumme (netto)")), 1), n("strong", null, G(U(Zu)(Re.value.subtotalCents)), 1)]),
						(X(!0), H(P, null, u(Re.value.taxBreakdown, (e) => (X(), H("div", {
							key: e.rateBp,
							class: "rw-kpi-row rw-kpi-row--muted"
						}, [n("span", null, G(U(E)("rechnungswerk", "USt {rate}", { rate: U(Qu)(e.rateBp) })) + " (" + G(U(Zu)(e.netCents)) + ")", 1), n("span", null, G(U(Zu)(e.taxCents)), 1)]))), 128)),
						Re.value.roundingAdjustmentCents === 0 ? Y("", !0) : (X(), H("div", M_, [n("span", null, G(U(E)("rechnungswerk", "Gesamtbetrag")), 1), n("strong", null, G(U(Zu)(Re.value.subtotalCents + ze.value)), 1)])),
						Re.value.roundingAdjustmentCents === 0 ? Y("", !0) : (X(), H("div", N_, [n("span", null, G(U(E)("rechnungswerk", "Rundungsausgleich")), 1), n("span", null, G(U(Zu)(Re.value.roundingAdjustmentCents)), 1)])),
						n("div", P_, [n("span", null, G(Re.value.roundingAdjustmentCents === 0 ? U(E)("rechnungswerk", "Gesamt (brutto)") : U(E)("rechnungswerk", "Zahlbetrag")), 1), n("strong", null, G(U(Zu)(Re.value.totalCents)), 1)])
					])])
				]),
				d.value ? (X(), H("section", U_, [
					n("h3", null, G(U(E)("rechnungswerk", "Gültigkeit")), 1),
					n("div", W_, [n("label", G_, [n("span", null, G(U(E)("rechnungswerk", "Gültig bis")), 1), Z(n("input", {
						"onUpdate:modelValue": t[34] ||= (e) => O.validUntil = e,
						class: "rw-input",
						type: "date",
						readonly: M.value
					}, null, 8, K_), [[T, O.validUntil]])]), n("label", q_, [n("span", J_, [Z(n("input", {
						"onUpdate:modelValue": t[35] ||= (e) => O.offerFreeform = e,
						type: "checkbox",
						disabled: M.value
					}, null, 8, Y_), [[je, O.offerFreeform]]), V(" " + G(U(E)("rechnungswerk", "Freibleibendes Angebot (unverbindlich)")), 1)])])]),
					n("p", X_, G(U(E)("rechnungswerk", "„Gültig bis“ setzt eine klare Annahmefrist (§ 148 BGB). „Freibleibend“ (§ 145 BGB) kennzeichnet das Angebot als unverbindlich – ein entsprechender Hinweis erscheint auf dem PDF.")), 1)
				])) : (X(), H("section", F_, [
					n("h3", null, G(U(E)("rechnungswerk", "Zahlungsbedingungen")), 1),
					ge.value ? (X(), R(eh, {
						key: 0,
						method: O.paymentMethod,
						"onUpdate:method": t[28] ||= (e) => O.paymentMethod = e,
						mandateId: O.mandateId,
						"onUpdate:mandateId": t[29] ||= (e) => O.mandateId = e,
						paymentTermDays: O.paymentTermDays,
						"onUpdate:paymentTermDays": t[30] ||= (e) => O.paymentTermDays = e,
						discountTerms: O.discountTerms,
						"onUpdate:discountTerms": t[31] ||= (e) => O.discountTerms = e,
						customerId: O.customerId,
						prenoticeDays: U(c).settings?.sepaPrenoticeDays ?? 14,
						readonly: M.value,
						directDebit: y.value?.directDebit ?? null
					}, null, 8, [
						"method",
						"mandateId",
						"paymentTermDays",
						"discountTerms",
						"customerId",
						"prenoticeDays",
						"readonly",
						"directDebit"
					])) : Y("", !0),
					n("div", I_, [
						n("label", L_, [n("span", null, G(U(E)("rechnungswerk", "Zahlungsziel (Tage)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[32] ||= (e) => O.paymentTermDays = e,
							class: "rw-input",
							type: "number",
							min: "0",
							step: "1",
							readonly: M.value
						}, null, 8, R_), [[T, O.paymentTermDays]])]),
						n("label", z_, [n("span", null, G(U(E)("rechnungswerk", "Fällig am")), 1), n("input", {
							class: "rw-input",
							type: "text",
							readonly: "",
							value: be.value || "—"
						}, null, 8, B_)]),
						O.paymentMethod === "sepa_dd" ? Y("", !0) : (X(), H("label", V_, [n("span", null, G(U(E)("rechnungswerk", "Skonto")), 1), Z(n("input", {
							"onUpdate:modelValue": t[33] ||= (e) => O.discountTerms = e,
							class: "rw-input",
							type: "text",
							readonly: M.value,
							placeholder: U(E)("rechnungswerk", "z. B. 2 % bei Zahlung bis\xA0…")
						}, null, 8, H_), [[T, O.discountTerms]])]))
					]),
					xe.value ? (X(), R(U($), {
						key: 1,
						type: "warning",
						text: U(E)("rechnungswerk", "Das Zahlungsziel ist kürzer als die Vorabankündigungsfrist von {days} Tagen. So lässt sich die Lastschrift-Rechnung nicht festschreiben.", { days: U(c).settings?.sepaPrenoticeDays ?? 14 })
					}, null, 8, ["text"])) : Y("", !0)
				])),
				n("section", Z_, [n("div", Q_, [n("h3", null, G(U(E)("rechnungswerk", "Schlusstext")), 1), !M.value && _.value.length > 0 ? (X(), R(U(me), {
					key: 0,
					menuName: U(E)("rechnungswerk", "Vorlage einfügen")
				}, {
					icon: A(() => [L(vo, { size: 18 })]),
					default: A(() => [(X(!0), H(P, null, u(_.value, (e) => (X(), R(U(oe), {
						key: e.id,
						onClick: (t) => te(e)
					}, {
						default: A(() => [V(G(e.label), 1)]),
						_: 2
					}, 1032, ["onClick"]))), 128))]),
					_: 1
				}, 8, ["menuName"])) : Y("", !0)]), n("label", $_, [n("span", null, G(U(E)("rechnungswerk", "Schlusstext / Anmerkungen")), 1), Z(n("textarea", {
					"onUpdate:modelValue": t[36] ||= (e) => O.extraText = e,
					class: "rw-input",
					rows: "3",
					readonly: M.value,
					placeholder: U(E)("rechnungswerk", "Schlusstext – Vorgabe aus den Textbausteinen")
				}, null, 8, e1), [[T, O.extraText]])])]),
				!M.value || ae.value.length > 0 ? (X(), H("section", t1, [
					n("h3", null, G(d.value ? U(E)("rechnungswerk", "Notizen / Hinweise auf dem Angebot") : U(E)("rechnungswerk", "Notizen / Hinweise auf der Rechnung")), 1),
					(X(!0), H(P, null, u(ae.value, (e, t) => (X(), H("div", {
						key: t,
						class: "rw-note-row"
					}, [Z(n("input", {
						"onUpdate:modelValue": (e) => ae.value[t] = e,
						class: "rw-input",
						type: "text",
						readonly: M.value,
						"aria-label": U(E)("rechnungswerk", "Notiz {index}", { index: t + 1 })
					}, null, 8, n1), [[T, ae.value[t]]]), M.value ? Y("", !0) : (X(), R(U(B), {
						key: 0,
						variant: "tertiary",
						"aria-label": U(E)("rechnungswerk", "Notiz entfernen"),
						onClick: (e) => Ke(t)
					}, {
						icon: A(() => [L(Gd, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "onClick"]))]))), 128)),
					M.value ? Y("", !0) : (X(), R(U(B), {
						key: 0,
						variant: "tertiary",
						onClick: Ge
					}, {
						icon: A(() => [L(Hc, { size: 20 })]),
						default: A(() => [V(" " + G(U(E)("rechnungswerk", "Notiz hinzufügen")), 1)]),
						_: 1
					})),
					n("p", r1, G(d.value ? U(E)("rechnungswerk", "Erscheint als Freitext auf dem Angebot – kein strukturiertes Datenfeld.") : U(E)("rechnungswerk", "Erscheint als Freitext auf der Rechnung und in der E-Rechnung (Notiz, BT-22) – kein strukturiertes Datenfeld.")), 1)
				])) : Y("", !0),
				n("section", i1, [n("h3", null, G(U(E)("rechnungswerk", "Anhänge für den Kundenversand")), 1), y.value ? (X(), R(Sm, {
					key: 0,
					kind: d.value ? "quote" : "invoice",
					documentId: y.value.id
				}, null, 8, ["kind", "documentId"])) : (X(), H("p", a1, G(U(E)("rechnungswerk", "Anhänge lassen sich nach dem ersten Speichern hinzufügen.")), 1))]),
				y.value ? (X(), H("section", o1, [n("h3", null, G(U(E)("rechnungswerk", "Verlauf")), 1), L(gh, {
					documentId: y.value.id,
					refreshKey: re.value
				}, null, 8, ["documentId", "refreshKey"])])) : Y("", !0),
				n("div", s1, [M.value ? y.value ? (X(), H(P, { key: 1 }, [
					L(U(B), { onClick: pt }, {
						icon: A(() => [L(Jc, { size: 20 })]),
						default: A(() => [V(" " + G(U(E)("rechnungswerk", "PDF herunterladen")), 1)]),
						_: 1
					}),
					L(U(B), {
						variant: d.value ? "secondary" : "primary",
						disabled: ce.value,
						onClick: t[38] ||= (e) => ue.value = !0
					}, {
						icon: A(() => [L(Zd, { size: 20 })]),
						default: A(() => [V(" " + G(U(E)("rechnungswerk", "An Kunde senden")), 1)]),
						_: 1
					}, 8, ["variant", "disabled"]),
					Ae.value ? (X(), R(U(B), {
						key: 0,
						disabled: le.value,
						onClick: xt
					}, {
						icon: A(() => [L(rf, { size: 20 })]),
						default: A(() => [V(" " + G(U(E)("rechnungswerk", "An DATEV senden")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0),
					y.value.invoiceType === "invoice" && y.value.status === "committed" ? (X(), R(U(B), {
						key: 1,
						variant: "error",
						disabled: w.value,
						onClick: st
					}, {
						default: A(() => [V(G(U(E)("rechnungswerk", "Stornieren")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0),
					d.value ? (X(), H(P, { key: 2 }, [
						ft.value ? (X(), R(U(B), {
							key: 0,
							disabled: w.value,
							onClick: ht
						}, {
							icon: A(() => [L(eu, { size: 20 })]),
							default: A(() => [V(" " + G(U(E)("rechnungswerk", "Annehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0),
						ft.value ? (X(), R(U(B), {
							key: 1,
							disabled: w.value,
							onClick: gt
						}, {
							icon: A(() => [L(ou, { size: 20 })]),
							default: A(() => [V(" " + G(U(E)("rechnungswerk", "Ablehnen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0),
						ut.value ? (X(), R(U(B), {
							key: 2,
							disabled: w.value,
							onClick: lt
						}, {
							icon: A(() => [L(Sf, { size: 20 })]),
							default: A(() => [V(" " + G(U(E)("rechnungswerk", "Revidieren")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0),
						dt.value ? (X(), R(U(B), {
							key: 3,
							variant: "primary",
							disabled: w.value,
							onClick: ct
						}, {
							icon: A(() => [L(gf, { size: 20 })]),
							default: A(() => [V(" " + G(U(E)("rechnungswerk", "In Rechnung übernehmen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0)
					], 64)) : Y("", !0)
				], 64)) : Y("", !0) : (X(), H(P, { key: 0 }, [
					L(U(B), {
						disabled: w.value,
						onClick: t[37] ||= (e) => tt()
					}, {
						default: A(() => [V(G(U(E)("rechnungswerk", "Speichern")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					L(U(B), {
						disabled: w.value,
						onClick: nt
					}, {
						icon: A(() => [L(uf, { size: 20 })]),
						default: A(() => [V(" " + G(U(E)("rechnungswerk", "Vorschau")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					L(U(B), {
						variant: "primary",
						disabled: w.value,
						onClick: at
					}, {
						icon: A(() => [L(es, { size: 20 })]),
						default: A(() => [V(" " + G(U(E)("rechnungswerk", "Festschreiben")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					y.value ? (X(), R(U(B), {
						key: 0,
						variant: "error",
						disabled: w.value,
						onClick: ot
					}, {
						default: A(() => [V(G(U(E)("rechnungswerk", "Löschen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0)
				], 64))]),
				L(zp, {
					open: D.value === "finalize",
					name: d.value ? U(E)("rechnungswerk", "Angebot festschreiben") : U(E)("rechnungswerk", "Rechnung festschreiben"),
					message: Pe.value,
					confirmLabel: U(E)("rechnungswerk", "Festschreiben"),
					onClose: t[39] ||= (e) => D.value = null,
					onConfirm: mt
				}, {
					default: A(() => [Ne.value ? (X(), R(U($), {
						key: 0,
						type: "warning",
						heading: U(E)("rechnungswerk", "Hinweis zur E-Rechnung"),
						text: U(E)("rechnungswerk", "Es ist weder eine USt-IdNr. noch eine Registernummer hinterlegt. Die Rechnung ist steuerlich in Ordnung, Prüfprogramme beim Empfänger melden aber einen Fehler und können sie zurückweisen.")
					}, null, 8, ["heading", "text"])) : Y("", !0)]),
					_: 1
				}, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(zp, {
					open: D.value === "delete",
					name: d.value ? U(E)("rechnungswerk", "Angebot löschen") : U(E)("rechnungswerk", "Entwurf löschen"),
					message: d.value ? U(E)("rechnungswerk", "Diesen Angebots-Entwurf wirklich löschen?") : U(E)("rechnungswerk", "Diesen Entwurf wirklich löschen?"),
					confirmLabel: U(E)("rechnungswerk", "Löschen"),
					destructive: "",
					onClose: t[40] ||= (e) => D.value = null,
					onConfirm: bt
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(zp, {
					open: D.value === "cancel",
					name: U(E)("rechnungswerk", "Rechnung stornieren"),
					message: U(E)("rechnungswerk", "Es wird ein Stornobeleg erstellt und diese Rechnung als storniert markiert. Fortfahren?"),
					confirmLabel: U(E)("rechnungswerk", "Stornorechnung erstellen"),
					destructive: "",
					onClose: t[41] ||= (e) => D.value = null,
					onConfirm: K
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(zp, {
					open: D.value === "convert",
					name: U(E)("rechnungswerk", "In Rechnung übernehmen"),
					message: U(E)("rechnungswerk", "Aus diesem Angebot wird ein neuer Rechnungs-Entwurf mit denselben Positionen erstellt. Das Angebot wird als „übernommen“ markiert. Fortfahren?"),
					confirmLabel: U(E)("rechnungswerk", "Rechnung erstellen"),
					onClose: t[42] ||= (e) => D.value = null,
					onConfirm: _t
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(zp, {
					open: D.value === "revise",
					name: U(E)("rechnungswerk", "Angebot revidieren"),
					message: U(E)("rechnungswerk", "Es wird eine überarbeitbare Kopie als neue Angebots-Revision erstellt. Beim Festschreiben erhält sie eine Revisionsnummer (z. B. AN-…-1) und dieses Angebot wird als „revidiert“ markiert. Fortfahren?"),
					confirmLabel: U(E)("rechnungswerk", "Revision erstellen"),
					onClose: t[43] ||= (e) => D.value = null,
					onConfirm: W
				}, null, 8, [
					"open",
					"name",
					"message",
					"confirmLabel"
				]),
				L(zp, {
					open: D.value === "leave",
					name: U(E)("rechnungswerk", "Ungespeicherte Änderungen"),
					message: U(E)("rechnungswerk", "Deine Änderungen sind noch nicht gespeichert. Wenn du die Seite verlässt, gehen sie verloren."),
					cancelLabel: U(E)("rechnungswerk", "Weiter bearbeiten"),
					confirmLabel: U(E)("rechnungswerk", "Verwerfen"),
					destructive: "",
					onClose: t[44] ||= (e) => $e(!1),
					onConfirm: t[45] ||= (e) => $e(!0)
				}, null, 8, [
					"open",
					"name",
					"message",
					"cancelLabel",
					"confirmLabel"
				]),
				L(Fm, {
					open: ue.value,
					invoice: y.value,
					defaultBody: Fe.value,
					saving: ce.value,
					kind: d.value ? "quote" : "invoice",
					onClose: t[46] ||= (e) => ue.value = !1,
					onSend: yt
				}, null, 8, [
					"open",
					"invoice",
					"defaultBody",
					"saving",
					"kind"
				]),
				L(U(vt), {
					open: de.value,
					name: U(E)("rechnungswerk", "Vorschau (Entwurf)"),
					size: "large",
					"onUpdate:open": rt
				}, {
					default: A(() => [fe.value ? (X(), H("iframe", {
						key: 0,
						src: fe.value,
						class: "preview-frame",
						title: U(E)("rechnungswerk", "Vorschau (Entwurf)")
					}, null, 8, c1)) : Y("", !0)]),
					_: 1
				}, 8, ["open", "name"])
			]);
		};
	}
}), [["__scopeId", "data-v-f109d6f7"]]), u1 = { class: "rw-view" }, d1 = { class: "rw-view__head" }, f1 = { key: 2 }, p1 = { class: "rw-filterbar" }, m1 = ["onClick"], h1 = { class: "rw-chip__n" }, g1 = { class: "rw-table-wrap" }, _1 = { class: "rw-table" }, v1 = { class: "num" }, y1 = ["onClick"], b1 = { class: "rw-status-cell" }, x1 = { class: "rw-qstatus-text" }, S1 = { class: "rw-nowrap" }, C1 = { class: "num" }, w1 = { class: "rw-col-actions" }, T1 = { class: "rw-actions" }, E1 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "QuotesView",
	setup(e) {
		let t = Kr(), r = jh(), i = S(""), a = [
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
		], o = S("all"), s = (e) => e.quoteStatus === "open" || e.quoteStatus === "expired", c = k(() => {
			let e = {
				all: r.quotes.length,
				open: 0,
				accepted: 0,
				rejected: 0,
				converted: 0
			};
			for (let t of r.quotes) s(t) && e.open++, t.quoteStatus === "accepted" && e.accepted++, t.quoteStatus === "rejected" && e.rejected++, t.quoteStatus === "converted" && e.converted++;
			return e;
		}), l = k(() => {
			switch (o.value) {
				case "open": return r.quotes.filter(s);
				case "accepted": return r.quotes.filter((e) => e.quoteStatus === "accepted");
				case "rejected": return r.quotes.filter((e) => e.quoteStatus === "rejected");
				case "converted": return r.quotes.filter((e) => e.quoteStatus === "converted");
				default: return r.quotes;
			}
		}), d = (e) => e.status === "committed" && (e.quoteStatus === "open" || e.quoteStatus === "expired" || e.quoteStatus === "accepted"), f = {
			draft: ol,
			open: wl,
			expired: Il,
			accepted: vl,
			rejected: fl,
			converted: gf,
			superseded: Sf
		}, m = (e) => e ? f[e] ?? ol : ol, h = (e) => e ? E("rechnungswerk", ju[e] ?? e) : "";
		function g(e) {
			return e ? (e.length === 10 ? /* @__PURE__ */ new Date(`${e}T12:00:00`) : new Date(e)).toLocaleDateString() : "—";
		}
		Ht(() => {
			r.fetchAll().catch((e) => {
				i.value = e.message ?? E("rechnungswerk", "Laden fehlgeschlagen");
			});
		});
		function _() {
			t.push({ name: "quote-new" });
		}
		function ee(e) {
			t.push({
				name: "quote-detail",
				params: { id: String(e) }
			});
		}
		function te(e) {
			kh(e);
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
				i.value = e.message ?? E("rechnungswerk", "Übernahme fehlgeschlagen");
			}
		}
		return (e, t) => (X(), H("div", u1, [
			n("div", d1, [n("h2", null, G(U(E)("rechnungswerk", "Angebote")), 1), L(U(B), {
				variant: "primary",
				onClick: _
			}, {
				icon: A(() => [L(Hc, { size: 20 })]),
				default: A(() => [V(" " + G(U(E)("rechnungswerk", "Neues Angebot")), 1)]),
				_: 1
			})]),
			i.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : Y("", !0),
			!U(r).loading && U(r).quotes.length === 0 ? (X(), R(U(j), {
				key: 1,
				name: U(E)("rechnungswerk", "Noch keine Angebote"),
				description: U(E)("rechnungswerk", "Lege dein erstes Angebot an.")
			}, {
				icon: A(() => [L($a, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : U(r).quotes.length > 0 ? (X(), H("div", f1, [n("div", p1, [(X(), H(P, null, u(a, (e) => n("button", {
				key: e.key,
				class: J(["rw-chip", { "rw-chip--active": o.value === e.key }]),
				onClick: (t) => o.value = e.key
			}, [V(G(U(E)("rechnungswerk", e.label)) + " ", 1), n("span", h1, G(c.value[e.key]), 1)], 10, m1)), 64))]), n("div", g1, [n("table", _1, [n("thead", null, [n("tr", null, [
				n("th", null, G(U(E)("rechnungswerk", "Status")), 1),
				n("th", null, G(U(E)("rechnungswerk", "Nummer")), 1),
				n("th", null, G(U(E)("rechnungswerk", "Empfänger")), 1),
				n("th", null, G(U(E)("rechnungswerk", "Datum")), 1),
				n("th", null, G(U(E)("rechnungswerk", "Gültig bis")), 1),
				n("th", v1, G(U(E)("rechnungswerk", "Brutto")), 1),
				t[0] ||= n("th", { class: "rw-col-actions" }, null, -1)
			])]), n("tbody", null, [(X(!0), H(P, null, u(l.value, (e) => (X(), H("tr", {
				key: e.id,
				class: J(["rw-row-clickable", { "rw-row--overdue": e.quoteStatus === "expired" }]),
				onClick: (t) => ee(e.id)
			}, [
				n("td", null, [n("span", b1, [(X(), R(p(m(e.quoteStatus)), {
					size: 20,
					class: J(["rw-sicon", `rw-qsicon--${e.quoteStatus}`]),
					title: h(e.quoteStatus)
				}, null, 8, ["class", "title"])), n("span", x1, G(h(e.quoteStatus)), 1)])]),
				n("td", S1, G(e.number ?? U(E)("rechnungswerk", "(Entwurf)")), 1),
				n("td", null, G(e.recipientName ?? "—"), 1),
				n("td", null, G(g(e.issueDate ?? e.createdAt)), 1),
				n("td", null, [n("span", { class: J({ "rw-amt-overdue": e.quoteStatus === "expired" }) }, G(g(e.validUntil)), 3)]),
				n("td", C1, G(U(Zu)(e.totalCents)), 1),
				n("td", w1, [n("div", T1, [d(e) ? (X(), R(U(B), {
					key: 0,
					variant: "tertiary",
					"aria-label": U(E)("rechnungswerk", "In Rechnung übernehmen"),
					title: U(E)("rechnungswerk", "In Rechnung übernehmen"),
					onClick: F((t) => v(e.id), ["stop"])
				}, {
					icon: A(() => [L(gf, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])) : Y("", !0), e.status === "draft" ? Y("", !0) : (X(), R(U(B), {
					key: 1,
					variant: "tertiary",
					"aria-label": U(E)("rechnungswerk", "PDF herunterladen"),
					title: U(E)("rechnungswerk", "PDF herunterladen"),
					onClick: F((t) => te(e.id), ["stop"])
				}, {
					icon: A(() => [L(Jc, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				]))])])
			], 10, y1))), 128))])])])])) : Y("", !0)
		]));
	}
}), [["__scopeId", "data-v-c26e3d67"]]), D1 = {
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
}, O1 = ["aria-hidden", "aria-label"], k1 = [
	"fill",
	"width",
	"height"
], A1 = { key: 0 };
function j1(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", A1, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z" }, null, -1)], 8, k1))], 16, O1);
}
var M1 = /*#__PURE__*/ Q(D1, [["render", j1]]), N1 = {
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
}, P1 = ["aria-hidden", "aria-label"], F1 = [
	"fill",
	"width",
	"height"
], I1 = { key: 0 };
function L1(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", I1, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" }, null, -1)], 8, F1))], 16, P1);
}
var R1 = /*#__PURE__*/ Q(N1, [["render", L1]]), z1 = {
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
}, B1 = ["aria-hidden", "aria-label"], V1 = [
	"fill",
	"width",
	"height"
], H1 = { key: 0 };
function U1(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", H1, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M14 2H6C4.9 2 4 2.9 4 4V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V8L14 2M15 16L13 20H10L12 16H9V11H15V16M13 9V3.5L18.5 9H13Z" }, null, -1)], 8, V1))], 16, B1);
}
var W1 = /*#__PURE__*/ Q(z1, [["render", U1]]), G1 = {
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
}, K1 = ["aria-hidden", "aria-label"], q1 = [
	"fill",
	"width",
	"height"
], J1 = { key: 0 };
function Y1(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", J1, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19 3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V5C21 3.9 20.1 3 19 3M9.5 11.5C9.5 12.3 8.8 13 8 13H7V15H5.5V9H8C8.8 9 9.5 9.7 9.5 10.5V11.5M14.5 13.5C14.5 14.3 13.8 15 13 15H10.5V9H13C13.8 9 14.5 9.7 14.5 10.5V13.5M18.5 10.5H17V11.5H18.5V13H17V15H15.5V9H18.5V10.5M12 10.5H13V13.5H12V10.5M7 10.5H8V11.5H7V10.5Z" }, null, -1)], 8, q1))], 16, K1);
}
var X1 = /*#__PURE__*/ Q(G1, [["render", Y1]]), Z1 = (e) => "?" + new URLSearchParams({
	from: e.from,
	to: e.to,
	basis: e.basis
}).toString(), Q1 = (e) => zs("/reports" + Z1(e)), $1 = (e, t) => {
	let n = document.createElement("a");
	n.href = Ls(`/reports/${e}`) + Z1(t), n.download = "", n.rel = "noopener", n.style.display = "none", document.body.appendChild(n), n.click(), n.remove();
};
// src/utils/reportPeriod.ts
function e0(e) {
	let t = String(e.getMonth() + 1).padStart(2, "0"), n = String(e.getDate()).padStart(2, "0");
	return `${String(e.getFullYear()).padStart(4, "0")}-${t}-${n}`;
}
function t0(e) {
	let [t, n, r] = e.split("-").map(Number);
	return new Date(t, n - 1, r, 12);
}
function n0(e, t) {
	let n = t.getFullYear(), r = t.getMonth();
	switch (e) {
		case "year": return {
			from: e0(new Date(n, 0, 1, 12)),
			to: e0(new Date(n, 11, 31, 12))
		};
		case "quarter": {
			let e = r - r % 3;
			return {
				from: e0(new Date(n, e, 1, 12)),
				to: e0(new Date(n, e + 3, 0, 12))
			};
		}
		case "month": return {
			from: e0(new Date(n, r, 1, 12)),
			to: e0(new Date(n, r + 1, 0, 12))
		};
		case "week": {
			let e = (t.getDay() + 6) % 7, i = new Date(n, r, t.getDate() - e, 12), a = new Date(i.getFullYear(), i.getMonth(), i.getDate() + 6, 12);
			return {
				from: e0(i),
				to: e0(a)
			};
		}
	}
}
function r0(e, t, n) {
	let r = t0(t.from);
	switch (e) {
		case "year": return n0(e, new Date(r.getFullYear() + n, 0, 1, 12));
		case "quarter": return n0(e, new Date(r.getFullYear(), r.getMonth() + 3 * n, 1, 12));
		case "month": return n0(e, new Date(r.getFullYear(), r.getMonth() + n, 1, 12));
		case "week": return n0(e, new Date(r.getFullYear(), r.getMonth(), r.getDate() + 7 * n, 12));
	}
}
function i0(e) {
	let t = new Date(e.getFullYear(), e.getMonth(), e.getDate() + 3 - (e.getDay() + 6) % 7, 12), n = t.getFullYear(), r = new Date(n, 0, 1, 12), i = Math.round((t.getTime() - r.getTime()) / 864e5);
	return {
		week: Math.floor(i / 7) + 1,
		year: n
	};
}
function a0(e) {
	return Math.floor(e.getMonth() / 3) + 1;
}
// src/views/ReportsView.vue?vue&type=script&setup=true&lang.ts
var o0 = { class: "rw-view" }, s0 = { class: "rw-view__head" }, c0 = { class: "rw-toolbar" }, l0 = ["aria-label"], u0 = ["aria-pressed", "onClick"], d0 = ["aria-label"], f0 = ["aria-pressed", "onClick"], p0 = {
	key: 0,
	class: "rw-toolbar__nav"
}, m0 = ["aria-label"], h0 = ["aria-label"], g0 = {
	key: 1,
	class: "rw-toolbar__nav"
}, _0 = {
	class: "rw-period",
	"aria-live": "polite"
}, v0 = { class: "rw-period__label" }, y0 = { class: "rw-hint" }, b0 = { class: "rw-hint" }, x0 = ["aria-busy"], S0 = { class: "rw-kpi" }, C0 = { class: "rw-kpi__lab" }, w0 = { class: "rw-kpi__num" }, T0 = { class: "rw-kpi" }, E0 = { class: "rw-kpi__lab" }, D0 = { class: "rw-kpi__num" }, O0 = { class: "rw-kpi" }, k0 = { class: "rw-kpi__lab" }, A0 = { class: "rw-kpi__num" }, j0 = { class: "rw-kpi" }, M0 = { class: "rw-kpi__lab" }, N0 = { class: "rw-kpi__num" }, P0 = ["aria-busy"], F0 = { class: "rw-section" }, I0 = { class: "rw-table-wrap" }, L0 = { class: "rw-table" }, R0 = { class: "num" }, z0 = { class: "num" }, B0 = { class: "num" }, V0 = { class: "num" }, H0 = { class: "num" }, U0 = { class: "num" }, W0 = { class: "rw-report-sum" }, G0 = { class: "num" }, K0 = { class: "num" }, q0 = { class: "num" }, J0 = {
	key: 0,
	class: "rw-section"
}, Y0 = { class: "rw-table-wrap" }, X0 = { class: "rw-table" }, Z0 = { class: "num" }, Q0 = { class: "num" }, $0 = { class: "num" }, ev = { class: "num" }, tv = { class: "num" }, nv = { class: "num" }, rv = { class: "num" }, iv = { class: "num" }, av = { class: "rw-section" }, ov = { class: "rw-table-wrap" }, sv = { class: "rw-table" }, cv = { class: "num" }, lv = { class: "num" }, uv = { class: "num" }, dv = ["onClick"], fv = {
	key: 0,
	class: "rw-pill"
}, pv = {
	key: 1,
	class: "rw-pill"
}, mv = {
	key: 0,
	class: "rw-subline"
}, hv = { class: "num" }, gv = { class: "num" }, _v = { class: "num" }, vv = /* @__PURE__ */ W({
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
		}], i = Kr(), a = Vu(), o = S(/* @__PURE__ */ new Date()), s = S("year"), c = S("issue"), l = S(n0("year", o.value)), d = S(l.value.from), p = S(l.value.to), m = S(null), h = S(!1), g = S(""), _ = k(() => s.value === "custom" ? !d.value || !p.value || d.value > p.value ? null : {
			from: d.value,
			to: p.value,
			basis: c.value
		} : {
			...l.value,
			basis: c.value
		}), ee = k(() => s.value === "custom" && !!d.value && !!p.value && d.value > p.value), te = k(() => _.value !== null && !!m.value && m.value.rows.length > 0);
		function v(e) {
			e === "custom" ? s.value !== "custom" && (d.value = l.value.from, p.value = l.value.to) : l.value = n0(e, o.value), s.value = e;
		}
		function ne(e) {
			s.value !== "custom" && (l.value = r0(s.value, l.value, e));
		}
		let y = k(() => s.value === "custom" || l.value.from === n0(s.value, o.value).from), b = (e) => t0(e).toLocaleDateString();
		function re(e) {
			return t0(`${e}-01`).toLocaleDateString(void 0, {
				month: "long",
				year: "numeric"
			});
		}
		let ie = k(() => {
			let e = t0(l.value.from);
			switch (s.value) {
				case "year": return String(e.getFullYear());
				case "quarter": return E("rechnungswerk", "{quarter}. Quartal {year}", {
					quarter: String(a0(e)),
					year: String(e.getFullYear())
				});
				case "month": return re(l.value.from.slice(0, 7));
				case "week": {
					let { week: t, year: n } = i0(e);
					return E("rechnungswerk", "KW {week}/{year}", {
						week: String(t),
						year: String(n)
					});
				}
				default: return "";
			}
		}), ae = k(() => `${b(l.value.from)} – ${b(l.value.to)}`), se = k(() => c.value === "payment" ? E("rechnungswerk", "Was im Zeitraum bezahlt wurde (Ist-Versteuerung, EÜR).") : E("rechnungswerk", "Was im Zeitraum in Rechnung gestellt wurde, Stornos abgezogen.")), C = k(() => c.value === "payment" ? E("rechnungswerk", "In diesem Zeitraum ist keine Rechnung als bezahlt markiert.") : E("rechnungswerk", "In diesem Zeitraum wurde keine Rechnung festgeschrieben.")), w = 0;
		async function ce() {
			let e = _.value;
			if (e === null) return;
			let t = ++w;
			h.value = !0, g.value = "";
			try {
				let n = await Q1(e);
				t === w && (m.value = n);
			} catch (e) {
				t === w && (m.value = null, g.value = e.message ?? E("rechnungswerk", "Laden fehlgeschlagen"));
			} finally {
				t === w && (h.value = !1);
			}
		}
		Ht(async () => {
			try {
				await a.fetch();
			} catch {}
			let e = a.settings?.today;
			e && (o.value = t0(e), s.value !== "custom" && (l.value = n0(s.value, o.value))), x(_, ce), await ce();
		});
		function le(e) {
			_.value !== null && $1(e, _.value);
		}
		function ue(e) {
			i.push({
				name: "invoice-detail",
				params: { id: String(e) }
			});
		}
		return (e, i) => (X(), H("div", o0, [
			n("div", s0, [n("h2", null, G(U(E)("rechnungswerk", "Auswertung")), 1), L(U(me), {
				menuName: U(E)("rechnungswerk", "Exportieren"),
				disabled: !te.value
			}, {
				icon: A(() => [L(Jc, { size: 20 })]),
				default: A(() => [L(U(oe), {
					closeAfterClick: !0,
					onClick: i[0] ||= (e) => le("csv")
				}, {
					icon: A(() => [L(W1, { size: 20 })]),
					default: A(() => [V(" " + G(U(E)("rechnungswerk", "Als CSV")), 1)]),
					_: 1
				}), L(U(oe), {
					closeAfterClick: !0,
					onClick: i[1] ||= (e) => le("pdf")
				}, {
					icon: A(() => [L(X1, { size: 20 })]),
					default: A(() => [V(" " + G(U(E)("rechnungswerk", "Als PDF")), 1)]),
					_: 1
				})]),
				_: 1
			}, 8, ["menuName", "disabled"])]),
			n("div", c0, [
				n("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": U(E)("rechnungswerk", "Zeitraum")
				}, [(X(), H(P, null, u(t, (e) => n("button", {
					key: e.key,
					type: "button",
					class: J(["rw-seg__btn", { active: s.value === e.key }]),
					"aria-pressed": s.value === e.key,
					onClick: (t) => v(e.key)
				}, G(U(E)("rechnungswerk", e.label)), 11, u0)), 64))], 8, l0),
				n("div", {
					class: "rw-seg",
					role: "group",
					"aria-label": U(E)("rechnungswerk", "Grundlage")
				}, [(X(), H(P, null, u(r, (e) => n("button", {
					key: e.key,
					type: "button",
					class: J(["rw-seg__btn", { active: c.value === e.key }]),
					"aria-pressed": c.value === e.key,
					onClick: (t) => c.value = e.key
				}, G(U(E)("rechnungswerk", e.label)), 11, f0)), 64))], 8, d0),
				s.value === "custom" ? (X(), H("div", p0, [
					Z(n("input", {
						"onUpdate:modelValue": i[2] ||= (e) => d.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": U(E)("rechnungswerk", "Von")
					}, null, 8, m0), [[T, d.value]]),
					i[7] ||= n("span", null, "–", -1),
					Z(n("input", {
						"onUpdate:modelValue": i[3] ||= (e) => p.value = e,
						type: "date",
						class: "rw-input rw-report-date",
						"aria-label": U(E)("rechnungswerk", "Bis")
					}, null, 8, h0), [[T, p.value]])
				])) : (X(), H("div", g0, [
					L(U(B), {
						variant: "tertiary",
						"aria-label": U(E)("rechnungswerk", "Vorheriger Zeitraum"),
						title: U(E)("rechnungswerk", "Vorheriger Zeitraum"),
						onClick: i[4] ||= (e) => ne(-1)
					}, {
						icon: A(() => [L(M1, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					n("div", _0, [n("span", v0, G(ie.value), 1), n("span", y0, G(ae.value), 1)]),
					L(U(B), {
						variant: "tertiary",
						"aria-label": U(E)("rechnungswerk", "Nächster Zeitraum"),
						title: U(E)("rechnungswerk", "Nächster Zeitraum"),
						onClick: i[5] ||= (e) => ne(1)
					}, {
						icon: A(() => [L(R1, { size: 20 })]),
						_: 1
					}, 8, ["aria-label", "title"]),
					y.value ? Y("", !0) : (X(), R(U(B), {
						key: 0,
						variant: "tertiary",
						onClick: i[6] ||= (e) => v(s.value)
					}, {
						default: A(() => [V(G(U(E)("rechnungswerk", "Heute")), 1)]),
						_: 1
					}))
				]))
			]),
			n("p", b0, G(se.value), 1),
			c.value === "payment" ? (X(), R(U($), {
				key: 0,
				type: "info",
				text: U(E)("rechnungswerk", "Hier zählen nur Rechnungen, die als bezahlt markiert sind. Ohne gepflegtes Zahldatum fehlt eine Rechnung in dieser Ansicht.")
			}, null, 8, ["text"])) : Y("", !0),
			ee.value ? (X(), R(U($), {
				key: 1,
				type: "warning",
				text: U(E)("rechnungswerk", "Der Beginn des Zeitraums liegt nach seinem Ende.")
			}, null, 8, ["text"])) : Y("", !0),
			g.value ? (X(), R(U($), {
				key: 2,
				type: "error",
				text: g.value
			}, null, 8, ["text"])) : Y("", !0),
			h.value && !m.value ? (X(), R(U(f), {
				key: 3,
				size: 44,
				class: "rw-report-loading"
			})) : Y("", !0),
			m.value ? (X(), H(P, { key: 4 }, [n("div", {
				class: J(["rw-kpis", { "rw-report--stale": h.value || ee.value }]),
				"aria-busy": h.value
			}, [
				n("div", S0, [n("div", C0, G(U(E)("rechnungswerk", "Netto")), 1), n("div", w0, G(U(Zu)(m.value.totals.netCents)), 1)]),
				n("div", T0, [n("div", E0, G(U(E)("rechnungswerk", "USt")), 1), n("div", D0, G(U(Zu)(m.value.totals.taxCents)), 1)]),
				n("div", O0, [n("div", k0, G(U(E)("rechnungswerk", "Brutto")), 1), n("div", A0, G(U(Zu)(m.value.totals.grossCents)), 1)]),
				n("div", j0, [n("div", M0, G(U(E)("rechnungswerk", "Belege")), 1), n("div", N0, G(m.value.totals.count), 1)])
			], 10, x0), m.value.rows.length === 0 ? (X(), R(U(j), {
				key: 0,
				name: U(E)("rechnungswerk", "Keine Belege im Zeitraum."),
				description: C.value
			}, {
				icon: A(() => [L(Ao, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : (X(), H("div", {
				key: 1,
				class: J({ "rw-report--stale": h.value || ee.value }),
				"aria-busy": h.value
			}, [
				n("section", F0, [n("h3", null, G(U(E)("rechnungswerk", "Nach Steuersatz")), 1), n("div", I0, [n("table", L0, [n("thead", null, [n("tr", null, [
					n("th", null, G(U(E)("rechnungswerk", "Steuerfall")), 1),
					n("th", R0, G(U(E)("rechnungswerk", "Netto")), 1),
					n("th", z0, G(U(E)("rechnungswerk", "USt")), 1),
					n("th", B0, G(U(E)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(X(!0), H(P, null, u(m.value.taxGroups, (e) => (X(), H("tr", { key: `${e.category}:${e.rateBp}` }, [
					n("td", null, G(e.label), 1),
					n("td", V0, G(U(Zu)(e.netCents)), 1),
					n("td", H0, G(U(Zu)(e.taxCents)), 1),
					n("td", U0, G(U(Zu)(e.netCents + e.taxCents)), 1)
				]))), 128)), n("tr", W0, [
					n("td", null, G(U(E)("rechnungswerk", "Summe")), 1),
					n("td", G0, G(U(Zu)(m.value.totals.netCents)), 1),
					n("td", K0, G(U(Zu)(m.value.totals.taxCents)), 1),
					n("td", q0, G(U(Zu)(m.value.totals.grossCents)), 1)
				])])])])]),
				m.value.months.length > 1 ? (X(), H("section", J0, [n("h3", null, G(U(E)("rechnungswerk", "Nach Monat")), 1), n("div", Y0, [n("table", X0, [n("thead", null, [n("tr", null, [
					n("th", null, G(U(E)("rechnungswerk", "Monat")), 1),
					n("th", Z0, G(U(E)("rechnungswerk", "Belege")), 1),
					n("th", Q0, G(U(E)("rechnungswerk", "Netto")), 1),
					n("th", $0, G(U(E)("rechnungswerk", "USt")), 1),
					n("th", ev, G(U(E)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(X(!0), H(P, null, u(m.value.months, (e) => (X(), H("tr", { key: e.month }, [
					n("td", null, G(re(e.month)), 1),
					n("td", tv, G(e.count), 1),
					n("td", nv, G(U(Zu)(e.netCents)), 1),
					n("td", rv, G(U(Zu)(e.taxCents)), 1),
					n("td", iv, G(U(Zu)(e.grossCents)), 1)
				]))), 128))])])])])) : Y("", !0),
				n("section", av, [n("h3", null, G(U(E)("rechnungswerk", "Belege")), 1), n("div", ov, [n("table", sv, [n("thead", null, [n("tr", null, [
					n("th", null, G(c.value === "payment" ? U(E)("rechnungswerk", "Zahldatum") : U(E)("rechnungswerk", "Rechnungsdatum")), 1),
					n("th", null, G(U(E)("rechnungswerk", "Nummer")), 1),
					n("th", null, G(U(E)("rechnungswerk", "Empfänger")), 1),
					n("th", cv, G(U(E)("rechnungswerk", "Netto")), 1),
					n("th", lv, G(U(E)("rechnungswerk", "USt")), 1),
					n("th", uv, G(U(E)("rechnungswerk", "Brutto")), 1)
				])]), n("tbody", null, [(X(!0), H(P, null, u(m.value.rows, (e) => (X(), H("tr", {
					key: e.id,
					class: "rw-row-clickable",
					onClick: (t) => ue(e.id)
				}, [
					n("td", null, G(b(e.date)), 1),
					n("td", null, [V(G(e.number) + " ", 1), e.invoiceType === "cancellation" ? (X(), H("span", fv, G(U(E)("rechnungswerk", "Storno")), 1)) : e.status === "cancelled" ? (X(), H("span", pv, G(U(E)("rechnungswerk", "Storniert")), 1)) : Y("", !0)]),
					n("td", null, [V(G(e.recipientName ?? "—") + " ", 1), e.taxLabel ? (X(), H("div", mv, G(e.taxLabel), 1)) : Y("", !0)]),
					n("td", hv, G(U(Zu)(e.netCents)), 1),
					n("td", gv, G(U(Zu)(e.taxCents)), 1),
					n("td", _v, G(U(Zu)(e.grossCents)), 1)
				], 8, dv))), 128))])])])])
			], 10, P0))], 64)) : Y("", !0)
		]));
	}
}), yv = { class: "product-modal" }, bv = { class: "field" }, xv = { class: "field" }, Sv = { class: "field-row" }, Cv = { class: "field" }, wv = ["value"], Tv = { class: "field" }, Ev = { class: "field" }, Dv = ["value"], Ov = { class: "field" }, kv = ["placeholder"], Av = { class: "hint" }, jv = { class: "actions" }, Mv = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "ProductEditModal",
	props: {
		open: { type: Boolean },
		product: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = Vu(), i = e, a = t, o = S(null), s = Ct({
			name: "",
			description: "",
			defaultUnitCode: "C62",
			defaultUnitLabel: "",
			defaultTaxRateBp: 1900
		}), c = S("0,00");
		function l() {
			Gu(c.value) !== null && (c.value = Ju(Yu(c.value)));
		}
		let d = k(() => i.product ? E("rechnungswerk", "Produkt bearbeiten") : E("rechnungswerk", "Produkt anlegen")), f = k(() => s.name.trim() !== "");
		x(() => i.open, (e) => {
			if (!e) return;
			let t = i.product;
			s.name = t?.name ?? "", s.description = t?.description ?? "", s.defaultUnitCode = t?.defaultUnitCode ?? "C62", s.defaultUnitLabel = t?.defaultUnitLabel ?? "", s.defaultTaxRateBp = t?.defaultTaxRateBp ?? 1900, c.value = Ju(t?.defaultPriceE4 ?? 0), mt(() => o.value?.focus());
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
		return (t, i) => e.open ? (X(), R(U(Vt), {
			key: 0,
			name: d.value,
			onKeydown: i[7] ||= C((e) => U(Js)(e, () => t.$emit("close")), ["esc"]),
			onClose: i[8] ||= (e) => t.$emit("close")
		}, {
			default: A(() => [n("div", yv, [
				n("h2", null, G(d.value), 1),
				n("label", bv, [n("span", null, G(U(E)("rechnungswerk", "Name")) + " *", 1), Z(n("input", {
					ref_key: "nameInput",
					ref: o,
					"onUpdate:modelValue": i[0] ||= (e) => s.name = e,
					class: "input",
					type: "text"
				}, null, 512), [[T, s.name]])]),
				n("label", xv, [n("span", null, G(U(E)("rechnungswerk", "Beschreibung")), 1), Z(n("textarea", {
					"onUpdate:modelValue": i[1] ||= (e) => s.description = e,
					class: "input",
					rows: "2"
				}, null, 512), [[T, s.description]])]),
				n("div", Sv, [
					n("label", Cv, [n("span", null, G(U(E)("rechnungswerk", "Einheit")), 1), Z(n("select", {
						"onUpdate:modelValue": i[2] ||= (e) => s.defaultUnitCode = e,
						class: "input"
					}, [(X(!0), H(P, null, u(U(Cu), (e) => (X(), H("option", {
						key: e,
						value: e
					}, G(U(E)("rechnungswerk", U(wu)[e])), 9, wv))), 128))], 512), [[b, s.defaultUnitCode]])]),
					n("label", Tv, [n("span", null, G(U(E)("rechnungswerk", "Standard-Preis (€)")), 1), Z(n("input", {
						"onUpdate:modelValue": i[3] ||= (e) => c.value = e,
						class: "input",
						type: "text",
						inputmode: "decimal",
						onBlur: l
					}, null, 544), [[T, c.value]])]),
					n("label", Ev, [n("span", null, G(U(E)("rechnungswerk", "USt-Satz")), 1), Z(n("select", {
						"onUpdate:modelValue": i[4] ||= (e) => s.defaultTaxRateBp = e,
						class: "input"
					}, [(X(!0), H(P, null, u(U(r).rateOptions(s.defaultTaxRateBp), (e) => (X(), H("option", {
						key: e.rateBp,
						value: e.rateBp
					}, G(U(Qu)(e.rateBp)), 9, Dv))), 128))], 512), [[
						b,
						s.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])
				]),
				n("label", Ov, [
					n("span", null, G(U(E)("rechnungswerk", "Eigene Einheit (optional)")), 1),
					Z(n("input", {
						"onUpdate:modelValue": i[5] ||= (e) => s.defaultUnitLabel = e,
						class: "input",
						type: "text",
						maxlength: "64",
						placeholder: U(E)("rechnungswerk", "z. B. Personen, Sitzung")
					}, null, 8, kv), [[T, s.defaultUnitLabel]]),
					n("span", Av, G(U(E)("rechnungswerk", "Freie Bezeichnung – erscheint auf dem PDF. In der E-Rechnung wird die Einheit generisch (Stück) abgebildet, damit sie gültig bleibt.")), 1)
				]),
				n("div", jv, [L(U(B), { onClick: i[6] ||= (e) => t.$emit("close") }, {
					default: A(() => [V(G(U(E)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(U(B), {
					variant: "primary",
					disabled: e.saving || !f.value,
					onClick: p
				}, {
					default: A(() => [V(G(U(E)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : Y("", !0);
	}
}), [["__scopeId", "data-v-03ba6684"]]), Nv = { class: "rw-view" }, Pv = { class: "rw-view__head" }, Fv = {
	key: 2,
	class: "rw-table-wrap"
}, Iv = { class: "rw-table" }, Lv = { class: "num" }, Rv = { class: "num" }, zv = ["onClick"], Bv = {
	key: 0,
	class: "rw-muted"
}, Vv = { class: "num" }, Hv = { class: "num" }, Uv = { class: "rw-col-actions" }, Wv = { class: "rw-actions" }, Gv = /* @__PURE__ */ W({
	__name: "ProductsView",
	setup(e) {
		let t = Ih(), r = S(!1), i = S(null), a = S(null), o = S(""), s = (e) => wu[e] ?? e;
		function c(e, t) {
			let n = e.message ?? t;
			o.value = n, console.error("[rechnungswerk] products:", e);
		}
		Ht(() => {
			t.fetchAll().catch((e) => c(e, E("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function l() {
			i.value = null, r.value = !0;
		}
		function d(e) {
			i.value = e, r.value = !0;
		}
		async function f(e) {
			o.value = "";
			try {
				i.value ? await t.update(i.value.id, e) : await t.create(e), r.value = !1;
			} catch (e) {
				c(e, E("rechnungswerk", "Speichern fehlgeschlagen"));
			}
		}
		function p(e) {
			a.value = e;
		}
		async function m() {
			let e = a.value;
			if (a.value = null, e) {
				o.value = "";
				try {
					await t.remove(e.id);
				} catch (e) {
					c(e, E("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, c) => (X(), H("div", Nv, [
			n("div", Pv, [n("h2", null, G(U(E)("rechnungswerk", "Produkte")), 1), L(U(B), {
				variant: "primary",
				onClick: l
			}, {
				icon: A(() => [L(Hc, { size: 20 })]),
				default: A(() => [V(" " + G(U(E)("rechnungswerk", "Produkt anlegen")), 1)]),
				_: 1
			})]),
			o.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : Y("", !0),
			!U(t).loading && U(t).products.length === 0 ? (X(), R(U(j), {
				key: 1,
				name: U(E)("rechnungswerk", "Noch keine Produkte"),
				description: U(E)("rechnungswerk", "Pflege wiederkehrende Leistungen, um sie schnell in Rechnungen zu übernehmen.")
			}, {
				icon: A(() => [L(fo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : U(t).products.length > 0 ? (X(), H("div", Fv, [n("table", Iv, [n("thead", null, [n("tr", null, [
				n("th", null, G(U(E)("rechnungswerk", "Name")), 1),
				n("th", null, G(U(E)("rechnungswerk", "Einheit")), 1),
				n("th", Lv, G(U(E)("rechnungswerk", "Preis")), 1),
				n("th", Rv, G(U(E)("rechnungswerk", "USt")), 1),
				c[2] ||= n("th", { class: "num" }, null, -1)
			])]), n("tbody", null, [(X(!0), H(P, null, u(U(t).products, (e) => (X(), H("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => d(e)
			}, [
				n("td", null, [V(G(e.name) + " ", 1), e.description ? (X(), H("div", Bv, G(e.description), 1)) : Y("", !0)]),
				n("td", null, G(e.defaultUnitLabel || U(E)("rechnungswerk", s(e.defaultUnitCode))), 1),
				n("td", Vv, G(U(Xu)(e.defaultPriceE4)), 1),
				n("td", Hv, G(U(Qu)(e.defaultTaxRateBp)), 1),
				n("td", Uv, [n("div", Wv, [L(U(B), {
					variant: "tertiary",
					"aria-label": U(E)("rechnungswerk", "Löschen"),
					title: U(E)("rechnungswerk", "Löschen"),
					onClick: F((t) => p(e), ["stop"])
				}, {
					icon: A(() => [L(Gd, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, zv))), 128))])])])) : Y("", !0),
			L(Mv, {
				open: r.value,
				product: i.value,
				saving: U(t).loading,
				onClose: c[0] ||= (e) => r.value = !1,
				onSave: f
			}, null, 8, [
				"open",
				"product",
				"saving"
			]),
			L(zp, {
				open: a.value !== null,
				name: U(E)("rechnungswerk", "Produkt löschen"),
				message: a.value ? U(E)("rechnungswerk", "„{name}“ wirklich löschen?", { name: a.value.name }) : "",
				confirmLabel: U(E)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: c[1] ||= (e) => a.value = null,
				onConfirm: m
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), Kv = {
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
}, qv = ["aria-hidden", "aria-label"], Jv = [
	"fill",
	"width",
	"height"
], Yv = { key: 0 };
function Xv(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Yv, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z" }, null, -1)], 8, Jv))], 16, qv);
}
var Zv = /*#__PURE__*/ Q(Kv, [["render", Xv]]), Qv = { class: "snippet-modal" }, $v = { class: "field" }, ey = ["placeholder"], ty = { class: "field-row" }, ny = { class: "field" }, ry = ["value"], iy = { class: "field" }, ay = ["value"], oy = { class: "field" }, sy = { class: "hint" }, cy = { class: "actions" }, ly = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "TextSnippetEditModal",
	props: {
		open: { type: Boolean },
		snippet: {},
		saving: { type: Boolean }
	},
	emits: ["close", "save"],
	setup(e, { emit: t }) {
		let r = ["invoice", "quote"], i = ["opening", "closing"], a = e, o = t, s = S(null), c = Ct({
			label: "",
			docType: "invoice",
			slot: "opening",
			content: "",
			isDefault: !1
		}), l = k(() => a.snippet ? E("rechnungswerk", "Textbaustein bearbeiten") : E("rechnungswerk", "Textbaustein anlegen")), d = k(() => c.label.trim() !== "");
		x(() => a.open, (e) => {
			if (!e) return;
			let t = a.snippet;
			c.label = t?.label ?? "", c.docType = t?.docType ?? "invoice", c.slot = t?.slot ?? "opening", c.content = t?.content ?? "", c.isDefault = t?.isDefault ?? !1, mt(() => s.value?.focus());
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
		return (t, a) => e.open ? (X(), R(U(Vt), {
			key: 0,
			name: l.value,
			onKeydown: a[6] ||= C((e) => U(Js)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[7] ||= (e) => t.$emit("close")
		}, {
			default: A(() => [n("div", Qv, [
				n("h2", null, G(l.value), 1),
				n("label", $v, [n("span", null, G(U(E)("rechnungswerk", "Name")) + " *", 1), Z(n("input", {
					ref_key: "nameInput",
					ref: s,
					"onUpdate:modelValue": a[0] ||= (e) => c.label = e,
					class: "input",
					type: "text",
					placeholder: U(E)("rechnungswerk", "z. B. Neukunde, Mahnfreundlich")
				}, null, 8, ey), [[T, c.label]])]),
				n("div", ty, [n("label", ny, [n("span", null, G(U(E)("rechnungswerk", "Dokument")), 1), Z(n("select", {
					"onUpdate:modelValue": a[1] ||= (e) => c.docType = e,
					class: "input"
				}, [(X(), H(P, null, u(r, (e) => n("option", {
					key: e,
					value: e
				}, G(U(E)("rechnungswerk", U(Du)[e])), 9, ry)), 64))], 512), [[b, c.docType]])]), n("label", iy, [n("span", null, G(U(E)("rechnungswerk", "Textbereich")), 1), Z(n("select", {
					"onUpdate:modelValue": a[2] ||= (e) => c.slot = e,
					class: "input"
				}, [(X(), H(P, null, u(i, (e) => n("option", {
					key: e,
					value: e
				}, G(U(E)("rechnungswerk", U(Ou)[e])), 9, ay)), 64))], 512), [[b, c.slot]])])]),
				n("label", oy, [n("span", null, G(U(E)("rechnungswerk", "Text")), 1), Z(n("textarea", {
					"onUpdate:modelValue": a[3] ||= (e) => c.content = e,
					class: "input",
					rows: "6"
				}, null, 512), [[T, c.content]])]),
				L(U(wt), {
					modelValue: c.isDefault,
					"onUpdate:modelValue": a[4] ||= (e) => c.isDefault = e
				}, {
					default: A(() => [V(G(U(E)("rechnungswerk", "Als Standard für neue Dokumente verwenden")), 1)]),
					_: 1
				}, 8, ["modelValue"]),
				n("p", sy, G(U(E)("rechnungswerk", "Der Standard-Baustein füllt neue Dokumente dieses Typs automatisch vor. Je Dokument und Textbereich gibt es genau einen Standard.")), 1),
				n("div", cy, [L(U(B), { onClick: a[5] ||= (e) => t.$emit("close") }, {
					default: A(() => [V(G(U(E)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(U(B), {
					variant: "primary",
					disabled: e.saving || !d.value,
					onClick: f
				}, {
					default: A(() => [V(G(U(E)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : Y("", !0);
	}
}), [["__scopeId", "data-v-b60fbea6"]]), uy = { class: "rw-view" }, dy = { class: "rw-view__head" }, fy = { class: "rw-muted rw-intro" }, py = {
	key: 2,
	class: "rw-snippet-groups"
}, my = { class: "rw-snippet-group__head" }, hy = { class: "rw-table-wrap" }, gy = { class: "rw-table" }, _y = ["onClick"], vy = {
	key: 0,
	class: "rw-muted rw-snippet-content"
}, yy = { class: "rw-snippet-actions" }, by = { class: "rw-actions" }, xy = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "TextSnippetsView",
	setup(e) {
		let t = Hh(), r = ["invoice", "quote"], i = ["opening", "closing"], a = k(() => {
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
		}), o = S(!1), s = S(null), c = S(null), l = S("");
		function d(e, t) {
			let n = e.message ?? t;
			l.value = n, console.error("[rechnungswerk] text-snippets:", e);
		}
		Ht(() => {
			t.fetchAll().catch((e) => d(e, E("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function f() {
			s.value = null, o.value = !0;
		}
		function p(e) {
			s.value = e, o.value = !0;
		}
		async function m(e) {
			if (!e.isDefault) {
				l.value = "";
				try {
					await t.update(e.id, { isDefault: !0 });
				} catch (e) {
					d(e, E("rechnungswerk", "Speichern fehlgeschlagen"));
				}
			}
		}
		async function h(e) {
			l.value = "";
			try {
				s.value ? await t.update(s.value.id, e) : await t.create(e), o.value = !1;
			} catch (e) {
				d(e, E("rechnungswerk", "Speichern fehlgeschlagen"));
			}
		}
		function g(e) {
			c.value = e;
		}
		async function _() {
			let e = c.value;
			if (c.value = null, e) {
				l.value = "";
				try {
					await t.remove(e.id);
				} catch (e) {
					d(e, E("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, r) => (X(), H("div", uy, [
			n("div", dy, [n("h2", null, G(U(E)("rechnungswerk", "Textbausteine")), 1), L(U(B), {
				variant: "primary",
				onClick: f
			}, {
				icon: A(() => [L(Hc, { size: 20 })]),
				default: A(() => [V(" " + G(U(E)("rechnungswerk", "Textbaustein anlegen")), 1)]),
				_: 1
			})]),
			n("p", fy, G(U(E)("rechnungswerk", "Pflege wiederverwendbare Anrede-/Einleitungs- und Schlusstexte – getrennt für Rechnungen und Angebote. Beim Anlegen eines Dokuments füllt der jeweilige Standard-Baustein die Texte vor; weitere Bausteine lassen sich im Editor per Klick einfügen.")), 1),
			l.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: l.value
			}, null, 8, ["text"])) : Y("", !0),
			!U(t).loading && U(t).snippets.length === 0 ? (X(), R(U(j), {
				key: 1,
				name: U(E)("rechnungswerk", "Noch keine Textbausteine"),
				description: U(E)("rechnungswerk", "Lege wiederkehrende Einleitungs- und Schlusstexte an, um sie schnell in Dokumente zu übernehmen.")
			}, {
				icon: A(() => [L(vo, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : U(t).snippets.length > 0 ? (X(), H("div", py, [(X(!0), H(P, null, u(a.value, (e) => (X(), H("section", {
				key: e.key,
				class: "rw-snippet-group"
			}, [n("h3", my, [
				V(G(U(E)("rechnungswerk", U(Du)[e.docType])) + " ", 1),
				r[2] ||= n("span", { class: "rw-snippet-group__sep" }, "–", -1),
				V(" " + G(U(E)("rechnungswerk", U(Ou)[e.slot])), 1)
			]), n("div", hy, [n("table", gy, [n("tbody", null, [(X(!0), H(P, null, u(e.items, (e) => (X(), H("tr", {
				key: e.id,
				class: "rw-row-clickable rw-snippet-row",
				onClick: (t) => p(e)
			}, [n("td", null, [n("strong", null, G(e.label), 1), e.content ? (X(), H("div", vy, G(e.content), 1)) : Y("", !0)]), n("td", yy, [n("div", by, [L(U(B), {
				variant: "tertiary",
				"aria-label": e.isDefault ? U(E)("rechnungswerk", "Standard-Vorlage") : U(E)("rechnungswerk", "Als Standard festlegen"),
				title: e.isDefault ? U(E)("rechnungswerk", "Standard-Vorlage") : U(E)("rechnungswerk", "Als Standard festlegen"),
				onClick: F((t) => m(e), ["stop"])
			}, {
				icon: A(() => [e.isDefault ? (X(), R(As, {
					key: 0,
					size: 20,
					class: "rw-star rw-star--active"
				})) : (X(), R(Zv, {
					key: 1,
					size: 20,
					class: "rw-star"
				}))]),
				_: 2
			}, 1032, [
				"aria-label",
				"title",
				"onClick"
			]), L(U(B), {
				variant: "tertiary",
				"aria-label": U(E)("rechnungswerk", "Löschen"),
				title: U(E)("rechnungswerk", "Löschen"),
				onClick: F((t) => g(e), ["stop"])
			}, {
				icon: A(() => [L(Gd, { size: 20 })]),
				_: 1
			}, 8, [
				"aria-label",
				"title",
				"onClick"
			])])])], 8, _y))), 128))])])])]))), 128))])) : Y("", !0),
			L(ly, {
				open: o.value,
				snippet: s.value,
				saving: U(t).loading,
				onClose: r[0] ||= (e) => o.value = !1,
				onSave: h
			}, null, 8, [
				"open",
				"snippet",
				"saving"
			]),
			L(zp, {
				open: c.value !== null,
				name: U(E)("rechnungswerk", "Textbaustein löschen"),
				message: c.value ? U(E)("rechnungswerk", "„{name}“ wirklich löschen?", { name: c.value.label }) : "",
				confirmLabel: U(E)("rechnungswerk", "Löschen"),
				destructive: "",
				onClose: r[1] ||= (e) => c.value = null,
				onConfirm: _
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-c438c8e2"]]), Sy = {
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
}, Cy = ["aria-hidden", "aria-label"], wy = [
	"fill",
	"width",
	"height"
], Ty = { key: 0 };
function Ey(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Ty, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M18 16H14V18H18V20L21 17L18 14V16M11 4C8.8 4 7 5.8 7 8S8.8 12 11 12 15 10.2 15 8 13.2 4 11 4M11 14C6.6 14 3 15.8 3 18V20H12.5C12.2 19.2 12 18.4 12 17.5C12 16.3 12.3 15.2 12.9 14.1C12.3 14.1 11.7 14 11 14" }, null, -1)], 8, wy))], 16, Cy);
}
var Dy = /*#__PURE__*/ Q(Sy, [["render", Ey]]), Oy = { class: "rw-mandates" }, ky = {
	key: 1,
	class: "rw-mandates__wrap"
}, Ay = { class: "rw-mandates__table" }, jy = { class: "rw-mandates__muted" }, My = { class: "rw-mandates__iban" }, Ny = {
	key: 2,
	class: "rw-mandates__muted"
}, Py = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "CustomerMandates",
	props: { customerId: {} },
	setup(e) {
		let t = e, r = S([]), i = S(!1), a = S(!1), o = S(""), s = S(null);
		function c(e) {
			return e === "B2B" ? E("rechnungswerk", "Firmenlastschrift") : E("rechnungswerk", "Basislastschrift");
		}
		function l(e) {
			return e === "revoked" ? E("rechnungswerk", "Widerrufen") : e === "expired" ? E("rechnungswerk", "Abgelaufen") : E("rechnungswerk", "Aktiv");
		}
		function d(e) {
			let [t, n, r] = e.split("-").map(Number);
			return new Date(t, n - 1, r).toLocaleDateString();
		}
		async function f() {
			try {
				r.value = await Im(t.customerId), o.value = "";
			} catch (e) {
				o.value = e.message ?? E("rechnungswerk", "Mandate konnten nicht geladen werden.");
			} finally {
				i.value = !0;
			}
		}
		async function p() {
			let e = s.value;
			if (s.value = null, e !== null) {
				a.value = !0;
				try {
					await Rm(e.id), await f();
				} catch (e) {
					o.value = e.message ?? E("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					a.value = !1;
				}
			}
		}
		return x(() => t.customerId, f), Ht(f), (e, t) => (X(), H("div", Oy, [
			o.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : Y("", !0),
			r.value.length > 0 ? (X(), H("div", ky, [n("table", Ay, [n("thead", null, [n("tr", null, [
				n("th", null, G(U(E)("rechnungswerk", "Referenz")), 1),
				n("th", null, G(U(E)("rechnungswerk", "Art")), 1),
				n("th", null, G(U(E)("rechnungswerk", "Konto")), 1),
				n("th", null, G(U(E)("rechnungswerk", "Unterschrift")), 1),
				n("th", null, G(U(E)("rechnungswerk", "Status")), 1)
			])]), n("tbody", null, [(X(!0), H(P, null, u(r.value, (e) => (X(), H("tr", {
				key: e.id,
				class: J({ "rw-mandates__row--inactive": e.status !== "active" })
			}, [
				n("td", null, G(e.reference), 1),
				n("td", null, [V(G(c(e.scheme)) + " ", 1), n("div", jy, G(e.recurring ? U(E)("rechnungswerk", "wiederkehrend") : U(E)("rechnungswerk", "einmalig")), 1)]),
				n("td", null, [V(G(e.accountHolder) + " ", 1), n("div", My, G(e.ibanMasked), 1)]),
				n("td", null, G(d(e.signedAt)), 1),
				n("td", null, [V(G(l(e.status)) + " ", 1), e.status === "revoked" ? Y("", !0) : (X(), R(U(B), {
					key: 0,
					variant: "tertiary",
					disabled: a.value,
					onClick: (t) => s.value = e
				}, {
					default: A(() => [V(G(U(E)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"]))])
			], 2))), 128))])])])) : i.value ? (X(), H("p", Ny, G(U(E)("rechnungswerk", "Für diesen Kunden sind keine SEPA-Mandate hinterlegt.")), 1)) : Y("", !0),
			L(zp, {
				open: s.value !== null,
				name: U(E)("rechnungswerk", "Mandat widerrufen"),
				message: s.value ? U(E)("rechnungswerk", "Mandat {reference} widerrufen? Danach wird darüber nichts mehr eingezogen. Ein Widerruf lässt sich nicht rückgängig machen.", { reference: s.value.reference }) : "",
				confirmLabel: U(E)("rechnungswerk", "Widerrufen"),
				destructive: "",
				onClose: t[0] ||= (e) => s.value = null,
				onConfirm: p
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-21d28036"]]), Fy = { class: "customer-modal" }, Iy = { class: "form-section" }, Ly = { class: "row" }, Ry = { class: "field" }, zy = { class: "field" }, By = { class: "row" }, Vy = { class: "field" }, Hy = { class: "field" }, Uy = { class: "hint" }, Wy = { class: "form-section" }, Gy = { class: "field" }, Ky = ["placeholder"], qy = { class: "hint" }, Jy = { class: "field" }, Yy = { class: "row" }, Xy = { class: "field" }, Zy = { class: "field" }, Qy = { class: "row" }, $y = { class: "field" }, e2 = { class: "form-section" }, t2 = { class: "row" }, n2 = { class: "field" }, r2 = { class: "field" }, i2 = { class: "field" }, a2 = { class: "form-section" }, o2 = { class: "field" }, s2 = { class: "row" }, c2 = { class: "field" }, l2 = { class: "field" }, u2 = { class: "field" }, d2 = {
	key: 0,
	class: "form-section"
}, f2 = { class: "hint" }, p2 = { class: "form-section" }, m2 = { class: "row" }, h2 = { class: "field" }, g2 = { class: "field" }, _2 = { value: "" }, v2 = ["value"], y2 = { class: "field" }, b2 = { class: "actions" }, x2 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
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
		let r = Vu(), i = zm(), a = e, o = t, s = S(null), c = () => ({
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
		}), l = Ct(c()), d = S(""), f = S(""), p = k(() => a.customer ? E("rechnungswerk", "Kunde bearbeiten") : E("rechnungswerk", "Kunde anlegen")), m = k(() => {
			let e = l.customerNumber.trim().toLowerCase();
			return e !== "" && (a.takenNumbers ?? []).includes(e);
		}), h = k(() => l.customerNumber.trim() !== "" && l.name.trim() !== "" && !m.value);
		x(() => a.open, (e) => {
			if (!e) return;
			let t = a.customer;
			Object.assign(l, c()), t ? (l.customerNumber = t.customerNumber ?? "", l.name = t.name ?? "", l.vatId = t.vatId ?? "", l.supplierNumber = t.supplierNumber ?? "", l.addressAddition = t.addressAddition ?? "", l.address = t.address ?? "", l.postalCode = t.postalCode ?? "", l.city = t.city ?? "", l.country = t.country ?? "DE", l.contactPerson = t.contactPerson ?? "", l.phone = t.phone ?? "", l.email = t.email ?? "", l.bankAccountHolder = t.bankAccountHolder ?? "", l.iban = t.iban ?? "", l.bic = t.bic ?? "", l.bankName = t.bankName ?? "", l.note = t.note ?? "", d.value = t.defaultPaymentTermDays == null ? "" : String(t.defaultPaymentTermDays), f.value = t.defaultTaxRateBp == null ? "" : String(t.defaultTaxRateBp)) : a.prefill && Object.assign(l, {
				...c(),
				...g(a.prefill)
			}), mt(() => s.value?.focus());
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
		function ee() {
			h.value && o("save", {
				customerNumber: l.customerNumber.trim(),
				name: l.name.trim(),
				vatId: _(l.vatId),
				supplierNumber: _(l.supplierNumber),
				addressAddition: _(l.addressAddition),
				address: _(l.address),
				postalCode: _(l.postalCode),
				city: _(l.city),
				country: l.country.trim() === "" ? "DE" : l.country.trim().toUpperCase(),
				contactPerson: _(l.contactPerson),
				phone: _(l.phone),
				email: _(l.email),
				bankAccountHolder: _(l.bankAccountHolder),
				iban: _(l.iban),
				bic: _(l.bic),
				bankName: _(l.bankName),
				defaultPaymentTermDays: String(d.value).trim() === "" ? null : Math.max(0, Number(d.value)),
				defaultTaxRateBp: f.value === "" ? null : Number(f.value),
				note: _(l.note)
			});
		}
		return (t, a) => e.open ? (X(), R(U(Vt), {
			key: 0,
			name: p.value,
			onKeydown: a[20] ||= C((e) => U(Js)(e, () => t.$emit("close")), ["esc"]),
			onClose: a[21] ||= (e) => t.$emit("close")
		}, {
			default: A(() => [n("div", Fy, [
				n("h2", null, G(p.value), 1),
				n("div", Iy, [
					n("h3", null, G(U(E)("rechnungswerk", "Stammdaten")), 1),
					n("div", Ly, [n("label", Ry, [n("span", null, G(U(E)("rechnungswerk", "Kundennr.")) + " *", 1), Z(n("input", {
						ref_key: "numberInput",
						ref: s,
						"onUpdate:modelValue": a[0] ||= (e) => l.customerNumber = e,
						class: "input",
						type: "text"
					}, null, 512), [[T, l.customerNumber]])]), n("label", zy, [n("span", null, G(U(E)("rechnungswerk", "Name / Firma")) + " *", 1), Z(n("input", {
						"onUpdate:modelValue": a[1] ||= (e) => l.name = e,
						class: "input",
						type: "text"
					}, null, 512), [[T, l.name]])])]),
					m.value ? (X(), R(U($), {
						key: 0,
						type: "error",
						text: U(E)("rechnungswerk", "Die Kundennummer {number} ist bereits vergeben. Bitte eine andere wählen.", { number: l.customerNumber.trim() })
					}, null, 8, ["text"])) : Y("", !0),
					n("div", By, [n("label", Vy, [n("span", null, G(U(E)("rechnungswerk", "USt-IdNr.")), 1), Z(n("input", {
						"onUpdate:modelValue": a[2] ||= (e) => l.vatId = e,
						class: "input",
						type: "text"
					}, null, 512), [[T, l.vatId]])]), n("label", Hy, [
						n("span", null, G(U(E)("rechnungswerk", "Lieferantennummer")), 1),
						Z(n("input", {
							"onUpdate:modelValue": a[3] ||= (e) => l.supplierNumber = e,
							class: "input",
							type: "text"
						}, null, 512), [[T, l.supplierNumber]]),
						n("span", Uy, G(U(E)("rechnungswerk", "Die Nummer, unter der dieser Kunde uns als Lieferanten führt. Erscheint auf Rechnung und Angebot und in der E-Rechnung.")), 1)
					])])
				]),
				n("div", Wy, [
					n("h3", null, G(U(E)("rechnungswerk", "Anschrift")), 1),
					n("label", Gy, [
						n("span", null, G(U(E)("rechnungswerk", "Adresszusatz")), 1),
						Z(n("input", {
							"onUpdate:modelValue": a[4] ||= (e) => l.addressAddition = e,
							class: "input",
							type: "text",
							placeholder: U(E)("rechnungswerk", "z. Hd. Frau Meyer, Gebäude B, c/o\xA0…")
						}, null, 8, Ky), [[T, l.addressAddition]]),
						n("span", qy, G(U(E)("rechnungswerk", "Erscheint im Beleg direkt unter dem Firmennamen. Hier kann auch „z. Hd. Frau Meyer“ stehen — der Ansprechpartner erscheint nur in der E-Rechnung, nicht in der Anschrift.")), 1)
					]),
					n("label", Jy, [n("span", null, G(U(E)("rechnungswerk", "Straße & Hausnummer")), 1), Z(n("input", {
						"onUpdate:modelValue": a[5] ||= (e) => l.address = e,
						class: "input",
						type: "text"
					}, null, 512), [[T, l.address]])]),
					n("div", Yy, [n("label", Xy, [n("span", null, G(U(E)("rechnungswerk", "PLZ")), 1), Z(n("input", {
						"onUpdate:modelValue": a[6] ||= (e) => l.postalCode = e,
						class: "input",
						type: "text"
					}, null, 512), [[T, l.postalCode]])]), n("label", Zy, [n("span", null, G(U(E)("rechnungswerk", "Ort")), 1), Z(n("input", {
						"onUpdate:modelValue": a[7] ||= (e) => l.city = e,
						class: "input",
						type: "text"
					}, null, 512), [[T, l.city]])])]),
					n("div", Qy, [n("label", $y, [n("span", null, G(U(E)("rechnungswerk", "Land")), 1), L(If, {
						modelValue: l.country,
						"onUpdate:modelValue": a[8] ||= (e) => l.country = e,
						selectClass: "input"
					}, null, 8, ["modelValue"])])])
				]),
				n("div", e2, [
					n("h3", null, G(U(E)("rechnungswerk", "Ansprechpartner & Kontakt")), 1),
					n("div", t2, [n("label", n2, [n("span", null, G(U(E)("rechnungswerk", "Ansprechpartner")), 1), Z(n("input", {
						"onUpdate:modelValue": a[9] ||= (e) => l.contactPerson = e,
						class: "input",
						type: "text"
					}, null, 512), [[T, l.contactPerson]])]), n("label", r2, [n("span", null, G(U(E)("rechnungswerk", "Telefon")), 1), Z(n("input", {
						"onUpdate:modelValue": a[10] ||= (e) => l.phone = e,
						class: "input",
						type: "text"
					}, null, 512), [[T, l.phone]])])]),
					n("label", i2, [n("span", null, G(U(E)("rechnungswerk", "E-Mail (für Rechnungsversand)")), 1), Z(n("input", {
						"onUpdate:modelValue": a[11] ||= (e) => l.email = e,
						class: "input",
						type: "email"
					}, null, 512), [[T, l.email]])])
				]),
				n("div", a2, [
					n("h3", null, G(U(E)("rechnungswerk", "Bankverbindung")), 1),
					n("label", o2, [n("span", null, G(U(E)("rechnungswerk", "Kontoinhaber")), 1), Z(n("input", {
						"onUpdate:modelValue": a[12] ||= (e) => l.bankAccountHolder = e,
						class: "input",
						type: "text"
					}, null, 512), [[T, l.bankAccountHolder]])]),
					n("div", s2, [n("label", c2, [n("span", null, G(U(E)("rechnungswerk", "IBAN")), 1), Z(n("input", {
						"onUpdate:modelValue": a[13] ||= (e) => l.iban = e,
						class: "input",
						type: "text"
					}, null, 512), [[T, l.iban]])]), n("label", l2, [n("span", null, G(U(E)("rechnungswerk", "BIC")), 1), Z(n("input", {
						"onUpdate:modelValue": a[14] ||= (e) => l.bic = e,
						class: "input",
						type: "text"
					}, null, 512), [[T, l.bic]])])]),
					n("label", u2, [n("span", null, G(U(E)("rechnungswerk", "Bank")), 1), Z(n("input", {
						"onUpdate:modelValue": a[15] ||= (e) => l.bankName = e,
						class: "input",
						type: "text"
					}, null, 512), [[T, l.bankName]])])
				]),
				e.customer && U(i) ? (X(), H("div", d2, [
					n("h3", null, G(U(E)("rechnungswerk", "SEPA-Mandate")), 1),
					n("p", f2, G(U(E)("rechnungswerk", "Mandate kommen über die Schnittstelle herein. Hier lassen sie sich ansehen und widerrufen.")), 1),
					L(Py, { customerId: e.customer.id }, null, 8, ["customerId"])
				])) : Y("", !0),
				n("div", p2, [
					n("h3", null, G(U(E)("rechnungswerk", "Vorgaben für neue Rechnungen")), 1),
					n("div", m2, [n("label", h2, [n("span", null, G(U(E)("rechnungswerk", "Zahlungsziel (Tage)")), 1), Z(n("input", {
						"onUpdate:modelValue": a[16] ||= (e) => d.value = e,
						class: "input",
						type: "number",
						min: "0",
						inputmode: "numeric"
					}, null, 512), [[T, d.value]])]), n("label", g2, [n("span", null, G(U(E)("rechnungswerk", "Standard-Steuersatz")), 1), Z(n("select", {
						"onUpdate:modelValue": a[17] ||= (e) => f.value = e,
						class: "input"
					}, [n("option", _2, G(U(E)("rechnungswerk", "— keine Vorgabe —")), 1), (X(!0), H(P, null, u(U(r).rateOptions(f.value === "" ? null : Number(f.value)), (e) => (X(), H("option", {
						key: e.rateBp,
						value: String(e.rateBp)
					}, G(U(Qu)(e.rateBp)), 9, v2))), 128))], 512), [[b, f.value]])])]),
					n("label", y2, [n("span", null, G(U(E)("rechnungswerk", "Notiz (intern, nicht auf der Rechnung)")), 1), Z(n("textarea", {
						"onUpdate:modelValue": a[18] ||= (e) => l.note = e,
						class: "input",
						rows: "2"
					}, null, 512), [[T, l.note]])])
				]),
				n("div", b2, [L(U(B), { onClick: a[19] ||= (e) => t.$emit("close") }, {
					default: A(() => [V(G(U(E)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}), L(U(B), {
					variant: "primary",
					disabled: e.saving || !h.value,
					onClick: ee
				}, {
					default: A(() => [V(G(U(E)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])])
			])]),
			_: 1
		}, 8, ["name"])) : Y("", !0);
	}
}), [["__scopeId", "data-v-d575a713"]]), S2 = { class: "rw-view" }, C2 = { class: "rw-view__head" }, w2 = { class: "rw-view__actions" }, T2 = {
	key: 2,
	class: "rw-table-wrap"
}, E2 = { class: "rw-table" }, D2 = ["onClick"], O2 = { class: "rw-muted" }, k2 = {
	key: 0,
	class: "rw-muted"
}, A2 = { class: "rw-col-actions" }, j2 = { class: "rw-actions" }, M2 = { class: "rw-import" }, N2 = { class: "rw-muted" }, P2 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "CustomersView",
	setup(e) {
		let t = Vf(), r = S(!1), i = S(null), a = S(null), o = S(null), s = S(!1), c = S(""), l = S(""), d = S(!1), f = k(() => t.customers.filter((e) => e.id !== i.value?.id).map((e) => e.customerNumber.trim().toLowerCase()));
		function p(e, t) {
			l.value = e.message ?? t, console.error("[rechnungswerk] customers:", e);
		}
		Ht(() => {
			t.fetchAll().catch((e) => p(e, E("rechnungswerk", "Laden fehlgeschlagen")));
		});
		function m() {
			i.value = null, a.value = null, r.value = !0;
		}
		function h(e) {
			i.value = e, a.value = null, r.value = !0;
		}
		function g() {
			c.value = "", s.value = !0;
		}
		function _(e) {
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
		async function ee(e) {
			l.value = "", d.value = !0;
			try {
				i.value ? await t.update(i.value.id, e) : await t.create(e), r.value = !1, a.value = null;
			} catch (e) {
				p(e, E("rechnungswerk", "Speichern fehlgeschlagen"));
			} finally {
				d.value = !1;
			}
		}
		function te(e) {
			o.value = e;
		}
		async function v() {
			let e = o.value;
			if (o.value = null, e) {
				l.value = "";
				try {
					await t.remove(e.id);
				} catch (e) {
					p(e, E("rechnungswerk", "Löschen fehlgeschlagen"));
				}
			}
		}
		return (e, p) => (X(), H("div", S2, [
			n("div", C2, [n("h2", null, G(U(E)("rechnungswerk", "Kunden")), 1), n("div", w2, [L(U(B), { onClick: g }, {
				icon: A(() => [L(Dy, { size: 20 })]),
				default: A(() => [V(" " + G(U(E)("rechnungswerk", "Aus Kontakten importieren")), 1)]),
				_: 1
			}), L(U(B), {
				variant: "primary",
				onClick: m
			}, {
				icon: A(() => [L(Hc, { size: 20 })]),
				default: A(() => [V(" " + G(U(E)("rechnungswerk", "Neuer Kunde")), 1)]),
				_: 1
			})])]),
			l.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: l.value
			}, null, 8, ["text"])) : Y("", !0),
			!U(t).loading && U(t).customers.length === 0 ? (X(), R(U(j), {
				key: 1,
				name: U(E)("rechnungswerk", "Noch keine Kunden"),
				description: U(E)("rechnungswerk", "Lege Kunden an oder übernimm sie aus deinen Nextcloud-Kontakten, um sie schnell in Rechnungen auszuwählen.")
			}, {
				icon: A(() => [L(ao, { size: 20 })]),
				_: 1
			}, 8, ["name", "description"])) : U(t).customers.length > 0 ? (X(), H("div", T2, [n("table", E2, [n("thead", null, [n("tr", null, [
				n("th", null, G(U(E)("rechnungswerk", "Kundennr.")), 1),
				n("th", null, G(U(E)("rechnungswerk", "Kunde")), 1),
				n("th", null, G(U(E)("rechnungswerk", "Ort")), 1),
				p[5] ||= n("th", { class: "num" }, null, -1)
			])]), n("tbody", null, [(X(!0), H(P, null, u(U(t).customers, (e) => (X(), H("tr", {
				key: e.id,
				class: "rw-row-clickable",
				onClick: (t) => h(e)
			}, [
				n("td", O2, G(e.customerNumber), 1),
				n("td", null, [V(G(e.name) + " ", 1), e.contactPerson || e.vatId ? (X(), H("div", k2, G([e.contactPerson, e.vatId].filter(Boolean).join(" · ")), 1)) : Y("", !0)]),
				n("td", null, G([e.postalCode, e.city].filter(Boolean).join(" ")), 1),
				n("td", A2, [n("div", j2, [L(U(B), {
					variant: "tertiary",
					"aria-label": U(E)("rechnungswerk", "Löschen"),
					title: U(E)("rechnungswerk", "Löschen"),
					onClick: F((t) => te(e), ["stop"])
				}, {
					icon: A(() => [L(Gd, { size: 20 })]),
					_: 1
				}, 8, [
					"aria-label",
					"title",
					"onClick"
				])])])
			], 8, D2))), 128))])])])) : Y("", !0),
			L(x2, {
				open: r.value,
				customer: i.value,
				saving: d.value,
				takenNumbers: f.value,
				prefill: a.value,
				onClose: p[0] ||= (e) => r.value = !1,
				onSave: ee
			}, null, 8, [
				"open",
				"customer",
				"saving",
				"takenNumbers",
				"prefill"
			]),
			s.value ? (X(), R(U(Vt), {
				key: 3,
				name: U(E)("rechnungswerk", "Aus Nextcloud-Kontakten übernehmen"),
				onKeydown: p[2] ||= C((e) => U(Js)(e, () => s.value = !1), ["esc"]),
				onClose: p[3] ||= (e) => s.value = !1
			}, {
				default: A(() => [n("div", M2, [n("p", N2, G(U(E)("rechnungswerk", "Einmaliger Import als Kopie – danach ist der Kunde unabhängig in RechnungsWerk. Kein automatischer Abgleich.")), 1), L(Af, {
					modelValue: c.value,
					"onUpdate:modelValue": p[1] ||= (e) => c.value = e,
					onSelect: _
				}, null, 8, ["modelValue"])])]),
				_: 1
			}, 8, ["name"])) : Y("", !0),
			L(zp, {
				open: o.value !== null,
				name: U(E)("rechnungswerk", "Kunde löschen"),
				message: o.value ? U(E)("rechnungswerk", "„{name}“ wirklich löschen?", { name: o.value.name }) : "",
				confirmLabel: U(E)("rechnungswerk", "Löschen"),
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
}), [["__scopeId", "data-v-1eff74a5"]]), F2 = {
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
}, I2 = ["aria-hidden", "aria-label"], L2 = [
	"fill",
	"width",
	"height"
], R2 = { key: 0 };
function z2(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", R2, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M15,9H5V5H15M12,19A3,3 0 0,1 9,16A3,3 0 0,1 12,13A3,3 0 0,1 15,16A3,3 0 0,1 12,19M17,3H5C3.89,3 3,3.9 3,5V19A2,2 0 0,0 5,21H19A2,2 0 0,0 21,19V7L17,3Z" }, null, -1)], 8, L2))], 16, I2);
}
var B2 = /*#__PURE__*/ Q(F2, [["render", z2]]), V2 = {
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
}, H2 = ["aria-hidden", "aria-label"], U2 = [
	"fill",
	"width",
	"height"
], W2 = { key: 0 };
function G2(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", W2, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,4A4,4 0 0,1 16,8A4,4 0 0,1 12,12A4,4 0 0,1 8,8A4,4 0 0,1 12,4M12,14C16.42,14 20,15.79 20,18V20H4V18C4,15.79 7.58,14 12,14Z" }, null, -1)], 8, U2))], 16, H2);
}
var K2 = /*#__PURE__*/ Q(V2, [["render", G2]]), q2 = {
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
}, J2 = ["aria-hidden", "aria-label"], Y2 = [
	"fill",
	"width",
	"height"
], X2 = { key: 0 };
function Z2(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", X2, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M2,3H22C23.05,3 24,3.95 24,5V19C24,20.05 23.05,21 22,21H2C0.95,21 0,20.05 0,19V5C0,3.95 0.95,3 2,3M14,6V7H22V6H14M14,8V9H21.5L22,9V8H14M14,10V11H21V10H14M8,13.91C6,13.91 2,15 2,17V18H14V17C14,15 10,13.91 8,13.91M8,6A3,3 0 0,0 5,9A3,3 0 0,0 8,12A3,3 0 0,0 11,9A3,3 0 0,0 8,6Z" }, null, -1)], 8, Y2))], 16, J2);
}
var Q2 = /*#__PURE__*/ Q(q2, [["render", Z2]]), $2 = {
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
}, e4 = ["aria-hidden", "aria-label"], t4 = [
	"fill",
	"width",
	"height"
], n4 = { key: 0 };
function r4(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", n4, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M17.5 15.5C17.5 16.61 16.61 17.5 15.5 17.5S13.5 16.61 13.5 15.5 14.4 13.5 15.5 13.5 17.5 14.4 17.5 15.5M8.5 13.5C7.4 13.5 6.5 14.4 6.5 15.5S7.4 17.5 8.5 17.5 10.5 16.61 10.5 15.5 9.61 13.5 8.5 13.5M23 15V18C23 18.55 22.55 19 22 19H21V20C21 21.11 20.11 22 19 22H5C3.9 22 3 21.11 3 20V19H2C1.45 19 1 18.55 1 18V15C1 14.45 1.45 14 2 14H3C3 10.13 6.13 7 10 7H11V5.73C10.4 5.39 10 4.74 10 4C10 2.9 10.9 2 12 2S14 2.9 14 4C14 4.74 13.6 5.39 13 5.73V7H14C17.87 7 21 10.13 21 14H22C22.55 14 23 14.45 23 15M21 16H19V14C19 11.24 16.76 9 14 9H10C7.24 9 5 11.24 5 14V16H3V17H5V20H19V17H21V16Z" }, null, -1)], 8, t4))], 16, e4);
}
var i4 = /*#__PURE__*/ Q($2, [["render", r4]]), a4 = ["aria-label"], o4 = { class: "rw-subnav__group" }, s4 = ["aria-current", "onClick"], c4 = /* @__PURE__ */ W({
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
			"aria-label": e.ariaLabel || U(E)("rechnungswerk", "Bereiche")
		}, [(X(!0), H(P, null, u(e.groups, (t) => (X(), H(P, { key: t.label }, [n("div", o4, G(t.label), 1), (X(!0), H(P, null, u(t.items, (t) => (X(), H("button", {
			key: t.key,
			type: "button",
			class: J(["rw-subnav__item", { "rw-subnav__item--active": e.modelValue === t.key }]),
			"aria-current": e.modelValue === t.key ? "page" : void 0,
			onClick: (e) => r("update:modelValue", t.key)
		}, [(X(), R(p(t.icon), { size: 18 })), V(" " + G(t.label), 1)], 10, s4))), 128))], 64))), 128))], 8, a4));
	}
}), l4 = class extends Error {
	constructor() {
		super(E("rechnungswerk", "Die Passwortbestätigung wurde abgebrochen.")), this.name = "PasswordConfirmationCancelled";
	}
};
async function u4() {
	let e = globalThis.OC?.PasswordConfirmation;
	e?.requirePasswordConfirmation !== void 0 && await new Promise((t, n) => {
		e.requirePasswordConfirmation(t, {}, () => n(new l4()));
	});
}
// src/api/mcpKeys.ts
var d4 = Gt("/apps/rechnungswerk/api/v1/mcp/keys"), f4 = {
	async list() {
		return (await Pt.get(d4)).data;
	},
	async create(e, t) {
		return await u4(), (await Pt.post(d4, {
			name: e,
			readOnly: t
		})).data;
	},
	async revoke(e) {
		await Pt.delete(`${d4}/${e}`);
	}
};
// src/utils/mcpUi.ts
async function p4(e) {
	try {
		await navigator.clipboard.writeText(e), tt(E("rechnungswerk", "In die Zwischenablage kopiert"));
	} catch {
		pt(E("rechnungswerk", "Kopieren nicht möglich, bitte manuell markieren"));
	}
}
function m4(e) {
	return e == null ? "" : (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString(v(), {
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
	});
}
// src/components/WerkPlusUnlockLink.vue?vue&type=script&setup=true&lang.ts
var h4 = ["href"], g4 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "WerkPlusUnlockLink",
	setup(e) {
		let t = Ys().buy;
		return (e, n) => U(t) ? (X(), H("a", {
			key: 0,
			class: "rw-werkplus-unlock",
			href: U(t),
			target: "_blank",
			rel: "noopener noreferrer"
		}, G(U(E)("rechnungswerk", "Mit WerkPlus freischalten")), 9, h4)) : Y("", !0);
	}
}), [["__scopeId", "data-v-08e4816d"]]), _4 = { class: "mcp-keys" }, v4 = { class: "mcp-keys__hint" }, y4 = { class: "mcp-keys__block" }, b4 = {
	class: "mcp-keys__label",
	for: "mcp-keys-url"
}, x4 = { class: "mcp-keys__row" }, S4 = { class: "mcp-keys__subheading" }, C4 = { class: "mcp-keys__row" }, w4 = { class: "mcp-keys__block" }, T4 = {
	class: "mcp-keys__label",
	for: "mcp-keys-name"
}, E4 = { class: "mcp-keys__hint" }, D4 = { class: "mcp-keys__subheading" }, O4 = {
	key: 4,
	class: "mcp-keys__hint"
}, k4 = {
	key: 5,
	class: "mcp-keys__scroll"
}, A4 = { class: "mcp-keys__table" }, j4 = { scope: "col" }, M4 = { scope: "col" }, N4 = { scope: "col" }, P4 = { scope: "col" }, F4 = { class: "hidden-visually" }, I4 = { scope: "row" }, L4 = { class: "mcp-keys__sub" }, R4 = { class: "mcp-keys__sub" }, z4 = {
	key: 0,
	class: "mcp-keys__expired"
}, B4 = { class: "mcp-keys__hint" }, V4 = { class: "mcp-keys__subheading" }, H4 = { class: "mcp-keys__hint" }, U4 = { class: "mcp-keys__code" }, W4 = { class: "mcp-keys__code" }, G4 = { class: "mcp-keys__hint" }, K4 = { key: 0 }, q4 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "McpKeysSettings",
	setup(e) {
		let t = S(null), r = S(!1), i = S(""), a = S(""), o = S(""), s = S(!1), c = S(""), l = S(null), d = k(() => E("rechnungswerk", "DEIN_SCHLÜSSEL")), f = k(() => `claude mcp add --transport http rechnungswerk ${t.value?.url ?? ""} --header "Authorization: Bearer ${d.value}"`), p = k(() => JSON.stringify({ mcpServers: { rechnungswerk: {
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
				t.value = await f4.list();
			} catch (e) {
				let { status: t, message: n } = m(e);
				i.value = t === 403 && n ? n : E("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}
		async function g() {
			try {
				t.value = await f4.list();
			} catch {
				pt(E("rechnungswerk", "Die Liste konnte nicht aktualisiert werden."));
			}
		}
		async function _() {
			if (!(r.value || o.value.trim() === "")) {
				r.value = !0, a.value = "";
				try {
					let e = await f4.create(o.value.trim(), s.value);
					c.value = e.token, o.value = "", s.value = !1, await g();
				} catch (e) {
					let { status: t, message: n } = m(e);
					e instanceof l4 ? a.value = e.message : t !== void 0 && [
						400,
						402,
						403,
						409
					].includes(t) && n ? a.value = n : pt(E("rechnungswerk", "Schlüssel konnte nicht erzeugt werden"));
				} finally {
					r.value = !1;
				}
			}
		}
		async function ee() {
			let e = l.value;
			if (!(r.value || e === null)) {
				r.value = !0;
				try {
					await f4.revoke(e.id), l.value = null, await g();
				} catch {
					pt(E("rechnungswerk", "Schlüssel konnte nicht widerrufen werden"));
				} finally {
					r.value = !1;
				}
			}
		}
		return Ht(h), Be(() => {
			c.value = "";
		}), (e, m) => (X(), H("div", _4, [
			n("p", v4, G(U(E)("rechnungswerk", "Ein KI-Werkzeug wie Claude Code oder Cursor arbeitet mit deinem Schlüssel in deinem Namen. Es sieht und darf genau das, was du in RechnungsWerk siehst und darfst. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			i.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : Y("", !0),
			t.value ? (X(), H(P, { key: 1 }, [
				t.value.licensed ? t.value.enabled ? Y("", !0) : (X(), R(U($), {
					key: 1,
					type: "info",
					text: U(E)("rechnungswerk", "Der KI-Zugriff ist noch nicht eingeschaltet. Bitte deine Administration, ihn in der Verwaltung freizugeben.")
				}, null, 8, ["text"])) : (X(), R(U($), {
					key: 0,
					type: "info"
				}, {
					default: A(() => [n("p", null, G(U(E)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von KI-Werkzeugen ab.")), 1), L(g4)]),
					_: 1
				})),
				n("div", y4, [n("label", b4, G(U(E)("rechnungswerk", "Server-Adresse")), 1), n("div", x4, [L(U(gt), {
					id: "mcp-keys-url",
					modelValue: t.value.url,
					labelOutside: !0,
					label: U(E)("rechnungswerk", "Server-Adresse"),
					readonly: ""
				}, null, 8, ["modelValue", "label"]), L(U(B), {
					disabled: t.value.url === "",
					onClick: m[0] ||= (e) => U(p4)(t.value.url)
				}, {
					default: A(() => [V(G(U(E)("rechnungswerk", "Kopieren")), 1)]),
					_: 1
				}, 8, ["disabled"])])]),
				n("h4", S4, G(U(E)("rechnungswerk", "Neuen Schlüssel erzeugen")), 1),
				c.value === "" ? Y("", !0) : (X(), R(U($), {
					key: 2,
					type: "success"
				}, {
					default: A(() => [n("p", null, G(U(E)("rechnungswerk", "Kopiere den Schlüssel jetzt. Er wird nur dieses eine Mal angezeigt.")), 1), n("div", C4, [
						L(U(gt), {
							modelValue: c.value,
							labelOutside: !0,
							label: U(E)("rechnungswerk", "Neuer Schlüssel"),
							readonly: ""
						}, null, 8, ["modelValue", "label"]),
						L(U(B), { onClick: m[1] ||= (e) => U(p4)(c.value) }, {
							default: A(() => [V(G(U(E)("rechnungswerk", "Kopieren")), 1)]),
							_: 1
						}),
						L(U(B), { onClick: m[2] ||= (e) => c.value = "" }, {
							default: A(() => [V(G(U(E)("rechnungswerk", "Schließen")), 1)]),
							_: 1
						})
					])]),
					_: 1
				})),
				a.value ? (X(), R(U($), {
					key: 3,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : Y("", !0),
				n("div", w4, [n("label", T4, G(U(E)("rechnungswerk", "Name des Schlüssels")), 1), L(U(gt), {
					id: "mcp-keys-name",
					modelValue: o.value,
					"onUpdate:modelValue": m[3] ||= (e) => o.value = e,
					class: "mcp-keys__name",
					labelOutside: !0,
					label: U(E)("rechnungswerk", "Name des Schlüssels"),
					placeholder: U(E)("rechnungswerk", "z. B. Claude Code auf dem Laptop"),
					maxlength: 64,
					disabled: r.value,
					onKeydown: C(_, ["enter"])
				}, null, 8, [
					"modelValue",
					"label",
					"placeholder",
					"disabled"
				])]),
				L(U(wt), {
					modelValue: s.value,
					"onUpdate:modelValue": m[4] ||= (e) => s.value = e,
					type: "switch",
					disabled: r.value
				}, {
					default: A(() => [V(G(U(E)("rechnungswerk", "Nur lesen")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				n("p", E4, G(U(E)("rechnungswerk", "Das Werkzeug kann dann nichts ändern.")), 1),
				L(U(B), {
					variant: "primary",
					disabled: r.value || o.value.trim() === "",
					onClick: _
				}, {
					default: A(() => [V(G(U(E)("rechnungswerk", "Schlüssel erzeugen")), 1)]),
					_: 1
				}, 8, ["disabled"]),
				n("h4", D4, G(U(E)("rechnungswerk", "Deine Schlüssel")), 1),
				t.value.keys.length === 0 ? (X(), H("p", O4, G(U(E)("rechnungswerk", "Du hast noch keinen Schlüssel.")), 1)) : (X(), H("div", k4, [n("table", A4, [n("thead", null, [n("tr", null, [
					n("th", j4, G(U(E)("rechnungswerk", "Name")), 1),
					n("th", M4, G(U(E)("rechnungswerk", "Läuft ab")), 1),
					n("th", N4, G(U(E)("rechnungswerk", "Zuletzt benutzt")), 1),
					n("th", P4, [n("span", F4, G(U(E)("rechnungswerk", "Aktionen")), 1)])
				])]), n("tbody", null, [(X(!0), H(P, null, u(t.value.keys, (e) => (X(), H("tr", { key: e.id }, [
					n("th", I4, [
						V(G(e.name) + " ", 1),
						n("span", L4, G(e.readOnly ? U(E)("rechnungswerk", "Nur lesen") : U(E)("rechnungswerk", "Lesen und schreiben")), 1),
						n("span", R4, G(U(E)("rechnungswerk", "Erstellt")) + " " + G(U(m4)(e.createdAt)), 1)
					]),
					n("td", null, [e.expired ? (X(), H("span", z4, G(U(E)("rechnungswerk", "Abgelaufen")), 1)) : (X(), H(P, { key: 1 }, [V(G(U(m4)(e.expiresAt)), 1)], 64))]),
					n("td", null, G(e.lastUsedAt === null ? U(E)("rechnungswerk", "Noch nie") : U(m4)(e.lastUsedAt)), 1),
					n("td", null, [L(U(B), {
						disabled: r.value,
						onClick: (t) => l.value = e
					}, {
						default: A(() => [V(G(U(E)("rechnungswerk", "Widerrufen")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])])
				]))), 128))])])])),
				n("p", B4, G(U(E)("rechnungswerk", "Höchstens {count} gültige Schlüssel gleichzeitig.", { count: String(t.value.maxKeys) })) + " " + G(U(E)("rechnungswerk", "Gültigkeit eines neuen Schlüssels in Tagen: {days}", { days: String(t.value.keyDays) })), 1),
				n("h4", V4, G(U(E)("rechnungswerk", "Werkzeug einrichten")), 1),
				n("p", H4, G(U(E)("rechnungswerk", "Ersetze {placeholder} durch den Schlüssel, den du oben erzeugt hast.", { placeholder: d.value })), 1),
				m[7] ||= n("h5", { class: "mcp-keys__tool" }, " Claude Code ", -1),
				n("pre", U4, G(f.value), 1),
				m[8] ||= n("h5", { class: "mcp-keys__tool" }, " Cursor (~/.cursor/mcp.json) ", -1),
				n("pre", W4, G(p.value), 1),
				m[9] ||= n("h5", { class: "mcp-keys__tool" }, " claude.ai ", -1),
				n("p", G4, G(U(E)("rechnungswerk", "claude.ai verbindet sich ohne Schlüssel über die Anmeldung mit deinem Nextcloud-Konto, wenn deine Administration das eingerichtet hat.")), 1)
			], 64)) : Y("", !0),
			L(U(vt), {
				open: l.value !== null,
				name: U(E)("rechnungswerk", "Schlüssel widerrufen?"),
				size: "normal",
				"onUpdate:open": m[6] ||= (e) => l.value = null
			}, {
				actions: A(() => [L(U(B), {
					disabled: r.value,
					onClick: m[5] ||= (e) => l.value = null
				}, {
					default: A(() => [V(G(U(E)("rechnungswerk", "Abbrechen")), 1)]),
					_: 1
				}, 8, ["disabled"]), L(U(B), {
					variant: "error",
					disabled: r.value,
					onClick: ee
				}, {
					default: A(() => [V(G(U(E)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				default: A(() => [l.value === null ? Y("", !0) : (X(), H("p", K4, G(U(E)("rechnungswerk", "Schlüssel „{name}“ widerrufen? Werkzeuge mit diesem Schlüssel verlieren sofort den Zugriff.", { name: l.value.name })), 1))]),
				_: 1
			}, 8, ["open", "name"])
		]));
	}
}), [["__scopeId", "data-v-697b0cdb"]]), J4 = { class: "rw-view rw-view--narrow" }, Y4 = { class: "rw-mysettings-title" }, X4 = {
	key: 1,
	class: "rw-settingspage"
}, Z4 = { class: "rw-settingspage__content" }, Q4 = { class: "rw-section" }, $4 = { class: "rw-hint" }, e3 = { class: "rw-form-row" }, t3 = { class: "rw-field" }, n3 = { class: "rw-field" }, r3 = { class: "rw-field" }, i3 = { class: "rw-mysettings-actions" }, a3 = { class: "rw-section" }, o3 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "MyContactView",
	setup(e) {
		let t = S(null), r = S(""), i = S(""), a = S(!1), o = S("ansprechpartner"), s = [{
			label: E("rechnungswerk", "Persönlich"),
			items: [{
				key: "ansprechpartner",
				label: E("rechnungswerk", "Ansprechpartner"),
				icon: Q2
			}, {
				key: "ki",
				label: E("rechnungswerk", "KI-Zugriff"),
				icon: i4
			}]
		}];
		Ht(async () => {
			try {
				t.value = await Uh();
			} catch (e) {
				r.value = e.message ?? E("rechnungswerk", "Laden fehlgeschlagen");
			}
		});
		async function c() {
			r.value = "";
			try {
				let e = await wf();
				t.value = {
					person: e.person,
					phone: e.phone,
					email: e.email
				};
			} catch (e) {
				r.value = e.message ?? E("rechnungswerk", "Nextcloud-Konto konnte nicht geladen werden.");
			}
		}
		async function l() {
			if (t.value) {
				r.value = "", i.value = "", a.value = !0;
				try {
					t.value = await Wh(t.value), i.value = E("rechnungswerk", "Gespeichert.");
				} catch (e) {
					r.value = e.message ?? E("rechnungswerk", "Speichern fehlgeschlagen");
				} finally {
					a.value = !1;
				}
			}
		}
		return (e, u) => (X(), H("div", J4, [
			n("h2", Y4, G(U(E)("rechnungswerk", "Einstellungen")), 1),
			r.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: r.value
			}, null, 8, ["text"])) : Y("", !0),
			t.value ? (X(), H("div", X4, [L(c4, {
				groups: s,
				modelValue: o.value,
				ariaLabel: U(E)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": u[0] ||= (e) => o.value = e
			}, null, 8, ["modelValue", "ariaLabel"]), n("div", Z4, [Z(n("section", Q4, [
				n("h3", null, G(U(E)("rechnungswerk", "Ansprechpartner")), 1),
				n("p", $4, G(U(E)("rechnungswerk", "Diese Kontaktdaten füllen deine neuen Rechnungen automatisch vor (nur für dich). Ohne Angabe greift der zentrale Firmenkontakt. Pro Rechnung bleibt eine Änderung möglich.")), 1),
				i.value ? (X(), R(U($), {
					key: 0,
					type: "success",
					text: i.value
				}, null, 8, ["text"])) : Y("", !0),
				n("div", e3, [
					n("label", t3, [n("span", null, G(U(E)("rechnungswerk", "Name")), 1), Z(n("input", {
						"onUpdate:modelValue": u[1] ||= (e) => t.value.person = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[T, t.value.person]])]),
					n("label", n3, [n("span", null, G(U(E)("rechnungswerk", "Telefon")), 1), Z(n("input", {
						"onUpdate:modelValue": u[2] ||= (e) => t.value.phone = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[T, t.value.phone]])]),
					n("label", r3, [n("span", null, G(U(E)("rechnungswerk", "E-Mail")), 1), Z(n("input", {
						"onUpdate:modelValue": u[3] ||= (e) => t.value.email = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[T, t.value.email]])])
				]),
				n("div", i3, [L(U(B), {
					variant: "primary",
					disabled: a.value,
					onClick: l
				}, {
					icon: A(() => [L(B2, { size: 20 })]),
					default: A(() => [V(" " + G(U(E)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"]), L(U(B), {
					variant: "tertiary",
					onClick: c
				}, {
					icon: A(() => [L(K2, { size: 20 })]),
					default: A(() => [V(" " + G(U(E)("rechnungswerk", "Aus meinem Nextcloud-Konto übernehmen")), 1)]),
					_: 1
				})])
			], 512), [[q, o.value === "ansprechpartner"]]), Z(n("section", a3, [n("h3", null, G(U(E)("rechnungswerk", "KI-Zugriff")), 1), L(q4)], 512), [[q, o.value === "ki"]])])])) : Y("", !0)
		]));
	}
}), [["__scopeId", "data-v-214b5472"]]);
// node_modules/@ckpack/vue-color/libs/style-inject.es-746bb8ed.js
function s3(e, t) {
	t === void 0 && (t = {});
	var n = t.insertAt;
	if (e && typeof document < "u") {
		var r = document.head || document.getElementsByTagName("head")[0], i = document.createElement("style");
		i.type = "text/css", n === "top" && r.firstChild ? r.insertBefore(i, r.firstChild) : r.appendChild(i), i.styleSheet ? i.styleSheet.cssText = e : i.appendChild(document.createTextNode(e));
	}
}
// node_modules/@ckpack/vue-color/libs/utils/compoent.js
var c3 = function(e, t) {
	let { componentPrefix: n = "" } = t || {};
	e.component(`${n}${this.name}`, this);
}, l3 = {}, u3 = {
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
		return { "background-image": `url(${f3(this.white, this.grey, this.size)})` };
	} }
};
function d3(e, t, n) {
	if (typeof document > "u") return null;
	let r = document.createElement("canvas");
	r.width = r.height = n * 2;
	let i = r.getContext("2d");
	return i ? (i.fillStyle = e, i.fillRect(0, 0, r.width, r.height), i.fillStyle = t, i.fillRect(0, 0, n, n), i.translate(n, n), i.fillRect(0, 0, n, n), r.toDataURL()) : null;
}
function f3(e, t, n) {
	let r = `${e},${t},${n}`;
	if (l3[r]) return l3[r];
	let i = d3(e, t, n);
	return l3[r] = i, i;
}
s3(".vc-checkerboard{background-size:contain;bottom:0;left:0;position:absolute;right:0;top:0}"), u3.render = function(e, t, n, r, i, a) {
	return X(), H("div", {
		class: "vc-checkerboard",
		style: He(a.bgStyle)
	}, null, 4);
}, u3.__file = "src/components/checkboard/checkboard.vue", u3.install = c3;
// node_modules/@ckpack/vue-color/libs/components/alpha/index.js
var p3 = {
	name: "Alpha",
	components: { Checkboard: u3 },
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
}, m3 = { class: "vc-alpha" }, h3 = { class: "vc-alpha-checkboard-wrap" }, g3 = [/* @__PURE__ */ n("div", { class: "vc-alpha-picker" }, null, -1)];
s3(".vc-alpha,.vc-alpha-checkboard-wrap{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-checkboard-wrap{overflow:hidden}.vc-alpha-gradient{bottom:0;left:0;position:absolute;right:0;top:0}.vc-alpha-container{cursor:pointer;height:100%;margin:0 3px;position:relative;z-index:2}.vc-alpha-pointer{position:absolute;z-index:2}.vc-alpha-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), p3.render = function(e, t, r, i, a, o) {
	let s = N("Checkboard");
	return X(), H("div", m3, [
		n("div", h3, [L(s)]),
		n("div", {
			class: "vc-alpha-gradient",
			style: He({ background: o.gradientColor })
		}, null, 4),
		n("div", {
			ref: "container",
			class: "vc-alpha-container",
			onMousedown: t[0] ||= (...e) => o.handleMouseDown && o.handleMouseDown(...e),
			onTouchmove: t[1] ||= (...e) => o.handleChange && o.handleChange(...e),
			onTouchstart: t[2] ||= (...e) => o.handleChange && o.handleChange(...e)
		}, [n("div", {
			class: "vc-alpha-pointer",
			style: He({ left: `${o.colors.a * 100}%` })
		}, g3, 4)], 544)
	]);
}, p3.__file = "src/components/alpha/alpha.vue", p3.install = c3;
// node_modules/@ctrl/tinycolor/dist/module/util.js
function _3(e, t) {
	y3(e) && (e = "100%");
	var n = b3(e);
	return e = t === 360 ? e : Math.min(t, Math.max(0, parseFloat(e))), n && (e = parseInt(String(e * t), 10) / 100), Math.abs(e - t) < 1e-6 ? 1 : (e = t === 360 ? (e < 0 ? e % t + t : e % t) / parseFloat(String(t)) : e % t / parseFloat(String(t)), e);
}
function v3(e) {
	return Math.min(1, Math.max(0, e));
}
function y3(e) {
	return typeof e == "string" && e.indexOf(".") !== -1 && parseFloat(e) === 1;
}
function b3(e) {
	return typeof e == "string" && e.indexOf("%") !== -1;
}
function x3(e) {
	return e = parseFloat(e), (isNaN(e) || e < 0 || e > 1) && (e = 1), e;
}
function S3(e) {
	return e <= 1 ? `${Number(e) * 100}%` : e;
}
function C3(e) {
	return e.length === 1 ? "0" + e : String(e);
}
// node_modules/@ctrl/tinycolor/dist/module/conversion.js
function w3(e, t, n) {
	return {
		r: _3(e, 255) * 255,
		g: _3(t, 255) * 255,
		b: _3(n, 255) * 255
	};
}
function T3(e, t, n) {
	e = _3(e, 255), t = _3(t, 255), n = _3(n, 255);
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
function E3(e, t, n) {
	return n < 0 && (n += 1), n > 1 && --n, n < 1 / 6 ? e + (t - e) * (6 * n) : n < .5 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e;
}
function D3(e, t, n) {
	var r, i, a;
	if (e = _3(e, 360), t = _3(t, 100), n = _3(n, 100), t === 0) i = n, a = n, r = n;
	else {
		var o = n < .5 ? n * (1 + t) : n + t - n * t, s = 2 * n - o;
		r = E3(s, o, e + 1 / 3), i = E3(s, o, e), a = E3(s, o, e - 1 / 3);
	}
	return {
		r: r * 255,
		g: i * 255,
		b: a * 255
	};
}
function O3(e, t, n) {
	e = _3(e, 255), t = _3(t, 255), n = _3(n, 255);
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
function k3(e, t, n) {
	e = _3(e, 360) * 6, t = _3(t, 100), n = _3(n, 100);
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
function A3(e, t, n, r) {
	var i = [
		C3(Math.round(e).toString(16)),
		C3(Math.round(t).toString(16)),
		C3(Math.round(n).toString(16))
	];
	return r && i[0].startsWith(i[0].charAt(1)) && i[1].startsWith(i[1].charAt(1)) && i[2].startsWith(i[2].charAt(1)) ? i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0) : i.join("");
}
function j3(e, t, n, r, i) {
	var a = [
		C3(Math.round(e).toString(16)),
		C3(Math.round(t).toString(16)),
		C3(Math.round(n).toString(16)),
		C3(M3(r))
	];
	return i && a[0].startsWith(a[0].charAt(1)) && a[1].startsWith(a[1].charAt(1)) && a[2].startsWith(a[2].charAt(1)) && a[3].startsWith(a[3].charAt(1)) ? a[0].charAt(0) + a[1].charAt(0) + a[2].charAt(0) + a[3].charAt(0) : a.join("");
}
function M3(e) {
	return Math.round(parseFloat(e) * 255).toString(16);
}
function N3(e) {
	return P3(e) / 255;
}
function P3(e) {
	return parseInt(e, 16);
}
function F3(e) {
	return {
		r: e >> 16,
		g: (e & 65280) >> 8,
		b: e & 255
	};
}
// node_modules/@ctrl/tinycolor/dist/module/css-color-names.js
var I3 = {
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
function L3(e) {
	var t = {
		r: 0,
		g: 0,
		b: 0
	}, n = 1, r = null, i = null, a = null, o = !1, s = !1;
	return typeof e == "string" && (e = H3(e)), typeof e == "object" && (U3(e.r) && U3(e.g) && U3(e.b) ? (t = w3(e.r, e.g, e.b), o = !0, s = String(e.r).substr(-1) === "%" ? "prgb" : "rgb") : U3(e.h) && U3(e.s) && U3(e.v) ? (r = S3(e.s), i = S3(e.v), t = k3(e.h, r, i), o = !0, s = "hsv") : U3(e.h) && U3(e.s) && U3(e.l) && (r = S3(e.s), a = S3(e.l), t = D3(e.h, r, a), o = !0, s = "hsl"), Object.prototype.hasOwnProperty.call(e, "a") && (n = e.a)), n = x3(n), {
		ok: o,
		format: e.format || s,
		r: Math.min(255, Math.max(t.r, 0)),
		g: Math.min(255, Math.max(t.g, 0)),
		b: Math.min(255, Math.max(t.b, 0)),
		a: n
	};
}
var R3 = "(?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?)", z3 = `[\\s|\\(]+(${R3})[,|\\s]+(${R3})[,|\\s]+(${R3})\\s*\\)?`, B3 = `[\\s|\\(]+(${R3})[,|\\s]+(${R3})[,|\\s]+(${R3})[,|\\s]+(${R3})\\s*\\)?`, V3 = {
	CSS_UNIT: new RegExp(R3),
	rgb: RegExp("rgb" + z3),
	rgba: RegExp("rgba" + B3),
	hsl: RegExp("hsl" + z3),
	hsla: RegExp("hsla" + B3),
	hsv: RegExp("hsv" + z3),
	hsva: RegExp("hsva" + B3),
	hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
	hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
	hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
};
function H3(e) {
	if (e = e.trim().toLowerCase(), e.length === 0) return !1;
	var t = !1;
	if (I3[e]) e = I3[e], t = !0;
	else if (e === "transparent") return {
		r: 0,
		g: 0,
		b: 0,
		a: 0,
		format: "name"
	};
	var n = V3.rgb.exec(e);
	return n ? {
		r: n[1],
		g: n[2],
		b: n[3]
	} : (n = V3.rgba.exec(e), n ? {
		r: n[1],
		g: n[2],
		b: n[3],
		a: n[4]
	} : (n = V3.hsl.exec(e), n ? {
		h: n[1],
		s: n[2],
		l: n[3]
	} : (n = V3.hsla.exec(e), n ? {
		h: n[1],
		s: n[2],
		l: n[3],
		a: n[4]
	} : (n = V3.hsv.exec(e), n ? {
		h: n[1],
		s: n[2],
		v: n[3]
	} : (n = V3.hsva.exec(e), n ? {
		h: n[1],
		s: n[2],
		v: n[3],
		a: n[4]
	} : (n = V3.hex8.exec(e), n ? {
		r: P3(n[1]),
		g: P3(n[2]),
		b: P3(n[3]),
		a: N3(n[4]),
		format: t ? "name" : "hex8"
	} : (n = V3.hex6.exec(e), n ? {
		r: P3(n[1]),
		g: P3(n[2]),
		b: P3(n[3]),
		format: t ? "name" : "hex"
	} : (n = V3.hex4.exec(e), n ? {
		r: P3(n[1] + n[1]),
		g: P3(n[2] + n[2]),
		b: P3(n[3] + n[3]),
		a: N3(n[4] + n[4]),
		format: t ? "name" : "hex8"
	} : (n = V3.hex3.exec(e), n ? {
		r: P3(n[1] + n[1]),
		g: P3(n[2] + n[2]),
		b: P3(n[3] + n[3]),
		format: t ? "name" : "hex"
	} : !1)))))))));
}
function U3(e) {
	return !!V3.CSS_UNIT.exec(String(e));
}
// node_modules/@ctrl/tinycolor/dist/module/index.js
var W3 = function() {
	function e(t, n) {
		if (t === void 0 && (t = ""), n === void 0 && (n = {}), t instanceof e) return t;
		typeof t == "number" && (t = F3(t)), this.originalInput = t;
		var r = L3(t);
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
		return this.a = x3(e), this.roundA = Math.round(100 * this.a) / 100, this;
	}, e.prototype.isMonochrome = function() {
		return this.toHsl().s === 0;
	}, e.prototype.toHsv = function() {
		var e = O3(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			v: e.v,
			a: this.a
		};
	}, e.prototype.toHsvString = function() {
		var e = O3(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.v * 100);
		return this.a === 1 ? `hsv(${t}, ${n}%, ${r}%)` : `hsva(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHsl = function() {
		var e = T3(this.r, this.g, this.b);
		return {
			h: e.h * 360,
			s: e.s,
			l: e.l,
			a: this.a
		};
	}, e.prototype.toHslString = function() {
		var e = T3(this.r, this.g, this.b), t = Math.round(e.h * 360), n = Math.round(e.s * 100), r = Math.round(e.l * 100);
		return this.a === 1 ? `hsl(${t}, ${n}%, ${r}%)` : `hsla(${t}, ${n}%, ${r}%, ${this.roundA})`;
	}, e.prototype.toHex = function(e) {
		return e === void 0 && (e = !1), A3(this.r, this.g, this.b, e);
	}, e.prototype.toHexString = function(e) {
		return e === void 0 && (e = !1), "#" + this.toHex(e);
	}, e.prototype.toHex8 = function(e) {
		return e === void 0 && (e = !1), j3(this.r, this.g, this.b, this.a, e);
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
			return `${Math.round(_3(e, 255) * 100)}%`;
		};
		return {
			r: e(this.r),
			g: e(this.g),
			b: e(this.b),
			a: this.a
		};
	}, e.prototype.toPercentageRgbString = function() {
		var e = function(e) {
			return Math.round(_3(e, 255) * 100);
		};
		return this.a === 1 ? `rgb(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%)` : `rgba(${e(this.r)}%, ${e(this.g)}%, ${e(this.b)}%, ${this.roundA})`;
	}, e.prototype.toName = function() {
		if (this.a === 0) return "transparent";
		if (this.a < 1) return !1;
		for (var e = "#" + A3(this.r, this.g, this.b, !1), t = 0, n = Object.entries(I3); t < n.length; t++) {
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
		return n.l += t / 100, n.l = v3(n.l), new e(n);
	}, e.prototype.brighten = function(t) {
		t === void 0 && (t = 10);
		var n = this.toRgb();
		return n.r = Math.max(0, Math.min(255, n.r - Math.round(255 * -(t / 100)))), n.g = Math.max(0, Math.min(255, n.g - Math.round(255 * -(t / 100)))), n.b = Math.max(0, Math.min(255, n.b - Math.round(255 * -(t / 100)))), new e(n);
	}, e.prototype.darken = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.l -= t / 100, n.l = v3(n.l), new e(n);
	}, e.prototype.tint = function(e) {
		return e === void 0 && (e = 10), this.mix("white", e);
	}, e.prototype.shade = function(e) {
		return e === void 0 && (e = 10), this.mix("black", e);
	}, e.prototype.desaturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s -= t / 100, n.s = v3(n.s), new e(n);
	}, e.prototype.saturate = function(t) {
		t === void 0 && (t = 10);
		var n = this.toHsl();
		return n.s += t / 100, n.s = v3(n.s), new e(n);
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
function G3(...e) {
	return new W3(...e);
}
function K3(e, t) {
	let n = e && e.a, r;
	r = e && e.hsl ? G3(e.hsl) : e && e.hex && e.hex.length > 0 ? G3(e.hex) : e && e.hsv ? G3(e.hsv) : e && e.rgba ? G3(e.rgba) : e && e.rgb ? G3(e.rgb) : G3(e), r && (r._a === void 0 || r._a === null) && r.setAlpha(n || r.getAlpha());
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
var q3 = {
	model: {
		prop: "modelValue",
		event: "update:modelValue"
	},
	props: ["modelValue"],
	data() {
		return { val: K3(this.modelValue) };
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
		this.val = K3(e);
	} },
	methods: {
		colorChange(e, t) {
			this.oldHue = this.colors.hsl.h, this.colors = K3(e, t || this.oldHue);
		},
		isValidHex(e) {
			return G3(e).isValid;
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
			return G3(e).getAlpha() === 0;
		}
	}
}, J3 = {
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
}, Y3 = { class: "vc-editable-input" }, X3 = ["aria-labelledby"], Z3 = ["id", "for"], Q3 = { class: "vc-input__desc" };
s3(".vc-editable-input{position:relative}.vc-input__input{border:0;outline:none;padding:0}.vc-input__label{text-transform:capitalize}"), J3.render = function(e, t, r, i, a, o) {
	return X(), H("div", Y3, [
		Z(n("input", {
			ref: "input",
			"onUpdate:modelValue": t[0] ||= (e) => o.val = e,
			"aria-labelledby": o.labelId,
			class: "vc-input__input",
			onKeydown: t[1] ||= (...e) => o.handleKeyDown && o.handleKeyDown(...e),
			onInput: t[2] ||= (...e) => o.update && o.update(...e)
		}, null, 40, X3), [[T, o.val]]),
		n("span", {
			id: o.labelId,
			for: r.label,
			class: "vc-input__label"
		}, G(o.labelSpanText), 9, Z3),
		n("span", Q3, G(r.desc), 1)
	]);
}, J3.__file = "src/components/editable-input/editable-input.vue", J3.install = c3;
// node_modules/@ckpack/vue-color/libs/utils/utils.js
function $3(e, t, n) {
	return t < n ? e < t ? t : e > n ? n : e : e < n ? n : e > t ? t : e;
}
// node_modules/@ckpack/vue-color/libs/components/saturation/index.js
var e6 = {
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
			let r = n.clientWidth, i = n.clientHeight, a = n.getBoundingClientRect().left + window.pageXOffset, o = n.getBoundingClientRect().top + window.pageYOffset, s = e.pageX || (e.touches ? e.touches[0].pageX : 0), c = e.pageY || (e.touches ? e.touches[0].pageY : 0), l = $3(s - a, 0, r), u = $3(c - o, 0, i), d = l / r, f = $3(-(u / i) + 1, 0, 1);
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
}, t6 = /*#__PURE__*/ n("div", { class: "vc-saturation--white" }, null, -1), n6 = /*#__PURE__*/ n("div", { class: "vc-saturation--black" }, null, -1), r6 = [/* @__PURE__ */ n("div", { class: "vc-saturation-circle" }, null, -1)];
s3(".vc-saturation,.vc-saturation--black,.vc-saturation--white{bottom:0;cursor:pointer;left:0;position:absolute;right:0;top:0}.vc-saturation--white{background:linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.vc-saturation--black{background:linear-gradient(0deg,#000,transparent)}.vc-saturation-pointer{cursor:pointer;position:absolute}.vc-saturation-circle{border-radius:50%;box-shadow:0 0 0 1.5px #fff,inset 0 0 1px 1px rgba(0,0,0,.3),0 0 1px 2px rgba(0,0,0,.4);cursor:head;height:4px;transform:translate(-2px,-2px);width:4px}"), e6.render = function(e, t, r, i, a, o) {
	return X(), H("div", {
		ref: "container",
		class: "vc-saturation",
		style: He({ background: o.bgColor }),
		onMousedown: t[0] ||= (...e) => o.handleMouseDown && o.handleMouseDown(...e),
		onTouchmove: t[1] ||= (...e) => o.handleChange && o.handleChange(...e),
		onTouchstart: t[2] ||= (...e) => o.handleChange && o.handleChange(...e)
	}, [
		t6,
		n6,
		n("div", {
			class: "vc-saturation-pointer",
			style: He({
				top: o.pointerTop,
				left: o.pointerLeft
			})
		}, r6, 4)
	], 36);
}, e6.__file = "src/components/saturation/saturation.vue", e6.install = c3;
// node_modules/@ckpack/vue-color/libs/components/hue/index.js
var i6 = {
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
}, a6 = ["aria-valuenow"], o6 = [/* @__PURE__ */ n("div", { class: "vc-hue-picker" }, null, -1)];
s3(".vc-hue{border-radius:2px;bottom:0;left:0;position:absolute;right:0;top:0}.vc-hue--horizontal{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue--vertical{background:linear-gradient(0deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.vc-hue-container{cursor:pointer;height:100%;margin:0 2px;position:relative}.vc-hue-pointer{position:absolute;z-index:2}.vc-hue-picker{background:#fff;border-radius:1px;box-shadow:0 0 2px rgba(0,0,0,.6);cursor:pointer;height:8px;margin-top:1px;transform:translateX(-2px);width:4px}"), i6.render = function(e, t, r, i, a, o) {
	return X(), H("div", { class: J(["vc-hue", [o.directionClass]]) }, [n("div", {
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
		style: He({
			top: o.pointerTop,
			left: o.pointerLeft
		}),
		role: "presentation"
	}, o6, 4)], 40, a6)], 2);
}, i6.__file = "src/components/hue/hue.vue", i6.install = c3;
// node_modules/@ckpack/vue-color/libs/components/chrome/index.js
var s6 = {
	name: "Chrome",
	components: {
		Saturation: e6,
		Hue: i6,
		Alpha: p3,
		EdIn: J3,
		Checkboard: u3
	},
	mixins: [q3],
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
}, c6 = { class: "vc-chrome-saturation-wrap" }, l6 = { class: "vc-chrome-body" }, u6 = { class: "vc-chrome-controls" }, d6 = { class: "vc-chrome-color-wrap" }, f6 = ["aria-label"], p6 = { class: "vc-chrome-sliders" }, m6 = { class: "vc-chrome-hue-wrap" }, h6 = {
	key: 0,
	class: "vc-chrome-alpha-wrap"
}, g6 = {
	key: 0,
	class: "vc-chrome-fields-wrap"
}, _6 = { class: "vc-chrome-fields" }, v6 = { class: "vc-chrome-field" }, y6 = { class: "vc-chrome-fields" }, b6 = { class: "vc-chrome-field" }, x6 = { class: "vc-chrome-field" }, S6 = { class: "vc-chrome-field" }, C6 = {
	key: 0,
	class: "vc-chrome-field"
}, w6 = { class: "vc-chrome-fields" }, T6 = { class: "vc-chrome-field" }, E6 = { class: "vc-chrome-field" }, D6 = { class: "vc-chrome-field" }, O6 = {
	key: 0,
	class: "vc-chrome-field"
}, k6 = { class: "vc-chrome-toggle-icon" }, A6 = [/* @__PURE__ */ n("path", {
	fill: "#333",
	d: "M12,18.17L8.83,15L7.42,16.41L12,21L16.59,16.41L15.17,15M12,5.83L15.17,9L16.58,7.59L12,3L7.41,7.59L8.83,9L12,5.83Z"
}, null, -1)], j6 = { class: "vc-chrome-toggle-icon-highlight" };
// node_modules/@nextcloud/vue/dist/chunks/colors.mjs
s3(".vc-chrome{background:#fff;background-color:#fff;border-radius:2px;box-shadow:0 0 2px rgba(0,0,0,.3),0 4px 8px rgba(0,0,0,.3);box-sizing:initial;font-family:Menlo;width:225px}.vc-chrome-controls{display:flex}.vc-chrome-color-wrap{position:relative;width:36px}.vc-chrome-active-color{border-radius:15px;height:30px;overflow:hidden;position:relative;width:30px;z-index:1}.vc-chrome-color-wrap .vc-checkerboard{background-size:auto;border-radius:15px;height:30px;width:30px}.vc-chrome-sliders{flex:1}.vc-chrome-fields-wrap{display:flex;padding-top:16px}.vc-chrome-fields{display:flex;flex:1;margin-left:-6px}.vc-chrome-field{padding-left:6px;width:100%}.vc-chrome-toggle-btn{position:relative;text-align:right;width:32px}.vc-chrome-toggle-icon{cursor:pointer;margin-right:-4px;margin-top:12px;position:relative;z-index:2}.vc-chrome-toggle-icon-highlight{background:#eee;border-radius:4px;height:28px;left:12px;position:absolute;top:10px;width:24px}.vc-chrome-hue-wrap{margin-bottom:8px}.vc-chrome-alpha-wrap,.vc-chrome-hue-wrap{height:10px;position:relative}.vc-chrome-alpha-wrap .vc-alpha-gradient,.vc-chrome-hue-wrap .vc-hue{border-radius:2px}.vc-chrome-alpha-wrap .vc-alpha-picker,.vc-chrome-hue-wrap .vc-hue-picker{background-color:#f8f8f8;border-radius:6px;box-shadow:0 1px 4px 0 rgba(0,0,0,.37);height:12px;transform:translate(-6px,-2px);width:12px}.vc-chrome-body{background-color:#fff;padding:16px 16px 12px}.vc-chrome-saturation-wrap{border-radius:2px 2px 0 0;overflow:hidden;padding-bottom:55%;position:relative;width:100%}.vc-chrome-saturation-wrap .vc-saturation-circle{height:12px;width:12px}.vc-chrome-fields .vc-input__input{border:none;border-radius:2px;box-shadow:inset 0 0 0 1px #dadada;color:#333;font-size:11px;height:21px;text-align:center;width:100%}.vc-chrome-fields .vc-input__label{color:#969696;display:block;font-size:11px;line-height:11px;margin-top:12px;text-align:center;text-transform:uppercase}.vc-chrome__disable-alpha .vc-chrome-active-color{height:18px;width:18px}.vc-chrome__disable-alpha .vc-chrome-color-wrap{width:30px}.vc-chrome__disable-alpha .vc-chrome-hue-wrap{margin-bottom:4px;margin-top:4px}"), s6.render = function(e, t, r, i, a, o) {
	let s = N("Saturation"), c = N("Checkboard"), l = N("Hue"), u = N("Alpha"), d = N("EdIn");
	return X(), H("div", {
		role: "application",
		"aria-label": "Chrome color picker",
		class: J(["vc-chrome", [r.disableAlpha ? "vc-chrome__disable-alpha" : ""]])
	}, [n("div", c6, [L(s, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), n("div", l6, [n("div", u6, [n("div", d6, [n("div", {
		"aria-label": `current color is ${e.colors.hex}`,
		class: "vc-chrome-active-color",
		style: He({ background: o.activeColor })
	}, null, 12, f6), r.disableAlpha ? Y("v-if", !0) : (X(), R(c, { key: 0 }))]), n("div", p6, [n("div", m6, [L(l, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]), r.disableAlpha ? Y("v-if", !0) : (X(), H("div", h6, [L(u, {
		value: e.colors,
		onChange: o.childChange
	}, null, 8, ["value", "onChange"])]))])]), r.disableFields ? Y("v-if", !0) : (X(), H("div", g6, [
		Z(n("div", _6, [Y(" hex "), n("div", v6, [o.hasAlpha ? Y("v-if", !0) : (X(), R(d, {
			key: 0,
			label: "hex",
			value: e.colors.hex,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])), o.hasAlpha ? (X(), R(d, {
			key: 1,
			label: "hex",
			value: e.colors.hex8,
			onChange: o.inputChange
		}, null, 8, ["value", "onChange"])) : Y("v-if", !0)])], 512), [[q, a.fieldsIndex === "hex"]]),
		Z(n("div", y6, [
			Y(" rgba "),
			n("div", b6, [L(d, {
				label: "r",
				value: e.colors.rgba.r,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", x6, [L(d, {
				label: "g",
				value: e.colors.rgba.g,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", S6, [L(d, {
				label: "b",
				value: e.colors.rgba.b,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? Y("v-if", !0) : (X(), H("div", C6, [L(d, {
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
		], 512), [[q, ["rgb", "rgba"].includes(a.fieldsIndex)]]),
		Z(n("div", w6, [
			Y(" hsla "),
			n("div", T6, [L(d, {
				label: "h",
				value: o.hsl.h,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", E6, [L(d, {
				label: "s",
				value: o.hsl.s,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			n("div", D6, [L(d, {
				label: "l",
				value: o.hsl.l,
				onChange: o.inputChange
			}, null, 8, ["value", "onChange"])]),
			r.disableAlpha ? Y("v-if", !0) : (X(), H("div", O6, [L(d, {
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
		], 512), [[q, ["hsl", "hsla"].includes(a.fieldsIndex)]]),
		Y(" btn "),
		n("div", {
			class: "vc-chrome-toggle-btn",
			role: "button",
			"aria-label": "Change another color definition",
			onClick: t[3] ||= (...e) => o.toggleViews && o.toggleViews(...e)
		}, [n("div", k6, [(X(), H("svg", {
			style: {
				width: "24px",
				height: "24px"
			},
			viewBox: "0 0 24 24",
			onMouseover: t[0] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseenter: t[1] ||= (...e) => o.showHighlight && o.showHighlight(...e),
			onMouseout: t[2] ||= (...e) => o.hideHighlight && o.hideHighlight(...e)
		}, A6, 32))]), Z(n("div", j6, null, 512), [[q, a.highlight]])]),
		Y(" btn ")
	]))])], 2);
}, s6.__file = "src/components/chrome/chrome.vue", s6.install = c3, e(yt);
var M6 = class {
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
}, N6 = new M6(182, 70, 157, z("Purple")), P6 = new M6(221, 203, 85, z("Gold")), F6 = new M6(0, 130, 201, z("Nextcloud blue")), I6 = new M6(0, 0, 0, z("Black")), L6 = new M6(255, 255, 255, z("White")), R6 = [
	N6,
	new M6(191, 103, 139, z("Rosy brown")),
	new M6(201, 136, 121, z("Feldspar")),
	new M6(211, 169, 103, z("Whiskey")),
	P6,
	new M6(165, 184, 114, z("Olivine")),
	new M6(110, 166, 143, z("Acapulco")),
	new M6(55, 148, 172, z("Boston Blue")),
	F6,
	new M6(45, 115, 190, z("Mariner")),
	new M6(91, 100, 179, z("Blue Violet")),
	new M6(136, 85, 168, z("Deluge"))
];
// node_modules/@nextcloud/vue/dist/chunks/NcColorPicker.mjs
e(jt);
var z6 = ["aria-label"], B6 = {
	key: 0,
	class: "color-picker__simple"
}, V6 = [
	"aria-label",
	"name",
	"checked",
	"onClick"
], H6 = ["title"], U6 = [
	"aria-label",
	"name",
	"checked"
], W6 = {
	key: 0,
	class: "color-picker__navigation"
}, G6 = /* @__PURE__ */ xt(/* @__PURE__ */ W({
	__name: "NcColorPicker",
	props: /* @__PURE__ */ Ze({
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
	emits: /* @__PURE__ */ Ze(["submit", "closed"], ["update:modelValue", "update:open"]),
	setup(e, { emit: t }) {
		let r = de(e, "modelValue"), i = de(e, "open"), a = e, o = t, s = /^#([a-f0-9]{3}|[a-f0-9]{6})$/i, c = le(), l = S(!1), d = k(() => {
			let e = a.palette;
			for (let t of e) if (typeof t == "string" && !t.match(s) || typeof t == "object" && !t.color?.match(s)) {
				st.error("[NcColorPicker] Invalid palette passed", { color: t }), e = [];
				break;
			}
			return e.length === 0 && (e = a.clearable ? [
				...R6,
				I6,
				L6
			] : [...R6]), e.map((e) => ({
				color: typeof e == "object" ? e.color : e,
				name: typeof e == "object" && e.name ? e.name : z("A color with a HEX value {hex}", { hex: typeof e == "string" ? e : e.color })
			}));
		});
		function f(e) {
			o("submit", r.value), e(), l.value = !1;
		}
		function p(e) {
			e = typeof e == "string" ? e : e.color, a.clearable && r.value === e ? r.value = void 0 : r.value = e;
		}
		function m(e) {
			r.value = e.hex;
		}
		function h(e) {
			return g(e) > .5 ? I6.color : L6.color;
		}
		function g(e) {
			let [t, n, r] = _(e);
			return (.2126 * t + .7152 * n + .0722 * r) / 255;
		}
		function _(e) {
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
		return (t, a) => (X(), R(U(lt), {
			shown: i.value,
			"onUpdate:shown": a[3] ||= (e) => i.value = e,
			container: e.container,
			popupRole: "dialog",
			onApplyHide: a[4] ||= (e) => o("closed")
		}, {
			trigger: A((e) => [Rt(t.$slots, "default", at(Ke(e)), void 0, !0)]),
			default: A((t) => [n("div", {
				role: "dialog",
				class: J(["color-picker", {
					"color-picker--advanced-fields": l.value && e.advancedFields,
					"color-picker--clearable": e.clearable
				}]),
				"aria-modal": "true",
				"aria-label": U(z)("Color picker")
			}, [L(Oe, {
				name: "slide",
				mode: "out-in"
			}, {
				default: A(() => [l.value ? (X(), R(U(s6), {
					key: 1,
					class: "color-picker__advanced",
					disableAlpha: "",
					disableFields: !e.advancedFields,
					modelValue: r.value ?? "#000000",
					"onUpdate:modelValue": m
				}, null, 8, ["disableFields", "modelValue"])) : (X(), H("div", B6, [(X(!0), H(P, null, u(d.value, ({ color: e, name: t }, i) => (X(), H("label", {
					key: i,
					class: J(["color-picker__simple-color-circle", { "color-picker__simple-color-circle--active": e === r.value }]),
					style: He({
						backgroundColor: e,
						color: h(e)
					})
				}, [e === r.value ? (X(), R(U(Ye), {
					key: 0,
					path: U(ne)
				}, null, 8, ["path"])) : Y("", !0), n("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": t,
					name: `color-picker-${U(c)}`,
					checked: e === r.value,
					onClick: (t) => p(e)
				}, null, 8, V6)], 6))), 128)), e.clearable ? (X(), H("label", {
					key: 0,
					class: "color-picker__clear",
					title: U(z)("No color")
				}, [L(U(Ye), {
					size: r.value ? 28 : 34,
					path: U(St)
				}, null, 8, ["size", "path"]), n("input", {
					type: "radio",
					class: "hidden-visually",
					"aria-label": U(z)("No color"),
					name: `color-picker-${U(c)}`,
					checked: !r.value,
					onClick: a[0] ||= (e) => r.value = void 0
				}, null, 8, U6)], 8, H6)) : Y("", !0)]))]),
				_: 1
			}), e.paletteOnly ? Y("", !0) : (X(), H("div", W6, [l.value ? (X(), R(U(B), {
				key: 0,
				"aria-label": U(z)("Back"),
				title: U(z)("Back"),
				variant: "tertiary",
				onClick: a[1] ||= (e) => l.value = !1
			}, {
				icon: A(() => [L(U(Ye), {
					directional: "",
					path: U(Ce)
				}, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])) : (X(), R(U(B), {
				key: 1,
				"aria-label": U(z)("More options"),
				title: U(z)("More options"),
				variant: "tertiary",
				onClick: a[2] ||= (e) => l.value = !0
			}, {
				icon: A(() => [L(U(Ye), { path: U(Pe) }, null, 8, ["path"])]),
				_: 1
			}, 8, ["aria-label", "title"])), L(U(B), {
				variant: "primary",
				onClick: (e) => f(t.hide)
			}, {
				default: A(() => [V(G(U(z)("Choose")), 1)]),
				_: 1
			}, 8, ["onClick"])]))], 10, z6)]),
			_: 3
		}, 8, ["shown", "container"]));
	}
}), [["__scopeId", "data-v-fab7cffe"]]);
// src/utils/infoFields.ts
function K6(e, t, n) {
	let r = e.filter((e) => e !== t);
	return n ? r : [...r, t];
}
// node_modules/vue-material-design-icons/OfficeBuilding.vue
var q6 = {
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
}, J6 = ["aria-hidden", "aria-label"], Y6 = [
	"fill",
	"width",
	"height"
], X6 = { key: 0 };
function Z6(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", X6, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M5,3V21H11V17.5H13V21H19V3H5M7,5H9V7H7V5M11,5H13V7H11V5M15,5H17V7H15V5M7,9H9V11H7V9M11,9H13V11H11V9M15,9H17V11H15V9M7,13H9V15H7V13M11,13H13V15H11V13M15,13H17V15H15V13M7,17H9V19H7V17M15,17H17V19H15V17Z" }, null, -1)], 8, Y6))], 16, J6);
}
var Q6 = /*#__PURE__*/ Q(q6, [["render", Z6]]), $6 = {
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
}, eb = ["aria-hidden", "aria-label"], tb = [
	"fill",
	"width",
	"height"
], nb = { key: 0 };
function rb(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", nb, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M11.5,1L2,6V8H21V6M16,10V17H19V10M2,22H21V19H2M10,10V17H13V10M4,10V17H7V10H4Z" }, null, -1)], 8, tb))], 16, eb);
}
var ib = /*#__PURE__*/ Q($6, [["render", rb]]), ab = {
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
}, ob = ["aria-hidden", "aria-label"], sb = [
	"fill",
	"width",
	"height"
], cb = { key: 0 };
function lb(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", cb, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M17.5,12A1.5,1.5 0 0,1 16,10.5A1.5,1.5 0 0,1 17.5,9A1.5,1.5 0 0,1 19,10.5A1.5,1.5 0 0,1 17.5,12M14.5,8A1.5,1.5 0 0,1 13,6.5A1.5,1.5 0 0,1 14.5,5A1.5,1.5 0 0,1 16,6.5A1.5,1.5 0 0,1 14.5,8M9.5,8A1.5,1.5 0 0,1 8,6.5A1.5,1.5 0 0,1 9.5,5A1.5,1.5 0 0,1 11,6.5A1.5,1.5 0 0,1 9.5,8M6.5,12A1.5,1.5 0 0,1 5,10.5A1.5,1.5 0 0,1 6.5,9A1.5,1.5 0 0,1 8,10.5A1.5,1.5 0 0,1 6.5,12M12,3A9,9 0 0,0 3,12A9,9 0 0,0 12,21A1.5,1.5 0 0,0 13.5,19.5C13.5,19.11 13.35,18.76 13.11,18.5C12.88,18.23 12.73,17.88 12.73,17.5A1.5,1.5 0 0,1 14.23,16H16A5,5 0 0,0 21,11C21,6.58 16.97,3 12,3Z" }, null, -1)], 8, sb))], 16, ob);
}
var ub = /*#__PURE__*/ Q(ab, [["render", lb]]), db = {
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
}, fb = ["aria-hidden", "aria-label"], pb = [
	"fill",
	"width",
	"height"
], mb = { key: 0 };
function hb(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", mb, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M19.7 12.9L14 18.6H11.7V16.3L17.4 10.6L19.7 12.9M23.1 12.1C23.1 12.4 22.8 12.7 22.5 13L20 15.5L19.1 14.6L21.7 12L21.1 11.4L20.4 12.1L18.1 9.8L20.3 7.7C20.5 7.5 20.9 7.5 21.2 7.7L22.6 9.1C22.8 9.3 22.8 9.7 22.6 10C22.4 10.2 22.2 10.4 22.2 10.6C22.2 10.8 22.4 11 22.6 11.2C22.9 11.5 23.2 11.8 23.1 12.1M3 20V4H10V9H15V10.5L17 8.5V8L11 2H3C1.9 2 1 2.9 1 4V20C1 21.1 1.9 22 3 22H15C16.1 22 17 21.1 17 20H3M11 17.1C10.8 17.1 10.6 17.2 10.5 17.2L10 15H8.5L6.4 16.7L7 14H5.5L4.5 19H6L8.9 16.4L9.5 18.7H10.5L11 18.6V17.1Z" }, null, -1)], 8, pb))], 16, fb);
}
var gb = /*#__PURE__*/ Q(db, [["render", hb]]), _b = {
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
}, vb = ["aria-hidden", "aria-label"], yb = [
	"fill",
	"width",
	"height"
], bb = { key: 0 };
function xb(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", bb, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M5,3C3.89,3 3,3.89 3,5V19C3,20.11 3.89,21 5,21H19C20.11,21 21,20.11 21,19V5C21,3.89 20.11,3 19,3H5M5,5H19V19H5V5M7,7V9H17V7H7M7,11V13H17V11H7M7,15V17H14V15H7Z" }, null, -1)], 8, yb))], 16, vb);
}
var Sb = /*#__PURE__*/ Q(_b, [["render", xb]]), Cb = {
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
}, wb = ["aria-hidden", "aria-label"], Tb = [
	"fill",
	"width",
	"height"
], Eb = { key: 0 };
function Db(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Eb, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M18.5,3.5L3.5,18.5L5.5,20.5L20.5,5.5M7,4A3,3 0 0,0 4,7A3,3 0 0,0 7,10A3,3 0 0,0 10,7A3,3 0 0,0 7,4M17,14A3,3 0 0,0 14,17A3,3 0 0,0 17,20A3,3 0 0,0 20,17A3,3 0 0,0 17,14Z" }, null, -1)], 8, Tb))], 16, wb);
}
var Ob = /*#__PURE__*/ Q(Cb, [["render", Db]]), kb = {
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
}, Ab = ["aria-hidden", "aria-label"], jb = [
	"fill",
	"width",
	"height"
], Mb = { key: 0 };
function Nb(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Mb, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M20,8H4V6H20M20,18H4V12H20M20,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V6C22,4.89 21.1,4 20,4Z" }, null, -1)], 8, jb))], 16, Ab);
}
var Pb = /*#__PURE__*/ Q(kb, [["render", Nb]]), Fb = {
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
}, Ib = ["aria-hidden", "aria-label"], Lb = [
	"fill",
	"width",
	"height"
], Rb = { key: 0 };
function zb(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Rb, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M22 6C22 4.9 21.1 4 20 4H4C2.9 4 2 4.9 2 6V18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6M20 6L12 11L4 6H20M20 18H4V8L12 13L20 8V18Z" }, null, -1)], 8, Lb))], 16, Ib);
}
var Bb = /*#__PURE__*/ Q(Fb, [["render", zb]]), Vb = {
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
}, Hb = ["aria-hidden", "aria-label"], Ub = [
	"fill",
	"width",
	"height"
], Wb = { key: 0 };
function Gb(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Wb, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z" }, null, -1)], 8, Ub))], 16, Hb);
}
var Kb = /*#__PURE__*/ Q(Vb, [["render", Gb]]), qb = {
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
}, Jb = ["aria-hidden", "aria-label"], Yb = [
	"fill",
	"width",
	"height"
], Xb = { key: 0 };
function Zb(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", Xb, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M3 4C1.9 4 1 4.9 1 6V18C1 19.1 1.9 20 3 20H13.5A6.5 6.5 0 0 1 13 18H3V8L11 13L19 8V11A6.5 6.5 0 0 1 19.5 11A6.5 6.5 0 0 1 21 11.18V6C21 4.9 20.1 4 19 4H3M3 6H19L11 11L3 6M19 12L16.75 14.25L19 16.5V15C20.38 15 21.5 16.12 21.5 17.5C21.5 17.9 21.41 18.28 21.24 18.62L22.33 19.71C22.75 19.08 23 18.32 23 17.5C23 15.29 21.21 13.5 19 13.5V12M15.67 15.29C15.25 15.92 15 16.68 15 17.5C15 19.71 16.79 21.5 19 21.5V23L21.25 20.75L19 18.5V20C17.62 20 16.5 18.88 16.5 17.5C16.5 17.1 16.59 16.72 16.76 16.38L15.67 15.29Z" }, null, -1)], 8, Yb))], 16, Jb);
}
var Qb = /*#__PURE__*/ Q(qb, [["render", Zb]]), $b = {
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
}, e8 = ["aria-hidden", "aria-label"], t8 = [
	"fill",
	"width",
	"height"
], n8 = { key: 0 };
function r8(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", n8, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M20,18H4V8H20M20,6H12L10,4H4C2.89,4 2,4.89 2,6V18A2,2 0 0,0 4,20H20A2,2 0 0,0 22,18V8C22,6.89 21.1,6 20,6Z" }, null, -1)], 8, t8))], 16, e8);
}
var i8 = /*#__PURE__*/ Q($b, [["render", r8]]), a8 = {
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
}, o8 = ["aria-hidden", "aria-label"], s8 = [
	"fill",
	"width",
	"height"
], c8 = { key: 0 };
function l8(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", c8, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1M12,3.18L19,6.3V11.22C19,12.92 18.5,14.65 17.65,16.17C16,14.94 13.26,14.5 12,14.5C10.74,14.5 8,14.94 6.35,16.17C5.5,14.65 5,12.92 5,11.22V6.3L12,3.18M12,6A3.5,3.5 0 0,0 8.5,9.5A3.5,3.5 0 0,0 12,13A3.5,3.5 0 0,0 15.5,9.5A3.5,3.5 0 0,0 12,6M12,8A1.5,1.5 0 0,1 13.5,9.5A1.5,1.5 0 0,1 12,11A1.5,1.5 0 0,1 10.5,9.5A1.5,1.5 0 0,1 12,8M12,16.5C13.57,16.5 15.64,17.11 16.53,17.84C15.29,19.38 13.7,20.55 12,21C10.3,20.55 8.71,19.38 7.47,17.84C8.37,17.11 10.43,16.5 12,16.5Z" }, null, -1)], 8, s8))], 16, o8);
}
var u8 = /*#__PURE__*/ Q(a8, [["render", l8]]), d8 = {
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
}, f8 = ["aria-hidden", "aria-label"], p8 = [
	"fill",
	"width",
	"height"
], m8 = { key: 0 };
function h8(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", m8, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M21 18H15V15H13.3C12.2 17.4 9.7 19 7 19C3.1 19 0 15.9 0 12S3.1 5 7 5C9.7 5 12.2 6.6 13.3 9H24V15H21V18M17 16H19V13H22V11H11.9L11.7 10.3C11 8.3 9.1 7 7 7C4.2 7 2 9.2 2 12S4.2 17 7 17C9.1 17 11 15.7 11.7 13.7L11.9 13H17V16M7 15C5.3 15 4 13.7 4 12S5.3 9 7 9 10 10.3 10 12 8.7 15 7 15M7 11C6.4 11 6 11.4 6 12S6.4 13 7 13 8 12.6 8 12 7.6 11 7 11Z" }, null, -1)], 8, p8))], 16, f8);
}
var g8 = /*#__PURE__*/ Q(d8, [["render", h8]]), _8 = {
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
}, v8 = ["aria-hidden", "aria-label"], y8 = [
	"fill",
	"width",
	"height"
], b8 = { key: 0 };
function x8(e, t, r, i, a, o) {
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
	}, [r.title ? (X(), H("title", b8, G(r.title), 1)) : Y("", !0), t[1] ||= n("path", { d: "M12,2A2,2 0 0,1 14,4C14,4.74 13.6,5.39 13,5.73V7H14A7,7 0 0,1 21,14H22A1,1 0 0,1 23,15V18A1,1 0 0,1 22,19H21V20A2,2 0 0,1 19,22H5A2,2 0 0,1 3,20V19H2A1,1 0 0,1 1,18V15A1,1 0 0,1 2,14H3A7,7 0 0,1 10,7H11V5.73C10.4,5.39 10,4.74 10,4A2,2 0 0,1 12,2M7.5,13A2.5,2.5 0 0,0 5,15.5A2.5,2.5 0 0,0 7.5,18A2.5,2.5 0 0,0 10,15.5A2.5,2.5 0 0,0 7.5,13M16.5,13A2.5,2.5 0 0,0 14,15.5A2.5,2.5 0 0,0 16.5,18A2.5,2.5 0 0,0 19,15.5A2.5,2.5 0 0,0 16.5,13Z" }, null, -1)], 8, y8))], 16, v8);
}
var S8 = /*#__PURE__*/ Q(_8, [["render", x8]]), C8 = () => zs("/api-keys"), w8 = (e, t, n = null) => Bs("/api-keys", { data: {
	name: e,
	scopes: t,
	rateLimit: n
} }), T8 = (e) => Us(`/api-keys/${e}`);
// src/apiKeyScopes.ts
function E8() {
	let e = Lt("rechnungswerk", "apiKeyScopes", []);
	return Array.isArray(e) ? e.filter((e) => typeof e == "string") : [];
}
// src/components/ApiKeysSection.vue?vue&type=script&setup=true&lang.ts
var D8 = { class: "rw-api-keys" }, O8 = { class: "rw-hint" }, k8 = { class: "rw-api-keys__plaintext" }, A8 = {
	key: 2,
	class: "rw-api-keys__table"
}, j8 = { class: "rw-api-keys__actions-head" }, M8 = { class: "rw-api-keys__scopes" }, N8 = {
	key: 3,
	class: "rw-hint"
}, P8 = { class: "rw-api-keys__modal" }, F8 = { class: "field" }, I8 = ["placeholder"], L8 = { class: "rw-hint" }, R8 = { class: "field" }, z8 = ["value"], B8 = { class: "field" }, V8 = ["placeholder"], H8 = { class: "rw-api-keys__actions" }, U8 = 1e4, W8 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "ApiKeysSection",
	setup(e) {
		let t = E8(), r = {
			"invoices:create": E("rechnungswerk", "Rechnungen anlegen"),
			"invoices:commit": E("rechnungswerk", "Festschreiben"),
			"invoices:send": E("rechnungswerk", "Versenden"),
			"invoices:pay": E("rechnungswerk", "Als bezahlt markieren"),
			"invoices:cancel": E("rechnungswerk", "Stornieren"),
			"invoices:read": E("rechnungswerk", "Rechnungen lesen"),
			"invoices:pdf": E("rechnungswerk", "PDF abrufen"),
			"invoices:delete": E("rechnungswerk", "Eigene Entwürfe löschen"),
			"mandates:create": E("rechnungswerk", "Mandate anlegen"),
			"mandates:read": E("rechnungswerk", "Alle Mandate lesen"),
			"mandates:revoke": E("rechnungswerk", "Selbst angelegte Mandate widerrufen")
		}, i = S([]), a = S(!1), o = S(""), s = S([]), c = S(""), l = S(!1), d = S(""), f = S(""), p = S(!1), m = S(""), h = S(!1), g = S(null), _ = S(null), ee = k(() => o.value.trim() !== "" && s.value.length > 0);
		function te(e) {
			return r[e] ?? e;
		}
		function v(e) {
			return e.map(te);
		}
		function ne(e) {
			return (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString();
		}
		async function y() {
			try {
				i.value = await C8(), d.value = "";
			} catch (e) {
				d.value = e.message ?? E("rechnungswerk", "API-Schlüssel konnten nicht geladen werden.");
			}
		}
		async function b() {
			l.value = !0, f.value = "", p.value = !1;
			try {
				let e = c.value === "" ? null : Number(c.value), t = await w8(o.value.trim(), [...s.value], e);
				m.value = t.plaintext, h.value = !1, a.value = !1, o.value = "", s.value = [], c.value = "", await y();
			} catch (e) {
				let { message: t, werkplusLimit: n } = e;
				f.value = t ?? E("rechnungswerk", "Anlegen fehlgeschlagen."), p.value = n === !0;
			} finally {
				l.value = !1;
			}
		}
		async function re() {
			let e = g.value;
			if (g.value = null, e !== null) {
				l.value = !0;
				try {
					await T8(e), await y();
				} catch (e) {
					d.value = e.message ?? E("rechnungswerk", "Widerrufen fehlgeschlagen.");
				} finally {
					l.value = !1;
				}
			}
		}
		async function ie() {
			try {
				await navigator.clipboard.writeText(m.value);
			} catch {}
			h.value = !0;
		}
		return Ht(y), (e, r) => (X(), H("div", D8, [
			n("p", O8, G(U(E)("rechnungswerk", "Ein API-Schlüssel erlaubt anderen Programmen Zugriff auf diese RechnungsWerk-Instanz, ohne eine Anmeldung. Der Schlüssel wird nur einmalig angezeigt.")), 1),
			d.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: d.value
			}, null, 8, ["text"])) : Y("", !0),
			m.value ? (X(), R(U($), {
				key: 1,
				type: "success"
			}, {
				default: A(() => [
					n("p", null, G(U(E)("rechnungswerk", "Das ist dein neuer API-Schlüssel:")), 1),
					n("p", null, [n("code", k8, G(m.value), 1)]),
					n("p", null, G(U(E)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er wird nie wieder angezeigt.")), 1),
					L(U(B), { onClick: ie }, {
						default: A(() => [V(G(h.value ? U(E)("rechnungswerk", "Kopiert") : U(E)("rechnungswerk", "Kopieren")), 1)]),
						_: 1
					})
				]),
				_: 1
			})) : Y("", !0),
			i.value.length > 0 ? (X(), H("table", A8, [n("thead", null, [n("tr", null, [
				n("th", null, G(U(E)("rechnungswerk", "Name")), 1),
				n("th", null, G(U(E)("rechnungswerk", "Schlüssel")), 1),
				n("th", null, G(U(E)("rechnungswerk", "Rechte")), 1),
				n("th", null, G(U(E)("rechnungswerk", "Anfragen pro Minute")), 1),
				n("th", null, G(U(E)("rechnungswerk", "Zuletzt verwendet")), 1),
				n("th", null, [n("span", j8, G(U(E)("rechnungswerk", "Aktionen")), 1)])
			])]), n("tbody", null, [(X(!0), H(P, null, u(i.value, (e) => (X(), H("tr", {
				key: e.id,
				class: J({ "rw-api-keys__row--revoked": e.revokedAt !== null })
			}, [
				n("td", null, G(e.name), 1),
				n("td", null, [n("code", null, G(e.keyPrefix) + "…", 1)]),
				n("td", null, [n("span", M8, G(v(e.scopes).join(", ")), 1)]),
				n("td", null, G(e.rateLimit ?? U(E)("rechnungswerk", "Standard (60)")), 1),
				n("td", null, [e.revokedAt === null ? e.lastUsedAt ? (X(), H(P, { key: 1 }, [V(G(ne(e.lastUsedAt)), 1)], 64)) : (X(), H(P, { key: 2 }, [V(G(U(E)("rechnungswerk", "nie")), 1)], 64)) : (X(), H(P, { key: 0 }, [V(G(U(E)("rechnungswerk", "Widerrufen")), 1)], 64))]),
				n("td", null, [e.revokedAt === null ? (X(), R(U(B), {
					key: 0,
					variant: "tertiary",
					disabled: l.value,
					onClick: (t) => g.value = e.id
				}, {
					default: A(() => [V(G(U(E)("rechnungswerk", "Widerrufen")), 1)]),
					_: 1
				}, 8, ["disabled", "onClick"])) : Y("", !0)])
			], 2))), 128))])])) : (X(), H("p", N8, G(U(E)("rechnungswerk", "Noch kein API-Schlüssel angelegt.")), 1)),
			L(U(B), {
				variant: "primary",
				disabled: l.value,
				onClick: r[0] ||= (e) => a.value = !0
			}, {
				default: A(() => [V(G(U(E)("rechnungswerk", "API-Schlüssel anlegen")), 1)]),
				_: 1
			}, 8, ["disabled"]),
			a.value ? (X(), R(U(Vt), {
				key: 4,
				name: U(E)("rechnungswerk", "API-Schlüssel anlegen"),
				onClose: r[5] ||= (e) => a.value = !1
			}, {
				default: A(() => [n("div", P8, [
					n("h3", null, G(U(E)("rechnungswerk", "API-Schlüssel anlegen")), 1),
					n("label", F8, [
						n("span", null, G(U(E)("rechnungswerk", "Name")), 1),
						Z(n("input", {
							ref_key: "nameInput",
							ref: _,
							"onUpdate:modelValue": r[1] ||= (e) => o.value = e,
							class: "input",
							type: "text",
							maxlength: "64",
							placeholder: U(E)("rechnungswerk", "z. B. WerkPlus")
						}, null, 8, I8), [[T, o.value]]),
						n("span", L8, G(U(E)("rechnungswerk", "Der Name ist im Protokoll für alle App-Nutzer sichtbar.")), 1)
					]),
					n("div", R8, [n("span", null, G(U(E)("rechnungswerk", "Rechte")), 1), (X(!0), H(P, null, u(U(t), (e) => (X(), H("label", {
						key: e,
						class: "rw-api-keys__scope"
					}, [Z(n("input", {
						"onUpdate:modelValue": r[2] ||= (e) => s.value = e,
						type: "checkbox",
						value: e
					}, null, 8, z8), [[je, s.value]]), V(" " + G(te(e)), 1)]))), 128))]),
					n("label", B8, [n("span", null, G(U(E)("rechnungswerk", "Anfragen pro Minute")), 1), Z(n("input", {
						"onUpdate:modelValue": r[3] ||= (e) => c.value = e,
						class: "input",
						type: "number",
						min: "1",
						max: U8,
						placeholder: U(E)("rechnungswerk", "Standard: 60")
					}, null, 8, V8), [[T, c.value]])]),
					f.value ? (X(), R(U($), {
						key: 0,
						type: "error"
					}, {
						default: A(() => [n("p", null, G(f.value), 1), p.value ? (X(), R(g4, { key: 0 })) : Y("", !0)]),
						_: 1
					})) : Y("", !0),
					n("div", H8, [L(U(B), { onClick: r[4] ||= (e) => a.value = !1 }, {
						default: A(() => [V(G(U(E)("rechnungswerk", "Abbrechen")), 1)]),
						_: 1
					}), L(U(B), {
						variant: "primary",
						disabled: l.value || !ee.value,
						onClick: b
					}, {
						default: A(() => [V(G(U(E)("rechnungswerk", "Anlegen")), 1)]),
						_: 1
					}, 8, ["disabled"])])
				])]),
				_: 1
			}, 8, ["name"])) : Y("", !0),
			L(zp, {
				open: g.value !== null,
				name: U(E)("rechnungswerk", "API-Schlüssel widerrufen"),
				message: U(E)("rechnungswerk", "Programme mit diesem Schlüssel verlieren sofort den Zugang. Widerrufen lässt sich ein Schlüssel nicht rückgängig machen. Fortfahren?"),
				confirmLabel: U(E)("rechnungswerk", "Widerrufen"),
				onClose: r[6] ||= (e) => g.value = null,
				onConfirm: re
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-a208c446"]]), G8 = Gt("/apps/rechnungswerk/api/v1/settings/mcp"), K8 = {
	async get() {
		return (await Pt.get(G8)).data;
	},
	async setSwitchedOn(e) {
		return (await Pt.put(G8, { switchedOn: e })).data;
	},
	async setKeyDays(e) {
		return (await Pt.put(G8, { keyDays: e })).data;
	},
	async blockAccess(e) {
		return (await Pt.post(`${G8}/accesses/${e}/block`)).data;
	},
	async unblockAccess(e) {
		return (await Pt.post(`${G8}/accesses/${e}/unblock`)).data;
	}
}, q8 = { class: "mcp" }, J8 = { class: "mcp__hint" }, Y8 = { class: "mcp__hint mcp__hint--small" }, X8 = {
	class: "mcp__link",
	href: "https://github.com/cpcMomentum/rechnungswerk/blob/main/docs/mcp.md",
	target: "_blank",
	rel: "noopener noreferrer"
}, Z8 = { class: "mcp__subheading" }, Q8 = { class: "mcp__row" }, $8 = { class: "mcp__hint mcp__hint--small" }, ex = { class: "mcp__subheading" }, tx = {
	key: 5,
	class: "mcp__hint"
}, nx = {
	key: 6,
	class: "mcp__scroll"
}, rx = { class: "mcp__table" }, ix = { scope: "col" }, ax = { scope: "col" }, ox = { scope: "col" }, sx = { scope: "col" }, cx = { scope: "col" }, lx = { class: "hidden-visually" }, ux = { scope: "row" }, dx = { class: "mcp__sub" }, fx = {
	key: 0,
	class: "mcp__blocked"
}, px = { class: "mcp__hint mcp__hint--small" }, mx = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "McpSettings",
	setup(e) {
		let t = S(null), r = S(!1), i = S(""), a = S(""), o = S(""), s = S("");
		async function c() {
			try {
				t.value = await K8.get(), o.value = String(t.value.keyDays);
			} catch (e) {
				i.value = e.response?.status === 403 ? E("rechnungswerk", "Den KI-Zugriff schalten nur Nextcloud-Administratoren ein.") : E("rechnungswerk", "Der Stand des KI-Zugriffs konnte nicht geladen werden.");
			}
		}
		async function l(e) {
			r.value = !0, a.value = "";
			try {
				t.value = await K8.setSwitchedOn(e);
			} catch (e) {
				a.value = d(e);
			} finally {
				r.value = !1;
			}
		}
		function d(e) {
			return e.response?.data?.error ?? E("rechnungswerk", "Die Einstellung konnte nicht gespeichert werden.");
		}
		async function f() {
			s.value = "";
			let e = Number(o.value);
			if (o.value.trim() === "" || !Number.isInteger(e)) s.value = E("rechnungswerk", "Bitte eine ganze Zahl eingeben.");
			else {
				r.value = !0;
				try {
					t.value = await K8.setKeyDays(e), o.value = String(t.value.keyDays);
				} catch (e) {
					s.value = d(e);
				} finally {
					r.value = !1;
				}
			}
		}
		function p(e) {
			if (e.via === "key") return e.keyName === null ? E("rechnungswerk", "Schlüssel (gelöscht)") : E("rechnungswerk", "Schlüssel „{name}“", { name: e.keyName });
			let t = e.credential.length > 16 ? `${e.credential.slice(0, 16)}…` : e.credential;
			return E("rechnungswerk", "OAuth-Client {id}", { id: t });
		}
		async function m(e, n) {
			r.value = !0, a.value = "";
			try {
				t.value = n ? await K8.blockAccess(e.id) : await K8.unblockAccess(e.id);
			} catch (e) {
				a.value = d(e);
			} finally {
				r.value = !1;
			}
		}
		return Ht(c), (e, c) => (X(), H("div", q8, [
			n("p", J8, G(U(E)("rechnungswerk", "Claude kann RechnungsWerk über MCP lesen, Rechnungsentwürfe anlegen, festschreiben, stornieren und versenden, immer mit den Rechten der angemeldeten Person. Löschen, Angebote und Einstellungen bleiben der Oberfläche vorbehalten.")), 1),
			i.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: i.value
			}, null, 8, ["text"])) : Y("", !0),
			t.value ? (X(), H(P, { key: 1 }, [
				t.value.licensed ? Y("", !0) : (X(), R(U($), {
					key: 0,
					type: "info"
				}, {
					default: A(() => [n("p", null, G(U(E)("rechnungswerk", "Der KI-Zugriff über MCP ist Teil von WerkPlus. Ohne WerkPlus-Lizenz weist RechnungsWerk jede Anfrage von Claude ab, die Einstellungen bleiben gespeichert.")), 1), L(g4)]),
					_: 1
				})),
				L(U(wt), {
					modelValue: t.value.switchedOn,
					disabled: r.value || !t.value.licensed && !t.value.switchedOn,
					type: "switch",
					"onUpdate:modelValue": l
				}, {
					default: A(() => [V(G(U(E)("rechnungswerk", "MCP-Endpunkt eingeschaltet")), 1)]),
					_: 1
				}, 8, ["modelValue", "disabled"]),
				a.value ? (X(), R(U($), {
					key: 1,
					type: "error",
					text: a.value
				}, null, 8, ["text"])) : Y("", !0),
				t.value.switchedOn && t.value.ready ? (X(), R(U($), {
					key: 2,
					type: "success"
				}, {
					default: A(() => [n("p", null, G(U(E)("rechnungswerk", "Der Endpunkt ist eingerichtet. In Claude wird diese Adresse eingetragen:")), 1), n("p", null, [n("code", null, G(t.value.resourceUrl), 1)])]),
					_: 1
				})) : t.value.switchedOn && t.value.problems.length ? (X(), R(U($), {
					key: 3,
					type: "warning"
				}, {
					default: A(() => [(X(!0), H(P, null, u(t.value.problems, (e) => (X(), H("p", {
						key: e,
						class: "mcp__problem"
					}, G(e), 1))), 128))]),
					_: 1
				})) : Y("", !0),
				n("p", Y8, [V(G(U(E)("rechnungswerk", "Für Schlüssel ist kein occ nötig: Die Endpunkt-URL wird beim Einschalten automatisch gesetzt, und die Nutzer erzeugen ihre Schlüssel selbst in RechnungsWerk unter Einstellungen › KI-Zugriff. Nur die zugelassenen oidc-Clients für claude.ai werden weiterhin per occ eingetragen. Die Schritte stehen in der Anleitung.")) + " ", 1), n("a", X8, G(U(E)("rechnungswerk", "Anleitung öffnen")), 1)]),
				n("h4", Z8, G(U(E)("rechnungswerk", "Gültigkeit neuer Schlüssel")), 1),
				s.value ? (X(), R(U($), {
					key: 4,
					type: "error",
					text: s.value
				}, null, 8, ["text"])) : Y("", !0),
				n("div", Q8, [L(U(gt), {
					id: "mcp-key-days",
					modelValue: o.value,
					"onUpdate:modelValue": c[0] ||= (e) => o.value = e,
					class: "mcp__days",
					type: "number",
					min: t.value.minKeyDays,
					max: t.value.maxKeyDays,
					labelOutside: !0,
					label: U(E)("rechnungswerk", "Gültigkeit neuer Schlüssel (Tage)"),
					disabled: r.value
				}, null, 8, [
					"modelValue",
					"min",
					"max",
					"label",
					"disabled"
				]), L(U(B), {
					disabled: r.value || o.value === String(t.value.keyDays),
					onClick: f
				}, {
					default: A(() => [V(G(U(E)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])]),
				n("p", $8, G(U(E)("rechnungswerk", "Zwischen {min} und {max} Tagen. Gilt für Schlüssel, die danach erzeugt werden.", {
					min: String(t.value.minKeyDays),
					max: String(t.value.maxKeyDays)
				})), 1),
				n("h4", ex, G(U(E)("rechnungswerk", "Zugänge")), 1),
				t.value.accesses.length === 0 ? (X(), H("p", tx, G(U(E)("rechnungswerk", "Noch keine Verbindungen.")), 1)) : (X(), H("div", nx, [n("table", rx, [n("thead", null, [n("tr", null, [
					n("th", ix, G(U(E)("rechnungswerk", "Person")), 1),
					n("th", ax, G(U(E)("rechnungswerk", "Seit")), 1),
					n("th", ox, G(U(E)("rechnungswerk", "Zuletzt benutzt")), 1),
					n("th", sx, G(U(E)("rechnungswerk", "Status")), 1),
					n("th", cx, [n("span", lx, G(U(E)("rechnungswerk", "Aktionen")), 1)])
				])]), n("tbody", null, [(X(!0), H(P, null, u(t.value.accesses, (e) => (X(), H("tr", { key: e.id }, [
					n("th", ux, [V(G(e.displayName) + " ", 1), n("span", dx, G(p(e)), 1)]),
					n("td", null, G(U(m4)(e.firstSeen)), 1),
					n("td", null, G(U(m4)(e.lastUsed)), 1),
					n("td", null, [e.blockedAt === null ? (X(), H(P, { key: 1 }, [V(G(U(E)("rechnungswerk", "Aktiv")), 1)], 64)) : (X(), H("span", fx, G(U(E)("rechnungswerk", "Gesperrt")), 1))]),
					n("td", null, [e.blockedAt === null ? (X(), R(U(B), {
						key: 1,
						disabled: r.value,
						onClick: (t) => m(e, !0)
					}, {
						default: A(() => [V(G(U(E)("rechnungswerk", "Sperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : (X(), R(U(B), {
						key: 0,
						disabled: r.value,
						onClick: (t) => m(e, !1)
					}, {
						default: A(() => [V(G(U(E)("rechnungswerk", "Entsperren")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"]))])
				]))), 128))])])])),
				n("p", px, G(U(E)("rechnungswerk", "Alle Zugänge auf einmal sperrst du, indem du den MCP-Endpunkt ausschaltest.")), 1)
			], 64)) : Y("", !0)
		]));
	}
}), [["__scopeId", "data-v-811d8800"]]), hx = () => zs("/license"), gx = (e) => Hs("/license", { key: e }), _x = () => Bs("/license/trial", {}), vx = () => Bs("/license/refresh", {}), yx = () => Us("/license"), bx = { class: "rw-werkplus" }, xx = { class: "rw-hint" }, Sx = ["href"], Cx = { key: 0 }, wx = { key: 1 }, Tx = ["href"], Ex = {
	key: 6,
	class: "rw-werkplus__facts"
}, Dx = {
	key: 7,
	class: "rw-hint"
}, Ox = {
	key: 8,
	class: "rw-field"
}, kx = ["placeholder"], Ax = {
	key: 9,
	class: "rw-hint"
}, jx = { class: "rw-werkplus__actions" }, Mx = { class: "rw-werkplus__privacy" }, Nx = { class: "rw-werkplus__label" }, Px = { class: "rw-hint" }, Fx = { class: "rw-hint" }, Ix = { class: "rw-hint" }, Lx = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "WerkPlusSettings",
	setup(e) {
		let t = Ys(), r = S(null), i = S(""), a = S(!1), o = S(""), s = S(""), c = S(""), l = S(""), u = S(""), d = S(!1), f = S(!1), p = ["TRIAL_ALREADY_USED"], m = k(() => r.value?.canManage === !0 && !r.value.storeTooNew), h = k(() => r.value?.state === "valid" || r.value?.state === "grace"), g = k(() => r.value?.trial === !0 && h.value), _ = k(() => r.value?.trialEnded === !0 || r.value?.trial === !0 && r.value.state === "expired"), ee = k(() => r.value?.tier === "werkplus" ? r.value.trial ? E("rechnungswerk", "WerkPlus – Testzeitraum") : "WerkPlus" : E("rechnungswerk", "Frei")), te = k(() => {
			let e = r.value;
			return !e || e.storeTooNew ? "" : e.keySet ? g.value || _.value ? E("rechnungswerk", "Jetzt kaufen") : "" : E("rechnungswerk", "WerkPlus kaufen");
		}), v = k(() => g.value || _.value), ne = k(() => {
			let e = r.value?.licenseValidUntil, t = e ? Math.max(0, Math.ceil((new Date(e).getTime() - Date.now()) / 864e5)) : 0;
			return t === 1 ? E("rechnungswerk", "noch 1 Tag") : E("rechnungswerk", "noch {days} Tage", { days: t });
		}), y = k(() => {
			let e = r.value;
			if (!e) return null;
			if (_.value) return {
				type: "warning",
				text: E("rechnungswerk", "Der Testzeitraum ist beendet. RechnungsWerk arbeitet im freien Umfang weiter, deine Daten bleiben erhalten.")
			};
			switch (e.state) {
				case "valid": return {
					type: "success",
					text: E("rechnungswerk", "WerkPlus ist aktiv.")
				};
				case "grace": return {
					type: "warning",
					text: E("rechnungswerk", "Die Lizenz ist abgelaufen und konnte noch nicht erneuert werden. Die Funktionen bleiben bis {date} erhalten.", { date: e.graceUntil ? b(e.graceUntil) : "" })
				};
				case "expired": return {
					type: "error",
					text: E("rechnungswerk", "Die Lizenz ist abgelaufen. RechnungsWerk arbeitet im freien Umfang weiter.")
				};
				case "invalid": return {
					type: "error",
					text: E("rechnungswerk", "Der gespeicherte Lizenznachweis ist ungültig. Bitte prüfe die Lizenz erneut.")
				};
				default: return null;
			}
		});
		function b(e) {
			return new Date(e).toLocaleDateString();
		}
		function re(e) {
			return new Date(e).getTime() <= Date.now();
		}
		function ie(e) {
			return new Date(e).toLocaleString();
		}
		async function ae() {
			try {
				r.value = await hx(), o.value = "";
			} catch (e) {
				o.value = e.message ?? E("rechnungswerk", "Lizenzstatus konnte nicht geladen werden.");
			}
		}
		async function oe(e) {
			a.value = !0, s.value = "", c.value = "", l.value = "";
			try {
				r.value = await e(), i.value = "";
			} catch (e) {
				let { message: t, code: n } = e, r = t ?? E("rechnungswerk", "WerkPlus hat einen Fehler gemeldet. Bitte versuche es später erneut.");
				n && p.includes(n) ? l.value = r : (s.value = r, c.value = n ?? ""), await ae();
			} finally {
				a.value = !1;
			}
		}
		function x() {
			return u.value = "", oe(() => gx(i.value.trim()));
		}
		function se() {
			return f.value = !1, u.value = "", oe(async () => {
				let e = await _x();
				return u.value = e.key, e.status;
			});
		}
		function C() {
			return oe(vx);
		}
		function w() {
			return d.value = !1, u.value = "", oe(yx);
		}
		return Ht(ae), (e, p) => (X(), H("div", bx, [
			n("p", xx, [V(G(U(E)("rechnungswerk", "Mit einem WerkPlus-Schlüssel schaltet RechnungsWerk zusätzliche Funktionen frei. Ohne Schlüssel bleibt alles, wie es ist.")) + " " + G(U(E)("rechnungswerk", "Der Schlüssel gilt für alle Werk-Apps dieser Nextcloud und muss nur in einer davon eingetragen werden.")) + " ", 1), U(t).features ? (X(), H("a", {
				key: 0,
				class: "rw-werkplus__link",
				href: U(t).features,
				target: "_blank",
				rel: "noopener noreferrer"
			}, G(U(E)("rechnungswerk", "Welche Funktionen WerkPlus bietet")), 9, Sx)) : Y("", !0)]),
			o.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: o.value
			}, null, 8, ["text"])) : Y("", !0),
			r.value ? (X(), H(P, { key: 1 }, [
				r.value.storeTooNew ? (X(), R(U($), {
					key: 0,
					type: "warning",
					text: U(E)("rechnungswerk", "Eine andere Werk-App hat die Lizenz in einem neueren Format gespeichert. Bitte aktualisiere RechnungsWerk.")
				}, null, 8, ["text"])) : Y("", !0),
				y.value ? (X(), R(U($), {
					key: 1,
					type: y.value.type,
					text: y.value.text
				}, null, 8, ["type", "text"])) : Y("", !0),
				u.value ? (X(), R(U($), {
					key: 2,
					type: "success",
					class: "rw-werkplus__trial-key"
				}, {
					default: A(() => [
						h.value ? (X(), H("p", Cx, G(U(E)("rechnungswerk", "Der Testzeitraum läuft. Das ist dein WerkPlus-Schlüssel:")), 1)) : (X(), H("p", wx, G(U(E)("rechnungswerk", "Der Testzeitraum ist gestartet, die Lizenz konnte aber noch nicht geprüft werden. Mit „Jetzt prüfen“ versuchst du es erneut. Das ist dein WerkPlus-Schlüssel:")), 1)),
						n("p", null, [n("code", null, G(u.value), 1)]),
						n("p", null, G(U(E)("rechnungswerk", "Bitte bewahre ihn sicher auf. Er ist hinterlegt, wird aber nur jetzt vollständig angezeigt.")), 1)
					]),
					_: 1
				})) : Y("", !0),
				l.value ? (X(), R(U($), {
					key: 3,
					type: "info",
					text: l.value
				}, null, 8, ["text"])) : Y("", !0),
				s.value ? (X(), R(U($), {
					key: 4,
					type: "error"
				}, {
					default: A(() => [n("p", null, G(s.value), 1), c.value === "TRIAL_UNAVAILABLE" && U(t).trial ? (X(), H("a", {
						key: 0,
						class: "rw-werkplus__link",
						href: U(t).trial,
						target: "_blank",
						rel: "noopener noreferrer"
					}, G(U(E)("rechnungswerk", "Testzeitraum auf werkwolke.de")), 9, Tx)) : Y("", !0)]),
					_: 1
				})) : r.value.lastError && !_.value ? (X(), R(U($), {
					key: 5,
					type: "warning",
					text: r.value.lastError.message
				}, null, 8, ["text"])) : Y("", !0),
				r.value.keySet ? (X(), H("dl", Ex, [
					n("dt", null, G(U(E)("rechnungswerk", "Tarif")), 1),
					n("dd", null, G(ee.value), 1),
					g.value && r.value.licenseValidUntil ? (X(), H(P, { key: 0 }, [n("dt", null, G(U(E)("rechnungswerk", "Testzeitraum läuft bis")), 1), n("dd", null, G(b(r.value.licenseValidUntil)) + " (" + G(ne.value) + ")", 1)], 64)) : !r.value.trial && r.value.licenseValidUntil && h.value ? (X(), H(P, { key: 1 }, [re(r.value.licenseValidUntil) ? (X(), H(P, { key: 0 }, [n("dt", null, G(U(E)("rechnungswerk", "Laufzeit")), 1), n("dd", null, G(U(E)("rechnungswerk", "abgelaufen, Karenz bis {date}", { date: r.value.graceUntil ? b(r.value.graceUntil) : "" })), 1)], 64)) : (X(), H(P, { key: 1 }, [n("dt", null, G(U(E)("rechnungswerk", "Laufzeit bis")), 1), n("dd", null, G(b(r.value.licenseValidUntil)), 1)], 64))], 64)) : Y("", !0),
					r.value.licensedEmployees ? (X(), H(P, { key: 2 }, [n("dt", null, G(U(E)("rechnungswerk", "Lizenzierte Mitarbeitende")), 1), n("dd", null, G(r.value.licensedEmployees), 1)], 64)) : Y("", !0),
					n("dt", null, G(U(E)("rechnungswerk", "Letzte erfolgreiche Prüfung")), 1),
					n("dd", null, G(r.value.lastCheckAt ? ie(r.value.lastCheckAt) : U(E)("rechnungswerk", "noch keine")), 1),
					n("dt", null, G(U(E)("rechnungswerk", "Schlüssel")), 1),
					n("dd", null, G(r.value.keyHint), 1)
				])) : Y("", !0),
				!r.value.canManage && !r.value.storeTooNew ? (X(), H("p", Dx, G(U(E)("rechnungswerk", "Den Schlüssel können nur Nextcloud-Admins eintragen oder entfernen, weil er für alle Werk-Apps dieser Nextcloud gilt.")), 1)) : Y("", !0),
				m.value ? (X(), H("label", Ox, [n("span", null, G(U(E)("rechnungswerk", "WerkPlus-Schlüssel")), 1), Z(n("input", {
					"onUpdate:modelValue": p[0] ||= (e) => i.value = e,
					class: "rw-input",
					type: "text",
					autocomplete: "off",
					spellcheck: "false",
					placeholder: r.value.keySet ? U(E)("rechnungswerk", "gespeichert, leer lassen") : "wp_…"
				}, null, 8, kx), [[T, i.value]])])) : Y("", !0),
				v.value ? (X(), H("p", Ax, G(U(E)("rechnungswerk", "Mit dem Kauf bekommst du einen eigenen Schlüssel. Trage ihn hier ein, er ersetzt den Testschlüssel.")), 1)) : Y("", !0),
				n("div", jx, [
					m.value ? (X(), R(U(B), {
						key: 0,
						variant: "primary",
						disabled: a.value || !i.value.trim() && !r.value.keySet,
						onClick: x
					}, {
						default: A(() => [V(G(r.value.keySet ? U(E)("rechnungswerk", "Speichern und prüfen") : U(E)("rechnungswerk", "Schlüssel prüfen und speichern")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0),
					m.value && !r.value.keySet ? (X(), R(U(B), {
						key: 1,
						disabled: a.value,
						onClick: p[1] ||= (e) => f.value = !0
					}, {
						default: A(() => [V(G(U(E)("rechnungswerk", "30 Tage testen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0),
					te.value && U(t).buy ? (X(), R(U(B), {
						key: 2,
						href: U(t).buy,
						target: "_blank"
					}, {
						default: A(() => [V(G(te.value), 1)]),
						_: 1
					}, 8, ["href"])) : Y("", !0),
					r.value.keySet && !r.value.storeTooNew ? (X(), R(U(B), {
						key: 3,
						disabled: a.value,
						onClick: C
					}, {
						default: A(() => [V(G(U(E)("rechnungswerk", "Jetzt prüfen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0),
					m.value && r.value.keySet ? (X(), R(U(B), {
						key: 4,
						variant: "tertiary",
						disabled: a.value,
						onClick: p[2] ||= (e) => d.value = !0
					}, {
						default: A(() => [V(G(U(E)("rechnungswerk", "Schlüssel entfernen")), 1)]),
						_: 1
					}, 8, ["disabled"])) : Y("", !0)
				]),
				n("div", Mx, [
					n("span", Nx, G(U(E)("rechnungswerk", "Was an WerkPlus übertragen wird")), 1),
					n("p", Px, G(U(E)("rechnungswerk", "Eine aus dieser Nextcloud abgeleitete Kennung, die Versionen der aktivierten Werk-Apps und, sobald vorhanden, der Schlüssel. Nicht übertragen werden Rechnungen, Kunden oder andere Belegdaten, Personendaten, Nextcloud-Benutzer- oder Datei-IDs.")), 1),
					n("p", Fx, G(U(E)("rechnungswerk", "Die Lizenz wird auf diesem Server geprüft. Ist WerkPlus nicht erreichbar, arbeitet RechnungsWerk normal weiter.")), 1),
					n("p", Ix, [V(G(U(E)("rechnungswerk", "Kennung dieser Nextcloud:")) + " ", 1), n("code", null, G(r.value.instanceUuid), 1)])
				])
			], 64)) : Y("", !0),
			L(zp, {
				open: f.value,
				name: U(E)("rechnungswerk", "WerkPlus 30 Tage testen"),
				message: U(E)("rechnungswerk", "Der Testzeitraum läuft 30 Tage, braucht keine Zahlungsdaten, gilt für alle Werk-Apps dieser Nextcloud und ist je Nextcloud nur einmal möglich. Jetzt starten?"),
				confirmLabel: U(E)("rechnungswerk", "Testzeitraum starten"),
				onClose: p[3] ||= (e) => f.value = !1,
				onConfirm: se
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(zp, {
				open: d.value,
				name: U(E)("rechnungswerk", "WerkPlus-Schlüssel entfernen"),
				message: U(E)("rechnungswerk", "Der Schlüssel wird für alle Werk-Apps dieser Nextcloud entfernt, sie arbeiten danach im freien Umfang. Den Schlüssel kannst du jederzeit wieder eintragen. Fortfahren?"),
				confirmLabel: U(E)("rechnungswerk", "Entfernen"),
				onClose: p[4] ||= (e) => d.value = !1,
				onConfirm: w
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-6a87e4b9"]]);
function Rx(e) {
	if (typeof e != "string") return null;
	let t = e.trim().replace(/^#/, "");
	if (t.length === 3 && (t = t.split("").map((e) => e + e).join("")), !/^[0-9a-fA-F]{6}$/.test(t)) return null;
	let n = (e) => {
		let t = e / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	}, r = parseInt(t, 16);
	return .2126 * n(r >> 16 & 255) + .7152 * n(r >> 8 & 255) + .0722 * n(r & 255);
}
function zx(e, t) {
	let [n, r] = e > t ? [e, t] : [t, e];
	return (n + .05) / (r + .05);
}
function Bx(e) {
	let t = Rx(e);
	return t === null ? "#000000" : zx(t, 1) >= zx(t, 0) ? "#ffffff" : "#000000";
}
function Vx(e) {
	let t = Rx(e);
	return t !== null && zx(t, 1) < 4.5;
}
// src/utils/invoiceNumber.ts
function Hx(e, t, n, r, i) {
	return e.replace(/\{YYYY\}/g, String(n).padStart(4, "0")).replace(/\{YY\}/g, String(n % 100).padStart(2, "0")).replace(/\{MM\}/g, String(r).padStart(2, "0")).replace(/\{DD\}/g, String(i).padStart(2, "0")).replace(/\{(#+)\}/g, (e, n) => String(t).padStart(n.length, "0"));
}
// src/utils/fileName.ts
var Ux = {
	ä: "ae",
	ö: "oe",
	ü: "ue",
	ß: "ss",
	Ä: "Ae",
	Ö: "Oe",
	Ü: "Ue"
};
function Wx(e, t) {
	let n = (e) => String(e).padStart(2, "0"), r = {
		"{nummer}": t.nummer,
		"{YYYY}": String(t.date.getFullYear()),
		"{MM}": n(t.date.getMonth() + 1),
		"{DD}": n(t.date.getDate()),
		"{kunde}": t.kunde.replace(/[äöüßÄÖÜ]/g, (e) => Ux[e] ?? e),
		"{typ}": t.typ
	}, i = e.replace(/\{nummer\}|\{YYYY\}|\{MM\}|\{DD\}|\{kunde\}|\{typ\}/g, (e) => r[e]);
	return i = i.replace(/[/\\:*?"<>|]/g, "-").replace(/\s+/g, " ").replace(/^[\s.]+|[\s.]+$/g, "").slice(0, 120), (i || "rechnung-1") + ".pdf";
}
// src/views/SettingsView.vue?vue&type=script&setup=true&lang.ts
var Gx = { class: "rw-view rw-view--narrow" }, Kx = { class: "rw-settings-title" }, qx = {
	key: 0,
	class: "rw-settingspage"
}, Jx = { class: "rw-settingspage__content" }, Yx = { class: "rw-section" }, Xx = { class: "rw-field" }, Zx = { class: "rw-field" }, Qx = { class: "rw-form-row" }, $x = { class: "rw-field" }, e5 = { class: "rw-field" }, t5 = { class: "rw-form-row" }, n5 = { class: "rw-field" }, r5 = ["placeholder"], i5 = { class: "rw-field" }, a5 = ["placeholder"], o5 = { class: "rw-form-row" }, s5 = { class: "rw-field" }, c5 = ["placeholder"], l5 = { class: "rw-field" }, u5 = ["placeholder"], d5 = { class: "rw-field" }, f5 = ["placeholder"], p5 = { class: "rw-hint" }, m5 = { class: "rw-form-row" }, h5 = { class: "rw-field" }, g5 = { class: "rw-field" }, _5 = { class: "rw-field" }, v5 = { class: "rw-hint" }, y5 = { class: "rw-field" }, b5 = ["value"], x5 = { class: "rw-hint" }, S5 = { class: "rw-section" }, C5 = { class: "rw-form-row" }, w5 = { class: "rw-field" }, T5 = { class: "rw-field" }, E5 = { class: "rw-field" }, D5 = { class: "rw-hint" }, O5 = { class: "rw-field" }, k5 = ["placeholder"], A5 = { class: "rw-form-row" }, j5 = { class: "rw-field" }, M5 = { class: "rw-field" }, N5 = { class: "rw-hint" }, P5 = { class: "rw-section" }, F5 = { class: "rw-field rw-field--inline" }, I5 = { class: "rw-accent" }, L5 = ["aria-label"], R5 = { class: "rw-field" }, z5 = { class: "rw-accent-preview" }, B5 = { class: "rw-hint" }, V5 = {
	key: 0,
	class: "rw-hint"
}, H5 = { class: "rw-field" }, U5 = { class: "rw-logo" }, W5 = ["src", "alt"], G5 = {
	key: 1,
	class: "rw-logo__empty"
}, K5 = { class: "rw-logo__actions" }, q5 = { class: "rw-hint" }, J5 = { class: "rw-field" }, Y5 = { class: "rw-hint" }, X5 = { class: "rw-field" }, Z5 = { class: "rw-hint" }, Q5 = { class: "rw-field" }, $5 = ["placeholder"], e7 = { class: "rw-hint" }, t7 = { class: "rw-section" }, n7 = { class: "rw-field" }, r7 = { class: "rw-hint" }, i7 = { class: "rw-field" }, a7 = { class: "rw-hint" }, o7 = { class: "rw-field rw-reset-mode" }, s7 = { class: "rw-hint" }, c7 = { class: "rw-section" }, l7 = { class: "rw-field" }, u7 = { class: "rw-hint" }, d7 = { class: "rw-field rw-reset-mode" }, f7 = { class: "rw-hint" }, p7 = { class: "rw-section" }, m7 = { class: "rw-field" }, h7 = { class: "rw-hint" }, g7 = { class: "rw-section" }, _7 = {
	key: 0,
	class: "rw-field"
}, v7 = ["placeholder"], y7 = { class: "rw-hint" }, b7 = {
	key: 1,
	class: "rw-field tax-rate-field"
}, x7 = ["value"], S7 = { class: "rw-field" }, C7 = ["onUpdate:modelValue", "aria-label"], w7 = ["onUpdate:modelValue", "placeholder"], T7 = { class: "rw-hint" }, E7 = { class: "rw-field" }, D7 = ["placeholder"], O7 = { class: "rw-section" }, k7 = { class: "rw-field rw-field--narrow" }, A7 = { class: "rw-hint" }, j7 = { class: "rw-section" }, M7 = { class: "rw-field" }, N7 = { class: "rw-hint" }, P7 = { class: "rw-form-row" }, F7 = { class: "rw-field" }, I7 = { class: "rw-field" }, L7 = { class: "rw-section" }, R7 = { class: "rw-field" }, z7 = { class: "rw-archive-folder" }, B7 = {
	key: 0,
	class: "rw-archive-folder__path"
}, V7 = {
	key: 1,
	class: "rw-archive-folder__empty"
}, H7 = { class: "rw-field" }, U7 = ["placeholder"], W7 = { class: "rw-hint" }, G7 = { class: "rw-section" }, K7 = { class: "rw-hint" }, q7 = { class: "rw-form-row" }, J7 = { class: "rw-field" }, Y7 = { class: "rw-field rw-field--narrow" }, X7 = { class: "rw-field rw-field--narrow" }, Z7 = { value: "none" }, Q7 = { class: "rw-form-row" }, $7 = { class: "rw-field" }, e9 = { class: "rw-field" }, t9 = ["placeholder"], n9 = { class: "smtp-test" }, r9 = { class: "rw-section" }, i9 = { class: "rw-hint" }, a9 = { class: "rw-form-row" }, o9 = { class: "rw-field" }, s9 = { class: "rw-field rw-field--narrow" }, c9 = { class: "rw-field rw-field--narrow" }, l9 = { class: "rw-form-row" }, u9 = { class: "rw-field" }, d9 = { class: "rw-field" }, f9 = ["placeholder"], p9 = { class: "rw-section" }, m9 = { class: "rw-hint" }, h9 = { class: "rw-section" }, g9 = { class: "rw-hint rw-access-intro" }, _9 = { class: "rw-access-group" }, v9 = { class: "rw-access-label" }, y9 = { class: "rw-hint rw-access-desc" }, b9 = { class: "rw-access-group" }, x9 = { class: "rw-access-label" }, S9 = { class: "rw-hint rw-access-desc" }, C9 = { class: "rw-section" }, w9 = { class: "rw-section" }, T9 = { class: "rw-section" }, E9 = { class: "rw-action-bar" }, D9 = /*#__PURE__*/ Q(/* @__PURE__ */ W({
	__name: "SettingsView",
	setup(e) {
		let t = Kr(), r = Vu(), i = zm(), a = S([]);
		x(() => r.settings, () => {
			if (r.settings === null) return;
			let e = r.taxRateOptions;
			a.value = e.map((e) => ({
				percentInput: ed(e.rateBp),
				label: e.label ?? ""
			}));
		}, { immediate: !0 });
		let o = S(null), s = [
			{
				value: "left",
				label: E("rechnungswerk", "Links")
			},
			{
				value: "center",
				label: E("rechnungswerk", "Mittig")
			},
			{
				value: "right",
				label: E("rechnungswerk", "Rechts")
			}
		], c = {
			customerNumber: E("rechnungswerk", "Kundennummer"),
			contactPerson: E("rechnungswerk", "Ansprechpartner"),
			orderNumber: E("rechnungswerk", "Bestellnummer"),
			referenceNumber: E("rechnungswerk", "Referenznummer"),
			buyerReference: E("rechnungswerk", "Leitweg-ID"),
			contractNumber: E("rechnungswerk", "Vertragsnummer"),
			projectReference: E("rechnungswerk", "Projekt"),
			supplierNumber: E("rechnungswerk", "Lieferantennummer")
		}, l = Mu.map((e) => ({
			value: e,
			label: c[e]
		}));
		function d(e, t) {
			o.value && (o.value.infoHidden = K6(o.value.infoHidden, e, t));
		}
		let f = S([]), p = k(() => {
			let e = f.value, t = o.value?.timezone ?? "";
			return t !== "" && !e.includes(t) && (e = [t, ...e]), [{
				id: "",
				label: E("rechnungswerk", "Automatisch")
			}, ...e.map((e) => ({
				id: e,
				label: e
			}))];
		}), m = k({
			get: () => o.value?.timezone ?? "",
			set(e) {
				o.value && (o.value.timezone = e || null);
			}
		}), h = k(() => !!o.value?.vatId?.trim() || !!o.value?.registerNumber?.trim()), g = k(() => [
			{
				label: E("rechnungswerk", "Firma"),
				items: [
					{
						key: "firma",
						label: E("rechnungswerk", "Firma"),
						icon: Q6
					},
					{
						key: "bank",
						label: E("rechnungswerk", "Bankverbindung"),
						icon: ib
					},
					{
						key: "branding",
						label: E("rechnungswerk", "Branding"),
						icon: ub
					}
				]
			},
			{
				label: E("rechnungswerk", "Belege"),
				items: [
					{
						key: "rechnungsnummer",
						label: E("rechnungswerk", "Rechnungsnummer"),
						icon: os
					},
					{
						key: "angebotsnummer",
						label: E("rechnungswerk", "Angebotsnummer"),
						icon: gb
					},
					{
						key: "dateiname",
						label: E("rechnungswerk", "PDF-Dateiname"),
						icon: $a
					},
					{
						key: "texte",
						label: E("rechnungswerk", "Standardtexte"),
						icon: Sb
					}
				]
			},
			{
				label: E("rechnungswerk", "Buchhaltung"),
				items: [{
					key: "steuer",
					label: E("rechnungswerk", "Steuer"),
					icon: Ob
				}, {
					key: "zahlung",
					label: E("rechnungswerk", "Zahlung"),
					icon: Pb
				}]
			},
			{
				label: E("rechnungswerk", "Versand"),
				items: [
					{
						key: "versand",
						label: E("rechnungswerk", "Versand"),
						icon: Bb
					},
					{
						key: "smtp",
						label: E("rechnungswerk", "Eigenes SMTP-Konto"),
						icon: Kb
					},
					{
						key: "datev",
						label: E("rechnungswerk", "DATEV-Rückmeldung"),
						icon: Qb
					}
				]
			},
			{
				label: E("rechnungswerk", "Ablage & Zugriff"),
				items: [{
					key: "ablage",
					label: E("rechnungswerk", "Ablage in Nextcloud"),
					icon: i8
				}, {
					key: "zugriff",
					label: E("rechnungswerk", "Zugriff & Administration"),
					icon: u8
				}]
			},
			{
				label: E("rechnungswerk", "Lizenz"),
				items: [
					{
						key: "werkplus",
						label: E("rechnungswerk", "WerkPlus"),
						icon: g8
					},
					{
						key: "apikeys",
						label: E("rechnungswerk", "API-Schlüssel"),
						icon: S8
					},
					{
						key: "mcp",
						label: E("rechnungswerk", "KI-Zugriff über MCP"),
						icon: i4
					}
				]
			}
		]), _ = S("firma");
		function ee() {
			t.push({ name: "text-snippets" });
		}
		let te = S(null), v = S(!1), ne = S(""), y = S(null);
		async function re(e) {
			ne.value = e, await mt(), y.value?.scrollIntoView({
				behavior: "smooth",
				block: "center"
			});
		}
		let ie = S(!1), ae = S(!1), oe = S(!1), se = S(!1), C = S(!1), w = S(0), ce = S((/* @__PURE__ */ new Date()).getFullYear()), le = S((/* @__PURE__ */ new Date()).getMonth() + 1), ue = S((/* @__PURE__ */ new Date()).getDate()), de = S(null), fe = S(0), D = S(null), pe = S(null), me = k(() => o.value?.accentColor || "#2c3e50"), he = k(() => ({
			background: me.value,
			color: Bx(me.value)
		})), ge = k(() => Vx(me.value));
		function _e(e) {
			o.value && (o.value.accentColor = e ?? null);
		}
		let ve = S([]), O = S([]), ye = S([]), j = S(!1), be = S(!1), M = S(""), xe = null, N = S(""), Se = S(""), Ce = S(!1), we = S(""), Te = S(!1), Ee = S(!1), De = k(() => o.value?.logoFileId ? Ru(o.value.logoFileId) : ""), Oe = k(() => j.value ? E("rechnungswerk", "Suche läuft\xA0…") : M.value.trim().length < 2 ? E("rechnungswerk", "Tippe einen Namen (mind. 2 Zeichen), um Nutzer oder Gruppen zu finden.") : E("rechnungswerk", "Keine Treffer.")), ke = k(() => o.value?.numberResetMode === "continuous" || ce.value === de.value ? w.value : 0), Ae = k(() => ke.value + 1), je = k(() => {
			if (!o.value) return "";
			let e = pe.value && pe.value > 0 ? pe.value : Ae.value;
			return Hx(o.value.numberFormat || "RE-{YYYY}-{####}", e, ce.value, le.value, ue.value);
		}), Me = k(() => {
			if (!o.value) return "";
			let e = o.value.quoteNumberResetMode === "continuous" || ce.value === D.value ? fe.value : 0;
			return Hx(o.value.quoteNumberFormat || "AN-{YYYY}-{####}", e + 1, ce.value, le.value, ue.value);
		}), Ne = k(() => o.value ? Wx(o.value.fileNameFormat || "{nummer}", {
			nummer: je.value,
			date: /* @__PURE__ */ new Date(),
			kunde: "Muster GmbH",
			typ: "Rechnung"
		}) : "");
		Ht(async () => {
			try {
				await r.fetch(), F();
				let e = await dc();
				ve.value = Pe(e.admins), O.value = Pe(e.users);
			} catch (e) {
				Ze(e, E("rechnungswerk", "Laden fehlgeschlagen"));
			}
		});
		function Pe(e) {
			return e.map((e) => ({
				id: e,
				type: e.startsWith("group:") ? "group" : "user",
				displayName: e.replace(/^(user|group):/, "")
			}));
		}
		function Fe(e) {
			M.value = e, xe && clearTimeout(xe), e.trim().length < 2 ? (ye.value = [], j.value = !1) : (j.value = !0, xe = setTimeout(async () => {
				try {
					ye.value = await pc(e.trim());
				} catch {
					ye.value = [];
				} finally {
					j.value = !1;
				}
			}, 300));
		}
		function F() {
			let e = r.settings;
			if (e) {
				w.value = e.numberCounter, de.value = e.numberCounterYear, fe.value = e.quoteNumberCounter, D.value = e.quoteNumberCounterYear;
				{
					let t = e.numberResetMode === "continuous" || ce.value === e.numberCounterYear ? e.numberCounter : 0;
					pe.value = t + 1;
				}
				te.value = e.archiveFolderPath ?? null, f.value = e.timezones ?? [], o.value = {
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
					...i ? {
						sepaCreditorId: e.sepaCreditorId ?? "",
						sepaPrenoticeDays: e.sepaPrenoticeDays,
						sepaLeadDays: e.sepaLeadDays
					} : {}
				};
			}
		}
		function Ie(e) {
			o.value && (e ? ie.value = !0 : o.value.smallBusiness = !1);
		}
		function Le() {
			ie.value = !1, o.value && (o.value.smallBusiness = !0);
		}
		function Re(e) {
			o.value && (e ? ae.value = !0 : o.value.datevAutoSend = !1);
		}
		function ze() {
			ae.value = !1, o.value && (o.value.datevAutoSend = !0);
		}
		function Be(e) {
			o.value && (e ? oe.value = !0 : o.value.archiveEnabled = !1);
		}
		function I() {
			oe.value = !1, o.value && (o.value.archiveEnabled = !0);
		}
		function Ve(e) {
			o.value && e !== o.value.numberResetMode && (e === "continuous" ? se.value = !0 : o.value.numberResetMode = "yearly");
		}
		function Ue() {
			se.value = !1, o.value && (o.value.numberResetMode = "continuous");
		}
		function We(e) {
			o.value && e !== o.value.quoteNumberResetMode && (e === "continuous" ? C.value = !0 : o.value.quoteNumberResetMode = "yearly");
		}
		function Ge() {
			C.value = !1, o.value && (o.value.quoteNumberResetMode = "continuous");
		}
		async function Ke() {
			let e;
			try {
				e = await Dc(E("rechnungswerk", "Zielordner für die Ablage wählen")).setMultiSelect(!1).setMimeTypeFilter(["httpd/unix-directory"]).allowDirectories(!0).addButton({
					label: E("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof wc) return;
				Ze(e, E("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				v.value = !0, ne.value = "";
				try {
					let t = await zu(e);
					o.value && (o.value.archiveFolderId = t.archiveFolderId), te.value = t.archiveFolderPath;
				} catch (e) {
					Ze(e, E("rechnungswerk", "Zielordner konnte nicht gesetzt werden."));
				} finally {
					v.value = !1;
				}
			}
		}
		async function qe() {
			v.value = !0, ne.value = "";
			try {
				await Bu(), o.value && (o.value.archiveFolderId = null, o.value.archiveEnabled = !1), te.value = null;
			} catch (e) {
				Ze(e, E("rechnungswerk", "Zielordner konnte nicht entfernt werden."));
			} finally {
				v.value = !1;
			}
		}
		async function Je() {
			let e;
			try {
				e = await Dc(E("rechnungswerk", "Firmenlogo wählen")).setMultiSelect(!1).setMimeTypeFilter([
					"image/png",
					"image/jpeg",
					"image/gif"
				]).addButton({
					label: E("rechnungswerk", "Auswählen"),
					variant: "primary",
					callback: () => {}
				}).build().pick();
			} catch (e) {
				if (e instanceof wc) return;
				Ze(e, E("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				return;
			}
			if (e) {
				Ee.value = !0, ne.value = "";
				try {
					let t = await Iu(e);
					o.value && (o.value.logoFileId = t.logoFileId);
				} catch (e) {
					Ze(e, E("rechnungswerk", "Logo konnte nicht gesetzt werden."));
				} finally {
					Ee.value = !1;
				}
			}
		}
		async function Ye() {
			Ee.value = !0, ne.value = "";
			try {
				await Lu(), o.value && (o.value.logoFileId = null);
			} catch (e) {
				Ze(e, E("rechnungswerk", "Logo konnte nicht entfernt werden."));
			} finally {
				Ee.value = !1;
			}
		}
		async function z() {
			if (!o.value) return;
			ne.value = "";
			let e = (o.value.numberFormat || "").trim();
			if (o.value.numberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(e)) {
				re(E("rechnungswerk", "Bei jährlichem Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let t = pe.value;
			if (t == null || !Number.isInteger(t) || t < 1) {
				re(E("rechnungswerk", "Die nächste Rechnungsnummer muss eine ganze Zahl ab 1 sein."));
				return;
			}
			if (t < Ae.value) {
				re(E("rechnungswerk", "Die nächste Rechnungsnummer muss mindestens {min} sein, da bereits die Nummer {issued} vergeben wurde.", {
					min: Ae.value,
					issued: ke.value
				}));
				return;
			}
			let n = (o.value.quoteNumberFormat || "").trim();
			if (o.value.quoteNumberResetMode === "yearly" && !/\{YYYY\}|\{YY\}/.test(n)) {
				re(E("rechnungswerk", "Bei jährlichem Angebots-Nummernkreis muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten. Alternativ „Fortlaufend“ wählen."));
				return;
			}
			let i = (o.value.fileNameFormat || "").trim();
			if (i !== "" && !i.includes("{nummer}")) {
				re(E("rechnungswerk", "Das Dateinamen-Schema muss den Platzhalter {nummer} enthalten, damit Dateinamen eindeutig bleiben."));
				return;
			}
			let s = [
				{
					value: o.value.contactEmail,
					label: E("rechnungswerk", "Kontakt-E-Mail")
				},
				{
					value: o.value.smtpFromEmail,
					label: E("rechnungswerk", "Absender-E-Mail")
				},
				{
					value: o.value.datevUploadMail,
					label: E("rechnungswerk", "DATEV-Upload-Mail")
				}
			];
			for (let { value: e, label: t } of s) {
				let n = (e || "").trim();
				if (n !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n)) {
					re(E("rechnungswerk", "Bitte eine gültige E-Mail-Adresse angeben ({field}).", { field: t }));
					return;
				}
			}
			let c = [];
			for (let e of a.value) {
				let t = $u(e.percentInput);
				if (t === null) {
					re(E("rechnungswerk", "Steuersätze bitte mit höchstens einer Nachkommastelle angeben (0 bis 99,9 %)."));
					return;
				}
				let n = e.label.trim();
				c.push({
					rateBp: t,
					label: n === "" ? null : n
				});
			}
			if (!o.value.smallBusiness && !c.some((e) => e.rateBp === o.value.defaultTaxRateBp)) re(E("rechnungswerk", "Der Standard-USt-Satz muss einer der konfigurierten Steuersätze sein."));
			else {
				be.value = !0;
				try {
					let e = { ...o.value };
					e.taxRates = c, t > Ae.value && (e.numberCounter = t - 1), delete e.logoFileId, delete e.archiveFolderId, N.value !== "" && (e.smtpPassword = N.value), Se.value !== "" && (e.imapPassword = Se.value);
					try {
						await r.save(e);
					} catch (e) {
						Ze(e, E("rechnungswerk", "Speichern der Einstellungen fehlgeschlagen."));
						return;
					}
					try {
						await fc({
							admins: ve.value.map((e) => e.id),
							users: O.value.map((e) => e.id)
						});
					} catch (e) {
						Ze(e, E("rechnungswerk", "Einstellungen gespeichert, aber die Zugriffsrechte konnten nicht gespeichert werden. Bitte erneut speichern."));
						return;
					}
					N.value = "", Se.value = "", F();
				} finally {
					be.value = !1;
				}
			}
		}
		async function Xe() {
			if (o.value?.smtpHost) {
				Ce.value = !0, we.value = "";
				try {
					await Nu({
						host: o.value.smtpHost,
						port: o.value.smtpPort ?? 587,
						security: o.value.smtpSecurity || "starttls",
						user: o.value.smtpUser ?? "",
						password: N.value
					}), Te.value = !0, we.value = E("rechnungswerk", "Verbindung erfolgreich.");
				} catch (e) {
					Te.value = !1, we.value = e.message ?? E("rechnungswerk", "Verbindung fehlgeschlagen.");
				} finally {
					Ce.value = !1;
				}
			}
		}
		function Ze(e, t) {
			re(e.message ?? t), console.error("[rechnungswerk] settings:", e);
		}
		return (e, t) => (X(), H("div", Gx, [
			n("h2", Kx, G(U(E)("rechnungswerk", "Verwaltung")), 1),
			n("div", {
				ref_key: "errorAnchor",
				ref: y
			}, [ne.value ? (X(), R(U($), {
				key: 0,
				type: "error",
				text: ne.value
			}, null, 8, ["text"])) : Y("", !0)], 512),
			o.value ? (X(), H("div", qx, [L(c4, {
				groups: g.value,
				modelValue: _.value,
				ariaLabel: U(E)("rechnungswerk", "Einstellungs-Navigation"),
				"onUpdate:modelValue": t[0] ||= (e) => _.value = e
			}, null, 8, [
				"groups",
				"modelValue",
				"ariaLabel"
			]), n("div", Jx, [
				Z(n("section", Yx, [
					n("h3", null, G(U(E)("rechnungswerk", "Firma")), 1),
					n("label", Xx, [n("span", null, G(U(E)("rechnungswerk", "Firmenname")), 1), Z(n("input", {
						"onUpdate:modelValue": t[1] ||= (e) => o.value.companyName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[T, o.value.companyName]])]),
					n("label", Zx, [n("span", null, G(U(E)("rechnungswerk", "Adresse")), 1), Z(n("textarea", {
						"onUpdate:modelValue": t[2] ||= (e) => o.value.companyAddress = e,
						class: "rw-input",
						rows: "3"
					}, null, 512), [[T, o.value.companyAddress]])]),
					n("div", Qx, [n("label", $x, [n("span", null, G(U(E)("rechnungswerk", "USt-IdNr.")), 1), Z(n("input", {
						"onUpdate:modelValue": t[3] ||= (e) => o.value.vatId = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[T, o.value.vatId]])]), n("label", e5, [n("span", null, G(U(E)("rechnungswerk", "Steuernummer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[4] ||= (e) => o.value.taxNumber = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[T, o.value.taxNumber]])])]),
					n("div", t5, [n("label", n5, [n("span", null, G(U(E)("rechnungswerk", "Registergericht")), 1), Z(n("input", {
						"onUpdate:modelValue": t[5] ||= (e) => o.value.registerCourt = e,
						class: "rw-input",
						type: "text",
						placeholder: U(E)("rechnungswerk", "z. B. Amtsgericht Stuttgart")
					}, null, 8, r5), [[T, o.value.registerCourt]])]), n("label", i5, [n("span", null, G(U(E)("rechnungswerk", "Registernummer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[6] ||= (e) => o.value.registerNumber = e,
						class: "rw-input",
						type: "text",
						placeholder: U(E)("rechnungswerk", "z. B. HRB 12345")
					}, null, 8, a5), [[T, o.value.registerNumber]])])]),
					n("div", o5, [n("label", s5, [n("span", null, G(U(E)("rechnungswerk", "Sitz")), 1), Z(n("input", {
						"onUpdate:modelValue": t[7] ||= (e) => o.value.registeredOffice = e,
						class: "rw-input",
						type: "text",
						placeholder: U(E)("rechnungswerk", "z. B. Stuttgart")
					}, null, 8, c5), [[T, o.value.registeredOffice]])]), n("label", l5, [n("span", null, G(U(E)("rechnungswerk", "Webseite")), 1), Z(n("input", {
						"onUpdate:modelValue": t[8] ||= (e) => o.value.website = e,
						class: "rw-input",
						type: "text",
						placeholder: U(E)("rechnungswerk", "z. B. www.beispiel.de")
					}, null, 8, u5), [[T, o.value.website]])])]),
					n("label", d5, [n("span", null, G(U(E)("rechnungswerk", "Geschäftsführung oder Vorstand")), 1), Z(n("input", {
						"onUpdate:modelValue": t[9] ||= (e) => o.value.management = e,
						class: "rw-input",
						type: "text",
						placeholder: U(E)("rechnungswerk", "z. B. Geschäftsführer: Max Mustermann")
					}, null, 8, f5), [[T, o.value.management]])]),
					n("p", p5, G(U(E)("rechnungswerk", "Pflichtangaben im Fuß: GmbH, UG und AG nennen Sitz, Registergericht und Registernummer, dazu GmbH und UG alle Geschäftsführer, eine AG alle Vorstandsmitglieder und den Vorsitz des Vorstands, jeweils mit ausgeschriebenem Vornamen. Gibt es einen Aufsichtsrat, gehört dessen Vorsitz in den zusätzlichen Text im Fuß. Eine GmbH & Co. KG nennt dort zusätzlich Firma, Sitz, Registergericht, Registernummer und Geschäftsführer der Komplementärin. Eingetragene Kaufleute, OHG und KG nennen Sitz, Registergericht und Registernummer. Der Sitz ist der Ort laut Handelsregister und steht zusätzlich zur Anschrift, auch wenn der Ort derselbe ist. Leere Felder erscheinen nicht auf der Rechnung.")), 1),
					h.value ? Y("", !0) : (X(), R(U($), {
						key: 0,
						type: "warning",
						heading: U(E)("rechnungswerk", "Deine E-Rechnungen lösen bei Prüfprogrammen einen Fehler aus."),
						text: U(E)("rechnungswerk", "Ohne USt-IdNr. oder Registernummer (z. B. Handelsregister) meldet die Prüfung nach EN 16931 einen Fehler. Steuerlich ist das unschädlich, die Steuernummer reicht als Pflichtangabe. Manche Unternehmen weisen solche Rechnungen aber automatisch zurück. Trage für Rechnungen an Unternehmen deshalb eines der beiden Felder ein. Eine USt-IdNr. kannst du kostenlos beim Bundeszentralamt für Steuern beantragen, auch als Kleinunternehmer.")
					}, null, 8, ["heading", "text"])),
					n("div", m5, [
						n("label", h5, [n("span", null, G(U(E)("rechnungswerk", "Ansprechpartner")), 1), Z(n("input", {
							"onUpdate:modelValue": t[10] ||= (e) => o.value.contactPerson = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[T, o.value.contactPerson]])]),
						n("label", g5, [n("span", null, G(U(E)("rechnungswerk", "Telefon")), 1), Z(n("input", {
							"onUpdate:modelValue": t[11] ||= (e) => o.value.contactPhone = e,
							class: "rw-input",
							type: "text"
						}, null, 512), [[T, o.value.contactPhone]])]),
						n("label", _5, [n("span", null, G(U(E)("rechnungswerk", "Kontakt-E-Mail")), 1), Z(n("input", {
							"onUpdate:modelValue": t[12] ||= (e) => o.value.contactEmail = e,
							class: "rw-input",
							type: "email"
						}, null, 512), [[T, o.value.contactEmail]])])
					]),
					n("p", v5, G(U(E)("rechnungswerk", "Ansprechpartner und Kontaktdaten erscheinen auf jeder Rechnung (für Rückfragen des Kunden).")), 1),
					n("label", y5, [n("span", null, G(U(E)("rechnungswerk", "Zeitzone")), 1), Z(n("select", {
						"onUpdate:modelValue": t[13] ||= (e) => m.value = e,
						class: "rw-input"
					}, [(X(!0), H(P, null, u(p.value, (e) => (X(), H("option", {
						key: e.id,
						value: e.id
					}, G(e.label), 9, b5))), 128))], 512), [[b, m.value]])]),
					n("p", x5, G(U(E)("rechnungswerk", "Bestimmt, welcher Tag „heute“ ist: Rechnungsdatum, Jahr der Rechnungsnummer, Fälligkeit und Zahlungsdatum. Automatisch nimmt die Zeitzone des Servers, ist dort keine eingestellt, Europe/Berlin.")), 1)
				], 512), [[q, _.value === "firma"]]),
				Z(n("section", S5, [
					n("h3", null, G(U(E)("rechnungswerk", "Bankverbindung")), 1),
					n("div", C5, [n("label", w5, [n("span", null, G(U(E)("rechnungswerk", "IBAN")), 1), Z(n("input", {
						"onUpdate:modelValue": t[14] ||= (e) => o.value.iban = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[T, o.value.iban]])]), n("label", T5, [n("span", null, G(U(E)("rechnungswerk", "BIC")), 1), Z(n("input", {
						"onUpdate:modelValue": t[15] ||= (e) => o.value.bic = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[T, o.value.bic]])])]),
					n("label", E5, [n("span", null, G(U(E)("rechnungswerk", "Bankname")), 1), Z(n("input", {
						"onUpdate:modelValue": t[16] ||= (e) => o.value.bankName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[T, o.value.bankName]])]),
					L(U(wt), {
						type: "switch",
						modelValue: o.value.girocodeEnabled,
						disabled: !o.value.iban && !o.value.girocodeEnabled,
						"onUpdate:modelValue": t[17] ||= (e) => {
							o.value && (o.value.girocodeEnabled = e);
						}
					}, {
						default: A(() => [V(G(U(E)("rechnungswerk", "Girocode (Bezahl-QR-Code) auf Rechnungen anzeigen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("p", D5, G(U(E)("rechnungswerk", "Druckt einen EPC-QR-Code neben die Bankverbindung: Kunden scannen ihn mit der Banking-App, Empfänger, Betrag und Verwendungszweck sind vorausgefüllt. Erscheint nur auf Rechnungen zum Überweisen mit positivem Betrag, nicht auf Stornobelegen, Lastschrift- oder Bar-Rechnungen.")), 1),
					U(i) ? (X(), H(P, { key: 0 }, [
						n("h3", null, G(U(E)("rechnungswerk", "SEPA-Lastschrift")), 1),
						n("label", O5, [n("span", null, G(U(E)("rechnungswerk", "Gläubiger-ID")), 1), Z(n("input", {
							"onUpdate:modelValue": t[18] ||= (e) => o.value.sepaCreditorId = e,
							class: "rw-input",
							type: "text",
							maxlength: "35",
							placeholder: U(E)("rechnungswerk", "z. B. DE98ZZZ09999999999")
						}, null, 8, k5), [[T, o.value.sepaCreditorId]])]),
						n("div", A5, [n("label", j5, [n("span", null, G(U(E)("rechnungswerk", "Vorabankündigung (Kalendertage)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[19] ||= (e) => o.value.sepaPrenoticeDays = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "60",
							step: "1"
						}, null, 512), [[
							T,
							o.value.sepaPrenoticeDays,
							void 0,
							{ number: !0 }
						]])]), n("label", M5, [n("span", null, G(U(E)("rechnungswerk", "Einreichungsvorlauf (Bankarbeitstage)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[20] ||= (e) => o.value.sepaLeadDays = e,
							class: "rw-input",
							type: "number",
							min: "1",
							max: "10",
							step: "1"
						}, null, 512), [[
							T,
							o.value.sepaLeadDays,
							void 0,
							{ number: !0 }
						]])])]),
						n("p", N5, G(U(E)("rechnungswerk", "Eingezogen wird auf das Konto oben. Die Rechnung kündigt den Einzug an; 14 Tage sind die Regel, kürzer nur, wenn es mit dem Kunden vereinbart ist. Der Vorlauf gibt an, wie viele Bankarbeitstage vor dem Einzugsdatum die Datei bei der Bank sein muss.")), 1)
					], 64)) : Y("", !0)
				], 512), [[q, _.value === "bank"]]),
				Z(n("section", P5, [
					n("h3", null, G(U(E)("rechnungswerk", "Branding")), 1),
					n("div", F5, [n("span", null, G(U(E)("rechnungswerk", "Akzentfarbe")), 1), n("div", I5, [L(U(G6), {
						modelValue: me.value,
						advancedFields: "",
						"onUpdate:modelValue": _e
					}, {
						default: A(() => [n("button", {
							type: "button",
							class: "rw-accent__trigger",
							"aria-label": U(E)("rechnungswerk", "Akzentfarbe") + ": " + me.value.toUpperCase(),
							style: He(he.value)
						}, G(me.value.toUpperCase()), 13, L5)]),
						_: 1
					}, 8, ["modelValue"]), o.value.accentColor ? (X(), R(U(B), {
						key: 0,
						variant: "tertiary",
						onClick: t[21] ||= (e) => o.value.accentColor = null
					}, {
						default: A(() => [V(G(U(E)("rechnungswerk", "Zurücksetzen")), 1)]),
						_: 1
					})) : Y("", !0)])]),
					n("div", R5, [
						n("table", z5, [n("thead", null, [n("tr", { style: He(he.value) }, [...t[55] ||= [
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
						n("p", B5, G(U(E)("rechnungswerk", "So erscheint die Kopfzeile der Positionstabelle auf der Rechnung.")), 1),
						ge.value ? (X(), H("p", V5, G(U(E)("rechnungswerk", "Auf dieser Farbe wäre weiße Schrift zu blass, deshalb steht sie schwarz auf der Rechnung. Die Farbe selbst bleibt unverändert.")), 1)) : Y("", !0)
					]),
					n("div", H5, [
						n("span", null, G(U(E)("rechnungswerk", "Firmenlogo")), 1),
						n("div", U5, [o.value.logoFileId ? (X(), H("img", {
							key: 0,
							src: De.value,
							alt: U(E)("rechnungswerk", "Firmenlogo"),
							class: "rw-logo__preview"
						}, null, 8, W5)) : (X(), H("span", G5, G(U(E)("rechnungswerk", "Kein Logo gewählt")), 1)), n("div", K5, [L(U(B), {
							disabled: Ee.value,
							onClick: Je
						}, {
							default: A(() => [V(G(o.value.logoFileId ? U(E)("rechnungswerk", "Logo ändern") : U(E)("rechnungswerk", "Logo wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]), o.value.logoFileId ? (X(), R(U(B), {
							key: 0,
							variant: "tertiary",
							disabled: Ee.value,
							onClick: Ye
						}, {
							default: A(() => [V(G(U(E)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0)])]),
						n("p", q5, G(U(E)("rechnungswerk", "Wird oben auf der Rechnung angezeigt. PNG, JPEG oder GIF.")), 1)
					]),
					n("div", J5, [
						n("span", null, G(U(E)("rechnungswerk", "Position des Logos")), 1),
						(X(), H(P, null, u(s, (e) => L(U(wt), {
							key: e.value,
							type: "radio",
							name: "rw-logo-position",
							value: e.value,
							modelValue: o.value.logoPosition,
							"onUpdate:modelValue": t[22] ||= (e) => {
								o.value && (o.value.logoPosition = e);
							}
						}, {
							default: A(() => [V(G(e.label), 1)]),
							_: 2
						}, 1032, ["value", "modelValue"])), 64)),
						n("p", Y5, G(U(E)("rechnungswerk", "Ohne Logo steht an dieser Stelle der Firmenname.")), 1)
					]),
					n("div", X5, [
						n("span", null, G(U(E)("rechnungswerk", "Angaben im Infoblock")), 1),
						(X(!0), H(P, null, u(U(l), (e) => (X(), R(U(wt), {
							key: e.value,
							modelValue: !o.value.infoHidden.includes(e.value),
							"onUpdate:modelValue": (t) => d(e.value, t)
						}, {
							default: A(() => [V(G(e.label), 1)]),
							_: 2
						}, 1032, ["modelValue", "onUpdate:modelValue"]))), 128)),
						n("p", Z5, G(U(E)("rechnungswerk", "Eingeschaltete Angaben erscheinen rechts neben der Anschrift, wenn sie auf der Rechnung ausgefüllt sind. Rechnungsnummer, Datum, Leistungszeitraum und Fälligkeit stehen immer dort. Die USt-IdNr. des Kunden erscheint bei innergemeinschaftlichen Lieferungen und Reverse Charge, wo sie Pflicht ist. In der E-Rechnung bleiben alle Angaben enthalten.")), 1)
					]),
					n("label", Q5, [n("span", null, G(U(E)("rechnungswerk", "Zusätzlicher Text im Fuß")), 1), Z(n("textarea", {
						"onUpdate:modelValue": t[23] ||= (e) => o.value.footerText = e,
						class: "rw-input",
						rows: "2",
						maxlength: "300",
						placeholder: U(E)("rechnungswerk", "z. B. Vorstand: Erika Muster (Vorsitzende), Max Beispiel")
					}, null, 8, $5), [[T, o.value.footerText]])]),
					n("p", e7, G(U(E)("rechnungswerk", "Erscheint unter den Firmenangaben im Fuß jeder Seite, etwa für den Vorstand eines Vereins oder den Vorsitz des Aufsichtsrats.")), 1)
				], 512), [[q, _.value === "branding"]]),
				Z(n("section", t7, [
					n("h3", null, G(U(E)("rechnungswerk", "Rechnungsnummer")), 1),
					n("label", n7, [n("span", null, G(U(E)("rechnungswerk", "Format")), 1), Z(n("input", {
						"onUpdate:modelValue": t[24] ||= (e) => o.value.numberFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[T, o.value.numberFormat]])]),
					n("p", r7, [
						V(G(U(E)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[57] ||= n("br", null, null, -1),
						V(" " + G(U(E)("rechnungswerk", "Vorschau: {preview}", { preview: je.value })), 1)
					]),
					n("label", i7, [n("span", null, G(U(E)("rechnungswerk", "Nächste Rechnungsnummer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[25] ||= (e) => pe.value = e,
						class: "rw-input",
						type: "number",
						min: "1",
						step: "1"
					}, null, 512), [[
						T,
						pe.value,
						void 0,
						{ number: !0 }
					]])]),
					n("p", a7, G(U(E)("rechnungswerk", "Die laufende Nummer der nächsten Rechnung. Zum Einstieg in eine bestehende Nummernfolge hier den gewünschten Wert setzen. Nummern lassen sich nur vorwärts setzen, nie unter eine bereits vergebene.")), 1),
					n("div", o7, [
						n("span", null, G(U(E)("rechnungswerk", "Nummernkreis")), 1),
						L(U(wt), {
							type: "radio",
							name: "rw-reset-mode",
							value: "yearly",
							modelValue: o.value.numberResetMode,
							"onUpdate:modelValue": Ve
						}, {
							default: A(() => [V(G(U(E)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						L(U(wt), {
							type: "radio",
							name: "rw-reset-mode",
							value: "continuous",
							modelValue: o.value.numberResetMode,
							"onUpdate:modelValue": Ve
						}, {
							default: A(() => [V(G(U(E)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					n("p", s7, G(U(E)("rechnungswerk", "Bei „Jährlich zurücksetzen“ muss das Format eine Jahreskomponente ({YYYY} oder {YY}) enthalten, sonst entstehen doppelte Rechnungsnummern. „Fortlaufend“ kommt ohne Jahr aus.")), 1)
				], 512), [[q, _.value === "rechnungsnummer"]]),
				Z(n("section", c7, [
					n("h3", null, G(U(E)("rechnungswerk", "Angebotsnummer")), 1),
					n("label", l7, [n("span", null, G(U(E)("rechnungswerk", "Format")), 1), Z(n("input", {
						"onUpdate:modelValue": t[26] ||= (e) => o.value.quoteNumberFormat = e,
						class: "rw-input",
						type: "text",
						placeholder: "AN-{YYYY}-{####}"
					}, null, 512), [[T, o.value.quoteNumberFormat]])]),
					n("p", u7, [
						V(G(U(E)("rechnungswerk", "Eigener, von den Rechnungen unabhängiger Nummernkreis. Platzhalter: {YYYY} Jahr, {YY} Jahr 2-stellig, {MM} Monat, {DD} Tag, {####} fortlaufender Zähler.")) + " ", 1),
						t[58] ||= n("br", null, null, -1),
						V(" " + G(U(E)("rechnungswerk", "Vorschau: {preview}", { preview: Me.value })), 1)
					]),
					n("div", d7, [
						n("span", null, G(U(E)("rechnungswerk", "Nummernkreis")), 1),
						L(U(wt), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "yearly",
							modelValue: o.value.quoteNumberResetMode,
							"onUpdate:modelValue": We
						}, {
							default: A(() => [V(G(U(E)("rechnungswerk", "Jährlich zurücksetzen (Zähler startet jedes Jahr neu bei 1)")), 1)]),
							_: 1
						}, 8, ["modelValue"]),
						L(U(wt), {
							type: "radio",
							name: "rw-quote-reset-mode",
							value: "continuous",
							modelValue: o.value.quoteNumberResetMode,
							"onUpdate:modelValue": We
						}, {
							default: A(() => [V(G(U(E)("rechnungswerk", "Fortlaufend (Zähler läuft über Jahre durch)")), 1)]),
							_: 1
						}, 8, ["modelValue"])
					]),
					n("p", f7, G(U(E)("rechnungswerk", "Angebote haben keine gesetzliche Nummernkreis-Pflicht; Lücken sind erlaubt. Bei „Jährlich zurücksetzen“ muss das Format dennoch eine Jahreskomponente enthalten.")), 1)
				], 512), [[q, _.value === "angebotsnummer"]]),
				Z(n("section", p7, [
					n("h3", null, G(U(E)("rechnungswerk", "PDF-Dateiname")), 1),
					n("label", m7, [n("span", null, G(U(E)("rechnungswerk", "Schema")), 1), Z(n("input", {
						"onUpdate:modelValue": t[27] ||= (e) => o.value.fileNameFormat = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[T, o.value.fileNameFormat]])]),
					n("p", h7, [
						V(G(U(E)("rechnungswerk", "Gilt für Download, Kundenmail und DATEV-Mail. Platzhalter: {nummer} Rechnungsnummer, {YYYY}/{MM}/{DD} Rechnungsdatum, {kunde} Kundenname, {typ} Rechnung/Storno. {nummer} ist Pflicht.")) + " ", 1),
						t[59] ||= n("br", null, null, -1),
						V(" " + G(U(E)("rechnungswerk", "Vorschau: {preview}", { preview: Ne.value })), 1)
					])
				], 512), [[q, _.value === "dateiname"]]),
				Z(n("section", g7, [
					n("h3", null, G(U(E)("rechnungswerk", "Steuer")), 1),
					L(U(wt), {
						type: "switch",
						modelValue: o.value.smallBusiness,
						"onUpdate:modelValue": Ie
					}, {
						default: A(() => [V(G(U(E)("rechnungswerk", "Kleinunternehmer nach §19 UStG (kein USt-Ausweis)")), 1)]),
						_: 1
					}, 8, ["modelValue"]),
					o.value.smallBusiness ? (X(), H("label", _7, [
						n("span", null, G(U(E)("rechnungswerk", "Hinweistext auf der Rechnung (§ 19 UStG)")), 1),
						Z(n("textarea", {
							"onUpdate:modelValue": t[28] ||= (e) => o.value.smallBusinessNote = e,
							class: "rw-input",
							rows: "2",
							placeholder: U(Eu)
						}, null, 8, v7), [[T, o.value.smallBusinessNote]]),
						n("span", y7, G(U(E)("rechnungswerk", "Erscheint bei aktiviertem Kleinunternehmer-Status auf der Rechnung. Leer lassen für den Standardtext.")), 1)
					])) : Y("", !0),
					o.value.smallBusiness ? Y("", !0) : (X(), H("label", b7, [n("span", null, G(U(E)("rechnungswerk", "Standard-USt-Satz")), 1), Z(n("select", {
						"onUpdate:modelValue": t[29] ||= (e) => o.value.defaultTaxRateBp = e,
						class: "rw-input"
					}, [(X(!0), H(P, null, u(U(r).rateOptions(o.value.defaultTaxRateBp), (e) => (X(), H("option", {
						key: e.rateBp,
						value: e.rateBp
					}, G(U(Qu)(e.rateBp)), 9, x7))), 128))], 512), [[
						b,
						o.value.defaultTaxRateBp,
						void 0,
						{ number: !0 }
					]])])),
					n("div", S7, [
						n("span", null, G(U(E)("rechnungswerk", "Steuersätze")), 1),
						(X(!0), H(P, null, u(a.value, (e, t) => (X(), H("div", {
							key: t,
							class: "rw-taxrate-row"
						}, [
							Z(n("input", {
								"onUpdate:modelValue": (t) => e.percentInput = t,
								class: "rw-input",
								type: "text",
								inputmode: "decimal",
								"aria-label": U(E)("rechnungswerk", "Satz in Prozent, Zeile {n}", { n: t + 1 })
							}, null, 8, C7), [[T, e.percentInput]]),
							Z(n("input", {
								"onUpdate:modelValue": (t) => e.label = t,
								class: "rw-input",
								type: "text",
								maxlength: "80",
								placeholder: U(E)("rechnungswerk", "Beschriftung für die Steuerzeile (optional)")
							}, null, 8, w7), [[T, e.label]]),
							L(U(B), {
								variant: "tertiary",
								disabled: a.value.length <= 1,
								"aria-label": U(E)("rechnungswerk", "Satz entfernen"),
								onClick: (e) => a.value.splice(t, 1)
							}, {
								icon: A(() => [L(Gd, { size: 20 })]),
								_: 1
							}, 8, [
								"disabled",
								"aria-label",
								"onClick"
							])
						]))), 128)),
						L(U(B), {
							variant: "tertiary",
							onClick: t[30] ||= (e) => a.value.push({
								percentInput: "",
								label: ""
							})
						}, {
							icon: A(() => [L(Hc, { size: 20 })]),
							default: A(() => [V(" " + G(U(E)("rechnungswerk", "Satz hinzufügen")), 1)]),
							_: 1
						}),
						n("span", T7, G(U(E)("rechnungswerk", "Satz in Prozent mit einer Nachkommastelle, z. B. 7,8. Die Beschriftung erscheint in der Steuerzeile des Belegs und in der E-Rechnung.")), 1)
					]),
					n("label", E7, [n("span", null, G(U(E)("rechnungswerk", "Vorbelegung Befreiungsgrund (steuerfrei Inland)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[31] ||= (e) => o.value.exemptDomesticReasonDefault = e,
						class: "rw-input",
						type: "text",
						maxlength: "255",
						placeholder: U(E)("rechnungswerk", "Steuerfrei nach § 4 Nr. 12 Buchst. a UStG")
					}, null, 8, D7), [[T, o.value.exemptDomesticReasonDefault]])])
				], 512), [[q, _.value === "steuer"]]),
				Z(n("section", O7, [
					n("h3", null, G(U(E)("rechnungswerk", "Zahlung")), 1),
					n("label", k7, [n("span", null, G(U(E)("rechnungswerk", "Standard-Zahlungsziel (Tage)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[32] ||= (e) => o.value.defaultPaymentTermDays = e,
						class: "rw-input",
						type: "number",
						min: "0",
						step: "1",
						placeholder: "14"
					}, null, 512), [[
						T,
						o.value.defaultPaymentTermDays,
						void 0,
						{ number: !0 }
					]])]),
					n("p", A7, G(U(E)("rechnungswerk", "Wird bei neuen Rechnungen als Zahlungsziel vorbelegt. Leer lassen für kein Standardziel.")), 1)
				], 512), [[q, _.value === "zahlung"]]),
				Z(n("section", j7, [
					n("h3", null, G(U(E)("rechnungswerk", "Versand")), 1),
					n("label", M7, [n("span", null, G(U(E)("rechnungswerk", "DATEV-Upload-Mail")), 1), Z(n("input", {
						"onUpdate:modelValue": t[33] ||= (e) => o.value.datevUploadMail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[T, o.value.datevUploadMail]])]),
					L(U(wt), {
						type: "switch",
						modelValue: o.value.datevAutoSend,
						disabled: !o.value.datevUploadMail,
						"onUpdate:modelValue": Re
					}, {
						default: A(() => [V(G(U(E)("rechnungswerk", "E-Rechnung beim Festschreiben automatisch an DATEV senden")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("p", N7, G(U(E)("rechnungswerk", "Sendet bei jedem Festschreiben automatisch eine E-Mail mit der ZUGFeRD-PDF an die DATEV-Upload-Mail.")), 1),
					n("div", P7, [n("label", F7, [n("span", null, G(U(E)("rechnungswerk", "Absender-Name")), 1), Z(n("input", {
						"onUpdate:modelValue": t[34] ||= (e) => o.value.smtpFromName = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[T, o.value.smtpFromName]])]), n("label", I7, [n("span", null, G(U(E)("rechnungswerk", "Absender-E-Mail")), 1), Z(n("input", {
						"onUpdate:modelValue": t[35] ||= (e) => o.value.smtpFromEmail = e,
						class: "rw-input",
						type: "email"
					}, null, 512), [[T, o.value.smtpFromEmail]])])])
				], 512), [[q, _.value === "versand"]]),
				Z(n("section", L7, [
					n("h3", null, G(U(E)("rechnungswerk", "Ablage in Nextcloud")), 1),
					n("div", R7, [n("span", null, G(U(E)("rechnungswerk", "Zielordner")), 1), n("div", z7, [
						te.value ? (X(), H("span", B7, G(te.value), 1)) : (X(), H("span", V7, G(U(E)("rechnungswerk", "Kein Ordner gewählt")), 1)),
						L(U(B), {
							disabled: v.value,
							onClick: Ke
						}, {
							default: A(() => [V(G(te.value ? U(E)("rechnungswerk", "Ordner ändern") : U(E)("rechnungswerk", "Ordner wählen")), 1)]),
							_: 1
						}, 8, ["disabled"]),
						te.value ? (X(), R(U(B), {
							key: 2,
							variant: "tertiary",
							disabled: v.value,
							onClick: qe
						}, {
							default: A(() => [V(G(U(E)("rechnungswerk", "Entfernen")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0)
					])]),
					L(U(wt), {
						type: "switch",
						modelValue: o.value.archiveEnabled,
						disabled: !o.value.archiveFolderId,
						"onUpdate:modelValue": Be
					}, {
						default: A(() => [V(G(U(E)("rechnungswerk", "ZUGFeRD-PDF beim Festschreiben automatisch im Zielordner ablegen")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"]),
					n("label", H7, [n("span", null, G(U(E)("rechnungswerk", "Unterordner (optional)")), 1), Z(n("input", {
						"onUpdate:modelValue": t[36] ||= (e) => o.value.archiveSubfolder = e,
						class: "rw-input",
						type: "text",
						placeholder: U(E)("rechnungswerk", "z. B. {YYYY}")
					}, null, 8, U7), [[T, o.value.archiveSubfolder]])]),
					n("p", W7, [
						V(G(U(E)("rechnungswerk", "Platzhalter: {YYYY} Jahr, {MM} Monat, {DD} Tag (Rechnungsdatum). Unterordner werden bei Bedarf angelegt. Vorhandene Dateien werden nie überschrieben.")) + " ", 1),
						t[60] ||= n("br", null, null, -1),
						V(" " + G(U(E)("rechnungswerk", "Komfort-Ablage für den Team-Zugriff. Kein revisionssicheres Archiv, die GoBD-Archivierung erfolgt über DATEV bzw. Steuerberater.")), 1)
					])
				], 512), [[q, _.value === "ablage"]]),
				Z(n("section", G7, [
					n("h3", null, G(U(E)("rechnungswerk", "Eigenes SMTP-Konto (optional)")), 1),
					n("p", K7, G(U(E)("rechnungswerk", "Ohne eigenes Konto wird der globale Nextcloud-Mailserver genutzt. Mit eigenem Konto gehen Rechnungs-Mails über diesen Server – nutze ein Konto, das die Absenderadresse besitzt (SPF/DMARC).")), 1),
					n("div", q7, [
						n("label", J7, [n("span", null, G(U(E)("rechnungswerk", "Server (Host)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[37] ||= (e) => o.value.smtpHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "smtp.example.com"
						}, null, 512), [[T, o.value.smtpHost]])]),
						n("label", Y7, [n("span", null, G(U(E)("rechnungswerk", "Port")), 1), Z(n("input", {
							"onUpdate:modelValue": t[38] ||= (e) => o.value.smtpPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "587"
						}, null, 512), [[
							T,
							o.value.smtpPort,
							void 0,
							{ number: !0 }
						]])]),
						n("label", X7, [n("span", null, G(U(E)("rechnungswerk", "Verschlüsselung")), 1), Z(n("select", {
							"onUpdate:modelValue": t[39] ||= (e) => o.value.smtpSecurity = e,
							class: "rw-input"
						}, [
							t[61] ||= n("option", { value: "starttls" }, "STARTTLS", -1),
							t[62] ||= n("option", { value: "ssl" }, "SSL/TLS", -1),
							n("option", Z7, G(U(E)("rechnungswerk", "Keine")), 1)
						], 512), [[b, o.value.smtpSecurity]])])
					]),
					n("div", Q7, [n("label", $7, [n("span", null, G(U(E)("rechnungswerk", "Benutzer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[40] ||= (e) => o.value.smtpUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[T, o.value.smtpUser]])]), n("label", e9, [n("span", null, G(U(E)("rechnungswerk", "Passwort")), 1), Z(n("input", {
						"onUpdate:modelValue": t[41] ||= (e) => N.value = e,
						class: "rw-input",
						type: "password",
						placeholder: o.value.smtpPasswordSet ? U(E)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, t9), [[T, N.value]])])]),
					n("div", n9, [L(U(B), {
						disabled: !o.value.smtpHost || Ce.value,
						onClick: Xe
					}, {
						default: A(() => [V(G(U(E)("rechnungswerk", "Verbindung testen")), 1)]),
						_: 1
					}, 8, ["disabled"]), we.value ? (X(), H("span", {
						key: 0,
						class: J(["smtp-test__result", Te.value ? "rw-ok" : "rw-err"])
					}, G(we.value), 3)) : Y("", !0)])
				], 512), [[q, _.value === "smtp"]]),
				Z(n("section", r9, [
					n("h3", null, G(U(E)("rechnungswerk", "DATEV-Rückmeldung (IMAP, optional)")), 1),
					n("p", i9, G(U(E)("rechnungswerk", "DATEV bestätigt hochgeladene Belege per Antwort-Mail an die Absenderadresse. Mit diesem IMAP-Konto wird das Postfach periodisch geprüft und der Status (gesendet → bestätigt) automatisch gesetzt. In der Regel dasselbe Postfach wie der SMTP-Absender.")), 1),
					n("div", a9, [
						n("label", o9, [n("span", null, G(U(E)("rechnungswerk", "Server (Host)")), 1), Z(n("input", {
							"onUpdate:modelValue": t[42] ||= (e) => o.value.imapHost = e,
							class: "rw-input",
							type: "text",
							placeholder: "imap.example.com"
						}, null, 512), [[T, o.value.imapHost]])]),
						n("label", s9, [n("span", null, G(U(E)("rechnungswerk", "Port")), 1), Z(n("input", {
							"onUpdate:modelValue": t[43] ||= (e) => o.value.imapPort = e,
							class: "rw-input",
							type: "number",
							placeholder: "993"
						}, null, 512), [[
							T,
							o.value.imapPort,
							void 0,
							{ number: !0 }
						]])]),
						n("label", c9, [n("span", null, G(U(E)("rechnungswerk", "Verschlüsselung")), 1), Z(n("select", {
							"onUpdate:modelValue": t[44] ||= (e) => o.value.imapSecurity = e,
							class: "rw-input"
						}, [...t[63] ||= [
							n("option", { value: "ssl" }, "SSL/TLS", -1),
							n("option", { value: "starttls" }, "STARTTLS", -1),
							n("option", { value: "tls" }, "TLS", -1)
						]], 512), [[b, o.value.imapSecurity]])])
					]),
					n("div", l9, [n("label", u9, [n("span", null, G(U(E)("rechnungswerk", "Benutzer")), 1), Z(n("input", {
						"onUpdate:modelValue": t[45] ||= (e) => o.value.imapUser = e,
						class: "rw-input",
						type: "text"
					}, null, 512), [[T, o.value.imapUser]])]), n("label", d9, [n("span", null, G(U(E)("rechnungswerk", "Passwort")), 1), Z(n("input", {
						"onUpdate:modelValue": t[46] ||= (e) => Se.value = e,
						class: "rw-input",
						type: "password",
						placeholder: o.value.imapPasswordSet ? U(E)("rechnungswerk", "•••••••• (gespeichert, leer lassen)") : ""
					}, null, 8, f9), [[T, Se.value]])])]),
					L(U(wt), {
						modelValue: o.value.imapCleanup,
						disabled: !o.value.imapHost,
						"onUpdate:modelValue": t[47] ||= (e) => o.value.imapCleanup = e
					}, {
						default: A(() => [V(G(U(E)("rechnungswerk", "Bestätigte DATEV-Quittungen nach Verarbeitung in den Papierkorb verschieben (nur eigene, bestätigte Mails)")), 1)]),
						_: 1
					}, 8, ["modelValue", "disabled"])
				], 512), [[q, _.value === "datev"]]),
				Z(n("section", p9, [
					n("h3", null, G(U(E)("rechnungswerk", "Standardtexte")), 1),
					n("p", m9, G(U(E)("rechnungswerk", "Anrede-, Einleitungs- und Schlusstexte werden jetzt als Textbausteine verwaltet – getrennt für Rechnungen und Angebote, mit mehreren Vorlagen je Textbereich.")), 1),
					L(U(B), { onClick: ee }, {
						icon: A(() => [L(vo, { size: 20 })]),
						default: A(() => [V(" " + G(U(E)("rechnungswerk", "Textbausteine verwalten")), 1)]),
						_: 1
					})
				], 512), [[q, _.value === "texte"]]),
				Z(n("section", h9, [
					n("h3", null, G(U(E)("rechnungswerk", "Zugriff & Administration")), 1),
					n("p", g9, G(U(E)("rechnungswerk", "Lege fest, wer RechnungsWerk nutzen darf. Nextcloud-Server-Administratoren sind immer Admin.")), 1),
					n("div", _9, [
						n("span", v9, G(U(E)("rechnungswerk", "App-Administratoren")), 1),
						n("p", y9, G(U(E)("rechnungswerk", "Dürfen Firmendaten, Nummernkreis, DATEV und den Zugriff festlegen.")), 1),
						L(U(kt), {
							modelValue: ve.value,
							"onUpdate:modelValue": t[48] ||= (e) => ve.value = e,
							options: ye.value,
							loading: j.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: U(E)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: Fe
						}, {
							"no-options": A(() => [V(G(Oe.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					]),
					n("div", b9, [
						n("span", x9, G(U(E)("rechnungswerk", "Berechtigte Nutzer")), 1),
						n("p", S9, G(U(E)("rechnungswerk", "Dürfen Rechnungen anlegen, sehen, herunterladen und versenden.")), 1),
						L(U(kt), {
							modelValue: O.value,
							"onUpdate:modelValue": t[49] ||= (e) => O.value = e,
							options: ye.value,
							loading: j.value,
							multiple: !0,
							keepOpen: "",
							label: "displayName",
							placeholder: U(E)("rechnungswerk", "Name eingeben, um Nutzer oder Gruppe zu suchen\xA0…"),
							onSearch: Fe
						}, {
							"no-options": A(() => [V(G(Oe.value), 1)]),
							_: 1
						}, 8, [
							"modelValue",
							"options",
							"loading",
							"placeholder"
						])
					])
				], 512), [[q, _.value === "zugriff"]]),
				Z(n("section", C9, [n("h3", null, G(U(E)("rechnungswerk", "WerkPlus")), 1), L(Lx)], 512), [[q, _.value === "werkplus"]]),
				Z(n("section", w9, [n("h3", null, G(U(E)("rechnungswerk", "API-Schlüssel")), 1), L(W8)], 512), [[q, _.value === "apikeys"]]),
				Z(n("section", T9, [n("h3", null, G(U(E)("rechnungswerk", "KI-Zugriff über MCP")), 1), L(mx)], 512), [[q, _.value === "mcp"]]),
				Z(n("div", E9, [L(U(B), {
					variant: "primary",
					disabled: U(r).saving || be.value,
					onClick: z
				}, {
					icon: A(() => [L(B2, { size: 20 })]),
					default: A(() => [V(" " + G(U(E)("rechnungswerk", "Speichern")), 1)]),
					_: 1
				}, 8, ["disabled"])], 512), [[q, !["werkplus", "mcp"].includes(_.value)]])
			])])) : Y("", !0),
			L(zp, {
				open: ie.value,
				name: U(E)("rechnungswerk", "Kleinunternehmer §19 aktivieren"),
				message: U(E)("rechnungswerk", "Damit werden künftige Rechnungen ohne Umsatzsteuer ausgewiesen (§19 UStG). Bestehende festgeschriebene Rechnungen bleiben unverändert. Fortfahren?"),
				confirmLabel: U(E)("rechnungswerk", "Aktivieren"),
				onClose: t[50] ||= (e) => ie.value = !1,
				onConfirm: Le
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(zp, {
				open: ae.value,
				name: U(E)("rechnungswerk", "Automatischen DATEV-Versand aktivieren"),
				message: U(E)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben automatisch eine E-Mail mit der E-Rechnung an die hinterlegte DATEV-Upload-Mail gesendet. Fortfahren?"),
				confirmLabel: U(E)("rechnungswerk", "Aktivieren"),
				onClose: t[51] ||= (e) => ae.value = !1,
				onConfirm: ze
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(zp, {
				open: oe.value,
				name: U(E)("rechnungswerk", "Automatische Ablage aktivieren"),
				message: U(E)("rechnungswerk", "Ab sofort wird bei jedem Festschreiben die ZUGFeRD-PDF automatisch im gewählten Ordner abgelegt. Alle Personen mit Zugriff auf den Ordner können die Rechnungen sehen. Fortfahren?"),
				confirmLabel: U(E)("rechnungswerk", "Aktivieren"),
				onClose: t[52] ||= (e) => oe.value = !1,
				onConfirm: I
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(zp, {
				open: se.value,
				name: U(E)("rechnungswerk", "Nummernkreis auf „Fortlaufend“ stellen"),
				message: U(E)("rechnungswerk", "Der Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Der Modus wirkt sich auf alle künftig festgeschriebenen Rechnungen aus. Fortfahren?"),
				confirmLabel: U(E)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[53] ||= (e) => se.value = !1,
				onConfirm: Ue
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			]),
			L(zp, {
				open: C.value,
				name: U(E)("rechnungswerk", "Angebots-Nummernkreis auf „Fortlaufend“ stellen"),
				message: U(E)("rechnungswerk", "Der Angebots-Zähler läuft dann dauerhaft weiter und wird nicht mehr jährlich zurückgesetzt. Das Format darf ohne Jahreskomponente auskommen. Fortfahren?"),
				confirmLabel: U(E)("rechnungswerk", "Fortlaufend aktivieren"),
				onClose: t[54] ||= (e) => C.value = !1,
				onConfirm: Ge
			}, null, 8, [
				"open",
				"name",
				"message",
				"confirmLabel"
			])
		]));
	}
}), [["__scopeId", "data-v-66e1d5a4"]]), O9 = { class: "rw-view" }, k9 = { class: "rw-view__head" }, A9 = { class: "rw-view__actions" }, j9 = ["placeholder", "aria-label"], M9 = { class: "rw-hint" }, N9 = {
	key: 2,
	class: "rw-table-wrap"
}, P9 = { class: "rw-table" }, F9 = { class: "rw-muted" }, I9 = 50, L9 = [
	{
		path: "/",
		redirect: { name: "invoices" }
	},
	{
		path: "/invoices",
		name: "invoices",
		component: zd
	},
	{
		path: "/invoices/new",
		name: "invoice-new",
		component: l1
	},
	{
		path: "/invoices/:id",
		name: "invoice-detail",
		component: l1,
		props: !0
	},
	{
		path: "/quotes",
		name: "quotes",
		component: E1
	},
	{
		path: "/quotes/new",
		name: "quote-new",
		component: l1
	},
	{
		path: "/quotes/:id",
		name: "quote-detail",
		component: l1,
		props: !0
	},
	{
		path: "/customers",
		name: "customers",
		component: P2
	},
	{
		path: "/reports",
		name: "reports",
		component: vv
	},
	{
		path: "/products",
		name: "products",
		component: Gv
	},
	{
		path: "/text-snippets",
		name: "text-snippets",
		component: xy
	},
	{
		path: "/me",
		name: "my-contact",
		component: o3
	},
	{
		path: "/audit",
		name: "audit",
		component: /* @__PURE__ */ W({
			__name: "AuditView",
			setup(e) {
				let t = S([]), r = S(""), i = S(!1), a = S(!1), o = S(!1), s = S("");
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
						let i = await ah(r.value.trim(), I9, e);
						if (n !== l) return;
						let a = new Set(t.value.map((e) => e.id));
						t.value = e === 0 ? i : [...t.value, ...i.filter((e) => !a.has(e.id))], o.value = i.length === I9;
					} catch {
						n === l && (s.value = E("rechnungswerk", "Das Protokoll konnte nicht geladen werden."));
					} finally {
						n === l && (i.value = !1, a.value = !0);
					}
				}
				function f() {
					d(t.value.length);
				}
				let p;
				return x(r, () => {
					clearTimeout(p), p = setTimeout(() => d(0), 300);
				}), Ht(() => d(0)), (e, l) => {
					let d = N("router-link");
					return X(), H("div", O9, [
						n("div", k9, [n("h2", null, G(U(E)("rechnungswerk", "Protokoll")), 1), n("div", A9, [Z(n("input", {
							"onUpdate:modelValue": l[0] ||= (e) => r.value = e,
							class: "rw-input",
							type: "search",
							placeholder: U(E)("rechnungswerk", "Nach Nummer filtern"),
							"aria-label": U(E)("rechnungswerk", "Nach Nummer filtern")
						}, null, 8, j9), [[T, r.value]])])]),
						n("p", M9, G(U(E)("rechnungswerk", "Wer was an Rechnungen und Angeboten getan hat, auch über API-Schlüssel. Vorgänge vor Einführung des Protokolls sind nicht erfasst.")), 1),
						s.value ? (X(), R(U($), {
							key: 0,
							type: "error",
							text: s.value
						}, null, 8, ["text"])) : Y("", !0),
						a.value && t.value.length === 0 && !s.value ? (X(), R(U(j), {
							key: 1,
							name: U(E)("rechnungswerk", "Keine Einträge")
						}, {
							icon: A(() => [L(Jo, { size: 20 })]),
							_: 1
						}, 8, ["name"])) : t.value.length > 0 ? (X(), H("div", N9, [n("table", P9, [n("thead", null, [n("tr", null, [
							n("th", null, G(U(E)("rechnungswerk", "Zeitpunkt")), 1),
							n("th", null, G(U(E)("rechnungswerk", "Beleg")), 1),
							n("th", null, G(U(E)("rechnungswerk", "Vorgang")), 1),
							n("th", null, G(U(E)("rechnungswerk", "Durch")), 1)
						])]), n("tbody", null, [(X(!0), H(P, null, u(t.value, (e) => (X(), H("tr", { key: e.id }, [
							n("td", F9, G(U(lh)(e.createdAt)), 1),
							n("td", null, [e.documentExists ? (X(), R(d, {
								key: 0,
								to: c(e)
							}, {
								default: A(() => [V(G(U(ch)(e)), 1)]),
								_: 2
							}, 1032, ["to"])) : (X(), H(P, { key: 1 }, [V(G(U(ch)(e)), 1)], 64))]),
							n("td", null, G(U(oh)(e.action)), 1),
							n("td", null, G(U(sh)(e)), 1)
						]))), 128))])])])) : Y("", !0),
						o.value ? (X(), R(U(B), {
							key: 3,
							disabled: i.value,
							onClick: f
						}, {
							default: A(() => [V(G(U(E)("rechnungswerk", "Mehr laden")), 1)]),
							_: 1
						}, 8, ["disabled"])) : Y("", !0)
					]);
				};
			}
		})
	},
	{
		path: "/settings",
		name: "settings",
		component: D9
	}
], R9 = Si({
	history: $r(),
	routes: L9
});
// src/main.js
document.addEventListener("DOMContentLoaded", () => {
	let e = ae(hc);
	e.use(un()), e.use(R9), e.use(c, { themes: { tooltip: { delay: {
		show: 100,
		hide: 0
	} } } }), e.mount(".app-rechnungswerk");
});
